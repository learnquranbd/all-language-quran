/**
 * Tadabbur long-form articles — surah 57.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "57:1": {
    "sections": [
      {
        "h": {
          "en": "First of the Five Musabbihat",
          "bn": "পাঁচ মুসাব্বিহাতের প্রথমটি"
        },
        "p": [
          {
            "en": "Surat al-Hadid is Madani, al-Qurtubi says, fi qawl al-jami', by the word of all of them, and he counts twenty-nine verses; al-Baghawi gives the same count. Its first verse is nine Arabic words: sabbaha lillahi ma fi as-samawati wa al-ard, wa huwa al-'azizu al-hakim. Whatever is in the heavens and the earth has glorified Allah, and He is the Mighty, the Wise. There is no command in it and no one is addressed. It is a report, and the surah keeps reporting who Allah is until the first command arrives at 57:7.",
            "bn": "কুরতুবী বলেন, সূরা হাদীদ মাদানী, আর এ ব্যাপারে সবাই একমত। তিনি এর আয়াত গোনেন উনত্রিশটি, বাগাভীর হিসাবও তা-ই। প্রথম আয়াতে আরবি শব্দ মোট নয়টি: সাব্বাহা লিল্লাহি মা ফিস সামাওয়াতি ওয়াল আরদ, ওয়া হুয়াল আযীযুল হাকীম। আসমান ও যমীনে যা কিছু আছে, সবই আল্লাহর তাসবীহ করেছে, আর তিনি পরাক্রমশালী, প্রজ্ঞাময়। এখানে কোনো আদেশ নেই, কাউকে সম্বোধনও করা হয়নি। আয়াতটি শুধু একটা খবর দেয়। আল্লাহ কে, সূরা সে খবরই দিয়ে চলে, প্রথম আদেশ আসে গিয়ে ৫৭:৭ আয়াতে।"
          },
          {
            "en": "The surah also belongs to a group. In al-Qurtubi's text the Musabbihat are named as five surahs: al-Hadid, al-Hashr, as-Saff, al-Jumu'a and at-Taghabun. Ma'arif al-Qur'an lists the same five and, citing Mazhari, looks at their verbs. The first three open with sabbaha, the past form (57:1, 59:1, 61:1); the last two open with yusabbihu, the present form (62:1, 64:1). Mazhari draws a lesson from the split: Allah's purity is to be declared at all times, past, present and future. Al-Hadid stands first of the five in the mushaf, so the series opens on this past-tense verb.",
            "bn": "সূরাটি একটা দলেরও সদস্য। কুরতুবীর লেখায় মুসাব্বিহাত বলতে পাঁচটি সূরা বোঝানো হয়েছে: হাদীদ, হাশর, সাফ, জুমুআ আর তাগাবুন। মাআরিফুল কুরআনও এই পাঁচটির নাম দেয়, তারপর মাযহারীর বরাতে এদের ক্রিয়াপদের দিকে নজর দেয়। প্রথম তিনটি শুরু হয়েছে অতীত কালের সাব্বাহা দিয়ে (৫৭:১, ৫৯:১, ৬১:১)। শেষ দুটি শুরু হয়েছে বর্তমান কালের ইউসাব্বিহু দিয়ে (৬২:১, ৬৪:১)। মাযহারী এই ভাগ থেকে শিক্ষা টানেন: আল্লাহর পবিত্রতা ঘোষণা করতে হবে সব কালে, অতীতে, বর্তমানে, ভবিষ্যতে। মুসহাফের ক্রমে পাঁচটির মধ্যে হাদীদ সবার আগে, তাই ধারাটা শুরু হয় এই অতীত কালের ক্রিয়া দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited Before He Slept",
          "bn": "ঘুমানোর আগের তিলাওয়াত"
        },
        "p": [
          {
            "en": "Abu Dawud (5057) records from al-'Irbad ibn Sariyah (RA): \"The Messenger of Allah (ﷺ) used to recite al-Musabbihat before going to sleep, and say: They contain a verse which is better than a thousand verses.\" Abu Dawud gives no grading with it. At-Tirmidhi (2921) relates it through the same line of narrators, Baqiyya ibn al-Walid from Bahir ibn Sa'd from Khalid ibn Ma'dan from 'Abdullah ibn Abi Bilal from al-'Irbad, and adds his own verdict in his own words: hadha hadithun hasanun gharib, this is a hasan gharib hadith.",
            "bn": "আবু দাউদ (৫০৫৭) ইরবাদ ইবন সারিয়া (রাঃ) থেকে বর্ণনা করেন: \"রাসূলুল্লাহ ﷺ ঘুমানোর আগে মুসাব্বিহাত পড়তেন আর বলতেন: এগুলোর মধ্যে এমন একটি আয়াত আছে, যা হাজার আয়াতের চেয়ে উত্তম।\" আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি। তিরমিযীও (২৯২১) একই বর্ণনাকারী-ধারায় এটি এনেছেন: বাকিয়্যা ইবনুল ওয়ালীদ, বাহীর ইবন সা'দ, খালিদ ইবন মা'দান, আবদুল্লাহ ইবন আবী বিলাল, তারপর ইরবাদ। শেষে তিনি নিজের ভাষায় রায় দেন: হাযা হাদীসুন হাসানুন গরীব, এটি একটি হাসান গরীব হাদীস।"
          },
          {
            "en": "Ibn Kathir opens his commentary on the surah with this report, taking it from Imam Ahmad. He notes that Abu Dawud, at-Tirmidhi and an-Nasa'i have it by routes running through Baqiyya, and quotes at-Tirmidhi's hasan gharib. He then adds a second line in an-Nasa'i, through Mu'awiya ibn Salih from Bahir ibn Sa'd, that stops at Khalid ibn Ma'dan, who reports it from the Prophet ﷺ directly, mursal, naming neither 'Abdullah ibn Abi Bilal nor al-'Irbad. The connected version, then, rests on the one chain through Baqiyya.",
            "bn": "ইবন কাসীর সূরাটির তাফসীর শুরুই করেন এই বর্ণনা দিয়ে, ইমাম আহমাদ থেকে নিয়ে। তিনি জানান, আবু দাউদ, তিরমিযী ও নাসাঈ বাকিয়্যার মাধ্যমে আসা বিভিন্ন সূত্রে এটি এনেছেন, আর তিরমিযীর 'হাসান গরীব' কথাটিও উদ্ধৃত করেন। তারপর নাসাঈর আরেকটি সূত্রের কথা বলেন। সেটি মুআবিয়া ইবন সালিহ হয়ে বাহীর ইবন সা'দ থেকে খালিদ ইবন মা'দান পর্যন্ত গিয়ে থেমে যায়। খালিদ সরাসরি নবী ﷺ থেকে বর্ণনা করেন, মুরসাল হিসেবে, মাঝে আবদুল্লাহ ইবন আবী বিলাল বা ইরবাদের নাম নেই। সংযুক্ত বর্ণনাটি তাই বাকিয়্যার একটি সূত্রের উপরই দাঁড়িয়ে।"
          },
          {
            "en": "Which verse is it that is better than a thousand? The report does not say. Ibn Kathir proposes 57:3, He is the First and the Last, the Manifest and the Hidden, and attaches his own hedge, wallahu a'lam, and Allah knows best; Ma'arif al-Qur'an passes his view on. Two things follow for this verse. The narration concerns five surahs, not 57:1 in particular. And the bedtime supplication that Ibn Kathir relays from Ahmad and Muslim through Abu Hurayra, and Abu Zamil's report from Ibn 'Abbas (RA), belong to 57:3 and are left to it.",
            "bn": "হাজার আয়াতের চেয়ে উত্তম সেই আয়াতটি কোনটি? বর্ণনায় তা বলা নেই। ইবন কাসীর ৫৭:৩ আয়াতের কথা বলেন: তিনিই প্রথম ও শেষ, প্রকাশ্য ও গোপন। সঙ্গে নিজেই সতর্কতা জুড়ে দেন, ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন। মাআরিফুল কুরআন তাঁর এই মতটি তুলে ধরে। এ আয়াতের জন্য এখান থেকে দুটি কথা বেরিয়ে আসে। বর্ণনাটি পাঁচটি সূরা নিয়ে, বিশেষ করে ৫৭:১ নিয়ে নয়। আর ঘুমের আগের যে দুআ ইবন কাসীর আবু হুরায়রার সূত্রে আহমাদ ও মুসলিম থেকে আনেন, কিংবা ইবন আব্বাস (রাঃ) থেকে আবু যামিলের যে বর্ণনা, সেগুলো ৫৭:৩ আয়াতের বিষয়। সেখানেই সেগুলোর জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "Clearing His Name of Evil",
          "bn": "সব মন্দ থেকে পবিত্র ঘোষণা"
        },
        "p": [
          {
            "en": "What does sabbaha mean here? Al-Qurtubi gives two verbs: majjada Allaha wa nazzahahu 'an as-su', it extolled Allah and declared Him clear of evil. Al-Muyassar keeps only the second and makes the subject explicit: nazzaha Allaha 'an as-su' kullu ma fi as-samawati wa al-ard min jami' makhluqatihi, everything in the heavens and the earth, of all His creatures, has declared Allah clear of evil. On both glosses tasbih is first a negation. It removes from Allah whatever is unworthy of Him before it adds anything, and the whole of creation is said to be doing it.",
            "bn": "এখানে সাব্বাহা মানে কী? কুরতুবী দুটি ক্রিয়া দিয়ে বোঝান: মাজ্জাদাল্লাহা ওয়া নাযযাহাহু আনিস সূ', অর্থাৎ আল্লাহর মহিমা গেয়েছে আর তাঁকে সব মন্দ থেকে মুক্ত ঘোষণা করেছে। মুয়াসসার দ্বিতীয়টিই রাখে, আর কর্তাকে স্পষ্ট করে দেয়: আসমান ও যমীনে তাঁর যত সৃষ্টি আছে, সবাই আল্লাহকে মন্দ থেকে পবিত্র ঘোষণা করেছে। দুই ব্যাখ্যাতেই তাসবীহর প্রথম কাজ অস্বীকার করা। কিছু যোগ করার আগে আল্লাহর শানের অযোগ্য সবকিছু তাঁর থেকে সরিয়ে দেওয়া। আর আয়াত বলছে, গোটা সৃষ্টিজগৎ সেটাই করে চলেছে।"
          },
          {
            "en": "At-Tabari explains the same act by its motives. Everything below Him of His creation glorifies Him ta'ziman lahu, in reverence for Him; iqraran bi-rububiyyatihi, acknowledging His lordship; and idh'anan li-ta'atihi, yielding to His obedience. He supports it with 17:44, which says the seven heavens and the earth and whoever is in them glorify Him. Al-Qurtubi also relays Ibn 'Abbas (RA) with a different verb: salla lillah, it prayed to Allah, whatever is in the heavens of the angels He created, and in the earth whatever has a spirit or has none.",
            "bn": "তাবারী একই কাজকে ব্যাখ্যা করেন তার পেছনের তিনটি ভাব দিয়ে। তাঁর নিচের সব সৃষ্টি তাঁর তাসবীহ করে তা'যীমান লাহু, তাঁর প্রতি সম্মানে; ইকরারান বিরুবূবিয়্যাতিহী, তাঁর রব হওয়াকে স্বীকার করে; আর ইয'আনান লিতা'আতিহী, তাঁর আনুগত্যে নত হয়ে। প্রমাণ হিসেবে তিনি আনেন ১৭:৪৪ আয়াত, যেখানে বলা আছে সাতটি আসমান, যমীন আর এগুলোর মধ্যে যারা আছে, সবাই তাঁর তাসবীহ করে। কুরতুবী ইবন আব্বাস (রাঃ)-এর একটি ব্যাখ্যাও আনেন, ভিন্ন এক ক্রিয়া দিয়ে: সাল্লা লিল্লাহ, আল্লাহর জন্য সালাত আদায় করেছে। আসমানে তাঁর সৃষ্ট ফেরেশতারা, আর যমীনে প্রাণ আছে কিংবা নেই এমন সবকিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, Animals, Plants, Stones",
          "bn": "ফেরেশতা, প্রাণী, গাছ, পাথর"
        },
        "p": [
          {
            "en": "How far does the word ma, whatever, reach? The commentators answer at different widths. Ibn Kathir names min al-hayawanat wa an-nabatat, the animals and the plants, and again cites 17:44. Ibn 'Abbas's wording in al-Qurtubi takes in the angels above and, below, everything with a spirit or without. As-Sa'di is the widest: the animals that speak and the animals that are silent, and others besides, and al-jawamid, the inanimate things, all tusabbihu bi-hamdi rabbiha, glorify with the praise of their Lord, declaring Him above what does not befit His majesty.",
            "bn": "মা, অর্থাৎ যা কিছু, শব্দটি কতদূর পৌঁছায়? তাফসীরকারেরা এর পরিধি আঁকেন ভিন্ন ভিন্ন মাপে। ইবন কাসীর বলেন প্রাণী আর উদ্ভিদের কথা, এবং আবারও ১৭:৪৪ আয়াত উদ্ধৃত করেন। কুরতুবীর বর্ণিত ইবন আব্বাসের কথায় আছে উপরে ফেরেশতারা, আর নিচে প্রাণ আছে কিংবা নেই এমন সবকিছু। সবচেয়ে প্রশস্ত সা'দীর ব্যাখ্যা। কথা বলে এমন প্রাণী, নীরব প্রাণী, অন্য সব সৃষ্টি, আর জড় বস্তু পর্যন্ত, সবাই নিজের রবের প্রশংসার সঙ্গে তাঁর তাসবীহ করে। তাঁর মহিমার অযোগ্য সবকিছু থেকে তাঁকে পবিত্র ঘোষণা করে।"
          },
          {
            "en": "As-Sa'di then goes beyond the act of glorifying. These creatures are qanitatun li-rabbiha, devoutly obedient to their Lord, and munqadatun li-'izzatihi, led by His might, and the traces of His wisdom have appeared in them. Wa li-hadha qala, he writes, and that is why He said: and He is the Mighty, the Wise. On his reading the two closing names are not an appendix to the verse. The submission of every creature answers to the first name, and the marks of design visible in every creature answer to the second.",
            "bn": "তাসবীহর কথার পর সা'দী আরও কিছু যোগ করেন। এই সৃষ্টিরা নিজের রবের প্রতি কানিতা, একান্ত অনুগত। তারা মুনকাদা লি-ইযযাতিহী, তাঁর পরাক্রমের সামনে বশীভূত। আর তাদের মধ্যে ফুটে উঠেছে তাঁর হিকমতের চিহ্ন। তিনি লেখেন, ওয়া লিহাযা কালা, এ জন্যই আল্লাহ বলেছেন: আর তিনি আযীয, হাকীম। তাঁর পাঠে শেষের নাম দুটি আয়াতের বাড়তি অংশ নয়। প্রতিটি সৃষ্টির বশ্যতা জবাব দেয় প্রথম নামকে, আর প্রতিটি সৃষ্টির গঠনে যে নিপুণতার ছাপ দেখা যায়, তা জবাব দেয় দ্বিতীয় নামকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Indication, or Actual Speech",
          "bn": "নিদর্শন, নাকি সত্যিকারের উচ্চারণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a disagreement about how this glorification happens. Qila, it has been said, it is tasbih ad-dalala, the glorification of indication: things glorify their Maker by pointing to Him, as a made thing points to the one who made it. Az-Zajjaj rejected this. Had it been indication and the visible traces of craftsmanship, he argued, it would be understood; so why did Allah say wa lakin la tafqahuna tasbihahum, but you do not understand their glorification (17:44)? It is rather tasbih maqal, he concluded, a glorification of actual speech.",
            "bn": "এই তাসবীহ কীভাবে হয়, তা নিয়ে কুরতুবী একটি মতভেদ তুলে ধরেন। কীলা, বলা হয়েছে: এটি তাসবীহুদ দালালা, নিদর্শনের তাসবীহ। বানানো জিনিস যেমন তার কারিগরের দিকে ইঙ্গিত করে, তেমনি সৃষ্টি তার স্রষ্টার দিকে ইঙ্গিত করে তাঁর তাসবীহ করে। যাজ্জাজ এ মত মানেননি। তাঁর যুক্তি, এটা যদি নিদর্শন আর কারিগরির দৃশ্যমান ছাপ হতো, তবে তো মানুষ তা বুঝত। তাহলে আল্লাহ কেন বললেন, ওয়ালাকিন লা তাফকাহূনা তাসবীহাহুম, কিন্তু তোমরা তাদের তাসবীহ বোঝো না (১৭:৪৪)? তাঁর সিদ্ধান্ত, এটি তাসবীহু মাকাল, সত্যিকারের উচ্চারিত তাসবীহ।"
          },
          {
            "en": "Az-Zajjaj added a second proof from the story of Dawud (AS): wa sakhkharna ma'a Dawuda al-jibala yusabbihna, and We subjected the mountains to glorify along with Dawud (21:79). If the mountains' glorification were only indication, he asked, what would be special about Dawud? Every mountain points to its Maker for everyone who looks at it. Al-Qurtubi then gives his own judgment: wa ma dhakarahu huwa as-sahih, what he mentioned is the correct view. He refers the reader back to his fuller treatment of the question in Surat Subhan, at the words there is not a thing but glorifies His praise.",
            "bn": "দাঊদ (আঃ)-এর কাহিনি থেকে যাজ্জাজ দ্বিতীয় একটি প্রমাণ আনেন: ওয়া সাখখারনা মাআ দাঊদাল জিবালা ইউসাব্বিহনা, আমি পাহাড়গুলোকে দাঊদের সঙ্গে তাসবীহ করতে নিয়োজিত করেছিলাম (২১:৭৯)। তাঁর প্রশ্ন, পাহাড়ের তাসবীহ যদি শুধু নিদর্শনই হয়, তবে এতে দাঊদের বিশেষত্ব কোথায়? যে-ই পাহাড়ের দিকে তাকায়, তার কাছেই তো পাহাড় নিজের স্রষ্টার দিকে ইঙ্গিত করে। এরপর কুরতুবী নিজের রায় দেন: ওয়া মা যাকারাহু হুওয়াস সহীহ, তিনি যা বলেছেন সেটিই সঠিক। প্রশ্নটির বিস্তারিত আলোচনার জন্য তিনি পাঠককে ফিরিয়ে দেন সূরা সুবহানে, 'এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ করে না' কথাটির কাছে।"
          },
          {
            "en": "The article reports both views and settles neither. The first is relayed without a name; az-Zajjaj holds the second and al-Qurtubi agrees with him. At-Tabari and Ibn Kathir both cite 17:44 on this verse, but in the text read for it neither of them rules between the two. What all of them share is larger than what divides them: nothing in the heavens or the earth stands outside the glorification. The question left open is only how a stone or a tree carries it out, and 17:44 itself says that people do not grasp it.",
            "bn": "এই লেখা দুটি মতই তুলে ধরছে, কোনোটির পক্ষে রায় দিচ্ছে না। প্রথম মতটি এসেছে কারও নাম ছাড়া। দ্বিতীয়টি যাজ্জাজের, আর কুরতুবী তাঁর সঙ্গে একমত। তাবারী আর ইবন কাসীর দুজনেই এ আয়াতে ১৭:৪৪ উদ্ধৃত করেন, কিন্তু এ আয়াতের জন্য পড়া লেখায় তাঁদের কেউ এই দুই মতের মধ্যে ফয়সালা দেননি। তাঁদের মিলের জায়গাটা মতভেদের চেয়ে বড়: আসমান ও যমীনের কিছুই তাসবীহর বাইরে নেই। খোলা প্রশ্ন শুধু এটুকু, একটা পাথর বা একটা গাছ কীভাবে তা করে। আর ১৭:৪৪ আয়াত নিজেই বলে দিয়েছে, মানুষ তা বোঝে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Readings of al-'Aziz",
          "bn": "আল-আযীযের তিন পাঠ"
        },
        "p": [
          {
            "en": "The verse closes on two names, and the commentators gloss the first in three directions. At-Tabari: al-'aziz fi intiqamihi mimman 'asahu, mighty in His retribution on whoever disobeys Him and opposes His command among His creation in the heavens and the earth. Ibn Kathir: alladhi qad khada'a lahu kullu shay', the One to whom everything has submitted. Al-Muyassar: al-'aziz 'ala khalqihi, mighty over His creation. One gloss looks at what befalls those who defy Him, one at the submission of all things, and one at His rank above all that He made.",
            "bn": "আয়াত শেষ হয় দুটি নামে, আর প্রথম নামটিকে তাফসীরকারেরা তিনটি দিক থেকে ব্যাখ্যা করেন। তাবারীর মতে তিনি আযীয তাঁর প্রতিশোধে, আসমান ও যমীনে তাঁর সৃষ্টির মধ্যে যে তাঁর নাফরমানি করে আর তাঁর আদেশের বিরোধিতা করে, তার বেলায়। ইবন কাসীরের মতে তিনি সেই সত্তা, যাঁর সামনে সবকিছু নত হয়ে গেছে। মুয়াসসারের মতে তিনি নিজের সৃষ্টির উপর পরাক্রমশালী। একটি ব্যাখ্যা তাকায় অবাধ্যদের পরিণতির দিকে, একটি সব জিনিসের বশ্যতার দিকে, আর একটি তাঁর সৃষ্টির ঊর্ধ্বে তাঁর মর্যাদার দিকে।"
          },
          {
            "en": "At-Tabari's wording is worth a second look. He introduces the name with wa lakinnahu, but He: after saying that everything glorifies Him, he turns to those in the heavens and the earth who disobey and oppose His command. On his reading the verse does not claim that no creature ever rebels. It holds two facts together. The whole creation glorifies its Lord, and whoever among it defies Him remains within reach of His might. The universal glorification is no reason to feel safe in disobedience.",
            "bn": "তাবারীর শব্দচয়নে আরেকবার চোখ রাখা দরকার। তিনি নামটি শুরু করেন ওয়ালাকিন্নাহু, কিন্তু তিনি, এই কথা দিয়ে। সবকিছু তাঁর তাসবীহ করে বলার পরই তিনি ফেরেন আসমান ও যমীনের সেই সৃষ্টির দিকে, যারা নাফরমানি করে আর তাঁর আদেশের বিরোধিতা করে। তাঁর পাঠে আয়াতটি দাবি করে না যে কোনো সৃষ্টি কখনো বিদ্রোহ করে না। আয়াত দুটি সত্য একসঙ্গে ধরে রাখে। গোটা সৃষ্টি নিজের রবের তাসবীহ করে, আর তাদের মধ্যে যে তাঁর বিরুদ্ধে দাঁড়ায়, সে তাঁর পরাক্রমের নাগালের বাইরে নয়। সবার তাসবীহ দেখে নাফরমানিতে নিশ্চিন্ত থাকার কোনো সুযোগ নেই।"
          },
          {
            "en": "Al-hakim draws closer glosses. At-Tabari: wise fi tadbirihi amrahum wa tasrifihi iyyahum fima sha'a wa ahabb, in managing their affairs and turning them as He wills and loves. Al-Muyassar keeps the first half, fi tadbir umurihim, in the management of their affairs. Ibn Kathir widens it to three spheres: fi khalqihi wa amrihi wa shar'ihi, in His creating, His commanding and His law. As-Sa'di speaks of the reach of His wisdom fi khalqihi wa amrihi, in His creation and His command. Read together, the four glosses place every part of how He orders the world under His wisdom.",
            "bn": "আল-হাকীম নামের ব্যাখ্যাগুলো পরস্পরের কাছাকাছি। তাবারী বলেন, তিনি প্রজ্ঞাময় তাদের বিষয়াদি পরিচালনায়, আর নিজের ইচ্ছা ও পছন্দমতো তাদের ঘুরিয়ে-ফিরিয়ে চালানোয়। মুয়াসসার প্রথম অংশটুকু রাখে: তাদের বিষয়াদি পরিচালনায়। ইবন কাসীর একে তিনটি ক্ষেত্রে ছড়িয়ে দেন: তাঁর সৃষ্টিতে, তাঁর আদেশে আর তাঁর শরীয়তে। সা'দী বলেন তাঁর সৃষ্টি ও আদেশে তাঁর হিকমতের ব্যাপ্তির কথা। চারজনের ব্যাখ্যা পাশাপাশি রাখলে দেখা যায়, দুনিয়াকে তিনি যেভাবে সাজান, তার প্রতিটি অংশই তাঁর হিকমতের অধীন।"
          }
        ]
      },
      {
        "h": {
          "en": "In Need in Every State",
          "bn": "সব অবস্থায় তাঁর মুখাপেক্ষী"
        },
        "p": [
          {
            "en": "As-Sa'di opens by saying that the verse tells of Allah's greatness, His majesty and the breadth of His authority, and he closes by drawing out three things it shows to be universal. The first is 'umum iftiqar al-makhluqat, the need of every creature, above and below, for its Lord fi jami' ahwaliha, in every one of its states. The second is the reach of His might and His mastery over all things. The third is the reach of His wisdom in His creation and His command. The creature that glorifies, on this reading, is also a creature in need.",
            "bn": "সা'দী শুরু করেন এই কথা দিয়ে যে আয়াতটি আল্লাহর মহত্ত্ব, তাঁর মহিমা আর তাঁর কর্তৃত্বের বিস্তারের খবর দেয়। শেষে তিনি আয়াত থেকে তিনটি জিনিস বের করেন, যা সবকিছুকে ঘিরে আছে। প্রথমত, উপরের ও নিচের প্রতিটি সৃষ্টি তার সব অবস্থায় নিজের রবের মুখাপেক্ষী। দ্বিতীয়ত, তাঁর পরাক্রম আর তাঁর আধিপত্য সব জিনিসের উপর বিস্তৃত। তৃতীয়ত, তাঁর সৃষ্টি ও আদেশ জুড়ে তাঁর হিকমত ছড়িয়ে আছে। এই পাঠে যে সৃষ্টি তাসবীহ করে, সে একই সঙ্গে তাঁর কাছে মুখাপেক্ষীও।"
          },
          {
            "en": "The verses that follow build on this ground, and each belongs to its own place. 57:2 says His is the dominion of the heavens and the earth, that He gives life and causes death, and that He has power over everything. 57:3 names Him the First and the Last, the Manifest and the Hidden. 57:4 turns to the creation of the heavens and the earth and to His being with you wherever you are, and has its own article, as does 57:7, the surah's first command. Here the surah lays the foundation: everything glorifies Him, and He is the Mighty, the Wise.",
            "bn": "পরের আয়াতগুলো এই ভিতের উপরই গড়ে ওঠে, আর প্রতিটির আলোচনা তার নিজের জায়গায়। ৫৭:২ আয়াত বলে, আসমান ও যমীনের রাজত্ব তাঁরই, তিনি জীবন দেন ও মৃত্যু দেন, আর সবকিছুর উপর তিনি ক্ষমতাবান। ৫৭:৩ আয়াত তাঁকে বলে প্রথম ও শেষ, প্রকাশ্য ও গোপন। ৫৭:৪ আয়াত আসমান ও যমীন সৃষ্টির কথা বলে, আর বলে তোমরা যেখানেই থাকো তিনি তোমাদের সঙ্গে আছেন। সে আয়াতের আলাদা লেখা আছে, সূরার প্রথম আদেশ ৫৭:৭ আয়াতেরও। এখানে সূরা কেবল ভিতটা গাঁথে: সবকিছু তাঁর তাসবীহ করে, আর তিনি পরাক্রমশালী, প্রজ্ঞাময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending the Day in Glorification",
          "bn": "তাসবীহ দিয়ে দিনের সমাপ্তি"
        },
        "p": [
          {
            "en": "Mazhari's remark in Ma'arif turns the two verb forms into a practice: glorify at all times. Al-Hadid's sabbaha tells you that the glorification was already under way before you arrived. You are not starting it; you are being invited to join it. And the report of al-'Irbad (RA), which at-Tirmidhi calls hasan gharib, places the Musabbihat at the close of the Prophet's day ﷺ, recited before he slept. Whoever takes up that habit ends the day in the company this verse describes.",
            "bn": "মাআরিফুল কুরআনে মাযহারীর মন্তব্য দুই কালের ক্রিয়াকে একটা অভ্যাসে পরিণত করে: সব সময় তাসবীহ করুন। হাদীদের সাব্বাহা জানিয়ে দেয়, আপনি আসার আগেই তাসবীহ চলছিল। আপনি তা শুরু করছেন না, আপনাকে তাতে শামিল হতে ডাকা হচ্ছে। আর ইরবাদ (রাঃ)-এর বর্ণনা, যাকে তিরমিযী হাসান গরীব বলেছেন, মুসাব্বিহাতকে রাখে নবী ﷺ-এর দিনের শেষে, ঘুমের আগের তিলাওয়াতে। যে এই অভ্যাস গড়ে তোলে, সে দিন শেষ করে সেই সঙ্গীদের মাঝে, যাদের কথা এ আয়াত বলছে।"
          },
          {
            "en": "At-Tabari's three words also give the tongue a measure. In his gloss the creation's tasbih is reverence, acknowledgment of lordship and yielding to obedience. A subhan Allah that carries the first two but not the third falls short of what the stones and the trees are doing. The verse does not ask for a new sound. It asks that the one who says the word be, like everything else in the heavens and the earth, submitted to the Mighty and at peace with the ordering of the Wise.",
            "bn": "তাবারীর তিনটি শব্দ জিহ্বার জন্যও একটা মাপকাঠি দেয়। তাঁর ব্যাখ্যায় সৃষ্টির তাসবীহ মানে সম্মান, রব হিসেবে স্বীকৃতি আর আনুগত্যে নত হওয়া। যে সুবহানাল্লাহর মধ্যে প্রথম দুটি আছে কিন্তু তৃতীয়টি নেই, তা পাথর আর গাছের তাসবীহর চেয়েও পিছিয়ে থাকে। আয়াত নতুন কোনো আওয়াজ চায় না। চায়, যে কথাটা মুখে বলে, সে নিজেও আসমান ও যমীনের বাকি সবকিছুর মতো পরাক্রমশালীর সামনে নত হোক, আর প্রজ্ঞাময়ের সাজানো ব্যবস্থায় মন থেকে সন্তুষ্ট থাকুক।"
          }
        ]
      }
    ]
  },
  "57:2": {
    "sections": [
      {
        "h": {
          "en": "From Glorification to Ownership",
          "bn": "তাসবীহ থেকে মালিকানায়"
        },
        "p": [
          {
            "en": "Lahu mulku as-samawati wa al-ard, yuhyi wa yumit, wa huwa 'ala kulli shay'in qadir. His is the dominion of the heavens and the earth; He gives life and causes death; and He has power over all things. Eleven Arabic words in three clauses, and none of them is a command. The surah's opening verse reported that everything in the heavens and the earth glorifies Allah. This verse reports whose those heavens and that earth are, and what He does within them.",
            "bn": "লাহু মুলকুস সামাওয়াতি ওয়াল আরদ, ইউহয়ী ওয়া ইউমীত, ওয়া হুওয়া আলা কুল্লি শাইইন কাদীর। আসমান ও যমীনের রাজত্ব তাঁরই। তিনি জীবন দেন, মৃত্যু দেন। আর তিনি সব কিছুর উপর ক্ষমতাবান। আরবিতে ১১টি শব্দ, তিনটি বাক্যাংশ, কোথাও কোনো আদেশ নেই। সূরার প্রথম আয়াত জানিয়েছিল, আসমান ও যমীনে যা আছে সবই আল্লাহর তাসবীহ করে। এ আয়াত জানায়, সেই আসমান ও যমীন কার, আর তার ভেতরে তিনি কী করেন।"
          },
          {
            "en": "As-Sa'di marks the turn in a single phrase: thumma akhbara 'an 'umumi mulkihi, then He told of the all-embracing reach of His dominion. The order matters. First the creation is shown at worship; then He whom it worships is shown to be its owner. The surah keeps this reporting voice until its first command at 57:7, and on the way it repeats the opening clause word for word at 57:5, His is the dominion of the heavens and the earth, this time joined to the return of all matters to Allah.",
            "bn": "সা'দী এই মোড়টা ধরেন এক বাক্যে: সুম্মা আখবারা আন উমূমি মুলকিহি, তারপর তিনি তাঁর রাজত্বের সর্বব্যাপিতার খবর দিলেন। ক্রমটা গুরুত্বপূর্ণ। আগে দেখানো হলো সৃষ্টি ইবাদতে রত। তারপর দেখানো হলো, যাঁর ইবাদত সে করছে, তিনিই তার মালিক। ৫৭:৭ আয়াতে প্রথম আদেশ আসার আগ পর্যন্ত সূরা এই বিবরণের সুরেই চলে। পথে ৫৭:৫ আয়াতে প্রথম বাক্যাংশটি হুবহু ফিরে আসে, আসমান ও যমীনের রাজত্ব তাঁরই। সেখানে তার সঙ্গে জুড়ে আছে সব বিষয় আল্লাহর দিকে ফিরে যাওয়ার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Owning and Commanding at Once",
          "bn": "মালিকানা ও হুকুম একসঙ্গে"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the first word, lahu, as exclusive: infarada bi-dhalika, He alone holds it. He then defines the noun. Al-mulk, he says, is an expression for al-milk, ownership, together with nufudh al-amr, the carrying-out of command. Among people the two often come apart: an owner may be unable to act on what he owns, and a ruler may give orders over what is not his. In this verse both meet in one holder. From that definition al-Qurtubi draws three descriptions: He is al-malik, the King; al-qadir, the Able; al-qahir, the Subduer.",
            "bn": "কুরতুবী প্রথম শব্দ লাহু-কে পড়েন একচ্ছত্র অর্থে: ইনফারাদা বিযালিকা, এ রাজত্ব শুধু তাঁরই। এরপর তিনি শব্দটির সংজ্ঞা দেন। তাঁর মতে আল-মুলক বোঝায় দুটি জিনিস একসঙ্গে: আল-মিলক, অর্থাৎ মালিকানা, আর নুফূযুল আমর, অর্থাৎ হুকুম কার্যকর হওয়া। মানুষের বেলায় এ দুটি প্রায়ই আলাদা হয়ে যায়। কেউ মালিক হয়েও নিজের জিনিসে ইচ্ছা খাটাতে পারে না, আবার কোনো শাসক এমন জিনিসের উপর হুকুম চালায়, যা তার নয়। এ আয়াতে দুটিই একই সত্তার হাতে। এই সংজ্ঞা থেকে কুরতুবী তিনটি গুণ টানেন: তিনি আল-মালিক, অধিপতি; আল-কাদির, সক্ষম; আল-কাহির, পরাক্রমে সবকিছুকে বশে রাখেন যিনি।"
          },
          {
            "en": "At-Tabari renders mulk as sultan, authority: lahu sultanu as-samawati wa al-ard wa ma fihinna, His is the authority over the heavens and the earth and whatever is in them. He then adds what that authority means for those under it. La shay'a fihinna yaqdiru 'ala al-imtina'i minhu: nothing in them is able to hold out against Him. Over all of them He is nafidh al-amr, His command carried out, and madi al-hukm, His judgment taking effect. His gloss looks at the dominion from below, from the side of those who cannot refuse it.",
            "bn": "তাবারী মুলক-এর অর্থ করেন সুলতান, অর্থাৎ কর্তৃত্ব: লাহু সুলতানুস সামাওয়াতি ওয়াল আরদি ওয়া মা ফীহিন্না, আসমান, যমীন আর এ দুয়ের মধ্যে যা কিছু আছে, সবকিছুর উপর কর্তৃত্ব তাঁর। তারপর তিনি বলেন, অধীনদের জন্য এ কর্তৃত্বের মানে কী। লা শাইআ ফীহিন্না ইয়াকদিরু আলাল ইমতিনাই মিনহু: এগুলোর কোনো কিছুই তাঁকে ঠেকিয়ে রাখতে পারে না। তাদের সবার উপর তিনি নাফিযুল আমর, তাঁর হুকুম কার্যকর হয়েই থাকে; মাদিল হুকম, তাঁর ফয়সালা চলেই যায়। তাবারীর ব্যাখ্যা রাজত্বকে দেখে নিচ থেকে, যারা তা অস্বীকার করতে পারে না, তাদের দিক থেকে।"
          },
          {
            "en": "The two glosses are layers, not rivals. Al-Qurtubi defines the word and names the attributes it implies; at-Tabari describes how the same dominion is felt by everything inside it. Both put the weight on command, not on mere possession. A title deed over the heavens and the earth would already be vast, but the verse claims more: that every order given in them is His, and that no part of the creation stands outside the reach of what He decides.",
            "bn": "দুটো ব্যাখ্যা একটি আরেকটির প্রতিদ্বন্দ্বী নয়, বরং স্তরে স্তরে সাজানো। কুরতুবী শব্দের সংজ্ঞা দেন, আর তা থেকে যে গুণগুলো আসে সেগুলোর নাম বলেন। তাবারী দেখান, ভেতরে থাকা প্রতিটি জিনিস এই একই রাজত্বকে কীভাবে অনুভব করে। দুজনেরই জোর হুকুমের উপর, নিছক দখলের উপর নয়। আসমান ও যমীনের দলিল কারও নামে থাকলেই তা বিশাল ব্যাপার হতো। কিন্তু আয়াত দাবি করে তার চেয়েও বেশি: সেখানে দেওয়া প্রতিটি হুকুম তাঁর, আর সৃষ্টির কোনো অংশই তাঁর ফয়সালার নাগালের বাইরে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Owner Who Disposes",
          "bn": "যে মালিক বণ্টন করেন"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his gloss on the verse with one phrase: huwa al-maliku al-mutasarrifu fi khalqihi, He is the Owner who disposes of His creation, managing and turning it as He chooses. Al-Muyassar uses the same words, after first adding wa ma fihima, and whatever is in the two, so that the dominion covers the contents as well as the places. Ibn Kathir then gives the disposing a concrete form: yu'ti man yasha'u ma yasha', He gives whom He wills what He wills. Ownership here is active. It is seen in what is handed out and to whom.",
            "bn": "ইবন কাসীর আয়াতের ব্যাখ্যা শুরু করেন একটি বাক্যাংশে: হুওয়াল মালিকুল মুতাসাররিফু ফী খালকিহি, তিনি সেই মালিক, যিনি নিজের সৃষ্টিতে নিজের ইচ্ছামতো কাজ চালান, যেমন চান তেমনি ঘুরিয়ে দেন। মুয়াসসার একই কথা বলে, তবে আগে জুড়ে দেয় ওয়া মা ফীহিমা, আর এ দুটির মধ্যে যা কিছু আছে। ফলে রাজত্ব শুধু জায়গা নয়, তার ভেতরের সবকিছুকেও ঘিরে নেয়। ইবন কাসীর এরপর এ কর্তৃত্বের একটা স্পষ্ট চেহারা দেখান: ইউ'তী মান ইয়াশাউ মা ইয়াশা, যাকে চান, যা চান, তিনি দেন। মালিকানা এখানে সক্রিয়। কী দেওয়া হলো আর কাকে, তাতেই তা চোখে পড়ে।"
          },
          {
            "en": "As-Sa'di explains the dominion through three names: al-khaliq, ar-raziq, al-mudabbir, the Creator of the heavens and the earth, their Provider, and the One who directs them, all bi-qudratihi, by His power. Al-Qurtubi relays a narrower reading under qila, it has been said: the dominion here means khaza'in al-matar wa an-nabat wa sa'ir ar-rizq, the treasuries of rain, of plants and of every kind of provision. The Qur'an speaks of such treasuries elsewhere, at 15:21 and 63:7. On either reading, what reaches a creature from the sky or the soil comes out of what is His.",
            "bn": "সা'দী রাজত্বের ব্যাখ্যা দেন তিনটি নামে: আল-খালিক, আর-রাযিক, আল-মুদাব্বির। তিনি আসমান ও যমীনের স্রষ্টা, রিযিকদাতা, আর সেগুলোর পরিচালক, সবই বিকুদরাতিহি, নিজ ক্ষমতায়। কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়েছে' কথাটি দিয়ে একটি সংকীর্ণ ব্যাখ্যাও আনেন। এখানে রাজত্ব মানে খাযাইনুল মাতারি ওয়ান নাবাতি ওয়া সাইরির রিযক: বৃষ্টির ভান্ডার, উদ্ভিদের ভান্ডার, আর সব রকম রিযিকের ভান্ডার। কুরআনের অন্য জায়গাতেও এমন ভান্ডারের কথা আছে, ১৫:২১ ও ৬৩:৭ আয়াতে। যে ব্যাখ্যাই ধরা হোক, আকাশ বা মাটি থেকে যা কিছু কোনো প্রাণীর কাছে পৌঁছায়, তা আসে তাঁরই মালিকানা থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Life, and Which Death?",
          "bn": "কোন জীবন, কোন মৃত্যু?"
        },
        "p": [
          {
            "en": "Yuhyi wa yumit: He gives life and causes death. Al-Qurtubi records two ways of reading the pair. On the first, yumitu al-ahya'a fi ad-dunya wa yuhyi al-amwata li-al-ba'th: He makes the living die in this world, and He brings the dead to life for the raising. On the second, which he introduces with qila, yuhyi an-nutafa wa hiya mawat wa yumitu al-ahya': He gives life to the drops of fluid from which a person is formed, though they are lifeless, and He makes the living die.",
            "bn": "ইউহয়ী ওয়া ইউমীত: তিনি জীবন দেন, মৃত্যু দেন। কুরতুবী এই জোড়াটির দুই রকম পাঠ উল্লেখ করেন। প্রথম পাঠে: ইউমীতুল আহইয়াআ ফিদ দুনইয়া ওয়া ইউহয়িল আমওয়াতা লিল বা'স। দুনিয়ায় তিনি জীবিতদের মৃত্যু দেন, আর পুনরুত্থানের জন্য মৃতদের জীবিত করেন। দ্বিতীয় পাঠটি তিনি আনেন 'কীলা' দিয়ে: ইউহয়িন নুতাফা ওয়া হিয়া মাওয়াত, ওয়া ইউমীতুল আহইয়া। যে বীর্যবিন্দু থেকে মানুষ গড়ে ওঠে, তা প্রাণহীন হলেও তিনি তাতে জীবন দেন, আর জীবিতদের মৃত্যু দেন।"
          },
          {
            "en": "The two readings differ in where they place the giving of life. The first sets it after death, at the resurrection, so that the pair spans this world and the next. The second sets it before birth, at the start of a person's existence, so that the pair spans a single lifetime from its beginning to its end. Al-Qurtubi names both and does not choose. The article leaves the question where he left it.",
            "bn": "দুই পাঠের পার্থক্য হলো, জীবন দেওয়ার মুহূর্তটা কোথায় বসানো হয়েছে। প্রথম পাঠ তা রাখে মৃত্যুর পরে, পুনরুত্থানের সময়। তাতে জোড়াটি দুনিয়া থেকে আখিরাত পর্যন্ত বিস্তৃত হয়। দ্বিতীয় পাঠ তা রাখে জন্মেরও আগে, মানুষের অস্তিত্বের সূচনায়। তাতে জোড়াটি একটিমাত্র জীবনকে ধরে, শুরু থেকে শেষ পর্যন্ত। কুরতুবী দুটোই উল্লেখ করেন, কোনোটিকে বেছে নেন না। এ লেখাও প্রশ্নটিকে সেখানেই রেখে দেয়, যেখানে তিনি রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi adds a note on grammar. The verb yuhyi can stand in the nominative, as a new statement meaning wa huwa yuhyi wa yumit, and He gives life and causes death. Or it can be read in the accusative as a hal, a clause of state, attached to the pronoun in lahu, so that the sense becomes: His is the dominion of the heavens and the earth, giving life and causing death. On the second analysis the giving of life and death is not a separate claim but the very form His dominion takes.",
            "bn": "কুরতুবী এখানে ব্যাকরণের একটি কথাও যোগ করেন। ইউহয়ী শব্দটি পেশযুক্ত অবস্থায় নতুন বাক্য হতে পারে, যার মানে ওয়া হুওয়া ইউহয়ী ওয়া ইউমীত, আর তিনিই জীবন দেন ও মৃত্যু দেন। আবার একে যবরযুক্ত ধরে 'হাল' হিসেবেও পড়া যায়, যা লাহু-এর সর্বনামের অবস্থা বর্ণনা করে। তখন অর্থ দাঁড়ায়: আসমান ও যমীনের রাজত্ব তাঁর, জীবনদাতা ও মৃত্যুদাতা হিসেবে। এই দ্বিতীয় বিশ্লেষণে জীবন ও মৃত্যু দেওয়া আলাদা কোনো দাবি নয়। বরং সেটাই তাঁর রাজত্বের আসল চেহারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifeless Drop, Turned and Breathed",
          "bn": "প্রাণহীন বিন্দু, রূহ ফুঁকে দেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari explains the first verb by bringing into being: yuhyi ma yasha'u min al-khalq, bi-an yujidahu kayfa yasha', He gives life to whatever of His creation He wills by bringing it into existence however He wills. His example follows: an yuhditha min an-nutfati al-mayyitati hayawanan, that He produces a living being from the lifeless drop, bi-nafkhi ar-ruhi fiha, by breathing the spirit into it, min ba'di taratin yuqallibuha fiha, after stages through which He turns it. He closes with wa nahwa dhalika min al-ashya', and other things like that, so the drop is one instance, not the limit.",
            "bn": "তাবারী প্রথম ক্রিয়ার ব্যাখ্যা দেন অস্তিত্ব দানের অর্থে: ইউহয়ী মা ইয়াশাউ মিনাল খালক, বিআন ইউজিদাহু কাইফা ইয়াশা। নিজের সৃষ্টির যাকে চান, যেভাবে চান অস্তিত্বে এনে তিনি তাকে জীবন দেন। তারপর তাঁর উদাহরণ: প্রাণহীন বীর্যবিন্দু থেকে তিনি জীবন্ত প্রাণী সৃষ্টি করেন, বিনাফখির রূহি ফীহা, তাতে রূহ ফুঁকে দিয়ে, মিন বা'দি তারাতিন ইউকাল্লিবুহা ফীহা, কয়েকটি ধাপ পার করিয়ে নেওয়ার পর। শেষে তিনি বলেন ওয়া নাহওয়া যালিকা মিনাল আশইয়া, আর এ রকম আরও অনেক কিছু। অর্থাৎ বীর্যবিন্দু শুধু একটি উদাহরণ, সীমারেখা নয়।"
          },
          {
            "en": "His word taratin, stages, has a counterpart in the Qur'an's own account at 23:12 to 23:14: the drop placed in a firm lodging, then made a clinging clot, then a lump, then bones clothed with flesh, and then, thumma ansha'nahu khalqan akhar, brought forth as another creation. At-Tabari does not cite that passage here, and the article does not put it in his mouth. It is set beside his gloss only because both describe the same movement, from a drop without life to a creature that breathes.",
            "bn": "তাবারীর 'তারাত' বা ধাপ শব্দটির সঙ্গে মিলে যায় কুরআনের নিজের বিবরণ, ২৩:১২ থেকে ২৩:১৪ আয়াতে। বীর্যবিন্দুকে রাখা হয় সংরক্ষিত আধারে, তারপর তা হয় জমাট রক্ত, তারপর মাংসপিণ্ড, তারপর হাড়, হাড়কে ঢেকে দেওয়া হয় মাংসে। তারপর, সুম্মা আনশা'নাহু খালকান আখার, তাকে গড়ে তোলা হয় এক নতুন সৃষ্টিরূপে। তাবারী এখানে ওই আয়াতগুলো উদ্ধৃত করেননি, এ লেখাও তাঁর নামে তা চাপায় না। পাশাপাশি রাখা হলো শুধু এ কারণে যে দুটোই একই যাত্রার বর্ণনা: প্রাণহীন বিন্দু থেকে শ্বাস নেওয়া প্রাণী।"
          },
          {
            "en": "For the second verb at-Tabari gives a precise order: yumitu ma yasha'u min al-ahya'i ba'da al-hayat, ba'da bulughihi ajalahu, fa-yufnihi. He makes die whichever of the living He wills, after life, once that one has reached its term, and so brings it to an end. Death in this gloss comes neither early nor late. It waits on the ajal, the appointed term. Unlike al-Qurtubi's first reading, at-Tabari's comment on this verse does not mention the raising; he stays with the span between the drop and the term.",
            "bn": "দ্বিতীয় ক্রিয়ার জন্য তাবারী একটি নির্দিষ্ট ক্রম দেন: ইউমীতু মা ইয়াশাউ মিনাল আহইয়াই বা'দাল হায়াত, বা'দা বুলূগিহি আজালাহু, ফাইউফনীহি। জীবিতদের যাকে চান, জীবনের পরে, তার নির্ধারিত মেয়াদ পূর্ণ হলে, তিনি মৃত্যু দেন এবং তাকে শেষ করে দেন। এই ব্যাখ্যায় মৃত্যু আগেও আসে না, পরেও না। সে অপেক্ষা করে আজালের জন্য, অর্থাৎ নির্ধারিত মেয়াদের জন্য। কুরতুবীর প্রথম পাঠের মতো তাবারী এ আয়াতের ব্যাখ্যায় পুনরুত্থানের কথা তোলেন না। তিনি থাকেন বিন্দু থেকে মেয়াদ পর্যন্ত সময়টুকুর ভেতরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour and Abasement Too",
          "bn": "সম্মান ও অপমানও তাঁর হাতে"
        },
        "p": [
          {
            "en": "Wa huwa 'ala kulli shay'in qadir: and He has power over all things. The commentators gloss the clause in three ways that point the same way. Al-Qurtubi: Allahu la yu'jizuhu shay', nothing can leave Allah unable. Ibn Kathir and al-Muyassar: ma sha'a kana wa ma lam yasha' lam yakun, what He wills comes to be, and what He does not will does not come to be. At-Tabari: dhu qudra, la yata'adhdharu 'alayhi shay'un aradah, possessed of power, with nothing He wills being beyond Him.",
            "bn": "ওয়া হুওয়া আলা কুল্লি শাইইন কাদীর: আর তিনি সব কিছুর উপর ক্ষমতাবান। তাফসীরকারেরা এই অংশের তিন রকম ব্যাখ্যা দেন, তবে তিনটিই এক দিকে ইঙ্গিত করে। কুরতুবী: আল্লাহু লা ইউ'জিযুহু শাই, কোনো কিছুই আল্লাহকে অক্ষম করতে পারে না। ইবন কাসীর ও মুয়াসসার: মা শাআ কানা ওয়া মা লাম ইয়াশা' লাম ইয়াকুন, তিনি যা চান তা হয়, আর যা চান না তা হয় না। তাবারী: যূ কুদরা, লা ইয়াতাআযযারু আলাইহি শাইউন আরাদাহু, তিনি ক্ষমতার অধিকারী, তিনি যা চান তার কিছুই তাঁর পক্ষে কঠিন নয়।"
          },
          {
            "en": "At-Tabari then lists what that power covers: min ihya'in wa imatatin wa i'zazin wa idhlal, giving life and death, raising to honour and bringing low, wa ghayri dhalika min al-umur, and other matters besides. The list carries the verse's middle clause into the social world. Life and death are not the only things He gives and takes; standing among people is in the same hand. The Qur'an says this outright at 3:26, You honour whom You will and You humble whom You will, a verse that also ends, Indeed, You are over all things competent.",
            "bn": "এরপর তাবারী গুনে দেখান, এই ক্ষমতা কোন কোন জিনিসকে ঘিরে আছে: মিন ইহইয়াইন ওয়া ইমাতাতিন ওয়া ই'যাযিন ওয়া ইযলাল, জীবন ও মৃত্যু দেওয়া, সম্মান দেওয়া ও অপমানিত করা, ওয়া গাইরি যালিকা মিনাল উমূর, আরও নানা বিষয়। এ তালিকা আয়াতের মাঝের অংশকে টেনে আনে মানুষের সমাজজীবনে। শুধু জীবন আর মৃত্যুই তিনি দেন ও নেন, এমন নয়। মানুষের মধ্যে কার কী মর্যাদা, তাও একই হাতে। ৩:২৬ আয়াত কথাটা সরাসরি বলে: যাকে ইচ্ছা তুমি সম্মান দাও, যাকে ইচ্ছা অপদস্থ কর। সে আয়াতও শেষ হয় এই বলে: নিশ্চয়ই তুমি সকল বিষয়ে ক্ষমতাবান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pairing Heard Elsewhere",
          "bn": "অন্য আয়াতেও একই জোড়া"
        },
        "p": [
          {
            "en": "The two halves of this verse, dominion and the giving of life and death, travel together in other places too. At 9:116: Indeed, to Allah belongs the dominion of the heavens and the earth; He gives life and causes death; and you have no protector or helper besides Allah. At 7:158 the Messenger ﷺ is told to announce himself as sent from Him to whom belongs the dominion of the heavens and the earth, who gives life and causes death, and the verse goes straight on: so believe in Allah and His Messenger.",
            "bn": "এ আয়াতের দুই অংশ, রাজত্ব আর জীবন-মৃত্যু দেওয়া, কুরআনের অন্য জায়গাতেও একসঙ্গে আসে। ৯:১১৬ আয়াতে: আকাশমণ্ডলী ও পৃথিবীর রাজত্ব আল্লাহরই, তিনিই জীবন দেন, তিনিই মৃত্যু ঘটান, আর আল্লাহ ছাড়া তোমাদের কোনো অভিভাবক নেই, কোনো সাহায্যকারীও নেই। ৭:১৫৮ আয়াতে রাসূল ﷺ-কে বলতে বলা হয়েছে, তিনি এসেছেন সেই সত্তার পক্ষ থেকে, যিনি আকাশ ও পৃথিবীর রাজত্বের মালিক, যিনি জীবন দেন ও মৃত্যু আনেন। আর আয়াতটি সঙ্গে সঙ্গেই বলে: কাজেই আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনো।"
          },
          {
            "en": "That second sequence is worth noticing, because Surat al-Hadid follows a similar path over a longer stretch. Here the dominion and the giving of life and death come at 57:2, and the command to believe in Allah and His Messenger arrives at 57:7. The order in both places is the same: first who He is and what He holds, then what is asked. This is an observation on the wording; none of the commentaries consulted for this verse makes it.",
            "bn": "দ্বিতীয় আয়াতের এই ক্রমটা খেয়াল করার মতো, কারণ সূরা হাদীদও লম্বা পরিসরে প্রায় একই পথে চলে। এখানে রাজত্ব আর জীবন-মৃত্যুর কথা আসে ৫৭:২ আয়াতে, আর আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনার আদেশ আসে ৫৭:৭ আয়াতে। দুই জায়গাতেই ক্রম একই: আগে তিনি কে আর কী তাঁর হাতে, তারপর কী চাওয়া হচ্ছে। এ তুলনা শব্দবিন্যাস দেখে করা একটি পর্যবেক্ষণ মাত্র। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলোর কোনোটিতে এ কথা নেই।"
          },
          {
            "en": "A third parallel joins all three clauses. Surat al-Mulk opens: Blessed is He in whose hand is the dominion, and He has power over all things, and continues at 67:2, who created death and life to test you, which of you is best in deed. There the pairing is given a purpose, a test of deeds. As for narrations, none of the commentaries read for this verse attaches a hadith to 57:2 itself; the reports they bring belong to the surah's opening and to 57:3.",
            "bn": "তৃতীয় একটি সমান্তরাল আয়াত তিনটি অংশকেই একসঙ্গে ধরে। সূরা মুলক শুরু হয় এভাবে: মহান তিনি, যাঁর হাতে রাজত্ব, আর তিনি সব কিছুর উপর ক্ষমতাবান। তারপর ৬৭:২ আয়াতে: যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন তোমাদের পরীক্ষা করার জন্য, আমলের দিক থেকে তোমাদের মধ্যে কে উত্তম। সেখানে এই জোড়ার একটা উদ্দেশ্যও বলে দেওয়া হয়েছে: আমলের পরীক্ষা। আর হাদীসের কথা: এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই ৫৭:২ আয়াতের সঙ্গে নির্দিষ্ট কোনো হাদীস যুক্ত করেনি। তারা যেসব বর্ণনা আনে, সেগুলো সূরার শুরুর আর ৫৭:৩ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Guests Until the Appointed Term",
          "bn": "নির্ধারিত মেয়াদ পর্যন্ত মেহমান"
        },
        "p": [
          {
            "en": "Read with its commentators, the verse leaves the reader with a modest place. The heavens and the earth are His by ownership and by command; nothing in them can hold out against Him. What a person receives, he receives from the Owner who gives whom He wills what He wills. His life began as a lifeless drop that was turned through stages before the spirit came, and it will end when his term is reached, not a moment before. Nothing in that span is beyond the One who decided it.",
            "bn": "তাফসীরকারদের সঙ্গে পড়লে আয়াতটি পাঠককে একটি বিনয়ী জায়গায় দাঁড় করায়। মালিকানা আর হুকুম, দুই দিক থেকেই আসমান ও যমীন তাঁর, কোনো কিছুই তাঁকে ঠেকাতে পারে না। মানুষ যা পায়, তা পায় সেই মালিকের কাছ থেকে, যিনি যাকে চান যা চান দেন। তার জীবন শুরু হয়েছিল প্রাণহীন এক বিন্দু হিসেবে, রূহ আসার আগে যাকে কয়েকটি ধাপ পার করানো হয়েছিল। আর জীবন শেষ হবে তখনই, যখন তার মেয়াদ পূর্ণ হবে, এক মুহূর্তও আগে নয়। এই পুরো সময়ের কিছুই তাঁর সাধ্যের বাইরে নয়, যিনি তা ঠিক করেছেন।"
          },
          {
            "en": "That is not a counsel of helplessness. It removes two burdens: the pretence of owning what is only held for a while, and the fear of any creature's power over one's livelihood or standing, since honour and abasement are in the same hand as life and death. The surah draws its own conclusions later. 57:7 turns this ownership into a command to spend, and 57:10 returns to it as the inheritance of the heavens and the earth. The next step in the reading is 57:3, He is the First and the Last.",
            "bn": "এ কথা অসহায়ত্বের উপদেশ নয়। বরং এ দুটি বোঝা নামিয়ে দেয়। একটি হলো, কিছুদিনের জন্য হাতে পাওয়া জিনিসের মালিক সাজার ভান। অন্যটি হলো, রুজি বা সম্মানের ব্যাপারে কোনো সৃষ্টির ক্ষমতাকে ভয় পাওয়া, কারণ সম্মান আর অপমানও সেই একই হাতে, যে হাতে জীবন ও মৃত্যু। সূরা নিজেই পরে এর ফল টেনেছে। ৫৭:৭ আয়াত এই মালিকানাকে ব্যয় করার আদেশে রূপ দেয়, আর ৫৭:১০ আয়াত আসমান ও যমীনের উত্তরাধিকারের কথা বলে আবার এখানে ফেরে। পাঠের পরের ধাপ ৫৭:৩ আয়াত: তিনিই প্রথম, তিনিই শেষ।"
          }
        ]
      }
    ]
  },
  "57:3": {
    "sections": [
      {
        "h": {
          "en": "Four Names, One Pronoun",
          "bn": "চার নাম, এক সর্বনাম"
        },
        "p": [
          {
            "en": "Huwa al-awwalu wa al-akhiru wa az-zahiru wa al-batin, wa huwa bi-kulli shay'in 'alim: He is the First and the Last, the Manifest and the Hidden, and He is Knowing of all things. The verse is nine Arabic words long and has no verb in it. Twice it says huwa, He. The first huwa carries four names, each joined to the next by wa, and. The second carries one description, the Knowing, and sets no limit on what He knows.",
            "bn": "হুওয়াল আওয়ালু ওয়াল আখিরু ওয়ায যাহিরু ওয়াল বাতিন, ওয়া হুওয়া বিকুল্লি শাইয়িন আলীম: তিনিই প্রথম, তিনিই শেষ, তিনিই প্রকাশ্য, তিনিই গুপ্ত, আর তিনি সবকিছু জানেন। আরবিতে আয়াতটি ৯ শব্দের, তাতে কোনো ক্রিয়া নেই। 'হুওয়া', অর্থাৎ তিনি, এসেছে দুবার। প্রথমবার তার সঙ্গে আছে চারটি নাম, প্রতিটি পরেরটির সঙ্গে 'ওয়া' (আর) দিয়ে জোড়া। দ্বিতীয়বার আছে একটি গুণ, তিনি জানেন, আর সেই জানার কোনো সীমা টানা হয়নি।"
          },
          {
            "en": "The place matters too. In 57:1 everything in the heavens and the earth glorifies Allah, and in 57:2 their dominion is His, and He gives life and causes death. Here the surah pauses over Him alone and names Him. The next verse, 57:4, goes back to the heavens and the earth and to His being with you wherever you are, and has its own reflection. Az-Zahir and al-Batin, with the definite article, occur nowhere else in the Qur'an, so this line is where a reader meets them as names.",
            "bn": "আয়াতটি কোথায় বসেছে, সেটাও দেখার মতো। ৫৭:১ আয়াতে আসমান ও জমিনের সবকিছু আল্লাহর তাসবীহ পড়ে। ৫৭:২ আয়াতে সেই আসমান-জমিনের রাজত্ব তাঁর, জীবন ও মৃত্যু তিনিই দেন। এখানে এসে সূরা কেবল তাঁর কথাতেই থামে, তাঁর নাম বলে। পরের আয়াত ৫৭:৪ আবার ফিরে যায় আসমান-জমিনের কথায়, আর জানায় তোমরা যেখানেই থাকো তিনি তোমাদের সঙ্গে আছেন। সে আয়াতের আলাদা আলোচনা আছে। 'আল' যুক্ত হয়ে আয-যাহির আর আল-বাতিন কুরআনের আর কোথাও আসেনি। নাম হিসেবে এ দুটির সঙ্গে পাঠকের দেখা হয় এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Explained in a Bedtime Prayer",
          "bn": "ঘুমের আগের দোয়ায় ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Al-Qurtubi says that the meanings of these names are disputed and that he has set them out in another book of his. Then he says something stronger: the Messenger of Allah ﷺ explained them himself, in a way that leaves no need for anyone else's word. He means a supplication in Sahih Muslim, from Abu Hurayra (RA). Al-Baghawi brings the same supplication with his own chain through Muslim, and Ibn Kathir gives it under this verse from both Ahmad and Muslim.",
            "bn": "কুরতুবী বলেন, এ নামগুলোর অর্থ নিয়ে মতভেদ আছে, নিজের আরেকটি কিতাবে তিনি তা খুলে বলেছেন। এরপর আরও জোরালো একটি কথা বলেন: রাসূলুল্লাহ ﷺ নিজেই এগুলোর ব্যাখ্যা করে দিয়েছেন, এমনভাবে যে আর কারও কথার দরকার থাকে না। তিনি বলছেন সহীহ মুসলিমের একটি দোয়ার কথা, যা আবু হুরায়রা (রাঃ) থেকে এসেছে। বাগাভী মুসলিম হয়ে নিজের সনদে সেই দোয়াটিই আনেন। ইবন কাসীরও এ আয়াতের আলোচনায় আহমাদ ও মুসলিম দুজনের সূত্রে তা উল্লেখ করেন।"
          },
          {
            "en": "In Muslim (2713), Suhayl says that Abu Salih used to tell them to lie on the right side before sleep and say it. It opens by calling on the Lord of the heavens, the earth and the Throne, and seeks refuge in Him. Then, in the published English: 'O Allah, Thou art the First, there is naught before Thee, and Thou art the Last and there is naught after Thee, and Thou art Evident and there is nothing above Thee, and Thou art Innermost and there is nothing beyond Thee. Remove the burden of debt from us and relieve us from want.'",
            "bn": "মুসলিমের (২৭১৩) বর্ণনায় সুহাইল বলেন, আবু সালিহ তাঁদের বলতেন ঘুমাতে গেলে ডান কাতে শুয়ে দোয়াটি পড়তে। শুরুতে ডাকা হয় আসমান, জমিন ও আরশের রবকে, তাঁর কাছে আশ্রয় চাওয়া হয়। তারপর আসে এই কথা: 'হে আল্লাহ, আপনিই প্রথম, আপনার আগে কিছু নেই। আপনিই শেষ, আপনার পরে কিছু নেই। আপনিই প্রকাশ্য, আপনার উপরে কিছু নেই। আপনিই গুপ্ত, আপনাকে ছাড়িয়ে কিছু নেই। আমাদের ঋণ শোধ করে দিন, অভাব থেকে আমাদের মুক্ত করুন।'"
          },
          {
            "en": "Abu Salih narrated this from Abu Hurayra, from the Prophet ﷺ. A second narration in Muslim says that the Messenger of Allah ﷺ used to tell them to say it on going to bed, and a third that he taught it to his daughter Fatima (RA) when she came to ask for a servant. Each name is explained by what it rules out: no before, no after, nothing above, nothing beyond. As-Sa'di and al-Muyassar explain the four names in almost exactly these words.",
            "bn": "আবু সালিহ এটি বর্ণনা করতেন আবু হুরায়রা থেকে, তিনি নবী ﷺ থেকে। মুসলিমের দ্বিতীয় বর্ণনায় আছে, বিছানায় যাওয়ার সময় রাসূলুল্লাহ ﷺ তাঁদের এ দোয়া পড়তে বলতেন। তৃতীয় বর্ণনায় আছে, মেয়ে ফাতিমা (রাঃ) খাদেম চাইতে এলে তিনি তাঁকে এই দোয়া শিখিয়ে দেন। প্রতিটি নামের ব্যাখ্যা এসেছে একটি 'নেই' দিয়ে: আগে কিছু নেই, পরে কিছু নেই, উপরে কিছু নেই, ছাড়িয়ে কিছু নেই। সা'দী ও মুয়াসসার প্রায় হুবহু এই কথাতেই চারটি নামের অর্থ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Everything, After Everything",
          "bn": "সবকিছুর আগে, সবকিছুর পরে"
        },
        "p": [
          {
            "en": "At-Tabari explains the first two names together. He is before everything, without limit, and after everything, without end. He gives the reason plainly: Allah was when nothing besides Him existed, and He will be after all things have passed away. For this at-Tabari quotes 28:88, everything will perish except His Face. Al-Baghawi says much the same: first with no beginning, last with no ending; things pass away and He remains. He presents this, with his gloss on the other two names, as the sense of what Ibn 'Abbas (RA) said.",
            "bn": "প্রথম দুটি নাম তাবারী একসঙ্গে ব্যাখ্যা করেন। তিনি সবকিছুর আগে, যার কোনো সীমা নেই; তিনি সবকিছুর পরে, যার কোনো শেষ নেই। কারণটাও সোজা কথায় বলেন: আল্লাহ তখনো ছিলেন যখন তিনি ছাড়া আর কিছুর অস্তিত্ব ছিল না, আর সব ফুরিয়ে যাওয়ার পরও তিনি থাকবেন। এর পক্ষে তাবারী ২৮:৮৮ আনেন, তাঁর চেহারা ছাড়া সবকিছুই ধ্বংস হবে। বাগাভীর কথাও প্রায় একই: তিনি প্রথম, তাঁর কোনো শুরু নেই; তিনি শেষ, তাঁর কোনো সমাপ্তি নেই। সব মুছে যায়, তিনি থেকে যান। বাকি দুই নামের ব্যাখ্যাসহ এ কথাকে তিনি ইবন আব্বাস (রাঃ)-এর বক্তব্যের মর্ম বলে জানান।"
          },
          {
            "en": "Ma'arif al-Qur'an cites the same verse and adds a point of care. Paradise and Hell, and the people who enter them, will not actually perish. Yet perishing is possible for them in a way it never is for Him, so He alone is the Last. It also passes on, from Ruh al-Ma'ani, another view of this name by al-Ghazali: Allah is the Last because knowing Him is the final goal, which a person reaches only after passing through the stages on the way.",
            "bn": "মাআরিফুল কুরআনও সেই আয়াতটিই আনে, সঙ্গে একটি সতর্ক কথা যোগ করে। জান্নাত, জাহান্নাম আর সেখানকার বাসিন্দারা বাস্তবে ধ্বংস হবে না। তবু তাদের বেলায় ধ্বংস হওয়া সম্ভব, আল্লাহর বেলায় তা কখনোই সম্ভব নয়। তাই 'শেষ' কেবল তিনিই। রূহুল মাআনীর সূত্রে এ নাম নিয়ে গাযালীর আরেকটি কথাও সেখানে আছে: আল্লাহ শেষ এই অর্থে যে, তাঁকে চেনাই মানুষের শেষ লক্ষ্য। পথের একেকটি ধাপ পেরিয়ে তবেই মানুষ সেখানে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Above Everything, Nearer Than Everything",
          "bn": "সবার উপরে, সবার কাছে"
        },
        "p": [
          {
            "en": "On az-Zahir the commentators differ. At-Tabari: He is over everything beneath Him, the High above all things, and nothing is higher than He. Al-Baghawi: the Prevailing, the High over everything. Al-Qurtubi, straight after quoting the prayer, says the name means He who prevails, and adds that Allah knows best. Ma'arif al-Qur'an takes it as the Manifest: nothing is more evident than He, since His wisdom and power can be seen in every particle of the world.",
            "bn": "আয-যাহির নামের ব্যাখ্যায় তাফসীরকারেরা সবাই এক কথা বলেন না। তাবারী বলেন, নিজের নিচের সবকিছুর উপর তিনি, সবার উপরে সুউচ্চ, তাঁর চেয়ে উঁচু কিছু নেই। বাগাভী বলেন, সবকিছুর উপর বিজয়ী ও সুউচ্চ। কুরতুবী দোয়াটি আনার পরপরই বলেন, এ নামের অর্থ বিজয়ী, আর শেষে যোগ করেন, আল্লাহই ভালো জানেন। মাআরিফুল কুরআন একে নেয় 'প্রকাশ্য' অর্থে: তাঁর চেয়ে স্পষ্ট কিছু নেই, কারণ জগতের প্রতিটি কণায় তাঁর হিকমত ও কুদরত চোখে পড়ে।"
          },
          {
            "en": "On al-Batin they differ again. At-Tabari says that nothing is nearer to anything than He is, and quotes 50:16, We are nearer to him than his jugular vein. Al-Baghawi and al-Qurtubi say the name means the One who knows. Ma'arif al-Qur'an says His true being is hidden, beyond the reach of any mind. Ibn Kathir quotes a note from al-Bukhari, in the words of a Yahya whom al-Mizzi identified as al-Farra', that ties both names to knowledge: az-Zahir over everything in knowledge, al-Batin over everything in knowledge.",
            "bn": "আল-বাতিন নিয়েও কথা আলাদা। তাবারী বলেন, কোনো কিছুর এত কাছে আর কেউ নেই যত কাছে তিনি। দলিল হিসেবে আনেন ৫০:১৬, আমি তার গলার শিরার চেয়েও তার কাছে। বাগাভী ও কুরতুবীর মতে এ নামের অর্থ, যিনি জানেন। মাআরিফুল কুরআন বলে, তাঁর প্রকৃত সত্তা গোপন, কোনো বুদ্ধি সেখানে পৌঁছায় না। ইবন কাসীর বুখারীর একটি মন্তব্য তুলে দেন, যা দুটি নামকেই জ্ঞানের সঙ্গে জোড়ে: জ্ঞানে তিনি সবকিছুর উপর যাহির, জ্ঞানে তিনি সবকিছুর উপর বাতিন। কথাটি ইয়াহইয়ার। ইবন কাসীরের উস্তাদ মিযযী জানান, ইনি ফাররা।"
          },
          {
            "en": "So one name is read as height, victory and clear evidence, and the other as nearness, knowledge and being beyond our grasp. This reflection does not choose among them, and how the nearness in 50:16 is understood has its own discussion there. What holds the readings together is the boundary the Prophet ﷺ gave: nothing above Him, nothing beyond Him. We stop where those words stop and add no picture of our own.",
            "bn": "তাহলে একটি নামের অর্থ করা হয়েছে উচ্চতা, বিজয় ও স্পষ্ট প্রকাশ। অন্যটির অর্থ করা হয়েছে নৈকট্য, জ্ঞান ও আমাদের নাগালের বাইরে থাকা। এ আলোচনা এর কোনো একটি বেছে নেয় না। ৫০:১৬ আয়াতের নৈকট্য কীভাবে বোঝা হয়েছে, তা সে আয়াতের নিজের আলোচনায় আছে। সব ব্যাখ্যাকে এক জায়গায় ধরে রাখে নবী ﷺ-এর টেনে দেওয়া সীমা: তাঁর উপরে কিছু নেই, তাঁকে ছাড়িয়ে কিছু নেই। সে কথা যেখানে থেমেছে আমরাও সেখানে থামি, নিজের থেকে কোনো ছবি আঁকি না।"
          },
          {
            "en": "English readers therefore meet these two names under many words: Ascendant and Intimate, Manifest and Hidden, Evident and Innermost. Each choice leans towards one of the readings above. Ascendant suits nothing above Him; Manifest and Evident suit the signs that point to Him. Intimate and Innermost suit nearness; Hidden suits what no mind can reach. None of them is the whole name. The sentence in the prayer explains each name without replacing it.",
            "bn": "এ কারণেই অনুবাদে নাম দুটির জন্য এত রকম শব্দ চোখে পড়ে। আয-যাহিরের জায়গায় কেউ লেখেন সুউচ্চ, কেউ প্রকাশ্য, কেউ সুস্পষ্ট। আল-বাতিনের জায়গায় কেউ লেখেন নিকটতম, কেউ অন্তরতম, কেউ গুপ্ত। প্রতিটি শব্দ উপরের কোনো একটি ব্যাখ্যার দিকে ঝুঁকে আছে। 'সুউচ্চ' মেলে তাঁর উপরে কিছু না থাকার সঙ্গে, 'প্রকাশ্য' মেলে তাঁর নিদর্শনের সঙ্গে, 'নিকটতম' মেলে নৈকট্যের সঙ্গে, 'গুপ্ত' মেলে বুদ্ধির নাগালের বাইরে থাকার সঙ্গে। কোনোটিই পুরো নাম নয়। দোয়ার বাক্যটিতে নামের অর্থ আছে, আবার নামটিও অটুট আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than Ten Sayings",
          "bn": "দশটিরও বেশি ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ibn Kathir speaks of ten-odd sayings about this verse, and Ma'arif al-Qur'an, which also speaks of more than ten, says they do not contradict one another. Al-Baghawi preserves several. As-Suddi turned each name into a moment in a believer's life: the First by His kindness, when He made you know that He is One; the Last by His generosity, when He taught you to repent of what you did; az-Zahir by His help, when He enabled you to prostrate to Him; al-Batin by His covering, when you disobeyed and He concealed it.",
            "bn": "ইবন কাসীর জানান, এ আয়াত নিয়ে দশের কিছু বেশি কথা আছে। মাআরিফুল কুরআনও দশটির বেশি ব্যাখ্যার কথা বলে, আর জানায় এগুলোর একটির সঙ্গে আরেকটির বিরোধ নেই। বাগাভী তার কয়েকটি ধরে রেখেছেন। সুদ্দী প্রতিটি নামকে মুমিনের জীবনের একেকটি মুহূর্তের সঙ্গে মিলিয়েছেন। তিনি প্রথম তাঁর অনুগ্রহে, যখন তোমাকে চিনিয়েছেন যে তিনি এক। তিনি শেষ তাঁর দানে, যখন কৃত গুনাহ থেকে তওবা করতে শিখিয়েছেন। তিনি যাহির তাঁর তাওফীকে, যখন তোমাকে সিজদা করতে দিয়েছেন। তিনি বাতিন তাঁর ঢেকে রাখায়, যখন তুমি নাফরমানি করেছ আর তিনি তা আড়াল করেছেন।"
          },
          {
            "en": "Al-Junayd's version is shorter: the First by opening hearts, the Last by forgiving sins, az-Zahir by lifting distress, al-Batin by knowing the unseen. And when 'Umar (RA) asked Ka'b about the verse, al-Baghawi reports, Ka'b answered that Allah's knowledge of the first is like His knowledge of the last, and His knowledge of the outward like His knowledge of the inward. These are people's words, not hadith, and they do not replace the Prophet's explanation ﷺ. They show what the names meant to those who lived with them.",
            "bn": "জুনাইদের কথা আরও ছোট: তিনি প্রথম অন্তর খুলে দেওয়ায়, শেষ গুনাহ মাফ করায়, যাহির কষ্ট দূর করায়, বাতিন গায়েব জানায়। বাগাভী আরও বর্ণনা করেন, উমর (রাঃ) এ আয়াত নিয়ে কা'বকে জিজ্ঞেস করেছিলেন। কা'ব জবাব দেন, শেষকে আল্লাহ যেমন জানেন, প্রথমকেও তেমনি জানেন; ভেতরকে যেমন জানেন, বাইরকেও তেমনি জানেন। এগুলো মানুষের কথা, হাদীস নয়। নবী ﷺ-এর ব্যাখ্যার জায়গায় এগুলো বসে না। তবে নামগুলোকে সঙ্গী করে যাঁরা চলেছেন, তাঁদের কাছে এর মানে কী ছিল তা এখানে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Doubt Stirs",
          "bn": "মনে সন্দেহ জাগলে"
        },
        "p": [
          {
            "en": "Abu Dawud (5110) records a conversation that Ibn Kathir also brings here. Abu Zumayl asked Ibn 'Abbas (RA) about something he found in his chest. What is it? By Allah, he said, I will not speak of it. Is it some kind of doubt? asked Ibn 'Abbas, and he laughed. No one has escaped that, he said, and he recited from 10:94. Then, in the published English: 'If you find something in your heart, say: He is the first and the Last, the Evident and the Immanent, and He has full knowledge of all things.'",
            "bn": "আবু দাউদ (৫১১০) একটি কথোপকথন বর্ণনা করেন, ইবন কাসীরও তা এখানে আনেন। আবু যুমাইল ইবন আব্বাস (রাঃ)-কে বললেন, বুকের ভেতর একটা কিছু টের পান, সেটা কী? ইবন আব্বাস জানতে চাইলেন, কী সেটা? তিনি বললেন, আল্লাহর কসম, আমি তা মুখে আনব না। ইবন আব্বাস জিজ্ঞেস করলেন, সন্দেহজাতীয় কিছু? তারপর হাসলেন। বললেন, এ থেকে কেউ রেহাই পায়নি, আর ১০:৯৪ থেকে তিলাওয়াত করলেন। শেষে বললেন: 'মনে এমন কিছু পেলে বলবে: তিনিই প্রথম, তিনিই শেষ, তিনিই প্রকাশ্য, তিনিই গুপ্ত, আর তিনি সবকিছু জানেন।'"
          },
          {
            "en": "Abu Dawud gives no grading with it, and the advice is a Companion's own, not raised to the Prophet ﷺ. Ma'arif al-Qur'an opens its comment on this verse with it, in the form of advice to recite the words softly when a whisper makes a person doubt Allah or the religion. Look at how Ibn 'Abbas answers. He does not press for the thought itself, does not call the man weak in faith, and does not open a debate. He laughs, tells him he is not alone, and gives him a verse to say.",
            "bn": "আবু দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি। পরামর্শটিও একজন সাহাবীর নিজের, নবী ﷺ-এর কথা হিসেবে বর্ণিত নয়। মাআরিফুল কুরআন এ আয়াতের আলোচনা শুরুই করে এটি দিয়ে, আর বলে, কুমন্ত্রণায় আল্লাহ বা দ্বীন নিয়ে সন্দেহ এলে আয়াতটি আস্তে আস্তে পড়তে। ইবন আব্বাস কীভাবে জবাব দিলেন, সেটা দেখুন। চিন্তাটা কী, তা খুলে বলতে চাপ দিলেন না। লোকটিকে দুর্বল ঈমানের বললেন না, তর্কও জুড়লেন না। হাসলেন, জানালেন এমন শুধু তার একার হয় না, তারপর পড়ার জন্য একটি আয়াত দিলেন।"
          },
          {
            "en": "There is comfort here for anyone frightened by a thought they never invited. Abu Zumayl's reluctance to say it aloud shows how much it troubled him. He went to someone with knowledge, and was given words that turn the mind from the thought to Allah; both are open to us as well. If such thoughts keep returning and wear a person down, asking for help is no failure of faith. And whoever is asked can learn from that laugh, and answer gently.",
            "bn": "না চাইতেই মাথায় আসা কোনো চিন্তা যাকে ভয় পাইয়ে দেয়, তার জন্য এখানে সান্ত্বনা আছে। আবু যুমাইল কথাটা মুখে আনতে চাননি, এতেই বোঝা যায় তা তাঁকে কতটা কষ্ট দিচ্ছিল। তিনি যা করেছেন, আমরাও তা পারি। তিনি একজন আলেমের কাছে গেছেন, আর এমন কথা পেয়েছেন যা মনকে সেই চিন্তা থেকে সরিয়ে আল্লাহর দিকে ফেরায়। এমন চিন্তা বারবার ফিরে এসে কাউকে কাহিল করে দিলে সাহায্য চাওয়া ঈমানের দুর্বলতা নয়। আর যাঁকে জিজ্ঞেস করা হয়, তিনি সেই হাসি থেকে শিখতে পারেন, নরম গলায় জবাব দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports, Mentioned Only",
          "bn": "দুই বর্ণনা, শুধু উল্লেখ"
        },
        "p": [
          {
            "en": "Two other reports stand beside this verse in the commentaries. One, from al-'Irbad, speaks of a verse of special merit without naming it; Ibn Kathir takes it to be this one, and the reflection on 57:1 discusses it. The other is a long report about the layers of the heavens and the earths, which at-Tirmidhi (3298) records. He calls it gharib by this route and notes that, according to three earlier scholars, al-Hasan did not hear from Abu Hurayra. So it is mentioned here and nothing is built on it. None of the commentaries read here gives an occasion for the verse.",
            "bn": "তাফসীরগুলোতে এ আয়াতের পাশে আরও দুটি বর্ণনা আছে। একটি ইরবাদ (রাঃ)-এর, তাতে বিশেষ ফযীলতের একটি আয়াতের কথা আছে, তবে আয়াতটির নাম নেই। ইবন কাসীরের মতে সেটি এই আয়াত। ৫৭:১ আয়াতের আলোচনায় তা এসেছে। অন্যটি আসমান ও জমিনের স্তর নিয়ে দীর্ঘ এক বর্ণনা, তিরমিযী (৩২৯৮) তা এনেছেন। তিনি একে এই সূত্রে গরীব বলেন, আর আগের তিনজন আলেমের বরাতে জানান, হাসান আবু হুরায়রা থেকে সরাসরি শোনেননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কোনো কথা দাঁড় করানো হলো না। এখানে পড়া কোনো তাফসীরে আয়াতটি নাযিলের কোনো উপলক্ষও পাওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Names, Then a Debt",
          "bn": "চার নামের পর ঋণের কথা"
        },
        "p": [
          {
            "en": "The verse closes: and He is Knowing of all things. At-Tabari says that nothing is hidden from Him, not an atom's weight in the earth or the sky, nor anything smaller or larger, words close to 10:61. Al-Qurtubi: He knows what was and what will be. As-Sa'di says His knowledge takes in the outward and the inward, secrets and hidden things, matters early and late. His pairs, we may notice, answer the names: early and late beside the First and the Last, outward and inward beside az-Zahir and al-Batin.",
            "bn": "আয়াত শেষ হয় এই কথায়: আর তিনি সবকিছু জানেন। তাবারী বলেন, কিছুই তাঁর কাছে গোপন নয়, জমিনে বা আসমানে এক কণা পরিমাণও নয়, তার চেয়ে ছোট বা বড় কিছুও নয়। কথাটি ১০:৬১ আয়াতের ভাষার কাছাকাছি। কুরতুবী বলেন, যা ছিল আর যা হবে, সবই তিনি জানেন। সা'দী বলেন, তাঁর জ্ঞান ঘিরে আছে বাইরের ও ভেতরের বিষয়, রহস্য ও গোপন কথা, আগের ও পরের ব্যাপার। খেয়াল করলে দেখা যায়, তাঁর এই জোড়াগুলো যেন নামগুলোরই প্রতিধ্বনি: প্রথম ও শেষের পাশে আগের ও পরের, আয-যাহির ও আল-বাতিনের পাশে বাইরের ও ভেতরের।"
          },
          {
            "en": "Go back to the prayer and see where it goes next. Right after the names, with no pause, comes a request about debt and want. The widest words a person can say about Allah lead straight to an unpaid bill. Nobody is asked to become lofty before mentioning money, and the need is not too small for the names. It may also be why the names come first: whoever has just said that nothing is above Him and nothing is beyond Him asks differently, with less panic and more trust.",
            "bn": "দোয়াটির কাছে আবার ফিরে দেখুন এরপর কী আসে। নামগুলোর পরই, মাঝে কোনো বিরতি ছাড়া, ঋণ আর অভাবের কথা। আল্লাহ সম্পর্কে মানুষ যত বড় কথা বলতে পারে, তা সোজা গিয়ে ঠেকে শোধ না হওয়া এক দেনায়। টাকাপয়সার কথা তোলার আগে খুব উঁচু স্তরের মানুষ হতে হবে, এমন শর্ত নেই। এত বড় নামের সামনে এই দরকারটুকু তুচ্ছও নয়। নামগুলো আগে আসার কারণও হয়তো এটাই। যে এইমাত্র বলল তাঁর উপরে কিছু নেই, তাঁকে ছাড়িয়ে কিছু নেই, তার চাওয়ার ধরন বদলে যায়। তাতে অস্থিরতা কমে, ভরসা বাড়ে।"
          },
          {
            "en": "So the verse can be carried to bed tonight. Lie down on the right side, as the narration describes, and say the prayer slowly enough to hear each name. Let the First answer the regret about how something began, and the Last the fear of how it will end. Let the other two answer whatever you show the world and whatever you hide from it. Then name the debt, the illness or the worry in your own words. He knew it already; the telling is for you.",
            "bn": "তাই আজ রাতেই আয়াতটি সঙ্গে নিয়ে ঘুমাতে যাওয়া যায়। বর্ণনায় যেমন আছে, ডান কাতে শুয়ে পড়ুন। দোয়াটি এমন ধীরে পড়ুন যেন প্রতিটি নাম নিজের কানে পৌঁছায়। কোনো কিছুর শুরুটা নিয়ে আফসোস থাকলে তার জবাব হোক 'প্রথম' নামটি। শেষটা নিয়ে ভয় থাকলে তার জবাব হোক 'শেষ' নামটি। মানুষকে যা দেখান আর যা লুকিয়ে রাখেন, তার জবাব হোক বাকি দুটি নাম। তারপর ঋণ, অসুখ বা দুশ্চিন্তার কথাটা নিজের ভাষায় বলুন। তিনি আগে থেকেই জানতেন, বলাটা আপনার নিজের জন্য।"
          }
        ]
      }
    ]
  },
  "57:4": {
    "sections": [
      {
        "h": {
          "en": "A Long Verse Among Short Ones",
          "bn": "ছোট আয়াতের মাঝে দীর্ঘ আয়াত"
        },
        "p": [
          {
            "en": "Surah al-Hadid opens with three short verses about who Allah is. In 57:1 whatever is in the heavens and the earth exalts Him, the Exalted in Might, the Wise. In 57:2 the dominion of both is His; He gives life and causes death and is competent over all things. In 57:3 He is the First and the Last, the Manifest and the Hidden, and Knowing of all things. Those verses run to 9, 11 and 9 Arabic words. Then comes 57:4, at 36 words, opening with huwa alladhi: it is He who.",
            "bn": "সূরা হাদীদ শুরু হয় তিনটি ছোট আয়াত দিয়ে, যেগুলো কেবল বলে আল্লাহ কে। ৫৭:১ আয়াতে আসমান ও যমীনে যা কিছু আছে সবই তাঁর মহিমা ঘোষণা করে, তিনি প্রবল পরাক্রান্ত, প্রজ্ঞাময়। ৫৭:২ আয়াতে দুয়েরই রাজত্ব তাঁর, তিনি জীবন দেন, মৃত্যু দেন, সবকিছুর উপর তিনি ক্ষমতাবান। ৫৭:৩ আয়াতে তিনি প্রথম ও শেষ, প্রকাশ্য ও গোপন, সবকিছু সম্পর্কে জ্ঞাত। আরবিতে আয়াত তিনটির শব্দসংখ্যা ৯, ১১ ও ৯। এরপর আসে ৩৬ শব্দের ৫৭:৪, যার শুরু হুয়াল্লাযী দিয়ে: তিনিই সেই সত্তা, যিনি।"
          },
          {
            "en": "Two short verses follow it. In 57:5 the dominion is His and all matters are returned to Him. Ibn Kathir, in the abridged English commentary that takes 57:4 to 57:6 together, reads this as His being King and Owner of this world and the next, to whom every matter is referred on the Day of Resurrection, a judge who wrongs no one by a speck's weight. In 57:6 He merges night into day and day into night and knows what the breasts hold; Ibn Kathir sees there the lengths of night and day changing and the seasons turning, by His wisdom and measure.",
            "bn": "এর পরে আসে দুটি ছোট আয়াত। ৫৭:৫ আয়াতে রাজত্ব তাঁর, আর সব বিষয় তাঁরই কাছে ফিরে যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৫৭:৪ থেকে ৫৭:৬ পর্যন্ত একসঙ্গে ব্যাখ্যা করে। তাঁর মতে এর অর্থ, দুনিয়া ও আখিরাতের বাদশাহ ও মালিক তিনিই। কিয়ামতের দিন প্রতিটি বিষয় তাঁর কাছে পেশ হবে, আর তিনি এমন বিচারক যিনি ধুলিকণা পরিমাণও জুলুম করেন না। ৫৭:৬ আয়াতে তিনি রাতকে দিনে আর দিনকে রাতে প্রবেশ করান, অন্তরের খবর জানেন। ইবন কাসীর এখানে দেখেন রাত-দিনের দৈর্ঘ্যের ওঠানামা আর ঋতুর পালাবদল, যা চলে তাঁর প্রজ্ঞা ও পরিমাপ অনুযায়ী।"
          },
          {
            "en": "Only after these six verses does the surah turn to commands. In 57:7 it calls for faith in Allah and His Messenger and for spending from what He has made people successors over, and that verse has its own article in this collection. Further on, 57:16 asks whether the time has not come for the hearts of the believers to humble themselves at His remembrance. The verse studied here is the longest in that opening block.",
            "bn": "এই ছয়টি আয়াতের পরেই কেবল সূরাটি আদেশের দিকে ফেরে। ৫৭:৭ আয়াতে আহ্বান আসে আল্লাহ ও তাঁর রসূলের প্রতি ঈমান আনার, আর তিনি যে সম্পদে মানুষকে উত্তরাধিকারী বানিয়েছেন তা থেকে ব্যয় করার। এই সংকলনে সে আয়াতের আলাদা প্রবন্ধ আছে। আরও পরে ৫৭:১৬ প্রশ্ন তোলে: মুমিনদের অন্তর আল্লাহর জিকিরে বিনীত হওয়ার সময় কি এখনো আসেনি? শুরুর সেই অংশে আলোচ্য আয়াতটিই সবচেয়ে দীর্ঘ।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Days, Then the Throne",
          "bn": "ছয় দিন, তারপর আরশ"
        },
        "p": [
          {
            "en": "Huwa alladhi khalaqa as-samawati wal-arda fi sittati ayyam: it is He who created the heavens and the earth in six days. The commentators say little about the days themselves, and this article says no more than they do. At-Tabari glosses the clause as ansha'a, brought into being: He brought into being the seven heavens and the earths, then ordered them and all that is in them. Ibn Kathir and the Muyassar both add wa ma baynahuma, and what is between them, so that the span takes in the heavens, the earth and everything between.",
            "bn": "হুয়াল্লাযী খালাকাস সামাওয়াতি ওয়াল আরদা ফী সিত্তাতি আইয়াম: তিনিই আসমান ও যমীনকে ছয়টি দিনে সৃষ্টি করেছেন। দিনগুলো নিয়ে তাফসীরকারেরা বেশি কিছু বলেননি, এ প্রবন্ধও তাঁদের চেয়ে বেশি বলবে না। তাবারী অংশটির ব্যাখ্যা করেন আনশাআ শব্দে, অর্থাৎ অস্তিত্বে আনলেন। তাঁর ভাষায়, তিনি সাতটি আসমান ও যমীনসমূহ অস্তিত্বে এনেছেন, তারপর সেগুলো এবং সেগুলোর ভেতরের সবকিছুর বন্দোবস্ত করেছেন। ইবন কাসীর ও মুয়াসসার দুজনেই যোগ করেন ওয়া মা বাইনাহুমা, আর এ দুয়ের মাঝে যা আছে। ফলে সৃষ্টির পরিধিতে আসে আসমান, যমীন এবং মাঝের সবকিছু।"
          },
          {
            "en": "As-Sa'di is the only fetched commentator who names the days: the first of them, he says, was Sunday and the last Friday. Ibn Kathir restates the verse, that Allah tells of creating them in six days and then of His istiwa' on the Throne after creating them, and adds that the verse and others like it were discussed in Surat al-A'raf, which spares him repeating it. Al-Qurtubi says the same clause was covered in full under al-A'raf. Those earlier discussions were not fetched for this verse, so the article leaves them there.",
            "bn": "দিনগুলোর নাম বলেন কেবল সা'দী, যাঁর তাফসীর এ আয়াতের জন্য আনা হয়েছে তাঁদের মধ্যে একমাত্র তিনিই। তাঁর মতে প্রথম দিনটি ছিল রবিবার, শেষটি শুক্রবার। ইবন কাসীর আয়াতের কথাটাই আবার বলেন: আল্লাহ জানাচ্ছেন যে তিনি এগুলো ছয়টি দিনে সৃষ্টি করেছেন, তারপর সৃষ্টির পরে আরশে তাঁর ইসতিওয়ার কথা। সঙ্গে বলেন, এ আয়াত ও এর মতো আয়াত নিয়ে সূরা আ'রাফে আলোচনা হয়ে গেছে, তাই এখানে আর পুনরাবৃত্তি দরকার নেই। কুরতুবীও বলেন, অংশটি আ'রাফে পূর্ণভাবে আলোচিত হয়েছে। সেই আগের আলোচনা এ আয়াতের জন্য আনা হয়নি, তাই প্রবন্ধ সেগুলো সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Above the Throne, in Their Words",
          "bn": "আরশের উপরে, তাঁদের ভাষায়"
        },
        "p": [
          {
            "en": "Thumma istawa 'ala al-'arsh: then He rose over the Throne. This is the first of the verse's two clauses about Allah's attributes, and here the article reports the commentators' words and adds none of its own. At-Tabari writes: then He rose over His Throne, fa-irtafa'a 'alayhi wa 'ala, so He was raised above it and was exalted. The Muyassar glosses istawa as 'ala wa-irtafa'a, rose high and was raised, over His Throne above all His creation, and calls it an istiwa' that befits His majesty.",
            "bn": "সুম্মাসতাওয়া আলাল আরশ: তারপর তিনি আরশে সমুন্নত হলেন। আল্লাহর সিফাত নিয়ে আয়াতে দুটি অংশ আছে, এটি তার প্রথমটি। তাই এখানে প্রবন্ধ কেবল তাফসীরকারদের কথা জানায়, নিজের কিছু যোগ করে না। তাবারী লেখেন: তারপর তিনি তাঁর আরশে ইসতিওয়া করলেন, ফারতাফাআ আলাইহি ওয়া আলা, অর্থাৎ তার উপর উঠলেন ও সমুন্নত হলেন। মুয়াসসার ইসতাওয়ার অর্থ বলে আলা ওয়ারতাফাআ, উঁচু হলেন ও উঠলেন, তাঁর আরশের উপর, সমস্ত সৃষ্টির ঊর্ধ্বে। সঙ্গে বলে, এ ইসতিওয়া তাঁর মহিমার উপযোগী।"
          },
          {
            "en": "As-Sa'di uses the same phrase as the Muyassar: an istiwa' befitting His majesty, above all His creation, and adds nothing further. Ibn Kathir's English abridgement renders his line as rose over the Throne after He created them, then points back to al-A'raf. Al-Qurtubi's own remark on the clause comes later in his passage, beside the verse's second clause about Allah, and is given below with at-Tabari's sentence that holds the two together.",
            "bn": "সা'দীও মুয়াসসারের মতো একই কথা বলেন: তাঁর মহিমার উপযোগী ইসতিওয়া, সমস্ত সৃষ্টির ঊর্ধ্বে। এর বেশি কিছু তিনি বলেন না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে তাঁর কথাটি এসেছে এভাবে: সেগুলো সৃষ্টির পর তিনি আরশে সমুন্নত হলেন। তারপর তিনি পাঠককে আ'রাফের আলোচনায় ফিরিয়ে দেন। কুরতুবীর নিজের মন্তব্য আসে তাঁর আলোচনার শেষ দিকে, যেখানে তিনি অংশটিকে রাখেন আল্লাহ সম্পর্কে আয়াতের দ্বিতীয় অংশের পাশে। সেটি নিচে যথাস্থানে আসবে, তাবারীর সেই বাক্যের সঙ্গে, যেখানে তিনি দুটি অংশ পাশাপাশি রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Soil Takes In",
          "bn": "মাটি যা ভেতরে নেয়"
        },
        "p": [
          {
            "en": "Ya'lamu ma yaliju fil-ard: He knows what enters the earth. At-Tabari explains yaliju as yadkhulu, enters, and keeps it general: what enters it of His creation. He reads the whole clause as Allah telling of His own attribute, that nothing of His creation is hidden from Him. Ibn Kathir is more specific: He knows the number of the seeds and the raindrops that go into it. The Muyassar names seeds, rain and other things; al-Qurtubi names rain and other things; as-Sa'di names seeds, animals and rain.",
            "bn": "ইয়া'লামু মা ইয়ালিজু ফিল আরদ: যমীনে যা প্রবেশ করে, তিনি তা জানেন। তাবারী ইয়ালিজুর অর্থ বলেন ইয়াদখুলু, প্রবেশ করে, আর কথাটিকে সাধারণ রাখেন: তাঁর সৃষ্টির যা কিছু তাতে ঢোকে। পুরো অংশটিকে তিনি পড়েন আল্লাহর নিজের সিফাতের বিবরণ হিসেবে: তাঁর সৃষ্টির কোনো কিছুই তাঁর কাছে গোপন নয়। ইবন কাসীর আরও নির্দিষ্ট করে বলেন: যত বীজ আর যত বৃষ্টির ফোঁটা মাটিতে ঢোকে, তিনি তার সংখ্যা জানেন। মুয়াসসার বলে বীজ, বৃষ্টি ও অন্যান্য জিনিসের কথা। কুরতুবী বলেন বৃষ্টি ও অন্যান্য জিনিস। সা'দী বলেন বীজ, প্রাণী ও বৃষ্টি।"
          },
          {
            "en": "Wa ma yakhruju minha: and what comes out of it. Ibn Kathir names crops, plants and fruits, and the Muyassar gives the same three. Al-Qurtubi says plants and other things; as-Sa'di says plants, trees and animals. Ibn Kathir joins this pair to 6:59, which he quotes: with Him are the keys of the unseen, none knows them but He; He knows what is on land and in the sea; no leaf falls but He knows it, and there is no grain in the darkness of the earth, nothing fresh or dry, but it is in a clear record.",
            "bn": "ওয়া মা ইয়াখরুজু মিনহা: আর যা তা থেকে বের হয়। ইবন কাসীর বলেন শস্য, উদ্ভিদ ও ফলের কথা, মুয়াসসারও এই তিনটির নাম নেয়। কুরতুবী বলেন উদ্ভিদ ও অন্যান্য জিনিস, সা'দী বলেন উদ্ভিদ, গাছ ও প্রাণী। এই জোড়াটির সঙ্গে ইবন কাসীর মিলিয়ে দেন ৬:৫৯ আয়াত, যা তিনি উদ্ধৃত করেন: গায়বের চাবিগুলো তাঁরই কাছে, তিনি ছাড়া কেউ তা জানে না। স্থলে ও সাগরে যা আছে তিনি জানেন। এমন কোনো পাতা ঝরে না যা তিনি জানেন না। মাটির অন্ধকারে এমন কোনো দানা নেই, ভেজা বা শুকনো এমন কিছু নেই, যা সুস্পষ্ট কিতাবে লেখা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain Comes Down, Deeds Go Up",
          "bn": "নামে বৃষ্টি, ওঠে আমল"
        },
        "p": [
          {
            "en": "Wa ma yanzilu mina as-sama': and what descends from the sky. At-Tabari keeps it as wide as the words: anything at all that comes down to the earth. Ibn Kathir lists rains, snow and hail, and then the decrees and rulings that come down with the noble angels. He adds a point he says he made under Surat al-Baqarah: no drop descends from the sky without an angel accompanying it, who settles it in the place where Allah commands. Al-Qurtubi names provision, rain and angels; as-Sa'di names angels, decrees and provisions.",
            "bn": "ওয়া মা ইয়ানযিলু মিনাস সামা: আর যা আকাশ থেকে নামে। তাবারী কথাটিকে শব্দের মতোই প্রশস্ত রাখেন: যমীনে যা কিছু নামে, তার সবই। ইবন কাসীর গুনে বলেন বৃষ্টি, তুষার ও শিলা, তারপর সেই তাকদীর ও বিধান, যা সম্মানিত ফেরেশতাদের সঙ্গে নেমে আসে। তিনি এমন একটি কথাও যোগ করেন, যা তাঁর ভাষায় সূরা বাকারায় আগে বলা হয়েছে: আকাশ থেকে প্রতিটি ফোঁটার সঙ্গে একজন ফেরেশতা নামেন, আর আল্লাহ যেখানে আদেশ করেন সেখানে তা পৌঁছে দেন। কুরতুবী বলেন রিযিক, বৃষ্টি ও ফেরেশতার কথা। সা'দী বলেন ফেরেশতা, তাকদীর ও রিযিক।"
          },
          {
            "en": "Wa ma ya'ruju fiha: and what ascends into it. At-Tabari says it is whatever climbs up to the sky from the earth. Ibn Kathir, al-Qurtubi and the Muyassar all name angels and deeds, al-Qurtubi specifying the deeds of the servants. As-Sa'di's list is the longest: angels, souls, supplications, deeds and other things. For the deeds Ibn Kathir cites a line as coming in the Sahih: the deeds of the night are raised to Him before the day, and the deeds of the day before the night.",
            "bn": "ওয়া মা ইয়া'রুজু ফীহা: আর যা তাতে উঠে যায়। তাবারী বলেন, যমীন থেকে আকাশের দিকে যা কিছু ওঠে। ইবন কাসীর, কুরতুবী ও মুয়াসসার তিনজনই বলেন ফেরেশতা ও আমলের কথা, কুরতুবী আলাদা করে বলেন বান্দাদের আমল। সা'দীর তালিকা সবচেয়ে লম্বা: ফেরেশতা, রূহ, দোয়া, আমল ও অন্যান্য জিনিস। আমলের প্রসঙ্গে ইবন কাসীর একটি বাক্য আনেন, যা তাঁর ভাষায় সহীহতে এসেছে: রাতের আমল তাঁর কাছে তোলা হয় দিনের আগে, আর দিনের আমল রাতের আগে।"
          },
          {
            "en": "Side by side, the lists show how much the four verbs hold. Down into the soil go seed and rain; up out of it come crops, trees and animals; down from the sky come rain, snow, provision, decree and angels; up into it go angels, souls, prayers and deeds. Rain appears twice in their lists, entering the earth and descending from the sky, while deeds appear only in the last of the four movements, as what rises. The verse itself names none of these; the lists are the commentators'.",
            "bn": "তালিকাগুলো পাশাপাশি রাখলে বোঝা যায়, চারটি ক্রিয়া কত কিছু ধারণ করে। মাটির ভেতরে যায় বীজ ও বৃষ্টি। মাটি থেকে বের হয় শস্য, গাছ ও প্রাণী। আকাশ থেকে নামে বৃষ্টি, তুষার, রিযিক, তাকদীর ও ফেরেশতা। আকাশে ওঠে ফেরেশতা, রূহ, দোয়া ও আমল। তাঁদের তালিকায় বৃষ্টি আসে দুবার, একবার যমীনে প্রবেশকারী হিসেবে, একবার আকাশ থেকে অবতীর্ণ হিসেবে। আর আমল আসে কেবল শেষ গতিতে, যা ওপরে ওঠে। আয়াত নিজে এগুলোর কোনোটির নাম নেয় না, তালিকাগুলো তাফসীরকারদের।"
          }
        ]
      },
      {
        "h": {
          "en": "With You Wherever You Are",
          "bn": "তোমরা যেখানেই থাকো"
        },
        "p": [
          {
            "en": "Wa huwa ma'akum ayna ma kuntum: and He is with you wherever you are. This is the second clause about Allah's attributes, and again the commentators speak here, not the article. At-Tabari: He is a witness to you, O people, wherever you are, knowing you and your deeds, your moving about and your place of rest, while He is on His Throne above His seven heavens. The Muyassar: He is with you by His knowledge wherever you are. Al-Qurtubi: by His power, His authority and His knowledge.",
            "bn": "ওয়া হুয়া মাআকুম আইনা মা কুনতুম: তোমরা যেখানেই থাকো, তিনি তোমাদের সঙ্গে আছেন। সিফাত নিয়ে এটি আয়াতের দ্বিতীয় অংশ, তাই এখানেও কথা বলবেন তাফসীরকারেরা, প্রবন্ধ নয়। তাবারী: হে মানুষ, তোমরা যেখানেই থাকো, তিনি তোমাদের সাক্ষী। তিনি তোমাদের জানেন, তোমাদের আমল জানেন, তোমাদের চলাফেরা ও বিশ্রামের জায়গা জানেন, আর তিনি আছেন তাঁর সাতটি আসমানের ঊর্ধ্বে তাঁর আরশে। মুয়াসসার: তোমরা যেখানেই থাকো, তিনি তাঁর জ্ঞান দিয়ে তোমাদের সঙ্গে আছেন। কুরতুবী: তাঁর কুদরত, তাঁর কর্তৃত্ব ও তাঁর জ্ঞান দিয়ে।"
          },
          {
            "en": "Ibn Kathir: He is a watcher over you and a witness to your deeds wherever you are, on land or sea, by night or day, in houses or in open wastes. All of it is the same to His knowledge and under His sight and hearing, so He hears your speech, sees where you are, and knows your secrets and your private talk. He quotes 11:5, on those who fold up their breasts to hide from Him, and 13:10: the same to Him are whoever conceals speech and whoever declares it.",
            "bn": "ইবন কাসীর: তোমরা যেখানেই থাকো, তিনি তোমাদের উপর পাহারাদার, তোমাদের আমলের সাক্ষী। স্থলে বা সাগরে, রাতে বা দিনে, ঘরে বা খোলা প্রান্তরে, সবই তাঁর জ্ঞানের কাছে সমান, সবই তাঁর দেখা ও শোনার আওতায়। তাই তিনি তোমাদের কথা শোনেন, তোমাদের অবস্থান দেখেন, তোমাদের গোপন কথা ও কানাকানি জানেন। প্রমাণে তিনি উদ্ধৃত করেন ১১:৫, যেখানে কিছু লোক তাঁর কাছ থেকে লুকাতে বুক ভাঁজ করে। আর ১৩:১০: কেউ কথা গোপন করুক বা প্রকাশ্যে বলুক, তাঁর কাছে সমান।"
          },
          {
            "en": "As-Sa'di sets the clause beside 58:7: there is no private talk among three but He is their fourth, nor among five but He is their sixth, nor fewer nor more but He is with them wherever they are. This ma'iyya, he says, is ma'iyyat al-'ilm wal-ittila', a with-ness of knowledge and full awareness. Ma'arif al-Qur'an adds that no one can grasp the essential nature of Allah's being with us, though it is true, since no one can exist or act without it, and His will and power are needed for everything.",
            "bn": "সা'দী অংশটিকে রাখেন ৫৮:৭ আয়াতের পাশে: তিনজনের কোনো গোপন পরামর্শ হয় না যেখানে তিনি চতুর্থ নন, পাঁচজনের হয় না যেখানে তিনি ষষ্ঠ নন। এর কম হোক বা বেশি, তারা যেখানেই থাকুক, তিনি তাদের সঙ্গে আছেন। সা'দীর ভাষায় এই মাইয়্যা হলো মাইয়্যাতুল ইলমি ওয়াল ইত্তিলা, জ্ঞান ও পূর্ণ অবগতির সঙ্গ। মাআরিফুল কুরআন যোগ করে, আল্লাহর আমাদের সঙ্গে থাকার প্রকৃত রূপ কেউ বুঝতে পারে না, যদিও কথাটি সত্য। কারণ এ সঙ্গ ছাড়া কেউ টিকে থাকতে বা কোনো কাজ করতে পারে না, আর সবকিছুর জন্যই তাঁর ইচ্ছা ও কুদরত প্রয়োজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Clauses in One Sentence",
          "bn": "এক বাক্যে দুই অংশ"
        },
        "p": [
          {
            "en": "The verse places thumma istawa 'ala al-'arsh and wa huwa ma'akum in a single sentence, and the commentators handle the pairing differently. At-Tabari holds the two together inside his own gloss: a witness to you wherever you are, while He is on His Throne above His seven heavens. The Muyassar and as-Sa'di keep both as well, describing an istiwa' befitting His majesty above all creation for the first clause, and reading the second as with-ness by knowledge.",
            "bn": "সুম্মাসতাওয়া আলাল আরশ আর ওয়া হুয়া মাআকুম, দুটি অংশই আয়াত রেখেছে একটিমাত্র বাক্যে। এই জোড়াকে তাফসীরকারেরা ভিন্ন ভিন্নভাবে দেখেন। তাবারী নিজের ব্যাখ্যার ভেতরেই দুটিকে একসঙ্গে রাখেন: তোমরা যেখানেই থাকো তিনি তোমাদের সাক্ষী, আর তিনি আছেন তাঁর সাতটি আসমানের ঊর্ধ্বে তাঁর আরশে। মুয়াসসার ও সা'দীও দুটিকেই ধরে রাখেন। প্রথম অংশে তাঁরা বলেন সমস্ত সৃষ্টির ঊর্ধ্বে তাঁর মহিমার উপযোগী ইসতিওয়ার কথা, আর দ্বিতীয় অংশকে পড়েন জ্ঞানের সঙ্গ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi draws a different conclusion. The verse, he writes, joins istawa 'ala al-'arsh with wa huwa ma'akum; taking both in their outward sense is a contradiction, which shows that ta'wil, interpretation, cannot be avoided, and turning away from ta'wil is an admission of contradiction. He then cites the Imam Abu al-Ma'ali: Muhammad ﷺ, on the night of the Isra', was no nearer to Allah than Yunus ibn Matta (AS) in the belly of the fish. Both positions stand here as their authors state them, and the article does not choose between them.",
            "bn": "কুরতুবী ভিন্ন সিদ্ধান্তে পৌঁছান। তাঁর ভাষায়, আয়াতটি ইসতাওয়া আলাল আরশ আর ওয়া হুয়া মাআকুম একসঙ্গে এনেছে। দুটিকেই বাহ্যিক অর্থে নিলে পরস্পরবিরোধ দেখা দেয়। এ থেকে বোঝা যায় তা'বীল, অর্থাৎ ব্যাখ্যা করে অর্থ নির্ধারণ, ছাড়া উপায় নেই, আর তা'বীল এড়িয়ে যাওয়া মানে বিরোধ মেনে নেওয়া। এরপর তিনি ইমাম আবুল মাআলীর কথা আনেন: ইসরার রাতে মুহাম্মাদ ﷺ আল্লাহর ততটুকুই নিকটে ছিলেন, মাছের পেটে ইউনুস ইবন মাত্তা (আঃ) যতটুকু ছিলেন, তার বেশি নয়। দুটি মতই এখানে রইল তাঁদের প্রবক্তাদের ভাষায়। প্রবন্ধ এর কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Sight Joined to Repayment",
          "bn": "দেখা, সঙ্গে প্রতিদান"
        },
        "p": [
          {
            "en": "Wallahu bima ta'maluna basir: and Allah sees what you do. At-Tabari: Allah sees your deeds, good and bad, obedience and disobedience, and counts them, to repay the doer of good for his good and the wrongdoer for his wrong; he closes with words from 45:22, that every soul may be repaid for what it earned, and they will not be wronged. The Muyassar also ties the sight to recompense. As-Sa'di says He sees the deeds and what they spring from, righteousness or wickedness, and keeps them on record; hence, he says, the verse ends in warning and promise.",
            "bn": "ওয়াল্লাহু বিমা তা'মালূনা বাসীর: তোমরা যা করো, আল্লাহ তা দেখেন। তাবারী: তোমাদের ভালো-মন্দ, আনুগত্য ও নাফরমানি, সব আমলই আল্লাহ দেখেন এবং গুনে রাখেন, যাতে সৎকর্মশীলকে তার সৎকর্মের আর অন্যায়কারীকে তার অন্যায়ের প্রতিদান দেন। শেষে তিনি ৪৫:২২ আয়াতের কথা আনেন: প্রত্যেককে তার উপার্জনের প্রতিদান দেওয়া হবে, আর তাদের উপর জুলুম করা হবে না। মুয়াসসারও দেখাকে প্রতিদানের সঙ্গে জুড়ে দেয়। সা'দী বলেন, তিনি আমল দেখেন, আমল যেখান থেকে জন্মায় তাও দেখেন, নেকি হোক বা পাপাচার, আর সেগুলো সংরক্ষণ করে রাখেন। তাঁর মতে এ কারণেই আয়াতের শেষে আছে সতর্কবাণী ও প্রতিশ্রুতি।"
          },
          {
            "en": "Under wa huwa ma'akum Ibn Kathir cites the hadith of Jibril (AS), a general narration on ihsan, not a report about this verse. It is in Sahih al-Bukhari (50), from Abu Hurayra (ra), and its exchange on ihsan, in the Dar-us-Salam translation, reads: 'Then he further asked, What is Ihsan (perfection)? Allah's Messenger (ﷺ) replied, To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.'",
            "bn": "ওয়া হুয়া মাআকুম অংশের আলোচনায় ইবন কাসীর জিবরীল (আঃ)-এর হাদীসটি আনেন। এটি ইহসান নিয়ে সাধারণ বর্ণনা, এ আয়াত সম্পর্কে কোনো বর্ণনা নয়। হাদীসটি সহীহ বুখারীতে (৫০) আছে, আবু হুরায়রা (রাঃ) থেকে। ইহসান নিয়ে তার প্রশ্নোত্তর অংশটি এমন: তিনি আবার জিজ্ঞেস করলেন, ইহসান কী? আল্লাহর রসূল ﷺ বললেন: তুমি আল্লাহর ইবাদত করবে যেন তুমি তাঁকে দেখছ। আর যদি তুমি তাঁকে না দেখো, তবে তিনি তো তোমাকে দেখছেন।"
          },
          {
            "en": "Ibn Kathir also brings reports of weaker standing and marks them himself: a counsel to feel shy before Allah as before a righteous kinsman who never leaves you, and a saying that the best faith is to know Allah is with you wherever you are, each called gharib, strange. The article relies on neither. He ends with two lines Imam Ahmad used to recite: when you are alone some day, do not say I am alone, but say over me is a watcher; and do not think Allah heedless for an hour, nor that anything hidden is absent from Him.",
            "bn": "ইবন কাসীর আরও কিছু বর্ণনা আনেন যেগুলোর অবস্থান দুর্বল, আর তা তিনি নিজেই চিহ্নিত করেন। একটিতে উপদেশ আছে, আল্লাহকে এমন লজ্জা করো যেমন লজ্জা করো নিজের গোত্রের এমন নেককার লোককে, যে তোমাকে কখনো ছেড়ে যায় না। আরেকটিতে আছে, সর্বোত্তম ঈমান হলো জানা যে তুমি যেখানেই থাকো আল্লাহ তোমার সঙ্গে আছেন। দুটিকেই তিনি বলেন গরীব। প্রবন্ধ এর কোনোটির উপর নির্ভর করে না। শেষে তিনি আনেন দুই চরণ কবিতা, যা ইমাম আহমাদ আবৃত্তি করতেন: কোনোদিন একা হলে বোলো না আমি একা, বলো আমার উপর একজন পাহারাদার আছেন। আর ভেবো না আল্লাহ এক মুহূর্তও গাফেল, কিংবা গোপন কিছু তাঁর কাছ থেকে অনুপস্থিত।"
          }
        ]
      }
    ]
  },
  "57:7": {
    "sections": [
      {
        "h": {
          "en": "Commands That Follow Ownership",
          "bn": "মালিকানার পরে আদেশ"
        },
        "p": [
          {
            "en": "Aminu billahi wa rasulihi wa anfiqu mimma ja'alakum mustakhlafina fihi; fa-lladhina amanu minkum wa anfaqu lahum ajrun kabir. Believe in Allah and His Messenger, and spend out of that in which He has made you successors; those of you who believe and spend will have a great reward. Fifteen Arabic words carry two commands and a promise. The commands are plain imperatives, believe and spend. The promise then repeats both verbs in the past tense, describing people who have already done them.",
            "bn": "আমিনূ বিল্লাহি ওয়া রাসূলিহী ওয়া আনফিকূ মিম্মা জা'আলাকুম মুস্তাখলাফীনা ফীহি; ফাল্লাযীনা আমানূ মিনকুম ওয়া আনফাকূ লাহুম আজরুন কাবীর। আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান আনো, আর তিনি তোমাদের যাতে উত্তরসূরি বানিয়েছেন তা থেকে খরচ করো। তোমাদের মধ্যে যারা ঈমান আনে ও খরচ করে, তাদের জন্য আছে বিরাট প্রতিদান। আরবিতে মাত্র ১৫টি শব্দ, তাতে দুটি আদেশ আর একটি ওয়াদা। আদেশ দুটো সোজা: ঈমান আনো, খরচ করো। তারপর ওয়াদার অংশে একই দুই ক্রিয়া ফিরে আসে অতীতকালে, যেন কথা হচ্ছে এমন মানুষদের নিয়ে যারা কাজ দুটো করে ফেলেছে।"
          },
          {
            "en": "The verse arrives straight after six verses about whose world this is. Twice in that opening, at 57:2 and 57:5, the surah says His is the dominion of the heavens and the earth, and 57:4 says He is with you wherever you are and sees what you do. Only then does the first command come. Before a single coin is asked for, the listener has been told whose coins they are. None of the commentaries consulted for this verse gives an occasion of revelation for it.",
            "bn": "আয়াতটি আসে ঠিক সেই ছয়টি আয়াতের পরে, যেগুলো জানিয়ে দেয় এ জগৎ কার। শুরুর অংশে দুবার, ৫৭:২ ও ৫৭:৫ আয়াতে, সূরাটি বলে আসমান ও যমীনের রাজত্ব তাঁরই। ৫৭:৪ আয়াত বলে, তোমরা যেখানেই থাকো তিনি তোমাদের সঙ্গে আছেন, আর তোমাদের কাজ দেখেন। এসব বলার পরেই প্রথম আদেশটি আসে। একটা পয়সাও চাওয়ার আগে শ্রোতাকে জানিয়ে দেওয়া হয়েছে, পয়সাগুলো কার। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতেই এর শানে নুযূল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Hears the First Command",
          "bn": "প্রথম ডাক কার উদ্দেশে"
        },
        "p": [
          {
            "en": "Who is being told to believe? The commentaries answer differently, and the difference is worth keeping. Al-Baghawi says plainly that the verse addresses the disbelievers of Makkah. At-Tabari and the Muyassar both supply ayyuha n-nas, O people, which names no smaller group. At-Tabari glosses the command as affirming Allah's oneness and believing His Messenger Muhammad ﷺ in what he brought from Allah, and following him. Al-Qurtubi defines it in the same terms: affirm that Allah is without partner and that Muhammad is His Messenger.",
            "bn": "ঈমান আনতে বলা হচ্ছে কাকে? তাফসীরকারদের উত্তর এক রকম নয়, আর এই ভিন্নতাটুকু ধরে রাখা দরকার। বাগাভী সোজাসুজি বলেন, আয়াতটি মক্কার কাফেরদের সম্বোধন করছে। তাবারী ও মুয়াসসার দুজনেই এর সঙ্গে যোগ করেন আইয়ুহান নাস, হে মানুষ। এতে আলাদা কোনো ছোট দলের নাম নেই। তাবারীর ব্যাখ্যায় আদেশটির মানে আল্লাহর তাওহিদ স্বীকার করা, আর তাঁর রাসূল মুহাম্মাদ ﷺ আল্লাহর কাছ থেকে যা এনেছেন তাতে তাঁকে সত্য বলে মানা ও তাঁর অনুসরণ করা। কুরতুবীর সংজ্ঞাও প্রায় একই: মেনে নাও যে আল্লাহর কোনো শরিক নেই আর মুহাম্মাদ তাঁর রাসূল।"
          },
          {
            "en": "Ibn Kathir names no addressee and reads the command from another angle. For him the verse orders faith in Allah and His Messenger in its most complete form, together with constancy, firmness and persistence in it. His English abridgement fills in mankind as the ones spoken to throughout the passage. As-Sa'di says Allah commands His servants to believe in Him, in His Messenger and in what he brought. Ma'arif al-Qur'an's note on the verse does not take up the question. These readings stand side by side here, and none is chosen over the others.",
            "bn": "ইবন কাসীর কোনো সম্বোধিত দলের নাম নেন না। তিনি আদেশটিকে দেখেন অন্য দিক থেকে। তাঁর মতে আয়াতটি আল্লাহ ও তাঁর রাসূলের প্রতি পূর্ণাঙ্গ ঈমানের নির্দেশ দেয়, সঙ্গে তার উপর স্থায়ী থাকা, অটল থাকা ও লেগে থাকার নির্দেশও। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পুরো অংশ জুড়ে সম্বোধিতদের 'মানবজাতি' বলে ভরাট করে দেয়। সা'দী বলেন, আল্লাহ তাঁর বান্দাদের আদেশ দিচ্ছেন তাঁর প্রতি, তাঁর রাসূলের প্রতি আর রাসূল যা এনেছেন তার প্রতি ঈমান আনতে। মাআরিফুল কুরআনের টীকা এ প্রশ্নে যায়নি। এখানে মতগুলো পাশাপাশি রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Spend, but Spend on What",
          "bn": "খরচ, তবে কোন পথে"
        },
        "p": [
          {
            "en": "Anfiqu, spend, names its source, what He has placed in your hands, but not its destination, and al-Qurtubi records how widely the commentators read it. He first glosses it as tasaddaqu, give in charity. Then, each introduced with qila, it is said, come three further readings: spend in the way of Allah; the obligatory zakat is meant; other avenues of obedience and whatever brings a person near to Him are meant. He lists them without ranking them, and he does not settle the question for the reader.",
            "bn": "আনফিকূ, খরচ করো। কোথা থেকে খরচ, তা আয়াত বলে দেয়: তিনি যা তোমাদের হাতে দিয়েছেন। কোথায় খরচ, তা বলে না। কুরতুবী লিখে রাখেন তাফসীরকারেরা কথাটা কত দিকে পড়েছেন। প্রথমে তিনি অর্থ করেন তাসাদ্দাকূ, সদকা করো। তারপর কীলা, বলা হয়েছে, শব্দ দিয়ে আরও তিনটি মত আনেন। এক, আল্লাহর পথে খরচ করো। দুই, উদ্দেশ্য ফরজ যাকাত। তিন, উদ্দেশ্য যাকাতের বাইরে ইবাদতের অন্যান্য পথ আর যা কিছু মানুষকে তাঁর কাছাকাছি নেয়। মতগুলোর মধ্যে তিনি কোনো ক্রম বাঁধেন না, পাঠকের জন্য প্রশ্নটার মীমাংসাও করেন না।"
          },
          {
            "en": "The others each fix a direction. At-Tabari: spend in the way of Allah, fi sabili llah, from what He has bestowed on you. As-Sa'di: spending in His way. Ibn Kathir: use the wealth He has made them successors in for His obedience, and then he adds a warning that none of the others states. If they do it, well; if not, He will hold them to account for it and punish them for abandoning the obligations that lie in it. On his reading the duty sits inside the wealth itself.",
            "bn": "অন্যরা প্রত্যেকে একটা দিক ঠিক করে দেন। তাবারী: আল্লাহ তোমাদের যা দান করেছেন, তা থেকে আল্লাহর পথে, ফী সাবীলিল্লাহ, খরচ করো। সা'দী: তাঁর পথে ব্যয়। ইবন কাসীর: যে সম্পদে তিনি তাদের উত্তরসূরি বানিয়েছেন, তা তাঁর আনুগত্যে কাজে লাগাও। এরপর তিনি এমন এক সতর্কবাণী জুড়ে দেন, যা অন্য কেউ বলেননি। তারা যদি তা করে, ভালো। না করলে তিনি এর হিসাব নেবেন, আর এতে যে দায়িত্বগুলো ছিল তা ছেড়ে দেওয়ার জন্য শাস্তি দেবেন। তাঁর পাঠে দায়িত্বটা সম্পদের ভেতরেই বসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Deputies Over Another's Wealth",
          "bn": "অন্যের মালের প্রতিনিধি"
        },
        "p": [
          {
            "en": "Mustakhlafin is the verse's most worked word. Ma'arif al-Qur'an, in a note signed by Muhammad Taqi Usmani, says it has two meanings, deputies and successors, and sets them out side by side. On the first, the wealth people hold belongs originally to Allah, who has made them His deputies or representatives to use it according to His directions. They may use it for their own benefit, but always subject to the rules He has prescribed. The note calls this the interpretation of the majority of commentators.",
            "bn": "মুস্তাখলাফীন শব্দটিকে ঘিরেই এ আয়াতের সবচেয়ে বেশি আলোচনা। মাআরিফুল কুরআনে মুহাম্মাদ তাকী উসমানীর নামে দেওয়া টীকা বলে, শব্দটির দুটি অর্থ: প্রতিনিধি আর উত্তরসূরি। টীকাটি দুটোকে পাশাপাশি রাখে। প্রথম অর্থে, মানুষের হাতে যে সম্পদ, তার আসল মালিক আল্লাহ। তিনি মানুষকে নিজের প্রতিনিধি বানিয়েছেন, যাতে তাঁর নির্দেশমতো তা ব্যবহার করে। নিজের প্রয়োজনে ব্যবহারের অনুমতি আছে, তবে সবসময় তাঁর বেঁধে দেওয়া বিধানের ভেতরে। টীকাটির ভাষায়, অধিকাংশ তাফসীরকারের ব্যাখ্যা এটাই।"
          },
          {
            "en": "Al-Qurtubi gives the same picture in his own terms. The phrase, he says, is evidence that the root of ownership belongs to Allah, and that the servant has in it only such use as pleases Allah, for which He rewards him with Paradise. Then he offers an image. Whoever spends from it on Allah's rights and finds spending easy, as a man finds it easy to spend from another man's money once he has been given permission, has an abundant reward. The ease he describes depends on remembering whose money it is.",
            "bn": "কুরতুবী একই ছবি আঁকেন নিজের ভাষায়। তাঁর মতে কথাটি প্রমাণ করে যে মালিকানার মূল আল্লাহর। বান্দার হাতে আছে কেবল এমন ব্যবহার, যাতে আল্লাহ সন্তুষ্ট হন, আর এর বিনিময়ে তিনি তাকে জান্নাত দেন। তারপর তিনি একটা উপমা দেন। কেউ যখন অন্যের মাল থেকে খরচের অনুমতি পায়, তখন খরচ করতে তার গায়ে লাগে না। তেমনি যে আল্লাহর হকে এ সম্পদ থেকে খরচ করে আর খরচ তার কাছে সহজ লাগে, তার জন্য আছে বিপুল প্রতিদান। এই সহজ ভাবটা আসে মালটা কার, তা মনে রাখলে।"
          },
          {
            "en": "As-Sa'di speaks of wealth Allah placed in their hands and made them stewards over, istakhlafahum 'alayha, and gives a purpose: to see how they act. The Muyassar joins the two ideas in a single clause, what Allah provided you of wealth and made you successors in. Ibn Kathir's Arabic adds a third word for the same arrangement, 'ariya, a thing lent for use: what is with you is with you on loan. His English abridgement renders the verse's word as trustees, and speaks of wealth that He has lent you.",
            "bn": "সা'দী বলেন, আল্লাহ সম্পদ তাদের হাতে রেখেছেন এবং তাদের এর উপর জিম্মাদার করেছেন, ইস্তাখলাফাহুম 'আলাইহা। উদ্দেশ্যও তিনি বলে দেন: দেখা, তারা কেমন আমল করে। মুয়াসসার দুটি ধারণাকে এক বাক্যে জুড়ে দেয়: আল্লাহ তোমাদের যে সম্পদ রিযিক হিসেবে দিয়েছেন আর যাতে তোমাদের উত্তরসূরি বানিয়েছেন। ইবন কাসীরের আরবি পাঠ একই ব্যবস্থার জন্য তৃতীয় একটি শব্দ আনে, 'আরিয়া, অর্থাৎ ব্যবহারের জন্য ধার দেওয়া জিনিস। তোমার কাছে যা আছে, ধার হিসেবেই আছে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ শব্দটির অনুবাদ করে ট্রাস্টি, আর বলে এমন সম্পদের কথা যা তিনি তোমাদের ধার দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Inherited From Those Before",
          "bn": "পূর্বসূরিদের হাত থেকে পাওয়া"
        },
        "p": [
          {
            "en": "The second meaning looks backwards. At-Tabari glosses the phrase as wealth Allah made you inherit from those who came before you, so that He made you their successors, khulafa'ahum, in it. He adds that the people of interpretation said the same, and then quotes Mujahid with a different stress: al-mu'ammarina fihi bi-r-rizq, those granted a long stay in it through provision. Mujahid's gloss puts the weight on time. You are kept among these goods for a span, and the provision that keeps you there is given.",
            "bn": "দ্বিতীয় অর্থটি পেছনের দিকে তাকায়। তাবারীর ব্যাখ্যায়, এ সেই সম্পদ যা আল্লাহ তোমাদের আগের লোকদের কাছ থেকে তোমাদের উত্তরাধিকারে দিয়েছেন, আর তোমাদের তাদের খলিফা, খুলাফাআহুম, বানিয়েছেন। তিনি যোগ করেন, তাফসীরের আলেমরাও এ কথাই বলেছেন। এরপর মুজাহিদকে উদ্ধৃত করেন, যাঁর জোর অন্য জায়গায়: আল-মু'আম্মারীনা ফীহি বির-রিযক, রিযিকের মাধ্যমে যাদের এতে দীর্ঘ সময় থাকতে দেওয়া হয়েছে। মুজাহিদের ব্যাখ্যায় ভার পড়ে সময়ের উপর। এসব জিনিসের মাঝে আপনাকে কিছুকাল রাখা হয়েছে, আর যে রিযিক আপনাকে সেখানে টিকিয়ে রাখে, তা দেওয়া জিনিস।"
          },
          {
            "en": "Al-Qurtubi reports al-Hasan on the same line: made successors by your inheriting it from those before you. Al-Qurtubi then draws the conclusion himself. This shows the wealth is not truly yours, and you stand in it only as deputies and agents, nuwwab and wukala'. So seize the opportunity it gives by establishing what is right, before it is taken from you and passed to those after you. In his paragraph the deputy reading and the successor reading sit together without strain.",
            "bn": "কুরতুবী একই ধারায় হাসানের কথা আনেন: তোমাদের আগের লোকদের কাছ থেকে উত্তরাধিকার সূত্রে পাওয়ার মাধ্যমে উত্তরসূরি বানানো। তারপর কুরতুবী নিজেই সিদ্ধান্ত টানেন। এ থেকে বোঝা যায়, আসলে এগুলো তোমাদের সম্পদ নয়। এতে তোমাদের অবস্থান কেবল নায়েব আর উকিলের, নুওয়াব ও উকালা। তাই হক প্রতিষ্ঠা করে এর সুযোগটা কাজে লাগাও, তোমাদের কাছ থেকে সরে গিয়ে পরের লোকদের হাতে যাওয়ার আগেই। তাঁর এই অনুচ্ছেদে প্রতিনিধির পাঠ আর উত্তরসূরির পাঠ কোনো টানাপোড়েন ছাড়াই পাশাপাশি বসে আছে।"
          },
          {
            "en": "Al-Baghawi makes the backward look historical. Mustakhlafin, he says, means mumallakin, given ownership: the wealth was in the hands of others, Allah destroyed them and gave it to Quraysh, who became successors of those who had gone. Ma'arif al-Qur'an, presenting the successor reading as that of some other exegetes, widens it. All wealth is in transit, moving from one person to another by inheritance or any other transfer, so there is no reason to hesitate in spending it in Allah's way, since it must pass on in any case.",
            "bn": "বাগাভী পেছনের দিকে তাকানোটাকে ইতিহাসের সঙ্গে মেলান। তাঁর মতে মুস্তাখলাফীন মানে মুমাল্লাকীন, মালিক বানানো হয়েছে যাদের। সম্পদ ছিল অন্যদের হাতে, আল্লাহ তাদের ধ্বংস করে তা কুরাইশকে দিলেন, আর কুরাইশ হলো বিদায় নেওয়া লোকদের উত্তরসূরি। মাআরিফুল কুরআন উত্তরসূরির পাঠকে আরও কিছু তাফসীরকারের মত হিসেবে এনে তা আরও বড় পরিসরে নেয়। সব সম্পদই চলার পথে আছে, উত্তরাধিকার বা অন্য কোনো উপায়ে একজনের হাত থেকে আরেকজনের হাতে যাচ্ছে। তাই আল্লাহর পথে খরচ করতে দ্বিধার কিছু নেই, কারণ যেভাবেই হোক তা অন্যের কাছে চলে যাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heir Still to Come",
          "bn": "যে ওয়ারিস এখনো আসেনি"
        },
        "p": [
          {
            "en": "Ibn Kathir turns the same word towards the future. The phrase, he says, carries a hint that the wealth will be left behind you. Perhaps your heir will obey Allah with it, and so be happier with what Allah gave you than you were yourself. Or he will disobey Allah with it, and then you will have worked to help him in sin and transgression. The reader is asked to look past their own lifetime, and to ask what their money will do in the next pair of hands.",
            "bn": "ইবন কাসীর একই শব্দকে ভবিষ্যতের দিকে ঘুরিয়ে দেন। তিনি বলেন, কথাটিতে ইঙ্গিত আছে যে এ সম্পদ আপনার পেছনে রেখে যেতে হবে। হতে পারে আপনার ওয়ারিস তা দিয়ে আল্লাহর আনুগত্য করবে। তখন আল্লাহ আপনাকে যে নিয়ামত দিয়েছিলেন, তাতে সে আপনার চেয়েও বেশি সৌভাগ্যবান হবে। আবার হতে পারে সে তা দিয়ে আল্লাহর নাফরমানি করবে। তখন গুনাহ আর সীমালঙ্ঘনে তাকে সাহায্য করার পেছনে আপনার নিজের খাটুনিই কাজ করেছে। পাঠককে তাই নিজের জীবনের সীমা পেরিয়ে দেখতে বলা হচ্ছে: পরের হাতে গিয়ে আমার টাকা কী করবে?"
          },
          {
            "en": "Ibn Kathir then attaches a hadith, giving Imam Ahmad's chain and noting that Muslim recorded it. It is in Sahih Muslim (2958), from Mutarrif, from his father, who came to the Prophet ﷺ as he was reciting the opening of Surah at-Takathur (102:1). In gist, a person keeps calling his wealth his own, yet only three shares of it are really his: what he ate and used up, what he wore until it wore out, and what he gave in charity and so sent ahead. The reflection on 102:1-2 gives its wording.",
            "bn": "এরপর ইবন কাসীর একটি হাদিস জুড়ে দেন। ইমাম আহমাদের সনদ উল্লেখ করেন, আর জানান যে মুসলিমও এটি বর্ণনা করেছেন। হাদিসটি সহীহ মুসলিমে (২৯৫৮) আছে, মুতাররিফ তাঁর পিতা থেকে। তিনি যখন নবী ﷺ-এর কাছে আসেন, নবীজি তখন সূরা তাকাসুরের শুরুটা (১০২:১) পড়ছিলেন। সারকথা এই: মানুষ বারবার নিজের সম্পদকে নিজের বলে দাবি করে, অথচ তার আসল অংশ মাত্র তিনটি। যা সে খেয়ে শেষ করেছে, যা পরে পুরোনো করেছে, আর যা সদকা করে সামনে পাঠিয়ে দিয়েছে। হাদিসটির পুরো কথা আছে ১০২:১ ও ১০২:২ আয়াতের আলোচনায়।"
          },
          {
            "en": "Muslim placed it in his Sahih, and that inclusion is the collector's own grading. Ibn Kathir adds that Muslim's version carries a further line, on what is left to people. In Sahih Muslim as read here, that line stands in the next hadith, 2959, from Abu Hurayra (RA): \"and whatever is besides that, he is going, and leaving it to people\" (our translation). The reflection on 6:94 gives that hadith whole. Both reports point at the verse's word. What you do not send forward is only held until a successor arrives.",
            "bn": "মুসলিম হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন, আর সেখানে স্থান দেওয়াটাই সংকলকের নিজের মূল্যায়ন। ইবন কাসীর যোগ করেন, মুসলিমের বর্ণনায় আরও একটি বাক্য আছে, মানুষের জন্য যা থেকে যায় তা নিয়ে। এখানে পড়া সহীহ মুসলিমে বাক্যটি আছে পরের হাদিসে, ২৯৫৯ নম্বরে, আবু হুরায়রা (রাঃ)-এর বর্ণনায়: \"এর বাইরে যা কিছু, তা ছেড়ে সে চলে যাবে, আর মানুষের জন্য রেখে যাবে\" (আমাদের অনুবাদ)। সেই হাদিসটি পুরো আছে ৬:৯৪ আয়াতের আলোচনায়। দুটি বর্ণনাই আয়াতের এই শব্দটির দিকে ইঙ্গিত করে। যা সামনে পাঠাননি, তা কেবল উত্তরসূরি আসা পর্যন্ত আপনার কাছে জমা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reward Promised to Both",
          "bn": "দুটো মিলিয়ে যে প্রতিদান"
        },
        "p": [
          {
            "en": "The second half of the verse names its reward for those of you who believe and spend: fa-lladhina amanu minkum wa anfaqu lahum ajrun kabir. As-Sa'di reads the joining closely: they combined faith in Allah and His Messenger with spending in His way. The two commands of the first half return here as a pair, and the promise is made to the pair. At-Tabari and the Muyassar both render ajrun kabir as a great reward, thawabun 'azim, and Ibn Kathir calls the clause an encouragement towards faith and towards spending in obedience.",
            "bn": "আয়াতের দ্বিতীয় অংশ প্রতিদানের কথা বলে তোমাদের মধ্যে যারা ঈমান আনে আর খরচ করে, তাদের জন্য: ফাল্লাযীনা আমানূ মিনকুম ওয়া আনফাকূ লাহুম আজরুন কাবীর। সা'দী এই জুড়ে দেওয়াটা খেয়াল করে পড়েন: তারা আল্লাহ ও রাসূলের প্রতি ঈমান আর তাঁর পথে খরচ, দুটোকে একসঙ্গে ধরেছে। প্রথম অংশের দুটি আদেশ এখানে জোড়া হয়ে ফিরে আসে, আর ওয়াদাটাও করা হয় সেই জোড়ার জন্য। তাবারী ও মুয়াসসার দুজনেই আজরুন কাবীরের অর্থ করেন বিরাট সওয়াব, সাওয়াবুন 'আযীম। ইবন কাসীর বাক্যটিকে বলেন ঈমানের প্রতি আর আনুগত্যের পথে খরচের প্রতি উৎসাহ।"
          },
          {
            "en": "What is the great reward? Al-Qurtubi names it: it is Paradise, and in his paraphrase those promised are the ones who believed, did righteous deeds and spent in the way of Allah. As-Sa'di gives an order of worth inside the reward. Its greatest and most exalted part is their Lord's good pleasure, then winning the home of His honour, with the lasting bliss Allah has prepared for the believers and those who strive in His cause. He then turns to the reason that calls them to faith, which belongs to the next verse.",
            "bn": "বিরাট প্রতিদানটা কী? কুরতুবী নাম বলে দেন: জান্নাত। তাঁর ব্যাখ্যায় এ ওয়াদা তাদের জন্য, যারা ঈমান এনেছে, নেক আমল করেছে আর আল্লাহর পথে খরচ করেছে। সা'দী প্রতিদানের ভেতরে মর্যাদার একটা ক্রম দেখান। তার সবচেয়ে বড় ও মহান অংশ হলো রবের সন্তুষ্টি। তারপর তাঁর সম্মানের ঘরে পৌঁছানোর সাফল্য, যেখানে আছে চিরস্থায়ী নিয়ামত, যা আল্লাহ মু'মিন ও তাঁর পথে সংগ্রামকারীদের জন্য তৈরি করে রেখেছেন। এরপর তিনি সেই কারণের দিকে যান যা তাদের ঈমানের দিকে ডাকে। সে আলোচনা পরের আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Wealth With Open Hands",
          "bn": "খোলা হাতে সম্পদ ধরা"
        },
        "p": [
          {
            "en": "What does the verse ask of a reader today? Not contempt for wealth: none of the commentators consulted treats it as worthless. They treat it as held. On the deputy reading, the account in your name is Allah's, and you are permitted to use it within His limits. On the successor reading, it came from people now gone and will go to people who come after you. Both readings arrive at the question al-Qurtubi's image poses: will you spend from it with the ease of someone spending another's money by permission?",
            "bn": "আজকের পাঠকের কাছে আয়াতটি কী চায়? সম্পদকে তুচ্ছ ভাবতে বলে না। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই সম্পদকে মূল্যহীন বলে না। সবাই বলে, এটা হাতে রাখা জিনিস। প্রতিনিধির পাঠে, আপনার নামের অ্যাকাউন্টটা আসলে আল্লাহর, আর তাঁর সীমার ভেতরে তা ব্যবহারের অনুমতি আপনার আছে। উত্তরসূরির পাঠে, এটা এসেছে যারা চলে গেছে তাদের কাছ থেকে, আর যাবে আপনার পরে যারা আসবে তাদের কাছে। দুই পাঠই শেষে কুরতুবীর উপমার প্রশ্নে এসে দাঁড়ায়: অনুমতি পেয়ে অন্যের মাল থেকে খরচ করার মতো সহজ মনে কি আপনি খরচ করবেন?"
          },
          {
            "en": "Ibn Kathir's heir adds a second test: what will your wealth do after you? A will written with thought, a family taught to give, a charity begun while you can still watch it grow: these are ways of answering him. The hadith narrows everything to three things that are truly yours, what you ate, what you wore and what you gave. This verse asks for faith and spending together and promises its reward to the pair. Before the next decision about money, ask which of the three it will become.",
            "bn": "ইবন কাসীরের ওয়ারিসের কথা আরেকটা পরীক্ষা যোগ করে: আপনার পরে আপনার সম্পদ কী করবে? ভেবেচিন্তে লেখা অসিয়ত, দান করতে শেখানো পরিবার, বেঁচে থাকতেই শুরু করা কোনো সদকার কাজ, যার বেড়ে ওঠা নিজের চোখে দেখা যায়: এগুলো তাঁর প্রশ্নের জবাব দেওয়ার পথ। হাদিসটি সব কিছুকে নামিয়ে আনে তিনটি জিনিসে, যা সত্যিই আপনার: যা খেয়েছেন, যা পরেছেন আর যা দান করেছেন। এ আয়াত ঈমান আর খরচ দুটোকে একসঙ্গে চায়, আর প্রতিদানের ওয়াদা করে দুটোর জোড়ার জন্য। টাকা নিয়ে পরের সিদ্ধান্তের আগে জিজ্ঞেস করুন, এটা ওই তিনটির কোনটিতে পরিণত হবে?"
          }
        ]
      }
    ]
  },
  "57:8": {
    "sections": [
      {
        "h": {
          "en": "What Stands in the Way?",
          "bn": "পথে বাধাটা কোথায়?"
        },
        "p": [
          {
            "en": "Wa ma lakum la tu'minuna billahi wa r-rasulu yad'ukum li-tu'minu bi-rabbikum wa qad akhadha mithaqakum in kuntum mu'minin. What is the matter with you that you do not believe in Allah, when the Messenger is calling you to believe in your Lord and He has taken your covenant, if you are believers? 57:7 gave the command to believe. This verse asks what is in the way, and names two things on the other side: a call being heard now, and a covenant already taken. The verse describes those it first questioned. It licenses nothing against any living person or community, and lets nobody measure another's faith.",
            "bn": "ওয়া মা লাকুম লা তু'মিনূনা বিল্লাহি ওয়ার রাসূলু ইয়াদ'ঊকুম লিতু'মিনূ বিরাব্বিকুম ওয়া কাদ আখাযা মীসাকাকুম ইন কুনতুম মু'মিনীন। তোমাদের কী হলো যে তোমরা আল্লাহর উপর ঈমান আনছ না, অথচ রাসূল তোমাদের ডাকছেন তোমাদের রবের উপর ঈমান আনতে, আর তিনি তোমাদের অঙ্গীকারও নিয়েছেন, যদি তোমরা মুমিন হও? ঈমান আনার হুকুম এসেছিল ৫৭:৭ আয়াতে। এ আয়াত জানতে চায় বাধাটা কোথায়। আর উল্টো দিকে রাখে দুটি জিনিস: এখন কানে আসা এক ডাক, আর আগেই নেওয়া এক অঙ্গীকার। আয়াত প্রথমে যাদের প্রশ্ন করেছিল, তাদেরই কথা বলে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, অন্যের ঈমান মাপার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "Al-Qurtubi calls the question a rebuke and words it again: what excuse have you for not believing, when every obstacle has been removed? Ibn Kathir asks what thing prevents you. Ibn 'Ashur hears wonder in it beside the rebuke. Ibn al-Jawzi calls it a question of disapproval and takes it somewhere else: what reward will you have in the next life if you do not believe?",
            "bn": "কুরতুবী প্রশ্নটাকে বলেন তিরস্কার, আর নিজের ভাষায় আবার করেন: সব বাধা যখন সরিয়ে দেওয়া হয়েছে, তখন ঈমান না আনার কী অজুহাত তোমাদের আছে? ইবন কাসীর জিজ্ঞেস করেন, কোন জিনিস তোমাদের আটকাচ্ছে? ইবন আশূর তিরস্কারের পাশে বিস্ময়ও শোনেন। ইবনুল জাওযীও একে আপত্তির প্রশ্ন বলেন, তবে নিয়ে যান অন্য দিকে: আল্লাহর উপর ঈমান না আনলে আখিরাতে তোমাদের কী সওয়াব থাকবে?"
          },
          {
            "en": "Abu as-Su'ud looks at what such a question denies. Here, he says, the lack of faith is a fact, and what is denied is that it has any cause behind it. He contrasts 36:22, where a man says, why should I not worship Him who created me? There the not worshipping is only supposed, so the denial covers the act as well as its cause.",
            "bn": "এমন প্রশ্ন ঠিক কোন জিনিসটা অস্বীকার করে, আবুস সুঊদ তা খুঁটিয়ে দেখেন। তাঁর কথায়, এখানে ঈমান না আনাটা সত্যিই ঘটছে। অস্বীকার করা হচ্ছে যে এর পেছনে কোনো কারণ আছে। এর বিপরীতে তিনি রাখেন ৩৬:২২ আয়াত, যেখানে একজন মানুষ বলেন, যিনি আমাকে সৃষ্টি করেছেন আমি কেন তাঁর ইবাদত করব না? সেখানে ইবাদত না করাটা কেবল ধরে নেওয়া, তাই কারণের সঙ্গে কাজটাও অস্বীকার করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Unbelievers, or Those Who Believe?",
          "bn": "প্রশ্নটা অবিশ্বাসীদের, নাকি মুমিনদের?"
        },
        "p": [
          {
            "en": "Who is being asked? At-Tabari's paraphrase speaks to people who do not affirm Allah's oneness. Ibn 'Ashur takes the same side and gives his grounds: a rebuke suits those who have not yet believed, the command in 57:7 most plainly asks for faith to come into being, and he holds the verse to be Makkan. Ma'arif al-Qur'an also takes it as said to non-believers.",
            "bn": "প্রশ্নটা কাদের? তাবারীর ব্যাখ্যায় কথাটা সেই মানুষদের, যারা আল্লাহর একত্ব স্বীকার করে না। ইবন আশূরও এই দিকে, আর তিনি কারণগুলো বলেন। যারা এখনো ঈমান আনেনি, তিরস্কার তাদেরই মানায়। ৫৭:৭ আয়াতের হুকুমের সোজা অর্থ নতুন করে ঈমান আনা। আর আয়াতটিকে তিনি মাক্কী মনে করেন। মাআরিফুল কুরআনও একে অমুমিনদের প্রতি বলা কথা হিসেবে নেয়।"
          },
          {
            "en": "Others hear believers being addressed. Ibn 'Atiyya reads 57:7 as an order to believers to stay firm, and relays from ad-Dahhak that it came down at the expedition of Tabuk. Abu Hayyan paraphrases our verse: how can you not stay firm in faith, when everything that calls you to it is present? Tantawi reads it in the same way. Al-Qurtubi also lists, under it is said, people, unnamed, who had believed and pledged and then turned back.",
            "bn": "অন্যরা শোনেন, কথাটা মুমিনদের উদ্দেশে। ইবন আতিয়্যার কাছে ৫৭:৭ হলো মুমিনদের অটল থাকার হুকুম। দাহহাক থেকে তিনি এ কথাও আনেন যে আয়াতটি তাবুক অভিযানের সময় নাযিল হয়েছে। আমাদের আয়াতকে আবু হাইয়ান বলেন এভাবে: ঈমানের দিকে ডাকে এমন সবকিছু হাজির থাকতে তোমরা তাতে অটল থাকছ না কীভাবে? তানতাবীও একইভাবে পড়েন। 'বলা হয়েছে' বলে কুরতুবী আরেকটি মতও রাখেন: এরা সেই মানুষ, নাম বলা হয়নি, যারা ঈমান এনে অঙ্গীকার করার পর ফিরে গিয়েছিল।"
          },
          {
            "en": "Al-Alusi quotes the author of al-Kashf for a wider view: the address is general, and rebukes whoever had not believed for that, and whoever had believed for not spending. Al-Alusi pictures a governor telling his town to call the adhan, teach, give to the poor and measure fairly, where each order goes to the one it fits. We leave the question open, and no commentary read here names any Companion as lacking faith.",
            "bn": "আলূসী আল-কাশফের লেখকের একটা প্রশস্ত মত উদ্ধৃত করেন: কথাটা সবার জন্য। যে ঈমান আনেনি তার তিরস্কার সে কারণে, আর যে এনেছে তার তিরস্কার খরচ না করার কারণে। আলূসী ছবি আঁকেন এক শাসকের। তিনি শহরবাসীকে বলেন আযান দাও, পড়াও, গরিবকে দাও, মাপে ঠিক থাকো, আর প্রতিটি হুকুম যায় যার জন্য তা মানায় তার কাছে। প্রশ্নটা আমরা খোলাই রাখছি। এখানে পড়া কোনো তাফসীর কোনো সাহাবীর নাম করে বলেনি যে তাঁর ঈমান ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Generous People",
          "bn": "দানশীল ঘরের মানুষ বলে ডাকা"
        },
        "p": [
          {
            "en": "Ibn 'Atiyya hears honour inside the question. It prepares people for the call, he says, because they belong to these high ranks. When you want to move a man to give, you tell him: you come from generous people, so you ought to be generous. First you credit him with the character of those who do the deed, and then you ask him for it. Here the listeners have the Messenger of Allah ﷺ calling them, and Allah has taken their covenant. How, then, could they hold back from faith?",
            "bn": "ইবন আতিয়্যা প্রশ্নটার ভেতরে সম্মানও শোনেন। তাঁর কথায়, এটি মানুষকে ডাকের জন্য তৈরি করে, কারণ তারা এই উঁচু মর্যাদারই লোক। কাউকে দানে উৎসাহ দিতে চাইলে আপনি বলেন: তুমি তো দানশীল ঘরের মানুষ, তোমার দান করাই মানায়। আগে তাকে ওই কাজের মানুষদের গুণে সাজান, তারপর কাজটা চান। এখানেও শ্রোতাদের ডাকছেন স্বয়ং আল্লাহর রাসূল ﷺ, আর তাদের অঙ্গীকার নিয়েছেন আল্লাহ। তাহলে ঈমান থেকে তারা হাত গুটিয়ে রাখে কীভাবে?"
          },
          {
            "en": "Al-Biqa'i finds relief in the verb. La tu'minuna looks to the future, he says, so beside its warning it carries good news of pardon for what is past; he hears a question about renewing faith continually. In his summing up, the covenant of faith had been broken, yet Allah did not take people to task until He sent the messengers. Al-Qurtubi draws a related point from the words the Messenger is calling you: no ruling binds before the revealed law arrives.",
            "bn": "বিকাঈ স্বস্তি খুঁজে পান ক্রিয়াটিতে। তাঁর মতে 'লা তু'মিনূনা' তাকিয়ে আছে সামনের দিকে। তাই সতর্কবাণীর পাশে এতে অতীত মাফ হওয়ার সুসংবাদও আছে। তিনি এখানে শোনেন বারবার ঈমান নতুন করার প্রশ্ন। তাঁর সারকথা: ঈমানের অঙ্গীকার মানুষ ভেঙেছিল, তবু রাসূলদের না পাঠানো পর্যন্ত আল্লাহ তাদের ধরেননি। 'রাসূল তোমাদের ডাকছেন' কথাটি থেকে কুরতুবীও কাছাকাছি একটা কথা বের করেন: শরীয়ত আসার আগে কোনো বিধান বর্তায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Calls Morning and Evening",
          "bn": "সকাল-সন্ধ্যা যাঁর ডাক"
        },
        "p": [
          {
            "en": "Wa r-rasulu yad'ukum: while the Messenger is calling you. Ibn Kathir paraphrases: he is in your midst, calling you to this and making clear the proofs that what he brought is true. Ar-Razi explains the call as his reciting to them the Qur'an, full of plain evidence. Tantawi and al-Biqa'i both add the hours, morning and evening. As-Sa'di calls him the best of the messengers and the noblest of all who ever called to Allah, which is a reason to hurry to answer.",
            "bn": "ওয়ার রাসূলু ইয়াদ'ঊকুম: অথচ রাসূল তোমাদের ডাকছেন। ইবন কাসীর বুঝিয়ে বলেন, তিনি তোমাদের মাঝেই আছেন, এর দিকে ডাকছেন, আর যা এনেছেন তা যে সত্য, তার প্রমাণ খুলে দিচ্ছেন। রাযীর ব্যাখ্যায় ডাকা মানে তাদের সামনে কুরআন তিলাওয়াত করা, যার ভেতরেই আছে পরিষ্কার দলিল। তানতাবী ও বিকাঈ দুজনেই সময়টা যোগ করেন: সকাল-সন্ধ্যা। সা'দী বলেন, তিনি রাসূলদের মধ্যে সেরা, আল্লাহর দিকে যত মানুষ ডেকেছেন তাঁদের মধ্যে সবচেয়ে সম্মানিত। তাই তাঁর ডাকে সাড়া দিতে তাড়াতাড়ি করা চাই।"
          },
          {
            "en": "The question says billahi, in Allah; the call says bi-rabbikum, in your Lord. Al-Biqa'i stops at the second name: your Lord, who raised you well by placing you in the community of this noble Prophet ﷺ and honouring you through him. As-Sa'di finds a similar gentleness. Out of His kindness Allah did not stop at the call alone. He supported the Messenger with miracles, and pointed you to his truthfulness by clear signs. The next verse, 57:9, speaks of signs sent down.",
            "bn": "প্রশ্নে আছে বিল্লাহি, আল্লাহর উপর। ডাকে আছে বিরাব্বিকুম, তোমাদের রবের উপর। বিকাঈ থামেন দ্বিতীয় নামটির কাছে: যিনি তোমাদের সুন্দরভাবে প্রতিপালন করেছেন, এই সম্মানিত নবী ﷺ-এর উম্মতে রেখে আর তাঁর মাধ্যমে মর্যাদা দিয়ে। সা'দীও এমন কোমলতা দেখেন। আল্লাহ দয়া করে শুধু ডাকেই থামেননি। রাসূলকে মুজিযা দিয়ে শক্তি জুগিয়েছেন, আর স্পষ্ট নিদর্শন দিয়ে তাঁর সত্যতা চিনিয়ে দিয়েছেন। নাযিল হওয়া নিদর্শনের কথা বলে পরের আয়াত, ৫৭:৯।"
          },
          {
            "en": "Ibn Kathir brings a report under this verse, a talk between the Prophet ﷺ and his Companions about whose faith is the most wondrous, and Tantawi repeats it. Ibn Kathir says he related it by several routes in explaining al-Bukhari's Book of Faith; he does not say al-Bukhari recorded it, and gives no grading here. So nothing here rests on it. None of the commentaries read here ties a hadith it calls sound to this verse, or gives an occasion on which this verse came down.",
            "bn": "ইবন কাসীর আয়াতটির নিচে একটি বর্ণনা আনেন: কার ঈমান সবচেয়ে বিস্ময়কর, তা নিয়ে নবী ﷺ ও সাহাবীদের কথাবার্তা। তানতাবী তাঁর কাছ থেকেই তা নেন। ইবন কাসীর জানান, বুখারীর কিতাবুল ঈমানের ব্যাখ্যায় তিনি এটি কয়েকটি সূত্রে এনেছেন। বুখারী নিজে এটি সংকলন করেছেন, এমন কথা তিনি বলেন না, এখানে কোনো মানও জানান না। তাই এ লেখায় এর উপর কিছু দাঁড় করানো হয়নি। এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে সহীহ বলে কোনো হাদীস জুড়ে দেয়নি, এ আয়াত নাযিলের কোনো উপলক্ষও জানায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken on a Forgotten Day?",
          "bn": "ভুলে যাওয়া এক দিনের অঙ্গীকার?"
        },
        "p": [
          {
            "en": "Wa qad akhadha mithaqakum: and He has taken your covenant. Which covenant? Mujahid answers: when they were in the back of Adam (AS). At-Tabari relays this by his chain and names no other view. Al-Qurtubi and al-Baghawi give its content: that Allah is your Lord, and you have no god but Him. Ar-Razi lists 'Ata' and others with Mujahid, and Ibn 'Atiyya and Ibn al-Jawzi explain the verse this way themselves.",
            "bn": "ওয়া কাদ আখাযা মীসাকাকুম: আর তিনি তোমাদের অঙ্গীকার নিয়েছেন। কোন অঙ্গীকার? মুজাহিদের জবাব: যখন তারা ছিল আদম (আঃ)-এর পিঠে। তাবারী নিজের সনদে এটি আনেন, অন্য কোনো মতের নাম নেন না। কুরতুবী ও বাগাভী জানান অঙ্গীকারে কী ছিল: আল্লাহই তোমাদের রব, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। রাযী মুজাহিদের সঙ্গে আতা ও আরও কয়েকজনের নাম লেখেন। ইবন আতিয়্যা ও ইবনুল জাওযী নিজেরাও আয়াতটি এভাবেই ব্যাখ্যা করেন।"
          },
          {
            "en": "Ar-Razi finds this weak here. The covenant is mentioned so that no excuse remains, yet people know of that day only through the Messenger's word, so it cannot be their reason for first accepting him. Ibn al-Munayyir, whom al-Alusi quotes, defends it in reply to az-Zamakhshari: take it literally, as the covenant of that day, since what reason allows and revelation reports must be believed. The reflection on 7:172 tells of that day, and has al-Baghawi's answer on our not remembering it.",
            "bn": "রাযীর কাছে এখানে এ মত দুর্বল। অঙ্গীকারের কথা তোলা হয়েছে যাতে কোনো অজুহাত না থাকে। অথচ সেই দিনের খবর মানুষ জানে কেবল রাসূলের কথা থেকে। তাহলে তাঁকে প্রথম মেনে নেওয়ার কারণ এটি হয় কীভাবে? আলূসীর উদ্ধৃতিতে ইবনুল মুনায়্যির যামাখশারীর জবাবে মতটির পক্ষে দাঁড়ান: অঙ্গীকার বলতে আক্ষরিক অর্থে সেই দিনেরটাই ধরুন। বিবেক যা সম্ভব বলে আর ওহী যার খবর দেয়, তা মানতেই হয়। সেই দিনের কথা আছে ৭:১৭২ আয়াতের আলোচনায়। আমাদের যে তা মনে নেই, সে প্রশ্নে বাগাভীর জবাবও সেখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Written in Reason, or Spoken Aloud",
          "bn": "বিবেকে লেখা, নাকি মুখে বলা"
        },
        "p": [
          {
            "en": "A second reading places the covenant inside us: Allah gave you minds and set up proofs that call you to follow the Messenger. Al-Qurtubi records it under it is said, as does al-Baghawi, who names only the proofs; az-Zamakhshari, al-Baydawi and Abu as-Su'ud adopt it. Such proofs bind more firmly than an oath, ar-Razi explains, hence the name. For him the verse joins what is heard, the Messenger's call, to what reason can see.",
            "bn": "আরেকটি মত অঙ্গীকারটিকে রাখে আমাদের ভেতরে: আল্লাহ তোমাদের বিবেক দিয়েছেন, আর এমন দলিল দাঁড় করিয়েছেন যা রাসূলের অনুসরণে ডাকে। কুরতুবী একে আনেন 'বলা হয়েছে' বলে। বাগাভীও তা-ই করেন, তবে তিনি শুধু দলিলের কথা বলেন। যামাখশারী, বায়যাবী ও আবুস সুঊদ এটিই গ্রহণ করেন। রাযী বুঝিয়ে বলেন, এমন দলিল কসমের চেয়েও শক্ত করে বাঁধে, তাই এর নাম অঙ্গীকার। তাঁর মতে আয়াত দুটিকে মেলায়: কানে শোনা রাসূলের ডাক, আর বিবেক নিজেই যা দেখতে পায়।"
          },
          {
            "en": "Ibn Kathir reads a promise made aloud. He cites 5:7, when you said, we hear and we obey, and explains it as the pledge given to the Messenger ﷺ. He then mentions at-Tabari's view and ends, Allah knows best. The reflection on 5:7 stays with that pledge, and 64:16's shows the limit of ability the Prophet ﷺ added to it. Ma'arif al-Qur'an allows either 7:172 or 3:81, the pledge of earlier prophets and their followers to believe in Muhammad ﷺ and support him.",
            "bn": "ইবন কাসীর পড়েন মুখে দেওয়া কথা হিসেবে। তিনি আনেন ৫:৭ আয়াত, যখন তোমরা বলেছিলে শুনলাম ও মানলাম, আর এর অর্থ করেন রাসূল ﷺ-এর হাতে বাইআত। এরপর তাবারীর মত উল্লেখ করে শেষ করেন: আল্লাহই ভালো জানেন। ৫:৭ আয়াতের আলোচনা সেই বাইআত নিয়েই। আর নবী ﷺ তাতে সামর্থ্যের যে সীমা যোগ করতেন, তা আছে ৬৪:১৬ আয়াতের আলোচনায়। মাআরিফুল কুরআন দুটো সম্ভাবনা রাখে: ৭:১৭২, অথবা ৩:৮১, যেখানে আগের নবীগণ ও তাঁদের অনুসারীদের কাছ থেকে মুহাম্মাদ ﷺ-এর উপর ঈমান আনা ও তাঁকে সাহায্য করার অঙ্গীকার নেওয়া হয়েছে।"
          },
          {
            "en": "Some join what others separate. Ibn 'Ashur speaks of faith placed in human nature, as if a covenant had been taken from each person, and says the verse points to 7:172. Al-Biqa'i counts reason and proofs together with the day of Adam's (AS) offspring. This reflection decides nothing between them. Al-Alusi notes that the call is in the present tense and the taking in the past. So on any of these readings, as we see it, the caller reminds people of something already theirs.",
            "bn": "অন্যরা যা আলাদা করেন, কেউ কেউ তা মিলিয়ে দেন। ইবন আশূর বলেন মানুষের স্বভাবে রাখা ঈমানের কথা, যেন প্রত্যেকের কাছ থেকেই অঙ্গীকার নেওয়া হয়েছে। তাঁর মতে আয়াতটি ৭:১৭২-এর দিকে ইশারা করে। বিকাঈ বিবেক ও দলিলের সঙ্গে আদম (আঃ)-এর বংশধরদের সেই দিনটিকেও গোনেন। এ লেখা কোনোটিকে বেছে নিচ্ছে না। আলূসী লক্ষ করেন, ডাকার ক্রিয়া বর্তমান কালে, নেওয়ার ক্রিয়া অতীতে। আমাদের চোখে তাই যে মতই ধরা হোক, যিনি ডাকছেন তিনি মানুষকে এমন কিছুই মনে করিয়ে দিচ্ছেন যা আগে থেকেই তাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "He Took, or It Was Taken",
          "bn": "তিনি নিয়েছেন, নাকি নেওয়া হয়েছে"
        },
        "p": [
          {
            "en": "Abu 'Amr read wa qad ukhidha mithaqukum, your covenant has been taken, naming no one. The other readers have wa qad akhadha mithaqakum, He has taken your covenant. At-Tabari holds the two close in meaning and whoever recites either to be right, though he prefers the second because more recite it. In both, Ibn 'Atiyya says, the One who takes is Allah; but he finds the unnamed form sterner, as do as you were told is stronger than do as I told you.",
            "bn": "আবু আমর পড়েছেন 'ওয়া কাদ উখিযা মীসাকুকুম', তোমাদের অঙ্গীকার নেওয়া হয়েছে। কে নিয়েছেন, তা বলা নেই। অন্য কারীরা পড়েন 'ওয়া কাদ আখাযা মীসাকাকুম', তিনি তোমাদের অঙ্গীকার নিয়েছেন। তাবারীর মতে দুটির অর্থ কাছাকাছি, যে যেটিই পড়ুক সে সঠিক। তবে তাঁর বেশি পছন্দ দ্বিতীয়টি, কারণ বেশি মানুষ তা পড়েন। ইবন আতিয়্যা বলেন, দুই কিরাআতেই অঙ্গীকার নিয়েছেন একমাত্র আল্লাহ। তবে নাম না নেওয়া রূপটি তাঁর কানে বেশি কড়া, যেমন 'আমি যা বলেছি করো'-র চেয়ে 'তোমাকে যা বলা হয়েছে করো' বেশি জোরালো।"
          },
          {
            "en": "Al-Biqa'i hears something else in the unnamed form. It turns the listener towards the covenant itself, whoever took it, because noble people count any breach of trust as grave. How much more, he adds, when the One who took it is the greatest King; and that is what the other reading says openly. As we hear them, the first form weighs the promise itself, and the second weighs the One it was made to.",
            "bn": "নাম না নেওয়া রূপটিতে বিকাঈ শোনেন অন্য কিছু। যে-ই নিয়ে থাকুন, শ্রোতার চোখ যায় খোদ অঙ্গীকারের দিকে, কারণ সম্মানিত মানুষের কাছে যেকোনো বিশ্বাসভঙ্গই গুরুতর। তাহলে নিয়েছেন যখন একমাত্র সেই সবচেয়ে মহান বাদশাহ, তখন ব্যাপারটা কত বড়? অন্য কিরাআতে ঠিক এ কথাই খোলাখুলি আছে। আমাদের কানে প্রথম রূপটি কথা দেওয়ার ওজন বোঝায়, আর দ্বিতীয়টি বোঝায় যাঁকে কথা দেওয়া হয়েছে তাঁর মহিমা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hangs on the If?",
          "bn": "'যদি' কথাটা কিসের শর্ত?"
        },
        "p": [
          {
            "en": "In kuntum mu'minin: if you are believers. Why say this to people just asked why they do not believe? At-Tabari hears timing: if you mean to believe in Allah some day, then now is the fittest of times, with proofs coming in succession. Al-Baghawi says nearly the same. Ibn 'Atiyya, who reports it a little differently, objects that the wording does not say this. His own reading: you hold noble ranks, if you keep on with what you began.",
            "bn": "ইন কুনতুম মু'মিনীন: যদি তোমরা মুমিন হও। যাদের এইমাত্র জিজ্ঞেস করা হলো কেন ঈমান আনছ না, তাদের এ কথা বলা কেন? তাবারী শোনেন সময়ের কথা: কোনো দিন যদি আল্লাহর উপর ঈমান আনতেই চাও, তবে এখনই সবচেয়ে উপযুক্ত সময়, কারণ একের পর এক প্রমাণ আসছে। বাগাভীও প্রায় তা-ই বলেন। ইবন আতিয়্যা কথাটা একটু অন্যভাবে এনে আপত্তি করেন, আয়াতের শব্দে এমন কিছু নেই। তাঁর নিজের ব্যাখ্যা: যা শুরু করেছ তাতে টিকে থাকলে তোমরা সম্মানিত মর্যাদায় আছ।"
          },
          {
            "en": "Ma'arif al-Qur'an answers from what the listeners claimed. They said they believed in God, and in 39:3 explained their idols as a way nearer to Him; so if that claim is true, let them believe rightly, and in His Messenger ﷺ too. Az-Zamakhshari: if anything could bring you to believe, nothing goes beyond this. Al-Qurtubi lists several senses, among them since you are believers.",
            "bn": "মাআরিফুল কুরআন জবাব দেয় শ্রোতাদের দাবি থেকেই। তারা বলত, আল্লাহকে মানি। ৩৯:৩ আয়াতে মূর্তির ব্যাখ্যাও দিত তাঁর কাছে যাওয়ার উপায় বলে। দাবিটা সত্যি হলে তারা ঠিকভাবে ঈমান আনুক, তাঁর রাসূল ﷺ-এর উপরও। যামাখশারী বলেন, কোনো কিছু যদি তোমাদের ঈমানের দিকে আনতে পারে, তবে এর চেয়ে বড় কারণ আর নেই। কুরতুবী কয়েকটি অর্থ রাখেন, তার মধ্যে আছে 'যেহেতু তোমরা মুমিন'।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question Said Back",
          "bn": "প্রশ্নটাই যখন জবাব হয়ে যায়"
        },
        "p": [
          {
            "en": "The Qur'an lets us hear answers too; the pairing is ours. In 5:84 listeners whose eyes had filled with tears say, wa ma lana la nu'minu billah, why should we not believe in Allah and in the truth that has come to us? It is almost our verse, with you turned into we. By Abu as-Su'ud's distinction, we would say, their not believing is only supposed, and the question has become a yes. In 3:193, whose reflection asks who the caller is, others say: we heard a caller calling to faith, believe in your Lord, so we believed.",
            "bn": "কুরআন মানুষের জবাবও শোনায়। আয়াতগুলো পাশাপাশি রাখাটা এ লেখার নিজের। ৫:৮৪ আয়াতে চোখ ভিজে যাওয়া শ্রোতারা বলেন, ওয়া মা লানা লা নু'মিনু বিল্লাহ, আমাদের কী হলো যে আমরা আল্লাহর উপর আর আমাদের কাছে আসা সত্যের উপর ঈমান আনব না? এ যেন আমাদের আয়াতটিই, শুধু 'তোমাদের' হয়ে গেছে 'আমাদের'। আবুস সুঊদের পার্থক্যটা ধরে আমরা বলব, তাঁদের ঈমান না আনাটা কেবল ধরে নেওয়া, প্রশ্নটাই হয়ে গেছে হ্যাঁ। ৩:১৯৩ আয়াতে অন্যরা বলেন: আমরা একজন আহ্বানকারীকে ঈমানের দিকে ডাকতে শুনেছি, তোমাদের রবের উপর ঈমান আনো, তাই আমরা ঈমান এনেছি। সেই আহ্বানকারী কে, তা আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "Someone may read this verse with a doubt they did not choose, and may say so without shame. Several commentators rest its question on proofs made clear; to us, that leaves room to ask for them. Put the doubt in one plain sentence, take it to someone kind who knows, and keep reading and praying meanwhile. If it is only a passing thought, too grave to say aloud, the reflection on 7:200 tells how Companions troubled by such thoughts were reassured. Whoever believes can ask it too: what stands in my way today, a habit, a fear, other people's opinion? Al-Biqa'i heard here a faith renewed again and again.",
            "bn": "কেউ হয়তো এ আয়াত পড়ছেন এমন এক সংশয় নিয়ে, যা তিনি নিজে বেছে নেননি। সে কথা বলতে লজ্জার কিছু নেই। কয়েকজন তাফসীরকার প্রশ্নটিকে দাঁড় করান স্পষ্ট করে দেওয়া প্রমাণের উপর। আমাদের কাছে তার মানে, প্রমাণ জানতে চাওয়ার জায়গা আছে। সংশয়টা একটা সোজা বাক্যে লিখুন, জানেন এমন কোনো দরদি মানুষের কাছে নিয়ে যান, আর ততদিন পড়া ও নামায চালিয়ে যান। আর যদি তা কেবল মনে ভেসে আসা এমন এক ভাবনা হয়, যা মুখে আনাও ভারী লাগে, তবে ৭:২০০ আয়াতের আলোচনা দেখুন। এমন ভাবনায় অস্থির সাহাবীরা কীভাবে আশ্বাস পেয়েছিলেন, তা সেখানে আছে। যিনি মুমিন, তিনিও নিজেকে জিজ্ঞেস করতে পারেন: আজ আমার পথে কী দাঁড়িয়ে আছে, কোনো অভ্যাস, কোনো ভয়, নাকি মানুষের কথা? বিকাঈ এখানে শুনেছিলেন বারবার নতুন করা ঈমানের কথা।"
          }
        ]
      }
    ]
  },
  "57:9": {
    "sections": [
      {
        "h": {
          "en": "Answer to a Hard Question",
          "bn": "কঠিন প্রশ্নের জবাব"
        },
        "p": [
          {
            "en": "Surah al-Hadid turns from praise to command at 57:7: believe in Allah and His Messenger, and spend from what He has made you successors in. 57:8 then presses the first half of that command with a question. What is the matter with you that you do not believe in Allah, when the Messenger is calling you to believe in your Lord and He has taken your covenant? Our verse answers without repeating the question. It opens with huwa alladhi, It is He who, and describes what Allah is doing for the very people being questioned.",
            "bn": "সূরা হাদীদ প্রশংসা থেকে আদেশে আসে ৫৭:৭ আয়াতে: আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনো, আর তিনি তোমাদের যাতে স্থলাভিষিক্ত করেছেন তা থেকে খরচ করো। ৫৭:৮ সেই আদেশের প্রথম অংশটা চেপে ধরে একটা প্রশ্ন দিয়ে। তোমাদের কী হলো যে আল্লাহর উপর ঈমান আনছ না? অথচ রাসূল তোমাদের রবের উপর ঈমান আনতে ডাকছেন, আর তিনি তোমাদের কাছ থেকে অঙ্গীকারও নিয়েছেন। আমাদের আয়াত প্রশ্নটা আর দোহরায় না, সরাসরি জবাবে যায়। শুরু হয় হুওয়াল্লাযী দিয়ে, তিনিই সেই সত্তা যিনি। তারপর বলে, যাদের প্রশ্ন করা হচ্ছে, ঠিক তাদের জন্যই আল্লাহ কী করে চলেছেন।"
          },
          {
            "en": "Ibn Kathir reads the passage as a sequence, and his Arabic sets it out in one sentence. Allah first commanded them to believe and to spend; then He urged them on to faith and made clear that He had removed what stood in its way; then He urged them on to spending as well, which is 57:10. On this reading 57:9 is the removal of obstacles. The verse that asked why they did not believe is followed by a verse listing what has been put in their hands so that they can.",
            "bn": "ইবন কাসীর পুরো অংশটাকে একটা ধারাবাহিকতা হিসেবে পড়েন, আর তাঁর আরবি এক বাক্যেই সেটা গুছিয়ে দেয়। আল্লাহ প্রথমে ঈমান আনতে ও খরচ করতে আদেশ দিলেন। তারপর ঈমানের দিকে উৎসাহ দিলেন এবং জানিয়ে দিলেন, এর পথে যা বাধা ছিল তা তিনি সরিয়ে দিয়েছেন। এরপর আবার খরচের দিকে উৎসাহ দিলেন, সেটাই ৫৭:১০। এ পাঠে ৫৭:৯ হলো বাধা সরিয়ে দেওয়ার আয়াত। যে আয়াত জিজ্ঞেস করল তারা কেন ঈমান আনছে না, তার পরের আয়াতই গুনে দেখায়, ঈমান আনার জন্য কী কী তাদের হাতে তুলে দেওয়া হয়েছে।"
          },
          {
            "en": "Who exactly was being reproached in 57:8 is a question for that verse; Ma'arif al-Qur'an, under it, reads the addressees as people who did not deny a Creator and claimed to believe in God. Whatever the answer, the reproach describes what the text describes, an audience at the time of revelation, and it licenses nothing against any living person or community. Our verse is addressed in the second person as well, and that 'you' is exactly who is being brought out into the light.",
            "bn": "৫৭:৮ আয়াতে ঠিক কাদের তিরস্কার করা হয়েছে, সে প্রশ্ন ওই আয়াতের আলোচনার বিষয়। মাআরিফুল কুরআন সেখানে বলে, সম্বোধিত লোকেরা স্রষ্টাকে অস্বীকার করত না, বরং আল্লাহর উপর বিশ্বাসের দাবিই করত। উত্তর যা-ই হোক, তিরস্কারটি কেবল সেটুকুই বর্ণনা করে যা আয়াতে আছে, অর্থাৎ নাজিলের সময়ের শ্রোতাদের কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আমাদের আয়াতও সম্বোধন করে 'তোমরা' বলে, আর সেই 'তোমরা'ই তারা, যাদের আলোর দিকে বের করে আনা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Servant Who Receives",
          "bn": "যে বান্দার উপর নাজিল হয়"
        },
        "p": [
          {
            "en": "Yunazzilu 'ala 'abdihi: He sends down upon His servant. At-Tabari, the Muyassar and al-Baghawi all name the servant as Muhammad ﷺ. The verse does not call him messenger or prophet here, although 57:8 has just called him al-rasul, the Messenger who calls. Within two verses the same man is named first by his task, as the one who invites people to their Lord, and then by his relation to Allah, as the servant upon whom the verses are sent down.",
            "bn": "ইউনায্যিলু আলা আবদিহী: তিনি তাঁর বান্দার উপর নাজিল করেন। তাবারী, মুয়াসসার ও বাগাভী তিনজনই বলেন, এই বান্দা মুহাম্মাদ ﷺ। এখানে আয়াত তাঁকে রাসূল বা নবী বলে ডাকেনি, যদিও ঠিক আগের আয়াত ৫৭:৮ তাঁকে বলেছে আর-রাসূল, যিনি ডাকছেন। দুই আয়াতের ব্যবধানে একই মানুষের দুটি পরিচয় আসে। প্রথমে তাঁর দায়িত্ব দিয়ে: তিনি মানুষকে তাদের রবের দিকে ডাকেন। তারপর আল্লাহর সঙ্গে তাঁর সম্পর্ক দিয়ে: তিনি সেই বান্দা, যাঁর উপর আয়াত নাজিল হয়।"
          },
          {
            "en": "The verb is in the present tense, yunazzilu, and at-Tabari keeps it so in his paraphrase: Allah, who sends down upon His servant Muhammad clear verses. The tense fits the setting, since the people questioned in 57:8 were being questioned while revelation was still coming down. The Muyassar adds where the verses come from: min al-Qur'an, from the Qur'an. For those first addressed, then, the verses meant to bring them out were not a record from the past.",
            "bn": "ক্রিয়াটি বর্তমান কালের, ইউনায্যিলু। তাবারীও তাঁর ব্যাখ্যায় কালটা বদলাননি: আল্লাহ, যিনি তাঁর বান্দা মুহাম্মাদের উপর সুস্পষ্ট আয়াত নাজিল করেন। কালটা পরিস্থিতির সঙ্গে মেলে। ৫৭:৮ আয়াতে যাদের প্রশ্ন করা হচ্ছিল, তখনো ওহি নাজিল হয়ে চলেছে। মুয়াসসার আয়াতগুলোর উৎসও বলে দেয়: মিনাল কুরআন, কুরআন থেকে। তাহলে প্রথম শ্রোতাদের কাছে যে আয়াত তাদের বের করে আনার জন্য, তা অতীতের কোনো দলিল ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear Verses or Clear Proofs",
          "bn": "স্পষ্ট আয়াত, নাকি স্পষ্ট প্রমাণ"
        },
        "p": [
          {
            "en": "What are the ayat bayyinat, the clear verses? Al-Qurtubi's first answer is short: he means the Qur'an. Al-Baghawi points the same way, since he goes on to say that Allah brings them out by the Qur'an. At-Tabari explains bayyinat with a single word, mufassalat, set out in detail. The Muyassar joins the glosses: verses set out in detail and clear, from the Qur'an. On this line the clear verses are the revealed text itself, recited to the people who are being called to faith.",
            "bn": "আয়াতিন বাইয়্যিনাত, সুস্পষ্ট আয়াত বলতে কী বোঝানো হয়েছে? কুরতুবীর প্রথম উত্তর ছোট: এর মানে কুরআন। বাগাভীও একই দিকে যান, কারণ পরে তিনি বলেন, আল্লাহ তাদের বের করে আনেন কুরআন দিয়ে। তাবারী বাইয়্যিনাত শব্দের ব্যাখ্যা দেন এক শব্দে: মুফাস্সালাত, বিস্তারিত করে খুলে বলা। মুয়াসসার দুটোকে মেলায়: বিস্তারিত ও স্পষ্ট আয়াত, কুরআন থেকে। এ ধারায় সুস্পষ্ট আয়াত মানে নাজিল হওয়া বাণী নিজেই, যা ঈমানের দিকে ডাকা মানুষগুলোর সামনে তিলাওয়াত করা হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi then records a second view under qila, it has been said: the ayat are the miracles. On that reading the sentence carries an argument. You are bound to believe in Muhammad ﷺ because of the miracles that are with him, and the Qur'an is the greatest and mightiest of them. In his presentation the two views stand close together, since the Qur'an is at the centre of both. They remain two views, however, and he gives the first without the qila.",
            "bn": "এরপর কুরতুবী 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে দ্বিতীয় একটি মত আনেন: আয়াত মানে মুজিযা। এ পাঠে বাক্যটির ভেতরে একটা যুক্তি আছে। মুহাম্মাদ ﷺ-এর সঙ্গে যে মুজিযাগুলো আছে, সেগুলোর কারণে তাঁর উপর ঈমান আনা তোমাদের জন্য জরুরি হয়ে গেছে। আর কুরআন সেগুলোর মধ্যে সবচেয়ে বড়, সবচেয়ে মহান। তাঁর উপস্থাপনায় দুই মত কাছাকাছি দাঁড়ায়, কারণ দুটোরই কেন্দ্রে কুরআন। তবু মত দুটোই, এক নয়। আর প্রথমটি তিনি দেন 'কীলা' ছাড়া।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di gloss bayyinat by what the verses do rather than by what they are. Ibn Kathir stacks three phrases: clear proofs, dazzling evidences and decisive demonstrations. As-Sa'di calls them manifest, verses that show people of understanding the truthfulness of everything the Messenger brought, and that it is certain truth. Their emphasis falls on the verses as argument. That suits a passage which has just asked its listeners why they do not believe.",
            "bn": "ইবন কাসীর ও সা'দী বাইয়্যিনাতের ব্যাখ্যা দেন আয়াতগুলো কী, তা দিয়ে নয়, আয়াতগুলো কী করে, তা দিয়ে। ইবন কাসীর পরপর তিনটি কথা সাজান: স্পষ্ট দলিল, চোখ ধাঁধানো প্রমাণ, আর অকাট্য যুক্তি। সা'দী বলেন, এগুলো প্রকাশ্য আয়াত, যা বুদ্ধিমানদের দেখিয়ে দেয় রাসূল যা কিছু এনেছেন তার সবই সত্য, আর তা নিশ্চিত সত্য। দুজনেরই জোর আয়াতের প্রমাণ-শক্তির উপর। এটা মানিয়ে যায়, কারণ এ অংশ শ্রোতাদের এইমাত্র জিজ্ঞেস করেছে তারা কেন ঈমান আনছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Out by What Means",
          "bn": "কীসের মাধ্যমে বের করে আনা"
        },
        "p": [
          {
            "en": "Li-yukhrijakum: so that He may bring you out. Who does the bringing, and by what? Al-Baghawi reads it with Allah as the subject who brings them out and the Qur'an as His means. Then, under qila, he records a second reading in which the subject is the Messenger, who brings people out by his call. His two readings take the subject of the verb from the two figures the verse has just named, Allah and His servant, and he sets them down in sequence.",
            "bn": "লিইউখরিজাকুম: যাতে তিনি তোমাদের বের করে আনেন। বের করে আনেন কে, আর কীসের মাধ্যমে? বাগাভীর প্রথম পাঠে বের করে আনেন আল্লাহ, আর মাধ্যম কুরআন। তারপর 'কীলা' দিয়ে তিনি আরেকটি পাঠ লেখেন, যেখানে কর্তা রাসূল, আর তিনি মানুষকে বের করে আনেন তাঁর দাওয়াত দিয়ে। আয়াত এইমাত্র দুজনের নাম নিয়েছে, আল্লাহ ও তাঁর বান্দা। বাগাভীর দুই পাঠ ক্রিয়ার কর্তা নেয় এই দুজন থেকেই, আর তিনি পাঠ দুটো পাশাপাশি রেখে দেন।"
          },
          {
            "en": "Al-Qurtubi frames the difference as a question of means. His first gloss is that it is by the Qur'an. Then, under qila, it is by the Messenger; and under a further qila, by the call. As-Sa'di, without listing views, joins the elements together: Allah brings you out by sending the Messenger to you, and by what He sent down at the Messenger's hands of the Book and the Wisdom. Between them the commentators name the Qur'an, the Messenger, his call, and the Book together with the Wisdom.",
            "bn": "কুরতুবী ভিন্নতাটাকে দেখেন মাধ্যমের প্রশ্ন হিসেবে। তাঁর প্রথম ব্যাখ্যা: কুরআন দিয়ে। তারপর 'কীলা' দিয়ে: রাসূলের মাধ্যমে। আরেকটি 'কীলা' দিয়ে: দাওয়াতের মাধ্যমে। সা'দী আলাদা আলাদা মত না গুনে সবগুলো এক জায়গায় জুড়ে দেন। আল্লাহ তোমাদের বের করে আনেন তোমাদের কাছে রাসূল পাঠিয়ে, আর রাসূলের হাতে কিতাব ও হিকমাহর যা কিছু নাজিল করেছেন তা দিয়ে। সব মিলিয়ে তাফসীরকারেরা যে মাধ্যমগুলোর নাম নেন: কুরআন, রাসূল, তাঁর দাওয়াত, আর কিতাবের সঙ্গে হিকমাহ।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi both put the Qur'an first and the alternatives under qila, and neither argues against them; this article leaves the readings side by side. For the listener they point the same way. Whatever means is named, it reaches a person as something to hear and answer: a recited verse, a messenger speaking, a call. 57:8 has already said the Messenger is calling. 57:9 places that call inside a larger act, Allah's sending down, and gives it a destination.",
            "bn": "বাগাভী ও কুরতুবী দুজনেই কুরআনকে প্রথমে রাখেন আর বাকিগুলো আনেন 'কীলা' দিয়ে। কেউই বিকল্পগুলোর বিরুদ্ধে যুক্তি দেননি, তাই এ লেখাও পাঠগুলো পাশাপাশিই রাখছে। শ্রোতার কাছে সবগুলোর দিক একটাই। যে মাধ্যমের নামই নেওয়া হোক, মানুষের কাছে তা পৌঁছায় শোনার আর সাড়া দেওয়ার জিনিস হয়ে: তিলাওয়াত করা আয়াত, কথা বলা রাসূল, কিংবা একটা ডাক। ৫৭:৮ আগেই বলেছে, রাসূল ডাকছেন। ৫৭:৯ সেই ডাককে বসায় আরও বড় এক কাজের ভেতর, আল্লাহর নাজিল করার ভেতর, আর ডাকটার গন্তব্যও জানিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Darknesses Given Their Names",
          "bn": "অন্ধকারগুলোর নাম-পরিচয়"
        },
        "p": [
          {
            "en": "Mina z-zulumati ila n-nur: from the darknesses into the light. The commentators agree on the direction and differ in how they name the darkness. At-Tabari gives a double gloss: from the darkness of disbelief to the light of faith, and from misguidance to guidance. He then cites Mujahid, by his chain, for the second half: from misguidance to guidance. The Muyassar keeps to the first half, from the darkness of disbelief to the light of faith, which is where at-Tabari began.",
            "bn": "মিনায যুলুমাতি ইলান নূর: অন্ধকারগুলো থেকে আলোর দিকে। কোন দিক থেকে কোন দিকে, তাতে তাফসীরকারেরা একমত। মতভেদ অন্ধকারের নাম দেওয়ায়। তাবারীর ব্যাখ্যা দুই ভাগে: কুফরের অন্ধকার থেকে ঈমানের আলোতে, আর গোমরাহি থেকে হিদায়াতে। দ্বিতীয় ভাগের পক্ষে তিনি সনদসহ মুজাহিদের কথা আনেন: গোমরাহি থেকে হিদায়াতে। মুয়াসসার প্রথম ভাগটাই রাখে, কুফরের অন্ধকার থেকে ঈমানের আলোতে, তাবারী যেখান থেকে শুরু করেছিলেন।"
          },
          {
            "en": "Al-Qurtubi defines the darknesses as shirk and kufr, associating partners with Allah and disbelief, and the light as faith. Al-Baghawi names the darknesses of shirk and the light of faith. Ibn Kathir widens the list: from the darknesses of ignorance, disbelief and conflicting opinions to the light of guidance, certainty and faith. As-Sa'di, more briefly, has the darknesses of ignorance and disbelief giving way to the light of knowledge and faith.",
            "bn": "কুরতুবীর সংজ্ঞায় অন্ধকারগুলো হলো শিরক ও কুফর, অর্থাৎ আল্লাহর সঙ্গে শরিক করা আর অবিশ্বাস। আলো হলো ঈমান। বাগাভী বলেন শিরকের অন্ধকারগুলো আর ঈমানের আলোর কথা। ইবন কাসীর তালিকাটা বড় করেন: অজ্ঞতা, কুফর আর পরস্পরবিরোধী মতের অন্ধকার থেকে হিদায়াত, ইয়াকীন আর ঈমানের আলোতে। সা'দী আরও সংক্ষেপে বলেন: অজ্ঞতা ও কুফরের অন্ধকার থেকে ইলম ও ঈমানের আলোতে।"
          },
          {
            "en": "The verse uses a plural for the darknesses, zulumat, and a singular for the light, nur. None of the commentaries fetched for this verse comments on that contrast, so this article offers no explanation of it and can only report what they write. At-Tabari and the Muyassar paraphrase with the singular, the darkness of disbelief. Al-Qurtubi names two darknesses and one light. Ibn Kathir names three on each side. The listener is left to recognise which of the named darknesses are his own.",
            "bn": "আয়াতে অন্ধকার এসেছে বহুবচনে, যুলুমাত, আর আলো একবচনে, নূর। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই পার্থক্য নিয়ে কিছু বলেনি। তাই এ লেখা এর কোনো ব্যাখ্যা দিচ্ছে না, শুধু তাঁরা কী লিখেছেন তা জানাচ্ছে। তাবারী ও মুয়াসসার ব্যাখ্যায় একবচন ব্যবহার করেন: কুফরের অন্ধকার। কুরতুবী নাম নেন দুটি অন্ধকার আর একটি আলোর। ইবন কাসীর দুই দিকেই তিনটি করে নাম দেন। নামগুলোর কোনটা নিজের অন্ধকার, তা চিনে নেওয়ার ভার শ্রোতার।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness Inside the Sending",
          "bn": "নাজিল করাতেই স্নেহ"
        },
        "p": [
          {
            "en": "Wa inna llaha bikum la-ra'ufun rahim: and Allah is, toward you, Kind and Merciful. At-Tabari reads these closing words as the reason for everything before them. By sending down upon His servant the clear verses for your guidance, and to make you see the right course, Allah is possessed of kindness and mercy toward you; it is out of His kindness and mercy toward you that He did this. On his reading the revelation is not merely followed by mercy. It is itself an instance of it.",
            "bn": "ওয়া ইন্নাল্লাহা বিকুম লারাঊফুর রাহীম: আর আল্লাহ তোমাদের প্রতি বড়ই স্নেহশীল, পরম দয়ালু। তাবারী এই শেষ কথাগুলোকে পড়েন আগের সবকিছুর কারণ হিসেবে। তোমাদের হিদায়াতের জন্য, তোমাদের সঠিক পথ দেখানোর জন্য আল্লাহ তাঁর বান্দার উপর সুস্পষ্ট আয়াত নাজিল করেছেন। এতেই প্রমাণ, তিনি তোমাদের প্রতি স্নেহ ও রহমতের অধিকারী। তোমাদের প্রতি তাঁর স্নেহ আর রহমত থেকেই তিনি এ কাজ করেছেন। তাবারীর পাঠে রহমত ওহির পরে আসা আলাদা কিছু নয়। ওহি নিজেই সেই রহমতের একটি রূপ।"
          },
          {
            "en": "Ibn Kathir locates the kindness in the same place, more broadly: in His sending down of the books and sending of the messengers to guide people, in removing their excuses and clearing away doubts. The phrase about excuses returns to his reading of the passage, since people asked why they do not believe now have the clear verses, the Messenger and his call in front of them. The Muyassar looks forward instead: Allah will show you wide mercy, now and in the life to come, and reward you with the best reward.",
            "bn": "ইবন কাসীরও স্নেহটা খোঁজেন একই জায়গায়, তবে আরও বড় পরিসরে। মানুষকে পথ দেখাতে তিনি কিতাব নাজিল করেছেন, রাসূল পাঠিয়েছেন, তাদের অজুহাতগুলো সরিয়ে দিয়েছেন, সন্দেহগুলো দূর করেছেন। অজুহাতের কথাটা তাঁর পুরো অংশের পাঠের দিকেই ফিরে যায়। যাদের জিজ্ঞেস করা হলো কেন ঈমান আনছ না, তাদের সামনে এখন সুস্পষ্ট আয়াত আছে, রাসূল আছেন, তাঁর দাওয়াত আছে। মুয়াসসার তাকায় সামনের দিকে: আল্লাহ তোমাদের প্রতি প্রশস্ত রহমত করবেন, দুনিয়াতেও, আখিরাতেও, আর তোমাদের দেবেন সবচেয়ে উত্তম প্রতিদান।"
          },
          {
            "en": "As-Sa'di places the kindness in the bringing out itself: this is from His mercy and kindness toward you, in that He is more merciful to His servants than a mother is to her child. He gives the comparison in his own words and cites no report for it here, so it stands as his. Al-Qurtubi quotes the closing words and adds nothing to them. The sentence itself is emphatic, with inna at its start and the la- prefixed to ra'uf, so the assurance is stated firmly.",
            "bn": "সা'দী স্নেহটা দেখেন বের করে আনার কাজের ভেতরেই। এটা তোমাদের প্রতি তাঁর রহমত ও স্নেহ থেকে, কারণ মা তার সন্তানের প্রতি যতটা দয়ালু, তিনি তাঁর বান্দাদের প্রতি তার চেয়েও বেশি দয়ালু। তুলনাটা সা'দীর নিজের ভাষায়। এখানে তিনি এর পক্ষে কোনো বর্ণনা উল্লেখ করেননি, তাই কথাটা তাঁরই বলে ধরা হচ্ছে। কুরতুবী শেষ কথাগুলো উদ্ধৃত করেন, কিছু যোগ করেন না। বাক্যটি নিজেও জোরালো। শুরুতে আছে ইন্না, আর রাঊফ শব্দের আগে লা যুক্ত হয়েছে। আশ্বাসটা তাই দৃঢ়ভাবে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verse Without a Report",
          "bn": "এ আয়াতে সংযুক্ত বর্ণনা নেই"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, and none gives an occasion of revelation for it. That is a finding in its own right, and nothing has been brought in to fill the space. Under 57:8, the abridged English Ibn Kathir relays a report on the question of whose faith is most to be wondered at. It appears there with no collection number and no grading, it belongs to the previous verse, and it is not attached to this one, so this article does not quote it.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। এটাও একটা ফলাফল, আর ফাঁকা জায়গা ভরাতে বাইরে থেকে কিছু আনা হয়নি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ৫৭:৮ আয়াতের নিচে একটি বর্ণনা আছে, কার ঈমান সবচেয়ে বিস্ময়কর, সেই প্রশ্ন নিয়ে। সেখানে এর কোনো সংকলন-নম্বর বা মান উল্লেখ নেই। বর্ণনাটি আগের আয়াতের, এ আয়াতের সঙ্গে যুক্ত নয়। তাই এ লেখা তা উদ্ধৃত করছে না।"
          },
          {
            "en": "The neighbouring verses are close but separate. The covenant mentioned in 57:8 has its own readings: Ma'arif al-Qur'an gives two, the covenant of 7:172 and the pledge of 3:81, and Ibn Kathir compares it with 5:7. Those belong to that verse. Likewise 57:10 turns to spending and to those who spent before the conquest, and 57:11 to the goodly loan. On Ibn Kathir's reading, 57:9 sits between them, removing what stood in the way of faith before spending is urged again.",
            "bn": "পাশের আয়াতগুলো কাছের, তবু আলাদা। ৫৭:৮ আয়াতে যে অঙ্গীকারের কথা, তার নিজস্ব ব্যাখ্যা আছে। মাআরিফুল কুরআন দুটি সম্ভাবনা দেয়: ৭:১৭২ আয়াতের অঙ্গীকার আর ৩:৮১ আয়াতের প্রতিশ্রুতি। ইবন কাসীর একে তুলনা করেন ৫:৭ আয়াতের সঙ্গে। এগুলো ওই আয়াতের আলোচনা। তেমনি ৫৭:১০ চলে যায় খরচের প্রসঙ্গে, বিজয়ের আগে যারা খরচ করেছে তাদের কথায়। আর ৫৭:১১ উত্তম ঋণের কথায়। ইবন কাসীরের পাঠে ৫৭:৯ এদের মাঝখানে দাঁড়িয়ে ঈমানের পথের বাধা সরায়, তারপর আবার খরচের ডাক আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Light Spoken of Before the Day",
          "bn": "সেই দিনের আগেই আলোর কথা"
        },
        "p": [
          {
            "en": "The word nur returns a little later in the surah. 57:12 describes the believing men and women on the Day with their light running before them and on their right, and 57:13 has the hypocrites asking to take some of it. Whether the commentators connect the two lights is not in the texts fetched here, so no link is claimed. It is enough to notice the order: the surah speaks of this light first, given in this world through clear verses sent down.",
            "bn": "নূর শব্দটি সূরায় একটু পরেই আবার আসে। ৫৭:১২ বর্ণনা করে সেই দিনের মুমিন নারী-পুরুষদের, যাদের আলো ছুটে চলে তাদের সামনে ও ডান পাশে। ৫৭:১৩ আয়াতে মুনাফিকরা সে আলো থেকে কিছু নিতে চায়। তাফসীরকারেরা দুই আলোকে এক সূত্রে বেঁধেছেন কি না, এখানে দেখা লেখাগুলোতে তা নেই। তাই কোনো যোগসূত্র দাবি করা হচ্ছে না। শুধু ক্রমটা লক্ষ করার মতো: সূরা আগে এই আলোর কথা বলে, যা দুনিয়াতেই দেওয়া হয় নাজিল হওয়া সুস্পষ্ট আয়াতের মাধ্যমে।"
          },
          {
            "en": "For the reader, the verse works as a reply to a question about oneself. The question of 57:8, what is the matter with you, can be asked of anyone who has heard the clear verses and not moved. 57:9 does not answer it by adding pressure. It lists what has already been given: verses sent down, a purpose stated, a kindness named. Taking those seriously is the response the passage asks for, before the next verse turns to what lies in people's hands.",
            "bn": "পাঠকের কাছে আয়াতটি নিজের সম্পর্কে করা এক প্রশ্নের জবাব। ৫৭:৮ আয়াতের প্রশ্ন, তোমাদের কী হলো, তা যে কাউকে করা যায়, যে সুস্পষ্ট আয়াত শুনেছে অথচ নড়েনি। ৫৭:৯ চাপ বাড়িয়ে এর জবাব দেয় না। যা আগেই দেওয়া হয়েছে, তার হিসাব সামনে রাখে: নাজিল হওয়া আয়াত, ঘোষিত উদ্দেশ্য, আর নাম ধরে বলা স্নেহ। এগুলোকে গুরুত্ব দিয়ে নেওয়াই এ অংশের চাওয়া সাড়া। তারপরই পরের আয়াত চলে যায় মানুষের হাতে যা আছে, সেই প্রসঙ্গে।"
          }
        ]
      }
    ]
  },
  "57:10": {
    "sections": [
      {
        "h": {
          "en": "Asked Again, Now About Wealth",
          "bn": "আবার প্রশ্ন, এবার সম্পদ নিয়ে"
        },
        "p": [
          {
            "en": "Wa ma lakum alla tunfiqu fi sabili llah: and what is the matter with you that you do not spend in the way of Allah? 57:8 asked the same question about faith, wa ma lakum la tu'minuna billah, and 57:9 answered it with the clear verses sent down to bring people into the light. Now the question moves from belief to wealth. 57:7 had already given both commands, believe and spend. This verse presses the second, as a question rather than an order.",
            "bn": "ওয়া মা লাকুম আল্লা তুনফিকূ ফী সাবীলিল্লাহ: তোমাদের কী হলো যে তোমরা আল্লাহর পথে খরচ করো না? ৫৭:৮ ঠিক এই প্রশ্নই করেছিল ঈমান নিয়ে, ওয়া মা লাকুম লা তু'মিনূনা বিল্লাহ। ৫৭:৯ তার জবাব দিয়েছিল সেই সুস্পষ্ট আয়াতগুলোর কথা বলে, যা মানুষকে আলোর দিকে বের করে আনতে নাযিল হয়। এবার প্রশ্ন ঈমান থেকে সরে এল সম্পদে। ঈমান আনো আর খরচ করো, এই দুই হুকুম ৫৭:৭ আগেই দিয়েছিল। এ আয়াত দ্বিতীয় হুকুমটার উপর জোর দেয়, তবে আদেশের সুরে নয়, প্রশ্নের সুরে।"
          },
          {
            "en": "Al-Qurtubi reads the question as a rebuke, tawbikh, for not spending. What holds you back, he paraphrases, from spending in Allah's way and in what brings you near your Lord, when you will die and leave your wealth behind, and it will pass to Allah? Al-Baghawi says nearly the same. As-Sa'di widens the way of Allah to every path of good, and gives the question a second half: and what obliges you to be miserly?",
            "bn": "কুরতুবীর মতে প্রশ্নটা আসলে তিরস্কার, তাওবীখ, খরচ না করার জন্য। তাঁর ব্যাখ্যায় কথাটা দাঁড়ায় এমন: আল্লাহর পথে আর রবের নৈকট্য এনে দেয় এমন কাজে খরচ করতে কী তোমাদের আটকায়? তোমরা তো মারা যাবে, সম্পদ পেছনে রেখে যাবে, আর তা চলে যাবে আল্লাহর কাছে। বাগাভীর কথাও প্রায় একই। সা'দী আল্লাহর পথকে ছড়িয়ে দেন কল্যাণের সব পথে। প্রশ্নের সঙ্গে তিনি আরেকটা অংশও জুড়ে দেন: কৃপণ হতে কী তোমাদের বাধ্য করছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth Bound for One Heir",
          "bn": "এক ওয়ারিসের দিকে সম্পদ"
        },
        "p": [
          {
            "en": "Wa lillahi mirathu s-samawati wa l-ard: and to Allah belongs the inheritance of the heavens and the earth. Al-Qurtubi explains the image: the heavens and the earth return to Him as those in them pass away, as an inheritance returns to its rightful heir. The Muyassar says it in a line: He inherits everything in them, and no one is left owning anything in them. That is why the question has no good answer.",
            "bn": "ওয়া লিল্লাহি মীরাসুস সামাওয়াতি ওয়াল আরদ: আসমান ও যমীনের উত্তরাধিকার আল্লাহরই। কুরতুবী ছবিটা খুলে বলেন। আসমান ও যমীনে যারা আছে তারা একে একে বিদায় নেয়, আর দুটোই ফিরে যায় তাঁর কাছে, যেমন মীরাস ফিরে যায় তার হকদারের কাছে। মুয়াসসার এক বাক্যে বলে: এ দুয়ের ভেতরের সবকিছুর ওয়ারিস তিনিই, সেখানে কোনো কিছুর মালিক হয়ে কেউ টিকে থাকবে না। প্রশ্নটার যে ভালো জবাব নেই, তার কারণ এটাই।"
          },
          {
            "en": "At-Tabari turns the image into a warning about time. Your wealth is going to Allah, he says, if you do not spend it in His way during your life, because His is the inheritance of the heavens and the earth. Allah urged them here towards their own share: spend your wealth in Allah's way so that it becomes a store for you with Him, dhukhr, before you die and can no longer do it, and the wealth becomes the inheritance of Him whose are the heavens and the earth.",
            "bn": "তাবারী ছবিটাকে সময়ের সতর্কবাণী বানিয়ে দেন। তিনি বলেন, জীবদ্দশায় আল্লাহর পথে খরচ না করলেও তোমাদের সম্পদ আল্লাহর কাছেই যাচ্ছে, কারণ আসমান ও যমীনের মীরাস তাঁর। আল্লাহ এখানে তাদেরকে তাদের নিজেদের ভাগের দিকেই ডেকেছেন। আল্লাহর পথে সম্পদ খরচ করো, যাতে তা তাঁর কাছে তোমাদের সঞ্চয় হয়ে থাকে, যাকে তিনি বলেন যুখর। মৃত্যু এসে গেলে আর তা পারবে না, তখন সম্পদ হয়ে যাবে সেই সত্তার মীরাস, আসমান ও যমীন যাঁর।"
          },
          {
            "en": "As-Sa'di puts it in two directions: all wealth will move out of your hands, or you will be moved out of it, and ownership returns to its Owner, so seize the chance to spend while it is still in your hands. Ma'arif al-Qur'an asks why the verse says mirath at all. An inheritance passes to the heirs by law, with no choice left to the deceased; so all that people are thought to own returns to Allah whether they like it or not. What is spent in His way, it adds, becomes the spender's lasting property.",
            "bn": "সা'দী কথাটা দুই দিক থেকে বলেন। হয় সব সম্পদ তোমাদের হাত থেকে সরে যাবে, নয়তো তোমাদেরকেই সম্পদ থেকে সরিয়ে নেওয়া হবে। তারপর মালিকানা ফিরে যাবে আসল মালিকের কাছে। তাই হাতে থাকতে থাকতেই খরচের সুযোগটা কাজে লাগাও। মাআরিফুল কুরআন প্রশ্ন তোলে, আয়াত এখানে মীরাস শব্দটাই কেন বেছে নিল। মীরাস ওয়ারিসের কাছে যায় শরীয়তের বিধানে, মৃত ব্যক্তির সেখানে কোনো এখতিয়ার থাকে না। ঠিক তেমনি মানুষ যা কিছুর মালিক বলে মনে হয়, সবই আল্লাহর কাছে ফিরবে, মানুষ চাক বা না চাক। তাঁর পথে যা খরচ হয়, সেটাই হয়ে থাকে খরচকারীর স্থায়ী সম্পদ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Fear of Running Short",
          "bn": "অভাবের ভয় যেখানে অমূলক"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the clause as an answer to fear. Spend, he paraphrases, and do not fear poverty or running short, because the One in whose way you spend owns the heavens and the earth. He points to 34:39, whatever you spend of anything He will replace, and to 16:96, what is with you runs out and what is with Allah remains. Whoever relies on Allah spends, he concludes, and does not fear scarcity from the Lord of the Throne.",
            "bn": "একই অংশে ইবন কাসীর ভয়ের জবাব শুনতে পান। তাঁর ব্যাখ্যায়: খরচ করো, অভাব বা টানাটানির ভয় কোরো না। যাঁর পথে খরচ করছ, আসমান ও যমীনের মালিক তিনিই। তিনি ৩৪:৩৯ আয়াতের দিকে ইশারা করেন: তোমরা যা কিছুই খরচ করো, তিনি তার বদলা দেন। আর ৩৪:৩৯-এর পাশে রাখেন ১৬:৯৬: তোমাদের কাছে যা আছে তা ফুরিয়ে যায়, আর আল্লাহর কাছে যা আছে তা থেকে যায়। তাঁর উপসংহার, যে আল্লাহর উপর ভরসা করে সে খরচ করে, আরশের মালিকের কাছ থেকে অভাবের ভয় করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Mazhari, attaches a report from at-Tirmidhi to the word mirath. At-Tirmidhi's wording reads in full: Abu Maisarah narrated from 'Aishah that they had slaughtered a sheep, so the Prophet (s.a.w) said: \"What remains of it?\" She said: \"Nothing remains of it except its shoulder.\" He said: \"All of it remains except its shoulder.\" (Jami' at-Tirmidhi 2470) At-Tirmidhi grades it sahih. It is a general narration, not about this verse, but it states the verse's arithmetic: what is given is what stays.",
            "bn": "মাআরিফুল কুরআন মাযহারীর বরাতে মীরাস শব্দের সঙ্গে তিরমিযীর একটি বর্ণনা জুড়ে দেয়। তিরমিযীর পুরো বর্ণনা এই: আবু মাইসারা আয়েশা (রাঃ) থেকে বর্ণনা করেন, তাঁরা একটি ছাগল যবেহ করেছিলেন। নবী ﷺ জিজ্ঞেস করলেন, \"এর কী বাকি আছে?\" তিনি বললেন, \"কাঁধটুকু ছাড়া আর কিছু বাকি নেই।\" নবী ﷺ বললেন, \"কাঁধটুকু ছাড়া সবটাই বাকি আছে।\" (আমাদের অনুবাদ) (জামে তিরমিযী ২৪৭০) তিরমিযী একে সহীহ বলেছেন। এটা সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। তবু আয়াতের হিসাবটা এখানে স্পষ্ট: যা বিলিয়ে দেওয়া হয়েছে, সেটাই থেকে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Opening Draws the Line",
          "bn": "কোন বিজয়ে সীমারেখা"
        },
        "p": [
          {
            "en": "La yastawi minkum man anfaqa min qabli l-fathi wa qatal: not equal among you is the one who spent before the fath and fought. The commentators differ over which fath, opening or conquest, is meant. Ibn Kathir says the majority, al-jumhur, take it as the conquest of Makka, and al-Qurtubi and al-Baghawi credit that to most commentators. At-Tabari gives it from Qatada and Zayd ibn Aslam. Qatada is plain: there were two fightings, one better than the other, and two spendings, one better than the other, and those before the conquest of Makka were better.",
            "bn": "লা ইয়াসতাওয়ী মিনকুম মান আনফাকা মিন কাবলিল ফাতহি ওয়া কাতাল: তোমাদের মধ্যে যে ফাতহের আগে খরচ করেছে ও লড়েছে, সে সমান নয়। কোন ফাতহ, কোন বিজয়ের কথা বলা হচ্ছে, তা নিয়ে মুফাসসিরদের মতভেদ আছে। ইবন কাসীর বলেন, অধিকাংশ আলেম, আল-জুমহূর, একে মক্কা বিজয় ধরেন। কুরতুবী ও বাগাভীও একে বেশিরভাগ মুফাসসিরের মত বলেছেন। তাবারী এ মত এনেছেন কাতাদা ও যায়দ ইবন আসলাম থেকে। কাতাদার কথা সোজাসাপ্টা: লড়াই ছিল দুটি, একটা অন্যটার চেয়ে উত্তম। খরচও ছিল দুটি, একটা অন্যটার চেয়ে উত্তম। মক্কা বিজয়ের আগেরগুলোই ছিল উত্তম।"
          },
          {
            "en": "Others place the line at al-Hudaybiya. At-Tabari relays from ash-Sha'bi, through several chains: the dividing line between the two hijras is the opening of al-Hudaybiya. Al-Qurtubi names az-Zuhri beside ash-Sha'bi for this view, and at-Tabari makes it his own preference. As-Sa'di chooses it too, and calls the settlement the greatest of the openings: through it Islam spread, Muslims and unbelievers mixed, and the call to the religion went out with no one to block it, so people entered Allah's religion in crowds.",
            "bn": "অন্যদের মতে সীমারেখা হুদাইবিয়া। তাবারী কয়েকটি সূত্রে শা'বীর কথা এনেছেন: দুই হিজরতের মাঝের সীমারেখা হলো হুদাইবিয়ার বিজয়। কুরতুবী এ মতে শা'বীর পাশে যুহরীর নামও নিয়েছেন। তাবারী নিজেও এ মতকেই অগ্রাধিকার দেন। সা'দীও এটাই বেছে নেন। তাঁর মতে ওই সন্ধি ছিল সবচেয়ে বড় বিজয়। এর মাধ্যমে ইসলাম ছড়িয়েছে, মুসলিম আর অমুসলিমরা মেলামেশা করেছে, দ্বীনের দাওয়াত পৌঁছেছে কোনো বাধা ছাড়াই। ফলে মানুষ দলে দলে আল্লাহর দ্বীনে ঢুকেছে।"
          },
          {
            "en": "Mujahid, in at-Tabari's first group, reads the line through faith and emigration rather than a date: believed and then spent, and whoever emigrated is not like whoever did not. The Muyassar and Ma'arif al-Qur'an take Makka. Ibn Kathir, al-Qurtubi and al-Baghawi record only the Makka and Hudaybiya views, and do not bring in Mujahid's. The views stand side by side, and this page settles none of them.",
            "bn": "তাবারীর প্রথম দলে মুজাহিদ সীমারেখাটা দেখেন তারিখ দিয়ে নয়, ঈমান আর হিজরত দিয়ে: ঈমান এনেছে তারপর খরচ করেছে, আর যে হিজরত করেছে সে হিজরত না করা লোকের মতো নয়। মুয়াসসার ও মাআরিফুল কুরআন মক্কা বিজয়ের মত নেয়। ইবন কাসীর, কুরতুবী ও বাগাভী কেবল মক্কা ও হুদাইবিয়ার মত দুটো উল্লেখ করেন, মুজাহিদের মত আনেন না। মুফাসসিরদের মতগুলো এখানে পাশাপাশি রাখা হলো, এর কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Ibn Kathir Weighs",
          "bn": "যে বর্ণনা ইবন কাসীর যাচাই করেন"
        },
        "p": [
          {
            "en": "At-Tabari's preference rests on a report from Abu Sa'id al-Khudri, given through two chains and set in the year of al-Hudaybiya. Ibn Kathir quotes both chains and calls the report gharib in this wording. Since its words raised to the Prophet ﷺ are relayed only by commentators, it is mentioned, not quoted, and nothing rests on it. Ash-Sha'bi's account in at-Tabari, which also has the verse revealed at al-Hudaybiya, is a Successor's report and is likewise only mentioned.",
            "bn": "তাবারীর অগ্রাধিকারের ভিত্তি আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা, যা তিনি দুটি সূত্রে এনেছেন, আর যার প্রেক্ষাপট হুদাইবিয়ার বছর। ইবন কাসীর দুটি সূত্রই উদ্ধৃত করে বলেন, এই বর্ণনাভঙ্গিতে হাদীসটি গরীব। এতে নবী ﷺ-এর নামে কথা আছে, যা কেবল এই মুফাসসিররাই বর্ণনা করেছেন। তাই এখানে শুধু এর উল্লেখ থাকল, উদ্ধৃতি নয়, আর এর উপর কোনো কথা দাঁড় করানো হলো না। তাবারীতে শা'বীর যে বর্ণনায় আয়াতটি হুদাইবিয়ায় নাযিল হওয়ার কথা আছে, সেটাও একজন তাবেয়ীর বর্ণনা, তাই তারও শুধু উল্লেখই থাকল।"
          },
          {
            "en": "Ibn Kathir then offers a way to hold the two together. If the Hudaybiya setting is preserved, he says, the verse may have come down before the conquest as news of what would follow it. He compares Surat al-Muzzammil, which is Makkan and among the first revealed, yet speaks in 73:20 of others who fight in Allah's way: glad tidings of what was still to come. This verse may be the same, he says, and ends with wallahu a'lam. It stays a possibility, not a ruling.",
            "bn": "এরপর ইবন কাসীর দুই মতকে একসঙ্গে রাখার একটা পথ দেখান। তিনি বলেন, হুদাইবিয়ার প্রেক্ষাপট যদি সংরক্ষিত হয়ে থাকে, তাহলে হতে পারে আয়াতটি মক্কা বিজয়ের আগেই নাযিল হয়েছে, পরে যা ঘটবে তার খবর হিসেবে। তুলনা হিসেবে তিনি সূরা মুযযাম্মিলের কথা বলেন। সূরাটি মাক্কী, প্রথম দিকে নাযিল হওয়া সূরাগুলোর একটি, অথচ ৭৩:২০ আয়াতে আল্লাহর পথে লড়াইকারী আরেক দলের কথা আছে। সেটা ছিল সামনে যা আসছে তার সুসংবাদ। তাঁর মতে এ আয়াতও তেমন হতে পারে, আর শেষে তিনি বলেন, আল্লাহই ভালো জানেন। তাঁর প্রস্তাবটা একটা সম্ভাবনা হয়েই থাকল, চূড়ান্ত রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When Giving Cost the Most",
          "bn": "দান যখন সবচেয়ে দামি"
        },
        "p": [
          {
            "en": "Al-Qurtubi points to a gap in the sentence. It names only one party, the one who spent before the fath and fought, and leaves the other unsaid: not equal is that one and the one who spent after the conquest and fought. The second was dropped, he says, because the speech points to it, and at-Tabari makes the same observation. The next clause then states the comparison openly: those are greater in degree than the ones who spent afterwards and fought.",
            "bn": "কুরতুবী বাক্যের একটা ফাঁকের দিকে ইশারা করেন। বাক্যে কেবল এক দলের নাম আছে, যারা ফাতহের আগে খরচ করেছে ও লড়েছে। অন্য দলের কথা বলা হয়নি: তারা সমান নয় তাদের সঙ্গে, যারা বিজয়ের পরে খরচ করেছে ও লড়েছে। তাঁর মতে দ্বিতীয় অংশটা বাদ পড়েছে, কারণ কথার ধারাই তা বুঝিয়ে দেয়। তাবারীও একই কথা বলেন। পরের অংশে তুলনাটা খোলাখুলি এসে যায়: যারা পরে খরচ করেছে ও লড়েছে, তাদের চেয়ে এরা মর্যাদায় বড়।"
          },
          {
            "en": "Why should the earlier spending weigh more? Al-Qurtubi answers in one line: people's need was greater because Islam was weak, doing it was harder on those who spent then, and the reward is according to the toil, al-ajru 'ala qadri n-nasab. Ibn Kathir frames the contrast by numbers. Before the conquest of Makka things were severe, and only the truthful, as-siddiqun, believed. After it, Islam rose high and people entered Allah's religion in crowds.",
            "bn": "আগের খরচের ওজন বেশি কেন? কুরতুবীর জবাব এক বাক্যে। ইসলাম তখন দুর্বল ছিল বলে মানুষের প্রয়োজন ছিল বেশি। তখন যারা খরচ করেছে, তাদের পক্ষে কাজটা ছিল অনেক কঠিন। আর সওয়াব হয় কষ্টের মাপে, আল-আজরু আলা কাদরিন নাসাব। ইবন কাসীর একই পার্থক্য দেখান সংখ্যার দিক থেকে। মক্কা বিজয়ের আগে অবস্থা ছিল কঠিন, তখন সিদ্দীকরা, অর্থাৎ পরম সত্যবাদীরা ছাড়া কেউ ঈমান আনত না। বিজয়ের পর ইসলাম প্রবলভাবে প্রকাশ পেল, আর মানুষ দলে দলে আল্লাহর দ্বীনে প্রবেশ করল।"
          },
          {
            "en": "As-Sa'di explains it under his own reading. Before al-Hudaybiya, the Muslims could call to the religion only in places whose people had accepted Islam, such as Madina and its surroundings, and whoever accepted Islam in Makka or other lands of the idolaters was harmed and lived in fear. That is why, he says, most of the forerunners and the most virtuous of the Companions accepted Islam before the fath. In each account the ranking follows the circumstances: the same gift counts for more when giving it costs more.",
            "bn": "সা'দী নিজের মত অনুযায়ী বিষয়টা ব্যাখ্যা করেন। হুদাইবিয়ার আগে মুসলিমরা দ্বীনের দাওয়াত দিতে পারত কেবল সেসব জায়গায়, যেখানকার মানুষ ইসলাম গ্রহণ করেছে, যেমন মদীনা ও তার আশপাশ। মক্কা বা মুশরিকদের অন্য এলাকায় কেউ ইসলাম গ্রহণ করলে তাকে কষ্ট দেওয়া হতো, সে ভয়ে ভয়ে থাকত। তাঁর মতে এ কারণেই অগ্রগামী ও শ্রেষ্ঠ সাহাবিদের বেশিরভাগ ইসলাম গ্রহণ করেছিলেন ফাতহের আগে। প্রতিটি ব্যাখ্যাতেই মর্যাদার ক্রম পরিস্থিতির সঙ্গে বাঁধা। দেওয়াটা যখন বেশি কষ্টের, একই দানের দামও তখন বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Double Handful Against Uhud",
          "bn": "উহুদের বিপরীতে এক মুদ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets beside the verse a hadith he places in the Sahih. Al-Bukhari's wording reads in full: Narrated Abu Sa`id: The Prophet (ﷺ) said, \"Do not abuse my companions for if any one of you spent gold equal to Uhud (in Allah's Cause) it would not be equal to a Mud or even a half Mud spent by one of them.\" (Sahih al-Bukhari 3673) A mudd is a double handful. Muslim records it as well (2541). It concerns the Companions generally, not this verse's revelation.",
            "bn": "ইবন কাসীর আয়াতের পাশে একটি হাদীস রাখেন, যা তাঁর ভাষায় সহীহ গ্রন্থে আছে। বুখারীর পুরো বর্ণনা এই: আবু সাঈদ (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন, \"তোমরা আমার সাহাবিদের গালি দিয়ো না। তোমাদের কেউ যদি উহুদ পাহাড় সমান সোনাও খরচ করে, তবু তা তাঁদের কারও এক মুদ, এমনকি আধা মুদের সমানও হবে না।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৩৬৭৩) মুদ হলো দুই হাতের এক আঁজলা। মুসলিমও এটি বর্ণনা করেছেন (২৫৪১)। হাদীসটি সাধারণভাবে সাহাবিদের সম্পর্কে, এ আয়াত নাযিলের কোনো বর্ণনা নয়।"
          },
          {
            "en": "On the closing words, wallahu bima ta'maluna khabir, Ibn Kathir says Allah graded the reward through His knowledge: He knew the earlier group's intention and full sincerity, and that they spent in hardship and scarcity. He adds a hadith an-Nasa'i records in full, from Abu Hurayra: the Messenger of Allah ﷺ said, \"A dirham has outstripped a hundred thousand dirhams.\" They said, \"How?\" He said, \"A man had two dirhams and gave one of them in charity, and another man went to a portion of his wealth, took a hundred thousand dirhams from it and gave them in charity.\" (our translation) (Sunan an-Nasa'i 2527) An-Nasa'i gives no grading for it.",
            "bn": "শেষ অংশ, ওয়াল্লাহু বিমা তা'মালূনা খাবীর, সম্পর্কে ইবন কাসীর বলেন, আল্লাহ নিজের জ্ঞান দিয়েই প্রতিদানে তারতম্য করেছেন। আগের দলের নিয়ত, তাদের পূর্ণ ইখলাস, আর কষ্ট, অভাব ও সংকটের মধ্যে তাদের খরচ, সবই তিনি জানতেন। এর সঙ্গে তিনি একটি ছোট হাদীস আনেন, যা নাসাঈ পুরোটা বর্ণনা করেছেন: আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, \"এক দিরহাম এক লাখ দিরহামকে ছাড়িয়ে গেছে।\" সাহাবিরা বললেন, \"কীভাবে?\" তিনি বললেন, \"এক লোকের ছিল দুই দিরহাম, তার একটি সে সদকা করল। আরেক লোক তার বিপুল সম্পদের এক পাশ থেকে এক লাখ দিরহাম তুলে নিয়ে সদকা করল।\" (আমাদের অনুবাদ) (সুনান নাসাঈ ২৫২৭) নাসাঈ এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Al-Baghawi relays from al-Kalbi that the verse came down about Abu Bakr as-Siddiq, the first to accept Islam and the first to spend his wealth in Allah's way, and al-Qurtubi gives al-Kalbi's line too. That is al-Kalbi's statement, not an established cause of revelation. Ibn Kathir says Abu Bakr has the fullest share of the verse, since he spent all his wealth seeking Allah's face. A longer report from Ibn 'Umar about Abu Bakr's cloak, in al-Baghawi and al-Qurtubi, has a chain Ibn Kathir calls weak, and it is left aside.",
            "bn": "বাগাভী কালবী থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছে আবু বকর সিদ্দীক (রাঃ)-এর ব্যাপারে, যিনি সবার আগে ইসলাম গ্রহণ করেছেন এবং আল্লাহর পথে সবার আগে নিজের সম্পদ খরচ করেছেন। কুরতুবীও কালবীর এ কথা এনেছেন। তবে এটা কালবীর বক্তব্য, প্রতিষ্ঠিত শানে নুযূল নয়। ইবন কাসীর বলেন, এ আয়াতের সবচেয়ে বড় ভাগ আবু বকর (রাঃ)-এর, কারণ তিনি আল্লাহর সন্তুষ্টির জন্য তাঁর সব সম্পদ খরচ করেছিলেন। আবু বকর (রাঃ)-এর আবা নিয়ে ইবন উমার (রাঃ)-এর একটি দীর্ঘ বর্ণনা বাগাভী ও কুরতুবীতে আছে। ইবন কাসীর এর সনদকে দুর্বল বলেছেন, তাই সেটা এখানে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Best, Promised to Each",
          "bn": "কল্যাণের ওয়াদা সবার জন্য"
        },
        "p": [
          {
            "en": "Then the verse turns: wa kullan wa'ada llahu l-husna, and to each Allah has promised the best. Mujahid and Qatada, in at-Tabari, say al-husna is the Garden, and the Muyassar says the same of both parties. Al-Baghawi adds 'Ata': the degrees of the Garden differ, and those who spent before the fath are in the best of them. Ibn 'Amir read wa kullun, in the nominative, as it stands in the copies of the people of Sham; the rest read wa kullan, as al-Qurtubi and al-Baghawi report.",
            "bn": "এরপর আয়াত মোড় নেয়: ওয়া কুল্লান ওয়া'আদাল্লাহুল হুসনা, আর প্রত্যেককেই আল্লাহ কল্যাণের ওয়াদা দিয়েছেন। তাবারীতে মুজাহিদ ও কাতাদা বলেন, আল-হুসনা মানে জান্নাত। মুয়াসসারও দুই দলের ব্যাপারে একই কথা বলে। বাগাভী আতার মত যোগ করেন: জান্নাতের স্তরগুলো একটার চেয়ে আরেকটা উঁচু, আর যারা ফাতহের আগে খরচ করেছে, তারা থাকবে সবচেয়ে উঁচু স্তরে। ইবন আমির পড়েছেন ওয়া কুল্লুন, পেশ দিয়ে, যেমনটা শামের মুসহাফগুলোতে লেখা। বাকিরা পড়েছেন ওয়া কুল্লান। কুরতুবী ও বাগাভী দুটো কিরাআতই উল্লেখ করেছেন।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di both explain why the clause is there. Praise of the first group alone might make someone imagine blame of the second, so the verse praises the second as well, while keeping the first above it. Ibn Kathir compares 4:95, which ranks those who strive over those who stay behind with the very same words, wa kullan wa'ada llahu l-husna, and the hadith in Muslim's Sahih (2664) that ranks the strong believer above the weak and then adds that there is good in each. As-Sa'di draws the conclusion: this shows the merit of all the Companions.",
            "bn": "অংশটা কেন এল, ইবন কাসীর ও সা'দী দুজনেই তা ব্যাখ্যা করেন। কেবল প্রথম দলের প্রশংসা থাকলে কেউ ভাবতে পারত দ্বিতীয় দলের নিন্দা করা হচ্ছে। তাই প্রথম দলকে উপরে রেখেও আয়াত দ্বিতীয় দলের প্রশংসা করেছে। ইবন কাসীর তুলনা টানেন ৪:৯৫ আয়াতের সঙ্গে। সেখানে জিহাদকারীদের ঘরে বসে থাকাদের উপরে মর্যাদা দেওয়া হয়েছে, আর ঠিক একই শব্দ এসেছে: ওয়া কুল্লান ওয়া'আদাল্লাহুল হুসনা। মুসলিমের সহীহ গ্রন্থের হাদীসের (২৬৬৪) সঙ্গেও তিনি তুলনা করেন, যেখানে শক্তিশালী মুমিনকে দুর্বল মুমিনের উপরে রেখে বলা হয়েছে, প্রত্যেকের মধ্যেই কল্যাণ আছে। সা'দীর উপসংহার: এ থেকে সব সাহাবির মর্যাদা প্রমাণিত হয়।"
          },
          {
            "en": "The verse ranks people who gave and fought at one moment in history, before and after the fath, under the Prophet ﷺ, and its fighting is that historic fighting. It licenses no present-day cause to claim it, and no one to rank, blame or speak against any of those it promises the best. What it leaves the reader is the opening question, and the next verse, 57:11, follows it with an invitation: who will lend Allah a goodly loan?",
            "bn": "আয়াতটি ইতিহাসের একটি নির্দিষ্ট সময়ের মানুষের মধ্যে স্তর ভাগ করে, যারা নবী ﷺ-এর সময়ে ফাতহের আগে ও পরে দান করেছে ও লড়েছে। এখানে লড়াই মানে সেই ঐতিহাসিক লড়াই। আজকের কোনো পক্ষ নিজের পক্ষে এ আয়াত দাবি করতে পারে না। আর আয়াত যাদের কল্যাণের ওয়াদা দিয়েছে, তাদের কাউকে ছোট করা, দোষ দেওয়া বা তাঁদের বিরুদ্ধে কথা বলার অনুমতিও কাউকে দেয় না। পাঠকের জন্য থেকে যায় শুরুর প্রশ্নটা। পরের আয়াত, ৫৭:১১, তার পরেই এক আহ্বান রাখে: কে আছে যে আল্লাহকে উত্তম ঋণ দেবে?"
          }
        ]
      }
    ]
  },
  "57:11": {
    "sections": [
      {
        "h": {
          "en": "From Why Not to Who Will",
          "bn": "কেন নয় থেকে কে দেবে"
        },
        "p": [
          {
            "en": "Man dha lladhi yuqridu llaha qardan hasanan fa-yuda'ifahu lahu wa lahu ajrun karim: who is it that will lend Allah a goodly loan, so that He multiplies it for him, and his is a noble reward? The verse has twelve Arabic words. The verse before it asked what was the matter with people that they did not spend, a question al-Qurtubi hears as a rebuke (see the reflection on 57:10). Now the tone changes. Al-Qurtubi calls this verse nadb, an encouragement to spend in the way of Allah. The first question faces those who hold back; the second looks for someone to step forward.",
            "bn": "মান যাল্লাযী ইউকরিদুল্লাহা কারদান হাসানান ফাইউদা'ইফাহু লাহু ওয়া লাহু আজরুন কারীম: কে আছে যে আল্লাহকে উত্তম ঋণ দেবে, ফলে তিনি তার জন্য তা বহুগুণ বাড়িয়ে দেবেন, আর তার জন্য থাকবে সম্মানজনক প্রতিদান? আয়াতটিতে আরবি শব্দ বারোটি। আগের আয়াতে প্রশ্ন ছিল, তোমাদের কী হলো যে তোমরা খরচ করো না? কুরতুবী সে প্রশ্নে তিরস্কার শোনেন (৫৭:১০ আয়াতের আলোচনা দেখুন)। এবার সুর বদলে যায়। কুরতুবী এ আয়াতকে বলেন নাদব, আল্লাহর পথে খরচের উৎসাহ। প্রথম প্রশ্নের চোখ তাদের দিকে, যারা হাত গুটিয়ে রাখে। দ্বিতীয় প্রশ্ন খোঁজে এমন কাউকে, যে এগিয়ে আসবে।"
          },
          {
            "en": "As-Sa'di also calls it an urging, and gives a reason: jihad depends on spending, and on wealth given to equip it. The surah's first listeners heard that under the Prophet ﷺ himself. The verse licenses no present-day cause to claim it, and no harm to anyone. At-Tabari keeps the question on the person. Who is this, he paraphrases, who spends in the way of Allah in this world, counting on the reward of what he spends and seeking what is with Allah? That, he says, is the goodly loan.",
            "bn": "সা'দীও একে উৎসাহ বলেন, আর কারণ দেখান: জিহাদ নির্ভর করে খরচের উপর, তার প্রস্তুতিতে দেওয়া সম্পদের উপর। সূরার প্রথম শ্রোতারা এ কথা শুনেছিলেন স্বয়ং নবী ﷺ-এর নেতৃত্বে থেকে। আজকের কোনো পক্ষকে এ আয়াত নিজের বলে দাবি করার অনুমতি দেয় না, কারও ক্ষতি করার অনুমতিও দেয় না। তাবারী প্রশ্নটা রাখেন মানুষটির উপর। তাঁর ভাষায়: কে সে, যে দুনিয়ায় আল্লাহর পথে খরচ করে, সে খরচের সওয়াবের আশা রাখে, আর আল্লাহর কাছে যা আছে তা-ই চায়? তিনি বলেন, এটাই উত্তম ঋণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Given Out to Come Back",
          "bn": "দেওয়া হয় ফেরত পেতে"
        },
        "p": [
          {
            "en": "Why call a gift a loan? Al-Qurtubi's reason here is short: it is called qard because a loan is handed out so that a substitute may be recovered. So he paraphrases the question: who will spend in the way of Allah, so that Allah gives him many times as much in its place? The word keeps the gift and its return in one thought. Whoever lends knows that something is still to come. The cutting that lies at the root of the word is explained in the reflections on 2:245 and 64:17.",
            "bn": "দানকে ঋণ বলা কেন? কুরতুবীর কারণটা এখানে ছোট: একে কারদ বলা হয়েছে, কারণ ঋণ হাতছাড়া করা হয় তার বদলা ফিরে পাওয়ার জন্য। তাই প্রশ্নটা তিনি এভাবে বুঝিয়ে দেন: কে আল্লাহর পথে খরচ করবে, যাতে আল্লাহ তার জায়গায় তাকে বহুগুণ দেন? দেওয়া আর ফেরত পাওয়া, দুটোকেই শব্দটি এক চিন্তায় ধরে রাখে। যে ঋণ দেয়, সে জানে কিছু একটা এখনো পাওনা আছে। শব্দটির মূলে যে কাটার অর্থ, তার ব্যাখ্যা আছে ২:২৪৫ ও ৬৪:১৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "The Arabs also used the word for conduct. Of anyone who did a good deed, al-Qurtubi writes, they would say he has lent, and he quotes a line of verse: when you are paid a loan, repay it; it is the man who repays, not the camel. At-Tabari has a grammarian of Basra compare the phrase to another Arab saying, I have a good loan with you, or a bad one, and cite ash-Shanfara's line about paying people their loan for what their own hands sent ahead. Here a loan is a deed that will be answered.",
            "bn": "আরবরা শব্দটি আচরণের বেলায়ও বলত। কুরতুবী লেখেন, কেউ ভালো কাজ করলেই তারা বলত, সে ঋণ দিয়েছে। তিনি কবিতার একটি চরণ আনেন: তোমাকে ঋণ দেওয়া হলে তা শোধ করো, শোধ তো করে মানুষ, উট নয়। তাবারীর উদ্ধৃতিতে বসরার এক ব্যাকরণবিদ কথাটিকে মেলান আরবদের আরেক কথার সঙ্গে: তোমার কাছে আমার একটা ভালো ঋণ আছে, কিংবা একটা মন্দ ঋণ। প্রমাণ হিসেবে তিনি শানফারার একটি চরণ আনেন, যেখানে মানুষকে তাদের নিজেদের হাতে আগে পাঠানো কাজের ঋণ শোধ করার কথা আছে। এ ব্যবহারে ঋণ মানে এমন কাজ, যার জবাব আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "His Wealth, His Servant, Your Loan",
          "bn": "সম্পদ তাঁর, বান্দা তাঁর, ঋণ আপনার"
        },
        "p": [
          {
            "en": "As-Sa'di stops at the word itself. It is part of Allah's generosity, he says, that He called this a loan, when the wealth is His wealth and the servant is His servant. The surah has already said as much about ownership: 57:7 speaks of wealth in which people were only made successors, and 57:10 of an inheritance that is all Allah's. After both of those, 57:11 could simply have asked for the property back. Instead it lets the person holding it be called a lender.",
            "bn": "সা'দী থেমে যান শব্দটির কাছেই। তিনি বলেন, একে ঋণ নাম দেওয়াটা আল্লাহরই উদারতা, কারণ সম্পদ তো তাঁর সম্পদ, আর বান্দাও তাঁর বান্দা। মালিকানার কথা সূরাটি আগেই বলে রেখেছে। ৫৭:৭ বলেছে এমন সম্পদের কথা, যাতে মানুষকে শুধু উত্তরাধিকারী করা হয়েছে। ৫৭:১০ বলেছে সেই মীরাসের কথা, যার সবটাই আল্লাহর। এরপর ৫৭:১১ সোজা সম্পদটা ফেরত চাইতে পারত। তার বদলে যার হাতে তা আছে, তাকেই সে ঋণদাতার মর্যাদা দেয়।"
          },
          {
            "en": "He then adds the promise to the name: Allah pledged to multiply it many times over, and He is the Generous, the Giver, al-Karim al-Wahhab. On his reading, then, the verse holds two kindnesses: our giving receives a name it did not earn, and the return is larger than the loan. The word is no sign of need in Allah, who needs nothing. At-Tabari's words on this are in the reflection on 2:245, and al-Qurtubi's in that on 64:17.",
            "bn": "নামের পর তিনি আনেন প্রতিশ্রুতি: আল্লাহ তা বহুগুণ বাড়িয়ে দেওয়ার কথা দিয়েছেন, আর তিনিই আল-কারীম, আল-ওয়াহহাব, মহানুভব ও পরম দাতা। তাঁর এ ব্যাখ্যায় আয়াতে দুটি অনুগ্রহ: আমাদের দান এমন নাম পেল যা সে নিজে অর্জন করেনি, আর ফেরতটা ঋণের চেয়ে বড়। শব্দটি আল্লাহর কোনো প্রয়োজনের চিহ্ন নয়, তাঁর কিছুরই প্রয়োজন নেই। এ নিয়ে তাবারীর কথা আছে ২:২৪৫ আয়াতের আলোচনায়, আর কুরতুবীর কথা ৬৪:১৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Counts as the Loan",
          "bn": "কোন কোন কাজ এ ঋণ"
        },
        "p": [
          {
            "en": "The commentators do not give one answer. Ibn Kathir reports from 'Umar ibn al-Khattab (RA) that the loan is spending in the way of Allah, and then, with only 'it is said' before it, that it is spending on one's dependants. Al-Qurtubi puts a name to the second view: Zayd ibn Aslam said it is spending on the family. He also relays al-Hasan, who took it as voluntary acts of worship, and an unnamed view that it is the doing of good. Al-Kalbi kept to the two words: the loan is charity, and goodly means hoping for its reward from the heart, without reminders or hurt.",
            "bn": "মুফাসসিরদের জবাব এক নয়। ইবন কাসীর উমর ইবনুল খাত্তাব (রাঃ) থেকে জানান, এ ঋণ হলো আল্লাহর পথে খরচ। তারপর 'বলা হয়' দিয়ে আনেন, এ হলো পরিবার-পরিজনের জন্য খরচ। দ্বিতীয় মতটির সঙ্গে কুরতুবী একটি নাম জুড়ে দেন: যায়দ ইবন আসলাম বলেছেন, এ হলো পরিবারের জন্য খরচ। তিনি হাসানের কথাও আনেন, যাঁর মতে এ হলো নফল ইবাদত। আর নাম ছাড়া একটি মত আনেন: এ হলো ভালো কাজ করা। কালবী থাকেন শব্দ দুটির কাছে: ঋণ মানে সদকা, আর উত্তম মানে খোঁটা ও কষ্ট না দিয়ে অন্তর থেকে সওয়াবের আশা রাখা।"
          },
          {
            "en": "Ibn Kathir does more than list. What is sound, he says, is that the verse is wider than that: everyone who spends in the way of Allah with a pure intention and a true resolve enters into its general sense. He keeps 'Umar's answer and the family's share, and lets neither close the door. His measure is the intention and the resolve, not the address on the gift. Still, he is speaking of spending. Another view in al-Qurtubi steps outside money altogether.",
            "bn": "ইবন কাসীর শুধু তালিকা দিয়ে থামেন না। তিনি বলেন, সঠিক কথা হলো আয়াতটি এর চেয়ে ব্যাপক: খাঁটি নিয়ত ও সত্যিকারের সংকল্প নিয়ে যে-ই আল্লাহর পথে খরচ করে, সে-ই এর সাধারণ অর্থের ভেতরে পড়ে। উমর (রাঃ)-এর জবাব আর পরিবারের অংশ, দুটোই তিনি রাখেন, কিন্তু কোনোটাকে দিয়ে দরজা বন্ধ করতে দেন না। তাঁর মাপকাঠি নিয়ত আর সংকল্প, দানটা কার ঠিকানায় গেল তা নয়। তবু তিনি কথা বলছেন খরচ নিয়েই। কুরতুবীর আনা পরের মতটি টাকাপয়সার সীমা একেবারে ছাড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Pocket Is Empty",
          "bn": "পকেট যখন খালি"
        },
        "p": [
          {
            "en": "It is said, al-Qurtubi writes, that the goodly loan is to say subhan Allah, al-hamdu lillah, la ilaha illa llah and Allahu akbar; Sufyan transmitted it from Abu Hayyan. No commentary read here attaches a hadith to that view. A general narration, not about this verse, does count the same four phrases as charity. Muslim (720) has it from Abu Dharr (RA), and it follows here in full. As for the family's share, the reflection on 24:38 has the wording of al-Bukhari (5351) on spending at home as sadaqa.",
            "bn": "কুরতুবী লেখেন, বলা হয় উত্তম ঋণ হলো সুবহানাল্লাহ, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ ও আল্লাহু আকবার বলা। আবু হাইয়ান থেকে সুফিয়ান এটি বর্ণনা করেছেন। এখানে পড়া কোনো তাফসীর এ মতের সঙ্গে হাদীস জুড়ে দেয়নি। তবে এ আয়াত নিয়ে নয়, এমন একটি সাধারণ হাদীস এই চারটি কথাকেই সদকা গণ্য করে। মুসলিম (৭২০) তা আবু যর (রাঃ) থেকে এনেছেন, পুরোটা নিচে দেওয়া হলো। আর পরিবারের অংশ নিয়ে, ঘরের খরচও যে সদকা, বুখারীর (৫৩৫১) সে হাদীসের ভাষা আছে ২৪:৩৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The Prophet ﷺ said: \"Each morning a charity is due on every joint of each of you. So every tasbih is a charity, every tahmid is a charity, every tahlil is a charity, every takbir is a charity, enjoining what is right is a charity, and forbidding what is wrong is a charity. And two rak'as that one prays in the forenoon suffice for that.\" (our translation) Tasbih is saying subhan Allah, tahmid al-hamdu lillah, tahlil la ilaha illa llah, and takbir Allahu akbar.",
            "bn": "নবী ﷺ বলেছেন: \"তোমাদের প্রত্যেকের প্রতিটি জোড়ার উপর প্রতিদিন সকালে একটি সদকা ধার্য হয়। তাই প্রতিটি তাসবীহ সদকা, প্রতিটি তাহমীদ সদকা, প্রতিটি তাহলীল সদকা, প্রতিটি তাকবীর সদকা, ভালো কাজের আদেশ সদকা, মন্দ কাজের নিষেধ সদকা। আর চাশতের সময় পড়া দুই রাকাত নামায এসবের জন্য যথেষ্ট হয়ে যায়।\" (আমাদের অনুবাদ) তাসবীহ হলো সুবহানাল্লাহ বলা, তাহমীদ আলহামদুলিল্লাহ, তাহলীল লা ইলাহা ইল্লাল্লাহ, আর তাকবীর আল্লাহু আকবার।"
          },
          {
            "en": "So the question of 57:11 need not embarrass anyone who is poor. In another general narration, in al-Bukhari (1445), people ask the Prophet ﷺ about someone who finds nothing to give, and he lowers the step each time: work and give from it, then help a person in distress, then do good and hold back from harm. The verse invites; it does not bill. Nobody may use it to shame a person who has little, to squeeze a gift out of a household in debt, or to measure anyone's faith by the amount.",
            "bn": "তাই ৫৭:১১ আয়াতের প্রশ্নে কোনো গরিব মানুষের লজ্জা পাওয়ার কিছু নেই। বুখারীর (১৪৪৫) আরেকটি সাধারণ হাদীসে লোকেরা নবী ﷺ-কে জিজ্ঞেস করেন এমন মানুষের কথা, যার দেওয়ার কিছুই নেই। তিনি প্রতিবার ধাপটা নামিয়ে দেন: কাজ করে সেখান থেকে দেওয়া, তারপর বিপদে পড়া মানুষকে সাহায্য করা, তারপর ভালো কাজ করা আর অনিষ্ট থেকে বিরত থাকা। আয়াতটি ডাক দেয়, বিল ধরিয়ে দেয় না। যার অল্প আছে তাকে লজ্জা দিতে, দেনায় ডোবা সংসার থেকে চাপ দিয়ে দান তুলতে, কিংবা টাকার অঙ্কে কারও ঈমান মাপতে এ আয়াত ব্যবহার করা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Clean Money and a Glad Heart",
          "bn": "হালাল টাকা, খুশি মন"
        },
        "p": [
          {
            "en": "What makes the loan goodly? Al-Qurtubi lists the conditions, beginning from al-Qushayri, without marking where that quotation ends. The list begins inside: the giver should be true in intention and glad at heart, seeking by it the face of Allah and not show or reputation. Then it turns to the money, which should come from what is lawful. As-Sa'di's gloss covers the same ground: spending purely for Allah's face, in keeping with what pleases Him, from wealth that is lawful and good, with the soul content to part with it.",
            "bn": "ঋণটি উত্তম হয় কিসে? কুরতুবী শর্তগুলোর একটি তালিকা দেন। শুরু করেন কুশাইরীর কথা দিয়ে, তবে সে উদ্ধৃতি কোথায় শেষ, তা চিহ্নিত করেননি। শুরুটা ভেতর থেকে: দাতার নিয়ত হবে সত্য, মন হবে খুশি। সে চাইবে আল্লাহর সন্তুষ্টি, লোক দেখানো বা নামডাক নয়। তারপর আসে টাকার কথা, তা হতে হবে হালাল। সা'দীর ব্যাখ্যা নিজের ভাষায় একই জায়গা ছুঁয়ে যায়: এমন খরচ যা খাঁটিভাবে আল্লাহর জন্য, তাঁর পছন্দের সঙ্গে মেলে, হালাল ও পবিত্র সম্পদ থেকে আসে, আর যা দিতে মন রাজি থাকে।"
          },
          {
            "en": "The next item is about quality. Part of a goodly loan, al-Qurtubi's list says, is not to go looking for the poor stuff and hand that over, and it cites 2:267: do not aim at the bad of it to spend from. The fault it names is the aiming. A person with only worn things may give worn things; the verse it quotes speaks of someone who has both and reaches for the worse. The reflection on 2:267 tells more of it. Here it leaves a question to ask before giving: would I be glad to receive this?",
            "bn": "পরের কথাটি মান নিয়ে। কুরতুবীর তালিকা বলে, উত্তম ঋণের একটি দিক হলো বেছে বেছে খারাপ জিনিসটা বের করে না দেওয়া। দলিল আসে ২:২৬৭ থেকে: খরচ করতে গিয়ে নিকৃষ্ট জিনিসের দিকে হাত বাড়িয়ো না। তালিকা যে দোষটার নাম নেয়, তা হলো ওই বাছাই। যার কাছে শুধু পুরোনো জিনিসই আছে, সে পুরোনোটাই দিতে পারে। তালিকায় আনা আয়াতটি বলে তার কথা, যার কাছে দুটোই আছে অথচ সে খারাপটা ধরে। বাকি কথা আছে ২:২৬৭ আয়াতের আলোচনায়। এখানে দেওয়ার আগে নিজেকে একটা প্রশ্ন: এটা পেলে আমি কি খুশি হতাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Early, Hidden and Never Mentioned",
          "bn": "আগেভাগে, গোপনে, খোঁটা ছাড়া"
        },
        "p": [
          {
            "en": "Then comes timing. Give, the list says, while you still hope to live. It rests this on the Prophet's ﷺ answer about the best charity: the gift of someone healthy and tight-fisted, who has not put it off until the soul is at the throat and the wealth is already passing to others. The full wording, from al-Bukhari (1419), is in the reflection on 76:8. A loan made while the money still feels needed costs the lender something.",
            "bn": "এরপর সময়ের কথা। তালিকাটি বলে, দান করতে হবে বেঁচে থাকার আশা থাকতে থাকতেই। এর ভিত্তি শ্রেষ্ঠ সদকা নিয়ে নবী ﷺ-এর জবাব: সেই মানুষের দান, যে সুস্থ, টাকা ছাড়তে যার কষ্ট হয়, আর যে দেরি করতে করতে এমন সময়ে পৌঁছায়নি যখন প্রাণ কণ্ঠনালিতে আর সম্পদ অন্যের হাতে যেতে শুরু করেছে। পুরো ভাষা বুখারী (১৪১৯) থেকে দেওয়া আছে ৭৬:৮ আয়াতের আলোচনায়। টাকাটা এখনো দরকারি মনে হচ্ছে, এমন সময়ের ঋণে দাতার কিছু খরচ হয়।"
          },
          {
            "en": "Two items guard the gift after it leaves the hand. Hide it, for 2:271 says that if you conceal charity and give it to the poor, that is better for you. And do not remind anyone of it, for 2:264 says: do not cancel your charities with reminders and hurt. Al-Muyassar keeps this in his short gloss of our verse: spending in Allah's way, hoping for the reward from the heart, with no reminder and no hurt. The giver asks nothing back for it, neither thanks nor silence nor loyalty.",
            "bn": "দুটি কথা দানটিকে হাত ছাড়ার পরও পাহারা দেয়। প্রথমটি, তা গোপন রাখা। কারণ ২:২৭১ বলে, সদকা গোপন করে গরিবদের দিলে তা তোমাদের জন্য আরও ভালো। দ্বিতীয়টি, খোঁটা না দেওয়া। কারণ ২:২৬৪ বলে, খোঁটা আর কষ্ট দিয়ে তোমাদের সদকা নষ্ট কোরো না। মুয়াসসারও এ আয়াতের ছোট ব্যাখ্যায় কথাটি রাখেন: আল্লাহর পথে খরচ করা, অন্তর থেকে সওয়াবের আশা রেখে, খোঁটা ও কষ্ট ছাড়া। দাতা এর বদলে কিছুই চাইবে না, না কৃতজ্ঞতা, না চুপ থাকা, না আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Much Given, Counted as Little",
          "bn": "বেশি দিয়েও কম মনে করা"
        },
        "p": [
          {
            "en": "The last items look at how the giver sees the amount. He should count as little even the much that he gives, the list says, because this whole world is little. The gift should come from the wealth he loves most, and here 3:92 is cited: you will not reach piety until you spend from what you love. And it should be plentiful. For that the list brings the Prophet's ﷺ answer about which slaves are best to free, the dearest in price and most precious to their owners; al-Bukhari (2518) records it from Abu Dharr (RA), among questions about the best deeds.",
            "bn": "শেষ কথাগুলো দাতা নিজের দানের পরিমাণকে কোন চোখে দেখে, তা নিয়ে। তালিকাটি বলে, অনেক দিলেও সে যেন তা কম মনে করে, কারণ গোটা দুনিয়াটাই তো কম। দানটা হবে তার সবচেয়ে প্রিয় সম্পদ থেকে। এখানে আনা হয় ৩:৯২: তোমরা যা ভালোবাসো তা থেকে খরচ না করা পর্যন্ত নেকি পাবে না। আর তা হবে বেশি পরিমাণে। এর জন্য আনা হয় নবী ﷺ-এর সেই জবাব, কোন দাস মুক্ত করা সবচেয়ে ভালো: যার দাম সবচেয়ে বেশি, মালিকের কাছে যে সবচেয়ে মূল্যবান। বুখারী (২৫১৮) তা আবু যর (রাঃ) থেকে এনেছেন, সেরা আমল নিয়ে নানা প্রশ্নের মধ্যে।"
          },
          {
            "en": "Read as a whole, this list is not a form that somebody else fills in about us. Most of it concerns what only the giver and Allah can see: the intention, the gladness, the hoping, the choosing, the smallness of the gift in one's own eyes. It gives no one grounds to call another person's charity unfit. Nor does plentiful fix a sum. For a person with two coins, a single coin is plenty.",
            "bn": "পুরোটা মিলিয়ে দেখলে, তালিকাটি এমন কোনো ফরম নয় যা আমাদের হয়ে অন্য কেউ পূরণ করবে। এর বেশির ভাগ কথা এমন জিনিস নিয়ে, যা শুধু দাতা আর আল্লাহই দেখেন: নিয়ত, মনের খুশি, আশা, বাছাই, নিজের চোখে নিজের দানকে ছোট দেখা। অন্যের দানকে অযোগ্য বলার কোনো সুযোগ এ তালিকা কাউকে দেয় না। বেশি বলতে কোনো অঙ্কও বেঁধে দেওয়া হয়নি। যার কাছে দুটি মুদ্রা, তার জন্য একটিই অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "Repaid When Need Is Greatest",
          "bn": "সবচেয়ে অভাবের দিনে শোধ"
        },
        "p": [
          {
            "en": "Fa-yuda'ifahu lahu: so that He multiplies it for him. The verse names no figure. At-Tabari says seven hundred for each one; al-Qurtubi says from seven to seven hundred, up to whatever multiples Allah wills. He also records how the verb is recited. Ibn Kathir, the reciter, and Ibn 'Amir read it without the alif; Nafi' and the readers of Kufa and Basra read it with the alif. 'Asim, Ibn 'Amir and Ya'qub end it with a fatha, as the answer to the question, and the rest with a damma, joined to yuqridu. The reflection on 2:245 sets the readings out.",
            "bn": "ফাইউদা'ইফাহু লাহু: ফলে তিনি তার জন্য তা বহুগুণ বাড়িয়ে দেবেন। আয়াত কোনো অঙ্ক বলে না। তাবারী বলেন, প্রতি একটির বদলে ৭০০। কুরতুবী বলেন ৭ থেকে ৭০০, আর আল্লাহ যত গুণ চান তত পর্যন্ত। ক্রিয়াটি কীভাবে পড়া হয়, তা-ও তিনি জানান। কারী ইবন কাসীর ও ইবন আমির পড়েছেন আলিফ ছাড়া, নাফি' এবং কূফা ও বসরার কারীরা আলিফ সহ। আসিম, ইবন আমির ও ইয়াকুব শেষে যবর দেন, প্রশ্নের জবাব হিসেবে। বাকিরা দেন পেশ, ইউকরিদু ক্রিয়ার সঙ্গে জুড়ে। পাঠগুলো সাজানো আছে ২:২৪৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Wa lahu ajrun karim: and his is a noble reward. At-Tabari, al-Qurtubi and al-Muyassar all say it is the Garden. As-Sa'di says when the multiplying happens, and why that matters: its place is the Day of Resurrection, a day when everyone's poverty becomes plain and each person needs the least bit of good recompense. Here the lender has and the poor person lacks. On that Day every lender will be poor, and exactly then the loan comes back. The next verse, 57:12, opens on that Day.",
            "bn": "ওয়া লাহু আজরুন কারীম: আর তার জন্য থাকবে সম্মানজনক প্রতিদান। তাবারী, কুরতুবী ও মুয়াসসার তিনজনই বলেন, তা জান্নাত। বাড়িয়ে দেওয়াটা কবে হবে, আর তাতে কী আসে যায়, তা বলেন সা'দী: এর জায়গা কিয়ামতের দিন, যেদিন প্রত্যেকের অভাব প্রকাশ হয়ে পড়বে আর প্রত্যেকেরই দরকার হবে উত্তম প্রতিদানের সামান্যতম অংশটুকুও। এখানে ঋণদাতার আছে, গরিবের নেই। সেদিন প্রত্যেক ঋণদাতাই হবে অভাবী, আর ঋণটা ফিরে আসবে ঠিক তখনই। পরের আয়াত ৫৭:১২ শুরু হয় সেই দিনের কথা দিয়ে।"
          },
          {
            "en": "Ibn Kathir closes his note here with a report from Ibn Mas'ud (RA), through Ibn Abi Hatim: when this verse came down, Abu d-Dahdah (RA) gave away a garden of palms. Ibn Kathir gives no grading, so it is only mentioned, as in the reflections on 2:245 and 64:17. The verse's own question still has no name in it. A meal, a debt quietly forgiven or a word of praise, offered for His face today, could be a reply.",
            "bn": "ইবন কাসীর এখানে তাঁর আলোচনা শেষ করেন ইবন আবী হাতিমের সূত্রে ইবন মাসউদ (রাঃ)-এর একটি বর্ণনা দিয়ে: এ আয়াত নাযিল হলে আবুদ দাহদাহ (রাঃ) তাঁর খেজুরবাগান দান করে দেন। ইবন কাসীর এর মান জানাননি। তাই ২:২৪৫ ও ৬৪:১৭ আয়াতের আলোচনার মতো এখানেও তার শুধু উল্লেখ রইল। আয়াতটির নিজের প্রশ্নে এখনো কারও নাম বসানো নেই। আজ শুধু তাঁর জন্য এক বেলার খাবার, চুপচাপ মাফ করে দেওয়া একটা পাওনা, কিংবা প্রশংসার একটি কথা, তা-ও হতে পারে একটি জবাব।"
          }
        ]
      }
    ]
  },
  "57:12": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Goodly Loan",
          "bn": "উত্তম ঋণের ঠিক পরে"
        },
        "p": [
          {
            "en": "Yawma tara al-mu'minina wa al-mu'minat: on the Day you see the believing men and the believing women. The verse comes straight after 57:11, which asks who will lend Allah a goodly loan, and promises that He will multiply it and that the lender will have a noble reward. Ibn Kathir opens his comment by calling the people of this verse the believers who give in charity, so he reads the light as belonging to those just urged to spend. The verse does not open a new subject. It shows the reward of the previous verse arriving.",
            "bn": "ইয়াওমা তারাল মু'মিনীনা ওয়াল মু'মিনাত: যেদিন তুমি দেখবে মু'মিন পুরুষ ও মু'মিন নারীদের। আয়াতটি এসেছে ৫৭:১১-এর ঠিক পরে। সেখানে প্রশ্ন ছিল, কে আল্লাহকে উত্তম ঋণ দেবে? সঙ্গে প্রতিশ্রুতি ছিল, তিনি তা বহুগুণ বাড়িয়ে দেবেন, আর ঋণদাতা পাবে সম্মানজনক প্রতিদান। ইবন কাসীর তাঁর ব্যাখ্যার শুরুতেই এ আয়াতের মানুষদের বলেন দানশীল মু'মিন। অর্থাৎ তাঁর পাঠে এ আলো তাদেরই, যাদের একটু আগে খরচ করতে ডাকা হয়েছে। নতুন কোনো প্রসঙ্গ এখানে শুরু হচ্ছে না। আগের আয়াতের প্রতিদান কীভাবে এসে পৌঁছায়, আয়াতটি তা-ই দেখায়।"
          },
          {
            "en": "The commentators differ over what the word yawm, the Day, hangs on, and the difference shapes the reading. Al-Qurtubi makes it depend on and he will have a noble reward at the end of 57:11, with words understood: a noble reward on the Day you see the believers. At-Tabari attaches it instead to 57:10, wa kullan wa'ada-llahu al-husna, and to each Allah has promised the best. On either reading the Day is when spending is repaid. The verse also names believing women beside believing men, as 57:18 will name the women who give beside the men who give.",
            "bn": "ইয়াওম, অর্থাৎ 'দিন' শব্দটি কোন কথার সঙ্গে বাঁধা, তা নিয়ে তাফসীরকারদের মত আলাদা, আর এ পার্থক্য পাঠটাকেই বদলে দেয়। কুরতুবীর মতে এটি ৫৭:১১-এর শেষ অংশ 'আর তার জন্য আছে সম্মানজনক প্রতিদান'-এর উপর নির্ভরশীল। মাঝখানে কিছু কথা ঊহ্য: সম্মানজনক প্রতিদান সেদিন, যেদিন তুমি মু'মিনদের দেখবে। তাবারী একে জুড়ে দেন ৫৭:১০-এর সঙ্গে: ওয়া কুল্লান ওয়াআদাল্লাহুল হুসনা, আল্লাহ সবাইকেই কল্যাণের প্রতিশ্রুতি দিয়েছেন। যে পাঠই ধরা হোক, এ দিন খরচের প্রতিদান মেটানোর দিন। লক্ষ করুন, আয়াতটি মু'মিন পুরুষদের পাশে মু'মিন নারীদের নামও নেয়। ৫৭:১৮ আয়াতেও দানশীল পুরুষদের পাশে দানশীল নারীদের নাম আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mountain Down to a Thumb",
          "bn": "পাহাড় থেকে বুড়ো আঙুল"
        },
        "p": [
          {
            "en": "Ibn Kathir explains that their light runs before them in the plains of the Resurrection according to their deeds, and quotes 'Abd Allah ibn Mas'ud (RA) on the phrase: according to their deeds they pass over the Sirat; some have a light like a mountain, some like a date palm, some like a man standing, and the least of them in light has his light on his thumb, now flaring up, now going out. Ibn Kathir says Ibn Abi Hatim and Ibn Jarir report it. These are Ibn Mas'ud's own words; no commentary traces them to the Prophet ﷺ.",
            "bn": "ইবন কাসীর বলেন, কিয়ামতের ময়দানে তাদের আলো তাদের সামনে ছুটবে তাদের আমল অনুযায়ী। এ অংশের ব্যাখ্যায় তিনি আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কথা উদ্ধৃত করেন: নিজ নিজ আমলের মাপে তারা সিরাত পার হবে। কারও আলো হবে পাহাড়ের মতো, কারও খেজুর গাছের মতো, কারও দাঁড়ানো মানুষের সমান। আলোয় যে সবার নিচে, তার আলো থাকবে তার বুড়ো আঙুলে, একবার জ্বলে উঠবে, একবার নিভে যাবে। ইবন কাসীর জানান, ইবন আবী হাতিম ও ইবন জারীর এটি বর্ণনা করেছেন। কথাগুলো ইবন মাসউদের নিজের। কোনো তাফসীর এগুলোকে নবী ﷺ-এর বাণী বলে উল্লেখ করেনি।"
          },
          {
            "en": "The other commentaries carry the same report in shorter forms. At-Tabari gives it through Qays ibn Sakan from 'Abd Allah: they are given their light in measure with their deeds, one like a date palm, one like a standing man, and the least on his thumb, put out at one moment and lit at another. The mountain is not in his wording, nor in al-Qurtubi's or al-Baghawi's, and al-Qurtubi puts the least light on the big toe. The Muyassar folds the idea into its paraphrase, in measure with their deeds; as-Sa'di writes, each according to his faith.",
            "bn": "অন্য তাফসীরগুলোতেও একই বর্ণনা আছে, তবে ছোট আকারে। তাবারী এটি এনেছেন কায়স ইবন সাকানের সূত্রে, আবদুল্লাহ থেকে: আমলের পরিমাণ অনুযায়ী তাদের আলো দেওয়া হবে। কারও আলো খেজুর গাছের মতো, কারও দাঁড়ানো মানুষের মতো, আর সবচেয়ে কম যার, তার আলো বুড়ো আঙুলে, একবার নেভে, একবার জ্বলে। তাবারীর ভাষ্যে পাহাড়ের কথা নেই, কুরতুবী আর বাগাভীর ভাষ্যেও নেই। কুরতুবী সবচেয়ে কম আলোটুকু রাখেন পায়ের বুড়ো আঙুলে। মুয়াসসার পুরো ভাবটা এক কথায় বলে দেয়: আমলের পরিমাণ অনুযায়ী। আর সা'দী লেখেন: প্রত্যেকে নিজ নিজ ঈমানের মাপে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Madinah to Aden",
          "bn": "মদীনা থেকে আদন পর্যন্ত"
        },
        "p": [
          {
            "en": "Four of the commentaries bring a report from Qatada that opens dhukira lana, it was mentioned to us, that the Prophet of Allah ﷺ used to say: among the believers is one whose light shines from Madinah to Aden Abyan and San'a, and less than that, until among the believers is one whose light lights only the place of his feet. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi all give it. Qatada does not say who mentioned it to him, and none of the commentaries grades it, so it stands here as what they report, not as a confirmed saying.",
            "bn": "চারটি তাফসীর কাতাদার একটি বর্ণনা আনে, যা শুরু হয় 'যুকিরা লানা' দিয়ে, অর্থাৎ আমাদের কাছে বলা হয়েছে যে আল্লাহর নবী ﷺ বলতেন: মু'মিনদের কারও আলো মদীনা থেকে আদন আবইয়ান ও সানআ পর্যন্ত আলোকিত করবে, কারও তার চেয়ে কম। শেষে এমন মু'মিনও থাকবে, যার আলো কেবল তার দুই পা রাখার জায়গাটুকু আলোকিত করবে। তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী সবাই এটি এনেছেন। কিন্তু কে তাঁকে কথাটা বলেছিল, কাতাদা তা জানাননি, আর কোনো তাফসীরেও এর মান যাচাই করা নেই। তাই এখানে এটিকে তাফসীরকারদের বর্ণনা হিসেবেই রাখা হলো, প্রমাণিত হাদিস হিসেবে নয়।"
          },
          {
            "en": "Ibn Kathir adds a saying of Junada ibn Abi Umayya, through Mujahid: you are written down with Allah by your names, your marks, your features, your private talk and your gatherings, and on the Day of Resurrection it will be said: so-and-so, this is your light; so-and-so, you have no light. Then he recited this verse. Whatever the distances, the reports agree on one thing: the light is personal. It is not a lamp hung over the crowd. Each person is seen, called by name, and given the light that matches what was written.",
            "bn": "ইবন কাসীর এর সঙ্গে যোগ করেন জুনাদা ইবন আবী উমাইয়ার একটি কথা, মুজাহিদের সূত্রে: আল্লাহর কাছে তোমাদের লিখে রাখা আছে তোমাদের নাম, চিহ্ন, চেহারা-সুরত, গোপন আলাপ আর বৈঠকসহ। কিয়ামতের দিন বলা হবে: অমুক, এই তোমার আলো। অমুক, তোমার কোনো আলো নেই। তারপর তিনি এ আয়াতটি তিলাওয়াত করেন। দূরত্বের হিসাব যেমনই হোক, বর্ণনাগুলো একটি কথায় একমত: আলোটা একান্ত ব্যক্তিগত। ভিড়ের মাথার উপর ঝোলানো কোনো বাতি নয়। প্রত্যেককে আলাদা করে দেখা হয়, নাম ধরে ডাকা হয়, আর যা লেখা আছে তার মাপেই তাকে আলো দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Brightness, or Guidance Itself?",
          "bn": "ঔজ্জ্বল্য, নাকি হিদায়াত?"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying the people of interpretation differ over this phrase. One group reads it plainly: their light shines before them and on their right; he gives this from Qatada and from Ibn Mas'ud. Another group, through ad-Dahhak, takes the light as their faith and guidance and on their right as their books, citing whoever is given his book in his right hand. Ibn Kathir carries ad-Dahhak's reading of the right hand with 17:71. Al-Qurtubi records ad-Dahhak's view, notes that at-Tabari chose it, and adds an unnamed third: the light is the Qur'an.",
            "bn": "তাবারী শুরুতেই বলেন, এ অংশের ব্যাখ্যায় তাফসীরকারদের মধ্যে মতভেদ আছে। একদল সোজা অর্থ নেন: তাদের আলো তাদের সামনে ও ডানে জ্বলবে। এ মত তিনি এনেছেন কাতাদা ও ইবন মাসউদ থেকে। আরেক দল দাহহাকের সূত্রে বলেন, আলো মানে তাদের ঈমান ও হিদায়াত, আর 'ডানে' মানে তাদের আমলনামা। প্রমাণ হিসেবে তাঁরা আনেন সেই আয়াত, যাকে তার আমলনামা ডান হাতে দেওয়া হবে। ইবন কাসীরও দাহহাকের এ ব্যাখ্যা আনেন ১৭:৭১ আয়াতের সঙ্গে মিলিয়ে। কুরতুবী দাহহাকের মত উল্লেখ করে জানান, তাবারী এটিকেই বেছে নিয়েছেন। সঙ্গে তিনি নাম ছাড়া তৃতীয় একটি মতও আনেন: আলো মানে কুরআন।"
          },
          {
            "en": "At-Tabari gives his reason as a piece of logic. If ordinary brightness were meant, the verse would not single out the front and the right and leave out the left, because the light the believers are given in the next life lights everything around them. Naming two sides shows that something other than brightness is meant, though they are not without brightness. So he paraphrases: the reward of their faith and righteous deeds goes before them, and in their right hands their books of deeds fly. Yas'a, he says, means it moves on. On his reading a life's record walks ahead of its owner.",
            "bn": "তাবারী তাঁর কারণটা দেন যুক্তি দিয়ে। সাধারণ ঔজ্জ্বল্য বোঝানো হলে আয়াত বাঁ দিক বাদ দিয়ে শুধু সামনে আর ডানের কথা বলত না। কারণ আখিরাতে মু'মিনরা যে আলো পাবে, তা তাদের চারপাশের সবকিছু আলোকিত করবে। দুটি দিক আলাদা করে বলায় বোঝা যায়, এখানে ঔজ্জ্বল্যের বাইরে অন্য কিছু উদ্দেশ্য, যদিও আলো থেকে তারা বঞ্চিত নয়। তাই তাঁর ব্যাখ্যা দাঁড়ায় এমন: তাদের ঈমান আর নেক আমলের প্রতিদান তাদের সামনে এগিয়ে চলবে, আর তাদের ডান হাতে উড়ে আসবে আমলনামা। ইয়াস'আ শব্দের অর্থ তিনি করেন, এগিয়ে যায়। তাঁর পাঠে একটা গোটা জীবনের হিসাব মানুষের আগে আগে হাঁটে।"
          },
          {
            "en": "Al-Qurtubi keeps the plain reading beside at-Tabari's. He reports from al-Hasan that the light moves on the Sirat and is the brightness they walk in, and from Muqatil that it is there to lead them to Paradise. Al-Baghawi also sets it on the Sirat and calls it their guide to Paradise. So the commentaries hold two answers, and they are kept here as two: a light that shines, in Ibn Mas'ud, Qatada, al-Hasan and al-Baghawi; and guidance with written records, in ad-Dahhak, as at-Tabari prefers him.",
            "bn": "কুরতুবী তাবারীর পাঠের পাশাপাশি সরল অর্থটাও রেখে দেন। হাসান থেকে তিনি বর্ণনা করেন, এ আলো সিরাতের উপর এগিয়ে চলে, এটাই সেই ঔজ্জ্বল্য যার মধ্য দিয়ে তারা হাঁটে। মুকাতিল থেকে বর্ণনা করেন, এ আলো তাদের জান্নাতের পথ দেখাবে। বাগাভীও আলোটাকে সিরাতের উপর রাখেন এবং বলেন, এটাই জান্নাতের দিকে তাদের পথপ্রদর্শক। তাহলে তাফসীরগুলোতে দুটি উত্তর পাওয়া যায়, আর এখানে সে দুটোকে আলাদাই রাখা হলো। একটি হলো সত্যিকারের জ্বলন্ত আলো, যা ইবন মাসউদ, কাতাদা, হাসান ও বাগাভীর কথা। অন্যটি হিদায়াত ও লিখিত আমলনামা, যা দাহহাকের কথা, আর তাবারী এটিকেই অগ্রাধিকার দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Hand, or Beside It?",
          "bn": "ডান হাতে, নাকি ডান পাশে?"
        },
        "p": [
          {
            "en": "Wa bi-aymanihim, and on their right, turns on one small letter, bi. Al-Qurtubi reports two meanings for it from al-Farra': in, so the sense is in their right hands, or from, so the sense is at their right side. At-Tabari takes it as in, and reports that a grammarian of Basra read it as upon their right. Al-Baghawi writes on their right, then adds that some said all their sides are meant, the part named for the whole. Ibn Kathir, from ad-Dahhak, reads it as their books held in their right hands.",
            "bn": "ওয়া বিআইমানিহিম, আর তাদের ডানে। পুরো অর্থটা ঘোরে একটি ছোট্ট হরফকে ঘিরে: বা। কুরতুবী ফাররা থেকে এর দুটি অর্থ বর্ণনা করেন। একটি হলো 'মধ্যে', তখন অর্থ দাঁড়ায় তাদের ডান হাতে। অন্যটি 'দিক থেকে', তখন অর্থ তাদের ডান পাশে। তাবারী প্রথম অর্থটি নেন, আর জানান যে বসরার এক ব্যাকরণবিদ পড়েছেন 'তাদের ডানের উপর'। বাগাভী লেখেন, তাদের ডান দিকে। তারপর যোগ করেন, কেউ কেউ বলেছেন সব দিকই উদ্দেশ্য, অংশের নাম নিয়ে পুরোটা বোঝানো হয়েছে। ইবন কাসীর দাহহাক থেকে বলেন, এর মানে ডান হাতে ধরা তাদের আমলনামা।"
          },
          {
            "en": "The choice even touches recitation. Al-Qurtubi notes that if bi means in, with the books in their hands, one may pause after bayna aydihim, before them; if it means from, one does not pause there, since both phrases describe the one light. He also records a different reading: Sahl ibn Sa'd as-Sa'idi and Abu Haywa read wa bi-imanihim, with a kasra under the alif, meaning the faith that is the opposite of disbelief. On that reading the light runs before them and with their faith.",
            "bn": "এ বাছাইয়ের প্রভাব তিলাওয়াতেও পড়ে। কুরতুবী বলেন, বা যদি 'মধ্যে' অর্থে হয়, অর্থাৎ আমলনামা তাদের হাতে, তবে বাইনা আইদীহিম, 'তাদের সামনে' বলে থামা যায়। আর যদি 'দিক থেকে' অর্থে হয়, তবে সেখানে থামা যাবে না, কারণ দুটো অংশ মিলে একই আলোর বর্ণনা দিচ্ছে। তিনি ভিন্ন একটি কিরাআতও উল্লেখ করেন। সাহল ইবন সা'দ সাঈদী ও আবু হাইওয়া পড়েছেন ওয়া বিঈমানিহিম, আলিফের নিচে যের দিয়ে। এখানে ঈমান মানে কুফরের বিপরীত সেই ঈমান। এ পাঠে আলো ছুটবে তাদের সামনে, আর তাদের ঈমানের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Sun Is Folded",
          "bn": "সূর্য যখন গুটিয়ে নেওয়া হবে"
        },
        "p": [
          {
            "en": "As-Sa'di fills in the scene. On the Day of Resurrection the sun is folded up, the moon is eclipsed, people are in darkness, and the Sirat is set up over Hell. Then you see the believing men and women, their light before them and on their right, walking with their faith and their light through that terrible, hard standing, each according to his faith. The Muyassar also places the light on the Sirat, and al-Hasan's remark in Ibn Kathir is two words: on the Sirat. The light matters because everyone else is in the dark.",
            "bn": "সা'দী দৃশ্যটা পূর্ণ করে দেন। কিয়ামতের দিন সূর্যকে গুটিয়ে নেওয়া হবে, চাঁদ হারাবে তার আলো, মানুষ পড়ে থাকবে অন্ধকারে, আর জাহান্নামের উপর স্থাপন করা হবে সিরাত। তখনই তুমি দেখবে মু'মিন পুরুষ ও নারীদের, তাদের সামনে ও ডানে তাদের আলো। সেই ভয়ংকর কঠিন অবস্থানে তারা হাঁটবে নিজেদের ঈমান আর আলো নিয়ে, প্রত্যেকে নিজ ঈমানের মাপে। মুয়াসসারও আলোটাকে রাখে সিরাতের উপর। ইবন কাসীরের উদ্ধৃতিতে হাসানের মন্তব্য মাত্র দুই শব্দের: সিরাতের উপর। চারপাশের সবাই যখন অন্ধকারে, তখনই এ আলোর আসল দাম।"
          },
          {
            "en": "Sahih Muslim (191) records a long account from Jabir ibn 'Abd Allah (RA), given when he was asked about the arrival on the Day of Resurrection. Part of it reads: 'and every person, whether a hypocrite or a believer, would be endowed with a light, and there would be spikes and hooks on the bridge of the Hell, which would catch hold of those whom Allah willed. Then the light of the hypocrites would be extinguished, and the believers would secure salvation.' In this narration Jabir is the speaker; the text does not attribute these words to the Prophet ﷺ, and it is not attached to this verse.",
            "bn": "সহীহ মুসলিম (১৯১) জাবির ইবন আবদুল্লাহ (রাঃ)-এর একটি দীর্ঘ বর্ণনা এনেছে। কিয়ামতের দিন উপস্থিত হওয়া নিয়ে তাঁকে প্রশ্ন করা হলে তিনি এ বিবরণ দেন। তার একটি অংশ এই: 'প্রত্যেক মানুষকে, মুনাফিক হোক বা মু'মিন, একটি আলো দেওয়া হবে। জাহান্নামের সেতুর উপর থাকবে কাঁটা আর আংটা, আল্লাহ যাকে চান সেগুলো তাকে আটকে ধরবে। তারপর মুনাফিকদের আলো নিভে যাবে, আর মু'মিনরা মুক্তি পাবে।' এ বর্ণনায় বক্তা জাবির নিজে। পাঠে কথাগুলো নবী ﷺ-এর দিকে সম্পৃক্ত করা হয়নি, আর এটি এ আয়াতের সঙ্গেও যুক্ত নয়।"
          },
          {
            "en": "Whether the hypocrites receive any light at the start is itself disputed. Ma'arif al-Qur'an sets a report from Abu Umamah, through Ibn Abi Hatim, in which they receive none, beside one from Ibn 'Abbas in at-Tabarani in which they receive it and lose it at the bridge. That scene belongs to 57:13 and to the prayer of 66:8, and it is not retold here. It describes the Day, and it licenses nothing against any living person.",
            "bn": "শুরুতে মুনাফিকরা আদৌ কোনো আলো পাবে কি না, সেটাও মতভেদের বিষয়। মাআরিফুল কুরআন ইবন আবী হাতিমের সূত্রে আবু উমামার একটি বর্ণনা আনে, যাতে তারা কোনো আলোই পায় না। তার পাশে রাখে তাবারানীতে ইবন আব্বাসের একটি বর্ণনা, যাতে তারা আলো পায় এবং সেতুর কাছে গিয়ে হারায়। সে দৃশ্যের জায়গা ৫৭:১৩ আয়াত আর ৬৬:৮-এর দোয়া, তাই এখানে তা আবার বলা হলো না। এ বর্ণনা সেই দিনের ছবি। জীবিত কোনো মানুষের বিরুদ্ধে কিছু বলার অনুমতি এটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News, Spoken to Them",
          "bn": "সুসংবাদ, সরাসরি তাদের শোনানো"
        },
        "p": [
          {
            "en": "Bushrakum al-yawm: your good news today. The verse turns from describing the believers to speaking to them. At-Tabari and Ibn Kathir supply it will be said to them; al-Baghawi names the speakers as the angels. At-Tabari spells it out: your good news today, O believers, is gardens beneath which rivers flow, so rejoice in it. Al-Qurtubi notes a gap in the grammar: good news is an event and a garden is a thing, so one cannot simply be the other. A word must be understood, and he supplies it: entry into gardens. The Muyassar says the same.",
            "bn": "বুশরাকুমুল ইয়াওম: আজ তোমাদের সুসংবাদ। এখানে এসে আয়াতটি মু'মিনদের বর্ণনা থেকে সরে সরাসরি তাদের সঙ্গে কথা বলে। তাবারী ও ইবন কাসীর ঊহ্য কথাটা জুড়ে দেন: তাদের বলা হবে। বাগাভী বক্তাদের নামও বলেন: ফেরেশতারা। তাবারী খুলে বলেন: হে মু'মিনরা, আজ তোমাদের যে সুসংবাদ দেওয়া হচ্ছে, তা হলো এমন জান্নাত যার নিচ দিয়ে নদী বয়ে চলে, অতএব আনন্দিত হও। কুরতুবী ব্যাকরণের একটা ফাঁক ধরিয়ে দেন। সুসংবাদ একটা ঘটনা, আর জান্নাত একটা বস্তু, তাই একটাকে সরাসরি অন্যটা বলা যায় না। মাঝে একটি শব্দ ঊহ্য ধরতে হয়, আর তিনি সেটা বসান: জান্নাতে প্রবেশ। মুয়াসসারও একই কথা বলে।"
          },
          {
            "en": "On the rivers, al-Qurtubi says rivers of milk, water, wine and honey run beneath their dwellings; the Muyassar puts them beneath the palaces and trees of gardens it calls wide. Khalidina fiha, abiding in them: at-Tabari glosses it as staying there, never moving out of them or shifting elsewhere. Then dhalika huwa al-fawzu al-'azim. At-Tabari explains that their abiding in the gardens is the great success they had been seeking, after being saved from Allah's punishment. As-Sa'di simply exclaims: how sweet this good news is to their hearts, now that every wish is met and every fear is gone.",
            "bn": "নদীগুলোর ব্যাপারে কুরতুবী বলেন, তাদের বাসস্থানের নিচ দিয়ে বয়ে চলবে দুধ, পানি, শরাব আর মধুর নদী। মুয়াসসার জান্নাতগুলোকে বলে প্রশস্ত, আর নদীগুলো রাখে সেখানকার প্রাসাদ ও গাছপালার নিচে। খালিদীনা ফীহা, সেখানে তারা চিরকাল থাকবে। তাবারীর ব্যাখ্যায়, তারা সেখানেই থাকবে, কখনো বেরিয়ে যাবে না, অন্য কোথাও সরেও যাবে না। তারপর যালিকা হুওয়াল ফাওযুল আযীম। তাবারী বলেন, আল্লাহর শাস্তি থেকে মুক্তির পর জান্নাতে এই চিরস্থায়ী বাস, এটাই সেই মহা সাফল্য যা তারা খুঁজছিল। আর সা'দী শুধু বিস্ময়ে বলে ওঠেন: তাদের অন্তরের কাছে এ সুসংবাদ কতই না মধুর! চাওয়ার সব পাওয়া হয়ে গেছে, ভয়ের সবকিছু দূরে সরে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamps Lit Before That Day",
          "bn": "সেদিনের আগেই জ্বালানো প্রদীপ"
        },
        "p": [
          {
            "en": "None of the commentaries attaches a sound hadith to this verse itself. Ma'arif al-Qur'an, following Tafsir Mazhari, does gather sayings about what brings light or darkness on that Day, and two of them can be checked in the collections. Abu Dawud (561) records from Buraydah (RA) that the Prophet ﷺ said: 'Give good tidings to those who walk to the mosques in darkness for having a perfect light on the Day of Judgment.' At-Tirmidhi (223) records it too and calls it gharib through this route. Neither is a comment on 57:12; both speak of light on the same Day.",
            "bn": "কোনো তাফসীরই এ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদিস যুক্ত করেনি। তবে মাআরিফুল কুরআন তাফসীরে মাযহারী অনুসরণ করে এমন কিছু বাণী একত্র করেছে, যেগুলো সেদিনের আলো আর অন্ধকারের কারণ নিয়ে কথা বলে। তার দুটি হাদিসগ্রন্থে মিলিয়ে দেখা যায়। আবু দাউদ (৫৬১) বুরাইদা (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: 'যারা অন্ধকারে হেঁটে মসজিদে যায়, তাদের কিয়ামতের দিনের পূর্ণ আলোর সুসংবাদ দাও।' তিরমিযীও (২২৩) এটি এনেছেন এবং বলেছেন, এই সূত্রে হাদিসটি গারীব। কোনোটিই ৫৭:১২-এর ব্যাখ্যা নয়। দুটোই সেই একই দিনের আলোর কথা বলে।"
          },
          {
            "en": "Al-Bukhari (2447) records from Ibn 'Umar (RA) that the Prophet ﷺ said: 'Oppression will be a darkness on the Day of Resurrection.' This too is a general narration, not attached to the verse. Set beside Ibn Mas'ud's scale, the two sayings mark both ends: walking to prayer in the dark is answered with light, and wronging people is answered with darkness. The verse itself sits in a passage about spending, and Ibn Kathir names its people as those who give. The light of that Day is not handed out at the bridge. It is lit here, by what a person does with prayer, with wealth and with other people.",
            "bn": "বুখারী (২৪৪৭) ইবন উমর (রাঃ) থেকে বর্ণনা করেছেন, নবী ﷺ বলেছেন: 'যুলুম কিয়ামতের দিন অন্ধকার হয়ে দেখা দেবে।' এটিও সাধারণ বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। ইবন মাসউদের সেই মাপকাঠির পাশে রাখলে বাণী দুটি দুই প্রান্ত দেখিয়ে দেয়। অন্ধকারে নামাজে হেঁটে যাওয়ার জবাব আলো, আর মানুষের উপর যুলুমের জবাব অন্ধকার। আয়াতটিও বসে আছে খরচ করার আলোচনার মাঝে, আর ইবন কাসীর এর মানুষদের বলেন দানশীল। সেদিনের আলো সেতুর মুখে বিলি করা হয় না। এখানেই তা জ্বালানো হয়, নামাজ দিয়ে, সম্পদ দিয়ে, আর মানুষের সঙ্গে আচরণ দিয়ে।"
          }
        ]
      }
    ]
  },
  "57:13": {
    "sections": [
      {
        "h": {
          "en": "The Same Day, Another Voice",
          "bn": "একই দিন, অন্য পাশের কণ্ঠ"
        },
        "p": [
          {
            "en": "Yawma yaqulu al-munafiquna wa al-munafiqatu li-lladhina amanu: the Day the hypocrite men and hypocrite women will say to those who believed. 57:12 has just shown believing men and women with their light running ahead of them. This verse stays on that Day and names a second company, again men and women both, a pairing found also in 9:67, 9:68, 33:73 and 48:6. The Muyassar places the words on the Sirat, the bridge. Here nobody describes the hypocrites. They speak for themselves, and what they say is a request.",
            "bn": "ইয়াওমা ইয়াকূলুল মুনাফিকূনা ওয়াল মুনাফিকাতু লিল্লাযীনা আমানূ: যেদিন মুনাফিক পুরুষ ও মুনাফিক নারীরা মু'মিনদের বলবে। একটু আগে ৫৭:১২ আয়াতে দেখা গেছে মু'মিন পুরুষ ও নারীদের, তাদের আলো ছুটছে তাদের আগে আগে। এ আয়াতও সেই দিনেরই কথা, তবে দলটা ভিন্ন। এখানেও পুরুষ আর নারী, দুয়েরই নাম আছে। এভাবে জোড়া বেঁধে মুনাফিকদের নাম এসেছে ৯:৬৭, ৯:৬৮, ৩৩:৭৩ ও ৪৮:৬ আয়াতেও। মুয়াসসার বলে, কথাগুলো তারা বলবে সিরাতের উপর, অর্থাৎ সেই সেতুতে। এখানে অন্য কেউ মুনাফিকদের বর্ণনা দিচ্ছে না। কথা বলছে তারা নিজেরাই, আর তাদের কথাটা একটা অনুরোধ।"
          },
          {
            "en": "At-Tabari ties the opening word, the Day, to the end of 57:12: that is the great success, on the Day the hypocrites say this. Al-Qurtubi reads it the same way and records another view, that it restates the Day with which 57:12 began. Ibn Kathir fills in the setting: Allah is telling of the open plains of the Resurrection, with their alarming terrors and mighty quakes, where none will be saved but those who believed in Allah and His Messenger, did what He commanded and left what He forbade.",
            "bn": "শুরুর 'দিন' শব্দটিকে তাবারী বাঁধেন ৫৭:১২-এর শেষ কথার সঙ্গে: সেটাই মহা সাফল্য, যেদিন মুনাফিকরা এ কথা বলবে। কুরতুবীও এভাবেই পড়েন। সঙ্গে আরেকটি মতও জানান, ৫৭:১২ যে দিনের কথা দিয়ে শুরু হয়েছিল, এখানে সেই দিনটিই আবার বলা হচ্ছে। দৃশ্যের পটভূমি পাওয়া যায় ইবন কাসীরের কাছে। কিয়ামতের খোলা ময়দানে যা ঘটবে, আল্লাহ এখানে তার খবর দিচ্ছেন: অস্থির করে দেওয়া বিভীষিকা, প্রচণ্ড কম্পন। সেদিন মুক্তি পাবে কেবল তারা, যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে, তাঁর আদেশ মেনেছে আর তাঁর নিষেধ থেকে দূরে থেকেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wait, or Give Us Time",
          "bn": "দাঁড়াও, নাকি সময় দাও"
        },
        "p": [
          {
            "en": "Their first word has been recited in two ways. At-Tabari reports that most reciters of Madinah and Basra, and some of Kufa, read unzuruna with a joined alif: wait for us. Most of the Kufans read anziruna with a cut alif: give us time. Al-Baghawi and al-Qurtubi name Hamzah among those who read it so. At-Tabari prefers the first: it is how the Arabs are known to ask someone to wait, and delay has no meaning in this place. The same verb in the sense of waiting is discussed at 38:15.",
            "bn": "তাদের মুখের প্রথম শব্দটি দুইভাবে তিলাওয়াত হয়েছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ ক্বারী আর কুফার কেউ কেউ পড়েছেন উনযুরূনা, মিলিয়ে পড়া আলিফে। অর্থ, আমাদের জন্য অপেক্ষা করো। কুফার অধিকাংশ ক্বারী পড়েছেন আনযিরূনা, আলাদা করে উচ্চারিত আলিফে। অর্থ, আমাদের সময় দাও। যাঁরা এভাবে পড়েছেন, তাঁদের মধ্যে বাগাভী ও কুরতুবী হামযার নাম নেন। তাবারীর পছন্দ প্রথম পাঠ, কারণ কাউকে অপেক্ষা করতে বলার জন্য আরবদের পরিচিত ভাষা এটাই। আর তাঁর মতে এ জায়গায় দেরি চাওয়ার কোনো অর্থ হয় না। একই ক্রিয়া যেখানে অপেক্ষা অর্থে এসেছে, সে আলোচনা আছে ৩৮:১৫-এর লেখায়।"
          },
          {
            "en": "He also reports that al-Farra' let the second reading carry the first meaning, since the Arabs say anzirni when they want someone to wait a little. The proof is a line of the poet 'Amr ibn Kulthum, who tells his listener not to rush at him but to give him a moment and hear the certain truth. That is a plea to be heard, al-Farra' explains, not to postpone. As-Sa'di takes the word as give us time, so that we may get from your light something to walk by and be saved from the punishment.",
            "bn": "তাবারী আরও জানান, ফাররার মতে দুটি পাঠের দ্বিতীয়টিতেও প্রথম অর্থটা আসতে পারে, কারণ আরবরা 'আনযিরনী' বলে একটু অপেক্ষা করার কথাও বোঝায়। প্রমাণ কবি আমর ইবন কুলসুমের একটি পঙ্‌ক্তি। কবি সেখানে শ্রোতাকে বলছেন, আমার উপর তাড়াহুড়ো কোরো না, একটু সময় দাও, নিশ্চিত সত্যটা তোমাকে জানাই। ফাররার ব্যাখ্যায় এ হলো কথা শোনার আবদার, কোনো কিছু পিছিয়ে দেওয়ার নয়। সা'দী শব্দটির অর্থ ধরেন সময় দেওয়া: আমাদের একটু সময় দাও, তোমাদের আলো থেকে এতটুকু নিই যা দিয়ে হাঁটতে পারি, যেন আযাব থেকে বাঁচি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flame From Another's Fire",
          "bn": "অন্যের আগুন থেকে একটু শিখা"
        },
        "p": [
          {
            "en": "Naqtabis min nurikum: that we may take some of your light. At-Tabari explains the verb as lighting one's lamp from it, and adds that a qabas is a flame. Al-Qurtubi and al-Baghawi say: that we may get light from yours. A qabas is also what Musa (AS) hoped to bring back from the fire he saw, in 20:10 and 27:7. A fire can light another and lose nothing by it, so the request sounds small: only stand still, and let a flame be taken.",
            "bn": "নাকতাবিস মিন নূরিকুম: তোমাদের আলো থেকে আমরা একটু নিই। তাবারী ক্রিয়াটির অর্থ করেন, তোমাদের আলো দিয়ে আমাদের বাতি জ্বালাই। সঙ্গে জানিয়ে দেন, কাবাস মানে আগুনের শিখা। কুরতুবী ও বাগাভী বলেন, তোমাদের আলো থেকে আমরাও আলো পাই। মূসা (আঃ) দূরে আগুন দেখে সেখান থেকে যা আনার আশা করেছিলেন, ২০:১০ ও ২৭:৭ আয়াতে তার নামও কাবাস। এক আগুন থেকে আরেক আগুন জ্বালালে প্রথমটার কিছু কমে না। তাই আবদারটা খুব ছোট শোনায়: শুধু একটু দাঁড়াও, একটা শিখা নিতে দাও।"
          },
          {
            "en": "At-Tabari paraphrases the answer: go back the way you came and look for a light for yourselves there, for you have no way to borrow from ours. Al-Baghawi says almost the same. Both he and al-Qurtubi note that the believers' light is given in measure with their deeds, and a deed, unlike a flame, cannot be lent.",
            "bn": "তাবারীর ভাষ্যে জবাবটা এমন: যেদিক থেকে এসেছ সেদিকে ফিরে গিয়ে নিজেদের জন্য আলো খোঁজো, আমাদের আলো থেকে নেওয়ার কোনো পথ তোমাদের নেই। বাগাভীও প্রায় একই কথা বলেন। তিনি ও কুরতুবী দুজনেই বলেন, মু'মিনদের এ আলো দেওয়া হয় তাদের আমলের পরিমাণে। আর আমল তো আগুনের শিখা নয় যে কাউকে ধার দেওয়া যাবে।"
          },
          {
            "en": "Ibn Kathir brings a funeral address that uses another picture. At a burial by the gate of Damascus, Abu Umamah al-Bahili (RA) told the people that they were living where shares of good and bad deeds are taken, that they would soon move to the grave, and from there to the stations of the Resurrection, where a thick darkness covers people before light is divided. The disbeliever and the hypocrite, he said, get no light from the believer's, as a blind man gets none from another's sight. The words are his own, reported through Ibn Abi Hatim.",
            "bn": "একই কথা আরেক ছবিতে আসে জানাযার একটি ভাষণে, ইবন কাসীর সেটি এনেছেন। দামেশকের ফটকের কাছে এক দাফনের সময় আবু উমামা আল-বাহিলী (রাঃ) মানুষকে বললেন, তোমরা এখন এমন ঘরে আছ, যেখানে নেকি আর গুনাহ যার যার ভাগে জমা হচ্ছে। শিগগিরই এখান থেকে যাবে কবরে, সেখান থেকে কিয়ামতের নানা অবস্থানে। সেখানে ঘন অন্ধকার মানুষকে ঢেকে ফেলবে, তারপর আলো বণ্টন হবে। তিনি বললেন, কাফির আর মুনাফিক মু'মিনের আলোয় কিছু দেখতে পাবে না, যেমন অন্ধ মানুষ অন্যের চোখ দিয়ে দেখতে পায় না। কথাগুলো তাঁর নিজের, ইবন আবী হাতিমের সূত্রে বর্ণিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Had They Held Any Light?",
          "bn": "তাদের হাতে কি আলো ছিল?"
        },
        "p": [
          {
            "en": "Did these people have a light of their own and lose it, or never have any? The commentators keep both answers. Abu Umamah, in that address, says the believer is given a light, while the disbeliever and the hypocrite are left and given nothing. Al-Baghawi and al-Qurtubi also bring al-Kalbi's view: the hypocrites walk by the light of the believers and are given none themselves. In al-Baghawi's version, they call out when the believers have gone ahead and left them in the dark.",
            "bn": "এই মানুষগুলোর কি নিজের আলো ছিল, পরে হারিয়েছে? নাকি কখনো পায়ইনি? তাফসীরকারেরা দুটো উত্তরই রেখে দিয়েছেন। ওই ভাষণে আবু উমামা বলেন, মু'মিনকে আলো দেওয়া হবে, আর কাফির ও মুনাফিককে ছেড়ে দেওয়া হবে, তারা কিছুই পাবে না। বাগাভী ও কুরতুবী কালবীর মতও আনেন: মুনাফিকরা চলবে মু'মিনদের আলোয়, নিজেরা কোনো আলো পাবে না। বাগাভীর বর্ণনায়, মু'মিনরা যখন এগিয়ে যাবে আর তারা অন্ধকারে পড়ে থাকবে, তখনই তারা ডাক দেবে।"
          },
          {
            "en": "The other answer is that they were given a light and it was put out. Al-Qurtubi reports from Ibn 'Abbas (RA) that they receive it because they were among the people of the call, unlike the disbeliever, and that the hypocrite is then stripped of it for his hypocrisy. In the abridged English Ibn Kathir, Mujahid says the hypocrites' light goes out when they reach the wall, and ad-Dahhak says at the Sirat. Al-Baghawi and al-Qurtubi connect this with 4:142, which has its own reflection with 4:143.",
            "bn": "অন্য উত্তরটি হলো, আলো তারা পেয়েছিল, পরে নিভিয়ে দেওয়া হয়েছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, তারা আলো পাবে কারণ তারাও দাওয়াতের অন্তর্ভুক্ত লোক ছিল, কাফিরের মতো নয়। তারপর নিফাকের কারণে মুনাফিকের কাছ থেকে আলোটা কেড়ে নেওয়া হবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে মুজাহিদ বলেন, মুনাফিকদের আলো নিভবে প্রাচীরের কাছে পৌঁছালে। দাহহাক বলেন, সিরাতের কাছে। বাগাভী ও কুরতুবী একে মেলান ৪:১৪২ আয়াতের সঙ্গে। সে আয়াতের আলোচনা আছে ৪:১৪২ ও ৪:১৪৩-এর লেখায়।"
          },
          {
            "en": "Ma'arif al-Qur'an sets the two side by side without choosing, and so does this reflection. A narration in Sahih Muslim (191), with Jabir (RA) speaking, also has the hypocrites given a light that is then put out. It is not attached to this verse, and its wording is in the reflection on 57:12. On either answer, the people in this verse stand in the dark, and the light they see belongs to others.",
            "bn": "মাআরিফুল কুরআন দুটি মত পাশাপাশি রাখে, কোনোটিকে বেছে নেয় না। এখানেও সেভাবেই রাখা হলো। সহীহ মুসলিমের একটি বর্ণনাতেও (১৯১) মুনাফিকরা আলো পায়, পরে তা নিভে যায়। সেখানে বক্তা জাবির (রাঃ), আর বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। তার ভাষ্য আছে ৫৭:১২-এর লেখায়। যে উত্তরই ধরা হোক, এ আয়াতের মানুষগুলো দাঁড়িয়ে আছে অন্ধকারে, আর যে আলো তারা দেখছে তা অন্যের।"
          }
        ]
      },
      {
        "h": {
          "en": "Go Back, but to Where?",
          "bn": "ফিরে যাও, কিন্তু কোথায়?"
        },
        "p": [
          {
            "en": "Qila irji'u wara'akum fa-ltamisu nura: it will be said, go back behind you and look for a light. The verse does not say who speaks. Al-Baghawi names both sides: Ibn 'Abbas said the believers say it, and Qatada said the angels do. Al-Qurtubi gives the angels first and the believers second. The Muyassar chooses the angels, speaking in mockery. Ma'arif al-Qur'an leaves it open. At-Tabari's own wording names no speaker, though it ends with the words our light, and the report he brings from Ibn 'Abbas gives the reply to the believers.",
            "bn": "কীলারজিঊ ওয়ারাআকুম ফালতামিসূ নূরা: বলা হবে, তোমরা পেছনে ফিরে যাও, সেখানে আলো খোঁজো। কে বলবে, আয়াত তা জানায় না। বাগাভী দুই পক্ষের নামই দেন: ইবন আব্বাস বলেছেন, কথাটা বলবে মু'মিনরা। কাতাদা বলেছেন, ফেরেশতারা। কুরতুবী আগে রাখেন ফেরেশতাদের, পরে মু'মিনদের। মুয়াসসারের মতে বলবে ফেরেশতারা, উপহাসের সুরে। মাআরিফুল কুরআন দুটোই খোলা রাখে। তাবারী নিজের ভাষ্যে বক্তার নাম নেন না, যদিও তার শেষে আছে 'আমাদের আলো' কথাটি। আর তিনি ইবন আব্বাসের যে বর্ণনা আনেন, তাতে জবাবটা দেয় মু'মিনরাই।"
          },
          {
            "en": "Nor do they agree on what lies behind. In Ibn 'Abbas's account, carried by at-Tabari and Ibn Kathir, the believers mean the darkness the hypocrites came from: go back there and look for light. Another answer is the place where the light was shared out. Al-Qurtubi has the believers say, go back to where we took the light. Abu Umamah says they do go back, find nothing, and turn round to find the wall already standing. Al-Qurtubi records a third view, in which behind you is the world: why did you not seek light there by believing?",
            "bn": "'পেছনে' বলতে কোন জায়গা, তা নিয়েও মত এক নয়। তাবারী ও ইবন কাসীর ইবন আব্বাসের যে বর্ণনা আনেন, তাতে মু'মিনরা বোঝায় সেই অন্ধকার, যেখান থেকে মুনাফিকরা এসেছে: ওখানেই ফিরে গিয়ে আলো খোঁজো। আরেক মতে জায়গাটা হলো যেখানে আলো বণ্টন হয়েছিল। কুরতুবীর ভাষ্যে মু'মিনরা বলে, আমরা যেখান থেকে আলো নিয়েছি, সেখানে যাও। আবু উমামা বলেন, তারা সত্যিই ফিরে যাবে, কিছু পাবে না, আর ঘুরে এসে দেখবে প্রাচীর দাঁড়িয়ে গেছে। কুরতুবী তৃতীয় একটি মতও আনেন, যেখানে পেছন মানে দুনিয়া: ঈমান এনে সেখানেই আলো খুঁজলে না কেন?"
          },
          {
            "en": "As-Sa'di hears no real direction in the words. They mean, he explains, do it if it can be done, when it cannot be done at all. On his reading the sentence closes the request rather than answering it. Yet the third view above leaves something for whoever hears the verse today. For the people in the scene, the place where light could be sought is behind them. For the reader it is still underfoot.",
            "bn": "সা'দী কথাটার মধ্যে সত্যিকারের কোনো পথনির্দেশ দেখেন না। তাঁর ব্যাখ্যায় এর মানে, সম্ভব হলে করো, অথচ তা কোনোভাবেই সম্ভব নয়। তাঁর পাঠে বাক্যটা আবদারের জবাব দেয় না, আবদারের ইতি টানে। তবু উপরের তৃতীয় মতটি আজকের শ্রোতার জন্য কিছু রেখে যায়। ওই দৃশ্যের মানুষদের জন্য আলো খোঁজার জায়গাটা পেছনে পড়ে গেছে। পাঠকের জন্য তা এখনো পায়ের নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wall Set Up That Day",
          "bn": "সেদিন দাঁড় করানো প্রাচীর"
        },
        "p": [
          {
            "en": "Fa-duriba baynahum bi-sur: then a wall is set up between them. At-Tabari names the One who does it, Allah, and calls it a barrier between the people of Paradise and the people of the Fire. As-Sa'di describes its strength: a wall that cannot be breached, a firm fortress. Al-Qurtubi passes on al-Kisa'i's note that the letter ba' before the noun is only a connector, so the sense is simply a wall. The noun sur, meaning a wall, occurs nowhere else in the Qur'an.",
            "bn": "ফাদুরিবা বাইনাহুম বিসূর: তারপর তাদের মাঝে একটি প্রাচীর দাঁড় করানো হবে। কাজটা কার, তাবারী তা বলে দেন: আল্লাহর। তাঁর ভাষায় এটি জান্নাতবাসী আর জাহান্নামবাসীর মাঝখানের আড়াল। সা'দী বলেন এর দৃঢ়তার কথা: দুর্ভেদ্য দেয়াল, মজবুত দুর্গ। কুরতুবী কিসাঈর একটি মন্তব্য আনেন, বিশেষ্যের আগের 'বা' হরফটি কেবল সংযোগের জন্য, অর্থ দাঁড়ায় শুধু 'একটি প্রাচীর'। প্রাচীর অর্থে 'সূর' শব্দটি কুরআনে আর কোথাও আসেনি।"
          },
          {
            "en": "Which wall is it? Qatada and al-Hasan say it stands between Paradise and the Fire. Mujahid likens it to the barrier in Surah al-A'raf, and Ibn Zayd says it is that very barrier, named in 7:46, which has its own reflection. Ibn Kathir calls this the correct view, and describes a wall set up on the Day of Resurrection to keep the believers apart from the hypocrites. Ma'arif al-Qur'an also records commentators who take it as some other wall.",
            "bn": "কোন প্রাচীর এটি? কাতাদা ও হাসান বলেন, জান্নাত আর জাহান্নামের মাঝখানের দেয়াল। মুজাহিদ একে তুলনা করেন সূরা আ'রাফের আড়ালের সঙ্গে, আর ইবন যায়দ বলেন এটি সেই আড়ালই, ৭:৪৬ আয়াতে যার কথা আছে, আর সে আয়াতের আলাদা লেখাও আছে। ইবন কাসীর এ মতকেই সঠিক বলেন। তাঁর বর্ণনায় এটি এমন এক প্রাচীর, যা কিয়ামতের দিন দাঁড় করানো হবে মু'মিন আর মুনাফিকদের আলাদা করতে। মাআরিফুল কুরআন এমন তাফসীরকারদের কথাও জানায়, যাঁদের মতে এটি অন্য কোনো প্রাচীর।"
          }
        ]
      },
      {
        "h": {
          "en": "One Door, Two Faces",
          "bn": "এক দরজার দুই পিঠ"
        },
        "p": [
          {
            "en": "Lahu babun batinuhu fihi ar-rahmatu wa zahiruhu min qibalihi al-'adhab: it has a door, with mercy inside it, and on its outer side the punishment. In at-Tabari, Ibn Zayd explains the mercy as Paradise and what is in it, and Qatada explains the punishment as the Fire. As-Sa'di and the Muyassar tell the two sides apart by who stands there: believers by the inner, hypocrites by the outer. Al-Qurtubi adds, under the words it has been said, that the mercy is the believers' light and the punishment is the hypocrites' darkness.",
            "bn": "লাহূ বাবুন বাতিনুহূ ফীহির রাহমাতু ওয়া যাহিরুহূ মিন কিবালিহিল আযাব: তাতে থাকবে একটি দরজা, তার ভেতর দিকে রহমত, আর বাইরের দিকে আযাব। তাবারীর বর্ণনায় ইবন যায়দ রহমতের ব্যাখ্যা করেন জান্নাত আর তার ভেতরের সবকিছু দিয়ে, আর কাতাদা বলেন আযাব মানে আগুন। সা'দী ও মুয়াসসার দুই দিক চেনান কে কোথায় দাঁড়িয়ে তা দিয়ে: ভেতরের দিকটা মু'মিনদের পাশে, বাইরেরটা মুনাফিকদের। কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে আরেকটি মত আনেন: রহমত হলো মু'মিনদের আলো, আর আযাব হলো মুনাফিকদের অন্ধকার।"
          },
          {
            "en": "Why does a wall that separates have a door? Ma'arif al-Qur'an gives two possibilities. It may be where the two groups speak to each other, and 57:14 does begin with a call. Or all the believers pass through it and it is then sealed for good. Ibn Kathir describes the second: the believers enter by its door, and when the last of them is in, it is shut. The hypocrites stay behind it in bewilderment, darkness and punishment, he says, as they had been in this world in disbelief, ignorance, doubt and bewilderment. In his telling, the dark outside did not begin that Day.",
            "bn": "আলাদা করার প্রাচীরে দরজা কেন? মাআরিফুল কুরআন দুটি সম্ভাবনার কথা বলে। হয়তো এখান দিয়েই দুই দল পরস্পরের সঙ্গে কথা বলবে, আর ৫৭:১৪ তো শুরুই হয় ডাক দিয়ে। অথবা সব মু'মিন এ দরজা দিয়ে ঢুকবে, তারপর তা চিরতরে বন্ধ হয়ে যাবে। ইবন কাসীরের বর্ণনা দ্বিতীয়টির: মু'মিনরা দরজা দিয়ে প্রবেশ করবে, সবার ঢোকা শেষ হলে দরজা বন্ধ হবে। মুনাফিকরা তার পেছনে পড়ে থাকবে দিশাহারা অবস্থায়, অন্ধকারে আর আযাবে, যেমন দুনিয়ায় তারা ছিল কুফর, অজ্ঞতা, সন্দেহ আর দিশাহারা অবস্থায়। তাঁর বর্ণনায় বাইরের অন্ধকারটা সেদিন শুরু হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeking a Light of My Own",
          "bn": "নিজের আলো নিজে খোঁজা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse, or an occasion of revelation. This needs saying plainly. The scene is Allah's judgement, on hearts that He knows, on a Day that has not yet come. It names no living person. It gives no one the right to call any living person or any group hypocrites, whatever they do, neglect or are suspected of hiding. Whoever uses it to sort people onto two sides of a wall takes up a judgement that was never theirs.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদিস বা নাযিলের বিশেষ কোনো উপলক্ষ যুক্ত করে না। একটা কথা সোজাসুজি বলা দরকার। এ দৃশ্য আল্লাহর ফয়সালার, যে অন্তরের খবর তিনি জানেন তার উপর, এমন এক দিনে যা এখনো আসেনি। এতে জীবিত কোনো মানুষের নাম নেই। কেউ যা-ই করুক, যা-ই ছেড়ে দিক, বা মনে যা-ই লুকিয়ে রেখেছে বলে সন্দেহ হোক, জীবিত কোনো মানুষ বা কোনো দলকে মুনাফিক বলার অধিকার এ আয়াত কাউকে দেয় না। যে কেউ এটি দিয়ে মানুষকে প্রাচীরের দুই পাশে ভাগ করতে বসে, সে এমন ফয়সালা হাতে তুলে নেয় যা কখনোই তার ছিল না।"
          },
          {
            "en": "Kept within that limit, the plea is very human. Everyone has leaned on someone else's light: a mother's prayers, a teacher's learning, a family's good name, the company of people who pray. The verse does not blame such company. It shows what company alone cannot do. In Ibn 'Abbas's account, company is exactly what the callers plead: we were with you in the world. Nearness to believers did not leave them with a light of their own.",
            "bn": "এই সীমার ভেতরে রাখলে আবদারটা খুব চেনা লাগে। আমরা সবাই কারও না কারও আলোয় ভর দিয়ে চলেছি: মায়ের দোয়া, শিক্ষকের ইলম, পরিবারের সুনাম, নামাজি মানুষের সঙ্গ। আয়াতটি এমন সঙ্গের দোষ ধরে না। শুধু সঙ্গ দিয়ে কী হয় না, সেটাই দেখায়। ইবন আব্বাসের বর্ণনায় যারা ডাকছে, তাদের দোহাই এই সঙ্গটাই: দুনিয়ায় তো আমরা তোমাদের সঙ্গেই ছিলাম। মু'মিনদের কাছে থেকেও শেষে তাদের হাতে নিজের কোনো আলো থাকল না।"
          },
          {
            "en": "So the question comes back to my own lamp. What is left of my faith when no one is near whose faith carries mine? Is there a prayer, a gift or a repentance known only to Allah and me? The surah says where light is found: 57:9 speaks of clear verses sent down to bring people out of darknesses into the light, and 57:28 promises a light to walk by to those who are mindful of Allah and believe in His Messenger. In this scene, go back and seek a light is said too late. Heard today, it can still be obeyed.",
            "bn": "প্রশ্নটা তাই ফিরে আসে আমার নিজের বাতির কাছে। যাঁর ঈমান আমাকে টেনে নিয়ে চলে, তিনি কাছে না থাকলে আমার ঈমানের কতটুকু থাকে? এমন কোনো নামাজ, দান বা তওবা কি আছে, যার কথা জানেন শুধু আল্লাহ, আর জানি আমি? আলো কোথায় মেলে, সূরাটি তা বলে দেয়। ৫৭:৯ বলে স্পষ্ট আয়াত নাযিলের কথা, যা মানুষকে অন্ধকার থেকে আলোয় বের করে আনে। যারা আল্লাহকে ভয় করে আর তাঁর রাসূলের উপর ঈমান রাখে, ৫৭:২৮ তাদের প্রতিশ্রুতি দেয় এমন আলোর, যা নিয়ে তারা হাঁটবে। এ দৃশ্যে 'ফিরে যাও, আলো খোঁজো' কথাটা বলা হয় বড় দেরিতে। আজ শুনলে তা এখনো মানা যায়।"
          }
        ]
      }
    ]
  },
  "57:14": {
    "sections": [
      {
        "h": {
          "en": "Calling From the Dark Side",
          "bn": "অন্ধকার পাশ থেকে ডাক"
        },
        "p": [
          {
            "en": "Yunadunahum a-lam nakun ma'akum: they call out to them, were we not with you? 57:13 ended with a wall and a door in it; this verse opens with voices across it. At-Tabari says the hypocrites call to the believers once the wall has parted them, when they are left in darkness and punishment and the believers have come to be in the Garden. Al-Baghawi has them call from behind the wall, in the dark. As-Sa'di listens to the tone: they say it pleading, and asking for mercy.",
            "bn": "ইউনাদূনাহুম আলাম নাকুম মা'আকুম: তারা ওদের ডেকে বলবে, আমরা কি তোমাদের সঙ্গে ছিলাম না? ৫৭:১৩ শেষ হয়েছিল এক দেয়াল আর তার দরজায়। এ আয়াত শুরু হয় সেই দেয়ালের এপার-ওপার কথা দিয়ে। তাবারী বলেন, দেয়াল দুই দলকে আলাদা করে দেওয়ার পর মুনাফিকরা মু'মিনদের ডাকবে। তারা তখন পড়ে আছে অন্ধকার আর আযাবে, মু'মিনরা পৌঁছে গেছে জান্নাতে। বাগাভীর বর্ণনায় ডাকটা আসে দেয়ালের পেছন থেকে, অন্ধকারের ভেতর থেকে। সা'দী শোনেন গলার সুর: তারা বলবে কাকুতি-মিনতি করে, দয়া চেয়ে।"
          },
          {
            "en": "The question is three words long, and the believers' answer takes up the rest of the verse. It begins with a yes. Then come four things the callers did or let happen, then a limit in time, until the command of Allah came, and then one more deception. The same three words are spoken in this world in 4:141, when a victory has come and there are spoils to share; that verse has its own reflection. Here nothing is left to share, and the question gets a full reply.",
            "bn": "প্রশ্নটা মাত্র তিন শব্দের। আয়াতের বাকি প্রায় সবটাই মু'মিনদের জবাব। জবাব শুরু হয় 'হ্যাঁ' দিয়ে। এরপর আসে চারটি কথা, যা তারা নিজেরা করেছে বা নিজেদের সঙ্গে ঘটতে দিয়েছে। তারপর সময়ের একটা সীমা, আল্লাহর হুকুম আসা পর্যন্ত। সবশেষে আরও এক ধোঁকার কথা। ঠিক এই তিনটি শব্দ দুনিয়াতেও উচ্চারিত হয়েছে ৪:১৪১ আয়াতে, যখন বিজয় এসেছে আর গনীমত ভাগ হওয়ার কথা। সে আলোচনা ওই আয়াতের লেখায় আছে। এখানে ভাগ করার মতো কিছু আর বাকি নেই, তবে প্রশ্নটা এবার পুরো জবাব পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Say They Shared",
          "bn": "একসঙ্গে কী কী করেছিল"
        },
        "p": [
          {
            "en": "With you in what? The verse does not say, and the commentators fill in the plea. Ibn Kathir's list is the longest: in the life of the world we attended the Friday prayers with you, prayed with you in congregation, stood with you at 'Arafat, went out with you on campaigns and carried out the other duties with you. Al-Qurtubi has them say that they prayed, fought and acted as the believers did. As-Sa'di puts the creed before all of these: we used to say la ilaha illa Allah.",
            "bn": "কোন ব্যাপারে সঙ্গে ছিল? আয়াত তা বলে না, তাফসীরকারেরা কথাটা পূর্ণ করেন। সবচেয়ে লম্বা তালিকা ইবন কাসীরের: দুনিয়ার জীবনে আমরা তোমাদের সঙ্গে জুমায় গেছি, জামাতে নামাজ পড়েছি, আরাফাতে দাঁড়িয়েছি, অভিযানে বেরিয়েছি, অন্য সব দায়িত্বও পালন করেছি। কুরতুবীর ভাষায় তারা বলবে, তোমাদের মতোই নামাজ পড়েছি, যুদ্ধে গেছি, তোমরা যা করতে আমরাও তা-ই করেছি। সা'দী সবকিছুর আগে রাখেন কালিমার কথা: আমরা তো লা ইলাহা ইল্লাল্লাহ বলতাম।"
          },
          {
            "en": "At-Tabari adds the ties of ordinary life. We prayed and fasted, they say, and we married among you and inherited from one another. He brings a report from Mujahid in the same vein: the hypocrites were with the believers in life, marrying among them, visiting them and keeping company with them, and they were with them in death too. So the plea is built from facts. They had shared rows, journeys and households.",
            "bn": "তাবারী এর সঙ্গে জুড়ে দেন রোজকার জীবনের সম্পর্ক। তারা বলবে, আমরা নামাজ পড়েছি, রোজা রেখেছি, তোমাদের সঙ্গে বিয়েশাদি করেছি, একে অন্যের ওয়ারিশ হয়েছি। একই ধরনের কথা তিনি মুজাহিদ থেকেও আনেন: জীবিত অবস্থায় মুনাফিকরা মু'মিনদের সঙ্গেই ছিল, তাদের মধ্যে বিয়ে করত, আসা-যাওয়া করত, মিলেমিশে থাকত, আর মরণেও ছিল তাদেরই সঙ্গে। কাজেই তাদের আবেদন দাঁড়িয়ে আছে সত্য ঘটনার উপর। কাতার, সফর, সংসার, সবই ছিল পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Yes Before the But",
          "bn": "আগে 'হ্যাঁ', তারপর 'কিন্তু'"
        },
        "p": [
          {
            "en": "Qalu bala: they will say, yes. The believers do not dispute the shared past; they say what was missing from it. Al-Qurtubi and the Muyassar both complete the yes with one qualification: you were with us outwardly. As-Sa'di explains that their deeds looked like the believers' deeds but had no faith in them and no true, sound intention. Ibn Kathir says they were present with bodies that carried no intention and with no hearts beside them, in bewilderment and doubt, showing themselves to people and remembering Allah only a little.",
            "bn": "কালূ বালা: তারা বলবে, হ্যাঁ। একসঙ্গে কাটানো অতীতটা মু'মিনরা অস্বীকার করে না। তারা শুধু বলে দেয়, তাতে কী ছিল না। কুরতুবী ও মুয়াসসার দুজনেই এই 'হ্যাঁ'-র সঙ্গে একটা শর্ত জুড়ে দেন: তোমরা আমাদের সঙ্গে ছিলে বাইরে বাইরে। সা'দী বোঝান, তাদের আমল দেখতে মু'মিনদের আমলের মতোই ছিল, কিন্তু ভেতরে ঈমান ছিল না, খাঁটি ও সৎ নিয়তও ছিল না। ইবন কাসীরের কথায়, হাজির ছিল কেবল শরীর। তাতে নিয়ত ছিল না, সঙ্গে অন্তরও ছিল না। তারা ছিল দিশেহারা আর সন্দিহান, লোক দেখাত, আল্লাহকে স্মরণ করত সামান্যই।"
          },
          {
            "en": "Ibn Kathir then meets a question a careful reader may ask. In 74:38 to 74:47 the people of the right ask the wrongdoers what brought them into Saqar, and the wrongdoers list the causes themselves. Yet in this verse the believers already know the causes and name them. He sees no conflict in this. The question in Surah al-Muddaththir, he says, comes from them as reproach and rebuke. On that reading it is not asked for want of an answer. That question has its own reflection, at 74:42.",
            "bn": "মনোযোগী পাঠকের মনে একটা প্রশ্ন জাগতে পারে, ইবন কাসীর নিজেই তা তুলে ধরেন। ৭৪:৩৮ থেকে ৭৪:৪৭ আয়াতে ডান দিকের লোকেরা অপরাধীদের জিজ্ঞেস করে, কী তোমাদের সাকারে নিয়ে এল? কারণগুলো তখন অপরাধীরাই বলে। অথচ এ আয়াতে মু'মিনরা কারণগুলো আগে থেকেই জানে, এক এক করে বলেও দেয়। তাঁর মতে এতে কোনো বিরোধ নেই। সূরা মুদ্দাসসিরের প্রশ্নটা তিরস্কার আর ভর্ৎসনার। এভাবে পড়লে উত্তর জানা নেই বলে প্রশ্নটা করা হয়নি। সেই প্রশ্নের নিজস্ব আলোচনা আছে ৭৪:৪২-এর লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Against Their Own Selves",
          "bn": "নিজের হাতে নিজের ক্ষতি"
        },
        "p": [
          {
            "en": "Wa lakinnakum fatantum anfusakum: but you put your own selves to trial. At-Tabari reads this fitna as hypocrisy, you became hypocrites, and supports it with Mujahid's one-word gloss. In al-Qurtubi, Mujahid's explanation is fuller: you destroyed your selves through hypocrisy. Al-Qurtubi also passes on Abu Sinan's view, that it was through sins, and another that it was through desires and pleasures. Ibn Kathir gives the reading of some of the early generations, who put pleasures, sins and desires together.",
            "bn": "ওয়ালাকিন্নাকুম ফাতানতুম আনফুসাকুম: কিন্তু তোমরা নিজেরাই নিজেদের ফিতনায় ফেলেছ। তাবারীর মতে এ ফিতনা হলো নিফাক, অর্থাৎ তোমরা মুনাফিক হয়ে গিয়েছিলে। এর পক্ষে তিনি মুজাহিদের এক শব্দের ব্যাখ্যা আনেন। কুরতুবীর কাছে মুজাহিদের কথাটা আরেকটু খোলা: নিফাক দিয়ে তোমরা নিজেদের ধ্বংস করেছ। কুরতুবী আবু সিনানের মতও জানান, ধ্বংসটা এসেছে গুনাহের পথে। আরেক মতে তা এসেছে কামনা আর ভোগের পথে। ইবন কাসীর সালাফদের কারও কারও ব্যাখ্যা দেন, তাঁরা ভোগ, গুনাহ আর কামনাকে একসঙ্গে ধরেন।"
          },
          {
            "en": "Al-Baghawi gathers the readings into one sentence. You destroyed your selves with hypocrisy and disbelief, he says, and you used them in sins and desires, and all of it is fitna. What the glosses share is the object of the verb. The ones who did the harm and the ones who were harmed are the same people. A deceiver will be named before the verse ends, but the list does not start with him. It starts with what they did to themselves.",
            "bn": "বাগাভী সব ব্যাখ্যাকে এক বাক্যে জড়ো করেন: তোমরা নিফাক ও কুফর দিয়ে নিজেদের ধ্বংস করেছ, নিজেদের লাগিয়েছ গুনাহ আর কামনার কাজে, আর এর সবটাই ফিতনা। ব্যাখ্যাগুলো এক জায়গায় এসে মেলে: ক্ষতি যারা করেছে আর ক্ষতি যাদের হয়েছে, তারা একই মানুষ। আয়াত শেষ হওয়ার আগে এক ধোঁকাবাজের কথা আসবে ঠিকই, কিন্তু তালিকা তাকে দিয়ে শুরু হয় না। শুরু হয় তারা নিজেদের সঙ্গে নিজেরা কী করেছে, তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting, but for What?",
          "bn": "কিসের অপেক্ষায় ছিল তারা"
        },
        "p": [
          {
            "en": "Wa tarabbastum: and you waited. The verb has no object here, and two kinds of answer are given. In the first, they were putting something off. At-Tabari says they delayed believing and held back from affirming Allah and His Messenger, and he brings Ibn Zayd for it. Ibn Kathir says they postponed repentance from one time to the next. Al-Baghawi names both, faith and repentance. On this reading nothing was ever refused aloud. It was only moved to later.",
            "bn": "ওয়া তারাব্বাসতুম: আর তোমরা অপেক্ষায় থেকেছ। কিসের অপেক্ষা, ক্রিয়াটি এখানে তা বলে না। উত্তর পাওয়া যায় দুই ধরনের। প্রথম উত্তরে, তারা কিছু একটা পিছিয়ে দিচ্ছিল। তাবারী বলেন, তারা ঈমান আনতে দেরি করেছে, আল্লাহ ও তাঁর রাসূলকে মেনে নেওয়া ঠেকিয়ে রেখেছে। এর পক্ষে তিনি ইবন যায়দের কথা আনেন। ইবন কাসীর বলেন, তারা তওবাকে এক সময় থেকে আরেক সময়ে ঠেলে দিয়েছে। বাগাভী ঈমান আর তওবা দুটোরই নাম নেন। এভাবে পড়লে তারা মুখ ফুটে কখনো 'না' বলেনি। বলেছে শুধু 'পরে'।"
          },
          {
            "en": "In the second, they were watching for harm to come to others. Al-Qurtubi puts this first, and the Muyassar chooses it: you awaited death for the Prophet ﷺ and turns of misfortune for the believers. Al-Baghawi reports from Muqatil that they awaited a death and said, he will soon die and we shall have rest from him. Qatada says they waited against the truth and its people. Al-Qurtubi keeps the delayed repentance as another view. The verb itself is discussed in the reflection on 9:52.",
            "bn": "দ্বিতীয় উত্তরে, তারা চোখ রেখেছিল অন্যের ক্ষতির দিকে। কুরতুবী এ মতটিই আগে আনেন, মুয়াসসার এটিই বেছে নেয়: তোমরা অপেক্ষায় ছিলে নবী ﷺ-এর মৃত্যুর, আর মু'মিনদের উপর দুর্দিন নেমে আসার। বাগাভী মুকাতিল থেকে জানান, তারা মৃত্যুর অপেক্ষায় থেকে বলত, শিগগিরই তিনি মারা যাবেন, আমরাও রেহাই পাব। কাতাদা বলেন, তাদের অপেক্ষা ছিল সত্য ও সত্যের লোকদের বিরুদ্ধে। তওবা পিছিয়ে দেওয়ার মতটিও কুরতুবী আরেক মত হিসেবে রেখে দেন। ক্রিয়াটির নিজস্ব আলোচনা আছে ৯:৫২-এর লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt First, Then Wishes",
          "bn": "আগে সন্দেহ, পরে মনগড়া আশা"
        },
        "p": [
          {
            "en": "Wa-rtabtum: and you doubted. At-Tabari says the doubt was about the oneness of Allah and the prophethood of Muhammad ﷺ, and al-Qurtubi says the same. At-Tabari also brings Qatada, who says they were in doubt about Allah. Ibn Kathir and the Muyassar name the raising after death. Al-Baghawi names his prophethood ﷺ and his warnings. As-Sa'di leaves it wide: you doubted the report of Allah, which does not admit of doubt. An unwanted thought taken to someone with knowledge is another matter; the reflection on 57:3 speaks of that.",
            "bn": "ওয়ারতাবতুম: আর তোমরা সন্দেহ করেছ। তাবারীর মতে সন্দেহ ছিল আল্লাহর একত্ব আর মুহাম্মাদ ﷺ-এর নবুওয়াত নিয়ে, কুরতুবীও তা-ই বলেন। তাবারী কাতাদার কথাও আনেন, তারা আল্লাহর ব্যাপারেই সন্দেহে ছিল। ইবন কাসীর ও মুয়াসসার বলেন মৃত্যুর পর আবার জীবিত হওয়ার কথা। বাগাভী বলেন নবী ﷺ-এর নবুওয়াত আর তাঁর সতর্কবাণীর কথা। সা'দী কথাটা খোলা রাখেন: তোমরা আল্লাহর দেওয়া খবরে সন্দেহ করেছ, যে খবরে সন্দেহ চলে না। তবে না চাইতেই মনে যে খটকা আসে, আর মানুষ যা নিয়ে জ্ঞানী কারও কাছে যায়, তার কথা আলাদা। তা নিয়ে কথা আছে ৫৭:৩-এর লেখায়।"
          },
          {
            "en": "Wa gharratkumu al-amani: and wishes deceived you. At-Tabari says the wishes of their own souls tricked them and turned them from the path of Allah. Which wishes? Al-Baghawi answers, falsehoods, and the misfortunes they hoped would fall on the believers. Al-Qurtubi lists several views: falsehoods, long hope, the wish to see the believers weakened, the tricks of Satan according to Qatada, and this world according to Ibn 'Abbas (RA). As-Sa'di describes a wish with nothing beneath it: you hoped to reach what the believers reach, while you had no certainty.",
            "bn": "ওয়া গাররাতকুমুল আমানী: আর মনগড়া আশা তোমাদের ধোঁকা দিয়েছে। তাবারী বলেন, নিজেদের মনের আশাই তাদের ভুলিয়েছে, আল্লাহর পথ থেকে সরিয়ে দিয়েছে। কোন আশা? বাগাভীর উত্তর, যত বাতিল কথা, আর মু'মিনদের উপর দুর্দিন নেমে আসার কামনা। কুরতুবী কয়েকটি মত দেন: বাতিল কথা, লম্বা আশা, মু'মিনদের দুর্বল দেখার ইচ্ছা, কাতাদার মতে শয়তানের ছলনা, আর ইবন আব্বাস (রাঃ)-এর মতে এই দুনিয়া। সা'দী দেখান এমন এক আশা, যার নিচে মাটি নেই: মু'মিনরা যা পায় তোমরাও তা পেতে চেয়েছ, অথচ তোমাদের মনে ইয়াকীন ছিল না।"
          },
          {
            "en": "One of these wishes sounds almost pious. Ibn Kathir explains the phrase as their saying, we will be forgiven, and al-Qurtubi has the same from Abu Sinan. Al-Qurtubi follows it with a saying of Bilal ibn Sa'd: to remember your good deeds and forget your bad ones is a delusion. This is no reproach to hope in Allah's mercy. Beside the readings above, the trouble is speaking of forgiveness while putting off repentance. Hope in His mercy, held honestly, brings a person back to Him.",
            "bn": "এর মধ্যে একটি আশা শুনতে প্রায় নেককার মানুষের কথার মতো। ইবন কাসীরের ব্যাখ্যায় তারা বলত, আমাদের তো মাফ করে দেওয়া হবে। কুরতুবী একই কথা আনেন আবু সিনান থেকে। এরপর তিনি বিলাল ইবন সা'দের একটি উক্তি দেন: নিজের নেক কাজ মনে রাখা আর গুনাহ ভুলে যাওয়া এক ধোঁকা। এটা আল্লাহর রহমতের আশা করার বিরুদ্ধে কোনো কথা নয়। উপরের ব্যাখ্যাগুলোর পাশে রাখলে বোঝা যায় সমস্যাটা কোথায়: মুখে মাফ পাওয়ার কথা, আর ওদিকে তওবা কেবল পিছিয়ে যাচ্ছে। সৎ মনে তাঁর রহমতের আশা করলে সে আশা মানুষকে তাঁর কাছেই ফিরিয়ে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Command Arrived",
          "bn": "যতক্ষণ না হুকুম এসে গেল"
        },
        "p": [
          {
            "en": "Hatta ja'a amru Allah: until the command of Allah came. Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar all take the command as death, and at-Tabari as Allah's decree of their deaths, which swept them away. Al-Qurtubi also gives death first. He then records another view, that it is Allah's help to His Prophet ﷺ, and Qatada's, that it is their being cast into the Fire. As-Sa'di adds that it came to them while they were still in that same blameworthy state.",
            "bn": "হাত্তা জাআ আমরুল্লাহ: শেষ পর্যন্ত আল্লাহর হুকুম এসে গেল। ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার, সবার মতে এ হুকুম মৃত্যু। তাবারী বলেন, তাদের মৃত্যুর ব্যাপারে আল্লাহর ফয়সালা, যা এসে তাদের উপড়ে নিয়ে গেছে। কুরতুবীও মৃত্যুর কথাই আগে বলেন। তারপর আরেক মত জানান, এ হলো নবী ﷺ-এর জন্য আল্লাহর সাহায্য। আর কাতাদার মতে এ হলো তাদের আগুনে নিক্ষেপ করা। সা'দী যোগ করেন, মৃত্যু যখন এল, তারা তখনো সেই নিন্দনীয় অবস্থাতেই ছিল।"
          },
          {
            "en": "Al-Qurtubi closes his comment with two reports of the Prophet ﷺ drawing lines to show a person's hopes and his death. He names no collector for either. One, from Ibn 'Abbas (RA), is only mentioned here. The other, from Ibn Mas'ud (RA), matches a narration in Sahih al-Bukhari (6417), and its wording is in the reflection on 15:3. Al-Bukhari follows it with a shorter one from Anas ibn Malik (RA), which none of the commentaries read here attaches to this verse.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন দুটি বর্ণনা দিয়ে। দুটিতেই নবী ﷺ রেখা এঁকে মানুষের আশা আর মৃত্যু বুঝিয়েছেন। কোন সংকলনে এগুলো আছে, কুরতুবী তা বলেন না। ইবন আব্বাস (রাঃ)-এর বর্ণনাটির কথা এখানে শুধু উল্লেখ করা হলো। ইবন মাসউদ (রাঃ)-এর বর্ণনাটি সহীহ বুখারীর একটি হাদীসের (৬৪১৭) সঙ্গে মেলে, তার ভাষা আছে ১৫:৩-এর লেখায়। বুখারী ওই হাদীসের ঠিক পরেই একই বিষয়ে আরেকটি ছোট হাদীস আনেন, আনাস ইবন মালিক (রাঃ) থেকে। এখানে পড়া কোনো তাফসীর এই ছোট হাদীসটিকে এ আয়াতের সঙ্গে জোড়ে না।"
          },
          {
            "en": "It reads (Sahih al-Bukhari 6418): \"Narrated Anas bin Malik: The Prophet (ﷺ) drew a few lines and said, 'This is (man's) hope, and this is the instant of his death, and while he is in this state (of hope), the nearer line (death) comes to Him.'\" The drawing is about every human being, and it accuses nobody. Nobody plans to die unready. The eye stays on the farther line, and the nearer line arrives.",
            "bn": "হাদীসটি এই (সহীহ বুখারী ৬৪১৮): \"আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত, নবী ﷺ কয়েকটি রেখা আঁকলেন। তারপর বললেন, 'এটা হলো আশা, আর এটা তার মৃত্যুক্ষণ। সে এই অবস্থাতেই থাকে, এমন সময় কাছের রেখাটি তার কাছে এসে পড়ে।'\" (আমাদের অনুবাদ) এ ছবি সব মানুষের, এতে কারও বিরুদ্ধে অভিযোগ নেই। অপ্রস্তুত অবস্থায় মরার পরিকল্পনা কেউ করে না। চোখ থাকে দূরের রেখায়, ততক্ষণে কাছের রেখাটি এসে পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Root Heard Three Times",
          "bn": "এক ধাতু, তিনবার ধোঁকা"
        },
        "p": [
          {
            "en": "Wa gharrakum bi-llahi al-gharur: and the Deceiver deceived you about Allah. The verb that had wishes as its subject returns, and now its subject is al-gharur, a name made from the same root. At-Tabari explains it as Satan and brings Mujahid, Qatada and Ibn Zayd for that; al-Qurtubi has it from 'Ikrimah, and from ad-Dahhak another answer, this world. Al-Qurtubi adds that the form of the word is an intensive one, for the abundance of the deceiving. The same name stands in 31:33 and in 35:5, where its form is discussed.",
            "bn": "ওয়া গাররাকুম বিল্লাহিল গারূর: আর মহা ধোঁকাবাজ আল্লাহর ব্যাপারে তোমাদের ধোঁকা দিয়েছে। একটু আগে যে ক্রিয়ার কর্তা ছিল মনগড়া আশা, সেটিই ফিরে এল। এবার কর্তা আল-গারূর, নামটাও একই ধাতু থেকে গড়া। তাবারীর ব্যাখ্যায় সে শয়তান, এর পক্ষে তিনি মুজাহিদ, কাতাদা ও ইবন যায়দের কথা আনেন। কুরতুবী একই কথা পান ইকরিমা থেকে, আর দাহহাক থেকে পান অন্য উত্তর: এই দুনিয়া। কুরতুবী আরও বলেন, শব্দটির গড়নে আধিক্যের অর্থ আছে, কারণ তার ধোঁকা অনেক। এ নাম ৩১:৩৩ ও ৩৫:৫ আয়াতেও আছে। ৩৫:৫-এর লেখায় শব্দটির গড়ন নিয়ে আলোচনা পাবেন।"
          },
          {
            "en": "What did he tell them about Allah? At-Tabari says he made them hope to be saved from His punishment and to be safe from His torment. As-Sa'di describes how the trust grew: Satan made disbelief and doubt look attractive, and they settled down with him, relied on his promise and believed his report. Beside his gloss on doubt the contrast is sharp: they doubted Allah's report and believed the deceiver's. Qatada says they stayed in that deception until Allah cast them into the Fire.",
            "bn": "আল্লাহর ব্যাপারে সে তাদের কী বুঝিয়েছিল? তাবারী বলেন, সে তাদের লোভ দেখিয়েছে যে আল্লাহর শাস্তি থেকে তারা বেঁচে যাবে, তাঁর আযাব থেকে নিরাপদ থাকবে। এই ভরসা কীভাবে জন্মাল, সা'দী তা দেখান। শয়তান কুফর আর সন্দেহকে তাদের চোখে সুন্দর করে তুলেছে। তারা তাকে নিয়ে নিশ্চিন্ত হয়েছে, তার ওয়াদায় ভরসা করেছে, তার খবর সত্য বলে মেনেছে। সন্দেহ নিয়ে তাঁর আগের কথার পাশে রাখলে বৈপরীত্যটা তীব্র: তারা সন্দেহ করেছে আল্লাহর খবরে, আর বিশ্বাস করেছে ধোঁকাবাজের খবর। কাতাদা বলেন, আল্লাহ তাদের আগুনে নিক্ষেপ করা পর্যন্ত তারা সেই ধোঁকাতেই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Up to Myself Alone",
          "bn": "আয়নাটা শুধু নিজের দিকে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a conversation on the Day of Resurrection, after Allah Himself has separated the two groups. It names no living person, and it licenses nothing against anyone. It gives nobody the right to call another person, a family or a community hypocrites, to guess at the intention behind someone's prayer, or to push anyone out of a row. The believers in the scene speak when the hidden has already been made plain. We live before that Day, and we see only what is outward.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতে আছে কিয়ামতের দিনের এক কথোপকথন, আল্লাহ নিজে দুই দলকে আলাদা করে দেওয়ার পরের। আয়াতটি কোনো জীবিত মানুষের নাম নেয় না, কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। কোনো মানুষ, পরিবার বা সম্প্রদায়কে মুনাফিক বলার অধিকার এখান থেকে কেউ পায় না। কারও নামাজের পেছনের নিয়ত আন্দাজ করার বা কাউকে কাতার থেকে সরিয়ে দেওয়ার অধিকারও নয়। দৃশ্যের মু'মিনরা কথা বলছে তখন, যখন গোপন সব কিছু প্রকাশ হয়ে গেছে। আমরা আছি সেই দিনের আগে, দেখি কেবল বাইরেরটুকু।"
          },
          {
            "en": "Turned towards myself, the answer reads like a list of ordinary habits. I repent, but not this month. I have a question about my faith, and I have never asked anyone who could help. I remember what I gave and forget whom I hurt. I stand in the row and my mind is elsewhere. None of this tells me that I am one of the people in the verse, and it should not drive a worried believer to despair. It tells me where to begin, and all of it can still change today.",
            "bn": "নিজের দিকে ফেরালে জবাবটা চেনা কিছু অভ্যাসের তালিকার মতো শোনায়। তওবা করব, তবে এ মাসে নয়। ঈমান নিয়ে মনে প্রশ্ন আছে, অথচ যিনি সাহায্য করতে পারতেন তাঁকে কখনো জিজ্ঞেস করিনি। কাকে কী দিয়েছি মনে আছে, কাকে কষ্ট দিয়েছি ভুলে গেছি। কাতারে দাঁড়াই, মন থাকে অন্য কোথাও। এর মানে এই নয় যে আমি আয়াতের ওই লোকদের একজন। চিন্তিত কোনো মু'মিনের এতে নিরাশ হওয়াও উচিত নয়। এটা শুধু দেখিয়ে দেয় কোথা থেকে শুরু করব, আর এর প্রতিটি আজও বদলানো যায়।"
          },
          {
            "en": "Company still matters. The verse blames no one for praying beside believers; it asks that the heart come along with the body. So keep the row, and bring to it one true intention; keep the good friend, and let him know the doubt that troubles you. 57:15 goes on to say what can no longer be given on that Day, and 57:16 asks the believers whether the time has not come for their hearts to soften. Between the two, the reader still has time.",
            "bn": "সঙ্গের দাম তবু আছে। মু'মিনদের পাশে নামাজ পড়ার জন্য আয়াত কাউকে দোষ দেয় না। আয়াতের চাওয়া শুধু এটুকু, শরীরের সঙ্গে অন্তরও আসুক। তাই কাতার ছাড়বেন না, তবে সেখানে একটা খাঁটি নিয়ত নিয়ে দাঁড়ান। ভালো বন্ধুকে ধরে রাখুন, যে সন্দেহ কষ্ট দিচ্ছে তা তাকে খুলে বলুন। সেদিন আর কী দেওয়ার সুযোগ থাকবে না, তা বলে ৫৭:১৫। আর ৫৭:১৬ মু'মিনদের জিজ্ঞেস করে, তাদের অন্তর নরম হওয়ার সময় কি এখনো আসেনি? এ দুইয়ের মাঝখানে পাঠকের হাতে এখনো সময় আছে।"
          }
        ]
      }
    ]
  },
  "57:15": {
    "sections": [
      {
        "h": {
          "en": "The Reply Across the Wall",
          "bn": "দেয়ালের ওপার থেকে জবাব"
        },
        "p": [
          {
            "en": "Fa-l-yawma la yu'khadhu minkum fidyatun wa la mina alladhina kafaru: so today no ransom will be taken from you, nor from those who disbelieved. The verse is the last part of a conversation. In 57:13 and 57:14 a wall is set between the hypocrites and the believers, the hypocrites call across it, were we not with you, and hear the answer: yes, but you tempted yourselves, waited, doubted and were deceived. This verse completes that answer, and it is the hardest part of it to hear.",
            "bn": "ফাল-ইয়াওমা লা ইউ'খাযু মিনকুম ফিদইয়াতুন ওয়া লা মিনাল্লাযীনা কাফারু: আজ তোমাদের কাছ থেকে কোনো মুক্তিপণ নেওয়া হবে না, যারা কুফরি করেছে তাদের কাছ থেকেও না। আয়াতটি একটি কথোপকথনের শেষ অংশ। ৫৭:১৩ ও ৫৭:১৪ আয়াতে মুনাফিক আর মু'মিনদের মাঝে একটি দেয়াল দাঁড় করানো হয়। মুনাফিকরা ওপার থেকে ডেকে বলে, আমরা কি তোমাদের সঙ্গে ছিলাম না? জবাব আসে: ছিলে, কিন্তু তোমরা নিজেদের ফিতনায় ফেলেছ, অপেক্ষা করেছ, সন্দেহ করেছ, প্রতারিত হয়েছ। এ আয়াতে সেই জবাব শেষ হয়, আর শুনতে সবচেয়ে কঠিন অংশটা এখানেই।"
          },
          {
            "en": "At-Tabari names the speaker and the moment. Allah, he says, is relating what the believers say to the people of hypocrisy after He has separated the two groups at the Resurrection. In his gloss he places a vocative straight after the opening word: today, O hypocrites, no ransom will be taken from you. The word today carries the weight. The hypocrites had pleaded the days in which they had walked with the believers; the reply answers with this day, on which that company no longer counts for anything.",
            "bn": "কে বলছে আর কখন বলছে, তাবারী তা স্পষ্ট করে দেন। তাঁর ব্যাখ্যায় আল্লাহ এখানে সেই কথা জানাচ্ছেন যা মু'মিনরা মুনাফিকদের বলবে, কিয়ামতের দিন দুই দলকে আলাদা করে দেওয়ার পর। প্রথম শব্দের ঠিক পরেই তিনি একটি সম্বোধন বসিয়ে দেন: আজ, হে মুনাফিকরা, তোমাদের কাছ থেকে কোনো মুক্তিপণ নেওয়া হবে না। ভার পড়েছে 'আজ' শব্দটির উপর। মুনাফিকরা দোহাই দিয়েছিল সেই দিনগুলোর, যখন তারা মু'মিনদের পাশে পাশে চলেছে। জবাব আসে এই দিনটি দিয়ে, যেদিন সেই সঙ্গের আর কোনো দাম নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hypocrites First, Then Disbelievers",
          "bn": "আগে মুনাফিক, তারপর কাফির"
        },
        "p": [
          {
            "en": "The verse names two groups, and the commentators agree on who they are. At-Tabari relays from Qatada that minkum, from you, means the hypocrites, and then: nor from those who disbelieved. He relays from Ibn Zayd a gloss of the two phrases: from you, that is, from the hypocrites; and nor from those who disbelieved, with you. Al-Qurtubi inserts the address O hypocrites after from you. Al-Muyassar addresses the hypocrites by name and explains the second group as those who disbelieved in Allah and His Messenger.",
            "bn": "আয়াতে দুটি দলের নাম আছে, আর তারা কারা তা নিয়ে তাফসীরকারেরা একমত। তাবারী কাতাদা থেকে আনেন: মিনকুম, অর্থাৎ তোমাদের কাছ থেকে, মানে মুনাফিকদের কাছ থেকে; আর যারা কুফরি করেছে তাদের কাছ থেকেও না। ইবন যায়দ থেকে তিনি দুই অংশের ব্যাখ্যা আনেন এভাবে: তোমাদের কাছ থেকে, মানে মুনাফিকদের কাছ থেকে; আর কাফিরদের কাছ থেকেও না, যারা তোমাদের সঙ্গে আছে। কুরতুবী 'তোমাদের কাছ থেকে' কথাটির পরে জুড়ে দেন 'হে মুনাফিকরা'। মুয়াসসার মুনাফিকদের নাম ধরেই সম্বোধন করে, আর দ্বিতীয় দলটিকে বলে আল্লাহ ও তাঁর রাসূলকে অস্বীকারকারী।"
          },
          {
            "en": "Al-Baghawi is the most specific about the second group: those who disbelieved, he says, means the mushrikun, the people who joined partners to Allah. At-Tabari puts the link between the two groups in a single word. After explaining that no ransom will be taken from the hypocrites, he adds that the ransom will not be taken from those who disbelieved either. The two groups lived differently. One sat inside the community and the other stood openly against it, yet the verse closes the same door on both.",
            "bn": "দ্বিতীয় দলটির ব্যাপারে বাগাভী সবচেয়ে নির্দিষ্ট। তাঁর মতে কাফির বলতে এখানে মুশরিকদের বোঝানো হয়েছে, যারা আল্লাহর সঙ্গে শরিক করত। দুই দলের সম্পর্কটা তাবারী একটি শব্দেই ধরিয়ে দেন। মুনাফিকদের কাছ থেকে মুক্তিপণ নেওয়া হবে না, এ কথা বলার পর তিনি যোগ করেন: কাফিরদের কাছ থেকেও মুক্তিপণ নেওয়া হবে না। দুই দলের জীবন ছিল দুই রকম। একদল থেকেছে উম্মাহর ভেতরে, আরেক দল দাঁড়িয়েছে প্রকাশ্যে তার বিরুদ্ধে। তবু আয়াতটি দুই দলের সামনেই একই দরজা বন্ধ করে দেয়।"
          },
          {
            "en": "Al-Qurtubi gives the purpose of the sentence in two Arabic words: ay'asahum min an-najat, He made them despair of rescue. The hypocrites had asked to be waited for and had called across the wall in hope. This verse ends the hope. Ma'arif al-Qur'an, writing on the passage that leads into it, observes that the disbelievers are not mentioned anywhere in the matter of the light, because in their case there is no question of such a light. Here, at the point of judgement, they are named again beside the hypocrites.",
            "bn": "বাক্যটির উদ্দেশ্য কুরতুবী বলেন দুটি আরবি শব্দে: আয়আসাহুম মিনান নাজাত, অর্থাৎ তাদের মুক্তির আশা শেষ করে দিলেন। মুনাফিকরা অনুরোধ করেছিল তাদের জন্য অপেক্ষা করতে, আশা নিয়ে দেয়ালের ওপার থেকে ডেকেছিল। এ আয়াত সেই আশার ইতি টানে। আগের আয়াতগুলোর আলোচনায় মাআরিফুল কুরআন লক্ষ করে, নূরের প্রসঙ্গে কাফিরদের কথা কোথাও আসেনি, কারণ তাদের বেলায় এমন নূর পাওয়ার প্রশ্নই ওঠে না। আর এখানে, ফয়সালার মুহূর্তে, মুনাফিকদের পাশে তাদের নাম আবার উচ্চারিত হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Taken in Their Place",
          "bn": "বদলে কিছুই নেওয়া হবে না"
        },
        "p": [
          {
            "en": "What is a fidya? At-Tabari defines it with two words, 'iwad and badal, a compensation and a substitute, and then spells out the transaction: it will not be taken from you in place of your punishment and torment, so that it frees you from Allah's punishment. Al-Baghawi uses the same pair in the other order, badal and 'iwad, and adds the purpose: by which you would ransom yourselves from the punishment. Al-Muyassar keeps the plain line: no compensation will be accepted from any one of you to ransom himself from Allah's punishment.",
            "bn": "ফিদইয়া জিনিসটা কী? তাবারী দুটি শব্দে এর সংজ্ঞা দেন: ইওয়াদ আর বাদাল, অর্থাৎ ক্ষতিপূরণ আর বদলি। তারপর লেনদেনটা খুলে বলেন: তোমাদের শাস্তি আর আযাবের বদলে তোমাদের কাছ থেকে এমন কিছু নেওয়া হবে না, যা তোমাদের আল্লাহর আযাব থেকে ছাড়িয়ে আনবে। বাগাভী একই দুটি শব্দ উল্টো ক্রমে আনেন, বাদাল আর ইওয়াদ, আর উদ্দেশ্যটাও জুড়ে দেন: যা দিয়ে তোমরা নিজেদের আযাব থেকে ছাড়িয়ে নিতে। মুয়াসসার সোজা কথায় বলে: আল্লাহর আযাব থেকে নিজেকে ছাড়াতে তোমাদের কারও কাছ থেকে কোনো বিনিময় কবুল করা হবে না।"
          },
          {
            "en": "Al-Qurtubi widens the list by one item: no substitute will be accepted from you, no compensation, and no other soul. A person might offer wealth, or might offer someone else to stand in his place, and the gloss closes both. The verb in the verse is yu'khadhu, will be taken. Every ransom needs someone willing to take it. In this world a creditor can accept a payment and let a debtor go; on that day the verse says plainly that nothing will be taken from these two groups at all.",
            "bn": "কুরতুবী তালিকায় আরও একটি জিনিস যোগ করেন: তোমাদের কাছ থেকে কোনো বদলি কবুল হবে না, কোনো ক্ষতিপূরণ না, অন্য কোনো প্রাণও না। মানুষ সম্পদ দিতে চাইতে পারে, আবার নিজের জায়গায় অন্য কাউকে দাঁড় করিয়ে দিতেও চাইতে পারে। কুরতুবীর ব্যাখ্যা দুটো পথই বন্ধ করে দেয়। আয়াতের ক্রিয়াটি ইউ'খাযু, নেওয়া হবে। মুক্তিপণ তখনই কাজে আসে, যখন কেউ তা নিতে রাজি থাকে। দুনিয়ায় পাওনাদার টাকা নিয়ে দেনাদারকে ছেড়ে দিতে পারে। সেদিনের কথা আয়াত সাফ জানিয়ে দেয়: এই দুই দলের কাছ থেকে কিছুই নেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Earth of Gold, and Again",
          "bn": "পৃথিবী ভরা সোনা, তারও দ্বিগুণ"
        },
        "p": [
          {
            "en": "Two commentators put a price on the refusal. Ibn Kathir explains the clause this way: if one of you came today with the earth's fill of gold, and as much again with it, to ransom himself from Allah's punishment, it would not be accepted from him. As-Sa'di says almost the same: had you offered as ransom the like of the earth in gold, and as much again, it would not have been accepted from you. The Qur'an uses this picture elsewhere, of the earth's fill of gold in 3:91 and of all that is on earth and as much again in 39:47.",
            "bn": "দুজন তাফসীরকার প্রত্যাখ্যানটার একটা দাম বসিয়ে দেখান। ইবন কাসীর এ অংশের ব্যাখ্যা করেন এভাবে: আজ তোমাদের কেউ যদি পৃথিবী ভরা সোনা নিয়ে আসে, সঙ্গে আনে তারও সমপরিমাণ, আল্লাহর আযাব থেকে নিজেকে ছাড়াতে, তবু তার কাছ থেকে তা কবুল করা হবে না। সা'দীও প্রায় একই কথা বলেন: পৃথিবীর সমান সোনা আর তার সঙ্গে আরও ততটা দিয়েও যদি তোমরা মুক্তিপণ দিতে চাইতে, তোমাদের কাছ থেকে তা নেওয়া হতো না। কুরআনের অন্য জায়গাতেও এই ছবি আছে: ৩:৯১ আয়াতে পৃথিবী ভরা সোনা, আর ৩৯:৪৭ আয়াতে পৃথিবীর সব কিছু, সঙ্গে তার সমপরিমাণ আরও।"
          },
          {
            "en": "No one owns the earth, let alone twice over. The commentators raise the price past anything a person could ever hold, and the answer stays the same. That says something about the present as well. The surah has just asked, in 57:11, who will lend Allah a goodly loan, and it returns to spending in 57:18. What is given now, in small amounts, is accepted and multiplied. What would be offered then, in impossible amounts, is refused. The difference between the two is not the size of the gift but the day on which it is given.",
            "bn": "পৃথিবীর মালিক কেউ নয়, তার দ্বিগুণের তো প্রশ্নই ওঠে না। তাফসীরকারেরা দামটা এমন উচ্চতায় তোলেন, যা কোনো মানুষের হাতে কখনো আসতে পারে না, তবু উত্তর বদলায় না। এ কথা বর্তমান সম্পর্কেও কিছু বলে। এই সূরাই একটু আগে ৫৭:১১ আয়াতে জিজ্ঞেস করেছে, কে আছে যে আল্লাহকে উত্তম ঋণ দেবে, আর ৫৭:১৮ আয়াতে সূরা আবার দানের কথায় ফিরবে। আজ অল্প অল্প করে যা দেওয়া হয়, তা কবুল হয়, বহুগুণ বাড়ে। সেদিন অসম্ভব পরিমাণে যা দিতে চাওয়া হবে, তা ফিরিয়ে দেওয়া হবে। এই দুইয়ের তফাতটা দানের পরিমাণে নয়, কোন দিনে দেওয়া হচ্ছে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya' or Ta' on One Verb",
          "bn": "এক ক্রিয়ায় ইয়া না তা"
        },
        "p": [
          {
            "en": "The verb was read in two ways, and each commentator gives his own list of readers. At-Tabari says the generality of the readers read yu'khadhu, with ya', and that Abu Ja'far al-Qari read it with ta', tu'khadhu. He judges the ya' reading the more correct of the two, while allowing that the other is also permissible. Al-Baghawi gives a longer list for the ta' reading: Abu Ja'far, Ibn 'Amir and Ya'qub read tu'khadhu, and the others read it with ya'.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়েছে, আর প্রত্যেক তাফসীরকার নিজের মতো করে ক্বারীদের নাম দেন। তাবারী বলেন, অধিকাংশ ক্বারী পড়েছেন ইউ'খাযু, ইয়া দিয়ে, আর আবু জা'ফর আল-কারী পড়েছেন তা দিয়ে, তু'খাযু। তাঁর বিচারে ইয়া-র পাঠটিই বেশি সঠিক, তবে অন্য পাঠটিকেও তিনি জায়েয বলে মেনে নেন। তা-র পাঠের জন্য বাগাভী আরও বড় তালিকা দেন: আবু জা'ফর, ইবন আমির আর ইয়াকুব পড়েছেন তু'খাযু, বাকিরা পড়েছেন ইয়া দিয়ে।"
          },
          {
            "en": "Al-Qurtubi names Ibn 'Amir and Ya'qub for the ta' reading and explains both sides. The common reading takes ya' because fidya is not a true feminine and because other words stand between the noun and its verb. Abu Hatim chose ta' because fidya is grammatically feminine; Abu 'Ubayd chose ya'. The three lists differ, so each is given here under its own author. The meaning does not change with the letter: on either reading, nothing is taken.",
            "bn": "কুরতুবী তা-র পাঠে নাম নেন ইবন আমির আর ইয়াকুবের, আর দুই পক্ষের কারণই ব্যাখ্যা করেন। সাধারণ পাঠে ইয়া এসেছে, কারণ ফিদইয়া শব্দটির স্ত্রীলিঙ্গ আসল নয়, আর বিশেষ্য ও ক্রিয়ার মাঝে অন্য শব্দ এসে ব্যবধান তৈরি করেছে। আবু হাতিম তা বেছে নিয়েছেন, কারণ ব্যাকরণে ফিদইয়া স্ত্রীলিঙ্গ। আবু উবাইদের পছন্দ ইয়া। তিনটি তালিকা এক নয়, তাই এখানে প্রত্যেকটি তার নিজের লেখকের নামে রাখা হলো। অক্ষর বদলালেও অর্থ বদলায় না: যে পাঠেই পড়া হোক, কিছুই নেওয়া হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where They Will Stay",
          "bn": "যেখানে তাদের থাকতে হবে"
        },
        "p": [
          {
            "en": "Ma'wakumu an-nar: your refuge is the Fire. The commentators gloss ma'wa with words of staying. At-Tabari: your lodging and your dwelling, the place you will live in on the Day of Resurrection, is the Fire. Al-Qurtubi: your place of stay and your abode. As-Sa'di: your settling place. Ibn Kathir: it is your destination, and to it you turn back. The abridged English Ibn Kathir puts it as the Fire being their final destination, to which they will return for residence. None of these words suggests a passing stop.",
            "bn": "মা'ওয়াকুমুন নার: তোমাদের আশ্রয়স্থল আগুন। মা'ওয়া শব্দের ব্যাখ্যায় তাফসীরকারেরা থাকার অর্থের শব্দই আনেন। তাবারী: তোমাদের বাসস্থান, তোমাদের ঘর, কিয়ামতের দিন যেখানে তোমরা থাকবে, তা আগুন। কুরতুবী: তোমাদের অবস্থানের জায়গা, তোমাদের ঠিকানা। সা'দী: তোমাদের স্থিতির জায়গা। ইবন কাসীর: এটাই তোমাদের গন্তব্য, এর দিকেই তোমাদের ফিরে যাওয়া। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে: আগুনই তাদের শেষ গন্তব্য, থাকার জন্য সেখানেই তারা ফিরবে। এর কোনো শব্দই সাময়িক বিরতির ইঙ্গিত দেয় না।"
          },
          {
            "en": "The verse ends with wa bi'sa al-masir, and wretched is the destination. At-Tabari: evil is the destination of whoever comes to the Fire. Al-Qurtubi: evil it is as a place of return and a destination. Al-Muyassar and as-Sa'di both make the Fire the subject of that word evil. Read together, the verse moves through three words of place and relation: ma'wa, the place of shelter; mawla, whoever takes charge of a person; and masir, the place a person ends up. The Fire fills all three.",
            "bn": "আয়াতের শেষ কথা ওয়া বি'সাল মাসীর: কত নিকৃষ্ট সেই গন্তব্য। তাবারী: যে আগুনে গিয়ে পৌঁছায়, তার গন্তব্য কতই না মন্দ। কুরতুবী: ফিরে যাওয়ার জায়গা আর গন্তব্য হিসেবে তা কতই না খারাপ। মুয়াসসার আর সা'দী দুজনেই 'নিকৃষ্ট' কথাটির কর্তা বানান আগুনকে। পুরো আয়াত একসঙ্গে পড়লে দেখা যায়, এতে আছে জায়গা আর সম্পর্কের তিনটি শব্দ। মা'ওয়া, যেখানে মানুষ আশ্রয় নেয়। মাওলা, যে মানুষের দায়িত্ব নেয়। আর মাসীর, শেষ পর্যন্ত যেখানে গিয়ে ঠেকে। তিনটির জায়গাই নিয়েছে আগুন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guardian Named Fire",
          "bn": "আগুন যখন অভিভাবক"
        },
        "p": [
          {
            "en": "Hiya mawlakum: it is your mawla. Most of the commentators read the word as awla bikum, more fitting for you. At-Tabari: the Fire is more fitting for you. Al-Muyassar: more fitting for you than any other abode. Ibn Kathir adds a reason: more fitting for you than any other abode, because of your disbelief and your doubt. Al-Baghawi joins two senses, your companion and more fitting for you, and gives his own reason: because of the sins you sent ahead. The cause is named differently in each, as doubt by Ibn Kathir and as sins by al-Baghawi.",
            "bn": "হিয়া মাওলাকুম: এটাই তোমাদের মাওলা। বেশির ভাগ তাফসীরকার শব্দটি পড়েন আওলা বিকুম অর্থে, অর্থাৎ তোমাদের জন্য বেশি উপযুক্ত। তাবারী: আগুনই তোমাদের জন্য বেশি উপযুক্ত। মুয়াসসার: অন্য যেকোনো ঠিকানার চেয়ে তোমাদের জন্য বেশি উপযুক্ত। ইবন কাসীর এর সঙ্গে কারণ জুড়ে দেন: অন্য যেকোনো ঠিকানার চেয়ে বেশি উপযুক্ত, তোমাদের কুফরি আর সন্দেহের কারণে। বাগাভী দুটি অর্থ একসঙ্গে আনেন, তোমাদের সঙ্গী আর তোমাদের জন্য বেশি উপযুক্ত, আর নিজের মতো কারণ দেন: তোমরা আগে যে গুনাহ পাঠিয়েছ, তার জন্য। কারণের নাম একেকজনের কাছে একেক রকম, ইবন কাসীরের কাছে সন্দেহ, বাগাভীর কাছে গুনাহ।"
          },
          {
            "en": "Two other readings stand beside this reading. As-Sa'di takes mawla as that which takes you in charge and gathers you to itself, so the Fire is pictured as claiming its people. Al-Qurtubi first defines the word: a mawla is whoever takes charge of a person's interests, and the word was then used for whatever stays close to a thing. He then reports, introduced with it is said, that the Fire owns their affair: Allah places life and understanding in it, so that it bursts with rage at the disbelievers, and for that reason it is addressed and answers in 50:30.",
            "bn": "এর পাশে আরও দুটি ব্যাখ্যা আছে। সা'দী মাওলা বলতে বোঝেন এমন কিছু, যে তোমাদের দায়িত্ব নিয়ে নেয় আর নিজের দিকে টেনে জড়িয়ে নেয়। এখানে আগুনের ছবি দাঁড়ায় এমন এক সত্তা হিসেবে, যে নিজের লোকদের দাবি করে। কুরতুবী আগে শব্দটির সংজ্ঞা দেন: মাওলা সে, যে মানুষের ভালোমন্দের দায়িত্ব নেয়। পরে শব্দটি ব্যবহার হয়েছে এমন কিছুর জন্যও, যা কোনো জিনিসের সঙ্গে লেগে থাকে। তারপর 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি মত আনেন: আগুন তাদের বিষয়ের মালিক হবে। আল্লাহ তাতে জীবন আর বোধ দেবেন, ফলে কাফিরদের উপর রাগে তা ফেটে পড়বে। এ কারণেই ৫০:৩০ আয়াতে তাকে সম্বোধন করা হয়েছে, আর সে জবাবও দিয়েছে।"
          },
          {
            "en": "These are three senses of one word: the more fitting place, the one that takes charge and gathers in, and the one that owns their affair. The commentators do not settle among them, and neither does this article. One thing they share is worth noticing. By al-Qurtubi's own definition, a mawla is the one who looks after a person's interests, a patron and protector. The verse gives that title to the Fire. Whatever guardians these people had relied on before that day, the only one left to claim them is the place of punishment.",
            "bn": "তাহলে একই শব্দের তিনটি অর্থ দাঁড়াল: সবচেয়ে উপযুক্ত জায়গা; যে দায়িত্ব নেয় আর নিজের দিকে টেনে নেয়; আর যে তাদের বিষয়ের মালিক। তাফসীরকারেরা এগুলোর কোনো একটিকে চূড়ান্ত করেননি, এই লেখাও করবে না। তবে একটি জিনিস লক্ষ করার মতো। কুরতুবীর নিজের সংজ্ঞায় মাওলা সে, যে মানুষের ভালোমন্দ দেখে, তার অভিভাবক আর রক্ষাকারী। আয়াতটি সেই উপাধি দিয়েছে আগুনকে। সেদিনের আগে এরা যত অভিভাবকের উপর ভরসা করেছিল, শেষে তাদের দাবি করার মতো বাকি থাকল কেবল শাস্তির জায়গাটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Now, Spoken Then",
          "bn": "বলা হবে তখন, শোনা এখন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is borrowed from elsewhere. As-Sa'di closes his comment with another passage of the Qur'an, 101:8 to 101:11: as for him whose scales are light, his abode is Hawiya, and what will make you know what that is? A fire, intensely hot. The ma'wa of this verse and the umm, the mother or abode, of that passage stand side by side in his note, and the Qur'an is allowed to explain itself without any added story.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর অন্য জায়গা থেকেও কোনো হাদীস ধার করে আনা হয়নি। সা'দী তাঁর ব্যাখ্যা শেষ করেন কুরআনেরই আরেকটি অংশ দিয়ে, ১০১:৮ থেকে ১০১:১১: আর যার পাল্লা হালকা হবে, তার ঠিকানা হাবিয়া। তুমি কি জানো সেটা কী? জ্বলন্ত আগুন। তাঁর টীকায় এ আয়াতের মা'ওয়া আর ওই অংশের উম্ম, অর্থাৎ মা বা আশ্রয়, পাশাপাশি দাঁড়িয়ে যায়। বাইরের কোনো কাহিনি না জুড়ে কুরআনকে দিয়েই কুরআনের ব্যাখ্যা হয়।"
          },
          {
            "en": "This needs saying plainly. The verse describes a scene on the Day of Resurrection: words spoken to hypocrites after they have been separated from the believers, and the fate of those who disbelieved. It names no living person and licenses nothing against anyone. It gives no one the right to call a fellow Muslim a munafiq, to read another person's heart, or to treat a neighbour, relative or community as one of the groups in this verse. Judgement on that day belongs to Allah, and the verse is addressed to each listener about himself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের একটি দৃশ্যের বর্ণনা দেয়: মু'মিনদের থেকে আলাদা করে দেওয়ার পর মুনাফিকদের যা বলা হবে, আর কুফরিকারীদের পরিণতি কী হবে। এতে কোনো জীবিত মানুষের নাম নেই, কারও বিরুদ্ধে কোনো কিছুর অনুমতিও নেই। এ আয়াত দেখিয়ে কোনো মুসলিম ভাইকে মুনাফিক বলার, অন্যের মনের খবর পড়ে ফেলার, বা কোনো প্রতিবেশী, আত্মীয় কিংবা জনগোষ্ঠীকে এই দুই দলের কাতারে ফেলার অধিকার কারও নেই। সেদিনের ফয়সালা আল্লাহর হাতে। আর আয়াতটি প্রত্যেক শ্রোতাকে কথা বলে তার নিজের ব্যাপারে।"
          },
          {
            "en": "The reply will be spoken on that day, but it is recited now, while every door it closes is still open. Faith is still accepted, giving is still multiplied, and turning back is still received. The next verse, 57:16, turns at once to the believers and asks whether the time has not come for their hearts to be humbled. The order is a mercy. First the reader hears what cannot be bought on that day; then the reader is asked what is being done with this day.",
            "bn": "জবাবটা উচ্চারিত হবে সেদিন, কিন্তু তিলাওয়াত হচ্ছে এখন, যখন এর বন্ধ করা প্রতিটি দরজা এখনো খোলা। ঈমান এখনো কবুল হয়, দান এখনো বহুগুণ বাড়ে, ফিরে এলে এখনো গ্রহণ করা হয়। পরের আয়াত, ৫৭:১৬, সঙ্গে সঙ্গে মু'মিনদের দিকে ফিরে জিজ্ঞেস করে, তাদের হৃদয় বিনীত হওয়ার সময় কি এখনো আসেনি? এই ক্রমটাই এক রহমত। পাঠক আগে শোনেন, সেদিন কী কেনা যাবে না। তারপর তাঁকে জিজ্ঞেস করা হয়, আজকের দিনটা নিয়ে তিনি কী করছেন।"
          }
        ]
      }
    ]
  },
  "57:16": {
    "sections": [
      {
        "h": {
          "en": "Asked After the Wall",
          "bn": "প্রাচীরের দৃশ্যের পরে"
        },
        "p": [
          {
            "en": "Alam ya'ni li-lladhina amanu an takhsha'a qulubuhum li-dhikri-llahi wa ma nazala mina al-haqq: has the time not come for those who believe that their hearts should humble themselves at the remembrance of Allah and at the truth that has come down? The verse follows directly on 57:12 to 57:15, where the believers walk with their light running before them, the hypocrites beg to borrow some of it, and a wall with a gate is set between the two groups.",
            "bn": "আলাম ইয়া'নি লিল্লাযীনা আমানূ আন তাখশাআ কুলূবুহুম লিযিকরিল্লাহি ওয়া মা নাযালা মিনাল হাক্ক: যারা ঈমান এনেছে, তাদের জন্য কি এখনো সময় আসেনি যে আল্লাহর জিকিরে আর নাযিল হওয়া সত্যের সামনে তাদের অন্তর বিনীত হবে? আয়াতটি আসে ঠিক ৫৭:১২ থেকে ৫৭:১৫ আয়াতের পরে। সেখানে মুমিনরা হাঁটছে, তাদের নূর ছুটছে সামনে সামনে। মুনাফিকরা সেই নূর থেকে একটু ধার চাইছে। আর দুই দলের মাঝখানে খাড়া হয়ে গেছে দরজাওয়ালা এক প্রাচীর।"
          },
          {
            "en": "As-Sa'di reads that order as the reason for the verse's tone. Once the state of the believing men and women and of the hypocrite men and women in the next life has been described, he says, that is the kind of thing which calls hearts to humility before their Lord and to lowliness before His greatness; so Allah reproached the believers for falling short of it. The scene of the wall was meant to move them. The question asks why it has not, or not enough.",
            "bn": "সা'দী এই ক্রমের মধ্যেই আয়াতের সুরের কারণ খুঁজে পান। তাঁর কথা হলো, আখিরাতে মুমিন নারী-পুরুষ আর মুনাফিক নারী-পুরুষের হাল কেমন হবে, তা শোনার পর অন্তরের তো রবের সামনে বিনীত হওয়ার কথা, তাঁর মহত্ত্বের সামনে নত হওয়ার কথা। এখানে কমতি ছিল বলেই আল্লাহ মুমিনদের ভর্ৎসনা করলেন। প্রাচীরের ওই দৃশ্য তাদের নাড়া দেওয়ার কথা ছিল। প্রশ্নটা আসলে জানতে চায়, কেন নাড়া দেয়নি, কিংবা কেন যথেষ্ট দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reproach Between Intimates",
          "bn": "ঘনিষ্ঠজনের অনুযোগ"
        },
        "p": [
          {
            "en": "The opening is a negated question. At-Tabari glosses it as alam yahin, has it not come due; the Muyassar writes the word for time in outright, has the time not come; as-Sa'di has, has the moment not arrived in which their hearts soften. Al-Qurtubi gives the root sense as drawing near and falling due, quotes a line of poetry built on the same phrase, and notes that al-Hasan read alamma ya'ni, a form that denies something claimed to have already happened.",
            "bn": "শুরুটা একটা না-বোধক প্রশ্ন। তাবারী এর ব্যাখ্যা দেন 'আলাম ইয়াহিন' দিয়ে: সময় কি হয়নি? মুয়াসসার 'সময়' শব্দটা সরাসরি বসিয়ে দেয়: সেই সময় কি আসেনি? সা'দীর ভাষায়: সেই মুহূর্ত কি আসেনি, যখন তাদের অন্তর নরম হবে? কুরতুবী মূল অর্থ বলেন কাছে আসা আর সময় হয়ে যাওয়া। একই বাক্যাংশে গাঁথা একটি কবিতার চরণও তিনি উদ্ধৃত করেন। আর জানান, হাসান পড়েছেন 'আলাম্মা ইয়া'নি'। এই রূপটি এমন কিছুকে নাকচ করে, যা ঘটে গেছে বলে দাবি করা হচ্ছে।"
          },
          {
            "en": "Al-Qurtubi calls the verse an 'itab, a reproach, which is Ibn Mas'ud's word for it, and quotes al-Khalil's definition: 'itab is the speech of one who presumes on closeness, and a reminder of a hurt that was felt. It is the language of a relationship, not of a verdict. Al-Qurtubi also records a remark of al-Hasan: He found them slow, while they were the most beloved of His creation to Him. A reproach of this kind measures how much was expected.",
            "bn": "কুরতুবী আয়াতটিকে বলেন ইতাব, মানে অনুযোগ। শব্দটা ইবন মাসউদ (রাঃ)-এরই। খলীলের দেওয়া সংজ্ঞাও তিনি তুলে ধরেন: ইতাব হলো ঘনিষ্ঠতার ভরসায় কথা বলা, আর মনে লাগা কষ্টের কথা মনে করিয়ে দেওয়া। এ ভাষা সম্পর্কের, রায় ঘোষণার নয়। কুরতুবী হাসানের একটি মন্তব্যও আনেন: আল্লাহ তাদের ধীর পেলেন, অথচ তাঁর সৃষ্টির মধ্যে তারাই ছিল তাঁর সবচেয়ে প্রিয়। এমন অনুযোগ আসলে মেপে দেখায়, কার কাছে কতটা আশা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Softened, Then Obedient",
          "bn": "আগে কোমলতা, পরে আনুগত্য"
        },
        "p": [
          {
            "en": "Takhsha'a is glossed differently by each commentator, and the differences show what the word holds. At-Tabari: that their hearts become soft for the remembrance of Allah and so submit to Him; from Ibn 'Abbas he records, that their hearts obey. Al-Qurtubi: that they become lowly and soft. Al-Baghawi lines up three verbs: become tender, soft and submissive. Ibn Kathir describes a sequence: the heart softens at remembrance, admonition and hearing the Qur'an, then understands it, yields to it, listens to it and obeys.",
            "bn": "তাখশাআ শব্দের ব্যাখ্যা একেক মুফাসসির একেকভাবে দেন, আর সেই পার্থক্যেই ধরা পড়ে শব্দটার ভেতরে কী কী আছে। তাবারী বলেন: আল্লাহর জিকিরে তাদের অন্তর নরম হবে, ফলে তাঁর সামনে নত হবে। ইবন আব্বাস থেকে তিনি আনেন: তাদের অন্তর আনুগত্য করবে। কুরতুবীর ভাষায়: বিনয়ে অবনত হবে, নরম হবে। বাগাভী পরপর তিনটি ক্রিয়া বসান: কোমল হবে, নরম হবে, নত হবে। ইবন কাসীর একটা ধারা দেখান। জিকির, নসিহত আর কুরআন শোনার সময় অন্তর নরম হয়, তারপর তা বোঝে, মেনে নেয়, কান পাতে আর আনুগত্য করে।"
          },
          {
            "en": "Ma'arif al-Qur'an carries the same breadth into English, citing Ibn Kathir: to soften, to be receptive to advice, to be obedient, to submit; and it adds, from Ruh al-Ma'ani, a complete willingness to yield to the divine commands and prohibitions without laxity. As-Sa'di likewise joins softening to compliance with the Qur'an's commands and restraints. On these readings softness is the first link in a chain that ends in action, and a heart that melts but never obeys has not finished the verb.",
            "bn": "মাআরিফুল কুরআনও ইবন কাসীরের বরাতে এই বিস্তারটা ধরে রাখে: নরম হওয়া, উপদেশের জন্য খোলা থাকা, অনুগত হওয়া, আত্মসমর্পণ করা। রূহুল মাআনী থেকে সে আরও যোগ করে: আল্লাহর আদেশ-নিষেধ পুরোপুরি মেনে নেওয়ার প্রস্তুতি, পালনে কোনো ঢিলেমি ছাড়াই। সা'দীও নরম হওয়ার সঙ্গে জুড়ে দেন কুরআনের আদেশ ও নিষেধের সামনে মাথা নোয়ানো। এসব ব্যাখ্যায় কোমলতা এক শিকলের প্রথম কড়া, যার শেষ মাথায় আছে আমল। যে অন্তর গলে যায় অথচ কখনো মানে না, তার বেলায় ক্রিয়াটা এখনো অসম্পূর্ণ।"
          },
          {
            "en": "The heart softens for two things: dhikr Allah and ma nazala mina al-haqq. As-Sa'di takes the remembrance of Allah to be the Qur'an itself, and the truth sent down to be what Muhammad ﷺ brought. At-Tabari and al-Baghawi identify the truth sent down as the Qur'an. At-Tabari reports that Nafi' and Shayba read nazala, came down, while most readers read nazzala, sent down, and he accepts both because their meanings are close; al-Baghawi lists Hafs from 'Asim with Nafi', the reading printed above.",
            "bn": "অন্তর নরম হবে দুটি জিনিসের সামনে: আল্লাহর জিকির, আর নাযিল হওয়া সত্য। সা'দী আল্লাহর জিকির বলতে কুরআনকেই বোঝেন, আর নাযিল হওয়া সত্য বলতে বোঝেন মুহাম্মাদ ﷺ যা নিয়ে এসেছেন। তাবারী ও বাগাভীর মতে নাযিল হওয়া সত্য হলো কুরআন। তাবারী জানান, নাফি' ও শাইবা পড়েছেন 'নাযালা', মানে নেমে এসেছে। বাকি অধিকাংশ কারী পড়েছেন 'নাযযালা', মানে নাযিল করেছেন। অর্থ কাছাকাছি বলে তিনি দুটোকেই সঠিক মানেন। বাগাভী নাফি'-এর পাশে আসিম থেকে হাফসের নামও রাখেন। উপরে ছাপা আয়াতটি সেই পাঠেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Years After Islam",
          "bn": "ইসলামের চার বছর পর"
        },
        "p": [
          {
            "en": "Muslim records in his Sahih from Ibn Mas'ud (RA): 'Between our becoming Muslims and Allah reproaching us with this verse, Has the time not come for those who believe that their hearts should humble themselves at the remembrance of Allah, there were only four years.' That is the whole report. Ibn Kathir cites it from Muslim, noting that it stands near the end of the book, and adds that an-Nasa'i records it in his commentary on this verse; al-Qurtubi and al-Baghawi cite it too.",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন: 'আমাদের ইসলাম গ্রহণ আর আল্লাহ যখন এই আয়াত দিয়ে আমাদের অনুযোগ করলেন, যারা ঈমান এনেছে তাদের জন্য কি এখনো সময় আসেনি যে আল্লাহর জিকিরে তাদের অন্তর বিনীত হবে, এ দুয়ের মাঝে ছিল মাত্র ৪ বছর।' পুরো বর্ণনা এটুকুই। ইবন কাসীর এটি মুসলিম থেকে আনেন এবং জানান, গ্রন্থের শেষ দিকে এর অবস্থান। নাসাঈও এই আয়াতের তাফসীরে এটি বর্ণনা করেছেন বলে তিনি যোগ করেন। কুরতুবী ও বাগাভীও বর্ণনাটি উদ্ধৃত করেন।"
          },
          {
            "en": "A second report puts the interval differently. Ibn Kathir gives, through 'Abd Allah ibn al-Mubarak, from Qatada, from Ibn 'Abbas: Allah found the hearts of the Emigrants slow, and reproached them at the head of thirteen years from the start of the Qur'an's revelation. Al-Baghawi and al-Qurtubi cite it with the believers in place of the Emigrants. Ma'arif al-Qur'an sets the two figures side by side and closes with, Allah knows best. None of them grades the thirteen-year report.",
            "bn": "আরেকটি বর্ণনা ব্যবধানটা বলে অন্যভাবে। ইবন কাসীর আবদুল্লাহ ইবনুল মুবারকের সূত্রে, কাতাদা থেকে, ইবন আব্বাস থেকে আনেন: আল্লাহ মুহাজিরদের অন্তর ধীর পেলেন, তাই কুরআন নাযিল শুরুর তেরো বছরের মাথায় তাদের অনুযোগ করলেন। বাগাভী ও কুরতুবীও বর্ণনাটি আনেন, তবে মুহাজিরদের জায়গায় বলেন মুমিনদের কথা। মাআরিফুল কুরআন দুটি হিসাব পাশাপাশি রেখে শেষ করে এই কথায়: আল্লাহই ভালো জানেন। তেরো বছরের বর্ণনাটির মান তাঁদের কেউ উল্লেখ করেননি।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both bring in, under this verse, a saying through Qatada: it was mentioned to us that Shaddad ibn Aws used to report from the Messenger of Allah ﷺ, The first thing to be lifted from people is khushu'. At-Tabari then gives a second chain in which Qatada says only that Shaddad used to say it, as his own words. Neither commentator names a hadith collection or a grading, so the saying stands here as their report, with the chain left as they give it.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই এই আয়াতের আলোচনায় কাতাদার সূত্রে একটি কথা আনেন: আমাদের কাছে উল্লেখ করা হয়েছে যে শাদ্দাদ ইবন আওস আল্লাহর রাসূল ﷺ থেকে বর্ণনা করতেন, মানুষের মধ্য থেকে সবার আগে তুলে নেওয়া হবে খুশু। তাবারী এরপর আরেকটি সূত্র দেন। সেখানে কাতাদা শুধু বলেন, শাদ্দাদ নিজেই কথাটা বলতেন। দুজনের কেউ কোনো হাদীসগ্রন্থের নাম বা মান উল্লেখ করেননি। তাই কথাটা এখানে তাঁদের বর্ণনা হিসেবেই রইল, সূত্রের অবস্থা যেমন তাঁরা দিয়েছেন তেমনই।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers, or Believers in Name",
          "bn": "মুমিন, নাকি মুখে মুমিন"
        },
        "p": [
          {
            "en": "Who is being addressed? Al-Baghawi reports from al-Kalbi and Muqatil that the verse came down about the hypocrites a year after the Emigration. They kept asking Salman al-Farisi to tell them the wonders of the Torah; 12:3 came down, then, in al-Baghawi's telling, 39:23, and when they returned to the same request, this verse came. On that reading, al-Baghawi says, those who believe means those who believe in public and with the tongue. Al-Qurtubi gives the same account, and from as-Suddi: those who believed outwardly and hid disbelief.",
            "bn": "আয়াতটির সম্বোধন কার প্রতি? বাগাভী কালবী ও মুকাতিল থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছিল হিজরতের এক বছর পর, মুনাফিকদের সম্পর্কে। তারা বারবার সালমান ফারসীকে ধরত তাওরাতের আজব কাহিনি শোনানোর জন্য। তখন নাযিল হলো ১২:৩, বাগাভীর বর্ণনায় এরপর ৩৯:২৩। তারা আবার একই আবদার নিয়ে ফিরলে নাযিল হলো এই আয়াত। বাগাভী বলেন, এ ব্যাখ্যায় 'যারা ঈমান এনেছে' মানে যারা প্রকাশ্যে, মুখে মুখে ঈমান এনেছে। কুরতুবীও একই ঘটনা আনেন, আর সুদ্দী থেকে বলেন: যারা বাইরে ঈমান দেখিয়ে ভেতরে কুফর লুকিয়েছিল।"
          },
          {
            "en": "Al-Baghawi then says that others hold it came down about the believers, and cites Ibn Mas'ud and Ibn 'Abbas. Al-Qurtubi records a further view: the address is to those who believed in Musa and 'Isa (AS) but not yet in Muhammad ﷺ, because soon after this comes 57:19, on those who believe in Allah and His messengers; the sense would be, has the time not come for believers in the Torah and the Gospel to soften toward the Qur'an. Al-Qurtubi introduces each of these views with it is said.",
            "bn": "বাগাভী এরপর বলেন, অন্যদের মতে আয়াতটি নাযিল হয়েছে মুমিনদের সম্পর্কেই, আর সাক্ষ্য হিসেবে আনেন ইবন মাসউদ ও ইবন আব্বাসের বর্ণনা। কুরতুবী আরেকটি মত লিখে রাখেন: সম্বোধন তাদের প্রতি, যারা মূসা ও ঈসা (আঃ)-এর প্রতি ঈমান এনেছিল কিন্তু তখনো মুহাম্মাদ ﷺ-এর প্রতি আনেনি। কারণ এর অল্প পরেই আসে ৫৭:১৯, যেখানে কথা হচ্ছে আল্লাহ ও তাঁর রাসূলদের প্রতি ঈমান আনা লোকদের নিয়ে। তাহলে অর্থ দাঁড়ায়: তাওরাত ও ইঞ্জীলে বিশ্বাসীদের জন্য কি কুরআনের প্রতি নরম হওয়ার সময় আসেনি? কুরতুবী এর প্রতিটি মত আনেন 'বলা হয়' দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Span Grew Long",
          "bn": "যখন দীর্ঘ হলো কাল"
        },
        "p": [
          {
            "en": "Wa la yakunu ka-lladhina utu al-kitaba min qablu: and that they not be like those given the Book before. Al-Qurtubi gives two parsings: the verb is joined to that their hearts should humble, so it is still part of the question; or it is a direct prohibition, supported by the reading la takunu, do not be, from Ruways from Ya'qub. At-Tabari takes the first. Those given the Book, he says, are the Children of Israel, and the Book is the Torah and the Gospel; Ibn Kathir and al-Baghawi say the Jews and the Christians.",
            "bn": "ওয়া লা ইয়াকূনূ কাল্লাযীনা ঊতুল কিতাবা মিন কাবলু: আর তারা যেন তাদের মতো না হয়, যাদের আগে কিতাব দেওয়া হয়েছিল। কুরতুবী বাক্যটির গঠন দুইভাবে দেখান। এক, ক্রিয়াটি 'তাদের অন্তর বিনীত হবে'-এর সঙ্গে জোড়া, তাই এটিও প্রশ্নেরই অংশ। দুই, এটি সরাসরি নিষেধ, আর তার পক্ষে আছে ইয়াকূব থেকে রুওয়াইসের পাঠ 'লা তাকূনূ', তোমরা হয়ো না। তাবারী প্রথমটি গ্রহণ করেন। তাঁর মতে কিতাবপ্রাপ্তরা হলো বনী ইসরাঈল, আর কিতাব মানে তাওরাত ও ইঞ্জীল। ইবন কাসীর ও বাগাভী বলেন ইহুদি ও খ্রিস্টানদের কথা।"
          },
          {
            "en": "Fa-tala 'alayhimu al-amad: and the span grew long over them. At-Tabari explains the span as the time between them and Musa (AS), and records from Mujahid that al-amad means ad-dahr, long time. Al-Baghawi has the time between them and their prophets. Muqatil ibn Hayyan, as al-Qurtubi reports him, reads it of the believers among the People of the Book, who found the sending of the Prophet ﷺ long in coming. As-Sa'di describes a span in which heedlessness went on unbroken until their faith wasted away and their certainty was gone.",
            "bn": "ফাতালা আলাইহিমুল আমাদ: তারপর তাদের উপর দিয়ে দীর্ঘ কাল পেরিয়ে গেল। তাবারী এই কালকে বলেন তাদের আর মূসা (আঃ)-এর মাঝের সময়। মুজাহিদ থেকে তিনি আনেন, আমাদ মানে দাহর, দীর্ঘ যুগ। বাগাভীর কথায়, তাদের আর তাদের নবীদের মাঝের সময়। কুরতুবী মুকাতিল ইবন হাইয়ানের ব্যাখ্যা আনেন: এখানে কথা কিতাবধারীদের মধ্যকার মুমিনদের নিয়ে, নবী ﷺ-এর আগমন যাদের কাছে বড় দেরি মনে হয়েছিল। সা'দীর বর্ণনায় এ এমন এক কাল, যাতে গাফলত একটানা চলতে থাকে। শেষে ঈমান ক্ষয়ে যায়, ইয়াকীন হারিয়ে যায়।"
          },
          {
            "en": "Fa-qasat qulubuhum: so their hearts hardened. At-Tabari: hardened against good deeds, and grew firm in settling into disobedience to Allah. Al-Baghawi, from Ibn 'Abbas: they inclined to this world and turned away from Allah's admonitions. Ibn Kathir traces a chain of causes: they altered the Book in their hands, sold it for a small price, threw it behind their backs, took up conflicting opinions, followed men blindly in religion, and took their scholars and monks as lords; then their hearts hardened, so that neither promise nor warning softened them.",
            "bn": "ফাকাসাত কুলূবুহুম: ফলে তাদের অন্তর কঠিন হয়ে গেল। তাবারী বলেন: ভালো কাজের বেলায় কঠিন হয়ে গেল, আর আল্লাহর নাফরমানিতে থিতু হয়ে বসার দিকে শক্ত হলো। বাগাভী ইবন আব্বাস থেকে আনেন: তারা দুনিয়ার দিকে ঝুঁকে পড়ল, আল্লাহর নসিহত থেকে মুখ ফিরিয়ে নিল। ইবন কাসীর কারণগুলো ধাপে ধাপে সাজান। তারা হাতের কিতাব বদলে ফেলল, সামান্য দামে বেচে দিল, পিঠের পেছনে ছুঁড়ে ফেলল। পরস্পরবিরোধী মতের পেছনে ছুটল, দ্বীনের ব্যাপারে মানুষের অন্ধ অনুসরণ করল, আলেম ও দরবেশদের রব বানিয়ে নিল। তখনই তাদের অন্তর কঠিন হলো। ফলে না ওয়াদা তাদের নরম করে, না সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Many of Them, Not All",
          "bn": "অনেকে, সবাই নয়"
        },
        "p": [
          {
            "en": "Wa kathirun minhum fasiqun: and many of them are disobedient. At-Tabari: many of those given the Book before the community of Muhammad ﷺ. Ibn Kathir: disobedient in deeds, with corrupt hearts and void works, and he cites 5:13, where hearts are made hard and words are moved from their places. The Muyassar: departing from obedience to Allah. Al-Baghawi: those who abandoned belief in 'Isa (AS) and Muhammad ﷺ. Muqatil ibn Hayyan, in al-Qurtubi: those who invented monasticism, the people of the hermit cells.",
            "bn": "ওয়া কাসীরুম মিনহুম ফাসিকূন: আর তাদের অনেকেই নাফরমান। তাবারীর মতে, মুহাম্মাদ ﷺ-এর উম্মতের আগে যাদের কিতাব দেওয়া হয়েছিল, তাদের অনেকে। ইবন কাসীর বলেন: আমলে নাফরমান, তাদের অন্তর নষ্ট, আমল বাতিল। সমর্থনে তিনি আনেন ৫:১৩, যেখানে অন্তর কঠিন করে দেওয়ার আর শব্দকে তার জায়গা থেকে সরিয়ে দেওয়ার কথা আছে। মুয়াসসার বলে: আল্লাহর আনুগত্য থেকে বেরিয়ে যাওয়া লোক। বাগাভীর মতে, যারা ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর প্রতি ঈমান ছেড়ে দিয়েছিল। কুরতুবীর বর্ণনায় মুকাতিল ইবন হাইয়ান বলেন: যারা বৈরাগ্য উদ্ভাবন করেছিল, নির্জন কুটিরের বাসিন্দারা।"
          },
          {
            "en": "Al-Qurtubi also records that a group of them held to the religion of 'Isa (AS) until the Prophet ﷺ was sent and then believed in him, while another group turned back from it, and those are the ones Allah called disobedient. The word is many, not all. And this needs saying plainly: the verse describes what its text describes, a past pattern named as a warning to believers, and it licenses nothing against any living person or community, Jewish, Christian or any other.",
            "bn": "কুরতুবী আরও লেখেন, তাদের একদল ঈসা (আঃ)-এর দ্বীনের উপর অটল ছিল, শেষে নবী ﷺ প্রেরিত হলে তাঁর প্রতি ঈমান আনে। আরেক দল সেই দ্বীন থেকে সরে গিয়েছিল, আর আল্লাহ তাদেরকেই নাফরমান বলেছেন। শব্দটা 'অনেকে', 'সবাই' নয়। কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল তা-ই বর্ণনা করে, যা তার ভাষ্যে আছে: অতীতের এক ধারা, যা মুমিনদের সতর্ক করতে তুলে ধরা হয়েছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ, এ আয়াত কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "The commentators turn the warning back on the believers themselves. At-Tabari records that a man told Ibn Mas'ud, ruined is whoever does not command good and forbid evil, and Ibn Mas'ud replied: ruined is the one whose heart does not know good and does not reject evil. He went on: when the span grew long over the Children of Israel and their hearts hardened, they invented a book of their own that their hearts fancied, and one man among them kept the Book of Allah in a horn at his chest.",
            "bn": "তাফসীরকারেরা সতর্কবাণীটা ফিরিয়ে দেন মুমিনদের দিকেই। তাবারী বর্ণনা করেন, এক লোক ইবন মাসউদ (রাঃ)-কে বলল, যে সৎকাজের আদেশ দেয় না আর অসৎকাজে নিষেধ করে না, সে ধ্বংস হয়ে গেছে। ইবন মাসউদ জবাব দিলেন: ধ্বংস হয়েছে সে, যার অন্তর ভালোকে চেনে না আর মন্দকে অস্বীকার করে না। তারপর তিনি বললেন, বনী ইসরাঈলের উপর দিয়ে যখন দীর্ঘ কাল কেটে গেল আর তাদের অন্তর কঠিন হলো, তারা নিজেরাই একটা কিতাব বানিয়ে নিল, যা তাদের মনে ধরেছিল। আর তাদের একজন আল্লাহর কিতাব একটা শিঙের খোলে ভরে বুকে ঝুলিয়ে রাখল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain for a Hardened Heart",
          "bn": "কঠিন অন্তরে বৃষ্টি"
        },
        "p": [
          {
            "en": "The next verse, 57:17, opens with know that Allah gives life to the earth after its death. Ibn Kathir, in the abridged English, reads it with this one: He brings softness to hearts after they have hardened, guides the confused after they strayed, and relieves hardships after they have tightened; as He revives dry ground with abundant rain, He guides hardened hearts with the proofs of the Qur'an. 39:23, one of the verses named in the occasion reports above, pictures the end of that road: skins and hearts softening to Allah's remembrance.",
            "bn": "পরের আয়াত ৫৭:১৭ শুরু হয় এভাবে: জেনে রেখো, আল্লাহ মৃত্যুর পর জমিনকে জীবিত করেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর আয়াতটিকে পড়ে এই আয়াতের সঙ্গে মিলিয়ে। কঠিন হয়ে যাওয়ার পর তিনি অন্তরে কোমলতা আনেন, দিশেহারাকে পথ দেখান, আর কষ্ট তীব্র হওয়ার পর তা হালকা করেন। যেমন প্রচুর বৃষ্টি দিয়ে তিনি শুকনো মাটিকে জীবিত করেন, তেমনি কুরআনের দলিল-প্রমাণ দিয়ে কঠিন অন্তরকে পথ দেখান। উপরের নাযিলের বর্ণনায় যেসব আয়াতের নাম এসেছে, তার একটি ৩৯:২৩। সে আয়াত পথের শেষ মাথাটা দেখায়: আল্লাহর জিকিরে চামড়া আর অন্তর নরম হয়ে আসে।"
          },
          {
            "en": "The commentators also record how the verse was carried. Al-Baghawi reports, without a chain, that Abu Musa al-Ash'ari called in the Qur'an reciters of Basra, 300 men, and told them: recite it, and let the span not grow long over you so that your hearts harden as the hearts of those before you hardened. Al-Qurtubi tells that al-Fudayl ibn 'Iyad, climbing walls at night toward a girl he had fallen for, heard a reciter read this verse and turned back, saying: yes, by Allah, it has come.",
            "bn": "আয়াতটি মানুষ কীভাবে বুকে ধরে রেখেছিল, তাফসীরকারেরা তা-ও লিখে রাখেন। বাগাভী সূত্র ছাড়াই বর্ণনা করেন, আবূ মূসা আশআরী (রাঃ) বসরার ৩০০ জন কুরআন-পাঠককে ডেকে বলেছিলেন: তোমরা কুরআন পড়ো, আর খেয়াল রেখো তোমাদের উপর দিয়ে যেন দীর্ঘ কাল না কাটে। তাহলে তোমাদের অন্তরও কঠিন হয়ে যাবে, যেমন কঠিন হয়েছিল তোমাদের আগের লোকদের অন্তর। কুরতুবী জানান, ফুযাইল ইবন ইয়ায রাতের বেলা দেয়াল বেয়ে উঠছিলেন এক মেয়ের কাছে যাওয়ার জন্য। তখন শুনলেন কেউ এই আয়াত পড়ছে। তিনি পিছু হটে নেমে এলেন আর বলতে লাগলেন: হ্যাঁ, আল্লাহর কসম, সময় এসে গেছে।"
          },
          {
            "en": "As-Sa'di draws the practical rule. Hearts need, at every moment, to be reminded of what Allah has sent down and to be addressed with wisdom, and heedlessness of this is a cause of the heart's hardness and the eye's dryness. He also reads the verse as an urging to strive for a humble heart, to recall Allah's admonitions at all times, and to take account of oneself. The question is answered by the reader, in the reading, and al-Fudayl's answer is the one it expects.",
            "bn": "সা'দী এখান থেকে একটা কাজের নিয়ম বের করেন। অন্তরকে প্রতিটি মুহূর্তে আল্লাহর নাযিল করা কথা মনে করিয়ে দিতে হয়, হিকমতের কথায় তার সঙ্গে আলাপ চালাতে হয়। এ ব্যাপারে গাফলতই অন্তর কঠিন হওয়ার আর চোখ শুকিয়ে যাওয়ার কারণ। তাঁর মতে আয়াতটি তাগিদ দেয় অন্তরে খুশু আনার চেষ্টা করতে, সব সময় আল্লাহর নসিহত মনে রাখতে, আর নিজের হিসাব নিজে নিতে। প্রশ্নটার জবাব দেবেন পাঠক নিজেই, পড়তে পড়তেই। আর ফুযাইলের জবাবটাই সেই জবাব, যা প্রশ্নটা শুনতে চায়।"
          }
        ]
      }
    ]
  },
  "57:18": {
    "sections": [
      {
        "h": {
          "en": "The Lender Asked For, Then Found",
          "bn": "ঋণদাতার খোঁজ, তারপর তার দেখা"
        },
        "p": [
          {
            "en": "Inna l-mussaddiqina wa l-mussaddiqati wa aqradu llaha qardan hasanan yuda'afu lahum wa lahum ajrun karim: indeed, the men who give in charity and the women who give in charity, and who have lent Allah a goodly loan, it will be multiplied for them, and theirs is a noble reward. Twelve Arabic words. Seven verses earlier, 57:11 asked a question in almost the same words: who is it that will lend Allah a goodly loan, so that He multiplies it for him, and his is a noble reward?",
            "bn": "ইন্নাল মুসসাদ্দিকীনা ওয়াল মুসসাদ্দিকাতি ওয়া আকরাদুল্লাহা কারদান হাসানান ইউদা'আফু লাহুম ওয়া লাহুম আজরুন কারীম: নিশ্চয়ই দানশীল পুরুষ ও দানশীলা নারী, আর যারা আল্লাহকে উত্তম ঋণ দিয়েছে, তাদের জন্য তা বহুগুণ বাড়িয়ে দেওয়া হবে, আর তাদের জন্য আছে মর্যাদাপূর্ণ প্রতিদান। আরবিতে মাত্র বারোটি শব্দ। সাতটি আয়াত আগে ৫৭:১১ প্রায় এই শব্দগুলো দিয়েই একটা প্রশ্ন রেখেছিল: কে আছে, যে আল্লাহকে উত্তম ঋণ দেবে, তিনি তার জন্য তা বহুগুণ করে দেবেন, আর তার জন্য আছে মর্যাদাপূর্ণ প্রতিদান?"
          },
          {
            "en": "The two verses are twins, and the second reads like an answer to the first. In 57:11 the lender is sought in the singular, as an open question. Here a whole company answers, men and women together, described in the past tense as people who have already lent. In between, the surah has shown the light of the Day and the dividing wall, called believing hearts to humility, and pointed to dead earth brought back to life. Then it returns to giving.",
            "bn": "দুটি আয়াত যেন যমজ, আর দ্বিতীয়টি পড়লে মনে হয় প্রথমটির জবাব। ৫৭:১১ আয়াতে ঋণদাতাকে খোঁজা হয়েছে একবচনে, খোলা প্রশ্নের মতো। এখানে জবাবে দাঁড়িয়ে আছে পুরো একটা দল, পুরুষ ও নারী একসঙ্গে। অতীতকালের ক্রিয়ায় তাদের বর্ণনা, যেন ঋণ তারা দিয়েই ফেলেছে। প্রশ্ন আর জবাবের মাঝখানে সূরাটি কিয়ামতের দিনের নূর আর সেই দিনের প্রাচীর দেখিয়েছে, মু'মিনদের অন্তরকে বিনয়ের দিকে ডেকেছে, মরা মাটিতে আবার প্রাণ ফেরানোর দিকে ইশারা করেছে। তারপর আবার ফিরে এসেছে দানের কথায়।"
          },
          {
            "en": "This is not the surah's first word on giving. Earlier, 57:7 set two commands side by side, believe and spend, and promised a reward to those who do both. That verse, and the verses on the light and on hardened hearts, have their own articles and are not retold here. What follows stays with the twelve words of 57:18: how they are read, how their grammar holds, and what the commentators say each phrase means.",
            "bn": "দান নিয়ে এ সূরার এটাই প্রথম কথা নয়। আগেই ৫৭:৭ আয়াতে পাশাপাশি এসেছে দুটি আদেশ, ঈমান আনো আর খরচ করো, আর দুটোই যারা করে তাদের জন্য প্রতিদানের প্রতিশ্রুতি। সে আয়াত, আর নূর ও কঠিন অন্তরের আয়াতগুলো নিয়ে আলাদা প্রবন্ধ আছে, এখানে সেগুলোর পুনরাবৃত্তি হবে না। এ লেখা থাকবে ৫৭:১৮-এর বারোটি শব্দ নিয়েই: সেগুলো কীভাবে পড়া হয়, ব্যাকরণ কীভাবে জোড়া লাগে, আর মুফাসসিররা প্রতিটি অংশের কী অর্থ বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter, Doubled or Light",
          "bn": "একটি হরফ, তাশদীদ না হালকা"
        },
        "p": [
          {
            "en": "The first word is read in two ways, and the two carry different meanings. At-Tabari reports that the general body of readers in the cities, apart from Ibn Kathir and 'Asim, read al-mussaddiqin with both the sad and the dal doubled. On this reading the word is al-mutasaddiqin, those who give in charity, with the ta' merged into the sad to make a single doubled sad. He compares ya ayyuha l-muzzammil in 73:1, which means al-mutazammil. This is the text printed on this page, and as-Sa'di comments on it expressly as the doubled reading.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়, আর দুই পাঠে অর্থও দুই রকম। তাবারী জানান, ইবন কাসীর ও আসিম ছাড়া বিভিন্ন নগরের অধিকাংশ কারী আল-মুসসাদ্দিকীন পড়েছেন সোয়াদ ও দাল দুটোতেই তাশদীদ দিয়ে। এ পাঠে শব্দটি আসলে আল-মুতাসাদ্দিকীন, অর্থাৎ যারা দান-সদকা করে। তা হরফটি সোয়াদের মধ্যে মিশে গিয়ে একটি তাশদীদযুক্ত সোয়াদ হয়েছে। তাবারী তুলনা টানেন ৭৩:১ আয়াতের ইয়া আইয়ুহাল মুযযাম্মিলের সঙ্গে, যার মূল রূপ আল-মুতাযাম্মিল। এ পাতায় ছাপা আয়াতের পাঠও এটাই, আর সা'দী স্পষ্ট করে তাশদীদের পাঠ ধরেই ব্যাখ্যা করেন।"
          },
          {
            "en": "The other reading keeps the dal doubled but makes the sad light: al-musaddiqin, from tasdiq, affirming something as true. At-Tabari gives it to Ibn Kathir and 'Asim, meaning those who affirmed Allah and His Messenger. Al-Qurtubi and al-Baghawi give it to Ibn Kathir and to Abu Bakr's transmission from 'Asim, a narrower attribution than at-Tabari's. Al-Qurtubi glosses it as those who affirm what Allah sent down; al-Baghawi as the believing men and the believing women. Al-Qurtubi adds that the doubled reading is also how the word stands in the mushaf of Ubayy.",
            "bn": "অন্য পাঠে দালের তাশদীদ থাকে, কিন্তু সোয়াদ হালকা: আল-মুসাদ্দিকীন, তাসদীক থেকে, অর্থাৎ কোনো কিছুকে সত্য বলে মেনে নেওয়া। তাবারী এ পাঠ ইবন কাসীর ও আসিমের বলে উল্লেখ করেন, অর্থ: যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে। কুরতুবী ও বাগাভী এ পাঠ দেন ইবন কাসীরকে, আর আসিম থেকে আবু বকরের বর্ণনাকে। তাবারীর চেয়ে এ উল্লেখ সংকীর্ণ। কুরতুবীর ব্যাখ্যায় এর অর্থ: আল্লাহ যা নাযিল করেছেন তা যারা সত্য বলে মানে। বাগাভীর ব্যাখ্যায়: মু'মিন পুরুষ ও মু'মিন নারী। কুরতুবী আরও বলেন, উবাইয়ের মুসহাফে শব্দটি তাশদীদের পাঠের মতোই আছে।"
          },
          {
            "en": "Which reading is right? At-Tabari answers that the soundest view is that both are well-known readings, each correct in meaning, so whoever reads either is right. He then explains the verse on the doubled reading, as people who give charity from their wealth. No commentary here asks the reader to choose, and this article does not choose either: both are carried, because the verse as recited in different transmissions carries both.",
            "bn": "তাহলে কোন পাঠটি সঠিক? তাবারীর জবাব: সবচেয়ে সঠিক কথা হলো, দুটোই সুপরিচিত পাঠ, দুটোর অর্থই সঠিক, তাই যে কারী যেটা পড়েন, তিনিই ঠিক পড়েন। এরপর তিনি তাশদীদের পাঠ ধরে আয়াতের ব্যাখ্যা দেন: যারা নিজেদের সম্পদ থেকে দান-সদকা করে। এখানকার কোনো তাফসীর পাঠককে দুই পাঠের মধ্যে বেছে নিতে বলেনি, এ লেখাও বেছে নিচ্ছে না। দুটোই এখানে রাখা হলো, কারণ বিভিন্ন বর্ণনাধারায় তিলাওয়াত করা আয়াত দুটোই বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hand and Heart, One Root",
          "bn": "হাত আর অন্তর, একই মূল"
        },
        "p": [
          {
            "en": "The two readings share the same three root letters, s-d-q. On one, the word names an act of the hand: giving sadaqah. On the other, it names an act of the heart: affirming as true. As-Sa'di, reading with the doubling, describes these people as those who gave much in the charity the Shariah sets out and in spending that pleases Allah. Al-Qurtubi, on the same reading, calls the verse an urging towards charity, and says that is why the loan follows at once in the next phrase.",
            "bn": "দুই পাঠের তিনটি মূল হরফ একই: স-দ-ক। এক পাঠে শব্দটি হাতের কাজের নাম, সদকা দেওয়া। অন্য পাঠে অন্তরের কাজের নাম, সত্য বলে মেনে নেওয়া। সা'দী তাশদীদের পাঠ ধরে বলেন, এরা সেই লোক, যারা শরিয়তসম্মত সদকা আর আল্লাহর পছন্দের খরচ বেশি বেশি করেছে। কুরতুবীও একই পাঠ ধরে বলেন, আয়াতটি সদকার প্রতি উৎসাহ। তাঁর মতে এ কারণেই ঠিক পরের অংশে ঋণের কথা এসেছে।"
          },
          {
            "en": "Read side by side, the two readings describe one kind of person from two sides: someone whose giving comes from affirming what Allah sent down, and whose affirming shows in giving. That pairing is a reflection on the readings, not any commentator's ruling, and neither reading needs the other to be complete. Still, the listener who knows both hears the verse twice, and the root that joins them is the root of truthfulness.",
            "bn": "দুটো পাঠ পাশাপাশি রাখলে একই ধরনের মানুষকে দুই দিক থেকে দেখা যায়। তার দান আসে আল্লাহর নাযিল করা সত্যকে মেনে নেওয়া থেকে, আর তার মেনে নেওয়া প্রকাশ পায় দানে। এ জোড়া মেলানোটা পাঠ দুটি নিয়ে চিন্তার ফল, কোনো মুফাসসিরের রায় নয়। কোনো পাঠই পূর্ণ হতে অন্যটির ওপর নির্ভর করে না। তবু যে শ্রোতা দুটোই জানেন, তিনি আয়াতটি যেন দুবার শোনেন। আর দুটোকে যে মূল হরফগুলো জোড়ে, তা সত্যবাদিতারই মূল।"
          },
          {
            "en": "The verse names women outright: al-mussaddiqat, the women who give, beside the men who give. Ibn Kathir's gloss keeps both: men and women who give from their own wealth to people in need, poverty and destitution. The verse describes a deed and its reward, and that is all it does. It licenses no one to weigh another person's charity, man or woman, to rank anyone's giving, or to judge from outside whether a gift was sincere. That reckoning belongs to the One who receives the loan.",
            "bn": "আয়াতটি নারীদের নাম স্পষ্ট করেই নিয়েছে: আল-মুসসাদ্দিকাত, দানশীলা নারী, দানশীল পুরুষদের পাশে। ইবন কাসীরের ব্যাখ্যাতেও দুজনই আছে: যে পুরুষ ও নারী নিজের সম্পদ থেকে অভাবী, দরিদ্র ও নিঃস্ব মানুষকে দান করে। আয়াতটি একটি আমল আর তার প্রতিদানের বর্ণনা দেয়, এর বেশি কিছু নয়। কারও দান মেপে দেখার, পুরুষ হোক বা নারী, কারও দানের মর্যাদা ঠিক করে দেওয়ার, কিংবা বাইরে থেকে কারও দানের নিয়ত বিচার করার কোনো অনুমতি এ আয়াত কাউকে দেয় না। সে হিসাব নেবেন তিনিই, যাঁকে ঋণ দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb Joined to a Noun",
          "bn": "বিশেষ্যের সঙ্গে জোড়া ক্রিয়া"
        },
        "p": [
          {
            "en": "The grammar has something unusual. Al-mussaddiqin is a noun, a participle, but the word joined to it by and is a verb in the past tense: wa aqradu, and they lent. Al-Qurtubi explains why this is allowed. The verb is joined to the noun because that noun stands in the place of a verb. Unfolded, the sentence means: inna lladhina tasaddaqu wa aqradu, indeed those who gave charity and lent. The participle carries a hidden those who did, and the verb simply continues it.",
            "bn": "এখানে ব্যাকরণে একটু ব্যতিক্রম আছে। আল-মুসসাদ্দিকীন একটি বিশেষ্য, কর্তৃবাচক রূপ। অথচ ওয়া দিয়ে তার সঙ্গে জোড়া শব্দটি অতীতকালের ক্রিয়া: ওয়া আকরাদূ, আর তারা ঋণ দিয়েছে। কুরতুবী এর কারণ বুঝিয়ে দেন। ক্রিয়াকে বিশেষ্যের সঙ্গে জোড়া হয়েছে, কারণ বিশেষ্যটি এখানে ক্রিয়ার জায়গায় বসেছে। খুলে বললে বাক্যের অর্থ দাঁড়ায়: ইন্নাল্লাযীনা তাসাদ্দাকূ ওয়া আকরাদূ, নিশ্চয়ই যারা দান করেছে এবং ঋণ দিয়েছে। কর্তৃবাচক শব্দটির ভেতরে লুকিয়ে আছে যারা করেছে কথাটি, আর ক্রিয়াটি শুধু সেটাকে এগিয়ে নিয়ে যায়।"
          },
          {
            "en": "So the givers and the lenders are not two groups. Four of the commentators fetched here describe the loan as the same giving seen from another side. Al-Qurtubi and al-Baghawi say the loan is made by charity and by spending in the way of Allah. At-Tabari says it is made by spending in His way, and in what He commanded spending on or encouraged. As-Sa'di says they sent ahead from their wealth, along the paths of good, what would be stored up for them with their Lord.",
            "bn": "অর্থাৎ দানকারী আর ঋণদাতা দুটি আলাদা দল নয়। এখানে সংগৃহীত চারটি তাফসীর ঋণকে বর্ণনা করে একই দানের অন্য দিক হিসেবে। কুরতুবী ও বাগাভী বলেন, এ ঋণ দেওয়া হয় সদকা দিয়ে এবং আল্লাহর পথে খরচ করে। তাবারী বলেন, তাঁর পথে খরচ করে, আর যেখানে খরচ করতে তিনি আদেশ দিয়েছেন বা উৎসাহ দিয়েছেন সেখানে খরচ করে। সা'দীর ভাষায়, তারা নিজেদের সম্পদ থেকে কল্যাণের পথে এমন কিছু আগে পাঠিয়ে দিয়েছে, যা তাদের রবের কাছে তাদের জন্য জমা থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Given Without Asking for Thanks",
          "bn": "শুকরিয়া না চেয়ে দেওয়া"
        },
        "p": [
          {
            "en": "What makes a loan goodly, hasan? Ibn Kathir answers with intention. They paid it out with a pure intention, seeking the face of Allah, wanting from the people they gave to neither recompense nor thanks. His wording sits close to the words of the givers in 76:9, who say they feed others only for the face of Allah and want from them neither reward nor gratitude. The Muyassar answers with the heart: they spent in the way of Allah with spending their souls were glad of, seeking the face of Allah.",
            "bn": "কোন ঋণকে উত্তম, হাসান, বলা যায়? ইবন কাসীর জবাব দেন নিয়ত দিয়ে। তারা খাঁটি নিয়তে আল্লাহর সন্তুষ্টির জন্য তা দিয়েছে, যাদের দিয়েছে তাদের কাছ থেকে কোনো বিনিময় বা শুকরিয়া চায়নি। তাঁর এ কথা ৭৬:৯ আয়াতের দাতাদের কথার খুব কাছাকাছি। তারা বলে, আমরা তোমাদের খাওয়াই শুধু আল্লাহর সন্তুষ্টির জন্য, তোমাদের কাছে কোনো প্রতিদান বা কৃতজ্ঞতা চাই না। মুয়াসসার জবাব দেন অন্তর দিয়ে: তারা আল্লাহর পথে এমন খরচ করেছে, যাতে তাদের মন খুশি ছিল, আর চেয়েছে শুধু আল্লাহর সন্তুষ্টি।"
          },
          {
            "en": "The commentators differ on how wide the goodly loan reaches. Al-Qurtubi relays al-Hasan: every goodly loan mentioned in the Qur'an is voluntary giving, beyond what is owed. He then gives a second view, introduced with it is said: it is any righteous deed, charity or otherwise, done sincerely and in hope of the reward. At-Tabari, as quoted above, speaks of spending in what Allah commanded or encouraged, which takes in both the required and the recommended. These are three different widths, and the commentators leave them standing side by side.",
            "bn": "উত্তম ঋণের পরিধি কতটা, তা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। কুরতুবী হাসানের কথা উল্লেখ করেন: কুরআনে যেখানেই উত্তম ঋণের কথা এসেছে, তা নফল দান, অর্থাৎ যা দেওয়া বাধ্যতামূলক তার অতিরিক্ত। এরপর তিনি 'বলা হয়' দিয়ে আরেকটি মত আনেন: সদকা হোক বা অন্য কিছু, যেকোনো নেক আমল, যা খাঁটি মনে সওয়াবের আশায় করা হয়। আর তাবারী, আগেই যেমন বলা হয়েছে, এমন খরচের কথা বলেন যা আল্লাহ আদেশ করেছেন বা যাতে উৎসাহ দিয়েছেন। এতে ফরজ ও নফল দুটোই আসে। পরিধির তিনটি মাপ পাশাপাশি থেকে যায়, মুফাসসিররা কোনোটাকে বাতিল করেননি।"
          },
          {
            "en": "Whichever width is taken, the word hasan asks something of the giver before it asks anything of the gift. A loan that waits on the receiver for thanks has quietly made the receiver the debtor. Ibn Kathir's gloss closes that door: the gift goes to people in need, but the loan is made to Allah, and nothing is expected back from the hands that took it. The Muyassar adds the other half: the spending is done gladly.",
            "bn": "পরিধি যেটাই ধরা হোক, হাসান শব্দটি দানের আগে দাতার কাছে কিছু দাবি করে। যে ঋণ গ্রহীতার শুকরিয়ার অপেক্ষায় থাকে, সে নিঃশব্দে গ্রহীতাকেই দেনাদার বানিয়ে ফেলে। ইবন কাসীরের ব্যাখ্যা সে পথ বন্ধ করে দেয়। দানটা যায় অভাবী মানুষের হাতে, কিন্তু ঋণটা দেওয়া হয় আল্লাহকে। যে হাত তা নিল, তার কাছে কিছুই ফেরত চাওয়া হয় না। মুয়াসসার যোগ করেন বাকি অর্ধেক: এ খরচ হয় খুশিমনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Multiplied, the Doer Unnamed",
          "bn": "বাড়ানো হবে, কর্তার নাম ছাড়াই"
        },
        "p": [
          {
            "en": "Yuda'afu lahum: it will be multiplied for them. The twin verse, 57:11, says fa-yuda'ifahu lahu, so He multiplies it for him, naming Him as the doer. Here the verb is passive. Al-Qurtubi says the common reading has a fatha on the 'ayn, as a verb whose doer is not named. He records that Ibn Kathir, Ibn 'Amir and Ya'qub read yu'addafu, with a fatha on the 'ayn and the 'ayn doubled. And he notes that al-A'mash read yuda'ifuhu, with a kasra on the 'ayn and an added ha': He multiplies it.",
            "bn": "ইউদা'আফু লাহুম: তাদের জন্য তা বহুগুণ বাড়ানো হবে। যমজ আয়াত ৫৭:১১ বলে ফাইউদা'ইফাহু লাহু, তিনি তার জন্য তা বহুগুণ করে দেবেন। সেখানে যিনি বাড়ান, তাঁর উল্লেখ আছে। এখানে ক্রিয়াটি কর্মবাচ্যে। কুরতুবী বলেন, সাধারণ পাঠে আইনে যবর, এমন ক্রিয়া হিসেবে যার কর্তার নাম নেওয়া হয়নি। তিনি জানান, ইবন কাসীর, ইবন আমির ও ইয়াকুব পড়েছেন ইউ'আদ্দাফু, আইনে যবর ও তাশদীদ দিয়ে। আর আ'মাশ পড়েছেন ইউদা'ইফুহু, আইনে যের আর শেষে বাড়তি হা: তিনি তা বহুগুণ করবেন।"
          },
          {
            "en": "How far is it multiplied? The verse gives no number. Ibn Kathir supplies one in his own words: a good deed is met with ten like it, rising to seven hundredfold and beyond. As-Sa'di gives the same span and then many multiples. The ten echoes 6:160; the seven hundred recalls 2:261, the grain that grows seven ears with a hundred grains in each; the many multiples recall 2:245. Those verses are only pointed to here.",
            "bn": "কতগুণ বাড়ানো হবে? আয়াতে কোনো সংখ্যা নেই। ইবন কাসীর নিজের ভাষায় একটা মাপ দেন: একটি নেকির বদলে তার মতো দশটি, আর বাড়তে বাড়তে সাতশো গুণ, তারও বেশি। সা'দীও একই পরিসর দেন, তারপর বলেন বহু গুণ পর্যন্ত। দশের কথা মনে করায় ৬:১৬০ আয়াত। সাতশো মনে করায় ২:২৬১, যেখানে একটি দানা থেকে সাতটি শীষ, প্রতিটি শীষে একশো দানা। আর বহু গুণের কথা মনে করায় ২:২৪৫। এখানে সে আয়াতগুলোর দিকে শুধু ইশারা করা হলো।"
          },
          {
            "en": "When is it repaid? At-Tabari answers plainly: Allah multiplies for them the loans they lent Him and pays them its reward in full on the Day of Resurrection. Al-Baghawi says it is the loan itself that is multiplied; the Muyassar says it is the reward for it. None of the commentators fetched for this verse speaks of worldly increase in it. In at-Tabari's words the repayment falls on the Day of Resurrection: the loan leaves the hand now, and the account is settled then, in full.",
            "bn": "ফেরত দেওয়া হবে কবে? তাবারী সোজা কথায় বলেন: আল্লাহ তাদের জন্য সেই ঋণগুলো বহুগুণ করবেন, যা তারা তাঁকে দিয়েছে, আর কিয়ামতের দিন তার পূর্ণ প্রতিদান দেবেন। বাগাভীর কথায় বাড়ানো হবে ঋণটাকেই, মুয়াসসারের কথায় তার সওয়াবকে। এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরে এখানে দুনিয়ার লাভের কথা নেই। তাবারীর কথায় ফেরত আসবে কিয়ামতের দিন। ঋণটা হাত ছাড়ে আজ, আর হিসাব মেটানো হবে সেদিন, পুরোপুরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond the Multiplying",
          "bn": "বহুগুণের ওপরেও"
        },
        "p": [
          {
            "en": "Wa lahum ajrun karim: and theirs is a noble reward. The clause stands on its own after the multiplying, and the Muyassar marks the addition: theirs, beyond that, is an abundant reward, and it is the Garden. At-Tabari, al-Baghawi and al-Qurtubi also name the noble reward as the Garden. At-Tabari phrases it as a reward from Allah for what they gave and for their loans to Him. Al-Baghawi calls it a good reward. Each of them sets one fixed word beside karim: Paradise.",
            "bn": "ওয়া লাহুম আজরুন কারীম: আর তাদের জন্য আছে মর্যাদাপূর্ণ প্রতিদান। বহুগুণের কথার পর এ অংশটি আলাদা করে দাঁড়িয়েছে, আর মুয়াসসার সেই বাড়তি অংশটা চিহ্নিত করে দেন: এর ওপরে তাদের জন্য আছে বিপুল প্রতিদান, আর তা হলো জান্নাত। তাবারী, বাগাভী ও কুরতুবীও মর্যাদাপূর্ণ প্রতিদান বলতে জান্নাত বোঝান। তাবারীর ভাষায় এটি আল্লাহর পক্ষ থেকে প্রতিদান, তাদের দান আর তাঁকে দেওয়া ঋণের বদলে। বাগাভী একে বলেন উত্তম প্রতিদান। প্রত্যেকেই কারীম শব্দের পাশে একটিই নির্দিষ্ট শব্দ বসান: জান্নাত।"
          },
          {
            "en": "Ibn Kathir unfolds the word karim into three: an abundant, fine reward, a good place of return, and a noble final destination. As-Sa'di goes further inward. The noble reward, he says, is what Allah has prepared for them in the Garden, of the kind that souls do not know. His wording recalls 32:17, no soul knows what has been hidden for them, which is cited here and not developed. The giver hands over something counted and known, and is promised something no one can yet count.",
            "bn": "ইবন কাসীর কারীম শব্দটিকে তিনটি ভাগে খুলে বলেন: বিপুল ও সুন্দর প্রতিদান, ফিরে যাওয়ার উত্তম ঠিকানা, আর মর্যাদাপূর্ণ শেষ গন্তব্য। সা'দী আরও ভেতরে যান। তাঁর মতে মর্যাদাপূর্ণ প্রতিদান হলো জান্নাতে আল্লাহ তাদের জন্য যা প্রস্তুত রেখেছেন, এমন জিনিস যা কোনো মন জানে না। তাঁর এ কথা মনে করিয়ে দেয় ৩২:১৭ আয়াত, তাদের জন্য কী লুকিয়ে রাখা হয়েছে, কোনো প্রাণ তা জানে না। এখানে সে আয়াতের শুধু উল্লেখ, বিস্তারিত নয়। দাতা হাতে তুলে দেয় গোনা-গুনতি, জানা জিনিস। আর তাকে প্রতিশ্রুতি দেওয়া হয় এমন কিছুর, যা এখনো কেউ গুনতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lent Now, Settled in Full",
          "bn": "ঋণ আজ, পূর্ণ শোধ সেদিন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, or gives an occasion of revelation. The multiplying figures above are the commentators' own paraphrase, not a narration quoted under this verse, and no hadith is borrowed here to fill the gap. The next verse, 57:19, turns to those who believe in Allah and His messengers, the truthful and the martyrs; how it links back to the givers belongs to that verse.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের প্রেক্ষাপটও দেয়নি। ওপরে বহুগুণের যে মাপ এসেছে, তা মুফাসসিরদের নিজেদের ভাষায় ব্যাখ্যা, এ আয়াতের অধীনে উদ্ধৃত কোনো বর্ণনা নয়। সে ফাঁক ভরাতে এখানে অন্য কোথাও থেকে হাদীস ধার করা হয়নি। পরের আয়াত ৫৭:১৯ কথা বলে তাদের নিয়ে, যারা আল্লাহ ও তাঁর রাসূলদের প্রতি ঈমান এনেছে, আর সিদ্দীক ও শহীদদের নিয়ে। দাতাদের সঙ্গে তার সম্পর্কের প্রশ্নটি সেই আয়াতেরই।"
          },
          {
            "en": "What remains is the shape of the promise. The lender in this verse lends to Allah, whom the surah, a few verses on at 57:24, calls al-Ghani, free of all need. He does not need the loan, and still He takes it, multiplies it and adds a noble reward on top. A goodly loan is given without asking anyone for thanks, gladly, for His face alone. The giving happens now, in ordinary days and ordinary amounts. The settling happens on a Day when every such loan is repaid in full.",
            "bn": "বাকি থাকে প্রতিশ্রুতির চেহারাটা। এ আয়াতের ঋণদাতা ঋণ দেয় তাঁকে, যাঁকে সূরাটি কয়েক আয়াত পরে ৫৭:২৪ আয়াতে বলেছে আল-গানী, সব অভাব থেকে মুক্ত। ঋণের কোনো প্রয়োজন তাঁর নেই। তবু তিনি তা গ্রহণ করেন, বহুগুণ বাড়িয়ে দেন, আর ওপরে যোগ করেন মর্যাদাপূর্ণ প্রতিদান। উত্তম ঋণ দেওয়া হয় কারও কাছে শুকরিয়া না চেয়ে, খুশিমনে, শুধু তাঁর সন্তুষ্টির জন্য। দেওয়াটা হয় আজ, সাধারণ দিনে, সাধারণ পরিমাণে। আর শোধ হয় সেই দিনে, যেদিন এমন প্রতিটি ঋণ পুরোপুরি ফেরত দেওয়া হবে।"
          }
        ]
      }
    ]
  },
  "57:19": {
    "sections": [
      {
        "h": {
          "en": "Believers Given a Name",
          "bn": "ঈমানদারদের একটি নাম"
        },
        "p": [
          {
            "en": "Wa-lladhina amanu bi-llahi wa rusulihi ula'ika humu s-siddiqun, wa sh-shuhada'u 'inda rabbihim lahum ajruhum wa nuruhum: and those who believed in Allah and His messengers, those are the siddiqun, and the martyrs with their Lord, for them their reward and their light. The English is left loose on purpose, because where to put the full stop is the main question on this verse. The verse before it, 57:18, spoke of men and women who give. This one turns from the hand to the heart, and gives the believers a name.",
            "bn": "ওয়াল্লাযীনা আমানূ বিল্লাহি ওয়া রুসুলিহী উলাইকা হুমুস সিদ্দীকূন, ওয়াশ শুহাদাউ ইনদা রাব্বিহিম লাহুম আজরুহুম ওয়া নূরুহুম: আর যারা আল্লাহ ও তাঁর রাসূলদের উপর ঈমান এনেছে, তারাই সিদ্দীক, আর রবের কাছে শহীদগণ, তাদের জন্য তাদের প্রতিদান ও তাদের নূর। অনুবাদটা ইচ্ছা করেই একটু আলগা রাখা হলো। কারণ দাঁড়িটা কোথায় বসবে, সেটাই এ আয়াতের বড় প্রশ্ন। আগের আয়াত ৫৭:১৮ বলেছিল দানশীল নারী-পুরুষের কথা। এ আয়াত হাত থেকে চোখ ফেরায় অন্তরের দিকে, আর ঈমানদারদের একটা নাম দেয়।"
          },
          {
            "en": "At-Tabari paraphrases the opening: those who affirmed Allah's oneness and His sending of messengers, and so held the messengers to be true and believed in what they brought from their Lord. The word is plural, rusulihi, His messengers. Earlier in the surah, 57:7 called people to believe in Allah and His Messenger, in the singular. The Muyassar draws out the plural: they made no distinction between any of them. Ibn Kathir says the sentence completes the description of these believers by calling them siddiqun.",
            "bn": "শুরুটা তাবারী এভাবে বুঝিয়ে বলেন: যারা স্বীকার করেছে যে আল্লাহ এক এবং তিনিই রাসূলদের পাঠিয়েছেন, তাই রাসূলদের সত্য বলে মেনেছে, আর রবের কাছ থেকে তাঁরা যা এনেছেন তাতে ঈমান এনেছে। শব্দটি বহুবচন, রুসুলিহী, তাঁর রাসূলদের। এ সূরাতেই ৫৭:৭ আয়াতে ডাক ছিল আল্লাহ ও তাঁর রাসূলের উপর ঈমান আনার, সেখানে শব্দটি একবচন। বহুবচনের দিকটা মুয়াসসার খুলে দেয়: তারা রাসূলদের কারও মধ্যে পার্থক্য করেনি। ইবন কাসীর বলেন, এ বাক্যে সেই মুমিনদের বর্ণনা পূর্ণ হলো, তাদের সিদ্দীক নাম দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined, or Begun Again",
          "bn": "জোড়া বাক্য, না নতুন শুরু"
        },
        "p": [
          {
            "en": "Do the words wa sh-shuhada', and the martyrs, finish the sentence about the believers, or open a new one? Al-Qurtubi says there is disagreement over whether they are cut off from what comes before or joined to it. Al-Baghawi traces the difference to a single letter, the waw. For some it joins, so the believers are both siddiqun and shuhada'. For others it starts afresh: the speech was complete at humu s-siddiqun.",
            "bn": "ওয়াশ শুহাদা, অর্থাৎ আর শহীদগণ, কথাটা কি মুমিনদের নিয়ে বলা বাক্যটিই শেষ করে, নাকি নতুন বাক্য শুরু করে? কুরতুবী জানান, শব্দটি আগের অংশ থেকে বিচ্ছিন্ন না তার সঙ্গে জোড়া, তা নিয়ে মতভেদ আছে। বাগাভী পুরো মতভেদটাকে নিয়ে আসেন একটিমাত্র হরফে, ওয়াও। কারও মতে এ ওয়াও জোড়া লাগায়, তাই মুমিনরা একই সঙ্গে সিদ্দীক ও শহীদ। কারও মতে এ ওয়াও দিয়ে নতুন কথা শুরু হয়: হুমুস সিদ্দীকূন বলেই আগের কথা শেষ, তারপর আরেক বাক্য।"
          },
          {
            "en": "At-Tabari reports the stop from Ibn 'Abbas and ad-Dahhak, who called the words separated. Abu ad-Duha, he relates, read up to as-siddiqun and then began afresh. Masruq said of the words, it is for the martyrs especially. Ibn Kathir adds Muqatil ibn Hayyan and others. At-Tabari explains the grammar: as-siddiqun is tied back to hum, they, while ash-shuhada' is tied forward to lahum ajruhum wa nuruhum. On this reading, says al-Qurtubi, pausing at as-siddiqun is good.",
            "bn": "থামার মতটি তাবারী বর্ণনা করেন ইবন আব্বাস ও দাহহাক থেকে, দুজনেই একে বলেন বিচ্ছিন্ন। তিনি আরও জানান, আবু দুহা আস-সিদ্দীকূন পর্যন্ত পড়ে তারপর নতুন করে শুরু করেছেন। মাসরূক কথাটি সম্পর্কে বলেন, এটি বিশেষভাবে শহীদদের জন্য। ইবন কাসীর এর সঙ্গে যোগ করেন মুকাতিল ইবন হাইয়ান ও আরও অনেকের নাম। বাক্যের গাঁথুনিটা তাবারী এভাবে বোঝান: আস-সিদ্দীকূন বাঁধা পেছনের হুম, অর্থাৎ তারা, শব্দের সঙ্গে, আর আশ-শুহাদা বাঁধা সামনের লাহুম আজরুহুম ওয়া নূরুহুম কথার সঙ্গে। কুরতুবী বলেন, এ মতে আস-সিদ্দীকূন শব্দে থামা সুন্দর।"
          },
          {
            "en": "For those who join, al-Qurtubi names Mujahid and Zayd ibn Aslam: the siddiqun and the shuhada' are the believers, with no pause between them. At-Tabari has Mujahid call every believer a shahid; al-Baghawi has him say a siddiq and a shahid. Ma'arif al-Qur'an adds Qatada and 'Amr ibn Maymun. Ibn Kathir passes on 'Amr's picture: they will come on the Day of Resurrection together, like the two fingers.",
            "bn": "যাঁরা জোড়া দিয়ে পড়েন, তাঁদের মধ্যে কুরতুবী নাম নেন মুজাহিদ ও যায়দ ইবন আসলামের। তাঁদের মতে সিদ্দীক আর শহীদ বলতে মুমিনরাই, তাই মাঝখানে থামা হবে না। তাবারীর বর্ণনায় মুজাহিদ বলেন, প্রত্যেক মুমিনই শহীদ। বাগাভীর বর্ণনায় তাঁর কথা, প্রত্যেক মুমিন সিদ্দীক ও শহীদ। মাআরিফুল কুরআন এ মতে যোগ করে কাতাদা ও আমর ইবন মাইমুনের নাম। আমরের আঁকা ছবিটা আছে ইবন কাসীরে: কিয়ামতের দিন তারা একসঙ্গে আসবে, দুই আঙুলের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Found on Both Sides",
          "bn": "দুই মতেই যাঁদের নাম"
        },
        "p": [
          {
            "en": "Some names stand on both sides. Al-Qurtubi counts the joined reading as Ibn Mas'ud's. Beside that reading at-Tabari relays through Hudhayl that 'Abdullah spoke of the different aims men fight for, and said that a man may die on his bed and be a shahid, words the narrator Shu'ba gives only in sense. Then 'Abdullah recited this verse. Yet Ibn Kathir relays through Masruq that 'Abdullah said, they are three classes: the givers, the siddiqun and the martyrs.",
            "bn": "কয়েকটি নাম পাওয়া যায় দুই দিকেই। কুরতুবী জোড়া পাঠটিকে ইবন মাসউদের মত বলে গোনেন। এই মতের পাশে তাবারী আনেন হুযাইলের বর্ণনা। মানুষ কত রকম উদ্দেশ্যে লড়ে, আবদুল্লাহ সে কথা বললেন। আরও বললেন, কেউ মারা যায় নিজের বিছানায়, অথচ সে শহীদ। এ কথাটির শুধু মর্মটুকু জানান বর্ণনাকারী শু'বা। তারপর আবদুল্লাহ এ আয়াত পড়লেন। অথচ মাসরূকের সূত্রে ইবন কাসীর জানান, আবদুল্লাহ বলেছেন, তারা তিনটি শ্রেণি: দানশীল, সিদ্দীক আর শহীদ।"
          },
          {
            "en": "Ibn Kathir supports the three classes with 4:69, where the siddiqin and the martyrs are listed separately, and adds that the siddiq without doubt stands higher than the martyr. The reflection on 4:69 and 4:70 describes those companies. Ad-Dahhak too is reported both ways. In at-Tabari he calls the two sentences separated. In al-Baghawi he appears among those who join, saying the shuhada' here are the same people he had already named as siddiqun. The reports are left side by side here.",
            "bn": "এই তিনটি শ্রেণির পক্ষে ইবন কাসীর আনেন ৪:৬৯ আয়াত, যেখানে সিদ্দীক ও শহীদের নাম আলাদা করে এসেছে। তিনি বলেন, সিদ্দীকের মর্যাদা যে শহীদের চেয়ে উঁচু, তাতে সন্দেহ নেই। সেই দলগুলোর বর্ণনা আছে ৪:৬৯ ও ৪:৭০ আয়াতের আলোচনায়। দাহহাকের কথাও এসেছে দুইভাবে। তাবারীতে তিনি দুই বাক্যকে আলাদা বলেন। বাগাভীতে তিনি জোড়া দেওয়া দলের মধ্যে, বলছেন, এখানকার শহীদ তাঁরাই, যাঁদের নাম তিনি সিদ্দীক হিসেবে আগেই বলেছেন। বর্ণনাগুলো এখানে পাশাপাশিই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Belief Alone Is Called",
          "bn": "শুধু ঈমানের পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari chooses the stop, for two reasons. It is the more usual sense of the words on their surface. And in common speech, he says, faith by itself does not earn a believer the name shahid, unless what is meant is a witness to what he has believed. He allows that sense as possible, though somewhat far, since the word is not known to mean this when it stands alone. So for him the shuhada' of this verse are those who were killed, or who perished, in the way of Allah.",
            "bn": "তাবারী থামার মতটিই বেছে নেন, দুটি কারণে। শব্দগুলোর বাহ্যিক অর্থে এটাই বেশি প্রচলিত। আর মানুষের চলতি কথায় শুধু ঈমানের কারণে কাউকে শহীদ বলা হয় না, যদি না অর্থ হয় নিজের ঈমানের সাক্ষী। এ অর্থ তিনি একেবারে বাদ দেন না, তবে কিছুটা দূরের মনে করেন। কারণ শব্দটা একা এলে এ অর্থে পরিচিত নয়। তাই তাঁর কাছে এ আয়াতের শহীদ হলেন তাঁরা, যাঁরা আল্লাহর পথে নিহত হয়েছেন বা প্রাণ হারিয়েছেন।"
          },
          {
            "en": "Al-Qushayri, quoted by al-Qurtubi, keeps the other door open. After citing 4:69 he allows that this verse may speak of everyone who held the messengers to be true, with shuhada' meaning those who bore witness to Allah's oneness. Then there is siddiq above siddiq, in degrees. Ma'arif al-Qur'an comes close to this: every believer belongs to the siddiqin and the shuhada' in some degree, while the separate names in 4:69 mark the highest ranks.",
            "bn": "কুরতুবীর উদ্ধৃতিতে কুশাইরী অন্য দরজাটিও খোলা রাখেন। ৪:৬৯ আয়াত উল্লেখ করে তিনি বলেন, এ আয়াতে এমন সবার কথা হতে পারে, যারা রাসূলদের সত্য বলে মেনেছে। তখন শহীদ মানে হবে, যে আল্লাহর একত্বের সাক্ষ্য দিয়েছে। তাহলে এক সিদ্দীকের উপরে আরেক সিদ্দীক, মর্যাদার নানা ধাপে। মাআরিফুল কুরআন পৌঁছায় কাছাকাছি এক জায়গায়: কোনো না কোনো মাত্রায় প্রত্যেক মুমিন সিদ্দীক ও শহীদদের দলে, আর ৪:৬৯ আয়াতের আলাদা নামগুলো সবচেয়ে উঁচু স্তরের জন্য।"
          },
          {
            "en": "For those degrees al-Qurtubi cites a saying of the Prophet ﷺ. At-Tirmidhi records it (3658) from Abu Sa'id and calls it hasan: \"Indeed the people of the higher levels, will be seen by those who are beneath them like the stars which appear far off in the sky. And indeed Abu Bakr and 'Umar are among them, and they have done well.\" Ibn Kathir brings a related narration from the two Sahihs, which the reflection on 20:76 gives in full. Its last words name men who believed in Allah and believed the messengers, close to the opening of this verse.",
            "bn": "এই ধাপগুলোর কথায় কুরতুবী নবী ﷺ-এর একটি হাদীস আনেন। তিরমিযী এটি আবু সাঈদ থেকে বর্ণনা করেছেন (৩৬৫৮), আর বলেছেন হাসান: \"উঁচু মর্যাদার মানুষদের তাদের নিচের লোকেরা এমনভাবে দেখবে, যেমন তোমরা আকাশের দিগন্তে উদিত তারা দেখো। আর আবু বকর ও উমর তাদেরই মধ্যে, আর কতই না উত্তম তারা।\" ইবন কাসীর আনেন দুই সহীহ গ্রন্থের কাছাকাছি একটি বর্ণনা, যার পুরো ভাষ্য আছে ২০:৭৬ আয়াতের আলোচনায়। তার শেষে আছে এমন মানুষদের কথা, যারা আল্লাহর উপর ঈমান এনেছে আর রাসূলদের সত্য বলে মেনেছে। এ আয়াতের শুরুর সঙ্গে কথাটার বেশ মিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Called a Siddiq",
          "bn": "সিদ্দীক কাকে বলে"
        },
        "p": [
          {
            "en": "Al-Baghawi defines the siddiq as someone abundant in truthfulness, as the title of Yusuf (AS) is explained in the reflection on 12:46. The Muyassar takes it as completeness: they affirmed fully what the messengers brought, in belief, in word and in deed. As-Sa'di gives the rank, above believers in general and below the prophets. Faith, he explains, takes in the speech of heart and tongue and the deeds of heart, tongue and limbs, and the siddiqun are those who gathered all of it.",
            "bn": "বাগাভীর সংজ্ঞায় সিদ্দীক সে, যার সত্যবাদিতা অনেক বেশি। ১২:৪৬ আয়াতের আলোচনায় ইউসুফ (আঃ)-এর উপাধিটিও এ অর্থেই। মুয়াসসার দেখে পূর্ণতার দিক: রাসূলদের আনা বিষয়কে তারা পুরোপুরি সত্য বলে মেনেছে, বিশ্বাসে, কথায় ও কাজে। সা'দী বলেন মর্যাদার কথা: সাধারণ মুমিনদের উপরে, নবীদের নিচে। তাঁর ব্যাখ্যায় ঈমানের মধ্যে আছে অন্তর ও জিহ্বার কথা, আর অন্তর, জিহ্বা ও অঙ্গপ্রত্যঙ্গের আমল। এই সবটুকু যারা নিজের মধ্যে জড়ো করেছে, তারাই সিদ্দীক।"
          },
          {
            "en": "Others gave names. Muqatil ibn Hayyan, in al-Qurtubi, says they believed the messengers and did not deny them for the blink of an eye, like the believer of Pharaoh's people (40:28), the man of Ya Sin (36:20), Abu Bakr and the people of the trench. Ad-Dahhak, in al-Baghawi, lists eight who were first to Islam in their time: Abu Bakr, 'Ali, Zayd, 'Uthman, Talha, az-Zubayr, Sa'd and Hamza, with 'Umar joined to them as a ninth for his true intention (RA).",
            "bn": "কেউ কেউ নামও বলেছেন। কুরতুবীতে মুকাতিল ইবন হাইয়ানের কথা: তারা রাসূলদের উপর ঈমান এনেছে, চোখের পলকের জন্যও তাঁদের মিথ্যা বলেনি। উদাহরণ দেন ফেরাউনের বংশের সেই মুমিন (৪০:২৮), সূরা ইয়াসীনের সেই মানুষটি (৩৬:২০), আবু বকর আর গর্তের মানুষদের। বাগাভীতে দাহহাক গোনেন আটজনকে, যাঁরা নিজেদের সময়ে ইসলামে সবার আগে এসেছেন: আবু বকর, আলী, যায়দ, উসমান, তালহা, যুবাইর, সা'দ ও হামযা। আর নিয়তের সত্যতার জন্য তাঁদের সঙ্গে নবম হিসেবে যুক্ত হন উমর (রাঃ)।"
          },
          {
            "en": "Ma'arif al-Qur'an relays two narrower views. Mazhari limits those who believed here to the Companions (RA). Ruh al-Ma'ani applies the verse to people of full faith and righteous deeds, since a believer sunk in deeds that contradict faith can hardly be called siddiq or shahid. In support Ma'arif cites the Prophet's ﷺ warning about people given to cursing. Muslim records it (2598), and the reflection on 15:35 quotes it beside another (2597) on cursing and the siddiq. On that view the tongue, too, tests the title.",
            "bn": "মাআরিফুল কুরআন আরও দুটি সীমিত মত জানায়। মাযহারীর মতে এখানে ঈমান আনা মানুষ বলতে শুধু সাহাবীরা (রাঃ)। রূহুল মাআনীর মতে আয়াতটি পূর্ণ ঈমান ও নেক আমলের মানুষদের জন্য। কারণ যে মুমিন ঈমানের উল্টো কাজে ডুবে আছে, তাকে সিদ্দীক বা শহীদ বলা কঠিন। এর সমর্থনে মাআরিফ আনে লানত করায় অভ্যস্ত মানুষদের নিয়ে নবী ﷺ-এর সতর্কবাণী। মুসলিম তা বর্ণনা করেছেন (২৫৯৮)। ১৫:৩৫ আয়াতের আলোচনায় তা উদ্ধৃত আছে, সঙ্গে আছে লানত ও সিদ্দীক নিয়ে আরেকটি হাদীস (২৫৯৭)। এ মতে উপাধিটির পরীক্ষা জিহ্বাতেও হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses, or Those Slain",
          "bn": "সাক্ষ্যদাতা, না নিহত"
        },
        "p": [
          {
            "en": "Those who begin a new sentence at wa sh-shuhada' then ask who is meant, for the word serves for witnesses and for martyrs. One answer is the prophets, who will bear witness over their nations. Al-Baghawi relates it from Ibn 'Abbas and gives it as the view of Muqatil ibn Hayyan; al-Qurtubi gives it to al-Kalbi. At-Tabari records it without a name and with its proof, 4:41, where a witness is brought from every community.",
            "bn": "যাঁরা ওয়াশ শুহাদা থেকে নতুন বাক্য ধরেন, তাঁদের সামনে আরেক প্রশ্ন: এরা কারা? শব্দটি তো সাক্ষীদের জন্যও আসে, শহীদদের জন্যও। একটি উত্তর, এরা নবীগণ, যাঁরা নিজ নিজ উম্মতের উপর সাক্ষ্য দেবেন। বাগাভী এটি ইবন আব্বাস থেকে বর্ণিত বলে জানান, আর বলেন এটি মুকাতিল ইবন হাইয়ানের মত। কুরতুবী বলেন, এটি কালবীর কথা। তাবারী কারও নাম না নিয়ে মতটি আনেন দলিলসহ, ৪:৪১ আয়াত, যেখানে প্রত্যেক উম্মত থেকে একজন সাক্ষী আনা হবে।"
          },
          {
            "en": "A second answer in al-Qurtubi is the communities themselves. They witness over their own souls, to the obedience and disobedience they did, which he calls the sense of Mujahid's view; or, says al-Kalbi, they witness for their prophets that the message was delivered. The third answer is those killed in the way of Allah: Muqatil ibn Sulayman in al-Baghawi, and something similar from Ibn 'Abbas in al-Qurtubi. That is at-Tabari's choice. So Ibn 'Abbas is related for two of the three answers.",
            "bn": "কুরতুবীর দ্বিতীয় উত্তর, এরা উম্মতগুলো নিজেরাই। তারা সাক্ষ্য দেবে নিজেদের উপর, যে আনুগত্য আর যে নাফরমানি করেছে তার। কুরতুবীর ভাষায় এটাই মুজাহিদের কথার মর্ম। অথবা, কালবীর মতে, তারা নিজেদের নবীদের পক্ষে সাক্ষ্য দেবে যে বার্তা পৌঁছানো হয়েছিল। তৃতীয় উত্তর, এরা আল্লাহর পথে নিহত মানুষ। বাগাভীতে এটি মুকাতিল ইবন সুলাইমানের কথা, আর কুরতুবীতে ইবন আব্বাস থেকেও কাছাকাছি বর্ণনা আছে। তাবারীর পছন্দও এটাই। তাহলে তিনটি উত্তরের দুটিতেই এল ইবন আব্বাসের নাম।"
          },
          {
            "en": "This needs saying plainly. The verse places the martyrs with their Lord and leaves the judgement with Him. It asks no one to seek death, it gives no one the right to claim that title or hand it to any person or cause today, and it licenses harm to nobody. The reflection on 3:169 to 3:171 keeps the same reserve: Allah knows best who was wounded in His way. The deed this verse puts first is belief.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শহীদদের রাখে তাঁদের রবের কাছে, আর ফয়সালাও ছেড়ে দেয় তাঁরই হাতে। কাউকে মৃত্যু খুঁজতে বলে না। আজকের কোনো মানুষ বা পক্ষের জন্য এ উপাধি দাবি করার বা বিলিয়ে দেওয়ার অধিকার কাউকে দেয় না। কারও ক্ষতি করার অনুমতিও দেয় না। ৩:১৬৯ থেকে ৩:১৭১ আয়াতের আলোচনাতেও এই সংযম আছে: কে তাঁর পথে আহত হয়েছে, আল্লাহই ভালো জানেন। এ আয়াত সবার আগে যে কাজটির নাম নেয়, তা ঈমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Own Reward and Light",
          "bn": "নিজের প্রতিদান, নিজের নূর"
        },
        "p": [
          {
            "en": "Ibn Kathir explains 'inda rabbihim, with their Lord, as in the gardens of bliss, and brings the narration of the martyrs' souls, which Muslim records (1887) and the reflection on 3:169 to 3:171 gives. As-Sa'di hears in the words great height and nearness to Allah, and cites the hundred degrees of Paradise, found in al-Bukhari (2790). Two reports are only mentioned here: one on ranks among martyrs, which at-Tirmidhi (1644) calls hasan gharib, and one at-Tabari relays from al-Bara' ibn 'Azib for the joined reading, which Ibn Kathir calls gharib.",
            "bn": "ইনদা রাব্বিহিম, অর্থাৎ তাদের রবের কাছে। ইবন কাসীরের ব্যাখ্যায় এর মানে নিয়ামতভরা জান্নাতে। তিনি আনেন শহীদদের রূহ নিয়ে সেই বর্ণনা, যা মুসলিমে আছে (১৮৮৭), আর যার ভাষ্য আছে ৩:১৬৯ থেকে ৩:১৭১ আয়াতের আলোচনায়। সা'দী এ শব্দে শোনেন উঁচু মর্যাদা আর আল্লাহর নৈকট্য। তিনি আনেন জান্নাতের একশ স্তরের হাদীস, যা বুখারীতে আছে (২৭৯০)। আরও দুটি বর্ণনার এখানে শুধু উল্লেখ রইল। একটি শহীদদের স্তর নিয়ে, তিরমিযী (১৬৪৪) একে বলেছেন হাসান গরীব। অন্যটি জোড়া পাঠের পক্ষে বারা ইবন আযিব থেকে তাবারীর আনা, ইবন কাসীর একে বলেছেন গরীব।"
          },
          {
            "en": "Lahum ajruhum wa nuruhum: for them, their reward and their light. Al-Qurtubi, on the separate reading, explains it as the reward of their own selves and the light of their own selves. Al-Baghawi says the reward is for the righteous deeds they did, and the light is on the Sirat. Ibn Kathir calls it a great light running before them, in which they differ according to their deeds in this world. The reflection on 57:12 tells of that light; in 57:13 the hypocrites ask for some of it and are turned back.",
            "bn": "লাহুম আজরুহুম ওয়া নূরুহুম: তাদের জন্য তাদের প্রতিদান ও তাদের নূর। আলাদা বাক্যের মত ধরে কুরতুবী বলেন, এ তাদের নিজেদেরই প্রতিদান, নিজেদেরই নূর। বাগাভীর মতে প্রতিদানটা তাদের নেক আমলের জন্য, আর নূরটা সিরাতের উপর। ইবন কাসীর বলেন, বিরাট এক নূর তাদের সামনে ছুটে চলবে, আর দুনিয়ার আমল অনুযায়ী এতে তাদের মধ্যে কমবেশি হবে। সেই নূরের কথা আছে ৫৭:১২ আয়াতের আলোচনায়। আর ৫৭:১৩ আয়াতে মুনাফিকরা সেখান থেকে একটু ধার চায়, কিন্তু তাদের ফিরিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Reward nor Light",
          "bn": "প্রতিদানও নেই, নূরও নেই"
        },
        "p": [
          {
            "en": "Wa-lladhina kafaru wa kadhdhabu bi-ayatina ula'ika ashabu l-jahim: and those who disbelieved and denied Our signs, those are the companions of Hellfire. At-Tabari reads the signs as Allah's proofs and arguments, al-Qurtubi as the messengers and the miracles. Al-Qurtubi and the Muyassar both complete the contrast: they have no reward and no light. The same words stand in 5:10.",
            "bn": "ওয়াল্লাযীনা কাফারূ ওয়া কাযযাবূ বিআয়াতিনা উলাইকা আসহাবুল জাহীম: আর যারা কুফরি করেছে ও আমার নিদর্শনকে মিথ্যা বলেছে, তারাই জাহান্নামের অধিবাসী। তাবারীর মতে নিদর্শন মানে আল্লাহর দলিল ও প্রমাণ, কুরতুবীর মতে রাসূলগণ ও মুজিযা। কুরতুবী আর মুয়াসসার দুজনেই বৈপরীত্যটা পূর্ণ করেন: তাদের জন্য প্রতিদানও নেই, নূরও নেই। একই কথা আছে ৫:১০ আয়াতেও।"
          },
          {
            "en": "The sentence states an end that Allah decides, for a denial that He alone can measure. It describes. It gives no one a licence to pass a verdict on any living person or community, or to harm them. No reader knows how another life will close. It leaves each listener with their own answer to the signs that have reached them.",
            "bn": "এ বাক্য এমন এক পরিণামের কথা বলে, যার ফয়সালা আল্লাহর হাতে, আর এমন এক অস্বীকারের, যার মাপ শুধু তিনিই জানেন। আয়াতটি বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের উপর রায় দেওয়ার, কিংবা তাদের ক্ষতি করার কোনো অনুমতি কাউকে দেয় না। অন্য কারও জীবন কোন অবস্থায় শেষ হবে, কোনো পাঠক তা জানে না। শ্রোতার সামনে থাকে শুধু একটি প্রশ্ন: যে নিদর্শন আমার কাছে পৌঁছেছে, আমি তার কী জবাব দিলাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Room Below the Highest Rank",
          "bn": "উঁচু স্তরের নিচেও জায়গা"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a count. These verses, he says, gather the kinds of people: the givers, the siddiqun, the martyrs and the companions of Hellfire. One kind remains, named in Surah Fatir (35:32): the muqtasidun, who did what was required and left what was forbidden, yet fell short in some of the rights of Allah and of His servants. Their end is the Garden, he writes, even if some punishment reaches them for part of what they did.",
            "bn": "সা'দী শেষ করেন একটা হিসাব দিয়ে। তাঁর কথায়, এ আয়াতগুলোতে মানুষের শ্রেণিগুলো একসঙ্গে এসেছে: দানশীল, সিদ্দীক, শহীদ আর জাহান্নামের অধিবাসী। বাকি থাকে আরেক দল, যাদের কথা আছে সূরা ফাতিরে (৩৫:৩২): মুকতাসিদ, মাঝপথের মানুষ। তারা ফরজ আদায় করেছে, হারাম ছেড়েছে, তবু আল্লাহর কিছু হক আর বান্দার কিছু হকে ত্রুটি করে ফেলেছে। তিনি লেখেন, তাদের শেষ ঠিকানা জান্নাত, যদিও নিজেদের কিছু কাজের জন্য কিছু শাস্তি তাদের হতে পারে।"
          },
          {
            "en": "That leaves an ordinary believer with hope and with work. Nobody can award himself the rank of siddiq. But truth can be practised today: a promise kept as it was given, a mistake admitted, an event told without decoration, a kindness finished when no one is there to see it. Whichever way the sentence is read, it begins with believing in Allah and His messengers, and it ends with something each person carries as their own.",
            "bn": "তাই সাধারণ মুমিনের জন্য এখানে আশাও আছে, কাজও আছে। সিদ্দীকের মর্যাদা কেউ নিজেকে নিজে দিতে পারে না। কিন্তু সত্যের চর্চা আজই করা যায়: যেমন কথা দিয়েছি তেমনই রাখা, ভুল হলে মেনে নেওয়া, ঘটনা রং না চড়িয়ে বলা, কেউ না দেখলেও ভালো কাজটা শেষ করা। বাক্যটা যেভাবেই পড়া হোক, শুরুটা আল্লাহ ও তাঁর রাসূলদের উপর ঈমান দিয়ে। আর শেষটা এমন কিছু দিয়ে, যা প্রত্যেকের একান্ত নিজের।"
          }
        ]
      }
    ]
  },
  "57:20": {
    "sections": [
      {
        "h": {
          "en": "A Command Before the List",
          "bn": "তালিকার আগে আদেশ"
        },
        "p": [
          {
            "en": "The verse opens with i'lamu, know: a fact to be held, not an opinion to be weighed. Then annama al-hayatu ad-dunya, that the life of this world is. Al-Qurtubi and al-Baghawi both treat the ma here as a connective, so the plain sense is that this world's life is what the list names. At-Tabari paraphrases the address as: know, O people, that the enjoyment of the worldly life hastened to you is nothing but this. Ibn Kathir says Allah is belittling worldly life here.",
            "bn": "আয়াতের শুরু ই'লামূ দিয়ে: জেনে রাখো। এখানে ভেবে দেখার জন্য কোনো মত পেশ করা হচ্ছে না, ধরে রাখার মতো একটা সত্য জানিয়ে দেওয়া হচ্ছে। তারপর আন্নামাল হায়াতুদ দুনইয়া: দুনিয়ার জীবন তো। কুরতুবী ও বাগাভী দুজনেই এখানকার 'মা'-কে সংযোজক অব্যয় ধরেন। ফলে সোজা অর্থ দাঁড়ায়, দুনিয়ার জীবন হলো তালিকায় যা আছে তা-ই। তাবারী সম্বোধনটা খুলে বলেন এভাবে: হে মানুষ, জেনে রাখো, তোমাদের হাতে আগাম তুলে দেওয়া দুনিয়ার জীবনের ভোগ এ ছাড়া আর কিছু নয়। ইবন কাসীর বলেন, আল্লাহ এখানে দুনিয়ার ব্যাপারটাকে হালকা ও তুচ্ছ করে দেখাচ্ছেন।"
          },
          {
            "en": "Two readers give two reasons for the verse's place. Ma'arif al-Qur'an notes that the verses before it described the people of Paradise and of Hell, and says that what deprives a person of the Hereafter is absorption in passing pleasures that make him forget it; so the surah now shows what worldly life really is. Al-Qurtubi gives another link: a person may abandon jihad from fear of being killed, so the verse shows that worldly life runs out, and Allah's command should not be left to guard what does not last.",
            "bn": "আয়াতটা এখানে কেন, তার দুটি ব্যাখ্যা পাওয়া যায়। মাআরিফুল কুরআন বলে, আগের আয়াতগুলোতে জান্নাতবাসী ও জাহান্নামবাসীর অবস্থা এসেছে। আর মানুষ আখিরাত থেকে বঞ্চিত হয় মূলত ক্ষণস্থায়ী ভোগে ডুবে থেকে, যা তাকে পরকাল ভুলিয়ে দেয়। তাই সূরা এবার দুনিয়ার আসল চেহারা দেখায়। কুরতুবী অন্য একটি যোগসূত্র দেখান। মানুষ অনেক সময় নিহত হওয়ার ভয়ে জিহাদ ছেড়ে দেয়। আয়াত তাই জানিয়ে দেয়, দুনিয়ার জীবন ফুরিয়ে যায়। যা টিকবে না, তা আগলে রাখতে গিয়ে আল্লাহর হুকুম ছেড়ে দেওয়া চলে না।"
          },
          {
            "en": "The neighbouring verses sharpen this. Earlier in the passage, 57:17 also opened with i'lamu: know that Allah gives life to the earth after its death. Here the same command shows the growth on that earth dying again. Before that, 57:16 asked whether the time had not come for believers' hearts to humble themselves at Allah's remembrance. And 57:21, right after, turns the whole passage into a command: race towards forgiveness from your Lord and a Garden as wide as the heavens and the earth.",
            "bn": "পাশের আয়াতগুলো কথাটাকে আরও ধারালো করে। এই অংশেরই আগের দিকে ৫৭:১৭-ও শুরু হয়েছিল ই'লামূ দিয়ে: জেনে রাখো, আল্লাহ মৃত জমিনকে আবার জীবিত করেন। এখানে সেই একই আদেশ দেখায়, সেই জমিনের ফসল আবার মরে যাচ্ছে। তার আগে ৫৭:১৬ প্রশ্ন তুলেছিল, মুমিনদের অন্তর আল্লাহর জিকিরে বিনীত হওয়ার সময় কি এখনো আসেনি। আর ঠিক পরের আয়াত ৫৭:২১ পুরো আলোচনাকে আদেশে পরিণত করে: তোমাদের রবের ক্ষমা আর আসমান-জমিনের মতো প্রশস্ত জান্নাতের দিকে দৌড়ে এগিয়ে যাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Bodies at Play, Hearts Diverted",
          "bn": "দেহের খেলা, মনের মত্ততা"
        },
        "p": [
          {
            "en": "The first pair is la'ib wa lahw, play and diversion. Al-Muyassar and as-Sa'di give the same compact gloss: play is what bodies do with the world, and diversion is what hearts do with it. Al-Baghawi defines la'ib as something vain that yields nothing, and lahw as a joy that then ends; al-Qurtubi gives the same two definitions. At-Tabari calls it play and diversion that you amuse yourselves with. In each definition the fault lies in how it ends: nothing is kept, and the joy is gone.",
            "bn": "প্রথম জোড়া লা'ইব ও লাহউ: খেলা আর মত্ততা। মুয়াসসার ও সা'দী একই সংক্ষিপ্ত ব্যাখ্যা দেন: দুনিয়া নিয়ে দেহ খেলে, আর মন মেতে থাকে। বাগাভীর সংজ্ঞায় লা'ইব হলো অসার জিনিস, যা থেকে কিছুই হাতে আসে না। আর লাহউ এমন আনন্দ, যা একটু পরেই ফুরিয়ে যায়। কুরতুবীও এই দুই সংজ্ঞা দেন। তাবারীর ভাষায়, এ এমন খেলা ও আমোদ, যা নিয়ে তোমরা মজা করো। প্রতিটি সংজ্ঞায় দোষটা শেষ পরিণতিতে: হাতে কিছু থাকে না, আনন্দটাও থাকে না।"
          },
          {
            "en": "Al-Qurtubi gathers several more readings. Qatada said that play and diversion here mean eating and drinking. Mujahid said that every play is a diversion. It was also said that play is whatever draws a person towards the world and diversion is whatever distracts him from the Hereafter; and it was said that play is acquiring possessions and diversion is women. Al-Qurtubi adds that this meaning was already discussed in al-An'am. The verse itself names the two words and leaves the reader to recognise them.",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন। কাতাদা বলেছেন, এখানে খেলা ও আমোদ মানে খাওয়া-দাওয়া। মুজাহিদ বলেছেন, সব খেলাই আমোদ। কেউ বলেছেন, লা'ইব সেটাই যা মানুষকে দুনিয়ার দিকে টানে, আর লাহউ সেটা যা আখিরাত থেকে মন সরিয়ে নেয়। আবার কেউ বলেছেন, লা'ইব হলো সম্পদ জমানো আর লাহউ হলো নারী। কুরতুবী জানান, এ অর্থের আলোচনা সূরা আনআমে আগেই হয়ে গেছে। আয়াত নিজে শুধু শব্দ দুটি বলে দেয়। চিনে নেওয়ার কাজটা পাঠকের।"
          },
          {
            "en": "Ma'arif al-Qur'an separates the two by purpose. La'ib is play with no purpose at all, like the movements of small children; lahw is a game played for enjoyment that may also serve a side purpose such as exercise, like the sports of older children. As-Sa'di turns to the people the words describe: they have spent the hours of their lives with heedless hearts, forgetting Allah's remembrance and what lies ahead of them. The wakeful are the opposite, he says; their hearts are filled with remembering Allah, knowing Him and loving Him.",
            "bn": "মাআরিফুল কুরআন দুটিকে আলাদা করে উদ্দেশ্য দিয়ে। লা'ইব এমন খেলা, যার কোনো উদ্দেশ্যই নেই, ছোট শিশুর হাত-পা ছোড়ার মতো। লাহউ আনন্দের জন্য খেলা, তবে তাতে ব্যায়ামের মতো বাড়তি কোনো উপকারও থাকতে পারে, যেমন বড় ছেলেমেয়েদের খেলাধুলা। সা'দী তাকান সেই মানুষদের দিকে, যাদের কথা শব্দ দুটি বলে। গাফিল মন নিয়ে তারা জীবনের সময় পার করে দিয়েছে, আল্লাহর জিকির আর সামনে যা অপেক্ষা করছে তা ভুলে। সা'দী বলেন, জাগ্রত মানুষেরা ঠিক উল্টো। তাদের অন্তর আল্লাহর জিকির, তাঁর পরিচয় আর তাঁর ভালোবাসায় ভরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Finery, Rank and Numbers",
          "bn": "সাজ, বড়াই আর সংখ্যার পাল্লা"
        },
        "p": [
          {
            "en": "Then zinah, adornment. As-Sa'di lists where it shows: in clothing, food and drink, mounts, houses and palaces, and standing among people. Al-Baghawi calls it a look you adorn yourselves with. Al-Qurtubi says the disbeliever adorns himself with the world and does not work for the Hereafter, and so does anyone who adorns himself in something other than obedience to Allah. On his reading the fault lies in adornment that takes the place of work for the Hereafter.",
            "bn": "তারপর যীনাহ: সাজসজ্জা। সা'দী দেখান, তা কোথায় কোথায় ফুটে ওঠে: পোশাকে, খাবার-পানীয়ে, বাহনে, বাড়িঘর ও প্রাসাদে, আর মানুষের মাঝে পদমর্যাদায়। বাগাভীর ভাষায়, এ এমন চেহারা, যা দিয়ে তোমরা নিজেদের সাজাও। কুরতুবী বলেন, কাফির দুনিয়া দিয়ে নিজেকে সাজায়, আখিরাতের জন্য কিছু করে না। আল্লাহর আনুগত্যের বাইরে যে নিজেকে সাজায়, তার অবস্থাও একই। তাঁর ব্যাখ্যায় দোষটা সেই সাজে, যা আখিরাতের কাজের জায়গা দখল করে নেয়।"
          },
          {
            "en": "Tafakhurun baynakum, boasting among yourselves. At-Tabari: each of you boasts over the other of the finery he has been given. Al-Qurtubi records that the boasting may be of the world itself, of physique and strength, or of lineage, as was the Arabs' custom of boasting of their forefathers. Here he cites a sentence that Muslim records in one route of a long sermon (Muslim 2865): the Prophet ﷺ said, 'Allah has revealed to me that you should be humble, so that no one boasts over another and no one wrongs another.'",
            "bn": "তাফাখুরুম বাইনাকুম: নিজেদের মধ্যে বড়াই। তাবারী বলেন, দুনিয়ার যে জাঁকজমক যে পেয়েছে, তা নিয়ে একে অপরের উপর গর্ব করে। কুরতুবী লিখেছেন, গর্বটা হতে পারে দুনিয়া নিয়েই, হতে পারে শরীর ও শক্তি নিয়ে, আবার বংশ নিয়েও। বাপ-দাদার নাম নিয়ে বড়াই করা ছিল আরবদের রীতি। এখানে তিনি একটি বাক্য আনেন, যা ইমাম মুসলিম তাঁর সহীহ গ্রন্থে এক দীর্ঘ খুতবার একটি সূত্রে এনেছেন (মুসলিম ২৮৬৫)। নবী ﷺ বলেছেন: 'আল্লাহ আমার কাছে ওহী পাঠিয়েছেন যে তোমরা বিনয়ী হও, যাতে কেউ কারও উপর গর্ব না করে, আর কেউ কারও উপর বাড়াবাড়ি না করে।'"
          },
          {
            "en": "Then takathurun fil-amwali wal-awlad, vying for more in wealth and children. At-Tabari: each of you vaunts the number of his possessions and offspring over the other. Al-Qurtubi notes that vying with sons and wealth was the custom of the Jahiliyyah, while believers vie with faith and obedience. As-Sa'di says that whoever knows the world for what it is treats it as a crossing, not a home; when someone tries to outnumber him in wealth and children, he competes with righteous deeds. A little further on, 57:23 ends: Allah does not love anyone self-deluded and boastful.",
            "bn": "তারপর তাকাসুরুন ফিল আমওয়ালি ওয়াল আওলাদ: ধনসম্পদ ও সন্তানে বেশি হওয়ার পাল্লা। তাবারী বলেন, প্রত্যেকে নিজের সম্পদ আর সন্তানের সংখ্যা নিয়ে অন্যের সামনে দেমাক দেখায়। কুরতুবী জানান, ছেলে আর সম্পদের সংখ্যা নিয়ে পাল্লা দেওয়া ছিল জাহিলিয়াতের রীতি, আর মুমিনরা পাল্লা দেয় ঈমান ও আনুগত্যে। সা'দী বলেন, যে দুনিয়ার আসল রূপ চেনে, সে একে পারাপারের পথ বানায়, স্থায়ী ঠিকানা নয়। কেউ সম্পদ আর সন্তানে তাকে ছাড়িয়ে যেতে চাইলে সে পাল্লা দেয় নেক আমলে। একটু পরে ৫৭:২৩ শেষ হয় এ কথায়: আল্লাহ কোনো দাম্ভিক অহংকারীকে ভালোবাসেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Childhood to Old Age",
          "bn": "শৈশব থেকে বার্ধক্য"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the five words as the stages of a life, in order: play and diversion in early life, adornment of body and dress in youth, then boasting over peers, and in old age rivalry to amass wealth and children. Each phase, it adds, seems the goal of life while it lasts and looks hollow once it is over. Al-Qurtubi reports another comparison from some later scholars: play like children's, diversion like young men's, adornment like women's, boasting like rivals', and vying like a landowner's.",
            "bn": "মাআরিফুল কুরআন পাঁচটি শব্দকে জীবনের ধাপ হিসেবে পড়ে, যে ক্রমে সেগুলো আসে। শৈশবে খেলা ও আমোদ, যৌবনে শরীর আর পোশাকের সাজ, তারপর সমবয়সীদের উপর বড়াই, আর বার্ধক্যে সম্পদ ও সন্তান বাড়ানোর পাল্লা। প্রতিটি ধাপ যতক্ষণ চলে, ততক্ষণ সেটাকেই জীবনের লক্ষ্য মনে হয়। পেরিয়ে গেলে ফাঁপা লাগে। কুরতুবী পরবর্তী যুগের কিছু আলেমের আরেকটি তুলনা আনেন: খেলা শিশুদের মতো, আমোদ তরুণদের মতো, সাজ নারীদের মতো, বড়াই সমকক্ষদের মতো, আর বেশি হওয়ার পাল্লা জমিদারের মতো।"
          },
          {
            "en": "Al-Qurtubi also records a third view: that the world resembles these five things in passing away. Ibn Kathir applies the idea of life's stages to the parable rather than to the five words. The world starts young, then matures, then grows old, and so does a person: fresh and strong at first, then changing, then too weak for small tasks. He cites 30:54 on weakness, then strength, then weakness and grey hair. These readings belong to the scholars named; the verse itself does not number the five words as stages.",
            "bn": "কুরতুবী তৃতীয় একটি মতও উল্লেখ করেন: ফুরিয়ে যাওয়ার দিক থেকে দুনিয়া এই পাঁচ জিনিসের মতো। ইবন কাসীর জীবনের ধাপের ধারণাটা পাঁচ শব্দের উপর নয়, পরের উপমার উপর বসান। দুনিয়া প্রথমে তরুণ, তারপর পরিণত, তারপর বুড়ো হয়। মানুষও তেমন। শুরুতে সতেজ ও সবল, তারপর বদলাতে থাকে, শেষে ছোটখাটো কাজও আর পারে না। এখানে তিনি ৩০:৫৪ আনেন: দুর্বলতা, তারপর শক্তি, তারপর আবার দুর্বলতা ও পাকা চুল। এগুলো ব্যাখ্যা, যাঁদের নাম বলা হলো তাঁদের। আয়াত পাঁচটি শব্দ পাশাপাশি রাখে, ধাপ হিসেবে গুনে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Farmers, or Those Who Deny?",
          "bn": "কৃষক, নাকি অস্বীকারকারী?"
        },
        "p": [
          {
            "en": "Ka-mathali ghaythin: like the likeness of rain. Ibn Kathir explains ghayth as the rain that comes after people have despaired, citing 42:28. Then a'jaba al-kuffara nabatuhu: its growth delights al-kuffar. Here the commentators genuinely differ. Al-Baghawi and al-Muyassar gloss al-kuffar simply as the cultivators, and al-Qurtubi gives the reason: they cover the seed, and Ma'arif al-Qur'an calls farmers the word's literal sense. On this reading the field pleased those who know crops best, and al-Qurtubi says that when it pleases the cultivators, that is the utmost of what is admired.",
            "bn": "কামাসালি গাইসিন: বৃষ্টির উপমার মতো। ইবন কাসীর বলেন, গাইস হলো সেই বৃষ্টি, যা মানুষ নিরাশ হয়ে পড়ার পর নামে। প্রমাণ হিসেবে তিনি ৪২:২৮ আনেন। তারপর আ'জাবাল কুফফারা নাবাতুহু: তার ফসল কুফফারকে মুগ্ধ করে। এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। বাগাভী ও মুয়াসসার কুফফার শব্দের অর্থ করেন সোজা চাষি। কুরতুবী কারণটা বলেন: তারা বীজ মাটিতে ঢেকে দেয়। মাআরিফুল কুরআনও বলে, শব্দটির আক্ষরিক অর্থের মধ্যে কৃষকও পড়ে। এ ব্যাখ্যায় ক্ষেত মুগ্ধ করেছে তাদের, যারা ফসল সবচেয়ে ভালো চেনে। কুরতুবীর ভাষায়, চাষিকে যা মুগ্ধ করে, সৌন্দর্যের বিচারে সেটাই শেষ কথা।"
          },
          {
            "en": "The other reading takes al-kuffar in its usual sense, those who disbelieve in Allah. Al-Qurtubi reports it and calls it good: the root of being dazzled by the world lies with them, while in believers it is only a branch that shrinks when they remember the Hereafter. As-Sa'di: those who confined their aims and gaze to the world. Ibn Kathir joins the two: as farmers admire the crop, so disbelievers admire this life, being the most eager for it. Ma'arif al-Qur'an sets out both readings.",
            "bn": "অন্য ব্যাখ্যাটি কুফফার শব্দকে তার প্রচলিত অর্থে নেয়: যারা আল্লাহকে অস্বীকার করে। কুরতুবী মতটি উল্লেখ করে বলেন, এটি ভালো মত। দুনিয়ার চাকচিক্যে মুগ্ধ হওয়ার মূলটা তাদের মধ্যেই। মুমিনদের মধ্যে এর কেবল শাখা-প্রশাখা থাকে, আর আখিরাতের কথা মনে পড়লে তা ছোট হয়ে আসে। সা'দী এভাবেই পড়েন: যারা নিজেদের লক্ষ্য আর দৃষ্টি দুনিয়াতেই আটকে রেখেছে। ইবন কাসীর দুটিকে মেলান। চাষি যেমন ফসলে মুগ্ধ হয়, কাফিররাও তেমনি দুনিয়ায় মুগ্ধ, কারণ এর প্রতি তাদের লোভই সবচেয়ে বেশি। মাআরিফুল কুরআন দুটি ব্যাখ্যাই তুলে ধরে।"
          },
          {
            "en": "These are two readings with their holders, and nothing here decides between them. Where the second is taken, it should be read as the commentators frame it: a description of a heart that makes this world its whole aim, set inside a parable about a crop. It passes no sentence on any living person and licenses nothing against any individual or community. Al-Qurtubi himself finds a branch of the same attachment among believers.",
            "bn": "এ দুটি ব্যাখ্যা, যার যার প্রবক্তাসহ। কোনটি ঠিক, এখানে তার মীমাংসা করা হচ্ছে না। কেউ দ্বিতীয়টি নিলে তাফসীরকারেরা যেভাবে বলেছেন, সেভাবেই পড়তে হবে। এ এমন অন্তরের বর্ণনা, যে দুনিয়াকেই একমাত্র লক্ষ্য বানিয়েছে, আর বর্ণনাটা বসানো আছে ফসলের এক উপমার ভেতরে। আয়াতটি কোনো জীবিত মানুষের উপর রায় দেয় না, কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। কুরতুবী নিজেই এই টানের একটা শাখা মুমিনদের মধ্যেও দেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yellowing, Then Straw",
          "bn": "হলুদ হয়ে খড়কুটো"
        },
        "p": [
          {
            "en": "Thumma yahiju fa-tarahu musfarran thumma yakunu hutama: then it dries, and you see it yellow, then it becomes debris. At-Tabari glosses yahiju as dries, yellow as after it had been green and fresh, and hutam as dry plants broken into pieces. Al-Baghawi says it breaks and shatters after drying, and perishes. Al-Qurtubi has it lose its freshness and end as crumbs and straw, its beauty gone, and adds: so is the disbeliever's world. He says this parable was explained already in Yunus and al-Kahf, at 10:24 and 18:45.",
            "bn": "সুম্মা ইয়াহীজু ফাতারাহু মুসফাররান সুম্মা ইয়াকূনু হুতামা: তারপর তা শুকিয়ে যায়, তুমি দেখো তা হলুদ হয়ে গেছে, তারপর তা হয়ে যায় খড়কুটো। তাবারী ইয়াহীজু-র অর্থ করেন শুকিয়ে যাওয়া। হলুদ মানে, আগে যা সবুজ আর সতেজ ছিল। আর হুতাম হলো ভেঙে টুকরো হয়ে যাওয়া শুকনো গাছপালা। বাগাভী বলেন, শুকানোর পর তা ভেঙে চুরচুর হয়ে শেষ হয়ে যায়। কুরতুবীর বর্ণনায় সতেজ ভাব হারিয়ে তা গুঁড়ো আর খড় হয়ে যায়, সৌন্দর্য আর থাকে না। তিনি যোগ করেন: কাফিরের দুনিয়াও এমন। তিনি জানান, এ উপমার ব্যাখ্যা সূরা ইউনুস ও কাহফে আগেই এসেছে, ১০:২৪ ও ১৮:৪৫ আয়াতে।"
          },
          {
            "en": "As-Sa'di draws the scene out as a life. The world is bright for its owner; whatever he wants of it comes, and every door he turns to stands open. Then decree strikes and takes it out of his hand, or takes him away from it, and he leaves empty-handed, carrying nothing from it but his shroud. Ibn Kathir's parallel is the body: youth, then middle age with its strength draining, then old age, when small things are beyond it. Both readers watch the same verbs at work in a life.",
            "bn": "সা'দী দৃশ্যটাকে একটা জীবনের গল্পে মেলে ধরেন। দুনিয়া তার মালিকের কাছে ঝলমলে। যা চায় তা-ই পায়, যে দরজার দিকে যায়, সেটাই খোলা। তারপর তাকদীর আঘাত হানে। হয় দুনিয়াটা তার হাত থেকে কেড়ে নেয়, নয়তো তাকেই দুনিয়া থেকে তুলে নেয়। সে খালি হাতে বিদায় নেয়, কাফনটুকু ছাড়া দুনিয়া থেকে কিছুই সঙ্গে যায় না। ইবন কাসীর মিল খোঁজেন শরীরে: যৌবন, তারপর মাঝবয়স, যখন শক্তি কমতে থাকে, তারপর বার্ধক্য, যখন ছোট কাজও সাধ্যের বাইরে চলে যায়। দুজনেই ক্রিয়াগুলোকে একটা জীবনের ভেতরে কাজ করতে দেখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Punishment, Two Gifts",
          "bn": "এক শাস্তি, দুই দান"
        },
        "p": [
          {
            "en": "Wa fil-akhirati 'adhabun shadidun wa maghfiratun minallahi wa ridwan: and in the Hereafter a severe punishment, and forgiveness from Allah, and good pleasure. At-Tabari assigns the punishment to the disbelievers and the forgiveness and pleasure to those who believe in Allah and His Messenger, and cites Qatada: people end up at these two outcomes in the Hereafter. Al-Baghawi cites Muqatil: punishment for Allah's enemies, forgiveness and pleasure for His friends and those who obey Him. Ibn Kathir and as-Sa'di both say the coming Hereafter holds nothing but one or the other.",
            "bn": "ওয়া ফিল আখিরাতি আযাবুন শাদীদুন ওয়া মাগফিরাতুম মিনাল্লাহি ওয়া রিদওয়ান: আর আখিরাতে আছে কঠিন শাস্তি, আর আল্লাহর ক্ষমা ও সন্তুষ্টি। তাবারী শাস্তিটা রাখেন কাফিরদের জন্য, আর ক্ষমা ও সন্তুষ্টি আল্লাহ ও তাঁর রাসূলের প্রতি ঈমানদারদের জন্য। সঙ্গে কাতাদার কথা আনেন: আখিরাতে মানুষ এই দুই পরিণতির কোনো একটিতে গিয়ে পৌঁছায়। বাগাভী আনেন মুকাতিলের কথা: শাস্তি আল্লাহর শত্রুদের জন্য, ক্ষমা ও সন্তুষ্টি তাঁর বন্ধু ও অনুগত বান্দাদের জন্য। ইবন কাসীর ও সা'দী দুজনেই বলেন, আসন্ন আখিরাতে এ দুইয়ের কোনো একটি ছাড়া তৃতীয় কিছু নেই।"
          },
          {
            "en": "A recitation point follows. Al-Qurtubi says a pause after shadid is good, starting again at maghfiratun for the believers; al-Farra' read the and here as either-or, so that one should not pause at shadid. At-Tabari reports the same either-or view from some scholars of Arabic, unnamed. Ma'arif al-Qur'an comments on the balance: punishment comes first because the preceding verses described people absorbed in worldly pleasure, and two things follow for believers. Forgiveness saves from the punishment; pleasure adds Paradise and its lasting favours.",
            "bn": "এরপর তিলাওয়াতের একটি প্রশ্ন। কুরতুবী বলেন, শাদীদ-এ থামা ভালো, তারপর মুমিনদের প্রসঙ্গে মাগফিরাতুন থেকে আবার শুরু। ফাররা এখানকার 'ওয়া'-কে 'অথবা' অর্থে পড়েছেন, ফলে তাঁর মতে শাদীদ-এ থামা চলে না। তাবারীও কিছু আরবি ভাষাবিদের কাছ থেকে একই 'হয় এটা, নয় ওটা' মত আনেন, তবে কারও নাম বলেন না। মাআরিফুল কুরআন ভারসাম্যটা নিয়ে কথা বলে। শাস্তির উল্লেখ আগে, কারণ আগের আয়াতগুলোতে দুনিয়ার ভোগে ডুবে থাকা মানুষের কথা এসেছে। তারপর মুমিনদের জন্য দুটি জিনিস। ক্ষমা শাস্তি থেকে বাঁচায়, আর সন্তুষ্টি তার সঙ্গে যোগ করে জান্নাত ও তার স্থায়ী নিয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision, or a Delusion",
          "bn": "পাথেয়, নাকি ধোঁকা"
        },
        "p": [
          {
            "en": "Wa mal-hayatu ad-dunya illa mata'u al-ghurur: the life of this world is only the enjoyment of delusion. Ibn Kathir: a passing enjoyment that deceives whoever leans on it, until he believes there is no home but this and no return after it. As-Sa'di: it is used to meet needs, and only weak minds are fooled by it, those whom the Deceiver deceives about Allah, the phrase 57:14 used. Al-Qurtubi: it deceives the disbelievers, while for the believer it is provision that carries him to Paradise. Al-Muyassar limits it to whoever works for it forgetting his Hereafter.",
            "bn": "ওয়ামাল হায়াতুদ দুনইয়া ইল্লা মাতাউল গুরূর: দুনিয়ার জীবন তো ধোঁকার সামগ্রী ছাড়া কিছু নয়। ইবন কাসীর বলেন, এ এমন ক্ষণস্থায়ী ভোগ, যে এর উপর ভর দেয় তাকে ধোঁকা দেয়। শেষে সে ভাবতে থাকে, এর বাইরে কোনো ঘর নেই, এরপর কোনো ফেরা নেই। সা'দী বলেন, এ দিয়ে প্রয়োজন মেটে। এতে ভোলে কেবল দুর্বল বুদ্ধির লোকেরা, যাদের বড় প্রতারক আল্লাহর ব্যাপারে প্রতারিত করে। কথাটা ৫৭:১৪-এ আগেই এসেছে। কুরতুবী বলেন, এটা কাফিরদের ধোঁকা দেয়, আর মুমিনের কাছে দুনিয়া জান্নাতে পৌঁছানোর পাথেয়। মুয়াসসার একে সীমিত করেন তার বেলায়, যে আখিরাত ভুলে দুনিয়ার জন্য খাটে।"
          },
          {
            "en": "At-Tabari and Ibn Kathir attach the saying that a whip's space in Paradise is better than the world and all in it; Ibn Kathir notes the Sahih has it without the added call to recite this clause (see 3:185). He also cites a hadith that al-Bukhari records in his Sahih from 'Abdullah (RA): the Prophet ﷺ said, 'Paradise is nearer to any of you than the strap of his sandal, and so is the Fire' (Bukhari 6488). Both are that near, says Ibn Kathir, hence the call to hasten that 57:21 makes.",
            "bn": "তাবারী ও ইবন কাসীর এখানে সেই বাণী আনেন যে জান্নাতে একটি চাবুক রাখার জায়গা দুনিয়া ও তার সবকিছুর চেয়ে উত্তম। ইবন কাসীর জানান, সহীহ গ্রন্থে বাণীটি আছে, তবে এই অংশটি পড়ার বাড়তি নির্দেশ ছাড়া (দেখুন ৩:১৮৫)। তিনি আরেকটি হাদীসও আনেন, যা ইমাম বুখারী তাঁর সহীহ গ্রন্থে আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেছেন। নবী ﷺ বলেছেন: 'জান্নাত তোমাদের যে কারও কাছে তার জুতার ফিতার চেয়েও কাছে, আর জাহান্নামও তেমনি' (বুখারী ৬৪৮৮)। ইবন কাসীর বলেন, দুটিই যখন এত কাছে, তাই তো তাড়াতাড়ি এগোনোর ডাক, যে ডাক ৫৭:২১ দেয়।"
          }
        ]
      }
    ]
  },
  "57:22-23": {
    "sections": [
      {
        "h": {
          "en": "Set Between Two Warnings",
          "bn": "দুই সতর্কবার্তার মাঝখানে"
        },
        "p": [
          {
            "en": "These two verses of Surah al-Hadid come straight after 57:20, which calls worldly life play, diversion, adornment and rivalry in wealth and children, and 57:21, which tells believers to race towards forgiveness and a Garden as wide as the heavens and the earth. Ma'arif al-Qur'an names two things that make a person heedless of Allah and the Hereafter: absorption in the comforts of this world, which the preceding verses warned against, and calamities and hardships that push a person into hopelessness. These verses, it says, deal with the second.",
            "bn": "সূরা হাদীদের এই দুটি আয়াত এসেছে ৫৭:২০ আর ৫৭:২১-এর ঠিক পরে। ৫৭:২০ দুনিয়ার জীবনকে বলেছে খেলা, তামাশা, সাজসজ্জা আর ধনসম্পদ ও সন্তানে পাল্লাপাল্লি। ৫৭:২১ মুমিনদের ডাক দিয়েছে রবের মাগফিরাত আর আসমান-যমীনের মতো প্রশস্ত জান্নাতের দিকে দৌড়ে যেতে। মাআরিফুল কুরআন বলে, দুই জিনিস মানুষকে আল্লাহ ও আখিরাত থেকে গাফেল করে। এক, দুনিয়ার আরাম-আয়েশে ডুবে থাকা, যার ব্যাপারে আগের আয়াতগুলো সাবধান করেছে। দুই, বিপদ-আপদ আর কষ্ট, যা মানুষকে হতাশায় ঠেলে দেয়। এই আয়াতগুলোর আলোচনা দ্বিতীয়টি নিয়ে।"
          },
          {
            "en": "Al-Qurtubi records, under the words it has been said, a reading that ties the verse to what came before. Allah was making light for the believers of what struck them in jihad, the killing and the wounds, and showing that what held them back from it, guarding their wealth and the losses that fell on it, was all written and decreed, with no warding it off; a person's duty is only to carry out the command. The next verse, 57:24, then turns to those who are stingy and urge stinginess on others.",
            "bn": "কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে একটি ব্যাখ্যা আনেন, যা আয়াতটিকে আগের আলোচনার সঙ্গে জুড়ে দেয়। সে ব্যাখ্যায় আল্লাহ মুমিনদের জন্য জিহাদে পাওয়া আঘাত আর মৃত্যুর কষ্ট হালকা করে দিচ্ছিলেন। আর যে জিনিস তাদের জিহাদ থেকে পিছিয়ে রাখত, মানে সম্পদ আগলে রাখা আর তাতে লোকসানের ভয়, তাও লেখা ও নির্ধারিত, ঠেকানোর উপায় নেই। মানুষের কাজ শুধু হুকুম পালন করা। এর পরের আয়াত ৫৭:২৪ কথা বলে তাদের নিয়ে, যারা নিজেরা কৃপণতা করে আর অন্যকেও কৃপণতার পরামর্শ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Drought, Blight and Sickness",
          "bn": "খরা, ফসলহানি আর রোগব্যাধি"
        },
        "p": [
          {
            "en": "Ma asaba min musibatin fil-ardi wa la fi anfusikum: no calamity strikes in the earth or in yourselves. At-Tabari reads the calamity in the earth as its droughts and dearths, the loss of its crops and their ruin, and the calamity in yourselves as aches, pains and sicknesses. Qatada, in reports that at-Tabari and Ibn Kathir both carry, says the earth's calamity is the lean years, which Ibn Kathir explains as drought, and the calamity in the self is pains and illnesses.",
            "bn": "মা আসাবা মিন মুসীবাতিন ফিল আরদি ওয়া লা ফী আনফুসিকুম: যমীনে বা তোমাদের নিজেদের উপর কোনো মুসীবত আসে না। তাবারীর ব্যাখ্যায় যমীনের মুসীবত হলো খরা আর অনাবৃষ্টি, ফসল নষ্ট হয়ে যাওয়া আর তা পচে যাওয়া। নিজেদের উপর মুসীবত হলো ব্যথা, যন্ত্রণা আর অসুখ। কাতাদার বর্ণনা তাবারী ও ইবন কাসীর দুজনেই আনেন। তাঁর মতে যমীনের মুসীবত হলো আকালের বছরগুলো, যাকে ইবন কাসীর খরা বলে ব্যাখ্যা করেন। আর নিজের উপর মুসীবত মানে ব্যথা আর রোগ।"
          },
          {
            "en": "Others widen the list. Al-Qurtubi gives Muqatil's famine and scarcity of plants and fruit, and another view, blights on the crops; for the self he gives Qatada's pains and sicknesses, a view from Ibn Hayyan that it means the carrying out of prescribed penalties, and a sense reported from Ibn Jurayj, hardship of livelihood. Al-Baghawi has failing rain, few plants and shrinking fruit in the earth, and in the self illnesses and the loss of children. The Muyassar lists illnesses, hunger and sickness, and Ma'arif al-Qur'an adds earthquake, loss in business and the loss of loved ones.",
            "bn": "অন্যরা তালিকাটা আরও বড় করেন। কুরতুবী মুকাতিলের কথা আনেন: দুর্ভিক্ষ, গাছপালা আর ফলের ঘাটতি। আরেক মতে, ফসলের উপর আসা দুর্যোগ। নিজেদের ব্যাপারে তিনি আনেন কাতাদার ব্যথা ও অসুখের কথা, ইবন হাইয়ানের মত যে এর মানে হদ্দের শাস্তি কার্যকর হওয়া, আর ইবন জুরাইজ থেকে বর্ণিত অর্থ, জীবিকার টানাটানি। বাগাভীর ব্যাখ্যায় যমীনে বৃষ্টি না হওয়া, গাছপালা কমে যাওয়া আর ফলন কমে যাওয়া। নিজেদের উপর রোগব্যাধি আর সন্তান হারানো। মুয়াসসার বলে রোগ, ক্ষুধা আর অসুস্থতা। মাআরিফুল কুরআন এর সঙ্গে যোগ করে ভূমিকম্প, ব্যবসায় লোকসান আর প্রিয়জন হারানো।"
          },
          {
            "en": "Some go further still. At-Tabari records, under others said, a report from Ibn 'Abbas (RA) that the verse means a calamity in religion or in worldly life. As-Sa'di makes it cover the whole range of what befalls creation, good and bad alike, all of it written in the Preserved Tablet, small and great. Qatada adds, as something that reached him, that nobody is scratched by a twig, or stumbles, or feels a vein twitch, except because of a sin, and what Allah pardons is more; at-Tabari and Ibn Kathir both carry the line.",
            "bn": "কেউ কেউ আরও এগিয়ে যান। তাবারী 'অন্যরা বলেছেন' শিরোনামে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন: এখানে দ্বীনের মুসীবত আর দুনিয়ার মুসীবত দুটোই উদ্দেশ্য। সা'দী এর মধ্যে সৃষ্টির উপর যা কিছু আসে সবই ধরেন, ভালো-মন্দ দুটোই। ছোট-বড় সবকিছু লাওহে মাহফূজে লেখা। কাতাদা তাঁর কাছে পৌঁছানো একটি কথা যোগ করেন: কারও গায়ে কাঠির আঁচড় লাগে না, পা হোঁচট খায় না, কোনো রগ কেঁপে ওঠে না, গুনাহের কারণ ছাড়া। আর আল্লাহ যা মাফ করে দেন তা আরও বেশি। তাবারী ও ইবন কাসীর দুজনেই কথাটি আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled Before the Soul",
          "bn": "প্রাণ সৃষ্টির আগেই চূড়ান্ত"
        },
        "p": [
          {
            "en": "Illa fi kitabin: except that it is in a book. At-Tabari says the Mother of the Book, umm al-kitab; al-Qurtubi, al-Baghawi, as-Sa'di, the Muyassar and Ma'arif al-Qur'an all name it the Preserved Tablet, al-lawh al-mahfuz. Ibn Kathir opens his comment by saying that Allah is telling of His prior decree, His qadar, in His creation before He brought creation into being. Ma'arif al-Qur'an says Allah had measured and decided the destiny of all things before He created them.",
            "bn": "ইল্লা ফী কিতাবিন: তা অবশ্যই এক কিতাবে লেখা আছে। তাবারী বলেন, এ হলো উম্মুল কিতাব, মূল কিতাব। কুরতুবী, বাগাভী, সা'দী, মুয়াসসার আর মাআরিফুল কুরআন সবাই একে বলেন লাওহে মাহফূজ, সংরক্ষিত ফলক। ইবন কাসীর তাঁর আলোচনা শুরু করেন এই কথা দিয়ে যে, আল্লাহ এখানে জানাচ্ছেন সৃষ্টির ব্যাপারে তাঁর আগের তাকদীরের কথা, সৃষ্টিকে অস্তিত্বে আনার আগেই যা স্থির ছিল। মাআরিফুল কুরআন বলে, সবকিছু সৃষ্টির আগেই আল্লাহ তার পরিমাণ মেপে রেখেছেন, তার তাকদীর ঠিক করে রেখেছেন।"
          },
          {
            "en": "The early reports speak of a finished matter. At-Tabari carries from Ibn 'Abbas (RA), and in nearly the same words from ad-Dahhak, that it is something already settled before We create the soul. Ibn Zayd spells out the range: calamities, provision and all things, what you love and what you dislike, Allah had finished with all of it before He brought souls into being. Al-Qurtubi reports from Ibn 'Abbas (RA) that when Allah created the Pen He told it to write, and it wrote all that will be until the Day of Resurrection.",
            "bn": "প্রথম যুগের বর্ণনাগুলো কথা বলে এক চুকে যাওয়া বিষয়ের মতো করে। তাবারী ইবন আব্বাস (রাঃ) থেকে, আর প্রায় একই ভাষায় যাহহাক থেকে আনেন: এ এমন জিনিস, যা প্রাণ সৃষ্টির আগেই চূড়ান্ত হয়ে গেছে। ইবন যায়দ এর পরিধি খুলে বলেন: মুসীবত, রিযিক আর সবকিছু, যা তোমার ভালো লাগে আর যা খারাপ লাগে, প্রাণগুলো সৃষ্টির আগেই আল্লাহ সব চূড়ান্ত করে রেখেছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন: আল্লাহ কলম সৃষ্টি করে তাকে বললেন, লেখো। তখন কিয়ামত পর্যন্ত যা হবে সব সে লিখে ফেলল।"
          },
          {
            "en": "At-Tabari and Ibn Kathir carry a short scene from Mansur ibn 'Abd ar-Rahman. He was sitting with al-Hasan when a man asked him to put this verse to al-Hasan. The reply came at once: Glory be to Allah, and who doubts this? Every calamity between the heaven and the earth is in the Book of Allah before the soul is brought into being. The man had asked for an explanation, and al-Hasan answered as though the meaning were already plain to anyone who reads the verse.",
            "bn": "তাবারী ও ইবন কাসীর মানসূর ইবন আবদুর রহমান থেকে ছোট্ট একটি ঘটনা আনেন। তিনি হাসানের কাছে বসা ছিলেন। এক লোক তাঁকে বলল, এই আয়াত সম্পর্কে তাঁকে জিজ্ঞেস করুন। তিনি জিজ্ঞেস করলেন, আর জবাব এল সঙ্গে সঙ্গে: সুবহানাল্লাহ! এতে কে সন্দেহ করে? আসমান আর যমীনের মাঝে যত মুসীবত, সবই প্রাণ সৃষ্টির আগে আল্লাহর কিতাবে লেখা। লোকটি ব্যাখ্যা চেয়েছিল। হাসান এমনভাবে জবাব দিলেন, যেন আয়াত যে পড়ে তার কাছে অর্থটা আগেই পরিষ্কার।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Creating What, Exactly",
          "bn": "কীসের সৃষ্টির আগে"
        },
        "p": [
          {
            "en": "Min qabli an nabra'aha: before We bring it into being. At-Tabari glosses the verb, from bara'a, as create, noting that Allah is for this reason called al-Bari', He who brings into being. But the pronoun it has no single obvious antecedent, and the commentators divide. At-Tabari takes it as the souls. Al-Qurtubi lists the souls, the earth, the calamities, or all of them together. Ibn Kathir reports that some return it to the souls and others to the calamity, and he himself prefers creation as a whole, because the context points to it.",
            "bn": "মিন কাবলি আন নাবরাআহা: আমি তা অস্তিত্বে আনার আগে। তাবারী বলেন, বারাআ ক্রিয়ার অর্থ সৃষ্টি করা, আর এ কারণেই আল্লাহকে বলা হয় আল-বারি, যিনি অস্তিত্বে আনেন। কিন্তু 'তা' সর্বনামটি কার দিকে ফিরছে, আয়াতে তা একেবারে স্পষ্ট নয়। তাই তাফসীরকারেরা ভাগ হয়ে যান। তাবারীর মতে প্রাণগুলোর দিকে। কুরতুবী গুনে দেখান: প্রাণ, যমীন, মুসীবত, কিংবা সবগুলো একসঙ্গে। ইবন কাসীর জানান, কেউ একে প্রাণের দিকে ফেরান, কেউ মুসীবতের দিকে। তাঁর নিজের পছন্দ গোটা সৃষ্টি, কারণ বাক্যের ধারা সেদিকেই ইঙ্গিত করে।"
          },
          {
            "en": "The reports from the early generation divide the same way. Al-Qurtubi and al-Baghawi both give Ibn 'Abbas (RA) as saying before We create the calamity, while at-Tabari's chain from him has before We create the soul. Al-Qurtubi gives Sa'id ibn Jubayr as saying the earth and the soul, which is also al-Baghawi's own reading, and al-Baghawi gives Abu al-'Aliya as saying the soul. Whichever is meant, the word before stays where it is: on every reading, the writing comes ahead of the thing written.",
            "bn": "প্রথম যুগের বর্ণনাও একইভাবে ভিন্ন ভিন্ন। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর কথা আনেন: মুসীবত সৃষ্টির আগে। অথচ তাবারীর সনদে তাঁর কথা: প্রাণ সৃষ্টির আগে। কুরতুবী সাঈদ ইবন জুবাইরের মত আনেন, যমীন আর প্রাণ। বাগাভীর নিজের ব্যাখ্যাও এটাই। আর বাগাভী আবুল আলিয়ার মত আনেন, প্রাণ। যেটাই উদ্দেশ্য হোক, 'আগে' শব্দটা নিজের জায়গায় থেকে যায়। প্রতিটি ব্যাখ্যাতেই লেখা আগে, যা লেখা হলো তা পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fifty Thousand Years Before",
          "bn": "পঞ্চাশ হাজার বছর আগে"
        },
        "p": [
          {
            "en": "Inna dhalika 'ala-llahi yasir: that is easy for Allah. For at-Tabari, that is creating the souls and counting the calamities each will meet; for al-Qurtubi, creating all of it and keeping it preserved; for al-Baghawi, recording it despite how much there is. Ibn Kathir says it is His knowing things before they exist and writing them as they will be, for He knows what was, what will be, and what was not, and how it would be if it were. As-Sa'di calls it a matter too vast for minds, at which the hearts of the wise are stunned, yet easy for Allah.",
            "bn": "ইন্না যালিকা আলাল্লাহি ইয়াসীর: এ কাজ আল্লাহর জন্য সহজ। 'এ কাজ' বলতে কী, তাবারীর মতে প্রাণ সৃষ্টি করা আর প্রত্যেকে যত মুসীবতের মুখোমুখি হবে তা গুনে রাখা। কুরতুবীর মতে সবকিছু সৃষ্টি করা আর সব সংরক্ষণ করা। বাগাভীর মতে এত বিপুল পরিমাণ হওয়া সত্ত্বেও তা লিখে রাখা। ইবন কাসীর বলেন, ঘটার আগেই সবকিছু জানা আর যেভাবে ঘটবে ঠিক সেভাবে লিখে রাখা। কারণ যা হয়েছে, যা হবে, আর যা হয়নি তা হলে কেমন হতো, সবই তিনি জানেন। সা'দীর ভাষায়, এ এমন বিশাল ব্যাপার যা বুদ্ধি ধরতে পারে না, জ্ঞানীদের অন্তর এর সামনে হতবাক হয়ে যায়। তবু আল্লাহর জন্য তা সহজ।"
          },
          {
            "en": "Here Ibn Kathir attaches a hadith from Imam Ahmad and says that Muslim and at-Tirmidhi also record it. In Sahih Muslim (2653) it comes from 'Abdullah ibn 'Amr (RA). Its gist is that Allah wrote down the measures of all creation fifty thousand years before He made the heavens and the earth, and the reflection on 85:19 gives its wording. At-Tirmidhi's narration (2156) is on the same subject; he grades it hasan sahih gharib, so it is only mentioned here. The verse's word before is given a measure here, and the verse has already said that none of it was hard.",
            "bn": "এখানে ইবন কাসীর ইমাম আহমাদ থেকে একটি হাদীস আনেন এবং বলেন, মুসলিম ও তিরমিযীও তা বর্ণনা করেছেন। সহীহ মুসলিমে (২৬৫৩) হাদীসটি আবদুল্লাহ ইবন আমর (রাঃ) থেকে এসেছে। তার সারকথা, আসমান ও যমীন সৃষ্টির পঞ্চাশ হাজার বছর আগে আল্লাহ সব সৃষ্টির পরিমাণ লিখে রেখেছেন। এর পুরো ভাষ্য আছে ৮৫:১৯ আয়াতের আলোচনায়। তিরমিযীর বর্ণনাটির (২১৫৬) বিষয়ও একই। তিনি একে হাসান সহীহ গরীব বলেছেন, তাই এখানে শুধু উল্লেখ করা হলো। আয়াতের 'আগে' শব্দটা এখানে একটা মাপ পেল। আর আয়াত তো আগেই বলে দিয়েছে, এর কিছুই কঠিন ছিল না।"
          },
          {
            "en": "Al-Qurtubi carries a scene that shows the verse being leaned on. Ar-Rabi' ibn Salih said that he wept when Sa'id ibn Jubayr was seized. Sa'id asked what made him weep, and he answered that it was what he saw befalling Sa'id and where he was being taken. Sa'id told him not to weep, for it had been in Allah's knowledge that it would happen, and asked whether he had not heard the words of Allah in 57:22: no calamity strikes in the earth or in yourselves.",
            "bn": "কুরতুবী একটি ঘটনা আনেন, যেখানে দেখা যায় এই আয়াতকে আশ্রয় হিসেবে ধরা হচ্ছে। রাবী ইবন সালিহ বলেন, সাঈদ ইবন জুবাইরকে যখন ধরে নেওয়া হলো, আমি কেঁদে ফেললাম। সাঈদ জিজ্ঞেস করলেন, কাঁদছ কেন? আমি বললাম, আপনার উপর যা আসছে আর আপনাকে যেখানে নিয়ে যাওয়া হচ্ছে, তা দেখে কাঁদছি। সাঈদ বললেন, কেঁদো না। এমনটা যে হবে, তা আল্লাহর জ্ঞানে আগেই ছিল। তুমি কি আল্লাহর এই কথা শোনোনি? তারপর তিনি ৫৭:২২ আয়াতের কথা মনে করিয়ে দিলেন: যমীনে বা তোমাদের নিজেদের উপর কোনো মুসীবত আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Told So You Would Not Grieve",
          "bn": "দুঃখে ভেঙে না পড়ার জন্য"
        },
        "p": [
          {
            "en": "Li-kayla ta'saw 'ala ma fatakum: so that you do not grieve over what has escaped you. Ibn Kathir explains the link: We told you of Our prior knowledge and writing so that you know that what struck you was never going to miss you, and what missed you was never going to strike you; had a thing been decreed, it would have come. Ma'arif al-Qur'an follows him closely. As-Sa'di adds that they do not grieve over what their souls reached for, because they know it is written in the Preserved Tablet and must come to pass.",
            "bn": "লিকাইলা তা'সাও আলা মা ফাতাকুম: যাতে যা হাতছাড়া হয়েছে তার জন্য তোমরা দুঃখ না করো। ইবন কাসীর যোগসূত্রটা বুঝিয়ে দেন: আমি তোমাদের জানিয়েছি আমার আগের জ্ঞান আর লেখার কথা, যাতে তোমরা বোঝো, যা তোমাদের উপর এসেছে তা ফসকে যাওয়ার ছিল না, আর যা ফসকে গেছে তা আসার ছিল না। কোনো কিছু তাকদীরে থাকলে তা আসতই। মাআরিফুল কুরআন তাঁকেই কাছ থেকে অনুসরণ করে। সা'দী যোগ করেন, মন যা চেয়েছিল তা না পেলেও তারা দুঃখে ডোবে না। কারণ তারা জানে, তা লাওহে মাহফূজে লেখা, আর তা ঘটবেই।"
          },
          {
            "en": "At-Tabari glosses ta'saw simply as grieve, over what of this world you missed. Then comes bima atakum, over what He has given you, read two ways. Most readers of the Hijaz and Kufa lengthen it, aatakum, what your Lord gave you; some readers of Basra shorten it, atakum, what came to you, to pair it with fatakum. At-Tabari judges both sound and prefers the long form for its many readers, adding that either way what is missed and what is gained come from Allah's prior decree. Al-Qurtubi and al-Baghawi name Abu 'Amr among those who read it short.",
            "bn": "তাবারী তা'সাও-এর অর্থ করেন সোজা দুঃখ করা, দুনিয়ার যা পাওনি তার জন্য। তারপর বিমা আতাকুম, তিনি তোমাদের যা দিয়েছেন তাতে। শব্দটি দুইভাবে পড়া হয়। হিজায ও কূফার অধিকাংশ কারী টেনে পড়েন, আ-তাকুম, তোমাদের রব যা দিয়েছেন। বসরার কিছু কারী ছোট করে পড়েন, আতাকুম, যা তোমাদের কাছে এসেছে, যাতে তা ফাতাকুম-এর জোড়া হয়। তাবারী দুটোকেই সঠিক বলেন, তবে বেশি কারী পড়েন বলে টেনে পড়াটাই তাঁর পছন্দ। তিনি যোগ করেন, যেভাবেই পড়ুন, যা হাতছাড়া হলো আর যা হাতে এল, দুটোই আল্লাহর আগের ফয়সালা থেকে। কুরতুবী ও বাগাভী ছোট করে পড়া কারীদের মধ্যে আবু আমরের নাম বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience for Loss, Thanks for Gain",
          "bn": "হারালে সবর, পেলে শোকর"
        },
        "p": [
          {
            "en": "The verse does not ask a believer to feel nothing, and the commentators say so. 'Ikrimah, as Ibn Kathir and al-Baghawi carry it, said: there is nobody who does not rejoice and grieve, but make your joy thanks and your grief patience. At-Tabari carries the saying through 'Ikrimah from Ibn 'Abbas (RA): everybody grieves and rejoices, but whoever is struck by a calamity makes it patience, and whoever receives good makes it thanks. Al-Qurtubi's form, also from Ibn 'Abbas (RA), says the believer makes his calamity patience and his gain thanks.",
            "bn": "আয়াতটি মুমিনকে অনুভূতিহীন হতে বলে না, তাফসীরকারেরা তা স্পষ্ট বলেছেন। ইবন কাসীর ও বাগাভী ইকরিমার কথা হিসেবে আনেন: এমন কেউ নেই যে আনন্দ পায় না, দুঃখ পায় না। তবে আনন্দকে বানাও শোকর, আর দুঃখকে বানাও সবর। তাবারী কথাটি আনেন ইকরিমার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে: সবাই দুঃখ পায়, আনন্দও পায়। তবে যার উপর মুসীবত আসে সে তাকে সবরে পরিণত করে, আর যে কল্যাণ পায় সে তাকে শোকরে পরিণত করে। কুরতুবীর বর্ণনাও ইবন আব্বাস (রাঃ) থেকে: মুমিন তার মুসীবতকে বানায় সবর, আর তার প্রাপ্তিকে বানায় শোকর।"
          },
          {
            "en": "What, then, is forbidden? The Muyassar and as-Sa'di name the joy of insolence and exultation, farah batar wa ashar. As-Sa'di gives the reason: the believer knows he did not reach the gift by his own strength, but by Allah's grace, so he busies himself with thanking the Giver. Ibn Kathir puts it as boasting: do not boast over people about what Allah blessed you with, for it did not come by your effort or toil. Al-Qurtubi states the rule: the grief and joy that are forbidden are those that overstep into what is not permitted.",
            "bn": "তাহলে নিষেধটা কীসের? মুয়াসসার ও সা'দী বলেন, দম্ভ আর উল্লাসের আনন্দ, ফারাহ বাতার ওয়া আশার। সা'দী কারণটাও বলেন: মুমিন জানে, নিয়ামতটা সে নিজের শক্তিতে পায়নি, পেয়েছে আল্লাহর অনুগ্রহে। তাই সে দাতার শোকর আদায়ে মন দেয়। ইবন কাসীর একে দেখেন গর্ব হিসেবে: আল্লাহ তোমাকে যে নিয়ামত দিয়েছেন তা নিয়ে মানুষের উপর বড়াই কোরো না। তা তোমার চেষ্টা বা খাটুনিতে আসেনি। কুরতুবী নিয়মটা বলে দেন: যে দুঃখ আর আনন্দ নিষেধ, তা হলো সেই দুঃখ-আনন্দ, যা সীমা ছাড়িয়ে নাজায়েযের দিকে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Strutter and the Boaster",
          "bn": "আত্মম্ভরী আর বড়াইকারী"
        },
        "p": [
          {
            "en": "Wallahu la yuhibbu kulla mukhtalin fakhur: and Allah does not love anyone mukhtal and fakhur. At-Tabari explains it as everybody proud of what he has been given of this world and boastful of it over people, and the Muyassar uses nearly the same words. Ibn Kathir splits the pair: mukhtal is vain within himself and arrogant, fakhur is boastful over others. Al-Qurtubi records, as a view, that the mukhtal looks at himself with the eye of pride and the fakhur looks at people with the eye of contempt.",
            "bn": "ওয়াল্লাহু লা ইউহিব্বু কুল্লা মুখতালিন ফাখূর: আর আল্লাহ কোনো মুখতাল, ফাখূরকে ভালোবাসেন না। তাবারীর ব্যাখ্যায় এরা হলো দুনিয়ার যা কিছু পেয়েছে তা নিয়ে অহংকারী, আর তা নিয়ে মানুষের উপর বড়াইকারী। মুয়াসসারের ভাষাও প্রায় এক। ইবন কাসীর জোড়াটিকে আলাদা করেন: মুখতাল নিজের মধ্যে আত্মমুগ্ধ ও অহংকারী, আর ফাখূর অন্যদের উপর বড়াই করে। কুরতুবী একটি মত আনেন: মুখতাল নিজের দিকে তাকায় গর্বের চোখে, আর ফাখূর মানুষের দিকে তাকায় তাচ্ছিল্যের চোখে।"
          },
          {
            "en": "As-Sa'di describes such a person as self-admiring, boasting of Allah's blessings and claiming them as his own, so that they make him overstep and distract him. He cites 39:49, where a man granted a favour says: I was only given it because of knowledge; rather, it is a trial. The Muyassar, reading straight on into 57:24, identifies these proud people as the ones who are stingy with their wealth, do not spend it in the way of Allah, and urge stinginess on others, so the swagger over a gift and the closed hand belong to the same person.",
            "bn": "সা'দী এমন মানুষের বর্ণনা দেন এভাবে: সে আত্মমুগ্ধ, আল্লাহর নিয়ামত নিয়ে বড়াই করে আর তা নিজের কৃতিত্ব বলে দাবি করে। ফলে নিয়ামতই তাকে সীমালঙ্ঘনে ঠেলে দেয়, আল্লাহ থেকে ভুলিয়ে রাখে। তিনি ৩৯:৪৯ আয়াত উদ্ধৃত করেন, যেখানে নিয়ামত পেয়ে মানুষ বলে: এ তো আমি পেয়েছি আমার জ্ঞানের জোরে। বরং তা এক পরীক্ষা। মুয়াসসার পড়তে পড়তে ৫৭:২৪-এ গিয়ে বলে, এই অহংকারীরাই নিজেদের সম্পদ নিয়ে কৃপণতা করে, আল্লাহর পথে খরচ করে না, আর মানুষকেও কৃপণতার দিকে ডাকে। দানের উপর দম্ভ আর বন্ধ মুঠো তাই একই মানুষের দুই চেহারা।"
          }
        ]
      }
    ]
  },
  "57:24": {
    "sections": [
      {
        "h": {
          "en": "Carried Over, or Begun Afresh",
          "bn": "আগের কথার জের, নাকি নতুন শুরু"
        },
        "p": [
          {
            "en": "Alladhina yabkhaluna wa-ya'muruna n-nasa bil-bukhl: those who are stingy and tell people to be stingy. Grammar gives the opening word, alladhina, more than one place to stand. Al-Qurtubi first takes it as a description of the vain person in 57:23, so that the sense is: He does not love the vain who are stingy. Az-Zamakhshari, in al-Kashshaf, makes it a substitute for the whole phrase \"every vain boaster\", as if the verse said that Allah does not love those who are stingy. On this view one sentence runs across two verses.",
            "bn": "আল্লাযীনা ইয়াবখালূনা ওয়া ইয়ামুরূনান নাসা বিল-বুখল: যারা কৃপণতা করে আর মানুষকেও কৃপণ হতে বলে। শুরুর আল্লাযীনা, মানে যারা, শব্দটি বাক্যে কোথায় বসবে, তার একাধিক উত্তর আছে। কুরতুবী প্রথমে একে ৫৭:২৩ আয়াতের দাম্ভিক মানুষটির বর্ণনা ধরেন। তখন অর্থ হয়, যে দাম্ভিকেরা কৃপণতা করে আল্লাহ তাদের ভালোবাসেন না। যামাখশারী আল-কাশশাফে একে 'প্রত্যেক দাম্ভিক বড়াইকারী' কথাটির বদলে বসান, যেন বলা হলো: যারা কৃপণতা করে আল্লাহ তাদের ভালোবাসেন না। এভাবে পড়লে একটি বাক্যই দুই আয়াত জুড়ে চলে।"
          },
          {
            "en": "Others let a new sentence begin. Al-Qurtubi records this with the words \"it is said\" and supplies the sense: those who are stingy, Allah has no need of them. Ibn 'Ashur allows both, noting that 57:23 had already closed with a summing-up. At-Tabari reports a dispute among scholars of Arabic over where the rest of the sentence is. Some said it was left out, since the Qur'an tells elsewhere of such people and their like, just as 13:31 leaves its own \"if\" unanswered. Others said nothing was left out: two conditions share one answer, as in \"if you stand, and if you do well, I will come to you\".",
            "bn": "অন্যরা এখান থেকে নতুন বাক্য শুরু করেন। কুরতুবী 'বলা হয়' কথাটি দিয়ে এ মত আনেন, অর্থটাও বলে দেন: যারা কৃপণতা করে, তাদের আল্লাহর কোনো দরকার নেই। ইবন আশূর দুটো পথই খোলা রাখেন। তিনি খেয়াল করান, ৫৭:২৩ তো নিজেই একটা সমাপ্তি টেনে দিয়েছিল। বাক্যের বাকি অংশ কোথায়, তা নিয়ে আরবি ভাষাবিদদের মতভেদ তুলে ধরেন তাবারী। একদল বলেন, তা উহ্য। এদের আর এদের মতো লোকদের কথা কুরআনে অন্যখানে আছে, তাই আর বলা হয়নি, যেমন ১৩:৩১ আয়াতের 'যদি'-র জবাবও বলা নেই। আরেক দল বলেন, কিছুই বাদ পড়েনি। দুটি শর্তের জবাব একটাই, যেমন কেউ বলে: তুমি যদি দাঁড়াও আর যদি ভালো করো, আমি তোমার কাছে আসব।"
          }
        ]
      },
      {
        "h": {
          "en": "From Swagger to a Closed Hand",
          "bn": "বড়াই থেকে বন্ধ মুঠো"
        },
        "p": [
          {
            "en": "Read as one sentence, the two verses describe one person. At-Tabari explains it that way: Allah does not love the vain boasters who, on top of their vanity and their boasting over people, are stingy with what they were given in this world. What they hold back, he says, is the right that Allah made binding on them in that wealth. The two words for vanity and boasting are explained in the reflection on 57:22 and 57:23. On this reading, as this page sees it, 57:24 shows where the vanity goes next: to the hand, and then to the tongue.",
            "bn": "এক বাক্য ধরে পড়লে দুই আয়াতে একজন মানুষেরই ছবি। তাবারীর ব্যাখ্যা এমনই। মানুষের উপর দম্ভ আর বড়াই তো আছেই, তার উপর দুনিয়ায় পাওয়া জিনিস নিয়ে যারা কৃপণতাও করে, সেই দাম্ভিক বড়াইকারীদের আল্লাহ ভালোবাসেন না। তারা আটকে রাখে কী? তাবারী বলেন, ওই সম্পদে আল্লাহ তাদের উপর যে হক ওয়াজিব করেছেন, সেটাই। দম্ভ আর বড়াই বোঝানো শব্দ দুটির ব্যাখ্যা আছে ৫৭:২২ ও ৫৭:২৩ আয়াতের লেখায়। এ পাতার চোখে, এই পাঠে ৫৭:২৪ দেখায় দম্ভ এরপর কোথায় গিয়ে পৌঁছায়: আগে হাতে, তারপর জিভে।"
          },
          {
            "en": "Why should the one lead to the other? Az-Zamakhshari traces a chain. These are people whose joy over a gift has overrun its bounds. They love the wealth, it is precious to them and looms large in their eyes, so they keep it back from what is due to Allah. Even that is not enough for them until they have pushed others to do the same. All of it, he says, comes from their exulting when the gift arrived. Abu as-Su'ud puts it briefly: someone vain about money usually clings to it.",
            "bn": "একটা থেকে আরেকটা আসে কী করে? যামাখশারী ধাপগুলো দেখিয়ে দেন। পাওয়ার আনন্দ এদের বেলায় সীমা ছাড়িয়ে গেছে। সম্পদকে তারা ভালোবাসে, তাদের কাছে তা বড় দামি, চোখে বিরাট কিছু। তাই আল্লাহর হক থেকে তা সরিয়ে রাখে। নিজেরা আটকে রেখেও তাদের মন ভরে না, অন্যদেরও সে পথে ঠেলে দেয়। তাঁর কথায়, এ সবকিছুর গোড়ায় আছে পাওয়ার সময়কার সেই উল্লাস। আবুস সুঊদ কথাটা ছোট করে বলেন: সম্পদ নিয়ে যে দম্ভ করে, সে সাধারণত তা আঁকড়ে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Back, but What?",
          "bn": "আটকে রাখে, কিন্তু কী?"
        },
        "p": [
          {
            "en": "The verse does not name what is held back. Al-Qurtubi and al-Mawardi list the early answers. Zayd ibn Aslam said: paying what is due to Allah. 'Amir ibn 'Abdullah al-Ash'ari said: charity and dues. Tawus said: whatever is in a person's hands. Al-Qurtubi remarks that these three are close in meaning. As-Sa'di defines this stinginess as withholding dues that are binding, and al-Jalalayn likewise speaks of what is obligatory on them. On that reading the verse is about something owed and left unpaid, not about every gift a person did not make.",
            "bn": "কী আটকে রাখা হলো, আয়াত তা বলেনি। প্রথম যুগের উত্তরগুলো কুরতুবী ও মাওয়ার্দী সাজিয়ে দেন। যায়দ ইবন আসলাম বলেন, আল্লাহর হক আদায় না করা। আমির ইবন আবদুল্লাহ আশআরী বলেন, সদকা আর পাওনা হক। তাউস বলেন, হাতে যা আছে তা-ই। কুরতুবীর মন্তব্য, এই তিনটি কথার অর্থ কাছাকাছি। সা'দী এখানকার কৃপণতার সংজ্ঞা দেন এভাবে: যেসব হক আদায় করা ওয়াজিব, তা আটকে রাখা। জালালাইনও বলে, তাদের উপর যা ওয়াজিব তার কথা। এ পাঠে আয়াতের বিষয় হলো পাওনা থেকেও শোধ না করা। কে কোন দানটা করেনি, তার সব হিসাব এখানে নেওয়া হচ্ছে না।"
          },
          {
            "en": "Sa'id ibn Jubayr answered differently: they are stingy with knowledge, and telling people to be stingy means telling them not to teach others anything. The same opening clause stands, word for word, in 4:37, and the reflection there shows how the commentators weigh wealth against knowledge and how they define stinginess. The views stay side by side here as well, and this page does not choose between them. A reader can put both questions to himself: what have I not paid, and what do I know that I have not passed on?",
            "bn": "সাঈদ ইবন জুবাইরের উত্তর আলাদা: তারা কৃপণতা করে জ্ঞান নিয়ে। আর মানুষকে কৃপণ হতে বলা মানে, কাউকে কিছু শেখাতে মানা করা। আয়াতের শুরুর এই কথাটুকু হুবহু আছে ৪:৩৭ আয়াতেও। সম্পদ আর জ্ঞান, এ দুই মতকে মুফাসসিররা কীভাবে ওজন করেন আর কৃপণতা বলতে কী বোঝেন, তা ওই আয়াতের লেখায় আছে। এখানেও মতগুলো পাশাপাশি রইল, এ পাতা কোনোটা বেছে নেয় না। পাঠক নিজেকে দুটো প্রশ্নই করতে পারেন। কোন পাওনা আমি শোধ করিনি? আর কোন জানা কথা কাউকে জানাইনি?"
          }
        ]
      },
      {
        "h": {
          "en": "Two Groups Named, None Today",
          "bn": "সেকালের দুই দল, আজকের কেউ নয়"
        },
        "p": [
          {
            "en": "Some commentators attach the verse to people of the Prophet's ﷺ own time. Al-Qurtubi relays, with the words \"it is said\", the view of as-Suddi and al-Kalbi that certain Jewish leaders of that day are meant, who kept back what their books said of Muhammad ﷺ. Ibn 'Ashur says the hypocrites are meant, and hears their telling others to be stingy in 63:7, where they say not to spend on those who are with Allah's Messenger. Tantawi takes the words of everyone who withholds, and puts the hypocrites at the head of them.",
            "bn": "কয়েকজন মুফাসসির আয়াতটিকে নবী ﷺ-এর সময়কার কিছু মানুষের সঙ্গে জোড়েন। কুরতুবী 'বলা হয়' কথাটি দিয়ে সুদ্দী ও কালবীর মত আনেন: উদ্দেশ্য সে সময়ের কয়েকজন ইহুদি নেতা, নিজেদের কিতাবে মুহাম্মাদ ﷺ সম্পর্কে যা ছিল তা যারা জানায়নি। ইবন আশূর বলেন, উদ্দেশ্য মুনাফিকরা। মানুষকে কৃপণ হতে বলার কথাটা তিনি পান ৬৩:৭ আয়াতে, যেখানে তারা বলে, আল্লাহর রাসূলের সঙ্গে যারা আছে তাদের জন্য খরচ কোরো না। তানতাবীর পাঠে কথাটি এমন প্রত্যেকের, যে আটকে রাখে। মুনাফিকদের তিনি রাখেন তাদের সবার আগে।"
          },
          {
            "en": "These are their views. The verse itself names no one, and at-Tabari, Ibn Kathir, as-Sa'di and the Muyassar explain it without naming any group. It blames an act. It licenses nothing against any living person or community: no insult, no suspicion, and no claim that a people or the followers of a faith are stingy or hide the truth. Nor does it hand anyone the right to call a tight-fisted relative a hypocrite. What a reader is given to examine is his own hand, and the advice he gives.",
            "bn": "এগুলো ওই মুফাসসিরদের মত। আয়াত নিজে কারও নাম নেয়নি। তাবারী, ইবন কাসীর, সা'দী আর মুয়াসসারও কোনো দলের নাম ছাড়াই এর ব্যাখ্যা করেন। আয়াত দোষ ধরে একটা কাজের। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অপমানের নয়, সন্দেহেরও নয়। কোনো জাতি বা কোনো ধর্মের মানুষ কৃপণ বা সত্য গোপনকারী, এমন দাবিরও নয়। কৃপণ স্বভাবের কোনো আত্মীয়কে মুনাফিক বলার অধিকারও এটি কাউকে দেয় না। পাঠকের সামনে পরখ করার জন্য আছে তার নিজের হাত, আর অন্যকে দেওয়া তার পরামর্শ।"
          }
        ]
      },
      {
        "h": {
          "en": "How Stinginess Is Passed On",
          "bn": "কৃপণতা যেভাবে ছড়ায়"
        },
        "p": [
          {
            "en": "Wa-ya'muruna n-nas: and they tell people. As-Sa'di counts two blameworthy things here, each of them evil enough by itself. They withhold, and, as though that were not enough, they urge it on others. How is it urged? Az-Zamakhshari says they make people want to hold on and dress it up for them, and the Muyassar too speaks of making it look good. Al-Alusi takes the telling as real telling, then records another view: they were people whom others followed, so it was as if they gave the order.",
            "bn": "ওয়া ইয়ামুরূনান নাস: আর তারা মানুষকে বলে। সা'দী এখানে দুটি নিন্দনীয় কাজ গোনেন, মন্দ হিসেবে যার একটিই যথেষ্ট। তারা নিজেরা আটকে রাখে। তাতেও যেন হলো না, অন্যকেও সে পথে ডাকে। ডাকে কীভাবে? যামাখশারী বলেন, তারা মানুষের মনে আটকে রাখার ইচ্ছা জাগায় আর জিনিসটাকে সাজিয়ে দেখায়। মুয়াসসারও বলে, তারা একে মানুষের চোখে সুন্দর করে তোলে। আলূসীর মতে, তারা সত্যি সত্যিই মানুষকে এ কথা বলত। এরপর তিনি আরেকটি মত জানান: লোকে তাদের দেখে চলত, তাই ব্যাপারটা দাঁড়াত আদেশ দেওয়ার মতোই।"
          },
          {
            "en": "Ibn Kathir hears something wider: they do what is wrong and urge people to it. The opposite also exists, a voice that opens hands. When someone came with a need, the Prophet ﷺ would tell those around him to speak up for that person and be rewarded for it. The wording, from Sahih al-Bukhari (1432), is in the reflection on 4:85; it is a general narration, which no commentary read here ties to this verse. Nor is all careful advice blamed: the reflection on 4:37 explains this with 17:29.",
            "bn": "ইবন কাসীর আরও ব্যাপক অর্থ শোনেন: তারা মন্দ কাজ করে, মানুষকেও তাতে উসকে দেয়। এর উল্টোটাও আছে, এমন কণ্ঠ যা মানুষের হাত খুলে দেয়। কেউ প্রয়োজন নিয়ে এলে নবী ﷺ পাশের লোকদের বলতেন তার হয়ে সুপারিশ করতে, তাতে তারা সওয়াব পাবে। সহীহ বুখারীর (১৪৩২) সেই ভাষ্য আছে ৪:৮৫ আয়াতের লেখায়। এটি সাধারণ হাদীস, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। সাবধানী পরামর্শ মাত্রই দোষের, তা-ও নয়। ১৭:২৯ আয়াত ধরে সে কথা বুঝিয়ে বলা আছে ৪:৩৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Away From What?",
          "bn": "মুখ ফেরানো, কিন্তু কী থেকে?"
        },
        "p": [
          {
            "en": "Wa-man yatawalla: and whoever turns away. From what is left unsaid, and the commentators fill it in differently. Al-Baghawi and al-Qurtubi say: from faith. Ibn Kathir says: from Allah's command and from obeying Him. At-Tabari says: from Allah's admonition, leaving undone the spending he was called to. Abu as-Su'ud says simply: from spending, and al-Qurtubi allows a sense close to this. Az-Zamakhshari says: from Allah's commands and prohibitions, and he looks back to 57:23 to include the person who will not give up the forbidden grief over what was lost and the forbidden joy over what came.",
            "bn": "ওয়া মাইঁ ইয়াতাওয়াল্লা: আর যে মুখ ফিরিয়ে নেয়। কী থেকে, তা বলা হয়নি, তাই মুফাসসিরদের উত্তর নানা রকম। বাগাভী ও কুরতুবী বলেন, ঈমান থেকে। ইবন কাসীর বলেন, আল্লাহর হুকুম আর তাঁর আনুগত্য থেকে। তাবারী বলেন, আল্লাহর নসিহত থেকে, যে খরচের ডাক তাকে দেওয়া হয়েছিল তা না করে। আবুস সুঊদ সোজা বলেন, খরচ করা থেকে। কুরতুবীও এর কাছাকাছি একটা অর্থের সুযোগ রাখেন। যামাখশারীর উত্তর, আল্লাহর আদেশ আর নিষেধ থেকে। তিনি ৫৭:২৩ আয়াতের দিকেও তাকান। হারানো জিনিসের জন্য যে দুঃখ আর পাওয়া জিনিস নিয়ে যে উল্লাস নিষেধ করা হয়েছে, তা যে ছাড়ে না, সে-ও তাঁর মতে এর ভেতরে।"
          },
          {
            "en": "Ibn 'Ashur notices how wide the sentence is: \"whoever\" takes in the stingy and everyone else who turns away, so the verse ends on a general rule and not on one group's fault. As-Sa'di adds that such a person harms only himself and does Allah no harm at all. Abu as-Su'ud hears a threat in the words, and together with it a hint that the command to spend is there for the benefit of the one who spends. This page would put it in the first person: if the One who asks needs nothing, then the asking is for my sake.",
            "bn": "বাক্যটি কত ব্যাপক, ইবন আশূর তা ধরিয়ে দেন। 'যে' শব্দের ভেতরে কৃপণেরা আছে, আবার মুখ ফেরানো আর সবাইও আছে। আয়াত তাই শেষ হয় সবার জন্য এক সাধারণ নিয়ম দিয়ে, কোনো একটা দলের দোষ দিয়ে নয়। সা'দী যোগ করেন, এমন মানুষ ক্ষতি করে শুধু নিজের, আল্লাহর সে কোনো ক্ষতিই করতে পারে না। আবুস সুঊদ কথাটিতে হুমকি শোনেন। সেই সঙ্গে পান একটা ইশারাও: খরচ করার হুকুম এসেছে যে খরচ করে তারই উপকারের জন্য। এ পাতা কথাটা নিজের দিকে ঘুরিয়ে বলতে চায়। যিনি চাইছেন তাঁর যদি কিছুরই দরকার না থাকে, তবে চাওয়াটা আমারই জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun Some Do Not Recite",
          "bn": "একটি সর্বনাম, দুই পাঠ"
        },
        "p": [
          {
            "en": "The ending is recited in two ways. Nafi' and Ibn 'Amir, al-Qurtubi reports, read fa-inna Allaha l-Ghaniyyu l-Hamid, without huwa, and the others read it with huwa. Ibn 'Ashur adds Abu Ja'far to the first group. The early written copies differ in the same way. Al-Baghawi notes that huwa is absent from the copies of Madinah and Syria, and Ibn 'Ashur says it is present in those of Makkah, Basra and Kufa. At-Tabari calls both readings well known, and whichever of them a reciter uses, he is right.",
            "bn": "আয়াতের শেষটুকু পড়া হয় দুইভাবে। কুরতুবী জানান, নাফি ও ইবন আমির পড়েছেন ফাইন্নাল্লাহাল গানিয়্যুল হামীদ, হুওয়া ছাড়া। বাকিরা পড়েছেন হুওয়া সহ। ইবন আশূর প্রথম দলে আবু জাফরের নামও যোগ করেন। প্রথম যুগের লেখা মুসহাফগুলোতেও একই তফাত। বাগাভী জানান, মদীনা ও শামের মুসহাফে হুওয়া নেই। ইবন আশূর বলেন, মক্কা, বসরা ও কূফার মুসহাফে তা আছে। তাবারীর কথায় দুটোই সুপরিচিত কিরাআত, আর পাঠক যেটিই পড়ুন, ঠিক পড়েন।"
          },
          {
            "en": "Does the meaning shift? Ibn 'Ashur says both wordings already confine the description to Allah: He, and no one besides Him, is the One free of need. Huwa adds emphasis to that. Abu 'Ali al-Farisi, as ar-Razi quotes him, takes it as a separating pronoun, which may be dropped without harm to the sense. Al-Qurtubi allows that it may also be the subject of a small sentence of its own. The word for stinginess in this verse also has two well-known recited forms, and the reflection on 4:37 has them.",
            "bn": "এতে কি অর্থ বদলায়? ইবন আশূর বলেন, দুই পাঠেই গুণটি কেবল আল্লাহর জন্য: কারও মুখাপেক্ষী নন শুধু তিনি, আর কেউ নয়। হুওয়া থাকলে কথাটায় জোর বাড়ে। রাযী আবু আলী আল-ফারিসীর কথা আনেন। তাঁর মতে হুওয়া এখানে দুই শব্দের মাঝের আলাদা করার সর্বনাম, বাদ দিলেও অর্থের ক্ষতি হয় না। কুরতুবী বলেন, হুওয়া দিয়ে ছোট আলাদা একটা বাক্যও শুরু হতে পারে। এ আয়াতে কৃপণতা বোঝানো শব্দটিরও দুটি পরিচিত পাঠ আছে, সে কথা ৪:৩৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Two Names Point",
          "bn": "শেষের দুই নাম যা বলে"
        },
        "p": [
          {
            "en": "Al-Ghani means free of need. At-Tabari says Allah has no need of that person's wealth and spending, nor of anyone else in His creation. As-Sa'di says His being free of need is inseparable from His essence, and it is He who made His servants rich. Ibn Kathir recalls the words of Musa (AS) in 14:8: if you and everyone on earth were to disbelieve, Allah is still Free of need, Praiseworthy. Ibn 'Ashur adds that whoever turns away does not harm the poor either, because Allah has other servants who obey His command.",
            "bn": "আল-গানী মানে যিনি কারও মুখাপেক্ষী নন। তাবারী বলেন, ওই লোকের সম্পদ আর খরচের কোনো দরকার আল্লাহর নেই, সৃষ্টির আর কাউকেও তাঁর দরকার নেই। সা'দী বলেন, অভাবহীনতা তাঁর সত্তার অবিচ্ছেদ্য গুণ, আর বান্দাদের সচ্ছল করেছেন তিনিই। ইবন কাসীর ১৪:৮ আয়াত থেকে মূসা (আঃ)-এর কথা মনে করান: তোমরা আর পৃথিবীর সবাই মিলে কুফরি করলেও আল্লাহ অমুখাপেক্ষী, প্রশংসিত। ইবন আশূর যোগ করেন, যে মুখ ফেরায় সে গরিবেরও ক্ষতি করতে পারে না। কারণ আল্লাহর এমন আরও বান্দা আছে, যারা তাঁর হুকুম মানে।"
          },
          {
            "en": "Al-Hamid, the Praiseworthy, is read in more than one direction. At-Tabari explains it by the blessings Allah has given His creation. Ar-Razi hears an answer to a question: if Allah knew this person would withhold the wealth, why give it to him? He deserves praise for that giving, since by it He opened to the person the doors of His mercy. Ibn 'Ashur says the name can also mean the One who praises much, here those who spend, just as 64:17 calls Him Shakur, Appreciative. He mentions that al-Ghazali kept to the sense \"praised\", and himself accepts both.",
            "bn": "আল-হামীদ নামটির ব্যাখ্যা গেছে একাধিক দিকে। তাবারী একে বোঝান সৃষ্টিকে দেওয়া আল্লাহর নিয়ামত দিয়ে। রাযী এতে একটা প্রশ্নের জবাব শোনেন। এ লোক সম্পদ আটকে রাখবে, আল্লাহ তো জানতেন, তবে দিলেন কেন? ওই দেওয়ার জন্যও তিনি প্রশংসার যোগ্য, কারণ তা দিয়ে তিনি লোকটির সামনে নিজের রহমতের দরজা খুলে দিয়েছিলেন। ইবন আশূর বলেন, নামটির আরেক অর্থ হতে পারে, যিনি অনেক প্রশংসা করেন। এখানে সেই প্রশংসা পায় যারা খরচ করে, যেমন ৬৪:১৭ আয়াতে তাঁর নাম শাকূর, গুণগ্রাহী। তিনি জানান, গাযালী শুধু 'প্রশংসিত' অর্থটিই রেখেছেন। নিজে তিনি দুটোই মানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When There Is Little to Give",
          "bn": "যার হাতে অল্পই আছে"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Mawardi pass on two distinctions from those who studied the stirrings of the heart. First: the stingy person enjoys holding on, and the generous person enjoys giving. Second: the stingy person gives when he is asked, and the generous person gives without being asked. Neither distinction, this page notices, mentions an amount. The first is about what goes on inside a person, and the second about who has to speak first. By that measure someone with very little can be generous. Both are questions to put to oneself, not labels for other people.",
            "bn": "মনের ভেতরের ওঠানামা নিয়ে যাঁরা ভাবতেন, কুরতুবী ও মাওয়ার্দী তাঁদের কাছ থেকে দুটি তফাত তুলে আনেন। এক, কৃপণের আনন্দ ধরে রাখায়, দানশীলের আনন্দ দেওয়ায়। দুই, কৃপণ দেয় চাইলে, দানশীল দেয় না চাইতেই। এ পাতা খেয়াল করে, কোনো তফাতেই পরিমাণের কথা নেই। প্রথমটি মনের ভেতরের ব্যাপার, দ্বিতীয়টি হলো আগে মুখ খুলতে হয় কাকে। এই মাপে খুব অল্প আছে এমন মানুষও দানশীল হতে পারেন। দুটোই নিজেকে করার প্রশ্ন, অন্যের গায়ে লাগানোর তকমা নয়।"
          },
          {
            "en": "So a person with nothing to spare should not read himself into this verse. As-Sa'di spoke of withholding what is binding, and at-Tabari, on 4:37, of refusing although one has something to spare. Someone keeping back what the family needs, or paying off a debt, is not being described. Nor, this page would add, does the verse let any person or body press people for money in the name of religion. No commentary read here brings a hadith on this verse. A general one, in Sahih al-Bukhari (1445), tells what a person who finds nothing to give can still do, and the reflection on 57:11 goes through its steps.",
            "bn": "তাই যাঁর দেওয়ার মতো বাড়তি কিছু নেই, তিনি যেন নিজেকে এ আয়াতের ভেতরে না দেখেন। সা'দী বলেছেন ওয়াজিব হক আটকে রাখার কথা। তাবারী ৪:৩৭ আয়াতে বলেছেন, বাড়তি থাকার পরও ফিরিয়ে দেওয়ার কথা। পরিবারের প্রয়োজনের টাকা যিনি হাতে রাখছেন বা ঋণ শোধ করছেন, এ বর্ণনা তাঁর নয়। এ পাতা আরও বলতে চায়, ধর্মের নামে মানুষের কাছে চাপ দিয়ে টাকা আদায়ের সুযোগও এ আয়াত কোনো ব্যক্তি বা সংগঠনকে দেয় না। এখানে পড়া কোনো তাফসীর এ আয়াতে কোনো হাদীস আনেনি। সহীহ বুখারীর (১৪৪৫) একটি সাধারণ হাদীস জানায়, দেওয়ার মতো কিছু না পেলেও মানুষ কী করতে পারে। ৫৭:১১ আয়াতের লেখায় তার ধাপগুলো আছে।"
          },
          {
            "en": "For the one who does have something, this page suggests a plan for one week. Give one thing before being asked for it. Share something useful you know. The reflection on 4:37 ends with a step about the word you say when someone near you is about to give; take that too. And when something good arrives, thank Allah for it before telling anyone about it, because that moment of exulting is where az-Zamakhshari saw the hand begin to close. Allah needs none of this. The gain is ours.",
            "bn": "যার কাছে কিছু আছে, তার জন্য এ পাতার প্রস্তাব এক সপ্তাহের ছোট একটা কাজ। কেউ চাওয়ার আগেই একটা জিনিস দিন। নিজের জানা একটা উপকারী কথা কাউকে জানান। কাছের কেউ কিছু দিতে গেলে নিজের মুখের কথা কেমন হবে, সে ধাপটি আছে ৪:৩৭ আয়াতের লেখার শেষে, সেটিও সঙ্গে নিন। আর ভালো কিছু হাতে এলে কাউকে বলার আগে আল্লাহর শোকর করুন। পাওয়ার ওই উল্লাসের মুহূর্তেই তো যামাখশারী হাত বন্ধ হওয়ার শুরু দেখেছিলেন। এর কোনো কিছুই আল্লাহর দরকার নেই। লাভটা আমাদের।"
          }
        ]
      }
    ]
  },
  "57:25": {
    "sections": [
      {
        "h": {
          "en": "Four Things Sent Down",
          "bn": "পাঠানো চারটি জিনিস"
        },
        "p": [
          {
            "en": "Laqad arsalna rusulana bi-l-bayyinat: We have sent Our messengers with clear proofs. The verse then lists what came with them. Wa anzalna ma'ahumu al-kitaba wa al-mizan: and We sent down with them the Book and the balance, li-yaquma al-nasu bi-l-qist, so that people might uphold justice. A second sending follows: wa anzalna al-hadid, and We sent down iron, with great force in it and benefits for people. Two purpose clauses frame the whole, and the verse closes on two names of Allah: Strong, Mighty.",
            "bn": "লাকাদ আরসালনা রুসুলানা বিল বাইয়্যিনাত: আমি আমার রাসূলদের পাঠিয়েছি সুস্পষ্ট প্রমাণসহ। এরপর আয়াতটি গুনে গুনে জানায়, তাঁদের সঙ্গে কী এসেছে। ওয়া আনযালনা মাআহুমুল কিতাবা ওয়াল মীযান: আর তাঁদের সঙ্গে নাজিল করেছি কিতাব ও মানদণ্ড, লিয়াকূমান নাসু বিল কিসত, যাতে মানুষ ইনসাফ কায়েম করে। তারপর আসে আরেকটি নাজিলের কথা: ওয়া আনযালনাল হাদীদ, আর আমি নাজিল করেছি লোহা, যাতে আছে প্রচণ্ড শক্তি আর মানুষের জন্য উপকার। দুটি উদ্দেশ্যবাচক বাক্য গোটা আয়াতকে বেঁধে রেখেছে। শেষ হয়েছে আল্লাহর দুটি নামে: শক্তিমান, পরাক্রমশালী।"
          },
          {
            "en": "The verses just before it speak of a world that deceives, of loss and gain already written, and of those who hoard and urge others to hoard. This verse steps back to the larger pattern of what Allah has given humanity through His messengers, and the next verses go on to name particular messengers. Ma'arif al-Qur'an heads its discussion with the phrase it takes as the verse's centre: establishing justice is the real purpose of sending prophets and revealing books. The sections below follow the verse clause by clause.",
            "bn": "ঠিক আগের আয়াতগুলোতে এসেছে ধোঁকাভরা দুনিয়ার কথা, আগে থেকে লেখা লাভ-ক্ষতির কথা, আর তাদের কথা যারা কৃপণতা করে এবং অন্যকেও কৃপণতা শেখায়। এ আয়াত একটু দূরে সরে দাঁড়িয়ে বড় ছবিটা দেখায়: রাসূলদের মাধ্যমে আল্লাহ মানবজাতিকে কী কী দিয়েছেন। পরের আয়াতগুলো নির্দিষ্ট কয়েকজন রাসূলের নাম নেয়। মাআরিফুল কুরআন এ আলোচনার শিরোনামেই আয়াতের কেন্দ্রবিন্দুটা বলে দেয়: নবী পাঠানো ও কিতাব নাজিলের আসল উদ্দেশ্য ইনসাফ প্রতিষ্ঠা। নিচের অংশগুলো আয়াতটিকে এক এক বাক্য করে অনুসরণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Made the Messengers Clear",
          "bn": "রাসূলদের সুস্পষ্ট প্রমাণ"
        },
        "p": [
          {
            "en": "The commentators gloss al-bayyinat in close but distinct ways. Ibn Kathir: the miracles, the dazzling arguments and the decisive indications. At-Tabari: what is set out in detail, of explanation and indications. Al-Baghawi: the signs and the arguments. As-Sa'di: the proofs, testimonies and marks that show the truth of what the messengers brought. The Muyassar: the clear arguments. Al-Qurtubi gives the clear miracles and the manifest laws, then adds a second view under the words it is said: sincerity to Allah in worship, establishing prayer and giving zakah, to which every messenger called, from Nuh (AS) down to Muhammad ﷺ.",
            "bn": "আল বাইয়্যিনাত শব্দের ব্যাখ্যা তাফসীরকারেরা দেন কাছাকাছি, তবু আলাদা আলাদা ভাষায়। ইবন কাসীরের মতে এ হল মুজিযা, চোখ ধাঁধানো যুক্তি আর অকাট্য প্রমাণ। তাবারী বলেন, বিস্তারিতভাবে খুলে বলা ব্যাখ্যা ও প্রমাণ। বাগাভী বলেন, নিদর্শন ও যুক্তি। সা'দীর ভাষায়, এমন প্রমাণ, সাক্ষ্য ও আলামত যা রাসূলদের আনা বাণীর সত্যতা দেখিয়ে দেয়। মুয়াসসার বলে, স্পষ্ট যুক্তি। কুরতুবী আনেন সুস্পষ্ট মুজিযা আর প্রকাশ্য শরীআতের কথা। তারপর 'বলা হয়' কথাটি দিয়ে আরেকটি মত যোগ করেন: ইবাদতে আল্লাহর জন্য ইখলাস, সালাত কায়েম আর যাকাত আদায়। নূহ (আঃ) থেকে মুহাম্মাদ ﷺ পর্যন্ত সব রাসূল এরই দাওয়াত দিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the word means clear or evident things, and could also mean clear injunctions, or the miracles and proofs of prophethood, the last reading credited to Ibn Kathir and Ibn Hayyan. It then argues from the verse's own order: because the sending down of the Book is named straight after, the bayyinat are better taken as miracles and proofs, while the Book is what sets out the detail of the injunctions. On this reading the messengers arrived with two things together, evidence that they were sent and guidance on what to do.",
            "bn": "মাআরিফুল কুরআন জানায়, শব্দটির অর্থ স্পষ্ট বা প্রকাশ্য বিষয়। এর মানে স্পষ্ট বিধানও হতে পারে, আবার নবুওয়াত ও রিসালাতের মুজিযা ও প্রমাণও হতে পারে। শেষ ব্যাখ্যাটি সে ইবন কাসীর ও ইবন হাইয়ানের নামে উল্লেখ করে। এরপর সে আয়াতের নিজের ক্রম থেকে যুক্তি দেয়। বাইয়্যিনাতের ঠিক পরেই কিতাব নাজিলের কথা এসেছে। তাই বাইয়্যিনাতকে মুজিযা ও প্রমাণ ধরাই ভালো, আর বিধানের খুঁটিনাটি বলে দেয় কিতাব। এ পাঠে রাসূলেরা একসঙ্গে দুটি জিনিস নিয়ে আসেন: তাঁরা যে প্রেরিত তার প্রমাণ, আর কী করতে হবে তার দিশা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Book Beside a Balance",
          "bn": "কিতাবের পাশে মানদণ্ড"
        },
        "p": [
          {
            "en": "On al-kitab the glosses differ in emphasis. Ibn Kathir calls it the transmission confirmed as true. At-Tabari and the Muyassar say it came with the rulings and the laws. Al-Qurtubi takes it as the books, and adds that Allah revealed to the messengers the news of those before them. As-Sa'di reads it as a generic noun covering every book Allah sent down to guide creation to what benefits them in their religion and their worldly life. The singular, on his reading, stands for the whole line of revealed scripture.",
            "bn": "আল কিতাব নিয়ে ব্যাখ্যাগুলোর জোর পড়ে ভিন্ন ভিন্ন দিকে। ইবন কাসীর একে বলেন সত্য বলে প্রমাণিত বর্ণনা। তাবারী ও মুয়াসসার বলেন, তা এসেছে বিধিবিধান ও শরীআত নিয়ে। কুরতুবী একে ধরেন বহু কিতাব অর্থে, আর যোগ করেন যে আল্লাহ রাসূলদের কাছে তাঁদের পূর্ববর্তীদের খবর ওহি করেছেন। সা'দীর পাঠে এটি জাতিবাচক নাম। মানুষকে দ্বীন ও দুনিয়ার উপকারী পথে চালাতে আল্লাহ যত কিতাব নাজিল করেছেন, সবই এর আওতায় পড়ে। তাঁর মতে একবচন শব্দটি ওহির গোটা ধারাকেই বোঝায়।"
          },
          {
            "en": "Al-mizan divides the sources into two readings. Ibn Kathir, citing Mujahid, Qatadah and others, says it is justice; at-Tabari carries the same from Qatadah, and al-Baghawi, the Muyassar and as-Sa'di give justice too, as-Sa'di extending it to justice in words and deeds. Ibn Zayd, quoted by at-Tabari and al-Qurtubi, takes it as the actual scale people weigh with in buying and selling, so each knows what he takes and what he gives. At-Tabari records his summary: the Book is for the Hereafter, and the balance for this world.",
            "bn": "আল মীযানের অর্থ নিয়ে সূত্রগুলোতে দুটি মত পাওয়া যায়। ইবন কাসীর মুজাহিদ, কাতাদা ও অন্যদের সূত্রে বলেন, এর অর্থ ইনসাফ। তাবারীও কাতাদা থেকে একই কথা আনেন। বাগাভী, মুয়াসসার ও সা'দীও ইনসাফই বলেন, আর সা'দী আরও খুলে বলেন: কথায় ও কাজে, দুই ক্ষেত্রেই ইনসাফ। অন্যদিকে ইবন যায়দের মতে মীযান হল সত্যিকারের দাঁড়িপাল্লা, যা দিয়ে মানুষ কেনাবেচায় মাপে, যাতে প্রত্যেকে জানে সে কী নিচ্ছে আর কী দিচ্ছে। তাঁর এ মত তাবারী ও কুরতুবী দুজনেই উদ্ধৃত করেছেন। ইবন যায়দের সারকথাটিও তাবারী লিখে রেখেছেন: কিতাব আখিরাতের জন্য, আর মীযান দুনিয়ার জন্য।"
          },
          {
            "en": "Then a puzzle: how is a scale sent down? Al-Qurtubi says bi-l-qist points to the familiar balance, though a group held it means justice. Al-Qushayri, as he reports, reads one verb serving two objects: We sent down the Book and set up the balance, and 55:7, where the scale is set up, is cited in support. Al-Baghawi gives Muqatil the same reading. Ma'arif al-Qur'an, citing Ruh al-Ma'ani and Mazhari, says the balance's coming down means the laws revealed for its use and for justice, and it counts every later measuring instrument as mizan.",
            "bn": "এরপর একটা প্রশ্ন জাগে: দাঁড়িপাল্লা আবার নাজিল হয় কীভাবে? কুরতুবী বলেন, বিল কিসত শব্দটি পরিচিত দাঁড়িপাল্লার দিকেই ইঙ্গিত করে, যদিও একদল একে ইনসাফ অর্থে নিয়েছেন। কুরতুবীর বর্ণনায় কুশাইরীর ব্যাখ্যা হল, একটি ক্রিয়াই এখানে দুই জিনিসের সঙ্গে খাটছে: কিতাব নাজিল করেছি, আর মীযান স্থাপন করেছি। এর সমর্থনে ৫৫:৭ আয়াত দেখানো হয়, যেখানে মীযান স্থাপনের কথা আছে। বাগাভী মুকাতিলের নামেও একই ব্যাখ্যা আনেন। মাআরিফুল কুরআন রূহুল মাআনী ও মাযহারীর বরাতে বলে, মীযান নাজিল হওয়ার মানে দাঁড়িপাল্লার ব্যবহার ও ইনসাফ নিয়ে নাজিল হওয়া বিধান। পরে যত মাপার যন্ত্র এসেছে, সবগুলোকেই সে মীযানের মধ্যে গণ্য করে।"
          }
        ]
      },
      {
        "h": {
          "en": "People Standing on Fairness",
          "bn": "ইনসাফের উপর দাঁড়ানো মানুষ"
        },
        "p": [
          {
            "en": "Li-yaquma al-nasu bi-l-qist: so that people might stand by justice. At-Tabari reads it as people acting among themselves with fairness, and al-Qurtubi as justice in their dealings; al-Baghawi and the Muyassar put it the same way, people dealing with one another justly. Ibn Kathir widens it. Justice here is following the messengers in what they reported and obeying them in what they commanded, because what they brought is the truth beyond which there is no truth. He cites 6:115, the word of your Lord fulfilled in truth and justice: truthful in its reports, just in its commands and prohibitions.",
            "bn": "লিয়াকূমান নাসু বিল কিসত: যাতে মানুষ ইনসাফের উপর দাঁড়িয়ে থাকে। তাবারীর পাঠে এর মানে, মানুষ নিজেদের মধ্যে ন্যায্য আচরণ করবে। কুরতুবীর পাঠে, লেনদেনে ইনসাফ। বাগাভী ও মুয়াসসারও একই কথা বলেন: মানুষ পরস্পরের সঙ্গে ইনসাফের সাথে লেনদেন করবে। ইবন কাসীর অর্থটাকে আরও প্রশস্ত করেন। তাঁর মতে এখানে ইনসাফ মানে রাসূলেরা যে খবর দিয়েছেন তা মেনে নেওয়া, আর যে আদেশ দিয়েছেন তা পালন করা। কারণ তাঁরা যা এনেছেন তা-ই সত্য, তার ওপারে আর কোনো সত্য নেই। তিনি ৬:১১৫ উদ্ধৃত করেন: তোমার রবের বাণী সত্য ও ইনসাফে পূর্ণ হয়েছে। অর্থাৎ খবরে তা সত্য, আর আদেশ-নিষেধে তা ন্যায্য।"
          },
          {
            "en": "As-Sa'di draws a conclusion from the clause. The religion the messengers brought is all justice and fairness, in commands and prohibitions, in dealings between people, in crimes, retaliation and prescribed penalties, and in inheritance. That people should uphold it means both upholding Allah's religion and securing benefits too many to count. He calls this evidence that the messengers agree on the foundation of the law, standing by justice, even though the kinds of justice differ with times and circumstances. One aim runs through many messages, and the forms change while it stays.",
            "bn": "এ বাক্য থেকে সা'দী একটি সিদ্ধান্তে পৌঁছান। রাসূলেরা যে দ্বীন এনেছেন তার পুরোটাই ইনসাফ আর ন্যায্যতা: আদেশ-নিষেধে, মানুষে মানুষে লেনদেনে, অপরাধ, কিসাস ও হুদুদে, আর মীরাসে। মানুষ ইনসাফ কায়েম করবে, এর মানে একদিকে আল্লাহর দ্বীন কায়েম করা, অন্যদিকে অগণিত কল্যাণ হাসিল করা। তিনি বলেন, এ থেকে বোঝা যায় শরীআতের মূল ভিত্তিতে সব রাসূল একমত, আর সেই ভিত্তি হল ইনসাফ কায়েম, যদিও যুগ ও অবস্থাভেদে ইনসাফের ধরন আলাদা হয়। বহু রিসালাতের ভেতর দিয়ে একই লক্ষ্য বয়ে চলে; রূপ বদলায়, লক্ষ্য বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Iron Was Sent Down",
          "bn": "লোহা নাজিলের অর্থ"
        },
        "p": [
          {
            "en": "Wa anzalna al-hadid: and We sent down iron. The commentators do not agree on what sending down means here, and the disagreement is worth keeping whole. At-Tabari, with his chain through Ikrimah, records Ibn Abbas saying that three things came down with Adam (AS): the anvil, the tongs and the miqa'ah. Ibn Kathir carries the same report, glosses the last as the hammer, and notes that Ibn Jarir and Ibn Abi Hatim recorded it. Al-Qurtubi gives fuller versions through al-Mawardi and ath-Tha'labi. This is a companion's report, not a saying of the Prophet ﷺ.",
            "bn": "ওয়া আনযালনাল হাদীদ: আর আমি লোহা নাজিল করেছি। এখানে নাজিল বলতে কী বোঝায়, তা নিয়ে তাফসীরকারেরা একমত নন। মতভেদটা পুরোটাই তুলে ধরা দরকার। তাবারী ইকরিমা হয়ে আসা নিজের সনদে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আদম (আঃ)-এর সঙ্গে তিনটি জিনিস নেমেছিল, নেহাই, সাঁড়াশি আর মীকাআ। ইবন কাসীরও একই বর্ণনা আনেন। শেষটির অর্থ তিনি বলেন হাতুড়ি, আর জানান, ইবন জারীর ও ইবন আবী হাতিম এটি বর্ণনা করেছেন। কুরতুবী মাওয়ারদী ও সা'লাবীর সূত্রে এর আরও বিস্তারিত রূপ আনেন। এ বর্ণনা একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "Others take anzala in another sense. Al-Qurtubi reports al-Hasan: We brought it into being and created it, as in 39:6, where cattle are said to be sent down for you; on this view, he says, iron is from the earth and was not sent down from the sky. The scholars of meanings, cited by both al-Qurtubi and al-Baghawi, say Allah brought iron out of the mines and taught people its craft through His revelation. Al-Baghawi adds Qutrub, who derives the word from nuzul, a host's provision: Allah made iron a provision laid out for them.",
            "bn": "অন্যেরা আনযালা শব্দটি ভিন্ন অর্থে নেন। কুরতুবী হাসানের মত বর্ণনা করেন: আমি তা সৃষ্টি করেছি, অস্তিত্বে এনেছি, যেমন ৩৯:৬ আয়াতে বলা হয়েছে, তিনি তোমাদের জন্য গবাদি পশু নাজিল করেছেন। কুরতুবী বলেন, এ মতে লোহা মাটির জিনিস, আসমান থেকে নামানো হয়নি। আহলুল মাআনী, অর্থাৎ শব্দার্থবিদদের কথা কুরতুবী ও বাগাভী দুজনেই আনেন: আল্লাহ খনি থেকে লোহা বের করে দিয়েছেন আর ওহির মাধ্যমে মানুষকে তার কারিগরি শিখিয়েছেন। বাগাভী আরও আনেন কুতরুবের মত। তিনি শব্দটিকে নুযুল থেকে নেন, যার মানে মেহমানের জন্য সাজানো আপ্যায়ন। অর্থাৎ আল্লাহ লোহাকে মানুষের জন্য আপ্যায়নের মতো সাজিয়ে দিয়েছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an takes a position: sent down here stands for created, because iron was not sent down from heaven, and it cites 39:6, where it says anzala means khalaqa by agreement. Through Ruh al-Ma'ani it gives the reason for the wording: everything in the world was written in the Preserved Tablet before it came to be, so all of it is in that sense sent down. The Muyassar keeps to the bare phrase, We sent down iron for them. This article takes no side between the report about Adam (AS) and the reading as creation.",
            "bn": "মাআরিফুল কুরআন এখানে স্পষ্ট মত দেয়: নাজিল মানে এখানে সৃষ্টি, কারণ লোহা আসমান থেকে নামানো হয়নি। দলিল হিসেবে গ্রন্থটি ৩৯:৬ আয়াত আনে এবং বলে, সেখানে আনযালা যে খালাকা অর্থে, তাতে সবাই একমত। শব্দটি কেন বেছে নেওয়া হল, রূহুল মাআনীর বরাতে তারও কারণ জানায়: দুনিয়ার সবকিছু অস্তিত্বে আসার আগেই লাওহে মাহফুযে লেখা ছিল, তাই এ অর্থে সবই নাজিল হয়েছে। মুয়াসসার শুধু মূল কথাটুকু রাখে: আমি তাদের জন্য লোহা নাজিল করেছি। আদম (আঃ)-এর সঙ্গে লোহা নামার বর্ণনা আর সৃষ্টি অর্থের ব্যাখ্যা, এ দুয়ের কোনোটির পক্ষ এই লেখা নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Great Force, Everyday Use",
          "bn": "প্রচণ্ড শক্তি, রোজকার উপকার"
        },
        "p": [
          {
            "en": "Fihi ba'sun shadid wa manafi'u li-l-nas: in it is great force, and benefits for people. At-Tabari glosses ba's as strong power; Ibn Zayd, in his report, names it the swords and weapons people fight with, and the benefits the digging of earth and mountains. Mujahid, in at-Tabari and al-Baghawi, says shield and weapon, which al-Baghawi explains as the tool that wards off and the tool that strikes. For the benefits al-Baghawi lists the knife, the axe and the needle, iron being a tool of every craft. As-Sa'di says hardly anything exists that does not need iron.",
            "bn": "ফীহি বা'সুন শাদীদুঁও ওয়া মানাফিউ লিন নাস: তাতে আছে প্রচণ্ড শক্তি, আর মানুষের জন্য উপকার। তাবারী বা'স শব্দের অর্থ করেন প্রবল শক্তি। ইবন যায়দ তাঁর বর্ণনায় বলেন, এ হল সেই তলোয়ার ও অস্ত্র যা দিয়ে মানুষ যুদ্ধ করে, আর উপকার মানে মাটি ও পাহাড় খোঁড়া। তাবারী ও বাগাভী মুজাহিদের কথা আনেন: ঢাল ও অস্ত্র। বাগাভী এর ব্যাখ্যা দেন, ঠেকানোর যন্ত্র আর আঘাতের যন্ত্র। উপকারের তালিকায় বাগাভী রাখেন ছুরি, কুড়াল আর সুই, কারণ লোহা সব কারিগরির হাতিয়ার। সা'দী বলেন, এমন জিনিস খুব কমই আছে যার লোহার দরকার পড়ে না।"
          },
          {
            "en": "Ibn Kathir reads the force as a deterrent: Allah made iron a check on whoever refuses the truth and resists it after the proof has been established against him. He illustrates with the Prophet's ﷺ thirteen years in Makkah, where the revelation was argument, explanation and proof of tawhid; only after the proof was established was the hijrah prescribed and fighting commanded. His benefits are those of livelihood: the axe, the adze, the saw, the chisel, the shovel, and the tools of ploughing, weaving, cooking and baking, without which people cannot live.",
            "bn": "ইবন কাসীর এ শক্তিকে দেখেন প্রতিরোধক হিসেবে। প্রমাণ প্রতিষ্ঠিত হওয়ার পরও যে সত্য প্রত্যাখ্যান করে আর তার বিরুদ্ধে দাঁড়ায়, আল্লাহ লোহাকে তার জন্য বাধা বানিয়েছেন। উদাহরণ হিসেবে তিনি আনেন মক্কায় নবী ﷺ-এর তেরো বছর। সে সময়ের ওহি ছিল যুক্তিতর্ক, ব্যাখ্যা আর তাওহিদের প্রমাণ। প্রমাণ পূর্ণ হওয়ার পরেই হিজরতের বিধান এসেছে, এসেছে যুদ্ধের আদেশ। তাঁর তালিকায় উপকারগুলো জীবিকার: কুড়াল, বাটাল, করাত, ছেনি, বেলচা। আরও আছে চাষ, বোনা, রান্না আর রুটি বানানোর যন্ত্র, যা ছাড়া মানুষের জীবন চলে না।"
          },
          {
            "en": "Ibn Kathir also quotes a narration he credits to Ahmad and Abu Dawud. Abu Dawud's text, number 4031, carries only its last sentence, on imitating a people, which does not touch this verse; the longer wording about the sword could not be confirmed here, so it is not quoted. Al-Qurtubi, from Umar, and al-Baghawi, from Ibn Umar under the word ruwiya, mention a report of four blessings sent down from the sky, iron among them; that too could not be confirmed. No sound hadith attached to this verse was confirmed for this article.",
            "bn": "ইবন কাসীর আরেকটি বর্ণনা আনেন, আর সূত্র হিসেবে আহমাদ ও আবূ দাউদের নাম বলেন। আবূ দাউদের ৪০৩১ নম্বর হাদিসে আছে কেবল এর শেষ বাক্যটি, কোনো জাতির অনুকরণ নিয়ে, যার সঙ্গে এ আয়াতের সম্পর্ক নেই। তলোয়ার নিয়ে দীর্ঘ পাঠটি এখানে যাচাই করা যায়নি, তাই তা উদ্ধৃত করা হল না। কুরতুবী উমর (রাঃ)-এর সূত্রে, আর বাগাভী 'বর্ণিত আছে' বলে ইবন উমর (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন: আসমান থেকে চারটি বরকত নেমেছে, তার একটি লোহা। সেটিও যাচাই করা যায়নি। এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদিস এ লেখার জন্য নিশ্চিত করা যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Iron Comes Last",
          "bn": "লোহা কেন সবার শেষে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads meaning into the order. The Book sets out the rights of Allah and of people, and the balance keeps social dealings in equilibrium; iron is named last, which it takes to mean that force in establishing justice is a last resort, not a first step. The main work is educating people's minds, and the state may use force only against those who stand in the way of justice. This verse condemns no people. The force the commentators describe comes only after the proof is established, through the state as Ma'arif al-Qur'an puts it, and the verse licenses nothing against any living person or community.",
            "bn": "মাআরিফুল কুরআন ক্রমের মধ্যেই অর্থ খুঁজে পায়। কিতাব আল্লাহর হক ও বান্দার হক বলে দেয়, আর মীযান সমাজের লেনদেনে ভারসাম্য রাখে। লোহার নাম এসেছে সবার শেষে। তার মতে এর মানে, ইনসাফ প্রতিষ্ঠায় শক্তি শেষ উপায়, প্রথম পদক্ষেপ নয়। আসল কাজ মানুষের মন গড়ে তোলা, শিক্ষা দিয়ে। রাষ্ট্র শক্তি খাটাতে পারে কেবল তাদের বিরুদ্ধে যারা ইনসাফের পথ আটকে দাঁড়ায়। এ আয়াত কোনো জাতিকে দোষী সাব্যস্ত করে না। তাফসীরকারেরা যে শক্তির কথা বলেন তা আসে কেবল প্রমাণ পূর্ণ হওয়ার পরে, আর মাআরিফুল কুরআনের ভাষায় রাষ্ট্রের হাত দিয়ে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না।"
          },
          {
            "en": "As-Sa'di explains why the Book and iron are paired here: by these two Allah aids His religion, the Book carrying the proof and the evidence, and the sword aiding by His permission, both resting on justice. He ties the closing names to the same image. Of His strength and might is that He sent down iron, from which strong tools are made; He could defeat His enemies Himself, yet He tests His friends by them. At-Tabari reads qawiyy as strong to prevail over whoever openly opposes Him, and aziz as mighty in retribution.",
            "bn": "কিতাব আর লোহাকে এখানে কেন পাশাপাশি রাখা হল, সা'দী তার ব্যাখ্যা দেন। এ দুটি দিয়েই আল্লাহ তাঁর দ্বীনকে সাহায্য করেন। কিতাবে থাকে দলিল ও প্রমাণ, আর তলোয়ার সাহায্য করে তাঁরই অনুমতিতে। দুটোরই ভিত্তি ইনসাফ। আয়াতের শেষে আল্লাহর যে দুটি নাম এসেছে, সেগুলোকেও তিনি এই একই ছবির সঙ্গে মিলিয়ে দেখেন। তাঁর শক্তি ও পরাক্রমের নিদর্শন এই যে তিনি লোহা নাজিল করেছেন, যা থেকে মজবুত যন্ত্র তৈরি হয়। শত্রুদের তিনি নিজেই পরাস্ত করতে পারেন, তবু শত্রুদের দিয়ে তিনি তাঁর প্রিয় বান্দাদের পরীক্ষা করেন। তাবারীর ব্যাখ্যায় কাবিয়্য মানে, যে প্রকাশ্যে তাঁর বিরোধিতা করে তাকে পরাস্ত করার শক্তি যাঁর আছে। আর আযীয মানে, প্রতিশোধ নিতে যিনি পরাক্রমশালী।"
          }
        ]
      },
      {
        "h": {
          "en": "Help Given Without Seeing",
          "bn": "না দেখে সাহায্য"
        },
        "p": [
          {
            "en": "Wa li-ya'lama Allahu man yansuruhu wa rusulahu bi-l-ghayb: and so that Allah may know who helps Him and His messengers unseen. The commentators explain the verb in their own words. The Muyassar: so that Allah may know with a knowledge made manifest to creation. Al-Qurtubi and al-Baghawi both add: and so that Allah may see. At-Tabari: so that the party of Allah may know. As-Sa'di: so that it becomes clear. Ma'arif al-Qur'an, through Ruh al-Ma'ani, says legally and outwardly, because Allah knows everything from pre-eternity and recorded it in the Book of Decrees.",
            "bn": "ওয়া লিয়া'লামাল্লাহু মাঁই ইয়ানসুরুহু ওয়া রুসুলাহু বিল গাইব: যাতে আল্লাহ জানেন কে না দেখে তাঁকে ও তাঁর রাসূলদের সাহায্য করে। এই ক্রিয়াটির ব্যাখ্যা তাফসীরকারেরা দেন নিজ নিজ ভাষায়। মুয়াসসার বলে, যাতে আল্লাহ এমন জ্ঞানে জানেন যা সৃষ্টির কাছে প্রকাশ্য হয়ে ওঠে। কুরতুবী ও বাগাভী দুজনেই যোগ করেন: আর যাতে আল্লাহ দেখেন। তাবারীর ভাষায়, যাতে আল্লাহর দল জানতে পারে। সা'দী বলেন, যাতে তা স্পষ্ট হয়ে যায়। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে বলে, এখানে জানা মানে শরীআতের দৃষ্টিতে ও বাহ্যিকভাবে জানা। কারণ আল্লাহ অনাদিকাল থেকেই সব জানেন, আর তা তাকদীরের কিতাবে লিখে রেখেছেন।"
          },
          {
            "en": "On bi-l-ghayb, al-Qurtubi reports Ibn Abbas: they help the messengers, do not deny them, and believe in them while not seeing them; another view he gives is with sincerity. Al-Baghawi: the person who rose to help the religion without having seen Allah or the Hereafter, since only obedience in the unseen is praised and rewarded. As-Sa'di says faith benefits in the unseen, before witnessing, after which it is compelled and no longer benefits. Ibn Kathir names the intention: whoever carries arms meaning to help Allah and His messengers. Allah, he adds, needs nobody's help; He prescribed jihad to test people through each other.",
            "bn": "বিল গাইব নিয়ে কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা রাসূলদের সাহায্য করে, তাঁদের অস্বীকার করে না, আর না দেখেই তাঁদের প্রতি ঈমান রাখে। তিনি আরেকটি মতও আনেন: বিল গাইব মানে ইখলাসের সঙ্গে। বাগাভী বলেন, এ সেই মানুষ যে আল্লাহকে বা আখিরাতকে না দেখেই দ্বীনের সাহায্যে দাঁড়িয়েছে, কারণ প্রশংসা ও সওয়াব কেবল না দেখে আনুগত্যেরই প্রাপ্য। সা'দী বলেন, ঈমান কাজে আসে গায়েবে থাকতেই, চোখে দেখার আগে। দেখার পর ঈমান আনা হয় বাধ্য হয়ে, তখন তাতে আর লাভ হয় না। ইবন কাসীর নিয়তের কথা বলেন: যে আল্লাহ ও তাঁর রাসূলদের সাহায্যের নিয়তে অস্ত্র ধরে। তিনি আরও বলেন, আল্লাহ কারও সাহায্যের মুখাপেক্ষী নন। মানুষকে একে অপরের মাধ্যমে পরীক্ষা করার জন্যই তিনি জিহাদের বিধান দিয়েছেন।"
          }
        ]
      }
    ]
  },
  "57:27": {
    "sections": [
      {
        "h": {
          "en": "Sent Along the Same Tracks",
          "bn": "একই পদচিহ্ন ধরে পাঠানো"
        },
        "p": [
          {
            "en": "The verse runs straight on from 57:26, where Allah sent Nuh and Ibrahim and placed prophethood and scripture among their descendants. Thumma qaffayna 'ala atharihim bi-rusulina: then We sent Our messengers following on their tracks. Whose tracks? Al-Qurtubi reads them first as the tracks of the offspring just mentioned, then gives a second view, which is also at-Tabari's and al-Muyassar's reading: the tracks of Nuh and Ibrahim themselves. Al-Qurtubi also names some of those messengers: Musa, Ilyas, Dawud, Sulayman, Yunus and others.",
            "bn": "আয়াতটি সরাসরি ৫৭:২৬ থেকে এগিয়ে চলে। সেখানে আল্লাহ নূহ ও ইবরাহীম (আঃ)-কে পাঠানোর কথা বলেছেন, আর তাঁদের বংশধরদের মধ্যে নবুওয়াত ও কিতাব রাখার কথা। এবার বলছেন: সুম্মা কাফফাইনা আলা আসারিহিম বিরুসুলিনা, তারপর তাদের পদচিহ্ন ধরে আমি আমার রসূলদের পাঠালাম। কার পদচিহ্ন? কুরতুবীর প্রথম ব্যাখ্যায়, এইমাত্র যে বংশধরদের কথা এল, তাদের। তারপর দ্বিতীয় একটি মত আনেন, তাবারী আর মুয়াসসারও সেভাবেই পড়েন: খোদ নূহ ও ইবরাহীম (আঃ)-এর পদচিহ্ন। কুরতুবী সেই রসূলদের কয়েকজনের নামও বলেন: মূসা, ইলিয়াস, দাউদ, সুলাইমান, ইউনুস (আঃ) ও অন্যরা।"
          },
          {
            "en": "Then the line narrows to a single name: wa-qaffayna bi-'Isa ibn Maryam, and after them We sent 'Isa son of Maryam. Al-Qurtubi notes that 'Isa (AS) belongs to Ibrahim's offspring through his mother. Why is he singled out? As-Sa'di says the context is with the Christians, who claim to follow him. Ma'arif al-Qur'an says he was the last of the Israelite prophets, so the next verse can point to the Prophet ﷺ and his law. Wa-ataynahu al-Injil: and We gave him the Gospel, the book Allah revealed to him, as Ibn Kathir puts it.",
            "bn": "এরপর ধারাটা এসে থামে একটি নামে: ওয়া কাফফাইনা বি-ঈসাবনি মারইয়াম, তাদের পরে পাঠালাম মারইয়াম-পুত্র ঈসা (আঃ)-কে। কুরতুবী মনে করিয়ে দেন, মায়ের দিক থেকে ঈসা (আঃ) ইবরাহীম (আঃ)-এরই বংশধর। আলাদা করে তাঁর নাম কেন? সা'দী বলেন, প্রসঙ্গটাই খ্রিস্টানদের নিয়ে, যারা তাঁর অনুসারী বলে দাবি করে। মাআরিফুল কুরআনের ব্যাখ্যা, তিনি ছিলেন বনী ইসরাঈলের শেষ নবী। তাই পরের আয়াতে নবী ﷺ ও তাঁর শরীয়তের দিকে ইঙ্গিত আসতে পারে। ওয়া আতাইনাহুল ইনজীল: আর তাঁকে দিলাম ইনজীল। ইবন কাসীরের ভাষায়, সেই কিতাব যা আল্লাহ তাঁর কাছে ওহি করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Softness Placed by Allah",
          "bn": "আল্লাহর রাখা কোমলতা"
        },
        "p": [
          {
            "en": "Wa-ja'alna fi qulubi alladhina ittaba'uhu ra'fatan wa-rahmatan: and We placed tenderness and mercy in the hearts of those who followed him. Ibn Kathir names the followers as the disciples, the Hawariyyun; al-Qurtubi says the disciples and those who followed them; at-Tabari, those who followed 'Isa (AS) on his way and his law. The verb is ja'alna, We placed, so the softness is Allah's gift. Al-Qurtubi and al-Muyassar describe its effect alike: they held one another in affection. Ibn Kathir turns the mercy outward, toward all creatures.",
            "bn": "ওয়া জাআলনা ফী কুলূবিল্লাযীনাত্তাবাঊহু রা'ফাতাও ওয়া রাহমাহ: আর যারা তাঁকে অনুসরণ করেছিল, তাদের অন্তরে আমি রাখলাম কোমলতা ও দয়া। ইবন কাসীর বলেন, এই অনুসারীরা হলেন হাওয়ারী, তাঁর শিষ্যরা। কুরতুবীর মতে শিষ্যরা আর তাঁদের অনুসারীরা। তাবারী বলেন, যারা ঈসা (আঃ)-এর পথ ও শরীয়ত মেনে চলেছিল। ক্রিয়াটি জাআলনা, আমি রাখলাম। অর্থাৎ কোমলতাটুকু আল্লাহর দান। এর ফল কুরতুবী আর মুয়াসসার প্রায় একই কথায় বলেন: তারা একে অপরকে ভালোবাসত। ইবন কাসীর দয়াকে বাইরের দিকে নিয়ে যান: সৃষ্টির প্রতি দয়া।"
          },
          {
            "en": "The commentators separate the two words in different ways. At-Tabari calls ra'fa the most intense mercy, and al-Baghawi the utmost tenderness. Ibn Kathir glosses it as khashya, awe. Al-Qurtubi gives softness for ra'fa and pity for rahma, then two further views: ra'fa lightens a burden while rahma carries its weight, and ra'fa is the strongest mercy. Ma'arif al-Qur'an says ra'fa removes harm and rahma brings benefit, so ra'fa comes first. As-Sa'di links the phrase to 5:82, where some Christians are nearest in affection to the believers.",
            "bn": "দুটি শব্দের পার্থক্য তাফসীরকারেরা ভিন্ন ভিন্নভাবে করেন। তাবারীর কাছে রা'ফা মানে দয়ার সবচেয়ে তীব্র রূপ। বাগাভী বলেন, হৃদয়ের চরম নরম ভাব। ইবন কাসীর রা'ফার অর্থ করেন খাশইয়া, ভয়মিশ্রিত শ্রদ্ধা। কুরতুবী বলেন, রা'ফা মানে নম্রতা আর রাহমা মানে মমতা। তারপর আরও দুটি মত আনেন। একটিতে রা'ফা বোঝা হালকা করে, আর রাহমা বোঝার ভার বয়ে নেয়। অন্যটিতে রা'ফা দয়ার সবচেয়ে কঠিন রূপ। মাআরিফুল কুরআন বলে, রা'ফা কষ্ট দূর করে, রাহমা কল্যাণ এনে দেয়। তাই রা'ফা আগে এসেছে। সা'দী এ অংশকে মেলান ৫:৮২ আয়াতের সঙ্গে, যেখানে বলা হয়েছে, খ্রিস্টানদের কিছু লোক ঈমানদারদের প্রতি ভালোবাসায় সবচেয়ে কাছের।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unstated Verb, or a List?",
          "bn": "উহ্য ক্রিয়া, নাকি একই তালিকা?"
        },
        "p": [
          {
            "en": "Then comes wa-rahbaniyyatan ibtada'uha: and monasticism, which they innovated. Here the grammar carries the meaning. Al-Qurtubi reports that Abu 'Ali and az-Zajjaj take rahbaniyya as the object of an unstated verb, they innovated a monasticism, and he calls this the better reading. Al-Baghawi says plainly that it is not joined to what precedes. Qatada, in at-Tabari's chain, draws the same line: tenderness and mercy are from Allah, while the monasticism some people innovated from themselves. On this reading Allah gave the softness, and they produced the monasticism.",
            "bn": "এরপর আসে ওয়া রাহবানিয়্যাতানিবতাদাঊহা: আর বৈরাগ্য, যা তারা নিজেরা উদ্ভাবন করেছিল। এখানে ব্যাকরণের উপরই অর্থ দাঁড়িয়ে। কুরতুবী জানান, আবু আলী ও যাজ্জাজের মতে রাহবানিয়্যা শব্দটি একটি উহ্য ক্রিয়ার কর্ম: তারা এক বৈরাগ্য উদ্ভাবন করল। কুরতুবী এ পাঠকেই উত্তম বলেন। বাগাভী সোজাসুজি বলেন, শব্দটি আগের অংশের সঙ্গে যুক্ত নয়। তাবারীর সনদে কাতাদাও একই রেখা টানেন: কোমলতা ও দয়া আল্লাহর পক্ষ থেকে, আর বৈরাগ্য কিছু মানুষ নিজেরা বানিয়ে নিয়েছিল। এ পাঠে কোমলতা আল্লাহর দান, বৈরাগ্য তাদের নিজেদের তৈরি।"
          },
          {
            "en": "Al-Qurtubi also records the other reading, introduced with it is said: rahbaniyya is joined to tenderness and mercy, so Allah gave them all three, and they then changed it and innovated within it. Ma'arif al-Qur'an argues for this reading. Listed beside tenderness and mercy, it says, monasticism is not an evil quality in itself, and scholars such as al-Qurtubi, who held it forbidden outright, needed the unstated verb. Yet al-Qurtubi himself, on this verse, recommends withdrawal from people when times are corrupt.",
            "bn": "কুরতুবী অন্য পাঠটিও লিখে রাখেন, 'বলা হয়' কথাটি দিয়ে: রাহবানিয়্যা শব্দটি কোমলতা ও দয়ার সঙ্গেই যুক্ত। অর্থাৎ আল্লাহ তিনটিই দিয়েছিলেন, পরে তারা তাতে পরিবর্তন আনে আর নতুন কিছু জুড়ে দেয়। মাআরিফুল কুরআন এ পাঠের পক্ষে যুক্তি দেয়। তার কথা, কোমলতা আর দয়ার পাশে যে জিনিসের নাম এসেছে, তা নিজে কোনো মন্দ গুণ হতে পারে না। কুরতুবীর মতো যাঁরা বৈরাগ্যকে সরাসরি নিষিদ্ধ মনে করতেন, তাঁদেরই উহ্য ক্রিয়া ধরে নিতে হয়েছে। তবে বলে রাখা ভালো, এই আয়াতের আলোচনায় কুরতুবী নিজেই লিখেছেন, যুগ নষ্ট হয়ে গেলে মানুষ থেকে সরে থাকা পছন্দনীয়।"
          },
          {
            "en": "What was this monasticism? Al-Qurtubi relays from al-Mawardi two readings: rahbaniyya with fatha, from rahb, fear, and ruhbaniyya with damma, named after the ruhban, the monks. Qatada says it was refusing women and taking to cells. Al-Baghawi lists the hardships they imposed on themselves: abstaining from food, drink, clothing and marriage, and worshipping in the mountains. As-Sa'di defines it simply as worship they devised and bound on themselves, and al-Muyassar as excess in worship.",
            "bn": "বৈরাগ্যটা আসলে কী ছিল? কুরতুবী মাওয়ারদী থেকে দুটি কিরাআত উদ্ধৃত করেন। রা-তে যবর দিয়ে রাহবানিয়্যা, যা এসেছে রাহব অর্থাৎ ভয় থেকে। আর রা-তে পেশ দিয়ে রুহবানিয়্যা, যা রুহবান অর্থাৎ সন্ন্যাসীদের দিকে সম্পর্কিত। কাতাদা বলেন, তা ছিল নারীসঙ্গ ত্যাগ করা আর নির্জন কুঠুরিতে আশ্রয় নেওয়া। বাগাভী তাদের নিজেদের উপর চাপানো কষ্টের তালিকা দেন: খাবার, পানীয়, পোশাক আর বিয়ে থেকে বিরত থাকা, পাহাড়ে গিয়ে ইবাদত করা। সা'দীর সংজ্ঞা সহজ: নিজেরা বানিয়ে নিজেদের উপর বাধ্যতামূলক করা ইবাদত। মুয়াসসার বলে, ইবাদতে বাড়াবাড়ি।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Aim, or His Command?",
          "bn": "তাদের লক্ষ্য, নাকি তাঁর আদেশ?"
        },
        "p": [
          {
            "en": "Ma katabnaha 'alayhim illa ibtigha'a ridwani Llah: We did not prescribe it for them, except seeking Allah's pleasure. Ibn Kathir says the clause carries two opinions. In the first, they themselves intended Allah's pleasure by it; he names Sa'id ibn Jubayr and Qatada. At-Tabari reads it so: We did not impose it on them, but they innovated it seeking Allah's pleasure. Al-Muyassar and as-Sa'di agree that they bound themselves to it of their own accord, aiming at His pleasure, and Ibn Zayd, in at-Tabari's chain, adds tatawwu'an, as a voluntary act.",
            "bn": "মা কাতাবনাহা আলাইহিম ইল্লাবতিগাআ রিদওয়ানিল্লাহ: আমি তা তাদের উপর বিধিবদ্ধ করিনি, আল্লাহর সন্তুষ্টি অন্বেষণ ছাড়া। ইবন কাসীর বলেন, এ অংশে দুটি মত আছে। প্রথম মতে তারা নিজেরাই এর মাধ্যমে আল্লাহর সন্তুষ্টি চেয়েছিল। এ মতের পক্ষে তিনি সাঈদ ইবন জুবাইর ও কাতাদার নাম বলেন। তাবারীও এভাবে পড়েন: আমি তাদের উপর তা ফরজ করিনি, বরং তারাই আল্লাহর সন্তুষ্টির আশায় তা উদ্ভাবন করেছিল। মুয়াসসার ও সা'দী একমত যে তারা নিজেদের ইচ্ছায় তা নিজেদের উপর বাধ্যতামূলক করেছিল, লক্ষ্য ছিল আল্লাহর সন্তুষ্টি। তাবারীর সনদে ইবন যায়দ যোগ করেন তাতাওউআন শব্দটি, অর্থাৎ নফল হিসেবে।"
          },
          {
            "en": "In the second opinion, as Ibn Kathir words it, Allah did not prescribe the monasticism; He prescribed for them only the seeking of His pleasure. Al-Qurtubi gives this sense from Ibn Muslim, We commanded them only with what pleases Allah, and from az-Zajjaj, who takes the phrase to mean We prescribed nothing upon them at all, and treats seeking His pleasure as standing in place of the pronoun it. Al-Qurtubi also lists a disconnected exception: We did not prescribe it, but they innovated it seeking His pleasure. Ibn Kathir does not choose between them.",
            "bn": "দ্বিতীয় মত ইবন কাসীরের ভাষায়: আল্লাহ বৈরাগ্য বিধিবদ্ধ করেননি, তিনি তাদের উপর বিধিবদ্ধ করেছিলেন কেবল তাঁর সন্তুষ্টি অন্বেষণ। কুরতুবী এ অর্থ আনেন ইবন মুসলিম থেকে: আমি তাদের কেবল সেটারই আদেশ দিয়েছিলাম যা আল্লাহকে সন্তুষ্ট করে। যাজ্জাজ থেকেও আনেন। তাঁর মতে কথাটির মানে, আমি তাদের উপর কিছুই বিধিবদ্ধ করিনি, আর 'সন্তুষ্টি অন্বেষণ' শব্দটি বসেছে 'তা' সর্বনামের জায়গায়। কুরতুবী আরেকটি ব্যাখ্যাও রাখেন, যেখানে ব্যতিক্রমটি আগের অংশ থেকে বিচ্ছিন্ন: আমি তা বিধিবদ্ধ করিনি, তবে তারা আল্লাহর সন্তুষ্টির আশায় তা উদ্ভাবন করেছিল। ইবন কাসীর এ দুইয়ের কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Failed to Keep It",
          "bn": "কারা তা রক্ষা করেনি"
        },
        "p": [
          {
            "en": "Fa-ma ra'awha haqqa ri'ayatiha: yet they did not observe it as it deserved. But who are they? At-Tabari records a disagreement. Some say it was the innovators themselves, who did not keep to it but changed and departed from the religion Allah sent with 'Isa (AS), and became Christians and Jews. Others say it was later unbelievers, who copied the form without the faith, saying we will do what they did.",
            "bn": "ফামা রাআওহা হাক্কা রিআয়াতিহা: কিন্তু যেভাবে রক্ষা করা উচিত ছিল, তারা সেভাবে তা রক্ষা করেনি। কিন্তু 'তারা' কারা? তাবারী এখানে মতভেদ লিখে রাখেন। কারও মতে, যারা উদ্ভাবন করেছিল তারাই। তারা তা ধরে রাখেনি, বরং বদলে ফেলেছে, ঈসা (আঃ)-কে দিয়ে আল্লাহ যে দীন পাঠিয়েছিলেন তার বিরোধিতা করেছে, আর খ্রিস্টান ও ইহুদি হয়ে গেছে। অন্যদের মতে, এরা পরে আসা লোক। তারা ছিল কাফির, কিন্তু বলেছিল, আগের লোকেরা যা করত আমরাও তাই করব। ফলে ঈমান ছাড়াই শুধু বাইরের রূপটা নকল করেছিল।"
          },
          {
            "en": "Both sides cite Ibn 'Abbas. Through Sa'id ibn Jubayr, he says later people copied the first in their shirk, knowing nothing of their faith. Through a second chain in at-Tabari, and from ad-Dahhak, the account runs differently: fighting had been prescribed for them before the Prophet ﷺ was sent; when the believers dwindled and the messengers were gone, they withdrew into caves, until a faction changed and took up innovation, while another held to the religion of 'Isa (AS) until the Prophet ﷺ came.",
            "bn": "দুই পক্ষই ইবন আব্বাস (রাঃ)-এর বর্ণনা আনে। সাঈদ ইবন জুবাইরের সূত্রে তিনি বলেন, পরের লোকেরা শিরকে থেকেই আগের লোকদের নকল করেছিল, তাদের ঈমানের কোনো খবর রাখত না। তাবারীর আরেক সনদে, আর দাহহাক থেকে, কাহিনিটা অন্যরকম। নবী ﷺ-এর আগমনের আগে তাদের উপর যুদ্ধ বিধিবদ্ধ ছিল। ঈমানদাররা কমে গেল, রসূলরাও আর রইলেন না। তখন তারা গুহায় গিয়ে সরে থাকল। একসময় একদল বদলে গেল, বিদআত আঁকড়ে ধরল। আরেকদল ঈসা (আঃ)-এর দীনের উপর অটল রইল, নবী ﷺ আসা পর্যন্ত।"
          },
          {
            "en": "At-Tabari's own preference is that those who failed were some of the factions that innovated it, whether in the founders' own time or after them. His proof is the next clause: Allah gave the believers among them their reward, which shows that some did keep it, and Arabic can say the people did not keep it while meaning only part of them. Al-Qurtubi likewise calls the clause specific, and names a motive: some used their withdrawal to seek leadership over people and to consume their wealth, as 9:34 says of many rabbis and monks.",
            "bn": "তাবারীর নিজের পছন্দের মত হলো, যারা রক্ষা করেনি তারা বৈরাগ্য উদ্ভাবনকারী দলগুলোরই কিছু অংশ, প্রবর্তকদের সময়েই হোক বা তাদের পরে। প্রমাণ হিসেবে তিনি পরের বাক্যটি দেখান: আল্লাহ তাদের মধ্যকার ঈমানদারদের প্রতিদান দিয়েছেন। এতেই বোঝা যায়, কেউ কেউ তা ঠিকই রক্ষা করেছিল। আর আরবি ভাষায় 'লোকেরা রক্ষা করেনি' বলে তাদের একাংশকে বোঝানো চলে। কুরতুবীও বলেন, কথাটা সবার জন্য নয়, নির্দিষ্ট কিছু লোকের জন্য। তিনি একটি উদ্দেশ্যের কথাও বলেন: কেউ কেউ এই নির্জনবাসকে মানুষের উপর নেতৃত্ব আর তাদের সম্পদ খাওয়ার সিঁড়ি বানিয়েছিল, যেমন ৯:৩৪ আয়াত বহু আলেম ও সন্ন্যাসী সম্পর্কে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tower, a Road, a Desert",
          "bn": "মিনার, পথ আর মরুপ্রান্তর"
        },
        "p": [
          {
            "en": "The fullest report stops with Ibn 'Abbas and is not raised to the Prophet ﷺ. An-Nasa'i records it (no. 5400) and gives no grading; Ibn Kathir quotes his wording, and at-Tabari has it by the same route. In summary: kings after 'Isa (AS) altered the Tawrah and the Injil, and believers who still recited them, including 5:44, were offered death or giving up their recitation. One group asked for a tower with a line to draw up food, another to wander the land drinking as wild animals drink, a third for houses in the wilderness with wells and vegetables.",
            "bn": "সবচেয়ে বিস্তারিত বর্ণনাটি ইবন আব্বাস (রাঃ)-এর, আর তা তাঁর কাছে এসেই থেমে যায়। তিনি একে নবী ﷺ পর্যন্ত পৌঁছাননি। নাসাঈ তা বর্ণনা করেছেন (নং ৫৪০০), নিজে কোনো মান নির্ণয় করেননি। ইবন কাসীর তাঁর শব্দগুলোই উদ্ধৃত করেন, তাবারীও একই সূত্রে এনেছেন। সংক্ষেপে কাহিনিটা এই। ঈসা (আঃ)-এর পরের রাজারা তাওরাত ও ইনজীল বদলে ফেলেছিল। যে ঈমানদাররা তখনো আসল পাঠ পড়ত, ৫:৪৪ আয়াতসহ, তাদের সামনে রাখা হলো দুটি পথ: মৃত্যু, অথবা সেই পাঠ ছেড়ে দেওয়া। একদল চাইল একটা মিনার, খাবার টেনে তোলার একটা দড়ি। আরেকদল চাইল বনের পশুর মতো পানি খেয়ে দেশে দেশে ঘুরে বেড়াতে। তৃতীয় দল চাইল জনমানবহীন প্রান্তরে ঘর, কুয়া আর সবজির খেত।"
          },
          {
            "en": "Then, the report says, others came after them saying we will worship as so-and-so worshipped, while still in their shirk and knowing nothing of their predecessors' faith. When the Prophet ﷺ was sent and few were left, a man came down from his cell, a wanderer returned from his roaming and the keeper of a monastery left it, and they believed in him; the report then reads 57:28 of them. Ibn Kathir adds his own verdict: this account has some strangeness in it, and he explains those last verses differently later on.",
            "bn": "তারপর, বর্ণনা অনুযায়ী, তাদের পরে আরেক দল এল। তারা বলল, অমুক যেভাবে ইবাদত করেছে আমরাও সেভাবে করব। অথচ তারা তখনো শিরকে ছিল, আগের লোকদের ঈমানের কোনো খবর তাদের জানা ছিল না। নবী ﷺ যখন প্রেরিত হলেন, তখন তাদের অল্প কজনই অবশিষ্ট। কুঠুরি থেকে নেমে এল একজন, ভ্রমণ থেকে ফিরে এল এক পরিব্রাজক, মঠ ছেড়ে এল মঠের মালিক। তারা তাঁর উপর ঈমান আনল। এরপর বর্ণনাটি তাদের প্রসঙ্গে ৫৭:২৮ আয়াত পড়ে শোনায়। ইবন কাসীর নিজের মন্তব্য যোগ করেন: এই বিবরণে কিছুটা অস্বাভাবিকতা আছে। শেষ আয়াতগুলোর ব্যাখ্যা তিনি পরে অন্যভাবে করেন।"
          },
          {
            "en": "A longer narration raised to the Prophet ﷺ through Ibn Mas'ud concerns the factions after 'Isa (AS) that were saved. Ibn Kathir relays it from Ibn Abi Hatim and at-Tabari, and al-Baghawi and al-Qurtubi carry versions; Ibn Kathir calls Dawud ibn al-Muhabbar, on at-Tabari's route, a fabricator, then says Abu Ya'la's route strengthens it. The texts disagree on the number of sects: 72, 73 and 71. Narrations from Anas, Abu Sa'id, Abu Umama and Ibn Mas'ud on what serves as this community's monasticism come ungraded too. None is quoted here, and these tafsirs attach no sound hadith to the verse.",
            "bn": "ইবন মাসউদ (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো আরেকটি দীর্ঘ বর্ণনা আছে, ঈসা (আঃ)-এর পরে যে দলগুলো মুক্তি পেয়েছিল তাদের নিয়ে। ইবন কাসীর তা আনেন ইবন আবী হাতিম ও তাবারী থেকে, আর বাগাভী ও কুরতুবীও এর ভিন্ন ভিন্ন পাঠ এনেছেন। তাবারীর সনদের দাউদ ইবনুল মুহাব্বিরকে ইবন কাসীর হাদীস জালকারী বলেন, তারপর বলেন, আবু ইয়া'লার সনদ একে শক্তিশালী করে। দলের সংখ্যা নিয়েও লেখাগুলো একমত নয়: ৭২, ৭৩ আর ৭১। এই উম্মতের বৈরাগ্য কী, সে বিষয়ে আনাস, আবু সাঈদ, আবু উমামা ও ইবন মাসউদ (রাঃ) থেকেও বর্ণনা আছে, সেগুলোও মান নির্ণয় ছাড়া এসেছে। এখানে কোনোটিই উদ্ধৃত হলো না। এই তাফসীরগুলো আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Faulted Twice, or Only Once?",
          "bn": "দোষ দুবার, নাকি একবার?"
        },
        "p": [
          {
            "en": "Was the monasticism blameworthy in itself? Ibn Kathir says the verse faults them from two sides: for innovating in Allah's religion what He had not commanded, and for not upholding what they had bound themselves to and claimed would bring them near to Him. As-Sa'di says the same in his own words: they fell short twice, by innovating it and by not doing what they had imposed on themselves. That, he adds, was the prevailing state among them, though some stayed upright on Allah's command.",
            "bn": "বৈরাগ্য কি নিজেই নিন্দনীয় ছিল? ইবন কাসীর বলেন, আয়াতটি তাদের দুই দিক থেকে দোষ দেয়। প্রথমত, আল্লাহ যা আদেশ করেননি, তাঁর দীনে তা উদ্ভাবন করা। দ্বিতীয়ত, যা নিজেরা নিজেদের উপর বাধ্যতামূলক করেছিল আর আল্লাহর নৈকট্যের পথ বলে দাবি করেছিল, তা-ও ঠিকমতো পালন না করা। সা'দীও নিজের ভাষায় একই কথা বলেন: দুই জায়গায় তারা ঘাটতি করেছে, উদ্ভাবনে এবং নিজের উপর চাপানো জিনিস পালন না করায়। তিনি যোগ করেন, তাদের বেশিরভাগের অবস্থা এমনই ছিল, যদিও কেউ কেউ আল্লাহর আদেশের উপর অটল ছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an reads it otherwise. Taken up under duress to protect their faith, it says, the practice was not blameworthy in origin, though whoever binds himself to something, as with a vow, must keep it. Ibtada'u is used in its literal sense of inventing, not the technical sense of heresy; the blame is for failing to keep it, assigned to all on the principle that the majority takes the ruling of the whole. It then calls forbidding oneself what Allah made lawful prohibited outright, citing 5:87. This page settles none of it.",
            "bn": "মাআরিফুল কুরআনের পাঠ ভিন্ন। তার মতে, ঈমান বাঁচাতে বাধ্য হয়ে তারা এ পথ নিয়েছিল, তাই শুরুতে তা নিন্দনীয় ছিল না। তবে মানতের মতোই, কেউ কোনো কিছু নিজের উপর বাধ্যতামূলক করে নিলে তা পালন করতে হয়। ইবতাদাঊ শব্দটি এখানে আভিধানিক অর্থে, নতুন কিছু তৈরি করা। পরিভাষার বিদআত অর্থে নয়। দোষ তা রক্ষা না করার, আর বেশিরভাগ যা করে তার বিধান সবার উপর বর্তায়, এই নীতিতে দোষটা সবার নামে এসেছে। এরপর মাআরিফুল কুরআন ৫:৮৭ আয়াত দেখিয়ে বলে, আল্লাহ যা হালাল করেছেন তা নিজের উপর হারাম করা সরাসরি নিষিদ্ধ। এ লেখা এর কোনোটির পক্ষে রায় দেয় না।"
          },
          {
            "en": "Al-Qurtubi's practical point: whoever begins a good practice should keep to it. He cites Abu Umama al-Bahili's own words, not raised to the Prophet ﷺ: You introduced the night prayer of Ramadan and it was not prescribed for you; only the fast was prescribed for you. So keep up the night prayer since you have done it, and do not abandon it, for people of the Children of Israel introduced innovations Allah had not prescribed for them, seeking His pleasure by them, then did not observe them as they deserved, and Allah faulted them for abandoning them.",
            "bn": "কুরতুবী এখান থেকে একটি বাস্তব শিক্ষা টানেন: যে ভালো কোনো আমল শুরু করে, সে যেন তা ধরে রাখে। তিনি আবু উমামা বাহিলী (রাঃ)-এর কথা উদ্ধৃত করেন, যা তাঁর নিজের কথা, নবী ﷺ পর্যন্ত পৌঁছানো নয়: তোমরা রমজানের রাতের নামাজ চালু করেছ, অথচ তা তোমাদের উপর ফরজ করা হয়নি। তোমাদের উপর ফরজ করা হয়েছে শুধু রোজা। তাই যখন শুরুই করেছ, রাতের নামাজ ধরে রাখো, ছেড়ে দিয়ো না। কারণ বনী ইসরাঈলের কিছু লোক এমন কিছু নতুন আমল চালু করেছিল যা আল্লাহ তাদের উপর ফরজ করেননি। তারা এর মাধ্যমে আল্লাহর সন্তুষ্টি চেয়েছিল, তারপর যেভাবে রক্ষা করা উচিত ছিল সেভাবে রক্ষা করেনি। ফলে ছেড়ে দেওয়ার জন্য আল্লাহ তাদের দোষ দিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reward, and Many Defiant",
          "bn": "কারও প্রতিদান, অনেকের অবাধ্যতা"
        },
        "p": [
          {
            "en": "Fa-atayna alladhina amanu minhum ajrahum: so We gave those of them who believed their reward. At-Tabari says they believed in Allah and His messengers and were rewarded for seeking His pleasure; Ibn Zayd calls them those who kept that duty. As-Sa'di and al-Baghawi identify them with those who believed in the Prophet ﷺ along with their faith in 'Isa (AS), and al-Baghawi calls them the people of tenderness and mercy. Wa-kathirun minhum fasiqun: and many of them are defiantly disobedient, outside His obedience and denying the Prophet ﷺ, says al-Muyassar.",
            "bn": "ফাআতাইনাল্লাযীনা আমানূ মিনহুম আজরাহুম: তাদের মধ্যে যারা ঈমান এনেছিল, তাদের আমি প্রতিদান দিলাম। তাবারী বলেন, তারা আল্লাহ ও তাঁর রসূলদের উপর ঈমান এনেছিল, আর আল্লাহর সন্তুষ্টি খোঁজার প্রতিদান পেয়েছে। ইবন যায়দের ভাষায়, যারা সেই দায়িত্ব রক্ষা করেছিল। সা'দী ও বাগাভী বলেন, এরা তারা, যারা ঈসা (আঃ)-এর প্রতি ঈমানের সঙ্গে নবী ﷺ-এর প্রতিও ঈমান এনেছিল। বাগাভী তাদের বলেন কোমলতা ও দয়ার মানুষ। ওয়া কাসীরুম মিনহুম ফাসিকূন: আর তাদের অনেকেই অবাধ্য। মুয়াসসারের ব্যাখ্যায়, আল্লাহর আনুগত্যের বাইরে, নবী ﷺ-কে অস্বীকারকারী।"
          },
          {
            "en": "Two things need saying plainly. Nothing in the verse faults 'Isa (AS): the softness came from Allah, and what failed was what some followers added and then let lapse. And the verse divides those followers itself, some rewarded and many defiant, so it describes a past people as it describes them and licenses nothing against any living person or community. Al-Qurtubi reads it as consolation for the Prophet ﷺ: earlier peoples also persisted, so do not wonder at your own age. 57:28, with its double portion of mercy, is only pointed to here.",
            "bn": "দুটি কথা সোজাসুজি বলা দরকার। আয়াতের কোথাও ঈসা (আঃ)-এর কোনো দোষ নেই। কোমলতা এসেছিল আল্লাহর পক্ষ থেকে। ব্যর্থ হয়েছে সেটাই, যা কিছু অনুসারী নিজেরা জুড়ে দিয়েছিল, তারপর ছেড়ে দিয়েছিল। আর অনুসারীদের আয়াত নিজেই ভাগ করে দিয়েছে: কেউ প্রতিদান পেয়েছে, অনেকে অবাধ্য। অতীতের এক জনগোষ্ঠীর কথা আয়াতটি যেভাবে বলেছে সেভাবেই বলে, এতে আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি নেই। কুরতুবী একে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে পড়েন: আগের জাতিগুলোও অবিশ্বাসে অটল ছিল, তাই নিজের যুগের মানুষ অটল থাকলে অবাক হবেন না। পরের আয়াত ৫৭:২৮, দ্বিগুণ রহমতের প্রতিশ্রুতিসহ, এখানে শুধু ইঙ্গিতে রইল।"
          }
        ]
      }
    ]
  },
  "57:28": {
    "sections": [
      {
        "h": {
          "en": "Believers Told to Believe",
          "bn": "ঈমানদারকে ঈমানের ডাক"
        },
        "p": [
          {
            "en": "The verse comes straight after 57:27, which ends on the followers of 'Isa (AS): We gave the ones who believed among them their reward, but many of them are defiantly disobedient. Then the address turns: ya ayyuha lladhina amanu, O you who have believed, be mindful of Allah and believe in His Messenger. Two commands, then three promises: a double portion of His mercy, a light to walk by, and forgiveness.",
            "bn": "আয়াতটি আসে ৫৭:২৭-এর ঠিক পরে। সে আয়াত শেষ হয়েছে ঈসা (আঃ)-এর অনুসারীদের কথায়: তাদের মধ্যে যারা ঈমান এনেছিল, তাদের প্রতিদান আমি দিয়েছি, কিন্তু তাদের অনেকেই পাপাচারী। এবার সম্বোধন ঘুরে যায়: ইয়া আইয়ুহাল্লাযীনা আমানূ, হে ঈমানদারগণ, আল্লাহকে ভয় করো আর তাঁর রসূলের প্রতি ঈমান আনো। দুটি আদেশ, তারপর তিনটি প্রতিশ্রুতি: তাঁর রহমতের দ্বিগুণ অংশ, পথ চলার আলো, আর মাগফিরাত।"
          },
          {
            "en": "Notice the oddity of the command. People already called believers are told to believe. The commentators read this in different ways, and the difference decides who is being spoken to. Al-Muyassar keeps to the plain sense: obey Allah's commands, avoid what He forbids, and believe in His Messenger; the light, in its wording, is a light that guides you.",
            "bn": "আদেশটির অদ্ভুত দিকটা লক্ষ করুন। যাদের আগেই ঈমানদার বলে ডাকা হয়েছে, তাদেরই বলা হচ্ছে ঈমান আনো। তাফসীরকারেরা এর ব্যাখ্যা দেন ভিন্ন ভিন্নভাবে, আর সেই ভিন্নতাই ঠিক করে দেয় এখানে কাকে ডাকা হচ্ছে। মুয়াসসার থাকে সরল অর্থে: আল্লাহর আদেশ মানো, তাঁর নিষেধ থেকে দূরে থাকো, আর তাঁর রসূলের প্রতি ঈমান আনো। তার ভাষায় আলোটি এমন, যা দিয়ে পথ পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Faith, Then the Final Messenger",
          "bn": "আগের ঈমান, তারপর শেষ রসূল"
        },
        "p": [
          {
            "en": "At-Tabari opens with the first reading. You who believed in Allah and His messengers from the people of the two Books, the Torah and the Injil: fear Allah by obeying Him and avoiding disobedience, and believe in His Messenger Muhammad ﷺ. He supports it from Ibn 'Abbas and from ad-Dahhak, each saying: those who believed from among the People of the Book. Ibn Kathir adds that 'Utba ibn Abi Hakim and others agreed with Ibn 'Abbas, and that it is Ibn Jarir's choice.",
            "bn": "তাবারী শুরু করেন প্রথম পাঠ দিয়ে। দুই কিতাব, তাওরাত ও ইঞ্জীলের অনুসারীদের মধ্যে যারা আল্লাহ ও তাঁর রসূলদের প্রতি ঈমান এনেছ, তাঁর আনুগত্য করে আর নাফরমানি ছেড়ে আল্লাহকে ভয় করো, আর তাঁর রসূল মুহাম্মাদ ﷺ-এর প্রতি ঈমান আনো। এর সমর্থনে তিনি আনেন ইবন আব্বাস (রাঃ) ও দাহহাকের কথা। দুজনেই বলেন: আহলে কিতাবের মধ্যে যারা ঈমান এনেছিল। ইবন কাসীর যোগ করেন, উতবা ইবন আবী হাকীম ও আরও কয়েকজন এ ব্যাখ্যায় ইবন আব্বাস (রাঃ)-এর সঙ্গে একমত, আর ইবন জারীর তাবারী এটাকেই গ্রহণ করেছেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi read it the same way. Al-Qurtubi glosses the opening words as you who believed in Musa and 'Isa (AS), and the Messenger as Muhammad ﷺ. Al-Baghawi says plainly that the address is to the people of the two Books, the Jews and the Christians, and reads the command as: fear Allah concerning Muhammad ﷺ. On this reading the verse picks up where 57:27 left off, with those among the followers of 'Isa (AS) who believed, and shows them the next step.",
            "bn": "কুরতুবী ও বাগাভীও একইভাবে পড়েন। কুরতুবী শুরুর শব্দগুলোর ব্যাখ্যা দেন এভাবে: তোমরা যারা মূসা ও ঈসা (আঃ)-এর প্রতি ঈমান এনেছ। আর রসূল মানে মুহাম্মাদ ﷺ। বাগাভী সোজাসুজি বলেন, সম্বোধন দুই কিতাবের অনুসারীদের প্রতি, ইহুদি ও খ্রিস্টানদের প্রতি। আদেশটিকে তিনি পড়েন এভাবে: মুহাম্মাদ ﷺ-এর ব্যাপারে আল্লাহকে ভয় করো। এ পাঠে আয়াতটি ঠিক সেখান থেকে শুরু করে, যেখানে ৫৭:২৭ থেমেছিল। ঈসা (আঃ)-এর অনুসারীদের মধ্যে যারা ঈমান এনেছিল, তাদের সামনে আয়াত দেখিয়ে দেয় পরের ধাপ।"
          },
          {
            "en": "Ma'arif al-Qur'an notices the oddity and explains it. As a rule, it says, the Qur'an uses this vocative for Muslims and calls Jews and Christians ahl al-kitab, the People of the Book. Here it departs from the rule on purpose: belief in 'Isa (AS), rightly understood, requires belief in the Last Prophet ﷺ, and those who take that step deserve the name.",
            "bn": "মাআরিফুল কুরআন এই অদ্ভুত দিকটি লক্ষ করে তার ব্যাখ্যাও দেয়। তার কথা, সাধারণ নিয়মে কুরআন এই সম্বোধন ব্যবহার করে মুসলিমদের জন্য, আর ইহুদি ও খ্রিস্টানদের ডাকে আহলুল কিতাব নামে। এখানে কুরআন জেনেশুনেই নিয়মটি ভেঙেছে। ঈসা (আঃ)-এর প্রতি ঈমানের সঠিক দাবিই হলো শেষ নবী ﷺ-এর প্রতি ঈমান আনা, আর যারা সে পদক্ষেপ নেয়, তারাই এ নামের যোগ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boast, and Another Reading",
          "bn": "এক অহংকার, আরেক পাঠ"
        },
        "p": [
          {
            "en": "Ibn Kathir records a second reading from Sa'id ibn Jubayr. When the People of the Book boasted that they would be given their reward twice, Allah sent down this verse concerning this community: O you who have believed, fear Allah and believe in His Messenger, He will give you a double portion of His mercy. In Ibn Kathir's wording of it, kiflayn means two-fold, and Allah gave them more besides: a light, meaning guidance that lets one see out of blindness and ignorance, and forgiveness.",
            "bn": "ইবন কাসীর দ্বিতীয় একটি পাঠ উল্লেখ করেন সাঈদ ইবন জুবায়রের সূত্রে। আহলে কিতাব যখন গর্ব করল যে তাদের প্রতিদান দুবার দেওয়া হবে, তখন আল্লাহ এ উম্মতের ব্যাপারে এ আয়াত নাযিল করলেন: হে ঈমানদারগণ, আল্লাহকে ভয় করো আর তাঁর রসূলের প্রতি ঈমান আনো, তিনি তোমাদের তাঁর রহমতের দ্বিগুণ অংশ দেবেন। ইবন কাসীরের ভাষ্যে কিফলাইন মানে দ্বিগুণ। আর আল্লাহ তাদের বাড়তি দিলেন আলো, অর্থাৎ এমন হিদায়াত যা দিয়ে অন্ধত্ব ও অজ্ঞতা থেকে বেরিয়ে দেখা যায়, আর দিলেন মাগফিরাত।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give a boast after 28:54 as the occasion, with the words it is said. In al-Qurtubi it is the believers of the Book who boast; in al-Baghawi's telling, those of the People of the Book who had not believed heard 28:54 and said to the Muslims: whoever of us believes in your Book has his reward twice, and whoever does not has a reward like yours, so what is your advantage over us? At-Tabari carries a longer report of it from Sa'id through his own chain only; it is mentioned here, not retold.",
            "bn": "কুরতুবী ও বাগাভী 'বলা হয়' শব্দে উপলক্ষ হিসেবে আনেন ২৮:৫৪-এর পরের এক অহংকার। কুরতুবীর বর্ণনায় গর্ব করেছিল আহলে কিতাবের ঈমানদাররা। আর বাগাভীর বর্ণনায় আহলে কিতাবের মধ্যে যারা ঈমান আনেনি, তারা ২৮:৫৪ শুনে মুসলিমদের বলল: আমাদের মধ্যে যে তোমাদের কিতাবে ঈমান আনে, সে প্রতিদান পায় দুবার। আর যে আনে না, সে পায় তোমাদের সমান প্রতিদান। তাহলে আমাদের উপর তোমাদের শ্রেষ্ঠত্ব কোথায়? তাবারী সাঈদ থেকে এর আরও দীর্ঘ একটি বর্ণনা আনেন, শুধু নিজের সনদে। তাই এখানে সেটির কেবল উল্লেখ, পুনর্বর্ণনা নয়।"
          },
          {
            "en": "As-Sa'di holds both open. The address may be to the People of the Book who believed in Musa and 'Isa (AS), telling them to act on what their faith requires. Or the command may be general, taking in the People of the Book and others, and this, he says, is the apparent sense. The sources name each side; this article settles none of them.",
            "bn": "সা'দী দুটো সম্ভাবনাই খোলা রাখেন। হতে পারে সম্বোধন সেই আহলে কিতাবের প্রতি, যারা মূসা ও ঈসা (আঃ)-এর প্রতি ঈমান এনেছিল। তাদের বলা হচ্ছে, নিজেদের ঈমানের দাবি অনুযায়ী আমল করো। আবার হতে পারে আদেশটি সবার জন্য, আহলে কিতাব ও অন্যরা সবাই এর ভেতরে। তাঁর মতে এটাই বাহ্যিক অর্থ। সূত্রগুলো প্রতিটি পক্ষের নাম দেয়। এ প্রবন্ধ কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rider's Wrapped Cloth",
          "bn": "সওয়ারির পেছনের কাপড়"
        },
        "p": [
          {
            "en": "Kiflayn is the dual of kifl. At-Tabari gives its meaning as a share, then its root: the thing a rider wraps around himself that holds him and keeps him from falling. So, he says, this share protects you from punishment as the kifl protects the rider from a fall. Al-Qurtubi defines kifl as a share and gives the same root from Ibn Jurayj.",
            "bn": "কিফলাইন শব্দটি কিফলের দ্বিবচন। তাবারী এর অর্থ বলেন অংশ, তারপর বলেন মূল: সওয়ারি নিজের গায়ে যা জড়িয়ে নেয়, যা তাকে ধরে রাখে আর পড়ে যাওয়া থেকে বাঁচায়। তাই তাঁর কথায়, সওয়ারিকে যেমন কিফল পড়ে যাওয়া থেকে রক্ষা করে, তেমনি এই অংশ তোমাদের আযাব থেকে রক্ষা করবে। কুরতুবী কিফলের অর্থ বলেন অংশ, আর মূলের একই ব্যাখ্যা আনেন ইবন জুরাইজ থেকে।"
          },
          {
            "en": "Al-Qurtubi then cites al-Azhari: the cloth that a man riding behind on a camel wraps around the hump so as not to fall. From this al-Qurtubi draws the reading: He will give you two shares that guard you from the ruin of sins, as the kifl guards the rider. The reward is not only a payment at the end; it is something that holds the rider in his seat along the way.",
            "bn": "এরপর কুরতুবী আযহারীর ব্যাখ্যা আনেন: উটের পিঠে পেছনে বসা আরোহী পড়ে না যাওয়ার জন্য কুঁজের উপর যে কাপড় জড়িয়ে নেয়। এখান থেকে কুরতুবী অর্থটি টানেন: তিনি তোমাদের এমন দুটি অংশ দেবেন, যা তোমাদের গুনাহের ধ্বংস থেকে রক্ষা করবে, যেভাবে কিফল আরোহীকে রক্ষা করে। প্রতিদান শুধু শেষে দেওয়া পাওনা নয়। পথ চলার সময়ও এটি আরোহীকে তার জায়গায় ধরে রাখে।"
          },
          {
            "en": "Others give the plain sense. Ibn 'Abbas, in at-Tabari's chains, says two rewards, and in one chain two-fold; Mujahid also says two-fold. Abu Musa al-Ash'ari, in a saying at-Tabari carries by his own chain, says kiflayn means two-fold of reward in the language of Abyssinia; al-Qurtubi relays the same. Ibn Zayd, in at-Tabari and al-Qurtubi, takes the two as the reward of this world and the reward of the next.",
            "bn": "অন্যরা দেন সরল অর্থ। তাবারীর সনদে ইবন আব্বাস (রাঃ) বলেন দুটি প্রতিদান, আর এক সনদে বলেন দ্বিগুণ। মুজাহিদও বলেন দ্বিগুণ। আবু মূসা আশআরী (রাঃ)-এর একটি উক্তি তাবারী নিজের সনদে আনেন: হাবশার ভাষায় কিফলাইন মানে প্রতিদানের দ্বিগুণ। কুরতুবীও একই কথা উল্লেখ করেন। তাবারী ও কুরতুবী দুজনেই ইবন যায়দের কথা আনেন: দুটি অংশ মানে দুনিয়ার প্রতিদান আর আখিরাতের প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Shares for What",
          "bn": "দুটি অংশ কীসের বিনিময়ে"
        },
        "p": [
          {
            "en": "On the first reading, the two shares match two acts of faith. At-Tabari: one for belief in 'Isa (AS) and the prophets before, then one for belief in Muhammad ﷺ when he was sent. Ma'arif al-Qur'an explains why this is a gift: on its account, deeds done under an earlier law would otherwise be lost, and the verse shows that on accepting Islam they are restored, so the reward is doubled.",
            "bn": "প্রথম পাঠে দুটি অংশ দুটি ঈমানের সঙ্গে মেলে। তাবারীর ভাষায়: একটি অংশ ঈসা (আঃ) ও আগের নবীদের প্রতি ঈমানের জন্য, আরেকটি মুহাম্মাদ ﷺ নবী হয়ে আসার পর তাঁর প্রতি ঈমানের জন্য। মাআরিফুল কুরআন ব্যাখ্যা করে কেন এটা দান। তার বক্তব্য, আগের শরীয়তের অধীনে করা আমল নইলে নষ্ট হয়ে যেত। আয়াতটি দেখায়, ইসলাম গ্রহণ করলে সেগুলো ফিরে আসে, তাই প্রতিদান হয় দ্বিগুণ।"
          },
          {
            "en": "As-Sa'di, reading the command as general, offers three ways to count. A reward for faith and a reward for mindfulness; or a reward for doing what is commanded and a reward for leaving what is forbidden; or the dual meaning giving again and again, one time after another. Before listing them he adds a line that sets the measure aside: two portions whose description and size no one knows but Allah.",
            "bn": "সা'দী আদেশটিকে সবার জন্য ধরে নিয়ে হিসাবের তিনটি পথ দেখান। একটি প্রতিদান ঈমানের জন্য, আরেকটি তাকওয়ার জন্য। অথবা একটি আদেশ পালনের জন্য, আরেকটি নিষেধ থেকে বিরত থাকার জন্য। অথবা দ্বিবচন দিয়ে বোঝানো হয়েছে বারবার দেওয়া, একবারের পর আরেকবার। তালিকার আগে তিনি এমন একটি কথা জুড়ে দেন, যা মাপজোখের প্রশ্নটাই সরিয়ে রাখে: এ দুটি অংশের বিবরণ আর পরিমাণ আল্লাহ ছাড়া কেউ জানে না।"
          },
          {
            "en": "Al-Qurtubi records that some scholars argued from this verse that a good deed earns only one like it unless it gathers several kinds of good, and he rejects this as a corrupt reading against 6:160. At-Tabari also relays a saying of ash-Sha'bi on people's stations on the Day, and a report about 'Umar asking a rabbi the size of a kifl. Neither is from the Prophet ﷺ, and nothing here is built on them.",
            "bn": "কুরতুবী জানান, কিছু আলেম এ আয়াত থেকে যুক্তি দিয়েছিলেন যে একটি নেক আমলের প্রতিদান একটিই, যদি না তাতে কয়েক ধরনের নেকি একত্র হয়। কুরতুবী একে ৬:১৬০-এর বিপরীত এক ভ্রান্ত ব্যাখ্যা বলে প্রত্যাখ্যান করেন। তাবারী আরও আনেন কিয়ামতের দিন মানুষের অবস্থান নিয়ে শা'বীর একটি উক্তি, আর কিফলের পরিমাণ জানতে উমর (রাঃ)-এর এক ইহুদি আলেমকে প্রশ্ন করার একটি বর্ণনা। কোনোটিই নবী ﷺ-এর কথা নয়, আর এখানে এগুলোর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hired After the Afternoon Prayer",
          "bn": "আসরের পরে কাজে নেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari says that a sound report from the Prophet ﷺ agrees with his reading, and gives Abu Musa's hadith of the three who receive their reward twice, the first being, in his wording, a man who believed in the first Book and the last. That hadith is quoted in full in the article on 28:54. Both he and Ibn Kathir also bring Ibn 'Umar's parable of the hired workers. Ibn Kathir says al-Bukhari alone recorded it, through Nafi'.",
            "bn": "তাবারী বলেন, তাঁর ব্যাখ্যার পক্ষে নবী ﷺ থেকে একটি সহীহ বর্ণনা আছে। তিনি আনেন আবু মূসা (রাঃ)-এর হাদীস, যেখানে তিনজনের প্রতিদান দুবার দেওয়ার কথা আছে, আর তাঁর ভাষ্যে তাদের প্রথমজন সেই ব্যক্তি, যে প্রথম কিতাব ও শেষ কিতাব দুটোতেই ঈমান এনেছে। হাদীসটি ২৮:৫৪ আয়াতের প্রবন্ধে পুরোটা উদ্ধৃত হয়েছে। তাবারী ও ইবন কাসীর দুজনেই ইবন উমর (রাঃ)-এর মজুর নিয়োগের দৃষ্টান্তটিও আনেন। ইবন কাসীর বলেন, নাফি'র সূত্রে এটি শুধু বুখারীই বর্ণনা করেছেন।"
          },
          {
            "en": "In al-Bukhari's wording (Sahih al-Bukhari 2268), Ibn 'Umar narrates: The Prophet (ﷺ) said, \"Your example and the example of the people of the two Scriptures (i.e. Jews and Christians) is like the example of a man who employed some laborers and asked them, 'Who will work for me from morning till midday for one Qirat?' The Jews accepted and carried out the work. He then asked, Who will work for me from midday up to the `Asr prayer for one Qirat?' The Christians accepted and fulfilled the work.",
            "bn": "বুখারীর ভাষ্যে (সহীহ বুখারী ২২৬৮) ইবন উমর (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: তোমাদের আর দুই কিতাবের অনুসারীদের দৃষ্টান্ত সেই লোকের মতো, যে কয়েকজন মজুর ভাড়া করল। সে বলল, কে আমার জন্য সকাল থেকে দুপুর পর্যন্ত একটি কীরাতের বিনিময়ে কাজ করবে? ইহুদিরা কাজটি করল। তারপর বলল, কে আমার জন্য দুপুর থেকে আসরের নামায পর্যন্ত এক কীরাতের বিনিময়ে কাজ করবে? খ্রিস্টানরা কাজটি করল।"
          },
          {
            "en": "He then said, 'Who will work for me from the `Asr till sunset for two Qirats?' You, Muslims have accepted the offer. The Jews and the Christians got angry and said, 'Why should we work more and get lesser wages?' (Allah) said, 'Have I withheld part of your right?' They replied in the negative. He said, 'It is My Blessing, I bestow upon whomever I wish.' Ibn Kathir says this supports the reading that the double portion is for this community.",
            "bn": "তারপর বলল, কে আমার জন্য আসর থেকে সূর্যাস্ত পর্যন্ত দুই কীরাতের বিনিময়ে কাজ করবে? তোমরাই সেই লোক। ইহুদি ও খ্রিস্টানরা রেগে গেল, বলল: আমাদের কী হলো, কাজ বেশি করলাম অথচ পারিশ্রমিক কম? তিনি বললেন, আমি কি তোমাদের প্রাপ্য থেকে কিছু কমিয়েছি? তারা বলল, না। তিনি বললেন, এটা আমার অনুগ্রহ, যাকে ইচ্ছা তাকে দিই। (আমাদের অনুবাদ) ইবন কাসীর বলেন, এ হাদীস সেই পাঠকে সমর্থন করে, যার মতে দ্বিগুণ অংশ এ উম্মতের জন্য।"
          },
          {
            "en": "Ibn Kathir also gives Abu Musa's version of the parable from al-Bukhari (Sahih al-Bukhari 558), in which the earlier workers give up their wage and the last group receives the pay of both. At-Tabari adds, by his own chain, a report from Abu Umama on the Farewell sermon about the reward of those of the two Books who accept Islam; he gives it no grading, and it is only mentioned here. The parable does not name this verse; the commentators place it here.",
            "bn": "ইবন কাসীর বুখারী থেকে (সহীহ বুখারী ৫৫৮) এ দৃষ্টান্তের আবু মূসা (রাঃ)-বর্ণিত রূপটিও আনেন, যেখানে আগের মজুররা পারিশ্রমিক ছেড়ে চলে যায়, আর শেষ দলটি দুই দলেরই মজুরি পায়। তাবারী নিজের সনদে আবু উমামা (রাঃ)-এর একটি বর্ণনা যোগ করেন। এটি বিদায় হজ্জের খুতবা থেকে, দুই কিতাবের অনুসারীদের মধ্যে যারা ইসলাম গ্রহণ করে তাদের প্রতিদান নিয়ে। তিনি এর কোনো মান উল্লেখ করেননি, তাই এখানে কেবল উল্লেখ করা হলো। দৃষ্টান্তটিতে এ আয়াতের নাম নেই। তাফসীরকারেরাই একে আয়াতের পাশে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Carried on Foot",
          "bn": "যে আলো নিয়ে হাঁটা যায়"
        },
        "p": [
          {
            "en": "Wa-yaj'al lakum nuran tamshuna bihi: and He will make for you a light by which you walk. At-Tabari says the interpreters differed over what the light is. Some said the Qur'an: Ibn 'Abbas, in one chain, says al-Furqan and their following of the Prophet ﷺ, and in another simply the Qur'an. Others said guidance: Mujahid says, by which you walk means guidance.",
            "bn": "ওয়া ইয়াজ'আল লাকুম নূরান তামশূনা বিহী: আর তিনি তোমাদের জন্য এমন আলো দেবেন, যা নিয়ে তোমরা পথ চলবে। তাবারী বলেন, এ আলো কী, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কেউ বলেছেন কুরআন। ইবন আব্বাস (রাঃ) একটি সনদে বলেন, ফুরকান আর নবী ﷺ-এর অনুসরণ। আরেক সনদে বলেন শুধু কুরআন। অন্যরা বলেছেন হিদায়াত। মুজাহিদের কথা, যা নিয়ে তোমরা চলবে মানে হিদায়াত।"
          },
          {
            "en": "At-Tabari's own preference joins the two. Allah promised these people a light to walk by, and the Qur'an together with following the Messenger ﷺ is light and guidance for whoever believes in both, because whoever believes in that has been guided. As-Sa'di reads it close to this: He gives you knowledge, guidance and a light by which you walk in the darknesses of ignorance. Al-Baghawi glosses Mujahid's guidance as a clear road in the religion that you are guided by.",
            "bn": "তাবারীর নিজের পছন্দ দুটোকে মিলিয়ে দেয়। আল্লাহ এদের প্রতিশ্রুতি দিয়েছেন পথ চলার আলোর। আর কুরআন ও রসূল ﷺ-এর অনুসরণ, দুটো মিলে যে এ দুটিতে ঈমান আনে তার জন্য আলো ও হিদায়াত, কারণ যে এতে ঈমান আনল, সে পথ পেয়ে গেল। সা'দীর পাঠও কাছাকাছি: তিনি তোমাদের দেবেন জ্ঞান, হিদায়াত আর এমন আলো, যা নিয়ে তোমরা অজ্ঞতার অন্ধকারে পথ চলবে। বাগাভী মুজাহিদের হিদায়াতের ব্যাখ্যা দেন এভাবে: দ্বীনের এমন স্পষ্ট পথ, যা ধরে তোমরা সঠিক দিশা পাবে।"
          },
          {
            "en": "A third reading places the light on the Day itself. Al-Baghawi gives it from Ibn 'Abbas and Muqatil: the light is on the Sirat, and he cites 66:8, their light running before them. Al-Qurtubi gives it with the words it is said: a brightness by which you walk on the Sirat in the next life. Then the third promise: wa-yaghfir lakum. At-Tabari explains it as: He passes over your sins and covers them for you.",
            "bn": "তৃতীয় এক পাঠ আলোটিকে রাখে কিয়ামতের দিনে। বাগাভী এটি আনেন ইবন আব্বাস (রাঃ) ও মুকাতিল থেকে: আলোটি সিরাতের উপর। তিনি উদ্ধৃত করেন ৬৬:৮, যেখানে তাদের আলো তাদের সামনে ছুটে চলে। কুরতুবী 'বলা হয়' শব্দে এটি আনেন: এমন দীপ্তি, যা নিয়ে তোমরা আখিরাতে সিরাতের উপর দিয়ে চলবে। তারপর তৃতীয় প্রতিশ্রুতি: ওয়া ইয়াগফির লাকুম। তাবারী এর ব্যাখ্যা দেন: তিনি তোমাদের গুনাহ মাফ করে দেবেন আর সেগুলো ঢেকে রাখবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Bounty Held in His Hand",
          "bn": "অনুগ্রহ তাঁরই হাতে"
        },
        "p": [
          {
            "en": "The next verse, 57:29, gives the purpose: so that the People of the Book may know they have no power over any of Allah's bounty, and that the bounty is in His hand, given to whom He wills. That is where the double portion is answered, and it is left for its own place. Ibn Kathir compares the present verse with 8:29, where mindfulness of Allah brings a criterion, the wiping out of misdeeds and forgiveness.",
            "bn": "পরের আয়াত ৫৭:২৯ উদ্দেশ্যটি জানায়: যাতে আহলে কিতাব জানে, আল্লাহর অনুগ্রহের কোনো কিছুর উপরই তাদের ক্ষমতা নেই, আর অনুগ্রহ তাঁরই হাতে, যাকে ইচ্ছা তাকে দেন। দ্বিগুণ অংশের জবাব সেখানেই, আর সে আলোচনা তার নিজের জায়গার জন্য রইল। ইবন কাসীর এ আয়াতকে তুলনা করেন ৮:২৯-এর সঙ্গে, যেখানে আল্লাহকে ভয় করলে পাওয়া যায় সত্য-মিথ্যা পার্থক্যের মানদণ্ড, মন্দ কাজের কাফফারা আর মাগফিরাত।"
          },
          {
            "en": "This needs saying plainly. The verse and the parable name the People of the Book, and the commentators report a boast made by some of them. The verse describes what it describes, in its time, and licenses nothing against any living person or community, Jewish, Christian or other. Its subject is Allah's bounty and those who answer His call, and the parable's last word is not a charge against anyone but a statement about the Giver.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ও দৃষ্টান্তে আহলে কিতাবের নাম আছে, আর তাফসীরকারেরা তাদের কিছু লোকের একটি অহংকারের কথা জানান। আয়াতটি তার সময়ে যা ঘটেছে, শুধু সেটুকুরই বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি, খ্রিস্টান বা অন্য কারও বিরুদ্ধে, এটি কোনো কিছুর অনুমতি দেয় না। এর বিষয় আল্লাহর অনুগ্রহ আর যারা তাঁর ডাকে সাড়া দেয় তারা। আর দৃষ্টান্তের শেষ কথাটি কারও বিরুদ্ধে অভিযোগ নয়, দাতার পরিচয়।"
          },
          {
            "en": "Whichever side one takes on the address, the shape of the verse holds. Those who already believe are asked to keep their mindfulness and to believe in the Messenger as a living act, not a past one. The return is not counted like a wage: a share that holds one steady, a light for the road, and sins covered over. The verse closes on the two names that make the promise credible: Forgiving, Merciful.",
            "bn": "সম্বোধন নিয়ে যে পক্ষই নেওয়া হোক, আয়াতের গড়ন একই থাকে। যারা আগে থেকেই ঈমান এনেছে, তাদের বলা হচ্ছে তাকওয়া ধরে রাখতে, আর রসূলের প্রতি ঈমানকে অতীতের ঘটনা নয়, জীবন্ত কাজ হিসেবে রাখতে। এর প্রতিদান মজুরির মতো গোনা হয় না। এমন অংশ যা মানুষকে স্থির রাখে, পথের জন্য আলো, আর ঢেকে দেওয়া গুনাহ। আয়াত শেষ হয় সেই দুটি নামে, যা প্রতিশ্রুতিটিকে বিশ্বাসযোগ্য করে: গাফূর, রাহীম।"
          }
        ]
      }
    ]
  },
  "57:29": {
    "sections": [
      {
        "h": {
          "en": "The Reason Behind the Promise",
          "bn": "প্রতিশ্রুতির পেছনের কারণ"
        },
        "p": [
          {
            "en": "57:28 promised three things to those who are mindful of Allah and believe in His Messenger: a double share of His mercy, a light to walk by, and forgiveness. The reflection on 57:28 opens each of them. This verse does not add a fourth gift. It begins with a small word of purpose, li, so that, and tells us why the promise was made. Two truths are to be known: that the People of the Book have no power over any of Allah's bounty, and that the bounty is in His hand.",
            "bn": "যারা আল্লাহকে ভয় করে আর তাঁর রাসূলের প্রতি ঈমান আনে, ৫৭:২৮ তাদের তিনটি জিনিসের প্রতিশ্রুতি দিয়েছিল: তাঁর রহমতের দ্বিগুণ অংশ, পথ চলার আলো, আর মাগফিরাত। প্রতিটির আলোচনা আছে ৫৭:২৮-এর প্রবন্ধে। এ আয়াত চতুর্থ কোনো দান যোগ করে না। এর শুরু উদ্দেশ্য বোঝানো ছোট্ট এক শব্দে, লি, অর্থাৎ যাতে। প্রতিশ্রুতিটি কেন দেওয়া হলো, আয়াত তা-ই জানায়। জানার বিষয় দুটি: আল্লাহর অনুগ্রহের কোনো কিছুর উপর আহলে কিতাবের ক্ষমতা নেই, আর অনুগ্রহ তাঁরই হাতে।"
          },
          {
            "en": "What does the so that hang on? The commentaries supply the link in slightly different ways. At-Tabari: your Lord does this for you so that the People of the Book may know. Al-Muyassar: Allah gave you all of that, so that they may know. As-Sa'di puts the weight on the telling: We have made Our bounty clear to you so that they may have this knowledge. At-Tabari also says whom the verse speaks to: believers in Allah and in Muhammad ﷺ from among the People of the Book. On his reading, some of the very people it names are being honoured.",
            "bn": "এই 'যাতে' কীসের সঙ্গে জোড়া? তাফসীরগুলো সংযোগটা দেখায় একটু ভিন্ন ভিন্নভাবে। তাবারী বলেন, তোমাদের রব তোমাদের জন্য এটা করছেন, যাতে আহলে কিতাব জানতে পারে। মুয়াসসারের কথা, আল্লাহ তোমাদের এ সবকিছু দিয়েছেন, যাতে তারা জানে। সা'দী জোর দেন জানানোর উপর: আমার অনুগ্রহ তোমাদের কাছে স্পষ্ট করে দিলাম, যাতে তাদের এই জ্ঞান হয়। কথাটা কাদের বলা হচ্ছে, তাবারী তা-ও বলেন: আহলে কিতাবের মধ্যে যারা আল্লাহ ও মুহাম্মাদ ﷺ-এর প্রতি ঈমান এনেছে। তাঁর পাঠে তাই আয়াতে যাদের নাম আছে, তাদেরই একদল এখানে সম্মান পাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A 'Not' That Strengthens",
          "bn": "যে 'না' জোর বাড়ায়"
        },
        "p": [
          {
            "en": "Taken letter by letter, li-alla ya'lama looks like so that they may not know. The commentaries that stop on it here all read the opposite: so that they may know. Al-Qurtubi cites two grammarians. Al-Akhfash calls the la a sila, an added connecting particle that gives emphasis; al-Farra' says it is added in any speech that a denial has entered. Al-Baghawi also calls it a sila. Ma'arif al-Qur'an says the particle is redundant in grammar only, and that its work is to emphasise the expression.",
            "bn": "অক্ষর ধরে পড়লে লিআল্লা ইয়া'লামা-র মানে দাঁড়ায়, যাতে তারা না জানে। কিন্তু যে তাফসীরগুলো এখানে শব্দটি নিয়ে কথা বলে, সবাই পড়ে উল্টোটা: যাতে তারা জানে। কুরতুবী দুজন ব্যাকরণবিদের কথা আনেন। আখফাশ বলেন, এই 'লা' একটি সিলা, অর্থাৎ বাড়তি এক সংযোগ-শব্দ, যা কথায় জোর আনে। ফাররা বলেন, যে কথায় কোনো অস্বীকৃতি ঢুকেছে, সেখানে এমন 'লা' যোগ হয়। বাগাভীও একে সিলা বলেন। মাআরিফুল কুরআনের কথা, শব্দটি বাড়তি কেবল ব্যাকরণের হিসাবে, এর কাজ হলো বক্তব্যে জোর দেওয়া।"
          },
          {
            "en": "At-Tabari gives the rule behind this. The Arabs use la as a sila in speech that has an unspoken denial at its beginning or its end. He lists 7:12, what kept you from prostrating, where the Arabic has the same extra la, then 6:109 and 21:95. Ibn Kathir repeats the rule and the three verses from him. Two of the three are debated in their own places, and at 21:95 at-Tabari himself prefers to keep the la as a real denial; the reflections on 6:109 and 21:95 set out the sides.",
            "bn": "এর পেছনের নিয়মটি বলেন তাবারী। যে কথার শুরুতে বা শেষে এমন অস্বীকৃতি থাকে যা মুখে স্পষ্ট করে বলা হয়নি, আরবরা সেখানে 'লা'-কে সিলা হিসেবে ব্যবহার করে। উদাহরণ হিসেবে তিনি আনেন ৭:১২, কীসে তোমাকে সিজদা করতে বাধা দিল, যেখানে আরবিতে একই বাড়তি 'লা' আছে। তারপর ৬:১০৯ আর ২১:৯৫। ইবন কাসীর তাঁর কাছ থেকেই নিয়মটি ও আয়াত তিনটি তুলে দেন। এর দুটি নিয়ে নিজ নিজ জায়গায় মতভেদ আছে। ২১:৯৫-এ তাবারী নিজেই 'লা'-কে সত্যিকারের অস্বীকৃতি ধরাকে প্রাধান্য দেন। পক্ষগুলোর কথা আছে ৬:১০৯ ও ২১:৯৫-এর প্রবন্ধে।"
          },
          {
            "en": "A few words later comes a second la, in alla yaqdiruna, and this one does deny. Al-Qurtubi unfolds it as annahum la yaqdiruna, that they have no power, and compares 20:89, where the calf's worshippers are asked whether they do not see that it returns no word to them. So one short sentence holds two of these particles, the first adding force and the second saying no. Someone who stopped at the letters would walk away with the reverse of what was said.",
            "bn": "কয়েক শব্দ পরেই আসে দ্বিতীয় 'লা', আল্লা ইয়াকদিরূনা-র ভেতরে, আর এটি সত্যিই 'না' বলে। কুরতুবী একে খুলে বলেন আন্নাহুম লা ইয়াকদিরূনা, অর্থাৎ তাদের কোনো ক্ষমতা নেই। তুলনা টানেন ২০:৮৯-এর সঙ্গে, যেখানে বাছুরপূজারিদের প্রশ্ন করা হয়, তারা কি দেখে না যে সেটা তাদের কোনো কথার জবাব দেয় না? ছোট একটি বাক্যে তাই এমন শব্দ দুটি। প্রথমটি জোর বাড়ায়, দ্বিতীয়টি নাকচ করে। শুধু অক্ষরে থেমে গেলে পাঠক ফিরত ঠিক উল্টো অর্থ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Were to Learn This",
          "bn": "কথাটা যাদের জানার ছিল"
        },
        "p": [
          {
            "en": "Who are the People of the Book here? At-Tabari describes people who held that Allah had favoured them above all creation, and who envied the believers when 57:28 came down; so Allah let them know that He had given the community of Muhammad ﷺ an honour He had not given them. Al-Muyassar and al-Baghawi narrow the phrase to those among them who did not believe in him. From Ibn 'Abbas (RA), at-Tabari brings a brief gloss by two chains, those who listen in, and leaves it without comment.",
            "bn": "এখানে আহলে কিতাব বলতে কারা? তাবারী এমন মানুষের কথা বলেন, যারা মনে করত আল্লাহ তাদের গোটা সৃষ্টির উপর মর্যাদা দিয়েছেন, আর ৫৭:২৮ নাযিল হলে যারা মুমিনদের হিংসা করেছিল। তাই আল্লাহ তাদের জানিয়ে দিলেন, মুহাম্মাদ ﷺ-এর উম্মতকে তিনি এমন মর্যাদা দিয়েছেন, যা তাদের দেননি। মুয়াসসার ও বাগাভীর মতে কথাটা আহলে কিতাবের শুধু সেই মানুষদের নিয়ে, যারা নবী ﷺ-এর প্রতি ঈমান আনেনি। ইবন আব্বাস (রাঃ) থেকে তাবারী দুটি সনদে ছোট এক ব্যাখ্যা আনেন, যারা কান পেতে শোনে। এ নিয়ে তিনি আর কিছু বলেন না।"
          },
          {
            "en": "A report from Qatada stands behind this, and it is told in two ways. In at-Tabari and al-Qurtubi, the People of the Book envied the Muslims, and this verse was sent down. In al-Baghawi, those of them who had not believed envied those of them who had. In the first telling envy runs between two communities; in the second it runs inside one. At-Tabari's chains stop at Qatada, who says in one of them only that it reached us, and no commentary read here grades the report. It stands here as explanation, not as an established occasion.",
            "bn": "এর পেছনে আছে কাতাদার একটি বর্ণনা, যা দুভাবে এসেছে। তাবারী ও কুরতুবীর ভাষ্যে আহলে কিতাব মুসলিমদের হিংসা করেছিল, তখন এ আয়াত নাযিল হয়। বাগাভীর ভাষ্যে আহলে কিতাবের মধ্যে যারা ঈমান আনেনি, তারা হিংসা করেছিল নিজেদেরই মধ্যে যারা ঈমান এনেছে তাদের। প্রথম বর্ণনায় হিংসা দুই সম্প্রদায়ের মাঝে, দ্বিতীয়টিতে একই সম্প্রদায়ের ভেতরে। তাবারীর সনদগুলো কাতাদায় এসে থেমে যায়, আর একটিতে তিনি শুধু বলেন, আমাদের কাছে পৌঁছেছে। এখানে পড়া কোনো তাফসীর বর্ণনাটির মান জানায় না। তাই এটি এখানে এসেছে তাঁদের ব্যাখ্যা হিসেবে, প্রমাণিত শানে নুযূল হিসেবে নয়।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi add a report from Mujahid, without a chain: Jews of that time were saying that a prophet would soon come from among them, and when he came from the Arabs they did not accept him. In this account the difficulty is not that a prophet came but where he came from. Ma'arif al-Qur'an, for its part, draws another lesson from the verse: faith in 'Isa (AS) is not necessarily faith in Muhammad ﷺ. The sources differ over the people and the motive; they agree on what was to be learned.",
            "bn": "বাগাভী ও কুরতুবী মুজাহিদের একটি বর্ণনাও যোগ করেন, সনদ ছাড়া। সে সময়ের ইহুদিরা বলত, শিগগিরই তাদের মধ্য থেকে একজন নবী আসবেন। তিনি যখন আরবদের মধ্য থেকে এলেন, তারা তাঁকে মেনে নিল না। এ বর্ণনায় আপত্তি নবী আসা নিয়ে নয়, তিনি কোথা থেকে এলেন তা নিয়ে। মাআরিফুল কুরআন আয়াত থেকে আরেকটি কথা তুলে আনে: ঈসা (আঃ)-এর প্রতি ঈমান থাকলেই মুহাম্মাদ ﷺ-এর প্রতি ঈমান থাকবে, এমন নয়। মানুষগুলো কারা আর কারণ কী, তা নিয়ে সূত্রগুলোর কথা এক নয়। কী জানার ছিল, তাতে সবাই একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither to Block nor to Bestow",
          "bn": "আটকানোর নয়, বিলানোরও নয়"
        },
        "p": [
          {
            "en": "'Ala shay'in min fadli llah: over anything of Allah's bounty. What exactly can they not do? Ibn Kathir names two acts: they cannot turn back what Allah has given, nor give what Allah has withheld. Al-Muyassar names two others: they can neither earn it for themselves nor grant it to anyone else. As-Sa'di says they cannot fence Allah in according to their own wishes, and he quotes the claim in 2:111 that none will enter the Garden except a Jew or a Christian. The reflection on 2:111 examines that claim, and the one rule it applies to every party.",
            "bn": "আলা শাইইম মিন ফাদলিল্লাহ: আল্লাহর অনুগ্রহের কোনো কিছুর উপর। ঠিক কোন কাজটা তারা পারে না? ইবন কাসীর দুটি কাজের কথা বলেন। আল্লাহ যা দিয়েছেন তা তারা ফেরাতে পারে না, আর তিনি যা দেননি তা দিতেও পারে না। মুয়াসসার বলে অন্য দুটি: নিজেদের জন্য তা অর্জন করতে পারে না, অন্য কাউকে দিতেও পারে না। সা'দী বলেন, নিজেদের খেয়ালখুশি দিয়ে তারা আল্লাহর দানে বেড়া দিতে পারে না। এ প্রসঙ্গে তিনি ২:১১১-এর দাবিটি আনেন, ইহুদি বা খ্রিস্টান ছাড়া কেউ জান্নাতে যাবে না। সেই দাবি, আর সব পক্ষের জন্য তার একই নিয়মের আলোচনা আছে ২:১১১-এর প্রবন্ধে।"
          },
          {
            "en": "Al-Baghawi reads the words another way. Those who did not believe would know that they have no reward and no share in Allah's bounty. So the phrase carries two senses in these sources. In one, nobody among them controls the bounty; in the other, some of them have no portion of it. This article leaves both standing. Neither sense shuts the door on a people. On at-Tabari's reading, the double share in 57:28 is offered to believers from among the People of the Book themselves.",
            "bn": "বাগাভী কথাটা পড়েন অন্যভাবে। যারা ঈমান আনেনি তারা জানবে, আল্লাহর অনুগ্রহে তাদের কোনো প্রতিদান নেই, কোনো অংশও নেই। এ সূত্রগুলোতে তাই কথাটার দুটি অর্থ পাওয়া যায়। একটিতে অনুগ্রহের নিয়ন্ত্রণ তাদের কারও হাতে নেই। অন্যটিতে তাদের একদলের জন্য তাতে কোনো ভাগ নেই। এ প্রবন্ধ দুটি অর্থই রেখে দিচ্ছে। কোনো অর্থই একটি গোটা জাতির সামনে দরজা বন্ধ করে না। তাবারীর পাঠে ৫৭:২৮-এর দ্বিগুণ অংশ তো আহলে কিতাবেরই ঈমানদারদের সামনে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Islam, Reward, Provision, Everything",
          "bn": "ইসলাম, সওয়াব, রিযিক, সবকিছু"
        },
        "p": [
          {
            "en": "What is the fadl, the bounty, that they have no power over? Al-Qurtubi lists four answers and does not choose between them. It is said to be Islam. It is said to be the reward. Al-Kalbi says it is Allah's provision. And it is said to be the blessings of Allah that cannot be counted. At-Tabari ties the word to the verse before: the bounty that He gave you and singled you out with, which in this passage is the double share, the light and the forgiveness.",
            "bn": "যে ফাদল বা অনুগ্রহের উপর তাদের ক্ষমতা নেই, সেটা কী? কুরতুবী চারটি উত্তর তুলে ধরেন, কোনোটি বেছে নেন না। বলা হয়, এটি ইসলাম। বলা হয়, এটি সওয়াব। কালবী বলেন, আল্লাহর দেওয়া রিযিক। আবার বলা হয়, আল্লাহর সেইসব নেয়ামত, যা গুনে শেষ করা যায় না। তাবারী শব্দটিকে জোড়েন আগের আয়াতের সঙ্গে: যে অনুগ্রহ তিনি তোমাদের দিয়েছেন আর বিশেষ করে তোমাদেরই দিয়েছেন। এ প্রসঙ্গে তা হলো দ্বিগুণ অংশ, আলো আর মাগফিরাত।"
          },
          {
            "en": "The answers run from the narrowest to the widest. If the bounty is Islam, the verse says that no one holds the keys of guidance. If it is provision, the same sentence reaches the kitchen and the payslip. If it is every blessing beyond counting, nothing in my day stands outside it. A similar list is gathered at 62:4, where the same word closes a passage about the sending of the Messenger ﷺ. Whatever the scope, the grammar does not move: anything of it, however small, is beyond a creature's command.",
            "bn": "উত্তরগুলো ছোট পরিসর থেকে বড় পরিসরে গেছে। অনুগ্রহ যদি ইসলাম হয়, তাহলে আয়াত বলছে, হিদায়াতের চাবি কারও হাতে নেই। যদি রিযিক হয়, তাহলে এই এক কথাই পৌঁছে যায় রান্নাঘরে আর মাসের বেতনে। যদি হয় অগণিত সব নেয়ামত, তাহলে আমার দিনের কিছুই এর বাইরে থাকে না। এমন একটি তালিকা আছে ৬২:৪-এর প্রবন্ধেও, যেখানে রাসূল ﷺ-কে পাঠানোর প্রসঙ্গ শেষ হয় এই একই শব্দে। পরিসর যা-ই হোক, মূল কথাটা নড়ে না। এর যত সামান্য অংশই হোক, কোনো সৃষ্টির হুকুমে তা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Crews, One Day's Work",
          "bn": "এক দিনের কাজ, তিন দল মজুর"
        },
        "p": [
          {
            "en": "Two parables of hired workers are set beside this verse. At-Tabari has one through Qatada, without a full chain, so it is only mentioned. Al-Qurtubi and al-Baghawi bring it from al-Bukhari, from Ibn 'Umar (RA); the reflection on 57:28 quotes his narration in full (Sahih al-Bukhari 2268). The earlier workers receive the wage they agreed to and lose nothing of it, the last receive double, and Allah calls the extra His fadl, given to whom He wills. That is the verse's own word, and very nearly its own sentence.",
            "bn": "এ আয়াতের পাশে মজুরদের দুটি দৃষ্টান্ত আনা হয়। তাবারী একটি আনেন কাতাদার সূত্রে, পূর্ণ সনদ ছাড়া, তাই সেটির এখানে কেবল উল্লেখ। কুরতুবী ও বাগাভী তা আনেন বুখারী থেকে, ইবন উমর (রাঃ)-এর বর্ণনায়। তাঁর বর্ণনাটি ৫৭:২৮-এর প্রবন্ধে পুরোটা উদ্ধৃত আছে (সহীহ বুখারী ২২৬৮)। আগের মজুরেরা ঠিক করা মজুরি পুরোই পায়, কিছুই কমে না। শেষের দল পায় দ্বিগুণ। আর বাড়তিটুকুকে আল্লাহ বলেন তাঁর ফাদল, যাকে চান তাকে দেন। শব্দটি এ আয়াতেরই, বাক্যটিও প্রায় এ আয়াতের।"
          },
          {
            "en": "The other is from Abu Musa (RA), in Sahih al-Bukhari 558: The Prophet (ﷺ) said, \"The example of Muslims, Jews and Christians is like the example of a man who employed laborers to work for him from morning till night. They worked till midday and they said, 'We are not in need of your reward.' So the man employed another batch and said to them, 'Complete the rest of the day and yours will be the wages I had fixed (for the first batch).'",
            "bn": "অন্যটি আবু মূসা (রাঃ)-এর বর্ণনা, সহীহ বুখারী ৫৫৮। নবী ﷺ বলেছেন: “মুসলিম, ইহুদি ও খ্রিস্টানদের দৃষ্টান্ত সেই লোকের মতো, যে রাত পর্যন্ত কাজ করার জন্য কিছু লোক ভাড়া করল। তারা দুপুর পর্যন্ত কাজ করে বলল, তোমার মজুরি আমাদের দরকার নেই। তখন সে অন্যদের ভাড়া করে বলল, দিনের বাকিটুকু পুরো করো, আমি যা ঠিক করেছি তা তোমরা পাবে।"
          },
          {
            "en": "They worked until the time of the `Asr prayer and said, 'Whatever we have done is for you.' He employed another batch. They worked for the rest of the day till sunset, and they received the wages of the two former batches.\" Al-Baghawi brings a longer wording here, which is Sahih al-Bukhari 2271. In it the employer urges the first two crews to stay, finish the work and take their pay in full.",
            "bn": "তারা কাজ করল। আসরের নামাযের সময় হলে বলল, আমরা যা করেছি তা তোমারই থাক। এরপর সে আরেক দল লোক ভাড়া করল। তারা সূর্য ডোবা পর্যন্ত দিনের বাকিটুকু কাজ করল, আর আগের দুই দলের মজুরি পুরোটাই পেল।” (আমাদের অনুবাদ) বাগাভী এখানে আরেকটু দীর্ঘ একটি ভাষ্য আনেন, যা সহীহ বুখারী ২২৭১। সেখানে মালিক প্রথম দুই দলকে থেকে যেতে বলে: কাজটা শেষ করো, পুরো মজুরি নাও।"
          },
          {
            "en": "That longer wording ends by calling all this a likeness of them and of the light they accepted, and light was one of the gifts in 57:28. Neither parable names 57:29; the commentators place them here. What they share with it is the Giver. In the first, nobody is wronged in what was agreed, and what is added beyond the wage is Allah's own to add.",
            "bn": "দীর্ঘ ভাষ্যটির শেষে বলা হয়, এ হলো তাদের দৃষ্টান্ত, আর যে আলো তারা গ্রহণ করেছে তারও দৃষ্টান্ত। ৫৭:২৮-এর দানগুলোর একটিও ছিল আলো। কোনো দৃষ্টান্তেই ৫৭:২৯-এর নাম নেই, তাফসীরকারেরাই এগুলো এখানে এনেছেন। আয়াতের সঙ্গে এদের মিল দাতার পরিচয়ে। প্রথম দৃষ্টান্তে যা ঠিক হয়েছিল তাতে কারও উপর জুলুম হয়নি, আর মজুরির বাইরে যা বাড়তি, তা দেওয়ার মালিক আল্লাহ নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Creature Holds the Keys",
          "bn": "চাবি কোনো সৃষ্টির হাতে নেই"
        },
        "p": [
          {
            "en": "Wa-anna l-fadla bi-yadi llah: and that the bounty is in Allah's hand. Al-Qurtubi explains: not in their hands, so that they could turn prophethood away from Muhammad ﷺ to someone they preferred; or, it is said, simply that it is His. At-Tabari widens the circle: in Allah's hand, not theirs, and not that of any other creature. He gives it to whom He wills, and that is up to nobody else. As-Sa'di adds that those He wills are those to whom His wisdom requires that it be given.",
            "bn": "ওয়া আন্নাল ফাদলা বিয়াদিল্লাহ: আর অনুগ্রহ আল্লাহরই হাতে। কুরতুবী বুঝিয়ে বলেন, তা তাদের হাতে নয় যে নবুওয়াতকে মুহাম্মাদ ﷺ থেকে সরিয়ে নিজেদের পছন্দের কারও কাছে নিয়ে যাবে। অথবা, বলা হয়, এর সোজা মানে অনুগ্রহ তাঁরই। তাবারী পরিসরটা বাড়িয়ে দেন: আল্লাহর হাতে, তাদের হাতে নয়, অন্য কোনো সৃষ্টির হাতেও নয়। যাকে চান তাকে দেন, আর তা অন্য কারও এখতিয়ারে নেই। সা'দী যোগ করেন, তিনি যাদের চান তারা সেই মানুষ, যাদের দেওয়া তাঁর হিকমতের দাবি।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of People of the Book at the time it came down, and of a belief some of them held about Allah's favour. It describes what it describes. It licenses nothing against any living person or community, Jewish, Christian or any other: no contempt, no harm, no verdict on anyone's end. Two verses earlier, 57:27 says that those who believed among the followers of 'Isa (AS) were given their reward. And at-Tabari's phrase, any other creature, includes Muslims. Whoever uses this verse to boast has claimed the very thing it denies.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে তার নাযিলের সময়ের আহলে কিতাবের কথা, আর আল্লাহর অনুগ্রহ নিয়ে তাদের কারও কারও এক ধারণার কথা। আয়াত যা বর্ণনা করে, সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ। ঘৃণার নয়, ক্ষতির নয়, কারও পরিণতি নিয়ে রায় দেওয়ারও নয়। দুই আয়াত আগে ৫৭:২৭ বলেছে, ঈসা (আঃ)-এর অনুসারীদের মধ্যে যারা ঈমান এনেছিল, তাদের প্রতিদান দেওয়া হয়েছে। আর তাবারীর 'অন্য কোনো সৃষ্টি' কথাটার মধ্যে মুসলিমরাও আছে। এ আয়াত নিয়ে যে বড়াই করে, সে ঠিক সেই জিনিসই দাবি করে বসে, যা আয়াত নাকচ করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah's Closing Word",
          "bn": "সূরার শেষ কথা"
        },
        "p": [
          {
            "en": "Wa-llahu dhu l-fadli l-'azim: and Allah is the possessor of great bounty. At-Tabari explains: bounty over His creation, and great is that bounty. Al-Muyassar speaks of giving that is abundant and wide. The surah has said this before. 57:21 calls people to race to forgiveness and to a Garden prepared for those who believed in Allah and His messengers, and it ends with these same words. After it come loss, stinginess, iron and the line of messengers, and then the surah returns to the same sentence and stops there.",
            "bn": "ওয়াল্লাহু যুল ফাদলিল আযীম: আর আল্লাহ মহা অনুগ্রহের মালিক। তাবারী বলেন, সৃষ্টির উপর অনুগ্রহ তাঁর, আর সে অনুগ্রহ মহান। মুয়াসসার বলে প্রচুর ও প্রশস্ত দানের কথা। এ সূরা কথাটা আগেও বলেছে। ৫৭:২১ মানুষকে ডাকে মাগফিরাতের দিকে দৌড়াতে, আর সেই জান্নাতের দিকে, যা তৈরি রাখা হয়েছে আল্লাহ ও তাঁর রাসূলদের প্রতি ঈমান আনা মানুষের জন্য। সে আয়াতও শেষ হয় এই একই কথায়। তারপর আসে ক্ষতি, কৃপণতা, লোহা আর একের পর এক রাসূলের প্রসঙ্গ। শেষে সূরা ফিরে আসে সেই বাক্যে, আর সেখানেই থামে।"
          },
          {
            "en": "I can hear the verse as news about other people, or I can let it find the small gatekeeper in me. He is the one who is uneasy when a latecomer prays with more tears than he does, or when a family he thought little of is given a gifted child. He keeps a list of who deserves what. The verse takes the list out of his hand. It does not leave him with nothing, though: the One who holds the bounty is the One who can be asked, and what He gives to another has never made His bounty less.",
            "bn": "আয়াতটিকে আমি অন্য মানুষের খবর হিসেবে শুনতে পারি। আবার একে আমার ভেতরের ছোট্ট দারোয়ানটিকেও খুঁজে বের করতে দিতে পারি। দেরিতে দ্বীনের পথে আসা কেউ যখন তার চেয়ে বেশি কেঁদে নামায পড়ে, সে অস্বস্তিতে ভোগে। যে পরিবারকে সে তেমন দাম দিত না, তাদের ঘরে মেধাবী সন্তান এলেও তার ভালো লাগে না। কে কীসের যোগ্য, তার একটা তালিকা সে রাখে। আয়াত তালিকাটা তার হাত থেকে নিয়ে নেয়। তবে তাকে খালি হাতে ফেরায় না। অনুগ্রহ যাঁর হাতে, চাওয়া যায় তো তাঁরই কাছে। আর অন্যকে দিলে তাঁর অনুগ্রহ কখনো কমে না।"
          }
        ]
      }
    ]
  }
});
