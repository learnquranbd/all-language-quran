/**
 * Tadabbur long-form articles — surah 101.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "101:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opening on One Word",
          "bn": "এক শব্দে খোলা সূরা"
        },
        "p": [
          {
            "en": "Al-qari'ah: the Striker. Surat al-Qari'ah opens with a single word, and that word is the whole of 101:1. The next verse, 101:2, has two words, ma al-qari'ah, what is the Striker? Then 101:3 has four, wa ma adraka ma al-qari'ah, and what will make you know what the Striker is? Only 101:4, with five words, offers a picture: the Day when people will be like scattered moths. These four verses form one movement, so this article reads them together.",
            "bn": "আল-কারিআহ: আঘাতকারী। সূরা আল-কারিআহ খোলে একটিমাত্র শব্দে, আর ১০১:১ আয়াতের পুরোটাই ওই শব্দ। পরের আয়াত ১০১:২-এ দুটি শব্দ: মাল কারিআহ, কী সেই আঘাতকারী? তারপর ১০১:৩-এ চারটি: ওয়া মা আদরাকা মাল কারিআহ, আর কিসে আপনাকে জানাবে আঘাতকারী কী? কেবল ১০১:৪-এ, পাঁচ শব্দে, একটা ছবি আসে: যেদিন মানুষ হবে বিক্ষিপ্ত পতঙ্গের মতো। চারটি আয়াত মিলে একটাই চলন, তাই এ লেখা এগুলোকে একসঙ্গে পড়ে।"
          },
          {
            "en": "Al-Qurtubi records that the surah is Makkan by consensus and has ten verses, and Ibn Kathir also marks it Makkan. After these four verses, 101:5 sets the mountains beside the people, like fluffed wool; that verse has its own article and is named here only as the next picture. From 101:6 the surah turns to the scales. What follows takes up the name al-Qari'ah, the double question, and the moths, as the commentaries fetched for these verses explain them.",
            "bn": "কুরতুবী লিখেছেন, সূরাটি সর্বসম্মতিক্রমে মাক্কী এবং এর আয়াত দশটি। ইবন কাসীরও একে মাক্কী বলেছেন। এই চারটি আয়াতের পর ১০১:৫ মানুষের পাশে পাহাড়ের ছবি রাখে, ধুনা পশমের মতো পাহাড়। সে আয়াতের আলাদা লেখা আছে, এখানে তার নাম আসছে শুধু পরের ছবি হিসেবে। ১০১:৬ থেকে সূরাটি পাল্লার দিকে মোড় নেয়। সামনে থাকছে আল-কারিআহ নামটি, দুবারের প্রশ্ন আর পতঙ্গের কথা, এই আয়াতগুলোর জন্য আনা তাফসীরগুলো যেভাবে ব্যাখ্যা করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "It Strikes the Heart",
          "bn": "আঘাত পড়ে অন্তরে"
        },
        "p": [
          {
            "en": "Why is the Day called the Striker? At-Tabari answers in his first sentence: al-qari'ah is the Hour whose terror strikes people's hearts, yaqra'u qulub al-nas hawluha, together with the immense trial that comes down on them at it. Then he fixes the moment with a short phrase: wa dhalika subhatun la layla ba'daha, and that is a morning with no night after it. He adds that the people of interpretation said much the same, and lists their reports, taken up below.",
            "bn": "দিনটিকে আঘাতকারী বলা হলো কেন? তাবারী প্রথম বাক্যেই উত্তর দেন। আল-কারিআহ হলো সেই মুহূর্ত, যার বিভীষিকা মানুষের অন্তরে আঘাত হানে: ইয়াকরাউ কুলূবান নাসি হাওলুহা। সঙ্গে থাকে সে সময় তাদের ওপর নেমে আসা ভয়ংকর বিপদ। তারপর ছোট্ট এক বাক্যে তিনি সময়টা চিনিয়ে দেন: ওয়া যালিকা সুবহাতুন লা লাইলা বা'দাহা, সে এমন এক সকাল, যার পরে আর রাত নেই। তিনি জানান, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন, এবং তাঁদের বর্ণনা উল্লেখ করেন। সেগুলো সামনে আসছে।"
          },
          {
            "en": "The other commentaries give the same reason in their own words. Al-Baghawi says it is so named because it strikes the hearts with fright, taqra'u al-qulub bi-l-faza'. The Muyassar calls it the Hour that strikes people's hearts with its terrors. As-Sa'di says it strikes people and shakes them, tuz'ijuhum, with its terrors, and that this is why Allah made its matter great and imposing. Al-Qurtubi says it strikes al-khala'iq, all created beings, with its terrors and its frights.",
            "bn": "বাকি তাফসীরগুলোও নিজের ভাষায় একই কারণ বলে। বাগাভীর কথায়, নামটা এ জন্য যে সে অন্তরে ভীতির আঘাত হানে: তাকরাউল কুলূবা বিল-ফাযা'। মুয়াসসার একে বলে সেই মুহূর্ত, যা নিজের বিভীষিকা দিয়ে মানুষের অন্তরে আঘাত করে। সা'দী বলেন, সে মানুষকে আঘাত করে আর বিভীষিকা দিয়ে নাড়িয়ে দেয়, তুযইজুহুম। এ কারণেই আল্লাহ তার ব্যাপারটাকে বড় ও ভারী করে দেখিয়েছেন। কুরতুবী বলেন, সে আল-খালাইককে, অর্থাৎ সমস্ত সৃষ্টিকে, তার বিভীষিকা আর আতঙ্ক দিয়ে আঘাত করে।"
          },
          {
            "en": "Set side by side, the notes agree on the reason and differ only in what they say is struck. At-Tabari, al-Baghawi and the Muyassar name the heart; as-Sa'di names people; al-Qurtubi widens it to every created thing. None of them explains the name by what the Day is made of. Each explains it by what the Day does to those who meet it. The first word of the surah is a name drawn from an effect, and the effect is fear.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, কারণের ব্যাপারে সবাই একমত। পার্থক্য কেবল আঘাতটা কোথায় পড়ে, সেখানে। তাবারী, বাগাভী আর মুয়াসসার বলেন অন্তরের কথা। সা'দী বলেন মানুষের কথা। কুরতুবী তা ছড়িয়ে দেন সমস্ত সৃষ্টির ওপর। দিনটি কী দিয়ে গড়া, তা দিয়ে কেউ নামটা ব্যাখ্যা করেননি। প্রত্যেকে ব্যাখ্যা করেছেন, দিনটি তার মুখোমুখি হওয়া মানুষের সঙ্গে কী করে, তা দিয়ে। সূরার প্রথম শব্দটি তাই একটা প্রভাব থেকে নেওয়া নাম, আর সেই প্রভাব হলো ভয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for Any Calamity",
          "bn": "যে কোনো বিপর্যয়ের শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi steps back to ordinary Arabic. The people of language, he reports, say the Arabs use the phrase qara'athum al-qari'ah, the striker struck them, and the parallel faqarathum al-faqirah, when something dreadful, amr fazi', has befallen them. He quotes a line of the poet Ibn Ahmar that speaks of a qari'ah among the days, and a second line by another poet built on the same verb. Before it named the Day, then, the word named any heavy blow of misfortune.",
            "bn": "কুরতুবী এরপর সাধারণ আরবি ভাষার দিকে ফেরেন। তিনি ভাষাবিদদের সূত্রে জানান, আরবরা বলে কারাআতহুমুল কারিআহ, আঘাতকারী তাদের আঘাত করেছে। একই ধাঁচে বলে ফাকারাতহুমুল ফাকিরাহ। দুটোই বলা হয় তখন, যখন তাদের ওপর ভয়াবহ কিছু, আমরুন ফাযী', এসে পড়ে। তিনি কবি ইবন আহমারের একটি পঙ্‌ক্তি উদ্ধৃত করেন, যেখানে দিনগুলোর মধ্যে এক কারিআর কথা আছে। আরেক কবির একটি পঙ্‌ক্তিও আনেন, যা একই ক্রিয়া দিয়ে গড়া। অর্থাৎ শেষ দিনের নাম হওয়ার আগে শব্দটি ছিল যে কোনো কঠিন বিপদের আঘাতের নাম।"
          },
          {
            "en": "He then gives the Qur'an's own use of the word in another surah, 13:31: wa la yazalu alladhina kafaru tusibuhum bima sana'u qari'ah, those who disbelieve will not cease to be struck by a qari'ah for what they have done. There, he says, it means al-shadidah min shada'id al-dahr, a severe one among the hardships of time. So the Qur'an also uses qari'ah for blows that land again and again in this life, while in 101:1 the word stands with the definite article, al-qari'ah, as the name of one Day.",
            "bn": "এরপর তিনি অন্য এক সূরা থেকে কুরআনের নিজস্ব ব্যবহার দেখান, ১৩:৩১: ওয়া লা ইয়াযালুল্লাযীনা কাফারূ তুসীবুহুম বিমা সানাঊ কারিআহ। যারা কুফরি করে, নিজেদের কাজের কারণে কোনো না কোনো কারিআ তাদের ওপর পড়তেই থাকবে। কুরতুবী বলেন, সেখানে এর অর্থ আশ-শাদীদাতু মিন শাদাইদিদ দাহর, কালের কঠিন বিপদগুলোর একটি। তাহলে কুরআন এমন কারিআর কথাও জানে, যা এ দুনিয়াতেই বারবার পড়ে। আর ১০১:১-এ শব্দটি নির্দিষ্টবাচক 'আল' নিয়ে একা দাঁড়ায়, আল-কারিআহ, একটি দিনের নাম হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One of the Day's Names",
          "bn": "সেই দিনের এক নাম"
        },
        "p": [
          {
            "en": "Which Day? Ibn Kathir answers that al-qari'ah is one of the names of the Resurrection, like al-haqqah, at-tammah, as-sakhkhah and al-ghashiyah, among others. Each of those names stands in the Qur'an: al-Haqqah opens 69:1, at-Tammah comes in 79:34, as-Sakhkhah in 80:33, and al-Ghashiyah in 88:1. Al-Baghawi and as-Sa'di use the same formula, a name among the names of the Resurrection. Al-Qurtubi says the general body of commentators, 'ammat al-mufassirin, explained it as al-qiyamah wa-l-sa'ah, the Resurrection and the Hour.",
            "bn": "কোন দিন? ইবন কাসীরের উত্তর: আল-কারিআহ কিয়ামতের নামগুলোর একটি, যেমন আল-হাক্কাহ, আত-তাম্মাহ, আস-সাখখাহ, আল-গাশিয়াহ এবং আরও কিছু। এ নামগুলোর প্রতিটি কুরআনে আছে। আল-হাক্কাহ দিয়ে ৬৯:১ শুরু, আত-তাম্মাহ আছে ৭৯:৩৪-এ, আস-সাখখাহ ৮০:৩৩-এ, আর আল-গাশিয়াহ ৮৮:১-এ। বাগাভী আর সা'দীও একই কথা বলেন: কিয়ামতের নামগুলোর একটি নাম। কুরতুবী জানান, অধিকাংশ মুফাসসির, আম্মাতুল মুফাসসিরীন, এর ব্যাখ্যা দিয়েছেন আল-কিয়ামাহ ওয়াস সাআহ, অর্থাৎ পুনরুত্থান ও সেই নির্ধারিত মুহূর্ত।"
          },
          {
            "en": "At-Tabari supports his reading with early reports. In one, Ibn Abbas says al-qari'ah is one of the names of the Day of Resurrection, which Allah made great and warned His servants of, 'azzamahu Allah wa haddharahu 'ibadahu. In a second report from Ibn Abbas, and in one from Qatadah, both on the opening pair of verses, the answer is shorter: hiya al-sa'ah, it is the Hour. Finally Waki' says he heard that al-qari'ah, al-waqi'ah and al-haqqah are all the Resurrection.",
            "bn": "তাবারী নিজের ব্যাখ্যার পক্ষে আগের যুগের বর্ণনা আনেন। একটি বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আল-কারিআহ কিয়ামত দিবসের নামগুলোর একটি। আল্লাহ একে বড় করে দেখিয়েছেন এবং এ নিয়ে বান্দাদের সতর্ক করেছেন: আযযামাহুল্লাহু ওয়া হাযযারাহু ইবাদাহু। ইবন আব্বাস (রাঃ)-এর আরেক বর্ণনায় এবং কাতাদার এক বর্ণনায়, দুটোই প্রথম দুই আয়াত নিয়ে, উত্তর আরও ছোট: হিয়াস সাআহ, এ হলো সেই মুহূর্ত। শেষে ওয়াকী' বলেন, তিনি শুনেছেন যে আল-কারিআহ, আল-ওয়াকিআহ আর আল-হাক্কাহ, সবই কিয়ামত।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Twice, Answered Late",
          "bn": "দুবার প্রশ্ন, উত্তর দেরিতে"
        },
        "p": [
          {
            "en": "Then comes 101:2, ma al-qari'ah. Al-Qurtubi calls it an istifham, a question: what thing is the Striker? At-Tabari reads the question as Allah magnifying the matter of the Hour whose terror strikes His servants: what thing is al-qari'ah, meaning how great it is, how grievous, how terrible, ma a'zamaha wa afza'aha wa ahwalaha. Al-Baghawi gives two words, tahwil wa ta'zim, making it fearsome and making it great. As-Sa'di's note on this verse and the next is the same short line: He made its matter great.",
            "bn": "তারপর আসে ১০১:২, মাল কারিআহ। কুরতুবী একে বলেন ইস্তিফহাম, অর্থাৎ প্রশ্ন: আঘাতকারী কী জিনিস? তাবারীর পাঠে এ প্রশ্ন দিয়ে আল্লাহ সেই মুহূর্তের মর্যাদা বাড়িয়ে দেখাচ্ছেন, যার বিভীষিকা তাঁর বান্দাদের আঘাত করে। মানে, সেটা কত বিশাল, কত ভয়ানক, কত বিভীষিকাময়: মা আ'যামাহা ওয়া আফযাআহা ওয়া আহওয়ালাহা। বাগাভী দেন দুটি শব্দ, তাহওয়ীল ওয়া তা'যীম: ভীতিকর করে তোলা আর বড় করে তোলা। এ আয়াত আর পরের আয়াতে সা'দীর টীকা একই ছোট বাক্য: তিনি এর ব্যাপারটাকে বড় করে দেখিয়েছেন।"
          },
          {
            "en": "In 101:3 the question returns in a fuller form, wa ma adraka ma al-qari'ah. Al-Qurtubi says this too is a question by way of magnifying and exalting its matter, and points to the same pattern at the opening of al-Haqqah: al-haqqah, ma al-haqqah, wa ma adraka ma al-haqqah, saying he has discussed it there already. Ibn Kathir describes 101:3 as Allah speaking to magnify the Day and to make its matter fearsome. The surah thus repeats its name three times before saying anything about it.",
            "bn": "১০১:৩-এ প্রশ্নটা আরও পূর্ণ রূপে ফিরে আসে: ওয়া মা আদরাকা মাল কারিআহ। কুরতুবী বলেন, এটিও প্রশ্ন, এর ব্যাপারটাকে মহিমান্বিত আর ভারী করে দেখানোর জন্য। তিনি সূরা আল-হাক্কাহর শুরুর একই ধাঁচের দিকে ইঙ্গিত করেন: আল-হাক্কাহ, মাল হাক্কাহ, ওয়া মা আদরাকা মাল হাক্কাহ। বলেন, সে আলোচনা আগেই হয়ে গেছে। ইবন কাসীরের ভাষায়, ১০১:৩-এ আল্লাহ দিনটিকে বড় করে আর তার ব্যাপারটাকে ভয়াবহ করে দেখাচ্ছেন। ফলে কিছু বলার আগেই সূরাটি নামটা তিনবার উচ্চারণ করে।"
          },
          {
            "en": "At-Tabari names the one addressed: Allah says to His Prophet Muhammad ﷺ, and what has made you aware, O Muhammad, what thing al-qari'ah is? The Muyassar puts it as, and what thing has taught you about it? The answer, when it comes, is not a definition. The abridged English Ibn Kathir says Allah first intensifies concern and fright for it, then explains it with the words that follow. What follows is a scene of people on that Day.",
            "bn": "কাকে সম্বোধন করা হচ্ছে, তাবারী তা স্পষ্ট করেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, কিসে আপনাকে জানাল আল-কারিআহ কী জিনিস? মুয়াসসারের ভাষায়: কোন জিনিস আপনাকে এর ব্যাপারে জানিয়েছে? উত্তর যখন আসে, তা কোনো সংজ্ঞা নয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহ প্রথমে এ নিয়ে উদ্বেগ আর ভয় বাড়িয়ে দেন, তারপর পরের কথাগুলো দিয়ে তা ব্যাখ্যা করেন। আর সেই পরের কথা হলো, সেদিনের মানুষের একটা দৃশ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Creatures That Fall Into Flame",
          "bn": "আগুনে ঝাঁপ দেওয়া পতঙ্গ"
        },
        "p": [
          {
            "en": "Yawma yakunu al-nasu ka-l-farashi al-mabthuth. At-Tabari reads it straight on from 101:3: al-qari'ah is the Day when people will be like al-farash. He defines al-farash as the creature that keeps falling into the fire and the lamp, and adds laysa bi-ba'ud wa la dhubab, it is neither mosquito nor fly. Al-mabthuth, he says, is the scattered. He then brings Qatadah: this is the farash you have seen tumbling into the fire. Ibn Zayd adds only that it is a likeness Allah has drawn.",
            "bn": "ইয়াওমা ইয়াকূনুন নাসু কাল ফারাশিল মাবসূস। তাবারী একে ১০১:৩-এর সঙ্গে জুড়ে পড়েন: আল-কারিআহ হলো সেই দিন, যেদিন মানুষ হবে আল-ফারাশের মতো। ফারাশের সংজ্ঞা তিনি দেন এভাবে: যা বারবার আগুনে আর বাতিতে গিয়ে পড়ে। সঙ্গে যোগ করেন, লাইসা বিবাউদিন ওয়া লা যুবাব, এটা মশাও নয়, মাছিও নয়। আল-মাবসূস মানে, তাঁর ভাষায়, ছড়ানো-ছিটানো। তারপর আনেন কাতাদার কথা: এ সেই ফারাশ, যাকে আপনারা আগুনে হুমড়ি খেয়ে পড়তে দেখেছেন। ইবন যায়দ শুধু বলেন, এটি আল্লাহর দেওয়া একটি উপমা।"
          },
          {
            "en": "Al-Qurtubi gathers more. Qatadah, he reports, said the farash are flying things that fall into the fire and the lamp; the singular is farashah, and Abu 'Ubaydah said the same. Al-Farra' called them al-hamaj al-ta'ir, small flying creatures, mosquitoes and others, and counted locusts among them. Al-Qurtubi also cites the saying atyash min farashah, more giddy than a farashah. Al-Baghawi describes small flying creatures you see rushing into the fire. The Muyassar says people will be like spread farash in their number, dispersal and movement.",
            "bn": "কুরতুবী আরও কথা জড়ো করেন। তাঁর বর্ণনায় কাতাদা বলেছেন, ফারাশ হলো সেই উড়ন্ত প্রাণী, যা আগুনে আর বাতিতে গিয়ে পড়ে। একবচনে ফারাশাহ, আর আবু উবায়দাও তা-ই বলেছেন। ফাররা একে বলেছেন আল-হামাজুত তাইর, ছোট ছোট উড়ন্ত প্রাণী, মশা ও অন্যান্য, আর পঙ্গপালকেও এর মধ্যে ধরেছেন। কুরতুবী একটি প্রবাদও আনেন: আতইয়াশু মিন ফারাশাহ, ফারাশার চেয়েও বেশি দিশাহীন। বাগাভীর বর্ণনায় এরা ছোট উড়ন্ত প্রাণী, যাদের আগুনে ঝাঁপিয়ে পড়তে দেখা যায়। মুয়াসসার বলে, সংখ্যায়, ছড়িয়ে পড়ায় আর ছোটাছুটিতে মানুষ হবে ছড়ানো ফারাশের মতো।"
          },
          {
            "en": "So the commentators define al-farash by what it does more than by its species: it is drawn to fire and lamps and drops into them. The translation printed with the verse says moths; al-Farra's wider net takes in mosquitoes and locusts, while at-Tabari explicitly excludes mosquitoes and flies. That difference is left as it stands. Al-Qurtubi adds a point of grammar: al-mabthuth, scattered and spread, is masculine because it follows the word's form, as in 54:20, a'jaz nakhlin munqa'ir; mabthuthah would have matched 69:7, a'jaz nakhlin khawiyah.",
            "bn": "তাহলে তাফসীরকারেরা ফারাশকে চেনান প্রজাতি দিয়ে যতটা, তার চেয়ে বেশি তার আচরণ দিয়ে: আগুন আর বাতির দিকে ছুটে যায়, আর তাতে পড়ে যায়। আয়াতের সঙ্গে ছাপা অনুবাদে আছে পতঙ্গ। ফাররার পরিধি বড়, তাতে মশা আর পঙ্গপালও আছে। অথচ তাবারী স্পষ্ট করে মশা আর মাছিকে বাদ দেন। এ মতভেদ যেমন আছে তেমনই রাখা হলো। কুরতুবী একটা ব্যাকরণের কথাও বলেন। আল-মাবসূস, অর্থাৎ ছড়ানো, পুংলিঙ্গে এসেছে শব্দের বাহ্যিক রূপ মেনে, যেমন ৫৪:২০-এ আ'জাযু নাখলিন মুনকাইর। মাবসূসাহ হলে তা মিলত ৬৯:৭-এর আ'জাযু নাখলিন খাওয়িয়াহ-র সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Moths First, Then Locusts",
          "bn": "আগে ফারাশ, পরে পঙ্গপাল"
        },
        "p": [
          {
            "en": "A second line of explanation brings in locusts. At-Tabari reports that some scholars of Arabic said the meaning is ka-ghawgha' al-jarad, like the ghawgha' of locusts, riding one upon another; so people on that Day will surge about among each other. Al-Qurtubi gives the same wording from Ibn Abbas and al-Farra', adding idha bu'ithu, when they are raised. Al-Baghawi gives it from al-Farra' and explains that people at the raising will surge and climb over one another from terror.",
            "bn": "ব্যাখ্যার আরেকটি ধারা পঙ্গপালের কথা আনে। তাবারী জানান, আরবি ভাষার কিছু আলেম বলেছেন, অর্থ হলো কা-গাওগাইল জারাদ, পঙ্গপালের গাওগার মতো, যারা একে অন্যের ওপর চড়ে বসে। সেদিন মানুষও তেমনি একে অন্যের ভেতর দিয়ে ঘুরপাক খাবে। কুরতুবী একই কথা আনেন ইবন আব্বাস (রাঃ) আর ফাররার সূত্রে, সঙ্গে যোগ করেন ইযা বুইসূ, যখন তাদের ওঠানো হবে। বাগাভী তা আনেন ফাররার সূত্রে। তাঁর ব্যাখ্যা, পুনরুত্থানের সময় মানুষ আতঙ্কে একে অন্যের মধ্যে ঢেউয়ের মতো দুলবে আর একে অন্যের ওপর উঠে পড়বে।"
          },
          {
            "en": "Several notes tie this to 54:7, ka-annahum jaradun muntashir, as if they were locusts spread abroad. Ibn Kathir reads 101:4 as people in their spreading and dividing, their going and coming, out of bewilderment at what they face, and cites 54:7 beside it; al-Baghawi cites it too. As-Sa'di says, like spreading locusts surging into each other, and describes al-farash as night creatures that surge about not knowing where to head, rushing into a lit fire from weakness of perception: such is the state of people, the possessors of minds.",
            "bn": "কয়েকটি তাফসীর একে ৫৪:৭-এর সঙ্গে মেলায়: কাআন্নাহুম জারাদুম মুনতাশির, যেন তারা ছড়িয়ে পড়া পঙ্গপাল। ইবন কাসীর ১০১:৪ পড়েন এভাবে: যা ঘটছে তাতে দিশাহারা হয়ে মানুষ ছড়িয়ে পড়ছে, ভাগ হয়ে যাচ্ছে, যাচ্ছে আর আসছে। পাশে তিনি ৫৪:৭ উদ্ধৃত করেন। বাগাভীও তা উদ্ধৃত করেন। সা'দী বলেন, ছড়িয়ে পড়া পঙ্গপালের মতো, যারা একে অন্যের মধ্যে ঢেউ খেলে। ফারাশকে তিনি বলেন রাতের প্রাণী, কোন দিকে যাবে জানে না, এলোমেলো দোলে। আগুন জ্বালালে বোধের দুর্বলতায় তাতে ঝাঁপিয়ে পড়ে। তারপর তিনি বলেন, এ-ই হলো মানুষের অবস্থা, যারা কিনা বুদ্ধির অধিকারী।"
          },
          {
            "en": "Al-Qurtubi alone sets the two verses in sequence. Their first state, he says, is like al-farash, which has no direction and wanders bewildered in every direction; afterwards they become like locusts, because locusts have a direction they make for. On his reading 101:4 and 54:7 describe two stages of the same crowd. Ibn Kathir, al-Baghawi and as-Sa'di set the two images side by side without ordering them. Both readings are reported here, and neither is preferred.",
            "bn": "দুই আয়াতকে পরপর দুটি ধাপে সাজান কেবল কুরতুবী। তিনি বলেন, তাদের প্রথম অবস্থা ফারাশের মতো, যার কোনো দিক নেই, দিশাহারা হয়ে সব দিকে ঘোরে। পরে তারা হয়ে যায় পঙ্গপালের মতো, কারণ পঙ্গপালের একটা দিক থাকে, যেদিকে সে ছোটে। তাঁর পাঠে ১০১:৪ আর ৫৪:৭ একই ভিড়ের দুটি ধাপের ছবি। ইবন কাসীর, বাগাভী আর সা'দী দুটি ছবিকে পাশাপাশি রাখেন, কোনো ক্রম দেন না। দুটো পাঠই এখানে উল্লেখ করা হলো, কোনোটিকে প্রাধান্য দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back From the Fire",
          "bn": "আগুন থেকে টেনে রাখা"
        },
        "p": [
          {
            "en": "Under 101:4 al-Qurtubi cites a hadith from Sahih Muslim. In Muslim's wording (no. 2285), Jabir reports that the Messenger of Allah ﷺ said: \"My likeness and yours is that of a man who lit a fire, and grasshoppers and moths began falling into it while he kept driving them away from it; and I am taking hold of your waist-wraps to keep you from the Fire, and you keep slipping from my hand\" (our translation). Muslim includes it in his Sahih and adds no separate grading.",
            "bn": "১০১:৪-এর আলোচনায় কুরতুবী সহীহ মুসলিম থেকে একটি হাদীস আনেন। মুসলিমের ভাষ্যে (নং ২২৮৫) জাবির (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আমার আর তোমাদের দৃষ্টান্ত সেই লোকের মতো, যে আগুন জ্বালাল। তারপর ফড়িং আর পতঙ্গ তাতে এসে পড়তে লাগল, আর সে তাদের আগুন থেকে তাড়িয়ে দিতে থাকল। আমি তোমাদের কোমরের বাঁধন ধরে আগুন থেকে টেনে রাখছি, আর তোমরা আমার হাত ফসকে বেরিয়ে যাচ্ছ\" (আমাদের অনুবাদ)। মুসলিম এটিকে তাঁর সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The narration does not mention this verse or the Day, and it is not attached to 101:4; al-Qurtubi brings it because both speak of al-farash falling into fire. None of the commentaries fetched for 101:1 to 101:4 attaches a hadith to the verses themselves, and none gives an occasion of revelation. Ma'arif al-Qur'an's note covers the whole surah and speaks only of the weighing of deeds. What the sources give on these verses is the name, the questions, and the image.",
            "bn": "বর্ণনাটিতে এ আয়াত বা সেই দিনের কথা নেই, আর এটি ১০১:৪-এর সঙ্গে সরাসরি যুক্তও নয়। কুরতুবী এটি এনেছেন, কারণ দুটোতেই ফারাশের আগুনে পড়ার কথা আছে। ১০১:১ থেকে ১০১:৪ পর্যন্ত যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই আয়াতগুলোর সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটিই নাযিলের প্রেক্ষাপট বলেনি। মাআরিফুল কুরআনের টীকা পুরো সূরা জুড়ে, আর তাতে কথা শুধু আমল ওজনের। এ আয়াতগুলো নিয়ে উৎসগুলো যা দেয়, তা হলো নামটি, প্রশ্ন দুটি আর ছবিটি।"
          },
          {
            "en": "Read together, the four verses do something a definition could not. They give the Day a name taken from its blow, ask twice what it is, and answer with creatures everyone has watched at a lamp. The hadith adds the other half of that picture: a hand holding people back while the fire is still only a fire. A reader can take the surah's opening as that hand. The warning is being given now, while there is still time to stop circling the flame and turn back.",
            "bn": "চারটি আয়াত মিলে যা করে, কোনো সংজ্ঞা তা পারত না। দিনটির নাম রাখে তার আঘাত থেকে, দুবার জিজ্ঞেস করে সেটা কী, আর উত্তর দেয় এমন প্রাণীর ছবিতে, যাদের বাতির চারপাশে সবাই দেখেছে। হাদীসটি ছবির বাকি অর্ধেক যোগ করে: আগুন যখনো শুধু আগুন, তখন একটা হাত মানুষকে টেনে রাখছে। পাঠক সূরার এই সূচনাকে সেই হাত হিসেবেও নিতে পারেন। সতর্কবাণী আসছে এখনই, যখনো সময় আছে শিখার চারপাশে ঘোরা থামিয়ে ফিরে আসার।"
          }
        ]
      }
    ]
  },
  "101:5": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Moths",
          "bn": "পতঙ্গের পরে চার শব্দ"
        },
        "p": [
          {
            "en": "Wa-takunu al-jibalu ka-l-'ihni al-manfush: and the mountains will be like wool, fluffed up. The Arabic has four words. Wa-takunu, and they will be; al-jibalu, the mountains; ka-l-'ihni, like 'ihn; al-manfush, the fluffed. The verse stands in Surat al-Qari'ah directly after 101:4, the Day when people will be like scattered moths, and directly before 101:6 and 101:7, on him whose scales are heavy and the pleasing life he will have. Those neighbours are named here only as its setting.",
            "bn": "ওয়া তাকূনুল জিবালু কাল ইহনিল মানফূশ: আর পাহাড়গুলো হবে ধুনা পশমের মতো। আরবিতে শব্দ চারটি। ওয়া তাকূনু, আর হবে; আল-জিবালু, পাহাড়গুলো; কাল ইহনি, ইহনের মতো; আল-মানফূশ, ধুনা। সূরা আল-কারিআয় আয়াতটির ঠিক আগে ১০১:৪, যেদিন মানুষ হবে বিক্ষিপ্ত পতঙ্গের মতো। ঠিক পরে ১০১:৬ ও ১০১:৭, যার পাল্লা ভারী আর যে সুখের জীবন পাবে তার কথা। এই প্রতিবেশী আয়াতগুলোর নাম এখানে আসছে শুধু প্রেক্ষাপট বোঝাতে।"
          },
          {
            "en": "So the surah sets two pictures side by side. The first is of people, the second of mountains. The data counts five words in 101:4 and four in this verse, and both are built the same way, on the verb kana, to be, and the particle ka, like. What follows lists what each commentary consulted for this verse says about the two key words, how some of them tie the mountains to the moths before, and where all of them stop. Where they differ, no reading is preferred.",
            "bn": "সূরাটি তাই দুটি ছবি পাশাপাশি রাখে। প্রথমটি মানুষের, দ্বিতীয়টি পাহাড়ের। তথ্য অনুযায়ী ১০১:৪ আয়াতে শব্দ পাঁচটি, আর এ আয়াতে চারটি। দুটোরই গড়ন এক: কানা ক্রিয়া, যার অর্থ হওয়া, আর কা, যার অর্থ মতো। এরপর দেখা হবে, এ আয়াতের জন্য সংগৃহীত প্রতিটি তাফসীর মূল দুটি শব্দ নিয়ে কী বলে। কেউ কেউ পাহাড়ের ছবিকে আগের আয়াতের পতঙ্গের সঙ্গে কীভাবে জোড়েন, আর সবাই কোথায় গিয়ে থামেন, তাও দেখা হবে। মতভেদ যেখানে আছে, সেখানে কোনো একটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wool, Plain or Coloured",
          "bn": "সাদামাটা পশম, নাকি রঙিন"
        },
        "p": [
          {
            "en": "The first word to settle is al-'ihn. Ibn Kathir gives it simply as wool, al-suf, and lists the early authorities who said so: Mujahid, Ikrimah, Sa'id ibn Jubayr, al-Hasan, Qatadah, Ata' al-Khurasani, ad-Dahhak and as-Suddi. Al-Baghawi's whole gloss is two Arabic words, ka-l-suf al-manduf, like carded wool. At-Tabari brings Qatadah by two chains, once saying al-suf al-manfush, the fluffed wool, and once only huwa al-suf, it is wool. On this line the word names the material and nothing more.",
            "bn": "প্রথমে বুঝতে হবে আল-ইহন শব্দটি। ইবন কাসীর সোজাসুজি বলেন, এর অর্থ পশম, আস-সূফ। যাঁরা এ কথা বলেছেন, এমন পূর্বসূরিদের নামও তিনি দেন: মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, হাসান, কাতাদা, আতা আল-খুরাসানী, দাহহাক ও সুদ্দী। বাগাভীর পুরো ব্যাখ্যাই দুটি আরবি শব্দ: কাস সূফিল মানদূফ, ধোনা পশমের মতো। তাবারী কাতাদার কথা আনেন দুটি সূত্রে। একবার তিনি বলেন আস-সূফুল মানফূশ, ধুনা পশম। আরেকবার শুধু হুয়াস সূফ, এ হলো পশম। এ ধারায় শব্দটি কেবল উপাদানের নাম।"
          },
          {
            "en": "Others put colour into the definition. At-Tabari, in his own voice, says al-'ihn is al-alwan min al-suf, the coloured kinds of wool, and adds that the people of interpretation said the same. The Muyassar renders the verse as wool of many colours, al-suf muta'addid al-alwan. Al-Qurtubi reports the lexicographers: al-'ihn is al-suf al-masbugh, dyed wool. So three of the commentaries consulted for this verse, by three different routes, hear colour in the word, while Ibn Kathir and al-Baghawi do not mention it.",
            "bn": "অন্যরা সংজ্ঞার ভেতরে রং নিয়ে আসেন। তাবারী নিজের ভাষায় বলেন, আল-ইহন হলো আল-আলওয়ানু মিনাস সূফ, নানা রঙের পশম। সঙ্গে যোগ করেন, তাফসীরবিদেরাও এমনই বলেছেন। মুয়াসসার আয়াতটির অর্থ করে বহু রঙের পশম, আস-সূফুল মুতাআদ্দিদুল আলওয়ান। কুরতুবী ভাষাবিদদের কথা উদ্ধৃত করেন: আল-ইহন মানে আস-সূফুল মাসবূগ, রং করা পশম। অর্থাৎ এ আয়াতের জন্য সংগৃহীত তিনটি তাফসীর তিন ভিন্ন পথে শব্দটির মধ্যে রঙের অর্থ পায়। ইবন কাসীর ও বাগাভী রঙের কথা বলেন না।"
          },
          {
            "en": "These two lines do not contradict each other, but they are not the same either, and the difference is kept here as it stands. One defines al-'ihn by what it is made of, the other adds how it looks. None of the texts consulted for this verse ties the colour to another verse of the Qur'an, so no such link is drawn here. The article on 52:10 reports as-Sa'di elsewhere describing the mountains taking on colours like carded wool; that reading belongs to his note on that verse.",
            "bn": "এ দুই ধারা পরস্পরবিরোধী নয়, আবার হুবহু এক কথাও নয়। পার্থক্যটা এখানে যেমন আছে তেমনই রাখা হলো। একটি ধারা আল-ইহনকে চেনায় তার উপাদান দিয়ে, অন্যটি সঙ্গে জুড়ে দেয় দেখতে সেটা কেমন। এ আয়াতের জন্য দেখা কোনো তাফসীরই রংটিকে কুরআনের অন্য কোনো আয়াতের সঙ্গে জোড়ে না, তাই এখানেও এমন কোনো যোগসূত্র টানা হয়নি। ৫২:১০ আয়াতের প্রবন্ধে আছে, সাদী অন্য জায়গায় বলেছেন পাহাড়গুলো ধুনা পশমের মতো নানা রং ধারণ করবে। সে ব্যাখ্যা তাঁর ওই আয়াতের টীকার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Teased Apart by Hand",
          "bn": "হাতে ধুনে আলগা করা"
        },
        "p": [
          {
            "en": "The second word, al-manfush, describes what has been done to the wool. Al-Qurtubi explains it as al-suf alladhi yunfash bi-l-yad, wool that is teased apart by hand, and the Muyassar uses the same clause, yunfash bi-l-yad. Al-Baghawi's word is al-manduf, carded. The abridged English Ibn Kathir renders the verse as wool, carded, and the translation printed with the verse here has fluffed up. Each of these describes fibres pulled loose from one another until they no longer hold together.",
            "bn": "দ্বিতীয় শব্দ আল-মানফূশ জানায়, পশমটির সঙ্গে কী করা হয়েছে। কুরতুবী এর ব্যাখ্যা দেন আস-সূফুল্লাযী ইউনফাশু বিল ইয়াদ, যে পশম হাত দিয়ে ধুনে আলগা করা হয়। মুয়াসসারেও হুবহু একই কথা: ইউনফাশু বিল ইয়াদ। বাগাভীর শব্দ আল-মানদূফ, ধোনা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আয়াতটির অনুবাদ ধোনা পশম, আর এখানে আয়াতের সঙ্গে ছাপা অনুবাদে আছে ফুলিয়ে তোলা। সবগুলোর ছবি একই: আঁশগুলো একটা থেকে আরেকটা টেনে ছাড়ানো হয়, শেষে সেগুলো আর একসঙ্গে লেগে থাকে না।"
          },
          {
            "en": "Two commentators push the picture further. Ibn Kathir says the mountains will have become like fluffed wool alladhi qad shara'a fi-l-dhahab wa-l-tamazzuq, which has begun to go and to tear apart. As-Sa'di says it is wool that has been left extremely weak, tatiru bihi adna rih, the slightest wind blows it away. So the emphasis falls differently. Al-Qurtubi and the Muyassar dwell on the hand that teases, Ibn Kathir on the wearing and tearing, and as-Sa'di on how little it takes to carry it off.",
            "bn": "দুজন তাফসীরকার ছবিটাকে আরও এগিয়ে নেন। ইবন কাসীর বলেন, পাহাড়গুলো হয়ে যাবে এমন ধুনা পশমের মতো, আল্লাযী কাদ শারাআ ফিয যাহাবি ওয়াত তামাযযুক, যা মিলিয়ে যেতে ও ছিঁড়ে যেতে শুরু করেছে। সাদী বলেন, এ সেই পশম যা অত্যন্ত দুর্বল হয়ে পড়ে আছে, তাতীরু বিহী আদনা রীহ, সামান্যতম বাতাসেই উড়ে যায়। জোর তাই পড়ে ভিন্ন ভিন্ন জায়গায়। কুরতুবী ও মুয়াসসারের নজর ধুনে দেওয়া হাতের দিকে, ইবন কাসীরের নজর ক্ষয়ে ছিঁড়ে যাওয়ার দিকে। আর সাদীর নজর এই কথায় যে, উড়িয়ে নিতে কত কম লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "From Fibre to Floating Dust",
          "bn": "আঁশ থেকে উড়ন্ত ধুলা"
        },
        "p": [
          {
            "en": "Several commentaries do not stop at the wool. Al-Qurtubi adds ay tasir haba'an wa tazul, that is, they become haba', fine dust, and pass away, and supports it from another place in the Qur'an: haba'an munbaththa, dust scattered about, the wording of 56:6. The Muyassar says the same in nearly the same words: the mountains become haba' and vanish. In these two notes the fluffed wool is a stage on the way to something lighter still, and then to nothing at all.",
            "bn": "কয়েকটি তাফসীর পশমে এসে থামে না। কুরতুবী যোগ করেন আই তাসীরু হাবাআন ওয়া তাযূল, অর্থাৎ সেগুলো হয়ে যাবে হাবা, মিহি ধুলা, তারপর মিলিয়ে যাবে। এর সমর্থনে তিনি কুরআনের আরেক জায়গার কথা আনেন: হাবাআন মুনবাসসা, চারদিকে ছড়ানো ধুলা, যা ৫৬:৬ আয়াতের শব্দ। মুয়াসসারও প্রায় একই ভাষায় বলে, পাহাড়গুলো হাবা হয়ে মিলিয়ে যাবে। এই দুই টীকায় ধুনা পশম একটা ধাপ মাত্র। তারপর আসে আরও হালকা কিছু, শেষে একেবারে কিছুই না।"
          },
          {
            "en": "As-Sa'di sets out the fullest sequence. He opens with al-jibal al-summ al-silab, the solid, hard mountains, which become like fluffed wool. He then quotes 27:88: you see the mountains and think them firmly fixed, while they pass as the clouds pass. After that, he says, they become haba'an manthura, scattered dust, and dwindle away until nothing of them is left to be seen. His is the only note consulted here that names a verse showing the mountains in motion before they vanish.",
            "bn": "ধাপগুলো সবচেয়ে পুরোপুরি সাজিয়ে দেন সাদী। তিনি শুরু করেন আল-জিবালুস সুম্মুস সিলাব দিয়ে, নিরেট কঠিন পাহাড়, যা হয়ে যাবে ধুনা পশমের মতো। তারপর উদ্ধৃত করেন ২৭:৮৮: তুমি পাহাড়গুলো দেখে ভাবো সেগুলো অনড়, অথচ সেগুলো চলছে মেঘের চলার মতো। তিনি বলেন, এরপর সেগুলো হয়ে যাবে হাবাআন মানসূরা, বিক্ষিপ্ত ধুলা, আর ক্ষয়ে ক্ষয়ে এমনভাবে মিলিয়ে যাবে যে দেখার মতো কিছুই বাকি থাকবে না। এখানে সংগৃহীত টীকাগুলোর মধ্যে কেবল তাঁরটিই এমন আয়াতের উল্লেখ করে, যেখানে মিলিয়ে যাওয়ার আগে পাহাড়ের চলার ছবি আছে।"
          },
          {
            "en": "At-Tabari closes his note with a report in the passive, wa-dhukira, and it has been mentioned, that the mountains will travel over the earth while still in the form of mountains, like haba'. He names no one for this report and gives it no chain, unlike the two sayings of Qatadah just before it. It is reported here exactly as he left it: something mentioned, with its source unnamed. It is not added to as-Sa'di's sequence as if the two were one account.",
            "bn": "তাবারী তাঁর টীকা শেষ করেন কর্মবাচ্যে একটি বর্ণনা দিয়ে, ওয়া যুকিরা, উল্লেখ করা হয়েছে যে পাহাড়গুলো পাহাড়ের আকৃতিতেই পৃথিবীর উপর দিয়ে চলবে, হাবার মতো। এ বর্ণনার জন্য তিনি কারও নাম নেন না, কোনো সনদও দেন না। ঠিক আগের কাতাদার দুটি কথার বেলায় কিন্তু সনদ ছিল। তাই এখানেও কথাটা তিনি যেভাবে রেখেছেন সেভাবেই থাকল: একটি উল্লিখিত কথা, যার উৎসের নাম নেই। সাদীর ধারাবাহিকতার সঙ্গে একে এক বিবরণ বানিয়ে জুড়ে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Day for Moths and Mountains",
          "bn": "পতঙ্গ ও পাহাড়ের একই দিন"
        },
        "p": [
          {
            "en": "How does the mountain picture relate to the people picture before it? At-Tabari answers through his paraphrase. He opens the verse with wa-yawma takunu al-jibalu, and on the Day the mountains will be, so the yawm, the Day, that began 101:4 carries straight into this verse. On his reading the scattered moths and the fluffed wool are not two separate scenes but two sights on the same Day, one about the living and one about the earth they stood on.",
            "bn": "আগের আয়াতে মানুষের ছবি, এ আয়াতে পাহাড়ের। দুটোর সম্পর্ক কী? তাবারী উত্তর দেন তাঁর ভাষ্যের গড়ন দিয়েই। তিনি আয়াতটি শুরু করেন ওয়া ইয়াওমা তাকূনুল জিবাল দিয়ে, আর যেদিন পাহাড়গুলো হবে। অর্থাৎ ১০১:৪ আয়াত যে ইয়াওম বা দিন দিয়ে শুরু, সেই দিনটিই সরাসরি এ আয়াতে গড়িয়ে আসে। তাঁর পাঠে বিক্ষিপ্ত পতঙ্গ আর ধুনা পশম আলাদা দুটি দৃশ্য নয়। একই দিনের দুটি চেহারা, একটি জীবিত মানুষের, অন্যটি যে মাটির উপর তারা দাঁড়িয়ে ছিল তার।"
          },
          {
            "en": "As-Sa'di draws the link as a contrast. On 101:4, consulted separately for this purpose, he says people, from the severity of terror, will be like spreading locusts surging into each other, and like the night creatures that do not know where to turn and fall into a lit fire through weakness of perception; then he says, this is the state of people, the possessors of minds. His note on our verse begins wa-amma al-jibal al-summ al-silab: and as for the solid, hard mountains.",
            "bn": "সাদী যোগসূত্রটা দেখান বৈপরীত্য হিসেবে। ১০১:৪ আয়াতে তাঁর টীকা এ উদ্দেশ্যে আলাদা করে সংগ্রহ করা হয়েছে। সেখানে তিনি বলেন, ভয়ের তীব্রতায় মানুষ হবে ছড়িয়ে পড়া পঙ্গপালের মতো, একে অন্যের উপর আছড়ে পড়বে। আবার রাতের সেই পতঙ্গের মতো, যারা জানে না কোন দিকে যাবে, আর বোঝার দুর্বলতায় জ্বালানো আগুনে ঝাঁপ দেয়। তারপর তিনি বলেন, এ হলো বুদ্ধিসম্পন্ন মানুষের অবস্থা। আর এ আয়াতে তাঁর টীকা শুরু হয় ওয়া আম্মাল জিবালুস সুম্মুস সিলাব দিয়ে: আর নিরেট কঠিন পাহাড়গুলোর কথা যদি বলি।"
          },
          {
            "en": "In as-Sa'di's framing, then, the creatures with minds are thrown into confusion, and the hardest matter on earth goes slack and weak. He also says where the pair of pictures leads: once the mountains have dissolved, the scales are set up and people are divided into two groups, the fortunate and the wretched. Ibn Kathir moves the same way, saying that after this Allah tells what the deeds of those who acted come to, honour or disgrace according to their deeds.",
            "bn": "সাদীর এই বিন্যাসে তাই বুদ্ধিসম্পন্ন সৃষ্টি পড়ে যায় দিশাহারা অবস্থায়, আর পৃথিবীর সবচেয়ে কঠিন বস্তু হয়ে পড়ে ঢিলেঢালা আর দুর্বল। ছবি দুটি কোথায় গিয়ে পৌঁছায়, তাও তিনি বলেন। পাহাড় মিলিয়ে গেলে পাল্লা দাঁড় করানো হবে, আর মানুষ ভাগ হবে দুই দলে: সৌভাগ্যবান ও হতভাগা। ইবন কাসীরও একই পথে এগোন। তিনি বলেন, এরপর আল্লাহ জানাচ্ছেন আমলকারীদের আমলের পরিণতি কী হবে, আমল অনুযায়ী সম্মান না অপমান।"
          },
          {
            "en": "Ma'arif al-Qur'an, whose note covers the whole surah at once, takes up only the weighing of deeds and says nothing particular about the mountains. The abridged English Ibn Kathir, in the same grouped text, explains the moths of 101:4 as people scattering, coming and going, bewildered at what is happening to them. That belongs to the previous verse and is named here only so the two pictures can be seen together. The weighing itself is left to 101:6 and the verses after it.",
            "bn": "মাআরিফুল কুরআনের টীকা পুরো সূরাকে একসঙ্গে ধরে। সেখানে কেবল আমল ওজনের আলোচনা আছে, পাহাড় নিয়ে আলাদা কিছু নেই। একই সম্মিলিত লেখায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১০১:৪ আয়াতের পতঙ্গের ব্যাখ্যা দেয় এভাবে: মানুষ ছড়িয়ে পড়ছে, আসছে আর যাচ্ছে, কী ঘটছে বুঝতে না পেরে দিশেহারা। এ কথা আগের আয়াতের। এখানে এর নাম আসছে শুধু দুটি ছবি একসঙ্গে দেখার জন্য। ওজনের বিষয়টি ১০১:৬ আর তার পরের আয়াতগুলোর জন্য রেখে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Phrase Again in al-Ma'arij",
          "bn": "আল-মাআরিজে একই বাক্যাংশ"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his note with wa-qad mada fi surat sa'ala sa'il: it has already been discussed in the surah that begins sa'ala sa'il, al-Ma'arij. There, at 70:9, stand the words wa-takunu al-jibalu ka-l-'ihn, and the mountains will be like 'ihn. These are the first three words of our verse, without al-manfush. So 70:9 has three words and 101:5 has four, and the added word is what tells us the wool has been teased apart.",
            "bn": "কুরতুবী তাঁর টীকা শেষ করেন ওয়া কাদ মাদা ফী সূরাতি সাআলা সাইল দিয়ে: এ নিয়ে আলোচনা আগেই হয়েছে সাআলা সাইল দিয়ে শুরু হওয়া সূরায়, অর্থাৎ আল-মাআরিজে। সেখানে ৭০:৯ আয়াতে আছে ওয়া তাকূনুল জিবালু কাল ইহন, আর পাহাড়গুলো হবে ইহনের মতো। এ আমাদের আয়াতের প্রথম তিনটি শব্দ, আল-মানফূশ ছাড়া। ফলে ৭০:৯ আয়াতে শব্দ তিনটি আর ১০১:৫ আয়াতে চারটি। বাড়তি শব্দটিই জানিয়ে দেয় পশমটা ধুনে আলগা করা।"
          },
          {
            "en": "That neighbourhood is already treated in this collection. The article on 70:8, the sky like al-muhl, looks at 70:9 beside it and reports Ibn Kathir setting 101:5 next to it. The articles on 52:10, the mountains moving, and 20:106, the levelled plain, carry as-Sa'di's longer account of the stages through which the mountains pass. Those articles are pointed to here by number rather than rebuilt, and nothing from them is attributed to the commentaries on this verse.",
            "bn": "আশপাশের এই আয়াতগুলো এ সংকলনে আগেই আলোচিত হয়েছে। ৭০:৮ আয়াতে আকাশ হবে মুহলের মতো। সে আয়াতের প্রবন্ধ পাশের ৭০:৯ আয়াতটিও দেখে, আর জানায় ইবন কাসীর সেখানে ১০১:৫ আয়াতকে পাশাপাশি রেখেছেন। ৫২:১০ (পাহাড়ের চলা) আর ২০:১০৬ (সমতল প্রান্তর) আয়াতের প্রবন্ধে আছে সাদীর দীর্ঘ বিবরণ: পাহাড় কোন কোন ধাপ পেরোবে। সেগুলো এখানে নতুন করে লেখা হয়নি, শুধু নম্বর দিয়ে দেখিয়ে দেওয়া হলো। সেখান থেকে কিছুই এ আয়াতের তাফসীরের নামে চালানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Commentaries Fall Silent",
          "bn": "তাফসীর যেখানে চুপ"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. Ibn Kathir's grouped notes on the surah do carry narrations, but they concern the fire named in 101:11 and are not attached to this verse, so none is quoted here. None of the texts consulted here gives an occasion of revelation for the verse either. What the sources offer on the mountains is the meaning of two words, a few cross-references, and an unnamed report in at-Tabari, and that is all this article reports.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদিস জুড়ে দেয়নি। সূরাটির উপর ইবন কাসীরের সম্মিলিত টীকায় কিছু বর্ণনা আছে বটে, তবে সেগুলো ১০১:১১ আয়াতে বলা আগুন নিয়ে, এ আয়াত নিয়ে নয়। তাই এখানে কোনোটি উদ্ধৃত হয়নি। আয়াতটি কোন প্রেক্ষাপটে নাজিল হয়েছে, সংগৃহীত কোনো লেখা তাও জানায় না। পাহাড় নিয়ে উৎসগুলো যা দেয়, তা হলো দুটি শব্দের অর্থ, কয়েকটি আয়াতের বরাত, আর তাবারীর একটি নামহীন বর্ণনা। এ প্রবন্ধ এর বাইরে কিছু বলে না।"
          },
          {
            "en": "That restraint extends to the physical question. The commentators speak of wool, a hand that teases it, a wind that lifts it, and dust that disappears. They do not explain what happens to rock and stone, and the article does not fill that gap with explanations of its own. The verse describes an event of the unseen Day in the language of something familiar, and the description here stops where the verse and its commentators stop, without adding any account of how it will come about.",
            "bn": "পাহাড়ের বস্তুগত দিক নিয়েও একই সংযম। তাফসীরকারেরা কথা বলেন পশম নিয়ে, পশম ধোনার হাত, তা উড়িয়ে নেওয়া বাতাস আর মিলিয়ে যাওয়া ধুলা নিয়ে। পাথর আর শিলার কী হবে, তার ব্যাখ্যা তাঁরা দেন না। এ প্রবন্ধও নিজের কোনো ব্যাখ্যা দিয়ে সে ফাঁক ভরায় না। আয়াতটি অদেখা সেই দিনের এক ঘটনা বোঝায় চেনা জিনিসের ভাষায়। এখানে বর্ণনা থামছে ঠিক সেখানে, যেখানে আয়াত আর তার তাফসীরকারেরা থেমেছেন। কীভাবে তা ঘটবে, তার কোনো বিবরণ যোগ করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavy Becomes Light",
          "bn": "ভারী যখন হালকা"
        },
        "p": [
          {
            "en": "Read in its place, the verse prepares a reversal of weight. The mountains are the heaviest things a listener can picture, and the commentators describe them as fibres a hand can pull apart and a breath of wind can carry. The very next verses turn to scales, to him whose scales are heavy and him whose scales are light. As-Sa'di's sequence puts the setting up of the scales after the mountains have gone, so the measure of weight passes from the earth to the deeds.",
            "bn": "সূরার ভেতরে নিজের জায়গায় রেখে পড়লে দেখা যায়, আয়াতটি ওজনের হিসাব উল্টে দেওয়ার জমি তৈরি করছে। শ্রোতা যত জিনিস কল্পনা করতে পারে, পাহাড়ই তার মধ্যে সবচেয়ে ভারী। অথচ তাফসীরকারেরা সেই পাহাড়কে দেখান এমন আঁশের মতো, যা হাতে টেনে আলাদা করা যায়, এক ঝলক বাতাসেই উড়ে যায়। ঠিক পরের আয়াতগুলোতেই আসে পাল্লার কথা: যার পাল্লা ভারী আর যার পাল্লা হালকা। সাদীর ধারাবাহিকতায় পাল্লা দাঁড় করানো হয় পাহাড় চলে যাওয়ার পরে। ওজনের মাপ তাই সরে যায় মাটি থেকে আমলের দিকে।"
          },
          {
            "en": "A reader can carry that into an ordinary week. Much of what feels fixed, a position, a reputation, a plan, an argument won, is lighter than a mountain, and the surah shows even the mountain coming loose. That is not offered to make life feel pointless. It turns attention to the one thing the surah says will be weighed. The question the verse leaves is a practical one: of everything I spend effort on, how much would still register on that scale?",
            "bn": "এ কথা পাঠক নিজের সাধারণ দিনগুলোর সঙ্গেও মিলিয়ে দেখতে পারেন। পদ, সুনাম, পরিকল্পনা, তর্কে জেতা: যা কিছু আমাদের কাছে অটল মনে হয়, তার অনেকটাই পাহাড়ের চেয়ে হালকা। অথচ সূরাটি দেখায়, পাহাড়ও আলগা হয়ে যায়। এ কথা জীবনকে অর্থহীন দেখানোর জন্য নয়। বরং মনোযোগ ফেরানোর জন্য, সেই একটি জিনিসের দিকে, যা ওজন করা হবে বলে সূরাটি জানায়। আয়াতটি যে প্রশ্ন রেখে যায় তা খুব বাস্তব: যত কিছুর পেছনে আমি খাটছি, তার কতটুকু সেই পাল্লায় কোনো ওজন পাবে?"
          }
        ]
      }
    ]
  },
  "101:7": {
    "sections": [
      {
        "h": {
          "en": "Four Words Past the Scales",
          "bn": "পাল্লার পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Fa-huwa fi 'ishatin radiya: then he will be in a life that is radiya. In Arabic the verse is four words, the same count as 101:6 before it and 101:8 after it. The English translation used here renders it he will be in a pleasant life, and the Bengali has him living a happy life. The opening fa, then, ties it to 101:6, as for the one whose scales are heavy, so that the two verses read as one sentence: a condition, and what follows from it.",
            "bn": "ফাহুয়া ফী ঈশাতির রাদিয়া: তারপর সে থাকবে এমন এক জীবনে, যা রাদিয়া। আরবিতে আয়াতটিতে চারটি শব্দ, ঠিক আগের ১০১:৬ আর পরের ১০১:৮ আয়াতের সমান। এখানে ব্যবহৃত ইংরেজি অনুবাদ বলছে, সে থাকবে আনন্দময় জীবনে, আর বাংলা অনুবাদে আছে, সে সুখী জীবন যাপন করবে। শুরুর ফা শব্দটির অর্থ তারপর। এটি আয়াতটিকে বেঁধে দেয় ১০১:৬ আয়াতের সঙ্গে, যেখানে বলা হয়েছে যার পাল্লা ভারী হবে তার কথা। ফলে দুই আয়াত মিলে একটিই বাক্য: আগে শর্ত, পরে তার ফল।"
          },
          {
            "en": "The surah has spent five verses on the Striker before this. It named the Day, asked twice what it is, and then gave two pictures: people like scattered moths in 101:4, and mountains like fluffed wool in 101:5. Only then does it turn to outcomes, and it gives the first of them to the person whose scales are heavy. The other outcome follows in 101:8 and 101:9, which this study leaves to their own place. Here the subject is the pleasant life alone.",
            "bn": "এর আগে পাঁচটি আয়াত জুড়ে সূরাটি কথা বলেছে আল-কারিআ, মহা আঘাতকারীকে নিয়ে। দিনটির নাম নিয়েছে, দুবার জিজ্ঞেস করেছে সেটা কী। তারপর দুটি ছবি দিয়েছে। ১০১:৪ আয়াতে মানুষ বিক্ষিপ্ত পতঙ্গের মতো, আর ১০১:৫ আয়াতে পাহাড় ধুনা পশমের মতো। এরপরই সূরা আসে পরিণামের কথায়, আর প্রথম পরিণামটি সে দেয় ভারী পাল্লার মানুষকে। অন্য পরিণামের কথা আছে ১০১:৮ ও ১০১:৯ আয়াতে, সেগুলো তাদের নিজের জায়গায় থাকুক। এখানে আলোচনা কেবল সুখের জীবন নিয়ে।"
          },
          {
            "en": "The adjective is where the commentators slow down. Radiya has the shape of an agent noun, the form for one who does something, so taken at face value it means pleased. Yet it is the person, not the life, who is usually said to be pleased. Al-Qurtubi names the form outright when he sets out one of the readings: the life, he says there, is fa'ila li-r-rida, a doer of pleasing. The commentators divide over what that means, and each side pictures the life differently.",
            "bn": "তাফসীরকারেরা থেমে দাঁড়ান বিশেষণটির কাছে এসে। রাদিয়া শব্দের গড়ন কর্তাবাচক, অর্থাৎ যে কাজটা করে তার রূপ। তাই সোজাসুজি ধরলে এর মানে দাঁড়ায় খুশি। অথচ খুশি তো সাধারণত হয় মানুষ, জীবন নয়। কুরতুবী একটি ব্যাখ্যা তুলে ধরার সময় গড়নটির নাম সরাসরি বলে দেন। সেখানে তিনি জীবনকে বলেন ফাইলা লির-রিদা, অর্থাৎ যে খুশি করে। এর মানে কী, তা নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। আর প্রত্যেক পক্ষ জীবনটার ছবি আঁকে আলাদা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Life He Was Pleased With",
          "bn": "যে জীবনে সে খুশি"
        },
        "p": [
          {
            "en": "At-Tabari carries, by a chain through Waki' and Sufyan to Ibn Abi Najih, the explanation of Mujahid: fi 'ishatin radiya means in a life that he has been pleased with, in Paradise. The life is the thing approved, and the man is the one who approves it. Al-Baghawi gives the same sense in one word, mardiyya, pleased-with, and adds in Paradise. Al-Qurtubi opens his own comment the same way: 'aysh mardi, a pleasing life, one that its owner is pleased with.",
            "bn": "তাবারী ওয়াকী ও সুফিয়ান হয়ে ইবন আবী নাজীহ পর্যন্ত এক সনদে মুজাহিদের ব্যাখ্যা এনেছেন। ফী ঈশাতির রাদিয়া মানে, এমন জীবনে যাতে সে খুশি হয়েছে, জান্নাতে। এখানে পছন্দের বস্তু জীবনটা, আর পছন্দ করছে মানুষটি। বাগাভী একই অর্থ দেন এক শব্দে: মারদিয়্যা, অর্থাৎ যাতে খুশি হওয়া যায়। সঙ্গে যোগ করেন, জান্নাতে। কুরতুবীও নিজের আলোচনা শুরু করেন একইভাবে: আইশ মারদি, সন্তোষের জীবন, যাতে তার মালিক খুশি।"
          },
          {
            "en": "Al-Baghawi then quotes the grammarian az-Zajjaj in a slightly different turn of phrase: dhat rida, a life possessed of pleasing, which its owner is pleased with. Az-Zajjaj does not make the life an agent that acts. He makes it the bearer of a quality, a life that has pleasing in it, and then names who enjoys that quality. His last words land where Mujahid's did: the owner of that life is content with it, and nothing in the phrase asks the life itself to do anything.",
            "bn": "এরপর বাগাভী ব্যাকরণবিদ যাজ্জাজের কথা আনেন, একটু ভিন্ন ভঙ্গিতে: যাতা রিদা, সন্তোষ-ধারণকারী জীবন, যাতে তার মালিক খুশি। যাজ্জাজ জীবনকে কাজের কর্তা বানান না। তিনি জীবনকে দেখেন একটি গুণের ধারক হিসেবে, এমন জীবন যার ভেতরে সন্তোষ আছে। তারপর বলে দেন সে গুণ ভোগ করে কে। তাঁর কথা শেষ হয় ঠিক মুজাহিদের জায়গায়: সে জীবনের মালিক তাতে তৃপ্ত। জীবনকে নিজে কিছু করতে হয়, এমন কিছু তাঁর কথায় নেই।"
          },
          {
            "en": "On this first reading, the active form of radiya points past the life to the person. The pleasure belongs to him, and the life is its object, much as we call a day happy because of the person who lives it. Mujahid, al-Baghawi and the opening line of al-Qurtubi give this sense as the meaning, without any qualification. It is the plain reading, and it asks little of the imagination: a life its owner approves of, in Paradise.",
            "bn": "এই প্রথম ব্যাখ্যায় রাদিয়া শব্দের কর্তাবাচক রূপ জীবন ছাড়িয়ে ইঙ্গিত করে মানুষটির দিকে। খুশিটা তার, আর জীবনটা সেই খুশির বিষয়। যেমন কোনো দিনকে আমরা আনন্দের দিন বলি, যে মানুষ দিনটা কাটায় তার আনন্দের কারণে। মুজাহিদ, বাগাভী আর কুরতুবীর প্রথম বাক্য কোনো শর্ত ছাড়াই এই অর্থটি দেন। এটাই সহজ পাঠ, কল্পনার উপর খুব বেশি ভার দেয় না: জান্নাতে এমন এক জীবন, যা তার মালিকের মনঃপূত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Life That Does the Pleasing",
          "bn": "যে জীবন নিজেই খুশি করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second reading, under the words it is said. Radiya here is a true doer of pleasing, and the pleasing it does is softness and yielding to its people. The verb, he explains, belongs to the life itself, because it gave contentment from its own side. He adds a definition that this reading rests on: al-'isha is a word that gathers together the blessings that are in Paradise. So the whole of that life, and each thing within it, is pictured as giving way.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন। এখানে রাদিয়া সত্যিকার অর্থেই খুশি করার কর্তা। আর সেই খুশি করা মানে কোমল হওয়া, জান্নাতবাসীর কাছে বশ মানা। তিনি বুঝিয়ে বলেন, ক্রিয়াটা জীবনেরই, কারণ জীবন নিজের দিক থেকে সন্তোষ দিয়েছে। এ ব্যাখ্যা যে সংজ্ঞার উপর দাঁড়িয়ে, তাও তিনি যোগ করেন: আল-ঈশা এমন শব্দ, যা জান্নাতের সব নিয়ামতকে এক করে। ফলে পুরো জীবনটা, আর তার ভেতরের প্রতিটি জিনিস, ছবিতে ধরা দেয় নুয়ে পড়া অবস্থায়।"
          },
          {
            "en": "He gives examples. The raised couches stand high, he says, and when a friend of Allah draws near them they lower themselves until he is settled upon them, and then rise again as they were. The tree is the same: its branches are high, and when the friend of Allah wants its fruit they hang down to him until he takes it, sitting or standing. Al-Qurtubi links this to the words qutufuha daniya, its clusters hanging near, which are 69:23.",
            "bn": "তিনি উদাহরণও দেন। উঁচু করে রাখা আসনগুলো উঁচুতেই থাকে। আল্লাহর কোনো ওলী কাছে এলে সেগুলো নিচে নেমে আসে, যতক্ষণ না তিনি তাতে ঠিকমতো বসেন। তারপর আবার আগের মতো উঁচু হয়ে যায়। গাছের বেলাতেও একই কথা। তার ডালপালা উঁচুতে, কিন্তু আল্লাহর ওলী ফল চাইলে ডাল তাঁর দিকে ঝুলে নামে, আর তিনি বসে বা দাঁড়িয়ে তা পেড়ে নেন। কুরতুবী এ কথাকে জুড়ে দেন কুতূফুহা দানিয়া শব্দের সঙ্গে, যার অর্থ তার ফলের গুচ্ছ কাছে ঝুলে থাকবে। এটি ৬৯:২৩ আয়াত।"
          },
          {
            "en": "Wherever such a person walks, al-Qurtubi goes on, or moves from place to place, a river runs with him where he wills, upward and downward. He connects this to yufajjirunaha tafjira, they make it gush forth abundantly, from 76:6, where the Qur'an speaks of a spring the servants of Allah drink from. He also brings a report introduced only as in the khabar, with no source or chain, on how such streams flow; this study notes it and builds nothing on it. His summary: all these things are a life that gave contentment from itself.",
            "bn": "কুরতুবী আরও বলেন, এমন মানুষ যেখানেই হাঁটেন বা এক জায়গা থেকে অন্য জায়গায় যান, একটি নহর তাঁর সঙ্গে বয়ে চলে, তিনি যেদিকে চান সেদিকে, উঁচুতে বা নিচুতে। তিনি এটাকে মেলান ইউফাজ্জিরূনাহা তাফজীরা কথাটির সঙ্গে, অর্থাৎ তারা একে প্রবাহিত করবে প্রচুর ধারায়। কথাটি ৭৬:৬ আয়াতের, যেখানে কুরআন এমন এক ঝরনার কথা বলে যা থেকে আল্লাহর বান্দারা পান করবে। তিনি 'খবরে আছে' বলে একটি বর্ণনাও আনেন এসব নহর কীভাবে বয় তা নিয়ে, কোনো সূত্র বা সনদ ছাড়া। এ আলোচনা সেটুকু উল্লেখ করেই থামছে, তার উপর কিছু দাঁড় করাচ্ছে না। তাঁর সারকথা: এসবই এমন জীবন, যা নিজে থেকে সন্তোষ দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Reading Set Aside",
          "bn": "দুই ব্যাখ্যাই রইল"
        },
        "p": [
          {
            "en": "The two readings differ in where they place the pleasure. On Mujahid's reading, al-Baghawi's and al-Qurtubi's opening line, the person is pleased and the life is pleasing to him. On the reading al-Qurtubi gives as it is said, the life is the active one: it yields, lowers itself and follows. Az-Zajjaj, as al-Baghawi quotes him, stands nearer the first, since his words end with the owner being pleased. Al-Qurtubi lists both, and the passage consulted does not weigh one against the other.",
            "bn": "দুই ব্যাখ্যার পার্থক্য হলো, খুশিটা তারা কোথায় রাখে। মুজাহিদের ব্যাখ্যায়, বাগাভীর কথায় আর কুরতুবীর প্রথম বাক্যে খুশি হয় মানুষটি, আর জীবনটা তার কাছে প্রিয়। কুরতুবী 'বলা হয়' দিয়ে যে ব্যাখ্যা আনেন, তাতে সক্রিয় জীবন নিজেই। সে বশ মানে, নুয়ে আসে, সঙ্গে চলে। বাগাভী যাজ্জাজের যে কথা উদ্ধৃত করেন, তা প্রথম ব্যাখ্যারই কাছাকাছি, কারণ তাঁর কথার শেষে মালিকই খুশি। কুরতুবী দুটোই উল্লেখ করেন। যে অংশটি দেখা হয়েছে, সেখানে তিনি একটিকে অন্যটির উপর প্রাধান্য দেননি।"
          },
          {
            "en": "This study does not choose between them either. Nothing in the texts consulted sets the two against each other, and a life that yields to its people could also be a life they are pleased with. Still, they are two readings of one word, and the honest course is to keep both, each with the names that carry it. What a reader can hold from either is that the word describes a life with nothing in it at odds with the one who lives it.",
            "bn": "এ আলোচনাও দুইয়ের মধ্যে কোনোটি বেছে নিচ্ছে না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই দুই ব্যাখ্যাকে পরস্পরের বিরুদ্ধে দাঁড় করায়নি। আর যে জীবন বাসিন্দাদের কাছে বশ মানে, তাতে তারা খুশিও থাকতে পারে। তবু এগুলো একই শব্দের দুটি ব্যাখ্যা। তাই সৎ পথ হলো দুটোই রেখে দেওয়া, যার যার বাহকের নামসহ। পাঠক যে ব্যাখ্যাই ধরুন, একটি কথা হাতে থাকে: শব্দটি এমন জীবনের বর্ণনা দেয়, যার কোনো কিছুই তার বাসিন্দার বিপরীতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where That Life Is Lived",
          "bn": "সে জীবনের ঠিকানা"
        },
        "p": [
          {
            "en": "On the place there is no disagreement in the texts consulted. Ibn Kathir's Arabic comment on this verse is three words: ya'ni fi al-janna, meaning in Paradise. At-Tabari carries the same words from Qatada, by a chain through Bishr, Yazid and Sa'id. Mujahid's explanation, quoted above, also ends in Paradise. The Muyassar paraphrases 101:6 and 101:7 together: as for the one whose scales of good deeds outweigh, he is in a pleasing life, in Paradise. As-Sa'di says simply: in the Gardens of Bliss, jannat an-na'im.",
            "bn": "জায়গা নিয়ে যে তাফসীরগুলো দেখা হয়েছে, তাতে কোনো মতভেদ নেই। এ আয়াতে ইবন কাসীরের আরবি মন্তব্য মাত্র তিনটি শব্দ: ইয়ানী ফিল জান্নাহ, অর্থাৎ জান্নাতে। তাবারী বিশর, ইয়াযীদ ও সাঈদের সনদে কাতাদা থেকে ঠিক একই কথা এনেছেন। ওপরে উদ্ধৃত মুজাহিদের ব্যাখ্যাও শেষ হয়েছে জান্নাতে গিয়ে। মুয়াসসার ১০১:৬ ও ১০১:৭ আয়াত একসঙ্গে ব্যাখ্যা করে: যার নেকির পাল্লা ভারী হবে, সে থাকবে সন্তোষের জীবনে, জান্নাতে। সা'দী বলেন আরও সংক্ষেপে: জান্নাতুন নাঈমে, নিয়ামতে ভরা জান্নাতে।"
          },
          {
            "en": "The Qur'an uses the identical four words once more. In 69:21, in the surah of the Inevitable, it says fa-huwa fi 'ishatin radiya, and the verse after it, 69:22, sets that life in an elevated garden. The phrase is the same in both places, letter for letter. This study notes the echo and leaves al-Haqqa to its own place; the commentators consulted on 101:7 do not cite it.",
            "bn": "ঠিক এই চারটি শব্দ কুরআনে আরেকবার এসেছে। সূরা আল-হাক্কার ৬৯:২১ আয়াতে আছে ফাহুয়া ফী ঈশাতির রাদিয়া, আর তার পরের আয়াত ৬৯:২২ সে জীবনকে স্থাপন করে সুউচ্চ জান্নাতে। দুই জায়গায় কথাটা হুবহু এক, অক্ষরে অক্ষরে। এ আলোচনা মিলটুকু লক্ষ করেই থামছে, সূরা আল-হাক্কার আলোচনা তার নিজের জায়গায়। ১০১:৭ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো ওই আয়াতের উল্লেখ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Scale Heavy",
          "bn": "পাল্লা ভারী হয় কিসে"
        },
        "p": [
          {
            "en": "The pleasant life is promised on one condition, the heavy scale of 101:6. Ibn Kathir explains it in the English abridgement of his tafsir: his good deeds are more than his bad deeds. He explains the light scale of 101:8 in the same terms, as bad deeds outnumbering good ones. The Muyassar's paraphrase, speaking of the scales of good deeds outweighing, points the same way. On this account the heaviness is a balance between two sides of a single person's record.",
            "bn": "সুখের জীবনের প্রতিশ্রুতি একটি শর্তে বাঁধা, ১০১:৬ আয়াতের ভারী পাল্লা। ইবন কাসীরের তাফসীরের ইংরেজি সংক্ষেপে এর ব্যাখ্যা আছে: তার নেক আমল মন্দ আমলের চেয়ে বেশি। ১০১:৮ আয়াতের হালকা পাল্লাও তিনি ব্যাখ্যা করেন একইভাবে, মন্দ আমল নেক আমলের চেয়ে বেশি হওয়া। মুয়াসসারও নেকির পাল্লা ভারী হওয়ার কথা বলে, একই দিকে ইঙ্গিত করে। এ হিসাবে ভারী হওয়া মানে একই মানুষের আমলনামার দুই দিকের তুলনা।"
          },
          {
            "en": "Ma'arif al-Qur'an reads it differently. It says that reconciling the narrations and verses on the subject suggests two weighings on the Plain of Resurrection. The first separates believers from non-believers: a record that contains iman will be heavy, and a record without it light. The second distinguishes the good and bad deeds of believers. The reference in this surah, it says, is probably to the first, in which every believer's scale is heavy regardless of his other deeds, and an unbeliever's light even if he did some good.",
            "bn": "মাআরিফুল কুরআন বিষয়টি পড়ে অন্যভাবে। এর বক্তব্য, এ বিষয়ের বর্ণনা আর আয়াতগুলো মিলিয়ে দেখলে মনে হয় হাশরের ময়দানে ওজন হবে দুটি ধাপে, দুবার। প্রথমবার মুমিনদের আলাদা করা হবে কাফিরদের থেকে। যে আমলনামায় ঈমান আছে তা ভারী হবে, যাতে নেই তা হালকা। দ্বিতীয়বার মুমিনদের নেক ও মন্দ আমলের পার্থক্য করা হবে। মাআরিফুল কুরআনের মতে এ সূরায় সম্ভবত প্রথম ওজনের কথা। তখন প্রত্যেক মুমিনের পাল্লা ভারী হবে, তার বাকি আমল যেমনই হোক। আর কাফিরের পাল্লা হালকা হবে, যদিও সে কিছু ভালো কাজ করে থাকে।"
          },
          {
            "en": "It adds, from the commentary called Mazhari, that the Qur'an, when it speaks of reward and punishment, generally sets unbelievers against righteous believers, as the complete believers, and is generally silent on believers who mixed righteous and unrighteous deeds. It refers readers to its own third volume for the full treatment. The texts consulted therefore hold two accounts of the heavy scale: Ibn Kathir's balance of good over bad, and Ma'arif's first weighing by iman, which it offers as probable. This study sets both down and settles neither.",
            "bn": "মাযহারী নামের তাফসীর থেকে মাআরিফুল কুরআন আরও যোগ করে: পুরস্কার ও শাস্তির কথা বলার সময় কুরআন সাধারণত কাফিরদের মুখোমুখি দাঁড় করায় নেককার মুমিনদের, কারণ তারাই পূর্ণ মুমিন। আর যে মুমিনদের ভালো-মন্দ দুই রকম আমলই আছে, তাদের ব্যাপারে কুরআন সাধারণত নীরব। পুরো আলোচনার জন্য মাআরিফুল কুরআন পাঠককে পাঠায় তার নিজের তৃতীয় খণ্ডে। তাহলে দেখা তাফসীরগুলোতে ভারী পাল্লার দুটি ব্যাখ্যা পাওয়া গেল। ইবন কাসীরের মতে মন্দের চেয়ে নেকি বেশি হওয়া, আর মাআরিফুল কুরআনের মতে ঈমানের প্রথম ওজন, যাকে সে সম্ভাব্য বলে। এ আলোচনা দুটোই লিখে রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed Rather Than Counted",
          "bn": "গোনা নয়, ওজন"
        },
        "p": [
          {
            "en": "Ma'arif closes its comment on the surah with a principle it asks the reader to note: on the Day of Judgment human deeds will not be counted but weighed. Fewer good deeds done with a high degree of faith and sincerity, and in accordance with the Sunnah, will be heavier than many good deeds, prayers, fasting, charity and pilgrimage, done with a lesser degree of faith and sincerity, or not completely in accordance with the Sunnah.",
            "bn": "সূরার আলোচনা শেষ করতে গিয়ে মাআরিফুল কুরআন একটি মূলনীতির দিকে পাঠকের মনোযোগ টানে: কিয়ামতের দিন মানুষের আমল গোনা হবে না, ওজন করা হবে। গভীর ঈমান আর ইখলাসের সঙ্গে, সুন্নাহ মেনে করা অল্প কিছু নেক আমল ভারী হবে অনেক নেক আমলের চেয়ে। সে অনেক আমল হতে পারে নামাজ, রোজা, সদকা বা হজ। কিন্তু সেগুলোতে ঈমান ও ইখলাস কম ছিল, কিংবা পুরোপুরি সুন্নাহ মেনে করা হয়নি।"
          },
          {
            "en": "The verse before speaks of mawazin, scales, and of heaviness; it says nothing of number. Ma'arif's principle fits that language. A reader who takes 101:6 and 101:7 to himself is pointed less toward adding up what he has done than toward asking what it weighs: whether it was done for Allah, and done as the Sunnah teaches. That question can only be put to a person's own deeds, and it can be put today, while the deeds are still being placed on the scale.",
            "bn": "এর আগের আয়াত কথা বলে মাওয়াযীন, অর্থাৎ পাল্লার, আর ভারী হওয়ার। সংখ্যার কোনো কথা সেখানে নেই। মাআরিফুল কুরআনের মূলনীতি এই ভাষার সঙ্গে মিলে যায়। যে পাঠক ১০১:৬ ও ১০১:৭ আয়াতকে নিজের দিকে ফেরান, তাঁর সামনে প্রশ্নটা কী করেছি তার যোগফল নয়। প্রশ্ন হলো, সেগুলোর ওজন কত। কাজটা কি আল্লাহর জন্য হয়েছিল, সুন্নাহ যেভাবে শেখায় সেভাবে? এ প্রশ্ন কেবল নিজের আমলের কাছেই রাখা যায়। আর রাখা যায় আজই, যখনো পাল্লায় আমল তোলা চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verse Without a Narration",
          "bn": "এ আয়াতে বর্ণিত হাদীস নেই"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a hadith of the Prophet ﷺ to it. The reports Ibn Kathir brings at the end of his comment on the surah concern the heat of the Fire, and belong to his explanation of 101:11, not to the pleasant life here. Al-Qurtubi's report in the khabar, noted above, names no source. This study therefore rests on what the commentators say about the words of the verse, and on nothing beyond it.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো হাদীস এর সঙ্গে জোড়েনি। সূরার শেষে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো আগুনের উত্তাপ নিয়ে। সেগুলো তাঁর ১০১:১১ আয়াতের ব্যাখ্যার অংশ, এখানকার সুখের জীবনের নয়। কুরতুবীর 'খবরে আছে' বর্ণনার কথা আগেই এসেছে, তার কোনো সূত্রের নাম নেই। তাই এ আলোচনা দাঁড়িয়ে আছে কেবল আয়াতের শব্দ নিয়ে তাফসীরকারদের কথার উপর, তার বাইরে কিছুর উপর নয়।"
          },
          {
            "en": "The surah sets this life beside its opposite, the light scale and the Abyss of 101:8 and 101:9. It describes the two ends as the text describes them, and it names nobody. It licenses nothing against any living person or community, and no reader is handed anyone else's scale or told how another's weighing will fall. What the verse does hand the reader is a picture of where a heavy scale leads, a life that is pleasing in every part, and a reason to look again at his own.",
            "bn": "সূরাটি এ জীবনকে রাখে তার বিপরীতের পাশে, ১০১:৮ ও ১০১:৯ আয়াতের হালকা পাল্লা আর অতল গহ্বরের পাশে। দুই পরিণামের বর্ণনা সে দেয় ঠিক যেভাবে আয়াতে আছে, কারও নাম নেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্য কারও পাল্লা পাঠকের হাতে তুলে দেওয়া হয়নি, কারও ওজন কেমন হবে তাও বলা হয়নি। আয়াতটি পাঠককে যা দেয় তা হলো ভারী পাল্লার শেষ ঠিকানার ছবি, এমন জীবন যার প্রতিটি অংশ সন্তোষের। আর দেয় নিজের পাল্লার দিকে আরেকবার তাকানোর কারণ।"
          }
        ]
      }
    ]
  },
  "101:9": {
    "sections": [
      {
        "h": {
          "en": "Two Words After the Scales",
          "bn": "পাল্লার পরে দুটি শব্দ"
        },
        "p": [
          {
            "en": "In Arabic the verse is two words: fa-ummuhu hawiya. The first word joins three pieces, fa, then, umm, mother, and hu, his. The second, hawiya, is built from a root about falling. The English translation used here renders the verse his refuge will be an abyss, and the Bengali translation makes the abyss of Jahannam his dwelling. The literal sense, his mother will be Hawiya, is the phrase the commentators set out to explain, and they do not all explain it the same way.",
            "bn": "আরবিতে আয়াতটি মাত্র দুটি শব্দ: ফাউম্মুহু হাবিয়াহ। প্রথম শব্দে তিনটি অংশ জোড়া লেগেছে। ফা মানে তখন বা সুতরাং, উম্ম মানে মা, আর হু মানে তার। দ্বিতীয় শব্দ হাবিয়া এসেছে পতনের অর্থবাহী ধাতু থেকে। এখানে ব্যবহৃত ইংরেজি অনুবাদে আছে, তার আশ্রয় হবে এক অতল গহ্বর। বাংলা অনুবাদে জাহান্নামের অতলস্পর্শী গর্তকে তার বাসস্থান বলা হয়েছে। আক্ষরিক অর্থ দাঁড়ায়, তার মা হবে হাবিয়া। তাফসীরকারেরা এই কথাটিরই ব্যাখ্যা দিতে বসেন, আর সবার ব্যাখ্যা এক রকম নয়।"
          },
          {
            "en": "The verse answers the verse before it. In 101:8 the subject is the person whose scales are light, and 101:9 gives his end in a single clause, opened by fa so that the outcome follows straight on. After it, 101:10 and 101:11 ask what will make you know what it is, and answer: a fire, intensely hot. This study stays with the two words of 101:9. The weighing belongs to 101:6 to 101:8, and the mountains like carded wool to 101:5, each with its own study.",
            "bn": "আয়াতটি আগের আয়াতের জবাব। ১০১:৮ আয়াতে কথা হচ্ছে সেই ব্যক্তিকে নিয়ে, যার পাল্লা হালকা হবে। ১০১:৯ এক বাক্যে তার পরিণতি জানিয়ে দেয়, আর শুরুর ফা অক্ষরটি পরিণতিকে সরাসরি আগের কথার সঙ্গে জুড়ে দেয়। এরপর ১০১:১০ ও ১০১:১১ জিজ্ঞেস করে, তুমি কি জানো তা কী? তারপর উত্তর দেয়: জ্বলন্ত আগুন। এই আলোচনা ১০১:৯ আয়াতের দুটি শব্দেই সীমাবদ্ধ থাকবে। ওজনের প্রসঙ্গ ১০১:৬ থেকে ১০১:৮ পর্যন্ত, আর ধুনা পশমের মতো পাহাড়ের কথা ১০১:৫ আয়াতে। দুটোরই আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mother That Shelters",
          "bn": "যে মা আশ্রয় দেয়"
        },
        "p": [
          {
            "en": "Several of the commentators consulted here take mother as the place a person returns to. At-Tabari reports from Ibn Zayd: al-Hawiya is the Fire; it is his mother and his abode, to which he returns and in which he takes shelter. Ibn Zayd then recited wa-ma'wahumu an-nar, and their abode is the Fire. Ibn Kathir carries the same words and locates the recitation at 3:151. Al-Qurtubi gives the reason in Ibn Zayd's name: it is called a mother because he takes shelter in it as he would with his mother.",
            "bn": "যে কয়টি তাফসীর সংগ্রহ করা হয়েছে, তার বেশ কয়েকটিতে মা মানে সেই জায়গা, যেখানে মানুষ ফিরে যায়। তাবারী ইবন যায়দ থেকে বর্ণনা করেন: হাবিয়া হলো আগুন। সেটাই তার মা, তার ঠিকানা। সেখানেই সে ফিরে যায়, সেখানেই আশ্রয় নেয়। এরপর ইবন যায়দ তিলাওয়াত করেন, ওয়া মা'ওয়াহুমুন নার, তাদের ঠিকানা আগুন। ইবন কাসীর একই কথা উদ্ধৃত করেন এবং আয়াতটি যে ৩:১৫১, তা উল্লেখ করেন। কুরতুবী ইবন যায়দের নামেই কারণটা বলেন: মানুষ যেমন মায়ের কাছে আশ্রয় নেয়, সে তেমনি সেখানে আশ্রয় নেবে, তাই তাকে মা বলা হয়েছে।"
          },
          {
            "en": "At-Tabari also carries, by a chain running through Muhammad ibn Sa'd and his forebears to Ibn Abbas, a reading of the same kind. It is a likeness, the report says: the Fire was made his mother because it became his shelter, as a woman shelters her son, and since he had no shelter besides it, it was put in the place of a mother to him. Ibn Kathir quotes Ibn Jarir, that is at-Tabari, in the same sense: al-Hawiya is called his mother only because he has no other abode.",
            "bn": "তাবারী একই ধরনের আরেকটি ব্যাখ্যা আনেন এক সনদে, যা মুহাম্মাদ ইবন সা'দ ও তাঁর পূর্বপুরুষদের হয়ে ইবন আব্বাস (রাঃ) পর্যন্ত গেছে। বর্ণনাটি বলে, এটা একটা উপমা। আগুনকে তার মা বানানো হয়েছে, কারণ আগুনই হয়ে গেছে তার আশ্রয়, যেমন নারী তার সন্তানকে আগলে রাখে। তার আর কোনো আশ্রয় না থাকায় আগুনকেই তার কাছে মায়ের জায়গায় বসানো হয়েছে। ইবন কাসীর ইবন জারীর, অর্থাৎ তাবারীর কথা উদ্ধৃত করেন একই অর্থে: হাবিয়াকে তার মা বলা হয়েছে শুধু এজন্য যে তার আর কোনো ঠিকানা নেই।"
          },
          {
            "en": "Al-Baghawi says his dwelling is the Fire, and the dwelling is called a mother because rest is first found with mothers. As-Sa'di reads it as his abode and dwelling, the Fire, of whose names is al-Hawiya, which will be to him like a mother that stays close and does not leave, and he cites 25:65: its punishment is ever adhering. Qatada, in at-Tabari, says simply: his destination is the Fire, and it is al-Hawiya. The Muyassar, treating 101:8 and 101:9 together, says his shelter is Jahannam.",
            "bn": "বাগাভী বলেন, তার বাসস্থান আগুন। বাসস্থানকে মা বলা হয়েছে, কারণ মানুষ প্রথম প্রশান্তি খুঁজে পায় মায়ের কাছেই। সা'দীর ব্যাখ্যায় তার ঠিকানা ও বাসস্থান আগুন, যার নামগুলোর মধ্যে হাবিয়াও আছে। সেই আগুন তার কাছে এমন মায়ের মতো হবে, যে সারাক্ষণ লেগে থাকে, কখনো ছেড়ে যায় না। এর সমর্থনে তিনি ২৫:৬৫ উল্লেখ করেন: নিশ্চয়ই এর শাস্তি নাছোড়, লেগেই থাকে। তাবারীর বর্ণনায় কাতাদা সংক্ষেপে বলেন: তার গন্তব্য আগুন, আর সেটাই হাবিয়া। মুয়াসসার ১০১:৮ ও ১০১:৯ একসঙ্গে ব্যাখ্যা করে বলে, তার আশ্রয় জাহান্নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Falling on the Crown",
          "bn": "মাথার তালুর ভরে পতন"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with the other reading, introduced by the words it has been said: the meaning is that he falls, plunging on the umm of his head, the crown, into the fire of Jahannam, and the word mother is used for his brain. He says something like this was reported from Ibn Abbas, Ikrima, Abu Salih and Qatada. At-Tabari gives two of these with their chains. Qatada said: he falls into the Fire on his head. Abu Salih said: they fall into the Fire on their heads.",
            "bn": "ইবন কাসীর শুরু করেন অন্য ব্যাখ্যাটি দিয়ে, 'বলা হয়েছে' কথাটি জুড়ে: অর্থ হলো, সে মাথার উম্ম, অর্থাৎ তালুর ভরে জাহান্নামের আগুনে আছড়ে পড়বে। এখানে মা শব্দটি দিয়ে তার মগজ বোঝানো হয়েছে। তিনি জানান, এ রকম কথা ইবন আব্বাস (রাঃ), ইকরিমা, আবু সালিহ ও কাতাদা থেকে বর্ণিত। তাবারী এদের দুজনের কথা সনদসহ আনেন। কাতাদা বলেন: সে মাথা নিচের দিকে দিয়ে আগুনে পড়বে। আবু সালিহ বলেন: তারা মাথা নিচু করে আগুনে পড়বে।"
          },
          {
            "en": "Al-Qurtubi puts it in Ikrima's name: because he falls into it on umm ra'sihi, the crown of his head. Al-Baghawi, again with it has been said, explains that umm ra'sihi will be turned downward and upside down, meaning they fall into the Fire on their heads, and he names Qatada and Abu Salih as holding this interpretation. As-Sa'di gives it after his own reading, also as it has been said: the umm of his brain falls into the Fire, that is, he is thrown into the Fire on his head.",
            "bn": "কুরতুবী কথাটি ইকরিমার নামে বলেন: কারণ সে তাতে পড়বে উম্মু রা'সিহি, অর্থাৎ মাথার তালুর ভরে। বাগাভীও 'বলা হয়েছে' বলে ব্যাখ্যা দেন, তার মাথার তালু থাকবে নিচের দিকে, উল্টানো অবস্থায়। মানে তারা মাথা নিচু করে আগুনে পড়বে। এই ব্যাখ্যা কাতাদা ও আবু সালিহের, সেটাও তিনি নাম ধরে জানান। সা'দী নিজের ব্যাখ্যার পরে এটি আনেন, তিনিও 'বলা হয়েছে' দিয়ে: তার মগজের উম্ম আগুনে পতিত হবে, অর্থাৎ তাকে মাথা নিচে দিয়ে আগুনে ফেলা হবে।"
          },
          {
            "en": "The texts consulted here do not settle between the shelter reading and the head reading, and this study will not either. Some names stand on both sides. Ibn Abbas is in Ibn Kathir's list for the head reading, while at-Tabari's chain to him gives the shelter reading. Qatada is quoted for falling on the head, and also for the shelter side: his destination is the Fire, in at-Tabari, and it is the Fire, and it is their abode, in a report Ibn Kathir cites from Ibn Abi Hatim. Al-Qurtubi records al-Akhfash, for whom ummuhu means his place of settling, and adds: the meaning is close.",
            "bn": "সংগৃহীত তাফসীরগুলো আশ্রয়ের ব্যাখ্যা আর মাথার ব্যাখ্যার মধ্যে কোনোটিকে চূড়ান্ত করে না, এই আলোচনাও করবে না। কিছু নাম দুই দিকেই পাওয়া যায়। ইবন কাসীরের তালিকায় ইবন আব্বাস (রাঃ) আছেন মাথার ব্যাখ্যার পক্ষে, অথচ তাবারীর সনদে তাঁর থেকে আসে আশ্রয়ের ব্যাখ্যা। কাতাদার নামে মাথা নিচু করে পড়ার কথা আছে, আবার আশ্রয়ের পক্ষের কথাও আছে। তাবারীতে তিনি বলেন, তার গন্তব্য আগুন। আর ইবন আবী হাতিম থেকে ইবন কাসীরের উদ্ধৃত বর্ণনায় তিনি বলেন, সেটা আগুন, আর সেটাই তাদের ঠিকানা। কুরতুবী আখফাশের মতও লিখেছেন: তাঁর মতে উম্মুহু মানে যেখানে সে থিতু হবে। এরপর কুরতুবী যোগ করেন: অর্থ কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hawat Ummuhu, an Arab Saying",
          "bn": "হাওয়াত উম্মুহু: আরবদের প্রচলিত কথা"
        },
        "p": [
          {
            "en": "Qatada adds a note on the language, which at-Tabari records: it is an Arabic phrase; when a man fell into a grave matter, people said of him, hawat ummuhu, his mother has fallen. Al-Baghawi repeats it in Qatada's name, as a phrase the Arabs say of a man who has fallen into something severe. Al-Qurtubi explains the same idiom: hawat ummuhu, so she is hawiya, that is, bereaved, thakila. He cites a line of Ka'b ibn Sa'd al-Ghanawi that opens with the words hawat ummuhu.",
            "bn": "কাতাদা ভাষার দিক থেকে একটি কথা যোগ করেন, তাবারী তা লিখে রেখেছেন: এটা আরবদের মুখে প্রচলিত একটা কথা। কেউ কঠিন বিপদে পড়লে লোকে তার সম্পর্কে বলত, হাওয়াত উম্মুহু, তার মা পড়ে গেছে। বাগাভীও কাতাদার নামে কথাটা আনেন: কেউ গুরুতর কিছুতে পড়ে গেলে আরবরা তার ব্যাপারে এ কথা বলে। কুরতুবীও একই কথার ব্যাখ্যা দেন। হাওয়াত উম্মুহু মানে মা হয়ে গেছে হাবিয়া, অর্থাৎ সন্তানহারা, ছাকিলা। এর প্রমাণে তিনি কা'ব ইবন সা'দ আল-গানাভীর একটি চরণ আনেন, যা শুরু হয় হাওয়াত উম্মুহু দিয়ে।"
          },
          {
            "en": "For the shelter reading al-Qurtubi brings a line by Umayya ibn Abi as-Salt: the earth is our stronghold, and it was our mother; in it are our graves, and in it we are born. Another line he quotes speaks of a man carried down by al-hawiya. Taken together, the commentators consulted here explain mother here as a figure of speech in Arabic: a place of final return, the crown of the head that goes down first, or an old cry of loss turned to this end.",
            "bn": "আশ্রয়ের ব্যাখ্যার পক্ষে কুরতুবী উমাইয়া ইবন আবিস সালতের একটি চরণ আনেন: মাটিই আমাদের দুর্গ, মাটিই ছিল আমাদের মা। এতেই আমাদের কবর, এতেই আমাদের জন্ম। তাঁর উদ্ধৃত আরেকটি চরণে আছে এমন মানুষের কথা, যাকে হাবিয়া নিচে টেনে নেয়। সব মিলিয়ে সংগৃহীত তাফসীরগুলো এখানে মা শব্দটিকে আরবি ভাষার একটি রূপক হিসেবে ব্যাখ্যা করে। কারও মতে তা শেষ ফেরার জায়গা, কারও মতে মাথার তালু, যা আগে নিচে যায়। আবার কারও মতে তা শোকের পুরোনো এক আহাজারি, যা এখানে এই পরিণতির কথা বলতে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name and a Depth",
          "bn": "একটি নাম, এক গভীরতা"
        },
        "p": [
          {
            "en": "For the second word the commentators again give more than a gloss. Ibn Kathir, al-Baghawi and as-Sa'di each say that al-Hawiya is among the names of the Fire, or of Jahannam. Al-Qurtubi says simply that it means Jahannam, and gives the reason for the name: it is called hawiya because a person is made to fall into it, given how far down its bottom lies. Al-Baghawi says it is the mahwat, the drop, whose bottom cannot be reached.",
            "bn": "দ্বিতীয় শব্দের বেলাতেও তাফসীরকারেরা শুধু শব্দার্থে থামেন না। ইবন কাসীর, বাগাভী ও সা'দী প্রত্যেকেই বলেন, হাবিয়া আগুনের, বা জাহান্নামের, নামগুলোর একটি। কুরতুবী সোজাসুজি বলেন, এর মানে জাহান্নাম। নামের কারণও তিনি বলেন: তাতে মানুষকে ফেলা হয়, আর তার তলা বহু দূরে, তাই একে হাবিয়া বলে। বাগাভী বলেন, এটা সেই মাহওয়াত, এমন খাদ, যার তলা খুঁজে পাওয়া যায় না।"
          },
          {
            "en": "Al-Qurtubi then sets out the language. Al-hawiya is al-mahwat; al-mahwa and al-mahwat are the space between two mountains and the like; and tahawa al-qawm fi al-mahwat is said when people fall into it, each after the other. He also records, under the words it is narrated and with no source named, that al-Hawiya is the name of the lowest gate of the Fire. This study reports that as al-Qurtubi's unsourced note and adds nothing to it.",
            "bn": "এরপর কুরতুবী ভাষার দিকটা খুলে বলেন। হাবিয়া মানে মাহওয়াত। মাহওয়া ও মাহওয়াত বলা হয় দুই পাহাড়ের মাঝের ফাঁক বা এ রকম জায়গাকে। লোকেরা যখন পরপর তাতে পড়ে যায়, তখন বলা হয় তাহাওয়াল কাওমু ফিল মাহওয়াত। তিনি 'বর্ণিত আছে' বলে, কোনো সূত্রের নাম ছাড়াই, আরও লেখেন যে হাবিয়া আগুনের সবচেয়ে নিচের দরজার নাম। এই আলোচনা কথাটিকে কুরতুবীর সূত্রহীন মন্তব্য হিসেবেই জানায়, এর সঙ্গে কিছু যোগ করে না।"
          },
          {
            "en": "The next two verses take the word up. At-Tabari reads 101:10 as addressed to the Prophet ﷺ: and what has made you aware, O Muhammad, what al-Hawiya is? Ibn Kathir says Allah explains al-Hawiya with 101:10 and 101:11: and what will make you know what it is? A fire, intensely hot. At-Tabari glosses hamiya as a fire that has been heated by the fuel set upon it. What the tafsirs consulted here say about the Fire under this verse ends there, and so does this study.",
            "bn": "পরের দুটি আয়াত শব্দটির ব্যাখ্যায় আসে। তাবারী ১০১:১০ আয়াতকে নবী ﷺ-কে সম্বোধন হিসেবে পড়েন: হে মুহাম্মাদ, হাবিয়া কী, তা তোমাকে কিসে জানাল? ইবন কাসীর বলেন, আল্লাহ ১০১:১০ ও ১০১:১১ দিয়ে হাবিয়ার ব্যাখ্যা দিয়েছেন: তুমি কি জানো তা কী? জ্বলন্ত আগুন। তাবারী হামিয়ার অর্থ বলেন, যে আগুন তার ওপর দেওয়া জ্বালানিতে উত্তপ্ত হয়েছে। এই আয়াতের অধীনে সংগৃহীত তাফসীরগুলো আগুন সম্পর্কে এটুকুই বলে, এই আলোচনাও এখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report of al-Ash'ath",
          "bn": "আশআসের বর্ণনা"
        },
        "p": [
          {
            "en": "At-Tabari brings a report, by a chain through Ma'mar, that stops with al-Ash'ath ibn Abdullah al-A'ma as his own words. When the believer dies, he says, his soul is taken to the souls of the believers, and they say: give your brother rest, for he was in the grief of the world. They ask him what became of so-and-so, and he says: he died; did he not come to you? They say: he was taken to his mother, al-Hawiya. Ibn Kathir quotes the same report from Ibn Jarir in his next passage.",
            "bn": "তাবারী মা'মারের মাধ্যমে আসা এক সনদে একটি বর্ণনা আনেন, যা থেমেছে আশআস ইবন আবদুল্লাহ আল-আ'মার নিজের কথায়। তিনি বলেন, মুমিন মারা গেলে তার রূহ নিয়ে যাওয়া হয় মুমিনদের রূহের কাছে। তারা বলে, তোমাদের ভাইকে একটু জিরোতে দাও, দুনিয়ার দুশ্চিন্তায় সে ডুবে ছিল। এরপর তারা তাকে জিজ্ঞেস করে, অমুকের কী হলো? সে বলে, সে তো মারা গেছে, তোমাদের কাছে আসেনি? তারা বলে, তাকে নিয়ে যাওয়া হয়েছে তার মা হাবিয়ার কাছে। ইবন কাসীর পরের অংশে ইবন জারীর থেকে এই বর্ণনাই উদ্ধৃত করেন।"
          },
          {
            "en": "Ibn Kathir adds that Ibn Marduyah narrated it from Anas ibn Malik as the Prophet's words ﷺ, at greater length, and says he has set it out in his own book on the description of the Fire. He states no grading in the passage consulted. Al-Qurtubi mentions a report of similar sense from Abu Hurayra and names no collection. No tafsir consulted here attaches to 101:9 a hadith of the Prophet ﷺ with its collection and grading, so this study quotes none, and al-Ash'ath's words stay his own report.",
            "bn": "ইবন কাসীর জানান, ইবন মারদুয়াহ আনাস ইবন মালিক (রাঃ) থেকে এটি নবী ﷺ-এর বাণী হিসেবে আরও বিস্তারিতভাবে বর্ণনা করেছেন, আর ইবন কাসীর বলেন, আগুনের বর্ণনা বিষয়ক নিজের বইয়ে তিনি তা পুরোটা এনেছেন। সংগৃহীত অংশে তিনি এর মান সম্পর্কে কিছু বলেননি। কুরতুবী আবু হুরায়রা (রাঃ) থেকে এ রকম অর্থের একটি বর্ণনার কথা বলেন, কিন্তু কোনো হাদিসগ্রন্থের নাম দেন না। সংগৃহীত কোনো তাফসীর ১০১:৯ আয়াতের সঙ্গে গ্রন্থ ও মানসহ নবী ﷺ-এর কোনো হাদিস যুক্ত করেনি। তাই এই আলোচনায় কোনো হাদিস উদ্ধৃত হয়নি, আর আশআসের কথা তাঁর নিজের বর্ণনা হিসেবেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Here Is Named",
          "bn": "এখানে কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. Verse 101:9 describes the end of the person whose scales are light, as 101:8 sets him out, and it speaks only of what it names. It licenses nothing against any living person or community. It names nobody, and no reader is handed the scales or the knowledge of how anyone's weighing will fall. This study passes no judgment on anyone's fate; it reports what the commentators consulted here say about the verse and goes no further.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ১০১:৯ আয়াত সেই ব্যক্তির পরিণতির কথা বলে, ১০১:৮ আয়াত যার পাল্লা হালকা বলে জানায়। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্র এ আয়াত দেয় না। আয়াতে কারও নাম নেই। কোনো পাঠকের হাতে দাঁড়িপাল্লা তুলে দেওয়া হয়নি, কার ওজন কোন দিকে ঝুঁকবে সেই জ্ঞানও দেওয়া হয়নি। এই আলোচনা কারও পরিণতি নিয়ে রায় দেয় না। সংগৃহীত তাফসীরগুলো আয়াতটি সম্পর্কে যা বলে, শুধু সেটুকুই জানায়।"
          },
          {
            "en": "The word mother may unsettle a reader, and the commentators explain why it is there. In their hands it is a figure of speech: the Fire stands in the place of a shelter for a person who has no other, or the crown of the head goes down first, or an old Arab phrase of loss is turned to this end. The verse is not about anybody's actual mother, and nothing in the commentaries consulted here reads it that way. Their explanations are reported here as they give them.",
            "bn": "মা শব্দটা পাঠককে অস্বস্তিতে ফেলতে পারে। শব্দটা কেন এসেছে, তাফসীরকারেরা তা ব্যাখ্যা করেন। তাঁদের কাছে এটা রূপক। যার আর কোনো আশ্রয় নেই, তার জন্য আগুনই আশ্রয়ের জায়গা নেয়। অথবা মাথার তালু আগে নিচে যায়। অথবা শোকের পুরোনো এক আরবি কথা এখানে এই পরিণতির কথা বলতে এসেছে। আয়াতটি কারও সত্যিকারের মায়ের কথা বলছে না, আর সংগৃহীত তাফসীরের কোথাও এভাবে পড়া হয়নি। তাঁদের ব্যাখ্যা এখানে তাঁরা যেভাবে দিয়েছেন, সেভাবেই তুলে ধরা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Do I Run?",
          "bn": "আমি কোথায় ছুটে যাই?"
        },
        "p": [
          {
            "en": "The shelter reading leaves a question with the reader. A mother is where a child runs when frightened, without stopping to think. The verse takes that word of safety and sets it beside the Abyss. The surah shows the other side just before, in 101:6 and 101:7, a pleasant life for the person whose scales are heavy. This study reads the contrast as a question put to its own reader: what am I returning to, day by day, and can it hold me?",
            "bn": "আশ্রয়ের ব্যাখ্যা পাঠকের সামনে একটা প্রশ্ন রেখে যায়। ভয় পেলে শিশু না ভেবেই মায়ের কাছে ছুটে যায়। আয়াতটি নিরাপত্তার সেই শব্দটাকে বসিয়ে দেয় হাবিয়ার পাশে। ঠিক আগে, ১০১:৬ ও ১০১:৭ আয়াতে, সূরাটি অন্য দিকটাও দেখায়: যার পাল্লা ভারী, তার জন্য সুখের জীবন। এই আলোচনা বৈপরীত্যটিকে পাঠকের প্রতি একটা প্রশ্ন হিসেবেই দেখে। দিনের পর দিন আমি কিসের দিকে ফিরে যাচ্ছি? আর সেটা কি আমাকে ধরে রাখতে পারবে?"
          },
          {
            "en": "The right use of such a verse is to look at one's own deeds, not at anybody else's. As-Sa'di's citation of 25:65 points to a prayer the Qur'an itself gives, from those who say: our Lord, avert from us the punishment of Jahannam; indeed its punishment is ever adhering. A reader who leaves 101:9 with that prayer on his tongue, and with his own scales on his mind, has taken from the verse what a warning is for.",
            "bn": "এমন আয়াত পড়ে নিজের আমলের দিকে তাকানোই ঠিক কাজ, অন্যের আমলের দিকে নয়। সা'দী যে ২৫:৬৫ উল্লেখ করেছেন, তা কুরআনেরই শেখানো একটি দোয়ার দিকে ইঙ্গিত করে। সেখানে কিছু মানুষ বলে: হে আমাদের রব, জাহান্নামের শাস্তি আমাদের থেকে ফিরিয়ে নিন, নিশ্চয়ই এর শাস্তি নাছোড়, লেগেই থাকে। যে পাঠক ১০১:৯ পড়ে মুখে এই দোয়া আর মনে নিজের পাল্লার চিন্তা নিয়ে ওঠেন, সতর্কবাণী থেকে যা নেওয়ার, তিনি ঠিক তা-ই নিয়েছেন।"
          }
        ]
      }
    ]
  },
  "101:11": {
    "sections": [
      {
        "h": {
          "en": "Where al-Qari'a Ends",
          "bn": "যেখানে আল-কারিআর শেষ"
        },
        "p": [
          {
            "en": "In Arabic the verse is two words: narun hamiya, a fire, intensely hot. The English translation used here renders it it is a Fire, intensely hot, and the Bengali translation gives a blazing fire. It is the last verse of Surat al-Qari'a, and Ibn Kathir closes his commentary on it with the words: the end of Surat al-Qari'a. A surah that opened on al-Qari'a, the Striker, ends on a fire, and the last word a listener carries away from it is hamiya.",
            "bn": "আরবিতে আয়াতটি দুই শব্দের: নারুন হামিয়াহ, প্রচণ্ড উত্তপ্ত আগুন। এখানে ব্যবহৃত ইংরেজি অনুবাদ লিখেছে, এ এক আগুন, প্রচণ্ড উত্তপ্ত। বাংলা অনুবাদে আছে: জ্বলন্ত আগুন। সূরা আল-কারিআর এটিই শেষ আয়াত। ইবন কাসীরও এর ব্যাখ্যা শেষ করেছেন এই কথায়: সূরা আল-কারিআ এখানে শেষ। যে সূরা শুরু হয়েছিল আল-কারিআ দিয়ে, অর্থাৎ যা আঘাত হানে, তা শেষ হলো এক আগুনে। শ্রোতার কানে সূরার শেষ যে শব্দটি থেকে যায়, তা হলো হামিয়াহ।"
          },
          {
            "en": "The verse is an answer. In 101:8 the subject is the person whose scales are light, and 101:9 gives his end: his mother will be Hawiya. Then 101:10 asks, wa ma adraka ma hiyah, and what can make you know what it is? Our verse replies. The surah asked a question of the same shape about the Striker itself, at 101:3. This study stays with the two words of the reply; the weighing and the Abyss have their own studies under 101:7 and 101:9.",
            "bn": "আয়াতটি আসলে একটি জবাব। ১০১:৮ আয়াতে কথা হচ্ছে সেই মানুষকে নিয়ে, যার পাল্লা হালকা। ১০১:৯ তার পরিণতি জানায়: তার মা হবে হাবিয়া। তারপর ১০১:১০ প্রশ্ন তোলে, ওয়া মা আদরাকা মা হিয়াহ, তুমি কি জানো তা কী? আমাদের আয়াত সেই প্রশ্নের উত্তর। একই ধাঁচের প্রশ্ন সূরাটি আগেও করেছে, ১০১:৩ আয়াতে, স্বয়ং আল-কারিআ সম্পর্কে। এই আলোচনা থাকবে জবাবের দুটি শব্দ নিয়েই। ওজনের কথা আর হাবিয়ার কথা আলাদা করে এসেছে ১০১:৭ ও ১০১:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, Then Explained",
          "bn": "প্রশ্নের পরেই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Two commentators mark the move from question to answer in a single phrase. At-Tabari writes: then He made clear what it is, and said: narun hamiya. Al-Baghawi writes: then He explained it, and said: narun hamiya. Both treat the verse as Allah's own explanation of what He has just asked. Ibn Kathir, opening his note on 101:10, puts it the same way: for this reason Allah says, explaining al-Hawiya, and what can make you know what it is? A fire, intensely hot.",
            "bn": "প্রশ্ন থেকে উত্তরে যাওয়ার মুহূর্তটা দুজন তাফসীরকার একটিমাত্র বাক্যাংশে ধরেছেন। তাবারী লেখেন: তারপর তিনি স্পষ্ট করলেন তা কী, আর বললেন, নারুন হামিয়াহ। বাগাভী লেখেন: তারপর তিনি তার ব্যাখ্যা দিলেন, আর বললেন, নারুন হামিয়াহ। দুজনের কাছেই আয়াতটি আল্লাহর নিজের দেওয়া ব্যাখ্যা, যে প্রশ্ন তিনি এইমাত্র করেছেন তার। ইবন কাসীরও ১০১:১০ আয়াতের আলোচনা শুরু করেন একই কথায়: এ কারণেই হাবিয়ার ব্যাখ্যা দিতে গিয়ে আল্লাহ বলছেন, তুমি কি জানো তা কী? প্রচণ্ড উত্তপ্ত আগুন।"
          },
          {
            "en": "At-Tabari reads the question of 101:10 as addressed to the Prophet ﷺ: and what has made you aware, O Muhammad, what al-Hawiya is? The study of 101:9 has already reported that reading, and it is recalled here only because the answer rests on it. This study reads the pairing as a pause before the reply. The listener is first told that the thing lies beyond what he knows, and is then given two words, to which the commentators, as the next sections show, add only a little.",
            "bn": "তাবারীর মতে ১০১:১০ আয়াতের প্রশ্নটি নবী ﷺ-কে সম্বোধন করে: হে মুহাম্মাদ, হাবিয়া কী, তা তোমাকে কিসে জানাল? ১০১:৯ আয়াতের আলোচনায় এই ব্যাখ্যা আগেই এসেছে। এখানে আবার মনে করানো হলো শুধু এ কারণে যে উত্তরটা এর উপরেই দাঁড়িয়ে। এই আলোচনা প্রশ্ন আর উত্তরের জোড়াটিকে দেখে জবাবের আগের এক বিরতি হিসেবে। শ্রোতাকে আগে জানানো হয়, জিনিসটা তার জানার সীমার বাইরে। তারপর তাকে দেওয়া হয় দুটি শব্দ। পরের অংশগুলোতে দেখা যাবে, তাফসীরকারেরা তার সঙ্গে যোগ করেছেন সামান্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Heated by What Is Laid On",
          "bn": "চাপানো জ্বালানিতে তেতে ওঠা"
        },
        "p": [
          {
            "en": "At-Tabari's gloss on hamiya is one clause: by al-hamiya He means the fire that has been heated from the fuel set upon it. The Muyassar says almost word for word the same: it is a fire that has been heated from the fuel set upon it. The study of 101:9 gave at-Tabari's gloss in a single sentence while following the question of 101:10. Here it is the main matter, so it is set beside the Muyassar's and looked at more closely.",
            "bn": "হামিয়াহ শব্দের ব্যাখ্যায় তাবারীর কথা একটি বাক্যাংশ: হামিয়াহ মানে সেই আগুন, যা তার উপর চাপানো জ্বালানিতে তেতে উঠেছে। মুয়াসসারের কথাও প্রায় হুবহু এক: এ এমন আগুন, যা তার উপর চাপানো জ্বালানিতে তেতে উঠেছে। ১০১:১০ আয়াতের প্রশ্ন অনুসরণ করতে গিয়ে ১০১:৯ আয়াতের আলোচনায় তাবারীর এই ব্যাখ্যা এক বাক্যে এসেছিল। এখানে এটাই মূল বিষয়। তাই মুয়াসসারের পাশে রেখে একে আরেকটু কাছ থেকে দেখা হলো।"
          },
          {
            "en": "Both explain the adjective with its own verb, hamiyat, it has become hot, and both name a cause: al-wuqud, the fuel laid on it. The picture is of a fire that is fed, whose heat has built up from what was put upon it. Neither text says here what that fuel is. Elsewhere the Qur'an itself names the Fire's fuel as people and stones, at 2:24 and 66:6; this study only points to those verses and does not read them into the two glosses.",
            "bn": "দুজনেই বিশেষণটির ব্যাখ্যা দিয়েছেন তারই ক্রিয়াপদ দিয়ে: হামিয়াত, অর্থাৎ তেতে উঠেছে। আর দুজনেই একটি কারণের নাম নিয়েছেন: আল-উকূদ, তার উপর চাপানো জ্বালানি। ছবিটা এমন আগুনের, যাকে খাবার জোগানো হয়, আর যা দেওয়া হয়েছে তা থেকেই তার তাপ জমে উঠেছে। জ্বালানিটা কী, দুটি লেখার কোনোটিই এখানে বলেনি। কুরআন নিজে অন্য জায়গায় আগুনের ইন্ধনের নাম বলেছে: মানুষ ও পাথর, ২:২৪ ও ৬৬:৬ আয়াতে। এই আলোচনা শুধু আয়াত দুটির দিকে ইঙ্গিত করছে, দুই ব্যাখ্যার ভেতরে সেগুলো ঢুকিয়ে পড়ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Heat That Has Reached Its End",
          "bn": "যে তাপ শেষ সীমায় পৌঁছেছে"
        },
        "p": [
          {
            "en": "The other commentators describe how hot, rather than why. Ibn Kathir: that is, hot, intense in heat, strong in lahib and sa'ir, flame and blaze. Al-Qurtubi is shorter still: that is, intense in heat. Al-Baghawi gives the idea of a limit: that is, hot, and its heat has come to its end. In his words the heat is not growing towards something further; it has already arrived where heat can go. Each of these keeps to the word itself and goes no further than it.",
            "bn": "বাকি তাফসীরকারেরা বলেছেন তাপ কতখানি, কেন তা নয়। ইবন কাসীর: অর্থাৎ উত্তপ্ত, তীব্র গরম, লাহীব আর সাঈরে প্রবল, মানে শিখা আর লেলিহান দহনে। কুরতুবী আরও সংক্ষেপে বলেন: অর্থাৎ তীব্র গরম। বাগাভী আনেন সীমার ধারণা: অর্থাৎ উত্তপ্ত, তার তাপ শেষ সীমায় পৌঁছে গেছে। তাঁর কথায় তাপ আর কোথাও বাড়তে বাড়তে যাচ্ছে না। তাপ যতদূর যেতে পারে, সেখানে সে আগেই পৌঁছে গেছে। এঁদের প্রত্যেকে শব্দটির ভেতরেই থেকেছেন, তার বাইরে যাননি।"
          },
          {
            "en": "As-Sa'di gives a measure: intense in heat; its heat has exceeded the heat of the fire of this world seventy times. Then he stops explaining and adds a plea: we seek protection with Allah from it. So the commentators consulted here say four things about one adjective. The fire was heated by what was laid on it; it is fierce in flame; its heat has reached its end; it surpasses the fire people know seventy times over.",
            "bn": "সা'দী দেন একটি মাপ: তীব্র গরম, দুনিয়ার আগুনের উত্তাপের চেয়ে তার উত্তাপ সত্তর গুণ বেশি। এরপর তিনি ব্যাখ্যা থামিয়ে একটি মিনতি জুড়ে দেন: আমরা এ থেকে আল্লাহর আশ্রয় চাই। এভাবে এখানে দেখা তাফসীরগুলো একটি বিশেষণ নিয়ে চারটি কথা বলে। চাপানো জ্বালানিতে আগুনটি তেতে উঠেছে। তার শিখা প্রবল। তার তাপ শেষ সীমায় পৌঁছেছে। আর মানুষের চেনা আগুনকে তা সত্তর গুণ ছাড়িয়ে যায়।"
          },
          {
            "en": "These are not rival readings. Nothing in the texts sets one against another, and no commentator here corrects a colleague. They describe the same heat from different sides, and this study names the shades and settles none. What they share is that none of them softens the word. Each takes hamiya at full strength and adds, at most, a sentence.",
            "bn": "এগুলো পরস্পরবিরোধী ব্যাখ্যা নয়। লেখাগুলোর কোথাও একটিকে আরেকটির বিপক্ষে দাঁড় করানো হয়নি, কোনো তাফসীরকার এখানে অন্যজনের ভুল ধরেননি। তাঁরা একই তাপকে দেখেছেন ভিন্ন ভিন্ন দিক থেকে। এই আলোচনা দিকগুলোর নাম বলছে, কোনোটিকে বেছে নিচ্ছে না। তাঁদের মধ্যে মিল একটাই: কেউ শব্দটির ধার কমাননি। প্রত্যেকে হামিয়াহকে পুরো জোরে নিয়েছেন, আর বড়জোর একটি বাক্য যোগ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sixty-Nine Parts Beyond",
          "bn": "আরও উনসত্তর ভাগ"
        },
        "p": [
          {
            "en": "The main material Ibn Kathir brings under this verse is one report from Abu Hurayra, traced through several chains. He opens with Abu Mus'ab, from Malik, from Abu z-Zinad, from al-A'raj, from Abu Hurayra. He then says al-Bukhari narrated it from Isma'il ibn Abi Uways from Malik, and Muslim from Qutayba from al-Mughira ibn Abd ar-Rahman from Abu z-Zinad, and that some of its wordings end: each of them like its heat. Al-Qurtubi brings the same report straight after his gloss, naming Sahih Muslim and Abu Hurayra.",
            "bn": "এই আয়াতের নিচে ইবন কাসীরের মূল উপকরণ আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা, যা তিনি কয়েকটি সনদে এনেছেন। শুরু করেন আবু মুসআব থেকে, তিনি মালিক থেকে, তিনি আবুয যিনাদ থেকে, তিনি আল-আ'রাজ থেকে, তিনি আবু হুরায়রা (রাঃ) থেকে। তারপর বলেন, বুখারী এটি এনেছেন ইসমাঈল ইবন আবী উওয়াইস থেকে, তিনি মালিক থেকে। আর মুসলিম এনেছেন কুতাইবা থেকে, তিনি মুগীরা ইবন আবদুর রহমান থেকে, তিনি আবুয যিনাদ থেকে। কোনো কোনো বর্ণনার শেষে আছে: প্রতিটি ভাগই তার উত্তাপের সমান। কুরতুবীও নিজের সংক্ষিপ্ত ব্যাখ্যার ঠিক পরেই এই বর্ণনা আনেন, সহীহ মুসলিম আর আবু হুরায়রা (রাঃ)-এর নাম উল্লেখ করে।"
          },
          {
            "en": "Muslim records it in his Sahih (2843) through the chain Ibn Kathir names, from Qutayba, and al-Bukhari records it through Malik (3265). In sense: the fire the children of Adam kindle is one part of seventy of the Fire of Jahannam; the Companions said this fire would have been enough, and he answered that the Fire exceeds it by sixty-nine parts, each as hot as it. The full wording, in al-Bukhari's version, is quoted under 56:73.",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে (২৮৪৩) এটি এনেছেন কুতাইবার সেই সনদে, যার কথা ইবন কাসীর বলেছেন। বুখারী এনেছেন মালিকের সনদে (৩২৬৫)। এর মর্ম হলো: আদম সন্তানেরা যে আগুন জ্বালায়, তা জাহান্নামের আগুনের সত্তর ভাগের একটি ভাগ। সাহাবীরা বললেন, এই আগুনই তো যথেষ্ট ছিল। তিনি জবাব দিলেন, জাহান্নামের আগুন একে উনসত্তর ভাগ ছাড়িয়ে গেছে, আর প্রতিটি ভাগ এরই মতো উত্তপ্ত। বুখারীর শব্দে পুরো হাদীসটি উদ্ধৃত হয়েছে ৫৬:৭৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir and al-Qurtubi bring the report to explain the heat. Neither presents it as the occasion of the verse's revelation, and its subject is the Fire in general. The exchange inside it carries the weight. The Companions judged the fire they knew to be enough, and the reply did not dispute that judgement; it added sixty-nine parts, each of them like the whole heat of the first. As-Sa'di's gloss uses the same figure, seventy, though he cites no report for it.",
            "bn": "ইবন কাসীর ও কুরতুবী বর্ণনাটি এনেছেন তাপের ব্যাখ্যা হিসেবে। কেউই একে আয়াত নাযিলের উপলক্ষ বলেননি। এর বিষয় সাধারণভাবে জাহান্নামের আগুন। বর্ণনার ভেতরের কথোপকথনটাই আসল ভার বহন করে। সাহাবীরা ভেবেছিলেন, তাঁদের চেনা আগুনই যথেষ্ট। জবাবে সেই ধারণাকে খণ্ডন করা হয়নি। বরং যোগ করা হয়েছে আরও উনসত্তর ভাগ, যার প্রতিটি প্রথম ভাগের পুরো উত্তাপের সমান। সা'দীর ব্যাখ্যাতেও একই সংখ্যা, সত্তর, যদিও তিনি এর জন্য কোনো বর্ণনার উল্লেখ করেননি।"
          },
          {
            "en": "Ibn Kathir goes on to gather further wordings, and they are named here, not quoted. From Imam Ahmad he gives other routes of the same report, one of which gives a different count. From at-Tabarani he gives a report about the Fire's smoke, adding that Abu Mus'ab relays it from Malik without raising it to the Prophet ﷺ. He also cites a report in at-Tirmidhi and Ibn Majah on how long the Fire was kindled. At-Tirmidhi himself says the version that stops with Abu Hurayra is more correct, and that he knows of no one who raised it except Yahya ibn Abi Bukayr from Sharik.",
            "bn": "ইবন কাসীর এরপর আরও কয়েকটি বর্ণনা জড়ো করেন। এখানে সেগুলোর শুধু নাম নেওয়া হলো, উদ্ধৃতি দেওয়া হলো না। ইমাম আহমাদ থেকে তিনি একই বর্ণনার আরও কয়েকটি সূত্র আনেন, যার একটিতে সংখ্যাটা ভিন্ন। তাবারানী থেকে আনেন আগুনের ধোঁয়া নিয়ে একটি বর্ণনা, আর জানান যে আবু মুসআব মালিক থেকে এটি বর্ণনা করেছেন নবী ﷺ পর্যন্ত না পৌঁছিয়ে। তিরমিযী ও ইবন মাজাহ থেকে আনেন আগুন কতকাল জ্বালানো হয়েছিল সে বিষয়ে একটি বর্ণনা। তিরমিযী নিজেই বলেছেন, আবু হুরায়রা (রাঃ)-এর নিজের কথা হিসেবে থেমে যাওয়া রূপটিই বেশি সঠিক, আর শারীক থেকে ইয়াহইয়া ইবন আবী বুকাইর ছাড়া আর কেউ একে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন বলে তাঁর জানা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heat of a Summer Noon",
          "bn": "গ্রীষ্মের দুপুরের তাপ"
        },
        "p": [
          {
            "en": "Ibn Kathir ends his note with two more reports. The first, he says, is established in the Sahih: the Fire complained to its Lord that its parts were consuming one another, and it was allowed two breaths, one in winter and one in summer, which account for the severest cold and heat people find. Al-Bukhari's wording (3260) is quoted under 76:12 to 76:22. The second, in the Two Sahihs, is al-Bukhari 533 and Muslim 615, on delaying the Zuhr prayer in intense heat.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন আরও দুটি বর্ণনা দিয়ে। প্রথমটি সম্পর্কে তিনি বলেন, এটি সহীহ গ্রন্থে প্রমাণিত। জাহান্নামের আগুন তার রবের কাছে অভিযোগ করেছিল যে তার এক অংশ আরেক অংশকে খেয়ে ফেলছে। তখন তাকে দুটি নিঃশ্বাসের অনুমতি দেওয়া হয়, একটি শীতে, একটি গ্রীষ্মে। মানুষ যে তীব্রতম শীত আর গরম অনুভব করে, তা এরই ফল। বুখারীর শব্দে (৩২৬০) হাদীসটি উদ্ধৃত হয়েছে ৭৬:১২ থেকে ৭৬:২২ আয়াতের আলোচনায়। দ্বিতীয়টি দুই সহীহ গ্রন্থেই আছে, বুখারী ৫৩৩ ও মুসলিম ৬১৫: প্রচণ্ড গরমে যোহরের নামায দেরি করে পড়া প্রসঙ্গে।"
          },
          {
            "en": "Neither report is attached to 101:11 as its occasion; both speak of the Fire in general. This study reads the first beside the verse in a simple way. The surah describes the Fire in two words, and the report, in the sense given above, ties the severest heat of a summer day to the Fire's breath. A believer can be reminded of the verse on the hottest afternoon of the year without opening a book.",
            "bn": "কোনো বর্ণনাই ১০১:১১ আয়াত নাযিলের উপলক্ষ হিসেবে আসেনি। দুটিই জাহান্নাম সম্পর্কে সাধারণ কথা। এই আলোচনা প্রথম বর্ণনাটিকে আয়াতের পাশে পড়ে সহজভাবে। সূরা আগুনের বর্ণনা দিয়েছে দুই শব্দে। আর উপরে দেওয়া মর্ম অনুযায়ী বর্ণনাটি গ্রীষ্মের দিনের তীব্রতম গরমকে জুড়ে দেয় আগুনের নিঃশ্বাসের সঙ্গে। তাই বছরের সবচেয়ে গরম দুপুরে একজন মুমিন কোনো বই না খুলেই আয়াতটির কথা মনে করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Placed in the Scale",
          "bn": "পাল্লায় রাখা সত্য"
        },
        "p": [
          {
            "en": "After the report, al-Qurtubi turns back to the scales of 101:6 and 101:8. Under the words it is narrated, and with no chain, he records a saying of Abu Bakr on why one person's scale is heavy and another's light: the one holds truth and the other falsehood. It is reported here as al-Qurtubi's narrated note, and nothing further is built on it.",
            "bn": "বর্ণনাটির পর কুরতুবী আবার ফিরে যান ১০১:৬ ও ১০১:৮ আয়াতের পাল্লার কথায়। 'বর্ণিত আছে' বলে, কোনো সনদ ছাড়াই, তিনি আবু বকর (রাঃ)-এর একটি উক্তি আনেন: কারও পাল্লা কেন ভারী আর কারও পাল্লা কেন হালকা। একটিতে রাখা হয়েছে সত্য, অন্যটিতে মিথ্যা। এখানে কথাটি কুরতুবীর বর্ণিত মন্তব্য হিসেবেই জানানো হলো, এর উপর আর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "He then closes with a report from Abu Hurayra, carried as the Prophet's words ﷺ with no collection named, about the dead asking a newcomer after someone who died before him. The study of 101:9 already names a report of that kind, in its section on al-Ash'ath, so it is not retold here. Al-Qurtubi adds only that he set it out in full in his book at-Tadhkira.",
            "bn": "এরপর তিনি শেষ করেন আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা দিয়ে, যা নবী ﷺ-এর কথা হিসেবে এসেছে, তবে কোনো হাদীসগ্রন্থের নাম নেই। বিষয়টি হলো, মৃতেরা নতুন আসা একজনের কাছে তার আগে মারা যাওয়া কারও খবর জানতে চায়। ১০১:৯ আয়াতের আলোচনায় আল-আশআসের বর্ণনার অংশে এ ধরনের একটি বর্ণনার কথা এসেছে, তাই এখানে আর বলা হলো না। কুরতুবী শুধু জানান, তাঁর আত-তাযকিরা গ্রন্থে তিনি এটি পুরোপুরি এনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words, No Names",
          "bn": "দুই শব্দ, কোনো নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the end of the person whose scales are light, as 101:8 sets him out, and it speaks only of what it names. It names nobody. It licenses nothing against any living person or community, and it hands no reader the scales or the knowledge of how anyone's weighing will fall. This study passes no judgement on anyone's fate; it reports what the commentaries consulted here say about two words.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ১০১:৮ আয়াতে যার পাল্লা হালকা বলা হয়েছে, এই আয়াত তার পরিণতি জানায়, আর যা বলে তার বাইরে কিছু বলে না। আয়াতে কারও নাম নেই। বর্তমানে জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো পাঠকের হাতে দাঁড়িপাল্লা তুলে দেয় না, কার ওজন কোন দিকে যাবে সেই জ্ঞানও দেয় না। এই আলোচনা কারও পরিণতি নিয়ে রায় দিচ্ছে না। এখানে দেখা তাফসীরগুলো দুটি শব্দ সম্পর্কে যা বলে, শুধু সেটুকুই জানাচ্ছে।"
          },
          {
            "en": "The surah keeps both outcomes in view. In 101:6 and 101:7 the person whose scales are heavy is in a pleasing life; in 101:8 to 101:11 the other is given to the Abyss, and the Abyss is explained as this fire. The right reader of such a verse looks first at his own scale. A warning is meant for whoever still has time to act on it, and every reader of this page does.",
            "bn": "সূরাটি দুই পরিণতিকেই চোখের সামনে রাখে। ১০১:৬ ও ১০১:৭ আয়াতে যার পাল্লা ভারী, সে থাকবে সন্তোষজনক জীবনে। ১০১:৮ থেকে ১০১:১১ আয়াতে অন্যজনের ঠাঁই হাবিয়া, আর হাবিয়ার ব্যাখ্যা এই আগুন। এমন আয়াতের সঠিক পাঠক আগে তাকায় নিজের পাল্লার দিকে। সতর্কবাণী তো তার জন্যই, যার হাতে এখনো তা মেনে চলার সময় আছে। এই লেখা যিনি পড়ছেন, সেই সময় তাঁর হাতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plea Inside the Gloss",
          "bn": "ব্যাখ্যার ভেতরে মিনতি"
        },
        "p": [
          {
            "en": "Two of the commentators break off their explaining to ask for protection. As-Sa'di's plea has been noted above: we seek protection with Allah from it. Ibn Kathir, closing his note on 101:10, writes: may Allah protect us from it by His favour and generosity. Neither sentence defines anything. They show these scholars hearing the word as a danger to be asked away from, not only as a term to explain.",
            "bn": "দুজন তাফসীরকার ব্যাখ্যার মাঝখানে থেমে আশ্রয় চেয়েছেন। সা'দীর মিনতির কথা আগেই এসেছে: আমরা এ থেকে আল্লাহর আশ্রয় চাই। ইবন কাসীর ১০১:১০ আয়াতের আলোচনা শেষ করেন এই দোয়ায়: আল্লাহ তাঁর অনুগ্রহ ও দয়ায় আমাদের এ থেকে রক্ষা করুন। দুটি বাক্যের কোনোটিই কিছুর সংজ্ঞা দেয় না। এগুলো দেখায়, এই আলেমরা শব্দটিকে কীভাবে শুনেছিলেন। তাঁদের কাছে তা শুধু ব্যাখ্যা করার মতো একটি শব্দ ছিল না, ছিল এমন এক বিপদ, যা থেকে বাঁচার জন্য দোয়া করতে হয়।"
          },
          {
            "en": "The Qur'an gives that plea words of its own. In 2:201 it describes those who say: our Lord, give us in this world good and in the Hereafter good, and protect us from the punishment of the Fire. A reader who answers the last two words of al-Qari'a with that prayer, and with a look at his own scales, has heard the verse as its commentators did.",
            "bn": "এই মিনতির ভাষা কুরআন নিজেই শিখিয়ে দিয়েছে। ২:২০১ আয়াতে আছে তাদের কথা, যারা বলে: হে আমাদের রব, আমাদের দুনিয়াতেও কল্যাণ দিন, আখিরাতেও কল্যাণ দিন, আর আমাদের জাহান্নামের আযাব থেকে রক্ষা করুন। আল-কারিআর শেষ দুটি শব্দ পড়ে যে পাঠক এই দোয়া করেন, আর নিজের পাল্লার দিকে একবার তাকান, তিনি আয়াতটিকে সেভাবেই শুনলেন, যেভাবে তাফসীরকারেরা শুনেছিলেন।"
          }
        ]
      }
    ]
  }
});
