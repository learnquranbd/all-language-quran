/**
 * Tadabbur long-form articles — surah 5.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "5:2": {
    "sections": [
      {
        "h": {
          "en": "Five Things Not to Profane",
          "bn": "যে পাঁচটির অসম্মান নিষেধ"
        },
        "p": [
          {
            "en": "The surah opens with awfu bil-'uqud, fulfil the contracts, and Ma'arif al-Qur'an reads 5:2 as two articles of that contract. The first guards the marks of Allah against desecration. The second asks for even-handed justice towards everyone, friend or foe, and forbids answering one injustice with another. The verse is built on that plan. One verb, la tuhillu, do not treat as lawful, governs five objects, each given its own negative: the sha'a'ir of Allah, the sacred month, the offering, the garlands, and those heading for the Sacred House.",
            "bn": "সূরাটি শুরু হয়েছে আওফূ বিল-উকূদ দিয়ে: চুক্তিগুলো পূর্ণ করো। মাআরিফুল কুরআন ৫:২ আয়াতকে পড়ে সেই চুক্তিরই দুটি ধারা হিসেবে। প্রথম ধারা আল্লাহর নিদর্শনগুলোকে অবমাননা থেকে রক্ষা করে। দ্বিতীয় ধারা চায় সবার প্রতি সমান ইনসাফ, আপন হোক বা পর, বন্ধু হোক বা শত্রু, আর এক জুলুমের জবাবে আরেক জুলুম নিষেধ করে। আয়াতের গড়নও তেমনই। লা তুহিল্লূ, অর্থাৎ হালাল গণ্য কোরো না, এই একটি ক্রিয়ার অধীনে পাঁচটি জিনিস, প্রতিটির আগে আলাদা করে 'লা': আল্লাহর শাআইর, হারাম মাস, কুরবানির পশু, গলার মালা, আর পবিত্র ঘরের দিকে যাত্রী মানুষ।"
          },
          {
            "en": "What are the sha'a'ir? In at-Tabari's list, 'Ata said the sacred bounds of Allah: avoiding His displeasure and following His obedience. As-Suddi said the sacred precinct. Ibn Abbas, in one report, said the rites of Hajj, and in another, what one in ihram is forbidden to touch. At-Tabari prefers 'Ata's wide reading: a sha'irah is a marker by which something is known, and the prohibition came without restriction. Al-Qurtubi prefers al-Hasan's answer, the religion of Allah entire, for the same breadth.",
            "bn": "শাআইর বলতে কী বোঝায়? তাবারীর তালিকায় আতা বলেছেন, আল্লাহর নির্ধারিত পবিত্র সীমা: তাঁর অসন্তুষ্টি থেকে বেঁচে থাকা আর তাঁর আনুগত্য মেনে চলা। সুদ্দীর মতে হারাম এলাকা। ইবন আব্বাস (রাঃ)-এর এক বর্ণনায় হজের বিধিবিধান, আরেক বর্ণনায় ইহরাম অবস্থায় যা ছোঁয়া নিষেধ। তাবারী আতার প্রশস্ত অর্থটিকেই অগ্রাধিকার দেন। কারণ শাঈরা মানে এমন চিহ্ন যা দিয়ে কিছু চেনা যায়, আর নিষেধটি এসেছে কোনো শর্ত ছাড়াই। কুরতুবী একই ব্যাপকতার কারণে হাসানের উত্তরটি বেছে নেন: আল্লাহর গোটা দ্বীন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Month and the Marked Animal",
          "bn": "পবিত্র মাস ও চিহ্নিত পশু"
        },
        "p": [
          {
            "en": "Wa la ash-shahra al-harama: at-Tabari reads it as do not make the sacred month lawful by fighting your enemies in it, and names the month meant as Rajab of Mudar, while 'Ikrimah said Dhu al-Qa'dah. Al-Qurtubi takes the singular as naming the kind, all four sacred months, and counts shifting them, the nasi', as one way of making them lawful. The Muyassar lists the four as Dhu al-Qa'dah, Dhu al-Hijjah, Muharram and Rajab, and adds that this belonged to the early period of Islam.",
            "bn": "ওয়া লাশ-শাহরাল হারাম: তাবারীর ব্যাখ্যায় এর মানে, শত্রুর সঙ্গে লড়াই করে হারাম মাসকে হালাল বানিয়ো না। তাঁর মতে এখানে উদ্দিষ্ট মাস মুদার গোত্রের রজব, আর ইকরিমা বলেছেন জিলকদ। কুরতুবী একবচন শব্দটিকে জাতিবাচক ধরেন, তাতে চারটি হারাম মাসই এসে যায়। মাসগুলোকে আগে-পিছে সরানো, যাকে নাসী বলা হয়, সেটাকেও তিনি হালাল বানানোর একটি রূপ গণ্য করেন। মুয়াসসার চারটি মাসের নাম দেয়: জিলকদ, জিলহজ, মুহাররম ও রজব। সঙ্গে যোগ করে, এ বিধান ছিল ইসলামের প্রথম যুগের।"
          },
          {
            "en": "Al-hady is any camel, cow or sheep sent to the House as an offering, in al-Baghawi's and al-Qurtubi's definition. The qala'id, in the Muyassar, were braids of wool or hair on the neck, showing the animal was an offering and its owner bound for Hajj. Al-Baghawi cites 'A'ishah (RA), in a report al-Bukhari records (1696): I twisted the garlands of the Prophet's ﷺ camels with my own hands; then he garlanded them, marked them and sent them as offerings, and nothing that had been lawful for him became forbidden to him.",
            "bn": "হাদী হলো কুরবানির জন্য কাবায় পাঠানো যেকোনো পশু: উট, গরু বা ছাগল। বাগাভী ও কুরতুবী এভাবেই সংজ্ঞা দেন। মুয়াসসার বলে, কালাইদ ছিল পশম বা লোমের বিনুনি, যা পশুর গলায় ঝোলানো হতো। তাতে বোঝা যেত পশুটি কুরবানির জন্য, আর মালিক হজের পথে। বাগাভী আয়েশা (রাঃ)-এর একটি বর্ণনা আনেন, যা বুখারী (১৬৯৬) সংকলন করেছেন: নবী ﷺ-এর উটের মালা আমি নিজ হাতে পাকিয়েছিলাম। তারপর তিনি সেগুলো গলায় পরালেন, চিহ্ন দিলেন, কাবায় পাঠালেন। আর তাঁর জন্য যা হালাল ছিল, তার কিছুই তাঁর উপর হারাম হয়নি।"
          },
          {
            "en": "That is one reading of the garlands; there are others. 'Ata, in al-Baghawi, took them as the people who wore them: in the Jahiliyyah a man leaving the sanctuary hung bark from its trees on himself and his camels so that no one would touch him. Mujahid, 'Ata and Mutarrif took the word as the bark itself, forbidding the stripping of the sanctuary's trees. At-Tabari settles it by the grammar: the word is joined to what precedes, so the verse forbids violating whatever is garlanded, beast or man, and the garland stands for its wearer.",
            "bn": "মালার এটি একটি ব্যাখ্যা মাত্র, আরও আছে। বাগাভীর বর্ণনায় আতা এর মানে ধরেছেন মালা-পরা মানুষ। জাহিলিয়াতে কেউ হারাম এলাকা ছেড়ে বের হলে সেখানকার গাছের ছাল নিজের ও উটের গলায় ঝোলাত, যাতে কেউ তাকে স্পর্শ না করে। মুজাহিদ, আতা ও মুতাররিফ শব্দটিকে ছালই ধরেছেন, তাই তাঁদের মতে এখানে হারামের গাছের ছাল ছাড়ানো নিষেধ। তাবারী মীমাংসা করেন বাক্যের গঠন দিয়ে। শব্দটি আগের কথার সঙ্গে যুক্ত, তাই নিষেধ হলো মালা-পরা যেকোনো কিছুর অসম্মান, পশু হোক বা মানুষ। মালার উল্লেখ দিয়েই বোঝানো হয়েছে যে তা পরেছে তাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Travellers Seeking Bounty",
          "bn": "অনুগ্রহের খোঁজে যাত্রীরা"
        },
        "p": [
          {
            "en": "Wa la ammina al-bayta al-haram: nor those making for the Sacred House. Yabtaghuna fadlan min rabbihim wa ridwana: seeking bounty from their Lord, and good pleasure. Ibn Kathir names Mujahid, 'Ata, Qatada and others, for whom the bounty is trade, and Ibn Abbas for whom the pleasure is what they sought by their Hajj. Al-Baghawi adds that the pleasure is by their own claim, or that bounty was sought by all pilgrims and pleasure by the believers alone, since believers and idolaters both made the pilgrimage then.",
            "bn": "ওয়া লা আম্মীনাল বাইতাল হারাম: পবিত্র ঘরের দিকে যারা রওনা হয়েছে, তাদেরও না। ইয়াবতাগূনা ফাদলাম মির রাব্বিহিম ওয়া রিদওয়ানা: তারা রবের অনুগ্রহ ও সন্তুষ্টি খোঁজে। ইবন কাসীর মুজাহিদ, আতা, কাতাদাসহ কয়েকজনের নাম দেন, যাঁদের মতে অনুগ্রহ মানে ব্যবসা। আর ইবন আব্বাস (রাঃ)-এর মতে সন্তুষ্টি হলো হজ দিয়ে তারা যা চাইত। বাগাভী যোগ করেন, সন্তুষ্টির কথাটা তাদের নিজেদের ধারণা অনুযায়ী। অথবা অনুগ্রহ খুঁজত সব হাজিই, আর সন্তুষ্টি কেবল মুমিনরা, কারণ তখন মুমিন ও মুশরিক দুই দলই হজ করত।"
          },
          {
            "en": "Why the verse came, the tafsirs report but do not grade. At-Tabari gives, through chains that stop at as-Suddi and at 'Ikrimah, the story of al-Hutam ibn Hind al-Bakri. In as-Suddi's version he visited the Prophet ﷺ, left to consult his people, drove off a grazing herd of Madinah, and next year came as a pilgrim with garlanded offerings; in 'Ikrimah's he accepted Islam, then renounced it at al-Yamamah. Companions sought to intercept him, and the verse came. Al-Baghawi names him Shurayh ibn Dubay'ah. Ibn Zayd, in at-Tabari, places it instead in the year of the Conquest.",
            "bn": "আয়াতটি কেন নাযিল হলো, তাফসীরগুলো সে বর্ণনা দেয়, তবে মান যাচাই করে না। তাবারী সুদ্দী ও ইকরিমা পর্যন্ত গিয়ে থেমে যাওয়া সনদে হুতাম ইবন হিন্দ আল-বাকরীর ঘটনা আনেন। সুদ্দীর বর্ণনায় লোকটি নবী ﷺ-এর কাছে এসে নিজের লোকদের সঙ্গে পরামর্শের কথা বলে ফিরে যায়, পথে মদীনার চারণভূমির পশুপাল হাঁকিয়ে নেয়। পরের বছর সে মালা-পরানো কুরবানির পশু নিয়ে হজে আসে। ইকরিমার বর্ণনায় সে ইসলাম গ্রহণ করেছিল, পরে ইয়ামামায় গিয়ে মুরতাদ হয়ে যায়। সাহাবীরা তাকে পথে আটকাতে চাইলেন, তখন আয়াতটি নাযিল হলো। বাগাভী তার নাম দেন শুরাইহ ইবন দুবাইআ। অন্যদিকে তাবারীর উদ্ধৃত ইবন যায়দ ঘটনাটিকে রাখেন মক্কা বিজয়ের বছরে।"
          },
          {
            "en": "This needs saying plainly. These reports describe what one man did and what a few Companions wished to do, in a dispute of their own day; they license nothing against any living person or community. Al-Qurtubi quotes Ibn 'Atiyyah's reading of the clause: a kindness from Allah to the Arabs, so that hearts might open, people mix, come to the season, hear the Qur'an and find faith. As-Sa'di draws a duty from it, keeping the roads to the House safe, so that pilgrims fear neither for their lives nor for their goods.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ বর্ণনাগুলো একজন মানুষের কাজ আর কয়েকজন সাহাবীর একটি ইচ্ছার কথা বলে, তাঁদের নিজেদের কালের একটি বিরোধে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কুরতুবী এ অংশের ব্যাপারে ইবন আতিয়্যার ব্যাখ্যা উদ্ধৃত করেন: এটি আরবদের প্রতি আল্লাহর এক কোমলতা। যাতে মন খুলে যায়, মানুষ মেলামেশা করে, হজের মৌসুমে আসে, কুরআন শোনে, আর অন্তরে ঈমান ঢোকে। সা'দী এখান থেকে একটি দায়িত্ব বের করেন: কাবার পথগুলো নিরাপদ রাখা, যাতে যাত্রীরা প্রাণের ভয় বা মালের ভয় না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Was Any of It Abrogated?",
          "bn": "এর কোনো অংশ কি রহিত?"
        },
        "p": [
          {
            "en": "At-Tabari reports agreement that part of this verse was abrogated and disagreement over which part. Ash-Sha'bi said nothing in al-Ma'idah was abrogated except this verse. Mujahid, in one report, said 9:5, kill the idolaters wherever you find them, abrogated it; Qatada said ammina al-bayt was abrogated by Bara'ah, citing 9:5, 9:17 and 9:28. Mujahid, in another report, said nothing was abrogated but the bark garlands. At-Tabari himself holds that the clauses from the sacred month to ammina al-bayt were abrogated, resting on a consensus he reports that fighting idolaters is lawful in the sacred months.",
            "bn": "তাবারী জানান, আয়াতের কিছু অংশ রহিত হয়েছে, এ নিয়ে আলেমরা একমত। মতভেদ কোন অংশ, তা নিয়ে। শা'বী বলেছেন, সূরা মায়িদায় এই আয়াতটি ছাড়া আর কিছু রহিত হয়নি। মুজাহিদের এক বর্ণনায়, ৯:৫ আয়াত, মুশরিকদের যেখানে পাও হত্যা করো, এটিকে রহিত করেছে। কাতাদার মতে আম্মীনাল বাইত অংশটি রহিত করেছে সূরা বারাআত। তিনি ৯:৫, ৯:১৭ ও ৯:২৮ আয়াতের উল্লেখ করেন। মুজাহিদের আরেক বর্ণনায়, গাছের ছালের মালা ছাড়া কিছুই রহিত হয়নি। তাবারী নিজে মনে করেন, হারাম মাস থেকে আম্মীনাল বাইত পর্যন্ত অংশগুলো রহিত। তাঁর ভিত্তি একটি ইজমা, যা তিনি উল্লেখ করেন: হারাম মাসেও মুশরিকদের সঙ্গে লড়াই বৈধ।"
          },
          {
            "en": "Others read it differently. Ibn Kathir reports that al-Hasan, asked whether anything in al-Ma'idah was abrogated, answered no; al-Qurtubi records a group holding the verse unabrogated and about Muslims. As-Sa'di gives three positions on fighting in the sacred months: the majority hold it abrogated; others let the specific text restrict the general ones; some forbid starting a fight in them but not continuing it. Defensive fighting, he adds, is permitted by consensus, and he reads the pilgrims clause as narrowed by 9:28. This article takes no side and gives no ruling for today; that belongs to qualified scholars.",
            "bn": "অন্যরা ভিন্নভাবে পড়েছেন। ইবন কাসীর জানান, হাসানকে জিজ্ঞেস করা হয়েছিল মায়িদার কিছু রহিত হয়েছে কি না, তিনি বলেছিলেন: না। কুরতুবী একদল আলেমের মত উল্লেখ করেন, যাঁদের কাছে আয়াতটি অরহিত, আর এটি মুসলিমদের ব্যাপারে। হারাম মাসে লড়াই নিয়ে সা'দী তিনটি মত সাজান। অধিকাংশের মতে বিধানটি রহিত। অন্যদের মতে নির্দিষ্ট আয়াতটি ব্যাপক আয়াতগুলোকে সীমিত করে। কারও মতে এ মাসে লড়াই শুরু করা নিষেধ, তবে আগে শুরু হওয়া লড়াই চালিয়ে যাওয়া যায়। তিনি যোগ করেন, আত্মরক্ষার লড়াই সর্বসম্মতভাবে বৈধ। হাজিদের অংশটিকে তিনি ৯:২৮ দিয়ে সীমিত বলে পড়েন। এ লেখা কোনো পক্ষ নেয় না, আর আজকের জন্য কোনো বিধানও দেয় না। সে দায়িত্ব যোগ্য আলেমদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Let Not Their Hatred Carry You",
          "bn": "শত্রুতা যেন টেনে না নেয়"
        },
        "p": [
          {
            "en": "Wa la yajrimannakum shana'anu qawmin: Ibn Abbas and Qatada, in at-Tabari, gloss it as let not the hatred of a people carry you. Another Kufan, al-Farra' in al-Baghawi, heard it as let it not earn you; some Basrans as let it not make it due to you. At-Tabari finds the three close, since whoever carries a man to a hatred has earned it for him, and prefers Ibn Abbas and Qatada for clarity. Al-Qurtubi notes the hatred meant is the believers' own, borne towards that people.",
            "bn": "ওয়া লা ইয়াজরিমান্নাকুম শানাআনু কাওম: তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) ও কাতাদা এর অর্থ করেন, কোনো সম্প্রদায়ের প্রতি বিদ্বেষ যেন তোমাদের টেনে না নেয়। কূফার আরেক ভাষাবিদ, বাগাভীর বর্ণনায় ফাররা, অর্থ করেছেন: যেন তোমাদের অর্জন না করায়। বসরার কয়েকজন অর্থ করেছেন, যেন তোমাদের উপর তা অবধারিত না করে। তাবারীর মতে তিনটি অর্থ কাছাকাছি। যে কাউকে বিদ্বেষের দিকে টেনে নেয়, সে তার জন্য বিদ্বেষ অর্জনও করিয়ে দেয়। তবু স্পষ্টতার জন্য তিনি ইবন আব্বাস ও কাতাদার ব্যাখ্যা নেন। কুরতুবী মনে করিয়ে দেন, বিদ্বেষটা মুমিনদের নিজেদের, সেই সম্প্রদায়ের প্রতি।"
          },
          {
            "en": "Then a reading difference that changes the time. Most read an saddukum, because they barred you; Ibn Kathir the reciter and Abu 'Amr read in saddukum, if they bar you, as al-Baghawi and al-Qurtubi report. At-Tabari accepts both as well-known and sound, though an is clearer, since the surah came after Hudaybiyyah and the barring had already happened; in fits those of Quraysh who tried to bar them at the Conquest. Al-Qurtubi reports an-Nahhas saying leading scholars rejected in, since the verse came in the eighth year and the barring was in the sixth.",
            "bn": "এরপর এক কিরাআতের পার্থক্য, যাতে সময়টাই বদলে যায়। অধিকাংশ পড়েছেন আন সাদ্দূকুম: কারণ তারা তোমাদের বাধা দিয়েছিল। কারী ইবন কাসীর ও আবূ আমর পড়েছেন ইন সাদ্দূকুম: যদি তারা বাধা দেয়। বাগাভী ও কুরতুবী এ কথা জানান। তাবারী দুটিকেই প্রসিদ্ধ ও শুদ্ধ মানেন। তবে আন পাঠটি তাঁর কাছে বেশি স্পষ্ট, কারণ সূরাটি হুদাইবিয়ার পরে নাযিল হয়েছে, বাধা তখন ঘটেই গেছে। আর ইন পাঠটি খাটে কুরাইশের সেই লোকদের বেলায়, যারা মক্কা বিজয়ের দিন বাধা দিতে চেয়েছিল। কুরতুবী নাহহাসের কথা উদ্ধৃত করেন: বড় আলেমরা ইন পাঠ মানেননি, কারণ আয়াত এসেছে অষ্টম হিজরিতে, আর বাধা ছিল ষষ্ঠ হিজরিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fair to Those Who Barred You",
          "bn": "যারা বাধা দিয়েছিল, তাদের প্রতিও ন্যায়"
        },
        "p": [
          {
            "en": "Ibn Kathir gives a setting from Ibn Abi Hatim, with a chain ending at Zayd ibn Aslam: at Hudaybiyyah, when the idolaters had barred the Prophet ﷺ and his Companions from the House, idolaters from the east passed by intending 'umrah, and the Companions said, we will bar these as their fellows barred us. Then the verse came. Al-Qurtubi gives it from Ibn Zayd. The report describes one moment of anger in the first community; it licenses nothing against any living person or community.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে একটি প্রেক্ষাপট আনেন, যার সনদ গিয়ে শেষ হয় যায়দ ইবন আসলামে। হুদাইবিয়ায় মুশরিকরা নবী ﷺ ও সাহাবীদের কাবায় যেতে বাধা দিয়েছিল। তখন পূর্বাঞ্চলের কিছু মুশরিক উমরার নিয়তে পাশ দিয়ে যাচ্ছিল। সাহাবীরা বললেন, এদের সঙ্গীরা যেমন আমাদের আটকেছে, আমরাও এদের আটকাব। তখন আয়াতটি নাযিল হলো। কুরতুবী একই ঘটনা আনেন ইবন যায়দ থেকে। বর্ণনাটি প্রথম যুগের মুসলিম সমাজের ক্ষোভের একটি মুহূর্তের কথা বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "As-Sa'di: let not their hatred, enmity and aggression carry you to aggression against them in search of relief; the servant must keep the path of justice even when wronged, and may not lie to whoever lied to him or betray whoever betrayed him. Ibn Kathir: justice is owed by everyone, to everyone, in every state, and he quotes an early saying, you have not treated whoever disobeyed Allah concerning you with anything like obeying Allah concerning him. Ma'arif al-Qur'an: friend and foe weigh equally on that scale.",
            "bn": "সা'দী বলেন, তাদের বিদ্বেষ, শত্রুতা আর বাড়াবাড়ি যেন মনের জ্বালা মেটাতে তোমাদের পাল্টা বাড়াবাড়িতে না টেনে নেয়। বান্দার উপর জুলুম হলেও তাকে ইনসাফের পথেই থাকতে হবে। যে তার সঙ্গে মিথ্যা বলেছে, তার সঙ্গে মিথ্যা বলা যাবে না। যে খেয়ানত করেছে, তার সঙ্গেও খেয়ানত চলবে না। ইবন কাসীরের ভাষায়, ইনসাফ সবার উপর ওয়াজিব, সবার বেলায়, সব অবস্থায়। তিনি প্রথম যুগের এক উক্তি উদ্ধৃত করেন: তোমার ব্যাপারে যে আল্লাহর নাফরমানি করেছে, তার ব্যাপারে আল্লাহর আনুগত্য করার মতো ভালো আচরণ তার সঙ্গে আর হয় না। মাআরিফুল কুরআনের কথায়, সেই দাঁড়িপাল্লায় বন্ধু আর শত্রুর ওজন সমান।"
          },
          {
            "en": "At-Tabari defines an ta'tadu as overstepping the limit Allah set regarding them, and adds: hold to obedience to Allah in what you like and in what you dislike. Was the clause abrogated? Ibn Zayd said jihad abrogated it; Mujahid said it was not. At-Tabari prefers Mujahid, since the words can mean overstepping the truth in what Allah commanded, and abrogation needs a proof that compels acceptance. Further on, 5:8 takes up the same hatred again and turns it towards justice itself; that verse has its own article.",
            "bn": "তাবারীর ব্যাখ্যায় আন তা'তাদূ মানে তাদের ব্যাপারে আল্লাহর বেঁধে দেওয়া সীমা ছাড়িয়ে যাওয়া। তিনি যোগ করেন: যা ভালো লাগে আর যা ভালো লাগে না, দুই ক্ষেত্রেই আল্লাহর আনুগত্য আঁকড়ে থাকো। এ অংশটি কি রহিত? ইবন যায়দের মতে জিহাদের বিধান একে রহিত করেছে। মুজাহিদের মতে করেনি। তাবারী মুজাহিদের মত নেন। কারণ শব্দগুলোর অর্থ হতে পারে আল্লাহর আদেশে হক ছাড়িয়ে যাওয়া। আর রহিত বলতে হলে এমন দলিল লাগে, যা মেনে নিতে বাধ্য করে। সামনে ৫:৮ আয়াত একই বিদ্বেষের কথা আবার তোলে, এবার সরাসরি ইনসাফের প্রসঙ্গে। সে আয়াতের আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Birr, Taqwa, Ithm, 'Udwan",
          "bn": "বির, তাকওয়া, ইসম, উদওয়ান"
        },
        "p": [
          {
            "en": "Wa ta'awanu 'ala al-birri wat-taqwa: let some of you help others, as at-Tabari and as-Sa'di gloss it. Ibn Abbas and Abu al-'Aliyah, in at-Tabari: birr is what you were commanded, taqwa what you were forbidden. As-Sa'di widens both: birr gathers everything Allah loves, outward and inward, the rights of Allah and of people; taqwa here gathers the leaving of all He dislikes. Al-Qurtubi notes some call the pair one meaning, repeated for emphasis, and quotes Ibn 'Atiyyah calling that loose: birr covers the obligatory and the recommended, taqwa the guarding of the obligatory.",
            "bn": "ওয়া তাআওয়ানূ আলাল বিররি ওয়াত-তাকওয়া: তোমরা একে অন্যকে সাহায্য করো। তাবারী ও সা'দী এভাবেই ব্যাখ্যা করেন। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) ও আবুল আলিয়া বলেন, বির হলো যা করতে আদেশ করা হয়েছে, আর তাকওয়া হলো যা থেকে নিষেধ করা হয়েছে। সা'দী দুটিকেই আরও প্রশস্ত করেন। আল্লাহ যা ভালোবাসেন, প্রকাশ্য বা গোপন, আল্লাহর হক বা মানুষের হক, সবই বিরের মধ্যে পড়ে। আর এখানে তাকওয়া মানে তিনি যা অপছন্দ করেন, তার সবকিছু ছেড়ে দেওয়া। কুরতুবী জানান, কেউ কেউ দুটিকে একই অর্থের পুনরাবৃত্তি বলেছেন। ইবন আতিয়্যা তা ঢিলেঢালা কথা মনে করেন: বির ফরজ ও মুস্তাহাব দুটোই ধরে, আর তাকওয়া ফরজের হেফাজত।"
          },
          {
            "en": "Wa la ta'awanu 'ala al-ithmi wal-'udwan. At-Tabari: ithm is leaving what Allah commanded, and 'udwan overstepping what He set in your religion and laid down for yourselves and others. As-Sa'di: ithm is daring the sins that bring guilt, and 'udwan aggression against people in their blood, wealth and honour. At-Tabari also ties the clause back to the grudge: help each other to stop at the limit Allah set regarding the people who barred you and everyone else, and not to cross it.",
            "bn": "ওয়া লা তাআওয়ানূ আলাল ইসমি ওয়াল-উদওয়ান। তাবারীর মতে ইসম হলো আল্লাহর আদেশ পালন না করা। আর উদওয়ান হলো দ্বীনে তিনি যে সীমা দিয়েছেন এবং নিজের ও অন্যের ব্যাপারে যা নির্ধারণ করেছেন, তা ছাড়িয়ে যাওয়া। সা'দীর মতে ইসম হলো এমন গুনাহে দুঃসাহস দেখানো, যা মানুষকে অপরাধী করে। আর উদওয়ান মানুষের জান, মাল ও ইজ্জতের উপর হামলা। তাবারী অংশটিকে আগের বিদ্বেষের কথার সঙ্গেও জুড়ে দেন। যারা বাধা দিয়েছিল তাদের ব্যাপারে, আর অন্য সবার ব্যাপারেও, আল্লাহর বেঁধে দেওয়া সীমায় থামতে একে অন্যকে সাহায্য করো, সীমা পেরোতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Helping a Brother by Stopping Him",
          "bn": "থামিয়ে দেওয়াই ভাইকে সাহায্য"
        },
        "p": [
          {
            "en": "Al-Baghawi, on this verse, cites a narration that Muslim records in his Sahih (2553), from an-Nawwas ibn Sam'an (RA): I asked the Messenger of Allah ﷺ about birr and ithm, and he said: \"Birr is good character, and ithm is what wavers in your chest and you dislike that people should come to know of it.\" Both of the verse's words are defined in one answer, and the test it gives for ithm is an inward one: the unease, and the wish that nobody find out.",
            "bn": "বাগাভী এ আয়াতের আলোচনায় নাওয়াস ইবন সাম'আন (রাঃ)-এর একটি বর্ণনা আনেন, যা মুসলিম তাঁর সহীহ গ্রন্থে (২৫৫৩) সংকলন করেছেন: আমি আল্লাহর রাসূল ﷺ-কে বির ও ইসম সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন: \"বির হলো সুন্দর চরিত্র। আর ইসম হলো যা তোমার বুকে খচখচ করে, আর তুমি চাও না মানুষ তা জেনে ফেলুক।\" আয়াতের দুটি শব্দেরই সংজ্ঞা এক উত্তরে এসে গেল। আর ইসম চেনার যে মাপকাঠি তিনি দিলেন, তা ভেতরের: মনের অস্বস্তি, আর কেউ যেন টের না পায় সেই ইচ্ছা।"
          },
          {
            "en": "Ibn Kathir cites another, which al-Bukhari records (6952) from Anas (RA): the Messenger of Allah ﷺ said, \"Help your brother, whether he is a wrongdoer or wronged.\" A man said, Messenger of Allah, I help him when he is wronged; tell me, when he is a wrongdoer, how do I help him? He said: \"You restrain him, or prevent him, from wrongdoing, for that is helping him.\" Ma'arif al-Qur'an draws the lesson: the verse makes birr and taqwa the ground of help, so a brother moving towards injustice is helped by having his hand held back.",
            "bn": "ইবন কাসীর আরেকটি বর্ণনা আনেন, যা বুখারী (৬৯৫২) আনাস (রাঃ) থেকে সংকলন করেছেন। আল্লাহর রাসূল ﷺ বললেন: \"তোমার ভাইকে সাহায্য করো, সে জালিম হোক বা মাজলুম।\" একজন বলল, হে আল্লাহর রাসূল, মাজলুম হলে তো তাকে সাহায্য করব। কিন্তু জালিম হলে কীভাবে সাহায্য করব, বলুন? তিনি বললেন: \"তাকে জুলুম থেকে আটকাবে বা বিরত রাখবে, সেটাই তাকে সাহায্য করা।\" মাআরিফুল কুরআন এখান থেকে শিক্ষা টানে। আয়াত সাহায্যের ভিত্তি বানিয়েছে বির ও তাকওয়াকে। তাই যে ভাই অন্যায়ের দিকে এগোচ্ছে, তার হাত টেনে ধরাই তাকে সাহায্য।"
          },
          {
            "en": "The verse closes: wattaqu Allah, inna Allaha shadidu al-'iqab, fear Allah; Allah is severe in penalty. At-Tabari reads it as a warning to whoever oversteps His limit: beware of meeting Him having crossed it. As-Sa'di adds that the penalty may be immediate or deferred. The next verse, 5:3, turns to the forbidden foods and the religion perfected, ground for its own reading.",
            "bn": "আয়াত শেষ হয়: ওয়াত্তাকুল্লাহ, ইন্নাল্লাহা শাদীদুল ইকাব, আল্লাহকে ভয় করো, আল্লাহ শাস্তিদানে কঠোর। তাবারী একে পড়েন সীমালঙ্ঘনকারীর প্রতি সতর্কবাণী হিসেবে: সীমা পেরিয়ে তাঁর সামনে হাজির হওয়া থেকে সাবধান। সা'দী যোগ করেন, সে শাস্তি তাৎক্ষণিকও হতে পারে, বিলম্বিতও। পরের আয়াত ৫:৩ চলে যায় হারাম খাদ্য আর পূর্ণাঙ্গ দ্বীনের ঘোষণায়, যা আলাদা পাঠের বিষয়।"
          }
        ]
      }
    ]
  },
  "5:5": {
    "sections": [
      {
        "h": {
          "en": "Today, and Why Again",
          "bn": "আজ, আবার কেন"
        },
        "p": [
          {
            "en": "Al-yawma uhilla lakumu at-tayyibat: this day the good things are made lawful for you. The good things were already named in 5:4, so why say it again? Al-Qurtubi answers that the verse returns to them for emphasis, tying this permission to the same 'today' in which the religion was perfected, and that it answers the question they had asked: what has been made lawful for us? He records a further reading too: 'this day' is the age of Muhammad ﷺ, the season in which Islam came into the open.",
            "bn": "আল-ইয়াওমা উহিল্লা লাকুমুত তাইয়িবাত: আজ তোমাদের জন্য পবিত্র জিনিসগুলো হালাল করা হলো। পবিত্র জিনিসের কথা তো ৫:৪ আয়াতেই এসেছে। তাহলে আবার কেন? কুরতুবীর জবাব, জোর দেওয়ার জন্যই কথাটা ফিরে এসেছে। এই অনুমতিকে বাঁধা হয়েছে সেই 'আজ'-এর সঙ্গে, যেদিন দ্বীন পূর্ণ করা হলো। আর এটা তাদের প্রশ্নেরই উত্তর: আমাদের জন্য কী হালাল? তিনি আরেকটি ব্যাখ্যাও উল্লেখ করেন: 'আজ' মানে মুহাম্মাদ ﷺ এর যুগ, যে কালে ইসলাম প্রকাশ্যে এসে ছড়িয়ে পড়ল।"
          },
          {
            "en": "As-Sa'di reads the repetition as a reminder of favour. Allah permitted what His servants' need calls for, and naming it again invites them to thank Him and to remember Him often. Ma'arif al-Qur'an dates this day to the Day of 'Arafah in the final Hajj of 10 AH, and draws from it that good things already lawful would now stay lawful for good, since revelation was nearing its close.",
            "bn": "সা'দী এই পুনরাবৃত্তিকে দেখেন অনুগ্রহের স্মরণ হিসেবে। বান্দার যা দরকার, আল্লাহ তা হালাল করেছেন। কথাটা আবার বলার মধ্যে আছে দাওয়াত: তাঁর শুকরিয়া আদায় করো, বেশি বেশি তাঁর জিকির করো। মাআরিফুল কুরআন এই দিনটিকে চিহ্নিত করে ১০ হিজরির শেষ হজ্জের আরাফার দিন হিসেবে। সেখান থেকে তার সিদ্ধান্ত, যে পবিত্র জিনিস আগে থেকেই হালাল ছিল, তা এখন চিরকালের জন্য হালাল থাকবে, কারণ ওহীর ধারা তখন শেষের পথে।"
          }
        ]
      },
      {
        "h": {
          "en": "Meat From the Earlier Scripture",
          "bn": "আগের কিতাবধারীদের যবেহ"
        },
        "p": [
          {
            "en": "Wa ta'amu alladhina utu al-kitaba hillun lakum: and the food of those given the Scripture is lawful for you. Ta'am covers whatever is eaten, but al-Qurtubi notes that many interpreters take it here to mean slaughtered animals in particular. At-Tabari gives that gloss through chains from Mujahid, Ibrahim an-Nakha'i, Ibn 'Abbas, al-Hasan, Qatada and as-Suddi. Ibn Kathir names a longer list, among them Abu Umamah, Sa'id ibn Jubayr, 'Ikrimah and Makhul, and calls the lawfulness of their slaughter a matter the scholars agree on.",
            "bn": "ওয়া তাআমুল্লাযীনা উতুল কিতাবা হিল্লুল লাকুম: আর কিতাবপ্রাপ্তদের খাবার তোমাদের জন্য হালাল। তাআম শব্দে আহার্য সব কিছুই পড়ে। তবে কুরতুবী জানান, বহু মুফাসসিরের মতে এখানে এর মানে বিশেষ করে যবেহ করা পশু। তাবারী এই ব্যাখ্যা এনেছেন মুজাহিদ, ইবরাহীম নাখাঈ, ইবনু আব্বাস (রাঃ), হাসান, কাতাদা ও সুদ্দীর সনদে। ইবন কাসীরের তালিকা আরও লম্বা। তাতে আছেন আবু উমামা (রাঃ), সাঈদ ইবনু জুবাইর, ইকরিমা, মাকহুল প্রমুখ। তাঁর ভাষায়, তাদের যবেহ হালাল হওয়ার ব্যাপারে আলেমগণ একমত।"
          },
          {
            "en": "Why meat, and not bread? As-Sa'di reasons that grain and fruit are lawful from anyone, yet the verse ties this food to them: it is theirs because they slaughtered it. Al-Qurtubi adds that slaughter, unlike baking bread or pressing oil, needs religion and intention, so analogy would have barred it; Allah made a concession, and the text lifted it out of analogy. Ibn Kathir gives the reason: they hold slaughter for other than Allah forbidden and mention only His name, even while believing of Him what He is far above.",
            "bn": "রুটি নয়, মাংস কেন? সা'দীর যুক্তি, শস্য আর ফল যে কারও কাছ থেকেই হালাল। অথচ আয়াত এই খাবারটিকে তাদের নামের সঙ্গে জুড়ে দিয়েছে। মানে খাবারটি তাদের, কারণ যবেহ হয়েছে তাদের হাতে। কুরতুবী যোগ করেন, রুটি সেঁকা বা তেল নিংড়ানোর মতো কাজ নয় যবেহ। এতে দ্বীন আর নিয়ত লাগে। তাই কিয়াসের হিসাবে তা নিষিদ্ধ হওয়ার কথা ছিল। আল্লাহ ছাড় দিয়েছেন, আর নস একে কিয়াসের বাইরে নিয়ে এসেছে। কারণটা ইবন কাসীর বলে দেন: আল্লাহ ছাড়া অন্যের নামে যবেহকে তারা হারাম মনে করে, যবেহের সময় কেবল তাঁর নামই নেয়। যদিও আল্লাহ সম্পর্কে তাদের এমন বিশ্বাস আছে, যা থেকে তিনি বহু ঊর্ধ্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Another Name Is Spoken",
          "bn": "যবেহে অন্য নাম নিলে"
        },
        "p": [
          {
            "en": "What if a Christian says 'in the name of the Messiah' over the animal? Al-Qurtubi sets out both sides. Ibn 'Abbas, he reports, read 6:121, do not eat that over which Allah's name has not been mentioned, and took this verse as its exception, even when a Christian names the Messiah or a Jew names 'Uzayr, because they slaughter by their religion. 'Ata said to eat it, since Allah permitted their slaughter knowing what they say. Az-Zuhri, ash-Sha'bi and Makhul held the same.",
            "bn": "কোনো খ্রিস্টান যদি পশুর উপর 'মসীহের নামে' বলে, তখন? কুরতুবী দুই পক্ষই তুলে ধরেন। তাঁর বর্ণনায়, ইবনু আব্বাস (রাঃ) ৬:১২১ আয়াত পড়েছেন, যার উপর আল্লাহর নাম নেওয়া হয়নি তা খেয়ো না, তারপর এই আয়াতকে তার ব্যতিক্রম ধরেছেন। খ্রিস্টান মসীহের নাম নিলেও, ইহুদি উযাইরের নাম নিলেও, কারণ তারা নিজেদের ধর্মমতেই যবেহ করে। আতা বলেছেন, খাও, আল্লাহ জেনেশুনেই তাদের যবেহ হালাল করেছেন, তারা কী বলে তা তিনি জানেন। যুহরী, শা'বী ও মাকহুলেরও একই মত।"
          },
          {
            "en": "The other side held that if you hear a scriptuary name anyone but Allah, you do not eat. Al-Qurtubi gives this from 'Ali, 'A'ishah and Ibn 'Umar among the Companions, and from Tawus and al-Hasan, all holding to 6:121. Malik said, 'I dislike it,' and did not forbid it. Al-Baghawi reports that 'Umar held it unlawful, yet counts most scholars on the permitting side. Ma'arif al-Qur'an puts most Companions, Successors and imams against eating it. The sources disagree even on where the majority stood; both accounts stay.",
            "bn": "অন্য পক্ষের মত, কিতাবধারীকে আল্লাহ ছাড়া অন্য কারও নাম নিতে শুনলে সে পশু খাবে না। কুরতুবী এ মত এনেছেন সাহাবিদের মধ্যে আলী, আয়েশা ও ইবনু উমর (রাঃ) থেকে, আর তাউস ও হাসান থেকে। সবার দলিল ৬:১২১ আয়াত। ইমাম মালিক বলেছেন, আমি এটা অপছন্দ করি, তবে হারাম বলেননি। বাগাভী জানান, উমর (রাঃ) একে হালাল মনে করতেন না। অথচ তিনিই অধিকাংশ আলেমকে হালালের পক্ষে গোনেন। মাআরিফুল কুরআনের মতে সাহাবি, তাবেঈ ও ইমামদের বেশির ভাগ এমন পশু খাওয়ার বিপক্ষে। সংখ্যাগরিষ্ঠ কোন দিকে, সে প্রশ্নেও সূত্রগুলো একমত নয়। তাই দুই বিবরণই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Banu Taghlib and Belonging",
          "bn": "বনু তাগলিবের প্রশ্ন"
        },
        "p": [
          {
            "en": "A harder case came from the Arab tribes who had taken up Christianity. At-Tabari carries 'Ali's ruling through several chains: do not eat the slaughter of the Christians of Banu Taghlib, for they have held to nothing of Christianity except drinking wine. Ibn 'Abbas, in a report at-Tabari gives through 'Ikrimah, said the opposite: eat their slaughter and marry their women, and he recited 5:51, whoever takes them as allies is one of them. Yet at-Tabari also keeps a report from Ibn 'Abbas forbidding the slaughter of Arab Christians.",
            "bn": "আরও কঠিন প্রশ্ন উঠেছিল আরবের সেই গোত্রগুলো নিয়ে, যারা খ্রিস্টধর্ম গ্রহণ করেছিল। তাবারী কয়েকটি সনদে আলী (রাঃ)-এর ফয়সালা এনেছেন: বনু তাগলিবের খ্রিস্টানদের যবেহ খেয়ো না, কারণ মদপান ছাড়া খ্রিস্টধর্মের আর কিছুই তারা ধরে রাখেনি। ইকরিমার সূত্রে তাবারী ইবনু আব্বাস (রাঃ)-এর উল্টো মতও এনেছেন: তাদের যবেহ খাও, তাদের মেয়েদের বিয়ে করো। দলিল হিসেবে তিনি ৫:৫১ আয়াত পড়েছেন, তোমাদের যে তাদের বন্ধু বানায়, সে তাদেরই একজন। তবে তাবারী ইবনু আব্বাস (রাঃ) থেকে এমন বর্ণনাও রেখেছেন, যাতে আরব খ্রিস্টানদের যবেহ নিষেধ করা হয়েছে।"
          },
          {
            "en": "Al-Shafi'i, as at-Tabari reports him, limited the verse to the Israelites who first received the Torah and the Gospel, and al-Qurtubi counts 'Ali's view as al-Shafi'i's. At-Tabari disagrees: 'Ali barred Taghlib because they had dropped what Christians hold lawful and unlawful, wine aside, not because of their lineage, and he calls al-Shafi'i's reading a mistake. On the majority the sources part again. Al-Qurtubi writes that most of the community permit every Christian's slaughter, Taghlib or not; Ibn Kathir writes that by the majority view the slaughter of the Arab Christians is not eaten.",
            "bn": "তাবারীর বর্ণনায় শাফেঈ আয়াতটিকে সীমিত রেখেছেন সেই বনী ইসরাঈলের মধ্যে, যারা প্রথম তাওরাত ও ইঞ্জিল পেয়েছিল। কুরতুবীও আলী (রাঃ)-এর মতকে শাফেঈর মত বলে ধরেন। তাবারী এখানে দ্বিমত করেন। তাঁর মতে আলী (রাঃ) তাগলিবকে নিষেধ করেছিলেন বংশের কারণে নয়। কারণ ছিল, মদ বাদে খ্রিস্টানরা যা হালাল-হারাম মানে, তারা তা ছেড়ে দিয়েছিল। শাফেঈর ব্যাখ্যাকে তিনি ভুল বলেন। সংখ্যাগরিষ্ঠের প্রশ্নে সূত্রগুলো আবার আলাদা। কুরতুবী লেখেন, উম্মাহর অধিকাংশ প্রত্যেক খ্রিস্টানের যবেহ হালাল মনে করে, তাগলিব হোক বা না হোক। ইবন কাসীর লেখেন, অধিকাংশের মতে আরব খ্রিস্টানদের যবেহ খাওয়া হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Food, Their Plates",
          "bn": "আপনার খাবার, তাদের পাত্র"
        },
        "p": [
          {
            "en": "Wa ta'amukum hillun lahum: and your food is lawful for them. Al-Baghawi relays az-Zajjaj: the address is to the Muslims, so it is lawful for you to feed them. Ibn Kathir and as-Sa'di read it the same way, and Ibn Kathir calls it reciprocity: you may feed them from your slaughter as you eat from theirs. Al-Qurtubi draws a different point, that they are addressed by the details of our law; if they buy meat from us, the meat is lawful to them and the price lawful to us.",
            "bn": "ওয়া তাআমুকুম হিল্লুল লাহুম: আর তোমাদের খাবার তাদের জন্য হালাল। বাগাভী যাজ্জাজের ব্যাখ্যা আনেন: সম্বোধনটা মুসলমানদের প্রতি, মানে তাদের খাওয়ানো তোমাদের জন্য বৈধ। ইবন কাসীর ও সা'দীও এভাবেই বোঝেন। ইবন কাসীর একে বলেন পারস্পরিকতা: তোমরা যেমন তাদের যবেহ খাও, তেমনি নিজেদের যবেহ থেকে তাদের খাওয়াতে পারো। কুরতুবী অন্য একটা দিক বের করেন। তাঁর মতে এতে বোঝা যায়, আমাদের শরীয়তের খুঁটিনাটিতেও তারা সম্বোধিত। তারা আমাদের কাছ থেকে মাংস কিনলে মাংস তাদের জন্য হালাল, আর দামটা আমাদের জন্য।"
          },
          {
            "en": "On their cooking pots, al-Qurtubi cites a report from Muslim that al-Bukhari also records, at 5478: Abu Tha'labah al-Khushani asked whether, living in a land of a people of the Scripture, they could eat from their utensils. The Prophet ﷺ said: 'As for what you have mentioned about the people of the Scripture, if you can get utensils other than theirs, do not eat out of theirs, but if you cannot get other than theirs, wash their utensils and eat out of it.' The answer goes on to hunting, and none of it was said about this verse.",
            "bn": "তাদের হাঁড়ি-পাতিল প্রসঙ্গে কুরতুবী মুসলিমের বরাতে একটি হাদীস আনেন, যা বুখারীও ৫৪৭৮ নম্বরে বর্ণনা করেছেন। আবু সা'লাবা খুশানী (রাঃ) জানতে চেয়েছিলেন, তাঁরা কিতাবধারী এক জাতির দেশে থাকেন, তাদের পাত্রে খাওয়া চলবে কি? নবী ﷺ বললেন: কিতাবধারীদের ব্যাপারে তুমি যা বললে, যদি তাদের পাত্র ছাড়া অন্য পাত্র পাও, তবে তাদের পাত্রে খেয়ো না। আর অন্য পাত্র না পেলে সেগুলো ধুয়ে নাও, তারপর তাতে খাও। জবাবের বাকি অংশ শিকার নিয়ে। এর কোনো কথাই এই আয়াত সম্পর্কে বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Free Women or Chaste Women",
          "bn": "স্বাধীন নারী, নাকি সচ্চরিত্রা"
        },
        "p": [
          {
            "en": "What does muhsanat, in both its mentions, mean here? At-Tabari sets out the split. A group took it as free women, chaste or not, and barred slave women of the People of the Book, since 4:25 allows marrying slave women only if they are believers; Mujahid is reported saying 'of the free women'. Others took it as chaste women, free or slave, and barred the unchaste of both communities: Mujahid in another report, as-Suddi and Sufyan. Ash-Sha'bi defined a Jewish or Christian woman's ihsan as guarding herself from zina and bathing after janabah.",
            "bn": "আয়াতে মুহসানাত শব্দটি দুবার এসেছে। এখানে এর মানে কী? তাবারী মতভেদটা খুলে দেখান। এক দলের মতে এর মানে স্বাধীন নারী, সচ্চরিত্রা হোক বা না হোক। তারা কিতাবধারীদের দাসী বিয়ে নিষেধ করেছেন, কারণ ৪:২৫ আয়াত দাসী বিয়ের অনুমতি দেয় কেবল সে মুমিন হলে। মুজাহিদ থেকে বর্ণিত আছে, 'স্বাধীন নারীদের মধ্য থেকে'। অন্যদের মতে এর মানে সচ্চরিত্রা নারী, স্বাধীন হোক বা দাসী। তারা দুই সম্প্রদায়েরই চরিত্রহীন নারীকে নিষেধ করেছেন। এ মত মুজাহিদের আরেক বর্ণনায়, আর সুদ্দী ও সুফিয়ানের। শা'বীর সংজ্ঞায় ইহুদি বা খ্রিস্টান নারীর ইহসান হলো যিনা থেকে নিজেকে রক্ষা করা আর জানাবাতের পর গোসল করা।"
          },
          {
            "en": "At-Tabari's own preference is free women of both communities, because Allah allowed a free man to marry a slave woman only if she was a believer; and he holds that a free woman who has fallen into indecency is still lawful to marry, citing 24:32. Ibn Kathir leans the other way: the majority view here, and the likelier, is a free woman who is also chaste, and the word's apparent sense is chastity, as in 4:25. As-Sa'di and al-Muyassar join the two senses: free and chaste. The difference stands.",
            "bn": "তাবারী নিজে স্বাধীন নারীর অর্থটাই বেছে নেন, দুই সম্প্রদায়ের ক্ষেত্রেই। কারণ আল্লাহ স্বাধীন পুরুষকে দাসী বিয়ের অনুমতি দিয়েছেন কেবল সে মুমিন হলে। তাঁর মতে কোনো স্বাধীন নারী অশ্লীল কাজে জড়িয়ে পড়লেও তাকে বিয়ে করা হালাল। দলিল হিসেবে তিনি ২৪:৩২ আয়াত আনেন। ইবন কাসীরের ঝোঁক অন্য দিকে। তাঁর মতে এখানে অধিকাংশের মত, আর বেশি সঙ্গত মতও, হলো এমন স্বাধীন নারী, যে সচ্চরিত্রাও। শব্দটির বাহ্যিক অর্থও সতীত্ব, যেমন ৪:২৫ আয়াতে। সা'দী আর মুয়াসসার দুই অর্থ একসঙ্গে নেন: স্বাধীন এবং সচ্চরিত্রা। মতভেদটা তাই থেকেই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Permitted, Yet Not Pressed",
          "bn": "অনুমতি আছে, তাগিদ নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir reports that a number of Companions married Christian women and saw no harm in it, taking this verse as an exception to 2:221, do not marry women who associate partners with Allah until they believe. He relays from Ibn Abi Hatim a report from Ibn 'Abbas that people held back from such marriages after 2:221 until this verse came. At-Tabari reports Sa'id ibn al-Musayyib and al-Hasan saying Allah permitted it knowingly.",
            "bn": "ইবন কাসীর জানান, কয়েকজন সাহাবি খ্রিস্টান নারী বিয়ে করেছিলেন এবং তাতে দোষ দেখেননি। তাঁরা এই আয়াতকে ধরেছিলেন ২:২২১ আয়াতের ব্যতিক্রম হিসেবে, যেখানে বলা হয়েছে, মুশরিক নারীরা ঈমান না আনা পর্যন্ত তাদের বিয়ে করো না। তিনি ইবনু আবী হাতিমের সূত্রে ইবনু আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন: ২:২২১ নাযিলের পর লোকেরা এমন বিয়ে থেকে বিরত ছিল, এই আয়াত আসা পর্যন্ত। তাবারী সাঈদ ইবনুল মুসাইয়িব ও হাসানের কথা আনেন: আল্লাহ জেনেবুঝেই এটা হালাল করেছেন।"
          },
          {
            "en": "Ibn 'Umar held back. Al-Bukhari records, at 5285, from Nafi' that whenever Ibn 'Umar was asked about marrying a Christian lady or a Jewess, he would say: 'Allah has made it unlawful for the believers to marry ladies who ascribe partners in worship to Allah, and I do not know of a greater thing, as regards to ascribing partners in worship, etc. to Allah, than that a lady should say that Jesus is her Lord although he is just one of Allah's slaves.' These are Ibn 'Umar's own words, a Companion's judgement, not a saying of the Prophet ﷺ.",
            "bn": "ইবনু উমর (রাঃ) এ বিয়ে থেকে দূরে থাকার পক্ষে ছিলেন। বুখারী ৫২৮৫ নম্বরে নাফে' থেকে বর্ণনা করেন: খ্রিস্টান বা ইহুদি নারী বিয়ের ব্যাপারে ইবনু উমর (রাঃ)-কে জিজ্ঞেস করা হলে তিনি বলতেন, আল্লাহ মুমিনদের জন্য মুশরিক নারীদের হারাম করেছেন। আর কোনো নারী যদি বলে তার রব ঈসা (আঃ), অথচ তিনি আল্লাহর বান্দাদের একজন, শিরকের মধ্যে এর চেয়ে বড় কিছু আমি জানি না। এ কথা ইবনু উমর (রাঃ)-এর নিজের, একজন সাহাবির মত। নবী ﷺ এর বাণী নয়।"
          },
          {
            "en": "Which women, then? At-Tabari reports Ibn 'Abbas reading 9:29 and saying that some women of the People of the Book are lawful to us and some are not: the women of those who pay the jizyah are lawful, the women of those who do not are not. Al-Shafi'i limited it to Israelite women, a view at-Tabari sets aside as out of line with the scholars. At-Tabari's own ruling allows the free women of either community, under a pact or not, provided the husband lives where he need not fear his child being forced into disbelief.",
            "bn": "তাহলে কোন নারী? তাবারীর বর্ণনায় ইবনু আব্বাস (রাঃ) ৯:২৯ আয়াত পড়ে বলেছেন, কিতাবধারী নারীদের কেউ আমাদের জন্য হালাল, কেউ নয়। যারা জিযিয়া দেয় তাদের নারীরা হালাল, যারা দেয় না তাদের নয়। শাফেঈ একে বনী ইসরাঈলের নারীদের মধ্যে সীমিত রেখেছেন। তাবারী এ মতকে আলেমদের পথ থেকে বিচ্ছিন্ন বলে সরিয়ে রাখেন। তাঁর নিজের ফয়সালা: দুই সম্প্রদায়েরই স্বাধীন নারী, চুক্তিবদ্ধ হোক বা না হোক, বিয়ে করা যায়। শর্ত হলো, স্বামী এমন জায়গায় থাকবে, যেখানে সন্তানকে কুফরিতে বাধ্য করার আশঙ্কা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Husband Must Be Chaste Too",
          "bn": "স্বামীর কাছেও পবিত্রতা"
        },
        "p": [
          {
            "en": "Idha ataytumuhunna ujurahunna: once you have given them their due. Ibn 'Abbas, through at-Tabari, glosses ujur as their dowers. As-Sa'di draws two points from the wording. The permission hangs on the dower, so if a man resolves never to pay it, she is not lawful for him. And because the dues are called theirs, the woman owns the whole of her dower, and no one has a share in it except what she freely gives up. Ibn Kathir adds the manner: as they are chaste, give them their dowers willingly.",
            "bn": "ইযা আতাইতুমূহুন্না উজূরাহুন্না: যখন তোমরা তাদের প্রাপ্য দিয়ে দাও। তাবারীর সূত্রে ইবনু আব্বাস (রাঃ) বলেন, উজূর মানে তাদের মোহর। সা'দী শব্দগুলো থেকে দুটি বিষয় বের করেন। প্রথমত, অনুমতি মোহরের সঙ্গে বাঁধা। কোনো পুরুষ যদি মনে মনে ঠিক করে রাখে মোহর দেবে না, তবে সে নারী তার জন্য হালাল নয়। দ্বিতীয়ত, প্রাপ্যকে নারীর নামেই বলা হয়েছে। তাই পুরো মোহরের মালিক নারী নিজে। সে খুশি হয়ে যা ছেড়ে দেয়, তা ছাড়া এতে আর কারও ভাগ নেই। ইবন কাসীর দেওয়ার ধরনটাও বলে দেন: তারা যেমন সচ্চরিত্রা, তেমনি খুশিমনে তাদের মোহর দাও।"
          },
          {
            "en": "Muhsinina ghayra musafihina wa la muttakhidhi akhdan: seeking chastity, not open fornication and not secret lovers. Ibn 'Abbas, through at-Tabari, separates the two: the musafih is open about it, whoever keeps akhdan hides it. Ibn Kathir draws the parallel the verse insists on: as chastity is a condition in the women, so it is in the men. Ibn Kathir also reports that Ahmad ibn Hanbal held that a woman known for zina cannot validly be married until she repents, and that a dissolute man likewise cannot marry a chaste woman until he repents.",
            "bn": "মুহসিনীনা গাইরা মুসাফিহীনা ওয়ালা মুত্তাখিযী আখদান: পবিত্র জীবনের উদ্দেশ্যে, প্রকাশ্য ব্যভিচারের জন্য নয়, গোপন প্রেমিকা রাখার জন্যও নয়। তাবারীর সূত্রে ইবনু আব্বাস (রাঃ) দুটিকে আলাদা করেন: মুসাফিহ প্রকাশ্যে করে, আর আখদানওয়ালা লুকিয়ে করে। ইবন কাসীর সেই সমান্তরালটা দেখান, যার উপর আয়াত জোর দেয়: নারীর বেলায় যেমন সতীত্ব শর্ত, পুরুষের বেলায়ও তেমনি। ইবন কাসীর আরও জানান, ইমাম আহমাদ ইবনু হাম্বলের মতে যিনায় পরিচিত নারীকে তওবার আগে বৈধভাবে বিয়ে করা যায় না। তেমনি চরিত্রহীন পুরুষও তওবা না করা পর্যন্ত সচ্চরিত্রা নারীকে বিয়ে করতে পারে না।"
          },
          {
            "en": "Repentance reopens the door. At-Tabari gathers reports from 'Umar on just this. A man asked him whether to disclose the past of his daughter, who had sinned and then repented well, now that she was sought in marriage. 'Umar said: would you take what Allah has covered and expose it? Marry her as a chaste Muslim woman is married. At-Tabari also relays, as Ibn Kathir does, that 'Umar once thought of barring anyone who had committed indecency from marrying a chaste woman, and Ubayy ibn Ka'b told him: shirk is greater than that, and it is accepted from whoever repents.",
            "bn": "তওবা দরজা আবার খুলে দেয়। তাবারী ঠিক এ বিষয়ে উমর (রাঃ)-এর কয়েকটি বর্ণনা এনেছেন। এক ব্যক্তি তাঁকে জিজ্ঞেস করল, তার মেয়ে একসময় গুনাহে জড়িয়েছিল, পরে সুন্দরভাবে তওবা করেছে, এখন বিয়ের প্রস্তাব আসছে। মেয়ের অতীত কি জানিয়ে দেবে? উমর (রাঃ) বললেন, আল্লাহ যা ঢেকে রেখেছেন, তুমি কি তা খুলে দেবে? সচ্চরিত্রা মুসলিম নারীর মতোই তার বিয়ে দাও। তাবারী আরও বর্ণনা করেন, ইবন কাসীরও তা এনেছেন: উমর (রাঃ) একবার ভেবেছিলেন, অশ্লীল কাজে জড়ানো কাউকে সচ্চরিত্রা নারী বিয়ে করতে দেবেন না। উবাই ইবনু কা'ব (রাঃ) বললেন, শিরক এর চেয়ে বড়, আর তওবা করলে তাও কবুল হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Denied, Deeds Undone",
          "bn": "ঈমান অস্বীকার, আমল নিষ্ফল"
        },
        "p": [
          {
            "en": "Wa man yakfur bil-imani faqad habita 'amaluhu: whoever denies the faith, his work has come to nothing. At-Tabari explains it as denying what Allah commanded belief in, His oneness and the prophethood of Muhammad ﷺ, so that the reward of deeds done in hope of standing with Allah is void. Mujahid glossed it as disbelief in Allah, 'Ata as in His oneness, and Ibn 'Abbas said faith is the firmest handhold, without which no deed is accepted. As-Sa'di adds a condition: the loss is final for whoever dies upon disbelief, as 2:217 says.",
            "bn": "ওয়া মান ইয়াকফুর বিল ঈমানি ফাকাদ হাবিতা আমালুহু: যে ঈমানকে অস্বীকার করে, তার আমল নিষ্ফল হয়ে যায়। তাবারীর ব্যাখ্যায় এর মানে, আল্লাহ যা বিশ্বাস করতে বলেছেন তা অস্বীকার করা: তাঁর তাওহীদ আর মুহাম্মাদ ﷺ এর নবুওয়াত। তখন আল্লাহর কাছে মর্যাদার আশায় করা আমলের সওয়াব বাতিল হয়ে যায়। মুজাহিদের ব্যাখ্যায় এর মানে আল্লাহকে অস্বীকার, আতার ব্যাখ্যায় তাওহীদকে। ইবনু আব্বাস (রাঃ) বলেছেন, ঈমান সবচেয়ে মজবুত হাতল, তা ছাড়া কোনো আমল কবুল হয় না। সা'দী একটি শর্ত যোগ করেন: ক্ষতিটা চূড়ান্ত তার জন্য, যে কুফরির উপর মারা যায়, যেমন ২:২১৭ আয়াতে আছে।"
          },
          {
            "en": "The verse states what it states: a permission with conditions, given in its own day. Ibn 'Umar's words on the Christian woman's belief and 'Ali's on Banu Taghlib were judgements on questions of their time, and the verse licenses nothing against any living person or community: not against Jewish or Christian neighbours, and not against any woman, believer or scriptuary, whose past is known. Nor does this article rule on present-day meat or marriages; that question belongs to a qualified scholar, asked directly.",
            "bn": "আয়াতটি যা বলে, ঠিক তা-ই বলে: শর্তসহ একটি অনুমতি, তার নিজের সময়ে দেওয়া। খ্রিস্টান নারীর বিশ্বাস নিয়ে ইবনু উমর (রাঃ)-এর কথা আর বনু তাগলিব নিয়ে আলী (রাঃ)-এর কথা ছিল তাঁদের সময়ের প্রশ্নের ফয়সালা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। ইহুদি বা খ্রিস্টান প্রতিবেশীর বিরুদ্ধে নয়। আর এমন কোনো নারীর বিরুদ্ধেও নয়, মুমিন হোক বা কিতাবধারী, যার অতীত অন্যরা জানে। আজকের মাংস বা বিয়ে নিয়ে এই লেখা কোনো ফতোয়াও দিচ্ছে না। সে প্রশ্ন যোগ্য আলেমের কাছে সরাসরি করতে হবে।"
          }
        ]
      }
    ]
  },
  "5:8": {
    "sections": [
      {
        "h": {
          "en": "For Allah, Not an Audience",
          "bn": "লোক দেখাতে নয়, আল্লাহর জন্য"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu, kunu qawwamina lillahi shuhada'a bil-qist: O you who believe, be people who stand firm for Allah, witnesses in justice. The call comes straight after 5:7 reminds the believers of the covenant in which they said, we hear and we obey. Ibn Kathir glosses the first description as standing firm with the truth for Allah, Mighty and Majestic, and not for the sake of people or of reputation. The second he glosses as bearing witness with justice and not with injustice.",
            "bn": "ইয়া আইয়্যুহাল্লাযীনা আমানূ, কূনূ কাওয়ামীনা লিল্লাহি শুহাদাআ বিল-কিসত: হে মুমিনগণ, আল্লাহর জন্য অবিচল হয়ে দাঁড়াও, ইনসাফের সাক্ষী হয়ে। ডাকটা আসে ঠিক ৫:৭ আয়াতের পরে, যেখানে মুমিনদের মনে করিয়ে দেওয়া হয়েছে সেই অঙ্গীকারের কথা, যখন তারা বলেছিল: আমরা শুনলাম ও মানলাম। ইবন কাসীর প্রথম গুণটির ব্যাখ্যা দেন এভাবে: মহান আল্লাহর জন্য হক নিয়ে অবিচল থাকা, মানুষের জন্য বা নামডাকের জন্য নয়। দ্বিতীয়টির ব্যাখ্যা: সাক্ষ্য দেওয়া ইনসাফের সঙ্গে, জুলুমের সঙ্গে নয়।"
          },
          {
            "en": "As-Sa'di hears the address as a call to carry out what faith requires. Be qawwamin lillah, he says, in such a way that your outward and inward movements are quick to uphold qist, and let that standing be for Allah alone, not for any worldly aim. The Muyassar puts the same intention in a phrase: seeking the face of Allah. Al-Qurtubi ties the command to a favour already given. I have completed My favour upon you, so stand for Allah, that is, for the sake of His reward, and carry out His right.",
            "bn": "সা'দীর কাছে এ ডাক ঈমানের দাবি পূরণের ডাক। তাঁর ভাষায়, কাওয়ামীন লিল্লাহ হও এমনভাবে, যেন কিসত কায়েম করতে তোমাদের বাইরের ও ভেতরের সব নড়াচড়া তৎপর থাকে। আর এই দাঁড়ানো হোক একমাত্র আল্লাহর জন্য, দুনিয়ার কোনো স্বার্থে নয়। মুয়াসসার একই নিয়তকে ধরেছে ছোট্ট কথায়: ওয়াজহুল্লাহর খোঁজে, অর্থাৎ আল্লাহর সন্তুষ্টি কামনায়। কুরতুবী হুকুমটিকে জুড়ে দেন আগেই দেওয়া এক নিয়ামতের সঙ্গে। অর্থ দাঁড়ায়: আমি তোমাদের উপর আমার নিয়ামত পূর্ণ করেছি, তাই আল্লাহর জন্য দাঁড়াও, মানে তাঁর সওয়াবের আশায়, আর তাঁর হক আদায় করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses Who Do Not Lean",
          "bn": "যে সাক্ষী কোনো দিকে হেলে না"
        },
        "p": [
          {
            "en": "At-Tabari turns the command into a trait of character: let standing for Allah as witnesses with justice be among your manners and qualities, toward your allies and your enemies alike. He then names the two ways it fails. Do not overstep the limits set for you regarding your enemies because of their enmity toward you, and do not fall short of Allah's rulings and limits regarding your allies because of their alliance with you. In every case, he has Allah say, go to My limit and act there by My command.",
            "bn": "তাবারী হুকুমটিকে চরিত্রের একটি গুণ বানিয়ে দেখান: আল্লাহর জন্য ইনসাফের সাক্ষী হয়ে দাঁড়ানো যেন তোমাদের স্বভাব ও বৈশিষ্ট্যের অংশ হয়, বন্ধুর বেলায়ও, শত্রুর বেলায়ও। তারপর তিনি দেখান, এটা দুইভাবে ভেঙে পড়ে। শত্রুরা তোমাদের সঙ্গে শত্রুতা করে বলে তাদের বেলায় নির্ধারিত সীমা পেরিয়ে যেয়ো না। আবার বন্ধুরা তোমাদের পক্ষে বলে তাদের বেলায় আল্লাহর বিধান ও সীমা পালনে কমতি কোরো না। তাবারীর বর্ণনায় আল্লাহর কথা এই: সবার বেলায় আমার সীমা পর্যন্ত যাও, আর সেখানে আমার হুকুম মেনে চলো।"
          },
          {
            "en": "Al-Baghawi reads the pair as covering deeds and words: standing with justice and speaking with truthfulness, so that justice governs what they do and truthfulness what they say. As-Sa'di defines qist as 'adl, justice, and places it between two errors, ifrat and tafrit, going too far and falling short, in speech and in action. He then widens the circle: carry this out toward the near and the far, the friend and the enemy. Al-Qurtubi's gloss is close to his: bear witness to the truth without leaning toward your relatives or wronging your enemies.",
            "bn": "বাগাভীর মতে জোড়াটি কাজ ও কথা দুটোকেই ধরে। ইনসাফের সঙ্গে দাঁড়ানো আর সত্যের সঙ্গে কথা বলা, যাতে তাদের কাজ চলে ইনসাফে আর কথা চলে সত্যে। সা'দী কিসতের অর্থ করেন আদল, অর্থাৎ ন্যায়। তাঁর মতে এর জায়গা দুই ভুলের মাঝখানে: ইফরাত, মানে বাড়াবাড়ি, আর তাফরীত, মানে কমতি। কথায়ও, কাজেও। তারপর তিনি গণ্ডিটা বড় করেন: কাছের ও দূরের, বন্ধু ও শত্রু, সবার বেলায় এটা পালন করো। কুরতুবীর ব্যাখ্যাও কাছাকাছি: আত্মীয়দের দিকে না ঝুঁকে আর শত্রুদের উপর অন্যায় না করে সত্যের সাক্ষ্য দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "When Dislike Takes the Reins",
          "bn": "অপছন্দ যখন লাগাম ধরে"
        },
        "p": [
          {
            "en": "Then the verse names the pressure: wa la yajrimannakum shana'anu qawmin 'ala alla ta'dilu. The commentators gloss the verb as la yahmilannakum, let it not drive you. At-Tabari makes shana'an the enmity of a people, and the failure he names is not being just in your judgment concerning them and your conduct among them, so that you wrong them because of the enmity between you. Ibn Kathir, al-Baghawi and the Muyassar make shana'an bughd, hatred, and al-Baghawi adds that the failure is leaving justice toward them because of their enmity.",
            "bn": "এরপর আয়াত চাপটার নাম নেয়: ওয়া লা ইয়াজরিমান্নাকুম শানাআনু কাওমিন আলা আল্লা তা'দিলূ। মুফাসসিররা ক্রিয়াটির অর্থ করেন লা ইয়াহমিলান্নাকুম, তা যেন তোমাদের ঠেলে না নেয়। তাবারীর কাছে শানাআন মানে কোনো সম্প্রদায়ের শত্রুতা। আর যে ব্যর্থতার কথা তিনি বলেন তা হলো, তাদের ব্যাপারে রায় দিতে আর তাদের সঙ্গে আচরণে ইনসাফ না করা, ফলে পারস্পরিক শত্রুতার কারণে তাদের উপর জুলুম করে বসা। ইবন কাসীর, বাগাভী ও মুয়াসসার শানাআনের অর্থ করেন বুগদ, অর্থাৎ ঘৃণা। বাগাভী যোগ করেন, ব্যর্থতাটা হলো তাদের শত্রুতার কারণে তাদের বেলায় ইনসাফ ছেড়ে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi records that the verb was also read in a second form, which al-Kisa'i calls two dialects of one word, and he brings az-Zajjaj's sense: let it not bring you into jurm, crime, as one says athamani, he brought me into sin. On that reading, hatred is a way into wrongdoing, and al-Qurtubi names where it leads: leaving justice and preferring aggression over the truth. Both at-Tabari and al-Qurtubi send the reader back for fuller discussion, to 4:135 for the opening clause and to 5:2 for this one.",
            "bn": "কুরতুবী জানান, ক্রিয়াটি আরেকভাবেও পড়া হয়েছে, আর কিসাঈ বলেন, এ দুটো একই শব্দের দুই আঞ্চলিক রূপ। তিনি যাজ্জাজের ব্যাখ্যাও আনেন: তা যেন তোমাদের জুরমে, মানে অপরাধে, ঢুকিয়ে না দেয়। যেমন বলা হয় আসামানী, সে আমাকে গুনাহে ফেলল। এই পাঠে ঘৃণা অন্যায়ে ঢোকার একটা পথ। সে পথ কোথায় নিয়ে যায়, কুরতুবী তা বলে দেন: ইনসাফ ছেড়ে দেওয়া আর সত্যের উপর সীমালঙ্ঘনকে প্রাধান্য দেওয়া। তাবারী ও কুরতুবী দুজনেই বিস্তারিত আলোচনার জন্য পাঠককে আগের জায়গায় ফেরত পাঠান: প্রথম বাক্যাংশের জন্য ৪:১৩৫ আয়াতে, আর এই বাক্যাংশের জন্য ৫:২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Him as Against Him",
          "bn": "তার পক্ষেও, তার বিপক্ষেও"
        },
        "p": [
          {
            "en": "As-Sa'di gives the clause its sharpest form. Do not act like those who have no justice in them; rather, as you testify for your ally, testify against him, and as you testify against your enemy, testify for him, even if he is a kafir or a mubtadi', an innovator in religion. Justice toward such a man is obligatory, he says, and the truth he brings is to be accepted because it is the truth, not because he said it. To reject a truth because of who spoke it is, in as-Sa'di's words, an injustice done to the truth.",
            "bn": "সা'দী বাক্যাংশটিকে সবচেয়ে ধারালো রূপ দেন। যাদের মধ্যে ইনসাফ নেই, তাদের মতো আচরণ কোরো না। বরং বন্ধুর পক্ষে যেমন সাক্ষ্য দাও, দরকারে তার বিপক্ষেও দাও। শত্রুর বিপক্ষে যেমন সাক্ষ্য দাও, দরকারে তার পক্ষেও দাও, সে কাফির হোক বা দ্বীনে নতুন কিছু উদ্ভাবনকারী মুবতাদি' হোক। তাঁর মতে এমন মানুষের বেলায়ও ইনসাফ ওয়াজিব। সে যে সত্য নিয়ে আসে, তা গ্রহণ করতে হবে সত্য বলেই, সে বলেছে বলে নয়। আর কে বলল সেই কারণে সত্যকে ফিরিয়ে দেওয়া, সা'দীর ভাষায়, স্বয়ং সত্যের উপর জুলুম।"
          },
          {
            "en": "Al-Qurtubi draws rulings from the clause. It shows, he says, that an enemy's judgment and testimony against his enemy are valid, since he was commanded to be just even toward a man he hates; were they invalid, that command would have no point. It also shows that unbelief does not bar justice toward the unbeliever: in war the Muslims are held to what is due, and mutilation is not permitted, even if the enemy killed our women and children and grieved us by it. We may not, he says, kill them by mutilation to bring grief upon them.",
            "bn": "কুরতুবী বাক্যাংশটি থেকে কয়েকটি বিধান বের করেন। তাঁর মতে এটি প্রমাণ করে, শত্রুর বিরুদ্ধে শত্রুর রায় ও সাক্ষ্য কার্যকর। কারণ যাকে সে ঘৃণা করে তার বেলায়ও তাকে ইনসাফের হুকুম দেওয়া হয়েছে। ঘৃণা থাকলে যদি তার রায় ও সাক্ষ্য অচল হতো, তবে সেখানে ইনসাফের হুকুমের কোনো অর্থ থাকত না। আয়াত আরও দেখায়, কারও কুফর তার প্রতি ইনসাফের পথে বাধা নয়। যুদ্ধেও মুসলিমরা যা প্রাপ্য তার মধ্যেই সীমিত থাকবে। শত্রুর অঙ্গহানি করা জায়েয নয়, যদিও শত্রু আমাদের নারী ও শিশুদের হত্যা করে আমাদের শোকে ফেলে থাকে। তাঁর ভাষায়, তাদের শোকে ফেলতে অঙ্গহানি করে হত্যা করার অধিকার আমাদের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plot Reported, Then Bounded",
          "bn": "ষড়যন্ত্রের খবর, আর তার সীমা"
        },
        "p": [
          {
            "en": "At-Tabari records a report on the occasion, introduced with qila, it has been said. Through Ibn Jurayj from 'Abdullah ibn Kathir, an early narrator and not the commentator Ibn Kathir: the verse came down concerning the Jews of Khaybar, who wanted to kill the Prophet ﷺ. In a second wording from the same 'Abdullah, the Prophet ﷺ went to Jews to ask their help with a blood-money payment, and they resolved to kill him. At-Tabari passes no verdict on the report. Ibn Kathir's abridged commentary attaches a similar blood-money plot not to this verse but to 5:11, naming Banu an-Nadir on the word of Ibn Ishaq, Mujahid and 'Ikrimah.",
            "bn": "শানে নুযূল নিয়ে তাবারী একটি বর্ণনা উল্লেখ করেন, আর শুরু করেন কীলা, অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে। ইবন জুরাইজ বর্ণনা করেন আবদুল্লাহ ইবন কাসীর থেকে, যিনি প্রথম যুগের একজন বর্ণনাকারী, তাফসীরকার ইবন কাসীর নন: আয়াতটি নাযিল হয়েছিল খায়বারের ইহুদিদের ব্যাপারে, যারা নবী ﷺ-কে হত্যা করতে চেয়েছিল। একই আবদুল্লাহ থেকে আরেক বর্ণনায় আছে, নবী ﷺ এক রক্তপণ পরিশোধে সাহায্য চাইতে ইহুদিদের কাছে গিয়েছিলেন, আর তারা তাঁকে হত্যার ফন্দি আঁটে। বর্ণনাটি নিয়ে তাবারী কোনো রায় দেন না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর রক্তপণ ঘিরে এমন এক ষড়যন্ত্রকে এই আয়াতের সঙ্গে নয়, ৫:১১ আয়াতের সঙ্গে যুক্ত করে। সেখানে ইবন ইসহাক, মুজাহিদ ও ইকরিমার বরাতে নাম আসে বনু নাযীরের।"
          },
          {
            "en": "If the report is taken as given, the command to justice came in the shadow of a plan against the Prophet's ﷺ life, and it still forbade wronging the planners. And this needs saying plainly: the verse and the reports describe what they describe, one intention, at one moment, by the people they name. They license nothing against any Jewish person or community living now, nor against anyone else. The whole force of the verse runs the other way, against letting hostility toward a people decide how any of its members is treated.",
            "bn": "বর্ণনাটি যেমন এসেছে তেমন ধরলে, ইনসাফের হুকুম এসেছিল নবী ﷺ-এর প্রাণনাশের এক পরিকল্পনার ছায়ায়, তবু তা পরিকল্পনাকারীদের উপরও জুলুম নিষেধ করেছিল। আর একটা কথা সোজাসুজি বলা দরকার। আয়াত ও বর্ণনাগুলো কেবল ততটুকুই বলে, যতটুকু তারা বলে: যাদের নাম এসেছে, এক মুহূর্তে তাদের এক অভিপ্রায়। আজ বেঁচে থাকা কোনো ইহুদি ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে, কিংবা অন্য কারও বিরুদ্ধে, এগুলো কোনো কিছুরই অনুমতি দেয় না। আয়াতের পুরো জোর বরং উল্টো দিকে: কোনো সম্প্রদায়ের প্রতি বৈরিতা যেন ঠিক করে না দেয়, তার কোনো সদস্যের সঙ্গে কেমন আচরণ হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nearer, With Nothing Beyond",
          "bn": "নিকটতর, অথচ অপর পাশে কিছু নেই"
        },
        "p": [
          {
            "en": "I'dilu, huwa aqrabu lit-taqwa: be just; it is nearer to taqwa. What is it? At-Tabari answers that huwa stands for the justice itself, the deed contained in the command, since the Arabs refer to deeds with huwa and dhalika, as in fahuwa khayrun lakum in 2:271 and dhalikum azka lakum in 2:232. Without huwa, he adds, aqrab would have been accusative, i'dilu aqraba lit-taqwa, as in intahu khayran lakum in 4:171. Ibn Kathir makes the same point with 24:28: if you are told to go back, then go back; huwa azka lakum.",
            "bn": "ই'দিলূ, হুয়া আকরাবু লিত-তাকওয়া: ইনসাফ করো, তা তাকওয়ার নিকটতর। এখানে 'তা' কী? তাবারীর জবাব: হুয়া বলতে বোঝানো হয়েছে স্বয়ং ইনসাফকে, হুকুমের ভেতরে থাকা কাজটিকে। আরবরা কোনো কাজের দিকে ইঙ্গিত করে হুয়া ও যালিকা দিয়ে, যেমন ২:২৭১ আয়াতে ফাহুয়া খাইরুল লাকুম, আর ২:২৩২ আয়াতে যালিকুম আযকা লাকুম। তিনি আরও বলেন, হুয়া না থাকলে আকরাব শব্দটি যবরযুক্ত হতো: ই'দিলূ আকরাবা লিত-তাকওয়া, যেমন ৪:১৭১ আয়াতে ইনতাহূ খাইরাল লাকুম। ইবন কাসীর একই কথা বলেন ২৪:২৮ আয়াত দিয়ে: তোমাদের ফিরে যেতে বলা হলে ফিরে যাও, হুয়া আযকা লাকুম।"
          },
          {
            "en": "Nearer than what? Ibn Kathir says aqrab is used here where the other side holds none of the quality at all. He compares 25:24, where the people of Paradise have the better abode, and a remark some female Companions made to 'Umar (RA): you are harsher and rougher than the Messenger of Allah ﷺ. The English abridgement explains that this meant 'Umar was rough, not that the Prophet ﷺ was rough at all. As the abridgement puts it, there is no other course, so nearer here means is.",
            "bn": "কিসের চেয়ে নিকটতর? ইবন কাসীর বলেন, আকরাব এখানে এমন জায়গায় এসেছে, যেখানে অপর পক্ষে গুণটির কিছুই নেই। তুলনা হিসেবে তিনি আনেন ২৫:২৪ আয়াত, যেখানে জান্নাতবাসীদের আবাস উত্তমতর বলা হয়েছে। আরও আনেন কয়েকজন মহিলা সাহাবির একটি কথা, যা তাঁরা উমর (রাঃ)-কে বলেছিলেন: আপনি আল্লাহর রাসূল ﷺ-এর চেয়ে কঠোর ও রূঢ়। ইংরেজি সংক্ষিপ্ত সংস্করণ বুঝিয়ে দেয়, এর মানে উমর রূঢ়, নবী ﷺ মোটেও রূঢ় নন। সংক্ষিপ্ত সংস্করণের ভাষায়, এর বাইরে আর কোনো পথই নেই, তাই এখানে 'নিকটতর' মানে 'এটাই'।"
          },
          {
            "en": "At-Tabari gives the reason in a chain. Whoever is just obeys Allah by his justice, and whoever obeys Allah is without doubt of the people of taqwa; whoever is unjust disobeys Allah, and whoever disobeys Him is far from taqwa. As-Sa'di measures it as a growth: the more you strive for justice, the nearer to the taqwa of your hearts, and when justice is complete taqwa is complete. Al-Qurtubi gives two readings: nearer to fearing Allah, or, it was said, to guarding against the Fire.",
            "bn": "তাবারী কারণটা দেখান একটার পর একটা কড়ি জুড়ে। যে ইনসাফ করে, সে তার ইনসাফ দিয়ে আল্লাহর আনুগত্য করে। আর যে আল্লাহর আনুগত্য করে, সে নিঃসন্দেহে মুত্তাকীদের একজন। যে জুলুম করে, সে আল্লাহর নাফরমানি করে, আর যে তাঁর নাফরমানি করে, সে তাকওয়া থেকে দূরে। সা'দী একে মাপেন বেড়ে ওঠা হিসেবে: ইনসাফের জন্য যত চেষ্টা করবেন, অন্তরের তাকওয়ার তত কাছে যাবেন। ইনসাফ পূর্ণ হলে তাকওয়াও পূর্ণ হয়। কুরতুবী দুটি ব্যাখ্যা দেন: আল্লাহকে ভয় করার নিকটতর, আবার কারও মতে, জাহান্নাম থেকে বাঁচার নিকটতর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Taken Back",
          "bn": "ফিরিয়ে নেওয়া উপহার"
        },
        "p": [
          {
            "en": "Ibn Kathir cites here a narration he calls established in the two Sahihs. In al-Bukhari (2587), an-Nu'man ibn Bashir (RA) said: My father gave me a gift, but 'Amra bint Rawaha said, I will not agree until you make Allah's Messenger ﷺ a witness. He came to him and said: I have given my son from 'Amra bint Rawaha a gift, and she told me to make you a witness, O Messenger of Allah. He asked: have you given the rest of your children the like of this? He said no. He said: then fear Allah, and be just between your children. He went back and took back his gift.",
            "bn": "এখানে ইবন কাসীর একটি বর্ণনা আনেন, যা তাঁর ভাষায় দুই সহীহ গ্রন্থে প্রমাণিত। বুখারীর বর্ণনায় (২৫৮৭) নু'মান ইবন বাশীর (রাঃ) বলেন: আমার বাবা আমাকে একটি উপহার দিলেন। কিন্তু আমরা বিনত রাওয়াহা বললেন, আল্লাহর রাসূল ﷺ-কে সাক্ষী না রাখা পর্যন্ত আমি রাজি নই। তখন তিনি তাঁর কাছে এসে বললেন: আমরা বিনত রাওয়াহার গর্ভের আমার ছেলেকে আমি একটি উপহার দিয়েছি, আর সে আমাকে বলেছে আপনাকে সাক্ষী রাখতে, হে আল্লাহর রাসূল। তিনি জিজ্ঞেস করলেন: তোমার অন্য সব সন্তানকেও কি এমন দিয়েছ? তিনি বললেন, না। তিনি বললেন: তাহলে আল্লাহকে ভয় করো, আর তোমাদের সন্তানদের মধ্যে ইনসাফ করো। তিনি ফিরে গেলেন এবং উপহারটি ফিরিয়ে নিলেন।"
          },
          {
            "en": "Another narration in the same collection (2650) has the Prophet ﷺ ask whether the father has other children, hear yes, and then, in the narrator's words, I think he said: do not make me a witness to injustice, la tushhidni 'ala jawr. Both are in al-Bukhari's Sahih. Neither is reported as the occasion of 5:8; Ibn Kathir places the narration here as an instance of what witnessing with justice means. The Prophet ﷺ himself would not lend his witness to an unequal gift within a family.",
            "bn": "একই গ্রন্থের আরেক বর্ণনায় (২৬৫০) নবী ﷺ জিজ্ঞেস করেন, বাবার আর কোনো সন্তান আছে কি না। হ্যাঁ শুনে, বর্ণনাকারীর ভাষায়, আমার মনে হয় তিনি বলেছিলেন: আমাকে জুলুমের সাক্ষী বানিয়ো না, লা তুশহিদনী আলা জাওর। দুটি বর্ণনাই বুখারীর সহীহ গ্রন্থে আছে। কোনোটিকেই ৫:৮ আয়াতের শানে নুযূল হিসেবে বর্ণনা করা হয়নি। ইনসাফের সাক্ষ্য বলতে কী বোঝায়, তার দৃষ্টান্ত হিসেবে ইবন কাসীর বর্ণনাটিকে এখানে এনেছেন। একই পরিবারের ভেতরে অসম উপহারে স্বয়ং নবী ﷺ নিজের সাক্ষ্য দিতে রাজি হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Orders, Two Pressures",
          "bn": "শব্দের দুই বিন্যাস, দুই টান"
        },
        "p": [
          {
            "en": "In 4:135 the command comes with the order reversed: kunu qawwamina bil-qisti shuhada'a lillah, followed by even against yourselves, or parents and kin. Ma'arif al-Qur'an, giving the gist of Abu Hayyan's al-Bahr al-Muhit, explains the swap. Two things usually keep people from justice: taking the side of oneself, friends and relatives, and enmity toward someone. An-Nisa' addresses the first, so qist comes first there: a concession against justice cannot be for Allah, however it is dressed as care for one's own. Here the subject is enemies, so lillah comes first, leaving no room for feeling to overpower justice.",
            "bn": "৪:১৩৫ আয়াতে একই হুকুম এসেছে উল্টো ক্রমে: কূনূ কাওয়ামীনা বিল-কিসতি শুহাদাআ লিল্লাহ, এরপর আছে: যদিও তা তোমাদের নিজেদের, বাবা-মা ও আত্মীয়দের বিপক্ষে যায়। মাআরিফুল কুরআন আবূ হাইয়ানের আল-বাহরুল মুহীত থেকে এর সারকথা তুলে ধরে এই অদলবদলের কারণ ব্যাখ্যা করে। মানুষকে ইনসাফ থেকে সাধারণত দুটো জিনিস সরিয়ে রাখে। এক, নিজের, বন্ধুর বা আত্মীয়ের পক্ষ নেওয়া। দুই, কারও সঙ্গে শত্রুতা। সূরা নিসা প্রথমটির কথা বলে, তাই সেখানে কিসত আগে। আপনজনের প্রতি মমতার নামে ইনসাফবিরোধী ছাড় আল্লাহর জন্য হতে পারে না। এখানে প্রসঙ্গ শত্রু, তাই লিল্লাহ আগে, যাতে আবেগ ইনসাফকে ছাপিয়ে যাওয়ার সুযোগ না পায়।"
          },
          {
            "en": "Ma'arif adds that both verses also call for true testimony, citing 2:283, do not conceal testimony, with 2:282, no witness is to be harmed. It then widens the word. A medical certificate, the marking of examination papers and a testimonial for a graduate are all testimony, it says, and a knowingly or carelessly false certificate is false witness; it counts a vote cast for a candidate as testimony to his fitness as well. Read that way, the witness of 5:8 is anyone whose word about another person is relied on.",
            "bn": "মাআরিফ আরও বলে, দুটো আয়াতই সত্য সাক্ষ্য দিতে বলে। প্রমাণ হিসেবে সে আনে ২:২৮৩ আয়াত, সাক্ষ্য গোপন কোরো না, আর সঙ্গে ২:২৮২ আয়াত, কোনো সাক্ষীকে যেন কষ্ট দেওয়া না হয়। তারপর শব্দটির পরিধি বাড়ায়। তার মতে চিকিৎসকের সনদ, পরীক্ষার খাতায় নম্বর দেওয়া, পাশ করা ছাত্রের প্রশংসাপত্র, সবই সাক্ষ্য। জেনেশুনে বা অবহেলায় এতে ভুল কিছু লিখলে তা মিথ্যা সাক্ষ্য। প্রার্থীকে দেওয়া ভোটকেও সে তার যোগ্যতার পক্ষে সাক্ষ্য হিসেবে গণ্য করে। এভাবে দেখলে ৫:৮ আয়াতের সাক্ষী সেই প্রত্যেকে, অন্যের সম্পর্কে যার কথার উপর ভরসা করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Aware of What You Do",
          "bn": "তোমরা যা করো, তিনি জানেন"
        },
        "p": [
          {
            "en": "The verse closes: wattaqu Allah, inna Allaha khabirun bima ta'malun. At-Tabari spells out the fear: beware of wronging His servants and overstepping among them the judgment He made clear to you, lest His punishment fall on you. Allah, he says, has full knowledge of what you do, keeps count of all of it, and will repay the doer of good for his good and the wrongdoer for his wrong. As-Sa'di gives the reach of that repayment: good and bad, small and great, in this world and later. Ibn Kathir notes that this is why the next verse follows as it does.",
            "bn": "আয়াত শেষ হয় এভাবে: ওয়াত্তাকুল্লাহ, ইন্নাল্লাহা খাবীরুম বিমা তা'মালূন। তাবারী ভয়ের দিকটা খুলে বলেন: সাবধান, তাঁর বান্দাদের উপর জুলুম কোরো না, তিনি যে বিধান স্পষ্ট করে দিয়েছেন তা তাদের বেলায় লঙ্ঘন কোরো না, নইলে তাঁর শাস্তি তোমাদের উপর নেমে আসবে। তাঁর ভাষায়, তোমরা যা করো আল্লাহ তার পুরো খবর রাখেন, সব হিসাব করে রাখেন। ভালো কাজের লোককে তার ভালোর আর মন্দ কাজের লোককে তার মন্দের প্রতিদান দেবেন। সা'দী জানান, সেই প্রতিদান ভালো-মন্দ, ছোট-বড় সবকিছুর, দুনিয়াতেও, পরেও। ইবন কাসীর বলেন, এ কারণেই পরের আয়াতটি এভাবে এসেছে।"
          },
          {
            "en": "That next verse, 5:9, promises forgiveness and a great reward to those who believe and do righteous deeds, and 5:10 names those who disbelieve and deny the signs as the companions of the Hellfire. Between the command and the promise stands the test this verse has already named: the people you would rather not be fair to. Before speaking about someone you dislike, you can ask whether you would tell it the same way about someone you love. Allah is aware of the answer.",
            "bn": "সেই পরের আয়াত, ৫:৯, যারা ঈমান আনে ও সৎকাজ করে তাদের মাগফিরাত ও মহাপুরস্কারের ওয়াদা দেয়। আর ৫:১০ আয়াত বলে, যারা কুফরি করে ও নিদর্শনগুলো অস্বীকার করে, তারাই জাহান্নামের অধিবাসী। হুকুম আর ওয়াদার মাঝখানে দাঁড়িয়ে আছে সেই পরীক্ষা, যার নাম এই আয়াত আগেই নিয়েছে: যাদের প্রতি ইনসাফ করতে আপনার মন চায় না। অপছন্দের কাউকে নিয়ে কিছু বলার আগে নিজেকে জিজ্ঞেস করতে পারেন: প্রিয় কারও ব্যাপারে হলেও কি ঠিক এভাবেই বলতাম? উত্তরটা আল্লাহ জানেন।"
          }
        ]
      }
    ]
  },
  "5:10": {
    "sections": [
      {
        "h": {
          "en": "Seven Words After a Promise",
          "bn": "প্রতিশ্রুতির পরে সাতটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-alladhina kafaru wa-kadhdhabu bi-ayatina ula'ika ashabu al-jahim: and those who disbelieve and deny Our signs, those are the companions of Hellfire. In Arabic it is seven words, and it does not stand alone. It closes a run of verses addressed to the believers: remember Allah's favour and the covenant He took when you said, we hear and we obey (5:7); stand firm for Allah as witnesses in justice, even towards a people you dislike (5:8); and then a promise of forgiveness and a great reward (5:9).",
            "bn": "ওয়াল্লাযীনা কাফারূ ওয়া কাযযাবূ বিআয়াতিনা উলাইকা আসহাবুল জাহীম: আর যারা কুফরী করে এবং আমার নিদর্শনগুলোকে মিথ্যা বলে, তারাই জাহান্নামের অধিবাসী। আরবিতে মাত্র সাতটি শব্দ, তবে আয়াতটি একা দাঁড়িয়ে নেই। এর আগে মু'মিনদের উদ্দেশে পরপর কয়েকটি আয়াত এসেছে। ৫:৭ আয়াতে বলা হয়েছে আল্লাহর নিআমত আর সেই অঙ্গীকার স্মরণ করতে, যখন তারা বলেছিল: আমরা শুনলাম ও মানলাম। ৫:৮ আয়াতে হুকুম এসেছে আল্লাহর জন্য অবিচল থেকে ইনসাফের সাক্ষী হতে, অপছন্দের সম্প্রদায়ের বেলায়ও। তারপর ৫:৯ আয়াতে মাগফিরাত ও মহা পুরস্কারের প্রতিশ্রুতি।"
          },
          {
            "en": "Ibn Kathir reads the link through the last words of 5:8, Allah is aware of what you do. He comments that Allah will therefore reward or punish according to deeds, good or evil, and hence the statement that follows: the promise of 5:9. Our verse completes the pair. Each half names its people with two verbs, believing and doing good on one side, disbelieving and denying on the other, and each closes on an outcome. Read together, they divide that last line of 5:8 into its two possible ends.",
            "bn": "ইবন কাসীর যোগসূত্রটি খোঁজেন ৫:৮ আয়াতের শেষ কথায়: তোমরা যা কর, আল্লাহ সে সম্পর্কে পূর্ণ অবগত। তাঁর ব্যাখ্যায়, এ কারণেই আল্লাহ ভালো-মন্দ আমল অনুযায়ী প্রতিদান বা শাস্তি দেবেন, আর সে জন্যই পরে আসে ৫:৯ আয়াতের প্রতিশ্রুতি। আমাদের আয়াতটি সেই জোড়ার বাকি অর্ধেক। দুই অর্ধেকেই মানুষের পরিচয় দুটি ক্রিয়ায়: এক দিকে ঈমান আনা ও নেক আমল করা, অন্য দিকে কুফরী করা ও মিথ্যা বলা। দুটোই শেষ হয় একটি পরিণতিতে। পাশাপাশি পড়লে ৫:৮ আয়াতের শেষ বাক্যটি দুটি সম্ভাব্য পরিণতিতে ভাগ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pledge on One Side Only",
          "bn": "ওয়াদা কেবল এক পাশে"
        },
        "p": [
          {
            "en": "Look at how the two halves are worded. Verse 5:9 opens with a verb of promise, wa'ada Allah, Allah has promised, and names what He promises: forgiveness and a great reward. Our verse has no such verb. It points at a group with ula'ika, those, and says what they are: ashab al-jahim. The good end is introduced as a pledge Allah makes; the other as a description of where a path leads. None of the commentators fetched for this verse remarks on the difference, so nothing further is built on it here.",
            "bn": "দুই অর্ধেকের শব্দচয়ন খেয়াল করুন। ৫:৯ আয়াত শুরু হয় প্রতিশ্রুতির ক্রিয়া দিয়ে: ওয়াআদাল্লাহ, আল্লাহ ওয়াদা করেছেন। তারপর বলে দেয় কী সেই ওয়াদা: মাগফিরাত ও মহা পুরস্কার। আমাদের আয়াতে এমন কোনো ক্রিয়া নেই। আয়াতটি উলাইকা, অর্থাৎ ওরাই, বলে একটি দলের দিকে আঙুল তোলে, তারপর জানায় তারা কী: আসহাবুল জাহীম। ভালো পরিণতি এসেছে আল্লাহর দেওয়া ওয়াদা হয়ে, অন্যটি এসেছে একটি পথ কোথায় গিয়ে থামে তার বিবরণ হয়ে। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটি এ পার্থক্য নিয়ে কিছু বলেনি। তাই এর উপর এখানে আর কিছু দাঁড় করাব না।"
          },
          {
            "en": "Ibn Kathir's own remark on the verse is brief. In the Arabic of his tafsir it reads: this is of His justice, exalted is He, and of His wisdom and His judgment, in which He does not deal unjustly; rather He is the Judge, the Just, the Wise, the Able. The English abridgement renders it as showing Allah's perfect justice, wisdom and judgment, adding that He is never wrong. His point is that the warning is no outburst. It belongs to the same justice that 5:8 has just required of the believers.",
            "bn": "এ আয়াতে ইবন কাসীরের নিজের মন্তব্য ছোট। তাঁর তাফসীরের আরবিতে কথাটি এমন: এটা মহান আল্লাহর ইনসাফ, তাঁর হিকমত ও তাঁর ফয়সালার অংশ, যাতে তিনি জুলুম করেন না; বরং তিনিই বিচারক, ন্যায়বান, প্রজ্ঞাময়, সর্বশক্তিমান। ইংরেজি সংক্ষেপণে কথাটি এসেছে এভাবে: এতে আল্লাহর পূর্ণ ইনসাফ, হিকমত ও ফয়সালা প্রকাশ পায়, তিনি কখনো ভুল করেন না। তাঁর বক্তব্য হলো, এ সতর্কবাণী কোনো রাগের বিস্ফোরণ নয়। ৫:৮ আয়াতে যে ইনসাফ মু'মিনদের কাছে চাওয়া হলো, এটি সেই একই ইনসাফের অংশ।"
          },
          {
            "en": "That reading gives the verse its place in the passage. A promise with no other side would leave the call to justice without its full weight; a warning with no promise before it would leave fear with nothing to hope for. The surah sets the two one after the other, promise first. Ibn Kathir's comments treat them in the same way: the first as an outcome of Allah's mercy, the second as an outcome of His justice, both following from His knowledge of what people do.",
            "bn": "এভাবে পড়লে অংশটির ভেতরে আয়াতটির জায়গা বোঝা যায়। উল্টো দিক না থাকলে শুধু প্রতিশ্রুতি ইনসাফের ডাককে পুরো ওজন দিত না। আবার আগে কোনো প্রতিশ্রুতি ছাড়া শুধু সতর্কবাণী থাকলে ভয়ের পাশে আশার কিছু থাকত না। সূরাটি দুটি আয়াতকে পরপর রেখেছে, প্রতিশ্রুতি আগে। ইবন কাসীরের ব্যাখ্যাও একই ধাঁচে চলে: প্রথমটি আল্লাহর রহমতের ফল, দ্বিতীয়টি তাঁর ইনসাফের প্রকাশ। আর দুটোরই মূলে আছে মানুষ কী করে, সে সম্পর্কে তাঁর জ্ঞান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Covenant Made, Then Undone",
          "bn": "অঙ্গীকার দিয়ে তা ভাঙা"
        },
        "p": [
          {
            "en": "At-Tabari explains alladhina kafaru as those who denied the oneness of Allah and broke His covenant and the pacts they had made with Him. The second half of that gloss reaches back three verses. In 5:7 the believers were told to remember Allah's mithaq, the covenant with which He bound them when they said, we hear and we obey. At-Tabari's gloss uses the same word, mithaq. On his wording, then, the disbelief of this verse is not only a refusal to believe; it is a pledge made and then broken.",
            "bn": "তাবারী আল্লাযীনা কাফারূ-এর ব্যাখ্যা দেন এভাবে: যারা আল্লাহর একত্ব অস্বীকার করেছে, আর তাঁর অঙ্গীকার এবং তাঁর সঙ্গে করা চুক্তিগুলো ভেঙেছে। ব্যাখ্যার দ্বিতীয় অংশটি তিনটি আয়াত পেছনে ফিরে যায়। ৫:৭ আয়াতে মু'মিনদের বলা হয়েছিল আল্লাহর মীসাক স্মরণ করতে, সেই অঙ্গীকার যাতে তিনি তাদের বেঁধেছিলেন, যখন তারা বলেছিল: আমরা শুনলাম ও মানলাম। তাবারীর ব্যাখ্যাতেও সেই একই শব্দ, মীসাক। তাঁর ভাষা ধরলে এ আয়াতের কুফরী কেবল ঈমান না আনা নয়। এ হলো অঙ্গীকার দিয়ে তারপর তা ভেঙে ফেলা।"
          },
          {
            "en": "Al-Muyassar keeps to the first half. It speaks of those who denied the oneness of Allah and belied His proofs that the messengers brought, and it does not mention the covenant. Ibn Kathir's English abridgement, on 5:7, explains that covenant as the pledge believers gave the Messenger ﷺ on entering Islam, to hear and obey. It adds, introduced with 'it was also said', a report from 'Ali ibn Abi Talhah from Ibn 'Abbas that 5:7 reminds the Jews of the pledges taken from them to follow Muhammad ﷺ. Both remarks belong to 5:7.",
            "bn": "মুয়াসসার প্রথম অংশেই থেমে যায়। তার ভাষায় এরা আল্লাহর একত্ব অস্বীকার করেছে, আর রাসূলগণ যেসব প্রমাণ নিয়ে এসেছেন সেগুলোকে মিথ্যা বলেছে। অঙ্গীকারের কথা সেখানে নেই। ইবন কাসীরের ইংরেজি সংক্ষেপণ ৫:৭ আয়াতে সেই অঙ্গীকারের ব্যাখ্যা দেয় এভাবে: ইসলাম গ্রহণের সময় মু'মিনরা রাসূল ﷺ-এর কাছে শোনা ও মানার যে বাইআত দিতেন, এটি সেই বাইআত। সেখানে 'এ কথাও বলা হয়েছে' বলে আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনাও আছে: ৫:৭ আয়াত ইহুদিদের মনে করিয়ে দেয়, মুহাম্মাদ ﷺ-কে অনুসরণের যে অঙ্গীকার তাদের কাছ থেকে নেওয়া হয়েছিল। দুটো মন্তব্যই ৫:৭ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied After Being Shown",
          "bn": "দেখানোর পরও অস্বীকার"
        },
        "p": [
          {
            "en": "The second verb is kadhdhabu bi-ayatina, they called Our signs lies. At-Tabari explains the signs as Allah's proofs and arguments that point to His oneness, those the messengers brought and others besides. The last words, wa-ghayriha, keep his reading wide: the signs meant are not limited to what a messenger carried. Al-Muyassar names only the proofs the messengers brought. Both, then, gloss ayat here as proofs: things that make something plain to the one who looks at them.",
            "bn": "দ্বিতীয় ক্রিয়াটি কাযযাবূ বিআয়াতিনা, তারা আমার নিদর্শনগুলোকে মিথ্যা বলেছে। তাবারীর ব্যাখ্যায় নিদর্শন মানে আল্লাহর সেসব দলিল ও প্রমাণ, যা তাঁর একত্ব চিনিয়ে দেয়। রাসূলগণ যা নিয়ে এসেছেন তা তো আছেই, এর বাইরের প্রমাণও আছে। শেষ শব্দ ওয়া গাইরিহা তাঁর ব্যাখ্যাকে প্রশস্ত রাখে: নিদর্শন কেবল রাসূলের আনা জিনিসে সীমাবদ্ধ নয়। মুয়াসসার শুধু রাসূলগণের আনা প্রমাণের কথা বলে। তাহলে দুটি তাফসীরই এখানে আয়াতকে দলিল অর্থে নিয়েছে, অর্থাৎ যা দেখলে কিছু একটা পরিষ্কার হয়ে যায়।"
          },
          {
            "en": "As-Sa'di adds the point on which the verse turns for a reader. The signs, he says, point to the manifest truth, and they denied them after the realities had been made plain (ba'da ma abanat al-haqa'iq). On his reading the verse does not describe someone who never had the chance to see. It describes a refusal that comes after seeing. The verse joins two verbs, kufr and takdhib, and as-Sa'di ties the second of them to a moment when clarity has already arrived.",
            "bn": "সা'দী এমন এক কথা যোগ করেন, পাঠকের জন্য যার উপর আয়াতটি ঘোরে। তাঁর মতে নিদর্শনগুলো সুস্পষ্ট সত্যের দিকে পথ দেখায়, আর সত্যগুলো খোলাসা হয়ে যাওয়ার পরও তারা সেগুলোকে মিথ্যা বলেছে (বা'দা মা আবানাতিল হাকাইক)। তাঁর পাঠে আয়াতটি এমন কারও কথা বলছে না, যে দেখার সুযোগই পায়নি। এ হলো দেখার পরের অস্বীকার। আয়াতে দুটি ক্রিয়া পাশাপাশি, কুফর আর তাকযীব। সা'দী দ্বিতীয়টিকে জুড়ে দেন সেই মুহূর্তের সঙ্গে, যখন সবকিছু পরিষ্কার হয়ে গেছে।"
          },
          {
            "en": "This puts the weight of the verse where a believer can feel it too. A sign made plain to me might be a verse I have understood, a reminder I have heard, a ruling I already know. The verse speaks of those who disbelieve, and it does not turn every lapse into kufr. Yet the shape as-Sa'di names, knowing and still refusing, has smaller forms: hearing a plain truth and setting it aside for later. Every heart can test itself against that shape without passing judgment on anyone else.",
            "bn": "এতে আয়াতের ভার এসে পড়ে এমন জায়গায়, যেখানে একজন মু'মিনও তা টের পান। আমার সামনে স্পষ্ট হওয়া নিদর্শন হতে পারে বুঝে ফেলা একটি আয়াত, শুনে ফেলা একটি নসিহত, আগে থেকেই জানা একটি হুকুম। আয়াতটি কাফিরদের কথা বলছে, আর প্রতিটি ত্রুটিকে কুফরী বানায় না। তবু সা'দী যে ধাঁচের কথা বলেন, জেনেও মুখ ফিরিয়ে নেওয়া, তার ছোট ছোট রূপ আছে। যেমন স্পষ্ট সত্য শুনে তা পরের জন্য তুলে রাখা। অন্য কারও বিচার না করেই প্রতিটি হৃদয় নিজেকে এ মাপে যাচাই করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Banu n-Nadir, or Every Denier",
          "bn": "বনু নাদীর, নাকি সব কাফির"
        },
        "p": [
          {
            "en": "Who is meant? Al-Qurtubi gives two statements in a single line. He says plainly that it was revealed concerning the Banu n-Nadir, then adds, introduced with 'it is said', that it concerns all the disbelievers. He gives no chain or report for either. At-Tabari, al-Muyassar and as-Sa'di describe the people by their trait alone and name no group. The wording itself is general, and the same seven words return unchanged in 5:86, in a different setting.",
            "bn": "কাদের কথা বলা হচ্ছে? কুরতুবী এক লাইনে দুটি কথা বলেন। প্রথমটি সরাসরি: আয়াতটি নাযিল হয়েছে বনু নাদীর সম্পর্কে। তারপর 'বলা হয়' কথাটি জুড়ে দিয়ে দ্বিতীয়টি: সব কাফির সম্পর্কে। কোনোটির জন্য তিনি কোনো সনদ বা বর্ণনা দেন না। তাবারী, মুয়াসসার ও সা'দী এদের পরিচয় দেন কেবল বৈশিষ্ট্য দিয়ে, কোনো দলের নাম নেন না। আয়াতের শব্দও ব্যাপক, আর হুবহু এই সাতটি শব্দ অন্য প্রসঙ্গে আবার এসেছে ৫:৮৬ আয়াতে।"
          },
          {
            "en": "Readers who know the next verse will recognise the first name. Ibn Kathir's English abridgement, on 5:11, reports from Ibn Ishaq, Mujahid and 'Ikrimah that 5:11 came down about a plot by the Banu n-Nadir against the Prophet ﷺ. That account belongs to 5:11 and is left to that verse. Here it is enough to keep both of al-Qurtubi's statements on the record, one naming a particular people and one reaching every disbeliever, and to settle neither.",
            "bn": "পরের আয়াত যাঁরা জানেন, তাঁরা প্রথম নামটি চিনবেন। ইবন কাসীরের ইংরেজি সংক্ষেপণ ৫:১১ আয়াতে ইবন ইসহাক, মুজাহিদ ও ইকরিমা থেকে বর্ণনা করে যে ৫:১১ আয়াত নাযিল হয়েছিল নবী ﷺ-এর বিরুদ্ধে বনু নাদীরের এক ষড়যন্ত্র নিয়ে। সে ঘটনা ৫:১১ আয়াতের, তাই সেখানেই থাকুক। এখানে এটুকুই যথেষ্ট যে কুরতুবীর দুটি কথাই লিপিবদ্ধ থাকবে। একটি নির্দিষ্ট এক সম্প্রদায়ের নাম নেয়, অন্যটি সব কাফিরকে শামিল করে। কোনোটির পক্ষে এখানে রায় দেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions Who Do Not Part",
          "bn": "যে সঙ্গ ছাড়ে না"
        },
        "p": [
          {
            "en": "Ashab al-jahim, the companions of Hellfire. At-Tabari explains it as the people of al-jahim, meaning the people of the Fire, who abide in it forever and never leave it. As-Sa'di dwells on the word ashab, companions: they are those who keep to it as a companion keeps to his companion. Al-Muyassar says the same in brief, calling them the people of the Fire who keep to it. On all three glosses the word speaks of an attachment that lasts, not of a visit.",
            "bn": "আসহাবুল জাহীম, জাহান্নামের অধিবাসী। তাবারী বলেন, এরা জাহীমের বাসিন্দা, অর্থাৎ আগুনের বাসিন্দা, যারা সেখানে চিরকাল থাকবে আর কখনো বের হবে না। সা'দী থামেন আসহাব শব্দে, যার অর্থ সঙ্গী। তাঁর ব্যাখ্যায় এরা আগুনের সঙ্গে এমনভাবে লেগে থাকে, যেভাবে সঙ্গী তার সঙ্গীর সাথে লেগে থাকে। মুয়াসসারও সংক্ষেপে একই কথা বলে: আগুনের বাসিন্দা, যারা তা ছাড়ে না। তিনটি ব্যাখ্যাতেই শব্দটি বোঝায় স্থায়ী বন্ধন, ক্ষণিকের যাওয়া-আসা নয়।"
          },
          {
            "en": "The phrase is not unique to this place. Surah al-Ma'idah repeats our verse word for word at 5:86. 57:19 closes on the same seven words after naming the believers, their reward and their light. 2:39 uses nearly the same sentence with ashab an-nar, companions of the Fire, and adds that they will abide in it forever. Al-Baghawi, for his part, sets this verse down in his tafsir without a word of comment, and Ma'arif al-Qur'an's discussion of the passage never reaches it.",
            "bn": "শব্দগুচ্ছটি শুধু এখানেই নেই। সূরা মায়িদা ৫:৮৬ আয়াতে আমাদের আয়াতটি হুবহু আবার এনেছে। ৫৭:১৯ আয়াত মু'মিনদের, তাদের পুরস্কার ও তাদের নূরের কথা বলার পর ঠিক এই সাতটি শব্দেই শেষ হয়। ২:৩৯ আয়াতে প্রায় একই বাক্য, তবে সেখানে আছে আসহাবুন নার, আগুনের অধিবাসী, আর সঙ্গে যোগ হয়েছে যে তারা সেখানে চিরকাল থাকবে। বাগাভী তাঁর তাফসীরে আয়াতটি লিখে রেখেছেন, কোনো মন্তব্য ছাড়াই। আর মাআরিফুল কুরআনের এ অংশের আলোচনা এ আয়াত পর্যন্ত পৌঁছায়ই না।"
          },
          {
            "en": "These places share an order. In 5:85, just before the repeated verse, the doers of good are rewarded with gardens beneath which rivers flow. In 57:19 the believers' reward is named first. In 2:38 those who follow guidance are told they will have no fear and no grief. In each, as in 5:9 and 5:10, the sentence about those who deny comes second. The fetched commentators do not point this out, so it is offered as something the text shows, not as anyone's interpretation.",
            "bn": "এসব জায়গায় একটি ক্রম চোখে পড়ে। পুনরাবৃত্ত আয়াতটির ঠিক আগে ৫:৮৫ আয়াতে সৎকর্মশীলদের প্রতিদান দেওয়া হয়েছে এমন বাগান দিয়ে, যার নিচে নদী বয়ে চলে। ৫৭:১৯ আয়াতে মু'মিনদের পুরস্কারের কথা আসে আগে। ২:৩৮ আয়াতে হেদায়েতের অনুসারীদের বলা হয়েছে, তাদের কোনো ভয় নেই, তারা দুঃখও পাবে না। প্রতিটিতে, ৫:৯ ও ৫:১০ আয়াতের মতোই, অস্বীকারকারীদের বাক্য আসে পরে। সংগৃহীত তাফসীরগুলো এ দিকে দৃষ্টি দেয়নি। তাই এটি কারও ব্যাখ্যা হিসেবে নয়, কুরআনের পাঠে যা চোখে পড়ে কেবল সেটুকু হিসেবেই রাখলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved by Mercy, Weighed Justly",
          "bn": "রহমতে মুক্তি, ইনসাফে হিসাব"
        },
        "p": [
          {
            "en": "Ibn Kathir's English abridgement adds a note on the promise of 5:9 that sheds light on our verse. The great reward, he says, is Paradise, and it is part of Allah's mercy to His servants. They will not earn it on account of their deeds but on account of His mercy and favour, though their good deeds qualify them for that mercy; Allah has made those deeds the cause and path that lead to His mercy, pardon and acceptance. All of it is from Allah alone, and the thanks are His.",
            "bn": "৫:৯ আয়াতের প্রতিশ্রুতি নিয়ে ইবন কাসীরের ইংরেজি সংক্ষেপণে একটি কথা আছে, যা আমাদের আয়াতকেও আলো দেয়। তিনি বলেন, মহা পুরস্কার হলো জান্নাত, আর তা বান্দাদের প্রতি আল্লাহর রহমতেরই অংশ। তারা জান্নাত পাবে না নিজেদের আমলের জোরে, পাবে তাঁর রহমত ও অনুগ্রহে। তবে নেক আমলের কারণেই তারা সেই রহমতের যোগ্য হয়। আল্লাহ এই আমলগুলোকে বানিয়েছেন তাঁর রহমত, ক্ষমা ও কবুলিয়াতে পৌঁছানোর উপায় ও পথ। সবই একমাত্র আল্লাহর পক্ষ থেকে, আর সব প্রশংসা তাঁরই।"
          },
          {
            "en": "Set beside his remark on 5:10, the pattern is plain in his own words. On one side of the scale he speaks of mercy and favour; on the other, of justice, wisdom and a judgment that wrongs no one. No tafsir fetched for 5:10 attaches a hadith to it, and Ibn Kathir quotes none for 5:9 either. A well-known narration on the theme of his note on 5:9 is given below as general teaching. No source fetched here ties it to this verse.",
            "bn": "৫:১০ আয়াতে তাঁর মন্তব্যের পাশে রাখলে তাঁর নিজের ভাষাতেই ছবিটা পরিষ্কার। পাল্লার এক দিকে তিনি বলেন রহমত ও অনুগ্রহের কথা, অন্য দিকে ইনসাফ, হিকমত আর এমন ফয়সালার কথা, যাতে কারও উপর জুলুম নেই। ৫:১০ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস জোড়েনি, আর ইবন কাসীরও ৫:৯ আয়াতে কোনো হাদীস উদ্ধৃত করেননি। তাঁর ৫:৯ আয়াতের কথাটির বিষয়ে একটি সুপরিচিত বর্ণনা নিচে সাধারণ শিক্ষা হিসেবে দিলাম। এখানে সংগৃহীত কোনো সূত্র একে এ আয়াতের সঙ্গে যুক্ত করেনি।"
          },
          {
            "en": "Al-Bukhari records in his Sahih (6463), from Abu Hurayrah, that Allah's Messenger ﷺ said: 'The deeds of none of you will save him.' They said: 'Not even you, O Messenger of Allah?' He said: 'Not even me, unless Allah covers me with mercy. Aim straight and draw near; go out in the morning and in the evening, and something of the late night. Moderation, moderation: you will arrive.' The hope it teaches rests on mercy, and the effort it asks for is steady and measured.",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৬৪৬৩) আবূ হুরাইরা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: তোমাদের কাউকেই তার আমল মুক্তি দেবে না। সাহাবিরা বললেন: আপনাকেও না, হে আল্লাহর রাসূল? তিনি বললেন: আমাকেও না, যদি না আল্লাহ আমাকে রহমতে ঢেকে নেন। তাই সঠিক পথে থাকো, কাছাকাছি থাকো; সকালে চলো, বিকেলে চলো, আর রাতের শেষ ভাগেরও কিছু অংশে। মধ্যপন্থা, মধ্যপন্থা, তাহলেই পৌঁছে যাবে। এ বর্ণনা যে আশা শেখায় তার ভিত্তি রহমত, আর যে চেষ্টা চায় তা নিয়মিত ও পরিমিত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict for Us to Pass",
          "bn": "এ রায় আমাদের দেওয়ার নয়"
        },
        "p": [
          {
            "en": "One thing must be said plainly. The verse describes what it describes: Allah's verdict on a stance, disbelief and the denial of His signs after they have been made plain. It names no living person and licenses nothing against any living person or community. It gives no reader the right to assign anyone to the Fire, to treat any people with contempt, or to carry the verse into present-day politics. Two verses earlier, 5:8 ordered justice even towards a people one dislikes, and that order still stands for the reader.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: একটি অবস্থানের উপর আল্লাহর রায়। সে অবস্থান হলো কুফরী, আর নিদর্শন স্পষ্ট হওয়ার পরও তা মিথ্যা বলা। আয়াতটি কোনো জীবিত মানুষের নাম নেয় না, আর কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। কাউকে জাহান্নামি ঘোষণা করার, কোনো জাতিকে তুচ্ছ করার, কিংবা আয়াতটিকে আজকের রাজনীতিতে টেনে আনার অধিকার এটি কোনো পাঠককে দেয় না। দুই আয়াত আগে ৫:৮ আয়াত অপছন্দের সম্প্রদায়ের বেলায়ও ইনসাফের হুকুম দিয়েছে, আর পাঠকের জন্য সে হুকুম এখনো বহাল।"
          },
          {
            "en": "Ibn Kathir's remark points the same way. If the verse shows Allah's justice, wisdom and judgment, then the judgment is His, made with full knowledge of what lies in the breasts (5:7) and of what people do (5:8). A reader sees only the outside of another person's life, and knows little of what signs reached them, or how clearly. What a reader can know is what has reached himself, and what he has done with it.",
            "bn": "ইবন কাসীরের মন্তব্যও একই দিকে ইশারা করে। আয়াতটি যদি আল্লাহর ইনসাফ, হিকমত ও ফয়সালার প্রকাশ হয়, তবে ফয়সালা তাঁরই। তিনি তা দেন অন্তরে যা আছে (৫:৭) আর মানুষ যা করে (৫:৮), দুটোরই পূর্ণ জ্ঞান নিয়ে। একজন পাঠক অন্যের জীবনের কেবল বাইরেরটুকু দেখে। কোন নিদর্শন তার কাছে পৌঁছেছে, কতটা স্পষ্টভাবে পৌঁছেছে, তার প্রায় কিছুই সে জানে না। সে যা জানতে পারে তা হলো, তার নিজের কাছে কী পৌঁছেছে, আর তা নিয়ে সে কী করেছে।"
          },
          {
            "en": "So the seven words come back to the one reading them. They follow a promise and a call to justice, and they stand under the reminder of a pledge: we hear and we obey. As-Sa'di's phrase, denial after the realities have been made plain, is a measure a reader can apply honestly, and only to himself. Which signs have I been shown? Which have I left unanswered? The verse closes its account of the two parties. The reader's own account is still open.",
            "bn": "তাই সাতটি শব্দ শেষে ফিরে আসে পাঠকের কাছেই। এর আগে এসেছে একটি প্রতিশ্রুতি আর ইনসাফের ডাক, আর সবকিছুর উপরে আছে এক অঙ্গীকারের স্মরণ: আমরা শুনলাম ও মানলাম। সা'দীর কথা, সত্যগুলো খোলাসা হওয়ার পরের অস্বীকার, এমন এক মাপকাঠি যা পাঠক সততার সঙ্গে প্রয়োগ করতে পারে, তবে কেবল নিজের উপর। কোন কোন নিদর্শন আমাকে দেখানো হয়েছে? কোনগুলোর জবাব আমি এখনো দিইনি? আয়াতটি দুই দলের হিসাব বন্ধ করে দেয়। পাঠকের নিজের হিসাব এখনো খোলা।"
          }
        ]
      }
    ]
  },
  "5:12": {
    "sections": [
      {
        "h": {
          "en": "A Pledge Made Heavy",
          "bn": "ভারী করে বাঁধা অঙ্গীকার"
        },
        "p": [
          {
            "en": "Wa-laqad akhadha Allahu mithaqa bani Isra'il: and Allah had already taken the covenant of the Children of Israel. The Muyassar glosses mithaq as the confirmed pledge, and as-Sa'di calls this covenant heavy and confirmed. The verse, he says, describes the covenant, the reward if they kept it and the sin if they did not. Its core is named by the Muyassar and by Abu al-'Aliya, whom at-Tabari reports: that they make their worship sincerely Allah's alone and worship none besides Him.",
            "bn": "ওয়া লাকাদ আখাযাল্লাহু মীসাকা বনী ইসরাঈল: আল্লাহ বনী ইসরাঈলের কাছ থেকে অঙ্গীকার নিয়েছিলেন। মুয়াসসার মীসাকের অর্থ করেছে পাকা অঙ্গীকার, আর সা'দী একে বলেন ভারী ও মজবুত অঙ্গীকার। তাঁর ভাষায়, আয়াতটি অঙ্গীকারের বিবরণ দেয়, সঙ্গে জানায় রক্ষা করলে কী প্রতিদান আর ভাঙলে কী গুনাহ। অঙ্গীকারের মূল কথাটা কী, তা বলেছে মুয়াসসার, আর বলেছেন আবুল আলিয়া, যাঁর কথা তাবারী উদ্ধৃত করেন: তারা যেন একনিষ্ঠভাবে শুধু আল্লাহরই ইবাদত করে, তিনি ছাড়া আর কারও নয়।"
          },
          {
            "en": "Ibn Kathir explains why the verse stands here. Allah had just commanded the believers to keep the covenant He took from them through His Messenger ﷺ, to stand for the truth and testify with justice, and had reminded them of His favours, seen and unseen. Then He began to show them how covenants were taken from those before them. Ma'arif al-Qur'an puts it from the other side: the taking of pledges is not special to Muslims.",
            "bn": "আয়াতটি ঠিক এই জায়গায় কেন, ইবন কাসীর তা ব্যাখ্যা করেন। এর আগেই আল্লাহ মুমিনদের আদেশ দিয়েছেন, তাঁর রাসূল ﷺ-এর মাধ্যমে তাদের কাছ থেকে নেওয়া অঙ্গীকার রক্ষা করতে, হকের উপর দাঁড়াতে আর ইনসাফের সাথে সাক্ষ্য দিতে। মনে করিয়ে দিয়েছেন তাঁর প্রকাশ্য ও গোপন নিয়ামতের কথা। এরপর তিনি দেখাতে শুরু করলেন, তাদের আগের লোকদের কাছ থেকে কীভাবে অঙ্গীকার নেওয়া হয়েছিল। মাআরিফুল কুরআন একই কথা বলে উল্টো দিক থেকে: অঙ্গীকার নেওয়ার ব্যাপারটা শুধু মুসলমানদের বেলায় ঘটেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Naqib: Guarantor, Witness, Trustee",
          "bn": "নকীব: জামিন, সাক্ষী, আমানতদার"
        },
        "p": [
          {
            "en": "Wa ba'athna minhum ithnay 'ashara naqiba: and We raised from among them twelve chiefs. At-Tabari explains them as guarantors who stood surety for their people's faithfulness to Allah in what He commanded and forbade. A naqib, he says, is like the 'arif over a people, but ranks above him. Then he records the early interpreters' views: Qatada said a man from every tribe, a witness over his people; ar-Rabi' said the naqibs were the trustees; and some scholars of Arabic called the naqib the trustworthy guarantor of his people.",
            "bn": "ওয়া বা'আসনা মিনহুমুসনাই আশারা নাকীবা: আর আমি তাদের মধ্য থেকে ১২ জন নকীব দাঁড় করিয়েছিলাম। তাবারী বলেন, এঁরা ছিলেন জামিন। আল্লাহ যা আদেশ করেছেন আর যা নিষেধ করেছেন, তাতে তাঁদের জাতি আল্লাহর সাথে করা অঙ্গীকার রক্ষা করবে, এর দায় এঁরা নিজেদের কাঁধে নিয়েছিলেন। তাঁর ব্যাখ্যায় নকীব অনেকটা কোনো সম্প্রদায়ের আরীফের মতো, তবে মর্যাদায় আরীফের উপরে। এরপর তিনি প্রথম যুগের মুফাসসিরদের মত তুলে ধরেন। কাতাদা বলেছেন, প্রত্যেক গোত্র থেকে একজন করে মানুষ, যিনি নিজের লোকদের উপর সাক্ষী। রাবী বলেছেন, নকীবরা হলেন আমানতদার। আর আরবি ভাষার কিছু পণ্ডিতের মতে নকীব হলেন সম্প্রদায়ের বিশ্বস্ত জামিন।"
          },
          {
            "en": "Al-Qurtubi reports agreement that the naqib is the senior of a people who manages their affairs and searches into them and into their welfare. He is called naqib, al-Qurtubi says, because he knows the inner state of his people and their merits; a naqb is a path through a mountain. As-Sa'di describes the work: a head over those under him, overseeing them and urging them to do what they were commanded. The Muyassar and Ibn Kathir add that the chiefs took from their tribes the pledge to hear and obey Allah, His Messenger and His Book.",
            "bn": "কুরতুবী জানান, এ বিষয়ে সবাই একমত যে নকীব হলেন সম্প্রদায়ের মুরুব্বি, যিনি তাদের কাজকর্ম সামলান, তাদের অবস্থা আর ভালোমন্দের খোঁজখবর রাখেন। কুরতুবীর মতে তাঁকে নকীব বলা হয় এই কারণে যে তিনি নিজের লোকদের ভেতরের খবর আর তাদের গুণাবলি জানেন। নাকব শব্দের অর্থও পাহাড়ের ভেতর দিয়ে যাওয়া পথ। সা'দী কাজটার বর্ণনা দেন এভাবে: অধীনস্থদের উপর তিনি প্রধান, তাদের দেখাশোনা করেন, যা আদেশ করা হয়েছে তা পালনে তাদের তাগিদ দেন। মুয়াসসার আর ইবন কাসীর যোগ করেন, নকীবরা নিজ নিজ গোত্রের কাছ থেকে আল্লাহ, তাঁর রাসূল ও তাঁর কিতাবের কথা শোনা ও মেনে চলার অঙ্গীকার নিয়েছিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that each chief pledged for himself and for his whole tribe, since a people trusts a known member of its own. Several of these commentaries also carry reports, through as-Suddi and others, of the chiefs scouting the land and meeting giants, with lists of their names that differ, as Ibn Kathir himself notes; at-Tabari's modern editor exclaims at how these narrators of isra'iliyyat exaggerated, and this article does not rely on any of it.",
            "bn": "মাআরিফুল কুরআন বলে, প্রত্যেক নকীব অঙ্গীকার করেছিলেন নিজের পক্ষ থেকে আর নিজের গোটা গোত্রের পক্ষ থেকে, কারণ মানুষ নিজেদের চেনা লোকের উপরই বেশি ভরসা করে। এসব তাফসীরের কয়েকটিতে সুদ্দী ও অন্যদের সূত্রে আরও কিছু বর্ণনা আছে: নকীবরা নাকি গুপ্তচর হয়ে সেই দেশে গিয়েছিলেন আর দানবাকৃতির লোকদের দেখা পেয়েছিলেন, সঙ্গে তাঁদের নামের তালিকা, যা এক বর্ণনা থেকে আরেক বর্ণনায় মেলে না, ইবন কাসীর নিজেই তা উল্লেখ করেছেন। তাবারীর আধুনিক সম্পাদক ইসরাঈলিয়াতের এই বর্ণনাকারীদের অতিরঞ্জন দেখে বিস্ময় প্রকাশ করেছেন। এ লেখা সেগুলোর কোনোটির উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Twelve Again at 'Aqabah",
          "bn": "আকাবায় আবার বারোজন"
        },
        "p": [
          {
            "en": "The number returns in the Sirah. Ibn Kathir records that when the Messenger of Allah ﷺ took the pledge of the Ansar on the night of 'Aqabah, there were twelve naqibs among them, three from al-Aws and nine from al-Khazraj, who by his command gave the pledge of hearing and obedience on their people's behalf. Al-Qurtubi says the Prophet ﷺ chose the twelve from the seventy who pledged that night, and named them naqibs following the example of Musa (AS). The office the verse names was carried, name and all, into the Prophet's ﷺ own community.",
            "bn": "সংখ্যাটা আবার ফিরে আসে সীরাতে। ইবন কাসীর লিখেছেন, আকাবার রাতে রাসূলুল্লাহ ﷺ যখন আনসারদের বাইআত নিলেন, তাঁদের মধ্যে ছিলেন ১২ জন নকীব, আওসের ৩ জন আর খাযরাজের ৯ জন। তাঁর আদেশেই তাঁরা নিজ নিজ লোকদের পক্ষ থেকে শোনা ও মানার বাইআত দিয়েছিলেন। কুরতুবী বলেন, সে রাতে বাইআত দেওয়া সত্তরজনের মধ্য থেকে নবী ﷺ এই ১২ জনকে বেছে নেন, আর মূসা (আঃ)-এর অনুসরণে তাঁদের নাম দেন নকীব। আয়াতে যে পদের কথা, তা নামসুদ্ধ চলে এল নবী ﷺ-এর নিজের উম্মতে।"
          },
          {
            "en": "Al-Qurtubi also draws a ruling from the chiefs: the report of a single person may be accepted in what a person needs to know of his religion and his worldly affairs. As a parallel he cites a narration in al-Bukhari's Sahih (7176). When the Muslims gave permission for the captives of Hawazin to be set free, the Messenger of Allah ﷺ said: I do not know who amongst you has agreed and who has not. Go back so that your 'urafa' may submit your decision to us. Their 'urafa' talked to them, then told him the people had consented happily. The narration is not about this verse.",
            "bn": "কুরতুবী নকীবদের প্রসঙ্গ থেকে বিধানও বের করেন: মানুষের দ্বীন আর দুনিয়ার যে বিষয় জানা দরকার, তাতে একজন মানুষের দেওয়া খবর গ্রহণ করা যায়। এর নজির হিসেবে তিনি বুখারীর সহীহ গ্রন্থের (৭১৭৬) একটি বর্ণনা আনেন। হাওয়াযিনের বন্দীদের মুক্ত করার অনুমতি যখন মুসলমানরা দিলেন, রাসূলুল্লাহ ﷺ বললেন: তোমাদের মধ্যে কে রাজি হয়েছে আর কে হয়নি, আমি জানি না। তোমরা ফিরে যাও, তোমাদের আরীফরা তোমাদের সিদ্ধান্ত আমাদের কাছে পৌঁছে দেবে। আরীফরা লোকদের সাথে কথা বললেন, তারপর তাঁকে জানালেন যে লোকেরা খুশিমনে রাজি হয়েছে। বর্ণনাটি এ আয়াত নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "To Whom Was It Said?",
          "bn": "কথাটি কাকে বলা হয়েছিল"
        },
        "p": [
          {
            "en": "Wa qala Allahu inni ma'akum: and Allah said, I am with you. To whom? At-Tabari and al-Qurtubi report that ar-Rabi' ibn Anas took it as said to the twelve chiefs, and as-Sa'di reads it so: said to the chiefs who had shouldered what they shouldered, with help and support, for help comes in the measure of the burden. At-Tabari calls ar-Rabi''s view not far from correct, yet holds that the words address all the Children of Israel, because it is Allah's decree in all His creation to support whoever obeys Him. Al-Qurtubi records both views without choosing.",
            "bn": "ওয়া কালাল্লাহু ইন্নী মা'আকুম: আর আল্লাহ বললেন, আমি তোমাদের সঙ্গে আছি। কথাটা কাকে বলা? তাবারী ও কুরতুবী জানান, রাবী ইবন আনাসের মতে এ কথা বলা হয়েছিল ১২ জন নকীবকে। সা'দীও তা-ই বোঝেন: যে নকীবরা ভারী বোঝা কাঁধে তুলে নিয়েছিলেন, তাঁদের বলা হলো, আমি সাহায্য ও মদদ নিয়ে তোমাদের সঙ্গে আছি। কারণ সাহায্য আসে বোঝার মাপে। তাবারী রাবীর মতকে সঠিক থেকে দূরে মনে করেন না। তবু তাঁর মতে সম্বোধন গোটা বনী ইসরাঈলের প্রতি, কারণ যে আল্লাহর আনুগত্য করে, তাকে সাহায্য করা গোটা সৃষ্টির বেলায় আল্লাহর ফয়সালা। কুরতুবী দুটো মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "What does the withness consist of? At-Tabari: I am your helper against your enemy and Mine, if you fight them and keep My covenant. Ibn Kathir: with My protection, My guarding and My support. The Muyassar: with My keeping and My help. Al-Qurtubi: with support and aid. Ma'arif al-Qur'an finds two meanings. If they kept the pledge, Allah's support would be with them at every step; and Allah is with them everywhere, watching over the pledge, so that nothing they intend escapes His knowledge and breaking it would not put them beyond His reach.",
            "bn": "এই সঙ্গে থাকার মানে কী? তাবারী: তোমাদের আর আমার শত্রুর বিরুদ্ধে আমি তোমাদের সাহায্যকারী, যদি তোমরা তাদের সাথে লড়াই করো আর আমার অঙ্গীকার পূর্ণ করো। ইবন কাসীর: আমার হেফাজত, আমার তত্ত্বাবধান আর আমার সাহায্য নিয়ে। মুয়াসসার: আমার হেফাজত ও সাহায্য নিয়ে। কুরতুবী: সাহায্য ও সহায়তা নিয়ে। মাআরিফুল কুরআন এতে দুটি অর্থ খুঁজে পায়। অঙ্গীকার রক্ষা করলে প্রতিটি পদক্ষেপে আল্লাহর সাহায্য তাদের সঙ্গে থাকবে। আবার আল্লাহ সব জায়গায় সব সময় তাদের সঙ্গে আছেন, অঙ্গীকারের উপর নজর রাখছেন। তাদের কোনো নিয়ত তাঁর জ্ঞানের বাইরে নয়, অঙ্গীকার ভেঙে তাঁর নাগাল এড়ানোও যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Oath Laid on Conditions",
          "bn": "শর্তের উপর রাখা কসম"
        },
        "p": [
          {
            "en": "La-in aqamtumu as-salah: if you establish the prayer. At-Tabari says that after I am with you, Allah began an oath addressed to the Children of Israel. Al-Baghawi and al-Qurtubi also treat I am with you as complete and what follows as a fresh start. Al-Qurtubi explains the la of la-in as a particle of emphasis carrying the sense of an oath, as in the two promises that answer it. He also records a view that ties the condition to both: to I am with you before it, and to I will remove after it.",
            "bn": "লাইন আকামতুমুস সালাহ: যদি তোমরা নামাজ কায়েম করো। তাবারী বলেন, আমি তোমাদের সঙ্গে আছি বলার পর আল্লাহ বনী ইসরাঈলকে সম্বোধন করে কসম দিয়ে নতুন কথা শুরু করলেন। বাগাভী ও কুরতুবীও আমি তোমাদের সঙ্গে আছি অংশটিকে পূর্ণ বাক্য ধরেন, পরের অংশকে নতুন শুরু। কুরতুবীর ব্যাখ্যায় লাইন শব্দের লাম জোর দেওয়ার জন্য, তাতে কসমের অর্থ আছে। জবাবে আসা দুটি প্রতিশ্রুতিতেও একই লাম। তিনি আরেকটি মতও উল্লেখ করেন, যাতে শর্তটা দুই দিকেই যুক্ত: আগের কথা আমি তোমাদের সঙ্গে আছি-র সাথে, আবার পরের কথা আমি মুছে দেব-র সাথে।"
          },
          {
            "en": "As-Sa'di explains establishing the prayer as keeping it outwardly and inwardly, doing what it requires and what befits it, and persisting; the zakah goes to those entitled to it. Ma'arif al-Qur'an notes that the people of Musa (AS) were bound to prayer and zakah long before Islam, and asks why faith in the messengers comes after them, when faith ranks first. Its answer: what was to be done at once came first, and since many messengers were yet to come, believing in them and helping them was placed later. 2:83 names the same pair in another covenant with them.",
            "bn": "নামাজ কায়েম করার অর্থ সা'দী বলেন এভাবে: বাইরে-ভেতরে নামাজকে ঠিক রাখা, তাতে যা জরুরি আর যা শোভন তা আদায় করা, আর নিয়মিত তা ধরে রাখা। যাকাত যাবে তার হকদারদের কাছে। মাআরিফুল কুরআন লক্ষ করে, ইসলামের বহু আগেই মূসা (আঃ)-এর জাতির উপর নামাজ ও যাকাত ফরয ছিল। তারপর প্রশ্ন তোলে: ঈমানের মর্যাদা তো আমলের আগে, তবে রাসূলদের উপর ঈমানের কথা পরে এল কেন? উত্তর: যা তখনই করার ছিল, তা আগে এসেছে। আর অনেক রাসূল যেহেতু পরে আসবেন, তাঁদের উপর ঈমান ও তাঁদের সাহায্যের কথা রাখা হয়েছে পরে। ২:৮৩ আয়াতেও তাদের সাথে আরেক অঙ্গীকারে এই জোড়ার উল্লেখ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Stand at Their Side",
          "bn": "রাসূলদের পাশে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Wa amantum bi-rusuli wa 'azzartumuhum: and you believe in My messengers and support them. As-Sa'di reads My messengers as all of them, the best and most complete of whom is Muhammad ﷺ; at-Tabari and Ibn Kathir explain the belief as accepting what the messengers bring. Then 'azzartumuhum, where at-Tabari lays out the range. Mujahid said, you supported them; as-Suddi, supported them with the sword; Ibn Zayd, obedience and support. Among the scholars of Arabic, Yunus said, you praised them; Abu 'Ubayda, you supported, aided, revered and honoured them; al-Farra' traced 'azr to turning a wrongdoer back by telling him, fear Allah.",
            "bn": "ওয়া আমানতুম বিরুসুলী ওয়া আযযারতুমূহুম: আর তোমরা আমার রাসূলদের উপর ঈমান আনো ও তাঁদের সাহায্য করো। সা'দীর মতে আমার রাসূলগণ মানে সব রাসূল, যাঁদের মধ্যে শ্রেষ্ঠ ও পূর্ণতম মুহাম্মাদ ﷺ। তাবারী ও ইবন কাসীর ঈমানের ব্যাখ্যা দেন এভাবে: রাসূলরা যা নিয়ে আসেন, তা সত্য বলে মেনে নেওয়া। তারপর আযযারতুমূহুম শব্দ, যার অর্থের বিস্তার তাবারী তুলে ধরেন। মুজাহিদ বলেছেন, তোমরা তাঁদের সাহায্য করেছ। সুদ্দী বলেছেন, তলোয়ার দিয়ে সাহায্য করেছ। ইবন যায়দ বলেছেন, আনুগত্য ও সাহায্য। আরবি ভাষাবিদদের মধ্যে ইউনুস বলেছেন, তাঁদের প্রশংসা করেছ। আবু উবাইদা বলেছেন, সাহায্য করেছ, সহযোগিতা করেছ, শ্রদ্ধা ও সম্মান করেছ। আর ফাররা শব্দটির মূলে দেখেছেন ফিরিয়ে রাখার অর্থ: কাউকে জুলুম করতে দেখে বলা, আল্লাহকে ভয় করো।"
          },
          {
            "en": "At-Tabari chooses support. In 48:9 the verb tu'azziruhu is followed by tuwaqqiruhu, and tawqir is honour, so ta'zir must name something else; and support, by the hand in defending and by the tongue in good praise and guarding a person's honour, holds every view. As-Sa'di reads it the other way: you esteemed them and gave them their due of respect and obedience. Al-Qurtubi defines ta'zir as honour and reverence, then reads it as driving their enemies back from them; al-Baghawi gives support, then honour as a second view. Neither reading leaves the messengers unhonoured, since 48:9 joins the two.",
            "bn": "তাবারী সাহায্যের অর্থই বেছে নেন। ৪৮:৯ আয়াতে তুআযযিরূহু-র পরেই এসেছে তুওয়াক্কিরূহু, আর তাওকীর মানে সম্মান। তাহলে তা'যীর নিশ্চয়ই অন্য কিছু বোঝায়। আর সাহায্য হয় হাত দিয়ে রক্ষা করে, আবার জবান দিয়ে সুন্দর প্রশংসা করে আর মানসম্মান রক্ষা করে, ফলে সব মত এর ভেতরে এসে যায়। সা'দী পড়েন উল্টোভাবে: তোমরা তাঁদের সম্মান করেছ, তাঁদের প্রাপ্য শ্রদ্ধা ও আনুগত্য আদায় করেছ। কুরতুবী তা'যীরের সংজ্ঞা দেন সম্মান ও শ্রদ্ধা, তারপর অর্থ করেন, তোমরা তাঁদের থেকে শত্রুদের হটিয়ে দিয়েছ। বাগাভী প্রথমে সাহায্য, পরে আরেক মত হিসেবে সম্মানের কথা বলেন। কোনো পাঠেই রাসূলরা সম্মান থেকে বঞ্চিত হন না, কারণ ৪৮:৯ নিজেই দুটিকে পাশাপাশি রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Loan Owed Back",
          "bn": "যে ঋণ ফেরত আসবেই"
        },
        "p": [
          {
            "en": "Wa aqradtumu Allaha qardan hasana: and you lend Allah a goodly loan. At-Tabari reads it as spending in Allah's way, in the struggle against His enemy and theirs, rightly and without passing His limits; Ibn Kathir: spending in His way, seeking His pleasure. Al-Qurtubi says it means the sadaqat, and lists what makes it goodly: given willingly, given seeking Allah's face, or lawful. As-Sa'di gathers them: charity and kindness that come from truthfulness, sincerity and good earnings. Al-Baghawi records two further views: that it is paying the zakah, or spending on the family.",
            "bn": "ওয়া আকরাদতুমুল্লাহা কারদান হাসানা: আর আল্লাহকে উত্তম ঋণ দাও। তাবারী এর অর্থ করেন আল্লাহর পথে খরচ করা, তাঁর আর তোমাদের শত্রুর বিরুদ্ধে সংগ্রামে, ঠিক জায়গায়, তাঁর বেঁধে দেওয়া সীমা না ছাড়িয়ে। ইবন কাসীরের ভাষায়: তাঁর সন্তুষ্টির খোঁজে তাঁর পথে খরচ। কুরতুবীর মতে এর মানে সদকা। কোন জিনিস একে উত্তম করে, তারও কয়েকটি মত তিনি দেন: খুশিমনে দেওয়া, আল্লাহর সন্তুষ্টি চেয়ে দেওয়া, অথবা হালাল হওয়া। সা'দী সব একত্র করেন: সত্যবাদিতা, ইখলাস আর পবিত্র উপার্জন থেকে আসা সদকা ও ইহসান। বাগাভী আরও দুটি মত উল্লেখ করেন: এটা যাকাত আদায়, অথবা পরিবারের জন্য খরচ।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the opposite line to the first of those: since zakah has already been named, the goodly loan points to charity beyond it. It explains the image too. Spending is called a loan because the return of a loan is owed, legally, by custom and morally; so a person should give believing it will certainly come back, and give what he holds dear, not the spare and the worthless. 57:11 asks the believers the same: who will lend Allah a goodly loan, that He may multiply it?",
            "bn": "মাআরিফুল কুরআন এর প্রথম মতের উল্টো পথে যায়। যাকাতের কথা তো আগেই এসে গেছে, তাই উত্তম ঋণ বলতে যাকাতের বাইরের দান বোঝানো হয়েছে। উপমাটার ব্যাখ্যাও সেখানে আছে। আল্লাহর পথে খরচকে ঋণ বলা হয়েছে, কারণ ঋণ ফেরত পাওয়া আইনের দিক থেকে, প্রচলিত রীতিতে আর নৈতিকভাবেও পাওনা। তাই দেওয়ার সময় বিশ্বাস রাখতে হবে যে তা অবশ্যই ফিরে আসবে। আর দিতে হবে প্রিয় জিনিস থেকে, বাড়তি আর বাজে জিনিস থেকে নয়। ৫৭:১১ আয়াত মুমিনদের একই কথা জিজ্ঞেস করে: কে আছে, যে আল্লাহকে উত্তম ঋণ দেবে, যাতে তিনি তা বহু গুণ বাড়িয়ে দেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Misdeeds Covered, a Road Missed",
          "bn": "গুনাহ ঢাকা, পথ হারানো"
        },
        "p": [
          {
            "en": "The reward comes in two sworn promises. At-Tabari explains la-ukaffiranna as I will surely cover, since kufr is covering, as in Labid's line of a night whose clouds covered its stars. As-Sa'di sees the pairing: the gardens bring what is loved, the covering removes what is feared. Then the warning, fa-man kafara ba'da dhalika minkum: whoever of you disbelieves after that. At-Tabari reads it as whoever rejects any command and abandons it, or does what was forbidden, after the covenant was taken.",
            "bn": "প্রতিদান এসেছে কসম খাওয়া দুটি প্রতিশ্রুতিতে। লা উকাফফিরান্না-র অর্থ তাবারী করেন, আমি অবশ্যই ঢেকে দেব, কারণ কুফরের এক অর্থ ঢেকে ফেলা। প্রমাণ হিসেবে আনেন লাবীদের কবিতা, যেখানে রাতের মেঘ তারাগুলোকে ঢেকে দিয়েছিল। সা'দী জোড়াটা লক্ষ করেন: জান্নাত এনে দেয় প্রিয় জিনিস, আর গুনাহ ঢাকা সরিয়ে দেয় ভয়ের জিনিস। তারপর সতর্কবাণী, ফামান কাফারা বা'দা যালিকা মিনকুম: এরপর তোমাদের মধ্যে যে কুফরী করবে। তাবারীর ব্যাখ্যায়, অঙ্গীকার নেওয়ার পর যে কোনো আদেশ অস্বীকার করে ছেড়ে দেয়, অথবা নিষিদ্ধ কাজ করে বসে।"
          },
          {
            "en": "Such a person, he says, has missed the aim of the plain road; sawa', he and al-Baghawi explain, is the middle of a thing. As-Sa'di adds: knowingly and deliberately. He then imagines the listener asking, I wonder what they did: did they keep their pledge, or break it? 5:13 answers. This verse sets out a covenant taken from the Children of Israel and its warning; it describes what the text describes and licenses nothing against any living person or community.",
            "bn": "তাবারী বলেন, এমন মানুষ সোজা রাস্তার লক্ষ্য হারিয়েছে। তিনি ও বাগাভী জানান, সাওয়া মানে কোনো জিনিসের মাঝখান। সা'দী যোগ করেন: জেনে-বুঝে, ইচ্ছা করে। তারপর তিনি শ্রোতার মনের প্রশ্নটা কল্পনা করেন: আচ্ছা, তারা কী করল? অঙ্গীকার রাখল, নাকি ভাঙল? ৫:১৩ আয়াত সেই উত্তর দেয়। এ আয়াত বনী ইসরাঈলের কাছ থেকে নেওয়া এক অঙ্গীকার আর তার সতর্কবাণীর কথা বলে। পাঠে যা আছে, আয়াত শুধু সেটুকুই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Our Names Under the Same Terms",
          "bn": "একই শর্তের নিচে আমাদের নাম"
        },
        "p": [
          {
            "en": "Read slowly, the terms are ours. 73:20 commands the believers: establish the prayer, give the zakah, and lend Allah a goodly loan, three of the five terms in nearly the same words. 2:285 gives the believers' creed: we make no distinction between any of His messengers, and we hear and obey, the very words 5:7 recalls. The fourth term, standing by the messengers, is kept today when a believer honours the Prophet ﷺ and every messenger before him and defends them in speech, the support of the tongue that at-Tabari counts within the word.",
            "bn": "ধীরে পড়লে বোঝা যায়, শর্তগুলো আমাদেরও। ৭৩:২০ আয়াত মুমিনদের আদেশ দেয়: নামাজ কায়েম করো, যাকাত দাও, আল্লাহকে উত্তম ঋণ দাও। পাঁচটি শর্তের তিনটি এখানে প্রায় একই শব্দে। ২:২৮৫ আয়াতে মুমিনদের আকীদা: আমরা তাঁর রাসূলদের কারও মধ্যে পার্থক্য করি না, আর আমরা শুনলাম ও মানলাম। ৫:৭ আয়াত ঠিক এই কথাটিই মনে করিয়ে দেয়। চতুর্থ শর্ত, রাসূলদের পাশে দাঁড়ানো, আজ রক্ষা হয় তখন, যখন একজন মুমিন নবী ﷺ ও তাঁর আগের প্রত্যেক রাসূলকে সম্মান করে আর কথা দিয়ে তাঁদের পক্ষ নেয়। জবানের এই সাহায্যকে তাবারী শব্দটির অর্থের মধ্যেই ধরেছেন।"
          },
          {
            "en": "At-Tabari's reason for reading the promise as addressed to everyone works as a rule for us too: it is Allah's decree in all His creation to support whoever obeys Him, and 16:128 says plainly that Allah is with those who are mindful of Him and those who do good. Ma'arif's second meaning holds whatever we carry: He is with us wherever we are, 57:4, seeing what we do with our side of the terms. And 64:17 promises the believers: lend Allah a goodly loan, and He will multiply it for you and forgive you.",
            "bn": "প্রতিশ্রুতিটা সবার জন্য, এ কথার পক্ষে তাবারী যে যুক্তি দেন, তা আমাদের জন্যও নিয়ম: যে আল্লাহর আনুগত্য করে, তাকে সাহায্য করা গোটা সৃষ্টির বেলায় তাঁর ফয়সালা। ১৬:১২৮ আয়াত সোজাসুজি বলে, যারা তাকওয়া অবলম্বন করে আর যারা সৎকর্মশীল, আল্লাহ তাদের সঙ্গে আছেন। আর আমাদের বোঝা যত ভারী বা হালকাই হোক, মাআরিফুল কুরআনের দ্বিতীয় অর্থটি সত্য থাকে: আমরা যেখানেই থাকি, তিনি আমাদের সঙ্গে আছেন (৫৭:৪), দেখছেন শর্তের যে দিকটা আমাদের, তা নিয়ে আমরা কী করছি। আর ৬৪:১৭ আয়াত মুমিনদের প্রতিশ্রুতি দেয়: আল্লাহকে উত্তম ঋণ দিলে তিনি তোমাদের জন্য তা বহু গুণ করে দেবেন আর তোমাদের ক্ষমা করবেন।"
          }
        ]
      }
    ]
  },
  "5:13": {
    "sections": [
      {
        "h": {
          "en": "Two Covenants Side by Side",
          "bn": "পাশাপাশি দুই অঙ্গীকার"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan and late, and it opens on obligations: fulfil your contracts in 5:1. In 5:7 the believers are told to remember Allah's favour and His covenant with which He bound them when they said, we hear and we obey. Then 5:12 recalls an older covenant: Allah took a covenant from the Children of Israel, raised twelve leaders from among them, and said, I am with you, if you establish prayer, give zakah, believe in My messengers and support them, and lend Allah a goodly loan; whoever disbelieves after that has strayed from the sound way. 5:13 says what came of that covenant.",
            "bn": "সূরা মায়িদা মাদানী, নাজিল হয়েছে শেষ দিকে, আর এর শুরুই দায়িত্বের কথা দিয়ে: ৫:১ আয়াত বলে, তোমাদের চুক্তিগুলো পূরণ করো। ৫:৭ আয়াতে মুমিনদের বলা হয়, আল্লাহর নিয়ামত মনে করো, আর তাঁর সেই অঙ্গীকার, যা দিয়ে তিনি তোমাদের বেঁধেছিলেন, যখন তোমরা বলেছিলে, শুনলাম ও মানলাম। তারপর ৫:১২ মনে করায় আরও পুরোনো এক অঙ্গীকার: আল্লাহ বনী ইসরাঈলের কাছ থেকে অঙ্গীকার নিয়েছিলেন, তাদের মধ্য থেকে বারোজন নেতা দাঁড় করিয়েছিলেন, আর বলেছিলেন, আমি তোমাদের সাথে আছি, যদি তোমরা নামাজ কায়েম করো, যাকাত দাও, আমার রাসূলদের ওপর ঈমান আনো ও তাঁদের সাহায্য করো, আর আল্লাহকে উত্তম ঋণ দাও; এরপর যে কুফরি করবে সে সঠিক পথ হারিয়েছে। সেই অঙ্গীকারের কী হলো, ৫:১৩ তা-ই বলে।"
          },
          {
            "en": "The placement is deliberate. The believers' own covenant in 5:7 and Israel's in 5:12 are set five verses apart, with the command to justice in 5:8 between them, and the verse we are reading is the second covenant's history told to the people who have just made the first. After it, 5:14 records that those who call themselves Christians also had a covenant taken and also forgot a portion, and 5:15 turns to the People of the Scripture with an invitation: Our Messenger has come to you, making clear much of what you concealed and overlooking much. No occasion of revelation attaches to 5:13 by itself.",
            "bn": "এই অবস্থান ইচ্ছাকৃত। ৫:৭ আয়াতে মুমিনদের নিজের অঙ্গীকার আর ৫:১২ আয়াতে ইসরাঈলের অঙ্গীকার পাঁচ আয়াতের ব্যবধানে বসানো, মাঝখানে ৫:৮ আয়াতের ইনসাফের হুকুম। আর আমরা যে আয়াত পড়ছি তা দ্বিতীয় অঙ্গীকারের ইতিহাস, শোনানো হচ্ছে তাদের, যারা সবে প্রথমটা করেছে। এরপর ৫:১৪ জানায়, যারা নিজেদের খ্রিস্টান বলে তাদের কাছ থেকেও অঙ্গীকার নেওয়া হয়েছিল, তারাও একটা অংশ ভুলে গিয়েছিল; আর ৫:১৫ আহলে কিতাবের দিকে ফেরে এক আমন্ত্রণ নিয়ে: আমার রাসূল তোমাদের কাছে এসেছেন, তোমরা যা গোপন করতে তার অনেকটা পরিষ্কার করছেন, অনেকটা উপেক্ষা করছেন। ৫:১৩ আয়াতের আলাদা কোনো শানে নুযূল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rope Undone, Heart Turned Stone",
          "bn": "খুলে যাওয়া দড়ি, পাথর অন্তর"
        },
        "p": [
          {
            "en": "The verse opens fa-bima naqdihim mithaqahum, so for their breaking of their covenant. Naqd is the word for undoing something twisted or built, unravelling a rope, pulling down a structure. Mithaq comes from the root w-th-q, firmness and trust; a mithaq is a binding that was meant to hold. The image is of a rope carefully made and then picked apart strand by strand. Two consequences follow, both in Allah's own voice: la'annahum, We cursed them, which the commentators explain as expulsion from His mercy, and ja'alna qulubahum qasiyah, We made their hearts hard.",
            "bn": "আয়াত শুরু হয় ‘ফাবিমা নাকদিহিম মীসাকাহুম’, তাদের অঙ্গীকার ভাঙার কারণে। নাকদ শব্দটি পাকানো বা গড়া কিছু খুলে ফেলার শব্দ, দড়ি খুলে ফেলা, ইমারত ভেঙে ফেলা। মীসাক এসেছে ওয়াও-সা-কাফ মূল থেকে, দৃঢ়তা ও আস্থা; মীসাক এমন বাঁধন যা টিকে থাকার কথা ছিল। ছবিটা যত্নে পাকানো এক দড়ির, যা পরে একটা একটা করে সুতো খুলে ছিঁড়ে ফেলা হয়েছে। দুটো পরিণতি আসে, দুটোই আল্লাহর নিজের কণ্ঠে: লা'আন্নাহুম, আমি তাদের লানত করেছি, যাকে মুফাসসিররা ব্যাখ্যা করেন তাঁর রহমত থেকে বহিষ্কার বলে; আর জা'আলনা কুলূবাহুম কাসিয়াহ, আমি তাদের অন্তর শক্ত করে দিয়েছি।"
          },
          {
            "en": "Qasiyah comes from q-s-w, the hardness of stone, the same root 2:74 uses when it says hearts became like stones or harder. Then the verse describes what a stone heart does. Yuharrifuna al-kalima 'an mawadi'ih: they shift words from their places. The root h-r-f gives harf, an edge, and ar-Raghib explains tahrif of speech as tilting a word toward its edge so that it can be made to carry a meaning other than its own. Wa nasu hazzan mimma dhukkiru bih: they forgot a portion, a hazz, a share, of what they had been reminded of.",
            "bn": "কাসিয়াহ এসেছে কাফ-সীন-ওয়াও থেকে, পাথরের কাঠিন্য, সেই একই মূল যা ২:৭৪ ব্যবহার করে যখন বলে অন্তর পাথরের মতো বা তার চেয়েও শক্ত হয়ে গেল। তারপর আয়াত বলে পাথর-অন্তর কী করে। ইউহাররিফূনাল কালিমা আন মাওয়াদি'ইহ: তারা কথাকে তার জায়গা থেকে সরিয়ে দেয়। হা-রা-ফা মূল থেকে হারফ, কিনারা, আর রাগিব কথার তাহরীফ ব্যাখ্যা করেন এভাবে: শব্দকে তার কিনারার দিকে হেলিয়ে দেওয়া, যাতে তার নিজের অর্থ ছাড়া অন্য অর্থ তার ঘাড়ে চাপানো যায়। ওয়া নাসূ হাযযান মিম্মা যুক্কিরূ বিহ: যা মনে করিয়ে দেওয়া হয়েছিল তার একটা হাযয, একটা ভাগ, তারা ভুলে গেছে।"
          },
          {
            "en": "The verse then speaks to the Prophet ﷺ directly: wa la tazalu tattali'u 'ala kha'inatin minhum, you will not cease to come upon deceit from them, illa qalilan minhum, except a few of them. The exception is part of the text, not a later softening. Then two imperatives, fa'fu 'anhum wasfah, pardon them and overlook. 'Afw is effacement, wiping a thing out; safh, from the word for the side of the face, is turning away from it altogether, and the commentators rank it above 'afw. The verse ends on why: Allah loves the muhsinin, those who do good.",
            "bn": "এরপর আয়াত নবী ﷺ-কে সরাসরি বলে: ওয়া লা তাযালু তাত্তালি'উ আলা খা'ইনাতিম মিনহুম, তুমি সবসময় তাদের কাছ থেকে বিশ্বাসঘাতকতা পেতে থাকবে, ইল্লা কালীলাম মিনহুম, তাদের অল্প কয়েকজন ছাড়া। এই ব্যতিক্রম মূল পাঠেরই অংশ, পরে জোড়া কোনো নরম কথা নয়। তারপর দুটি হুকুম, ফা'ফু আনহুম ওয়াসফাহ, তাদের মাফ করো ও উপেক্ষা করো। আফও মানে মুছে ফেলা, কোনো কিছুর দাগ তুলে দেওয়া; সাফহ এসেছে মুখের পাশের শব্দ থেকে, তার মানে তার দিক থেকে পুরো মুখ ফিরিয়ে নেওয়া, আর মুফাসসিররা একে আফওয়ের ওপরে রাখেন। আয়াত শেষ হয় কারণে: আল্লাহ মুহসিনদের ভালোবাসেন, যারা ভালো কাজ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Chain of Consequences",
          "bn": "পরিণতির শিকল"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a chain. Because they broke the promise Allah took from them, He cursed them, which he explains as turning them away from the truth and expelling them from guidance, and made their hearts hard so that no admonition they heard could benefit them. Since their understanding was corrupted, they dealt treacherously with Allah's revelation, altering His Book from the plain meanings He sent down and attributing to Allah what He did not say. Forgetting a portion he takes to mean not acting on it and setting it aside. Each clause, in his reading, is the fruit of the one before.",
            "bn": "ইবনে কাসীর আয়াতটিকে পড়েন একটা শিকলের মতো। আল্লাহ তাদের কাছ থেকে যে ওয়াদা নিয়েছিলেন তা ভাঙার কারণে তিনি তাদের লানত করলেন, যার ব্যাখ্যায় তিনি বলেন, সত্য থেকে সরিয়ে দেওয়া ও হিদায়াত থেকে বের করে দেওয়া; আর তাদের অন্তর শক্ত করে দিলেন, যাতে শোনা কোনো নসিহত তাদের কাজে না লাগে। বোঝার ক্ষমতা নষ্ট হওয়ায় তারা আল্লাহর ওয়াহীর সাথে খেয়ানত করল, তাঁর কিতাবকে তিনি যে সোজা অর্থে নাজিল করেছিলেন তা থেকে সরিয়ে দিল, আর আল্লাহর নামে চালাল যা তিনি বলেননি। একটা অংশ ভুলে যাওয়ার মানে তাঁর মতে তার ওপর আমল না করা, তাকে সরিয়ে রাখা। তাঁর পাঠে প্রতিটি অংশ আগেরটার ফল।"
          },
          {
            "en": "On the deceit the Prophet ﷺ would keep meeting, Ibn Kathir explains it as their plots and treachery against him and his Companions, and cites Mujahid, who said the verse refers to their plot to kill the Messenger of Allah ﷺ. On pardon and overlook, Ibn Kathir calls this the ultimate victory and triumph, and quotes a saying of some of the salaf: you will never treat those who disobey Allah in regard to you with anything better than obeying Allah in regard to them. He then records Qatadah's view that the command to pardon was later abrogated by the verse of fighting in 9:29.",
            "bn": "নবী ﷺ যে বিশ্বাসঘাতকতার মুখোমুখি হতে থাকবেন, ইবনে কাসীর তার ব্যাখ্যা দেন তাঁর ও তাঁর সাহাবীদের বিরুদ্ধে তাদের চক্রান্ত ও খেয়ানত বলে, আর মুজাহিদের কথা আনেন, যিনি বলেছেন আয়াতটি রাসূলুল্লাহ ﷺ-কে হত্যার তাদের চক্রান্তের কথা বলছে। মাফ ও উপেক্ষা নিয়ে ইবনে কাসীর একে বলেন চূড়ান্ত বিজয় ও সাফল্য, আর সালাফদের কারো কারো একটি কথা উদ্ধৃত করেন: তোমার ব্যাপারে যে আল্লাহর নাফরমানি করে, তার ব্যাপারে আল্লাহর আনুগত্যের চেয়ে ভালো কোনো আচরণ তুমি তার সাথে কখনো করতে পারবে না। তারপর তিনি কাতাদার মত লিপিবদ্ধ করেন যে মাফের এই হুকুম পরে ৯:২৯ আয়াতের যুদ্ধের হুকুম দ্বারা রহিত হয়েছে।"
          },
          {
            "en": "Here the commentators differ, and the difference should be stated as one. Al-Qurtubi records both views, that the pardon was abrogated by the later verse of fighting, and that it was not. As-Sa'di reads the ending as standing: pardon those who wrong you, overlook, and Allah loves the doers of good, so pardoning is itself part of the ihsan that earns His love. On the hardened heart, as-Sa'di is direct: a heart that has gone hard is one that no reminder softens and no admonition benefits, and that is the state the verse names as the first fruit of breaking faith with Allah.",
            "bn": "এখানে মুফাসসিরদের মতভেদ আছে, আর মতভেদকে মতভেদ বলেই বলা উচিত। আল-কুরতুবী দুই মতই লিপিবদ্ধ করেন: মাফের হুকুম পরের যুদ্ধের আয়াতে রহিত হয়েছে, আর হয়নি। আস-সা'দী শেষাংশকে বহাল পড়েন: যারা তোমার ওপর জুলুম করে তাদের মাফ করো, উপেক্ষা করো, আর আল্লাহ ভালো কাজ করা মানুষদের ভালোবাসেন; তাই মাফ করা নিজেই সেই ইহসানের অংশ যা তাঁর ভালোবাসা আনে। শক্ত অন্তর নিয়ে আস-সা'দী সোজাসাপটা: যে অন্তর শক্ত হয়ে গেছে তাকে কোনো স্মরণ নরম করে না, কোনো নসিহত কাজে লাগে না, আর আল্লাহর সাথে ওয়াদা ভাঙার প্রথম ফল হিসেবে আয়াত ঠিক এই অবস্থার নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith, but a Saying",
          "bn": "হাদিস নেই, তবে একটি কথা আছে"
        },
        "p": [
          {
            "en": "The classical tafsir attaches no particular sound hadith to this verse, and none should be manufactured for it. What Ibn Kathir does attach is the saying of some of the salaf already quoted, that you will never treat someone who disobeys Allah in his dealings with you better than by obeying Allah in your dealings with him, and he adds the reason: in this way hearts may be gathered to the truth, and Allah may guide them. The saying is not a hadith and is not presented as one. It is an early reading of why the verse ends where it does.",
            "bn": "ধ্রুপদী তাফসির এই আয়াতের সাথে বিশেষ কোনো সহীহ হাদিস জোড়ে না, আর জোর করে কোনোটা বানিয়েও জোড়া উচিত নয়। ইবনে কাসীর যা জোড়েন তা সালাফদের সেই কথা, যা আগেই উদ্ধৃত হয়েছে: তোমার সাথে আচরণে যে আল্লাহর নাফরমানি করে, তার সাথে আচরণে আল্লাহর আনুগত্যের চেয়ে ভালো কিছু তুমি করতে পারো না; আর তিনি কারণটাও যোগ করেন: এভাবে অন্তরগুলো সত্যের দিকে জড়ো হতে পারে, আর আল্লাহ তাদের হিদায়াত দিতে পারেন। এই কথা হাদিস নয়, হাদিস হিসেবে পেশও করা হয়নি। আয়াত যেখানে শেষ হয় সেখানে কেন শেষ হয়, এ তার এক আদি পাঠ।"
          },
          {
            "en": "The saying repays attention because it answers the question the verse raises. If these people broke their covenant, distorted words and dealt in deceit, why should the one they deceived pardon them? The answer offered is that pardon is not a judgement about them at all. It is obedience to Allah, performed in front of them, and it is the only response to treachery that does not itself become a second treachery. The verse's last clause says the same thing from the other side: Allah loves the doers of good, and He does not withdraw that love when the good is done to someone who did not deserve it.",
            "bn": "কথাটা মন দেওয়ার মতো, কারণ আয়াত যে প্রশ্ন তোলে তার জবাব এতে আছে। এই লোকেরা যদি অঙ্গীকার ভেঙে থাকে, কথা বিকৃত করে থাকে, বিশ্বাসঘাতকতা করে থাকে, তাহলে যিনি প্রতারিত হলেন তিনি কেন তাদের মাফ করবেন? জবাব: মাফ করা আদৌ তাদের সম্পর্কে কোনো রায় নয়। এটা আল্লাহর আনুগত্য, তাদের চোখের সামনে করা, আর বিশ্বাসঘাতকতার এটাই একমাত্র জবাব যা নিজে দ্বিতীয় বিশ্বাসঘাতকতা হয়ে ওঠে না। আয়াতের শেষ অংশ একই কথা অন্য দিক থেকে বলে: আল্লাহ ভালো কাজ করা মানুষদের ভালোবাসেন, আর যে ভালো কাজটা পাওয়ার যোগ্য ছিল না তার প্রতি করা হলেও তিনি সেই ভালোবাসা তুলে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone Hearts and the Few",
          "bn": "পাথর-অন্তর আর সেই কয়েকজন"
        },
        "p": [
          {
            "en": "5:12 is the verse's other half and must be read first: it gives the terms of the covenant whose breaking 5:13 describes. 2:74 supplies the image behind qasiyah: hearts like stones or harder, when even some stones split and let water out and some fall down in fear of Allah. 57:16 turns the same warning on the believers themselves: has the time not come for their hearts to soften at the remembrance of Allah, and let them not be like those given the Scripture before, over whom a long period passed so that their hearts hardened. The hardness is a danger to anyone who lets time pass.",
            "bn": "৫:১২ এই আয়াতের অন্য অর্ধেক, আগে সেটাই পড়তে হয়: যে অঙ্গীকার ভাঙার কথা ৫:১৩ বলে, তার শর্তগুলো ওখানে। ২:৭৪ দেয় কাসিয়াহর পেছনের ছবি: অন্তর পাথরের মতো বা তার চেয়েও শক্ত, অথচ কোনো কোনো পাথর ফেটে পানি বের করে দেয়, কোনোটা আল্লাহর ভয়ে ধসে পড়ে। ৫৭:১৬ একই সতর্কবাণী মুমিনদের নিজেদের দিকে ফেরায়: সময় কি আসেনি যে আল্লাহর স্মরণে তাদের অন্তর নরম হবে, আর তারা যেন তাদের মতো না হয় যাদের আগে কিতাব দেওয়া হয়েছিল, যাদের ওপর দীর্ঘ সময় পার হলো আর অন্তর শক্ত হয়ে গেল। যে-ই সময় পার হতে দেয়, তার জন্যই এই কাঠিন্য বিপদ।"
          },
          {
            "en": "4:46 uses the same phrase, distorting words from their places, and ends with the same exception, except a few. 3:187 names another covenant taken from those given the Scripture, to make it clear to people and not conceal it, and says they threw it behind their backs. 3:113 is the verse that keeps all of this honest: they are not all the same; among the People of the Scripture is a community standing in obedience, reciting Allah's verses in the night and prostrating. And 3:134 ends exactly as 5:13 does, with those who pardon people, and Allah loves the doers of good.",
            "bn": "৪:৪৬ একই বাক্যাংশ ব্যবহার করে, কথাকে তার জায়গা থেকে সরানো, আর শেষ হয় একই ব্যতিক্রমে, অল্প কয়েকজন ছাড়া। ৩:১৮৭ যাদের কিতাব দেওয়া হয়েছিল তাদের কাছ থেকে নেওয়া আরেক অঙ্গীকারের নাম নেয়, মানুষের কাছে তা পরিষ্কার করবে, গোপন করবে না, আর বলে তারা তা পিঠের পেছনে ছুড়ে ফেলল। ৩:১১৩ সেই আয়াত যা এই সবকিছুকে সৎ রাখে: তারা সবাই সমান নয়; আহলে কিতাবের মধ্যে এমন এক দল আছে যারা আনুগত্যে দাঁড়িয়ে থাকে, রাতে আল্লাহর আয়াত পড়ে, সিজদা করে। আর ৩:১৩৪ শেষ হয় ঠিক ৫:১৩ আয়াতের মতো, যারা মানুষকে মাফ করে, আর আল্লাহ ভালো কাজ করা মানুষদের ভালোবাসেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Not a Verdict",
          "bn": "রায় নয়, আয়না"
        },
        "p": [
          {
            "en": "The verse is about a specific covenant, the one named in 5:12, and about the people who broke it in the Prophet's ﷺ own time. It is not a verdict on any community living today, and the believer who reads it as one has done to it what it condemns: shifted a word from its place. The Quran itself fences the reading with except a few in 5:13, with 3:113, and with 5:15's invitation that follows two verses later. What the verse hands the believer instead is a mirror: this is what breaking faith with Allah does to a heart, and the believers have a covenant too, stated in 5:7.",
            "bn": "আয়াতটি একটি নির্দিষ্ট অঙ্গীকার নিয়ে, যার নাম ৫:১২ আয়াতে আছে, আর তাদের নিয়ে যারা নবী ﷺ-এর নিজের সময়ে সেটা ভেঙেছিল। আজ বেঁচে থাকা কোনো সম্প্রদায়ের ওপর এটি কোনো রায় নয়, আর যে মুমিন একে রায় হিসেবে পড়ে, সে আয়াত যা নিন্দা করে ঠিক তা-ই করেছে: কথাকে তার জায়গা থেকে সরিয়েছে। কুরআন নিজেই এই পাঠের চারপাশে বেড়া দিয়েছে ৫:১৩ আয়াতের ‘অল্প কয়েকজন ছাড়া’ দিয়ে, ৩:১১৩ দিয়ে, আর দুই আয়াত পরে ৫:১৫ আয়াতের আমন্ত্রণ দিয়ে। এর বদলে আয়াত মুমিনের হাতে দেয় একটি আয়না: আল্লাহর সাথে ওয়াদা ভাঙলে অন্তরের এই দশা হয়, আর মুমিনদেরও একটি অঙ্গীকার আছে, ৫:৭ আয়াতে যা বলা।"
          },
          {
            "en": "So the questions become practical. Does admonition still move me, or has a long period passed, as 57:16 puts it, and something gone quiet? When a verse or a hadith does not suit me, do I tilt its meaning a little, which is tahrif in miniature? Which portion of what I was reminded of have I simply stopped carrying: a prayer, a duty to relatives, a debt? And when someone deals with me in bad faith, the verse's own answer is pardon and overlook, not because the deceit was small but because Allah loves those who do good, and the doer of good is what I am trying to be.",
            "bn": "তাই প্রশ্নগুলো বাস্তব হয়ে ওঠে। নসিহত কি এখনো আমাকে নাড়ায়, নাকি ৫৭:১৬ যেমন বলে, দীর্ঘ সময় পার হয়ে গেছে আর ভেতরে কিছু চুপ মেরে গেছে? কোনো আয়াত বা হাদিস যখন আমার সুবিধামতো হয় না, আমি কি তার অর্থ একটু হেলিয়ে দিই, যা ছোট মাপের তাহরীফ? যা আমাকে মনে করিয়ে দেওয়া হয়েছিল তার কোন অংশটা আমি স্রেফ বহন করা ছেড়ে দিয়েছি: কোনো নামাজ, আত্মীয়ের প্রতি কোনো দায়, কোনো ঋণ? আর কেউ যখন আমার সাথে বদ-নিয়তে চলে, আয়াতের নিজের জবাব মাফ আর উপেক্ষা; বিশ্বাসঘাতকতা ছোট ছিল বলে নয়, বরং আল্লাহ ভালো কাজ করা মানুষদের ভালোবাসেন বলে, আর আমি সেই মানুষ হতে চাইছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Let Not Our Hearts Deviate",
          "bn": "আমাদের অন্তর বাঁকা করে দেবেন না"
        },
        "p": [
          {
            "en": "The Quran gives the du'a against the hardened heart in 3:8: our Lord, let not our hearts deviate after You have guided us, and grant us from Yourself mercy; indeed, You are the Bestower. It asks for the opposite of 5:13's second clause. The Sunnah adds a second. Muslim relates from Abdullah ibn Amr (RA) that the Messenger of Allah ﷺ said that the hearts of all the children of Adam are between two of the fingers of the Most Merciful, as one heart, and He turns them wherever He wills, and then he said: O Allah, Turner of hearts, turn our hearts to Your obedience (Muslim 2654).",
            "bn": "শক্ত অন্তরের বিরুদ্ধে দোয়াটি কুরআন দিয়েছে ৩:৮ আয়াতে: হে আমাদের রব, হিদায়াত দেওয়ার পর আপনি আমাদের অন্তর বাঁকা করে দেবেন না, আর আপনার কাছ থেকে আমাদের রহমত দান করুন; নিশ্চয়ই আপনিই মহাদাতা। ৫:১৩ আয়াতের দ্বিতীয় অংশ যা বলে, এই দোয়া চায় ঠিক তার উল্টোটা। সুন্নাহ আরেকটি দোয়া যোগ করে। মুসলিমে আবদুল্লাহ ইবনে আমর (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, আদম সন্তানের সব অন্তর রহমানের দুই আঙুলের মাঝে, যেন একটিই অন্তর; তিনি যেদিকে চান সেদিকে তা ঘুরিয়ে দেন। তারপর তিনি বললেন: হে আল্লাহ, অন্তরসমূহ ঘোরানোর মালিক, আমাদের অন্তরগুলো আপনার আনুগত্যের দিকে ঘুরিয়ে দিন (মুসলিম ২৬৫৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Promise Slipped First",
          "bn": "কোন ওয়াদা প্রথম ছুটল"
        },
        "p": [
          {
            "en": "The hardening in this verse came after the breaking, not before it. Which promise to Allah did I let go of first, and what in me has gone cold since? A stone heart shifts words from their places: when did I last move the meaning of a verse a little so that it would ask less of me? What is the portion of my religion that I have quietly stopped remembering, and could I name it out loud? And whom am I refusing to pardon, when the verse asks pardon from the Prophet ﷺ for something far worse than what was done to me?",
            "bn": "এই আয়াতে শক্ত হওয়া এসেছে ভাঙার পরে, আগে নয়। আল্লাহর সাথে কোন ওয়াদা আমি প্রথম ছেড়ে দিয়েছিলাম, আর তারপর থেকে আমার ভেতরে কী ঠান্ডা হয়ে গেছে? পাথর-অন্তর কথাকে তার জায়গা থেকে সরায়: শেষ কবে আমি কোনো আয়াতের অর্থ একটু সরিয়ে নিয়েছি যাতে তা আমার কাছে কম দাবি করে? আমার দ্বীনের কোন অংশটা আমি চুপচাপ মনে রাখা ছেড়ে দিয়েছি, আর জোরে তার নাম বলতে পারব কি? আর কাকে আমি মাফ করতে অস্বীকার করছি, যখন আয়াত নবী ﷺ-এর কাছে মাফ চায় এমন কিছুর জন্য যা আমার সাথে যা হয়েছে তার চেয়ে অনেক খারাপ?"
          },
          {
            "en": "When I speak about any group of people, do I leave room for the few, as this verse does in its own sentence about deceit? And is there a covenant of my own, made in a hard moment, a promise to Allah about a habit, a debt, a relationship, that is now a rope being quietly picked apart, one strand at a time, while I tell myself it still holds?",
            "bn": "কোনো দল নিয়ে কথা বলার সময় আমি কি সেই কয়েকজনের জন্য জায়গা রাখি, যেভাবে এই আয়াত বিশ্বাসঘাতকতার কথা বলতে গিয়ে নিজের বাক্যেই রেখেছে? আর আমার নিজের কি এমন কোনো অঙ্গীকার আছে, কঠিন কোনো মুহূর্তে করা, কোনো অভ্যাস, কোনো ঋণ, কোনো সম্পর্ক নিয়ে আল্লাহর কাছে দেওয়া ওয়াদা, যা এখন একটা দড়ি হয়ে চুপচাপ খুলে যাচ্ছে, একটা একটা করে সুতো, আর আমি নিজেকে বলছি এখনো ধরে আছে?"
          }
        ]
      }
    ]
  },
  "5:15": {
    "sections": [
      {
        "h": {
          "en": "Turned to Face the Listener",
          "bn": "শ্রোতার দিকে ফিরে কথা"
        },
        "p": [
          {
            "en": "Three verses have spoken about the People of the Scripture in the third person. 5:12 recalls the covenant taken from the Children of Israel, 5:13 their breaking of it, and 5:14 the covenant taken from those who say they are Christians. Then 5:15 turns and speaks to them directly: ya ahla al-kitab, O People of the Scripture. As-Sa'di links the two passages: having told what Allah took from them and how they broke it except a few, He commands all of them to believe in Muhammad ﷺ.",
            "bn": "আগের তিনটি আয়াত আহলে কিতাবের কথা বলেছে দূর থেকে, তাদের সম্পর্কে, তাদের উদ্দেশে নয়। ৫:১২ মনে করায় বনী ইসরাঈলের কাছ থেকে নেওয়া অঙ্গীকার, ৫:১৩ সেই অঙ্গীকার ভাঙার কথা, আর ৫:১৪ যারা নিজেদের খ্রিস্টান বলে তাদের কাছ থেকে নেওয়া অঙ্গীকার। এরপর ৫:১৫ মুখ ফিরিয়ে সরাসরি তাদের ডাকে: ইয়া আহলাল কিতাব, হে কিতাবধারীগণ। দুই অংশের যোগসূত্রটা সা'দী দেখিয়ে দেন। আল্লাহ তাদের কাছ থেকে কী নিয়েছিলেন আর অল্প কজন ছাড়া তারা কীভাবে তা ভেঙেছে, সেটা জানানোর পর তিনি তাদের সবাইকে মুহাম্মাদ ﷺ-এর উপর ঈমান আনার আদেশ দিচ্ছেন।"
          },
          {
            "en": "Who is being called? At-Tabari says the address is to the body of the People of the Scripture, Jews and Christians, who lived in the time of the Messenger ﷺ. Al-Qurtubi reads al-kitab as a genus word meaning the books, so that all of them are addressed; al-Baghawi's phrase is people of the two Books. Rasuluna, Our Messenger, is Muhammad ﷺ, as at-Tabari reports from Qatada. Ibn Kathir widens the frame: Allah sent him to all the people of the earth, Arabs and non-Arabs, the unlettered and the people of scripture alike.",
            "bn": "ডাকটা কাদের প্রতি? তাবারী বলেন, রাসূল ﷺ-এর যুগে যে ইহুদি ও খ্রিস্টানরা ছিল, আহলে কিতাবের সেই গোটা দলকে এখানে সম্বোধন করা হয়েছে। কুরতুবীর মতে আল-কিতাব শব্দটি জাতিবাচক, অর্থাৎ সব কিতাব, তাই সবাই এ ডাকের আওতায়। বাগাভী একই কথা বলেন অন্যভাবে: দুই কিতাবের অনুসারীরা। রাসূলুনা, আমার রাসূল, মানে মুহাম্মাদ ﷺ; তাবারী কাতাদা থেকে এ ব্যাখ্যা বর্ণনা করেন। ইবন কাসীর পরিসরটা আরও বড় করে দেখান। আল্লাহ তাঁকে পাঠিয়েছেন পৃথিবীর সব মানুষের কাছে: আরব ও অনারব, নিরক্ষর আর কিতাবধারী, সবার কাছে।"
          },
          {
            "en": "The verse has twenty-three Arabic words and two sentences that each open with qad ja'akum, there has come to you. The first sentence is about the Messenger and what he does: he makes clear much of what they used to conceal of the Scripture, and he passes over much. The second is about what has come from Allah: a light and a clear Book. Further on, 5:19 repeats the opening call and adds a different point, the interval of messengers before him; it has its own article.",
            "bn": "আরবিতে আয়াতটি তেইশ শব্দের। এতে দুটি বাক্য, দুটিরই শুরু কাদ জা'আকুম দিয়ে, অর্থাৎ তোমাদের কাছে এসে গেছে। প্রথম বাক্য রাসূল ﷺ ও তাঁর কাজ নিয়ে। কিতাবের যা কিছু তারা গোপন রাখত, তার অনেকটা তিনি স্পষ্ট করে দেন, আর অনেক কিছু ছেড়ে দেন। দ্বিতীয় বাক্য আল্লাহর পক্ষ থেকে যা এসেছে তা নিয়ে: আলো আর স্পষ্ট কিতাব। আরেকটু পরে ৫:১৯ একই ডাক আবার দেয়, তবে নতুন কথা যোগ করে: তাঁর আগে রাসূল আগমনের বিরতি। সে আয়াতের জন্য আলাদা প্রবন্ধ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept Back From the Book",
          "bn": "কিতাবের যা চাপা ছিল"
        },
        "p": [
          {
            "en": "Kuntum tukhfuna: you used to conceal, a habit, not a single act. At-Tabari glosses it as what you used to keep back from people and would not make clear to them, of what is in your Book. Al-Muyassar puts it in one line: much of what you hid from people of what is in the Torah and the Gospel. As-Sa'di adds a detail about the audience it was kept from: they hid it from people, even from the common folk of their own faith.",
            "bn": "কুনতুম তুখফূনা: তোমরা গোপন করতে। কথাটা একবারের কাজ নয়, দীর্ঘদিনের অভ্যাস। তাবারীর ব্যাখ্যায়, তোমাদের কিতাবে যা আছে তার যে অংশ তোমরা মানুষের কাছ থেকে আড়াল করে রাখতে, তাদের কাছে খুলে বলতে না। মুয়াসসার একটি লাইনেই বলে: তাওরাত ও ইনজীলের যা কিছু তোমরা মানুষের কাছে লুকিয়েছিলে, তার অনেকটা। কার কাছ থেকে লুকানো হতো, সা'দী সেটাও জানান। তারা তা লুকাত সাধারণ মানুষের কাছ থেকে, এমনকি নিজেদের ধর্মের সাধারণ অনুসারীদের কাছ থেকেও।"
          },
          {
            "en": "What was concealed? The commentators give lists that overlap without matching. At-Tabari names one thing: the stoning of married adulterers, which the Messenger ﷺ made known. Al-Baghawi gives the description of Muhammad ﷺ and the verse of stoning, and other things besides. As-Sa'di gives the description of Muhammad ﷺ in their books, the glad tidings of him found there, and the verse of stoning. Al-Qurtubi gives belief in him, the verse of stoning, and the story of the Sabbath-breakers who were turned into apes, which, he says, they used to hide.",
            "bn": "কী লুকানো হয়েছিল? তাফসীরকারদের তালিকা একটার সঙ্গে আরেকটা মেলে, তবে হুবহু নয়। তাবারী একটি জিনিসের নাম নেন: বিবাহিত ব্যভিচারী নারী-পুরুষকে পাথর মেরে হত্যার বিধান, যা রাসূল ﷺ প্রকাশ করে দিয়েছিলেন। বাগাভী বলেন মুহাম্মাদ ﷺ-এর বর্ণনা আর রজমের আয়াত, সঙ্গে আরও কিছু। সা'দী বলেন তাদের কিতাবে মুহাম্মাদ ﷺ-এর বর্ণনা, সেখানে থাকা তাঁর সুসংবাদ, আর রজমের আয়াত। কুরতুবী বলেন তাঁর উপর ঈমান আনার কথা, রজমের আয়াত, আর শনিবারের সীমা লঙ্ঘনকারীদের বানরে পরিণত হওয়ার ঘটনা। তাঁর ভাষায়, এগুলো তারা লুকিয়ে রাখত।"
          },
          {
            "en": "Ibn Kathir reads the clause more widely. For him the Messenger ﷺ makes clear not only what was hidden but what they had altered, distorted, misinterpreted, and falsely attributed to Allah. Al-Qurtubi takes min al-kitab, of the Scripture, to mean from your books, in keeping with his reading of the word as a genus. All of them agree that it was the Messenger ﷺ himself who brought it into the open.",
            "bn": "ইবন কাসীর বাক্যটিকে আরও প্রশস্ত অর্থে পড়েন। তাঁর মতে রাসূল ﷺ শুধু লুকানো জিনিসই প্রকাশ করেননি। তারা যা বদলে দিয়েছিল, বিকৃত করেছিল, ভুল ব্যাখ্যায় ঘুরিয়েছিল, আর আল্লাহর নামে মিথ্যা জুড়ে দিয়েছিল, সেগুলোও তিনি স্পষ্ট করেছেন। কুরতুবী মিনাল কিতাব, অর্থাৎ কিতাব থেকে, কথাটির অর্থ করেন তোমাদের কিতাবগুলো থেকে। শব্দটিকে জাতিবাচক ধরার সঙ্গে এটা মিলে যায়। সবাই একমত, এসব সামনে এনেছেন রাসূল ﷺ নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling Brought Into View",
          "bn": "আড়াল থেকে বেরোনো বিধান"
        },
        "p": [
          {
            "en": "At-Tabari records, under the words it is said, that the verse came down about the Messenger ﷺ making the stoning ruling known after they had hidden it. He supports this with a saying of Ibn 'Abbas (RA), which he gives through two chains, and Ibn Kathir cites the same saying from al-Hakim's Mustadrak. It is the Companion's own statement, not words of the Prophet ﷺ, and its subject is that stoning was among the things they concealed, with this verse as the place where the Qur'an points to it.",
            "bn": "তাবারী 'বলা হয়' কথাটি দিয়ে একটি মত উল্লেখ করেন। তা হলো, তারা রজমের বিধান লুকিয়ে রাখার পর রাসূল ﷺ যখন তা প্রকাশ করে দেন, তখন এ আয়াত নাযিল হয়। এর সমর্থনে তিনি ইবন আব্বাস (রাঃ)-এর একটি উক্তি আনেন, দুটি সনদে। ইবন কাসীরও একই উক্তি উদ্ধৃত করেন হাকিমের মুসতাদরাক থেকে। এটা সাহাবীর নিজের কথা, নবী ﷺ-এর বাণী নয়। এর বিষয়বস্তু হলো, তারা যা গোপন করত তার মধ্যে রজমও ছিল, আর কুরআন এ আয়াতে সে দিকেই ইঙ্গিত করেছে।"
          },
          {
            "en": "At-Tabari also brings a report from 'Ikrimah, a Successor who names no Companion above him, about Jews who came to the Prophet ﷺ asking about stoning. Its events belong to the passage at 5:41 to 5:44, and it is left for 5:44. None of the tafsirs read for this verse attaches a sound hadith of the Prophet ﷺ to it. What they bring is a Companion's saying and a Successor's report, and the verse's occasion is best seen in its placement, right after the broken covenants.",
            "bn": "তাবারী তাবেয়ী ইকরিমার একটি বর্ণনাও আনেন। ইকরিমা তাঁর উপরে কোনো সাহাবীর নাম বলেননি। বর্ণনাটি সেই ইহুদিদের নিয়ে, যারা রজম সম্পর্কে জানতে নবী ﷺ-এর কাছে এসেছিল। এর ঘটনা ৫:৪১ থেকে ৫:৪৪ পর্যন্ত অংশের, তাই তা ৫:৪৪-এর জন্য রেখে দেওয়া হলো। এ আয়াতের জন্য পড়া কোনো তাফসীরই নবী ﷺ-এর কোনো সহীহ হাদীস এর সঙ্গে যুক্ত করেনি। তারা এনেছে একজন সাহাবীর উক্তি আর একজন তাবেয়ীর বর্ণনা। আয়াতের প্রেক্ষাপট বরং বোঝা যায় এর অবস্থান থেকে: ভাঙা অঙ্গীকারগুলোর ঠিক পরেই এর জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof From an Unlettered Man",
          "bn": "নিরক্ষর মানুষের হাতে প্রমাণ"
        },
        "p": [
          {
            "en": "As-Sa'di sees in this clause a decisive sign of prophethood. The People of the Scripture were the ones people pointed to for knowledge, and at that time no one had knowledge of these matters except what they held. Anyone eager to learn had no way to it except through them. Then the Messenger ﷺ brought this Qur'an, which made clear what they had kept hidden among themselves, and he was unlettered, neither reading nor writing.",
            "bn": "সা'দী এ বাক্যে নবুওয়াতের এক অকাট্য নিদর্শন দেখেন। জ্ঞানের প্রশ্নে মানুষ তখন আহলে কিতাবের দিকেই তাকাত। সে যুগে এসব বিষয়ের জ্ঞান তাদের কাছে যা ছিল, তার বাইরে আর কারও কাছে ছিল না। কেউ জানতে চাইলে তাদের কাছে যাওয়া ছাড়া কোনো পথ ছিল না। এমন সময় রাসূল ﷺ এই কুরআন নিয়ে এলেন, যা তাদের নিজেদের মধ্যে চেপে রাখা কথাগুলো স্পষ্ট করে দিল। অথচ তিনি ছিলেন উম্মী, পড়তেও জানতেন না, লিখতেও না।"
          },
          {
            "en": "That, as-Sa'di concludes, is among the clearest proofs that settle his message beyond doubt. Al-Qurtubi points the same way from another side: what the Messenger ﷺ chose to make clear was what serves as proof of his prophethood, evidence of his truthfulness, and testimony to his message. At-Tabari ties the disclosure to the light at the end of the verse: part of how the Messenger ﷺ lit up the truth was his making clear to the Jews much of what they used to hide from the Book.",
            "bn": "সা'দীর উপসংহার: তাঁর রিসালাত নিশ্চিতভাবে প্রমাণ করে যেসব দলিল, এটা তাদের মধ্যে সবচেয়ে স্পষ্টগুলোর একটি। কুরতুবীও অন্য দিক থেকে একই দিকে ইশারা করেন। রাসূল ﷺ যা স্পষ্ট করতে বেছে নিয়েছিলেন, তা ছিল তাঁর নবুওয়াতের প্রমাণ, তাঁর সত্যবাদিতার দলিল আর তাঁর রিসালাতের সাক্ষ্য। তাবারী এই প্রকাশ করে দেওয়াকে জুড়ে দেন আয়াতের শেষের আলোর সঙ্গে। রাসূল ﷺ যেভাবে সত্যকে আলোকিত করেছিলেন, তার একটা অংশ ছিল ইহুদিদের কাছে কিতাবের লুকানো অনেক কথা খুলে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "And Passing Over Much",
          "bn": "আর অনেক কিছু ছেড়ে দেন"
        },
        "p": [
          {
            "en": "Wa ya'fu 'an kathir: and he passes over much. The verb is the one used for pardoning, and the commentators read it in two related ways. The first is about speech. Ibn Kathir says the Messenger ﷺ stayed silent about much of what they had changed, since there was no benefit in explaining it. Al-Muyassar and as-Sa'di give the same idea in identical words: he leaves unexplained what wisdom does not call for. Al-Qurtubi says he leaves it and does not explain it.",
            "bn": "ওয়া ইয়া'ফূ আন কাসীর: আর তিনি অনেক কিছু ছেড়ে দেন। ক্রিয়াটি সেই শব্দ, যা ক্ষমার অর্থেও আসে। তাফসীরকারেরা একে দুইভাবে পড়েন, দুটো কাছাকাছি। প্রথমটি কথা বলা নিয়ে। ইবন কাসীর বলেন, তারা যা বদলেছিল তার অনেক বিষয়ে রাসূল ﷺ চুপ ছিলেন, কারণ সেগুলো খুলে বলায় কোনো ফায়দা ছিল না। মুয়াসসার আর সা'দী হুবহু একই কথায় বলেন: হিকমত যা দাবি করে না, তার ব্যাখ্যা তিনি ছেড়ে দেন। কুরতুবী বলেন, তিনি তা ছেড়ে দেন, খুলে বলেন না।"
          },
          {
            "en": "Al-Qurtubi gives the reason for the selection. The Messenger ﷺ made clear only what bore on proof of his prophethood and left what there was no need to explain. The second reading is about accountability. Al-Baghawi says he turns away from much of what you hid, does not take it up, and does not take you to task for it. At-Tabari says he leaves off holding you to account for much of what you hid of the Torah and do not act upon, until Allah commands him to hold you to it.",
            "bn": "কেন কিছু বলা হলো আর কিছু নয়, কুরতুবী তার কারণও দেন। রাসূল ﷺ শুধু সেটুকুই স্পষ্ট করেছেন, যা তাঁর নবুওয়াতের প্রমাণের সঙ্গে জড়িত। যা বলার প্রয়োজন ছিল না, তা ছেড়ে দিয়েছেন। দ্বিতীয় পাঠটি জবাবদিহি নিয়ে। বাগাভী বলেন, তোমরা যা লুকিয়েছিলে তার অনেক কিছু থেকে তিনি মুখ ফিরিয়ে নেন। সেগুলো নিয়ে কথা তোলেন না, সেজন্য তোমাদের পাকড়াও করেন না। তাবারী বলেন, তাওরাতের যে অংশ তোমরা লুকিয়েছ আর যার উপর আমল কর না, তার অনেক কিছুর জন্য তিনি তোমাদের ধরছেন না, যতক্ষণ না আল্লাহ তাঁকে সে আদেশ দেন।"
          },
          {
            "en": "The two readings do not cancel each other; one looks at what is said, the other at what is pursued. Al-Qurtubi keeps a further line, under it is said: he passes over much and does not tell you of it. He also relays, with the word dhukira, it is mentioned, and no chain, a report about a rabbi who questioned the Prophet ﷺ on this very pardon. It carries no grading, and nothing here rests on it.",
            "bn": "দুটি পাঠ একে অপরকে বাতিল করে না। একটি দেখে কী বলা হলো, অন্যটি দেখে কী নিয়ে ধরা হলো। কুরতুবী 'বলা হয়' দিয়ে আরেকটি মতও রাখেন: তিনি অনেক কিছু ছেড়ে দেন, তোমাদের তা জানান না। এ ছাড়া তিনি যুকিরা, অর্থাৎ 'উল্লেখ করা হয়' শব্দে, কোনো সনদ ছাড়া এক ইহুদি আলেমের একটি বর্ণনা আনেন, যিনি এই ছেড়ে দেওয়া নিয়েই নবী ﷺ-কে প্রশ্ন করেছিলেন। এর কোনো মান উল্লেখ নেই, আর এখানকার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Light Has Come",
          "bn": "কোন আলো এসেছে"
        },
        "p": [
          {
            "en": "Qad ja'akum mina Allahi nur: there has come to you from Allah a light. Al-Qurtubi glosses nur as diya', radiance. What the light is, the commentators answer in three ways. At-Tabari says it is Muhammad ﷺ, by whom Allah lit up the truth, made Islam manifest and effaced shirk, so that he is a light for whoever seeks light through him. Al-Baghawi also says it means Muhammad ﷺ, and then adds, under it is said, that it is Islam.",
            "bn": "কাদ জা'আকুম মিনাল্লাহি নূর: তোমাদের কাছে আল্লাহর পক্ষ থেকে আলো এসেছে। কুরতুবী নূরের অর্থ করেন দিয়া, অর্থাৎ ঔজ্জ্বল্য। এ আলো আসলে কী, তার তিনটি ভিন্ন উত্তর পাওয়া যায়। তাবারী বলেন, এ আলো মুহাম্মাদ ﷺ। তাঁর মাধ্যমে আল্লাহ সত্যকে আলোকিত করেছেন, ইসলামকে প্রকাশ্য করেছেন, শিরককে মুছে দিয়েছেন। তাই যে তাঁর কাছ থেকে আলো নিতে চায়, তার জন্য তিনি আলো। বাগাভীও বলেন, এর অর্থ মুহাম্মাদ ﷺ। তারপর 'বলা হয়' দিয়ে যোগ করেন: এর অর্থ ইসলাম।"
          },
          {
            "en": "Al-Qurtubi lists both views without choosing: it is said, Islam, and it is said, Muhammad ﷺ, and he names az-Zajjaj as his source. As-Sa'di gives a third answer: the light is the Qur'an, by which one finds light in the darkness of ignorance and the blindness of misguidance. Al-Muyassar takes light and clear Book together as one thing, the Noble Qur'an. Ibn Kathir introduces the whole clause as Allah telling of the Qur'an that He sent down on His Prophet ﷺ.",
            "bn": "কুরতুবী কোনোটা বেছে না নিয়ে দুটো মতই রাখেন: বলা হয়, ইসলাম; আবার বলা হয়, মুহাম্মাদ ﷺ। সূত্র হিসেবে তিনি যাজ্জাজের নাম নেন। সা'দী দেন তৃতীয় উত্তর: এ আলো কুরআন। মূর্খতার অন্ধকারে আর গোমরাহির অন্ধত্বে এর কাছ থেকেই আলো পাওয়া যায়। মুয়াসসার আলো আর স্পষ্ট কিতাবকে একসঙ্গে একটি জিনিস ধরে: আল-কুরআনুল কারীম। ইবন কাসীর পুরো বাক্যটিকে পরিচয় করান এভাবে: এখানে আল্লাহ জানাচ্ছেন সেই কুরআনের কথা, যা তিনি তাঁর নবী ﷺ-এর উপর নাযিল করেছেন।"
          },
          {
            "en": "So the light is the Messenger ﷺ, or Islam, or the Qur'an. Where it is the Messenger ﷺ or Islam, the light and the Book are two gifts; where it is the Qur'an, they are one. None of the commentators read here calls the other views wrong, and this article leaves the question where they leave it. At-Tabari's own words say what he means by calling the Messenger ﷺ a light: through him the truth was lit up. Another verse, 4:174, speaks of a clear light sent down; it has its own place.",
            "bn": "তাহলে আলো হলো রাসূল ﷺ, অথবা ইসলাম, অথবা কুরআন। আলো যদি রাসূল ﷺ বা ইসলাম হয়, তবে আলো আর কিতাব দুটি আলাদা দান। আর আলো যদি কুরআন হয়, তবে দুটো একই জিনিস। এখানে পড়া কোনো তাফসীরকার অন্য মতগুলোকে ভুল বলেননি, আর এ প্রবন্ধও প্রশ্নটাকে সেখানেই রাখছে, যেখানে তাঁরা রেখেছেন। রাসূল ﷺ-কে আলো বলে তাবারী কী বোঝান, তা তাঁর নিজের কথাতেই আছে: তাঁর মাধ্যমে সত্য আলোকিত হয়েছে। ৪:১৭৪ আয়াতেও নাযিল করা এক স্পষ্ট আলোর কথা আছে। সে আলোচনার জায়গা সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear, and Making Clear",
          "bn": "নিজে স্পষ্ট, অন্যকেও স্পষ্ট করে"
        },
        "p": [
          {
            "en": "Wa kitabun mubin: and a clear Book. Al-Baghawi notes that mubin can carry two senses. It can mean bayyin, clear in itself, or, as it is said, making clear, and he identifies the Book as the Qur'an. At-Tabari's gloss dwells on what it makes clear: a Book containing the clarification of what they had differed over among themselves, namely the oneness of Allah, what He made lawful and unlawful, and the laws of His religion.",
            "bn": "ওয়া কিতাবুম মুবীন: আর স্পষ্ট কিতাব। বাগাভী জানান, মুবীন শব্দে দুটি অর্থ থাকতে পারে। এর মানে হতে পারে বাইয়িন, অর্থাৎ নিজে স্পষ্ট। আবার 'বলা হয়', এর মানে যা অন্যকে স্পষ্ট করে দেয়। আর এ কিতাব হলো কুরআন। তাবারীর ব্যাখ্যার জোর এ কিতাব কী স্পষ্ট করে, তার উপর। এ এমন কিতাব, যাতে আছে তাদের নিজেদের মধ্যকার মতভেদের মীমাংসা: আল্লাহর তাওহীদ, তাঁর হালাল ও হারাম, আর তাঁর দ্বীনের বিধিবিধান।"
          },
          {
            "en": "At-Tabari continues: it is the Qur'an that Allah sent down on our Prophet Muhammad ﷺ, making clear to people everything they need in the matter of their religion until they know its truth from its falsehood. Al-Qurtubi gives the same reason in fewer words: it is the Qur'an, for it makes the rulings clear. As-Sa'di widens the scope again. The Book makes clear everything creation needs in its religion and its worldly life.",
            "bn": "তাবারী আরও বলেন, এ সেই কুরআন, যা আল্লাহ আমাদের নবী মুহাম্মাদ ﷺ-এর উপর নাযিল করেছেন। দ্বীনের ব্যাপারে মানুষের যা কিছু দরকার, এ কিতাব সব স্পষ্ট করে দেয়, যাতে তারা হক আর বাতিল আলাদা করে চিনতে পারে। কুরতুবী একই কারণ বলেন অল্প কথায়: এ কুরআন, কারণ এটি বিধানগুলো স্পষ্ট করে। সা'দী পরিসর আবার বড় করেন। তাঁর মতে এ কিতাব সৃষ্টির দ্বীন ও দুনিয়ার যাবতীয় প্রয়োজনের কথা স্পষ্ট করে দেয়।"
          },
          {
            "en": "As-Sa'di then names what that includes: knowledge of Allah, His names, His attributes and His acts, and knowledge of His rulings, both those of the law and those of recompense. The very next verse, 5:16, carries the thought on, saying that by it Allah guides those who follow His pleasure to the ways of peace and brings them out of the darknesses into the light. Ibn Kathir reads the two verses together. This article only points to it.",
            "bn": "এর ভেতরে কী কী পড়ে, সা'দী তা গুনে বলেন: আল্লাহকে জানা, তাঁর নাম, তাঁর গুণাবলি ও তাঁর কাজ জানা, আর তাঁর বিধান জানা, শরীয়তের বিধানও, প্রতিদানের বিধানও। ঠিক পরের আয়াত, ৫:১৬, কথাটা আরও এগিয়ে নেয়। সেখানে বলা হয়েছে, যারা আল্লাহর সন্তুষ্টির অনুসারী, এর দ্বারা তিনি তাদের শান্তির পথে চালান, আর অন্ধকার থেকে আলোর দিকে বের করে আনেন। ইবন কাসীর দুটি আয়াত একসঙ্গে পড়েন। এখানে কেবল সেদিকে ইশারা করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation, Then a Mirror",
          "bn": "আগে দাওয়াত, তারপর আয়না"
        },
        "p": [
          {
            "en": "The verse calls the People of the Scripture as an invitation: something has come to you, and it is light. The concealment it describes is a charge the commentators make about those of the Messenger's ﷺ own time; at-Tabari names the Jews and Christians who lived then, and as-Sa'di speaks of the learned who held the knowledge at that time. It is not a verdict on Jews or Christians living today, and it licenses no hostility, polemic or political use against any person or community.",
            "bn": "আয়াতটি আহলে কিতাবকে ডাকে দাওয়াত হিসেবে: তোমাদের কাছে কিছু এসেছে, আর তা আলো। এতে যে গোপন করার কথা আছে, তাফসীরকারেরা তা বলেছেন রাসূল ﷺ-এর নিজের যুগের মানুষদের সম্পর্কে। তাবারী নাম নেন সে সময়ের ইহুদি ও খ্রিস্টানদের, আর সা'দী বলেন সে যুগে জ্ঞানের অধিকারী আলেমদের কথা। আজকের কোনো ইহুদি বা খ্রিস্টানের ব্যাপারে এ আয়াত কোনো রায় নয়। কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে শত্রুতা, বিতর্কের খোঁচা কিংবা রাজনৈতিক ব্যবহারের অনুমতিও এটি দেয় না।"
          },
          {
            "en": "The verse also holds up a mirror to those who now carry the clear Book. Concealment is not a fault that belongs only to others. Knowledge can be kept back because it is inconvenient, softened because it goes against one's own side, or simply left on the shelf, read and never acted on. A Book described as light does nothing for the one who keeps it closed. How much of what has reached us have we actually let in? And the manner the commentators describe is a model too: bring out what establishes the truth, and pass over what serves no purpose.",
            "bn": "আয়াতটি আজ যারা এই স্পষ্ট কিতাব বহন করছে, তাদের সামনেও একটা আয়না তুলে ধরে। গোপন করা শুধু অন্যদের দোষ নয়। জ্ঞান চেপে রাখা যায় অসুবিধাজনক বলে। নিজের দলের বিপক্ষে যায় বলে তাকে নরম করে বলা যায়। কিংবা তাকে তাকেই তুলে রাখা যায়: পড়া হলো, আমল হলো না। যে কিতাবকে আলো বলা হয়েছে, বন্ধ করে রাখলে তা কারও কাজে আসে না। যা আমাদের কাছে পৌঁছেছে, তার কতটুকু আমরা আসলে ভেতরে আসতে দিয়েছি? তাফসীরকারেরা রাসূল ﷺ-এর যে ধরন বর্ণনা করেছেন, সেটাও এক আদর্শ: যা সত্য প্রতিষ্ঠা করে তা সামনে আনুন, আর যাতে কোনো ফায়দা নেই তা ছেড়ে দিন।"
          }
        ]
      }
    ]
  },
  "5:17": {
    "sections": [
      {
        "h": {
          "en": "After the Broken Covenants",
          "bn": "ভাঙা অঙ্গীকারের পরে"
        },
        "p": [
          {
            "en": "The verse stands in a sequence. 5:12 recalls the covenant taken from the Children of Israel, 5:13 its breaking, and 5:14 the covenant of those who said, we are Christians, who forgot a portion of what they were reminded of. As-Sa'di reads 5:17 from there: having told of the covenant taken from both peoples of the Book, and that they broke it, Allah now mentions their grievous sayings, beginning with the Christians' saying about the Messiah.",
            "bn": "আয়াতটি একটি ধারাবাহিকতার ভেতরে দাঁড়িয়ে। ৫:১২ বানী ইসরাঈলের কাছ থেকে নেওয়া অঙ্গীকারের কথা মনে করায়, ৫:১৩ বলে তা ভাঙার কথা, আর ৫:১৪ বলে তাদের অঙ্গীকারের কথা যারা বলেছিল, আমরা নাসারা, অথচ যা স্মরণ করানো হয়েছিল তার একটি অংশ তারা ভুলে গিয়েছিল। সা'দী ৫:১৭ পড়েন সেখান থেকেই। দুই আহলে কিতাবের কাছ থেকে নেওয়া অঙ্গীকার আর তা ভেঙে ফেলার কথা বলার পর আল্লাহ এখন তাদের গুরুতর কথাগুলো উল্লেখ করছেন, শুরু করছেন মাসীহ সম্পর্কে নাসারাদের কথা দিয়ে।"
          },
          {
            "en": "Between the covenants and this verse come 5:15 and 5:16: a messenger has come with a light and a clear Book, by which Allah guides whoever follows His pleasure to subul as-salam, the ways of peace. At-Tabari uses that very phrase in his opening. He calls 5:17 a censure from Allah of the Christians who strayed from the ways of peace, and an argument He gives His Prophet ﷺ against their claim that He has a son. 5:18 then answers a second claim, that both peoples are the children of Allah and His beloved.",
            "bn": "অঙ্গীকারগুলোর পর আর এই আয়াতের আগে আছে ৫:১৫ ও ৫:১৬। একজন রসূল এসেছেন এক নূর আর স্পষ্ট কিতাব নিয়ে, যা দিয়ে আল্লাহ তাঁর সন্তুষ্টির অনুসারীদের সুবুলুস সালাম, শান্তির পথগুলোতে পরিচালিত করেন। তাবারী তাঁর আলোচনার শুরুতেই এই শব্দটি ব্যবহার করেন। তাঁর ভাষায় ৫:১৭ হলো শান্তির পথ থেকে বিচ্যুত নাসারাদের প্রতি আল্লাহর নিন্দা, আর আল্লাহর সন্তান আছে বলে তাদের দাবির বিরুদ্ধে তাঁর নবী ﷺ-এর হাতে দেওয়া এক যুক্তি। এরপর ৫:১৮ জবাব দেয় দ্বিতীয় এক দাবির, যে দুই সম্প্রদায়ই নাকি আল্লাহর সন্তান ও তাঁর প্রিয়পাত্র।"
          },
          {
            "en": "The surah returns to the same opening at 5:72 and answers it there with the Messiah's own words, my Lord and your Lord; 5:73 takes up the saying that Allah is the third of three. Those verses are only pointed to here. What belongs to 5:17 is the form of its answer: no quotation from the Messiah, but a question about power, then who owns the heavens and the earth, then that He creates what He wills.",
            "bn": "সূরাটি ৫:৭২ আয়াতে আবার একই সূচনায় ফিরে আসে এবং সেখানে জবাব দেয় মাসীহের নিজের কথা দিয়ে: আমার রব ও তোমাদের রব। ৫:৭৩ আয়াত আলোচনা করে আল্লাহকে তিনজনের তৃতীয়জন বলার কথা। ওই আয়াতগুলোর দিকে এখানে শুধু ইঙ্গিত করা হলো। ৫:১৭-এর নিজস্ব বিষয় তার জবাবের ধরন: মাসীহের কোনো উক্তি নয়, বরং ক্ষমতা নিয়ে একটি প্রশ্ন, তারপর আসমান ও জমিনের মালিক কে, তারপর তিনি যা ইচ্ছা সৃষ্টি করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying Held as Creed",
          "bn": "বিশ্বাস হিসেবে ধরা উক্তি"
        },
        "p": [
          {
            "en": "Laqad kafara alladhina qalu inna Allaha huwa al-Masihu ibnu Maryam: they have certainly disbelieved who say that Allah is the Messiah, son of Maryam. At-Tabari reads laqad as carrying an oath: I swear, they have disbelieved. Their kufr, he says, was a covering of the truth: refusing to deny that Allah has a son, and claiming that the Messiah is Allah, a fabrication and a lie against Him.",
            "bn": "লাকাদ কাফারাল্লাযীনা কালূ ইন্নাল্লাহা হুওয়াল মাসীহুবনু মারইয়াম: তারা অবশ্যই কুফরী করেছে যারা বলে, আল্লাহই মাসীহ ইবনে মারইয়াম। তাবারী লাকাদ শব্দে একটি শপথের অর্থ পড়েন: আমি শপথ করে বলছি, তারা কুফরী করেছে। তিনি বলেন, তাদের কুফর হলো সত্যকে ঢেকে রাখা: আল্লাহর সন্তান থাকার কথা অস্বীকার না করা, আর মাসীহকেই আল্লাহ বলে দাবি করা, যা আল্লাহর বিরুদ্ধে এক মনগড়া কথা ও মিথ্যা।"
          },
          {
            "en": "Al-Qurtubi points back to the end of an-Nisa for the substance, and adds a precise limit. The disbelief named here lies in saying that Allah is the Messiah as one's religion. Had they said the same words as a report, rejecting them, they would not have disbelieved. The distinction matters for every reader: to recite a claim in order to answer it, as the Qur'an does here, is not to make it.",
            "bn": "মূল আলোচনার জন্য কুরতুবী সূরা নিসার শেষাংশের দিকে ইঙ্গিত করেন, তারপর একটি সূক্ষ্ম সীমা টেনে দেন। এখানে যে কুফরের কথা বলা হয়েছে, তা হলো আল্লাহই মাসীহ, এ কথা নিজের দ্বীন হিসেবে বিশ্বাস করে বলা। একই কথা যদি তারা অন্যের উক্তি হিসেবে উল্লেখ করত, আর তা প্রত্যাখ্যান করত, তবে তারা কুফরী করত না। প্রত্যেক পাঠকের জন্য এই পার্থক্য জরুরি: জবাব দেওয়ার জন্য কোনো দাবি উল্লেখ করা, যেমন কুরআন এখানে করছে, সেই দাবি করা নয়।"
          },
          {
            "en": "Whose saying was it? Al-Baghawi identifies those meant as one particular group among the Christians, who said that the Messiah is Allah. Ma'arif al-Qur'an likewise says the verse refutes only one saying, the belief of one group among them, and then observes that the argument used reaches further. It answers every claim that sets anyone beside Allah, whether as a son or as one of three. The verse names a single sentence, but its reasoning is general.",
            "bn": "কথাটি কাদের ছিল? বাগাভী বলেন, এখানে উদ্দেশ্য নাসারাদের মধ্যকার একটি নির্দিষ্ট দল, যারা বলত মাসীহই আল্লাহ। মাআরিফুল কুরআনও বলে, আয়াতটি কেবল একটি উক্তি খণ্ডন করছে, যা তাদের একটি দলের বিশ্বাস। তারপর লক্ষ করে যে, খণ্ডনে ব্যবহৃত যুক্তিটি এর চেয়ে অনেক দূর পর্যন্ত পৌঁছায়। আল্লাহর পাশে যে-কাউকে দাঁড় করানোর প্রতিটি দাবির জবাব এতে আছে, তা সন্তান হিসেবে হোক বা তিনজনের একজন হিসেবে। আয়াতটি একটি বাক্যের নাম নেয়, কিন্তু তার যুক্তি সর্বব্যাপী।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Holds Anything Against Him",
          "bn": "তাঁর বিপরীতে কার কী ক্ষমতা"
        },
        "p": [
          {
            "en": "Qul fa-man yamliku mina Allahi shay'an: say, then who has any power at all against Allah? At-Tabari spells out the address: say, O Muhammad, to the Christians who fabricated against Me. Yamliku normally means to own, but at-Tabari and al-Qurtubi both explain it through an Arab idiom, malaktu 'ala fulanin amrahu, I came to control so-and-so's affair; at-Tabari glosses it as a state in which the other can carry out nothing except through you.",
            "bn": "কুল ফামাই ইয়ামলিকু মিনাল্লাহি শাইআ: বলো, তাহলে আল্লাহর বিপরীতে কার এতটুকু ক্ষমতা আছে? তাবারী সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ, যে নাসারারা আমার বিরুদ্ধে মিথ্যা রটিয়েছে, তাদের বলো। ইয়ামলিকু শব্দের সাধারণ অর্থ মালিক হওয়া, কিন্তু তাবারী ও কুরতুবী দুজনেই একে ব্যাখ্যা করেন আরবদের একটি বাগধারা দিয়ে: মালাকতু আলা ফুলানিন আমরাহু, অমুকের ব্যাপার আমার নিয়ন্ত্রণে এসেছে। তাবারীর ব্যাখ্যায়, এমন অবস্থা যেখানে অন্যজন তোমাকে ছাড়া কোনো কাজই সম্পন্ন করতে পারে না।"
          },
          {
            "en": "So the question is not who owns property beside Allah. Al-Qurtubi says yamliku here means yaqdiru, to be able: who is able to prevent any of that? At-Tabari: who can repel anything of Allah's command, and turn it back once He has decreed it? Al-Baghawi gives nearly the same words. Ibn Kathir asks: if He willed it, who could stop Him, or turn Him away from it?",
            "bn": "অতএব প্রশ্নটি এ নয় যে আল্লাহর পাশাপাশি সম্পদের মালিক কে। কুরতুবী বলেন, এখানে ইয়ামলিকু মানে ইয়াকদিরু, সক্ষম হওয়া: এর কোনো কিছু ঠেকাতে কে সক্ষম? তাবারীর ভাষায়: আল্লাহর আদেশের কোনো কিছু কে প্রতিহত করতে পারে, আর তিনি ফয়সালা করে ফেলার পর তা ফিরিয়ে দিতে পারে? বাগাভীও প্রায় একই শব্দ ব্যবহার করেন। ইবন কাসীর প্রশ্ন করেন: তিনি যদি তা চাইতেন, কে তাঁকে থামাত, কিংবা কে তাঁকে তা থেকে ফেরাতে পারত?"
          },
          {
            "en": "Shay'an, anything at all: not a great power, not even the smallest share. The rest of the clause names the case: in arada an yuhlika al-Masiha ibna Maryama wa ummahu wa man fi al-ardi jami'an, if He intended to destroy the Messiah, son of Maryam, and his mother, and everyone on earth. Ibn Kathir introduces it as Allah telling of His power over all things, all of them under His subjugation and authority.",
            "bn": "শাইআন, কোনো কিছু: বড় কোনো ক্ষমতা তো নয়ই, সামান্যতম অংশও নয়। বাক্যের বাকি অংশ ঘটনাটা স্পষ্ট করে: ইন আরাদা আই ইউহলিকাল মাসীহাবনা মারইয়ামা ওয়া উম্মাহু ওয়া মান ফিল আরদি জামীআ, যদি তিনি মাসীহ ইবনে মারইয়াম, তাঁর মা আর পৃথিবীর সবাইকে ধ্বংস করতে চান। ইবন কাসীর এর ভূমিকায় বলেন, আল্লাহ এখানে সব কিছুর ওপর তাঁর ক্ষমতার কথা জানাচ্ছেন, আর সব কিছু তাঁর প্রবল কর্তৃত্ব ও শাসনের অধীন।"
          }
        ]
      },
      {
        "h": {
          "en": "His Mother, Already Taken",
          "bn": "তাঁর মা, যিনি আগেই চলে গেছেন"
        },
        "p": [
          {
            "en": "At-Tabari turns the condition into an argument. Say to them: if the Messiah were as you claim, Allah, he would have been able to turn back Allah's command when it came to destroy him and his mother. Then he adds the fact that settles it. Allah has already caused his mother to die, and he could not repel His command concerning her when it came down. In that, at-Tabari says, is a lesson for you if you will take it, and a proof against you if you reason.",
            "bn": "তাবারী শর্তবাক্যটিকে একটি যুক্তিতে রূপ দেন। তাদের বলো: মাসীহ যদি তোমাদের দাবি অনুযায়ী আল্লাহ হতেন, তবে তাঁকে আর তাঁর মাকে ধ্বংস করার আল্লাহর আদেশ যখন আসত, তিনি তা ফিরিয়ে দিতে পারতেন। তারপর তিনি সেই বাস্তবতা যোগ করেন যা বিষয়টির নিষ্পত্তি করে দেয়। আল্লাহ তো তাঁর মাকে আগেই মৃত্যু দিয়েছেন, আর সেই আদেশ যখন নেমে এসেছিল, তিনি তা প্রতিহত করতে পারেননি। তাবারী বলেন, তোমরা যদি শিক্ষা নাও তবে এতে তোমাদের জন্য শিক্ষা আছে, আর যদি বুদ্ধি খাটাও তবে এতে তোমাদের বিরুদ্ধে প্রমাণ আছে।"
          },
          {
            "en": "From this he concludes that the Messiah was a human being like the rest of the children of Adam, and that Allah is the One whose command is not turned back, the Ever-Living who gives life and death and does not die. Al-Qurtubi argues the same way: had the Messiah been a god he could have repelled what befell him or another, yet his mother died and he could not keep death from her. Al-Muyassar adds that both were servants of Allah, unable to keep destruction from themselves.",
            "bn": "এ থেকে তিনি সিদ্ধান্তে পৌঁছান যে মাসীহ ছিলেন আদম সন্তানদের মতোই একজন মানুষ, আর আল্লাহ সেই সত্তা যাঁর আদেশ ফেরানো যায় না, যিনি চিরঞ্জীব, জীবন দেন ও মৃত্যু দেন, আর নিজে কখনো মরেন না। কুরতুবীও একই পথে যুক্তি দেন: মাসীহ উপাস্য হলে নিজের বা অন্যের ওপর যা আসে তা ঠেকাতে পারতেন, অথচ তাঁর মা মারা গেছেন আর তিনি তাঁর থেকে মৃত্যু ঠেকাতে পারেননি। মুয়াসসার যোগ করে, তাঁরা দুজনেই ছিলেন আল্লাহর বান্দা, নিজেদের থেকে ধ্বংস ঠেকানোর ক্ষমতা তাঁদের ছিল না।"
          },
          {
            "en": "Ma'arif al-Qur'an notices a difficulty: the verse speaks of the mother's destruction as a supposition, though Maryam had died before the revelation. It offers two explanations. The supposition was really about the Messiah, and his mother was named with him as part of one subject. Or the sense is: as death has taken Maryam, Allah can bring it on the Messiah and all creation too. For at-Tabari, al-Qurtubi and al-Muyassar alike, that death, already past, gives the condition its force.",
            "bn": "মাআরিফুল কুরআন একটি জটিলতার দিকে নজর দেয়: আয়াতটি মায়ের ধ্বংসের কথা বলছে অনুমান হিসেবে, অথচ অবতরণের আগেই মারইয়াম ইন্তিকাল করেছিলেন। এর দুটি ব্যাখ্যা দেওয়া হয়। এক, অনুমানটি মূলত মাসীহকে নিয়ে, আর তাঁর মায়ের উল্লেখ এসেছে একই বিষয়ের অংশ হিসেবে। দুই, অর্থটা এরকম: মৃত্যু যেভাবে মারইয়ামকে নিয়ে গেছে, সেভাবে মাসীহ ও সমস্ত সৃষ্টির ওপরও আল্লাহ তা আনতে পারেন। তাবারী, কুরতুবী ও মুয়াসসার তিনজনের কাছেই আগে ঘটে যাওয়া সেই মৃত্যুই শর্তবাক্যটিকে তার জোর দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Name the Mother",
          "bn": "মায়ের নাম কেন এল"
        },
        "p": [
          {
            "en": "Why name the mother at all? Ma'arif al-Qur'an gives two considerations. The first is the Messiah's humility before Allah: he could never think of saving himself against Allah's will, nor his mother, whose care a good son holds dearer than his own life. The second is that naming her also answers a view that counted Maryam herself among three gods.",
            "bn": "মায়ের নাম আদৌ কেন আনা হলো? মাআরিফুল কুরআন দুটি বিবেচনার কথা বলে। প্রথমটি আল্লাহর সামনে মাসীহের বিনয়। আল্লাহর ইচ্ছার বিপরীতে নিজেকে বাঁচানোর কথা তিনি কখনো ভাবতেও পারতেন না, নিজের মাকেও নয়, অথচ একজন ভালো সন্তানের কাছে মায়ের সেবাযত্ন নিজের জীবনের চেয়েও প্রিয়। দ্বিতীয়টি হলো, তাঁর নাম উল্লেখ করায় সেই মতেরও জবাব হয়ে যায়, যা মারইয়ামকেও তিনজন উপাস্যের একজন গণ্য করত।"
          },
          {
            "en": "Then the circle widens to wa man fi al-ardi jami'an, and everyone on earth. At-Tabari explains the destruction as removing the Messiah from the earth, removing his mother Maryam, and removing every creature on earth together. Placing the Messiah inside that list is itself the answer. He is counted with his mother and with all the people of the earth, among those whose existence Allah can end, and not with Him who ends it.",
            "bn": "তারপর বৃত্তটা বড় হয়: ওয়া মান ফিল আরদি জামীআ, আর পৃথিবীর সবাইকে। তাবারী ধ্বংসের ব্যাখ্যা দেন এভাবে: পৃথিবী থেকে মাসীহকে বিলুপ্ত করা, তাঁর মা মারইয়ামকে বিলুপ্ত করা, আর পৃথিবীর সব সৃষ্টিকে একসঙ্গে বিলুপ্ত করা। মাসীহকে এই তালিকার ভেতরে রাখাটাই জবাব। তাঁকে গণনা করা হয়েছে তাঁর মায়ের সঙ্গে, পৃথিবীর সব মানুষের সঙ্গে, তাদের মধ্যে যাদের অস্তিত্ব আল্লাহ শেষ করে দিতে পারেন। যিনি শেষ করেন, তাঁর সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Owned, Bounded, and Called God",
          "bn": "মালিকানাধীন, সীমিত, তবু উপাস্য?"
        },
        "p": [
          {
            "en": "As-Sa'di calls what follows clear proofs of reason. If those named have nothing to shield them should Allah will to destroy them, the divinity of one who cannot shield himself from destruction is void. Then wa lillahi mulku as-samawati wa al-ardi wa ma baynahuma: to Allah alone belongs the dominion. He disposes of all within it by His rulings in creation, in law and in recompense, and they are owned and managed.",
            "bn": "এরপর যা আসে, সা'দী তাকে বলেন বুদ্ধির স্পষ্ট প্রমাণ। আল্লাহ উল্লিখিত ব্যক্তিদের ধ্বংস করতে চাইলে যদি তাঁদের কাছে ঠেকানোর কোনো ঢাল না থাকে, তবে যে নিজেকে ধ্বংস থেকে বাঁচাতে পারে না, তার উপাস্য হওয়ার দাবি বাতিল। তারপর আসে ওয়া লিল্লাহি মুলকুস সামাওয়াতি ওয়াল আরদি ওয়া মা বাইনাহুমা: সার্বভৌমত্ব একমাত্র আল্লাহর। সৃষ্টিগত, শরীয়তগত ও প্রতিদানগত বিধান দিয়ে তিনি এর সব কিছু পরিচালনা করেন, আর সবাই তাঁর মালিকানাধীন ও তাঁর পরিচালনার অধীন।"
          },
          {
            "en": "So as-Sa'di asks: is it fitting that the owned servant, poor in need, should be a god worshipped, free of need in every respect? That, he says, is among the greatest impossibilities. At-Tabari asks it in Allah's voice: how can someone be a god who cannot repel the harm another intends for him? Ibn Kathir adds that all that exists is His property and creation, and that He is not asked about what He does, because of His power and authority, justice and greatness.",
            "bn": "তাই সা'দী প্রশ্ন করেন: যে মালিকানাধীন বান্দা, যে নিজেই মুখাপেক্ষী, সে কি সব দিক থেকে অমুখাপেক্ষী এক উপাস্য হতে পারে? তাঁর মতে এটি সবচেয়ে বড় অসম্ভবগুলোর একটি। তাবারী প্রশ্নটি রাখেন আল্লাহর জবানিতে: অন্য কেউ যার অনিষ্ট চায়, তা ঠেকাতে যে অক্ষম, সে কীভাবে উপাস্য হতে পারে? ইবন কাসীর যোগ করেন, যা কিছু অস্তিত্বে আছে সবই তাঁর মালিকানা ও সৃষ্টি, আর তিনি যা করেন সে বিষয়ে তাঁকে প্রশ্ন করা হয় না, তাঁর ক্ষমতা ও কর্তৃত্ব, ন্যায় ও মহত্ত্বের কারণে।"
          },
          {
            "en": "Wa ma baynahuma, and what is between them, uses a dual pronoun after the plural heavens. At-Tabari and al-Qurtubi both explain that the two kinds are meant, the heavens and the earth, and both cite a line of the poet ar-Ra'i for the same usage. Al-Qurtubi then draws a point from it: the Messiah and his mother are between them, created, limited, enclosed, and whatever a limit and an end surround is not fit for divinity.",
            "bn": "ওয়া মা বাইনাহুমা, আর এদের দুয়ের মাঝে যা আছে: বহুবচন আসমানের পরে এখানে দ্বিবচনের সর্বনাম এসেছে। তাবারী ও কুরতুবী দুজনেই ব্যাখ্যা দেন, উদ্দেশ্য দুটি শ্রেণি, আসমান ও জমিন, আর এমন ব্যবহারের প্রমাণ হিসেবে দুজনেই কবি রাঈর একটি পঙক্তি উদ্ধৃত করেন। কুরতুবী এ থেকে একটি কথা বের করেন: মাসীহ ও তাঁর মা এদের দুয়ের মাঝেই আছেন, সৃষ্ট, সীমিত, পরিবেষ্টিত। আর যাকে সীমা ও শেষ ঘিরে রাখে, সে উপাস্য হওয়ার যোগ্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Birth That Proves Power",
          "bn": "যে জন্ম ক্ষমতার প্রমাণ"
        },
        "p": [
          {
            "en": "Yakhluqu ma yasha': He creates what He wills. As-Sa'di names the doubt this answers. The ground of their claim was that the Messiah was born without a father. Yet Hawwa was created without a mother, and Adam, with greater reason, without father or mother. Why then did they not claim divinity for those two as they claimed it for the Messiah? That, he says, shows the claim follows desire, without proof and without even a real doubt to stand on.",
            "bn": "ইয়াখলুকু মা ইয়াশা: তিনি যা ইচ্ছা সৃষ্টি করেন। এটি কোন সংশয়ের জবাব, সা'দী তা স্পষ্ট করেন। তাদের দাবির ভিত্তি ছিল, মাসীহ জন্মেছেন বাবা ছাড়া। অথচ হাওয়াকে সৃষ্টি করা হয়েছে মা ছাড়া, আর আদম, যিনি এ বিষয়ে আরও অগ্রগণ্য, সৃষ্টি হয়েছেন বাবা-মা দুজন ছাড়াই। তাহলে মাসীহের ক্ষেত্রে যেমন উপাস্য হওয়ার দাবি করা হলো, এ দুজনের ক্ষেত্রে কেন করা হলো না? তিনি বলেন, এ থেকেই বোঝা যায় দাবিটি প্রবৃত্তির অনুসরণ, এর পেছনে কোনো প্রমাণ নেই, দাঁড়ানোর মতো কোনো সংশয়ও নেই।"
          },
          {
            "en": "He then sets out four ways of creation under one will: from a father and a mother, like the rest of Adam's children; from a father without a mother, like Hawwa; from a mother without a father, like 'Isa; and from neither, like Adam. Al-Qurtubi says the same in a single line: 'Isa from a mother without a father, a sign for His servants. Ma'arif al-Qur'an points to 3:59, where the case of 'Isa before Allah is likened to that of Adam.",
            "bn": "তারপর তিনি সৃষ্টির চারটি ধরন তুলে ধরেন, সবই একই ইচ্ছার অধীন: বাবা ও মা থেকে, অন্য আদম সন্তানদের মতো; মা ছাড়া শুধু বাবা থেকে, হাওয়ার মতো; বাবা ছাড়া শুধু মা থেকে, ঈসা (আঃ)-এর মতো; আর দুজনের কাউকে ছাড়াই, আদম (আঃ)-এর মতো। কুরতুবী একই কথা বলেন এক লাইনে: বাবা ছাড়া মা থেকে ঈসা, তাঁর বান্দাদের জন্য এক নিদর্শন। মাআরিফুল কুরআন ৩:৫৯ আয়াতের দিকে ইঙ্গিত করে, যেখানে আল্লাহর কাছে ঈসার দৃষ্টান্তকে আদমের দৃষ্টান্তের সঙ্গে তুলনা করা হয়েছে।"
          },
          {
            "en": "At-Tabari explains yakhluqu as bringing a thing out of non-existence into existence, which none but Allah can do. He gives the closing argument in Allah's voice: this belongs to no one besides Me, so how do you claim the Messiah is a god, when he cannot repel harm from himself or his mother, nor bring them benefit, except by My permission? Then wa Allahu 'ala kulli shay'in qadir: Allah, he says, is able over everything, and nothing He wants can defeat Him.",
            "bn": "তাবারী ইয়াখলুকু শব্দের ব্যাখ্যা দেন: কোনো কিছুকে অনস্তিত্ব থেকে অস্তিত্বে নিয়ে আসা, যা আল্লাহ ছাড়া আর কেউ পারে না। সমাপনী যুক্তিটা তিনি দেন আল্লাহর জবানিতে: এ ক্ষমতা আমি ছাড়া আর কারও নেই। তাহলে কীভাবে তোমরা দাবি করো যে মাসীহ উপাস্য, অথচ আমার অনুমতি ছাড়া তিনি নিজের বা মায়ের থেকে ক্ষতি ঠেকাতে পারেন না, তাঁদের কোনো উপকারও আনতে পারেন না? তারপর ওয়াল্লাহু আলা কুল্লি শাইইন কাদীর। তাবারী বলেন, আল্লাহ সব কিছুর ওপর সক্ষম, তিনি যা চান কোনো কিছুই তাঁকে অক্ষম করতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Without Overpraise",
          "bn": "সম্মান, অতিরিক্ত প্রশংসা নয়"
        },
        "p": [
          {
            "en": "None of the commentaries consulted attaches a hadith or an occasion of revelation to this verse. A general narration, not tied to the verse, turns its warning inward. Sahih al-Bukhari (3445) records from Ibn 'Abbas that 'Umar said on the pulpit that he heard the Prophet ﷺ say: do not overpraise me as the Christians overpraised the son of Maryam; I am only His servant, so say: the servant of Allah and His Messenger.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। এ আয়াতের সঙ্গে সম্পৃক্ত নয় এমন একটি সাধারণ বর্ণনা আয়াতের সতর্কবাণীকে আমাদের নিজেদের দিকে ফিরিয়ে আনে। সহীহ বুখারী (৩৪৪৫) ইবন আব্বাস থেকে বর্ণনা করে, উমার মিম্বারে বলেছেন যে তিনি নবী ﷺ-কে বলতে শুনেছেন: নাসারারা যেমন মারইয়ামের পুত্রের অতিরিক্ত প্রশংসা করেছে, তোমরা আমার তেমন অতিরিক্ত প্রশংসা করো না। আমি তো কেবল তাঁর বান্দা, তাই বলো: আল্লাহর বান্দা ও তাঁর রসূল।"
          },
          {
            "en": "Al-Muyassar draws the same lesson from the verse itself. Tawhid requires that Allah alone hold the attributes of lordship and divinity, and people often fall into shirk through excess over prophets and righteous people, as the Christians did over the Messiah; whatever wonders appear return to Allah. A Muslim reads 5:17 rightly when he checks his own speech about saints, teachers and leaders by it.",
            "bn": "মুয়াসসার আয়াত থেকেই একই শিক্ষা বের করে। তাওহীদ দাবি করে যে রুবূবিয়্যাত ও উলূহিয়্যাতের গুণাবলি একমাত্র আল্লাহর। নবী ও নেককার মানুষদের নিয়ে বাড়াবাড়ি করে মানুষ প্রায়ই শিরকে পড়ে যায়, যেমন নাসারারা মাসীহকে নিয়ে বাড়াবাড়ি করেছে, আর যত অলৌকিক ঘটনা দেখা যায়, সবই আল্লাহর দিকে ফেরে। একজন মুসলিম ৫:১৭ সঠিকভাবে পড়েন তখনই, যখন বুজুর্গ, শিক্ষক ও নেতাদের নিয়ে নিজের কথাগুলো এ আয়াত দিয়ে যাচাই করেন।"
          },
          {
            "en": "This also needs saying plainly. The verse names a claim and answers it with an argument. It describes what it describes, and licenses nothing against any Christian today, in word or in deed. A Muslim may state the difference clearly and still speak of 'Isa (AS) and his mother with the honour the Qur'an gives them, and treat Christian neighbours with justice and courtesy.",
            "bn": "এ কথাও স্পষ্ট করে বলা দরকার। আয়াতটি একটি দাবির নাম নেয় আর যুক্তি দিয়ে তার জবাব দেয়। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে, আর আজকের কোনো খ্রিস্টানের বিরুদ্ধে কথায় বা কাজে কোনো কিছুর অনুমতি দেয় না। একজন মুসলিম এই পার্থক্য স্পষ্ট করে বলতে পারেন, আবার ঈসা (আঃ) ও তাঁর মাকে কুরআনের দেওয়া সম্মান দিয়েই তাঁদের কথা বলতে পারেন, আর খ্রিস্টান প্রতিবেশীদের সঙ্গে ন্যায় ও সৌজন্যের আচরণ করতে পারেন।"
          }
        ]
      }
    ]
  },
  "5:19": {
    "sections": [
      {
        "h": {
          "en": "The Second Call",
          "bn": "আহলে কিতাবকে দ্বিতীয় ডাক"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan and among the last surahs revealed, and this stretch of it has been speaking to the People of the Scripture. 5:12 recalls the covenant taken from the Children of Israel, 5:13 their breaking of it, 5:14 the covenant taken from those who say they are Christians. Then 5:15 turns to address them directly: O People of the Scripture, there has come to you Our Messenger, making clear to you much of what you used to conceal. 5:17 answers those who say that Allah is the Messiah, and 5:18 answers those who call themselves the children of Allah and His beloved.",
            "bn": "সূরা আল-মায়িদা মাদানি সূরা, আর নাজিলের ক্রমে একেবারে শেষ দিকের। এর এই অংশ কথা বলছে আহলে কিতাবের সঙ্গে। ৫:১২ আয়াত মনে করিয়ে দেয় বনী ইসরাঈলের কাছ থেকে নেওয়া অঙ্গীকার, ৫:১৩ আয়াত তাদের অঙ্গীকার ভাঙা, আর ৫:১৪ আয়াত সেই অঙ্গীকার যা নেওয়া হয়েছিল তাদের কাছ থেকে যারা নিজেদের খ্রিস্টান বলে। এরপর ৫:১৫ আয়াত সরাসরি তাদের ডেকে বলে: হে আহলে কিতাব, তোমাদের কাছে আমার রাসূল এসে গেছেন, কিতাবের যা তোমরা লুকিয়ে রাখতে তার অনেক কিছু তিনি স্পষ্ট করে দিচ্ছেন। ৫:১৭ আয়াত জবাব দেয় তাদের, যারা বলে মাসীহই আল্লাহ। আর ৫:১৮ আয়াত জবাব দেয় তাদের, যারা নিজেদের আল্লাহর সন্তান ও প্রিয়পাত্র বলে।"
          },
          {
            "en": "5:19 repeats the opening of 5:15 word for word, ya ahla al-kitabi qad ja'akum rasuluna yubayyinu lakum, and then says something new: this Messenger has come after a fatrah, an interval, of messengers. The first call was about content, what had been hidden and is now shown. The second call is about timing. Right after it, 5:20 leaves the present and turns to Musa (AS) speaking to his people, so 5:19 is the last word of this address. No established occasion of revelation is recorded for it; the verse's work is done by its placement, closing the conversation with the one argument that had not yet been answered.",
            "bn": "৫:১৯ আয়াত ৫:১৫ আয়াতের শুরুটা হুবহু ফিরিয়ে আনে, ইয়া আহলাল কিতাবি ক্বাদ জা'আকুম রাসূলুনা ইউবাইয়িনু লাকুম। তারপর নতুন একটা কথা বলে: এই রাসূল এসেছেন রাসূলদের এক ফাতরা, এক বিরতির পর। প্রথম ডাকের বিষয় ছিল বিষয়বস্তু, যা লুকানো ছিল তা এখন দেখানো হচ্ছে। দ্বিতীয় ডাকের বিষয় সময়। ঠিক এর পরেই ৫:২০ আয়াত বর্তমান ছেড়ে মূসা (আঃ)-এর দিকে ফেরে, যিনি নিজের সম্প্রদায়কে সম্বোধন করছেন। তাই ৫:১৯ আয়াত এই সম্বোধনের শেষ কথা। এর কোনো প্রতিষ্ঠিত শানে নুযূল লেখা নেই। আয়াতের কাজটা হয় তার অবস্থান দিয়ে: যে একটা যুক্তির জবাব তখনো বাকি ছিল, সেটা দিয়ে কথোপকথন শেষ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Fatrah, the Word for a Silence",
          "bn": "ফাতরা: নীরবতার নাম"
        },
        "p": [
          {
            "en": "The key word is fatrah, from the root f-t-r, which the lexicons give as slackening, abating, a lull after activity, the way heat cools or a pace weakens. The sirah uses the same word for the pause in revelation after the first descent in the cave. Here, at-Tabari explains it as the cessation of messengers, the stretch in which no messenger was sent. This is the only place the noun occurs in the Quran. It does not say that Allah abandoned anyone; it says that the sending stopped for a time, and that the sending has now resumed.",
            "bn": "মূল শব্দটি ফাতরা, ফ-ত-র ধাতু থেকে। অভিধানে এর অর্থ ঢিলে হওয়া, কমে আসা, কাজের পর একটা বিরাম। যেমন উত্তাপ জুড়িয়ে আসে, কিংবা চলার গতি মন্থর হয়। সীরাতে একই শব্দ ব্যবহার হয় গুহায় প্রথম ওহির পর ওহির বিরতি বোঝাতে। এখানে আত-তাবারী এর ব্যাখ্যা করেন রাসূল প্রেরণের বিরতি, যে সময়টায় কোনো রাসূল পাঠানো হয়নি। পুরো কুরআনে এই বিশেষ্য শব্দটি এসেছে কেবল এই একবার। এতে বলা হয়নি আল্লাহ কাউকে ছেড়ে দিয়েছিলেন। বলা হয়েছে, পাঠানো কিছুকাল থেমে ছিল, আর এখন আবার শুরু হয়েছে।"
          },
          {
            "en": "The verse's device is to quote an excuse before it is spoken. An taqulu, lest you say: ma ja'ana min bashirin wa la nadhir, no bringer of good tidings or warner came to us. Then the answer, fa-qad ja'akum bashirun wa nadhir, uses exactly the same two nouns. Nothing is added to the reply; only the negation is removed. The excuse and its refutation are built from identical material, so that the listener cannot claim the reply missed the point. The verse then ends on qadir: the coming of a messenger after a long silence is presented as an act of power, not a routine.",
            "bn": "আয়াতের কৌশল হলো, অজুহাত মুখে আসার আগেই তা উদ্ধৃত করা। আন তাক্বূলূ, যেন তোমরা না বল: মা জা'আনা মিন বাশীরিন ওয়া লা নাযীর, আমাদের কাছে কোনো সুসংবাদদাতা বা সাবধানকারী আসেননি। তারপর জবাব, ফা-ক্বাদ জা'আকুম বাশীরুন ওয়া নাযীর, ঠিক সেই দুটো শব্দই ফিরিয়ে দেয়। জবাবে কিছু যোগ হয়নি, শুধু না-বাচক অংশটুকু সরে গেছে। অজুহাত আর তার খণ্ডন একই উপাদানে গড়া। ফলে শ্রোতা বলতে পারবে না, জবাব আসল কথাটা ধরতে পারেনি। শেষে আয়াত থামে ক্বাদীর শব্দে: দীর্ঘ নীরবতার পর রাসূলের আসাকে দেখানো হয়েছে ক্ষমতার কাজ হিসেবে, গতানুগতিক ঘটনা হিসেবে নয়।"
          },
          {
            "en": "One more detail. In 5:15 the verb yubayyinu lakum has its object spelled out: much of what you used to conceal. In 5:19 the same verb stands with no object at all. The app's English translation supplies the religion in brackets; its Bengali leaves the slot empty, as the Arabic does, and the commentators fill the gap in similar ways: the truth, the religion, what they needed. The silence of the grammar is itself expressive. After an interval of messengers, what the new Messenger ﷺ makes clear is not one topic but everything the interval had blurred.",
            "bn": "আরও একটা খুঁটিনাটি। ৫:১৫ আয়াতে ইউবাইয়িনু লাকুম ক্রিয়ার কর্ম বলে দেওয়া আছে: যা তোমরা লুকিয়ে রাখতে তার অনেক কিছু। ৫:১৯ আয়াতে একই ক্রিয়া দাঁড়িয়ে আছে কোনো কর্ম ছাড়াই। অ্যাপের ইংরেজি অনুবাদ বন্ধনীতে কর্মটি জুড়ে দেয়। বাংলা অনুবাদ আরবির মতোই জায়গাটা খালি রাখে: ‘স্পষ্টভাবে তোমাদের নিকট বর্ণনা করে দিচ্ছে’, কী বর্ণনা করছে তা বলা নেই। আর মুফাসসিররা ফাঁকটা ভরেন কাছাকাছি ভাবে: সত্য, দ্বীন, যা তাদের দরকার ছিল। ব্যাকরণের এই চুপ থাকাটাও অর্থবহ। রাসূলদের বিরতির পর নতুন রাসূল ﷺ যা স্পষ্ট করেন তা কোনো একটা বিষয় নয়, বরং বিরতি যা কিছু ঝাপসা করে দিয়েছিল তার সবটুকু।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long Was the Interval",
          "bn": "বিরতিটা কত দীর্ঘ ছিল"
        },
        "p": [
          {
            "en": "at-Tabari and Ibn Kathir agree on what the fatrah is: the period between Isa (AS) and Muhammad ﷺ, in which no messenger was sent. Where their sources differ is the length. Ibn Kathir reports six hundred years, five hundred and fifty, five hundred and forty, four hundred and thirty-odd, and an outlying report in Ibn Asakir from ash-Sha'bi of nine hundred and thirty-three. He then names the first figure, six hundred, as the well-known one, and squares a neighbouring report of six hundred and twenty with it as solar reckoning against lunar. The commentators state the difference openly; nothing in the verse's meaning turns on which figure is right.",
            "bn": "ফাতরা কী, সে বিষয়ে আত-তাবারী ও ইবনে কাসীর একমত: ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মাঝের সময়, যখন কোনো রাসূল পাঠানো হয়নি। তাঁদের সূত্রগুলোর মতভেদ এর দৈর্ঘ্য নিয়ে। ইবনে কাসীর উল্লেখ করেন ছয়শো বছর, সাড়ে পাঁচশো, পাঁচশো চল্লিশ, চারশো ত্রিশের কিছু বেশি, আর ইবনে আসাকিরে শা'বী (রঃ) থেকে একটি বিচ্ছিন্ন বর্ণনা, নয়শো তেত্রিশ। এরপর তিনি প্রথম সংখ্যাটিকেই, ছয়শো, প্রসিদ্ধ মত বলে উল্লেখ করেন, আর ছয়শো বিশের কাছাকাছি বর্ণনাটিকে এর সঙ্গে মেলান সৌর ও চান্দ্র হিসাবের পার্থক্য ধরে। মুফাসসিররা মতভেদটাকে মতভেদ বলেই লেখেন; কোন সংখ্যাটা ঠিক, তার ওপর আয়াতের অর্থের কিছুই নির্ভর করে না।"
          },
          {
            "en": "as-Sa'di reads the mention of the interval as a way of magnifying the favour. The Messenger ﷺ came when the need for him was at its greatest, when the paths had been obscured and error had spread, and the People of the Book were the ones most in need of him, since they were the ones claiming to hold the earlier scriptures. ar-Razi reads the verse as removing the argument, the hujjah, that the People of the Book might have raised against Allah: had no one come, they could have pleaded ignorance; now no one can.",
            "bn": "আস-সা'দী বিরতির উল্লেখকে পড়েন নিয়ামতের মহত্ত্ব বোঝানোর উপায় হিসেবে। রাসূল ﷺ এলেন তখন, যখন তাঁর প্রয়োজন ছিল সবচেয়ে বেশি; পথ ঝাপসা হয়ে গিয়েছিল, গোমরাহি ছড়িয়ে পড়েছিল। আর আহলে কিতাবের প্রয়োজন ছিল সবচেয়ে বেশি, কারণ তারাই দাবি করত আগের কিতাবগুলো তাদের হাতে আছে। আর-রাযী আয়াতটি পড়েন এভাবে: আহলে কিতাব আল্লাহর বিরুদ্ধে যে যুক্তি, যে হুজ্জত তুলতে পারত, আয়াত তা সরিয়ে দেয়। কেউ না এলে তারা অজ্ঞতার ওজর দিতে পারত; এখন কেউ তা পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Prophet Between Us",
          "bn": "আমাদের মাঝে কোনো নবী নেই"
        },
        "p": [
          {
            "en": "The classical tafsir attaches to this verse the hadith al-Bukhari relates from Abu Hurairah (RA), that the Prophet ﷺ said: I am the nearest of all people to Isa son of Maryam in this world and the Hereafter. The prophets are brothers from different mothers; their religion is one. In an adjacent narration from the same Companion, al-Bukhari records the words that there was no prophet between him and Isa (AS). That is the fatrah stated from the other side: not as an absence, but as a nearness. The two prophets at either end of the silence are the two closest to each other in the whole line.",
            "bn": "এই আয়াতের সঙ্গে ক্লাসিক্যাল তাফসীর জুড়ে দেয় আবু হুরায়রা (রাঃ) থেকে বুখারীর বর্ণনা। নবী ﷺ বলেছেন: দুনিয়া ও আখিরাতে মারইয়ামের পুত্র ঈসার সবচেয়ে কাছের মানুষ আমি। নবীরা বৈমাত্রেয় ভাই; তাঁদের দ্বীন এক। একই সাহাবী থেকে পাশের আরেকটি বর্ণনায় বুখারী এই কথাটি লেখেন, তাঁর আর ঈসা (আঃ)-এর মাঝে কোনো নবী নেই। এ যেন ফাতরার কথাটাই উল্টো দিক থেকে বলা: অনুপস্থিতি হিসেবে নয়, নৈকট্য হিসেবে। নীরবতার দুই প্রান্তে যে দুই নবী দাঁড়িয়ে, গোটা ধারার মধ্যে তাঁরাই একে অপরের সবচেয়ে কাছের।"
          },
          {
            "en": "The hadith's image of brothers from different mothers explains why an interval is not a rupture. The fathers' line is unbroken; what varies is the mother, the particular law and time each prophet was born into. Sahih al-Bukhari 3442 therefore reads 5:19 for us: the Messenger ﷺ who came after the gap did not bring a rival religion but the same religion, from the same house, after a delay. This is also why the verse can address the People of the Book without hostility. It is telling them that their own family line has continued.",
            "bn": "বৈমাত্রেয় ভাইয়ের এই ছবি বুঝিয়ে দেয়, বিরতি মানে ছিন্ন হওয়া নয়। পিতার ধারা অটুট; বদলায় শুধু মা, অর্থাৎ প্রত্যেক নবী যে নির্দিষ্ট শরীয়ত আর সময়ে জন্মেছেন। তাই সহীহ বুখারী ৩৪৪২ আমাদের হয়ে ৫:১৯ আয়াত পড়ে দেয়: বিরতির পর যে রাসূল ﷺ এলেন, তিনি কোনো প্রতিদ্বন্দ্বী দ্বীন আনেননি, এনেছেন সেই একই দ্বীন, একই ঘর থেকে, কিছু দেরির পর। এ কারণেই আয়াত আহলে কিতাবকে কোনো শত্রুতা ছাড়া সম্বোধন করতে পারে। আয়াত তাদের বলছে, তাদের নিজেদের বংশধারাই এগিয়ে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Messengers and the Closed Argument",
          "bn": "রাসূল আর বন্ধ হয়ে যাওয়া যুক্তি"
        },
        "p": [
          {
            "en": "The Quran states the principle behind 5:19 in its own words elsewhere. 4:165 says that messengers were sent as bringers of good tidings and warners so that mankind would have no argument against Allah after the messengers, the same two nouns and the same purpose. 17:15 says that Allah never punishes until He has sent a messenger, which is the promise the excuse in 5:19 was trying to invoke. 35:24 adds that there was no nation but that a warner passed within it, so the gap before this Messenger ﷺ was a gap in sending, not a gap in the world's memory of warners.",
            "bn": "৫:১৯ আয়াতের পেছনের নীতিটা কুরআন অন্য জায়গায় নিজের ভাষায় বলেছে। ৪:১৬৫ আয়াত বলে, রাসূলদের পাঠানো হয়েছে সুসংবাদদাতা ও সতর্ককারী হিসেবে, যাতে রাসূলদের পর আল্লাহর বিরুদ্ধে মানুষের কোনো যুক্তি না থাকে; সেই একই দুটো শব্দ, একই উদ্দেশ্য। ১৭:১৫ আয়াত বলে, রাসূল না পাঠানো পর্যন্ত আল্লাহ আযাব দেন না; ৫:১৯ আয়াতের অজুহাত ঠিক এই ওয়াদাটাকেই কাজে লাগাতে চেয়েছিল। ৩৫:২৪ আয়াত যোগ করে, এমন কোনো জাতি নেই যার মধ্যে সতর্ককারী আসেননি। তাই এই রাসূল ﷺ-এর আগের বিরতি ছিল পাঠানোর বিরতি, সতর্ককারীদের স্মৃতি থেকে দুনিয়ার বিরতি নয়।"
          },
          {
            "en": "Two more verses show that the silence was announced before it began. In 61:6 Isa (AS) tells the Children of Israel that he brings good tidings of a messenger to come after him, whose name is Ahmad; the last messenger before the interval named the first one after it. And in 2:129 Ibrahim (AS), building the House with Isma'il (AS), asks his Lord to send among his descendants a messenger from themselves who would recite, teach and purify. Heard beside those two, 5:19 is not the breaking of a silence but the keeping of a promise made on both sides of it.",
            "bn": "আরও দুটো আয়াত দেখায়, নীরবতা শুরুর আগেই তার ঘোষণা হয়ে গিয়েছিল। ৬১:৬ আয়াতে ঈসা (আঃ) বনী ইসরাঈলকে বলেন, তিনি তাঁর পরে আসা এক রাসূলের সুসংবাদ দিচ্ছেন, যাঁর নাম আহমাদ; বিরতির আগের শেষ রাসূল বিরতির পরের প্রথম রাসূলের নাম বলে দিলেন। আর ২:১২৯ আয়াতে ইবরাহীম (আঃ), ইসমাঈল (আঃ)-এর সঙ্গে ঘর তুলতে তুলতে, রবের কাছে চান, তাঁর বংশধরদের মধ্যে তাদেরই একজনকে রাসূল করে পাঠাতে, যিনি পড়ে শোনাবেন, শেখাবেন, পবিত্র করবেন। এই দুটোর পাশে শুনলে ৫:১৯ আয়াত নীরবতা ভাঙার ঘটনা নয়, বরং নীরবতার দুই পাশে করা ওয়াদা রক্ষার ঘটনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Living After the Excuse Is Gone",
          "bn": "অজুহাত ফুরোনোর পরের জীবন"
        },
        "p": [
          {
            "en": "If the verse closed an excuse for the People of the Book, it closes it more tightly for us. We were not born into a fatrah. The Book is in our pocket, in our language, with a teacher reachable in minutes. So the first practice is honesty about what has already reached us. When a ruling becomes clear to you, act on it within the week, before the mind manufactures fog around it. The verse's word is yubayyinu, he makes clear; the believer's answering habit is to refuse to make unclear again what has been made clear.",
            "bn": "আয়াত যদি আহলে কিতাবের একটা অজুহাত বন্ধ করে থাকে, তবে আমাদের জন্য তা আরও শক্ত করে বন্ধ। আমরা কোনো ফাতরার মধ্যে জন্মাইনি। কিতাব আমাদের পকেটে, আমাদের ভাষায়, আর কয়েক মিনিটেই একজন শিক্ষকের নাগাল মেলে। তাই প্রথম আমল হলো, যা ইতিমধ্যে পৌঁছে গেছে সে বিষয়ে সততা। কোনো হুকুম আপনার কাছে স্পষ্ট হয়ে গেলে এক সপ্তাহের মধ্যে তার ওপর আমল করুন, মন তার চারপাশে কুয়াশা বানানোর আগেই। আয়াতের শব্দ ইউবাইয়িনু, তিনি স্পষ্ট করে দেন। মুমিনের জবাবি অভ্যাস হলো, যা স্পষ্ট করা হয়েছে তাকে আবার অস্পষ্ট করতে অস্বীকার করা।"
          },
          {
            "en": "The second practice runs outward. The verse's logic is that nobody should be able to say that no warner came to them, and a community that received the warner inherits the task of making that sentence untrue for the people around it. That does not mean lecturing. It means answering a colleague's question about your fast honestly, giving a neighbour a translation instead of a slogan, and pairing every warning with the good tidings the verse pairs it with. Bashir before nadhir: the order in the verse is the order for a conversation too.",
            "bn": "দ্বিতীয় আমল বাইরের দিকে। আয়াতের যুক্তি হলো, কেউ যেন বলতে না পারে যে তার কাছে কোনো সতর্ককারী আসেননি। যে সমাজ সতর্ককারীকে পেয়েছে, তার আশপাশের মানুষের বেলায় এই বাক্যটাকে মিথ্যা করে দেওয়ার দায়িত্ব সে উত্তরাধিকারে পায়। এর মানে বক্তৃতা দেওয়া নয়। এর মানে, রোজা নিয়ে সহকর্মীর প্রশ্নের সৎ জবাব দেওয়া, প্রতিবেশীর হাতে স্লোগানের বদলে একটা অনুবাদ তুলে দেওয়া, আর প্রতিটি সাবধানবাণীর সঙ্গে সেই সুসংবাদ জুড়ে দেওয়া যা আয়াত নিজে জুড়েছে। বাশীর আগে, নাযীর পরে: আয়াতে যে ক্রম, কথোপকথনেও সেই ক্রম।"
          },
          {
            "en": "The third practice is gratitude for timing. The verse ends on Allah's power over all things, and one exercise of that power was the century and place of your birth: after the Messenger ﷺ, not before him, in reach of his message, not out of it. In prostration, once a day, thank Allah specifically for that. It is a favour we did nothing to earn and cannot lose by neglect, and thanking for it is the surest cure for treating the Quran as ordinary furniture.",
            "bn": "তৃতীয় আমল, সময়ের জন্য শোকর। আয়াত শেষ হয় সর্ববিষয়ে আল্লাহর ক্ষমতায়, আর সেই ক্ষমতার একটা প্রয়োগ হলো আপনার জন্মের শতাব্দী ও জায়গা: রাসূল ﷺ-এর পরে, তাঁর আগে নয়; তাঁর বাণীর নাগালের মধ্যে, তার বাইরে নয়। দিনে একবার, সিজদায়, ঠিক এই জিনিসটার জন্য আল্লাহর শোকর করুন। এটা এমন নিয়ামত, যা পেতে আমরা কিছুই করিনি, আর অবহেলা করলেও হারাই না। এর জন্য শোকর করাই কুরআনকে ঘরের সাধারণ আসবাব ভেবে ফেলার সবচেয়ে নিশ্চিত ওষুধ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer in the Verse's Words",
          "bn": "আয়াতের ভাষায় একটি দোয়া"
        },
        "p": [
          {
            "en": "The Quran's own supplication for this verse is 2:129, where Ibrahim (AS) asks: Our Lord, and send among them a messenger from themselves who will recite to them Your verses and teach them the Book and wisdom and purify them. 5:19 is that request answered. So the fitting du'a today is thanks, and this supplication, composed in the verse's vocabulary and not a transmitted wording, may serve: O Allah, You sent us a bringer of good tidings and a warner after an interval of messengers, and You made the way clear. Do not let us be among those who heard and still claimed they were never told.",
            "bn": "এই আয়াতের জন্য কুরআনের নিজের দোয়া হলো ২:১২৯, যেখানে ইবরাহীম (আঃ) চান: হে আমাদের রব, এদের মধ্যে এদেরই একজনকে রাসূল করে পাঠান, যিনি এদের কাছে আপনার আয়াত পড়ে শোনাবেন, এদের কিতাব ও হিকমত শেখাবেন, আর এদের পবিত্র করবেন। ৫:১৯ আয়াত সেই চাওয়ারই জবাব। তাই আজ যে দোয়াটি মানায়, তা শোকরের দোয়া। নিচের দোয়াটি বলা যায়; এটি আয়াতের শব্দ দিয়েই সাজানো, কোনো বর্ণিত দোয়া নয়: হে আল্লাহ, রাসূলদের এক বিরতির পর আপনি আমাদের কাছে সুসংবাদদাতা ও সাবধানকারী পাঠিয়েছেন, আর পথ স্পষ্ট করে দিয়েছেন। আমাদের তাদের দলে রাখবেন না, যারা শুনেও দাবি করে, তাদের কখনো বলা হয়নি।"
          },
          {
            "en": "Say it when you close the mushaf after a session in which something became clear to you, since that is the moment the verse describes. Add to it the two words the verse turns from negation to affirmation: make us grateful for the good tidings and heedful of the warning, and make us carriers of both to those who have not yet heard. A du'a that ends by asking for a task is the natural shape here, because the verse's whole point is that once the message has arrived, the excuse is gone, and what is left for the one who was told is a task.",
            "bn": "দোয়াটি বলুন তখন, যখন পড়ার কোনো বৈঠক শেষে মুসহাফ বন্ধ করছেন, আর সেই বৈঠকে কিছু একটা আপনার কাছে স্পষ্ট হয়েছে; আয়াত ঠিক এই মুহূর্তের কথাই বলে। সঙ্গে যোগ করুন সেই দুটো শব্দ, যাকে আয়াত না থেকে হ্যাঁ-তে ফিরিয়েছে: আমাদের সুসংবাদের জন্য কৃতজ্ঞ বানিয়ে দিন, সাবধানবাণীর ব্যাপারে সজাগ রাখুন, আর যারা এখনো শোনেনি তাদের কাছে দুটোরই বাহক বানিয়ে দিন। একটা দায়িত্ব চেয়ে শেষ হওয়া দোয়াই এখানে স্বাভাবিক গড়ন। কারণ আয়াতের আসল কথাই হলো, বাণী পৌঁছে যাওয়ার পর আর কোনো অজুহাত থাকে না; যাকে জানানো হয়েছে, তার জন্য বাকি থাকে একটা দায়িত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Myself About the Silence",
          "bn": "নীরবতা নিয়ে নিজেকে প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse quotes an excuse before it is spoken. Which excuse have I been keeping ready, quietly, for the day I am asked what I did with what reached me? Is it that the scholars disagree, that the translation was unclear, that nobody explained it properly? And if the Messenger ﷺ came to make things clear, which part of my religion do I prefer to keep in soft focus, because sharpening it would ask something of me that I am not ready to give?",
            "bn": "মুখে আসার আগেই আয়াত একটা অজুহাত উদ্ধৃত করে। আমার কাছে যা পৌঁছেছে তা নিয়ে কী করেছি, সেই প্রশ্নের দিনের জন্য আমি চুপচাপ কোন অজুহাত তৈরি রেখেছি? সেটা কি এই যে আলিমরা একমত নন, অনুবাদ পরিষ্কার ছিল না, কেউ ঠিকমতো বুঝিয়ে দেয়নি? আর রাসূল ﷺ যদি এসে থাকেন সব স্পষ্ট করতে, তবে আমার দ্বীনের কোন অংশটা আমি আবছাই রাখতে চাই, কারণ পরিষ্কার হলে আমার কাছে এমন কিছু চাওয়া হবে যা দিতে আমি এখনো তৈরি নই?"
          },
          {
            "en": "Good tidings and warning arrived together, in that order. Which of the two do I actually listen to, and which do I skip, and does the person I am teaching get both from me or only the one I favour? And when did I last thank Allah, in so many words, for being born after the Messenger ﷺ and within reach of his message, rather than in a silence with nothing to go on? If the silence for someone near me has not yet been broken, is part of that silence mine?",
            "bn": "সুসংবাদ আর সাবধানবাণী একসঙ্গে এসেছে, ওই ক্রমে। এর কোনটা আমি সত্যিই শুনি, কোনটা এড়িয়ে যাই? আর যাকে আমি শেখাই, সে কি আমার কাছ থেকে দুটোই পায়, নাকি শুধু আমার পছন্দেরটা? আর শেষ কবে আমি স্পষ্ট ভাষায় আল্লাহর শোকর করেছি এই জন্য যে আমার জন্ম রাসূল ﷺ-এর পরে, তাঁর বাণীর নাগালের মধ্যে, কোনো অবলম্বনহীন নীরবতায় নয়? আমার কাছের কারও জন্য নীরবতাটা যদি এখনো না ভেঙে থাকে, সেই নীরবতার একটা অংশ কি আমার?"
          }
        ]
      }
    ]
  },
  "5:21": {
    "sections": [
      {
        "h": {
          "en": "Favour Counted Before the Order",
          "bn": "আদেশের আগে নিয়ামতের হিসাব"
        },
        "p": [
          {
            "en": "Ya qawmi udkhulu al-arda al-muqaddasata allati kataba Allahu lakum: O my people, enter the holy land which Allah has written for you, and do not turn back on your heels, or you will return as losers. At-Tabari reads the verse as Allah's report of what Musa (AS) said to his people of the Children of Israel, and he adds that Musa gave the order on Allah's own order to him. The words are a prophet passing on a command he had received, not a leader's plan of his own.",
            "bn": "ইয়া কওমি উদখুলুল আরদাল মুকাদ্দাসাতাল্লাতি কাতাবাল্লাহু লাকুম: হে আমার কওম, আল্লাহ তোমাদের জন্য যে পবিত্র ভূমি লিখে রেখেছেন তাতে প্রবেশ করো, আর পেছনে ফিরে যেও না, তাহলে ক্ষতিগ্রস্ত হয়ে ফিরবে। তাবারীর মতে আয়াতটি আল্লাহর দেওয়া খবর: মূসা (আঃ) বনী ইসরাঈলের মধ্যে তাঁর কওমকে কী বলেছিলেন। তিনি আরও বলেন, মূসা (আঃ) এ আদেশ দিয়েছিলেন আল্লাহর আদেশ পেয়েই। অর্থাৎ এখানে একজন নবী প্রাপ্ত হুকুম পৌঁছে দিচ্ছেন। নিজের বানানো কোনো পরিকল্পনা এটা নয়।"
          },
          {
            "en": "The order does not come first. In 5:20 Musa (AS) reminds them of Allah's favour: prophets among them, kingship, and gifts given to no one else of their time; Ma'arif al-Qur'an calls that verse his introduction to the command. Ibn Kathir supplies the background: the land had been theirs in the days of Ya'qub, who moved to Egypt in Yusuf's time; coming out with Musa, they found it held by a mighty people of the Amalekites. Musa ordered them in, and promised them victory.",
            "bn": "আদেশটা প্রথমে আসেনি। ৫:২০ আয়াতে মূসা (আঃ) আগে তাদের আল্লাহর নিয়ামত মনে করিয়ে দেন: তাদের মধ্যে নবী, তাদের বাদশাহি, আর এমন দান যা সে যুগে আর কেউ পায়নি। মাআরিফুল কুরআন ওই আয়াতকে আদেশের ভূমিকা বলেছে। পটভূমিটা দেন ইবন কাসীর। ইয়াকূব (আঃ)-এর সময়ে ভূমিটা তাদের হাতেই ছিল, পরে ইউসুফ (আঃ)-এর যুগে তিনি পরিবার নিয়ে মিসরে চলে যান। মূসা (আঃ)-এর সঙ্গে বেরিয়ে এসে তারা দেখল, আমালেকা গোত্রের এক প্রবল জাতি সেটা দখল করে আছে। মূসা (আঃ) তাদের প্রবেশের আদেশ দিলেন, সঙ্গে বিজয়ের সুসংবাদও।"
          }
        ]
      },
      {
        "h": {
          "en": "Purified Ground, Blessed Ground",
          "bn": "পাক ভূমি, বরকতের ভূমি"
        },
        "p": [
          {
            "en": "Al-muqaddasah comes from the root q-d-s, holiness and purity. Ibn Kathir, as-Sa'di and the Muyassar all gloss it with one word, al-mutahharah, the purified. At-Tabari records Mujahid's gloss, al-mubarakah, the blessed, and puts the two together: purified and blessed. Ma'arif al-Qur'an gives a reason for the name: the land is called holy because it was home to Allah's blessed prophets.",
            "bn": "আল-মুকাদ্দাসা শব্দটি এসেছে ক-দ-স ধাতু থেকে, যার মধ্যে আছে পবিত্রতা ও পাক হওয়ার অর্থ। ইবন কাসীর, সা'দী আর মুয়াসসার তিনজনই একটিমাত্র শব্দে এর অর্থ দেন: আল-মুতাহহারা, পাক করা ভূমি। তাবারী মুজাহিদের ব্যাখ্যা আনেন: আল-মুবারাকা, বরকতময়। তারপর দুটি অর্থ এক করে বলেন: পাক ও বরকতময়। মাআরিফুল কুরআন নামের কারণও বলে: এ ভূমিতে আল্লাহর বরকতময় নবীরা বাস করেছেন, তাই একে পবিত্র বলা হয়।"
          },
          {
            "en": "Some commentaries add reports about how the land became holy. Al-Baghawi carries one from al-Kalbi: Ibrahim (AS) climbed a mountain of Lebanon and was told that whatever his sight reached was holy, an inheritance for his descendants; Ma'arif al-Qur'an mentions a similar narration. Al-Baghawi also quotes Ka'b: he found in Allah's revealed Book that al-Sham is Allah's treasure on His earth. These are reports under their narrators' names. The verse itself says two things: the land is holy, and it was written.",
            "bn": "কোনো কোনো তাফসীরে ভূমিটা কীভাবে পবিত্র হলো, সে বিষয়ে কিছু বর্ণনা আছে। বাগাভী কালবী থেকে একটি আনেন: ইবরাহীম (আঃ) লেবাননের এক পাহাড়ে উঠলেন, আর তাঁকে বলা হলো, তোমার দৃষ্টি যত দূর যায় সবই পবিত্র, তোমার বংশধরদের মীরাস। মাআরিফুল কুরআনেও এরকম একটি বর্ণনার উল্লেখ আছে। বাগাভী কা'বের এ কথাও আনেন যে, তিনি আল্লাহর নাযিলকৃত কিতাবে পেয়েছেন, শাম পৃথিবীতে আল্লাহর ধনভাণ্ডার। এগুলো বর্ণনাকারীদের নামেই বর্ণিত। আয়াত নিজে বলে দুটি কথা: ভূমিটা পবিত্র, আর তা লিখে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Land, by Whose Account",
          "bn": "কোন ভূমি, কার মতে"
        },
        "p": [
          {
            "en": "At-Tabari opens the question plainly: the people of interpretation differed over which land is meant. Mujahid said al-Tur and what surrounds it, and at-Tabari carries the same from Ibn Abbas in a chain through Mujahid. Qatada said al-Sham. Ibn Zayd and as-Suddi said Ariha, Jericho, and 'Ikrimah reports that from Ibn Abbas too. A further view, which at-Tabari introduces only with the words it was said, gives Damascus, Palestine and part of al-Urdunn.",
            "bn": "তাবারী প্রশ্নটা সোজাসুজি তোলেন: কোন ভূমির কথা বলা হয়েছে, তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ হয়েছে। মুজাহিদ বলেছেন, তূর পাহাড় আর তার আশপাশ। একই কথা তাবারী মুজাহিদের সূত্রে ইবন আব্বাস (রাঃ) থেকেও আনেন। কাতাদা বলেছেন, শাম। ইবন যায়দ আর সুদ্দী বলেছেন, আরীহা, অর্থাৎ জেরিকো। ইকরিমাও ইবন আব্বাস (রাঃ) থেকে এ কথা বর্ণনা করেন। আরেকটি মত তাবারী আনেন শুধু 'বলা হয়েছে' বলে: দামেস্ক, ফিলিস্তিন আর উরদুনের কিছু অংশ।"
          },
          {
            "en": "Al-Baghawi lists the views again with some names changed: ad-Dahhak's Iliya and Bayt al-Maqdis, al-Kalbi for Damascus and Palestine, and Qatada for all of al-Sham. The Muyassar names Bayt al-Maqdis and its surroundings. Ibn Kathir questions the Jericho view: Jericho was not the city they were sent to take, nor on their road out of Egypt, unless Ariha means the land of Bayt al-Maqdis, as as-Suddi said in at-Tabari's report, rather than the known town east of it.",
            "bn": "বাগাভী মতগুলো আবার তালিকা করেন, কিছু নাম বদলে। দাহহাকের মতে ঈলিয়া ও বায়তুল মাকদিস। দামেস্ক আর ফিলিস্তিনের মতটি তিনি দেন কালবীর নামে, আর কাতাদার মত বলেন গোটা শাম। মুয়াসসার বলে, বায়তুল মাকদিস আর তার আশপাশ। জেরিকোর মত নিয়ে ইবন কাসীর আপত্তি তোলেন। যে শহর জয়ের জন্য তাদের পাঠানো হয়েছিল তা জেরিকো নয়, আর মিসর থেকে আসার পথেও তা পড়ে না। তবে আরীহা বলতে যদি বায়তুল মাকদিসের ভূমি বোঝানো হয়, যেমন তাবারীর বর্ণনায় সুদ্দী বলেছেন, তাহলে আলাদা কথা। তখন পূর্ব দিকের পরিচিত শহরটি উদ্দেশ্য নয়।"
          },
          {
            "en": "At-Tabari's own position is a refusal to choose. The soundest thing to say, he writes, is that it is the holy land, as the prophet Musa said, because naming one land rather than another can be known only by a report, and no report allows certain testimony. He adds one boundary, citing the agreement of commentators, historians and scholars of reports: it lies between the Euphrates and the 'Arish of Egypt. Ma'arif al-Qur'an sees little real contradiction: some described part of al-Sham, others the whole.",
            "bn": "তাবারীর নিজের মত হলো বাছাই না করা। তিনি লেখেন, সবচেয়ে সঠিক কথা এটুকুই: এটা সেই পবিত্র ভূমি, আল্লাহর নবী মূসা (আঃ) যেমন বলেছেন। কারণ, এই ভূমি, ওই ভূমি নয়, এমন নির্দিষ্ট করা কেবল খবরের মাধ্যমেই জানা যায়, আর নিশ্চিত সাক্ষ্য দেওয়ার মতো কোনো খবর নেই। তবে একটা সীমা তিনি টানেন, ব্যাখ্যাকার, সীরাতবিদ আর বর্ণনাবিশারদদের ঐকমত্যের কথা বলে: ভূমিটা ফোরাত আর মিসরের আরীশের মাঝখানেই। মাআরিফুল কুরআন এসব মতে বড় কোনো বিরোধ দেখে না। কেউ শামের একটা অংশের কথা বলেছেন, কেউ পুরোটার।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Readings of Kataba",
          "bn": "কাতাবা শব্দের চার পাঠ"
        },
        "p": [
          {
            "en": "Allati kataba Allahu lakum: which Allah has written for you. At-Tabari reads kataba as a decree: Allah fixed in the Preserved Tablet that the land would be their dwellings, not the tyrants' who held it; al-Baghawi gives this first. Ibn Ishaq, in both, reads a gift: which Allah has granted you. As-Suddi reads a command: which Allah has ordered you to enter. Qatada goes further, and both carry his words: they were commanded to it as they were commanded to prayer.",
            "bn": "আল্লাতি কাতাবাল্লাহু লাকুম: যা আল্লাহ তোমাদের জন্য লিখে রেখেছেন। তাবারী কাতাবাকে তাকদীর হিসেবে পড়েন: আল্লাহ লাওহে মাহফূযে স্থির করে রেখেছেন যে ভূমিটা হবে তাদের বসতি, দখলদার জাব্বারদের নয়। বাগাভীও প্রথমে এ অর্থই দেন। ইবন ইসহাকের পাঠে এটা দান: যা আল্লাহ তোমাদের দিয়েছেন। দুজনের কাছেই তাঁর কথাটি আছে। সুদ্দীর পাঠে এটা আদেশ: যাতে প্রবেশের হুকুম আল্লাহ তোমাদের দিয়েছেন। কাতাদা আরও এক ধাপ এগিয়ে বলেন, আর দুজনেই তাঁর কথা এনেছেন: নামাযের যেমন হুকুম হয়েছিল, এরও তেমন হুকুম হয়েছিল।"
          },
          {
            "en": "At-Tabari's version of Qatada's saying lists prayer, zakah, hajj and 'umrah, and al-Baghawi explains it as an obligation laid on them. A fourth reading comes from Ibn Kathir: which Allah promised you on the tongue of your father Isra'il, that it is the inheritance of those among you who believe. As-Sa'di reads the clause as news to settle their hearts, if they were believers who trusted Allah's word, that He had written for them both the entry and the victory. Decree, gift, command, promise: which of these a reader hears shapes how 5:26 will sound.",
            "bn": "তাবারীর বর্ণনায় কাতাদার কথায় আছে নামায, যাকাত, হজ আর উমরা। বাগাভী এর ব্যাখ্যা দেন: তোমাদের উপর তা ফরয করা হয়েছিল। চতুর্থ পাঠটি ইবন কাসীরের: যার ওয়াদা আল্লাহ তোমাদের পিতা ইসরাঈলের মুখে দিয়েছিলেন যে, তোমাদের মধ্যে যারা ঈমান আনবে, ভূমিটা তাদের মীরাস। সা'দী একে পড়েন মন শান্ত করার খবর হিসেবে। তারা যদি আল্লাহর কথায় বিশ্বাসী মু'মিন হয়, তবে জেনে রাখুক, প্রবেশ আর শত্রুর উপর বিজয় দুটোই আল্লাহ তাদের জন্য লিখে রেখেছেন। তাকদীর, দান, আদেশ, ওয়াদা: পাঠক কোনটা শোনেন, তার উপর নির্ভর করে ৫:২৬ তার কানে কেমন বাজবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Written for Them, Yet Withheld",
          "bn": "লেখা হলো, তবু আটকে রইল"
        },
        "p": [
          {
            "en": "At-Tabari raises the objection himself. How can He say which Allah has written for you, when they did not enter it, by His words in 5:26, then it is forbidden to them? How can the land be fixed in the Preserved Tablet as their dwelling, and its dwelling also be forbidden to them? Whoever reads kataba as a decree meets this question at once, and at-Tabari, who reads it so, answers it.",
            "bn": "আপত্তিটা তাবারী নিজেই তোলেন। আল্লাহ কীভাবে বলেন, যা তিনি তোমাদের জন্য লিখে রেখেছেন, অথচ তারা সেখানে প্রবেশ করেনি? ৫:২৬ আয়াতেই তো বলা হয়েছে, তা তাদের জন্য নিষিদ্ধ। ভূমিটা লাওহে মাহফূযে তাদের বসতি হিসেবে লেখা, আবার সেখানে বসবাস তাদের জন্য হারাম, এ দুটো একসঙ্গে কীভাবে হয়? কাতাবাকে যিনি তাকদীর অর্থে পড়েন, তিনি এ প্রশ্নের সামনে সঙ্গে সঙ্গেই পড়েন। তাবারী নিজে সে অর্থেই পড়েছেন, তাই উত্তরও দিয়েছেন।"
          },
          {
            "en": "His first answer: the land was written for the Children of Israel as a home, and they did live in it and it became theirs. Musa (AS) meant that Allah had written it for the Children of Israel, and those he addressed were of them; he did not mean it was written for those very individuals. His second answer he also accepts as sound: the wording is general and the meaning particular, since Yusha' and Kalib entered, and both were among those addressed. Ibn Ishaq, he notes, read the clause his way.",
            "bn": "তাঁর প্রথম উত্তর: ভূমিটা বনী ইসরাঈলের জন্য বাসস্থান হিসেবে লেখা হয়েছিল, আর তারা সেখানে বাস করেছে, ভূমিটা তাদের হয়েছে। মূসা (আঃ) বোঝাতে চেয়েছিলেন, আল্লাহ এটা বনী ইসরাঈলের জন্য লিখেছেন, আর যাদের তিনি সম্বোধন করছিলেন তারা তাদেরই লোক। সামনে দাঁড়ানো ঠিক ওই মানুষগুলোর নামে লেখা হয়েছে, এমন অর্থ তিনি করেননি। দ্বিতীয় উত্তরটাকেও তাবারী সঠিক বলে মানেন: শব্দ সাধারণ, উদ্দেশ্য বিশেষ। কারণ ইউশা আর কালেব প্রবেশ করেছিলেন, আর তাঁরা দুজনই ছিলেন সম্বোধিতদের মধ্যে। তিনি জানান, ইবন ইসহাকও আয়াতটি এভাবে পড়েছেন।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di do not pose at-Tabari's question here, but their wording carries a condition of its own. Ibn Kathir's promise is the inheritance of those among you who believe, and as-Sa'di's good news is for them if they were believers. Ibn Kathir then calls the forty years a punishment for their neglect of Allah's command. In none of these readings is Allah's word broken. The land stayed written; what was withheld, for a set time, was a generation's entry into it.",
            "bn": "ইবন কাসীর আর সা'দী এখানে তাবারীর প্রশ্নটা তোলেন না। তবে তাঁদের ভাষার মধ্যেই একটা শর্ত আছে। ইবন কাসীরের ওয়াদা হলো, তোমাদের মধ্যে যারা ঈমান আনবে তাদের মীরাস। আর সা'দীর সুসংবাদ তাদের জন্য, যদি তারা মু'মিন হয়। এরপর ইবন কাসীর চল্লিশ বছরকে বলেন আল্লাহর হুকুমে তাদের অবহেলার শাস্তি। এর কোনো পাঠেই আল্লাহর কথা ভাঙেনি। ভূমিটা লেখাই রইল। নির্দিষ্ট সময়ের জন্য আটকে গেল এক প্রজন্মের সেখানে ঢোকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Backward on Their Heels",
          "bn": "গোড়ালির উপর পিছু হটা"
        },
        "p": [
          {
            "en": "Wa la tartaddu 'ala adbarikum: and do not turn back on your heels. At-Tabari: do not go back walking backward to what lies behind you; rather go forward, imdu, to Allah's command, onto the people He ordered you to fight, for He has written the land for you. Al-Qurtubi gives two glosses, do not turn back from obedience to Me and from fighting the tyrants, or do not turn from obeying Allah to disobeying Him, and says the meaning is one. Ibn Kathir: do not shrink back from jihad.",
            "bn": "ওয়া লা তারতাদ্দু আলা আদবারিকুম: আর পেছনে ফিরে যেও না। তাবারীর ব্যাখ্যা: উল্টো পায়ে পিছু হেঁটে যা পেছনে ফেলে এসেছ সেদিকে ফিরো না। বরং এগিয়ে যাও, ইমদূ, আল্লাহর আদেশের দিকে, সেই লোকদের দিকে যাদের সঙ্গে লড়াইয়ের হুকুম তিনি দিয়েছেন, কারণ ভূমিটা তিনি তোমাদের জন্য লিখে রেখেছেন। কুরতুবী দুটি অর্থ দেন। এক, আমার আনুগত্য আর জাব্বারদের সঙ্গে লড়াইয়ের হুকুম থেকে ফিরে যেও না। দুই, আল্লাহর আনুগত্য ছেড়ে নাফরমানির দিকে ফিরো না। তাঁর মতে অর্থ একই। ইবন কাসীর বলেন: জিহাদ থেকে পিছিয়ে যেও না।"
          },
          {
            "en": "Fa-tanqalibu khasirin: or you will return as losers, which at-Tabari glosses as disappointed and ruined. Does a man earn loss by not entering a land given to him, he asks? Yes, he answers, because Allah had commanded them to fight the disbelievers in it and made entry an obligation: they lost by abandoning the obligation of jihad, and by opposing His command when they told their prophet they would never enter. As-Sa'di names the losses differently: this world, through the victory missed, and the next, through reward lost and punishment earned.",
            "bn": "ফাতানকালিবূ খাসিরীন: তাহলে ক্ষতিগ্রস্ত হয়ে ফিরবে। তাবারীর ব্যাখ্যায়, ব্যর্থ আর ধ্বংসপ্রাপ্ত হয়ে। তারপর তিনি প্রশ্ন তোলেন, নিজেকে দেওয়া কোনো ভূমিতে না ঢুকলেই কি কেউ ক্ষতির যোগ্য হয়? তাঁর উত্তর, হ্যাঁ। আল্লাহ তাদের হুকুম দিয়েছিলেন সেখানকার কাফিরদের সঙ্গে লড়তে, আর প্রবেশ করাকে ফরয করেছিলেন। তারা ক্ষতিগ্রস্ত হলো জিহাদের ফরয ছেড়ে দিয়ে, আর নবীকে 'আমরা কখনো ঢুকব না' বলে আল্লাহর আদেশের বিরোধিতা করে। সা'দী ক্ষতির নাম দেন অন্যভাবে: দুনিয়াতে হাতছাড়া বিজয়, আখিরাতে হারানো সওয়াব আর নাফরমানির প্রাপ্য শাস্তি।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to 5:21 itself. Ibn Kathir, on 5:24, cites al-Bukhari's report from Abdullah ibn Mas'ud, and in Sahih al-Bukhari 4609 it reads: On the day of Badr, al-Miqdad said, \"O Allah's Messenger (ﷺ)! We do not say to you as the children of Israel said to Moses, 'Go you and your Lord and fight you two; we are sitting here,' but (we say), 'Proceed, and we are with you.'\" That seemed to delight Allah's Messenger (ﷺ) greatly. The word al-Miqdad chose, imdi, proceed, is the very verb at-Tabari uses for the opposite of turning back.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই সরাসরি ৫:২১-এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর ৫:২৪-এর আলোচনায় আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বুখারীর বর্ণনা আনেন। সহীহ বুখারী ৪৬০৯-এ তা এভাবে আছে: বদরের দিন মিকদাদ (রাঃ) বললেন, হে আল্লাহর রসূল ﷺ, বনী ইসরাঈল মূসাকে যেমন বলেছিল, তুমি আর তোমার রব যাও, তোমরা দুজন লড়াই করো, আমরা এখানে বসে রইলাম, আমরা আপনাকে তেমন বলি না। বরং আমরা বলি, এগিয়ে চলুন, আমরা আপনার সঙ্গে আছি। এতে আল্লাহর রসূল ﷺ যেন খুব খুশি হলেন। মিকদাদ (রাঃ) যে শব্দটি বেছে নিলেন, ইমদি, এগিয়ে চলুন, তাবারী পিছু হটার বিপরীতে ঠিক সেই ক্রিয়াটিই ব্যবহার করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men at the Gate",
          "bn": "ফটকের সামনে দুজন"
        },
        "p": [
          {
            "en": "The answer in 5:22 names the obstacle: inside is a people jabbarin, of overpowering strength, and we will never enter until they leave. Ibn Kathir gives their excuse as a strong, fierce people of great build whom they felt unable to face. Some commentaries carry much longer accounts of the inhabitants' size and the city's vastness; Ma'arif al-Qur'an calls the latter unusual statements. They are reports, not the verse, and nothing here rests on them.",
            "bn": "৫:২২ আয়াতের জবাবে বাধাটার নাম আছে: সেখানে আছে এক জাব্বার কওম, প্রবল শক্তিধর, ওরা বের না হওয়া পর্যন্ত আমরা কখনো ঢুকব না। ইবন কাসীর তাদের অজুহাতটা ব্যাখ্যা করেন এভাবে: বিশাল দেহের এক শক্তিশালী, হিংস্র জাতি, যাদের মোকাবিলার সাধ্য তারা নিজেদের মধ্যে দেখেনি। কোনো কোনো তাফসীরে সেখানকার লোকদের আকার আর শহরের বিশালতা নিয়ে অনেক লম্বা বিবরণ আছে। শহরের বিবরণগুলোকে মাআরিফুল কুরআন অস্বাভাবিক বর্ণনা বলেছে। এগুলো বর্ণনা মাত্র, আয়াত নয়, আর এ লেখার কিছুই এগুলোর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Then 5:23: two men among those who feared, whom Allah had favoured, said: enter upon them through the gate, for once you are in, you will prevail, and rely on Allah if you are believers. Ibn Kathir names them Yusha' son of Nun and Kalib son of Yufna, from Ibn Abbas, Mujahid, 'Ikrimah, as-Suddi and others; at-Tabari's second answer names the same two as having entered. Their counsel ties the command to trust in Allah, and Ibn Kathir notes that it did not help the people at all.",
            "bn": "তারপর ৫:২৩: যারা ভয় করত তাদের মধ্যে দুজন লোক, যাদের উপর আল্লাহ অনুগ্রহ করেছিলেন, বলল: ফটক দিয়ে ওদের উপর ঢুকে পড়ো, একবার ঢুকলেই তোমরা জয়ী হবে। আর তোমরা মু'মিন হলে আল্লাহর উপর ভরসা করো। ইবন কাসীর এই দুজনের নাম বলেন ইউশা ইবন নূন আর কালেব ইবন ইউফান্না, ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, সুদ্দী ও আরও অনেকের সূত্রে। তাবারীর দ্বিতীয় উত্তরেও প্রবেশকারী হিসেবে এই দুজনেরই নাম আছে। তাঁদের পরামর্শ আদেশটাকে আল্লাহর উপর ভরসার সঙ্গে জুড়ে দেয়। ইবন কাসীর জানান, এ উপদেশ কওমের কোনো কাজে আসেনি।"
          },
          {
            "en": "Musa (AS) carried the command faithfully, and the verses that follow show him turning to his Lord in prayer, with no fault laid on him. The refusal in 5:22 and 5:24 is conduct the verses describe, of one people at one moment. The verse describes what the text describes and licenses nothing against any living person or community. Nor does it settle any modern question of land or state: the commentators named places to explain where Musa's people were sent, and drew no map for later centuries. This article draws none either.",
            "bn": "মূসা (আঃ) আদেশটা বিশ্বস্তভাবে পৌঁছে দিয়েছেন। পরের আয়াতগুলোতে দেখা যায় তিনি দোয়া নিয়ে রবের দিকে ফিরছেন, আর তাঁর উপর কোনো দোষ চাপানো হয়নি। ৫:২২ আর ৫:২৪-এর অস্বীকৃতি একটি নির্দিষ্ট সময়ের একটি কওমের আচরণ, আয়াত যেভাবে বর্ণনা করেছে। আয়াত শুধু ততটুকুই বলে যতটুকু তার ভাষায় আছে, আর আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আধুনিক কোনো ভূমি বা রাষ্ট্রের প্রশ্নেরও মীমাংসা এ আয়াত করে না। মুফাসসিরগণ জায়গার নাম নিয়েছেন মূসা (আঃ)-এর কওমকে কোথায় পাঠানো হয়েছিল তা বোঝাতে। পরের শতাব্দীগুলোর জন্য কোনো মানচিত্র তাঁরা আঁকেননি। এ লেখাও আঁকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Facing Forward With What Is Given",
          "bn": "যা পেয়েছি তা নিয়ে সামনে"
        },
        "p": [
          {
            "en": "Begin where Musa (AS) began: with the favour already given. Before deciding that the next step is too hard, count what Allah has already placed in your hands: faith, people, means, years. A hard duty feels different when it arrives after gratitude; it reads as the continuation of a gift, not a demand from nowhere. Name the one thing you are putting off, and write beside it three things you were given that bear on it.",
            "bn": "শুরু করুন সেখান থেকে, মূসা (আঃ) যেখান থেকে শুরু করেছিলেন: আগেই পাওয়া নিয়ামত দিয়ে। পরের ধাপটাকে খুব কঠিন বলে রায় দেওয়ার আগে গুনে দেখুন আল্লাহ আপনার হাতে আগেই কী কী রেখেছেন: ঈমান, আপনজন, সামর্থ্য, জীবনের বছরগুলো। কঠিন দায়িত্ব শুকরিয়ার পরে এলে অন্যরকম লাগে। তখন তা হঠাৎ চাপানো দাবি মনে হয় না, মনে হয় এক দানেরই ধারাবাহিকতা। যে একটা কাজ পিছিয়ে রাখছেন তার নাম লিখুন, আর পাশে লিখুন এমন তিনটি নিয়ামত যা ওই কাজে লাগে।"
          },
          {
            "en": "Then look at which way you are facing. Qatada set this command beside prayer, and many of our own obligations share its shape: the prayer that keeps slipping, the debt not yet faced, the parent not yet visited, the repentance postponed until we feel ready. The verse calls retreat a loss in itself, in this world and the next as as-Sa'di reads it. Standing still at the edge is rarely neutral; most often we are already backing away without noticing.",
            "bn": "তারপর দেখুন আপনার মুখ কোন দিকে। কাতাদা এ আদেশকে নামাযের পাশে রেখেছিলেন, আর আমাদের অনেক দায়িত্বের চেহারাও তেমন। যে নামায বারবার ছুটে যায়, যে ঋণের মুখোমুখি এখনো হইনি, যে মা-বাবার কাছে এখনো যাইনি, যে তওবা রেখে দিয়েছি মন তৈরি হওয়ার অপেক্ষায়। আয়াত পিছু হটাকেই ক্ষতি বলেছে, সা'দীর পাঠে দুনিয়াতেও, আখিরাতেও। কিনারায় চুপচাপ দাঁড়িয়ে থাকা যতটা নিরপেক্ষ মনে হয়, আসলে ততটা নয়। বেশির ভাগ সময় টেরও পাই না, অথচ এরই মধ্যে পিছিয়ে যাচ্ছি।"
          },
          {
            "en": "Last, choose your voice. When the people of 5:22 hesitated, two men said go in through the gate and rely on Allah; at Badr al-Miqdad said proceed, and we are with you. Someone near you stands at a door of their own: a friend returning to prayer, a sibling leaving a habit. Be the voice that faces forward with them. And if you are the one at the door, ask Allah for the two men's reliance, and take one step through it this week.",
            "bn": "শেষে বেছে নিন, আপনার কণ্ঠ কেমন হবে। ৫:২২-এর লোকেরা যখন দ্বিধায়, দুজন মানুষ বলেছিলেন, ফটক দিয়ে ঢুকে পড়ো আর আল্লাহর উপর ভরসা করো। বদরে মিকদাদ (রাঃ) বলেছিলেন, এগিয়ে চলুন, আমরা আপনার সঙ্গে আছি। আপনার কাছেই কেউ নিজের এক দরজার সামনে দাঁড়িয়ে আছে: হয়তো এক বন্ধু আবার নামাযে ফিরছে, এক ভাই কোনো বদভ্যাস ছাড়তে চাইছে। তাদের পাশে সামনে-মুখী কণ্ঠ হোন। আর দরজার সামনে যদি আপনি নিজেই থাকেন, আল্লাহর কাছে ওই দুজনের মতো ভরসা চান, আর এ সপ্তাহেই একটা পা ভেতরে ফেলুন।"
          }
        ]
      }
    ]
  },
  "5:23": {
    "sections": [
      {
        "h": {
          "en": "Two Voices Against a Crowd",
          "bn": "ভিড়ের বিপরীতে দুটি কণ্ঠ"
        },
        "p": [
          {
            "en": "Qala rajulani mina alladhina yakhafuna an'ama Allahu 'alayhima: two men from among those who feared, whom Allah had favoured, said. The verse stands between two refusals. In 5:22 the people tell Musa (AS) that a people of overpowering strength holds the land and that they will not enter until it leaves; in 5:24 they repeat the refusal more harshly. Between the two, a pair of voices is allowed to speak, and the Qur'an records their words in full before the crowd answers.",
            "bn": "কালা রাজুলানি মিনাল্লাযীনা ইয়াখাফূনা আনআমাল্লাহু আলাইহিমা: যারা ভয় করত তাদের মধ্যে দুজন লোক, যাদের উপর আল্লাহ অনুগ্রহ করেছিলেন, বলল। আয়াতটি দাঁড়িয়ে আছে দুটি অস্বীকৃতির মাঝখানে। ৫:২২ আয়াতে কওম মূসা (আঃ)-কে জানিয়ে দেয়, ভূমিটা এক প্রবল শক্তিধর জাতির দখলে, তারা বের না হলে আমরা ঢুকব না। ৫:২৪ আয়াতে সেই অস্বীকৃতি ফিরে আসে আরও রূঢ় ভাষায়। এ দুইয়ের মাঝে দুজন মানুষকে কথা বলার সুযোগ দেওয়া হয়েছে। ভিড়ের জবাব আসার আগেই কুরআন তাঁদের পুরো কথাটা লিখে রেখেছে।"
          },
          {
            "en": "The verse has four parts. It names the speakers only as two men, with no names given. It describes them twice: they were of those who fear, and Allah had favoured them. It gives their counsel: enter upon them through the gate, for once you have entered it you will prevail. And it closes on a condition: upon Allah rely, if you are believers. The commentators work through each part in turn, and on two of them, who the men were and whom they feared, they do not all agree.",
            "bn": "আয়াতের চারটি অংশ। প্রথমত, বক্তাদের পরিচয় শুধু দুজন লোক, কোনো নাম নেই। দ্বিতীয়ত, তাঁদের দুটি বৈশিষ্ট্য: তাঁরা ভয়কারীদের অন্তর্ভুক্ত, আর আল্লাহ তাঁদের অনুগ্রহ করেছিলেন। তৃতীয়ত, তাঁদের পরামর্শ: ফটক দিয়ে ওদের উপর ঢুকে পড়ো, ঢুকলেই তোমরা জয়ী হবে। চতুর্থত, একটি শর্ত: মু'মিন হলে আল্লাহর উপরই ভরসা করো। মুফাসসিরগণ একে একে প্রতিটি অংশ খুলে দেখেছেন। তবে দুটি প্রশ্নে তাঁরা সবাই একমত নন: লোক দুজন কারা, আর তাঁরা কাকে ভয় করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by the Early Reporters",
          "bn": "পূর্বসূরিদের বর্ণনায় দুটি নাম"
        },
        "p": [
          {
            "en": "At-Tabari opens with a definite reading: this is Allah's report about the two righteous men of Musa's people, Yusha' ibn Nun and Kalib ibn Yafna, who kept faith with Musa (AS) in what he had charged them with. That charge was not to tell the Children of Israel what they had seen of the tyrants' fierce might and great size. He supports the names with chains from Mujahid, Ibn Abbas, as-Suddi, 'Atiyya, Qatada and ar-Rabi'. One of Mujahid's reports adds that the two were among the twelve chiefs of 5:12.",
            "bn": "তাবারী শুরুতেই নির্দিষ্ট করে বলেন: এ হলো মূসা (আঃ)-এর কওমের দুই নেককার লোক সম্পর্কে আল্লাহর সংবাদ, ইউশা ইবন নূন আর কালেব ইবন ইয়াফনা। মূসা (আঃ) তাঁদের যে দায়িত্ব দিয়েছিলেন, তাঁরা তা রক্ষা করেছিলেন। দায়িত্বটা ছিল এই: জাব্বারদের ভয়ংকর শক্তি আর বিশাল দেহের যা তাঁরা দেখে এসেছেন, বনী ইসরাঈলকে তা না জানানো। নাম দুটির পক্ষে তিনি মুজাহিদ, ইবন আব্বাস (রাঃ), সুদ্দী, আতিয়্যা, কাতাদা ও রবী'র সূত্রে বর্ণনা আনেন। মুজাহিদের একটি বর্ণনায় আরও আছে, এ দুজন ছিলেন ৫:১২ আয়াতে উল্লিখিত ১২ জন নকীবের অন্তর্ভুক্ত।"
          },
          {
            "en": "Two of these reports fill in the moment. In Mujahid's, the chiefs came back and each forbade his own tribe to fight, except these two, who urged the tribes to fight the tyrants; the people disobeyed the two and obeyed the rest. In Ibn Abbas's, through 'Ikrima, Musa (AS) told the chiefs to keep what they had seen to themselves, lest the camp lose heart; each went and told a relative or cousin, except these two, who kept it hidden. As-Suddi calls Yusha' Musa's young attendant and Kalib his relative by marriage.",
            "bn": "এর মধ্যে দুটি বর্ণনা মুহূর্তটাকে আরও স্পষ্ট করে। মুজাহিদের বর্ণনায়, নকীবরা ফিরে এসে প্রত্যেকে নিজের গোত্রকে যুদ্ধ থেকে বারণ করল। ব্যতিক্রম শুধু এ দুজন, তাঁরা গোত্রগুলোকে জাব্বারদের সঙ্গে লড়তে বললেন। লোকেরা এ দুজনের কথা অমান্য করে বাকিদের কথা মানল। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনায়, মূসা (আঃ) নকীবদের বললেন, যা দেখেছ তা গোপন রাখো, নইলে লোকেরা সাহস হারাবে। প্রত্যেকে গিয়ে কোনো আত্মীয় বা চাচাতো ভাইকে বলে দিল, শুধু এ দুজন গোপন রাখলেন। সুদ্দী ইউশাকে বলেন মূসা (আঃ)-এর তরুণ সহচর, আর কালেবকে তাঁর বৈবাহিক আত্মীয়।"
          },
          {
            "en": "Ibn Kathir introduces the same pair with the words it is said: Yusha' ibn Nun and Kalib ibn Yufna, as Ibn Abbas, Mujahid, 'Ikrima, 'Atiyya, as-Suddi, ar-Rabi' ibn Anas and others of the early and later generations stated. Al-Qurtubi, from Ibn Abbas and others, gives the same two, notes that Kalib's father's name is recorded in more than one form, and also places them among the twelve chiefs. These identifications come from the early generations of commentary. The verse itself leaves the two men unnamed.",
            "bn": "ইবন কাসীর একই দুজনের কথা আনেন 'বলা হয়' শব্দে: ইউশা ইবন নূন আর কালেব ইবন ইউফান্না। এ কথা বলেছেন ইবন আব্বাস (রাঃ), মুজাহিদ, ইকরিমা, আতিয়্যা, সুদ্দী, রবী' ইবন আনাস এবং পূর্ব ও পরের যুগের আরও অনেকে। কুরতুবীও ইবন আব্বাস (রাঃ) প্রমুখের সূত্রে এ দুজনের নাম দেন। তিনি জানান, কালেবের পিতার নাম একাধিক রূপে পাওয়া যায়, আর তিনিও তাঁদের ১২ জন নকীবের মধ্যে গণ্য করেন। এ পরিচয় এসেছে তাফসীরের প্রথম যুগের বর্ণনা থেকে। আয়াত নিজে লোক দুজনের নাম বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fear Left Unnamed",
          "bn": "ভয় আছে, কার ভয় বলা নেই"
        },
        "p": [
          {
            "en": "Yakhafun, they fear, has no object in the verse, and most commentators supply one: Allah. At-Tabari says Allah described the two as of those who fear Him and watch Him in His command and prohibition; al-Baghawi, as-Sa'di and the Muyassar gloss it the same way. Qatada used to say that in some readings the words ran yakhafuna Allaha, who fear Allah, and at-Tabari counts this as further support for naming the pair Yusha' and Kalib. Ibn Kathir puts it as fearing Allah's command and dreading His punishment.",
            "bn": "ইয়াখাফূন মানে তারা ভয় করে, কিন্তু কাকে, আয়াতে তা বলা নেই। বেশিরভাগ মুফাসসির শূন্য জায়গাটা পূরণ করেন আল্লাহ দিয়ে। তাবারী বলেন, আল্লাহ এ দুজনকে এমন লোকদের মধ্যে গণ্য করেছেন যারা তাঁকে ভয় করে এবং তাঁর আদেশ-নিষেধে তাঁকে সামনে রেখে চলে। বাগাভী, সা'দী আর মুয়াসসারের ব্যাখ্যাও একই। কাতাদা বলতেন, কোনো কোনো কিরাআতে শব্দগুলো ছিল ইয়াখাফূনাল্লাহ, অর্থাৎ যারা আল্লাহকে ভয় করে। তাবারী একে দেখেন এ দুজনকে ইউশা ও কালেব বলার পক্ষে আরেকটি সমর্থন হিসেবে। ইবন কাসীরের ভাষায়, তাঁরা আল্লাহর হুকুমকে ভয় করতেন আর তাঁর শাস্তির আশঙ্কা রাখতেন।"
          },
          {
            "en": "Al-Qurtubi lists other objects. His first gloss is that they feared the tyrants, and he gives Qatada's fear of Allah after it. Ad-Dahhak, in his account, held that the two lived in the tyrants' city and followed Musa's religion, so their fear was a natural fear of the Amalekites, lest their faith be discovered and they be put to trial; yet they trusted Allah. A further view he records is that they feared the weakness and cowardice of the Children of Israel. The single word holds fear of Allah, of the enemy, and of one's own side failing.",
            "bn": "কুরতুবী আরও কয়েকটি সম্ভাবনা তুলে ধরেন। তাঁর প্রথম ব্যাখ্যা, তাঁরা জাব্বারদের ভয় করতেন। কাতাদার মত, অর্থাৎ আল্লাহর ভয়, তিনি আনেন এর পরে। তাঁর উদ্ধৃতিতে দাহহাকের মত হলো, এ দুজন থাকতেন জাব্বারদের শহরে, অথচ ছিলেন মূসা (আঃ)-এর দ্বীনের অনুসারী। তাই আমালেকাদের প্রতি তাঁদের ভয় ছিল স্বভাবজাত: ঈমানের কথা ফাঁস হলে বিপদে পড়বেন। তবু তাঁরা আল্লাহর উপর আস্থা রেখেছিলেন। আরেকটি মত তিনি উল্লেখ করেন: তাঁরা ভয় পাচ্ছিলেন বনী ইসরাঈলের দুর্বলতা আর ভীরুতাকে। একটিমাত্র শব্দে তাই জায়গা পেয়েছে আল্লাহর ভয়, শত্রুর ভয়, আর নিজের পক্ষের ব্যর্থ হওয়ার ভয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the silence itself. The verse does not say whom they feared, and it takes the omission as a hint: there is only one Being in the world who deserves to be feared, since no one can bring the least benefit or cause any harm without His will. Once that is settled, it says, there is no need to settle it again. On this reading the description is complete as it stands, and the reader is left to supply the only object that fits.",
            "bn": "মাআরিফুল কুরআন এই নীরবতাকেই অর্থপূর্ণ মনে করে। তাঁরা কাকে ভয় করতেন, আয়াত বলেনি, আর এ না-বলাটাকে সে ইঙ্গিত হিসেবে পড়ে। গোটা জগতে ভয় পাওয়ার যোগ্য কেবল একজনই, কারণ তাঁর ইচ্ছা ছাড়া কেউ কারও সামান্য উপকার বা ক্ষতি করতে পারে না। কথাটা যখন আগে থেকেই মীমাংসিত, তখন নতুন করে বলার দরকার পড়ে না। এ পাঠে বর্ণনাটা যেমন আছে তেমনই পূর্ণ। যে একমাত্র নাম সেখানে বসে, পাঠক নিজেই তা বসিয়ে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yukhafun, the Lone Reading",
          "bn": "ইউখাফূন: একক কিরাআত"
        },
        "p": [
          {
            "en": "A second question is how the word was read. At-Tabari reports that the reciters of the Hijaz, Iraq and Syria read yakhafun, with the ya' opened: those who fear. Sa'id ibn Jubayr is reported to have read yukhafun, with the ya' closed: those who are feared. At-Tabari gives the chain for this and remarks within it that one narrator is not known to have heard from the man he reports from. Al-Qurtubi names Mujahid alongside Ibn Jubayr for the closed reading.",
            "bn": "দ্বিতীয় প্রশ্ন, শব্দটি পড়া হয়েছে কীভাবে। তাবারী জানান, হিজায, ইরাক ও শামের কারীরা পড়েছেন ইয়াখাফূন, ইয়া-তে যবর দিয়ে: যারা ভয় করে। সাঈদ ইবন জুবাইর সম্পর্কে বর্ণিত, তিনি পড়তেন ইউখাফূন, ইয়া-তে পেশ দিয়ে: যাদের ভয় করা হয়। তাবারী এ বর্ণনার সনদ দেন, আর সনদের ভেতরেই মন্তব্য করেন, একজন বর্ণনাকারী যাঁর কাছ থেকে বর্ণনা করছেন, তাঁর কাছ থেকে শুনেছেন বলে জানা নেই। কুরতুবী পেশওয়ালা পাঠে ইবন জুবাইরের সঙ্গে মুজাহিদের নামও উল্লেখ করেন।"
          },
          {
            "en": "The closed reading changes who the two men were. Al-Baghawi reports Sa'id saying they were of the tyrants, had accepted Islam and followed Musa (AS). At-Tabari carries something similar from Ibn Abbas, through 'Ali ibn Abi Talha: the two were people of the city who became Muslim and followed Musa and Harun (AS). On this reading, at-Tabari notes, none of the twelve chiefs kept the secret. Al-Qurtubi says the closed reading strengthens the view that the two were not of Musa's people. Ibn Kathir gives it a different sense: men held in awe and standing among people.",
            "bn": "পেশওয়ালা পাঠে বদলে যায় লোক দুজনের পরিচয়। বাগাভী সাঈদের কথা উদ্ধৃত করেন: তাঁরা ছিলেন জাব্বারদেরই লোক, ইসলাম গ্রহণ করে মূসা (আঃ)-এর অনুসরণ করেছিলেন। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে প্রায় একই কথা আনেন: এ দুজন ছিলেন সেই শহরের বাসিন্দা, মুসলিম হয়ে মূসা ও হারূন (আঃ)-এর অনুসারী হয়েছিলেন। তাবারী লক্ষ করেন, এ পাঠ অনুযায়ী ১২ জন নকীবের কেউই গোপন কথা গোপন রাখেননি। কুরতুবী বলেন, পেশওয়ালা পাঠ এ মতকে জোরালো করে যে তাঁরা মূসা (আঃ)-এর কওমের লোক ছিলেন না। ইবন কাসীর এর আরেক অর্থ দেন: মানুষের মধ্যে প্রভাব ও মর্যাদার অধিকারী দুজন, যাদের সবাই সমীহ করত।"
          },
          {
            "en": "At-Tabari decides between the readings and gives his reasons. The opened reading is preferred, he says, because the reciters of the great cities agreed on it; what spreads widely among them is a proof not to be opposed, while what one reciter has alone may contain error or oversight. He adds the agreement of the authorities that the two were companions of Musa (AS) from the Children of Israel, Yusha' and Kalib. Al-Qurtubi, al-Baghawi and Ibn Kathir record the closed reading without weighing it. Both are set down here as they set them down.",
            "bn": "দুই পাঠের মধ্যে তাবারী নিজে একটি বেছে নেন, কারণও বলেন। তাঁর মতে যবরওয়ালা পাঠ অগ্রগণ্য, কেননা বড় বড় শহরের কারীরা এতে একমত। যে পাঠ তাঁদের মধ্যে ব্যাপকভাবে প্রচলিত, তা এমন দলিল যার বিরোধিতা চলে না। আর একজন কারী একা যা পড়েন, তাতে ভুল বা অসাবধানতা থাকতে পারে। সঙ্গে তিনি যোগ করেন বিজ্ঞজনদের ঐকমত্য: এ দুজন বনী ইসরাঈলের লোক, মূসা (আঃ)-এর সঙ্গী, ইউশা ও কালেব। কুরতুবী, বাগাভী আর ইবন কাসীর পেশওয়ালা পাঠ উল্লেখ করেছেন, কোনো পাল্লায় না মেপে। তাঁরা যেভাবে রেখেছেন, এখানেও দুটিকে সেভাবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Favour That Held Them",
          "bn": "যে অনুগ্রহ তাঁদের অটল রাখল"
        },
        "p": [
          {
            "en": "An'ama Allahu 'alayhima: Allah had favoured them. At-Tabari reads the favour as obedience: Allah favoured them with obeying Him by obeying Musa (AS), and with holding back from spreading among the Children of Israel what they had seen of the tyrants, as the other chiefs did. He records two further readings: Sahl ibn 'Ali's, that the favour was fear itself, and ad-Dahhak's, that it was guidance, so they kept Musa's religion inside the tyrants' city. Al-Baghawi names success and protection; al-Qurtubi, Islam, or certainty and righteousness.",
            "bn": "আনআমাল্লাহু আলাইহিমা: আল্লাহ তাঁদের অনুগ্রহ করেছিলেন। তাবারীর কাছে এ অনুগ্রহ হলো আনুগত্য। মূসা (আঃ)-এর আনুগত্যের ভেতর দিয়ে তাঁরা আল্লাহর আনুগত্য করেছেন। জাব্বারদের যা দেখে এসেছিলেন, তা বনী ইসরাঈলের মধ্যে ছড়ানো থেকে বিরত থেকেছেন, যদিও অন্য নকীবরা ছড়িয়ে দিয়েছিল। তিনি আরও দুটি মত উল্লেখ করেন। সাহল ইবন আলীর মতে অনুগ্রহটা ছিল ভয় নিজেই। দাহহাকের মতে হিদায়াত, যার ফলে জাব্বারদের শহরে থেকেও তাঁরা মূসা (আঃ)-এর দ্বীনে ছিলেন। বাগাভীর মতে তাওফীক আর গুনাহ থেকে হেফাজত। কুরতুবীর মতে ইসলাম, অথবা ইয়াকীন ও নেককারি।"
          },
          {
            "en": "As-Sa'di gives the fullest list: success, and a word of truth in a place that needed words like theirs, with patience and certainty. On his reading, part of the favour was the sentence itself, spoken when it was needed. Ma'arif al-Qur'an draws a wider lesson. The chiefs had the same faculties and the same company of Musa (AS), yet all slipped but these two. Guidance, it says, does not rest on one's own strengths; it is a reward from Allah, though effort is a condition of deserving it.",
            "bn": "সবচেয়ে বিস্তারিত তালিকা দেন সা'দী: তাওফীক, আর এমন জায়গায় হক কথা বলার সামর্থ্য, যেখানে ঠিক এমন কথারই প্রয়োজন ছিল। সঙ্গে সবর আর ইয়াকীন। তাঁর পাঠে অনুগ্রহের একটা অংশ ছিল কথাটা নিজেই, প্রয়োজনের মুহূর্তে উচ্চারিত। মাআরিফুল কুরআন এখান থেকে আরও বড় শিক্ষা টানে। নকীবদের সবার ছিল একই রকম শক্তি-সামর্থ্য, একই মূসা (আঃ)-এর সাহচর্য। তবু এ দুজন ছাড়া সবাই পিছলে গেল। তার মতে হিদায়াত নিজের যোগ্যতার উপর দাঁড়িয়ে থাকে না। তা আল্লাহর দেওয়া পুরস্কার, তবে সে পুরস্কারের যোগ্য হতে চেষ্টা ও আমল শর্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Gate, Then Victory",
          "bn": "একটি ফটক, তারপর বিজয়"
        },
        "p": [
          {
            "en": "Udkhulu 'alayhimu al-bab: enter upon them through the gate. Mujahid, in at-Tabari, takes al-bab as the town of the tyrants, as al-Baghawi also does, and at-Tabari glosses: enter the gate of their city, for Allah is with you and will help you. As-Sa'di is plainer still: nothing stands between you and victory except resolving against them and entering through the gate. The Muyassar adds that they were to enter akhdhan bil-asbab, taking hold of the means.",
            "bn": "উদখুলূ আলাইহিমুল বাব: ফটক দিয়ে ওদের উপর ঢুকে পড়ো। তাবারীর উদ্ধৃতিতে মুজাহিদ বাব বলতে বোঝান জাব্বারদের জনপদ, বাগাভীও তা-ই বলেন। তাবারীর ব্যাখ্যা: ওদের শহরের ফটক দিয়ে ঢোকো, আল্লাহ তোমাদের সঙ্গে আছেন, তিনিই তোমাদের সাহায্য করবেন। সা'দী আরও সরাসরি: তোমাদের আর বিজয়ের মাঝে বাধা শুধু এটুকু, দৃঢ় সংকল্প নিয়ে ফটক দিয়ে ঢুকে পড়া। মুয়াসসার যোগ করে, তাদের ঢুকতে হতো আখযান বিল-আসবাব, অর্থাৎ উপায়-উপকরণ হাতে নিয়ে।"
          },
          {
            "en": "How could two men promise fa-innakum ghalibun, you will prevail? Al-Baghawi gives two grounds together: Allah fulfils His promise, and, in the two men's voice, we have seen them, their bodies great and their hearts weak, so do not fear them. Al-Qurtubi has the same picture, then allows that they may have spoken in trust of Allah's promise. Ma'arif al-Qur'an keeps both: a close reading of the enemy, or faith in the decree they had heard from Musa (AS).",
            "bn": "ফা-ইন্নাকুম গালিবূন, তোমরা জয়ী হবে: দুজন মানুষ এত নিশ্চিত হয়ে কথা দিলেন কীভাবে? বাগাভী একসঙ্গে দুটি কারণ দেন। এক, আল্লাহ তাঁর ওয়াদা পূরণ করেন। দুই, তাঁদের নিজেদের মুখে: আমরা ওদের দেখেছি, ওদের দেহ বিশাল, কিন্তু অন্তর দুর্বল, ওদের ভয় পেয়ো না। কুরতুবীর কাছেও একই ছবি, তবে তিনি আরেকটি সম্ভাবনা রাখেন: হয়তো তাঁরা কথাটা বলেছিলেন আল্লাহর ওয়াদার উপর ভরসা করে। মাআরিফুল কুরআন দুটিই রাখে: শত্রুকে কাছ থেকে যাচাই করা, অথবা মূসা (আঃ)-এর মুখে শোনা আল্লাহর ফয়সালায় পূর্ণ বিশ্বাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Reliance Placed First",
          "bn": "ভরসা সবার আগে"
        },
        "p": [
          {
            "en": "Wa 'ala Allahi fa-tawakkalu: and upon Allah rely. Upon Allah comes before the verb, and the Muyassar renders it upon Allah alone. Having told them to enter, says as-Sa'di, the two men gave them the strongest of all equipment, since reliance on Allah at such a moment eases the matter and brings victory. He draws from it that reliance is obligatory, and that a servant's reliance matches his faith. At-Tabari reads if you are believers as: if you believe your prophet's report of victory, and that your Lord can keep His promise.",
            "bn": "ওয়া আলাল্লাহি ফাতাওয়াক্কালূ: আর আল্লাহর উপরই ভরসা করো। আল্লাহর উপর কথাটা এসেছে ক্রিয়ার আগে, আর মুয়াসসার এর অর্থ করে: একমাত্র আল্লাহর উপর। সা'দী বলেন, ঢুকে পড়ার কথা বলার পর দুজন তাদের হাতে তুলে দিলেন সবচেয়ে মজবুত হাতিয়ার। কারণ এমন মুহূর্তে আল্লাহর উপর ভরসা কাজ সহজ করে, শত্রুর বিরুদ্ধে বিজয় আনে। তিনি এখান থেকে দুটি কথা বের করেন: ভরসা করা ফরজ, আর বান্দার ভরসা হয় তার ঈমানের মাপে। তাবারী 'মু'মিন হলে' কথাটার অর্থ করেন: নবী তোমাদের বিজয়ের যে খবর দিয়েছেন তা যদি বিশ্বাস করো, আর বিশ্বাস করো যে তোমাদের রব তাঁর ওয়াদা রাখতে সক্ষম।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to 5:23 itself. A general narration, not attached to the verse, joins reliance to going out. In Jami' at-Tirmidhi 2344, 'Umar ibn al-Khattab narrated that the Messenger of Allah ﷺ said: \"If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.\" At-Tirmidhi grades it hasan sahih. The bird relies, and still leaves the nest.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই ৫:২৩ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, কিন্তু ভরসার সঙ্গে বেরিয়ে পড়াকে জুড়ে দেয়। জামে তিরমিযী ২৩৪৪-এ উমর ইবনুল খাত্তাব (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তবে তিনি তোমাদের রিযিক দিতেন যেভাবে পাখিকে রিযিক দেওয়া হয়: সকালে সে খালি পেটে বের হয়, আর সন্ধ্যায় ফেরে ভরা পেটে।\" তিরমিযী একে হাসান সহীহ বলেছেন। পাখি ভরসা করে, তবু বাসা ছেড়ে বেরোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered With Stones",
          "bn": "জবাবে পাথর"
        },
        "p": [
          {
            "en": "The counsel was refused. Al-Qurtubi records, on the view that the two were Musa's own people, that the Children of Israel wanted to stone them, saying: shall we believe you two and leave the word of ten? Al-Baghawi likewise says they wanted to stone them and disobeyed them. At-Tabari carries a longer account from Ibn Ishaq, from people of knowledge of the earlier scripture, in which Yusha' and Kalib tore their garments and told the assembly not to fear the land's people, for Allah was with them. That is a report from the earlier scripture's people, not from the Prophet ﷺ.",
            "bn": "পরামর্শটা প্রত্যাখ্যাত হলো। কুরতুবী উল্লেখ করেন, যাঁরা এ দুজনকে মূসা (আঃ)-এর নিজের কওমের লোক বলেন, তাঁদের মতে বনী ইসরাঈল তাঁদের পাথর মারতে চেয়েছিল। তারা বলেছিল: তোমাদের দুজনের কথা মেনে নেব, আর ১০ জনের কথা ফেলে দেব? বাগাভীও বলেন, লোকেরা তাঁদের পাথর মারতে চেয়েছিল এবং তাঁদের কথা অমান্য করেছিল। তাবারী আরও দীর্ঘ একটি বিবরণ আনেন ইবন ইসহাকের সূত্রে, যিনি তা নিয়েছেন পূর্ববর্তী কিতাবের জ্ঞানীদের কাছ থেকে। সেখানে ইউশা আর কালেব নিজেদের কাপড় ছিঁড়ে ফেলেন এবং সমবেত লোকদের বলেন, ওই ভূমির লোকদের ভয় কোরো না, আল্লাহ আমাদের সঙ্গে আছেন। এ বর্ণনা পূর্ববর্তী কিতাবের লোকদের, নবী ﷺ থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When You Are One of Two",
          "bn": "যখন আপনি দুজনের একজন"
        },
        "p": [
          {
            "en": "Musa (AS) delivered the command he had been given, and nothing in these verses lays a fault on him; the two men's counsel supports his and does not correct it. The verse describes what the text describes, the conduct of one people at one moment and the counsel of two of them, and it licenses nothing against any living person or community. Nothing here is a ruling about any modern people, land or war.",
            "bn": "মূসা (আঃ) তাঁকে দেওয়া আদেশ পৌঁছে দিয়েছেন, আর এ আয়াতগুলোর কোথাও তাঁর উপর কোনো দোষ চাপানো হয়নি। দুজনের পরামর্শ তাঁর কথাকে সমর্থন করে, সংশোধন করে না। আয়াত শুধু ততটুকুই বলে যতটুকু তার ভাষায় আছে: একটি নির্দিষ্ট সময়ে একটি কওমের আচরণ, আর তাদের মধ্যকার দুজনের পরামর্শ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। আধুনিক কোনো জাতি, ভূমি বা যুদ্ধ নিয়েও এখানে কোনো ফয়সালা নেই।"
          },
          {
            "en": "For a reader, the verse is about where fear sits and when to speak. The two men saw the strength the others saw; on most readings they feared Allah, and that fear made the other one smaller. Name one duty you keep postponing because of what stands inside it, and take the first step through its gate relying on Allah. And if you are one of two in a room backing away from something right, say the true sentence plainly, without contempt for anyone, and leave the outcome with Allah.",
            "bn": "পাঠকের জন্য আয়াতের কথা দুটি: ভয় কোথায় রাখবেন, আর কখন মুখ খুলবেন। অন্যরা যে শক্তি দেখেছিল, এ দুজনও তা-ই দেখেছিলেন। বেশিরভাগ ব্যাখ্যায় তাঁদের ভয় ছিল আল্লাহর, আর সে ভয় অন্য ভয়টাকে ছোট করে দিয়েছিল। এমন একটি দায়িত্বের নাম লিখুন, যা ভেতরের কোনো বাধার ভয়ে আপনি পিছিয়ে রাখছেন। তারপর আল্লাহর উপর ভরসা করে তার ফটকের দিকে প্রথম পা বাড়ান। আর কোনো ঘরে সবাই যদি ন্যায্য কাজ থেকে পিছিয়ে যায়, আর আপনি হন দুজনের একজন, তবে সত্য কথাটা সোজাসুজি বলুন, কাউকে তুচ্ছ না করে। ফলাফল আল্লাহর হাতে ছেড়ে দিন।"
          }
        ]
      }
    ]
  },
  "5:25-26": {
    "sections": [
      {
        "h": {
          "en": "At the Blessed Land's Door",
          "bn": "বরকতময় ভূমির দরজায়"
        },
        "p": [
          {
            "en": "The passage begins at 5:20, where Musa (AS) reminds his people of Allah's favour: prophets appointed among them, kingship given to them, gifts given to no one else in the worlds. In 5:21 he commands them to enter the blessed land Allah has assigned to them and not to turn back. 5:22 is their refusal: a people of tyrannical strength are inside, and we will never enter until they leave. In 5:23 two men who feared Allah urge them to go in through the gate and to rely on Allah. 5:24 is the final answer: go, you and your Lord, and fight; we are staying right here.",
            "bn": "অংশটি শুরু ৫:২০ আয়াতে, যেখানে মূসা (আঃ) তাঁর সম্প্রদায়কে আল্লাহর নিয়ামত মনে করিয়ে দেন: তাদের মধ্যে নবী দেওয়া হয়েছে, তাদের বাদশাহ করা হয়েছে, আর এমন কিছু দেওয়া হয়েছে যা দুনিয়ার আর কাউকে দেওয়া হয়নি। ৫:২১ আয়াতে তিনি হুকুম দেন, আল্লাহ তোমাদের জন্য যে পবিত্র ভূমি নির্ধারণ করেছেন তাতে ঢোকো, পিছু হটো না। ৫:২২ আয়াত তাদের অস্বীকার: ভেতরে ভয়ানক শক্তিধর এক জাতি আছে, তারা বেরিয়ে না যাওয়া পর্যন্ত আমরা কখনো ঢুকব না। ৫:২৩ আয়াতে আল্লাহভীরু দুজন মানুষ তাদের বলেন, দরজা দিয়ে ঢুকে পড়ো, আর আল্লাহর ওপর ভরসা করো। ৫:২৪ আয়াত শেষ জবাব: তুমি আর তোমার রব গিয়ে যুদ্ধ করো, আমরা এখানেই বসে রইলাম।"
          },
          {
            "en": "5:25 and 5:26 are what follows that sentence: the prophet's prayer and his Lord's reply. Musa (AS) says he has power over no one but himself and his brother, and asks Allah to part them from the defiantly disobedient people. Allah says the land is forbidden to them for forty years of wandering, and tells Musa not to grieve over them. Then 5:27 turns to the two sons of Adam (AS). The surah is Madinan, and the passage sits just after 5:19's address to the People of the Book: the first listeners were a community being shown what happened to an earlier one at the edge of a promise.",
            "bn": "ওই বাক্যের পরে যা আসে সেটাই ৫:২৫ ও ৫:২৬ আয়াত: নবীর দোয়া আর তাঁর রবের জবাব। মূসা (আঃ) বলেন, নিজের আর নিজের ভাইয়ের ওপর ছাড়া কারও ওপর তাঁর ক্ষমতা নেই, আর আল্লাহর কাছে চান, এই অবাধ্য সম্প্রদায় থেকে আমাদের আলাদা করে দিন। আল্লাহ বলেন, ভূমিটি তাদের জন্য চল্লিশ বছরের উদভ্রান্তিতে নিষিদ্ধ; আর মূসাকে বলেন, তাদের জন্য শোক কোরো না। এরপর ৫:২৭ আয়াত আদম (আঃ)-এর দুই পুত্রের দিকে ফেরে। সূরাটি মাদানি, আর অংশটি বসেছে ৫:১৯ আয়াতে আহলে কিতাবকে সম্বোধনের ঠিক পরে। তাই প্রথম শ্রোতারা ছিল এমন এক সমাজ, যাদের দেখানো হচ্ছিল ওয়াদার দোরগোড়ায় আগের এক সমাজের কী হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden, Wandering, and Grief",
          "bn": "নিষিদ্ধ, উদভ্রান্ত, আর শোক"
        },
        "p": [
          {
            "en": "The land Allah had assigned to them in 5:21, with the verb kataba, wrote, becomes in 5:26 muharramah, forbidden, from the root h-r-m that gives haram and the Sacred House. Same land, two verbs: what was written for them is now placed beyond their reach. Then yatihun, they wander, from t-y-h, to move without direction, lost. The verb occurs only here in the Quran, and it is from this word that the commentators name the wilderness at-Tih. The wandering is not a journey toward anything; it is movement with the destination withheld.",
            "bn": "৫:২১ আয়াতে যে ভূমি আল্লাহ তাদের জন্য নির্ধারণ করেছিলেন, কাতাবা, লিখে দিয়েছিলেন, সেই ভূমিই ৫:২৬ আয়াতে হয়ে যায় মুহাররামা, নিষিদ্ধ। শব্দটি হ-র-ম ধাতু থেকে, যা থেকে হারাম আর হারাম শরীফ শব্দও এসেছে। একই ভূমি, দুই ক্রিয়া: যা তাদের জন্য লেখা ছিল, তা এখন তাদের নাগালের বাইরে। তারপর ইয়াতীহূন, তারা ঘুরে বেড়ায়, ত-ই-হ ধাতু থেকে, যার অর্থ দিশাহীন চলা, পথ হারানো। ক্রিয়াটি কুরআনে কেবল এখানেই এসেছে, আর এই শব্দ থেকেই মুফাসসিররা প্রান্তরটির নাম দেন আত-তীহ। এই ঘোরাঘুরি কোনো গন্তব্যের দিকে যাত্রা নয়; গন্তব্য আটকে রেখে চলা।"
          },
          {
            "en": "Arba'ina sanah, forty years, stands between the two verbs, and at-Tabari records that the grammarians attach it either way: the land is forbidden for forty years, or they will wander for forty years. Then fa-la ta'sa, so do not grieve, from the root a-s-y, sorrow over what is lost. These three words appear in only one other place, 5:68, where they are said to the Prophet ﷺ about the disbelieving people. Two prophets, the same three words, at the same moment: after the message has been delivered and refused.",
            "bn": "আরবা'ঈনা সানা, চল্লিশ বছর, দাঁড়িয়ে আছে দুই ক্রিয়ার মাঝখানে। আত-তাবারী লেখেন, ব্যাকরণবিদরা একে দুই দিকেই জুড়েছেন: ভূমি চল্লিশ বছর নিষিদ্ধ, কিংবা তারা চল্লিশ বছর ঘুরে বেড়াবে। তারপর ফা-লা তা'সা, কাজেই শোক কোরো না, আ-স-ই ধাতু থেকে, যা হারিয়ে গেছে তার জন্য দুঃখ। এই তিনটি শব্দ কুরআনে আর মাত্র এক জায়গায় আছে, ৫:৬৮ আয়াতে, যেখানে কাফির সম্প্রদায় নিয়ে নবী ﷺ-কে বলা হয়েছে। দুই নবী, একই তিনটি শব্দ, একই মুহূর্তে: বাণী পৌঁছে দেওয়ার পর, আর তা প্রত্যাখ্যাত হওয়ার পর।"
          },
          {
            "en": "Musa's own words in 5:25 carry two more. La amliku, I do not possess, from m-l-k, the root of ownership and kingship: the prophet who had just reminded his people that they were made kings now says the only thing he rules is himself and his brother. And fa-fruq baynana, from f-r-q, which the lexicons give as both separating and deciding, the root of furqan. Ibn Kathir glosses the prayer as judge between us and them, beside the plainer reading part us from them. The prayer asks, at once, for a distance and for a verdict.",
            "bn": "৫:২৫ আয়াতে মূসা (আঃ)-এর নিজের কথায় আরও দুটো শব্দ। লা আমলিকু, আমার অধিকারে নেই, ম-ল-ক ধাতু থেকে, যা মালিকানা আর বাদশাহির ধাতু। যে নবী এইমাত্র সম্প্রদায়কে মনে করিয়েছেন যে তাদের বাদশাহ করা হয়েছিল, তিনিই এখন বলছেন, তাঁর শাসনে আছে কেবল তিনি নিজে আর তাঁর ভাই। আর ফা-ফরুক্ব বাইনানা, ফ-র-ক্ব ধাতু থেকে, অভিধানে যার অর্থ আলাদা করাও, ফয়সালা করাও; ফুরকান শব্দের ধাতু। ইবনে কাসীর দোয়াটির ব্যাখ্যা করেন, আমাদের ও তাদের মধ্যে ফয়সালা করে দিন; পাশাপাশি সহজ পাঠটিও রাখেন, আমাদের তাদের থেকে আলাদা করে দিন। দোয়াটি একসঙ্গে চাইছে দূরত্ব আর রায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Punishment That Fed Them",
          "bn": "যে শাস্তি তাদের খাওয়াল"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the forty years as a punishment for the refusal, and then reads the other surahs into it: it was in this wilderness that the cloud shaded them, manna and quails came down, and water was struck from the rock. The people who would not walk through a gate were carried for a generation by provision they did nothing to earn. He also records the reports that the generation which refused died in the wilderness, and that the entry was made by their children; he gives these as reports, and the Quran itself does not say how the forty years ended.",
            "bn": "ইবনে কাসীর চল্লিশ বছরকে পড়েন অস্বীকারের শাস্তি হিসেবে, তারপর অন্য সূরার আয়াতগুলো এর সঙ্গে মিলিয়ে পড়েন: এই প্রান্তরেই মেঘ তাদের ছায়া দিয়েছিল, মান্না ও সালওয়া নেমেছিল, পাথর থেকে পানি বেরিয়েছিল। যারা হেঁটে একটা দরজা দিয়ে ঢুকতে রাজি হয়নি, এক প্রজন্ম ধরে তারা টিকে রইল এমন রিযিকে, যা পেতে তারা কিছুই করেনি। তিনি সেই বর্ণনাগুলোও লেখেন, যেখানে বলা হয় অস্বীকারকারী প্রজন্মটি প্রান্তরেই মারা যায়, আর ভূমিতে ঢোকে তাদের সন্তানরা। এগুলো তিনি বর্ণনা হিসেবেই দেন; চল্লিশ বছর কীভাবে শেষ হলো, কুরআন নিজে তা বলেনি।"
          },
          {
            "en": "as-Sa'di draws the proportion between fault and sentence: they refused to enter, so entry was withheld, and what they had called impossible became forbidden. He reads the closing clause as Allah's consolation to His prophet, that the people had earned what came to them and that Musa (AS) had no share in it. ar-Razi takes the same clause the same way, a comfort addressed to Musa. The commentators differ about how Musa's own life ended in relation to the forty years, and the sound hadith below is the safest thing to say about it.",
            "bn": "আস-সা'দী অপরাধ আর রায়ের অনুপাতটা দেখান: তারা ঢুকতে অস্বীকার করেছিল, তাই ঢোকা আটকে গেল; যাকে তারা অসম্ভব বলেছিল, তা হয়ে গেল নিষিদ্ধ। শেষ বাক্যাংশকে তিনি পড়েন নবীর প্রতি আল্লাহর সান্ত্বনা হিসেবে: লোকেরা যা পেয়েছে তা নিজেরাই কামিয়েছে, তাতে মূসা (আঃ)-এর কোনো অংশ নেই। আর-রাযীও বাক্যাংশটি একই ভাবে নেন, মূসার উদ্দেশে দেওয়া সান্ত্বনা। চল্লিশ বছরের হিসাবে মূসা (আঃ)-এর নিজের জীবন কীভাবে শেষ হলো, তা নিয়ে মুফাসসিররা একমত নন; নিচের সহীহ হাদিসটাই এ বিষয়ে সবচেয়ে নিরাপদ কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "We Will Not Say That",
          "bn": "আমরা তা বলব না"
        },
        "p": [
          {
            "en": "The hadith the classical tafsir attaches to this passage was spoken at Badr. al-Bukhari relates from Abdullah ibn Mas'ud (RA) that al-Miqdad (RA) said to the Prophet ﷺ: we will not say to you as the people of Musa said to Musa, go, you and your Lord, and fight, for we are sitting here; rather we will fight on your right and on your left, in front of you and behind you. Ibn Mas'ud said he saw the Prophet's ﷺ face light up at the words. 5:24 was already known well enough in Madinah to be quoted as the thing a believer refuses to repeat.",
            "bn": "এই অংশের সঙ্গে ক্লাসিক্যাল তাফসীর যে হাদিস জুড়ে দেয়, তা বলা হয়েছিল বদরে। বুখারী আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে বর্ণনা করেন, মিকদাদ (রাঃ) নবী ﷺ-কে বলেছিলেন: মূসার সম্প্রদায় মূসাকে যা বলেছিল, আমরা আপনাকে তা বলব না, যে তুমি আর তোমার রব গিয়ে যুদ্ধ করো, আমরা এখানে বসে থাকব; বরং আমরা লড়ব আপনার ডানে ও বাঁয়ে, সামনে ও পেছনে। ইবনে মাসউদ (রাঃ) বলেন, এই কথায় তিনি নবী ﷺ-এর মুখ উজ্জ্বল হয়ে উঠতে দেখেছেন। ৫:২৪ আয়াত তখনই মদীনায় এতটা পরিচিত ছিল যে মুমিন যা বলতে অস্বীকার করে, সেটা বোঝাতে তা উদ্ধৃত করা যেত।"
          },
          {
            "en": "A second narration touches the end of the story. In Sahih Muslim 2372 the Prophet ﷺ narrates that when the angel of death came to Musa (AS), and after the choice offered to him, Musa chose to die then and asked Allah to bring him near the Holy Land, a stone's throw from it. The narration ends with the Prophet ﷺ saying that were he there, he would show them the grave, beside the road, at the red sand-hill. The prophet who prayed in 5:25 to be parted from the disobedient people ended a stone's throw from the land they had refused, and no closer.",
            "bn": "দ্বিতীয় একটি বর্ণনা কাহিনীর শেষটা ছুঁয়ে যায়। সহীহ মুসলিম ২৩৭২-এ নবী ﷺ বলেন, মৃত্যুর ফেরেশতা মূসা (আঃ)-এর কাছে এলে, আর তাঁকে বেছে নেওয়ার সুযোগ দেওয়া হলে, মূসা তখনই মৃত্যু বেছে নেন, আর আল্লাহর কাছে চান তাঁকে পবিত্র ভূমির কাছে, এক পাথর ছোড়া দূরত্বে নিয়ে যেতে। বর্ণনা শেষ হয় নবী ﷺ-এর এই কথায়: আমি সেখানে থাকলে তোমাদের তাঁর কবরটা দেখিয়ে দিতাম, রাস্তার পাশে, লাল বালিয়াড়ির কাছে। যে নবী ৫:২৫ আয়াতে অবাধ্য সম্প্রদায় থেকে আলাদা হতে চেয়েছিলেন, তাঁর জীবন শেষ হলো সেই ভূমি থেকে এক পাথর ছোড়া দূরত্বে, যে ভূমিতে ঢুকতে তারা অস্বীকার করেছিল। এর চেয়ে কাছে তিনি যাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Wilderness Elsewhere",
          "bn": "অন্য সূরায় একই প্রান্তর"
        },
        "p": [
          {
            "en": "2:57 describes the wilderness from the side of mercy: We shaded you with clouds and sent down to you manna and quails, and then adds that they wronged only themselves. 7:160 gives the same shade and the same food together with the twelve springs from the rock, so that the provision of the Tih is told twice, both times without a word of the sentence that put them there. Read beside 5:26, the two verses show a punishment whose every day was also fed.",
            "bn": "২:৫৭ আয়াত প্রান্তরের কথা বলে রহমতের দিক থেকে: আমি মেঘ দিয়ে তোমাদের ছায়া দিলাম, তোমাদের কাছে মান্না ও সালওয়া পাঠালাম; আর যোগ করে, তারা জুলুম করেছিল কেবল নিজেদের ওপর। ৭:১৬০ আয়াত একই ছায়া, একই খাবারের সঙ্গে পাথর থেকে বারোটি ঝর্নার কথাও বলে। তাই তীহের রিযিকের কথা কুরআনে দুবার এসেছে, আর দুবারই যে রায়ের কারণে তারা সেখানে গিয়ে পড়েছিল, তার একটি শব্দও নেই। ৫:২৬ আয়াতের পাশে পড়লে দুটো আয়াত দেখায় এমন এক শাস্তি, যার প্রতিটি দিনেও তাদের খাবার জুটেছে।"
          },
          {
            "en": "2:246 shows the same people a generation or more later, asking a prophet of theirs for a king so that they may fight in Allah's cause, and then, when fighting is prescribed, turning away except for a few. The pattern at the door of the land was not a single failure. 5:68 says fa-la ta'sa to the Prophet ﷺ of a disbelieving people, where Musa (AS) heard it of a defiantly disobedient one; and 7:93 gives Shu'ayb (AS) asking, after he had conveyed and advised, how he could grieve for a people who disbelieved. Prophetic grief is real, and every one of these verses sets a limit on it.",
            "bn": "২:২৪৬ আয়াত সেই একই জাতিকে দেখায় এক বা একাধিক প্রজন্ম পরে: তারা নিজেদের এক নবীর কাছে বাদশাহ চায়, যাতে আল্লাহর পথে লড়তে পারে, আর লড়াই ফরজ হলে অল্প কয়েকজন ছাড়া সবাই মুখ ফিরিয়ে নেয়। ভূমির দরজায় যা ঘটেছিল, তা একবারের ব্যর্থতা ছিল না। ৫:৬৮ আয়াত নবী ﷺ-কে বলে ফা-লা তা'সা, কাফির সম্প্রদায় নিয়ে; মূসা (আঃ) সেই একই কথা শুনেছিলেন অবাধ্য সম্প্রদায় নিয়ে। আর ৭:৯৩ আয়াতে শুআইব (আঃ) পৌঁছে দেওয়া ও উপদেশ দেওয়ার পর প্রশ্ন করেন, কাফির জাতির জন্য তিনি কী করে আক্ষেপ করবেন। নবীদের দুঃখ সত্যি, আর এই প্রতিটি আয়াত সেই দুঃখের একটা সীমা টেনে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing at Your Own Door",
          "bn": "নিজের দরজায় দাঁড়িয়ে"
        },
        "p": [
          {
            "en": "Everyone has a version of 5:22: a good thing assigned to them, with something frightening standing inside it. The course you have not enrolled in, the marriage you keep postponing, the debt you have not faced, the repentance you are waiting to feel ready for, the conversation with a parent you have rehearsed for years. The people's error was not fear itself; the two men in 5:23 were also afraid of Allah. It was waiting for the difficulty to leave on its own before going in. Name your door this week, and take the two men's counsel: through the gate, relying on Allah.",
            "bn": "সবার জীবনেই একটা নিজের ৫:২২ আছে: নিজের ভাগে লেখা একটা ভালো জিনিস, যার ভেতরে ভয়ের কিছু একটা দাঁড়িয়ে আছে। যে কোর্সে এখনো ভর্তি হননি, যে বিয়েটা বারবার পিছিয়ে দিচ্ছেন, যে ঋণের মুখোমুখি হননি, যে তওবার জন্য মন তৈরি হওয়ার অপেক্ষায় আছেন, বাবা-মায়ের সঙ্গে যে কথাটা বছরের পর বছর মনে মনে সাজাচ্ছেন। ওই লোকদের ভুলটা ভয় পাওয়া ছিল না; ৫:২৩ আয়াতের সেই দুজন মানুষও আল্লাহকে ভয় করতেন। ভুল ছিল এই অপেক্ষা: কষ্টটা আগে নিজে থেকে সরে যাক, তারপর ঢুকব। এই সপ্তাহে নিজের দরজাটা চিনে নিয়ে তার নাম দিন, আর ওই দুজনের পরামর্শ মানুন: আল্লাহর ওপর ভরসা করে দরজা দিয়ে ঢুকে পড়ুন।"
          },
          {
            "en": "The second lesson is for anyone responsible for people who will not move: parents, teachers, elder siblings, those who lead a small community. Musa (AS) said he controlled only himself and his brother, and Allah did not correct him. Your reach ends at your own conduct and at those who will still walk with you. Do what you were given to do, say what you were given to say, and then bring the rest to Allah as he did. Do not grieve is not permission to stop caring; it is a limit on how much of another person's refusal you are allowed to carry.",
            "bn": "দ্বিতীয় শিক্ষাটা তাঁদের জন্য, যাঁদের দায়িত্বে এমন মানুষ আছে যারা কিছুতেই নড়তে চায় না: বাবা-মা, শিক্ষক, বড় ভাইবোন, ছোট কোনো সমাজের নেতা। মূসা (আঃ) বলেছিলেন, নিজের আর ভাইয়ের ওপর ছাড়া তাঁর কোনো হাত নেই, আর আল্লাহ তাঁকে শুধরে দেননি। আপনার হাত চলে আপনার নিজের আচরণ পর্যন্ত, আর যারা এখনো আপনার সঙ্গে চলতে রাজি, তাদের পর্যন্ত। যা করার দায়িত্ব পেয়েছেন করুন, যা বলার দায়িত্ব পেয়েছেন বলুন, তারপর তাঁর মতো বাকিটা আল্লাহর কাছে সঁপে দিন। শোক কোরো না মানে পরোয়া ছেড়ে দেওয়ার অনুমতি নয়। এর মানে, অন্যের অস্বীকারের বোঝা কতটুকু আপনার বইবার কথা, তার একটা সীমা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prayer After Every Effort",
          "bn": "সব চেষ্টার পরের দোয়া"
        },
        "p": [
          {
            "en": "5:25 is itself a supplication, and it can be said in the verse's own words: My Lord, indeed I do not possess except myself and my brother, so part us from the defiantly disobedient people. Rabbi inni la amliku illa nafsi wa akhi, fa-fruq baynana wa bayna al-qawmi al-fasiqin. Its time is specific: after the message has been given, after the two men have spoken, after the refusal has been made final. It is not a prayer to be said early, as a way out of trying. It is the prayer of the one who has tried everything the task contained.",
            "bn": "৫:২৫ আয়াত নিজেই একটা দোয়া, আর আয়াতের ভাষাতেই তা পড়া যায়: হে আমার রব, নিজের আর আমার ভাইয়ের ওপর ছাড়া কারও ওপর আমার ক্ষমতা নেই, কাজেই এই অবাধ্য সম্প্রদায় থেকে আমাদের আলাদা করে দিন। রব্বি ইন্নী লা আমলিকু ইল্লা নাফসী ওয়া আখী, ফা-ফরুক্ব বাইনানা ওয়া বাইনাল ক্বাওমিল ফাসিক্বীন। এ দোয়ার একটা নির্দিষ্ট সময় আছে: দাওয়াত পৌঁছে দেওয়ার পর, ওই দুজন কথা বলার পর, অস্বীকার পাকা হয়ে যাওয়ার পর। চেষ্টা এড়ানোর ছুতো হিসেবে আগেভাগে পড়ার দোয়া এটা নয়। কাজটায় যা যা করার ছিল, সব চেষ্টা করে ফেলার পর মানুষ এই দোয়া করে।"
          },
          {
            "en": "Pair it with the two men's words in 5:23, wa 'ala Allahi fa-tawakkalu in kuntum mu'minin, and upon Allah rely, if you are believers, which the same passage offers as the counsel for the moment before a door. The two together give a believer both halves of the passage: the courage to go in, and the release to hand over what would not go in with you. Neither is complete without the other, and the passage places them two verses apart so that the one who prays the second has first been asked to live the first.",
            "bn": "এর সঙ্গে জুড়ে নিন ৫:২৩ আয়াতে ওই দুজনের কথা: ওয়া 'আলাল্লাহি ফা-তাওয়াক্কালূ ইন কুনতুম মু'মিনীন, আর আল্লাহর ওপর ভরসা করো, যদি তোমরা মুমিন হও। দরজার সামনে দাঁড়ানোর মুহূর্তে এটাই এই অংশের পরামর্শ। দুটো মিলে মুমিন পায় পুরো শিক্ষাটা: ঢুকে পড়ার সাহস, আর যা আপনার সঙ্গে ঢুকতে রাজি হলো না, তা আল্লাহর হাতে ছেড়ে দেওয়ার স্বস্তি। একটা ছাড়া আরেকটা অসম্পূর্ণ। তাই দুটোর মাঝে দুই আয়াতের দূরত্ব: দ্বিতীয় দোয়াটা যে করবে, তাকে আগে প্রথম কথাটা জীবনে করে দেখাতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions at the Door",
          "bn": "দরজায় দাঁড়িয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "What has Allah written for me that I am still standing outside of, telling myself and others that a people of tyrannical strength is inside? Is the strength really inside the door, or inside my description of it? The people told their prophet to go and fight with his Lord while they sat. When have I handed a duty back to someone else, a spouse, an imam, a sibling, and called it being realistic? And if forty years fell on one generation's refusal, what am I delaying now whose cost my children may be the ones to pay?",
            "bn": "আল্লাহ আমার জন্য কী লিখে রেখেছেন, যার বাইরে আমি এখনো দাঁড়িয়ে আছি, নিজেকে আর অন্যদের বলছি যে ভেতরে ভয়ানক শক্তিধর এক জাতি আছে? শক্তিটা কি সত্যিই দরজার ভেতরে, নাকি দরজা নিয়ে আমার বর্ণনার ভেতরে? লোকেরা নিজেদের নবীকে বলেছিল, তুমি আর তোমার রব গিয়ে যুদ্ধ করো, আমরা বসে থাকি। আমি কবে নিজের দায়িত্ব অন্যের হাতে ফিরিয়ে দিয়েছি, স্বামী বা স্ত্রীর হাতে, ইমামের হাতে, ভাইবোনের হাতে, আর তাকে বাস্তববুদ্ধি বলেছি? আর এক প্রজন্মের অস্বীকারে যদি চল্লিশ বছর নেমে আসে, তবে আজ আমি কী ফেলে রাখছি, যার দাম হয়তো আমার সন্তানদেরই দিতে হবে?"
          },
          {
            "en": "Musa (AS) admitted before Allah that he controlled only himself and his brother. Whose choices am I exhausting myself trying to control, and what would change if I said his sentence honestly about them? When my sincere counsel has been refused, do I know the moment to stop pressing and hand my grief to Allah, or do I keep carrying a refusal that was never mine? And the wilderness was fed every day: where in my own hard season is the manna I have been too resentful to notice?",
            "bn": "মূসা (আঃ) আল্লাহর সামনে স্বীকার করেছিলেন, নিজের আর ভাইয়ের ওপর ছাড়া তাঁর কোনো হাত নেই। কার কার সিদ্ধান্ত নিয়ন্ত্রণ করতে গিয়ে আমি নিজেকে শেষ করে দিচ্ছি? তাদের ব্যাপারে তাঁর ওই কথাটা সৎভাবে নিজের মুখে বললে কী বদলাত? আমার আন্তরিক উপদেশ কেউ ফিরিয়ে দিলে আমি কি বুঝি, কখন চাপ দেওয়া থামিয়ে দুঃখটা আল্লাহর হাতে তুলে দিতে হয়? নাকি এমন এক অস্বীকারের বোঝা বয়ে চলি, যা কখনো আমার ছিলই না? আর মরুপ্রান্তরেও তারা প্রতিদিন খাবার পেত: আমার নিজের কঠিন সময়ে সেই মান্না কোথায়, যা ক্ষোভের কারণে আমার চোখেই পড়েনি?"
          }
        ]
      }
    ]
  },
  "5:27": {
    "sections": [
      {
        "h": {
          "en": "Recited to Those Who Plotted",
          "bn": "যারা ষড়যন্ত্র করেছিল, তাদের শোনাও"
        },
        "p": [
          {
            "en": "Wa-tlu 'alayhim naba'a bnay Adama bil-haqq: and recite to them the account of Adam's two sons, in truth. Recite to whom? At-Tabari reads it as an address to the Prophet ﷺ: recite it to the Jews who had resolved to stretch out their hands against you, and to your Companions with them, so they learn the bitter end of treachery and broken covenants. His wording echoes 5:11, where a people had meant to stretch out their hands against the believers.",
            "bn": "ওয়াতলু আলাইহিম নাবাআবনাই আদামা বিলহাক্ক: আর তাদের শোনাও আদমের দুই পুত্রের বৃত্তান্ত, সত্যসহ। কাদের শোনাতে বলা হলো? তাবারীর মতে সম্বোধন নবী ﷺ-কে। যে ইহুদিরা আপনার দিকে হাত বাড়ানোর মতলব করেছিল, তাদের শোনান, সঙ্গে আপনার সাহাবিদেরও। তারা জানুক বিশ্বাসঘাতকতা আর অঙ্গীকার ভাঙার পরিণাম কত তেতো। তাবারীর এই ভাষা মনে করিয়ে দেয় ৫:১১ আয়াত, যেখানে একদল লোক মুমিনদের দিকে হাত বাড়াতে চেয়েছিল।"
          },
          {
            "en": "Al-Qurtubi draws the same line and puts it sharply: if these men mean to strike you, Muhammad, they killed prophets before you, and Qabil killed Habil; evil is old. He calls the story a rebuke to those who oppose Islam and a consolation for the Prophet ﷺ. At-Tabari also ends on comfort. In the reward Allah gave the brother who kept faith, and the punishment He gave the one who broke it, the Prophet ﷺ and his Companions are to find a fine solace.",
            "bn": "কুরতুবীও একই সূত্র ধরেন, আর কথাটা বলেন ধারালো করে। হে মুহাম্মাদ, এরা যদি আপনাকে আঘাত করতে চায়, তবে জেনে রাখুন, আপনার আগে এরা নবীদের হত্যা করেছে, আর কাবিল হত্যা করেছিল হাবিলকে। মন্দের শিকড় অনেক পুরোনো। তাঁর মতে কাহিনিটা ইসলামের বিরোধীদের জন্য ভর্ৎসনা, আর নবী ﷺ-এর জন্য সান্ত্বনা। তাবারীও শেষ করেন সান্ত্বনা দিয়ে। কথা রাখা ভাইকে আল্লাহ যে প্রতিদান দিয়েছেন, আর কথা ভাঙা ভাইকে যে শাস্তি, তাতেই নবী ﷺ ও তাঁর সাহাবিদের জন্য রয়েছে সুন্দর প্রবোধ।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the placement from another side. The verses just before, 5:20 to 5:26, showed the Children of Israel refusing to fight when they were commanded to. Set against that, this story condemns killing without right. Backing away from a fight that truth requires is an error, it says, and starting a fight one has no right to is ruin in this world and the next; the two passages together call for balance. One reading looks to the people of Madina, the other to the page before.",
            "bn": "মাআরিফুল কুরআন জায়গাটাকে দেখে আরেক দিক থেকে। ঠিক আগের আয়াতগুলোতে, ৫:২০ থেকে ৫:২৬ পর্যন্ত, বনী ইসরাঈল হুকুম পেয়েও লড়াই করতে অস্বীকার করেছিল। তার পাশে এই কাহিনি রাখা হয়েছে অন্যায় হত্যার নিন্দা হিসেবে। মাআরিফের কথায়, সত্যের প্রয়োজনে যে লড়াই, তা থেকে পিছু হটা ভুল। আবার যে লড়াইয়ের অধিকার নেই, তা শুরু করা দুনিয়া ও আখিরাত দুটোই বরবাদ করে। দুই অংশ মিলে ডাক দেয় ভারসাম্যের দিকে। একটি পাঠ তাকায় মদিনার মানুষের দিকে, অন্যটি ঠিক আগের পাতার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added, Nothing Dropped",
          "bn": "এক বিন্দু বাড়তি নয়, কমতিও নয়"
        },
        "p": [
          {
            "en": "Bil-haqq, in truth. Ibn Kathir explains it as plainly, in a matter with no ambiguity and no lie, no confusion and no alteration, no addition and no omission. He sets it beside two other places where the Qur'an calls its own narrative true: this is the true account, in 3:62, and We relate to you their story in truth, in 18:13. As-Sa'di adds the purpose: a recitation from which those who take lessons will take them, told truthfully and not falsely, in earnest and not in play.",
            "bn": "বিলহাক্ক, অর্থাৎ সত্যসহ। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: পরিষ্কার করে, এমনভাবে যাতে কোনো অস্পষ্টতা নেই, মিথ্যা নেই, বিভ্রান্তি নেই, রদবদল নেই, কিছু বাড়ানো বা কমানো নেই। পাশে তিনি রাখেন আরও দুটি জায়গা, যেখানে কুরআন নিজের বর্ণনাকে সত্য বলেছে। ৩:৬২ আয়াতে: এটাই সত্য বৃত্তান্ত। আর ১৮:১৩ আয়াতে: আমি আপনার কাছে তাদের কাহিনি সত্যসহ বর্ণনা করছি। সা'দী জুড়ে দেন উদ্দেশ্যটা। এ এমন তিলাওয়াত, যা থেকে শিক্ষা নেওয়ার লোকেরা শিক্ষা নেবে। বলা হয়েছে সত্য দিয়ে, মিথ্যা দিয়ে নয়; গুরুত্ব দিয়ে, খেলাচ্ছলে নয়।"
          },
          {
            "en": "Al-Qurtubi calls it a true story, not like the fabricated tales. Ma'arif al-Qur'an, citing Ibn Kathir, draws a rule out of the single word: whoever reports the past must take great care, with nothing false, dubious or changed, nothing increased and nothing reduced. A small shift of word or manner can distort what happened, it warns, and earlier communities lost their laws through exactly this carelessness.",
            "bn": "কুরতুবী একে বলেন সত্য কাহিনি, বানানো গল্পের মতো নয়। মাআরিফুল কুরআন ইবন কাসীরের বরাতে এই একটি শব্দ থেকে একটা নীতি বের করে। অতীতের কথা যে বলবে, তাকে খুব সাবধান হতে হবে। তাতে মিথ্যা থাকবে না, সন্দেহজনক কিছু থাকবে না, কোনো রদবদল থাকবে না, বাড়তি বা কমতিও না। মাআরিফ সতর্ক করে, একটা শব্দ বা বলার ঢং সামান্য বদলালেই ঘটনার চেহারা পাল্টে যেতে পারে। আগের উম্মতেরা ঠিক এই অসাবধানতার পথেই নিজেদের শরিয়ত হারিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Own Sons, or Later Men?",
          "bn": "আদমের নিজের ছেলে, নাকি পরবর্তী লোক?"
        },
        "p": [
          {
            "en": "Who are the two sons of Adam (AS)? Most commentators say his own sons. As-Sa'di calls this the apparent sense of the verse and its context, and the view of the majority of mufassirun. Ibn Kathir calls them his own sons in the view of the majority. Al-Qurtubi calls it the sound view, held by the majority and stated by Ibn 'Abbas, Ibn 'Umar and others. At-Tabari records Mujahid and Qatada naming the pair as Habil and Qabil, sons of Adam's own loins.",
            "bn": "আদম (আঃ)-এর দুই পুত্র কারা? অধিকাংশ তাফসীরকারের মতে তাঁর নিজের ঔরসের দুই ছেলে। সা'দী বলেন, আয়াত আর প্রসঙ্গের বাহ্যিক অর্থ এটাই, আর এটাই অধিকাংশ মুফাসসিরের মত। ইবন কাসীরও একই কথা বলেন, অধিকাংশের মত হিসেবে। কুরতুবী একে বলেন সঠিক মত, অধিকাংশের মত, যা ইবন আব্বাস (রাঃ), ইবন উমর (রাঃ) ও আরও অনেকে বলেছেন। তাবারী মুজাহিদ ও কাতাদা থেকে বর্ণনা আনেন, যেখানে দুজনের নাম হাবিল ও কাবিল, আদমের ঔরসজাত সন্তান।"
          },
          {
            "en": "One early voice disagreed. At-Tabari relates from al-Hasan al-Basri that the two men in this verse were of the Children of Israel and not Adam's own sons, since offerings were made only among the Children of Israel, and Adam was the first to die. Al-Qurtubi reports the same view and then Ibn 'Atiyya's reply: this is a mistake, for how could any man of the Children of Israel not know what burial looks like, so that he had to copy a crow? The crow belongs to 5:31.",
            "bn": "প্রথম যুগের একজন ভিন্নমত দিয়েছেন। তাবারী হাসান বসরী থেকে বর্ণনা করেন: এ আয়াতের দুজন ছিল বনী ইসরাঈলের লোক, আদমের ঔরসের ছেলে নয়। কারণ কুরবানির রীতি ছিল কেবল বনী ইসরাঈলের মধ্যে, আর আদম ছিলেন প্রথম যিনি মারা গেছেন। কুরতুবীও এই মত উল্লেখ করেন, তারপর আনেন ইবন আতিয়্যার জবাব। এটা ভুল ধারণা। বনী ইসরাঈলের কোনো লোক দাফনের নিয়মই জানত না, তাই কাকের দেখাদেখি শিখতে হলো, এ কি হতে পারে? কাকের প্রসঙ্গটা অবশ্য ৫:৩১ আয়াতের।"
          },
          {
            "en": "At-Tabari weighs both and chooses Adam's own sons. The people addressed, he argues, already knew that offerings to Allah were made only by Adam's descendants, not by angels or devils. Had the verse meant some distant descendants, calling them sons of Adam would have told the listeners nothing new, and Allah does not address His servants with what gives them no benefit. He adds the agreement of the historians and the scholars of interpretation.",
            "bn": "তাবারী দুই মতই যাচাই করেন, তারপর বেছে নেন আদমের নিজের ছেলেদের। তাঁর যুক্তি: যাদের সম্বোধন করা হয়েছিল, তারা আগেই জানত যে আল্লাহর জন্য কুরবানি দেয় কেবল আদমের বংশধরেরা, ফেরেশতা বা শয়তান নয়। আয়াত যদি দূরের কোনো বংশধরকে বোঝাত, তবে তাদের আদমের পুত্র বলায় শ্রোতারা নতুন কিছুই জানত না। অথচ আল্লাহ বান্দাদের এমন কথা বলেন না, যাতে তাদের কোনো ফায়দা নেই। সঙ্গে তিনি যোগ করেন ইতিহাসবিদ ও তাফসীর-বিশেষজ্ঞদের ঐকমত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quarrel Behind the Offering?",
          "bn": "কুরবানির পেছনে কি কোনো বিবাদ ছিল?"
        },
        "p": [
          {
            "en": "Why did they offer at all? Many reports give a cause. Twins were born to Adam (AS), a boy and a girl each time, and the boy of one birth married the girl of another. Qabil's twin was the more beautiful, he wanted her for himself, and his father would settle it only by an offering. At-Tabari carries this through as-Suddi's chain to Ibn 'Abbas, Ibn Mas'ud and some Companions. Ibn Kathir gives a shorter version from Ibn 'Abbas through Ibn Abi Hatim and calls its chain good.",
            "bn": "তারা কুরবানি দিল কেন? অনেক বর্ণনায় একটা কারণ আছে। আদম (আঃ)-এর প্রতিবার যমজ সন্তান হতো, একটি ছেলে, একটি মেয়ে। এক জন্মের ছেলের বিয়ে হতো আরেক জন্মের মেয়ের সঙ্গে। কাবিলের যমজ বোন ছিল বেশি সুন্দরী, সে তাকে নিজের জন্য চাইল। বাবা বললেন, কুরবানিই এর মীমাংসা করবে। তাবারী এ বর্ণনা আনেন সুদ্দীর সনদে, ইবন আব্বাস (রাঃ), ইবন মাসঊদ (রাঃ) ও কয়েকজন সাহাবি পর্যন্ত। ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ) থেকে এর ছোট একটা রূপ দেন, আর সনদটাকে বলেন ভালো।"
          },
          {
            "en": "Al-Baghawi tells it at length, and Ibn Ishaq's version, carried by at-Tabari and Ibn Kathir, comes from some people of knowledge of the first scripture. A report by al-'Awfi from Ibn 'Abbas has no quarrel in it: there were no poor to give charity to, so a man would bring an offering, and the two brothers simply decided to make one. Ibn Kathir says this report means the offering had no cause and no dispute over a woman.",
            "bn": "বাগাভী পুরো ঘটনা বিস্তারে বলেন। ইবন ইসহাকের বর্ণনা, যা তাবারী ও ইবন কাসীর দুজনেই এনেছেন, এসেছে আগের কিতাবের কিছু জ্ঞানী লোকের কাছ থেকে। আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটা বর্ণনায় কোনো বিবাদই নেই। তখন সদকা নেওয়ার মতো কোনো গরিব ছিল না, তাই মানুষ কুরবানি দিত। দুই ভাই এমনিই ঠিক করল, একটা কুরবানি দেবে। ইবন কাসীর বলেন, এ বর্ণনা অনুযায়ী কুরবানির পেছনে কোনো কারণ ছিল না, কোনো নারীকে নিয়ে ঝগড়াও না।"
          },
          {
            "en": "That, Ibn Kathir adds, is the apparent sense of the Qur'an: the context shows that the brother grew angry and envious only because his brother's offering was accepted and his was not. Al-Qurtubi relays a further account from Ja'far as-Sadiq, about wives from the jinn and from Paradise, and says, I do not think it is sound; such a thing needs a sound transmission, and there is none. The verse itself gives no cause, no names and no setting. It gives an offering, a refusal, and envy.",
            "bn": "ইবন কাসীর যোগ করেন, কুরআনের বাহ্যিক অর্থও এটাই। প্রসঙ্গ দেখায়, ভাই রেগে গিয়েছিল আর হিংসা করেছিল কেবল এ কারণে যে, ভাইয়েরটা কবুল হয়েছে, তারটা হয়নি। কুরতুবী জা'ফর সাদিক থেকে আরেকটা বর্ণনা আনেন, জিন আর জান্নাত থেকে আসা স্ত্রীদের নিয়ে। তারপর বলেন, আমার মনে হয় না এটা সঠিক। এমন কথার জন্য বিশুদ্ধ বর্ণনা দরকার, আর তা নেই। আয়াত নিজে কোনো কারণ বলে না, নাম বলে না, স্থানও না। আয়াতে আছে একটা কুরবানি, একটা প্রত্যাখ্যান, আর হিংসা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire That Told Them",
          "bn": "যে আগুন জানিয়ে দিত"
        },
        "p": [
          {
            "en": "How did they know which offering was accepted? At-Tabari relates from Qatada that when an offering was accepted, fire came down and consumed it, and when it was refused, birds and beasts ate it. As-Sa'di allows two ways: they knew by news from heaven, or by the custom known among earlier nations, that the sign of acceptance was fire descending from the sky to burn the offering. Al-Baghawi, in his longer telling, describes the fire as white.",
            "bn": "কোন কুরবানি কবুল হলো, তারা জানত কীভাবে? তাবারী কাতাদা থেকে বর্ণনা করেন: কুরবানি কবুল হলে আগুন নেমে এসে তা খেয়ে ফেলত। আর ফিরিয়ে দেওয়া হলে পাখি আর বন্য পশু সেটা খেত। সা'দী দুটি সম্ভাবনা রাখেন। হয় আসমানের খবর থেকে তারা জেনেছিল, নয়তো আগের উম্মতগুলোর পরিচিত রীতি থেকে, যেখানে কবুলের আলামত ছিল আকাশ থেকে আগুন নেমে কুরবানি পুড়িয়ে দেওয়া। বাগাভী তাঁর দীর্ঘ বর্ণনায় সেই আগুনকে বলেন সাদা।"
          },
          {
            "en": "At-Tabari then turns the scene toward his own readers. The offerings of past nations, he says, were like charity and zakah among us, except that theirs were known, as is reported, by the fire consuming what was accepted and leaving what was not. In our community the offering is righteous deeds: prayer, fasting, charity to the needy and the obligatory zakah. And there is no way to know, in this world, which of them has been accepted and which turned back.",
            "bn": "তাবারী এরপর দৃশ্যটা ঘুরিয়ে দেন নিজের পাঠকদের দিকে। তিনি বলেন, আগের উম্মতগুলোর কুরবানি ছিল আমাদের সদকা আর যাকাতের মতো। পার্থক্য এক জায়গায়: বর্ণনা অনুযায়ী তাদেরটা কবুল হলো কি না, বোঝা যেত আগুন দেখে। কবুল হলে আগুন খেয়ে নিত, না হলে ফেলে রাখত। আমাদের উম্মতে কুরবানি হলো নেক আমল: নামাজ, রোজা, অভাবীকে সদকা, ফরজ যাকাত। আর দুনিয়াতে বসে জানার কোনো উপায় নেই, এর কোনটা কবুল হলো আর কোনটা ফিরে এলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Tell Me, What Is My Fault?",
          "bn": "বলো, আমার দোষটা কী?"
        },
        "p": [
          {
            "en": "Qala la-aqtulannak: he said, I will surely kill you. The verse does not say which brother spoke. At-Tabari explains that it leaves the names out because the story has already made them clear: the threat comes from the brother refused, the answer from the brother accepted. Al-Qurtubi finds words left unspoken before the reply: why would you kill me, when I have done nothing, and I have no fault in Allah accepting my offering? I feared Him, and Allah accepts only from the muttaqin.",
            "bn": "কালা লা-আকতুলান্নাক: সে বলল, আমি তোমাকে অবশ্যই হত্যা করব। কোন ভাই বলল, আয়াত তা বলে না। তাবারী ব্যাখ্যা করেন, নাম বাদ দেওয়া হয়েছে কারণ কাহিনিই তা স্পষ্ট করে দিয়েছে। হুমকি এসেছে যার কুরবানি ফিরে এসেছে তার মুখ থেকে, জবাব এসেছে যারটা কবুল হয়েছে তার মুখ থেকে। কুরতুবী জবাবের আগে কিছু না-বলা কথা খুঁজে পান: তুমি আমাকে মারবে কেন? আমি তো কিছুই করিনি। আল্লাহ আমার কুরবানি কবুল করেছেন, এতে আমার কী দোষ? আমি তাঁকে ভয় করেছি, আর আল্লাহ কবুল করেন কেবল মুত্তাকিদের কাছ থেকে।"
          },
          {
            "en": "At-Tabari carries the same reply from Ibn 'Abbas, through al-'Awfi, and al-Baghawi has it too: what is my fault? As-Sa'di says the brother answered gently: what sin of mine obliges you to kill me, except that I feared Allah, whose fear is binding on me, on you and on everyone? Ibn Zayd, in at-Tabari, makes it pointed: had you feared Allah in your offering it would have been accepted; you brought your worst, I brought my best.",
            "bn": "তাবারী আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকেও একই জবাব আনেন, বাগাভীতেও তা আছে: আমার দোষটা কী? সা'দী বলেন, ভাই জবাব দিয়েছিল নরম সুরে: আমার কোন গুনাহর জন্য তোমাকে আমাকে মারতে হবে? আমি শুধু আল্লাহকে ভয় করেছি, আর তাঁর ভয় তো আমার উপর, তোমার উপর, সবার উপর ফরজ। তাবারীর বর্ণনায় ইবন যায়দ কথাটা আরও স্পষ্ট করেন। তুমি কুরবানিতে আল্লাহকে ভয় করলে তোমারটাও কবুল হতো। তুমি এনেছ তোমার সবচেয়ে খারাপটা, আমি এনেছি আমার সবচেয়ে ভালোটা।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the accepted brother did not answer anger with anger; his words were calm and principled, even concerned for his brother. Citing al-Mazhari, it finds in them the cure for envy: when someone sees a blessing given to another and withheld from himself, let him put the loss down to his own shortcomings and turn to repentance, rather than wish the other's blessing gone. What he says next, refusing to raise his hand, belongs to 5:28 and 5:29.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, কবুল হওয়া ভাই রাগের জবাব রাগ দিয়ে দেননি। তাঁর কথা ছিল শান্ত, নীতির উপর দাঁড়ানো, এমনকি ভাইয়ের জন্য দরদ মেশানো। মাযহারীর বরাতে মাআরিফ এর ভেতরে হিংসার চিকিৎসা খুঁজে পায়। অন্যকে কোনো নিয়ামত পেতে আর নিজেকে বঞ্চিত হতে দেখলে মানুষ যেন সেই বঞ্চনাকে নিজের ত্রুটির ফল ধরে নেয়, তওবার দিকে ফেরে। অন্যের নিয়ামত চলে যাক, এমন কামনা যেন না করে। এরপর তিনি যা বলেন, হাত না তোলার কথা, তা ৫:২৮ ও ৫:২৯ আয়াতের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Taqwa Gets an Offering Accepted",
          "bn": "কোন তাকওয়ায় কুরবানি কবুল হয়"
        },
        "p": [
          {
            "en": "Innama yataqabbalu llahu mina l-muttaqin: Allah accepts only from those who fear Him. Who are they here? As-Sa'di calls this the soundest of the views: those who feared Allah in that very deed, their act done sincerely for His face and following the Sunnah of the Messenger ﷺ. Ibn Kathir reads it the same way, those who feared Allah in what they did. Ibn Zayd's words above lean here too: taqwa measured in the offering itself, in what was brought and how.",
            "bn": "ইন্নামা ইয়াতাকাব্বালুল্লাহু মিনাল মুত্তাকীন: আল্লাহ কবুল করেন কেবল মুত্তাকিদের কাছ থেকে। এখানে মুত্তাকি কারা? সা'দী সবচেয়ে বিশুদ্ধ মত বলেন এটাকে: যারা ঠিক সেই আমলটিতে আল্লাহকে ভয় করেছে। তাদের আমল খাঁটি ছিল শুধু তাঁর সন্তুষ্টির জন্য, আর তাতে তারা রাসূল ﷺ-এর সুন্নাহ মেনেছে। ইবন কাসীরও একইভাবে পড়েন: যারা নিজের কাজে আল্লাহকে ভয় করেছে। ওপরে ইবন যায়দের কথাও এদিকেই ঝোঁকে। তাকওয়ার মাপ হবে কুরবানিতেই, কী আনা হলো আর কীভাবে আনা হলো তাতে।"
          },
          {
            "en": "At-Tabari gives a wider sense: those who feared and dreaded Allah by doing the duties He laid on them and avoiding the disobedience He forbade. Then he reports that a group of interpreters said the muttaqin here are those who guard against shirk, and he gives it from ad-Dahhak. Al-Qurtubi relays Ibn 'Atiyya taking taqwa here as guarding against shirk. Ibn Kathir relays, through Ibn Abi Hatim, a saying of Mu'adh ibn Jabal describing the muttaqin as people who guarded against shirk and made their worship sincere.",
            "bn": "তাবারী অর্থটা আরও বড় করে ধরেন: যারা আল্লাহকে ভয় করেছে, তাঁকে সমীহ করেছে, তাঁর দেওয়া ফরজগুলো আদায় করে আর তাঁর নিষেধ করা নাফরমানি থেকে দূরে থেকে। এরপর তিনি জানান, একদল মুফাসসির বলেছেন, এখানে মুত্তাকি মানে যারা শিরক থেকে বেঁচে থাকে। এ মত তিনি আনেন যাহহাক থেকে। কুরতুবী ইবন আতিয়্যার মত উল্লেখ করেন, যিনি এখানে তাকওয়া বলতে শিরক থেকে বাঁচাকেই বুঝেছেন। ইবন কাসীর ইবন আবী হাতিমের সূত্রে মুআয ইবন জাবাল (রাঃ)-এর একটি উক্তি আনেন। তাতে মুত্তাকিদের পরিচয়: যারা শিরক থেকে বেঁচেছে আর ইবাদত খাঁটি করেছে।"
          },
          {
            "en": "The commentators leave these side by side, and so does this page. 'Adi ibn Thabit, in at-Tabari and al-Qurtubi, said the offering of the muttaqin is prayer. Al-Qurtubi answers that this names only one kind of worship, and brings the hadith al-Bukhari narrates from Abu Hurayra (no. 6502), in which Allah says His servant draws near to Him by nothing dearer to Him than what He made obligatory, and keeps drawing near through voluntary deeds until Allah loves him.",
            "bn": "তাফসীরকারেরা মতগুলো পাশাপাশি রেখে দেন, এই লেখাও তাই রাখছে। তাবারী ও কুরতুবীর বর্ণনায় আদী ইবন সাবিত বলেছেন, মুত্তাকিদের কুরবানি হলো নামাজ। কুরতুবী জবাবে বলেন, এখানে কেবল একটি প্রকারের ইবাদতের নাম এসেছে। তারপর তিনি আনেন সেই হাদীস, যা বুখারী আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন (নং ৬৫০২)। তাতে আল্লাহ বলেন, তিনি যা ফরজ করেছেন, তার চেয়ে প্রিয় কিছু দিয়ে বান্দা তাঁর নৈকট্য খোঁজে না। আর নফল আমল দিয়ে বান্দা কাছে আসতেই থাকে, শেষে আল্লাহ তাকে ভালোবাসেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hoping It Was Accepted",
          "bn": "কবুলের আশায় থাকা"
        },
        "p": [
          {
            "en": "The line unsettled the early generations. Ibn Kathir relays, through Ibn Abi Hatim, that Abu d-Darda' said certainty that Allah had accepted a single prayer from him would be dearer to him than the world and all in it, and he recited this verse. At-Tabari mentions that 'Amir ibn 'Abdullah al-'Anbari wept as he was dying; told that he had done so much good, he said it was this verse that made him weep. At-Tabari's chain for that report passes through an unnamed man.",
            "bn": "এই আয়াত প্রথম যুগের মানুষদের অস্থির করে রাখত। ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবুদ দারদা (রাঃ)-এর কথা আনেন: আল্লাহ তাঁর একটি নামাজও কবুল করেছেন, এ বিষয়ে নিশ্চিত হতে পারা তাঁর কাছে দুনিয়া আর তার সবকিছুর চেয়ে প্রিয়। সঙ্গে তিনি এই আয়াত পড়েন। তাবারী উল্লেখ করেন, আমির ইবন আবদুল্লাহ আনবারী মৃত্যুশয্যায় কাঁদছিলেন। লোকেরা বলল, আপনি তো এত ভালো কাজ করেছেন। তিনি বললেন, আমাকে কাঁদাচ্ছে এই আয়াত। তাবারীর সনদে এ বর্ণনার একজন বর্ণনাকারীর নাম নেই।"
          },
          {
            "en": "Plainly said: the tafsirs aim this story at the Jews of Madina who plotted against the Prophet ﷺ. But the verse describes what one brother did to another; it licenses nothing against any living person or community. Qabil's envy is not a label for a people. It is a danger in every human heart, and whoever points it only at others has missed the reply the verse records: look at your own offering.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরগুলো জানায়, এ কাহিনি শোনানো হয়েছিল মদিনার সেই ইহুদিদের, যারা নবী ﷺ-এর বিরুদ্ধে ষড়যন্ত্র করেছিল। কিন্তু আয়াত বর্ণনা করে একজন ভাই আরেকজন ভাইয়ের সঙ্গে কী করেছিল, এর বেশি নয়। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাবিলের হিংসা কোনো জাতির গায়ে সাঁটার তকমা নয়। এই বিপদ প্রতিটি মানুষের বুকেই আছে। যে এটা শুধু অন্যের দিকে তাক করে, সে আয়াতের সেই জবাবটাই হারিয়ে ফেলেছে: নিজের কুরবানির দিকে তাকাও।"
          },
          {
            "en": "So the verse leaves a question with the reader. When another's work is accepted and mine is passed over, do I look at my brother or at my offering? And since, as at-Tabari says, no way remains in this world to know what was accepted, do I keep my deeds between hope and fear? The accepted brother answered a threat by asking about his own fault. That is still the right question.",
            "bn": "তাই আয়াত পাঠকের সামনে একটা প্রশ্ন রেখে যায়। অন্যের কাজ কবুল হলে আর আমারটা চোখ এড়িয়ে গেলে, আমি কি ভাইয়ের দিকে তাকাই, নাকি নিজের কুরবানির দিকে? তাবারী তো বলেই দিয়েছেন, কোনটা কবুল হলো তা দুনিয়াতে জানার কোনো উপায় নেই। তাহলে নিজের আমলকে কি আমি আশা আর ভয়ের মাঝখানে রাখি? কবুল হওয়া ভাই হুমকির জবাব দিয়েছিলেন নিজের দোষ নিয়ে প্রশ্ন তুলে। প্রশ্নটা আজও ঠিক প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "5:29": {
    "sections": [
      {
        "h": {
          "en": "Spoken With the Hand Held Back",
          "bn": "হাত গুটিয়ে রেখে বলা কথা"
        },
        "p": [
          {
            "en": "Inni uridu an tabu'a bi-ithmi wa-ithmik: I want you to go back carrying my sin and your sin. These are still the words of the son of Adam whose offering was accepted, spoken to the brother who has just sworn, in 5:27, I will surely kill you. In 5:28 he has said he will not stretch out his hand to kill in return, for he fears Allah, Lord of the worlds. This verse completes his answer, and 5:30 follows at once: the killer's soul made the murder easy for him, and he killed him.",
            "bn": "ইন্নী উরীদু আন তাবূআ বি-ইসমী ওয়া ইসমিক: আমি চাই তুমি আমার গুনাহ আর তোমার গুনাহ নিয়ে ফিরে যাও। কথাগুলো এখনো আদম (আঃ)-এর সেই পুত্রের, যার কুরবানি কবুল হয়েছিল। শুনছে তার ভাই, যে ৫:২৭ আয়াতে সবে কসম খেয়েছে, আমি তোমাকে অবশ্যই হত্যা করব। ৫:২৮ আয়াতে তিনি আগেই বলে দিয়েছেন, পাল্টা হত্যার জন্য তিনি হাত বাড়াবেন না, কারণ তিনি বিশ্বজগতের রব আল্লাহকে ভয় করেন। এ আয়াতে তাঁর জবাব শেষ হয়। তার পরপরই ৫:৩০: হত্যাকারীর মন তার কাছে খুনটা সহজ করে দিল, আর সে ভাইকে মেরে ফেলল।"
          },
          {
            "en": "Al-Qurtubi traces tabu'a to ba'a, to return to the maba'ah, the dwelling place, and cites ba'u bi-ghadabin min Allah, they returned with anger from Allah. Al-Baghawi gives return and adds, under 'it was said', to carry. The Muyassar joins the two: that you go back bearing the sin of killing me. The Qur'an names neither brother; Habil and Qabil are the names the commentators' reports give them, and Ma'arif al-Qur'an, on 5:27, says most commentators take the pair to be Adam's own sons.",
            "bn": "কুরতুবী তাবূআ শব্দটিকে নিয়ে যান বাআ ধাতুতে। এর মানে মাবাআহ, অর্থাৎ নিজের ঠিকানায় ফিরে যাওয়া। প্রমাণ হিসেবে আনেন বাঊ বি-গাদাবিম মিনাল্লাহ: তারা আল্লাহর গজব নিয়ে ফিরল। বাগাভী অর্থ দেন ফিরে যাওয়া, আর 'বলা হয়' বলে যোগ করেন বহন করা। মুয়াসসার দুটোকে মিলিয়ে বলে: তুমি আমাকে হত্যার গুনাহ বয়ে নিয়ে ফিরে যাও। কুরআন দুই ভাইয়ের কারও নাম বলেনি। হাবীল আর কাবীল নাম দুটো এসেছে তাফসীরকারদের উদ্ধৃত বর্ণনা থেকে। মাআরিফুল কুরআন ৫:২৭ আয়াতের আলোচনায় বলে, অধিকাংশ মুফাসসির এ দুজনকে আদম (আঃ)-এর নিজের সন্তান মনে করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Can the Wronged Want This?",
          "bn": "মজলুম এটা চায় কীভাবে?"
        },
        "p": [
          {
            "en": "At-Tabari puts the objection in a questioner's mouth. Was not the killing a sin against Allah? Yes, he answers, and how great a sin. Then how could the man about to be killed want it, and say I want you to bear the sin of killing me? His reply: the meaning is, I want you to bear the sin of killing me if you kill me, because I will not kill you. If he does kill him, he returns with that sin in Allah's judgment in any case, so wanting it does not draw the speaker into wrong.",
            "bn": "তাবারী আপত্তিটা এক প্রশ্নকারীর মুখে তুলে দেন। হত্যা কি আল্লাহর নাফরমানি ছিল না? ছিল, তিনি বলেন, আর কত বড় নাফরমানি! তাহলে যাকে হত্যা করা হবে, সে এটা চায় কী করে? কী করে বলে, আমি চাই তুমি আমাকে হত্যার গুনাহ বহন করো? তাবারীর জবাব: অর্থটা হলো, তুমি যদি আমাকে হত্যা করো, তবে আমি চাই সে গুনাহ তুমিই বহন করো, কারণ আমি তোমাকে হত্যা করব না। আর সে যদি হত্যা করেই, আল্লাহর বিধানে সে গুনাহ নিয়ে সে ফিরবেই। তাই এই চাওয়া বক্তাকে কোনো অন্যায়ে জড়ায় না।"
          },
          {
            "en": "Al-Baghawi raises the same question, since wanting a killing or a sin is not allowed, and records two answers. In the first it is not true wanting: knowing his brother would kill him no matter what, he settled himself on surrender, seeking reward, and so became, figuratively, one who wants it. In the second it is real wanting, but of the punishment that killing earns, not of the killing itself; and such a wish is sound, because it agrees with Allah's own ruling.",
            "bn": "বাগাভীও একই প্রশ্ন তোলেন, কারণ হত্যা বা গুনাহ চাওয়া জায়েজ নয়। তিনি দুটি জবাব লিখে রাখেন। প্রথমটি বলে, এটা আসল চাওয়া নয়। তিনি জানতেন ভাই তাঁকে মারবেই। তাই সওয়াবের আশায় নিজেকে সঁপে দেওয়ার জন্য মন বেঁধে নিলেন। এভাবে রূপক অর্থে তিনি যেন চাওয়ার লোক হয়ে গেলেন। দ্বিতীয়টি বলে, চাওয়াটা আসলই, তবে হত্যার নয়, হত্যার কারণে যে শাস্তি প্রাপ্য, তার। আর এমন চাওয়া ঠিক আছে, কারণ তা আল্লাহর নিজের বিধানের সঙ্গে মেলে।"
          },
          {
            "en": "Al-Qurtubi records that Abu al-Hasan ibn Kaysan was asked how a believer could want his brother to sin and enter the Fire. The wanting, he answered, came only after the hand had been stretched out to kill: if you reach for me to kill me, I will hold back, wanting the reward. As-Sa'di frames it as a choice with no third door. If the matter turns between my being a killer and your killing me, I prefer that you kill me, and you go back with both burdens.",
            "bn": "কুরতুবী লিখেছেন, আবুল হাসান ইবন কায়সানকে জিজ্ঞেস করা হয়েছিল: একজন মুমিন কী করে চাইবে যে তার ভাই গুনাহ করুক আর জাহান্নামে যাক? তিনি বলেন, এই চাওয়া এসেছে হত্যার জন্য হাত বাড়ানোর পরে। অর্থাৎ তুমি আমাকে মারতে হাত বাড়ালে আমি বিরত থাকব, সওয়াবের আশায়। সা'দী বিষয়টাকে দেখেন এমন এক বাছাই হিসেবে, যার তৃতীয় কোনো দরজা নেই। ব্যাপারটা যদি এই দাঁড়ায় যে হয় আমি খুনি হব, নয় তুমি আমাকে খুন করবে, তবে আমি দ্বিতীয়টাই বেছে নিই। তখন দুই বোঝা নিয়ে ফিরবে তুমি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sin of Killing Me",
          "bn": "আমাকে হত্যার গুনাহ"
        },
        "p": [
          {
            "en": "What, then, are the two sins? Ibn Kathir names Ibn Abbas, Mujahid, ad-Dahhak, Qatadah and as-Suddi for one answer: my sin is the sin of killing me, and your sin is what was already on you before it. At-Tabari carries their reports with chains. Qatadah's is the shortest: by your killing me, and your sin before that. As-Suddi's, from Ibn Abbas, Ibn Mas'ud and others among the Companions, reads: the sin of killing me, added to the sin already on your neck.",
            "bn": "তাহলে দুই গুনাহ কী কী? ইবন কাসীর একটি জবাবের পক্ষে নাম দেন ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক, কাতাদা আর সুদ্দীর। আমার গুনাহ মানে আমাকে হত্যার গুনাহ, আর তোমার গুনাহ মানে যা আগে থেকেই তোমার ঘাড়ে ছিল। তাবারী সনদসহ তাঁদের বর্ণনাগুলো এনেছেন। কাতাদার বর্ণনাটি সবচেয়ে ছোট: আমাকে তোমার হত্যা, আর তার আগের তোমার গুনাহ। সুদ্দীর বর্ণনা এসেছে ইবন আব্বাস (রাঃ), ইবন মাসঊদ (রাঃ) ও আরও কয়েকজন সাহাবি থেকে: আমাকে হত্যার গুনাহ, তোমার ঘাড়ে আগে থেকে থাকা গুনাহর সঙ্গে যোগ হয়ে।"
          },
          {
            "en": "At-Tabari explains the grammar behind it: on this reading my sin means the sin of killing me, the word killing left out because the hearers understood it. The Muyassar takes the same line, and al-Baghawi calls it the view of most commentators, as ath-Tha'labi does in al-Qurtubi's report. At-Tabari judges it correct for two reasons. The people of interpretation agree on it, he says, and Allah has told us that every doer's recompense is for him or against him; so the killer is held for his unlawful killing and his own other sins, not for what his victim did.",
            "bn": "এর পেছনের ব্যাকরণটা তাবারী ব্যাখ্যা করেন। এই পাঠে 'আমার গুনাহ' মানে আমাকে হত্যার গুনাহ। 'হত্যা' শব্দটা বাদ পড়েছে, কারণ শ্রোতারা তা এমনিতেই বুঝত। মুয়াসসারও এই পথেই যায়। বাগাভী একে অধিকাংশ মুফাসসিরের মত বলেন, আর কুরতুবীর বর্ণনায় সা'লাবীও তা-ই বলেন। তাবারী দুই কারণে একে সঠিক মনে করেন। প্রথমত, তাফসীরবিদরা এতে একমত। দ্বিতীয়ত, আল্লাহ জানিয়েছেন, প্রত্যেক আমলকারীর আমলের ফল তার পক্ষে বা বিপক্ষে তারই। তাই হত্যাকারী ধরা পড়বে তার অবৈধ হত্যা আর নিজের অন্য গুনাহর জন্য, নিহতের করা কাজের জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings Kept on the Record",
          "bn": "নথিতে রাখা আরও কিছু ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first reading rests on a saying of the Prophet ﷺ. Al-Bukhari records it (no. 31) from Abu Bakrah: 'When two Muslims meet with their swords, the killer and the killed are in the Fire.' I said, 'O Messenger of Allah, this is the killer, but what of the one killed?' He said, 'He was eager to kill his companion.' On this reading Habil meant: I am not eager to kill you, so the sin I would have carried had I been eager, I want you to carry, with your sin of killing me.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যাটি নবী ﷺ-এর একটি বাণীর উপর দাঁড়িয়ে। বুখারী (নং ৩১) আবু বাকরা (রাঃ) থেকে বর্ণনা করেছেন: 'দুই মুসলিম যখন তলোয়ার নিয়ে মুখোমুখি হয়, তখন হত্যাকারী ও নিহত দুজনই জাহান্নামে।' আমি বললাম, 'হে আল্লাহর রাসূল, এ তো হত্যাকারী, কিন্তু নিহতের কী দোষ?' তিনি বললেন, 'সে-ও তার সঙ্গীকে হত্যা করতে উদগ্রীব ছিল।' এই পাঠে হাবীলের কথার মানে দাঁড়ায়: আমি তোমাকে হত্যা করতে উদগ্রীব নই। উদগ্রীব হলে যে গুনাহ আমার হতো, আমি চাই সেটাও তুমি বহন করো, আমাকে হত্যার গুনাহর সঙ্গে।"
          },
          {
            "en": "Two readings work on the grammar. One supplies a missing 'not': I want you not to go back with my sin and yours, as an tamida bikum in 16:15 is understood as lest it shake with you, and an tadillu in 4:176 as lest you go astray. Al-Qurtubi calls this weak, because of the Prophet's ﷺ saying that a share of every unjust killing falls on the first son of Adam: the sin of the killing is real. Another, reported by al-Qushayri, takes the sentence as a disapproving question: would I want that? Al-Qurtubi relays it without a verdict.",
            "bn": "দুটি ব্যাখ্যা ব্যাকরণ নিয়ে কাজ করে। একটি মাঝখানে একটা 'না' ধরে নেয়: আমি চাই তুমি আমার ও তোমার গুনাহ নিয়ে না ফেরো। যেমন ১৬:১৫ আয়াতের আন তামীদা বিকুম বোঝা হয় 'যাতে তা তোমাদের নিয়ে না দোলে', আর ৪:১৭৬ আয়াতের আন তাদিল্লূ 'যাতে তোমরা পথ না হারাও'। কুরতুবী একে দুর্বল বলেন। কারণ নবী ﷺ বলেছেন, প্রতিটি অন্যায় হত্যার একটা ভাগ আদমের প্রথম পুত্রের উপর পড়ে। অর্থাৎ হত্যার গুনাহ সত্যিই হয়। আরেকটি ব্যাখ্যা কুশাইরী বর্ণনা করেছেন: বাক্যটা আসলে অস্বীকৃতির প্রশ্ন, আমি কি তা চাইতে পারি? কুরতুবী এটা কোনো রায় ছাড়াই উল্লেখ করেন।"
          },
          {
            "en": "One report from Mujahid, through Shibl, reads: I want my own sins and my blood to be on you. At-Tabari records it and fears it is a mistake, since the sound report from Mujahid gives the majority reading; Ibn Kathir relays the caution. Ibn Kaysan, pressed on what sin the victim could mean, gave three answers in al-Qurtubi's record: the fault for which your offering was refused, a view related from Mujahid; your aggression against me, a sin even without a killing; or 'our' sin, the one I would have earned by fighting back. Al-Baghawi adds the sin of envy.",
            "bn": "শিবলের সূত্রে মুজাহিদের একটি বর্ণনা বলে: আমি চাই আমার নিজের গুনাহ আর আমার রক্ত দুটোই তোমার ঘাড়ে পড়ুক। তাবারী এটা উল্লেখ করে আশঙ্কা করেন যে এটা ভুল। কারণ মুজাহিদ থেকে সহীহ বর্ণনাটি অধিকাংশের মতই দেয়। ইবন কাসীরও সেই সতর্কবাণী উদ্ধৃত করেন। নিহতের গুনাহ বলতে কী বোঝানো হতে পারে, এ প্রশ্নে ইবন কায়সান কুরতুবীর বর্ণনায় তিনটি জবাব দেন। এক, যে দোষের কারণে তোমার কুরবানি কবুল হয়নি, মুজাহিদ থেকেও এমন বর্ণনা আছে। দুই, আমার উপর তোমার আগ্রাসন, হত্যা না করলেও যা গুনাহ। তিন, 'আমাদের' গুনাহ, অর্থাৎ পাল্টা লড়লে যা আমার হতো। বাগাভী যোগ করেন হিংসার গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Deeds Cross Over",
          "bn": "কার আমল কার খাতায়"
        },
        "p": [
          {
            "en": "A popular belief sits close to this verse: that a killer takes on every sin of the one he kills. Ibn Kathir says many people imagine it and cite for it a saying attributed to the Prophet ﷺ which, he says, has no basis; a report in al-Bazzar's collection resembles it, and he says it is not sound. Neither is quoted here. Yet he does not stop at refusal. Something like it happens to many, he says: on the Day the slain claims his right, good deeds are taken from the killer, and if they run out, sins of the slain are thrown onto him.",
            "bn": "এ আয়াতের পাশেই একটা প্রচলিত ধারণা ঘোরে: খুনি নাকি নিহতের সব গুনাহ নিজের ঘাড়ে নেয়। ইবন কাসীর বলেন, অনেকে এমন ভাবে, আর এর পক্ষে নবী ﷺ-এর নামে একটা কথা বলে, যার তাঁর মতে কোনো ভিত্তি নেই। বাযযারের সংকলনে এর কাছাকাছি একটি বর্ণনা আছে, সেটাকেও তিনি সহীহ নয় বলেন। এ লেখায় কোনোটিই উদ্ধৃত করা হলো না। তবে তিনি শুধু নাকচ করেই থামেন না। তাঁর মতে অনেকের ক্ষেত্রে এর মতো কিছু ঘটেই যায়। কিয়ামতের দিন নিহত তার হক দাবি করবে। খুনির নেকি থেকে নেওয়া হবে, নেকি ফুরিয়ে গেলে নিহতের গুনাহ এনে খুনির উপর চাপানো হবে।"
          },
          {
            "en": "Ibn Kathir calls the hadith on this sound for every kind of wrong, killing among the gravest. Al-Qurtubi makes it his second reading of my sin: some of my sins are taken and thrown upon you because you wronged me. He supports it with 29:13, they will surely carry their burdens and burdens beside their burdens, and with a hadith he says Muslim records in meaning; Muslim has it from Abu Hurayrah (no. 2581). He calls the reading clear, with no difficulty in it. The hadith is about every wrong; he brings it as support, not as a report about this verse.",
            "bn": "ইবন কাসীর বলেন, সব ধরনের জুলুমের ক্ষেত্রেই এ বিষয়ে হাদীস সহীহ, আর হত্যা তার মধ্যে সবচেয়ে গুরুতরগুলোর একটি। কুরতুবী একে 'আমার গুনাহ'-র দ্বিতীয় ব্যাখ্যা বানান: তুমি আমার উপর জুলুম করেছ বলে আমার কিছু গুনাহ নিয়ে তোমার উপর চাপানো হবে। সমর্থনে আনেন ২৯:১৩, তারা অবশ্যই নিজেদের বোঝা বইবে, আর নিজেদের বোঝার সঙ্গে আরও বোঝা। আর আনেন এমন এক হাদীস, যা তাঁর ভাষায় মুসলিম অর্থগতভাবে বর্ণনা করেছেন। মুসলিমে (নং ২৫৮১) হাদীসটি আবু হুরায়রা (রাঃ) থেকে বর্ণিত। ব্যাখ্যাটাকে তিনি বলেন স্পষ্ট, এতে কোনো জটিলতা নেই। হাদীসটি সব ধরনের জুলুম নিয়ে। তিনি এটা আনেন সমর্থন হিসেবে, এ আয়াত সম্পর্কে কোনো বর্ণনা হিসেবে নয়।"
          },
          {
            "en": "He asked, 'Do you know who the bankrupt is?' They said, 'The bankrupt among us is he who has no dirham and no goods.' He said, 'The bankrupt of my community comes on the Day of Resurrection with prayer, fasting and zakah, but comes having abused this man, slandered this man, consumed this man's wealth, shed this man's blood and struck this man. So this man is given from his good deeds, and this man from his good deeds; and if his good deeds run out before what he owes is settled, some of their sins are taken and thrown upon him, then he is thrown into the Fire.'",
            "bn": "নবী ﷺ জিজ্ঞেস করলেন, 'তোমরা কি জানো দেউলিয়া কে?' তাঁরা বললেন, 'আমাদের মধ্যে দেউলিয়া সে, যার না আছে দিরহাম, না কোনো সম্পদ।' তিনি বললেন, 'আমার উম্মতের দেউলিয়া সে, যে কিয়ামতের দিন সালাত, সিয়াম আর যাকাত নিয়ে আসবে, কিন্তু আসবে এমন অবস্থায় যে কাউকে গালি দিয়েছে, কারও নামে অপবাদ দিয়েছে, কারও সম্পদ খেয়েছে, কারও রক্ত ঝরিয়েছে, কাউকে মেরেছে। তখন এ পাবে তার নেকি থেকে, ও পাবে তার নেকি থেকে। আর পাওনা মেটার আগেই যদি তার নেকি ফুরিয়ে যায়, তবে তাদের গুনাহ থেকে নিয়ে তার উপর চাপানো হবে, তারপর তাকে জাহান্নামে নিক্ষেপ করা হবে।'"
          },
          {
            "en": "The commentators lean two ways here. At-Tabari reads the verse with the rule that each doer's deed is for him or against him, and keeps the victim's sins off the killer's account. Al-Qurtubi and Ibn Kathir read it beside the settling of wrongs on that Day, through which the victim's sins can end up on whoever wronged him. Both are on record, each with its evidence; this article leaves them side by side.",
            "bn": "এখানে তাফসীরকারেরা দুই দিকে ঝোঁকেন। তাবারী আয়াতটা পড়েন এই নীতির আলোয় যে প্রত্যেকের আমল তার পক্ষে বা বিপক্ষে তারই। তাই নিহতের গুনাহ তিনি খুনির খাতায় তোলেন না। কুরতুবী আর ইবন কাসীর পড়েন সেদিনের হক মেটানোর পাশাপাশি রেখে। সেই হিসাবে নিহতের গুনাহ গিয়ে পড়তে পারে জুলুমকারীর ঘাড়ে। দুটো মতই নথিতে আছে, যার যার দলিলসহ। এ লেখা দুটোকে পাশাপাশিই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions of the Fire, How Long",
          "bn": "আগুনের সঙ্গী, কত দিনের জন্য"
        },
        "p": [
          {
            "en": "Fa-takuna min ashab an-nar: and so be among the companions of the Fire. At-Tabari reads it as dwellers of Hell through your killing of me, abiding in it; and the wrongdoers as those who leave the path of truth and overstep what was set for them. He and al-Qurtubi draw the same point from the sentence: these first people were already under Allah's command and prohibition, His promise and His threat, or the slain brother could not have said it.",
            "bn": "ফাতাকূনা মিন আসহাবিন নার: আর তুমি আগুনের বাসিন্দাদের একজন হয়ে যাও। তাবারী এর অর্থ করেন: আমাকে হত্যার কারণে জাহান্নামের বাসিন্দা, সেখানে চিরকাল থাকা লোক। আর জালিম বলতে তিনি বোঝান তাদের, যারা সত্যের পথ ছেড়ে দেয় এবং তাদের জন্য যা ঠিক করা হয়েছে তার সীমা পেরিয়ে যায়। তাবারী আর কুরতুবী এ বাক্য থেকে একই কথা বের করেন: প্রথম যুগের এই মানুষেরাও তখন আল্লাহর আদেশ-নিষেধ আর তাঁর প্রতিশ্রুতি ও সতর্কবাণীর অধীনে ছিল। তা না হলে নিহত ভাই এ কথা বলতেই পারতেন না।"
          },
          {
            "en": "Some took the phrase as proof that the killer was a disbeliever, since the Qur'an uses companions of the Fire for disbelievers wherever it occurs. Al-Qurtubi rejects that here, on the strength of the readings above, and takes it to mean for the time you are in it. At-Tabari's gloss speaks of abiding in it. Both stand as written. As-Sa'di draws a firm lesson for every reader: killing is among the major sins, and it brings entry into the Fire.",
            "bn": "কেউ কেউ এই শব্দবন্ধ থেকে প্রমাণ টেনেছেন যে খুনি কাফির ছিল, কারণ কুরআনে যেখানেই আসহাবুন নার এসেছে, এসেছে কাফিরদের বেলায়। কুরতুবী এখানে তা নাকচ করেন ওপরের ব্যাখ্যাগুলোর জোরে। তাঁর মতে এর মানে, যতদিন তুমি সেখানে থাকবে। অন্যদিকে তাবারীর ব্যাখ্যায় আছে সেখানে চিরকাল থাকার কথা। দুটো কথাই যেমন লেখা, তেমনই রইল। সা'দী প্রত্যেক পাঠকের জন্য একটা দৃঢ় শিক্ষা টানেন: হত্যা কবীরা গুনাহগুলোর একটি, আর তা জাহান্নামে প্রবেশের কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "First to Make It a Practice",
          "bn": "যে প্রথম খুনের রীতি চালু করল"
        },
        "p": [
          {
            "en": "Al-Bukhari records from Abdullah ibn Mas'ud (no. 3335) that the Messenger of Allah ﷺ said: 'No soul is killed unjustly but a share of its blood falls on the first son of Adam, because he was the first to make killing a practice.' At-Tabari draws a conclusion from it. Al-Hasan was reported as saying the two were men of the Children of Israel, not Adam's own sons; at-Tabari calls that a mistake, since killing existed long before Israel, let alone his descendants.",
            "bn": "বুখারী (নং ৩৩৩৫) আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেছেন, আল্লাহর রাসূল ﷺ বলেছেন: 'যখনই কোনো প্রাণ অন্যায়ভাবে নিহত হয়, তার রক্তের একটা ভাগ আদমের প্রথম পুত্রের উপর পড়ে, কারণ সে-ই প্রথম হত্যাকে রীতি বানিয়েছিল।' তাবারী এ থেকে একটা সিদ্ধান্ত টানেন। হাসান থেকে বর্ণিত আছে, এ দুজন আদমের নিজের সন্তান নয়, বনী ইসরাঈলের দুই ব্যক্তি। তাবারী একে ভুল বলেন, কারণ হত্যা তো ইসরাঈলের বহু আগেই ছিল, তাঁর বংশধরদের কথা বলাই বাহুল্য।"
          },
          {
            "en": "At-Tirmidhi (no. 2194) records that Sa'd ibn Abi Waqqas, during the strife in the time of Uthman, testified that the Messenger of Allah ﷺ said: 'There will be a fitnah in which he who sits is better than he who stands, he who stands better than he who walks, and he who walks better than he who runs.' Sa'd asked: what if a man enters my house and stretches out his hand to kill me? He said: 'Be like the son of Adam.' At-Tirmidhi grades it hasan.",
            "bn": "তিরমিযী (নং ২১৯৪) বর্ণনা করেছেন, উসমান (রাঃ)-এর সময়ের ফিতনার দিনে সা'দ ইবন আবী ওয়াক্কাস (রাঃ) সাক্ষ্য দিয়েছিলেন যে আল্লাহর রাসূল ﷺ বলেছেন: 'এমন এক ফিতনা আসবে, যাতে বসে থাকা লোক দাঁড়িয়ে থাকা লোকের চেয়ে ভালো, দাঁড়িয়ে থাকা লোক হেঁটে চলা লোকের চেয়ে ভালো, আর হেঁটে চলা লোক দৌড়ানো লোকের চেয়ে ভালো।' সা'দ জিজ্ঞেস করলেন: কেউ যদি আমার ঘরে ঢুকে আমাকে হত্যা করতে হাত বাড়ায়? তিনি বললেন: 'আদমের পুত্রের মতো হও।' তিরমিযী হাদীসটিকে হাসান বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand Stops, the Warning Stays",
          "bn": "হাত থামে, সতর্কবাণী থামে না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what a brother said to his brother before a murder, and what the killer earned. It licenses nothing against any living person or community, and gives no one a right to wish the Fire on whoever wrongs him. The hadith above belongs to strife among Muslims; the commentaries fetched here draw no general law of self-defence from it or from this verse, and this article states none.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, একটি খুনের আগে এক ভাই আরেক ভাইকে কী বলেছিল, আর খুনি কী অর্জন করল। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে কেউ অন্যায় করলে তার জন্য জাহান্নাম কামনা করার অধিকারও কাউকে দেয় না। ওপরের হাদীসটি মুসলিমদের পারস্পরিক ফিতনার প্রসঙ্গে। এখানে দেখা তাফসীরগুলো সেটা থেকে বা এ আয়াত থেকে আত্মরক্ষার কোনো সাধারণ বিধান বের করেনি, এ লেখাও করছে না।"
          },
          {
            "en": "Ibn Kathir hears in these words an admonition, had the brother taken it, and a rebuke, had he let it check him. Ibn Abbas, in his report, says Habil made him fear the Fire, yet he neither stopped nor held back. The lesson remains: a wrong done to me does not make the same wrong lawful for me. And a warning spoken in time is still worth speaking, even when it goes unheeded.",
            "bn": "ইবন কাসীর এ কথাগুলোর মধ্যে শোনেন এক উপদেশ, ভাই যদি তা গ্রহণ করত, আর এক ধমক, যদি সে তাতে থামত। ইবন আব্বাস (রাঃ)-এর বর্ণনায় আছে, হাবীল তাকে জাহান্নামের ভয় দেখিয়েছিলেন, তবু সে থামেনি, বিরতও হয়নি। শিক্ষাটা কিন্তু থেকে যায়: আমার উপর অন্যায় হলেই সেই অন্যায় আমার জন্য হালাল হয়ে যায় না। আর সময় থাকতে বলা সতর্কবাণী বলার মতোই, কেউ কানে না তুললেও।"
          }
        ]
      }
    ]
  },
  "5:32": {
    "sections": [
      {
        "h": {
          "en": "A Ruling Drawn From a Crime",
          "bn": "এক অপরাধ থেকে জন্ম নেওয়া বিধান"
        },
        "p": [
          {
            "en": "Min ajli dhalika: because of that. At-Tabari explains the phrase as 'from what that brought on, its offence and its crime': because of the crime the son of Adam committed in killing his brother, the pair whose story has just been told, We decreed for the Children of Israel. He derives the word from a-j-l, to bring something on and earn it, and quotes a line of verse in which a poet calls himself the man who brought a war upon a peaceable household. Al-Qurtubi gives the same sense from az-Zajjaj, 'from his crime'.",
            "bn": "মিন আজলি যালিকা: এ কারণেই। তাবারী শব্দবন্ধটির অর্থ করেন, ওই ঘটনা যা টেনে এনেছে, তার দায় ও তার অপরাধ থেকে। অর্থাৎ আদমের যে ছেলে নিজের ভাইকে হত্যা করেছিল, যাদের কাহিনি এইমাত্র বলা হলো, তার অপরাধের কারণেই আমি বনী ইসরাঈলের জন্য বিধান লিখে দিলাম। তিনি শব্দটি আনেন আ-জ-ল ধাতু থেকে, যার মানে কোনো কিছু ডেকে আনা, নিজের ঘাড়ে তোলা। সাক্ষী হিসেবে তিনি এক কবির পঙ্‌ক্তি তোলেন, যেখানে কবি নিজেকে বলছেন সেই লোক, যে এক শান্ত পরিবারের মাঝে যুদ্ধ ডেকে এনেছিল। কুরতুবীও যাজ্জাজের সূত্রে একই অর্থ দেন: তার অপরাধের কারণে।"
          },
          {
            "en": "Al-Qurtubi reports from ar-Rummani that the root's first meaning is dragging, so that ajal, a fixed term, is the time an earlier agreement drags towards. He then asks where the phrase belongs. It may close 5:31, and he became of the regretful because of that, with the pause after min ajli dhalika. Or it opens a new sentence tied to katabna, We decreed; most people, he says, hold this second view. He and al-Baghawi both record Abu Ja'far's reading, min-ijli dhalika, which al-Qurtubi explains as the hamzah dropped and its vowel carried onto the nun.",
            "bn": "কুরতুবী রুম্মানীর বরাতে জানান, এ ধাতুর মূল অর্থ টেনে নেওয়া। সেজন্যই আজাল, মানে নির্ধারিত মেয়াদ, সেই সময়কে বলে, যার দিকে আগের কোনো চুক্তি টেনে নিয়ে যায়। এরপর তিনি প্রশ্ন তোলেন, শব্দবন্ধটি কোন বাক্যের অংশ। হতে পারে এটি ৫:৩১ আয়াতের শেষে যুক্ত: সে অনুতপ্তদের দলে গেল, এ কারণেই। তখন থামতে হবে মিন আজলি যালিকার পরে। আবার হতে পারে এখান থেকে নতুন বাক্য শুরু, যা কাতাবনা, আমি লিখে দিলাম, ক্রিয়ার সঙ্গে যুক্ত। কুরতুবী বলেন, বেশিরভাগ মানুষ দ্বিতীয় মতটিই নেন। কুরতুবী ও বাগাভী দুজনেই আবূ জা'ফরের কিরাআত উল্লেখ করেন: মিনিজলি যালিকা। কুরতুবীর ব্যাখ্যায়, এখানে হামযা বাদ পড়ে তার স্বরটি নূনের উপর চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Brothers and an Offering",
          "bn": "দুই ভাই আর একটি কুরবানি"
        },
        "p": [
          {
            "en": "The decree rests on the scene of 5:27 to 5:31: two sons of Adam (AS) bring offerings, one is accepted, the other threatens to kill and then kills, and a crow shows him how to hide his brother's body. Ma'arif al-Qur'an, on 5:27, says most scholars take them to be Adam's own sons, Habil and Qabil. As-Sa'di reads because of that as everything the story showed: the killing, the killer setting a precedent of killing for those after him, and its ruinous end in this world and the next.",
            "bn": "বিধানটির ভিত্তি ৫:২৭ থেকে ৫:৩১ আয়াতের দৃশ্য। আদম (আঃ)-এর দুই ছেলে কুরবানি পেশ করল। একজনেরটা কবুল হলো, অন্যজন হত্যার হুমকি দিল, তারপর হত্যা করেই ফেলল। এরপর এক কাক এসে তাকে দেখিয়ে দিল ভাইয়ের লাশ কীভাবে ঢাকতে হয়। মাআরিফুল কুরআন ৫:২৭ আয়াতের আলোচনায় বলে, বেশিরভাগ আলেমের মতে এরা আদমের আপন দুই ছেলে, হাবিল ও কাবিল। সা'দীর কাছে এ কারণেই কথাটি গোটা কাহিনির দিকে ইঙ্গিত করে: হত্যাটি, পরবর্তীদের জন্য হত্যাকারীর হত্যার রীতি চালু করে যাওয়া, আর দুনিয়া ও আখিরাতে এর ভয়াবহ পরিণাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Children of Israel",
          "bn": "কেন বনী ইসরাঈলের কথা"
        },
        "p": [
          {
            "en": "Why name the Children of Israel, when nations before them also held killing forbidden? Al-Qurtubi answers directly: they were the first community on whom the threat over killing came down in writing, and before them it had been a general statement. The matter was made heavier for them by being written, he says, in proportion to their transgression and their shedding of blood. Ibn Kathir glosses katabna as 'We legislated for them and informed them', and as-Sa'di describes the Children of Israel here as the people of the revealed scriptures.",
            "bn": "তাদের আগের জাতিগুলোর কাছেও তো হত্যা নিষিদ্ধ ছিল, তবে বিশেষ করে বনী ইসরাঈলের নাম কেন? কুরতুবী সরাসরি উত্তর দেন। তারাই প্রথম জাতি, যাদের উপর হত্যার শাস্তির হুঁশিয়ারি লিখিত আকারে নাজিল হয়। তার আগে কথাটি ছিল সাধারণ নির্দেশ হিসেবে। তিনি বলেন, তাদের সীমালঙ্ঘন আর রক্তপাতের মাত্রা অনুযায়ী লিখিত রূপ দিয়ে বিষয়টি তাদের জন্য কঠোর করা হয়। ইবন কাসীর কাতাবনার অর্থ করেন: আমি তাদের জন্য বিধান দিলাম এবং তাদের জানিয়ে দিলাম। সা'দী এখানে বনী ইসরাঈলের পরিচয় দেন আসমানি কিতাবের অনুসারী হিসেবে।"
          },
          {
            "en": "Does the rule then bind only them? Two answers are on record. Al-Qurtubi lists, under the words 'it was said', a view that this was particular to the Children of Israel, as a severity upon them. Against it stands al-Hasan al-Basri, in a report at-Tabari, Ibn Kathir and al-Baghawi all carry: Sulayman ibn Ali ar-Rab'i asked him whether the verse is for us as it was for the Children of Israel, and he swore by the One besides whom there is no god that it is, for Allah did not make their blood more honoured than ours.",
            "bn": "তাহলে কি বিধানটি কেবল তাদের জন্য? এ নিয়ে দুটি মত পাওয়া যায়। কুরতুবী 'বলা হয়েছে' শব্দে একটি মত উল্লেখ করেন: এটি বনী ইসরাঈলের জন্যই নির্দিষ্ট ছিল, তাদের উপর কঠোরতা হিসেবে। এর বিপরীতে আছেন হাসান বসরী। তাঁর বর্ণনাটি তাবারী, ইবন কাসীর ও বাগাভী তিনজনই এনেছেন। সুলায়মান ইবন আলী আর-রাবঈ তাঁকে জিজ্ঞেস করেছিলেন, বনী ইসরাঈলের জন্য আয়াতটি যেমন ছিল, আমাদের জন্যও কি তেমন? তিনি সেই সত্তার কসম খেয়ে বললেন, যিনি ছাড়া কোনো ইলাহ নেই, হ্যাঁ, তেমনই। আল্লাহ তাদের রক্তকে আমাদের রক্তের চেয়ে বেশি মর্যাদা দেননি।"
          },
          {
            "en": "One thing needs saying plainly. The verse describes a law given to the Children of Israel and, at its close, the excess of many of them after the messengers came; the commentators' remarks concern the people of that history. It licenses nothing against any living person or community, and this article draws nothing from it about any present people or state.",
            "bn": "একটা কথা সোজাসুজি বলে রাখা দরকার। আয়াতটি বনী ইসরাঈলকে দেওয়া একটি বিধানের কথা বলে, আর শেষে বলে রাসূলরা আসার পরও তাদের অনেকের বাড়াবাড়ির কথা। তাফসীরকারদের মন্তব্যও সেই ইতিহাসের মানুষদের নিয়েই। এ আয়াত আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। বর্তমানের কোনো জাতি বা রাষ্ট্র সম্পর্কেও এই লেখা আয়াত থেকে কিছু টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "For a Soul, or Corruption",
          "bn": "প্রাণের বদলে, নয়তো ফাসাদ"
        },
        "p": [
          {
            "en": "Bi-ghayri nafsin aw fasadin fil-ard: other than for a soul, or for corruption in the land. At-Tabari explains the first as a person who had killed and was killed for it in retaliation, and the second as corruption that made the killing deserved, which, he says, comes only through war against Allah and His Messenger and making the roads unsafe. The Muyassar widens the second to corruption of any kind that requires killing, giving shirk and armed war as examples. Al-Baghawi lists disbelief, zina and highway robbery. Al-Qurtubi glosses fasad as shirk, and, it was said, highway robbery.",
            "bn": "বিগাইরি নাফসিন আও ফাসাদিন ফিল আরদ: প্রাণের বদলে কিংবা যমীনে ফাসাদের কারণে ছাড়া। তাবারী প্রথমটির ব্যাখ্যা দেন এভাবে: লোকটি কাউকে হত্যা করেছিল, তাই কিসাস হিসেবে তাকে হত্যা করা হলো। দ্বিতীয়টি এমন ফাসাদ, যার কারণে হত্যা তার প্রাপ্য হয়ে যায়। তাঁর মতে তা ঘটে কেবল আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ আর পথঘাট অনিরাপদ করে তোলার মাধ্যমে। মুয়াসসার দ্বিতীয়টিকে আরও বিস্তৃত করে: হত্যা অবধারিত করে এমন যেকোনো ধরনের ফাসাদ, যেমন শিরক ও সশস্ত্র যুদ্ধ। বাগাভী তালিকা দেন: কুফর, যিনা ও ডাকাতি। কুরতুবী ফাসাদের অর্থ করেন শিরক, আর আরেক মতে ডাকাতি।"
          },
          {
            "en": "Al-Qurtubi writes that Allah forbade killing in every revealed law except for three traits: disbelief after faith, zina after ihsan, or killing a soul unjustly. Qatadah, in at-Tabari's report, says he knows the blood of a Muslim of this qiblah to be lawful only for one of three, and names the same three. As-Sa'di sets out conditions for retaliation, among them that the killer be legally responsible and not the victim's father, and describes corruption as harm to people's religion, bodies or wealth, naming those who wage war and highway robbers among others.",
            "bn": "কুরতুবী লেখেন, আল্লাহ সব শরীয়তেই হত্যা হারাম করেছেন, তিনটি অবস্থা ছাড়া: ঈমানের পর কুফর, ইহসানের পর যিনা, কিংবা অন্যায়ভাবে কাউকে হত্যা। তাবারীর বর্ণনায় কাতাদা বলেন, এই কিবলার কোনো মুসলিমের রক্ত তিনটির কোনো একটি ছাড়া হালাল হয় বলে তাঁর জানা নেই, আর তিনি একই তিনটির নাম করেন। সা'দী কিসাসের কিছু শর্ত উল্লেখ করেন, যেমন হত্যাকারী শরীয়তের দায়িত্বপ্রাপ্ত হবে এবং নিহতের পিতা হবে না। ফাসাদের ব্যাখ্যায় তিনি বলেন মানুষের দ্বীন, দেহ বা সম্পদের ক্ষতি করা, আর উদাহরণ দেন যুদ্ধে লিপ্ত লোক ও ডাকাতসহ আরও কয়েক শ্রেণির।"
          },
          {
            "en": "These are the commentators' categories, reported here as they wrote them, as part of the verse's legal history; this article states no ruling of its own from them. The next verse, 5:33, turns to those who wage war against Allah and His Messenger; it is context here only, and its penalties are not this article's subject. What follows is the heart of 5:32: the likeness drawn between a single life and every life.",
            "bn": "এগুলো তাফসীরকারদের নিজেদের করা শ্রেণিবিভাগ। আয়াতের আইনি ইতিহাসের অংশ হিসেবে এখানে সেগুলো যেমন লেখা আছে তেমনই তুলে ধরা হলো। এই লেখা সেগুলো থেকে নিজের কোনো বিধান দেয় না। পরের আয়াত, ৫:৩৩, আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যারা যুদ্ধ করে তাদের প্রসঙ্গে যায়। এখানে তা কেবল প্রেক্ষাপট, আর তার শাস্তির বিবরণ এ লেখার বিষয় নয়। এরপর আসছে ৫:৩২ আয়াতের মূল কথা: একটিমাত্র প্রাণ আর সব প্রাণের মধ্যে টানা তুলনা।"
          }
        ]
      },
      {
        "h": {
          "en": "As If All Were Slain",
          "bn": "যেন সব মানুষকেই হত্যা"
        },
        "p": [
          {
            "en": "Fa-ka'annama qatala an-nasa jami'an: it is as if he had killed all people. Al-Qurtubi admits the difficulty: the commentators' wording was unsettled over how to frame this likeness, since the punishment for killing everyone exceeds that for killing a single person. At-Tabari sets out the answers. Ibn Abbas, in Ikrimah's report, says it means killing a prophet or a just leader. In al-Awfi's report, also from Ibn Abbas, it is any single soul Allah made sacred. As-Suddi, through his chains to Ibn Abbas and other Companions, says it is so with respect to the one slain, that is, in sin.",
            "bn": "ফাকাআন্নামা কাতালান নাসা জামীআ: সে যেন সব মানুষকেই হত্যা করল। কুরতুবী সমস্যাটা স্বীকার করেন। সবাইকে হত্যার শাস্তি একজনকে হত্যার শাস্তির চেয়ে বেশি, তাই এই তুলনাকে কীভাবে সাজানো যায়, তা নিয়ে তাফসীরকারদের ভাষা স্থির হয়নি। তাবারী উত্তরগুলো একে একে সাজিয়ে দেন। ইকরিমার বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, এর মানে কোনো নবী বা ন্যায়পরায়ণ ইমামকে হত্যা করা। আওফীর বর্ণনায়, সেটিও ইবন আব্বাস (রাঃ) থেকে, এর মানে আল্লাহ যে প্রাণকে সম্মানিত করেছেন তার যেকোনো একটি। সুদ্দী ইবন আব্বাস (রাঃ) ও আরও কয়েকজন সাহাবি পর্যন্ত নিজের সনদে বলেন, কথাটি নিহত ব্যক্তির দিক থেকে, অর্থাৎ গুনাহের বিচারে।"
          },
          {
            "en": "Mujahid, in several of at-Tabari's reports, ties the phrase to 4:93: whoever kills a believer deliberately, his recompense is Hell, with Allah's anger and His curse; had he killed all people, his punishment would be no greater. Ibn Zayd, from his father, reads it as liability: the retaliation due for one person is the same as if he had killed all. Al-Qurtubi adds unnamed readings: that all the believers become the killer's adversaries, because he has wronged them all, and that whoever holds a single killing lawful holds all killing lawful, having denied the law. Al-Hasan put it in a word: a burden.",
            "bn": "তাবারীর কয়েকটি বর্ণনায় মুজাহিদ কথাটিকে ৪:৯৩ আয়াতের সঙ্গে মেলান: যে ইচ্ছাকৃতভাবে কোনো মুমিনকে হত্যা করে, তার প্রতিদান জাহান্নাম, সঙ্গে আল্লাহর ক্রোধ ও লানত। সব মানুষকে হত্যা করলেও তার শাস্তি এর চেয়ে বাড়ত না। ইবন যায়দ তাঁর পিতার বরাতে একে দেখেন দায়ের দিক থেকে: একজনকে হত্যার জন্য যে কিসাস আসে, তা সবাইকে হত্যার কিসাসের সমান। কুরতুবী নাম ছাড়া আরও কয়েকটি মত যোগ করেন। একটি হলো, সব মুমিন হত্যাকারীর প্রতিপক্ষ হয়ে যায়, কারণ সে সবার উপর জুলুম করেছে। আরেকটি, যে একটি হত্যাকে হালাল ভাবে, সে আসলে শরীয়তকেই অস্বীকার করে সব হত্যাকে হালাল ভাবল। হাসান বসরী এক শব্দে বলেছেন: বোঝা।"
          },
          {
            "en": "Ibn Kathir opens with his own sense: such a killer makes no distinction between one soul and another. After Sa'id ibn Jubayr's reading, that whoever holds the blood of a single Muslim lawful is like one who holds the blood of all people lawful, he remarks that this is one view, and the most evident. As-Sa'di sees a failure of restraint: the killer's daring shows he would not tell this victim from any other. At-Tabari prefers the reading by punishment: no single killing equals the killing of all in immediate harm, so the likeness lies in the burden.",
            "bn": "ইবন কাসীর শুরু করেন নিজের ব্যাখ্যা দিয়ে: এমন হত্যাকারীর কাছে এক প্রাণ আর আরেক প্রাণে কোনো তফাত নেই। সাঈদ ইবন জুবায়রের মত তিনি উদ্ধৃত করেন: যে একজন মুসলিমের রক্ত হালাল মনে করে, সে যেন সব মানুষের রক্ত হালাল মনে করল। এরপর তিনি মন্তব্য করেন, এটি একটি মত, আর এটিই সবচেয়ে স্পষ্ট। সা'দী এখানে দেখেন সংযমের অভাব। হত্যাকারীর এই দুঃসাহসই দেখায়, এই নিহত আর অন্য যে কারও মধ্যে সে তফাত করত না। তাবারী শাস্তির ব্যাখ্যাকেই অগ্রাধিকার দেন। তাঁর যুক্তি, তাৎক্ষণিক ক্ষতির হিসাবে কোনো একটি হত্যা সবাইকে হত্যার সমান নয়, তাই তুলনাটা বোঝার ভারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Giving Life Means Here",
          "bn": "এখানে প্রাণ দেওয়ার মানে"
        },
        "p": [
          {
            "en": "Wa-man ahyaha: and whoever gives it life. Al-Qurtubi notes that the word is used loosely: it means leaving someone alive and rescuing from destruction, for giving life in its true sense, bringing into being, belongs to Allah alone. At-Tabari makes the same point through 2:258, where the man who disputed with Ibrahim (AS) said, I give life and cause death, meaning that he spared whom he could have killed. So, at-Tabari concludes in the reading he prefers, giving life here means that people are safe from one's killing, except where Allah has permitted it.",
            "bn": "ওয়া মান আহইয়াহা: আর যে তাকে বাঁচাল। কুরতুবী লক্ষ করেন, শব্দটি এখানে রূপক অর্থে এসেছে। এর মানে কাউকে জীবিত থাকতে দেওয়া, ধ্বংস থেকে উদ্ধার করা। কারণ প্রকৃত অর্থে প্রাণ দেওয়া, শূন্য থেকে সৃষ্টি করা, কেবল আল্লাহরই কাজ। তাবারী একই কথা বলেন ২:২৫৮ আয়াতের সাহায্যে। সেখানে ইবরাহীম (আঃ)-এর সঙ্গে যে লোকটি তর্ক করেছিল, সে বলেছিল, আমিই জীবন দিই, আমিই মৃত্যু দিই। তার মানে ছিল, যাকে মারতে পারত তাকে সে ছেড়ে দেয়। তাই তাবারীর পছন্দের ব্যাখ্যায় এখানে প্রাণ দেওয়ার অর্থ: মানুষ তার হাতে নিহত হওয়া থেকে নিরাপদ থাকে, আল্লাহ যেখানে অনুমতি দিয়েছেন সেটুকু ছাড়া।"
          },
          {
            "en": "Mujahid, in at-Tabari's reports, says it is to refrain from killing, and in others, to rescue a soul from drowning, burning, a collapsed building or destruction. The report through as-Suddi takes the rescued person's view: for the person saved, it is as if all people were saved. Ibn Zayd, from his father, and al-Hasan read it as pardon: the victim's heir forgoes retaliation, or the victim himself forgives before he dies, and al-Hasan calls it pardon after having the power. Ibn Abbas, in Ikrimah's report, makes it standing by a prophet or a just leader.",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ বলেন, এর মানে হত্যা থেকে বিরত থাকা। অন্য বর্ণনায় তিনি বলেন, ডুবে যাওয়া, আগুনে পোড়া, ধসে পড়া দালান বা কোনো ধ্বংস থেকে কাউকে উদ্ধার করা। সুদ্দীর সূত্রের বর্ণনা উদ্ধার পাওয়া মানুষের দিক থেকে দেখে: যে বেঁচে গেল, তার কাছে যেন সব মানুষই বেঁচে গেল। ইবন যায়দ তাঁর পিতার বরাতে এবং হাসান বসরী একে ক্ষমা হিসেবে পড়েন। নিহতের ওয়ারিস কিসাস ছেড়ে দেয়, কিংবা নিহত ব্যক্তি নিজেই মৃত্যুর আগে মাফ করে দেয়। হাসান একে বলেন ক্ষমতা পাওয়ার পর ক্ষমা। ইকরিমার বর্ণনায় ইবন আব্বাস (রাঃ) একে বলেন নবী বা ন্যায়পরায়ণ ইমামের পাশে দাঁড়ানো।"
          },
          {
            "en": "As-Sa'di places the act inside the person. Whoever spares someone while his own soul urges him to kill, and is held back by fear of Allah, is as one who gave life to all people, because the fear in him keeps him from killing anyone who does not deserve it. The report through Ali ibn Abi Talhah from Ibn Abbas says the same in plainer terms: whoever holds killing forbidden except by right, all people have life from him. Al-Hasan's word for this half was: a reward.",
            "bn": "সা'দী কাজটিকে মানুষের ভেতরে নিয়ে যান। মন যখন কাউকে মেরে ফেলতে উসকে দিচ্ছে, তখনও যে আল্লাহর ভয়ে থেমে যায় আর তাকে ছেড়ে দেয়, সে যেন সব মানুষকে বাঁচাল। কারণ তার ভেতরের এই ভয়ই তাকে এমন কাউকে হত্যা করা থেকে আটকায়, যার হত্যা প্রাপ্য নয়। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা একই কথা আরও সহজে বলে: যে ন্যায্য কারণ ছাড়া হত্যাকে হারাম মানে, সব মানুষ তার কাছ থেকে জীবন পায়। এই অংশের জন্য হাসান বসরীর শব্দ ছিল: প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear Proofs, Then Excess",
          "bn": "সুস্পষ্ট প্রমাণ, তারপরও বাড়াবাড়ি"
        },
        "p": [
          {
            "en": "Wa-laqad ja'athum rusuluna bil-bayyinat: Our messengers came to them with clear proofs. At-Tabari reads the opening as an oath from Allah, and the clear proofs as plain signs and arguments for the truth of what the messengers brought. Then many of them, after that, are musrifun in the land: he takes it to mean they acted in disobedience, opposed Allah's command and prohibition, and followed their desires against their prophets, and he holds that them refers to the Children of Israel. As-Sa'di glosses many of them as many of the people, so that the close reaches beyond a single community.",
            "bn": "ওয়া লাকাদ জাআতহুম রুসুলুনা বিল বাইয়িনাত: আমার রাসূলরা তাদের কাছে সুস্পষ্ট প্রমাণ নিয়ে এসেছিল। তাবারী শুরুর অংশটিকে আল্লাহর পক্ষ থেকে কসম হিসেবে পড়েন। সুস্পষ্ট প্রমাণ মানে, রাসূলরা যা এনেছিলেন তার সত্যতার পক্ষে পরিষ্কার নিদর্শন ও যুক্তি। তারপর তাদের অনেকে এরপরও যমীনে মুসরিফ, মানে সীমা ছাড়িয়ে যায়। তাবারীর ব্যাখ্যায় তারা গুনাহে লিপ্ত হয়েছিল, আল্লাহর আদেশ-নিষেধের বিরোধিতা করেছিল, আর নবীদের বিরুদ্ধে নিজেদের খেয়ালখুশির অনুসরণ করেছিল। তাঁর মতে তাদের বলতে বনী ইসরাঈলকেই বোঝানো হয়েছে। সা'দী অবশ্য তাদের অনেকে কথাটির অর্থ করেন মানুষের অনেকে। ফলে আয়াতের শেষ অংশ একটিমাত্র জনগোষ্ঠীর সীমা ছাড়িয়ে যায়।"
          },
          {
            "en": "Ibn Kathir calls the close a rebuke for committing the forbidden after knowing it forbidden, and gives a historical example: the Jewish tribes around Madinah, Qurayzah, an-Nadir and Qaynuqa, fought on the sides of the Aws and the Khazraj in the wars before Islam, then ransomed captives and paid blood money once the fighting ended. He points to 2:84 and 2:85, where that practice is censured. This is a commentator's account of a past dispute, reported as such. As stated above, it licenses nothing against any living person or community.",
            "bn": "ইবন কাসীর আয়াতের শেষ অংশকে বলেন ভর্ৎসনা: নিষিদ্ধ জেনেও নিষিদ্ধ কাজ করার জন্য। তিনি একটি ঐতিহাসিক উদাহরণও দেন। মদীনার আশপাশের ইহুদি গোত্র কুরাইযা, নাযীর ও কাইনুকা ইসলামের আগের যুদ্ধগুলোতে আওস ও খাযরাজের পক্ষ নিয়ে লড়ত। যুদ্ধ থামলে তারা বন্দীদের মুক্তিপণ দিত আর নিহতদের রক্তপণ দিত। তিনি ২:৮৪ ও ২:৮৫ আয়াতের দিকে ইঙ্গিত করেন, যেখানে এই আচরণের নিন্দা এসেছে। এটি অতীতের এক বিরোধ নিয়ে একজন তাফসীরকারের বিবরণ, আর এখানে সেভাবেই তুলে ধরা হলো। আগেই বলা হয়েছে, আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Home Without Fighting",
          "bn": "না লড়েই ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir relates, through al-A'mash and others from Abu Salih, that Abu Hurayrah went in to Uthman on the day his house was besieged and offered to fight for him. Uthman asked whether it would please him to kill all people, Uthman among them. When he said no, Uthman told him that if he killed one man it would be as if he had killed all people, and told him to go back with his leave, rewarded and not burdened. Abu Hurayrah says he left and did not fight. Ibn Kathir gives the report without a grading.",
            "bn": "ইবন কাসীর আমাশ ও অন্যদের সূত্রে আবূ সালিহ থেকে বর্ণনা করেন: যেদিন উসমান (রাঃ)-এর ঘর অবরুদ্ধ, সেদিন আবূ হুরায়রা (রাঃ) তাঁর কাছে গিয়ে তাঁর পক্ষে লড়তে চাইলেন। উসমান (রাঃ) জিজ্ঞেস করলেন, সব মানুষকে, আর তাদের সঙ্গে আমাকেও, হত্যা করলে কি তুমি খুশি হবে? তিনি বললেন, না। উসমান (রাঃ) বললেন, তুমি যদি একজন মানুষকেও হত্যা করো, তবে যেন সব মানুষকেই হত্যা করলে। তারপর বললেন, আমার অনুমতি নিয়ে ফিরে যাও, তুমি সওয়াব পাবে, গুনাহ নয়। আবূ হুরায়রা (রাঃ) বলেন, আমি ফিরে এলাম, লড়াই করলাম না। ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Of the commentaries fetched for this verse, only Ibn Kathir attaches a saying of the Prophet ﷺ here, a report in Ahmad's Musnad that could not be checked against a collection page, so this article does not quote it. Qatadah's words, in at-Tabari, close the matter: great, by Allah, is its reward, and great its burden; so give it life, son of Adam, with your wealth, and with your pardon if you can. Al-Hasan, in another of at-Tabari's reports, warned that whoever thinks he could kill all people and still have deeds to save him from the Fire has been lied to by his own soul and by Satan.",
            "bn": "এই আয়াতের জন্য সংগৃহীত তাফসীরগুলোর মধ্যে কেবল ইবন কাসীর এখানে নবী ﷺ-এর একটি বাণী যুক্ত করেছেন। সেটি আহমাদের মুসনাদের বর্ণনা, যা কোনো হাদীস সংকলনের পাতায় মিলিয়ে দেখা যায়নি, তাই এ লেখায় তা উদ্ধৃত হলো না। তাবারীর বর্ণনায় কাতাদার কথায় বিষয়টি শেষ হয়: আল্লাহর কসম, এর প্রতিদান বিশাল, এর বোঝাও বিশাল। কাজেই হে আদমসন্তান, তোমার সম্পদ দিয়ে তাকে বাঁচাও, আর পারলে তোমার ক্ষমা দিয়ে। তাবারীর আরেক বর্ণনায় হাসান বসরী সতর্ক করেছেন, কেউ যদি ভাবে সব মানুষকে হত্যা করেও তার এমন আমল থাকবে যা তাকে জাহান্নাম থেকে বাঁচাবে, তবে তার নিজের মন আর শয়তান তাকে মিথ্যা বলেছে।"
          }
        ]
      }
    ]
  },
  "5:33": {
    "sections": [
      {
        "h": {
          "en": "Whose War, Whose Roads",
          "bn": "কার বিরুদ্ধে যুদ্ধ, কার পথে"
        },
        "p": [
          {
            "en": "Innama jaza'u alladhina yuharibuna Allaha wa-rasulahu: the recompense of those who wage war against Allah and His Messenger. At-Tabari ties the verse at once to the verse before it: this is Allah's statement of the ruling on the corruption in the land named in 5:32, teaching His servants what the corrupter deserves. Ibn Kathir defines muharaba as opposition and defiance, a word that fits disbelief and also fits cutting the roads and making travel fearful. Corruption in the land, he adds, covers many kinds of evil; Sa'id ibn al-Musayyib even counted clipping silver and gold coins among them.",
            "bn": "ইন্নামা জাযাউল্লাযীনা ইউহারিবূনাল্লাহা ওয়া রাসূলাহু: যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ করে, তাদের প্রতিফল। তাবারী শুরুতেই আয়াতটিকে আগের আয়াতের সঙ্গে জুড়ে দেন। ৫:৩২ আয়াতে যমীনে যে ফাসাদের কথা এসেছে, এখানে আল্লাহ তার বিধান জানিয়ে দিচ্ছেন, ফাসাদকারী কোন শাস্তির যোগ্য তা বান্দাদের শিখিয়ে দিচ্ছেন। ইবন কাসীর মুহারাবার অর্থ করেন বিরোধিতা ও অমান্য করা। শব্দটা কুফরের বেলায় খাটে, আবার রাস্তা আটকে পথিককে আতঙ্কিত করার বেলায়ও খাটে। তিনি আরও বলেন, যমীনে ফাসাদ বলতে নানা রকম অনিষ্ট বোঝায়। সাঈদ ইবনুল মুসাইয়িব তো সোনা-রুপার মুদ্রা কেটে ছোট করাকেও এর মধ্যে গুনেছেন।"
          },
          {
            "en": "Why war against Allah, when the blows land on travellers? Ma'arif al-Qur'an notes that harb in Arabic is the opposite of salm, peace and security, so its sense here is the spreading of disorder; when a group breaks by force the law that Allah and His Messenger gave, its war is with that law, though its victims are people. As-Sa'di says the best-known view applies the verse to highway robbers who waylay people in villages and open country, take their wealth, kill and terrify them, until people stop using the road and it is cut.",
            "bn": "আঘাত তো পড়ে পথিকের গায়ে, তবে যুদ্ধটা আল্লাহর বিরুদ্ধে কেন? মাআরিফুল কুরআন মনে করিয়ে দেয়, আরবিতে হারব শব্দটা সালমের উল্টো, আর সালম মানে শান্তি ও নিরাপত্তা। তাই এখানে হারবের অর্থ বিশৃঙ্খলা ছড়ানো। আল্লাহ ও তাঁর রাসূল যে বিধান দিয়েছেন, কোনো দল যখন গায়ের জোরে তা ভাঙে, তখন তাদের লড়াই আসলে সেই বিধানের বিরুদ্ধে, যদিও মার খায় মানুষ। সা'দী বলেন, সবচেয়ে প্রসিদ্ধ মত হলো, আয়াতটি রাহাজানদের নিয়ে। তারা গ্রামে আর খোলা প্রান্তরে মানুষের পথ আটকায়, মাল কেড়ে নেয়, খুন করে, ভয় দেখায়। শেষে মানুষ সে পথে চলাই বন্ধ করে দেয়, আর পথটাই কেটে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Muharib?",
          "bn": "মুহারিব আসলে কে?"
        },
        "p": [
          {
            "en": "The scholars did not agree on who earns the name. At-Tabari records Qatadah and Ata al-Khurasani: it is the robber who cuts the road. Al-Awza'i widened it to the robber who openly overpowers people, in a city or elsewhere. Malik, asked whether there can be such war inside a city, said yes: the muharib is whoever bears arms against Muslims in a city or in open land, with no feud or enmity between them. Ibn Kathir names Malik, al-Awza'i, al-Layth ibn Sa'd, ash-Shafi'i and Ahmad for the view that city and road are alike.",
            "bn": "এ নাম কার উপর বসবে, তা নিয়ে আলেমরা একমত হননি। তাবারী কাতাদা ও আতা আল-খুরাসানীর কথা আনেন: মুহারিব সেই ডাকাত, যে রাস্তা কেটে দেয়। আওযাঈ পরিধিটা বাড়িয়েছেন: শহরে হোক বা বাইরে, যে ডাকাত প্রকাশ্যে মানুষকে কাবু করে, সে-ই মুহারিব। মালিককে জিজ্ঞেস করা হয়েছিল, শহরের ভেতরেও কি এমন যুদ্ধ হতে পারে? তিনি বলেন, হ্যাঁ। মুহারিব হলো সে, যে শহরে বা খোলা প্রান্তরে মুসলমানদের বিরুদ্ধে অস্ত্র তোলে, অথচ তাদের সঙ্গে তার কোনো পুরোনো বিবাদ বা শত্রুতা নেই। শহর আর রাস্তা সমান, এই মতের পক্ষে ইবন কাসীর নাম নেন মালিক, আওযাঈ, লাইস ইবন সা'দ, শাফেঈ ও আহমাদের।"
          },
          {
            "en": "Abu Hanifah and his companions held that this war happens only on the roads, not in towns; Ibn Kathir gives their reason: in a town a victim who cries out can be helped, while on a distant road no one comes. At-Tabari chose the wider view: the muharib is whoever wages war on the routes of the Muslims and of those under their protection, or raids them in their towns and villages. Ma'arif al-Qur'an adds a limit: armed robbery, not ordinary thieves and pickpockets.",
            "bn": "আবু হানীফা ও তাঁর সঙ্গীদের মত, এ যুদ্ধ হয় কেবল রাস্তায়, শহরে নয়। ইবন কাসীর তাঁদের যুক্তিও দেন: শহরে বিপদে পড়া মানুষ চিৎকার করলে সাহায্য পায়, দূরের রাস্তায় কেউ আসে না। তাবারী বেছে নেন প্রশস্ত মতটি। তাঁর মতে মুহারিব সে, যে মুসলমানদের আর তাদের আশ্রিতদের চলাচলের পথে যুদ্ধ বাধায়, কিংবা তাদের শহর-গ্রামে হানা দেয়। মাআরিফুল কুরআন একটা সীমা টেনে দেয়: আয়াত সশস্ত্র ডাকাতির কথা বলছে, সাধারণ চোর বা পকেটমারের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Treaty-Breakers, Idolaters, or Urayna",
          "bn": "চুক্তিভঙ্গকারী, মুশরিক, না উরাইনা"
        },
        "p": [
          {
            "en": "On why the verse came down, the commentators record three main reports. At-Tabari begins with Ibn Abbas, through Ali ibn Abi Talhah, and with ad-Dahhak: some People of the Book had a treaty with the Prophet ﷺ, broke it and spread corruption, and Allah let him choose how to punish them. Al-Baghawi adds al-Kalbi's version, about the people of Hilal ibn Uwaymir, who had a pact with the Prophet ﷺ. The second report, from Ikrimah and al-Hasan al-Basri, says the verse concerns the idolaters; Abu Dawud carries the same from Ibn Abbas through Ikrimah.",
            "bn": "আয়াতটি কেন নাযিল হলো, এ নিয়ে তাফসীরকারেরা প্রধানত তিনটি বর্ণনা উল্লেখ করেন। তাবারী শুরু করেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) আর দাহহাকের বর্ণনা দিয়ে। আহলে কিতাবের একদল লোক নবী ﷺ-এর সঙ্গে চুক্তিবদ্ধ ছিল। তারা চুক্তি ভেঙে ফাসাদ ছড়ায়, আর আল্লাহ তাদের শাস্তির ধরন বেছে নেওয়ার ভার নবী ﷺ-এর হাতে দেন। বাগাভী যোগ করেন কালবীর বর্ণনা, যা হিলাল ইবন উওয়াইমিরের গোত্রকে নিয়ে, যার সঙ্গে নবী ﷺ-এর সন্ধি ছিল। দ্বিতীয় বর্ণনাটি ইকরিমা ও হাসান বাসরীর: আয়াতটি মুশরিকদের নিয়ে। আবু দাউদ ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকেও একই কথা এনেছেন।"
          },
          {
            "en": "The third report, which al-Qurtubi says the majority hold, is that it came down about men of Ukl and Urayna; al-Baghawi gives it from Sa'id ibn Jubayr. Al-Qurtubi calls the idolaters report weak, citing 8:38, and quotes Abu Thawr: the exception in 5:34 would mean nothing for idolaters, whose blood becomes inviolable once they accept Islam, even after capture. At-Tabari judges that the verse came after the Prophet's ﷺ dealing with the men of Urayna, to make known the ruling on whoever wages such war. Ibn Kathir calls it sound that the verse is general, for idolaters and anyone else who does these things.",
            "bn": "তৃতীয় বর্ণনাটিকে কুরতুবী অধিকাংশের মত বলেছেন: আয়াত নাযিল হয়েছে উকল ও উরাইনা গোত্রের কিছু লোককে নিয়ে। বাগাভী এটি এনেছেন সাঈদ ইবন জুবাইরের সূত্রে। মুশরিকদের বর্ণনাটিকে কুরতুবী দুর্বল বলেন, দলিল দেন ৮:৩৮ আয়াত থেকে। সঙ্গে আবু সাওরের যুক্তি আনেন: মুশরিক বন্দি হওয়ার পরও ইসলাম গ্রহণ করলে তার রক্ত হারাম হয়ে যায়, তাই ৫:৩৪ আয়াতের ব্যতিক্রমের তাদের বেলায় কোনো অর্থই থাকে না। তাবারীর বিচারে উরাইনার লোকদের সঙ্গে নবী ﷺ যা করেছিলেন, তার পরে আয়াতটি আসে, এমন যুদ্ধে যে নামে তার বিধান জানিয়ে দিতে। ইবন কাসীরের কাছে সঠিক মত হলো, আয়াতটি সাধারণ: মুশরিক হোক বা অন্য কেউ, যে এসব কাজ করবে, তার উপরই খাটবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Anas Saw at the Harrah",
          "bn": "হাররায় আনাস (রাঃ) যা দেখেছিলেন"
        },
        "p": [
          {
            "en": "At-Tirmidhi records it from Anas: Some people of Urayna came to Madinah and found its climate unhealthy. The Messenger of Allah ﷺ sent them out among the camels of the sadaqah and said: Drink of their milk and their urine. They killed the herdsman of the Messenger of Allah ﷺ, drove off the camels and turned back from Islam. They were brought to the Prophet ﷺ, and he cut off their hands and feet from opposite sides, branded their eyes and left them in the Harrah. Anas said: I saw one of them biting at the ground with his mouth until they died. At-Tirmidhi (72) grades it hasan sahih.",
            "bn": "তিরমিযী আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: উরাইনা গোত্রের কিছু লোক মদীনায় এল, কিন্তু এখানকার আবহাওয়া তাদের সইল না। রাসূলুল্লাহ ﷺ তাদের সাদাকার উটের পালে পাঠিয়ে দিলেন আর বললেন, এগুলোর দুধ ও পেশাব পান করো। তারা রাসূলুল্লাহ ﷺ-এর রাখালকে হত্যা করল, উটগুলো তাড়িয়ে নিয়ে গেল, আর ইসলাম ত্যাগ করল। তাদের নবী ﷺ-এর কাছে আনা হলো। তিনি বিপরীত দিক থেকে তাদের হাত-পা কেটে দিলেন, চোখে তপ্ত শলাকা দিলেন, আর তাদের হাররায় ফেলে রাখলেন। আনাস (রাঃ) বলেন, আমি তাদের একজনকে দেখেছি মুখ দিয়ে মাটি কামড়াচ্ছে, এভাবেই তারা মারা গেল। তিরমিযী (৭২) একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "That wording does not mention the verse. Abu Dawud (4366) carries the story from Anas through another chain, which ends: then Allah, Blessed and Exalted, revealed concerning that: the recompense of those who wage war against Allah and His Messenger. Abu Dawud gives no grading of his own on that page. Al-Bukhari (233) has the story as well, through Abu Qilabah from Anas, and records Abu Qilabah's comment on these men: they stole, killed, disbelieved after their faith, and waged war against Allah and His Messenger.",
            "bn": "এই বর্ণনায় আয়াতের উল্লেখ নেই। আবু দাউদ (৪৩৬৬) আনাস (রাঃ) থেকে কাহিনিটি আরেকটি সনদে এনেছেন, যার শেষে আছে: তখন বরকতময় মহান আল্লাহ এ বিষয়ে নাযিল করলেন, যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ করে তাদের প্রতিফল...। সেখানে আবু দাউদ নিজে কোনো মান নির্ধারণ করেননি। বুখারীও (২৩৩) আবু কিলাবার সূত্রে আনাস (রাঃ) থেকে কাহিনিটি এনেছেন। সঙ্গে এই লোকদের সম্পর্কে আবু কিলাবার মন্তব্যও রেখেছেন: তারা চুরি করেছে, খুন করেছে, ঈমান আনার পর কুফরি করেছে, আর আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ করেছে।"
          },
          {
            "en": "The branding of the eyes drew different explanations. Ibn Kathir cites Muslim, from Anas, that it was done because they had done the same to the herdsmen, so it was retaliation; at-Tirmidhi (73), giving that report, calls it gharib. Muhammad ibn Sirin said it happened before the hudud came down, which Ibn Kathir doubts, since the story is late. Abu az-Zinad, in a report Abu Dawud (4370) gives without naming a Companion, says the verse came as a reproof; al-Awza'i rejected that, in Ibn Kathir: the punishment was for those men alone, and the verse came for those who waged war after them.",
            "bn": "চোখে তপ্ত শলাকা দেওয়ার ব্যাখ্যা একরকম নয়। ইবন কাসীর মুসলিমের বরাতে আনাস (রাঃ)-এর কথা আনেন: তারা রাখালদের চোখের সঙ্গে ঠিক এমনটাই করেছিল, তাই এটা ছিল কিসাস। তিরমিযী (৭৩) এই বর্ণনা এনে একে গরীব বলেছেন। মুহাম্মাদ ইবন সীরীন বলেন, ঘটনাটি হুদূদের বিধান নাযিলের আগের। ইবন কাসীর এতে সংশয় প্রকাশ করেন, কারণ ঘটনাটি পরের দিকের। আবু দাউদে (৪৩৭০) কোনো সাহাবীর নাম ছাড়া আবুয যিনাদের একটি বর্ণনা আছে: আয়াতটি এসেছিল তিরস্কার হিসেবে। আওযাঈ এ কথা মানেননি, ইবন কাসীর তা উল্লেখ করেছেন। তাঁর মতে সে শাস্তি ছিল কেবল ওই লোকদের জন্য, আর আয়াতটি এসেছে তাদের পরে যারা যুদ্ধ করবে তাদের জন্য।"
          },
          {
            "en": "Qatadah, in al-Baghawi, says it reached him that after this the Prophet ﷺ would urge charity and forbid mutilation, and al-Layth ibn Sa'd, in the same place, reads the verse as saying: this is their recompense, not mutilation. Whether the verse abrogated the earlier act is itself disputed; Ibn Kathir says that claim needs examination, and that whoever makes it must show the abrogating text came later.",
            "bn": "বাগাভীতে কাতাদা বলেন, তাঁর কাছে খবর পৌঁছেছে যে এরপর নবী ﷺ সাদাকার প্রতি উৎসাহ দিতেন আর মুসলা, অর্থাৎ অঙ্গবিকৃতি, নিষেধ করতেন। একই জায়গায় লাইস ইবন সা'দ আয়াতটির বক্তব্য এভাবে পড়েন: তাদের প্রতিফল এটাই, অঙ্গবিকৃতি নয়। তবে আয়াতটি আগের সেই কাজকে রহিত করেছে কি না, তা নিয়েও মতভেদ আছে। ইবন কাসীর বলেন, এ দাবি যাচাইসাপেক্ষ, আর যিনি এ দাবি করবেন, রহিতকারী বিধানটি যে পরে এসেছে তা তাঁকেই দেখাতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aw: A Choice or a Scale",
          "bn": "আও: বাছাই, না অপরাধের মাপ"
        },
        "p": [
          {
            "en": "The verse joins its four penalties with aw, or, and the sharpest dispute turns on that word. On the first reading it gives the ruler a choice. Ibn Kathir has it from Ibn Abbas through Ali ibn Abi Talhah: whoever bears arms in the land of Islam and makes the road fearful, and is then captured, the imam of the Muslims may kill him, crucify him or cut off his hand and foot, as he wills. With it he names Sa'id ibn al-Musayyib, Mujahid, Ata, al-Hasan al-Basri, Ibrahim an-Nakha'i and ad-Dahhak, and a like report from Malik.",
            "bn": "আয়াতটি চারটি শাস্তিকে জুড়েছে আও, অর্থাৎ অথবা দিয়ে, আর সবচেয়ে তীক্ষ্ণ মতভেদ এই শব্দটিকে ঘিরেই। প্রথম পাঠে শব্দটি শাসককে বাছাইয়ের অধিকার দেয়। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: ইসলামের ভূমিতে যে অস্ত্র তোলে আর পথকে ভীতিকর করে, তারপর ধরা পড়ে, মুসলমানদের ইমাম চাইলে তাকে হত্যা করবেন, চাইলে শূলে চড়াবেন, চাইলে তার হাত ও পা কাটবেন। এই মতের সঙ্গে তিনি নাম নেন সাঈদ ইবনুল মুসাইয়িব, মুজাহিদ, আতা, হাসান বাসরী, ইবরাহীম নাখাঈ ও দাহহাকের। মালিক থেকেও এমন বর্ণনা আছে বলে জানান।"
          },
          {
            "en": "Their ground is the word itself: Ibn Kathir notes that aw gives a choice in 5:95, 2:196 and 5:89, so it should here too. Al-Qurtubi quotes an-Nahhas: this reading sits closer to the outward wording, while those who grade the penalties end up joining two of them, killing and crucifying, which neither the verse nor the meaning of aw supports. As-Sa'di grants that choice is the outward sense of the wording, and Ma'arif al-Qur'an adds that even on this view the ruler weighs the robbers' strength and the gravity of their crime.",
            "bn": "তাঁদের দলিল শব্দটি নিজেই। ইবন কাসীর দেখান, ৫:৯৫, ২:১৯৬ ও ৫:৮৯ আয়াতে আও বাছাইয়ের অর্থ দেয়, তাই এখানেও তা-ই হওয়া উচিত। কুরতুবী নাহহাসের কথা উদ্ধৃত করেন: এই পাঠ আয়াতের বাহ্যিক শব্দের বেশি কাছাকাছি। যারা শাস্তিকে অপরাধের ধাপে ভাগ করেন, তাঁরা শেষ পর্যন্ত দুটি শাস্তি একসঙ্গে চাপান, হত্যা আর শূল। অথচ আয়াত বা আও শব্দের অর্থ কোনোটাই তা সমর্থন করে না। সা'দীও মানেন যে বাছাইয়ের অর্থটাই শব্দের বাহ্যিক অর্থ। মাআরিফুল কুরআন যোগ করে, এই মতেও শাসক ডাকাতদের শক্তি আর অপরাধের গুরুত্ব বিবেচনা করেই সিদ্ধান্ত নেবেন।"
          },
          {
            "en": "The second reading makes aw a scale matched to the crime. Ash-Shafi'i transmits it from Ibn Abbas, in Ibn Kathir and al-Baghawi: robbers who kill and take wealth are killed and crucified; who kill without taking wealth are killed; who take wealth without killing lose a hand and a foot from opposite sides; who only terrify the road are banished. Ibn Kathir calls it the majority view; al-Baghawi names Qatadah, al-Awza'i and ash-Shafi'i, Ma'arif al-Qur'an adds Abu Hanifah and Ahmad; at-Tabari chooses it, and as-Sa'di sees it in the verse's wisdom. Ibn Abbas thus stands on both sides, through different chains, and the disagreement stands.",
            "bn": "দ্বিতীয় পাঠে আও হলো অপরাধ অনুযায়ী শাস্তির মাপ। ইবন কাসীর ও বাগাভীতে শাফেঈ ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ডাকাতরা খুন করে মালও নিলে তাদের হত্যা করে শূলে চড়ানো হবে। খুন করে মাল না নিলে শুধু হত্যা। খুন না করে মাল নিলে বিপরীত দিক থেকে হাত ও পা কাটা হবে। আর শুধু পথে ভয় ছড়ালে নির্বাসন। ইবন কাসীর একে অধিকাংশের মত বলেন। বাগাভী নাম নেন কাতাদা, আওযাঈ ও শাফেঈর, মাআরিফুল কুরআন যোগ করে আবু হানীফা ও আহমাদকে। তাবারী এ মতটিই বেছে নেন, আর সা'দী আয়াতের হিকমতের মধ্যে এরই ইঙ্গিত দেখেন। ভিন্ন ভিন্ন সনদে ইবন আব্বাস (রাঃ) তাই দুই পক্ষেই আছেন, আর মতভেদটি মতভেদ হিসেবেই থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nafy: Banished or Confined",
          "bn": "নাফি: নির্বাসন, না বন্দিত্ব"
        },
        "p": [
          {
            "en": "Aw yunfaw min al-ard: or be banished from the land. At-Tabari sets out three readings. Some said it means being hunted until caught and punished, or until the man flees the land of Islam; Ibn Kathir names for this Ibn Abbas, Anas, Sa'id ibn Jubayr, az-Zuhri, al-Layth and Malik. Others said he is sent from his town to another; Ata al-Khurasani says from garrison district to garrison district for years, without leaving the land of Islam. Abu Hanifah and his companions said that nafy here means imprisonment.",
            "bn": "আও ইউনফাও মিনাল আরদ: অথবা দেশ থেকে তাদের নির্বাসিত করা হবে। তাবারী এর তিনটি পাঠ তুলে ধরেন। কেউ বলেছেন, এর মানে ধরা পড়া ও শাস্তি পাওয়া পর্যন্ত তাকে ধাওয়া করা, কিংবা যতক্ষণ না সে ইসলামের ভূমি ছেড়ে পালায়। এই মতের পক্ষে ইবন কাসীর নাম নেন ইবন আব্বাস (রাঃ), আনাস (রাঃ), সাঈদ ইবন জুবাইর, যুহরী, লাইস ও মালিকের। অন্যরা বলেছেন, তাকে তার শহর থেকে অন্য শহরে পাঠানো হবে। আতা আল-খুরাসানী বলেন, বছরের পর বছর এক সেনানিবাস এলাকা থেকে আরেকটিতে, তবে ইসলামের ভূমির বাইরে নয়। আবু হানীফা ও তাঁর সঙ্গীরা বলেছেন, এখানে নাফি মানে কারাবন্দি করা।"
          },
          {
            "en": "Umar ibn al-Khattab, in al-Baghawi and al-Qurtubi, was the first to imprison, saying: I hold him until I know his repentance, and I do not banish him to a town where he will harm its people. At-Tabari combines the two: he is sent from his town to another and held in prison there until his repentance shows. The other penalties fall after capture, he reasons, so flight cannot be the banishment; and a move between towns removes him from one land, not from the land, which only confinement does. Al-Qurtubi calls Malik's like view the clear one, and the Muyassar reads it the same way.",
            "bn": "বাগাভী ও কুরতুবী জানান, উমর ইবনুল খাত্তাব (রাঃ) প্রথম কারাগারে বন্দি রাখার ব্যবস্থা করেন। তিনি বলেছিলেন, আমি তাকে আটকে রাখব যতক্ষণ না তার তওবা বুঝতে পারি। অন্য শহরে পাঠাব না, পাঠালে সেখানকার মানুষকে কষ্ট দেবে। তাবারী দুটি মতকে মিলিয়ে নেন: তাকে নিজের শহর থেকে অন্য শহরে পাঠানো হবে, আর তওবা স্পষ্ট না হওয়া পর্যন্ত সেখানে কারাগারে রাখা হবে। তাঁর যুক্তি, অন্য শাস্তিগুলো আসে ধরা পড়ার পরে, তাই পালিয়ে যাওয়াকে নির্বাসন বলা যায় না। আবার এক শহর থেকে আরেক শহরে সরালে সে এক জায়গা থেকে সরে, গোটা দেশ থেকে নয়। সেটা সম্ভব কেবল আটকে রাখলে। মালিকের কাছাকাছি মতটিকে কুরতুবী স্পষ্ট মত বলেছেন, আর মুয়াসসারও একই ব্যাখ্যা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back Before Capture",
          "bn": "ধরা পড়ার আগেই ফেরা"
        },
        "p": [
          {
            "en": "Then 5:34 opens a door: except those who repent before you overpower them; know that Allah is Forgiving, Merciful. Al-Qurtubi gives the ruling with Malik, ash-Shafi'i, Abu Thawr and the people of opinion: if they come in repenting, the ruler has no path against them and the hadd owed to Allah falls away, but people's rights remain, retaliation for life and wounds and liability for what they took, which the victims' heirs may pardon.",
            "bn": "তারপর ৫:৩৪ আয়াত একটা দরজা খুলে দেয়: তবে তোমরা কাবু করার আগেই যারা তওবা করে, তারা ছাড়া। জেনে রাখো, আল্লাহ ক্ষমাশীল, পরম দয়ালু। কুরতুবী মালিক, শাফেঈ, আবু সাওর ও আহলুর রায়ের মত হিসেবে বিধানটি জানান। তারা যদি তওবা করে নিজেরাই চলে আসে, তবে শাসকের আর তাদের উপর কোনো পথ থাকে না, আল্লাহর হক হিসেবে যে হদ্দ ছিল তা রহিত হয়ে যায়। তবে মানুষের হক থেকে যায়: প্রাণ ও জখমের কিসাস, আর যা নিয়েছে বা নষ্ট করেছে তার দায়। ক্ষতিগ্রস্তদের উত্তরাধিকারীরা চাইলে তা মাফ করতে পারে।"
          },
          {
            "en": "Ibn Kathir relates from ash-Sha'bi that Harithah ibn Badr had spread corruption in Basrah, and when this verse was put to Ali on his behalf, Ali wrote him a guarantee of safety.  Ma'arif al-Qur'an notes that this is the only hadd that repentance before arrest drops, and only when conduct bears the repentance out; after arrest it does not lift the worldly penalty. The Hereafter is another account: Ibn Kathir reports at-Tabari that the great punishment is for those who die unrepentant.",
            "bn": "ইবন কাসীর শা'বী থেকে বর্ণনা করেন, হারিসা ইবন বদর বসরায় ফাসাদ ছড়িয়েছিল। হারিসার পক্ষ থেকে আলী (রাঃ)-এর সামনে এই আয়াতের প্রসঙ্গ তোলা হলে তিনি তাকে নিরাপত্তার লিখিত অঙ্গীকার দেন। মাআরিফুল কুরআন বলে, গ্রেপ্তারের আগে তওবা করলে মাফ হয়, হুদূদের মধ্যে এমন হদ্দ কেবল এটিই। তাও তখনই, যখন তার আচরণ তওবার সত্যতা প্রমাণ করে। গ্রেপ্তারের পরের তওবায় দুনিয়ার শাস্তি ওঠে না। আখিরাতের হিসাব আলাদা: ইবন কাসীর তাবারীর বরাতে জানান, মহাশাস্তি তাদের জন্য, যারা তওবা ছাড়াই মারা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Court's Sentence, Not a Licence",
          "bn": "বিচারকের রায়, ব্যক্তির হাতে নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. These are penalties that a lawful court applies after due process: a charge, proof, and a judgment by legitimate authority. They are not a licence for any individual or group to judge, punish or take up arms on their own, and this verse licenses nothing against any living person or community. The commentators frame it the same way: as-Sa'di has the imam or his deputy carry out the penalty, al-Qurtubi records consensus that the ruler, not the victim's kin, takes charge of a muharib, and Ma'arif al-Qur'an says the least doubt in the proof drops a hadd.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই শাস্তিগুলো প্রয়োগ করে বৈধ আদালত, যথাযথ বিচারপ্রক্রিয়া শেষ হওয়ার পর: অভিযোগ, প্রমাণ, আর বৈধ কর্তৃপক্ষের রায়। কোনো ব্যক্তি বা দল নিজেরা বিচার করবে, সাজা দেবে বা অস্ত্র হাতে নেবে, এমন কোনো অনুমতি এখানে নেই। এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুরই অনুমতি দেয় না। তাফসীরকারেরাও বিষয়টি এভাবেই সাজান। সা'দীর কথায় শাস্তি কার্যকর করবেন ইমাম বা তাঁর প্রতিনিধি। কুরতুবী আলেমদের ঐকমত্য উল্লেখ করেন যে মুহারিবের বিষয়টি শাসকের হাতে, নিহতের আত্মীয়দের হাতে নয়। আর মাআরিফুল কুরআন বলে, প্রমাণে সামান্য সন্দেহ থাকলেও হদ্দ রহিত হয়ে যায়।"
          },
          {
            "en": "What the verse guards is the road. Al-Qurtubi explains the disgrace through the harm: most earning comes from trade and travel, and when the road is made fearful people stay home and their livelihood is cut, so Allah set heavy penalties to deter it and keep that door open. As-Sa'di turns it around: clearing the land of corrupters and making the roads safe is among the greatest good deeds. And the passage moves at once, in 5:35, to fearing Allah and seeking nearness to Him.",
            "bn": "আয়াতটি আসলে পাহারা দিচ্ছে পথকে। কুরতুবী লাঞ্ছনার কারণ বোঝান ক্ষতির দিক থেকে। মানুষের রোজগারের বড় অংশ আসে ব্যবসা আর সফর থেকে। পথ ভীতিকর হলে মানুষ ঘরে বসে থাকে, রুজির পথ বন্ধ হয়ে যায়। তাই আল্লাহ কঠোর শাস্তি নির্ধারণ করেছেন, যাতে এ কাজ থেকে মানুষ বিরত থাকে আর ব্যবসার দরজা খোলা থাকে। সা'দী একই কথা উল্টো দিক থেকে বলেন: যমীনকে ফাসাদকারীদের থেকে মুক্ত করা আর পথঘাট নিরাপদ রাখা সবচেয়ে বড় নেক আমলগুলোর একটি। আর ঠিক পরেই, ৫:৩৫ আয়াতে, কথা চলে যায় আল্লাহকে ভয় করা আর তাঁর নৈকট্য খোঁজার দিকে।"
          }
        ]
      }
    ]
  },
  "5:35": {
    "sections": [
      {
        "h": {
          "en": "Three Verses Between Two Penalties",
          "bn": "দুই দণ্ডবিধির মাঝে তিন আয়াত"
        },
        "p": [
          {
            "en": "This verse stands inside a run of law. Verses 5:33 and 5:34 set the penalty for those who wage war against Allah and His Messenger and spread corruption in the land, with an exception for those who repent before they are overpowered. Verse 5:38 will set the penalty for theft. Between them come three verses, and this call to the believers is the first. Ma'arif al-Qur'an reads the placement as deliberate: the Qur'an does not leave a penalty standing as a cold command, but turns at once to the heart that has to keep it.",
            "bn": "আয়াতটি বসেছে একের পর এক বিধানের মাঝখানে। ৫:৩৩ ও ৫:৩৪ আয়াতে আছে তাদের শাস্তি, যারা আল্লাহ ও তাঁর রাসূলের বিরুদ্ধে যুদ্ধ করে আর দেশে ফাসাদ ছড়ায়। ধরা পড়ার আগে যারা তওবা করে, তাদের জন্য সেখানে ছাড়ও আছে। সামনে ৫:৩৮ আয়াতে আসবে চুরির শাস্তি। এ দুইয়ের মাঝে তিনটি আয়াত, আর মুমিনদের প্রতি এই ডাক তার প্রথমটি। মাআরিফুল কুরআনের মতে এই বিন্যাস ইচ্ছাকৃত। কুরআন শাস্তির বিধান শুকনো হুকুমের মতো ফেলে রেখে চলে যায় না। সঙ্গে সঙ্গে সে ফিরে তাকায় সেই অন্তরের দিকে, যাকে বিধানটা মেনে চলতে হবে।"
          },
          {
            "en": "Its reason is plain. A penalty can stop a crime done in the open; only the fear of Allah reaches what is done in secret. That, says Ma'arif, is why words like fear Allah recur after laws of crime and punishment, and why the Hereafter is set before the reader ahead of the next ruling. The verse itself is short, thirteen Arabic words, and it does not mention criminals at all. It speaks to people who already believe, and asks them for more than staying clear of a court.",
            "bn": "কারণটা সোজা। শাস্তির ভয় প্রকাশ্য অপরাধ ঠেকাতে পারে, কিন্তু গোপনে যা ঘটে সেখানে পৌঁছায় কেবল আল্লাহর ভয়। মাআরিফ বলে, এজন্যই অপরাধ ও শাস্তির বিধানের পরে বারবার আসে 'আল্লাহকে ভয় করো' জাতীয় কথা। পরের বিধানে যাওয়ার আগে পাঠকের সামনে তুলে ধরা হয় আখিরাত। আয়াতটি ছোট, আরবিতে মাত্র ১৩টি শব্দ। এতে অপরাধীদের কোনো উল্লেখই নেই। কথা বলা হচ্ছে তাদের সঙ্গে, যারা আগে থেকেই ঈমান এনেছে। আর তাদের কাছে চাওয়া হচ্ছে আদালত এড়িয়ে চলার চেয়ে অনেক বেশি কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Joined to Obedience",
          "bn": "আনুগত্যের সঙ্গে জোড়া তাকওয়া"
        },
        "p": [
          {
            "en": "At-Tabari opens with the address itself. O you who have believed means those who believed Allah and His Messenger in what He told them, in the reward He promised and the punishment He warned of. Then ittaqu Allah: answer Allah, he says, in what He commanded and forbade, by obeying Him in it, and make your faith and your belief in your Lord and your Prophet real through righteous deeds. Taqwa here is not a mood. It is a reply, given in conduct, to orders already received.",
            "bn": "তাবারী শুরু করেন সম্বোধনটি দিয়েই। 'হে ঈমানদারগণ' মানে যারা আল্লাহ ও তাঁর রাসূলকে বিশ্বাস করেছে তাঁর দেওয়া খবরে, তাঁর প্রতিশ্রুত সওয়াবে আর তাঁর সতর্ক করা শাস্তিতে। তারপর ইত্তাকুল্লাহ। তাবারী বলেন, আল্লাহ যা আদেশ করেছেন আর যা নিষেধ করেছেন, তাতে তাঁর আনুগত্য করে তাঁর ডাকে সাড়া দাও। নেক আমল দিয়ে নিজেদের ঈমানকে, রব ও নবীর প্রতি বিশ্বাসকে সত্য করে তোলো। এখানে তাকওয়া কোনো মনের অবস্থা নয়। আগে পাওয়া হুকুমের জবাব, যা দিতে হয় আচরণ দিয়ে।"
          },
          {
            "en": "Ibn Kathir draws a finer line. When taqwa is paired with obedience, he says, it means holding back from what is forbidden and leaving what is prohibited, and the obedience follows in the next clause. As-Sa'di describes the holding back as work: the servant strives and spends all he can to avoid what angers Allah, the sins of the heart, the tongue and the limbs, outward and inward, and asks Allah's help in leaving them. So the verse opens with a pair: first leaving, then seeking.",
            "bn": "ইবন কাসীর এখানে একটা সূক্ষ্ম পার্থক্য দেখান। তাঁর কথায়, তাকওয়া যখন আনুগত্যের সঙ্গে জোড়া হয়ে আসে, তখন এর অর্থ হারাম থেকে বিরত থাকা আর নিষিদ্ধ কাজ ছেড়ে দেওয়া। আনুগত্যের কথা আসে পরের বাক্যে। সা'দী এই বিরত থাকাকেও খাটুনি হিসেবে দেখান। বান্দা সাধ্যের সবটুকু দিয়ে চেষ্টা করে আল্লাহর অসন্তুষ্টির কাজ এড়াতে। অন্তরের, জিভের আর অঙ্গপ্রত্যঙ্গের গুনাহ, প্রকাশ্য ও গোপন সবই। আর সেগুলো ছাড়তে সে আল্লাহর সাহায্য চায়। তাই আয়াতের শুরুতেই এক জোড়া কাজ: আগে ছাড়া, তারপর খোঁজা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Built on Seeking",
          "bn": "খোঁজা থেকে গড়া শব্দ"
        },
        "p": [
          {
            "en": "Wa-btaghu ilayhi al-wasilah. Al-Baghawi glosses ibtaghu simply as seek, and al-wasilah as al-qurbah, nearness. The word, he says, is on the pattern fa'ilah, from tawassala ila fulan bi-kadha, to draw near to someone by means of something, and its plural is wasa'il. At-Tabari gives the same derivation and supports it from poetry, including a line of Antarah, and another in which, once the slanderers grow heedless, the lovers' bond returns, and with it clear friendship and the wasa'il between them.",
            "bn": "ওয়াবতাগূ ইলাইহিল ওয়াসীলাহ। বাগাভী ইবতাগূ শব্দের অর্থ করেন সোজা 'খোঁজো', আর আল-ওয়াসীলার অর্থ আল-কুরবাহ, অর্থাৎ নৈকট্য। তাঁর কথায় শব্দটি ফাঈলাহ ওজনের। এসেছে 'তাওয়াসসালা ইলা ফুলানিন বিকাযা' থেকে, মানে কোনো কিছুর মাধ্যমে কারও কাছাকাছি হওয়া। বহুবচন ওয়াসাইল। তাবারীও একই উৎস দেখান, আর প্রমাণ আনেন কবিতা থেকে। তার মধ্যে আছে আনতারার একটি পঙক্তি। আরেকটি পঙক্তিতে কবি বলেন, নিন্দুকেরা অমনোযোগী হলেই আবার মিলন ফিরে আসে, ফিরে আসে নির্মল বন্ধুত্ব আর পরস্পরের মাঝে ওয়াসাইল।"
          },
          {
            "en": "Al-Qurtubi takes the root back further. Salta as'alu means I sought, he says, and two people yatasawalan when each seeks something from the other; so the origin of the word is seeking, and al-wasilah is the nearness through which a person ought to seek. Ma'arif al-Qur'an, citing al-Jawhari's Sihah and ar-Raghib's Mufradat, adds a shade of feeling: the form with sin denotes seeking nearness with longing and love. The verse joins a verb of seeking to a noun that already means seeking.",
            "bn": "কুরতুবী শব্দের মূলকে আরও পেছনে নিয়ে যান। তাঁর ব্যাখ্যায় 'সালতু আসআলু' মানে আমি চাইলাম। আর দুজন মানুষ 'ইয়াতাসাওয়ালান' বলা হয় তখন, যখন প্রত্যেকে অন্যের কাছে কিছু চায়। কাজেই শব্দটির মূলে আছে চাওয়া বা খোঁজা। আল-ওয়াসীলাহ সেই নৈকট্য, যার মাধ্যমে কিছু চাওয়া উচিত। মাআরিফুল কুরআন জাওহারীর সিহাহ আর রাগিবের মুফরাদাতের বরাত দিয়ে এতে একটা অনুভূতির রং যোগ করে। 'সীন' দিয়ে লেখা রূপটি বোঝায় আকুলতা আর ভালোবাসা নিয়ে কাছে যেতে চাওয়া। আয়াতটি খোঁজার একটি ক্রিয়ার সঙ্গে জুড়ে দিয়েছে এমন এক বিশেষ্য, যার নিজের অর্থেই খোঁজা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qurbah, in Many Voices",
          "bn": "বহু কণ্ঠে একই অর্থ"
        },
        "p": [
          {
            "en": "On what the command asks for, the early voices speak together. Ibn Kathir reports through Sufyan ath-Thawri, from Talhah, from Ata, that Ibn Abbas said: al-qurbah, nearness. The same, he says, was said by Mujahid, Ata, Abu Wa'il, al-Hasan, Qatadah, Abdullah ibn Kathir, as-Suddi and Ibn Zayd. Qatadah put it as an instruction: draw near to Him by obeying Him and acting on what pleases Him. Ibn Kathir then closes the question: on what these imams said, there is no disagreement among the commentators.",
            "bn": "আদেশটি আসলে কী চায়, সে প্রশ্নে পূর্বসূরিদের কণ্ঠ এক। ইবন কাসীর সুফইয়ান সাওরী থেকে, তিনি তালহা থেকে, তিনি আতা থেকে বর্ণনা করেন যে ইবন আব্বাস (রাঃ) বলেছেন: আল-কুরবাহ, অর্থাৎ নৈকট্য। ইবন কাসীর জানান, একই কথা বলেছেন মুজাহিদ, আতা, আবু ওয়াইল, হাসান বসরী, কাতাদা, আবদুল্লাহ ইবন কাসীর, সুদ্দী ও ইবন যায়দ। কাতাদা কথাটা বলেছেন নির্দেশের ভাষায়: তাঁর আনুগত্য করে আর তাঁর পছন্দের কাজ করে তাঁর কাছাকাছি হও। তারপর ইবন কাসীর প্রশ্নের ইতি টানেন। এই ইমামরা যা বলেছেন, তাতে মুফাসসিরদের মধ্যে কোনো মতভেদ নেই।"
          },
          {
            "en": "At-Tabari's own reports keep small differences of shading. His chain through Talhah stops at Ata, who says: al-qurbah. Abu Wa'il says: nearness in deeds. As-Suddi says: it is the asking and the nearness. Ibn Zayd says: love; make yourselves beloved to Allah, and he recited 17:57, where those whom others call upon are themselves seeking the wasilah to their Lord. At-Tabari's own paraphrase gathers them: seek nearness to Him by doing what pleases Him.",
            "bn": "তাবারীর নিজের বর্ণনাগুলোতে অর্থের সূক্ষ্ম রঙের তফাত টিকে আছে। তালহার সূত্রে তাঁর সনদ থেমেছে আতা পর্যন্ত, আর আতা বলেন: আল-কুরবাহ। আবু ওয়াইল বলেন: আমলের মাধ্যমে নৈকট্য। সুদ্দী বলেন: এ হলো চাওয়া আর নৈকট্য। ইবন যায়দ বলেন: ভালোবাসা, আল্লাহর প্রিয় হয়ে ওঠো। তারপর তিনি পড়েন ১৭:৫৭ আয়াত। সেখানে বলা হয়েছে, লোকেরা যাদের ডাকে, তারা নিজেরাই তাদের রবের কাছে ওয়াসীলা খুঁজে বেড়ায়। তাবারীর নিজের ব্যাখ্যা সবগুলোকে এক জায়গায় আনে: তাঁর পছন্দের কাজ করে তাঁর নৈকট্য খোঁজো।"
          },
          {
            "en": "The shorter commentaries say the same. Al-Muyassar renders the clause: draw near to Him by obeying Him and doing what pleases Him. As-Sa'di widens it to three things: nearness to Him, standing in His favour, and love for Him. Al-Qurtubi lists Abu Wa'il, al-Hasan, Mujahid, Qatadah, Ata, as-Suddi, Ibn Zayd and Abdullah ibn Kathir for al-qurbah. Across every commentary fetched for this verse, the command means one thing: come near to Allah through what He has asked of you.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলোও একই কথা বলে। মুয়াসসার বাক্যাংশটির অর্থ করে: তাঁর আনুগত্য করে আর তাঁর পছন্দের কাজ করে তাঁর কাছাকাছি হও। সা'দী একে তিনটি জিনিসে ছড়িয়ে দেন: তাঁর নৈকট্য, তাঁর কাছে বিশেষ মর্যাদা, আর তাঁর প্রতি ভালোবাসা। কুরতুবী আল-কুরবাহ অর্থের পক্ষে নাম গুনে যান আবু ওয়াইল, হাসান বসরী, মুজাহিদ, কাতাদা, আতা, সুদ্দী, ইবন যায়দ ও আবদুল্লাহ ইবন কাসীরের। এ আয়াতের জন্য সংগ্রহ করা প্রতিটি তাফসীরে আদেশটির অর্থ একটাই: আল্লাহ আপনার কাছে যা চেয়েছেন, তা দিয়েই তাঁর কাছে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Station That Shares the Name",
          "bn": "একই নামের এক মর্যাদা"
        },
        "p": [
          {
            "en": "The same word has a second use. Ibn Kathir says al-wasilah is also the name of the highest station in Paradise, the station and home there of the Messenger of Allah ﷺ, the place in Paradise nearest to the Throne. He cites al-Bukhari, and the wording there, from Jabir ibn Abdullah, is: Whoever says on hearing the call, O Allah, Lord of this complete call and of the prayer about to be established, give Muhammad al-wasilah and al-fadilah, and raise him to the praised station that You promised him, my intercession becomes due for him on the Day of Resurrection (Sahih al-Bukhari 614).",
            "bn": "একই শব্দের আরেকটি ব্যবহার আছে। ইবন কাসীর বলেন, আল-ওয়াসীলাহ জান্নাতের সর্বোচ্চ মর্যাদারও নাম। সেটি আল্লাহর রাসূল ﷺ-এর মর্যাদা ও জান্নাতে তাঁর আবাস, আরশের সবচেয়ে কাছের জায়গা। তিনি বুখারীর বরাত দেন। সেখানে জাবির ইবন আবদুল্লাহ (রাঃ)-এর সূত্রে শব্দগুলো এই: যে ব্যক্তি আজান শুনে বলে, হে আল্লাহ, এই পরিপূর্ণ আহ্বান আর প্রতিষ্ঠিত হতে যাওয়া নামাজের রব, মুহাম্মাদকে আল-ওয়াসীলাহ ও আল-ফাদীলাহ দান করুন, আর তাঁকে সেই প্রশংসিত মাকামে পৌঁছে দিন যার ওয়াদা আপনি তাঁকে দিয়েছেন, কিয়ামতের দিন তার জন্য আমার শাফাআত অবধারিত হয়ে যায় (সহীহ বুখারী ৬১৪)।"
          },
          {
            "en": "He follows it with Muslim, from Abdullah ibn Amr ibn al-As, who heard the Prophet ﷺ say: When you hear the mu'adhdhin, say what he says. Then send blessing upon me, for whoever sends a blessing upon me, Allah blesses him ten times for it. Then ask Allah for al-wasilah for me, for it is a station in Paradise fitting for only one of Allah's servants, and I hope that I am he. Whoever asks for al-wasilah for me, intercession becomes due for him (Sahih Muslim 384).",
            "bn": "এরপর তিনি আনেন মুসলিমের বর্ণনা। আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) নবী ﷺ-কে বলতে শুনেছেন: তোমরা যখন মুয়াজ্জিনকে শুনবে, সে যা বলে তোমরাও তা-ই বলবে। তারপর আমার উপর দরুদ পাঠাবে। কারণ যে আমার উপর একবার দরুদ পাঠায়, বিনিময়ে আল্লাহ তার উপর দশটি রহমত পাঠান। তারপর আল্লাহর কাছে আমার জন্য আল-ওয়াসীলাহ চাইবে। এটি জান্নাতের এমন এক মর্যাদা, যা আল্লাহর বান্দাদের মধ্যে কেবল একজনের জন্যই শোভা পায়। আর আমি আশা করি, সেই একজন আমিই। যে আমার জন্য আল-ওয়াসীলাহ চাইবে, তার জন্য শাফাআত অবধারিত হয়ে যাবে (সহীহ মুসলিম ৩৮৪)।"
          },
          {
            "en": "Al-Qurtubi likewise calls al-wasilah a rank in Paradise, the one the sound hadith names. Ibn Kathir goes on to relay further reports about the station through Ahmad, at-Tirmidhi, Ibn Mardawayh and at-Tabarani, and himself marks some of them gharib; this article does not quote them. The two uses do not compete. Every commentary fetched reads the command as nearness open to every believer, while the hadith name a single station for one servant. Ma'arif al-Qur'an puts it so: the highest rank is his alone, and the ranks below it are open to all believers through their love for him.",
            "bn": "কুরতুবীও আল-ওয়াসীলাকে জান্নাতের একটি মর্যাদা বলেছেন, সহীহ হাদীসে যার কথা এসেছে। ইবন কাসীর এরপর আহমাদ, তিরমিযী, ইবন মারদুওয়াইহ ও তাবারানীর সূত্রে এই মর্যাদা নিয়ে আরও কিছু বর্ণনা আনেন, আর নিজেই তার কয়েকটিকে গরীব বলে চিহ্নিত করেন। এই লেখায় সেগুলো উদ্ধৃত করা হয়নি। শব্দের দুই ব্যবহারের মধ্যে কোনো টানাপোড়েন নেই। সংগ্রহ করা প্রতিটি তাফসীর আদেশটিকে পড়েছে সব মুমিনের জন্য খোলা নৈকট্য হিসেবে। আর হাদীস দুটি বলছে একজন বান্দার জন্য নির্দিষ্ট একটিমাত্র মর্যাদার কথা। মাআরিফুল কুরআন বিষয়টা এভাবে মেলায়: সর্বোচ্চ মর্যাদা কেবল তাঁরই, তার নিচের স্তরগুলো তাঁর প্রতি ভালোবাসার সূত্রে সব মুমিনের জন্য খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart, Body and Open Hand",
          "bn": "অন্তর, দেহ আর খোলা হাত"
        },
        "p": [
          {
            "en": "As-Sa'di gives nearness a working inventory. It comes, he says, by performing Allah's obligations: those of the heart, such as love for Him and for His sake, fear and hope, turning to Him and reliance on Him; those of the body, such as zakah and hajj; and those that combine both, such as the prayer. To these he adds recitation and remembrance, and kindness to people with wealth, knowledge, standing and bodily help, along with sincere counsel to Allah's servants. All of these, he says, bring a servant near to Allah.",
            "bn": "সা'দী নৈকট্যের একটা কাজের তালিকা দেন। তাঁর কথায় নৈকট্য আসে আল্লাহর ফরজগুলো আদায় করে। কিছু ফরজ অন্তরের: তাঁকে ভালোবাসা ও তাঁর জন্য ভালোবাসা, ভয় ও আশা, তাঁর দিকে ফেরা আর তাঁর উপর ভরসা। কিছু দেহের, যেমন যাকাত ও হজ। আর কিছুতে দুটোই মেশানো, যেমন নামাজ। এর সঙ্গে তিনি যোগ করেন তিলাওয়াত আর জিকির। মানুষের প্রতি সদাচারও আছে, সম্পদ দিয়ে, জ্ঞান দিয়ে, প্রভাব দিয়ে, শরীর খাটিয়ে। আছে আল্লাহর বান্দাদের প্রতি আন্তরিক কল্যাণকামনা। তিনি বলেন, এর সবই বান্দাকে আল্লাহর কাছে নিয়ে যায়।"
          },
          {
            "en": "He continues without naming a source: the servant keeps drawing near through these until Allah loves him. The words echo a narration in al-Bukhari from Abu Hurayrah, in which the Prophet ﷺ reports that Allah said: My servant does not draw near to Me with anything more beloved to Me than what I have made obligatory upon him, and My servant keeps drawing near to Me with voluntary deeds until I love him (Sahih al-Bukhari 6502). No report attaches it to this verse, but its order is worth keeping: obligations first.",
            "bn": "সূত্রের নাম না নিয়েই সা'দী বলে চলেন: এসব আমলের মাধ্যমে বান্দা কাছে আসতেই থাকে, শেষে আল্লাহ তাকে ভালোবাসেন। কথাগুলোতে বুখারীর একটি বর্ণনার প্রতিধ্বনি আছে। আবু হুরায়রা (রাঃ)-এর সূত্রে নবী ﷺ জানান, আল্লাহ বলেছেন: আমার বান্দা যা কিছু দিয়ে আমার নৈকট্য খোঁজে, তার মধ্যে আমার কাছে সবচেয়ে প্রিয় হলো সেই আমল, যা আমি তার উপর ফরজ করেছি। আর আমার বান্দা নফল আমল দিয়ে আমার কাছে আসতেই থাকে, শেষে আমি তাকে ভালোবাসি (সহীহ বুখারী ৬৫০২)। কোনো বর্ণনা একে এ আয়াতের সঙ্গে জোড়েনি। তবু এর ক্রমটা মনে রাখার মতো: আগে ফরজ।"
          },
          {
            "en": "Ma'arif al-Qur'an ties the love in the word to following: citing 3:31, it says nearness grows as a person follows the Sunnah in worship, dealings and manners. It also goes further than the other commentaries here, counting love and company of the prophets and the righteous among the means, and citing Umar's prayer for rain through al-Abbas. None of the other commentaries fetched for this verse takes the word in that direction, and this article leaves that wider question to the works that treat it at length.",
            "bn": "মাআরিফুল কুরআন শব্দের ভেতরের ভালোবাসাকে অনুসরণের সঙ্গে জুড়ে দেয়। ৩:৩১ আয়াতের বরাত দিয়ে বলে, ইবাদত, লেনদেন আর আচার-আচরণে মানুষ যত বেশি সুন্নাহ মেনে চলে, তার নৈকট্য তত বাড়ে। মাআরিফ এখানে অন্য তাফসীরগুলোর চেয়ে আরও এগিয়ে যায়। নবী ও নেককারদের প্রতি ভালোবাসা আর তাঁদের সাহচর্যকেও সে উপায়ের মধ্যে গোনে। এর পক্ষে আনে উমর (রাঃ)-এর সেই ঘটনা, যখন তিনি আব্বাস (রাঃ)-কে সামনে রেখে বৃষ্টির জন্য দোয়া করেছিলেন। এ আয়াতের জন্য সংগ্রহ করা অন্য কোনো তাফসীর শব্দটিকে সেদিকে নেয়নি। সেই বড় প্রশ্নটি এই লেখা ছেড়ে দিচ্ছে সেসব গ্রন্থের হাতে, যেগুলো বিষয়টি বিস্তারিত আলোচনা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "In His Way, Not Fasad",
          "bn": "তাঁর পথে, ফাসাদের পথে নয়"
        },
        "p": [
          {
            "en": "Wa-jahidu fi sabilihi. At-Tabari reads it as Allah's address to the believers: strive against My enemies and yours, in My way, meaning in His religion and the law He laid down for His servants, which is Islam; exhaust yourselves in fighting them and in bringing them into the upright faith. Ibn Kathir sets it in sequence: having commanded them to leave what is forbidden and to do acts of obedience, Allah commanded them to fight the enemies who had left the straight path.",
            "bn": "ওয়া জাহিদূ ফী সাবীলিহী। তাবারী একে পড়েন মুমিনদের প্রতি আল্লাহর সম্বোধন হিসেবে: আমার আর তোমাদের শত্রুদের বিরুদ্ধে জিহাদ করো আমার পথে। পথ মানে তাঁর দ্বীন, বান্দাদের জন্য তিনি যে শরীয়ত দিয়েছেন, অর্থাৎ ইসলাম। তাদের সঙ্গে লড়াইয়ে আর তাদেরকে সরল দ্বীনে নিয়ে আসার কাজে নিজেদের ক্লান্ত করে ফেলো। ইবন কাসীর বিষয়টা সাজান ক্রম ধরে। হারাম ছাড়তে আর আনুগত্যের কাজ করতে বলার পর আল্লাহ তাদের আদেশ দিলেন সেই শত্রুদের বিরুদ্ধে লড়তে, যারা সরল পথ ছেড়ে গেছে।"
          },
          {
            "en": "As-Sa'di explains why jihad is named on its own after the general call to nearness. It is exerting every effort in fighting the disbelievers with wealth, self, counsel and tongue, and striving to support Allah's religion with whatever a servant can. He calls it among the greatest acts of obedience, and adds that whoever undertakes it is the more likely to undertake the rest. In his reading the striving is itself a form of nearness, singled out because it costs the most.",
            "bn": "সাধারণভাবে নৈকট্য খোঁজার কথা বলার পর জিহাদের নাম আলাদা করে কেন এল, সা'দী তা ব্যাখ্যা করেন। জিহাদ হলো সম্পদ, জীবন, পরামর্শ আর জবান দিয়ে কাফিরদের বিরুদ্ধে লড়াইয়ে সর্বশক্তি ব্যয় করা। বান্দা যা পারে তা দিয়ে আল্লাহর দ্বীনের সাহায্যে চেষ্টা চালানোও এর অংশ। তাঁর মতে এটি সবচেয়ে বড় আনুগত্যগুলোর একটি। তিনি আরও বলেন, যে এই কাজে দাঁড়ায়, বাকি কাজগুলোতে দাঁড়ানো তার পক্ষে আরও সহজ। তাঁর পাঠে এই চেষ্টা নিজেই নৈকট্যের একটি রূপ, আলাদা করে বলা হয়েছে কারণ এর মূল্য সবচেয়ে বেশি।"
          },
          {
            "en": "Ma'arif al-Qur'an sees a further reason in the placement. Verse 5:33 has just condemned those who spread corruption in the land, and a careless reader might mistake fighting for fasad; the words fi sabilihi, in His way, draw the line. Robbery and rebellion seek gain for the self, while striving in His way seeks to raise Allah's word and end oppression. Read in its place, then, the verse gives no cover to anyone who terrorises people: 5:33 names that very thing as war against Allah.",
            "bn": "মাআরিফুল কুরআন এই বিন্যাসে আরেকটি কারণ দেখে। ঠিক আগে ৫:৩৩ আয়াত দেশে ফাসাদ ছড়ানো লোকদের নিন্দা করেছে। অসতর্ক পাঠক লড়াই আর ফাসাদকে গুলিয়ে ফেলতে পারে। 'ফী সাবীলিহী', তাঁর পথে, এই কথাটুকুই সীমারেখা টেনে দেয়। ডাকাতি আর বিদ্রোহের লক্ষ্য নিজের লাভ। আর তাঁর পথে চেষ্টার লক্ষ্য আল্লাহর কালিমা উঁচু করা আর জুলুম দূর করা। তাই নিজের জায়গায় রেখে পড়লে আয়াতটি মানুষকে আতঙ্কিত করে এমন কাউকে কোনো আড়াল দেয় না। ৫:৩৩ আয়াত তো ঠিক সেই কাজকেই আল্লাহর বিরুদ্ধে যুদ্ধ বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Falah, and the Daily Call",
          "bn": "ফালাহ আর প্রতিদিনের আজান"
        },
        "p": [
          {
            "en": "La'allakum tuflihun closes the verse with a hope. At-Tabari explains it: so that you succeed, and attain lasting life and abiding in His gardens. Al-Muyassar says: so that you win His gardens. As-Sa'di defines falah as attaining everything hoped for and being saved from everything feared, and calls its reality everlasting happiness and bliss that does not end. The very next verses, 5:36 and 5:37, show the other side: those who disbelieve could offer all that is in the earth and as much again, and it would not be accepted from them.",
            "bn": "লাআল্লাকুম তুফলিহূন, আয়াতের শেষটা একটা আশা। তাবারী ব্যাখ্যা করেন: যাতে তোমরা সফল হও, আর পাও স্থায়ী জীবন ও তাঁর জান্নাতে চিরকালের বাস। মুয়াসসার বলে: যাতে তোমরা তাঁর জান্নাত লাভ করো। সা'দীর সংজ্ঞায় ফালাহ মানে কাঙ্ক্ষিত সবকিছু পাওয়া আর ভয়ের সবকিছু থেকে বেঁচে যাওয়া। এর আসল রূপ, তাঁর কথায়, চিরস্থায়ী সৌভাগ্য আর অফুরন্ত নিয়ামত। ঠিক পরের ৫:৩৬ ও ৫:৩৭ আয়াত দেখায় উল্টো দিক। যারা কুফরী করেছে, তারা পৃথিবীর সবকিছু আর তার সমপরিমাণ আরও দিয়ে দিতে চাইলেও তাদের কাছ থেকে তা কবুল করা হবে না।"
          },
          {
            "en": "The three commands can be checked against an ordinary day. Something forbidden left alone because Allah sees; something He loves done, beginning with what He made obligatory; some effort for His religion, with whatever is in reach of wealth, counsel or tongue. And five times a day the call to prayer gives a fixed moment for the narrations above: repeat the words, send blessing on the Prophet ﷺ, and ask for al-wasilah for him. A believer seeking nearness is taught to ask that the highest nearness be given to someone else.",
            "bn": "তিনটি আদেশ একটা সাধারণ দিনের সঙ্গে মিলিয়ে দেখা যায়। আল্লাহ দেখছেন বলে কোনো হারাম কাজ ছেড়ে দেওয়া। তাঁর পছন্দের কোনো কাজ করা, শুরু করে ফরজ দিয়ে। আর সম্পদ, পরামর্শ বা জবানের মধ্যে যা হাতের নাগালে আছে, তা দিয়ে তাঁর দ্বীনের জন্য কিছু চেষ্টা। দিনে পাঁচ বার আজান এসে উপরের বর্ণনাগুলোর জন্য একটা নির্দিষ্ট মুহূর্ত বেঁধে দেয়। মুয়াজ্জিনের কথাগুলো দোহরানো, নবী ﷺ-এর উপর দরুদ পাঠানো, আর তাঁর জন্য আল-ওয়াসীলাহ চাওয়া। নৈকট্য খুঁজছে যে মুমিন, তাকে শেখানো হচ্ছে সর্বোচ্চ নৈকট্যটা অন্য একজনের জন্য চাইতে।"
          }
        ]
      }
    ]
  },
  "5:38": {
    "sections": [
      {
        "h": {
          "en": "Whoever Steals, Man or Woman",
          "bn": "চুরি করে যে, পুরুষ বা নারী"
        },
        "p": [
          {
            "en": "Wa-s-sariqu wa-s-sariqatu fa-qta'u aydiyahuma: and the thief, male and female, cut off their hands. Al-Qurtubi notes the placement: having named the taking of property by war and corruption in 5:33, Allah now gives the ruling for the thief who takes without that open war. At-Tabari reads it as a rule about whoever steals, man or woman. That, he says, is why both nouns are nominative: they name no particular persons. Had two known people been meant, the natural Arabic would have been the accusative.",
            "bn": "ওয়াস-সারিকু ওয়াস-সারিকাতু ফাকতাউ আইদিয়াহুমা: আর চোর পুরুষ ও চোর নারী, তাদের হাত কেটে দাও। আয়াতের অবস্থানের দিকে কুরতুবী দৃষ্টি দেন। ৫:৩৩ আয়াতে যুদ্ধ আর বিশৃঙ্খলার পথে সম্পদ লুটে নেওয়ার কথা এসেছে। এবার আল্লাহ সেই চোরের বিধান দিচ্ছেন, যে প্রকাশ্য যুদ্ধ ছাড়াই নিয়ে যায়। তাবারী একে পড়েন সাধারণ বিধান হিসেবে: পুরুষ হোক বা নারী, যে-ই চুরি করুক। তাঁর মতে এ কারণেই দুটি শব্দের শেষে পেশ (রফ'), কারণ এখানে নির্দিষ্ট কোনো ব্যক্তির কথা বলা হচ্ছে না। পরিচিত দুজন মানুষ উদ্দেশ্য হলে স্বাভাবিক আরবি হতো যবর (নসব)।"
          },
          {
            "en": "Which hand? At-Tabari cites as-Suddi: the right. He also reports that the reading of 'Abdullah ibn Mas'ud (RA) had aymanahuma, their right hands, and al-Baghawi and as-Sa'di mention the same reading. Ibn Kathir calls it a shadhdh reading, outside the accepted recitations, and adds that although all the scholars rule in line with it, they take the ruling from other evidence, not from the reading. Al-Baghawi and as-Sa'di place the cut at the wrist.",
            "bn": "কোন হাত? তাবারী সুদ্দীর কথা উদ্ধৃত করেন: ডান হাত। তিনি আরও জানান, আবদুল্লাহ ইবন মাসঊদ (রাঃ)-এর কিরাআতে ছিল আইমানাহুমা, অর্থাৎ তাদের ডান হাত। বাগাভী ও সা'দীও এই কিরাআতের কথা বলেন। ইবন কাসীর একে শায কিরাআত বলেন, যা স্বীকৃত তিলাওয়াতের বাইরে। সঙ্গে যোগ করেন, সব আলিম এর সঙ্গে মিল রেখেই ফয়সালা দেন বটে, তবে বিধানটা তাঁরা নেন অন্য দলিল থেকে, এই কিরাআত থেকে নয়। বাগাভী ও সা'দী কাটার জায়গা বলেন কবজি।"
          },
          {
            "en": "Here the man is named first, while in 24:2 the woman comes before the man. Ma'arif al-Qur'an says commentators have given many reasons, and the one it finds most convincing is this: a man has more ways of earning a living, so theft by him is the graver fall, while a woman's natural modesty and protection make zina the graver fall for her. Al-Qurtubi, under 5:39, gives a related answer as one of several: love of wealth is stronger in men, and desire in women.",
            "bn": "এখানে আগে এসেছে পুরুষের নাম, অথচ ২৪:২ আয়াতে নারীর নাম পুরুষের আগে। মাআরিফুল কুরআন বলে, তাফসীরকারেরা এর অনেক কারণ বলেছেন। তার কাছে সবচেয়ে মনঃপূত কারণটি এই: পুরুষের সামনে রোজগারের পথ অনেক বেশি খোলা, তাই সে চুরি করলে তার পতন বেশি গুরুতর। আর নারীকে দেওয়া হয়েছে স্বভাবজাত লজ্জা ও নিরাপদ পরিবেশ, তাই যিনার বেলায় তার পতন বেশি গুরুতর। কুরতুবী ৫:৩৯ আয়াতের আলোচনায় কয়েকটি জবাবের একটি হিসেবে কাছাকাছি কথা বলেন: সম্পদের মোহ পুরুষের উপর বেশি প্রবল, আর কামনা নারীর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Every Taking Is Sariqah",
          "bn": "সব নেওয়াই সারিকা নয়"
        },
        "p": [
          {
            "en": "As-Sa'di defines the thief as the person who takes another's protected property secretly, without his consent, and counts theft among the major sins. Al-Qurtubi gives the root sense, taking something hidden from the eyes, and quotes Ibn 'Arafah: in Arab usage the thief comes concealed to a secured place and takes what is not his; whoever takes openly is a snatcher or plunderer, and whoever holds on by force is a usurper. Those are wrongs too, but not this word.",
            "bn": "সা'দীর সংজ্ঞায় চোর সে, যে অন্যের সংরক্ষিত সম্পদ গোপনে, মালিকের সম্মতি ছাড়া নিয়ে যায়। চুরিকে তিনি কবীরা গুনাহর মধ্যে গণ্য করেন। কুরতুবী শব্দটির মূল অর্থ বলেন: চোখের আড়ালে কিছু নিয়ে নেওয়া। তিনি ইবন আরাফার কথা উদ্ধৃত করেন। আরবদের ভাষায় চোর সেই, যে লুকিয়ে কোনো সংরক্ষিত জায়গায় আসে আর যা তার নয় তা নিয়ে যায়। যে প্রকাশ্যে ছিনিয়ে নেয়, সে ছিনতাইকারী বা লুটেরা। আর যে জোর খাটিয়ে আঁকড়ে রাখে, সে জবরদখলকারী। এগুলোও অন্যায়, তবে এ শব্দের আওতায় পড়ে না।"
          },
          {
            "en": "Ma'arif al-Qur'an lists four ingredients that must all be present: the property belongs to another, with no ownership or doubt of ownership for the taker; it was secured; it was taken without permission; and it was taken by stealth. Al-Qurtubi adds conditions in the thief: adulthood and sanity, so there is no cut on a child or a madman. Al-Baghawi lists cases of doubt with no cut, such as a son taking from his father's wealth, a father from his son's, or a partner from shared property.",
            "bn": "মাআরিফুল কুরআন চারটি উপাদানের কথা বলে, যার সবগুলো একসঙ্গে থাকতে হবে। সম্পদটি অন্যের হতে হবে, তাতে গ্রহণকারীর মালিকানা বা মালিকানার সন্দেহও থাকবে না। তা সংরক্ষিত থাকতে হবে। অনুমতি ছাড়া নিতে হবে। আর নিতে হবে গোপনে। কুরতুবী চোরের মধ্যেও শর্ত যোগ করেন: প্রাপ্তবয়স্ক ও সুস্থ মস্তিষ্ক হওয়া। তাই শিশু বা পাগলের হাত কাটা হয় না। বাগাভী সন্দেহের কিছু অবস্থা গুনিয়ে দেন, যেখানে হাত কাটা হয় না: ছেলে বাবার সম্পদ থেকে নিলে, বাবা ছেলের সম্পদ থেকে নিলে, কিংবা অংশীদার যৌথ সম্পদ থেকে নিলে।"
          },
          {
            "en": "Doubt runs through all of this. Ma'arif al-Qur'an notes that the verse names the woman outright rather than leaving her implied, and gives as one reason that a hadd can be dropped by the least doubt. It is just as clear the other way: where the hadd falls away, the act does not become lawful, the authority may still impose a discretionary penalty, and property taken without consent stays forbidden under 2:188. Al-Qurtubi records Ibn al-Qasim's view that one who stole from hunger is not cut.",
            "bn": "এর সবটার ভেতর দিয়ে চলেছে সন্দেহের প্রশ্ন। মাআরিফুল কুরআন লক্ষ করে, আয়াতটি নারীকে পুরুষের সম্বোধনের ভেতরে উহ্য না রেখে আলাদা করে নাম ধরে উল্লেখ করেছে। এর একটি কারণ হিসেবে বলে, সামান্য সন্দেহেও হদ রহিত হয়ে যেতে পারে। উল্টো দিকটাও সে সমান স্পষ্ট করে বলে। হদ রহিত হলে কাজটা হালাল হয়ে যায় না। শাসক তখনো নিজ বিবেচনায় শাস্তি দিতে পারেন, আর সম্মতি ছাড়া নেওয়া সম্পদ ২:১৮৮ আয়াত অনুযায়ী হারামই থাকে। কুরতুবী ইবনুল কাসিমের মত উল্লেখ করেন: ক্ষুধার তাড়নায় যে চুরি করে, তার হাত কাটা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Dirhams, a Quarter, Ten",
          "bn": "তিন দিরহাম, সিকি দীনার, দশ"
        },
        "p": [
          {
            "en": "The verse names no amount, and the scholars differed. At-Tabari lays out four positions. A group in Madinah, among them Malik ibn Anas, said three dirhams or more, citing the Prophet's ﷺ cutting for a shield worth three dirhams. Al-Awza'i and those with him said a quarter dinar or its value, citing 'A'ishah's (RA) report. Abu Hanifah and his companions said ten dirhams, citing reports from 'Abdullah ibn 'Amr and Ibn 'Abbas that the shield was worth ten. Others said any amount at all.",
            "bn": "আয়াতে কোনো পরিমাণের উল্লেখ নেই, আর এ নিয়ে আলিমরা ভিন্নমত পোষণ করেছেন। তাবারী চারটি মত সাজিয়ে দেন। মদীনার একদল, যাঁদের মধ্যে মালিক ইবন আনাস আছেন, বলেছেন ৩ দিরহাম বা তার বেশি। তাঁদের দলিল, নবী ﷺ ৩ দিরহাম দামের একটি ঢালের জন্য হাত কেটেছিলেন। আওযাঈ ও তাঁর সমমতের লোকেরা বলেছেন সিকি দীনার বা তার মূল্য, দলিল আয়িশা (রাঃ)-এর বর্ণনা। আবূ হানীফা ও তাঁর সঙ্গীরা বলেছেন ১০ দিরহাম। তাঁদের দলিল আবদুল্লাহ ইবন আমর ও ইবন আব্বাসের বর্ণনা যে ঢালটির দাম ছিল ১০ দিরহাম। আর কেউ কেউ বলেছেন, পরিমাণ যা-ই হোক।"
          },
          {
            "en": "Ibn Kathir says each of the four imams took his own position. Malik held three dirhams. Ash-Shafi'i held a quarter dinar or its equivalent, reported from 'Umar, 'Uthman and 'Ali (RA). Ahmad ibn Hanbal held that each of the two is a legal standard in its own right. Abu Hanifah with Abu Yusuf, Muhammad and Zufar, and also Sufyan ath-Thawri, held ten dirhams. Their stated reason: the Companions differed over the shield's price, so caution takes the higher figure, because hudud are averted by doubts.",
            "bn": "ইবন কাসীর বলেন, চারজন ইমামের প্রত্যেকে আলাদা মত নিয়েছেন। মালিকের মত ৩ দিরহাম। শাফিঈর মত সিকি দীনার বা তার সমমূল্য, যা উমর, উসমান ও আলী (রাঃ) থেকে বর্ণিত। আহমাদ ইবন হাম্বলের মতে দুটির প্রত্যেকটিই নিজে নিজে শরীয়তের মানদণ্ড। আবূ হানীফা, তাঁর সঙ্গে আবূ ইউসুফ, মুহাম্মাদ ও যুফার, আর সুফইয়ান সাওরীও বলেছেন ১০ দিরহাম। তাঁদের যুক্তি: ঢালের দাম নিয়ে সাহাবীদের বর্ণনা ভিন্ন ভিন্ন। তাই সাবধানতা হলো বড় অঙ্কটা নেওয়া, কারণ সন্দেহ থাকলে হদ রহিত হয়।"
          },
          {
            "en": "Those who hold the quarter dinar answer that three dirhams do not contradict it, since a dinar was then twelve dirhams; Ibn Kathir reports this reconciliation. At-Tabari states his own preference for the quarter dinar. Ibn Kathir also records that some literalist jurists (ahl az-zahir) took the verse's generality and set no minimum and no secured place. Ibn 'Abbas, asked whether the verse was particular or general, said general; Ibn Kathir says this may or may not mean he agreed with them.",
            "bn": "সিকি দীনারের পক্ষের আলিমরা জবাব দেন, ৩ দিরহাম এর বিরোধী নয়, কারণ তখন এক দীনার ছিল ১২ দিরহামের সমান। দুই মতের এই মিলটা ইবন কাসীর বর্ণনা করেন। তাবারী নিজের পছন্দ জানান সিকি দীনারের পক্ষে। ইবন কাসীর আরও উল্লেখ করেন, বাহ্যিক অর্থের অনুসারী কিছু ফকীহ (আহলুয যাহির) আয়াতের ব্যাপকতা ধরে কোনো ন্যূনতম পরিমাণ বা সংরক্ষিত স্থানের শর্ত রাখেননি। ইবন আব্বাসকে জিজ্ঞেস করা হয়েছিল, আয়াতটি নির্দিষ্ট না ব্যাপক। তিনি বলেছিলেন, ব্যাপক। ইবন কাসীরের মতে এতে তাঁদের সঙ্গে তাঁর একমত হওয়া বোঝাতেও পারে, না-ও পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shield and an Egg",
          "bn": "একটি ঢাল, একটি ডিম"
        },
        "p": [
          {
            "en": "Two reports in Sahih al-Bukhari stand behind these positions. 'A'ishah (RA) narrates: 'The Prophet (ﷺ) said, \"The hand should be cut off for stealing something that is worth a quarter of a Dinar or more.\"' (al-Bukhari 6789). Ibn 'Umar (RA) narrates: 'Allah's Messenger (ﷺ) cut off the hand of a thief for stealing a shield that was worth three Dirhams.' (al-Bukhari 6795). Muslim also records 'A'ishah's report (Muslim 1684). Al-Qurtubi calls her hadith sound and established.",
            "bn": "এই মতগুলোর পেছনে আছে সহীহ বুখারীর দুটি বর্ণনা। আয়িশা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"এক দীনারের এক-চতুর্থাংশ বা তার বেশি মূল্যের কিছু চুরি করলে হাত কাটা হবে।\" (বুখারী ৬৭৮৯)। ইবন উমর (রাঃ) বর্ণনা করেন: \"আল্লাহর রসূল ﷺ ৩ দিরহাম মূল্যের একটি ঢাল চুরির জন্য এক চোরের হাত কেটেছিলেন।\" (বুখারী ৬৭৯৫)। মুসলিমও আয়িশা (রাঃ)-এর বর্ণনাটি এনেছেন (মুসলিম ১৬৮৪)। কুরতুবী তাঁর হাদীসকে বলেন সহীহ ও প্রতিষ্ঠিত।"
          },
          {
            "en": "The literalists held to a third report. Abu Hurayrah (RA) narrates that the Prophet (ﷺ) said: 'Allah curses a man who steals an egg and gets his hand cut off, or steals a rope and gets his hands cut off.' Al-Bukhari records after it the remark of al-A'mash that people took the egg to mean an iron helmet and thought the rope might cost a few dirhams (al-Bukhari 6783). Al-Qurtubi reads the hadith as a warning that small theft leads to large, and calls al-A'mash's reading better still.",
            "bn": "বাহ্যিক অর্থের অনুসারীরা আঁকড়ে ধরেছিলেন তৃতীয় একটি বর্ণনা। আবূ হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"আল্লাহ লানত করেন সেই চোরকে, যে একটা ডিম চুরি করে আর তার হাত কাটা যায়, কিংবা একটা দড়ি চুরি করে আর তার হাত কাটা যায়।\" এর পরেই বুখারী আ'মাশের মন্তব্য এনেছেন: লোকেরা ডিম বলতে বুঝত লোহার শিরস্ত্রাণ, আর মনে করত দড়ির দাম কয়েক দিরহামও হতে পারে (বুখারী ৬৭৮৩)। কুরতুবী হাদীসটিকে পড়েন সতর্কবাণী হিসেবে, যে ছোট চুরি বড় চুরির দিকে টেনে নেয়। আর আ'মাশের ব্যাখ্যাকে তিনি এর চেয়েও উত্তম বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense, and a Warning",
          "bn": "কৃতকর্মের বদলা, অন্যের জন্য সতর্কতা"
        },
        "p": [
          {
            "en": "Jaza'an bima kasaba nakalan mina Llah: as recompense for what they earned, a deterrent from Allah. At-Tabari glosses jaza' as a requital for their theft and nakal as a punishment from Allah for their thieving. Al-Muyassar names the purpose: a penalty by which Allah keeps others from doing what they did. As-Sa'di says thieves hold back once they know their hand will go. Al-Qurtubi gives the root: you do nakal to someone when you do to him what serves to deter from that act.",
            "bn": "জাযাআম বিমা কাসাবা নাকালাম মিনাল্লাহ: তাদের কামাইয়ের বদলা, আল্লাহর পক্ষ থেকে দৃষ্টান্তমূলক শাস্তি। তাবারী জাযার ব্যাখ্যা দেন তাদের চুরির প্রতিফল, আর নাকালের ব্যাখ্যা দেন তাদের চৌর্যবৃত্তির জন্য আল্লাহর দেওয়া শাস্তি। মুয়াসসার উদ্দেশ্যটা বলে দেয়: এমন শাস্তি, যা দিয়ে আল্লাহ অন্যদের তাদের মতো কাজ করা থেকে ঠেকিয়ে রাখেন। সা'দী বলেন, হাত যাবে জানলে চোরেরা থেমে যায়। কুরতুবী শব্দমূল ব্যাখ্যা করেন: কারও সঙ্গে নাকাল করা মানে তার সঙ্গে এমন কিছু করা, যাতে সে কাজ থেকে পিছিয়ে আসতে হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an finds weight in the words 'from Allah'. Theft wrongs the owner, and it also defies Allah's command. Were only the first in view, the penalty would be the victim's to pardon, as in retaliation. 'From Allah' marks it as a hadd, a right of Allah, so that, in Ma'arif's words, it is not dropped even if the person robbed forgives. Because the Qur'an itself has fixed the penalty, Ma'arif adds, it is not left to the discretion of the authorities.",
            "bn": "মাআরিফুল কুরআন 'আল্লাহর পক্ষ থেকে' কথাটির মধ্যে বিশেষ গুরুত্ব দেখে। চুরি মালিকের উপর জুলুম, আবার আল্লাহর হুকুমের নাফরমানিও। শুধু প্রথম দিকটা ধরলে শাস্তিটা হতো ক্ষতিগ্রস্তের হক, কিসাসের মতো, তিনি চাইলে মাফ করতে পারতেন। 'আল্লাহর পক্ষ থেকে' বলে বুঝিয়ে দেওয়া হলো, এটি হদ, আল্লাহর হক। মাআরিফের ভাষায়, যার মাল চুরি গেছে সে মাফ করে দিলেও এ শাস্তি রহিত হয় না। মাআরিফ আরও বলে, কুরআন নিজেই শাস্তিটা নির্ধারণ করে দিয়েছে, তাই এটি শাসকদের বিবেচনার উপর ছেড়ে রাখা হয়নি।"
          },
          {
            "en": "Wa-Llahu 'azizun hakim: and Allah is Mighty, Wise. At-Tabari reads it as mighty in His retribution, wise in His ruling, and turns it to the believers: do not be remiss in carrying out My ruling, for I decreed it in wisdom. Ibn Kathir records the poet al-Ma'arri's objection that a hand whose blood money is five hundred dinars is cut for a quarter of a dinar, and gives al-Qadi 'Abd al-Wahhab al-Maliki's answer: when it was trustworthy it was precious; when it betrayed, it became cheap.",
            "bn": "ওয়াল্লাহু আযীযুন হাকীম: আর আল্লাহ মহাপরাক্রান্ত, প্রজ্ঞাময়। তাবারী এর অর্থ করেন, শাস্তি দিতে তিনি পরাক্রান্ত, ফয়সালায় প্রজ্ঞাময়। তারপর কথাটা ঘুরিয়ে দেন মুমিনদের দিকে: আমার বিধান কার্যকর করায় গাফিলতি কোরো না, আমি প্রজ্ঞার সঙ্গেই এ ফয়সালা দিয়েছি। ইবন কাসীর কবি মাআররীর আপত্তি উল্লেখ করেন: যে হাতের রক্তপণ পাঁচশো দীনার, তা সিকি দীনারের জন্য কাটা হয় কেন? সঙ্গে দেন কাযী আবদুল ওয়াহহাব মালিকীর জবাব: হাত যখন আমানতদার ছিল, তখন ছিল দামি। যখন খিয়ানত করল, তখন হয়ে গেল সস্তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back After the Theft",
          "bn": "চুরির পরে ফিরে আসা"
        },
        "p": [
          {
            "en": "Fa-man taba min ba'di zulmihi wa-aslaha: whoever repents after his wrongdoing and reforms (5:39). At-Tabari explains the wrongdoing as his transgression in stealing people's property, and the reform as holding himself to what he dislikes for the sake of obeying Allah. As-Sa'di: Allah forgives whoever repents, leaving the sins and putting right his deeds. Al-Qurtubi reads wa-aslaha as repenting from every sin as he repented from theft, and says that leaving theft for zina is no repentance at all.",
            "bn": "ফামান তাবা মিম বা'দি যুলমিহী ওয়া আসলাহা: অন্যায়ের পর যে তওবা করে আর নিজেকে শুধরে নেয় (৫:৩৯)। তাবারী অন্যায়ের ব্যাখ্যা দেন মানুষের সম্পদ চুরি করে সীমালঙ্ঘন। আর শুধরে নেওয়া মানে আল্লাহর আনুগত্যের জন্য নিজেকে অপছন্দের কাজেও বাধ্য রাখা। সা'দীর কথায়, যে তওবা করে গুনাহ ছেড়ে দেয় আর নিজের আমল ঠিক করে নেয়, আল্লাহ তাকে মাফ করেন। কুরতুবী ওয়া আসলাহার অর্থ করেন: চুরি থেকে যেমন তওবা করেছে, তেমনি সব গুনাহ থেকে তওবা করা। তাঁর মতে চুরি ছেড়ে যিনা ধরলে সেটা তওবাই নয়।"
          },
          {
            "en": "Does repentance drop the cut? Al-Qurtubi gives both sides. His own position is that it does not. 'Ata' and a group said it is dropped by repentance before the thief is apprehended, and some Shafi'is attributed this to ash-Shafi'i as one of his views; they argued from 5:34, which exempts the armed offender who repents before capture. Al-Qurtubi's school answers that the different wording shows a different ruling, and he quotes Ibn al-'Arabi: the armed offender is beyond the authority's reach, while the thief is already in its hands.",
            "bn": "তওবা করলে কি হাত কাটা রহিত হয়? কুরতুবী দুই পক্ষের কথাই বলেন। তাঁর নিজের মত, রহিত হয় না। আতা ও একদল আলিম বলেছেন, চোর ধরা পড়ার আগে তওবা করলে রহিত হয়ে যায়। কিছু শাফিঈ আলিম এটিকে শাফিঈর একটি মত বলে উল্লেখ করেছেন। তাঁদের দলিল ৫:৩৪ আয়াত, যেখানে ধরা পড়ার আগে তওবাকারী সশস্ত্র অপরাধীকে শাস্তির বাইরে রাখা হয়েছে। কুরতুবীর মাযহাবের আলিমরা জবাব দেন, দুই জায়গায় ভাষা আলাদা, তাই বিধানও আলাদা। তিনি ইবনুল আরাবীর কথা আনেন: সশস্ত্র অপরাধী শাসকের নাগালের বাইরে, অথচ চোর আগে থেকেই তার মুঠোয়।"
          },
          {
            "en": "On that view, al-Qurtubi says, the repentance is accepted and the cut is an expiation for him. At-Tabari reports that Mujahid used to say the thief's repentance here is the hadd carried out on him, and cites Ibn 'Abbas glossing the verse the same way. Ibn Kathir separates two debts: Allah accepts the repentance in what is between the thief and Him, but people's property must be returned or replaced, according to the majority. Abu Hanifah held that once the thief is cut and the goods have perished, he owes no replacement.",
            "bn": "কুরতুবী বলেন, এ মত অনুযায়ী তওবা কবুল হয়, আর হাত কাটা তার জন্য কাফফারা হয়ে যায়। তাবারী জানান, মুজাহিদ বলতেন, এখানে চোরের তওবা মানে তার উপর কার্যকর হওয়া হদ। ইবন আব্বাস থেকেও তিনি একই ব্যাখ্যা উদ্ধৃত করেন। ইবন কাসীর দুটি দায় আলাদা করে দেখান। চোর আর আল্লাহর মাঝে যা, সেখানে আল্লাহ তওবা কবুল করেন। কিন্তু মানুষের সম্পদ তাদের ফিরিয়ে দিতে হবে, অথবা তার বদলা দিতে হবে, এটাই অধিকাংশ আলিমের মত। আবূ হানীফার মত ছিল, হাত কাটা হয়ে গেলে আর জিনিসটা নষ্ট হয়ে গেলে বদলা দিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Even if It Were Fatimah",
          "bn": "ফাতিমা হলেও"
        },
        "p": [
          {
            "en": "Sahih Muslim records from 'A'ishah (RA) the case of a Makhzumi woman who stole during the Conquest of Makkah. Quraysh were anxious, Usamah ibn Zayd (RA) spoke for her, and the Prophet ﷺ said: 'Do you intercede in one of the prescribed punishments of Allah?' That evening he told the people that those before them were destroyed for sparing the noble thief and punishing the weak one, and said: 'By Him in Whose Hand is my life, even if Fatima daughter of Muhammad were to commit theft, I would have cut off her hand.'",
            "bn": "সহীহ মুসলিমে আয়িশা (রাঃ) থেকে মাখযূম গোত্রের এক নারীর ঘটনা বর্ণিত আছে, যে মক্কা বিজয়ের অভিযানের সময় চুরি করেছিল। কুরাইশরা দুশ্চিন্তায় পড়ল। উসামা ইবন যায়দ (রাঃ) তার পক্ষে কথা বললেন, আর নবী ﷺ বললেন: \"তুমি কি আল্লাহর নির্ধারিত শাস্তিগুলোর একটির ব্যাপারে সুপারিশ করছ?\" সেদিন সন্ধ্যায় তিনি লোকদের বললেন, তোমাদের আগের লোকেরা ধ্বংস হয়েছে এ কারণে যে, সম্মানী কেউ চুরি করলে তারা তাকে ছেড়ে দিত, আর দুর্বল কেউ চুরি করলে তার উপর হদ কায়েম করত। তারপর বললেন: \"যাঁর হাতে আমার প্রাণ তাঁর কসম, মুহাম্মাদের মেয়ে ফাতিমাও যদি চুরি করত, আমি তার হাত কেটে দিতাম।\""
          },
          {
            "en": "The same report in Muslim (1688) ends on the note of 5:39. Her hand was cut, and 'A'ishah (RA) said: 'Hers was a good repentance, and she later on married and used to come to me after that, and I conveyed her needs (and problems) to Allah's Messenger (ﷺ).' Then 5:40: to Allah belongs the dominion of the heavens and the earth; He punishes whom He wills and forgives whom He wills. Al-Qurtubi says no kinship with Allah brings favouritism, and the hudud fall on everyone who incurs them.",
            "bn": "মুসলিমের (১৬৮৮) এই বর্ণনাটিই শেষ হয় ৫:৩৯ আয়াতের সুরে। তার হাত কাটা হলো, আর আয়িশা (রাঃ) বললেন: \"তার তওবা ছিল উত্তম। পরে তার বিয়ে হয়, আর এরপর সে আমার কাছে আসত, আমি তার প্রয়োজনের কথা আল্লাহর রসূল ﷺ-এর কাছে পৌঁছে দিতাম।\" তারপর ৫:৪০ আয়াত: আসমান ও যমীনের রাজত্ব আল্লাহর। যাকে চান তিনি শাস্তি দেন, যাকে চান ক্ষমা করেন। কুরতুবী বলেন, আল্লাহর সঙ্গে কারও এমন কোনো আত্মীয়তা নেই যা পক্ষপাত টেনে আনে, আর যে-ই হদের যোগ্য কাজ করে, তার উপরই হদ কায়েম হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Court's Verdict, Not a Licence",
          "bn": "আদালতের রায়, কারও অনুমতিপত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. Al-Muyassar addresses 'cut off' to those in authority, to be done by the Shari'ah; Ibn al-'Arabi, in al-Qurtubi, speaks of the thief as under the imam's rule. The penalty belongs to a court, after proof, with the conditions above and the doubts that avert it. The verse licenses no individual, family, crowd or group to cut, beat or punish anyone they suspect of theft, and it licenses nothing against any living person or community.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মুয়াসসার 'কেটে দাও' আদেশটির সম্বোধিত বলে উল্লেখ করে শাসনক্ষমতার অধিকারীদের, যা হবে শরীয়তের বিধান মেনে। কুরতুবীর উদ্ধৃতিতে ইবনুল আরাবী চোরকে বলেন ইমামের শাসনের অধীন। এ শাস্তি আদালতের, প্রমাণের পরে, ওপরে বলা শর্তগুলো মেনে, আর যে সন্দেহ শাস্তিকে রহিত করে তা হিসাবে রেখে। কোনো ব্যক্তি, পরিবার, জনতা বা দলকে এ আয়াত চুরির সন্দেহে কারও হাত কাটার, কাউকে মারধর বা শাস্তি দেওয়ার অনুমতি দেয় না। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধেও এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "What it asks of an ordinary reader lies closer to home. Ma'arif al-Qur'an insists that where the hadd falls away, the taking stays forbidden. Ibn Kathir's line on 5:39 asks that what was taken goes back. Al-Qurtubi's reading of 'and reforms' asks that repentance reach every sin rather than trade a sin for another. And 5:40 leaves the last word with Him who punishes and forgives as He wills.",
            "bn": "সাধারণ পাঠকের কাছে আয়াতটির দাবি তার নিজের ঘরের আরও কাছে। মাআরিফুল কুরআন জোর দিয়ে বলে, হদ রহিত হলেও অন্যের জিনিস নেওয়া হারামই থাকে। ৫:৩৯ আয়াতে ইবন কাসীরের কথা চায়, যা নেওয়া হয়েছে তা ফিরে যাক। 'আর নিজেকে শুধরে নেয়' কথাটির যে অর্থ কুরতুবী করেন, তা চায় তওবা প্রতিটি গুনাহ পর্যন্ত পৌঁছাক, এক গুনাহর বদলে আরেকটা ধরে নয়। আর ৫:৪০ আয়াত শেষ কথাটা রেখে দেয় তাঁর কাছে, যিনি নিজ ইচ্ছায় শাস্তি দেন, নিজ ইচ্ছায় ক্ষমা করেন।"
          }
        ]
      }
    ]
  },
  "5:39": {
    "sections": [
      {
        "h": {
          "en": "Whoever, Right After the Penalty",
          "bn": "শাস্তির ঠিক পরেই 'যে কেউ'"
        },
        "p": [
          {
            "en": "The verse before this one closes on a penalty and two names: a recompense for what they earned, a deterrent from Allah, and Allah is Mighty, Wise (5:38). The next words open with fa-man, so whoever. Al-Qurtubi parses the sentence as a condition and its answer: whoever repents after his wrong and reforms is the condition, and then Allah turns to him is the answer. Al-Baghawi, al-Qurtubi and al-Muyassar all read after his wrong as after his theft, so the verse speaks first to the same thief.",
            "bn": "আগের আয়াতটি শেষ হয়েছে একটি শাস্তি আর দুটি নাম দিয়ে: কৃতকর্মের প্রতিফল, আল্লাহর পক্ষ থেকে দৃষ্টান্তমূলক শাস্তি, আর আল্লাহ মহাপরাক্রান্ত, প্রজ্ঞাময় (৫:৩৮)। পরের কথাগুলো শুরু হয় ফামান দিয়ে, অর্থাৎ তবে যে কেউ। কুরতুবী বাক্যটিকে শর্ত ও তার জবাব হিসেবে বিশ্লেষণ করেন। অন্যায়ের পর যে তওবা করে ও নিজেকে শুধরে নেয়, এটুকু শর্ত। আর তবে আল্লাহ তার তওবা কবুল করেন, এটুকু জবাব। বাগাভী, কুরতুবী ও মুয়াসসার তিনজনই 'অন্যায়ের পর' বলতে বোঝেন চুরির পর। অর্থাৎ আয়াতটি প্রথমে কথা বলছে সেই চোরের সঙ্গেই।"
          },
          {
            "en": "The placement carries a lesson before any commentator speaks. The door is not described for someone who never fell, but for someone standing just after the fall, with the consequence still in front of him. A few verses earlier, 5:34 makes an exception for the armed offender who repents before you overpower them; this verse carries no such clause, and that difference returns below. The verse after it, 5:40, reminds the reader that the dominion of the heavens and the earth is Allah's, and that He punishes whom He wills and forgives whom He wills.",
            "bn": "কোনো তাফসীরকার মুখ খোলার আগেই আয়াতের অবস্থান একটা শিক্ষা দিয়ে দেয়। যে কখনো পড়েনি, দরজাটা তার জন্য বর্ণনা করা হয়নি। বর্ণনা করা হয়েছে তার জন্য, যে সবে পড়ে গেছে আর পরিণতি এখনো যার চোখের সামনে। কয়েক আয়াত আগে ৫:৩৪ সশস্ত্র অপরাধীর জন্য একটি ব্যতিক্রম রেখেছে: তোমরা তাদের কাবু করার আগেই যারা তওবা করে। এ আয়াতে তেমন কোনো শর্ত নেই, আর এই পার্থক্যের কথায় নিচে আবার ফিরব। পরের আয়াত ৫:৪০ পাঠককে মনে করিয়ে দেয়, আসমান ও জমিনের রাজত্ব আল্লাহরই। যাকে ইচ্ছা তিনি শাস্তি দেন, যাকে ইচ্ছা ক্ষমা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling the Theft a Wrong",
          "bn": "চুরিকে জুলুম বলে চেনা"
        },
        "p": [
          {
            "en": "The verse does not say after his theft. It says min ba'di zulmihi, after his wrong. At-Tabari defines that zulm as his transgression and his doing what Allah had forbidden him, in stealing people's property. The word puts the act where it belongs: not a broken rule alone, but harm done to someone who owned what was taken. Before anything else, then, the verse asks the person to call the act by its real name. A repentance that begins by renaming the deed a slip or a misunderstanding has not yet begun.",
            "bn": "আয়াত বলেনি 'চুরির পর'। বলেছে মিন বা'দি জুলমিহি, তার জুলুমের পর। তাবারী এ জুলুমের ব্যাখ্যা দেন এভাবে: তার সীমালঙ্ঘন, আল্লাহ যা নিষেধ করেছেন তা করা, মানুষের সম্পদ চুরি করা। শব্দটা কাজটাকে তার আসল জায়গায় বসিয়ে দেয়। এটা শুধু নিয়ম ভাঙা নয়। এটা এমন একজনের ক্ষতি, যার জিনিস নেওয়া হয়েছে। তাই সবকিছুর আগে আয়াতটি চায়, মানুষ কাজটাকে তার আসল নামে ডাকুক। যে তওবা শুরু হয় গুনাহকে 'সামান্য ভুল' বা 'ভুল বোঝাবুঝি' নাম দিয়ে, সে তওবা এখনো শুরুই হয়নি।"
          },
          {
            "en": "Taba itself is a verb of return. At-Tabari explains it as coming back from what Allah dislikes, disobeying Him, to what pleases Him, obeying Him. Al-Baghawi gives the inner content in two parts: the thief's repentance is remorse over what has passed and resolve to leave it in the future. Neither of them makes the turning a feeling alone. Remorse looks back, resolve looks ahead, and the return itself is a movement from one place to another, not a mood about the first place.",
            "bn": "তাবা শব্দটাই ফিরে আসার ক্রিয়া। তাবারী বলেন, আল্লাহ যা অপছন্দ করেন সেই নাফরমানি থেকে, তিনি যাতে সন্তুষ্ট সেই আনুগত্যের দিকে ফিরে আসা। বাগাভী এর ভেতরের কথাটা দুই ভাগে বলেন: চোরের তওবা হলো যা ঘটে গেছে তার জন্য অনুতাপ, আর ভবিষ্যতে তা ছেড়ে দেওয়ার দৃঢ় সংকল্প। তাঁদের কেউই তওবাকে শুধু একটা অনুভূতি বানাননি। অনুতাপ তাকায় পেছনে, সংকল্প সামনে। আর ফিরে আসা মানে এক জায়গা ছেড়ে আরেক জায়গায় চলে যাওয়া, পুরোনো জায়গা নিয়ে মন খারাপ করে বসে থাকা নয়।"
          },
          {
            "en": "As-Sa'di keeps it brief: Allah forgives the one who repents by leaving the sins. Al-Muyassar says simply that whoever repents after his theft and reforms, Allah accepts his repentance. The commentators read the verse as speaking first about thieves, since it follows the theft ruling directly. Yet its shape, a wrong, a turning, a mending and an answer from Allah, is the shape of any repentance, and a reader carrying some other wrong will find himself in it.",
            "bn": "সা'দী কথাটা ছোট করে বলেন: যে তওবা করে গুনাহ ছেড়ে দেয়, আল্লাহ তাকে ক্ষমা করেন। মুয়াসসার সোজা বলে, চুরির পর যে তওবা করে ও নিজেকে শুধরে নেয়, আল্লাহ তার তওবা কবুল করেন। তাফসীরকারেরা আয়াতটিকে প্রথমত চোরদের কথা হিসেবেই পড়েন, কারণ এটি চুরির বিধানের ঠিক পরে এসেছে। তবু এর গড়নটা দেখুন: একটা অন্যায়, একবার ফেরা, তারপর শোধরানো, আর আল্লাহর পক্ষ থেকে জবাব। যেকোনো তওবার গড়নই এমন। অন্য কোনো অন্যায়ের বোঝা যে বইছে, সে এখানে নিজেকে খুঁজে পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Aslaha: Mending What Broke",
          "bn": "আসলাহা: ভাঙা জিনিস জোড়া"
        },
        "p": [
          {
            "en": "Wa-aslaha, and he reforms, is the second condition, and the commentators give it different reach. At-Tabari: he reforms himself by holding it to what it dislikes in obedience to Allah, and by repenting to Him from the disobedience he had been in. Al-Baghawi says he puts his deeds right. Al-Muyassar widens it: he reformed in all his deeds. As-Sa'di pairs the two halves, describing whoever left the sins and mended his deeds and his faults.",
            "bn": "ওয়া আসলাহা, আর সে নিজেকে শুধরে নেয়: এটি দ্বিতীয় শর্ত, আর তাফসীরকারেরা এর পরিধি ভিন্নভাবে টানেন। তাবারীর ব্যাখ্যা: আল্লাহর আনুগত্যে নফসকে তার অপছন্দের কাজে বাধ্য করে নিজেকে শোধরানো, আর আগের নাফরমানি থেকে আল্লাহর কাছে তওবা করা। বাগাভী বলেন, সে আমল ঠিক করে নেয়। মুয়াসসার পরিধি আরও বাড়ায়: সে তার সব আমলে সংশোধিত হলো। সা'দী আয়াতের দুই অংশকে জোড়া দেন। তাঁর বর্ণনায় এ সেই ব্যক্তি, যে গুনাহ ছেড়েছে আর নিজের আমল ও দোষত্রুটি শুধরে নিয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives two readings. In the first, aslaha means that just as he repented of the theft, he repented of every sin. The second he introduces with it is said: that he left disobedience altogether. On that second reading he adds that someone who leaves theft for zina, or trades a false belief for another, has made no repentance at all. The point is sharp. Changing the form a wrong takes is not the same as leaving it.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটিতে আসলাহা মানে, চুরি থেকে যেমন তওবা করেছে, তেমনি সব গুনাহ থেকে তওবা করেছে। দ্বিতীয়টি তিনি আনেন 'বলা হয়' কথাটি দিয়ে: সে নাফরমানি পুরোপুরি ছেড়ে দিয়েছে। এই দ্বিতীয় ব্যাখ্যার সঙ্গে তিনি যোগ করেন, যে চুরি ছেড়ে যিনায় চলে গেল, বা এক ভ্রান্ত বিশ্বাস ছেড়ে আরেক ভ্রান্ত বিশ্বাস ধরল, তার তওবাই হয়নি। কথাটা ধারালো। অন্যায়ের চেহারা বদলানো আর অন্যায় ছেড়ে দেওয়া এক জিনিস নয়।"
          },
          {
            "en": "At-Tabari's phrase is worth slowing down for: holding the self to what it dislikes. Reform here is not the pleasant afterglow of regret. It is the plain, daily work of doing the harder thing, the very thing the old habit resisted. Read beside his explanation of taba, the verse asks for two movements, the heart's return and the hands' repair. Regret that never reaches the hands leaves the old wrong still at work in the world, .",
            "bn": "তাবারীর একটি কথায় একটু থামা দরকার: নফসকে তার অপছন্দের কাজে বাধ্য করা। এখানে সংশোধন মানে অনুশোচনার পর মনের এক আরামদায়ক রেশ নয়। এ হলো প্রতিদিনের সাদামাটা খাটুনি: কঠিন কাজটা করা, ঠিক যে কাজে পুরোনো অভ্যাস বাধা দিত। তাবা শব্দের তাঁর ব্যাখ্যার পাশে রেখে পড়লে আয়াতটি দুটি নড়াচড়া চায়। অন্তরের ফিরে আসা, আর হাতের মেরামত। যে আফসোস কখনো হাত পর্যন্ত পৌঁছায় না, পুরোনো অন্যায়টা দুনিয়াতে তার কাজ চালিয়েই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Allah Turns Toward Him",
          "bn": "যখন আল্লাহ তার দিকে ফেরেন"
        },
        "p": [
          {
            "en": "Fa-inna Allaha yatubu 'alayh: then Allah turns to him. The same verb serves both sides. The servant taba, turned back, and Allah yatubu 'alayh, turns toward him. At-Tabari explains Allah's side as Allah bringing him back to what He loves and is pleased with, away from the disobedience He dislikes and is angered by. Al-Muyassar renders it as Allah accepting his repentance. The servant's step and Allah's answer are named with one root, as if the two movements meet.",
            "bn": "ফাইন্নাল্লাহা ইয়াতূবু আলাইহি: তবে আল্লাহ তার দিকে ফেরেন। একই ক্রিয়া দুই দিকেই খাটে। বান্দা তাবা, অর্থাৎ ফিরে এল। আর আল্লাহ ইয়াতূবু আলাইহি, তার দিকে ফেরেন। তাবারী আল্লাহর দিকটা ব্যাখ্যা করেন এভাবে: আল্লাহ তাকে ফিরিয়ে আনেন যা তিনি ভালোবাসেন ও যাতে সন্তুষ্ট তার দিকে, যে নাফরমানি তিনি অপছন্দ করেন ও যাতে রাগান্বিত হন তা থেকে সরিয়ে। মুয়াসসার সোজা বলে, আল্লাহ তার তওবা কবুল করেন। বান্দার পা বাড়ানো আর আল্লাহর জবাব, দুটোই এসেছে একই ধাতু থেকে। যেন দুই দিকের চলা মাঝপথে মিলে যায়।"
          },
          {
            "en": "Al-Qurtubi records two views on what Allah's turning to a servant means. In one, Allah grants him success in repenting, so that the turning is Allah's before it is the servant's. In the other, Allah accepts the repentance from him. The two need not cancel each other, but they place the weight differently: one on the help that makes repentance possible, the other on the welcome that meets it. Al-Qurtubi names both and leaves them side by side.",
            "bn": "আল্লাহর কোনো বান্দার দিকে ফেরার অর্থ নিয়ে কুরতুবী দুটি মত উল্লেখ করেন। এক মতে, আল্লাহ তাকে তওবার তাওফীক দেন। তাহলে ফেরাটা বান্দার হওয়ার আগে আল্লাহর। অন্য মতে, আল্লাহ তার কাছ থেকে তওবা কবুল করেন। দুটো মত একে অপরকে বাতিল করে না, তবে জোর দেয় ভিন্ন জায়গায়। একটির জোর সেই সাহায্যে, যা ছাড়া তওবা সম্ভবই হতো না। অন্যটির জোর সেই অভ্যর্থনায়, যা তওবাকে বরণ করে নেয়। কুরতুবী দুটোর নাম নিয়ে পাশাপাশি রেখে দেন।"
          },
          {
            "en": "Then the closing pair, Ghafur, Rahim. At-Tabari explains Ghafur as He who covers the sins of whoever repents and turns from them to obedience: by pardoning the punishment for them on the Day of Resurrection, and by leaving him unexposed by them before the heads of the witnesses. Rahim, he says, means merciful to him and to all His servants who repent to Him. Forgiveness in this reading is a covering, and being covered is a kind of dignity given back.",
            "bn": "শেষে দুটি নাম: গাফূর, রাহীম। তাবারী গাফূরের ব্যাখ্যা দেন এভাবে: যে তওবা করে গুনাহ ছেড়ে আনুগত্যে ফিরে আসে, আল্লাহ তার গুনাহ ঢেকে দেন। কিয়ামতের দিন সেসব গুনাহর শাস্তি মাফ করে দেন, আর সাক্ষীদের সামনে সেগুলো দিয়ে তাকে লাঞ্ছিত করেন না। রাহীম মানে, তিনি বলেন, তার প্রতি এবং তাঁর কাছে তওবাকারী সব বান্দার প্রতি দয়ালু। এই ব্যাখ্যায় মাগফিরাত মানে ঢেকে দেওয়া। আর ঢাকা পাওয়া মানে হারানো মর্যাদা কিছুটা ফিরে পাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Does the Cut Still Stand?",
          "bn": "তওবায় কি দণ্ড উঠে যায়?"
        },
        "p": [
          {
            "en": "Does repentance cancel the penalty of the previous verse? Al-Baghawi says the verse's promise concerns what is between the servant and Allah; as for the cutting, it is not dropped by repentance according to most scholars. Ibn Kathir likewise frames Allah's turning as in what is between him and Him. Al-Qurtubi states the position directly: the cutting is not dropped by repentance. Ma'arif al-Qur'an reads then Allah turns to him as pointing to acceptance in the Hereafter, with the ruler not setting the penalty aside.",
            "bn": "তওবা কি আগের আয়াতের দণ্ড বাতিল করে দেয়? বাগাভী বলেন, আয়াতের প্রতিশ্রুতি বান্দা ও আল্লাহর মাঝের ব্যাপার। হাত কাটার কথা আলাদা: অধিকাংশ আলেমের মতে তওবায় তা উঠে যায় না। ইবন কাসীরও আল্লাহর ফেরাকে বেঁধে দেন 'তার ও তাঁর মাঝের ব্যাপারে'। কুরতুবী সরাসরি বলেন, তওবায় হাত কাটা রহিত হয় না। মাআরিফুল কুরআন 'তবে আল্লাহ তার দিকে ফেরেন' কথাটিকে আখিরাতে তওবা কবুলের ইঙ্গিত হিসেবে পড়ে। শাসক এ কারণে দণ্ড ছেড়ে দেবেন না।"
          },
          {
            "en": "Al-Qurtubi reports the other side. 'Ata' and a group held that the penalty falls away if the thief repents before he is caught, and some Shafi'is attributed this to ash-Shafi'i as one of his views. They argued from 5:34, treating its exception as one that should cover every penalty. Al-Qurtubi's school answered that the same verse is their proof: Allah put before you overpower them after the armed offender's penalty and not after the thief's, so the two rulings differ. Ma'arif al-Qur'an draws the same contrast between the two verses.",
            "bn": "কুরতুবী অন্য পক্ষের মতও জানান। আতা ও একদল আলেমের মতে, ধরা পড়ার আগে চোর তওবা করলে দণ্ড উঠে যায়। কিছু শাফেয়ী আলেম এটিকে ইমাম শাফেয়ীর একটি মত হিসেবে উল্লেখ করেছেন। তাঁদের দলিল ৫:৩৪। তাঁদের মতে সেখানকার ব্যতিক্রম সব দণ্ডেই খাটা উচিত। কুরতুবীর মাযহাবের আলেমরা জবাব দেন, ওই আয়াতই তাঁদের দলিল। আল্লাহ 'তোমরা তাদের কাবু করার আগে' কথাটি বলেছেন সশস্ত্র অপরাধীর দণ্ডের পরে, চোরের দণ্ডের পরে বলেননি। কাজেই দুই বিধান এক নয়। মাআরিফুল কুরআনও দুই আয়াতের মধ্যে একই পার্থক্য টানে।"
          },
          {
            "en": "A second disagreement concerns what the penalty itself is. At-Tabari reports that Mujahid used to say the thief's repentance in this place is the hadd carried out on him, and cites a report from Ibn 'Abbas glossing the verse the same way. Al-Baghawi quotes Mujahid, then calls another view the sound one: the cutting is recompense for the crime, as the words a recompense for what they earned show, so repentance is still needed afterwards. Al-Qurtubi says the repentance is accepted and the cutting is an expiation for him.",
            "bn": "দ্বিতীয় মতভেদটা দণ্ডের প্রকৃতি নিয়ে। তাবারী জানান, মুজাহিদ বলতেন, এ জায়গায় চোরের তওবা হলো তার উপর কার্যকর হওয়া হদ। ইবন আব্বাস (রাঃ) থেকেও তিনি একটি বর্ণনা আনেন, যা আয়াতটিকে একইভাবে ব্যাখ্যা করে। বাগাভী মুজাহিদের কথা উদ্ধৃত করেন, তারপর অন্য একটি মতকে সঠিক বলেন: হাত কাটা অপরাধের প্রতিফল, যেমন 'তাদের কৃতকর্মের প্রতিফল' কথাটি দেখায়। তাই এরপরও তওবা লাগবে। কুরতুবী বলেন, তওবা কবুল হয়, আর হাত কাটা তার জন্য কাফফারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Owner's Right Remains",
          "bn": "মালিকের হক রয়েই যায়"
        },
        "p": [
          {
            "en": "Turning to Allah does not settle what is owed to people. Ibn Kathir: Allah turns to him in what is between him and Allah, but people's property must be returned to them, or its equivalent, according to the majority. Abu Hanifah held that once the thief has been cut and the goods have perished in his hands, he does not return their equivalent. Al-Baghawi reports the same split: most scholars hold the thief liable, while Sufyan ath-Thawri and the Ashab ar-Ra'y held that he owes nothing.",
            "bn": "আল্লাহর দিকে ফিরলেই মানুষের পাওনা চুকে যায় না। ইবন কাসীর বলেন, বান্দা ও আল্লাহর মাঝের ব্যাপারে আল্লাহ তার দিকে ফেরেন। কিন্তু মানুষের সম্পদ তাদের ফেরত দিতেই হবে, অথবা তার বদলা, এটা অধিকাংশ আলেমের মত। ইমাম আবু হানীফার মতে, হাত কাটা হয়ে গেলে আর মাল তার হাতে নষ্ট হয়ে গিয়ে থাকলে বদলা দিতে হবে না। বাগাভীও একই মতভেদ জানান। অধিকাংশ আলেমের মতে চুরি করা মালের দায় চোরের ঘাড়ে থাকে। সুফিয়ান সাওরী ও আসহাবুর রায়ের মতে তার উপর কোনো দায় নেই।"
          },
          {
            "en": "Al-Baghawi then gives the point of agreement: if the stolen thing is still with him, it is taken back, and his hand is still cut. His reason draws a clean line between two kinds of right. The cutting is Allah's right and the liability is the servant's right, and neither one blocks the other. Whatever the jurists concluded about goods that have perished, a thing still in hand goes back. A repentance that keeps the stolen object has not yet met its own conditions.",
            "bn": "এরপর বাগাভী জানান কোন জায়গায় সবাই একমত। চুরির জিনিস যদি এখনো তার কাছে থাকে, তা ফেরত নেওয়া হবে, আর তার হাতও কাটা হবে। কারণ হিসেবে তিনি দুই ধরনের হকের মাঝে পরিষ্কার রেখা টানেন। হাত কাটা আল্লাহর হক, আর মালের দায় বান্দার হক। একটি অন্যটিকে ঠেকায় না। নষ্ট হয়ে যাওয়া মাল নিয়ে ফকীহরা যে সিদ্ধান্তেই পৌঁছান, যে জিনিস এখনো হাতে আছে তা ফেরত যাবেই। চুরির জিনিস কাছে রেখে দিয়ে যে তওবা, তা এখনো নিজের শর্তই পূরণ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Told Beside the Verse",
          "bn": "আয়াতের পাশে বর্ণিত ঘটনা"
        },
        "p": [
          {
            "en": "At-Tabari (11917) and Ahmad relay from 'Abdullah ibn 'Amr (RA) a report about a woman whose hand was cut for theft and who asked whether there was repentance for her, after which this verse is said to have come down. Its chain runs through Ibn Lahi'ah, so it is only mentioned here. Ibn Kathir identifies her as the Makhzumi woman. Ad-Daraqutni relays from Abu Hurayrah (RA) a report of a thief whose hand was cut and who was then spoken to about repentance; Ibn Kathir notes that 'Ali ibn al-Madini and Ibn Khuzaymah preferred the mursal version.",
            "bn": "তাবারী (১১৯১৭) ও আহমাদ আব্দুল্লাহ ইবন আমর (রাঃ) থেকে এক নারীর ঘটনা বর্ণনা করেন। চুরির দায়ে তার হাত কাটা হয়, তারপর সে জানতে চায় তার জন্য তওবার সুযোগ আছে কি না। বলা হয়, এরপর এ আয়াত নাযিল হয়। এর সনদে ইবন লাহীআ আছেন, তাই এখানে শুধু উল্লেখ করা হলো। ইবন কাসীর এই নারীকে মাখযূমী নারী বলে চিহ্নিত করেন। দারাকুতনী আবু হুরায়রা (রাঃ) থেকে এক চোরের ঘটনা আনেন, যার হাত কাটার পর তার সঙ্গে তওবা নিয়ে কথা হয়। ইবন কাসীর জানান, আলী ইবনুল মাদীনী ও ইবন খুযাইমা এর মুরসাল বর্ণনাটিকে অগ্রাধিকার দিয়েছেন।"
          },
          {
            "en": "Ibn Majah (2588) records, through a chain that also includes Ibn Lahi'ah, that 'Amr ibn Samurah came saying he had stolen a camel and asked to be purified. When his hand fell, Tha'labah saw him say: 'Praise is to Allah who has purified me of you; you wanted to cause my whole body to enter Hell.' Ibn Majah gives no grading. Sahih Muslim (1688) records that after the Makhzumi woman's hand was cut, 'A'ishah (RA) said her repentance was good, that she married, and that she kept coming with needs for 'A'ishah to take to the Prophet ﷺ.",
            "bn": "ইবন মাজাহ (২৫৮৮) এমন এক সনদে, যাতে ইবন লাহীআও আছেন, বর্ণনা করেন: আমর ইবন সামুরা এসে বললেন, তিনি একটি উট চুরি করেছেন, তাঁকে যেন পবিত্র করা হয়। তাঁর হাত যখন খসে পড়ল, সা'লাবা তাঁকে বলতে শুনলেন: 'সব প্রশংসা আল্লাহর, যিনি তোমার থেকে আমাকে পবিত্র করেছেন। তুমি আমার গোটা দেহকে জাহান্নামে নিতে চেয়েছিলে।' ইবন মাজাহ এর কোনো মান নির্ধারণ করেননি। সহীহ মুসলিম (১৬৮৮) বর্ণনা করে, মাখযূমী নারীর হাত কাটার পর আয়েশা (রাঃ) বলেছেন, তার তওবা ভালো হয়েছিল। পরে তার বিয়ে হয়, আর সে প্রয়োজন নিয়ে আয়েশার কাছে আসত, তিনি তা নবী ﷺ-এর কাছে পৌঁছে দিতেন।"
          },
          {
            "en": "None of these reports is a licence for anyone. They describe sentences carried out under the Prophet ﷺ as judge, after a complaint or a confession; the hadd belongs to a court with its conditions, not to individuals, families or crowds, and the verse licenses nothing against any living person or community. What the reports keep for an ordinary reader is narrower and more personal: people who had been punished were afterwards spoken of as having repented well and as living ordinary lives among the believers.",
            "bn": "এসব বর্ণনার কোনোটিই কারও জন্য অনুমতিপত্র নয়। এগুলো সেই দণ্ডের বিবরণ, যা নবী ﷺ বিচারক হিসেবে অভিযোগ বা স্বীকারোক্তির পর কার্যকর করেছিলেন। হদ আদালতের বিষয়, তার নিজস্ব শর্তসহ। কোনো ব্যক্তি, পরিবার বা জনতার হাতে তা নেই। আর এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। সাধারণ পাঠকের জন্য এই বর্ণনাগুলো যা রেখে যায়, তা আরও ছোট, আরও ব্যক্তিগত। যারা দণ্ড ভোগ করেছিল, পরে তাদের কথা বলা হয়েছে ভালো তওবাকারী হিসেবে, মুমিনদের মাঝে স্বাভাবিক জীবন যাপনকারী হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back in Ordinary Life",
          "bn": "রোজকার জীবনে ফিরে আসা"
        },
        "p": [
          {
            "en": "Most readers will never stand before a court for theft, but the verse's steps travel well. Name the wrong as a wrong, not a slip. Turn, with the remorse and resolve al-Baghawi describes. Mend, holding the self to the harder thing in at-Tabari's phrase, rather than swapping a fault for another. And give back what is owed, whether money, a borrowed thing never returned, credit taken for someone else's work, or a good name damaged by a careless word.",
            "bn": "চুরির দায়ে বেশির ভাগ পাঠককে কখনো আদালতে দাঁড়াতে হবে না। কিন্তু আয়াতের ধাপগুলো সবার জীবনেই খাটে। অন্যায়কে অন্যায় বলুন, 'সামান্য ভুল' নয়। ফিরে আসুন, বাগাভী যে অনুতাপ আর সংকল্পের কথা বলেন তা নিয়ে। নিজেকে শোধরান: তাবারীর ভাষায়, নফসকে কঠিন কাজটায় বাধ্য করুন, এক দোষ ছেড়ে আরেক দোষ ধরবেন না। আর যা পাওনা তা ফিরিয়ে দিন। হতে পারে টাকা, ধার নিয়ে না ফেরানো কোনো জিনিস, অন্যের কাজের কৃতিত্ব, কিংবা বেখেয়ালি কথায় নষ্ট হওয়া কারও সুনাম।"
          },
          {
            "en": "Then leave the rest to Him who turns. At-Tabari reads Ghafur as including the covering of the repentant before the witnesses, and a person who has turned back deserves something of that same covering from those who know his past. For whoever has fallen, the verse's placement says the door stands open right after the fall, while the consequence is still being lived. The last words are not about the thief at all. Allah is Forgiving, Merciful.",
            "bn": "বাকিটা ছেড়ে দিন তাঁর হাতে, যিনি ফেরেন। তাবারীর ব্যাখ্যায় গাফূর নামের মধ্যে আছে সাক্ষীদের সামনে তওবাকারীকে ঢেকে রাখা। যে ফিরে এসেছে, তার অতীত যারা জানে, তাদের কাছ থেকেও সে এই ঢেকে রাখার কিছুটা পাওয়ার হকদার। আর যে পড়ে গেছে, আয়াতের অবস্থান তাকে জানায়: পতনের ঠিক পরেই দরজা খোলা, পরিণতি এখনো ভোগ করা অবস্থাতেই। আয়াতের শেষ কথাগুলো চোরকে নিয়ে নয়। আল্লাহ ক্ষমাশীল, পরম দয়ালু।"
          }
        ]
      }
    ]
  },
  "5:41": {
    "sections": [
      {
        "h": {
          "en": "O Messenger, Said Twice",
          "bn": "হে রাসূল: কুরআনে দুবার এই ডাক"
        },
        "p": [
          {
            "en": "From 5:35 the surah has been speaking to the believers: fear Allah and seek the means to Him, the disbelievers' ransom will not be accepted, the thief's penalty and the thief's repentance, and in 5:40 the dominion of the heavens and the earth. Then 5:41 changes its listener. Ya ayyuha ar-Rasul, O Messenger. The Quran addresses the Prophet ﷺ with this title in only two places, here and 5:67, and both times what follows concerns the People of the Book. The address is an honour, and it is also a preparation, because the first words after it are about his grief.",
            "bn": "৫:৩৫ আয়াত থেকে সূরা কথা বলছিল মুমিনদের সঙ্গে: আল্লাহকে ভয় করো, তাঁর নৈকট্যের উপায় খোঁজো; কাফিরদের মুক্তিপণ কবুল হবে না; চোরের শাস্তি আর চোরের তওবা; আর ৫:৪০ আয়াতে আসমান-যমীনের সার্বভৌমত্ব। তারপর ৫:৪১ আয়াত শ্রোতা বদলায়। ইয়া আইয়ুহার রাসূল, হে রাসূল। কুরআন নবী ﷺ-কে এই উপাধিতে ডেকেছে মাত্র দুই জায়গায়, এখানে আর ৫:৬৭ আয়াতে, আর দুবারই এর পরের কথা আহলে কিতাব নিয়ে। সম্বোধনটা সম্মান, আবার প্রস্তুতিও। কারণ এর পরের প্রথম কথাগুলোই তাঁর দুঃখ নিয়ে।"
          },
          {
            "en": "The verse's occasion is established in Sahih Muslim, from al-Bara ibn Azib (RA), and it concerns a case of adultery brought to the Prophet ﷺ in which a scriptural penalty had been replaced by a lighter one. That report is quoted below. After 5:41 the passage goes on: 5:42 gives the Prophet ﷺ the choice to judge between them or turn away, and if he judges, to judge with justice; 5:43 asks how they seek his judgement while the Torah, containing Allah's judgement, is with them; 5:44 praises the Torah as guidance and light; 5:45 sets out its law of retribution.",
            "bn": "এ আয়াতের শানে নুযূল সহীহ মুসলিমে বারা ইবনে আযিব (রাঃ)-এর বর্ণনায় প্রমাণিত। ঘটনাটা ব্যভিচারের একটি মামলা নিয়ে, যা নবী ﷺ-এর কাছে আনা হয়েছিল; সেখানে কিতাবের শাস্তি সরিয়ে হালকা একটা শাস্তি বসানো হয়েছিল। বর্ণনাটি নিচে উদ্ধৃত আছে। ৫:৪১ আয়াতের পর অংশটি এগিয়ে যায়: ৫:৪২ আয়াত নবী ﷺ-কে বেছে নিতে দেয়, তাদের মধ্যে ফয়সালা করবেন নাকি মুখ ফিরিয়ে নেবেন, আর ফয়সালা করলে ইনসাফের সঙ্গে করবেন। ৫:৪৩ আয়াত প্রশ্ন করে, আল্লাহর বিধানসহ তাওরাত যখন তাদের কাছেই আছে, তখন তারা তাঁর কাছে বিচার চাইতে আসে কীভাবে। ৫:৪৪ আয়াত তাওরাতকে হেদায়েত ও আলো বলে প্রশংসা করে; ৫:৪৫ আয়াত তার কিসাসের বিধান তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Racing, Listening, Shifting Words",
          "bn": "ছোটা, শোনা, শব্দ সরানো"
        },
        "p": [
          {
            "en": "Yusari'una fi al-kufr, they race into disbelief, from s-r-'a, speed. The picture is of people who do not fall into rejection but hurry toward it. The same phrase, with the same la yahzunka before it, appears in 3:176: do not be grieved by those who hasten into disbelief, they will never harm Allah at all. Two surahs, one consolation, one verb. In 5:41 the racers are named in two groups: those who say with their mouths that they believe while their hearts do not, and a party from among the Jews. The min is partitive; the verse speaks of some, not of a people.",
            "bn": "ইউসারি'ঊনা ফিল কুফর, তারা কুফরের দিকে ছুটে যায়, স-র-'আ ধাতু থেকে, যার অর্থ গতি। ছবিটা এমন মানুষের, যারা প্রত্যাখ্যানে পড়ে যায় না, তার দিকে তাড়াহুড়ো করে যায়। একই বাক্যাংশ, আগে একই লা ইয়াহযুনকা নিয়ে, আছে ৩:১৭৬ আয়াতে: যারা কুফরের দিকে দ্রুত ধাবমান তারা যেন তোমাকে মর্মপীড়া না দেয়, তারা আল্লাহর কিছুই ক্ষতি করতে পারবে না। দুই সূরা, এক সান্ত্বনা, এক ক্রিয়া। ৫:৪১ আয়াতে ছুটে যাওয়া লোকদের দুই দলে চেনানো হয়েছে: যারা মুখে বলে ঈমান এনেছি অথচ অন্তর আনেনি, আর ইয়াহুদিদের মধ্য থেকে একটি দল। এখানে মিন মানে কিছু অংশ; আয়াত বলছে কারও কারও কথা, কোনো জাতির কথা নয়।"
          },
          {
            "en": "Samma'un comes twice. It is the intensive form of one who hears, the pattern Arabic uses for a habit or a trade: not a person who happens to hear falsehood, but one who listens for it. at-Tabari gives both senses the word carries in the verse: eager listeners to lies, and listeners on behalf of another people who have not come to you, gathering what is said in order to carry it away. The two senses are not rivals. A person who listens for falsehood usually has someone to deliver it to.",
            "bn": "সাম্মা'ঊন এসেছে দুবার। এটা শ্রোতা শব্দের তীব্র রূপ, যে গড়নে আরবি অভ্যাস বা পেশা বোঝায়: এমন মানুষ নয় যে হঠাৎ মিথ্যা শুনে ফেলে, বরং যে মিথ্যা শোনার জন্য কান পেতে থাকে। আয়াতে শব্দটির যে দুই অর্থ, আত-তাবারী দুটোই দেন: মিথ্যা শুনতে উদগ্রীব, আর এমন অন্য এক দলের হয়ে শোনা যারা তোমার কাছে আসেনি, যা বলা হয় তা জড়ো করে নিয়ে যাওয়ার জন্য। দুই অর্থ পরস্পরের প্রতিদ্বন্দ্বী নয়। যে মিথ্যা শোনার জন্য কান পেতে থাকে, তার সাধারণত কেউ থাকে যাকে তা পৌঁছে দেওয়া যায়।"
          },
          {
            "en": "Yuharrifuna al-kalima min ba'di mawadi'ihi, they shift words from after their places. The root h-r-f is the edge of a thing; turning a word to its edge leaves it standing while its meaning moves. The same verb names the act in 5:13 and 4:46, with 'an rather than min ba'di; 2:75 has it of those who distorted after understanding. Then the verse quotes the shopping rule: if you are given this, take it; if not, beware. And it names what no messenger can touch: whomever Allah intends fitnah for, you will never have anything for him against Allah. at-Tabari records readings of fitnah here that gather around trial and misguidance.",
            "bn": "ইউহাররিফূনাল কালিমা মিন বা'দি মাওয়াদ্বি'ইহি, তারা শব্দকে তার জায়গার পর থেকে সরিয়ে দেয়। হ-র-ফ ধাতুর অর্থ কোনো জিনিসের কিনারা; শব্দকে কিনারায় ঠেলে দেওয়া মানে শব্দটাকে দাঁড় করিয়ে রেখে তার অর্থটা সরিয়ে নেওয়া। একই ক্রিয়া একই কাজ বোঝাতে আছে ৫:১৩ ও ৪:৪৬ আয়াতে, সেখানে মিন বা'দি নয়, আন মাওয়াদ্বি'ইহি রূপে, আর ২:৭৫ আয়াতে এই ক্রিয়া তাদের জন্য, যারা বোঝার পর বিকৃত করত। তারপর আয়াত উদ্ধৃত করে বাছাইয়ের নিয়মটা: এটা পেলে নাও, না পেলে সাবধান। আর নাম করে সেটার, যা কোনো রাসূল ছুঁতে পারেন না: আল্লাহ যার জন্য ফিতনা চান, আল্লাহর মোকাবিলায় তার জন্য তুমি কিছুই পারবে না। ফিতনা শব্দের যে পাঠগুলো আত-তাবারী এখানে লেখেন, সেগুলো পরীক্ষা আর গোমরাহির চারপাশে জড়ো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Verse Describes",
          "bn": "আয়াত কাদের কথা বলছে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the two groups as the hypocrites of Madinah and a party of its Jews, and he fills in the other people who have not come to you from the reports: those who stayed away from his gatherings and had what was said carried back to them, one party even sending others to sound out the ruling first, to be accepted only if it came out as they wanted. The phrase if you are given this, take it, is in his reading their instruction to their own envoys. The verse, so read, is a portrait of a ruling being shopped for, not of a community.",
            "bn": "ইবনে কাসীরের পাঠে দুই দল হলো মদীনার মুনাফিকরা আর সেখানকার ইয়াহুদিদের একটি দল। আর যারা তোমার কাছে আসেনি, সেই অন্য লোকেরা কারা, তা তিনি বর্ণনাগুলো থেকে খুলে বলেন: যারা তাঁর মজলিসে আসত না, অথচ সেখানকার কথা তাদের কাছে পৌঁছে যেত; এমনকি এক দল নিজেরা না এসে অন্যদের পাঠিয়েছিল আগে রায়টা জেনে নিতে, যাতে মনমতো হলেই কেবল তা মানা হয়। তাঁর ব্যাখ্যায়, এটা পেলে নাও কথাটা ছিল নিজেদের পাঠানো লোকদের প্রতি তাদের নির্দেশ। এভাবে পড়লে আয়াতটি মনমতো রায় খুঁজে বেড়ানোর ছবি, কোনো সম্প্রদায়ের ছবি নয়।"
          },
          {
            "en": "as-Sa'di reads the opening as pure consolation: the Prophet ﷺ is told not to let their haste grieve him, because they harm only themselves, and because the purification of hearts is Allah's to give. al-Qurtubi, on the neighbouring 5:42, records a difference among the jurists over whether the option to judge or turn away remained in force or was withdrawn by 5:49, and he reports both positions; this article takes neither. What the commentators share is the reading of min as partitive, and the Quran itself insists on it in 3:113: they are not all the same.",
            "bn": "আস-সা'দী শুরুটাকে পড়েন খাঁটি সান্ত্বনা হিসেবে: নবী ﷺ-কে বলা হচ্ছে, তাদের তাড়াহুড়ো যেন তাঁকে দুঃখ না দেয়, কারণ তারা ক্ষতি করছে কেবল নিজেদের, আর অন্তর পবিত্র করা আল্লাহরই হাতে। পাশের ৫:৪২ আয়াত নিয়ে আল-কুরতুবী ফকীহদের একটি মতভেদ লেখেন: ফয়সালা করা বা মুখ ফেরানোর এখতিয়ার বহাল ছিল, নাকি ৫:৪৯ আয়াত তা তুলে নিয়েছে। তিনি দুই মতই লেখেন; এই লেখা কোনোটার পক্ষ নেয় না। মুফাসসিররা যেখানে এক, তা হলো মিন-এর অর্থ কিছু অংশ। আর কুরআন নিজেই ৩:১১৩ আয়াতে জোর দিয়ে বলে: তারা সবাই সমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The First to Revive Your Command",
          "bn": "আপনার হুকুম আমিই প্রথম জীবিত করলাম"
        },
        "p": [
          {
            "en": "Sahih Muslim relates from al-Bara ibn Azib (RA) that a Jewish man, his face blackened and his back flogged, was brought past the Prophet ﷺ. He called them over and asked the scholars of that community whether this was the penalty for the adulterer in their Book; they said yes. He then adjured one of their learned men by Allah who sent down the Torah upon Musa (AS). The man said no: their Book's penalty was stoning, but when the offence spread among their nobles they let the noble go and punished the weak, and so agreed on blackening and flogging in place of stoning, for noble and weak alike.",
            "bn": "সহীহ মুসলিম বারা ইবনে আযিব (রাঃ) থেকে বর্ণনা করেন: এক ইয়াহুদি লোককে নবী ﷺ-এর পাশ দিয়ে নিয়ে যাওয়া হচ্ছিল, যার মুখ কালো করে দেওয়া হয়েছিল আর যাকে বেত্রাঘাত করা হয়েছিল। তিনি তাদের ডেকে সেই সম্প্রদায়ের আলিমদের জিজ্ঞেস করলেন, তাদের কিতাবে ব্যভিচারীর শাস্তি কি এটাই; তারা বলল, হ্যাঁ। তারপর তিনি তাদের একজন বিদ্বানকে সেই আল্লাহর কসম দিলেন, যিনি মূসা (আঃ)-এর ওপর তাওরাত নাজিল করেছেন। লোকটি বলল, না: তাদের কিতাবের শাস্তি পাথর ছুড়ে হত্যা, কিন্তু অপরাধটা অভিজাতদের মধ্যে ছড়িয়ে পড়লে তারা অভিজাতকে ছেড়ে দিত আর দুর্বলকে শাস্তি দিত; তাই পাথর ছোড়ার জায়গায় তারা একমত হয়েছিল মুখ কালো করা আর বেত্রাঘাতে, অভিজাত ও দুর্বল দুজনের জন্যই।"
          },
          {
            "en": "The Prophet ﷺ then said: O Allah, I am the first to revive Your command when they had put it to death. He gave the ruling the scripture gave, and the narration says this verse came down afterwards, up to the words if you are given this, take it, and if you are not given it, beware. Notice where the report puts the blame and where it does not. The Torah's ruling is honoured; the learned man who told the truth under oath is not blamed; 5:44 in the same passage calls the Torah guidance and light. What is condemned is a penalty rewritten so that rank could escape it.",
            "bn": "এরপর নবী ﷺ বললেন: হে আল্লাহ, তারা আপনার হুকুমকে মেরে ফেলার পর আমিই প্রথম তা জীবিত করলাম। কিতাব যে রায় দিয়েছে, তিনি সেই রায়ই দিলেন। বর্ণনা বলে, এরপরেই এই আয়াত নাজিল হয়, এই কথা পর্যন্ত: এটা পেলে নাও, আর না পেলে সাবধান। খেয়াল করুন, বর্ণনাটি দোষ কোথায় রাখে আর কোথায় রাখে না। তাওরাতের বিধানকে সম্মান দেওয়া হয়েছে; কসমের মুখে যে বিদ্বান সত্য বলেছেন, তাঁকে দোষ দেওয়া হয়নি; একই অংশে ৫:৪৪ আয়াত তাওরাতকে বলেছে হেদায়েত ও আলো। নিন্দা করা হয়েছে শুধু সেই শাস্তিকে, যা নতুন করে লেখা হয়েছিল, যাতে উঁচু পদের লোকেরা তা থেকে রেহাই পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Racers and Fair Verdicts",
          "bn": "ছুটে চলা লোক আর ন্যায্য রায়"
        },
        "p": [
          {
            "en": "3:176 is the closest sister, the same words of consolation and the same racers, with the added assurance that they will never harm Allah at all, which turns the Prophet's ﷺ grief from fear of loss into sorrow for the losers. 4:46 uses the same partitive min and the same verb for shifting words from their places, and then names a better sentence those people could have said, which is the Quran's habit even in rebuke: the door is shown while the fault is described. 3:113 keeps the balance from the other side, describing a community among the People of the Scripture who stand in the night reciting Allah's verses.",
            "bn": "৩:১৭৬ আয়াত সবচেয়ে কাছের সহোদর: একই সান্ত্বনার কথা, একই ছুটে যাওয়া লোক, সঙ্গে বাড়তি এই আশ্বাস যে তারা আল্লাহর কিছুই ক্ষতি করতে পারবে না। এতে নবী ﷺ-এর দুঃখ হারানোর ভয় থেকে বদলে যায় হেরে যাওয়া লোকদের জন্য শোকে। ৪:৪৬ আয়াতে একই মিন, কিছু অংশ অর্থে, আর শব্দ সরানোর একই ক্রিয়া; তারপর সেই লোকদের জন্য একটা ভালো বাক্যও বলে দেওয়া হয় যা তারা বলতে পারত। তিরস্কারের ভেতরেও কুরআনের এটাই অভ্যাস: দোষের বর্ণনার সঙ্গে দরজাটাও দেখিয়ে দেওয়া। ৩:১১৩ আয়াত ভারসাম্যটা অন্য দিক থেকে ধরে রাখে; আহলে কিতাবের মধ্যে এমন একটি দলের কথা বলে, যারা রাতে দাঁড়িয়ে আল্লাহর আয়াত তিলাওয়াত করে।"
          },
          {
            "en": "24:48 and 24:49 describe the shopping habit inside the community of those who claim faith: when called to Allah and His Messenger to judge between them a party turns away, but if the right is theirs they come in prompt obedience. The pattern of 5:41 is not confined to anyone's ancestors. And 5:42, the next verse, gives the instruction the whole passage rests on: if you judge, judge between them with justice, for Allah loves those who act justly. The same people who listened for falsehood were owed a fair verdict, and the Prophet ﷺ gave them one.",
            "bn": "২৪:৪৮ ও ২৪:৪৯ আয়াত ঈমানের দাবিদারদের সমাজের ভেতরেই বাছাইয়ের এই অভ্যাস দেখায়: নিজেদের মধ্যে ফয়সালার জন্য আল্লাহ ও তাঁর রাসূলের দিকে ডাকা হলে একটি দল মুখ ফিরিয়ে নেয়, কিন্তু হক তাদের পক্ষে থাকলে তারা পূর্ণ বিনয়ে ছুটে আসে। ৫:৪১ আয়াতের ধরনটা কারও পূর্বপুরুষে সীমাবদ্ধ নয়। আর পরের আয়াত ৫:৪২ সেই নির্দেশ দেয়, যার ওপর পুরো অংশটি দাঁড়িয়ে: ফয়সালা করলে ইনসাফের সঙ্গে ফয়সালা করো, আল্লাহ ন্যায়পরায়ণদের ভালোবাসেন। যারা মিথ্যা শোনার জন্য কান পেতেছিল, তারাও একটা ন্যায্য রায়ের হকদার ছিল, আর নবী ﷺ তাদের তা দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Shopping for a Ruling",
          "bn": "রায় বাছাই না করা"
        },
        "p": [
          {
            "en": "The verse's most portable sentence is the shopping rule, and most of us have used it. We take a question to the scholar likeliest to say yes, or to a second one when the first said no, or we search until a page agrees with us. A simple test before asking anyone: would I accept a no from this person? If not, I am not asking, I am shopping. The cure is to ask one trusted person, tell them the whole situation including the part that hurts my case, and act on the answer within the day.",
            "bn": "আয়াতের যে বাক্যটা সবচেয়ে সহজে নিজের জীবনে নিয়ে আসা যায়, তা হলো বাছাইয়ের নিয়মটা, আর আমরা বেশিরভাগই কখনো না কখনো তা করেছি। প্রশ্নটা নিয়ে যাই সেই আলিমের কাছে, যাঁর হ্যাঁ বলার সম্ভাবনা বেশি; কিংবা প্রথমজন না বললে দ্বিতীয়জনের কাছে; কিংবা খুঁজতে থাকি যতক্ষণ না কোনো পাতা আমার সঙ্গে একমত হয়। কাউকে জিজ্ঞেস করার আগে সহজ একটা পরীক্ষা: এই মানুষটার কাছ থেকে না শুনলে কি আমি মেনে নেব? না মানলে আমি প্রশ্ন করছি না, বাছাই করছি। এর ওষুধ: বিশ্বস্ত একজনকে জিজ্ঞেস করুন, পুরো ঘটনাটা বলুন, যে অংশটা আপনার পক্ষে যায় না সেটাসহ, আর জবাবের ওপর সেদিনই আমল করুন।"
          },
          {
            "en": "Samma'un names a second habit: listening for falsehood. The believer's answering discipline is to be a poor listener to it. Leave the group when it turns to someone's private matter, do not open the message that promises a scandal, and refuse to be the other people who did not come, the ones who receive what a listener has gathered. Tahrif names a third: a quotation clipped so its meaning moves while its words stay, a screenshot without its context, a headline that says what the article does not. Quote people, including opponents, so that they would recognise themselves.",
            "bn": "সাম্মা'ঊন দ্বিতীয় একটা অভ্যাসের নাম দেয়: মিথ্যা শোনার জন্য কান পেতে থাকা। এর জবাবে মুমিনের নিয়ম হলো, মিথ্যার ভালো শ্রোতা না হওয়া। কথা কারও ব্যক্তিগত ব্যাপারে ঘুরে গেলে আসর ছাড়ুন; যে বার্তা কেলেঙ্কারির ওয়াদা করে তা খুলবেন না; আর সেই অন্য লোক হতে অস্বীকার করুন যারা নিজেরা আসেনি, অথচ শ্রোতার জড়ো করা জিনিস হাতে পায়। তাহরীফ তৃতীয় অভ্যাসের নাম: এমন করে কাটা উদ্ধৃতি যাতে শব্দ একই থাকে আর অর্থ সরে যায়; প্রসঙ্গ ছাড়া স্ক্রিনশট; এমন শিরোনাম যা লেখাটা বলেনি। মানুষকে, এমনকি বিরোধীকেও, এমনভাবে উদ্ধৃত করুন যাতে সে নিজেকে চিনতে পারে।"
          },
          {
            "en": "And there is the heart the verse opened with. Anyone who teaches, raises children, or calls people to good will meet the racer, the person who hurries away from what you offered. The verse gives that grief a boundary rather than a denial. You were sent to convey and to judge justly, not to purify hearts; that remained with Allah even for His Messenger ﷺ. When a student, a child, or a friend refuses, do what 5:42 asks, keep being fair to them, and put the rest down at night rather than carrying it into the morning.",
            "bn": "আর আছে সেই হৃদয়, যা দিয়ে আয়াত শুরু হয়েছিল। যিনি শেখান, সন্তান মানুষ করেন, বা মানুষকে ভালোর দিকে ডাকেন, তিনিই ছুটে যাওয়া লোকটার দেখা পাবেন; যে আপনার দেওয়া জিনিস থেকে তাড়াহুড়ো করে সরে যায়। আয়াত সেই দুঃখকে অস্বীকার করে না, একটা সীমা দেয়। আপনাকে পাঠানো হয়েছে পৌঁছে দিতে আর ইনসাফে ফয়সালা করতে, অন্তর পবিত্র করতে নয়; সেটা আল্লাহর হাতেই ছিল, এমনকি তাঁর রাসূল ﷺ-এর বেলাতেও। কোনো ছাত্র, সন্তান বা বন্ধু ফিরিয়ে দিলে ৫:৪২ আয়াত যা চায় তা করুন, তার প্রতি ইনসাফ বজায় রাখুন, আর বাকিটা রাতে নামিয়ে রাখুন, সকালে বয়ে নিয়ে যাবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turner of Hearts",
          "bn": "অন্তর যিনি ফেরান"
        },
        "p": [
          {
            "en": "The verse says of the people it describes that Allah did not intend to purify their hearts, and the Sunnah du'a that answers it is the one in Sahih Muslim 2654. The Prophet ﷺ said that the hearts of the children of Adam are all between two of the fingers of the Most Merciful, as one heart, which He turns as He wills; then he said: O Allah, Turner of hearts, turn our hearts to Your obedience. The verse describes hearts left as they were; the du'a asks for a heart turned.",
            "bn": "আয়াত যাদের কথা বলে, তাদের সম্পর্কে বলে যে আল্লাহ তাদের অন্তর পবিত্র করতে চাননি। আর এর জবাবে যে সুন্নাহ দোয়া, তা সহীহ মুসলিম ২৬৫৪-এর দোয়া। নবী ﷺ বলেছেন, আদম সন্তানের সব অন্তর পরম দয়াময়ের দুই আঙুলের মাঝে এক অন্তরের মতো, তিনি যেমন চান তেমন তা ফেরান; তারপর তিনি বললেন: হে আল্লাহ, অন্তরসমূহের পরিবর্তনকারী, আমাদের অন্তরগুলো আপনার আনুগত্যের দিকে ফিরিয়ে দিন। আয়াত বলে এমন অন্তরের কথা, যাকে যেমন ছিল তেমনই রেখে দেওয়া হয়েছে; দোয়া চায় এমন অন্তর, যাকে ফেরানো হয়েছে।"
          },
          {
            "en": "Say it after a question you were tempted to shop, after a conversation you listened to for the wrong reasons, and after every refusal that grieved you, since it covers both the heart that judges and the heart that was judged. 3:8 gives its Quranic twin: Our Lord, let not our hearts deviate after You have guided us. Between the two, a believer has words for the one thing 5:41 places beyond human reach, and the right address for them.",
            "bn": "দোয়াটি বলুন এমন কোনো প্রশ্নের পর, যেখানে মনমতো জবাব বাছাইয়ের লোভ হয়েছিল; এমন কোনো কথা শোনার পর, যা ভুল কারণে শুনেছিলেন; আর প্রতিটি প্রত্যাখ্যানের পর, যা আপনাকে কষ্ট দিয়েছে। কারণ দোয়াটি দুই অন্তরকেই ধরে: যে অন্তর ফয়সালা করে, আর যে অন্তরের ফয়সালা হয়। ৩:৮ আয়াত এর কুরআনি জোড়া: হে আমাদের রব, হেদায়েত দেওয়ার পর আমাদের অন্তরকে বাঁকা করে দেবেন না। ৫:৪১ আয়াত যে একটা জিনিসকে মানুষের নাগালের বাইরে রেখেছে, এই দুই দোয়ায় মুমিন পায় তা চাওয়ার ভাষা, আর জানে কার কাছে চাইতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions for the Listener",
          "bn": "শ্রোতার জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "When I bring a question to someone who knows, do I want the truth, or have I already decided which answer I will accept and which I will carry to a second door? What do I listen for eagerly, and who receives what I gather? If someone quoted me the way I quote the people I disagree with, moving the meaning while keeping the words, would I call it fair? And faith with the mouth while the heart lags: which sentence of belief do I say most easily that my conduct has not yet caught up with?",
            "bn": "যিনি জানেন, তাঁর কাছে প্রশ্ন নিয়ে গেলে আমি কি সত্যটা চাই, নাকি আগেই ঠিক করে রাখি কোন জবাব মানব আর কোনটা নিয়ে দ্বিতীয় দরজায় যাব? আমি কী শোনার জন্য উদগ্রীব থাকি, আর আমার জড়ো করা জিনিস কে পায়? যাদের সঙ্গে আমার মতের অমিল, তাদের আমি যেভাবে উদ্ধৃত করি, শব্দ রেখে অর্থ সরিয়ে, কেউ আমাকে সেভাবে উদ্ধৃত করলে আমি কি তাকে ইনসাফ বলতাম? আর মুখে ঈমান অথচ অন্তর পিছিয়ে: ঈমানের কোন বাক্যটা আমি সবচেয়ে সহজে বলি, যার সঙ্গে আমার আচরণ এখনো তাল মেলায়নি?"
          },
          {
            "en": "Somebody's refusal of what I hold dear grieves me: where does my responsibility for that person end, and where does Allah's decree begin, and have I been carrying the part that was never mine? When I judge between two people, in a family or at work, do the ones who dislike me still get the fair verdict 5:42 demands? And the report behind the verse turned on one learned man who told the truth when adjured, against his own side's arrangement. In which room of my life am I that man, and in which am I the arrangement?",
            "bn": "আমার প্রিয় সত্যকে কেউ ফিরিয়ে দিলে আমার কষ্ট হয়: সেই মানুষটার জন্য আমার দায়িত্ব কোথায় শেষ, আল্লাহর ফয়সালা কোথায় শুরু, আর যে অংশটা কখনো আমার ছিল না, তা কি আমি বয়ে বেড়াচ্ছি? পরিবারে বা কর্মক্ষেত্রে দুজনের মধ্যে ফয়সালা করার সময়, যারা আমাকে অপছন্দ করে, তারাও কি ৫:৪২ আয়াতের দাবি করা ন্যায্য রায়টা পায়? আর আয়াতের পেছনের বর্ণনাটা ঘুরেছিল একজন বিদ্বানকে ঘিরে, যিনি কসম দেওয়া হলে নিজের পক্ষের বন্দোবস্তের বিরুদ্ধে গিয়ে সত্য বলেছিলেন। আমার জীবনের কোন ঘরে আমি সেই মানুষ, আর কোন ঘরে আমি সেই বন্দোবস্ত?"
          }
        ]
      }
    ]
  },
  "5:45": {
    "sections": [
      {
        "h": {
          "en": "Inside the Torah's Own Law",
          "bn": "তাওরাতের নিজের বিধানের ভেতরে"
        },
        "p": [
          {
            "en": "The verse begins with a pronoun that points backwards: wa katabna 'alayhim fiha, and We ordained for them therein. The therein is the Torah of 5:44, which the previous verse had just called guidance and light, the book by which the prophets who submitted judged, together with the rabbis and the scholars entrusted with it. 5:44 ends with the first of three refrains, that whoever does not judge by what Allah revealed are the disbelievers; 5:45 ends with the second, the wrongdoers; 5:47, on the People of the Gospel, ends with the third, the defiantly disobedient.",
            "bn": "আয়াত শুরু হয় এমন এক সর্বনাম দিয়ে, যা পেছনে ইশারা করে: ওয়া কাতাবনা 'আলাইহিম ফীহা, আর আমি তাদের জন্য তাতে বিধান দিয়েছিলাম। এই তাতে হলো ৫:৪৪ আয়াতের তাওরাত, যাকে আগের আয়াতই বলেছে হেদায়েত ও আলো; যে কিতাব দিয়ে অনুগত নবীরা ফয়সালা করতেন, সঙ্গে দরবেশ আর আলিমরা, যাদের হাতে তা আমানত রাখা হয়েছিল। ৫:৪৪ আয়াত শেষ হয় তিনটি পুনরাবৃত্ত বাক্যের প্রথমটি দিয়ে: আল্লাহ যা নাজিল করেছেন সে অনুযায়ী যারা ফয়সালা করে না তারাই কাফির; ৫:৪৫ আয়াত শেষ হয় দ্বিতীয়টি দিয়ে, তারাই জালিম; আর ইঞ্জিলের অনুসারীদের নিয়ে ৫:৪৭ আয়াত শেষ হয় তৃতীয়টি দিয়ে, তারাই ফাসিক।"
          },
          {
            "en": "The passage was revealed in the setting of 5:41, the case in Sahih Muslim in which a scriptural penalty had been quietly replaced, and that is the established occasion for the passage as a whole; no separate occasion for 5:45 itself is established at the same level, and the verse's meaning does not depend on one. After 5:45, 5:46 sends Isa (AS) in the footsteps of the prophets, confirming the Torah, and 5:48 brings the Quran, confirming what came before it and standing as muhaymin, a criterion, over it. The law of retribution is thus quoted from the Torah inside a passage about three books that agree.",
            "bn": "অংশটি নাজিল হয় ৫:৪১ আয়াতের পটভূমিতে, সহীহ মুসলিমের সেই মামলায়, যেখানে কিতাবের একটি শাস্তি চুপচাপ বদলে ফেলা হয়েছিল। গোটা অংশের প্রতিষ্ঠিত শানে নুযূল এটাই; ৫:৪৫ আয়াতের নিজের জন্য একই মানের আলাদা কোনো উপলক্ষ প্রতিষ্ঠিত নয়, আর আয়াতের অর্থ তার ওপর নির্ভরও করে না। ৫:৪৫ আয়াতের পর ৫:৪৬ আয়াত ঈসা (আঃ)-কে পাঠায় নবীদের পদাঙ্কে, তাওরাতের সত্যায়নকারী হিসেবে; আর ৫:৪৮ আয়াত আনে কুরআন, যা আগের কিতাবের সত্যায়নকারী আর তার ওপর মুহাইমিন, সংরক্ষক। কিসাসের বিধান তাই তাওরাত থেকে উদ্ধৃত হয়েছে এমন এক অংশের ভেতরে, যা তিনটি কিতাবের ঐকমত্য নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qisas: Following the Track",
          "bn": "কিসাস: পায়ের ছাপ ধরে চলা"
        },
        "p": [
          {
            "en": "Katabna, We wrote, from k-t-b, is the Quran's verb for a binding prescription. 2:178 uses the same verb in the passive for this community, kutiba 'alaykum al-qisas, and 2:183 uses it for fasting. What was written for them is presented with the verb that writes for us. The list runs an-nafs bin-nafs, the soul for the soul, then eye, nose, ear, tooth, each with the ba' of exchange, and then al-juruh qisas, wounds are qisas, with no pairing at all, because wounds have too many kinds to list and one word covers them.",
            "bn": "কাতাবনা, আমি লিখে দিলাম, ক-ত-ব ধাতু থেকে; বাধ্যতামূলক বিধান বোঝাতে এটাই কুরআনের ক্রিয়া। ২:১৭৮ আয়াত এই উম্মতের জন্য একই ক্রিয়া কর্মবাচ্যে ব্যবহার করে, কুতিবা 'আলাইকুমুল কিসাস, আর ২:১৮৩ আয়াত রোজার জন্য। অর্থাৎ তাদের জন্য যা লেখা হয়েছিল, তা বলা হচ্ছে সেই ক্রিয়াতেই, যে ক্রিয়ায় আমাদের বিধানও লেখা। তালিকা চলে আন-নাফসু বিন-নাফস, জানের বদলে জান, তারপর চোখ, নাক, কান, দাঁত, প্রতিটির সঙ্গে বিনিময়ের বা। তারপর আল-জুরূহু কিসাস, জখম হলো কিসাস, কোনো জোড় ছাড়াই। কারণ জখমের ধরন এত বেশি যে তালিকা হয় না, আর একটা শব্দই সবটা ঢেকে দেয়।"
          },
          {
            "en": "Qisas itself is from q-s-s. al-Mufradat gives the root's sense as following a track, qassa al-athar, and the same root gives qasas, a narrative that follows events in their order, as in 12:3. Retribution called by this name follows the trace of the harm and stops exactly where the harm stopped. Then tasaddaqa bihi, whoever gives it as charity, from s-d-q, the root of both truthfulness and sadaqah; the same verb is used in 4:92 for a family waiving blood-money. And kaffarah, from k-f-r, to cover: the waived right covers the sins of the one it is written for.",
            "bn": "কিসাস শব্দ নিজে ক্ব-স-স ধাতু থেকে। আল-মুফরাদাত ধাতুটির অর্থ দেয় পায়ের ছাপ ধরে চলা, ক্বাস্সাল আসার; একই ধাতু থেকে ক্বাসাস, যে বয়ান ঘটনাকে তার ক্রমে অনুসরণ করে, যেমন ১২:৩ আয়াতে। এই নামের প্রতিশোধ ক্ষতির ছাপ ধরে চলে আর ঠিক সেখানেই থামে, যেখানে ক্ষতি থেমেছিল। তারপর তাসাদ্দাক্বা বিহি, যে তা সদকা করে দেয়, স-দ-ক্ব ধাতু থেকে, যা সত্যবাদিতা আর সদকা দুটোরই ধাতু; ৪:৯২ আয়াতে রক্তপণ মাফ করে দেওয়া পরিবারের জন্য একই ক্রিয়া। আর কাফফারা, ক-ফ-র ধাতু থেকে, ঢেকে দেওয়া: ছেড়ে দেওয়া হকটি ঢেকে দেয় তার গুনাহ, যার জন্য তা লেখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Expiation Is It",
          "bn": "কাফফারাটা কার"
        },
        "p": [
          {
            "en": "The pronoun in fa-huwa kaffaratun lahu, it is an expiation for him, has two possible owners, and the commentators say so. Ibn Kathir records the reading that the expiation belongs to the offender, on the authority of Ibn Abbas (RA), who adds that the one who pardons has his reward with Allah; and he records the reading that it belongs to the one who pardons, his own sins wiped away by the right he released, from Jabir (RA), al-Hasan al-Basri and an-Nakha'i. at-Tabari sets out both readings and states the difference as a difference. A reader may hold either; the verse rewards the pardon in both.",
            "bn": "ফা-হুয়া কাফফারাতুন লাহু, তা তার জন্য কাফফারা, এই সর্বনামের সম্ভাব্য মালিক দুজন, আর মুফাসসিররা সে কথা বলেন। ইবনে কাসীর লেখেন সেই পাঠ, যেখানে কাফফারা অপরাধীর; এর সূত্র ইবনে আব্বাস (রাঃ)-এর বর্ণনা, যিনি যোগ করেন, যে মাফ করে তার প্রতিদান আল্লাহর কাছে। আর লেখেন সেই পাঠও, যেখানে কাফফারা মাফকারীর: সে যে হক ছেড়ে দিল, তাতে তার নিজের গুনাহ মুছে যায়; এর সূত্র জাবির (রাঃ), হাসান বসরী (রঃ) ও ইবরাহীম নাখঈ (রঃ)। আত-তাবারী দুই পাঠই সাজিয়ে দেন, আর মতভেদকে মতভেদ বলেই লেখেন। পাঠক যেকোনোটা ধরতে পারেন; দুই পাঠেই আয়াত মাফের পুরস্কার দেয়।"
          },
          {
            "en": "Ibn Kathir also notes that scholars have used this verse when discussing whether the law given to those before us binds us where our own revelation has not replaced it, and cites what al-Bukhari relates from Ibn Abbas (RA): that for the Children of Israel there was qisas and no blood-money, and that 2:178 then gave this community the option of pardon and payment, calling it an alleviation and a mercy. al-Qurtubi works through the jurists' conditions: qisas in wounds only where a true equivalent can be inflicted, and compensation where it cannot. He records the jurists' differences on the details; this article takes no position on them.",
            "bn": "ইবনে কাসীর এটাও লেখেন যে আলিমরা এই আয়াত ব্যবহার করেছেন এই আলোচনায়: আমাদের আগের লোকদের দেওয়া বিধান, যেখানে আমাদের নিজেদের ওহি তা বদলে দেয়নি, সেখানে কি আমাদের জন্যও বহাল। আর তিনি আনেন ইবনে আব্বাস (রাঃ) থেকে বুখারীর বর্ণনা: বনী ইসরাঈলের জন্য ছিল কিসাস, রক্তপণ ছিল না; তারপর ২:১৭৮ আয়াত এই উম্মতকে মাফ ও রক্তপণের সুযোগ দিল, আর তাকে বলল ভার লাঘব ও রহমত। আল-কুরতুবী ফকীহদের শর্তগুলো ধরে ধরে দেখান: জখমে কিসাস কেবল সেখানে, যেখানে সত্যিকারের সমান আঘাত করা যায়; যেখানে যায় না, সেখানে ক্ষতিপূরণ। খুঁটিনাটিতে ফকীহদের মতভেদ তিনি লেখেন; এই লেখা তার কোনো পক্ষ নেয় না।"
          },
          {
            "en": "as-Sa'di reads the verse as the meeting of two of Allah's attributes. The exact measure, the soul for the soul and nothing beyond it, is His justice; the door above it, whoever gives it as charity, is His generosity, offered to the wronged party at the moment they are strongest. The refrain that closes the verse then names what happens when a judge leaves the measure: not an error of procedure but zulm, the placing of a thing where it does not belong. The three refrains of 5:44, 5:45 and 5:47 are read by the commentators in more than one way, and this article leaves that discussion to them.",
            "bn": "আস-সা'দী আয়াতটিকে পড়েন আল্লাহর দুই গুণের মিলন হিসেবে। ঠিক মাপ, জানের বদলে জান আর তার বেশি নয়, এটা তাঁর ইনসাফ; আর তার ওপরের দরজা, যে তা সদকা করে দেয়, এটা তাঁর দানশীলতা, যা মজলুমকে দেওয়া হয় ঠিক সেই মুহূর্তে যখন সে সবচেয়ে শক্তিশালী। আয়াতের শেষে যে বাক্য ফিরে আসে, তা বলে দেয় বিচারক মাপ ছেড়ে গেলে কী হয়: পদ্ধতির ভুল নয়, জুলুম, অর্থাৎ জিনিসকে তার জায়গার বাইরে বসানো। ৫:৪৪, ৫:৪৫ ও ৫:৪৭ আয়াতের তিনটি পুনরাবৃত্ত বাক্যকে মুফাসসিররা একাধিক ভাবে পড়েছেন; সেই আলোচনা এই লেখা তাঁদের হাতেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book of Allah Is Qisas",
          "bn": "আল্লাহর কিতাব হলো কিসাস"
        },
        "p": [
          {
            "en": "al-Bukhari relates from Anas ibn Malik (RA) that his aunt ar-Rubayyi bint an-Nadr (RA) broke a girl's front tooth. The girl's family were asked to pardon and refused, and were offered compensation and refused, and the matter came to the Prophet ﷺ, who ordered qisas. Anas ibn an-Nadr (RA), her brother, said: O Messenger of Allah, will the tooth of ar-Rubayyi be broken? No, by Him who sent you with the truth, her tooth will not be broken. The Prophet ﷺ answered: O Anas, the Book of Allah is qisas.",
            "bn": "বুখারী আনাস ইবনে মালিক (রাঃ) থেকে বর্ণনা করেন, তাঁর ফুফু রুবাইয়ি' বিনতে নাদর (রাঃ) এক মেয়ের সামনের দাঁত ভেঙে দিয়েছিলেন। মেয়েটির পরিবারকে মাফ করতে বলা হলো, তারা অস্বীকার করল; ক্ষতিপূরণের প্রস্তাব দেওয়া হলো, তারা অস্বীকার করল। বিষয়টা নবী ﷺ-এর কাছে এল, তিনি কিসাসের হুকুম দিলেন। রুবাইয়ি'র ভাই আনাস ইবনে নাদর (রাঃ) বললেন: হে আল্লাহর রাসূল, রুবাইয়ি'র দাঁত ভাঙা হবে? না, যিনি আপনাকে সত্যসহ পাঠিয়েছেন তাঁর কসম, তার দাঁত ভাঙা হবে না। নবী ﷺ জবাব দিলেন: হে আনাস, আল্লাহর কিতাব হলো কিসাস।"
          },
          {
            "en": "Then the family agreed and pardoned, and the Prophet ﷺ said: among the servants of Allah are those who, if they swore by Allah, He would fulfil their oath. The report holds the whole verse in one small scene. The ruling stands even against the plea of a beloved Companion; it is not softened by affection or rank. The pardon, when it comes, comes from the wronged family and from no one else, freely. And the oath of a man who could not bear his sister's tooth to be broken is honoured by Allah, not by the bending of the law.",
            "bn": "তারপর পরিবারটি রাজি হলো আর মাফ করে দিল। নবী ﷺ বললেন: আল্লাহর বান্দাদের মধ্যে এমন মানুষ আছে, যে আল্লাহর নামে কসম করলে আল্লাহ তা পূর্ণ করে দেন। ছোট্ট একটা দৃশ্যে বর্ণনাটি পুরো আয়াতকে ধরে রাখে। প্রিয় সাহাবীর অনুরোধের সামনেও হুকুম বহাল থাকে; ভালোবাসা বা মর্যাদায় তা নরম হয় না। মাফ যখন আসে, আসে মজলুম পরিবারের কাছ থেকে, আর কারও কাছ থেকে নয়, স্বেচ্ছায়। আর যে মানুষটি নিজের বোনের দাঁত ভাঙা সইতে পারছিলেন না, তাঁর কসম আল্লাহ পূর্ণ করেন, আইন বাঁকিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Measure Elsewhere",
          "bn": "অন্যত্র একই মাপ"
        },
        "p": [
          {
            "en": "2:178 prescribes qisas for this community and then, like 5:45, opens the pardon: whoever is forgiven anything by his brother, then a suitable follow-up and payment with good conduct, which it calls an alleviation from your Lord and a mercy. 2:179 gives the purpose in one clause: in qisas there is life, addressed to people of understanding. 17:33 forbids killing the soul Allah has made sacred except by right, gives the heir authority, and then draws the same line as the list in 5:45: let him not exceed limits in taking life.",
            "bn": "২:১৭৮ আয়াত এই উম্মতের জন্য কিসাস ফরজ করে, তারপর ৫:৪৫ আয়াতের মতোই মাফের দরজা খোলে: যাকে তার ভাইয়ের পক্ষ থেকে কিছু মাফ করা হয়, সে যেন যথাযথ নিয়ম মানে আর সততার সঙ্গে প্রাপ্য মেটায়; একে আয়াত বলে তোমাদের রবের পক্ষ থেকে ভার লাঘব ও রহমত। ২:১৭৯ আয়াত উদ্দেশ্যটা বলে এক বাক্যে: কিসাসের মধ্যে জীবন আছে, বোধসম্পন্ন মানুষের উদ্দেশে। ১৭:৩৩ আয়াত আল্লাহর সম্মানিত করা প্রাণ হক ছাড়া হত্যা করতে নিষেধ করে, উত্তরাধিকারীকে অধিকার দেয়, আর তারপর ৫:৪৫ আয়াতের তালিকার মতোই সীমা টানে: সে যেন হত্যার ব্যাপারে সীমা না ছাড়ায়।"
          },
          {
            "en": "42:40 states the measure and the mercy in one breath: the recompense of an evil act is an evil like it, but whoever pardons and makes reconciliation, his reward is with Allah. 4:92 uses the verse's own verb for the pardon, blood-money to the family unless they give it as charity. And 5:32, earlier in this surah, guards the other side of the same law: whoever kills a soul, other than for a soul or for corruption, is as if he had killed all mankind. Retribution in these verses is a ceiling on vengeance, never a floor beneath it.",
            "bn": "৪২:৪০ আয়াত মাপ আর রহমত এক নিঃশ্বাসে বলে: মন্দের প্রতিফল অনুরূপ মন্দ, কিন্তু যে মাফ করে আর মীমাংসা করে, তার প্রতিদান আল্লাহর জিম্মায়। ৪:৯২ আয়াত মাফের জন্য এই আয়াতেরই ক্রিয়া ব্যবহার করে: পরিবারকে রক্তপণ, যদি না তারা তা সদকা করে দেয়। আর ৫:৩২ আয়াত, এই সূরারই আগের দিকে, একই বিধানের অন্য দিকটা পাহারা দেয়: প্রাণের বদলে বা যমীনে ফাসাদের কারণ ছাড়া যে কাউকে হত্যা করে, সে যেন গোটা মানবজাতিকে হত্যা করল। এই আয়াতগুলোতে প্রতিশোধ মানে প্রতিহিংসার ওপরের ছাদ, নিচের মেঝে কখনো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living the Exact Measure",
          "bn": "ঠিক মাপে বাঁচা"
        },
        "p": [
          {
            "en": "Most of us will never stand in a court over a wound, but the verse's two movements happen in ordinary rooms every week. The first is the measure. When you are wronged, write down, honestly, exactly what is owed: the money, the apology, the correction. Then notice how quickly anger adds to that figure, the extra remark, the story told to a third person, the cold week. Everything beyond the figure is not justice; the verse calls the one who goes beyond the measure a wrongdoer, and that word does not check who started it.",
            "bn": "আমাদের বেশিরভাগই কখনো জখম নিয়ে আদালতে দাঁড়াব না, কিন্তু আয়াতের দুই গতি প্রতি সপ্তাহে সাধারণ ঘরে ঘরে ঘটে। প্রথমটা মাপ। আপনার ওপর জুলুম হলে সততার সঙ্গে লিখে ফেলুন ঠিক কতটুকু পাওনা: টাকা, ক্ষমা চাওয়া, ভুল শোধরানো। তারপর খেয়াল করুন, রাগ কত দ্রুত সেই অঙ্কে যোগ করে: বাড়তি খোঁচা, তৃতীয় কাউকে বলা গল্প, এক সপ্তাহের শীতলতা। অঙ্কের বাইরে যা কিছু, তা ইনসাফ নয়; মাপ ছাড়িয়ে যাওয়া মানুষকে আয়াত বলে জালিম, আর এই শব্দ যাচাই করে না কে শুরু করেছিল।"
          },
          {
            "en": "The second movement is the door. Once the measure is honest, the verse invites you to give some or all of it away, and it names the gift with the word for charity and pays it with expiation. Choose one right this week and release it: a small loan you could recover, an apology you are owed, the last word in an argument you would win. Say inwardly that it is sadaqah, so that the release is an act and not a defeat. The order matters: the verse does not ask the wronged to pretend nothing is owed, only to own it and then give it.",
            "bn": "দ্বিতীয় গতি হলো দরজা। মাপ সৎ হয়ে গেলে আয়াত আপনাকে ডাকে তার কিছুটা বা পুরোটা ছেড়ে দিতে, আর এই দানকে ডাকে সদকার নামে, দাম দেয় কাফফারায়। এই সপ্তাহে একটা হক বেছে নিয়ে ছেড়ে দিন: ছোট একটা ধার যা আদায় করতে পারতেন, আপনার পাওনা একটা ক্ষমা চাওয়া, এমন তর্কের শেষ কথাটা যেখানে আপনিই জিততেন। মনে মনে বলুন, এটা সদকা, যাতে ছেড়ে দেওয়াটা হয় একটা আমল, হার নয়। ক্রমটা জরুরি: আয়াত মজলুমকে বলে না যে ভান করুন কিছুই পাওনা নেই; বলে, পাওনাটা যে আপনার তা মেনে নিন, তারপর দিয়ে দিন।"
          },
          {
            "en": "Two limits keep this honest. The pardon is the wronged party's to give and nobody else's, so do not pressure a victim to forgive for the sake of peace in the family, and do not forgive on someone else's behalf. And retribution for blood belongs to public authority, as the 5:32 article in this app already says of classical law, never to a private hand; the verse's promise of expiation is for the one who releases a right, not for the one who takes one. Within those limits, the verse turns the worst week of a relationship into the place where sins are covered.",
            "bn": "দুটো সীমা এটাকে সৎ রাখে। মাফ মজলুমের দেওয়ার জিনিস, আর কারও নয়; তাই পরিবারে শান্তির খাতিরে কোনো ভুক্তভোগীকে মাফ করতে চাপ দেবেন না, আর অন্যের পক্ষ থেকে মাফও করবেন না। আর রক্তের প্রতিশোধ সমাজের বিচারব্যবস্থার হাতে, কখনো ব্যক্তিগত হাতে নয়; এই অ্যাপে ৫:৩২ আয়াতের লেখাটা প্রাচীন ফিকহের কথা তুলে আগেই তা বলেছে। আয়াতের কাফফারার ওয়াদা তার জন্য, যে হক ছেড়ে দেয়; তার জন্য নয়, যে হক নিয়ে নেয়। এই সীমার ভেতরে আয়াত একটা সম্পর্কের সবচেয়ে খারাপ সপ্তাহটাকে বানিয়ে দেয় সেই জায়গা, যেখানে গুনাহ ঢাকা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Supplication in the Verse's Words",
          "bn": "আয়াতের ভাষায় একটি দোয়া"
        },
        "p": [
          {
            "en": "5:45 is not itself a du'a, and the commentators attach no specific Sunnah supplication to it, so what follows is composed from the verse's own vocabulary and is not a transmitted wording. O Allah, You wrote the soul for the soul and made wounds qisas, and above the measure You opened a door and called it charity. Make me one who takes nothing beyond his due, and one who gives up his due for Your sake, and make what I give up an expiation for me. And when I am the one who has done harm, give me the honesty to accept the measure.",
            "bn": "৫:৪৫ আয়াত নিজে দোয়া নয়, আর মুফাসসিররা এর সঙ্গে নির্দিষ্ট কোনো সুন্নাহ দোয়া জোড়েন না। তাই নিচেরটা আয়াতের নিজের শব্দে সাজানো, কোনো বর্ণিত দোয়া নয়। হে আল্লাহ, আপনি লিখেছেন জানের বদলে জান, জখমকে করেছেন কিসাস, আর মাপের ওপরে একটা দরজা খুলে তার নাম দিয়েছেন সদকা। আমাকে এমন বান্দা বানিয়ে দিন, যে নিজের পাওনার বেশি কিছু নেয় না, আর আপনার জন্য নিজের পাওনা ছেড়ে দেয়; যা আমি ছেড়ে দিই, তাকে আমার জন্য কাফফারা বানিয়ে দিন। আর যখন ক্ষতিটা আমিই করেছি, তখন মাপটা মেনে নেওয়ার সততা আমাকে দিন।"
          },
          {
            "en": "Say it before you answer a wrong, since the verse's door is open only for as long as the right is still in your hand. 42:40 supplies the promise to hold beside it: whoever pardons and makes reconciliation, his reward is with Allah. Between the verse's expiation and that verse's reward, the believer who lets a right go has two things written for him, and has lost nothing that was ever going to last.",
            "bn": "দোয়াটি বলুন কোনো অন্যায়ের জবাব দেওয়ার আগে, কারণ আয়াতের দরজা খোলা থাকে ততক্ষণই, যতক্ষণ হকটা আপনার হাতে আছে। পাশে রাখার ওয়াদা দেয় ৪২:৪০ আয়াত: যে মাফ করে আর মীমাংসা করে, তার প্রতিদান আল্লাহর জিম্মায়। এই আয়াতের কাফফারা আর ওই আয়াতের প্রতিদানের মাঝে, যে মুমিন একটা হক ছেড়ে দেয়, তার জন্য দুটো জিনিস লেখা হয়ে যায়; আর সে হারায় না এমন কিছুই, যা কোনোদিন টিকে থাকার ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions on the Measure",
          "bn": "মাপ নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Who has wronged me, and what is the exact measure of what they owe, and have I ever let anger add to that measure and then called the total justice? Is there a right I could give away this week that would cost me pride and, on the verse's own terms, buy me expiation? Equal for equal was written in the Torah and confirmed for us: when I am the one who has done the harm, do I honour that measure, or do I argue it down?",
            "bn": "কে আমার ওপর জুলুম করেছে, তার কাছে আমার পাওনা ঠিক কতটুকু, আর রাগ কি কখনো সেই মাপে বাড়তি যোগ করেছে যাকে আমি পরে ইনসাফ বলে চালিয়েছি? এমন কোনো হক কি আছে যা এই সপ্তাহে ছেড়ে দিলে আমার অহংকারে লাগবে, কিন্তু আয়াতের নিজের শর্তে আমাকে কাফফারা এনে দেবে? সমানের বদলে সমান তাওরাতে লেখা ছিল, আমাদের জন্যও বহাল: ক্ষতিটা যখন আমি করি, তখন কি আমি সেই মাপ মেনে নিই, নাকি দরদাম করে কমাই?"
          },
          {
            "en": "Expiation is offered to the one who pardons: what in my own record am I hoping to have covered, and what am I willing to release for it? When I judge between two people, in a family quarrel or at work, do I judge by what Allah revealed or by whom I like more, and would the one I like less agree? And Anas ibn an-Nadr (RA) could not bear his sister's tooth to be broken, yet the law stood and the pardon came freely: whose pardon am I trying to hurry, and whose measure am I trying to bend?",
            "bn": "কাফফারা দেওয়া হয় তাকে, যে মাফ করে: আমার আমলনামায় কী কী ঢাকা পড়ুক বলে আশা করি, আর তার জন্য কী ছাড়তে রাজি আছি? পারিবারিক ঝগড়ায় বা কর্মক্ষেত্রে দুজনের মধ্যে ফয়সালা করার সময় আমি কি আল্লাহর নাজিল করা বিধান দেখি, নাকি কাকে বেশি পছন্দ করি তা দেখি; আর যাকে কম পছন্দ করি, সে কি একমত হতো? আর আনাস ইবনে নাদর (রাঃ) বোনের দাঁত ভাঙা সইতে পারেননি, তবু বিধান বহাল থাকল আর মাফ এল স্বেচ্ছায়: আমি কার মাফকে তাড়াহুড়ো করাতে চাইছি, আর কার মাপ বাঁকাতে চাইছি?"
          }
        ]
      }
    ]
  },
  "5:48": {
    "sections": [
      {
        "h": {
          "en": "After the Torah and the Gospel",
          "bn": "তাওরাত ও ইনজিলের পরে"
        },
        "p": [
          {
            "en": "Wa-anzalna ilayka al-kitaba bi-l-haqq: and We sent down to you the Book with the truth. Ibn Kathir sets the verse in its run. Allah mentioned the Torah He sent down to Musa (AS) and praised it, then the Gospel, telling its people to follow what is in it, and then turned to the Qur'an. At-Tabari says the address is to the Prophet ﷺ, and reads bi-l-haqq as truthfully: there is no lie in it, and no doubt that it is from Allah.",
            "bn": "ওয়া আনযালনা ইলাইকাল কিতাবা বিল হাক্ক: আর আমি তোমার প্রতি কিতাব নাযিল করেছি সত্যসহ। ইবন কাসীর আয়াতটিকে তার ধারাবাহিকতার মধ্যে রেখে দেখান। আল্লাহ প্রথমে মূসা (আঃ)-এর উপর নাযিল করা তাওরাতের কথা বলেছেন, তার প্রশংসা করেছেন। তারপর ইনজিলের কথা বলেছেন, তার অনুসারীদের বলেছেন এর বিধান মানতে। এরপর শুরু করেছেন কুরআনের কথা। তাবারী বলেন, এখানে সম্বোধন নবী ﷺ-কে। বিল হাক্ক মানে সত্যতার সাথে: এতে কোনো মিথ্যা নেই, আর এটি যে আল্লাহর কাছ থেকে এসেছে তাতে কোনো সন্দেহ নেই।"
          },
          {
            "en": "As-Sa'di reads the phrase two ways: sent down in truth, and carrying the truth in its reports, commands and prohibitions. Then musaddiqan li-ma bayna yadayhi min al-kitab: confirming the scripture before it. Ibn Kathir explains from the side of the earlier books: they foretold the Qur'an's coming to Allah's servant and Messenger, and when it came as they said, they gained in truth for those who carried them with insight. As-Sa'di agrees: its very existence proved their report.",
            "bn": "সা'দী বাক্যাংশটি একসাথে দুইভাবে পড়েন: সত্যসহ নাযিল হয়েছে, আবার এর খবর, আদেশ ও নিষেধের ভেতরেও সত্যই রয়েছে। তারপর মুসাদ্দিকাল লিমা বাইনা ইয়াদাইহি মিনাল কিতাব: আগের কিতাবের সত্যায়নকারী। ইবন কাসীর সত্যায়নের ব্যাখ্যা দেন আগের কিতাবগুলোর দিক থেকে। সেসব কিতাব আগেই খবর দিয়েছিল যে আল্লাহ তাঁর বান্দা ও রাসূলের উপর কুরআন নাযিল করবেন। কথামতো যখন তা এলো, তখন অন্তর্দৃষ্টি নিয়ে যারা সে কিতাব বহন করত, তাদের কাছে সেগুলোর সত্যতা আরও বেড়ে গেল। সা'দীও একমত: এর অস্তিত্বই সেই খবরের প্রমাণ হয়ে দাঁড়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness, Trustee, Judge, Guard",
          "bn": "সাক্ষী, আমানতদার, বিচারক, পাহারাদার"
        },
        "p": [
          {
            "en": "Then the key word: wa-muhayminan 'alayh, and a muhaymin over it. At-Tabari gives its root sense as guarding and watching: of a man who watches over a thing, guards it and is present to it, the Arabs say he has haymana over it. The early readings, he notes, agree in substance and differ in wording. From Ibn Abbas (RA), through Ali ibn Abi Talha: a witness; as-Suddi says the same. Qatada joins two words: a trustee and a witness.",
            "bn": "এরপর মূল শব্দটি: ওয়া মুহাইমিনান আলাইহি, আর তার উপর মুহাইমিন। তাবারী এর মূল অর্থ বলেন হেফাজত ও নজরদারি। কেউ কোনো জিনিসের উপর নজর রাখলে, তা রক্ষা করলে ও তার পাশে হাজির থাকলে আরবরা বলে, সে তার উপর হাইমানা করেছে। তিনি জানান, পূর্বসূরিদের ব্যাখ্যা ভাবের দিক থেকে এক, শব্দে আলাদা। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: সাক্ষী। সুদ্দীও একই কথা বলেন। কাতাদা দুটি শব্দ একসাথে আনেন: আমানতদার ও সাক্ষী।"
          },
          {
            "en": "Through a narrator from the tribe of Tamim, Ibn Abbas (RA) is reported again and again with one word, mu'taman: entrusted over it. Sa'id ibn Jubayr says entrusted over the books before it, and al-Hasan, in al-Baghawi's list, says simply a trustee. Ibn Zayd takes it as confirmer: whatever Allah sent down of Torah, Gospel or Psalms, the Qur'an confirms it. And through al-Awfi, Ibn Abbas (RA) adds the sense of a judge: a trustee that rules on the books before it.",
            "bn": "তামীম গোত্রের এক বর্ণনাকারীর সূত্রে ইবন আব্বাস (রাঃ) থেকে বারবার একটিই শব্দ আসে: মু'তামান, অর্থাৎ যার উপর আমানত সোপর্দ। সাঈদ ইবন জুবাইর বলেন, আগের কিতাবগুলোর উপর আমানতদার। বাগাভীর তালিকায় হাসানের কথা আরও ছোট: আমানতদার। ইবন যায়দ এর অর্থ ধরেন সত্যায়নকারী: তাওরাত, ইনজিল বা যাবূর, আল্লাহ যা-ই নাযিল করেছেন, কুরআন তার সত্যতা স্বীকার করে। আর আওফীর সূত্রে ইবন আব্বাস (রাঃ) বিচারকের অর্থও যোগ করেন: এমন আমানতদার, যে আগের কিতাবগুলোর উপর রায় দেয়।"
          },
          {
            "en": "Al-Baghawi adds Ikrima: a guide; Sa'id ibn al-Musayyib and ad-Dahhak: a judge; al-Khalil: a watcher and a guard. Al-Qurtubi adds high above it, and records al-Mubarrad and az-Zajjaj deriving the word from mu'aymin, from amin, its hamza turned into a ha. Ibn Kathir sums up: these sayings are close in meaning, since the name muhaymin holds them all. The Qur'an is trustee, witness and judge over every book before it.",
            "bn": "বাগাভী আরও যোগ করেন। ইকরিমার মতে পথনির্দেশক। সাঈদ ইবনুল মুসাইয়িব ও যাহহাকের মতে বিচারক। খলীলের মতে পর্যবেক্ষক ও রক্ষক। কুরতুবী আরেকটি অর্থ দেন: তার উপরে, তার চেয়ে উঁচুতে। তিনি মুবাররাদ ও যাজ্জাজের কথাও আনেন যে শব্দটি মূলে ছিল মুআইমিন, আমীন থেকে, পরে হামযা বদলে হা হয়েছে। ইবন কাসীর সারকথা বলেন: এসব কথার অর্থ কাছাকাছি, কারণ মুহাইমিন নামের ভেতরে সবগুলোই আছে। কুরআন আগের প্রতিটি কিতাবের উপর আমানতদার, সাক্ষী ও বিচারক।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing What Came Before",
          "bn": "আগের কিতাব মাপার মানদণ্ড"
        },
        "p": [
          {
            "en": "What does a trustee do with its charge? Ibn Jurayj, quoted by at-Tabari and al-Baghawi, gives a working rule: when the People of the Book tell us something from their book, if it is in the Qur'an, believe it; if not, reject it. In Ibn Kathir's wording: what agrees with the Qur'an is true, and what differs from it is false. As-Sa'di: what the Qur'an testifies to is accepted, and what it rejects was altered, for had it been from Allah it would not contradict it.",
            "bn": "আমানতদার তার কাছে রাখা জিনিস নিয়ে কী করে? তাবারী ও বাগাভী ইবন জুরাইজের একটি কাজের নিয়ম উদ্ধৃত করেন। আহলে কিতাব তাদের কিতাব থেকে আমাদের কিছু জানালে, তা কুরআনে থাকলে সত্য বলে মেনে নাও, না থাকলে প্রত্যাখ্যান করো। ইবন কাসীর তাঁর কথাটা আনেন এভাবে: যা কুরআনের সাথে মেলে তা সত্য, যা এর বিপরীত তা বাতিল। সা'দীর কথায়, কুরআন যার পক্ষে সাক্ষ্য দেয় তা গ্রহণযোগ্য। যা সে ফিরিয়ে দেয়, তাতে বিকৃতি ঢুকেছে, কারণ তা আল্লাহর কাছ থেকে হলে কুরআনের বিরোধী হতো না।"
          },
          {
            "en": "The Muyassar lists the roles: confirming what is sound in the earlier books, exposing what was altered in them, and abrogating some of their laws. Ibn Kathir gives the reason for the rank: it is the last of the books and their seal, gathering their merits and adding more, and Allah took its preservation upon Himself (15:9). Ma'arif al-Qur'an calls it the custodian through which the true teachings of the Torah and the Gospel survive.",
            "bn": "মুয়াসসার ভূমিকাগুলো পাশাপাশি রাখে। আগের কিতাবে যা সঠিক, কুরআন তা সত্যায়ন করে। যা বিকৃত হয়েছে, তা স্পষ্ট করে দেয়। আর সেগুলোর কিছু বিধান রহিত করে। এ কিতাব কেন এই মর্যাদায়, ইবন কাসীর তার কারণ বলেন। এটি কিতাবগুলোর মধ্যে সর্বশেষ, সবগুলোর সমাপ্তি। আগের কিতাবের সব সৌন্দর্য এতে জমা হয়েছে, সাথে আরও বেশি কিছু। এর হেফাজতের দায়িত্বও আল্লাহ নিজে নিয়েছেন (১৫:৯)। মাআরিফুল কুরআন একে বলে রক্ষক, যার মাধ্যমে তাওরাত ও ইনজিলের আসল শিক্ষা আজও টিকে আছে।"
          },
          {
            "en": "One early reading takes the word elsewhere. Mujahid, through Ibn Abi Najih: Muhammad ﷺ is entrusted over the Qur'an. Al-Qurtubi records that Mujahid and Ibn Muhaysin read the word with a fatha on the mim. At-Tabari calls this far from Arab usage, indeed an error: muhaymin is joined by 'and' to musaddiq, so it describes the same Book; and bayna yadayhi means before it, not before you. Ibn Kathir is gentler: sound in meaning, but questionable as this verse's explanation and in its Arabic.",
            "bn": "পূর্বসূরিদের একটি ব্যাখ্যা শব্দটিকে অন্য দিকে নেয়। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন: মুহাম্মাদ ﷺ কুরআনের আমানতদার। কুরতুবী জানান, মুজাহিদ ও ইবন মুহাইসিন শব্দটি মীমে যবর দিয়ে পড়েছেন। তাবারী একে আরবদের ভাষারীতি থেকে দূরের, এমনকি ভুল বলেছেন। মুহাইমিন শব্দটি 'ওয়া' দিয়ে মুসাদ্দিকের সাথে জুড়েছে, তাই দুটোই একই কিতাবের গুণ। আবার বাইনা ইয়াদাইহি মানে তার সামনে, তোমার সামনে নয়। ইবন কাসীর নরম সুরে বলেন: অর্থের দিক থেকে কথাটি ঠিক, তবে এ আয়াতের ব্যাখ্যা হিসেবে আর আরবি ব্যাকরণের দিক থেকে প্রশ্নসাপেক্ষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Judge, or Turn Away?",
          "bn": "বিচার করবেন, নাকি এড়িয়ে যাবেন"
        },
        "p": [
          {
            "en": "Fa-hkum baynahum bi-ma anzala Allah: so judge between them by what Allah sent down. Earlier, 5:42 said of those who came for a verdict: judge between them or turn away from them. Does this verse close that choice? Al-Qurtubi sets out three views without choosing: that it abrogates the choice; that it is no obligation, meaning judge between them if you wish; and that it means judging between all people, which was obligatory upon him.",
            "bn": "ফাহকুম বাইনাহুম বিমা আনযালাল্লাহ: সুতরাং আল্লাহ যা নাযিল করেছেন সে অনুযায়ী তাদের মধ্যে ফায়সালা করো। এর আগে ৫:৪২ আয়াতে যারা রায় চাইতে আসত তাদের সম্পর্কে বলা হয়েছিল: তাদের মধ্যে ফায়সালা করো, অথবা তাদের এড়িয়ে যাও। এ আয়াত কি সেই সুযোগ বন্ধ করে দিল? কুরতুবী তিনটি মত তুলে ধরেন, নিজে কোনোটি বেছে নেন না। একটি মত, এ আয়াত ওই সুযোগকে রহিত করেছে। আরেকটি মত, এখানে বাধ্যবাধকতা নেই, অর্থ হলো চাইলে ফায়সালা করো। তৃতীয় মত, এখানে উদ্দেশ্য সব মানুষের মধ্যে ফায়সালা, যা তাঁর উপর আবশ্যক ছিল।"
          },
          {
            "en": "Al-Qurtubi's reason for the second: Muslims need not judge between them unless they live under a covenant of protection, and for those who do, he notes hesitation. For the first, Ibn Kathir relays from Ibn Abi Hatim's collection, without grading it, a report from Ibn Abbas (RA): the Prophet ﷺ had the choice to judge or to send them back to their own rulings, until and judge between them by what Allah sent down (5:49) came, and he was commanded to judge by what is in our Book.",
            "bn": "দ্বিতীয় মতের কারণও কুরতুবী বলেন: তারা মুসলিমদের নিরাপত্তা-চুক্তির অধীনে না থাকলে তাদের মধ্যে ফায়সালা করা আমাদের উপর আবশ্যক নয়। আর যারা চুক্তির অধীনে, তাদের বেলায় দ্বিধার কথা তিনি উল্লেখ করেন। প্রথম মতের পক্ষে ইবন কাসীর ইবন আবী হাতিমের সংকলন থেকে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, তবে এর মান নিয়ে কিছু বলেন না। বর্ণনাটি এই: নবী ﷺ-এর এখতিয়ার ছিল, চাইলে ফায়সালা করতেন, চাইলে তাদের নিজেদের বিধানের কাছে ফেরত পাঠাতেন। তারপর নাযিল হলো, আল্লাহ যা নাযিল করেছেন সে অনুযায়ী তাদের মধ্যে ফায়সালা করো (৫:৪৯)। তখন তাঁকে হুকুম দেওয়া হলো আমাদের কিতাবে যা আছে সে অনুযায়ী ফায়সালা করতে।"
          },
          {
            "en": "So the two sides stand as the sources give them: abrogation, in the report from Ibn Abbas (RA) and al-Qurtubi's first view; a choice that remains, in his second. On what the ruling covers, at-Tabari is concrete: prescribed penalties, wounds, retaliation and lives, the matters of 5:45. Ibn Abbas (RA), in at-Tabari's narration, says: by the hudud of Allah. Ibn Kathir widens it to all people, Arab and non-Arab, unlettered and scriptured.",
            "bn": "সূত্রগুলো যেভাবে দিয়েছে, দুই পক্ষ সেভাবেই থাকল। একদিকে রহিত হওয়ার মত: ইবন আব্বাস (রাঃ)-এর বর্ণনায় আর কুরতুবীর প্রথম মতে। অন্যদিকে এখতিয়ার বহাল থাকার মত: কুরতুবীর দ্বিতীয় মতে। ফায়সালা কোন কোন বিষয়ে, তাবারী তা নির্দিষ্ট করে বলেন: হদ, জখম, কিসাস আর প্রাণের বদলে প্রাণ, অর্থাৎ ৫:৪৫ আয়াতের বিষয়গুলো। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: আল্লাহর হুদূদ অনুযায়ী। ইবন কাসীর পরিসর আরও বাড়িয়ে দেন: আরব-অনারব, নিরক্ষর আর কিতাবধারী, সব মানুষের মধ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Bent by Their Wishes",
          "bn": "তাদের খেয়ালে বাঁকা নয়"
        },
        "p": [
          {
            "en": "Wa-la tattabi' ahwa'ahum 'amma ja'aka min al-haqq: and do not follow their wishes away from the truth that has come to you. Al-Qurtubi: do not act on their wishes and leave the rulings the Qur'an makes clear. As-Sa'di frames it as a bad trade: their corrupt wishes taken in place of the truth, the lower for the better. Ibn Kathir defines the wishes as opinions they agreed among themselves, for whose sake they left what Allah sent down.",
            "bn": "ওয়া লা তাত্তাবি' আহওয়াআহুম আম্মা জাআকা মিনাল হাক্ক: তোমার কাছে যে সত্য এসেছে তা ছেড়ে তাদের খেয়ালখুশির অনুসরণ করো না। কুরতুবী এর অর্থ বলেন: তাদের খেয়াল অনুযায়ী কাজ করো না, আর কুরআন যে বিধান স্পষ্ট করেছে তা ছেড়ে দিয়ো না। সা'দী একে দেখান লোকসানের বিনিময় হিসেবে: সত্যের জায়গায় তাদের বিকৃত খেয়াল বসানো মানে উত্তম দিয়ে নিকৃষ্ট কেনা। ইবন কাসীর বলেন, এ খেয়াল হলো তাদের নিজেদের মধ্যে ঠিক করা মতামত, যার খাতিরে তারা আল্লাহর নাযিল করা বিধান ছেড়ে দিয়েছিল।"
          },
          {
            "en": "At-Tabari names the wishes, pointing to those of 5:41 who said: if you are given flogging for the married adulterer instead of stoning, take it; if not, beware. Ibn Kathir, on the next verse, relays through Ibn Ishaq a report of rabbis offering to believe if he ruled for them; Ma'arif al-Qur'an tells it without a chain. It is not graded, so nothing here rests on it. The verse describes particular people in Madinah seeking a convenient verdict, and licenses nothing against any person or community today.",
            "bn": "তাবারী খেয়ালগুলো চিনিয়ে দেন। তিনি ৫:৪১ আয়াতের সেই লোকদের দিকে ইঙ্গিত করেন, যারা বলত: বিবাহিত ব্যভিচারীর জন্য রজমের বদলে বেত্রাঘাতের রায় পেলে তা নিয়ো, না পেলে সাবধান থেকো। পরের আয়াতের আলোচনায় ইবন কাসীর ইবন ইসহাকের সূত্রে একটি বর্ণনা আনেন। তাতে আছে কয়েকজন ইহুদি আলিমের কথা, যারা বলেছিল, রায় তাদের পক্ষে গেলে ঈমান আনবে। মাআরিফুল কুরআন ঘটনাটি সনদ ছাড়া বলে। বর্ণনাটির কোনো মান উল্লেখ করা হয়নি, তাই এখানে এর উপর কিছু দাঁড় করানো হয়নি। আয়াতটি মদীনার নির্দিষ্ট কিছু মানুষের কথা বলে, যারা সুবিধামতো রায় খুঁজছিল। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Watering Place and a Road",
          "bn": "পানির ঘাট আর খোলা রাস্তা"
        },
        "p": [
          {
            "en": "Li-kullin ja'alna minkum shir'atan wa-minhaja: for each of you We made a law and a way. At-Tabari explains both. Shir'a is shari'a: anything one enters upon, which is why the place where people go down to the water is called a shari'a. Minhaj is a clear, plain road. So: for each people We made a road to the truth that they head for, and a clear path they act on. Ibn Abbas (RA), through several chains, glosses the pair as practice and path.",
            "bn": "লিকুল্লিন জাআলনা মিনকুম শির'আতাও ওয়া মিনহাজা: তোমাদের প্রত্যেকের জন্য আমি একটি শরীয়ত ও একটি পথ নির্ধারণ করেছি। তাবারী দুটি শব্দই খুলে বলেন। শির'আ আর শরীয়ত একই জিনিস: মানুষ যাতে প্রবেশ করে, সেটাই শরীয়ত। এ কারণেই যে ঘাট দিয়ে লোকে পানিতে নামে, তাকেও শরীয়ত বলা হয়। মিনহাজ পরিষ্কার, সমতল রাস্তা। তাই অর্থ দাঁড়ায়: তোমাদের প্রত্যেক জাতির জন্য সত্যে পৌঁছানোর একটি রাস্তা বানিয়েছি, যার দিকে তারা এগোবে, আর একটি স্পষ্ট পথ, যার উপর তারা আমল করবে। একাধিক সূত্রে ইবন আব্বাস (রাঃ) জোড়াটির অর্থ বলেন সুন্নাহ ও পথ।"
          },
          {
            "en": "Who is addressed? Qatada, in at-Tabari, says the nations: the Torah has a law, the Gospel a law, the Qur'an a law, in which Allah permits and forbids as He wills, to know who obeys Him; but the one religion He accepts is tawhid and sincerity, which all the messengers brought. Mujahid says it is this Ummah, for whom the Qur'an is law and way. At-Tabari and Ibn Kathir prefer the first: had Allah willed He would have made you one community, and this Ummah already is one.",
            "bn": "কাকে সম্বোধন করা হচ্ছে? তাবারীর বর্ণনায় কাতাদা বলেন, বিভিন্ন জাতিকে। তাওরাতের এক শরীয়ত, ইনজিলের এক শরীয়ত, কুরআনের এক শরীয়ত। এগুলোতে আল্লাহ যা চান হালাল করেন, যা চান হারাম করেন, যাতে জানা যায় কে তাঁর আনুগত্য করে। তবে যে একমাত্র দ্বীন তিনি কবুল করেন, তা তাওহীদ আর ইখলাস, যা নিয়ে সব রাসূল এসেছেন। মুজাহিদ বলেন, সম্বোধন এই উম্মতকে, যাদের শরীয়ত ও পথ কুরআন। তাবারী ও ইবন কাসীর দুজনেই প্রথম মত পছন্দ করেন। আয়াতে আছে, আল্লাহ চাইলে তোমাদের এক উম্মত বানাতেন। অথচ এই উম্মত তো আগে থেকেই এক।"
          },
          {
            "en": "Ibn Kathir supports this with a hadith in Sahih al-Bukhari (3443), from Abu Hurayra (RA): the Messenger of Allah ﷺ said, 'I am the closest of people to Isa ibn Maryam in this world and the Hereafter. The prophets are brothers of one father: their mothers are different, and their religion is one.' The one religion, Ibn Kathir says, is tawhid. As-Sa'di adds that the differing laws change with times and conditions, each just in its time, while the great principles stay the same in every law.",
            "bn": "এর পক্ষে ইবন কাসীর সহীহ বুখারীর (৩৪৪৩) একটি হাদীস আনেন। আবু হুরাইরা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: 'দুনিয়া ও আখিরাতে মারইয়ামের পুত্র ঈসার সবচেয়ে কাছের মানুষ আমি। নবীরা এক পিতার সন্তান ভাইয়ের মতো: তাঁদের মা ভিন্ন ভিন্ন, আর তাঁদের দ্বীন এক।' ইবন কাসীর বলেন, এই এক দ্বীন হলো তাওহীদ। সা'দী যোগ করেন, শরীয়তের ভিন্ন ভিন্ন বিধান সময় ও অবস্থা বদলের সাথে বদলায়। প্রতিটিই তার নিজের সময়ে ন্যায়ের উপর ছিল। আর বড় বড় মূলনীতি সব শরীয়তে একই থাকে।"
          },
          {
            "en": "Does an earlier law still bind where the Qur'an is silent? Al-Qurtubi says this phrase shows there is no attachment to the laws of earlier peoples. Ma'arif al-Qur'an reports that most scholars hold an earlier law the Qur'an has not abrogated to remain valid, citing the retaliation of 5:45 applied in Islam. Ibn Kathir, after at-Tabari, has the Prophet ﷺ judge by this Book and by whatever of the earlier prophets' rulings Allah kept for him and did not abrogate.",
            "bn": "কুরআন যেখানে নীরব, সেখানে আগের শরীয়তের বিধান কি এখনও বাধ্যতামূলক? কুরতুবী বলেন, এ বাক্যাংশ দেখায় যে আগের জাতিগুলোর শরীয়তের সাথে আমাদের কোনো বাঁধন নেই। মাআরিফুল কুরআন জানায়, অধিকাংশ আলিমের মতে আগের শরীয়তের যে বিধান কুরআন রহিত করেনি, তা বহাল থাকে। উদাহরণ হিসেবে সে ৫:৪৫ আয়াতের কিসাসের কথা বলে, যা ইসলামেও কার্যকর হয়েছে। ইবন কাসীর তাবারীর ব্যাখ্যা অনুসরণ করে বলেন, নবী ﷺ ফায়সালা করবেন এই কিতাব দিয়ে, আর আগের নবীদের যে বিধান আল্লাহ তাঁর জন্য বহাল রেখেছেন ও রহিত করেননি, তা দিয়েও।"
          }
        ]
      },
      {
        "h": {
          "en": "Tested in What He Gave",
          "bn": "যা দিয়েছেন তাতেই পরীক্ষা"
        },
        "p": [
          {
            "en": "Wa-law sha'a Allahu la-ja'alakum ummatan wahida: had Allah willed, He would have made you a single community. At-Tabari: had your Lord willed, He would have made your laws alike; but He made them differ to test you, so that the obedient among you are known from the disobedient. Al-Baghawi takes what He has given you as the books He gave and the laws He made clear. Ibn Kathir says the recompense covers both what people did and what they resolved to do.",
            "bn": "ওয়া লাও শাআল্লাহু লাজাআলাকুম উম্মাতাও ওয়াহিদাহ: আল্লাহ চাইলে তোমাদের একই উম্মত বানাতেন। তাবারীর ব্যাখ্যা: তোমাদের রব চাইলে সবার শরীয়ত অভিন্ন করে দিতেন। কিন্তু তিনি শরীয়তগুলোকে আলাদা করেছেন তোমাদের পরীক্ষা করার জন্য, যাতে তোমাদের মধ্যে কে অনুগত আর কে নাফরমান তা আলাদা হয়ে যায়। বাগাভী বলেন, তিনি তোমাদের যা দিয়েছেন, মানে যে কিতাব দিয়েছেন আর যে বিধান স্পষ্ট করেছেন। ইবন কাসীর বলেন, পরীক্ষার পর পুরস্কার বা শাস্তি আসে মানুষের করা কাজের উপরও, আর যা করার সংকল্প সে করেছিল তার উপরও।"
          },
          {
            "en": "Fa-stabiqu al-khayrat: so race to good deeds. As-Sa'di says the differing sets nations competing, and no one becomes a forerunner except by two things: hastening to a good deed when its moment comes, and completing it as commanded. He takes the verse as evidence for praying early in its time and not stopping at the bare minimum. Al-Qurtubi also reads it for doing duties early; he records that Abu Hanifa held delaying the prayer better, and that al-Kiya took the verse's generality against that.",
            "bn": "ফাসতাবিকুল খাইরাত: সুতরাং নেক কাজে প্রতিযোগিতা করো। সা'দী বলেন, শরীয়তের ভিন্নতা জাতিগুলোর মধ্যে প্রতিযোগিতা তৈরি করে। আর দুটি জিনিস ছাড়া কেউ অগ্রগামী হয় না। নেক কাজের সময় এলে দেরি না করে ঝাঁপিয়ে পড়া, আর হুকুম অনুযায়ী তা পুরোপুরি আদায় করার চেষ্টা। তিনি আয়াতটিকে প্রমাণ হিসেবে নেন যে নামাজ ওয়াক্তের শুরুতে পড়া উচিত, আর ন্যূনতম দায় সেরেই থেমে যাওয়া উচিত নয়। কুরতুবীও আয়াত থেকে ফরজ কাজ আগে আগে করার কথা নেন। তিনি জানান, আবু হানিফা নামাজ দেরিতে পড়াকে উত্তম মনে করতেন, আর কিয়া আয়াতের ব্যাপকতাকে এর বিপক্ষে দলিল হিসেবে নিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a lesson about worship: it lies in obeying the command, not in a form for its own sake. Prayer at the forbidden times earns no reward, fasting on the two Eids is a sin, and standing at Arafat is worship only on the ninth of Dhul-Hijja. Laws differ, it says, so that no habit becomes the goal and people stay ready for whatever the command asks. Ad-Dahhak takes the race as addressed to this Ummah; Ibn Kathir finds the wider address more apparent.",
            "bn": "শরীয়তের এই ভিন্নতা থেকে মাআরিফুল কুরআন ইবাদত সম্পর্কে শিক্ষা টানে: ইবাদত হলো হুকুম মানা, কোনো আমলের বাহ্যিক রূপ নিজেই লক্ষ্য নয়। নিষিদ্ধ সময়ে নামাজ পড়লে সওয়াব নেই, দুই ঈদের দিনে রোজা রাখা গুনাহ। আরাফায় অবস্থান ইবাদত কেবল জিলহজের নবম তারিখে। মাআরিফুল কুরআনের মতে আল্লাহ ভিন্ন ভিন্ন শরীয়ত পাঠিয়েছেন, যাতে মানুষ অভ্যাসে পরিণত হওয়া কোনো একটি রূপকে লক্ষ্য বানিয়ে না ফেলে। হুকুম এলে যা করছিল তা ছাড়তে, আর যা করতে বলা হয় তা ধরতে যেন সে প্রস্তুত থাকে। যাহহাকের মতে এ প্রতিযোগিতার ডাক এই উম্মতের প্রতি। ইবন কাসীরের কাছে সব জাতির প্রতি সম্বোধনের অর্থটিই বেশি স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Differences Are Settled",
          "bn": "মতভেদের মীমাংসা যেখানে"
        },
        "p": [
          {
            "en": "Ila Allahi marji'ukum jami'an fa-yunabbi'ukum: to Allah is your return all together, and He will inform you. At-Tabari asks: has He not already told us in this world what we differ over? In this world, he answers, He made it clear through messengers and proofs, and some believed while others denied; at the return He informs them through recompense, so that no one can doubt who was right. Al-Qurtubi says the doubts then vanish.",
            "bn": "ইলাল্লাহি মারজিউকুম জামীআন ফাইউনাব্বিউকুম: তোমাদের সবার প্রত্যাবর্তন আল্লাহর দিকেই, তখন তিনি তোমাদের জানিয়ে দেবেন। তাবারী নিজেই একটি আপত্তি তোলেন: আমরা কী নিয়ে মতভেদ করি, তা কি তিনি দুনিয়াতেই জানিয়ে দেননি? তাঁর জবাব, দুনিয়ায় তিনি রাসূল আর প্রমাণ দিয়ে তা স্পষ্ট করেছেন। কেউ মেনেছে, কেউ অস্বীকার করেছে। ফিরে যাওয়ার দিন তিনি জানাবেন প্রতিদান দিয়ে, তখন কে সঠিক ছিল তা নিয়ে কারও সন্দেহ থাকবে না। কুরতুবী বলেন, তখন সব সন্দেহ দূর হয়ে যাবে।"
          },
          {
            "en": "What does the verse ask of a reader now? Not to settle every difference between the communities today; it places that settlement with Allah. It asks me to test what I hear against the Book that confirms and guards what came before, to judge by what Allah sent down where judging falls to me, and to notice when I pick an opinion because it suits my wishes. Then it turns the energy of difference into a race toward good deeds, begun early and done whole.",
            "bn": "তাহলে আজকের পাঠকের কাছে আয়াতটি কী চায়? জাতিগুলোর মধ্যকার সব মতভেদ আজই মিটিয়ে ফেলতে বলে না। সেই মীমাংসা আয়াত নিজেই আল্লাহর হাতে রেখেছে। আমার কাছে চায়, যেন যা শুনি তা সেই কিতাব দিয়ে মেপে নিই, যা আগের কিতাবের সত্যায়ন করে ও সেগুলো পাহারা দেয়। যেখানে ফায়সালার দায় আমার, সেখানে আল্লাহর নাযিল করা বিধান দিয়ে ফায়সালা করি। আর খেয়াল রাখি, কখন কোনো মত বেছে নিচ্ছি শুধু আমার ইচ্ছের সাথে মেলে বলে। তারপর মতভেদের সব শক্তিকে আয়াতটি ঘুরিয়ে দেয় নেক কাজের দৌড়ে, যা শুরু হয় সময়মতো আর শেষ হয় পুরোপুরি।"
          }
        ]
      }
    ]
  },
  "5:51": {
    "sections": [
      {
        "h": {
          "en": "From Judging to Allegiance",
          "bn": "বিচারের পর আনুগত্যের প্রশ্ন"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu, la tattakhidhu al-yahuda wa-n-nasara awliya': O you who believe, do not take the Jews and the Christians as awliya'. The verse comes straight after a long passage, 5:42 to 5:50, about judging by what Allah revealed, and it opens a shorter one that runs to 5:56. That passage closes on its own answer: your wali is none but Allah, His Messenger and those who believe (5:55). The question running through it is loyalty: the side a person stands on.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, লা তাত্তাখিযুল ইয়াহূদা ওয়ান নাসারা আওলিয়া: হে ঈমানদারগণ, ইয়াহূদি ও নাসারাদেরকে আওলিয়া হিসেবে গ্রহণ করো না। আল্লাহর নাযিল করা বিধান অনুযায়ী বিচার নিয়ে ৫:৪২ থেকে ৫:৫০ পর্যন্ত লম্বা আলোচনা। ঠিক তার পরেই এ আয়াত, আর এখান থেকে শুরু হয় ছোট একটি অংশ, যা চলে ৫:৫৬ পর্যন্ত। অংশটি শেষ হয় নিজের জবাব দিয়েই: তোমাদের ওয়ালী কেবল আল্লাহ, তাঁর রাসূল আর মু'মিনগণ (৫:৫৫)। পুরো অংশের প্রশ্ন একটাই, আনুগত্য। মানুষ কার পক্ষে দাঁড়ায়।"
          },
          {
            "en": "The verse has four clauses. A command: do not take them as awliya'. A description: they are awliya' of one another. A consequence: whoever among you takes them so is one of them. And a close: Allah does not guide the wrongdoing people. This verse, more than most, gets quoted without its setting. So this article goes slowly, gives each reading to the mufassir who holds it, and says plainly where the verse stops.",
            "bn": "আয়াতে চারটি অংশ। প্রথমে নির্দেশ: তাদের আওলিয়া বানিয়ো না। তারপর বিবরণ: তারা একে অপরের আওলিয়া। তারপর পরিণতি: তোমাদের মধ্যে যে তাদের সেভাবে গ্রহণ করে, সে তাদেরই একজন। শেষে সমাপ্তি: আল্লাহ যালিম সম্প্রদায়কে হেদায়েত দেন না। অন্য অনেক আয়াতের চেয়ে এটিকেই বেশি উদ্ধৃত করা হয় প্রসঙ্গ ছাড়া। তাই এ লেখা ধীরে এগোবে। প্রতিটি ব্যাখ্যা যে মুফাসসিরের, তাঁর নামেই বলবে। আর আয়াত কোথায় থামে, তা সোজাসুজি জানিয়ে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Allies Against the Believers",
          "bn": "মু'মিনদের বিপক্ষে মিত্র"
        },
        "p": [
          {
            "en": "What does awliya' mean here? The Muyassar answers in one phrase: do not take them as hulafa' wa-ansar 'ala ahl al-iman, confederates and helpers against the people of faith. At-Tabari, giving his own preferred reading, uses almost the same words: Allah forbade all the believers to take them as ansar and hulafa' against the people of faith in Allah and His Messenger. In both, the words against the believers sit inside the definition itself. They are not a later qualification.",
            "bn": "এখানে আওলিয়া মানে কী? মুয়াসসার এক বাক্যে জবাব দেয়: তাদেরকে ঈমানদারদের বিরুদ্ধে হালীফ ও সাহায্যকারী হিসেবে গ্রহণ করো না। তাবারী নিজের পছন্দের ব্যাখ্যা দিতে গিয়ে প্রায় একই শব্দ ব্যবহার করেন। তাঁর ভাষায়, আল্লাহ সব মু'মিনকে নিষেধ করেছেন, আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনা মানুষের বিরুদ্ধে তাদেরকে সাহায্যকারী ও মিত্র বানাতে। দুজনের কথাতেই 'মু'মিনদের বিরুদ্ধে' কথাটা সংজ্ঞার ভেতরেই আছে। পরে জুড়ে দেওয়া শর্ত নয়।"
          },
          {
            "en": "The others read it the same way. Al-Qurtubi glosses wa man yatawallahum as whoever backs them against the Muslims (ya'duduhum 'ala al-muslimin). Al-Baghawi reads they are allies of one another as in aid and support, their hand being one against the Muslims. As-Sa'di says they support one another and are one hand against everyone else. At-Tabari says the Jews are helpers of one another against the believers, and the Christians likewise against whoever differs from their religion. The picture in every one of them is sides drawn up in a conflict.",
            "bn": "অন্যরাও একইভাবে পড়েন। কুরতুবী ওয়া মাইঁ ইয়াতাওয়াল্লাহুম-এর ব্যাখ্যা দেন: যে মুসলমানদের বিরুদ্ধে তাদের পিঠ শক্ত করে। বাগাভীর মতে 'তারা একে অপরের আওলিয়া' মানে সাহায্য ও সহযোগিতায়, মুসলমানদের বিরুদ্ধে তাদের হাত এক। সা'দী বলেন, তারা পরস্পরকে সাহায্য করে আর বাকি সবার বিরুদ্ধে এক হাত হয়ে থাকে। তাবারী বলেন, ইয়াহূদিরা মু'মিনদের বিরুদ্ধে একে অপরের সাহায্যকারী, আর নাসারারাও তেমনি, যারা তাদের ধর্মের বিরোধী তাদের বিরুদ্ধে। সবার কথাতেই ছবিটা এক: সংঘাতের সময় দুই পক্ষ মুখোমুখি দাঁড়িয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line in a different place. It calls the forbidden thing muwalat, deep friendship, and defines it as \"fast friendship and indiscriminating intimacy which may garble the distinctive hallmarks of Islam.\" It is just as explicit about what lies outside it: \"Muslims can deal with non-Muslims in the spirit of tolerance, sympathy, goodwill, equity, justice, favour and kindness.\" So its concern is a closeness that blurs a Muslim's identity, where the Arabic commentators speak of taking sides. Both leave everyday decency outside the prohibition.",
            "bn": "মাআরিফুল কুরআন সীমারেখা টানে একটু অন্য জায়গায়। নিষিদ্ধ জিনিসটিকে সে বলে মুওয়ালাত, গভীর বন্ধুত্ব। তার সংজ্ঞায় এ এমন ঘনিষ্ঠতা ও বাছবিচারহীন অন্তরঙ্গতা, যা ইসলামের স্বতন্ত্র চিহ্নগুলোকে ঝাপসা করে দিতে পারে। কী এর বাইরে, তাও সে স্পষ্ট বলে: অমুসলিমদের সঙ্গে মুসলমানরা সহনশীলতা, সহমর্মিতা, শুভকামনা, ন্যায্যতা, ন্যায়বিচার, অনুগ্রহ ও দয়ার মনোভাব নিয়ে লেনদেন করতে পারে। আরবি তাফসীরকারেরা কথা বলেন পক্ষ নেওয়া নিয়ে। মাআরিফের চিন্তা এমন ঘনিষ্ঠতা নিয়ে, যা মুসলমানের পরিচয় অস্পষ্ট করে। তবে দুই পক্ষই দৈনন্দিন সদাচারকে নিষেধের বাইরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Reports, None Proven",
          "bn": "তিন বর্ণনা, কোনোটিই প্রমাণিত নয়"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the interpreters differed over whom the verse meant, even though all the believers are commanded by it. One group named 'Ubadah ibn as-Samit and 'Abdullah ibn Ubayy ibn Salul. In the report he carries from 'Atiyyah ibn Sa'd, 'Ubadah came to the Prophet ﷺ, said he had many mawali among the Jews, and disowned their wilayah before Allah and His Messenger. 'Abdullah ibn Ubayy said: I am a man who fears turns of fortune; I will not disown my mawali. Al-Baghawi and al-Qurtubi give the same account.",
            "bn": "তাবারী শুরুতেই বলেন, আয়াতটি কাদের উদ্দেশে, তা নিয়ে ব্যাখ্যাকারদের মতভেদ আছে, যদিও এর নির্দেশ সব মু'মিনের জন্য। একদল বলেছেন উবাদা ইবনুস সামিত (রাঃ) ও আবদুল্লাহ ইবন উবাই ইবন সালূলের কথা। আতিয়্যা ইবন সা'দ থেকে তাবারী যে বর্ণনা আনেন, তাতে উবাদা (রাঃ) নবী ﷺ-এর কাছে এসে বললেন, ইয়াহূদিদের মধ্যে তাঁর অনেক মিত্র আছে, আর আল্লাহ ও তাঁর রাসূলের সামনে তিনি তাদের মৈত্রী থেকে সম্পর্ক ছিন্ন করছেন। আবদুল্লাহ ইবন উবাই বলল, আমি এমন লোক যে ভাগ্যের পালাবদলকে ভয় করে। আমার মিত্রদের আমি ছাড়ব না। বাগাভী ও কুরতুবীও একই ঘটনা বর্ণনা করেন।"
          },
          {
            "en": "A second account comes from as-Suddi: after Uhud, when the blow weighed on some people and they feared the disbelievers would gain the upper hand, one man said he would go to a certain Jew and take a guarantee of safety from him, and another that he would go to a Christian in Syria. At-Tabari carries this, and so does al-Baghawi. A third, from 'Ikrimah, carried by both, names Abu Lubabah ibn 'Abd al-Mundhir, sent to Banu Qurayzah, who pointed to his throat when they asked what awaited them.",
            "bn": "দ্বিতীয় বর্ণনাটি সুদ্দীর। উহুদের পর আঘাতটা কিছু মানুষের উপর ভারী হয়ে বসেছিল, তারা ভয় পাচ্ছিল কাফিররা প্রবল হয়ে উঠবে। তখন একজন বলল, সে অমুক ইয়াহূদির কাছে গিয়ে তার কাছ থেকে নিরাপত্তার আশ্বাস নেবে। আরেকজন বলল, সে শামের এক খ্রিস্টানের কাছে যাবে। তাবারী এটি এনেছেন, বাগাভীও এনেছেন। তৃতীয় বর্ণনাটি ইকরিমার, এটিও দুজনেই এনেছেন। তাতে নাম আছে আবু লুবাবা ইবন আবদুল মুনযির (রাঃ)-এর। তাঁকে বনু কুরাইযার কাছে পাঠানো হয়েছিল। তাদের পরিণতি কী হবে জানতে চাইলে তিনি নিজের গলার দিকে ইশারা করেছিলেন।"
          },
          {
            "en": "Then at-Tabari gives his verdict: none of the three is established by a report that could stand as proof, so the verse's wording is to be taken as general in all it covers. He adds that it was certainly revealed about a munafiq who allied himself with Jews or Christians out of fear for himself, because 5:52 says as much; he puts no name to that conclusion. Al-Qurtubi, after the 'Ubadah account, says the man who took them as allies was Ibn Ubayy. No commentary fetched for this verse attaches a sound hadith to it.",
            "bn": "তারপর তাবারী রায় দেন: এই তিনটির কোনোটিই এমন বর্ণনা দিয়ে প্রমাণিত নয়, যা দলিল হিসেবে দাঁড়াতে পারে। তাই আয়াতের ভাষা যা কিছু বোঝায়, সবকিছুতেই তাকে ব্যাপক হিসেবে নিতে হবে। তিনি আরও বলেন, আয়াতটি নিঃসন্দেহে এমন এক মুনাফিককে নিয়ে নাযিল হয়েছে, যে নিজের ভয়ে ইয়াহূদি বা নাসারাদের সঙ্গে মৈত্রী করত, কারণ ৫:৫২ সেটাই বলে। এই সিদ্ধান্তে তিনি কারও নাম বসাননি। কুরতুবী উবাদার ঘটনার পর বলেন, যে তাদেরকে মিত্র বানিয়েছিল সে ইবন উবাই। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে এর সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Among Them",
          "bn": "তাদের দলে গণ্য হওয়া"
        },
        "p": [
          {
            "en": "Wa man yatawallahum minkum fa-innahu minhum. At-Tabari reads it this way: whoever takes them as allies and helps them against the believers is of the people of their religion, because no one takes another as an ally unless he is pleased with him and with his way, and having approved it, he has turned hostile to what opposes it. Earlier he puts it as being one of them in partisanship against Allah, His Messenger and the believers.",
            "bn": "ওয়া মাইঁ ইয়াতাওয়াল্লাহুম মিনকুম ফা-ইন্নাহু মিনহুম। তাবারী এভাবে পড়েন: যে তাদেরকে মিত্র বানায় এবং মু'মিনদের বিরুদ্ধে তাদের সাহায্য করে, সে তাদের ধর্মের লোক। কারণ কেউ কাউকে মিত্র বানায় না, যতক্ষণ না তার প্রতি আর তার পথের প্রতি সে সন্তুষ্ট থাকে। আর যা সে পছন্দ করেছে, তার বিপরীতের সঙ্গে সে শত্রুতায় জড়িয়ে পড়ে। আগে তিনি কথাটা বলেছেন এভাবে: আল্লাহ, তাঁর রাসূল ও মু'মিনদের বিরুদ্ধে দল পাকানোয় সে তাদেরই একজন।"
          },
          {
            "en": "Al-Qurtubi: his ruling is like theirs (hukmuhu ka-hukmihim), and he has become one of them, meaning one of their companions, because he opposed Allah and His Messenger as they did. He also reports a view that the address O you who believe here meant hypocrites who believed only outwardly and passed the Muslims' secrets on. As-Sa'di grades the matter: complete allegiance requires moving over to their religion, while a little allegiance invites more, step by step, until the servant becomes one of them.",
            "bn": "কুরতুবীর মতে, তার বিধান তাদের বিধানের মতো, আর সে তাদেরই একজন, মানে তাদের সঙ্গীদের একজন, কারণ তারা যেমন আল্লাহ ও তাঁর রাসূলের বিরোধিতা করেছে, সেও তেমনি করেছে। তিনি এমন একটি মতও উল্লেখ করেন যে, এখানে 'হে ঈমানদারগণ' সম্বোধন সেই মুনাফিকদের উদ্দেশে, যারা শুধু বাইরে ঈমান দেখাত আর মুসলমানদের গোপন কথা অন্যদের কাছে পৌঁছে দিত। সা'দী বিষয়টিকে ধাপে ধাপে দেখেন। পূর্ণ মৈত্রী মানুষকে তাদের ধর্মে নিয়ে যায়। অল্প মৈত্রী ডেকে আনে আরও বেশি, একটু একটু করে, শেষে বান্দা তাদেরই একজন হয়ে যায়।"
          },
          {
            "en": "The Muyassar: he comes to be counted among them, and his ruling is theirs. Ma'arif al-Qur'an: he is \"fit to be counted as one of them - and not as a Muslim.\" Ibn 'Abbas used the clause as a legal key. Asked about the slaughtered meat of the Arab Christians, he recited it, in at-Tabari's report; in Ibn Kathir's he first says: eat. In at-Tabari's line from 'Ikrimah he adds marrying their women. Here one of them settles a status, and it opens a table.",
            "bn": "মুয়াসসার বলে, সে তাদের দলে গণ্য হয়ে যায়, আর তার বিধান তাদের বিধান। মাআরিফুল কুরআনের ভাষায়, সে তাদেরই একজন হিসেবে গণ্য হওয়ার যোগ্য, মুসলিম হিসেবে নয়। ইবন আব্বাস (রাঃ) এই অংশটিকে ব্যবহার করেছেন একটি বিধান খোলার চাবি হিসেবে। আরব খ্রিস্টানদের যবেহ করা পশুর গোশত সম্পর্কে জিজ্ঞেস করা হলে তাবারীর বর্ণনায় তিনি এই অংশটি তিলাওয়াত করলেন। ইবন কাসীরের বর্ণনায় আগে বললেন, খাও। ইকরিমার সূত্রে তাবারীর বর্ণনায় তিনি তাদের নারীদের বিয়ে করার কথাও যোগ করেন। এখানে 'তাদের একজন' কথাটা একটি পরিচয় নির্ধারণ করে, আর খুলে দেয় একসঙ্গে খাওয়ার দস্তরখান।"
          },
          {
            "en": "These are the mufassirun's readings, and each is tied either to siding with them against the believers or to someone entering their faith. This article pronounces no one an unbeliever and draws no such conclusion about any person or group. Applying the clause to a particular human being is the work of qualified scholars weighing a real case, not of a reader holding a single verse.",
            "bn": "এগুলো মুফাসসিরদের ব্যাখ্যা। প্রতিটিই বাঁধা হয় মু'মিনদের বিরুদ্ধে তাদের পক্ষ নেওয়ার সঙ্গে, নয়তো কারও তাদের ধর্মে ঢুকে পড়ার সঙ্গে। এ লেখা কাউকে কাফির বলে না, কোনো ব্যক্তি বা দল সম্পর্কে এমন কোনো সিদ্ধান্তও টানে না। কোনো নির্দিষ্ট মানুষের উপর এ কথা প্রয়োগ করা যোগ্য আলেমদের কাজ, যাঁরা বাস্তব ঘটনা যাচাই করে দেখেন। একটিমাত্র আয়াত হাতে নিয়ে বসা পাঠকের কাজ এটা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Loyalty Put Out of Place",
          "bn": "ভুল জায়গায় রাখা আনুগত্য"
        },
        "p": [
          {
            "en": "Inna Allaha la yahdi al-qawma az-zalimin: Allah does not guide the wrongdoing people. At-Tabari: Allah does not grant success (la yuwaffiq) to whoever puts wilayah in other than its place, allying with them against the believers and becoming their backer and helper. He reminds the reader that zulm, as he has explained elsewhere, is putting a thing where it does not belong. On his reading, then, the wrong named here is loyalty misplaced, and he keeps it tied, again, to the side taken against the believers.",
            "bn": "ইন্নাল্লাহা লা ইয়াহদিল কাওমায যালিমীন: আল্লাহ যালিম সম্প্রদায়কে হেদায়েত দেন না। তাবারীর ব্যাখ্যায়, যে ব্যক্তি আনুগত্যকে তার জায়গার বাইরে রাখে, মু'মিনদের বিরুদ্ধে তাদের সঙ্গে মৈত্রী করে, তাদের পিঠ রক্ষাকারী ও সাহায্যকারী হয়ে যায়, আল্লাহ তাকে তাওফীক দেন না। তিনি মনে করিয়ে দেন, অন্যত্র যেমন বুঝিয়েছেন, যুলম মানে কোনো জিনিসকে তার জায়গার বাইরে রাখা। তাঁর পাঠে তাই এখানে যে অন্যায়ের কথা, তা হলো ভুল জায়গায় রাখা আনুগত্য। আর এখানেও তিনি কথাটা বেঁধে রাখেন মু'মিনদের বিরুদ্ধে পক্ষ নেওয়ার সঙ্গে।"
          },
          {
            "en": "As-Sa'di: they are the people whose description is wrongdoing, to which they return and on which they rely. The Muyassar: Allah does not grant success to the wrongdoers who ally themselves with the disbelievers. The same closing word appears in 60:9, and there the Qur'an names whom it means: \"Allāh only forbids you from those who fight you because of religion and expel you from your homes and aid in your expulsion - [forbids] that you make allies of them. And whoever makes allies of them, then it is those who are the wrongdoers.\"",
            "bn": "সা'দী বলেন, এরা সেই লোক যাদের পরিচয়ই যুলম, যুলমের দিকেই তারা ফেরে, তার উপরেই ভর করে। মুয়াসসার বলে, কাফিরদের সঙ্গে মৈত্রী করে যে যালিমরা, আল্লাহ তাদের তাওফীক দেন না। একই সমাপ্তি-শব্দ আছে ৬০:৯ আয়াতে, আর সেখানে কুরআন নিজেই বলে দেয় কাদের কথা হচ্ছে: \"আল্লাহ তোমাদেরকে কেবল তাদের সঙ্গে বন্ধুত্ব করতে নিষেধ করেছেন যারা তোমাদের সঙ্গে দীনের ব্যাপারে যুদ্ধ করেছে, তোমাদেরকে তোমাদের ঘর-বাড়ী থেকে বের করে দিয়েছে আর তোমাদেরকে বের করে দেয়ার ব্যাপারে সাহায্য করেছে। যারা তাদের সঙ্গে বন্ধুত্ব করে তারাই যালিম।\""
          }
        ]
      },
      {
        "h": {
          "en": "Hurrying Toward a Hedge",
          "bn": "আড়াল খুঁজতে ছুটে যাওয়া"
        },
        "p": [
          {
            "en": "The next verse shows the motive. Those in whose hearts is disease hasten into them, saying: we are afraid a da'irah, a turn of misfortune, may strike us (5:52). Ibn Kathir reads the disease as doubt, hesitation and hypocrisy, and their excuse as fear that the disbelievers might defeat the Muslims. In the reports at-Tabari and al-Qurtubi carry, Ibn Ubayy's own words are I fear the dawa'ir: the plural of the very word the verse puts in their mouths.",
            "bn": "পরের আয়াত কারণটা দেখিয়ে দেয়। যাদের অন্তরে রোগ, তারা তাদের দিকে ছুটে যায় আর বলে: আমাদের ভয় হয়, কোনো দা'ইরা, মানে বিপদের পালা, আমাদের উপর এসে পড়বে (৫:৫২)। ইবন কাসীর এই রোগকে বলেন সন্দেহ, দোটানা আর নিফাক। আর তাদের অজুহাত ছিল, কাফিররা যদি মুসলমানদের হারিয়ে দেয়! তাবারী ও কুরতুবীর আনা বর্ণনায় ইবন উবাইয়ের নিজের কথা ছিল: আমি দাওয়াইরকে ভয় করি। আয়াত তাদের মুখে যে শব্দ বসিয়েছে, এ তারই বহুবচন।"
          },
          {
            "en": "The answer comes in the same verse: perhaps Allah will bring al-fath, or a command from Him, and they will wake regretful over what they hid within themselves. Ibn Kathir reports from as-Suddi that the fath is the conquest of Makkah. Then 5:53: the believers will say, are these the ones who swore by Allah their strongest oaths that they were with you? Ibn Kathir notes that the alliance did not benefit them or protect them from any harm; the hedge built for safety was what exposed them.",
            "bn": "জবাবটা একই আয়াতে: হয়তো আল্লাহ বিজয় এনে দেবেন, কিংবা নিজের পক্ষ থেকে কোনো ফয়সালা। তখন অন্তরে যা লুকিয়ে রেখেছিল, তার জন্য তারা অনুতপ্ত হয়ে পড়বে। ইবন কাসীর সুদ্দী থেকে বর্ণনা করেন, এখানে ফাতহ মানে মক্কা বিজয়। তারপর ৫:৫৩: মু'মিনরা বলবে, এরাই কি তারা, যারা আল্লাহর নামে কঠিন কসম খেয়ে বলত, তারা তোমাদের সঙ্গেই আছে? ইবন কাসীর লক্ষ করেন, সেই মৈত্রী তাদের কোনো উপকারে আসেনি, কোনো ক্ষতি থেকেও বাঁচায়নি। নিরাপত্তার জন্য যে আড়াল তারা গড়েছিল, সেটাই তাদের মুখোশ খুলে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stays Open",
          "bn": "যে পথ খোলাই থাকে"
        },
        "p": [
          {
            "en": "Because this verse is so often quoted alone, it needs saying plainly what it does not address. It does not forbid justice, kindness, trade or neighbourliness with people of other faiths. The Qur'an says so in its own words: \"Allāh does not forbid you from those who do not fight you because of religion and do not expel you from your homes - from being righteous toward them and acting justly toward them. Indeed, Allāh loves those who act justly.\" (60:8)",
            "bn": "এ আয়াত প্রায়ই একা উদ্ধৃত হয়, তাই কোন বিষয়ে এটি কিছু বলে না, তা সোজাসুজি বলা দরকার। অন্য ধর্মের মানুষের সঙ্গে ন্যায়বিচার, সদয় আচরণ, ব্যবসা-বাণিজ্য বা প্রতিবেশীসুলভ সম্পর্ক এ আয়াত নিষেধ করে না। কুরআন নিজের ভাষাতেই তা বলেছে: \"দীনের ব্যাপারে যারা তোমাদের সাথে যুদ্ধ করেনি, আর তোমাদেরকে তোমাদের ঘর-বাড়ী থেকে বের ক’রে দেয়নি তাদের সঙ্গে সদয় ব্যবহার করতে আর ন্যায়নিষ্ঠ আচরণ করতে আল্লাহ নিষেধ করেন নি। আল্লাহ ন্যায়পরায়ণদেরকে ভালবাসেন।\" (৬০:৮)"
          },
          {
            "en": "This same surah makes the food of the People of the Book lawful to Muslims and the Muslims' food lawful to them, and permits marriage to their chaste women (5:5). It commands justice even toward a hated people (5:8). On trade, 'A'ishah reported, in Sahih al-Bukhari (2916): \"Allah's Messenger (ﷺ) died while his (iron) armor was mortgaged to a Jew for thirty Sas of barley.\" That narration is general; no commentary fetched for this verse attaches it here. It shows the Prophet ﷺ himself in ordinary dealings of credit and pledge.",
            "bn": "এই সূরাই আহলে কিতাবের খাবার মুসলমানদের জন্য হালাল করেছে, আর মুসলিমদের খাবার তাদের জন্য। তাদের সচ্চরিত্রা নারীদের বিয়ে করার অনুমতিও দিয়েছে (৫:৫)। কোনো সম্প্রদায়ের প্রতি বিদ্বেষ থাকলেও তাদের সঙ্গে ইনসাফ করার হুকুম দিয়েছে (৫:৮)। লেনদেনের ব্যাপারে সহীহ বুখারীতে (২৯১৬) আয়েশা (রাঃ) বর্ণনা করেন: রাসূলুল্লাহ ﷺ যখন ইন্তিকাল করেন, তখন তাঁর লোহার বর্মটি ত্রিশ সা' যবের বিনিময়ে এক ইয়াহূদির কাছে বন্ধক রাখা ছিল। বর্ণনাটি সাধারণ। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর একে এখানে যুক্ত করেনি। তবে এতে দেখা যায়, নবী ﷺ নিজেও ধার আর বন্ধকের সাধারণ লেনদেন করেছেন।"
          },
          {
            "en": "The verse describes a specific danger: believers taking sides with others against the believers, out of fear, at a time of open conflict. It licenses nothing against any living person or community. It gives no ground for hostility toward Jews or Christians today, for suspicion of a neighbour or colleague, or for withholding ordinary courtesy, fairness and help. Whoever uses it to sour relations with peaceful people of other faiths has read past 60:8, which the same Book sets out in plain words.",
            "bn": "আয়াতটি একটি নির্দিষ্ট বিপদের কথা বলে: প্রকাশ্য সংঘাতের সময়ে ভয়ের বশে মু'মিনদের বিরুদ্ধে অন্যদের পক্ষ নেওয়া। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের ইয়াহূদি বা খ্রিস্টানদের প্রতি শত্রুতার কোনো ভিত্তি এতে নেই। প্রতিবেশী বা সহকর্মীকে সন্দেহ করার, কিংবা স্বাভাবিক ভদ্রতা, ন্যায্যতা আর সাহায্য আটকে রাখারও কোনো ভিত্তি নেই। শান্তিপ্রিয় ভিন্নধর্মী মানুষের সঙ্গে সম্পর্ক তিক্ত করতে কেউ যদি এ আয়াত টানে, তবে সে ৬০:৮ পাশ কাটিয়ে গেছে, যা একই কিতাব সোজা ভাষায় বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where I Lean When Afraid",
          "bn": "ভয় পেলে কার উপর ভর"
        },
        "p": [
          {
            "en": "For a reader today, the verse is not a list of people to avoid. Its mirror is the moment 5:52 describes: the fear of being caught on the losing side, and the second loyalty kept quietly in reserve. That pattern turns up in ordinary life whenever someone abandons those he owes loyalty to because the other side looks stronger. The passage gives its own answer in 5:55: your wali is Allah, His Messenger and those who believe.",
            "bn": "আজকের পাঠকের জন্য এ আয়াত এড়িয়ে চলার মতো মানুষের তালিকা নয়। এর আয়না হলো সেই মুহূর্ত, যার বর্ণনা ৫:৫২ দেয়: হেরে যাওয়া পক্ষে আটকে পড়ার ভয়, আর চুপচাপ জমিয়ে রাখা দ্বিতীয় আনুগত্য। এই ধরন সাধারণ জীবনেও দেখা দেয়, যখনই কেউ অন্য পক্ষকে বেশি শক্তিশালী দেখে, যাদের প্রতি তার আনুগত্যের দায় আছে তাদের ছেড়ে চলে যায়। অংশটি নিজেই জবাব দেয় ৫:৫৫ আয়াতে: তোমাদের ওয়ালী আল্লাহ, তাঁর রাসূল আর মু'মিনগণ।"
          },
          {
            "en": "So the questions are turned inward. When I am afraid of losing, where do I look for safety first? Do I keep my fairness to neighbours of other faiths whole, as 60:8 asks, without letting this verse excuse a coldness it never asked for? And would my loyalty to what is right hold if holding it cost me money or standing? The passage ends on a promise for those who choose that side: \"indeed, the party of Allāh - they will be the predominant\" (5:56).",
            "bn": "তাই প্রশ্নগুলো নিজের দিকেই ফেরে। হারানোর ভয় পেলে নিরাপত্তা খুঁজতে আমি প্রথমে কোথায় তাকাই? অন্য ধর্মের প্রতিবেশীর সঙ্গে আমার ন্যায্যতা কি পুরো আছে, যেমন ৬০:৮ চায়? নাকি এ আয়াতের দোহাই দিয়ে এমন রুক্ষতা চালিয়ে দিই, যা আয়াত কখনো চায়নি? আর সত্যের পক্ষে থাকতে যদি টাকা বা সম্মান খোয়াতে হয়, তখনো কি আমার আনুগত্য টিকবে? যারা সেই পক্ষ বেছে নেয়, তাদের জন্য প্রতিশ্রুতি দিয়েই অংশটি শেষ হয়: আল্লাহর দলই বিজয়ী হবে (৫:৫৬)।"
          }
        ]
      }
    ]
  },
  "5:54": {
    "sections": [
      {
        "h": {
          "en": "A Warning That Becomes a Portrait",
          "bn": "সাবধানবাণী থেকে ছবি"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan and among the last of the long surahs to come down, and this part of it is about loyalty. 5:51 tells the believers not to take the Jews and the Christians as allies. 5:52 describes those with disease in their hearts hurrying toward them, afraid that a misfortune may strike. 5:53 has the believers ask whether these are the people who swore their strongest oaths that they were with you. Then 5:54 turns from the people who hedged to the people who stayed, and describes them.",
            "bn": "সূরা আল-মায়িদা মাদানি সূরা, আর দীর্ঘ সূরাগুলোর মধ্যে যেগুলো সবশেষে নাজিল হয়েছে, এটি তার একটি। এই অংশের বিষয় আনুগত্য। ৫:৫১ আয়াত মুমিনদের বলে, ইয়াহুদি ও নাসারাদের বন্ধু বানিও না। ৫:৫২ আয়াত তাদের ছবি আঁকে, যাদের অন্তরে রোগ আছে, যারা বিপদের ভয়ে ওদের দিকে দৌড়ে যায়। ৫:৫৩ আয়াতে মুমিনরা প্রশ্ন করে, এরাই কি তারা, যারা আল্লাহর নামে শক্ত কসম খেয়ে বলত, আমরা তোমাদের সঙ্গে আছি? এরপর ৫:৫৪ আয়াত দুই নৌকায় পা রাখা লোকদের ছেড়ে যারা টিকে থাকল তাদের দিকে ফেরে, আর তাদের ছবি আঁকে।"
          },
          {
            "en": "What follows completes the picture. 5:55 says your ally is none but Allah, His Messenger and those who believe, who establish prayer and give zakah, and 5:56 promises that the party of Allah will be the predominant. No occasion of revelation for 5:54 is established. The commentators instead differ over whom the promised people are, and that difference is set out below. What the placement itself says is enough: between a warning about false allies and a definition of the true ones sits a verse about what the true ones are like.",
            "bn": "পরের আয়াতগুলো ছবিটা সম্পূর্ণ করে। ৫:৫৫ আয়াত বলে, তোমাদের বন্ধু কেবল আল্লাহ, তাঁর রাসূল আর সেই মুমিনরা, যারা নামাজ কায়েম করে ও জাকাত দেয়। ৫:৫৬ আয়াত ওয়াদা করে, আল্লাহর দলই বিজয়ী হবে। ৫:৫৪ আয়াতের কোনো প্রতিষ্ঠিত শানে নুজুল নেই। বরং ওয়াদা করা এই কওম কারা, তা নিয়ে মুফাসসিররা ভিন্ন ভিন্ন মত দিয়েছেন, সে কথা নিচে আসছে। আয়াতের অবস্থানটাই যথেষ্ট কথা বলে: মিথ্যা বন্ধুদের নিয়ে সাবধানবাণী আর সত্যিকার বন্ধুদের পরিচয়ের মাঝখানে বসে আছে একটি আয়াত, যার বিষয় সত্যিকার লোকেরা কেমন হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Back, Loving, Being Loved",
          "bn": "ফিরে যাওয়া, ভালোবাসা, ভালোবাসা পাওয়া"
        },
        "p": [
          {
            "en": "Man yartadda minkum 'an dinihi: whoever of you turns back from his religion. The verb is from the root r-d-d, to turn something back the way it came, and the word for apostasy, riddah, is built on it. Then fa-sawfa ya'ti Allahu bi-qawmin: then Allah will bring a people. Sawfa is the particle of a future that is certain but not necessarily near. The sentence does not say the religion will be harmed by those who leave it. It says who will arrive in their place.",
            "bn": "মাই ইয়ারতাদ্দা মিনকুম আন দীনিহি: তোমাদের কেউ নিজের দ্বীন থেকে ফিরে গেলে। ক্রিয়াটি র-দ-দ মূল থেকে, যার মানে কোনো জিনিসকে যে পথে এসেছে সেই পথে ফিরিয়ে দেওয়া। ধর্মত্যাগের শব্দ রিদ্দাহ এই মূলেরই। তারপর ফাসাওফা ইয়া'তিল্লাহু বিকাওমিন: তখন আল্লাহ এক কওম নিয়ে আসবেন। সাওফা এমন ভবিষ্যতের অব্যয়, যা নিশ্চিত, তবে কাছেই হতে হবে এমন নয়। আয়াত বলছে না, যারা দ্বীন ছাড়ে তারা দ্বীনের ক্ষতি করবে। বলছে, তাদের জায়গায় কারা আসবে।"
          },
          {
            "en": "Yuhibbuhum wa yuhibbunahu: He loves them and they love Him. His love is named first. The two marks that follow are built on one preposition: adhillatin 'ala al-mu'minin, a'izzatin 'ala al-kafirin. Adhillah is the plural of dhalil, lowly, and with 'ala it describes a person who lowers himself before someone. A'izzah is the plural of 'aziz, strong, unyielding, and with 'ala it describes a person who cannot be pushed. The same people are both, and the verse decides toward whom.",
            "bn": "ইউহিব্বুহুম ওয়া ইউহিব্বুনাহু: তিনি তাদের ভালোবাসেন আর তারা তাঁকে ভালোবাসে। তাঁর ভালোবাসার কথা আগে। পরের দুই চিহ্ন গড়া একই অব্যয়ের ওপর: আযিল্লাতিন আলাল মুমিনীন, আইয্যাতিন আলাল কাফিরীন। আযিল্লাহ শব্দটি যালীলের বহুবচন, যার মানে নত। আলা যোগ হলে তা বোঝায় এমন মানুষ, যে কারও সামনে নিজেকে নামিয়ে আনে। আইয্যাহ শব্দটি আযীযের বহুবচন, যার মানে শক্ত, অনমনীয়। আলা যোগ হলে তা বোঝায় এমন মানুষ, যাকে ঠেলে সরানো যায় না। একই লোকেরা দুটোই, আর কার দিকে কোনটা, তা আয়াতই ঠিক করে দেয়।"
          },
          {
            "en": "Wa la yakhafuna lawmata la'im: they do not fear the blame of any blamer. The noun and its agent come from one root, l-w-m, and la'im is indefinite: not a particular critic but any critic at all. Finally, wa Allahu wasi'un 'alim. Wasi' is from w-s-', to be wide, roomy, to have room for. Ibn Kathir reads it here of His favour, which keeps extending, and of His knowledge of who deserves it. The name answers a worry the verse has raised: if some leave, will there be enough? He has room.",
            "bn": "ওয়ালা ইয়াখাফূনা লাওমাতা লাইম: তারা কোনো নিন্দুকের নিন্দাকে ভয় করে না। বিশেষ্য আর কর্তা দুটোই ল-ও-ম মূল থেকে, আর লাইম শব্দটি অনির্দিষ্ট: কোনো বিশেষ নিন্দুক নয়, যে কোনো নিন্দুক। শেষে ওয়াল্লাহু ওয়াসিউন আলীম। ওয়াসি শব্দটি ও-স-আ মূল থেকে, যার মানে প্রশস্ত হওয়া, জায়গা থাকা। ইবনে কাসীরের ব্যাখ্যায় এখানে এর মানে: তাঁর অনুগ্রহ প্রশস্ত, ছড়াতেই থাকে; আর কে সেই অনুগ্রহের যোগ্য, তা তিনি জানেন। আয়াত যে দুশ্চিন্তা তুলেছে, নামটি তার জবাব দেয়: কেউ কেউ চলে গেলে কি লোক কম পড়বে? তাঁর জায়গার অভাব নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Commentators Saw",
          "bn": "মুফাসসিররা কাদের দেখেছেন"
        },
        "p": [
          {
            "en": "At-Tabari records what the early scholars said about the promised people. From al-Hasan al-Basri came the view that they are Abu Bakr (RA) and those who stood with him against the apostates after the Prophet's ﷺ death. Others named the people of Yemen, and a report, given below, names the people of Abu Musa al-Ash'ari (RA). At-Tabari does not narrow the verse to one of them: the words describe a people by their qualities, and whoever bears those qualities is among them. Al-Qurtubi reads the verse as news of the unseen, since what it foretold came to pass.",
            "bn": "ওয়াদা করা কওম কারা, এ নিয়ে আগের যুগের আলেমরা যা বলেছেন, তাবারী তা লিখে রেখেছেন। হাসান বসরীর মত: এরা আবু বকর (রাঃ) আর সেই লোকেরা, যাঁরা নবী ﷺ-এর ইন্তেকালের পর ধর্মত্যাগীদের বিরুদ্ধে তাঁর পাশে দাঁড়িয়েছিলেন। কেউ কেউ ইয়েমেনের লোকদের নাম নিয়েছেন। আর একটি বর্ণনা, যা নিচে আসছে, নাম নেয় আবু মুসা আশআরী (রাঃ)-এর কওমের। তাবারী আয়াতকে এদের কোনো একটিতে আটকে দেন না: শব্দগুলো একটি কওমকে চেনায় তাদের গুণ দিয়ে, আর যার মধ্যে সেই গুণ আছে সে-ই তাদের একজন। কুরতুবী আয়াতটিকে পড়েন গায়েবের খবর হিসেবে, কারণ যা বলা হয়েছিল তা ঘটে গেছে।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 47:38, if you turn away He will replace you with another people, and 14:19, if He wills He can do away with you and bring a new creation, and reads the four marks as qualities of complete believers: humble with their brothers, firm with their enemies, and held back from obedience by no one who hinders or blames them. As-Sa'di adds the inward side. Their humility toward the believers flows from love, their firmness toward the disbelievers goes together with gentleness in calling them to Islam, since both are needed, and not fearing blame is the proof that their religion is for Allah alone.",
            "bn": "ইবনে কাসীর আয়াতটি রাখেন ৪৭:৩৮ আয়াতের পাশে, তোমরা মুখ ফিরিয়ে নিলে তিনি তোমাদের বদলে অন্য কওম আনবেন, আর ১৪:১৯ আয়াতের পাশে, তিনি চাইলে তোমাদের সরিয়ে নতুন সৃষ্টি আনবেন। চার চিহ্নকে তিনি পড়েন পূর্ণ মুমিনের গুণ হিসেবে: ভাইদের সঙ্গে নত, শত্রুদের সামনে অটল, আর যে বাধা দেয় বা নিন্দা করে, কেউই তাদের আনুগত্য থেকে সরাতে পারে না। সা'দী যোগ করেন ভেতরের দিকটা। মুমিনদের প্রতি তাদের নম্রতা আসে ভালোবাসা থেকে, কাফিরদের প্রতি তাদের দৃঢ়তার পাশাপাশি থাকে তাদের ইসলামের দিকে ডাকার কোমলতা, কারণ দুটোই দরকার, আর নিন্দার ভয় না পাওয়াই প্রমাণ যে তাদের দ্বীন একমাত্র আল্লাহর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The People of This Man",
          "bn": "এই লোকটির কওম"
        },
        "p": [
          {
            "en": "Both at-Tabari and Ibn Kathir relate a report from Iyad al-Ash'ari that when this verse came down, the Messenger of Allah ﷺ pointed to Abu Musa al-Ash'ari (RA) and said that they are the people of this man. Ibn Kathir places it among the reports about who the promised people are, and does not make it exclusive. Read together with what at-Tabari says of the verse's generality, the report gives one face to a description that fits many.",
            "bn": "তাবারী ও ইবনে কাসীর দুজনেই ইয়াদ আশআরীর একটি বর্ণনা আনেন: এই আয়াত নাজিল হলে রাসূলুল্লাহ ﷺ আবু মুসা আশআরী (রাঃ)-এর দিকে ইশারা করে বলেছিলেন, তারা এই লোকটির কওম। ইবনে কাসীর এটিকে রাখেন ওয়াদা করা কওম কারা, সে বিষয়ের বর্ণনাগুলোর মধ্যে, আর একে একমাত্র জবাব বানান না। আয়াতের ব্যাপকতা নিয়ে তাবারী যা বলেন, তার সঙ্গে মিলিয়ে পড়লে দেখা যায়: যে গুণের ছবি অনেকের সঙ্গেই মেলে, এই বর্ণনা তাতে একটা চেনা মুখ বসিয়ে দেয়।"
          },
          {
            "en": "For the fourth mark, Ibn Kathir brings Imam Ahmad's report from Abu Dharr (RA): his close friend, the Messenger of Allah ﷺ, commanded him seven things: to love the poor and keep close to them, to look at those below him, not above him, to keep the ties of kinship even with those who cut them, to ask nothing of anyone, to speak the truth even when bitter, not to fear the blame of any blamer for the sake of Allah, and to say often that there is no power and no strength except with Allah. The sixth is this verse, given to one man to live by.",
            "bn": "চতুর্থ চিহ্নের জন্য ইবনে কাসীর আনেন ইমাম আহমাদের বর্ণনা, আবু যর (রাঃ) থেকে। তিনি বলেছেন, তাঁর প্রিয় বন্ধু রাসূলুল্লাহ ﷺ তাঁকে সাতটি হুকুম দিয়েছিলেন: গরিবদের ভালোবাসতে ও তাদের কাছে থাকতে, যারা তাঁর নিচে তাদের দিকে তাকাতে, ওপরের দিকে নয়, আত্মীয়তার বন্ধন রাখতে, তারা ছিন্ন করলেও, কারও কাছে কিছু না চাইতে, সত্য বলতে, তা তেতো হলেও, আল্লাহর জন্য কোনো নিন্দুকের নিন্দায় ভয় না পেতে, আর বেশি বেশি বলতে, আল্লাহ ছাড়া কোনো শক্তি নেই, কোনো ক্ষমতা নেই। ষষ্ঠটি এই আয়াতেরই কথা, একজন মানুষকে দেওয়া জীবনের পথ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaced, Loved, Described Elsewhere",
          "bn": "বদলে দেওয়া, ভালোবাসা, অন্যত্র বর্ণনা"
        },
        "p": [
          {
            "en": "47:38 gives the replacement in a verse about spending: if you turn away, He will replace you with another people, and they will not be the likes of you. 14:19 makes the same point about creation as a whole, that He can do away with you and bring a new creation. 48:29 describes the Companions of the Prophet ﷺ in words that echo the first and second marks: forceful against the disbelievers, merciful among themselves, bowing and prostrating, seeking bounty from Allah and His pleasure.",
            "bn": "৪৭:৩৮ আয়াত বদলে দেওয়ার কথা বলে খরচ করা নিয়ে এক আয়াতে: তোমরা মুখ ফিরিয়ে নিলে তিনি তোমাদের বদলে অন্য জাতি আনবেন, আর তারা তোমাদের মতো হবে না। ১৪:১৯ আয়াত একই কথা বলে গোটা সৃষ্টি নিয়ে, তিনি চাইলে তোমাদের সরিয়ে নতুন সৃষ্টি আনবেন। ৪৮:২৯ আয়াত নবী ﷺ-এর সাহাবিদের বর্ণনা করে এমন শব্দে, যা প্রথম ও দ্বিতীয় চিহ্নের প্রতিধ্বনি: কাফিরদের প্রতি কঠোর, নিজেদের মধ্যে দয়ালু, রুকু ও সিজদায় নত, আল্লাহর অনুগ্রহ ও সন্তুষ্টির খোঁজে।"
          },
          {
            "en": "On love, 3:31 sets the price of the claim: if you love Allah, follow me, and Allah will love you. 5:54 gives the same love from the other direction, as a favour He bestows, and the two verses meet in the middle, because the people He loves are described here by what they do. 2:165 says the believers are stronger in love for Allah than anyone is for a rival, and it says so in a verse about people who love created things as Allah should be loved. Love in the Quran is measured, every time, by what a person will not trade it for.",
            "bn": "ভালোবাসা নিয়ে ৩:৩১ আয়াত দাবির দাম ঠিক করে দেয়: তোমরা আল্লাহকে ভালোবাসলে আমার অনুসরণ করো, আল্লাহ তোমাদের ভালোবাসবেন। ৫:৫৪ আয়াত সেই ভালোবাসাকেই দেখায় উল্টো দিক থেকে, তাঁর দেওয়া অনুগ্রহ হিসেবে। দুই আয়াত মাঝপথে মেলে, কারণ যাদের তিনি ভালোবাসেন, এখানে তাদের চেনানো হয় তাদের কাজ দিয়ে। ২:১৬৫ আয়াত বলে, আল্লাহর প্রতি মুমিনদের ভালোবাসা সবচেয়ে প্রগাঢ়। আর কথাটা বলা হয় এমন এক আয়াতে, যার বিষয় সেই লোকেরা, যারা সৃষ্টিকে ভালোবাসে আল্লাহকে ভালোবাসার মতো করে। কুরআনে ভালোবাসা মাপা হয় প্রতিবার একটি জিনিস দিয়ে: মানুষ কিসের বিনিময়ে তা ছাড়তে রাজি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Marks in an Ordinary Week",
          "bn": "সাধারণ এক সপ্তাহে চার চিহ্ন"
        },
        "p": [
          {
            "en": "The first mark is the one most often skipped. Adhillah 'ala al-mu'minin means that the believer nearest to you, the spouse, the brother at the mosque, the colleague who prays, gets your softest manner and not your sharpest. A practical test: notice this week whom you correct in public and whom you correct in private, and whether the believers are getting the public version. The second mark is not an invitation to be rude to anyone. It is the refusal to be moved off the religion by pressure, and pressure usually arrives politely.",
            "bn": "প্রথম চিহ্নটাই সবচেয়ে বেশি বাদ পড়ে। আযিল্লাহ আলাল মুমিনীন মানে, আপনার সবচেয়ে কাছের মুমিনটি, স্ত্রী বা স্বামী, মসজিদের ভাই, নামাজি সহকর্মী, আপনার সবচেয়ে নরম আচরণটা পাবে, সবচেয়ে ধারালোটা নয়। একটা হাতেকলমে পরীক্ষা: এই সপ্তাহে খেয়াল করুন, কাকে আপনি সবার সামনে শুধরে দেন আর কাকে আড়ালে, আর মুমিনরা সবার সামনের ভাগটাই পাচ্ছে কি না। দ্বিতীয় চিহ্ন কারও সঙ্গে রূঢ় হওয়ার দাওয়াত নয়। এটা হলো চাপে পড়ে দ্বীন থেকে না সরার জেদ। আর চাপ সাধারণত ভদ্রভাবেই আসে।"
          },
          {
            "en": "The third mark, striving in the cause of Allah, has for most people the shape of effort that costs something: time given to teaching, money given quietly, a hard conversation had for the sake of someone's faith. The fourth is the one Abu Dharr (RA) was given as a personal instruction, and it can be practised in small units. Say the true thing in the meeting. Keep the prayer when it is inconvenient in company. Decline what should be declined without inventing an excuse. Each time, the blame arrives, and each time, it turns out to be survivable.",
            "bn": "তৃতীয় চিহ্ন, আল্লাহর পথে সংগ্রাম, বেশির ভাগ মানুষের জীবনে এমন চেষ্টার চেহারা নেয়, যার একটা দাম আছে: শেখানোর পেছনে দেওয়া সময়, চুপচাপ দেওয়া টাকা, কারও ঈমানের খাতিরে করা একটা কঠিন কথাবার্তা। চতুর্থটি সেই চিহ্ন, যা আবু যর (রাঃ)-কে ব্যক্তিগত হুকুম হিসেবে দেওয়া হয়েছিল, আর এর অনুশীলন ছোট ছোট টুকরোয় করা যায়। মিটিংয়ে সত্য কথাটা বলুন। লোকজনের মাঝে অসুবিধা হলেও নামাজ ধরে রাখুন। যা ফিরিয়ে দেওয়া উচিত, তা বানানো অজুহাত ছাড়াই ফিরিয়ে দিন। প্রতিবার নিন্দা আসে, আর প্রতিবার দেখা যায়, তা সহ্য করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Favour",
          "bn": "অনুগ্রহটি চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse itself tells you how to ask. It ends by calling everything it has described the favour of Allah, which He bestows on whom He wills, and it names Him wasi', the One with room. A believer who wants to be among these people therefore does not manufacture the qualities and present them; he asks for them from the One who gives them, and works at them in the meantime. The verse's last clause, that Allah is all-Encompassing and Knowing, is the reason the request is not presumptuous: He knows exactly what He is being asked for.",
            "bn": "কীভাবে চাইতে হয়, আয়াত নিজেই বলে দেয়। শেষে যা যা বর্ণনা করেছে তার সবটাকে আয়াত বলে আল্লাহর অনুগ্রহ, যাকে ইচ্ছা তিনি দেন, আর তাঁকে ডাকে ওয়াসি নামে, যাঁর জায়গার অভাব নেই। তাই যে মুমিন এই লোকদের একজন হতে চায়, সে গুণগুলো নিজে তৈরি করে সামনে তুলে ধরে না। যিনি দেন, তাঁর কাছে সে চায়, আর ইতিমধ্যে সেগুলোর জন্য খাটে। চাওয়াটা যে ধৃষ্টতা নয়, তার কারণ আয়াতের শেষ বাক্যটাই: আল্লাহ প্রশস্ত, সর্বজ্ঞ। কী চাওয়া হচ্ছে, তিনি ঠিকই জানেন।"
          },
          {
            "en": "What follows is a supplication composed from the verse's own vocabulary and offered only as that, not as a transmitted du'a: O Allah, make me among the people You love and who love You; make me humble toward the believers and firm where Your religion is concerned; let me strive in Your cause, and take from my heart the fear of any blamer's blame; and do not let me turn back from my religion after You have guided me. It asks for each of the four marks by name, and for the thing the verse warns against to be kept away.",
            "bn": "নিচের দোয়াটি আয়াতের নিজের শব্দভান্ডার থেকে সাজানো, আর শুধু সেভাবেই পেশ করা, হাদিসে বর্ণিত দোয়া হিসেবে নয়: হে আল্লাহ, আমাকে সেই লোকদের একজন করুন, যাদের আপনি ভালোবাসেন আর যারা আপনাকে ভালোবাসে। আমাকে মুমিনদের প্রতি নরম করুন, আর আপনার দ্বীনের ব্যাপারে অটল। আপনার পথে আমাকে সংগ্রাম করতে দিন, আর কোনো নিন্দুকের নিন্দার ভয় আমার অন্তর থেকে তুলে নিন। আপনি হিদায়াত দেওয়ার পর আমাকে আমার দ্বীন থেকে ফিরে যেতে দেবেন না। দোয়াটি চার চিহ্নের প্রতিটিকে নাম ধরে চায়, আর আয়াত যা থেকে সাবধান করে, তাকে দূরে রাখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which of the Four Would They See",
          "bn": "চারের কোনটা তারা দেখত"
        },
        "p": [
          {
            "en": "If a stranger watched my dealings for a week, which of the four marks would he see without being told, and which would he never guess I claim? Who among the believers gets my hardest words, and is there anyone outside the faith who gets my softest? What did I not do this month, or not say, because of what someone would think, and was it something Allah had asked of me? The verse says the people He loves do not fear the blame of any blamer: whose blame do I fear?",
            "bn": "কোনো অচেনা লোক যদি এক সপ্তাহ আমার লেনদেন দেখত, চার চিহ্নের কোনটা সে না বলে দিলেও দেখতে পেত, আর কোনটা আমি দাবি করি বলে সে কল্পনাও করত না? মুমিনদের মধ্যে কে আমার সবচেয়ে কড়া কথা পায়, আর দ্বীনের বাইরে কেউ কি আমার সবচেয়ে নরম কথা পায়? এই মাসে কেউ কী ভাববে, এই ভয়ে কোন কাজ করিনি বা কোন কথা বলিনি, আর সেটা কি এমন কিছু ছিল যা আল্লাহ আমার কাছে চেয়েছিলেন? আয়াত বলে, যাদের তিনি ভালোবাসেন তারা কোনো নিন্দুকের নিন্দাকে ভয় পায় না: আমি কার নিন্দাকে ভয় পাই?"
          },
          {
            "en": "Do I treat Allah's love as a verdict I have already secured, or as a favour I keep asking for, knowing He bestows it on whom He wills? When I hear of believers leaving the religion, does the news frighten me for the religion, or for myself? And the order of the verse: His love is named before ours. Have I ever sat with the thought that He loved a people before they loved Him, and asked what that means for someone who has only just begun?",
            "bn": "আল্লাহর ভালোবাসাকে আমি কি পাকা রায় ভাবি, যা আমার হাতে এসেই গেছে? নাকি অনুগ্রহ ভাবি, যা বারবার চেয়ে যেতে হয়, কারণ তিনি যাকে ইচ্ছা তাকেই তা দেন? মুমিনদের দ্বীন ছেড়ে যাওয়ার খবর শুনলে আমার ভয় হয় কার জন্য, দ্বীনের জন্য, নাকি নিজের জন্য? আর আয়াতের ক্রমটা: তাঁর ভালোবাসার কথা আগে, আমাদেরটা পরে। একটা কওম তাঁকে ভালোবাসার আগেই তিনি তাদের ভালোবেসেছেন, এই কথাটা নিয়ে কি কখনো একটু বসে ভেবেছি? আর যে সবে শুরু করেছে, তার জন্য এর মানে কী, সে প্রশ্ন কি নিজেকে করেছি?"
          }
        ]
      }
    ]
  },
  "5:55": {
    "sections": [
      {
        "h": {
          "en": "After the Closed Doors, an Address",
          "bn": "বন্ধ দরজার পরে খোলা ঠিকানা"
        },
        "p": [
          {
            "en": "Innama waliyyukumu Allahu wa rasuluhu wa-lladhina amanu: your wali is none but Allah, His Messenger and those who believe. The verse answers a passage that opened at 5:51 with a prohibition, do not take the Jews and the Christians as awliya'. Between the two stand the people with disease in their hearts who hurried toward the other side out of fear (5:52 and 5:53), and the warning that whoever turns back will be replaced by a people Allah loves (5:54).",
            "bn": "ইন্নামা ওয়ালিয়্যুকুমুল্লাহু ওয়া রাসূলুহু ওয়াল্লাযীনা আমানূ: তোমাদের ওয়ালি কেবল আল্লাহ, তাঁর রাসূল আর যারা ঈমান এনেছে। এ আয়াত যে অংশের জবাব, তার শুরু ৫:৫১-এ একটি নিষেধ দিয়ে: ইয়াহূদি ও নাসারাদের আওলিয়া বানিয়ো না। এ দুইয়ের মাঝখানে আছে অন্তরে রোগওয়ালা সেই লোকেরা, যারা ভয়ে অন্য পক্ষের দিকে ছুটে গিয়েছিল (৫:৫২ ও ৫:৫৩)। আর আছে সতর্কবাণী: যে ফিরে যাবে, আল্লাহ তার জায়গায় এমন এক কওম আনবেন যাদের তিনি ভালোবাসেন (৫:৫৪)।"
          },
          {
            "en": "As-Sa'di names the turn in one sentence. Having forbidden the wilayah of the disbelievers and told where taking them as allies ends, in clear loss, Allah now tells whom it is obligatory to take as wali, and what good that brings. Ibn Kathir reads the opening the same way: the Jews are not your awliya'; rather, your wilayah goes back to Allah, His Messenger and the believers. After a run of closed doors, the verse gives the believers an address.",
            "bn": "মোড়টা সা'দী একটি বাক্যেই ধরিয়ে দেন। কাফিরদের বন্ধুত্ব নিষেধ করার পর, আর সেই বন্ধুত্বের শেষ পরিণতি যে স্পষ্ট ক্ষতি তা জানিয়ে দেওয়ার পর, আল্লাহ এবার বলছেন কাকে ওয়ালি বানানো ফরজ, আর তাতে কী কল্যাণ। ইবন কাসীরও শুরুটা একইভাবে পড়েন: ইয়াহূদিরা তোমাদের আওলিয়া নয়, তোমাদের ওয়ালায়াত ফিরে যায় আল্লাহ, তাঁর রাসূল আর মুমিনদের দিকে। একের পর এক দরজা বন্ধ হওয়ার পর আয়াতটি মুমিনদের হাতে একটা ঠিকানা তুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wali Means Whose Backing",
          "bn": "ওয়ালি মানে কার পাশে দাঁড়ানো"
        },
        "p": [
          {
            "en": "What kind of wali is meant? At-Tabari answers with one word, nasir, a helper: you have, believers, no helper but Allah, His Messenger and the believers whose description Allah gives. As for the Jews and Christians whose wilayah you were told to disown, they are not your awliya' or helpers; they are awliya' of one another. The Muyassar uses the same word: your helper, believers, is Allah, His Messenger and the believers. In both, the question is whose backing a believer counts on.",
            "bn": "এখানে কেমন ওয়ালির কথা? তাবারী উত্তর দেন একটি শব্দে: নাসির, সাহায্যকারী। হে মুমিনরা, তোমাদের সাহায্যকারী কেবল আল্লাহ, তাঁর রাসূল আর সেই মুমিনরা যাদের গুণ আল্লাহ বলে দিয়েছেন। আর যে ইয়াহূদি ও নাসারাদের ওয়ালায়াত ছাড়তে তোমাদের বলা হয়েছে, তারা তোমাদের আওলিয়াও নয়, সাহায্যকারীও নয়। তারা একে অপরের আওলিয়া। মুয়াসসারও একই শব্দ নেয়: হে মুমিনরা, তোমাদের সাহায্যকারী আল্লাহ, তাঁর রাসূল আর মুমিনরা। দুজনের কাছেই প্রশ্নটা হলো, মুমিন কার সমর্থনের উপর ভরসা রাখে।"
          },
          {
            "en": "As-Sa'di explains how the three are linked. The wilayah of Allah is reached through faith and taqwa, so every believer who fears Allah is a wali of Allah; whoever is a wali of Allah is a wali of His Messenger; and the completion of that is to take as wali those whom He takes. Then he reads innama as restriction: wilayah must be confined to those named, with a clean break from the wilayah of anyone else. The verse does not merely add allies; it fixes where loyalty belongs.",
            "bn": "তিনটি নাম কীভাবে এক সুতোয় গাঁথা, সা'দী তা খুলে বলেন। আল্লাহর ওয়ালায়াত পাওয়া যায় ঈমান আর তাকওয়ার পথে। তাই যে মুমিন আল্লাহকে ভয় করে, সে আল্লাহর ওলি। যে আল্লাহর ওলি, সে তাঁর রাসূলেরও ওলি। আর এর পূর্ণতা হলো, আল্লাহ যাদের আপন করে নেন তাদেরও আপন করে নেওয়া। তারপর তিনি ইন্নামা শব্দকে পড়েন সীমা টানার শব্দ হিসেবে: ওয়ালায়াত শুধু এই কজনের মধ্যেই আটকে রাখতে হবে, অন্য সবার ওয়ালায়াত থেকে নিজেকে মুক্ত রেখে। আয়াতটি তাই নতুন মিত্র যোগ করছে না, আনুগত্যের ঠিকানা স্থির করে দিচ্ছে।"
          },
          {
            "en": "Ma'arif al-Qur'an keeps the same order. Allah alone can be the real friend, guardian and guide of a believer, at all times and in every condition, and every other relationship perishes. The bond with the Prophet ﷺ, it adds, is in reality connected with Allah, not separate from Him. The believers come third, and the verse will not leave them as a name: it says at once who they are.",
            "bn": "মাআরিফুল কুরআনও একই ক্রম ধরে রাখে। সব সময়, সব অবস্থায় মুমিনের আসল বন্ধু, অভিভাবক আর পথপ্রদর্শক হতে পারেন কেবল আল্লাহ। এর বাইরে সব সম্পর্ক একদিন ফুরিয়ে যায়। নবী ﷺ-এর সঙ্গে বন্ধনও, সে বলে, আসলে আল্লাহর সঙ্গেই জোড়া, তাঁর থেকে আলাদা কিছু নয়। মুমিনরা আসে তৃতীয় স্থানে। আর আয়াতটি তাদের শুধু একটা নাম হিসেবে ফেলে রাখে না, সঙ্গে সঙ্গে বলে দেয় তারা কারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Upward, Zakah Outward",
          "bn": "নামায রবের দিকে, যাকাত মানুষের দিকে"
        },
        "p": [
          {
            "en": "Alladhina yuqimuna as-salata wa yu'tuna az-zakata: those who establish the prayer and give the zakah. Ibn Kathir divides the two acts by whom they face. The prayer is the greatest of the pillars of Islam, and it is for Allah alone, without partner. The zakah is the right of created beings, a help for the needy among the weak and the poor. On his reading the believer worth taking as an ally has one face turned to his Lord and the other to the people around him.",
            "bn": "আল্লাযীনা ইউকীমূনাস সালাতা ওয়া ইউ'তূনায যাকাতা: যারা নামায কায়েম করে আর যাকাত দেয়। ইবন কাসীর দুটি আমলকে ভাগ করেন, কোনটি কার দিকে মুখ করে আছে তা দেখে। নামায ইসলামের স্তম্ভগুলোর মধ্যে সবচেয়ে বড়, আর তা কেবল আল্লাহর জন্য, তাঁর কোনো শরিক নেই। যাকাত সৃষ্টির হক, দুর্বল আর মিসকিনদের মধ্যে যারা অভাবী তাদের জন্য সাহায্য। তাঁর পাঠে, যে মুমিনকে মিত্র বানানো যায়, তার একটি মুখ রবের দিকে, আরেক মুখ চারপাশের মানুষের দিকে।"
          },
          {
            "en": "As-Sa'di draws the same two lines. These believers have stood by faith outwardly and inwardly, made their worship sincere to the One they worship by keeping the prayer with its conditions, obligations and completing acts, and done good to creation by giving zakah from their wealth to those entitled to it. The Muyassar adds the heart to each act: they guard the obligatory prayer, and they pay the zakah 'an rida nafs, from a willing self. Ma'arif al-Qur'an calls these the marks of true Muslims, \"not simply Muslims in name\".",
            "bn": "সা'দীও একই দুটি রেখা টানেন। এই মুমিনরা ভেতরে-বাইরে ঈমানের উপর দাঁড়িয়েছে। শর্ত, ফরজ আর পূর্ণতার আমলসহ নামায কায়েম করে তারা ইবাদতকে খাঁটি করেছে তাঁর জন্য, যাঁর তারা ইবাদত করে। আর নিজেদের সম্পদ থেকে হকদারদের যাকাত দিয়ে সৃষ্টির প্রতি সদাচরণ করেছে। মুয়াসসার প্রতিটি আমলের সঙ্গে অন্তরের কথাও জুড়ে দেয়: তারা ফরজ নামায হেফাজত করে, আর যাকাত দেয় 'আন রিদা নাফস, খুশি মনে। মাআরিফুল কুরআন এগুলোকে বলে খাঁটি মুসলমানের চিহ্ন, যারা কেবল নামে মুসলমান নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowing: A Moment or a Trait",
          "bn": "রুকু: এক মুহূর্ত, না স্বভাব"
        },
        "p": [
          {
            "en": "Then wa hum raki'un, and they are bowing. The clause can be read two ways. As a hal, a circumstantial clause hung on yu'tuna az-zakah, it would mean they give the zakah while in the bowing of prayer. As a further description, it says what kind of people they are. Ibn Kathir rejects the first. If it were so, he argues, giving zakah while bowing would be better than giving it at any other time, since the verse praises it; and no scholar of fatwa that he knows of holds that.",
            "bn": "তারপর ওয়া হুম রাকি'ঊন: আর তারা রুকুকারী। বাক্যাংশটি দুইভাবে পড়া যায়। একে যদি হাল ধরা হয়, অর্থাৎ ইউ'তূনায যাকাতের সঙ্গে জোড়া অবস্থাবাচক অংশ, তাহলে মানে দাঁড়ায়: তারা নামাযের রুকুতে থাকা অবস্থায় যাকাত দেয়। আর যদি একে বাড়তি গুণ ধরা হয়, তাহলে তা বলে দেয় তারা কেমন মানুষ। ইবন কাসীর প্রথম পাঠটি নাকচ করেন। তাঁর যুক্তি: তা-ই যদি হতো, তবে রুকুতে যাকাত দেওয়া অন্য যেকোনো সময়ের চেয়ে উত্তম হতো, কারণ আয়াত এর প্রশংসা করছে। অথচ ফতোয়া দেন এমন কোনো আলিমকে তিনি জানেন না যিনি এ কথা বলেছেন।"
          },
          {
            "en": "Several commentators take raki'un in its root sense. As-Sa'di: khadi'una lillahi dhalilun, submissive to Allah and lowly before Him. The Muyassar: and they are humble before Allah. Ma'arif al-Qur'an reports this as the view of the majority: bowing here means modesty, so that they never grow proud of their good deeds. It also records a smaller view, taken from Tafsir Mazhari, that the actual bowing of the prayer is meant, mentioned to mark out the prayer of the Muslims.",
            "bn": "কয়েকজন মুফাসসির রাকি'ঊন শব্দকে তার মূল অর্থে নেন। সা'দী বলেন: খাদি'ঊনা লিল্লাহি যালীলূন, আল্লাহর সামনে বিনীত, তাঁর কাছে নত। মুয়াসসার বলে: তারা আল্লাহর প্রতি বিনয়ী। মাআরিফুল কুরআন এটিকে অধিকাংশ মুফাসসিরের মত বলে জানায়: এখানে রুকু মানে বিনয়, যাতে নিজের নেক আমল নিয়ে তারা কখনো অহংকার না করে। সে আরেকটি কম প্রচলিত মতও উল্লেখ করে, যা তাফসীরে মাযহারী থেকে নেওয়া। সে মতে এখানে নামাযের আসল রুকুই উদ্দেশ্য, আর তার উল্লেখ মুসলমানদের নামাযকে আলাদা করে চেনাতে।"
          },
          {
            "en": "Al-Qurtubi lists further readings. One says raki'un points to voluntary prayer, after the obligatory prayer named first. Another says bowing is singled out to honour it. A third says that when the verse came down the believers were some completing their prayer and some bowing. Al-Baghawi, on the reading that ties the verse to Companions who gave up their old alliances, reports Ibn 'Abbas taking it as voluntary prayer by night and day. None of these readings makes the bowing the moment of a gift.",
            "bn": "কুরতুবী আরও কয়েকটি পাঠ তুলে ধরেন। একটি মতে রাকি'ঊন বোঝায় নফল নামায, কারণ শুরুতে যে নামাযের কথা, তা ফরজ। আরেক মতে রুকুকে আলাদা করে বলা হয়েছে তার মর্যাদা বোঝাতে। তৃতীয় মতে আয়াত নাযিলের সময় মুমিনদের কেউ নামায শেষ করছিল, কেউ ছিল রুকুতে। বাগাভী সেই পাঠের প্রসঙ্গে, যা আয়াতটিকে পুরোনো মৈত্রী ছেড়ে আসা সাহাবিদের সঙ্গে জোড়ে, ইবন আব্বাস (রাঃ)-এর মত আনেন: এখানে উদ্দেশ্য দিনরাতের নফল নামায। এর কোনো পাঠেই রুকু দান করার মুহূর্ত হয়ে ওঠে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports of What Prompted It",
          "bn": "নাযিলের প্রেক্ষাপট নিয়ে বর্ণনা"
        },
        "p": [
          {
            "en": "The commentators carry several reports about what prompted the verse, and none of them is graded sound in the texts fetched. At-Tabari, introducing it with qila, it is said, gives the account of 'Ubadah ibn as-Samit: when Banu Qaynuqa' went to war with the Prophet ﷺ, 'Ubadah renounced his alliance with them and said, I take Allah, His Messenger and the believers as allies and disown the alliance of the disbelievers. The report links the verse to his own words. The longer story belongs to 5:51.",
            "bn": "আয়াতটি কী উপলক্ষে নাযিল হলো, সে বিষয়ে মুফাসসিররা কয়েকটি বর্ণনা আনেন। যে লেখাগুলো সংগ্রহ করা হয়েছে, তার কোথাও এর একটিকেও সহীহ বলা হয়নি। তাবারী কীলা, অর্থাৎ বলা হয়, শব্দ দিয়ে শুরু করে উবাদা ইবনুস সামিত (রাঃ)-এর ঘটনা আনেন। বনু কায়নুকা যখন নবী ﷺ-এর বিরুদ্ধে যুদ্ধে নামল, উবাদা (রাঃ) তাদের সঙ্গে মৈত্রী ছিন্ন করে বললেন: আমি আল্লাহ, তাঁর রাসূল আর মুমিনদের মিত্র বানাই, আর কাফিরদের মৈত্রী থেকে মুক্ত হই। বর্ণনাটি আয়াতকে তাঁর নিজের এই কথার সঙ্গে জুড়ে দেয়। বিস্তারিত কাহিনি ৫:৫১-এর আলোচনার অংশ।"
          },
          {
            "en": "A second report, from Jabir ibn 'Abdullah, is carried by al-Qurtubi and al-Baghawi. 'Abdullah ibn Salam came to the Prophet ﷺ and said that their own people of Qurayzah and an-Nadir had cut them off and sworn not to sit with them, while the Companions' homes were too far away to sit with them. The verse came down, and he said: we are content with Allah, His Messenger and the believers as allies. Neither commentator gives it a grading.",
            "bn": "জাবির ইবন আবদুল্লাহ (রাঃ) থেকে দ্বিতীয় একটি বর্ণনা আনেন কুরতুবী ও বাগাভী। আবদুল্লাহ ইবন সালাম (রাঃ) নবী ﷺ-এর কাছে এসে জানালেন, কুরাইযা আর নাদীরের লোকেরা, যারা তাঁদেরই কওম, তাঁদের বয়কট করেছে, কসম খেয়েছে যে তাঁদের সঙ্গে আর বসবে না। আর সাহাবিদের বাড়ি এত দূরে যে তাঁদের কাছে গিয়ে বসাও সম্ভব হয় না। তখন আয়াতটি নাযিল হলো, আর তিনি বললেন: আল্লাহ, তাঁর রাসূল আর মুমিনদের অভিভাবক হিসেবে পেয়ে আমরা সন্তুষ্ট। দুই মুফাসসিরের কেউই বর্ণনাটির মান উল্লেখ করেননি।"
          },
          {
            "en": "A third set of reports links the verse to 'Ali ibn Abi Talib giving his ring to a beggar while bowing in prayer. Ibn Kathir gathers their routes and then judges them: none of them is sound at all, because of the weakness of their chains and the unknown state of their narrators. Along the way he names defects: one narrator not relied on, one link who never met Ibn 'Abbas, one transmitter who was abandoned. Ma'arif al-Qur'an calls its chain a debated issue. No commentary fetched for this verse attaches a sound hadith to it.",
            "bn": "তৃতীয় এক গুচ্ছ বর্ণনা আয়াতটিকে জুড়ে দেয় আলী ইবন আবী তালিব (রাঃ)-এর সঙ্গে: তিনি নামাযে রুকু অবস্থায় এক ভিক্ষুককে নিজের আংটি দিয়েছিলেন। ইবন কাসীর এগুলোর সনদ একত্র করে তারপর রায় দেন: সনদের দুর্বলতা আর বর্ণনাকারীদের অজ্ঞাত পরিচয়ের কারণে এর কোনোটিই মোটেও সহীহ নয়। পথে তিনি নির্দিষ্ট ত্রুটিও দেখান: একজন বর্ণনাকারীকে দলিল হিসেবে নেওয়া হয় না, একজন কখনো ইবন আব্বাস (রাঃ)-এর দেখা পাননি, আরেকজন পরিত্যক্ত। মাআরিফুল কুরআনও এর সনদকে বিতর্কিত বলে। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ali Among Those Who Believe",
          "bn": "যারা ঈমান এনেছে, আলী তাদেরই একজন"
        },
        "p": [
          {
            "en": "Who, then, are alladhina amanu? At-Tabari reports that the people of interpretation differed. Some said 'Ali ibn Abi Talib was meant. Others said all the believers were meant, and he cites as-Suddi for this: these are all the believers, with the ring report added as an aside. At-Tabari sets out both groups and, in the text fetched here, states no preference between them. He also carries Ibn 'Abbas: whoever accepts Islam has taken Allah and His Messenger as allies.",
            "bn": "তাহলে আল্লাযীনা আমানূ, যারা ঈমান এনেছে, তারা কারা? তাবারী জানান, তাফসীরকারদের মধ্যে এ নিয়ে মতভেদ হয়েছে। কেউ বলেছেন, উদ্দেশ্য আলী ইবন আবী তালিব (রাঃ)। আবার কেউ বলেছেন, উদ্দেশ্য সব মুমিন। এ মতের পক্ষে তিনি সুদ্দীর কথা আনেন: এরা সব মুমিন। আংটির বর্ণনাটি সেখানে আসে পার্শ্বকথা হিসেবে। তাবারী দুই দলের কথাই সাজিয়ে রাখেন, আর এখানে সংগৃহীত লেখায় কোনোটিকে প্রাধান্য দেন না। তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন: যে ইসলাম গ্রহণ করল, সে আল্লাহ ও তাঁর রাসূলকে ওয়ালি বানাল।"
          },
          {
            "en": "The most repeated answer comes from Abu Ja'far, Muhammad ibn 'Ali, whose lineage al-Qurtubi traces through al-Husayn to 'Ali ibn Abi Talib himself. Asked whether alladhina amanu meant 'Ali, he said: those who believe. Told that people said it came down about 'Ali, he replied: 'Ali is among those who believe. At-Tabari, Ibn Kathir, al-Baghawi and al-Qurtubi all carry it. Al-Qurtubi takes it to mean the verse is for all the believers, and quotes an-Nahhas: a clear statement, since alladhina is for a group.",
            "bn": "সবচেয়ে বেশি উদ্ধৃত জবাবটি আবু জাফর মুহাম্মাদ ইবন আলীর। কুরতুবী তাঁর বংশধারা হুসাইন (রাঃ)-এর মাধ্যমে খোদ আলী ইবন আবী তালিব (রাঃ) পর্যন্ত টেনে দেখান। তাঁকে জিজ্ঞেস করা হলো, আল্লাযীনা আমানূ বলে কি আলী (রাঃ)-কে বোঝানো হয়েছে? তিনি বললেন: যারা ঈমান এনেছে। বলা হলো, লোকে বলে আয়াতটি আলী (রাঃ)-কে নিয়ে নাযিল হয়েছে। তিনি জবাব দিলেন: আলী যারা ঈমান এনেছে তাদেরই একজন। তাবারী, ইবন কাসীর, বাগাভী ও কুরতুবী সবাই কথাটি এনেছেন। কুরতুবী এ থেকে বোঝেন, আয়াতটি সব মুমিনের জন্য। সঙ্গে নাহহাসের কথা উদ্ধৃত করেন: কথাটি স্পষ্ট, কারণ আল্লাযীনা শব্দটি দলের জন্য।"
          },
          {
            "en": "Al-Qurtubi also reports from Ibn 'Abbas one narration that the verse came down about Abu Bakr and another that it came down about 'Ali. He weighs the word zakah too: carrying it over to a ring given in charity is far-fetched, he says, because zakah comes in its own term, the obligatory alms, and yuqimuna as-salah before it means the obligatory prayer. Ma'arif al-Qur'an concludes that even if the verse is tied to an event, its wording is general and includes all the Companions and all Muslims.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন যে আয়াতটি নাযিল হয়েছে আবু বকর (রাঃ)-কে নিয়ে, আরেকটি বর্ণনায় আলী (রাঃ)-কে নিয়ে। যাকাত শব্দটিও তিনি ওজন করে দেখেন। তাঁর মতে আংটি দান করাকে যাকাত বলে ধরা দূরের ব্যাখ্যা, কারণ যাকাত আসে নিজের নির্দিষ্ট পরিভাষায়, অর্থাৎ ফরজ যাকাত। আর তার আগের ইউকীমূনাস সালাহ বলতে ফরজ নামাযই বোঝায়। মাআরিফুল কুরআনের উপসংহার: আয়াতটি কোনো ঘটনার সঙ্গে যুক্ত হলেও এর শব্দ সাধারণ, তাতে সব সাহাবি আর সব মুসলমান শামিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Bricks Holding Each Other Up",
          "bn": "একে অপরকে ধরে রাখা ইট"
        },
        "p": [
          {
            "en": "The next verse finishes the thought: whoever takes Allah, His Messenger and those who believe as allies, the party of Allah, they are the ones who prevail (5:56). Ibn Kathir sets beside it 58:21 and 58:22, where Allah has written that He and His messengers will prevail, and where those who will not love the opponents of Allah and His Messenger, even kin, are called the party of Allah. The circle in 5:55 is given a name and a promise.",
            "bn": "পরের আয়াত কথাটা শেষ করে: যে আল্লাহ, তাঁর রাসূল আর মুমিনদের ওয়ালি বানায়, সে জেনে রাখুক, আল্লাহর দলই বিজয়ী (৫:৫৬)। ইবন কাসীর এর পাশে রাখেন ৫৮:২১ ও ৫৮:২২। সেখানে আল্লাহ লিখে দিয়েছেন যে তিনি ও তাঁর রাসূলরাই বিজয়ী হবেন। আর যারা আল্লাহ ও তাঁর রাসূলের বিরোধীদের ভালোবাসে না, তারা নিজের আত্মীয় হলেও, তাদের বলা হয়েছে আল্লাহর দল। ৫:৫৫-এর বৃত্তটি এভাবে একটা নাম পায়, সঙ্গে একটা প্রতিশ্রুতিও।"
          },
          {
            "en": "A narration that no commentary fetched here attaches to this verse shows the same believers from the inside. Abu Musa reported, in Sahih al-Bukhari (481): The Prophet (ﷺ) said, \"A faithful believer to a faithful believer is like the bricks of a wall, enforcing each other.\" While (saying that) the Prophet (ﷺ) clasped his hands, by interlacing his fingers. The verse names the believers as allies of one another; the hadith shows that alliance, each holding the next in place.",
            "bn": "এখানে সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে জোড়েনি, এমন একটি বর্ণনা একই মুমিনদের ভেতর থেকে দেখায়। সহীহ বুখারীতে (৪৮১) আবু মূসা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"এক মুমিন অপর মুমিনের জন্য ইমারতের মতো, যার এক অংশ আরেক অংশকে মজবুত করে ধরে রাখে।\" এ কথা বলার সময় তিনি এক হাতের আঙুল আরেক হাতের আঙুলের ভেতর ঢুকিয়ে দেখালেন। আয়াতটি মুমিনদের একে অপরের ওয়ালি বলে পরিচয় দেয়। হাদীসটি দেখায় সেই বন্ধন দেখতে কেমন: প্রত্যেকে পাশের জনকে জায়গামতো ধরে রাখে।"
          },
          {
            "en": "One thing needs saying plainly. The verse names where a believer's loyalty belongs; it licenses nothing against any living person or community, and it removes no one's right to justice and kindness. The same surah commands justice even toward a people one dislikes (5:8), and 60:8 keeps righteousness and fairness open toward all who do not fight the believers over their faith. The verse draws a believer toward his own; it does not push anyone else away.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি জানায় মুমিনের আনুগত্যের জায়গা কোথায়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, কারও ন্যায়বিচার আর সদাচরণ পাওয়ার হকও কেড়ে নেয় না। এই সূরাই হুকুম দেয়, যে কওমকে অপছন্দ করেন তাদের প্রতিও ইনসাফ করতে (৫:৮)। আর ৬০:৮ যারা দ্বীনের কারণে মুমিনদের সঙ্গে লড়াই করে না, তাদের সবার প্রতি সদাচরণ ও ইনসাফের পথ খোলা রাখে। আয়াতটি মুমিনকে আপনজনের দিকে টানে, অন্য কাউকে দূরে ঠেলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing the Circle I Lean On",
          "bn": "যাদের উপর ভর দিই, তাদের বাছাই"
        },
        "p": [
          {
            "en": "For a reader today, the verse turns a question of loyalty into a question of company. When I am afraid, whose backing do I count on first? Allah stands first in the verse, His Messenger next, and then people, and those people are described by acts anyone can see: they pray, they give, and they are lowly before their Lord. A circle chosen by that description will pull me toward the prayer and the giving. A circle chosen for status or advantage will pull somewhere else.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি আনুগত্যের প্রশ্নকে সঙ্গীর প্রশ্নে বদলে দেয়। ভয় পেলে প্রথমে কার সমর্থনের উপর ভরসা করি? আয়াতে প্রথমে আল্লাহ, তারপর তাঁর রাসূল, তারপর মানুষ। আর সেই মানুষদের পরিচয় দেওয়া হয়েছে এমন আমল দিয়ে, যা যে কেউ চোখে দেখতে পায়: তারা নামায পড়ে, দান করে, রবের সামনে নত থাকে। এই পরিচয় দেখে যে বৃত্ত বেছে নেব, তা আমাকে নামায আর দানের দিকে টানবে। আর মর্যাদা বা সুবিধা দেখে বাছাই করা বৃত্ত টানবে অন্য কোথাও।"
          },
          {
            "en": "So the questions turn back on me. Do I choose friends for their prayer and their generosity, or for what they can do for me? Do I keep the zakah as faithfully as the prayer, as the verse joins them? When my worship goes well, does it leave me bowed or pleased with myself, given that, as Ma'arif al-Qur'an reports, most commentators read the bowing as humility? And if someone came looking for a believer to lean on, would they find in me a brick that holds the next one, or one that slips?",
            "bn": "তাই প্রশ্নগুলো ফিরে আসে আমার দিকেই। বন্ধু বাছাই করি কি তাদের নামায আর উদারতা দেখে, নাকি তারা আমার কী কাজে আসবে তা দেখে? আয়াত যখন দুটিকে একসঙ্গে বেঁধেছে, আমি কি নামাযের মতোই নিষ্ঠার সঙ্গে যাকাত দিই? ইবাদত ভালো হলে তা কি আমাকে নত করে, নাকি নিজের উপর খুশি করে, যখন মাআরিফুল কুরআনের ভাষ্যমতে অধিকাংশ মুফাসসির রুকুকে বিনয় অর্থেই পড়েছেন? আর কেউ যদি ভরসা করার মতো একজন মুমিন খুঁজতে আসে, আমার মধ্যে কি এমন ইট পাবে, যা পাশের ইটকে ধরে রাখে, নাকি এমন ইট, যা খসে পড়ে?"
          }
        ]
      }
    ]
  },
  "5:57": {
    "sections": [
      {
        "h": {
          "en": "The Ban Returns, Now Described",
          "bn": "নিষেধ ফিরে এল, এবার পরিচয়সহ"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu, la tattakhidhu: O you who have believed, do not take. The surah has said this before. Verse 5:51 forbade taking the Jews and the Christians as awliya', allies. Verses 5:52 and 5:53 described those who hurried toward them out of fear, and 5:54 to 5:56 named the believers' true allies, Allah, His Messenger and those who believe, and promised that the party of Allah prevails. Ma'arif al-Qur'an reads 5:57 as a renewed stress on the injunction of 5:51. Yet the wording here is not a plain repeat.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, লা তাত্তাখিযূ: হে ঈমানদারগণ, গ্রহণ করো না। এ কথা সূরাটি আগেও বলেছে। ৫:৫১ আয়াতে ইয়াহূদী ও নাসারাদের আওলিয়া, অর্থাৎ মিত্র বানাতে নিষেধ করা হয়েছিল। ৫:৫২ ও ৫:৫৩ আয়াতে এসেছে তাদের কথা, যারা ভয়ে তাদের দিকে ছুটে যায়। তারপর ৫:৫৪ থেকে ৫:৫৬ আয়াত মুমিনদের আসল বন্ধুদের নাম বলে দিয়েছে: আল্লাহ, তাঁর রাসূল আর ঈমানদারগণ। সঙ্গে প্রতিশ্রুতি, আল্লাহর দলই বিজয়ী হবে। মাআরিফুল কুরআনের মতে ৫:৫৭ আয়াত ৫:৫১-এর নির্দেশটিকেই নতুন করে জোর দিয়ে বলছে। তবু এখানকার শব্দগুলো নিছক পুনরাবৃত্তি নয়।"
          },
          {
            "en": "This time the object of the verb is described before it is named. The believers are not to take as allies alladhina ttakhadhu dinakum huzuwan wa-la'iban, those who took your religion as mockery and play, min alladhina utu al-kitaba min qablikum, from among those given the Scripture before you, wa-l-kuffar, and the disbelievers. Ibn Kathir says the min here explains the kind, as in 22:30, shun the filth that is the idols: it tells the reader what sort of people the mockers are. The relative clause, those who took your religion as mockery, is the hinge of the verse.",
            "bn": "এবার যাদের গ্রহণ করতে নিষেধ, নাম আসার আগেই তাদের পরিচয় এসেছে। মুমিনরা মিত্র বানাবে না আল্লাযীনাত্তাখাযূ দীনাকুম হুযুওয়ান ওয়া লা'ইবা, অর্থাৎ যারা তোমাদের দ্বীনকে ঠাট্টা ও খেলা বানিয়েছে, মিনাল্লাযীনা ঊতুল কিতাবা মিন কাবলিকুম, তোমাদের আগে যাদের কিতাব দেওয়া হয়েছে তাদের মধ্য থেকে, ওয়াল কুফফার, আর কাফিরদের। ইবন কাসীর বলেন, এখানে 'মিন' শব্দটি ধরন বুঝিয়ে দেয়, যেমন ২২:৩০ আয়াতে: মূর্তির নোংরামি থেকে দূরে থাকো। ঠাট্টাকারীরা কোন ধরনের লোক, শব্দটি তা জানিয়ে দেয়। আর আয়াতের কেন্দ্রবিন্দু হলো ওই বিশেষণটি: যারা তোমাদের দ্বীনকে ঠাট্টার বস্তু বানিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery and Play, Taken Apart",
          "bn": "ঠাট্টা আর খেলা, আলাদা করে"
        },
        "p": [
          {
            "en": "Huzuw is mockery; la'ib is play. Al-Qurtubi does not stop on the word here, noting that the meaning of huzuw was given under al-Baqarah. Ibn Kathir separates the two. Huzuw means they mock it. La'ib means they hold it to be a kind of game, in their corrupt view and their cold thinking. And what they treat this way, he says, is the best of what any doer does: the pure, firmly set laws of Islam, which contain every good of this world and the next.",
            "bn": "হুযুউ মানে ঠাট্টা, লা'ইব মানে খেলা। কুরতুবী এখানে শব্দটি নিয়ে থামেননি। তিনি বলেছেন, হুযুউ-র অর্থ সূরা বাকারায় আগেই আলোচিত হয়েছে। ইবন কাসীর দুটি শব্দকে আলাদা করে দেখান। হুযুউ মানে তারা একে উপহাস করে। লা'ইব মানে তারা একে এক রকম খেলা বলে মনে করে, তাদের বিকৃত দৃষ্টি আর শীতল চিন্তায়। তিনি আরও বলেন, এভাবে তারা যা নিয়ে তামাশা করে, তা মানুষের করা কাজের মধ্যে সবচেয়ে উত্তম: ইসলামের পবিত্র, সুদৃঢ় বিধান, যার মধ্যে দুনিয়া ও আখিরাতের সব কল্যাণ রয়েছে।"
          },
          {
            "en": "Ibn Kathir then quotes a line of verse: how many a man finds fault with a sound saying, when the flaw lies in his own sick understanding. The line moves the defect from the religion to the one laughing at it. As-Sa'di describes the same attitude in his own words: attacking the religion of the Muslims, taking it as mockery and play, holding it in contempt and making it small. Al-Muyassar keeps to plain wording: those who mock your religion and play with it.",
            "bn": "এরপর ইবন কাসীর একটি কবিতার চরণ উদ্ধৃত করেন: কত লোক সঠিক কথার দোষ ধরে, অথচ গলদটা তার নিজের অসুস্থ বোঝাপড়ায়। চরণটি দোষকে দ্বীনের ঘাড় থেকে নামিয়ে যে হাসছে তার ঘাড়ে তুলে দেয়। সা'দী একই মনোভাবের বর্ণনা দেন নিজের ভাষায়। মুসলমানদের দ্বীনের উপর আঘাত করা, একে ঠাট্টা আর খেলা বানানো, একে তুচ্ছ আর ছোট করে দেখা। মুয়াসসার সহজ কথায় বলে: যারা তোমাদের দ্বীন নিয়ে উপহাস আর খেলা করে।"
          },
          {
            "en": "Notice that the verse says dinakum, your religion. It does not say that they mocked you. The offence it names is against what the believers hold sacred, and the very next verse gives a concrete case: when you call to the prayer, they take it as mockery and play (5:58). The concern is not wounded pride. It is that what is most serious in the believers' lives has been turned into entertainment by people they might otherwise lean on.",
            "bn": "খেয়াল করুন, আয়াতে বলা হয়েছে দীনাকুম, তোমাদের দ্বীন। বলা হয়নি, তারা তোমাদের নিয়ে ঠাট্টা করেছে। আয়াত যে অপরাধের কথা বলছে, তা মুমিনদের পবিত্র বিশ্বাসের বিরুদ্ধে। পরের আয়াতেই এর একটা বাস্তব উদাহরণ আছে: তোমরা যখন সালাতের দিকে ডাকো, তারা একে ঠাট্টা আর খেলা বানায় (৫:৫৮)। তাই চিন্তার বিষয় আহত অহংকার নয়। বিষয় হলো, মুমিনের জীবনের সবচেয়ে গুরুগম্ভীর জিনিসটিকে এমন লোকেরা বিনোদন বানিয়েছে, যাদের উপর হয়তো তারা ভর দিতে চাইত।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Reports Point To",
          "bn": "বর্ণনাগুলো কাদের দিকে ইঙ্গিত করে"
        },
        "p": [
          {
            "en": "At-Tabari glosses those given the Scripture before you as the Jews and the Christians, to whom messengers came and books were sent down before our Prophet ﷺ. He then describes the mockery he has in mind. A man among these Jews would show the believers faith while staying on his disbelief, then after a short while return to disbelief openly. That, he says, was playing with the religion and mocking it, and he points to 2:14 and 2:15, where such people tell the believers we believe and tell their own devils we were only mocking.",
            "bn": "তাবারী 'তোমাদের আগে যাদের কিতাব দেওয়া হয়েছে' কথাটির ব্যাখ্যায় বলেন: ইয়াহূদী ও নাসারা, আমাদের নবী ﷺ-এর আগমনের আগে যাদের কাছে রাসূলগণ এসেছিলেন আর কিতাব নাযিল হয়েছিল। তারপর তিনি যে ঠাট্টার কথা ভাবছেন তা খুলে বলেন। এই ইয়াহূদীদের কেউ কেউ মুমিনদের সামনে ঈমান প্রকাশ করত, অথচ ভেতরে কুফরেই থেকে যেত। কিছুদিন পর আবার প্রকাশ্যে কুফরে ফিরে যেত। তাঁর মতে এটাই দ্বীন নিয়ে খেলা আর উপহাস। প্রমাণ হিসেবে তিনি ২:১৪ ও ২:১৫ আয়াতের দিকে ইশারা করেন, যেখানে এমন লোকেরা মুমিনদের বলে আমরা ঈমান এনেছি, আর নিজেদের শয়তানদের কাছে গিয়ে বলে আমরা তো শুধু ঠাট্টা করছিলাম।"
          },
          {
            "en": "At-Tabari, through a chain running via Ibn Ishaq, and al-Baghawi, without a chain, both relay from Ibn Abbas (RA) a report naming two men, Rifa'a ibn Zayd ibn at-Tabut and Suwayd ibn al-Harith, who had professed Islam and then turned hypocrite while some Muslims kept up a friendship with them. Neither commentator grades it, so it is mentioned here and nothing is built on it. Al-Qurtubi opens with another report, introduced as narrated from Ibn Abbas, about Jews and idolaters laughing at the Muslims as they prostrated. It too carries no grading.",
            "bn": "তাবারী ইবন ইসহাকের মধ্য দিয়ে যাওয়া সনদে, আর বাগাভী সনদ ছাড়াই, ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন। তাতে দুজন লোকের নাম আছে, রিফাআ ইবন যায়দ ইবন তাবূত ও সুওয়াইদ ইবন হারিস। তারা ইসলাম প্রকাশ করেছিল, পরে মুনাফিক হয়ে যায়, আর কিছু মুসলমান তখনো তাদের সঙ্গে বন্ধুত্ব রেখেছিল। দুই মুফাসসিরের কেউই এর মান উল্লেখ করেননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। কুরতুবী শুরু করেন আরেকটি বর্ণনা দিয়ে, যা 'ইবন আব্বাস থেকে বর্ণিত' বলে এনেছেন: মুসলমানরা সিজদায় গেলে কিছু ইয়াহূদী ও মুশরিক হাসাহাসি করত। এরও কোনো মান উল্লেখ নেই।"
          },
          {
            "en": "No commentary fetched for this verse attaches a sound hadith to it. The hadith Ibn Kathir quotes nearby, about Shaytan fleeing the call to prayer, belongs to his treatment of 5:58, as does the story of a man in Madinah that Ma'arif al-Qur'an relays; both are left to that verse. The quieter figure who says we believe and leaves as he came is the subject of 5:61.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর কাছাকাছি যে হাদীসটি আনেন, আযান শুনে শয়তানের পালানোর কথা, সেটি তাঁর ৫:৫৮ আয়াতের আলোচনার অংশ। মাআরিফুল কুরআন মদীনার এক লোকের যে ঘটনা বলে, সেটিও ওই আয়াতের। দুটোই সেখানকার জন্য রেখে দেওয়া হলো। আর যে লোক চুপচাপ এসে বলে আমরা ঈমান এনেছি, তারপর যেমন এসেছিল তেমনই ফিরে যায়, তার কথা ৫:৬১ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Kuffar, Read Two Ways",
          "bn": "আল-কুফফার: দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "One word in the verse carries two recognised readings. Some readers say wa-l-kuffari, in the genitive, so that it joins the phrase before it: from among those given the Scripture, and from among the disbelievers. Al-Qurtubi names Abu Amr and al-Kisa'i for this reading, al-Baghawi names the people of Basra and al-Kisa'i, and at-Tabari says a group from the Hijaz, Basra and Kufa read it so. Al-Qurtubi relays from al-Kisa'i, and at-Tabari reports as having reached him, that the reading of Ubayy ibn Ka'b (RA) was wa-min al-kuffar, and from the disbelievers.",
            "bn": "আয়াতের একটি শব্দে দুটি স্বীকৃত পাঠ আছে। কিছু কারী পড়েন ওয়াল কুফফারি, যের দিয়ে। তখন শব্দটি আগের অংশের সঙ্গে জুড়ে যায়: যাদের কিতাব দেওয়া হয়েছে তাদের মধ্য থেকে এবং কাফিরদের মধ্য থেকে। কুরতুবী এই পাঠের জন্য আবু আমর ও কিসাঈর নাম বলেন। বাগাভী বলেন বসরার লোকেরা ও কিসাঈ। আর তাবারী বলেন, হিজায, বসরা ও কূফার একদল কারী এভাবে পড়েছেন। কুরতুবী কিসাঈ থেকে জানান, আর তাবারীও বলেন তাঁর কাছে এমন খবর পৌঁছেছে যে, উবাই ইবন কা'ব (রাঃ)-এর পাঠে ছিল ওয়া মিনাল কুফফার, অর্থাৎ এবং কাফিরদের মধ্য থেকে।"
          },
          {
            "en": "Others read wa-l-kuffara, in the accusative, joined to the first object of the verb: do not take those who mocked, nor the disbelievers, as allies. At-Tabari attributes this to the general body of the readers of Madinah and Kufa. Al-Qurtubi spells out what changes. With the accusative, the ones described as mocking are the People of the Book alone, and the disbelievers are a second group the believers must not take as allies. With the genitive, both groups are described as mocking. He relays that an-Nahhas found the accusative clearer.",
            "bn": "অন্যরা পড়েন ওয়াল কুফফারা, যবর দিয়ে। তখন শব্দটি ক্রিয়ার প্রথম কর্মের সঙ্গে যুক্ত হয়: যারা ঠাট্টা করেছে তাদের এবং কাফিরদেরও মিত্র বানিয়ো না। তাবারী এই পাঠকে মদীনা ও কূফার অধিকাংশ কারীর পাঠ বলে উল্লেখ করেন। কী বদলায়, কুরতুবী তা খুলে বলেন। যবরের পাঠে ঠাট্টাকারী বলে বর্ণিত হয় কেবল আহলে কিতাব। কাফিররা তখন আলাদা আরেক দল, যাদের মিত্র বানানো নিষেধ। যেরের পাঠে দুই দলকেই ঠাট্টাকারী বলা হয়। কুরতুবী আরও জানান, নাহহাসের কাছে যবরের পাঠ বেশি স্পষ্ট।"
          },
          {
            "en": "He also relays Makki: were it not for the general agreement on the accusative, he would have chosen the genitive, for its strength in grammar and in meaning and its nearness to the word it joins. At-Tabari settles it differently. Both, he says, are sound readings that agree in meaning, each read by learned reciters, so whoever reads either is right. His reason: forbidding the believers one ally from among the disbelievers forbids taking them all, and forbidding them all forbids taking any one. The views are left side by side here.",
            "bn": "তিনি মাক্কীর মতও আনেন। সবাই যবরের পাঠে একমত না হলে মাক্কী যেরের পাঠই বেছে নিতেন, কারণ ব্যাকরণে ও অর্থে তা মজবুত, আর যে শব্দের সঙ্গে জুড়েছে তার কাছাকাছি। তাবারী বিষয়টি অন্যভাবে মীমাংসা করেন। তাঁর মতে দুটোই সঠিক পাঠ, অর্থও এক, আর প্রত্যেকটিই বিজ্ঞ কারীরা পড়েছেন। তাই যে কোনোটি পড়লেই ঠিক। তাঁর যুক্তি হলো, কাফিরদের একজনকেও মিত্র বানাতে নিষেধ করা মানে সবাইকে মিত্র বানাতে নিষেধ। আবার সবাইকে নিষেধ করা মানে যে কোনো একজনকেও নিষেধ। মতগুলো এখানে পাশাপাশি রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Idolaters, Named Apart",
          "bn": "মুশরিকদের আলাদা উল্লেখ"
        },
        "p": [
          {
            "en": "Who are al-kuffar here, when the People of the Book have already been named? At-Tabari answers: the idolaters, the worshippers of idols. Allah forbade the believers, he says, to take as allies in place of the believers any of the People of the Book, the idol-worshippers or the rest of the people of disbelief. He supports this with a report that Ibn Mas'ud (RA) read: from among those given the Scripture before you, and from among those who associated partners. Ibn Kathir relays the same through Ibn Jarir. At-Tabari cites it to confirm an interpretation, and it serves here only in that role.",
            "bn": "আহলে কিতাবের কথা আগেই এসে গেছে, তাহলে এখানে আল-কুফফার কারা? তাবারীর উত্তর: মুশরিকরা, যারা মূর্তিপূজা করত। তাঁর ভাষায়, আল্লাহ মুমিনদের নিষেধ করেছেন মুমিনদের বাদ দিয়ে আহলে কিতাব, মূর্তিপূজারি বা অন্য যে কোনো কাফিরকে মিত্র বানাতে। এর সমর্থনে তিনি একটি বর্ণনা আনেন যে ইবন মাসউদ (রাঃ) পড়তেন: তোমাদের আগে যাদের কিতাব দেওয়া হয়েছে তাদের মধ্য থেকে এবং যারা শিরক করেছে তাদের মধ্য থেকে। ইবন কাসীরও ইবন জারীরের সূত্রে একই কথা আনেন। তাবারী এটি এনেছেন একটি ব্যাখ্যা নিশ্চিত করতে, আর এখানেও এর ভূমিকা শুধু ততটুকুই।"
          },
          {
            "en": "Al-Qurtubi gives a reason for naming the two separately: the idolaters are all disbelievers, but the word kuffar is mostly used of the idolaters, and so the People of the Book are mentioned apart from them. Ma'arif al-Qur'an relays Abu Hayyan in al-Bahr al-Muhit to similar effect: the People of the Book were already included under the word kuffar and are named here in particular. Al-Qurtubi also records, under the words it is said, a different view: the meaning is the idolaters and the hypocrites, on the evidence of their words, we are only mocking.",
            "bn": "দুই দলকে আলাদা করে উল্লেখ করার একটা কারণ কুরতুবী দেখান। মুশরিকরা সবাই কাফির ঠিকই, কিন্তু 'কুফফার' শব্দটি সাধারণত মুশরিকদের বেলাতেই ব্যবহার হয়। তাই আহলে কিতাবের কথা তাদের থেকে আলাদা করে বলা হয়েছে। মাআরিফুল কুরআন আবু হাইয়ানের আল-বাহরুল মুহীত থেকে প্রায় একই কথা আনে: আহলে কিতাব কুফফার শব্দের ভেতরেই পড়ে, তবু এখানে তাদের বিশেষভাবে উল্লেখ করা হয়েছে। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মতও লিখে রাখেন: এখানে উদ্দেশ্য মুশরিক ও মুনাফিকরা, কারণ তাদেরই কথা ছিল, আমরা তো শুধু ঠাট্টা করছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Awliya', and Why Not These",
          "bn": "আওলিয়া, আর কেন এরা নয়"
        },
        "p": [
          {
            "en": "What is forbidden is taking them as awliya'. At-Tabari glosses the word as supporters, brothers or sworn confederates, and gives the reason in the verse's own setting: they spare no effort to bring you harm, even while they show you affection and friendship. After the report from Ibn Abbas he restates it. Allah forbade affection with them and close friendship, holding to their alliance and counting on them as allies, and told the believers that these people would not stop harming them and attacking their religion.",
            "bn": "নিষেধ হলো তাদের আওলিয়া বানানো। তাবারী শব্দটির অর্থ বলেন সাহায্যকারী, ভাই বা চুক্তিবদ্ধ মিত্র। কারণটাও তিনি আয়াতের প্রেক্ষাপটেই দেন: তারা তোমাদের ক্ষতি করতে কোনো চেষ্টা বাকি রাখে না, যদিও বাইরে ভালোবাসা আর বন্ধুত্ব দেখায়। ইবন আব্বাসের বর্ণনার পর তিনি কথাটি আবার বলেন। আল্লাহ তাদের সঙ্গে প্রীতি আর অন্তরঙ্গ বন্ধুত্ব রাখতে, তাদের মৈত্রী আঁকড়ে ধরতে আর তাদের মিত্র বলে ভরসা করতে নিষেধ করেছেন। তিনি মুমিনদের জানিয়ে দিয়েছেন, এরা তাদের ক্ষতি করা আর তাদের দ্বীনে আঘাত করা থামাবে না।"
          },
          {
            "en": "As-Sa'di describes the forbidden closeness in practical terms: loving them and taking them as patrons, revealing to them the secrets of the believers, and helping them in matters that harm Islam and the Muslims. He ties it to the mockery itself, their attacks on the Muslims' religion and their contempt for it. This is the same line drawn at 5:51, where the forbidden thing is siding with others against the believers, and at 5:55, where wali means the one whose backing a person relies on. Those articles carry the fuller discussion.",
            "bn": "নিষিদ্ধ ঘনিষ্ঠতা কেমন, সা'দী তা বাস্তব ভাষায় বলেন। তাদের ভালোবাসা আর অভিভাবক বানানো, মুমিনদের গোপন কথা তাদের কাছে ফাঁস করা, আর এমন কাজে তাদের সাহায্য করা যা ইসলাম ও মুসলমানদের ক্ষতি করে। তিনি এর কারণ জুড়ে দেন ঠাট্টার সঙ্গেই: মুসলমানদের দ্বীনের উপর তাদের আঘাত আর দ্বীনকে তুচ্ছ করা। ৫:৫১ আয়াতেও একই সীমারেখা টানা হয়েছে, যেখানে নিষেধ হলো মুমিনদের বিরুদ্ধে অন্যদের পক্ষ নেওয়া। ৫:৫৫ আয়াতেও, যেখানে ওয়ালী মানে যার সমর্থনের উপর মানুষ ভর দেয়। বিস্তারিত আলোচনা ওই দুই আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Allah, If You Believe",
          "bn": "ঈমান থাকলে আল্লাহকে ভয়"
        },
        "p": [
          {
            "en": "The verse ends: wa-ttaqu llaha in kuntum mu'minin, and fear Allah if you are believers. At-Tabari reads it as fear of Allah in this very matter. Fear Him lest you take as allies and helpers those who made your religion mockery and play, and dread His punishment if you do it after He has warned you against it, if you truly believe in Allah and accept His threat against disobedience. Read this way, the condition is a summons rather than an accusation: it names what faith, taken seriously, will produce.",
            "bn": "আয়াতের শেষ কথা: ওয়াত্তাকুল্লাহা ইন কুনতুম মু'মিনীন, আর আল্লাহকে ভয় করো যদি তোমরা মুমিন হও। তাবারী একে এই নির্দিষ্ট বিষয়েই আল্লাহর ভয় হিসেবে পড়েন। যারা তোমাদের দ্বীনকে ঠাট্টা আর খেলা বানিয়েছে, তাদের মিত্র ও সাহায্যকারী বানানোর ব্যাপারে আল্লাহকে ভয় করো। তিনি আগেই সাবধান করে দেওয়ার পরও যদি তা করো, তবে তাঁর শাস্তিকে ডরাও, যদি সত্যিই আল্লাহর উপর ঈমান রাখো আর নাফরমানির ব্যাপারে তাঁর হুঁশিয়ারি বিশ্বাস করো। এভাবে পড়লে শর্তটি অভিযোগ নয়, বরং আহ্বান। ঈমানকে গুরুত্ব দিলে তা কী ফল দেয়, শর্তটি সেটাই বলে দেয়।"
          },
          {
            "en": "Ibn Kathir gives the same sense: fear Allah, and do not take these enemies of you and of your religion as allies, if you believe in the law of Allah that they took as mockery and play. He sets beside it 3:28, where the believers are told not to take the disbelievers as allies in place of the believers, except to guard themselves against a real danger from them. The closing condition ties the prohibition back to the address that opened the verse: O you who have believed.",
            "bn": "ইবন কাসীরও একই অর্থ দেন: আল্লাহকে ভয় করো, তোমাদের ও তোমাদের দ্বীনের এই শত্রুদের মিত্র বানিয়ো না, যদি আল্লাহর সেই শরীয়তে ঈমান রাখো, যাকে তারা ঠাট্টা আর খেলা বানিয়েছে। এর পাশে তিনি ৩:২৮ আয়াত রাখেন। সেখানে মুমিনদের বলা হয়েছে, মুমিনদের বাদ দিয়ে কাফিরদের মিত্র বানাবে না, তবে তাদের দিক থেকে সত্যিকারের বিপদ থেকে আত্মরক্ষার ক্ষেত্র আলাদা। শেষের শর্তটি নিষেধাজ্ঞাকে ফিরিয়ে নেয় আয়াতের শুরুর সম্বোধনে: হে ঈমানদারগণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Justice Owed, Company Chosen",
          "bn": "ইনসাফ সবার পাওনা, সঙ্গ বেছে নেওয়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse ties its prohibition to a description: those who took the believers' religion as mockery and play. It forbids alliance with them. It does not forbid justice, courtesy, trade or ordinary kindness, and this same surah commands justice even toward a people one dislikes (5:8). It is no call to hostility toward Jews, Christians or anyone else living today, and it carries no present-day political programme. It describes the situation it describes, and it licenses nothing against any living person or community.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত তার নিষেধকে একটি পরিচয়ের সঙ্গে বেঁধে দিয়েছে: যারা মুমিনদের দ্বীনকে ঠাট্টা আর খেলা বানিয়েছে। নিষেধ তাদের সঙ্গে মৈত্রীর। ইনসাফ, ভদ্রতা, লেনদেন বা সাধারণ সদাচরণ এতে নিষিদ্ধ নয়। এই সূরাই তো অপছন্দের কোনো জাতির প্রতিও ইনসাফ করতে আদেশ দিয়েছে (৫:৮)। আজকের ইয়াহূদী, খ্রিস্টান বা অন্য কারও প্রতি শত্রুতার ডাক এ আয়াতে নেই, বর্তমান কালের কোনো রাজনৈতিক কর্মসূচিও নেই। আয়াত যে অবস্থার বর্ণনা দেয়, শুধু সেটাই দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          },
          {
            "en": "What remains for the reader is a question about company and about himself. Where the religion is the joke in a room, the pull to laugh along so as to belong is real, and leaning on such company for approval is the first step toward the closeness the verse names. Ibn Kathir's line of poetry cuts the other way too. A believer who rushes through his prayer as a chore to finish has begun, in a small way, to treat the best of deeds as play. Fear Allah, if you are believers, is addressed to him first.",
            "bn": "পাঠকের জন্য যা থাকে, তা হলো সঙ্গ আর নিজেকে নিয়ে একটা প্রশ্ন। যে আসরে দ্বীন হাসির খোরাক, সেখানে দলে মিশে থাকতে হেসে ফেলার টান সত্যিই থাকে। আর অনুমোদনের জন্য এমন সঙ্গের উপর ভর দেওয়াই আয়াতে বলা ঘনিষ্ঠতার প্রথম ধাপ। ইবন কাসীরের কবিতার চরণটি উল্টো দিকেও কাটে। যে মুমিন নামাজকে কোনোমতে সেরে ফেলার কাজ বানিয়ে তাড়াহুড়া করে, সে অল্প হলেও সবচেয়ে উত্তম আমলকে খেলা বানাতে শুরু করেছে। আল্লাহকে ভয় করো যদি তোমরা মুমিন হও, এ ডাক প্রথমে তারই জন্য।"
          }
        ]
      }
    ]
  },
  "5:60": {
    "sections": [
      {
        "h": {
          "en": "The Reply to a Resentment",
          "bn": "রাগের জবাব"
        },
        "p": [
          {
            "en": "The verse is the second of two that begin with qul, say. 5:57 told the believers not to take as allies those who make their religion a mockery and a game, and 5:58 gave the example: when you call to prayer, they take it in ridicule. 5:59 then puts a question into the Prophet's ﷺ mouth: do you resent us for anything except that we believe in Allah and what was revealed to us and before us? 5:60 continues the same speech with a second question, and the tone changes from asking to informing.",
            "bn": "কুল, অর্থাৎ বলো, দিয়ে শুরু হওয়া দুটি আয়াতের এটি দ্বিতীয়টি। ৫:৫৭ আয়াত মুমিনদের বলেছে, যারা তোমাদের দ্বীনকে ঠাট্টা ও খেলা বানায়, তাদের বন্ধু বানিও না। ৫:৫৮ আয়াত উদাহরণ দিয়েছে: তোমরা নামাজের আজান দিলে তারা তা নিয়ে তামাশা করে। তারপর ৫:৫৯ আয়াত নবী ﷺ-এর মুখে একটি প্রশ্ন তুলে দেয়: আমরা আল্লাহর প্রতি আর আমাদের প্রতি ও আমাদের আগে যা নাজিল হয়েছে তার প্রতি ঈমান এনেছি, এ ছাড়া আমাদের ওপর তোমাদের রাগ কিসের? ৫:৬০ আয়াত সেই একই কথার ধারা টেনে দ্বিতীয় একটি প্রশ্ন করে। আর সুর বদলে যায়, জিজ্ঞাসা থেকে জানিয়ে দেওয়ায়।"
          },
          {
            "en": "After it, 5:61 turns to those who come saying we believe while entering and leaving with disbelief, 5:62 sees many of them hastening into sin, and 5:63 asks why their rabbis and scholars do not stop them. No occasion of revelation is established for 5:60 on its own. It belongs to the surah's long address to the People of the Scripture in Madinah, and its work is fixed by 5:59: a people had mocked the believers' faith, and the verse answers by describing what deserves mockery and what does not.",
            "bn": "এরপর ৫:৬১ আয়াত ফেরে তাদের দিকে, যারা এসে বলে আমরা ঈমান এনেছি, অথচ ঢোকে কুফর নিয়ে, বেরোয় কুফর নিয়ে। ৫:৬২ আয়াত তাদের অনেককে দেখে গুনাহের দিকে ছুটতে, আর ৫:৬৩ আয়াত প্রশ্ন করে, তাদের রব্বানি ও আলেমরা কেন তাদের থামায় না। ৫:৬০ আয়াতের নিজস্ব কোনো প্রতিষ্ঠিত শানে নুজুল নেই। মদিনায় আহলে কিতাবের উদ্দেশে সূরার যে দীর্ঘ ভাষণ, এটি তারই অংশ। আয়াতটি কী কাজ করছে, তা বোঝা যায় ৫:৫৯ আয়াত থেকে: একদল মানুষ মুমিনদের ঈমান নিয়ে ঠাট্টা করেছিল, আর আয়াত জবাবে দেখিয়ে দেয়, আসলে ঠাট্টার যোগ্য কী, আর কী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recompense, Curse, Anger, Taghut",
          "bn": "প্রতিফল, লানত, রাগ, তাগুত"
        },
        "p": [
          {
            "en": "Bi-sharrin min dhalika mathubatan: of something worse than that, as a recompense. Mathubah is from th-w-b, to return, and it usually names a good return, the reward that comes back to a person for what he did. Here it is used for a penalty, and the commentators note that a word of reward placed over a punishment sharpens the sentence. Then two verbs about Allah: la'anahu, He cursed him, from l-'-n, to drive far from mercy, and ghadiba 'alayhi, He was angry with him. These are the two conditions the verse names first, before any transformation.",
            "bn": "বিশাররিম মিন যালিকা মাসূবাহ: এর চেয়ে খারাপ কিছুর, প্রতিফল হিসেবে। মাসূবাহ শব্দটি স-ও-ব মূল থেকে, যার মানে ফিরে আসা। সাধারণত এটি ভালো প্রতিদানকে বোঝায়, মানুষ যা করেছে তার বদলে যা তার কাছে ফিরে আসে। এখানে শব্দটি শাস্তির জন্য ব্যবহার হয়েছে। মুফাসসিররা লক্ষ করেন, শাস্তির ওপর পুরস্কারের শব্দ বসালে বাক্য আরও ধারালো হয়। তারপর আল্লাহ সম্পর্কে দুটি ক্রিয়া: লাআনাহু, তিনি তাকে লানত করেছেন, ল-আ-ন মূল থেকে, যার মানে রহমত থেকে দূরে ঠেলে দেওয়া। আর গাদিবা আলাইহি, তিনি তার ওপর রাগ করেছেন। আয়াত প্রথমে এই দুই অবস্থার নাম নেয়, কোনো রূপান্তরের আগেই।"
          },
          {
            "en": "Wa ja'ala minhumu al-qiradata wa al-khanazir: and made of them the apes and the pigs. Minhum, of them, is partitive: some of them, not all, exactly as 2:65 restricts the sentence to those who transgressed among you. Then wa 'abada at-taghut. Taghut is from t-gh-y, to overflow one's bounds, the root that gives tughyan, transgression, in 5:64. It names whatever is served in Allah's place. The word is read two ways: 'abada, a verb, they worshipped taghut, and 'abuda, an intensive noun, slaves of taghut. The app's English renders the noun and its Bengali the verb.",
            "bn": "ওয়া জাআলা মিনহুমুল কিরাদাতা ওয়াল খানাযীর: আর তাদের মধ্য থেকে বানিয়েছেন বানর ও শূকর। মিনহুম, তাদের মধ্য থেকে, এখানে অংশ বোঝায়: তাদের কেউ কেউ, সবাই নয়। ঠিক যেমন ২:৬৫ আয়াত কথাটা সীমিত রাখে শুধু তাদের মধ্যে, তোমাদের মধ্যে যারা সীমা ছাড়িয়েছিল। তারপর ওয়া আবাদাত তাগূত। তাগুত শব্দটি ত-গ-য় মূল থেকে, যার মানে নিজের সীমা ছাপিয়ে যাওয়া। এই মূল থেকেই ৫:৬৪ আয়াতের তুগইয়ান, সীমালঙ্ঘন। আল্লাহর জায়গায় যার গোলামি করা হয়, তাগুত তারই নাম। শব্দটি দুইভাবে পড়া হয়: আবাদা, ক্রিয়া, তারা তাগুতের ইবাদত করেছে; আর আবুদা, জোরালো বিশেষ্য, তাগুতের গোলাম। এই অ্যাপের ইংরেজি অনুবাদ বিশেষ্যটি নিয়েছে, বাংলা অনুবাদ নিয়েছে ক্রিয়াটি।"
          },
          {
            "en": "The verse ends on two comparatives: ula'ika sharrun makanan, those are worse in position, and adallu 'an sawa' as-sabil, further astray from the even road. Sawa' means the level middle of a thing, so sawa' as-sabil is the road's true centre, not its edges. The phrase closes 2:108 and 5:12 as well, and 5:77 uses it of those who strayed and led many astray. The comparatives answer the shape of 5:59: you say we are blameworthy; here is what blameworthy actually looks like, and it is worse than anything you have pointed at.",
            "bn": "আয়াত শেষ হয় দুটি তুলনাবাচক শব্দে: উলাইকা শাররুম মাকানা, তারা অবস্থানে আরও খারাপ, আর আদাল্লু আন সাওয়াইস সাবীল, সোজা পথ থেকে আরও দূরে। সাওয়া মানে কোনো জিনিসের সমতল মধ্যভাগ। তাই সাওয়াউস সাবীল হলো পথের আসল মাঝখান, তার কিনারা নয়। এই বাক্যাংশ দিয়েই শেষ হয় ২:১০৮ ও ৫:১২ আয়াত, আর ৫:৭৭ আয়াত এটি ব্যবহার করে তাদের সম্পর্কে, যারা নিজেরা পথ হারিয়েছে আর অনেককে পথভ্রষ্ট করেছে। তুলনাগুলো ৫:৫৯ আয়াতের গড়নের জবাব দেয়: তোমরা বলছ আমরা নিন্দার যোগ্য; এই দেখো নিন্দার যোগ্য আসলে কেমন হয়, আর তোমরা যা কিছুর দিকে আঙুল তুলেছ, এ তার চেয়েও খারাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "As the Commentators Tell It",
          "bn": "মুফাসসিররা যেভাবে বলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the whole verse as a reply. The Prophet ﷺ is told to say: shall I tell you of a people worse with Allah on the Day of Resurrection than what you think of us? They are you, with these marks. On the apes, he refers back to what he set out at 2:65 and forward to 7:166, and he adds a note on the comparative: more astray does not mean the other side is less astray. It means the People of the Scripture are far astray, as 25:24 calls Paradise a better settlement without granting the Fire any goodness at all.",
            "bn": "ইবনে কাসীর গোটা আয়াতকে পড়েন একটি জবাব হিসেবে। নবী ﷺ-কে বলতে বলা হচ্ছে: আমাদের সম্পর্কে তোমরা যা ভাবো, কিয়ামতের দিন আল্লাহর কাছে তার চেয়েও খারাপ কারা, তা কি তোমাদের জানাব? তারা তোমরাই, এই চিহ্নগুলোসহ। বানরের প্রসঙ্গে তিনি পাঠককে ফিরিয়ে নেন ২:৬৫ আয়াতের আলোচনায়, যা সেখানে লিখে এসেছেন, আর সামনের ৭:১৬৬ আয়াতের দিকেও ইশারা করেন। তুলনার শব্দটি নিয়ে তিনি একটি কথা যোগ করেন: বেশি পথভ্রষ্ট মানে এই নয় যে অন্য পক্ষ কম পথভ্রষ্ট। মানে হলো আহলে কিতাব অনেক দূরে সরে গেছে। যেমন ২৫:২৪ আয়াত জান্নাতকে বলে উত্তম বাসস্থান, অথচ জাহান্নামকে এতটুকু ভালো বলে স্বীকার করে না।"
          },
          {
            "en": "At-Tabari relates from the early scholars that the apes are the people of the Sabbath whose story 2:65 assumes and 7:163 tells, and he records more than one account of the pigs, none of which the Quran itself gives. He does not choose between them, and neither should a reader; the verse names the sentence and withholds the story. Al-Qurtubi discusses the two readings of 'abada at length, and takes the reading of the noun to describe people whose service to taghut had become a settled state, which is why the app's two translations can differ and both be faithful.",
            "bn": "তাবারী আগের যুগের আলেমদের থেকে বর্ণনা করেন, বানর হলো সাবত বা শনিবারের সেই লোকেরা, যাদের কাহিনি ২:৬৫ আয়াত ধরে নেয় আর ৭:১৬৩ আয়াত শোনায়। শূকর নিয়ে তিনি একাধিক বর্ণনা উল্লেখ করেন, যার কোনোটিই কুরআন নিজে দেয় না। তিনি এগুলোর কোনোটি বেছে নেন না, পাঠকেরও নেওয়া উচিত নয়। আয়াত শাস্তির নাম বলে, কাহিনিটা বলে না। কুরতুবী আবাদা শব্দের দুই পাঠ নিয়ে বিস্তারিত আলোচনা করেন। তাঁর মতে বিশেষ্যের পাঠ এমন লোকদের বোঝায়, তাগুতের গোলামি যাদের স্থায়ী অবস্থা হয়ে গেছে। এ কারণেই এই অ্যাপের দুই অনুবাদ আলাদা হয়েও দুটোই বিশ্বস্ত থাকতে পারে।"
          },
          {
            "en": "As-Sa'di draws out the logic. The mockers had made faith itself the ground of their resentment, so the verse does not defend faith; it describes the mockers' own condition and asks which of the two deserves resentment. The description is built from what Allah did, cursed, was angry, made of them, and from what they did, served taghut. Both sides of the account are given. A reader who notices that the verse never names a nation, only a set of marks, has understood why the commentators treat it as a mirror and not as a slur.",
            "bn": "সা'দী যুক্তিটা খুলে দেখান। ঠাট্টাকারীরা ঈমানকেই তাদের রাগের কারণ বানিয়েছিল। তাই আয়াত ঈমানের পক্ষে সাফাই গায় না। বরং ঠাট্টাকারীদের নিজেদের অবস্থা তুলে ধরে প্রশ্ন রাখে, দুই পক্ষের কোনটি রাগের যোগ্য। এই বর্ণনার এক দিকে আল্লাহর কাজ: তিনি লানত করেছেন, রাগ করেছেন, তাদের মধ্য থেকে বানিয়েছেন। অন্য দিকে তাদের নিজেদের কাজ: তাগুতের গোলামি। হিসাবের দুই দিকই দেওয়া আছে। যে পাঠক খেয়াল করেন, আয়াত কোনো জাতির নাম নেয় না, শুধু কয়েকটা চিহ্ন বলে, তিনি বুঝে গেছেন মুফাসসিররা কেন একে আয়না হিসেবে দেখেন, গালি হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Prophet ﷺ Said of the Apes",
          "bn": "বানর নিয়ে নবী ﷺ যা বলেছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this verse the same narration he cites at 2:65. Sahih Muslim 2663 records from Abdullah ibn Mas'ud (RA) that the Prophet ﷺ was asked whether the apes and pigs were from those who had been transformed, and he said: 'Allah did not destroy a people, or punish a people, and then make offspring for them; the apes and pigs existed before that.' The transformed left no line. The animals a person sees are creation, not the remnant of a punishment.",
            "bn": "২:৬৫ আয়াতে ইবনে কাসীর যে বর্ণনা এনেছেন, এই আয়াতেও তিনি সেটিই যুক্ত করেন। সহীহ মুসলিম ২৬৬৩, আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে: নবী ﷺ-কে জিজ্ঞেস করা হয়েছিল, বানর আর শূকর কি সেই রূপান্তরিত লোকদেরই বংশ? তিনি বললেন: 'আল্লাহ কোনো কওমকে ধ্বংস করে বা শাস্তি দিয়ে তারপর তাদের বংশ টিকিয়ে রাখেননি; বানর ও শূকর তার আগে থেকেই ছিল।' রূপান্তরিতদের কোনো বংশ থাকেনি। আজ মানুষ যে প্রাণীগুলো দেখে, সেগুলো আল্লাহর সৃষ্টি, কোনো শাস্তির অবশেষ নয়।"
          },
          {
            "en": "The narration is worth carrying for what it refuses as much as for what it says. It was an opening for a story, and the Prophet ﷺ answered the question asked and told no story. That is the proportion of 5:60 itself: a sentence and its marks, and nothing to feed the imagination. There is no other sound hadith attached to this verse by the classical tafsir, and the slot is not filled here with a weaker one. What the reader needs is the one fact the Sahih gives, that the punishment ended with those it fell on.",
            "bn": "এই বর্ণনা মনে রাখার মতো। এটি যা বলে, তার জন্য যতটা, যা বলতে রাজি হয় না, তার জন্যও ততটা। প্রশ্নটা দিয়ে একটা গল্প শুরু করা যেত, কিন্তু নবী ﷺ শুধু প্রশ্নের জবাবটুকু দিলেন, কোনো গল্প বললেন না। ৫:৬০ আয়াতেরও মাপ এটাই: শাস্তির কথা আর তার চিহ্নগুলো, কল্পনার খোরাক জোগানোর মতো কিছু নেই। প্রাচীন তাফসীরগ্রন্থগুলো এই আয়াতের সঙ্গে আর কোনো সহীহ হাদিস জুড়ে দেয়নি, আর সেই ফাঁক এখানে কোনো দুর্বল বর্ণনা দিয়ে ভরানো হয়নি। পাঠকের দরকার শুধু সেই একটি তথ্য, যা সহীহ হাদিসটি দেয়: শাস্তি যাদের ওপর পড়েছিল, তাদের সঙ্গেই তা শেষ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sabbath, Taghut and the Fatihah",
          "bn": "শনিবার, তাগুত ও ফাতিহা"
        },
        "p": [
          {
            "en": "2:65 is the verse this one assumes: you certainly knew those who transgressed among you on the Sabbath, and We said to them, be apes, despised. 7:166 repeats the sentence in the same words at the end of the town-by-the-sea account. 4:47 shows the event being cited in Madinah as a live warning, before We curse them as We cursed the Sabbath-breakers. Those three verses supply the story, the restriction to some of them, and the precedent that 5:60 draws on without retelling.",
            "bn": "এই আয়াতের পেছনে আছে ২:৬৫ আয়াত: তোমরা তো জানোই, তোমাদের মধ্যে যারা শনিবারে সীমা ছাড়িয়েছিল, আমি তাদের বলেছিলাম, ঘৃণিত বানর হয়ে যাও। ৭:১৬৬ আয়াত সমুদ্রতীরের জনপদের কাহিনির শেষে একই শব্দে সেই শাস্তির কথা আবার বলে। ৪:৪৭ আয়াত দেখায়, মদিনাতেও ঘটনাটি জীবন্ত সাবধানবাণী হিসেবে তোলা হতো: শনিবারওয়ালাদের যেমন লানত করেছিলাম, তেমনি তাদের লানত করার আগেই। এই তিন আয়াত থেকেই আসে কাহিনিটা, শাস্তি যে কেবল কিছু লোকের ওপর পড়েছিল সেই কথা, আর সেই নজির, যা ৫:৬০ আয়াত নতুন করে না শুনিয়েই কাজে লাগায়।"
          },
          {
            "en": "On taghut, 4:51 describes some of those given a portion of the Scripture as believing in jibt and taghut and calling the disbelievers better guided than the believers, which is the resentment of 5:59 in an earlier surah. 2:256 gives the believer's side of the same word: whoever disbelieves in taghut and believes in Allah has grasped the most trustworthy handhold. And 1:7 asks, in every prayer, to be kept from the two conditions this verse names first, those who earned anger and those who went astray.",
            "bn": "তাগুত নিয়ে ৪:৫১ আয়াত বলে, যাদের কিতাবের কিছু অংশ দেওয়া হয়েছিল, তাদের কেউ কেউ জিবত ও তাগুতে বিশ্বাস করে আর কাফিরদের বলে মুমিনদের চেয়ে বেশি সঠিক পথে। এ যেন আগের এক সূরায় ৫:৫৯ আয়াতের সেই রাগটাই। ২:২৫৬ আয়াত একই শব্দের মুমিনের দিকটা দেখায়: যে তাগুতকে অস্বীকার করে আল্লাহর প্রতি ঈমান আনে, সে সবচেয়ে মজবুত রশি ধরেছে। আর প্রতি নামাজে ১:৭ আয়াতে আমরা চাই, যাদের ওপর রাগ পড়েছে আর যারা পথ হারিয়েছে, তাদের থেকে যেন আমাদের দূরে রাখা হয়। এই আয়াত প্রথমে ঠিক এই দুই অবস্থারই নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Answering a Mocker",
          "bn": "ঠাট্টাকারীকে জবাব দেওয়ার আগে"
        },
        "p": [
          {
            "en": "The verse models a reply that most of us get wrong. When the religion is mocked, at work, online, at a family table, the instinct is to return the insult. 5:60 returns a description instead, and the description is made of things Allah has done and said, not of things the speaker feels. In practice this means answering a jibe with a fact about what Islam actually holds, calmly, and then leaving the comparison to the hearer. A description can be checked. An insult can only be traded.",
            "bn": "আমাদের বেশির ভাগই যে জবাবটা ভুলভাবে দিই, আয়াত তার সঠিক নমুনা দেখায়। কর্মস্থলে, অনলাইনে, পরিবারের খাবার টেবিলে দ্বীন নিয়ে ঠাট্টা হলে মন চায় গালির বদলে গালি দিতে। ৫:৬০ আয়াত গালির বদলে ফিরিয়ে দেয় একটা বর্ণনা। আর সেই বর্ণনা গড়া আল্লাহ যা করেছেন ও বলেছেন তা দিয়ে, বক্তার মনে যা লাগছে তা দিয়ে নয়। বাস্তবে এর মানে: খোঁচার জবাবে শান্তভাবে জানিয়ে দেওয়া, ইসলাম আসলে কী বলে। তারপর তুলনাটা শ্রোতার হাতে ছেড়ে দেওয়া। বর্ণনা যাচাই করা যায়। গালির জবাবে শুধু গালিই দেওয়া যায়।"
          },
          {
            "en": "The harder practice is to take the mirror first. The verse's marks are conditions, not names, and the last of them, serving taghut, describes whatever is obeyed against the command of Allah: a habit, an income, a person, a fear. A weekly question is enough to keep the verse honest: what did I obey this week when it contradicted what Allah said? Naming it is most of the work, because taghut survives best while it goes unnamed. The verse was revealed to answer mockers, but it was placed in a book read by believers.",
            "bn": "এর চেয়ে কঠিন কাজ হলো আয়নাটা আগে নিজের দিকে ধরা। আয়াতের চিহ্নগুলো অবস্থা, কারও নাম নয়। আর তার শেষটি, তাগুতের গোলামি, বোঝায় আল্লাহর হুকুমের বিপরীতে যা কিছু মানা হয়: একটা অভ্যাস, একটা আয়, একজন মানুষ, একটা ভয়। আয়াতের সঙ্গে সৎ থাকতে সপ্তাহে একটি প্রশ্নই যথেষ্ট: এই সপ্তাহে আল্লাহর কথার উল্টো হলেও আমি কী মেনে চলেছি? জিনিসটার নাম মুখে আনতে পারলেই কাজের বেশির ভাগ হয়ে যায়, কারণ যতক্ষণ নাম দেওয়া হয় না, ততক্ষণই তাগুত সবচেয়ে ভালো টিকে থাকে। আয়াত নাজিল হয়েছিল ঠাট্টাকারীদের জবাব দিতে, কিন্তু রাখা হয়েছে এমন এক কিতাবে, যা মুমিনরা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Du'a Already in Every Prayer",
          "bn": "প্রতি নামাজে যে দোয়া আছে"
        },
        "p": [
          {
            "en": "The Sunnah supplication that belongs to this verse is one every Muslim already makes. 1:7 asks for the path of those on whom Allah has bestowed favour, not of those who have earned anger, ghayri al-maghdubi 'alayhim, nor of those who are astray, wa la ad-dallin. Anger and straying are the two words 5:60 uses, ghadiba 'alayhi and adallu. The Fatihah is recited in every unit of every prayer, so a believer asks many times a day to be kept from exactly the condition this verse describes, whether or not he has noticed the link.",
            "bn": "এই আয়াতের সঙ্গে যে সুন্নাহ দোয়া মানানসই, তা প্রতিটি মুসলিম এমনিতেই করে। ১:৭ আয়াত চায় তাদের পথ, যাদের ওপর আল্লাহ নিয়ামত দিয়েছেন, তাদের পথ নয়, যারা রাগের পাত্র হয়েছে, গায়রিল মাগদূবি আলাইহিম, আর তাদেরও নয়, যারা পথ হারিয়েছে, ওয়ালাদ দাল্লীন। রাগ আর পথ হারানো, এই দুটি শব্দই ৫:৬০ আয়াত ব্যবহার করে, গাদিবা আলাইহি আর আদাল্লু। ফাতিহা পড়া হয় প্রতিটি নামাজের প্রতিটি রাকাতে। তাই মুমিন দিনে বহুবার চায়, এই আয়াত যে অবস্থার বর্ণনা দেয়, ঠিক সেটি থেকে যেন তাকে বাঁচানো হয়, সে যোগসূত্রটা খেয়াল করুক বা না করুক।"
          },
          {
            "en": "A composed supplication in the verse's own vocabulary, offered as such and not as a transmitted du'a, could follow: O Allah, do not let me be among those You have cursed or those with whom You are angry; free me from every taghut I have served knowingly or without knowing; set me on the even road and keep me at its centre; and when my religion is mocked, let my answer be true and my heart unshaken. The Fatihah is the one to rely on. The second only turns 5:60 into a request.",
            "bn": "এরপর আয়াতের নিজের শব্দে সাজানো একটা দোয়াও পড়া যায়। দোয়াটি এভাবেই সাজানো, হাদিসে বর্ণিত নয়: হে আল্লাহ, যাদের আপনি লানত করেছেন বা যাদের ওপর আপনি রাগ করেছেন, আমাকে তাদের মধ্যে রাখবেন না। জেনে বা না জেনে যে তাগুতের গোলামি আমি করেছি, তার প্রতিটি থেকে আমাকে মুক্ত করুন। আমাকে সোজা পথে তুলুন আর তার মাঝখানে রাখুন। আর আমার দ্বীন নিয়ে ঠাট্টা হলে আমার জবাব যেন সত্য হয়, আর অন্তর যেন না টলে। ভরসা ফাতিহার ওপরই। দ্বিতীয় দোয়াটি শুধু ৫:৬০ আয়াতকে চাওয়ার ভাষায় রূপ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Mirror Myself",
          "bn": "আয়নাটা নিজের দিকে"
        },
        "p": [
          {
            "en": "When my religion was last mocked, what did I say back, and would the verse have said it? If the verse is a mirror, which of its marks do I check myself against, and which do I only ever apply to other people? What has become a taghut in my life, something obeyed even when it contradicts what Allah has said, and how long has it gone without a name? The even road has a centre and edges: am I on it, or only near it?",
            "bn": "শেষবার আমার দ্বীন নিয়ে ঠাট্টা হলে আমি পাল্টা কী বলেছিলাম, আর আয়াত কি সেটাই বলত? আয়াত যদি আয়না হয়, তার কোন চিহ্নের সঙ্গে আমি নিজেকে মিলিয়ে দেখি, আর কোনটা কেবল অন্যদের গায়েই লাগাই? আমার জীবনে কোন জিনিস তাগুত হয়ে বসেছে, যার কথা আল্লাহর কথার উল্টো হলেও মানি, আর কত দিন ধরে সেটাকে নাম ধরে চিনিনি? সোজা পথের একটা মাঝখান আছে, কিনারাও আছে: আমি কি তার ওপরে আছি, নাকি শুধু তার কাছাকাছি?"
          },
          {
            "en": "The Prophet ﷺ, offered an opening for a story about the apes, answered the question and told no story. When I teach this verse, or pass it on, do I keep that proportion, or do I fill it with what the Quran left out? And since I ask in every prayer not to be among those who earned anger or went astray: when did I last mean it, and what would change in my day if I did?",
            "bn": "বানর নিয়ে গল্প বলার সুযোগ পেয়েও নবী ﷺ শুধু প্রশ্নের জবাব দিলেন, গল্প বললেন না। এই আয়াত যখন শেখাই বা কাউকে বলি, আমি কি সেই মাপ ধরে রাখি, নাকি কুরআন যা বাদ দিয়েছে তা দিয়ে ফাঁক ভরাই? আর প্রতি নামাজেই যখন চাই, যারা রাগের পাত্র হয়েছে বা পথ হারিয়েছে, আমি যেন তাদের মধ্যে না থাকি: শেষ কবে সত্যিই মন থেকে চেয়েছি, আর চাইলে আমার দিনটা কেমন বদলে যেত?"
          }
        ]
      }
    ]
  },
  "5:61": {
    "sections": [
      {
        "h": {
          "en": "Mockers First, Then Visitors",
          "bn": "আগে ঠাট্টাকারী, পরে অতিথি"
        },
        "p": [
          {
            "en": "The passage opens at 5:57 by forbidding the believers to take as allies those among the People of the Book, and the disbelievers, who treat their religion as mockery and play, and 5:58 adds that when the call to prayer is made, such people take it as a joke. Then 5:59 and 5:60 answer their resentment. Here the passage turns from the open mocker to a quieter figure, who comes to the believers in person and says, We believe.",
            "bn": "অংশটি শুরু হয় ৫:৫৭ আয়াতে। আহলে কিতাবের যারা এবং যে কাফিররা মুমিনদের দ্বীনকে ঠাট্টা আর খেলার বস্তু বানায়, তাদের বন্ধু বানাতে সেখানে নিষেধ করা হয়েছে। ৫:৫৮ আয়াত যোগ করে, নামাজের আজান হলে এরা সেটাকেও তামাশা বানায়। এরপর ৫:৫৯ ও ৫:৬০ আয়াত তাদের বিদ্বেষের জবাব দেয়। এখানে এসে প্রসঙ্গ বদলায়। প্রকাশ্য ঠাট্টাকারীর জায়গায় সামনে আসে আরও নিচু গলার এক চরিত্র। সে নিজে মুমিনদের কাছে আসে আর বলে: আমরা ঈমান এনেছি।"
          },
          {
            "en": "The verse moves in three steps and closes with a sentence about knowledge. They come and speak; they entered with disbelief; they left with it. Then: wallahu a'lamu bima kanu yaktumun, and Allah knows best what they were concealing. Nothing dramatic happens in it. There is no attack and no open insult like the ridicule of the adhan three verses earlier. The whole charge is that a meeting took place, the right words were said, and the people who said them walked away exactly as they had arrived.",
            "bn": "আয়াতটি তিনটি ধাপে এগোয়, তারপর জ্ঞানের কথা দিয়ে শেষ হয়। তারা আসে আর কথা বলে। তারা কুফরি নিয়ে ঢুকেছিল। সেই কুফরি নিয়েই বেরিয়ে গেছে। তারপর: ওয়াল্লাহু আ'লামু বিমা কানূ ইয়াকতুমূন, তারা যা গোপন করত আল্লাহ তা ভালো জানেন। এখানে নাটকীয় কিছু ঘটে না। হামলা নেই, তিন আয়াত আগের আজান নিয়ে বিদ্রূপের মতো প্রকাশ্য অপমানও নেই। পুরো অভিযোগ এটুকুই: দেখা হয়েছিল, মুখে ঠিক কথা বলা হয়েছিল, আর যারা বলেছিল তারা যেমন এসেছিল ঠিক তেমনই ফিরে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Bringing It In, Carrying It Out",
          "bn": "যা নিয়ে ঢোকা, তা নিয়েই বেরোনো"
        },
        "p": [
          {
            "en": "Ja'ukum, they come to you, addresses the believers in the plural. At-Tabari takes the you as the believers, while Ibn Kathir glosses the entry as 'indaka ya Muhammad, into your presence, O Muhammad. Both readings place the scene where the Prophet ﷺ and his companions were. The visitors' word is amanna, we believe, a whole confession in a single word. At-Tabari spells out what it claimed from their mouths: we have affirmed what your Prophet Muhammad ﷺ brought, and followed him in his religion.",
            "bn": "জা-ঊকুম, তারা তোমাদের কাছে আসে। সম্বোধনটা বহুবচনে, মুমিনদের উদ্দেশে। তাবারী এই তোমাদের বলতে মুমিনদেরই বোঝেন। ইবন কাসীর আবার প্রবেশের ব্যাখ্যা দেন 'ইনদাকা ইয়া মুহাম্মাদ, হে মুহাম্মাদ, তোমার কাছে। দুই ব্যাখ্যাই দৃশ্যটাকে সেখানে রাখে, যেখানে নবী ﷺ ও তাঁর সাহাবিরা থাকতেন। আগন্তুকদের কথাটি আমান্না, আমরা ঈমান এনেছি। এক শব্দেই পুরো স্বীকারোক্তি। তাদের মুখে এর দাবি কী ছিল, তাবারী খুলে বলেন: তোমাদের নবী মুহাম্মাদ ﷺ যা এনেছেন আমরা তা সত্য বলে মেনেছি, আর তাঁর দ্বীনে তাঁকে অনুসরণ করেছি।"
          },
          {
            "en": "The key is the small preposition bi in dakhalu bil-kufr. They did not enter into disbelief; they entered with it, the way a man walks in with a bag in his hand. Ibn Kathir's gloss is mustashibina al-kufra fi qulubihim, keeping disbelief as their companion in their hearts. As-Sa'di says they entered mushtamilina 'ala al-kufr, wrapped around it. Then the same bi returns: kharaju bihi, they went out with it. Ibn Kathir adds that they left while it lay hidden there, kamin. What walked in is what walked out.",
            "bn": "চাবিটা ছোট্ট এক অব্যয়ে: দাখালূ বিল-কুফর, এর বি। তারা কুফরির ভেতরে ঢোকেনি, কুফরি সঙ্গে নিয়ে ঢুকেছে। যেমন কেউ হাতে থলে নিয়ে ঘরে ঢোকে। ইবন কাসীরের ব্যাখ্যা: মুসতাসহিবীনাল কুফরা ফী কুলূবিহিম, অন্তরে কুফরিকে সঙ্গী করে রেখে। সা'দী বলেন, তারা ঢুকেছিল মুশতামিলীনা 'আলাল কুফর, কুফরিকে জড়িয়ে ধরে। তারপর সেই বি আবার ফিরে আসে: খারাজূ বিহী, তারা তা নিয়েই বেরিয়ে গেল। ইবন কাসীর যোগ করেন, বেরোনোর সময়ও তা অন্তরে লুকিয়ে ছিল, কামিন হয়ে। যা ঢুকেছিল, তা-ই বেরিয়ে গেল।"
          },
          {
            "en": "Two more details are visible in the Arabic itself. The particle qad stands before both verbs, so that each is stated as something that has truly taken place. And the second clause carries a pronoun the first does not: wa hum qad kharaju bihi, and they, they went out with it. Ibn Kathir comments on that clause that Allah singled them out with it, to the exclusion of others. The English abridgment of his tafsir puts the point in two words: they alone.",
            "bn": "আরবি শব্দগুলোতেই আরও দুটি জিনিস চোখে পড়ে। দুই ক্রিয়ার আগেই বসেছে কাদ অব্যয়, ফলে দুটো কাজই বলা হয়েছে সত্যিই ঘটে যাওয়া ঘটনা হিসেবে। আর দ্বিতীয় বাক্যে এমন এক সর্বনাম আছে, যা প্রথমটিতে নেই: ওয়া হুম কাদ খারাজূ বিহী, আর তারা, তারাই তা নিয়ে বেরিয়ে গেল। এই অংশ নিয়ে ইবন কাসীর মন্তব্য করেন, আল্লাহ এখানে অন্যদের বাদ দিয়ে কেবল তাদেরকেই এর সঙ্গে জুড়ে দিয়েছেন। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটা দুই শব্দে বলে: শুধু তারাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hypocrites From Among Them",
          "bn": "তাদেরই ভেতরের মুনাফিকরা"
        },
        "p": [
          {
            "en": "At-Tabari names the speakers directly: these are the hypocrites from among the Jews, who told the believers, We believe, while remaining on their disbelief and error. He supports it with early reports. From Qatada: people from the Jews who used to enter upon the Prophet ﷺ and tell him they were believers, content with what he had brought, while holding fast to their error and disbelief; they entered with that and left with it. From as-Suddi: these were people among the hypocrites who were Jews; they entered as disbelievers and left as disbelievers.",
            "bn": "তাবারী সরাসরি বলে দেন এরা কারা: ইয়াহুদিদের মধ্যকার মুনাফিকরা। তারা মুমিনদের বলত, আমরা ঈমান এনেছি, অথচ নিজেদের কুফরি আর গোমরাহির উপরই অটল থাকত। নিজের কথার পক্ষে তিনি প্রথম যুগের বর্ণনা আনেন। কাতাদা বলেন, ইয়াহুদিদের কিছু লোক নবী ﷺ-এর কাছে আসত আর জানাত যে তারা মুমিন, তিনি যা এনেছেন তাতে তারা সন্তুষ্ট। অথচ নিজেদের গোমরাহি আর কুফরি তারা আঁকড়ে ধরে থাকত। তা নিয়েই ঢুকত, তা নিয়েই বেরোত। সুদ্দী বলেন, এরা ছিল মুনাফিকদের একদল, যারা ইয়াহুদি ছিল। কাফির হয়ে ঢুকেছে, কাফির হয়েই বেরিয়েছে।"
          },
          {
            "en": "Through a chain reaching back to Ibn Abbas (RA), at-Tabari reports that they entered speaking the truth while their hearts kept disbelief secret. Al-Muyassar gives the same reading in plain words: the hypocrites of the Jews, who said they believed while persisting in their disbelief, and whose secrets Allah knows even when they show the opposite. Ibn Kathir calls the verse a description of the hypocrites from among them, pointing back to the People of the Book addressed in the verses before. Al-Qurtubi and al-Baghawi open simply with the hypocrites.",
            "bn": "ইবন আব্বাস (রাঃ) পর্যন্ত পৌঁছানো এক সনদে তাবারী বর্ণনা করেন: তারা মুখে সত্য কথা বলতে বলতে ঢুকত, আর অন্তরে কুফরি গোপন রাখত। মুয়াসসার একই ব্যাখ্যা দেয় সহজ ভাষায়। এরা ইয়াহুদিদের মুনাফিক, যারা বলত আমরা ঈমান এনেছি, অথচ কুফরিতেই অটল ছিল। তারা বাইরে উল্টোটা দেখালেও তাদের গোপন কথা আল্লাহ জানেন। ইবন কাসীর আয়াতটিকে বলেন তাদের মধ্যকার মুনাফিকদের বর্ণনা। এখানে তাদের বলতে আগের আয়াতগুলোতে সম্বোধিত আহলে কিতাবকেই বোঝানো হয়েছে। কুরতুবী আর বাগাভী শুরুই করেন শুধু মুনাফিকদের কথা দিয়ে।"
          },
          {
            "en": "A second reading stands beside the first. Al-Qurtubi and al-Baghawi both record, under the words it was said, that the verse means the faction of the People of the Book quoted in 3:72, who told one another to believe in what was revealed to the believers at the start of the day and reject it at its end. Al-Qurtubi gives the detail: believe when you enter Madinah, disbelieve when you return home, and says the surrounding verses support it. At-Tabari carries the same link from Ibn Zayd, and lists it among the reports that agree with his own reading, so for him the two describe one group.",
            "bn": "প্রথম ব্যাখ্যার পাশে আরেকটি ব্যাখ্যাও আছে। কুরতুবী ও বাগাভী দুজনেই 'বলা হয়েছে' কথাটি দিয়ে উল্লেখ করেন, আয়াতটি আহলে কিতাবের সেই দলকে বোঝায় যাদের কথা ৩:৭২ আয়াতে এসেছে। তারা একে অপরকে বলত, মুমিনদের উপর যা নাজিল হয়েছে দিনের শুরুতে তাতে ঈমান আনো আর দিনের শেষে অস্বীকার করো। কুরতুবী খুঁটিনাটিও দেন: মদিনায় ঢোকার সময় ঈমান আনো, ঘরে ফিরে গিয়ে কুফরি করো। তাঁর মতে আগে-পরের আয়াতগুলো এ ব্যাখ্যার পক্ষে। তাবারীও ইবন যায়দ থেকে একই যোগসূত্র আনেন, আর সেটিকে রাখেন নিজের ব্যাখ্যার সমর্থক বর্ণনাগুলোর তালিকায়। অর্থাৎ তাঁর কাছে দুটো ব্যাখ্যা একই দলের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Everything, Kept Nothing",
          "bn": "সবই শুনল, কিছুই রাখল না"
        },
        "p": [
          {
            "en": "What sharpens the image is where they had been sitting. Ibn Kathir says they came into the Prophet's presence ﷺ and went out with disbelief still lying hidden in their hearts: they did not benefit from the knowledge they had heard from him, and neither the exhortations nor the warnings took effect in them. Al-Qurtubi says it in one line: the meaning is that they gained nothing from anything they heard. They had sat where revelation was explained by the one to whom it came, and walked out untouched.",
            "bn": "ছবিটা আরও তীক্ষ্ণ হয় যখন মনে পড়ে তারা কোথায় বসে ছিল। ইবন কাসীর বলেন, তারা নবী ﷺ-এর কাছে আসত, আর বেরিয়ে যেত অন্তরে কুফরি লুকিয়ে রেখেই। তাঁর কাছ থেকে যে ইলম শুনত তা তাদের কোনো কাজে আসেনি। নসিহত বা সতর্কবাণী, কোনোটাই তাদের উপর প্রভাব ফেলেনি। কুরতুবী একটিমাত্র বাক্যে বলেন: অর্থ হলো, যা কিছু শুনেছে তার কিছুই তাদের উপকারে আসেনি। যাঁর উপর ওহি নাজিল হচ্ছিল, তিনি নিজে ওহির ব্যাখ্যা দিচ্ছিলেন, আর তারা সেখানে বসে থেকেও অস্পৃষ্ট অবস্থায় বেরিয়ে গেল।"
          },
          {
            "en": "At-Tabari adds what lay behind the posture. Their coming to the believers did not turn them back from their disbelief and error, and they supposed that what they were doing was hidden from Allah, out of ignorance of Allah. The concealment, in his reading, was aimed higher than the believers. As-Sa'di measures how low the state was: their \"we believe\" was said in hypocrisy and scheming, their entry and their exit were both with disbelief while they claimed to be believers, and he asks whether anyone is worse than these or in an uglier state.",
            "bn": "এই আচরণের পেছনে কী ছিল, তাবারী তা যোগ করেন। মুমিনদের কাছে আসা তাদের কুফরি আর গোমরাহি থেকে ফেরাতে পারেনি। তারা ভাবত, তাদের এ কাজ আল্লাহর কাছে গোপন থাকবে। আর এই ভাবনা আসত আল্লাহ সম্পর্কে তাদের অজ্ঞতা থেকে। তাবারীর পাঠে তাই লুকোচুরিটা কেবল মুমিনদের থেকে ছিল না, তারা আল্লাহর থেকেও লুকাতে চাইত। সা'দী মাপেন অবস্থাটা কত নিচে নেমেছিল। তাদের 'আমরা ঈমান এনেছি' কথাটা ছিল নিফাক আর চক্রান্ত। ঢোকাও কুফরি নিয়ে, বেরোনোও কুফরি নিয়ে, অথচ দাবি করে তারা মুমিন। তিনি প্রশ্ন রাখেন, এদের চেয়ে খারাপ আর এদের চেয়ে কুৎসিত অবস্থার কেউ কি আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Better Known Than Self-Known",
          "bn": "নিজেকে যতটা জানে, তার চেয়েও বেশি"
        },
        "p": [
          {
            "en": "The verse closes on a'lam, most knowing, a comparative form. Ibn Kathir unpacks it: Allah knows their secrets and what their consciences enfold, even if they show His creatures the opposite and adorn themselves with what is not in them, for the Knower of the unseen and the seen knows them better than they know themselves, and He will repay them for it in full. As-Sa'di draws the same consequence more briefly: He will recompense them for their deeds, the good of them and the bad.",
            "bn": "আয়াতটি শেষ হয় আ'লাম শব্দে, সবচেয়ে ভালো জানেন। শব্দটা তুলনামূলক রূপের। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: তাদের গোপন কথা আর অন্তরে যা ভাঁজ করে রাখা আছে, আল্লাহ সবই জানেন। সৃষ্টির সামনে তারা উল্টোটা দেখালেও, নিজেদের এমন গুণে সাজালেও যা তাদের মধ্যে নেই। কারণ দৃশ্য-অদৃশ্যের জ্ঞানী তাদেরকে তাদের নিজেদের চেয়েও ভালো জানেন, আর এর পূর্ণ প্রতিফল তিনি তাদের দেবেন। সা'দী সংক্ষেপে একই পরিণতির কথা বলেন: তিনি তাদের আমলের প্রতিদান দেবেন, ভালো হোক বা মন্দ।"
          },
          {
            "en": "The Qur'an draws this figure more than once, and each time the last word belongs to Allah's knowledge. In 2:14 those who meet the believers say, We believe, and when alone with their evil ones say they were only mocking. In 3:119 they say, We believe, and in private bite their fingertips in rage, and the verse ends: Allah is Knowing of that within the breasts. In 63:1 the hypocrites testify that the Prophet ﷺ is the Messenger of Allah, and Allah, who knows he is His Messenger, testifies that they are liars.",
            "bn": "এই চরিত্র কুরআনে একাধিকবার এসেছে, আর প্রতিবারই শেষ কথাটা আল্লাহর জ্ঞানের। ২:১৪ আয়াতে তারা মুমিনদের সঙ্গে দেখা হলে বলে, আমরা ঈমান এনেছি। আর নিজেদের শয়তানদের সঙ্গে একান্তে মিলিত হলে বলে, আমরা তো কেবল ঠাট্টা করছিলাম। ৩:১১৯ আয়াতে তারা বলে, আমরা ঈমান এনেছি, অথচ আড়ালে গিয়ে রাগে আঙুল কামড়ায়। আয়াত শেষ হয় এই কথায়: অন্তরে যা আছে আল্লাহ তা জানেন। ৬৩:১ আয়াতে মুনাফিকরা সাক্ষ্য দেয় যে নবী ﷺ আল্লাহর রাসূল। আর আল্লাহ, যিনি জানেন তিনি তাঁরই রাসূল, সাক্ষ্য দেন যে মুনাফিকরা মিথ্যাবাদী।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Ordered to Search Hearts",
          "bn": "অন্তর খুঁড়ে দেখার হুকুম নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a sound hadith to it, and none cites an occasion of revelation beyond the descriptions from Qatada and as-Suddi given above. Two narrations from the Sahih collections, not attached to this verse, show how the Prophet ﷺ himself treated the distance between the tongue and the heart, which is exactly the distance this verse describes. They are background to the verse, not commentary on its words.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। ওপরে কাতাদা ও সুদ্দীর বর্ণনার বাইরে কোনো শানে নুযূলও কেউ উল্লেখ করেননি। তবে সহীহ গ্রন্থের দুটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। মুখের কথা আর অন্তরের মধ্যে যে দূরত্ব, নবী ﷺ নিজে তার সঙ্গে কেমন আচরণ করতেন, এ দুটি তা দেখায়। আর এ আয়াত ঠিক সেই দূরত্বেরই বর্ণনা। তাই এগুলো এখানে আয়াতের পটভূমি হিসেবে আসছে, এর শব্দের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "Al-Bukhari (4351) narrates from Abu Sa'id al-Khudri (RA) that after a man rebuked the Prophet ﷺ over a distribution of gold, Khalid ibn al-Walid (RA) asked leave to strike his neck. The Prophet ﷺ said, \"No, for he may offer prayers.\" Khalid said, \"Numerous are those who offer prayers and say by their tongues what is not in their hearts.\" Allah's Messenger ﷺ said, \"I have not been ordered (by Allah) to search the hearts of the people or cut open their bellies.\"",
            "bn": "বুখারী (৪৩৫১) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন: সোনা বণ্টন নিয়ে এক লোক নবী ﷺ-কে কটু কথা বলল। খালিদ ইবন ওয়ালীদ (রাঃ) তার গর্দান উড়িয়ে দেওয়ার অনুমতি চাইলেন। নবী ﷺ বললেন, \"না, হয়তো সে নামাজ পড়ে।\" খালিদ বললেন, \"কত নামাজি আছে, যারা মুখে এমন কথা বলে যা তাদের অন্তরে নেই।\" আল্লাহর রাসূল ﷺ বললেন, \"মানুষের অন্তর খুঁড়ে দেখতে বা তাদের পেট চিরে দেখতে আমাকে (আল্লাহর পক্ষ থেকে) আদেশ দেওয়া হয়নি।\""
          },
          {
            "en": "Muslim (2564) narrates from Abu Hurayrah (RA) that the Messenger of Allah ﷺ said: \"Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds.\" Read beside 5:61, the two narrations divide the work. People deal with what is said and done in the open; what a heart conceals is seen by Allah. The verse itself keeps that order: it reports what the visitors said at the door, and leaves what they hid to His knowledge.",
            "bn": "মুসলিম (২৫৬৪) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"নিশ্চয়ই আল্লাহ তোমাদের চেহারা ও সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর ও আমলের দিকে।\" ৫:৬১ আয়াতের পাশে রেখে পড়লে বর্ণনা দুটি দায়িত্ব ভাগ করে দেয়। মানুষ লেনদেন করে প্রকাশ্যে যা বলা হয় আর করা হয় তা নিয়ে। অন্তরে কী লুকানো, তা দেখেন আল্লাহ। আয়াতটিও এই ক্রম মেনে চলে। আগন্তুকরা দরজায় কী বলেছিল তা জানায়, আর তারা যা লুকিয়েছিল তা ছেড়ে দেয় আল্লাহর জ্ঞানের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant for Suspicion",
          "bn": "সন্দেহের কোনো ছাড়পত্র নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a particular group in Madinah, in the Prophet's lifetime ﷺ, whose hidden disbelief was known to Allah and disclosed by revelation. It licenses nothing against any living person or community. It gives no one the right to declare that a Jewish neighbour, colleague or convert is lying about what is in his heart, and no right to treat a Muslim who says I believe as a suspect. The knowledge the verse rests on is Allah's, and its last words say so.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। নবী ﷺ-এর জীবদ্দশায় মদিনার একটি নির্দিষ্ট দল, যাদের গোপন কুফরি আল্লাহ জানতেন এবং ওহির মাধ্যমে প্রকাশ করে দিয়েছিলেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো ইয়াহুদি প্রতিবেশী, সহকর্মী বা নওমুসলিম অন্তরের ব্যাপারে মিথ্যা বলছে, এমন রায় দেওয়ার অধিকার এটি কাউকে দেয় না। যে মুসলিম বলে আমি ঈমান এনেছি, তাকে সন্দেহভাজন ভাবার অধিকারও দেয় না। আয়াতের ভিত্তি আল্লাহর জ্ঞান, আর এর শেষ বাক্যই সে কথা বলে দেয়।"
          },
          {
            "en": "The commentators drew their identification from early reports about that time and place, and even they set them down with care, as at-Tabari's chains of narrators and al-Qurtubi's it was said both show. A reader today has no revelation about anyone's heart. What remains to him is the rule in the narration above: the Prophet ﷺ was not ordered to search hearts. Whoever picks up this verse as a tool for suspecting others is holding something the verse never handed him.",
            "bn": "তাফসীরকারেরা এই দলকে চিনেছেন সেই সময় ও স্থানের প্রথম যুগের বর্ণনা থেকে। তাঁরাও সেগুলো লিখেছেন সাবধানে। তাবারী প্রতিটি বর্ণনার সনদ উল্লেখ করেছেন, কুরতুবী লিখেছেন 'বলা হয়েছে'। আজকের পাঠকের কাছে কারও অন্তর সম্পর্কে কোনো ওহি আসে না। তার জন্য থাকে ওপরের বর্ণনার নিয়মটুকু: নবী ﷺ-কে মানুষের অন্তর খুঁড়ে দেখার আদেশ দেওয়া হয়নি। যে এ আয়াতকে অন্যকে সন্দেহ করার হাতিয়ার বানায়, সে এমন জিনিস হাতে তুলে নিয়েছে যা আয়াত তাকে কখনো দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Way I Came",
          "bn": "যেমন ঢুকি, তেমনই কি বেরোই"
        },
        "p": [
          {
            "en": "The verse is kinder to its reader than it looks: the failure it describes can be checked in oneself without accusing anyone. The people in it heard the best speech from the best speaker and kept nothing. A Muslim today walks into a Friday sermon, a study circle or a page of the Qur'an, says the right words, and can walk out with whatever he brought in: the same grudge, the same habit, the same plan for the evening. That is not the disbelief the verse describes, but its pattern is close enough to fear.",
            "bn": "প্রথম দেখায় যতটা কঠোর মনে হয়, পাঠকের প্রতি আয়াতটি তার চেয়ে কোমল। কারণ এখানে বর্ণিত ব্যর্থতা অন্য কাউকে দোষ না দিয়েও নিজের মধ্যে যাচাই করা যায়। আয়াতের লোকেরা শ্রেষ্ঠ বক্তার মুখে শ্রেষ্ঠ কথা শুনেছিল, কিন্তু কিছুই সঙ্গে রাখেনি। আজকের একজন মুসলিম জুমার খুতবায়, দ্বীনি মজলিসে বা কুরআনের পাতায় ঢোকেন, মুখে ঠিক কথাগুলো বলেন। তারপর যা নিয়ে ঢুকেছিলেন তা নিয়েই বেরিয়ে যেতে পারেন: সেই একই ক্ষোভ, সেই একই অভ্যাস, সন্ধ্যার সেই একই পরিকল্পনা। এটা আয়াতে বর্ণিত কুফরি নয়। কিন্তু ধরনটা এত কাছাকাছি যে ভয় পাওয়ার মতো।"
          },
          {
            "en": "What these people lacked, in Ibn Kathir's words, was benefit from what they heard; the exhortations did not take effect in them. So the practical question is small. What did I take out of the last reminder I heard, and what has it changed? And because Allah knows best what is concealed, the honest answer is the answer given to Him, not to the people at the door.",
            "bn": "ইবন কাসীরের ভাষায়, এই লোকদের যা ছিল না তা হলো শোনা কথা থেকে উপকার নেওয়া। নসিহত তাদের উপর কাজ করেনি। তাই বাস্তব প্রশ্নটা ছোট। শেষ যে নসিহত শুনেছি, সেখান থেকে কী নিয়ে বেরিয়েছি, আর তা কী বদলেছে? আর যেহেতু গোপন কথা আল্লাহই সবচেয়ে ভালো জানেন, তাই সৎ উত্তরটা সেটাই যা তাঁকে দেওয়া হয়, দরজার মানুষদের দেওয়া উত্তর নয়।"
          },
          {
            "en": "A supplication from the Qur'an fits the moment of leaving any such gathering: Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower (3:8). It asks for the opposite of what this verse describes. The visitors came in closed and went out closed. The one who makes this du'a asks to come in open, to go out still guided, and to carry home a little more than he brought.",
            "bn": "এমন যেকোনো মজলিস থেকে বেরোনোর মুহূর্তে কুরআনের একটি দোয়া খুব মানায়: হে আমাদের রব, হিদায়াত দেওয়ার পর আমাদের অন্তরকে বাঁকা করে দিয়ো না, আর তোমার কাছ থেকে আমাদের রহমত দান করো। নিশ্চয়ই তুমিই মহান দাতা (৩:৮)। এ আয়াত যা বর্ণনা করে, দোয়াটি চায় ঠিক তার উল্টো। আগন্তুকরা বন্ধ মন নিয়ে ঢুকেছিল, বন্ধ মন নিয়েই বেরিয়েছিল। যে এই দোয়া করে, সে চায় খোলা মন নিয়ে ঢুকতে, হিদায়াতের উপর থেকেই বেরোতে, আর যা নিয়ে এসেছিল তার চেয়ে একটু বেশি নিয়ে ঘরে ফিরতে।"
          }
        ]
      }
    ]
  },
  "5:64": {
    "sections": [
      {
        "h": {
          "en": "A Saying Quoted and Answered",
          "bn": "একটি কথা, তার জবাব"
        },
        "p": [
          {
            "en": "The verse sits in the surah's long address to the People of the Scripture. 5:61 has described those who come saying we believe and leave with disbelief, 5:62 sees many of them hastening into sin and the devouring of what is unlawful, and 5:63 asks why their rabbis and scholars do not forbid it. Then 5:64 quotes a sentence: the Jews say, the hand of Allah is chained. The verse that follows, 5:65, turns at once to what would have been: if only the People of the Scripture had believed and feared Allah, We would have removed their misdeeds.",
            "bn": "আয়াতটি আহলে কিতাবের উদ্দেশে সূরার দীর্ঘ ভাষণের অংশ। ৫:৬১ আয়াত তাদের ছবি এঁকেছে, যারা এসে বলে আমরা ঈমান এনেছি, অথচ বেরোয় কুফর নিয়ে। ৫:৬২ আয়াত তাদের অনেককে দেখে গুনাহ আর হারাম খাওয়ার দিকে ছুটতে, আর ৫:৬৩ আয়াত প্রশ্ন করে, তাদের রব্বানি ও আলেমরা কেন তা নিষেধ করে না। এরপর ৫:৬৪ আয়াত একটি কথা তুলে ধরে: ইয়াহুদিরা বলে, আল্লাহর হাত বাঁধা। পরের আয়াত, ৫:৬৫, সঙ্গে সঙ্গে ফেরে যা হতে পারত তার দিকে: আহলে কিতাব যদি ঈমান আনত আর তাকওয়া রাখত, আমি তাদের গুনাহ মুছে দিতাম।"
          },
          {
            "en": "Ibn Kathir relates from Ikrimah that the verse came down about Finhas, one of the Jews of Madinah, the same man he names at 3:181 for saying that Allah is poor and we are rich. That is Ikrimah's report, given as his. The verse itself names no one, and what it quotes is a claim rather than a person. The two verses share their subject: a remark about Allah's giving, made by men who had been urged to give, and answered by a description of the Giver.",
            "bn": "ইবনে কাসীর ইকরিমা থেকে বর্ণনা করেন, আয়াতটি নাজিল হয়েছিল মদিনার এক ইয়াহুদি ফিনহাসকে নিয়ে। ৩:১৮১ আয়াতেও তিনি এই লোকটিরই নাম নেন, যে বলেছিল, আল্লাহ গরিব আর আমরা ধনী। এটা ইকরিমার বর্ণনা, তাঁর নামেই তা উল্লেখ করা হলো। আয়াত নিজে কারও নাম নেয় না। আয়াত তুলে ধরে একটি দাবি, কোনো মানুষ নয়। দুই আয়াতের বিষয় একই: যাদের দান করতে উৎসাহ দেওয়া হয়েছিল, তারাই আল্লাহর দান নিয়ে মন্তব্য করেছে, আর জবাব এসেছে দাতার পরিচয় তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Chained, and Then Two Hands Open",
          "bn": "বাঁধা, তারপর দুই হাত খোলা"
        },
        "p": [
          {
            "en": "Yadu Allahi maghlulah: the hand of Allah is chained. Maghlulah is from gh-l-l, and a ghull is a shackle, the iron that holds a hand to the neck. 17:29 uses the same word for the miser: do not make your hand chained to your neck. The reply begins by turning the participle into a verb aimed back at the speakers: ghullat aydihim, chained are their hands, and then wa lu'inu bima qalu, cursed are they for what they said. The sentence they spoke is made the sentence passed on them.",
            "bn": "ইয়াদুল্লাহি মাগলূলাহ: আল্লাহর হাত বাঁধা। মাগলূলাহ শব্দটি গ-ল-ল মূল থেকে, আর গুল্ল মানে শিকল, যে লোহা হাতকে গলার সঙ্গে আটকে রাখে। ১৭:২৯ আয়াত কৃপণের জন্য একই শব্দ ব্যবহার করে: তোমার হাত গলার সঙ্গে বেঁধে রেখো না। জবাব শুরু হয় বিশেষণটিকে ক্রিয়ায় বদলে বক্তাদের দিকেই ফিরিয়ে দিয়ে: গুল্লাত আইদীহিম, তাদের হাতই বাঁধা। তারপর ওয়া লুইনূ বিমা কালূ, যা বলেছে তার জন্য তারা অভিশপ্ত। যে বাক্য তারা উচ্চারণ করেছিল, সেটাই হয়ে গেল তাদের ওপর জারি হওয়া রায়।"
          },
          {
            "en": "Bal yadahu mabsutatan: rather, both His hands are extended. Bal is the particle of correction, no, on the contrary. They said one hand; the answer is the dual, yadahu, two hands. Mabsutatan is from b-s-t, to spread out, the root of yabsut in 2:245, where Allah withholds and grants abundance. Yunfiqu kayfa yasha', He spends however He wills, adds that the giving is not only unlimited but unconstrained. The commentators read the move from one hand to two as the Arabic way of stating the utmost generosity.",
            "bn": "বাল ইয়াদাহু মাবসূতাতান: বরং তাঁর দুই হাতই প্রসারিত। বাল সংশোধনের অব্যয়, না, বরং উল্টোটা। তারা বলেছিল এক হাতের কথা; জবাবে এল দ্বিবচন, ইয়াদাহু, দুই হাত। মাবসূতাতান শব্দটি ব-স-ত মূল থেকে, যার মানে ছড়িয়ে দেওয়া। ২:২৪৫ আয়াতের ইয়াবসুতু এই একই মূলের, যেখানে আল্লাহই সংকুচিত করেন আর প্রসারিত করেন। ইউনফিকু কাইফা ইয়াশা, যেভাবে ইচ্ছা তিনি খরচ করেন, যোগ করে যে এই দেওয়া শুধু সীমাহীন নয়, বাঁধনহীনও। এক হাত থেকে দুই হাতে যাওয়াকে মুফাসসিররা পড়েন চরম দানশীলতা বোঝানোর আরবি রীতি হিসেবে।"
          },
          {
            "en": "The second half changes subject but not root. Tughyanan wa kufran, transgression and disbelief, uses t-gh-y, the root of taghut in 5:60: to overflow a boundary. Alqayna baynahum al-'adawata wa al-baghda', We cast among them enmity and hatred, runs on to ila yawm al-qiyamah, until the Day of Resurrection. 5:14 says the same of the Christians with a different verb, aghrayna, We stirred up, and the same time limit, so the surah says of both communities that division was placed within them. Kullama awqadu naran lil-harb, every time they kindled a fire for war, gives the pattern, and atfa'aha Allah, Allah put it out, gives its end.",
            "bn": "দ্বিতীয় ভাগে বিষয় বদলায়, মূল বদলায় না। তুগইয়ানান ওয়া কুফরান, সীমালঙ্ঘন ও কুফর, ত-গ-য় মূল থেকে, যা ৫:৬০ আয়াতের তাগুতেরও মূল: সীমা ছাপিয়ে যাওয়া। আলকাইনা বাইনাহুমুল আদাওয়াতা ওয়াল বাগদা, আমি তাদের মধ্যে শত্রুতা ও বিদ্বেষ ছড়িয়ে দিয়েছি, আর তা কিয়ামত পর্যন্ত। ৫:১৪ আয়াত নাসারাদের সম্পর্কে একই কথা বলে, তবে ক্রিয়াটি আলাদা, আগরাইনা, আমি জাগিয়ে দিয়েছি, আর সময়সীমাও এক। অর্থাৎ সূরা দুই সম্প্রদায় সম্পর্কেই বলে, তাদের ভেতরে বিভেদ বসিয়ে দেওয়া হয়েছে। কুল্লামা আওকাদূ নারাল লিল হারব, যখনই তারা যুদ্ধের আগুন জ্বালিয়েছে, এটি ধরনটা দেখায়। আর আতফাআহাল্লাহ, আল্লাহ তা নিভিয়ে দিয়েছেন, দেখায় তার শেষ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentators Report",
          "bn": "মুফাসসিররা যা জানান"
        },
        "p": [
          {
            "en": "Ibn Kathir relates from Ibn Abbas (RA), through Ali ibn Abi Talhah, that the Jews did not mean that Allah's hand was literally chained. They meant that He is a miser and does not spend from what He has, and Ibn Kathir reports the same from Mujahid, Ikrimah, Qatadah, as-Suddi and ad-Dahhak. At-Tabari gives the same account of the claim and grounds it in 17:29, since the Arabs describe a miser as one whose hand is chained and a generous man as one whose hand is open. What was said was an insult about giving, and the verse answers it as such.",
            "bn": "ইবনে কাসীর আলী ইবনে আবী তালহার সূত্রে ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেন, ইয়াহুদিরা বোঝায়নি যে আল্লাহর হাত সত্যিই শিকলে বাঁধা। তারা বুঝিয়েছিল, তিনি কৃপণ, যা আছে তা থেকে খরচ করেন না। ইবনে কাসীর একই কথা জানান মুজাহিদ, ইকরিমা, কাতাদাহ, সুদ্দী ও দাহহাক থেকে। তাবারীও দাবিটির একই ব্যাখ্যা দেন আর এর ভিত্তি দেখান ১৭:২৯ আয়াতে, কারণ আরবরা কৃপণকে বলে যার হাত বাঁধা, আর দাতাকে বলে যার হাত খোলা। অর্থাৎ কথাটা ছিল আল্লাহর দান নিয়ে অপমান, আর আয়াত সেভাবেই তার জবাব দেয়।"
          },
          {
            "en": "On bal yadahu mabsutatan, Ibn Kathir says that His favours are ample and His bounty unlimited, that He owns the treasures of everything, and that any good which reaches His servants is from Him alone, by night and by day, at home and on a journey. Al-Qurtubi records that yad in Arabic can also carry the sense of favour and of power. As-Sa'di reads the dual as two hands both of giving, and the clause that follows as the proof: He spends however He wills.",
            "bn": "বাল ইয়াদাহু মাবসূতাতান নিয়ে ইবনে কাসীর বলেন, তাঁর নিয়ামত বিপুল, তাঁর দান সীমাহীন, সব কিছুর ভান্ডার তাঁরই, আর বান্দার কাছে যে কল্যাণই পৌঁছায় তা একমাত্র তাঁর কাছ থেকে, রাতে ও দিনে, ঘরে ও সফরে। কুরতুবী উল্লেখ করেন, আরবিতে ইয়াদ শব্দে নিয়ামত ও ক্ষমতার অর্থও থাকতে পারে। সা'দীর মতে দ্বিবচন বোঝায় দুই হাত, আর দুটোই দানের হাত; পরের বাক্যাংশ তার প্রমাণ: যেভাবে ইচ্ছা তিনি খরচ করেন।"
          },
          {
            "en": "How the attribute named in this verse is to be understood has been discussed at length by the theological schools, and that discussion is not entered here. What every commentator named above agrees on is what the verse states in plain words: the claim of a chained hand is false, both His hands are extended, and His spending is limited by nothing but His will. A reader who holds to that, and speaks of Allah as the verse speaks of Him, has taken from the verse what the commentators took from it.",
            "bn": "এই আয়াতে যে সিফাতের নাম এসেছে, তা কীভাবে বুঝতে হবে, সে নিয়ে আকীদার বিভিন্ন ধারা দীর্ঘ আলোচনা করেছে। সেই আলোচনায় এখানে ঢোকা হচ্ছে না। ওপরে যে মুফাসসিরদের নাম এসেছে, তাঁরা সবাই একমত সেই কথায়, যা আয়াত সোজা ভাষায় বলে: বাঁধা হাতের দাবি মিথ্যা, তাঁর দুই হাতই প্রসারিত, আর তাঁর খরচের সীমা কেবল তাঁর ইচ্ছা। যে পাঠক এটুকু আঁকড়ে ধরেন, আর আল্লাহ সম্পর্কে ঠিক সেভাবে কথা বলেন যেভাবে আয়াত বলে, তিনি আয়াত থেকে তা-ই নিয়েছেন, যা মুফাসসিররা নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Right Hand That Is Full",
          "bn": "যে ডান হাত পরিপূর্ণ"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to this verse a narration recorded by al-Bukhari and Muslim from Abu Hurayrah (RA), that the Messenger of Allah ﷺ said: the Right Hand of Allah is full, no spending diminishes it, pouring by night and by day; do you see what He has spent since He created the heavens and the earth? It has not diminished what is in His Right Hand. The hadith answers the verse's claim in the verse's own image. What was called chained is described as full, and full after all that has already been given.",
            "bn": "ইবনে কাসীর এই আয়াতের সঙ্গে যুক্ত করেন বুখারী ও মুসলিমে আবু হুরাইরা (রাঃ) থেকে বর্ণিত একটি হাদিস, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহর ডান হাত পরিপূর্ণ, কোনো খরচ তা কমায় না, রাতদিন তা ঢেলে যাচ্ছে; তোমরা কি দেখো না, আসমান ও জমিন সৃষ্টির পর থেকে তিনি কত খরচ করেছেন? তবু তাঁর ডান হাতে যা আছে তা কমেনি। হাদিস আয়াতের দাবির জবাব দেয় আয়াতের নিজের ছবিতেই। যাকে বলা হয়েছিল বাঁধা, তাকে বলা হলো পরিপূর্ণ। আর পরিপূর্ণ এত কিছু দেওয়ার পরেও।"
          },
          {
            "en": "Ibn Kathir adds the shorter narration from the same Companion, in which Allah says: spend, and I will spend on you. The two belong together. The first describes the treasury; the second gives the servant something to do about it. A believer who has understood that the Right Hand is full has no reason left for the chained hand of 17:29, and the second hadith says so as a promise rather than a rebuke. Nothing given in the cause of Allah leaves a gap that He has not undertaken to fill.",
            "bn": "ইবনে কাসীর একই সাহাবি থেকে ছোট আরেকটি হাদিস যোগ করেন, যেখানে আল্লাহ বলেন: খরচ করো, আমি তোমার ওপর খরচ করব। দুটি হাদিস একসঙ্গে পড়ার মতো। প্রথমটি ভান্ডারের বর্ণনা দেয়, দ্বিতীয়টি বান্দাকে বলে দেয়, এ জেনে তার কী করার আছে। যে মুমিন বুঝেছে ডান হাত পরিপূর্ণ, ১৭:২৯ আয়াতে বলা হাত গুটিয়ে রাখার আর কোনো কারণ তার থাকে না। আর দ্বিতীয় হাদিস কথাটা বলে তিরস্কার হিসেবে নয়, ওয়াদা হিসেবে। আল্লাহর পথে যা কিছু দেওয়া হয়, তাতে যে ফাঁক তৈরি হয়, তা পূরণের দায়িত্ব তিনি নিজেই নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Poor, Rich, and the Goodly Loan",
          "bn": "গরিব, ধনী, আর উত্তম ঋণ"
        },
        "p": [
          {
            "en": "3:181 records the sister remark: Allah has certainly heard the statement of those who said, indeed Allah is poor while we are rich, and it promises that what they said will be written down. 2:245 is the kind of verse that provoked such remarks, who is it that would loan Allah a goodly loan, and its second half already contains the answer of 5:64: it is Allah who withholds and grants abundance. 17:29 gives the chained hand to the believer as a warning about himself, and then warns against the opposite excess in the same breath.",
            "bn": "৩:১৮১ আয়াতে আছে এর জোড়া মন্তব্যটি: আল্লাহ অবশ্যই তাদের কথা শুনেছেন, যারা বলেছে, আল্লাহ গরিব আর আমরা ধনী। আয়াতটি জানিয়ে দেয়, তারা যা বলেছে তা লিখে রাখা হবে। এমন মন্তব্য উসকে দিয়েছিল ২:২৪৫ আয়াতের মতো আয়াত: কে আছে, যে আল্লাহকে উত্তম ঋণ দেবে? আর সেই আয়াতের দ্বিতীয় অর্ধেকেই ৫:৬৪ আয়াতের জবাব আগে থেকে আছে: আল্লাহই সংকুচিত করেন আর প্রসারিত করেন। ১৭:২৯ আয়াত বাঁধা হাতের ছবিটা মুমিনের সামনে রাখে তার নিজের জন্য সাবধানবাণী হিসেবে, আর একই নিঃশ্বাসে উল্টো বাড়াবাড়ি থেকেও সাবধান করে।"
          },
          {
            "en": "14:34 says what the full Right Hand has already done: He gave you from all you asked of Him, and if you should count the favour of Allah you could not enumerate it. It closes with words that suit the case of 5:64 exactly, mankind is most unjust and ungrateful, so the giving and the answer it usually receives stand in one verse. Ibn Kathir reads the enmity clause of 5:64 in the same key: their hearts are never united, and their groups and sects hold enmity and hatred for one another because they do not agree on the truth.",
            "bn": "১৪:৩৪ আয়াত বলে, পরিপূর্ণ ডান হাত এরই মধ্যে কী করেছে: তোমরা তাঁর কাছে যা চেয়েছ, তার সবই তিনি তোমাদের দিয়েছেন, আর আল্লাহর নিয়ামত গুনতে গেলে তোমরা তার হিসাব শেষ করতে পারবে না। আয়াত শেষ হয় এমন কথায়, যা ৫:৬৪ আয়াতের বেলায় ঠিকঠাক খাটে: মানুষ বড়ই জালিম, বড়ই অকৃতজ্ঞ। ফলে একই আয়াতে পাশাপাশি আছে আল্লাহর দান, আর সেই দানের বদলে সাধারণত যা ফেরত আসে। ৫:৬৪ আয়াতের শত্রুতার কথাটিকে ইবনে কাসীর একই সুরে পড়েন: তাদের অন্তর কখনো এক হয় না, তাদের দল আর উপদলগুলো পরস্পরের প্রতি শত্রুতা ও বিদ্বেষ পুষে রাখে, কারণ হকের ওপর তারা একমত হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Under Open Hands",
          "bn": "খোলা দুই হাতের নিচে জীবন"
        },
        "p": [
          {
            "en": "The claim the verse refutes is rarely spoken aloud by a believer, but it is often thought. A season of narrow provision, a prayer unanswered for years, a rival prospering, and the heart says something about Allah's giving that the tongue would never say. The first practice from 5:64 is to catch that sentence and answer it with the verse's own words: rather, both His hands are extended. It is a correction to be made on the spot, in the vocabulary Allah chose for it, before the thought has time to settle.",
            "bn": "আয়াত যে দাবি খণ্ডন করে, মুমিন তা মুখে খুব কমই বলে, কিন্তু মনে মনে প্রায়ই ভাবে। রিজিকে কিছুদিনের টানাটানি, বছরের পর বছর কবুল না হওয়া কোনো দোয়া, প্রতিদ্বন্দ্বীর উন্নতি, আর অমনি অন্তর আল্লাহর দেওয়া নিয়ে এমন কিছু বলে ফেলে, যা মুখে কখনো আনত না। ৫:৬৪ আয়াত থেকে প্রথম অনুশীলন হলো সেই কথাটা ধরে ফেলা আর আয়াতের নিজের শব্দে তার জবাব দেওয়া: বরং তাঁর দুই হাতই প্রসারিত। এই শুধরে নেওয়া চাই তখনই, আল্লাহ এর জন্য যে ভাষা বেছে দিয়েছেন সেই ভাষায়, ভাবনাটা মনে বসে যাওয়ার আগেই।"
          },
          {
            "en": "The second practice is to notice whose hand is actually chained. The verse turns the accusation back on the accusers' hands, and the believer is meant to feel the turn. A concrete test for a week: give once from what you would rather keep, and see whether the fear of running short, which is the chained hand in miniature, survives the act. The verse's last clause offers a third practice, since Allah does not love the corrupters: to be, in every dispute one is drawn into, among those who put fires out rather than those who kindle them.",
            "bn": "দ্বিতীয় অনুশীলন হলো খেয়াল করা, আসলে কার হাত বাঁধা। আয়াত অভিযোগটা ফিরিয়ে দেয় অভিযোগকারীদের হাতের ওপর, আর মুমিনের কাজ সেই মোড়টা নিজের গায়ে অনুভব করা। এক সপ্তাহের জন্য একটা হাতেকলমে পরীক্ষা: যা রেখে দিতে ইচ্ছা করে, তা থেকে একবার দান করুন। তারপর দেখুন, অভাবে পড়ার ভয়, যা আসলে বাঁধা হাতেরই ছোট রূপ, দান করার পরেও তা টিকে থাকে কি না। আয়াতের শেষ বাক্য তৃতীয় একটি অনুশীলন দেয়, কারণ আল্লাহ ফাসাদকারীদের পছন্দ করেন না: যে ঝগড়াতেই টেনে নেওয়া হোক, তাতে আগুন জ্বালানোর দলে নয়, নেভানোর দলে থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "None Can Withhold What You Give",
          "bn": "আপনি যা দেন তা কেউ আটকাতে পারে না"
        },
        "p": [
          {
            "en": "The Sunnah du'a that belongs with this verse was said after every prescribed prayer. Sahih al-Bukhari 844 and Sahih Muslim 593 record from al-Mughirah ibn Shu'bah (RA) that the Prophet ﷺ would say, after the salam: there is no god but Allah alone, without partner; His is the dominion and His is the praise, and He is over all things competent. O Allah, none can withhold what You give, and none can give what You withhold, and the fortune of the fortunate avails nothing against You.",
            "bn": "এই আয়াতের সঙ্গে যে সুন্নাহ দোয়া যায়, তা বলা হতো প্রতিটি ফরজ নামাজের পর। সহীহ বুখারী ৮৪৪ ও সহীহ মুসলিম ৫৯৩, মুগীরা ইবনে শু'বা (রাঃ) থেকে: নবী ﷺ সালাম ফেরানোর পর বলতেন, আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক, তাঁর কোনো শরিক নেই; রাজত্ব তাঁরই, প্রশংসা তাঁরই, আর তিনি সব কিছুর ওপর ক্ষমতাবান। হে আল্লাহ, আপনি যা দেন তা কেউ আটকাতে পারে না, আপনি যা আটকান তা কেউ দিতে পারে না, আর কোনো ধনীর ধন আপনার সামনে কোনো কাজে আসে না।"
          },
          {
            "en": "Its middle sentence is 5:64 turned into praise. The verse says He spends however He wills; the du'a says that no one can interfere with that spending in either direction. Said five times a day, it trains the heart out of the chained-hand thought before the thought forms, because a person who has just declared that none can withhold what Allah gives is poorly placed to suspect Him of withholding. A believer who wants a request and not only a declaration can add 2:245's own posture: to lend Allah a goodly loan, and to ask Him to multiply it.",
            "bn": "দোয়ার মাঝের বাক্যটি যেন ৫:৬৪ আয়াতকেই প্রশংসায় রূপ দিয়েছে। আয়াত বলে, যেভাবে ইচ্ছা তিনি খরচ করেন; দোয়া বলে, সেই খরচে কোনো দিক থেকেই কেউ বাধা দিতে পারে না। দিনে পাঁচবার বললে এটি অন্তরকে বাঁধা হাতের ভাবনা থেকে সরিয়ে আনে, ভাবনাটা দানা বাঁধার আগেই। কারণ যে মানুষ এইমাত্র ঘোষণা করেছে, আল্লাহ যা দেন তা কেউ আটকাতে পারে না, তার পক্ষে এই সন্দেহ করা কঠিন যে তিনি নিজেই তা আটকে রাখেন। যে মুমিন শুধু ঘোষণা নয়, কিছু চাইতেও চান, তিনি এর সঙ্গে যোগ করতে পারেন ২:২৪৫ আয়াতের ভঙ্গিটা: আল্লাহকে উত্তম ঋণ দেওয়া, আর তাঁর কাছে তা বহু গুণ বাড়িয়ে দিতে চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hand Is Chained",
          "bn": "কার হাত বাঁধা"
        },
        "p": [
          {
            "en": "When my provision last narrowed, what did my heart say about Allah's giving, and would I have been willing to say it aloud? Is my own hand chained, and have I ever explained my tightness by what Allah has or has not given me? Do I spend as though the treasury I draw from can run out, or as though its Owner spends however He wills? If the Right Hand is full after everything already given, what exactly am I afraid of losing?",
            "bn": "শেষবার যখন আমার রিজিকে টান পড়ল, আল্লাহর দেওয়া নিয়ে আমার অন্তর কী বলেছিল, আর সেটা কি মুখ ফুটে বলতে রাজি হতাম? আমার নিজের হাত কি বাঁধা? নিজের কৃপণতার দায় কি কখনো চাপিয়েছি আল্লাহ কী দিয়েছেন বা দেননি, তার ওপর? আমি কি এমনভাবে খরচ করি, যেন যে ভান্ডার থেকে নিই তা ফুরিয়ে যেতে পারে, নাকি এমনভাবে, যেন তার মালিক যেভাবে ইচ্ছা খরচ করেন? এত কিছু দেওয়ার পরেও ডান হাত যদি পরিপূর্ণ থাকে, তাহলে ঠিক কী হারানোর ভয় আমি করছি?"
          },
          {
            "en": "Which fires of war in my own life has Allah put out without my noticing, a quarrel that never happened, a threat that dissolved, and have I thanked Him for any of them? In the disputes I am drawn into, am I among those who kindle or those who extinguish? And since I say after every prayer that none can withhold what He gives: what would change in my giving, my planning and my worry if I believed the sentence I recite?",
            "bn": "আমার নিজের জীবনে যুদ্ধের কোন কোন আগুন আল্লাহ আমার অজান্তেই নিভিয়ে দিয়েছেন? যে ঝগড়া শেষ পর্যন্ত বাধেইনি, যে হুমকি মিলিয়ে গেছে। এর কোনোটির জন্য কি তাঁর শুকরিয়া আদায় করেছি? যে ঝগড়ায় আমাকে টেনে নেওয়া হয়, তাতে আমি কি আগুন জ্বালানোর দলে, নাকি নেভানোর দলে? আর প্রতি নামাজের পরে যখন বলি, তিনি যা দেন তা কেউ আটকাতে পারে না: যে বাক্য মুখে বলি তা যদি সত্যিই বিশ্বাস করতাম, আমার দান, আমার পরিকল্পনা আর আমার দুশ্চিন্তায় কী বদলে যেত?"
          }
        ]
      }
    ]
  },
  "5:65": {
    "sections": [
      {
        "h": {
          "en": "Wa Law After the Rebuke",
          "bn": "তিরস্কারের পরে ওয়া লাও"
        },
        "p": [
          {
            "en": "The passage before this verse is a long rebuke of the People of the Book. Verse 5:59 asks whether they resent the believers for anything but faith, 5:60 answers a mockery, 5:62 and 5:63 describe hurrying into sin and the silence of their scholars, and 5:64 quotes a saying about Allah and answers it. Then, with no change of address and no pause, the Qur'an says wa law anna ahl al-kitab amanu wa-ttaqaw: and if only the People of the Book had believed and guarded themselves.",
            "bn": "এ আয়াতের আগের অংশটা আহলে কিতাবের প্রতি দীর্ঘ তিরস্কার। ৫:৫৯ জিজ্ঞেস করে, ঈমান ছাড়া আর কোন কারণে তারা মুমিনদের উপর রুষ্ট? ৫:৬০ ঠাট্টার জবাব দেয়। ৫:৬২ ও ৫:৬৩ বলে গুনাহের দিকে তাদের ছুটে চলা আর তাদের আলেমদের নীরবতার কথা। ৫:৬৪ আল্লাহ সম্পর্কে তাদের একটা কথা উদ্ধৃত করে তার জবাব দেয়। এরপর সম্বোধন না বদলে, কোনো বিরতি ছাড়াই কুরআন বলে: ওয়া লাও আন্না আহলাল কিতাবি আমানূ ওয়াত্তাকাও, যদি আহলে কিতাব ঈমান আনত আর তাকওয়া অবলম্বন করত।"
          },
          {
            "en": "As-Sa'di reads the turn as the point of the verse. This, he says, is from His generosity and bounty: having named the ugly deeds of the People of the Book, their faults and their false sayings, He invites them to repentance, and tells them that if they believed and guarded against sins He would expiate their misdeeds, whatever those misdeeds were. The rebuke was real. It was not the last word. The last word in this short run is an offer, and the offer names its terms.",
            "bn": "সা'দী এই মোড়টাকেই আয়াতের মূল কথা হিসেবে দেখেন। তিনি বলেন, এ আল্লাহর দয়া ও দানশীলতা। আহলে কিতাবের মন্দ কাজ, দোষত্রুটি আর বাতিল কথাবার্তার উল্লেখ করার পর তিনি তাদের তওবার দিকে ডাকছেন। জানিয়ে দিচ্ছেন, তারা ঈমান আনলে আর গুনাহ থেকে বেঁচে চললে তিনি তাদের গুনাহ মোচন করে দেবেন, সে গুনাহ যেমনই হোক। তিরস্কারটা সত্যি ছিল, তবে সেটাই শেষ কথা নয়। এ ছোট অংশের শেষ কথা একটা প্রস্তাব, আর প্রস্তাবটা নিজের শর্তও জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verbs, Two Answers",
          "bn": "দুই শর্ত, দুই প্রতিদান"
        },
        "p": [
          {
            "en": "The verse is twelve Arabic words, and it is built as one conditional. Law, if, introduces something that did not happen: had they believed. Al-Qurtubi notes the grammar: anna stands in the nominative position, and the same construction returns in the next verse, wa law annahum aqamu al-tawrat. The condition is two verbs in the past tense, amanu, they believed, and ittaqaw, they guarded themselves. Al-Qurtubi glosses amanu with saddaqu, they affirmed as true.",
            "bn": "আয়াতটি আরবিতে বারোটি শব্দ, আর পুরোটা একটিমাত্র শর্তবাক্য। লাও শব্দটা এমন কিছুর কথা বলে যা ঘটেনি: যদি তারা ঈমান আনত। কুরতুবী ব্যাকরণের দিকটা দেখান। আন্না এখানে রফা অবস্থানে বসেছে, মানে বাক্যে কর্তার জায়গায়, আর পরের আয়াতে ওয়া লাও আন্নাহুম আকামুত তাওরাতা বাক্যে একই গঠন আবার ফিরে আসে। শর্তে দুটি অতীতকালের ক্রিয়া: আমানূ, তারা ঈমান আনল, আর ইত্তাকাও, তারা নিজেদের বাঁচিয়ে চলল। আমানূর অর্থ কুরতুবী করেন সাদ্দাকূ, অর্থাৎ তারা সত্য বলে মেনে নিল।"
          },
          {
            "en": "The answer is two verbs as well, each opened by the lam that answers law, as al-Qurtubi points out: la-kaffarna, We would surely have covered their misdeeds, and la-adkhalnahum, We would surely have admitted them to jannat al-na'im, the Gardens of bliss. The speaker is We, Allah Himself, and the promise is His. The two halves match: two acts asked of them, two acts promised from Him, one removing what lies behind them and one opening what lies ahead.",
            "bn": "জবাবেও দুটি ক্রিয়া, আর প্রতিটির শুরুতে সেই লাম যা লাও-এর জবাব দেয়, কুরতুবী তা উল্লেখ করেন। লাকাফফারনা: আমি অবশ্যই তাদের গুনাহ ঢেকে দিতাম। লাআদখালনাহুম: আমি অবশ্যই তাদের দাখিল করতাম জান্নাতুন নাঈমে, নিয়ামতে ভরা জান্নাতে। বক্তা স্বয়ং আল্লাহ, প্রতিশ্রুতিও তাঁর। দুই অংশ একে অপরের সঙ্গে মেলে। তাদের কাছে চাওয়া হয়েছে দুটি কাজ, আর আল্লাহর পক্ষ থেকে প্রতিশ্রুতিও দুটি। একটি পেছনের বোঝা সরিয়ে দেয়, অন্যটি সামনের পথ খুলে দেয়।"
          },
          {
            "en": "The conditional should be read honestly. Law does not say that the People of the Book are forgiven; it says what would have followed had they met the terms. Nor does it offer the reward for a name or a lineage. The promise is attached to faith together with taqwa, and both verbs are needed. That is the shape of the offer, and it is the same shape whoever reads it.",
            "bn": "শর্তবাক্যটা সৎভাবে পড়া দরকার। লাও বলে না যে আহলে কিতাবকে মাফ করে দেওয়া হয়েছে। বলে, শর্ত পূরণ করলে কী হতো। প্রতিদানটাও কোনো নাম বা বংশের জন্য নয়। প্রতিশ্রুতি বাঁধা ঈমান আর তাকওয়া দুটোর সঙ্গে, আর দুটো ক্রিয়াই লাগবে। প্রস্তাবের চেহারা এটাই, যে-ই পড়ুক না কেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Believed in What, Guarded From What",
          "bn": "কিসে ঈমান, কিসে থেকে বাঁচা"
        },
        "p": [
          {
            "en": "The commentators fill in the two verbs, and their glosses overlap more than they differ. At-Tabari names the People of the Book as the Jews and the Christians, and reads amanu as believing in Allah and in His Messenger Muhammad ﷺ, affirming him, following him and what was sent down to him. Ibn Kathir has believed in Allah and His Messenger. The Muyassar has affirmed Allah and His Messenger. Al-Baghawi is shortest: believed in Muhammad ﷺ.",
            "bn": "তাফসীরকারেরা দুটি ক্রিয়ার ভেতরের কথা খুলে বলেন, আর তাঁদের ব্যাখ্যায় মিলই বেশি, অমিল কম। তাবারীর মতে আহলে কিতাব মানে ইয়াহূদী ও নাসারা। আমানূর অর্থ তিনি করেন আল্লাহ ও তাঁর রাসূল মুহাম্মাদ ﷺ-এর প্রতি ঈমান আনা, তাঁকে সত্য বলে মেনে নেওয়া, তাঁর অনুসরণ করা আর তাঁর প্রতি যা নাযিল হয়েছে তা মানা। ইবন কাসীর বলেন, আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান। মুয়াসসার বলে, আল্লাহ ও তাঁর রাসূলকে সত্য বলে মানা। বাগাভী সবচেয়ে সংক্ষেপে বলেন: মুহাম্মাদ ﷺ-এর প্রতি ঈমান।"
          },
          {
            "en": "As-Sa'di gives the widest list: belief in Allah, His angels, all of His Books and all of His messengers. At-Tabari also relays Qatada, who keeps to the verse's own vocabulary: they believed in what Allah sent down, and guarded against what Allah made unlawful. These are not rival readings. One names the Messenger the People of the Book were being called to, another names the whole of faith, another names the revelation, and each sentence is true of the others.",
            "bn": "সবচেয়ে বড় তালিকা দেন সা'দী: আল্লাহ, তাঁর ফেরেশতা, তাঁর সব কিতাব আর তাঁর সব রাসূলের প্রতি ঈমান। তাবারী কাতাদার কথাও আনেন, যিনি আয়াতের নিজের শব্দের কাছাকাছি থাকেন: আল্লাহ যা নাযিল করেছেন তাতে তারা ঈমান আনত, আর আল্লাহ যা হারাম করেছেন তা থেকে বেঁচে চলত। এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়। কেউ নাম নিয়েছেন সেই রাসূলের, যাঁর দিকে আহলে কিতাবকে ডাকা হচ্ছিল। কেউ নাম নিয়েছেন পুরো ঈমানের, কেউ ওহীর। একজনের কথা অন্যজনের কথার ভেতরেও সত্য।"
          },
          {
            "en": "Ittaqaw gets the same treatment. At-Tabari: they guarded against what Allah forbade them, and kept away from it. Ibn Kathir: they guarded against the forbidden things and sins they used to commit. Al-Qurtubi: shirk and sins. Al-Baghawi: kufr. The Muyassar spells taqwa out in both directions, obeying Allah's commands and avoiding His prohibitions. The glosses are named here side by side, and none of them needs to be chosen over the others.",
            "bn": "ইত্তাকাও শব্দেরও একই রকম ব্যাখ্যা। তাবারী বলেন: আল্লাহ যা নিষেধ করেছেন তা থেকে তারা বেঁচে চলত, দূরে থাকত। ইবন কাসীর বলেন: যে হারাম কাজ আর গুনাহে তারা লিপ্ত ছিল, তা থেকে বাঁচত। কুরতুবী বলেন: শিরক ও গুনাহ থেকে। বাগাভী বলেন: কুফর থেকে। মুয়াসসার তাকওয়াকে দুই দিক থেকেই খুলে বলে: আল্লাহর আদেশ মানা আর তাঁর নিষেধ এড়িয়ে চলা। ব্যাখ্যাগুলো এখানে পাশাপাশি রাখা হলো। একটিকে অন্যগুলোর উপরে বেছে নেওয়ার দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered and Not Exposed",
          "bn": "ঢাকা পড়ে, ফাঁস হয় না"
        },
        "p": [
          {
            "en": "Kaffarna is from the root k-f-r, whose basic sense is to cover. Al-Qurtubi glosses it with a single verb: ghattayna, We covered. At-Tabari draws out the whole picture: We would have effaced their sins, covered them over, and not exposed them by them. Three things are held in that sentence. The record is wiped, what remains is hidden, and the person is spared the disgrace of being shown up for what he did.",
            "bn": "কাফফারনা এসেছে ক-ফ-র ধাতু থেকে, যার মূল অর্থ ঢেকে দেওয়া। কুরতুবী একটি ক্রিয়া দিয়ে এর অর্থ করেন: গাত্তাইনা, আমি ঢেকে দিতাম। তাবারী পুরো ছবিটা খুলে দেন: আমি তাদের গুনাহ মুছে দিতাম, সেগুলো ঢেকে রাখতাম, আর সেগুলোর কারণে তাদের লাঞ্ছিত করতাম না। এক বাক্যে তিনটি কথা। আমলনামা থেকে মুছে যায়, যা বাকি থাকে তা ঢাকা পড়ে, আর মানুষটা নিজের কাজের জন্য সবার সামনে অপমানিত হওয়া থেকে বেঁচে যায়।"
          },
          {
            "en": "Ibn Kathir puts the two promises as a pair: We would have removed from them what they feared and brought them to what they sought. As-Sa'di adds the phrase that gives the verse its reach: He would expiate their misdeeds wa law kanat ma kanat, however great they were. Nothing in the verse limits the misdeeds to small ones, and the passage just before it has listed grave ones: resentment of faith, mockery, devouring what is unlawful, and a saying about Allah Himself.",
            "bn": "ইবন কাসীর দুই প্রতিশ্রুতিকে জোড়া হিসেবে বলেন: যা তারা ভয় করত তা তাদের থেকে সরিয়ে দিতাম, আর যা তারা চাইত তা তাদের পাইয়ে দিতাম। সা'দী এমন একটা কথা যোগ করেন যা আয়াতের পরিধি দেখিয়ে দেয়: আল্লাহ তাদের গুনাহ মোচন করে দিতেন, ওয়া লাও কানাত মা কানাত, সে গুনাহ যেমনই হোক। আয়াতের কোথাও গুনাহকে ছোট গুনাহে সীমিত করা হয়নি। আর ঠিক আগের অংশেই বড় বড় গুনাহের তালিকা এসেছে: ঈমানের প্রতি আক্রোশ, ঠাট্টা, হারাম ভক্ষণ, এমনকি স্বয়ং আল্লাহ সম্পর্কে একটা কথা।"
          },
          {
            "en": "Then the Gardens. At-Tabari explains jannat al-na'im as gardens in which they would live in bliss in the Hereafter, and the Muyassar also places them in the abode of the Hereafter. As-Sa'di describes them as the Gardens in which is whatever souls desire and eyes delight in, wording that echoes 43:71. The order matters: first what weighs on a person is lifted and hidden, and only then is he brought in.",
            "bn": "তারপর জান্নাত। তাবারী জান্নাতুন নাঈমের ব্যাখ্যা করেন এমন বাগান হিসেবে, যেখানে তারা আখিরাতে সুখে থাকবে। মুয়াসসারও একে রাখে আখিরাতের আবাসে। সা'দী বলেন, এ সেই জান্নাত যেখানে আছে মন যা চায় আর চোখ যাতে তৃপ্তি পায়। এ ভাষা ৪৩:৭১ আয়াতের কথা মনে করিয়ে দেয়। ক্রমটাও লক্ষ করার মতো। প্রথমে মানুষের কাঁধের বোঝা নামিয়ে ঢেকে দেওয়া হয়, তারপর তাকে ভেতরে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Terms, Offered Before",
          "bn": "একই শর্ত, আগেও দেওয়া"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith or an occasion of revelation to it; the occasion Ma'arif al-Qur'an reports concerns the saying quoted in 5:64. On 5:65 itself, Ma'arif reads the address as turned to the Jews of the passage, who had not drawn benefit from the guidance given to them, and says that even now, if they took to faith and godliness, Allah could forgive their past sins and admit them to Gardens full of bliss.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি। মাআরিফুল কুরআন যে প্রেক্ষাপট বর্ণনা করে, তা ৫:৬৪ আয়াতে উদ্ধৃত কথাটি নিয়ে। ৫:৬৫ সম্পর্কে মাআরিফুল কুরআনের পাঠ হলো, এখানে সম্বোধন এ অংশের ইয়াহূদীদের প্রতি, যারা তাদের দেওয়া হিদায়াত থেকে উপকার নেয়নি। তবু এখনো যদি তারা ঈমান ও তাকওয়ার পথ ধরে, আল্লাহ তাদের আগের গুনাহ মাফ করে নিয়ামতে ভরা জান্নাতে দাখিল করতে পারেন।"
          },
          {
            "en": "The pair of promises is not new in this surah. In 5:12 Allah takes a covenant from the Children of Israel and says that if they establish prayer, give zakah, believe in His messengers and support them, He will remove their misdeeds and admit them to gardens beneath which rivers flow. Verse 5:65 returns to those two promises, now framed with law: the terms had been given long before. The same pair is offered to the believers in 8:29: if you fear Allah, He will remove your misdeeds and forgive you.",
            "bn": "প্রতিশ্রুতির এ জোড়া এই সূরায় নতুন নয়। ৫:১২ আয়াতে আল্লাহ বনী ইসরাঈলের কাছ থেকে অঙ্গীকার নেন। বলেন, তারা নামায কায়েম করলে, যাকাত দিলে, তাঁর রাসূলদের প্রতি ঈমান আনলে আর তাঁদের সাহায্য করলে তিনি তাদের গুনাহ মোচন করবেন আর এমন জান্নাতে দাখিল করবেন যার নিচে নদী বয়ে চলে। ৫:৬৫ সেই দুই প্রতিশ্রুতিতেই ফিরে আসে, এবার লাও দিয়ে: শর্তগুলো তো অনেক আগেই দেওয়া হয়েছিল। মুমিনদের সামনেও একই জোড়া রাখা হয়েছে ৮:২৯ আয়াতে: তোমরা আল্লাহকে ভয় করলে তিনি তোমাদের গুনাহ মোচন করবেন আর তোমাদের মাফ করবেন।"
          },
          {
            "en": "When Ibn Kathir reaches the next verse, he sets beside it 7:96, where the same two verbs appear: had the people of the towns believed and feared Allah, We would have opened blessings from the heaven and the earth for them. That belongs to 5:66, whose subject is provision in this world, and it is not taken up here. Verse 5:65 speaks of the misdeeds and the Gardens; the verse after it speaks of the earth.",
            "bn": "ইবন কাসীর পরের আয়াতে পৌঁছে তার পাশে রাখেন ৭:৯৬ আয়াতকে, যেখানে এই দুটি ক্রিয়াই আছে: জনপদের লোকেরা যদি ঈমান আনত আর আল্লাহকে ভয় করত, আমি আসমান ও যমীনের বরকত তাদের জন্য খুলে দিতাম। সে আলোচনা ৫:৬৬ আয়াতের, যার বিষয় দুনিয়ার রিযিক। এখানে তা তোলা হচ্ছে না। ৫:৬৫ কথা বলে গুনাহ আর জান্নাত নিয়ে, তার পরের আয়াত কথা বলে দুনিয়া নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Invitation, Never a Weapon",
          "bn": "আহ্বান, কখনো অস্ত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The passage describes what it describes: sayings and conduct among people who held the earlier Books in the time of the Messenger ﷺ, and the verse sets out what would have followed had they believed and guarded themselves. It licenses nothing against any living person or community: no contempt, no hostility, no harm, and no present-day political reading. As-Sa'di's word for the verse is an invitation to repentance, and an invitation is spoken with hope, not with a raised hand.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ অংশ যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: রাসূল ﷺ-এর যুগে আগের কিতাবধারী মানুষদের কিছু কথা ও আচরণ। আর আয়াতটি জানায়, তারা ঈমান আনলে ও তাকওয়া অবলম্বন করলে কী হতো। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অবজ্ঞা নয়, শত্রুতা নয়, ক্ষতি নয়, আজকের রাজনীতিতে টেনে আনাও নয়। সা'দী আয়াতটিকে বলেছেন তওবার আহ্বান। আর আহ্বান জানানো হয় আশা নিয়ে, হাত তুলে নয়।"
          },
          {
            "en": "The Qur'an itself refuses the easy generalisation. In 3:113 it says the People of the Book are not all alike, and in 3:199 it speaks of those among them who believe in Allah and what was revealed to the Muslims and to themselves. The door in 5:65 is also not addressed to them alone in its logic. A Muslim reader with a long run of his own faults stands before the same two terms, and has no seat as the keeper of anyone else's door.",
            "bn": "সহজ ঢালাও কথা কুরআন নিজেই মেনে নেয় না। ৩:১১৩ আয়াতে বলা হয়েছে, আহলে কিতাব সবাই এক রকম নয়। ৩:১৯৯ আয়াত তাদের মধ্যে এমন লোকদের কথা বলে, যারা আল্লাহর প্রতি ঈমান আনে, মুসলমানদের প্রতি যা নাযিল হয়েছে তাতেও, তাদের নিজেদের প্রতি যা নাযিল হয়েছে তাতেও। ৫:৬৫ আয়াতের দরজার যুক্তিও শুধু তাদের জন্য নয়। নিজের দোষের লম্বা তালিকা নিয়ে একজন মুসলিম পাঠকও একই দুই শর্তের সামনে দাঁড়িয়ে। অন্য কারও দরজায় দারোয়ানের আসন তাঁর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door for My Own Record",
          "bn": "আমার নিজের আমলনামার দরজা"
        },
        "p": [
          {
            "en": "Read this way, the verse speaks to a familiar state: the person who has heard himself described, fault by fault, and concludes that the description is final. The passage before 5:65 is as hard as any in the surah, and still the next sentence is law amanu wa-ttaqaw. If that door stands open at the end of such a rebuke, it stands open at the end of mine. Despair is the conclusion the verse does not allow.",
            "bn": "এভাবে পড়লে আয়াতটি এক চেনা অবস্থার কথা বলে। কেউ নিজের দোষগুলো একে একে শুনেছে, আর ধরে নিয়েছে এটাই তার শেষ পরিচয়। ৫:৬৫ আয়াতের আগের অংশ এ সূরার যেকোনো অংশের মতোই কঠিন। তবু ঠিক পরের বাক্যটা হলো লাও আমানূ ওয়াত্তাকাও। এমন তিরস্কারের শেষেও যদি দরজা খোলা থাকে, তাহলে আমার দোষের তালিকার শেষেও খোলা আছে। আয়াত যে সিদ্ধান্তে পৌঁছাতে দেয় না, তা হলো হতাশা।"
          },
          {
            "en": "But the door has terms, and both must be met. Belief that never reaches conduct is one verb without the other; so is careful conduct without belief behind it. In practice that may mean renewing what I affirm, about Allah, His Messenger ﷺ and what was sent down, and then naming one specific thing Allah has forbidden that I still do, and leaving it. Taqwa in the commentators' glosses is always concrete: sins, forbidden things, shirk, kufr.",
            "bn": "তবে দরজার শর্ত আছে, আর দুটোই পূরণ করতে হবে। যে ঈমান আচরণে পৌঁছায় না, তাতে একটা ক্রিয়া আছে, অন্যটা নেই। ঈমান ছাড়া শুধু সাবধানী চালচলনেরও একই দশা। বাস্তবে এর মানে হতে পারে, আল্লাহ, তাঁর রাসূল ﷺ আর নাযিল হওয়া ওহী সম্পর্কে আমি যা মানি তা নতুন করে মনে বসানো। তারপর আল্লাহর নিষেধ করা এমন একটা নির্দিষ্ট কাজ চিহ্নিত করা যা আমি এখনো করি, আর তা ছেড়ে দেওয়া। তাফসীরকারদের ব্যাখ্যায় তাকওয়া সবসময় বাস্তব জিনিস: গুনাহ, হারাম, শিরক, কুফর।"
          },
          {
            "en": "And the promise shapes how I treat others. At-Tabari's gloss on kaffarna includes not exposing them. If He who knows every misdeed offers to cover and not to shame, then the person who has been offered that covering has little ground for broadcasting someone else's past. What is covered for me, I can learn to leave covered for others.",
            "bn": "প্রতিশ্রুতিটা অন্যের সঙ্গে আমার আচরণও গড়ে দেয়। কাফফারনার ব্যাখ্যায় তাবারী বলেছেন, তাদের লাঞ্ছিত না করা। যিনি প্রতিটি গুনাহ জানেন, তিনি যদি ঢেকে রাখার আর অপমান না করার প্রস্তাব দেন, তাহলে যাকে এ প্রস্তাব দেওয়া হয়েছে, অন্যের অতীত ঢাকঢোল পিটিয়ে বলে বেড়ানোর অধিকার তার কোথায়? আমার জন্য যা ঢেকে রাখা হয়, অন্যের বেলায়ও তা ঢাকা থাকতে দেওয়া আমি শিখতে পারি।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions at an Open Door",
          "bn": "খোলা দরজার সামনে প্রশ্ন"
        },
        "p": [
          {
            "en": "Which fault of mine have I described to myself so often that I now treat it as a verdict, when the Qur'an follows even its hardest rebuke with law amanu wa-ttaqaw? When I read a verse that censures another people, do I stop at the censure, or do I read on to the terms, and then hold those terms up to my own life?",
            "bn": "আমার কোন দোষের কথা নিজেকে এতবার বলেছি যে এখন সেটাকে রায় ধরে নিয়েছি, অথচ কুরআন তার কঠিনতম তিরস্কারের পরেও বলে লাও আমানূ ওয়াত্তাকাও? অন্য কোনো জাতির নিন্দার আয়াত পড়লে আমি কি নিন্দাতেই থেমে যাই? নাকি পড়তে থাকি শর্ত পর্যন্ত, তারপর সে শর্তগুলো নিজের জীবনের সামনে ধরি?"
          },
          {
            "en": "Is my faith the kind that changes what I keep away from, or only the kind I would affirm if asked? What one forbidden thing would I have to leave this week for my taqwa to be more than a word? And when I learn of someone else's past, do I treat it the way I hope my own will be treated: covered, and not exposed?",
            "bn": "আমার ঈমান কি আমাকে কোনো কিছু থেকে দূরে রাখে, নাকি জিজ্ঞেস করলে শুধু মুখে স্বীকার করার মতো ঈমান? এ সপ্তাহে কোন একটা হারাম ছাড়লে আমার তাকওয়া শুধু মুখের কথা থাকবে না? আর অন্য কারও অতীত জানতে পারলে আমি কি তার সঙ্গে তেমন আচরণ করি, যেমন আমি নিজের অতীতের বেলায় আশা করি: ঢাকা থাকবে, ফাঁস হবে না?"
          }
        ]
      }
    ]
  },
  "5:68": {
    "sections": [
      {
        "h": {
          "en": "The Sentence to Be Conveyed",
          "bn": "যে কথা পৌঁছে দিতে হবে"
        },
        "p": [
          {
            "en": "Qul ya ahla al-kitab: say, O People of the Book. The verse before it, 5:67, commanded the Messenger to convey what had been sent down to him from his Lord, and promised that Allah would protect him from the people. 5:68 opens with qul, say, and hands him a sentence to convey. At-Tabari reads it in exactly that way: a command from Allah to His Prophet Muhammad ﷺ to deliver this to the Jews and the Christians who lived around the place to which he had emigrated. Ma'arif al-Qur'an adds that the mention of conveying came in between, prompted by a particular need.",
            "bn": "কুল ইয়া আহলাল কিতাব: বলো, হে আহলে কিতাব। ঠিক আগের আয়াত ৫:৬৭-এ রসূল ﷺ-কে হুকুম দেওয়া হয়েছে, রবের কাছ থেকে যা নাযিল হয়েছে তা পৌঁছে দাও, আর আল্লাহ মানুষের হাত থেকে তোমাকে রক্ষা করবেন। ৫:৬৮ শুরু হয় কুল দিয়ে, অর্থাৎ বলো। এবার তাঁর হাতে পৌঁছে দেওয়ার মতো একটা কথা তুলে দেওয়া হলো। তাবারী আয়াতটি ঠিক এভাবেই পড়েন। তাঁর ভাষায়, এ হলো নবী মুহাম্মাদ ﷺ-এর প্রতি আল্লাহর আদেশ: হিজরতের শহরের আশপাশে যে ইয়াহূদী ও নাসারারা বাস করত, তাদের কাছে কথাটা পৌঁছে দাও। মাআরিফুল কুরআন যোগ করে, পৌঁছে দেওয়ার প্রসঙ্গটা মাঝখানে এসেছে একটা বিশেষ প্রয়োজনের কারণে।"
          },
          {
            "en": "The first clause takes up a condition stated two verses earlier. 5:66 said: if only they had upheld the Torah, the Injil and what was sent down to them from their Lord, they would have eaten from above them and from beneath their feet; among them is a moderate community, and many of them, evil is what they do. There the condition was spoken about them. Here it is spoken to them, face to face, and the promise of provision gives way to something more basic still: without upholding, there is no ground to stand on at all.",
            "bn": "আয়াতের প্রথম অংশ দুই আয়াত আগের একটা শর্তকে আবার সামনে আনে। ৫:৬৬ বলেছিল: তারা যদি তাওরাত, ইঞ্জিল আর রবের কাছ থেকে তাদের প্রতি যা নাযিল হয়েছে তা প্রতিষ্ঠা করত, তাহলে উপর থেকে আর পায়ের নিচ থেকে আহার পেত। তাদের মধ্যে একটি মধ্যপন্থী দল আছে, আর অনেকেই যা করে তা মন্দ। সেখানে শর্তটা বলা হয়েছিল তাদের সম্পর্কে। এখানে বলা হচ্ছে সরাসরি তাদেরকেই। রিজিকের প্রতিশ্রুতির জায়গায় এবার আসে আরও গোড়ার কথা: প্রতিষ্ঠা না করলে দাঁড়ানোর মতো কোনো জমিনই থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing, Upholding, Overflowing",
          "bn": "শূন্য ভিত, প্রতিষ্ঠা, সীমা ছাড়ানো"
        },
        "p": [
          {
            "en": "Lastum 'ala shay'in: you are not upon anything. Shay' means a thing, any thing, so its negation leaves nothing over, and the preposition 'ala pictures a person standing on a foundation. The commentators supply what the foundation would have been. Ibn Kathir: not upon anything of religion. The Muyassar: you have no share of religion. As-Sa'di: nothing of the matters of religion. At-Tabari: nothing of what you claim to be upon, neither of what Musa (AS) brought you, O Jews, nor of what 'Isa (AS) brought you, O Christians.",
            "bn": "লাসতুম আলা শাইয়িন: তোমরা কোনো কিছুর উপরই নেই। শাইউন মানে কোনো জিনিস, যেকোনো জিনিস। তাকে নাকচ করলে আর কিছুই বাকি থাকে না। আলা অব্যয়টি এমন মানুষের ছবি আঁকে, যে কোনো ভিতের উপর দাঁড়িয়ে আছে। ভিতটা কী হতে পারত, তাফসীরকারেরা তা বলে দেন। ইবন কাসীর বলেন, দ্বীনের কোনো কিছুর উপর নও। মুয়াসসার বলে, দ্বীনের কোনো অংশই তোমাদের ভাগে নেই। সা'দী বলেন, দ্বীনি বিষয়ের কোনোটির উপরই নও। তাবারী বলেন, তোমরা যার উপর আছ বলে দাবি করো তার কিছুরই উপর নও। হে ইয়াহূদীরা, মূসা (আঃ) যা এনেছিলেন তার উপরও নও, আর হে নাসারারা, ঈসা (আঃ) যা এনেছিলেন তার উপরও নও।"
          },
          {
            "en": "Hatta tuqimu: until you uphold, from the root q-w-m, to stand. It is the verb of aqimu as-salah, establish the prayer, in 2:43, and the commentators read it as making a book stand up in a life. As-Sa'di: that you make the two of them stand, by believing in them, following them and holding to everything they call to. Al-Baghawi: that you uphold their rulings and what is obligatory on you in them. At-Tabari: that you act upon all of it, believe in what it contains of faith in Muhammad ﷺ, and affirm that all of it is from Allah.",
            "bn": "হাত্তা তুকীমূ: যতক্ষণ না তোমরা প্রতিষ্ঠা করো। ধাতু ক-ও-ম, মানে দাঁড়ানো। ২:৪৩-এ আকীমুস সালাহ, নামায কায়েম করো, সেখানেও এই একই ক্রিয়া। তাফসীরকারেরা একে পড়েন কিতাবকে জীবনের ভেতরে দাঁড় করানো অর্থে। সা'দীর ভাষায়, দুটি কিতাবকে দাঁড় করাও: তাদের প্রতি ঈমান এনে, তাদের অনুসরণ করে, আর তারা যেদিকে ডাকে তার সবকিছু আঁকড়ে ধরে। বাগাভী বলেন, তাদের বিধান আর তাতে তোমাদের উপর যা ফরয তা কায়েম করো। তাবারী বলেন, পুরোটার উপর আমল করো, তাতে মুহাম্মাদ ﷺ-এর প্রতি ঈমানের যে কথা আছে তা বিশ্বাস করো, আর মেনে নাও যে এর সবটাই আল্লাহর কাছ থেকে।"
          },
          {
            "en": "The second half repeats words from 5:64: what was sent down to you will surely increase many of them in tughyan and kufr. Al-Qurtubi defines tughyan as passing the limit in wrongdoing: wrongdoing has minor and major forms, and whoever passes beyond the minor has transgressed, as in 96:6. At-Tabari glosses tughyan as excess in denying the Prophet ﷺ, beyond what they had shown before the Furqan came down, and kufr as rejecting his prophethood. Fa-la ta'sa, do not grieve: both men cite a rajaz line for the word, his eyes streamed from excess of asa, grief.",
            "bn": "আয়াতের দ্বিতীয় ভাগে ৫:৬৪-এর কথাই ফিরে এসেছে: তোমার প্রতি যা নাযিল হয়েছে, তা তাদের অনেকের তুগইয়ান আর কুফর অবশ্যই বাড়িয়ে দেবে। কুরতুবীর সংজ্ঞায় তুগইয়ান মানে জুলুমে সীমা পার হয়ে যাওয়া। জুলুমের ছোট রূপ আছে, বড় রূপও আছে। যে ছোটর সীমা পেরিয়ে যায়, সে-ই তুগইয়ান করল, যেমন ৯৬:৬-এ। তাবারী তুগইয়ানের ব্যাখ্যা দেন নবী ﷺ-কে অস্বীকারে বাড়াবাড়ি হিসেবে, ফুরকান নাযিলের আগে যতটা ছিল তার চেয়েও বেশি। আর কুফর মানে তাঁর নবুওয়াত অস্বীকার করা। ফালা তা'সা, দুঃখ করো না: শব্দটির প্রমাণে দুজনেই রাজায ছন্দের একটি পঙক্তি আনেন। অতিরিক্ত আসা, মানে শোকে তার দুচোখ বেয়ে অশ্রু গড়াল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Third Thing Named",
          "bn": "তালিকার তৃতীয় নাম"
        },
        "p": [
          {
            "en": "Three things are to be upheld: the Torah, the Injil, and wa ma unzila ilaykum min rabbikum, what was sent down to you from your Lord. Several commentators say the third is the Quran. At-Tabari: what Muhammad ﷺ brought you of the Furqan. Ibn Kathir reports from Layth ibn Abi Sulaym, from Mujahid: it means the Mighty Quran. The Muyassar: what Muhammad ﷺ brought you of the Quran. Ma'arif al-Qur'an calls this the view of the majority of commentators among the Companions and their successors, the Quran having been sent through the Prophet ﷺ to every community he called, Jews and Christians included.",
            "bn": "প্রতিষ্ঠা করতে হবে তিনটি জিনিস: তাওরাত, ইঞ্জিল, আর ওয়া মা উনযিলা ইলাইকুম মিন রাব্বিকুম, তোমাদের রবের কাছ থেকে তোমাদের প্রতি যা নাযিল হয়েছে। একাধিক তাফসীরকার বলেন, তৃতীয়টি হলো কুরআন। তাবারীর ভাষায়, মুহাম্মাদ ﷺ তোমাদের কাছে যে ফুরকান নিয়ে এসেছেন। ইবন কাসীর লাইস ইবন আবী সুলাইমের সূত্রে মুজাহিদ থেকে বর্ণনা করেন: এর মানে মহান কুরআন। মুয়াসসার বলে, মুহাম্মাদ ﷺ তোমাদের কাছে যে কুরআন এনেছেন। মাআরিফুল কুরআনের মতে সাহাবী ও তাবেয়ীদের মধ্যে অধিকাংশ তাফসীরকারের মত এটাই। কারণ কুরআন নবী ﷺ-এর মাধ্যমে পাঠানো হয়েছে তাঁর দাওয়াতের আওতায় থাকা সব জাতির কাছে, ইয়াহূদী ও নাসারাও তার মধ্যে।"
          },
          {
            "en": "At-Tabari also records Ibn Zayd's remark: so we have become among the People of the Book. The Torah is for the Jews, the Injil for the Christians, and what was sent down to you from your Lord is what was sent down to us from our Lord; you stand on nothing until you uphold, that is, until you act on what is in it. Ma'arif al-Qur'an applies the condition twice: descent from prophets, learning and spiritual striving would not save the People of the Book without following the Divine Shari'ah, and for Muslims too no spiritual path, exertion, unveiling or inspiration saves without full adherence to it.",
            "bn": "তাবারী এ আয়াতে ইবন যায়দের একটি মন্তব্যও এনেছেন: তাহলে তো আমরাও আহলে কিতাবের দলে পড়ে গেলাম। তাওরাত ইয়াহূদীদের জন্য, ইঞ্জিল নাসারাদের জন্য। আর তোমাদের রবের কাছ থেকে তোমাদের প্রতি যা নাযিল হয়েছে, তা হলো আমাদের রবের কাছ থেকে আমাদের প্রতি যা নাযিল হয়েছে। প্রতিষ্ঠা না করা পর্যন্ত, মানে তাতে যা আছে তার উপর আমল না করা পর্যন্ত, তোমরা কোনো কিছুর উপর নও। মাআরিফুল কুরআন শর্তটা দুই দিকেই খাটায়। আল্লাহর শরীআত না মানলে নবীদের বংশধর হওয়া, জ্ঞান বা সাধনা আহলে কিতাবকে বাঁচাবে না। আর মুসলিমদের বেলাতেও শরীআত পুরোপুরি মেনে না চললে কোনো তরিকা, মুজাহাদা, কাশফ বা ইলহাম মুক্তি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Books That Confirm One Another",
          "bn": "এক কিতাব আরেক কিতাবের সাক্ষী"
        },
        "p": [
          {
            "en": "At-Tabari explains why upholding has to take in all three. Affirm that all of it is from Allah, he writes, deny nothing of it, and do not make distinctions between Allah's messengers, believing in some and disbelieving in others; for disbelief in one of these is disbelief in all of them, since the books of Allah confirm one another, and whoever denies part of them has denied the whole. Ibn Kathir makes the same link from the other end: among what the earlier books contain is the command to follow Muhammad ﷺ, believe in his mission and follow his law.",
            "bn": "তিনটিকেই কেন প্রতিষ্ঠা করতে হবে, তাবারী তার ব্যাখ্যা দেন। তিনি লেখেন, মেনে নাও যে এর সবটাই আল্লাহর কাছ থেকে, কোনো অংশ অস্বীকার কোরো না। আল্লাহর রসূলদের মধ্যে ভেদাভেদও কোরো না যে কাউকে মানবে আর কাউকে মানবে না। কারণ এর একটিকে অস্বীকার করা মানে সবগুলোকে অস্বীকার করা। আল্লাহর কিতাবগুলো একে অন্যকে সত্যায়ন করে, তাই যে এর কিছু অংশ অস্বীকার করে, সে পুরোটাই অস্বীকার করে। ইবন কাসীর একই যোগসূত্র টানেন উল্টো দিক থেকে। আগের কিতাবগুলোতেই আছে মুহাম্মাদ ﷺ-এর অনুসরণের আদেশ, তাঁর আগমনের প্রতি ঈমান আর তাঁর শরীআত অনুসরণের নির্দেশ।"
          },
          {
            "en": "That raises a question the commentators answer differently. How can three books be upheld together when a later one changed rulings of the one before? Al-Qurtubi records from Abu Ali that the verse may have come before the two earlier books were abrogated. Ma'arif al-Qur'an answers another way: since each book that came changed some rulings of the one before it, following the ruling that replaced is itself acting on both books, while holding to the replaced ruling goes against both. Both answers are kept here, each as its author gives it.",
            "bn": "এখান থেকে একটা প্রশ্ন ওঠে, যার উত্তর তাফসীরকারেরা ভিন্নভাবে দেন। পরের কিতাব যখন আগের কিতাবের কিছু বিধান বদলে দিয়েছে, তখন তিনটি কিতাব একসঙ্গে প্রতিষ্ঠা করা যায় কীভাবে? কুরতুবী আবূ আলীর বরাতে উল্লেখ করেন, হতে পারে আয়াতটি আগের দুই কিতাবের বিধান রহিত হওয়ার আগের। মাআরিফুল কুরআন উত্তর দেয় অন্যভাবে। প্রতিটি নতুন কিতাব আগেরটির কিছু বিধান বদলেছে, তাই বদলে আসা নতুন বিধান মানাটাই দুই কিতাবের উপর আমল। আর রহিত বিধান আঁকড়ে থাকা দুটোরই বিরুদ্ধে যায়। দুটো উত্তরই এখানে রাখা হলো, যিনি যেভাবে দিয়েছেন সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Visitors and Their Answer",
          "bn": "চারজন আগন্তুক ও তাদের জবাব"
        },
        "p": [
          {
            "en": "At-Tabari carries a report of the occasion through Muhammad ibn Ishaq, from Muhammad ibn Abi Muhammad, the client of Zayd ibn Thabit, from Ikrimah or from Sa'id ibn Jubayr, the chain itself unsure which of the two, from Ibn Abbas (RA). Rafi' ibn Harithah, Sallam ibn Mishkam, Malik ibn as-Sayf and Rafi' ibn Huraymilah came to the Messenger of Allah ﷺ and asked: do you not claim to be on the way and religion of Ibrahim, to believe in the Torah that we have, and to bear witness that it is the truth from Allah?",
            "bn": "তাবারী এ আয়াতের প্রেক্ষাপট নিয়ে একটি বর্ণনা এনেছেন। সূত্রটি এরকম: মুহাম্মাদ ইবন ইসহাক, তিনি যায়দ ইবন সাবিতের মাওলা মুহাম্মাদ ইবন আবী মুহাম্মাদ থেকে, তিনি ইকরিমা অথবা সাঈদ ইবন জুবাইর থেকে, আর তিনি ইবন আব্বাস (রাঃ) থেকে। এ দুজনের কোনজন, সনদে সেটা নিশ্চিত করে বলা নেই। বর্ণনায় আছে, রাফি' ইবন হারিসা, সাল্লাম ইবন মিশকাম, মালিক ইবন সাইফ আর রাফি' ইবন হুরাইমিলা রসূলুল্লাহ ﷺ-এর কাছে এসে জিজ্ঞেস করল: আপনি কি দাবি করেন না যে আপনি ইবরাহীম (আঃ)-এর মিল্লাত ও দ্বীনের উপর আছেন, আমাদের কাছে থাকা তাওরাতের প্রতি ঈমান রাখেন, আর সাক্ষ্য দেন যে তা আল্লাহর কাছ থেকে আসা সত্য?"
          },
          {
            "en": "He said: yes, but you have introduced new things, denied what is in it of the covenant taken from you, and concealed of it what you were commanded to make clear to people, and I am free of what you have introduced. They said: we hold to what is in our hands, we are upon truth and guidance, and we will not believe in you or follow you. Then Allah sent down this verse. That is Ibn Abbas's report as at-Tabari carries it; he gives it no grading, and the edition's note traces it to Ibn Hisham's Sirah.",
            "bn": "তিনি বললেন: হ্যাঁ, কিন্তু তোমরা তাতে নতুন জিনিস ঢুকিয়েছ, তোমাদের কাছ থেকে নেওয়া অঙ্গীকারের যা তাতে আছে তা অস্বীকার করেছ, আর মানুষের কাছে যা স্পষ্ট করে বলার হুকুম ছিল তা গোপন করেছ। তোমাদের এসব নতুন সংযোজন থেকে আমি মুক্ত। তারা বলল: আমাদের হাতে যা আছে আমরা তা-ই ধরে থাকব, আমরাই সত্য ও হিদায়াতের উপর আছি। আপনার প্রতি ঈমানও আনব না, আপনার অনুসরণও করব না। তখন আল্লাহ এই আয়াত নাযিল করলেন। এ হলো তাবারীর বহন করা ইবন আব্বাস (রাঃ)-এর বর্ণনা। তাবারী এর কোনো মান নির্ধারণ করেননি, আর মুদ্রিত সংস্করণের টীকায় একে ইবন হিশামের সীরাতে চিহ্নিত করা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gives a shorter version from Ibn Abbas without a chain: a group of Jews asked whether he affirmed that the Torah was truth from Allah; he said yes; they said, then we believe in it and in nothing besides it, and the verse came down. No commentator read for this verse attaches a sound hadith to it. The verse itself names no one. What it answers is a position: holding a book while refusing what the book itself points to, and that position is not confined to one community or one century.",
            "bn": "কুরতুবী সনদ ছাড়াই ইবন আব্বাস (রাঃ) থেকে একটি সংক্ষিপ্ত রূপ দিয়েছেন। ইয়াহূদীদের একটি দল তাঁকে জিজ্ঞেস করল, তিনি কি স্বীকার করেন যে তাওরাত আল্লাহর কাছ থেকে আসা সত্য? তিনি বললেন, হ্যাঁ। তারা বলল, তাহলে আমরা ওটার উপরই ঈমান রাখব, ওটা ছাড়া আর কিছুর উপর নয়। তখন আয়াতটি নাযিল হলো। এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আয়াত নিজে কারও নাম নেয় না। আয়াত জবাব দিচ্ছে একটা অবস্থানের: হাতে কিতাব রাখা, অথচ কিতাব নিজে যেদিকে ইশারা করে সেদিকে যেতে অস্বীকার করা। এ অবস্থান কোনো এক জাতি বা এক যুগের মধ্যে সীমাবদ্ধ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Consolation, Not a Ban on Sorrow",
          "bn": "দুঃখে নিষেধ নয়, সান্ত্বনা"
        },
        "p": [
          {
            "en": "Fa-la ta'sa 'ala al-qawm al-kafirin: so do not grieve over the disbelieving people. Al-Qurtubi calls this a consolation for the Prophet ﷺ and not a prohibition of grief, since grief is not within a person's power; it is consolation, and a prohibition of exposing oneself to grief. He notes that he has treated the meaning fully at the end of Al 'Imran. Ibn Kathir: do not be sad over them, and do not let that from them unsettle you. Ma'arif al-Qur'an: let it be no cause of grief to him, nor should he have any sympathetic concern for them.",
            "bn": "ফালা তা'সা আলাল কাওমিল কাফিরীন: কাজেই কাফির সম্প্রদায়ের জন্য দুঃখ করো না। কুরতুবী বলেন, এটি নবী ﷺ-এর জন্য সান্ত্বনা, দুঃখ করতে নিষেধ নয়। কারণ দুঃখ মানুষের নিয়ন্ত্রণে থাকে না। এটি সান্ত্বনা, আর নিজেকে দুঃখের মুখে ঠেলে দিতে নিষেধ। তিনি জানান, এ অর্থের পূর্ণ আলোচনা আলে ইমরানের শেষে করা হয়ে গেছে। ইবন কাসীর বলেন, তাদের জন্য দুঃখ কোরো না, তাদের এ আচরণ যেন তোমাকে বিচলিত না করে। মাআরিফুল কুরআনের ভাষায়, এটা যেন তাঁর দুঃখের কারণ না হয়, তাদের জন্য সহানুভূতির উদ্বেগও যেন না থাকে।"
          },
          {
            "en": "At-Tabari gives the consolation a reason: do not grieve, Muhammad, over their denial of you, for such conduct had been a habit of theirs with their own prophets, so how would it be otherwise with you? The Muyassar names the cause it sees behind the increase: envy, because Allah sent him with this final message, in which He made their faults plain. At-Tabari records from Ibn Abbas, through Ali ibn Abi Talhah, that what increases them is the Furqan. The verse says many of them, not all of them, and 5:66 has already named a moderate community among them.",
            "bn": "তাবারী সান্ত্বনার একটা কারণও বলেন: হে মুহাম্মাদ, তারা তোমাকে অস্বীকার করছে বলে দুঃখ কোরো না। নিজেদের নবীদের সঙ্গেও তাদের এমন আচরণ অভ্যাসে পরিণত হয়েছিল, তোমার বেলায় তা আলাদা হবে কেন? বেড়ে যাওয়ার পেছনে মুয়াসসার যে কারণ দেখে, তা হলো হিংসা। আল্লাহ তাঁকে এই শেষ রিসালাত দিয়ে পাঠিয়েছেন, আর তাতে তাদের দোষত্রুটি স্পষ্ট করে দিয়েছেন। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, যা তাদের বাড়িয়ে দেয় তা হলো ফুরকান। আয়াত বলছে তাদের অনেকের কথা, সবার নয়। আর ৫:৬৬ আগেই তাদের মধ্যে একটি মধ্যপন্থী দলের কথা বলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hard Sentence, Courteously Addressed",
          "bn": "কঠিন কথা, ভদ্র সম্বোধন"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a position taken by people who held the earlier books, an increase in rejection among many of them, and an occasion that Ibn Abbas reports about four named men. It licenses nothing against any living person or community: no contempt, no hostility, no harm. Its address is ya ahl al-kitab, a name drawn from the book they carry, and its first word is qul, say. The Messenger ﷺ is given a sentence to speak, not a hand to raise.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: আগের কিতাবধারী মানুষদের একটি অবস্থান, তাদের অনেকের মধ্যে প্রত্যাখ্যান বেড়ে যাওয়া, আর ইবন আব্বাস (রাঃ)-এর বর্ণিত চারজন নির্দিষ্ট লোকের একটি ঘটনা। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুরই অনুমতি এ আয়াত দেয় না। অবজ্ঞার নয়, শত্রুতার নয়, ক্ষতির তো নয়ই। আয়াতের সম্বোধন ইয়া আহলাল কিতাব, তারা যে কিতাব বহন করে সেই কিতাবের নামেই ডাকা। আর প্রথম শব্দটি কুল, বলো। রসূল ﷺ-কে দেওয়া হয়েছে বলার মতো একটা কথা, হাত তোলার অনুমতি নয়।"
          },
          {
            "en": "Tone follows from that. A Muslim who quotes this verse to a Jew or a Christian is quoting a claim the Quran makes about the ground of religion, and the honest way to carry it is the verse's own: name people by what they hold, say the hard thing plainly, and leave the result with Allah. Ibn Zayd's remark puts the one who quotes it under the same measure. The verse names a third thing to be upheld, and the Muslim is the one holding it. The question asked of the People of the Book is asked of him too.",
            "bn": "সুরটাও সেখান থেকেই আসে। কোনো মুসলিম যখন এ আয়াত কোনো ইয়াহূদী বা খ্রিস্টানকে শোনান, তিনি আসলে দ্বীনের ভিত নিয়ে কুরআনের একটি দাবি তুলে ধরছেন। তা বহন করার সৎ পথ আয়াতের নিজের পথ: মানুষকে ডাকুন তারা যা ধারণ করে সেই নামে, কঠিন কথাটা পরিষ্কার করে বলুন, আর ফলাফল আল্লাহর হাতে ছেড়ে দিন। ইবন যায়দের মন্তব্য যিনি উদ্ধৃত করছেন তাঁকেও একই মাপকাঠিতে দাঁড় করায়। আয়াত প্রতিষ্ঠা করার জন্য তৃতীয় যে জিনিসের নাম নেয়, সেটা তো মুসলিমের হাতেই। আহলে কিতাবকে যে প্রশ্ন করা হয়েছে, সে প্রশ্ন তাকেও করা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ground Under My Own Feet",
          "bn": "আমার নিজের পায়ের নিচের মাটি"
        },
        "p": [
          {
            "en": "Two practices come out of the verse. The first is to measure my own standing by what I uphold, not by what I own: the mushaf on the shelf, the surahs I can recite, the arguments I can make. Ma'arif's list cuts close, because lineage, learning and spiritual effort are exactly what a religious person is tempted to count instead. The second is the Prophet's ﷺ stance at the verse's end: convey the truth clearly, then do not let grief consume me when people turn away, since 5:67 closes by placing guidance with Allah: Allah does not guide the disbelieving people.",
            "bn": "আয়াত থেকে দুটি অভ্যাস বেরিয়ে আসে। প্রথমটি হলো নিজের অবস্থান মাপা আমি কী মেনে চলি তা দিয়ে, আমার কাছে কী আছে তা দিয়ে নয়। তাকে রাখা মুসহাফ, মুখস্থ সূরা, যুক্তি দেওয়ার দক্ষতা, এসব দিয়ে নয়। মাআরিফের তালিকাটা গায়ে লাগে। বংশ, জ্ঞান আর আধ্যাত্মিক সাধনা, দ্বীনদার মানুষ ঠিক এগুলোকেই আমলের বদলে গুনতে প্রলুব্ধ হয়। দ্বিতীয়টি আয়াতের শেষে নবী ﷺ-এর অবস্থান: সত্যটা স্পষ্ট করে পৌঁছে দেওয়া, তারপর মানুষ মুখ ফিরিয়ে নিলে দুঃখে নিজেকে শেষ না করা। কারণ ৫:৬৭ শেষ হয়েছে হিদায়াতের ভার আল্লাহর হাতে রেখে: আল্লাহ কাফির সম্প্রদায়কে হিদায়াত দেন না।"
          },
          {
            "en": "Which instruction of the Quran do I know well and still do not live by? If someone measured my religion by what I uphold rather than by what I can quote, what would they find under my feet? When someone I care for turns away from what I say, does my grief make me harsh, or silent, or does it send me back to conveying with more care? And when I speak about other faiths, is my tone as courteous as O People of the Book, and my words as clear as you stand on nothing?",
            "bn": "কুরআনের কোন নির্দেশটা আমি ভালো করে জানি, অথচ এখনো মেনে চলি না? আমি কতটুকু উদ্ধৃত করতে পারি তা নয়, কতটুকু মেনে চলি তা দিয়ে যদি কেউ আমার দ্বীন মাপে, আমার পায়ের নিচে সে কী পাবে? প্রিয় কেউ আমার কথা থেকে মুখ ফিরিয়ে নিলে আমার দুঃখ কি আমাকে রূঢ় করে দেয়, নাকি চুপ করিয়ে দেয়? নাকি আরও যত্ন নিয়ে পৌঁছে দেওয়ার কাজে ফিরিয়ে আনে? আর অন্য ধর্মের কথা বলার সময় আমার সুর কি 'হে আহলে কিতাব' ডাকের মতো ভদ্র, আর আমার কথা কি 'তোমরা কোনো ভিত্তির উপর নও'-এর মতো স্পষ্ট?"
          }
        ]
      }
    ]
  },
  "5:72": {
    "sections": [
      {
        "h": {
          "en": "The Surah Says It Twice",
          "bn": "সূরা কথাটা দুবার বলে"
        },
        "p": [
          {
            "en": "The verse opens with words the surah has used once already. 5:17 began with the same clause, they have certainly disbelieved who say that Allah is the Messiah, son of Maryam, and answered it with a question about power: who could prevent Allah if He intended to destroy the Messiah, his mother and everyone on earth? 5:72 repeats the clause and answers it differently, with the Messiah's own words. Just before it, 5:70-71 recall the covenant of the Children of Israel and how, again and again, they became blind and deaf.",
            "bn": "আয়াতের শুরুর কথাগুলো সূরায় আগেও একবার এসেছে। ৫:১৭ আয়াত শুরু হয়েছিল একই বাক্যে: যারা বলে মারইয়ামের পুত্র মাসীহই আল্লাহ, তারা অবশ্যই কুফরি করেছে। সেখানে জবাব এসেছিল ক্ষমতা নিয়ে একটি প্রশ্নে: আল্লাহ যদি মাসীহ, তাঁর মা আর পৃথিবীর সবাইকে ধ্বংস করতে চান, কে তাঁকে ঠেকাবে? ৫:৭২ আয়াত একই বাক্য আবার বলে, কিন্তু জবাব দেয় অন্যভাবে, মাসীহের নিজের কথা দিয়ে। ঠিক এর আগে ৫:৭০ ও ৫:৭১ আয়াত মনে করিয়ে দেয় বনী ইসরাঈলের অঙ্গীকারের কথা, আর তারা কীভাবে বারবার অন্ধ ও বধির হয়ে গিয়েছিল।"
          },
          {
            "en": "After it, 5:73 addresses a second claim, that Allah is the third of three, and 5:74 asks, will they not repent to Allah and seek His forgiveness, since He is Forgiving and Merciful. 5:75 then says what the Messiah was: a messenger, before whom messengers passed, with a mother who was a supporter of truth, and both of them used to eat food. No occasion of revelation is established for 5:72 on its own. It belongs to the surah's sustained address to the People of the Scripture, and its place in that address is the passage about what is said of Isa (AS).",
            "bn": "এর পরে ৫:৭৩ আয়াত দ্বিতীয় একটি দাবির দিকে ফেরে: আল্লাহ তিনজনের একজন। আর ৫:৭৪ আয়াত প্রশ্ন করে, তারা কি আল্লাহর কাছে তওবা করবে না, তাঁর কাছে মাফ চাইবে না? তিনি তো ক্ষমাশীল, দয়ালু। তারপর ৫:৭৫ আয়াত বলে মাসীহ আসলে কী ছিলেন: একজন রাসূল, যাঁর আগে আরও রাসূল গত হয়েছেন। তাঁর মা ছিলেন সত্যপন্থী নারী, আর দুজনেই খাবার খেতেন। ৫:৭২ আয়াতের নিজস্ব কোনো প্রতিষ্ঠিত শানে নুজুল নেই। আহলে কিতাবের উদ্দেশে সূরার যে টানা ভাষণ, এটি তারই অংশ। সেই ভাষণের যে অংশে ঈসা (আঃ) সম্পর্কে লোকের কথার আলোচনা, এর জায়গা সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Laqad, the Messiah, My Lord and Yours",
          "bn": "লাকাদ, মাসীহ, আমার রব ও তোমাদের রব"
        },
        "p": [
          {
            "en": "Laqad kafara: they have certainly disbelieved. The opening is la with qad, the two particles Arabic stacks for an emphatic, settled statement, and the verse begins with the verdict before it gives the claim. Al-Masih is the title the Quran uses for Isa (AS) alongside his name, and the commentators give more than one account of its derivation from the root m-s-h, to wipe or to anoint. Ibn Maryam, son of Maryam, is how the Quran names him again and again, tying him to his mother because no father is in the story.",
            "bn": "লাকাদ কাফারা: তারা অবশ্যই কুফরি করেছে। শুরুটা লা আর কাদ দিয়ে, যে দুটি অব্যয় আরবি একসঙ্গে বসায় জোরালো, চূড়ান্ত কথা বলতে। দাবিটা বলার আগেই আয়াত রায় দিয়ে শুরু করে। আল-মাসীহ সেই উপাধি, যা কুরআন ঈসা (আঃ)-এর নামের পাশে ব্যবহার করে। ম-স-হ মূল থেকে, যার মানে মোছা বা তেল মাখানো, এই উপাধি কীভাবে এল, সে নিয়ে মুফাসসিররা একাধিক ব্যাখ্যা দেন। ইবনে মারইয়াম, মারইয়ামের পুত্র, কুরআন তাঁকে বারবার এই নামেই ডাকে, মায়ের সঙ্গে জুড়ে দিয়ে, কারণ এই কাহিনিতে কোনো বাবা নেই।"
          },
          {
            "en": "Then the witness: wa qala al-Masih, and the Messiah said. What he said is quoted: ya Bani Isra'il, u'budu Allaha rabbi wa rabbakum, O Children of Israel, worship Allah, my Lord and your Lord. Rabbi, my Lord, comes before rabbakum, your Lord, and the two are joined by one conjunction, so that the speaker names himself as a servant first and then places his hearers beside him. The verse refutes the claim about him with nothing but his own sentence, and the sentence is a command to worship someone else.",
            "bn": "তারপর সাক্ষী: ওয়া কালাল মাসীহ, আর মাসীহ বলেছেন। কুরআন তাঁর কথাটা হুবহু তুলে ধরে: ইয়া বানী ইসরাঈল, উ'বুদুল্লাহা রব্বী ওয়া রব্বাকুম, হে বনী ইসরাঈল, আল্লাহর ইবাদত করো, যিনি আমার রব ও তোমাদের রব। আগে আসে রব্বী, আমার রব; তারপর রব্বাকুম, তোমাদের রব। দুটিকে জুড়েছে একটিমাত্র ওয়া। ফলে বক্তা আগে নিজেকে বান্দা হিসেবে দাঁড় করান, তারপর শ্রোতাদের নিজের পাশে বসান। তাঁর সম্পর্কে করা দাবি আয়াত খণ্ডন করে কেবল তাঁর নিজের বাক্য দিয়ে, আর সেই বাক্য হলো অন্য কারও ইবাদতের হুকুম।"
          },
          {
            "en": "Innahu man yushrik billah: indeed, whoever associates others with Allah. Yushrik is from sh-r-k, to make a partner, to give a share. Faqad harrama Allahu 'alayhi al-jannah: Allah has forbidden him Paradise; harrama is the verb of making a thing haram. Wa ma'wahu an-nar: his refuge is the Fire. Ma'wa is from a-w-y, the place a person returns to for shelter at the end of the day. Wa ma liz-zalimina min ansar closes it: for the wrongdoers, no helpers, and the min makes the negation total.",
            "bn": "ইন্নাহু মাই ইউশরিক বিল্লাহ: নিশ্চয়ই যে আল্লাহর সঙ্গে শরিক করে। ইউশরিক শব্দটি শ-র-ক মূল থেকে, যার মানে অংশীদার বানানো, ভাগ দেওয়া। ফাকাদ হাররামাল্লাহু আলাইহিল জান্নাহ: আল্লাহ তার ওপর জান্নাত হারাম করেছেন; হাররামা মানে কোনো জিনিসকে হারাম করে দেওয়া। ওয়া মা'ওয়াহুন নার: তার ঠিকানা জাহান্নাম। মা'ওয়া শব্দটি আ-ও-য় মূল থেকে, দিনের শেষে আশ্রয়ের জন্য মানুষ যেখানে ফেরে, সেই জায়গা। ওয়া মা লিজ জালিমীনা মিন আনসার দিয়ে শেষ: জালিমদের কোনো সাহায্যকারী নেই। আর মিন যোগ হওয়ায় না-টা পুরোপুরি হয়ে যায়: একজনও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentators Say, and How",
          "bn": "মুফাসসিররা কী বলেন, কীভাবে বলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir names the Christian sects of his day and says the verse is about those among them who say that Isa is Allah, exalted is He above what they attribute to Him. His refutation is the Messiah's own record: the first words the infant spoke in 19:30 were, I am the servant of Allah, not I am Allah, nor I am the son of Allah, and when he was sent as a man he commanded worship of his Lord and their Lord. At-Tabari reads the verse the same way, as a claim set against the Messiah's own command to the Children of Israel.",
            "bn": "ইবনে কাসীর তাঁর সময়ের খ্রিস্টান ফিরকাগুলোর নাম নেন আর বলেন, আয়াতটি তাদের মধ্যে যারা বলে ঈসাই আল্লাহ, তাদের নিয়ে। তারা আল্লাহর প্রতি যা আরোপ করে, তিনি তার বহু ঊর্ধ্বে। ইবনে কাসীরের খণ্ডনের ভিত্তি মাসীহের নিজের কথা: ১৯:৩০ আয়াতে শিশুটির প্রথম কথা ছিল, আমি আল্লাহর বান্দা। তিনি বলেননি, আমি আল্লাহ, বা আমি আল্লাহর পুত্র। আর বড় হয়ে নবী হিসেবে প্রেরিত হওয়ার পর তিনি হুকুম দিলেন নিজের রব ও তাদের রবের ইবাদত করতে। তাবারীও আয়াতটি একইভাবে বোঝেন: একদিকে একটি দাবি, অন্যদিকে বনী ইসরাঈলের প্রতি মাসীহের নিজের হুকুম।"
          },
          {
            "en": "As-Sa'di draws out why the argument is built this way. The strongest witness against a claim about a man is the man himself, and the Messiah's command places him among the servants he addressed. Ibn Kathir then reads the last clause, whoever associates others with Allah, beside 4:48, that Allah does not forgive association with Him but forgives what is less than that for whom He wills, and beside the call of the people of the Fire in 7:50, answered with the words that Allah has forbidden both to the disbelievers.",
            "bn": "যুক্তিটা কেন এভাবে সাজানো, সা'দী তা খুলে বলেন। একজন মানুষ সম্পর্কে কোনো দাবির বিরুদ্ধে সবচেয়ে শক্ত সাক্ষী সেই মানুষটি নিজেই। আর মাসীহের হুকুম তাঁকে সেই বান্দাদের কাতারেই দাঁড় করায়, যাদের তিনি সম্বোধন করেছিলেন। এরপর ইবনে কাসীর শেষ বাক্যাংশটি, যে আল্লাহর সঙ্গে শরিক করে, পড়েন ৪:৪৮ আয়াতের পাশে: আল্লাহ তাঁর সঙ্গে শরিক করা মাফ করেন না, এর চেয়ে ছোট গুনাহ যাকে ইচ্ছা মাফ করেন। আর পড়েন ৭:৫০ আয়াতে জাহান্নামবাসীদের ডাকের পাশে, যার জবাব আসে এই কথায়: আল্লাহ এ দুটোই কাফিরদের জন্য হারাম করেছেন।"
          },
          {
            "en": "The difference the verse names should be stated without heat. Christians hold, as a matter of their creeds, that Jesus, as they name Isa (AS), is divine. This verse rejects that, and calls saying it disbelief. Muslims hold that he is the servant of Allah and His messenger, his word and a spirit from Him, born of a virgin, a worker of signs by Allah's permission, raised by Allah and not killed, as 4:157-158 say. The verse takes as its standard for the whole question what the Messiah himself said, and a Muslim can do the same.",
            "bn": "আয়াত যে পার্থক্যের নাম নেয়, তা বলা উচিত উত্তাপ ছাড়া। খ্রিস্টানরা ঈসা (আঃ)-কে যিশু নামে ডাকে, আর তাদের বিশ্বাসের মূলনীতি হিসেবে মানে যে তিনি ঈশ্বর। এই আয়াত তা নাকচ করে, আর এমন কথা বলাকে কুফর বলে। মুসলিমরা মানে, তিনি আল্লাহর বান্দা ও রাসূল, তাঁর কালিমা ও তাঁর পক্ষ থেকে এক রূহ, কুমারী মায়ের সন্তান, আল্লাহর অনুমতিতে নিদর্শন দেখানো একজন, যাঁকে আল্লাহ তুলে নিয়েছেন, হত্যা করা হয়নি, যেমন ৪:১৫৭ ও ৪:১৫৮ আয়াত বলে। পুরো বিষয়ের মাপকাঠি হিসেবে আয়াত নেয় মাসীহ নিজে যা বলেছেন তা, আর একজন মুসলিমও তা-ই নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Muslim Bears Witness To",
          "bn": "একজন মুসলিম যার সাক্ষ্য দেয়"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari records from Ubadah ibn as-Samit (RA) that the Prophet ﷺ said: whoever bears witness that there is no god but Allah alone, without partner, and that Muhammad is His servant and His Messenger, and that Isa is the servant of Allah and His Messenger, and His word which He conveyed to Maryam, and a spirit from Him, and that Paradise is true and the Fire is true, Allah will admit him to Paradise, whatever deeds he had. Ibn Kathir cites this hadith at 4:171, the sister verse of 5:72.",
            "bn": "সহীহ বুখারীতে উবাদা ইবনুস সামিত (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: যে ব্যক্তি সাক্ষ্য দেয় যে আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি এক, তাঁর কোনো শরিক নেই; মুহাম্মাদ তাঁর বান্দা ও রাসূল; ঈসা আল্লাহর বান্দা ও রাসূল, আর তাঁর কালিমা যা তিনি মারইয়ামের প্রতি পৌঁছে দিয়েছেন, আর তাঁর পক্ষ থেকে এক রূহ; জান্নাত সত্য, জাহান্নাম সত্য; আল্লাহ তাকে জান্নাতে প্রবেশ করাবেন, তার আমল যেমনই হোক। ইবনে কাসীর এই হাদিস আনেন ৪:১৭১ আয়াতে, যা ৫:৭২ আয়াতের সহোদর আয়াত।"
          },
          {
            "en": "The hadith gives the verse its positive form. 5:72 says what a Muslim refuses to say about Isa (AS); the testimony says what he affirms, and the two lists match. Servant and messenger are the words of the Messiah's own sentence in the verse, my Lord and your Lord, restated by the Prophet ﷺ as an article of faith. The end of the hadith, whatever deeds he had, belongs beside the end of the verse: shirk shuts Paradise, and this testimony, held sincerely, opens it. At 5:72 itself Ibn Kathir adds the proclamation, recorded in the Sahih, that only a Muslim soul enters Paradise.",
            "bn": "হাদিসটি আয়াতকে দেয় তার ইতিবাচক রূপ। ৫:৭২ আয়াত বলে, ঈসা (আঃ) সম্পর্কে একজন মুসলিম কী বলতে অস্বীকার করে; সাক্ষ্যটি বলে, সে কী স্বীকার করে। দুই তালিকা মিলে যায়। বান্দা ও রাসূল: আয়াতে মাসীহের নিজের বাক্য, আমার রব ও তোমাদের রব, তারই কথা এই দুই শব্দে, যা নবী ﷺ ঈমানের অংশ হিসেবে আবার বলেছেন। হাদিসের শেষটা, তার আমল যেমনই হোক, পড়তে হয় আয়াতের শেষের পাশে রেখে: শিরক জান্নাতের দরজা বন্ধ করে দেয়, আর এই সাক্ষ্য, খাঁটি মনে ধরে রাখলে, সে দরজা খুলে দেয়। আর ৫:৭২ আয়াতের আলোচনায় ইবনে কাসীর সহীহ হাদিসে বর্ণিত সেই ঘোষণাও যোগ করেন: মুসলিম প্রাণ ছাড়া কেউ জান্নাতে প্রবেশ করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Messiah in His Own Words",
          "bn": "মাসীহের নিজের কথায়"
        },
        "p": [
          {
            "en": "5:17 is the twin, with the same opening and a different answer. 4:171 is the fullest statement: do not commit excess in your religion, the Messiah was but a messenger of Allah and His word and a soul from Him, do not say three, Allah is one God, exalted above having a son. 19:30 has the infant say, I am the servant of Allah, and 19:36 has him say the same thing in another form: Indeed, Allah is my Lord and your Lord, so worship Him; that is a straight path. 3:51 and 43:64 record the same sentence from him twice more.",
            "bn": "৫:১৭ আয়াত এর যমজ: শুরু এক, জবাব আলাদা। সবচেয়ে পূর্ণ বক্তব্য ৪:১৭১ আয়াতে: তোমাদের দ্বীনে বাড়াবাড়ি কোরো না; মাসীহ আল্লাহর রাসূল, তাঁর কালিমা আর তাঁর পক্ষ থেকে এক রূহ ছাড়া কিছু নন; তিন বোলো না; আল্লাহ একমাত্র ইলাহ, সন্তান থাকা থেকে তিনি পবিত্র। ১৯:৩০ আয়াতে শিশুটি বলে, আমি আল্লাহর বান্দা, আর ১৯:৩৬ আয়াতে তিনি একই কথা বলেন অন্যভাবে: আল্লাহ আমার রব ও তোমাদের রব, তাই তাঁর ইবাদত করো; এটাই সোজা পথ। ৩:৫১ ও ৪৩:৬৪ আয়াত তাঁর মুখে একই বাক্য আরও দুবার তুলে ধরে।"
          },
          {
            "en": "5:116-117 give the same testimony in the Hereafter. Asked whether he told people to take him and his mother as gods besides Allah, Isa (AS) answers that he said nothing except what he was commanded: worship Allah, my Lord and your Lord. 5:75 supplies the plain fact that settles it, that he and his mother used to eat food. 4:48 is the law behind the verse's last clause: Allah does not forgive association with Him and forgives what is less than that for whom He wills. And 3:59 offers the comparison the Quran itself proposes, Isa to Allah is like Adam, created and told, be.",
            "bn": "৫:১১৬ ও ৫:১১৭ আয়াত একই সাক্ষ্য দেয় আখিরাতে। তুমি কি লোকদের বলেছিলে, আল্লাহকে ছেড়ে আমাকে আর আমার মাকে ইলাহ বানাও? এই প্রশ্নের জবাবে ঈসা (আঃ) বলেন, যা হুকুম করা হয়েছিল তা ছাড়া তিনি কিছুই বলেননি: আল্লাহর ইবাদত করো, যিনি আমার রব ও তোমাদের রব। যে সাদামাটা তথ্যে বিষয়টা মিটে যায়, ৫:৭৫ আয়াত সেটাই জানায়: তিনি ও তাঁর মা খাবার খেতেন। আয়াতের শেষ বাক্যাংশের পেছনের বিধান ৪:৪৮ আয়াতে: আল্লাহ তাঁর সঙ্গে শরিক করা মাফ করেন না, এর চেয়ে ছোট গুনাহ যাকে ইচ্ছা মাফ করেন। আর ৩:৫৯ আয়াতে কুরআন নিজেই তুলনাটা দেয়: আল্লাহর কাছে ঈসার দৃষ্টান্ত আদমের মতো, যাঁকে সৃষ্টি করে বলা হলো, হও।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Line With Courtesy",
          "bn": "ভদ্রতা রেখে সীমারেখা ধরে রাখা"
        },
        "p": [
          {
            "en": "The verse gives a method for the conversation most Muslims will eventually have with a Christian friend or colleague. Begin where the verse begins its refutation, with what the Messiah is recorded as saying, and say it with the honour the Quran gives him: servant, messenger, word, spirit, born of a virgin, worker of signs. Then say plainly what the verse says plainly, that Muslims do not hold him to be Allah, and why: his own command was to worship his Lord and theirs. The disagreement is real. The verse shows how to state it without contempt.",
            "bn": "বেশির ভাগ মুসলিমকে কোনো না কোনো দিন খ্রিস্টান বন্ধু বা সহকর্মীর সঙ্গে যে কথাবার্তা চালাতে হয়, আয়াত তার একটি পদ্ধতি দেয়। শুরু করুন যেখান থেকে আয়াত তার খণ্ডন শুরু করে, মাসীহ যা বলেছেন বলে লেখা আছে সেখান থেকে, আর বলুন সেই সম্মান দিয়ে, যা কুরআন তাঁকে দেয়: বান্দা, রাসূল, কালিমা, রূহ, কুমারী মায়ের সন্তান, নিদর্শন দেখানো একজন। তারপর সোজা কথায় বলুন, যা আয়াত সোজা কথায় বলে, মুসলিমরা তাঁকে আল্লাহ মানে না, আর কেন: তাঁর নিজের হুকুম ছিল তাঁর রব ও তাদের রবের ইবাদত করা। মতের অমিলটা সত্যি। আয়াত দেখায়, তা কীভাবে বলতে হয় অবজ্ঞা ছাড়া।"
          },
          {
            "en": "The verse's last clause turns the same mirror on the reader. It does not say whoever says that; it says whoever associates others with Allah, and that includes the quiet shirk of a Muslim whose fasting is for reputation, whose charity is for the photograph, whose fear of a person outweighs his fear of his Lord. A weekly audit of intention is the practice: one act of worship, examined honestly for whom it was aimed at. The verse that forbids Paradise to shirk was placed in a book read by Muslims, and its warning is theirs first.",
            "bn": "আয়াতের শেষ বাক্যাংশ একই আয়না পাঠকের দিকে ফেরায়। আয়াত বলে না, যে এমন কথা বলে; বলে, যে আল্লাহর সঙ্গে শরিক করে। আর তার মধ্যে পড়ে সেই মুসলিমের চুপচাপ শিরকও, যার রোজা সুনামের জন্য, যার দান ছবি তোলার জন্য, মানুষের ভয় যার কাছে নিজের রবের ভয়ের চেয়ে ভারী। অনুশীলনটা হলো প্রতি সপ্তাহে নিয়তের হিসাব নেওয়া: একটি ইবাদত বেছে নিয়ে সৎভাবে যাচাই করা, সেটা আসলে কার জন্য ছিল। যে আয়াত শিরকের ওপর জান্নাত হারাম করে, তা রাখা হয়েছে এমন কিতাবে, যা মুসলিমরা পড়ে। তাই এর সাবধানবাণী সবার আগে তাদেরই জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Supplication in the Messiah's Words",
          "bn": "মাসীহের শব্দে একটি দোয়া"
        },
        "p": [
          {
            "en": "The verse contains a sentence that can be made a believer's own, because the Quran records it from Isa (AS) as the thing he was commanded to say: worship Allah, my Lord and your Lord. Said over oneself, it becomes a renewal of the only relationship the verse leaves standing, servant to Lord. And 5:118, at the end of the surah, gives the words he will say before Allah about those who erred: if You punish them, they are Your servants, and if You forgive them, You are the Exalted in Might, the Wise. That is how a servant speaks of other servants.",
            "bn": "আয়াতে এমন একটি বাক্য আছে, যা মুমিন নিজের করে নিতে পারে, কারণ কুরআন সেটি ঈসা (আঃ)-এর মুখে তুলে ধরেছে, যা বলার হুকুম তাঁকে দেওয়া হয়েছিল: আল্লাহর ইবাদত করো, যিনি আমার রব ও তোমাদের রব। নিজেকে শুনিয়ে বললে এটি নতুন করে ঝালিয়ে নেয় সেই একমাত্র সম্পর্ক, যা আয়াত টিকিয়ে রাখে: বান্দা আর রবের সম্পর্ক। আর সূরার শেষে ৫:১১৮ আয়াতে আছে, যারা ভুল করেছে তাদের নিয়ে তিনি আল্লাহর সামনে কী বলবেন: আপনি তাদের শাস্তি দিলে তারা আপনারই বান্দা, আর মাফ করলে আপনিই পরাক্রমশালী, প্রজ্ঞাময়। এক বান্দা অন্য বান্দাদের কথা এভাবেই বলে।"
          },
          {
            "en": "A composed supplication in the verse's vocabulary, offered as that and not as a transmitted du'a, could follow: O Allah, my Lord and the Lord of everyone I speak to, let me worship You alone and associate nothing with You, openly or in secret; let me honour Your servant and messenger Isa as You honoured him, and say of You only what he said; keep me from the wrongdoing that leaves a person without helpers, and make Paradise lawful to me by Your mercy. It asks for the verse's affirmation and against its warning, in that order.",
            "bn": "এরপর আয়াতের শব্দ দিয়ে সাজানো একটা দোয়াও পড়া যায়। দোয়াটি এভাবেই সাজানো, হাদিসে বর্ণিত নয়: হে আল্লাহ, আমার রব আর আমি যাদের সঙ্গে কথা বলি তাদের সবার রব, আমাকে কেবল আপনারই ইবাদত করতে দিন, আপনার সঙ্গে কিছু শরিক করতে দেবেন না, প্রকাশ্যে বা গোপনে। আপনার বান্দা ও রাসূল ঈসাকে আমি যেন সেই সম্মান দিই, যা আপনি তাঁকে দিয়েছেন, আর আপনার সম্পর্কে যেন শুধু তা-ই বলি, যা তিনি বলেছেন। যে জুলুম মানুষকে সাহায্যকারীহীন করে দেয়, তা থেকে আমাকে বাঁচান, আর আপনার রহমতে আমার জন্য জান্নাত হালাল করে দিন। দোয়াটি আগে চায় আয়াত যা স্বীকার করে তা, তারপর আশ্রয় চায় আয়াতের সাবধানবাণী থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Servant Among Servants",
          "bn": "বান্দাদের মধ্যে এক বান্দা"
        },
        "p": [
          {
            "en": "Can I speak of Isa (AS) with the honour the Quran gives him, and in the same conversation say plainly what the Quran refuses to say about Allah? When I last explained my faith to a Christian, did I reach first for an argument or for the sentence the Messiah himself is recorded as saying? Do I hold the line on the oneness of Allah with the verse's courtesy, or with a heat the verse never uses? And would a Christian who heard me have recognised his own belief in my description of it?",
            "bn": "কুরআন ঈসা (আঃ)-কে যে সম্মান দেয়, সেই সম্মান দিয়ে কি আমি তাঁর কথা বলতে পারি, আর একই আলাপে সোজা কথায় বলতে পারি, আল্লাহ সম্পর্কে কুরআন কী বলতে অস্বীকার করে? শেষবার কোনো খ্রিস্টানকে আমার ঈমান বোঝাতে গিয়ে আমি কি আগে হাত বাড়িয়েছিলাম যুক্তির দিকে, নাকি সেই বাক্যের দিকে, যা স্বয়ং মাসীহ বলেছেন বলে লেখা আছে? আল্লাহর একত্বের সীমারেখা আমি কি আয়াতের ভদ্রতা নিয়ে ধরে রাখি, নাকি এমন উত্তাপে, যা আয়াত কখনো ব্যবহার করে না? আর যে খ্রিস্টান আমার কথা শুনেছে, সে কি আমার বর্ণনায় নিজের বিশ্বাসটা চিনতে পারত?"
          },
          {
            "en": "The verse forbids Paradise to whoever associates others with Allah: what in my own worship is quietly aimed at someone other than Him, and when did I last check? If the wrongdoers have no helpers, whom am I actually counting on, and is it anyone but Allah? And the Messiah's sentence, my Lord and your Lord: do I speak to the people around me as a servant among servants, or as though the line ran somewhere between me and them?",
            "bn": "যে আল্লাহর সঙ্গে শরিক করে, আয়াত তার ওপর জান্নাত হারাম করে: আমার নিজের ইবাদতের কোন অংশ চুপচাপ তাঁকে ছাড়া অন্য কারও দিকে তাক করা, আর শেষ কবে যাচাই করেছি? জালিমদের যদি কোনো সাহায্যকারী না থাকে, আসলে আমি কার ওপর ভরসা করছি, আর সে কি আল্লাহ ছাড়া অন্য কেউ? আর মাসীহের সেই বাক্য, আমার রব ও তোমাদের রব: আশপাশের মানুষের সঙ্গে আমি কি কথা বলি বান্দাদের মধ্যে এক বান্দা হিসেবে, নাকি এমনভাবে, যেন রেখাটা আমার আর তাদের মাঝখান দিয়ে গেছে?"
          }
        ]
      }
    ]
  },
  "5:75": {
    "sections": [
      {
        "h": {
          "en": "After an Open Door",
          "bn": "খোলা দরজার পরে"
        },
        "p": [
          {
            "en": "Three verses lead into this one. 5:72 calls it disbelief to say that Allah is the Messiah, son of Maryam. 5:73 says the same of those who say, in the verse's own quotation, that Allah is the third of three, and answers that there is no god except one God. Then 5:74 asks a gentle question: will they not repent to Allah and seek His forgiveness, when Allah is Forgiving and Merciful? Ibn Kathir reads that question as a mark of Allah's generosity and mercy, a call to repent made even after so grave a saying.",
            "bn": "এ আয়াতের আগে তিনটি আয়াত পথ তৈরি করে রাখে। ৫:৭২ বলে, আল্লাহই মারইয়াম-পুত্র মাসীহ, এ কথা বলা কুফরী। ৫:৭৩ একই রায় দেয় তাদের ব্যাপারে, যারা বলে, আয়াতের নিজের উদ্ধৃতিতে, আল্লাহ তিন জনের মধ্যে একজন। জবাবে আয়াত জানায়, এক ইলাহ ছাড়া আর কোনো ইলাহ নেই। এরপর ৫:৭৪ কোমল একটি প্রশ্ন রাখে: তারা কি আল্লাহর কাছে তওবা করবে না, তাঁর কাছে মাগফিরাত চাইবে না? আল্লাহ তো ক্ষমাশীল, পরম দয়ালু। ইবনে কাসীর এ প্রশ্নে আল্লাহর উদারতা আর রহমতের চিহ্ন দেখেন। এত গুরুতর কথার পরও তওবার ডাক থামেনি।"
          },
          {
            "en": "5:75 then gives the reason. After it, 5:76 asks whether people worship besides Allah what holds for them no harm or benefit, and 5:77 tells the People of the Scripture not to exceed limits in their religion beyond the truth. The commentaries fetched for this verse attach no occasion of revelation to it, so its place in the sequence fixes its sense. On 5:73, Ibn Kathir reports as-Suddi linking that verse to 5:116, where Isa (AS) is asked whether he told people to take him and his mother as gods besides Allah. This verse, too, speaks of the two of them.",
            "bn": "তারপর ৫:৭৫ কারণটা খুলে বলে। এর পরে ৫:৭৬ প্রশ্ন করে, মানুষ কি আল্লাহকে বাদ দিয়ে এমন কিছুর ইবাদত করবে, যার হাতে তাদের ক্ষতি বা উপকারের কোনো ক্ষমতা নেই? আর ৫:৭৭ কিতাবধারীদের বলে, দ্বীনের ব্যাপারে সত্যের সীমা ছাড়িয়ে বাড়াবাড়ি করো না। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো শানে নুযূল জোড়েনি। তাই ধারাবাহিকতায় এর অবস্থানই অর্থ ঠিক করে দেয়। ৫:৭৩ প্রসঙ্গে ইবনে কাসীর সুদ্দীর মত উল্লেখ করেন: তিনি আয়াতটিকে ৫:১১৬-এর সঙ্গে মেলান, যেখানে ঈসা (আঃ)-কে জিজ্ঞেস করা হবে, তিনি কি মানুষকে বলেছিলেন আল্লাহকে ছেড়ে তাঁকে আর তাঁর মাকে ইলাহ বানাতে। এ আয়াতও কথা বলে সেই দুজনকে নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger, a Mother, a Meal",
          "bn": "এক রাসূল, এক মা, এক আহার"
        },
        "p": [
          {
            "en": "Ma al-Masihu ibnu Maryama illa rasul: the Messiah, son of Maryam, was not but a messenger. As-Sa'di reads the restriction as the furthest his matter reaches. Qad khalat min qablihi ar-rusul: messengers had passed on before him; al-Baghawi glosses khalat as madat, they went their way. The same words open 3:144 about the Prophet ﷺ: Muhammad is not but a messenger, messengers have passed on before him. The Quran measures both messengers with one sentence. Wa ummuhu siddiqah: and his mother was a woman of truth.",
            "bn": "মা আল-মাসীহু ইবনু মারইয়ামা ইল্লা রাসূল: মারইয়াম-পুত্র মাসীহ একজন রাসূল ছাড়া আর কিছু নন। সা'দী বলেন, এটুকুই তাঁর মর্যাদার শেষ সীমা। কাদ খালাত মিন কাবলিহির রুসুল: তাঁর আগে বহু রাসূল গত হয়েছেন। বাগাভী খালাত শব্দের ব্যাখ্যা দেন মাদাত দিয়ে, অর্থাৎ তাঁরা নিজেদের পথে চলে গেছেন। হুবহু এ কথাগুলো দিয়েই ৩:১৪৪ শুরু হয় নবী ﷺ-এর ব্যাপারে: মুহাম্মাদ একজন রাসূল মাত্র, তাঁর আগেও রাসূলরা গত হয়েছেন। দুই রাসূলকে কুরআন একই বাক্যে মাপে। ওয়া উম্মুহু সিদ্দীকা: আর তাঁর মা ছিলেন সত্যনিষ্ঠ নারী।"
          },
          {
            "en": "At-Tabari gives the word's pattern, fi''il from sidq, truthfulness, as in siddiq, and cites 4:69, where the siddiqun stand beside the prophets. Kana ya'kulani at-ta'am: they both used to eat food, a dual verb describing their ordinary life. Then the verse turns to the listener twice. Unzur kayfa nubayyinu lahum al-ayat: look how We make the signs clear to them. Thumma unzur anna yu'fakun: then look how they are turned away. At-Tabari explains the verb: the Arabs call anyone turned from a thing ma'fuk 'anhu, and say of a land that it has been turned, ufikat, when the rain is turned away from it.",
            "bn": "তাবারী শব্দটির গড়ন বুঝিয়ে দেন: ফিইল ওজনে, সিদক অর্থাৎ সত্যবাদিতা থেকে, যেমন সিদ্দীক শব্দটি। তিনি ৪:৬৯ আয়াত আনেন, যেখানে সিদ্দীকরা নবীদের পাশেই দাঁড়িয়ে। কানা ইয়া'কুলানিত তা'আম: তাঁরা দুজনেই খাবার খেতেন। ক্রিয়াটি দ্বিবচন, আর এতে তাঁদের রোজকার জীবনের ছবি। এরপর আয়াত শ্রোতার দিকে দুবার ফেরে। উনযুর কাইফা নুবাইয়িনু লাহুমুল আয়াত: দেখো, তাদের জন্য আমি নিদর্শনগুলো কীভাবে স্পষ্ট করি। সুম্মান যুর আন্না ইউ'ফাকূন: তারপর দেখো, তাদের কীভাবে ফিরিয়ে নেওয়া হয়। তাবারী ক্রিয়াটির অর্থ খুলে বলেন। কোনো কিছু থেকে যাকে ফিরিয়ে দেওয়া হয়, আরবরা তাকে বলে মা'ফূক আনহু। আর কোনো জমি থেকে বৃষ্টি সরে গেলে বলে, উফিকাতিল আরদ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Earlier Messengers Prove",
          "bn": "আগের রাসূলরা যা প্রমাণ করেন"
        },
        "p": [
          {
            "en": "At-Tabari calls the verse an argument given to the Prophet ﷺ against the Christian groups over what they said of the Messiah, one group that he is God and another that he is the son of God. It is not as they say, he answers: he is the son of Maryam, born of her as mothers bear their sons, which is an attribute of humans and not of their Creator. He was a messenger like those before him, and the signs at his hand proved his truthfulness as theirs proved their own.",
            "bn": "তাবারীর মতে আয়াতটি নবী ﷺ-এর হাতে দেওয়া এক যুক্তি, মাসীহ সম্পর্কে খ্রিস্টানদের বিভিন্ন দলের কথার জবাবে। এক দল বলত, তিনিই ঈশ্বর, আরেক দল বলত, তিনি ঈশ্বরের পুত্র। তাবারী বলেন, ব্যাপারটা তাদের কথামতো নয়। তিনি মারইয়ামের ছেলে, মায়েরা যেভাবে সন্তান জন্ম দেন, সেভাবেই তাঁর জন্ম। এ হলো মানুষের বৈশিষ্ট্য, মানুষের স্রষ্টার নয়। তিনি ছিলেন আগের রাসূলদের মতোই একজন রাসূল। তাঁর হাতে যেসব নিদর্শন ঘটেছে, তা তাঁর সত্যতার প্রমাণ, যেমন আগের রাসূলদের নিদর্শন ছিল তাঁদের সত্যতার প্রমাণ।"
          },
          {
            "en": "Al-Qurtubi turns this into a dilemma. Signs appeared at his hand, but the messengers brought signs too; if signs made him a god, every messenger would be a god. As-Sa'di says he is one of Allah's servants sent as messengers, with no share in command or law-giving beyond what Allah sent him with, of the same kind as those before him, with nothing that lifts him out of humanity into lordship. Ma'arif al-Qur'an adds that the earlier messengers completed their mission and were gone; they were not eternal, and eternity is the mark of godhood.",
            "bn": "কুরতুবী একে এক উভয়সংকটে দাঁড় করান। তাঁর হাতে নিদর্শন ঘটেছে ঠিকই, কিন্তু অন্য রাসূলরাও নিদর্শন এনেছিলেন। নিদর্শনের কারণে যদি তিনি ইলাহ হন, তবে প্রত্যেক রাসূলই ইলাহ হয়ে যান। সা'দী বলেন, তিনি আল্লাহর প্রেরিত বান্দাদের একজন। আল্লাহ তাঁকে যা দিয়ে পাঠিয়েছেন, তার বাইরে আদেশ বা বিধান দেওয়ায় তাঁর কোনো ভাগ নেই। তিনি আগের রাসূলদেরই সমগোত্রীয়, এমন কোনো বিশেষত্ব তাঁর নেই, যা তাঁকে মানুষের কাতার থেকে তুলে রবের আসনে বসায়। মাআরিফুল কুরআন যোগ করে, আগের রাসূলরা দায়িত্ব শেষ করে চলে গেছেন। তাঁরা চিরস্থায়ী ছিলেন না, আর চিরস্থায়িত্বই উলূহিয়্যাতের চিহ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Siddiqah, and an Open Question",
          "bn": "সিদ্দীকা, আর এক খোলা প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Baghawi says siddiqah means much given to truthfulness, and reports another view, that she was so called because she affirmed the signs of Allah, as 66:12 describes her: she believed in the words of her Lord and His scriptures. Al-Qurtubi, from al-Hasan and others, says she was called siddiqah for how much she affirmed her Lord's signs and affirmed her son in what he told her. The Muyassar calls her belief firm in knowledge and in action, and as-Sa'di defines the quality as beneficial knowledge that bears certainty, with righteous deeds.",
            "bn": "বাগাভী বলেন, সিদ্দীকা মানে যিনি খুব বেশি সত্যবাদী। আরেকটি মতও তিনি আনেন: আল্লাহর নিদর্শনগুলোকে তিনি সত্য বলে মেনেছিলেন, তাই এ নাম। ৬৬:১২ তাঁর বর্ণনা দেয় এভাবেই: তিনি তাঁর রবের বাণী ও কিতাবসমূহকে সত্য বলে মেনেছিলেন। কুরতুবী হাসান ও অন্যদের সূত্রে বলেন, রবের নিদর্শনকে তিনি বারবার সত্য বলে মেনেছেন, আর ছেলে তাঁকে যা জানিয়েছেন তা-ও মেনেছেন, তাই তিনি সিদ্দীকা। মুয়াসসার বলে, তাঁর বিশ্বাস ছিল দৃঢ়, জ্ঞানে এবং আমলে। আর সা'দী গুণটির সংজ্ঞা দেন এভাবে: উপকারী জ্ঞান, যা ইয়াকীন জন্মায়, সঙ্গে নেক আমল।"
          },
          {
            "en": "Whether the word settles her rank is where they differ. Ibn Kathir says siddiqah is the highest of her stations, and so shows she was not a prophetess, against Ibn Hazm and others who held that Sarah, the mother of Musa (AS) and Maryam (AS) were prophetesses, citing the angels' address to Sarah and Maryam and 28:7, where Allah inspired the mother of Musa. He answers that the majority hold Allah sent prophets only from among men, citing 12:109, and reports a claim of consensus. As-Sa'di and Ma'arif al-Qur'an take the same view; Ma'arif calls the question debated.",
            "bn": "শব্দটি তাঁর মর্যাদার প্রশ্ন মিটিয়ে দেয় কি না, মতভেদ এখানেই। ইবনে কাসীর বলেন, সিদ্দীকা তাঁর সর্বোচ্চ মর্যাদা, তাই এটি দেখায় যে তিনি নবী ছিলেন না। এ কথা তিনি বলেন ইবনে হাযম ও অন্যদের বিপরীতে, যাঁরা সারা, মূসা (আঃ)-এর মা আর মারইয়াম (আঃ)-কে নবী মনে করতেন। তাঁদের দলিল ছিল সারা ও মারইয়ামের সঙ্গে ফেরেশতাদের কথা বলা, আর ২৮:৭, যেখানে আল্লাহ মূসার মায়ের কাছে ওহী পাঠান। ইবনে কাসীরের জবাব: অধিকাংশ আলেমের মত হলো, আল্লাহ নবী পাঠিয়েছেন শুধু পুরুষদের মধ্য থেকে। দলিল হিসেবে তিনি ১২:১০৯ আনেন, আর এ বিষয়ে ইজমার একটি বর্ণনাও উল্লেখ করেন। সা'দী আর মাআরিফুল কুরআনও একই মত নেয়, যদিও মাআরিফ প্রশ্নটিকে বিতর্কিত বলে স্বীকার করে।"
          },
          {
            "en": "Al-Qurtubi does not accept the inference from this verse. He records that those who deny her prophethood cite wa ummuhu siddiqah, and writes that this needs examination, since a person may be a siddiq and also a prophet, as with Idris (AS); 19:56 calls Idris a man of truth and a prophet. Both positions are held by named scholars, and this page leaves the difference where they left it. What none of them disputes is the honour: as-Sa'di calls the siddiqun the highest of creation in rank after the prophets.",
            "bn": "কুরতুবী এ আয়াত থেকে টানা সিদ্ধান্তটি মেনে নেন না। তিনি লেখেন, যাঁরা বলেন মারইয়াম (আঃ) নবী ছিলেন না, তাঁরা ওয়া উম্মুহু সিদ্দীকা দিয়ে দলিল দেন। তারপর বলেন, এ দলিল ভেবে দেখার বিষয়। কারণ কেউ সিদ্দীক হয়েও নবী হতে পারেন, যেমন ইদরীস (আঃ)। ১৯:৫৬ আয়াতে ইদরীসকে বলা হয়েছে সত্যনিষ্ঠ এবং নবী। দুই মতই নামকরা আলেমদের, আর এ লেখা মতভেদটিকে সেখানেই রেখে দিচ্ছে, যেখানে তাঁরা রেখে গেছেন। তবে সম্মানের ব্যাপারে কারও দ্বিমত নেই। সা'দী বলেন, নবীদের পরে সৃষ্টির মধ্যে মর্যাদায় সবচেয়ে উঁচু সিদ্দীকরাই।"
          }
        ]
      },
      {
        "h": {
          "en": "They Both Ate Food",
          "bn": "দুজনেই খাবার খেতেন"
        },
        "p": [
          {
            "en": "For at-Tabari, they both used to eat food reports that the Messiah and his mother needed food and drink to nourish them and keep their bodies standing, like every descendant of Adam. Whoever is like that is not a god, he argues, because whoever needs nourishment is sustained by something other than himself; that dependence is clear proof of incapacity, and the incapable can only be under a Lord, never the Lord. As-Sa'di comes at it from the other side: had they been gods they would have needed nothing, for the God is al-Ghani al-Hamid, the Self-Sufficient, the Praiseworthy.",
            "bn": "তাবারীর কাছে কথাটির অর্থ হলো, মাসীহ ও তাঁর মায়ের খাবার আর পানীয় লাগত, যা তাঁদের পুষ্টি দিত, শরীরকে খাড়া রাখত, আদমের অন্য সব সন্তানের মতোই। তাঁর যুক্তি, যার অবস্থা এমন, সে ইলাহ হতে পারে না। কারণ যার খাবার লাগে, সে টিকে থাকে নিজের বাইরের কিছুর ওপর ভর করে। এই নির্ভরতাই তার অক্ষমতার স্পষ্ট প্রমাণ। আর অক্ষম কেবল প্রতিপালিত হতে পারে, প্রতিপালক নয়। সা'দী আসেন উল্টো দিক থেকে: তাঁরা ইলাহ হলে তাঁদের কিছুরই দরকার হতো না, কারণ ইলাহ তো তিনিই, যিনি আল-গনী আল-হামীদ, অভাবমুক্ত, প্রশংসিত।"
          },
          {
            "en": "Ma'arif al-Qur'an follows the chain outward. Whoever eats depends on the grain, the grain on earth, water, air and sun, and digestion on a further chain no one can trace to its end; so one who must eat is not free of need for anything. It calls this a proof that the educated and the uneducated grasp alike, and sets a careful limit: not eating proves nothing for godhood either, or the angels would be gods. Al-Qurtubi notes that none of them disputed that he was born and ate.",
            "bn": "মাআরিফুল কুরআন এই শিকলটা বাইরের দিকে টেনে দেখায়। যে খায়, সে শস্যের ওপর নির্ভরশীল। শস্য নির্ভর করে মাটি, পানি, বাতাস আর সূর্যের ওপর। হজমের পেছনেও আছে আরেক শিকল, যার শেষ কেউ খুঁজে পায় না। তাই যাকে খেতে হয়, সে কোনো কিছুর প্রয়োজন থেকেই মুক্ত নয়। মাআরিফ বলে, এ এমন প্রমাণ যা শিক্ষিত-অশিক্ষিত সবাই বোঝে। সঙ্গে একটি সতর্ক সীমাও টানে: না খাওয়াও উলূহিয়্যাতের প্রমাণ নয়, নইলে ফেরেশতারাও ইলাহ হয়ে যেতেন। কুরতুবী লক্ষ করেন, তাঁর জন্ম আর তাঁর খাওয়া, এ দুটি কথা তাদের কেউ অস্বীকার করেনি।"
          },
          {
            "en": "Some read the phrase as a figure of speech. Al-Qurtubi reports from some commentators, and al-Baghawi with it is said, that eating food is a polite allusion to relieving oneself, since whoever eats must also void. Al-Qurtubi says this too shows they were human; al-Baghawi asks how anyone so described could be a god. Ibn Kathir holds both meanings together: they needed nourishment, and needed it to leave them. Al-Qurtubi also takes up the reply that he ate in his human nature and not his divine nature, and answers that this mixes the divine with what is not divine, which he holds cannot be conceived.",
            "bn": "কেউ কেউ কথাটিকে রূপক হিসেবে পড়েছেন। কুরতুবী কিছু মুফাসসিরের বরাতে, আর বাগাভী 'বলা হয়' বলে উল্লেখ করেন যে খাবার খাওয়া এখানে মলমূত্র ত্যাগের ভদ্র ইঙ্গিত, কারণ যে খায়, তাকে তা বেরও করতে হয়। কুরতুবী বলেন, এটিও দেখায় তাঁরা মানুষ ছিলেন। বাগাভী প্রশ্ন রাখেন, এমন যাঁর অবস্থা, তিনি ইলাহ হন কী করে? ইবনে কাসীর দুই অর্থ একসঙ্গে ধরেন: তাঁদের পুষ্টি দরকার হতো, আবার তা শরীর থেকে বের হওয়াও দরকার হতো। কুরতুবী আরেকটি জবাবও সামনে আনেন: তিনি খেয়েছেন মানবসত্তায়, ঐশী সত্তায় নয়। তাঁর উত্তর, এতে ইলাহের সঙ্গে যা ইলাহ নয় তার মিশ্রণ মানতে হয়, যা তাঁর মতে কল্পনাই করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Servant and Messenger, Nothing More",
          "bn": "বান্দা ও রাসূল, এর বেশি নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. A narration that is general, and not attached to the verse, sits close to its sentence. Sahih al-Bukhari (3445) records from Ibn Abbas (RA) that he heard Umar (RA) say from the pulpit that he heard the Prophet ﷺ say: do not over-praise me as the Christians over-praised the son of Maryam, for I am only His servant; so say, the servant of Allah and His Messenger.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জোড়েনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, এর কথার খুব কাছাকাছি। সহীহ বুখারী (৩৪৪৫) ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করে, তিনি উমর (রাঃ)-কে মিম্বরে বলতে শুনেছেন, তিনি নবী ﷺ-কে বলতে শুনেছেন: খ্রিস্টানরা যেমন মারইয়ামের ছেলের প্রশংসায় বাড়াবাড়ি করেছে, তোমরা আমার প্রশংসায় তেমন বাড়াবাড়ি করো না। আমি তো কেবল তাঁর বান্দা। তাই বলো, আল্লাহর বান্দা ও তাঁর রাসূল।"
          },
          {
            "en": "The two words the Prophet ﷺ asked for are the two this verse gives Isa (AS). Ibn Kathir, here, calls him one of Allah's servants and one of His noble messengers, and cites 43:59: he was not but a servant upon whom We bestowed favour. The warning in the hadith is spoken to Muslims about their own Prophet ﷺ. It is the warning 5:77 gives the People of the Scripture, not to exceed limits in religion, and a Muslim hears it first as addressed to himself.",
            "bn": "নবী ﷺ নিজের জন্য যে দুটি শব্দ চেয়েছেন, এ আয়াত ঈসা (আঃ)-কে ঠিক সেই দুটিই দেয়। ইবনে কাসীর এখানে তাঁকে বলেন আল্লাহর বান্দাদের একজন, তাঁর সম্মানিত রাসূলদের একজন। সঙ্গে আনেন ৪৩:৫৯: তিনি তো কেবল একজন বান্দা, যাঁর ওপর আমি অনুগ্রহ করেছি। হাদীসের সতর্কবাণী মুসলিমদের উদ্দেশে, তাদের নিজেদের নবী ﷺ-কে নিয়ে। ৫:৭৭ কিতাবধারীদের যে সতর্কবাণী দেয়, দ্বীনে বাড়াবাড়ি না করার, এটা সেটাই। তাই একজন মুসলিম আগে এটাকে নিজের প্রতিই বলা কথা হিসেবে শোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Speaking of Christians With Respect",
          "bn": "খ্রিস্টানদের কথা, সম্মানের সঙ্গে"
        },
        "p": [
          {
            "en": "Christians today hold, as a matter of their creeds, that Jesus, as they name Isa (AS), is divine, and many hold Maryam (AS) in deep honour. This verse rejects the first claim and answers it with an argument, not an insult: a messenger like those before him, a truthful mother, two people who ate. It describes a saying and the reply to it; it licenses nothing against any living person or community, no contempt, no harm and no mockery. Its own words for what it does are signs made clear, the language of persuasion.",
            "bn": "আজকের খ্রিস্টানরা তাঁদের ধর্মবিশ্বাসের মূলনীতি হিসেবে মানেন যে যিশু, অর্থাৎ ঈসা (আঃ), ঈশ্বর। আর তাঁদের অনেকে মারইয়াম (আঃ)-কে গভীর শ্রদ্ধা করেন। এ আয়াত প্রথম দাবিটি নাকচ করে, তবে জবাব দেয় যুক্তি দিয়ে, অপমান দিয়ে নয়: আগের রাসূলদের মতো একজন রাসূল, একজন সত্যনিষ্ঠ মা, দুজন মানুষ, যাঁরা খাবার খেতেন। আয়াত একটি কথা আর তার জবাবের বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না: না অবজ্ঞার, না ক্ষতির, না ঠাট্টার। নিজের কাজকে আয়াত বলে নিদর্শন স্পষ্ট করা, আর সেটা বোঝানোর ভাষা।"
          },
          {
            "en": "That gives a Muslim a way to speak. Begin from what both sides accept: that he was born of Maryam and ate is not denied by Christians, as al-Qurtubi and Ma'arif al-Qur'an both observe. Honour Isa (AS) and Maryam (AS) as the Quran honours them, and say plainly what the verse says plainly, without raising the voice. And keep the hadith's mirror in view: a Muslim who lifts the Prophet ﷺ, a saint or a teacher beyond servant and messenger has stepped toward what this verse corrects.",
            "bn": "এখান থেকে একজন মুসলিম কথা বলার একটা পথ পান। শুরু করুন দুই পক্ষের মানা কথা থেকে। তিনি মারইয়ামের গর্ভে জন্মেছেন আর খাবার খেয়েছেন, এ কথা খ্রিস্টানরা অস্বীকার করেন না, কুরতুবী আর মাআরিফুল কুরআন দুজনেই তা লক্ষ করেছেন। ঈসা (আঃ) ও মারইয়াম (আঃ)-কে সম্মান করুন যেভাবে কুরআন করে। আয়াত যা সোজাসুজি বলে, আপনিও তা সোজাসুজি বলুন, গলা না চড়িয়ে। আর হাদীসের আয়নাটা চোখের সামনে রাখুন। যে মুসলিম নবী ﷺ-কে, কোনো পীর বা কোনো উস্তাদকে বান্দা ও রাসূলের সীমা ছাড়িয়ে তোলেন, তিনি সেদিকেই পা বাড়ালেন, যা এ আয়াত শুধরে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Before the Next Meal",
          "bn": "পরের আহারের আগে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "Every time I eat, the verse's argument is in my own hands. Do I let the meal remind me that I am held up by things I did not make, and by Him who needs none of them? Do I honour the people I love most in religion as the verse honours Isa (AS) and Maryam (AS), highly and as servants? When I last spoke with a Christian about faith, did I begin from shared ground, or from a scorn the verse never uses?",
            "bn": "যতবার খাই, আয়াতের যুক্তিটা আমার নিজের হাতেই থাকে। খাবারটা কি আমাকে মনে করিয়ে দেয় যে আমাকে ধরে রেখেছে এমন সব জিনিস, যা আমি বানাইনি, আর ধরে রেখেছেন তিনি, যাঁর এর কোনোটারই দরকার নেই? দ্বীনের যাঁদের আমি সবচেয়ে ভালোবাসি, তাঁদের কি সেভাবে সম্মান করি, যেভাবে আয়াত ঈসা (আঃ) ও মারইয়াম (আঃ)-কে করে, উঁচুতে রেখে, অথচ বান্দা হিসেবে? শেষবার কোনো খ্রিস্টানের সঙ্গে ঈমান নিয়ে কথা বলার সময় আমি কি দুজনের মানা জায়গা থেকে শুরু করেছিলাম, নাকি এমন তাচ্ছিল্য থেকে, যা আয়াত কোথাও ব্যবহার করে না?"
          },
          {
            "en": "The verse says look twice: at how clearly the signs are set out, and at how people are turned away from them. What has turned me away from something I had already seen plainly? At-Tabari's image is a land the rain has been turned away from: where has guidance fallen near me and missed? And siddiqah asks its own question of me: is my faith a word I say, or knowledge that bears certainty, with deeds that follow it?",
            "bn": "আয়াত দুবার তাকাতে বলে: নিদর্শন কত স্পষ্ট করে সাজানো, সেদিকে, আর মানুষ কীভাবে সেগুলো থেকে ফিরে যায়, সেদিকে। যা আমি একবার পরিষ্কার দেখেছিলাম, তা থেকে আমাকে কী ফিরিয়ে নিয়েছে? তাবারীর ছবিটা এমন এক জমির, যার ওপর থেকে বৃষ্টি সরে গেছে। হিদায়াত কোথায় আমার খুব কাছে এসে পড়েছিল, তবু আমাকে ছুঁয়ে যায়নি? আর সিদ্দীকা শব্দটি আমাকে নিজের একটি প্রশ্ন করে: আমার ঈমান কি কেবল মুখের কথা, নাকি এমন জ্ঞান, যা ইয়াকীন জন্মায়, আর যার পেছনে আমল আসে?"
          }
        ]
      }
    ]
  },
  "5:78-79": {
    "sections": [
      {
        "h": {
          "en": "Where the Curse Is Placed",
          "bn": "অভিশাপের কথাটা কোথায় বসেছে"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and this passage sits inside its long address to the People of the Scripture. 5:77 has just told them not to exceed the limits of truth in their religion, and not to follow the inclinations of a people who went astray before and misled many. Our two verses then look back at what that straying consisted of. After them, 5:80 describes many of them taking as allies those who disbelieved, and 5:81 says that real faith in Allah and in the Prophet ﷺ and in what was revealed to him would have prevented it.",
            "bn": "সূরা আল-মায়িদা মাদানী, আর এই অংশটা আহলে কিতাবের উদ্দেশে সূরার দীর্ঘ সম্বোধনের ভেতরে। ঠিক আগেই ৫:৭৭ আয়াত তাদের বলেছে, দ্বীনের ব্যাপারে সত্যের সীমা ছাড়িয়ে বাড়াবাড়ি কোরো না, আর সেই দলের খেয়ালখুশির পিছু নিও না, যারা আগে নিজেরা পথ হারিয়েছে আর অনেককে পথভ্রষ্ট করেছে। আমাদের এই দুই আয়াত তখন পেছন ফিরে দেখায়, সেই পথ হারানোটা আসলে কী ছিল। এরপর ৫:৮০ আয়াতে দেখা যায় তাদের অনেকে কাফিরদের বন্ধু বানাচ্ছে, আর ৫:৮১ আয়াত বলে, আল্লাহর ওপর, নবী ﷺ-এর ওপর আর তাঁর প্রতি নাজিল হওয়া কিতাবের ওপর সত্যিকারের ঈমান থাকলে এমনটা ঘটত না।"
          },
          {
            "en": "No occasion of revelation is established for these two verses on their own, so their placement is what fixes their sense. They stand between a warning against excess in religion and a description of misplaced alliance, and they supply the reason behind both: a community that had stopped correcting itself. The curse is reported as something already pronounced, in the past, on a defined group among the Children of Israel. The verse does not leave the reader to guess at a cause. It gives one in the same sentence.",
            "bn": "এই দুই আয়াতের নিজস্ব কোনো শানে নুযুল প্রতিষ্ঠিত নেই। তাই অর্থ ঠিক করে দেয় এদের অবস্থান। এক পাশে দ্বীনে বাড়াবাড়ির সতর্কবার্তা, আরেক পাশে ভুল জায়গায় বন্ধুত্বের বর্ণনা, আর এই দুইয়ের মাঝখানে দাঁড়িয়ে আয়াত দুটি কারণটা ধরিয়ে দেয়: যে সমাজ নিজেকে শুধরানো বন্ধ করে দিয়েছিল। অভিশাপের কথা বলা হয়েছে অতীতের ঘটনা হিসেবে, বনী ইসরাঈলের ভেতরে একটা নির্দিষ্ট দলের ওপর। কারণ কী, তা পাঠককে অনুমান করতে দেওয়া হয়নি। আয়াত একই বাক্যে কারণ বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Cursed, Transgressing, Not Forbidding",
          "bn": "অভিশাপ, সীমা ছাড়ানো, বারণ না করা"
        },
        "p": [
          {
            "en": "Lu'ina alladhina kafaru min Bani Isra'il: cursed were those who disbelieved among the Children of Israel. The verb is passive and past, and the min is partitive, so the sentence falls on a portion and not on a people. La'n, from the root l-'-n, means to drive far off, away from mercy; it is a sentence of distance rather than a term of abuse. The group is defined twice over in one verse, first by disbelief and then, at the end, by what they habitually did.",
            "bn": "লুইনাল্লাযীনা কাফারূ মিন বানী ইসরাঈল: বনী ইসরাঈলের মধ্যে যারা কুফরি করেছিল তাদের অভিশাপ দেওয়া হয়েছে। ক্রিয়াটি কর্মবাচ্য ও অতীত, আর মিন শব্দটি অংশ বোঝায়। তাই কথাটা পড়ছে একটা অংশের ওপর, গোটা জাতির ওপর নয়। লা-ন মূল থেকে আসা লানত মানে দূরে সরিয়ে দেওয়া, রহমত থেকে দূরে ঠেলে দেওয়া। এটা গালি নয়, এটা দূরত্বের রায়। এক আয়াতের ভেতরেই দলটিকে দুবার চিহ্নিত করা হচ্ছে, প্রথমে কুফরি দিয়ে, শেষে তারা নিয়মিত যা করত তা দিয়ে।"
          },
          {
            "en": "'Ala lisani Dawuda wa 'Isa ibn Maryam: by the tongue of Dawud and of Isa, son of Maryam. Lisan is singular although two prophets are named, and the commentators read the phrase as the curse having been pronounced in what was revealed through them. Then the cause: dhalika bima 'asaw wa kanu ya'tadun. 'Asaw is a plain past tense, they disobeyed. Kanu ya'tadun is kana with the imperfect, which in Arabic carries a settled habit rather than a single act, and that is why the app's English adds the word habitually in brackets.",
            "bn": "আলা লিসা-নি দাঊদা ওয়া ঈসাবনি মারইয়াম: দাঊদ (আঃ) আর মারইয়ামের পুত্র ঈসা (আঃ)-এর মুখে। দুজন নবীর নাম এলেও লিসান শব্দটি একবচন, আর মুফাসসিরগণ এই কথাটা বোঝেন এভাবে যে তাঁদের ওপর নাজিল হওয়া কিতাবের ভেতরেই এই লানত উচ্চারিত হয়েছিল। তারপর কারণ: যা-লিকা বিমা আসাও ওয়া কা-নূ ইয়া-তাদূন। আসাও সাধারণ অতীত, তারা নাফরমানি করেছিল। কা-নূ ইয়া-তাদূন হলো কা-না-র সঙ্গে চলমান ক্রিয়া, যা আরবিতে একটি ঘটনা নয়, একটি বাঁধা অভ্যাস বোঝায়। এই কারণেই অ্যাপের ইংরেজি অনুবাদে বন্ধনীতে অভ্যাসগতভাবে কথাটা যোগ করা হয়েছে।"
          },
          {
            "en": "5:79 keeps the same construction and turns it on a different verb: kanu la yatanahawna 'an munkarin fa'aluh. They used not to forbid one another. Yatanahawna is the reciprocal form of nahy, prohibition, so the failure named is mutual and not one-sided: nobody was stopping anybody. Munkar, from n-k-r, is the wrong that is recognised as wrong, the opposite of ma'ruf, the recognised good. The clause fa'aluh, that they did, ties the silence to their own conduct. Then la bi'sa ma kanu yaf'alun, the emphatic verb of blame, closes it.",
            "bn": "৫:৭৯ আয়াত একই গড়ন রেখে ক্রিয়াটা বদলে দেয়: কা-নূ লা ইয়াতানা-হাওনা আন মুনকারিন ফাআলূহ। তারা একে অন্যকে বারণ করত না। ইয়াতানা-হাওনা হলো নাহি বা নিষেধের পারস্পরিক রূপ, তাই দোষটা একতরফা নয়, দুতরফা। কেউ কাউকে থামাচ্ছিল না। মুনকার শব্দটি নুন-কাফ-রা মূল থেকে, অর্থ যে অন্যায়কে সবাই অন্যায় বলেই চেনে, মারুফের উল্টো দিক। ফাআলূহ অর্থাৎ যা তারা নিজেরাই করত, এই টুকরোটা চুপ থাকাকে তাদের নিজেদের কাজের সঙ্গে বেঁধে দেয়। শেষে লা বি-সা মা কা-নূ ইয়াফআলূন, নিন্দার জোরালো ক্রিয়া দিয়ে আয়াত শেষ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Commentators Read It",
          "bn": "মুফাসসিরগণ যেভাবে পড়েছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the two verses as a single statement. Allah informs that He cursed the disbelievers among the Children of Israel long before, on the tongue of His prophets Dawud and Isa (AS), because of their disobedience and their aggression against people. He then makes 5:79 the explanation of 5:78: the reason the curse fell was that they had abandoned forbidding one another from evil, so that a man doing wrong could sit among them and nobody would object to him.",
            "bn": "ইবনু কাসীর দুই আয়াতকে একটি কথা হিসেবেই পড়েন। আল্লাহ জানাচ্ছেন, বহু আগেই তিনি বনী ইসরাঈলের কাফিরদের অভিশাপ দিয়েছিলেন তাঁর দুই নবী দাঊদ (আঃ) ও ঈসা (আঃ)-এর মুখে, তাদের নাফরমানির কারণে আর মানুষের ওপর তাদের বাড়াবাড়ির কারণে। এরপর তিনি ৫:৭৯ আয়াতকে বানান ৫:৭৮ আয়াতের ব্যাখ্যা। অভিশাপ নেমেছিল এই কারণে যে তারা একে অন্যকে অন্যায় থেকে বারণ করা ছেড়ে দিয়েছিল। ফলে অন্যায়কারী তাদের মজলিসে দিব্যি বসত, আর কেউ তাকে কিছু বলত না।"
          },
          {
            "en": "At-Tabari relates from the early scholars accounts of when each curse was pronounced, and they differ over which generation was cursed on the tongue of Dawud (AS) and which on the tongue of Isa (AS). He does not settle it, and the Quran itself tells no story here, so this page leaves it unsettled. Al-Qurtubi takes the two verses into the whole question of enjoining good and forbidding wrong, and treats the mixing and sitting described in 5:79 as the beginning of the collapse rather than a small fault at its edge.",
            "bn": "আত-তাবারী পূর্ববর্তী আলেমদের থেকে বর্ণনা আনেন, কোন অভিশাপ কখন উচ্চারিত হয়েছিল তা নিয়ে। কোন প্রজন্মকে দাঊদ (আঃ)-এর মুখে আর কোন প্রজন্মকে ঈসা (আঃ)-এর মুখে অভিশাপ দেওয়া হয়েছিল, এ নিয়ে বর্ণনাগুলো আলাদা। তিনি কোনোটাকে চূড়ান্ত বলেননি, আর কুরআন নিজেও এখানে কোনো কাহিনি বলে না। তাই এই পাতাও বিষয়টা খোলা রেখে দেয়। আল-কুরতুবী আয়াত দুটিকে নিয়ে যান আমর বিল মারুফ ও নাহি আনিল মুনকারের গোটা আলোচনায়, আর ৫:৭৯ আয়াতে বর্ণিত মেলামেশা আর একসঙ্গে বসাটাকে তিনি ধরেন পতনের শুরু হিসেবে, প্রান্তের ছোট দোষ হিসেবে নয়।"
          },
          {
            "en": "As-Sa'di draws the moral tightly: the one who does not forbid the wrong he sees has a share in what continues, because his silence is part of what lets it continue. The Quran then supplies its own counterweight, and it must be read with these verses. 5:78 begins with those who disbelieved among the Children of Israel, a portion and not a people, and 3:113 states outright that they are not all the same. A reader who takes these verses as a verdict on everyone descended from Ya'qub (AS) has read past that first clause.",
            "bn": "আস-সাদী কথাটা খুব আঁটসাঁট করে বলেন: যে চোখের সামনে অন্যায় দেখেও বারণ করে না, চলতে থাকা সেই অন্যায়ে তার ভাগ আছে, কারণ তার চুপ থাকাটাই সেটাকে চলতে দেয়। এরপর কুরআন নিজেই পাল্টা ওজনটা দিয়ে দেয়, আর সেটা এই আয়াতগুলোর সঙ্গেই পড়তে হবে। ৫:৭৮ আয়াত শুরু হয় বনী ইসরাঈলের মধ্যে যারা কুফরি করেছিল তাদের দিয়ে, অর্থাৎ একটা অংশ, গোটা জাতি নয়। আর ৩:১১৩ আয়াত সোজা কথায় বলে, তারা সবাই সমান নয়। কেউ যদি এই দুই আয়াতকে ইয়াকুব (আঃ)-এর গোটা বংশের ওপর রায় বানিয়ে ফেলেন, তিনি প্রথম আয়াতের প্রথম টুকরোটাই পড়েননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man at the Same Table",
          "bn": "একই দস্তরখানে বসা লোকটি"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches to these verses a narration that Sunan Abi Dawud records from Abdullah ibn Mas'ud (RA). The Prophet ﷺ said that the first defect to enter the Children of Israel was that a man would meet another man and say, you there, fear Allah and leave what you are doing, for it is not lawful for you. Then he would meet him the next day, and that would not stop him from eating with him, drinking with him and sitting with him. When they did that, Allah struck the hearts of some of them with the hearts of others.",
            "bn": "ইবনু কাসীর এই আয়াতগুলোর সঙ্গে যুক্ত করেন সুনানে আবূ দাঊদে আবদুল্লাহ ইবনু মাসঊদ (রাঃ) থেকে বর্ণিত একটি হাদিস। নবী ﷺ বলেছেন, বনী ইসরাঈলের ভেতরে প্রথম যে ত্রুটি ঢুকেছিল তা হলো, একজন আরেকজনের দেখা পেলে বলত, ওহে, আল্লাহকে ভয় করো আর যা করছ তা ছাড়ো, এটা তোমার জন্য হালাল নয়। পরদিন আবার দেখা হতো, তবু আগের দিনের কথা তাকে ওই লোকের সঙ্গে খাওয়া-দাওয়া আর ওঠাবসা থেকে বিরত রাখত না। তারা যখন এমন করল, আল্লাহ তাদের একদলের অন্তরকে আরেক দলের অন্তর দিয়ে আঘাত করলেন।"
          },
          {
            "en": "The Prophet ﷺ then recited these verses, from cursed were those who disbelieved to the end of 5:81, and said: no, by Allah, you must enjoin what is right and forbid what is wrong, and take hold of the hand of the wrongdoer, and bend him towards the truth. The narration explains the two verses from inside. What it blames is not a refusal to speak. It is the second meeting, when the words have already been said and the man takes his place at the same table as though he had never said them. What broke was not the speech but whether it meant anything.",
            "bn": "এরপর নবী ﷺ এই আয়াতগুলো তিলাওয়াত করলেন, যারা কুফরি করেছিল তাদের অভিশাপ দেওয়া হয়েছে, এখান থেকে ৫:৮১ আয়াতের শেষ পর্যন্ত। তারপর বললেন, না, আল্লাহর কসম, তোমাদের অবশ্যই ভালো কাজের আদেশ দিতে হবে আর মন্দ কাজ থেকে বারণ করতে হবে, জালিমের হাত ধরে ফেলতে হবে আর তাকে সত্যের দিকে ফিরিয়ে আনতে হবে। হাদিসটি আয়াত দুটিকে ভেতর থেকে খুলে দেয়। দোষটা মুখ না খোলা নয়। দোষটা দ্বিতীয় দিনের সাক্ষাৎ, যখন কথাটা বলা হয়ে গেছে, তবু লোকটি একই দস্তরখানে গিয়ে বসে, যেন সে কিছুই বলেনি। ভেঙে পড়েছিল কথা বলা নয়, কথার ওজন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Town by the Sea",
          "bn": "সমুদ্রতীরের সেই জনপদ"
        },
        "p": [
          {
            "en": "7:163-165 give the one place in the Quran where this failure is followed all the way to its end. A town by the sea transgressed the Sabbath; a group among them warned the offenders while another group asked what the point of warning was; and when the reminder was forgotten, We saved those who had forbidden evil and seized the wrongdoers. The account divides the town by conduct, exactly as 5:78 does with its partitive min. 5:63 puts the same question to the leadership: why do the rabbis and the scholars not forbid them?",
            "bn": "কুরআনে কেবল ৭:১৬৩-১৬৫ আয়াতেই এই ব্যর্থতাকে তার শেষ পরিণতি পর্যন্ত দেখানো হয়েছে। সমুদ্রতীরের একটি জনপদ শনিবারের সীমা ছাড়িয়েছিল। তাদের ভেতরের একটি দল অপরাধীদের নাসিহত করছিল, আরেকটি দল জিজ্ঞেস করছিল, নাসিহত করে লাভ কী। শেষে তারা যখন উপদেশ ভুলে গেল, আল্লাহ বলেন, যারা মন্দ থেকে বারণ করত তাদের আমি বাঁচালাম আর জালিমদের পাকড়াও করলাম। বর্ণনাটি জনপদকে ভাগ করে কাজ দিয়ে, ঠিক যেভাবে ৫:৭৮ আয়াত মিন শব্দ দিয়ে ভাগ করে। ৫:৬৩ আয়াত একই প্রশ্ন করে ধর্মীয় নেতাদের নিয়ে: রব্বানি আর আলেমরা কেন তাদের বারণ করে না?"
          },
          {
            "en": "3:110 names the positive form and makes it the description of this ummah rather than an optional virtue: you enjoin what is right and forbid what is wrong and believe in Allah. 9:71 repeats it as the bond between believing men and women, and places it in the list before prayer and zakah. And 2:44 turns the duty back on the one who performs it: do you order righteousness of the people and forget yourselves while you recite the Scripture? Between them these verses fix both halves of the task, to speak and to mean it.",
            "bn": "৩:১১০ আয়াত ইতিবাচক দিকটার নাম দেয়, আর সেটাকে বানায় এই উম্মতের পরিচয়, ইচ্ছাধীন কোনো গুণ নয়: তোমরা ভালো কাজের আদেশ দাও, মন্দ কাজ থেকে বারণ করো আর আল্লাহর ওপর ঈমান রাখো। ৯:৭১ আয়াত একই কথা বলে মুমিন পুরুষ ও মুমিন নারীর পারস্পরিক বন্ধন হিসেবে, আর তালিকায় সেটাকে বসায় নামাজ ও যাকাতেরও আগে। আর ২:৪৪ আয়াত দায়িত্বটা ঘুরিয়ে দেয় যে পালন করছে তার দিকেই: তোমরা কি মানুষকে সৎকাজের নির্দেশ দেবে আর নিজেদের কথা ভুলে যাবে, অথচ তোমরা কিতাব পড়ো? কাজটার দুই দিকই এই আয়াতগুলো মিলে ঠিক করে দেয়: মুখে বলা, আর যা বলা হলো তা মন থেকে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Speaking Where It Costs",
          "bn": "যেখানে বলার দাম দিতে হয়"
        },
        "p": [
          {
            "en": "The narration puts the practice where it actually lives, which is not in the first conversation but in the days after it. A relative's income comes from something you have named to him once. A group chat turns to tearing a colleague apart, and you have said before that you would rather it did not. The verse is not asking for a speech. It is asking whether anything in your own conduct changes on the second day, or whether you take your seat as though the first day had never happened.",
            "bn": "হাদিসটি আমলটাকে সেখানেই রাখে যেখানে সেটা আসলে থাকে: প্রথম কথাবার্তায় নয়, তার পরের দিনগুলোতে। কোনো আত্মীয়ের আয় আসে এমন পথে, যা নিয়ে আপনি একবার তাকে বলেছেন। কোনো গ্রুপ চ্যাটে সহকর্মীর গিবত শুরু হয়, অথচ আপনি আগেও বলেছেন এটা আপনার পছন্দ নয়। আয়াত আপনার কাছে ভাষণ চাইছে না। আয়াত জানতে চাইছে, দ্বিতীয় দিনে আপনার নিজের আচরণে কিছু বদলায় কি না, নাকি আপনি আগের মতোই গিয়ে বসে পড়েন, যেন প্রথম দিনটা ছিলই না।"
          },
          {
            "en": "The limits matter, and the Quran sets them. 2:44 forbids using the duty as a way of exempting yourself from it. 7:164 records that the warners kept warning when the outcome looked hopeless, and gave two reasons, to be absolved before their Lord and in case the people would fear Him; neither reason was that it would certainly work. And the duty is bounded by knowledge. A person who does not know whether a thing is wrong asks first; a person who knows, and who is placed where he would be heard, is the one these verses are addressing.",
            "bn": "সীমারেখাগুলোও জরুরি, আর কুরআন সেগুলো টেনে দেয়। ২:৪৪ আয়াত নিষেধ করে, অন্যকে বলার এই দায়িত্ব যেন নিজেকে রেহাই দেওয়ার উপায় না হয়ে যায়। ৭:১৬৪ আয়াত জানায়, ফল যখন আশাহীন মনে হচ্ছিল তখনো নাসিহতকারীরা নাসিহত চালিয়ে গিয়েছিল, আর দুটি কারণ বলেছিল: রবের কাছে দায়মুক্ত হওয়া, আর হয়তো তারা তাকওয়া অবলম্বন করবে। কাজ হবেই, এটা কোনো কারণ ছিল না। আর দায়িত্বটার সীমা টেনে দেয় ইলম। কোনো জিনিস অন্যায় কি না যিনি জানেন না, তিনি আগে জেনে নেন। যিনি জানেন আর যিনি এমন জায়গায় আছেন যেখানে তাঁর কথা শোনা হবে, আয়াত তাঁকেই ডাকছে।"
          },
          {
            "en": "Sahih Muslim records from Abu Sa'id al-Khudri (RA) that the Prophet ﷺ said whoever among you sees a wrong should change it with his hand; if he cannot, then with his tongue; and if he cannot, then with his heart, and that is the weakest of faith. The hadith gives the ladder and names its bottom rung, and the bottom rung is not nothing: it is a heart that still registers the wrong as wrong. 5:79 describes people who had lost even that, sitting at ease beside what they themselves knew to be munkar.",
            "bn": "সহীহ মুসলিমে আবূ সাঈদ খুদরী (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, তোমাদের কেউ অন্যায় দেখলে সে যেন হাত দিয়ে তা বদলে দেয়, না পারলে মুখ দিয়ে, তাও না পারলে অন্তর দিয়ে, আর এটাই ঈমানের দুর্বলতম স্তর। হাদিস সিঁড়িটা দেখিয়ে দেয় আর তার সবচেয়ে নিচের ধাপটারও নাম বলে দেয়। সেই নিচের ধাপটাও ফেলনা নয়: সেটা এমন অন্তর, যা অন্যায়কে এখনো অন্যায় বলেই টের পায়। ৫:৭৯ আয়াত এমন লোকদের কথা বলে, যারা সেটুকুও হারিয়ে ফেলেছিল, আর নিজেরা যাকে মুনকার বলে জানত, তার পাশেই নিশ্চিন্তে বসে থাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Du'a Against Easy Silence",
          "bn": "সহজে চুপ থাকার বিরুদ্ধে দোয়া"
        },
        "p": [
          {
            "en": "The commentators attach no transmitted supplication to these two verses, and none should be invented. The Sunnah holds one that meets the need they describe: a heart that can no longer tell a wrong from the ordinary. Sahih Muslim records from Aishah (RA) that the Prophet ﷺ opened his night prayer with: O Allah, Lord of Jibril and Mika'il and Israfil, Originator of the heavens and the earth, Knower of the unseen and the witnessed, You judge between Your servants in what they differ over; guide me to the truth of what is differed over, by Your permission, for You guide whom You will to a straight path.",
            "bn": "মুফাসসিরগণ এই দুই আয়াতের সঙ্গে বর্ণিত কোনো দোয়া উল্লেখ করেননি, আর নিজে থেকে বানিয়ে নেওয়াও উচিত নয়। তবে আয়াত দুটি যে অভাবের কথা বলছে, তার দোয়া সুন্নাহতেই আছে। সেই অভাব হলো এমন অন্তর, যে অন্যায় আর স্বাভাবিকের তফাত আর ধরতে পারে না। সহীহ মুসলিমে আয়িশা (রাঃ) থেকে বর্ণিত, নবী ﷺ রাতের নামাজ শুরু করতেন এই বলে: হে আল্লাহ, জিবরীল, মীকাঈল ও ইসরাফীলের রব, আসমান ও জমিনের স্রষ্টা, গায়েব ও প্রকাশ্যের জ্ঞানী, আপনার বান্দারা যে বিষয়ে মতভেদ করে আপনিই তার ফয়সালা করেন। যে বিষয়ে মতভেদ হয়েছে, আপনার অনুমতিতে আমাকে তার সত্যের দিকে পথ দেখান। আপনি যাকে চান সরল পথে পরিচালিত করেন।"
          },
          {
            "en": "A supplication composed in these verses' own vocabulary can stand beside it, offered as that and not as a transmitted text: O Allah, do not let me sit where wrong is done and call it peace; let my tongue say what my heart already knows; let my company change when my words do not; keep me from being a man who warns on one day and eats at the same table on the next; and do not let me be counted with those who were cursed for a silence they had learned to call good manners.",
            "bn": "এই আয়াতগুলোর নিজের শব্দ দিয়ে গড়া একটি দোয়াও এর পাশে রাখা যায়, তবে বর্ণিত দোয়া হিসেবে নয়, নিজের ভাষায় চাওয়া হিসেবে: হে আল্লাহ, যেখানে অন্যায় হচ্ছে সেখানে বসে থেকে তাকে শান্তি বলতে আমাকে দেবেন না। আমার অন্তর যা জানে, আমার মুখ যেন তা বলে। আমার কথায় যদি কিছু না বদলায়, তবে আমার সঙ্গ বদলে দিন। আমাকে এমন লোক বানাবেন না, যে একদিন সাবধান করে আর পরদিন একই দস্তরখানে গিয়ে বসে। আর যে নীরবতাকে তারা ভদ্রতা বলতে শিখে গিয়েছিল, তার কারণে যারা অভিশপ্ত হয়েছিল, আমাকে তাদের দলে গণ্য করবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions for a Bystander",
          "bn": "নীরব দর্শকের জন্য কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "When I last saw something clearly wrong among people I sit with, what did I say, and what did I do the next day? Is there a wrong I have stopped noticing because everyone around me does it? The narration blames the second meeting more than the first silence, so which of my relationships holds a conversation I have quietly let expire? And when someone tries to correct me, do I make that easy for them or expensive?",
            "bn": "যাদের সঙ্গে আমি ওঠাবসা করি, তাদের মধ্যে স্পষ্ট অন্যায় শেষ কবে দেখেছি? তখন কী বলেছিলাম, আর পরদিন কী করেছিলাম? এমন কোনো অন্যায় কি আছে যা আমার চোখে আর পড়ে না, কারণ চারপাশের সবাই সেটা করে? হাদিসটি প্রথম দিনের নীরবতার চেয়ে পরদিন আবার একসঙ্গে বসাকেই বেশি দোষ দেয়। তাহলে আমার কোন সম্পর্কে এমন একটা জরুরি কথা পড়ে আছে, যেটাকে আমি চুপচাপ মরে যেতে দিয়েছি? আর কেউ আমাকে শুধরে দিতে চাইলে আমি কি কাজটা তার জন্য সহজ করি, নাকি তাকে এর জন্য চড়া দাম দিতে হয়?"
          },
          {
            "en": "The verse identifies them by what they did, not by the name they carried: do I judge people by their conduct, as it does, or by the group they belong to, which it refuses to do? If the weakest rung is a heart that still knows a wrong as wrong, is mine still on the ladder, and what would tell me if it had slipped off? And when I do speak, is it to be absolved before my Lord, as the warners in 7:164 said, or only when I can see in advance that it will work?",
            "bn": "আয়াত তাদের চেনায় তাদের কাজ দিয়ে, তাদের গায়ের নাম দিয়ে নয়। আমি কি মানুষকে বিচার করি তার কাজ দিয়ে, যেমন আয়াত করে? নাকি সে কোন দলের লোক তা দিয়ে, যা আয়াত কিছুতেই করে না? সবচেয়ে দুর্বল ধাপ যদি হয় এমন অন্তর, যে অন্যায়কে এখনো অন্যায় বলে চেনে, তবে আমার অন্তর কি এখনো সেই সিঁড়িতে আছে? আর পা হড়কে নেমে গেলে আমি টের পাব কীভাবে? আর আমি যখন মুখ খুলি, তখন কি ৭:১৬৪ আয়াতের সতর্ককারীদের মতো রবের কাছে দায়মুক্ত হওয়ার জন্য খুলি, নাকি কেবল তখনই খুলি যখন আগে থেকেই বুঝি কাজ হবে?"
          }
        ]
      }
    ]
  },
  "5:82-83": {
    "sections": [
      {
        "h": {
          "en": "Two Findings, One Stated Cause",
          "bn": "দুটি পর্যবেক্ষণ, কারণ শুধু একটির"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and this passage closes a long stretch addressed to the People of the Scripture. Just before it, 5:80-81 describe many of them taking as allies those who disbelieved, and say that faith in Allah and in the Prophet ﷺ and in what was revealed to him would have kept them from it. 5:82 then steps back and reports what the Prophet ﷺ will find among people at large. After it, 5:83-85 show one group of those people responding, and 5:86 states the position of those who deny the signs.",
            "bn": "সূরা আল-মায়িদা মাদানী। আহলে কিতাবকে উদ্দেশ করে সূরার যে দীর্ঘ অংশ, এই আয়াতগুলো দিয়ে তা শেষ হয়ে আসে। ঠিক আগে ৫:৮০-৮১ আয়াত জানায়, তাদের অনেকে কাফিরদের বন্ধু বানিয়ে নেয়। আয়াত আরও বলে, আল্লাহর ওপর, নবী ﷺ-এর ওপর আর তাঁর প্রতি যা নাজিল হয়েছে তার ওপর ঈমান থাকলে তারা এমনটা করত না। এরপর ৫:৮২ আয়াত এক ধাপ পিছিয়ে বড় পরিসরে তাকায়: মানুষের মধ্যে নবী ﷺ কী দেখতে পাবেন। তারপর ৫:৮৩-৮৫ আয়াতে সেই মানুষদেরই একটি দল সাড়া দেয়, আর ৫:৮৬ আয়াত জানিয়ে দেয়, যারা নিদর্শনগুলো অস্বীকার করে তাদের অবস্থান কোথায়।"
          },
          {
            "en": "The verse is built as a finding, not as a decree. Latajidanna, you will surely find, is addressed to the Prophet ﷺ and describes what he will meet, and a cause is stated for one half only. After the nearness in affection it says, that is because among them are priests and monks, and they are not arrogant. For the first half it gives no such clause, leaving the explaining to the commentators. Nothing in the sentence turns on descent. It turns on what the verse says is in people, and 5:83 immediately shows the effect in a particular group who heard the Quran recited.",
            "bn": "আয়াতটি একটি পর্যবেক্ষণ জানাচ্ছে, কোনো ফরমান জারি করছে না। লাতাজিদান্না, তুমি অবশ্যই পাবে: কথাটা নবী ﷺ-কে বলা, আর তিনি কী দেখতে পাবেন সেটাই জানানো হচ্ছে। কারণ বলা হয়েছে কেবল এক দিকের। ভালোবাসায় কাছের হওয়ার কথা বলার পরেই আয়াত বলে, এর কারণ তাদের মধ্যে আলেম আর ইবাদতগুজার মানুষ আছে, আর তারা অহংকার করে না। প্রথম দিকের বেলায় আয়াত এমন কোনো কারণ বলে না; ব্যাখ্যার কাজটা মুফাসসিরদের হাতে ছেড়ে দেয়। বংশপরিচয়ের ওপর এই বাক্যের কিছুই দাঁড়িয়ে নেই। দাঁড়িয়ে আছে মানুষের ভেতরে কী আছে তার ওপর। আর ৫:৮৩ আয়াত সঙ্গে সঙ্গে তার ফল দেখিয়ে দেয় একটি নির্দিষ্ট দলের মধ্যে, যারা কুরআনের তিলাওয়াত শুনেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Animosity, Affection, Arrogance",
          "bn": "শত্রুতা, ভালোবাসা, অহংকার"
        },
        "p": [
          {
            "en": "Ashadd an-nas 'adawatan: the most intense of people in animosity. 'Adawah, from the root '-d-w, is hostility that moves against someone, not a private dislike kept at home. Against it the verse sets aqrabahum mawaddatan, the nearest of them in affection. Mawaddah, from w-d-d, is warmth that wants the good of its object; it is the word the Quran uses in 30:21 for what Allah places between a husband and a wife. The two words are not opposites of temperature. They are opposites of direction.",
            "bn": "আশাদ্দান না-সি আদা-ওয়াতান: শত্রুতায় মানুষের মধ্যে সবচেয়ে কঠিন। আদাওয়াহ শব্দটি আইন-দাল-ওয়াও মূল থেকে। এ এমন শত্রুতা যা কারও বিরুদ্ধে এগিয়ে যায়, ঘরে বসে মনে মনে অপছন্দ করা নয়। এর বিপরীতে আয়াত বসায় আকরাবাহুম মাওয়াদ্দাতান, ভালোবাসায় সবচেয়ে কাছে। মাওয়াদ্দাহ ওয়াও-দাল-দাল মূল থেকে, অর্থ এমন উষ্ণতা যা অপরের ভালো চায়। ৩০:২১ আয়াতে স্বামী-স্ত্রীর মাঝে আল্লাহ যা রেখে দেন, কুরআন তাকে এই শব্দেই বলেছে। দুটি শব্দের বিরোধ গরম-ঠান্ডার নয়, দিকের।"
          },
          {
            "en": "Alladhina qalu inna nasara: those who say, We are Christians. The verse identifies them by their own statement of who they are rather than by a name put on them from outside, and the courtesy in that is worth noticing. Then the cause: bi-anna minhum qissisina wa ruhbana. Qissis is rendered priest and covers their religious scholars; ruhban, from r-h-b, awe or fear, are those given to worship and withdrawal from the world. The min is partitive once again: among them are such people.",
            "bn": "আল্লাযীনা কা-লূ ইন্না নাসা-রা: যারা বলে, আমরা নাসারা। আয়াত তাদের চেনায় তাদের নিজেদের বলা পরিচয় দিয়ে, বাইরে থেকে চাপানো কোনো নাম দিয়ে নয়। এই ভদ্রতাটুকু খেয়াল করার মতো। তারপর কারণ: বিআন্না মিনহুম কিস্সীসীনা ওয়া রুহবা-না। কিস্সীস শব্দের অনুবাদ পুরোহিত, আর এতে তাদের ধর্মীয় আলেমরাও পড়েন। রুহবান শব্দটি রা-হা-বা মূল থেকে, যার অর্থ ভয় বা সম্ভ্রম। রুহবান হলেন ইবাদতে ডুবে থাকা দুনিয়াবিমুখ মানুষ। মিন শব্দটি এখানেও অংশ বোঝায়: তাদের মধ্যে এমন লোক আছে।"
          },
          {
            "en": "Wa annahum la yastakbirun: and that they are not arrogant. Istikbar is the tenth form of k-b-r, the seeking of greatness for oneself, and it is the Quran's standing name for the thing that stops a person accepting what is true. Placed last, it carries the weight of the sentence. Knowledge is named, worship is named, and then the disposition without which neither of them would have helped. In 5:83 the result follows at once: tafidu min ad-dam', their eyes overflow with tears, from the verb used of a vessel brimming over.",
            "bn": "ওয়া আন্নাহুম লা ইয়াসতাকবিরূন: আর তারা অহংকার করে না। ইসতিকবার হলো কাফ-বা-রা মূলের দশম রূপ, অর্থ নিজের জন্য বড়ত্ব চাওয়া। কুরআনে এটাই সেই জিনিসের বাঁধা নাম, যা মানুষকে সত্য মেনে নিতে দেয় না। শব্দটা বাক্যের শেষে বসেছে, আর সেখানেই সবচেয়ে বেশি ভার বইছে। ইলমের নাম আসে, ইবাদতের নাম আসে, তারপর আসে সেই স্বভাব, যা না থাকলে আগের দুটির কোনোটাই কাজে লাগত না। ৫:৮৩ আয়াতে ফলটা সঙ্গে সঙ্গে আসে: তাফীদু মিনাদ দাম, তাদের চোখ অশ্রুতে উপচে পড়ে, আর এই ক্রিয়াটা পাত্র উপচে পড়ার ক্রিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentators Report",
          "bn": "মুফাসসিরগণ যা বর্ণনা করেন"
        },
        "p": [
          {
            "en": "Ibn Kathir and at-Tabari both carry reports that this passage came down about an-Najashi, the Christian king of Abyssinia, and those with him, and they differ in detail. Some early reports tie it to the recitation Ja'far ibn Abi Talib (RA) made before him when the Muslims sheltered in his land. Others tie it to a delegation the Negus later sent to the Prophet ﷺ, and the delegation wept when the Quran was recited. These come through the commentators and the sirah, not the two Sahihs, and Ibn Kathir does not leave the two level: he notes that this passage is Madinan while Ja'far's recitation came before the Hijrah.",
            "bn": "ইবনু কাসীর আর আত-তাবারী দুজনেই বর্ণনা আনেন যে এই অংশ নাজিল হয়েছিল আবিসিনিয়ার খ্রিস্টান বাদশাহ নাজ্জাশি আর তাঁর সঙ্গীদের প্রসঙ্গে। তবে বর্ণনাগুলোর খুঁটিনাটি এক নয়। কিছু প্রাচীন বর্ণনা একে জুড়ে দেয় সেই তিলাওয়াতের সঙ্গে, যা জাফর ইবনু আবী তালিব (রাঃ) তাঁর সামনে করেছিলেন, যখন মুসলিমরা তাঁর দেশে আশ্রয় নিয়েছিলেন। অন্য বর্ণনাগুলো একে জুড়ে দেয় পরে নাজ্জাশির পাঠানো এক প্রতিনিধিদলের সঙ্গে, যাঁরা নবী ﷺ-এর কাছে কুরআন শুনে কেঁদেছিলেন। এই বর্ণনাগুলো এসেছে তাফসীর আর সীরাতের সূত্রে, সহীহ বুখারী বা সহীহ মুসলিমের সূত্রে নয়। ইবনু কাসীর দুটোকে সমান ওজন দেন না; তিনি মনে করিয়ে দেন যে এই আয়াতগুলো মাদানী, অথচ জাফর (রাঃ)-এর সেই তিলাওয়াত ছিল হিজরতের আগের ঘটনা।"
          },
          {
            "en": "On the scope of the verse the commentators differ in emphasis rather than in substance. Ibn Kathir reads the second half as describing those Christians who actually carry the marks the verse names, and notes that the verse supplies the marks so that the description will not be applied blindly. Al-Qurtubi discusses whether the statement is general or meant of a particular group, and records both positions. As-Sa'di reads the whole verse as a report of causes: hostility follows arrogance and envy, and nearness follows knowledge, worship and humility.",
            "bn": "আয়াতটির পরিধি নিয়ে মুফাসসিরদের পার্থক্য মূল কথায় নয়, জোর দেওয়ার জায়গায়। ইবনু কাসীর দ্বিতীয় অংশটি পড়েন সেই খ্রিস্টানদের বর্ণনা হিসেবে, যাঁদের মধ্যে আয়াতে বলা গুণগুলো সত্যিই আছে। তিনি ধরিয়ে দেন, আয়াত গুণগুলোর নাম বলেই দিয়েছে, যাতে বর্ণনাটা চোখ বুজে কারও ওপর বসিয়ে দেওয়া না হয়। আল-কুরতুবী আলোচনা করেন কথাটা সাধারণ, নাকি কোনো নির্দিষ্ট দলের জন্য, আর দুটি মতই তুলে ধরেন। আস-সাদী গোটা আয়াতকে পড়েন কারণের বিবরণ হিসেবে: শত্রুতা আসে অহংকার আর হিংসা থেকে, আর নৈকট্য আসে ইলম, ইবাদত আর বিনয় থেকে।"
          },
          {
            "en": "Two things follow from that reading, and both have to be said. The verse reports what the Prophet ﷺ would find in his own setting, and the Quran itself refuses to turn such a finding into a rule about every member of a community: 3:113 says they are not all the same, and 3:199 says that among the People of the Scripture are those who believe in Allah and in what was revealed to the Prophet ﷺ and to themselves, humbly submissive. And the marks the verse credits are available to anyone. A Muslim who is arrogant has the thing the verse blames.",
            "bn": "এই পাঠ থেকে দুটি কথা বেরিয়ে আসে, আর দুটোই বলা দরকার। আয়াত জানাচ্ছে নবী ﷺ তাঁর নিজের সময়ে ও পরিবেশে কী পাবেন। আর কুরআন নিজেই এমন পর্যবেক্ষণকে গোটা সম্প্রদায়ের প্রত্যেক মানুষের ওপর নিয়ম বানাতে দেয় না। ৩:১১৩ আয়াত বলে, তারা সবাই সমান নয়। ৩:১৯৯ আয়াত বলে, আহলে কিতাবের মধ্যে এমন লোক আছে যারা আল্লাহর ওপর ঈমান রাখে, নবী ﷺ-এর প্রতি আর নিজেদের প্রতি নাজিল হওয়া কিতাবের ওপরও ঈমান রাখে, আর আল্লাহর সামনে বিনয়ী থাকে। দ্বিতীয় কথা, আয়াত যে গুণগুলোর স্বীকৃতি দেয় তা যে কারও থাকতে পারে। কোনো মুসলিম অহংকারী হলে আয়াত যেটাকে দোষ দেয় সেটাই তার মধ্যে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Funeral Prayer for a King",
          "bn": "এক বাদশাহর জানাজা"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari records from Abu Hurayrah (RA) that the Prophet ﷺ announced the death of an-Najashi on the day he died, went out with his Companions to the place of prayer, arranged them in rows and prayed over him with four takbirs. The king had died in Abyssinia and his body was nowhere near Madinah. The Muslims stood in rows for a man who had sheltered them across a sea, and the narration is the sharpest commentary the Sunnah offers on the second half of 5:82.",
            "bn": "সহীহ বুখারীতে আবূ হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ নাজ্জাশির মৃত্যুর সংবাদ দেন তাঁর মৃত্যুর দিনেই। এরপর সাহাবিদের নিয়ে ঈদগাহে বের হন, তাঁদের কাতারে দাঁড় করান আর চার তাকবিরে তাঁর জানাজা পড়েন। বাদশাহ মারা গিয়েছিলেন আবিসিনিয়ায়, তাঁর দেহ মদিনার ধারেকাছেও ছিল না। মুসলিমরা কাতারে দাঁড়িয়েছিলেন এমন এক মানুষের জন্য, যিনি সমুদ্রের ওপার থেকে তাঁদের আশ্রয় দিয়েছিলেন। ৫:৮২ আয়াতের দ্বিতীয় অংশের ওপর সুন্নাহর সবচেয়ে ধারালো ব্যাখ্যা এই ঘটনাটিই।"
          },
          {
            "en": "The narration belongs beside the verse's first half, not instead of it. 5:82 reports both findings in one sentence, and a reader who keeps only the half that suits his own temper has not read the verse. What the funeral prayer shows is how the second half was acted on. The king who had sheltered the Muslims was honoured after his death, across a sea, in public, with the Prophet ﷺ himself standing in front of the rows.",
            "bn": "এই বর্ণনা আয়াতের প্রথম অংশের জায়গা নেয় না, তার পাশে বসে। ৫:৮২ আয়াত এক বাক্যে দুটি দিকই জানায়। যিনি কেবল নিজের মেজাজের সঙ্গে মেলে এমন অর্ধেকটা ধরে রাখেন, তিনি আয়াতটা পড়েননি। জানাজার ঘটনা দেখায়, দ্বিতীয় অংশটির ওপর বাস্তবে কীভাবে আমল হয়েছিল। যে বাদশাহ মুসলিমদের আশ্রয় দিয়েছিলেন, মৃত্যুর পর সমুদ্রের এপার থেকে সবার সামনে তাঁকে সম্মান জানানো হলো, আর কাতারের সামনে দাঁড়ালেন স্বয়ং নবী ﷺ।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses That Refuse Generalisation",
          "bn": "যে আয়াতগুলো ঢালাও কথা মানে না"
        },
        "p": [
          {
            "en": "3:113-114 must be read with this one. They are not all the same; among the People of the Scripture is a community standing in obedience, reciting the verses of Allah through the night and prostrating, believing in Allah and the Last Day, enjoining what is right and forbidding what is wrong and hastening to good deeds. 3:199 adds that some of them believe in what was revealed to the Prophet ﷺ and in what was revealed to them, humbly submissive, and that their reward is with their Lord.",
            "bn": "৩:১১৩-১১৪ আয়াত এই আয়াতের সঙ্গেই পড়তে হবে। তারা সবাই সমান নয়। আহলে কিতাবের মধ্যে এমন একটি দল আছে যারা দ্বীনের ওপর দাঁড়িয়ে আছে, রাতের বেলা আল্লাহর আয়াত তিলাওয়াত করে আর সিজদা করে, আল্লাহ ও আখিরাতের ওপর ঈমান রাখে, ভালো কাজের আদেশ দেয়, মন্দ কাজ থেকে বারণ করে আর কল্যাণের কাজে দৌড়ে যায়। ৩:১৯৯ আয়াত যোগ করে, তাদের কেউ কেউ নবী ﷺ-এর প্রতি নাজিল হওয়া কিতাবে আর নিজেদের প্রতি নাজিল হওয়া কিতাবে ঈমান রাখে, আল্লাহর সামনে বিনয়ী থাকে, আর তাদের প্রতিদান তাদের রবের কাছে।"
          },
          {
            "en": "28:52-53 describe the same response from the other side: those given the Scripture before it believe in it, and when it is recited to them they say, we have believed in it, it is the truth from our Lord. That is 5:83 in different words. And 57:27 keeps the praise in 5:82 exact. Allah placed compassion and mercy in the hearts of those who followed Isa (AS), while the monasticism was something they began themselves and He did not prescribe it for them. The verse credits humility and devotion, not an institution.",
            "bn": "২৮:৫২-৫৩ আয়াত একই সাড়ার কথা বলে অন্য দিক থেকে: এর আগে যাদের কিতাব দেওয়া হয়েছিল তারা এতে ঈমান রাখে, আর তাদের সামনে তিলাওয়াত করা হলে তারা বলে, আমরা এতে ঈমান এনেছি, এ আমাদের রবের কাছ থেকে আসা সত্য। এ তো ৫:৮৩ আয়াতেরই কথা, অন্য ভাষায়। আর ৫৭:২৭ আয়াত ৫:৮২ আয়াতের প্রশংসাকে ঠিক মাপে বেঁধে রাখে। ঈসা (আঃ)-এর অনুসারীদের অন্তরে আল্লাহ দয়া আর মমতা রেখেছিলেন, কিন্তু বৈরাগ্য তারা নিজেরাই চালু করেছিল, আল্লাহ তাদের ওপর তা ফরজ করেননি। আয়াত স্বীকৃতি দেয় বিনয় আর ইবাদতকে, কোনো প্রতিষ্ঠানকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading It Without Misusing It",
          "bn": "অপব্যবহার না করে আয়াতটি পড়া"
        },
        "p": [
          {
            "en": "The first use of this verse is on oneself, because the quality it credits is one the reader can lack. Istikbar is not loudness. It is the small refusal to be taught by the wrong person: a colleague who happens to be right, a younger brother who happens to be right, a book by someone outside your own circle. The test is whether truth can reach you through a channel you did not choose. The people in 5:83 heard a recitation from strangers and wept, and the verse says in advance why they could.",
            "bn": "এই আয়াতের প্রথম ব্যবহার নিজের ওপর, কারণ আয়াত যে গুণের প্রশংসা করে, সেটা পাঠকের নিজের মধ্যেই না-ও থাকতে পারে। ইসতিকবার মানে গলাবাজি নয়। এ হলো ‘ভুল’ মানুষের কাছ থেকে শিখতে ছোট্ট একটা অনীহা: এমন সহকর্মী, যার কথাটাই ঠিক; এমন ছোট ভাই, যার কথাটাই ঠিক; কিংবা নিজের গণ্ডির বাইরের কারও লেখা বই। পরীক্ষা হলো, যে পথ আপনি বেছে নেননি সেই পথ দিয়েও সত্য আপনার কাছে পৌঁছাতে পারে কি না। ৫:৮৩ আয়াতের মানুষগুলো অচেনা লোকের মুখে তিলাওয়াত শুনে কেঁদেছিলেন, আর আয়াত আগেভাগেই বলে দেয় কেন তাঁরা পেরেছিলেন।"
          },
          {
            "en": "The second use is in how a Muslim speaks about the people the verse names. The verse reports and gives reasons; it does not license anyone to meet a Jewish neighbour as an enemy or a Christian colleague as an ally by category. 5:8 in this same surah forbids letting hatred of a people carry you out of justice, and 60:8 says Allah does not forbid righteousness and justice toward those who did not fight you over religion or drive you from your homes. Quoting half of 5:82 at a person is not tafsir.",
            "bn": "দ্বিতীয় ব্যবহার হলো, আয়াতে যাদের কথা আছে তাদের নিয়ে একজন মুসলিম কীভাবে কথা বলেন। আয়াত খবর দেয়, কারণও বলে। কিন্তু শুধু দলের পরিচয় দেখে ইয়াহূদী প্রতিবেশীকে শত্রু বা খ্রিস্টান সহকর্মীকে মিত্র ধরে নেওয়ার ছাড়পত্র আয়াত কাউকে দেয় না। এই সূরারই ৫:৮ আয়াত নিষেধ করে, কোনো জাতির প্রতি বিদ্বেষ যেন আপনাকে ইনসাফ থেকে সরিয়ে না দেয়। আর ৬০:৮ আয়াত বলে, দ্বীনের ব্যাপারে যারা আপনার সঙ্গে লড়েনি আর আপনাকে ঘর থেকে বের করে দেয়নি, তাদের সঙ্গে সদ্ব্যবহার আর ইনসাফ করতে আল্লাহ নিষেধ করেন না। কারও মুখের ওপর ৫:৮২ আয়াতের অর্ধেক ছুড়ে দেওয়া তাফসীর নয়।"
          },
          {
            "en": "The third use is small and practical. When someone outside your faith shows you what the verse credits, say so out loud. When the Quran is recited and nothing moves in you, notice that; 5:83 makes tears a sign of recognition, and their absence is worth asking about rather than explaining away. And keep both halves of the sentence in your mouth at once, because the Quran put them there together: the same verse names both the hostility and the nearness, and it is the nearness whose cause it states.",
            "bn": "তৃতীয় ব্যবহারটা ছোট আর হাতে-কলমে। আপনার দ্বীনের বাইরের কারও মধ্যে যদি সেই গুণ দেখেন যার প্রশংসা আয়াত করে, তবে মুখ ফুটে সেটা স্বীকার করুন। কুরআন তিলাওয়াত হচ্ছে অথচ আপনার ভেতরে কিছুই নড়ছে না, এটা খেয়াল করুন। ৫:৮৩ আয়াত চোখের পানিকে সত্য চিনতে পারার আলামত বানায়। চোখে পানি না এলে ব্যাখ্যা দিয়ে তা ঢেকে না দিয়ে বরং নিজেকে প্রশ্ন করুন। আর বাক্যের দুই অর্ধেকই একসঙ্গে মুখে রাখুন, কারণ কুরআন দুটোকে একসঙ্গেই রেখেছে। একই আয়াত শত্রুতার কথাও বলে, নৈকট্যের কথাও বলে, আর কারণ বলে কেবল নৈকট্যের।"
          }
        ]
      },
      {
        "h": {
          "en": "Write Us Among the Witnesses",
          "bn": "আমাদের সাক্ষীদের তালিকায় লিখুন"
        },
        "p": [
          {
            "en": "This passage carries its own supplication, and it is the one the weeping men made: Rabbana amanna faktubna ma'a ash-shahidin, our Lord, we have believed, so register us among the witnesses. 5:84 continues it as a reason rather than a request: why should we not believe in Allah and in the truth that has come to us, while we long for our Lord to admit us with the righteous people? A believer can say both, and 5:85 records what Allah gave them for saying it.",
            "bn": "এই আয়াতগুলোর মধ্যেই একটি দোয়া আছে, আর সেটা কাঁদতে থাকা সেই মানুষগুলোরই দোয়া: রব্বানা আমান্না ফাকতুবনা মাআশ শা-হিদীন, হে আমাদের রব, আমরা ঈমান এনেছি, তাই আমাদের সাক্ষীদের তালিকায় লিখে নিন। ৫:৮৪ আয়াতে কথাটা আরও এগোয়, তবে চাওয়া হিসেবে নয়, কারণ হিসেবে: আমাদের কী হয়েছে যে আমরা আল্লাহর ওপর আর আমাদের কাছে আসা সত্যের ওপর ঈমান আনব না, অথচ আমরা আশা রাখি আমাদের রব আমাদের নেককারদের দলে শামিল করবেন? একজন মুমিন দুটোই বলতে পারেন, আর ৫:৮৫ আয়াত জানায়, এই কথার বিনিময়ে আল্লাহ তাঁদের কী দিয়েছেন।"
          },
          {
            "en": "Said today, the du'a asks for something quite specific. A shahid is not a spectator; he is one who saw and will say what he saw. To ask to be written among them is to ask to be counted with the people who recognised the truth and then stood up for it. A line composed in the passage's own vocabulary can follow, offered as that and not as a transmitted text: O Allah, take the pride out of me before it costs me the truth, let what is Yours reach my heart when I hear it, and write me among the witnesses.",
            "bn": "আজ এই দোয়া পড়লে চাওয়াটা বেশ নির্দিষ্ট হয়ে ওঠে। শাহিদ মানে দর্শক নয়। শাহিদ সেই, যে দেখেছে আর যা দেখেছে তা বলবে। তাদের তালিকায় নাম লেখানোর দোয়া মানে সেই মানুষদের দলে গোনা হওয়ার দোয়া, যারা সত্য চিনেছে আর তারপর তার পক্ষে দাঁড়িয়েছে। এই আয়াতগুলোর নিজের শব্দ দিয়ে গড়া একটি বাক্যও এর পরে বলা যায়, তবে বর্ণিত দোয়া হিসেবে নয়, নিজের ভাষায় চাওয়া হিসেবে: হে আল্লাহ, অহংকার আমাকে সত্য থেকে বঞ্চিত করার আগেই তা আমার ভেতর থেকে বের করে দিন। আপনার কালাম শুনলে তা যেন আমার অন্তরে পৌঁছায়। আর আমাকে সাক্ষীদের তালিকায় লিখে নিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About My Own Pride",
          "bn": "নিজের অহংকার নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "What has my own pride refused to accept lately, and who was carrying it? When the Quran is recited near me, what actually happens in me, and when did it last reach me the way it reached the people in 5:83? Is there someone I will not learn from because of who they are rather than what they are saying? And if the verse credits knowledge, worship and a heart without arrogance, which of the three is thinnest in me this month?",
            "bn": "ইদানীং আমার অহংকার কোন সত্যটা মেনে নিতে চায়নি, আর সেটা নিয়ে এসেছিল কে? আমার কাছে কুরআন তিলাওয়াত হলে আমার ভেতরে আসলে কী হয়? ৫:৮৩ আয়াতের মানুষগুলোর কাছে যেভাবে পৌঁছেছিল, আমার কাছে সেভাবে শেষ কবে পৌঁছেছে? এমন কেউ কি আছে, যার কাছ থেকে আমি শিখি না তার কথার কারণে নয়, সে কে তার কারণে? আয়াত যদি ইলম, ইবাদত আর অহংকারহীন অন্তরের প্রশংসা করে, তবে এই মাসে এই তিনটির কোনটা আমার মধ্যে সবচেয়ে দুর্বল?"
          },
          {
            "en": "How do I talk about Jews and Christians when none of them is in the room, and would I say the same thing with them present? Have I ever used half of this verse to win an argument? Who around me would the verse's second half actually describe, and have I ever told them what I noticed? And since the du'a in 5:83 asks to be written among the witnesses, what have I witnessed to this year, out loud, where it cost me something?",
            "bn": "ইয়াহূদী বা খ্রিস্টানদের কেউ সামনে না থাকলে তাদের নিয়ে আমি কীভাবে কথা বলি? তারা সামনে থাকলেও কি একই কথা বলতাম? তর্কে জেতার জন্য আমি কি কখনো এই আয়াতের অর্ধেকটা ব্যবহার করেছি? আমার চারপাশে কাকে আয়াতের দ্বিতীয় অংশটা সত্যিই মানায়, আর আমি যা খেয়াল করেছি তা কি কখনো তাকে বলেছি? আর ৫:৮৩ আয়াতের দোয়া যেহেতু সাক্ষীদের তালিকায় নাম লেখানোর দোয়া, এ বছর আমি কীসের সাক্ষ্য মুখ ফুটে দিয়েছি, যার জন্য আমাকে কিছু হারাতে হয়েছে?"
          }
        ]
      }
    ]
  },
  "5:87": {
    "sections": [
      {
        "h": {
          "en": "After the Tears, a Limit",
          "bn": "অশ্রুর পরেই একটি সীমা"
        },
        "p": [
          {
            "en": "The two verses just before this one, 5:82 and 5:83, speak of those who say, We are Christians. They credit them with priests and monks and with not being arrogant, and picture their eyes overflowing at the truth. Then the surah turns to the believers with a command about good things. Ma'arif al-Qur'an, abridging Ashraf 'Ali Thanavi's Bayan al-Qur'an, explains the link: monasticism had just been mentioned with approval for one feature, leaving worldly desires, and someone might take the whole of it as praiseworthy, so this verse forbids making unlawful what Allah has made lawful.",
            "bn": "ঠিক আগের দুই আয়াত, ৫:৮২ ও ৫:৮৩, তাদের কথা বলে যারা নিজেদের নাসারা বলে পরিচয় দেয়। তাদের মধ্যে আলিম ও সংসারত্যাগী আছে, তারা অহংকার করে না, আর সত্য চিনতে পেরে তাদের চোখ বেয়ে অশ্রু নামে। এরপর সূরাটি ঈমানদারদের দিকে ফেরে, পবিত্র জিনিস নিয়ে একটি আদেশ নিয়ে। মাআরিফুল কুরআন আশরাফ আলী থানভীর বয়ানুল কুরআন থেকে সংক্ষেপে সংযোগটা দেখায়। একটু আগেই সংসারত্যাগের একটি দিক, দুনিয়ার কামনা ছেড়ে দেওয়া, প্রশংসার সুরে এসেছে। কেউ পুরো বৈরাগ্যকেই প্রশংসনীয় ভেবে বসতে পারে। তাই এখানে আল্লাহর হালালকে হারাম বানাতে নিষেধ করা হলো।"
          },
          {
            "en": "The address is ya ayyuha alladhina amanu, O you who have believed. At-Tabari glosses it as those who affirmed Allah and His Messenger and accepted what their Prophet ﷺ brought as truth from Allah. So the warning is not aimed at the careless. It goes to people whose faith is real and whose danger comes from zeal. Then 5:88 turns the prohibition into a command, eat of what Allah has provided, lawful and good, and 5:89 deals with oaths.",
            "bn": "সম্বোধন হলো ইয়া আইয়্যুহাল্লাযীনা আমানূ, হে যারা ঈমান এনেছ। তাবারীর ব্যাখ্যায় এরা সেই মানুষ, যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে, আর নবী ﷺ যা এনেছেন তা আল্লাহর পক্ষ থেকে সত্য বলে স্বীকার করেছে। কাজেই সতর্কবাণীটা গাফেলদের জন্য নয়। এটা তাদের জন্য, যাদের ঈমান খাঁটি আর বিপদ আসে অতি উৎসাহ থেকে। এরপর ৫:৮৮ নিষেধকে আদেশে রূপ দেয়: আল্লাহর দেওয়া হালাল ও পবিত্র রিজিক থেকে খাও। আর ৫:৮৯ আসে কসমের বিধান নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good Things, Declared Forbidden",
          "bn": "পবিত্র জিনিসকে হারাম ঘোষণা"
        },
        "p": [
          {
            "en": "At-Tabari defines at-tayyibat as the delightful things that souls desire and hearts incline towards. Do not withhold them from yourselves, he says, as the priests and monks did, who forbade themselves women, good food and pleasant drink; some shut themselves in cells and some wandered the land. The Muyassar names the same three areas, food, drink and marriage, and states the fault in a phrase: you would make narrow what Allah has made wide. Then it reads the second prohibition as do not overstep the limits of what Allah has forbidden.",
            "bn": "তাবারী আত-তাইয়্যিবাতের অর্থ করেন: সেই সব মজার জিনিস, যা মন চায় আর হৃদয় যেদিকে ঝোঁকে। তিনি বলেন, নিজেদের এগুলো থেকে বঞ্চিত কোরো না, যেমন করেছিল পাদ্রি ও সংসারত্যাগীরা। তারা নিজেদের উপর নারী, ভালো খাবার আর সুস্বাদু পানীয় হারাম করেছিল। কেউ নিজেকে উপাসনালয়ের কুঠুরিতে আটকে রেখেছিল, কেউ দেশে দেশে ঘুরে বেড়াত। মুয়াসসারও একই তিনটি ক্ষেত্রের নাম নেয়: খাবার, পানীয় আর বিয়ে। দোষটা সে এক কথায় বলে: আল্লাহ যা প্রশস্ত করেছেন, তোমরা তা সংকীর্ণ করে ফেলবে। দ্বিতীয় নিষেধের অর্থ সে করে: আল্লাহ যা হারাম করেছেন তার সীমা পেরিয়ো না।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out three ways a lawful thing can be made forbidden. By belief: if its lawfulness is established by definitive proof, holding it forbidden is disbelief. By word: if someone swears not to eat a lawful food, the oath takes effect, swearing it needlessly is a sin, and he should break it and pay the expiation. By practice: abandoning it for good as an act of merit is innovation and monasticism. Leaving something as treatment for a physical or spiritual illness, it adds, is no sin.",
            "bn": "মাআরিফুল কুরআন দেখায়, হালাল জিনিস তিনটি উপায়ে হারাম বানানো যায়। এক, বিশ্বাসে। হালাল হওয়াটা যদি অকাট্য দলিলে প্রমাণিত হয়, তবে তাকে হারাম বিশ্বাস করা কুফর। দুই, মুখের কথায়। কেউ যদি কসম খায় যে অমুক হালাল খাবার খাবে না, কসমটা কার্যকর হয়। অকারণে এমন কসম খাওয়া গুনাহ, তাকে কসম ভেঙে কাফফারা দিতে হবে। তিন, আমলে। সওয়াবের আশায় কোনো হালাল চিরতরে ছেড়ে দেওয়া বিদআত ও বৈরাগ্য। তবে শরীর বা মনের কোনো রোগের চিকিৎসা হিসেবে কিছু ছেড়ে দিলে তাতে গুনাহ নেই, এ কথাও সেখানে আছে।"
          },
          {
            "en": "As-Sa'di reads the good things as blessings. Allah granted them, so praise Him for making them lawful and thank Him, and do not return His favour by ingratitude, by refusing it, or by believing it forbidden. Whoever does that, he says, gathers three wrongs at once: a lie spoken against Allah, ingratitude for a blessing, and holding what is lawful and good to be forbidden and foul. And this, he adds, is itself the transgression that the verse goes on to forbid.",
            "bn": "সা'দী পবিত্র জিনিসগুলোকে দেখেন নিয়ামত হিসেবে। আল্লাহ এগুলো দিয়েছেন। তাই হালাল করার জন্য তাঁর প্রশংসা করো, শোকর আদায় করো। নাশুকরি করে, গ্রহণ না করে বা হারাম বিশ্বাস করে তাঁর দান ফিরিয়ে দিয়ো না। তাঁর মতে যে এমন করে, সে একসঙ্গে তিনটি অন্যায় জড়ো করে: আল্লাহর নামে মিথ্যা বলা, নিয়ামতের নাশুকরি, আর হালাল ও পবিত্রকে হারাম ও নাপাক মনে করা। তিনি যোগ করেন, এটাই সেই সীমালঙ্ঘন, যা থেকে আয়াত পরে নিষেধ করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Companions Who Meant Only Good",
          "bn": "যাঁরা শুধু কল্যাণই চেয়েছিলেন"
        },
        "p": [
          {
            "en": "The commentators report an occasion, and they name names, though not always the same ones. In at-Tabari's collection, Abu Malik says that 'Uthman ibn Maz'un and others among the Muslims forbade themselves women and good food, and one of them meant to castrate himself. Qatada names 'Ali ibn Abi Talib and 'Uthman ibn Maz'un among those who wanted to withdraw from the world and leave women. Mujahid names 'Uthman ibn Maz'un and 'Abdullah ibn 'Amr. 'Ikrimah, through Ibn Jurayj, lists 'Uthman, 'Ali, Ibn Mas'ud, al-Miqdad ibn al-Aswad and Salim, the freedman of Abu Hudhayfa.",
            "bn": "তাফসীরকারেরা একটি শানে নুযূল বর্ণনা করেন, নামও বলেন, তবে সবাই একই নাম বলেন না। তাবারীর সংকলনে আবু মালিক বলেন, উসমান ইবনে মাযঊন (রাঃ) ও আরও কয়েকজন মুসলিম নিজেদের উপর স্ত্রী ও ভালো খাবার হারাম করেছিলেন, আর একজন নিজেকে খোজা করার কথা ভেবেছিলেন। কাতাদা বলেন, যাঁরা দুনিয়া থেকে সরে গিয়ে স্ত্রীদের ছাড়তে চেয়েছিলেন, তাঁদের মধ্যে আলী ইবনে আবী তালিব (রাঃ) ও উসমান ইবনে মাযঊন ছিলেন। মুজাহিদ নাম নেন উসমান ইবনে মাযঊন ও আবদুল্লাহ ইবনে আমরের। ইবনে জুরাইজের সূত্রে ইকরিমা বলেন উসমান, আলী, ইবনে মাসঊদ, মিকদাদ ইবনুল আসওয়াদ আর আবু হুযাইফার মুক্ত গোলাম সালিমের (রাঃ) কথা।"
          },
          {
            "en": "As-Suddi, quoted by at-Tabari and Ibn Kathir, tells it most fully. The Prophet ﷺ once sat and reminded the people, adding nothing but warning. About ten Companions, among them 'Ali and 'Uthman ibn Maz'un, felt their fear meant little unless they did something more, since the Christians had forbidden things to themselves. Some forbade meat and fat, or eating by day; some forbade sleep; some forbade women. 'Uthman's wife, called al-Hawla', came to 'A'isha unkempt and without perfume and explained why. The Prophet ﷺ sent for 'Uthman and told him to go back to his wife, and, when he said he was fasting, to break his fast.",
            "bn": "সবচেয়ে বিস্তারিত বিবরণ সুদ্দীর, যা তাবারী ও ইবনে কাসীর উদ্ধৃত করেছেন। একদিন নবী ﷺ বসে মানুষকে উপদেশ দিলেন, ভয় দেখানো ছাড়া আর কিছু বললেন না। প্রায় ১০ জন সাহাবী, যাঁদের মধ্যে আলী ও উসমান ইবনে মাযঊন (রাঃ) ছিলেন, ভাবলেন নতুন কোনো আমল না করলে তাঁদের ভয়ের কোনো দাম নেই। নাসারারা তো নিজেদের উপর অনেক কিছু হারাম করেছে, আমরাও করব। কেউ গোশত ও চর্বি বা দিনে খাওয়া হারাম করলেন, কেউ ঘুম, কেউ স্ত্রী। উসমানের স্ত্রী, যাঁকে হাওলা বলা হতো, অগোছালো চুলে, সুগন্ধি ছাড়া আয়েশার (রাঃ) কাছে এসে কারণটা জানালেন। নবী ﷺ উসমানকে ডেকে পাঠিয়ে স্ত্রীর কাছে ফিরে যেতে বললেন। উসমান জানালেন তিনি রোজা আছেন। নবী ﷺ বললেন, রোজা ভেঙে ফেলো।"
          },
          {
            "en": "Al-Baghawi, citing the people of tafsir, and al-Qurtubi, under the words it is said, give ten who met in 'Uthman ibn Maz'un's house, adding Abu Bakr, 'Abdullah ibn 'Umar, Abu Dharr, Salman al-Farisi and Ma'qil ibn Muqarrin. Ibn Kathir notes that more than one of the Successors told the story without naming the Companion they heard it from. In Qatada's report they answered, we wanted nothing but good. In another report from Ibn 'Abbas in at-Tabari, told the Prophet ﷺ had not been commanded this, they said, we obey the Messenger of Allah.",
            "bn": "বাগাভী 'তাফসীরবিদেরা বলেন' বলে, আর কুরতুবী 'বলা হয়' বলে ১০ জনের কথা আনেন, যাঁরা উসমান ইবনে মাযঊনের বাড়িতে একত্র হয়েছিলেন। তাঁদের তালিকায় আরও আছেন আবু বকর, আবদুল্লাহ ইবনে উমর, আবু যর, সালমান ফারসী ও মা'কিল ইবনে মুকাররিন (রাঃ)। ইবনে কাসীর জানান, একজনেরও বেশি তাবেয়ী ঘটনাটি বর্ণনা করেছেন, কিন্তু কোন সাহাবীর কাছ থেকে শুনেছেন তা বলেননি। কাতাদার বর্ণনায় তাঁরা বলেছিলেন, আমরা কল্যাণ ছাড়া আর কিছু চাইনি। তাবারীতে ইবনে আব্বাস (রাঃ) থেকে আরেক বর্ণনায়, যখন শুনলেন নবী ﷺ-কে এমন আদেশ দেওয়া হয়নি, তাঁরা বললেন: আমরা আল্লাহর রাসূলের আনুগত্য করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Whoever Turns From My Sunnah",
          "bn": "যে আমার সুন্নাহ থেকে মুখ ফেরায়"
        },
        "p": [
          {
            "en": "Muslim records in his Sahih (1401), from Anas: a group of the Prophet's Companions asked the Prophet's wives about his worship in private. One of them said, I will not marry women. Another said, I will not eat meat. Another said, I will not sleep on a bed. He praised Allah and extolled Him, then said: What is the matter with people who say such and such? But I pray and I sleep, I fast and I break my fast, and I marry women. Whoever turns away from my sunnah is not of me.",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে (১৪০১) আনাস (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ-এর একদল সাহাবী তাঁর স্ত্রীদের কাছে জানতে চাইলেন, একান্তে তিনি কীভাবে ইবাদত করেন। তাঁদের একজন বললেন, আমি বিয়ে করব না। আরেকজন বললেন, আমি গোশত খাব না। আরেকজন বললেন, আমি বিছানায় ঘুমাব না। নবী ﷺ আল্লাহর হামদ ও সানা পাঠ করে বললেন: লোকদের কী হলো যে তারা এমন এমন কথা বলে? অথচ আমি নামাজ পড়ি আবার ঘুমাই, রোজা রাখি আবার ছাড়ি, আর বিয়েও করি। যে আমার সুন্নাহ থেকে মুখ ফিরিয়ে নেয়, সে আমার দলের নয়।"
          },
          {
            "en": "This narration does not mention the verse. Al-Qurtubi brings it after the occasion reports, observing that narrations of this meaning are many even though they say nothing of the revelation. Ibn Kathir calls the report in the two Sahihs a supporting witness for the Successors' account. Al-Bukhari also records (5073) that Sa'd ibn Abi Waqqas said: the Messenger of Allah ﷺ refused 'Uthman ibn Maz'un permission for celibacy, and had he allowed it to him, we would have castrated ourselves. That report, too, names no verse.",
            "bn": "এই বর্ণনায় আয়াতের উল্লেখ নেই। কুরতুবী শানে নুযূলের বিবরণগুলোর পরে এটি আনেন এবং বলেন, এই অর্থের বর্ণনা অনেক, যদিও তাতে নাযিল হওয়ার কথা নেই। ইবনে কাসীর দুই সহীহ গ্রন্থের বর্ণনাটিকে তাবেয়ীদের বিবরণের সমর্থক সাক্ষ্য বলেছেন। বুখারীও (৫০৭৩) সা'দ ইবনে আবী ওয়াক্কাস (রাঃ) থেকে বর্ণনা করেন: আল্লাহর রাসূল ﷺ উসমান ইবনে মাযঊনকে বিয়ে-বিমুখ নিঃসঙ্গ জীবনের অনুমতি দেননি। তিনি অনুমতি দিলে আমরা নিজেদের খোজা করে ফেলতাম। এই বর্ণনাতেও কোনো আয়াতের নাম নেই।"
          },
          {
            "en": "One report does tie the verse to an event. At-Tirmidhi (3054) narrates from Ibn 'Abbas that a man came to the Prophet ﷺ and said that when he ate meat his desire for women overcame him, so he had made meat unlawful for himself; then Allah revealed this verse and the opening of 5:88. At-Tirmidhi grades it hasan gharib, and adds that some narrate it without Ibn 'Abbas, as does Khalid al-Hadhdha' from 'Ikrimah. So the verse's link to a single event rests on this one route and on the Successors' reports above.",
            "bn": "একটি বর্ণনা অবশ্য আয়াতটিকে সরাসরি একটি ঘটনার সঙ্গে জোড়ে। তিরমিযী (৩০৫৪) ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেন: এক ব্যক্তি নবী ﷺ-এর কাছে এসে বলল, গোশত খেলে তার মধ্যে নারীর প্রতি কামনা প্রবল হয়ে ওঠে, তাই সে নিজের উপর গোশত হারাম করে নিয়েছে। তখন আল্লাহ এই আয়াত আর ৫:৮৮ আয়াতের শুরুর অংশ নাযিল করেন। তিরমিযী একে হাসান গরীব বলেছেন। তিনি আরও জানান, কেউ কেউ ইবনে আব্বাসের নাম ছাড়াই বর্ণনা করেছেন, যেমন খালিদ আল-হাযযা ইকরিমা থেকে। কাজেই আয়াতের সঙ্গে নির্দিষ্ট ঘটনার যোগ দাঁড়িয়ে আছে এই একটি সূত্র আর ওপরের তাবেয়ীদের বিবরণের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Limit Is Overstepped",
          "bn": "কোন সীমা পেরোনো হয়"
        },
        "p": [
          {
            "en": "Wa la ta'tadu: and do not transgress. At-Tabari records three views of what it refers to. As-Suddi: the transgression was what 'Uthman ibn Maz'un had resolved on, cutting himself, and he was told, this is the transgression. 'Ikrimah: it was what the group had resolved on, forbidding women, food, clothing and sleep, and following a way other than their Prophet's sunnah. Al-Hasan: it forbids passing from the lawful to the unlawful. Al-Baghawi gives al-Hasan's sense and adds, under it is said, castration.",
            "bn": "ওয়ালা তা'তাদূ: আর সীমা লঙ্ঘন কোরো না। তাবারী এর অর্থ নিয়ে তিনটি মত উল্লেখ করেন। সুদ্দীর মতে সীমালঙ্ঘন হলো উসমান ইবনে মাযঊন (রাঃ) নিজের অঙ্গচ্ছেদের যে সংকল্প করেছিলেন সেটি, আর তাঁকে বলা হয়েছিল: এটাই সীমালঙ্ঘন। ইকরিমার মতে দলটি যা ঠিক করেছিল তা-ই সীমালঙ্ঘন: স্ত্রী, খাবার, পোশাক আর ঘুম হারাম করা এবং নবীর সুন্নাহ ছেড়ে অন্য পথ ধরা। হাসান বসরীর মতে এটি হালাল পেরিয়ে হারামে ঢুকে পড়ার নিষেধ। বাগাভী হাসানের অর্থটিই দেন, আর 'বলা হয়' বলে যোগ করেন: খোজা হওয়া।"
          },
          {
            "en": "At-Tabari then gives his own judgement. I'tida', he says, is a person's going beyond what is his to what is not his, in anything. Allah made this prohibition general, so it must be kept general unless something binding narrows it. The verse may well have come down about 'Uthman ibn Maz'un and the group, yet its ruling reaches everyone in their position: whoever forbids himself what Allah made lawful, or makes lawful what Allah forbade, or oversteps any limit Allah has set.",
            "bn": "এরপর তাবারী নিজের রায় দেন। তাঁর মতে ই'তিদা মানে যে কোনো বিষয়ে নিজের যা প্রাপ্য তা পেরিয়ে অপ্রাপ্যের দিকে যাওয়া। আল্লাহ নিষেধটি ব্যাপক রেখেছেন, তাই মেনে নেওয়া বাধ্যতামূলক এমন কোনো দলিল সীমিত না করা পর্যন্ত একে ব্যাপকই রাখতে হবে। আয়াতটি হয়তো উসমান ইবনে মাযঊন আর ওই দলের ব্যাপারেই নাযিল হয়েছে। তবু এর বিধান তাদের মতো অবস্থায় থাকা প্রত্যেকের উপর প্রযোজ্য: যে আল্লাহর হালাল নিজের উপর হারাম করে, বা আল্লাহর হারামকে হালাল করে, বা আল্লাহর বেঁধে দেওয়া কোনো সীমা পেরিয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi sets two readings side by side. Al-Hasan: the two prohibitions cover both extremes, so do not be severe and forbid the lawful, and do not be lax and permit the forbidden. As-Suddi, 'Ikrimah and others: the second only reinforces the first. Al-Qurtubi calls the first better. Ibn Kathir offers two possibilities without choosing: do not go to extremes in narrowing your lives by forbidding what is permitted, or, do not overstep in consuming the lawful but take what meets your need, citing 7:31 and 25:67. Allah's law, he concludes, holds the middle between excess and neglect.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা পাশাপাশি রাখেন। হাসানের মতে দুই নিষেধ দুই প্রান্তকে ঢেকে দেয়: কড়াকড়ি করে হালালকে হারাম কোরো না, আবার ঢিলেমি করে হারামকে হালাল কোরো না। সুদ্দী, ইকরিমা ও অন্যদের মতে দ্বিতীয় নিষেধটি প্রথমটিকেই জোর দেয়। কুরতুবী প্রথম মতটিকে উত্তম বলেন। ইবনে কাসীর কোনোটি বেছে না নিয়ে দুটি সম্ভাবনা দেখান। এক, মুবাহ জিনিস হারাম করে নিজের জীবন সংকীর্ণ করায় বাড়াবাড়ি কোরো না। দুই, হালাল ভোগেও সীমা ছাড়িয়ো না, প্রয়োজন অনুযায়ী নাও। এখানে তিনি ৭:৩১ ও ২৫:৬৭ আয়াত আনেন। তাঁর উপসংহার: আল্লাহর শরীয়ত বাড়াবাড়ি আর অবহেলার মাঝখানে ভারসাম্য রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eat, and Expiate Your Oath",
          "bn": "খাও, আর কসমের কাফফারা দাও"
        },
        "p": [
          {
            "en": "What of someone who has already declared a lawful thing forbidden to himself? Ibn Kathir records, through Masruq, that a dish was brought to 'Abdullah ibn Mas'ud and one man drew back, saying he had forbidden himself to eat it. Ibn Mas'ud told him: come near and eat, and expiate your oath, and he recited this verse. Ibn Kathir notes that al-Hakim judged this report to meet the conditions of al-Bukhari and Muslim.",
            "bn": "কেউ যদি আগেই কোনো হালাল জিনিস নিজের উপর হারাম ঘোষণা করে থাকে, তখন কী? ইবনে কাসীর মাসরূকের সূত্রে বর্ণনা করেন: আবদুল্লাহ ইবনে মাসঊদের (রাঃ) সামনে একটি খাবার আনা হলো। এক ব্যক্তি সরে গেল, বলল সে এটা খাওয়া নিজের উপর হারাম করেছে। ইবনে মাসঊদ বললেন: কাছে এসো, খাও, আর কসমের কাফফারা দাও। তারপর তিনি এই আয়াত তিলাওয়াত করলেন। ইবনে কাসীর জানান, হাকিম এই বর্ণনাকে বুখারী ও মুসলিমের শর্তে উত্তীর্ণ বলেছেন।"
          },
          {
            "en": "The jurists divide over whether such a declaration needs expiation. Ibn Kathir reports that ash-Shafi'i and others hold that whoever forbids himself a food, a garment or anything other than his wife has not made it forbidden and owes no expiation, since the Prophet ﷺ did not order the man who forbade meat to expiate. Others, among them Ahmad ibn Hanbal, hold that he owes the expiation of an oath, as Ibn 'Abbas ruled, citing 66:1 and 66:2 and the fact that the oath verse follows it directly. Al-Qurtubi reports Malik as holding no expiation and Abu Hanifa as requiring it.",
            "bn": "এমন ঘোষণার জন্য কাফফারা লাগে কি না, এ নিয়ে ফকীহদের মধ্যে মতভেদ আছে। ইবনে কাসীর জানান, শাফেয়ী ও অন্যদের মত হলো: স্ত্রী ছাড়া অন্য কোনো খাবার, পোশাক বা জিনিস কেউ নিজের উপর হারাম করলে তা হারাম হয় না, কাফফারাও লাগে না। কারণ যে লোকটি গোশত হারাম করেছিল, নবী ﷺ তাকে কাফফারার আদেশ দেননি। আহমাদ ইবনে হাম্বলসহ অন্যদের মতে তার উপর কসমের কাফফারা আসে, যেমন ইবনে আব্বাস (রাঃ) ফাতওয়া দিয়েছিলেন। তাঁরা দলিল আনেন ৬৬:১ ও ৬৬:২ থেকে, আর দেখান যে কসমের আয়াতটি ঠিক এর পরেই এসেছে। কুরতুবী জানান, মালিকের মতে কাফফারা নেই, আর আবু হানীফার মতে আছে।"
          },
          {
            "en": "Then 5:89 sets out the oath itself. Allah does not take you to task for the thoughtless in your oaths, only for what you bound yourselves to. Its expiation is feeding ten needy people from the average of what you feed your families, or clothing them, or freeing a slave; whoever cannot find these fasts three days. Ibn Kathir gives average from Ibn 'Abbas, Sa'id ibn Jubayr and 'Ikrimah, while 'Ata' al-Khurasani read it as the best. He reports consensus that any of the first three suffices, and the reading of Ubayy ibn Ka'b and Ibn Mas'ud, three consecutive days.",
            "bn": "এরপর ৫:৮৯ কসমের বিধান খুলে বলে। অনিচ্ছায় মুখ ফসকে বেরোনো কসমের জন্য আল্লাহ পাকড়াও করেন না, পাকড়াও করেন যা তোমরা মনে বেঁধে নিয়েছ তার জন্য। এর কাফফারা হলো ১০ জন মিসকিনকে খাওয়ানো, তোমরা পরিবারকে যে মধ্যম মানের খাবার দাও তা থেকে, অথবা তাদের কাপড় দেওয়া, অথবা একজন দাস মুক্ত করা। যে এগুলোর সামর্থ্য পায় না, সে তিন দিন রোজা রাখবে। ইবনে কাসীর 'মধ্যম' অর্থটি আনেন ইবনে আব্বাস, সাঈদ ইবনে জুবাইর ও ইকরিমা থেকে। আতা আল-খুরাসানী এর অর্থ করেছেন সবচেয়ে ভালোটা। তিনি জানান, প্রথম তিনটির যে কোনো একটি যথেষ্ট, এতে ইজমা আছে। উবাই ইবনে কা'ব ও ইবনে মাসঊদের (রাঃ) কিরাআতে আছে: টানা তিন দিন।"
          },
          {
            "en": "As-Sa'di explains the clothing as what is enough to pray in, and the slave as a believer, as other verses specify, and Ibn Kathir agrees. On wa-hfazu aymanakum, guard your oaths, as-Sa'di gives three senses: do not swear falsely by Allah, do not swear often, and do not break an oath once sworn, unless breaking it is the better course, for then keeping faith means doing the good. Ibn Kathir gives at-Tabari's sense: do not leave a broken oath without its expiation.",
            "bn": "সা'দী ব্যাখ্যা করেন, কাপড় মানে এতটুকু যাতে নামাজ আদায় হয়, আর দাস মানে মুমিন দাস, যেমন অন্য আয়াতে শর্ত দেওয়া আছে। ইবনে কাসীরও তা-ই বলেন। ওয়াহফাযূ আইমানাকুম, তোমাদের কসম রক্ষা করো, এর তিনটি অর্থ দেন সা'দী। আল্লাহর নামে মিথ্যা কসম খেয়ো না। বেশি বেশি কসম খেয়ো না। আর কসম খেলে তা ভেঙো না, তবে ভাঙাটাই যদি উত্তম হয়, তখন কল্যাণের কাজটি করাই কসমের পূর্ণ রক্ষা। ইবনে কাসীর তাবারীর অর্থটি দেন: ভাঙা কসম কাফফারা ছাড়া ফেলে রেখো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Over Self-Denial",
          "bn": "কৃচ্ছ্রের চেয়ে শোকর বড়"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes at-Tabari's lesson: no Muslim may forbid himself the good food, clothing or marriage Allah made lawful out of fear of the hardship they might bring, which is why the Prophet ﷺ refused celibacy to Ibn Maz'un. There is no merit in leaving what Allah made lawful; merit lies in doing what He urged. A man told al-Hasan al-Basri that his neighbour would not eat faludhaj, a sweet, because he could not thank Allah enough for it. Does he drink cold water? al-Hasan asked. Then he is ignorant: the blessing in cold water is greater.",
            "bn": "কুরতুবী তাবারীর শিক্ষাটি উদ্ধৃত করেন। কোনো মুসলিম কষ্টের আশঙ্কায় আল্লাহর হালাল করা ভালো খাবার, পোশাক বা বিয়ে নিজের উপর হারাম করতে পারে না। এ কারণেই নবী ﷺ ইবনে মাযঊনের (রাঃ) নিঃসঙ্গ জীবনের সংকল্প ফিরিয়ে দিয়েছিলেন। আল্লাহর হালাল ছেড়ে দেওয়ায় কোনো ফযীলত নেই, ফযীলত তিনি যে কাজে উৎসাহ দিয়েছেন তা করায়। এক ব্যক্তি হাসান বসরীকে জানাল, তার প্রতিবেশী ফালূযাজ নামের মিষ্টান্ন খায় না, কারণ এর শোকর সে ঠিকমতো আদায় করতে পারবে না। হাসান জিজ্ঞেস করলেন, সে কি ঠান্ডা পানি পান করে? লোকটি বলল, হ্যাঁ। হাসান বললেন, তাহলে তোমার প্রতিবেশী অজ্ঞ। ঠান্ডা পানিতে আল্লাহর নিয়ামত ফালূযাজের চেয়েও বেশি।"
          },
          {
            "en": "None of this counts against those Companions. They meant good, they asked, and they obeyed the moment they were answered, and their correction now guides everyone after them. Nor does the verse license contempt for monks or for anyone living today; 5:82 had just credited them with humility. What it asks is narrower and kinder: take what is lawful and good with thanks, as 5:88 says, and fear Allah in whom you believe, neither forbidding His gifts nor overstepping them.",
            "bn": "এর কোনো কিছুই ওই সাহাবীদের বিরুদ্ধে যায় না। তাঁরা কল্যাণ চেয়েছিলেন, জিজ্ঞেস করেছিলেন, আর জবাব পাওয়ামাত্র মেনে নিয়েছিলেন। তাঁদের সংশোধনই এখন পরবর্তী সবার পথ দেখায়। আয়াতটি সংসারত্যাগী বা আজকের কোনো মানুষকে তুচ্ছ করার অনুমতিও দেয় না। ৫:৮২ আয়াত একটু আগেই তাদের বিনয়ের প্রশংসা করেছে। আয়াত যা চায় তা আরও সরল, আরও কোমল: হালাল ও পবিত্র জিনিস শোকরের সঙ্গে গ্রহণ করুন, যেমন ৫:৮৮ বলে, আর যে আল্লাহর উপর ঈমান এনেছেন তাঁকে ভয় করুন। তাঁর দান হারামও করবেন না, তার সীমাও পেরোবেন না।"
          }
        ]
      }
    ]
  },
  "5:90-91": {
    "sections": [
      {
        "h": {
          "en": "The Verse That Closed It",
          "bn": "যে আয়াত বিষয়টা শেষ করে দিল"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and the verses just before this one are about what Allah has made lawful. 5:87 warns the believers not to forbid the good things Allah made lawful for them and not to transgress. 5:88 tells them to eat of the lawful and good that He has provided. 5:89 sets out the expiation for a broken oath. Then 5:90 forbids four things by name and 5:91 gives the reason. After them, 5:92 adds obey Allah and obey the Messenger and beware, and 5:93 answers a question the believers raised once the ban was in force.",
            "bn": "সূরা আল-মায়িদা মাদানী। এই আয়াতের ঠিক আগের আয়াতগুলো আল্লাহ কী কী হালাল করেছেন তা নিয়ে। ৫:৮৭ আয়াত ঈমানদারদের সতর্ক করে, আল্লাহ যেসব পবিত্র জিনিস হালাল করেছেন সেগুলো নিজেরা হারাম বানিয়ে নিও না, আর সীমা ছেড়ো না। ৫:৮৮ আয়াত বলে, তিনি যা রিজিক দিয়েছেন তা থেকে হালাল আর পবিত্র জিনিস খাও। ৫:৮৯ আয়াত ভাঙা কসমের কাফফারা ঠিক করে দেয়। তারপর ৫:৯০ আয়াত নাম ধরে চারটি জিনিস হারাম করে, আর ৫:৯১ আয়াত কারণ বলে দেয়। এর পরে ৫:৯২ আয়াত যোগ করে, আল্লাহকে মানো, রাসূলকে মানো আর সাবধান থাকো। আর নিষেধাজ্ঞা চালু হওয়ার পর ঈমানদারদের মনে যে প্রশ্ন উঠেছিল, ৫:৯৩ আয়াত তার জবাব দেয়।"
          },
          {
            "en": "These two verses are the last word in a sequence that had run for years. 2:219 had said that in wine and gambling is great sin and some benefit for people, and that their sin is greater than their benefit; that was a weighing, not a prohibition. 4:43 then forbade approaching the prayer while intoxicated, until you know what you are saying, which in Madinah left very little of a day. Sunan Abi Dawud records that Umar (RA) had asked Allah for a decisive statement about khamr, and that when this passage was recited to him and he reached the words will you not desist, he said, we have desisted.",
            "bn": "এই দুই আয়াত বছরের পর বছর ধরে চলা একটা ধারাবাহিকতার শেষ কথা। ২:২১৯ আয়াত বলেছিল, মদ আর জুয়ায় বড় গুনাহ আছে আর মানুষের জন্য কিছু উপকারও আছে, তবে গুনাহ উপকারের চেয়ে বড়। ওটা ছিল ওজন করে দেখানো, নিষেধ নয়। এরপর ৪:৪৩ আয়াত নেশাগ্রস্ত অবস্থায় নামাজের কাছে যেতে নিষেধ করল, যতক্ষণ না তুমি বোঝো তুমি কী বলছ। মদিনায় এই হুকুমের পর দিনের খুব সামান্য অংশই খোলা থাকত। সুনানে আবূ দাঊদে আছে, উমার (রাঃ) আল্লাহর কাছে মদ নিয়ে চূড়ান্ত ফয়সালা চেয়েছিলেন। এই আয়াতগুলো তাঁকে পড়ে শোনানো হলে ‘তোমরা কি বিরত হবে না’ কথাটায় পৌঁছে তিনি বললেন, আমরা বিরত হলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Khamr, Maysir, Rijs, Ijtinab",
          "bn": "খামর, মাইসির, রিজস, ইজতিনাব"
        },
        "p": [
          {
            "en": "Khamr is from the root kh-m-r, to cover or veil, the root behind khimar, the head covering. What the word names is not a particular drink but the covering of the mind. Sahih al-Bukhari records Umar (RA) saying from the minbar that khamr is whatever clouds the mind, and that it is made from five things: grapes, dates, wheat, barley and honey. The name states the effect rather than the ingredient, which is why the ruling never had to be reopened each time a new preparation appeared.",
            "bn": "খামর শব্দটি খা-মীম-রা মূল থেকে, অর্থ ঢেকে দেওয়া বা আড়াল করা। এই মূল থেকেই আসে খিমার, মাথার ওড়না। শব্দটি কোনো নির্দিষ্ট পানীয়ের নাম নয়, নাম হলো বুদ্ধি ঢেকে যাওয়ার। সহীহ বুখারীতে আছে, উমার (রাঃ) মিম্বার থেকে বলেছেন, যা বুদ্ধিকে ঢেকে দেয় তা-ই খামর, আর তা তৈরি হয় পাঁচটি জিনিস থেকে: আঙুর, খেজুর, গম, যব আর মধু। নামটি উপকরণ নয়, ফলটাই বলে দেয়। এ কারণেই নতুন কোনো প্রস্তুতি বাজারে এলে প্রতিবার হুকুমটা নতুন করে খুলতে হয়নি।"
          },
          {
            "en": "Maysir is from the root y-s-r. The commentators derive the name either from ease, wealth taken without labour, or from the dividing up of the slaughtered animal the Arabs staked their arrows on, and al-Qurtubi records the accounts. Al-ansab are the stones set up for sacrifice to other than Allah. Al-azlam are the arrows by which a decision was sought. Four practices, and the verse says one thing of all of them: rijs, filth, and min 'amali ash-shaytan, from the work of Satan.",
            "bn": "মাইসির শব্দটি ইয়া-সীন-রা মূল থেকে। মুফাসসিরগণ নামটির উৎস দুই দিক থেকে ধরেন: এক, সহজে অর্থাৎ পরিশ্রম ছাড়া আসা সম্পদ; দুই, আরবরা যে জবাই করা পশুকে তীরের জুয়ায় ভাগ করত সেই ভাগাভাগি। আল-কুরতুবী দুটো বর্ণনাই তুলে ধরেন। আনসাব হলো আল্লাহ ছাড়া অন্যের নামে কুরবানির জন্য বসানো পাথরগুলো। আযলাম হলো সেই তীর, যা দিয়ে সিদ্ধান্ত খোঁজা হতো। চারটি কাজ, আর আয়াত চারটির ব্যাপারেই একটি কথা বলে: রিজস, নোংরামি, আর মিন আমালিশ শাইতান, শয়তানের কাজ থেকে।"
          },
          {
            "en": "Fajtanibuhu is the command, and it is not the verb for abstaining. Ijtinab is from j-n-b, the side or the flank, so the order is to keep to one side of the thing, clear of its vicinity, and not merely clear of the act. The pronoun attached to it is singular although four things were listed, and the commentators refer it to the filth just named or to the whole class. Then the purpose clause closes the verse: la'allakum tuflihun, that you may be successful, from a root the lexicographers connect with splitting the ground open.",
            "bn": "হুকুমটা হলো ফাজতানিবূহু, আর এটা বিরত থাকার ক্রিয়া নয়। ইজতিনাব শব্দটি জীম-নূন-বা মূল থেকে, যার অর্থ পাশ বা পাঁজর। তাই হুকুম হলো জিনিসটার এক পাশে থাকা, তার আশপাশ থেকেও সরে থাকা, কেবল কাজটা থেকে সরে থাকা নয়। চারটি জিনিসের নাম নেওয়ার পরেও এর সঙ্গে জোড়া সর্বনামটি একবচন। মুফাসসিরগণ সেটিকে ফেরান সদ্য উল্লেখ করা রিজসের দিকে, নয়তো গোটা শ্রেণিটার দিকে। এরপর উদ্দেশ্যের বাক্য দিয়ে আয়াত শেষ: লাআল্লাকুম তুফলিহূন, যাতে তোমরা সফল হও। অভিধানবিদরা এই মূলটিকে জমি ফাটিয়ে খুলে দেওয়ার সঙ্গে জুড়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Commentators Read the Ban",
          "bn": "মুফাসসিরগণ নিষেধাজ্ঞাটা যেভাবে পড়েন"
        },
        "p": [
          {
            "en": "Ibn Kathir treats this passage as the decisive prohibition and reads rijs as the word that settles the matter: once a thing has been named filth from the work of Satan, no further argument is needed against it. He gathers under the verse the reports of the sequence by which the ruling came, and the reports of what the Companions did on the day it came. The verse names four things together, so the commentators note that the same judgement falls on all four and not only on the one people quote.",
            "bn": "ইবনু কাসীর এই অংশকে চূড়ান্ত নিষেধাজ্ঞা হিসেবেই নেন, আর রিজস শব্দটিকেই ধরেন বিষয়টার মীমাংসা হিসেবে। কোনো জিনিসকে একবার শয়তানের কাজের নোংরামি বলে দেওয়ার পর তার বিরুদ্ধে আর যুক্তি লাগে না। এই আয়াতের আলোচনায় তিনি দুই ধরনের বর্ণনা একত্র করেন: হুকুমটা কোন ধাপে ধাপে এসেছিল, আর যেদিন এল সেদিন সাহাবিরা কী করেছিলেন। আয়াত চারটি জিনিসের নাম একসঙ্গে নেয়, তাই মুফাসসিরগণ ধরিয়ে দেন, একই রায় চারটির ওপরই পড়ে, কেবল যেটার কথা মানুষ বেশি বলে তার ওপর নয়।"
          },
          {
            "en": "As-Sa'di draws attention to the reasons. Allah did not only forbid; He named four harms and then put a question, so that a believer would obey with his understanding engaged and not only his hands. Al-Qurtubi takes the verse into its legal consequences at length, and the details of what falls under the prohibition, what is excused and what penalty attaches belong to the jurists. This page reports that he discusses them, and issues no ruling of its own.",
            "bn": "আস-সাদী কারণগুলোর দিকে নজর টানেন। আল্লাহ কেবল নিষেধ করেননি। তিনি চারটি ক্ষতির নাম বলেছেন, তারপর একটি প্রশ্ন রেখেছেন, যাতে বান্দা শুধু হাত দিয়ে নয়, বুঝে-শুনে হুকুম মানে। আল-কুরতুবী আয়াতটির ফিকহি দিকগুলো বিস্তারিত আলোচনা করেন। নিষেধাজ্ঞার আওতায় কী কী পড়ে, কোনটা মাফ, আর কী শাস্তি বর্তায়, এসব ফকীহদের এলাকা। এই পাতা কেবল জানায় যে তিনি এসব আলোচনা করেছেন, নিজে কোনো ফতোয়া দেয় না।"
          },
          {
            "en": "At-Tabari explains fa hal antum muntahun as a command wearing the shape of a question, and the commentators generally read it as the strongest form the prohibition could have taken, because the hearer is made to answer for himself. Umar's (RA) reply, in the report Abu Dawud carries, is the model answer, and it was given on the spot. After the question the passage argues nothing further. It leaves the sentence unfinished in the hearer's mouth and waits.",
            "bn": "আত-তাবারী ফাহাল আনতুম মুনতাহূন কথাটার ব্যাখ্যা দেন প্রশ্নের চেহারায় আসা হুকুম হিসেবে। মুফাসসিরগণ সাধারণভাবে এটাকে ধরেন নিষেধাজ্ঞার সবচেয়ে জোরালো রূপ হিসেবে, কারণ এতে শ্রোতাকে নিজের মুখেই জবাব দিতে হয়। আবূ দাঊদ যে বর্ণনা আনেন, তাতে উমার (রাঃ)-এর জবাবটাই আদর্শ জবাব, আর সেটা তিনি সঙ্গে সঙ্গেই দিয়েছিলেন। প্রশ্নের পর আয়াত আর কোনো যুক্তি দেয় না। বাক্যটা শ্রোতার মুখেই অসমাপ্ত রেখে দেয়, আর অপেক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Jars Emptied Into the Lane",
          "bn": "গলিতে ঢেলে দেওয়া কলসি"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari records from Anas ibn Malik (RA) that he was serving drink to a group in the house of Abu Talha (RA), and that their drink that day was fadikh, pressed from dates. A crier called out that khamr had been forbidden. Abu Talha (RA) told him to go out and pour it away, and he did, and it ran in the streets of Madinah. Nobody was sent to verify the announcement first, and nobody finished what had already been poured.",
            "bn": "সহীহ বুখারীতে আনাস ইবনু মালিক (রাঃ) থেকে বর্ণিত, তিনি আবূ তালহা (রাঃ)-এর ঘরে একদল লোককে পানীয় পরিবেশন করছিলেন, আর সেদিন তাঁদের পানীয় ছিল ফাদীখ, খেজুর থেকে তৈরি। এক ঘোষক ডেকে বলল, মদ হারাম করা হয়েছে। আবূ তালহা (রাঃ) তাঁকে বললেন, বাইরে গিয়ে ওগুলো ঢেলে দাও। তিনি ঢেলে দিলেন, আর তা মদিনার গলিতে গড়িয়ে গেল। ঘোষণাটা যাচাই করতে আগে কাউকে পাঠানো হয়নি, আর পেয়ালায় যা ঢালা হয়ে গিয়েছিল, কেউ তা-ও শেষ করেনি।"
          },
          {
            "en": "Sahih Muslim records from Abdullah ibn Umar (RA) that the Prophet ﷺ said every intoxicant is khamr and every khamr is forbidden. The wording matters for the same reason the root does: the ruling attaches to what a drink does, not to what it is made from, so a new name or a new process does not reopen the question. Between the two narrations, one shows the obedience and the other shows the scope, and the verse needed both before it could become a settled marker of the community.",
            "bn": "সহীহ মুসলিমে আবদুল্লাহ ইবনু উমার (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, প্রতিটি নেশার জিনিসই খামর আর প্রতিটি খামরই হারাম। মূল শব্দটা যে কারণে গুরুত্বপূর্ণ, হাদিসের শব্দগুলোও সেই কারণেই গুরুত্বপূর্ণ। হুকুম নির্ভর করে পানীয়টা কী করে তার ওপর, কী দিয়ে তৈরি তার ওপর নয়। তাই নতুন নাম বা নতুন পদ্ধতি এলে প্রশ্নটা আবার খোলে না। দুই বর্ণনার একটি দেখায় আনুগত্য, আরেকটি দেখায় হুকুমের পরিধি। উম্মাহর স্থায়ী পরিচয়ের চিহ্ন হয়ে উঠতে আয়াতটির দুটোরই দরকার ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Company It Keeps",
          "bn": "কুরআন যাদের পাশে একে রাখে"
        },
        "p": [
          {
            "en": "22:30 gives the closest verbal sister: so avoid the uncleanliness of idols and avoid false statement. The same command, ijtinab, and the same word rijs, applied there to idols. Hearing the two verses together shows the company the Quran puts these practices in. 2:219 remains worth reading as the first stage, because it weighs benefit against sin honestly rather than pretending there had been no benefit at all. 4:43 is the second stage, and it protected the prayer before the whole day was protected.",
            "bn": "২২:৩০ আয়াত শব্দের দিক থেকে সবচেয়ে কাছের সঙ্গী: তোমরা মূর্তিদের অপবিত্রতা বর্জন করো আর মিথ্যা কথা পরিহার করো। একই হুকুম, ইজতিনাব, আর একই শব্দ, রিজস, সেখানে মূর্তিদের ক্ষেত্রে। দুটি আয়াত একসঙ্গে শুনলে বোঝা যায় কুরআন এই কাজগুলোকে কাদের পাশে বসায়। ২:২১৯ আয়াত প্রথম ধাপ হিসেবে এখনো পড়ার মতো, কারণ তা উপকারের বিপরীতে গুনাহকে সৎভাবে ওজন করে, উপকার ছিলই না এমন ভান করে না। ৪:৪৩ আয়াত দ্বিতীয় ধাপ, আর গোটা দিন পাহারায় আসার আগে সেটি নামাজটুকু পাহারা দিয়েছিল।"
          },
          {
            "en": "5:91 names remembrance and prayer as what Satan wants to block, and 5:100 answers the argument that abundance makes a thing acceptable: not equal are the evil and the good, though the abundance of evil may impress you. 5:93 closes the file on the past for those who had drunk before the ban, when they believed and did righteous deeds. And 7:33 lists what the Lord actually forbade: immoralities apparent and concealed, sin, oppression without right, associating others with Him, and saying of Allah what you do not know.",
            "bn": "৫:৯১ আয়াত বলে দেয়, শয়তান আটকাতে চায় জিকির আর নামাজ। আর জিনিসটা চারদিকে অনেক বেশি বলেই তা চলনসই, এই যুক্তির জবাব দেয় ৫:১০০ আয়াত: অপবিত্র আর পবিত্র সমান নয়, যদিও অপবিত্রের প্রাচুর্য তোমাকে মুগ্ধ করে। যাঁরা নিষেধাজ্ঞার আগে পান করেছিলেন, ঈমান আর নেক আমলের শর্তে ৫:৯৩ আয়াত তাঁদের অতীতের হিসাব বন্ধ করে দেয়। আর ৭:৩৩ আয়াত গুছিয়ে বলে দেয় রব আসলে কী কী হারাম করেছেন: প্রকাশ্য ও গোপন অশ্লীলতা, গুনাহ, অন্যায় জুলুম, তাঁর সঙ্গে শরিক করা, আর আল্লাহ সম্পর্কে না জেনে কথা বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Avoiding the Side, Not the Act",
          "bn": "শুধু কাজ নয়, আশপাশও এড়ানো"
        },
        "p": [
          {
            "en": "The command is avoidance, so the practical question is about approaches and not only about the act itself. Ijtinab is what a person does with a road he has no intention of walking: he does not stand at its mouth. For a believer today that means the settings, the company and the hours in which a thing becomes easy, and it means being honest about which of those he keeps open while telling himself the act itself was settled long ago.",
            "bn": "হুকুম হলো বর্জন, তাই বাস্তব প্রশ্নটা শুধু কাজটা নিয়ে নয়, কাজের দিকে যাওয়ার পথগুলো নিয়েও। যে রাস্তায় হাঁটার ইচ্ছা নেই, মানুষ সেই রাস্তার মুখে গিয়েও দাঁড়ায় না। এটাই ইজতিনাব। আজকের একজন ঈমানদারের জন্য এর মানে সেই পরিবেশ, সেই সঙ্গ আর সেই সময়গুলো, যেখানে জিনিসটা সহজ হয়ে ওঠে। আর নিজের কাছে সৎ থাকা: এর কোনগুলো তিনি এখনো খোলা রেখেছেন, অথচ নিজেকে বোঝাচ্ছেন যে কাজটার হিসাব তো কবেই চুকে গেছে।"
          },
          {
            "en": "The reasons in 5:91 give a test that reaches further than drink. Whatever reliably sours your dealings with people and thins your prayer is doing, in its own measure, what the verse says these things do. Gambling is named in the verse itself, and its modern forms are not disguised by living on a screen. A weekly check is enough to keep the test honest: what did this week cost me between people, and what did it take out of my prayers?",
            "bn": "৫:৯১ আয়াতের কারণগুলো এমন এক পরীক্ষা দেয়, যা কেবল মদে গিয়ে থামে না। যা নিয়মিত মানুষের সঙ্গে আপনার সম্পর্ক তেতো করে আর আপনার নামাজকে দুর্বল করে দেয়, সেটা নিজের মাপে ঠিক তা-ই করছে, যা আয়াত এই জিনিসগুলোর ব্যাপারে বলে। জুয়ার নাম তো আয়াতেই আছে। আজ তা স্ক্রিনে চলে এসেছে বলেই এর আধুনিক রূপগুলো আড়াল হয়ে যায় না। পরীক্ষাটা সৎ রাখতে সপ্তাহে একবার হিসাব করাই যথেষ্ট: এই সপ্তাহ মানুষের সঙ্গে আমার সম্পর্ক থেকে কী কেড়ে নিল, আর আমার নামাজ থেকে কী কমিয়ে দিল?"
          },
          {
            "en": "The other lesson is in the order of the stages, and it belongs to a reader's own habits rather than to the law. The ruling that reached us is the final one, and the stages were lived by the Companions who were brought through them. But the order is still instructive about change. The truth was told first, then the hours in which the habit lived were removed, and only then was the thing named and ended. A habit woven through a week rarely comes out the other way round.",
            "bn": "দ্বিতীয় শিক্ষাটা ধাপগুলোর ক্রমে, আর সেটা আইনের নয়, পাঠকের নিজের অভ্যাসের ব্যাপার। আমাদের কাছে যে হুকুম পৌঁছেছে সেটা চূড়ান্ত হুকুম। ধাপগুলো পার হয়েছিলেন সাহাবিরা, যাঁদের ধাপে ধাপে সেখানে আনা হয়েছিল। তবু মানুষ কীভাবে বদলায়, সে ব্যাপারে এই ক্রম আজও শিক্ষা দেয়। আগে সত্যটা বলা হলো, তারপর যে সময়গুলোতে অভ্যাসটা বেঁচে থাকত সেগুলো সরিয়ে নেওয়া হলো, আর সবশেষে জিনিসটার নাম ধরে তা শেষ করে দেওয়া হলো। যে অভ্যাস গোটা সপ্তাহে জড়িয়ে গেছে, উল্টো ক্রমে তা খুব কমই ছাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Du'a for Remembrance and Prayer",
          "bn": "জিকির আর নামাজের জন্য দোয়া"
        },
        "p": [
          {
            "en": "The Sunnah supplication that fits these verses asks for precisely what they protect. Sunan Abi Dawud records from Mu'adh ibn Jabal (RA) that the Prophet ﷺ took his hand, told him that he loved him, and told him never to leave off saying after every prayer: Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik, O Allah, help me to remember You, to thank You, and to worship You well. 5:91 says Satan wants to block remembrance and prayer, and this du'a asks for help in both.",
            "bn": "এই আয়াতগুলোর সঙ্গে মিলে যায় সুন্নাহর যে দোয়া, তা ঠিক সেই জিনিসগুলোই চায় যেগুলো আয়াত পাহারা দেয়। সুনানে আবূ দাঊদে মুআয ইবনু জাবাল (রাঃ) থেকে বর্ণিত, নবী ﷺ তাঁর হাত ধরে বললেন, তিনি তাঁকে ভালোবাসেন, আর বললেন, প্রতি নামাজের পর এই দোয়া কখনো ছেড়ো না: আল্লাহুম্মা আইন্নী আলা যিকরিকা ওয়া শুকরিকা ওয়া হুসনি ইবাদাতিক, হে আল্লাহ, আপনাকে স্মরণ করতে, আপনার শোকর করতে আর সুন্দরভাবে আপনার ইবাদত করতে আমাকে সাহায্য করুন। ৫:৯১ আয়াত বলে শয়তান জিকির আর নামাজ আটকাতে চায়, আর এই দোয়া দুটিতেই সাহায্য চায়।"
          },
          {
            "en": "A supplication composed in the verses' own vocabulary can follow it, offered as that and not as a transmitted text: O Allah, keep me clear of the whole side of what You called filth, and not only of the act; do not let Satan use anything in my week to put enmity between me and the people I owe good to; guard my remembrance of You and my prayer from whatever thins them; and when Your command is plain to me, let my answer be the one Umar (RA) gave.",
            "bn": "এই আয়াতগুলোর নিজের শব্দ দিয়ে গড়া একটি দোয়াও এর পরে বলা যায়, তবে বর্ণিত দোয়া হিসেবে নয়, নিজের ভাষায় চাওয়া হিসেবে: হে আল্লাহ, আপনি যাকে নোংরামি বলেছেন, শুধু সেই কাজ থেকে নয়, তার আশপাশ থেকেও আমাকে দূরে রাখুন। আমার সপ্তাহের কোনো কিছু দিয়ে শয়তান যেন আমার আর যাদের হক আমার ওপর আছে তাদের মাঝে শত্রুতা ঢোকাতে না পারে। যা কিছু আমার জিকির আর নামাজকে দুর্বল করে দেয়, তা থেকে এ দুটিকে রক্ষা করুন। আর আপনার হুকুম যখন আমার কাছে পরিষ্কার হয়ে যায়, আমার জবাবটা যেন হয় উমার (রাঃ)-এর জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions at the Edge",
          "bn": "কিনারায় দাঁড়িয়ে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse says avoid, not merely abstain: which approaches to a thing I decided against long ago am I still keeping open? What in my week does what 5:91 describes, souring my dealings and thinning my prayer, even though nobody would call it khamr? And when did I last check what a habit is costing me between people, rather than only what it costs me in private?",
            "bn": "আয়াত বলে বর্জন করো, শুধু বিরত থাকো নয়। বহু আগে যেটা ছেড়ে দেব বলে ঠিক করেছি, তার কোন কোন দরজা এখনো খোলা রেখেছি? আমার সপ্তাহের কোন জিনিসটা ঠিক তা-ই করে যা ৫:৯১ আয়াত বলে, মানুষের সঙ্গে সম্পর্ক তেতো করে আর নামাজকে দুর্বল করে দেয়, যদিও কেউ তাকে মদ বলবে না? আর কোনো অভ্যাস মানুষের সঙ্গে আমার সম্পর্ক থেকে কী কেড়ে নিচ্ছে, সেটা শেষ কবে হিসাব করেছি? শুধু আমার একান্ত জীবনে তা কী ক্ষতি করছে, সেই হিসাব নয়।"
          },
          {
            "en": "Allah put the question to the hearer rather than only issuing the order: what does it mean for me that He asked, will you not desist? When a command of my Lord last became plain to me, how long was the gap before I acted, and what was I doing inside that gap? Anas (RA) emptied the jars in the same minute the crier called. Is there anything I have known for a year and still not poured out?",
            "bn": "আল্লাহ কেবল হুকুম দিয়ে থামেননি, শ্রোতাকে প্রশ্নও করেছেন। তিনি যে জিজ্ঞেস করলেন, তোমরা কি বিরত হবে না, আমার জন্য এর মানে কী? শেষবার যখন আমার রবের কোনো হুকুম আমার কাছে পরিষ্কার হলো, শোনা আর করার মাঝখানে কতটা সময় গেল, আর সেই ফাঁকটুকুতে আমি কী করছিলাম? ঘোষক ডাক দেওয়ার সেই মিনিটেই আনাস (রাঃ) কলসিগুলো খালি করে দিয়েছিলেন। এমন কিছু কি আছে যা আমি এক বছর ধরে জানি, অথচ এখনো ঢেলে ফেলিনি?"
          }
        ]
      }
    ]
  },
  "5:95": {
    "sections": [
      {
        "h": {
          "en": "A Test Within Arm's Reach",
          "bn": "হাতের নাগালে রাখা পরীক্ষা"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan and opens with the rules of ihram. 5:1 makes the grazing livestock lawful while saying that hunting is not permitted in the state of ihram, and 5:2 tells the believers that once they have come out of ihram they may hunt. The surah returns to the subject here. 5:94 announces a test through game that hands and spears can reach, so that Allah may make evident who fears Him unseen, and warns that whoever transgresses after that has a painful punishment.",
            "bn": "সূরা আল-মায়িদা মাদানি, আর এর শুরুতেই আছে ইহরামের বিধান। ৫:১ আয়াত গৃহপালিত চতুষ্পদ জন্তু হালাল করে, আর সঙ্গে বলে দেয়, ইহরাম অবস্থায় শিকার করা বৈধ নয়। ৫:২ আয়াত ঈমানদারদের জানায়, ইহরাম থেকে বেরিয়ে এলে তাঁরা শিকার করতে পারবেন। এখানে এসে সূরা আবার সেই প্রসঙ্গে ফেরে। ৫:৯৪ আয়াত ঘোষণা করে এমন এক পরীক্ষার কথা, যেখানে শিকার এসে পড়বে হাত আর বর্শার নাগালের ভেতরেই, যাতে আল্লাহ প্রকাশ করে দেন কে তাঁকে না দেখেও ভয় করে। আর সতর্ক করে, এরপরও যে সীমা ছাড়াবে তার জন্য যন্ত্রণাদায়ক শাস্তি।"
          },
          {
            "en": "5:95 then states the prohibition and prices a deliberate breach of it. After it, 5:96 completes the picture: game from the sea and its food are lawful, provision for you and for travellers, while land game is forbidden as long as you are in ihram. 5:97 names the Ka'bah, the sacred months, the offerings and the garlands, and says they were made a standing for people. The passage is about a sanctuary in space, in time and in the body of the pilgrim, and our verse is the one that fixes what a breach costs.",
            "bn": "এরপর ৫:৯৫ আয়াত নিষেধটা জানিয়ে দেয়, আর জেনেবুঝে তা ভাঙার দামও ঠিক করে দেয়। এর পরে ৫:৯৬ আয়াত ছবিটা পূর্ণ করে: সমুদ্রের শিকার আর তার খাবার হালাল, আপনাদের আর সফরকারীদের ভোগের জন্য। আর ইহরাম অবস্থায় থাকা পর্যন্ত স্থলের শিকার হারাম। ৫:৯৭ আয়াত নাম নেয় কাবার, হারাম মাসগুলোর, কুরবানির পশুর আর তাদের গলার মালার, আর বলে, এগুলোকে মানুষের টিকে থাকার অবলম্বন বানানো হয়েছে। গোটা অংশটা পবিত্রতা নিয়ে: জায়গার পবিত্রতা, সময়ের পবিত্রতা আর হাজীর নিজের শরীরের পবিত্রতা। আর আমাদের আয়াতটি ঠিক করে দেয়, সেই পবিত্রতা ভাঙার দাম কত।"
          }
        ]
      },
      {
        "h": {
          "en": "Deliberately, Its Like, Equivalent",
          "bn": "জেনেবুঝে, সমমান, সমপরিমাণ"
        },
        "p": [
          {
            "en": "Wa antum hurum: while you are in a state of sanctity. Hurum is the plural of haram, from the root h-r-m, which also gives ihram and the Haram itself. It names a person who has entered a prohibited state, not a person who has broken one. Sayd covers both the hunting and the animal hunted. And the prohibition is put as la taqtulu, do not kill, which reaches further than do not hunt, because it names an outcome rather than a sport.",
            "bn": "ওয়া আনতুম হুরুম: তোমরা যখন পবিত্র অবস্থায় আছ। হুরুম হলো হারাম শব্দের বহুবচন, আর তা আসে হা-রা-মীম মূল থেকে, যে মূল থেকেই আসে ইহরাম আর খোদ হারাম শরিফ। শব্দটি বোঝায় এমন মানুষকে যে একটি নিষিদ্ধ অবস্থায় ঢুকে পড়েছে, নিষেধ ভেঙেছে এমন মানুষকে নয়। সাইদ শব্দটি একসঙ্গে শিকার করাও বোঝায়, শিকার হওয়া প্রাণীও বোঝায়। আর নিষেধটা এসেছে লা তাকতুলূ, হত্যা কোরো না, এই রূপে। শিকার কোরো না বললে যতটা হতো, এটা তার চেয়ে বেশি দূর যায়, কারণ এটি খেলার নাম নেয় না, ফলের নাম নেয়।"
          },
          {
            "en": "Muta'ammidan, deliberately, is from '-m-d, to intend. The word restricts the sentence that follows to the one who knew what he was doing, and the commentators built a long discussion on what happens to the one who did not. Then the penalty itself: jaza'un mithlu ma qatala min an-na'am, a recompense equivalent to what he killed, from the grazing livestock. Mithl, the like of it, is the pivot of the whole ruling, and it is the reason the verse needs two men to say what the like of it is.",
            "bn": "মুতাআম্মিদান, অর্থাৎ জেনেবুঝে, শব্দটি আইন-মীম-দাল মূল থেকে, যার অর্থ ইচ্ছা করা। শব্দটি পরের বিধানকে সীমিত করে দেয় সেই মানুষের মধ্যে, যে জানত সে কী করছে। আর যে জানত না তার কী হবে, তা নিয়ে মুফাসসিরগণ দীর্ঘ আলোচনা করেছেন। এরপর শাস্তিটা: জাযা-উম মিসলু মা কাতালা মিনান নাআম, সে যা হত্যা করেছে তার সমমানের বিনিময়, গৃহপালিত পশুর মধ্য থেকে। মিসল অর্থাৎ তার মতো, এই শব্দটাই গোটা বিধানের কব্জা। আর এ কারণেই সমমানটা কী তা ঠিক করতে আয়াতে দুজন লোকের দরকার পড়ে।"
          },
          {
            "en": "The word 'adl then appears twice in the verse with two senses. Dhawa 'adlin minkum, two men of justice from among you, who judge what the equivalent is; and aw 'adlu dhalika siyaman, or the equivalent of that in fasting. Justice and equivalence are the same word, and that is the verse's own argument: a just penalty is a matched one. Li-yadhuqa wabala amrih gives the purpose, that he may taste the wabal, the heavy consequence, of his own affair.",
            "bn": "এরপর আদল শব্দটি আয়াতে দুবার আসে, দুই অর্থে। যাওয়া আদলিম মিনকুম, তোমাদের মধ্যকার ন্যায়পরায়ণ দুজন, যাঁরা ঠিক করবেন সমমানটা কী। আর আও আদলু যা-লিকা সিয়া-মা, কিংবা তার সমপরিমাণ রোজা। আরবিতে ন্যায় আর সমমান একই শব্দ, আর এটাই আয়াতের নিজের যুক্তি: ন্যায্য শাস্তি মানে অপরাধের সঙ্গে মাপে মেলানো শাস্তি। লিইয়াযূকা ওয়াবা-লা আমরিহ কথাটা উদ্দেশ্য বলে দেয়: সে যেন নিজের কাজের ওয়াবাল, অর্থাৎ ভারী পরিণামটা, চেখে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentators Worked Out",
          "bn": "মুফাসসিরগণ যা বের করেছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir explains mithl as likeness in body and size rather than in price, and he reports the assessments the Companions and the early scholars made for particular animals, which is exactly what the two just men in the verse are doing. He records az-Zuhri's summary of the wider question: the Book came down concerning the deliberate act, and the Sunnah ran on the one who does it by mistake. Much of the later discussion reached its positions through that sentence, and those positions belong to the jurists.",
            "bn": "ইবনু কাসীর মিসল শব্দটির ব্যাখ্যা দেন দামের দিক থেকে নয়, শরীর আর আকারের দিক থেকে সাদৃশ্য হিসেবে। তিনি সাহাবি আর পূর্ববর্তী আলেমদের করা নির্দিষ্ট প্রাণীর হিসাবগুলোও তুলে ধরেন, আর আয়াতের সেই ন্যায়পরায়ণ দুজন ঠিক এই কাজটাই করেন। বড় প্রশ্নটার ব্যাপারে তিনি আয-যুহরীর সংক্ষিপ্ত কথাটা তুলে ধরেন: কিতাব নাজিল হয়েছে জেনেবুঝে করা কাজের ব্যাপারে, আর সুন্নাহ চলেছে ভুলে করা লোকটির ব্যাপারে। পরবর্তী আলোচনার অনেকটাই এই বাক্য ধরে নিজের অবস্থানে পৌঁছেছে, আর অবস্থানগুলো ফকীহদের এলাকা।"
          },
          {
            "en": "Al-Qurtubi works through the verse clause by clause as a verse of rulings: whether the three options are a free choice or must be taken in order, whether the offender may be one of the two who assess, how the feeding and the fasting are measured against the animal. He records more than one position on each. This page reports that the differences exist and does not decide them, and a reader who needs an answer for an actual case asks a qualified scholar rather than an article.",
            "bn": "আল-কুরতুবী আয়াতটিকে আহকামের আয়াত হিসেবে ধরে বাক্যে বাক্যে বিশ্লেষণ করেন: তিনটি বিকল্প কি ইচ্ছামতো বেছে নেওয়ার, নাকি ক্রম মেনে নেওয়ার; অপরাধী নিজে কি হিসাব করা দুজনের একজন হতে পারেন; খাওয়ানো আর রোজা পশুটির সঙ্গে কীভাবে মেলানো হবে। প্রতিটি প্রশ্নেই তিনি একাধিক মত তুলে ধরেন। এই পাতা কেবল জানায় যে মতভেদগুলো আছে, ফয়সালা করে না। কারও যদি বাস্তব কোনো ঘটনার জবাব দরকার হয়, তিনি কোনো লেখার কাছে নয়, যোগ্য আলেমের কাছে যাবেন।"
          },
          {
            "en": "As-Sa'di reads the closing clauses as the point of the verse and not its afterthought. 'Afa Allahu 'amma salaf, Allah has pardoned what is past, closes the file on breaches before the ruling came. Wa man 'ada fa-yantaqimu Allahu minh warns the one who goes back to it. And the two names at the end, 'Aziz, Exalted in Might, and Dhu Intiqam, Owner of Retribution, are placed immediately after an expiation a person can actually perform, so that the mercy in the middle is not mistaken for indifference.",
            "bn": "আস-সাদী আয়াতের শেষ বাক্যগুলোকে পড়েন আয়াতের মূল কথা হিসেবে, শেষে জুড়ে দেওয়া কিছু হিসেবে নয়। আফাল্লাহু আম্মা সালাফ, আগে যা হয়ে গেছে আল্লাহ তা মাফ করেছেন, এই কথা হুকুম আসার আগের ঘটনাগুলোর হিসাব আর তোলে না। ওয়া মান আ-দা ফাইয়ানতাকিমুল্লাহু মিনহু কথাটা সতর্ক করে তাকে, যে আবার ফিরে যায়। আর শেষের দুটি নাম, আযীয অর্থাৎ মহা পরাক্রমশালী আর যুনতিকাম অর্থাৎ প্রতিশোধ গ্রহণে সক্ষম, বসেছে এমন এক কাফফারার ঠিক পরেই যা একজন মানুষ সত্যিই আদায় করতে পারে। ফলে মাঝখানের রহমতকে কেউ যেন উদাসীনতা ভেবে না বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift Returned With a Reason",
          "bn": "কারণ জানিয়ে ফিরিয়ে দেওয়া উপহার"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari and Sahih Muslim record from as-Sa'b ibn Jaththamah (RA) that he offered the Prophet ﷺ a wild ass, and that he returned it to him. When as-Sa'b's face showed what he felt, the Prophet ﷺ said: we did not return it to you except that we are in a state of ihram. The gift was not refused as a slight, and the reason was given at once. What stood between the Prophet ﷺ and a good thing was a state he was in, not a grudge he held.",
            "bn": "সহীহ বুখারী আর সহীহ মুসলিমে সাব ইবনু জাসসামা (রাঃ) থেকে বর্ণিত, তিনি নবী ﷺ-কে একটি বন্য গাধা উপহার দিয়েছিলেন, আর নবী ﷺ তা ফিরিয়ে দিয়েছিলেন। সাব (রাঃ)-এর মুখ দেখে যখন তাঁর মনের অবস্থা বোঝা গেল, নবী ﷺ বললেন, আমরা ইহরাম অবস্থায় আছি বলেই কেবল এটা তোমাকে ফিরিয়ে দিলাম। উপহারটা অবজ্ঞা করে ফেরানো হয়নি, আর কারণটাও সঙ্গে সঙ্গে বলে দেওয়া হয়েছিল। ভালো জিনিসটা থেকে নবী ﷺ-কে দূরে রেখেছিল তাঁর ইহরামের অবস্থা, কারও প্রতি মনের কোনো ক্ষোভ নয়।"
          },
          {
            "en": "The same two collections record from Abu Qatadah (RA) that he was not in ihram while his companions were, and that he hunted a wild ass on the way. They asked the Prophet ﷺ about it, and he asked whether any of them had pointed it out to him or helped him in it. When they said no, he told them to eat what was left of it. The two narrations mark the line precisely: what the state forbids is the pilgrim's own hand and his own direction of another's hand.",
            "bn": "একই দুই গ্রন্থে আবূ কাতাদা (রাঃ) থেকে বর্ণিত, তাঁর সঙ্গীরা ইহরামে ছিলেন, তিনি ছিলেন না, আর পথে তিনি একটি বন্য গাধা শিকার করলেন। সঙ্গীরা নবী ﷺ-কে এ নিয়ে জিজ্ঞেস করলেন। তিনি জানতে চাইলেন, তাঁদের কেউ কি তাঁকে সেটা দেখিয়ে দিয়েছিল বা কাজে সাহায্য করেছিল। তাঁরা না বললে তিনি বললেন, যা বাকি আছে তা খাও। দুটি বর্ণনা সীমারেখাটা নিখুঁতভাবে টেনে দেয়: ইহরাম নিষেধ করে হাজীর নিজের হাতকে, আর অন্যের হাতকে তাঁর নিজের ইশারায় চালানোকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verses That Frame It",
          "bn": "যে আয়াতগুলো একে ঘিরে আছে"
        },
        "p": [
          {
            "en": "2:196 sets the same three-way expiation inside the same pilgrimage: whoever among you is ill or has an ailment of the head must offer a ransom of fasting or charity or sacrifice. Fasting, feeding and an offering are the Quran's standing shape for settling what ihram leaves owing, whether the act was licensed by necessity, as in 2:196, or deliberate, as here. 5:89 uses a version of the same shape for a broken oath: feeding ten needy people, or clothing them, or freeing a slave, and a fast of three days for the one who cannot find any of that.",
            "bn": "২:১৯৬ আয়াত হজেরই প্রসঙ্গে একই তিন রকমের কাফফারা বেঁধে দেয়: তোমাদের কেউ অসুস্থ হলে বা মাথায় কষ্ট থাকলে সে রোজা, সদকা কিংবা কুরবানি দিয়ে ফিদইয়া দেবে। রোজা, খাওয়ানো আর কুরবানি: ইহরামের কারণে যা পাওনা থেকে যায়, তা চুকানোর জন্য কুরআনের বাঁধা ছাঁচ এটাই। কাজটা প্রয়োজনের কারণে অনুমতি পাওয়া হোক, যেমন ২:১৯৬ আয়াতে, কিংবা ইচ্ছাকৃত হোক, যেমন এখানে। ৫:৮৯ আয়াত ভাঙা কসমের বেলায় এই ছাঁচেরই একটা রূপ ব্যবহার করে: দশজন মিসকিনকে খাওয়ানো, নয়তো তাদের পোশাক দেওয়া, নয়তো একজন দাস মুক্ত করা, আর এসবের কিছুই যে জোগাড় করতে পারে না তার জন্য তিন দিনের রোজা।"
          },
          {
            "en": "5:1 and 5:2 open the surah with the same rule and its release, hunting forbidden in ihram and permitted once you come out of it, and 5:2 adds the warning not to let hatred of a people carry you into transgression. That is the same verb 5:94 uses of the one who goes beyond the limit after being warned. 5:96 grants the sea and withholds the land. And 5:97 gives the reason standing behind all of it: that you may know that Allah knows what is in the heavens and what is in the earth.",
            "bn": "সূরা শুরুই হয় ৫:১ আর ৫:২ আয়াতে এই বিধান আর তার ছাড় দিয়ে: ইহরামে শিকার নিষেধ, ইহরাম থেকে বেরোলে বৈধ। ৫:২ আয়াত সঙ্গে সতর্কও করে, কোনো জাতির প্রতি বিদ্বেষ যেন আপনাকে সীমালঙ্ঘনের দিকে ঠেলে না দেয়। সতর্ক করার পরেও যে সীমা ছাড়ায়, তার বেলায় ৫:৯৪ আয়াত এই একই ক্রিয়া ব্যবহার করে। ৫:৯৬ আয়াত সমুদ্র খুলে দেয় আর স্থল বন্ধ রাখে। আর ৫:৯৭ আয়াত সবকিছুর পেছনের কারণটা বলে দেয়: যাতে তোমরা জানতে পারো, আসমানে আর জমিনে যা কিছু আছে আল্লাহ তা জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sanctity You Can Feel",
          "bn": "যে পবিত্রতা হাতে টের পাওয়া যায়"
        },
        "p": [
          {
            "en": "The verse teaches sanctity by making it cost something. A pilgrim in ihram may not kill a creature he could lawfully have killed the day before, and the animal has not changed; he has. That is the whole shape of a sacred state: a limit that exists because Allah set it, and not because the thing itself turned harmful. Anyone who has kept a fast past the point of hunger already knows the feel of it, and 5:94 says outright that the purpose is to show who fears Allah unseen.",
            "bn": "আয়াত পবিত্রতা শেখায় তার একটা দাম বসিয়ে দিয়ে। ইহরামে থাকা হাজী এমন প্রাণী মারতে পারবেন না, আগের দিন যাকে মারা তাঁর জন্য বৈধ ছিল। প্রাণীটা বদলায়নি, বদলেছেন তিনি। পবিত্র অবস্থার গড়নটাই এই: এমন একটা সীমা, যা আছে কারণ আল্লাহ তা টেনে দিয়েছেন, জিনিসটা নিজে ক্ষতিকর হয়ে গেছে বলে নয়। ক্ষুধার সীমা পেরিয়েও যিনি রোজা রেখেছেন, তিনি জিনিসটার স্বাদ জানেন। আর ৫:৯৪ আয়াত সোজা কথায় বলে দেয়, উদ্দেশ্য হলো এটা প্রকাশ করা যে না দেখেও কে আল্লাহকে ভয় করে।"
          },
          {
            "en": "The unseen is where the verse actually lives. Game within reach of a hand or a spear, in an empty valley, with nobody watching: the test is built so that only the fear of Allah can pass it. Everyone keeps some boundary in public, and keeping one there proves very little. The usable question is which of my boundaries hold when the room is empty, and the honest answer is almost always narrower than the one I would give aloud.",
            "bn": "আয়াতের আসল জায়গা অদৃশ্যে, যেখানে কেউ দেখে না। ফাঁকা উপত্যকা, কারও চোখ নেই, আর শিকার এসে পড়েছে হাত বা বর্শার নাগালে। পরীক্ষাটা এমনভাবে সাজানো যে আল্লাহর ভয় ছাড়া আর কিছু দিয়ে তাতে পাশ করা যায় না। লোকের সামনে সবাই কিছু না কিছু সীমা মানে, আর সেখানে মেনে খুব বেশি কিছু প্রমাণ হয় না। আসল প্রশ্ন হলো, ঘর ফাঁকা থাকলে আমার কোন সীমাগুলো টিকে থাকে। আর সৎ উত্তরটা প্রায় সব সময়ই মুখে যা বলি তার চেয়ে ছোট হয়।"
          },
          {
            "en": "The verse also refuses to let a breach stay vague. It does not say feel bad about it. It fixes an amount, puts the assessment in the hands of two others, and names the purpose, that he may taste the consequence. Where you have broken something you hold sacred, the pattern transfers: name it, let someone you trust weigh it rather than weighing it yourself, and make it good in something that costs. Then take the verse's last mercy, that Allah has pardoned what is past, and do not go back.",
            "bn": "সীমালঙ্ঘনকে আয়াত ঝাপসাও থাকতে দেয় না। আয়াত বলে না, এর জন্য মন খারাপ করো। বরং পরিমাণ ঠিক করে দেয়, হিসাবের ভার তুলে দেয় অন্য দুজনের হাতে, আর উদ্দেশ্যটাও বলে দেয়: সে যেন ফলটা চেখে দেখে। আপনি যা পবিত্র মানেন তেমন কিছু ভেঙে ফেললে এই ছাঁচ আপনার বেলায়ও খাটে: নাম ধরে স্বীকার করুন, নিজে ওজন না করে বিশ্বস্ত কাউকে দিয়ে ওজন করান, আর এমন কিছু দিয়ে পুষিয়ে দিন যার দাম আছে। তারপর আয়াতের শেষ রহমতটুকু আঁকড়ে ধরুন, আগে যা হয়ে গেছে আল্লাহ তা মাফ করেছেন, আর সেদিকে আর ফিরে যাবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Already on the Pilgrim's Tongue",
          "bn": "হাজীর মুখে আগে থেকেই থাকা কথা"
        },
        "p": [
          {
            "en": "The pilgrim in this state already has words on his tongue, and they belong here. Sahih al-Bukhari and Sahih Muslim record from Abdullah ibn Umar (RA) the talbiyah of the Prophet ﷺ: labbayka Allahumma labbayk, labbayka la sharika laka labbayk, inna al-hamda wa an-ni'mata laka wa al-mulk, la sharika lak. Here I am, O Allah, here I am; here I am, You have no partner, here I am; indeed all praise and favour are Yours, and the dominion; You have no partner. A man saying that is a man holding a boundary.",
            "bn": "এই অবস্থায় থাকা হাজীর মুখে আগে থেকেই কিছু কথা আছে, আর সেগুলোর জায়গা এখানেই। সহীহ বুখারী আর সহীহ মুসলিমে আবদুল্লাহ ইবনু উমার (রাঃ) থেকে বর্ণিত নবী ﷺ-এর তালবিয়া: লাব্বাইকা আল্লাহুম্মা লাব্বাইক, লাব্বাইকা লা শারীকা লাকা লাব্বাইক, ইন্নাল হামদা ওয়ান নিমাতা লাকা ওয়াল মুলক, লা শারীকা লাক। আমি হাজির, হে আল্লাহ, আমি হাজির। আমি হাজির, আপনার কোনো শরিক নেই, আমি হাজির। সমস্ত প্রশংসা আর নিয়ামত আপনারই, রাজত্বও আপনার। আপনার কোনো শরিক নেই। যে মানুষ এ কথা বলছে, সে একটা সীমা ধরে রেখেছে।"
          },
          {
            "en": "A supplication composed in the verse's own vocabulary can follow, offered as that and not as a transmitted text: O Allah, make what You have made sacred heavy in my hands; let me keep Your limits where nobody sees me and nobody would ever know; when I break something, let me make it good in a measure that costs rather than in a feeling that passes; and since You have pardoned what is past, do not let me be one of those who goes back to it.",
            "bn": "আয়াতের নিজের শব্দ দিয়ে গড়া একটি দোয়াও এর পরে বলা যায়, তবে বর্ণিত দোয়া হিসেবে নয়, নিজের ভাষায় চাওয়া হিসেবে: হে আল্লাহ, আপনি যা পবিত্র করেছেন তা আমার হাতে ভারী করে দিন। যেখানে কেউ আমাকে দেখে না আর কোনোদিন জানবেও না, সেখানেও যেন আপনার সীমা মেনে চলি। কিছু ভেঙে ফেললে যেন ক্ষণিকের অনুভূতি দিয়ে নয়, দাম দিয়ে তা পুষিয়ে দিই। আর আগে যা হয়ে গেছে আপনি যেহেতু মাফ করে দিয়েছেন, আমাকে সেই দলে ফেলবেন না যারা আবার সেদিকে ফিরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Inside the Sacred",
          "bn": "পবিত্রতার ভেতরে দাঁড়িয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "5:94 says the test is to show who fears Allah unseen: which of my limits would survive an empty room? What have I quietly made lawful for myself by never putting it in front of anyone who could weigh it? The verse hands the assessment to two just men rather than to the offender, so who in my life is actually allowed to tell me what something I did cost?",
            "bn": "৫:৯৪ আয়াত বলে, পরীক্ষাটা এই প্রকাশ করার জন্য যে না দেখেও কে আল্লাহকে ভয় করে। আমার কোন সীমাগুলো ফাঁকা ঘরেও টিকে থাকবে? এমন কী আছে যা আমি চুপচাপ নিজের জন্য হালাল বানিয়ে নিয়েছি, কেবল এই কারণে যে ওজন করতে পারে এমন কারও সামনে জিনিসটা কখনো রাখিনি? আয়াত হিসাবের ভার দেয় ন্যায়পরায়ণ দুজনকে, অপরাধীকে নয়। তাহলে আমার জীবনে সত্যিই কার অধিকার আছে আমাকে বলার যে আমার কাজটার দাম কত ছিল?"
          },
          {
            "en": "What do I treat as sacred in practice, as opposed to in speech, and how would somebody watching me tell the difference? When I last broke something that mattered, did I make it good in something measurable, or settle the whole matter with regret? And Allah has pardoned what is past: is there anything I am still paying for that He has already let go, and anything I keep returning to as though the pardon covered the next time as well?",
            "bn": "কথায় নয়, কাজে আমি কোন জিনিসগুলোকে পবিত্র মানি, আর বাইরের কেউ আমাকে দেখে তফাতটা ধরবে কী করে? শেষবার যখন সত্যিই গুরুত্বপূর্ণ কিছু ভেঙেছি, তখন কি মাপা কিছু দিয়ে পুষিয়ে দিয়েছি, নাকি গোটা বিষয়টা আফসোস দিয়ে চুকিয়ে দিয়েছি? আর আগে যা হয়ে গেছে আল্লাহ তা মাফ করেছেন। তিনি যা ছেড়ে দিয়েছেন, তার কোনো কিছুর দাম কি আমি এখনো দিয়ে যাচ্ছি? আর এমন কিছু কি আছে যেখানে আমি বারবার ফিরে যাই, যেন মাফটা পরের বারের জন্যও বরাদ্দ ছিল?"
          }
        ]
      }
    ]
  },
  "5:97": {
    "sections": [
      {
        "h": {
          "en": "Between the Hunt and the House",
          "bn": "শিকারের বিধান আর সেই ঘর"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan and among the last of the long surahs to come down. The stretch just before this verse is all ihram. 5:94 warns that Allah will test the believers through game that hands and spears can reach. 5:95 sets the penalty for killing game deliberately in that state, an offering delivered to the Ka'bah. 5:96 makes the sea's game lawful and the land's forbidden while ihram lasts. Then 5:97 lifts its head from the rules and names the thing every one of them is guarding.",
            "bn": "সূরা আল-মায়িদা মাদানি, আর দীর্ঘ সূরাগুলোর মধ্যে সবশেষে নাজিল হওয়াগুলোর একটি। এই আয়াতের ঠিক আগের অংশটা পুরোটাই ইহরামের কথা। ৫:৯৪ আয়াত জানায়, হাত আর বর্শার নাগালের মধ্যে থাকা শিকার দিয়ে আল্লাহ মুমিনদের পরীক্ষা করবেন। ৫:৯৫ আয়াত ইহরাম অবস্থায় জেনেবুঝে শিকার মারার কাফফারা বেঁধে দেয়, যে কুরবানি কাবায় পাঠাতে হয়। ৫:৯৬ আয়াত সমুদ্রের শিকার হালাল করে আর ইহরাম যতক্ষণ আছে ততক্ষণ স্থলের শিকার হারাম রাখে। এরপর ৫:৯৭ আয়াত বিধানের ভেতর থেকে মাথা তুলে বলে দেয়, এই সব বিধান আসলে কোন জিনিসটাকে পাহারা দিচ্ছে।"
          },
          {
            "en": "What comes after is just as abrupt. 5:98 says know that Allah is severe in penalty and that Allah is Forgiving and Merciful. 5:99 says nothing is upon the Messenger except notification. No occasion of revelation is established for 5:97, so its placement has to speak for it, and it speaks clearly enough. The verse stands between a law about what a pilgrim may kill and a reminder that Allah knows what people reveal and what they hide. Between those two sits the House, and the reason it was set up.",
            "bn": "পরের আয়াতগুলোও ঠিক তেমনি হঠাৎ মোড় নেয়। ৫:৯৮ আয়াত বলে, জেনে রাখো, শাস্তি দেওয়ায় আল্লাহ কঠোর, আর আল্লাহ ক্ষমাশীল ও দয়ালু। ৫:৯৯ আয়াত বলে, রাসূলের দায়িত্ব পৌঁছে দেওয়া ছাড়া আর কিছু নয়। ৫:৯৭ আয়াতের কোনো শানে নুজুল প্রমাণিত নেই, কাজেই আয়াতটির অবস্থানকেই কথা বলতে দিতে হয়, আর সে যথেষ্ট স্পষ্ট করেই বলে। একদিকে বিধান: হাজি কী মারতে পারেন। অন্যদিকে স্মরণ করিয়ে দেওয়া: মানুষ যা প্রকাশ করে আর যা লুকায়, আল্লাহ সবই জানেন। এই দুইয়ের মাঝখানে আছে সেই ঘর, আর তা প্রতিষ্ঠার কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Qiyaman li-n-Nas",
          "bn": "কিয়ামান লিন-নাস"
        },
        "p": [
          {
            "en": "The predicate is qiyaman, from the root q-w-m, the root of qama, to stand, and of iqamah, the setting up of the prayer. A qiyam is what a thing stands by: its prop, its upkeep, the thing that keeps it upright. The lexicons give the related qiwam for the sustenance a life is held together by. Hence the phrase can be rendered as the means by which life is established. So the sentence is not saying that the House is somewhere people visit. It says the House is what their affairs stand on, the way a pillar is what a roof stands on.",
            "bn": "আয়াতের মূল কথাটা হলো কিয়ামান। শব্দটি কাফ-ওয়াও-মীম মূল থেকে, যে মূল থেকে আসে কামা, অর্থাৎ দাঁড়ানো, আর ইকামাহ, অর্থাৎ সালাত কায়েম করা। কিয়াম হলো সেই জিনিস, যার ওপর ভর করে কিছু দাঁড়িয়ে থাকে: তার খুঁটি, তার রসদ, যা তাকে সোজা রাখে। অভিধানগুলোতে কাছাকাছি শব্দ কিওয়াম মানে সেই রসদ, যা দিয়ে একটা জীবন টিকে থাকে। এ কারণে কথাটার অর্থ করা যায়: জীবনে প্রতিষ্ঠার উপকরণ। তাই বাক্যটি বলছে না যে ঘরটি মানুষের বেড়াতে যাওয়ার জায়গা। বলছে, মানুষের কাজকর্ম দাঁড়িয়ে আছে এই ঘরের ওপর, যেভাবে ছাদ দাঁড়িয়ে থাকে খুঁটির ওপর।"
          },
          {
            "en": "Three more nouns are then joined to the first. Ash-shahr al-haram is singular in the Arabic, though translations often render it as the sacred months, because the singular here names a kind rather than one particular month. Al-hady is the animal sent for sacrifice. Al-qala'id is the plural of qiladah, the garland hung round such an animal so that everyone on the road could see it had been given away and must not be touched. A House, a season, a beast, a piece of cord: not one of the four carries sanctity in its own substance.",
            "bn": "এরপর প্রথমটির সঙ্গে আরও তিনটি নাম জুড়ে যায়। আশ-শাহরুল হারাম আরবিতে একবচন। তবু অনেক অনুবাদে একে বহুবচনে ধরা হয়, কারণ এখানে একবচনটি নির্দিষ্ট কোনো মাস নয়, গোটা শ্রেণিটাকে বোঝায়। আল-হাদি মানে কুরবানির জন্য পাঠানো পশু। আল-কালাইদ হলো কিলাদা শব্দের বহুবচন, সেই মালা যা ওই পশুর গলায় ঝুলিয়ে দেওয়া হতো, যাতে পথের সবাই বুঝে নেয় পশুটি দান করে দেওয়া হয়েছে, তাতে হাত দেওয়া চলবে না। একটি ঘর, একটি মৌসুম, একটি পশু, এক টুকরো দড়ি। এই চারটির কোনোটির পবিত্রতাই তার নিজের উপাদানে নেই।"
          },
          {
            "en": "The second half of the verse is a purpose clause: dhalika li-ta'lamu, that is so that you may know. Know what? Not that the House is great, which the listener already grants, but anna Allaha ya'lamu ma fi as-samawati wa ma fi al-ard, that Allah knows what is in the heavens and what is in the earth. The verse reasons from something standing in a valley to something no eye reaches, and it closes on the name that carries the argument: Allah is Knowing of all things.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেকটা উদ্দেশ্য জানায়: যালিকা লিতা'লামু, অর্থাৎ এটা এজন্য যাতে তোমরা জানতে পার। কী জানতে? ঘরটি মহান, এ কথা নয়; শ্রোতা তো তা এমনিতেই মানে। জানতে হবে এই যে, আসমানে যা আছে আর যমীনে যা আছে আল্লাহ তা জানেন। আয়াত যুক্তি টানে উপত্যকায় দাঁড়িয়ে থাকা একটি জিনিস থেকে এমন কিছুর দিকে, যার নাগাল কোনো চোখ পায় না। আর শেষ করে সেই নামে, যার ওপর গোটা যুক্তিটা দাঁড়িয়ে আছে: আল্লাহ সব বিষয়ে সর্বজ্ঞ।"
          }
        ]
      },
      {
        "h": {
          "en": "What Holds Their Affairs Up",
          "bn": "কীসের ওপর মানুষের কাজ দাঁড়ায়"
        },
        "p": [
          {
            "en": "At-Tabari reads qiyaman as qiwam, the support by which people's affairs are kept standing, and he takes it to cover their religion and their livelihood together: the House orders their worship, and it also orders the safety and the trade of everyone who travels to it. Ibn Kathir follows the same line and presses the security of the Haram, a place where a man could meet an enemy and not be harmed. As-Sa'di puts it most plainly of all, saying that their religious interests and their worldly interests are both established by it.",
            "bn": "আত-তাবারী কিয়ামান শব্দকে পড়েন কিওয়াম অর্থে, অর্থাৎ যে অবলম্বনে মানুষের কাজকর্ম দাঁড়িয়ে থাকে। আর তিনি এর ভেতরে ধরেন দুটোই, তাদের দ্বীন আর তাদের জীবিকা। ঘরটি তাদের ইবাদতকে শৃঙ্খলা দেয়, আবার যারা সেখানে যায় তাদের নিরাপত্তা আর কেনাবেচাকেও শৃঙ্খলা দেয়। ইবনে কাসীর একই পথে হাঁটেন, আর জোর দেন হারামের নিরাপত্তার ওপর, যেখানে একজন মানুষ শত্রুর মুখোমুখি হয়েও অক্ষত থেকে যেতে পারত। আস-সা'দী কথাটা বলেন সবচেয়ে সোজাভাবে। তাদের দ্বীনি স্বার্থ আর দুনিয়াবি স্বার্থ, দুটোই এই ঘরের ওপর প্রতিষ্ঠিত।"
          },
          {
            "en": "Al-Qurtubi gathers the same reading and reports from the early authorities the saying that if people abandoned the House and stopped going to it, they would not be left standing. That is qiyam pressed to its edge: remove the support and what it held comes down. Ibn Ashur draws out the social side, how the sacred months and the marked animals made travel possible across a land with no central law, so that a merchant and a pilgrim could move in the same season. The difference among these readings is one of range, not of direction. None of them treats the word as mere praise.",
            "bn": "আল-কুরতুবী একই ব্যাখ্যা একত্র করেন, আর পূর্বসূরিদের থেকে এই কথাটি তুলে আনেন: মানুষ যদি এই ঘর ছেড়ে দিত আর সেখানে যাওয়া বন্ধ করত, তারা আর দাঁড়িয়ে থাকতে পারত না। এখানে কিয়াম শব্দটি তার শেষ সীমায় পৌঁছায়। অবলম্বন সরিয়ে নিন, যা তার ওপর দাঁড়িয়ে ছিল তা পড়ে যাবে। ইবনে আশুর সামনে আনেন সামাজিক দিকটা। যে দেশে কোনো কেন্দ্রীয় আইন ছিল না, সেখানে হারাম মাস আর চিহ্নিত পশু কীভাবে চলাচল সম্ভব করেছিল, যাতে একই মৌসুমে ব্যবসায়ী আর হাজি দুজনেই পথে নামতে পারেন। এই ব্যাখ্যাগুলোর পার্থক্য পরিধিতে, দিকে নয়। কেউই শব্দটিকে নিছক প্রশংসা হিসেবে ধরেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sacred by Appointment",
          "bn": "আল্লাহর নির্ধারণে পবিত্র"
        },
        "p": [
          {
            "en": "The tafsirs do not attach a marfu' narration to the words qiyaman li-n-nas themselves; what at-Tabari gathers there are sayings of the early authorities about what would follow if the House were left alone. On the sanctity the verse asserts there is a sound narration, and the commentators cite it. Sahih al-Bukhari and Sahih Muslim record from Ibn Abbas (RA) that on the day Makkah was conquered the Prophet ﷺ said that Allah made this city sacred on the day He created the heavens and the earth, so it is sacred by the sanctity of Allah until the Day of Resurrection.",
            "bn": "কিয়ামান লিন-নাস কথাটির সঙ্গে তাফসিরগুলো সরাসরি কোনো মারফু হাদিস জুড়ে দেয় না। আত-তাবারী সেখানে যা জড়ো করেন তা পূর্বসূরিদের বক্তব্য, ঘরটিকে ছেড়ে দিলে কী দাঁড়াত সে বিষয়ে। তবে আয়াত যে সম্মানের কথা বলছে, তার ওপর সহিহ বর্ণনা আছে, আর মুফাসসিরগণ তা উল্লেখ করেন। সহিহ বুখারি ও সহিহ মুসলিম ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করে যে, মক্কা বিজয়ের দিন নবী ﷺ বলেছিলেন, আল্লাহ এই শহরকে সম্মানিত করেছেন সেদিন, যেদিন তিনি আসমান ও যমীন সৃষ্টি করেছেন, কাজেই কিয়ামত পর্যন্ত এটি আল্লাহর দেওয়া সম্মানে সম্মানিত।"
          },
          {
            "en": "That narration says about the city what 5:97 says about the House, the months and the animals. The sanctity is not a human decision that a later generation may revise. It was set when the heavens and the earth were made. Read beside the verse it also explains why the list is so plain. Stone and time and livestock become inviolable the moment Allah declares them so, and they remain so for exactly as long as He says. Nothing in the objects is doing the work, which is why the verse ends by talking about Allah rather than about them.",
            "bn": "এই বর্ণনা শহরটি নিয়ে সেই কথাই বলে, ৫:৯৭ আয়াত যা বলে ঘর, মাস আর পশু নিয়ে। এই সম্মান মানুষের নেওয়া কোনো সিদ্ধান্ত নয় যে পরের প্রজন্ম তা বদলে দিতে পারবে। আসমান ও যমীন সৃষ্টির দিনেই তা ঠিক হয়ে আছে। আয়াতের পাশে রেখে পড়লে এটাও বোঝা যায়, তালিকাটা এত সাদামাটা কেন। পাথর, সময় আর গৃহপালিত পশু ঠিক সেই মুহূর্তে অলঙ্ঘনীয় হয়ে যায়, যখন আল্লাহ তা ঘোষণা করেন, আর ততদিনই থাকে যতদিন তিনি বলেন। জিনিসগুলোর নিজের ভেতরের কিছুই এখানে কাজ করছে না। সেজন্যই আয়াত শেষ হয় ওগুলোর কথা বলে নয়, আল্লাহর কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The House in Other Verses",
          "bn": "অন্য আয়াতে সেই ঘর"
        },
        "p": [
          {
            "en": "2:125 names what the House was made: a place of return for the people and a place of security, with the charge to Ibrahim (AS) and Isma'il (AS) to purify it for those who circle it and those who bow and prostrate. 3:96-97 calls it the first House established for mankind, blessed and a guidance for the worlds, says that whoever enters it is safe, and states the duty of Hajj upon whoever can find a way to it. Both passages spell out in detail what 5:97 compresses into a single word.",
            "bn": "২:১২৫ আয়াত জানায়, আল্লাহ ঘরটিকে কী বানিয়েছেন: মানুষের বারবার ফিরে আসার জায়গা আর নিরাপদ আশ্রয়। সেই সঙ্গে ইবরাহীম (আঃ) ও ইসমাঈল (আঃ)-কে তিনি আদেশ দেন, তাওয়াফকারী আর রুকু-সিজদাকারীদের জন্য ঘরটি পবিত্র রাখতে। ৩:৯৬ আর ৩:৯৭ আয়াত একে বলে মানুষের জন্য স্থাপিত প্রথম ঘর, বরকতময় আর বিশ্বজগতের জন্য পথনির্দেশ। সেখানে যে প্রবেশ করে সে নিরাপদ, আর যার সেখানে যাওয়ার সামর্থ্য আছে তার ওপর হজ ফরজ। ৫:৯৭ আয়াত যা একটি শব্দে গুটিয়ে রেখেছে, এই দুই জায়গায় তা খুলে বলা আছে।"
          },
          {
            "en": "14:37 is Ibrahim (AS) praying beside it, telling Allah he has settled some of his offspring in a valley with no crops near His sacred House, and asking that hearts among the people incline towards them and that they be provided with fruits. 106:3-4 answers that prayer generations later, naming the Lord of this House who fed them against hunger and made them safe against fear. 22:32 supplies the inward measure of the outward rite: whoever honours the symbols of Allah, that is from the piety of the hearts.",
            "bn": "১৪:৩৭ আয়াতে ইবরাহীম (আঃ) সেই ঘরের পাশে দাঁড়িয়ে দোয়া করছেন। তিনি আল্লাহকে বলছেন, নিজের সন্তানদের কয়েকজনকে তিনি আল্লাহর সম্মানিত ঘরের কাছে এক ফসলহীন উপত্যকায় রেখে গেলেন। তিনি চাইছেন, মানুষের মন যেন তাদের দিকে ঝুঁকে পড়ে, আর তাদের যেন ফলমূলের রিজিক দেওয়া হয়। বহু প্রজন্ম পরে ১০৬:৩ আর ১০৬:৪ আয়াতে সেই দোয়ার জবাব আসে, এই ঘরের রবের নাম নিয়ে, যিনি ক্ষুধায় তাদের খাবার দিয়েছেন আর ভয় থেকে নিরাপদ রেখেছেন। ২২:৩২ আয়াত বাইরের আমলের ভেতরের মাপকাঠি ধরিয়ে দেয়: যে আল্লাহর নিদর্শনগুলোকে সম্মান করে, তা আসে অন্তরের তাকওয়া থেকে।"
          },
          {
            "en": "9:36 then sets the sacred months in their frame: the number of months with Allah is twelve, in His register since the day He created the heavens and the earth, of which four are sacred, and the warning follows not to wrong yourselves during them. Every one of these verses does what 5:97 does. Each takes something a person can point to, a building, a valley, a stretch of the calendar, and turns it into evidence about the One who appointed it.",
            "bn": "এরপর ৯:৩৬ আয়াত হারাম মাসগুলোর পুরো হিসাবটা সামনে আনে। আসমান ও যমীন সৃষ্টির দিন থেকেই আল্লাহর কাছে তাঁর কিতাবে মাসের সংখ্যা বারো, তার মধ্যে চারটি সম্মানিত। সঙ্গে সতর্কবাণী: এই মাসগুলোতে নিজেদের ওপর জুলুম করো না। ৫:৯৭ আয়াত যা করে, এই আয়াতগুলোর প্রত্যেকটি ঠিক তা-ই করে। প্রত্যেকটি এমন কিছু হাতে নেয়, যা আঙুল দিয়ে দেখানো যায়: একটা ঘর, একটা উপত্যকা, বছরের কয়েকটা মাস। তারপর সেটাকেই বানিয়ে দেয় তাঁর প্রমাণ, যিনি তা নির্ধারণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Towards a Fixed Point",
          "bn": "একটা স্থির বিন্দুর দিকে বাঁচা"
        },
        "p": [
          {
            "en": "The most frequent effect of this verse on a Muslim's day is the one least noticed. Five times the body is turned towards that House, and each turn is a small admission that the centre of life is not where the person happens to be standing. A prayer that begins by facing something outside yourself is hard to make entirely about yourself. The practical test comes in the minutes afterwards: whether the direction taken in prayer shows up in the next conversation, the next transaction, the next thing said about somebody who is absent.",
            "bn": "এই আয়াত একজন মুসলিমের দিনে সবচেয়ে বেশি যে ছাপ ফেলে, সেটাই সবচেয়ে কম চোখে পড়ে। দিনে পাঁচবার শরীরটা ওই ঘরের দিকে ঘোরে, আর প্রতিবারের ঘোরা ছোট্ট একটা স্বীকারোক্তি: মানুষটা যেখানে দাঁড়িয়ে আছে, জীবনের কেন্দ্র সেখানে নয়। যে সালাত শুরুই হয় নিজের বাইরের কিছুর দিকে মুখ ফিরিয়ে, তাকে পুরোপুরি নিজেকে ঘিরে সাজানো কঠিন। আসল পরীক্ষা সালাতের পরের কয়েক মিনিটে। সালাতে যে দিকে মুখ ফেরানো হলো, সেই দিকটা কি পরের কথায়, পরের লেনদেনে, অনুপস্থিত কারও সম্পর্কে পরের মন্তব্যে দেখা যায়?"
          },
          {
            "en": "Then comes the part people postpone. Hajj takes money and planning, and it slides easily into the pile of things a later self will do; a reader who takes 5:97 seriously puts a figure on it and begins. The sacred months ask for something smaller and just as real. They are four months in which wronging yourself is singled out for warning, and the ordinary shape of that warning is restraint: an argument not continued, a debt paid early, a grudge dropped while the month is still open. And the garland marked property that had been given away, so nobody could mistake it for anything else.",
            "bn": "এরপর সেই অংশ, যা মানুষ ফেলে রাখে। হজে টাকা লাগে, পরিকল্পনা লাগে, তাই সহজেই তা চলে যায় ‘পরে কোনো একদিন করব’ কাজের স্তূপে। যে পাঠক ৫:৯৭ আয়াতকে গুরুত্ব দেন, তিনি টাকার একটা অঙ্ক ঠিক করে কাজ শুরু করে দেন। হারাম মাসগুলোর চাওয়া এর চেয়ে ছোট, কিন্তু কম সত্যি নয়। এই চার মাসে নিজের ওপর জুলুম করা নিয়ে আলাদা করে সতর্ক করা হয়েছে, আর সেই সতর্কতার সাধারণ চেহারা হলো সংযম। ঝগড়াটা আর না টানা, ধারটা আগেভাগে শোধ করা, মাস শেষ হওয়ার আগেই পুষে রাখা ক্ষোভটা ছেড়ে দেওয়া। আর গলার মালা দেখে সবাই বুঝত, জিনিসটা দান করে দেওয়া হয়েছে, কেউ যেন অন্য কিছু ভেবে ভুল না করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Accept From Us",
          "bn": "আমাদের পক্ষ থেকে কবুল করুন"
        },
        "p": [
          {
            "en": "The verse itself is a statement rather than a supplication, but the Quran preserves the prayer that was said while the House was going up. 2:127 has Ibrahim (AS) and Isma'il (AS) raising the foundations and saying: our Lord, accept from us; indeed You are the Hearing, the Knowing. A short request and two of the names of Allah, spoken by two men with their hands in the stonework. It can be said exactly as it stands, over any work a person hopes will outlast them.",
            "bn": "আয়াতটি নিজে দোয়া নয়, খবর। তবে ঘরটি যখন গাঁথা হচ্ছিল, তখনকার দোয়াটি কুরআন ধরে রেখেছে। ২:১২৭ আয়াতে ইবরাহীম (আঃ) ও ইসমাঈল (আঃ) ভিত তুলছেন আর বলছেন: হে আমাদের রব, আমাদের পক্ষ থেকে কবুল করুন, নিশ্চয়ই আপনি সর্বশ্রোতা, সর্বজ্ঞ। ছোট্ট একটা চাওয়া আর আল্লাহর দুটি নাম, বলছেন দুজন মানুষ, যাঁদের হাত তখন পাথরের গাঁথুনিতে। যে কাজ নিজের পরেও টিকে থাকুক বলে মানুষ আশা করে, এমন যেকোনো কাজের ওপর দোয়াটি হুবহু পড়া যায়।"
          },
          {
            "en": "Beside it stands 14:37, which asks for the two things a settlement in that valley would need: hearts that incline and provision that arrives. Both prayers are in the Quran's own words and need no hedging. If a reader wants something in the vocabulary of 5:97 itself, it would run: O Allah, You made Your Sacred House a standing for the people; let my life stand on what You have appointed, and let what I hold sacred be what You have made sacred. That is a supplication composed from the verse, not a transmitted one, and it should never be passed on as a narration.",
            "bn": "এর পাশে আছে ১৪:৩৭ আয়াত। ওই উপত্যকায় বসতি গড়তে যে দুটো জিনিস লাগে, সেখানে ঠিক সেটাই চাওয়া হয়েছে: মানুষের ঝুঁকে পড়া মন আর এসে পৌঁছানো রিজিক। দুটো দোয়াই কুরআনের নিজের ভাষায়, তাই এগুলো নিয়ে কোনো সংশয় রাখার দরকার নেই। কেউ যদি ৫:৯৭ আয়াতের নিজের শব্দে কিছু চান, তা হতে পারে এমন: হে আল্লাহ, আপনি আপনার সম্মানিত ঘরকে মানুষের টিকে থাকার অবলম্বন বানিয়েছেন; আমার জীবনকে আপনার নির্ধারিত বিষয়ের ওপর দাঁড় করিয়ে দিন, আর আমি যা সম্মান করি তা যেন তা-ই হয়, যাকে আপনি সম্মানিত করেছেন। এই দোয়া আয়াত থেকে সাজানো, বর্ণিত কোনো দোয়া নয়, তাই একে কখনো হাদিস বলে চালানো যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the House Asks of Me",
          "bn": "ঘরটি আমার কাছে যা চায়"
        },
        "p": [
          {
            "en": "Five times a day I face this House. Has any of that turning ever changed the direction of an afternoon? The verse says the sacred things are sacred because Allah appointed them, not because of anything in the stone or the season. So what have I been treating as untouchable that He never named, and what has He named that I handle carelessly? If a building is enough to teach a person that Allah knows what is in the heavens and the earth, what exactly was I waiting for instead?",
            "bn": "দিনে পাঁচবার আমি এই ঘরের দিকে মুখ করি। সেই ফেরা কি কখনো আমার একটা দুপুরের মুখ ঘুরিয়ে দিয়েছে? আয়াত বলছে, সম্মানিত জিনিসগুলো সম্মানিত কারণ আল্লাহ সেগুলোকে নির্ধারণ করেছেন, পাথরে বা মৌসুমে নিজে থেকে কিছু আছে বলে নয়। তাহলে তিনি কখনো নির্ধারণ করেননি, এমন কোন জিনিসকে আমি অলঙ্ঘনীয় বানিয়ে রেখেছি? আর তিনি যা নির্ধারণ করেছেন, তার কোনটাকে আমি হেলাফেলা করি? একটা ঘরই যদি একজন মানুষকে শেখাতে যথেষ্ট যে আসমান ও যমীনের সব খবর আল্লাহ রাখেন, তাহলে আমি আসলে আর কীসের অপেক্ষায় ছিলাম?"
          },
          {
            "en": "Hajj: is it a plan with a number attached, or a sentence I keep saying about the future? The garland marked an animal as no longer the owner's, and everyone on the road could see the mark. Which part of my wealth carries a mark like that, visible at least to me? And the verse closes on Allah being Knowing of all things. Whom do I behave differently in front of, and what does the answer tell me about how real those last words actually are to me?",
            "bn": "হজ কি আমার কাছে অঙ্ক বসানো একটা পরিকল্পনা, নাকি ভবিষ্যৎ নিয়ে বারবার বলা একটা কথা মাত্র? গলার মালা বুঝিয়ে দিত, পশুটি আর মালিকের নয়, আর পথের সবাই সেই চিহ্ন দেখতে পেত। আমার সম্পদের কোন অংশে তেমন চিহ্ন বসানো আছে, অন্তত আমার নিজের চোখে? আর আয়াত শেষ হয় এই কথায় যে আল্লাহ সব বিষয়ে জানেন। কার সামনে আমি অন্যরকম আচরণ করি? আর সেই উত্তর থেকে কী বোঝা যায়, আয়াতের শেষ কথাগুলো আমার কাছে আসলে কতটা সত্যি?"
          }
        ]
      }
    ]
  },
  "5:101": {
    "sections": [
      {
        "h": {
          "en": "Restraint After the Conveying",
          "bn": "পৌঁছে দেওয়ার পর সংযম"
        },
        "p": [
          {
            "en": "Two verses earlier, 5:99 settles what the Messenger owes: nothing but to convey, while Allah knows what people show and hide. Then 5:101 turns to the believers and asks restraint of them. Ya ayyuha alladhina amanu, la tas'alu 'an ashya': O you who believe, do not ask about things which, if shown to you, would distress you. Ibn Kathir calls the verse a ta'dib, a lesson in manners from Allah to His believing servants, forbidding questions that bring them no benefit.",
            "bn": "দুই আয়াত আগে ৫:৯৯ ঠিক করে দেয় রাসূলের দায়িত্ব কতটুকু: শুধু পৌঁছে দেওয়া। মানুষ কী প্রকাশ করে আর কী লুকায়, আল্লাহ তা জানেন। তারপর ৫:১০১ ফিরছে মুমিনদের দিকে, আর তাদের কাছে চাইছে সংযম। ইয়া আইয়ুহাল্লাযীনা আমানূ, লা তাসআলূ আন আশইয়া: হে মুমিনগণ, এমন বিষয়ে প্রশ্ন করো না, যা তোমাদের সামনে প্রকাশ করা হলে তোমাদের কষ্ট দেবে। ইবন কাসীর আয়াতটিকে বলেন তা'দীব, অর্থাৎ মুমিন বান্দাদের প্রতি আল্লাহর আদব শেখানো। যে প্রশ্নে তাদের কোনো লাভ নেই, তা থেকে তিনি তাদের নিষেধ করছেন।"
          },
          {
            "en": "The verse ends gently, with two names, Ghafur and Halim, Forgiving and Forbearing. The next verse gives the warning behind the manners: in 5:102 a people before you asked such things and then came to disbelieve in them. Then 5:103 names the bahirah, the sa'ibah, the wasilah and the ham, and declares that Allah never appointed any of them. Some early authorities tied 5:101 to questions about exactly those names, as the fifth section shows.",
            "bn": "আয়াত শেষ হয় কোমল সুরে, দুটি নামে: গাফূর ও হালীম, ক্ষমাশীল ও সহনশীল। পরের আয়াতে আদবের পেছনের সতর্কবাণী। ৫:১০২ বলে, তোমাদের আগে এক জাতি এমন প্রশ্ন করেছিল, তারপর সেগুলোর কারণেই কাফির হয়ে গিয়েছিল। এরপর ৫:১০৩ আয়াতে বাহীরা, সাইবা, ওয়াসীলা ও হামের নাম, আর ঘোষণা যে আল্লাহ এগুলোর কোনোটিই নির্ধারণ করেননি। পূর্বসূরিদের কেউ কেউ ৫:১০১ আয়াতকে ঠিক এই নামগুলো নিয়ে করা প্রশ্নের সঙ্গে জুড়েছেন। পঞ্চম অংশে সে কথা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown, and Then Grieving",
          "bn": "প্রকাশ, তারপর কষ্ট"
        },
        "p": [
          {
            "en": "Two verbs carry the warning. Tubda, from the root b-d-w, is to be made to appear; tasu'kum, from s-w-', is to grieve or trouble. At-Tabari glosses the pair: if We disclosed to you the reality of what you ask about, its disclosure would grieve you. Notice that tubda lakum comes twice. The first time it is a warning, shown and then grieving; the second time, later in the verse, it is a promise.",
            "bn": "সতর্কবাণী বহন করছে দুটি ক্রিয়া। তুবদা এসেছে ব-দ-ও ধাতু থেকে, মানে প্রকাশ করে দেওয়া হওয়া। তাসু'কুম এসেছে স-ও-আ ধাতু থেকে, মানে কষ্ট দেওয়া, মন খারাপ করে দেওয়া। তাবারী জোড়াটির ব্যাখ্যা দেন এভাবে: তোমরা যা জিজ্ঞেস করছ, তার আসল রূপ যদি আমি তোমাদের সামনে খুলে দিই, তবে সেই প্রকাশই তোমাদের কষ্ট দেবে। খেয়াল করুন, তুবদা লাকুম কথাটা দুবার এসেছে। প্রথমবার সতর্কবাণী: প্রকাশ পাবে, তারপর কষ্ট দেবে। আয়াতের পরের অংশে দ্বিতীয়বার এসেছে প্রতিশ্রুতি হয়ে।"
          },
          {
            "en": "Why would an answer grieve? At-Tabari names three ways. It might impose a deed with hardship and cost; it might forbid something in which they had room; or it might permit what they believed forbidden, moving them from what they had held true. Al-Baghawi reads the grief as the weight of a command: the man who asked about Hajj could not be sure it would not be made due every year, nor the man who asked about his lineage that he would not be traced to another man and shamed.",
            "bn": "উত্তর কেন কষ্ট দেবে? তাবারী তিনটি পথ দেখান। উত্তর হয়তো এমন কোনো আমল চাপিয়ে দেবে, যাতে কষ্ট আর খরচ আছে। হয়তো এমন কিছু হারাম করে দেবে, যাতে তাদের ছাড় ছিল। কিংবা এমন কিছু হালাল করে দেবে, যা তারা হারাম মনে করত, আর তখন যা সত্য বলে মানত তা থেকে সরে আসতে হবে। বাগাভী কষ্টটাকে দেখেন আদেশের ভার হিসেবে। হজ নিয়ে যে প্রশ্ন করেছিল, সে নিশ্চিত ছিল না যে প্রতি বছর তা ফরজ হয়ে যাবে না। আর যে নিজের বংশ নিয়ে প্রশ্ন করেছিল, সে নিশ্চিত ছিল না যে উত্তরে অন্য কারও সঙ্গে তার বংশ জুড়ে গিয়ে সে লজ্জায় পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Quran Was Descending",
          "bn": "যখন কুরআন নাযিল হচ্ছিল"
        },
        "p": [
          {
            "en": "Wa in tas'alu 'anha hina yunazzalu al-Qur'an tubda lakum: and if you ask about them while the Quran is being sent down, they will be shown to you. Ibn Kathir's first reading takes it plainly: ask about these very things while revelation is coming, and they will be made clear. At-Tabari reads it as permission with a condition: ask after the Quran has come down on a matter, and its explanation will be made easy for you. He relays Ibn 'Abbas: wait, and once the Quran comes down, you will find the answer to whatever you ask.",
            "bn": "ওয়া ইন তাসআলূ আনহা হীনা ইউনাযযালুল কুরআনু তুবদা লাকুম: আর কুরআন নাযিল হওয়ার সময় যদি সেসব বিষয়ে প্রশ্ন কর, তবে তা তোমাদের কাছে প্রকাশ করা হবে। ইবন কাসীরের প্রথম ব্যাখ্যা সরল: ওহি আসার সময়ে ঠিক এই বিষয়গুলো জিজ্ঞেস করলে তা স্পষ্ট করে দেওয়া হবে। তাবারী একে পড়েন শর্তসহ অনুমতি হিসেবে। কোনো বিষয়ে কুরআন নাযিল হওয়ার পর জিজ্ঞেস করলে তার ব্যাখ্যা তোমাদের জন্য সহজ করে দেওয়া হবে। তিনি ইবন আব্বাসের কথা আনেন: অপেক্ষা করো। কুরআন নাযিল হলে যা-ই জিজ্ঞেস করবে, তার ব্যাখ্যা পেয়ে যাবে।"
          },
          {
            "en": "Al-Qurtubi admits the clause is obscure, since the verse forbids asking and then seems to allow it. He reports al-Jurjani: the pronoun points to other things of the same kind, so the sense is, ask about rulings when the Quran comes down, or when you need its explanation. His example: the Quran gave the waiting period of the divorced, the widowed and the pregnant; asked about a woman who neither menstruates nor is pregnant, it answered in 65:4. What need touched, he concludes, was never forbidden.",
            "bn": "কুরতুবী স্বীকার করেন, অংশটি অস্পষ্ট। আয়াত প্রথমে প্রশ্ন করতে নিষেধ করছে, তারপর যেন অনুমতি দিচ্ছে। তিনি জুরজানীর মত উল্লেখ করেন: সর্বনামটি একই ধরনের অন্য বিষয়ের দিকে ইঙ্গিত করছে। তাহলে অর্থ দাঁড়ায়, কুরআন নাযিলের সময় বিধান নিয়ে জিজ্ঞেস করো, কিংবা যখন ব্যাখ্যার প্রয়োজন পড়ে। তাঁর উদাহরণ: কুরআন তালাকপ্রাপ্তা, বিধবা ও গর্ভবতীর ইদ্দত বলে দিয়েছিল। যে নারীর হায়েয হয় না আর যে গর্ভবতীও নয়, তার কথা জিজ্ঞেস করা হলে উত্তর এল ৬৫:৪ আয়াতে। কুরতুবীর সিদ্ধান্ত: যে প্রশ্নের সত্যিকারের প্রয়োজন ছিল, তা কখনো নিষিদ্ধ ছিল না।"
          },
          {
            "en": "What of this clause now that revelation has ended? Ma'arif al-Qur'an reads the time limit as a quiet sign that prophethood and revelation would close with the Quran's completion. After that, no question can make a thing obligatory or expose a secret through revelation, yet coining needless questions stays forbidden, since it wastes your time and other people's. Al-Qurtubi quotes Ibn 'Abd al-Barr to the same effect: asking today carries no fear that a prohibition or a permission will come down because of it.",
            "bn": "ওহি তো এখন বন্ধ। তাহলে এই অংশের অর্থ এখন কী? মাআরিফুল কুরআন বলে, সময়ের এই সীমা নিজেই এক নীরব ইঙ্গিত: কুরআন পূর্ণ হলে নবুওয়াত ও ওহির ধারা শেষ হবে। তারপর কোনো প্রশ্নের কারণে আর কিছু ফরজ হবে না, ওহির মাধ্যমে কারও গোপন কথাও ফাঁস হবে না। তবু অপ্রয়োজনীয় প্রশ্ন বানানো নিষিদ্ধই থাকে, কারণ এতে নিজের আর অন্যের সময় নষ্ট হয়। কুরতুবী ইবন আবদিল বার-এর একই রকম বক্তব্য উদ্ধৃত করেন: আজ প্রশ্ন করলে এ ভয় নেই যে তার কারণে কোনো কিছু হারাম বা হালাল হয়ে নাযিল হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Father Named, a Pilgrimage Spared",
          "bn": "পিতার নাম, হজের ভার থেকে রেহাই"
        },
        "p": [
          {
            "en": "Al-Bukhari records from Anas (4621): The Prophet ﷺ delivered a sermon the like of which I had never heard before. He said, \"If you but knew what I know then you would have laughed little and wept much.\" On hearing that, the companions of the Prophet ﷺ covered their faces and the sound of their weeping was heard. A man said, \"Who is my father?\" The Prophet ﷺ said, \"So-and-so.\" So this verse was revealed: \"Ask not about things which, if made plain to you, may cause you trouble.\"",
            "bn": "বুখারী আনাস (রাঃ) থেকে বর্ণনা করেন (৪৬২১): নবী ﷺ এমন একটি খুতবা দিলেন, যেমনটা আমি আগে কখনো শুনিনি। তিনি বললেন, \"আমি যা জানি তা যদি তোমরা জানতে, তবে অল্প হাসতে আর বেশি কাঁদতে।\" এ কথা শুনে নবী ﷺ-এর সাহাবিরা মুখ ঢেকে ফেললেন, তাঁদের কান্নার আওয়াজ শোনা যাচ্ছিল। এক ব্যক্তি বলল, \"আমার পিতা কে?\" নবী ﷺ বললেন, \"অমুক।\" তখন এই আয়াত নাযিল হলো: \"এমন বিষয়ে প্রশ্ন করো না, যা তোমাদের কাছে প্রকাশ করা হলে তোমাদের কষ্ট দেবে।\""
          },
          {
            "en": "Al-Bukhari (93) and Muslim (2359) name him: 'Abdullah ibn Hudhafah (RA), told, \"Your father is Hudhafah.\" Muslim's wording from Qatadah shows the wound behind the question: in quarrels, men called him the son of someone other than his father. In Muslim's report through Ibn Shihab, his mother rebuked him for risking her disgrace; he answered that he would have accepted whatever man the Prophet ﷺ named. Al-Qurtubi, from Ibn 'Abd al-Barr, says he accepted Islam early, emigrated to Abyssinia, was at Badr, and carried the Prophet's ﷺ letter to Kisra.",
            "bn": "বুখারী (৯৩) ও মুসলিম (২৩৫৯) তাঁর নাম বলেছেন: আবদুল্লাহ ইবন হুযাফা (রাঃ)। তাঁকে বলা হয়েছিল, \"তোমার পিতা হুযাফা।\" কাতাদা সূত্রে মুসলিমের বর্ণনা প্রশ্নের পেছনের ক্ষতটা দেখায়: ঝগড়ার সময় লোকে তাঁকে অন্য লোকের ছেলে বলে ডাকত। ইবন শিহাব সূত্রে মুসলিমের বর্ণনায় তাঁর মা তাঁকে ভর্ৎসনা করেন, কারণ এতে মায়ের অসম্মানের ঝুঁকি ছিল। তিনি জবাব দেন, নবী ﷺ যে মানুষের নামই বলতেন, তিনি তাঁকেই পিতা মেনে নিতেন। কুরতুবী ইবন আবদিল বার-এর বরাতে জানান, তিনি শুরুর দিকে ইসলাম গ্রহণ করেন, হাবশায় হিজরত করেন, বদরে ছিলেন, আর নবী ﷺ-এর চিঠি নিয়ে কিসরার দরবারে গিয়েছিলেন।"
          },
          {
            "en": "Muslim (1337) has Abu Hurairah's account: the Prophet ﷺ said Allah had made Hajj obligatory; a man asked, every year? He kept silent until it was asked three times, then said: \"If I were to say yes, it would become obligatory and you would not be able to do it,\" and \"Leave me with what I have left to you.\" Muslim's wording does not mention the verse. At-Tirmidhi (3055) links it through 'Ali and grades it hasan gharib; Ibn Kathir and al-Qurtubi relay al-Bukhari's remark that Abu al-Bakhtari never met 'Ali.",
            "bn": "মুসলিম (১৩৩৭) আবু হুরায়রা (রাঃ)-র বর্ণনা এনেছেন: নবী ﷺ বললেন, আল্লাহ তোমাদের উপর হজ ফরজ করেছেন। এক ব্যক্তি জিজ্ঞেস করল, প্রতি বছর? তিনি চুপ রইলেন, প্রশ্নটা তিনবার করা হলো। তারপর বললেন, \"আমি যদি হ্যাঁ বলতাম, তবে তা ফরজ হয়ে যেত, আর তোমরা তা পারতে না।\" তিনি আরও বললেন, \"আমি তোমাদের যে অবস্থায় ছেড়ে রেখেছি, তোমরাও আমাকে সে অবস্থায় ছেড়ে দাও।\" মুসলিমের ভাষ্যে আয়াতের উল্লেখ নেই। তিরমিযী (৩০৫৫) আলী (রাঃ)-র সূত্রে একে আয়াতের সঙ্গে জোড়েন, আর মান দেন হাসান গরীব। ইবন কাসীর ও কুরতুবী বুখারীর মন্তব্য তুলে ধরেন: বর্ণনাকারী আবুল বাখতারী আলী (রাঃ)-র সাক্ষাৎ পাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Questions, One Verse",
          "bn": "অনেক প্রশ্ন, একটি আয়াত"
        },
        "p": [
          {
            "en": "Other reports point elsewhere. Al-Bukhari (4622) has Ibn 'Abbas say that some people asked mockingly: a man would ask who is my father, and a man whose camel had strayed, where is my camel. Mujahid, from Ibn 'Abbas, and Sa'id ibn Jubayr tie the verse to questions about the bahirah and the sa'ibah, named next in 5:103. At-Tabari judges it soundest that the verse came down over many such questions, Ibn Hudhafah's and the Hajj question among them, and perhaps the bahirah questions too.",
            "bn": "অন্য বর্ণনাগুলো অন্য দিকে ইঙ্গিত করে। বুখারী (৪৬২২) ইবন আব্বাস (রাঃ)-র কথা এনেছেন: কিছু লোক ঠাট্টা করে প্রশ্ন করত। কেউ বলত, আমার পিতা কে? যার উট হারিয়েছে সে বলত, আমার উট কোথায়? মুজাহিদ ইবন আব্বাস থেকে, আর সাঈদ ইবন জুবাইর, আয়াতটিকে জোড়েন বাহীরা ও সাইবা নিয়ে করা প্রশ্নের সঙ্গে, ৫:১০৩ আয়াতে যাদের নাম ঠিক পরেই আসে। তাবারীর বিচারে সবচেয়ে সঠিক মত হলো, এমন অনেক প্রশ্নের প্রেক্ষিতে আয়াতটি নাযিল হয়েছিল, যার মধ্যে আছে ইবন হুযাফার প্রশ্ন আর হজের প্রশ্ন। বাহীরা নিয়ে প্রশ্নও হয়তো তার মধ্যে ছিল।"
          },
          {
            "en": "So at-Tabari concludes that the verse forbade all such questions, each narrator reporting part of what it came down for, and al-Qurtubi likewise allows that it answered them all together. Nothing in these texts places 'Abdullah ibn Hudhafah among the mockers of Ibn 'Abbas's report. In the Anas reports he answered an open invitation to ask, and his reply to his mother shows how seriously he took the answer.",
            "bn": "তাই তাবারীর সিদ্ধান্ত, আয়াতটি এ ধরনের সব প্রশ্নই নিষেধ করেছে। প্রত্যেক বর্ণনাকারী জানিয়েছেন নাযিলের কারণের একেকটা অংশ। কুরতুবীও মেনে নেন যে আয়াতটি এক সঙ্গে সবগুলো প্রশ্নের জবাব হয়ে নাযিল হয়ে থাকতে পারে। ইবন আব্বাসের বর্ণনায় যারা ঠাট্টা করত, এসব পাঠের কোথাও আবদুল্লাহ ইবন হুযাফা (রাঃ)-কে তাদের দলে রাখা হয়নি। আনাস (রাঃ)-র বর্ণনায় তিনি প্রশ্ন করেছিলেন খোলা আহ্বানে সাড়া দিয়ে। আর মায়ের কথার জবাবে তিনি যা বলেছিলেন, তাতে বোঝা যায় উত্তরটাকে তিনি কতটা গুরুত্বের সঙ্গে নিয়েছিলেন।"
          },
          {
            "en": "Then 'afa Allahu 'anha: Allah has pardoned it. At-Tabari and Ibn Kathir's first reading take it as pardon for the questions already asked. Ibn Kathir's second reading, al-Muyassar and as-Sa'di take 'afw as leaving: what Allah did not mention He left as a pardon, so be silent about it as He was silent, and as-Sa'di concludes that whatever He kept silent about is permitted. At-Tabari and al-Qurtubi quote 'Ubayd ibn 'Umayr: what Allah neither permitted nor forbade is a pardon from Him.",
            "bn": "তারপর আফাল্লাহু আনহা: আল্লাহ তা ক্ষমা করেছেন। তাবারী আর ইবন কাসীরের প্রথম ব্যাখ্যায় এটা আগে করা প্রশ্নগুলোর ক্ষমা। ইবন কাসীরের দ্বিতীয় ব্যাখ্যা, মুয়াসসার আর সা'দী আফওকে পড়েন ছেড়ে দেওয়া অর্থে: আল্লাহ যা উল্লেখ করেননি, তা ক্ষমা হিসেবে ছেড়ে রেখেছেন। তিনি যেমন চুপ থেকেছেন, তোমরাও চুপ থাকো। সা'দীর সিদ্ধান্ত: আল্লাহ যে বিষয়ে চুপ থেকেছেন, তা মুবাহ। তাবারী ও কুরতুবী উবাইদ ইবন উমাইরের কথা আনেন: আল্লাহ যা হালালও করেননি, হারামও করেননি, তা তাঁর পক্ষ থেকে ক্ষমা।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking to Learn, Asking to Trip",
          "bn": "শেখার প্রশ্ন, ফাঁদের প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse is no ban on seeking knowledge, and the commentators draw the line themselves. As-Sa'di names the forbidden kinds: asking about a father, or about a place in Paradise or the Fire, about what has not happened, questions that bring strictures on the community, and what does not concern you. Every other question, he says, is commanded, citing 16:43. Al-Qurtubi quotes Ibn 'Abd al-Barr: whoever asks to understand and to rid himself of ignorance may ask, for the cure of not knowing is to ask; whoever asks only to trip others up may not.",
            "bn": "আয়াতটি জ্ঞান অন্বেষণ নিষেধ করছে না। সীমারেখাটা তাফসীরকারেরা নিজেরাই টেনে দিয়েছেন। সা'দী নিষিদ্ধ প্রশ্নের ধরনগুলো বলেন: পিতা নিয়ে প্রশ্ন, জান্নাতে না জাহান্নামে ঠাঁই হবে তা নিয়ে প্রশ্ন, যা ঘটেনি তা নিয়ে প্রশ্ন, এমন প্রশ্ন যার ফলে উম্মতের উপর কড়াকড়ি চাপে, আর যা আপনার কোনো কাজে আসে না তা নিয়ে প্রশ্ন। এর বাইরে সব প্রশ্ন করার আদেশই আছে, বলেন তিনি, আর দলিল দেন ১৬:৪৩ আয়াত। কুরতুবী ইবন আবদিল বার-এর কথা উদ্ধৃত করেন: যে বোঝার জন্য, নিজের অজ্ঞতা দূর করার জন্য জিজ্ঞেস করে, তার প্রশ্নে দোষ নেই। না জানার রোগের ওষুধই হলো জিজ্ঞেস করা। আর যে শুধু অন্যকে বেকায়দায় ফেলতে প্রশ্ন করে, তার প্রশ্ন বৈধ নয়।"
          },
          {
            "en": "On questions about what has not yet happened, the sources differ. Al-Qurtubi reports Ibn al-'Arabi rejecting the view that the verse bars asking about cases before they occur: it forbids only questions whose answer brings distress, and answering such cases brings none. Al-Qurtubi notes that some of the early generation did dislike such questions; by al-Zuhri's report, Zayd ibn Thabit would ask, has this happened? and if not, say leave it until it does. Ma'arif al-Qur'an defends the jurists' large body of answers to supposed cases as not wasteful, since later generations proved to need them.",
            "bn": "যা এখনো ঘটেনি তা নিয়ে প্রশ্নের ব্যাপারে উৎসগুলো ভিন্ন কথা বলে। কুরতুবী জানান, ইবনুল আরাবী সেই মত প্রত্যাখ্যান করেন, যা বলে ঘটনা ঘটার আগে তা নিয়ে প্রশ্ন করা এ আয়াতে নিষিদ্ধ। তাঁর মতে আয়াত শুধু সেই প্রশ্ন নিষেধ করে, যার উত্তরে কষ্ট আসে। আর এমন মাসআলার উত্তরে কোনো কষ্ট নেই। কুরতুবী আবার মনে করিয়ে দেন, পূর্বসূরিদের কেউ কেউ এমন প্রশ্ন সত্যিই অপছন্দ করতেন। যুহরীর বর্ণনায়, যায়দ ইবন সাবিত (রাঃ) জিজ্ঞেস করতেন, এমনটা কি ঘটেছে? না ঘটে থাকলে বলতেন, ঘটা পর্যন্ত রেখে দাও। অন্যদিকে মাআরিফুল কুরআন ফকীহদের কল্পিত মাসআলার বিশাল ভাণ্ডারকে অপচয় মনে করে না, কারণ পরের প্রজন্মের তা কাজে লেগেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions the Quran Answered",
          "bn": "যে প্রশ্নের উত্তর কুরআন দিয়েছে"
        },
        "p": [
          {
            "en": "The Quran is full of questions it welcomed. Al-Qurtubi cites a report through ad-Darimi from Ibn 'Abbas: the Companions asked the Prophet ﷺ only thirteen questions until he died, all of them in the Quran, among them 2:217, they ask you about the sacred month, and 2:222, they ask you about menstruation; they asked only about what benefited them. And 16:43, ask the people of remembrance if you do not know, is the verse as-Sa'di sets against any reading that would silence a learner.",
            "bn": "কুরআনে এমন অনেক প্রশ্ন আছে, যাকে সে স্বাগত জানিয়েছে। কুরতুবী দারিমীর সূত্রে ইবন আব্বাস (রাঃ)-র একটি বর্ণনা আনেন: সাহাবিরা নবী ﷺ-এর ইন্তেকাল পর্যন্ত মাত্র তেরোটি প্রশ্ন করেছিলেন, তার সবই কুরআনে আছে। যেমন ২:২১৭, তারা আপনাকে পবিত্র মাস সম্পর্কে জিজ্ঞেস করে। আর ২:২২২, তারা আপনাকে হায়েয সম্পর্কে জিজ্ঞেস করে। যা তাদের উপকারে আসত, শুধু তা-ই তারা জিজ্ঞেস করতেন। আর ১৬:৪৩, না জানলে জ্ঞানীদের জিজ্ঞেস করো, এই আয়াতটিই সা'দী দাঁড় করান এমন যেকোনো ব্যাখ্যার বিপরীতে, যা শিক্ষার্থীর মুখ বন্ধ করে দিতে চায়।"
          },
          {
            "en": "Two more belong beside it. 3:97 is the Hajj verse that, in the reports, prompted the question every year, and its own words already set the measure: for whoever is able to find a way. And 49:12, do not spy and do not backbite, is the verse al-Qurtubi brings for a reading of persistent questioning as prying into people's affairs until their faults are uncovered.",
            "bn": "আরও দুটি আয়াত এর পাশে রাখার মতো। ৩:৯৭ হজের আয়াত। বর্ণনা অনুযায়ী এ আয়াতের পরেই প্রশ্ন উঠেছিল, প্রতি বছর? অথচ আয়াতের নিজের ভাষাতেই মাপ ঠিক করা আছে: যার সেখানে যাওয়ার সামর্থ্য আছে। আর ৪৯:১২, গোপন দোষ খুঁজো না, একে অন্যের গীবত করো না। অতিরিক্ত প্রশ্নের এক ব্যাখ্যায় কুরতুবী এই আয়াত আনেন: মানুষের ব্যাপারে খোঁজ নিতে নিতে তাদের দোষ উন্মুক্ত করে ফেলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Living With an Unasked Question",
          "bn": "না-করা প্রশ্ন নিয়ে বাঁচা"
        },
        "p": [
          {
            "en": "In matters of practice, the verse becomes a habit of taking a ruling as it was given. Al-Bukhari (7289) records from Sa'd ibn Abi Waqqas that the Prophet ﷺ said: \"The most sinful person among the Muslims is the one who asked about something which had not been prohibited, but was prohibited because of his asking.\" Ibn Kathir cites it under this verse. No question changes a ruling now, but a questioner can still weigh the religion down by pressing for a strictness Allah left open.",
            "bn": "আমলের ক্ষেত্রে আয়াতটি এক অভ্যাস হয়ে দাঁড়ায়: বিধান যেভাবে দেওয়া হয়েছে, সেভাবেই গ্রহণ করা। বুখারী (৭২৮৯) সা'দ ইবন আবী ওয়াক্কাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"মুসলিমদের মধ্যে সবচেয়ে বড় অপরাধী সেই ব্যক্তি, যে এমন বিষয়ে প্রশ্ন করল যা হারাম ছিল না, অথচ তার প্রশ্নের কারণে তা হারাম করে দেওয়া হলো।\" ইবন কাসীর এ আয়াতের আলোচনায় হাদীসটি এনেছেন। এখন কোনো প্রশ্নে বিধান বদলায় না। কিন্তু একজন প্রশ্নকারী আজও দীনকে ভারী করে ফেলতে পারে, এমন কড়াকড়ির পেছনে লেগে থেকে, যা আল্লাহ খোলা রেখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an gives examples of the idle kind: the name of the mother of Musa (AS), the exact length and breadth of the Ark of Nuh (AS), questions that change nothing in how a person lives. With people, the verse is a brake on curiosity: not pressing a relative about an old family matter, not digging into a convert's past, not searching for what others have covered. Before asking, it is fair to ask what the answer would change.",
            "bn": "অনর্থক প্রশ্নের উদাহরণ দেয় মাআরিফুল কুরআন: মূসা (আঃ)-এর মায়ের নাম কী, নূহ (আঃ)-এর নৌকা ঠিক কত লম্বা আর কত চওড়া। এসব প্রশ্নে জীবনযাপনের কিছুই বদলায় না। মানুষের বেলায় আয়াতটি কৌতূহলের লাগাম। আত্মীয়কে পুরোনো পারিবারিক ব্যাপারে চাপ না দেওয়া, নওমুসলিমের অতীত খুঁড়ে না দেখা, অন্যরা যা ঢেকে রেখেছে তা না খোঁজা। প্রশ্ন করার আগে নিজেকে জিজ্ঞেস করা যায়: উত্তরটা আসলে কী বদলাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Pleased With Allah as Lord",
          "bn": "রব হিসেবে আল্লাহতেই সন্তুষ্ট"
        },
        "p": [
          {
            "en": "The words that settled that tense hour were 'Umar's (RA), in Muslim's wording from Qatadah (2359): \"We are well pleased with Allah as our Lord, with Islam as our code of life and with Muhammad as our Messenger, seeking refuge with Allah from the evil of turmoil.\" They are a Companion's words, not a supplication the Prophet ﷺ taught. A short supplication in the verse's own names: O Allah, You are Ghafur and Halim; forgive the questions I asked for no good, and teach me what I need to ask.",
            "bn": "সেই উত্তেজনার মুহূর্তটাকে শান্ত করেছিল উমর (রাঃ)-এর কথা। কাতাদা সূত্রে মুসলিমের (২৩৫৯) ভাষ্যে: \"আমরা রব হিসেবে আল্লাহতে, দীন হিসেবে ইসলামে আর রাসূল হিসেবে মুহাম্মাদে সন্তুষ্ট, ফিতনার অনিষ্ট থেকে আল্লাহর আশ্রয় চাই।\" এটি একজন সাহাবির কথা, নবী ﷺ-এর শেখানো কোনো দোয়া নয়। আয়াতের নিজের নাম দিয়ে একটি ছোট দোয়া: হে আল্লাহ, আপনি গাফূর, আপনি হালীম। যে প্রশ্ন অকারণে করেছি তা ক্ষমা করুন, আর যা জিজ্ঞেস করা আমার দরকার তা শিখিয়ে দিন।"
          },
          {
            "en": "Some questions to carry. Which of my questions this month were asked to understand, and which to corner someone? Where have I asked for a stricter answer than I was given, and made my practice heavier than Allah made it? What do I actually need to know in order to pray, pay and deal rightly, and have I asked someone who knows? And is there a silence in the religion I have treated as a gap, when it was a mercy?",
            "bn": "সঙ্গে রাখার মতো কয়েকটি প্রশ্ন। এ মাসে আমার কোন প্রশ্নগুলো ছিল বোঝার জন্য, আর কোনগুলো কাউকে কোণঠাসা করার জন্য? দেওয়া উত্তরের চেয়ে কড়া উত্তর আমি কোথায় খুঁজেছি, আর আমলকে আল্লাহর রাখা ভারের চেয়ে ভারী করেছি? নামাজ, যাকাত আর লেনদেন ঠিকভাবে করতে আমার আসলে কী জানা দরকার, আর তা কি এমন কাউকে জিজ্ঞেস করেছি যিনি জানেন? দীনের কোনো নীরবতাকে কি আমি ফাঁকা জায়গা ভেবেছি, অথচ তা ছিল রহমত?"
          }
        ]
      }
    ]
  },
  "5:104": {
    "sections": [
      {
        "h": {
          "en": "The Defence After the Denial",
          "bn": "অস্বীকারের পরে অজুহাত"
        },
        "p": [
          {
            "en": "The preceding verse, 5:103, denies that Allah ever appointed the bahirah, the sa'ibah, the wasilah or the ham, animals that people set apart for their idols, and says that those who disbelieve invent a lie against Allah and most of them do not reason. This verse records the defence they gave when challenged. At-Tabari reads it as a direct continuation: the people meant are the very ones who set those camels loose, who did not grasp that by ascribing the prohibition to Allah they were lying about Him.",
            "bn": "আগের আয়াত, ৫:১০৩, স্পষ্ট বলে দিয়েছে যে বাহীরাহ, সাইবাহ, ওয়াসীলাহ বা হাম আল্লাহ কখনো নির্ধারণ করেননি। এগুলো ছিল প্রতিমার নামে আলাদা করে রাখা পশু। আয়াতটি আরও বলেছে, কাফিররা আল্লাহর নামে মিথ্যা রটায়, আর তাদের বেশির ভাগই বুদ্ধি খাটায় না। এবারের আয়াতে আছে, চ্যালেঞ্জের মুখে তারা কী অজুহাত দিয়েছিল। তাবারী একে আগের কথারই সরাসরি ধারাবাহিকতা হিসেবে পড়েন। এখানে যাদের কথা, তারা ঠিক সেই লোকেরা, যারা ওই উটগুলো ছেড়ে দিত। তারা বুঝত না, নিষেধাজ্ঞাটা আল্লাহর নামে চালিয়ে দিয়ে তারা আসলে তাঁর সম্পর্কে মিথ্যা বলছে।"
          },
          {
            "en": "The call they received was specific. At-Tabari gives it as: come to Allah's revelation, the verses of His Book, and to His Messenger, so that the falsehood of what you ascribe to Allah becomes clear to you. Al-Baghawi names the subject as the permitting of crops and livestock and the explaining of laws and rulings; the Muyassar says, so that the lawful and the unlawful become clear to you. A few verses earlier, 5:99 has said the Messenger's duty is only to convey. Here the conveying reaches people, and they refuse it.",
            "bn": "তাদের যে দাওয়াত দেওয়া হয়েছিল, তা ছিল নির্দিষ্ট। তাবারীর ভাষায় দাওয়াতটা এমন: আল্লাহর নাযিল করা বাণী, তাঁর কিতাবের আয়াতগুলো আর তাঁর রসূলের দিকে এসো, তাহলে আল্লাহর নামে তোমরা যা চালাচ্ছ তার মিথ্যা তোমাদের সামনে খুলে যাবে। বাগাভী বিষয়টা চিহ্নিত করেন এভাবে: ফসল ও গবাদিপশু হালাল হওয়ার প্রশ্ন, আর শরীয়তের বিধিবিধানের ব্যাখ্যা। মুয়াসসার বলে, যাতে হালাল আর হারাম তোমাদের কাছে পরিষ্কার হয়ে যায়। কয়েক আয়াত আগেই ৫:৯৯ বলেছে, রসূলের দায়িত্ব কেবল পৌঁছে দেওয়া। এখানে সেই বাণী মানুষের কাছে পৌঁছেছে, আর তারা তা ফিরিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Come, Enough, and Found",
          "bn": "এসো, যথেষ্ট, পেয়েছি"
        },
        "p": [
          {
            "en": "Ta'alaw: come. The call is to two things, each with its own ila: to what Allah sent down, and to the Messenger. The same words open 4:61, where the hypocrites turn away. The reply begins with hasbuna, sufficient for us; Ibn Kathir and the Muyassar both gloss it as yakfina, it is enough for us. At-Tabari fills in what the word carried in their mouths: we are their followers and they are our imams and leaders; we have contented ourselves with what we took from them, and are pleased with what they held of forbidding and permitting.",
            "bn": "তাআলাও: এসো। দাওয়াত দুটি জিনিসের দিকে, আর প্রত্যেকটির আগে আলাদা করে 'ইলা' এসেছে: আল্লাহ যা নাযিল করেছেন তার দিকে, এবং রসূলের দিকে। ৪:৬১ আয়াতও শুরু হয়েছে হুবহু এই শব্দে, সেখানে মুনাফিকরা মুখ ফিরিয়ে নেয়। জবাবের শুরু 'হাসবুনা' দিয়ে, অর্থাৎ আমাদের জন্য যথেষ্ট। ইবন কাসীর ও মুয়াসসার দুজনেই এর অর্থ করেন 'ইয়াকফীনা', আমাদের জন্য এটুকুই চলে। তাদের মুখে শব্দটার ভেতরে কী ছিল, তাবারী তা খুলে বলেন। আমরা তাদের অনুসারী, তারা আমাদের ইমাম ও নেতা। তাদের কাছ থেকে যা পেয়েছি তাতেই আমরা তুষ্ট। কী হারাম আর কী হালাল, এ ব্যাপারে তারা যে পথে ছিল, তাতেই আমরা রাজি।"
          },
          {
            "en": "Ma wajadna 'alayhi aba'ana: what we found our fathers upon. Ibn Kathir widens the fathers to fathers and grandfathers, and names what was found as ways and paths. The Muyassar calls it what we inherited from our fathers of word and deed. Al-Baghawi and as-Sa'di both add of religion: what they found was a religion. As-Sa'di then adds the edge, that they held to it even though it was not sound, and was not a religion that would save anyone from Allah's punishment.",
            "bn": "মা ওয়াজাদনা আলাইহি আবাআনা: বাপ-দাদাকে আমরা যার উপর পেয়েছি। ইবন কাসীর 'বাপ' কথাটাকে বাপ-দাদা পর্যন্ত বিস্তৃত করেন। আর যা পাওয়া গেছে, তাকে বলেন তাদের রীতি ও চলার পথ। মুয়াসসারের ভাষায়, কথায় ও কাজে বাপ-দাদার কাছ থেকে উত্তরাধিকারসূত্রে যা পেয়েছি। বাগাভী ও সা'দী দুজনেই জুড়ে দেন 'দ্বীন হিসেবে', অর্থাৎ তারা যা পেয়েছিল তা ছিল একটা ধর্ম। এরপর সা'দী কথাটায় ধার দেন। তারা তা আঁকড়ে ধরেছিল, যদিও তা সঠিক ছিল না, আর এমন ধর্মও ছিল না যা কাউকে আল্লাহর আযাব থেকে বাঁচাতে পারে।"
          },
          {
            "en": "Then comes the reply: a-wa-law kana aba'uhum, even if their fathers were. On this verse al-Qurtubi sends the reader back to al-Baqarah, saying its meaning was discussed there. At 2:170 he explains the opening as the hamza of a question followed by a conjunctive waw, linking sentence to sentence. The worst corruption in their stance, he says, is that they would say: we follow our fathers even if they understood nothing. The question makes them own exactly that position, since it was their fathers' actual condition.",
            "bn": "এরপর আসে পাল্টা প্রশ্ন: আ-ওয়া-লাও কানা আবাউহুম, তাদের বাপ-দাদারা যদি এমনই হয়, তবুও? এ আয়াতের আলোচনায় কুরতুবী পাঠককে সূরা বাকারায় ফেরত পাঠান। বলেন, সেখানে এর অর্থ নিয়ে কথা হয়ে গেছে। ২:১৭০ আয়াতে তিনি ব্যাখ্যা করেন, শুরুর আলিফটি প্রশ্নের, আর তার পরের ওয়াও সংযোজক, যা এক বাক্যকে আরেক বাক্যের সঙ্গে জোড়ে। তাঁর মতে তাদের অবস্থানের সবচেয়ে বড় গলদ হলো এই কথা: বাপ-দাদা কিছু না বুঝলেও আমরা তাদেরই অনুসরণ করব। প্রশ্নটা তাদের ঠিক এই অবস্থানটা মেনে নিতে বাধ্য করে, কারণ বাপ-দাদার আসল অবস্থা তো এটাই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Knowing Nor Guided",
          "bn": "না জানা, না পথ পাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari reads the two denials narrowly, tied to the camels. The fathers did not know that ascribing the prohibition of the bahirah, sa'ibah, wasilah and ham to Allah was a lie and a fabrication, with no truth or soundness in it, because they were themselves followers of the fabricators who first began that prohibition. Nor, in what they practised, were they upright and correct; they were in error and mistake. On his reading, the ignorance in question is specific: about this practice and where it came from.",
            "bn": "তাবারী দুটি 'না'-কে পড়েন সংকীর্ণ অর্থে, উটগুলোর প্রসঙ্গের সঙ্গে বেঁধে। বাহীরাহ, সাইবাহ, ওয়াসীলাহ ও হাম হারাম হওয়ার কথা আল্লাহর নামে চালানো যে মিথ্যা ও বানোয়াট, যার কোনো সত্যতা বা ভিত্তি নেই, বাপ-দাদারা তা জানত না। কারণ তারা নিজেরাই ছিল সেই মিথ্যা রটনাকারীদের অনুসারী, যারা প্রথম এই নিষেধাজ্ঞা চালু করেছিল। আর যা তারা করত, তাতেও তারা সোজা ও সঠিক পথে ছিল না। তারা ছিল গোমরাহি ও ভুলের মধ্যে। তাঁর পাঠে অজ্ঞতাটা তাই নির্দিষ্ট: এই প্রথা আর তার উৎস সম্পর্কে অজ্ঞতা।"
          },
          {
            "en": "Ibn Kathir and the Muyassar read it more broadly, in almost the same words. The fathers did not understand the truth, did not know it, and were not guided to it. Both then ask the question the verse leaves hanging: how can they follow them in such a state? And both answer it: no one follows them except someone more ignorant than they were and further astray from the path. The verse names the fathers' ignorance; this reading turns to what following them says about the followers.",
            "bn": "ইবন কাসীর ও মুয়াসসার পড়েন আরও বিস্তৃত অর্থে, প্রায় একই ভাষায়। বাপ-দাদারা সত্য বুঝত না, সত্য চিনত না, সত্যের পথও পেত না। এরপর দুজনেই সেই প্রশ্নটা তোলেন, যা আয়াত ঝুলিয়ে রেখেছে: এমন অবস্থায় তারা তাদের অনুসরণ করে কীভাবে? উত্তরও দুজনে একই দেন। তাদের অনুসরণ সে-ই করে, যে তাদের চেয়েও বেশি অজ্ঞ আর পথ থেকে আরও দূরে। আয়াত বাপ-দাদার অজ্ঞতার কথা বলেছে। এই ব্যাখ্যা দেখায়, তাদের অনুসরণ করা অনুসারীদের সম্পর্কে কী বলে।"
          },
          {
            "en": "As-Sa'di adds a concession that sharpens the point. Had their fathers possessed sufficiency, knowledge and understanding, he says, the matter would have been lighter. But they had nothing of reason, nothing of knowledge and nothing of guidance. He closes with a warning that reaches beyond the first audience: ruin to whoever imitates someone with no sound knowledge and no weighty reason, and leaves following what Allah sent down and following His messengers, which fills hearts with knowledge and faith, guidance and certainty.",
            "bn": "সা'দী একটা ছাড় দিয়ে কথাটা আরও ধারালো করেন। তিনি বলেন, বাপ-দাদার যদি যোগ্যতা, জ্ঞান আর বোধ থাকত, তবে ব্যাপারটা হালকা হতো। কিন্তু তাদের ছিল না বুদ্ধির কিছু, না জ্ঞানের কিছু, না হেদায়াতের কিছু। শেষে তিনি এমন এক সতর্কবাণী দেন, যা প্রথম শ্রোতাদের ছাড়িয়ে যায়। ধ্বংস তার জন্য, যে এমন কাউকে অন্ধভাবে মানে যার না আছে সঠিক জ্ঞান, না আছে ভারী বুদ্ধি। আর ছেড়ে দেয় আল্লাহর নাযিল করা বাণী ও তাঁর রসূলদের অনুসরণ, যা অন্তরকে ভরে দেয় জ্ঞান ও ঈমানে, হেদায়াত ও দৃঢ় বিশ্বাসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind the Fathers, One Man",
          "bn": "বাপ-দাদার পেছনে একজন মানুষ"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. The nearest sound report concerns the verse before. Al-Bukhari (4623) records Sa'id ibn al-Musayyib's explanation of the four names, and within it Abu Hurayrah's report that the Messenger of Allah ﷺ said: \"I saw 'Amr ibn 'Amir al-Khuza'i dragging his intestines in the Fire; he was the first to set the sa'ibah animals loose.\" It is in al-Bukhari's Sahih, and it belongs to 5:103 rather than to this verse.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি। সবচেয়ে কাছের সহীহ বর্ণনাটি আগের আয়াতের সঙ্গে সম্পর্কিত। বুখারী (৪৬২৩) সাঈদ ইবনুল মুসাইয়িবের কাছ থেকে চারটি নামের ব্যাখ্যা এনেছেন। তার ভেতরেই আছে আবু হুরায়রা (রাঃ)-এর বর্ণনা, আল্লাহর রসূল ﷺ বলেছেন: \"আমি আমর ইবন আমির আল-খুযাঈকে দেখেছি, সে জাহান্নামে নিজের নাড়িভুঁড়ি টেনে বেড়াচ্ছে। সে-ই প্রথম সাইবাহ পশু ছেড়ে দেওয়ার প্রথা চালু করেছিল।\" বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে, তবে এটি ৫:১০৩ আয়াতের সঙ্গে যুক্ত, এ আয়াতের সঙ্গে নয়।"
          },
          {
            "en": "Ibn Kathir identifies this 'Amr as the son of Luhayy, a chief of Khuza'ah, the tribe that had charge of the House after Jurhum, and says he was the first to change the religion of Ibrahim (AS) and bring idol worship to the Hijaz. Read beside at-Tabari's followers of the fabricators, the report shows how far back our fathers went: behind them stood one man's invention, handed down until it felt like inheritance. It concerns one man in one report and licenses no judgement against any living person, family or tribe.",
            "bn": "ইবন কাসীর জানান, এই আমর হলো লুহাইয়ের ছেলে, খুযাআ গোত্রের এক সর্দার। জুরহুমের পরে কাবাঘরের দায়িত্ব ছিল এই গোত্রের হাতে। ইবন কাসীর বলেন, সে-ই প্রথম ইবরাহীম (আঃ)-এর দ্বীন বদলে দেয় এবং হিজাযে মূর্তিপূজা নিয়ে আসে। তাবারী যে 'মিথ্যা রটনাকারীদের অনুসারী'র কথা বলেছেন, তার পাশে বর্ণনাটি রাখলে বোঝা যায় 'আমাদের বাপ-দাদা' কত পেছনে গিয়ে ঠেকে। সবার পেছনে দাঁড়িয়ে ছিল এক মানুষের বানানো প্রথা, যা হাতবদল হতে হতে উত্তরাধিকারের মতো মনে হতে লাগল। কথাটা এক বর্ণনায় একজন মানুষকে নিয়ে। কোনো জীবিত ব্যক্তি, পরিবার বা গোত্রের বিরুদ্ধে রায় দেওয়ার অনুমতি এটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer the Quran Repeats",
          "bn": "যে জবাব কুরআনে বারবার আসে"
        },
        "p": [
          {
            "en": "The Quran records this answer more than once. 2:170 has nearly the same exchange, with follow in place of come, alfayna, which al-Qurtubi glosses as we found, and understood nothing in place of knew nothing. 31:21 ends instead: even if Satan was calling them to the punishment of the Blaze? In 43:22 and 43:23 they claim to be guided in their fathers' footsteps, and the affluent of every town said the same to its warner. 43:24 answers: even if I brought you better guidance than what you found your fathers upon?",
            "bn": "এই জবাব কুরআনে একাধিকবার এসেছে। ২:১৭০ আয়াতে প্রায় একই কথোপকথন। সেখানে 'এসো'-র বদলে 'অনুসরণ করো', 'পেয়েছি' বোঝাতে 'আলফাইনা', যার অর্থ কুরতুবী করেন 'ওয়াজাদনা', আর 'কিছুই জানত না'-র জায়গায় 'কিছুই বুঝত না'। ৩১:২১ আয়াত শেষ হয় অন্যভাবে: শয়তান যদি তাদের জ্বলন্ত আগুনের শাস্তির দিকে ডাকে, তবুও? ৪৩:২২ ও ৪৩:২৩ আয়াতে তারা দাবি করে, বাপ-দাদার পদচিহ্ন ধরেই তারা সঠিক পথে আছে। প্রতিটি জনপদের সচ্ছল লোকেরা তাদের সতর্ককারীকে এ কথাই বলেছে। ৪৩:২৪ আয়াতের জবাব: বাপ-দাদাকে যার উপর পেয়েছ, আমি যদি তার চেয়ে ভালো পথনির্দেশ নিয়ে আসি, তবুও?"
          },
          {
            "en": "Set against these is the believers' reply in 24:51: when they are called to Allah and His Messenger to judge between them, they say, we hear and we obey, and those are the successful. The call there is almost the call here; the difference lies in the answer. And 4:61, which opens with the same phrase, come to what Allah has revealed and to the Messenger, shows that turning from that call was not confined to one group. There it is the hypocrites who turn away in aversion.",
            "bn": "এর বিপরীতে আছে ২৪:৫১ আয়াতে মুমিনদের জবাব। নিজেদের মধ্যে ফয়সালার জন্য যখন তাদের আল্লাহ ও তাঁর রসূলের দিকে ডাকা হয়, তারা বলে: আমরা শুনলাম ও মানলাম। আর তারাই সফলকাম। সেখানকার দাওয়াত প্রায় এখানকারই দাওয়াত, পার্থক্যটা শুধু জবাবে। আবার ৪:৬১ আয়াত শুরু হয় হুবহু একই কথায়: আল্লাহ যা নাযিল করেছেন তার দিকে আর রসূলের দিকে এসো। এ থেকে বোঝা যায়, এই দাওয়াত থেকে মুখ ফেরানো কোনো এক দলের মধ্যে সীমাবদ্ধ ছিল না। সেখানে বিরক্তিভরে মুখ ফিরিয়ে নেয় মুনাফিকরা।"
          }
        ]
      },
      {
        "h": {
          "en": "When Following Fathers Is Praised",
          "bn": "বাপ-দাদার অনুসরণ যখন প্রশংসার"
        },
        "p": [
          {
            "en": "The verse does not condemn following one's fathers as such. In his discussion at 2:170, al-Qurtubi quotes Ibn Darbas pointing to Yusuf (AS), whom the Quran praises for saying: I have followed the religion of my fathers, Ibrahim, Ishaq and Ya'qub (12:38). Because those fathers were prophets who followed revelation, Ibn Darbas says, following them was a quality worthy of praise. The fault in 5:104 lies in the condition the verse itself names: fathers who knew nothing and were not guided, followed in place of what Allah sent down.",
            "bn": "বাপ-দাদার অনুসরণকে আয়াতটি ঢালাওভাবে নিন্দা করে না। ২:১৭০ আয়াতের আলোচনায় কুরতুবী ইবন দারবাসের একটি কথা উদ্ধৃত করেন। তিনি ইউসুফ (আঃ)-এর দিকে ইঙ্গিত করেন, কুরআন যাঁর এই কথার প্রশংসা করেছে: আমি আমার বাপ-দাদা ইবরাহীম, ইসহাক ও ইয়াকূবের দ্বীন অনুসরণ করেছি (১২:৩৮)। ইবন দারবাস বলেন, সেই বাপ-দাদারা ছিলেন ওহির অনুসারী নবী, তাই তাঁদের অনুসরণ প্রশংসার গুণ হয়ে উঠেছে। ৫:১০৪ আয়াতের দোষটা সেই শর্তে, যা আয়াত নিজেই উল্লেখ করেছে। বাপ-দাদা কিছুই জানত না, সঠিক পথেও ছিল না, অথচ আল্লাহর নাযিল করা বাণী ছেড়ে তাদেরই অনুসরণ করা হচ্ছে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a principle from the same clause. It makes sense, it says, for those who do not know to follow those who do, the uninitiated the experienced, the ignorant the learned; what makes no sense is to leave the standards of knowledge, reason and guidance and follow forefathers without asking where they lead. It also warns against taking a crowd as the yardstick of right and wrong. Both commentaries go on to later questions about following scholars; those debates lie outside this verse, and this article leaves them there.",
            "bn": "মাআরিফুল কুরআন একই বাক্য থেকে একটা মূলনীতি বের করে। যে জানে না, সে জানে এমন কাউকে অনুসরণ করবে, অনভিজ্ঞ অভিজ্ঞের আর অজ্ঞ আলেমের পেছনে চলবে, এটা যুক্তিসংগত। যুক্তিহীন হলো জ্ঞান, বুদ্ধি ও হেদায়াতের মাপকাঠি ছেড়ে বাপ-দাদার পেছনে হাঁটা, তারা কোথায় নিয়ে যাচ্ছে সে প্রশ্ন না করেই। বইটি আরও সতর্ক করে, ভিড়কে যেন সত্য-মিথ্যার মাপকাঠি বানানো না হয়। দুটি তাফসীরই এরপর আলেমদের অনুসরণ নিয়ে পরবর্তী যুগের প্রশ্নে চলে যায়। সেই বিতর্ক এ আয়াতের আওতার বাইরে, এই লেখাও তা সেখানেই রেখে দিচ্ছে।"
          },
          {
            "en": "Two cautions belong here. In Luqman, the surah of 31:21, verse 31:15 says that parents who press their child to associate partners with Allah are not obeyed in that, yet are to be accompanied in this world with kindness. Declining a parent's error is not contempt for the parent. And the verse describes the answer of the people who set those camels loose to the call that reached them; it licenses nothing against any living person, community or family, and gives no one leave to mock another's ancestors.",
            "bn": "এখানে দুটি সতর্কতা দরকার। সূরা লুকমান, যেখানে ৩১:২১ আয়াত আছে, তারই ৩১:১৫ আয়াত বলে: মা-বাবা যদি সন্তানকে আল্লাহর সঙ্গে শরীক করতে চাপ দেয়, সে ব্যাপারে তাদের কথা মানা যাবে না, তবু দুনিয়াতে তাদের সঙ্গে সদ্ভাবে থাকতে হবে। মা-বাবার ভুল না মানা মানে তাঁদের অসম্মান করা নয়। দ্বিতীয়ত, যারা ওই উটগুলো ছেড়ে দিত, তাদের কাছে দাওয়াত পৌঁছালে তারা কী জবাব দিয়েছিল, আয়াত কেবল সেটুকুই বর্ণনা করে। কোনো জীবিত ব্যক্তি, সম্প্রদায় বা পরিবারের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কারও পূর্বপুরুষকে বিদ্রূপ করার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sons Who Chose Differently",
          "bn": "যে সন্তানেরা অন্য পথ বেছে নিল"
        },
        "p": [
          {
            "en": "The next verse, 5:105, turns to the believers: upon you is yourselves; whoever has gone astray will not harm you once you are guided. Al-Qurtubi, opening that verse, cites earlier scholars: its link to what precedes is a warning against the state just described, of one who relied in his religion on imitating his fathers and forebears. Among the readings he lists, Jabir ibn Zayd takes it as addressed to the believing sons of those who made the bahirah: hold firm in the religion, and your forebears' error will not harm you if you are guided.",
            "bn": "পরের আয়াত, ৫:১০৫, মুমিনদের দিকে ফেরে: তোমাদের দায়িত্ব তোমাদের নিজেদের উপর। তোমরা হেদায়াত পেলে যে পথভ্রষ্ট হয়েছে সে তোমাদের ক্ষতি করতে পারবে না। কুরতুবী সেই আয়াতের শুরুতেই পূর্বের আলেমদের কথা আনেন: আগের কথার সঙ্গে এর যোগসূত্র হলো একটা সতর্কবার্তা। সতর্ক করা হচ্ছে সেই অবস্থা থেকে, যা এইমাত্র বর্ণিত হলো: দ্বীনের ব্যাপারে বাপ-দাদা ও পূর্বসূরিদের অন্ধ অনুকরণে ভর করা। তিনি যে কয়েকটি ব্যাখ্যা উল্লেখ করেন, তার একটি জাবির ইবন যায়দের। তাঁর মতে আয়াতে সম্বোধন করা হয়েছে বাহীরাহ চালুকারীদের মুমিন সন্তানদের: দ্বীনের উপর অটল থাকো, তোমরা হেদায়াত পেলে পূর্বপুরুষদের গোমরাহি তোমাদের ক্ষতি করবে না।"
          },
          {
            "en": "Al-Qurtubi relays from Jabir that a man who accepted Islam was taunted for having called his fathers foolish, and Ma'arif al-Qur'an relays a similar report through al-Durr al-Manthur from Ibn Abi Hatim. Neither is established as an occasion of revelation, so nothing here rests on it. The close of 5:105, to Allah is your return all together and He will inform you of what you used to do, is near in wording to the close of 31:15. Each person is told what he himself did.",
            "bn": "কুরতুবী জাবিরের সূত্রে জানান, কেউ ইসলাম গ্রহণ করলে কাফিররা তাকে খোঁটা দিত যে সে নিজের বাপ-দাদাকে নির্বোধ বানিয়েছে। মাআরিফুল কুরআনও আদ-দুররুল মানসূরের মাধ্যমে ইবন আবী হাতিম থেকে এ রকম একটি বর্ণনা আনে। কোনোটিই নাযিলের প্রেক্ষাপট হিসেবে প্রতিষ্ঠিত নয়, তাই এখানে কোনো কথা এর উপর দাঁড় করানো হয়নি। ৫:১০৫ আয়াতের শেষ কথা, তোমাদের সবার ফেরা আল্লাহরই কাছে, তখন তিনি জানিয়ে দেবেন তোমরা কী করতে, ৩১:১৫ আয়াতের শেষ কথার খুব কাছাকাছি। প্রত্যেককে জানানো হবে সে নিজে কী করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What I Received Without Asking",
          "bn": "প্রশ্ন না করেই যা পেয়েছি"
        },
        "p": [
          {
            "en": "Each of us found our fathers upon something. Much of it is a gift: the prayer learned beside a parent, the Quran heard long before it was understood, the sense that some things are simply not done. The verse does not ask anyone to throw that away. It asks where each thing came from. Their word was hasbuna, enough, and that is the word to watch for: once a practice is defended by its age or by the people who kept it rather than by its source, the inquiry has stopped.",
            "bn": "আমরা সবাই বাপ-দাদাকে কোনো না কোনো কিছুর উপর পেয়েছি। তার অনেকটাই নিয়ামত। মা-বাবার পাশে দাঁড়িয়ে শেখা নামায, বোঝার বহু আগে কানে আসা কুরআন, কিছু কাজ যে করা চলে না সেই বোধ। আয়াত এসব ফেলে দিতে বলে না। আয়াত জানতে চায়, প্রতিটি জিনিস এসেছে কোথা থেকে। তাদের মুখের কথা ছিল 'হাসবুনা', যথেষ্ট। এই শব্দটার দিকেই নজর রাখা দরকার। কোনো আমলের পক্ষে যখন উৎসের বদলে তার বয়স বা তার ধারকদের দোহাই দেওয়া হয়, তখন বুঝতে হবে খোঁজ থেমে গেছে।"
          },
          {
            "en": "The test the verse offers is simple to state and slow to apply. Bring the inherited thing to what Allah sent down and to His Messenger. What stands, keep with gratitude, knowing that it is now chosen and not merely received. What does not stand, set down gently, without contempt for those who handed it on. Then ask what your own children will find their parents upon, and whether it would pass the question this verse puts: even if they knew nothing, and were not guided?",
            "bn": "আয়াতের দেওয়া পরীক্ষাটা বলা সহজ, কিন্তু কাজে খাটাতে সময় লাগে। উত্তরাধিকারে পাওয়া জিনিসটাকে আল্লাহর নাযিল করা বাণী আর তাঁর রসূলের সামনে নিয়ে যান। যা টিকে যায়, শুকরিয়ার সঙ্গে রেখে দিন। মনে রাখুন, এখন তা শুধু হাতে পাওয়া জিনিস নয়, আপনার বেছে নেওয়া জিনিস। যা টেকে না, তা আলতো করে নামিয়ে রাখুন, যাঁরা হাতে তুলে দিয়েছিলেন তাঁদের প্রতি কোনো তাচ্ছিল্য ছাড়াই। তারপর ভাবুন, আপনার সন্তানেরা তাদের মা-বাবাকে কিসের উপর পাবে। এ আয়াতের প্রশ্নের সামনে তা কি টিকবে: তারা যদি কিছুই না জানত, সঠিক পথেও না থাকত, তবুও?"
          }
        ]
      }
    ]
  },
  "5:106": {
    "sections": [
      {
        "h": {
          "en": "A Procedure at Life's Edge",
          "bn": "জীবনের কিনারায় একটা নিয়ম"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and the verses before this one are about how a community handles what it does not know. 5:101 tells the believers not to ask about matters that would distress them if disclosed. 5:103 rejects the categories of livestock the Arabs had invented and dedicated. 5:104 records the answer of people who will not look past their fathers. 5:105 then turns inward: upon you is responsibility for yourselves. Immediately after that turn inward, the Quran sets out a duty that is entirely about other people.",
            "bn": "সূরা আল-মায়িদা মাদানী। এই আয়াতের আগের আয়াতগুলোর বিষয়: যা জানা নেই, একটা সমাজ তা কীভাবে সামলায়। ৫:১০১ আয়াত মুমিনদের বলে, এমন বিষয়ে প্রশ্ন কোরো না যা প্রকাশ পেলে তোমাদের কষ্ট দেবে। ৫:১০৩ আয়াত আরবদের বানানো ও উৎসর্গ করা পশুর শ্রেণিগুলো নাকচ করে দেয়। ৫:১০৪ আয়াত তুলে ধরে সেই মানুষদের জবাব, যারা বাপ-দাদার গণ্ডি পেরিয়ে তাকাতে রাজি নয়। এরপর ৫:১০৫ আয়াত ভেতরের দিকে মোড় নেয়: তোমাদের দায়িত্ব তোমাদের নিজেদের ওপর। নিজের দিকে ফেরার ঠিক পরেই কুরআন এমন এক দায়িত্বের কথা বলে, যা পুরোটাই অন্য মানুষকে নিয়ে।"
          },
          {
            "en": "An occasion of revelation is reported for the verse and the app's own Asbab note carries it. A Muslim, named in the reports as Budayl or simply as a man of Banu Sahm, fell ill and died on a journey in the company of two Christians, Tamim ad-Dari and Adi. Tamim ad-Dari (RA) accepted Islam afterwards. They handed his goods to his heirs, but a silver vessel was missing, and when it later turned up with them the heirs swore an oath and recovered it. The passage runs on through 5:107 and 5:108, and 5:109 then lifts the whole subject of testimony to the Day the messengers are questioned.",
            "bn": "এই আয়াতের শানে নুজুল বর্ণিত আছে, আর অ্যাপের আসবাব অংশেও তা আছে। এক মুসলিম সফরে অসুস্থ হয়ে মারা যান। বর্ণনায় তাঁর নাম এসেছে বুদাইল, কোথাও কেবল বলা হয়েছে বনু সাহম গোত্রের এক লোক। সঙ্গে ছিলেন দুই খ্রিস্টান, তামিম আদ-দারি ও আদি। তামিম আদ-দারি (রাঃ) পরে ইসলাম গ্রহণ করেন। ওই দুজন মৃতের মালামাল ওয়ারিসদের হাতে তুলে দেন, কিন্তু একটি রুপার পাত্র পাওয়া যাচ্ছিল না। পরে পাত্রটি তাঁদের কাছেই পাওয়া গেলে ওয়ারিসরা শপথ করে সেটি ফিরিয়ে নেন। আলোচনা চলে ৫:১০৭ আর ৫:১০৮ আয়াত পর্যন্ত, তারপর ৫:১০৯ আয়াত সাক্ষ্যের গোটা প্রসঙ্গটাকে নিয়ে যায় সেই দিনে, যেদিন রাসূলদের জিজ্ঞেস করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two of Them, Twice Over",
          "bn": "দুজন, আর দুবার"
        },
        "p": [
          {
            "en": "The verse is built on pairs, and the Arabic keeps saying so. Ithnani, two; dhawa adl, two possessors of justice; akharani, two others; tahbisunahuma, you detain the two of them; fa-yuqsimani, so the two of them swear. Arabic has a dual number distinct from the plural, and this verse uses it again and again. Testimony here is never a single voice. It is two people who must agree, and who can be checked against each other, and 5:107 provides for two more if the first pair is found to have lied.",
            "bn": "আয়াতটি গড়ে উঠেছে জোড়ার ওপর, আর আরবি সে কথা বারবার মনে করিয়ে দেয়। ইসনান মানে দুজন, যাওয়া আদল মানে ইনসাফের অধিকারী দুজন, আখারান মানে অন্য দুজন, তাহবিসুনাহুমা মানে তোমরা ওই দুজনকে আটকে রাখবে, ফায়ুকসিমানি মানে তখন দুজনে শপথ করবে। আরবিতে বহুবচনের পাশাপাশি আলাদা একটা দ্বিবচন আছে, আর এই আয়াত বারবার সেটাই ব্যবহার করে। এখানে সাক্ষ্য কখনো একজনের কণ্ঠ নয়। দুজনের কথা মিলতে হবে, আর একজনের কথা অন্যজনের সঙ্গে মিলিয়ে যাচাই করা যাবে। প্রথম দুজনের মিথ্যা ধরা পড়লে ৫:১০৭ আয়াত আরও দুজনের ব্যবস্থা রাখে।"
          },
          {
            "en": "Dhawa adl is worth pausing on. The phrase is built on dhu, possessor of, so the Arabic literally names two possessors of justice, and Ibn Kathir reads it as their description, describing them as just. Then the condition: in antum darabtum fi al-ard, if you have struck out in the land, which is the Quran's ordinary idiom for travelling, and fa-asabatkum musibatu al-mawt, and the disaster of death struck you. Musibah is the same word the Quran uses for calamity anywhere else. Death on the road is treated here as an accident that law must anticipate.",
            "bn": "যাওয়া আদল কথাটায় একটু থামা দরকার। কথাটা গড়া হয়েছে যু শব্দ দিয়ে, যার মানে অধিকারী। তাই আরবিতে আক্ষরিক অর্থ দাঁড়ায় ইনসাফের অধিকারী দুজন, আর ইবনে কাসীর একে ওই দুজনের বিশেষণ হিসেবেই পড়েন: তাঁরা ন্যায়পরায়ণ। এরপর শর্ত: ইন আনতুম দারাবতুম ফিল আরদ, তোমরা যদি যমীনে বেরিয়ে পড়ো। সফর বোঝাতে কুরআন সাধারণত এই বাগধারাই ব্যবহার করে। তারপর ফাআসাবাতকুম মুসিবাতুল মাওত, আর মৃত্যুর মুসিবত তোমাদের ওপর এসে পড়ে। মুসিবত সেই শব্দ, কুরআন অন্য সব জায়গায় বিপদ বোঝাতে যা ব্যবহার করে। পথে মৃত্যুকে এখানে এমন দুর্ঘটনা হিসেবে ধরা হয়েছে, বিধানকে যার জন্য আগে থেকেই তৈরি থাকতে হয়।"
          },
          {
            "en": "The oath itself is quoted in the witnesses' own mouths, and its wording is commercial. La nashtari bihi thamanan: we will not buy a price with it. The Quran regularly uses the verbs of buying and selling for a person who trades away something he was trusted with. The oath then names the most likely buyer in the language of kinship, wa law kana dha qurba, even if he were a near relative, and ends with wa la naktumu shahadata Allah, and we will not conceal the testimony of Allah. The testimony is called Allah's, not the family's.",
            "bn": "শপথের কথাগুলো সাক্ষীদের নিজেদের মুখে উদ্ধৃত হয়েছে, আর তার ভাষা ব্যবসার। লা নাশতারি বিহি সামানা, অর্থাৎ এর বিনিময়ে আমরা কোনো দাম কিনব না। কাউকে যা গচ্ছিত রাখতে দেওয়া হয়েছিল, সে যখন তা বেচে দেয়, কুরআন প্রায়ই তার বেলায় কেনাবেচার ক্রিয়া ব্যবহার করে। এরপর শপথে সবচেয়ে সম্ভাব্য ক্রেতার কথা আসে আত্মীয়তার ভাষায়: ওয়া লাও কানা যা কুরবা, আত্মীয় হলেও নয়। আর শেষ হয় এই কথায়: ওয়া লা নাকতুমু শাহাদাতাল্লাহ, আল্লাহর সাক্ষ্য আমরা গোপন করব না। সাক্ষ্যকে বলা হয়েছে আল্লাহর, পরিবারের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Readings Divide",
          "bn": "যেখানে পাঠ আলাদা হয়ে যায়"
        },
        "p": [
          {
            "en": "The phrase that the commentators argue over is min ghayrikum, two others from outside you. At-Tabari and Ibn Kathir report from Ibn Abbas (RA) the reading that it means from outside your religion, so that on a journey where no Muslim is at hand the witnesses may be from the People of the Book, which is exactly the situation the reported occasion describes. Al-Hasan al-Basri and az-Zuhri are reported as reading it differently: from outside your kin or your tribe, so that the witnesses are Muslims who are not relatives of the dying man.",
            "bn": "মুফাসসিরদের মতভেদ মিন গাইরিকুম কথাটা নিয়ে, অর্থাৎ তোমাদের বাইরের অন্য দুজন। আত-তাবারী ও ইবনে কাসীর ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেন, এর মানে তোমাদের দ্বীনের বাইরের লোক। অর্থাৎ সফরে হাতের কাছে কোনো মুসলিম না থাকলে আহলে কিতাবের কেউ সাক্ষী হতে পারেন, আর বর্ণিত শানে নুজুলে ঠিক এই অবস্থাটাই আছে। হাসান বসরি ও যুহরি থেকে অন্য ব্যাখ্যা বর্ণিত। তাঁদের মতে এর মানে তোমাদের আত্মীয় বা গোত্রের বাইরের লোক, অর্থাৎ সাক্ষীরা মুসলিম, তবে মৃত্যুপথযাত্রী মানুষটির আত্মীয় নন।"
          },
          {
            "en": "The difference is real and it is old, and the verse does not settle it by itself. Ibn Kathir also records that scholars differed over whether the procedure in the verse remained in force or was superseded by the general rules of testimony laid down elsewhere. This article reports those positions and takes none of them. What a reader can safely take from the disagreement is what both sides hold in common: whoever the two are, they must be people the community can hold to an oath, and the choice of them is not left to whoever stands closest to the inheritance.",
            "bn": "মতভেদটা সত্যিকারের, পুরনোও, আর আয়াত নিজে থেকে এর মীমাংসা করে না। ইবনে কাসীর এটাও উল্লেখ করেন যে, আয়াতের এই পদ্ধতি এখনো বহাল, নাকি অন্য জায়গায় দেওয়া সাক্ষ্যের সাধারণ বিধানে তা রহিত হয়ে গেছে, এ নিয়েও আলিমদের মতভেদ আছে। এই লেখা মতগুলো তুলে ধরছে, কোনোটিকে বেছে নিচ্ছে না। এই মতভেদ থেকে পাঠক নিশ্চিন্তে নিতে পারেন সেটুকু, যেখানে দুই পক্ষ একমত। সাক্ষী দুজন যে-ই হোন, তাঁদের এমন হতে হবে যাঁদের সমাজ শপথে বাঁধতে পারে। আর তাঁদের বেছে নেওয়ার ভার মীরাসের সবচেয়ে কাছের লোকের হাতে ছেড়ে দেওয়া হয় না।"
          },
          {
            "en": "On min ba'di as-salah, after the prayer, at-Tabari gathers reports that name the prayer of asr in particular, the hour at which people were together and at which oaths were felt most heavily, and other reports that leave it at any prayer. As-Sa'di reads the whole apparatus as a deterrent: the detention, the timing, the public oath and the counter-oath of 5:107 all exist to raise the price of a lie until it is not worth telling. The verse is not suspicious of witnesses. It is realistic about wealth.",
            "bn": "মিন বা'দিস সালাত, অর্থাৎ সালাতের পর। এ নিয়ে আত-তাবারী কিছু বর্ণনা জড়ো করেছেন, যেগুলোতে বিশেষ করে আসরের সালাতের নাম আছে। ওই সময় মানুষ একসঙ্গে থাকত, আর শপথকে সবচেয়ে ভারী মনে হতো। আবার কিছু বর্ণনায় যেকোনো সালাতের কথাই বলা হয়েছে। আস-সা'দী পুরো ব্যবস্থাটাকে দেখেন মিথ্যা ঠেকানোর উপায় হিসেবে। আটকে রাখা, সময় বেছে নেওয়া, সবার সামনে শপথ, আর ৫:১০৭ আয়াতের পাল্টা শপথ, সবকিছুর উদ্দেশ্য মিথ্যার দাম এতটা বাড়িয়ে দেওয়া যে মিথ্যা বলা আর পোষায় না। আয়াত সাক্ষীদের সন্দেহ করছে না। সম্পদের টান যে কত জোরালো, আয়াত শুধু সেটা বাস্তব চোখে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Oath a Man Cannot Afford",
          "bn": "যে শপথের দাম দেওয়া যায় না"
        },
        "p": [
          {
            "en": "The account behind the verse is preserved as a narration. At-Tirmidhi and Abu Dawud record it from Ibn Abbas (RA), and it is the report the commentators reach for when they explain the phrase about two others from outside. It is worth noticing what the story actually contains: a Muslim who died among strangers, two men who returned most of what they carried, a missing vessel, and heirs who had no way to prove anything until they were allowed to swear. The verse legislates for exactly that gap.",
            "bn": "আয়াতের পেছনের ঘটনাটি হাদিসে সংরক্ষিত আছে। আত-তিরমিযী ও আবু দাউদ তা ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, আর বাইরের অন্য দুজনের কথাটি ব্যাখ্যা করতে গিয়ে মুফাসসিররা এই বর্ণনাটিই সামনে আনেন। ঘটনাটিতে আসলে কী আছে, সেটা খেয়াল করার মতো। একজন মুসলিম অচেনা লোকদের মাঝে মারা গেলেন। দুজন লোক তাঁর সঙ্গের জিনিসের প্রায় সবটাই ফিরিয়ে দিলেন। একটি পাত্র নিখোঁজ। আর ওয়ারিসদের হাতে কিছুই প্রমাণ করার উপায় ছিল না, যতক্ষণ না তাঁদের শপথ করার সুযোগ দেওয়া হলো। আয়াত ঠিক এই ফাঁকটার জন্যই বিধান দেয়।"
          },
          {
            "en": "On the weight of the oath the verse imposes there is a narration in both Sahihs. Sahih al-Bukhari and Sahih Muslim record from Abdullah ibn Mas'ud (RA) that the Prophet ﷺ said: whoever swears an oath in which he lies, in order to seize by it the wealth of a Muslim, will meet Allah while He is angry with him. That is the sanction standing behind the words the two witnesses are made to say. The verse asks them to swear; the narration tells them what they are handling when they do.",
            "bn": "আয়াত যে শপথ চাপিয়ে দেয়, তার ভার কতটা, সে বিষয়ে দুই সহিহ গ্রন্থেই হাদিস আছে। সহিহ বুখারি ও সহিহ মুসলিমে আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: যে ব্যক্তি কোনো মুসলিমের সম্পদ হাতিয়ে নেওয়ার জন্য মিথ্যা শপথ করে, সে আল্লাহর সঙ্গে এমন অবস্থায় সাক্ষাৎ করবে যে তিনি তার ওপর রাগান্বিত। দুই সাক্ষীকে যে কথাগুলো মুখে বলতে হয়, তার পেছনে আছে এই শাস্তি। আয়াত তাঁদের শপথ করতে বলে, আর হাদিস জানিয়ে দেয়, শপথ করার সময় তাঁরা কী জিনিস নিয়ে নাড়াচাড়া করছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Other Verses on Testimony",
          "bn": "সাক্ষ্য নিয়ে অন্য আয়াতগুলো"
        },
        "p": [
          {
            "en": "2:180 is the verse our verse assumes: when death approaches one of you and he leaves wealth, a bequest for parents and near relatives is prescribed, a duty upon the God-fearing. 2:282 is the long verse on writing down a debt, with its own requirement of witnesses and its own warning that no witness should refuse when called. 2:283 completes the pair with the sentence that hangs over every act of testimony: do not conceal testimony, for whoever conceals it, his heart is sinful.",
            "bn": "২:১৮০ আয়াত সেই কথা বলে, আমাদের আয়াত যা ধরে নিয়েই শুরু করে: তোমাদের কারও মৃত্যু উপস্থিত হলে, আর সে সম্পদ রেখে গেলে, পিতামাতা ও নিকটাত্মীয়দের জন্য ওসিয়ত করা নির্ধারিত হলো, মুত্তাকিদের ওপর এটা কর্তব্য। ২:২৮২ হলো ঋণ লিখে রাখার দীর্ঘ আয়াত। সেখানেও সাক্ষীর শর্ত আছে, আর আছে সতর্কবাণী: ডাকা হলে কোনো সাক্ষী যেন অস্বীকার না করে। ২:২৮৩ আয়াত এই জোড়াটা পূর্ণ করে এমন এক বাক্যে, যা প্রতিটি সাক্ষ্যের মাথার ওপর ঝুলে থাকে: সাক্ষ্য গোপন কোরো না, যে তা গোপন করে তার অন্তর গুনাহগার।"
          },
          {
            "en": "4:135 pushes the duty to its hardest edge: stand firm in justice as witnesses for Allah, even against yourselves or your parents or your relatives, and do not follow inclination. 5:8, earlier in this same surah, guards the other flank, warning that hatred of a people must not push you off justice. And 65:2 uses almost the verse's own words in a different setting, calling for two just men and for the testimony to be established for Allah. Read together they say the same thing from four directions: testimony belongs to Allah before it belongs to anyone in the room.",
            "bn": "৪:১৩৫ আয়াত দায়িত্বটাকে নিয়ে যায় সবচেয়ে কঠিন জায়গায়: ইনসাফের ওপর অবিচল থাকো, আল্লাহর জন্য সাক্ষী হও, নিজেদের বিরুদ্ধে গেলেও, পিতামাতা বা আত্মীয়দের বিরুদ্ধে গেলেও, আর মনের খেয়ালের পিছু নিয়ো না। এই সূরারই আগের দিকে ৫:৮ আয়াত অন্য দিকটা পাহারা দেয়। সেখানে সতর্ক করা হয়েছে, কোনো সম্প্রদায়ের প্রতি বিদ্বেষ যেন তোমাদের ইনসাফ থেকে সরিয়ে না দেয়। আর ৬৫:২ আয়াত অন্য প্রসঙ্গে প্রায় এই আয়াতেরই শব্দ ব্যবহার করে: দুজন ন্যায়পরায়ণ লোককে সাক্ষী রাখো, আর আল্লাহর জন্য সাক্ষ্য কায়েম করো। একসঙ্গে পড়লে চার দিক থেকে একই কথা আসে: সাক্ষ্য উপস্থিত কারও হওয়ার আগে আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "What This Asks of a Family",
          "bn": "একটা পরিবারের কাছে যা চাওয়া হচ্ছে"
        },
        "p": [
          {
            "en": "The first thing the verse asks is the easiest and the most neglected: write the bequest, and do it before there is a reason to. A person who has recorded what he owes, what is owed to him, and what he wishes done has removed most of the situations this verse exists to handle. Name witnesses who are not in line to gain, tell them they are witnesses, and let somebody outside the household know where the document is. None of this is morbid. It is the ordinary maintenance of a trust.",
            "bn": "আয়াত সবার আগে যা চায়, তা সবচেয়ে সহজ, আবার সবচেয়ে অবহেলিতও: ওসিয়ত লিখে ফেলুন, আর দরকার পড়ার আগেই লিখুন। নিজের দেনা-পাওনা আর কী করে যেতে চান, এসব যিনি লিখে রেখেছেন, এই আয়াত যেসব পরিস্থিতি সামলাতে এসেছে তার বেশিরভাগ তিনি আগেভাগেই মিটিয়ে রেখেছেন। এমন সাক্ষী রাখুন, যাঁদের এতে কোনো লাভ নেই। তাঁদের জানিয়ে দিন যে তাঁরা সাক্ষী, আর ঘরের বাইরের কাউকে জানিয়ে রাখুন কাগজটা কোথায় আছে। এতে অশুভ কিছু নেই। এ আমানতের স্বাভাবিক দেখভাল মাত্র।"
          },
          {
            "en": "The second thing is harder, and the oath names it. Not even for a near relative. Every family knows the moment when the truth about money would embarrass somebody it loves, and the usual response is not an outright lie but a softening, a detail left out, a sentence begun and abandoned. The verse treats that softening as the thing to be guarded against, which is why it puts the witness under oath rather than under advice. Ask yourself the small version now, long before an estate is involved.",
            "bn": "দ্বিতীয় জিনিসটা কঠিন, আর শপথের ভাষাতেই তার নাম আছে: আত্মীয় হলেও নয়। প্রতিটি পরিবার সেই মুহূর্তটা চেনে, যখন টাকাপয়সা নিয়ে সত্যি কথাটা প্রিয় কাউকে বিব্রত করবে। তখন সাধারণত সরাসরি মিথ্যা বলা হয় না। কথাটা একটু নরম করে বলা হয়, একটা খুঁটিনাটি বাদ পড়ে যায়, একটা বাক্য শুরু হয়ে মাঝপথে থেমে যায়। আয়াত সাবধান করছে ঠিক এই নরম করে বলা থেকেই। সেজন্যই সাক্ষীকে শুধু উপদেশ দেয় না, শপথ করায়। মীরাস ভাগের প্রশ্ন ওঠার অনেক আগেই, ছোট পরিসরে প্রশ্নটা আজ নিজেকে করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Guide Me in What Is Disputed",
          "bn": "মতভেদে আমাকে পথ দেখান"
        },
        "p": [
          {
            "en": "This verse carries no supplication of its own, but there is a transmitted du'a that fits it closely. Sahih Muslim records from Aishah (RA) that when the Prophet ﷺ rose for prayer at night he would ask Allah, who knows the unseen and the seen, to judge between His servants in what they differ over, and he would say: guide me, by Your permission, to the truth in what is disputed, for You guide whom You will to a straight path. A verse about contested testimony has no better prayer beside it.",
            "bn": "এই আয়াতে আলাদা কোনো দোয়া নেই, তবে এর সঙ্গে খুব মেলে এমন একটি বর্ণিত দোয়া আছে। সহিহ মুসলিমে আয়িশা (রাঃ) থেকে বর্ণিত, নবী ﷺ রাতে সালাতে দাঁড়িয়ে আল্লাহর কাছে চাইতেন, যিনি গায়েব ও প্রকাশ্য সব জানেন, তিনি যেন তাঁর বান্দাদের মতভেদের ফয়সালা করে দেন। আর তিনি বলতেন: যে বিষয়ে মতভেদ হয়েছে, আপনার অনুমতিতে তাতে আমাকে সত্যের পথ দেখান, নিশ্চয়ই আপনি যাকে চান সরল পথ দেখান। বিতর্কিত সাক্ষ্য নিয়ে যে আয়াত, তার পাশে এর চেয়ে ভালো দোয়া আর নেই।"
          },
          {
            "en": "If a reader wants something in the vocabulary of 5:106 itself, it can be composed: O Allah, make my word one that is not for sale, do not let kinship bend what I know, and do not let me conceal a testimony You have laid upon me. That is put together from the verse and is not a narration, so it should be said as one's own words and never passed on as a hadith. The verse's own closing line is the reason such a prayer is needed at all: indeed, we would then be of the sinful.",
            "bn": "কেউ যদি ৫:১০৬ আয়াতের নিজের শব্দে কিছু চান, তা সাজিয়ে নেওয়া যায়: হে আল্লাহ, আমার কথাকে এমন করে দিন, যা বিক্রির জন্য নয়। আত্মীয়তা যেন আমার জানা সত্যকে বাঁকিয়ে না দেয়। আর আপনি আমার কাঁধে যে সাক্ষ্য রেখেছেন, তা যেন আমি গোপন না করি। এটি আয়াত থেকে সাজানো, বর্ণিত কিছু নয়, কাজেই নিজের কথা হিসেবেই বলতে হবে, হাদিস বলে চালানো যাবে না। এমন দোয়ার দরকার কেন, তার কারণ আয়াতের শেষ কথাতেই আছে: তাহলে তো আমরা গুনাহগারদের মধ্যে গণ্য হব।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Witness Must Ask",
          "bn": "সাক্ষীকে যা জিজ্ঞেস করতে হয়"
        },
        "p": [
          {
            "en": "Have I written down what I owe and what is owed to me, so that nobody has to guess when I am gone? When a relative stands on one side of a question about money and a stranger on the other, which way does my mind lean before I have heard a single fact? The witnesses swear they will not sell their testimony for any price. What is the smallest price at which I have actually shaded something I said, and did I notice myself doing it at the time?",
            "bn": "আমার কী দেনা আর কী পাওনা, তা কি লিখে রেখেছি, যাতে আমি চলে গেলে কাউকে আন্দাজ করতে না হয়? টাকার প্রশ্নে একদিকে আত্মীয় আর অন্যদিকে অচেনা কেউ দাঁড়ালে একটাও তথ্য শোনার আগেই আমার মন কোন দিকে হেলে পড়ে? সাক্ষীরা শপথ করেন, কোনো দামেই সাক্ষ্য বেচবেন না। কত সামান্য দামে আমি সত্যিই নিজের কথাটা একটু বাঁকিয়ে নিয়েছি, আর তখন কি নিজের চোখে সেটা ধরা পড়েছিল?"
          },
          {
            "en": "Is there a testimony I am holding back right now because giving it would cost me a relationship, and whose interest is that silence really serving? The oath in the verse was taken after the prayer. Does standing in front of Allah in prayer make any measurable difference to what I say in the hour after it? And if two people had to swear about how I handle other people's property, who would I want them to be, and would I be comfortable with what they had seen?",
            "bn": "এই মুহূর্তে কি এমন কোনো সাক্ষ্য আমি চেপে রেখেছি, যা দিলে একটা সম্পর্ক নষ্ট হবে? আর ওই চুপ থাকাটা আসলে কার স্বার্থ রক্ষা করছে? আয়াতের শপথ নেওয়া হতো সালাতের পর। সালাতে আল্লাহর সামনে দাঁড়ানোর পরের এক ঘণ্টায় আমার মুখের কথায় কি চোখে পড়ার মতো কোনো তফাত আসে? আর অন্যের সম্পদ আমি কীভাবে সামলাই, তা নিয়ে যদি দুজনকে শপথ করতে হতো, আমি কাদের চাইতাম? তাঁরা যা দেখেছেন, তাতে কি আমি স্বস্তি পেতাম?"
          }
        ]
      }
    ]
  },
  "5:110": {
    "sections": [
      {
        "h": {
          "en": "A Day Told in Past Tense",
          "bn": "অতীত কালে বলা এক দিনের কথা"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and it closes with a scene set on the Day of Resurrection. 5:109 opens it: the Day Allah will gather the messengers and ask what response they received, and they will answer that they have no knowledge, and that He is the Knower of the unseen. 5:110 then narrows from all the messengers to one of them, and Allah addresses Isa (AS) by name and by his mother's name, telling him to remember a favour given to him and to her together.",
            "bn": "সূরা আল-মায়িদা মাদানী, আর এর শেষ হয় কিয়ামতের দিনের এক দৃশ্য দিয়ে। ৫:১০৯ আয়াতে দৃশ্যটা শুরু হয়: যেদিন আল্লাহ রাসূলদের একত্র করবেন আর জিজ্ঞেস করবেন, তোমরা কী জবাব পেয়েছিলে? তাঁরা বলবেন, তাঁদের কোনো জ্ঞান নেই, গায়েবের জ্ঞানী তো তিনিই। এরপর ৫:১১০ আয়াতে দৃষ্টি সব রাসূল থেকে সরে আসে একজনের ওপর। আল্লাহ ঈসা (আঃ)-কে ডাকেন তাঁর নাম আর তাঁর মায়ের নাম ধরে, আর তাঁকে ও তাঁর মাকে একসঙ্গে দেওয়া এক নিয়ামতের কথা স্মরণ করতে বলেন।"
          },
          {
            "en": "The Arabic opens with idh qala Allah, when Allah said, in the past tense, although the scene is still to come. The Quran does this often with the Hereafter, reporting what will happen as though it has already happened, because in the knowledge of Allah it is settled. From here the passage runs without a break through 5:111 to 5:118: the disciples, the table, the question put to Isa (AS) about worship directed to him and his mother, and his answer. 5:119 and 5:120 then close the surah.",
            "bn": "আরবি শুরু হয় ইয কালাল্লাহু দিয়ে, অর্থাৎ যখন আল্লাহ বললেন। ক্রিয়াটি অতীত কালের, যদিও দৃশ্যটা এখনো আসেনি। আখিরাতের বেলায় কুরআন প্রায়ই এমন করে: যা ঘটবে তা এমনভাবে বলে, যেন ঘটে গেছে, কারণ আল্লাহর জ্ঞানে তা স্থির হয়ে আছে। এখান থেকে আলোচনা না থেমে ৫:১১১ থেকে ৫:১১৮ আয়াত পর্যন্ত টানা চলে। হাওয়ারিরা, খাঞ্চা, ঈসা (আঃ)-কে করা সেই প্রশ্ন, তাঁর ও তাঁর মায়ের ইবাদত নিয়ে, আর তাঁর জবাব। এরপর ৫:১১৯ আর ৫:১২০ আয়াতে সূরাটি শেষ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Favour, Counted Out",
          "bn": "একটাই নিয়ামত, গুনে গুনে"
        },
        "p": [
          {
            "en": "The word is ni'mati, My favour, and it is singular, although what follows is a list of seven or eight distinct things. The list is held together by one word repeated: idh, when. It occurs seven times in the Arabic of this verse, four of them joined by wa. Each idh opens another panel: when I supported you, when I taught you, when you shaped, when you brought out, when I restrained. A whole life is being read back to its owner in episodes, and all of the episodes are counted as a single gift.",
            "bn": "শব্দটি নিমাতি, অর্থাৎ আমার নিয়ামত, আর তা একবচন, যদিও এরপর আসে সাত-আটটি আলাদা জিনিসের তালিকা। তালিকাটাকে একসঙ্গে বেঁধে রাখে বারবার ফিরে আসা একটি শব্দ, ইয, অর্থাৎ যখন। এই আয়াতের আরবিতে শব্দটি সাতবার আসে, তার চারবার ওয়া যুক্ত হয়ে। প্রতিটি ইয খুলে দেয় আরেকটি পাতা। যখন আমি তোমাকে শক্তি দিয়েছি, যখন আমি তোমাকে শিখিয়েছি, যখন তুমি গড়েছ, যখন তুমি বের করে এনেছ, যখন আমি ঠেকিয়ে রেখেছি। একটা গোটা জীবন তার মালিককে পর্বে পর্বে পড়ে শোনানো হচ্ছে, আর সব পর্ব মিলিয়ে হিসাব হচ্ছে একটিমাত্র দানের।"
          },
          {
            "en": "The verb of the first favour is ayyadtuka, from the root a-y-d, which carries strengthening and backing, not merely help: I strengthened you with the Pure Spirit. Then tukallimu an-nas fi al-mahd wa kahlan, you speak to the people in the cradle and in maturity. Al-mahd is the cradle and kahl is a man of settled years, so the two words mark the far ends of a human life. Speech at one end is impossible in nature, and at the other end it is the ordinary work of a messenger.",
            "bn": "প্রথম নিয়ামতের ক্রিয়াপদ আইয়াদতুকা, যা এসেছে আ-ইয়া-দ ধাতু থেকে, যার ভেতরে আছে শক্তি জোগানো আর পিছনে দাঁড়ানো, নিছক সাহায্য নয়। আমি তোমাকে রূহুল কুদ্দুস দিয়ে শক্তিশালী করেছি। এরপর তুকাল্লিমুন নাসা ফিল মাহদি ওয়া কাহলা, অর্থাৎ তুমি মানুষের সঙ্গে কথা বলো দোলনায় আর পূর্ণ বয়সে। মাহদ মানে দোলনা, আর কাহল মানে থিতু বয়সের মানুষ, কাজেই শব্দ দুটি মানুষের জীবনের দুই প্রান্ত চিহ্নিত করে। এক প্রান্তে কথা বলা প্রকৃতির নিয়মে অসম্ভব, অন্য প্রান্তে তা একজন রাসূলের সাধারণ কাজ।"
          },
          {
            "en": "Then the clay. Takhluqu min at-tin ka-hay'ati at-tayr: you shape from clay something like the form of a bird. The object of the verb is a likeness, not a bird; the bird arrives in the next clause, fa-takunu tayran. And four times the Arabic adds bi-idhni, with My permission: after the shaping, after the becoming, after the healing of the blind and the leper, and after the dead are brought out. In 3:49 the same guard is spoken by Isa (AS) himself as by the permission of Allah. Here the Giver of the permission is the One speaking.",
            "bn": "এরপর মাটি। তাখলুকু মিনাত তিনি কাহাইআতিত তাইর, অর্থাৎ তুমি মাটি দিয়ে পাখির আকৃতির মতো কিছু গড়ো। গড়া হচ্ছে একটা আকৃতি, পাখি নয়। পাখি আসে পরের অংশে: ফাতাকুনু তাইরা। আর চারবার আরবিতে যোগ হয়েছে বিইযনি, অর্থাৎ আমার অনুমতিতে। গড়ার পর, পাখি হয়ে যাওয়ার পর, জন্মান্ধ ও কুষ্ঠরোগীকে সুস্থ করার পর, আর মৃতকে বের করে আনার পর। ৩:৪৯ আয়াতে এই একই রক্ষাকবচ ঈসা (আঃ) নিজের মুখে বলেন: আল্লাহর অনুমতিতে। এখানে সেই অনুমতি যিনি দেন, কথা বলছেন তিনি নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Act Was It",
          "bn": "কাজটা কার ছিল"
        },
        "p": [
          {
            "en": "Ibn Kathir identifies the Pure Spirit as Jibril, reading the phrase with 2:87 and 2:253, where the same support is given to Isa (AS) in the same words. On the repeated bi-idhni he says the clause is there to cut off any thought that the acts belonged to the one performing them, and that is why the Quran will not let a single miracle in the list stand unqualified. Al-Qurtubi reads the cradle and maturity together as a way of saying that his speech was true at both ends, the first by a sign and the second by prophethood.",
            "bn": "ইবনে কাসীর বলেন, রূহুল কুদ্দুস হলেন জিবরাঈল। তিনি কথাটি পড়েন ২:৮৭ আর ২:২৫৩ আয়াতের সঙ্গে মিলিয়ে, যেখানে একই ভাষায় ঈসা (আঃ)-কে সেই একই শক্তি জোগানোর কথা আছে। বারবার আসা বিইযনি সম্পর্কে তিনি বলেন, কথাটি আছে যাতে কেউ না ভাবে, কাজগুলো যিনি করছেন, ক্ষমতাটা তাঁর নিজের। সেজন্যই কুরআন তালিকার একটি মুজিযাকেও এই শর্ত ছাড়া দাঁড়াতে দেয় না। আল-কুরতুবী দোলনা আর পূর্ণ বয়সকে একসঙ্গে পড়েন। তাঁর মতে এর মানে, দুই প্রান্তেই তাঁর কথা ছিল সত্য: প্রথমটি নিদর্শন হিসেবে, দ্বিতীয়টি নবুওয়াতের মাধ্যমে।"
          },
          {
            "en": "At-Tabari explains kahlan as the age at which a man is fully formed, and he records alongside the plain reading a view held by some early authorities that mentioning speech at that age points beyond the first life to what Isa (AS) will say when he returns. He does not make the passage depend on it. On the closing clause, when I restrained the Children of Israel from you, the commentators read the restraint as the protection Allah placed around him in the face of a plot, and the verse itself supplies what was said in reply: this is nothing but obvious magic.",
            "bn": "আত-তাবারী বলেন, কাহলান সেই বয়স, যখন মানুষ পুরোপুরি পরিণত হয়। সরল অর্থের পাশাপাশি তিনি কিছু পূর্বসূরি আলিমের একটি মতও উল্লেখ করেন: ওই বয়সে কথা বলার উল্লেখ প্রথম জীবন ছাড়িয়ে ইঙ্গিত করে, ঈসা (আঃ) ফিরে এসে যা বলবেন তার দিকে। তবে আলোচনার ভিত তিনি এই মতের ওপর রাখেন না। শেষ অংশে আছে, যখন আমি বনী ইসরাঈলকে তোমার থেকে ঠেকিয়ে রেখেছিলাম। মুফাসসিররা বলেন, এ হলো ষড়যন্ত্রের মুখে আল্লাহর দেওয়া হেফাজত। আর তখন জবাবে কী বলা হয়েছিল, আয়াত নিজেই জানায়: এ তো স্পষ্ট যাদু ছাড়া কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Who Spoke in the Cradle",
          "bn": "দোলনায় কথা বলেছিলেন তিনজন"
        },
        "p": [
          {
            "en": "On speech in the cradle there is a sound narration. Sahih al-Bukhari and Sahih Muslim record from Abu Hurayrah (RA) that the Prophet ﷺ said none spoke in the cradle except three: Isa son of Maryam, the child who spoke in the account of Jurayj the worshipper, and an infant of the Children of Israel whose mother was making du'a over him. The narration treats speech in infancy as exceedingly rare rather than as a category of its own, and it names Isa (AS) first.",
            "bn": "দোলনায় কথা বলা নিয়ে সহিহ বর্ণনা আছে। সহিহ বুখারি ও সহিহ মুসলিমে আবু হুরাইরা (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: দোলনায় তিনজন ছাড়া কেউ কথা বলেনি। মারইয়ামের পুত্র ঈসা, ইবাদতগুজার জুরাইজের ঘটনায় যে শিশুটি কথা বলেছিল সে, আর বনী ইসরাঈলের এক শিশু, যার মা তার জন্য দোয়া করছিলেন। এই হাদিস শৈশবে কথা বলাকে আলাদা কোনো শ্রেণি বানায় না, বরং অত্যন্ত বিরল ঘটনা হিসেবে দেখে, আর সবার আগে নাম নেয় ঈসা (আঃ)-এর।"
          },
          {
            "en": "Alongside it stands another narration in Sahih al-Bukhari from Abu Hurayrah (RA), that the Prophet ﷺ said: I am the closest of people to Isa son of Maryam in this world and the Hereafter; the prophets are brothers from one father, their mothers are different and their religion is one. Nothing in the two Sahihs adds detail to the account of the clay bird, so nothing is added here. Where a popular retelling fills in what the verse leaves bare, it is filling it from somewhere the tafsir does not vouch for.",
            "bn": "এর পাশাপাশি সহিহ বুখারিতে আবু হুরাইরা (রাঃ) থেকে আরেকটি হাদিস আছে। নবী ﷺ বলেছেন: দুনিয়া ও আখিরাতে মারইয়ামের পুত্র ঈসার সবচেয়ে কাছের মানুষ আমি; নবীগণ একই পিতার ভাই, তাঁদের মা ভিন্ন ভিন্ন, আর তাঁদের দ্বীন এক। মাটির পাখির ঘটনায় দুই সহিহ গ্রন্থ বাড়তি কোনো বিবরণ দেয় না, তাই এখানেও কিছু যোগ করা হয়নি। লোকমুখে প্রচলিত গল্প যেখানে আয়াতের না-বলা অংশ ভরিয়ে তোলে, সেই ভরাট আসে এমন উৎস থেকে, যার দায় তাফসির নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Table That Came After",
          "bn": "এরপর এল সেই খাঞ্চা"
        },
        "p": [
          {
            "en": "The table is not among the favours listed in 5:110. It belongs to the next part of the same address. 5:111 records that Allah inspired the disciples to believe, and they answered that they had believed and asked Him to bear witness that they were Muslims. 5:112 then has them ask whether his Lord is able to send down a table from the heaven, and Isa (AS) answers, fear Allah if you are believers. 5:113 gives their reason: to eat from it, for their hearts to be at rest, and to know he had told them the truth.",
            "bn": "খাঞ্চা ৫:১১০ আয়াতে গোনা নিয়ামতগুলোর মধ্যে নেই। তা আছে একই সম্বোধনের পরের অংশে। ৫:১১১ আয়াত জানায়, আল্লাহ হাওয়ারিদের মনে ঈমান আনার প্রেরণা দিয়েছিলেন। তাঁরা বলেছিলেন, আমরা ঈমান আনলাম, আপনি সাক্ষী থাকুন যে আমরা মুসলিম। এরপর ৫:১১২ আয়াতে তাঁরা জিজ্ঞেস করেন, আপনার রব কি আসমান থেকে আমাদের জন্য খাঞ্চা নামাতে পারবেন? ঈসা (আঃ) জবাব দেন, তোমরা মুমিন হলে আল্লাহকে ভয় করো। ৫:১১৩ আয়াতে তাঁদের কারণ জানা যায়: তা থেকে খাওয়া, অন্তর প্রশান্ত হওয়া, আর জেনে নেওয়া যে তিনি তাঁদের সত্য বলেছেন।"
          },
          {
            "en": "5:114 is his prayer, and 5:115 is the answer: Allah says He will send it down, and warns that whoever disbelieves after it will be punished as no one in the worlds has been punished. The surah takes its name from this table. Ibn Kathir records that the commentators differed over whether it actually descended, some holding that the disciples withdrew the request once they heard the warning, others that it came down as promised. The Quran states the promise and the warning and stops there, and so does this article.",
            "bn": "৫:১১৪ আয়াত তাঁর দোয়া, আর ৫:১১৫ আয়াত তার জবাব। আল্লাহ বলেন, তিনি তা নাজিল করবেন, আর সতর্ক করেন: এরপর যে কুফরি করবে, তাকে এমন শাস্তি দেবেন, যা বিশ্বজগতের আর কাউকে দেননি। এই খাঞ্চা থেকেই সূরাটির নাম। ইবনে কাসীর জানান, খাঞ্চাটি সত্যিই নেমেছিল কি না, তা নিয়ে মুফাসসিরদের মতভেদ আছে। কারও মতে সতর্কবাণী শুনে হাওয়ারিরা আবেদন ফিরিয়ে নিয়েছিলেন, কারও মতে ওয়াদা অনুযায়ী তা নেমেছিল। কুরআন ওয়াদা আর সতর্কবাণী জানিয়ে থেমে যায়, এই লেখাও সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Life, Elsewhere",
          "bn": "একই জীবন, অন্য আয়াতে"
        },
        "p": [
          {
            "en": "3:45-49 is the announcement of this life before it began, and 5:110 is the same life recounted at its end. 3:46 promised that he would speak to the people in the cradle and in maturity; here Allah tells him that he did. 19:29-33 gives the cradle speech in his own words: I am the servant of Allah, He has given me the Scripture and made me a prophet, and peace is on me the day I was born and the day I will die and the day I am raised alive.",
            "bn": "৩:৪৫ থেকে ৩:৪৯ আয়াতে এই জীবনের ঘোষণা এসেছিল, জীবন শুরু হওয়ার আগেই। আর ৫:১১০ আয়াতে সেই একই জীবনের বিবরণ, তার শেষে এসে। ৩:৪৬ আয়াতে ওয়াদা ছিল, তিনি দোলনায় আর পূর্ণ বয়সে মানুষের সঙ্গে কথা বলবেন; এখানে আল্লাহ তাঁকে জানাচ্ছেন, তিনি তা বলেছেন। ১৯:২৯ থেকে ১৯:৩৩ আয়াতে দোলনার সেই কথা আছে তাঁর নিজের মুখে: আমি আল্লাহর বান্দা, তিনি আমাকে কিতাব দিয়েছেন আর নবী বানিয়েছেন। আমার ওপর শান্তি, যেদিন আমি জন্মেছি, যেদিন আমার মৃত্যু হবে, আর যেদিন আমি জীবিত হয়ে উঠব।"
          },
          {
            "en": "2:87 and 2:253 both record the support by the Pure Spirit in almost the words of our verse, and both place it inside a history of denial. 43:63-64 gives his message in his own voice: I have come to you with wisdom, so fear Allah and obey me, indeed Allah is my Lord and your Lord, so worship Him. 61:6 ends on the same sentence 5:110 ends on, that those who saw the clear proofs called them obvious magic. And 5:75 draws the conclusion plainly: the Messiah, son of Maryam, was only a messenger.",
            "bn": "২:৮৭ আর ২:২৫৩ আয়াত দুটোই রূহুল কুদ্দুস দিয়ে শক্তি জোগানোর কথা বলে প্রায় আমাদের আয়াতেরই ভাষায়, আর দুটোই তা বসায় অস্বীকারের ইতিহাসের ভেতরে। ৪৩:৬৩ আর ৪৩:৬৪ আয়াত তাঁর বার্তা দেয় তাঁর নিজের কণ্ঠে। আমি তোমাদের কাছে হিকমত নিয়ে এসেছি, কাজেই আল্লাহকে ভয় করো আর আমার কথা মানো, নিশ্চয়ই আল্লাহ আমারও রব তোমাদেরও রব, কাজেই তাঁরই ইবাদত করো। ৬১:৬ আয়াত শেষ হয় ঠিক সেই বাক্যে যাতে ৫:১১০ আয়াত শেষ হয়, যারা স্পষ্ট প্রমাণ দেখেছিল তারা বলেছিল এ স্পষ্ট যাদু। আর ৫:৭৫ আয়াত সোজা সিদ্ধান্তটা টেনে দেয়, মারইয়ামের পুত্র মাসীহ রাসূল ছাড়া কিছু ছিলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Remember My Favour",
          "bn": "আমার নিয়ামত স্মরণ করো"
        },
        "p": [
          {
            "en": "The command in the verse is udhkur, remember, and it is given to a man who had nothing to be ashamed of. If the most honoured of servants is told on that Day to count what he was given, the practice is not a remedy for the ungrateful; it is what servants do. The plain version of it is to sit down once and write the list: health, the people who raised you, the teacher who stayed patient, the door that opened in a year you cannot explain, the guidance you did not earn.",
            "bn": "আয়াতের হুকুম উযকুর, অর্থাৎ স্মরণ করো, আর তা দেওয়া হচ্ছে এমন একজনকে, যাঁর লজ্জা পাওয়ার কিছু ছিল না। সবচেয়ে সম্মানিত বান্দাকেই যদি সেদিন বলা হয় তাঁকে কী দেওয়া হয়েছিল তা গুনতে, তাহলে এই অভ্যাস অকৃতজ্ঞের জন্য ওষুধ নয়, এটাই বান্দার কাজ। এর সাদামাটা রূপ হলো একদিন বসে তালিকাটা লিখে ফেলা। শরীরের সুস্থতা, যাঁরা আপনাকে মানুষ করেছেন, যে শিক্ষক ধৈর্য হারাননি, এমন এক বছরে খুলে যাওয়া দরজা যার ব্যাখ্যা আপনার কাছে নেই, আর যে হিদায়াত আপনি অর্জন করেননি।"
          },
          {
            "en": "The second habit the verse trains is harder and shows in speech. Four times the permission is named, and always at the point where a listener would credit the man. So a surgeon after a good outcome, a teacher whose student succeeds, a parent whose child turns out well: the accurate sentence is that it happened by the permission of Allah, and saying it is not modesty but description. And the favour here is given to him and to his mother together. Very little that arrives in a life arrives to one person only.",
            "bn": "আয়াত যে দ্বিতীয় অভ্যাসটা গড়ে, তা কঠিন, আর তা ধরা পড়ে কথায়। চারবার অনুমতির কথা বলা হয়েছে, আর প্রতিবারই ঠিক সেই জায়গায়, যেখানে শ্রোতা কৃতিত্বটা মানুষটাকে দিয়ে ফেলবে। কাজেই ভালো অস্ত্রোপচারের পর একজন সার্জন, যাঁর ছাত্র সফল হলো সেই শিক্ষক, যাঁর সন্তান মানুষ হলো সেই বাবা-মা, সবার ক্ষেত্রেই সঠিক বাক্যটি হলো, এটা হয়েছে আল্লাহর অনুমতিতে। কথাটা বলা বিনয় নয়, বর্ণনা। আর এখানে নিয়ামত দেওয়া হয়েছে তাঁকে ও তাঁর মাকে একসঙ্গে। জীবনে যা আসে তার খুব কমই কেবল একজনের কাছে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "And You Are the Best Provider",
          "bn": "আপনিই সর্বোত্তম রিজিকদাতা"
        },
        "p": [
          {
            "en": "The supplication in this passage is Quranic and belongs to Isa (AS) himself. 5:114: O Allah, our Lord, send down to us a table from the heaven to be for us a festival for the first of us and the last of us and a sign from You; and provide for us, and You are the best of providers. It asks for food and for a sign in the same breath, and it asks on behalf of people not yet born. Its closing clause can be made on its own over any need.",
            "bn": "এই অংশের দোয়াটি কুরআনের, আর তা ঈসা (আঃ)-এর নিজের। ৫:১১৪ আয়াতে তিনি বলেন: হে আল্লাহ, আমাদের রব, আসমান থেকে আমাদের জন্য একটি খাঞ্চা নাজিল করুন, যা আমাদের আগের-পরের সবার জন্য হবে আনন্দ-উৎসব আর আপনার পক্ষ থেকে এক নিদর্শন; আর আমাদের রিজিক দিন, আপনিই সর্বোত্তম রিজিকদাতা। দোয়াটি একই নিঃশ্বাসে খাবারও চায়, নিদর্শনও চায়, আর চায় এমন মানুষের হয়েও, যারা তখনো জন্মায়নি। এর শেষ অংশটুকু আলাদা করে যেকোনো প্রয়োজনে পড়া যায়।"
          },
          {
            "en": "Four verses later, in 5:118, the same passage shows how a servant speaks when the matter is not his to decide: if You punish them, they are Your servants; and if You forgive them, You are the Exalted in Might, the Wise. There is no argument in it and no claim. It is worth learning as a form for the prayers that are hardest to phrase, the ones made about another person's fate, where a believer wants a particular answer and has no right to demand it.",
            "bn": "চার আয়াত পরে, ৫:১১৮ আয়াতে, একই অংশ দেখায় ফয়সালা যখন বান্দার হাতে নয়, তখন বান্দা কীভাবে কথা বলে: আপনি যদি তাদের শাস্তি দেন, তারা তো আপনারই বান্দা; আর যদি ক্ষমা করেন, আপনি তো মহাপরাক্রমশালী, প্রজ্ঞাময়। এতে কোনো তর্ক নেই, কোনো দাবিও নেই। যে দোয়াগুলোর ভাষা খুঁজে পাওয়া সবচেয়ে কঠিন, সেগুলোর জন্য এটি ছাঁচ হিসেবে শিখে রাখার মতো। যেমন অন্য কারও পরিণতি নিয়ে দোয়া, যেখানে মুমিন একটা নির্দিষ্ট জবাব চান, অথচ তা দাবি করার অধিকার তাঁর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting My Own Favours",
          "bn": "নিজের নিয়ামত গোনা"
        },
        "p": [
          {
            "en": "If Allah read my favours back to me one by one, how far down the list would He get before reaching something I have been calling my own achievement? The favour in this verse is given to a son and a mother together. Whose favours am I still living on without ever having said so out loud, and is any of them still alive to hear it? Four times the verse says, with My permission. What would actually change in how I talk about my work if I meant that phrase?",
            "bn": "আল্লাহ যদি আমার নিয়ামতগুলো একে একে আমাকে পড়ে শোনাতেন, তালিকার কতদূর গিয়ে এমন কিছুতে পৌঁছাতেন যাকে আমি নিজের কৃতিত্ব বলে চালিয়ে আসছি? এই আয়াতের নিয়ামত দেওয়া হয়েছে ছেলে আর মাকে একসঙ্গে। কার কার নিয়ামতের ওপর আমি এখনো চলছি অথচ কোনোদিন মুখ ফুটে বলিনি, আর তাঁদের কেউ কি এখনো শোনার মতো বেঁচে আছেন? চারবার আয়াত বলে, আমার অনুমতিতে। কথাটা সত্যি বিশ্বাস করলে নিজের কাজ নিয়ে আমার বলার ধরনে সত্যিই কী বদলাত?"
          },
          {
            "en": "The verse ends with people who watched the clearest signs of their age and called them obvious magic. What have I already been shown that I found a way to explain away, and what makes me think that seeing more would settle it? The list begins with being supported, not with being capable. Where in my life am I trying hard to be strong when what the moment calls for is asking to be helped? And when I speak of Isa (AS), does my honour for him sound like the Quran's?",
            "bn": "আয়াত শেষ হয় সেই মানুষদের কথা দিয়ে, যারা নিজেদের যুগের সবচেয়ে স্পষ্ট নিদর্শন দেখেও বলেছিল, এ তো স্পষ্ট যাদু। আমাকে আগেই কী দেখানো হয়েছে, যা আমি ব্যাখ্যা দিয়ে সরিয়ে রাখার পথ বের করেছি, আর আরও দেখলেই যে মীমাংসা হয়ে যাবে, এমন ভাবার কারণ কী? তালিকাটা শুরু হয় শক্তি জোগানোর কথা দিয়ে, সামর্থ্যের কথা দিয়ে নয়। জীবনের কোথায় আমি প্রাণপণে শক্ত হতে চাইছি, অথচ মুহূর্তটা চাইছে সাহায্য চেয়ে নেওয়া? আর ঈসা (আঃ)-এর কথা বলার সময় তাঁর প্রতি আমার সম্মান কি কুরআনের সুরে বাজে?"
          }
        ]
      }
    ]
  },
  "5:114": {
    "sections": [
      {
        "h": {
          "en": "Their Request, His Prayer",
          "bn": "তাদের আবদার, তাঁর দোয়া"
        },
        "p": [
          {
            "en": "This verse is the third step of a short exchange. In 5:112 the disciples ask Isa (AS) whether his Lord is able to send down a table from the heaven, and he answers: fear Allah, if you are believers. In 5:113 they give their reasons: to eat from it, for their hearts to be at rest, to know that he has told them the truth, and to be among its witnesses. Now he turns, not to them, but to Allah.",
            "bn": "আয়াতটি ছোট এক কথোপকথনের তৃতীয় ধাপ। ৫:১১২ আয়াতে হাওয়ারীরা ঈসা (আঃ)-কে জিজ্ঞেস করে, আপনার রব কি আসমান থেকে আমাদের জন্য একটা দস্তরখান নামাতে পারেন? তিনি জবাব দেন, তোমরা মুমিন হলে আল্লাহকে ভয় করো। ৫:১১৩ আয়াতে তারা কারণ খুলে বলে: আমরা তা থেকে খেতে চাই, চাই অন্তর প্রশান্ত হোক, জানতে চাই আপনি আমাদের সত্য বলেছেন, আর হতে চাই এর সাক্ষী। এবার তিনি মুখ ফেরান, তাদের দিকে নয়, আল্লাহর দিকে।"
          },
          {
            "en": "At-Tabari opens his comment by calling the verse news from Allah about His prophet Isa: that he answered the people in what they had asked of him, a table sent down from the heaven. Set the request and the prayer side by side and the difference is in the address and the order. They asked him about his Lord; he speaks to his Lord, and the food they put first is the last thing he asks for.",
            "bn": "তাবারী আয়াতটির ব্যাখ্যা শুরু করেন এই বলে যে, এখানে আল্লাহ তাঁর নবী ঈসা সম্পর্কে খবর দিচ্ছেন: লোকেরা যা চেয়েছিল, আসমান থেকে নেমে আসা দস্তরখান, তিনি সে আবদারে সাড়া দিলেন। আবদার আর দোয়া পাশাপাশি রাখলে তফাতটা চোখে পড়ে দুই জায়গায়। কাকে বলা হচ্ছে, আর কোন কথা আগে। তারা তাঁকে তাঁর রবের কথা জিজ্ঞেস করেছিল। তিনি কথা বলছেন সরাসরি রবের সঙ্গে। আর তারা যে খাবারের কথা সবার আগে বলেছিল, তাঁর দোয়ায় সেটা চাওয়া হয়েছে সবার শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Called Twice Before Asking",
          "bn": "চাওয়ার আগে দুবার ডাক"
        },
        "p": [
          {
            "en": "Allahumma rabbana: O Allah, our Lord. Al-Qurtubi records Sibawayh's analysis of the first word: its root form is ya Allah, and the mim at the end stands in place of the calling particle ya. Rabbana is then a second call. So the prayer calls twice before it asks for anything, once by the Name and once by the bond between a Lord and those He looks after.",
            "bn": "আল্লাহুম্মা রাব্বানা: হে আল্লাহ, আমাদের রব। প্রথম শব্দটি নিয়ে কুরতুবী সিবাওয়াইহের বিশ্লেষণ উদ্ধৃত করেন। মূলে কথাটা ছিল ইয়া আল্লাহ। শেষের মীম বসেছে ডাকার অব্যয় ইয়া-র জায়গায়। রাব্বানা তখন আলাদা দ্বিতীয় একটি ডাক। তাই কিছু চাওয়ার আগেই দোয়াটি দুবার ডাকে। একবার আল্লাহর নাম ধরে, আরেকবার সেই সম্পর্ক ধরে, যা রব আর তাঁর তত্ত্বাবধানে থাকা বান্দাদের মধ্যে।"
          },
          {
            "en": "Ma'idah gives the surah its name, as Ibn Kathir notes where the story begins at 5:112. Al-Qurtubi defines it as the khiwan, the low table on which food is set, and records Qutrub's remark that a table is not called ma'idah unless food is on it; without food it is only a khiwan. He derives the word from mada, to feed and to give, so that the ma'idah is the thing that gives to those who eat.",
            "bn": "সূরাটির নাম এসেছে এই মায়িদা থেকে। ৫:১১২ আয়াতে কাহিনির শুরুতেই ইবন কাসীর কথাটা উল্লেখ করেন। কুরতুবীর সংজ্ঞায় মায়িদা হলো খিওয়ান, অর্থাৎ নিচু টেবিল বা দস্তরখান, যার উপর খাবার রাখা হয়। তিনি কুতরুবের মন্তব্যও আনেন: খাবার না থাকলে একে মায়িদা বলা হয় না, তখন সেটা কেবল খিওয়ান। কুরতুবী শব্দটিকে মাদা ধাতু থেকে আনেন, যার অর্থ খাওয়ানো ও দান করা। তাহলে মায়িদা মানে যা খানেওয়ালাদের দান করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Is Your Lord Able",
          "bn": "আপনার রব কি পারেন"
        },
        "p": [
          {
            "en": "The request this prayer answers was worded in 5:112 as hal yastati'u rabbuka: is your Lord able. Ibn Kathir notes that this is the reading of many, while others read hal tastati'u rabbaka: are you able to ask your Lord. Al-Baghawi names al-Kisa'i for that second reading and says it was also the reading of Ali, Aisha, Ibn Abbas and Mujahid. At-Tabari reports from Aisha that the disciples did not doubt that Allah could send a table down; what they said was, can you ask your Lord.",
            "bn": "যে আবদারের জবাবে এই দোয়া, ৫:১১২ আয়াতে তার ভাষা ছিল হাল ইয়াসতাতীউ রাব্বুকা: আপনার রব কি পারেন? ইবন কাসীর জানান, এটা অনেকের কিরাআত। অন্যরা পড়েছেন হাল তাসতাতীউ রাব্বাকা: আপনি কি আপনার রবের কাছে চাইতে পারেন? বাগাভী এই দ্বিতীয় কিরাআতকে কিসাঈর বলে উল্লেখ করেন, আর বলেন আলী, আয়েশা, ইবন আব্বাস ও মুজাহিদও এভাবে পড়তেন। তাবারী আয়েশা (রাঃ) থেকে বর্ণনা করেন: আল্লাহ যে দস্তরখান নামাতে সক্ষম, এ নিয়ে হাওয়ারীদের কোনো সন্দেহ ছিল না। তারা বলেছিল, আপনি কি আপনার রবের কাছে চাইতে পারেন?"
          },
          {
            "en": "On the common reading, several commentators take the question as a way of speaking. Al-Baghawi compares it to a man asking his companion, can you get up and come with me, when he knows that he can; he means, will you. As-Suddi, in both at-Tabari and al-Qurtubi, reads yastati'u as yuti'u: will your Lord grant you what you ask. As-Sa'di says the words did not come from doubt in Allah's power but from courtesy, and al-Qurtubi quotes Ibn al-Hassar calling them gentleness in asking and good manners with Allah.",
            "bn": "প্রচলিত কিরাআতেও কয়েকজন মুফাসসির প্রশ্নটাকে কথার ধরন হিসেবে পড়েন। বাগাভী উপমা দেন: কেউ সঙ্গীকে বলে, তুমি কি আমার সঙ্গে উঠে আসতে পারবে? সে ভালো করেই জানে সঙ্গী পারে। আসলে জানতে চায়, আসবে কি না। তাবারী ও কুরতুবী দুজনেই সুদ্দীর ব্যাখ্যা আনেন: ইয়াসতাতীউ এখানে ইউতীউ অর্থে, মানে আপনি চাইলে আপনার রব কি তা মঞ্জুর করবেন? সা'দী বলেন, কথাটা আল্লাহর ক্ষমতায় সন্দেহ থেকে আসেনি, এসেছে আদব থেকে। কুরতুবী ইবনুল হাসসারের উক্তি আনেন: এ হলো নরম করে চাওয়া, আল্লাহর সঙ্গে আদব রক্ষা।"
          },
          {
            "en": "Not every commentator reads it so. At-Tabari prefers the common reading in the sense of will He answer you, but he concludes from the passage that doubt about their religion and their messenger had entered the questioners' hearts, that Allah disliked what they said, and that they asked as a test. Al-Baghawi and al-Qurtubi both record a view that the words were said early, before their knowledge was settled. Al-Qurtubi finds that hard to accept of the disciples, a prophet's closest helpers, and suggests the words came from others who were with them.",
            "bn": "সব মুফাসসির অবশ্য এভাবে পড়েন না। তাবারী প্রচলিত কিরাআতকেই অগ্রাধিকার দেন, অর্থ ধরেন: তিনি কি আপনার ডাকে সাড়া দেবেন? তবে পুরো প্রসঙ্গ থেকে তাঁর সিদ্ধান্ত হলো, প্রশ্নকারীদের মনে দ্বীন আর রাসূলের ব্যাপারে সন্দেহ ঢুকেছিল, আল্লাহ তাদের কথা অপছন্দ করেছিলেন, আর তারা চেয়েছিল পরীক্ষা হিসেবে। বাগাভী ও কুরতুবী আরেকটি মত আনেন: কথাটা বলা হয়েছিল শুরুর দিকে, তাদের জ্ঞান পাকা হওয়ার আগে। কুরতুবী হাওয়ারীদের বেলায় এ কথা মানতে কষ্ট পান, কারণ তাঁরা ছিলেন নবীর সবচেয়ে কাছের সাহায্যকারী। তাঁর প্রস্তাব, কথাটা এসেছিল তাঁদের সঙ্গে থাকা অন্য লোকদের মুখ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day for First and Last",
          "bn": "আগের ও পরের সবার দিন"
        },
        "p": [
          {
            "en": "Takunu lana 'idan li-awwalina wa akhirina: to be for us a festival, for the first of us and the last of us. At-Tabari sets out three readings. In the first, as-Suddi says: we will take the day it comes down as a festival and honour it, we and those after us; Sufyan says, a day in which we pray. In the second, from Ibn Abbas, the last of the people ate from it as the first of them had. The third takes 'id as a favour returning from Allah, and a proof.",
            "bn": "তাকূনু লানা ঈদান লি-আওয়ালিনা ওয়া আখিরিনা: যা আমাদের জন্য ঈদ হবে, আমাদের প্রথমদের জন্য, শেষদের জন্যও। তাবারী এখানে তিনটি ব্যাখ্যা সাজান। প্রথমটিতে সুদ্দী বলেন, যেদিন এটা নামবে সেদিনটাকে আমরা ঈদ বানাব, আমরা আর আমাদের পরের লোকেরা দিনটার সম্মান করব। সুফিয়ানের ব্যাখ্যা, এমন একটা দিন, যেদিন আমরা সালাত আদায় করব। দ্বিতীয় ব্যাখ্যা ইবন আব্বাসের: শেষের লোকেরাও তা থেকে খেয়েছিল, যেমন খেয়েছিল প্রথমেরা। তৃতীয় ব্যাখ্যায় ঈদ মানে আল্লাহর দিক থেকে ফিরে ফিরে আসা অনুগ্রহ, আর প্রমাণ।"
          },
          {
            "en": "At-Tabari chooses the first: a day on which they would worship their Lord and pray to Him, as people worship on their festivals. That is what 'id means in the speech people actually use, and the words of Allah are better taken in their known sense than in an unfamiliar sense, wherever that is possible. For the first and the last of us he likewise prefers those alive that day and those of them who would come after.",
            "bn": "তাবারী প্রথম ব্যাখ্যাটিই বেছে নেন: এমন দিন, যেদিন তারা রবের ইবাদত করবে, তাঁর জন্য সালাত পড়বে, যেমন মানুষ তাদের উৎসবের দিনে ইবাদত করে। কারণ মানুষের চলতি কথায় ঈদ বলতে এটাই বোঝায়। আর যেখানে সম্ভব, আল্লাহর কালামকে অচেনা অর্থে না নিয়ে পরিচিত অর্থে নেওয়াই উত্তম। আমাদের প্রথম ও শেষ বলতেও তিনি বোঝেন সেদিন যারা জীবিত ছিল আর তাদের মধ্যে যারা পরে আসবে।"
          },
          {
            "en": "Al-Baghawi explains the word itself: an 'id is a day of gladness, named from the return out of sorrow into joy, and the days of Fitr and Adha are so called because they come back every year. Al-Qurtubi records two variant readings: Zayd ibn Thabit read li-ulana wa ukhrana in the plural, and al-A'mash read takun, in the jussive, as the answer to the request. As-Sa'di reads the festival as a kept memory, so that this great sign would be guarded and not forgotten as the years turned.",
            "bn": "শব্দটির নিজের অর্থ বাগাভী বুঝিয়ে দেন। ঈদ হলো আনন্দের দিন। নামটা এসেছে ফিরে আসা থেকে, দুঃখ থেকে খুশিতে ফেরা। ঈদুল ফিতর আর ঈদুল আযহাকে ঈদ বলা হয়, কারণ দুটোই প্রতি বছর ফিরে আসে। কুরতুবী দুটি ভিন্ন কিরাআতের কথা জানান। যায়দ ইবন সাবিত পড়েছেন লি-উলানা ওয়া উখরানা, বহুবচনে। আর আ'মাশ পড়েছেন তাকুন, চাওয়ার জবাব হিসেবে। সা'দী ঈদটাকে দেখেন জিইয়ে রাখা এক স্মৃতি হিসেবে, যাতে এই মহান নিদর্শন সুরক্ষিত থাকে, বছরের পর বছর গড়ালেও ভুলে না যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign, and Then Bread",
          "bn": "আগে নিদর্শন, পরে রুটি"
        },
        "p": [
          {
            "en": "Wa-ayatan minka: and a sign from You. At-Tabari reads it as a mark and a proof from You, O Lord, over Your servants, of Your oneness and of my truthfulness as Your messenger to them. Ibn Kathir reads it as a proof You set up of Your power over all things and of Your answering my prayer, so that they believe me in what I convey from You. The Muyassar joins them: a sign and a proof of Your oneness and of the truth of my prophethood.",
            "bn": "ওয়া আয়াতাম মিনকা: আর তোমার পক্ষ থেকে একটি নিদর্শন। তাবারীর ব্যাখ্যায় এর মানে, হে রব, তোমার বান্দাদের সামনে তোমার পক্ষ থেকে চিহ্ন ও প্রমাণ, তোমার একত্বের এবং আমি যে তাদের কাছে তোমার সত্য রাসূল, তার। ইবন কাসীরের ব্যাখ্যায়, এ এমন প্রমাণ যা তুমি দাঁড় করাবে সবকিছুর উপর তোমার ক্ষমতার, আর আমার দোয়া কবুলের, যাতে তোমার কাছ থেকে যা পৌঁছে দিই তাতে তারা আমাকে বিশ্বাস করে। মুয়াসসার এগুলো একসঙ্গে বলে: তোমার একত্ব আর আমার নবুওয়াতের সত্যতার নিদর্শন ও প্রমাণ।"
          },
          {
            "en": "Then wa-rzuqna, and provide for us. Ibn Kathir: provision from You, wholesome, without labour or strain. At-Tabari explains the closing praise, wa anta khayru r-raziqin, as: You are the best of those who give and the most generous of those who bestow, because no reminder of favour and no grudging enters His giving. As-Sa'di sums the prayer up as asking two goods at once: a good of religion, that the table be a lasting sign, and a good of this world, that it be provision.",
            "bn": "তারপর ওয়ারযুকনা: আর আমাদের রিযিক দাও। ইবন কাসীর বলেন, তোমার কাছ থেকে তৃপ্তিকর রিযিক, যাতে খাটুনি নেই, কষ্টও নেই। শেষের প্রশংসা, ওয়া আনতা খাইরুর রাযিকীন, তাবারী ব্যাখ্যা করেন এভাবে: যারা দেয় তাদের মধ্যে তুমিই সেরা, অনুগ্রহকারীদের মধ্যে সবচেয়ে উদার। কারণ তাঁর দানে খোঁটা নেই, কার্পণ্যের ছোঁয়াও নেই। সা'দী পুরো দোয়াটাকে দেখেন একসঙ্গে দুই কল্যাণের চাওয়া হিসেবে। একটা দ্বীনের কল্যাণ, দস্তরখান হবে স্থায়ী নিদর্শন। আরেকটা দুনিয়ার কল্যাণ, তা হবে রিযিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Did the Table Descend",
          "bn": "দস্তরখান কি নেমেছিল"
        },
        "p": [
          {
            "en": "5:115 gives Allah's answer: I will send it down to you; and whoever among you disbelieves afterwards, I will punish him with a punishment I have not given anyone in the worlds. Whether the table then actually came down is a question on which the early commentators differed, and at-Tabari records both sides. Some said it came down and the people ate from it, and that it was later lifted because of things they did. Others said Allah sent no table down to the Children of Israel at all.",
            "bn": "৫:১১৫ আয়াতে আল্লাহর জবাব: আমি তা তোমাদের কাছে নামাব। এরপর তোমাদের কেউ কুফরি করলে তাকে এমন শাস্তি দেব, যা জগতের আর কাউকে দিইনি। দস্তরখান তারপর সত্যিই নেমেছিল কি না, এ নিয়ে প্রথম যুগের মুফাসসিরদের মধ্যে মতভেদ ছিল। তাবারী দুই পক্ষের কথাই এনেছেন। একদল বলেন, তা নেমেছিল, লোকেরা খেয়েছিল, পরে তাদের কিছু কাজের কারণে তুলে নেওয়া হয়। আরেকদল বলেন, বনী ইসরাঈলের উপর আল্লাহ কোনো দস্তরখান নামাননি।"
          },
          {
            "en": "Those who denied it explained it differently. Mujahid, in at-Tabari's report, called it a parable Allah struck for His creation, forbidding them to ask prophets for signs; nothing was sent down. Al-Hasan said that when they heard the words whoever disbelieves afterwards, they replied that they had no need of it, and so it did not come down. Ibn Kathir calls the chains to Mujahid and al-Hasan sound, and adds that their view may draw support from the fact that the Christians do not know the story of the table and it is not in their book.",
            "bn": "যাঁরা অস্বীকার করেন, তাঁরা ব্যাখ্যা দেন ভিন্ন ভিন্নভাবে। তাবারীর বর্ণনায় মুজাহিদ বলেন, এটা আল্লাহর দেওয়া একটা দৃষ্টান্ত। এর মাধ্যমে তিনি সৃষ্টিকে নবীদের কাছে নিদর্শন দাবি করতে নিষেধ করেছেন, আসলে কিছুই নামেনি। হাসান বলেন, যখন তাদের শোনানো হলো, এরপর যে কুফরি করবে, তারা বলল, আমাদের এর দরকার নেই। ফলে তা আর নামেনি। ইবন কাসীর বলেন, মুজাহিদ ও হাসান পর্যন্ত সনদগুলো সহীহ। তিনি আরও বলেন, তাঁদের মতের পক্ষে একটা সমর্থন থাকতে পারে, কারণ খ্রিস্টানরা দস্তরখানের এ ঘটনা জানে না, তাদের কিতাবেও এটা নেই।"
          },
          {
            "en": "Against this, at-Tabari holds that it did come down, and his reason is the promise itself. Allah does not break His word, he argues; if He could say I will send it down and then not do so, the threat joined to that promise would have no reality either. Ibn Kathir reports that the majority hold it came down, that at-Tabari chose this, and calls it, Allah knows best, the correct view. Al-Qurtubi also sides with the majority and calls the other two views mistaken. The verse records the promise, and the commentators remain divided over what followed it.",
            "bn": "এর বিপরীতে তাবারীর মত, দস্তরখান নেমেছিল। তাঁর যুক্তি খোদ প্রতিশ্রুতিটাই। আল্লাহ কথার খেলাপ করেন না। তিনি যদি বলতে পারেন, আমি নামাব, আর তারপর না নামান, তাহলে সেই প্রতিশ্রুতির সঙ্গে জোড়া সতর্কবাণীরও কোনো বাস্তবতা থাকে না। ইবন কাসীর জানান, জুমহুর বা অধিকাংশ আলেমের মত হলো তা নেমেছিল, তাবারীও এটাই বেছে নিয়েছেন। ইবন কাসীর নিজেও বলেন, আল্লাহই ভালো জানেন, এটাই সঠিক। কুরতুবীও জুমহুরের পক্ষে, অন্য দুই মতকে তিনি ভুল বলেন। আয়াত প্রতিশ্রুতিটুকু জানায়। এরপর কী ঘটেছিল, সে প্রশ্নে মুফাসসিররা বিভক্তই থেকে গেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Laid on It",
          "bn": "বর্ণনায় দস্তরখানে কী ছিল"
        },
        "p": [
          {
            "en": "On what the table carried, the reports collected by at-Tabari do not agree. Abu Abd ar-Rahman as-Sulami: bread and fish. Ishaq ibn Abdullah: seven loaves and seven fish, and when some stole from it, saying it might not come down tomorrow, it was lifted. Qatada, who opens with it was mentioned to us: fruit from the fruits of Paradise. Maysara and Zadhan: hands reached on it for every food except meat. Wahb ibn Munabbih: a barley loaf and some fish, blessed until all had eaten.",
            "bn": "দস্তরখানে কী ছিল, তাবারীর সংকলিত বর্ণনাগুলো এ বিষয়ে একমত নয়। আবু আবদির রহমান সুলামী বলেন, রুটি আর মাছ। ইসহাক ইবন আবদিল্লাহ বলেন, সাতটি রুটি আর সাতটি মাছ। কেউ কেউ কাল হয়তো নামবে না ভেবে তা থেকে চুরি করলে দস্তরখান তুলে নেওয়া হয়। কাতাদা শুরু করেন, আমাদের কাছে বলা হয়েছে, বলে, তারপর বলেন জান্নাতের ফলের কথা। মায়সারা ও যাযান বলেন, গোশত ছাড়া সব খাবারের দিকে সেখানে হাত বাড়ত। ওয়াহব ইবন মুনাব্বিহ বলেন, যবের একটি রুটি আর কয়েকটি মাছ, যাতে বরকত দেওয়া হয়, সবাই খেয়ে শেষ করা পর্যন্ত।"
          },
          {
            "en": "One report carries the Prophet's ﷺ name. At-Tirmidhi (3061) records from Ammar ibn Yasir that the Messenger of Allah ﷺ said: \"The Ma'idah was sent down from the heaven, bread and meat, and they were commanded not to betray and not to store up for the next day; but they betrayed, stored up and put away for the next day, and they were transformed into apes and pigs.\" At-Tirmidhi calls it gharib, says others narrated it as Ammar's own words, judges that version more correct, and knows no basis for it as the Prophet's word. No sound hadith, then, is attached to this verse.",
            "bn": "একটি বর্ণনায় নবী ﷺ-এর নাম আছে। তিরমিযী (৩০৬১) আম্মার ইবন ইয়াসির (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"মায়িদা আসমান থেকে নাযিল হয়েছিল রুটি ও গোশত নিয়ে। তাদের আদেশ দেওয়া হয়েছিল, খেয়ানত করবে না, পরের দিনের জন্য জমিয়ে রাখবে না। কিন্তু তারা খেয়ানত করল, জমাল, পরের দিনের জন্য তুলে রাখল। ফলে তাদের বানর ও শূকরে রূপান্তরিত করা হলো।\" তিরমিযী নিজেই একে গরীব বলেন। তিনি জানান, অন্যরা এটাকে আম্মারের নিজের কথা হিসেবে বর্ণনা করেছেন, সেটাই অধিক সহীহ, আর নবীর বাণী হিসেবে এর কোনো ভিত্তি তাঁর জানা নেই। কাজেই এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই।"
          },
          {
            "en": "At-Tabari closes the question himself. The right thing to say, he writes, is that there was food on it. It may have been fish and bread; it may have been fruit of Paradise. Knowing it brings no benefit and not knowing it does no harm, so long as the reciter affirms what the plain wording bears. Ibn Kathir calls one long composite account, through Wahb ibn Munabbih from Salman, very strange. These reports describe one people in one past episode, as the text describes them, and license nothing against any living person or community.",
            "bn": "তাবারী নিজেই প্রশ্নটার ইতি টানেন। তাঁর মতে সঠিক কথা এটুকু যে, তাতে খাবার ছিল। হতে পারে মাছ আর রুটি, হতে পারে জান্নাতের ফল। এটা জানায় কোনো লাভ নেই, না জানায় কোনো ক্ষতিও নেই, যদি তিলাওয়াতকারী আয়াতের প্রকাশ্য ভাষা যা বহন করে তা মেনে নেয়। ওয়াহব ইবন মুনাব্বিহের মাধ্যমে সালমান থেকে আসা একটি দীর্ঘ জোড়াতালির বর্ণনাকে ইবন কাসীর অত্যন্ত গরীব বলেন। এসব বর্ণনা অতীতের একটি ঘটনায় একটি জনগোষ্ঠীর কথা বলে, পাঠ যেমন বলে ঠিক ততটুকুই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Praying for Those Not Yet Born",
          "bn": "যারা এখনো আসেনি তাদের জন্য দোয়া"
        },
        "p": [
          {
            "en": "The commentators also draw a caution from the passage. Ibn Kathir paraphrases the reply in 5:112 as: fear Allah, and do not ask for this, for it may become a trial for you; rely on Allah for your provision. Ma'arif al-Qur'an reads it as teaching that a believer should not test his Lord with such demands but seek provision through the means appointed for it, and draws from 5:115 that the more extraordinary a blessing, the greater the gratitude it asks. A prayer can be bold and still carry that weight.",
            "bn": "মুফাসসিররা এই অংশ থেকে একটা সতর্কতাও বের করেন। ৫:১১২ আয়াতের জবাবকে ইবন কাসীর এভাবে খুলে বলেন: আল্লাহকে ভয় করো, এটা চেয়ো না, হয়তো এটাই তোমাদের জন্য পরীক্ষা হয়ে দাঁড়াবে। রিযিকের ব্যাপারে আল্লাহর উপর ভরসা রাখো। মাআরিফুল কুরআনের শিক্ষা, মুমিন এমন দাবি তুলে রবকে পরীক্ষা করবে না, রিযিক খুঁজবে তার জন্য নির্ধারিত উপায়ে। ৫:১১৫ থেকে সে আরও বের করে: নিয়ামত যত অসাধারণ, শোকরের দাবিও তত বেশি। দোয়া সাহসী হতেই পারে, তবু এই দায়ের ভার তার সঙ্গে থাকে।"
          },
          {
            "en": "Read whole, the prayer teaches a posture: it calls on Allah twice before asking, puts the sign before the food, and ends by praising the Giver. What stays longest is the phrase for the first of us and the last of us. Isa (AS) asked on behalf of those who would come after, and asked for something they could keep. The verse suggests a further question to bring to every prayer. Is there in this request anything that could be kept, a day remembered or a gift thanked for, by those who come after me?",
            "bn": "পুরো দোয়াটা পড়লে চাওয়ার একটা ভঙ্গি শেখা যায়। চাওয়ার আগে আল্লাহকে দুবার ডাকে, খাবারের আগে চায় নিদর্শন, আর শেষ করে দাতার প্রশংসা দিয়ে। তবে মনে সবচেয়ে বেশি থেকে যায় একটা কথা: আমাদের প্রথম ও শেষ সবার জন্য। ঈসা (আঃ) দোয়া করেছিলেন পরে যারা আসবে তাদের হয়েও। আর চেয়েছিলেন এমন কিছু, যা তারা ধরে রাখতে পারবে। আয়াতটি প্রতিটি দোয়ার সঙ্গে আরেকটা প্রশ্ন জুড়ে দিতে শেখায়। এই চাওয়ার মধ্যে কি এমন কিছু আছে, যা আমার পরে যারা আসবে তারা ধরে রাখতে পারবে, মনে রাখার মতো একটা দিন, কিংবা শোকর করার মতো একটা দান?"
          }
        ]
      }
    ]
  },
  "5:116": {
    "sections": [
      {
        "h": {
          "en": "A Question Before the Assembly",
          "bn": "সমবেত সবার সামনে প্রশ্ন"
        },
        "p": [
          {
            "en": "This verse sits inside the scene that closes Surah al-Ma'idah. 5:109 opens it: the Day Allah gathers the messengers and asks what response they received. 5:110 turns to Isa (AS) and counts the favours given to him and to his mother, and 5:112 to 5:115 recall the table from heaven. Now comes the question itself: O Isa son of Maryam, did you say to the people, take me and my mother as two gods besides Allah? His answer begins at once, in the same verse.",
            "bn": "সূরা মায়িদা যে দৃশ্য দিয়ে শেষ হয়, এ আয়াত তারই ভেতরে। দৃশ্যের শুরু ৫:১০৯ আয়াতে: যেদিন আল্লাহ রাসূলদের একত্র করবেন আর জিজ্ঞেস করবেন, তোমরা কী জবাব পেয়েছিলে। ৫:১১০ আয়াতে কথা ফেরে ঈসা (আঃ)-এর দিকে, তাঁকে আর তাঁর মাকে দেওয়া নিয়ামতগুলো একে একে গোনা হয়। ৫:১১২ থেকে ৫:১১৫ আয়াতে আসে আসমানি খাঞ্চার কথা। এবার আসে মূল প্রশ্ন: হে মারইয়ামের পুত্র ঈসা, তুমি কি লোকদের বলেছিলে, আল্লাহকে ছেড়ে আমাকে আর আমার মাকে দুই ইলাহ বানিয়ে নাও? তাঁর জবাব শুরু হয় সঙ্গে সঙ্গে, এই আয়াতেই।"
          },
          {
            "en": "Ibn Kathir reads it as Allah addressing His servant and messenger on the Day of Resurrection, in the presence of those who took him and his mother as gods besides Allah. He calls it a threat to the Christians and a rebuke delivered ala ru'us al-ashhad, before the heads of all the witnesses, and says Qatada and others held this. As-Sa'di calls it a rebuke to those who said that Allah is the third of three, the very words 5:73 condemns, and says that Isa (AS) then declares himself free of it.",
            "bn": "ইবন কাসীরের পাঠে, কিয়ামতের দিন আল্লাহ তাঁর বান্দা ও রাসূলকে এ কথা বলবেন তাদের সামনে, যারা তাঁকে আর তাঁর মাকে আল্লাহকে ছেড়ে ইলাহ বানিয়েছিল। তিনি একে বলেন নাসারাদের প্রতি হুমকি, আর 'আলা রুউসিল আশহাদ', অর্থাৎ সব সাক্ষীর চোখের সামনে ভর্ৎসনা। তিনি জানান, কাতাদা ও অন্যরা এ মত দিয়েছেন। সা'দী একে বলেন তাদের প্রতি ভর্ৎসনা, যারা বলেছিল আল্লাহ তিনজনের তৃতীয়জন। ঠিক এই কথাটাকেই ৫:৭৩ আয়াত কুফরি বলেছে। সা'দীর ভাষায়, এরপর ঈসা (আঃ) এ কথা থেকে নিজেকে মুক্ত ঘোষণা করেন।"
          },
          {
            "en": "Notice how the verse ends. Isa (AS) closes his reply with innaka anta allamu l-ghuyub, it is You who are the Knower of the unseen. Those are the exact words the gathered messengers speak in 5:109, after saying they have no knowledge. None of the commentaries consulted for this verse reports an occasion of revelation for it; its force comes from where it stands in the scene.",
            "bn": "আয়াতের শেষটা খেয়াল করুন। ঈসা (আঃ) জবাব শেষ করেন 'ইন্নাকা আনতা আল্লামুল গুয়ূব' বলে: নিশ্চয়ই আপনিই অদৃশ্যের সব খবর জানেন। ৫:১০৯ আয়াতে সমবেত রাসূলরাও 'আমাদের কোনো জ্ঞান নেই' বলার পর হুবহু এই কথাগুলোই বলেন। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতে শানে নুযূলের উল্লেখ নেই। আয়াতের শক্তি আসে দৃশ্যের ভেতরে তার অবস্থান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Question Is Put",
          "bn": "প্রশ্নটা কখন করা হবে"
        },
        "p": [
          {
            "en": "The commentators differ over when this is said. Al-Qurtubi reports that Qatada, Ibn Jurayj and most commentators place it on the Day of Resurrection, while as-Suddi and Qutrub say Allah said it when He raised Isa (AS) to heaven and the Christians said what they said. At-Tabari records as-Suddi's report in full: when Allah raised him, they made their claim and said Isa had commanded it, so Allah asked him. He also records Qatada answering the question of when with 5:119: do you not see He says, this is the Day the truthful benefit?",
            "bn": "এ কথা কখন বলা হবে, তা নিয়ে মুফাসসিরদের মতভেদ আছে। কুরতুবী জানান, কাতাদা, ইবন জুরাইজ আর অধিকাংশ মুফাসসির একে কিয়ামতের দিনের ঘটনা বলেন। অন্যদিকে সুদ্দী ও কুতরুবের মতে আল্লাহ এ কথা বলেছিলেন ঈসা (আঃ)-কে আসমানে তুলে নেওয়ার সময়, যখন নাসারারা তাঁর সম্পর্কে যা বলার বলেছিল। তাবারী সুদ্দীর বর্ণনাটি পুরো এনেছেন: আল্লাহ তাঁকে তুলে নিলে তারা ওই দাবি করল আর বলল, ঈসাই তাদের এ আদেশ দিয়েছেন। তাই আল্লাহ তাঁকে জিজ্ঞেস করলেন। কখন, এ প্রশ্নের জবাবে কাতাদা ৫:১১৯ আয়াত টেনেছেন, সেটাও তাবারী এনেছেন: দেখছ না, তিনি বলছেন, এটা সেই দিন যেদিন সত্যবাদীদের সত্য কাজে আসবে?"
          },
          {
            "en": "At-Tabari judged as-Suddi's view the more correct, for two reasons. In common Arab usage, idh goes with the past. And neither Isa (AS) nor any prophet doubted that Allah does not forgive anyone who dies in shirk, so it is hard to picture him saying in the Hereafter, if You forgive them, as 5:118 has it. Ibn Kathir answers that both proofs are open to question: much of the Day is told in the past tense to show that it is certain, and if You punish them is a disavowal that leaves the matter to Allah's will. A condition, he says, does not require that it happen.",
            "bn": "তাবারী নিজে সুদ্দীর মতকেই বেশি সঠিক মনে করেছেন, দুটি কারণে। প্রথমত, আরবদের প্রচলিত ভাষায় 'ইয' সাধারণত অতীতের সঙ্গেই আসে। দ্বিতীয়ত, শিরক নিয়ে মারা যাওয়া মানুষকে আল্লাহ ক্ষমা করেন না, এ ব্যাপারে ঈসা (আঃ) বা অন্য কোনো নবীর মনে সন্দেহ ছিল না। তাই আখিরাতে তিনি বলবেন 'আপনি যদি তাদের ক্ষমা করেন', যেমনটা ৫:১১৮ আয়াতে আছে, তা ভাবা কঠিন। ইবন কাসীর জবাব দেন, দুটি যুক্তিই প্রশ্নসাপেক্ষ। কিয়ামতের অনেক বিষয়ই অতীত কালে বলা হয়েছে, যেন বোঝা যায় তা নিশ্চিত ঘটবে। আর 'আপনি যদি তাদের শাস্তি দেন' কথাটা আসলে তাদের থেকে দায়মুক্তি, বিষয়টা আল্লাহর ইচ্ছার কাছে সোপর্দ করা। তাঁর মতে শর্ত জুড়ে দিলেই সেটা ঘটা জরুরি হয় না।"
          },
          {
            "en": "Ibn Kathir calls Qatada's view the more apparent. Al-Qurtubi calls it the more correct, pointing to 5:109 before the verse and 5:119 after it, and al-Baghawi gives the majority the same two verses as evidence. Both read idh here as idha, a when that looks ahead, as in 34:51, wa law tara idh fazi'u, if you could see when they are terrified. Al-Qurtubi adds 7:50, where the people of the Fire call out in the past tense. Al-Baghawi explains that the Resurrection, though it has not yet come, is as though it had, because it is coming without doubt.",
            "bn": "ইবন কাসীর কাতাদার মতকেই বেশি স্পষ্ট বলেছেন। কুরতুবী একে বলেছেন বেশি সঠিক, প্রমাণ হিসেবে দেখিয়েছেন আগের ৫:১০৯ আর পরের ৫:১১৯ আয়াত। বাগাভীও অধিকাংশের পক্ষে এই দুটি আয়াতকেই প্রমাণ হিসেবে আনেন। দুজনেই এখানে 'ইয'-কে পড়েন 'ইযা' অর্থে, অর্থাৎ সামনের দিকে তাকানো 'যখন'। যেমন ৩৪:৫১ আয়াতে: ওয়া লাও তারা ইয ফাযিউ, আপনি যদি দেখতেন যখন তারা আতঙ্কিত হবে। কুরতুবী সঙ্গে আনেন ৭:৫০ আয়াত, যেখানে জাহান্নামবাসীদের ডাক অতীত কালে বলা। বাগাভী ব্যাখ্যা করেন, কিয়ামত এখনো না এলেও তা যেন এসেই গেছে, কারণ তার আসা নিশ্চিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked by the One Who Knows",
          "bn": "যিনি জানেন, তিনিই জিজ্ঞেস করেন"
        },
        "p": [
          {
            "en": "The sentence has the shape of a question, but al-Qurtubi says it is not a request for information. Allah knew Isa (AS) had never said it. Al-Qurtubi gives two explanations. In the first, it is a rebuke to those who claimed this of him, so that his denial, coming after the question, refutes them more eloquently and shames them more sharply. In the second, it is meant to let him know that his people changed after him and claimed of him what he never said.",
            "bn": "বাক্যটার চেহারা প্রশ্নের, কিন্তু কুরতুবী বলেন, এ প্রশ্ন কিছু জানতে চাওয়ার জন্য নয়। ঈসা (আঃ) যে এমন কথা কখনো বলেননি, আল্লাহ তা জানতেন। কুরতুবী এর দুটি ব্যাখ্যা দেন। প্রথম ব্যাখ্যায়, যারা তাঁর নামে এ দাবি করেছে, এটা তাদের প্রতি ভর্ৎসনা। প্রশ্নের পরে তাঁর অস্বীকার এলে তাদের মিথ্যা আরও জোরালোভাবে ধরা পড়ে, ভর্ৎসনাও হয় আরও কঠিন। দ্বিতীয় ব্যাখ্যায়, প্রশ্নের উদ্দেশ্য তাঁকে জানানো যে তাঁর পরে তাঁর কওম বদলে গেছে, আর তাঁর নামে এমন কথা চালিয়েছে যা তিনি বলেননি।"
          },
          {
            "en": "Al-Baghawi puts the first explanation in an everyday image: a man asks another, did you do such-and-such, about something he knows the other never did, to announce how grave it is, not to find out. He adds that Allah willed for Isa (AS) to affirm his own servanthood so that his people would hear it and their lie against him would be laid bare. At-Tabari records Ibn Jurayj in the same spirit: the people are listening, Isa answers and affirms his servanthood, and those who said things about him learn that they spoke falsehood.",
            "bn": "প্রথম ব্যাখ্যাটা বাগাভী বোঝান রোজকার এক ছবি দিয়ে। কেউ আরেকজনকে জিজ্ঞেস করে, তুমি কি অমুক কাজটা করেছ? অথচ সে জানে লোকটা কাজটা করেনি। উদ্দেশ্য জানা নয়, কাজটা কত গুরুতর তা ঘোষণা করা। বাগাভী আরও বলেন, আল্লাহ চেয়েছেন ঈসা (আঃ) নিজের মুখে নিজের বান্দা হওয়ার স্বীকৃতি দিন, যেন তাঁর কওম তা শোনে আর তাঁর নামে তাদের মিথ্যা প্রকাশ হয়ে যায়। তাবারী একই সুরে ইবন জুরাইজের কথা এনেছেন: লোকেরা শুনছে, ঈসা জবাব দিচ্ছেন আর নিজের বান্দা হওয়া স্বীকার করছেন। ফলে যারা তাঁর সম্পর্কে নানা কথা বলত, তারা বুঝে যায় তাদের কথা ছিল বাতিল।"
          },
          {
            "en": "At-Tabari, holding the earlier timing, offers two readings of the purpose. It may be a warning to Isa (AS) against such a saying, in the way a person asks did you do this of a deed he regards as enormous. Or it may inform Isa (AS) that the people he left had broken his covenant and changed their religion after him. Ma'arif al-Qur'an, citing Ibn Kathir, puts the point plainly: He who asks knows everything, and the aim is to admonish those who take him as god, by letting them hear him confess his servanthood.",
            "bn": "তাবারী যেহেতু আগের সময়টার পক্ষে, তিনি প্রশ্নের উদ্দেশ্যের দুটি সম্ভাব্য পাঠ দেন। হতে পারে এটা ঈসা (আঃ)-কে এমন কথা বলা থেকে সতর্ক করা, যেমন কোনো কাজকে ভয়ানক মনে করলে মানুষ জিজ্ঞেস করে, তুমি কি এটা করেছ? আবার হতে পারে ঈসা (আঃ)-কে জানানো যে, যে কওমকে তিনি রেখে গিয়েছিলেন তারা তাঁর অঙ্গীকার ভেঙেছে, তাঁর পরে নিজেদের দ্বীন বদলে ফেলেছে। মাআরিফুল কুরআন ইবন কাসীরের বরাতে কথাটা সোজা করে বলে: যিনি জিজ্ঞেস করছেন তিনি সবই জানেন। উদ্দেশ্য হলো, যারা তাঁকে ইলাহ বানিয়েছে তাদের সতর্ক করা, তাদের নিজের কানে তাঁর বান্দা হওয়ার স্বীকারোক্তি শুনিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Him and His Mother",
          "bn": "তিনি আর তাঁর মা"
        },
        "p": [
          {
            "en": "Ilahayn is a dual: two gods. At-Tabari glosses it as two objects of worship, whom you worship besides Allah, and the Muyassar uses the same word, ma'budayn. Al-Qurtubi raises the obvious objection himself: the Christians did not take Maryam as a god, so how can this be said of them? The answer he records is that they said she did not give birth to a human being but to a god. It followed from their own words that she stood, through being part of him, where her son stood, and so they became like those who say it.",
            "bn": "'ইলাহাইন' দ্বিবচন: দুই ইলাহ। তাবারী এর ব্যাখ্যা করেন দুই মাবুদ হিসেবে, আল্লাহকে ছেড়ে যাদের ইবাদত করা হয়। মুয়াসসারও একই শব্দ ব্যবহার করে: 'মাবুদাইন'। কুরতুবী নিজেই আপত্তিটা তোলেন: নাসারারা তো মারইয়ামকে ইলাহ বানায়নি, তাহলে তাদের সম্পর্কে এ কথা কেন? যে জবাব তিনি আনেন তা এই: তারা বলত, তিনি কোনো মানুষ জন্ম দেননি, জন্ম দিয়েছেন এক ইলাহ। নিজেদের এই কথা থেকেই তাদের ওপর এসে পড়ে যে, ছেলের অংশ বহন করার কারণে মাও ছেলের জায়গায় দাঁড়ান। এভাবে তারা হয়ে যায় সেই কথা বলনেওয়ালাদের মতো।"
          },
          {
            "en": "The Qur'an's own words about Maryam stand beside this. 5:110 names a favour given to Isa and to his mother together, and 5:75 calls her a woman of truth and adds that the two of them used to eat food. The honour is real, and it is the honour of a servant. At-Tabari puts it into Isa's reply: I am a created servant, and my mother is Your bondwoman, so how could a servant and a bondwoman lay claim to lordship? The commentators cited here go no further than this, and neither will this article.",
            "bn": "মারইয়াম সম্পর্কে কুরআনের নিজের কথাগুলোও এখানে পাশে রাখা দরকার। ৫:১১০ আয়াতে ঈসা ও তাঁর মা দুজনকে একসঙ্গে দেওয়া নিয়ামতের কথা আছে। ৫:৭৫ আয়াত তাঁকে বলেছে সত্যনিষ্ঠ নারী, আর যোগ করেছে, তাঁরা দুজনেই খাবার খেতেন। সম্মান সত্যিই আছে, তবে তা বান্দার সম্মান। তাবারী কথাটা ঈসা (আঃ)-এর জবাবের ভেতরে রাখেন: আমি সৃষ্ট এক বান্দা, আমার মা আপনার এক বাঁদি। বান্দা আর বাঁদি কী করে রব হওয়ার দাবি তুলবে? এখানে উল্লিখিত মুফাসসিররা এর বেশি দূর যান না, এই লেখাও যাবে না।"
          },
          {
            "en": "This needs saying plainly. The verse describes a question Allah puts on the Day to one prophet about a claim made in his name, and it ends with his own answer. It teaches the reader what to hold about Allah and about Isa (AS). It licenses no contempt, hostility or harm toward any living person or community, and it hands no one the verdict that belongs to Allah alone. In 5:118 Isa (AS) himself leaves the outcome with Allah: if You punish them they are Your servants, and if You forgive them, You are the Mighty, the Wise.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে, সেদিন আল্লাহ একজন নবীকে তাঁর নামে চালানো এক দাবি নিয়ে প্রশ্ন করবেন, আর আয়াত শেষ হয় নবীর নিজের জবাবে। পাঠক এখান থেকে শেখেন আল্লাহ সম্পর্কে আর ঈসা (আঃ) সম্পর্কে কী বিশ্বাস রাখতে হবে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের প্রতি অবজ্ঞা, শত্রুতা বা ক্ষতির কোনো অনুমতি এ আয়াত দেয় না। যে রায় কেবল আল্লাহর, তা কারও হাতে তুলেও দেয় না। ৫:১১৮ আয়াতে ঈসা (আঃ) নিজেই ফয়সালা আল্লাহর কাছে রেখে দেন: আপনি যদি তাদের শাস্তি দেন, তারা তো আপনারই বান্দা, আর যদি ক্ষমা করেন, আপনিই মহাপরাক্রমশালী, প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Before the Reply",
          "bn": "জবাবের আগে পবিত্রতার ঘোষণা"
        },
        "p": [
          {
            "en": "Before answering, Isa (AS) says subhanak, glory be to You. Al-Qurtubi gives two reasons for that order: to declare Allah free of what had been ascribed to Him, and out of humility before His might and fear of His power. Then ma yakunu li an aqula ma laysa li bi-haqq. Al-Qurtubi reads it as, it is not for me to claim for myself what is not my right: I have a Lord and am no Lord; I worship and am not worshipped. As-Sa'di widens it: no created being, not the angels brought near nor the messengers, has any right to divinity.",
            "bn": "জবাব দেওয়ার আগে ঈসা (আঃ) বলেন 'সুবহানাকা', পবিত্র আপনি। কুরতুবী এই ক্রমের দুটি কারণ বলেন: যা আল্লাহর দিকে আরোপ করা হয়েছে তা থেকে তাঁর পবিত্রতা ঘোষণা, আর তাঁর ইজ্জতের সামনে বিনয় ও তাঁর পরাক্রমের ভয়। তারপর: মা ইয়াকূনু লী আন আকূলা মা লাইসা লী বিহাক্ক। কুরতুবীর পাঠে এর অর্থ, যা আমার হক নয় তা নিজের জন্য দাবি করা আমার কাজ নয়। আমি প্রতিপালিত, রব নই। আমি ইবাদতকারী, মাবুদ নই। সা'দী পরিধিটা বাড়িয়ে দেন: কোনো সৃষ্টির, না নৈকট্যপ্রাপ্ত ফেরেশতার, না প্রেরিত রাসূলের, ইলাহ হওয়ার কোনো হক নেই।"
          },
          {
            "en": "At-Tirmidhi records from Abu Hurayrah: \"Isa was taught his argument, Allah taught him regarding His saying: And when Allah will say: O Isa, son of Maryam! Did you say unto men, worship me and my mother as two gods besides Allah?\" Abu Hurayrah narrated from the Messenger of Allah ﷺ: \"So Allah taught him: Glory be to You! It was not for me to say what I had no right to say. The entire verse.\" At-Tirmidhi (3062) grades it hasan sahih. Ibn Kathir calls the reply a divine enabling toward courtesy in the complete answer.",
            "bn": "তিরমিযী আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন: \"ঈসাকে তাঁর যুক্তি শিখিয়ে দেওয়া হয়েছে, আল্লাহ তাঁকে শিখিয়েছেন তাঁর এই বাণীর ব্যাপারে: আর যখন আল্লাহ বলবেন, হে মারইয়ামের পুত্র ঈসা! তুমি কি লোকদের বলেছিলে, আল্লাহকে ছেড়ে আমাকে আর আমার মাকে দুই ইলাহ বানিয়ে নাও?\" আবু হুরাইরা (রাঃ) রাসূলুল্লাহ ﷺ থেকে বর্ণনা করেছেন: \"তখন আল্লাহ তাঁকে শিখিয়ে দিলেন: পবিত্র আপনি! যা বলার হক আমার নেই, তা বলা আমার কাজ নয়। পুরো আয়াতটি।\" তিরমিযী (৩০৬২) একে হাসান সহীহ বলেছেন। ইবন কাসীর এ জবাবকে বলেন আল্লাহর দেওয়া তাওফীক, যেন জবাবটা হয় পূর্ণ আদবের।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Handed Back",
          "bn": "জ্ঞান ফিরিয়ে দেওয়া হলো তাঁর কাছে"
        },
        "p": [
          {
            "en": "In kuntu qultuhu fa-qad alimtah: if I had said it, You would have known it. As-Sa'di sees in this the perfection of his courtesy. He did not say, I said nothing of the kind. He spoke words that rule out of himself any saying at odds with his noble station and show it to be impossible, then declared his Lord wholly free of it and returned the knowledge to the Knower of the unseen and the seen. At-Tabari paraphrases: nothing is hidden from You, and You know I neither said it nor commanded it.",
            "bn": "ইন কুনতু কুলতুহু ফাকাদ আলিমতাহ: যদি আমি তা বলে থাকতাম, আপনি তো জানতেনই। সা'দী এখানে দেখেন তাঁর আদবের পূর্ণতা। তিনি বলেননি, আমি এমন কিছুই বলিনি। বরং এমন কথা বলেছেন যা তাঁর মর্যাদার সঙ্গে বেমানান যেকোনো উক্তিকে নিজের থেকে দূরে সরিয়ে দেয়, আর দেখিয়ে দেয় যে তা অসম্ভব। তারপর রবের পূর্ণ পবিত্রতা ঘোষণা করেছেন, আর জ্ঞান ফিরিয়ে দিয়েছেন তাঁর কাছে, যিনি গোপন ও প্রকাশ্য সব জানেন। তাবারীর ভাষ্যে: আপনার কাছে কিছুই গোপন নয়, আপনি জানেন আমি এ কথা বলিনি, তাদের আদেশও দিইনি।"
          },
          {
            "en": "Then ta'lamu ma fi nafsi wa la a'lamu ma fi nafsik. At-Tabari explains: You know what my self concealed and never voiced or showed in my limbs, so how much more what I did voice; and I do not know what You have kept from me, for I know only what You have taught me. Al-Baghawi relays from Ibn Abbas, You know my unseen and I do not know Yours, and from az-Zajjaj that nafs here means the whole reality of a thing. Al-Qurtubi lists several such readings and judges them close in meaning.",
            "bn": "তারপর: তা'লামু মা ফী নাফসী ওয়ালা আ'লামু মা ফী নাফসিক। তাবারী বুঝিয়ে বলেন: আমার মন যা লুকিয়ে রেখেছে, মুখে আনেনি, অঙ্গপ্রত্যঙ্গেও প্রকাশ করেনি, তাও আপনি জানেন। তাহলে যা মুখে বলেছি তা তো আরও ভালো জানবেন। আর আপনি যা আমার কাছ থেকে আড়াল রেখেছেন, তা আমি জানি না। আমি তো ততটুকুই জানি, যতটুকু আপনি শিখিয়েছেন। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন: আপনি আমার অদৃশ্য জানেন, আমি আপনার অদৃশ্য জানি না। আর যাজ্জাজ থেকে আনেন, এখানে 'নাফস' মানে কোনো কিছুর পুরো হাকীকত। কুরতুবী এমন কয়েকটি পাঠ তুলে ধরে বলেন, এগুলোর অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply Runs On",
          "bn": "জবাব এখানেই থামে না"
        },
        "p": [
          {
            "en": "His reply does not stop at this verse. In 5:117 he says he told them only what he was commanded, worship Allah, my Lord and your Lord, and that he was a witness over them while he was among them. 5:118 leaves them to Allah's punishment or forgiveness, and 5:119 gives Allah's word on the Day. Earlier in the surah, 5:72 has already put the same sentence in his mouth: O Children of Israel, worship Allah, my Lord and your Lord. What he will say then is what he said before.",
            "bn": "তাঁর জবাব এ আয়াতে থেমে যায় না। ৫:১১৭ আয়াতে তিনি বলেন, আপনি যা আদেশ করেছিলেন তার বাইরে আমি তাদের কিছুই বলিনি: আল্লাহর ইবাদত করো, যিনি আমার রব, তোমাদেরও রব। আর যতদিন তাদের মাঝে ছিলাম, তাদের ওপর সাক্ষী ছিলাম। ৫:১১৮ আয়াতে তিনি তাদের ছেড়ে দেন আল্লাহর শাস্তি বা ক্ষমার কাছে, আর ৫:১১৯ আয়াতে আসে সেদিন আল্লাহর কথা। সূরার আগের দিকে ৫:৭২ আয়াতও তাঁর মুখে ঠিক এই বাক্য রেখেছে: হে বনী ইসরাঈল, আল্লাহর ইবাদত করো, যিনি আমার রব, তোমাদেরও রব। সেদিন তিনি যা বলবেন, তা আগেই বলে গেছেন।"
          },
          {
            "en": "Al-Bukhari (4625) records a sermon in which the Prophet ﷺ says he will answer on the Day as the righteous servant answered, and recites 5:117; that hadith belongs with the next verse. Ibn Kathir also relays, through Ibn Asakir, a longer narration raised to the Prophet ﷺ about this scene, and he himself calls it gharib. Nothing in this article rests on it.",
            "bn": "বুখারী (৪৬২৫) একটি খুতবা বর্ণনা করেন, যেখানে নবী ﷺ বলেন, সেদিন তিনি জবাব দেবেন যেভাবে সেই নেক বান্দা জবাব দিয়েছিলেন, তারপর তিনি ৫:১১৭ আয়াত পাঠ করেন। এ হাদীসের আসল জায়গা পরের আয়াতে। ইবন কাসীর ইবন আসাকিরের সূত্রে এ দৃশ্য নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো আরও লম্বা একটি বর্ণনাও আনেন, আর নিজেই সেটিকে গরীব বলেন। এই লেখার কোনো কথা এর ওপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Claimed Beyond Right",
          "bn": "হকের বাইরে কোনো দাবি নয়"
        },
        "p": [
          {
            "en": "What the verse leaves with a reader is a manner of answering. Isa (AS) is questioned about something said in his name, and he does not argue his own record first. He glorifies Allah, names the limit of his own right, and hands knowledge back to the One who holds it. Every honour he had was a favour given, as 5:110 has just recounted.",
            "bn": "আয়াতটি পাঠকের হাতে তুলে দেয় জবাব দেওয়ার একটা ধরন। ঈসা (আঃ)-কে প্রশ্ন করা হয় তাঁর নামে চালানো একটা কথা নিয়ে। তিনি আগে নিজের আমলনামার পক্ষে যুক্তি সাজান না। প্রথমে আল্লাহর পবিত্রতা ঘোষণা করেন, তারপর নিজের হকের সীমাটা বলে দেন, আর জ্ঞান ফিরিয়ে দেন তাঁর কাছে, জ্ঞান যাঁর হাতে। তাঁর প্রতিটি সম্মানই ছিল দেওয়া নিয়ামত, ঠিক যেমনটা ৫:১১০ আয়াত একটু আগেই গুনে দেখিয়েছে।"
          },
          {
            "en": "Two questions follow. Is anything being said in my name, by people who quote or follow me, that I would have to disown on that Day? And whom do I hold so high that I have begun to give them what is Allah's alone, unquestioned obedience or a certainty about the unseen? An honoured messenger said, I do not know what is within Yourself.",
            "bn": "এখান থেকে দুটি প্রশ্ন আসে। যারা আমার কথা উদ্ধৃত করে বা আমাকে মানে, তারা কি আমার নামে এমন কিছু বলছে, যা সেদিন আমাকে অস্বীকার করতে হবে? আর কাকে আমি এত উঁচুতে তুলেছি যে, যা কেবল আল্লাহর প্রাপ্য তা তাকে দিতে শুরু করেছি, যেমন প্রশ্নহীন আনুগত্য, কিংবা অদৃশ্য নিয়ে নিশ্চিত দাবি? সম্মানিত একজন রাসূলও বলেছিলেন, আপনার অন্তরে কী আছে তা আমি জানি না।"
          }
        ]
      }
    ]
  },
  "5:119": {
    "sections": [
      {
        "h": {
          "en": "After the Answer, the Verdict",
          "bn": "জবাবের পর ফয়সালা"
        },
        "p": [
          {
            "en": "Surah al-Ma'idah is Madinan, and it opened at 5:1 with a command to fulfil the contracts. It closes on a scene in which every contract is settled. 5:116 puts the question to Isa (AS): did you tell the people to take you and your mother as deities besides Allah? His answer begins in the same verse and runs on through 5:117 and 5:118, and it is an answer with nothing added and nothing withheld: I said to them only what You commanded me, and when You took me up You were the Observer over them.",
            "bn": "সূরা আল-মায়িদা মাদানী। এর শুরু ৫:১ আয়াতে, অঙ্গীকার পূর্ণ করার নির্দেশ দিয়ে, আর শেষ এমন এক দৃশ্যে, যেখানে প্রতিটি অঙ্গীকারের হিসাব চুকে যায়। ৫:১১৬ আয়াতে আল্লাহ ঈসা (আঃ)-কে জিজ্ঞেস করেন: তুমি কি মানুষকে বলেছিলে, আল্লাহকে ছেড়ে তোমাকে আর তোমার মাকে ইলাহ বানিয়ে নাও? তাঁর জবাব শুরু হয় ওই আয়াতেই, চলে ৫:১১৭ ও ৫:১১৮ আয়াত পর্যন্ত। সেই জবাবে বাড়তি কিছু নেই, লুকানোও কিছু নেই: আপনি আমাকে যা বলতে বলেছেন, তার বাইরে আমি তাদের কিছুই বলিনি। আর যখন আপনি আমাকে তুলে নিলেন, তখন আপনিই ছিলেন তাদের তত্ত্বাবধায়ক।"
          },
          {
            "en": "5:119 is Allah's word immediately after that answer. This is the Day when the truthful will benefit from their truthfulness. A verse about truth arrives at the end of a passage in which someone has just spoken it under the hardest possible examination. Then 5:120 closes the surah on the dominion of the heavens and the earth. No occasion of revelation is reported for the verse, and none is needed; its place in the scene is what gives it its force.",
            "bn": "ওই জবাবের ঠিক পরেই আসে ৫:১১৯ আয়াত, আল্লাহর কথা। আজকের দিনে সত্যপন্থীদের সত্য তাদের উপকারে আসবে। সত্য নিয়ে একটি আয়াত এসে দাঁড়ায় এমন এক অংশের শেষে, যেখানে সবচেয়ে কঠিন জিজ্ঞাসাবাদের মুখে একজন সবে সত্যটা বলেছেন। এরপর ৫:১২০ আয়াত আসমান ও যমীনের সার্বভৌমত্বের কথা দিয়ে সূরাটি শেষ করে। আয়াতটির কোনো শানে নুজুল বর্ণিত নেই, দরকারও নেই। দৃশ্যের ভেতরে তার অবস্থানই তাকে জোর জুগিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Doer Is the Deed",
          "bn": "কাজটাই কর্তা"
        },
        "p": [
          {
            "en": "Hadha yawmu yanfa'u as-sadiqina sidquhum. Read the grammar slowly, because it carries the point. The verb is yanfa'u, to benefit. Its subject is sidquhum, their truthfulness, in the nominative. Its object is as-sadiqin, the truthful, in the accusative. So the sentence does not say that the truthful will benefit. It says their truthfulness will benefit them. What a person practised for a lifetime turns round on that Day and acts on his behalf.",
            "bn": "হাযা ইয়াওমু ইয়ানফাউস সাদিকিনা সিদকুহুম। ব্যাকরণটা ধীরে পড়ুন, কারণ আসল কথাটা সেখানেই। ক্রিয়াপদ ইয়ানফাউ, মানে উপকার করা। এর কর্তা সিদকুহুম, অর্থাৎ তাদের সত্য, কর্তৃকারকে। কর্ম আস-সাদিকিন, অর্থাৎ সত্যপন্থীরা, কর্মকারকে। কাজেই বাক্যটি বলছে না যে সত্যপন্থীরা উপকার পাবে। বলছে, তাদের সত্যই তাদের উপকার করবে। মানুষ সারা জীবন যা চর্চা করেছে, সেদিন সেটাই ঘুরে দাঁড়িয়ে তার হয়ে কাজ করে।"
          },
          {
            "en": "The root s-d-q appears twice in three words, once as the people and once as the thing: as-sadiqin and sidquhum. The same construction appears elsewhere with the negative. 40:52 says: the Day their excuse will not benefit the wrongdoers, la yanfa'u az-zalimina ma'dhiratuhum, the same verb with the same shape and the opposite result. 26:88 uses it again for what will not help: the Day when neither wealth nor children benefit. Our verse names the one thing that is exempt from that list.",
            "bn": "স-দ-ক ধাতুটি তিন শব্দের মধ্যে দুবার আসে, একবার মানুষ হিসেবে আর একবার জিনিস হিসেবে। আস-সাদিকিন আর সিদকুহুম। ঠিক একই গঠন অন্যত্র নেতিবাচক রূপে আছে। ৪০:৫২ আয়াত বলে, যেদিন জালিমদের অজুহাত তাদের কোনো উপকারে আসবে না, লা ইয়ানফাউয জালিমিনা মাযিরাতুহুম, একই ক্রিয়া, একই গড়ন, উল্টো ফল। ২৬:৮৮ আয়াত আবার তা ব্যবহার করে সেই জিনিসের জন্য যা কাজে আসবে না, যেদিন সম্পদ কাজে আসবে না, সন্তানও নয়। আমাদের আয়াত সেই একটি জিনিসের নাম বলে, যা এই তালিকার বাইরে।"
          },
          {
            "en": "The reward comes in four clauses before it is given a name. Gardens with rivers running beneath them; abiding in them forever, where khalidin and abadan double the emphasis rather than repeat it; Allah is pleased with them; and they are pleased with Him. Only then: that is the great attainment, al-fawz al-azim. The third and fourth clauses use one verb, radiya, turned in both directions, so the same word describes what Allah feels towards them and what they feel towards Him.",
            "bn": "পুরস্কারের নাম বলার আগে আসে চারটি অংশ। জান্নাত, যার তলদেশে নদী বইছে; সেখানে চিরকাল থাকা, যেখানে খালিদিন আর আবাদান একই কথার পুনরাবৃত্তি নয়, জোরটা দ্বিগুণ করে; আল্লাহ তাদের প্রতি সন্তুষ্ট; আর তারা তাঁর প্রতি সন্তুষ্ট। তারপরই কেবল নামটি আসে: এটাই মহা সাফল্য, আল-ফাওযুল আযিম। তৃতীয় আর চতুর্থ অংশে ক্রিয়া একটাই, রাদিয়া, দুই দিকে ঘোরানো। ফলে একই শব্দ বলে দেয়, আল্লাহ তাদের প্রতি কেমন বোধ করেন, আর তারা তাঁর প্রতি কেমন বোধ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Truthfulness Is Meant",
          "bn": "কোন সত্যের কথা বলা হচ্ছে"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as naming the Day on which the truthfulness people practised in the world comes to their aid. Ibn Kathir reads it the same way and draws attention to where it falls, immediately after the truthful answer of Isa (AS), so that the verse is at once a general rule and a comment on the scene just witnessed. As-Sa'di widens sidq past speech alone, taking the truthful to be those who are true in their words, in their inner states and in their deeds.",
            "bn": "আত-তাবারীর মতে, আয়াতটি সেই দিনের কথা বলছে, যেদিন দুনিয়ায় চর্চা করা সত্য মানুষের কাজে আসবে। ইবনে কাসীরও একইভাবে পড়েন, আর দৃষ্টি আকর্ষণ করেন আয়াতটির অবস্থানের দিকে: ঈসা (আঃ)-এর সত্য জবাবের ঠিক পরেই। ফলে আয়াতটি একই সঙ্গে একটি সাধারণ নিয়ম, আবার এইমাত্র দেখা দৃশ্যের ওপর মন্তব্যও। আস-সা'দী সিদক শব্দটিকে কেবল কথার মধ্যে আটকে রাখেন না। সত্যপন্থী বলতে তিনি বোঝেন তাঁদের, যাঁরা কথায়, অন্তরের অবস্থায় আর কাজে সত্য।"
          },
          {
            "en": "Al-Qurtubi raises the question the phrase invites: is the truthfulness meant what a person said in the world, or something said on that Day? The reading he reports from the commentators is the first, and the passage supports it. In 5:109 the messengers, asked what response they received, answer only that they have no knowledge and that Allah is the Knower of the unseen. On that Day speech has stopped being a place where anything can be gained. What benefits is what was already true.",
            "bn": "কথাটি পড়লে স্বাভাবিকভাবেই যে প্রশ্ন জাগে, আল-কুরতুবী সেটা তোলেন: এখানে সত্য বলতে কি দুনিয়ায় মানুষ যা বলেছে তা, নাকি সেদিন বলা কোনো কথা? মুফাসসিরদের থেকে তিনি প্রথম মতটিই উল্লেখ করেন, আর গোটা অংশটিও তা-ই সমর্থন করে। ৫:১০৯ আয়াতে রাসূলদের জিজ্ঞেস করা হয়, তাঁরা কী জবাব পেয়েছিলেন। তাঁরা কেবল বলেন, তাঁদের কোনো জ্ঞান নেই, গায়েবের জ্ঞানী তো আল্লাহই। সেদিন কথা বলে আর কিছু অর্জন করার সুযোগ থাকে না। কাজে আসে কেবল সেটাই, যা আগে থেকেই সত্য ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Until He Is Written a Siddiq",
          "bn": "যতক্ষণ না সিদ্দিক লেখা হয়"
        },
        "p": [
          {
            "en": "Sahih al-Bukhari and Sahih Muslim record from Abdullah ibn Mas'ud (RA) that the Prophet ﷺ said truthfulness leads to righteousness and righteousness leads to Paradise, and a man keeps telling the truth until he is written with Allah as a truthful one; and lying leads to wickedness and wickedness leads to the Fire, and a man keeps lying until he is written with Allah as a liar. The narration describes exactly the process 5:119 pays out: a habit accumulating into a name, and the name entered in a register.",
            "bn": "সহিহ বুখারি ও সহিহ মুসলিমে আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: সত্যবাদিতা নেকির পথ দেখায়, আর নেকি জান্নাতের পথ দেখায়। মানুষ সত্য বলতে বলতে একসময় আল্লাহর কাছে সত্যবাদী বলে লেখা হয়ে যায়। আর মিথ্যা পাপাচারের পথ দেখায়, আর পাপাচার জাহান্নামের পথ দেখায়। মানুষ মিথ্যা বলতে বলতে একসময় আল্লাহর কাছে মিথ্যাবাদী বলে লেখা হয়ে যায়। ৫:১১৯ আয়াত যে প্রক্রিয়ার প্রতিদান দেয়, হাদিসটি ঠিক সেটাই বর্ণনা করে: অভ্যাস জমতে জমতে নাম হয়ে যায়, আর সেই নাম খাতায় উঠে যায়।"
          },
          {
            "en": "The Sahihs also carry a case of it. Ka'b ibn Malik (RA) stayed behind from Tabuk with no excuse, and when the Prophet ﷺ asked him he told the truth rather than offer the apology that others offered. After fifty days of being cut off, his repentance was accepted, and he said afterwards that Allah had saved him by truthfulness. In his account he adds that Allah then revealed 9:119, fear Allah and be with those who are true. It is the one story that shows what the verse costs before it pays.",
            "bn": "দুই সহিহ গ্রন্থে এর একটি বাস্তব দৃষ্টান্তও আছে। কাব ইবনে মালিক (রাঃ) কোনো ওজর ছাড়াই তাবুক অভিযানে না গিয়ে পেছনে রয়ে গিয়েছিলেন। নবী ﷺ জিজ্ঞেস করলে তিনি অন্যদের মতো কৈফিয়ত না দিয়ে সত্যটাই বলেছিলেন। পঞ্চাশ দিন একঘরে থাকার পর তাঁর তওবা কবুল হয়, আর পরে তিনি বলেছিলেন, আল্লাহ তাঁকে বাঁচিয়েছেন সত্যের কারণে। নিজের বর্ণনায় তিনি এটাও জানান যে, এরপর আল্লাহ ৯:১১৯ আয়াত নাজিল করেন: আল্লাহকে ভয় করো আর সত্যপন্থীদের সঙ্গে থাকো। প্রতিদান দেওয়ার আগে আয়াতটি কী মূল্য চায়, এই একটি ঘটনাই তা দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Truth Is Weighed Elsewhere",
          "bn": "অন্য আয়াতে সত্যের ওজন"
        },
        "p": [
          {
            "en": "9:119 is the command that matches this promise: fear Allah and be with those who are true. It does not ask only for truthful speech; it asks for company, which is usually what decides whether the speech survives. 33:23-24 describes men who were true to what they promised Allah, some of whom fulfilled their vow and some of whom are still waiting, and states the purpose: that Allah may reward the truthful for their truth. That is 5:119's sentence written as an intention rather than an outcome.",
            "bn": "এই প্রতিশ্রুতির সঙ্গে মেলে ৯:১১৯ আয়াতের নির্দেশ: আল্লাহকে ভয় করো আর সত্যপন্থীদের সঙ্গে থাকো। আয়াতটি শুধু সত্য কথা চায় না, সঙ্গও চায়। আর কথাটা টিকবে কি না, সাধারণত সঙ্গই তা ঠিক করে দেয়। ৩৩:২৩ আর ৩৩:২৪ আয়াতে আছে সেই মানুষদের কথা, যারা আল্লাহকে দেওয়া কথা সত্য করে দেখিয়েছে। তাদের কেউ নিজের অঙ্গীকার পূর্ণ করেছে, কেউ এখনো অপেক্ষায়। আয়াত উদ্দেশ্যটাও বলে দেয়: যাতে আল্লাহ সত্যবাদীদের তাদের সত্যের প্রতিদান দেন। এ যেন ৫:১১৯ আয়াতের বাক্যটাই, ফলাফলের বদলে উদ্দেশ্য হিসেবে লেখা।"
          },
          {
            "en": "2:177 sets out a long description of righteousness, belief and giving and prayer and keeping promises and patience, and then closes with the same root: those are the ones who have been true. 39:33 puts truth and its acceptance side by side, the one who brought the truth and those who believed in it, and calls them the righteous. In both places sidq is not a single act but the summary word for a whole way of living, which is how 5:119 uses it too.",
            "bn": "২:১৭৭ আয়াত নেকির এক দীর্ঘ বর্ণনা দেয়: ঈমান, দান, সালাত, কথা রাখা, ধৈর্য। তারপর শেষ করে সেই একই ধাতু দিয়ে: এরাই সত্যবাদী। ৩৯:৩৩ আয়াত সত্য আর তা মেনে নেওয়াকে পাশাপাশি রাখে, যিনি সত্য নিয়ে এসেছেন আর যারা তা বিশ্বাস করেছে, আর তাদের বলে মুত্তাকি। দুই জায়গাতেই সিদক কোনো একক কাজ নয়, গোটা একটা জীবনযাপনের সারকথা। ৫:১১৯ আয়াতও শব্দটিকে সেভাবেই ব্যবহার করে।"
          },
          {
            "en": "The other side is drawn just as clearly. 58:18 says that on the Day Allah resurrects them all, they will swear to Him as they swear to you and think they are standing on something, and then names them the liars. 6:23 records the oath itself: by Allah, our Lord, we were not those who associated. And 26:88-89 gives the whole ledger in two verses, the Day when wealth and children do not benefit, only the one who comes to Allah with a sound heart.",
            "bn": "উল্টো দিকটাও ঠিক তেমনি স্পষ্ট করে আঁকা। ৫৮:১৮ আয়াত বলে, যেদিন আল্লাহ তাদের সবাইকে ওঠাবেন, তারা তাঁর কাছেও তেমনি কসম খাবে যেমন তোমাদের কাছে খায়, আর ভাববে তাদের পায়ের নিচে কিছু আছে, তারপর আয়াত তাদের নাম দেয় মিথ্যাবাদী। ৬:২৩ আয়াত সেই কসমটাই তুলে ধরে, আল্লাহর কসম, আমাদের রব, আমরা মুশরিক ছিলাম না। আর ২৬:৮৮ আর ২৬:৮৯ আয়াত গোটা হিসাবটা দুই আয়াতে সেরে দেয়, যেদিন সম্পদ আর সন্তান কাজে আসবে না, কেবল সে ছাড়া যে বিশুদ্ধ অন্তর নিয়ে আল্লাহর কাছে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Building Something That Will Speak",
          "bn": "এমন কিছু গড়া যা কথা বলবে"
        },
        "p": [
          {
            "en": "The verse rewards an accumulation, not a performance, which means the work of it is done in places nobody is watching. The figures on a tax return. The reason given for missing an appointment. What a seller says about the fault in the thing he is selling. What is reported back about a conversation the other person did not attend. None of these is dramatic, and every one of them is where the register described in the hadith is actually written.",
            "bn": "আয়াত পুরস্কার দেয় দিনে দিনে জমে ওঠা সত্যকে, এক মুহূর্তের প্রদর্শনীকে নয়। তার মানে, এর আসল কাজটা হয় এমন জায়গায়, যেখানে কেউ তাকিয়ে নেই। আয়কর রিটার্নের অঙ্কগুলো। কোনো সাক্ষাতে না যাওয়ার যে কারণ দেখানো হলো। বিক্রেতা নিজের পণ্যের খুঁত নিয়ে যা বলেন। যে আলাপে অন্যজন ছিলেন না, পরে তাঁকে তার কী বিবরণ দেওয়া হয়। এর কোনোটাই নাটকীয় নয়, অথচ হাদিসে বলা সেই খাতাটা আসলে লেখা হয় এগুলোতেই।"
          },
          {
            "en": "There is a harder half. Truthfulness with Allah means not offering Him the excuse you would offer a person, and the prayer that ends the day is where that gets tested. A believer who has stopped explaining himself in du'a has found the thing Ka'b ibn Malik (RA) found. And the verse's last two clauses ask for something ordinary and difficult: being pleased with Allah. That begins with saying, about a decree you did not want, that He is right about it and you are not, and then behaving that way tomorrow.",
            "bn": "এর একটা কঠিন দিকও আছে। আল্লাহর সঙ্গে সত্যবাদী হওয়া মানে, মানুষকে যে অজুহাত দেন, আল্লাহকে সেই অজুহাত না দেওয়া। আর দিনের শেষের দোয়াতেই এর পরীক্ষা হয়। দোয়ায় নিজের সাফাই গাওয়া যে মুমিন ছেড়ে দিয়েছেন, তিনি সেটাই পেয়েছেন, যা কাব ইবনে মালিক (রাঃ) পেয়েছিলেন। আর আয়াতের শেষ দুটি কথা এমন কিছু চায়, যা সাধারণ অথচ কঠিন: আল্লাহর প্রতি সন্তুষ্ট থাকা। এর শুরু হয়, যে ফয়সালা আপনি চাননি, সেটি নিয়ে এই কথা বলা দিয়ে: তিনিই ঠিক, আমি নই। তারপর কালকের দিনটা সেভাবেই কাটানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Take Us With the Righteous",
          "bn": "নেক বান্দাদের দলে আমাদের নিন"
        },
        "p": [
          {
            "en": "The verse holds no supplication of its own, but 3:193 asks for exactly what it promises: our Lord, forgive us our sins, remove from us our misdeeds, and cause us to die among the righteous. The last clause is a request to be counted in a company rather than to be admired on your own, which is also what 9:119 commands. It is Quranic wording and can be said as it stands, at the end of a day or at the end of a life.",
            "bn": "আয়াতে নিজের কোনো দোয়া নেই, তবে এই আয়াত যা ওয়াদা করে, ৩:১৯৩ আয়াত ঠিক সেটাই চায়: হে আমাদের রব, আমাদের গুনাহ মাফ করুন, আমাদের মন্দ কাজগুলো মুছে দিন, আর নেক বান্দাদের সঙ্গে আমাদের মৃত্যু দিন। শেষ কথাটি একা প্রশংসা পাওয়ার আবেদন নয়, নেককারদের দলে গোনা হওয়ার আবেদন, আর ৯:১১৯ আয়াতও সেই নির্দেশই দেয়। এটি কুরআনের নিজের ভাষা, হুবহু পড়া যায়, দিনের শেষে কিংবা জীবনের শেষে।"
          },
          {
            "en": "If a reader wants something in this verse's own vocabulary, it can be composed: O Allah, make me of the truthful, let my truthfulness be what speaks for me on the Day nothing else will, and make me pleased with You as You are pleased with Your righteous servants. That is put together from the verse and is not transmitted, so it should be said as one's own words and never reported as a narration. The verse's promise stands without it, and the promise is the point.",
            "bn": "কেউ যদি এই আয়াতের নিজের শব্দে কিছু চান, তা সাজিয়ে নেওয়া যায়: হে আল্লাহ, আমাকে সত্যপন্থীদের অন্তর্ভুক্ত করুন। যেদিন আর কিছুই কথা বলবে না, সেদিন আমার সত্যই যেন আমার হয়ে কথা বলে। আর আপনার নেক বান্দাদের প্রতি আপনি যেমন সন্তুষ্ট, আমাকেও তেমনি আপনার প্রতি সন্তুষ্ট করে দিন। এটি আয়াত থেকে সাজানো, বর্ণিত নয়, কাজেই নিজের কথা হিসেবেই বলতে হবে, কখনো হাদিস বলে চালানো যাবে না। এই দোয়া ছাড়াও আয়াতের ওয়াদা নিজের জায়গায় আছে, আর ওয়াদাটাই আসল কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "What My Truth Would Say",
          "bn": "আমার সত্য কী বলত"
        },
        "p": [
          {
            "en": "If my truthfulness had to speak on my behalf on that Day, how much of it would there be to hear? Which untruth in my life has become small enough that I have stopped counting it, and how long has it been running? The hadith describes a man telling the truth until a name is written for him. If a name were being written from this past month alone, which one would it be?",
            "bn": "সেদিন যদি আমার সত্যকেই আমার হয়ে কথা বলতে হতো, শোনার মতো কতটুকু জমা আছে? আমার জীবনের কোন মিথ্যাটা এতই ছোট হয়ে গেছে যে আমি আর তার হিসাব রাখি না, আর সেটা কতদিন ধরে চলছে? হাদিস বলে, মানুষ সত্য বলতে বলতে একসময় তার জন্য একটা নাম লেখা হয়ে যায়। কেবল গত মাসটা দেখে যদি আমার নাম লেখা হতো, সেটা কোন নাম হতো?"
          },
          {
            "en": "Ka'b ibn Malik (RA) told the truth when a lie was available and cheap, and it cost him fifty days. When telling the truth was going to cost me money or standing, what have I usually done? And the verse ends on Allah being pleased with them and they with Him. Am I actually content with what He has decreed for me this year, or have I simply stopped saying out loud that I am not?",
            "bn": "কাব ইবনে মালিক (রাঃ) সত্য বলেছিলেন এমন সময়ে, যখন মিথ্যাটা হাতের কাছে ছিল, আর সস্তাও ছিল। তার দাম দিতে হয়েছিল পঞ্চাশ দিন। সত্য বললে টাকা বা মান খোয়া যাবে, এমন সময়ে আমি সাধারণত কী করেছি? আর আয়াত শেষ হয় এই কথায় যে আল্লাহ তাদের প্রতি সন্তুষ্ট, আর তারা তাঁর প্রতি। এ বছর তিনি আমার জন্য যা ঠিক করেছেন, তাতে আমি কি সত্যিই সন্তুষ্ট? নাকি অসন্তুষ্ট থেকেও শুধু মুখে বলা বন্ধ করে দিয়েছি?"
          }
        ]
      }
    ]
  }
});
