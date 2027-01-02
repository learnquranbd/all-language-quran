/**
 * Tadabbur long-form articles — surah 31.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "31:2": {
    "sections": [
      {
        "h": {
          "en": "Pointing From a Distance",
          "bn": "দূর থেকে ইশারা"
        },
        "p": [
          {
            "en": "Tilka āyātu'l-kitābi'l-ḥakīm: those are the verses of the wise Book. The verse is four words long in Arabic, and its first word is a demonstrative that points to something far off. Arabic would normally say hādhihi, these, of verses that are being recited at that very moment. As-Sa'di explains the choice in one line: Allah points here with a pointing that signals exaltation. The distance in the word is not distance in place; it is the distance of rank, the way a speaker lifts up something great before he describes it.",
            "bn": "তিলকা আয়াতুল কিতাবিল হাকীম: ওগুলো হিকমাতপূর্ণ কিতাবের আয়াত। আরবিতে আয়াতটি মাত্র চারটি শব্দের, আর প্রথম শব্দটি এমন এক ইশারাবাচক শব্দ, যা দূরের জিনিস দেখায়। যে আয়াত ঠিক সেই মুহূর্তে তিলাওয়াত হচ্ছে, সাধারণ আরবিতে তার জন্য বলা হতো হাযিহি, অর্থাৎ এগুলো। সা'দী একটি বাক্যে এর কারণ বলেন: আল্লাহ এখানে এমনভাবে ইশারা করছেন, যা মর্যাদা বোঝায়। শব্দের এই দূরত্ব জায়গার দূরত্ব নয়, মর্যাদার দূরত্ব। বড় কিছু বর্ণনা করার আগে বক্তা যেভাবে তাকে উঁচুতে তুলে ধরেন, এ তেমনই।"
          },
          {
            "en": "Al-Qurtubi looks at the grammar. Tilka, he says, stands in the nominative on an unspoken subject, as if the verse said: these are those verses. He adds that tīka, another form of the same far demonstrative, is also said in its place. Others simply read the far word as near. At-Tabari paraphrases it as these are the verses of the wise Book, and the Muyassar opens with the same gloss: these verses are the verses of the Qur'an. A similar question arises over dhālika al-kitāb at 2:2.",
            "bn": "কুরতুবী নজর দেন ব্যাকরণের দিকে। তাঁর মতে তিলকা শব্দটি এক অনুচ্চারিত উদ্দেশ্যের বিধেয় হিসেবে পেশযুক্ত, যেন আয়াতটি বলছে: এগুলোই সেই আয়াত। তিনি আরও জানান, একই দূরবাচক ইশারার আরেক রূপ তীকা-ও এর জায়গায় বলা হয়। অন্যরা দূরবাচক শব্দটিকে সোজা কাছের অর্থেই পড়েন। তাবারী ব্যাখ্যা করেন: এগুলো হিকমাতপূর্ণ কিতাবের আয়াত। মুয়াসসারও শুরু করে একই কথায়: এই আয়াতগুলো কুরআনের আয়াত। ২:২ আয়াতে যালিকাল কিতাব নিয়েও এমন প্রশ্ন ওঠে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Letters, Then a Book",
          "bn": "তিন হরফ, তারপর কিতাব"
        },
        "p": [
          {
            "en": "Sūrat Luqmān opens with alif lām mīm, and the verse under study follows it at once. Ibn Kathir heads the surah simply as Makkan. Al-Qurtubi is more precise and reports a difference. It is Makkan except for two verses, said Qatada, the first of them 31:27, on the trees of the earth as pens, running to the end of that pair. Ibn Abbas, he reports, said three verses, the first of them again 31:27. Al-Qurtubi gives the surah's length as thirty-four verses. On either report, the opening verses fall within the Makkan part.",
            "bn": "সূরা লুকমান শুরু হয় আলিফ-লাম-মীম দিয়ে, আর আলোচ্য আয়াতটি আসে ঠিক তার পরেই। ইবন কাসীর সূরার শিরোনামে শুধু বলেন, এটি মাক্কী। কুরতুবী আরও খুঁটিয়ে বলেন এবং একটি মতভেদের কথা জানান। কাতাদার মতে দুটি আয়াত বাদে সূরাটি মাক্কী। সে দুটির প্রথমটি ৩১:২৭, যেখানে পৃথিবীর গাছগুলোকে কলম বানানোর কথা আছে, আর জোড়াটির শেষ পর্যন্ত। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেছেন তিনটি আয়াত, যার প্রথমটিও ৩১:২৭। কুরতুবী সূরার আয়াতসংখ্যা বলেন চৌত্রিশ। যে মতই ধরা হোক, সূরার শুরুর আয়াতগুলো মাক্কী অংশের ভেতরেই পড়ে।"
          },
          {
            "en": "The commentators say little here about the three letters themselves. At-Tabari says only that he has already explained alif lām mīm. Ibn Kathir notes that the general discussion of this surah's opening was given at the start of al-Baqarah. Al-Qurtubi sets out two camps. Ash-Sha'bi, Sufyan ath-Thawri and a group of hadith scholars held that the letters are Allah's secret in the Qur'an, to be believed in and recited as they came, a view also reported from Abu Bakr and Ali. A large group of scholars held instead that one must speak about them and seek the benefits beneath them.",
            "bn": "এই তিনটি হরফ নিয়ে তাফসীরকারেরা এখানে খুব অল্প কথা বলেন। তাবারী শুধু জানান, আলিফ-লাম-মীমের ব্যাখ্যা তিনি আগেই দিয়েছেন। ইবন কাসীর বলেন, এ সূরার শুরু নিয়ে সাধারণ আলোচনা সূরা বাকারার শুরুতে হয়ে গেছে। কুরতুবী দুটি দলের কথা তুলে ধরেন। শা'বী, সুফিয়ান সাওরী এবং হাদীসবিশারদদের একটি দলের মতে এই হরফগুলো কুরআনে আল্লাহর এক গোপন রহস্য। যেভাবে এসেছে সেভাবেই এগুলোর প্রতি ঈমান আনতে হবে এবং পড়তে হবে। এ মত আবু বকর (রাঃ) ও আলী (রাঃ) থেকেও বর্ণিত। অন্যদিকে আলেমদের এক বড় দলের মত হলো, এগুলো নিয়ে কথা বলা জরুরি এবং এর নিচে লুকানো উপকারিতা খুঁজে বের করা দরকার।"
          },
          {
            "en": "As-Sa'di takes the first course. The safest way, he writes, is to refrain from assigning the letters a meaning without a basis in revelation, while holding with certainty that Allah did not send them down in vain but for a wisdom we do not know. That is as far as this article will go with them. What matters for the verse is what comes after the letters: a pointing word, the noun Book, and one adjective. Whatever the letters mean, the verse moves at once from them to the Book, and it is the Book that the surah then describes.",
            "bn": "সা'দী প্রথম পথটি বেছে নেন। তিনি লেখেন, সবচেয়ে নিরাপদ হলো শরীয়তের কোনো ভিত্তি ছাড়া এই হরফগুলোর অর্থ নির্ধারণ থেকে বিরত থাকা। সেই সঙ্গে দৃঢ়ভাবে বিশ্বাস রাখা যে আল্লাহ এগুলো অনর্থক নাযিল করেননি, বরং এমন এক হিকমাতে নাযিল করেছেন যা আমরা জানি না। হরফগুলো নিয়ে এই লেখা এর বেশি এগোবে না। আয়াতের জন্য আসল কথা হরফগুলোর পরে যা আসে: একটি ইশারাবাচক শব্দ, কিতাব শব্দটি, আর একটি বিশেষণ। হরফগুলোর অর্থ যা-ই হোক, আয়াত সেখান থেকে সঙ্গে সঙ্গে কিতাবের দিকে চলে যায়। আর সূরাটি এরপর সেই কিতাবেরই বর্ণনা দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm, Wise, or Judging",
          "bn": "মজবুত, প্রজ্ঞাময়, ফয়সালাকারী"
        },
        "p": [
          {
            "en": "Al-Qurtubi defines both nouns in a breath. Al-kitāb is the Qur'an. Al-ḥakīm he takes first as al-muḥkam, the firmly made, meaning that there is no flaw in it and no contradiction. Then, each introduced with it is said, he records two further meanings: dhū'l-ḥikma, the possessor of wisdom, and al-ḥākim, the one that judges. All three grow from the same root, ḥ-k-m, which gathers making firm, wisdom and judgment. Al-Qurtubi gives the first as his own gloss and the other two as reported views.",
            "bn": "কুরতুবী দুটি শব্দেরই সংজ্ঞা দেন এক নিঃশ্বাসে। আল-কিতাব মানে কুরআন। আল-হাকীমের প্রথম অর্থ তিনি ধরেন আল-মুহকাম, অর্থাৎ মজবুত করে গাঁথা: এতে কোনো খুঁত নেই, কোনো স্ববিরোধ নেই। এরপর 'বলা হয়' কথাটি দিয়ে তিনি আরও দুটি অর্থ উল্লেখ করেন। একটি যুল-হিকমা, হিকমাতের অধিকারী। অন্যটি আল-হাকিম, ফয়সালাকারী। তিনটিই এসেছে একই ধাতু হা-কাফ-মীম থেকে, যার ভেতরে মজবুত করা, হিকমাত আর ফয়সালা তিনটিই আছে। প্রথম অর্থটি কুরতুবী দেন নিজের ব্যাখ্যা হিসেবে, বাকি দুটি বর্ণিত মত হিসেবে।"
          },
          {
            "en": "The other commentators each lean towards one of these. The Muyassar takes the second: the Qur'an possessed of far-reaching wisdom, al-ḥikma al-bāligha. As-Sa'di takes the first and ties it to its Author. Its verses are muḥkama, made firm, he says, issuing from One who is Wise and All-Aware. His wording recalls 11:1, where the Book's verses were made firm and then set out in detail from One Wise and All-Aware. At-Tabari does not pause on the adjective at all. He paraphrases the verse and adds only that these verses come as clarification and detail.",
            "bn": "বাকি তাফসীরকারেরা প্রত্যেকে এর একটি অর্থের দিকে ঝোঁকেন। মুয়াসসার নেয় দ্বিতীয়টি: এমন কুরআন যা পরিপূর্ণ হিকমাতের অধিকারী, আল-হিকমাতুল বালিগা। সা'দী নেন প্রথমটি, আর তাকে জুড়ে দেন এর রচয়িতার সঙ্গে। তিনি বলেন, এর আয়াতগুলো মুহকামা, মজবুত করে গাঁথা, কারণ এগুলো এসেছে এমন এক সত্তার কাছ থেকে যিনি প্রজ্ঞাময়, সর্বজ্ঞ। তাঁর এই ভাষা মনে করিয়ে দেয় ১১:১ আয়াতকে, যেখানে কিতাবের আয়াতগুলো মজবুত করা হয়েছে, তারপর বিশদ করা হয়েছে প্রজ্ঞাময় সর্বজ্ঞের পক্ষ থেকে। তাবারী বিশেষণটি নিয়ে মোটেই থামেন না। তিনি আয়াতের মর্ম বলে দিয়ে শুধু যোগ করেন, এই আয়াতগুলো এসেছে স্পষ্ট বর্ণনা ও বিশদ ব্যাখ্যা হিসেবে।"
          },
          {
            "en": "The same adjective is given to the Qur'an elsewhere: wa'l-Qur'āni'l-ḥakīm, by the wise Qur'an, at 36:2, and the identical four words follow the opening letters of Sūrat Yūnus at 10:1. Here the word stands without an oath, as a plain description, and the description carries a demand. If the Book is made firm, a reader who meets an apparent tension in it is being asked to look again at his own reading. If it carries wisdom, its commands deserve trust before their reasons are seen. And if it judges, then it is the reader who is being weighed.",
            "bn": "কুরআনকে এই বিশেষণ অন্য জায়গাতেও দেওয়া হয়েছে। ৩৬:২ আয়াতে আছে ওয়াল কুরআনিল হাকীম: হিকমাতপূর্ণ কুরআনের শপথ। আর সূরা ইউনুসের শুরুর হরফগুলোর পরে, ১০:১ আয়াতে, হুবহু এই চারটি শব্দই এসেছে। এখানে শব্দটি কোনো শপথ ছাড়াই সরল বর্ণনা হিসেবে এসেছে, আর এই বর্ণনার ভেতরেই একটি দাবি আছে। কিতাব যদি মজবুত হয়, তবে এতে আপাত কোনো টানাপোড়েন চোখে পড়লে পাঠককে নিজের বোঝাটাই আবার দেখতে হবে। কিতাব যদি হিকমাতে ভরা হয়, তবে এর হুকুমের কারণ চোখে পড়ার আগেই তাতে ভরসা রাখা যায়। আর কিতাব যদি ফয়সালাকারী হয়, তবে ওজন হচ্ছে পাঠকের।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen Words, Kept Intact",
          "bn": "বাছাই করা শব্দ, অটুট পাঠ"
        },
        "p": [
          {
            "en": "As-Sa'di then lists the ways in which the Book is made firm, each item opening with the same phrase, min iḥkāmihā, among the marks of its firmness. The first lies in its language. Its verses came, he says, in the most majestic, the most eloquent and the clearest of words, and those words point to the most majestic and the finest of meanings. Firmness, on this account, begins at the surface, in the choice of each word, and reaches through the word to what it carries.",
            "bn": "এরপর সা'দী একটি তালিকা দেন: কিতাবটি কোন কোন দিক থেকে মজবুত। প্রতিটি দফা শুরু হয় একই কথায়: মিন ইহকামিহা, এর মজবুতির একটি দিক হলো। প্রথম দিকটি এর ভাষায়। তিনি বলেন, এর আয়াতগুলো এসেছে সবচেয়ে মহিমাময়, সবচেয়ে বিশুদ্ধ ও সবচেয়ে স্পষ্ট শব্দে। আর সেই শব্দগুলো নির্দেশ করে সবচেয়ে মহিমাময় ও সবচেয়ে সুন্দর অর্থের দিকে। তাঁর কথামতো মজবুতি শুরু হয় একেবারে উপরিভাগে, প্রতিটি শব্দ বাছাইয়ে। তারপর শব্দ পেরিয়ে তা পৌঁছায় শব্দের বহন করা অর্থ পর্যন্ত।"
          },
          {
            "en": "The second lies in its keeping. Among the marks of its firmness, as-Sa'di continues, is that it is guarded from alteration and substitution, from addition and loss, and from distortion. A building made firm does not crack with the years; a text made firm reaches the last generation as it reached the first. The reader who opens a muṣḥaf today holds, by this reasoning, the very verses to which tilka first pointed.",
            "bn": "দ্বিতীয় দিকটি এর সংরক্ষণে। সা'দী বলে চলেন, এর মজবুতির আরেক দিক হলো, এটি সুরক্ষিত পরিবর্তন ও বদল থেকে, বাড়ানো ও কমানো থেকে, আর বিকৃতি থেকে। মজবুত দালান বছরের পর বছর গেলেও ফাটে না। মজবুত পাঠও তেমনি শেষ প্রজন্মের কাছে পৌঁছায় ঠিক সেভাবে, যেভাবে পৌঁছেছিল প্রথম প্রজন্মের কাছে। এই যুক্তিতে আজ যিনি মুসহাফ খোলেন, তাঁর হাতে সেই আয়াতগুলোই আছে, যেগুলোর দিকে তিলকা শব্দটি প্রথম ইশারা করেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports That Match the World",
          "bn": "বাস্তবের সঙ্গে মিলে যাওয়া খবর"
        },
        "p": [
          {
            "en": "The third mark concerns what the Book reports. All that it tells of things past and things to come, and of matters of the unseen, matches what is real, and what is real matches it, as-Sa'di writes. No divine scripture has contradicted it, no prophet has reported otherwise, and no sound knowledge, whether of the senses or of reason, has come or will come that contradicts what it indicates. His wording is careful: it is sound knowledge, ṣaḥīḥ, that he says will never conflict with it, not every opinion that presents itself as knowledge.",
            "bn": "তৃতীয় দিকটি কিতাবের দেওয়া খবর নিয়ে। সা'দী লেখেন, অতীত ও ভবিষ্যতের যত খবর এতে আছে, গায়েবের যত বিষয় আছে, সবই বাস্তবের সঙ্গে মেলে, আর বাস্তবও মেলে তার সঙ্গে। আল্লাহর পাঠানো কোনো কিতাব এর বিরোধিতা করেনি, কোনো নবী এর উল্টো খবর দেননি। ইন্দ্রিয়ের হোক বা যুক্তির, এমন কোনো সঠিক জ্ঞান আসেনি এবং আসবেও না, যা এর বক্তব্যের বিপরীত। তাঁর শব্দচয়ন লক্ষ করার মতো। তিনি বলেন সহীহ জ্ঞানের কথা, যা কখনো এর সঙ্গে সংঘাতে যাবে না। জ্ঞানের দাবি নিয়ে হাজির হওয়া সব মতের কথা তিনি বলেননি।"
          },
          {
            "en": "The fourth concerns what the Book commands. It has commanded nothing, he says, except what is purely beneficial or where benefit outweighs harm, and it has forbidden nothing except what is purely harmful or where harm outweighs benefit. He notes a habit of the text: it often joins a command to a mention of its wisdom and benefit, and a prohibition to a mention of its harm. Fifth, it combines encouragement with warning and with eloquent admonition, by which good souls are set straight and steadied, and so act with resolve.",
            "bn": "চতুর্থ দিকটি কিতাবের হুকুম নিয়ে। সা'দী বলেন, এটি এমন কিছুরই আদেশ দিয়েছে যাতে হয় পুরোপুরি কল্যাণ, নয়তো কল্যাণের পাল্লা ভারী। আর এমন কিছুই নিষেধ করেছে যাতে হয় পুরোপুরি ক্ষতি, নয়তো ক্ষতির পাল্লা ভারী। কিতাবের একটি অভ্যাসও তাঁর চোখে পড়ে। অনেক সময় এটি আদেশের সঙ্গে তার হিকমাত ও উপকারের কথা জুড়ে দেয়, আর নিষেধের সঙ্গে তার ক্ষতির কথা। পঞ্চম দিকটি হলো, এতে উৎসাহ আর সতর্কবাণী একসঙ্গে আছে, সঙ্গে আছে মর্মস্পর্শী উপদেশ। এর দ্বারা ভালো মনগুলো সোজা হয়, স্থির হয়, তারপর দৃঢ়তার সঙ্গে আমল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Repeated Stories Agree",
          "bn": "বারবার আসা কাহিনির মিল"
        },
        "p": [
          {
            "en": "The last mark as-Sa'di names bears most directly on pondering. You find its repeated verses, he says, such as the stories and the rulings, all agreeing and in accord with one another, with no contradiction and no divergence among them. A story told in one surah returns in another; a ruling is approached from more than one side. On his reading, each return confirms what came before. The Qur'an makes the same claim about itself at 4:82: had it been from other than Allah, they would have found much contradiction in it.",
            "bn": "সা'দী সবশেষে যে দিকটির কথা বলেন, তাদাব্বুরের সঙ্গে তার সম্পর্ক সবচেয়ে সরাসরি। তিনি বলেন, এর যেসব আয়াত বারবার এসেছে, যেমন কাহিনি ও বিধান, সেগুলো সব একে অন্যের সঙ্গে মেলে, পরস্পরের সমর্থন করে। এগুলোর মধ্যে কোনো স্ববিরোধ নেই, কোনো অমিল নেই। এক সূরায় বলা কাহিনি আরেক সূরায় ফিরে আসে। একই বিধান আসে একাধিক দিক থেকে। তাঁর পাঠে প্রতিবার ফিরে আসা আগের কথাকেই পাকা করে। কুরআন নিজের সম্পর্কে ৪:৮২ আয়াতে একই দাবি করে: এটি যদি আল্লাহ ছাড়া অন্য কারও কাছ থেকে আসত, তবে তারা এতে অনেক অসংগতি পেত।"
          },
          {
            "en": "Then he describes what this agreement does to a reader. The more a person of insight ponders it, and the more he works his mind in reflection, the more his reason is dazzled and his innermost mind stunned at that agreement, until he is certain, with a certainty that admits no doubt, that it is a revelation from the Wise, the Praiseworthy, tanzīlun min ḥakīmin ḥamīd, the phrase that closes 41:42. The Book's firmness is announced in the second verse; on as-Sa'di's account, a patient reader also comes to see it for himself.",
            "bn": "এরপর তিনি বলেন, এই মিল পাঠকের মনে কী ঘটায়। অন্তর্দৃষ্টিসম্পন্ন মানুষ যত বেশি এতে তাদাব্বুর করে, চিন্তায় যত বেশি বুদ্ধি খাটায়, এই মিল দেখে তার বুদ্ধি তত চমকে যায়, অন্তর তত অভিভূত হয়। শেষে সে সন্দেহের লেশহীন দৃঢ়তায় নিশ্চিত হয়ে যায় যে এটি প্রজ্ঞাময় ও প্রশংসিত সত্তার পক্ষ থেকে নাযিল হওয়া কিতাব: তানযীলুম মিন হাকীমিন হামীদ, ৪১:৪২ আয়াত যে কথায় শেষ হয়। কিতাবের মজবুতির ঘোষণা আসে দ্বিতীয় আয়াতেই। আর সা'দীর কথামতো ধৈর্যশীল পাঠক একসময় নিজের চোখেও তা দেখতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Being Recited",
          "bn": "যে কিতাব তিলাওয়াত হচ্ছে"
        },
        "p": [
          {
            "en": "Which Book does the verse point to? Al-Qurtubi and the Muyassar say plainly: the Qur'an. The same four words follow alif lām rā at the opening of Sūrat Yūnus (10:1), and Ibn Kathir's comment there is just as plain: these are the verses of the Qur'an, al-muḥkam al-mubīn, firmly made and clear. He also records a view from Qatada, that the Book meant here is the scriptures that came before the Qur'an, and he answers it in his own voice: this is a saying whose angle and meaning I do not know.",
            "bn": "আয়াতটি কোন কিতাবের দিকে ইশারা করছে? কুরতুবী ও মুয়াসসার স্পষ্ট বলেন: কুরআন। সূরা ইউনুসের শুরুতে, ১০:১ আয়াতে, আলিফ-লাম-রা-এর পরে হুবহু এই চারটি শব্দই এসেছে। সেখানে ইবন কাসীরের ব্যাখ্যাও সমান স্পষ্ট: এগুলো কুরআনের আয়াত, আল-মুহকামুল মুবীন, মজবুত ও সুস্পষ্ট। সেখানে তিনি কাতাদার একটি মতও উল্লেখ করেন: এখানে কিতাব মানে কুরআনের আগে আসা কিতাবগুলো। তারপর নিজের কণ্ঠে তার জবাব দেন: এ এমন এক কথা, যার দিক ও অর্থ আমি বুঝি না।"
          },
          {
            "en": "In Sūrat Luqmān itself, Ibn Kathir speaks of this Qur'an: Allah, he says, made this Qur'an guidance, healing and mercy for the doers of good. The Qur'an gives itself the same adjective in other places as well: the wise reminder, adh-dhikr al-ḥakīm, recited to the Prophet ﷺ at 3:58, and a Book lofty and wise in the Mother of the Book at 43:4. On the reading of the commentators fetched here, then, the far demonstrative does not point to a book somewhere else. It points to the Book being recited, raised by the pointing to its rank.",
            "bn": "সূরা লুকমানে এসে ইবন কাসীর বলেন এই কুরআনের কথাই: আল্লাহ এই কুরআনকে সৎকর্মশীলদের জন্য হিদায়াত, শিফা ও রহমত বানিয়েছেন। কুরআন অন্য জায়গাতেও নিজেকে এই বিশেষণে ডেকেছে। ৩:৫৮ আয়াতে নবী ﷺ-কে শোনানো হিকমাতপূর্ণ উপদেশ, আয-যিকরুল হাকীম। আর ৪৩:৪ আয়াতে উম্মুল কিতাবে রাখা সমুন্নত ও হিকমাতপূর্ণ কিতাব। তাই এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের পাঠে দূরবাচক ইশারাটি অন্য কোথাও রাখা কোনো কিতাবের দিকে নয়। ইশারা সেই কিতাবের দিকেই, যা তিলাওয়াত হচ্ছে, আর ইশারাই তাকে তার মর্যাদায় তুলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wise, Yet Passed By",
          "bn": "হিকমাতে ভরা, তবু উপেক্ষিত"
        },
        "p": [
          {
            "en": "The sentence does not stop at 31:2. The next verse says what these verses are: guidance and mercy for the muḥsinīn. Most readers, at-Tabari reports, read the two nouns in the accusative, as a state of the verses, while Hamza read them in the nominative, as a fresh statement of praise; al-Qurtubi and al-Baghawi record the same difference. At-Tabari judges both correct, though he inclines to the accusative because more readers have it. On either reading, the wise Book is described at once by what it does for those who receive it.",
            "bn": "বাক্যটি ৩১:২ আয়াতে থামে না। পরের আয়াত জানায় এই আয়াতগুলো কী: মুহসিনীনের জন্য হিদায়াত ও রহমত। তাবারী জানান, অধিকাংশ কারী এই দুটি শব্দ যবরযুক্ত পড়েছেন, আয়াতগুলোর অবস্থা হিসেবে। আর হামযা পড়েছেন পেশযুক্ত, প্রশংসার নতুন বাক্য হিসেবে। কুরতুবী ও বাগাভীও এই একই পার্থক্যের কথা লিখেছেন। তাবারীর মতে দুটি কিরাআতই সঠিক, তবে বেশি কারী যবর পড়েছেন বলে তাঁর ঝোঁক সেদিকেই। যে কিরাআতই ধরা হোক, হিকমাতপূর্ণ কিতাবের পরিচয় সঙ্গে সঙ্গেই দেওয়া হয় তার কাজ দিয়ে: যারা তাকে গ্রহণ করে, তাদের জন্য সে কী করে।"
          },
          {
            "en": "As-Sa'di closes his list on a sober note. Though the Book is wise, calling to every noble trait and forbidding every base trait, most people are deprived of its guidance, turning away from faith in it and from acting on it, except those whom Allah grants success and protects. These, he says, are the muḥsinūn: good in their worship of their Lord and good to His creation. At-Tabari defines them as those who did well in acting on what Allah sent down in this Qur'an. Their portrait in 31:4 and 31:5 belongs to the verses that follow.",
            "bn": "সা'দী তাঁর তালিকা শেষ করেন এক গম্ভীর কথায়। কিতাবটি হিকমাতে ভরা, প্রতিটি মহৎ চরিত্রের দিকে ডাকে, প্রতিটি হীন চরিত্র থেকে নিষেধ করে। তবু বেশির ভাগ মানুষ এর হিদায়াত থেকে বঞ্চিত। তারা এর প্রতি ঈমান আনা আর এর উপর আমল করা থেকে মুখ ফিরিয়ে রাখে। ব্যতিক্রম শুধু তারা, যাদের আল্লাহ তাওফীক দেন ও রক্ষা করেন। সা'দী বলেন, এরাই মুহসিন: রবের ইবাদতে উত্তম, আর তাঁর সৃষ্টির প্রতিও উত্তম। তাবারীর সংজ্ঞায় এরা তারা, যারা এই কুরআনে আল্লাহর নাযিল করা বিধান অনুযায়ী আমল করতে গিয়ে উত্তম কাজ করেছে। ৩১:৪ ও ৩১:৫ আয়াতে তাদের যে ছবি, তা পরের আয়াতগুলোর আলোচনা।"
          },
          {
            "en": "Ibn Kathir's abridged English commentary sets this beside what follows: after the blessed who benefit from hearing the Book comes, from 31:6, one who turns away from it. That passage describes a stance, and it licenses no verdict against any living person or community. No commentary fetched for this verse attaches a hadith to it, and none is offered here. The word for wisdom itself returns soon, when Allah says He gave Luqman al-ḥikma (31:12). The Book called wise in the second verse goes on to tell of a wise man.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর পাশে রাখে পরের অংশটি। যারা কিতাব শুনে উপকৃত হয় সেই সৌভাগ্যবানদের পরে ৩১:৬ আয়াত থেকে আসে এমন একজনের কথা, যে কিতাব থেকে মুখ ফিরিয়ে নেয়। সেই অংশটি একটি আচরণের বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার কোনো অনুমতি তা দেয় না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস আনা হলো না। হিকমাত শব্দটি নিজেই অল্প পরে ফিরে আসে, যখন আল্লাহ বলেন, তিনি লুকমানকে হিকমাত দিয়েছিলেন (৩১:১২)। দ্বিতীয় আয়াতে যে কিতাবকে হিকমাতপূর্ণ বলা হলো, সে এরপর শোনায় এক প্রজ্ঞাবান মানুষের কথা।"
          }
        ]
      }
    ]
  },
  "31:4": {
    "sections": [
      {
        "h": {
          "en": "The Portrait of the Muḥsin",
          "bn": "সৎকর্মশীলের ছবি"
        },
        "p": [
          {
            "en": "Sūrat Luqmān opens by naming its book wise and its guidance a mercy, then says that mercy is for the muḥsinīn, the doers of good (31:3). The very next verse does not change the subject; it finishes the sentence. Who are these doers of good? They are, the verse answers, those who establish prayer and give zakāh, and who are certain of the Hereafter (31:4). So before the sūrah has told a single story, it has already drawn a portrait, and it draws that portrait with three strokes.",
            "bn": "সূরা লুকমান শুরুতেই তার কিতাবকে বলে হিকমতে ভরা, আর তার হেদায়েতকে বলে রহমত। তারপর জানায়, এই রহমত সৎকর্মশীলদের জন্য (৩১:৩)। ঠিক পরের আয়াত অন্য প্রসঙ্গে যায় না, আগের বাক্যটাই শেষ করে। কারা এই সৎকর্মশীল? আয়াতের জবাব: যারা নামাজ কায়েম করে, যাকাত দেয় আর আখেরাতে দৃঢ় বিশ্বাস রাখে (৩১:৪)। অর্থাৎ একটা কাহিনিও বলার আগে সূরাটি একটা ছবি এঁকে ফেলেছে, আর সে ছবি আঁকা হয়েছে মাত্র তিনটি আঁচড়ে।"
          },
          {
            "en": "Two of the three strokes are visible acts. Prayer is worship the body performs, at fixed times and in a fixed shape. Zakāh is worship the wealth performs, a measured portion that leaves the pocket of the giver and reaches the needy. The third stroke is not an act at all but a state of the heart: yaqīn, a certainty that beyond this life lies another in which all of it is weighed. The portrait is complete only with the three together, and it is the inner certainty that gives the two outward acts their life.",
            "bn": "তিনটি আঁচড়ের দুটি চোখে দেখা যায় এমন আমল। নামাজ হলো শরীরের ইবাদত, নির্দিষ্ট সময়ে আর নির্দিষ্ট আকারে আদায় করা। যাকাত হলো সম্পদের ইবাদত, মাপা একটা অংশ দাতার পকেট ছেড়ে অভাবীর কাছে পৌঁছায়। তৃতীয় আঁচড়টি কোনো আমলই নয়, বরং অন্তরের এক অবস্থা: ইয়াকীন, এই দৃঢ় নিশ্চয়তা যে এই জীবনের ওপারে আরেকটি জীবন আছে, যেখানে সবকিছুর ওজন হবে। ছবিটা পূর্ণ হয় কেবল তিনটি একসঙ্গে থাকলে, আর ভেতরের নিশ্চয়তাই বাইরের দুটি আমলকে প্রাণ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Still the Same Sentence",
          "bn": "একই বাক্যের ভেতরে"
        },
        "p": [
          {
            "en": "Al-Qurtubi pauses on the grammar, because the grammar carries the meaning. The opening word of the verse, alladhīna, those who, he says, stands in the position of a description: it describes the muḥsinīn already named. He allows two further readings of the case ending: the first cuts the phrase off to begin afresh, they are those who; the second supplies an implied I mean. Each reading lands in the same place. The verse is not introducing a new party of people; it is telling you what the doers of good are made of.",
            "bn": "কুরতুবী এখানে ব্যাকরণে একটু থামেন, কারণ অর্থটা ব্যাকরণের ভেতরেই আছে। তিনি বলেন, আয়াতের প্রথম শব্দ আল্লাযীনা, অর্থাৎ যারা, বিশেষণের জায়গায় বসেছে: আগে যাদের সৎকর্মশীল বলা হলো, এ শব্দ তাদেরই পরিচয় দিচ্ছে। শব্দের ই'রাব নিয়ে তিনি আরও দুটি পাঠ মেনে নেন। একটিতে বাক্যটা আলাদা হয়ে নতুন করে শুরু হয়: তারা হলো সেই লোক, যারা...। অন্যটিতে একটা কথা উহ্য থাকে: আমি বোঝাচ্ছি...। যে পাঠই ধরুন, অর্থ একই জায়গায় গিয়ে দাঁড়ায়। আয়াত নতুন কোনো দলের কথা বলছে না, বলছে সৎকর্মশীলেরা কী দিয়ে গড়া।"
          },
          {
            "en": "This matters for how the verse is read. It is tempting to treat establishing prayer and giving zakāh as a checklist of duties, items to be ticked. But al-Qurtubi's grammar makes them a portrait of a kind of person, the muḥsin of the verse before (31:3). Iḥsān, doing good with excellence, is not an extra station reached after the duties; it is the quality of someone whose prayer, giving and certainty hang together. Al-Qurtubi adds that he has already treated these words in Sūrat al-Baqara, where closely similar words first appear.",
            "bn": "আয়াতটা কীভাবে পড়বেন, তা এর ওপর অনেকখানি নির্ভর করে। নামাজ কায়েম আর যাকাত দেওয়াকে দায়িত্বের একটা তালিকা ভেবে ফেলা সহজ, যেন একটা একটা করে টিক দিয়ে শেষ করার কাজ। কিন্তু কুরতুবীর ব্যাকরণ এগুলোকে বানায় এক ধরনের মানুষের ছবি, আগের আয়াতের সেই সৎকর্মশীলের ছবি (৩১:৩)। ইহসান মানে সুন্দরভাবে, যত্ন নিয়ে ভালো কাজ করা। দায়িত্ব সেরে তারপর পৌঁছানোর মতো বাড়তি কোনো স্তর এটা নয়; এ হলো এমন মানুষের গুণ, যার নামাজ, দান আর দৃঢ় বিশ্বাস একসূত্রে গাঁথা। কুরতুবী আরও জানান, এ শব্দগুলো নিয়ে তিনি আগেই সূরা বাকারায় আলোচনা করেছেন, যেখানে প্রায় একই কথা প্রথম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Held to Its Limits",
          "bn": "সীমার ভেতরে নামাজ"
        },
        "p": [
          {
            "en": "The verb for prayer here is yuqīmūna, from a root meaning to make something stand straight. The Qurʾān does not say they pray; it says they establish prayer, hold it upright. At-Tabari reads it as establishing the obligatory prayer within its limits, and Ibn Kathir expands the thought: its limits and its times, together with the regular and occasional voluntary prayers that cluster around it. Al-Muyassar puts it plainly, that they perform it complete, in its proper times. The word has been unfolded at length elsewhere in this collection, at 29:45; here it is enough to notice that it asks for more than the motions.",
            "bn": "এখানে নামাজের জন্য যে ক্রিয়া এসেছে, তা ইউকীমূনা। এর ধাতুর অর্থ কোনো কিছুকে সোজা করে দাঁড় করানো। কুরআন বলছে না যে তারা নামাজ পড়ে; বলছে, তারা নামাজ কায়েম করে, সোজা করে দাঁড় করিয়ে রাখে। তাবারীর ব্যাখ্যায় এর মানে ফরজ নামাজকে তার সীমার ভেতরে কায়েম করা। ইবনে কাসীর কথাটা আরও খুলে বলেন: নামাজের সীমা আর সময় মেনে চলা, সেই সঙ্গে তাকে ঘিরে থাকা নিয়মিত ও মাঝেমধ্যের নফল নামাজও। মুয়াসসার সোজা ভাষায় বলেন, তারা নামাজ পুরোপুরি আদায় করে, ঠিক সময়ে। এই সংকলনে ২৯:৪৫ আয়াতে শব্দটি নিয়ে বিস্তারিত আলোচনা আছে। এখানে শুধু এটুকু খেয়াল করলেই চলে: কায়েম করা মানে কেবল ওঠাবসার চেয়ে বেশি কিছু।"
          },
          {
            "en": "To establish a thing is to set it up so it stands on its own and does not fall the moment you walk away. A prayer established is woven into the day at its fixed hours, performed in its proper form, and not dropped when life grows busy. At-Tabari's phrase, within its limits, guards both ends: not less than the prayer requires, and not a private invention beyond it. The doer of good is not the person who prays when the mood takes him, but the person whose prayer stands whether the mood is there or not.",
            "bn": "কোনো কিছু কায়েম করা মানে এমনভাবে দাঁড় করানো যে তা নিজের পায়ে দাঁড়িয়ে থাকে, আপনি সরে গেলেই পড়ে যায় না। কায়েম করা নামাজ দিনের ভেতরে গাঁথা থাকে তার নির্দিষ্ট সময়ে, আদায় হয় সঠিক আকারে, জীবন ব্যস্ত হলেও ফেলে রাখা হয় না। তাবারীর কথা, তার সীমার ভেতরে, দুই দিকই পাহারা দেয়: নামাজ যতটুকু চায় তার কম নয়, আবার তার বাইরে নিজের বানানো কিছুও নয়। সৎকর্মশীল সেই লোক নয় যে মন চাইলে নামাজ পড়ে, বরং সেই লোক যার নামাজ দাঁড়িয়ে থাকে মন থাকুক বা না থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth Handed Over",
          "bn": "হাত থেকে বেরোনো সম্পদ"
        },
        "p": [
          {
            "en": "Zakāh is the second stroke, and it moves the worship from the body to the wallet. At-Tabari describes it as the portion Allah has made obligatory in people's wealth, given to those He appointed to receive it. Ibn Kathir names the recipients, the deserving, and adds a further mark of these people: they join the ties of kinship, reaching their relatives alongside the poor. Giving, in his reading, is not a transaction closed at the mosque door but a disposition that reaches outward into the whole web of a person's relations.",
            "bn": "যাকাত দ্বিতীয় আঁচড়। এখানে ইবাদত শরীর থেকে সরে আসে পকেটে। তাবারী বলেন, এ হলো মানুষের সম্পদে আল্লাহর ফরজ করে দেওয়া অংশ, যা তিনি যাদের প্রাপ্য করেছেন তাদের হাতে পৌঁছে দিতে হয়। ইবনে কাসীর প্রাপকদের পরিচয় দেন: তারা হকদার। সেই সঙ্গে এই মানুষদের আরেকটি চিহ্নও তিনি উল্লেখ করেন: তারা আত্মীয়তার সম্পর্ক রক্ষা করে, অভাবীদের পাশাপাশি নিজের আত্মীয়স্বজনের কাছেও পৌঁছায়। তাঁর ব্যাখ্যায় দান এমন কোনো লেনদেন নয়, যা মসজিদের দরজায় চুকে যায়। এ এক স্বভাব, যা মানুষের সব সম্পর্কের ভেতর ছড়িয়ে পড়ে।"
          },
          {
            "en": "As-Saʿdī reads the deeper work the gift does. Zakāh, he says, purifies whoever gives it from mean and grasping traits, and at once benefits his Muslim brother and meets his need. In the act, a servant shows that he loves Allah more than he loves his money, for he takes out of his wealth the thing he is fond of in favour of what he is fonder of still, the pleasure of his Lord. The word zakāh itself carries this sense of purifying and of growth; what leaves the hand cleans the heart.",
            "bn": "দান ভেতরে ভেতরে কী কাজ করে, সাদী তা দেখান। তাঁর কথায়, যাকাত দাতাকে কৃপণতা আর লোভী স্বভাব থেকে পাক করে, আবার একই সঙ্গে তার মুসলিম ভাইয়ের উপকার করে, তার অভাব মেটায়। এই আমলের মধ্য দিয়ে বান্দা দেখিয়ে দেয় যে সে টাকার চেয়ে আল্লাহকে বেশি ভালোবাসে। কারণ নিজের প্রিয় সম্পদ সে বের করে দেয় তার চেয়েও প্রিয় একটা কিছুর জন্য, আর তা হলো রবের সন্তুষ্টি। যাকাত শব্দের মধ্যেই আছে পবিত্র করা আর বেড়ে ওঠার অর্থ: হাত থেকে যা বেরিয়ে যায়, তা অন্তরকে পরিষ্কার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoined in Makkah",
          "bn": "হুকুম এসেছিল মক্কাতেই"
        },
        "p": [
          {
            "en": "There is a historical surprise folded into this verse. Sūrat Luqmān is Makkan, revealed before the migration to Madīnah, and yet it commands zakāh. Maʿārif al-Qurʾān draws the lesson out: the original injunction to give zakāh had already come down in Makkah, well before the Hijra. What belongs to the second year after the Hijra is not the command itself but its administration, the fixing of the thresholds, the set amounts, and the collection and disbursement organised by the Islamic state. The duty to give preceded the machinery for measuring it.",
            "bn": "এই আয়াতের ভেতরে ইতিহাসের একটা চমক লুকিয়ে আছে। সূরা লুকমান মক্কী সূরা, মদীনায় হিজরতের আগে নাজিল হয়েছে। অথচ এতে যাকাতের হুকুম আছে। মাআরিফুল কুরআন এখান থেকে শিক্ষাটা বের করে আনে: যাকাত দেওয়ার মূল হুকুম মক্কাতেই নাজিল হয়েছিল, হিজরতের অনেক আগে। হিজরতের দ্বিতীয় বছরে যা এসেছে, তা হুকুম নয়, তার ব্যবস্থাপনা: নিসাব ঠিক করা, কত দিতে হবে তা নির্ধারণ করা, আর ইসলামি রাষ্ট্রের হাতে আদায় ও বণ্টনের গোছানো ব্যবস্থা। মাপজোখের ব্যবস্থা আসার আগেই দেওয়ার দায়িত্ব এসে গিয়েছিল।"
          },
          {
            "en": "The commentary finds the same conclusion in Ibn Kathir, who noted that al-Muzzammil, another early Makkan sūrah, likewise pairs establishing prayer with giving zakāh (73:20). From this Maʿārif draws a quiet rule: the way the Qurʾān sets prayer and zakāh side by side, again and again, mirrors the way their obligations took hold side by side. The bodily worship and the worship of wealth were never meant to travel apart; where the verses place them together, the believer's practice is to keep them together too.",
            "bn": "একই সিদ্ধান্ত মাআরিফ ইবনে কাসীরের কথাতেও খুঁজে পায়। ইবনে কাসীর লক্ষ করেছেন, সূরা মুযযাম্মিলও শুরুর দিকের আরেকটি মক্কী সূরা, আর সেখানেও নামাজ কায়েমের পাশে যাকাত দেওয়ার কথা জোড়া হয়ে এসেছে (৭৩:২০)। এ থেকে মাআরিফ চুপচাপ একটা নিয়ম বের করে: কুরআন যেমন বারবার নামাজ আর যাকাতকে পাশাপাশি রাখে, তেমনি এ দুটির ফরজ হওয়াও এসেছে পাশাপাশি। শরীরের ইবাদত আর সম্পদের ইবাদত কখনো আলাদা পথে চলার জন্য নয়। আয়াত যেখানে দুটিকে একসঙ্গে রেখেছে, মুমিনও তার আমলে দুটিকে একসঙ্গে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Root of Both",
          "bn": "দুটোর গোড়া"
        },
        "p": [
          {
            "en": "Now the third stroke, and the commentators treat it as the first in rank. As-Saʿdī opens his comment by saying the muḥsinīn are described first with complete knowledge, which is the yaqīn that compels action and the fear of Allah's punishment, so that they abandon His disobedience. Only then does he turn to their deeds. In his reading, certainty is not merely an item beside prayer and zakāh; it is the ground they grow from. He singles out the two deeds as excellent precisely because a sure heart stands behind them, and he calls that certainty the knowledge that necessitates the act.",
            "bn": "এবার তৃতীয় আঁচড়, আর তাফসীরকারেরা মর্যাদায় একেই প্রথম ধরেন। সাদী তাঁর আলোচনা শুরু করেন এভাবে: সৎকর্মশীলদের প্রথম পরিচয় পূর্ণ জ্ঞান। সেই জ্ঞান হলো এমন ইয়াকীন, যা মানুষকে আমলে টেনে নেয় আর আল্লাহর শাস্তির ভয় জাগায়; ফলে তারা তাঁর নাফরমানি ছেড়ে দেয়। এরপরই তিনি তাদের আমলের কথায় আসেন। তাঁর ব্যাখ্যায় দৃঢ় বিশ্বাস নামাজ আর যাকাতের পাশে আরেকটা জিনিস মাত্র নয়; এ হলো সেই মাটি, যেখান থেকে ওই দুটি আমল গজিয়ে ওঠে। দুটি আমলকে তিনি উৎকৃষ্ট বলেন ঠিক এ কারণেই যে এদের পেছনে আছে এক নিশ্চিত অন্তর। সেই দৃঢ় বিশ্বাসকে তিনি বলেন এমন জ্ঞান, যা আমলকে অনিবার্য করে তোলে।"
          },
          {
            "en": "What is this certainty certain of? At-Tabari answers from the words themselves: they establish prayer and give zakāh while being certain of Allah's recompense and reward in the Hereafter for whoever does so. Al-Muyassar sharpens it to the resurrection and the reckoning that follows. The Arabic word is yaqīn, and it names the highest grade of belief, knowledge so settled that no doubt disturbs it. It is a different thing from ẓann, mere supposition or likely guess. The muḥsin does not hope the Hereafter may be real; he knows it, the way he knows the ground he stands on.",
            "bn": "এই দৃঢ় বিশ্বাস কোন বিষয়ে? তাবারী জবাব দেন আয়াতের শব্দ থেকেই: তারা নামাজ কায়েম করে, যাকাত দেয়, আর মনে দৃঢ় বিশ্বাস রাখে যে যারা এমন করে, আখেরাতে আল্লাহ তাদের প্রতিদান ও পুরস্কার দেবেন। মুয়াসসার কথাটা আরও নির্দিষ্ট করে বলেন: পুনরুত্থান আর তার পরের হিসাব। আরবি শব্দটি ইয়াকীন। এ হলো বিশ্বাসের সবচেয়ে উঁচু স্তর, এমন পাকা জ্ঞান যাকে কোনো সন্দেহ নাড়াতে পারে না। যান্ন, অর্থাৎ ধারণা বা আন্দাজ, এর থেকে একেবারে আলাদা জিনিস। সৎকর্মশীল এমন আশা করে না যে আখেরাত হয়তো সত্যি; সে জানে, যেমন জানে পায়ের নিচে মাটি আছে।"
          },
          {
            "en": "The verse even builds the certainty into its shape. Where it could have said and they are certain of the Hereafter, it says, and they, of the Hereafter, they are certain, repeating the word they as if to press the point home. The doubling throws the whole weight onto these people and their conviction. It is a small grammatical emphasis with a large meaning: among all that can be said of the doers of good, the thing the verse will not let you miss is how sure they are of what is coming.",
            "bn": "আয়াত দৃঢ় বিশ্বাসটাকে তার গঠনের মধ্যেও বসিয়ে দিয়েছে। সহজভাবে বলা যেত, আর তারা আখেরাতে দৃঢ় বিশ্বাস রাখে। কিন্তু আয়াত বলে, আর তারা, আখেরাতের ব্যাপারে তারাই দৃঢ় বিশ্বাসী। 'তারা' শব্দটি দুবার এসে কথাটাকে আরও জোরালো করে। এতে পুরো ভার গিয়ে পড়ে এই মানুষদের ওপর, তাদের বিশ্বাসের দৃঢ়তার ওপর। ব্যাকরণের ছোট্ট একটা জোর, কিন্তু অর্থ বড়: সৎকর্মশীলদের সম্পর্কে যত কথাই বলা যাক, আয়াত যেটা কিছুতেই আপনার চোখ এড়াতে দেবে না, তা হলো সামনে যা আসছে সে ব্যাপারে তারা কতটা নিশ্চিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Gabriel's Three Questions",
          "bn": "জিবরীলের তিন প্রশ্ন"
        },
        "p": [
          {
            "en": "A single hadith gathers all three marks into a single scene, and it is sound, recorded by al-Bukhārī (no. 50). The Prophet ﷺ was sitting among people when a stranger came and questioned him. What is faith? To believe in Allah, His angels, the meeting with Him, His messengers, and to believe in the Resurrection. What is Islam? To worship Allah alone, to establish the prayer, to pay the obligatory zakāh, and to fast Ramadan. What is iḥsān? To worship Allah as though you see Him, for though you do not see Him, He sees you.",
            "bn": "একটিমাত্র হাদিস তিনটি চিহ্নকেই এক দৃশ্যে জড়ো করেছে। হাদিসটি সহীহ, বুখারি বর্ণনা করেছেন (নং ৫০)। নবী ﷺ লোকজনের মাঝে বসে ছিলেন, এমন সময় এক অচেনা লোক এসে তাঁকে প্রশ্ন করলেন। ঈমান কী? আল্লাহ, তাঁর ফেরেশতা, তাঁর সাক্ষাৎ আর তাঁর রাসূলদের প্রতি বিশ্বাস রাখা, আর পুনরুত্থানে বিশ্বাস রাখা। ইসলাম কী? এক আল্লাহর ইবাদত করা, নামাজ কায়েম করা, ফরজ যাকাত আদায় করা আর রমজানের রোজা রাখা। ইহসান কী? আল্লাহর ইবাদত এমনভাবে করা যেন তুমি তাঁকে দেখছ; কারণ তুমি তাঁকে না দেখলেও তিনি তোমাকে দেখছেন।"
          },
          {
            "en": "Line up that answer with our verse. Islam, as the Prophet ﷺ defined it, is built on establishing prayer and paying zakāh, the two visible strokes of 31:4. Faith includes believing in the Resurrection, which is the yaqīn of the Hereafter, the third stroke. And iḥsān, the very quality the sūrah opened by praising in the muḥsinīn (31:3), is defined here as worship lived under the gaze of a God you are sure is watching. The hadith is, in effect, the verse unfolded into a conversation.",
            "bn": "এবার এই জবাবগুলো আমাদের আয়াতের পাশে রেখে দেখুন। নবী ﷺ ইসলামের যে পরিচয় দিলেন, তার ভিত্তি নামাজ কায়েম আর যাকাত আদায়, অর্থাৎ ৩১:৪-এর চোখে দেখা দুটি আঁচড়। ঈমানের মধ্যে আছে পুনরুত্থানে বিশ্বাস, আর সেটাই আখেরাতের ইয়াকীন, তৃতীয় আঁচড়। আর ইহসান, সূরার শুরুতে সৎকর্মশীলদের যে গুণের প্রশংসা করা হয়েছিল (৩১:৩), হাদিসে তার মানে দাঁড়াল: এমনভাবে ইবাদত করা যেন আল্লাহ দেখছেন, আর বান্দা সে ব্যাপারে নিশ্চিত। আসলে হাদিসটি যেন আয়াতটিকেই একটা কথোপকথনে খুলে দিয়েছে।"
          },
          {
            "en": "Then comes the detail that ties the knot. After the stranger left, the Prophet ﷺ said he was Gabriel, come to teach the people their religion, and he sealed the lesson by reciting a verse, with Allah is the knowledge of the Hour (31:34), from this very sūrah of Luqmān. The conversation that defines iḥsān ends on a line from the sūrah whose opening defines the muḥsin. Faith, Islam and excellence, and beneath them all the certainty of the Hour, meet in a single teaching, inside a single chapter.",
            "bn": "এরপর আসে সেই খুঁটিনাটি, যা সবকিছুকে এক সুতোয় বেঁধে দেয়। অচেনা লোকটি চলে যাওয়ার পর নবী ﷺ জানালেন, তিনি ছিলেন জিবরীল (আঃ), মানুষকে তাদের দ্বীন শেখাতে এসেছিলেন। আর একটি আয়াত তিলাওয়াত করে তিনি শিক্ষাটা শেষ করলেন: নিশ্চয় কিয়ামতের জ্ঞান আল্লাহরই কাছে (৩১:৩৪)। আয়াতটি এই সূরা লুকমানেরই। যে কথোপকথন ইহসানের মানে বুঝিয়ে দেয়, তা শেষ হলো সেই সূরার একটি আয়াতে, যে সূরা শুরুতেই সৎকর্মশীলের পরিচয় দিয়েছে। ঈমান, ইসলাম আর ইহসান, আর এ সবের তলায় কিয়ামতের দৃঢ় বিশ্বাস: সব মিলে গেল একটি শিক্ষায়, একটি সূরার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Certainty Shows",
          "bn": "নিশ্চয়তা যখন দেখা দেয়"
        },
        "p": [
          {
            "en": "Put the three together and a pattern appears. The outward acts are what a watcher sees, but the certainty is what keeps them from going hollow. Ibn Kathir notes it in the doers of good: they sought Allah's reward for their deeds and did not perform them for show, wanting neither reward nor thanks from people. A prayer offered to be seen, a gift given for a name, is an outward stroke with no inward root. What makes the act the act of a muḥsin is the sure heart underneath, answering to a Lord it does not doubt.",
            "bn": "তিনটিকে একসঙ্গে রাখলে একটা ধরন চোখে পড়ে। বাইরের আমল মানুষ দেখতে পায়, কিন্তু ভেতরের দৃঢ় বিশ্বাসই সেগুলোকে ফাঁপা হয়ে যেতে দেয় না। ইবনে কাসীর সৎকর্মশীলদের মধ্যে এ কথাটাই লক্ষ করেন: তারা নিজেদের আমলের জন্য আল্লাহর কাছে প্রতিদান চেয়েছে, লোক দেখানোর জন্য করেনি; মানুষের কাছে কোনো বিনিময় বা কৃতজ্ঞতা চায়নি। লোক দেখানো নামাজ, নাম কেনার জন্য দেওয়া দান হলো বাইরের এমন আঁচড়, যার ভেতরে কোনো শিকড় নেই। আমলকে সৎকর্মশীলের আমল বানায় ভেতরের সেই নিশ্চিত অন্তর, যে এমন এক রবের কাছে জবাব দেয়, যাঁকে নিয়ে তার মনে কোনো সন্দেহ নেই।"
          },
          {
            "en": "That is the quiet challenge the verse hands the reader. It is not hard to keep a prayer going, or to give, for a season, on habit or on the eyes of others. The question is whether the certainty is there underneath, strong enough to hold the acts up when habit fades and the eyes of others turn away. Grow sure of the Hereafter, as these doers of good were sure, and prayer and zakāh follow and last. Let the certainty thin, and the finest outward practice is a portrait with nothing behind the eyes.",
            "bn": "আয়াতটি পাঠকের সামনে নিঃশব্দে এই চ্যালেঞ্জটাই রাখে। অভ্যাসের জোরে বা মানুষের চোখের সামনে কিছুদিন নামাজ চালিয়ে যাওয়া, কিংবা দান করা, কঠিন কিছু নয়। আসল প্রশ্ন হলো, ভেতরে সেই দৃঢ় বিশ্বাস আছে কি না। অভ্যাস ফিকে হয়ে গেলে, মানুষের চোখ অন্যদিকে ফিরে গেলেও কি সেই বিশ্বাস আমলগুলোকে ধরে রাখতে পারবে? এই সৎকর্মশীলেরা যেমন আখেরাতের ব্যাপারে নিশ্চিত ছিল, আপনিও তেমন নিশ্চিত হয়ে উঠুন; তাহলে নামাজ আর যাকাত আপনাআপনি আসবে, টিকেও থাকবে। আর বিশ্বাস যদি দুর্বল হতে থাকে, তাহলে বাইরের সবচেয়ে সুন্দর আমলও হয়ে যায় এমন এক ছবি, যার চোখের পেছনে কিছুই নেই।"
          }
        ]
      }
    ]
  },
  "31:6": {
    "sections": [
      {
        "h": {
          "en": "The Best Speech and Its Rival",
          "bn": "সেরা বাণীর পাশে আরেক কথা"
        },
        "p": [
          {
            "en": "Wa-mina n-nasi man yashtari lahwa l-hadith: and among the people is one who buys the amusement of speech. The surah has just described the doers of good, for whom the wise Book is guidance and mercy (31:3), and the reflection on 31:4 looks at their prayer, their giving and their certainty. Now comes a second portrait. Here is someone with the same Book within hearing, who goes looking for other words. As-Sa'di calls him deprived and left without help before he even explains what the man buys.",
            "bn": "ওয়া মিনান নাসি মাই ইয়াশতারী লাহওয়াল হাদীস: মানুষের মধ্যে এমন লোকও আছে, যে মন ভোলানো কথা কেনে। সূরাটি একটু আগেই সৎকর্মশীলদের কথা বলেছে, যাদের জন্য হিকমতভরা কিতাব হিদায়াত ও রহমত (৩১:৩)। তাদের নামাজ, দান ও দৃঢ় বিশ্বাসের কথা আছে ৩১:৪ আয়াতের আলোচনায়। এবার আসছে দ্বিতীয় ছবি। একই কিতাব এ লোকেরও কানের নাগালে, অথচ সে খুঁজতে বেরোয় অন্য কথা। সে কী কেনে তা ব্যাখ্যা করার আগেই সা'দী তাকে বলেন বঞ্চিত ও সাহায্যহারা।"
          },
          {
            "en": "Ibn Kathir reads the two portraits as a contrast. The happy are guided by the Book of Allah and benefit from hearing it, and he quotes 39:23, which calls the Qur'an ahsan al-hadith, the best speech. The wretched turn away from that benefit and give their ears to instruments and singing. The word hadith, speech, stands in both verses, once with best and once with amusement. As-Sa'di puts the exchange in a single line: this kind of person buys the amusement of speech in place of the guidance of speech.",
            "bn": "ইবন কাসীর ছবি দুটিকে মুখোমুখি রেখে পড়েন। সৌভাগ্যবানরা আল্লাহর কিতাব থেকে পথ পায়, তা শুনে উপকৃত হয়। এখানে তিনি ৩৯:২৩ আয়াত আনেন, যেখানে কুরআনকে বলা হয়েছে আহসানাল হাদীস, সবচেয়ে সুন্দর বাণী। দুর্ভাগারা সেই উপকার থেকে মুখ ফেরায়, কান পাতে বাদ্যযন্ত্র আর গানে। হাদীস মানে কথা, শব্দটি দুই আয়াতেই আছে। এক জায়গায় তার সঙ্গে ‘সবচেয়ে সুন্দর’, আরেক জায়গায় ‘মন ভোলানো’। সা'দী অদলবদলটা এক বাক্যে বলেন: এ ধরনের মানুষ কথার হিদায়াত ছেড়ে কথার তামাশা কেনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid in Coin or in Liking",
          "bn": "দাম টাকায়, নাকি ভালো লাগায়"
        },
        "p": [
          {
            "en": "Yashtari means he buys. At-Tabari records two explanations of it. For some, this is buying in the ordinary sense, with a price. For others it means choosing the amusement of speech and liking it. Qatada says so with an oath: by Allah, he may not spend any money on it, but his buying it is his liking it. Matar says the same more briefly. At-Tabari himself prefers the first view, because a purchase with a price is the more apparent of the two meanings.",
            "bn": "ইয়াশতারী মানে সে কেনে। তাবারী এর দুটি ব্যাখ্যা তুলে ধরেন। কারও মতে এ হলো সাধারণ অর্থের কেনা, দাম দিয়ে। অন্যদের মতে এর অর্থ মন ভোলানো কথা বেছে নেওয়া আর পছন্দ করা। কাতাদা কসম করে বলেন: আল্লাহর কসম, হয়তো সে এতে কোনো টাকাই খরচ করে না, তার পছন্দ করাটাই তার কেনা। মাতার একই কথা আরও ছোট করে বলেন। তাবারী নিজে প্রথম মতটিকে এগিয়ে রাখেন, কারণ দুই অর্থের মধ্যে দাম দিয়ে কেনাটাই বেশি স্পষ্ট।"
          },
          {
            "en": "Al-Qurtubi records a group who take the buying here as borrowed language. He quotes Ibn 'Atiyya, who compares it with 2:16, where people buy error with guidance: they take the one in exchange for the other and choose it. As-Sa'di brings the two senses together. The man chooses this talk and wants it, he says, with the wanting of someone who pays the price of a thing. Qatada names the loss: it is error enough for a person to choose false talk over true talk, and what harms over what benefits.",
            "bn": "কুরতুবী একদলের মত আনেন, যাঁদের কাছে এখানে কেনা শব্দটি রূপক। তিনি ইবন আতিয়্যার কথা তুলে ধরেন, যিনি একে মেলান ২:১৬ আয়াতের সঙ্গে। সেখানে মানুষ হিদায়াতের বদলে গোমরাহি কেনে, মানে একটা দিয়ে আরেকটা নেয় আর সেটাকেই বেছে নেয়। সা'দী দুই অর্থকে এক জায়গায় আনেন। তিনি বলেন, লোকটা এ কথা বেছে নেয় আর তা চায় সেই মানুষের আগ্রহে, যে কোনো জিনিসের দাম দেয়। ক্ষতিটা কোথায়, কাতাদা বলে দেন: সত্য কথার উপর মিথ্যা কথাকে, আর উপকারের উপর ক্ষতিকে বেছে নেওয়াই একজন মানুষের গোমরাহির জন্য যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Singing, Said Under Oath",
          "bn": "কসম করে বলা: গান"
        },
        "p": [
          {
            "en": "What, then, is lahw al-hadith? The commentators hand down several answers, and the first is singing. At-Tabari relates from Abu s-Sahba' al-Bakri that 'Abdullah ibn Mas'ud (RA) was asked about this verse and said: singing, by the One besides whom there is no god. He repeated it three times. At-Tabari relates it also from Ibn 'Abbas (RA), in some reports as singing and things like it, from Jabir (RA) as singing and listening to it, and from 'Ikrima. Ibn Kathir's list adds Sa'id ibn Jubayr, Makhul and others.",
            "bn": "তাহলে লাহওয়াল হাদীস কী? তাফসীরকারেরা কয়েকটি উত্তর পৌঁছে দিয়েছেন, প্রথমটি গান। তাবারী আবুস সাহবা আল-বাকরীর সূত্রে বর্ণনা করেন, আবদুল্লাহ ইবন মাসউদ (রাঃ)-কে এ আয়াত সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: গান, সেই সত্তার কসম যিনি ছাড়া কোনো ইলাহ নেই। কথাটা তিনি তিনবার বলেন। তাবারী একই মত আনেন ইবন আব্বাস (রাঃ) থেকে, কোনো কোনো বর্ণনায় ‘গান ও এ জাতীয় জিনিস’ শব্দে। জাবির (রাঃ) থেকে আনেন ‘গান ও তা শোনা’, আর আনেন ইকরিমা থেকে। ইবন কাসীরের তালিকায় আরও আছেন সাঈদ ইবন জুবাইর, মাকহুল ও অন্যরা।"
          },
          {
            "en": "Mujahid stands here too, though some of his reports reach wider: singing, listening to it, and every amusement. Ibn Kathir has from al-Hasan al-Basri that the verse came down about singing and wind instruments. Al-Qurtubi calls this answer the best of what has been said on the verse, citing a narration raised to the Prophet ﷺ and the words of Companions and Successors. He then goes on at length into legal rulings on singing, and Ma'arif al-Qur'an does likewise with games and music. Such rulings belong to the books of law and to scholars. This article gives none, and it takes no side among the answers.",
            "bn": "মুজাহিদও এ দলে আছেন, তবে তাঁর কোনো কোনো বর্ণনা আরও ছড়ানো: গান, তা শোনা, আর সব রকম তামাশা। ইবন কাসীর হাসান বসরী থেকে আনেন, আয়াতটি নাযিল হয়েছে গান ও বাঁশি-জাতীয় বাদ্য নিয়ে। কুরতুবীর মতে এ আয়াত নিয়ে যা বলা হয়েছে, তার মধ্যে এ উত্তরই সেরা। দলিল হিসেবে তিনি আনেন নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা, আর সাহাবী ও তাবেয়ীদের কথা। এরপর তিনি গানের শরয়ি বিধান নিয়ে লম্বা আলোচনা করেন। মাআরিফুল কুরআনও খেলাধুলা ও সঙ্গীত নিয়ে তেমন আলোচনা করে। সেসব বিধানের জায়গা ফিকহের কিতাব, আর তা বলার লোক আলিমগণ। এ লেখা কোনো বিধান দেয় না, উত্তরগুলোর কোনো পক্ষও নেয় না।"
          },
          {
            "en": "The narration al-Qurtubi cites, which several of these commentaries carry, comes from Abu Umama (RA) and connects the verse with singing women. At-Tirmidhi records it twice. At 3195 he calls it gharib and says that 'Ali ibn Yazid, a narrator in its chain, is held to be weak; at 1282 he notes that some scholars have weakened him. So it is only mentioned here, and nothing in this article is built on it. Of the narrations on this verse raised to the Prophet ﷺ, this article quotes none.",
            "bn": "কুরতুবীর আনা সেই বর্ণনাটি আবু উমামা (রাঃ) থেকে, এসব তাফসীরের কয়েকটিতেই তা আছে। তাতে আয়াতটিকে গায়িকা নারীদের সঙ্গে যুক্ত করা হয়েছে। তিরমিযী এটি দুবার এনেছেন। ৩১৯৫ নম্বরে তিনি একে গরীব বলেন, আর জানান যে এর এক বর্ণনাকারী আলী ইবন ইয়াযীদকে দুর্বল ধরা হয়। ১২৮২ নম্বরেও তিনি জানান, কিছু আলিম তাঁকে দুর্বল বলেছেন। তাই এখানে শুধু উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হয়নি। এ আয়াত নিয়ে নবী ﷺ পর্যন্ত পৌঁছানো কোনো বর্ণনাই এ লেখায় উদ্ধৃত হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Tales, a Drum, or Shirk",
          "bn": "কাহিনি, ঢোল, নাকি শিরক"
        },
        "p": [
          {
            "en": "A second answer is talk itself. Al-Qurtubi says some took the phrase as the stories with which people of falsehood and play amuse themselves. Another group, he says, held that the verse came down about the talk of Quraysh, who made the matter of Islam a diversion and waded into falsehood. A third answer is narrow: at-Tabari has from Mujahid, through Ibn Jurayj, that the amusement is the drum. A fourth concerns belief itself. Ad-Dahhak says it means shirk, associating partners with Allah, and al-Qurtubi reports from al-Hasan that it is disbelief and shirk.",
            "bn": "দ্বিতীয় উত্তর হলো কথাবার্তাই। কুরতুবী বলেন, কেউ কেউ এর অর্থ করেছেন সেসব গল্প, যা নিয়ে বাতিল আর খেলতামাশার লোকেরা মেতে থাকে। আরেক দলের মতে আয়াতটি নাযিল হয়েছে কুরাইশের কথাবার্তা নিয়ে, যারা ইসলামের বিষয়কে মজার খোরাক বানিয়েছিল আর বাতিলে ডুবে থাকত। তৃতীয় উত্তরটি ছোট গণ্ডির: তাবারী ইবন জুরাইজের সূত্রে মুজাহিদ থেকে আনেন, এ তামাশা হলো ঢোল। চতুর্থটি খোদ বিশ্বাস নিয়ে। দাহহাক বলেন, এর অর্থ শিরক, আল্লাহর সঙ্গে কাউকে শরীক করা। কুরতুবীও হাসান থেকে বর্ণনা করেন, এ হলো কুফর ও শিরক।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, reads the verse in the light of 31:7, where the man turns away in pride as if he had not heard. These are people of disbelief, he says, and the people of Islam are not like that. Some were telling the believers that the verse was about them, and he answers that it is not so. For him the phrase means the false talk those disbelievers used to babble in. His answer is worth remembering, because such a verse is easily aimed at a neighbour.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ আয়াতটি পড়েন ৩১:৭ আয়াতের আলোয়, যেখানে লোকটা অহংকারে মুখ ফিরিয়ে নেয়, যেন শোনেইনি। তিনি বলেন, এরা কুফরের লোক, ইসলামের অনুসারীরা এমন নয়। কেউ কেউ মুমিনদের বলত, আয়াতটা তোমাদের নিয়েই। তাঁর জবাব: ব্যাপারটা তা নয়। তাঁর কাছে এ কথার অর্থ সেই বাতিল কথাবার্তা, যা নিয়ে ওই কাফেররা বকবক করত। জবাবটা মনে রাখার মতো, কারণ এমন আয়াত সহজেই পাশের মানুষটার দিকে তাক করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Left as Wide as It Stands",
          "bn": "যত ব্যাপক, তত ব্যাপকই থাক"
        },
        "p": [
          {
            "en": "Having set out the answers, at-Tabari does not choose one against the rest. What is right, he says, is that the phrase means all talk that distracts from the path of Allah, of the kind that Allah or His Messenger forbade people to listen to. His reason is the wording. Allah spoke generally when He said lahw al-hadith and did not mark off one part from another, so it stays general until something shows it to be particular. Singing and shirk, he adds, are both part of it.",
            "bn": "উত্তরগুলো সাজিয়ে তাবারী একটাকে বাকিগুলোর বিপরীতে বেছে নেন না। তাঁর মতে সঠিক কথা এই: এখানে উদ্দেশ্য আল্লাহর পথ থেকে ভুলিয়ে রাখা সব কথা, যা শুনতে আল্লাহ বা তাঁর রাসূল নিষেধ করেছেন। তাঁর যুক্তি আয়াতের শব্দ। আল্লাহ ‘লাহওয়াল হাদীস’ বলেছেন ব্যাপকভাবে, কোনো অংশকে আলাদা করেননি। তাই নির্দিষ্ট হওয়ার প্রমাণ না আসা পর্যন্ত কথাটা ব্যাপকই থাকবে। তিনি যোগ করেন, গান আর শিরক দুটোই এর ভেতরে পড়ে।"
          },
          {
            "en": "Others define it by its effect as well. Al-Muyassar says it is everything that distracts from obeying Allah and bars from what pleases Him. As-Sa'di speaks of talk that distracts hearts and keeps them from the noblest thing they could seek. His list runs from words that make disbelief and sin attractive, through false argument against the truth, backbiting, tale-bearing, lies and insults, to singing and instruments, and to chatter of no use in religion or in worldly life. Ma'arif ascribes the general sense to most Companions, Successors and commentators, and counts music within it.",
            "bn": "অন্যরাও ফল দেখে এর পরিচয় দেন। মুয়াসসার বলে, যা কিছু আল্লাহর আনুগত্য থেকে ভুলিয়ে রাখে আর তাঁর সন্তুষ্টি থেকে আটকায়, তার সবই এটা। সা'দী বলেন সেই কথার কথা, যা অন্তরকে ভুলিয়ে রাখে আর তার সবচেয়ে মহৎ চাওয়া থেকে দূরে সরায়। তাঁর তালিকা লম্বা: কুফর ও গুনাহকে লোভনীয় করে তোলা কথা, সত্যের বিরুদ্ধে মিথ্যা তর্ক, গীবত, চোগলখুরি, মিথ্যা, গালিগালাজ, গান ও বাদ্য, আর দ্বীন-দুনিয়া কোথাও কাজে না লাগা গালগল্প। মাআরিফের মতে অধিকাংশ সাহাবী, তাবেয়ী ও তাফসীরকার এই ব্যাপক অর্থই নিয়েছেন, সঙ্গীতও এর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Trader With Other Stories",
          "bn": "অন্য গল্পের সওদাগর"
        },
        "p": [
          {
            "en": "Some reports put a man behind the verse. Al-Baghawi gives one from al-Kalbi and Muqatil. An-Nadr ibn al-Harith used to trade, and he would come to al-Hira, buy tales of the non-Arabs and tell them to Quraysh: Muhammad tells you of 'Ad and Thamud, and I tell you of Rustam, Isfandiyar and the Persian kings. They found his talk charming and left off listening to the Qur'an. The reflection on 31:7 tells how Ma'arif reports this, and the other report, of a singing slave woman. Al-Qurtubi brings in both with the words it is said.",
            "bn": "কিছু বর্ণনা আয়াতের পেছনে একজন মানুষকে দাঁড় করায়। বাগাভী কালবী ও মুকাতিল থেকে একটি আনেন। নাদর ইবনুল হারিস ব্যবসা করত। সে হীরায় গিয়ে অনারবদের কাহিনি কিনত, আর কুরাইশকে শোনাত: মুহাম্মাদ তোমাদের আদ ও সামূদের কথা বলে, আমি বলি রুস্তম, ইসফানদিয়ার আর পারস্যের রাজাদের কথা। তার গল্প তাদের মজার লাগত, কুরআন শোনা তারা ছেড়ে দিত। মাআরিফ এ বর্ণনা কীভাবে এনেছে, আর এক গায়িকা দাসীর অন্য বর্ণনাটি, দুটোই আছে ৩১:৭ আয়াতের আলোচনায়। কুরতুবী দুটোই আনেন ‘বলা হয়’ বলে।"
          },
          {
            "en": "At-Tabari's report from Ibn 'Abbas gives no name, only a man of Quraysh who bought a singing slave woman, and the verse says only someone among the people. So this needs saying plainly. The verse describes what this buyer did with speech and with the path of Allah. It licenses nothing against any living person or community: not against anyone said to share the man's family or tribe, not against Persians, not against singers, storytellers or traders, and not against a neighbour whose pastimes we dislike. Nobody may take it as a label to fix on someone else.",
            "bn": "তাবারীর আনা ইবন আব্বাসের বর্ণনায় কোনো নাম নেই, আছে শুধু কুরাইশের এক লোক, যে এক গায়িকা দাসী কিনেছিল। আর আয়াত বলে শুধু ‘মানুষের মধ্যে কেউ’। তাই কথাটা সোজাসুজি বলা দরকার। এই ক্রেতা কথা নিয়ে আর আল্লাহর পথ নিয়ে কী করেছিল, আয়াত তারই বর্ণনা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। লোকটির পরিবার বা গোত্রের বলে পরিচিত কারও বিরুদ্ধে নয়, পারস্যের মানুষের বিরুদ্ধে নয়, গায়ক, গল্পকার বা ব্যবসায়ীর বিরুদ্ধে নয়, এমনকি যে প্রতিবেশীর শখ আমাদের ভালো লাগে না, তার বিরুদ্ধেও নয়। একে তকমা বানিয়ে অন্যের গায়ে সেঁটে দেওয়ার অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "To Turn Others, or Himself",
          "bn": "অন্যকে সরাতে, নাকি নিজেকে"
        },
        "p": [
          {
            "en": "Li-yudilla 'an sabili llah: to lead astray from the path of Allah. At-Tabari explains that the buyer means to bar people from the religion of Allah and obedience to Him, and from what brings them near to Him, such as reciting the Qur'an and remembering Him. Al-Qurtubi mentions that al-Bukhari placed this verse in a chapter heading which says every amusement is vain when it occupies a person from obeying Allah. That condition, when it occupies, is taken from this very clause, al-Qurtubi says. Ma'arif likewise does not count as lahw the recreation that eases tiredness, stays within limits and leaves duties undisturbed.",
            "bn": "লিইউদিল্লা আন সাবীলিল্লাহ: আল্লাহর পথ থেকে বিপথে নেওয়ার জন্য। তাবারীর ব্যাখ্যায় ক্রেতার উদ্দেশ্য বাধা দেওয়া। আল্লাহর দ্বীন ও আনুগত্য থেকে, আর যা তাঁর কাছে নিয়ে যায়, যেমন কুরআন পড়া ও তাঁর জিকির, তা থেকে। কুরতুবী জানান, বুখারী এ আয়াতটি রেখেছেন একটি অধ্যায়ের শিরোনামে। সেখানে বলা হয়েছে, সব তামাশাই বাতিল, যখন তা মানুষকে আল্লাহর আনুগত্য থেকে সরিয়ে ব্যস্ত রাখে। কুরতুবী বলেন, ‘যখন ব্যস্ত রাখে’ শর্তটা নেওয়া হয়েছে আয়াতের ঠিক এই অংশ থেকেই। মাআরিফও এমন বিনোদনকে এ তামাশার (লাহও) মধ্যে গোনে না, যা ক্লান্তি দূর করে, সীমার ভেতরে থাকে আর জরুরি দায়িত্বে ব্যাঘাত ঘটায় না।"
          },
          {
            "en": "The verb is recited in two ways, as it is in 14:30. Most read li-yudilla, to lead others off the path, and al-Qurtubi remarks that whoever leads another astray has gone astray himself. The reciters Ibn Kathir and Abu 'Amr, among others, read li-yadilla, that he himself may stray. Ibn Kathir the commentator, a different man, explains the first as acting to oppose Islam and its people. With the second, he says, the clause may state the outcome, where the buying ends up, or give the reason within Allah's decree.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়, যেমন ১৪:৩০ আয়াতে। অধিকাংশ কারী পড়েন লিইউদিল্লা, অর্থাৎ অন্যকে পথ থেকে সরাতে। কুরতুবীর মন্তব্য, যে অন্যকে পথভ্রষ্ট করে, সে নিজেও পথভ্রষ্ট হয়েছে। কারী ইবন কাসীর, আবু আমর ও আরও কয়েকজন পড়েন লিইয়াদিল্লা, অর্থাৎ সে নিজেই পথ হারাবে। তাফসীরকার ইবন কাসীর আলাদা মানুষ। তিনি প্রথম পাঠের ব্যাখ্যা করেন, লোকটা এ কাজ করে ইসলাম ও মুসলিমদের বিরোধিতায়। দ্বিতীয় পাঠে তাঁর মতে এ অংশ পরিণাম জানাতে পারে, মানে কেনাকাটার শেষ কোথায়, কিংবা আল্লাহর ফয়সালার ভেতরের কারণ জানাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Price He Never Read",
          "bn": "যে দাম সে পড়েও দেখেনি"
        },
        "p": [
          {
            "en": "Bi-ghayri 'ilm: without knowledge. At-Tabari explains that the man bought the amusement of speech in ignorance of what it would bring him with Allah in the end, its burden and its sin. Al-Baghawi says simply that he does it out of ignorance. On this reading it is the buyer himself who does not know. He can say what the tale cost him in the market and how well it went down with his listeners. What he has not understood is the part of the price that falls due later.",
            "bn": "বিগাইরি ইলম: জ্ঞান ছাড়া। তাবারীর ব্যাখ্যায়, এ কেনার পরিণামে আল্লাহর কাছে তার জন্য কী বোঝা আর কী গুনাহ জমা হচ্ছে, লোকটা তা না জেনেই মন ভোলানো কথা কিনেছে। বাগাভী এক কথায় বলেন, সে এ কাজ করে অজ্ঞতা থেকে। এ পাঠে যে জানে না, সে হলো ক্রেতা নিজে। বাজারে গল্পটার দাম কত পড়েছে, শ্রোতারা কতটা মজা পেয়েছে, তা সে বলতে পারে। দামের যে অংশটা পরে দিতে হবে, শুধু সেটাই সে বোঝেনি।"
          },
          {
            "en": "As-Sa'di looks at the listener too. The man strayed first and then led others, since misleading grows out of being misled. He praises what is false, runs down the truth and mocks it, and so deceives someone without knowledge, who cannot tell what he is being handed. The words without knowledge also stand in 16:25, and the reflection there asks whose knowledge was missing. A general narration in Muslim (2674), which no commentary read here attaches to this verse, says that whoever calls to error carries a sin like that of those who follow. The reflection on 16:88 quotes it.",
            "bn": "সা'দী শ্রোতার দিকেও তাকান। লোকটা আগে নিজে পথ হারিয়েছে, তারপর অন্যকে সরিয়েছে, কারণ পথভ্রষ্ট করা আসে পথভ্রষ্ট হওয়া থেকেই। সে বাতিলের গুণ গায়, সত্যের দোষ ধরে, তা নিয়ে ঠাট্টা করে। এভাবে সে ঠকায় এমন মানুষকে, যার জ্ঞান নেই, হাতে কী তুলে দেওয়া হচ্ছে সে ধরতে পারে না। ‘জ্ঞান ছাড়া’ কথাটা ১৬:২৫ আয়াতেও আছে, কার জ্ঞান ছিল না সে প্রশ্ন সেখানকার আলোচনায় তোলা হয়েছে। মুসলিমের একটি সাধারণ হাদীসে (২৬৭৪) আছে, যে গোমরাহির দিকে ডাকে, অনুসারীদের মতো গুনাহ তার উপরও পড়ে। এখানে পড়া কোনো তাফসীর হাদীসটিকে এ আয়াতের সঙ্গে জোড়েনি। ১৬:৮৮ আয়াতের আলোচনায় তা উদ্ধৃত আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ridicule, and What We Hand Over",
          "bn": "উপহাস, আর আমরা যা দিয়ে দিই"
        },
        "p": [
          {
            "en": "Wa-yattakhidhaha huzuwa: and to take it in ridicule. Take what? Mujahid says the path of Allah; Qatada, the verses of the Book. At-Tabari finds the path likelier, since it stands nearer in the sentence, and calls the other view not far from right. Ibn Kathir also prefers Mujahid's. Al-Baghawi and al-Muyassar say the verses, and al-Qurtubi allows both. The one buyer now becomes ula'ika, those, and theirs is a punishment at-Tabari describes as abasing and disgracing. The reflection on 31:7 sets this ending beside the painful punishment named there.",
            "bn": "ওয়া ইয়াত্তাখিযাহা হুযুওয়া: আর তা নিয়ে উপহাস করার জন্য। কী নিয়ে? মুজাহিদ বলেন, আল্লাহর পথ নিয়ে। কাতাদা বলেন, কিতাবের আয়াত নিয়ে। তাবারীর কাছে পথ হওয়াটাই বেশি মানানসই, কারণ বাক্যে সেটাই কাছে আছে, তবে অন্য মতটাও তাঁর কাছে সঠিক থেকে দূরে নয়। ইবন কাসীরও মুজাহিদের মত এগিয়ে রাখেন। বাগাভী ও মুয়াসসার বলেন আয়াত, কুরতুবী দুটোরই সুযোগ রাখেন। এতক্ষণের একজন ক্রেতা এবার হয়ে যায় উলাইকা, ‘ওরা’। তাদের শাস্তিকে তাবারী বলেন লাঞ্ছনা ও অপমানের। ৩১:৭ আয়াতের আলোচনায় এ সমাপ্তি সেখানকার যন্ত্রণাদায়ক শাস্তির পাশে রাখা আছে।"
          },
          {
            "en": "Few of us will ever buy a story to keep people from the Qur'an. But Qatada's remark comes close to home: no money need change hands, because liking is already a kind of paying. What we pay with is attention, and it is spent before we notice. A reader might ask what the last hour of listening left behind, and where it would take a friend who knew less. Later the surah lets us hear talk of another kind, a father teaching his son (31:13 and 31:16 to 31:19), and that too is there for anyone who will listen.",
            "bn": "মানুষকে কুরআন থেকে দূরে রাখতে গল্প কিনবে, আমাদের মধ্যে এমন লোক কমই আছে। তবু কাতাদার কথাটা গায়ে লাগে: টাকার লেনদেন লাগে না, ভালো লাগাটাই একরকম দাম দেওয়া। আমরা দাম দিই মনোযোগ দিয়ে, আর টের পাওয়ার আগেই তা খরচ হয়ে যায়। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, শেষ এক ঘণ্টা যা শুনলাম তা মনে কী রেখে গেল? যে বন্ধু আমার চেয়ে কম জানে, তাকে তা কোথায় নিয়ে যেত? এ সূরা একটু পরে আরেক রকম কথা শোনায়, এক বাবা তাঁর ছেলেকে শেখাচ্ছেন (৩১:১৩, আর ৩১:১৬ থেকে ৩১:১৯)। যে কান পাতবে, সে কথাও তার জন্যই আছে।"
          }
        ]
      }
    ]
  },
  "31:7": {
    "sections": [
      {
        "h": {
          "en": "The Buyer Meets the Book",
          "bn": "ক্রেতার সামনে কিতাব"
        },
        "p": [
          {
            "en": "Sūrat Luqmān opens with two kinds of people. First come the doers of good, for whom the wise Book is guidance and mercy (31:2 to 31:5). Then, with wa-min an-nās, and among the people, comes the man who buys lahw al-ḥadīth, idle talk, to lead others away from the path of Allah without knowledge (31:6). The next verse does not start a new subject. It keeps the camera on that same man and shows what he does at the moment that should have changed him: when the verses are recited to him.",
            "bn": "সূরা লুকমান শুরু হয় দুই ধরনের মানুষের কথা দিয়ে। প্রথমে আসে সৎকর্মশীলরা, যাদের জন্য এই প্রজ্ঞাময় কিতাব হিদায়াত ও রহমত (৩১:২ থেকে ৩১:৫)। তারপর ওয়া মিনান নাস, মানুষের মধ্যে এমনও আছে, বলে আসে সেই লোক, যে অজ্ঞতাবশত মানুষকে আল্লাহর পথ থেকে সরাতে লাহওয়াল হাদীস, অসার কথা, কিনে আনে (৩১:৬)। পরের আয়াত নতুন প্রসঙ্গ খোলে না। ক্যামেরা ওই লোকটির উপরেই থাকে। যে মুহূর্তটা তাকে বদলে দিতে পারত, আয়াত যখন তাকে পড়ে শোনানো হয়, ঠিক তখন সে কী করে, আয়াতটি তা-ই দেখায়।"
          },
          {
            "en": "The commentators read it the same way. At-Tabari opens his gloss with the link spelled out: when the verses of Allah's Book are recited to this one who bought idle talk to mislead from the path of Allah. Ibn Kathir names him by his habits: the one who goes eagerly after amusement, play and ṭarab, merrymaking. As-Sa'di begins with wa-li-hādhā, and for this reason, tying the verse to what came before. The man's purchase in 31:6 and his refusal in 31:7 are one portrait.",
            "bn": "তাফসীরকারেরাও আয়াতটি এভাবেই পড়েন। তাবারী তাঁর ব্যাখ্যার শুরুতেই যোগসূত্রটা খুলে বলেন: আল্লাহর পথ থেকে বিচ্যুত করতে যে অসার কথা কিনেছে, তার সামনে যখন আল্লাহর কিতাবের আয়াত পড়া হয়। ইবন কাসীর লোকটিকে চেনান তার অভ্যাস দিয়ে: যে অসার আমোদ, খেলাধুলা আর ফুর্তির দিকে ঝুঁকে থাকে। সা'দী শুরু করেন ওয়া লিহাযা, এ কারণেই, কথাটি দিয়ে, আগের আয়াতের সঙ্গে জুড়ে দিয়ে। ৩১:৬ আয়াতের কেনা আর ৩১:৭ আয়াতের প্রত্যাখ্যান একই ছবির দুই দিক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Left Unsaid",
          "bn": "অনুচ্চারিত এক নাম"
        },
        "p": [
          {
            "en": "Who was he? The verse does not say. Ma'arif al-Qur'an, writing on 31:6, gives the report it carries as the occasion of revelation: an-Naḍr ibn al-Ḥārith, a Makkan trader who travelled abroad, brought back tales of Rustam, Isfandiyar and the kings of Persia, and offered them to the Quraysh as better stories than the Prophet's ﷺ. It credits this to al-Wahidi and Muqatil through Ruh al-Ma'ani, with something similar from al-Bayhaqi in ad-Durr al-Manthur, and gives no grading for it.",
            "bn": "লোকটি কে ছিল? আয়াত তা বলে না। মাআরিফুল কুরআন ৩১:৬ আয়াতের আলোচনায় শানে নুযূল হিসেবে একটি বর্ণনা আনে। নযর ইবনুল হারিস ছিল মক্কার এক ব্যবসায়ী, ব্যবসার কাজে বিদেশে যেত। সে রুস্তম, ইসফানদিয়ার আর পারস্যের রাজাদের কাহিনি কিনে এনে কুরাইশদের বলত, এগুলো নবী ﷺ-এর শোনানো কাহিনির চেয়ে ভালো। মাআরিফ এটি রুহুল মাআনীর সূত্রে ওয়াহিদী ও মুকাতিলের নামে উল্লেখ করে, আর আদ-দুররুল মানসূরে বাইহাকীর বরাতে কাছাকাছি একটি বর্ণনার কথাও বলে। বর্ণনাটির কোনো মান সে উল্লেখ করে না।"
          },
          {
            "en": "Ma'arif adds a second report, from Ibn 'Abbas through ad-Durr al-Manthur: the same trader had bought a singing slave-girl and used her to draw away anyone heading off to hear the Qur'an. Whether lahw al-ḥadīth means such singing, such tales, or anything that turns a person from the remembrance of Allah is a question that belongs to 31:6, and Ma'arif treats it at length there. This article takes no ruling on it. Our verse is about something else: what a man does with his ears.",
            "bn": "মাআরিফ ইবন আব্বাস (রাঃ)-এর সূত্রে আদ-দুররুল মানসূর থেকে আরেকটি বর্ণনা আনে। সেই ব্যবসায়ী এক গায়িকা দাসী কিনেছিল। কেউ কুরআন শুনতে যাচ্ছে জানলেই সে দাসীর গান শুনিয়ে তাকে ফিরিয়ে রাখত। লাহওয়াল হাদীস মানে কি এমন গান, এমন কাহিনি, নাকি আল্লাহর জিকির থেকে ভুলিয়ে রাখে এমন সবকিছু, এ প্রশ্নের জায়গা ৩১:৬ আয়াত। মাআরিফ সেখানেই বিস্তারিত আলোচনা করে। এ প্রবন্ধ সে বিষয়ে কোনো বিধান দেয় না। আমাদের আয়াতের বিষয় আলাদা: একজন মানুষ নিজের কান নিয়ে কী করে।"
          },
          {
            "en": "One thing must be said plainly. The verse describes one man's conduct towards the Qur'an and the punishment announced for it. It licenses nothing against any living person, family or community, nothing against anyone said to descend from the man named in the report, and nothing against traders, storytellers or Persians. Its warning is addressed to a posture, and that posture can be found in anyone, the reader included. The name, if it is right, only shows that the posture once had a face.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি কুরআনের প্রতি একজন মানুষের আচরণ আর তার জন্য ঘোষিত শাস্তির বর্ণনা দেয়, এর বেশি কিছু নয়। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। বর্ণনায় যার নাম এসেছে, তার বংশধর বলে পরিচিত কারও বিরুদ্ধেও নয়, ব্যবসায়ী, গল্পকার বা পারস্যের মানুষের বিরুদ্ধেও নয়। আয়াতের সতর্কবাণী একটি আচরণের বিরুদ্ধে, আর সে আচরণ যে কারও মধ্যে থাকতে পারে, পাঠকের মধ্যেও। নামটি সঠিক হলে শুধু এটুকু বোঝা যায় যে এ আচরণের একসময় একটা চেহারা ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Back Turned, Chin Raised",
          "bn": "পিঠ ফেরানো, মাথা উঁচু"
        },
        "p": [
          {
            "en": "Wa-idhā tutlā ʿalayhi āyātunā: and when Our verses are recited to him. Al-Qurtubi says the verses meant are the Qur'an. As-Sa'di adds why they are recited at all: so that he might believe in them and submit to them. The recitation is an offer. Then comes the reply, wallā, he turned away. At-Tabari explains it as adbara ʿanhā, he turned his back on them, and says he turned from hearing the truth and from answering it. Al-Qurtubi gives the plainer synonym aʿraḍa, he turned aside.",
            "bn": "ওয়া ইযা তুতলা আলাইহি আয়াতুনা: আর যখন তার সামনে আমার আয়াত পড়া হয়। কুরতুবী বলেন, এখানে আয়াত মানে কুরআন। সা'দী যোগ করেন, আয়াত পড়ে শোনানোর উদ্দেশ্যই হলো সে যেন তাতে ঈমান আনে আর তার কাছে মাথা নত করে। তিলাওয়াত তাই এক আহ্বান। এরপর আসে তার জবাব: ওয়াল্লা, সে মুখ ফিরিয়ে নিল। তাবারী এর ব্যাখ্যা দেন আদবারা আনহা দিয়ে, অর্থাৎ সে আয়াতের দিকে পিঠ ফিরিয়ে দিল। তাঁর ভাষায়, সে সত্য শোনা থেকেও সরে গেল, সত্যের ডাকে সাড়া দেওয়া থেকেও। কুরতুবী আরও সহজ প্রতিশব্দ দেন: আ'রাদা, সে এড়িয়ে গেল।"
          },
          {
            "en": "The turning is not neutral. Mustakbiran, in arrogance, is grammatically a ḥāl, al-Qurtubi notes: it describes the state he is in while he turns. At-Tabari doubles the root, istakbara istikbāran, he was arrogant with real arrogance. As-Sa'di pictures him turning away as an arrogant man turns, rejecting what he heard, and says the verses neither entered his heart nor left a mark on it. The Muyassar puts it as turning from obeying Allah, proud, and taking no lesson.",
            "bn": "এ মুখ ফেরানো নিরীহ কিছু নয়। কুরতুবী জানান, মুসতাকবিরান, অহংকারভরে, শব্দটি ব্যাকরণে হাল: মুখ ফেরানোর সময় সে কোন অবস্থায় ছিল, শব্দটি তা বলে দেয়। তাবারী একই ধাতু দুবার আনেন, ইসতাকবারা ইসতিকবারান, অর্থাৎ সে ভীষণ অহংকার দেখাল। সা'দীর ছবিতে লোকটি অহংকারীর মতো মুখ ফিরিয়ে চলে যায়, যা শুনেছে তা প্রত্যাখ্যান করে। তিনি বলেন, আয়াতগুলো তার অন্তরে ঢোকেনি, কোনো দাগও কাটেনি। মুয়াসসার বলে, সে আল্লাহর আনুগত্য থেকে মুখ ফিরিয়ে নিল, অহংকার করল, কোনো শিক্ষা নিল না।"
          },
          {
            "en": "The Qur'an uses the same doubled phrase for the people of Nuh (AS), who put their fingers in their ears, wrapped themselves in their garments and were arrogant with great arrogance, wa-stakbarū stikbāran (71:7). The two scenes share a gesture: hearing is refused by an act of the body, and pride stands behind the act. What the man in Luqmān shows is not a failure to follow a difficult argument. The verse describes a refusal, and the refusal is carried out with his back and his bearing.",
            "bn": "নূহ (আঃ)-এর কওমের বেলায়ও কুরআন একই জোড়া শব্দ ব্যবহার করেছে। তারা কানে আঙুল দিয়েছিল, কাপড়ে নিজেদের ঢেকে নিয়েছিল, আর ওয়াসতাকবারুসতিকবারা, খুব বেশি অহংকার করেছিল (৭১:৭)। দুই দৃশ্যে একই ভঙ্গি। শরীর দিয়ে শোনাকে ঠেকানো হচ্ছে, আর তার পেছনে দাঁড়িয়ে আছে অহংকার। সূরা লুকমানের লোকটি কঠিন কোনো যুক্তি ধরতে ব্যর্থ হয়নি। আয়াতটি এক প্রত্যাখ্যানের বর্ণনা দেয়, আর সে প্রত্যাখ্যান সে করে পিঠ ফিরিয়ে, মাথা উঁচু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearing, Then Playing Deaf",
          "bn": "শুনেও না শোনার ভান"
        },
        "p": [
          {
            "en": "The verse then gives two likenesses, each stronger than the last. Ka-an lam yasmaʿhā: as if he had not heard them. Then ka-anna fī udhunayhi waqran: as if there were a heaviness in his ears. The first says he behaves as though the words never reached him. The second goes further and says he behaves as though they could not have reached him. Both are introduced by ka-anna, as if. Neither says he is in fact deaf.",
            "bn": "এরপর আয়াতটি দুটি উপমা দেয়, দ্বিতীয়টি প্রথমটির চেয়ে কড়া। কাআন লাম ইয়াসমা'হা: যেন সে আয়াতগুলো শোনেইনি। তারপর কাআন্না ফী উযুনাইহি ওয়াকরা: যেন তার দুই কানে ভার চাপানো। প্রথম উপমা বলে, সে এমন আচরণ করে যেন কথাগুলো তার কাছে পৌঁছায়ইনি। দ্বিতীয়টি আরও এক ধাপ এগিয়ে বলে, সে এমন ভাব করে যেন কথাগুলো তার কাছে পৌঁছানো সম্ভবই ছিল না। দুটিই শুরু হয় কাআন্না দিয়ে, যার মানে 'যেন'। কোনোটিই বলে না যে সে সত্যিই বধির।"
          },
          {
            "en": "Ibn Kathir draws exactly that out. He piles up the verbs, wallā, aʿraḍa, adbara: he turned, turned aside, turned his back. Then he adds taṣāmma wa-mā bihi min ṣamam: he made himself deaf, though there is no deafness in him. And he gives the reason. Hearing the verses hurts him, because he has no benefit from them and no wish for anything in them. The ears work. What fails is the will to let the words in.",
            "bn": "ইবন কাসীর ঠিক এ কথাটাই খুলে বলেন। তিনি একের পর এক ক্রিয়া সাজান: ওয়াল্লা, আ'রাদা, আদবারা, অর্থাৎ সে ফিরে গেল, পাশ কাটাল, পিঠ দেখাল। তারপর বলেন, তাসাম্মা ওয়া মা বিহী মিন সামাম: সে বধির সাজল, অথচ তার কোনো বধিরতা নেই। কারণটাও তিনি বলে দেন। আয়াত শুনলে তার কষ্ট হয়, কারণ তাতে তার কোনো লাভ নেই, তার কোনো চাওয়াও নেই। কান ঠিকই কাজ করে। ব্যর্থ হয় কেবল কথাগুলো ভেতরে ঢুকতে দেওয়ার ইচ্ছা।"
          },
          {
            "en": "Set beside this the Makkans of 41:5, who said of themselves, in our ears is a heaviness, wa-fī ādhāninā waqr, and between us and you is a screen. There the claim of deafness is their own, made in defiance. Here the Qur'an describes the same kind of man from outside and keeps the word as if. Put together, the two verses show deafness to revelation being performed: worn as an excuse, and announced to end the conversation.",
            "bn": "এর পাশে রাখুন ৪১:৫ আয়াতের মক্কাবাসীদের কথা। তারা নিজেরাই বলেছিল, ওয়া ফী আযানিনা ওয়াকর, আমাদের কানে ভার আছে, আর আমাদের ও তোমার মাঝে আছে পর্দা। সেখানে বধিরতার দাবি তাদের নিজেদের মুখের, জেদ দেখিয়ে বলা। এখানে কুরআন একই রকম মানুষকে বাইরে থেকে দেখায়, আর 'যেন' শব্দটি ধরে রাখে। দুটি আয়াত পাশাপাশি রাখলে বোঝা যায়, ওহীর প্রতি এই বধিরতা আসলে একটা অভিনয়। অজুহাত হিসেবে তা গায়ে চাপানো হয়, আর আলাপ বন্ধ করতে তা ঘোষণা করা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weight Lodged in Both Ears",
          "bn": "দুই কানে চেপে বসা ভার"
        },
        "p": [
          {
            "en": "What is waqr? At-Tabari glosses it as thiqal, a heaviness, and adds what the heaviness does: because of it he cannot bear to hear. He then supports the word with Mujahid, through two chains reaching Ibn Abi Najih, who also said: thiqal. Al-Qurtubi pairs the two senses, thiqal wa-ṣamam, heaviness and deafness. As-Sa'di and the Muyassar go straight to ṣamam, and As-Sa'di sharpens it: a deafness that no sound gets through.",
            "bn": "ওয়াকর কী? তাবারী এর অর্থ দেন সিকাল, অর্থাৎ ভার। সেই ভার কী করে, তাও বলেন: এর কারণে সে শোনার ধকল সইতে পারে না। তারপর তিনি নিজের সনদে ইবন আবী নাজীহের মাধ্যমে মুজাহিদের কথা আনেন, যিনিও বলেছেন: সিকাল। কুরতুবী দুটি অর্থ একসঙ্গে রাখেন, সিকাল ওয়া সামাম, ভার আর বধিরতা। সা'দী আর মুয়াসসার সোজা চলে যান সামামে, অর্থাৎ বধিরতায়। সা'দী আরও তীক্ষ্ণ করে বলেন: এমন বধিরতা, যা ভেদ করে কোনো আওয়াজ ঢোকে না।"
          },
          {
            "en": "The pictures differ a little. At-Tabari's heaviness is a load the man will not lift, so listening becomes too much for him. As-Sa'di's deafness is a wall that keeps the sound out. The verse also says udhunayhi, in his two ears, in the dual: not one ear half-open, but both. As-Sa'di closes the clause with a hard conclusion, that for a man in this state there is no stratagem that will guide him. He is describing the posture the verse paints, not passing a verdict on a named person.",
            "bn": "দুই ছবিতে সামান্য তফাত আছে। তাবারীর ভার এমন বোঝা, যা লোকটি তুলতে চায় না, তাই শোনাটা তার কাছে অসহ্য হয়ে ওঠে। সা'দীর বধিরতা এক দেয়াল, যা আওয়াজকে বাইরে আটকে রাখে। আয়াতে শব্দটি উযুনাইহি, দ্বিবচনে, তার দুই কানে। একটা কান আধখোলা নয়, দুটিই বন্ধ। সা'দী কথাটি শেষ করেন এক কঠিন উপসংহারে: এ অবস্থার মানুষকে হিদায়াতে আনার কোনো কৌশল নেই। তিনি আয়াতে আঁকা আচরণটির কথা বলছেন। নির্দিষ্ট কোনো মানুষের ব্যাপারে রায় দিচ্ছেন না।"
          },
          {
            "en": "The same word appears elsewhere, said of those who turned from the Qur'an: coverings over their hearts lest they understand it, and in their ears waqr (6:25, 17:46, 18:57). In 17:46 the next words could almost caption our verse: when you mention your Lord alone in the Qur'an, they turn back in aversion. Different verses, the same scene.",
            "bn": "কুরআন থেকে যারা মুখ ফিরিয়েছিল, তাদের বেলায় শব্দটি অন্য আয়াতেও এসেছে: তাদের অন্তরে আবরণ, যাতে তারা বুঝতে না পারে, আর তাদের কানে ওয়াকর (৬:২৫, ১৭:৪৬, ১৮:৫৭)। ১৭:৪৬ আয়াতের পরের কথাগুলো যেন আমাদের আয়াতেরই শিরোনাম: যখন তুমি কুরআনে কেবল তোমার রবের কথা বলো, তারা বিরক্ত হয়ে পিছু ফিরে চলে যায়। আয়াত আলাদা, দৃশ্য একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Tidings No One Wants",
          "bn": "যে সুসংবাদ কেউ চায় না"
        },
        "p": [
          {
            "en": "Fa-bashshirhu bi-ʿadhābin alīm: so give him tidings of a painful punishment. Bashshara is the verb of good news, and the Qur'an turns it here on a man who would not listen. The Muyassar makes the addressee explicit, ayyuhā r-rasūl, O Messenger: the Prophet ﷺ is told to deliver this news. At-Tabari explains it as a punishment from Allah on the Day of Resurrection, mūjiʿ, aching, and names it: the punishment of the Fire.",
            "bn": "ফাবাশশিরহু বিআযাবিন আলীম: কাজেই তাকে যন্ত্রণাদায়ক শাস্তির সুসংবাদ দাও। বাশশারা ক্রিয়াটি সাধারণত সুখবর দেওয়ার জন্য, অথচ এখানে কুরআন তা ব্যবহার করছে এমন লোকের বেলায়, যে শুনতেই রাজি নয়। মুয়াসসার স্পষ্ট করে দেয় কাকে বলা হচ্ছে: আইয়ুহার রাসূল, হে রাসূল। অর্থাৎ নবী ﷺ-কে এ খবর পৌঁছে দিতে বলা হচ্ছে। তাবারী ব্যাখ্যা করেন, এ শাস্তি কিয়ামতের দিন আল্লাহর পক্ষ থেকে, মূজি', মর্মান্তিক। তারপর নামও বলে দেন: জাহান্নামের আগুনের শাস্তি।"
          },
          {
            "en": "As-Sa'di dwells on the word. It is a bishāra, he says, that leaves grief and gloom in the man's heart, and in his bashara, his skin, the same root, evil, darkness and dust. The pain reaches his heart and his body, beyond measure and beyond knowing how great it is. He closes with a dry line: this is the good news of the people of evil, and how wretched a piece of good news it is.",
            "bn": "সা'দী শব্দটির উপর থামেন। তাঁর মতে এ এমন বিশারা, সুসংবাদ, যা লোকটির অন্তরে দুঃখ আর বিষাদ রেখে যায়। আর তার বাশারায়, অর্থাৎ গায়ের চামড়ায়, যা একই ধাতুর শব্দ, রেখে যায় অমঙ্গল, অন্ধকার আর ধুলোর ছাপ। যন্ত্রণা পৌঁছায় তার অন্তরে, তার শরীরে। এর পরিমাণ মাপা যায় না, এর ভয়াবহতা জানা যায় না। শেষে তিনি এক শুকনো বাক্য বলেন: এ হলো মন্দ লোকদের সুসংবাদ, আর কত নিকৃষ্ট এই সুসংবাদ!"
          },
          {
            "en": "Surat al-Jathiyah has a verse close to this one in wording. Woe to every sinful liar who hears the verses of Allah recited to him, then persists in arrogance, mustakbiran, as if he had not heard them: so give him tidings of a painful punishment (45:7 and 45:8). There the ears clause is absent and the man persists rather than turns his back. The very next verse there speaks of taking the verses in ridicule (45:9), as 31:6 did.",
            "bn": "সূরা জাসিয়ায় শব্দে এর খুব কাছের একটি আয়াত আছে। ধ্বংস প্রত্যেক পাপী মিথ্যাবাদীর জন্য, যে আল্লাহর আয়াত শোনে যখন তা তাকে পড়ে শোনানো হয়, তারপর মুসতাকবিরান, অহংকারের সঙ্গে আগের অবস্থায় অটল থাকে, যেন সে তা শোনেইনি। কাজেই তাকে যন্ত্রণাদায়ক শাস্তির সুসংবাদ দাও (৪৫:৭ ও ৪৫:৮)। সেখানে কানের কথাটি নেই, আর লোকটি পিঠ ফেরায় না, বরং জিদ ধরে থাকে। ঠিক পরের আয়াতেই আছে আয়াতকে ঠাট্টার বিষয় বানানোর কথা (৪৫:৯), যেমন ছিল ৩১:৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pain Answering Pain",
          "bn": "কষ্টের বদলে কষ্ট"
        },
        "p": [
          {
            "en": "Ibn Kathir finds a measure in the last words. The punishment, he says, will pain him on the Day of Resurrection just as he was pained by hearing the Book of Allah and its verses. The man treated the recitation as something that hurt; the reply is framed in the same terms. On 31:6, the same commentator, in the abridged English, explains the humiliating punishment the same way: they showed no respect to Allah's signs and path, so they will be shown none.",
            "bn": "শেষ শব্দগুলোর মধ্যে ইবন কাসীর এক মাপ খুঁজে পান। তিনি বলেন, কিয়ামতের দিন এ শাস্তি তাকে সেভাবেই কষ্ট দেবে, যেভাবে আল্লাহর কিতাব আর তাঁর আয়াত শুনে সে কষ্ট পেত। লোকটি তিলাওয়াতকে কষ্টের জিনিস বলে ধরে নিয়েছিল। জবাবও এসেছে সেই ভাষাতেই। ৩১:৬ আয়াতের অপমানজনক শাস্তিকেও তিনি, সংক্ষিপ্ত ইংরেজি সংস্করণে, একইভাবে ব্যাখ্যা করেন: তারা আল্লাহর আয়াত ও তাঁর পথকে কোনো সম্মান দেখায়নি, তাই তাদেরও কোনো সম্মান দেখানো হবে না।"
          },
          {
            "en": "Set side by side, the two verses end on two different words. 31:6, about the man who mocks, ends ʿadhābun muhīn, a humiliating punishment. 31:7, about the man who finds the Qur'an painful to hear, ends ʿadhābun alīm, a painful punishment. Read with Ibn Kathir's two remarks, each ending answers the deed it follows. Then the passage turns at once: those who believe and do righteous deeds have the Gardens of Bliss, abiding there, a promise of Allah that is true (31:8 and 31:9).",
            "bn": "দুটি আয়াত পাশাপাশি রাখলে দেখা যায়, দুটির শেষ শব্দ আলাদা। ৩১:৬ আয়াত, যেখানে লোকটি ঠাট্টা করে, শেষ হয় আযাবুন মুহীন দিয়ে, অপমানজনক শাস্তি। ৩১:৭ আয়াত, যেখানে লোকটির কাছে কুরআন শোনা কষ্টের, শেষ হয় আযাবুন আলীম দিয়ে, যন্ত্রণাদায়ক শাস্তি। ইবন কাসীরের দুটি মন্তব্য মিলিয়ে পড়লে বোঝা যায়, প্রতিটি সমাপ্তি তার আগের কাজের জবাব। তারপর আলোচনা সঙ্গে সঙ্গে মোড় নেয়: যারা ঈমান আনে আর সৎকাজ করে, তাদের জন্য নিয়ামতে ভরা জান্নাত, সেখানে তারা চিরকাল থাকবে, এ আল্লাহর সত্য ওয়াদা (৩১:৮ ও ৩১:৯)।"
          }
        ]
      },
      {
        "h": {
          "en": "Skins That Shiver Instead",
          "bn": "যাদের গা শিউরে ওঠে"
        },
        "p": [
          {
            "en": "The abridged Ibn Kathir frames the whole passage as a contrast. Allah first speaks of the blessed, who are guided by His Book and benefit from hearing it, and he cites 39:23: the skins of those who fear their Lord shiver from it, then their skins and hearts soften to the remembrance of Allah. Then comes mention of the doomed, who turn from the Qur'an and gain nothing from hearing it. The same recitation reaches both. One group's skin shivers; the other's ears grow heavy.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত সংস্করণ পুরো অংশটিকে একটি তুলনা হিসেবে দেখে। আল্লাহ প্রথমে সৌভাগ্যবানদের কথা বলেন, যারা তাঁর কিতাব থেকে পথ পায় আর তা শুনে উপকৃত হয়। এখানে তিনি ৩৯:২৩ আয়াত উদ্ধৃত করেন: যারা তাদের রবকে ভয় করে, এতে তাদের গা শিউরে ওঠে, তারপর তাদের দেহ ও মন আল্লাহর জিকিরের দিকে নরম হয়ে যায়। এরপর আসে হতভাগাদের কথা, যারা কুরআন থেকে মুখ ফেরায় আর শুনে কিছুই পায় না। একই তিলাওয়াত দুই দলের কাছেই পৌঁছায়। এক দলের গা শিউরে ওঠে, অন্য দলের কান ভারী হয়ে যায়।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. What it leaves is a test anyone can run. The man of 31:7 is extreme, but his habits are ordinary: preferring a pleasant noise to a demanding voice, letting recitation play while the mind is elsewhere, treating a reminder as an intrusion. The sūrah names the opposite at its very start: the doers of good, for whom the Book is guidance and mercy (31:3). The ear that turns towards it is the beginning.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আয়াতটি বরং একটা পরীক্ষা রেখে যায়, যা যে কেউ নিজের উপর চালাতে পারে। ৩১:৭ আয়াতের লোকটি চরম উদাহরণ, কিন্তু তার অভ্যাসগুলো খুব সাধারণ। দাবি নিয়ে আসা ডাকের চেয়ে মিষ্টি আওয়াজকে পছন্দ করা, মন অন্যখানে রেখে তিলাওয়াত চালিয়ে রাখা, উপদেশকে উৎপাত মনে করা। উল্টো দিকের মানুষের কথা সূরা একেবারে শুরুতেই বলে দিয়েছে: সৎকর্মশীলরা, যাদের জন্য এই কিতাব হিদায়াত ও রহমত (৩১:৩)। যে কান এর দিকে ফেরে, সেখান থেকেই শুরু।"
          }
        ]
      }
    ]
  },
  "31:10": {
    "sections": [
      {
        "h": {
          "en": "A Roof Over the Argument",
          "bn": "যুক্তির ওপর আকাশের ছাদ"
        },
        "p": [
          {
            "en": "By this point the sura has already drawn two kinds of people: the one who buys idle talk to lead others astray (31:6) and turns from the verses as if deaf (31:7), and the believers with their gardens of delight (31:8). Now the argument lifts its eyes. As-Sa'di reads the whole passage as Allah reciting to His servants traces of His power, wonders of His wisdom, and gifts of His mercy. The sky is where he begins.",
            "bn": "এ পর্যন্ত আসতে আসতে সূরা দুই ধরনের মানুষ এঁকে ফেলেছে। একজন অবান্তর কথা কিনে অন্যদের পথ থেকে সরায় (৩১:৬), আর আয়াত শুনলে এমনভাবে মুখ ফেরায় যেন সে বধির (৩১:৭)। অন্যদল ঈমানদার, তাদের জন্য নিয়ামতের জান্নাত (৩১:৮)। এবার যুক্তি চোখ তোলে উপরের দিকে। সাদী গোটা অংশটিকে পড়েন এভাবে: আল্লাহ তাঁর বান্দাদের শোনাচ্ছেন নিজ কুদরতের ছাপ, হিকমতের বিস্ময় আর রহমতের দান। শুরুটা হয় আকাশ দিয়ে।"
          },
          {
            "en": "What follows is not an abstract proof but a list of things anyone can check by looking: a sky with no visible support, ground held still, animals in every direction, rain, and crops. Each item is handed over as evidence, and the whole set is sealed in the very next verse with a single demand in 31:11: this is the creation of Allah, so show Me what those besides Him made. The believer is being taught how to argue, and also how to see.",
            "bn": "এরপর যা আসে, তা কোনো বিমূর্ত প্রমাণ নয়; বরং এমন কিছু জিনিসের তালিকা, যা যে কেউ তাকিয়েই যাচাই করতে পারে: খুঁটি ছাড়া আকাশ, স্থির মাটি, চারদিকে ছড়ানো প্রাণী, বৃষ্টি আর ফসল। প্রতিটি জিনিস প্রমাণ হিসেবে সামনে রাখা হয়েছে, আর ঠিক পরের আয়াতে, ৩১:১১-তে, একটিমাত্র দাবি দিয়ে গোটা তালিকার ইতি টানা হয়েছে: এ তো আল্লাহর সৃষ্টি; এবার আমাকে দেখাও, তিনি ছাড়া অন্যরা কী সৃষ্টি করেছে। ঈমানদারকে এখানে শেখানো হচ্ছে কীভাবে যুক্তি দিতে হয়, আর কীভাবে দেখতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pillars You Cannot See",
          "bn": "যে খুঁটি চোখে পড়ে না"
        },
        "p": [
          {
            "en": "Bi-ghayri 'amadin tarawnaha: without pillars that you see. Al-Qurtubi lays out the grammar that makes the line carry two readings. If tarawnaha (that you see) is read as describing the pillars, then pillars may exist but go unseen. If it is read as describing the heavens, standing on its own, the sense is that He created the heavens with no pillars, as you plainly see. Al-Qurtubi notes that an-Nahhas and Makki preferred taking it as a fresh clause, with no pillars there at all.",
            "bn": "বিগাইরি আমাদিন তারাওনাহা: এমন খুঁটি ছাড়া, যা তোমরা দেখছ। কুরতুবী ব্যাকরণটা খুলে দেখান, কেন এই বাক্যের দুই রকম অর্থ হতে পারে। 'তারাওনাহা' (যা তোমরা দেখছ) যদি খুঁটির বিশেষণ হয়, তাহলে খুঁটি থাকতে পারে, শুধু চোখে পড়ে না। আর যদি এটা আকাশের বিশেষণ হয়, আলাদা একটি বাক্য হিসেবে, তাহলে অর্থ দাঁড়ায়: তিনি আকাশ বানিয়েছেন কোনো খুঁটি ছাড়াই, যেমনটা তোমরা নিজের চোখেই দেখছ। কুরতুবী জানান, নাহহাস আর মক্কী একে আলাদা বাক্য ধরাকেই পছন্দ করেছেন; সে অর্থে সেখানে খুঁটি বলে কিছুই নেই।"
          },
          {
            "en": "Behind the grammar stand named authorities, and at-Tabari records both. From Ibn 'Abbas, by way of 'Ikrimah, comes the reading that perhaps it has pillars you do not see; Mujahid says the same. 'Ikrimah puts it sharply: you see them as without pillars, yet they have pillars. Against this, al-Hasan and Qatadah hold that it is without pillars, you see them, and it has none. Ibn Kathir carries the two camps side by side and sends the reader to the start of Surah ar-Ra'd, where he had settled the matter.",
            "bn": "দুই পাঠের পেছনেই নাম ধরে বলা যায় এমন আলেমদের মত আছে, আর তাবারী দুই পক্ষের কথাই উল্লেখ করেছেন। ইবন আব্বাস থেকে ইকরিমার সূত্রে আসে এই পাঠ: হয়তো এর খুঁটি আছে, যা তোমরা দেখো না; মুজাহিদও একই কথা বলেন। ইকরিমা আরও ধারালোভাবে বলেন: তোমরা একে খুঁটিহীন দেখছ, অথচ এর খুঁটি আছে। এর বিপরীতে হাসান আর কাতাদার মত, এর কোনো খুঁটিই নেই, তোমরা তো দেখছই। ইবন কাসীর দুই পক্ষকেই পাশাপাশি রাখেন আর পাঠককে পাঠিয়ে দেন সূরা রাদের শুরুতে, যেখানে তিনি বিষয়টির মীমাংসা করেছেন।"
          },
          {
            "en": "As-Sa'di and al-Muyassar lean to the plainer sense: it has no pillars, for had it any, they would be seen, and it is only Allah's power that holds it in place. Ma'arif al-Qur'an sets out the same alternatives and then makes the point that settles the heart rather than the grammar: whichever reading you take, the verse is still pointing to one sign, that this vast, high roof stands with no column visible beneath it. The disagreement is real, and it does not weaken the sign.",
            "bn": "সাদী আর মুয়াসসার সহজ অর্থের দিকে ঝোঁকেন: আকাশের কোনো খুঁটি নেই; থাকলে তো দেখা যেত। একমাত্র আল্লাহর কুদরতই একে জায়গামতো ধরে রেখেছে। মাআরিফুল কুরআনও একই দুই মত তুলে ধরে, তারপর এমন একটা কথা বলে, যা ব্যাকরণের প্রশ্ন মেটায় না, মনকে শান্ত করে: যে পাঠই ধরুন, আয়াত একই নিদর্শনের দিকে ইশারা করছে। এই বিশাল উঁচু ছাদ দাঁড়িয়ে আছে, অথচ নিচে কোনো থাম চোখে পড়ে না। মতভেদ সত্যিই আছে, কিন্তু তাতে নিদর্শনটি একটুও দুর্বল হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains That Steady Us",
          "bn": "যে পাহাড় স্থির রাখে"
        },
        "p": [
          {
            "en": "And has cast into the earth firm mountains, lest it sway with you. At-Tabari explains rawasi as the fixed mountains set on the earth's back, and reads lest it sway with you as lest it shake you, tipping neither right nor left but settling under you. He quotes Qatadah: He made it firm with the mountains, and without that it would never have kept any creature settled upon it. The picture is an anchor, not a theory about how the ground was made.",
            "bn": "আর তিনি পৃথিবীতে বসিয়ে দিয়েছেন অটল পাহাড়, যাতে তা তোমাদের নিয়ে দুলে না ওঠে। তাবারী 'রাওয়াসি' বলতে বোঝান মাটির পিঠে বসানো স্থির পাহাড়, আর 'যাতে তোমাদের নিয়ে দুলে না ওঠে' পড়েন এভাবে: যাতে তা তোমাদের নাড়িয়ে না দেয়, ডানে-বাঁয়ে না হেলে বরং তোমাদের নিয়ে থিতু থাকে। তিনি কাতাদার কথা তুলে ধরেন: পাহাড় দিয়ে তিনি একে স্থির করেছেন, নইলে এর উপর কোনো প্রাণীকে থিতু রাখা যেত না। ছবিটা নোঙরের, মাটি কীভাবে বানানো হলো তার কোনো তত্ত্ব নয়।"
          },
          {
            "en": "Al-Qurtubi notes the grammar once more: lest it sway stands for out of dislike that it should sway, while the Kufan grammarians read it as so that it would not sway. Ibn Kathir adds weight to the image: the mountains steady the earth and press it down so it does not lurch with its people over the water. As-Sa'di draws the plain conclusion that without the firm mountains the earth would reel and never rest for those who live on it.",
            "bn": "কুরতুবী আবারও ব্যাকরণটা ধরিয়ে দেন: 'যাতে দুলে না ওঠে' আসলে 'দুলে ওঠাকে অপছন্দ করে' অর্থে, আর কূফার ব্যাকরণবিদরা পড়েন 'যেন তা দুলে না ওঠে' অর্থে। ইবন কাসীর ছবিটায় আরও ভার যোগ করেন: পাহাড় মাটিকে স্থির করে আর চেপে ধরে, যাতে পানির উপরে তা নিজের অধিবাসীদের নিয়ে টলমল না করে। সাদী সোজা উপসংহার টানেন: অটল পাহাড় না থাকলে মাটি দুলত, আর যারা তার উপর বাস করে তাদের নিয়ে কখনো থিতু হতো না।"
          },
          {
            "en": "There is a mercy worth naming here. A still floor is something we only notice when it moves. The verse asks the reader to feel the steadiness that carries an ordinary day, the ground that stays put while we walk, sleep, and build on it, and to trace it back to a deliberate act of its Maker. The mountains are named not as scenery but as service. What we take for the baseline of life is itself a gift that was placed.",
            "bn": "এখানে একটা রহমতের কথা আলাদা করে বলা দরকার। পায়ের নিচের মাটি যে স্থির, তা আমরা টের পাই কেবল যখন সেটা নড়ে ওঠে। আয়াত পাঠককে বলছে সেই স্থিরতাটা অনুভব করতে, যার ওপর ভর করে একটা সাধারণ দিন কেটে যায়। আমরা হাঁটি, ঘুমাই, ঘর বানাই, আর মাটি জায়গামতো থাকে। আয়াত চায়, আমরা এই স্থিরতাকে তার স্রষ্টার এক সুচিন্তিত কাজ বলে চিনি। পাহাড়ের কথা এখানে দৃশ্যের শোভা হিসেবে আসেনি, এসেছে আমাদের সেবায় রাখা জিনিস হিসেবে। জীবনের যে ভিতকে আমরা স্বাভাবিক বলে ধরে নিই, সেটাও আসলে বসিয়ে দেওয়া এক দান।"
          }
        ]
      },
      {
        "h": {
          "en": "Creatures Beyond Counting",
          "bn": "গুনে শেষ না হওয়া প্রাণী"
        },
        "p": [
          {
            "en": "And scattered in it every kind of creature. The verb baththa means to spread and disperse widely. At-Tabari explains dabba as every kind of moving thing: some, he notes, define it as whatever eats and drinks, but to him it is everything that crawls on the earth. The word sweeps in the small and the large, the seen and the barely seen, every animal strewn across a world wide enough to hold them all. Nothing in the list is decorative; each creature is itself a made thing.",
            "bn": "আর তিনি তাতে ছড়িয়ে দিয়েছেন সব ধরনের জীবজন্তু। 'বাসসা' ক্রিয়ার মানে চারদিকে ছড়িয়ে দেওয়া। তাবারী বলেন, 'দাব্বা' মানে চলাফেরা করে এমন সব প্রাণী। তিনি জানান, কেউ কেউ বলেন দাব্বা হলো যা খায় আর পান করে; তবে তাঁর মতে মাটির ওপর চলে বেড়ায় এমন সবই দাব্বা। শব্দটি ছোট-বড়, চোখে পড়ে এমন আর প্রায় চোখেই পড়ে না এমন, সব প্রাণীকে ধরে ফেলে। প্রতিটি প্রাণী ছড়িয়ে আছে এমন এক দুনিয়ায়, যা সবাইকে জায়গা দেওয়ার মতো প্রশস্ত। এই তালিকার কিছুই শুধু শোভা নয়; প্রতিটি প্রাণী নিজেই একেকটি সৃষ্টি।"
          },
          {
            "en": "Ibn Kathir draws out the wonder in the phrase: He placed on the earth kinds of animals whose number, shapes, and colors are known to none but the One who created them. The variety itself is the argument. As-Sa'di adds the other half, that these creatures are made subject to the children of Adam, serving their interests and needs. So the same scattering is at once a display of boundless power and a provision set in place for people, long before any person asked.",
            "bn": "ইবন কাসীর বাক্যটির ভেতরের বিস্ময় টেনে বের করেন: তিনি মাটিতে রেখেছেন এমন সব প্রাণী, যাদের সংখ্যা, আকার আর রং একমাত্র তাদের স্রষ্টা ছাড়া কারও জানা নেই। এই বৈচিত্র্যই যুক্তি। সাদী যোগ করেন বাকি অর্ধেকটা: এই প্রাণীদের বানানো হয়েছে আদম-সন্তানের অধীন করে, তাদের কল্যাণ আর প্রয়োজনের সেবায়। তাই একই ছড়িয়ে দেওয়া একদিকে অসীম কুদরতের প্রদর্শন, আবার মানুষের জন্য আগেভাগে বসিয়ে রাখা রিজিক, কোনো মানুষ চাওয়ার বহু আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Water and Noble Growth",
          "bn": "পানি আর কল্যাণকর ফসল"
        },
        "p": [
          {
            "en": "And We sent down water from the sky and made grow in it every noble kind. Ibn Kathir reads the turn carefully: having established that He is the Creator, Allah now reminds us that He is the Provider. As-Sa'di makes the link explicit: once the creatures were scattered across the earth, they would need food to live, so down came blessed water. The grammar even shifts from He created to We sent down, drawing the hearer closer, as if the rain were handed over in person.",
            "bn": "আর আমি আকাশ থেকে পানি নামিয়েছি আর তাতে উদ্গত করেছি সব কল্যাণকর জাত। ইবন কাসীর মোড়টা মন দিয়ে পড়েন: তিনি যে স্রষ্টা তা প্রতিষ্ঠা করার পর আল্লাহ এবার মনে করিয়ে দেন যে তিনিই রিজিকদাতা। সাদী সম্পর্কটা খোলাসা করেন: প্রাণীরা মাটিতে ছড়িয়ে পড়ার পর বাঁচার জন্য তাদের খাবার লাগবে, তাই নেমে এল বরকতি পানি। ব্যাকরণও বদলে যায় 'তিনি সৃষ্টি করেছেন' থেকে 'আমি নামিয়েছি'-তে, শ্রোতাকে কাছে টেনে, যেন বৃষ্টিটা হাতে হাতে তুলে দেওয়া হচ্ছে।"
          },
          {
            "en": "The phrase min kulli zawjin karim repays a close look. Zawj means a kind, and also a pair; Ibn Kathir in the abridged commentary renders it as produce of every goodly kind, in pairs. Karim carries the sense of generous and noble. At-Tabari glosses it as hasan an-nibta, beautiful in its growth, and quotes Qatadah that it simply means good. Al-Qurtubi relays from Ibn 'Abbas that it is every beautiful color. The soil yields nothing drab; what rises is both useful and good to behold.",
            "bn": "'মিন কুল্লি জাওজিন কারীম' কথাটা একটু মন দিয়ে দেখার মতো। 'জাওজ' মানে জাত, আবার জোড়াও। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে এর অর্থ করা হয়েছে: প্রতিটি উৎকৃষ্ট জাতের ফসল, জোড়ায় জোড়ায়। 'কারীম' শব্দে আছে উদার আর সম্মানিত হওয়ার ভাব। তাবারী এর ব্যাখ্যা করেন 'হাসানুন নিবতা', অর্থাৎ যার বেড়ে ওঠা সুন্দর; আর কাতাদা থেকে আনেন, এর মানে সোজা কথায় ভালো। কুরতুবী ইবন আব্বাস থেকে জানান, এর মানে প্রতিটি সুন্দর রঙ। মাটি কোনো মলিন জিনিস ফলায় না; যা গজায়, তা কাজেরও, দেখতেও সুন্দর।"
          },
          {
            "en": "As-Sa'di completes the scene: the water is blessed, and what grows from it is lovely to look at, beneficial, and full of blessing, so the scattered creatures graze in it and every animal finds its rest. Al-Muyassar keeps the same note, calling the growth delightful, useful, and fair to the eye. The circle closes: water from above, plants from below, creatures fed, people provided for. One Hand moves through every link, and the verse has let us watch it work.",
            "bn": "সাদী দৃশ্যটা পূর্ণ করেন: পানি বরকতময়, আর তা থেকে যা গজায় তা দেখতে মনোরম, উপকারী আর বরকতে ভরা। ছড়িয়ে থাকা প্রাণীরা তাতে চরে বেড়ায়, প্রতিটি জীব সেখানে বিশ্রাম পায়। মুয়াসসারও একই সুরে এই ফসলকে বলেন আনন্দদায়ক, উপকারী আর চোখজুড়ানো। বৃত্তটা এভাবে পূর্ণ হয়: ওপর থেকে পানি, নিচ থেকে গাছপালা, প্রাণীর খাবার, মানুষের রিজিক। প্রতিটি ধাপে একই হাতের কাজ, আর আয়াত সেই কাজ আমাদের চোখের সামনে দেখিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "People as Produce",
          "bn": "মানুষও মাটির ফসল"
        },
        "p": [
          {
            "en": "Two commentators carry a striking reading of the noble kind. Both Ibn Kathir and al-Qurtubi relay from ash-Sha'bi that people, too, are produce of the earth, grown from its dust. On this reading the word stretches to cover us: whoever ends in the Garden is the noble kind, karim, and whoever ends in the Fire is the base kind, la'im. The point is not a verdict on anyone alive; it reads the harvest of plants as a quiet figure for the harvest of souls.",
            "bn": "'কল্যাণকর জাত' নিয়ে দুজন তাফসীরকার একটা চমকপ্রদ ব্যাখ্যা এনেছেন। ইবন কাসীর ও কুরতুবী দুজনেই শাবি থেকে বর্ণনা করেন, মানুষও মাটির ফসল, মাটির ধুলো থেকেই তার জন্ম। এই ব্যাখ্যায় শব্দটির আওতায় আমরাও পড়ি: যার শেষ ঠিকানা জান্নাত, সে-ই কল্যাণকর জাত, 'কারীম'; আর যার শেষ ঠিকানা জাহান্নাম, সে নিকৃষ্ট জাত, 'লাইম'। এটা কোনো জীবিত মানুষের ব্যাপারে রায় নয়। গাছের ফসলকে এখানে দেখা হচ্ছে আত্মার ফসলের এক নিঃশব্দ উপমা হিসেবে।"
          },
          {
            "en": "Al-Qurtubi notes a second line as well, that the human seed itself is formed from dust, and that the plain wording of the Qur'an supports this. Either way the lesson lands gently. The same rain that lifts a crop of either good or poor quality is set before every person, and what we finally become is the fruit we grow toward. The verse that began with the vast sky has narrowed, without a jolt, to the state of a single heart.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যাও উল্লেখ করেন: মানুষের শুক্রবিন্দু নিজেই মাটি থেকে তৈরি, আর কুরআনের স্পষ্ট শব্দও এর পক্ষে। যেভাবেই দেখি, শিক্ষাটা আসে কোমলভাবে। যে বৃষ্টিতে ভালো ফসলও ফলে, খারাপ ফসলও, সেই একই বৃষ্টি প্রত্যেক মানুষের সামনে রাখা আছে। শেষ পর্যন্ত আমরা যা হয়ে উঠি, তা সেই ফল, যার দিকে আমরা নিজেদের বাড়িয়ে তুলি। যে আয়াত শুরু হয়েছিল বিশাল আকাশ দিয়ে, তা কোনো ঝাঁকুনি ছাড়াই এসে থেমেছে একটি হৃদয়ের অবস্থায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Sign Elsewhere",
          "bn": "একই নিদর্শন অন্য সূরায়"
        },
        "p": [
          {
            "en": "This is not the only place the Qur'an raises a pillarless sky as proof. Ma'arif al-Qur'an points to 13:2, Allah is the One who raised the heavens without pillars that you see, which opens Surah ar-Ra'd with the same image. Ibn Kathir links the two verses: he settles the grammar of the phrase at the earlier passage and here simply refers back to it. Reading them side by side shows a habit of the Qur'an: it returns to the same sign in new settings, trusting that a true proof only deepens on a second hearing.",
            "bn": "খুঁটিহীন আকাশকে প্রমাণ হিসেবে কুরআন শুধু এখানেই আনেনি। মাআরিফুল কুরআন দেখিয়ে দেয় ১৩:২ আয়াত: 'আল্লাহ, যিনি আকাশকে উঁচু করেছেন খুঁটি ছাড়া, যা তোমরা দেখছ'। এই একই ছবি দিয়েই সূরা রাদ শুরু হয়। ইবন কাসীর আয়াত দুটিকে জুড়ে দেখেন: বাক্যাংশটির ব্যাকরণের মীমাংসা তিনি করেন আগের জায়গাতেই, আর এখানে শুধু সেদিকে ফিরিয়ে দেন। দুটি আয়াত পাশাপাশি পড়লে কুরআনের একটা রীতি চোখে পড়ে: নতুন প্রসঙ্গে কুরআন বারবার একই নিদর্শনে ফিরে আসে, কারণ সত্য প্রমাণ দ্বিতীয়বার শুনলে আরও গভীরে নামে।"
          },
          {
            "en": "On this verse the commentators lean on the plain evidence of creation rather than on narrations, and none of those consulted here attaches a hadith of the Prophet to it. That absence is itself instructive. The proof the verse offers needs no specialist to unlock it; it asks only open eyes and an honest mind. Anyone who has seen a sky, stood on steady ground, met an animal, or eaten from a plant already holds the evidence in hand. The verse simply asks them to read it.",
            "bn": "এই আয়াতের ব্যাখ্যায় তাফসীরকারেরা বর্ণনার চেয়ে সৃষ্টির খোলা প্রমাণের ওপরই ভর করেছেন। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেননি। এই না-থাকাটাও একটা শিক্ষা। আয়াতের প্রমাণ বুঝতে কোনো বিশেষজ্ঞ লাগে না; লাগে শুধু খোলা চোখ আর সৎ মন। যে কেউ আকাশ দেখেছে, স্থির মাটিতে দাঁড়িয়েছে, কোনো প্রাণী দেখেছে, কিংবা গাছের ফল-ফসল খেয়েছে, প্রমাণ তার হাতেই আছে। আয়াত শুধু বলছে, সেটা পড়ে দেখুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Then Show Me Yours",
          "bn": "এবার তোমারটা দেখাও"
        },
        "p": [
          {
            "en": "The next verse turns the whole list into a challenge: this is the creation of Allah, so show Me what those besides Him have made (31:11). Ibn Kathir explains that everything named, the heavens and earth and all between them, comes from His power alone, with no partner sharing in it, and so the idols are invited to produce a single thing of their own. They cannot. The verse ends by calling those who set up rivals plainly lost, not out of insult but as a statement of fact: they are looking away from the one source of everything they use.",
            "bn": "পরের আয়াত গোটা তালিকাটিকে এক চ্যালেঞ্জে বদলে দেয়: এ তো আল্লাহর সৃষ্টি, তাঁকে ছাড়া আর কেউ কী বানিয়েছে আমাকে দেখাও (৩১:১১)। ইবন কাসীর বলেন, যা কিছুর নাম নেওয়া হলো, আসমান-জমিন আর এর মাঝের সব, তা একমাত্র তাঁরই কুদরত থেকে, এতে কোনো শরিক নেই; তাই মূর্তিগুলোকে ডাকা হচ্ছে নিজেদের বানানো একটা জিনিস হাজির করতে। তারা পারে না। আয়াত শেষ হয় যারা শরিক দাঁড় করায় তাদের স্পষ্ট পথভ্রষ্ট বলে, গালি হিসেবে নয়, বরং এক সত্য কথা হিসেবে: তারা যা কিছু ব্যবহার করে তার একমাত্র উৎস থেকে মুখ ফিরিয়ে আছে।"
          },
          {
            "en": "So the verse leaves the reader with a practice, not just a doctrine. Walk out under the open sky, feel the ground hold, watch a bird or a crawling thing, notice bread come from grain, and let each of these carry the mind back to the Maker. The mushrik in the story had the same evidence and looked past it; the believer is asked to look again and keep looking. To read creation this way is the beginning of both gratitude and worship, which is exactly where the sura is taking us.",
            "bn": "তাই আয়াত পাঠকের হাতে শুধু একটা আকীদা নয়, একটা অভ্যাসও তুলে দেয়। খোলা আকাশের নিচে বেরিয়ে আসুন, অনুভব করুন পায়ের নিচের মাটি কেমন স্থির হয়ে আছে। একটা পাখি বা মাটিতে চলে বেড়ানো কোনো ছোট প্রাণীর দিকে তাকান। খেয়াল করুন, শস্য থেকে রুটি আসছে। আর প্রতিটি জিনিস দেখে মনকে স্রষ্টার দিকে ফিরে যেতে দিন। কাহিনির মুশরিকের সামনেও একই প্রমাণ ছিল, কিন্তু সে তা পাশ কাটিয়ে গেছে। ঈমানদারকে বলা হচ্ছে আবার তাকাতে, আর তাকিয়েই থাকতে। সৃষ্টিকে এভাবে পড়াই শুকরিয়া আর ইবাদত দুটিরই শুরু, আর সূরাটি আমাদের ঠিক সেদিকেই নিয়ে যাচ্ছে।"
          }
        ]
      }
    ]
  },
  "31:12": {
    "sections": [
      {
        "h": {
          "en": "Wisdom After the Challenge",
          "bn": "চ্যালেঞ্জের পরে প্রজ্ঞা"
        },
        "p": [
          {
            "en": "The verse before closes on a challenge: this is the creation of Allah, so show Me what those besides Him have created (31:11). Then the surah turns from the sky, the mountains and the rain to a single man: wa-laqad atayna Luqmana al-hikma, and We certainly gave Luqman wisdom. The Muyassar paraphrases the whole verse in one breath: We gave a righteous servant from among Our servants, Luqman, wisdom, and We said to him, thank Allah for His favours upon you.",
            "bn": "আগের আয়াত শেষ হয় এক চ্যালেঞ্জে: এ হলো আল্লাহর সৃষ্টি, এবার আমাকে দেখাও তিনি ছাড়া অন্যরা কী সৃষ্টি করেছে (৩১:১১)। এরপর সূরা আকাশ, পাহাড় আর বৃষ্টির কথা থেকে সরে একজন মানুষের দিকে ফেরে: ওয়া লাকাদ আতাইনা লুকমানাল হিকমাহ, আর আমি অবশ্যই লুকমানকে প্রজ্ঞা দিয়েছিলাম। মুয়াসসার পুরো আয়াতটা এক নিঃশ্বাসে বলে দেয়: আমার বান্দাদের মধ্যে এক নেককার বান্দা লুকমানকে আমি প্রজ্ঞা দিয়েছিলাম, আর তাকে বলেছিলাম, তোমার উপর আল্লাহর যত নিয়ামত, তার জন্য তাঁর শোকর আদায় করো।"
          },
          {
            "en": "What that wisdom sounded like comes next. In 31:13 Luqman tells his son: O my son, do not associate anything with Allah; association is a great injustice. As-Sa'di says Allah mentions some of what shows Luqman's wisdom in that counsel, and so sets out the roots of wisdom and its great principles. Parts of the counsel are taken up at 31:14 and at 31:17 to 31:19. This verse holds the gift itself, given before a word of the counsel is spoken.",
            "bn": "সেই প্রজ্ঞা শুনতে কেমন, তা আসে ঠিক পরেই। ৩১:১৩ আয়াতে লুকমান ছেলেকে বলেন: হে আমার বৎস, আল্লাহর সঙ্গে কিছুকে শরিক কোরো না; নিশ্চয় শিরক বিরাট যুলম। সা'দী বলেন, এই উপদেশে আল্লাহ লুকমানের প্রজ্ঞার কিছু নিদর্শন উল্লেখ করেছেন, আর তাতেই প্রজ্ঞার মূল ও বড় বড় নীতি তুলে ধরেছেন। উপদেশের কিছু অংশের আলোচনা আছে ৩১:১৪ আয়াতে এবং ৩১:১৭ থেকে ৩১:১৯ আয়াতে। এ আয়াতে আছে দানটি নিজেই, যা দেওয়া হয়েছিল উপদেশের একটি কথা বলার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lineage, Era and Trade",
          "bn": "বংশ, যুগ আর পেশা"
        },
        "p": [
          {
            "en": "The verse names him and says nothing more of who he was. The commentaries fill the gap with reports, and the reports do not agree. Ibn Ishaq, as al-Qurtubi and al-Baghawi relay him, traces Luqman to Ba'ura' (al-Baghawi has Na'ur), son of Nahur, son of Tarih, who is Azar, the father of Ibrahim (AS). As-Suhayli, in al-Qurtubi, gives a different line and calls him a Nubian from Ayla. Wahb ibn Munabbih makes him the son of the sister of Ayyub (AS), and Muqatil the son of his maternal aunt.",
            "bn": "আয়াতটি তাঁর নাম বলে, তিনি কে ছিলেন সে বিষয়ে আর কিছু বলে না। তাফসীরগুলো সেই ফাঁক ভরে নানা বর্ণনায়, আর বর্ণনাগুলো এক কথা বলে না। কুরতুবী ও বাগাভীর বরাতে ইবন ইসহাক লুকমানের বংশ নিয়ে যান বাউরা পর্যন্ত (বাগাভীতে নাউর), তারপর নাহুর, তারপর তারিহ, যিনি আযর, ইবরাহীম (আঃ)-এর পিতা। কুরতুবীতে সুহাইলী ভিন্ন এক বংশধারা দেন এবং তাঁকে আইলার এক নুবীয় বলেন। ওয়াহব ইবন মুনাব্বিহের মতে তিনি আইয়ুব (আঃ)-এর বোনের ছেলে, আর মুকাতিলের মতে তাঁর খালাতো ভাই।"
          },
          {
            "en": "Al-Waqidi, in al-Baghawi and al-Qurtubi, makes him a judge among the Children of Israel, and Ibn Kathir notes others who place that judgeship in the time of Dawud (AS). Under the words it is said, al-Qurtubi adds that Luqman lived a thousand years and gave legal answers until Dawud (AS) was sent, then stopped, saying: should I not hold back, now that I have been spared the need? Even the trade differs: Khalid ar-Rab'i makes him a carpenter, Sa'id ibn al-Musayyib a tailor, others a shepherd.",
            "bn": "বাগাভী ও কুরতুবীতে ওয়াকিদী তাঁকে বনী ইসরাঈলের এক বিচারক বলেন, আর ইবন কাসীর জানান, অন্যরা সেই বিচারকাজকে দাউদ (আঃ)-এর যুগে স্থাপন করেন। 'বলা হয়' কথাটি জুড়ে কুরতুবী আরও আনেন: লুকমান হাজার বছর বেঁচে ছিলেন, দাউদ (আঃ) প্রেরিত হওয়া পর্যন্ত ফতোয়া দিতেন, তারপর থেমে যান। তাঁর কথা ছিল: আমার প্রয়োজন যখন মিটিয়ে দেওয়া হয়েছে, তখন কি আমি থেমে যাব না? পেশা নিয়েও কথা এক নয়: খালিদ আর-রাবঈর মতে কাঠমিস্ত্রি, সাঈদ ইবনুল মুসাইয়িবের মতে দর্জি, অন্যদের মতে রাখাল।"
          },
          {
            "en": "The reports also describe him, and that is said here once and plainly. Mujahid, in at-Tabari, calls him a Black slave with thick lips and cracked feet; Jabir ibn 'Abdullah, in Ibn Kathir, a short, flat-nosed man from Nubia. Both commentators carry what Sa'id ibn al-Musayyib told a Black man who came to him with a question: do not grieve because you are Black, for among the best of people were three of the Black people, Bilal, Mahja' the freed slave of 'Umar ibn al-Khattab, and Luqman the Wise, a Black Nubian with full lips.",
            "bn": "বর্ণনাগুলো তাঁর চেহারার কথাও বলে, আর এখানে তা একবারই সোজাসুজি বলা হলো। তাবারীতে মুজাহিদ বলেন, তিনি ছিলেন মোটা ঠোঁট আর ফাটা পায়ের এক কৃষ্ণাঙ্গ গোলাম। ইবন কাসীরে জাবির ইবন আবদুল্লাহ (রাঃ) বলেন, খাটো, চ্যাপ্টা নাকের, নুবা অঞ্চলের মানুষ। এই দুই তাফসীরেই আছে, এক কৃষ্ণাঙ্গ লোক সাঈদ ইবনুল মুসাইয়িবের কাছে কিছু জানতে এলে তিনি বলেন: কালো বলে দুঃখ কোরো না। মানুষের মধ্যে শ্রেষ্ঠদের তিনজন ছিলেন কৃষ্ণাঙ্গ: বিলাল (রাঃ), উমর ইবনুল খাত্তাবের (রাঃ) আযাদ করা গোলাম মাহজা' (রাঃ), আর লুকমান হাকীম, পুরু ঠোঁটের এক কালো নুবীয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Righteous Servant or Prophet",
          "bn": "নেককার বান্দা, নাকি নবী"
        },
        "p": [
          {
            "en": "Here lies the verse's main dispute. Ibn Kathir opens with it: the Salaf differed over whether Luqman was a prophet or a righteous servant without prophethood, and most held the second. In at-Tabari, Mujahid says Luqman was a righteous man and not a prophet, and Qatada that he was not a prophet and received no revelation. Sa'id ibn al-Musayyib, in Ibn Kathir and al-Qurtubi: Allah gave him wisdom and withheld prophethood from him. Al-Qurtubi calls this the view of the majority of the people of interpretation: he was a wali, a friend of Allah, not a prophet.",
            "bn": "এ আয়াতের মূল মতভেদ এখানেই। ইবন কাসীর এ দিয়েই শুরু করেন: লুকমান নবী ছিলেন, নাকি নবুওয়াত ছাড়া এক নেককার বান্দা, এ নিয়ে সালাফ মতভেদ করেছেন, আর বেশিরভাগ দ্বিতীয় মতের পক্ষে। তাবারীতে মুজাহিদ বলেন, লুকমান ছিলেন নেককার মানুষ, নবী নন; কাতাদা বলেন, তিনি নবী ছিলেন না, তাঁর কাছে ওহিও আসেনি। ইবন কাসীর ও কুরতুবীতে সাঈদ ইবনুল মুসাইয়িব: আল্লাহ তাঁকে প্রজ্ঞা দিয়েছেন, নবুওয়াত দেননি। কুরতুবী একে তাফসীরবিদদের সংখ্যাগরিষ্ঠের মত বলেন: তিনি ছিলেন ওলী, আল্লাহর বন্ধু, নবী নন।"
          },
          {
            "en": "The other view has one named holder. At-Tabari introduces it with the words others said he was a prophet, and gives a single report: 'Ikrima said, Luqman was a prophet. Al-Baghawi states that the scholars agreed he was wise and not a prophet, except 'Ikrima, who said he was one, and he was alone in this view. Al-Qurtubi names ash-Sha'bi beside 'Ikrima and draws the consequence: on their view, the wisdom in this verse would be prophethood. So the dispute runs through the verse's own key word, and how one reads al-hikma depends on which side one takes.",
            "bn": "অন্য মতের প্রবক্তা হিসেবে নাম আছে একজনেরই। তাবারী মতটি শুরু করেন 'অন্যরা বলেন, তিনি নবী ছিলেন' বলে, আর একটিমাত্র বর্ণনা আনেন: ইকরিমা বলেন, লুকমান নবী ছিলেন। বাগাভী জানান, আলেমরা একমত যে তিনি প্রজ্ঞাবান ছিলেন, নবী ছিলেন না, কেবল ইকরিমা ছাড়া। তিনি তাঁকে নবী বলেছেন, আর এ মতে তিনি একা। কুরতুবী ইকরিমার পাশে শা'বীর নামও আনেন, আর এর ফলটা দেখিয়ে দেন: তাঁদের মতে এ আয়াতের হিকমা মানে নবুওয়াত। ফলে মতভেদটা আয়াতের মূল শব্দটির ভেতর দিয়েই বয়ে যায়। আল-হিকমাকে কীভাবে পড়বেন, তা নির্ভর করে আপনি কোন মত নেন তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Weighing Leans",
          "bn": "পাল্লা যেদিকে ঝোঁকে"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the reasoning behind the majority. Some of the reports, he says, state outright that Luqman was not a prophet, and others point that way, because a man touched by slavery does not fit prophethood: messengers were sent from the noble lineages of their peoples. That is why most of the Salaf held he was not a prophet. The opposite view is transmitted only from 'Ikrima, if the chain to him is sound, for it comes through Jabir, who is Jabir ibn Yazid al-Ju'fi, and he is weak.",
            "bn": "সংখ্যাগরিষ্ঠ মতের পেছনের যুক্তি ইবন কাসীর খুলে বলেন। তাঁর ভাষায়, কিছু বর্ণনায় সরাসরিই আছে যে লুকমান নবী ছিলেন না, আর কিছু বর্ণনা সেদিকে ইঙ্গিত করে। কারণ যাঁকে দাসত্ব ছুঁয়েছে, তাঁর সঙ্গে নবুওয়াত মেলে না: রাসূলরা প্রেরিত হতেন নিজ নিজ কওমের সম্ভ্রান্ত বংশ থেকে। এ কারণেই সালাফের অধিকাংশ বলেছেন, তিনি নবী ছিলেন না। উল্টো মতটি কেবল ইকরিমা থেকে বর্ণিত, তাও যদি তাঁর পর্যন্ত সনদ সহীহ হয়। কেননা তা এসেছে জাবিরের মাধ্যমে, আর এই জাবির হলেন জাবির ইবন ইয়াযীদ আল-জু'ফী, যিনি দুর্বল।"
          },
          {
            "en": "Al-Qurtubi gives his own conclusion: the correct view is that he was a man made wise by the wisdom of Allah, and a judge among the Children of Israel. Ma'arif al-Qur'an takes the majority view as established and adds that the command be grateful could have reached him through ilham, the inspiration attributed to the friends of Allah. As-Sa'di declines to settle it: the commentators differed, and Allah mentions of him only that He gave him wisdom. The weighing is theirs, and it is reported here as theirs.",
            "bn": "কুরতুবী নিজের সিদ্ধান্ত জানান: সঠিক কথা হলো, তিনি ছিলেন আল্লাহর দেওয়া প্রজ্ঞায় প্রজ্ঞাবান এক মানুষ, আর বনী ইসরাঈলের এক বিচারক। মাআরিফুল কুরআন সংখ্যাগরিষ্ঠের মতকে প্রতিষ্ঠিত ধরে নিয়ে যোগ করে: 'শোকর করো' আদেশটি তাঁর কাছে পৌঁছে থাকতে পারে ইলহামের মাধ্যমে, যে অন্তর্প্রেরণা আল্লাহর ওলীদের বেলায় বলা হয়। সা'দী মীমাংসায় যান না। তাঁর কথা: তাফসীরকারেরা মতভেদ করেছেন, আর আল্লাহ তাঁর সম্পর্কে কেবল এটুকুই বলেছেন যে তাঁকে প্রজ্ঞা দিয়েছেন। ওজন করার কাজটা তাঁদের, আর এখানে তা তাঁদের নামেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Held at a Distance",
          "bn": "দূরে রাখা কয়েকটি বর্ণনা"
        },
        "p": [
          {
            "en": "Ibn Kathir also relays, from Ibn Abi Hatim, a report from Qatada that Luqman was offered a choice between prophethood and wisdom and chose wisdom. He calls it a strange report, whose narrator Sa'id ibn Bashir has a weakness for which he was criticised, and sets beside it Sa'id ibn Abi 'Aruba's report from Qatada: understanding in Islam; he was not a prophet. Al-Baghawi gives the choice under the words some said, and Ma'arif al-Qur'an, after Ibn Kathir, calls it unusual. Nothing here rests on it.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে কাতাদার একটি বর্ণনাও আনেন: লুকমানকে নবুওয়াত ও প্রজ্ঞার মধ্যে বেছে নিতে বলা হয়েছিল, আর তিনি প্রজ্ঞা বেছে নেন। তিনি একে অদ্ভুত বর্ণনা বলেন, যার বর্ণনাকারী সাঈদ ইবন বাশীরের দুর্বলতার জন্য তাঁর সমালোচনা হয়েছে। এর পাশে রাখেন সাঈদ ইবন আবী আরূবার সূত্রে কাতাদার কথা: ইসলামের সমঝ; তিনি নবী ছিলেন না। বাগাভী বেছে নেওয়ার কথাটি আনেন 'কেউ কেউ বলেন' বলে, আর মাআরিফুল কুরআন ইবন কাসীরের অনুসরণে একে অস্বাভাবিক বলে। এখানে কিছুই এর উপর দাঁড় করানো হয়নি।"
          },
          {
            "en": "One report goes further, to the Prophet ﷺ himself. Al-Qurtubi brings it under the words it is narrated, from Ibn 'Atiyya with an addition from ath-Tha'labi: a report traced to Ibn 'Umar and ascribed to the Prophet ﷺ, concerning Luqman's standing. Al-Baghawi tells a version under it is narrated, ascribed to no one. Neither gives a chain or a grading, so it is only mentioned here: it is not retold, and nothing in this article is built on it.",
            "bn": "একটি বর্ণনা আরও এগিয়ে নবী ﷺ পর্যন্ত পৌঁছায়। কুরতুবী একে আনেন 'বর্ণিত আছে' বলে, ইবন আতিয়্যা থেকে, সঙ্গে সা'লাবীর একটি সংযোজন: ইবন উমর (রাঃ)-এর সূত্রে নবী ﷺ-এর দিকে সম্বন্ধিত এক বর্ণনা, লুকমানের মর্যাদা নিয়ে। বাগাভী এর একটি রূপ আনেন 'বর্ণিত আছে' বলে, কারও দিকে সম্বন্ধ না করে। কেউই সনদ বা মান উল্লেখ করেননি। তাই এখানে কেবল এর উল্লেখ রইল। বর্ণনাটি পুনরায় বলা হয়নি, আর এ লেখার কিছুই এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Understanding, Intellect, Right Speech",
          "bn": "সমঝ, বুদ্ধি, সঠিক কথা"
        },
        "p": [
          {
            "en": "What, then, was the wisdom? At-Tabari answers first: Allah gave Luqman understanding in religion, intellect, and rightness in speech, and he says the people of interpretation said the same. His chains from Mujahid give those three, without prophethood; another gives the single word al-sawab, rightness, and one transmitter adds, rightness outside prophethood. Qatada: understanding in Islam. Two further glosses from Mujahid stand apart: the Qur'an, in a chain with an unnamed link, and al-amana, trustworthiness.",
            "bn": "তাহলে প্রজ্ঞাটা কী ছিল? তাবারী আগে উত্তর দেন: আল্লাহ লুকমানকে দিয়েছিলেন দ্বীনের সমঝ, বুদ্ধি আর কথায় সঠিকতা। তিনি জানান, তাফসীরবিদরাও এমনই বলেছেন। মুজাহিদ থেকে তাঁর সনদগুলো এই তিনটি জিনিসই দেয়, সঙ্গে 'নবুওয়াত ছাড়া' কথাটি। আরেক সনদে আছে একটিমাত্র শব্দ, আস-সাওয়াব, সঠিকতা; একজন বর্ণনাকারী যোগ করেন, নবুওয়াতের বাইরের সঠিকতা। কাতাদা বলেন: ইসলামের সমঝ। মুজাহিদের আরও দুটি ব্যাখ্যা আলাদা ধরনের। একটি হলো কুরআন, এমন সনদে যার এক বর্ণনাকারীর নাম নেই। অন্যটি আল-আমানাহ, বিশ্বস্ততা।"
          },
          {
            "en": "Later commentators widen the circle. Al-Baghawi: intellect, knowledge and acting on it, and rightness in affairs. Al-Qurtubi: rightness in beliefs, understanding of religion, and intellect. Ibn Kathir: understanding, knowledge and expression, which his abridged English renders as eloquence. The Muyassar folds the early answer into its paraphrase: understanding of religion, soundness of intellect and rightness in speech. Taken together, the glosses reach from the tongue to the mind, to belief and to deeds, since al-Baghawi puts acting on knowledge inside the word itself.",
            "bn": "পরের তাফসীরকারেরা পরিধিটা বাড়ান। বাগাভী: বুদ্ধি, জ্ঞান ও সেই জ্ঞান অনুযায়ী আমল, আর কাজকর্মে সঠিকতা। কুরতুবী: আকীদায় সঠিকতা, দ্বীনের সমঝ ও বুদ্ধি। ইবন কাসীর: বোধ, জ্ঞান ও প্রকাশক্ষমতা, যাকে তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ বাগ্মিতা বলে অনুবাদ করে। মুয়াসসার প্রথম যুগের উত্তরটিই নিজের ভাষ্যে গেঁথে নেয়: দ্বীনের সমঝ, সুস্থ বুদ্ধি ও কথায় সঠিকতা। সব মিলিয়ে ব্যাখ্যাগুলো জিহ্বা থেকে মন, বিশ্বাস আর আমল পর্যন্ত ছড়িয়ে যায়, কারণ বাগাভী জ্ঞান অনুযায়ী আমলকে শব্দটির ভেতরেই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Learned, Yet Not Wise",
          "bn": "আলেম, তবু প্রাজ্ঞ নন"
        },
        "p": [
          {
            "en": "As-Sa'di draws the sharpest line. Hikma, he says, is knowing the truth as it truly is, together with its wisdom: knowledge of the rulings and of the inner reasons and soundness within them. Then comes the sentence that carries his point: a person may be learned and still not be wise. Wisdom requires knowledge, and action as well, and for that reason, he says, it has been explained as beneficial knowledge and righteous deeds. On his account knowing alone does not reach the word; what is known has to be lived.",
            "bn": "সবচেয়ে স্পষ্ট রেখাটি টানেন সা'দী। তাঁর মতে হিকমা হলো সত্যকে তার প্রকৃত রূপে জানা, সঙ্গে তার ভেতরের প্রজ্ঞাও জানা: বিধিবিধানের জ্ঞান, আর সেগুলোর ভেতরে থাকা রহস্য ও সুদৃঢ়তার পরিচয়। তারপর আসে তাঁর মূল বাক্য: মানুষ আলেম হয়েও প্রাজ্ঞ না হতে পারে। প্রজ্ঞা জ্ঞান দাবি করে, আমলও দাবি করে। এ কারণেই, তিনি বলেন, হিকমার ব্যাখ্যা করা হয়েছে উপকারী জ্ঞান ও নেক আমল দিয়ে। তাঁর হিসাবে কেবল জানলেই এ শব্দের নাগাল মেলে না। যা জানা হলো, তা জীবনে নামাতে হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an counts the word: hikma occurs in the Qur'an twenty times, carrying wisdom, knowledge, reason, forbearance, patience, prophethood and correctness of opinion. It quotes Abu Hayyan, for whom hikma is speech that teaches a lesson which goes down into the heart and is kept and passed on, and Ibn 'Abbas: intellect, understanding and intelligence. It sees no contradiction among the meanings, and closes on Thanawi's rendering: knowledge that has been put into practice. The same word, given to Dawud (AS), is taken up at 38:20.",
            "bn": "মাআরিফুল কুরআন শব্দটা গুনে দেখায়: কুরআনে হিকমা এসেছে বিশ বার, অর্থ বহন করে প্রজ্ঞা, জ্ঞান, বুদ্ধি, সহনশীলতা, ধৈর্য, নবুওয়াত ও মতের নির্ভুলতা। সেখানে আবু হাইয়ানের কথা আছে: হিকমা এমন কথা, যার শিক্ষা অন্তরে গিয়ে বসে, মানুষ তা ধরে রাখে এবং অন্যের কাছে পৌঁছে দেয়। আছে ইবন আব্বাস (রাঃ)-এর কথাও: বুদ্ধি, বোধ ও মেধা। এসব অর্থের মধ্যে সেখানে কোনো বিরোধ দেখা হয় না, আর আলোচনা শেষ হয় থানভীর ব্যাখ্যায়: যে জ্ঞান বাস্তবে আমলে আনা হয়েছে। দাউদ (আঃ)-কে দেওয়া একই শব্দের আলোচনা আছে ৩৮:২০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sayings Kept Under His Name",
          "bn": "তাঁর নামে রক্ষিত কথা"
        },
        "p": [
          {
            "en": "The commentaries also keep sayings that show the wisdom at work. At-Tabari, from 'Amr ibn Qays, has a man who once grazed sheep with Luqman ask what raised him so high, and the answer comes: truthful speech, and silence about what does not concern me. Al-Qurtubi notes that Luqman's sayings are many. Asked which people are worst, he said: the one who does not care if people see him doing wrong. Al-Qurtubi adds that this too is, in meaning, traced to the Prophet ﷺ, and cites a hadith that is general and not attached to this verse.",
            "bn": "তাফসীরগুলো এমন কিছু কথাও ধরে রেখেছে, যাতে প্রজ্ঞাটা কাজে দেখা যায়। তাবারী আমর ইবন কাইসের সূত্রে আনেন, একসময় লুকমানের সঙ্গে ভেড়া চরাত এমন একজন তাঁকে জিজ্ঞেস করে, কিসে তিনি এত উঁচুতে উঠলেন। উত্তর আসে: সত্য কথা, আর যা আমার কাজের নয় তা নিয়ে চুপ থাকা। কুরতুবী বলেন, লুকমানের প্রজ্ঞার কথা অনেক। সবচেয়ে মন্দ মানুষ কে, জিজ্ঞেস করা হলে তিনি বলেন: সেই লোক, মানুষ তাকে মন্দ কাজ করতে দেখল কি না, তাতে যার কিছু যায় আসে না। কুরতুবী যোগ করেন, এ কথাও অর্থের দিক থেকে নবী ﷺ পর্যন্ত পৌঁছায়, আর একটি হাদীস আনেন। হাদীসটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih (6069): Narrated Abu Huraira: I heard Allah's Messenger (ﷺ) saying. \"All the sins of my followers will be forgiven except those of the Mujahirin (those who commit a sin openly or disclose their sins to the people). An example of such disclosure is that a person commits a sin at night and though Allah screens it from the public, then he comes in the morning, and says, 'O so-and-so, I did such-and-such (evil) deed yesterday,' though he spent his night screened by his Lord (none knowing about his sin) and in the morning he removes Allah's screen from himself.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে (৬০৬৯) হাদীসটি এনেছেন। আবু হুরায়রা (রাঃ) বলেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: \"আমার উম্মতের সবাই ক্ষমা পাবে, কেবল যারা প্রকাশ্যে গুনাহ জাহির করে তারা ছাড়া। আর নির্লজ্জতার মধ্যে এটাও পড়ে: কেউ রাতে কোনো কাজ করল, তারপর সকাল হলো, অথচ আল্লাহ তা ঢেকে রেখেছেন। তখন সে বলে, অমুক, আমি গতরাতে এই এই করেছি। অথচ তার রব সারারাত তা ঢেকে রেখেছিলেন, আর সকালে সে নিজেই নিজের উপর থেকে আল্লাহর পর্দা সরিয়ে দেয়।\" (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks Inside the Gift",
          "bn": "দানের ভেতরেই শোকর"
        },
        "p": [
          {
            "en": "Then an-ushkur li-llah, be grateful to Allah. At-Tabari paraphrases: praise Allah for the bounty He gave you, and makes the clause an explanation of the wisdom itself, since part of the wisdom Luqman was given was his thanking Allah for what He gave him. Al-Qurtubi gives two readings of the particle an: explanatory, meaning We said to him, be grateful; or forming a verbal noun, like Sibawayh's I wrote to him that he should stand, a reading Sibawayh thinks far-fetched. Az-Zajjaj reads purpose: We gave Luqman wisdom so that he would thank Allah.",
            "bn": "তারপর আনিশকুর লিল্লাহ, আল্লাহর শোকর আদায় করো। তাবারীর ব্যাখ্যা: আল্লাহ তোমাকে যে অনুগ্রহ দিয়েছেন, তার জন্য তাঁর হামদ করো। আর বাক্যাংশটিকে তিনি প্রজ্ঞারই ব্যাখ্যা বানান, কারণ লুকমানকে যে প্রজ্ঞা দেওয়া হয়েছিল, আল্লাহর দানের জন্য তাঁর শোকর ছিল তারই অংশ। কুরতুবী 'আন' অব্যয়টির দুটি পাঠ দেখান। এক, ব্যাখ্যাসূচক: অর্থাৎ আমি তাকে বললাম, শোকর করো। দুই, ক্রিয়াকে বিশেষ্যে পরিণত করা, যেমন সিবাওয়াইহের উদাহরণ, আমি তাকে লিখলাম যে সে উঠুক; এ পাঠকে সিবাওয়াইহ দূরবর্তী মনে করেন। যাজ্জাজ উদ্দেশ্যের অর্থে পড়েন: আমি লুকমানকে প্রজ্ঞা দিলাম, যাতে সে আল্লাহর শোকর করে।"
          },
          {
            "en": "Al-Qurtubi records one more reading under the words it is said: he was told to give thanks, he gave thanks, and he was wise by his thanks. Ma'arif al-Qur'an, taking the command as the content of the wisdom, concludes that gratitude for Allah's blessings is the greatest wisdom. Ibn Kathir names what the thanks were for: the favour by which Allah singled him out among his kind and his time. Al-Qurtubi defines thanks to Allah as obeying His commands, and as-Sa'di gives its purpose: that Allah bless the gift for him and increase him from His bounty.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি জুড়ে আরও একটি পাঠ আনেন: তাঁকে শোকর করতে বলা হলো, তিনি শোকর করলেন, আর সেই শোকরেই তিনি প্রজ্ঞাবান হলেন। মাআরিফুল কুরআন আদেশটিকে প্রজ্ঞারই বিষয়বস্তু ধরে সিদ্ধান্ত টানে: আল্লাহর নিয়ামতের শোকরই সবচেয়ে বড় প্রজ্ঞা। শোকর কিসের জন্য, ইবন কাসীর তা বলেন: সেই অনুগ্রহের জন্য, যা দিয়ে আল্লাহ তাঁকে তাঁর সমগোত্রীয় ও সমকালীন মানুষের মধ্যে আলাদা করেছিলেন। কুরতুবীর সংজ্ঞায় আল্লাহর শোকর হলো তাঁর আদেশের আনুগত্য। আর সা'দী এর উদ্দেশ্য বলেন: যাতে আল্লাহ সেই দানে তাঁর জন্য বরকত দেন এবং নিজ অনুগ্রহ থেকে আরও বাড়িয়ে দেন।"
          },
          {
            "en": "The verse then says where thanks and its refusal land. At-Tabari: whoever thanks Allah thanks for himself, since Allah rewards that thanks abundantly and saves him by it from ruin; whoever denies the favour harms himself. Allah has no need of the thanks, which adds nothing to His authority, as denial takes nothing from His dominion. Hamid, he says, means praised in every state, whether the servant denies His favours or gives thanks. The same close is discussed at 27:40 and 35:15; here it returns the gift to where it began, with Allah.",
            "bn": "এরপর আয়াত বলে দেয়, শোকর আর নাশোকরি কোথায় গিয়ে পড়ে। তাবারী: যে আল্লাহর শোকর করে, সে নিজের জন্যই করে, কারণ আল্লাহ সেই শোকরের বিনিময়ে প্রচুর সওয়াব দেন এবং এর মাধ্যমে তাকে ধ্বংস থেকে বাঁচান। আর যে নিয়ামত অস্বীকার করে, সে নিজেরই ক্ষতি করে। শোকরের কোনো প্রয়োজন আল্লাহর নেই। শোকর তাঁর কর্তৃত্বে কিছু যোগ করে না, যেমন অস্বীকারে তাঁর রাজত্ব থেকে কিছু কমে না। আর হামীদ, তিনি বলেন, মানে সব অবস্থায় প্রশংসিত, বান্দা তাঁর নিয়ামত অস্বীকার করুক বা শোকর করুক। একই সমাপ্তির আলোচনা আছে ২৭:৪০ ও ৩৫:১৫ আয়াতে। এখানে তা দানকে ফিরিয়ে নেয় সেখানে, যেখান থেকে তার শুরু: আল্লাহর কাছে।"
          }
        ]
      }
    ]
  },
  "31:13": {
    "sections": [
      {
        "h": {
          "en": "Wisdom Passed to a Child",
          "bn": "সন্তানের হাতে তুলে দেওয়া প্রজ্ঞা"
        },
        "p": [
          {
            "en": "Wa idh qala Luqmanu li-bnihi: and when Luqman said to his son. At-Tabari hears an unspoken command in front of it, addressed to the Prophet ﷺ: remember, Muhammad, when Luqman said this. Az-Zajjaj, whom al-Qurtubi quotes, ties the clause to 31:12 instead: We gave Luqman wisdom when he said to his son. An-Nahhas thought this a mistake, because the sentence has an and in it that prevents the join. One reading opens a new scene. The other keeps the scene inside the gift.",
            "bn": "ওয়া ইয কালা লুকমানু লিবনিহী: আর যখন লুকমান তাঁর ছেলেকে বললেন। তাবারীর মতে এর আগে একটি আদেশ উহ্য আছে, নবী ﷺ-কে লক্ষ্য করে: হে মুহাম্মাদ, স্মরণ করুন, যখন লুকমান এ কথা বলেছিলেন। কুরতুবী যাজ্জাজের কথা আনেন। তিনি অংশটি জুড়ে দেন ৩১:১২ আয়াতের সঙ্গে: আমি লুকমানকে প্রজ্ঞা দিলাম, যখন তিনি ছেলেকে বললেন। নাহহাস একে ভুল মনে করেন, কারণ বাক্যে একটি 'আর' আছে, যা এভাবে জোড়া দিতে বাধা দেয়। এক পাঠে নতুন দৃশ্য শুরু হয়। অন্য পাঠে দৃশ্যটা সেই দানের ভেতরেই থাকে।"
          },
          {
            "en": "The verse names an act and calls it a great wrong. It licenses nothing against any living person or community, and this article gives that name to no person and no faith. Ibn 'Ashur's first reading also keeps the scene inside the gift: Allah gave Luqman wisdom when he spoke to his son, so the counsel explains part of that wisdom. Ar-Razi sees a rise between the verses. Be grateful, in 31:12, points to a man complete in himself; this verse points to one who helps complete others. Who Luqman was, and whether he was a prophet, is told in the reflection on 31:12.",
            "bn": "আয়াতটি একটি কাজের নাম নেয় আর তাকে মহা জুলুম বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই, আর এ লেখা কোনো মানুষ বা কোনো ধর্মকে সেই নাম দেয় না। ইবন আশূরের প্রথম পাঠেও দৃশ্যটা সেই দানের ভেতরেই থাকে: লুকমান যখন ছেলেকে এ কথা বললেন, তখন আল্লাহ তাঁকে প্রজ্ঞা দিয়েছেন। তাই এই নসিহত সেই প্রজ্ঞারই কিছুটা খুলে দেখায়। রাযী দুই আয়াতের মাঝে একটা উপরে ওঠা দেখেন। ৩১:১২ আয়াতের 'কৃতজ্ঞ হও' ইঙ্গিত করে নিজে পূর্ণ হওয়ার দিকে, আর এ আয়াত ইঙ্গিত করে অন্যকে পূর্ণ করার দিকে। লুকমান কে ছিলেন, নবী ছিলেন কি না, সে কথা ৩১:১২ আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "While He Was Admonishing Him",
          "bn": "নসিহত করার মুহূর্তে"
        },
        "p": [
          {
            "en": "Wa huwa ya'izuhu: while he was admonishing him. Al-Alusi passes on two definitions of the word wa'z. Ar-Raghib calls it restraint joined with a warning. Al-Khalil calls it reminding someone of what is good, in a way that softens the heart. As-Sa'di describes what Luqman did in words that hold the two together: he commanded and he forbade, and he joined that to encouragement and to warning.",
            "bn": "ওয়া হুয়া ইয়াইযুহূ: তখন তিনি তাকে নসিহত করছিলেন। আলূসী ওয়ায শব্দটির দুটি সংজ্ঞা আনেন। রাগিবের মতে এ হলো সতর্কবাণী মিশিয়ে বারণ করা। খলীলের মতে এ হলো ভালো কথা এমনভাবে মনে করিয়ে দেওয়া, যাতে মন নরম হয়। লুকমান কী করেছিলেন, সা'দী তা এমন কথায় বলেন যাতে দুটোই ধরা থাকে: তিনি আদেশ করেছেন, নিষেধও করেছেন, আর তার সঙ্গে জুড়েছেন উৎসাহ ও সতর্কতা।"
          },
          {
            "en": "Al-Biqa'i hears repetition in the clause: the wording shows that the admonishing happened again and again. He glosses it as advising the son with what benefits him, softening his heart and refining his soul, and he finds in the verse an urging to teach one's own child. This article adds an observation of its own: the verse tells us how the father was speaking before it tells us what he said.",
            "bn": "বিকাঈ এ অংশে পুনরাবৃত্তি শোনেন। তাঁর মতে বলার ধরনটাই দেখায়, নসিহতটা বারবার হয়েছে। অর্থ করতে গিয়ে তিনি বলেন, লুকমান ছেলেকে এমন উপদেশ দিচ্ছিলেন যা তার কাজে লাগে, তার মন নরম করে, তার স্বভাবকে মার্জিত করে। নিজের সন্তানকে শেখানোর তাগিদও তিনি এ আয়াতে পান। এ লেখার নিজের একটি পর্যবেক্ষণ: বাবা কী বললেন, তার আগে আয়াত জানায় তিনি কীভাবে বলছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Son With Many Names",
          "bn": "এক ছেলের নানা নাম"
        },
        "p": [
          {
            "en": "The verse does not name the son. The commentaries offer names, and they do not agree. As-Suhayli, in al-Qurtubi and Ibn Kathir, says Tharan. Al-Kalbi says Mishkam, and an-Naqqash relays An'am. Ibn 'Ashur notes the disagreement and says there is no call to go into it. These are reports, and nothing in the counsel depends on them. What the verse keeps is the tie itself: his son.",
            "bn": "আয়াত ছেলেটির নাম বলে না। তাফসীরগুলো নাম দেয়, আর সেগুলো মেলে না। কুরতুবী ও ইবন কাসীরে সুহাইলীর কথা: নাম ছিল সারান। কালবী বলেন মিশকাম, নাক্কাশ আনেন আনআম। ইবন আশূর মতভেদের কথা জানিয়ে বলেন, এর ভেতরে যাওয়ার দরকার নেই। এগুলো বর্ণনা মাত্র, নসিহতের কোনো কিছু এর উপর দাঁড়িয়ে নেই। আয়াত ধরে রেখেছে শুধু সম্পর্কটা: তাঁর ছেলে।"
          },
          {
            "en": "They differ also about where he stood in faith. Al-Qushayri, in al-Qurtubi, reports that the son and Luqman's wife were both disbelievers, and that Luqman kept admonishing them until both accepted Islam. Ibn 'Ashur ascribes to most commentators the view that the son associated others with Allah until he came to believe in Him alone. Tantawi and al-Alusi give both views under the words it is said; in the second, he was already a Muslim. Tantawi then explains the prohibition as holding to the faith he had, and al-Alusi as a warning against falling into shirk later.",
            "bn": "ছেলেটির ঈমানের অবস্থা নিয়েও মতভেদ আছে। কুরতুবীতে কুশাইরীর বর্ণনা: ছেলে ও লুকমানের স্ত্রী দুজনেই কাফির ছিলেন, আর লুকমান তাঁদের নসিহত করতে থাকেন, শেষে দুজনেই ইসলাম গ্রহণ করেন। ইবন আশূর অধিকাংশ মুফাসসিরের মত হিসেবে জানান, ছেলেটি শিরকে ছিল, পরে এক আল্লাহর উপর ঈমান আনে। তানতাবী ও আলূসী দুটি মতই আনেন 'বলা হয়' কথাটি দিয়ে। দ্বিতীয় মতে সে আগে থেকেই মুসলিম ছিল। তখন তানতাবীর কাছে নিষেধের মানে, যে ঈমানে আছ তাতে অটল থাকো। আলূসীর কাছে এ হলো সতর্কবাণী, সামনে যেন শিরকে না পড়ে।"
          },
          {
            "en": "The first side argues from the verse. Al-Qurtubi says the words do not associate point that way. Ibn 'Ashur gives the rule behind it: in principle, a person is forbidden something while he is doing it or is close to doing it, and not something absent from him. The second side reads a prohibition that guards what is already there. The verse itself, as this article reads it, leaves both the son's state and his answer untold.",
            "bn": "প্রথম পক্ষ যুক্তি আনে আয়াত থেকেই। কুরতুবী বলেন, 'শিরক কোরো না' কথাটাই সেদিকে ইঙ্গিত করে। ইবন আশূর পেছনের নিয়মটা জানান: মূলত মানুষকে সেই কাজ থেকেই নিষেধ করা হয়, যা সে করছে বা করার কাছাকাছি আছে। যা তার মধ্যে নেই, তা থেকে নয়। দ্বিতীয় পক্ষের কাছে এ নিষেধ যা আছে তাকেই পাহারা দেয়। এ লেখার পাঠে আয়াত নিজে ছেলের অবস্থাও বলে না, তার জবাবও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Word, Grown Son",
          "bn": "বড় ছেলেকে ছোট্ট ডাক"
        },
        "p": [
          {
            "en": "Ya bunayya: my dear son. Bunayy is the small form of ibn, son. Al-Qurtubi says it has the shape of a diminutive without its literal sense; it is there for tenderness, as people say to a man, my little brother. Tantawi hears compassion and love in it, and eagerness for the son's good. Ibn 'Ashur says it puts a grown listener in a small child's place to express affection. In a moment of counsel, he adds, it hints that the advice is pure, and so it urges the son to follow it.",
            "bn": "ইয়া বুনাইয়্যা: হে আমার বাছা। বুনাই হলো ইবন, অর্থাৎ ছেলে শব্দের ছোট রূপ। কুরতুবী বলেন, শব্দের গড়নটা ছোট করার, কিন্তু আসল অর্থে ছোট করা নয়। এটি এসেছে মমতার জন্য, যেমন বড় মানুষকেও আদর করে বলা হয়, ভাইটি আমার। তানতাবী এতে শোনেন দরদ আর ভালোবাসা, ছেলের ভালোর জন্য ব্যাকুলতা। ইবন আশূর বলেন, স্নেহ বোঝাতে বড় শ্রোতাকে এখানে ছোটর জায়গায় বসানো হয়েছে। নসিহতের সময় এ ডাক আরও জানায় যে উপদেশটা খাঁটি, আর তাতে ছেলে তা মানতে উৎসাহ পায়।"
          },
          {
            "en": "The son was right there, so why call him at all? Ibn 'Ashur answers that the call asks for his mind to be present, because what follows matters. Al-Biqa'i says Luqman used the dearest form of address, with mercy and tenderness, so that the advice would be more readily accepted. How the word is built, and how its last vowel is recited, is explained in the reflection on 11:42.",
            "bn": "ছেলে তো সামনেই ছিল, তবে ডাকা কেন? ইবন আশূরের জবাব: এ ডাক তার মনটাকে হাযির হতে বলে, কারণ সামনের কথাটা জরুরি। বিকাঈ বলেন, লুকমান দয়া আর মমতা দেখিয়ে সবচেয়ে প্রিয় সম্বোধনটিই বেছে নেন, যাতে উপদেশ সহজে কবুল হয়। শব্দটি কীভাবে গড়া, আর এর শেষ স্বর কীভাবে পড়া হয়, তা ১১:৪২ আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Thing He Said",
          "bn": "সবার আগে যা বললেন"
        },
        "p": [
          {
            "en": "La tushrik bi-llah: do not associate anything with Allah. Ibn Kathir explains why this comes first. Luqman was advising the person dearest to him, who had the most right to the best he knew, so he began by telling him to worship Allah alone. For ar-Razi too, he started with what matters most. Ibn 'Ashur thinks of a soul being prepared for growth: it must first be emptied of what corrupts it, because sound belief is the root of sound action. What he builds on that root follows in 31:16 to 31:19.",
            "bn": "লা তুশরিক বিল্লাহ: আল্লাহর সঙ্গে কোনো কিছুকে শরিক কোরো না। এ কথা আগে কেন, ইবন কাসীর তা বোঝান। লুকমান উপদেশ দিচ্ছিলেন তাঁর সবচেয়ে প্রিয় মানুষকে, যে তাঁর জানা সেরা জিনিসটির সবচেয়ে বড় হকদার। তাই শুরু করলেন এক আল্লাহর ইবাদতের কথা দিয়ে। রাযী বলেন, তিনি শুরু করেছেন সবচেয়ে জরুরি কথা দিয়ে। ইবন আশূর ভাবেন এমন এক মনের কথা, যাকে গড়ে তোলা হবে। যা তাকে নষ্ট করে, আগে তা থেকে তাকে খালি করতে হয়, কারণ সঠিক বিশ্বাসই সঠিক আমলের মূল। সেই মূলের উপর তিনি যা গড়েন, তা আছে ৩১:১৬ থেকে ৩১:১৯ আয়াতে।"
          },
          {
            "en": "How far does the prohibition reach? As-Sam'ani says: do not make anyone equal to Allah in lordship. Tantawi spreads it over the whole of life, not in your worship, nor in your words, nor in your deeds. Al-Biqa'i includes what is open and what is hidden. Abu as-Su'ud and al-Alusi mention that some paused after do not associate and read bi-llahi as an oath: by Allah, shirk is a great wrong. Al-Alusi finds the familiar reading evident.",
            "bn": "নিষেধটা কত দূর যায়? সামআনী বলেন, রব হওয়ার ব্যাপারে কাউকে আল্লাহর সমান কোরো না। তানতাবী একে ছড়িয়ে দেন গোটা জীবনের উপর: ইবাদতে নয়, কথায় নয়, কাজেও নয়। বিকাঈ এতে প্রকাশ্য আর গোপন দুটোই ধরেন। আবুস সুঊদ ও আলূসী জানান, কেউ কেউ 'শিরক কোরো না' বলে থেমে বিল্লাহি শব্দটিকে কসম হিসেবে পড়েছেন: আল্লাহর কসম, শিরক মহা জুলুম। আলূসীর কাছে পরিচিত পাঠটিই স্পষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Wronged by It",
          "bn": "জুলুমটা হয় কার উপর"
        },
        "p": [
          {
            "en": "Inna sh-shirka la-zulmun 'azim: shirk is a great wrong. Tantawi and Abu as-Su'ud read this as the reason for the prohibition, so it does not stand as a bare order. Why wrong? As-Sam'ani defines zulm as putting a thing where it does not belong, and whoever associates another with Allah has done that. At-Tabari's gloss is brief and looks at the tongue: a grave error in speech.",
            "bn": "ইন্নাশ শিরকা লাযুলমুন আযীম: শিরক এক মহা জুলুম। তানতাবী ও আবুস সুঊদ একে পড়েন নিষেধের কারণ হিসেবে। অর্থাৎ নিষেধটা শুধু একটা হুকুম হয়ে থাকেনি। জুলুম কেন? সামআনীর সংজ্ঞায় জুলুম হলো কোনো জিনিসকে এমন জায়গায় রাখা, যা তার জায়গা নয়। যে আল্লাহর সঙ্গে অন্যকে শরিক করে, সে ঠিক তা-ই করে। তাবারীর ব্যাখ্যা ছোট, আর তা তাকায় মুখের কথার দিকে: কথার এক গুরুতর ভুল।"
          },
          {
            "en": "And who is wronged? The Muyassar answers inside its paraphrase: do not associate anything with Allah, for then you wrong yourself. Al-Mawardi says the same. As-Sa'di explains the hurt. Allah created a person to worship Him alone, and he takes his own noble self and makes it serve what is worth nothing. Ibn 'Ashur counts four who are wronged: the Creator, in His rights; the person himself; the people of true faith, since it leads to their being persecuted; and the truth of things, which it turns upside down.",
            "bn": "আর জুলুমটা হয় কার উপর? মুয়াসসার অর্থ বলতে গিয়েই জবাব দেয়: আল্লাহর সঙ্গে শরিক কোরো না, তাহলে নিজের উপরই জুলুম করবে। মাওয়ার্দীও তা-ই বলেন। ক্ষতিটা সা'দী খুলে বলেন। আল্লাহ মানুষকে সৃষ্টি করেছেন শুধু তাঁর ইবাদতের জন্য, অথচ সে নিজের সম্মানিত সত্তাটাকে এমন কিছুর গোলাম বানায় যার কোনো মূল্য নেই। ইবন আশূর চারটি দিক গোনেন: স্রষ্টার হকের উপর জুলুম, মানুষের নিজের উপর জুলুম, সত্যিকার ঈমানদারদের উপর জুলুম, কারণ এর জেরে তাঁরা নির্যাতিত হন, আর জিনিসের সত্যতার উপর জুলুম, কারণ শিরক তা উল্টে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Worship Could Never Belong",
          "bn": "ইবাদত যেখানে কখনো মানায় না"
        },
        "p": [
          {
            "en": "Why great? Ar-Razi answers with two ordinary men. Take Zayd's money and give it to 'Amr, and you have done wrong, because the money is in the wrong hand. Yet it is possible for that money to be 'Amr's, through an earlier sale or a later transfer. Worship is different. To give it to anyone besides Allah puts it where it does not belong and never could belong, since no one else can ever be a true object of worship. That, for him, is what the word great adds.",
            "bn": "মহা কেন? রাযী জবাব দেন দুজন সাধারণ মানুষের উদাহরণে। যায়দের টাকা নিয়ে আমরকে দিলে তা জুলুম, কারণ টাকাটা ভুল হাতে গেছে। তবু সেই টাকা আমরের হওয়া সম্ভব, আগের কোনো বিক্রিতে বা পরে মালিকানা বদলে। ইবাদত তেমন নয়। আল্লাহ ছাড়া অন্য কাউকে তা দেওয়া মানে এমন জায়গায় রাখা, যা তার জায়গা নয়, কোনোদিন হতেও পারে না। কারণ সত্যিকার মাবুদ আর কেউ কখনো হতে পারে না। রাযীর কাছে 'মহা' শব্দটি এ কথাই যোগ করে।"
          },
          {
            "en": "Others measure the greatness by the gap. Az-Zamakhshari says shirk levels the One from whom every blessing comes with one from whom none comes or could come, a wrong whose enormity cannot be fathomed. As-Sa'di makes a similar list; the reflection on 4:48 gives some of it, and shows that the door of repentance stays open to everyone alive. Ibn Kathir's gloss is simply: the greatest wrong. Commentators often carry this sentence to other verses where the word wrong appears, as the reflections on 6:47, 20:111 and 37:22 show. None of this, we add, makes any other wrong small.",
            "bn": "অন্যরা বিশালতা মাপেন ব্যবধান দিয়ে। যামাখশারী বলেন, যাঁর কাছ থেকে সব নিয়ামত আসে, শিরক তাঁকে সমান করে দেয় এমন কারও সঙ্গে, যার কাছ থেকে কোনো নিয়ামত আসে না, আসা কল্পনাও করা যায় না। এ জুলুমের বিশালতার তল পাওয়া যায় না। সা'দীও এমন একটি তালিকা দেন। তার কিছুটা ৪:৪৮ আয়াতের আলোচনায় আছে। সেখানে এ কথাও আছে যে জীবিত প্রত্যেক মানুষের জন্য তাওবার দরজা খোলা। ইবন কাসীরের ব্যাখ্যা সোজা: সবচেয়ে বড় জুলুম। অন্য আয়াতে জুলুম শব্দটি এলে মুফাসসিররা প্রায়ই এই বাক্য সেখানে নিয়ে যান, যেমন ৬:৪৭, ২০:১১১ ও ৩৭:২২ আয়াতের আলোচনায় দেখা যায়। আমাদের তরফে একটা কথা যোগ করি: এতে অন্য কোনো জুলুম ছোট হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Luqman's Sentence, or Allah's?",
          "bn": "বাক্যটা লুকমানের, নাকি আল্লাহর?"
        },
        "p": [
          {
            "en": "Who says that shirk is a great wrong? Ibn 'Atiyya finds the evident sense to be that Luqman is still speaking. Abu Hayyan, al-Alusi and Ibn 'Ashur agree. Ibn 'Atiyya also allows a second reading: it is a statement from Allah, separate from Luqman's words yet joined to them in strengthening the meaning. Al-Qurtubi sets the two side by side, each under the words it is said, and does not state a choice. Both readings lean on what happened when 6:82 came down, promising safety to those who do not mix their faith with wrong.",
            "bn": "শিরক মহা জুলুম, এ কথা কে বলছেন? ইবন আতিয়্যার কাছে স্পষ্ট অর্থ হলো, লুকমানই তখনো বলছেন। আবু হাইয়ান, আলূসী ও ইবন আশূর একমত। ইবন আতিয়্যা আরেকটি পাঠের সুযোগও রাখেন: এটি আল্লাহর দেওয়া সংবাদ, লুকমানের কথা থেকে আলাদা, তবে অর্থ জোরালো করায় তার সঙ্গে যুক্ত। কুরতুবী দুটিকে পাশাপাশি রাখেন, দুটিই 'বলা হয়' কথাটি দিয়ে, কোনোটি বেছে নেন না। দুই পাঠই ভর দেয় একটি ঘটনার উপর। ৬:৮২ আয়াত নাযিল হলো, যারা ঈমানের সঙ্গে জুলুম মেশায় না তাদের জন্য নিরাপত্তার ওয়াদা নিয়ে।"
          },
          {
            "en": "The Companions were troubled, for who has never wronged himself? 'Abdullah ibn Mas'ud (RA) narrates it, and the answer reaches us in two forms. In Muslim (124) and al-Bukhari (3429), the Prophet ﷺ tells them it is not as they feared: the wrong meant there is shirk, as Luqman told his son. The reflection on 6:80 to 6:83 stays longer with this. In al-Bukhari (32, 3428 and 4629), the words that shirk is a great wrong were then revealed. Both collectors placed these in their Sahih, with no separate grading. The first form supports the view that the words are Luqman's, and the second is used for the other.",
            "bn": "সাহাবীরা চিন্তায় পড়লেন, কারণ নিজের উপর জুলুম করেনি এমন কে আছে? আবদুল্লাহ ইবন মাসউদ (রাঃ) ঘটনাটি বর্ণনা করেন, আর জবাবটা আমাদের কাছে পৌঁছেছে দুভাবে। মুসলিম (১২৪) ও বুখারীতে (৩৪২৯) নবী ﷺ তাঁদের জানান, তাঁরা যা ভয় করছেন ব্যাপারটা তা নয়। সেখানে জুলুম মানে শিরক, যেমন লুকমান তাঁর ছেলেকে বলেছিলেন। ৬:৮০ থেকে ৬:৮৩ আয়াতের আলোচনায় এ নিয়ে আরও কথা আছে। বুখারীর অন্য বর্ণনায় (৩২, ৩৪২৮ ও ৪৬২৯) আছে, এরপর নাযিল হলো এই কথা যে শিরক মহা জুলুম। দুই ইমামই এগুলো তাঁদের সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান বলেননি। প্রথম রূপটি লুকমানের কথা হওয়ার পক্ষে যায়, দ্বিতীয়টি আনা হয় অন্য মতের পক্ষে।"
          },
          {
            "en": "Ibn 'Atiyya, and al-Qurtubi after him, relate the second form with one more detail, which those three narrations do not have: the Companions' fear then settled. It settled, they reason, because the news came from Allah. Then they give the other side its due: it may also settle because Allah reports the words from a servant He has described as wise. We leave the question open. On either reading, the sentence stands in the Book of Allah.",
            "bn": "ইবন আতিয়্যা, আর তাঁর পরে কুরতুবী, দ্বিতীয় রূপটি আনেন বাড়তি একটি কথাসহ, যা বুখারীর ওই তিনটি বর্ণনায় নেই: এরপর সাহাবীদের ভয় শান্ত হলো। তাঁদের যুক্তি, ভয় শান্ত হলো কারণ সংবাদটা এসেছে আল্লাহর পক্ষ থেকে। তারপর অন্য পক্ষকেও তাঁরা জায়গা দেন: ভয় এ কারণেও শান্ত হতে পারে যে আল্লাহ কথাটি জানাচ্ছেন এমন এক বান্দার কাছ থেকে, যাঁকে তিনি প্রজ্ঞাবান বলেছেন। আমরা প্রশ্নটা খোলা রাখি। যেভাবেই পড়া হোক, বাক্যটা আল্লাহর কিতাবেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying It in Our Own Homes",
          "bn": "নিজের ঘরে এ কথা বলা"
        },
        "p": [
          {
            "en": "A word this heavy is easily misused. The verse gives no one leave to pin it on a neighbour or a fellow Muslim. Luqman gave this warning to his own child, with love. Two verses later, in 31:15, even parents who press their child towards shirk are not obeyed in that, yet are kept company with kindness. The sentence is best used, in our view, as the son was asked to use it: on oneself.",
            "bn": "এত ভারী শব্দ সহজেই ভুলভাবে ব্যবহার হয়ে যায়। প্রতিবেশী বা কোনো মুসলিম ভাইবোনের গায়ে শব্দটা সেঁটে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। লুকমান এই সতর্কবাণী দিয়েছেন নিজের সন্তানকে, ভালোবেসে। দুই আয়াত পরে, ৩১:১৫ আয়াতে, যে মা-বাবা সন্তানকে শিরকের দিকে চাপ দেন, সে ব্যাপারে তাঁদের কথা মানতে নিষেধ করা হয়েছে, তবু তাঁদের সঙ্গে সদ্ভাবে থাকতে বলা হয়েছে। আমাদের মতে বাক্যটা কাজে লাগানোর সেরা জায়গা সেটাই, যেখানে ছেলেকে লাগাতে বলা হয়েছিল: নিজের উপর।"
          },
          {
            "en": "What follows is our own reflection. You may be a parent whose child no longer listens, or no longer shares your faith. The verse does not tell how the son answered, and it does not measure the father by it. Nor does it give anyone leave to preach harshly at home or to wear a child down: this father called his child dear while he warned him. The words were said to a son, and they are just as much for a daughter. A mother can speak this way too, and so can anyone without children who has someone to care for.",
            "bn": "এরপরের কথাগুলো আমাদের নিজেদের ভাবনা। হতে পারে আপনি এমন মা বা বাবা, যাঁর সন্তান এখন আর কথা শোনে না, কিংবা আপনার ঈমানে আর নেই। ছেলে কী জবাব দিয়েছিল আয়াত তা বলে না, আর তা দিয়ে বাবাকে মাপেও না। ঘরে রূঢ়ভাবে উপদেশ দেওয়ার বা বলে বলে সন্তানকে ক্লান্ত করে ফেলার অনুমতিও আয়াত কাউকে দেয় না। এই বাবা সতর্ক করতে করতেও সন্তানকে বাছা বলে ডেকেছেন। কথাগুলো বলা হয়েছিল এক ছেলেকে, তবে মেয়ের জন্যও তা সমান। মা-ও এভাবে বলতে পারেন। যাঁর সন্তান নেই কিন্তু স্নেহ করার মতো কেউ আছে, তিনিও পারেন।"
          },
          {
            "en": "Others never had a father who spoke like this, or were taught about Allah only through fear or blows. That harshness is not in Luqman's words here, and a child who was hurt is not to blame for it. Allah has kept this gentle address in His Book, where anyone may hear it. You can begin from where Luqman began, with yourself or with someone you love: a tender name, the truth about Allah, and the reason for it.",
            "bn": "আবার কেউ এমন বাবা কখনো পাননি, যিনি এভাবে কথা বলেন। কাউকে আল্লাহর কথা শেখানো হয়েছে শুধু ভয় দেখিয়ে বা মারধর করে। সেই রূঢ়তা লুকমানের এই কথায় নেই, আর যে শিশু কষ্ট পেয়েছে, দোষ তার নয়। আল্লাহ এই কোমল ডাক তাঁর কিতাবে রেখে দিয়েছেন, যেখানে যে কেউ তা শুনতে পারে। লুকমান যেখান থেকে শুরু করেছিলেন, আপনিও সেখান থেকে শুরু করতে পারেন, নিজের সঙ্গে বা প্রিয় কারও সঙ্গে: মমতার একটা ডাক, আল্লাহ সম্পর্কে সত্য কথাটা, আর তার কারণ।"
          }
        ]
      }
    ]
  },
  "31:14": {
    "sections": [
      {
        "h": {
          "en": "A Voice Within the Counsel",
          "bn": "নসীহতের মাঝে আরেক কণ্ঠ"
        },
        "p": [
          {
            "en": "Luqman is talking to his son. In 31:13 he forbids him shirk, and in 31:16 he picks up again with ya bunayya, my dear son. Between the two stands a sentence whose speaker can only be Allah: wa wassayna al-insana bi-walidayhi, and We have enjoined upon man concerning his parents, closing with ilayya al-masir, to Me is the return. Al-Qurtubi names the device at once: these two verses are an interjection in the midst of Luqman's counsel. He then lists, from al-Qushayri, other ways of reading the join.",
            "bn": "লুকমান ছেলের সঙ্গে কথা বলছেন। ৩১:১৩ আয়াতে তিনি তাকে শিরক থেকে নিষেধ করেন, আর ৩১:১৬ আয়াতে আবার শুরু করেন ইয়া বুনাইয়্যা, হে আমার বাছা, বলে। এ দুইয়ের মাঝখানে এমন একটি বাক্য, যার বক্তা আল্লাহ ছাড়া আর কেউ হতে পারেন না: ওয়া ওয়াসসাইনাল ইনসানা বিওয়ালিদাইহি, আমি মানুষকে তার পিতামাতার ব্যাপারে নির্দেশ দিয়েছি। বাক্যটি শেষ হয় ইলাইয়্যাল মাসীর দিয়ে: ফিরে আসা আমারই কাছে। কুরতুবী শুরুতেই কৌশলটির নাম বলে দেন: এ দুটি আয়াত লুকমানের উপদেশের মাঝখানে ঢুকে পড়া একটি অন্তর্বর্তী কথা। তারপর তিনি কুশাইরী থেকে এই জোড়টির আরও কয়েকটি ব্যাখ্যা তুলে ধরেন।"
          },
          {
            "en": "In one, this too is Luqman's advice, which Allah reports: do not associate, and do not obey your parents in shirk, for Allah enjoined obedience to them only where it is neither shirk nor sin. In another, it continues what Allah told Luqman in 31:12. As-Sa'di reads the order as a sequence of rights: having commanded His own right by forbidding shirk, Allah commanded the right of parents. Ibn Kathir's abridged English tafsir sets 17:23 beside the verse and remarks that the two duties are often mentioned together in the Qur'an.",
            "bn": "একটি ব্যাখ্যায় এটিও লুকমানেরই নসীহত, আল্লাহ যা আমাদের জানিয়েছেন: শিরক কোরো না, আর শিরকের ব্যাপারে পিতামাতার কথাও মেনো না। কারণ আল্লাহ তাঁদের আনুগত্যের নির্দেশ দিয়েছেন কেবল সেখানে, যেখানে তা শিরক বা গুনাহ নয়। আরেক ব্যাখ্যায় এটি ৩১:১২ আয়াতে লুকমানকে বলা আল্লাহর কথারই ধারাবাহিকতা। সা'দী ক্রমটিকে দেখেন হকের পরম্পরা হিসেবে: শিরক নিষেধ করে নিজের হকের আদেশ দেওয়ার পর আল্লাহ আদেশ দিলেন পিতামাতার হকের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর আয়াতটির পাশে ১৭:২৩ রাখে, আর মন্তব্য করে যে কুরআনে এ দুটি দায়িত্ব প্রায়ই একসঙ্গে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weakness Upon Weakness",
          "bn": "দুর্বলতার পরতে পরতে"
        },
        "p": [
          {
            "en": "Hamalathu ummuhu wahnan 'ala wahnin: his mother carried him, weakness upon weakness. At-Tabari glosses it as weakness upon weakness and strain upon strain, citing a line of Zuhayr about a weak, worn rope. The people of interpretation, he says, agree on the sense but differ over whose weakness is meant. Some said the pregnancy: Ibn 'Abbas (RA), strain after strain and one stage of creation after another; ad-Dahhak, weakness upon weakness; Qatada, exertion upon exertion. Others, Mujahid among them, said it is the child's weakness laid upon the weakness of the mother.",
            "bn": "হামালাতহু উম্মুহু ওয়াহনান আলা ওয়াহন: তার মা তাকে বহন করেছে দুর্বলতার উপর দুর্বলতা নিয়ে। তাবারী এর অর্থ করেন দুর্বলতার উপর দুর্বলতা, কষ্টের উপর কষ্ট। সাক্ষী হিসেবে আনেন যুহাইরের একটি পঙ্‌ক্তি, যেখানে আছে দুর্বল, জীর্ণ এক রশির কথা। তাঁর ভাষায়, তাফসীরবিদেরা অর্থে একমত, তবে কার দুর্বলতা বোঝানো হয়েছে তা নিয়ে তাঁদের মতভেদ। কেউ বলেছেন গর্ভধারণের কথা। ইবন আব্বাস (রাঃ) বলেন: কষ্টের পর কষ্ট, সৃষ্টির এক ধাপের পর আরেক ধাপ। দাহহাক বলেন: দুর্বলতার উপর দুর্বলতা। কাতাদা বলেন: পরিশ্রমের উপর পরিশ্রম। অন্যেরা, যাঁদের মধ্যে মুজাহিদ আছেন, বলেছেন: মায়ের দুর্বলতার উপর চাপানো সন্তানের দুর্বলতা।"
          },
          {
            "en": "Ibn Kathir has Mujahid say the hardship of the child's weakness, Qatada exertion upon exertion, and 'Ata' al-Khurasani weakness upon weakness. Al-Baghawi gives Mujahid as hardship upon hardship and quotes az-Zajjaj: when a woman conceives, weakness and hardship come upon her one after another. He adds, as something said, a threefold count: the pregnancy is a weakness, the labour pains a weakness, the delivery a weakness. Al-Qurtubi offers two pictures: she grows weaker every day she carries him, or a woman is delicate in make and pregnancy weakens her further.",
            "bn": "ইবন কাসীরে মুজাহিদের কথা: সন্তানের দুর্বলতার কষ্ট। কাতাদার কথা: পরিশ্রমের উপর পরিশ্রম। আতা আল-খুরাসানীর কথা: দুর্বলতার উপর দুর্বলতা। বাগাভী মুজাহিদের উক্তি আনেন কষ্টের উপর কষ্ট হিসেবে, আর উদ্ধৃত করেন যাজ্জাজকে: নারী গর্ভবতী হলে দুর্বলতা আর কষ্ট একটার পর একটা তার উপর আসতে থাকে। এরপর 'বলা হয়' কথাটি দিয়ে তিনি তিন ধাপের একটি হিসাব জুড়ে দেন: গর্ভ এক দুর্বলতা, প্রসববেদনা আরেক দুর্বলতা, প্রসব আরেক দুর্বলতা। কুরতুবী দুটি ছবি দেন। হয় মা যত দিন সন্তান বহন করেন, প্রতিদিন আরও দুর্বল হন। নয়তো নারী গড়নেই কোমল, আর গর্ভ তাঁকে আরও দুর্বল করে।"
          },
          {
            "en": "As-Sa'di turns the phrase into a list a mother would recognise: hardship upon hardship from the time the child is a drop, through the cravings, the sickness, the weakness and the heaviness, the change in her whole state, and then the pain of giving birth, that severe pain. Al-Qurtubi records that 'Isa ath-Thaqafi read wahanan 'ala wahanin, with the middle letter voweled, a reading also narrated from Abu 'Amr, and says the two forms mean the same. On the grammar he gives al-Qushayri taking wahnan as a verbal noun, and an-Nahhas taking it as an object whose preposition has dropped: she carried him with weakness upon weakness.",
            "bn": "সা'দী শব্দবন্ধটিকে এমন এক তালিকায় খুলে দেন, যা যেকোনো মা চিনবেন। সন্তান যখন এক ফোঁটা পানি, তখন থেকেই কষ্টের উপর কষ্ট। তারপর খাবারে অরুচি আর অদ্ভুত চাহিদা, অসুস্থতা, দুর্বলতা, ভার, গোটা অবস্থার বদল, আর শেষে প্রসবের সেই তীব্র যন্ত্রণা। কুরতুবী জানান, ঈসা আস-সাকাফী পড়েছেন ওয়াহানান আলা ওয়াহানিন, মাঝের হরফে যবর দিয়ে, আর আবূ আমর থেকেও এ পাঠ বর্ণিত। তাঁর মতে দুই রূপের অর্থ একই। শব্দের গঠন নিয়ে তিনি আনেন কুশাইরীর মত, ওয়াহনান ক্রিয়ার মূল রূপ। আর নাহহাসের মত, এর আগের অব্যয়টি বাদ পড়েছে: মা তাকে বহন করেছেন দুর্বলতার উপর দুর্বলতা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weaned Within Two Years",
          "bn": "দুই বছরে দুধ ছাড়ানো"
        },
        "p": [
          {
            "en": "Wa fisaluhu fi 'amayn: and his weaning is in two years. At-Tabari explains it as his weaning at the close of two years, and notes that the word close is left unsaid because the speech makes it plain, as in 12:82, ask the town, meaning its people. Al-Qurtubi says what fisal points to is the weaning itself, named by its goal and end; to separate from something is to become distinct from it, which is why a weaned young camel is called a fasil. He records that al-Hasan and Ya'qub read wa fasluhu, and calls the two forms dialects of one word.",
            "bn": "ওয়া ফিসালুহু ফী আমাইন: আর তার দুধ ছাড়ানো দুই বছরে। তাবারীর ব্যাখ্যা: দুই বছর পূর্ণ হলে তার দুধ ছাড়ানো। 'পূর্ণ হওয়া' কথাটি উহ্য, কারণ কথার ধরনেই তা বোঝা যায়, যেমন ১২:৮২ আয়াতে 'জনপদকে জিজ্ঞেস করো' মানে জনপদের মানুষকে। কুরতুবী বলেন, ফিসাল দিয়ে আসলে দুধ ছাড়ানোই উদ্দেশ্য, তার শেষ সীমা দিয়ে তাকে নাম দেওয়া হয়েছে। কোনো কিছু থেকে আলাদা হওয়া মানে তা থেকে পৃথক হয়ে যাওয়া, আর এজন্যই দুধ-ছাড়া উটশাবককে ফাসীল বলা হয়। তিনি জানান, হাসান ও ইয়াকূব পড়েছেন ওয়া ফাসলুহু, আর দুটিকে তিনি একই শব্দের দুই আঞ্চলিক রূপ বলেন।"
          },
          {
            "en": "Ibn Kathir reads the phrase as the child's rearing and nursing after birth within two years, and joins it to 2:233: mothers nurse their children two full years, for whoever wishes to complete the nursing. As-Sa'di sees in those two years a child who clings to his mother's custody, care and milk, and then asks a question of his own: when a woman carries such hardships for her child, and with such love, is it not fitting that the child be urged, and urged again, to do her every kindness?",
            "bn": "ইবন কাসীর শব্দবন্ধটির অর্থ করেন: জন্মের পর দুই বছরের মধ্যে সন্তানের লালন ও দুধপান। তিনি একে জুড়ে দেন ২:২৩৩ আয়াতের সঙ্গে: মায়েরা তাদের সন্তানদের পূর্ণ দুই বছর দুধ পান করাবে, যে দুধপানের মেয়াদ পূর্ণ করতে চায় তার জন্য। সা'দী এই দুই বছরে দেখেন এমন এক শিশু, যে মায়ের কোল, যত্ন আর দুধ আঁকড়ে থাকে। তারপর তিনি নিজেই প্রশ্ন তোলেন: যে নারী এত মমতা নিয়ে সন্তানের জন্য এত কষ্ট বয়ে বেড়ান, তাঁর জন্য কি সন্তানকে বারবার পূর্ণ সদাচরণের তাগিদ দেওয়াই শোভন নয়?"
          }
        ]
      },
      {
        "h": {
          "en": "Thirty Months Less Twenty-Four",
          "bn": "ত্রিশ থেকে চব্বিশ বাদ"
        },
        "p": [
          {
            "en": "Ibn Kathir reports a deduction drawn from this verse. Ibn 'Abbas (RA) and other imams derived from it that the shortest term of pregnancy is six months, because Allah says in another verse, 46:15, and his bearing and his weaning are thirty months. The arithmetic is left implied: if weaning takes two years, twenty-four months, thirty months leave six for the bearing. It is reported here as the tafsir carries it, with no ruling given in this article's own voice.",
            "bn": "ইবন কাসীর এ আয়াত থেকে বের করা একটি সিদ্ধান্তের কথা জানান। ইবন আব্বাস (রাঃ) ও অন্য ইমামেরা এখান থেকে বুঝেছেন, গর্ভধারণের সর্বনিম্ন মেয়াদ ছয়টি মাস। কারণ আরেক আয়াতে, ৪৬:১৫-এ, আল্লাহ বলেন: তাকে গর্ভে ধারণ আর তার দুধ ছাড়ানো ত্রিশ মাস। হিসাবটা তিনি খুলে বলেননি। দুধ ছাড়াতে যদি দুই বছর, অর্থাৎ চব্বিশ মাস লাগে, তবে ত্রিশ মাস থেকে গর্ভের জন্য থাকে ছয়টি মাস। কথাটি এখানে তাফসীরের বর্ণনা হিসেবেই রইল। এ লেখা নিজের পক্ষ থেকে কোনো বিধান দিচ্ছে না।"
          },
          {
            "en": "Al-Qurtubi turns to the law of nursing. People are agreed, he says, on the two years as the term of nursing in matters of rulings and maintenance. On which nursing creates the milk kinship that bars marriage, they differ. One group fixed the limit strictly, with nothing added and nothing taken away. Another allowed the two years and a month or so joined to them, when the nursing ran on without a break. A third held that if a child was weaned before the two years and left the milk, what he drank later within them does not create the bond.",
            "bn": "কুরতুবী এরপর দুধপানের বিধানে যান। তাঁর ভাষায়, বিধান ও ভরণপোষণের ক্ষেত্রে দুধপানের মেয়াদ দুই বছর, এ নিয়ে সবাই একমত। কিন্তু কোন দুধপানে দুধ-সম্পর্ক তৈরি হয়ে বিয়ে হারাম হয়, তাতে মতভেদ আছে। এক দল সীমাটি কড়াভাবে বেঁধে দিয়েছেন, তাতে বাড়তি-কমতি নেই। আরেক দল দুই বছরের সঙ্গে লাগোয়া এক মাস বা তার কাছাকাছি সময়ও ধরেছেন, যদি দুধপান একটানা চলতে থাকে। তৃতীয় দলের মত: দুই বছরের আগেই শিশুর দুধ ছাড়ানো হলে এবং সে দুধ ছেড়ে দিলে, ওই দুই বছরের ভেতরে পরে যা পান করে তাতে সম্পর্ক তৈরি হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mother's Three Shares",
          "bn": "মায়ের তিন ভাগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices what the verse does with the two parents. Both are named in the command, but the mother alone is given a degree for the mention of carrying and another for the mention of nursing, so that, by his count, she holds three ranks and the father one. He likens it to the hadith in which a man asked who most deserved his dutifulness and was told your mother three times, then your father, giving the father a quarter of the devotion, as in this verse. Ma'arif al-Qur'an reaches a similar point: because the mother bears most of the hardship of rearing, her right comes before the father's.",
            "bn": "দুই অভিভাবকের বেলায় আয়াতটি কী করে, কুরতুবী তা লক্ষ করেন। আদেশে দুজনেরই নাম আছে, কিন্তু কেবল মাকে দেওয়া হয়েছে গর্ভধারণের উল্লেখে একটি মর্যাদা, আর দুধপানের উল্লেখে আরেকটি। তাঁর হিসাবে এতে মায়ের হয় তিনটি স্তর, বাবার একটি। তিনি এর মিল দেখান সেই হাদীসের সঙ্গে, যেখানে এক ব্যক্তি জানতে চেয়েছিল কে তার সদাচরণের সবচেয়ে বেশি হকদার, আর উত্তরে তিনবার শুনেছিল 'তোমার মা', তারপর 'তোমার বাবা'। ফলে বাবার ভাগে সদাচরণের এক-চতুর্থাংশ, ঠিক এ আয়াতের মতো। মাআরিফুল কুরআনও কাছাকাছি কথা বলে: সন্তান লালনের বেশির ভাগ কষ্ট মা বহন করেন, তাই মায়ের হক বাবার হকের আগে।"
          },
          {
            "en": "Al-Qurtubi gives the report without naming a collection, and his wording matches the opening of at-Tirmidhi's (1897), from Bahz ibn Hakim, from his father, from his grandfather: I said, O Messenger of Allah, to whom should I be most dutiful? He said: your mother. I said: then whom? He said: your mother. I said: then whom? He said: your mother. I said: then whom? He said: then your father, then the nearest, and then the next nearest. At-Tirmidhi grades it hasan. Al-Bukhari (5971) records the same answer, the mother three times and then the father, from Abu Hurayra (RA).",
            "bn": "কুরতুবী বর্ণনাটি কোনো সংকলনের নাম ছাড়াই আনেন। তাঁর শব্দ মেলে তিরমিযীর বর্ণনার (১৮৯৭) শুরুর অংশের সঙ্গে। বাহয ইবন হাকীম তাঁর বাবা থেকে, তিনি তাঁর দাদা থেকে বর্ণনা করেন: আমি বললাম, হে আল্লাহর রাসূল, আমি সবচেয়ে বেশি সদাচরণ করব কার সঙ্গে? তিনি বললেন: তোমার মা। বললাম: তারপর কে? বললেন: তোমার মা। বললাম: তারপর কে? বললেন: তোমার মা। বললাম: তারপর কে? বললেন: তারপর তোমার বাবা, তারপর যে সবচেয়ে নিকটাত্মীয়, তারপর তার পরের জন। তিরমিযী একে হাসান বলেছেন। বুখারী (৫৯৭১) আবূ হুরাইরা (রাঃ) থেকে একই উত্তর বর্ণনা করেছেন: তিনবার মা, তারপর বাবা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Thanks, One Return",
          "bn": "দুই শোকর, এক প্রত্যাবর্তন"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why the mother's story comes before the command. Allah mentions her rearing of the child, her fatigue and her sleepless nights and days, to remind the child of her earlier kindness, as in 17:24: and say, my Lord, have mercy on them as they raised me when I was small. For that reason, he says, the verse goes on: an ushkur li wa li-walidayk, be grateful to Me and to your parents.",
            "bn": "মায়ের কাহিনি কেন আদেশের আগে এল, ইবন কাসীর তা ব্যাখ্যা করেন। আল্লাহ মায়ের লালন, তাঁর ক্লান্তি আর রাতদিনের নির্ঘুম জেগে থাকার কথা বলেন, যাতে সন্তানের মনে পড়ে আগে মা তার প্রতি কত দয়া করেছেন। যেমন ১৭:২৪ আয়াতে: আর বলো, হে আমার রব, তাঁদের প্রতি দয়া করুন, যেমন তাঁরা ছোটবেলায় আমাকে লালন করেছেন। তাঁর ভাষায়, এজন্যই আয়াত এগিয়ে বলে: আনিশকুর লী ওয়া লিওয়ালিদাইক, আমার প্রতি ও তোমার পিতামাতার প্রতি কৃতজ্ঞ হও।"
          },
          {
            "en": "At-Tabari paraphrases in the language of a covenant: thank Me for My blessings upon you, and thank your parents for raising you and for the hardship they took on until your strength grew firm. As-Sa'di spells out what each thanks asks. Thanks to Allah is to stand in His servitude, fulfil His rights, and not use His blessings to disobey Him. Thanks to parents is gentle speech, kind words and fine deeds, humility, honour and reverence, bearing their needs, and avoiding every harm to them in word and deed. The Muyassar adds an order: thank Allah, then your parents.",
            "bn": "তাবারী কথাটি খুলে বলেন অঙ্গীকারের ভাষায়: তোমার উপর আমার নিয়ামতের জন্য আমার শোকর করো। আর পিতামাতার শোকর করো, কারণ তাঁরা তোমাকে লালন করেছেন, তোমার শক্তি পোক্ত হওয়া পর্যন্ত তোমার জন্য কষ্ট সয়েছেন। প্রতিটি শোকর কী দাবি করে, সা'দী তা আলাদা করে বলেন। আল্লাহর শোকর হলো তাঁর বান্দা হয়ে থাকা, তাঁর হক আদায় করা, আর তাঁর নিয়ামতকে তাঁর নাফরমানির কাজে না লাগানো। পিতামাতার শোকর হলো নরম কথা, কোমল ভাষা, সুন্দর আচরণ, বিনয়, সম্মান ও মর্যাদা, তাঁদের প্রয়োজন মেটানো, আর কথা বা কাজে কোনোভাবেই তাঁদের কষ্ট না দেওয়া। মুয়াসসার জোড়টিতে একটি ক্রম রাখে: আল্লাহর শোকর করো, তারপর পিতামাতার।"
          },
          {
            "en": "Then ilayya al-masir, to Me is the return. At-Tabari hears a question in it: to Allah is your return, and He will ask you about your thanks to Him, and about your thanks and dutifulness to your parents for the toil they met from you in infancy and boyhood. As-Sa'di gives the two outcomes: He will ask whether you fulfilled these rights, to reward you richly, or neglected them, to punish you. Ibn Kathir reads the clause as a promise: I will reward you for that with the fullest reward.",
            "bn": "তারপর ইলাইয়্যাল মাসীর: ফিরে আসা আমারই কাছে। তাবারী এতে একটি প্রশ্ন শুনতে পান: তোমার প্রত্যাবর্তন আল্লাহর কাছে, আর তিনি তোমাকে জিজ্ঞেস করবেন তাঁর শোকর নিয়ে। জিজ্ঞেস করবেন পিতামাতার শোকর আর তাঁদের প্রতি সদাচরণ নিয়েও, কারণ তোমার শৈশব ও কৈশোরে তাঁরা তোমার জন্য কত খাটুনি সয়েছেন। সা'দী দুটি পরিণতির কথা বলেন: তিনি জিজ্ঞেস করবেন তুমি এ হকগুলো আদায় করেছ, যাতে বিপুল সওয়াব দেন, নাকি নষ্ট করেছ, যাতে শাস্তি দেন। ইবন কাসীর একে প্রতিশ্রুতি হিসেবে পড়েন: এর জন্য আমি তোমাকে সবচেয়ে পূর্ণ প্রতিদান দেব।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'd and His Mother",
          "bn": "সা'দ ও তাঁর মা"
        },
        "p": [
          {
            "en": "At-Tabari closes with reports that the verse came down about Sa'd ibn Abi Waqqas (RA) and his mother. Some chains tell the hunger strike much as Muslim does below. In another Sa'd tells her that if she had a hundred souls, they would all depart before he left his religion, and seeing he meant it, she ate. Al-Qurtubi calls revelation about Sa'd the sound view, held by the body of commentators.",
            "bn": "তাবারী শেষ করেন কয়েকটি বর্ণনা দিয়ে: আয়াতটি নাযিল হয়েছিল সা'দ ইবন আবী ওয়াক্কাস (রাঃ) ও তাঁর মায়ের ব্যাপারে। কয়েকটি সনদে মায়ের অনশনের কাহিনি প্রায় সেভাবেই এসেছে, যেভাবে নিচে মুসলিমের বর্ণনায় আছে। আরেকটিতে সা'দ মাকে বলেন, আপনার যদি একশোটি প্রাণও থাকত, আমি এ দ্বীন ছাড়ার আগে সবগুলোই বেরিয়ে যেত। ছেলে টলবে না দেখে মা খেয়ে নেন। কুরতুবী সা'দের ব্যাপারে নাযিল হওয়ার মতকেই সঠিক বলেন, আর জানান যে মুফাসসিরদের সাধারণ মত এটিই।"
          },
          {
            "en": "In Muslim's wording (1748), verses came down about Sa'd. Umm Sa'd swore never to speak to him until he disbelieved in his religion, and not to eat or drink. She said: you claim Allah enjoined you to your parents; I am your mother, and I command you this. She stayed three days until she fainted from exhaustion. A son of hers called 'Umara gave her a drink, and she began praying against Sa'd. Then Allah revealed: and We have enjoined upon man goodness to his parents; and if they strive to make you associate with Me; and in it, keep company with them in this world kindly.",
            "bn": "মুসলিমের (১৭৪৮) বর্ণনায় আছে, সা'দের ব্যাপারে কয়েকটি আয়াত নাযিল হয়েছিল। উম্মু সা'দ কসম খেলেন, সা'দ তার দ্বীন অস্বীকার না করা পর্যন্ত তিনি কখনো তার সঙ্গে কথা বলবেন না, খাবেন না, পান করবেন না। তিনি বললেন: তুমি তো বলো আল্লাহ তোমাকে পিতামাতার ব্যাপারে নির্দেশ দিয়েছেন। আমি তোমার মা, আর আমি তোমাকে এই আদেশ দিচ্ছি। তিনটি দিন এভাবে কাটিয়ে কষ্টে তিনি বেহুঁশ হয়ে পড়লেন। উমারা নামে তাঁর এক ছেলে উঠে তাঁকে পানি খাওয়াল, আর তিনি সা'দের বিরুদ্ধে বদদোয়া করতে লাগলেন। তখন আল্লাহ নাযিল করলেন: আমি মানুষকে পিতামাতার প্রতি সদাচরণের নির্দেশ দিয়েছি; আর যদি তারা তোমাকে আমার সঙ্গে শরীক করতে পীড়াপীড়ি করে; আর তাতেই আছে: দুনিয়াতে তাদের সঙ্গে সদ্ভাবে থাকো।"
          },
          {
            "en": "Muslim narrates it from Mus'ab ibn Sa'd, from his father, as the opening of a longer narration in his Sahih, the collection he confined to reports he judged sound. Its wording cites husnan, goodness, the phrasing of 29:8, together with keep company with them kindly from 31:15. That next verse sets the one limit: no obedience in shirk and kindness in company all the same.",
            "bn": "মুসলিম এটি বর্ণনা করেছেন মুসআব ইবন সা'দ থেকে, তিনি তাঁর বাবা থেকে। তাঁর সহীহ গ্রন্থে এটি একটি দীর্ঘ বর্ণনার শুরুর অংশ, আর এ গ্রন্থে তিনি কেবল সেসব বর্ণনা রেখেছেন, যেগুলো তাঁর বিচারে বিশুদ্ধ। এর শব্দে আছে হুসনান, অর্থাৎ সদাচরণ, যা ২৯:৮ আয়াতের ভাষা। সঙ্গে আছে ৩১:১৫ আয়াতের 'তাদের সঙ্গে সদ্ভাবে থাকো'। পরের ওই আয়াত একটিমাত্র সীমা টানে: শিরকে আনুগত্য নেই, তবু সঙ্গ দিতে হবে সদ্ভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Thanks That Outlives Them",
          "bn": "যে শোকর তাঁদের পরেও থাকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi both close the thanks with a saying of Sufyan ibn 'Uyayna on this verse: whoever prays the five prayers has thanked Allah, and whoever supplicates for his parents after the five prayers has thanked them. It is a measure any child can keep, whether the parents are near or far, living or dead. A parent in the grave can no longer be served with the hand or the purse, but the supplication after each prayer can still be made, and by Sufyan's measure the second thanks is not closed.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই শোকরের আলোচনা শেষ করেন এ আয়াত প্রসঙ্গে সুফইয়ান ইবন উয়াইনার একটি উক্তি দিয়ে: যে পাঁচ ওয়াক্ত নামায পড়ে, সে আল্লাহর শোকর করল। আর যে পাঁচ ওয়াক্ত নামাযের পর পিতামাতার জন্য দোয়া করে, সে তাঁদের শোকর করল। এ মাপকাঠি যেকোনো সন্তান ধরে রাখতে পারেন, মা-বাবা কাছে থাকুন বা দূরে, জীবিত থাকুন বা মৃত। কবরে শুয়ে থাকা মা-বাবার সেবা আর হাতে বা টাকায় করা যায় না। কিন্তু প্রতিটি নামাযের পর দোয়া এখনো করা যায়, আর সুফইয়ানের মাপে দ্বিতীয় শোকরের দরজা বন্ধ হয়নি।"
          },
          {
            "en": "Not every reader comes to this verse with an easy story. Some parents were harsh, absent or unjust; some died before anything could be mended. The verse does not ask anyone to rewrite the past. Its reasons are concrete, the carrying, the weaning, the years of care, and the conduct as-Sa'di draws from it is gentle speech and the avoidance of harm, which a wounded child can still offer as far as he is able. Then Luqman speaks again, and 31:17 to 31:19 carry his counsel on to prayer and manners.",
            "bn": "সবাই এ আয়াতের কাছে সহজ কোনো গল্প নিয়ে আসেন না। কারও মা-বাবা ছিলেন কঠোর, কারও অনুপস্থিত, কারও অন্যায়কারী। কেউ চলে গেছেন কোনো কিছু মিটমাট হওয়ার আগেই। আয়াত কাউকে অতীত নতুন করে লিখতে বলে না। এর কারণগুলো চোখে দেখা যায়: গর্ভধারণ, দুধ ছাড়ানো, যত্নের বছরগুলো। আর সা'দী এ থেকে যে আচরণ বের করেন তা হলো নরম কথা আর কষ্ট না দেওয়া, যা আহত সন্তানও সাধ্যমতো দিতে পারেন। এরপর লুকমান আবার কথা বলেন, আর ৩১:১৭ থেকে ৩১:১৯ তাঁর নসীহতকে নিয়ে যায় নামায ও আদব-কায়দার দিকে।"
          }
        ]
      }
    ]
  },
  "31:15": {
    "sections": [
      {
        "h": {
          "en": "Set Inside Luqman's Counsel",
          "bn": "লুকমানের নসিহতের মাঝখানে"
        },
        "p": [
          {
            "en": "Luqman's counsel opens in 31:13 with the gravest prohibition: do not associate anything with Allah, for shirk is a great injustice. In 31:14 Allah enjoins man concerning his parents. Then 31:15 sets the two commands face to face. Wa in jahadaka 'ala an tushrika bi: and if they strive with you to make you associate with Me that of which you have no knowledge, do not obey them. In 31:16 Luqman resumes with ya bunayya, my dear son. Why a sentence in Allah's own voice stands between his words is taken up at 31:14.",
            "bn": "লুকমানের নসিহত শুরু হয় ৩১:১৩ আয়াতে, সবচেয়ে গুরুতর নিষেধ দিয়ে: আল্লাহর সঙ্গে কোনো কিছুকে শরিক কোরো না, শিরক অবশ্যই বিরাট যুলম। ৩১:১৪ আয়াতে আল্লাহ মানুষকে বাবা-মায়ের ব্যাপারে নির্দেশ দেন। এরপর ৩১:১৫ আয়াত দুই নির্দেশকে মুখোমুখি দাঁড় করায়। ওয়া ইন জাহাদাকা আলা আন তুশরিকা বী: তারা যদি তোমাকে চাপ দেয় আমার সঙ্গে এমন কিছুকে শরিক করতে, যার কোনো জ্ঞান তোমার নেই, তবে তাদের কথা মানবে না। ৩১:১৬ আয়াতে লুকমান আবার বলতে শুরু করেন ইয়া বুনাইয়্যা, হে আমার বৎস। তাঁর কথার মাঝখানে আল্লাহর নিজের ভাষায় একটি বাক্য কেন এল, সে আলোচনা আছে ৩১:১৪ আয়াতে।"
          },
          {
            "en": "Much of this verse is read elsewhere. Its twin, 29:8, carries the force of jahadaka, the phrase about having no knowledge, and the commentators' principle on obedience where sin is commanded. The article at 31:14 tells the story of Sa'd ibn Abi Waqqas (RA) and his mother in Muslim's wording, and the hundred-souls version Ibn Kathir brings here from at-Tabarani. Apart from narrations already told at 31:14 and 60:8, none of the tafsirs fetched for this verse attaches a sound hadith to it. What follows stays with the clauses 29:8 does not have.",
            "bn": "এ আয়াতের অনেকটা অন্য জায়গায় পড়া হয়েছে। এর যমজ আয়াত ২৯:৮-এ আলোচনা আছে জাহাদাকা শব্দের জোর নিয়ে, জ্ঞান না থাকার কথাটি নিয়ে, আর গুনাহর হুকুম এলে আনুগত্যের ব্যাপারে তাফসীরকারদের মূলনীতি নিয়ে। ৩১:১৪ আয়াতের প্রবন্ধে আছে সা'দ ইবন আবী ওয়াক্কাস (রাঃ) ও তাঁর মায়ের ঘটনা, মুসলিমের ভাষ্যে। সেখানে আরও আছে ইবন কাসীর এখানে তাবারানী থেকে যে বর্ণনা আনেন, যাতে সা'দ বলেন, মায়ের একশোটা প্রাণ থাকলেও তিনি দ্বীন ছাড়তেন না। ৩১:১৪ ও ৬০:৮-এ বলা বর্ণনাগুলোর বাইরে এ আয়াতের জন্য সংগৃহীত তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। এ প্রবন্ধ থাকবে সেই অংশগুলো নিয়ে, যা ২৯:৮-এ নেই।"
          },
          {
            "en": "Two further details sit in the commentaries, and they are given here only as reports. Al-Qurtubi says this verse and the verse before it came down about Sa'd when he accepted Islam, and names his mother as Hamna bint Abi Sufyan ibn Umayya. He also relays from Ibn 'Abbas (RA), with no chain given, that when Sa'd accepted Islam his brothers 'Amir and 'Uwaymir accepted it with him, and only 'Utba remained an idolater. Al-Baghawi gives the Sa'd occasion with the words it is said.",
            "bn": "তাফসীরে আরও দুটি তথ্য আছে, এখানে সেগুলো কেবল বর্ণনা হিসেবেই উল্লেখ করা হলো। কুরতুবী বলেন, এ আয়াত ও এর আগেরটি নাযিল হয়েছিল সা'দের ইসলাম গ্রহণের প্রেক্ষাপটে। তিনি তাঁর মায়ের নাম বলেন হামনা বিনতে আবী সুফইয়ান ইবন উমাইয়া। কোনো সনদ ছাড়াই তিনি ইবন আব্বাস (রাঃ) থেকে আরও আনেন: সা'দ মুসলমান হলে তাঁর সঙ্গে তাঁর দুই ভাই আমির ও উয়াইমিরও মুসলমান হন, মুশরিক থেকে যায় কেবল উতবা। বাগাভী সা'দের প্রেক্ষাপটটি আনেন 'বলা হয়' শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Refused, Yet Not Wronged",
          "bn": "অমান্য, তবু অবিচার নয়"
        },
        "p": [
          {
            "en": "As-Sa'di begins by heading off a confusion. Do not suppose, he says, that obeying them in this falls under doing good to them, because Allah's right comes before the right of anyone. Then he looks at the verb the verse chose. It did not say: if they strive with you to make you associate, then be undutiful to them, fa-'uqqahuma. It said fala tuti'huma, do not obey them, meaning in shirk. As for dutifulness to them, he says, keep it up, and that is why the next words are: keep them company in this world with ma'ruf.",
            "bn": "সা'দী শুরুতেই একটা ভুল বোঝাবুঝির পথ বন্ধ করেন। তিনি বলেন, এ ব্যাপারে তাদের কথা মানাকে তাদের প্রতি সদাচরণের অংশ ভাববেন না, কারণ আল্লাহর হক সবার হকের আগে। তারপর তিনি আয়াতের বেছে নেওয়া ক্রিয়াটির দিকে তাকান। আয়াত বলেনি: তারা শরিক করাতে চাপ দিলে তাদের প্রতি অসদাচরণ করো, ফা'উক্কাহুমা। বলেছে ফালা তুতি'হুমা, তাদের কথা মানবে না, অর্থাৎ শিরকের ব্যাপারে। আর তাদের সঙ্গে সদ্ব্যবহার? সা'দী বলেন, সেটা চালিয়ে যান। এ কারণেই পরের কথা: দুনিয়াতে তাদের সঙ্গে থাকো মা'রূফ নিয়ে।"
          },
          {
            "en": "Ibn Kathir frames the same balance from the other side. If they are eager with every eagerness for you to follow them in their religion, do not accept it from them, and do not let that keep you from accompanying them in this world with ma'ruf, which he glosses as doing good to them. Ma'arif al-Qur'an admits the cost. The pain you cause them by refusing their insistence on shirk, it says, is something you will have to bear, since there is no choice there; but let this necessity stay within its functional limits, and cause them no pain in other matters.",
            "bn": "ইবন কাসীর একই ভারসাম্য দেখান অন্য দিক থেকে। তারা যদি তাদের ধর্মে আপনাকে টেনে নিতে সর্বশক্তি দিয়ে উঠে-পড়ে লাগে, তাদের সে কথা গ্রহণ করবেন না। তবে তা যেন আপনাকে দুনিয়াতে তাদের সঙ্গে মা'রূফ নিয়ে থাকা থেকে আটকে না দেয়। মা'রূফের ব্যাখ্যা তিনি দেন: তাদের প্রতি সদাচরণ। মাআরিফুল কুরআন এর দামটাও স্বীকার করে। শিরকের জেদ না মানায় তারা যে কষ্ট পাবে, তা আপনাকে মেনে নিতেই হবে, কারণ সেখানে আর কোনো উপায় নেই। কিন্তু এই বাধ্যবাধকতা যেন নিজের সীমার ভেতরেই থাকে, আর অন্য কোনো ব্যাপারে আপনি তাদের কষ্ট দেবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Companionship Called Ma'ruf",
          "bn": "মা'রূফ নামের সাহচর্য"
        },
        "p": [
          {
            "en": "Wa sahibhuma fi d-dunya ma'rufa: and keep them company in this world with what is right. Al-Qurtubi reads the grammar first. Ma'rufan describes a verbal noun left unsaid, so the sense is: keep them company with a companionship that is ma'ruf. He then defines ma'ruf as what is good and fitting. The verse does not ask the child to agree with the parents, nor merely to tolerate them from a distance; it asks him to stay their companion, and names the quality that companionship must have.",
            "bn": "ওয়া সাহিবহুমা ফিদ দুনইয়া মা'রূফা: আর দুনিয়াতে তাদের সঙ্গে থাকো ভালোভাবে। কুরতুবী প্রথমে ব্যাকরণটা পড়েন। মা'রূফান শব্দটি একটি উহ্য ক্রিয়াবাচক বিশেষ্যের বিশেষণ। তাই অর্থ দাঁড়ায়: তাদের সঙ্গে এমন সাহচর্য রাখো, যা মা'রূফ। তারপর তিনি মা'রূফের সংজ্ঞা দেন: যা ভালো ও শোভন। আয়াত সন্তানকে বাবা-মায়ের সঙ্গে একমত হতে বলেনি, আবার দূরে দাঁড়িয়ে কোনোমতে সয়ে যেতেও বলেনি। বলেছে তাদের সঙ্গী হয়ে থাকতে, আর সেই সঙ্গ কেমন হবে, তার গুণটাও বলে দিয়েছে।"
          },
          {
            "en": "The other commentators fill in what that quality holds. Al-Baghawi gives three words: birr, dutiful goodness; sila, keeping the tie; and 'ishra jamila, a beautiful way of living together. Ibn Kathir has doing good to them, and as-Sa'di a companionship of doing good to them with what is ma'ruf. None of them makes the parents' disbelief a reason to give less. The one demand is refused, and the companionship that remains is described in the language of goodness, not of grudging tolerance.",
            "bn": "সেই গুণের ভেতরে কী কী আছে, বাকি তাফসীরকারেরা তা খুলে বলেন। বাগাভী তিনটি শব্দ দেন: বির্র, অর্থাৎ সদ্ব্যবহার; সিলা, অর্থাৎ সম্পর্ক বজায় রাখা; আর ইশরা জামীলা, অর্থাৎ সুন্দরভাবে একসঙ্গে জীবন কাটানো। ইবন কাসীর বলেন তাদের প্রতি সদাচরণের কথা, আর সা'দী বলেন মা'রূফ নিয়ে তাদের প্রতি সদাচরণের সাহচর্যের কথা। তাঁদের কেউই বাবা-মায়ের কুফরকে কম দেওয়ার অজুহাত বানাননি। একটিমাত্র দাবি প্রত্যাখ্যাত হয়, আর যে সাহচর্য টিকে থাকে, তার বর্ণনা আসে কল্যাণের ভাষায়, অনিচ্ছায় সয়ে যাওয়ার ভাষায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Obeyed Wherever No Sin Lies",
          "bn": "গুনাহ না থাকলে আনুগত্য"
        },
        "p": [
          {
            "en": "At-Tabari gives ma'ruf a sharper edge. Keep them company in this world, he says, with obedience to them in whatever carries no consequence for you between you and your Lord, and no sin. On his reading the refusal does not cancel obedience to parents. It cuts out one area and leaves the rest standing. The Muyassar says much the same in brief: keep them company with ma'ruf in what has no sin in it, having first widened the refused command to any act of disobedience to Allah.",
            "bn": "তাবারী মা'রূফ শব্দটিকে আরও ধারালো করেন। তাঁর ব্যাখ্যায়: দুনিয়াতে তাদের সঙ্গে থাকো আনুগত্য নিয়ে, সেসব ব্যাপারে যেখানে তোমার ও তোমার রবের মাঝে তোমার কোনো দায় নেই, কোনো গুনাহ নেই। এ পাঠে অস্বীকার বাবা-মায়ের আনুগত্যকে বাতিল করে না। একটা জায়গা কেটে আলাদা করে, বাকিটা যেমন ছিল তেমনই থাকে। মুয়াসসারও সংক্ষেপে প্রায় একই কথা বলে: যাতে গুনাহ নেই, তাতে মা'রূফ নিয়ে তাদের সঙ্গে থাকো। তার আগে মুয়াসসার অমান্য করার হুকুমটিকে বাড়িয়ে নেয় আল্লাহর নাফরমানির যেকোনো কাজ পর্যন্ত।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line between two domains. In the matter of faith and religion, do not obey parents. In worldly matters, it says, such as serving them physically or financially or in any other way needed, do not fall short; deal with them according to recognised custom, show them no disrespect, and do not answer what they say in a way that hurts them unnecessarily. Its gloss reads fi d-dunya, in this world, as the field of worldly affairs, where the parents' due is owed in full.",
            "bn": "মাআরিফুল কুরআন দুটি ক্ষেত্রের মাঝে সীমারেখা টানে। ঈমান ও দ্বীনের প্রশ্নে বাবা-মায়ের কথা মানা যাবে না। আর দুনিয়াবি ব্যাপারে, যেমন শরীর দিয়ে বা অর্থ দিয়ে বা প্রয়োজনীয় অন্য কোনোভাবে তাদের খেদমত করায়, কোনো ত্রুটি করা যাবে না। প্রচলিত ভদ্র রীতি মেনে তাদের সঙ্গে চলতে হবে, কোনো অসম্মান দেখানো যাবে না, তাদের কথার জবাব এমনভাবে দেওয়া যাবে না যাতে তারা অকারণে কষ্ট পায়। এর ব্যাখ্যায় ফিদ দুনইয়া, অর্থাৎ দুনিয়াতে, মানে দুনিয়াবি কাজকর্মের ক্ষেত্র, যেখানে বাবা-মায়ের পাওনা পুরোপুরিই বহাল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Purse, Soft Words, an Invitation",
          "bn": "অর্থ, নরম কথা আর দাওয়াত"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the phrase into concrete duties. The verse, he says, is proof for keeping ties with disbelieving parents through whatever wealth is possible if they are poor, for softening speech to them, and for calling them to Islam with gentleness. His list holds three things together. The child who refused their religion still owes them money in their need, still owes them a soft tongue, and still owes them an invitation to the faith he holds, made with rifq, gentleness.",
            "bn": "কুরতুবী বাক্যটিকে কয়েকটি নির্দিষ্ট দায়িত্বে রূপ দেন। তিনি বলেন, কাফির বাবা-মা গরিব হলে সাধ্যমতো অর্থ দিয়ে তাদের সঙ্গে সম্পর্ক রাখা, তাদের সঙ্গে নরম করে কথা বলা আর কোমলভাবে তাদের ইসলামের দাওয়াত দেওয়া, এ সবের দলিল এই আয়াত। তাঁর তালিকা তিনটি জিনিসকে একসঙ্গে ধরে রাখে। যে সন্তান তাদের ধর্ম প্রত্যাখ্যান করেছে, অভাবের সময় তাদের অর্থ দেওয়ার দায় তার থেকেই যায়। নরম কথার দায়ও থাকে। আর নিজে যে ঈমান পেয়েছে, রিফক বা কোমলতা নিয়ে সেদিকে তাদের ডাকার দায়ও তার থাকে।"
          },
          {
            "en": "He then brings the report of Asma' bint Abi Bakr (RA) asking whether she might keep the tie with her mother, which is told at 60:8 and 9:23. One question of wording is worth noting here. Asma' described her mother as raghiba. It is said this means turning away from Islam. Ibn 'Atiyya, whom al-Qurtubi quotes, held it plainer that she was eager for the tie, since she would not have come to Asma' but for her need.",
            "bn": "এরপর তিনি আসমা বিনতে আবী বকর (রাঃ)-এর বর্ণনা আনেন, যেখানে তিনি জানতে চান মায়ের সঙ্গে সম্পর্ক রাখবেন কি না। ঘটনাটি বলা হয়েছে ৬০:৮ ও ৯:২৩ আয়াতে। এখানে শুধু একটা শব্দের প্রশ্ন উল্লেখ করার মতো। আসমা মায়ের অবস্থা বোঝাতে বলেছিলেন রাগিবা। কেউ কেউ বলেন, এর অর্থ ইসলাম থেকে বিমুখ। কুরতুবী ইবন আতিয়্যার কথা উদ্ধৃত করেন, যাঁর কাছে স্পষ্ট অর্থটি হলো: তিনি সম্পর্ক পেতে আগ্রহী ছিলেন, কারণ প্রয়োজন না থাকলে তিনি আসমার কাছে আসতেনই না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Given in Place",
          "bn": "ছেড়ে আসা পথের বদলে পথ"
        },
        "p": [
          {
            "en": "Wattabi' sabila man anaba ilayya: and follow the way of whoever turns to Me. As-Sa'di ties this clause to the refusal before it. As for following them while they remain in disbelief and sins, he says, do not follow them; follow instead the way of those who turn. The child is not only told what to leave. The verse names a road to walk in its place. For as-Sa'di those who turn are the ones who believe in Allah, His angels, His books and His messengers, surrendered to their Lord and turning to Him.",
            "bn": "ওয়াত্তাবি' সাবীলা মান আনাবা ইলাইয়্যা: আর যে আমার দিকে ফেরে, তার পথ অনুসরণ করো। সা'দী এ অংশকে আগের অস্বীকারের সঙ্গে জুড়ে দেন। তিনি বলেন, তারা কুফর আর গুনাহর মধ্যে থাকা অবস্থায় তাদের অনুসরণ করবেন না, বরং অনুসরণ করুন যারা আল্লাহর দিকে ফেরে তাদের পথ। সন্তানকে শুধু কী ছাড়তে হবে তা বলা হয়নি। কোন পথে হাঁটতে হবে, আয়াত তাও বলে দিয়েছে। সা'দীর কাছে এই ফেরা মানুষেরা হলো যারা আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাব ও তাঁর রাসূলদের প্রতি ঈমান এনেছে, রবের কাছে আত্মসমর্পণ করেছে আর তাঁর দিকে ফিরে এসেছে।"
          },
          {
            "en": "The others name the same company in their own terms. Ibn Kathir says simply: the believers. At-Tabari reads the clause as take the road of whoever repented of his shirk and returned to Islam, and follow Muhammad ﷺ, and he cites Qatada: whoever came toward Me. The Muyassar has the road of whoever repented of his sin, returned to Me and believed in My Messenger Muhammad ﷺ. In each reading the way is marked by a turning, not by a family line.",
            "bn": "বাকিরা একই দলকে নিজ নিজ ভাষায় চিনিয়ে দেন। ইবন কাসীর সংক্ষেপে বলেন: মুমিনরা। তাবারীর ব্যাখ্যা: যে শিরক থেকে তওবা করে ইসলামে ফিরে এসেছে, তার পথে চলো, আর মুহাম্মাদ ﷺ-এর অনুসরণ করো। তিনি কাতাদার কথাও আনেন: যে আমার দিকে এগিয়ে এসেছে। মুয়াসসারে আছে: যে নিজের গুনাহ থেকে তওবা করেছে, আমার দিকে ফিরেছে আর আমার রাসূল মুহাম্মাদ ﷺ-এর প্রতি ঈমান এনেছে, তার পথ। প্রতিটি পাঠে পথটা চেনা যায় ফেরা দিয়ে, বংশ দিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Bakr, the Prophet, Everyone?",
          "bn": "আবু বকর, নবী, নাকি সবাই?"
        },
        "p": [
          {
            "en": "Al-Baghawi offers two answers to who is meant. His own gloss is the religion of whoever came toward My obedience, and that is the Prophet ﷺ and his Companions. Then he relays, from 'Ata' from Ibn 'Abbas (RA), with no chain given, that Abu Bakr (RA) is meant. When he accepted Islam, 'Uthman, Talha, az-Zubayr, Sa'd ibn Abi Waqqas and 'Abd ar-Rahman ibn 'Awf came and asked if he had believed this man, and he said yes. They believed, he brought them to the Prophet ﷺ, and they entered Islam through his guidance.",
            "bn": "কাকে বোঝানো হয়েছে, এ প্রশ্নে বাগাভী দুটি জবাব দেন। তাঁর নিজের ব্যাখ্যা: যে আমার আনুগত্যের দিকে এগিয়ে এসেছে, তার দ্বীন, আর তিনি হলেন নবী ﷺ ও তাঁর সাহাবিরা। এরপর তিনি আতা থেকে, আতা ইবন আব্বাস (রাঃ) থেকে, কোনো সনদ উল্লেখ না করে আনেন যে এখানে আবু বকর (রাঃ)-কে বোঝানো হয়েছে। তিনি ইসলাম গ্রহণ করলে উসমান, তালহা, যুবাইর, সা'দ ইবন আবী ওয়াক্কাস ও আবদুর রহমান ইবন আওফ তাঁর কাছে এসে জানতে চান, তিনি কি এই মানুষটির উপর ঈমান এনেছেন। তিনি বলেন, হ্যাঁ। তাঁরা ঈমান আনেন, তিনি তাঁদের নবী ﷺ-এর কাছে নিয়ে যান, আর তাঁর পথ দেখানোতেই তাঁরা মুসলমান হন।"
          },
          {
            "en": "Al-Qurtubi records a fuller version from an-Naqqash, in which the one addressed is Sa'd and the one who turned is Abu Bakr. His list has six, adding a Sa'id to those five. In it, 39:9, on the one who is devout through the hours of the night, came down about Abu Bakr; when the six heard it they believed, and 39:17 and 39:18, on those who shun false gods and turn to Allah, came down about them. No chain is given here either, and these stay reports.",
            "bn": "কুরতুবী নাক্কাশ থেকে আরও বিস্তারিত একটি ভাষ্য আনেন। তাতে আয়াত সম্বোধন করছে সা'দকে, আর যিনি আল্লাহর দিকে ফিরেছেন তিনি আবু বকর। এ তালিকায় নাম ছয়টি, ওই পাঁচজনের সঙ্গে আছেন সাঈদ নামের একজন। এ ভাষ্যমতে ৩৯:৯ আয়াত, যেখানে রাতের প্রহরে ইবাদতে মগ্ন মানুষের কথা আছে, নাযিল হয় আবু বকরকে নিয়ে। তা শুনে ছয়জন ঈমান আনেন। আর ৩৯:১৭ ও ৩৯:১৮ আয়াত, যেখানে তাগুত বর্জন করে আল্লাহর দিকে ফেরা মানুষের কথা আছে, নাযিল হয় তাঁদের নিয়ে। এখানেও কোনো সনদ নেই, তাই এগুলো বর্ণনাই থাকে।"
          },
          {
            "en": "Two questions run together here: who is told to follow, and whom he follows. On the first, an-Naqqash names Sa'd, al-Qurtubi calls the clause a counsel to the whole world, as though whoever is commanded is man as such, and al-Baghawi notes, as it is said, that the verse is general for all people. On the second, al-Qurtubi calls it the way of the prophets and the righteous, and records, as it is said, that the Prophet ﷺ is meant. The commentators leave both questions open, and so does this article.",
            "bn": "এখানে দুটি প্রশ্ন একসঙ্গে চলছে: অনুসরণের নির্দেশ কাকে দেওয়া হলো, আর সে অনুসরণ করবে কাকে। প্রথম প্রশ্নে নাক্কাশ সা'দের নাম বলেন। কুরতুবী বাক্যটিকে বলেন গোটা জগতের প্রতি এক উপদেশ, যেন নির্দেশ পাচ্ছে মানুষ, যে-ই হোক। বাগাভী 'বলা হয়' শব্দে আনেন যে আয়াতটি সব মানুষের জন্য সাধারণ। দ্বিতীয় প্রশ্নে কুরতুবী বলেন, এ পথ নবীদের ও নেককারদের পথ। 'বলা হয়' শব্দে তিনি আরও আনেন যে আল্লাহর দিকে যিনি ফিরেছেন, তিনি নবী ﷺ। তাফসীরকারেরা দুটি প্রশ্নই খোলা রেখেছেন, এ প্রবন্ধও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heart Drawn, Then Feet",
          "bn": "আগে মন টানে, পরে পা চলে"
        },
        "p": [
          {
            "en": "As-Sa'di explains what following their way involves. It is to walk their road in inaba, turning to Allah, which he defines as the drawing of the heart's drives and wants toward Allah, after which the body's striving follows in what pleases Allah and brings one near to Him. The order in his definition matters. Inaba begins inside, as a pull of the heart, and only then shows in the limbs. Al-Qurtubi's gloss of the verb anaba points the same way: to incline toward a thing and return to it.",
            "bn": "তাদের পথ অনুসরণ করা মানে কী, সা'দী তা বুঝিয়ে দেন। মানে হলো ইনাবা বা আল্লাহর দিকে ফেরায় তাদের পথে চলা। ইনাবার সংজ্ঞা তিনি দেন এভাবে: মনের সব তাড়না আর চাওয়া আল্লাহর দিকে টেনে নেওয়া, তারপর শরীরের চেষ্টা সেই টানের পেছনে চলে, এমন কাজে যা আল্লাহকে খুশি করে আর তাঁর কাছে নিয়ে যায়। তাঁর সংজ্ঞায় ক্রমটা গুরুত্বপূর্ণ। ইনাবা শুরু হয় ভেতরে, মনের টান হিসেবে, তারপরই তা হাত-পায়ে দেখা দেয়। আনাবা ক্রিয়ার যে ব্যাখ্যা কুরতুবী দেন, তাও একই দিকে ইশারা করে: কোনো কিছুর দিকে ঝুঁকে পড়া আর তার কাছে ফিরে যাওয়া।"
          },
          {
            "en": "For whoever this verse addresses, that is a mercy. They have just been told to refuse the people closest to them on the matter that weighs most, and the next words do not leave an empty space where the parents' lead used to be. They give a company to walk with, known by where their hearts are drawn rather than by where they were born. On this reading, refusing a parent's religion is not left as a lonely stand. It becomes a change of company on the same road toward Allah.",
            "bn": "আয়াত যাকে সম্বোধন করছে, তার জন্য এ এক রহমত। সবচেয়ে কাছের মানুষদের তাকে এইমাত্র না বলতে হয়েছে, তাও সবচেয়ে ভারী প্রশ্নে। কিন্তু পরের কথাগুলো বাবা-মায়ের দেখানো পথের জায়গাটা ফাঁকা রেখে দেয় না। তার হাতে তুলে দেয় একদল সঙ্গী, যাদের চেনা যায় তাদের মন কোন দিকে টানে তা দিয়ে, কোথায় জন্ম তা দিয়ে নয়। এভাবে পড়লে বাবা-মায়ের ধর্ম প্রত্যাখ্যান করা একাকী কোনো লড়াই হয়ে থাকে না। তা হয়ে যায় আল্লাহর দিকের পথে নতুন সঙ্গীদের সঙ্গে হাঁটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Then the You Turns Plural",
          "bn": "শেষে সম্বোধন বহুবচনে"
        },
        "p": [
          {
            "en": "Thumma ilayya marji'ukum fa-unabbi'ukum bima kuntum ta'malun: then to Me is your return, and I will inform you of what you used to do. Until now the verse has spoken to one person, in the singular of jahadaka and tuti'huma. Here the you becomes plural. As-Sa'di names who stands in it: the obedient and the disobedient, the one who turns and whoever else, and nothing of their deeds is hidden from Allah. Al-Qurtubi reads it as a threat of the raising of those in the graves, and of a halt over deeds small and large.",
            "bn": "সুম্মা ইলাইয়্যা মারজি'উকুম ফাউনাব্বি'উকুম বিমা কুনতুম তা'মালূন: তারপর আমার কাছেই তোমাদের ফেরা, আর তোমরা যা করতে, তা আমি তোমাদের জানিয়ে দেব। এতক্ষণ আয়াত কথা বলছিল একজনের সঙ্গে, জাহাদাকা আর তুতি'হুমা শব্দে একবচনে। এখানে এসে সম্বোধন হয়ে যায় বহুবচন। সা'দী জানিয়ে দেন এর ভেতরে কারা আছে: অনুগত আর নাফরমান, আল্লাহর দিকে ফেরা মানুষ আর বাকি সবাই। তাদের কোনো আমলই আল্লাহর কাছে গোপন থাকে না। কুরতুবী এতে দেখেন সতর্কবাণী: কবরবাসীদের পুনরুত্থান, আর ছোট-বড় সব আমলের সামনে দাঁড় করানো।"
          },
          {
            "en": "This needs stating without hedging. The verse describes parents pressing a child toward shirk, and it withdraws obedience in that demand and no further. It gives no warrant for harshness toward non-Muslim parents, for neglecting them, for withholding the support al-Qurtubi names, or for cutting the tie. The commentators read it the other way. The refusal is fenced around one act, and the person who asks it stays a parent, owed company, care and a gentle word for as long as this world lasts.",
            "bn": "কথাটা কোনো দ্বিধা ছাড়াই বলা দরকার। আয়াত বর্ণনা করছে এমন বাবা-মায়ের কথা, যারা সন্তানকে শিরকের দিকে চাপ দেয়। আর আয়াত আনুগত্য তুলে নেয় শুধু সেই দাবিতে, এর বাইরে নয়। অমুসলিম বাবা-মায়ের সঙ্গে কঠোর আচরণ, তাদের অবহেলা, কুরতুবী যে আর্থিক সাহায্যের কথা বলেন তা আটকে রাখা, কিংবা সম্পর্ক ছিন্ন করা, এর কোনোটার অনুমতি এ আয়াত দেয় না। তাফসীরকারেরা বরং উল্টোটাই পড়েছেন। না বলার বেড়া কেবল একটি কাজের চারপাশে। যিনি সে কাজ চাইছেন, তিনি বাবা বা মা-ই থাকেন, আর দুনিয়া যতদিন আছে, সঙ্গ, যত্ন আর নরম কথা তাঁর পাওনা।"
          }
        ]
      }
    ]
  },
  "31:16": {
    "sections": [
      {
        "h": {
          "en": "The Father Speaks Again",
          "bn": "বাবা আবার কথা বলেন"
        },
        "p": [
          {
            "en": "Ya bunayya innaha in taku mithqala habbatin min khardal: my dear son, if it should be the weight of a grain of mustard seed. Luqman's first counsel, in 31:13, warned his son against shirk. Then came Allah's own words about parents, and the reflection on 31:14 explains why they stand there. Now the father resumes with the words he began with, ya bunayya, and he will say them once more in 31:17.",
            "bn": "ইয়া বুনাইয়্যা ইন্নাহা ইন তাকু মিসকালা হাব্বাতিন মিন খারদাল: হে আমার বাছা, তা যদি সরিষার একটা দানার ওজনেরও হয়। ৩১:১৩ আয়াতে লুকমানের প্রথম নসীহত ছিল শিরকের ব্যাপারে সতর্কতা। এরপর এসেছে পিতা-মাতা নিয়ে আল্লাহর নিজের কথা। তা মাঝখানে কেন, ৩১:১৪ আয়াতের আলোচনায় বলা আছে। এবার বাবা আবার শুরু করেন সেই একই ডাকে, ইয়া বুনাইয়্যা। ৩১:১৭ আয়াতে তিনি আরও একবার এভাবে ডাকবেন।"
          },
          {
            "en": "What he says next is a single picture: something no heavier than a mustard seed, inside a rock, or anywhere in the heavens or the earth, and Allah will bring it out. No command is given here; the commands begin in the next verse. Luqman gives his son something to know before he gives him something to do. Al-Qurtubi says he meant to teach his son the extent of Allah's power, and that this was the furthest point he could make him understand.",
            "bn": "এরপর তিনি যা বলেন, তা একটামাত্র ছবি। একটা জিনিস, ওজনে সরিষার দানার বেশি নয়। সেটা পাথরের ভেতরে থাকতে পারে, আসমান বা যমীনের যেকোনো জায়গায় থাকতে পারে। আল্লাহ তা বের করে আনবেন। এখানে কোনো আদেশ নেই, আদেশ শুরু হবে পরের আয়াতে। করার কিছু দেওয়ার আগে লুকমান ছেলেকে জানার কিছু দেন। কুরতুবী বলেন, উদ্দেশ্য ছিল ছেলেকে আল্লাহর ক্ষমতার পরিমাণ জানানো, আর ছেলেকে তিনি সর্বোচ্চ এ পর্যন্তই বোঝাতে পারতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pronoun Stands For",
          "bn": "সর্বনামটা কীসের বদলে"
        },
        "p": [
          {
            "en": "Much turns on a small pronoun in innaha, it. At-Tabari reports that the scholars of Arabic differed over it. Some grammarians of Basra said it stands for the sin or the wrong: my son, if the sin should be the weight of a mustard seed. Al-Baghawi also refers it to the sin. Ibn Kathir glosses it as the injustice or the sin. He notes that some allowed it to be a pronoun that only introduces the statement, and he calls the first view more fitting.",
            "bn": "ইন্নাহা শব্দের ছোট্ট সর্বনামটার উপর অনেক কিছু নির্ভর করে। ‘তা’ বলতে কী? তাবারী জানান, আরবি ভাষার পণ্ডিতরা এ নিয়ে একমত হননি। বসরার কোনো কোনো ব্যাকরণবিদ বলেছেন, এর মানে গুনাহ বা অন্যায়: বাছা, গুনাহটা যদি সরিষার দানার ওজনেরও হয়। বাগাভীও সর্বনামটাকে গুনাহের দিকে ফেরান। ইবন কাসীরের ব্যাখ্যায় এ হলো জুলুম বা গুনাহ। তিনি জানান, কেউ কেউ একে এমন সর্বনামও ধরেছেন যা শুধু বাক্যের সূচনা করে। তবে তাঁর কাছে প্রথম মতটাই বেশি মানানসই।"
          },
          {
            "en": "Some grammarians of Kufa said the pronoun is only a support that opens the sentence, and the verb is feminine because the seed is meant. At-Tabari prefers this view. Allah, he argues, did not promise to repay His servants for their bad deeds and not their good ones; He promised to repay both. So he reads: if the matter be the weight of a mustard seed, of good or evil that you have done, Allah will bring it on the Day of Resurrection, to pay you its recompense in full.",
            "bn": "কুফার কোনো কোনো ব্যাকরণবিদ বলেছেন, সর্বনামটা শুধু বাক্য শুরু করার খুঁটি। আর ক্রিয়াটি স্ত্রীলিঙ্গে এসেছে, কারণ উদ্দেশ্য দানাটা। তাবারী এই মতকেই অগ্রাধিকার দেন। তাঁর যুক্তি, আল্লাহ বান্দাদের এমন ওয়াদা দেননি যে শুধু মন্দ কাজের বদলা দেবেন, ভালো কাজের দেবেন না। তিনি দুটোরই বদলা দেওয়ার ওয়াদা করেছেন। তাই তাবারীর পাঠ এই: তোমার করা ভালো বা মন্দ কোনো বিষয় যদি সরিষার দানার ওজনেরও হয়, আল্লাহ কিয়ামতের দিন তা এনে হাযির করবেন, যাতে তোমাকে তার পুরো বদলা দেন।"
          },
          {
            "en": "At-Tabari cites Qatada for the words of good or evil, and the Muyassar likewise has the bad deed or the good deed. Al-Qurtubi takes the pronoun in innaha as standing for the matter as a whole, and records, under the words it is said, that deeds are meant, disobedience and obedience. Ibn Kathir, who refers it to the wrong, still writes that Allah will repay it, good with good and evil with evil. The views stand side by side.",
            "bn": "‘ভালো বা মন্দ’ কথাটার জন্য তাবারী কাতাদার বক্তব্য আনেন। মুয়াসসারেও আছে মন্দ কাজ অথবা ভালো কাজ। কুরতুবী ইন্নাহা শব্দের সর্বনামটাকে ধরেন গোটা বিষয়টার বদলে। আর ‘বলা হয়’ বলে একটি মত তুলে ধরেন: এখানে উদ্দেশ্য আমল, নাফরমানি আর আনুগত্য দুটোই। ইবন কাসীর সর্বনামটাকে অন্যায়ের দিকে ফেরালেও লেখেন, আল্লাহ এর বদলা দেবেন, ভালো হলে ভালো, মন্দ হলে মন্দ। মতগুলো পাশাপাশি রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Seed Is Provision",
          "bn": "দানাটা যখন রিযিক"
        },
        "p": [
          {
            "en": "Al-Qurtubi begins with a different reading, before he comes to deeds. If a person had provision the weight of a mustard seed in any of these places, he says, Allah would bring it and drive it to whoever it belongs to. He draws the lesson at once: do not be so concerned for provision that it takes you away from the obligatory duties, and from following the way of those who turn to Allah, the way named in 31:15.",
            "bn": "আমলের কথায় আসার আগে কুরতুবী শুরু করেন অন্য এক ব্যাখ্যা দিয়ে। তিনি বলেন, এসব জায়গার কোথাও যদি কারও সরিষার দানা পরিমাণ রিযিকও থাকত, আল্লাহ তা এনে যার রিযিক তার কাছেই পৌঁছে দিতেন। শিক্ষাটাও তিনি সঙ্গে সঙ্গে বলে দেন। রিযিকের চিন্তায় এত ডুবে যেয়ো না যে ফরয আদায় ছুটে যায়, ছুটে যায় আল্লাহর দিকে ফিরে আসা মানুষদের পথে চলা। সে পথের কথা আছে ৩১:১৫ আয়াতে।"
          },
          {
            "en": "He also notices how the two readings differ in tone. If deeds are meant, he says, the counsel gathers hope and warning together, added to its showing of Allah's power. If provision is meant, there is neither hope nor warning in it. Of the commentaries read here, his alone brings provision into the verse, and he gives it first, without naming who held it.",
            "bn": "দুই ব্যাখ্যার সুর যে আলাদা, কুরতুবী তাও খেয়াল করেন। তিনি বলেন, আমল উদ্দেশ্য হলে এ নসীহতে আল্লাহর ক্ষমতার বর্ণনার সঙ্গে আশা আর সতর্কতা দুটোই জড়ো হয়। রিযিক উদ্দেশ্য হলে এতে আশার কথাও নেই, সতর্কতার কথাও নেই। এখানে যেসব তাফসীর পড়া হয়েছে, তার মধ্যে রিযিকের কথা এনেছেন শুধু তিনিই। তিনি এটিই আগে বলেন, তবে মতটি কার, সে নাম দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Weight, Two Recitations",
          "bn": "এক ওজন, দুই কিরাআত"
        },
        "p": [
          {
            "en": "The word for weight is recited in two ways, as al-Qurtubi reports. The majority of reciters, he says, read mithqala, the predicate of the verb, whose subject is left unsaid. Nafi' read mithqalu; the verb here, he explains, has the sense of occurs, and so needs no predicate. At-Tabari sets out the grammar of both forms and names no reciter. Neither of them draws a different counsel from the vowel.",
            "bn": "ওজন বোঝানো শব্দটা দুইভাবে পড়া হয়, কুরতুবী তা জানান। তাঁর কথায়, বেশির ভাগ কারী পড়েন মিসকালা। তখন এটি ক্রিয়ার বিধেয়, আর উদ্দেশ্যটা উহ্য। নাফি' পড়েছেন মিসকালু। কুরতুবী বোঝান, ক্রিয়াটি এখানে ‘ঘটা’ অর্থে, তাই তার বিধেয় লাগে না। তাবারী দুই রূপেরই ব্যাকরণ খুলে দেখান, কোনো কারীর নাম বলেন না। হরকতের এ তফাত থেকে দুজনের কেউই আলাদা কোনো নসীহত বের করেন না।"
          },
          {
            "en": "The phrase a seed's weight, al-Qurtubi says, suits solid things, as the measure of a seed, and it suits deeds too, as whatever would weigh, by way of likeness, as much as a seed. Of the mustard seed he reports the saying that the senses find no heaviness in it, since it does not tip a scale. The same seed returns in 21:47, and the reflection there says more about it.",
            "bn": "কুরতুবী বলেন, ‘একটা দানার ওজন’ কথাটা বস্তুর বেলায় খাটে, মানে দানার সমান পরিমাণ। আমলের বেলায়ও খাটে, মানে উপমা হিসেবে যা ওজনে একটা দানার সমান হতো। সরিষার দানা নিয়ে তিনি একটি কথা উদ্ধৃত করেন: ইন্দ্রিয় এর কোনো ভার টের পায় না, কারণ এতে দাঁড়িপাল্লা ঝোঁকে না। ২১:৪৭ আয়াতেও এই একই দানার কথা আছে। সেখানকার আলোচনায় দানাটা নিয়ে আরও বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rock, the Heavens, the Earth",
          "bn": "পাথর, আসমান আর যমীন"
        },
        "p": [
          {
            "en": "Fa-takun fi sakhratin: and it be in a rock. Qatada, cited by at-Tabari and al-Baghawi, says a mountain, and the Muyassar says inside a mountain. As-Sa'di says in the middle of the rock. Ibn Kathir takes the evident sense to be that this grain, paltry as it is, would be shown and brought to light by Allah's subtle knowledge even from inside a rock. Al-Qurtubi records the view that the wording goes to the furthest limit to make the point understood: His power reaches what lies in the folds of a rock.",
            "bn": "ফাতাকুন ফী সাখরাতিন: আর তা থাকে কোনো পাথরের ভেতরে। তাবারী ও বাগাভী কাতাদার কথা আনেন, এর মানে পাহাড়। মুয়াসসার বলে, পাহাড়ের ভেতরে। সা'দী বলেন, পাথরের মাঝখানে। ইবন কাসীরের কাছে বাহ্যিক অর্থ এই: দানাটা যত তুচ্ছই হোক, পাথরের ভেতরে থাকলেও আল্লাহ তাঁর সূক্ষ্ম জ্ঞানে তা প্রকাশ করে দেবেন, সামনে নিয়ে আসবেন। কুরতুবী একটি মত জানান, কথাটা ভালো করে বোঝাতে এখানে একেবারে শেষ সীমা পর্যন্ত যাওয়া হয়েছে। পাথরের ভাঁজে যা আছে, আল্লাহর ক্ষমতা সেখানেও পৌঁছায়।"
          },
          {
            "en": "Several commentaries also relay reports that one particular rock is meant. The reports exist, but these commentators do not rest the verse on them. At-Tabari sets them beside Qatada's mountain and states no preference. Al-Baghawi passes them on without comment. Ibn Kathir mentions them, then gives the evident sense quoted above. Al-Qurtubi allows one such idea as possible, and says the phrase may also be there for emphasis. The reflection on 6:59 follows Allah's knowledge to a falling leaf and a grain in the earth's darkness.",
            "bn": "কয়েকটি তাফসীরে এমন বর্ণনাও আছে যে এখানে বিশেষ একটা পাথরের কথা বলা হয়েছে। এমন বর্ণনা আছে, তবে এই তাফসীরকাররা আয়াতের অর্থকে সেগুলোর উপর দাঁড় করান না। তাবারী সেগুলোকে কাতাদার ‘পাহাড়’ মতের পাশে রাখেন, কোনোটাকে অগ্রাধিকার দেন না। বাগাভী কোনো মন্তব্য ছাড়াই তা উল্লেখ করেন। ইবন কাসীর সেগুলোর কথা বলে তারপর উপরে বলা বাহ্যিক অর্থটা দেন। কুরতুবী এমন একটি ধারণাকে সম্ভব বলেন, আবার বলেন, কথাটা জোর দেওয়ার জন্যও আসতে পারে। আল্লাহর জ্ঞান কীভাবে ঝরা পাতা আর যমীনের অন্ধকারের দানা পর্যন্ত পৌঁছায়, ৬:৫৯ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Only Known, but Brought",
          "bn": "শুধু জানা নয়, হাযির করা"
        },
        "p": [
          {
            "en": "Ya'ti biha Allah: Allah will bring it. Abu Malik, cited by at-Tabari, explained this as Allah knows it. At-Tabari answers that he does not know bring it to mean know it, unless the speaker intended that Luqman described Allah this way because Allah knows where each thing is and no place of it is hidden from Him. Then, he grants, the reading has a point. His own keeps the verb at full strength: Allah brings the thing itself on the Day of Resurrection.",
            "bn": "ইয়া'তি বিহাল্লাহ: আল্লাহ তা এনে হাযির করবেন। তাবারী আবু মালিকের ব্যাখ্যা আনেন, এর মানে আল্লাহ তা জানেন। তাবারীর জবাব, ‘এনে হাযির করা’ মানে ‘জানা’, এমন ব্যবহার তাঁর জানা নেই। তবে বক্তার উদ্দেশ্য যদি এই হয় যে, প্রতিটি জিনিস কোথায় আছে আল্লাহ তা জানেন, কোনো জায়গা তাঁর কাছে গোপন নয়, আর লুকমান সে কারণেই আল্লাহর এমন বর্ণনা দিয়েছেন, তাহলে কথাটার একটা ভিত্তি থাকে। তাঁর নিজের ব্যাখ্যায় ক্রিয়াটি পুরো অর্থেই থাকে: আল্লাহ কিয়ামতের দিন জিনিসটাকেই এনে হাযির করবেন।"
          },
          {
            "en": "When will this be? Ibn Kathir says on the Day of Resurrection, when Allah sets up the just scales. He cites 21:47, which has Luqman's very measure, mithqala habbatin min khardal, and 99:7 and 99:8, on the speck of good and the speck of evil. What a father says here to his son, Allah says there about every soul. The scales and the speck are taken up in the reflections on those verses.",
            "bn": "এটা কখন হবে? ইবন কাসীর বলেন, কিয়ামতের দিন, আল্লাহ যখন ন্যায়ের পাল্লা বসাবেন। তিনি ২১:৪৭ আয়াত আনেন, যেখানে হুবহু লুকমানের মাপটাই আছে, মিসকালা হাব্বাতিন মিন খারদাল। আনেন ৯৯:৭ ও ৯৯:৮ আয়াতও, অণু পরিমাণ ভালো আর অণু পরিমাণ মন্দের কথা। এখানে বাবা যে কথা ছেলেকে বলছেন, সেখানে আল্লাহ তা বলছেন প্রত্যেক মানুষের ব্যাপারে। পাল্লা আর অণুর কথা আছে সেসব আয়াতের আলোচনায়।"
          },
          {
            "en": "As-Sa'di rests the bringing on three things together: the breadth of Allah's knowledge, the completeness of His awareness, and the perfection of His power. Ma'arif al-Qur'an, which treats the verse as Luqman's second counsel on belief, says much the same. Allah's knowledge surrounds every particle, and He can, when He wills, cause a thing to be present where He wills. It counts this among the basic beliefs of Islam and calls it a great proof of the oneness of Allah.",
            "bn": "এই হাযির করার পেছনে সা'দী একসঙ্গে তিনটি বিষয় দেখেন: আল্লাহর জ্ঞানের ব্যাপ্তি, তাঁর খবর রাখার পূর্ণতা, আর তাঁর ক্ষমতার পরিপূর্ণতা। মাআরিফুল কুরআন এ আয়াতকে দেখে আকীদা নিয়ে লুকমানের দ্বিতীয় নসীহত হিসেবে, আর তার কথাও অনেকটা এমন। আল্লাহর জ্ঞান প্রতিটি কণাকে ঘিরে আছে। তিনি যখন চান, যেখানে চান, কোনো জিনিসকে সেখানে হাযির করতে পারেন। এ তাফসীরে এটি ইসলামের মৌলিক বিশ্বাসগুলোর একটি, আর আল্লাহর একত্বের বড় এক প্রমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Latif, Khabir, and the Grain",
          "bn": "লাতীফ, খাবীর আর সেই দানা"
        },
        "p": [
          {
            "en": "The verse closes on two names: inna Allaha latifun khabir. At-Tabari reads both through the picture just drawn. Allah is Latif in drawing the grain out of its place, wherever it is, and Khabir of that place. He cites Qatada to the same effect: subtle in bringing it out, aware of where it rests. Al-Baghawi gives these two glosses as well, and then quotes al-Hasan, who took the meaning of the whole verse to be that Allah encompasses all things, the small and the large.",
            "bn": "আয়াতটি শেষ হয় দুটি নামে: ইন্নাল্লাহা লাতীফুন খাবীর। তাবারী দুটি নামকেই এইমাত্র আঁকা ছবিটার ভেতর দিয়ে পড়েন। দানাটা যেখানেই থাকুক, সেখান থেকে তা বের করে আনায় আল্লাহ লাতীফ, আর জায়গাটা সম্পর্কে তিনি খাবীর। একই অর্থে তিনি কাতাদার কথা আনেন: তা বের করে আনায় সূক্ষ্ম, তা কোথায় আছে সে খবর রাখেন। বাগাভীও এ দুটি ব্যাখ্যা দেন। তারপর আনেন হাসানের কথা, যাঁর মতে গোটা আয়াতের অর্থ হলো, ছোট-বড় সব কিছু আল্লাহর আয়ত্তে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di place the subtlety in the knowledge itself. For Ibn Kathir, nothing is hidden from Him however fine and slight, and He is aware of the creeping of ants in the pitch-dark night. For as-Sa'di, He is so subtle in knowledge and awareness that He sees inner things and secrets, and what deserts and seas conceal. The Muyassar turns the names toward people: kind to His servants, aware of their deeds. The same pair closes 22:63, and the reflections there and on 67:14 follow the names further.",
            "bn": "ইবন কাসীর ও সা'দী সূক্ষ্মতাকে দেখেন জ্ঞানের মধ্যেই। ইবন কাসীরের কথায়, জিনিস যত মিহি আর যত সামান্যই হোক, তাঁর কাছে গোপন থাকে না। ঘুটঘুটে অন্ধকার রাতে পিঁপড়ার হেঁটে চলার খবরও তিনি রাখেন। সা'দীর কথায়, জ্ঞানে ও খবর রাখায় তিনি এতই সূক্ষ্ম যে ভেতরের বিষয় আর গোপন কথা, মরুভূমি আর সমুদ্রের আড়ালের জিনিস, সবই তিনি দেখেন। মুয়াসসার নাম দুটিকে মানুষের দিকে ফেরায়: তিনি বান্দাদের প্রতি দয়ালু, তাদের আমলের খবর রাখেন। ২২:৬৩ আয়াতও এই জোড়া নামে শেষ হয়। সেখানকার আর ৬৭:১৪ আয়াতের আলোচনায় নাম দুটির কথা আরও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Care in a Father's Voice",
          "bn": "বাবার গলায় মমতা"
        },
        "p": [
          {
            "en": "Two commentaries pass on a question from the son. In al-Baghawi, with no chain, and in al-Qurtubi, who names Muqatil, he asks his father: if I do a wrong where no one sees me, how will Allah know it? Al-Qurtubi also relays, without a chain, that he asked about a seed fallen to the bottom of the sea. These are passed on as reports only. The father's answer, as the verse gives it, names no punishment. It tells his son about Allah.",
            "bn": "দুটি তাফসীরে ছেলের একটি প্রশ্নের কথা আছে। বাগাভী তা আনেন সনদ ছাড়া, কুরতুবী আনেন মুকাতিলের নাম করে। ছেলে জিজ্ঞেস করে, বাবা, আমি যদি এমন জায়গায় অন্যায় করি যেখানে কেউ আমাকে দেখে না, আল্লাহ তা কীভাবে জানবেন? কুরতুবী সনদ ছাড়া আরও আনেন, ছেলে জিজ্ঞেস করেছিল সমুদ্রের তলায় পড়া একটা দানার কথা। এগুলো শুধু বর্ণনা হিসেবেই এসেছে। আয়াতে বাবার যে জবাব আছে, তাতে কোনো শাস্তির নাম নেই। আছে আল্লাহর পরিচয়।"
          },
          {
            "en": "The caution is real, and it is not the whole. As-Sa'di finds here an urging to live mindful that Allah watches and to obey Him as far as one can, with a deterrent from ugly deeds, few or many. Al-Qurtubi, on the reading of deeds, hears hope beside the warning. On at-Tabari's reading the seed may be a good deed; to give our own examples, a sweet shared, or a truth told when a lie was easier.",
            "bn": "সতর্কতাটা সত্যি, তবে সেটুকুই সব নয়। সা'দী এখানে তাগিদ দেখেন, মানুষ যেন মনে রাখে আল্লাহ দেখছেন, আর সাধ্যমতো তাঁর আনুগত্য করে। সঙ্গে দেখেন মন্দ কাজের ব্যাপারে ভয় দেখানো, তা কম হোক বা বেশি। আমলের ব্যাখ্যায় কুরতুবী সতর্কতার পাশে আশাও শোনেন। তাবারীর ব্যাখ্যায় দানাটা হতে পারে কোনো ভালো কাজ। আমাদের দেওয়া উদাহরণ: ভাগ করে খাওয়া একটা মিষ্টি, কিংবা মিথ্যা বলা সহজ ছিল এমন সময়ে বলা একটা সত্য কথা।"
          },
          {
            "en": "None of the commentaries read here ties a hadith from al-Bukhari or Muslim to this verse. A general narration, not attached to it, speaks to how such things are taught. Muslim (2593) records from 'A'isha (RA) that the Messenger of Allah ﷺ said: \"'A'isha, verily Allah is kind and He loves kindness and confers upon kindness which he does not confer upon severity and does not confer upon anything else besides it (kindness).\" The Arabic word is rifq, gentleness. Muslim gives no separate grading beyond placing it in his Sahih.",
            "bn": "এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই বুখারী বা মুসলিমের কোনো হাদীসকে এ আয়াতের সঙ্গে জোড়েনি। তবে এমন কথা কীভাবে শেখাতে হয়, সে বিষয়ে একটি সাধারণ হাদীস আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। মুসলিম (২৫৯৩) আয়েশা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: ‘হে আয়েশা! নিশ্চয়ই আল্লাহ কোমল, তিনি কোমলতা ভালোবাসেন। কোমলতার জন্য তিনি যা দেন, কঠোরতার জন্য তা দেন না, কোমলতা ছাড়া অন্য কিছুর জন্যও তা দেন না।’ (আমাদের অনুবাদ) আরবি শব্দটি রিফক, মানে কোমলতা। নিজের সহীহ গ্রন্থে রাখা ছাড়া মুসলিম আলাদা করে এর কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "What follows is our own reflection, not the commentators'. Some readers first met this truth as a threat held over their heads. The verse describes what Allah knows and brings. It gives no parent leave to frighten, spy on or strike a child in its name, and no one leave to dig for another's hidden faults; the bringing out here is Allah's. A child can be told it the way Luqman tells it, with affection first, as something to lean on.",
            "bn": "এরপরের কথাগুলো আমাদের নিজেদের ভাবনা, তাফসীরকারদের নয়। কোনো কোনো পাঠকের কাছে এ সত্য প্রথম এসেছিল মাথার উপর ঝোলানো হুমকি হয়ে। আয়াতটি বলছে আল্লাহ কী জানেন, কী হাযির করেন। এর নাম করে শিশুকে ভয় দেখানো, তার পেছনে গোয়েন্দাগিরি করা বা তাকে মারার অনুমতি কোনো বাবা-মাকে এ আয়াত দেয় না। অন্যের গোপন দোষ খুঁড়ে বের করার অনুমতিও কাউকে দেয় না। এখানে বের করে আনার কাজটা আল্লাহর। শিশুকে কথাটা বলা যায় লুকমানের মতো করেই, আগে মমতা দিয়ে, ভরসা করার মতো একটা কথা হিসেবে।"
          },
          {
            "en": "This too is our own word, for anyone who was hurt in secret as a child. What was done to you was never hidden from Allah, and it was not your fault. If you are being harmed now, child or adult, please tell someone safe: a relative you trust, a teacher, a doctor, or a helpline where you live. If the first person does not listen, tell another. Asking for help is not digging up someone's faults. And if the verse still tightens your chest, go back to how it begins: my dear son.",
            "bn": "এ কথাটাও আমাদের নিজেদের, ছোটবেলায় যাকে গোপনে কষ্ট দেওয়া হয়েছে তার জন্য। আপনার সঙ্গে যা করা হয়েছে, আল্লাহর কাছে তা কখনো গোপন ছিল না, আর তাতে আপনার কোনো দোষ ছিল না। এখনো যদি কেউ আপনার ক্ষতি করে, আপনি শিশু হোন বা বড়, নিরাপদ কাউকে বলুন: বিশ্বাস করেন এমন কোনো আত্মীয়, শিক্ষক, ডাক্তার, কিংবা আপনার এলাকার কোনো হেল্পলাইন। প্রথমজন না শুনলে আরেকজনকে বলুন। সাহায্য চাওয়া মানে কারও দোষ খুঁড়ে বের করা নয়। আয়াতটা শুনে এখনো যদি বুক ভার হয়ে আসে, তবে শুরুটায় ফিরে যান: হে আমার বাছা।"
          }
        ]
      }
    ]
  },
  "31:17-19": {
    "sections": [
      {
        "h": {
          "en": "The Counsel Turns Outward",
          "bn": "নসীহত এবার বাইরের দিকে"
        },
        "p": [
          {
            "en": "Luqman's counsel to his son has two halves. The first, in 31:13 and 31:16, is about what the son must believe: no partner beside Allah, and no deed so small, though it weigh a mustard seed and lie inside a rock, that Allah will not bring it forth. Between them stands Allah's own word on parents, in 31:14 and 31:15, which has its own article. With 31:17 to 31:19 the counsel turns outward: what the son must do, how he must face people, how he must walk and speak.",
            "bn": "ছেলের প্রতি লুকমানের নসীহতের দুটি ভাগ। প্রথম ভাগ ৩১:১৩ ও ৩১:১৬ আয়াতে, সেখানে কথা বিশ্বাস নিয়ে। আল্লাহর কোনো শরীক নেই। আর কোনো আমল যত ছোটই হোক, সরিষার দানার ওজনে হলেও, পাথরের ভেতরে লুকিয়ে থাকলেও, আল্লাহ তা বের করে আনবেন। এ দুইয়ের মাঝখানে পিতা-মাতা নিয়ে আল্লাহর নিজের কথা, ৩১:১৪ ও ৩১:১৫ আয়াতে, যার আলোচনা আলাদা প্রবন্ধে আছে। ৩১:১৭ থেকে ৩১:১৯ আয়াতে এসে নসীহত মুখ ফেরায় বাইরের দিকে। ছেলে কী করবে, মানুষের সামনে কীভাবে দাঁড়াবে, কীভাবে হাঁটবে, কীভাবে কথা বলবে।"
          },
          {
            "en": "Of the speaker the commentaries fetched here say little. Ibn Kathir calls him Luqman al-Hakim, Luqman the Wise. Al-Baghawi, closing his comment on 31:19, reports from Wahb that Luqman spoke twelve thousand chapters of wisdom, and from Khalid ar-Rab'i that he was an Abyssinian slave. His master told him to slaughter a sheep and bring its two best morsels, and he brought the tongue and the heart; told to bring the two worst, he brought the same. Nothing is better than these when they are good, he said, nor worse when they are bad.",
            "bn": "বক্তা নিজে কে ছিলেন, এ আয়াতগুলোর জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে সেগুলো তা নিয়ে কমই বলে। ইবন কাসীর তাঁকে বলেন লুকমান আল-হাকীম, প্রজ্ঞাবান লুকমান। বাগাভী ৩১:১৯ আয়াতের আলোচনার শেষে ওয়াহবের সূত্রে আনেন, লুকমান প্রজ্ঞার ১২ হাজার অধ্যায় বলে গেছেন। আর খালিদ আর-রাবঈর সূত্রে আনেন, তিনি ছিলেন হাবশার এক গোলাম। মনিব একটি ভেড়া জবাই করে তার সবচেয়ে ভালো দুটি টুকরা আনতে বললেন। তিনি আনলেন জিহ্বা আর হৃৎপিণ্ড। সবচেয়ে খারাপ দুটি আনতে বলা হলে আনলেন সেই একই জিনিস। বললেন, এ দুটি ভালো থাকলে এদের চেয়ে ভালো কিছু নেই, খারাপ হলে এদের চেয়ে খারাপও কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "First the Prayer",
          "bn": "সবার আগে নামায"
        },
        "p": [
          {
            "en": "Ya bunayya, aqimi as-salah: my dear son, establish the prayer. At-Tabari glosses it with a single phrase, bi-hududiha, with its limits. Ibn Kathir widens it to its limits, its obligations and its times, and the Muyassar says complete, with its pillars, its conditions and its required acts. As-Sa'di explains why it is named first: Luqman urged it and singled it out because it is the greatest of the bodily acts of worship. The surah's portrait of the doer of good at 31:4 also opens with prayer.",
            "bn": "ইয়া বুনাইয়্যা, আকিমিস সালাহ: হে বৎস, নামায কায়েম করো। তাবারী এর ব্যাখ্যা দেন ছোট্ট কথায়, বিহুদূদিহা, অর্থাৎ তার সীমারেখা মেনে। ইবন কাসীর কথাটা আরও খুলে বলেন: তার সীমা, তার ফরয আর তার ওয়াক্ত মেনে। মুয়াসসার বলে, পরিপূর্ণভাবে, রুকন, শর্ত আর ওয়াজিবগুলো আদায় করে। নামায কেন সবার আগে, সা'দী তার কারণ বলেন। শারীরিক ইবাদতের মধ্যে নামাযই সবচেয়ে বড়, তাই লুকমান একে আলাদা করে উল্লেখ করে তাগিদ দিয়েছেন। সূরার শুরুতে ৩১:৪ আয়াতে সৎকর্মশীলের যে ছবি, তারও প্রথম কথা কায়েম রাখা নামায।"
          },
          {
            "en": "Ma'arif al-Qur'an calls prayer the master deed, which turns other deeds towards the better, and cites 29:45: surely the prayer restrains from indecency and wrong. For that reason, it says, naming prayer was enough to stand for the obligatory good deeds. It adds that iqamah means more than performing: the word carries doing the prayer with its essentials and manners in full, keeping its times, and being consistent in its requirements. The father is not asking for a prayer done now and then. He is asking for a prayer kept standing.",
            "bn": "মাআরিফুল কুরআন নামাযকে বলে সব আমলের সর্দার, যা অন্য আমলগুলোকেও ভালোর দিকে ঘুরিয়ে দেয়। প্রমাণ হিসেবে আনে ২৯:৪৫ আয়াত: নিশ্চয়ই নামায অশ্লীলতা ও মন্দ কাজ থেকে বিরত রাখে। এ কারণেই, তার মতে, ফরয নেক আমলগুলোর মধ্যে শুধু নামাযের নাম নেওয়াই যথেষ্ট মনে করা হয়েছে। সে আরও বলে, ইকামাহ মানে কেবল পড়ে ফেলা নয়। এর ভেতরে আছে রুকন ও আদব পুরোপুরি রক্ষা করা, ওয়াক্তের পাবন্দি আর নিয়মিত সব শর্ত পূরণ করা। বাবা তাই মাঝেমধ্যে পড়া নামায চাইছেন না। চাইছেন এমন নামায, যা সব সময় দাঁড়িয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Commanding Begins at Home",
          "bn": "আদেশের শুরু নিজের ঘরে"
        },
        "p": [
          {
            "en": "Wa-'mur bil-ma'ruf wa-nha 'anil-munkar: enjoin what is right and forbid what is wrong. At-Tabari's gloss names both objects: command people to obey Allah and follow His command, and forbid them from disobeying Allah and falling into what He has made unlawful. Ibn Kathir adds a measure, according to your capacity and your effort. The Muyassar adds a manner, with gentleness, softness and wisdom, according to your effort. Ma'arif al-Qur'an finds two duties here, making yourself better and making others better, and says both need great restraint and hard work.",
            "bn": "ওয়ামুর বিল মা'রূফি ওয়ানহা আনিল মুনকার: ভালো কাজের আদেশ দাও আর মন্দ কাজে নিষেধ করো। তাবারীর ব্যাখ্যায় দুটিরই বিষয় স্পষ্ট। মানুষকে আল্লাহর আনুগত্য আর তাঁর হুকুম মানার আদেশ দাও। আর আল্লাহর নাফরমানি ও তাঁর হারাম করা কাজে জড়ানো থেকে তাদের নিষেধ করো। ইবন কাসীর জুড়ে দেন একটি মাপ: তোমার সাধ্য ও চেষ্টা অনুযায়ী। মুয়াসসার জুড়ে দেয় পদ্ধতি: কোমলতা, নম্রতা আর হিকমতের সাথে, নিজের সাধ্যমতো। মাআরিফুল কুরআন এখানে দুটি দায়িত্ব দেখে, নিজেকে শোধরানো আর অন্যকে শোধরানো। তার মতে দুটোর জন্যই দরকার অনেক সংযম আর কঠোর পরিশ্রম।"
          },
          {
            "en": "Al-Qurtubi reads an order into the command. Luqman counselled his son with the greatest acts of obedience, he says, but he means this after the son has carried it out in himself and held himself back from wrong, and he quotes a line of verse: begin with yourself and forbid it its folly; when it has stopped, then you are wise. As-Sa'di reaches the same place by another road. Enjoining needs knowledge of the good and forbidding needs knowledge of the wrong, and the duty also needs what it cannot be completed without: gentleness, patience, and doing what one commands.",
            "bn": "কুরতুবী আদেশটির ভেতরে একটি ক্রম দেখেন। তাঁর মতে লুকমান ছেলেকে সবচেয়ে বড় ইবাদতগুলোর নসীহত করেছেন। তবে উদ্দেশ্য হলো, আগে ছেলে নিজে এগুলো মেনে চলবে আর নিজেকে মন্দ থেকে ফিরিয়ে রাখবে। এরপর তিনি একটি কবিতার চরণ উদ্ধৃত করেন: নিজেকে দিয়ে শুরু করো, তাকে তার ভ্রষ্টতা থেকে থামাও; সে থামলে তবেই তুমি জ্ঞানী। সা'দী অন্য পথে একই জায়গায় পৌঁছান। আদেশ দিতে হলে ভালোকে চিনতে হয়, নিষেধ করতে হলে মন্দকে। আর যা ছাড়া এ দায়িত্ব পূর্ণ হয় না, তাও এর ভেতরে ঢুকে যায়: কোমলতা, ধৈর্য, আর যা বলছে নিজে তা করা।"
          },
          {
            "en": "So, as-Sa'di concludes, the clause holds two projects at once: completing oneself by doing good and leaving evil, and completing others by commanding and forbidding. Patience, which he lists among those needs, is then stated outright in the next words. The order of Luqman's sentence carries an argument. A son who prays, and who has begun with himself, is the one fit to speak to others, and he will need patience as soon as he does.",
            "bn": "সা'দীর সিদ্ধান্ত তাই এই: এক বাক্যে দুটি কাজ একসাথে। ভালো করা আর মন্দ ছাড়ার মাধ্যমে নিজেকে পূর্ণ করা, আর আদেশ-নিষেধের মাধ্যমে অন্যকে পূর্ণ করা। তিনি এটাও লক্ষ করেন, যে ধৈর্যকে তিনি এ দায়িত্বের অপরিহার্য শর্ত বলেছেন, আয়াতের ঠিক পরের শব্দগুলোতেই তা স্পষ্ট করে বলা হয়েছে। লুকমানের বাক্যের ক্রমটাই তাই একটা যুক্তি বহন করে। যে ছেলে নামায পড়ে এবং নিজেকে দিয়ে শুরু করেছে, অন্যকে বলার যোগ্য সে-ই। আর বলতে শুরু করলেই তার ধৈর্যের দরকার পড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience and Whose Resolve",
          "bn": "ধৈর্য, আর সংকল্প কার"
        },
        "p": [
          {
            "en": "Wa-sbir 'ala ma asabak: and be patient over what befalls you. Most of the commentators tie this to the clause before it. At-Tabari: be patient over what reaches you from people for Allah's sake when you command right and forbid wrong, and let nothing you suffer from them turn you away from it. Ibn Kathir says Luqman knew that whoever does this will inevitably meet harm from people, so he commanded patience. Al-Baghawi and the Muyassar likewise name the harm. Al-Qurtubi adds that this degree of persistence under harm is a recommendation and a strength for Allah's sake, not an obligation.",
            "bn": "ওয়াসবির আলা মা আসাবাক: আর তোমার উপর যা আসে তাতে ধৈর্য ধরো। বেশিরভাগ মুফাসসির একে আগের বাক্যের সাথে জুড়ে পড়েন। তাবারী বলেন, ভালোর আদেশ আর মন্দের নিষেধ করতে গিয়ে আল্লাহর জন্য মানুষের কাছ থেকে যা সইতে হয়, তাতে ধৈর্য ধরো। তাদের দেওয়া কষ্ট যেন তোমাকে এ কাজ থেকে ফিরিয়ে না রাখে। ইবন কাসীরের ভাষায়, লুকমান জানতেন যে এ কাজ যে করে, মানুষের কাছ থেকে কষ্ট তাকে পেতেই হবে, তাই ধৈর্যের হুকুম দিলেন। বাগাভী ও মুয়াসসারও কষ্টের কথাই বলে। কুরতুবী যোগ করেন, কষ্ট সয়েও এতটা লেগে থাকা মুস্তাহাব এবং আল্লাহর পথে দৃঢ়তা, ফরয নয়।"
          },
          {
            "en": "Al-Qurtubi then reports a second view, introduced with it is said: the patience meant is over the hardships of this world, such as illness, so that distress does not carry a person out into disobedience to Allah. He calls it a good view, because it is general. Then comes inna dhalika min 'azm al-umur, that is of the matters of resolve. At-Tabari reads the resolve as Allah's: of the matters Allah has commanded as a firm resolve from Him, and he cites Ibn Jurayj: of what Allah has resolved upon, that is, what He has commanded.",
            "bn": "এরপর কুরতুবী 'বলা হয়' দিয়ে আরেকটি মত আনেন। এখানে ধৈর্য মানে দুনিয়ার কষ্টে ধৈর্য, যেমন অসুখবিসুখ, যাতে অস্থিরতা মানুষকে আল্লাহর নাফরমানির দিকে ঠেলে না দেয়। তিনি মতটিকে ভালো বলেন, কারণ এটি সব কষ্টকে শামিল করে। তারপর আসে ইন্না যালিকা মিন আযমিল উমূর, নিশ্চয়ই এটা দৃঢ় সংকল্পের কাজ। তাবারী এ সংকল্পকে আল্লাহর বলে পড়েন: যেসব কাজ আল্লাহ দৃঢ়ভাবে হুকুম করেছেন, এটা তার অন্তর্ভুক্ত। সাথে আনেন ইবন জুরাইজের কথা: আল্লাহ যা স্থির করেছেন, অর্থাৎ যা তিনি হুকুম করেছেন।"
          },
          {
            "en": "Al-Qurtubi lists three readings: Ibn Abbas's, that patience over hardships is of the reality of faith; Ibn Jurayj's; and a possible third, that these are noble traits and the resolves of firm people who walk the road of salvation. He judges Ibn Jurayj's the most correct. As-Sa'di reads from the human side: matters a person resolves upon and cares for, which only people of resolve are granted. Al-Baghawi keeps both. They differ too on what that points to: patience over people's harm for Ibn Kathir, everything Luqman counselled for as-Sa'di.",
            "bn": "কুরতুবী তিনটি ব্যাখ্যা তুলে ধরেন। ইবন আব্বাস (রাঃ)-এর মতে, কষ্টে ধৈর্য ঈমানের হাকীকতের অংশ। দ্বিতীয়টি ইবন জুরাইজের মত। তৃতীয় সম্ভাবনা হলো, এগুলো উত্তম চরিত্র আর নাজাতের পথে চলা দৃঢ়চেতা মানুষের সংকল্প। তিনি ইবন জুরাইজের মতকেই সবচেয়ে সঠিক বলেন। সা'দী পড়েন মানুষের দিক থেকে: এমন কাজ, যার জন্য মন বাঁধতে হয়, যত্ন নিতে হয়, আর যার তাওফীক কেবল দৃঢ়চেতারাই পায়। বাগাভী দুটি অর্থই রাখেন। 'এটা' বলতে কী বোঝানো হয়েছে, তা নিয়েও ভিন্নতা আছে। ইবন কাসীরের মতে মানুষের কষ্টে ধৈর্য, সা'দীর মতে লুকমানের পুরো নসীহত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Camel's Twisted Neck",
          "bn": "উটের বেঁকে যাওয়া ঘাড়"
        },
        "p": [
          {
            "en": "Wa la tusa''ir khaddaka lin-nas: and do not turn your cheek away from people. The readers differ over the verb. Al-Baghawi lists Ibn Kathir (the reader, not the commentator), Ibn Amir, Asim, Abu Ja'far and Ya'qub for tusa''ir, and the rest for tusa'ir, with a long a; al-Qurtubi adds tus'ir from al-Jahdari and says the meaning is close. At-Tabari accepts both main readings as correct. The root, he explains, is sa'ar, a disease that takes camels in the neck or head until the neck twists away from the head, and the arrogant man is likened to it.",
            "bn": "ওয়া লা তুসাইর খাদ্দাকা লিন্নাস: মানুষের দিক থেকে গাল ফিরিয়ে নিয়ো না। ক্রিয়াটির কিরাআতে ভিন্নতা আছে। বাগাভী জানান, ইবন কাসীর (এখানে কারী, মুফাসসির নন), ইবন আমির, আসিম, আবূ জা'ফর ও ইয়াকূব পড়েছেন তুসাইর, আর বাকিরা আলিফসহ তুসা'ইর। কুরতুবী জাহদারীর তুস'ইর পাঠও যোগ করেন এবং বলেন অর্থ কাছাকাছি। তাবারী প্রধান দুটি পাঠকেই সঠিক মানেন। মূল শব্দ সা'আর, তাঁর ব্যাখ্যায় এটি উটের এক রোগ, যা ঘাড়ে বা মাথায় ধরে। শেষে ঘাড় মাথা থেকে বেঁকে যায়। অহংকারী মানুষকে এরই সাথে তুলনা করা হয়েছে।"
          },
          {
            "en": "The early authorities explain the act in three ways. Ibn Abbas (RA), through at-Tabari's chain: do not be arrogant, despising Allah's servants and turning your face from them when they speak to you. Mujahid, in a second group: the man who has a grudge against his brother and turns away on seeing him, not out of pride. Ibrahim an-Nakha'i: twisting the mouth in speech. Ibn Kathir calls the first correct. Its positive form is in his words too: soften your side and open your face to them. Al-Qurtubi adds: when the least of them speaks, listen till he finishes, as the Prophet ﷺ did.",
            "bn": "কাজটা আসলে কী, পূর্বসূরিদের কাছে তার তিনটি ব্যাখ্যা পাওয়া যায়। তাবারীর সনদে ইবন আব্বাস (রাঃ) বলেন: অহংকার করো না, আল্লাহর বান্দাদের তুচ্ছ ভেবো না, তারা কথা বললে মুখ ফিরিয়ে নিয়ো না। দ্বিতীয় দলে মুজাহিদ: ভাইয়ের সাথে মনোমালিন্য আছে, তাকে দেখলেই মুখ ঘুরিয়ে নেয়, অহংকারে নয়। ইবরাহীম নাখঈর মতে, কথা বলার সময় মুখ বাঁকানো। ইবন কাসীর প্রথম মতকেই সঠিক বলেন। ইতিবাচক রূপটাও তাঁর কথায় আছে: নরম হও, তাদের দিকে হাসিমুখে তাকাও। কুরতুবী যোগ করেন, তাদের সবচেয়ে ছোটজনও কথা বললে শেষ পর্যন্ত কান দিয়ে শোনো, নবী ﷺ যেমন করতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Strut and the Boaster",
          "bn": "দম্ভের চলন, বড়াইয়ের মুখ"
        },
        "p": [
          {
            "en": "Wa la tamshi fil-ardi marahan: do not walk through the earth exultantly. At-Tabari glosses marahan as mukhtalan, strutting. Al-Qurtubi calls it walking in elation with no task and no need. As-Sa'di names the cause within: exultance, boasting of blessings while forgetting the Giver, admiring oneself. Ma'arif al-Qur'an points to the ground underfoot: you were born from the earth and walk upon it, so know what you are. Ibn Kathir cites the same command at 17:37, which has its own article.",
            "bn": "ওয়া লা তামশি ফিল আরদি মারাহা: পৃথিবীতে গর্বভরে হেঁটো না। তাবারী মারাহার অর্থ করেন মুখতালান, অর্থাৎ দম্ভ দেখিয়ে। কুরতুবীর ভাষায়, কোনো কাজ বা প্রয়োজন ছাড়াই উল্লাসে মেতে হাঁটা। সা'দী ভেতরের কারণটা ধরিয়ে দেন: নিয়ামতের বড়াই, অথচ নিয়ামতদাতাকে ভুলে থাকা, নিজেকে নিয়ে মুগ্ধ থাকা। মাআরিফুল কুরআন পায়ের নিচের মাটির দিকে ইঙ্গিত করে। এই মাটি থেকেই আপনার জন্ম, এর উপরেই হাঁটেন, নিজের আসল পরিচয় মনে রাখুন। ইবন কাসীর এখানে ১৭:৩৭ আয়াতের একই আদেশ উদ্ধৃত করেন, যার আলোচনা আলাদা প্রবন্ধে আছে।"
          },
          {
            "en": "Inna Allaha la yuhibbu kulla mukhtalin fakhur. The commentators divide the two words between inside and outside. Ibn Kathir: the mukhtal admires himself, the fakhur boasts over others. As-Sa'di: mukhtal in himself, his bearing and his self-importance, fakhur in his speech. Al-Baghawi ties mukhtal to the walk and fakhur to people. Mujahid, in at-Tabari and al-Qurtubi, defines the fakhur as a man who counts over what Allah gave him and does not thank Allah. Qatada sums up the verse: He forbade him pride.",
            "bn": "ইন্নাল্লাহা লা ইউহিব্বু কুল্লা মুখতালিন ফাখূর। মুফাসসিররা দুটি শব্দকে ভেতর আর বাইরের মধ্যে ভাগ করে দেন। ইবন কাসীর: মুখতাল নিজেকে নিয়ে মুগ্ধ, ফাখূর অন্যের উপর বড়াই করে। সা'দী: মুখতাল নিজের মনে, চালচলনে আর নিজেকে বড় ভাবায়; ফাখূর তার কথায়। বাগাভী মুখতালকে জোড়েন হাঁটার সাথে, ফাখূরকে মানুষের সাথে আচরণে। তাবারী ও কুরতুবীতে মুজাহিদের সংজ্ঞা: ফাখূর সে, যে আল্লাহর দেওয়া জিনিস গুনে গুনে বলে বেড়ায়, অথচ আল্লাহর শোকর করে না। কাতাদা পুরো আয়াতের সারকথা বলেন: তিনি তাকে অহংকার থেকে নিষেধ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Measured Pace and Pitch",
          "bn": "মাপা চলন, মাপা স্বর"
        },
        "p": [
          {
            "en": "Wa-qsid fi mashyik: be moderate in your walk. At-Tabari: be humble in your walking, not proud and not hasty, but deliberate. He records that the early exegetes leaned different ways, Mujahid saying humility, Qatada saying He forbade him strutting, and Yazid ibn Abi Habib saying away from speed. Ibn Kathir: neither slow and sluggish nor excessively fast, but a just middle. Al-Qurtubi: between hurry and slowness, neither creeping like those who feign death nor leaping like ruffians. Al-Baghawi cites Ata: walk with dignity and calm, and gives 25:63, which has its own article.",
            "bn": "ওয়াকসিদ ফী মাশয়িক: চলায় মধ্যপন্থা অবলম্বন করো। তাবারী বলেন, হাঁটায় বিনয়ী হও, অহংকার কোরো না, তাড়াহুড়োও কোরো না, ধীরস্থির থাকো। তিনি জানান, পূর্বসূরি মুফাসসিররা ভিন্ন ভিন্ন দিকে জোর দিয়েছেন। মুজাহিদের মতে বিনয়, কাতাদার মতে দম্ভের চলন থেকে নিষেধ, আর ইয়াযীদ ইবন আবী হাবীবের মতে দ্রুততা থেকে বিরত থাকা। ইবন কাসীর বলেন, অলস ধীরগতিও নয়, মাত্রাছাড়া দ্রুতও নয়, বরং ঠিক মাঝামাঝি। কুরতুবীর ভাষায়, দ্রুততা আর ধীরতার মাঝখানে। মরার ভান করা মানুষের মতো গুটিগুটি নয়, বখাটেদের মতো লাফিয়েও নয়। বাগাভী আতার কথা আনেন, গাম্ভীর্য ও প্রশান্তি নিয়ে হাঁটো, আর উল্লেখ করেন ২৫:৬৩, যার আলোচনা আলাদা প্রবন্ধে আছে।"
          },
          {
            "en": "Wa-ghdud min sawtik: lower some of your voice. At-Tabari: lower it and keep it moderate when you speak. Al-Qurtubi: take from it what you need, for loudness beyond need is a strain that hurts; he tells of Umar (RA) saying to the muezzin Abu Mahdhurah, who strained the call past his strength, that he feared his belly would split. Ibn Kathir: do not raise your voice where there is no benefit. As-Sa'di gives the reason: courtesy with people and with Allah. Ma'arif al-Qur'an notes that Umar (RA) spoke so people heard him without strain, so the middle is not a whisper.",
            "bn": "ওয়াগদুদ মিন সাওতিক: কণ্ঠস্বর কিছুটা নিচু করো। তাবারী বলেন, স্বর নামিয়ে রাখো, কথা বলার সময় মাঝারি রাখো। কুরতুবী বলেন, যতটুকু দরকার ততটুকুই নাও, কারণ প্রয়োজনের বেশি জোরে বলা এমন কষ্ট, যা অন্যকেও কষ্ট দেয়। তিনি উমর (রাঃ)-এর একটি ঘটনা আনেন। মুয়াযযিন আবূ মাহযূরা সাধ্যের বেশি টেনে আযান দিচ্ছিলেন। উমর (রাঃ) তাঁকে বললেন, আমার ভয় হচ্ছিল তোমার পেট না ফেটে যায়। ইবন কাসীর বলেন, যেখানে লাভ নেই সেখানে গলা চড়িয়ো না। সা'দী কারণটা বলেন: মানুষের সাথে আর আল্লাহর সাথে আদব। মাআরিফুল কুরআন জানায়, উমর (রাঃ) এমনভাবে কথা বলতেন যে মানুষ কষ্ট ছাড়াই শুনতে পেত। তাই মাঝামাঝি মানে ফিসফিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Donkey Is Named",
          "bn": "গাধার নাম কেন এল"
        },
        "p": [
          {
            "en": "Inna ankara al-aswati la-sawtu al-hamir: the most disagreeable of sounds is the voice of donkeys. At-Tabari records two glosses of ankar: the ugliest, from al-Dahhak and Qatada, who adds that the bray begins as zafir and ends as shahiq, two heaving breaths; and the most evil, from Ikrimah and al-Hakam ibn Utaybah. He accepts either, as Arabs say of an ugly face, how munkar it is. Ibn Zayd gives the reason: had raising the voice been good, Allah would not have given it to donkeys. As-Sa'di says the same of an animal known for its baseness and dullness.",
            "bn": "ইন্না আনকারাল আসওয়াতি লাসাওতুল হামীর: স্বরের মধ্যে সবচেয়ে অপছন্দের স্বর গাধার স্বর। তাবারী আনকারের দুটি অর্থ আনেন। দাহহাক ও কাতাদার মতে সবচেয়ে কুৎসিত। কাতাদা যোগ করেন, গাধার ডাকের শুরু যাফীর আর শেষ শাহীক, দুটোই ভারী শ্বাসের আওয়াজ। আর ইকরিমা ও হাকাম ইবন উতাইবার মতে সবচেয়ে মন্দ। তাবারী দুটোকেই গ্রহণ করেন, যেমন আরবরা কুৎসিত চেহারা দেখে বলে, কী মুনকার চেহারা! ইবন যায়দ কারণ বলেন: গলা চড়ানো ভালো কিছু হলে আল্লাহ তা গাধাকে দিতেন না। সা'দীও একই কথা বলেন, হীনতা আর বোকামির জন্য পরিচিত এক প্রাণী সম্পর্কে।"
          },
          {
            "en": "Ibn Kathir reads the likeness as making loud raising of the voice forbidden and blamed in the extreme. He notes that an-Nasa'i narrated a hadith while explaining this verse and that the rest of the group except Ibn Majah narrated it too; al-Qurtubi gives it as in the Sahih. Al-Bukhari includes it in his Sahih (3303), the collection he restricted to reports he judged sound, from Abu Hurayrah (RA): \"When you hear the crowing of roosters, ask Allah of His bounty, for they have seen an angel; and when you hear the braying of a donkey, seek refuge with Allah from Satan, for it has seen a devil.\"",
            "bn": "ইবন কাসীরের মতে এ উপমা অহেতুক গলা চড়ানোকে হারাম ও চূড়ান্ত নিন্দনীয় সাব্যস্ত করে। তিনি জানান, নাসাঈ এ আয়াতের তাফসীরে একটি হাদীস বর্ণনা করেছেন, আর ইবন মাজাহ ছাড়া বাকি সংকলকরাও তা বর্ণনা করেছেন। কুরতুবী একে 'সহীহ গ্রন্থে আছে' বলে আনেন। বুখারী এটি তাঁর সহীহ গ্রন্থে (৩৩০৩) রেখেছেন, যে সংকলনে তিনি কেবল নিজের বিচারে বিশুদ্ধ বর্ণনা রেখেছেন। আবূ হুরায়রা (রাঃ) থেকে: \"যখন তোমরা মোরগের ডাক শোনো, আল্লাহর কাছে তাঁর অনুগ্রহ চাও, কারণ সে ফেরেশতা দেখেছে। আর যখন গাধার ডাক শোনো, শয়তান থেকে আল্লাহর আশ্রয় চাও, কারণ সে শয়তান দেখেছে।\""
          },
          {
            "en": "Al-Qurtubi explains the choice of animal. The donkey was a byword for blame among the Arabs, so much that they avoided naming it and said the long-eared, as is done with filthy things; some refused to ride it out of disdain, while the Prophet ﷺ rode it in humility before Allah. The Arabs also prided themselves on a loud voice, the loudest counted the mightiest, and the verse cut down this trait of the Jahiliyyah: if anything were to be feared for its voice, it would be the donkey.",
            "bn": "প্রাণী হিসেবে গাধাকেই কেন বেছে নেওয়া হলো, কুরতুবী তা ব্যাখ্যা করেন। আরবদের কাছে গাধা ছিল নিন্দার প্রতীক। এতটাই যে তারা সরাসরি নাম না নিয়ে বলত 'লম্বা কানওয়ালা', যেমন নোংরা জিনিসের বেলায় ঘুরিয়ে বলা হয়। কেউ কেউ ঘৃণায় এর পিঠে চড়ত না, অথচ নবী ﷺ আল্লাহর সামনে বিনয় প্রকাশ করে এতে চড়তেন। আরবরা উঁচু গলা নিয়ে গর্বও করত। যার গলা যত জোরালো, সে তত সম্মানিত। আয়াতটি জাহিলিয়্যাতের এ স্বভাব কেটে দিল: গলার জোরে কাউকে ভয় পাওয়ার হলে সে তো গাধা।"
          }
        ]
      }
    ]
  },
  "31:20": {
    "sections": [
      {
        "h": {
          "en": "Look With Eyes and Heart",
          "bn": "চোখ আর অন্তর দিয়ে দেখা"
        },
        "p": [
          {
            "en": "Alam taraw: do you not see? Luqman's counsel to his son ended in 31:19, and the surah now speaks to everyone; at-Tabari fills in the address as O people. As-Sa'di says that Allah is recounting His favours to His servants here and calling them to thank Him for them, to see them, and not to be heedless of them. The seeing he explains as witnessing with your eyes and your hearts. So the question wants more than a glance at the sky. It asks whether the looking has gone any further than the eye.",
            "bn": "আলাম তারাও: তোমরা কি দেখোনি? ছেলের প্রতি লুকমানের উপদেশ শেষ হয়েছে ৩১:১৯ আয়াতে, এবার সূরাটি কথা বলছে সবার সঙ্গে। তাবারী সম্বোধনটা খুলে দেন: হে মানুষ। সাদী বলেন, আল্লাহ এখানে বান্দাদের নিজের নিয়ামতের কথা মনে করাচ্ছেন। তিনি তাদের ডাকছেন সেগুলোর শুকরিয়া আদায় করতে, সেগুলো দেখতে, আর সেগুলো থেকে গাফেল না হতে। এই দেখার ব্যাখ্যায় তিনি বলেন, চোখ আর অন্তর দুটো দিয়েই দেখা। তাই আকাশের দিকে একবার তাকালেই প্রশ্নটার জবাব হয় না। প্রশ্ন হলো, দেখাটা চোখ পেরিয়ে আর কোথাও পৌঁছেছে কি না।"
          },
          {
            "en": "The verse has two halves, and they pull against each other. The first says what Allah has done: He has put what is in the heavens and the earth to work for you and completed His favours upon you. The second shows a person who receives all of this and argues about the One who gave it. Ibn Kathir marks the join: with all this, not all people believed, and among them is one who disputes about Allah. As-Sa'di marks it too: while these favours follow one upon another, there are people who do not give thanks for them.",
            "bn": "আয়াতটির দুটি অংশ, আর দুটি যেন দুদিকে টানে। প্রথম অংশ বলে আল্লাহ কী করেছেন: আসমান ও যমীনের সবকিছু তোমাদের কাজে লাগিয়েছেন, আর তোমাদের উপর তাঁর নিয়ামত পূর্ণ করেছেন। দ্বিতীয় অংশে দেখা যায় এমন একজনকে, যে এর সবই পায়, আবার দাতাকে নিয়েই তর্ক করে। জোড়ের জায়গাটা ইবন কাসীর ধরিয়ে দেন: এত কিছুর পরও সব মানুষ ঈমান আনেনি, তাদের কেউ কেউ আল্লাহকে নিয়ে তর্ক করে। সাদীও তা ধরিয়ে দেন: একের পর এক নিয়ামত আসছে, তবু কিছু মানুষ শুকরিয়া করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Some Enjoyed, All of Benefit",
          "bn": "ভোগ কিছুর, উপকার সবকিছুর"
        },
        "p": [
          {
            "en": "Sakhkhara lakum: He has put to work for you. The commentators spell out what that covers. In the heavens at-Tabari names the sun, the moon, the stars and the clouds; on the earth, animals, trees, water, sea and ships. All of it, he says, runs for your benefit and your good, for your food, your provision and your pleasures. Then he adds a careful distinction: you enjoy some of it, and you benefit from all of it. Ibn Kathir's list for the sky has rain, snow and hail, and the sky itself, made a guarded roof.",
            "bn": "সাখখারা লাকুম: তিনি তোমাদের কাজে লাগিয়ে দিয়েছেন। কোথায় কী আছে, তাফসীরকারেরা তার তালিকা দেন। তাবারীর তালিকায় আসমানে আছে সূর্য, চাঁদ, তারা ও মেঘ; যমীনে আছে পশু, গাছ, পানি, সাগর ও নৌযান। তাঁর কথায়, এর সবই চলছে তোমাদের উপকার ও কল্যাণের জন্য, তোমাদের খাবার, রিযিক ও ভোগের জন্য। এরপর তিনি একটা সূক্ষ্ম তফাত করেন: এর কিছু তোমরা ভোগ করো, আর উপকার পাও সবটা থেকে। আসমানের তালিকায় ইবন কাসীর রাখেন বৃষ্টি, তুষার ও শিলা, আর খোদ আসমানকেও, যা বানানো হয়েছে এক সুরক্ষিত ছাদ।"
          },
          {
            "en": "Al-Qurtubi puts on the list something no eye follows: angels, who surround people and bring their benefits to them. On the verb itself, Ma'arif al-Qur'an explains that some of these things were also placed under human command, while the stars, the rain and the rest of the sky serve people without taking their orders. The reflections on 14:32 and 16:12 draw this line too, the first with a sun that one person would want early and another late. In this verse the weight falls on lakum, for you: the service is meant for people, and Allah is the One who set it going.",
            "bn": "কুরতুবী তালিকায় এমন কিছু রাখেন যা কোনো চোখে ধরা পড়ে না: ফেরেশতা, যাঁরা মানুষকে ঘিরে রাখেন আর তাদের কাছে তাদের উপকার পৌঁছে দেন। ক্রিয়াটি নিয়ে মাআরিফুল কুরআন বুঝিয়ে বলে, এসবের কিছু জিনিস মানুষের হুকুমের অধীনেও দেওয়া হয়েছে। কিন্তু নক্ষত্র, বৃষ্টি আর আকাশের বাকি সব মানুষের কাজ করে ঠিকই, মানুষের হুকুমে চলে না। ১৪:৩২ ও ১৬:১২ আয়াতের আলোচনায়ও এই রেখা টানা আছে; প্রথমটিতে একজন সূর্যকে চায় আগে, আরেকজন চায় দেরিতে। এই আয়াতে জোরটা পড়ে লাকুম শব্দে, তোমাদের জন্য। সেবাটা মানুষের জন্য, আর তা চালু করেছেন আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Completed Until It Covers You",
          "bn": "পূর্ণ হয়ে আপাদমস্তক ঢেকে দেওয়া"
        },
        "p": [
          {
            "en": "Wa-asbagha 'alaykum ni'amahu: and He has made His favours full upon you. Al-Baghawi and al-Qurtubi gloss the verb asbagha with the same pair of words: He completed them and perfected them. Ma'arif al-Qur'an explains the noun, isbagh, as making a thing complete and giving it in great abundance, to the last fill. As-Sa'di's gloss is about the people who receive: He spread the favours over you all and flooded you with them. On the first gloss nothing is missing from the gift. On the second, nothing in the person is left dry.",
            "bn": "ওয়া আসবাগা আলাইকুম নিআমাহু: আর তিনি তোমাদের উপর তাঁর নিয়ামত ভরপুর করে দিয়েছেন। আসবাগা ক্রিয়াটি বোঝাতে বাগাভী ও কুরতুবী একই দুটি শব্দ আনেন: পূর্ণ করেছেন, সম্পূর্ণ করেছেন। ইসবাগ শব্দটির ব্যাখ্যায় মাআরিফুল কুরআন বলে, কোনো কিছু পুরোপুরি দেওয়া, কানায় কানায় ভরে দেওয়া। সাদীর ব্যাখ্যা যারা পায় তাদের নিয়ে: নিয়ামত তোমাদের সবার উপর ছড়িয়ে দিয়েছেন, তাতে তোমাদের ডুবিয়ে দিয়েছেন। প্রথম ব্যাখ্যায় দানের কোনো কমতি নেই। দ্বিতীয় ব্যাখ্যায় মানুষের কোনো অংশই শুকনো থাকেনি।"
          },
          {
            "en": "What does that fullness take in? As-Sa'di counts favours of this world and favours of religion, benefits that arrive and harms that are kept away. Ibn Kathir, explaining the outward and inward favours together, names things people seldom count: the sending of messengers, the sending down of Books, and the removal of doubts and excuses. On his reading, being told the truth plainly is itself among the favours. That makes the person at the end of the verse harder to understand. The reflection on 27:73 meets the same verb where the favours go on reaching people who wrong themselves.",
            "bn": "এই পূর্ণতার ভেতরে কী কী পড়ে? সাদী গোনেন দুনিয়ার নিয়ামত ও দ্বীনের নিয়ামত, যে উপকার আসে আর যে ক্ষতি ঠেকিয়ে দেওয়া হয়। ইবন কাসীর প্রকাশ্য ও গোপন নিয়ামতের ব্যাখ্যা একসঙ্গে করেন, আর এমন কিছুর নাম নেন যা মানুষ কমই গোনে: রাসূল পাঠানো, কিতাব নাযিল করা, সন্দেহ ও অজুহাত দূর করা। তাঁর ব্যাখ্যায় সত্যটা পরিষ্কার জানিয়ে দেওয়াও একটা নিয়ামত। তাতে আয়াতের শেষের মানুষটিকে বোঝা আরও কঠিন হয়ে পড়ে। ২৭:৭৩ আয়াতের আলোচনায় এই একই ক্রিয়া এসেছে, যেখানে নিজের উপর জুলুম করা মানুষের কাছেও নিয়ামত পৌঁছাতেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Favour, or Favours",
          "bn": "নিয়ামত, নাকি নিয়ামতসমূহ"
        },
        "p": [
          {
            "en": "The word for favours is recited in two ways. Nafi', Abu 'Amr and Hafs read ni'amahu, His favours, in the plural; the other reciters read ni'matan, a favour, in the singular. Al-Baghawi and al-Qurtubi hold that the singular still means many, as in 14:34: if you were to count the favour of Allah, you could not number it. At-Tabari cites the same verse, and beside it 16:121, where the word is plural. Both readings are well known, he says, and close in meaning, and whichever of them a person recites, he is right.",
            "bn": "নিয়ামত শব্দটি দুইভাবে পড়া হয়। নাফি, আবু আমর ও হাফস পড়েন নিআমাহু, তাঁর নিয়ামতসমূহ, বহুবচনে। অন্য কারীরা পড়েন নিমাতান, একটি নিয়ামত, একবচনে। বাগাভী ও কুরতুবীর মতে একবচনেও অর্থ অনেক, যেমন ১৪:৩৪ আয়াতে: আল্লাহর নিয়ামত গুনতে গেলে তোমরা তার সংখ্যা নির্ণয় করতে পারবে না। তাবারীও এ আয়াতটি আনেন, পাশে আনেন ১৬:১২১, যেখানে শব্দটি বহুবচনে। তিনি বলেন, দুটি পাঠই সুপরিচিত, অর্থেও কাছাকাছি, আর যে যেটিই পড়ুক, সে ঠিক পড়ছে।"
          },
          {
            "en": "Some gave the singular one definite meaning. At-Tabari says that those who read it this way explained it as Islam, or as the testimony that there is no god but Allah. He reports the first from Ibn 'Abbas (RA), and the second from both Ibn 'Abbas (RA) and Mujahid. Those who read the plural, he says, explained it as the favours Allah has put to work for people from what is in the heavens and the earth. So the singular was heard as one gift, faith in the One God, and the plural as the many gifts the verse has just spread out.",
            "bn": "কেউ কেউ একবচনটির একটি নির্দিষ্ট অর্থ করেছেন। তাবারী বলেন, যাঁরা এভাবে পড়েছেন, তাঁরা এর ব্যাখ্যা করেছেন ইসলাম, কিংবা এই সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই। প্রথমটি তিনি বর্ণনা করেন ইবন আব্বাস (রাঃ) থেকে, আর দ্বিতীয়টি ইবন আব্বাস (রাঃ) ও মুজাহিদ দুজনের কাছ থেকেই। যাঁরা বহুবচনে পড়েছেন, তাবারীর কথায়, তাঁরা বুঝেছেন সেই নিয়ামতগুলো, যা আল্লাহ আসমান ও যমীন থেকে মানুষের কাজে লাগিয়ে দিয়েছেন। তাই একবচনে শোনা গেছে একটিই দান, এক আল্লাহর প্রতি ঈমান; আর বহুবচনে সেই অনেক দান, যেগুলো আয়াতটি একটু আগেই মেলে ধরেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Shows and What Is Covered",
          "bn": "যা দেখা যায়, যা ঢাকা"
        },
        "p": [
          {
            "en": "Zahiratan wa-batinah: outward and inward. Here the commentators differ most. Some draw the line through the person. At-Tabari reads the outward as what the tongue says and the body and its limbs do, and the inward as what the heart believes and knows. Ar-Rabi', in al-Baghawi, is as brief as can be: the outward is with the limbs, the inward with the heart. Ad-Dahhak looks at how people are made: a fine form and well-proportioned limbs are the outward favour, and ma'rifah, knowledge, is the inward.",
            "bn": "যাহিরাতান ওয়া বাতিনাহ: প্রকাশ্য ও গোপন। তাফসীরকারদের মতভেদ এখানেই সবচেয়ে বেশি। একদল রেখাটা টানেন মানুষের ভেতর দিয়ে। তাবারীর ব্যাখ্যায় প্রকাশ্য হলো যা জিহ্বা বলে আর শরীর ও অঙ্গপ্রত্যঙ্গ করে, গোপন হলো অন্তর যা বিশ্বাস করে ও চেনে। বাগাভীর উদ্ধৃতিতে রাবীর কথা খুবই ছোট: প্রকাশ্যটা অঙ্গপ্রত্যঙ্গে, গোপনটা অন্তরে। দাহহাক তাকান মানুষের গড়নের দিকে: সুন্দর চেহারা ও সুঠাম অঙ্গপ্রত্যঙ্গ প্রকাশ্য নিয়ামত, আর মারিফাত, অর্থাৎ জ্ঞান, গোপন নিয়ামত।"
          },
          {
            "en": "Another group sets what can be seen against what has been covered. 'Ikrimah relates from Ibn 'Abbas (RA) that the outward favour is Islam and the Qur'an, and the inward is the sins Allah covered for you, without hurrying to punish you for them. Muqatil also puts the covered sins on the inward side, with a well-made body, provision and Islam on the outward. Ma'arif al-Qur'an keeps both ideas in its list of inward favours: faith, knowing Allah, reason and good character, and then sins left unexposed and wrongs not punished at once.",
            "bn": "আরেক দল দেখা যায় এমন জিনিসের বিপরীতে রাখেন ঢেকে রাখা জিনিসকে। ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, প্রকাশ্য নিয়ামত হলো ইসলাম ও কুরআন, আর গোপন নিয়ামত হলো আপনার যেসব গুনাহ আল্লাহ ঢেকে রেখেছেন, আর যেগুলোর শাস্তি দিতে তাড়াহুড়া করেননি। মুকাতিলও ঢেকে রাখা গুনাহকে গোপনের ঘরে রাখেন, আর প্রকাশ্যের ঘরে রাখেন সুগঠিত শরীর, রিযিক ও ইসলাম। গোপন নিয়ামতের তালিকায় মাআরিফুল কুরআন দুই ধারণাই রাখে: ঈমান, আল্লাহকে চেনা, বুদ্ধি ও ভালো চরিত্র, তারপর ফাঁস না হওয়া গুনাহ আর সঙ্গে সঙ্গে শাস্তি না পাওয়া অপরাধ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Gift, Sorted Several Ways",
          "bn": "একই দান, নানা ভাগে"
        },
        "p": [
          {
            "en": "Others look further out. Al-Muhasibi, in al-Qurtubi, makes the outward the favours of this world and the inward those of the next. Mujahid, in al-Baghawi, makes the outward the rise of Islam and victory over the enemies, and the inward the help of the angels. An unnamed saying there moves the angels to the outward side and makes the inward the fear cast into the disbelievers' hearts. For Sahl ibn 'Abdullah, following the Messenger ﷺ is the outward favour, and loving him is the inward.",
            "bn": "কেউ কেউ তাকান আরও দূরে। কুরতুবীর উদ্ধৃতিতে মুহাসিবীর কাছে প্রকাশ্য হলো দুনিয়ার নিয়ামত, গোপন হলো আখিরাতের। বাগাভীর উদ্ধৃতিতে মুজাহিদের কাছে প্রকাশ্য হলো ইসলামের উত্থান ও শত্রুর উপর বিজয়, আর গোপন হলো ফেরেশতাদের সাহায্য। সেখানেই নামহীন আরেকটি মত ফেরেশতাদের সরিয়ে আনে প্রকাশ্যের ঘরে, আর গোপন বলে কাফিরদের অন্তরে ঢেলে দেওয়া ভয়কে। সাহল ইবন আবদুল্লাহর কাছে রাসূল ﷺ-এর অনুসরণ প্রকাশ্য নিয়ামত, আর তাঁকে ভালোবাসা গোপন নিয়ামত।"
          },
          {
            "en": "This reflection ranks none of them. Al-Qurtubi relays a wide saying: the outward is what eyes see among people, wealth, standing, beauty and being enabled to obey; the inward is what a person finds within, knowledge of Allah and good certainty, and the harms Allah turns away. Al-Mawardi listed nine sayings, he adds, and all of them come back to this. None of the commentaries read here attaches a hadith with a named source. Al-Qurtubi does relay an answer of the Prophet ﷺ to Ibn 'Abbas (RA) about the verse, but gives no collector, chain or grading, so it is only mentioned.",
            "bn": "এই আলোচনা কোনোটিকে কোনোটির উপরে বসায় না। কুরতুবী একটি প্রশস্ত মত আনেন: প্রকাশ্য হলো মানুষের মধ্যে চোখে যা দেখা যায়, সম্পদ, মর্যাদা, সৌন্দর্য আর নেক কাজের তাওফিক; গোপন হলো মানুষ নিজের ভেতরে যা পায়, আল্লাহ সম্পর্কে জ্ঞান ও সুন্দর ইয়াকিন, আর যেসব বিপদ আল্লাহ সরিয়ে দেন। তিনি যোগ করেন, মাওয়ার্দী নয়টি মত সাজিয়েছেন, আর সবগুলো ঘুরেফিরে এখানেই আসে। এখানে পড়া কোনো তাফসীর উৎসের নাম দিয়ে কোনো হাদীস এ আয়াতের সঙ্গে জোড়েনি। ইবন আব্বাস (রাঃ)-কে দেওয়া নবী ﷺ-এর একটি জবাব কুরতুবী আনেন বটে, তবে কোনো সংকলক, সনদ বা মান উল্লেখ করেন না। তাই এখানে শুধু তার উল্লেখটুকু থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Arguing With Empty Hands",
          "bn": "খালি হাতে তর্ক"
        },
        "p": [
          {
            "en": "Then the verse turns: wa-mina an-nasi man yujadilu fi Allah, and among people is he who disputes about Allah. At-Tabari explains what he disputes: Allah's oneness, and giving Him obedience and worship sincerely. Three things are missing from his hands. Without knowledge: without proof, says al-Qurtubi. Without guidance: at-Tabari reads this as a clear explanation that would show his claim to be sound, and as-Sa'di as guidance by which he would follow the guided. Without an illuminating Book: nothing sent down from Allah, says at-Tabari, that brings what he claims and shows it true.",
            "bn": "এরপর আয়াতের মোড় ঘোরে: ওয়া মিনান নাসি মাইঁ ইউজাদিলু ফিল্লাহ, আর মানুষের মধ্যে এমন কেউ আছে যে আল্লাহকে নিয়ে তর্ক করে। তর্কটা কী নিয়ে, তাবারী তা বলে দেন: আল্লাহর একত্ব, আর একনিষ্ঠভাবে তাঁর আনুগত্য ও ইবাদত করা। তার হাতে তিনটি জিনিস নেই। জ্ঞান নেই: কুরতুবীর কথায়, কোনো দলিল নেই। পথনির্দেশ নেই: তাবারীর কাছে এর মানে এমন স্পষ্ট ব্যাখ্যা, যা তার দাবিকে সঠিক প্রমাণ করত; সাদীর কাছে এমন হেদায়েত, যা দিয়ে সে হেদায়েতপ্রাপ্তদের অনুসরণ করত। আলোকময় কিতাব নেই: তাবারী বলেন, আল্লাহর কাছ থেকে নাযিল হওয়া এমন কিছু নেই, যা তার দাবির কথা বলে ও তাকে সত্য প্রমাণ করে।"
          },
          {
            "en": "What does he stand on, then? As-Sa'di answers that his arguing is built on imitating forefathers who were not guided, and the next verse, 31:21, reports it in such people's own words. As-Sa'di also shows what is not being blamed. Had the disputing come from knowledge, he says, the man would be left to it and allowed to speak. Asking in order to know is one thing, and arguing to knock down the truth is another. The same words about the disputer stand in 22:8; here they come straight after the favours.",
            "bn": "তাহলে সে দাঁড়িয়ে আছে কিসের উপর? সাদীর জবাব, তার তর্কের ভিত্তি হলো এমন বাপ-দাদার অনুকরণ, যারা নিজেরাই পথ পায়নি। পরের আয়াত ৩১:২১ এমন মানুষদের নিজেদের মুখেই কথাটা শোনায়। কোনটা এখানে দোষের নয়, তাও সাদীর কথায় বোঝা যায়। তিনি বলেন, তর্কটা জ্ঞান থেকে এলে তাকে তার মতো ছেড়ে দেওয়া হতো, কথা বলতেও দেওয়া হতো। জানার জন্য প্রশ্ন করা এক জিনিস, আর সত্যকে হটানোর জন্য তর্ক করা আরেক জিনিস। তর্ককারীকে নিয়ে এই একই কথা ২২:৮ আয়াতেও আছে; এখানে তা এসেছে নিয়ামতের কথার ঠিক পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Names Given to the Disputer",
          "bn": "তর্ককারীর যেসব নাম এসেছে"
        },
        "p": [
          {
            "en": "Who was he? The reports differ, and the commentaries read here grade none of them. Al-Baghawi says the words came down about an-Nadr ibn al-Harith, Ubayy ibn Khalaf, Umayya ibn Khalaf and others like them, who disputed with the Prophet ﷺ about Allah and His attributes. Al-Qurtubi relays from Ibn 'Abbas (RA) that it was an-Nadr, who used to call the angels daughters of Allah. From Mujahid he relays a different occasion, a man struck by a thunderbolt after questioning the Prophet ﷺ about his Lord; the reflection on 13:13 has that account.",
            "bn": "সে কে ছিল? বর্ণনাগুলো এক নয়, আর এখানে পড়া তাফসীরগুলো এর কোনোটির মান বলে না। বাগাভী বলেন, কথাগুলো নাযিল হয়েছে নাদর ইবনুল হারিস, উবাই ইবন খালাফ, উমাইয়া ইবন খালাফ ও তাদের মতো লোকদের নিয়ে, যারা আল্লাহ ও তাঁর গুণাবলি নিয়ে নবী ﷺ-এর সঙ্গে তর্ক করত। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, লোকটি ছিল নাদর, যে ফেরেশতাদের আল্লাহর কন্যা বলত। মুজাহিদ থেকে তিনি আনেন অন্য এক ঘটনা: এক লোক নবী ﷺ-কে তাঁর রব সম্পর্কে প্রশ্ন করার পর বজ্র এসে তাকে পাকড়াও করে। সে বর্ণনা আছে ১৩:১৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tabari, Ibn Kathir, as-Sa'di and al-Muyassar name no one here, and the verse itself says only among people. It describes those who disputed about Allah with nothing to support them, and it licenses nothing against any living person or community. Nor is it a label for whoever disagrees with us. Its three missing things are better asked of our own speech. Do I know what I am saying about Allah? Who guided me to it? Where does His Book say it? If there is no answer, silence is the safer course.",
            "bn": "তাবারী, ইবন কাসীর, সাদী ও মুয়াসসার এখানে কারও নাম নেন না। আয়াতটিও শুধু বলে, মানুষের মধ্যে কেউ। যারা কোনো ভিত্তি ছাড়াই আল্লাহকে নিয়ে তর্ক করেছিল, আয়াতটি তাদের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আমাদের সঙ্গে যার মত মেলে না, তার গায়ে সাঁটার তকমাও এটি নয়। যে তিনটি জিনিস তার ছিল না, সেগুলো বরং নিজের কথায় খোঁজা ভালো। আল্লাহ সম্পর্কে যা বলছি, তা কি জানি? কে আমাকে এর পথ দেখাল? তাঁর কিতাবের কোথায় আছে? জবাব না থাকলে চুপ থাকাই নিরাপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Gifts Are For",
          "bn": "দানগুলো কিসের জন্য"
        },
        "p": [
          {
            "en": "As-Sa'di moves from the favours to the duty they bring before he even reaches the disputer. Your task, he tells the reader, is to stand up to the thanks these favours call for, and he says how: by loving the Giver and being humble before Him, by spending the favours on what helps you obey Him, and by letting none of them be used to help you disobey Him. Thanks on this account is more than a phrase. It has a place in the heart, and it has a say in how each gift is used.",
            "bn": "তর্ককারীর কথায় যাওয়ার আগেই সাদী নিয়ামত থেকে চলে যান দায়িত্বে। পাঠককে তিনি বলেন, আপনার কাজ এসব নিয়ামতের শুকরিয়া আদায় করা। কীভাবে, তাও বলে দেন: দাতাকে ভালোবেসে ও তাঁর সামনে বিনয়ী হয়ে, নিয়ামতগুলো তাঁর আনুগত্যের সহায়ক কাজে খরচ করে, আর এর কোনোটিকেই তাঁর নাফরমানির কাজে না লাগিয়ে। এই হিসাবে শুকরিয়া শুধু মুখের একটা কথা নয়। এর জায়গা আছে অন্তরে, আর কোন নিয়ামত কোথায় খরচ হবে, সে ব্যাপারেও এর কিছু বলার আছে।"
          },
          {
            "en": "He also reads the outward and inward favours as those we know of and those hidden from us, and al-Muyassar adds what Allah has stored up for you and you do not know. So nobody's list is complete, a point the reflections on 14:34 and 16:18 take further. Tonight, name one favour you can see and one you nearly missed: a fault that stayed covered, a harm that never arrived. Say al-hamdu lillah for both. Then take one gift, an hour, some money or a skill, and spend it on something He loves.",
            "bn": "প্রকাশ্য ও গোপন নিয়ামতকে সাদী আরেকভাবেও পড়েন: যা আমরা জানি, আর যা আমাদের কাছে অজানা। মুয়াসসার যোগ করে, আল্লাহ আপনার জন্য এমন কিছুও জমা রেখেছেন যা আপনি জানেন না। তাই কারও তালিকাই পুরো নয়। ১৪:৩৪ ও ১৬:১৮ আয়াতের আলোচনায় এ কথা আরও এগিয়েছে। আজ রাতে একটা নিয়ামতের নাম নিন যা চোখে দেখেন, আর একটা যা প্রায় চোখ এড়িয়ে যাচ্ছিল: ঢাকা থেকে যাওয়া একটা দোষ, এসে না পৌঁছানো একটা বিপদ। দুটোর জন্যই আলহামদুলিল্লাহ বলুন। তারপর একটা দান বেছে নিন, এক ঘণ্টা সময়, কিছু টাকা বা কোনো দক্ষতা, আর তা এমন কাজে লাগান যা তিনি ভালোবাসেন।"
          }
        ]
      }
    ]
  },
  "31:22": {
    "sections": [
      {
        "h": {
          "en": "Handing Over the Face",
          "bn": "চেহারা সঁপে দেওয়া"
        },
        "p": [
          {
            "en": "Wa man yuslim wajhahu ila-llahi wa huwa muhsin: and whoever submits his face to Allah while he is a doer of good. The commentators fetched for this verse read the clause as a handing-over of worship, and az-Zamakhshari, quoted by al-Qurtubi, takes the face as the man's very self. Ibn Kathir explains it with three verbs: he makes his deeds sincere for Allah, yields to His command and follows His law. At-Tabari has him make his face a servant's face, humbled in servitude and acknowledging His godhood.",
            "bn": "ওয়া মান ইউসলিম ওয়াজহাহু ইলাল্লাহি ওয়া হুয়া মুহসিন: যে নিজের চেহারা আল্লাহর কাছে সঁপে দেয়, আর সে সৎকর্মশীল। এ আয়াতের যে তাফসীরগুলো সামনে আছে, সবগুলোতেই বাক্যটা ইবাদত সঁপে দেওয়ার কথা। কুরতুবীর উদ্ধৃতিতে যামাখশারী বলেন, চেহারা মানে মানুষটার নিজের সত্তা। ইবন কাসীর তিনটি ক্রিয়া দিয়ে ব্যাখ্যা করেন: সে আমলকে আল্লাহর জন্য খাঁটি করে, তাঁর হুকুমের সামনে মাথা নোয়ায় এবং তাঁর শরীয়ত মেনে চলে। তাবারীর ব্যাখ্যায় সে নিজের চেহারাকে বান্দার চেহারা বানিয়ে নেয়। দাসত্বে বিনীত হয়, আর আল্লাহর উলূহিয়্যাত স্বীকার করে।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar use the same pair of words: he makes his worship and his aim sincere toward Allah. Al-Baghawi first reads ila-llah as lillah, for Allah, and then gives two parts: he makes his religion sincere for Allah, and he entrusts his affair to Him. As-Sa'di explains the clause as humbling oneself before Allah and yielding to Him by doing what the law prescribes, keeping one's religion sincere for Him. Sincerity runs through every gloss; obedience and trust are added by some.",
            "bn": "কুরতুবী ও মুয়াসসার একই দুটি শব্দ ব্যবহার করেন: সে তার ইবাদত আর তার লক্ষ্য আল্লাহর দিকে খাঁটি করে। বাগাভী প্রথমে বলেন, ইলাল্লাহ এখানে লিল্লাহর অর্থে, অর্থাৎ আল্লাহর জন্য। তারপর দুটি অংশ দেন: সে দ্বীনকে আল্লাহর জন্য খাঁটি করে, আর নিজের সব ব্যাপার তাঁর হাতে ছেড়ে দেয়। সা'দীর ব্যাখ্যায় বাক্যটির অর্থ আল্লাহর সামনে নত হওয়া এবং শরীয়তের বিধান পালন করে তাঁর অনুগত হওয়া, দ্বীনকে তাঁর জন্য খাঁটি রেখে। ইখলাস আছে প্রতিটি ব্যাখ্যায়। আনুগত্য আর ভরসার কথা যোগ করেছেন কেউ কেউ।"
          }
        ]
      },
      {
        "h": {
          "en": "Delivered Like Goods",
          "bn": "আমানতের মতো হাতে তুলে দেওয়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a variant reading. 'Ali ibn Abi Talib (RA), as-Sulami and 'Abdullah ibn Muslim ibn Yasar read the verb as yusallim, with a doubled middle letter. He quotes an-Nahhas: yuslim is the better known form here, as in 3:20, fa-qul aslamtu wajhiya lillah, say: I have submitted my face to Allah, which an-Nahhas explains as I have directed my worship to Allah. Yusallim would add intensity, he says, though sallamtu is normally used in the sense of I handed over.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআত উল্লেখ করেন। আলী ইবন আবী তালিব (রাঃ), সুলামী এবং আবদুল্লাহ ইবন মুসলিম ইবন ইয়াসার ক্রিয়াটি পড়েছেন ইউসাল্লিম, মাঝের অক্ষরে তাশদীদ দিয়ে। তিনি নাহহাসের কথা আনেন: এখানে ইউসলিমই বেশি পরিচিত রূপ। যেমন ৩:২০ আয়াতে আছে, ফাকুল আসলামতু ওয়াজহিয়া লিল্লাহ, বলুন: আমি আমার চেহারা আল্লাহর কাছে সঁপে দিয়েছি। নাহহাস এর অর্থ করেন, আমি আমার ইবাদতের লক্ষ্য করেছি আল্লাহকে। তাঁর মতে ইউসাল্লিম রূপে জোর বাড়ে, তবে সাল্লামতু সাধারণত ব্যবহার হয় হস্তান্তর করার অর্থে।"
          },
          {
            "en": "Al-Qurtubi then quotes az-Zamakhshari on the preposition. Why is the verb joined to Allah here with ila, toward, when 2:112 says man aslama wajhahu lillah, with li, for? With li, az-Zamakhshari answers, the man has made his face, meaning his very self, sound and wholly for Allah. With ila, he has handed himself over to Allah as goods are handed to a man when delivered to him, and what is meant is reliance on Allah and entrusting everything to Him. Al-Baghawi's gloss, he entrusts his affair to Allah, reaches the same place.",
            "bn": "এরপর কুরতুবী অব্যয়টি নিয়ে যামাখশারীর কথা উদ্ধৃত করেন। প্রশ্ন হলো, ২:১১২ আয়াতে আছে মান আসলামা ওয়াজহাহু লিল্লাহ, লাম দিয়ে। তাহলে এখানে আল্লাহর সঙ্গে ক্রিয়াটি জোড়া হলো ইলা দিয়ে কেন? যামাখশারীর জবাব: লাম থাকলে অর্থ দাঁড়ায়, সে তার চেহারা, মানে নিজের সত্তাকে, আল্লাহর জন্য নিখুঁত ও খাঁটি করে দিয়েছে। ইলা থাকলে অর্থ দাঁড়ায়, কাউকে মাল বুঝিয়ে দেওয়ার মতো সে নিজেকে আল্লাহর হাতে তুলে দিয়েছে। উদ্দেশ্য আল্লাহর উপর তাওয়াক্কুল আর সবকিছু তাঁর হাতে সোপর্দ করা। বাগাভীর ব্যাখ্যা, সে নিজের ব্যাপার আল্লাহর হাতে ছেড়ে দেয়, পৌঁছায় একই জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "While He Does Good",
          "bn": "সৎকর্মশীল থাকার শর্ত"
        },
        "p": [
          {
            "en": "The second clause, wa huwa muhsin, is a clause of state: the submission counts while he is doing good. Ibn Kathir explains it as good in his deeds, by following what he was commanded and leaving what he was forbidden. At-Tabari reads it as obedient to Allah in His command and His prohibition. Al-Baghawi says only: in his deeds. The Muyassar widens it to speech, describing him as muhsin in his words and mutqin, careful and thorough, in his deeds.",
            "bn": "দ্বিতীয় অংশ ওয়া হুয়া মুহসিন একটি অবস্থাবাচক বাক্য। মানে আত্মসমর্পণ গণ্য হয় তখনই, যখন সে সৎকর্মে আছে। ইবন কাসীরের ব্যাখ্যায় এর অর্থ আমলে উত্তম হওয়া: যা করতে বলা হয়েছে তা মানা, যা থেকে নিষেধ করা হয়েছে তা ছাড়া। তাবারী বলেন, আল্লাহর আদেশ ও নিষেধে তাঁর অনুগত থাকা। বাগাভী শুধু বলেন, তার আমলে। মুয়াসসার কথাকেও এর ভেতরে আনে: সে কথায় মুহসিন, আর কাজে মুতকিন, অর্থাৎ যত্নশীল ও নিখুঁত।"
          },
          {
            "en": "Al-Qurtubi gives the reason the condition is there: worship without ihsan, and without the heart's knowledge of Allah, does not benefit. He sets beside it a parallel, whoever does righteous deeds while he is a believer, which is the wording of 20:112. The two sentences share a shape: a deed, then a clause of state beginning wa huwa that decides whether the deed is accepted. In 20:112 the condition is faith; in this verse it is excellence. Both attach it to the doer rather than to the deed.",
            "bn": "শর্তটি কেন, কুরতুবী তার কারণ বলেন: ইহসান ছাড়া এবং অন্তরে আল্লাহর মারিফাত ছাড়া ইবাদত কোনো উপকারে আসে না। এর পাশে তিনি একটি সমতুল্য বাক্য রাখেন: যে মুমিন অবস্থায় সৎকাজ করে। এটি ২০:১১২ আয়াতের শব্দ। দুই বাক্যের গড়ন এক। আগে একটি কাজ, তারপর ওয়া হুয়া দিয়ে শুরু একটি অবস্থাবাচক অংশ, আর সেটাই ঠিক করে কাজটি কবুল হবে কি না। ২০:১১২ আয়াতে শর্ত ঈমান, এ আয়াতে শর্ত ইহসান। দুই জায়গাতেই শর্তটা বাঁধা কর্তার সঙ্গে, শুধু কাজের সঙ্গে নয়।"
          },
          {
            "en": "As-Sa'di offers three readings and does not choose between them. Ihsan may mean that the deed is prescribed, done in following the Messenger ﷺ. It may mean worshipping Allah as though you see Him. Or the first clause may mean fulfilling Allah's rights, and muhsin may mean doing good to Allah's servants and fulfilling theirs. The meanings, he says, are bound to one another and differ only in the angle of the words; all agree on carrying out the whole religion in a way that makes it accepted and complete.",
            "bn": "সা'দী তিনটি ব্যাখ্যা দেন, কোনোটিকে বেছে নেন না। এক, ইহসান মানে আমলটি শরীয়তসম্মত, রাসূল ﷺ-এর অনুসরণে করা। দুই, আল্লাহর ইবাদত এমনভাবে করা যেন আপনি তাঁকে দেখছেন। তিন, প্রথম অংশের অর্থ আল্লাহর হক আদায় করা, আর মুহসিন মানে আল্লাহর বান্দাদের প্রতি সদয় থাকা ও তাদের হক আদায় করা। তাঁর মতে অর্থগুলো একটি আরেকটির সঙ্গে জড়ানো। পার্থক্য কেবল শব্দ দুটি কোন দিক থেকে দেখা হচ্ছে তাতে। সবগুলোর মিল এক জায়গায়: গোটা দ্বীন এমনভাবে পালন করা, যাতে তা কবুল হয় ও পূর্ণতা পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Under His Gaze",
          "bn": "তাঁর দৃষ্টির সামনে ইবাদত"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches one hadith to this clause, the hadith of Jibril (AS), and as-Sa'di's second reading uses its words. Al-Bukhari records it in his Sahih (no. 50) from Abu Hurayrah (RA): the Prophet ﷺ was sitting with people when Jibril came and asked about faith, then about Islam, and then: \"What is Ihsan (perfection)?\" Allah's Messenger ﷺ replied, \"To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.\"",
            "bn": "কুরতুবী এ অংশের সঙ্গে একটি হাদীস যুক্ত করেন, জিবরীল (আঃ)-এর হাদীস। সা'দীর দ্বিতীয় ব্যাখ্যাতেও এর শব্দ আছে। বুখারী তাঁর সহীহ গ্রন্থে (নং ৫০) আবু হুরায়রা (রাঃ) থেকে এটি বর্ণনা করেছেন। নবী ﷺ লোকজনের মাঝে বসে ছিলেন। জিবরীল এসে প্রথমে ঈমান সম্পর্কে, তারপর ইসলাম সম্পর্কে জিজ্ঞেস করলেন। এরপর প্রশ্ন করলেন: \"ইহসান কী?\" রাসূলুল্লাহ ﷺ বললেন: \"আপনি আল্লাহর ইবাদত করবেন এমনভাবে যেন তাঁকে দেখছেন। আর যদি আপনি তাঁকে না দেখেন, তবে তিনি তো আপনাকে দেখছেন।\""
          },
          {
            "en": "Al-Qurtubi quotes the Arabic of that answer, an ta'buda-llaha ka-annaka tarahu, fa-in lam takun tarahu fa-innahu yaraka, and it matches al-Bukhari's text word for word. Read beside this verse, it moves ihsan away from the number of deeds and toward the awareness they are done under. The full report goes on to the Hour and ends with the Prophet ﷺ reciting 31:34, from this same surah, and saying that Jibril had come to teach people their religion. The article on 31:4 walks through it; here only the definition is needed.",
            "bn": "কুরতুবী জবাবটির আরবি শব্দও দেন: আন তা'বুদাল্লাহা কাআন্নাকা তারাহু, ফাইন লাম তাকুন তারাহু ফাইন্নাহু ইয়ারাক। বুখারীর পাঠের সঙ্গে তা হুবহু মেলে। এ আয়াতের পাশে রাখলে হাদীসটি ইহসানকে আমলের সংখ্যা থেকে সরিয়ে আনে সেই সচেতনতার দিকে, যার ভেতরে আমলটা হয়। পুরো বর্ণনায় এরপর কিয়ামতের প্রশ্ন আসে। শেষে নবী ﷺ এই সূরারই ৩১:৩৪ আয়াত তিলাওয়াত করেন এবং বলেন, জিবরীল এসেছিলেন মানুষকে তাদের দ্বীন শেখাতে। ৩১:৪ আয়াতের প্রবন্ধে পুরো হাদীসটির আলোচনা আছে। এখানে শুধু সংজ্ঞাটুকুই দরকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding the Firmest End",
          "bn": "সবচেয়ে মজবুত প্রান্ত ধরা"
        },
        "p": [
          {
            "en": "Fa-qadi-stamsaka bil-'urwati-l-wuthqa: then he has grasped the most trustworthy handhold. At-Tabari explains it as holding the firmest end, one whose holder does not fear its snapping, and says plainly that this is a mathal, a likeness. What it means, he says, is that by submitting his face to Allah while doing good, the man has taken hold of so much of Allah's good pleasure that he need not fear Allah's punishment on the Day of Resurrection.",
            "bn": "ফাকাদিস্তামসাকা বিল উরওয়াতিল উসকা: তবে সে আঁকড়ে ধরেছে সবচেয়ে মজবুত হাতল। তাবারী এর ব্যাখ্যা করেন সবচেয়ে মজবুত প্রান্ত ধরে রাখা হিসেবে, যে ধরে থাকে সে তা ছিঁড়ে যাওয়ার ভয় করে না। তিনি সোজাসুজি বলেন, এটি একটি উপমা। তাঁর মতে আসল কথা হলো, সৎকর্মশীল অবস্থায় নিজের চেহারা আল্লাহর কাছে সঁপে দিয়ে লোকটি আল্লাহর সন্তুষ্টির এমন অংশ ধরে ফেলেছে, যার পর কিয়ামতের দিন আল্লাহর আযাবের ভয় তার থাকে না।"
          },
          {
            "en": "At-Tabari adds that the people of interpretation said the same, and gives one report with its chain through Sa'id ibn Jubayr from Ibn 'Abbas (RA): the handhold is la ilaha illallah. Al-Qurtubi gives the same words from Ibn 'Abbas. Ibn Kathir reads the phrase as a firm pledge, mawthiq, from Allah that He will not punish him, a word from the same root as wuthqa. Al-Baghawi calls it the firmest covenant, whose breaking is not feared, and the Muyassar the firmest means leading to Allah's good pleasure and His Garden.",
            "bn": "তাবারী আরও বলেন, তাফসীরকারেরাও একই কথা বলেছেন। প্রমাণ হিসেবে তিনি সনদসহ একটি বর্ণনা আনেন, সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে: হাতলটি হলো লা ইলাহা ইল্লাল্লাহ। কুরতুবীও ইবন আব্বাস থেকে একই কথা আনেন। ইবন কাসীরের ব্যাখ্যায় এটি আল্লাহর কাছ থেকে পাওয়া মজবুত অঙ্গীকার, মাওসিক, যে তিনি তাকে আযাব দেবেন না। শব্দটি উসকার একই ধাতু থেকে। বাগাভী একে বলেন সবচেয়ে দৃঢ় অঙ্গীকার, যা ভেঙে যাওয়ার ভয় নেই। আর মুয়াসসারের ভাষায় এটি আল্লাহর সন্তুষ্টি ও জান্নাতে পৌঁছানোর সবচেয়ে মজবুত উপায়।"
          },
          {
            "en": "As-Sa'di describes it by what it does for whoever holds it: he is made secure and saved, kept from ruin, and wins every good. Then he states the reverse. Whoever does not submit his face to Allah, or does not do good, has not grasped it, and without it there is nothing but ruin and loss. Notice where the strength sits in all of these glosses. Each commentator calls the handhold firm; none promises that the hand is strong. The firmness belongs to what is held.",
            "bn": "সা'দী হাতলটির পরিচয় দেন, যে ধরে তার জন্য এটি কী করে তা দিয়ে। সে নিরাপদ হয়, মুক্তি পায়, ধ্বংস থেকে বাঁচে এবং সব কল্যাণ লাভ করে। তারপর তিনি উল্টো দিকটাও বলেন। যে নিজের চেহারা আল্লাহর কাছে সঁপে দেয় না, কিংবা সৎকর্মশীল হয় না, সে হাতলটি ধরেনি। আর তা না ধরলে বাকি থাকে শুধু ধ্বংস আর বরবাদি। খেয়াল করুন, এসব ব্যাখ্যায় শক্তিটা কোথায় রাখা হয়েছে। প্রত্যেক তাফসীরকার হাতলটিকে মজবুত বলেছেন। হাতটা শক্ত হবে, এমন প্রতিশ্রুতি কেউ দেননি। দৃঢ়তা সেই জিনিসের, যা ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where al-Baqarah Has It",
          "bn": "সূরা বাকারায় একই হাতল"
        },
        "p": [
          {
            "en": "Reaching the handhold, al-Qurtubi says only that it has already been discussed in al-Baqarah. That points to 2:256, where the identical phrase stands: whoever disbelieves in taghut and believes in Allah has grasped the most trustworthy handhold, la-nfisama laha, with no breaking in it, and Allah is Hearing, Knowing. There the grip is reached by a rejection and an affirmation. Here it is reached by submitting the face while doing good. It is one handhold, approached through belief in the first verse and through conduct in the second.",
            "bn": "হাতলের প্রসঙ্গে এসে কুরতুবী শুধু বলেন, সূরা বাকারায় এর আলোচনা আগেই হয়ে গেছে। ইঙ্গিতটা ২:২৫৬ আয়াতের দিকে, যেখানে হুবহু একই শব্দগুচ্ছ আছে: যে তাগূতকে অস্বীকার করে এবং আল্লাহর উপর ঈমান আনে, সে আঁকড়ে ধরেছে সবচেয়ে মজবুত হাতল, লানফিসামা লাহা, যা কখনো ভাঙবে না। আর আল্লাহ সব শোনেন, সব জানেন। সেখানে হাতল পর্যন্ত পৌঁছানো একটি অস্বীকার আর একটি স্বীকৃতির মাধ্যমে। এখানে পৌঁছানো সৎকর্মশীল অবস্থায় চেহারা সঁপে দিয়ে। হাতল একটাই। প্রথম আয়াতে পথ ঈমান, দ্বিতীয় আয়াতে পথ আমল।"
          },
          {
            "en": "The two verses also close differently. 2:256 adds that the handhold does not break and ends on two names of Allah. 31:22 says nothing about breaking and turns instead to where every road ends. Az-Zamakhshari's question, quoted by al-Qurtubi, brings in a third verse as well: 2:112 pairs submitting the face with doing good in the same two clauses, and gives as their reward a wage kept with one's Lord, with no fear upon them and no grief.",
            "bn": "দুই আয়াতের শেষটাও আলাদা। ২:২৫৬ আয়াত জানিয়ে দেয় হাতলটি ভাঙে না, তারপর শেষ হয় আল্লাহর দুটি নামে। ৩১:২২ আয়াত ভাঙার কথা তোলেই না। সে চলে যায় সেই জায়গার কথায়, যেখানে সব পথ গিয়ে শেষ হয়। কুরতুবীর উদ্ধৃত যামাখশারীর প্রশ্ন আরেকটি আয়াতকেও সামনে আনে। ২:১১২ আয়াতে একই দুই অংশে চেহারা সঁপে দেওয়া আর সৎকর্মশীল হওয়া একসঙ্গে এসেছে। সেখানে পুরস্কার হলো রবের কাছে রাখা প্রতিদান, আর তাদের কোনো ভয় নেই, তারা দুঃখও পাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Matter Comes Back",
          "bn": "সব বিষয়ের শেষ ঠিকানা"
        },
        "p": [
          {
            "en": "Wa ila-llahi 'aqibatu-l-umur: and to Allah is the outcome of matters. At-Tabari explains it as the return of the outcome of every matter, its good and its evil, to Allah, who will question its people about it and requite them for it. Al-Qurtubi gives a single word, masiruha, their final destination. The Muyassar reads it as to Allah alone, and spells out the requital: the doer of good rewarded for his good, and the doer of evil for his evil.",
            "bn": "ওয়া ইলাল্লাহি আকিবাতুল উমূর: আর সব বিষয়ের পরিণাম আল্লাহরই কাছে। তাবারীর ব্যাখ্যায়, প্রতিটি বিষয়ের পরিণাম, ভালো হোক বা মন্দ, ফিরে যায় আল্লাহর কাছে। তিনিই সংশ্লিষ্টদের সে বিষয়ে জিজ্ঞেস করবেন এবং প্রতিফল দেবেন। কুরতুবী একটি শব্দেই বলেন: মাসীরুহা, অর্থাৎ সেগুলোর শেষ গন্তব্য। মুয়াসসার পড়ে, একমাত্র আল্লাহর কাছে, আর প্রতিফলটাও খুলে বলে: সৎকর্মশীল পাবে তার সৎকর্মের প্রতিদান, আর মন্দকারী তার মন্দের।"
          },
          {
            "en": "As-Sa'di gathers three words, their return, their place of resort and their end, and says Allah judges among His servants and requites them by what their deeds came to and where their outcomes arrived. Then he adds an instruction: so let them prepare for that. After a clause about trust, the line follows naturally. Whoever has handed his affair over to Allah is not left guessing where it will finish; the verse names the destination before he reaches it.",
            "bn": "সা'দী তিনটি শব্দ একসঙ্গে আনেন: সেগুলোর প্রত্যাবর্তন, আশ্রয়স্থল আর শেষ সীমা। তিনি বলেন, আল্লাহ তাঁর বান্দাদের মাঝে ফয়সালা করবেন। তাদের আমল যেখানে গিয়ে ঠেকেছে, তাদের পরিণাম যেখানে পৌঁছেছে, সে অনুযায়ী প্রতিফল দেবেন। তারপর একটি নির্দেশ জুড়ে দেন: কাজেই তারা যেন সেদিনের জন্য প্রস্তুত হয়। তাওয়াক্কুলের কথার পর এই বাক্য আসা খুবই স্বাভাবিক। যে নিজের ব্যাপার আল্লাহর হাতে তুলে দিয়েছে, তা কোথায় গিয়ে শেষ হবে সে নিয়ে তাকে আন্দাজ করতে হয় না। সেখানে পৌঁছানোর আগেই আয়াত গন্তব্যের নাম বলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Between Inheritance and Grief",
          "bn": "পূর্বপুরুষের পথ আর নবীর দুঃখের মাঝে"
        },
        "p": [
          {
            "en": "The verse stands where the surah turns from Luqman's counsel, which closes at 31:19, back to its listeners. 31:20 asks whether they do not see that Allah has subjected to them what is in the heavens and the earth and poured His favours on them, outward and inward. Ma'arif al-Qur'an counts health and provision among the outward, and faith, knowing Allah, intellect and sins left unexposed among the inward. 31:21 then quotes those who, told to follow what Allah sent down, answer that they will follow what they found their fathers upon.",
            "bn": "লুকমানের নসীহত শেষ হয় ৩১:১৯ আয়াতে, আর সূরা আবার ফিরে আসে শ্রোতাদের দিকে। এ আয়াতের জায়গা ঠিক সেখানে। ৩১:২০ আয়াত প্রশ্ন করে, তোমরা কি দেখো না, আসমান ও যমীনে যা আছে আল্লাহ তা তোমাদের কাজে লাগিয়ে দিয়েছেন, আর প্রকাশ্য ও গোপন নিয়ামত তোমাদের উপর ঢেলে দিয়েছেন? মাআরিফুল কুরআনের হিসাবে সুস্থতা আর রিযিক প্রকাশ্য নিয়ামত। ঈমান, আল্লাহর মারিফাত, বুদ্ধি, আর গুনাহ ঢেকে রাখা গোপন নিয়ামত। এরপর ৩১:২১ আয়াত তাদের কথা তুলে ধরে, যাদের আল্লাহর নাযিল করা বিধান মানতে বললে তারা বলে, বাপদাদাকে যে পথে পেয়েছি আমরা সে পথেই চলব।"
          },
          {
            "en": "After the verse, 31:23 tells the Prophet ﷺ not to be grieved by the disbelief of anyone who disbelieves. Ibn Kathir paraphrases: do not grieve over them, O Muhammad, for their return is to Allah and He will inform them of what they did. On 31:24 he explains the brief enjoyment as this world and the punishment as terrifying and hard to bear, and sets 10:69 and 10:70 beside it. So the handhold is offered between a grip on inherited custom and a consolation for the Messenger who holds it out.",
            "bn": "আয়াতটির পরে ৩১:২৩ আয়াত নবী ﷺ-কে বলে, কেউ কুফরী করলে তার কুফরী যেন আপনাকে দুঃখ না দেয়। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, তাদের জন্য দুঃখ করবেন না। তাদের ফিরে আসা আল্লাহরই কাছে, আর তিনি তাদের জানিয়ে দেবেন তারা কী করত। ৩১:২৪ আয়াতের অল্প ভোগকে তিনি বলেন এই দুনিয়া, আর শাস্তিকে বলেন ভয়ংকর ও দুঃসহ। এর পাশে তিনি রাখেন ১০:৬৯ ও ১০:৭০ আয়াত। তাহলে মজবুত হাতলের প্রস্তাব এসেছে দুইয়ের মাঝখানে। একদিকে বাপদাদার রীতি আঁকড়ে থাকা, অন্যদিকে হাতল বাড়িয়ে দেওয়া রাসূলের জন্য সান্ত্বনা।"
          },
          {
            "en": "This needs saying plainly. 31:21 and 31:23 describe people who turned the message away in the Prophet's ﷺ own time, and Allah alone pronounces on them and on their return. These verses license nothing against any living person or community, and they give no reader the right to decide who holds the handhold and who does not. Earlier, 31:14 joins thanks to Allah with thanks to parents; later, 31:27 says the sea and seven more behind it would not exhaust the words of Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৩১:২১ ও ৩১:২৩ আয়াত বর্ণনা করে নবী ﷺ-এর নিজের যুগে যারা দাওয়াত ফিরিয়ে দিয়েছিল তাদের কথা। তাদের ব্যাপারে এবং তাদের পরিণাম নিয়ে রায় দেওয়ার মালিক একমাত্র আল্লাহ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াতগুলো দেয় না। কে হাতল ধরেছে আর কে ধরেনি, তা ঠিক করার অধিকারও কোনো পাঠকের নেই। এর আগে ৩১:১৪ আয়াত আল্লাহর শুকরিয়ার সঙ্গে বাবা-মায়ের শুকরিয়া জুড়ে দেয়। পরে ৩১:২৭ আয়াত বলে, সমুদ্র আর তার পেছনে আরও সাতটি সমুদ্রও আল্লাহর কথা শেষ করতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Both Halves",
          "bn": "দুই শর্ত একসঙ্গে রাখা"
        },
        "p": [
          {
            "en": "When the ground tilts, the hand reaches for something: a salary, a person, a plan, a reputation. The verse names the handle that does not come away, and it sets two conditions on reaching it. Worship without ihsan, in al-Qurtubi's words, does not benefit. As-Sa'di will not let the halves be separated; he calls his readings bound together. A short test follows. Ask whom it is for, which is the sincerity in every gloss. Ask whether it is what was asked for, which is following the command and the Messenger ﷺ. Then hand the result over, and leave the outcome where the verse leaves it.",
            "bn": "পায়ের নিচের মাটি টললে হাত কিছু একটা আঁকড়ে ধরতে চায়: বেতন, কোনো মানুষ, কোনো পরিকল্পনা, সুনাম। আয়াতটি সেই হাতলের নাম বলে, যা খুলে আসে না, আর তা ধরার জন্য দুটি শর্ত দেয়। কুরতুবীর ভাষায়, ইহসান ছাড়া ইবাদত কোনো কাজে আসে না। সা'দী দুই অংশকে আলাদা হতে দেন না, তাঁর ব্যাখ্যাগুলোকে বলেন পরস্পর জড়ানো। এখান থেকে কোনো আমলের আগে ছোট্ট একটা যাচাই পাওয়া যায়। জিজ্ঞেস করুন, কাজটা কার জন্য। প্রতিটি ব্যাখ্যায় যে ইখলাস আছে, এটা সেই প্রশ্ন। জিজ্ঞেস করুন, যা চাওয়া হয়েছে এটা তা-ই কি না। এটা হুকুম আর রাসূল ﷺ-এর অনুসরণের প্রশ্ন। তারপর ফলাফল তাঁর হাতে ছেড়ে দিন, আর পরিণামের ভার রেখে দিন সেখানেই, যেখানে আয়াত রেখেছে।"
          }
        ]
      }
    ]
  },
  "31:25": {
    "sections": [
      {
        "h": {
          "en": "A Question for the Disputers",
          "bn": "তর্ককারীদের সামনে একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Luqman's counsel has ended, and the surah turns back to its hearers. In 31:20 it reminds them that Allah has made the heavens and the earth serve them and poured His favours on them, outward and inward, then names those who dispute about Allah without knowledge, guidance or an illuminating Book. In 31:21 they answer every call with what they found their fathers doing. By 31:24 they are promised a little enjoyment and then a heavy punishment. Our verse puts one question to these same people.",
            "bn": "ছেলের প্রতি লুকমানের উপদেশ শেষ হয়েছে, সূরা এবার ফিরে তাকায় তার শ্রোতাদের দিকে। ৩১:২০ আয়াত মনে করিয়ে দেয়, আসমান আর জমিনে যা কিছু আছে, আল্লাহ সব তাদের কাজে লাগিয়ে দিয়েছেন এবং প্রকাশ্য ও গোপন নিয়ামতে তাদের ভরিয়ে দিয়েছেন। তারপর উল্লেখ করে সেই লোকদের, যারা জ্ঞান, হিদায়াত বা আলো দেখানো কিতাব ছাড়াই আল্লাহকে নিয়ে তর্ক করে। ৩১:২১ আয়াতে যে ডাকই আসুক, তাদের জবাব একটাই: বাপ-দাদাকে যা করতে দেখেছি, তা-ই করব। ৩১:২৪ আয়াতে তাদের জন্য অল্প কিছু ভোগ, তারপর কঠিন শাস্তির কথা। আমাদের আয়াত এই লোকদের সামনেই একটি প্রশ্ন রাখে।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 31:20 to 31:26 as one passage, describes the turn. After the counsels of Luqman, it says, the text returns to Allah's all-encompassing knowledge and power and to the favours He has showered on His creation, with an exhortation to believe in His Oneness. As-Sa'di closes his comment on our verse in the same direction: Allah then sets out, in two verses, a sample of the breadth of His attributes, to call His servants to know Him, to love Him and to make their religion sincerely His.",
            "bn": "মাআরিফুল কুরআন ৩১:২০ থেকে ৩১:২৬ পর্যন্ত আয়াতগুলোকে এক অংশ ধরে ব্যাখ্যা করেছে এবং এই মোড়টা চিহ্নিত করেছে। তার কথায়, লুকমানের উপদেশের পর আলোচনা আবার ফিরে আসে আল্লাহর সর্বব্যাপী জ্ঞান ও কুদরতের দিকে, সৃষ্টির উপর তাঁর ঢেলে দেওয়া নিয়ামতের দিকে, আর সঙ্গে থাকে তাওহীদে ঈমান আনার আহ্বান। সা'দী আমাদের আয়াতের ব্যাখ্যা শেষ করেন একই দিকে ইশারা করে। তিনি বলেন, এরপর আল্লাহ দুটি আয়াতে নিজের গুণাবলির ব্যাপকতার একটা নমুনা তুলে ধরেন, যাতে বান্দারা তাঁকে চেনে, তাঁকে ভালোবাসে এবং দ্বীনকে খাঁটিভাবে তাঁর জন্যই রাখে।"
          },
          {
            "en": "Who asks, and who is asked? At-Tabari spells out the address: if you were to ask, O Muhammad, these people of yours who associate partners with Allah. Al-Muyassar turns to the Prophet ﷺ in the same way, O Messenger, and names the same people, the associators. Tanwir al-Miqbas identifies them as the disbelievers of Makkah. So the questioner is the Prophet ﷺ, and the questioned are his own people, the disputers the surah has just described.",
            "bn": "প্রশ্ন করছেন কে, আর প্রশ্ন করা হচ্ছে কাকে? তাবারী সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ, তোমার কওমের যারা আল্লাহর সঙ্গে শরিক করে, তাদের যদি তুমি জিজ্ঞেস করো। মুয়াসসারও নবী ﷺ-কে একইভাবে ডাকে, হে রাসূল, আর একই লোকদের কথা বলে, অর্থাৎ মুশরিকদের। তানবীরুল মিকবাস তাদের পরিচয় দেয় মক্কার কাফির হিসেবে। তাহলে প্রশ্নকারী নবী ﷺ নিজে। আর যাদের প্রশ্ন করা হচ্ছে, তারা তাঁর নিজেরই কওম, সেই তর্ককারীরা, যাদের কথা সূরা এইমাত্র বলে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn Before It Is Asked",
          "bn": "প্রশ্নের আগেই শপথ"
        },
        "p": [
          {
            "en": "The verse states the reply before anyone has put the question. Wa-la-in sa'altahum: and if you were to ask them. Al-Jalalayn notes that the lam in la-in is the lam of oaths, so the condition comes wrapped in a sworn statement. The answer clause carries its own emphasis. La-yaqulunna, they will surely say, is the verb of saying with a doubled emphatic nun, and al-Jalalayn explains how the form was shaped: the ordinary nun of the indicative dropped because of the like nun after it, and the plural waw dropped where two unvoweled consonants met.",
            "bn": "কেউ প্রশ্ন করার আগেই আয়াতটি উত্তর জানিয়ে দেয়। ওয়া লাইন সাআলতাহুম: আর যদি তুমি তাদের জিজ্ঞেস করো। জালালাইন জানায়, লাইন শব্দের লাম হলো শপথের লাম। ফলে শর্তটা আসে শপথে মোড়া হয়ে। উত্তরের অংশেও আলাদা জোর আছে। লাইয়াকূলুন্না মানে তারা অবশ্যই বলবে। এখানে বলা ক্রিয়ার সঙ্গে জুড়েছে জোর দেওয়ার দ্বিত্ব নূন। রূপটা কীভাবে দাঁড়াল, জালালাইন তাও বুঝিয়ে দেয়। পরে একই রকম নূন আসায় সাধারণ নূনটি পড়ে গেছে, আর দুটি সাকিন অক্ষর পাশাপাশি আসায় বহুবচনের ওয়াওটিও বাদ পড়েছে।"
          },
          {
            "en": "An oath at the head and an emphatic at the close: the grammar leaves no room for doubt about what they would say. The verse is not testing their belief. It is reporting it, so sure of the reply that it can be sworn to in advance. As-Sa'di draws out why the answer is so certain. If they were asked who created the heavens and the earth, he says, they would know that their idols had created nothing of it, and they would hasten to say: Allah, who created the two of them alone.",
            "bn": "শুরুতে শপথ, শেষে জোরালো রূপ। তারা কী বলবে, তা নিয়ে ব্যাকরণ সন্দেহের কোনো জায়গা রাখে না। আয়াতটি তাদের বিশ্বাস যাচাই করছে না, বরং সে বিশ্বাসের খবর দিচ্ছে। উত্তর নিয়ে এতটাই নিশ্চিত যে আগেভাগে শপথ করে বলা যায়। উত্তরটা এত নিশ্চিত কেন, সা'দী তা খুলে বলেন। তাদের যদি জিজ্ঞেস করা হয় আসমান আর জমিন কে সৃষ্টি করেছে, তারা জানবে যে তাদের মূর্তিগুলো এর কিছুই বানায়নি। তখন তারা তাড়াতাড়ি বলে উঠবে: আল্লাহ, যিনি একাই এ দুটি সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners He Himself Made",
          "bn": "যে শরিকদের তিনিই বানিয়েছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir names the contradiction the verse exposes. Allah is telling about these people who associate partners with Him, he writes: they know that Allah is the Creator of the heavens and the earth, alone, with no partner, and with this they worship alongside Him partners whom they themselves acknowledge to be His creation and His possession. The abridged English rendering of his commentary states it in the same terms: they admitted that Allah alone is the Creator, yet worshipped others whom they recognised as created by Him and subject to Him.",
            "bn": "আয়াতটি যে স্ববিরোধ ধরিয়ে দেয়, ইবন কাসীর তার নাম দেন। তিনি লেখেন, আল্লাহ এখানে সেই লোকদের কথা জানাচ্ছেন, যারা তাঁর সঙ্গে শরিক করে। তারা জানে, আসমান আর জমিনের স্রষ্টা আল্লাহ, তিনি একা, তাঁর কোনো শরিক নেই। এটা জেনেও তারা তাঁর পাশাপাশি এমন শরিকদের ইবাদত করে, যাদের তারা নিজেরাই তাঁর সৃষ্টি আর তাঁর মালিকানাধীন বলে মানে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি রূপেও একই কথা: তারা মেনে নিত যে আল্লাহ একাই স্রষ্টা, তবু এমন সত্তার ইবাদত করত, যাদের তারা তাঁরই সৃষ্টি ও তাঁর অধীন বলে জানত।"
          },
          {
            "en": "Al-Qurtubi compresses the same point into a question of his own. On the words they will surely say Allah, he writes: that is, they acknowledge that Allah is their Creator, so why do they worship other than Him? The admission, in other words, does not count in their favour. A person who names the Maker correctly and then bows to something made has not reached the truth by naming it. He has only shown that he knew it, which makes the turning aside harder to excuse.",
            "bn": "কুরতুবী একই কথা নিজের একটি প্রশ্নে গুটিয়ে আনেন। 'তারা অবশ্যই বলবে আল্লাহ', এ অংশের ব্যাখ্যায় তিনি লেখেন: অর্থাৎ তারা মানে যে আল্লাহই তাদের স্রষ্টা, তাহলে তাঁকে ছেড়ে অন্যের ইবাদত করে কেন? সোজা কথায়, এই স্বীকারোক্তি তাদের পক্ষে যায় না। যে স্রষ্টার নাম ঠিকঠাক বলে, তারপর কোনো সৃষ্ট জিনিসের সামনে মাথা নোয়ায়, নামটা বলেই সে সত্যে পৌঁছে যায়নি। সে শুধু দেখিয়ে দিয়েছে যে সত্যটা তার জানা ছিল। আর তাতে মুখ ফিরিয়ে নেওয়ার অজুহাত আরও দুর্বল হয়ে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise for a Proof Conceded",
          "bn": "মেনে নেওয়া প্রমাণের জন্য প্রশংসা"
        },
        "p": [
          {
            "en": "Then comes the instruction: qul al-hamdu lillah, say: praise belongs to Allah. Why praise, at this point in an argument? Ibn Kathir's answer is one clause long. The praise is said, he writes, since the proof has been established against you by your own admission. The abridged English Ibn Kathir carries the same line: by their admitting that, proof is established against them. The case did not need to be argued further. They had settled it themselves, and the fitting reply to a proof that has been won is to praise the One it proves.",
            "bn": "এরপর নির্দেশ: কুলিল হামদু লিল্লাহ, বলো, সব প্রশংসা আল্লাহর। তর্কের ঠিক এই জায়গায় প্রশংসা কেন? ইবন কাসীরের উত্তর এক বাক্যের। তিনি লেখেন, এ প্রশংসা এজন্য যে তোমাদের নিজেদের স্বীকারোক্তিতেই তোমাদের বিরুদ্ধে প্রমাণ দাঁড়িয়ে গেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপেও একই কথা: এটা মেনে নেওয়ায় তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হলো। বিষয়টা নিয়ে আর তর্কের দরকার ছিল না, তারা নিজেরাই তার মীমাংসা করে দিয়েছে। আর যে প্রমাণ জিতে গেছে, তার সঠিক জবাব হলো সেই সত্তার প্রশংসা, যাঁর কথা প্রমাণটি সাব্যস্ত করে।"
          },
          {
            "en": "Al-Jalalayn gives the same reason in its own words: say praise be to Allah for the manifestation of the definitive argument against them, by the affirmation of the Oneness of God. Al-Muyassar names what is remarkable in it. When they say that, it tells the Prophet ﷺ, say to them: praise be to Allah, who has made the proof against you appear from your own selves. The evidence did not have to be brought from outside. It came out of their mouths, and the praise is for that.",
            "bn": "জালালাইন একই কারণ বলে নিজের ভাষায়: বলো, আলহামদু লিল্লাহ, কারণ আল্লাহর একত্বের স্বীকৃতির মধ্য দিয়ে তাদের বিরুদ্ধে চূড়ান্ত যুক্তি প্রকাশ পেয়ে গেছে। এর ভেতরে বিস্ময়ের জায়গাটা কোথায়, মুয়াসসার তা দেখিয়ে দেয়। নবী ﷺ-কে সে বলে, তারা এ কথা বললে তুমি তাদের বলো: সব প্রশংসা আল্লাহর, যিনি তোমাদের বিরুদ্ধে প্রমাণ বের করে এনেছেন তোমাদের নিজেদের ভেতর থেকেই। বাইরে থেকে দলিল আনতে হয়নি। দলিল বেরিয়েছে তাদের নিজেদের মুখ দিয়ে, আর প্রশংসা সেই কারণেই।"
          },
          {
            "en": "As-Sa'di uses almost the same phrase and adds the purpose of the word qul, say. Say it to them, he writes, binding them to it and arguing against them by what they affirmed, against what they denied: praise be to Allah, who made the light plain and made the proof against you appear from your own selves. In his reading the praise is also a move in the argument. It holds the hearers to their own words and leaves the next step, the one they refused, standing in plain view.",
            "bn": "সা'দী প্রায় একই বাক্য ব্যবহার করেন, সঙ্গে যোগ করেন 'কুল' বা 'বলো' শব্দের উদ্দেশ্য। তিনি লেখেন, তাদের এ কথা বলো, যা তারা মেনেছে তা দিয়ে তাদের বেঁধে ফেলে, আর যা তারা অস্বীকার করেছে তার বিরুদ্ধে সেটাকেই দলিল বানিয়ে: সব প্রশংসা আল্লাহর, যিনি আলো স্পষ্ট করেছেন এবং তোমাদের বিরুদ্ধে প্রমাণ বের করে এনেছেন তোমাদের নিজেদের ভেতর থেকে। তাঁর পাঠে প্রশংসাটা যুক্তিরও একটা চাল। এটা শ্রোতাদের তাদের নিজেদের কথায় আটকে রাখে, আর যে পরের ধাপটা তারা মানতে চায়নি, সেটাকে সবার চোখের সামনে দাঁড় করিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Praise Belongs",
          "bn": "প্রশংসার আসল ঠিকানা"
        },
        "p": [
          {
            "en": "Other commentators read the same two words from a different side. At-Tabari puts the weight on the One praised. When they say that, Allah tells His Prophet, say to them: praise be to Allah who created that, not to one who creates nothing and is himself created. Praise follows creation. If the heavens and the earth are His work, the praise for them is His as well, and nothing that was itself made has any claim to share it.",
            "bn": "অন্য মুফাসসিররা একই দুটি শব্দ পড়েন আরেক দিক থেকে। তাবারী জোর দেন যাঁর প্রশংসা করা হচ্ছে, তাঁর উপর। আল্লাহ তাঁর নবীকে বলছেন, তারা এ কথা বললে তুমি তাদের বলো: প্রশংসা সেই আল্লাহর, যিনি এসব সৃষ্টি করেছেন। প্রশংসা তার নয়, যে কিছুই সৃষ্টি করে না, বরং নিজেই সৃষ্ট। প্রশংসা চলে সৃষ্টির পিছু পিছু। আসমান আর জমিন যদি তাঁর কাজ হয়, তবে সেগুলোর জন্য প্রশংসাও তাঁরই। যা নিজেই বানানো, সে প্রশংসার ভাগ দাবি করতে পারে না।"
          },
          {
            "en": "Al-Qurtubi hears the praise in the believer's own mouth. Say al-hamdu lillah, he glosses, that is, for the religion of His to which He has guided us, and praise does not belong to any other. The word us makes it the thanks of those who were guided, set beside people who name the Creator and go no further. Tanwir al-Miqbas turns the words outward as an instruction: gratitude is Allah's, so be grateful to Him.",
            "bn": "কুরতুবী প্রশংসাটা শোনেন মুমিনের নিজের মুখে। তাঁর ব্যাখ্যায়, আলহামদু লিল্লাহ বলো, অর্থাৎ তাঁর সেই দ্বীনের জন্য, যার দিকে তিনি আমাদের হিদায়াত দিয়েছেন। আর প্রশংসা তিনি ছাড়া আর কারও প্রাপ্য নয়। 'আমাদের' শব্দটি একে বানিয়ে দেয় হিদায়াতপ্রাপ্তদের শুকরিয়া। তার পাশেই দাঁড়িয়ে আছে সেই লোকেরা, যারা স্রষ্টার নাম বলে, কিন্তু আর এগোয় না। তানবীরুল মিকবাস শব্দ দুটিকে বাইরের দিকে ঘুরিয়ে একটি নির্দেশ বানায়: শুকরিয়া আল্লাহরই প্রাপ্য, তাই তাঁর শুকরিয়া আদায় করো।"
          },
          {
            "en": "Maududi, in his Tafhim al-Qur'an, joins two of these strands. Thank God, he paraphrases, that you at least know this and believe it. But if this is the reality, all praise should then belong to Allah alone. How can any other being deserve praise when it has no share whatever in the creation of the universe? None of these readings rejects the others. Read together, the praise is at once for a proof that stands, for a Creator who alone is owed it, and for a guidance some were given.",
            "bn": "মওদূদী তাঁর তাফহীমুল কুরআনে এর দুটি সুতা এক করে বাঁধেন। তাঁর ভাষ্যে কথাটা এমন: আল্লাহর শোকর, অন্তত এটুকু তোমরা জানো ও বিশ্বাস করো। কিন্তু বাস্তবতা যদি এটাই হয়, তবে সব প্রশংসা কেবল আল্লাহরই হওয়া উচিত। বিশ্বজগতের সৃষ্টিতে যার বিন্দুমাত্র অংশ নেই, অন্য কোনো সত্তা কীভাবে প্রশংসার যোগ্য হতে পারে? এ ব্যাখ্যাগুলোর কোনোটি অন্যগুলোকে বাতিল করে না। একসঙ্গে পড়লে প্রশংসাটা একই সঙ্গে তিন জিনিসের জন্য: দাঁড়িয়ে যাওয়া প্রমাণের জন্য, সেই স্রষ্টার জন্য যিনি একাই এর প্রাপ্য, আর সেই হিদায়াতের জন্য যা কেউ কেউ পেয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Name Only",
          "bn": "শুধু নামটুকু জানা"
        },
        "p": [
          {
            "en": "Then the verse closes: bal aktharuhum la ya'lamun, but most of them do not know. It is a striking thing to say of people who have just given the right answer. What is it that they do not know? At-Tabari answers precisely: most of these associators do not know who it is to whom praise is owed, and where thanks belongs. They know the Creator's name. They do not know that the name settles where gratitude goes.",
            "bn": "তারপর আয়াত শেষ হয়: বাল আকসারুহুম লা ইয়া'লামূন, কিন্তু তাদের বেশির ভাগই জানে না। যারা এইমাত্র সঠিক উত্তর দিয়েছে, তাদের সম্পর্কে এ এক চমকে দেওয়া কথা। তাহলে তারা কী জানে না? তাবারী ঠিক জায়গাটা দেখিয়ে দেন: এই মুশরিকদের বেশির ভাগই জানে না প্রশংসা কার প্রাপ্য, আর শুকরিয়ার জায়গা কোথায়। স্রষ্টার নাম তারা জানে। কিন্তু জানে না যে সেই নামই ঠিক করে দেয় কৃতজ্ঞতা কোথায় যাবে।"
          },
          {
            "en": "Al-Qurtubi reads the not-knowing as a failure of attention: that is, they do not look and do not reflect. Al-Muyassar uses the same pair of verbs and finishes the thought. Most of these associators do not look or reflect on who it is that is owed praise and thanks, and for that reason they set others beside Him. Al-Jalalayn names the missing piece as an obligation: most of them do not realise that this affirmation binds them. The knowledge was there; what they lacked was the step from knowing to its demand.",
            "bn": "কুরতুবী এই না-জানাকে দেখেন মনোযোগের ঘাটতি হিসেবে: অর্থাৎ তারা চেয়ে দেখে না, চিন্তাও করে না। মুয়াসসার একই দুটি ক্রিয়া ব্যবহার করে কথাটা শেষ করে। এই মুশরিকদের বেশির ভাগ ভেবে দেখে না, প্রশংসা আর শুকরিয়া আসলে কার প্রাপ্য। আর এ কারণেই তারা তাঁর সঙ্গে অন্যদের শরিক করেছে। জালালাইন হারানো অংশটার নাম দেয় দায়িত্ব: তাদের বেশির ভাগ বোঝে না যে এই স্বীকৃতি তাদের উপর একটা কর্তব্য চাপিয়ে দেয়। জ্ঞানটা তাদের ছিল। তাদের ছিল না জানা থেকে তার দাবি পর্যন্ত পৌঁছানোর পদক্ষেপ।"
          },
          {
            "en": "One small difference sits in the word most. Al-Muyassar and at-Tabari keep it as it stands: most of these associators. Tanwir al-Miqbas glosses aktharuhum, most of them, as all of them, and says what they do not know: Allah's Oneness, nor do they give thanks for His blessings. The commentators who read most do not explain who the remaining few are, and Tanwir al-Miqbas does not say why it reads the word as all. The two readings are reported here side by side.",
            "bn": "'বেশির ভাগ' শব্দটি নিয়ে একটা ছোট পার্থক্য আছে। মুয়াসসার আর তাবারী শব্দটা যেমন আছে তেমনই রাখেন: এই মুশরিকদের বেশির ভাগ। তানবীরুল মিকবাস আকসারুহুম, অর্থাৎ তাদের বেশির ভাগ, শব্দটির ব্যাখ্যা করে 'তাদের সবাই' বলে। সঙ্গে জানায় তারা কী জানে না: আল্লাহর একত্ব। আর তাঁর নিয়ামতের শুকরিয়াও তারা আদায় করে না। যাঁরা 'বেশির ভাগ' পড়েন, তাঁরা বাকি অল্প কয়েকজন কারা তা ব্যাখ্যা করেন না। আর তানবীরুল মিকবাসও বলে না কেন সে শব্দটিকে 'সবাই' পড়ে। দুটি পাঠ এখানে পাশাপাশি রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Content With a Contradiction",
          "bn": "স্ববিরোধেই যারা সন্তুষ্ট"
        },
        "p": [
          {
            "en": "As-Sa'di gives the fullest account of what knowing would have meant. Had they known, he writes, they would have been certain that He who is alone in creating and in running affairs is alone to be singled out for worship and for tawhid. But most of them do not know, and so they associated others with Him, and were content with the contradiction in the position they held, by way of bewilderment and doubt, not by way of clear sight.",
            "bn": "জানলে কী হতো, সবচেয়ে পূর্ণ ছবিটা দেন সা'দী। তিনি লেখেন, তারা যদি জানত, তবে নিশ্চিত হয়ে যেত যে সৃষ্টি আর পরিচালনায় যিনি একা, ইবাদত আর তাওহীদেও কেবল তাঁকেই একক রাখতে হবে। কিন্তু তাদের বেশির ভাগই জানে না। তাই তারা তাঁর সঙ্গে অন্যদের শরিক করেছে। নিজেদের অবস্থানের ভেতরের স্ববিরোধ নিয়েই তারা সন্তুষ্ট থেকেছে। আর সেটা স্পষ্ট দৃষ্টি থেকে নয়, দিশাহারা অবস্থা আর সন্দেহ থেকে।"
          },
          {
            "en": "That last phrase is a fair description of how such a position survives. Nobody argued them into it. They held two claims that could not both stand, that Allah alone made everything and that something else deserved their worship, and they never brought the two together long enough to see the clash. Maududi puts the contradiction in plain terms: to acknowledge one being as the Creator and another as the deity is contrary to reason and a contradiction in terms, which only an ignorant person can uphold.",
            "bn": "শেষ কথাটি দেখিয়ে দেয়, এমন অবস্থান কীভাবে টিকে থাকে। কেউ যুক্তি দিয়ে তাদের সেখানে নিয়ে যায়নি। তারা দুটি দাবি একসঙ্গে ধরে রেখেছিল, যা একসঙ্গে টিকতে পারে না। একটি হলো, আল্লাহ একাই সবকিছু বানিয়েছেন। অন্যটি হলো, আর কেউ তাদের ইবাদতের যোগ্য। দুটিকে তারা কখনো এতক্ষণ পাশাপাশি রাখেনি যে সংঘাতটা চোখে পড়ে। মওদূদী স্ববিরোধটা সোজা কথায় বলেন: একজনকে স্রষ্টা আর অন্যজনকে উপাস্য মানা বুদ্ধির পরিপন্থী, পরিভাষাতেই স্ববিরোধী। একমাত্র অজ্ঞ মানুষই তা আঁকড়ে থাকতে পারে।"
          },
          {
            "en": "Maududi then widens what follows from the admission. Whoever acknowledges Allah as Creator of the heavens and the earth, he writes, should also acknowledge that He alone is worthy of worship and obedience, that He alone can be called on for needs, and that no one else can be lawgiver and ruler over His creation. So the not-knowing of the verse is not ignorance of a fact. It is ignorance of what a known fact requires.",
            "bn": "এরপর মওদূদী দেখান, এই স্বীকারোক্তি থেকে আর কী কী আসে। তিনি লেখেন, যে আল্লাহকে আসমান ও জমিনের স্রষ্টা মানে, তাকে এটাও মানতে হবে যে ইবাদত আর আনুগত্যের যোগ্য কেবল তিনিই। প্রয়োজনে কেবল তাঁকেই ডাকা যায়। আর তাঁর সৃষ্টির উপর আইনদাতা ও শাসক তিনি ছাড়া আর কেউ হতে পারে না। কাজেই আয়াতের এই না-জানা কোনো তথ্য না জানা নয়। এ হলো জানা তথ্যটি কী দাবি করে, তা না জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Praised in the Next Verse",
          "bn": "পরের আয়াতে আল-হামীদ"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith or an occasion of revelation to it. The next verse names Him whom it praises: to Allah belongs whatever is in the heavens and the earth, and He is al-Ghani, al-Hamid. The abridged English Ibn Kathir glosses it: He needs no one, and He is worthy of praise for all He has created and decreed. Our verse describes associators of the Prophet's ﷺ time who named the Creator and worshipped others, and it licenses nothing against any living person or community. Its question is better turned inward: having named my Maker, whom do I thank?",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়ে না। পরের আয়াতটি জানিয়ে দেয় প্রশংসা যাঁর: আসমান ও জমিনে যা আছে সব আল্লাহর, আর তিনি আল-গনী, আল-হামীদ। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপ এর ব্যাখ্যা দেয়: তাঁর কারও প্রয়োজন নেই, আর তিনি যা সৃষ্টি করেছেন ও নির্ধারণ করেছেন, তার সবকিছুর জন্যই প্রশংসার যোগ্য। আমাদের আয়াত নবী ﷺ-এর যুগের সেই মুশরিকদের বর্ণনা দেয়, যারা স্রষ্টার নাম বলত অথচ অন্যদের ইবাদত করত। এটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। বরং এর প্রশ্নটা নিজের দিকে ফেরানোই ভালো: নিজের স্রষ্টার নাম বলার পর আমি শুকরিয়া জানাই কাকে?"
          }
        ]
      }
    ]
  },
  "31:27": {
    "sections": [
      {
        "h": {
          "en": "After the Makkans Answer",
          "bn": "মক্কাবাসীর জবাবের পরে"
        },
        "p": [
          {
            "en": "The verse comes straight after an admission. At 31:25 the surah says that if you asked them who created the heavens and the earth, they would surely say Allah, and the Prophet ﷺ is told to answer with praise, since most of them do not know. Then 31:26: to Allah belongs whatever is in the heavens and the earth, and He is the Free of need, the Praiseworthy. Al-Baghawi's text on our verse opens by quoting that line, and only then turns to the trees and the sea.",
            "bn": "আয়াতটি আসে একটি স্বীকারোক্তির ঠিক পরে। ৩১:২৫ আয়াতে বলা হয়েছে, তাদের যদি জিজ্ঞেস করা হয় আকাশমণ্ডলী ও পৃথিবী কে সৃষ্টি করেছে, তারা অবশ্যই বলবে, আল্লাহ। নবী ﷺ-কে বলা হলো প্রশংসা দিয়ে জবাব দিতে, কারণ তাদের অধিকাংশই জানে না। এরপর ৩১:২৬: আকাশ ও পৃথিবীতে যা কিছু আছে সবই আল্লাহর, তিনি অভাবমুক্ত, প্রশংসিত। বাগাভী আমাদের আয়াতের আলোচনা শুরুই করেন এই লাইনটি উদ্ধৃত করে, তারপর আসেন গাছ আর সমুদ্রের কথায়।"
          },
          {
            "en": "Al-Qurtubi names the link: having argued against the idolaters with what He argued, Allah made clear that the meanings of His speech do not run out and have no end. Al-Qaffal, whom he quotes, ties the verse to the favours of 31:20, all that is in the heavens and earth made subject and blessings poured out: trees as pens and seas as ink would not finish writing the wonders of His making. On the far side, 31:28 says your creation and resurrection are only as a single soul's, which Ibn Kathir's English abridgment reads as all of it being easy for Him.",
            "bn": "যোগসূত্রটা কুরতুবী স্পষ্ট করে বলেন: মুশরিকদের বিরুদ্ধে যুক্তি দেওয়ার পর আল্লাহ জানিয়ে দিলেন, তাঁর কালামের অর্থ ফুরায় না, তার কোনো শেষ নেই। তিনি কাফফালের কথাও আনেন, যিনি আয়াতটিকে ৩১:২০ আয়াতের নিয়ামতগুলোর সঙ্গে জোড়েন। সেখানে আকাশ ও পৃথিবীর সবকিছু মানুষের অধীন করে দেওয়া আর নিয়ামত ঢেলে দেওয়ার কথা আছে। কাফফালের মতে গাছ কলম আর সমুদ্র কালি হলেও আল্লাহর সৃষ্টির বিস্ময় লিখে শেষ করা যেত না। অন্য পাশে আছে ৩১:২৮: তোমাদের সৃষ্টি ও পুনরুত্থান একটি প্রাণের মতোই। ইবন কাসীরের ইংরেজি সংক্ষেপ এর অর্থ করে, এ সবই তাঁর জন্য সহজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Tree Pared to a Pen",
          "bn": "প্রতিটি গাছ কলম হলে"
        },
        "p": [
          {
            "en": "Wa law annama fi-l-ardi min shajaratin aqlamun wa-l-bahru yamudduhu min ba'dihi sab'atu abhurin ma nafidat kalimatu-llah: and if whatever trees are on the earth were pens, and the sea, replenished after it by seven seas, the words of Allah would not run out. At-Tabari glosses the first clause as all the trees of the earth pared into pens. Wa-l-bahru yamudduhu he paraphrases as and the sea has a supply, using midad, a word that also means ink, and he notes that the pronoun in yamudduhu refers back to the sea.",
            "bn": "ওয়া লাও আন্নামা ফিল আরদি মিন শাজারাতিন আকলামুন ওয়াল বাহরু ইয়ামুদ্দুহু মিন বা'দিহী সাব'আতু আবহুরিন মা নাফিদাত কালিমাতুল্লাহ: পৃথিবীর সব গাছ যদি কলম হতো, আর সমুদ্র, যার পেছনে আরও সাতটি সমুদ্র এসে তাকে ভরিয়ে দিত, তবু আল্লাহর কালিমা শেষ হতো না। তাবারী প্রথম অংশের ব্যাখ্যা দেন এভাবে: পৃথিবীর সব গাছ কেটে-ছেঁটে কলম বানানো হলো। 'ওয়াল বাহরু ইয়ামুদ্দুহু'-র অর্থ তিনি বলেন: আর সমুদ্রের জন্য রয়েছে জোগান। এখানে তাঁর ব্যবহার করা শব্দটি 'মিদাদ', যার আরেক অর্থ কালি। তিনি আরও জানান, ইয়ামুদ্দুহু-র সর্বনামটি সমুদ্রের দিকেই ফেরে।"
          },
          {
            "en": "He then points to a clause the verse leaves out because the plain sense supplies it: and the speech of Allah were written with those pens and that ink, the pens would break, the ink would run dry, and the words of Allah would not run out. Al-Baghawi calls this ikhtisar, compression, and supplies much the same clause; yamudduhu, he adds, means it adds to it and pours into it, and min ba'dihi means behind it. Ink and writing are never named in the verse, yet every commentator fetched here reads both into it, the Muyassar and as-Sa'di included.",
            "bn": "এরপর তিনি একটি উহ্য বাক্যের কথা বলেন। আয়াতের বাহ্যিক অর্থই সেটি বুঝিয়ে দেয়, তাই তা উল্লেখের দরকার পড়েনি: ওই কলম আর ওই কালি দিয়ে আল্লাহর কালাম লেখা হলে কলমগুলো ভেঙে যেত, কালি ফুরিয়ে যেত, কিন্তু আল্লাহর কালিমা ফুরাত না। বাগাভী একে বলেন ইখতিসার, অর্থাৎ সংক্ষেপ, আর প্রায় একই বাক্য জুড়ে দেন। তাঁর মতে ইয়ামুদ্দুহু মানে তাতে যোগ করে, তাতে ঢেলে দেয়; আর মিন বা'দিহী মানে তার পেছনে। কালি বা লেখার কথা আয়াতে কোথাও নেই, তবু এখানে আনা প্রত্যেক তাফসীরকার দুটোই পড়েছেন, মুয়াসসার আর সা'দীও।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Voice the Sea",
          "bn": "সমুদ্র পড়ার দুই রীতি"
        },
        "p": [
          {
            "en": "The readers did not voice wa-l-bahr alike, and three of the commentators record it. At-Tabari says the general body of the readers of Madinah and Kufa read wa-l-bahru, in the nominative, as the start of a new clause, while the readers of Basra read wa-l-bahra, in the accusative, joining it to ma in the verse's opening words: and if what is on the earth, and the sea. Al-Baghawi names Abu Amr and Ya'qub for the accusative, and al-Qurtubi names Abu Amr and Ibn Abi Ishaq.",
            "bn": "ওয়াল বাহর শব্দটির শেষ স্বর সব কারী একভাবে পড়েননি, আর তিনজন তাফসীরকার তা লিখে রেখেছেন। তাবারী জানান, মদীনা ও কূফার অধিকাংশ কারী পড়েছেন 'ওয়াল বাহরু', পেশ দিয়ে, নতুন বাক্যের শুরু হিসেবে। বসরার কারীরা পড়েছেন 'ওয়াল বাহরা', যবর দিয়ে, আয়াতের শুরুর 'মা' শব্দের সঙ্গে জুড়ে: পৃথিবীতে যা আছে, এবং সমুদ্র। যবরের পাঠটি বাগাভী দেন আবু আমর ও ইয়াকুবের নামে, আর কুরতুবী দেন আবু আমর ও ইবন আবী ইসহাকের নামে।"
          },
          {
            "en": "At-Tabari settles nothing between them: whichever of the two a reader reads, he says, is correct in my view. Al-Qurtubi gives the grammar of the majority reading as Sibawayh construed it, a clause of state, as if to say: and the sea, this being its condition. He also records that Ibn Hurmuz and al-Hasan read yumidduhu, from amadda. One group, he reports, held the two verbs equal in meaning; another said madda is a thing fed by its own kind, as the Nile feeds a canal, while amadda is supplying it with what is not of it.",
            "bn": "তাবারী দুটির কোনোটিকে খাটো করেন না। তাঁর ভাষায়, কারী যেটিই পড়ুন, আমার মতে ঠিকই পড়েছেন। অধিকাংশের পাঠের ব্যাকরণ কুরতুবী দেন সীবাওয়াইহের বিশ্লেষণ অনুযায়ী: এটি অবস্থাবাচক বাক্য, যেন বলা হচ্ছে, আর সমুদ্রের অবস্থা এই। তিনি আরও জানান, ইবন হুরমুয ও হাসান পড়েছেন 'ইয়ুমিদ্দুহু', আমাদ্দা ক্রিয়া থেকে। একদলের মতে দুই ক্রিয়ার অর্থ একই। আরেক দল বলেন, মাদ্দা মানে একই জাতের জিনিস দিয়ে বাড়ানো, যেমন নীলনদ খালকে ভরায়; আর আমাদ্দা মানে এমন জিনিস দিয়ে জোগান দেওয়া, যা তার জাতের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Without a Ceiling",
          "bn": "সাতের পরেও সীমা নেই"
        },
        "p": [
          {
            "en": "Why seven? Ibn Kathir says the number is mentioned by way of emphasis, with no restriction intended, and not because seven seas exist surrounding the world, as some say who took it from the reports of the Israelites, which are neither believed nor denied. So a literal count has its holders as he reports them, and he rejects it. He then reads 18:109, where a like sea is brought as supply: bi-mithlihi, he says, means not one more but its like, then its like, then its like, because the signs and words of Allah have no limit.",
            "bn": "সংখ্যাটা সাত কেন? ইবন কাসীরের জবাব: সাতের উল্লেখ জোর দেওয়ার জন্য, সীমা টানার জন্য নয়। এমনও নয় যে পৃথিবীকে ঘিরে সত্যিই সাতটি সমুদ্র আছে, যেমনটা কেউ কেউ বলেন। তাঁর মতে এ কথা তারা নিয়েছে ইসরাঈলী বর্ণনা থেকে, যা সত্যও বলা যায় না, মিথ্যাও না। অর্থাৎ আক্ষরিক গণনার পক্ষেও লোক ছিল, ইবন কাসীর তা জানিয়ে নাকচ করেন। এরপর তিনি ১৮:১০৯ পাশে রাখেন, যেখানে সমুদ্রের মতো আরেকটি সমুদ্র জোগান হিসেবে আনার কথা আছে। তাঁর ব্যাখ্যায় 'বিমিসলিহী' মানে কেবল আরও একটি নয়; তার মতো, আবার তার মতো, আবার তার মতো। কারণ আল্লাহর নিদর্শন ও কালিমার কোনো সীমা নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an keeps the same line: seven is part of the example and sets no limit, for seas added one after another, seven or seven thousand, stay finite, while the words of Allah do not. As-Sa'di guards against hearing empty hyperbole. This is not an exaggeration with no reality behind it, he writes; created trees and seas, however multiplied, could still run out, while His speech cannot. Al-Qurtubi, after quoting Abu Ali, explains that the finite is used because it is the utmost abundance people know, not because the words would run out with more.",
            "bn": "মাআরিফুল কুরআনও একই কথা বলে: সাত উদাহরণেরই অংশ, এতে কোনো সীমা বোঝানো হয়নি। একের পর এক সমুদ্র যোগ হোক, সাতটি কিংবা সাত হাজার, সেগুলো সসীমই থাকবে, অথচ আল্লাহর কালিমা অসীম। সা'দী সাবধান করেন, কেউ যেন একে ফাঁকা অতিশয়োক্তি না ভাবে। তাঁর ভাষায়, এটি বাস্তবতাহীন অতিরঞ্জন নয়। গাছ আর সমুদ্র যত গুণই বাড়ুক, সৃষ্ট বলে সেগুলোর শেষ কল্পনা করা যায়, কিন্তু তাঁর কালামের শেষ কল্পনা করা যায় না। কুরতুবী আবু আলীর কথা উদ্ধৃত করে নিজে ব্যাখ্যা দেন: সসীম জিনিস দিয়ে বোঝানো হয়েছে, কারণ মানুষের চেনা প্রাচুর্যের শেষ সীমা এটুকুই। এর বেশি কলম আর সমুদ্র পেলে কালিমা ফুরিয়ে যেত, ব্যাপারটা মোটেও তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge, Works, or Speech",
          "bn": "জ্ঞান, সৃষ্টি, না কালাম"
        },
        "p": [
          {
            "en": "What are the kalimat that never run out? The commentators fetched here give three readings, and they do not collapse into one. The first is His knowledge and wisdom. Qatada, in at-Tabari and Ibn Kathir, says the wonders of my Lord, His wisdom, His creation and His knowledge would not run out. Ma'arif al-Qur'an, citing Ruh al-Ma'ani and al-Mazhari, glosses the words as His knowledge and wisdom. Abu Ja'far an-Nahhas, in al-Qurtubi, says they mean knowledge and the realities of things, all He knew before creating it, down to each leaf on a tree.",
            "bn": "কোন সেই কালিমা, যা কখনো ফুরায় না? এখানে আনা তাফসীরগুলোতে তিনটি পাঠ পাওয়া যায়, আর সেগুলো মিশে একটি মত হয়ে যায় না। প্রথম পাঠে কালিমা মানে তাঁর জ্ঞান ও হিকমত। তাবারী ও ইবন কাসীরে কাতাদার কথা আছে: আমার রবের বিস্ময়কর কাজ, তাঁর হিকমত, তাঁর সৃষ্টি আর তাঁর জ্ঞান ফুরাত না। মাআরিফুল কুরআন রূহুল মাআনী ও মাযহারীর বরাতে কালিমার অর্থ করে তাঁর জ্ঞান ও হিকমত। কুরতুবীতে আবু জা'ফর নাহহাস বলেন, এর মানে জ্ঞান আর বস্তুর প্রকৃত রূপ। সৃষ্টির আগেই তিনি যা জানতেন, গাছের প্রতিটি পাতা পর্যন্ত, সবই এর ভেতরে।"
          },
          {
            "en": "The second turns the words toward His works. Al-Qaffal, in al-Qurtubi, takes them as the wonders of Allah's making that point to His power and oneness, and Abu Ali as what lies within His power and has not yet come into being. Al-Qurtubi calls an-Nahhas's explanation the meaning of al-Qaffal's view, and a good view. He also quotes al-Qushayri's objection: this refers the words to things decreed, whereas whatever existence has enclosed and counted must come to an end, and only the eternal truly has none.",
            "bn": "দ্বিতীয় পাঠে কালিমা মানে তাঁর সৃষ্টিকর্ম। কুরতুবীতে কাফফাল একে ধরেন আল্লাহর সৃষ্টির সেই বিস্ময় হিসেবে, যা তাঁর কুদরত ও একত্বের প্রমাণ দেয়। আবু আলী ধরেন তাঁর ক্ষমতার আওতায় থাকা সেসব জিনিস, যা এখনো অস্তিত্বে আসেনি। কুরতুবী বলেন, নাহহাসের ব্যাখ্যা আসলে কাফফালের কথারই মর্ম, আর মতটি সুন্দর। তবে তিনি কুশাইরীর আপত্তিও উদ্ধৃত করেন: এতে কালিমাকে নির্ধারিত বস্তুর দিকে ফিরিয়ে দেওয়া হয়, অথচ যা অস্তিত্বে এসে গণনার মধ্যে পড়েছে, তার শেষ থাকতেই হবে। যা চিরন্তন, সত্যিকার অর্থে কেবল তারই শেষ নেই।"
          },
          {
            "en": "The third takes the words as His speech itself. Al-Qushayri holds it more fitting to read the verse of the eternal speech, and al-Qurtubi says the occasion of revelation points that way. Al-Hasan al-Basri, in at-Tabari and Ibn Kathir, pictures Allah saying, of My command is such, and of My command is such, until the seas ran dry and the pens broke. The Muyassar glosses the words as His knowledge and wisdom and what He revealed to His angels and messengers, and says the verse affirms the attribute of speech for Allah in reality, as befits His majesty and perfection.",
            "bn": "তৃতীয় পাঠে কালিমা মানে তাঁর কালাম নিজেই। কুশাইরীর মতে আয়াতটিকে চিরন্তন কালামের অর্থে নেওয়াই বেশি সংগত, আর কুরতুবী বলেন, আয়াত নাযিলের প্রেক্ষাপটও সেদিকেই ইঙ্গিত করে। তাবারী ও ইবন কাসীরে হাসান বসরী একটি ছবি আঁকেন: আল্লাহ যদি বলতে থাকেন, আমার নির্দেশে এই আছে, আমার নির্দেশে ওই আছে, তবে সমুদ্রের পানি শেষ হয়ে যেত, কলম ভেঙে যেত। মুয়াসসার কালিমার অর্থ করে তাঁর জ্ঞান ও হিকমত, আর ফেরেশতা ও রাসূলদের কাছে তিনি যা ওহী করেছেন। মুয়াসসার আরও বলে, আয়াতটি আল্লাহর জন্য কালাম সিফাতকে প্রকৃত অর্থে সাব্যস্ত করে, যেমনটি তাঁর মহিমা ও পূর্ণতার উপযুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise Only He Can Give",
          "bn": "যে প্রশংসা কেবল তাঁর সাধ্যে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens his comment with words of the Prophet ﷺ. Allah tells here, he writes, of His greatness, His beautiful names and His perfect words, which no one encompasses and whose essence and number no human grasps, as the master of mankind said: I cannot count Your praise; You are as You have praised Yourself. As-Sa'di quotes nearly the same words. The narration is not an occasion of revelation for this verse; the two commentators cite it to show what the verse means. Muslim records it in his Sahih (486).",
            "bn": "ইবন কাসীর আয়াতের আলোচনা শুরু করেন নবী ﷺ-এর একটি কথা দিয়ে। তিনি লেখেন, আল্লাহ এখানে তাঁর মহত্ত্ব, তাঁর সুন্দর নামসমূহ আর তাঁর পূর্ণাঙ্গ কালিমার সংবাদ দিচ্ছেন। কেউ সেগুলোকে বেষ্টন করতে পারে না, কোনো মানুষ সেগুলোর স্বরূপ জানে না, গুনেও শেষ করতে পারে না। যেমন মানবজাতির নেতা বলেছেন: আমি তোমার প্রশংসা গুনে শেষ করতে পারি না, তুমি তেমনই, যেমন তুমি নিজের প্রশংসা করেছ। সা'দীও প্রায় একই কথা আনেন। এটি এ আয়াতের শানে নুযূল নয়; দুই তাফসীরকার আয়াতের মর্ম বোঝাতে এটি উদ্ধৃত করেন। মুসলিম তাঁর সহীহ গ্রন্থে (৪৮৬) বর্ণনাটি এনেছেন।"
          },
          {
            "en": "Here is Muslim's report whole, in its English rendering: 'A'isha (RA) reported: One night I missed Allah's Messenger ﷺ from the bed, and when I sought him my hand touched the soles of his feet while he was in the state of prostration; they were raised and he was saying: O Allah, I seek refuge in Your pleasure from Your anger, and in Your forgiveness from Your punishment, and I seek refuge in You from You. I cannot reckon Your praise. You are as You have lauded Yourself.",
            "bn": "মুসলিমের পুরো বর্ণনাটি এই: আয়েশা (রাঃ) বলেন, একটা রাতের কথা: আমি আল্লাহর রাসূল ﷺ-কে বিছানায় পেলাম না। খুঁজতে গিয়ে আমার হাত তাঁর পায়ের তলায় গিয়ে ঠেকল। তিনি তখন সিজদায়, পা দুটি খাড়া করা, আর তিনি বলছিলেন: হে আল্লাহ, আমি তোমার অসন্তোষ থেকে তোমার সন্তুষ্টির আশ্রয় চাই, তোমার শাস্তি থেকে তোমার ক্ষমার আশ্রয় চাই, আর তোমার কাছ থেকে তোমারই আশ্রয় চাই। আমি তোমার প্রশংসা গুনে শেষ করতে পারি না। তুমি তেমনই, যেমন তুমি নিজের প্রশংসা করেছ।"
          },
          {
            "en": "Ar-Rabi' ibn Anas, in Ibn Kathir, says the knowledge of all servants beside the knowledge of Allah is like a drop beside all the seas. The words of Allah remain, he says, with nothing to exhaust them, because no one can measure Him or praise Him as is fitting until He is the one who praises Himself: our Lord is as He says, and above what we say. As-Sa'di draws a working rule from the same point: what cannot be grasped in full is not left in full.",
            "bn": "ইবন কাসীরে রাবী' ইবন আনাস বলেন, আল্লাহর জ্ঞানের তুলনায় সব বান্দার জ্ঞান যেন সব সমুদ্রের তুলনায় এক ফোঁটা পানি। তাঁর কথায়, আল্লাহর কালিমা টিকে থাকে, কিছুই তা নিঃশেষ করতে পারে না। কারণ কেউ তাঁর যথাযথ কদর করতে পারে না, তাঁর উপযুক্ত প্রশংসাও করতে পারে না; সে প্রশংসা কেবল তিনিই নিজের জন্য করতে পারেন। আমাদের রব তেমনই, যেমন তিনি বলেন, আর আমরা যা বলি তার ঊর্ধ্বে। সা'দী এখান থেকে কাজের একটি নিয়ম বের করেন: যা পুরোটা ধরা যায় না, তা পুরোটা ছেড়েও দেওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question About the Torah",
          "bn": "তাওরাত নিয়ে এক প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir, al-Baghawi and Ma'arif al-Qur'an report an occasion for the verse, the first two from Ibn Abbas (RA) through Ibn Ishaq. Rabbis of the Jews in Madinah asked the Prophet ﷺ whether 17:85, you have been given of knowledge only a little, meant them or his own people. He said: both. They said: do you not recite that we were given the Torah, with an explanation of everything in it? He replied, in at-Tabari's wording: in the knowledge of Allah it is little, and you have of it what suffices you.",
            "bn": "তাবারী, ইবন কাসীর, বাগাভী ও মাআরিফুল কুরআন আয়াতটির একটি শানে নুযূল বর্ণনা করেন; প্রথম দুজন ইবন ইসহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে। মদীনায় ইহুদি পণ্ডিতেরা নবী ﷺ-কে জিজ্ঞেস করল, ১৭:৮৫ আয়াতে যে বলা হয়েছে, তোমাদের জ্ঞান দেওয়া হয়েছে সামান্যই, তাতে কি তাদের বোঝানো হয়েছে, না তাঁর নিজের কওমকে? তিনি বললেন: দুই দলকেই। তারা বলল: আপনি কি তিলাওয়াত করেন না যে আমাদের তাওরাত দেওয়া হয়েছে, যাতে সবকিছুর বিবরণ আছে? তাবারীর শব্দে তাঁর জবাব: আল্লাহর জ্ঞানের তুলনায় তা সামান্য, আর তোমাদের কাছে তার যতটুকু আছে, তা তোমাদের জন্য যথেষ্ট।"
          },
          {
            "en": "Both open it with a note of reserve, at-Tabari with it is mentioned and Ibn Kathir with it has been narrated, and at-Tabari's chain names its link to Sa'id ibn Jubayr only as a man from Makkah. Ikrima, in at-Tabari, has them call the Torah the wisdom, citing 2:269. Others name the Makkans: Qatada says the idolaters claimed this speech would soon run out, and as-Suddi, in al-Qurtubi, that Quraysh said: how much Muhammad talks! These are the commentators' reports, and the article on 18:109 carries a close version of the rabbis' exchange.",
            "bn": "দুজনেই বর্ণনাটি শুরু করেন খানিকটা সংযমের সঙ্গে। তাবারী বলেন 'উল্লেখ করা হয়', ইবন কাসীর বলেন 'বর্ণিত হয়েছে'। তাবারীর সনদে সাঈদ ইবন জুবাইরের আগের বর্ণনাকারীর নাম নেই, শুধু বলা আছে মক্কার এক লোক। তাবারীতে ইকরিমার বর্ণনায় তারা তাওরাতকেই হিকমত বলে, আর দলিল আনে ২:২৬৯ আয়াত থেকে। কেউ কেউ আবার মক্কাবাসীদের কথা বলেন। কাতাদা বলেন, মুশরিকরা দাবি করেছিল এই কালাম শিগগিরই ফুরিয়ে যাবে। কুরতুবীতে সুদ্দী বলেন, কুরাইশ বলেছিল: মুহাম্মাদ কত কথাই না বলে! এগুলো তাফসীরকারদের বর্ণনা। ১৮:১০৯ আয়াতের প্রবন্ধে ইহুদি পণ্ডিতদের এই কথোপকথনের কাছাকাছি একটি রূপ আছে।"
          },
          {
            "en": "The reports pull the verse's place in two directions. Ibn Kathir notes that the rabbis' report would make the verse Madinan, while the well-known view is that it is Makkan, and Allah knows best. Al-Qurtubi calls it Madinan. Al-Baghawi says it is Madinan on Ata ibn Yasar's account and Makkan on others', who held that the Jews told a Quraysh delegation to put the question while the Prophet ﷺ was still in Makkah. Plainly, the verse describes what the text describes, and it licenses nothing against any living person or community.",
            "bn": "এসব বর্ণনা আয়াতের অবস্থানকে দুই দিকে টানে। ইবন কাসীর বলেন, ইহুদি পণ্ডিতদের ঘটনা ধরলে আয়াতটি মাদানী হয়, অথচ প্রসিদ্ধ মত হলো এটি মক্কী; আল্লাহই ভালো জানেন। কুরতুবী একে মাদানী বলেন। বাগাভী বলেন, আতা ইবন ইয়াসারের মতে এটি মাদানী, অন্যদের মতে মক্কী। তাঁদের ব্যাখ্যা, নবী ﷺ তখনো মক্কায়, আর ইহুদিরা কুরাইশের একটি প্রতিনিধিদলকে প্রশ্নটি তুলতে বলেছিল। কথাটা সোজাসুজি বলা দরকার: আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠ বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Much, and Yet Little",
          "bn": "অনেক, তবু সামান্য"
        },
        "p": [
          {
            "en": "The verse closes inna-llaha 'azizun hakim: Allah is Exalted in Might and Wise. At-Tabari reads 'aziz as mighty in His vengeance on whoever associates others with Him, and hakim as wise in managing His creation, and the Muyassar repeats both glosses. Ibn Kathir gives 'aziz a wider sweep: He has overpowered everything, so nothing hinders what He wills and no one reverses His judgment. As-Sa'di adds that all might is His, so that whatever strength exists in the world above or below is from Him, and that wisdom is both how He began creation and its aim.",
            "bn": "আয়াত শেষ হয় 'ইন্নাল্লাহা আযীযুন হাকীম' দিয়ে: নিশ্চয়ই আল্লাহ মহাপরাক্রমশালী, প্রজ্ঞাময়। তাবারীর ব্যাখ্যায় আযীয মানে, যে তাঁর সঙ্গে শরীক করে, তার থেকে প্রতিশোধ নিতে তিনি পরাক্রমশালী। আর হাকীম মানে সৃষ্টিজগৎ পরিচালনায় প্রজ্ঞাময়। মুয়াসসারও এ দুটি ব্যাখ্যাই দেয়। ইবন কাসীর আযীযকে আরও বিস্তৃত করেন: তিনি সবকিছুকে পরাভূত করেছেন, তাই তাঁর ইচ্ছাকে কেউ ঠেকাতে পারে না, তাঁর ফয়সালা কেউ উল্টাতে পারে না। সা'দী যোগ করেন, সমস্ত ইজ্জত তাঁরই; ঊর্ধ্ব ও নিম্নজগতে যত শক্তি আছে, সবই তাঁর কাছ থেকে। আর হিকমত দিয়েই তিনি সৃষ্টির সূচনা করেছেন, হিকমতই তার লক্ষ্য।"
          },
          {
            "en": "For a reader, the rabbis' exchange carries the lesson, in the sentence on which Ikrima's report closes in at-Tabari: whatever knowledge you were given, by which Allah saved you from the Fire and brought you into the Garden, is much and good, and in the knowledge of Allah it is little. Both halves hold at once. What a person knows can be enough to act on; al-Baghawi's wording of the reply is that Allah has given you what will benefit you if you act on it. It is never enough to stop learning.",
            "bn": "পাঠকের জন্য শিক্ষাটা আছে ইহুদি পণ্ডিতদের সেই কথোপকথনেই। তাবারীতে ইকরিমার বর্ণনা শেষ হয় এই বাক্যে: তোমাদের যে জ্ঞান দেওয়া হয়েছে, যা দিয়ে আল্লাহ তোমাদের জাহান্নাম থেকে বাঁচিয়েছেন আর জান্নাতে প্রবেশ করিয়েছেন, তা অনেক এবং উত্তম; আর আল্লাহর জ্ঞানের তুলনায় তা সামান্য। দুটো কথাই একসঙ্গে সত্য। মানুষ যা জানে, আমলের জন্য তা যথেষ্ট হতে পারে। বাগাভীর শব্দে জবাবটি ছিল: আল্লাহ তোমাদের এমন কিছু দিয়েছেন, যার উপর আমল করলে তোমরা উপকৃত হবে। কিন্তু শেখা থামিয়ে দেওয়ার জন্য তা কখনো যথেষ্ট নয়।"
          }
        ]
      }
    ]
  },
  "31:29": {
    "sections": [
      {
        "h": {
          "en": "A Proof Within Plain Sight",
          "bn": "চোখের সামনেই প্রমাণ"
        },
        "p": [
          {
            "en": "Alam tara anna Allaha yuliju al-layla fi al-nahar: do you not see that Allah merges the night into the day? The verses before it answer the Makkans from their own mouths. In 31:25 they concede that Allah created the heavens and the earth; in 31:28 creating and raising all people is to Him as a single soul. Now the argument turns to what anyone can watch from a doorway: night and day, sun and moon.",
            "bn": "আলাম তারা আন্নাল্লাহা ইউলিজুল লাইলা ফিন নাহার: তুমি কি দেখ না যে আল্লাহ রাতকে দিনে প্রবেশ করান? এর আগের আয়াতগুলো মক্কার লোকদের জবাব দিচ্ছিল তাদের নিজেদের কথা দিয়েই। ৩১:২৫ আয়াতে তারা মেনে নেয়, আসমান ও জমিন আল্লাহই সৃষ্টি করেছেন। ৩১:২৮ আয়াতে সব মানুষকে সৃষ্টি করা আর আবার জীবিত করা তাঁর কাছে একজন মানুষের মতোই। এবার যুক্তি ফেরে এমন জিনিসের দিকে, যা যে কেউ ঘরের দরজায় দাঁড়িয়ে দেখতে পারে: রাত আর দিন, সূর্য আর চাঁদ।"
          },
          {
            "en": "At-Tabari glosses the opening as: do you not see, O Muhammad, with your eye. The proof is not a report to be taken on trust but a thing in view. The speech comes out addressed to the Messenger of Allah ﷺ, while those meant by it are the mushrikun. Through the merging of night and day, Allah points to where His proof stands against whoever was ignorant of His greatness and joined others with Him in worship.",
            "bn": "তাবারী শুরুর কথাটার ব্যাখ্যা দেন এভাবে: হে মুহাম্মাদ, তুমি কি নিজের চোখে দেখ না? প্রমাণটা তাহলে শুনে মেনে নেওয়ার মতো কোনো খবর নয়, চোখের সামনে থাকা একটা জিনিস। বাহ্যত সম্বোধন আল্লাহর রাসূল ﷺ-কে, কিন্তু উদ্দেশ্য মুশরিকরা। রাত-দিনের এই প্রবেশ দেখিয়ে আল্লাহ ইঙ্গিত করছেন তাঁর প্রমাণ কোথায় দাঁড়িয়ে আছে। সে প্রমাণ তাদের বিরুদ্ধে, যারা তাঁর মহত্ত্ব চিনল না আর ইবাদতে তাঁর সঙ্গে অন্যকে শরিক করল।"
          },
          {
            "en": "His evidence is the very next verse, 31:30: that is because Allah is the Truth, and what they call upon besides Him is falsehood. So this is no nature passage dropped into Luqman's surah. It is a sight laid before the eye so that a conclusion can be drawn from it in the next breath. Even the verse's closing sentence, about what people do, belongs to that argument.",
            "bn": "এই ব্যাখ্যার পক্ষে তাঁর দলিল ঠিক পরের আয়াত, ৩১:৩০: এটা এজন্য যে আল্লাহই সত্য, আর তাঁকে ছেড়ে তারা যাকে ডাকে তা মিথ্যা। তাই সূরা লুকমানের মাঝে এটা প্রকৃতির বর্ণনা নিয়ে আলাদা কোনো টুকরো নয়। চোখের সামনে একটা দৃশ্য রাখা হলো, যাতে পরের আয়াতেই তা থেকে সিদ্ধান্ত টানা যায়। আয়াতের শেষ বাক্যটি, মানুষের আমল নিয়ে যে কথা, সেটাও এই যুক্তিরই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Hours Taken and Given Back",
          "bn": "ঘণ্টা নেওয়া, ঘণ্টা ফেরত"
        },
        "p": [
          {
            "en": "At-Tabari gives the meaning in hours. Yuliju al-layla fi al-nahar: He adds to the hours of the day what He takes from the hours of the night. Wa-yuliju al-nahara fi al-layl: He adds to the hours of the night what was taken from the day. He supports this with Qatada, by his chain through Bishr, Yazid and Sa'id: the night's decrease in the day's increase, and the day's decrease in the night's increase.",
            "bn": "তাবারী অর্থটা বলেন ঘণ্টার হিসাবে। ইউলিজুল লাইলা ফিন নাহার: রাতের ঘণ্টা থেকে যা কমে, তা তিনি দিনের ঘণ্টায় যোগ করেন। ওয়া ইউলিজুন নাহারা ফিল লাইল: দিনের ঘণ্টা থেকে যা কমেছিল, তা তিনি রাতের ঘণ্টায় যোগ করেন। এর সমর্থনে তিনি আনেন কাতাদার কথা, বিশর, ইয়াযীদ ও সাঈদের সূত্রে: রাতের কমতি দিনের বাড়তিতে, আর দিনের কমতি রাতের বাড়তিতে।"
          },
          {
            "en": "Ibn Kathir reads it the same way and ties it to the seasons. Allah takes from the night into the day, so that one grows long and the other short. This, he says, is the summer, when the day lengthens to its furthest. Then the day begins to shorten quickly, the night grows long, and that is the winter. The Muyassar puts it plainly: He takes from the hours of the night so that the day is long and the night short, and the reverse.",
            "bn": "ইবন কাসীরও একই অর্থ নেন, আর একে মৌসুমের সঙ্গে মিলিয়ে দেন। আল্লাহ রাত থেকে নিয়ে দিনে দেন, ফলে একটা লম্বা হয়, অন্যটা ছোট। তাঁর কথায়, এটাই গ্রীষ্মকাল, যখন দিন বাড়তে বাড়তে শেষ সীমায় পৌঁছায়। তারপর দিন দ্রুত কমতে থাকে, রাত লম্বা হয়, আর সেটাই শীতকাল। মুয়াসসার পুরো কথাটা সরল ভাষায় বলে: তিনি রাতের ঘণ্টা থেকে নেন, ফলে দিন লম্বা হয় আর রাত ছোট হয়। আবার উল্টোটাও করেন।"
          },
          {
            "en": "On this reading the verse is not first about dusk and dawn but about a slow exchange across the year, hours lent in summer and returned in winter, so gradually that nobody sees it happen and everybody notices it has happened. The question do you not see fits that well. No one watches the evenings draw in, yet within weeks no one can miss that they have.",
            "bn": "এই ব্যাখ্যায় আয়াতের মূল কথা সন্ধ্যা আর ভোর নয়। মূল কথা সারা বছর ধরে চলা ধীর এক লেনদেন। গ্রীষ্মে কিছু ঘণ্টা ধার যায়, শীতে ফেরত আসে। এত ধীরে যে ঘটতে কেউ দেখে না, অথচ ঘটে গেছে তা সবাই টের পায়। তুমি কি দেখ না, প্রশ্নটা এর সঙ্গে খুব মানায়। সন্ধ্যা একটু একটু করে এগিয়ে আসা কেউ বসে দেখে না, কিন্তু কয়েক সপ্তাহ পরে তা আর কারও চোখ এড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Enters, the Other Departs",
          "bn": "একটি ঢোকে, অন্যটি সরে"
        },
        "p": [
          {
            "en": "As-Sa'di starts from what the verse shows about its Agent: that He alone disposes and governs, and how wide that governing is. He glosses ilaj, the merging, as idkhal, making one of the two enter upon the other, and adds the consequence in a short clause: when one of them enters, the other goes. Night and day never share the sky. Each arrives only by the other's leaving, and neither has a say in when that is.",
            "bn": "সা'দী শুরু করেন আয়াতটি তার কর্তা সম্পর্কে যা দেখায় তা দিয়ে: একমাত্র তিনিই সব কিছু চালান ও পরিচালনা করেন, আর তাঁর এই পরিচালনা কত বিস্তৃত। তিনি ঈলাজ, অর্থাৎ প্রবেশ করানো, শব্দের ব্যাখ্যা দেন ইদখাল দিয়ে: দুটির একটিকে অন্যটির উপর ঢুকিয়ে দেওয়া। সঙ্গে ছোট্ট এক বাক্যে এর ফলও বলে দেন: একটি ঢুকলে অন্যটি চলে যায়। রাত আর দিন কখনো একসঙ্গে আকাশ ভাগ করে না। একটা আসে কেবল অন্যটা সরে গেলে, আর কখন সরবে, সে সিদ্ধান্ত কারোরই নয়।"
          },
          {
            "en": "Al-Qurtubi does not explain the phrase here; he refers the reader back to al-Hajj and Al 'Imran. Under 3:27 he gives the meaning from Ibn 'Abbas, Mujahid, al-Hasan, Qatada and as-Suddi: He makes what is lessened from one enter into the other, until the day reaches fifteen hours, its longest, and the night nine, its shortest. He adds that the words can also carry the succession of night and day, as though the passing of one were its entering into the other.",
            "bn": "কুরতুবী এখানে কথাটার ব্যাখ্যা দেন না, পাঠককে ফিরিয়ে দেন সূরা হাজ্জ আর আলে ইমরানে। ৩:২৭ আয়াতের আলোচনায় তিনি ইবন আব্বাস, মুজাহিদ, হাসান, কাতাদা ও সুদ্দী থেকে অর্থ আনেন: একটি থেকে যা কমে, তা তিনি অন্যটিতে ঢুকিয়ে দেন। এভাবে দিন পৌঁছায় ১৫ ঘণ্টায়, যা তার সবচেয়ে লম্বা রূপ, আর রাত ৯ ঘণ্টায়, যা তার সবচেয়ে ছোট। তিনি আরও বলেন, শব্দগুলো রাত-দিনের পালাক্রমে আসাকেও ধারণ করতে পারে, যেন একটির চলে যাওয়াই অন্যটির ভেতরে ঢুকে পড়া।"
          },
          {
            "en": "So the commentators hold two pictures that do not compete: the yearly trade of hours, which most of them name, and the daily handover, which al-Qurtubi allows and as-Sa'di's clause fits. Under 22:61, where the same words follow a promise of help to the wronged, al-Qurtubi draws the lesson for that setting: whoever is able to do this is able to help His servant. The merging is the same; each surah points it at a different need.",
            "bn": "তাহলে তাফসীরকারদের হাতে দুটি ছবি, যারা একে অন্যের প্রতিদ্বন্দ্বী নয়। একটি বছরজুড়ে ঘণ্টার লেনদেন, যার কথা তাঁদের বেশির ভাগ বলেন। অন্যটি রোজকার হাতবদল, যার সুযোগ কুরতুবী রাখেন আর সা'দীর বাক্যটিও যার সঙ্গে মেলে। ২২:৬১ আয়াতে একই কথা এসেছে মজলুমকে সাহায্যের প্রতিশ্রুতির পরে। সেখানে কুরতুবী সেই প্রসঙ্গের শিক্ষাটা টানেন: যিনি এটা করতে পারেন, তিনি তাঁর বান্দাকে সাহায্যও করতে পারেন। প্রবেশ করানোর কাজটা একই, শুধু প্রতিটি সূরা তাকে ভিন্ন এক প্রয়োজনের দিকে ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamps Set to Serve",
          "bn": "কাজে লাগানো দুই বাতি"
        },
        "p": [
          {
            "en": "Wa-sakhkhara al-shamsa wa-al-qamar: and He has subjected the sun and the moon. At-Tabari names the purpose straight away: He subjected them for the welfare and the benefit of His creation. The Muyassar addresses the reader directly: He made the sun and the moon subservient to you. Al-Qurtubi says how: He made them submit by rising and setting, as a measuring-out of appointed times and a completing of benefits. The two largest lights in the sky are, in all three readings, put to work for others.",
            "bn": "ওয়া সাখখারাশ শামসা ওয়াল কামার: আর তিনি সূর্য ও চাঁদকে নিয়ন্ত্রণে রেখেছেন। তাবারী সঙ্গে সঙ্গেই উদ্দেশ্যটা বলে দেন: তাঁর সৃষ্টির কল্যাণ আর উপকারের জন্যই তিনি এদের অধীন করেছেন। মুয়াসসার সরাসরি পাঠককে বলে: তিনি সূর্য ও চাঁদকে তোমাদের অনুগত করে দিয়েছেন। কুরতুবী বলেন কীভাবে: উদয় আর অস্তের মাধ্যমে তিনি এদের বশ করেছেন, যাতে সময়ের মাপ ঠিক হয় আর উপকার পূর্ণ হয়। তিনটি ব্যাখ্যাতেই আকাশের সবচেয়ে বড় দুই আলো অন্যের কাজে নিয়োজিত।"
          },
          {
            "en": "As-Sa'di adds the word order. The two run by management and by a system that has not broken down since He created them, and through it He secures His servants' welfare in their religion and their world, by which they take lessons and draw benefit. He names both halves, religion and world, without listing what falls under each.",
            "bn": "সা'দী যোগ করেন শৃঙ্খলার কথা। এ দুটি চলে পরিচালনা আর এমন এক ব্যবস্থায়, যা তিনি সৃষ্টি করার পর থেকে কখনো বিগড়ে যায়নি। এর মধ্য দিয়ে তিনি বান্দাদের দ্বীন ও দুনিয়ার কল্যাণ নিশ্চিত করেন, যা থেকে তারা শিক্ষা নেয়, উপকারও পায়। তিনি দ্বীন আর দুনিয়া, দুটো দিকেরই নাম নেন, কিন্তু কোনটার ভেতরে কী পড়ে তার তালিকা দেন না।"
          },
          {
            "en": "The same clause appears in 13:2, 35:13 and 39:5: He subjected the sun and the moon, each running to a term appointed. Set side by side, they show one small difference. Those three verses say li-ajalin, while 31:29 alone says ila ajalin. None of the commentaries fetched for this verse remarks on it, so this article notes the change and offers no explanation of its own.",
            "bn": "একই বাক্য এসেছে ১৩:২, ৩৫:১৩ ও ৩৯:৫ আয়াতে: তিনি সূর্য ও চাঁদকে নিয়ন্ত্রণে রেখেছেন, প্রত্যেকে চলছে নির্ধারিত মেয়াদের দিকে। পাশাপাশি রাখলে একটি ছোট পার্থক্য চোখে পড়ে। ওই তিনটি আয়াতে আছে লি-আজালিন, আর কেবল ৩১:২৯ আয়াতে আছে ইলা আজালিন। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ নিয়ে কিছু বলে না। তাই এ লেখা শুধু পার্থক্যটা দেখিয়ে রাখে, নিজের থেকে কোনো কারণ দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Term Is Appointed",
          "bn": "কোন মেয়াদ নির্ধারিত"
        },
        "p": [
          {
            "en": "Kullun yajri ila ajalin musamma: each runs to a term named in advance. Here the commentators divide, and al-Qurtubi sets the two sides side by side. Al-Hasan said: to the Day of Resurrection. Qatada said: to its time in its rising and its setting, which it neither passes nor falls short of. On the first reading the term is the end of the world. On the second it is the fixed station that each light keeps every day and every season.",
            "bn": "কুল্লুই ইয়াজরী ইলা আজালিম মুসাম্মা: প্রত্যেকে চলছে আগে থেকে নাম দেওয়া এক মেয়াদের দিকে। এখানে তাফসীরকারেরা দুই ভাগ হন, আর কুরতুবী দুই মত পাশাপাশি রাখেন। হাসান বলেছেন: কিয়ামতের দিন পর্যন্ত। কাতাদা বলেছেন: উদয় ও অস্তের যে সময় তার জন্য বাঁধা, সে পর্যন্ত। তা সে পেরোয়ও না, তার আগে থেমেও যায় না। প্রথম মতে মেয়াদ মানে দুনিয়ার শেষ। দ্বিতীয় মতে মেয়াদ মানে সেই নির্দিষ্ট অবস্থান, যা প্রতিটি আলো রোজ আর প্রতি মৌসুমে মেনে চলে।"
          },
          {
            "en": "At-Tabari takes the first side in his own words: each runs by His command to a known time and a fixed term, and when it reaches it the sun and the moon are rolled up. He then cites Qatada as agreeing: for all of that there is a time and a known limit, which it does not pass. So the same report of Qatada stands under at-Tabari's end-of-the-world reading and under al-Qurtubi's daily one.",
            "bn": "তাবারী নিজের ভাষায় প্রথম মতটি নেন: প্রত্যেকে তাঁর হুকুমে চলছে এক জানা সময় আর বাঁধা মেয়াদের দিকে, সেখানে পৌঁছালে সূর্য ও চাঁদকে গুটিয়ে নেওয়া হবে। তারপর তিনি কাতাদার কথা আনেন নিজের মতের সমর্থনে: এ সবকিছুর জন্য আছে এক সময় আর জানা সীমা, যা সে পেরোয় না। ফলে কাতাদার একই বর্ণনা তাবারীর কাছে দাঁড়ায় দুনিয়ার শেষের ব্যাখ্যার পক্ষে, আর কুরতুবীর কাছে রোজকার ব্যাখ্যার পক্ষে।"
          },
          {
            "en": "As-Sa'di is explicit: when that term comes their running stops and their rule ends, on the Day of Resurrection, when the sun is rolled up, the moon is eclipsed and this world gives way to the Hereafter. Ibn Kathir keeps both. He reports, each with the words it was said, a set limit and the Day of Resurrection, and judges both meanings correct. The Muyassar can carry either: each runs in its orbit to a known, fixed term.",
            "bn": "সা'দী একেবারে স্পষ্ট: সেই মেয়াদ এলে তাদের চলা থেমে যাবে, তাদের রাজত্ব শেষ হবে। আর তা কিয়ামতের দিন, যখন সূর্যকে গুটিয়ে নেওয়া হবে, চাঁদ আলো হারাবে, দুনিয়ার ঘর শেষ হয়ে আখিরাতের ঘর শুরু হবে। ইবন কাসীর অবশ্য দুটোই রাখেন। 'বলা হয়েছে' বলে তিনি দুটি মত আনেন: বাঁধা এক সীমা, আর কিয়ামতের দিন। তারপর রায় দেন, দুটো অর্থই সঠিক। মুয়াসসারের ভাষ্য দুটোকেই ধারণ করতে পারে: প্রত্যেকে নিজের কক্ষপথে চলছে এক জানা, নির্দিষ্ট মেয়াদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abu Dharr at Sunset",
          "bn": "সূর্যাস্তের সময় আবু যার (রাঃ)"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his first meaning, the set limit, with a hadith of Abu Dharr that he places in the two Sahihs; al-Bukhari's wording, number 3199, follows whole. Note where al-Bukhari himself attaches it: to 36:38, and the sun runs to a resting place of its own, not to 31:29. Ibn Kathir brings it here because it too speaks of the sun keeping a limit set for it.",
            "bn": "ইবন কাসীর তাঁর প্রথম অর্থ, অর্থাৎ বাঁধা সীমার অর্থ, সমর্থন করেন আবু যার (রাঃ)-এর একটি হাদীস দিয়ে, যা তাঁর কথায় দুই সহীহ গ্রন্থেই আছে। নিচে বুখারীর ভাষ্য পুরোটা দেওয়া হলো, নম্বর ৩১৯৯। খেয়াল করার মতো, বুখারী নিজে হাদীসটি জুড়েছেন ৩৬:৩৮ আয়াতের সঙ্গে: আর সূর্য চলে তার নিজের এক থামার জায়গার দিকে। ৩১:২৯ আয়াতের সঙ্গে নয়। ইবন কাসীর একে এখানে আনেন, কারণ এটিও সূর্যের জন্য বাঁধা এক সীমা মেনে চলার কথা বলে।"
          },
          {
            "en": "The Prophet ﷺ said to Abu Dharr when the sun had set: Do you know where it goes? I said: Allah and His Messenger know best. He said: It goes until it prostrates beneath the Throne, and it asks permission and is given it. Soon it will prostrate and that will not be accepted from it, and it will ask permission and not be given it. It will be told: Go back from where you came, and it will rise from its setting place. That is His saying: and the sun runs to a resting place of its own; that is the decree of the Almighty, the All-Knowing.",
            "bn": "সূর্য অস্ত যাওয়ার সময় নবী ﷺ আবু যারকে বললেন, জানো এটা কোথায় যায়? আমি বললাম, আল্লাহ ও তাঁর রাসূলই ভালো জানেন। তিনি বললেন: এটা যায়, শেষে আরশের নিচে সিজদা করে। তারপর অনুমতি চায়, আর তাকে অনুমতি দেওয়া হয়। অচিরেই এমন হবে যে সে সিজদা করবে, কিন্তু তা কবুল হবে না। সে অনুমতি চাইবে, কিন্তু অনুমতি দেওয়া হবে না। তাকে বলা হবে: যেখান থেকে এসেছ, সেখানে ফিরে যাও। তখন সে উঠবে তার অস্ত যাওয়ার দিক থেকে। এটাই আল্লাহর বাণী: আর সূর্য চলে তার নিজের এক থামার জায়গার দিকে; এটা মহাপরাক্রমশালী, সর্বজ্ঞের নির্ধারণ।"
          },
          {
            "en": "Ibn Kathir also relays, through Ibn Abi Hatim, a saying of Ibn 'Abbas, not of the Prophet ﷺ: the sun runs by day in the sky in its course and, when it sets, runs by night in its course beneath the earth until it rises in the east, and so too the moon. This article reports both texts as the commentators bring them, and builds no claim about how the heavens work on either, in one direction or the other.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি কথাও আনেন। কথাটা ইবন আব্বাসের নিজের, নবী ﷺ-এর নয়: সূর্য দিনের বেলা আকাশে নিজের পথে চলে, আর অস্ত গেলে রাতে জমিনের নিচে নিজের পথে চলে, শেষে পূর্ব দিক থেকে ওঠে। চাঁদও তেমনি। এ লেখা দুটি বর্ণনাই তাফসীরকারেরা যেভাবে এনেছেন সেভাবে জানিয়ে রাখে। আকাশ কীভাবে চলে, সে বিষয়ে কোনোটির উপরই নিজের কোনো দাবি দাঁড় করায় না, কোনো দিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Aware of Whatever You Do",
          "bn": "তোমাদের সব কাজের খবর"
        },
        "p": [
          {
            "en": "Wa-anna Allaha bi-ma ta'maluna khabir: and that Allah, of whatever you do, is aware. At-Tabari: Allah is possessed of experience and knowledge of your deeds, O people, good or evil. Nothing of them is hidden from Him, and He will requite you for all of it. As-Sa'di says the same and names the requital: reward for those who obey and punishment for those who disobey. The verse that began with the sky ends with the reader's own week.",
            "bn": "ওয়া আন্নাল্লাহা বিমা তা'মালূনা খাবীর: আর তোমরা যা কর, আল্লাহ সে সম্পর্কে পুরোপুরি অবগত। তাবারী বলেন: হে মানুষ, তোমাদের ভালো-মন্দ সব আমলের খবর ও জ্ঞান আল্লাহর আছে। এর কিছুই তাঁর কাছে গোপন নয়, আর সবকিছুরই তিনি প্রতিদান দেবেন। সা'দীও একই কথা বলেন এবং প্রতিদানের ধরনটা স্পষ্ট করেন: আনুগত্যকারীর জন্য সওয়াব, নাফরমানের জন্য শাস্তি। যে আয়াত শুরু হয়েছিল আকাশ দিয়ে, তা শেষ হয় পাঠকের নিজের দিনগুলো দিয়ে।"
          },
          {
            "en": "Why join the sky to deeds? Al-Qurtubi gives the link briefly: whoever is able to do these things must know them, and he who knows them knows your deeds. Ibn Kathir compares 22:70, do you not know that Allah knows what is in the heaven and the earth, and gives the meaning: He is the Creator who knows all things, as in 65:12.",
            "bn": "আকাশের কথার সঙ্গে আমলের কথা কেন? কুরতুবী সংক্ষেপে যোগসূত্রটা দেন: যিনি এসব করতে পারেন, তাঁকে অবশ্যই এগুলো জানতে হয়। আর যিনি এগুলো জানেন, তিনি তোমাদের আমলও জানেন। ইবন কাসীর তুলনা টানেন ২২:৭০ আয়াতের সঙ্গে: তুমি কি জান না যে আসমান ও জমিনে যা আছে আল্লাহ তা জানেন? তাঁর মতে অর্থ হলো, তিনিই স্রষ্টা, যিনি সবকিছু জানেন, যেমন ৬৫:১২ আয়াতে আছে।"
          },
          {
            "en": "Al-Qurtubi also records a difference in reading. The general reading is ta'maluna, you do, as direct address. As-Sulami, Nasr ibn 'Asim and ad-Duri from Abu 'Amr read ya'maluna, they do, as a report. On the second reading the sentence speaks about people rather than to them. On the first it faces the listener, which fits at-Tabari's remark that the whole verse is spoken to the Prophet ﷺ while aimed at those who joined partners with Allah.",
            "bn": "কুরতুবী এখানে কিরাআতের একটি পার্থক্যও উল্লেখ করেন। সাধারণ পাঠ তা'মালূনা, তোমরা কর, সরাসরি সম্বোধন। সুলামী, নাসর ইবন আসিম, আর আবু আমর থেকে দূরী পড়েছেন ইয়া'মালূনা, তারা করে, সংবাদ হিসেবে। দ্বিতীয় পাঠে বাক্যটি মানুষের সম্পর্কে কথা বলে, তাদের উদ্দেশে নয়। প্রথম পাঠে বাক্যটি শ্রোতার দিকে মুখ ফেরায়। তাবারীর কথার সঙ্গেও তা মেলে: পুরো আয়াতের সম্বোধন নবী ﷺ-কে, কিন্তু লক্ষ্য তারা, যারা আল্লাহর সঙ্গে শরিক করত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sky Becomes an Argument",
          "bn": "আকাশ থেকে সিদ্ধান্ত"
        },
        "p": [
          {
            "en": "The conclusion arrives in 31:30: that is because Allah is the Truth, what they call upon besides Him is falsehood, and Allah is the Most High, the Great. Ibn Kathir explains there: He shows you His signs so that you may know from them that He is the Truth, and that everything besides Him is falsehood, dependent on Him. Then 31:31 opens with the same question, do you not see, and turns from the sky to ships on the sea.",
            "bn": "সিদ্ধান্তটা আসে ৩১:৩০ আয়াতে: এটা এজন্য যে আল্লাহই সত্য, তাঁকে ছেড়ে তারা যাকে ডাকে তা মিথ্যা, আর আল্লাহই সর্বোচ্চ, মহান। সেখানে ইবন কাসীর ব্যাখ্যা দেন: তিনি তোমাদের তাঁর নিদর্শন দেখান, যাতে তা থেকে তোমরা জানতে পার যে তিনিই সত্য। আর তিনি ছাড়া সবকিছু মিথ্যা, তাঁর উপর নির্ভরশীল। তারপর ৩১:৩১ আয়াত একই প্রশ্ন দিয়ে শুরু হয়, তুমি কি দেখ না, আর আকাশ থেকে দৃষ্টি নিয়ে যায় সমুদ্রের জাহাজের দিকে।"
          },
          {
            "en": "So the verse asks three things of the one who hears it. To see the hours of night and day pass from one to the other, and to know who moves them. To see the sun and the moon keep a term they did not set, whichever term the commentator has in mind. And to remember, in the same breath, that the One who keeps that order is aware of what we do.",
            "bn": "তাহলে যে শোনে, তার কাছে আয়াতটি তিনটি জিনিস চায়। রাত-দিনের ঘণ্টাগুলোর এক থেকে অন্যে চলে যাওয়া দেখা, আর জানা কে এগুলো সরায়। সূর্য আর চাঁদকে এমন এক মেয়াদ মেনে চলতে দেখা, যা তারা নিজেরা ঠিক করেনি, সে মেয়াদ যে তাফসীরকারের ব্যাখ্যা অনুযায়ীই হোক। আর একই নিঃশ্বাসে মনে রাখা, যিনি এই শৃঙ্খলা ধরে রেখেছেন, তিনি আমাদের সব কাজের খবর রাখেন।"
          }
        ]
      }
    ]
  },
  "31:31": {
    "sections": [
      {
        "h": {
          "en": "From the Verdict to the Sea",
          "bn": "রায় ঘোষণার পর সাগরের দিকে"
        },
        "p": [
          {
            "en": "The verse before this one gives a verdict and its ground: that is because Allah is the Truth, and what they call on besides Him is falsehood, and Allah is the Most High, the Grand (31:30). Then the surah turns from the sky to the sea. Alam tara anna l-fulka tajri fi l-bahri bi-ni'mati llah: do you not see that the ships run through the sea by the favour of Allah, to show you some of His signs? Indeed in that are signs for everyone deeply patient and deeply grateful.",
            "bn": "আগের আয়াতে একটা রায় আছে, সঙ্গে তার কারণও: এর কারণ, আল্লাহই সত্য, তাঁকে ছাড়া তারা যাকে ডাকে তা মিথ্যা, আর আল্লাহই সর্বোচ্চ, সুমহান (৩১:৩০)। এরপর সূরা আকাশ থেকে নজর ফেরায় সাগরের দিকে। আলাম তারা আন্নাল ফুলকা তাজরী ফিল বাহরি বিনি'মাতিল্লাহ: তুমি কি দেখ না, জাহাজগুলো আল্লাহর অনুগ্রহে সাগরে চলে, যেন তিনি তোমাদের তাঁর কিছু নিদর্শন দেখান? নিশ্চয়ই এতে নিদর্শন আছে প্রত্যেক পরম ধৈর্যশীল, পরম কৃতজ্ঞের জন্য।"
          },
          {
            "en": "Who is asked the question? At-Tabari hears it as addressed to the Prophet ﷺ: do you not see, O Muhammad, that the ships run in the sea as a favour from Allah to His creation? The Muyassar addresses any onlooker instead, ayyuha l-mushahid, you who are watching. The verse itself moves from one to many: alam tara is singular, while li-yuriyakum, to show you, is plural. The sign is set out for everyone at the shore.",
            "bn": "প্রশ্নটা কাকে করা হচ্ছে? তাবারীর মতে নবী ﷺ-কে: হে মুহাম্মাদ, তুমি কি দেখ না, সৃষ্টির প্রতি আল্লাহর অনুগ্রহ হিসেবে জাহাজগুলো সাগরে চলে? মুয়াসসার প্রশ্নটা রাখে যে কোনো দর্শকের সামনে: আইয়ুহাল মুশাহিদ, হে দর্শক। আয়াতের ভাষাও একজন থেকে অনেকের দিকে যায়। আলাম তারা একবচন, অথচ লিয়ুরিয়াকুম, তোমাদের দেখাতে, বহুবচন। নিদর্শনটা তীরে দাঁড়ানো সবার জন্যই সাজানো।"
          },
          {
            "en": "At-Tabari also ties the verse back to the verdict. In the running of the ships through the sea, he writes, is an indication that Allah, who makes them run, is the Truth, and that what they call on besides Him is falsehood. The ship is evidence for the sentence of 31:30, not a new subject. Nothing the idolaters call on can keep a plank afloat.",
            "bn": "তাবারী আয়াতটিকে আগের রায়ের সঙ্গেও জুড়ে দেন। তিনি লেখেন, সাগরে জাহাজ চলার মধ্যে প্রমাণ আছে যে, যে আল্লাহ এগুলো চালান তিনিই সত্য, আর তাঁকে ছাড়া তারা যাকে ডাকে তা মিথ্যা। তাহলে জাহাজের কথা নতুন কোনো প্রসঙ্গ নয়, বরং ৩১:৩০ আয়াতের রায়ের সাক্ষী। মুশরিকরা যাদের ডাকে, তাদের কেউ একটা তক্তাও ভাসিয়ে রাখতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried on a Favour",
          "bn": "অনুগ্রহের উপর ভেসে চলা"
        },
        "p": [
          {
            "en": "Bi-ni'mati llah: by the favour of Allah. The commentators turn the phrase in slightly different directions. At-Tabari makes the running of the ships itself the favour, a ni'mah from Allah to His creation at large. Al-Baghawi says much the same but turns it towards the listeners: that is from Allah's favour upon you. Al-Qurtubi gives it a more personal shape. By the favour of Allah, he says, means by His kindness to you and His mercy towards you in bringing you safely out of the sea.",
            "bn": "বিনি'মাতিল্লাহ: আল্লাহর অনুগ্রহে। তাফসীরকারেরা কথাটাকে একটু ভিন্ন ভিন্ন দিকে ঘোরান। তাবারীর কাছে জাহাজ চলাটাই অনুগ্রহ, গোটা সৃষ্টির প্রতি আল্লাহর এক নিয়ামত। বাগাভীর কথাও প্রায় একই, তবে তিনি সেটা শ্রোতাদের দিকে ফেরান: এটা তোমাদের উপর আল্লাহর অনুগ্রহ। কুরতুবী অর্থটাকে আরও কাছের করে তোলেন। তাঁর মতে আল্লাহর অনুগ্রহে মানে তোমাদের প্রতি তাঁর কোমলতা, আর সাগর থেকে তোমাদের নিরাপদে বের করে আনায় তাঁর রহমত।"
          },
          {
            "en": "Al-Qurtubi also records a variant reading. Ibn Hurmuz recited the word in the plural, by the favours of Allah, and al-Qurtubi explains the form as the sound plural of ni'mah, in which the middle letter, which would originally carry a vowel, is left silent. The singular gathers every gift of a voyage under one word; the plural counts them out. Either way, a ship that reaches harbour has arrived on something given, not earned.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন। ইবন হুরমুয শব্দটি পড়েছেন বহুবচনে, অর্থাৎ আল্লাহর অনুগ্রহরাজির কারণে। কুরতুবী ব্যাখ্যা দেন, এটা নি'মাহ শব্দের নিয়মিত বহুবচন। মাঝের বর্ণে মূলত স্বরচিহ্ন ছিল, পরে তা সাকিন করা হয়েছে। একবচন একটি শব্দে যাত্রার সব দান এক জায়গায় জড়ো করে, বহুবচন সেগুলো আলাদা করে গোনে। যেভাবেই পড়া হোক, বন্দরে পৌঁছানো জাহাজ পৌঁছায় পাওয়া জিনিসের জোরে, নিজের অর্জনের জোরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Given Strength to Carry",
          "bn": "বইবার শক্তি পাওয়া পানি"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the favour through the sea itself. Allah, he writes, is He who subjected the sea so that ships run in it by His command, which he glosses as by His kindness and His subjecting it. Then comes the reason: had He not placed in the water a strength by which it carries ships, they would not run. That, he says, is why the verse continues, to show you of His signs, meaning of His power. The abridged English version keeps the same sentence about the water's strength.",
            "bn": "ইবন কাসীর অনুগ্রহটা বোঝান সাগরের দিক থেকে। তিনি লেখেন, আল্লাহই সাগরকে বশে এনেছেন, যেন তাঁর আদেশে তাতে জাহাজ চলে। আদেশ বলতে তিনি বোঝান তাঁর কোমলতা আর বশে আনা। তারপর কারণটা বলেন: পানির মধ্যে যদি তিনি এমন শক্তি না রাখতেন যা দিয়ে সে জাহাজ বয়ে নেয়, তবে জাহাজ চলত না। তাঁর মতে এ জন্যই আয়াত এগিয়ে বলে, যেন তিনি তোমাদের তাঁর নিদর্শনের কিছু দেখান, মানে তাঁর কুদরতের কিছু। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও পানির এই শক্তির কথাটা হুবহু আছে।"
          },
          {
            "en": "The Muyassar keeps to the command: the ships run in the sea by Allah's command, as a favour from Him to His creation. As-Sa'di names which command it is: they run by His command of decree, and by His kindness and goodness, and he opens by calling this one of the traces of His power, His mercy and His care for His servants. A shipwright can calculate how much water a hull will push aside. The verse asks a question his figures leave untouched: who gave water that property at all?",
            "bn": "মুয়াসসার কথাটা আদেশেই সীমিত রাখে: আল্লাহর আদেশে জাহাজগুলো সাগরে চলে, সৃষ্টির প্রতি তাঁর অনুগ্রহ হিসেবে। সা'দী বলে দেন সেটা কোন আদেশ: তাঁর তাকদীরি আদেশে, সঙ্গে তাঁর কোমলতা ও ইহসানে। শুরুতেই তিনি একে বলেন আল্লাহর কুদরত, রহমত আর বান্দাদের প্রতি তাঁর যত্নের নিদর্শনগুলোর একটি। জাহাজ বানানোর কারিগর হিসাব কষে বলতে পারেন, একটা খোল কতখানি পানি সরিয়ে দেবে। কিন্তু আয়াতের প্রশ্নটা তাঁর হিসাবের নাগালের বাইরে: পানিকে এই গুণ দিল কে?"
          }
        ]
      },
      {
        "h": {
          "en": "One Window Onto Many",
          "bn": "অনেকের মধ্যে একটি জানালা"
        },
        "p": [
          {
            "en": "Li-yuriyakum min ayatihi: to show you some of His signs. Al-Qurtubi reports from Yahya ibn Sallam that min here is partitive, taking a part from a whole, and that the part meant is the running of the ships. The crossing of the sea is one sign drawn from a much larger store. The verse does not claim to show everything. It opens a single window and leaves the reader to sense how large the house must be that has such windows.",
            "bn": "লিয়ুরিয়াকুম মিন আয়াতিহি: যেন তিনি তোমাদের তাঁর কিছু নিদর্শন দেখান। কুরতুবী ইয়াহইয়া ইবন সাল্লাম থেকে উদ্ধৃত করেন, এখানে মিন অংশবাচক, পুরো থেকে একটা অংশ বোঝায়। আর অংশটা হলো জাহাজের চলা। সাগর পাড়ি দেওয়া তাই বিশাল এক ভাণ্ডার থেকে তুলে আনা একটিমাত্র নিদর্শন। আয়াত দাবি করে না যে সব দেখিয়ে দিচ্ছে। সে একটা জানালা খুলে দেয়। এমন জানালা যে ঘরের, সে ঘর কত বড়, তা পাঠক নিজেই আন্দাজ করুক।"
          },
          {
            "en": "What, then, is shown? Al-Qurtubi lists further answers. Ibn Shajara said: what you witness of Allah's power in it. An-Naqqash said: what Allah provides people from the sea. Al-Baghawi glosses His signs as His marvels. At-Tabari and the Muyassar make them His lessons and His proofs set against the listeners, and Ibn Kathir reads them as His power. As-Sa'di holds two things together: in the ships there is benefit to be had and a lesson to be taken. The same voyage feeds the body and teaches the mind.",
            "bn": "তাহলে দেখানো হচ্ছে কী? কুরতুবী আরও কয়েকটি জবাব তুলে ধরেন। ইবন শাজারার মতে, সাগরে আল্লাহর যে কুদরত তোমরা চোখে দেখ। নাক্কাশের মতে, সাগর থেকে আল্লাহ মানুষকে যে রিজিক দেন। বাগাভী নিদর্শনের অর্থ করেন তাঁর বিস্ময়কর কীর্তি। তাবারী ও মুয়াসসারের কাছে এগুলো তাঁর শিক্ষা আর শ্রোতাদের বিরুদ্ধে তাঁর প্রমাণ। ইবন কাসীর পড়েন তাঁর কুদরত হিসেবে। সা'দী দুটি জিনিস একসঙ্গে ধরেন: জাহাজে আছে উপকার পাওয়ার সুযোগ, আছে শিক্ষা নেওয়ার উপকরণও। একই যাত্রা শরীরকে খাওয়ায়, মনকে শেখায়।"
          },
          {
            "en": "Al-Qurtubi also preserves a single line from al-Hasan: the key of the seas is ships, the key of the land is roads, and the key of the sky is du'a. He sets it down without comment. Read beside the verse, it suggests that each realm has its own way in, and that the realm above is opened by asking. A traveller may cross the water by ship and still need the third key to arrive.",
            "bn": "কুরতুবী হাসানের একটি লাইনও সংরক্ষণ করেছেন: সাগরের চাবি জাহাজ, স্থলের চাবি রাস্তা, আর আকাশের চাবি দোয়া। তিনি কোনো মন্তব্য ছাড়াই এটা লিখে রাখেন। আয়াতের পাশে রেখে পড়লে মনে হয়, প্রত্যেক জগতে ঢোকার নিজস্ব পথ আছে, আর উপরের জগতের দরজা খোলে চাওয়ার মধ্য দিয়ে। মুসাফির জাহাজে চড়ে সাগর পার হতে পারে, তবু পৌঁছাতে তার তৃতীয় চাবিটা লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Asks the Question",
          "bn": "প্রশ্নটা তোলেন তাবারী নিজেই"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin li-kulli sabbarin shakur: indeed in that are signs for everyone deeply patient and deeply grateful. At-Tabari glosses the pair here as everyone who has held himself back from what Allah has made unlawful, and thanked Him for His favours without denying them. The fuller set of glosses on sabbar and shakur is laid out under 42:33, where the same closing words stand. This verse raises a different question about them.",
            "bn": "ইন্না ফী যালিকা লাআয়াতিল লিকুল্লি সাব্বারিন শাকূর: নিশ্চয়ই এতে নিদর্শন আছে প্রত্যেক পরম ধৈর্যশীল, পরম কৃতজ্ঞের জন্য। এখানে তাবারী জোড়াটির ব্যাখ্যা দেন এভাবে: যে নিজেকে আল্লাহর হারাম করা জিনিস থেকে ফিরিয়ে রেখেছে, আর তাঁর নিয়ামতের শুকরিয়া আদায় করেছে, অস্বীকার করেনি। সাব্বার ও শাকূরের পূর্ণ ব্যাখ্যা আছে ৪২:৩৩ আয়াতের আলোচনায়, কারণ সেখানেও একই বাক্যে আয়াত শেষ হয়েছে। এই আয়াত তাদের নিয়ে অন্য একটা প্রশ্ন তোলে।"
          },
          {
            "en": "At-Tabari puts that question in so many words. If someone asks how this indication was singled out as an indication for the patient and grateful, rather than for the rest of creation, the answer is that patience and gratitude are among the acts of people of sense and intellect, dhawi l-hija wa-l-'uqul. So the verse tells us that in this are signs for everyone who has intellect, because Allah made the signs lessons for those who possess intellect and discernment. On his reading the pair names the ones who think, described by what thinking people do.",
            "bn": "প্রশ্নটা তাবারী সরাসরি মুখে আনেন। কেউ যদি জিজ্ঞেস করে, এই প্রমাণটা গোটা সৃষ্টিকে বাদ দিয়ে কেবল ধৈর্যশীল ও কৃতজ্ঞদের জন্য নির্দিষ্ট হলো কেন, তার জবাব: ধৈর্য আর কৃতজ্ঞতা বিবেক ও বুদ্ধিসম্পন্ন মানুষের কাজ, যাবিল হিজা ওয়াল উকূল। তাই আয়াত জানাচ্ছে, এতে নিদর্শন আছে প্রত্যেক বুদ্ধিমানের জন্য। কারণ আল্লাহ নিদর্শনগুলোকে শিক্ষা বানিয়েছেন বুদ্ধি ও বিচারক্ষমতার অধিকারীদের জন্য। তাঁর পাঠে জোড়াটি চিন্তাশীল মানুষদের কথাই বলে, তবে তাদের চেনায় তাদের কাজ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mark Not Every Breast Shows",
          "bn": "সব বুকে যে চিহ্ন ফোটে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses the pair briefly as patient with His decree and grateful for His blessings. Al-Baghawi's wording sits close to it: patient upon Allah's command, grateful for His favours. Then al-Qurtubi reports a different answer to the question at-Tabari raised, from the scholars of meaning, ahl al-ma'ani. The verse, they say, intends every believer who has this description, because patience and gratitude are among the finest traits of faith. Where at-Tabari widened the circle to everyone of intellect, they draw it around the believer.",
            "bn": "কুরতুবী জোড়াটির সংক্ষিপ্ত অর্থ করেন: তাঁর ফয়সালায় ধৈর্যশীল, তাঁর নিয়ামতে কৃতজ্ঞ। বাগাভীর ভাষাও কাছাকাছি: আল্লাহর আদেশে ধৈর্যশীল, তাঁর অনুগ্রহে কৃতজ্ঞ। এরপর কুরতুবী তাবারীর তোলা সেই প্রশ্নের অন্য একটা জবাব আনেন আহলুল মাআনী, অর্থাৎ অর্থবিশারদ আলেমদের কাছ থেকে। তাঁদের মতে আয়াতের উদ্দেশ্য এই গুণসম্পন্ন প্রত্যেক মুমিন, কারণ ধৈর্য আর কৃতজ্ঞতা ঈমানের সেরা গুণগুলোর অন্যতম। তাবারী পরিধিটা বাড়িয়ে প্রত্যেক বুদ্ধিমান পর্যন্ত নিয়ে গিয়েছিলেন। তাঁরা সেটা টানেন মুমিনকে ঘিরে।"
          },
          {
            "en": "They then reason from the word itself. An ayah is an 'alamah, a mark or signal. And a mark, they say, does not become clear in the breast of every believer; it becomes clear only to one who has been patient under trial and grateful in ease. The ship is the same for everyone at the harbour. What differs is the breast it lands in, and whether that breast has been worked on by the two states the verse names, the hard day borne and the easy day acknowledged.",
            "bn": "এরপর তাঁরা যুক্তি টানেন শব্দটা থেকেই। আয়াত মানে আলামাহ, চিহ্ন বা সংকেত। তাঁরা বলেন, চিহ্ন প্রত্যেক মুমিনের বুকে স্পষ্ট হয় না। স্পষ্ট হয় কেবল তার কাছে, যে বিপদে ধৈর্য ধরেছে আর সুখের দিনে শুকরিয়া আদায় করেছে। বন্দরে দাঁড়ানো সবার সামনে জাহাজ একই। তফাত শুধু যে বুকে গিয়ে সেটা পড়ে, সেই বুকে। আয়াত যে দুই অবস্থার নাম নিয়েছে, কঠিন দিন সয়ে যাওয়া আর সহজ দিনের স্বীকৃতি, সেই বুক তাদের হাতে গড়া কি না, প্রশ্ন সেটাই।"
          },
          {
            "en": "These are two answers to one question, and the commentaries fetched for this verse do not rank them. At-Tabari reads the pair as the conduct of a sound mind; the scholars of meaning read it as the shape of a tested faith. Both turn the reader's eyes from the ship back onto himself: am I someone to whom a sign can show anything at all?",
            "bn": "একই প্রশ্নের দুটি জবাব, আর এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো কোনোটাকে অন্যটার উপরে রাখে না। তাবারীর কাছে জোড়াটি সুস্থ বুদ্ধির আচরণ। অর্থবিশারদদের কাছে এটা পরীক্ষায় পোড় খাওয়া ঈমানের চেহারা। দুটো জবাবই পাঠকের চোখ জাহাজ থেকে সরিয়ে তার নিজের দিকে ফেরায়: আমি কি এমন মানুষ, যাকে কোনো নিদর্শন আদৌ কিছু দেখাতে পারে?"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Counted in Halves",
          "bn": "অর্ধেক অর্ধেক করে ঈমান"
        },
        "p": [
          {
            "en": "This verse drew from an early reader a saying that turns its last words into a kind of arithmetic. At-Tabari reports, through Jarir from Mughira: patience is half of faith, gratitude is half of faith, and certainty is the whole of faith. Mughira then points to the Qur'an's own phrasing. Do you not see, he asks, the words signs for everyone deeply patient and deeply grateful, and signs for those of certainty, and signs for the believers? Each phrase names a different reader of the same signs, and the saying fits them together.",
            "bn": "এ আয়াত থেকে আগের যুগের এক পাঠক এমন একটি কথা বের করেছেন, যা আয়াতের শেষ শব্দ দুটোকে একরকম হিসাবের অঙ্কে পরিণত করে। তাবারী জারীরের সূত্রে মুগীরা থেকে বর্ণনা করেন: ধৈর্য ঈমানের অর্ধেক, কৃতজ্ঞতা ঈমানের অর্ধেক, আর ইয়াকীন পুরো ঈমান। এরপর মুগীরা কুরআনের ভাষার দিকে ইঙ্গিত করেন। তিনি বলেন, দেখ না, কোথাও আছে প্রত্যেক পরম ধৈর্যশীল, পরম কৃতজ্ঞের জন্য নিদর্শন, কোথাও দৃঢ় বিশ্বাসীদের জন্য নিদর্শন, আর কোথাও মুমিনদের জন্য নিদর্শন? প্রতিটি বাক্য একই নিদর্শনের ভিন্ন ভিন্ন পাঠকের নাম নেয়, আর কথাটি তাদের এক সুতোয় গাঁথে।"
          },
          {
            "en": "At-Tabari gives the saying a second time, through Sufyan from Mughira from ash-Sha'bi, in a shorter form: patience is half of faith, and certainty is the whole of faith, with this verse as its text. Al-Qurtubi reports it from ash-Sha'bi in the full three-part form and quotes the companion verse exactly: and in the earth are signs for those of certainty (51:20). The phrase about believers appears, for example, at 45:3: in the heavens and the earth are signs for the believers.",
            "bn": "তাবারী কথাটি দ্বিতীয়বার আনেন সুফিয়ানের সূত্রে, মুগীরা থেকে, তিনি শা'বী থেকে। সেখানে রূপটা ছোট: ধৈর্য ঈমানের অর্ধেক, আর ইয়াকীন পুরো ঈমান। ভিত্তি হিসেবে আছে এই আয়াতটিই। কুরতুবী শা'বী থেকে পূর্ণ তিন অংশসহ কথাটি বর্ণনা করেন, আর সঙ্গী আয়াতটি হুবহু উদ্ধৃত করেন: আর পৃথিবীতে নিদর্শন আছে দৃঢ় বিশ্বাসীদের জন্য (৫১:২০)। মুমিনদের কথা আছে, যেমন, ৪৫:৩ আয়াতে: নিশ্চয়ই আকাশমণ্ডলী ও পৃথিবীতে মুমিনদের জন্য নিদর্শন আছে।"
          },
          {
            "en": "Al-Qurtubi then adds a short report on the same theme of patience, gratitude and faith, which he introduces as a saying of the Prophet ﷺ. He names no collection and gives no chain, and it was not confirmed in any text read for this article, so it is only mentioned here and nothing is built on it. No commentary consulted for this verse attaches a sound hadith to it. The halves and the whole are the words of Mughira and ash-Sha'bi, and should be read as theirs.",
            "bn": "এরপর কুরতুবী একই বিষয়ে, অর্থাৎ ধৈর্য, কৃতজ্ঞতা ও ঈমান নিয়ে, একটি ছোট বর্ণনা যোগ করেন এবং সেটাকে নবী ﷺ-এর বাণী বলে উপস্থাপন করেন। তিনি কোনো হাদীসগ্রন্থের নাম বা সনদ দেননি। এ লেখার জন্য সংগ্রহ করা কোনো পাঠেও তা যাচাই হয়নি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। অর্ধেক আর পুরোর হিসাবটা মুগীরা ও শা'বীর নিজের কথা, তাই সেটা তাঁদের কথা হিসেবেই পড়তে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Among Those Dearest to Him",
          "bn": "তাঁর প্রিয়তম বান্দাদের সারিতে"
        },
        "p": [
          {
            "en": "At-Tabari also records a sentence from Mutarrif, through Qatada: among the most beloved of Allah's servants to Him is the sabbar shakur. It is a statement about love, not about reward, and it is Mutarrif's own saying, which at-Tabari places under this verse, not a report from the Prophet ﷺ. Set here, it turns the pair that closes the verse into a portrait. The person who is both deeply patient and deeply grateful is, in his words, among those dearest to Allah, not merely among those who happen to notice ships.",
            "bn": "তাবারী কাতাদার সূত্রে মুতাররিফের একটি কথাও লিখে রাখেন: আল্লাহর কাছে তাঁর সবচেয়ে প্রিয় বান্দাদের মধ্যে আছে সাব্বার শাকূর, পরম ধৈর্যশীল ও পরম কৃতজ্ঞ বান্দা। কথাটা ভালোবাসার, প্রতিদানের নয়। আর এটা মুতাররিফের নিজের কথা, যা তাবারী এই আয়াতের আলোচনায় রেখেছেন। নবী ﷺ থেকে বর্ণিত কিছু নয়। এখানে রাখায় আয়াতের শেষের জোড়াটি হয়ে ওঠে একজন মানুষের ছবি। তাঁর ভাষায়, যে একই সঙ্গে পরম ধৈর্যশীল ও পরম কৃতজ্ঞ, সে আল্লাহর প্রিয়তমদের একজন। কেবল জাহাজ খেয়াল করা লোকদের একজন নয়।"
          },
          {
            "en": "The next verse paints the opposite figure on the same water. When waves cover them like canopies, they call on Allah, sincere to Him in religion; and when He brings them safely to land, some of them keep a middle course, and none denies Our signs except every khattar kafur (31:32). Sabbar shakur and khattar kafur stand on matching intensive patterns, and the sea is where each shows itself. What khattar means belongs to that verse and is left to it. 17:67 and 29:65 describe the same turning once the shore is reached.",
            "bn": "পরের আয়াত একই পানির উপর উল্টো চেহারাটা আঁকে। ঢেউ যখন ছায়ার মতো তাদের ঢেকে ফেলে, তারা আল্লাহকে ডাকে খাঁটি আনুগত্যে। তারপর তিনি যখন তাদের উদ্ধার করে স্থলে পৌঁছে দেন, তখন তাদের কেউ কেউ মাঝামাঝি পথে থাকে। আর আমার নিদর্শন অস্বীকার করে কেবল প্রত্যেক খাত্তার কাফূর (৩১:৩২)। সাব্বার শাকূর আর খাত্তার কাফূর, দুই জোড়াই একই রকম আধিক্যবাচক গড়নের। আর সাগরই সেই জায়গা, যেখানে দুটোর আসল চেহারা বেরিয়ে আসে। খাত্তারের অর্থ সে আয়াতের আলোচনার বিষয়, সেখানেই থাক। ১৭:৬৭ ও ২৯:৬৫ আয়াতও তীরে পৌঁছানোর পর একই রকম ঘুরে যাওয়ার কথা বলে।"
          },
          {
            "en": "Read this way, a single sentence of the Qur'an sorts its listeners without naming any of them. The same ship carries the grateful and the forgetful, and the same storm frightens both. What the verse asks is which we are once the water is calm again: still remembering the favour that carried us, or already treating the landing as our own doing. The ships of our day are buses, flights and the van at the door, and each is still a sign for anyone patient and grateful enough to see it.",
            "bn": "এভাবে পড়লে কুরআনের একটি বাক্য কারও নাম না নিয়েই শ্রোতাদের আলাদা করে ফেলে। একই জাহাজে চড়ে কৃতজ্ঞ মানুষ, চড়ে ভুলে যাওয়া মানুষও। একই ঝড়ে দুজনেই ভয় পায়। আয়াত জানতে চায়, পানি শান্ত হওয়ার পর আমরা কোন দলে: যে অনুগ্রহ আমাদের বয়ে এনেছে তা এখনো মনে রেখেছি, নাকি তীরে নামাটাকে এর মধ্যেই নিজের কৃতিত্ব ভাবতে শুরু করেছি? আমাদের যুগের জাহাজ হলো বাস, উড়োজাহাজ, দরজায় এসে থামা মালবাহী গাড়ি। এর প্রত্যেকটি আজও নিদর্শন, তার জন্য যে দেখার মতো ধৈর্যশীল ও কৃতজ্ঞ।"
          }
        ]
      }
    ]
  },
  "31:32": {
    "sections": [
      {
        "h": {
          "en": "The Passengers Come Into View",
          "bn": "এবার চোখ যাত্রীদের দিকে"
        },
        "p": [
          {
            "en": "Wa-idha ghashiyahum mawjun ka-z-zulal: and when waves cover them like canopies, they call on Allah, sincere to Him in religion. When He brings them safe to land, some of them are muqtasid; and none denies Our signs except everyone who is khattar, kafur. The previous verse (31:31) spoke of ships that run by Allah's favour, to show you some of His signs. Here the you becomes them. The listener is left on the quay, watching other people go through the storm.",
            "bn": "ওয়া ইযা গাশিয়াহুম মাওজুন কাযযুলাল: ঢেউ যখন চাঁদোয়ার মতো তাদের ঢেকে ফেলে, তারা আল্লাহকে ডাকে, আনুগত্যকে তাঁর জন্য খাঁটি করে। তারপর তিনি যখন তাদের উদ্ধার করে ডাঙায় পৌঁছে দেন, তখন তাদের কেউ কেউ মুকতাসিদ। আর আমার নিদর্শন অস্বীকার করে কেবল প্রত্যেক খাত্তার, কাফূর। আগের আয়াতে (৩১:৩১) ছিল আল্লাহর অনুগ্রহে চলা জাহাজের কথা, তোমাদের তাঁর কিছু নিদর্শন দেখানোর জন্য। এখানে এসে 'তোমরা' হয়ে গেল 'তারা'। শ্রোতা যেন ঘাটে দাঁড়িয়ে আছেন, আর চোখের সামনে অন্যদের ঝড় পার হতে দেখছেন।"
          },
          {
            "en": "Who are they? At-Tabari takes them from the argument the surah has been making: those who call on gods and idols besides Allah, once they have boarded their ships. The Muyassar also says the idolaters, and adds the terror that seized them as the waves rose around them. As-Sa'di words it more widely: Allah mentions the state of people when they ride the sea and the waves come over them. His wording leaves room for anyone who has ever prayed in fear.",
            "bn": "এরা কারা? সূরার এতক্ষণের যুক্তি থেকেই তাবারী তাদের চিনিয়ে দেন: যারা আল্লাহকে ছেড়ে নানা উপাস্য আর মূর্তিকে ডাকে, জাহাজে ওঠার পর তাদের কথা। মুয়াসসারও মুশরিকদের কথাই বলে, সঙ্গে যোগ করে চারপাশে ঢেউ উঠতে দেখে তাদের আতঙ্কের কথা। সা'দীর ভাষা আরও খোলা: মানুষ যখন সাগরে চড়ে আর ঢেউ তাদের উপর ছেয়ে আসে, আল্লাহ তখনকার অবস্থাটা বলছেন। ভয়ের মুহূর্তে যে কখনো দোয়া করেছে, তার জন্যও এ কথায় জায়গা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Roof Made of Water",
          "bn": "পানির তৈরি ছাদ"
        },
        "p": [
          {
            "en": "Zulal is the plural of zulla, a canopy. What is the likeness? Muqatil said: like mountains. Al-Kalbi said: like clouds, and al-Qurtubi gives this as Qatada's view too. Ibn Kathir and the Muyassar keep both, mountains and clouds together. The ark of Nuh (AS) also ran through waves like mountains, and that image belongs to 11:42. As-Sa'di adds the direction here: the waves come like shade above them. The water these people sailed on is now over their heads.",
            "bn": "যুলাল হলো যুল্লাহ শব্দের বহুবচন, মানে চাঁদোয়া। তুলনাটা কিসের সঙ্গে? মুকাতিল বলেন, পাহাড়ের মতো। কালবী বলেন, মেঘের মতো, আর কুরতুবী জানান কাতাদাও তা-ই বলেছেন। ইবন কাসীর ও মুয়াসসার দুটোই রাখেন, পাহাড় আর মেঘ একসঙ্গে। নূহ (আঃ)-এর নৌকাও পাহাড়সমান ঢেউয়ের ভেতর দিয়ে চলেছিল, সে ছবির জায়গা ১১:৪২ আয়াত। সা'দী এখানে দিকটাও বলে দেন: ঢেউ আসে মাথার উপর ছায়ার মতো। যে পানির উপর ভেসে তারা চলছিল, সেই পানিই এখন তাদের মাথার উপরে।"
          },
          {
            "en": "They differ too on the point of the comparison. At-Tabari finds it in colour: the waves are like canopies in the intense blackness of so much water, and he quotes a line in which an-Nabigha, the poet of Banu Ja'da, describes a sea as green and full of shade. Al-Qurtubi finds it in size and height, al-Baghawi in number and height. The first reading darkens the scene, the second raises it.",
            "bn": "মিলটা ঠিক কোথায়, তা নিয়েও মত আলাদা। তাবারী মিল খুঁজে পান রঙে: এত পানির ঘন কালো রঙের কারণে ঢেউকে চাঁদোয়ার মতো দেখায়। তিনি বানু জা'দার কবি নাবিগার একটি পঙ্‌ক্তিও আনেন, যেখানে সাগর সবুজ আর ছায়ায় ভরা। কুরতুবী মিল পান আকারে ও উচ্চতায়, বাগাভী পান সংখ্যার আধিক্যে ও উচ্চতায়। প্রথম ব্যাখ্যায় দৃশ্যটা অন্ধকার হয়ে আসে, দ্বিতীয়টায় ঢেউ মাথা তুলে দাঁড়ায়।"
          },
          {
            "en": "At-Tabari, al-Baghawi and al-Qurtubi all stop at a small puzzle. Mawj, wave, is singular, while zulal, canopies, is plural: why is one thing likened to many? They answer from the water itself. A wave comes one part after another, and, at-Tabari and al-Qurtubi add, it rides up over itself. Al-Qurtubi records another answer as well: mawj has a plural meaning and was left unpluralised because it is a verbal noun, its root sense being movement and crowding, as when people are said to surge.",
            "bn": "ছোট্ট একটা ধাঁধার সামনে তাবারী, বাগাভী আর কুরতুবী তিনজনই থামেন। মাওজ মানে ঢেউ, শব্দটা একবচন। অথচ যুলাল বহুবচন। একটা জিনিসকে অনেকগুলোর সঙ্গে তুলনা করা হলো কেন? উত্তর তাঁরা পানি থেকেই নেন। ঢেউ আসে একটার পর একটা, আর তাবারী ও কুরতুবী যোগ করেন, তার এক অংশ আরেক অংশের উপর চড়ে বসে। কুরতুবী আরেকটি উত্তরও লিখে রাখেন: মাওজ শব্দে বহুবচনের অর্থ আছে, তবে ক্রিয়ামূল বলে তার বহুবচন করা হয়নি। এর গোড়ার অর্থ নড়াচড়া আর ঠাসাঠাসি, যেমন মানুষের ভিড়কেও ঢেউয়ের মতো দুলছে বলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Other Name Out There",
          "bn": "সেখানে আর কারও নাম নেই"
        },
        "p": [
          {
            "en": "Da'awu llaha mukhlisina lahu d-din: they call on Allah, sincere to Him in religion. At-Tabari describes it closely. They feared drowning, so they fled to Allah in prayer, sincere in obedience to Him, associating nothing with Him there, calling on no one alongside Him and seeking help from no other. His word hunalika, there, is quiet and exact: it marks the place where this sincerity was found. Al-Qurtubi says they affirmed His oneness and called on none but Him for their rescue.",
            "bn": "দা'আউল্লাহা মুখলিসীনা লাহুদ্দীন: তারা আল্লাহকে ডাকে, আনুগত্যকে তাঁর জন্য খাঁটি করে। তাবারী দৃশ্যটা খুব কাছ থেকে দেখান। ডুবে যাওয়ার ভয়ে তারা দোয়া নিয়ে আল্লাহর কাছে ছুটে যায়। তাদের আনুগত্য তখন খাঁটি। সেখানে তারা তাঁর সঙ্গে কাউকে শরিক করে না, তাঁর পাশাপাশি আর কাউকে ডাকে না, অন্য কারও কাছে সাহায্যও চায় না। তাবারীর হুনালিকা, অর্থাৎ 'সেখানে', শব্দটা ছোট কিন্তু মাপা। এই ইখলাস কোথায় পাওয়া গিয়েছিল, শব্দটা সেই জায়গা দেখিয়ে দেয়। কুরতুবী বলেন, তারা আল্লাহকে এক মেনে নেয়, আর বাঁচার জন্য তাঁকে ছাড়া কাউকে ডাকে না।"
          },
          {
            "en": "Ibn Kathir sets two verses beside this one: 17:67, where all whom people call on at sea are lost except Him, and 29:65, where those who board the ship call on Him sincerely. The reflections on 6:40, 6:63 and 27:62 take up the prayer of the distressed, so it needs no retelling here. What this verse adds lies on the far side of the rescue. He brings them to land, out of the drowning and ruin they had feared, and one word describes what some of them became.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে দুটি আয়াত রাখেন। ১৭:৬৭ আয়াতে সাগরে বিপদ এলে মানুষ যাদের ডাকে তারা সবাই হারিয়ে যায়, থাকেন কেবল আল্লাহ। ২৯:৬৫ আয়াতে জাহাজে উঠে তারা আল্লাহকে ডাকে খাঁটি মনে। বিপন্ন মানুষের দোয়ার কথা আছে ৬:৪০, ৬:৬৩ ও ২৭:৬২ আয়াতের আলোচনায়, তাই এখানে আবার বলার দরকার নেই। এ আয়াতের নতুন কথা উদ্ধারের ওপারে। যে ডুবে মরা আর ধ্বংসের ভয় তাদের ছিল, তা থেকে বাঁচিয়ে তিনি তাদের ডাঙায় আনেন। তারপর তাদের কেউ কেউ কেমন হলো, তা বলে দেয় একটিমাত্র শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Faithful, or Only Fair-Spoken",
          "bn": "বিশ্বস্ত, নাকি শুধু মুখে ভালো"
        },
        "p": [
          {
            "en": "Fa-minhum muqtasid: some of them keep a middle course. Is the word praise? Some say yes. Ibn 'Abbas (RA), as al-Qurtubi reports him, said it is he who fulfils what he pledged to Allah at sea, and an-Naqqash explained it as being just in the pledge and keeping it on land. Al-Baghawi explains it the same way, adding that he stood firm in his faith. Al-Hasan's gloss is close: a believer who holds to tawhid and obedience.",
            "bn": "ফামিনহুম মুকতাসিদ: তাদের কেউ কেউ মাঝপথ ধরে চলে। শব্দটা কি প্রশংসার? এক মতে, হ্যাঁ। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, এ সেই লোক, যে সাগরে আল্লাহকে দেওয়া কথা পূরণ করে। নাক্কাশের ব্যাখ্যায় সে অঙ্গীকারে ন্যায়নিষ্ঠ, ডাঙায় উঠেও কথা রাখে। বাগাভীর ব্যাখ্যাও এমনই, সঙ্গে তিনি বলেন, সে নিজের ঈমানে অটল রইল। হাসানের কথাও কাছাকাছি: এমন মুমিন, যে তাওহীদ ও আনুগত্য আঁকড়ে থাকে।"
          },
          {
            "en": "Another reading hears something hollow. Mujahid said: moderate in speech, while hiding disbelief. At-Tabari takes this as his own explanation, moderate in what he says and in acknowledging his Lord, yet concealing disbelief in Him. Al-Baghawi reports a related sense from al-Kalbi: moderate in speech, meaning one of the disbelievers, since some of them were harsher in what they said and went further in fabrication than others. On Mujahid's reading the tongue came ashore changed and the heart did not.",
            "bn": "আরেক মতে শব্দটার ভেতরটা ফাঁপা। মুজাহিদ বলেন, সে কথায় মধ্যপন্থী, কিন্তু মনে কুফর লুকিয়ে রাখে। তাবারী এটাকেই নিজের ব্যাখ্যা হিসেবে নেন: কথায় আর রবকে স্বীকার করায় সে মধ্যপন্থী, অথচ ভেতরে তাঁর প্রতি কুফর গোপন। বাগাভী কালবীর কাছ থেকে কাছাকাছি একটা অর্থ আনেন: কথায় মধ্যপন্থী, অর্থাৎ কাফিরদেরই একজন। কারণ তাদের কেউ কেউ ছিল অন্যদের চেয়ে কথায় কড়া, মিথ্যা রটনায় আরও বাড়াবাড়ি করা। মুজাহিদের ব্যাখ্যা ধরলে মুখ বদলে ডাঙায় উঠেছে, মন বদলায়নি।"
          },
          {
            "en": "Then there is Ibn Zayd. At-Tabari quotes him as saying that the muqtasid is one who is on a sound footing in the matter; Ibn Kathir gives his view as the one who is middling in deeds. So a single word has been heard as a promise kept, as faith, as mild speech over denial, and as ordinary effort. The commentaries hand these down with no agreed answer, and this reflection does not choose among them.",
            "bn": "এরপর আছেন ইবন যায়দ। তাবারী তাঁর কথা এভাবে আনেন: মুকতাসিদ সে, যে ব্যাপারটায় ভালো অবস্থার উপর আছে। ইবন কাসীর তাঁর মত জানান এভাবে: আমলে যে মাঝামাঝি। তাহলে একই শব্দে কেউ শুনেছেন রাখা কথা, কেউ ঈমান, কেউ কুফর ঢাকা নরম ভাষা, কেউ সাধারণ মাপের চেষ্টা। তাফসীরগুলো মতগুলো তুলে দেয়, সর্বসম্মত কোনো উত্তর দেয় না। এ আলোচনাও কোনো একটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Middling Is a Reproach",
          "bn": "মাঝামাঝি থাকাও যখন তিরস্কার"
        },
        "p": [
          {
            "en": "Ibn Kathir takes Ibn Zayd's sense and thinks it through. The same word stands in 35:32, beside the one who wrongs himself and the one who is foremost in good deeds, and there, he says, it means the middling in deeds. It may be meant here too, but then it comes as a rebuke. These people had witnessed those terrors, those immense matters and dazzling signs at sea, and had then been given the gift of rescue.",
            "bn": "ইবন কাসীর ইবন যায়দের অর্থটা ধরে আরও ভাবেন। একই শব্দ আছে ৩৫:৩২ আয়াতে, নিজের উপর জুলুমকারী আর নেক কাজে অগ্রগামীর পাশে। তাঁর মতে সেখানে অর্থ আমলে মাঝামাঝি। এখানেও সে অর্থ হতে পারে, তবে তখন কথাটা আসে তিরস্কার হয়ে। এ মানুষগুলো সাগরে সেই বিভীষিকা, সেই বিশাল সব ব্যাপার আর চোখধাঁধানো নিদর্শন নিজের চোখে দেখেছে। তারপর পেয়েছে বেঁচে ফেরার নিয়ামত।"
          },
          {
            "en": "Such a person, he continues, ought to have answered with complete work, persistence in worship and haste towards good deeds; whoever is only middling after that has, in this situation, fallen short. He closes with wa-llahu a'lam, and Allah knows best, and offers this as a possibility. It is a searching thought. What is a middle rank in 35:32 would be a shortfall here, because of what the person had just been shown.",
            "bn": "ইবন কাসীর বলেন, এমন মানুষের উচিত ছিল পূর্ণ আমল দিয়ে, ইবাদতে লেগে থেকে আর নেক কাজে ছুটে গিয়ে এর জবাব দেওয়া। এত কিছুর পরও যে কেবল মাঝামাঝি, এ অবস্থায় সে ঘাটতি করেছে। শেষে তিনি বলেন ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন। কথাটা তিনি রাখেন সম্ভাবনা হিসেবে। তবু কথাটা মনে বিঁধে থাকে। ৩৫:৩২ আয়াতে যা মাঝের স্তর, এখানে তা-ই হবে ঘাটতি, কারণ মানুষটা এইমাত্র এত কিছু দেখে এসেছে।"
          },
          {
            "en": "As-Sa'di and the Muyassar reach a similar place by a shorter road. As-Sa'di says the rescued divided into two groups, and the muqtasid group did not give Allah thanks in full measure; they are sinners who wrong themselves. The Muyassar says the same of the middling one, whose thanks to Allah was not complete. On this reading they are not charged with returning to partners, as the passengers of 29:65 are. Their fault is quieter: the thanks fell short.",
            "bn": "সা'দী ও মুয়াসসার প্রায় একই জায়গায় পৌঁছান, আরও ছোট পথে। সা'দী বলেন, উদ্ধার পাওয়া লোকেরা দুই দলে ভাগ হয়ে গেল। মুকতাসিদ দল আল্লাহর শুকরিয়া পুরোপুরি আদায় করেনি, তারা গুনাহগার, নিজেদের উপর জুলুমকারী। মুয়াসসারও মাঝামাঝি লোকটির কথা একইভাবে বলে, আল্লাহর প্রতি তার শুকরিয়া পূর্ণ হয়নি। এ ব্যাখ্যায় তাদের বিরুদ্ধে আবার শরিক করার অভিযোগ নেই, যেমন আছে ২৯:৬৫ আয়াতের যাত্রীদের বেলায়। তাদের দোষটা চুপচাপ ধরনের: শুকরিয়ায় কমতি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Vow That Was Kept",
          "bn": "যে কথা রাখা হয়েছিল"
        },
        "p": [
          {
            "en": "Al-Baghawi attaches a name to the praising sense. The verse came down, he says, about Ikrimah ibn Abi Jahl (RA), who fled to the sea in the year of the conquest of Makkah, met a violent wind, and vowed that if Allah saved him he would go back and put his hand in the hand of Muhammad ﷺ; he returned, and became a good Muslim. Al-Baghawi gives no chain or grading, and the reflection on 29:64 tells the story. No commentary read here cites a hadith of the Prophet ﷺ on this verse.",
            "bn": "প্রশংসার অর্থটার সঙ্গে বাগাভী একটি নাম জুড়ে দেন। তিনি বলেন, আয়াতটি নাযিল হয়েছে ইকরিমা ইবন আবি জাহল (রাঃ) সম্পর্কে। মক্কা বিজয়ের বছর তিনি সাগরে পালিয়ে যান। প্রচণ্ড বাতাসে পড়ে তিনি কথা দেন, আল্লাহ বাঁচালে ফিরে গিয়ে মুহাম্মাদ ﷺ-এর হাতে হাত রাখবেন। তিনি ফিরে আসেন এবং ভালো মুসলিম হন। বাগাভী কোনো সনদ বা মান উল্লেখ করেননি, ঘটনাটি বলা আছে ২৯:৬৪ আয়াতের আলোচনায়। এখানে পড়া কোনো তাফসীর এ আয়াতে নবী ﷺ-এর কোনো হাদিস আনেনি।"
          },
          {
            "en": "If some are muqtasid, what of the rest? Al-Qurtubi records the view that part of the sentence has been left out: among them is a muqtasid, and among them is a disbeliever. The missing half is shown by the clause that follows, about those who deny His signs. As-Sa'di and the Muyassar likewise speak of a second group, which denies Allah's favour. The verse names the one and lets the listener find the other in its next breath.",
            "bn": "কেউ কেউ যদি মুকতাসিদ হয়, বাকিরা কী? কুরতুবী একটি মত লিখে রাখেন যে বাক্যের একটা অংশ উহ্য আছে: তাদের কেউ মুকতাসিদ, আর কেউ কাফির। উহ্য অংশটা ধরিয়ে দেয় পরের কথাটুকু, যেখানে তাঁর নিদর্শন অস্বীকারকারীদের কথা আছে। সা'দী ও মুয়াসসারও দ্বিতীয় এক দলের কথা বলেন, যারা আল্লাহর নিয়ামত অস্বীকার করে। এক দলের কথা আয়াত মুখে বলে, অন্য দলকে শ্রোতা খুঁজে পান ঠিক পরের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Khattar, the Worst of Treachery",
          "bn": "খাত্তার: জঘন্যতম বিশ্বাসঘাতক"
        },
        "p": [
          {
            "en": "The reflection on 31:31 set sabbar shakur against khattar kafur and left the second pair to this verse. Khattar comes from khatr, which in the usage of the Arabs, at-Tabari says, is the ugliest treachery; al-Baghawi and al-Qurtubi call it the worst. The commentators quote 'Amr ibn Ma'dikarib, who told his hearer that had he seen Abu 'Umayr, he would have filled both hands with treachery and khatr. Mujahid, al-Hasan and Qatada gloss khattar as the treacherous one, and al-Qurtubi cites al-Mawardi that this is the view of the majority.",
            "bn": "৩১:৩১ আয়াতের আলোচনায় সাব্বার শাকূরের বিপরীতে ছিল খাত্তার কাফূর, আর দ্বিতীয় জোড়াটার অর্থ রাখা হয়েছিল এ আয়াতের জন্য। খাত্তার এসেছে খাতর থেকে। তাবারী বলেন, আরবদের ভাষায় এর মানে সবচেয়ে কুৎসিত বিশ্বাসঘাতকতা। বাগাভী ও কুরতুবী বলেন সবচেয়ে খারাপ বিশ্বাসঘাতকতা। তাফসীরকারেরা আমর ইবন মা'দীকারিবের একটি পঙ্‌ক্তি আনেন। শ্রোতাকে তিনি বলেন, আবু উমাইরকে দেখলে তুমি বিশ্বাসঘাতকতা আর খাতরে দুহাত ভরে ফেলতে। মুজাহিদ, হাসান ও কাতাদা খাত্তারের অর্থ করেন বিশ্বাসঘাতক। কুরতুবী মাওয়ার্দীর কথা আনেন যে এটাই অধিকাংশের মত।"
          },
          {
            "en": "Ibn Kathir makes it a habit: the one who breaks his pledge every time he gives one. In one of at-Tabari's reports Qatada says it in a few words: the one who betrays his pledge. There is a second gloss. Ibn 'Abbas (RA), in at-Tabari, explains the phrase as every ungrateful denier, and al-Qurtubi reports the denier from 'Atiyya. The Muyassar's wording of the whole phrase carries both notes: treacherous, a breaker of the pledge, and a denier of the favours Allah has given him.",
            "bn": "ইবন কাসীর একে দেখান অভ্যাস হিসেবে: যতবার অঙ্গীকার করে, ততবারই যে তা ভাঙে। তাবারীর একটি বর্ণনায় কাতাদা অল্প কথায় বলেন: যে নিজের অঙ্গীকারে বিশ্বাসঘাতকতা করে। দ্বিতীয় একটা অর্থও আছে। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) কথাটার ব্যাখ্যা করেন, প্রত্যেক অকৃতজ্ঞ অস্বীকারকারী। কুরতুবীও আতিয়্যার কাছ থেকে অস্বীকারকারী অর্থটা আনেন। পুরো কথাটার অর্থ করতে গিয়ে মুয়াসসার দুটো দিকই রাখে: সে বিশ্বাসঘাতক, অঙ্গীকার ভাঙে, আর আল্লাহ তাকে যে নিয়ামত দিয়েছেন তা অস্বীকার করে।"
          },
          {
            "en": "But how does a passenger betray Him who saved him? As-Sa'di answers: he had pledged to his Lord, if You save us from the sea and its hardship we will surely be among the thankful, and then he betrayed the pledge and did not fulfil it. The passengers of 10:22 make nearly the same vow. Kafur completes the picture. At-Tabari explains it as denying favours and giving no thanks for them, and Ibn Kathir adds that he lets himself forget them.",
            "bn": "কিন্তু যিনি বাঁচালেন, তাঁর সঙ্গে যাত্রী বিশ্বাসঘাতকতা করে কীভাবে? সা'দী জবাব দেন: সে রবকে কথা দিয়েছিল, সাগর আর তার বিপদ থেকে আমাদের বাঁচালে আমরা অবশ্যই কৃতজ্ঞদের দলে থাকব। তারপর সে কথা ভাঙল, পূরণ করল না। ১০:২২ আয়াতের যাত্রীরা প্রায় একই কথা দেয়। ছবিটা পূর্ণ করে কাফূর শব্দটি। তাবারীর ব্যাখ্যায় সে নিয়ামত অস্বীকার করে, তার জন্য শুকরিয়াও করে না। ইবন কাসীর যোগ করেন, সে নিয়ামতগুলো ভুলে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying What a Sign Proves",
          "bn": "নিদর্শনের প্রমাণটুকু না মানা"
        },
        "p": [
          {
            "en": "The last clause says yajhadu bi-ayatina, and al-Qurtubi draws a line at that small bi-. To deny the signs, without it, is to deny the things themselves; to deny with it is to deny what they point to. At-Tabari's gloss fits: the signs here are Our proofs and arguments. The Muyassar names what they prove, the perfection of Allah's power and His oneness. So the person described need not claim there was no storm. He can grant the wave and still refuse what it showed him.",
            "bn": "শেষ কথাটায় আছে ইয়াজহাদু বিআয়াতিনা, আর ওই ছোট্ট 'বি'-র উপর কুরতুবী একটা দাগ টানেন। 'বি' ছাড়া নিদর্শন অস্বীকার মানে জিনিসগুলোকেই অস্বীকার করা। 'বি' সহ অস্বীকার মানে জিনিসগুলো যা প্রমাণ করে তা না মানা। তাবারীর ব্যাখ্যাও এর সঙ্গে মেলে: এখানে নিদর্শন মানে আমার দলিল ও প্রমাণ। সেগুলো কী প্রমাণ করে, মুয়াসসার তা বলে দেয়: আল্লাহর কুদরতের পূর্ণতা আর তাঁর একত্ব। তাই এ মানুষকে বলতে হয় না যে ঝড় হয়নি। ঢেউয়ের কথা সে মেনে নিতে পারে, তবু ঢেউ তাকে যা দেখিয়েছে তা না মানতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Shore Does to Promises",
          "bn": "ডাঙায় উঠে কথার কী হয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes idolaters at sea and what became of them on land. It licenses nothing against any living person or community, and it gives no one the right to judge another's prayer in distress: to call it false, or to decide that a neighbour who wept in a hospital corridor and later went quiet is khattar. What was in that prayer is known to Allah. The pattern is there for each reader to check against one life, their own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সাগরে থাকা মুশরিকদের কথা বলছে, আর ডাঙায় উঠে তাদের কী হলো সে কথা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। বিপদে পড়া অন্য কারও দোয়া বিচার করার অধিকারও কাউকে দেয় না। সে দোয়াকে মিথ্যা বলা যাবে না। যে প্রতিবেশী হাসপাতালের বারান্দায় কেঁদেছিলেন, পরে চুপ হয়ে গেছেন, তাঁকে খাত্তার ঠাওরানোও যাবে না। সে দোয়ায় কী ছিল, আল্লাহ জানেন। প্রত্যেক পাঠক এ ছবি মিলিয়ে দেখবেন একটাই জীবনের সঙ্গে, নিজের জীবন।"
          },
          {
            "en": "Most of us have prayed under some wave: a test result, a late call, a child's fever. Something was promised then. As-Sa'di ends with a question: does anything befit those whom Allah saved from this hardship except to stand fully in thanks for His favours? Between full thanks and betrayal lies the stretch where many promises settle, growing a little lighter each month. So recall one rescue and the words that went with it, see what is left of them on shore, and do one part of it today, while the sea is calm.",
            "bn": "আমরা প্রায় সবাই কোনো না কোনো ঢেউয়ের নিচে দোয়া করেছি: একটা রিপোর্ট, গভীর রাতের ফোন, সন্তানের জ্বর। তখন কিছু একটা কথা দিয়েছিলাম। সা'দী শেষ করেন প্রশ্ন দিয়ে: আল্লাহ যাদের এই বিপদ থেকে বাঁচালেন, তাঁর নিয়ামতের পূর্ণ শুকরিয়ায় দাঁড়ানো ছাড়া আর কিছু কি তাদের মানায়? পূর্ণ শুকরিয়া আর বিশ্বাসঘাতকতার মাঝখানে লম্বা একটা জায়গা আছে। অনেক কথা সেখানেই থিতিয়ে পড়ে, মাসে মাসে একটু করে হালকা হয়। তাই একটি উদ্ধারের কথা মনে করুন, তখন কী বলেছিলেন তা-ও। ডাঙায় উঠে তার কতটুকু বাকি আছে দেখুন। তারপর সাগর শান্ত থাকতেই আজ তার একটা অংশ করে ফেলুন।"
          }
        ]
      }
    ]
  },
  "31:33": {
    "sections": [
      {
        "h": {
          "en": "A Father's Surah Turns Outward",
          "bn": "ছেলের পর ডাক পড়ল সবার"
        },
        "p": [
          {
            "en": "Earlier in this surah a father speaks to one child. Three times Luqman says ya bunayya, my dear son, in 31:13, 31:16 and 31:17. Near the end the call widens: ya ayyuha an-nas, O mankind, the only place where this surah calls out to all people. Its thirty Arabic words give two commands, to fear your Lord and to dread a Day; then a reason, that Allah's promise is true; then two prohibitions, about the life of this world and about al-gharur, the deceiver.",
            "bn": "এ সূরার আগের অংশে একজন বাবা কথা বলেছেন একটিমাত্র সন্তানের সঙ্গে। লুকমান তিনবার ডেকেছেন ইয়া বুনাইয়া, হে আমার প্রিয় ছেলে: ৩১:১৩, ৩১:১৬ ও ৩১:১৭ আয়াতে। শেষের কাছে এসে ডাকটা ছড়িয়ে যায়: ইয়া আইয়ুহান নাস, হে মানুষ। গোটা সূরায় সব মানুষকে এভাবে ডাকা হয়েছে শুধু এখানেই। ত্রিশটি আরবি শব্দে আগে আসে দুটি আদেশ: তোমাদের রবকে ভয় করো, আর ভয় করো এক দিনকে। তারপর কারণ: আল্লাহর ওয়াদা সত্য। তারপর দুটি নিষেধ, একটি দুনিয়ার জীবন নিয়ে, অন্যটি আল-গারূর বা প্রতারককে নিয়ে।"
          },
          {
            "en": "Who is being called? At-Tabari hears the mushrikun of Quraysh: fear Allah, he paraphrases, and be afraid that His anger may come down on you on that Day. Al-Qurtubi says the words mean the disbeliever and the believer alike, and he glosses the command as fear Him and hold Him to be one. Ma'arif al-Qur'an describes the same audience: people in general, believing and disbelieving. The verse describes a Day and gives a warning, and it licenses nothing against any living person or community.",
            "bn": "ডাকা হচ্ছে কাকে? তাবারীর মতে কুরাইশের মুশরিকদের। তাঁর ভাষায় কথাটা এমন: আল্লাহকে ভয় করো, আর ভয় করো যে সেদিন তাঁর ক্রোধ তোমাদের উপর নেমে আসতে পারে। কুরতুবী বলেন, কাফির ও মুমিন দুজনকেই বলা হচ্ছে। আদেশটির অর্থ তিনি করেন: তাঁকে ভয় করো আর তাঁকে এক বলে মানো। মাআরিফুল কুরআনও শ্রোতার পরিচয় দেয় একইভাবে: সাধারণ মানুষ, বিশ্বাসী ও অবিশ্বাসী সবাই। আয়াতটি একটি দিনের বর্ণনা দেয়, আর সাবধান করে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lord Who Raised You",
          "bn": "যে রব আপনাকে লালন করেছেন"
        },
        "p": [
          {
            "en": "Why rabbakum, your Lord, rather than the name Allah? Ma'arif al-Qur'an stops at the choice. The Lord is He who nourishes, sustains and cherishes, so this is not the fear a person has of a beast or an enemy. It is the awe that greatness places in the heart, and the commentary compares it to what a son feels before his father and a student before his teacher. Neither of those two means him harm, yet their standing makes him obey.",
            "bn": "আল্লাহ নামটি না বলে রাব্বাকুম, তোমাদের রব, বলা হলো কেন? মাআরিফুল কুরআন এই শব্দচয়নের কাছে একটু থামে। রব তিনিই, যিনি খাওয়ান, বাঁচিয়ে রাখেন, আদরে লালন করেন। তাই হিংস্র পশু বা শত্রুকে মানুষ যেভাবে ভয় পায়, এ ভয় তেমন নয়। মহান কারও সামনে মনে যে সম্ভ্রম জাগে, এ হলো তা-ই। বাবার সামনে ছেলের, শিক্ষকের সামনে ছাত্রের যে অনুভূতি, তাফসীরটি তার সঙ্গেই তুলনা দেয়। ওই দুজনের কেউ তার ক্ষতি চান না, তবু তাঁদের মর্যাদাই তাকে কথা মানায়।"
          },
          {
            "en": "As-Sa'di defines the taqwa commanded here as carrying out what Allah orders and leaving what He forbids, and the Muyassar explains it in nearly the same way. Turning a servant's attention to the frightening Day, as-Sa'di adds, strengthens him and makes taqwa easier for him. This belongs to Allah's mercy towards His servants: He commands them to the thing in which their happiness lies, promises them reward for it and warns them of punishment. Read his way, the warning is itself a kindness.",
            "bn": "এখানে যে তাকওয়ার আদেশ, সা'দী তার অর্থ করেন আল্লাহর হুকুম পালন করা আর তাঁর নিষেধ ছেড়ে দেওয়া। মুয়াসসারের ব্যাখ্যাও প্রায় একই। সা'দী আরও লেখেন, বান্দার নজর ভয়ের এই দিনটার দিকে ফেরালে সে শক্তি পায়, তাকওয়ার পথ তার জন্য সহজ হয়। এ হলো বান্দাদের প্রতি আল্লাহর রহমত: যে কাজে তাদের সুখ, তিনি তারই আদেশ দেন, তার জন্য সওয়াবের ওয়াদা করেন, আর শাস্তি থেকে সাবধান করেন। তাঁর মতো করে পড়লে সতর্কবাণীটাও এক ধরনের দয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Avail Denies",
          "bn": "কাজে না আসার মানে"
        },
        "p": [
          {
            "en": "La yajzi walidun 'an waladih: no father will avail his child. Al-Baghawi gives the verb two short glosses, la yaqdi, he will not settle, and la yughni, he will not avail. At-Tabari and the Muyassar use the second. The verb is weighed at length in the reflection on 2:48, where the same denial is made of any soul for another. What this page finds new here is who stands inside it. The verse passes over strangers and allies and names two people who would be expected to try.",
            "bn": "লা ইয়াজযী ওয়ালিদুন আন ওয়ালাদিহ: কোনো বাবা তার সন্তানের কাজে আসবে না। বাগাভী ক্রিয়াটির দুটি ছোট অর্থ দেন: লা ইয়াকদী, অর্থাৎ সে মিটিয়ে দেবে না, আর লা ইউগনী, অর্থাৎ সে কাজে আসবে না। তাবারী ও মুয়াসসার নেন দ্বিতীয়টি। ক্রিয়াটির লম্বা আলোচনা আছে ২:৪৮ আয়াতের পাতায়, যেখানে একই কথা বলা হয়েছে যেকোনো মানুষের বেলায়। এ পাতার চোখে এখানে নতুন হলো, কাদের নাম নেওয়া হয়েছে। অচেনা মানুষ বা মিত্রদের কথা আয়াত তোলেনি। নাম নিয়েছে এমন দুজনের, যারা চেষ্টা করবে বলেই সবাই আশা করে।"
          },
          {
            "en": "Ibn Kathir imagines a ransom: if the father wished to give himself in his son's place it would not be accepted from him, and if the son wished to give himself for his father, it would not be accepted from him either. As-Sa'di thinks of the record: neither one adds to the other's good deeds or takes away from his bad deeds, since each servant's work is finished and his recompense is settled. Al-Baghawi brings one sentence from Ibn 'Abbas (RA): every person is concerned with himself.",
            "bn": "ইবন কাসীর ভাবেন মুক্তিপণের কথা: বাবা যদি ছেলের বদলে নিজেকে দিতে চাইতেন, তা তাঁর কাছ থেকে কবুল হতো না। ছেলে যদি বাবার বদলে নিজেকে দিতে চাইত, তার কাছ থেকেও হতো না। সা'দী ভাবেন আমলনামার কথা: একজন অন্যজনের নেকি বাড়াতে পারে না, গুনাহও কমাতে পারে না। কারণ প্রত্যেক বান্দার আমল তখন শেষ, তার প্রতিদানও স্থির হয়ে গেছে। বাগাভী আনেন ইবন আব্বাস (রাঃ)-এর একটি বাক্য: প্রত্যেক মানুষ নিজেকে নিয়েই চিন্তিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Halves, Two Shapes",
          "bn": "দুই অংশের দুই গড়ন"
        },
        "p": [
          {
            "en": "The verse does not simply say the same thing twice. Ma'arif al-Qur'an points to two changes in the second half. The father's side is a verbal sentence, la yajzi walidun. The child's side is a nominal one, wa la mawludun huwa jazin 'an walidihi, and a nominal sentence is the more emphatic of the two. The commentary finds a hint here: a father's love for his children, it says, is more intense than theirs for him. Help is denied on both sides, but the child's inability is the one stated with added force.",
            "bn": "আয়াতটি একই কথা দুবার বলেনি। দ্বিতীয় অংশে মাআরিফুল কুরআন দুটি বদল দেখায়। বাবার দিকের বাক্যটি শুরু ক্রিয়া দিয়ে: লা ইয়াজযী ওয়ালিদুন। সন্তানের দিকের বাক্যটি দাঁড়িয়ে আছে বিশেষ্যের উপর: ওয়ালা মাওলূদুন হুয়া জাযিন আন ওয়ালিদিহ। আরবিতে এই দ্বিতীয় ধরনের বাক্যে জোর বেশি। তাফসীরটি এতে একটা ইশারা খুঁজে পায়। তার কথায়, সন্তানের প্রতি বাবার টান যত গভীর, বাবার প্রতি সন্তানের টান ততটা হয় না। কাজে আসার কথা দুই দিকেই নাকচ হয়েছে, তবে সন্তানের অক্ষমতার কথাটাই বলা হয়েছে বাড়তি জোর দিয়ে।"
          },
          {
            "en": "The second change is the noun. Walad, used in the first half, is general and takes in the children of one's children as well. Mawlud, one who was born, means a person's own child. So, as Ma'arif puts it, the verse is virtually saying that if a man's own son cannot avail him, hopes placed in a grandson or great-grandson are futile. The remark about love is a generalisation, not a measure of any one family.",
            "bn": "দ্বিতীয় বদলটি শব্দে। প্রথম অংশের ওয়ালাদ শব্দটি ব্যাপক, তাতে সন্তানের সন্তানেরাও পড়ে। মাওলূদ মানে যার জন্ম হয়েছে, অর্থাৎ মানুষের একেবারে নিজের সন্তান। মাআরিফের ভাষায় আয়াতটি যেন বলছে, নিজের ছেলেই যখন কাজে আসবে না, তখন নাতি বা নাতির ছেলের উপর ভরসা করা বৃথা। ভালোবাসা নিয়ে কথাটা এ তাফসীরের সাধারণ মন্তব্য, কোনো একটি পরিবারকে মাপার দাঁড়িপাল্লা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi Asks About Two Hadiths",
          "bn": "দুটি হাদীস নিয়ে কুরতুবীর প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a difficulty many readers will feel. If no child avails a parent, what of two sayings of the Prophet ﷺ? One concerns a Muslim who loses three children before they come of age: the Fire will not touch him except to fulfil an oath. The other concerns a person tested with daughters who is good to them, and they become a screen for him from the Fire. Al-Bukhari records a form of each (1251 and 1418). Each is quoted in a sister wording, the first in the reflection on 19:71, the second in the one on 16:59.",
            "bn": "কুরতুবী এমন একটা প্রশ্ন তোলেন, যা অনেক পাঠকের মনেই আসবে। সন্তান যদি বাবা-মায়ের কাজে না-ই আসে, তাহলে নবী ﷺ-এর দুটি কথার কী হবে? একটি এমন মুসলিমকে নিয়ে, যার তিনটি সন্তান সাবালক হওয়ার আগেই মারা গেছে। শপথ পূরণের জন্য যতটুকু, তার বাইরে আগুন তাকে ছোঁবে না। অন্যটি এমন মানুষকে নিয়ে, যাকে মেয়েদের দিয়ে পরীক্ষা করা হয়েছে, আর সে তাদের সঙ্গে ভালো ব্যবহার করেছে। সেই মেয়েরাই আগুন থেকে তার আড়াল হবে। বুখারী দুটিরই কোনো না কোনো রূপ এনেছেন (১২৫১ ও ১৪১৮)। কাছাকাছি শব্দে প্রথমটির উদ্ধৃতি আছে ১৯:৭১ আয়াতের পাতায়, দ্বিতীয়টির ১৬:৫৯ আয়াতের পাতায়।"
          },
          {
            "en": "He answers that the verse means a father does not carry his child's sin, nor a child his father's, and neither is held to account for the other. The hadiths mean that the reward for patience at a death, and for kindness to daughters, screens the servant from the Fire, and that the child goes ahead of him to the Garden. As this page understands him, what screens the parent is still something the parent did: bearing a loss with patience, or raising a daughter with kindness.",
            "bn": "তিনি উত্তর দেন, আয়াতের অর্থ হলো, বাবা সন্তানের গুনাহ বইবে না, সন্তানও বাবার গুনাহ বইবে না, আর একজনের জন্য অন্যজনকে ধরা হবে না। আর হাদীস দুটির অর্থ হলো, মৃত্যুতে সবর করার এবং মেয়েদের সঙ্গে ভালো ব্যবহারের সওয়াব বান্দাকে আগুন থেকে আড়াল করে, আর সন্তান তার আগে জান্নাতে পৌঁছে যায়। এ পাতা তাঁর কথা যেভাবে বোঝে, বাবা-মাকে যা আড়াল করছে, তা তাঁদের নিজেদেরই আমল: সবর করে শোক সওয়া, কিংবা স্নেহ দিয়ে মেয়েকে মানুষ করা।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whom Does This Hold?",
          "bn": "এ কথা কাদের বেলায় খাটে?"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an meets a similar question by narrowing the case. Parents will intercede for their children, it says, and children for their parents. It cites 52:21, where believers' offspring who followed them in faith are joined to them, and 13:23, where people enter the gardens with the righteous among their fathers, spouses and offspring. From these it concludes, referring to Mazhari, that the rule in 31:33 operates only where one of the two is a believer and the other is not.",
            "bn": "মাআরিফুল কুরআন কাছাকাছি একটা প্রশ্নের জবাব দেয় আয়াতের ক্ষেত্রটা ছোট করে এনে। সেখানে বলা হয়েছে, বাবা-মা সন্তানের জন্য সুপারিশ করবে, সন্তানও বাবা-মায়ের জন্য। প্রমাণ হিসেবে আনে ৫২:২১, যেখানে ঈমানে অনুসরণকারী সন্তানদের মুমিনদের সঙ্গে মিলিয়ে দেওয়া হয়। আনে ১৩:২৩, যেখানে মানুষ জান্নাতে ঢোকে তাদের নেককার বাবা-দাদা, স্বামী-স্ত্রী ও সন্তানদের সঙ্গে। এগুলো থেকে মাযহারীর বরাতে তাফসীরটি এই সিদ্ধান্তে আসে: দুজনের একজন মুমিন আর অন্যজন মুমিন না হলে তবেই ৩১:৩৩ আয়াতের বিধান খাটে।"
          },
          {
            "en": "Others phrase it more widely. As-Sa'di says that on that Day each one is concerned with nobody but himself. At-Tabari, addressing the mushrikun of Quraysh, says the matter will rest with One who cannot be overpowered, before whom intercession and other means will not help, except one: righteous deeds sent ahead in this world. So the line falls in different places: al-Qurtubi speaks of sins carried, Ma'arif of faith not shared, at-Tabari of everything but one's own deeds. This page sets the answers side by side without choosing. How intercession by Allah's leave fits such verses is discussed under 2:48.",
            "bn": "অন্যদের কথা আরও ব্যাপক। সা'দী বলেন, সেদিন প্রত্যেকে কেবল নিজেকে নিয়েই চিন্তিত থাকবে। তাবারীর মতে এখানে কুরাইশের মুশরিকদের ডাকা হচ্ছে। তাদের উদ্দেশে তিনি বলেন, বিষয়টি থাকবে এমন একজনের হাতে, যাঁকে কেউ হারাতে পারে না। তাঁর কাছে সুপারিশ বা অন্য কোনো উপায় কাজে আসবে না, একটি ছাড়া: দুনিয়ায় আগেভাগে পাঠানো নেক আমল। তাই সীমারেখাটা পড়ে একেক জায়গায়: কুরতুবী বলেন অন্যের গুনাহ বওয়ার কথা, মাআরিফ বলে ঈমান আলাদা হওয়ার কথা, তাবারী বলেন নিজের আমল ছাড়া আর সবকিছুর কথা। এ পাতা উত্তরগুলো পাশাপাশি রাখে, কোনোটি বেছে নেয় না। আল্লাহর অনুমতিতে যে সুপারিশ, তা এমন আয়াতের সঙ্গে কীভাবে মেলে, সে কথা আছে ২:৪৮ আয়াতের পাতায়।"
          },
          {
            "en": "None of these commentaries uses the verse to announce where a particular father, mother or child will end, and no reader may do so either. Perhaps someone you love did not share your faith, or has left it. The verse names neither them nor you. It is a warning to the living about their own preparation, and the knowledge of every soul's end stays with Allah. The reflection on 13:23 speaks to homes where faith is not shared.",
            "bn": "কোনো নির্দিষ্ট বাবা, মা বা সন্তানের শেষ পরিণতি কী হবে, এই তাফসীরগুলোর কোনোটিই এ আয়াত দিয়ে তা ঘোষণা করে না। কোনো পাঠকেরও সে অধিকার নেই। হয়তো আপনার ভালোবাসার কোনো মানুষ আপনার ঈমানের সঙ্গী ছিলেন না, কিংবা তা ছেড়ে গেছেন। আয়াতটি তাঁর নামও নেয়নি, আপনার নামও না। এটি জীবিতদের প্রতি সতর্কবাণী, তাদের নিজেদের প্রস্তুতি নিয়ে। কার শেষ কোথায়, সে জ্ঞান আল্লাহর কাছেই থাকে। যে ঘরে সবার ঈমান এক নয়, তাদের জন্য কিছু কথা আছে ১৩:২৩ আয়াতের পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Grief Is Yours",
          "bn": "শোকটা যদি আপনার হয়"
        },
        "p": [
          {
            "en": "A parent who has buried a child may find this verse hard to hear. This page would point to what it leaves unsaid. It does not say that love ends, that families never meet again, or that tears are wasted; 52:21 and 13:23 speak of families gathered, on the terms those verses give. It says that no one can stand in for another on that Day. A son or daughter who misses a parent can hear it the same way. The verse asks nobody to love less, and nobody should use it to correct a person who is mourning.",
            "bn": "যে বাবা-মা সন্তানকে কবরে রেখে এসেছেন, এ আয়াত শুনতে তাঁদের কষ্ট হতে পারে। আয়াতটি কী বলেনি, এ পাতা সেদিকে একটু নজর দিতে বলে। বলেনি যে ভালোবাসা ফুরিয়ে যায়, বলেনি যে পরিবারের আর দেখা হবে না, বলেনি যে চোখের পানি বৃথা। ৫২:২১ ও ১৩:২৩ আয়াতে বরং পরিবারের একত্র হওয়ার কথা আছে, ওই আয়াতগুলোতে বলা শর্ত মেনে। এ আয়াত বলে শুধু এটুকু: সেদিন একজনের জায়গায় আরেকজন দাঁড়াতে পারবে না। বাবা বা মাকে হারিয়ে যে সন্তান কষ্টে আছেন, তিনিও কথাটা এভাবেই শুনতে পারেন। আয়াত কাউকে কম ভালোবাসতে বলে না। শোকে থাকা মানুষকে শুধরে দিতে এ আয়াত তুলে ধরাও কারও উচিত নয়।"
          },
          {
            "en": "Sahih Muslim (2635) has a narration, without separate grading, that no commentary read here ties to this verse. Abu Hassan, who had lost two sons, asked Abu Hurayrah (RA) for a comforting hadith of the Prophet ﷺ. He answered: \"Small children are the fowls of Paradise. If one of them meets his father (or he said his parents) he would take hold of his cloth, or he said with his hand as I take hold of the hem of your cloth (with my hand). And he (the child) would not take off (his hand) from it until Allah causes his father to enter Paradise.\"",
            "bn": "সহীহ মুসলিমের একটি হাদীস (২৬৩৫) শুরু হয় এমনই এক বাবাকে দিয়ে, যদিও এখানে পড়া তাফসীরগুলোর কোনোটি একে এ আয়াতের সঙ্গে জোড়েনি। আবু হাসসান আবু হুরায়রা (রাঃ)-কে জানালেন, তাঁর দুটি ছেলে মারা গেছে। তিনি রাসূলুল্লাহ ﷺ-এর এমন একটি হাদীস শুনতে চাইলেন, যাতে মনটা শান্ত হয়। আবু হুরায়রা (রাঃ) শোনালেন: \"তাদের ছোটরা জান্নাতের দাআমীস। তাদের একজন তার বাবার দেখা পাবে, অথবা বলেছেন, বাবা-মায়ের। তখন সে তাঁর কাপড় ধরবে, অথবা বলেছেন, তাঁর হাত, যেমন আমি তোমার এই কাপড়ের কিনারা ধরছি। সে থামবে না, অথবা বলেছেন, ছাড়বে না, যতক্ষণ না আল্লাহ তাকে ও তার বাবাকে জান্নাতে প্রবেশ করান।\" (আমাদের অনুবাদ) মুসলিম আলাদা করে কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Where this English has fowls, the Arabic word is da'amis. In the hadith it is Allah who admits the parent, and this page adds no promise of its own. Al-Qurtubi's answer above, on how such reports stand beside the verse, was given for two others. Nor does this rank people by having children: the means at-Tabari names, righteous deeds sent ahead, is open to someone with none.",
            "bn": "উপরের অনুবাদে দাআমীস আরবি শব্দটিই রাখা হয়েছে। প্রকাশিত ইংরেজি অনুবাদে সেখানে আছে পাখির কথা। এ হাদীসে বাবা-মাকে জান্নাতে প্রবেশ করান আল্লাহ, আর এ পাতা নিজে থেকে কোনো প্রতিশ্রুতি যোগ করে না। এমন হাদীস এ আয়াতের পাশে কীভাবে দাঁড়ায়, কুরতুবী উপরে তার উত্তর দিয়েছেন অন্য দুটি হাদীস নিয়ে। সন্তান থাকা বা না থাকা দিয়ে এখানে কাউকে বড় বা ছোট করা হয়নি। তাবারী যে উপায়ের কথা বলেন, আগেভাগে পাঠানো নেক আমল, তা নিঃসন্তান মানুষের জন্যও খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "True Promise, Passing Shine",
          "bn": "সত্য ওয়াদা, ক্ষণিকের চাকচিক্য"
        },
        "p": [
          {
            "en": "Inna wa'da Allahi haqq: the promise of Allah is true. Al-Qurtubi says in one word what was promised: the raising. At-Tabari paraphrases: know that the coming of this Day is true, because Allah has promised it to His servants, and His promise is not broken. As-Sa'di turns the sentence towards conduct: do not doubt it, and do not act like someone who does not believe it. The same sentence stands in 35:5, and the reflection there follows how the promise has been understood.",
            "bn": "ইন্না ওয়াদাল্লাহি হাক্ক: আল্লাহর ওয়াদা সত্য। ওয়াদাটা কীসের, কুরতুবী তা বলেন এক কথায়: পুনরুত্থান। তাবারীর ব্যাখ্যা: জেনে রাখো, এ দিনের আসা সত্য, কারণ আল্লাহ বান্দাদের এ ওয়াদা দিয়েছেন, আর তাঁর ওয়াদার খেলাফ হয় না। সা'দী কথাটা নিয়ে যান আমলের দিকে: এতে সন্দেহ কোরো না, আর যে বিশ্বাস করে না তার মতো কাজও কোরো না। একই বাক্য আছে ৩৫:৫ আয়াতে। ওয়াদাটি কে কীভাবে বুঝেছেন, তার বিবরণ সেখানকার পাতায়।"
          },
          {
            "en": "Then comes fa, so: because the promise is true, let not the life of this world delude you. Ibn Kathir's English abridgement explains: do not let contentment with this life make you forget the Hereafter. At-Tabari warns against being tricked by its adornment and pleasures, so that you lean towards it and leave off preparing for what would save you.",
            "bn": "এরপর আসে ফা, অর্থাৎ কাজেই: ওয়াদা যেহেতু সত্য, দুনিয়ার জীবন যেন তোমাদের ধোঁকায় না ফেলে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে ব্যাখ্যাটা এমন: এ জীবনের তৃপ্তি যেন তোমাদের আখিরাত ভুলিয়ে না দেয়। তাবারী সাবধান করেন, এর সাজসজ্জা আর স্বাদে ভুলে তোমরা যেন এর দিকে ঝুঁকে না পড়ো আর যা তোমাদের বাঁচাবে তার প্রস্তুতি ছেড়ে না দাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is This Deceiver?",
          "bn": "কে এই প্রতারক?"
        },
        "p": [
          {
            "en": "Wa la yaghurrannakum bi-llahi al-gharur: nor let the deceiver delude you about Allah. Ibn Kathir names four who said this is Satan: Ibn 'Abbas (RA), Mujahid, ad-Dahhak and Qatada. Al-Baghawi and as-Sa'di gloss it so too, and al-Qurtubi reports it from Mujahid and others. At-Tabari relays the same from Mujahid, ad-Dahhak and Qatada, but first gives the word a wider sense: whatever deludes a person, be it a devil, a human being or the world. The Muyassar stands near him: any deceiver from the devils of jinn and mankind.",
            "bn": "ওয়ালা ইয়াগুররান্নাকুম বিল্লাহিল গারূর: আর প্রতারক যেন আল্লাহর ব্যাপারে তোমাদের ধোঁকা না দেয়। এ যে শয়তান, ইবন কাসীর সে কথা চারজনের নামে আনেন: ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক ও কাতাদা। বাগাভী ও সা'দীও একই অর্থ করেন, আর কুরতুবী তা আনেন মুজাহিদ ও অন্যদের কথা হিসেবে। তাবারী মুজাহিদ, দাহহাক ও কাতাদার কাছ থেকে একই কথা বর্ণনা করেন, তবে তার আগে শব্দটির আরও চওড়া অর্থ দেন: মানুষকে যা-ই ধোঁকা দেয়, সে শয়তান হোক, মানুষ হোক বা দুনিয়া। মুয়াসসার তাঁর কাছাকাছি: জিন ও মানুষের মধ্যকার শয়তানদের যেকোনো প্রতারক।"
          },
          {
            "en": "How is a person deluded about Allah? At-Tabari, al-Qurtubi and al-Baghawi all carry the answer of Sa'id ibn Jubayr, that he does what is disobedient and wishes for forgiveness; the reflection on 35:5 looks at that saying closely. Ibn Kathir, al-Qurtubi and as-Sa'di recall the words of 4:120 about Satan, who makes people promises and stirs up their hopes; that verse adds that what he promises is only delusion. This page notices that 31:33 calls only Allah's promise haqq.",
            "bn": "আল্লাহর ব্যাপারে মানুষ ধোঁকা খায় কীভাবে? তাবারী, কুরতুবী ও বাগাভী তিনজনই সাঈদ ইবন জুবাইরের উত্তর আনেন: সে নাফরমানি করে, আবার মাফ পাওয়ার আশাও করে। কথাটি নিয়ে বিস্তারিত আছে ৩৫:৫ আয়াতের পাতায়। ইবন কাসীর, কুরতুবী ও সা'দী মনে করিয়ে দেন ৪:১২০ আয়াতে শয়তানের কথা। সে মানুষকে ওয়াদা দেয়, আশা জাগায়। সেই আয়াতই বলে, তার ওয়াদা ধোঁকা ছাড়া কিছু নয়। এ পাতা খেয়াল করে, ৩১:৩৩ আয়াতে হক বলা হয়েছে শুধু আল্লাহর ওয়াদাকে।"
          },
          {
            "en": "Ibn Kathir also relays, from Ibn Abi Hatim, a report of Wahb ibn Munabbih about 'Uzayr (AS) on this theme. It has no grading, so it is only mentioned. None of these commentaries names an occasion for the verse. As-Sa'di would have a servant keep what he owes Allah, and its recompense, before his eyes, as the capital of his trade. So leave one wrong today and ask forgiveness for it today. Teach a child one good thing, as Luqman did, and do it yourself. Who knows when the Day will come is told in 31:34.",
            "bn": "এ প্রসঙ্গে ইবন কাসীর ইবন আবী হাতিমের বরাতে উযাইর (আঃ)-কে নিয়ে ওয়াহব ইবন মুনাব্বিহের একটি বর্ণনাও আনেন। তার কোনো মান উল্লেখ নেই, তাই এখানে শুধু নামটুকু বলা হলো। আয়াতটি কোন ঘটনায় নাযিল হয়েছে, এই তাফসীরগুলোর কোনোটি তা বলে না। সা'দী চান, আল্লাহর যে হক তার উপর আছে আর তার যে প্রতিদান, বান্দা তা চোখের সামনে রাখুক, নিজের ব্যবসার মূলধনের মতো। তাই আজই একটা গুনাহ ছাড়ুন, আজই তার জন্য মাফ চান। লুকমানের মতো কোনো শিশুকে একটা ভালো কাজ শেখান, আর নিজেও সেটা করুন। দিনটি কবে আসবে তা কে জানেন, সে কথা আছে ৩১:৩৪ আয়াতে।"
          }
        ]
      }
    ]
  },
  "31:34": {
    "sections": [
      {
        "h": {
          "en": "Where Luqman Closes",
          "bn": "সূরা লুকমান যেখানে শেষ হয়"
        },
        "p": [
          {
            "en": "The verse just before this one, 31:33, warns every person of a Day when no father will help his son and no son his father. Then Luqman seals itself with this list of five. At-Tabari reads the two together: you are told to fear your Lord and to fear that Day because it is surely coming, yet the knowledge of when it comes rests with your Lord, and it will reach you only by surprise. The surah ends not with one more threat but with a map of what you were never given to know.",
            "bn": "ঠিক আগের আয়াত, ৩১:৩৩, প্রত্যেক মানুষকে সেই দিনের ব্যাপারে সাবধান করে, যেদিন পিতা সন্তানের কোনো কাজে আসবে না, সন্তানও পিতার নয়। এরপর এই পাঁচটি বিষয়ের তালিকা দিয়ে সূরা লুকমান শেষ হয়। তাবারী দুটি আয়াত একসঙ্গে পড়েন। আপনাকে বলা হচ্ছে আপনার রবকে ভয় করতে, সেই দিনকেও ভয় করতে, কারণ সে দিন আসবেই। অথচ কখন আসবে, সে জ্ঞান কেবল আপনার রবের কাছে, আর তা আসবে হঠাৎ করেই। সূরাটি শেষ হয় আরেকটা হুমকি দিয়ে নয়, বরং যা আপনাকে কখনো জানতে দেওয়া হয়নি, তার একটা মানচিত্র দিয়ে।"
          },
          {
            "en": "Across its length Luqman has pointed to signs a person can read: night folding into day, ships carried on the sea, pens and seas of ink that would run dry before His words. The closing verse turns to the other side of the line, to what no reading reaches at all. Having shown how much of His order lies open to sight, the surah ends by naming five things shut to it. The same Lord who filled the world with legible signs kept five pages for Himself.",
            "bn": "গোটা সূরা জুড়ে লুকমান এমন সব নিদর্শন দেখিয়েছে, যা মানুষ পড়ে বুঝতে পারে: রাত ঢুকে যাচ্ছে দিনের ভেতর, সমুদ্রে ভেসে চলেছে জাহাজ, আর এমন কলম ও কালির সাগর, যা ফুরিয়ে যাবে, তবু তাঁর কথা শেষ হবে না। শেষ আয়াতটি তাকায় সীমারেখার ওপারে, যেখানে কোনো পড়াই পৌঁছায় না। তাঁর সৃষ্টিব্যবস্থার কতখানি চোখের সামনে খোলা, তা দেখানোর পর সূরাটি শেষ হয় এমন পাঁচটি জিনিসের নাম দিয়ে, যা চোখের কাছে বন্ধ। যে রব জগৎকে পড়ার মতো নিদর্শনে ভরে দিয়েছেন, তিনিই পাঁচটি পাতা নিজের কাছে রেখে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Doors Only He Opens",
          "bn": "পাঁচ দরজা তাঁরই হাতে"
        },
        "p": [
          {
            "en": "Commentators call these five the keys of the unseen. Ma'arif al-Qur'an links the verse to 6:59, where Allah says the keys of the unseen are with Him and none knows them but He, and explains that a key, miftah, is what opens a lock. The five are the openings through which hidden knowledge would be unlocked, and all five stay in one hand. Nothing in the created order turns in these locks. The knowledge does not leak out to an angel brought near or to a sage below him.",
            "bn": "তাফসীরকারেরা এই পাঁচটিকে বলেন গায়েবের চাবি। মাআরিফুল কুরআন আয়াতটিকে মিলিয়ে পড়ে ৬:৫৯ আয়াতের সঙ্গে, যেখানে আল্লাহ বলছেন, গায়েবের চাবি তাঁরই কাছে, তিনি ছাড়া কেউ তা জানে না। বইটি বুঝিয়ে দেয়, চাবি বা মিফতাহ হলো যা দিয়ে তালা খোলা হয়। লুকানো জ্ঞানের তালা খোলার পথ এই পাঁচটি, আর পাঁচটিই রয়েছে একই হাতে। সৃষ্টিজগতের কেউ এই তালায় চাবি ঘোরাতে পারে না। এ জ্ঞান চুইয়েও পৌঁছায় না, না নৈকট্যপ্রাপ্ত কোনো ফেরেশতার কাছে, না তাঁর চেয়ে নিচের কোনো জ্ঞানীর কাছে।"
          },
          {
            "en": "At-Tabari records from Mujahid that these very five are the keys of the unseen named in 6:59. Ma'arif al-Qur'an notices why these five, of all unseen things, are singled out: they are exactly what people most itch to know — the end of the world, the coming rain, the child, the fortune of tomorrow, the hour of death — and exactly what astrologers and fortune-tellers claim to deliver. To name them here is a quiet refusal of every such claim.",
            "bn": "তাবারী মুজাহিদ থেকে বর্ণনা করেন, ৬:৫৯ আয়াতে যে গায়েবের চাবির কথা আছে, তা এই পাঁচটিই। মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, গায়েবের এত জিনিসের মধ্যে এই পাঁচটিকেই কেন আলাদা করে বলা হলো। মানুষ সবচেয়ে বেশি জানতে চায় ঠিক এগুলোই: দুনিয়া কবে শেষ হবে, বৃষ্টি কবে আসবে, গর্ভের সন্তান কেমন হবে, কাল ভাগ্যে কী আছে, মৃত্যু কখন আসবে। আর জ্যোতিষী ও গণকেরা ঠিক এগুলোই বলে দেওয়ার দাবি করে। তাই এখানে এগুলোর নাম নেওয়া মানে এমন প্রতিটি দাবিকে নিঃশব্দে নাকচ করে দেওয়া।"
          },
          {
            "en": "As-Sa'di frames it from the other direction. Allah's knowledge, he says, encompasses the seen and the unseen, the outward and the inward, and He does disclose much of the hidden to His servants. But these five He folded away from every creature: no sent prophet knows them, no angel brought near, let alone anyone below them. The point is not that knowledge is scarce, but that these particular five were sealed on purpose.",
            "bn": "সা'দী বিষয়টা দেখেন উল্টো দিক থেকে। তিনি বলেন, আল্লাহর জ্ঞান দৃশ্য-অদৃশ্য, বাহির-ভেতর সবকিছু ঘিরে আছে, আর তিনি বান্দাদের গায়েবের অনেক কিছু জানিয়েও দেন। কিন্তু এই পাঁচটি তিনি সব সৃষ্টির কাছ থেকে গুটিয়ে রেখেছেন। কোনো প্রেরিত নবী এগুলো জানেন না, নৈকট্যপ্রাপ্ত কোনো ফেরেশতাও না, তাঁদের নিচের কারও তো প্রশ্নই ওঠে না। কথাটা এই নয় যে জ্ঞান দুর্লভ। কথা হলো, এই পাঁচটিকে তিনি ইচ্ছে করেই সিল করে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "With Him, And No Soul",
          "bn": "তাঁরই কাছে, কারও জানা নেই"
        },
        "p": [
          {
            "en": "The verse is built in two halves. The first three are put positively: with Him is the knowledge of the Hour, He sends down the rain, He knows what is in the wombs. The last two are put as flat denials: no soul knows what it will earn tomorrow, no soul knows in what land it will die. Ma'arif al-Qur'an reads the shift as deliberate: the last two touch a person directly, where he might think his future within reach, so each is shut with an explicit no.",
            "bn": "আয়াতটির দুটি ভাগ। প্রথম তিনটি কথা হ্যাঁ-বাচক: কিয়ামতের জ্ঞান তাঁরই কাছে, তিনিই বৃষ্টি নামান, তিনিই জানেন গর্ভে কী আছে। শেষ দুটি সরাসরি না-বাচক: কেউ জানে না আগামীকাল সে কী অর্জন করবে, কেউ জানে না কোন মাটিতে তার মৃত্যু হবে। মাআরিফুল কুরআনের মতে এই বদল ইচ্ছাকৃত। শেষ দুটি বিষয় মানুষকে সরাসরি ছোঁয়, আর এখানেই সে ভেবে বসতে পারে, নিজের ভবিষ্যৎ বুঝি তার নাগালে। তাই দুটিকেই বন্ধ করা হয়েছে স্পষ্ট 'না' দিয়ে।"
          },
          {
            "en": "The weight sits on one small phrase. The Hour's knowledge is ʿinda-hu, with Him — the phrase lodges it in His keeping and nobody else's. At-Tabari glosses each clause the same way: the Hour, none knows it but He; the rain, none can send it down but He; the wombs, their contents known to Him alone. The grammar is not decoration; it fences the knowledge inside the divine, with no gate left for a gifted human to slip through.",
            "bn": "আসল জোরটা একটি ছোট শব্দবন্ধে। কিয়ামতের জ্ঞান 'ইনদাহু', তাঁরই কাছে। এই শব্দবন্ধ জ্ঞানটাকে রেখে দেয় তাঁর জিম্মায়, আর কারও কাছে নয়। তাবারী প্রতিটি অংশ একইভাবে ব্যাখ্যা করেন: কিয়ামত, তিনি ছাড়া কেউ জানে না; বৃষ্টি, তিনি ছাড়া কেউ নামাতে পারে না; গর্ভ, তার ভেতরে কী আছে কেবল তিনিই জানেন। এই ব্যাকরণ সাজসজ্জা নয়। এটি জ্ঞানটাকে আল্লাহর সীমানার ভেতরে বেড়া দিয়ে ঘিরে রাখে, আর এমন কোনো ফটক খোলা রাখে না যা দিয়ে কোনো প্রতিভাবান মানুষ ঢুকে পড়তে পারে।"
          },
          {
            "en": "Then the refrain: mā tadrī nafs, no soul perceives. Ma'arif al-Qur'an dwells on the last clause, where only the place of death is named, not its time. The place, it notes, a person might at least guess from where he lives; the time lies in a future not yet here. If he cannot know even the place, which exists somewhere on earth already, he plainly cannot know the time, which does not. The weaker denial carries the stronger within it.",
            "bn": "তারপর বারবার ফিরে আসা কথাটি: মা তাদরী নাফস, কোনো প্রাণ জানে না। মাআরিফুল কুরআন বিশেষভাবে থামে শেষ অংশে, যেখানে কেবল মৃত্যুর জায়গার কথা আছে, সময়ের কথা নেই। বইটি বলে, জায়গাটা মানুষ অন্তত নিজের বসবাসের এলাকা দেখে আন্দাজ করতে পারে। কিন্তু সময়টা এমন এক ভবিষ্যতে, যা এখনো আসেইনি। জায়গাটা পৃথিবীর কোথাও না কোথাও এখনই আছে, তবু মানুষ যদি সেটুকুও জানতে না পারে, তবে যে সময় এখনো আসেনি, তা সে জানবে কী করে? হালকা 'না'-এর ভেতরেই লুকিয়ে আছে আরও জোরালো 'না'।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Womb Hides",
          "bn": "গর্ভ যা লুকিয়ে রাখে"
        },
        "p": [
          {
            "en": "Take the third key carefully, because it is the one a modern reader presses on. What is in the wombs, the commentators say, is far more than the body's sex. Ibn Kathir lists it: male or female, wretched or blessed, its colour, its whole making. As-Sa'di adds the picture carried in the hadith tradition: the angel set over the womb asks his Lord whether it is male or female, and then Allah decrees what He wills. The womb's secret, on their reading, is a whole destiny being written, not a single physical fact.",
            "bn": "তৃতীয় চাবিটি সাবধানে বুঝুন, কারণ আধুনিক পাঠকের প্রশ্ন এখানেই সবচেয়ে বেশি। তাফসীরকারেরা বলেন, গর্ভে কী আছে, সে প্রশ্ন শুধু ছেলে না মেয়ে, তার চেয়ে অনেক বড়। ইবন কাসীর তালিকা দেন: ছেলে না মেয়ে, হতভাগা না সৌভাগ্যবান, গায়ের রং কেমন, গোটা গড়ন কেমন। সা'দী এর সঙ্গে যোগ করেন হাদিসে আসা ছবিটি: গর্ভের দায়িত্বে থাকা ফেরেশতা তাঁর রবকে জিজ্ঞেস করেন, ছেলে না মেয়ে, তারপর আল্লাহ যা চান তা-ই ফয়সালা করেন। তাঁদের ব্যাখ্যায় গর্ভের রহস্য মানে একটা গোটা তাকদির লেখা হওয়া, শুধু একটা শারীরিক তথ্য নয়।"
          },
          {
            "en": "Set beside that, the common objection: a scan now shows a baby's sex, so hasn't the verse been overtaken? Al-Qurtubi, centuries before ultrasound, had already met the shape of this. He granted that long experience may reveal some signs of whether a pregnancy is male or female. But experience, he said, can differ and the usual pattern break; when it does, the knowledge is seen to rest with Allah alone. A reliable reading of present form was never what the verse placed beyond us.",
            "bn": "এবার এর পাশে রাখুন পরিচিত আপত্তিটি: স্ক্যানে এখন তো দেখা যায় সন্তান ছেলে না মেয়ে, তাহলে আয়াতের কথা কি পুরোনো হয়ে যায়নি? আলট্রাসাউন্ডের বহু শতাব্দী আগেই কুরতুবী এ ধরনের প্রশ্নের মুখোমুখি হয়েছিলেন। তিনি মেনে নেন, দীর্ঘ অভিজ্ঞতা থেকে গর্ভের সন্তান ছেলে না মেয়ে, তার কিছু আলামত বোঝা যেতে পারে। কিন্তু তিনি বলেন, অভিজ্ঞতা সব সময় এক রকম হয় না, চেনা নিয়মও ভেঙে যেতে পারে। আর তখনই বোঝা যায়, এ জ্ঞান কেবল আল্লাহর কাছে। শরীরে এখন যা গড়ে উঠেছে, তা নির্ভরযোগ্যভাবে দেখতে পাওয়াকে আয়াতটি কখনো আমাদের নাগালের বাইরে বলেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line exactly here. The knowledge withheld, it explains, is the total knowledge that takes in everything created and its every condition; knowledge reached through a physical cause is closer to news than to the unseen. A scan reads a cause already present in the body. It does not read what Allah has decreed, nor the child's blessedness or its end. The verse was never a claim that the sex could not be glimpsed. It was a claim about Who alone holds the whole, and on that reading nothing in it has aged.",
            "bn": "মাআরিফুল কুরআন ঠিক এখানেই রেখা টেনে দেয়। বইটি বোঝায়, যে জ্ঞান আড়ালে রাখা হয়েছে তা হলো পূর্ণ জ্ঞান, যা সৃষ্টির প্রতিটি জিনিস আর তার প্রতিটি অবস্থাকে ঘিরে রাখে। আর কোনো বাহ্যিক কারণের মাধ্যমে যে জ্ঞান পাওয়া যায়, তা গায়েবের চেয়ে বরং খবরের কাছাকাছি। স্ক্যান পড়ে শরীরে আগে থেকেই থাকা একটা কারণ। আল্লাহ কী ফয়সালা করেছেন, তা সে পড়তে পারে না, পারে না সন্তানের সৌভাগ্য বা তার শেষ পরিণতি পড়তে। আয়াত কখনো দাবি করেনি যে ছেলে না মেয়ে, তার আভাসও পাওয়া যাবে না। আয়াতের দাবি হলো, পুরো জ্ঞান কেবল একজনের হাতে। এভাবে পড়লে আয়াতের কোনো কথাই পুরোনো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hadith Of Five",
          "bn": "পাঁচ বিষয়ের হাদিস"
        },
        "p": [
          {
            "en": "The verse has a hadith fastened to it. Al-Bukhari records from Ibn ʿUmar that the Messenger of Allah ﷺ said: \"Keys of the unseen are five which nobody knows but Allah: nobody knows what will happen tomorrow; nobody knows what is in the womb; nobody knows what he will gain tomorrow; nobody knows at what place he will die; and nobody knows when it will rain.\" Being in Ṣaḥīḥ al-Bukhari, it belongs to the soundest collection and is graded sahih. The saying simply lays the verse's five out from the Prophet's own mouth.",
            "bn": "আয়াতটির সঙ্গে একটি হাদিস জুড়ে আছে। বুখারী ইবন উমর থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"গায়েবের চাবি পাঁচটি, আল্লাহ ছাড়া কেউ তা জানে না: আগামীকাল কী হবে কেউ জানে না; গর্ভে কী আছে কেউ জানে না; আগামীকাল সে কী অর্জন করবে কেউ জানে না; কোন জায়গায় সে মারা যাবে কেউ জানে না; আর কখন বৃষ্টি হবে তা কেউ জানে না।\" হাদিসটি সহীহ বুখারীতে আছে, যা সবচেয়ে নির্ভরযোগ্য হাদিসগ্রন্থ, তাই এর মান সহীহ। হাদিসটি আয়াতের পাঁচটি বিষয়কেই নবী ﷺ-এর নিজ মুখে সাজিয়ে বলে দেয়।"
          },
          {
            "en": "The same five surface in the famous hadith of Jibril. When he came in the form of a man and asked when the Hour would be, the Prophet ﷺ answered, \"The one asked about it is no more knowing than the one asking,\" and then recited these signs. Ibn Kathir notes that it is recorded by al-Bukhari and by Muslim. The teacher of the religion is set level with its student: even the Messenger ﷺ, taught by revelation, was not handed this.",
            "bn": "এই পাঁচটিই আবার আসে জিবরীলের বিখ্যাত হাদিসে। তিনি মানুষের রূপে এসে জিজ্ঞেস করেন, কিয়ামত কবে হবে। নবী ﷺ জবাব দেন, \"যাকে জিজ্ঞেস করা হচ্ছে, সে প্রশ্নকারীর চেয়ে বেশি জানে না।\" তারপর তিনি এই নিদর্শনগুলো তিলাওয়াত করেন। ইবন কাসীর উল্লেখ করেন, হাদিসটি বুখারী ও মুসলিম দুজনেই বর্ণনা করেছেন। দ্বীনের শিক্ষক আর ছাত্র এখানে এক কাতারে দাঁড়িয়ে যান। এমনকি রাসূল ﷺ, যাঁকে ওহির মাধ্যমে শেখানো হয়েছে, তাঁকেও এ জ্ঞান দেওয়া হয়নি।"
          },
          {
            "en": "At-Tabari gathers several of these reports. From Ibn Masʿud he records: everything was given to your Prophet ﷺ except the knowledge of these five. The line is striking for what it concedes — the Prophet ﷺ was given vast knowledge of the unseen by revelation — and for the fence it keeps: these five alone were held back. The hadiths do not soften the verse; they underline it, shutting the door on anyone claiming for a human what was withheld from the best of them.",
            "bn": "তাবারী এমন কয়েকটি বর্ণনা একত্র করেছেন। ইবন মাসউদ থেকে তিনি বর্ণনা করেন: তোমাদের নবী ﷺ-কে সবকিছুই দেওয়া হয়েছে, কেবল এই পাঁচটির জ্ঞান ছাড়া। কথাটা দুই দিক থেকে চমকে দেয়। একদিকে এটি মেনে নেয়, নবী ﷺ-কে ওহির মাধ্যমে গায়েবের বিশাল জ্ঞান দেওয়া হয়েছিল। অন্যদিকে বেড়াটাও ঠিক রাখে: শুধু এই পাঁচটিই আটকে রাখা হয়েছে। হাদিসগুলো আয়াতের কথা নরম করে না, বরং আরও জোর দেয়। মানুষের মধ্যে যিনি সর্বশ্রেষ্ঠ, তাঁকেও যা দেওয়া হয়নি, কোনো মানুষের জন্য তা দাবি করার দরজা এগুলো বন্ধ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Tomorrow, Not Here",
          "bn": "না আগামীকাল, না এই মাটি"
        },
        "p": [
          {
            "en": "No soul knows what it will earn tomorrow. At-Tabari glosses it plainly: no living soul knows what it will do in the day to come, whether good or evil. He records ʿAisha's sharp word on it — whoever tells you he knows what is in tomorrow has lied — and her reciting this very clause as her proof. Tomorrow is not hidden from us by distance; for every soul it is simply not given, and whoever sells certainty about it sells a lie.",
            "bn": "কোনো প্রাণ জানে না আগামীকাল সে কী অর্জন করবে। তাবারী সোজা কথায় ব্যাখ্যা করেন: কোনো জীবিত প্রাণ জানে না, আসছে দিনে সে কী করবে, ভালো না মন্দ। এ বিষয়ে তিনি আয়েশা (রাঃ)-এর কড়া কথাটি উল্লেখ করেন, যিনি দলিল হিসেবে এই অংশটিই তিলাওয়াত করে বলেছিলেন: যে তোমাকে বলে সে আগামীকালের খবর জানে, সে মিথ্যা বলেছে। আগামীকাল দূরে বলে আমাদের কাছ থেকে লুকানো, ব্যাপারটা তা নয়। কোনো প্রাণকেই তা জানতে দেওয়া হয়নি। তাই যে এ নিয়ে নিশ্চয়তা বেচে, সে আসলে মিথ্যা বেচে।"
          },
          {
            "en": "Nor does any soul know in what land it will die. Ibn Kathir reads it as the resting place no one is shown — whether on land or at sea, on a plain or in the mountains. He cites a report that when Allah wills to take a servant's soul in a certain land, He gives him some need that draws him there. Al-Qurtubi carries the same sense through Ibn Majah. The place is fixed in the decree and hidden from the very one it waits for.",
            "bn": "আর কোনো প্রাণ জানে না কোন মাটিতে তার মৃত্যু হবে। ইবন কাসীরের ব্যাখ্যায় এটি সেই শেষ ঠিকানা, যা কাউকে দেখানো হয় না: স্থলে না সাগরে, সমতলে না পাহাড়ে। তিনি একটি বর্ণনা উল্লেখ করেন: আল্লাহ যখন কোনো বান্দার জান কোনো নির্দিষ্ট ভূমিতে কবজ করতে চান, তখন তার এমন কোনো প্রয়োজন তৈরি করে দেন, যা তাকে সেখানে টেনে নিয়ে যায়। কুরতুবী ইবন মাজাহর বর্ণনা দিয়ে একই কথা বলেন। জায়গাটা তাকদিরে আগেই ঠিক করা, অথচ যার জন্য সে জায়গা অপেক্ষা করছে, তার কাছেই তা গোপন।"
          },
          {
            "en": "Qatadah, cited by both at-Tabari and Ibn Kathir, ties the list together: these are matters Allah kept for Himself, disclosed to no angel brought near and no sent prophet. No one knows the year or the month of the Hour, or whether it comes by night or by day; no one knows the hour the rain will fall. The verse binds the farthest thing, the end of the world, to the nearest, your own last breath, and sets them both in one sealed hand.",
            "bn": "তাবারী ও ইবন কাসীর দুজনেই কাতাদার একটি কথা উদ্ধৃত করেন, যা পুরো তালিকাটিকে এক সুতোয় গেঁথে দেয়: এগুলো এমন বিষয়, যা আল্লাহ নিজের জন্য রেখে দিয়েছেন, নৈকট্যপ্রাপ্ত কোনো ফেরেশতা বা প্রেরিত কোনো নবীকেও জানাননি। কিয়ামত কোন বছর বা কোন মাসে হবে, রাতে আসবে না দিনে, কেউ জানে না। বৃষ্টি কোন সময়ে নামবে, তাও কেউ জানে না। সবচেয়ে দূরের ব্যাপার দুনিয়ার শেষ, আর সবচেয়ে কাছের ব্যাপার আপনার নিজের শেষ নিঃশ্বাস। আয়াতটি এ দুটিকে একসঙ্গে বেঁধে একই সিল-করা হাতে রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Against The Diviner",
          "bn": "গণকের দাবির বিপরীতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws the practical edge. He reports Ibn ʿAbbas: these five none knows but Allah, not an angel brought near nor a prophet sent, and whoever claims to know any of them has denied the Qur'an, for he contradicts it. Yet the prophets, Ibn ʿAbbas adds, do know much of the unseen when Allah informs them. The target of the verse is the soothsayer, the astrologer, the man who claims to call down rain by the stars.",
            "bn": "কুরতুবী এর বাস্তব দিকটা সামনে আনেন। তিনি ইবন আব্বাস থেকে বর্ণনা করেন: এই পাঁচটি আল্লাহ ছাড়া কেউ জানে না, নৈকট্যপ্রাপ্ত কোনো ফেরেশতাও না, প্রেরিত কোনো নবীও না। আর যে এগুলোর কোনোটি জানার দাবি করে, সে কুরআনকে অস্বীকার করল, কারণ সে কুরআনের বিরোধিতা করছে। তবে ইবন আব্বাস যোগ করেন, আল্লাহ জানালে নবীরা গায়েবের অনেক কিছুই জানেন। আয়াতের নিশানা হলো গণক, জ্যোতিষী, আর সেই লোক যে নক্ষত্রের হিসাব দিয়ে বৃষ্টি নামানোর দাবি করে।"
          },
          {
            "en": "Ma'arif al-Qur'an answers the obvious question: what of the saint whose foretelling came true, or the astrologer who now and then hits the mark? Neither breaches the verse. The knowledge it reserves is knowledge without any medium, whole and absolute; what reaches a servant by inspiration is partial and fallible, and what an astrologer offers, it notes, scarcely yields one truth in ten lies. A lucky fragment is not the knowledge of the unseen. The whole of it stays where the verse puts it.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটির জবাবও দেয়: যে ওলির ভবিষ্যদ্বাণী সত্য হয়েছে, কিংবা যে জ্যোতিষীর কথা মাঝেমধ্যে মিলে যায়, তাদের বেলায় কী? কেউই আয়াতের কথা ভাঙে না। আয়াত যে জ্ঞান আল্লাহর জন্য নির্দিষ্ট রাখে, তা কোনো মাধ্যম ছাড়া, পূর্ণ ও নিরঙ্কুশ জ্ঞান। ইলহামের মাধ্যমে বান্দার কাছে যা পৌঁছায় তা আংশিক, তাতে ভুলও হতে পারে। আর বইটি বলে, জ্যোতিষীর দশটা মিথ্যার মধ্যে একটা সত্য মেলে কি না সন্দেহ। কাকতালীয়ভাবে মিলে যাওয়া এক টুকরো কথা গায়েবের জ্ঞান নয়। পুরো জ্ঞান রয়ে যায় সেখানেই, যেখানে আয়াত তা রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living The Not-Knowing",
          "bn": "না-জানাকে নিয়ে বাঁচা"
        },
        "p": [
          {
            "en": "As-Sa'di ends his comment on a note worth keeping. Of His complete wisdom, he says, Allah hid the knowledge of these five from His servants, for in the hiding lie benefits plain to anyone who reflects. A person who knew the day of his death would despair or stall; another who knew tomorrow's gain would stop trusting and gamble. Not knowing keeps the heart working — hoping, fearing, depending — in a way that certainty would quietly kill.",
            "bn": "সা'দী তাঁর আলোচনা শেষ করেন এমন একটি কথায়, যা মনে রাখার মতো। তিনি বলেন, আল্লাহ তাঁর পূর্ণ হিকমতের কারণে এই পাঁচটির জ্ঞান বান্দাদের কাছ থেকে গোপন রেখেছেন, কারণ এই গোপন রাখার মধ্যে এমন কল্যাণ আছে, যা একটু চিন্তা করলেই যে কেউ বুঝতে পারে। যে মানুষ নিজের মৃত্যুর দিন জানত, সে হয় হতাশ হয়ে পড়ত, নয়তো হাত গুটিয়ে বসে থাকত। যে আগামীকালের লাভ জানত, সে তাওয়াক্কুল ছেড়ে জুয়ায় নামত। না-জানা হৃদয়কে সচল রাখে: আশায়, ভয়ে, নির্ভরতায়। নিশ্চয়তা এলে এসব চুপচাপ মরে যেত।"
          },
          {
            "en": "That is why the list follows the warning of 31:33 so closely. A verse earlier, mankind was told not to let the worldly life delude it, nor the Deceiver deceive it about Allah. Delusion feeds on a felt certainty about tomorrow, the quiet assumption that there will be time. These five unknowns starve it. You cannot safely bank on a day you were never promised, in a place you were never shown, for an earning you cannot foresee. The surah closes by handing the reader, in place of knowledge, the humility to live without it.",
            "bn": "এ কারণেই তালিকাটি ৩১:৩৩ আয়াতের সতর্কবাণীর এত কাছে এসেছে। ঠিক আগের আয়াতে মানুষকে বলা হয়েছে, দুনিয়ার জীবন যেন তাকে ধোঁকায় না ফেলে, আর সেই মহাপ্রতারক যেন আল্লাহর ব্যাপারে তাকে প্রতারিত না করে। ধোঁকার খোরাক হলো আগামীকাল নিয়ে মনের ভেতরের একটা নিশ্চয়তা, চুপচাপ ধরে নেওয়া যে সময় তো আছেই। এই পাঁচটি না-জানা সেই খোরাক বন্ধ করে দেয়। যে দিনের কোনো প্রতিশ্রুতি আপনাকে দেওয়া হয়নি, যে জায়গা আপনাকে দেখানো হয়নি, যে উপার্জন আপনি আগে থেকে দেখতে পান না, তার ওপর নিশ্চিন্তে ভরসা করা চলে না। সূরাটি শেষ হয় পাঠকের হাতে জ্ঞানের বদলে এমন বিনয় তুলে দিয়ে, যা নিয়ে জ্ঞান ছাড়াই বাঁচা যায়।"
          }
        ]
      }
    ]
  }
});
