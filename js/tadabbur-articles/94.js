/**
 * Tadabbur long-form articles — surah 94.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "94:1": {
    "sections": [
      {
        "h": {
          "en": "A Question That Already Answers",
          "bn": "যে প্রশ্নে উত্তর আগেই দেওয়া"
        },
        "p": [
          {
            "en": "Alam nashrah laka sadrak: did We not expand for you your chest? So opens ash-Sharh, which al-Qurtubi calls Makkan by everyone's account. Ma'arif al-Qur'an notes that it keeps the style of ad-Duha before it: that surah asked, did He not find you; this asks, did We not expand. Neither question seeks information. Both address the Prophet ﷺ and point at something Allah has already done for him.",
            "bn": "আলাম নাশরাহ লাকা সাদরাক: আমি কি তোমার জন্য তোমার বক্ষ প্রশস্ত করে দিইনি? এভাবেই শুরু হয় সূরা আশ-শারহ, যাকে কুরতুবী সবার মতে মক্কী বলেন। মাআরিফুল কুরআন লক্ষ করে, এটি আগের সূরা আদ-দুহার ভঙ্গি বহাল রাখে: সে সূরা জিজ্ঞেস করেছিল, তিনি কি তোমাকে পাননি; এ সূরা জিজ্ঞেস করে, আমি কি প্রশস্ত করিনি। কোনো প্রশ্নই তথ্য জানতে চায় না। দুটিরই সম্বোধন নবী ﷺ-এর প্রতি, আর দুটিই ইশারা করে এমন কিছুর দিকে যা আল্লাহ আগেই তাঁর জন্য করে দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi makes the grammar plain. Alam nashrah means qad sharahna: We have indeed expanded. His proof is the next verse, wa-wada'na, a past tense joined to the first verse's meaning rather than its wording; otherwise it would read wa-nada'. A negative inside a question turns back into an affirmation, he says, as in 95:8, is Allah not the most just of judges, and in Jarir's praise of a caliph: are you not the best of riders? That is: you are.",
            "bn": "কুরতুবী ব্যাকরণটা পরিষ্কার করে দেন। আলাম নাশরাহ মানে কাদ শারাহনা: আমি অবশ্যই প্রশস্ত করেছি। তাঁর প্রমাণ পরের আয়াত, ওয়া ওয়াদা'না, যা অতীত কালের ক্রিয়া এবং প্রথম আয়াতের শব্দের সাথে নয়, অর্থের সাথে যুক্ত; নইলে বলা হতো ওয়া নাদা'। তিনি বলেন, প্রশ্নের ভেতরের না-বাচক কথা হ্যাঁ-বাচক নিশ্চয়তায় ফিরে আসে, যেমন ৯৫:৮ আয়াতে: আল্লাহ কি শ্রেষ্ঠ বিচারক নন? কিংবা এক খলিফার প্রশংসায় জারীরের পঙ্‌ক্তি: তোমরা কি সওয়ারিদের সেরা নও? অর্থাৎ, তোমরাই সেরা।"
          },
          {
            "en": "Why a question at all? At-Tabari answers at the start of his comment. Allah addresses His Prophet reminding him of His favours and kindness, urging him to give thanks for them, so that by thanking he would earn still more. The question opens a ledger of gifts, not a list of demands, and 94:2 to 94:4 continue the same ledger before the surah turns to its promise.",
            "bn": "প্রশ্নের ভঙ্গি কেন? তাবারী তাঁর ব্যাখ্যার শুরুতেই উত্তর দেন। আল্লাহ তাঁর নবীকে সম্বোধন করছেন নিজের নিয়ামত ও অনুগ্রহের কথা মনে করিয়ে দিতে, যাতে তিনি এগুলোর জন্য শুকরিয়া আদায়ে উদ্বুদ্ধ হন, আর শুকরিয়ার মাধ্যমে আরও বেশি পাওয়ার যোগ্য হন। তাই প্রশ্নটি দাবির তালিকা নয়, দানের হিসাবের খাতা খোলে। প্রতিশ্রুতির দিকে যাওয়ার আগে ৯৪:২ থেকে ৯৪:৪ পর্যন্ত আয়াত একই খাতা চালিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Made for Guidance",
          "bn": "হেদায়েতের জন্য জায়গা"
        },
        "p": [
          {
            "en": "Sharh as-sadr is literally the opening of the chest. Al-Qurtubi defines sharh as fath, opening: did We not open your chest to Islam. Through Abu Salih he reports Ibn Abbas: did We not soften your heart for you. From al-Hasan: it was filled with judgement and knowledge. Al-Baghawi gathers the verbs together: did We not open, widen and soften your heart with faith, prophethood, knowledge and wisdom.",
            "bn": "শারহুস সাদর শব্দগতভাবে বক্ষ খুলে দেওয়া। কুরতুবী শারহের সংজ্ঞা দেন ফাতহ, অর্থাৎ খোলা: আমি কি তোমার বক্ষ ইসলামের জন্য খুলে দিইনি? আবু সালিহের সূত্রে তিনি ইবন আব্বাসের কথা আনেন: আমি কি তোমার জন্য তোমার হৃদয় কোমল করে দিইনি? হাসান থেকে: তা প্রজ্ঞাপূর্ণ বিচারবোধ আর জ্ঞানে ভরে দেওয়া হয়েছে। বাগাভী ক্রিয়াগুলো একসাথে জড়ো করেন: আমি কি তোমার হৃদয় খুলে, প্রশস্ত করে, কোমল করে দিইনি, ঈমান, নবুওয়াত, জ্ঞান আর হিকমত দিয়ে?"
          },
          {
            "en": "At-Tabari names what the widening was for: guidance, faith in Allah and knowledge of the truth. Then he says what it did: We make your heart gentle for you and make it a vessel for wisdom. Ibn Kathir speaks of light and space: We illuminated it and made it roomy, broad and wide. Ma'arif al-Qur'an adds wisdom, divine light and calm, and room for the finest morals.",
            "bn": "তাবারী বলে দেন প্রশস্ত করা হয়েছিল কিসের জন্য: হেদায়েত, আল্লাহর প্রতি ঈমান আর সত্যকে চেনার জন্য। এরপর বলেন এর ফল কী: আমি তোমার জন্য তোমার হৃদয় নরম করে দিই, আর একে হিকমতের পাত্র বানাই। ইবন কাসীর আলো আর বিস্তারের ভাষায় বলেন: আমি একে আলোকিত করেছি, একে করেছি উদার, বিস্তৃত ও প্রশস্ত। মাআরিফুল কুরআন যোগ করে হিকমত, ঐশী আলো ও প্রশান্তি, আর উত্তম চরিত্রের জন্য জায়গা।"
          },
          {
            "en": "As-Sa'di and al-Muyassar describe the widening by what it made room for: the laws of the religion, calling people to Allah, and noble character; as-Sa'di adds turning to the Hereafter and ease in doing good. Then he describes the opposite, which makes the gift visible: a chest narrow and constricted, that scarcely yields to anything good and is scarcely ever found at ease.",
            "bn": "সা'দী ও মুয়াসসার এই প্রশস্ততাকে বর্ণনা করেন এটা কিসের জন্য জায়গা করে দিয়েছে তা দিয়ে: দ্বীনের বিধান, মানুষকে আল্লাহর দিকে ডাকা, আর মহৎ চরিত্র। সা'দী যোগ করেন আখিরাতের দিকে মুখ ফেরানো আর ভালো কাজ সহজ হয়ে যাওয়া। এরপর তিনি বিপরীতটা বর্ণনা করেন, যাতে দানটা চোখে পড়ে: এমন বক্ষ যা সংকীর্ণ ও রুদ্ধ, যা কোনো ভালোর কাছে সহজে নত হয় না, আর যাকে কখনো স্বচ্ছন্দ পাওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wide Messenger, Wide Law",
          "bn": "প্রশস্ত রাসূল, প্রশস্ত শরীআত"
        },
        "p": [
          {
            "en": "The phrase has a family in the Qur'an. Ibn Kathir and Ma'arif al-Qur'an set beside it 6:125: whomever Allah wills to guide, He opens his chest to Islam. Al-Qurtubi points back to his comment on 39:22: is the person whose chest Allah has opened to Islam, so that he is upon a light from his Lord, like the person who is not? In both verses Allah does the opening, and the opened chest is guidance granted.",
            "bn": "কুরআনে এই বাক্যাংশের একটি পরিবার আছে। ইবন কাসীর ও মাআরিফুল কুরআন এর পাশে রাখে ৬:১২৫ আয়াত: আল্লাহ যাকে হেদায়েত দিতে চান, ইসলামের জন্য তার বক্ষ খুলে দেন। কুরতুবী ফিরিয়ে নিয়ে যান ৩৯:২২ আয়াতে তাঁর ব্যাখ্যার দিকে: আল্লাহ যার বক্ষ ইসলামের জন্য খুলে দিয়েছেন, ফলে সে তার রবের দেওয়া আলোর উপর আছে, সে কি তার মতো যে এমন নয়? দুই আয়াতেই খোলেন আল্লাহ, আর খুলে দেওয়া বক্ষ মানেই প্রদত্ত হেদায়েত।"
          },
          {
            "en": "Ibn Kathir then draws a line from the man to the message. Just as Allah widened his chest, He made his Law broad, tolerant and easy, with no hardship, crushing burden or narrowness in it. Ma'arif al-Qur'an notes a quieter effect of the same gift: because his chest was opened, his attention to people never disturbed his attention to and concentration on Allah. The width held both at once.",
            "bn": "এরপর ইবন কাসীর মানুষটি থেকে বার্তার দিকে একটি রেখা টানেন। আল্লাহ যেমন তাঁর বক্ষ প্রশস্ত করেছেন, তেমনি তাঁর শরীআতকেও করেছেন উদার, সহনশীল ও সহজ, যাতে কোনো সংকট, ভারী বোঝা বা সংকীর্ণতা নেই। মাআরিফুল কুরআন একই দানের আরেকটি নীরব ফলের কথা বলে: বক্ষ খুলে দেওয়া হয়েছিল বলে মানুষের প্রতি তাঁর মনোযোগ কখনো আল্লাহর প্রতি তাঁর মনোযোগ ও একাগ্রতায় বিঘ্ন ঘটায়নি। এই প্রশস্ততায় দুটোই একসাথে জায়গা পেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Opened Beside the Ka'bah",
          "bn": "কা'বার পাশে খোলা বক্ষ"
        },
        "p": [
          {
            "en": "Beside the inner meaning stand reports of a physical opening of the Prophet's chest ﷺ, and Ibn Kathir notes that at-Tirmidhi placed one of them under this surah. In Jami' at-Tirmidhi 3346, Anas reports from Malik ibn Sa'sa'ah that the Prophet ﷺ said: \"While I was at the House, between sleeping and being awake, I heard someone saying: 'The one in the middle of the three.' I was brought a vessel of gold containing Zamzam water, so my chest was split, to here.\"",
            "bn": "অন্তরের অর্থের পাশাপাশি নবী ﷺ-এর বক্ষ শারীরিকভাবে খোলার বর্ণনাও আছে। ইবন কাসীর উল্লেখ করেন, তিরমিযী এর একটি বর্ণনা এই সূরার অধীনে এনেছেন। জামি' তিরমিযী ৩৩৪৬-এ আনাস, মালিক ইবন সা'সাআর সূত্রে বর্ণনা করেন যে নবী ﷺ বলেছেন: \"আমি কা'বাঘরের কাছে ঘুম ও জাগরণের মাঝামাঝি অবস্থায় ছিলাম। তখন শুনলাম কেউ একজন বলছে: 'তিনজনের মাঝের জন।' আমার কাছে সোনার একটি পাত্র আনা হলো, যাতে যমযমের পানি ছিল। তারপর আমার বক্ষ এখান পর্যন্ত চিরে খোলা হলো।\""
          },
          {
            "en": "The report continues. Qatadah said: \"I said to Anas: 'What does that mean?' He said: 'To the lowest part of his stomach.'\" The Prophet ﷺ went on: \"So my heart was removed, and washed with Zamzam water, then returned to its place. Then I was filled with faith and wisdom.\" At-Tirmidhi adds that there is a long story with the hadith, and grades it hasan sahih. In the Arabic, the verb for the opening is the verse's own: fa-sharaha sadri, so my chest was opened.",
            "bn": "বর্ণনাটি আরও এগোয়। কাতাদা বলেন: \"আমি আনাসকে জিজ্ঞেস করলাম: 'এর মানে কী?' তিনি বললেন: 'তাঁর পেটের নিচের অংশ পর্যন্ত।'\" নবী ﷺ বলে চললেন: \"এরপর আমার হৃদপিণ্ড বের করে যমযমের পানিতে ধোয়া হলো, তারপর আগের জায়গায় ফিরিয়ে দেওয়া হলো। এরপর আমাকে ঈমান ও হিকমতে পূর্ণ করে দেওয়া হলো।\" তিরমিযী যোগ করেন, এই হাদীসের সাথে একটি দীর্ঘ কাহিনি আছে, আর তিনি একে হাসান সহীহ বলেন। আরবিতে খোলার ক্রিয়াটি আয়াতেরই ক্রিয়া: ফাশারাহা সাদরী, অর্থাৎ আমার বক্ষ খোলা হলো।"
          },
          {
            "en": "Sahih Muslim 162 records an earlier opening, from Anas: Jibril came to the Messenger of Allah ﷺ while he was a boy playing with other children, opened his chest, took a clot from his heart, washed it in a golden basin with Zamzam water and restored it. Anas adds that he used to see the trace of the stitching on his chest. Sahih al-Bukhari 3207 carries Malik ibn Sa'sa'ah's report of the opening on the night of the Journey.",
            "bn": "সহীহ মুসলিম ১৬২-তে আনাস থেকে এর আগের একটি ঘটনা আছে: রাসূলুল্লাহ ﷺ যখন বালক বয়সে অন্য শিশুদের সাথে খেলছিলেন, জিবরীল এসে তাঁর বক্ষ খোলেন, হৃদপিণ্ড থেকে একটি জমাট রক্তপিণ্ড বের করেন, সোনার পাত্রে যমযমের পানি দিয়ে তা ধুয়ে যথাস্থানে বসিয়ে দেন। আনাস যোগ করেন, তিনি তাঁর বুকে সেলাইয়ের দাগ দেখতেন। সহীহ বুখারী ৩২০৭-এ আছে মালিক ইবন সা'সাআর বর্ণনা, ইসরার রাতে বক্ষ খোলার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Opening the Verse Means",
          "bn": "আয়াতে কোন খোলার কথা"
        },
        "p": [
          {
            "en": "Do the reports explain the verse? Ibn Kathir records a view that the verse means the opening on the night of the Journey, as in Malik ibn Sa'sa'ah's report. He accepts that the event happened and sees no conflict: what was done to his chest that night is part of the opening of his chest, and so is the inner opening that grew from it. Al-Qurtubi defines the word as opening to Islam, then cites the sound report beside it. Ma'arif al-Qur'an says some commentators take the verse to mean that miracle.",
            "bn": "বর্ণনাগুলো কি আয়াতের ব্যাখ্যা? ইবন কাসীর একটি মত উল্লেখ করেন যে আয়াতের অর্থ ইসরার রাতের সেই বক্ষ খোলা, যেমনটি মালিক ইবন সা'সাআর বর্ণনায় আছে। ঘটনাটি যে ঘটেছে তা তিনি মেনে নেন, আর কোনো বিরোধ দেখেন না: সে রাতে তাঁর বক্ষে যা করা হয়েছিল তা বক্ষ খোলারই অংশ, আর তা থেকে যে অন্তরের প্রশস্ততা জন্মেছে সেটাও। কুরতুবী শব্দটির সংজ্ঞা দেন ইসলামের জন্য খুলে দেওয়া, তারপর সহীহ বর্ণনাটি পাশে উল্লেখ করেন। মাআরিফুল কুরআন বলে, কিছু মুফাসসির আয়াতটিকে সেই মু'জিযা অর্থে নিয়েছেন।"
          },
          {
            "en": "At-Tabari, as-Sa'di, al-Baghawi and al-Muyassar explain the verse only as the inner widening and do not bring the physical reports into it. None of them denies the event; they differ on whether this verse names it. The careful reading keeps both: the physical opening as an event that sound reports describe, and the widening of heart for guidance and wisdom, which every one of these commentators places in the verse.",
            "bn": "তাবারী, সা'দী, বাগাভী ও মুয়াসসার আয়াতটিকে কেবল অন্তরের প্রশস্ততা হিসেবে ব্যাখ্যা করেন, শারীরিক বর্ণনাগুলো এখানে আনেন না। তাঁদের কেউই ঘটনাটি অস্বীকার করেন না; মতভেদ শুধু এ নিয়ে যে এই আয়াত সেটির কথা বলছে কি না। সতর্ক পাঠ দুটোকেই ধরে রাখে: সহীহ বর্ণনায় বর্ণিত একটি ঘটনা হিসেবে শারীরিক বক্ষ খোলা, আর হেদায়েত ও হিকমতের জন্য হৃদয়ের প্রশস্ততা, যা এখানে উল্লিখিত প্রত্যেক মুফাসসিরই আয়াতের অর্থে রাখেন।"
          },
          {
            "en": "Other reports in these commentaries are only mentioned here: Ibn Kathir's narration from Ubayy ibn Ka'b, through Abdullah son of Imam Ahmad, about an opening in the desert in childhood; al-Qurtubi's unsourced accounts of angels opening the chest; and his report through ad-Dahhak from Ibn Abbas on the sign of a widened chest. None is in a collection checked here or graded in these texts, so nothing is built on them.",
            "bn": "এসব তাফসীরের আরও কিছু বর্ণনা এখানে শুধু উল্লেখ করা হলো: ইমাম আহমাদের পুত্র আবদুল্লাহর সূত্রে উবাই ইবন কা'ব থেকে ইবন কাসীরের আনা বর্ণনা, যার বিষয় শৈশবে মরুভূমিতে বক্ষ খোলা; ফেরেশতাদের বক্ষ খোলা নিয়ে কুরতুবীর সূত্রবিহীন বিবরণ; আর দাহহাকের সূত্রে ইবন আব্বাস থেকে প্রশস্ত বক্ষের নিদর্শন নিয়ে তাঁর আনা বর্ণনা। এগুলোর কোনোটি এখানে যাচাই করা কোনো সংকলনে নেই, এসব তাফসীরে মানও নির্ধারিত হয়নি, তাই এগুলোর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Load That Creaked",
          "bn": "যে বোঝায় পিঠ কঁকিয়ে উঠেছিল"
        },
        "p": [
          {
            "en": "The next favour: wa-wada'na 'anka wizrak, alladhi anqada zahrak, and We removed from you your burden, which had weighed upon your back. Al-Qurtubi gives wizr its root sense, a heavy load. Of anqada, Ibn Kathir says the inqad is a sound, and al-Qurtubi cites the linguists: a load is said to do this to a camel's back when you hear it creak under the weight.",
            "bn": "পরের অনুগ্রহ: ওয়া ওয়াদা'না আনকা উইযরাক, আল্লাযী আনকাদা যাহরাক, আর আমি তোমার উপর থেকে তোমার বোঝা নামিয়ে দিয়েছি, যা তোমার পিঠ ভারী করে রেখেছিল। কুরতুবী উইযরের মূল অর্থ দেন: ভারী বোঝা। আনকাদা সম্পর্কে ইবন কাসীর বলেন, ইনকাদ মানে একটি শব্দ। আর কুরতুবী ভাষাবিদদের কথা আনেন: উটের পিঠে বোঝা এত ভারী হলে, যখন ভারের চাপে তার কঁকানির শব্দ শোনা যায়, তখন এ কথা বলা হয়।"
          },
          {
            "en": "At-Tabari reaches for another camel: one back from a long journey, worn down and thin, is called niqd safar. Ibn Zayd, in at-Tabari, says the load wore him down as a heavy burden wears a fat camel thin. At-Tabari and al-Qurtubi relay a reading attributed to Ibn Mas'ud, wa-halalna 'anka wiqrak, and We untied your load. Al-Muyassar ties this favour to the first: by widening your chest, We lifted your load from you.",
            "bn": "তাবারী আরেকটি উটের ছবি আনেন: দীর্ঘ সফর থেকে ফেরা যে উট ক্লান্ত ও শীর্ণ, তাকে বলা হয় নিকদু সাফার। তাবারীর বর্ণনায় ইবন যায়দ বলেন, এ বোঝা তাঁকে ক্লান্ত করেছিল, যেমন ভারী বোঝা মোটাতাজা উটকেও শুকিয়ে ফেলে। তাবারী ও কুরতুবী ইবন মাসউদের নামে প্রচলিত একটি কিরাআত উল্লেখ করেন: ওয়া হালালনা আনকা উইকরাক, আর আমি তোমার বোঝার বাঁধন খুলে দিয়েছি। মুয়াসসার এই অনুগ্রহকে প্রথমটির সাথে জুড়ে দেয়: তোমার বক্ষ প্রশস্ত করার মাধ্যমে আমি তোমার বোঝা নামিয়ে দিয়েছি।"
          },
          {
            "en": "What was the load? The commentators did not agree. Mujahid, in at-Tabari, answers with the word dhanb, a fault, and Ibn Kathir and as-Sa'di read it in the light of 48:2: that Allah may forgive you what preceded of your dhanb and what followed. At-Tabari pairs that forgiveness with lifting the weight of the days of ignorance he had lived among. Ibn Zayd places it before prophethood, and al-Qurtubi, reporting that view, adds that he never worshipped an idol.",
            "bn": "বোঝাটা কী ছিল? এ নিয়ে মুফাসসিরগণ একমত নন। তাবারীর বর্ণনায় মুজাহিদ একটি শব্দে উত্তর দেন: যানব, অর্থাৎ ত্রুটি। ইবন কাসীর ও সা'দী একে পড়েন ৪৮:২ আয়াতের আলোয়: যাতে আল্লাহ তোমার আগের ও পরের যানব ক্ষমা করেন। তাবারী এই ক্ষমার সাথে জুড়ে দেন জাহিলিয়্যাতের যে দিনগুলোর মাঝে তিনি ছিলেন, সেগুলোর ভার নামিয়ে দেওয়ার কথা। ইবন যায়দ একে নবুওয়াতের আগের সময়ের সাথে যুক্ত করেন, আর কুরতুবী সে মত উল্লেখ করে যোগ করেন যে তিনি কখনো কোনো মূর্তির উপাসনা করেননি।"
          },
          {
            "en": "Abd al-Aziz ibn Yahya and Abu Ubaydah, in al-Qurtubi and al-Baghawi, read it as the burdens of prophethood and of carrying it out, lightened so they would not weigh on him. Both commentators also report that it meant the faults of his community, laid on him because his heart was busy with them. A last view in al-Qurtubi: We guarded you from bearing such a load, and kept you clean through the forty years before revelation.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় আবদুল আযীয ইবন ইয়াহইয়া ও আবু উবাইদা একে পড়েন নবুওয়াতের ভার ও তা পালনের দায়িত্ব হিসেবে, যা হালকা করা হয়েছে যাতে তা তাঁর উপর ভারী না হয়। এই দুই মুফাসসির আরেকটি মতও আনেন: এটি তাঁর উম্মাতের ত্রুটি, যা তাঁর সাথে যুক্ত করা হয়েছে কারণ তাঁর হৃদয় তাদের নিয়েই ব্যস্ত থাকত। কুরতুবীতে শেষ একটি মত: আমি তোমাকে এমন বোঝা বহন করা থেকেই রক্ষা করেছি, আর ওহী নাযিলের আগের চল্লিশ বছর তোমাকে পবিত্র রেখেছি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Raised Beside His",
          "bn": "তাঁর নামের পাশে উঁচু নাম"
        },
        "p": [
          {
            "en": "The fourth favour is wa-rafa'na laka dhikrak: and We raised high for you your mention. At-Tabari explains that Allah is not mentioned without the Prophet ﷺ being mentioned with Him, in la ilaha illa Allah, Muhammad rasul Allah, and relays Mujahid tying it to the testimony of faith. Qatadah, in at-Tabari, Ibn Kathir and al-Baghawi, says Allah raised his mention in this world and the next: every preacher, every worshipper reciting the tashahhud and every person at prayer calls out with it.",
            "bn": "চতুর্থ অনুগ্রহ: ওয়া রাফা'না লাকা যিকরাক, আর আমি তোমার জন্য তোমার স্মরণকে উঁচু করেছি। তাবারী ব্যাখ্যা করেন, আল্লাহর নাম যেখানে নেওয়া হয় সেখানে তাঁর সাথে নবী ﷺ-এর নামও নেওয়া হয়, এই বাক্যে: লা ইলাহা ইল্লাল্লাহ, মুহাম্মাদুর রাসূলুল্লাহ। তিনি মুজাহিদের কথা আনেন, যিনি একে কালিমা শাহাদাতের সাথে যুক্ত করেন। তাবারী, ইবন কাসীর ও বাগাভীর বর্ণনায় কাতাদা বলেন, আল্লাহ দুনিয়া ও আখিরাতে তাঁর স্মরণ উঁচু করেছেন: প্রত্যেক খতীব, তাশাহহুদ পাঠকারী প্রত্যেক মুসল্লি আর নামাযে দাঁড়ানো প্রত্যেক মানুষ এই সাক্ষ্য উচ্চারণ করে।"
          },
          {
            "en": "Mujahid, in al-Qurtubi and al-Baghawi, names the call to prayer, and both quote Hassan ibn Thabit: God joined the Prophet's name to His own when the caller says ashhadu in the five prayers. Al-Qurtubi relays from Ibn Abbas, through ad-Dahhak, a longer list, from the Friday pulpit to Arafah and the marriage sermon. He also reports views adding the books of earlier prophets, told to give news of him, and the praised station in the Hereafter. As-Sa'di turns to the heart: his community holds for him a love and reverence given to nobody else after Allah.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় মুজাহিদ আযানের কথা বলেন, আর দুজনেই হাসসান ইবন সাবিতের কবিতা উদ্ধৃত করেন: পাঁচ ওয়াক্তে মুআযযিন যখন 'আশহাদু' বলে, তখন আল্লাহ নবীর নাম নিজের নামের সাথে জুড়ে দিয়েছেন। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস থেকে আরও দীর্ঘ একটি তালিকা আনেন, জুমুআর মিম্বার থেকে আরাফা আর বিয়ের খুতবা পর্যন্ত। তিনি এমন মতও উল্লেখ করেন, যাতে যুক্ত হয় পূর্ববর্তী নবীদের কিতাবের কথা, যেখানে তাঁদের তাঁর সুসংবাদ দিতে বলা হয়েছিল, আর আখিরাতে মাকামে মাহমূদের কথা। সা'দী হৃদয়ের দিকে ফেরেন: তাঁর উম্মাতের অন্তরে তাঁর জন্য এমন ভালোবাসা ও শ্রদ্ধা আছে, যা আল্লাহর পরে আর কারও জন্য নেই।"
          },
          {
            "en": "At-Tabari, Ibn Kathir and al-Baghawi each relay a report through Darraj from Abu al-Haytham from Abu Sa'id al-Khudri, raised to the Prophet ﷺ, about Jibril and the raising of his mention; Ibn Kathir adds that Ibn Abi Hatim and Abu Ya'la carry it. None of them grades it and it is not in a collection checked here, so it is only mentioned. No commentary fetched here attaches a sound hadith to 94:4.",
            "bn": "তাবারী, ইবন কাসীর ও বাগাভী প্রত্যেকে দাররাজ থেকে, আবুল হাইসামের সূত্রে, আবু সাঈদ খুদরী থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, যার বিষয় জিবরীল ও তাঁর স্মরণ উঁচু করা। ইবন কাসীর যোগ করেন, ইবন আবী হাতিম ও আবু ইয়া'লাও এটি বর্ণনা করেছেন। তাঁদের কেউ এর মান নির্ধারণ করেননি, আর এখানে যাচাই করা কোনো সংকলনে এটি নেই, তাই শুধু উল্লেখ করা হলো। এখানে দেখা কোনো তাফসীর ৯৪:৪ আয়াতের সাথে কোনো সহীহ হাদীস যুক্ত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for a Wider Chest",
          "bn": "প্রশস্ত বক্ষের প্রার্থনা"
        },
        "p": [
          {
            "en": "These favours belong to the Prophet ﷺ; no reader shares in his prophethood or in a name joined to the testimony of faith. Yet the language of 94:1 is not closed to us. In 6:125 an opened chest marks anyone Allah wills to guide, and in 20:25 Musa (AS), sent to Pharaoh, asks for it: rabbi-shrah li sadri, my Lord, expand for me my chest. What Musa (AS) asked for, this verse names as already given to the last Prophet ﷺ. And every verb in 94:1 to 94:4 has Allah as its subject.",
            "bn": "এই অনুগ্রহগুলো নবী ﷺ-এর; তাঁর নবুওয়াতে, কিংবা কালিমা শাহাদাতে যুক্ত তাঁর নামে কোনো পাঠকের অংশ নেই। তবু ৯৪:১ আয়াতের ভাষা আমাদের জন্য বন্ধ নয়। ৬:১২৫ আয়াতে খুলে দেওয়া বক্ষ আল্লাহ যাকে হেদায়েত দিতে চান তারই নিদর্শন, আর ২০:২৫ আয়াতে ফেরআউনের কাছে প্রেরিত মূসা (আঃ) এটাই চেয়েছিলেন: রাব্বিশরাহ লী সাদরী, হে আমার রব, আমার বক্ষ প্রশস্ত করে দিন। মূসা (আঃ) যা চেয়ে নিয়েছিলেন, এই আয়াত তা শেষ নবী ﷺ-কে আগেই দেওয়া হয়েছে বলে জানায়। আর ৯৪:১ থেকে ৯৪:৪ পর্যন্ত প্রতিটি ক্রিয়ার কর্তা আল্লাহ।"
          },
          {
            "en": "So a narrow chest is not widened by willpower alone; it is asked for. As-Sa'di's description doubles as a test: is my chest open to the laws of the religion, to good character, to doing good without strain, or does it scarcely yield to anything good? At-Tabari's reading supplies the response the question seeks: gratitude, which earns more. The surah counts favours before it speaks of hardship. A reader in a tight place can keep that order: name what has been given, ask for room for what comes next, then read on into 94:5.",
            "bn": "তাই সংকীর্ণ বক্ষ শুধু মনের জোরে প্রশস্ত হয় না; তা চেয়ে নিতে হয়। সা'দীর বর্ণনা একই সাথে একটি পরীক্ষাও: আমার বক্ষ কি দ্বীনের বিধান, উত্তম চরিত্র আর অনায়াসে ভালো কাজের জন্য খোলা, নাকি তা কোনো ভালোর কাছে সহজে নত হয় না? তাবারীর পাঠ বলে দেয় প্রশ্নটি কোন সাড়া চায়: শুকরিয়া, যা আরও বেশি পাওয়ার যোগ্য করে। সূরাটি কষ্টের কথা বলার আগে অনুগ্রহগুলো গুনে নেয়। সংকটে থাকা পাঠকও এই ক্রম মেনে চলতে পারেন: যা পেয়েছেন তার নাম বলুন, সামনে যা আসছে তার জন্য জায়গা চেয়ে নিন, তারপর ৯৪:৫ আয়াতের দিকে এগিয়ে যান।"
          }
        ]
      }
    ]
  },
  "94:5-6": {
    "sections": [
      {
        "h": {
          "en": "Four Favours, Then a Promise",
          "bn": "চারটি অনুগ্রহ, তারপর প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Fa-inna ma'a al-'usri yusra, inna ma'a al-'usri yusra: so indeed, with hardship is ease; indeed, with hardship is ease. The two verses stand at the centre of ash-Sharh, a short surah revealed in Makkah and addressed to the Prophet ﷺ. Before them come four lines of favour already given. Ibn Kathir's abridged commentary explains the opened breast of 94:1 as a heart illuminated and made spacious, and sets beside it 6:125, where Allah opens the breast of whoever He wills to guide. On 94:3 he reports several of the early generation saying its weight lay heavy upon him.",
            "bn": "ফাইন্না মাআল উসরি ইউসরা, ইন্না মাআল উসরি ইউসরা: নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি; নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি। মক্কায় নাযিল হওয়া ছোট্ট সূরা আশ-শারহের ঠিক মাঝখানে এ দুটি আয়াত, আর পুরো সূরার সম্বোধন নবী ﷺ-এর প্রতি। এর আগে আছে চারটি আয়াত, যেখানে আগেই দেওয়া অনুগ্রহের কথা গোনা হয়েছে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর বলে, ৯৪:১ আয়াতে বক্ষ খুলে দেওয়ার মানে হৃদয়কে আলোকিত ও প্রশস্ত করা। পাশে তিনি রাখেন ৬:১২৫, যেখানে আল্লাহ যাকে হিদায়াত দিতে চান তার বক্ষ খুলে দেন। ৯৪:৩ আয়াত প্রসঙ্গে তিনি পূর্বসূরিদের একাধিকজনের কথা আনেন: সেই বোঝার ভার তাঁর উপর ভারী হয়ে চেপে ছিল।"
          },
          {
            "en": "On 94:4 he cites Mujahid: Allah is not mentioned without the Prophet ﷺ being mentioned with Him, in the testimony of faith; Qatadah adds the sermon and the prayer. Then the fa of 94:5, so, ties the promise to what came before. Al-Muyassar draws the link as a charge: let the harm of your enemies not turn you from spreading the message, for with constriction comes relief. Al-Baghawi and al-Qurtubi report al-Jurjani's reading that Allah counted His favours upon him in this surah to console him, and then gave the promise.",
            "bn": "৯৪:৪ আয়াতে ইবন কাসীর মুজাহিদের কথা আনেন: কালিমা শাহাদাতে আল্লাহর নাম যেখানেই আসে, তাঁর সাথে নবী ﷺ-এর নামও আসে। কাতাদা এর সাথে যোগ করেন খুতবা আর নামাযের কথা। এরপর ৯৪:৫ আয়াতের শুরুর 'ফা', অর্থাৎ 'সুতরাং', প্রতিশ্রুতিটিকে আগের কথাগুলোর সাথে বেঁধে দেয়। মুয়াসসার এই বাঁধনকে একটি নির্দেশ হিসেবে পড়ে: শত্রুদের দেওয়া কষ্ট যেন তাঁকে রিসালাত পৌঁছানো থেকে ফিরিয়ে না রাখে, কেননা সংকীর্ণতার সাথেই আছে মুক্তি। বাগাভী ও কুরতুবী জুরজানীর ব্যাখ্যা উদ্ধৃত করেন: তাঁকে সান্ত্বনা দিতে আল্লাহ এ সূরায় তাঁর প্রতি নিজের অনুগ্রহগুলো গুনিয়েছেন, তারপর দিয়েছেন এই প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside It or Close Behind",
          "bn": "পাশে, নাকি ঠিক পেছনে"
        },
        "p": [
          {
            "en": "The preposition is ma'a, with. As-Sa'di reads it at full strength: a great glad tiding that whenever hardship and difficulty are found, ease is joined to it and keeps it company, so that if hardship went into a lizard's burrow, ease would go in after it and bring it out. He cites as a parallel 65:7, where Allah says He will bring about ease after hardship, with the word ba'da, after. Ibn Kathir puts the verse in a single line: Allah informs us that with hardship there is ease.",
            "bn": "অব্যয়টি 'মাআ', অর্থাৎ সাথে। সা'দী শব্দটিকে পুরো জোর দিয়ে পড়েন। তাঁর মতে এটি এক বিরাট সুসংবাদ: যখনই কষ্ট ও কাঠিন্য দেখা দেয়, স্বস্তি তার সঙ্গে জুড়ে থাকে, তার সঙ্গী হয়ে থাকে। কষ্ট যদি গুইসাপের গর্তেও ঢুকে পড়ে, স্বস্তিও পিছু পিছু ঢুকে তাকে বের করে আনবে। সমার্থক আয়াত হিসেবে তিনি আনেন ৬৫:৭, যেখানে আল্লাহ বলেন, তিনি কষ্টের পরে স্বস্তি দেবেন। সেখানে শব্দটি 'বা'দা', অর্থাৎ পরে। ইবন কাসীর পুরো আয়াতটি এক বাক্যে বলে দেন: আল্লাহ জানাচ্ছেন, কষ্টের সাথেই স্বস্তি থাকে।"
          },
          {
            "en": "Not every early gloss presses the word so hard. At-Tabari records Mujahid on 94:6 saying simply that ease follows hardship. Ma'arif al-Qur'an speaks of the many kinds of ease assured in the wake of the one hardship, and of relief after every instance of it. 'Umar's letter, quoted below, says Allah makes relief after whatever hardship comes down. So the fetched commentaries carry two pictures, ease beside the hardship and ease close upon its heels, and none of them sets one against the other. The verse's own word remains with.",
            "bn": "প্রাচীন সব ব্যাখ্যা অবশ্য শব্দটির উপর এতটা জোর দেয় না। তাবারী ৯৪:৬ আয়াতে মুজাহিদের সংক্ষিপ্ত কথা উদ্ধৃত করেন: স্বস্তি কষ্টের পিছু পিছু আসে। মাআরিফুল কুরআন বলে, একটি কষ্টের পরে পরেই নানা ধরনের স্বস্তির নিশ্চয়তা আছে, আর প্রতিটি কষ্টের পরেই আসে মুক্তি। সামনে উমর (রাঃ)-এর যে চিঠির কথা আসছে, তাতেও আছে: যে কষ্টই নামুক, আল্লাহ তার পরে মুক্তি দেন। তাহলে সংগৃহীত তাফসীরগুলোতে দুটি ছবিই আছে। এক ছবিতে স্বস্তি কষ্টের পাশে, অন্যটিতে ঠিক তার পেছনে। কেউই একটিকে অন্যটির বিপরীতে দাঁড় করান না। তবে আয়াতের নিজের শব্দটি 'সাথে'।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Say It Twice",
          "bn": "একই কথা দুবার কেন"
        },
        "p": [
          {
            "en": "Then the sentence comes again, and the commentators divide over why. Al-Qurtubi reports a group taking the repetition as emphasis, the way people say throw, throw, or hurry, hurry, and as in 102:3 and 102:4: no, you will come to know; then no, you will come to know. He names al-Farra' for this reading, calling it fullness and intensification. Ibn Kathir reads it the same way: Allah gave the news, then confirmed it. Al-Baghawi says it was repeated to confirm the promise and to magnify hope.",
            "bn": "এরপর বাক্যটি আবার আসে, আর কেন আসে তা নিয়ে তাফসীরকারদের মত দুই ভাগ। কুরতুবী একদলের কথা বলেন, যাঁরা পুনরাবৃত্তিকে জোর দেওয়া হিসেবে দেখেন। যেমন লোকে বলে, ছোড়ো ছোড়ো, তাড়াতাড়ি তাড়াতাড়ি। যেমন ১০২:৩ ও ১০২:৪ আয়াতে: কখনো নয়, শীঘ্রই তোমরা জানবে; আবার, কখনো নয়, শীঘ্রই তোমরা জানবে। এ মতের জন্য তিনি ফাররার নাম নেন, যিনি একে বলেন বিস্তার ও অতিশয়তা। ইবন কাসীরও তা-ই পড়েন: আল্লাহ খবরটি দিলেন, তারপর তা পাকা করলেন। বাগাভী বলেন, প্রতিশ্রুতিকে দৃঢ় করতে আর আশাকে বড় করতেই কথাটি দুবার এসেছে।"
          },
          {
            "en": "Another group, al-Qurtubi continues, builds on a habit of Arabic: a definite noun repeated is the same thing, and an indefinite noun repeated is another. He names Tha'lab for it, adding that the two are meant to strengthen hope and rouse patience. Al-'usr carries the article both times; yusr carries none. So the hardship is one and the eases are two. Al-Baghawi gives this as the explanation of the commentators, with a coin to show it: when you earn a dirham, you spend a dirham, and the second is another; earn a dirham, then spend the dirham, and it is the same one.",
            "bn": "কুরতুবী আরেক দলের কথা বলেন, যাঁদের ভিত্তি আরবি ভাষার একটি রীতি। নির্দিষ্ট বিশেষ্য দ্বিতীয়বার এলে সেটি একই জিনিস। অনির্দিষ্ট বিশেষ্য দ্বিতীয়বার এলে সেটি অন্য জিনিস। এ মতের জন্য তিনি সা'লাবের নাম নেন এবং বলেন, স্বস্তি দুটি হওয়ায় আশা আরও মজবুত হয়, ধৈর্যেও প্রেরণা জাগে। 'আল-উসর' দুবারই নির্দিষ্টবাচক 'আল' নিয়ে এসেছে, 'ইউসর' দুবারই এসেছে তা ছাড়া। তাই কষ্ট একটি, স্বস্তি দুটি। বাগাভী একে তাফসীরকারদের ব্যাখ্যা হিসেবে আনেন, আর বোঝান একটি মুদ্রা দিয়ে। কেউ যদি বলে, একটি দিরহাম কামালে একটি দিরহাম খরচ করি, তবে দ্বিতীয়টি আলাদা। আর যদি বলে, একটি দিরহাম কামালে সেই দিরহামটি খরচ করো, তবে দুটি একই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Hardship, Two Eases",
          "bn": "এক কষ্ট, দুই স্বস্তি"
        },
        "p": [
          {
            "en": "The inference travels with a saying: lan yaghliba 'usrun yusrayn, one hardship will never overcome two eases. At-Tabari gives it from al-Hasan as the words of the Prophet ﷺ when the verse came down: rejoice, ease has come to you; one hardship will never overcome two eases. In another of his chains, through Ma'mar, al-Hasan says the Prophet ﷺ came out one day glad and laughing, repeating it and reciting the two verses. Ibn Kathir quotes these and says plainly that they come from al-Hasan in mursal form, without the Companion who heard it.",
            "bn": "এই সিদ্ধান্তের সাথে একটি বাণী জড়িয়ে আছে: লান ইয়াগলিবা উসরুন ইউসরাইন, একটি কষ্ট কখনো দুটি স্বস্তিকে হারাতে পারবে না। তাবারী হাসান বসরী থেকে এটি নবী ﷺ-এর কথা হিসেবে আনেন, আয়াতটি নাযিল হলে তিনি বলেছিলেন: সুসংবাদ নাও, তোমাদের কাছে স্বস্তি এসে গেছে; একটি কষ্ট কখনো দুটি স্বস্তিকে হারাতে পারবে না। মা'মারের মাধ্যমে আসা তাঁর আরেকটি সনদে হাসান বলেন, নবী ﷺ একদিন খুশিমনে হাসতে হাসতে বেরিয়ে এলেন, কথাটি বারবার বলছিলেন আর আয়াত দুটি তিলাওয়াত করছিলেন। ইবন কাসীর এগুলো উদ্ধৃত করে স্পষ্ট বলে দেন, এগুলো হাসান থেকে মুরসাল আকারে এসেছে, অর্থাৎ যে সাহাবী শুনেছিলেন তাঁর নাম সনদে নেই।"
          },
          {
            "en": "Qatadah's version, in both at-Tabari and Ibn Kathir, opens with the words it was mentioned to us that the Messenger of Allah ﷺ gave his Companions this verse as good news. Ibn Kathir also reports al-Hasan saying: they used to say, one hardship does not overcome two eases. These are reports, and their chains are what the commentators show them to be; this article does not raise them above that. Ma'arif al-Qur'an retells the al-Hasan narration and adds that two eases does not mean twice as much ease. It means manifold ease.",
            "bn": "কাতাদার বর্ণনা তাবারী ও ইবন কাসীর দুজনের কাছেই আছে, আর তা শুরু হয় এভাবে: আমাদের কাছে উল্লেখ করা হয়েছে যে রাসূলুল্লাহ ﷺ এ আয়াত দিয়ে সাহাবীদের সুসংবাদ দিয়েছিলেন। ইবন কাসীর হাসানের আরেকটি কথাও আনেন: তাঁরা বলতেন, একটি কষ্ট দুটি স্বস্তিকে হারাতে পারে না। এগুলো বর্ণনা, আর তাফসীরকারেরা এদের সনদ যেমন দেখিয়েছেন, এগুলোর মান ততটুকুই। এ লেখা তার চেয়ে বেশি দাবি করে না। মাআরিফুল কুরআন হাসানের বর্ণনাটি আবার বলে এবং যোগ করে, দুই স্বস্তি মানে দ্বিগুণ স্বস্তি নয়, বরং বহুগুণ স্বস্তি।"
          },
          {
            "en": "The same words come down as sayings of Companions. Al-Qurtubi reports, with no chain, Ibn 'Abbas giving them as Allah's speech: I created a single hardship and I created two eases, and a hardship will never overcome two eases. He also reports that Abu 'Ubaydah ibn al-Jarrah wrote to 'Umar ibn al-Khattab about the gathering armies of the Romans and his fear of them. 'Umar wrote back that whatever hardship comes down on a believing servant, Allah makes relief after it, that a hardship will never overcome two eases, and he quoted 3:200: be patient, outlast in patience, stand firm, and fear Allah.",
            "bn": "একই কথা সাহাবীদের বাণী হিসেবেও এসেছে। কুরতুবী কোনো সনদ ছাড়া ইবন আব্বাস (রাঃ)-এর কথা আনেন, যেখানে তিনি এটিকে আল্লাহর বাণী হিসেবে বলেন: আমি একটিমাত্র কষ্ট সৃষ্টি করেছি আর দুটি স্বস্তি সৃষ্টি করেছি, কষ্ট কখনো দুই স্বস্তিকে হারাতে পারবে না। কুরতুবী আরও বর্ণনা করেন, আবু উবাইদা ইবনুল জাররাহ (রাঃ) রোমানদের জমায়েত হওয়া বাহিনী আর তাদের নিয়ে নিজের আশঙ্কার কথা জানিয়ে উমর ইবনুল খাত্তাব (রাঃ)-কে চিঠি লেখেন। জবাবে উমর (রাঃ) লেখেন, মুমিন বান্দার উপর যে কষ্টই নামুক, আল্লাহ তার পরে মুক্তি দেন, আর কষ্ট কখনো দুই স্বস্তিকে হারাতে পারবে না। সাথে তিনি উদ্ধৃত করেন ৩:২০০: ধৈর্য ধরো, ধৈর্যে অটল থাকো, পাহারায় থাকো আর আল্লাহকে ভয় করো।"
          }
        ]
      },
      {
        "h": {
          "en": "If Hardship Entered a Hole",
          "bn": "কষ্ট যদি গর্তে ঢোকে"
        },
        "p": [
          {
            "en": "Ibn Mas'ud's saying carries the most memorable picture. At-Tabari gives it through Mu'awiyah ibn Qurrah, from a man left unnamed, from 'Abd Allah ibn Mas'ud: if hardship entered a hole, ease would come until it entered upon it, because Allah says, so indeed, with hardship is ease. Al-Qurtubi reports it with an oath, by Him in whose hand is my soul, and al-Baghawi without the oath; both have ease seeking hardship out until it enters, and both close the saying with the words: a hardship will never overcome two eases.",
            "bn": "ইবন মাসউদ (রাঃ)-এর কথায় ছবিটা সবচেয়ে মনে রাখার মতো। তাবারী এটি আনেন মুআবিয়া ইবন কুররা থেকে, তিনি এক অনামা ব্যক্তি থেকে, তিনি আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে: কষ্ট যদি কোনো গর্তে ঢুকে পড়ে, স্বস্তি এসে তার কাছে ঢুকে পড়বে, কেননা আল্লাহ বলেন, নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি। কুরতুবী কথাটি এনেছেন শপথসহ: সেই সত্তার কসম যাঁর হাতে আমার প্রাণ। বাগাভী এনেছেন শপথ ছাড়া। দুজনের বর্ণনাতেই স্বস্তি কষ্টকে খুঁজে খুঁজে তার কাছে ঢুকে পড়ে, আর দুজনেই কথাটি শেষ করেন এভাবে: কষ্ট কখনো দুই স্বস্তিকে হারাতে পারবে না।"
          },
          {
            "en": "Ibn Kathir also records the image as the Prophet's own words ﷺ, from Anas, with the verses said to have been revealed after it, through Ibn Abi Hatim and al-Bazzar. He weighs it himself. Al-Bazzar knew it from Anas only through 'A'idh ibn Shurayh, of whom Abu Hatim ar-Razi said there is weakness in his hadith; Shu'bah, Ibn Kathir adds, narrated it as Ibn Mas'ud's own saying. This article therefore gives no occasion of revelation for these verses, and it keeps the hole as a Companion's word.",
            "bn": "ইবন কাসীর ছবিটি আনাস (রাঃ) থেকে নবী ﷺ-এর নিজের কথা হিসেবেও উল্লেখ করেন, ইবন আবী হাতিম ও বাযযারের সূত্রে, সাথে এ দাবিও যে এরপরই আয়াত দুটি নাযিল হয়। তবে তিনি নিজেই বর্ণনাটি যাচাই করেন। বাযযার আনাস (রাঃ) থেকে এটি কেবল আইয ইবন শুরাইহের মাধ্যমে জানতেন, আর আবু হাতিম রাযী তাঁর সম্পর্কে বলেছেন, তাঁর হাদীসে দুর্বলতা আছে। ইবন কাসীর আরও জানান, শু'বা এটি বর্ণনা করেছেন ইবন মাসউদ (রাঃ)-এর নিজের কথা হিসেবে। তাই এ লেখা এ আয়াত দুটির কোনো শানে নুযূল দিচ্ছে না, আর গর্তের ছবিটিকে রাখছে একজন সাহাবীর কথা হিসেবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Horseman and the Sword",
          "bn": "অশ্বারোহী আর তরবারি"
        },
        "p": [
          {
            "en": "Not everyone accepted the rule. Al-Baghawi reports Abu 'Ali al-Hasan ibn Yahya al-Jurjani, author of an-Nazm, saying that people had talked about the saying and produced nothing but the definite and indefinite argument, which he calls a flawed argument. If a man says, with the horseman is a sword, with the horseman is a sword, that does not make the horseman single and the swords two. Al-Qurtubi reports the same objection from a group, al-Jurjani among them.",
            "bn": "সবাই এই নিয়ম মেনে নেননি। বাগাভী 'আন-নাযম' গ্রন্থের লেখক আবু আলী হাসান ইবন ইয়াহইয়া জুরজানীর কথা আনেন। তিনি বলেন, লোকে এ বাণী নিয়ে অনেক কথা বলেছে, কিন্তু নির্দিষ্ট আর অনির্দিষ্ট বিশেষ্যের যুক্তি ছাড়া কিছুই দাঁড় করাতে পারেনি। তাঁর মতে এ যুক্তি ত্রুটিপূর্ণ। কেউ যদি বলে, অশ্বারোহীর সাথে আছে তরবারি, অশ্বারোহীর সাথে আছে তরবারি, তাতে এটা প্রমাণ হয় না যে অশ্বারোহী একজন আর তরবারি দুটি। কুরতুবীও একই আপত্তি একদল আলিমের নামে বর্ণনা করেন, যাঁদের মধ্যে জুরজানীও আছেন।"
          },
          {
            "en": "Al-Jurjani then explains the saying another way. The Prophet ﷺ was sent with little means, and Quraysh taunted him for it, offering to gather wealth for him until he was among the richest in Makkah. He grieved, thinking his people denied him because of his poverty. So Allah counted His favours and promised him wealth: the first verse means, let what they say not grieve you, for with hardship is ease in this world, soon. Allah fulfilled it; al-Baghawi says He opened the Arab towns to him, al-Qurtubi names the Hijaz and Yemen, until he would give away hundreds of camels.",
            "bn": "এরপর জুরজানী বাণীটির অন্য ব্যাখ্যা দেন। নবী ﷺ প্রেরিত হয়েছিলেন অল্প সম্বল নিয়ে, আর কুরাইশ এ নিয়ে তাঁকে খোঁটা দিত। তারা এমনও বলেছিল, তাঁর জন্য সম্পদ জোগাড় করে দেবে, যাতে তিনি মক্কার সবচেয়ে ধনীদের একজন হন। এতে তিনি দুঃখ পান। তাঁর মনে হয়েছিল, দারিদ্র্যের কারণেই তাঁর কওম তাঁকে মিথ্যাবাদী বলছে। তখন আল্লাহ নিজের অনুগ্রহগুলো গুনিয়ে তাঁকে সচ্ছলতার প্রতিশ্রুতি দিলেন। প্রথম আয়াতের মানে: তাদের কথায় দুঃখ পেয়ো না, কষ্টের সাথে আছে এই দুনিয়াতেই অচিরে আসা স্বস্তি। আল্লাহ সে কথা রেখেছেন। বাগাভী বলেন, আরবের জনপদগুলো তাঁর জন্য খুলে দেওয়া হয়। কুরতুবী নাম নেন হিজায ও ইয়েমেনের। একসময় তিনি শত শত উট দান করতেন।"
          },
          {
            "en": "The second verse, he argues, begins afresh, since no fa or wa joins it to the first: it is a promise to all believers, hardship in this world and ease in the Hereafter, and sometimes the two eases meet. One hardship will never overcome two eases then means it may overcome the worldly ease, but never the ease of the Hereafter, which lasts. Al-Qurtubi adds another pairing, introduced with or it may be said: the hardship of the Makkans driving the Prophet ﷺ out, and the ease of his entry on the day of the conquest with ten thousand men.",
            "bn": "জুরজানীর যুক্তি, দ্বিতীয় আয়াতটি নতুন করে শুরু হয়েছে, কারণ 'ফা' বা 'ওয়া' কিছুই একে প্রথমটির সাথে জোড়েনি। এটি সব মুমিনের জন্য প্রতিশ্রুতি: দুনিয়ায় কষ্ট, আখিরাতে স্বস্তি। আর কখনো কখনো দুই স্বস্তি একসাথেও মেলে। তখন 'একটি কষ্ট কখনো দুটি স্বস্তিকে হারাতে পারবে না' কথার মানে দাঁড়ায়: কষ্ট দুনিয়ার স্বস্তিকে হয়তো হারাতে পারে, কিন্তু আখিরাতের স্বস্তিকে কখনো নয়, কারণ তা স্থায়ী। কুরতুবী 'অথবা বলা যায়' বলে আরেকটি জোড়ার কথা আনেন। কষ্ট হলো মক্কাবাসীদের হাতে নবী ﷺ-এর বহিষ্কার, আর স্বস্তি হলো বিজয়ের দিন ১০ হাজার মানুষ সাথে নিয়ে তাঁর মক্কায় প্রবেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hardship, Every Hardship",
          "bn": "কার কষ্ট, নাকি সব কষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari reads the promise as spoken to the Prophet ﷺ in his own trial: with the hardship you are in, of struggle against these idolaters, there is hope and relief, that Allah will give you victory over them until they yield to the truth you brought them. Al-Baghawi, on 94:6, glosses it in almost the same words. Al-Muyassar keeps the setting just as close, with the harm of enemies and relief after constriction. Al-Qurtubi, for his part, glosses the ease of the first verse as plenty and wealth.",
            "bn": "তাবারী প্রতিশ্রুতিটিকে পড়েন নবী ﷺ-এর নিজের পরীক্ষার প্রেক্ষাপটে। আল্লাহ তাঁকে বলছেন: এই মুশরিকদের সাথে সংগ্রামের যে কঠিন অবস্থায় তুমি আছ, তার সাথেই আছে আশা ও মুক্তি। আল্লাহ তোমাকে তাদের উপর বিজয় দেবেন, যতক্ষণ না তারা তোমার আনা সত্যের কাছে নত হয়। বাগাভী ৯৪:৬ আয়াতে প্রায় একই ভাষায় ব্যাখ্যা দেন। মুয়াসসারও প্রেক্ষাপটকে একই রকম কাছাকাছি রাখে: শত্রুদের দেওয়া কষ্ট, আর সংকীর্ণতার পরে মুক্তি। কুরতুবী আবার প্রথম আয়াতের স্বস্তির অর্থ করেন প্রাচুর্য ও সচ্ছলতা।"
          },
          {
            "en": "The article al- in al-'usr is then read two ways. As-Sa'di takes it as the article of all-inclusiveness: every hardship, however far its difficulty reaches, has ease bound to it at its end. Ma'arif al-Qur'an takes it as the article of prior knowledge, pointing to the known hardship of the Prophet ﷺ and his Companions, and says Allah kept His promise to them so that the world saw manifold ease follow each of their hardships. Both are readings of the fetched texts, and this article keeps them side by side without choosing.",
            "bn": "'আল-উসর' শব্দের 'আল' নিয়েও দুই রকম পাঠ আছে। সা'দীর মতে এটি সর্বব্যাপকতার 'আল'। অর্থাৎ যেকোনো কষ্ট, তার কাঠিন্য যত দূরই গড়াক, শেষে স্বস্তি তার সাথে বাঁধা থাকে। মাআরিফুল কুরআনের মতে এটি পূর্বপরিচিতির 'আল', যা ইঙ্গিত করে নবী ﷺ ও তাঁর সাহাবীদের সেই জানা কষ্টের দিকে। সেখানে আরও বলা হয়েছে, আল্লাহ তাঁদের সাথে এমনভাবে প্রতিশ্রুতি রক্ষা করেছেন যে দুনিয়া দেখেছে, তাঁদের প্রতিটি কষ্টের পরে কীভাবে বহুগুণ স্বস্তি এসেছে। দুটিই সংগৃহীত তাফসীরের পাঠ। এ লেখা কোনোটিকে বেছে না নিয়ে দুটিকেই পাশাপাশি রাখে।"
          },
          {
            "en": "Ma'arif then turns to the reader whose ease has not come. That does not contradict the verse, it says; the principle still holds, and a person should meet hardship with fortitude, rely on Allah with a pure heart, hold high hopes of His grace, and not despair of His mercy if success is delayed. As-Sa'di also cites a saying of the Prophet ﷺ that pairs relief with distress and ease with hardship. This article could not confirm that wording in a collection it was able to check, so it records his citation and quotes no more of it.",
            "bn": "এরপর মাআরিফুল কুরআন সেই পাঠকের দিকে ফেরে, যার স্বস্তি এখনো আসেনি। সেখানে বলা হয়েছে, এতে আয়াতের সাথে কোনো বিরোধ নেই, আল্লাহর নিয়ম এখনো বহাল। মানুষের কাজ হলো কষ্টের মুখে অবিচল থাকা, খাঁটি মনে আল্লাহর উপর ভরসা রাখা, তাঁর অনুগ্রহের বড় আশা রাখা, আর সাফল্য দেরিতে এলে তাঁর রহমত থেকে নিরাশ না হওয়া। সা'দী নবী ﷺ-এর একটি বাণীও উল্লেখ করেন, যাতে মুক্তিকে জোড়া হয়েছে বিপদের সাথে, আর স্বস্তিকে কষ্টের সাথে। যাচাই করা সম্ভব হয়েছে এমন কোনো হাদীস সংকলনে এ শব্দগুলো নিশ্চিত করা যায়নি। তাই এখানে কেবল তাঁর উল্লেখের কথাই রাখা হলো, এর বেশি উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Stand, Then Long",
          "bn": "তারপর দাঁড়াও, তারপর আকাঙ্ক্ষা করো"
        },
        "p": [
          {
            "en": "The surah closes with 94:7 and 94:8: fa-idha faraghta fa-nsab, wa-ila rabbika fa-rghab. Ibn Kathir's abridged commentary explains the first: when you have finished your worldly affairs and broken away from their routine, rise for worship and stand in it with zeal and full devotion. The second he explains as making your intention and your desire pure for your Lord. He cites Mujahid as well: when you are free of worldly affairs and have stood to pray, then stand for your Lord.",
            "bn": "সূরাটি শেষ হয় ৯৪:৭ ও ৯৪:৮ আয়াতে: ফাইযা ফারাগতা ফানসাব, ওয়া ইলা রাব্বিকা ফারগাব। ইবন কাসীরের সংক্ষিপ্ত তাফসীর প্রথম অংশের ব্যাখ্যা দেয় এভাবে: দুনিয়ার কাজকর্ম শেষ করে তার রুটিন থেকে বেরিয়ে এলে ইবাদতের জন্য উঠে দাঁড়াও, পূর্ণ আগ্রহ আর একাগ্রতা নিয়ে তাতে লেগে থাকো। দ্বিতীয় অংশের অর্থ তাঁর মতে, নিয়ত আর আকাঙ্ক্ষাকে রবের জন্য খাঁটি করে নেওয়া। তিনি মুজাহিদের কথাও আনেন: দুনিয়ার কাজ থেকে অবসর পেয়ে নামাযে দাঁড়ালে তোমার রবের জন্য দাঁড়াও।"
          },
          {
            "en": "Read in order, the surah moves from favours already given, to a promise said twice, to worship and longing turned towards the Lord. Whichever reading of the repetition a reader follows, emphasis with al-Farra' or two eases with Tha'lab, the reports at-Tabari and Ibn Kathir carry present the verse as good news given to the Companions, and as-Sa'di calls it a great glad tiding. What it asks of the listener, on Ma'arif's account, is fortitude, reliance and hope; the closing verse gives that hope its direction.",
            "bn": "ক্রম ধরে পড়লে দেখা যায়, সূরাটি এগোয় আগেই দেওয়া অনুগ্রহ থেকে দুবার বলা প্রতিশ্রুতির দিকে, তারপর রবের দিকে ফেরানো ইবাদত ও আকাঙ্ক্ষার দিকে। পুনরাবৃত্তির যে পাঠই নেওয়া হোক, ফাররার মতো জোর দেওয়া হিসেবে কিংবা সা'লাবের মতো দুই স্বস্তি হিসেবে, তাবারী ও ইবন কাসীরের আনা বর্ণনাগুলোতে আয়াতটি সাহাবীদের দেওয়া সুসংবাদ। সা'দী একে বলেন এক বিরাট সুসংবাদ। মাআরিফুল কুরআনের ভাষায়, শ্রোতার কাছে এর দাবি অবিচলতা, ভরসা আর আশা। আর শেষ আয়াতটি সেই আশাকে ঠিক দিকে ফিরিয়ে দেয়।"
          }
        ]
      }
    ]
  },
  "94:7": {
    "sections": [
      {
        "h": {
          "en": "Between Promise and Longing",
          "bn": "প্রতিশ্রুতি আর আকাঙ্ক্ষার মাঝখানে"
        },
        "p": [
          {
            "en": "Fa-idha faraghta fa-nsab: so when you have finished, exert yourself. The verse stands between two others that have their own reflections. Before it comes the promise said twice, that with hardship is ease (94:5 and 94:6). After it comes the longing that is to go to the Lord alone (94:8). Between the relief and the longing the surah places a command, and the command is about effort. It does not say what has been finished, and it does not say what the effort should be spent on. Nearly everything the commentators discuss here comes from those two silences.",
            "bn": "ফাইযা ফারাগতা ফানসাব: অতএব যখন আপনি অবসর পাবেন, তখন পরিশ্রমে লেগে যান। আয়াতটির দুই পাশে এমন আয়াত আছে, যেগুলোর আলাদা আলোচনা রয়েছে। আগে দুবার বলা প্রতিশ্রুতি, কষ্টের সাথেই স্বস্তি আছে (৯৪:৫ ও ৯৪:৬)। পরে সেই আকাঙ্ক্ষা, যা যাবে একমাত্র রবের দিকে (৯৪:৮)। স্বস্তি আর আকাঙ্ক্ষার মাঝখানে সূরা বসিয়েছে একটি আদেশ, আর সে আদেশ পরিশ্রমের। কোন কাজ শেষ হলো, আয়াত তা বলে না। পরিশ্রমটা কিসে লাগবে, তা-ও বলে না। তাফসীরকারদের প্রায় সব আলোচনা এই দুটি না-বলা কথা ঘিরে।"
          },
          {
            "en": "Whose command is it? As-Sa'di answers in his opening line: Allah commanded His Messenger ﷺ first, and the believers as his followers, to thank Him and to carry out what His favours require. On this reading the effort is a form of thanks for the chest, the burden and the name of the surah's first verses. Al-Wasit ties the verse to the same list: after counting those great favours, Allah commanded His Prophet ﷺ to strive in worship, urging him and, in his person, those who follow him to keep up good deeds without breaking off.",
            "bn": "আদেশটা কার জন্য? সা'দী শুরুতেই জবাব দেন: আল্লাহ মূলত তাঁর রাসূল ﷺ-কে, আর তাঁর অনুসারী হিসেবে মুমিনদেরও আদেশ দিয়েছেন তাঁর শোকর আদায় করতে এবং তাঁর নিয়ামতের হক পূরণ করতে। এভাবে পড়লে এ পরিশ্রম নিজেই এক শোকর, সূরার শুরুর সেই খুলে দেওয়া বুক, নামিয়ে দেওয়া বোঝা আর উঁচু করা নামের জন্য। আল-ওয়াসীতও আয়াতটিকে ওই তালিকার সঙ্গে জোড়ে: বড় বড় নিয়ামত গোনানোর পর আল্লাহ তাঁর নবী ﷺ-কে ইবাদতে চেষ্টা করতে বলেছেন। উদ্দেশ্য, তিনি এবং তাঁর মাধ্যমে তাঁর অনুসারীরা যেন নেক আমল চালিয়ে যান, মাঝপথে ছেড়ে না দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Emptied Vessel, a Tired Body",
          "bn": "খালি পাত্র, ক্লান্ত শরীর"
        },
        "p": [
          {
            "en": "Al-Wasit goes back to the root of the first verb. Faragh, it says, is originally the emptiness of a vessel once the food or anything else in it is gone; here it means being clear of the tasks that keep a person occupied. As-Sa'di carries that emptiness inward. He explains the verse as: when you are free of your occupations, and nothing is left in your heart to hold it back, then strive in worship and supplication. A person can close the shop and still carry it in his head. In as-Sa'di's reading the heart too has been set down.",
            "bn": "আল-ওয়াসীত প্রথম ক্রিয়াটির গোড়ায় ফিরে যায়। তার ভাষায়, ফারাগ মূলত পাত্র খালি হওয়া, ভেতরের খাবার বা অন্য কিছু ফুরিয়ে গেলে যেমন হয়। এখানে অর্থ, যেসব কাজ মানুষকে ব্যস্ত রাখে সেগুলো থেকে মুক্ত হওয়া। সা'দী এই খালি হওয়াকে অন্তর পর্যন্ত নিয়ে যান। তাঁর ব্যাখ্যা: যখন আপনার ব্যস্ততা থেকে অবসর পাবেন, আর অন্তরে বাধা দেওয়ার মতো কিছু থাকবে না, তখন ইবাদত আর দোয়ায় চেষ্টা করুন। দোকান বন্ধ করেও মানুষ দোকানটা মাথায় বয়ে বেড়াতে পারে। সা'দীর ব্যাখ্যায় মনের বোঝাটাও নামিয়ে রাখা হয়েছে।"
          },
          {
            "en": "The second verb comes from nasab. Al-Baghawi glosses it with the plainest word he has: fa-t'ab, tire yourself, for nasab is tiredness. Al-Wasit widens it a little: tiredness, and striving to reach what is sought. Others give the sense without the fatigue. The Muyassar has be earnest in worship, and al-Qurtubi, passing on Ibn 'Abbas (RA) and Qatada, has go to great lengths in supplication. The same noun names the tiredness that never touches the people of the Garden; the reflection on 35:35 follows it through the Qur'an. Here it is asked for, and it is asked for in this life.",
            "bn": "দ্বিতীয় ক্রিয়াটি এসেছে নাসাব থেকে। বাগাভী একেবারে সোজা শব্দে অর্থ করেন: ফাতআব, নিজেকে ক্লান্ত করুন, কারণ নাসাব মানে ক্লান্তি। আল-ওয়াসীত অর্থটা একটু বাড়ায়: ক্লান্তি, আর যা চাওয়া হচ্ছে তা পাওয়ার চেষ্টা। অন্যরা ক্লান্তির কথা না তুলে মর্মটুকু দেন। মুয়াসসার বলে, ইবাদতে মন দিয়ে লেগে যান। কুরতুবী ইবন আব্বাস (রাঃ) ও কাতাদার কথা আনেন: দোয়ায় যতদূর পারেন এগিয়ে যান। জান্নাতবাসীদের যে ক্লান্তি কখনো ছোঁয় না, তার নামও এই শব্দ। কুরআনে শব্দটি কোথায় কোথায় এসেছে, ৩৫:৩৫ আয়াতের আলোচনায় তা আছে। এখানে সেই ক্লান্তিই চাওয়া হচ্ছে, এই জীবনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Still on the Prayer Mat",
          "bn": "নামাযের ঠিক পরেই"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the people of interpretation differed, and he sets out their views in groups. The first hears: when you have finished your prayer, exert yourself before your Lord in supplication and ask Him for what you need. He relays it from Ibn 'Abbas (RA), who says in one report, when you have finished the prayer made obligatory on you, ask Allah, turn to Him in longing and exert yourself for Him. Qatada says the Prophet ﷺ was commanded, once he finished his prayer, to go to great lengths in his supplication. Al-Baghawi adds Muqatil and al-Kalbi to this group.",
            "bn": "তাবারী সোজাসুজি বলেন, ব্যাখ্যাকারেরা এখানে একমত নন। তিনি তাঁদের মতগুলো দলে দলে সাজিয়ে দেন। প্রথম দল শোনে: নামায শেষ হলে আপনার রবের সামনে দোয়ায় পরিশ্রম করুন, আপনার যা দরকার তাঁর কাছে চান। কথাটি তিনি আনেন ইবন আব্বাস (রাঃ) থেকে। একটি বর্ণনায় তিনি বলেন, আপনার উপর ফরজ করা নামায শেষ হলে আল্লাহর কাছে চান, তাঁর দিকে আকাঙ্ক্ষা নিয়ে ফিরুন, তাঁর জন্য পরিশ্রম করুন। কাতাদা বলেন, নবী ﷺ-কে আদেশ করা হয়েছিল, নামায শেষ হলে তিনি যেন দোয়ায় যতদূর সম্ভব এগিয়ে যান। বাগাভী এ দলে মুকাতিল ও কালবীর নামও যোগ করেন।"
          },
          {
            "en": "Two voices place the moment a little earlier, before the prayer has closed. In at-Tabari, ad-Dahhak says: from the written prayer, before you give the salam, then exert yourself. In al-Baghawi, ash-Sha'bi says: when you have finished the tashahhud, supplicate for your life in this world and your hereafter. A hadith that none of these commentaries attaches to the verse shows that place in the prayer. In Sahih al-Bukhari (835), 'Abdullah (RA) relates how the Prophet ﷺ taught them the words of the tashahhud, and that after it the worshipper picks the supplication he likes best.",
            "bn": "দুজনের কথায় মুহূর্তটা আরেকটু আগে, নামায তখনো পুরোপুরি শেষ হয়নি। তাবারীর বর্ণনায় দাহহাক বলেন: ফরজ নামায থেকে, সালাম ফেরানোর আগে, তখন পরিশ্রম করুন। বাগাভীর বর্ণনায় শা'বী বলেন: তাশাহহুদ শেষ হলে আপনার দুনিয়া ও আখিরাতের জন্য দোয়া করুন। নামাযের ওই জায়গাটি একটি হাদীসে দেখা যায়, যদিও এসব তাফসীরের কেউ তা এ আয়াতের সঙ্গে জোড়েননি। সহীহ বুখারীতে (৮৩৫) আবদুল্লাহ (রাঃ) জানান, নবী ﷺ তাঁদের তাশাহহুদের কথাগুলো শিখিয়েছিলেন, আর তার পরে মুসল্লি নিজের সবচেয়ে পছন্দের দোয়াটি বেছে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Home From the Struggle",
          "bn": "জিহাদ থেকে ফিরে"
        },
        "p": [
          {
            "en": "At-Tabari's second group hears a different ending: when you have finished the struggle against your enemy, exert yourself in the worship of your Lord. He gives it from al-Hasan, who says the Prophet ﷺ was commanded, once he finished a campaign, to strive in supplication and worship, and from Ibn Zayd, passing on his father's words. Ibn Kathir names Zayd ibn Aslam and ad-Dahhak for it. A return from danger is a moment when anyone would expect to be left alone. In this reading it is also a moment for standing before Allah.",
            "bn": "তাবারীর দ্বিতীয় দল শেষ হওয়া কাজটাকে অন্যভাবে শোনে: শত্রুর বিরুদ্ধে জিহাদ শেষ হলে আপনার রবের ইবাদতে পরিশ্রম করুন। কথাটি তিনি আনেন হাসান থেকে। হাসান বলেন, নবী ﷺ-কে আদেশ করা হয়েছিল, অভিযান শেষ হলে তিনি যেন দোয়া ও ইবাদতে চেষ্টা করেন। ইবন যায়দও তাঁর বাবার কথা হিসেবে এটি জানান। ইবন কাসীর এ মতে যায়দ ইবন আসলাম ও দাহহাকের নাম নেন। বিপদ থেকে ফিরে মানুষ সাধারণত একটু একা থাকতে চায়। এই ব্যাখ্যায় সেটি আল্লাহর সামনে দাঁড়ানোরও সময়।"
          },
          {
            "en": "The reading concerns what comes after fighting has ended. It tells the Prophet ﷺ to turn from it to prayer, and it licenses nothing against any person or community today. It also shows how loosely these names sit in their groups. Al-Hasan appears here, yet al-Qurtubi reports from him something close to the third reading as well. Qatada is quoted for the prayer and for the struggle. Ad-Dahhak stands with the prayer in at-Tabari and with the struggle in Ibn Kathir. The early scholars may have been giving examples of one command, though the commentaries do not say so.",
            "bn": "ব্যাখ্যাটি লড়াই শেষ হওয়ার পরের কথা বলে। তা নবী ﷺ-কে লড়াই থেকে নামাযের দিকে ফিরতে বলে। আজকের কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এখানে আরেকটা জিনিস চোখে পড়ে: নামগুলো এক দলে আটকে থাকে না। হাসান এই দলে আছেন, আবার কুরতুবী তাঁর কাছ থেকে তৃতীয় মতের কাছাকাছি কথাও আনেন। কাতাদার নাম নামাযের মতেও আছে, জিহাদের মতেও। দাহহাক তাবারীর কাছে নামাযের দলে, ইবন কাসীরের কাছে জিহাদের দলে। হতে পারে, তাঁরা একই আদেশের নানা উদাহরণ দিচ্ছিলেন। তবে তাফসীরগুলো সে কথা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Supper Is Served",
          "bn": "আগে রাতের খাবার"
        },
        "p": [
          {
            "en": "The third group hears ordinary life: when you have finished with the affairs of your world, exert yourself in the worship of your Lord. At-Tabari gives it from Mujahid by way of Mansur, and in two of those reports Mujahid adds a single word, pray. In another he says: when you have finished with worldly matters and stood up to pray, make your desire and your intention His. Ibn Kathir puts this reading first and fills it out: cut the ties of those occupations, then rise to worship with energy, with a mind at rest, and with intention and longing kept pure for your Lord.",
            "bn": "তৃতীয় দল শোনে রোজকার জীবনের কথা: দুনিয়ার কাজ শেষ হলে আপনার রবের ইবাদতে পরিশ্রম করুন। তাবারী এটি আনেন মুজাহিদ থেকে, মানসূরের মাধ্যমে। তার দুটি বর্ণনায় মুজাহিদ শুধু একটি শব্দ যোগ করেন: নামায পড়ুন। আরেকটিতে বলেন, দুনিয়ার কাজ শেষ করে যখন নামাযে দাঁড়াবেন, তখন আপনার আকাঙ্ক্ষা আর নিয়ত তাঁর জন্যই রাখুন। ইবন কাসীর এই ব্যাখ্যাটি সবার আগে এনে খুলে বলেন: ওসব ব্যস্ততার বাঁধন কেটে ফেলুন, তারপর উদ্যম নিয়ে, শান্ত মনে ইবাদতে দাঁড়ান, আর নিয়ত ও আকাঙ্ক্ষা আপনার রবের জন্য খাঁটি রাখুন।"
          },
          {
            "en": "To show what a mind at rest means, Ibn Kathir sets two sayings beside the verse as things of the same kind, not as comments on it. One, in Sahih Muslim (560), is described in the reflection on 94:8. The other he gives in words close to those of Sahih al-Bukhari (671), where 'A'isha (RA) narrates that the Prophet ﷺ said: \"If supper is served, and Iqama is pronounced one should start with the supper.\" A hungry man at prayer has not finished yet. Seen this way, eating first is part of getting ready to stand well.",
            "bn": "শান্ত মন বলতে কী বোঝায়, তা দেখাতে ইবন কাসীর আয়াতের পাশে দুটি হাদীস রাখেন। এগুলো আয়াতের ব্যাখ্যা নয়, একই ধরনের কথা। একটি সহীহ মুসলিমে (৫৬০), তার কথা ৯৪:৮ আয়াতের আলোচনায় আছে। অন্যটি তিনি যে শব্দে আনেন, তা সহীহ বুখারীর (৬৭১) শব্দের কাছাকাছি। সেখানে আয়েশা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"রাতের খাবার সামনে রাখা হলে আর নামাযের ইকামত হয়ে গেলে আগে খাবার দিয়ে শুরু করো।\" (আমাদের অনুবাদ) ক্ষুধা নিয়ে যে নামাযে দাঁড়ায়, তার অবসর এখনো হয়নি। এভাবে দেখলে আগে খেয়ে নেওয়াটাও ভালোভাবে দাঁড়ানোর প্রস্তুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Duties First, Then the Night",
          "bn": "আগে ফরজ, তারপর রাত"
        },
        "p": [
          {
            "en": "Ibn Mas'ud (RA) fits none of the three groups neatly, and at-Tabari does not list him. Al-Qurtubi, al-Baghawi and Ibn Kathir all relay his words: when you have finished the obligatory duties, exert yourself in standing the night. What is finished here is worship, and what follows is more worship, in the hours when nobody is asking for it. Ibn Kathir knows a second report from him, in which the exertion and the longing come after the prayer, while you are still sitting. That report brings him close to Ibn 'Abbas (RA).",
            "bn": "ইবন মাসঊদ (রাঃ)-এর কথা তিন দলের কোনোটিতেই ঠিকঠাক বসে না, তাবারীও তাঁকে তালিকায় আনেননি। কুরতুবী, বাগাভী আর ইবন কাসীর তিনজনই তাঁর কথাটি জানান: ফরজগুলো শেষ হলে রাতের নামাযে পরিশ্রম করুন। এখানে যা শেষ হচ্ছে তা ইবাদত, পরে যা আসছে তা-ও ইবাদত, এমন সময়ে যখন কেউ তার দাবি করছে না। ইবন কাসীর তাঁর থেকে আরেকটি বর্ণনা জানেন। সেখানে পরিশ্রম আর আকাঙ্ক্ষা আসে নামায শেষ করার পর, বসা অবস্থাতেই। এ বর্ণনায় তিনি ইবন আব্বাস (রাঃ)-এর কাছাকাছি চলে আসেন।"
          },
          {
            "en": "Al-Kalbi, in al-Qurtubi and al-Baghawi, hears the largest task of all: when you have finished conveying the message, exert yourself, meaning seek forgiveness. What he tells the Prophet ﷺ to ask for, in al-Qurtubi's wording, repeats the phrase of 47:19, for himself and for the believing men and women. We notice that 110:1 to 110:3 has a like order: help and victory come, and then glorify and seek forgiveness. Al-Qurtubi also relays al-Junayd in one line: when you have finished with the affairs of people, strive in worshipping the One who is True.",
            "bn": "কুরতুবী ও বাগাভীর বর্ণনায় কালবী শোনেন সবচেয়ে বড় কাজটির কথা: রিসালাত পৌঁছে দেওয়া শেষ হলে পরিশ্রম করুন, অর্থাৎ ইস্তিগফার করুন। নবী ﷺ কার জন্য মাগফিরাত চাইবেন, কুরতুবীর শব্দে তা ৪৭:১৯ আয়াতেরই কথা: নিজের জন্য, আর মুমিন পুরুষ ও মুমিন নারীদের জন্য। আমাদের চোখে পড়ে, ১১০:১ থেকে ১১০:৩ আয়াতেও ক্রমটা এমন: সাহায্য ও বিজয় আসে, তারপর তাসবীহ আর ইস্তিগফারের আদেশ। কুরতুবী একটি বাক্যে জুনায়দের কথাও আনেন: মানুষের কাজ থেকে অবসর পেলে সত্য রবের ইবাদতে চেষ্টা করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Keeps It Open",
          "bn": "তাবারী দরজা খোলা রাখেন"
        },
        "p": [
          {
            "en": "After the three groups at-Tabari gives his own judgement, and he takes none of them alone. The soundest view, he says, is that Allah commanded His Prophet ﷺ to turn every release from what had occupied him, in his worldly affairs or his hereafter, into exertion in worship, into what brings him near to Allah, and into asking Him for his needs. Allah did not single out one state of being free from another. Prayer, struggle or a worldly matter: all are alike, because the condition in the verse, when you have finished, is general.",
            "bn": "তিনটি দলের কথা বলার পর তাবারী নিজের রায় দেন, আর কোনো একটিকে একা বেছে নেন না। তাঁর মতে সবচেয়ে সঠিক কথা হলো: নবী ﷺ দুনিয়ার বা আখিরাতের যে কাজেই ব্যস্ত ছিলেন, তা থেকে প্রতিটি অবসরকে আল্লাহ লাগাতে বলেছেন ইবাদতের পরিশ্রমে, তাঁর নৈকট্য এনে দেয় এমন কাজে, আর তাঁর কাছে নিজের প্রয়োজন চাওয়ায়। কোনো এক রকম অবসরকে আল্লাহ আলাদা করে দেননি। নামায হোক, জিহাদ হোক, দুনিয়ার কোনো কাজ হোক, সবই সমান। কারণ আয়াতের শর্তটি, 'যখন অবসর পাবেন', সবার জন্য খোলা।"
          },
          {
            "en": "Al-Wasit reads with the same breadth: when you have finished one deed, strive in another that brings you near to Allah, such as prayer, the night vigil or reciting the Qur'an. Ma'arif al-Qur'an, by contrast, settles on the day's work of teaching and other worldly affairs, as the reflection on 94:8 explains. We may set another verse beside this one. In 62:10, when the prayer is concluded, people are told to disperse, seek Allah's bounty and remember Him often. There prayer opens onto work; here, on the third reading, work opens onto prayer. Remembrance has a place on both sides.",
            "bn": "আল-ওয়াসীতও এমন খোলা অর্থে পড়ে: একটি কাজ শেষ হলে আল্লাহর নৈকট্য এনে দেয় এমন আরেকটি কাজে চেষ্টা করুন, যেমন নামায, তাহাজ্জুদ বা কুরআন তিলাওয়াত। মাআরিফুল কুরআন অবশ্য শিক্ষাদানের দিনের কাজ আর অন্যান্য দুনিয়াবি কাজের অর্থটিই নেয়, ৯৪:৮ আয়াতের আলোচনায় তা এসেছে। এ আয়াতের পাশে আমরা আরেকটি আয়াত রাখতে পারি। ৬২:১০ আয়াতে নামায শেষ হলে মানুষকে বলা হয় ছড়িয়ে পড়তে, আল্লাহর অনুগ্রহ খুঁজতে আর তাঁকে বেশি বেশি স্মরণ করতে। সেখানে নামাযের পরে কাজ, আর এখানে তৃতীয় ব্যাখ্যায় কাজের পরে নামায। আল্লাহর জিকির দুই দিকেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remove the Rope",
          "bn": "দড়িটা খুলে ফেলো"
        },
        "p": [
          {
            "en": "How tired is tired enough? No commentary read here attaches a hadith to the verse as its explanation, but a general narration in Sahih al-Bukhari (1150) guards against a wrong answer. Anas ibn Malik (RA) tells of a rope the Prophet ﷺ saw hanging between two pillars of the mosque. The people said: \"This rope is for Zainab who, when she feels tired, holds it (to keep standing for the prayer.)\" The Prophet ﷺ said: \"Don't use it. Remove the rope. You should pray as long as you feel active, and when you get tired, sit down.\"",
            "bn": "কতটা ক্লান্ত হলে যথেষ্ট? এখানে পড়া কোনো তাফসীর এ আয়াতের ব্যাখ্যা হিসেবে কোনো হাদীস আনেনি। তবে সহীহ বুখারীর (১১৫০) একটি সাধারণ বর্ণনা ভুল উত্তর থেকে বাঁচায়। আনাস ইবন মালিক (রাঃ) একটি দড়ির কথা বলেন, নবী ﷺ যা মসজিদের দুই খুঁটির মাঝে টানানো দেখেছিলেন। লোকেরা বলল: \"এটি যায়নাবের দড়ি। তিনি ক্লান্ত হয়ে পড়লে এটি ধরে থাকেন।\" (আমাদের অনুবাদ) নবী ﷺ বললেন: \"না, দড়িটা খুলে ফেলো। তোমাদের কেউ যতক্ষণ উদ্যম থাকে ততক্ষণ নামায পড়বে, আর ক্লান্ত হয়ে গেলে বসে পড়বে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "So the verse asks for effort, and the hadith keeps effort from becoming harm. Someone who is ill, or nursing a child, or coming off a night shift has not failed this verse by sleeping. What it asks can be small: two minutes of supplication before standing up from the prayer, a page of the Qur'an when the laptop closes, two rak'ahs before bed. These examples are ours. At-Tabari's reading leaves the door that wide, since any ending will do. Something will finish today. The verse has already said what may begin there.",
            "bn": "আয়াত চায় পরিশ্রম, আর হাদীসটি সেই পরিশ্রমকে ক্ষতিতে গড়াতে দেয় না। যে অসুস্থ, যে মা কোলের শিশু সামলাচ্ছেন, যে মানুষ রাতের ডিউটি সেরে ফিরলেন, ঘুমিয়ে পড়লে তাঁরা এ আয়াতের কাছে হেরে যান না। আয়াতের চাওয়া ছোট কিছু দিয়েও পূরণ হতে পারে: নামায থেকে ওঠার আগে দুই মিনিটের দোয়া, ল্যাপটপ বন্ধ করে কুরআনের এক পাতা, ঘুমানোর আগে দুই রাকাত। উদাহরণগুলো আমাদের। তাবারীর ব্যাখ্যা দরজাটা এতখানিই খোলা রাখে, কারণ যেকোনো কাজ শেষ হলেই চলে। আজও কিছু একটা শেষ হবে। তারপর কী শুরু হতে পারে, আয়াত তা আগেই বলে রেখেছে।"
          }
        ]
      }
    ]
  },
  "94:8": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Last Three Words",
          "bn": "সূরার শেষ তিন শব্দ"
        },
        "p": [
          {
            "en": "Wa-ila rabbika fa-rghab: and to your Lord direct your longing. In Arabic it is three words, and with them Surat al-Inshirah ends. The surah has counted favours already given, a chest opened, a burden removed, a name raised, and then promised twice that ease comes with hardship. 94:7 turns to what the Prophet ﷺ should do once he is free, fa-idha faraghta fa-nsab, so when you have finished, exert yourself. This verse completes that command by telling him where the effort and the wanting should go.",
            "bn": "ওয়া ইলা রব্বিকা ফারগাব: আর তোমার রবের দিকেই তোমার আকাঙ্ক্ষা ফেরাও। আরবিতে তিনটি শব্দ, আর এ দিয়েই সূরা আল-ইনশিরাহ শেষ হয়। সূরাটি আগে দেওয়া নিয়ামতগুলো গুনিয়েছে: বুক খুলে দেওয়া, বোঝা নামিয়ে দেওয়া, নাম উঁচু করা। তারপর দুবার কথা দিয়েছে, কষ্টের সাথেই স্বস্তি আছে। ৯৪:৭ আয়াত বলে, অবসর পেলে নবী ﷺ কী করবেন: ফাইযা ফারাগতা ফানসাব, যখন কাজ শেষ করবে, তখন পরিশ্রমে লেগে যাও। এ আয়াত সেই আদেশ পূর্ণ করে। পরিশ্রম আর চাওয়া কোন দিকে যাবে, তা বলে দেয়।"
          },
          {
            "en": "The Arabic places ila rabbika, to your Lord, before the verb, and several commentators hear the word alone in the verse: at-Tabari writes \"rather than anyone else of His creation\", as-Sa'di and the Muyassar add \"alone\" to the phrase, and al-Baghawi relays az-Zajjaj in the same sense. Al-Qurtubi also records a reading, fa-raghghib, with a doubled consonant, which he explains as: make people long for what is with Him. He gives it without naming a reader; the reading in the mushaf is fa-rghab.",
            "bn": "আরবিতে ইলা রব্বিকা, তোমার রবের দিকে, ক্রিয়ার আগে বসেছে। কয়েকজন তাফসীরকার আয়াতে 'একমাত্র' অর্থটা শোনেন। তাবারী লেখেন, তাঁর সৃষ্টির অন্য কারও দিকে নয়। সা'দী আর মুয়াসসার কথাটির সঙ্গে 'একমাত্র' জুড়ে দেন, আর বাগাভী একই অর্থে যাজ্জাজের কথা উদ্ধৃত করেন। কুরতুবী একটি কিরাআতও উল্লেখ করেন, ফারাগগিব, দ্বিত্ব ব্যঞ্জনসহ। তাঁর ব্যাখ্যায় এর অর্থ: মানুষকে তাঁর কাছে যা আছে তার প্রতি আগ্রহী করে তোলো। কোনো কারীর নাম তিনি দেননি। মুসহাফে যে কিরাআত, তা ফারগাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Wants With One Address",
          "bn": "চাওয়ার একটাই ঠিকানা"
        },
        "p": [
          {
            "en": "At-Tabari opens his comment by addressing the Prophet ﷺ by name: and to your Lord, O Muhammad, make your desire, rather than anyone else of His creation. Then he gives the reason the command needed saying. The polytheists among the Prophet's own people had placed their desire, in their needs, in gods and rivals they set up beside Allah. The verse sets the Prophet's wanting apart from that whole arrangement. At-Tabari adds that the people of interpretation said something similar, and then lists the reports that support him.",
            "bn": "তাবারী তাঁর আলোচনা শুরু করেন নবী ﷺ-কে নাম ধরে সম্বোধন করে: হে মুহাম্মাদ, তোমার রবের দিকেই তোমার আকাঙ্ক্ষা রাখো, তাঁর সৃষ্টির অন্য কারও দিকে নয়। তারপর বলেন, এ আদেশের প্রয়োজন কেন ছিল। নবীর নিজের কওমের মুশরিকরা তাদের প্রয়োজনের আকাঙ্ক্ষা জুড়ে রেখেছিল নানা উপাস্য আর আল্লাহর সমকক্ষ বানানো শরিকদের সঙ্গে। আয়াতটি নবীর চাওয়াকে সেই পুরো ব্যবস্থা থেকে আলাদা করে দেয়। তাবারী যোগ করেন, আহলুত তাবীলও প্রায় একই কথা বলেছেন, তারপর নিজের পক্ষের বর্ণনাগুলো সাজিয়ে দেন।"
          },
          {
            "en": "The first of those reports is Mujahid's, by way of Mansur, through two chains. In one he says: make your intention and your desire to Allah; in the other: make your desire and your intention to your Lord. Ibn Kathir closes his commentary on the surah with nearly the same words from ath-Thawri, adding Mighty and Majestic. Al-Baghawi relays az-Zajjaj: make your desire to Allah alone. Ibn Kathir's abridged gloss is already given in the article on 94:5 and 94:6.",
            "bn": "সেসব বর্ণনার প্রথমটি মুজাহিদের, মানসূরের মাধ্যমে, দুটি সনদে। একটিতে তিনি বলেন: তোমার নিয়ত আর আকাঙ্ক্ষা আল্লাহর দিকে রাখো। অন্যটিতে: তোমার আকাঙ্ক্ষা আর নিয়ত তোমার রবের দিকে রাখো। ইবন কাসীর সূরার তাফসীর শেষ করেন প্রায় একই কথায়, সাওরীর নামে, আল্লাহর নামের সঙ্গে 'মহান ও পরাক্রমশালী' যোগ করে। বাগাভী যাজ্জাজের কথা আনেন: তোমার আকাঙ্ক্ষা একমাত্র আল্লাহর দিকে রাখো। ইবন কাসীরের সংক্ষিপ্ত তাফসীরের ব্যাখ্যা ৯৪:৫ ও ৯৪:৬ আয়াতের প্রবন্ধে আগেই এসেছে।"
          },
          {
            "en": "At-Tabari's contrast names the polytheists of the Prophet's own people, and it describes what they did then. It licenses no label against any person or community living now; the reader is the person addressed. Mujahid's pairing is worth keeping: intention, the reason a person acts, and desire, what he hopes to receive. Both can drift towards people while the hands stay busy with good work.",
            "bn": "তাবারীর তুলনায় নাম এসেছে নবীর নিজের কওমের মুশরিকদের, আর তাতে বলা হয়েছে তখন তারা কী করত। আজকের কোনো মানুষ বা জনগোষ্ঠীর গায়ে লেবেল লাগানোর অনুমতি এতে নেই। সম্বোধনটা পাঠকেরই উদ্দেশে। মুজাহিদের কথার জোড়াটা মনে রাখার মতো। নিয়ত হলো মানুষ কেন কাজ করে, আর আকাঙ্ক্ষা হলো সে কী পেতে চায়। হাত ভালো কাজে ব্যস্ত থাকতেও দুটোই চুপিচুপি মানুষের দিকে সরে যেতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Longing Placed Inside the Prayer",
          "bn": "নামাজের ভেতরে আকাঙ্ক্ষা"
        },
        "p": [
          {
            "en": "Mujahid has a second report on the verse in at-Tabari, this one by way of Ibn Abi Najih, through two chains that meet in him. Asked about wa-ila rabbika fa-rghab, he said: when you stand to the prayer. Here the longing is given a place as well as a direction. It is the state in which a person should enter the prayer. Ibn Kathir's abridged commentary reads the two closing verses the same way: rise for worship once worldly tasks are done, and stand in it with zeal and complete devotion.",
            "bn": "তাবারীর কাছে এ আয়াতে মুজাহিদের আরেকটি বর্ণনা আছে, ইবন আবী নাজীহের মাধ্যমে, দুটি সনদ যেখানে এসে মিলেছে। ওয়া ইলা রব্বিকা ফারগাব সম্পর্কে তিনি বলেন: যখন তুমি নামাজে দাঁড়াও। এখানে আকাঙ্ক্ষা শুধু দিক পায় না, একটা জায়গাও পায়। মানুষ এই অবস্থায় নামাজে ঢুকবে। ইবন কাসীরের সংক্ষিপ্ত তাফসীরও শেষ দুই আয়াত একইভাবে পড়ে: দুনিয়ার কাজ শেষ হলে ইবাদতে দাঁড়াও, আর পূর্ণ আগ্রহ ও একাগ্রতা নিয়ে তাতে দাঁড়িয়ে থাকো।"
          },
          {
            "en": "To show what such a prayer needs, the abridged commentary sets two sayings of the Prophet ﷺ beside the verse. Neither was said about this verse; they are parallels. One is in Sahih al-Bukhari (671), from 'A'isha, on supper served when the iqama is called. The other, in Sahih Muslim (560), also from 'A'isha, says that there is no prayer while food is set out or while a person is holding back the call of nature. Set beside the verse, they point to a heart that arrives at the prayer free.",
            "bn": "এমন নামাজের জন্য কী দরকার, তা দেখাতে সেই সংক্ষিপ্ত তাফসীর আয়াতের পাশে নবী ﷺ-এর দুটি বাণী রাখে। কোনোটিই এ আয়াত সম্পর্কে বলা হয়নি, এগুলো সমান্তরাল দৃষ্টান্ত। একটি সহীহ বুখারীতে (৬৭১), আয়েশা (রাঃ) থেকে, ইকামতের সময় রাতের খাবার পরিবেশিত থাকা প্রসঙ্গে। অন্যটি সহীহ মুসলিমে (৫৬০), সেটিও আয়েশা (রাঃ) থেকে। তাতে আছে, খাবার সামনে রেখে কিংবা প্রাকৃতিক প্রয়োজন চেপে রেখে নামাজ হয় না। আয়াতের পাশে রাখলে এগুলো এমন অন্তরের দিকে ইশারা করে, যা অন্য টান থেকে মুক্ত হয়ে নামাজে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear of Fire, Hope of Paradise",
          "bn": "আগুনের ভয়, জান্নাতের আশা"
        },
        "p": [
          {
            "en": "Al-Baghawi gathers three readings of the verb. First 'Ata': humble yourself before Him in supplication, fearing the Fire and longing for Paradise. In this reading the longing does not stand alone. It is held together with fear, and both are poured out in a humble asking. Second, a view he introduces with \"it was said\": long for Him in all your states. That makes the command a direction for a whole life. Third, az-Zajjaj, already met above: make your desire to Allah alone.",
            "bn": "বাগাভী ক্রিয়াটির তিনটি ব্যাখ্যা একসঙ্গে আনেন। প্রথমটি আতার: বিনয়ের সঙ্গে তাঁর কাছে মিনতি করো, জাহান্নামকে ভয় করে আর জান্নাতের আশা রেখে। এ ব্যাখ্যায় আকাঙ্ক্ষা একা দাঁড়ায় না। ভয়ের সঙ্গে মিলে থাকে, আর দুটোই ঢেলে দেওয়া হয় বিনীত চাওয়ায়। দ্বিতীয়টি তিনি আনেন 'বলা হয়েছে' বলে: সব অবস্থায় তাঁর দিকে আকাঙ্ক্ষা রাখো। তাহলে আদেশটা হয়ে যায় গোটা জীবনের দিকনির্দেশ। তৃতীয়টি যাজ্জাজের, যা আগেই এসেছে: তোমার আকাঙ্ক্ষা একমাত্র আল্লাহর দিকে রাখো।"
          },
          {
            "en": "As-Sa'di gives the longing a precise object. To your Lord alone, he writes, direct the greatest longing, for your supplication to be answered and your acts of worship to be accepted. On his reading the verse looks past the work just finished to its reception. The effort of 94:7 has been made; what remains is to want, more than anything, that Allah take it. The commentators differ here in emphasis: 'Ata' speaks of fear and hope, the unnamed view of every state, and as-Sa'di of answer and acceptance. None of them sets the others aside.",
            "bn": "সা'দী আকাঙ্ক্ষাকে একটা নির্দিষ্ট লক্ষ্য দেন। তিনি লেখেন, একমাত্র তোমার রবের দিকে সবচেয়ে বড় আকাঙ্ক্ষা রাখো, যেন তোমার দোয়ার জবাব আসে আর তোমার ইবাদত কবুল হয়। তাঁর পাঠে আয়াতটি সদ্য শেষ হওয়া কাজ পেরিয়ে তাকায় সেই কাজ কবুল হওয়ার দিকে। ৯৪:৭ আয়াতের পরিশ্রম করা হয়ে গেছে। এখন বাকি থাকে সবকিছুর চেয়ে বেশি এটা চাওয়া, যেন আল্লাহ তা গ্রহণ করেন। এখানে তাফসীরকারদের পার্থক্য জোরের জায়গায়। আতা বলেন ভয় আর আশার কথা, নামহীন মতটি সব অবস্থার কথা, আর সা'দী কবুল হওয়ার কথা। কেউ অন্যদের বাতিল করেন না।"
          },
          {
            "en": "Side by side, these readings watch the heart at the moment a task ends, when the natural pull is to look at what was done and feel its size. 'Ata's reading turns that look into humility, because the Fire is still feared. As-Sa'di's turns it into a request, because the work is not yet accepted. The unnamed view will not let the longing wait for the end of a task at all.",
            "bn": "পাশাপাশি রাখলে এ ব্যাখ্যাগুলো অন্তরকে দেখে কাজ শেষ হওয়ার মুহূর্তে। তখন স্বাভাবিক টান হলো, যা করা হলো তার দিকে তাকিয়ে তার বড়ত্ব অনুভব করা। আতার ব্যাখ্যা সেই দৃষ্টিকে বিনয়ে বদলে দেয়, কারণ জাহান্নামের ভয় তখনো আছে। সা'দীর ব্যাখ্যা তাকে চাওয়ায় বদলে দেয়, কারণ কাজটা এখনো কবুল হয়নি। আর নামহীন মতটি আকাঙ্ক্ষাকে কাজ শেষ হওয়ার অপেক্ষায় বসিয়ে রাখতেই রাজি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Free From What, Exactly",
          "bn": "অবসর ঠিক কিসের থেকে"
        },
        "p": [
          {
            "en": "The two closing verses are read as a pair, and the question is what the Prophet ﷺ is free from. The Muyassar answers: when you have finished with the affairs and occupations of this world, strive hard in worship, and to your Lord alone direct your longing for what is with Him. Ma'arif al-Qur'an is close to this. When he has finished the day's work of teaching and training his followers, and other worldly affairs, he should turn to Allah with all his heart: prayer, remembrance, supplication and asking forgiveness.",
            "bn": "শেষ দুই আয়াত জোড়া হিসেবে পড়া হয়, আর প্রশ্নটা হলো নবী ﷺ অবসর পাচ্ছেন কিসের থেকে। মুয়াসসার বলে: দুনিয়ার কাজকর্ম আর ব্যস্ততা শেষ হলে ইবাদতে পুরো চেষ্টা লাগাও, আর একমাত্র তোমার রবের কাছে যা আছে, তার দিকে আকাঙ্ক্ষা রাখো। মাআরিফুল কুরআন এর কাছাকাছি। অনুসারীদের শিক্ষা আর তরবিয়তের দিনের কাজ, আর অন্যান্য দুনিয়াবি কাজ শেষ হলে তিনি পুরো অন্তর দিয়ে আল্লাহর দিকে ফিরবেন: নামাজে, জিকিরে, দোয়ায় আর ইস্তিগফারে।"
          },
          {
            "en": "Ma'arif calls this the interpretation of most commentators, notes that some scholars read it differently, and judges this one the closest. It then draws a distinction. The Prophet's labour to reform people was his greatest worship, but an indirect worship, carried out through planning and effort among people. The verse says this is not enough. When he is free of it, he turns to direct worship. Ma'arif suggests that is perhaps why the indirect kind is described as something one can finish, while direct worship lasts a whole life.",
            "bn": "মাআরিফুল কুরআন এটিকে অধিকাংশ তাফসীরকারের ব্যাখ্যা বলে, উল্লেখ করে যে কিছু আলেম ভিন্নভাবে পড়েছেন, আর এটিকেই সবচেয়ে কাছাকাছি মনে করে। তারপর একটা পার্থক্য টানে। মানুষকে সংশোধনের জন্য নবীর পরিশ্রম ছিল তাঁর সবচেয়ে বড় ইবাদত, তবে তা পরোক্ষ ইবাদত, পরিকল্পনা আর মানুষের মাঝে কাজের মধ্য দিয়ে। আয়াত বলে, এটুকু যথেষ্ট নয়। তা থেকে অবসর পেলে তিনি সরাসরি ইবাদতে ফিরবেন। মাআরিফের ধারণা, সম্ভবত এ কারণেই পরোক্ষ ইবাদতকে এমন কিছু বলা হয়েছে যা শেষ হয়, অথচ সরাসরি ইবাদত চলে সারা জীবন।"
          },
          {
            "en": "As-Sa'di records the other reading with \"it was said\": when you have finished and completed the prayer, exert yourself in supplication, and to your Lord direct your longing in asking for what you need. Those who held this view, he adds, drew from it that supplication and remembrance after the obligatory prayers are part of the law. He closes with \"Allah knows best about that\". So one side places the free time after worldly work, the other after the prayer; both give the longing the same address, and neither is settled here.",
            "bn": "সা'দী অন্য ব্যাখ্যাটি আনেন 'বলা হয়েছে' বলে: নামাজ শেষ করে পূর্ণ করলে দোয়ায় পরিশ্রম করো, আর নিজের প্রয়োজন চাওয়ায় তোমার রবের দিকে আকাঙ্ক্ষা রাখো। তিনি যোগ করেন, যাঁরা এ মত নিয়েছেন, তাঁরা এখান থেকে ফরজ নামাজের পর দোয়া আর জিকির শরিয়তসম্মত হওয়ার দলিল নিয়েছেন। শেষে বলেন: আল্লাহই এ বিষয়ে ভালো জানেন। তাহলে এক পক্ষের কাছে অবসর আসে দুনিয়ার কাজের পর, অন্য পক্ষের কাছে নামাজের পর। দুই পক্ষই আকাঙ্ক্ষাকে একই ঠিকানা দেয়, আর এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word to Those Who Teach",
          "bn": "যাঁরা শেখান, তাঁদের প্রতি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a note from this reading for a particular group: scholars engaged in teaching, calling people to the faith and reforming society. They should not neglect direct worship. Some time should be set aside specifically, in private, for attentiveness to Allah and His remembrance. Ma'arif appeals to the biographies of the righteous predecessors as testimony that without this neither teaching nor preaching takes effect; it is left without light and blessing. The note is Ma'arif's own application, and it is offered as counsel.",
            "bn": "এ ব্যাখ্যা থেকে মাআরিফুল কুরআন একটি বিশেষ দলের জন্য একটি নোট টানে: যে আলেমরা শিক্ষা, দাওয়াত আর সমাজ সংশোধনের কাজে আছেন। তাঁরা যেন সরাসরি ইবাদতে গাফেল না হন। আলাদা করে, একান্তে, আল্লাহর দিকে মনোযোগ আর তাঁর জিকিরের জন্য কিছু সময় রাখা দরকার। মাআরিফ সালাফে সালেহীনের জীবনীকে সাক্ষী হিসেবে আনে: এ ছাড়া শিক্ষা বা দাওয়াত কোনোটাই কাজে আসে না, তাতে নূর আর বরকত থাকে না। নোটটি মাআরিফের নিজের প্রয়োগ, আর তা এসেছে উপদেশ হিসেবে।"
          },
          {
            "en": "A second note in Ma'arif turns back to the verb of 94:7. Fa-nsab comes from nasab, to be tired, so the verse means that a person should tire himself in acts of worship and not perform them only when it is convenient. Ma'arif adds that binding oneself to a wazifah, a regular course of voluntary worship, is itself exerting, however small it is. Read with 94:8, the longing is not left to moods.",
            "bn": "মাআরিফের দ্বিতীয় নোট ফিরে যায় ৯৪:৭ আয়াতের ক্রিয়ার দিকে। ফানসাব এসেছে নাসাব থেকে, যার অর্থ ক্লান্ত হওয়া। তাই আয়াতের অর্থ, মানুষ ইবাদতে নিজেকে খাটাবে, শুধু সুবিধামতো সময়ে ইবাদত করবে না। মাআরিফ যোগ করে, নিয়মিত নফল আমলের একটা অজিফা নিজের ওপর বেঁধে নেওয়াও পরিশ্রমের কাজ, তা যত অল্পই হোক। ৯৪:৮ আয়াতের সঙ্গে পড়লে আকাঙ্ক্ষা আর মেজাজের ওপর ছেড়ে দেওয়া থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Play on the Day of 'Id",
          "bn": "ঈদের দিনের খেলা"
        },
        "p": [
          {
            "en": "As-Sa'di adds a warning to his gloss: do not be of those who, when they have finished and become free, play and turn away from their Lord and from His remembrance, and so become of the losers. The warning describes a pattern, free time that drifts into heedlessness, and it names no one. It licenses no verdict on any person or group that is seen relaxing. The reader is the person addressed: where do his own free hours tend to go?",
            "bn": "সা'দী তাঁর ব্যাখ্যার সঙ্গে একটি সতর্কবাণী জুড়ে দেন: তাদের মতো হয়ো না, যারা কাজ শেষ করে অবসর পেলে খেলায় মাতে আর নিজের রব ও তাঁর জিকির থেকে মুখ ফিরিয়ে নেয়, ফলে ক্ষতিগ্রস্তদের দলে চলে যায়। সতর্কবাণীটি একটা ধরন বর্ণনা করে: অবসর, যা গড়িয়ে গাফিলতিতে নামে। এতে কারও নাম নেই। কাউকে বা কোনো দলকে বিশ্রাম নিতে দেখে তাদের ব্যাপারে রায় দেওয়ার অনুমতিও এতে নেই। সম্বোধন পাঠকের প্রতি: তাঁর নিজের অবসরের ঘণ্টাগুলো সাধারণত কোথায় যায়?"
          },
          {
            "en": "Al-Qurtubi relays a discussion from Ibn al-'Arabi on how far a rebuke of play may go. It is reported, Ibn al-'Arabi says, that Shurayh passed some people playing on the day of 'Id and said: this is not what the Lawgiver commanded. Ibn al-'Arabi answers that the remark needs examining. The Abyssinians played with leather shields and spears in the mosque on the day of 'Id while the Prophet ﷺ watched, and he cites the episode of Abu Bakr and the two singing girls in 'A'isha's room.",
            "bn": "কুরতুবী ইবনুল আরাবী থেকে একটি আলোচনা আনেন: খেলাধুলার নিন্দা কতদূর যেতে পারে। ইবনুল আরাবী বলেন, বর্ণিত আছে, শুরাইহ ঈদের দিন একদল লোককে খেলতে দেখে বলেছিলেন: শরিয়তপ্রণেতা এর আদেশ দেননি। ইবনুল আরাবীর জবাব, কথাটা ভেবে দেখার মতো। কারণ ঈদের দিন হাবশিরা মসজিদে চামড়ার ঢাল আর বর্শা নিয়ে খেলেছিল, আর নবী ﷺ তা দেখছিলেন। সঙ্গে তিনি আয়েশা (রাঃ)-এর ঘরে আবু বকর (রাঃ) আর গান গাওয়া দুই বালিকার ঘটনাটিও উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi names no collection for these reports, which were not said about this verse; the episode of the two girls is in Sahih al-Bukhari (952), and the Abyssinians' display is in al-Bukhari too (949, 987). The passage closes: unbroken, ceaseless toil is not required, and is in fact disliked for people. As-Sa'di warns against play that becomes a turning away from the Lord and His remembrance. The passage in al-Qurtubi defends the rest that the Prophet ﷺ himself allowed on the day of 'Id. Whatever the free hour holds, the verse asks that the longing beneath it go to the Lord.",
            "bn": "কুরতুবী এ বর্ণনাগুলোর কোনো গ্রন্থের নাম দেননি, আর এগুলো এ আয়াত সম্পর্কে বলা হয়নি। দুই বালিকার ঘটনা সহীহ বুখারীতে আছে (৯৫২), হাবশিদের খেলা দেখানোর ঘটনাও বুখারীতে (৯৪৯ ও ৯৮৭)। আলোচনাটি শেষ হয় এ কথায়: বিরতিহীন, অবিরাম খাটুনি জরুরি নয়, বরং মানুষের জন্য তা অপছন্দনীয়। সা'দী সাবধান করেন সেই খেলা থেকে, যা রব আর তাঁর জিকির থেকে মুখ ফেরানো হয়ে যায়। কুরতুবীর উদ্ধৃত আলোচনা সেই বিশ্রামের পক্ষে দাঁড়ায়, যা নবী ﷺ নিজে ঈদের দিন অনুমোদন করেছিলেন। অবসরের সময়টায় যা-ই থাকুক, আয়াত চায় তার নিচের আকাঙ্ক্ষা রবের দিকেই যাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Surah Sets You Down",
          "bn": "সূরা আপনাকে যেখানে রেখে যায়"
        },
        "p": [
          {
            "en": "Both at-Tabari and Ibn Kathir end their comment on this verse by marking the end of the surah's commentary, and it ends far from where it began. The surah opened with a question about a chest already widened, the subject of the article on 94:1, and it closes with longing turned towards the Lord. No tafsir fetched for this verse attaches a hadith or an occasion of revelation to it directly; the narrations above are parallels the commentators brought in, and they are reported here as such.",
            "bn": "তাবারী আর ইবন কাসীর দুজনেই এ আয়াতের আলোচনা শেষ করেন সূরার তাফসীর শেষ হওয়ার ঘোষণা দিয়ে। আর সূরা শেষ হয় শুরুর জায়গা থেকে অনেক দূরে। সূরার শুরু হয়েছিল আগেই খুলে দেওয়া এক বুক নিয়ে প্রশ্ন দিয়ে, যা ৯৪:১ আয়াতের প্রবন্ধের বিষয়। আর শেষ হয় রবের দিকে ফেরানো আকাঙ্ক্ষায়। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটি সরাসরি এর সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়েনি। ওপরের বর্ণনাগুলো তাফসীরকারদের আনা সমান্তরাল দৃষ্টান্ত, আর সেভাবেই এখানে উল্লেখ করা হয়েছে।"
          },
          {
            "en": "Whichever reading a reader follows, the verse meets him at the same moment: when something is finished. For one view that moment is the end of the day's work, for another the end of the prayer. Either way the verse asks for a pause, long enough to send the wanting to its proper address. Mujahid's words fit in that pause: make your intention and your desire to Allah. The differences remain, and so does the direction they share.",
            "bn": "পাঠক যে ব্যাখ্যাই নিন, আয়াত তাঁর সঙ্গে দেখা করে একই মুহূর্তে: যখন কিছু একটা শেষ হয়। এক মতে সে মুহূর্ত দিনের কাজের শেষ, আরেক মতে নামাজের শেষ। দুই ক্ষেত্রেই আয়াত চায় একটু থামা, যাতে চাওয়াটা তার আসল ঠিকানায় পাঠানো যায়। সেই বিরতিতে মুজাহিদের কথাটা মানিয়ে যায়: তোমার নিয়ত আর আকাঙ্ক্ষা আল্লাহর দিকে রাখো। পার্থক্যগুলো থেকেই যায়, আর থেকে যায় তাঁদের অভিন্ন দিক।"
          }
        ]
      }
    ]
  }
});
