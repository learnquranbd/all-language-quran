/**
 * Tadabbur long-form articles — surah 19.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "19:2": {
    "sections": [
      {
        "h": {
          "en": "A Title Over the Tale",
          "bn": "কাহিনির মাথায় শিরোনাম"
        },
        "p": [
          {
            "en": "Dhikru rahmati rabbika 'abdahu Zakariyya: a mention of the mercy of your Lord to His servant Zakariyya. Five words, and the surah's first story has its title. Ma'arif al-Qur'an notes that Surah Maryam is placed straight after al-Kahf and suggests a likeness as the reason: al-Kahf tells of unusual happenings, and Maryam too covers a number of extraordinary events. The first of them is about to be told, and the verse has said in advance what kind of event it will be.",
            "bn": "যিকরু রাহমাতি রাব্বিকা আবদাহু যাকারিয়্যা: তোমার রবের রহমতের বিবরণ, তাঁর বান্দা যাকারিয়্যার প্রতি। পাঁচটি শব্দেই সূরার প্রথম কাহিনি পেয়ে গেল তার শিরোনাম। মাআরিফুল কুরআন লক্ষ করে, সূরা মারইয়াম রাখা হয়েছে ঠিক সূরা কাহফের পরে। কারণ হিসেবে সে দুই সূরার মিলের কথা বলে। কাহফে আছে অসাধারণ সব ঘটনার বিবরণ, মারইয়ামেও আছে বেশ কিছু আশ্চর্য ঘটনা। তার প্রথমটি এখনই শুরু হবে। আর ঘটনাটি কেমন, আয়াত তা আগেভাগেই বলে রেখেছে।"
          },
          {
            "en": "The Muyassar gives the sense in a single line: this is the mention of your Lord's mercy to His servant Zakariyya; We will narrate it to you, for in it is a lesson for those who take lessons. As-Sa'di uses almost the same words and goes further. We will narrate it, he says, and set it out in detail, so that the state of His prophet Zakariyya, his righteous traces and his fine qualities become known. In telling it there is a lesson for those who reflect and a model for those who follow.",
            "bn": "মুয়াসসার ছোট্ট এক বাক্যে অর্থটা বলে দেয়: এ হলো তোমার রবের রহমতের বিবরণ, তাঁর বান্দা যাকারিয়্যার প্রতি। আমি তা তোমাকে শোনাব, কারণ এতে শিক্ষা আছে শিক্ষা নিতে চাওয়া মানুষের জন্য। সা'দী প্রায় একই কথা বলেন, তারপর আরও এগিয়ে যান। তাঁর ভাষায়, আমি তা শোনাব, খুলে খুলে বিস্তারিত বলব, যাতে তাঁর নবী যাকারিয়্যার অবস্থা, তাঁর নেক কাজের ছাপ আর তাঁর সুন্দর গুণগুলো জানা যায়। এ কাহিনিতে চিন্তাশীলদের জন্য আছে শিক্ষা, আর অনুসরণ করতে চাওয়াদের জন্য আছে আদর্শ।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Letters at the Door",
          "bn": "দরজায় পাঁচটি হরফ"
        },
        "p": [
          {
            "en": "The verse is preceded by 19:1, Kaf, Ha, Ya, 'Ayn, Sad, the separate letters that open a number of surahs. The Muyassar refers the reader back to its discussion at the start of al-Baqara. As-Sa'di states his position in one sentence: the safest course is to keep silent about their meaning where there is no basis in the revealed law, while being certain that Allah did not send them down in vain but for a wisdom we do not know. Ma'arif al-Qur'an says their meaning is known only to Allah.",
            "bn": "এ আয়াতের আগে আছে ১৯:১, কাফ-হা-ইয়া-আইন-সাদ। এগুলো সেই আলাদা আলাদা হরফ, যা দিয়ে বেশ কয়েকটি সূরা শুরু হয়েছে। মুয়াসসার পাঠককে ফিরিয়ে দেয় সূরা বাকারার শুরুর আলোচনায়। সা'দী নিজের অবস্থান জানান একটি বাক্যেই: শরীয়তের কোনো ভিত্তি না থাকলে এগুলোর অর্থ নিয়ে চুপ থাকাই সবচেয়ে নিরাপদ। তবে এ বিশ্বাস পাকা রাখতে হবে যে আল্লাহ এগুলো অনর্থক নাযিল করেননি, করেছেন এমন হিকমতে যা আমরা জানি না। মাআরিফুল কুরআনের কথা, এগুলোর অর্থ কেবল আল্লাহই জানেন।"
          },
          {
            "en": "Others did report meanings. Al-Baghawi records from Ibn 'Abbas that the letters are one of Allah's names, from Qatada that they are one of the names of the Qur'an, and, as further opinions, that they name the surah or are an oath. He also relays, with the words it is narrated, through Sa'id ibn Jubayr from Ibn 'Abbas, that each letter opens one of Allah's names: kaf from Karim and Kabir, ha from Hadi, and so on. Al-Qurtubi lists reports of the same kind. They stand here as what these commentators relay, not as a settled meaning.",
            "bn": "কেউ কেউ অবশ্য অর্থও বর্ণনা করেছেন। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন, এটি আল্লাহর নামগুলোর একটি। কাতাদা থেকে আনেন, এটি কুরআনের নামগুলোর একটি। আরও দুটি মত তিনি উল্লেখ করেন: এটি সূরার নাম, অথবা এটি এক শপথ। 'বর্ণিত আছে' বলে তিনি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে আরও আনেন যে প্রতিটি হরফ আল্লাহর একেকটি নামের শুরু। কাফ এসেছে কারীম ও কাবীর থেকে, হা এসেছে হাদী থেকে, এভাবে বাকিগুলো। কুরতুবীও এ ধরনের বর্ণনা তুলে ধরেন। এগুলো এখানে রইল এই তাফসীরকারদের বর্ণনা হিসেবে, চূড়ান্ত অর্থ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Carries the First Word",
          "bn": "প্রথম শব্দের ভার কে বইছে"
        },
        "p": [
          {
            "en": "The first word puzzled the grammarians. Dhikru stands in the nominative, and the sentence shows nothing for it to be the predicate of. At-Tabari opens by saying that the scholars of Arabic differed over what puts dhikr in the nominative and what puts 'abd in the accusative. Some grammarians of Basra read it as though it said: among what We narrate to you is the mention of your Lord's mercy. Some grammarians of Kufa made Kaf-Ha-Ya-'Ayn-Sad the word that carries dhikr, or else, they said, supply an unspoken this.",
            "bn": "প্রথম শব্দটি নিয়েই ব্যাকরণবিদেরা ধাঁধায় পড়েছিলেন। যিকরু শব্দে পেশ, অথচ বাক্যে এমন কিছু দেখা যায় না যার বিধেয় হয়ে সে বসবে। তাবারী শুরুতেই বলেন, আরবি ভাষার আলেমরা একমত হতে পারেননি, যিকর শব্দে পেশ এল কিসের কারণে, আর আবদ শব্দে যবর এল কিসের কারণে। বসরার কিছু ব্যাকরণবিদ অর্থ করেছেন এভাবে: আমি তোমাকে যা শোনাই, তার মধ্যে আছে তোমার রবের রহমতের বিবরণ। কুফার কিছু ব্যাকরণবিদের মতে কাফ-হা-ইয়া-আইন-সাদই যিকর শব্দের ভার বহন করছে। নয়তো, তাঁরা বলেন, ধরে নিতে হবে না-বলা একটি শব্দ: এটি।"
          },
          {
            "en": "At-Tabari then gives the view he holds correct: dhikr is in the nominative by an elided, unspoken word, and that word is hadha, this, as is done at the start of other surahs. He points to bara'atun min Allahi wa-rasulihi at the opening of 9:1, and suratun anzalnaha at the opening of 24:1. So the plain sense, in his paraphrase, is: this is a mention of your Lord's mercy to His servant Zakariyya. Al-Baghawi takes the same line, supplying: this which We recite to you is a mention.",
            "bn": "এরপর তাবারী জানান, তাঁর কাছে কোন মতটি সঠিক। যিকর শব্দে পেশ এসেছে উহ্য একটি শব্দের কারণে, আর সেই শব্দ হলো হাযা, অর্থাৎ এটি। অন্য সূরার শুরুতেও এমনটাই করা হয়েছে। তিনি দেখান ৯:১ আয়াতের শুরু, বারাআতুম মিনাল্লাহি ওয়া রাসূলিহি, আর ২৪:১ আয়াতের শুরু, সূরাতুন আনযালনাহা। তাহলে সরল অর্থ, তাঁর নিজের ভাষায়: এটি তোমার রবের রহমতের বিবরণ, তাঁর বান্দা যাকারিয়্যার প্রতি। বাগাভীও একই পথ ধরেন। তিনি উহ্য অংশটা পূরণ করেন এভাবে: আমি তোমাকে যা পড়ে শোনাচ্ছি, তা এক বিবরণ।"
          },
          {
            "en": "Al-Qurtubi sets out the same dispute with names attached. Al-Farra' held that dhikr is carried by Kaf-Ha-Ya-'Ayn-Sad. Az-Zajjaj called that impossible, because these letters are not part of what Allah told about Zakariyya: Allah told of him and of the glad tidings given to him, and the letters are not part of his story. Al-Akhfash supplied: among what is narrated to you. A further view supplied: this which is recited to you. Whether the letters also belong inside the story's first sentence is exactly what these grammarians disputed.",
            "bn": "কুরতুবী একই বিতর্ক তুলে ধরেন, সঙ্গে নামও জুড়ে দেন। ফাররার মতে যিকর শব্দের ভার বহন করছে কাফ-হা-ইয়া-আইন-সাদ। যাজ্জাজ বলেন, তা অসম্ভব। কারণ যাকারিয়্যা সম্পর্কে আল্লাহ যা জানিয়েছেন, এ হরফগুলো তার অংশ নয়। আল্লাহ জানিয়েছেন তাঁর কথা আর তাঁকে দেওয়া সুসংবাদের কথা, আর এ হরফগুলো তাঁর কাহিনির অংশ নয়। আখফাশ উহ্য অংশটা ধরেছেন এভাবে: তোমাদের যা শোনানো হয়, তার মধ্যে। আরেক মতে উহ্য অংশটা হলো: তোমাদের যা পড়ে শোনানো হচ্ছে, তা। হরফগুলো কাহিনির প্রথম বাক্যেরও অংশ কি না, ঠিক এ প্রশ্নেই এই ব্যাকরণবিদদের মতভেদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Reaching, Lord Remembering",
          "bn": "রহমত পৌঁছায়, রব স্মরণ করেন"
        },
        "p": [
          {
            "en": "The second question is 'abdahu, His servant, which stands in the accusative. What acts on it? At-Tabari says it is governed by rahma, mercy, and al-Qurtubi reports the same from al-Akhfash. The illustration, which at-Tabari gives from some grammarians of Basra and al-Qurtubi from al-Akhfash, is dhikru darbi Zaydin 'Amran, the mention of Zayd's striking of 'Amr, where 'Amr is the one struck. Mercy is the action, the Lord its doer, and the servant the one it reaches. At-Tabari calls Zakariyya an explanation of the servant; al-Akhfash, in al-Qurtubi's report, calls it a substitute for it.",
            "bn": "দ্বিতীয় প্রশ্ন আবদাহু শব্দ নিয়ে, অর্থাৎ তাঁর বান্দা। এতে যবর কেন, কোন শব্দ একে চালাচ্ছে? তাবারী বলেন, একে চালাচ্ছে রাহমা, অর্থাৎ রহমত। কুরতুবী আখফাশ থেকেও একই কথা আনেন। উদাহরণটা তাবারী আনেন বসরার কিছু ব্যাকরণবিদ থেকে, আর কুরতুবী আনেন আখফাশ থেকে: যিকরু দারবি যাইদিন আমরান, যায়দের আমরকে মারার বিবরণ। এখানে মার খাচ্ছে আমর। তেমনি রহমত হলো কাজটা, রব তার কর্তা, আর বান্দা সেই জন, যার কাছে রহমত পৌঁছায়। তাবারী যাকারিয়্যা নামটিকে বলেন বান্দা শব্দের ব্যাখ্যা। আর কুরতুবীর বর্ণনায় আখফাশ একে বলেন তার বদল।"
          },
          {
            "en": "The other reading reorders the words. Al-Qurtubi reports it from az-Zajjaj and al-Farra': the sense is your Lord's remembering of His servant Zakariyya with mercy, so that 'abdahu is governed by dhikr. At-Tabari records this from some grammarians of Kufa, your Lord's remembering of His servant with His mercy, as a case of fronting and postponement, and al-Baghawi gives the same paraphrase. On the first reading the verse tells of mercy reaching a servant. On the second, it tells of a Lord who remembered him.",
            "bn": "অন্য ব্যাখ্যায় শব্দগুলোর ক্রম বদলে পড়া হয়। কুরতুবী তা আনেন যাজ্জাজ ও ফাররা থেকে। অর্থ দাঁড়ায়: তোমার রব রহমতের সঙ্গে তাঁর বান্দা যাকারিয়্যাকে স্মরণ করলেন। তাহলে আবদাহু শব্দকে চালাচ্ছে যিকর। তাবারী কুফার কিছু ব্যাকরণবিদের সূত্রে এই অর্থটি আনেন, তোমার রব তাঁর রহমত দিয়ে তাঁর বান্দাকে স্মরণ করলেন। তাঁর ভাষায় এখানে শব্দ আগে-পিছে হয়েছে। বাগাভীও ঠিক এই অর্থই করেন। প্রথম ব্যাখ্যায় আয়াত বলে এক বান্দার কাছে রহমত পৌঁছানোর কথা। দ্বিতীয় ব্যাখ্যায় বলে এমন এক রবের কথা, যিনি সেই বান্দাকে স্মরণ করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Ways It Was Recited",
          "bn": "ভিন্ন কিরাআতের খবর"
        },
        "p": [
          {
            "en": "The commentators also record readings other than the one in the mushaf. Ibn Kathir reports that Yahya ibn Ya'mar recited the first word as a verb, dhakkara, which the abridged English renders: He has reminded of your Lord's mercy to His servant Zakariyya. Al-Qurtubi lists a reading of Yahya ibn Ya'mar on the same word as well, along with one that read it as a command, and one by Abu al-'Aliya with 'abduhu Zakariyya in the nominative. In every one of them the mercy and the servant are still the subject.",
            "bn": "মুসহাফে যেভাবে আছে, তার বাইরের কিছু কিরাআতও তাফসীরকারেরা উল্লেখ করেছেন। ইবন কাসীর জানান, ইয়াহইয়া ইবন ইয়া'মার প্রথম শব্দটি ক্রিয়া হিসেবে পড়েছেন, যাক্কারা। সংক্ষিপ্ত ইংরেজি ভাষ্যে তার অর্থ: তিনি তাঁর বান্দা যাকারিয়্যার প্রতি তোমার রবের রহমতের কথা স্মরণ করিয়ে দিলেন। কুরতুবীও এই শব্দে ইয়াহইয়া ইবন ইয়া'মারের একটি কিরাআত উল্লেখ করেন। সঙ্গে আছে আদেশসূচক করে পড়ার একটি কিরাআত, আর আবুল আলিয়ার কিরাআত, যেখানে আবদুহু যাকারিয়্যা পেশ দিয়ে পড়া। প্রতিটিতেই আলোচনার বিষয় সেই রহমত আর সেই বান্দা।"
          },
          {
            "en": "The name itself comes in two forms. Ibn Kathir notes that Zakariyya is read both with a lengthened ending and with a shortened one, and calls them two well-known readings; al-Qurtubi refers the reader back to his discussion of the name in Al 'Imran. Ibn Kathir then says who the man was in a single line: he was a great prophet from among the prophets of the Children of Israel.",
            "bn": "নামটিও পড়া হয় দুইভাবে। ইবন কাসীর জানান, যাকারিয়্যা নামের শেষটা টেনে লম্বা করেও পড়া হয়, ছোট করেও পড়া হয়। দুটিকেই তিনি বলেন সুপরিচিত কিরাআত। কুরতুবী পাঠককে পাঠিয়ে দেন সূরা আলে ইমরানে এ নাম নিয়ে তাঁর আলোচনায়। এরপর ইবন কাসীর ছোট্ট এক বাক্যে বলে দেন মানুষটি কে ছিলেন: বনী ইসরাঈলের নবীদের মধ্যে তিনি ছিলেন একজন মহান নবী।"
          }
        ]
      },
      {
        "h": {
          "en": "Servant Before the Name",
          "bn": "নামের আগে বান্দা পরিচয়"
        },
        "p": [
          {
            "en": "The order of the words is worth slowing down for. Before the verse says Zakariyya, it says 'abdahu, His servant, and the pronoun ties him back to rabbika, your Lord, a word earlier. At-Tabari's grammar makes the name an explanation of the servant: the relation comes first, and the name then tells you who holds it. No commentary fetched for this verse dwells on 'abd as a title of honour, so none is credited with that point.",
            "bn": "শব্দগুলোর ক্রম একটু থেমে দেখার মতো। আয়াত যাকারিয়্যা বলার আগে বলে আবদাহু, তাঁর বান্দা। আর এই 'তাঁর' সর্বনাম তাঁকে বেঁধে দেয় ঠিক আগের শব্দ রাব্বিকা, তোমার রব, এর সঙ্গে। তাবারীর ব্যাকরণে নামটি বান্দা শব্দের ব্যাখ্যা। মানে সম্পর্কটা আসে আগে, আর নাম এসে জানায় সেই সম্পর্কের মানুষটি কে। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আবদ শব্দকে সম্মানের উপাধি হিসেবে আলাদা করে ব্যাখ্যা করেনি। তাই সে কথা কারও নামে বলা হচ্ছে না।"
          },
          {
            "en": "What as-Sa'di does say comes at the honour from another side. Allah, he writes, chose and selected Zakariyya, upon him be peace, for His message and singled him out with His revelation. Zakariyya carried it out as his fellow messengers did: he called the servants to their Lord, taught them what Allah had taught him, and gave them sincere counsel in his life and after his death, like his brothers among the messengers and those who followed them. The servant named here was one who also served.",
            "bn": "সা'দী যা বলেন, তা এ সম্মানের কাছে পৌঁছায় অন্য দিক দিয়ে। তাঁর ভাষায়, আল্লাহ যাকারিয়্যা (আঃ)-কে বেছে নিয়েছিলেন, মনোনীত করেছিলেন তাঁর রিসালাতের জন্য, আর তাঁকে বিশেষভাবে দিয়েছিলেন তাঁর ওহী। যাকারিয়্যা (আঃ) সে দায়িত্ব পালন করেছেন অন্য রাসূলদের মতোই। বান্দাদের তিনি ডেকেছেন তাদের রবের দিকে, আল্লাহ তাঁকে যা শিখিয়েছিলেন তা তাদের শিখিয়েছেন, জীবদ্দশায় ও মৃত্যুর পরেও তাদের কল্যাণ চেয়েছেন, তাঁর রাসূল ভাইদের আর তাঁদের অনুসারীদের মতো। এখানে যাঁকে বান্দা বলা হলো, তিনি নিজেও ছিলেন সেবায় নিবেদিত একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prophet Who Worked Wood",
          "bn": "কাঠের কাজ করা নবী"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a detail about his livelihood. His text names Sahih al-Bukhari for it and glosses it himself: Zakariyya used to eat from the work of his own hands, in carpentry. The wording that could be confirmed is in Sahih Muslim, number 2379, from Abu Hurayra, that the Messenger of Allah ﷺ said: Zakariyya was a carpenter. That is the whole hadith in Muslim's collection, which he included in his Sahih. The gloss about eating from his own earnings is Ibn Kathir's explanation, not part of the Prophet's words.",
            "bn": "ইবন কাসীর তাঁর জীবিকা নিয়ে একটি তথ্য যোগ করেন। তাঁর লেখায় এর উৎস হিসেবে সহীহ বুখারীর নাম আছে, আর ব্যাখ্যাটা তিনি নিজেই দেন: যাকারিয়্যা (আঃ) কাঠমিস্ত্রির কাজ করে নিজের হাতের উপার্জন খেতেন। যে বর্ণনাটি মিলিয়ে নিশ্চিত করা গেছে, তা সহীহ মুসলিমে, ২৩৭৯ নম্বরে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: যাকারিয়্যা ছিলেন কাঠমিস্ত্রি। মুসলিমের সংকলনে হাদীসটি পুরো এটুকুই, আর তিনি এটি তাঁর সহীহ গ্রন্থে রেখেছেন। নিজের উপার্জন খাওয়ার কথাটা ইবন কাসীরের ব্যাখ্যা, নবী ﷺ-এর কথার অংশ নয়।"
          },
          {
            "en": "Ibn Kathir returns to the point when he reaches 19:5 and 19:6. A carpenter who ate from his own earnings, he argues, would not usually have amassed wealth, and this is one of his reasons for reading the inheritance Zakariyya (AS) asked for as prophethood rather than property. For this verse the hadith does something simpler. The prophet whose story is about to be told under the word mercy was a working man who lived by his craft, and the title the verse gives him is servant.",
            "bn": "১৯:৫ ও ১৯:৬ আয়াতে পৌঁছে ইবন কাসীর আবার কথাটায় ফেরেন। তাঁর যুক্তি, যে কাঠমিস্ত্রি নিজের উপার্জনে খান, তাঁর হাতে সাধারণত বিপুল সম্পদ জমে না। যাকারিয়্যা (আঃ) যে উত্তরাধিকার চেয়েছিলেন, তাকে সম্পদ নয়, নবুওয়াত বলে বোঝার পেছনে এটি তাঁর একটি কারণ। এ আয়াতের বেলায় হাদীসটির কাজ আরও সরল। যে নবীর কাহিনি এখনই রহমতের শিরোনামে বলা হবে, তিনি ছিলেন খেটে খাওয়া মানুষ, নিজের হাতের কাজে চলতেন। আর আয়াত তাঁকে যে উপাধি দেয়, তা হলো বান্দা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Call Nobody Overheard",
          "bn": "যে ডাক কেউ শোনেনি"
        },
        "p": [
          {
            "en": "The next verse begins the story itself: idh nada rabbahu nida'an khafiyya, when he called to his Lord a hidden call. Why hidden? Al-Qurtubi says the commentators differed. One view: he hid it from his people so that he would not be blamed for asking for a child in old age, and because it was a worldly matter; if it were answered he would have what he wanted, and if not, no one would know. Others: he was sincere in it, with none but Allah aware; hidden deeds are better and further from showing off; it was secret from his people, in the depth of the night.",
            "bn": "পরের আয়াতেই কাহিনির শুরু: ইয নাদা রাব্বাহু নিদাআন খাফিয়্যা, যখন তিনি তাঁর রবকে ডেকেছিলেন গোপন ডাকে। গোপনে কেন? কুরতুবী বলেন, তাফসীরকারদের মধ্যে মতভেদ আছে। একটি মত: তিনি কওমের কাছ থেকে দোয়াটা লুকিয়েছিলেন, যাতে বুড়ো বয়সে সন্তান চাওয়ার জন্য কেউ তাঁকে দোষ না দেয়। তা ছাড়া বিষয়টা ছিল দুনিয়াবি। কবুল হলে তিনি চাওয়াটা পেয়ে যাবেন, না হলে কেউ জানবেও না। অন্য মতগুলো: দোয়াটা ছিল খাঁটি, আল্লাহ ছাড়া কেউ জানতেন না। গোপন আমল উত্তম, লোক দেখানো থেকে দূরে। আর ডাকটা ছিল কওমের অগোচরে, গভীর রাতে।"
          },
          {
            "en": "Al-Qurtubi calls all of these possible and the first the most apparent, and Allah knows best. Ibn Kathir records the first view in other words, from some commentators as al-Mawardi relates it: he hid his prayer so that, given his age, the request for a child would not be put down to foolishness. He then gives the second: he hid it because that is more beloved to Allah, with Qatada's comment on the verse. At-Tabari explains the secrecy as his dislike of showing off, and brings Ibn Jurayj: he did not want display.",
            "bn": "কুরতুবী বলেন, সবগুলো মতই সম্ভব, তবে প্রথমটাই বেশি স্পষ্ট, আর আল্লাহই ভালো জানেন। ইবন কাসীর প্রথম মতটি আনেন অন্য ভাষায়, কিছু তাফসীরকার থেকে, মাওয়ার্দীর বর্ণনায়: বয়সের কারণে সন্তান চাওয়াটাকে কেউ যেন বোকামি বলে না ধরে, তাই তিনি দোয়া গোপন রেখেছিলেন। তারপর দ্বিতীয় মত: গোপন রেখেছিলেন, কারণ সেটাই আল্লাহর কাছে বেশি প্রিয়। সঙ্গে আয়াতটির ওপর কাতাদার মন্তব্যও আনেন। তাবারী গোপনীয়তার কারণ বলেন লোক দেখানোর প্রতি তাঁর অপছন্দ। সঙ্গে আনেন ইবন জুরাইজের কথা: তিনি লোক দেখাতে চাননি।"
          },
          {
            "en": "As-Sa'di and the Muyassar both say he called in secret so that it would be more complete in sincerity, and the Muyassar adds: more hopeful of an answer. Al-Qurtubi draws a ruling from it: the verse is a plain text that quietness is the preferred way to supplicate, because Allah praised Zakariyya for it. None of these views finds fault in him; the blame, where it appears, is what people might have said. What he said in that call, in 19:4, has its own article.",
            "bn": "সা'দী ও মুয়াসসার দুজনেই বলেন, তিনি গোপনে ডেকেছিলেন, যাতে ইখলাস হয় আরও পূর্ণ। মুয়াসসার যোগ করে: কবুলের আশাও তাতে বেশি। কুরতুবী এ থেকে একটি বিধান টানেন। তাঁর মতে আয়াতটি স্পষ্ট দলিল যে দোয়া চুপিচুপি করাই উত্তম, কারণ এ জন্য আল্লাহ যাকারিয়্যা (আঃ)-এর প্রশংসা করেছেন। এই মতগুলোর কোনোটিই তাঁর কোনো দোষ ধরে না। দোষারোপের কথা যেখানে এসেছে, তা লোকে কী বলতে পারত সেই প্রসঙ্গে। সেই ডাকে তিনি কী বলেছিলেন, তা ১৯:৪ আয়াতে, আর তার আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Told So He Is Loved",
          "bn": "ভালোবাসা জাগাতে বলা কাহিনি"
        },
        "p": [
          {
            "en": "As-Sa'di gives a reason for telling such stories at all. In setting out Allah's mercy to those close to Him, and the cause by which it reached them, there is something that calls to the love of Allah, to remembering Him often and knowing Him, and to the means that lead to Him. On that reading the verse is more than a heading. It is an invitation: here is how mercy came to one servant; look at the cause, and take the same road.",
            "bn": "এমন কাহিনি কেন বলা হয়, সা'দী তার একটা কারণ দেখান। আল্লাহ তাঁর প্রিয় বান্দাদের প্রতি কীভাবে রহমত করেছেন, আর কোন কারণে সে রহমত তাদের কাছে পৌঁছেছে, তা খুলে বললে মানুষের মনে আল্লাহর প্রতি ভালোবাসা জাগে। তাঁকে বেশি বেশি স্মরণ করার আর চেনার টান তৈরি হয়, তাঁর কাছে পৌঁছানোর পথের দিকেও মন যায়। এভাবে দেখলে আয়াতটি শুধু শিরোনাম নয়, একটা দাওয়াত। একজন বান্দার কাছে রহমত এভাবে এসেছিল। কারণটা দেখুন, আর সেই পথ ধরুন।"
          },
          {
            "en": "Beyond the carpenter report, no commentary fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. What remains is the shape of the sentence. Mercy is named before the prayer, the servant before his name, and the Lord before both. The reader of Surah Maryam meets the outcome first, so that every word of the hidden call that follows can be heard as the words of a man whose story was already titled mercy.",
            "bn": "কাঠমিস্ত্রির বর্ণনাটি ছাড়া এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে আর কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও বলেনি। বাকি থাকে বাক্যটির গড়ন। দোয়ার আগে আসে রহমতের নাম, নামের আগে আসে বান্দা পরিচয়, আর দুটোরই আগে রব। সূরা মারইয়ামের পাঠক তাই ফলাফলটা আগে জেনে নেন। পরের গোপন ডাকের প্রতিটি কথা তখন শোনা যায় এমন এক মানুষের কথা হিসেবে, যাঁর কাহিনির শিরোনাম আগেই লেখা হয়ে গেছে: রহমত।"
          }
        ]
      }
    ]
  },
  "19:4": {
    "sections": [
      {
        "h": {
          "en": "Mercy Named Before the Story",
          "bn": "কাহিনির আগেই রহমতের নাম"
        },
        "p": [
          {
            "en": "Surah Maryam opens its first story with a heading: dhikru rahmati rabbika 'abdahu Zakariyya, a mention of your Lord's mercy to His servant Zakariyya. Ibn Kathir reads it as a reminder of Allah's mercy upon His servant, and notes that Yahya ibn Ya'mar recited it as a verb, dhakkara, He has reminded. So the reader knows the outcome is mercy before a single word of the prayer has been heard.",
            "bn": "সূরা মারইয়াম তার প্রথম কাহিনি শুরু করে একটা শিরোনাম দিয়ে: যিকরু রাহমাতি রাব্বিকা আবদাহু যাকারিয়্যা, তোমার রবের রহমতের বিবরণ, তাঁর বান্দা যাকারিয়্যার প্রতি। ইবন কাসীর বলেন, এ হলো বান্দার প্রতি আল্লাহর রহমতের স্মরণ। তিনি আরও জানান, ইয়াহইয়া ইবন ইয়া'মার শব্দটি ক্রিয়া হিসেবে পড়েছেন: যাক্কারা, তিনি স্মরণ করিয়ে দিলেন। দোয়ার একটি শব্দ শোনার আগেই পাঠক তাই জেনে যান, এ গল্পের শেষটা রহমতে।"
          },
          {
            "en": "19:3 sets the scene: idh nada rabbahu nida'an khafiyya, when he called to his Lord a hidden call. At-Tabari carries a report from as-Suddi that Zakariyya (AS) longed for a child, so he stood and prayed, and then called upon his Lord in secret with the words of 19:4 through to 19:6. At-Tabari then makes the link explicit: the hidden call with which he called his Lord was exactly this, that he said rabbi inni wahana al-'azmu minni. 19:4 is not a second prayer after the quiet one; it is the quiet one, given in full.",
            "bn": "১৯:৩ আয়াত দৃশ্যটা সাজিয়ে দেয়: ইয নাদা রাব্বাহু নিদাআন খাফিয়্যা, যখন তিনি তাঁর রবকে ডেকেছিলেন গোপন ডাকে। তাবারী সুদ্দীর একটি বর্ণনা আনেন। যাকারিয়্যা (আঃ)-এর মনে সন্তানের আকাঙ্ক্ষা জাগল। তিনি উঠে নামায পড়লেন, তারপর চুপিচুপি রবকে ডাকলেন ১৯:৪ থেকে ১৯:৬ আয়াতের কথাগুলো দিয়ে। এরপর তাবারী যোগসূত্রটা খুলে বলেন: যে গোপন ডাকে তিনি রবকে ডেকেছিলেন, তা ছিল ঠিক এই কথা, রাব্বি ইন্নী ওয়াহানাল আযমু মিন্নী। কাজেই ১৯:৪ আলাদা কোনো দোয়া নয়। ওই গোপন ডাকটাই এখানে পুরোটা শোনানো হয়েছে।"
          },
          {
            "en": "Why quietly? Ibn Kathir, in the abridged English, answers that he made his supplication in secret because that is more beloved to Allah, and he brings Qatada's comment on the verse: Allah knows the pious heart, and He hears the hidden voice. So the words that follow had a single Listener, and He already knew everything they describe.",
            "bn": "চুপিচুপি কেন? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য জবাব দেয়: গোপনে দোয়া করা আল্লাহর কাছে বেশি প্রিয়, তাই তিনি গোপনে ডেকেছিলেন। সঙ্গে আয়াতটির ওপর কাতাদার মন্তব্য আনা হয়েছে: আল্লাহ মুত্তাকী হৃদয়কে চেনেন, গোপন আওয়াজও শোনেন। পরের কথাগুলোর শ্রোতা তাই একজনই, আর যা কিছু বলা হবে তার সবটাই তিনি আগে থেকে জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Thinned by the Years",
          "bn": "বয়সে ক্ষয়ে যাওয়া হাড়"
        },
        "p": [
          {
            "en": "Rabbi inni wahana al-'azmu minni: my Lord, the bone in me has weakened. Al-Qurtubi notes that wahana is read with each of the three short vowels on its middle letter, and in every reading it means to become weak; he gives the conjugation wahana yahinu, and records a second one from Abu Zayd. At-Tabari glosses wahana as weakened and grew thin, from old age, and al-Baghawi gives the same two verbs with the same cause. The Muyassar paraphrases the whole clause in the first person: I have grown old, and my bone has weakened.",
            "bn": "রাব্বি ইন্নী ওয়াহানাল আযমু মিন্নী: হে আমার রব, আমার ভেতরের হাড় দুর্বল হয়ে গেছে। কুরতুবী জানান, ওয়াহানা শব্দের মাঝের অক্ষরটি তিনটি হরকতেই পড়া হয়েছে, আর প্রতিটি পাঠেই অর্থ দুর্বল হওয়া। তিনি ওয়াহানা ইয়াহিনু রূপটি দেন, আর আবু যায়দ থেকে আরেকটি রূপ উল্লেখ করেন। তাবারীর ব্যাখ্যায় ওয়াহানা মানে দুর্বল হলো ও পাতলা হয়ে গেল, বার্ধক্যের কারণে। বাগাভীও একই দুই ক্রিয়া আর একই কারণ বলেন। মুয়াসসার পুরো বাক্যটাকে উত্তম পুরুষে খুলে বলে: আমি বুড়ো হয়ে গেছি, আমার হাড় দুর্বল হয়ে পড়েছে।"
          },
          {
            "en": "The early authorities at-Tabari cites put it just as plainly. Qatada says: the bone in me has weakened. Mujahid says nahala al-'azm, the bone has wasted and grown thin. Al-Baghawi adds from Qatada a concrete detail: he was complaining of his molars falling out. At-Tabari also records, through 'Abd ar-Razzaq, that Sufyan ath-Thawri said: it has reached me that Zakariyya was seventy years old. Ath-Thawri names no source for it, so it is reported here only as what reached him.",
            "bn": "তাবারী পূর্বসূরিদের যেসব কথা আনেন, সেগুলোও একই রকম সোজা। কাতাদা বলেন: আমার হাড় দুর্বল হয়ে গেছে। মুজাহিদ বলেন: নাহালাল আযম, হাড় ক্ষয়ে শীর্ণ হয়ে গেছে। বাগাভী কাতাদা থেকে একটা বাস্তব খুঁটিনাটি যোগ করেন: তিনি মাড়ির দাঁত পড়ে যাওয়ার কষ্টের কথা বলছিলেন। তাবারী আবদুর রাযযাকের সূত্রে সুফইয়ান সাওরীর একটি কথাও আনেন: আমার কাছে খবর পৌঁছেছে, যাকারিয়্যার বয়স তখন সত্তর বছর। সাওরী এর কোনো সূত্র বলেননি, তাই কথাটা এখানে শুধু তাঁর কাছে পৌঁছানো খবর হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pillar of the Body",
          "bn": "দেহের মূল খুঁটি"
        },
        "p": [
          {
            "en": "Why name the bone, rather than strength in general? Al-Qurtubi gives two reasons. The bone is the body's pillar: by it the body stands, and it is the foundation of its build, so that when it weakens, the rest of a person's strength gives way and collapses with it. And it is the hardest and firmest thing in the body, so if it has weakened, whatever lies beyond it is weaker still. As-Sa'di makes the first point in a single line: when the bone, the support of the body, weakens, everything else weakens too.",
            "bn": "সাধারণভাবে শক্তির কথা না বলে হাড়ের নাম কেন? কুরতুবী দুটি কারণ দেখান। প্রথমত, হাড় দেহের খুঁটি। এর ওপর ভর করেই শরীর দাঁড়িয়ে থাকে, এটাই তার গঠনের ভিত। হাড় দুর্বল হলে মানুষের বাকি সব শক্তিও একে একে ভেঙে পড়ে। দ্বিতীয়ত, দেহে হাড়ের চেয়ে শক্ত আর মজবুত কিছু নেই। সবচেয়ে শক্ত জিনিসটাই যদি দুর্বল হয়ে যায়, বাকিগুলোর অবস্থা তো আরও নাজুক। সা'দী প্রথম কথাটা এক বাক্যে বলে দেন: হাড় দেহের অবলম্বন, হাড় দুর্বল হলে বাকি সবই দুর্বল হয়ে পড়ে।"
          },
          {
            "en": "Al-Qurtubi also explains the singular. The verse does not say al-'izam, the bones, because the singular is what points to the kind as such: the very kind of thing that is the body's pillar and its hardest component has been touched by weakness. A plural, he says, would have aimed at a different meaning, that not some of his bones had weakened but all of them. Ma'arif al-Qur'an makes the bodily point for its reader: the bones keep the body firm and upright, and when they lose their strength the whole body turns weak.",
            "bn": "একবচনের ব্যাখ্যাও কুরতুবী দেন। আয়াত আল-ইযাম, অর্থাৎ হাড়গুলো, বলেনি। কারণ একবচনই গোটা জাতটাকে বোঝায়। যে জিনিস দেহের খুঁটি, দেহের সবচেয়ে শক্ত উপাদান, সেই জিনিসটাকেই দুর্বলতা ছুঁয়ে ফেলেছে। তাঁর মতে বহুবচন হলে অর্থ অন্যদিকে যেত। তখন বোঝাত, কিছু হাড় নয়, সব হাড়ই দুর্বল হয়েছে। মাআরিফুল কুরআন কথাটা শরীরের ভাষায় বলে: হাড়ই দেহকে মজবুত ও সোজা রাখে, হাড় শক্তি হারালে গোটা শরীরটাই দুর্বল হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "White Spreading Like Flame",
          "bn": "আগুনের মতো ছড়ানো শুভ্রতা"
        },
        "p": [
          {
            "en": "Washta'ala ar-ra'su shayban: and the head has blazed with white. Al-Qurtubi calls this one of the finest metaphors in the speech of the Arabs. Ishti'al, he explains, is the spreading of fire's rays, and the spread of white hair across the head is likened to it; the sense is, I have grown old and weak. Ma'arif al-Qur'an gives the literal meaning as a sudden burst of fire, used here for grey hair covering the head like a glow of fire.",
            "bn": "ওয়াশতাআলার রা'সু শাইবা: আর মাথা জ্বলে উঠেছে শুভ্রতায়। কুরতুবী একে আরবদের ভাষার সবচেয়ে সুন্দর রূপকগুলোর একটি বলেছেন। তাঁর ব্যাখ্যায় ইশতিআল মানে আগুনের শিখা চারদিকে ছড়িয়ে পড়া। মাথায় পাকা চুলের ছড়িয়ে পড়াকে তার সঙ্গে তুলনা করা হয়েছে। মর্ম হলো: আমি বুড়ো হয়েছি, দুর্বল হয়েছি। মাআরিফুল কুরআন শব্দটির আক্ষরিক অর্থ বলে হঠাৎ দপ করে জ্বলে ওঠা আগুন। এখানে তা উপমা হয়েছে পাকা চুলের, যা আগুনের আভার মতো মাথা ঢেকে ফেলেছে।"
          },
          {
            "en": "Al-Qurtubi notices two more things in the wording. The blazing is attributed to the head, the place where the hair grows and springs from, rather than to the hair itself. And the verse says the head, not my head, content that the listener knows whose head it is: Zakariyya's own. The Muyassar's paraphrase sets the image aside for the plain fact: the white has spread through my head. Al-Baghawi's is plainer still: the hair of the head turned white.",
            "bn": "শব্দবিন্যাসে কুরতুবী আরও দুটি জিনিস লক্ষ করেন। জ্বলে ওঠার কাজটা চুলের ওপর নয়, চাপানো হয়েছে মাথার ওপর, অর্থাৎ যেখানে চুল জন্মায় ও গজায়। আবার আয়াত বলেছে শুধু মাথা, আমার মাথা বলেনি। কার মাথা, শ্রোতা তা জানেন: যাকারিয়্যা (আঃ)-এর নিজের। মুয়াসসার রূপকটা পাশে রেখে সোজা তথ্যটা বলে: আমার মাথায় পাকা চুল ছড়িয়ে পড়েছে। বাগাভী আরও সরল: মাথার চুল সাদা হয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir reads the image as white catching fire inside the black: the grey has blazed up among the dark hair. He supports it with lines from the Maqsura of Ibn Durayd, in which the poet's head, in its colour, resembles the fringe of dawn beneath the trailing skirts of night, and the white kindles in its black as fire kindles in embers of ghada wood. Then Ibn Kathir states the purpose of the whole sentence: to tell of weakness and old age, and of their signs, the outward and the inward.",
            "bn": "ইবন কাসীর ছবিটা দেখেন এভাবে: কালোর ভেতরে সাদা আগুন ধরেছে, কালো চুলের মাঝে পাকা চুল দাউদাউ করে উঠেছে। সমর্থনে তিনি ইবন দুরাইদের মাকসূরা কাব্য থেকে কয়েকটি চরণ আনেন। সেখানে কবির মাথার রং যেন রাতের ঝুলে থাকা আঁচলের নিচে ভোরের প্রথম কিনারা। আর তার কালোর মধ্যে সাদা জ্বলে উঠেছে, যেমন গাযা কাঠের অঙ্গারে আগুন জ্বলে। তারপর ইবন কাসীর পুরো বাক্যের উদ্দেশ্য বলে দেন: দুর্বলতা আর বার্ধক্যের খবর দেওয়া, সঙ্গে তার বাইরের ও ভেতরের লক্ষণগুলোরও।"
          }
        ]
      },
      {
        "h": {
          "en": "One Accusative, Two Readings",
          "bn": "এক যবর, দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The accusative shayban, in white, divided the grammarians, and both at-Tabari and al-Qurtubi keep the difference open. At-Tabari reports that some grammarians of Basra took it as a verbal noun drawn from the sense of the sentence: in saying ishta'ala he meant shaba, he went grey, so shayban stands as its verbal noun; they denied it was like tafaqqa'tu shahman, I burst with fat. Another took it as a specification, since it is possible to say both my head's grey has blazed and my head has blazed in grey, exactly as in that phrase.",
            "bn": "শাইবান শব্দের যবর নিয়ে নাহবিদদের মধ্যে মতভেদ আছে। তাবারী ও কুরতুবী দুজনেই মতভেদটা খোলা রেখেছেন। তাবারী জানান, বসরার কিছু নাহবিদ একে মাসদার ধরেছেন, যা এসেছে বাক্যের অর্থ থেকে। ইশতাআলা বলে আসলে বোঝানো হয়েছে শাবা, অর্থাৎ চুল পেকেছে, তাই শাইবান তার মাসদার। তাঁরা মানতেন না যে এটা তাফাক্কা'তু শাহমান, অর্থাৎ চর্বিতে ফেটে পড়ছি, ধরনের বাক্য। আরেকজন একে তাফসীর বা নির্দিষ্টকারী পদ ধরেছেন। কারণ বলা যায় আমার মাথার পাকা চুল জ্বলে উঠেছে, আবার বলা যায় আমার মাথা জ্বলে উঠেছে পাকা চুলে, ঠিক ওই বাক্যের মতো।"
          },
          {
            "en": "Al-Qurtubi names the two sides. The verbal-noun reading is al-Akhfash's, on the ground that ishta'ala means shaba; az-Zajjaj held it to be a specification, tamyiz. Al-Qurtubi then cites an-Nahhas, who preferred al-Akhfash's view because shayban is derived from a verb, and so a verbal noun suits it better. At-Tabari leaves the two side by side without choosing. Either way the meaning of the clause is unchanged.",
            "bn": "কুরতুবী দুই পক্ষের নাম বলেন। মাসদারের মতটি আখফাশের, কারণ তাঁর মতে ইশতাআলা মানে শাবা। যাজ্জাজের মতে এটি তাময়ীয, অর্থাৎ নির্দিষ্টকারী পদ। এরপর কুরতুবী নাহহাসের কথা আনেন। নাহহাস আখফাশের মতকে অগ্রাধিকার দিয়েছেন, কারণ শাইবান ক্রিয়া থেকে গঠিত, তাই মাসদার হিসেবেই একে বেশি মানায়। তাবারী দুটি মত পাশাপাশি রেখেছেন, কোনোটি বেছে নেননি। যেটাই ধরা হোক, বাক্যের অর্থে কোনো বদল আসে না।"
          },
          {
            "en": "Two smaller notes complete the picture. Al-Qurtubi records that Abu 'Amr merged the sin of ar-ra'su into the shin of shayban in recitation, and he defines shayb as white hair mixing with black. Al-Baghawi glosses shayban with shamat, the grey of hair in which white and black are mingled. Both definitions fit Ibn Kathir's image of white blazing among the black, and the Muyassar's verb for it, intashara, spread.",
            "bn": "আরও দুটি ছোট কথা ছবিটা পূর্ণ করে। কুরতুবী জানান, তিলাওয়াতে আবু আমর আর-রা'সু শব্দের সীন অক্ষরকে শাইবান শব্দের শীন অক্ষরের সঙ্গে মিলিয়ে পড়েছেন। তিনি শাইবের সংজ্ঞাও দেন: কালো চুলের সঙ্গে সাদা চুলের মিশে যাওয়া। বাগাভী শাইবানের অর্থ বলেন শামাত, অর্থাৎ সাদা-কালো মেশানো পাকা চুল। দুটি সংজ্ঞাই মেলে ইবন কাসীরের ছবির সঙ্গে, যেখানে কালোর মাঝে সাদা জ্বলে উঠছে। মুয়াসসারের ক্রিয়াটিও তাই বলে: ইনতাশারা, ছড়িয়ে পড়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lifetime of Answered Calls",
          "bn": "সারা জীবনের সাড়া পাওয়া ডাক"
        },
        "p": [
          {
            "en": "Then the clause that turns the verse: wa lam akun bi-du'a'ika rabbi shaqiyya, and I have never been, in calling on You, my Lord, shaqiyy. At-Tabari explains: I was never made wretched, my Lord, by calling on You, because You never disappointed my prayer before, when I called on You in my need; rather You answered and fulfilled it. He cites Ibn Jurayj: You used to let me know the answer in times past. Ibn Kathir: I have known nothing from You but the answer, and You never once turned me back in anything I asked of You.",
            "bn": "এরপর সেই বাক্য, যা আয়াতের মোড় ঘুরিয়ে দেয়: ওয়া লাম আকুন বিদুআইকা রাব্বি শাকিয়্যা, হে আমার রব, তোমাকে ডেকে আমি কখনো শাকী হইনি। তাবারীর ব্যাখ্যা: হে রব, তোমাকে ডেকে আমি কখনো হতভাগা হইনি। কারণ আগে যখনই প্রয়োজনে তোমাকে ডেকেছি, তুমি আমার দোয়া ব্যর্থ করোনি, বরং সাড়া দিয়েছ, প্রয়োজন মিটিয়েছ। তিনি ইবন জুরাইজের কথা আনেন: অতীতে তুমি আমাকে কবুলের স্বাদ চিনিয়ে দিয়েছ। ইবন কাসীর বলেন: তোমার কাছ থেকে আমি কবুল ছাড়া আর কিছু পাইনি, যা চেয়েছি তাতে তুমি কখনো আমাকে ফিরিয়ে দাওনি।"
          },
          {
            "en": "Al-Qurtubi gives the word's core: shaqiya bi-kadha is said of a person who toiled at a thing and did not obtain what he sought. So the clause means: You did not let my prayer come to nothing when I called on You; You accustomed me to being answered. As-Sa'di widens it: You never sent me back disappointed or deprived of an answer; You have always been gracious to me and answered my prayer, and Your kindnesses have followed in succession. The Muyassar: I was never before deprived of the answer to prayer.",
            "bn": "শব্দটির মূল অর্থ কুরতুবী বলে দেন: শাকিয়া বিকাযা বলা হয় তখন, যখন কেউ কোনো কাজে খেটে মরেছে অথচ যা চেয়েছিল তা পায়নি। তাহলে বাক্যটির মানে দাঁড়ায়: তোমাকে ডাকলে তুমি আমার দোয়া বৃথা যেতে দাওনি, আমাকে সাড়া পেয়েই অভ্যস্ত করেছ। সা'দী কথাটা আরও খুলে বলেন: হে রব, তুমি আমাকে কখনো নিরাশ করে বা কবুল থেকে বঞ্চিত করে ফেরাওনি। বরং সব সময় আমার প্রতি সদয় থেকেছ, আমার দোয়ায় সাড়া দিয়েছ, তোমার অনুগ্রহ একের পর এক আসতেই থেকেছে। মুয়াসসার বলে: আগে কখনো আমি দোয়া কবুল থেকে বঞ্চিত হইনি।"
          },
          {
            "en": "Al-Baghawi agrees with this reading, then records a second under qila, it is said: the meaning is, when You called me to faith, I believed, and I was not made wretched by abandoning faith. On that reading du'a'ika is Allah's call to Zakariyya, not Zakariyya's call to Allah. Al-Baghawi gives it without preferring it, and the other commentators read the clause only as a report of prayers already answered.",
            "bn": "বাগাভীও এই ব্যাখ্যার সঙ্গে একমত। তারপর 'কীলা', অর্থাৎ বলা হয়, বলে তিনি দ্বিতীয় একটি ব্যাখ্যা আনেন: তুমি যখন আমাকে ঈমানের দিকে ডেকেছ, আমি ঈমান এনেছি, ঈমান ছেড়ে হতভাগা হইনি। এ ব্যাখ্যায় বিদুআইকা মানে যাকারিয়্যার আল্লাহকে ডাকা নয়, বরং যাকারিয়্যাকে আল্লাহর ডাক। বাগাভী একে অগ্রাধিকার দেননি। অন্য তাফসীরকারেরা বাক্যটিকে কেবল আগের কবুল হওয়া দোয়ার বিবরণ হিসেবেই পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Weakness and Favour as Means",
          "bn": "দুর্বলতা ও অনুগ্রহ, দুটোই ওসিলা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as two kinds of tawassul, of drawing near to Allah through a means. White hair, he says, is the evidence of weakness and age, the messenger of death, its forerunner and its warner. So Zakariyya (AS) sought nearness to Allah through his weakness and incapacity, and this, as-Sa'di says, is among the means most beloved to Allah, because it shows a person disowning any power and strength of his own and attaching his heart to Allah's power and strength.",
            "bn": "সা'দী আয়াতটিতে দুই ধরনের তাওয়াসসুল দেখেন, অর্থাৎ কোনো মাধ্যম ধরে আল্লাহর নৈকট্য চাওয়া। তিনি বলেন, পাকা চুল দুর্বলতা ও বার্ধক্যের প্রমাণ। এ হলো মৃত্যুর দূত, তার অগ্রদূত, তার সতর্ককারী। তাই যাকারিয়্যা (আঃ) নিজের দুর্বলতা আর অক্ষমতাকে ওসিলা বানিয়ে আল্লাহর কাছে গেলেন। সা'দীর মতে আল্লাহর কাছে এটা সবচেয়ে প্রিয় ওসিলাগুলোর একটি। কারণ এতে বান্দা নিজের সব ক্ষমতা ও শক্তির দাবি ছেড়ে দেয়, আর তার মন জুড়ে যায় আল্লাহর ক্ষমতা ও শক্তির সঙ্গে।"
          },
          {
            "en": "The second means is the record of past answers. As-Sa'di calls it tawassul through Allah's favour upon him and His answering of his earlier prayers: he asked the One who had been good to him before to complete that goodness afterwards. Al-Qurtubi states a general rule in the name of the scholars: it is recommended that a person mention in his supplication Allah's blessings upon him and whatever befits humility. Wahana al-'azmu minni is a display of humility; the final clause is a display of Allah's habitual favour in answering his prayers.",
            "bn": "দ্বিতীয় ওসিলা হলো আগের কবুল হওয়া দোয়ার হিসাব। সা'দী একে বলেন আল্লাহর অনুগ্রহ আর আগের দোয়াগুলো কবুলের মাধ্যমে তাওয়াসসুল। যিনি আগে দয়া করেছেন, তাঁর কাছেই তিনি চাইলেন দয়াটা পরেও পূর্ণ করে দিতে। কুরতুবী আলেমদের নামে একটা সাধারণ নিয়ম বলেন: দোয়ায় নিজের ওপর আল্লাহর নেয়ামতের কথা আর বিনয়ের উপযোগী কথা বলা মুস্তাহাব। ওয়াহানাল আযমু মিন্নী হলো বিনয়ের প্রকাশ। আর শেষ বাক্যটি প্রকাশ করে দোয়া কবুলে আল্লাহর চিরাচরিত অনুগ্রহ।"
          },
          {
            "en": "Al-Qurtubi closes with an anecdote that makes the second means vivid. A man in need came to someone and said: I am the one you were good to at such and such a time. The other replied: welcome to one who seeks a means to us through us, and met his need. Ma'arif al-Qur'an, citing al-Qurtubi, draws the lesson for its reader: for a supplication to be accepted it is better to mention one's weakness, destitution and inadequacy, and scholars have stressed recounting Allah's blessings and one's own need before asking.",
            "bn": "দ্বিতীয় ওসিলাটা স্পষ্ট করতে কুরতুবী একটা ঘটনা দিয়ে শেষ করেন। এক অভাবী লোক একজনের কাছে এসে বলল: আমি সেই লোক, যার প্রতি আপনি অমুক সময়ে দয়া করেছিলেন। তিনি বললেন: স্বাগতম তাকে, যে আমাদের কাছে আমাদেরকেই ওসিলা বানিয়ে এসেছে। তারপর তার প্রয়োজন মিটিয়ে দিলেন। মাআরিফুল কুরআন কুরতুবীর বরাতে পাঠকের জন্য শিক্ষাটা বের করে: দোয়া কবুলের জন্য নিজের দুর্বলতা, অভাব আর অক্ষমতার কথা বলা উত্তম। আলেমরা জোর দিয়েছেন, চাওয়ার আগে আল্লাহর নেয়ামত আর নিজের প্রয়োজনের কথা বলে নিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Request Still to Come",
          "bn": "চাওয়াটা আসে পরে"
        },
        "p": [
          {
            "en": "19:4 asks for nothing yet. The request comes in 19:5 and 19:6. Ibn Kathir, in the abridged English, reports from Mujahid, Qatada and as-Suddi that the mawali he feared were his succeeding relatives, and that he feared they would be a wicked generation; so he asked for a son who would be a prophet after him and guide them. Ibn Kathir argues that the inheritance meant is prophethood, not wealth, and cites Mujahid that it was knowledge. The glad tidings of Yahya in 19:7 and Zakariyya's question in 19:8 have their own articles.",
            "bn": "১৯:৪ আয়াতে এখনো কিছু চাওয়া হয়নি। চাওয়াটা আসে ১৯:৫ ও ১৯:৬ আয়াতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য মুজাহিদ, কাতাদা ও সুদ্দী থেকে জানায়, তিনি যে মাওয়ালীর ভয় করছিলেন তারা তাঁর পরবর্তী আত্মীয়স্বজন। তাঁর ভয় ছিল, পরের প্রজন্মটা অসৎ হবে। তাই তিনি এমন পুত্র চাইলেন, যে তাঁর পরে নবী হয়ে তাদের পথ দেখাবে। ইবন কাসীরের যুক্তি, এখানে উত্তরাধিকার মানে নবুওয়াত, সম্পদ নয়। মুজাহিদের মতে তা ছিল ইলম। ১৯:৭ আয়াতে ইয়াহইয়ার সুসংবাদ আর ১৯:৮ আয়াতে যাকারিয়্যা (আঃ)-এর প্রশ্ন নিয়ে আলাদা লেখা আছে।"
          },
          {
            "en": "None of the commentaries on 19:4 attaches a hadith to this verse, so none is offered here. What the verse leaves is a shape for asking. Name your weakness plainly, as he named the bone and the white hair, since confessing weakness is, in as-Sa'di's words, among the means Allah loves most. Then name what Allah has already done for you. The whole preface rests on two things a servant can say truthfully: I have no strength of my own, and You have never once failed me.",
            "bn": "১৯:৪ আয়াতের কোনো তাফসীরেই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করা হয়নি, তাই এখানেও কোনো হাদীস আনা হলো না। আয়াতটি রেখে যায় চাওয়ার একটা ধরন। নিজের দুর্বলতার কথা খোলাখুলি বলুন, যেমন তিনি হাড় আর পাকা চুলের কথা বলেছেন। সা'দীর ভাষায়, দুর্বলতা স্বীকার করা আল্লাহর সবচেয়ে প্রিয় ওসিলাগুলোর একটি। তারপর বলুন, আল্লাহ এ পর্যন্ত আপনার জন্য কী কী করেছেন। পুরো ভূমিকাটা দাঁড়িয়ে আছে দুটি সত্য কথার ওপর, যা বান্দা মন খুলে বলতে পারে: আমার নিজের কোনো শক্তি নেই, আর তুমি আমাকে কখনো ফেরাওনি।"
          }
        ]
      }
    ]
  },
  "19:5": {
    "sections": [
      {
        "h": {
          "en": "A Fear, a Fact, a Request",
          "bn": "একটি ভয়, একটি বাস্তবতা, একটি আরজি"
        },
        "p": [
          {
            "en": "The previous verse was all preface: weak bones, a whitened head, a lifetime of answered prayer. Here Zakariyya (AS) finally names what he wants, and he does it in three clauses. Wa-inni khiftu al-mawaliya min wara'i: and I fear the mawali after me. Wa-kanat imra'ati 'aqiran: and my wife has been barren. Fa-hab li min ladunka waliyya: so grant me from Yourself a waliyy. A fear, a fact, and a request joined to both by the small word fa, so.",
            "bn": "আগের আয়াতটি ছিল পুরোটাই ভূমিকা। হাড় দুর্বল হয়ে গেছে, মাথা সাদা হয়ে জ্বলছে, আর সারা জীবনে তাঁর কোনো দোয়া খালি হাতে ফেরেনি। এবার যাকারিয়া (আঃ) অবশেষে বলেন তিনি কী চান। কথাটা আসে তিনটি অংশে। ওয়া ইন্নী খিফতুল মাওয়ালিয়া মিন ওয়ারাঈ: আমার পরে মাওয়ালীদের নিয়ে আমার ভয়। ওয়া কানাতিমরাআতী আকিরা: আমার স্ত্রী বন্ধ্যা। ফাহাব লী মিন লাদুনকা ওয়ালিয়্যা: কাজেই তোমার কাছ থেকে আমাকে একজন ওয়ালী দাও। প্রথমে ভয়, তারপর বাস্তবতা। আর ছোট্ট অব্যয় ফা, অর্থাৎ কাজেই, এ দুটোর সঙ্গে আরজিটাকে জুড়ে দিয়েছে।"
          },
          {
            "en": "The verse does not finish the thought. What the waliyy is to do, inherit from him and from the family of Ya'qub, and the plea that his Lord make him pleasing, follow in 19:6; the answer, a boy named Yahya, comes in 19:7. This article stays with the three clauses of 19:5, and with the question the commentators spent most of their effort on here: what exactly did he fear from his kin, and what did he want an heir to receive?",
            "bn": "আয়াতটি কথা শেষ করে না। ওয়ালী কী করবে, অর্থাৎ তাঁর এবং ইয়াকুব-বংশের উত্তরাধিকারী হবে, আর রব যেন তাকে সন্তুষ্টির পাত্র বানান, এসব আসে ১৯:৬ আয়াতে। জবাব আসে ১৯:৭ আয়াতে: ইয়াহইয়া নামের এক পুত্র। এই প্রবন্ধ থাকবে ১৯:৫ আয়াতের তিনটি অংশ নিয়েই। আর থাকবে সেই প্রশ্ন নিয়ে, যার পেছনে এখানে তাফসীরকারদের সবচেয়ে বেশি মনোযোগ গেছে। আত্মীয়দের কাছ থেকে তিনি ঠিক কিসের আশঙ্কা করছিলেন, আর উত্তরাধিকারী তাঁর কাছ থেকে কী পাবে বলে তিনি চেয়েছিলেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Cousins Next in Line",
          "bn": "বংশে যারা ঠিক পরের সারিতে"
        },
        "p": [
          {
            "en": "Al-mawali is the plural of mawla, and the commentators read it as his kin on the father's side. At-Tabari glosses the clause as: I fear my cousins and my 'asaba after me, and his text adds that mawla and waliyy are one word in the speech of the Arabs. He gives 'asaba, the paternal kin, with chains to Mujahid, Qatada and as-Suddi. Ma'arif al-Qur'an says the word has many meanings in Arabic and is used here for a cousin or another relation on the father's side.",
            "bn": "আল-মাওয়ালী শব্দটি মাওলার বহুবচন। তাফসীরকারেরা এর অর্থ নিয়েছেন পিতার দিকের আত্মীয়। তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: আমার পরে আমার চাচাতো ভাই আর আসাবাদের নিয়ে আমার ভয়। তাঁর লেখায় এ-ও আছে, আরবদের ভাষায় মাওলা আর ওয়ালী একই শব্দ। আসাবা, অর্থাৎ পিতৃকুলের আত্মীয়, এ অর্থটি তিনি সনদসহ এনেছেন মুজাহিদ, কাতাদা ও সুদ্দী থেকে। মাআরিফুল কুরআন বলে, আরবিতে শব্দটির অনেক অর্থ। এখানে তা চাচাতো ভাই বা পিতার দিকের অন্য আত্মীয় বোঝাতে এসেছে।"
          },
          {
            "en": "Al-Qurtubi gathers the meanings: the relatives, the cousins, and the 'asaba who stand next to him in lineage. The Arabs, he notes, call cousins mawali, and he cites a line of poetry: easy, sons of our uncle, easy, our mawali; do not dig up between us what lay buried. Al-Baghawi also begins from cousins, then lists three glosses: 'asaba from Mujahid, kalala from Abu Salih, and heirs from al-Kalbi. At-Tabari carries Abu Salih's kalala by several chains, and a report from Ibn 'Abbas that the mawali were the kalala, the near kin, who would inherit him.",
            "bn": "কুরতুবী অর্থগুলো একসঙ্গে করেন: আত্মীয়স্বজন, চাচাতো ভাইয়েরা, আর বংশধারায় তাঁর ঠিক পরে যারা দাঁড়ায় সেই আসাবা। তিনি বলেন, আরবরা চাচাতো ভাইদের মাওয়ালী বলে ডাকে। প্রমাণে একটি কবিতার চরণ আনেন: থামো, হে চাচার ছেলেরা, থামো, হে আমাদের মাওয়ালী! আমাদের মাঝে যা চাপা পড়ে আছে, তা খুঁড়ে তুলো না। বাগাভীও শুরু করেন চাচাতো ভাই দিয়ে। তারপর তিনটি ব্যাখ্যা দেন: মুজাহিদের মতে আসাবা, আবূ সালিহের মতে কালালা, আর কালবীর মতে ওয়ারিস। আবূ সালিহের কালালা-ব্যাখ্যা তাবারী এনেছেন কয়েকটি সনদে। সঙ্গে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা: মাওয়ালী মানে কালালা, সেই নিকট আত্মীয়রা, যারা তাঁর ওয়ারিস হতো।"
          },
          {
            "en": "As-Sa'di looks at the word from another side. For him the mawali are whoever would take charge over the Children of Isra'il after Zakariyya's death, and the fear is that they would not uphold the religion as it deserved or call Allah's servants to Him. The plain sense of this, he says, is that he saw no one among them fit to lead in religion. The word stays the same; what changes is whether the commentator hears in it a line of inheritance or a line of leadership.",
            "bn": "সা'দী শব্দটিকে দেখেন অন্য দিক থেকে। তাঁর কাছে মাওয়ালী মানে যাকারিয়া (আঃ)-এর মৃত্যুর পর বনী ইসরাঈলের দায়িত্ব যারা হাতে নেবে। ভয়টা হলো, তারা দ্বীনকে তার প্রাপ্য মর্যাদায় ধরে রাখবে না, আল্লাহর বান্দাদের তাঁর দিকে ডাকবে না। তিনি বলেন, এর বাহ্যিক অর্থ দাঁড়ায়, দ্বীনের নেতৃত্বের যোগ্য কাউকে তিনি তাদের মধ্যে দেখেননি। শব্দ একই থাকে। বদলায় শুধু এটুকু: তাফসীরকার এতে শোনেন উত্তরাধিকারের ধারা, নাকি নেতৃত্বের ধারা।"
          }
        ]
      },
      {
        "h": {
          "en": "After Me, and the Variants",
          "bn": "আমার পরে, আর পাঠের ভিন্নতা"
        },
        "p": [
          {
            "en": "Min wara'i means, word for word, from behind me. Al-Baghawi, as-Sa'di and the Muyassar all take it as after my death. At-Tabari gives after me, lest they inherit me, and then records a view he introduces with it was said: that it means before me, in front of me, a use of wara' he says he has already shown to be possible. Ibn 'Atiyya, quoted by al-Qurtubi, reads it as after me in time.",
            "bn": "মিন ওয়ারাঈ শব্দে শব্দে মানে আমার পেছন থেকে। বাগাভী, সা'দী আর মুয়াসসার তিনজনই এর অর্থ নিয়েছেন আমার মৃত্যুর পরে। তাবারী লেখেন: আমার পরে, তারা আমার ওয়ারিস হবে বলে। তারপর 'বলা হয়েছে' বলে একটি মত আনেন: এর অর্থ আমার সামনে, আমার আগে। ওয়ারা শব্দের এমন ব্যবহার যে চলে, তা তিনি আগেই দেখিয়েছেন বলে জানান। কুরতুবী ইবন আতিয়্যার উক্তি আনেন: সময়ের হিসেবে আমার পরে।"
          },
          {
            "en": "Three variants of recitation are reported. On al-mawali, Ibn Kathir notes that most read a fatha on its final ya', and that al-Kisa'i is reported to have kept it silent. On wara'i, al-Baghawi and al-Qurtubi report that Ibn Kathir the Qur'an reader, not the commentator, recited wara'iya with a fatha, the rest keeping it silent. And 'Uthman ibn 'Affan, with others al-Qurtubi names, is reported to have read khaffati al-mawali: my kin have dwindled. Al-Qurtubi calls this shadhdh and very remote. A rescue he relays from an-Nahhas, behind me at that time, is judged remote too, since 3:44 shows them many as they vied over Maryam.",
            "bn": "তিলাওয়াতে তিনটি ভিন্নতার কথা এসেছে। আল-মাওয়ালী শব্দের শেষ ইয়া প্রসঙ্গে ইবন কাসীর জানান, অধিকাংশ কারী এতে যবর পড়েছেন, আর কিসাঈ থেকে সাকিন পড়ার কথা বর্ণিত। ওয়ারাঈ প্রসঙ্গে বাগাভী ও কুরতুবী জানান, কারী ইবন কাসীর, তাফসীরকার ইবন কাসীর নন, পড়েছেন ওয়ারাইয়া, ইয়াতে যবর দিয়ে। বাকিরা পড়েছেন সাকিন দিয়ে। আর উসমান ইবন আফফান (রাঃ) এবং কুরতুবীর উল্লেখ করা আরও কয়েকজন থেকে পাঠ এসেছে খাফফাতিল মাওয়ালী, অর্থাৎ আমার আত্মীয়রা কমে গেছে। কুরতুবী একে বলেন শায, অনেক দূরের পাঠ। নাহহাস থেকে তিনি একটি সমাধান আনেন: আমার পেছনে মানে সেই সময়েই। সেটাও দূরের বলে গণ্য হয়, কারণ ৩:৪৪ আয়াত দেখায়, মারইয়ামকে নিয়ে প্রতিযোগিতার সময় তারা ছিল অনেক।"
          }
        ]
      },
      {
        "h": {
          "en": "His Property or the Religion",
          "bn": "সম্পদ, নাকি দ্বীন"
        },
        "p": [
          {
            "en": "Here the commentators truly divide. First, al-Qurtubi reports from Ibn 'Abbas, Mujahid and Qatada that Zakariyya (AS) feared his kin would inherit his property and the kalala would inherit him, and that he dreaded being inherited by anyone other than a child. Ibn 'Atiyya, quoted by al-Qurtubi, says most commentators held that he meant inheritance of property. Al-Qurtubi also records that al-Hasan split the request of 19:6 in two: the son would inherit property from Zakariyya, and prophethood and wisdom from the family of Ya'qub.",
            "bn": "এখানে তাফসীরকারেরা সত্যিই দুই ভাগ হয়ে যান। প্রথম পক্ষে কুরতুবী ইবন আব্বাস (রাঃ), মুজাহিদ ও কাতাদা থেকে বর্ণনা করেন: যাকারিয়া (আঃ)-এর ভয় ছিল, আত্মীয়রা তাঁর সম্পদের ওয়ারিস হবে, কালালা তাঁর উত্তরাধিকার পাবে। সন্তান ছাড়া অন্য কেউ তাঁর ওয়ারিস হোক, এটাই তাঁকে শঙ্কিত করেছিল। কুরতুবী ইবন আতিয়্যার কথা আনেন: অধিকাংশ তাফসীরকারের মতে তিনি সম্পদের উত্তরাধিকারই বুঝিয়েছেন। কুরতুবী হাসান থেকে আরেকটি ভাগ করা মত আনেন। ১৯:৬ আয়াতের আরজির দুই অংশ দুই রকম: পুত্র যাকারিয়া (আঃ)-এর কাছ থেকে পাবে সম্পদ, আর ইয়াকুব-বংশ থেকে পাবে নবুওয়াত ও হিকমত।"
          },
          {
            "en": "On the other side, al-Qurtubi gives a view az-Zajjaj relates from a group: Zakariyya's kin were neglectful of the religion, so he feared that with his death the religion would be lost, and asked for an heir who would uphold it after him. On this view, al-Qurtubi notes, he was not asking for someone to inherit his property, and al-Qurtubi calls it the sound one of the two views. As-Sa'di and the Muyassar take the same line: the fear was that they would not uphold Allah's religion as it deserved, nor call His servants to Him.",
            "bn": "অন্য দিকে কুরতুবী একটি মত আনেন, যা যাজ্জাজ একদল আলেম থেকে বর্ণনা করেছেন। যাকারিয়া (আঃ)-এর আত্মীয়রা দ্বীনের ব্যাপারে উদাসীন ছিল। তাই তাঁর ভয় হলো, তিনি মারা গেলে দ্বীন হারিয়ে যাবে। এ জন্য তিনি এমন উত্তরাধিকারী চাইলেন, যে তাঁর পরে দ্বীনকে ধরে রাখবে। কুরতুবী বলেন, এই মত অনুযায়ী তিনি সম্পদের ওয়ারিস চাননি। দুই মতের মধ্যে কুরতুবী এটাকেই সহীহ বলেন। সা'দী আর মুয়াসসারও একই পথে চলেন। তাঁদের মতে ভয়টা ছিল, ওরা আল্লাহর দ্বীনকে প্রাপ্য মর্যাদায় ধরে রাখবে না, তাঁর বান্দাদের তাঁর দিকে ডাকবে না।"
          },
          {
            "en": "Even inside al-Qurtubi's passage the two pull against each other. Ibn 'Atiyya, after saying most commentators took it as property, suggests that the hadith on prophets not being inherited from may state what was usual for them rather than every case, and asks the reader to weigh it. Yet the lines that follow in the passage call it most apparent and most fitting for Zakariyya (AS) that he meant knowledge and religion, the word inheritance being used figuratively. Abu Salih and others, al-Qurtubi adds, read from the family of Ya'qub as knowledge and prophethood. This article reports both sides and settles neither.",
            "bn": "কুরতুবীর নিজের আলোচনার ভেতরেই দুই মত পরস্পরকে টানে। ইবন আতিয়্যা প্রথমে বলেন, অধিকাংশ তাফসীরকার সম্পদ বুঝেছেন। তারপর ইঙ্গিত দেন, নবীদের উত্তরাধিকার না হওয়ার হাদীসটি হয়তো তাঁদের সাধারণ অবস্থার বিবরণ, প্রতিটি ক্ষেত্রের নিয়ম নয়। বিষয়টি পাঠককে ভেবে দেখতে বলেন। অথচ ঠিক পরের লাইনগুলো বলে, যাকারিয়া (আঃ)-এর জন্য সবচেয়ে স্পষ্ট ও মানানসই ব্যাখ্যা হলো তিনি ইলম ও দ্বীন বুঝিয়েছেন। সে ক্ষেত্রে উত্তরাধিকার শব্দটি রূপক অর্থে এসেছে। কুরতুবী আরও জানান, আবূ সালিহ ও অন্যরা ইয়াকুব-বংশের উত্তরাধিকার বলতে ইলম ও নবুওয়াত বুঝেছেন। এই প্রবন্ধ দুই পক্ষের কথাই তুলে ধরে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir's Three Reasons",
          "bn": "ইবন কাসীরের তিন যুক্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir argues the second side at length. On the common reading, he says, Zakariyya (AS) feared his kin would deal badly with the people after him, so he asked for a son who would be a prophet after him, leading them by his prophethood and what was revealed to him; he did not fear their inheriting his property. He gives three reasons. A prophet is too great in rank to grieve over wealth so far as to resent his kin as heirs. And Zakariyya was never said to be wealthy; he was a carpenter living by his own hands (see 19:2).",
            "bn": "দ্বিতীয় পক্ষের যুক্তি ইবন কাসীর বিস্তারিত দেন। তিনি বলেন, প্রচলিত পাঠ অনুযায়ী যাকারিয়া (আঃ)-এর ভয় ছিল, তাঁর পরে আত্মীয়রা মানুষের সঙ্গে মন্দ আচরণ করবে। তাই তিনি এমন পুত্র চেয়েছিলেন, যে তাঁর পরে নবী হবে, নবুওয়াত আর ওহীর আলোয় তাদের পরিচালনা করবে। তাঁর মতে সম্পদ ওদের হাতে যাবে, এ ভয় তিনি করেননি। এর পক্ষে তিনি তিনটি যুক্তি দেন। প্রথমত, নবীর মর্যাদা এত উঁচু যে সম্পদের জন্য এমন উদ্বিগ্ন হয়ে আত্মীয়দের উত্তরাধিকার অপছন্দ করা তাঁকে মানায় না। দ্বিতীয়ত, যাকারিয়া (আঃ) ধনী ছিলেন বলে কোথাও বলা হয়নি। তিনি ছিলেন কাঠমিস্ত্রি, নিজ হাতে উপার্জন করে খেতেন (দেখুন ১৯:২)।"
          },
          {
            "en": "The third reason is the hadith, and from it Ibn Kathir concludes that the request must mean the inheritance of prophethood. He draws in 27:16, Sulayman inherited Dawud: had property been meant, Sulayman would not have been singled out from his brothers, and there would be little point in reporting what every revealed law already knows, that a son inherits his father. Al-Qurtubi makes the same link, saying Sulayman inherited from Dawud wisdom and knowledge, not property left behind, and that Yahya likewise inherited from the family of Ya'qub.",
            "bn": "তৃতীয় যুক্তি হাদীস। তা থেকে ইবন কাসীর সিদ্ধান্তে পৌঁছান, এই আরজিতে নবুওয়াতের উত্তরাধিকারই বোঝানো হয়েছে। তিনি ২৭:১৬ আয়াত টেনে আনেন: সুলাইমান (আঃ) দাউদ (আঃ)-এর উত্তরাধিকারী হলেন। সম্পদ বোঝালে ভাইদের মধ্য থেকে শুধু সুলাইমানের নাম আলাদা করে আসত না। তা ছাড়া ছেলে বাবার ওয়ারিস হয়, এ তো সব শরীয়তেই জানা কথা। সেটা জানিয়ে দেওয়ায় বড় কোনো ফায়দা থাকত না। কুরতুবীও একই যোগসূত্র টানেন। তাঁর ভাষায়, সুলাইমান (আঃ) দাউদ (আঃ)-এর রেখে যাওয়া সম্পদ পাননি, পেয়েছেন হিকমত আর ইলম। ইয়াহইয়া (আঃ)-ও ইয়াকুব-বংশ থেকে এভাবেই উত্তরাধিকার পেয়েছেন।"
          },
          {
            "en": "The hadith Ibn Kathir places in both Sahihs by more than one route can be quoted from Sahih al-Bukhari, number 6727, from 'A'isha: The Prophet (ﷺ) said, \"Our (Apostles') property should not be inherited, and whatever we leave, is to be spent in charity.\" Al-Qurtubi adds a hadith from the Sunan of Abu Dawud, number 3641, from Abu ad-Darda': it says the scholars are the heirs of the prophets, and that the prophets left no dinar or dirham, only knowledge. The page fetched shows no grading from Abu Dawud. A further wording Ibn Kathir places in at-Tirmidhi could not be confirmed, so it is left aside.",
            "bn": "ইবন কাসীর বলেন, হাদীসটি দুই সহীহ গ্রন্থে একাধিক সূত্রে এসেছে। সহীহ বুখারীর ৬৭২৭ নম্বর হাদীসে আয়েশা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"আমাদের (নবীদের) সম্পদের উত্তরাধিকার হয় না। আমরা যা রেখে যাই, তা সদকা।\" (আমাদের অনুবাদ) কুরতুবী সুনানে আবূ দাউদের একটি হাদীসও আনেন, নম্বর ৩৬৪১, আবুদ দারদা (রাঃ) থেকে। তাতে আছে, আলেমরা নবীদের ওয়ারিস। নবীরা দিনার-দিরহাম রেখে যাননি, রেখে গেছেন শুধু ইলম। যে পৃষ্ঠা দেখা হয়েছে, তাতে আবূ দাউদের কোনো মান-নির্ণয় নেই। ইবন কাসীর তিরমিযীর বরাতে আরেকটি শব্দরূপের কথা বলেন। সেটি যাচাই করা যায়নি, তাই এখানে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Waliyy Rather Than Son",
          "bn": "পুত্র নয়, ওয়ালী"
        },
        "p": [
          {
            "en": "Between the fear and the request stands the plain fact: wa-kanat imra'ati 'aqiran. At-Tabari explains it as my wife does not bear children, and notes that 'aqir is said in one form of a man and of a woman. As-Sa'di says she did not bear at all. Al-Qurtubi gives two senses, one who does not bear because of age and one who does not bear apart from age, citing 42:50. He also relays reports on who she was; they are left aside here, and 19:8 treats her barrenness.",
            "bn": "ভয় আর আরজির মাঝখানে দাঁড়িয়ে আছে একটি সোজা বাস্তবতা: ওয়া কানাতিমরাআতী আকিরা। তাবারী ব্যাখ্যা করেন, আমার স্ত্রী সন্তান জন্ম দেন না। তিনি এ-ও জানান, আকির শব্দটি পুরুষ ও নারী দুজনের বেলায় একই রূপে বলা হয়। সা'দী বলেন, তিনি একেবারেই সন্তান ধারণ করতেন না। কুরতুবী শব্দটির দুই অর্থ দেন: বয়সের কারণে যে সন্তান জন্ম দেয় না, আর বয়স ছাড়াই যে জন্ম দেয় না। প্রমাণে আনেন ৪২:৫০ আয়াত। তিনি তাঁর পরিচয় নিয়েও কিছু বর্ণনা আনেন, সেগুলো এখানে আনা হলো না। তাঁর বন্ধ্যাত্ব নিয়ে আলোচনা আছে ১৯:৮ আয়াতে।"
          },
          {
            "en": "Then the request. Al-Baghawi glosses hab li min ladunka as give me from what is with You, and waliyy simply as a son. At-Tabari has: provide me from Yourself a child, an heir and a helper; the Muyassar repeats that line. As-Sa'di hears more: this walaya, he says, is the walaya of religion, and the inheritance of prophethood, knowledge and deeds. Al-Qurtubi calls the clause both a request and a supplication.",
            "bn": "এরপর আরজি। বাগাভী হাব লী মিন লাদুনকার অর্থ করেন, তোমার কাছে যা আছে তা থেকে আমাকে দাও। আর ওয়ালীর অর্থ করেন সোজা: পুত্র। তাবারীর ব্যাখ্যা: তোমার কাছ থেকে আমাকে একটি সন্তান দাও, যে হবে ওয়ারিস ও সাহায্যকারী। মুয়াসসার একই কথা বলে। সা'দী শব্দটিতে আরও বেশি কিছু শোনেন। তাঁর মতে এই বেলায়াত হলো দ্বীনের বেলায়াত, নবুওয়াত, ইলম ও আমলের উত্তরাধিকার। কুরতুবী বাক্যটিকে বলেন একই সঙ্গে চাওয়া ও দোয়া।"
          },
          {
            "en": "Why waliyy and not walad, a child? Al-Qurtubi says he did not name a child outright because of what he knew of his own state, and how remote a child seemed because of his wife. He records Qatada's report that Zakariyya (AS) was then past seventy, and Muqatil's ninety-five. A group, he adds, held that he also asked that the child live to inherit him, lest the answer come as a child taken young. The lines after Ibn 'Atiyya turn this around: he asked for a waliyy, named no child, and Allah brought him his hope in the fullest way.",
            "bn": "ওয়ালাদ, অর্থাৎ সন্তান না বলে ওয়ালী কেন? কুরতুবী বলেন, নিজের অবস্থা তিনি জানতেন। স্ত্রীর কারণে সন্তান তাঁর কাছে অনেক দূরের ব্যাপার মনে হতো। তাই সরাসরি সন্তানের নাম নেননি। কুরতুবী কাতাদার বর্ণনা আনেন, তখন যাকারিয়া (আঃ)-এর বয়স সত্তর পেরিয়েছে। মুকাতিলের হিসেবে পঁচানব্বই। তিনি আরও জানান, একদলের মতে তিনি এটাও চেয়েছিলেন যে সন্তান বেঁচে থেকে তাঁর ওয়ারিস হবে। ভয় ছিল, দোয়া কবুল হয়ে সন্তান এল, কিন্তু অল্প বয়সেই চলে গেল। ইবন আতিয়্যার উক্তির পরের লাইনগুলো কথাটা উল্টো দিক থেকে দেখে। তিনি ওয়ালী চেয়েছিলেন, সন্তানের কথা নির্দিষ্ট করেননি, আর আল্লাহ তাঁর আশা পূরণ করলেন সবচেয়ে পূর্ণ রূপে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Objections Answered",
          "bn": "দুটি আপত্তি, দুটি জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises two objections. First: how could Zakariyya (AS) ask, unbidden, for something that breaks the usual course of things? Such asking, he answers, was allowed in the time of the prophets, and Zakariyya had already seen that course broken in the provision he found with Maryam (3:37 and 3:38). He also reports the scholars' view that this prayer was to make his religion manifest, revive his prophethood and multiply his reward, not for this world.",
            "bn": "কুরতুবী দুটি আপত্তি তুলে জবাব দেন। প্রথম আপত্তি: অনুমতি ছাড়া যাকারিয়া (আঃ) কীভাবে এমন জিনিস চাইলেন, যা স্বাভাবিক নিয়ম ভেঙে দেয়? তাঁর জবাব, নবীদের যুগে এমন চাওয়া বৈধ ছিল। তা ছাড়া মারইয়ামের কাছে পাওয়া রিযিকে যাকারিয়া (আঃ) সেই নিয়ম ভাঙতে আগেই দেখেছিলেন (৩:৩৭ ও ৩:৩৮)। কুরতুবী আলেমদের মতও জানান: এই দোয়া দুনিয়ার জন্য ছিল না। তা ছিল তাঁর দ্বীনকে প্রকাশ করা, তাঁর নবুওয়াতকে জীবিত রাখা আর সওয়াব বহুগুণ করার জন্য।"
          },
          {
            "en": "Second: Allah calls wealth and children a trial and warns of enemies among spouses and children (64:14 and 64:15), so why pray for a child? Praying for a child, al-Qurtubi answers, is known from the Book and the Sunna, and Zakariyya guarded his prayer by asking for good offspring (3:38) and, in 19:6, for a child pleasing to his Lord. Such a child benefits his parents in both worlds and passes from enmity and trial into joy and blessing. Al-Qurtubi also recalls, naming no collection, a prayer of the Prophet ﷺ for Anas; it was not checked here and nothing rests on it.",
            "bn": "দ্বিতীয় আপত্তি: আল্লাহ সম্পদ ও সন্তানকে ফিতনা বলেছেন, স্ত্রী-সন্তানের মধ্যে শত্রু থাকার ব্যাপারে সতর্ক করেছেন (৬৪:১৪ ও ৬৪:১৫)। তাহলে সন্তানের জন্য দোয়া কেন? কুরতুবীর জবাব, সন্তানের জন্য দোয়া কুরআন ও সুন্নাহ থেকেই জানা। আর যাকারিয়া (আঃ) দোয়াটিকে সুরক্ষিত রেখেছেন। চেয়েছেন উত্তম বংশধর (৩:৩৮), আর ১৯:৬ আয়াতে চেয়েছেন রবের সন্তুষ্টির পাত্র এক সন্তান। এমন সন্তান দুনিয়া ও আখিরাতে মা-বাবার উপকারে আসে, শত্রুতা ও ফিতনার সীমা পেরিয়ে আনন্দ ও নিয়ামতের সীমায় পৌঁছায়। কুরতুবী কোনো হাদীসগ্রন্থের নাম ছাড়া আনাস (রাঃ)-এর জন্য নবী ﷺ-এর একটি দোয়ার কথাও বলেন। সেটি এখানে যাচাই করা হয়নি, তার উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Will Carry It After You",
          "bn": "আপনার পরে কে বয়ে নেবে"
        },
        "p": [
          {
            "en": "Whichever side one takes on the inheritance, the verse has one shape. Zakariyya (AS) named his fear, named the obstacle, and then asked, joining both to the request with a single so. He did not pretend his wife could bear, and he did not let that fact silence him. Al-Qurtubi draws the practical line: let the servant plead with his Master for his child's guidance and safety in this world and the next, following the prophets and the virtuous.",
            "bn": "উত্তরাধিকার প্রশ্নে যে মতই নেওয়া হোক, আয়াতের গড়ন একটাই। যাকারিয়া (আঃ) ভয়ের কথা বলেছেন, বাধার কথা বলেছেন, তারপর চেয়েছেন। একটি মাত্র 'কাজেই' দিয়ে দুটোকে আরজির সঙ্গে জুড়ে দিয়েছেন। স্ত্রী সন্তান ধারণ করতে পারেন, এমন ভান তিনি করেননি। আবার এই বাস্তবতা তাঁর মুখও বন্ধ করে দেয়নি। কুরতুবী এখান থেকে কাজের কথাটা বের করেন: নবী ও নেককারদের অনুসরণে বান্দা যেন তার মাওলার কাছে সন্তানের হেদায়েত আর দুনিয়া-আখিরাতের মুক্তির জন্য কাকুতি-মিনতি করে।"
          },
          {
            "en": "One caution. The kin he feared were his own people in his own time, and the commentators differ over what he feared from them. The verse describes that, and licenses nothing against anyone's relatives today. What it leaves is a question for anyone holding a trust, whether knowledge, a household or a small work of good: who will carry it after me, and have I asked Allah for that person and begun to prepare them?",
            "bn": "একটি সতর্কতা। তিনি যে আত্মীয়দের নিয়ে ভয় পেয়েছিলেন, তারা ছিল তাঁর নিজের লোক, তাঁর নিজের যুগের। তাদের কাছ থেকে ঠিক কিসের ভয়, তা নিয়েও তাফসীরকারদের মতভেদ আছে। আয়াতটি শুধু সেটুকুই বর্ণনা করে। আজকের কারও আত্মীয়স্বজনের বিরুদ্ধে কোনো কিছুর অনুমতি তা দেয় না। আয়াতটি যা রেখে যায়, তা এক প্রশ্ন। ইলম হোক, সংসার হোক, বা ছোট্ট কোনো নেক কাজ, যার হাতেই কোনো আমানত আছে, তাকে নিজেকে জিজ্ঞেস করতে হবে: আমার পরে এটা কে বয়ে নেবে? সেই মানুষটির জন্য কি আল্লাহর কাছে চেয়েছি, তাকে তৈরি করা কি শুরু করেছি?"
          }
        ]
      }
    ]
  },
  "19:8": {
    "sections": [
      {
        "h": {
          "en": "The Question After the Gift",
          "bn": "উপহারের পরের প্রশ্ন"
        },
        "p": [
          {
            "en": "Verse seven has just been spoken over Zakariyya (AS): glad tidings of a boy named Yahya, a name given to no one before him. And in verse eight his answer comes back as a question. My Lord, how will I have a boy, when my wife has been barren and I have reached extreme old age? Ibn Kathir reads the moment as one of overwhelming joy; the old man, whose plea had just been answered, rejoiced greatly and asked in what manner the child would come to him.",
            "bn": "৭ নম্বর আয়াতে যাকারিয়্যা (আঃ)-কে সবেমাত্র শোনানো হয়েছে সুসংবাদ: এক পুত্র, নাম ইয়াহইয়া, যে নাম আগে কাউকে দেওয়া হয়নি। আর ৮ নম্বর আয়াতে তাঁর জবাব ফিরে আসে একটা প্রশ্ন হয়ে। হে আমার রব, আমার ছেলে হবে কী করে, যখন আমার স্ত্রী বন্ধ্যা আর আমি বার্ধক্যের শেষ প্রান্তে পৌঁছে গেছি? ইবন কাসীর এই মুহূর্তটাকে দেখেন প্রবল আনন্দের মুহূর্ত হিসেবে। যে বৃদ্ধের দোয়া এইমাত্র কবুল হলো, তিনি ভীষণ খুশি হলেন আর জিজ্ঞেস করলেন সন্তান তাঁর কাছে কোন ধরনে আসবে।"
          },
          {
            "en": "As-Sa'di traces the feeling underneath. When Zakariyya (AS) first made his plea, the longing for a child was so strong in his heart that he did not pause over the obstacle standing in the way. Now that the answer has arrived, the obstacle returns to view all at once, and he is astonished. The question is not a retreat from what he asked for. It is the wonder of a man who prayed for the impossible and has just been told it is granted.",
            "bn": "এর তলার অনুভূতিটা সা'দী ধরিয়ে দেন। যাকারিয়্যা (আঃ) যখন প্রথম দোয়া করেছিলেন, সন্তানের আকুতি তাঁর অন্তরে এত প্রবল ছিল যে পথের বাধাটার কথা তিনি থমকে ভাবেননি। এখন যেই জবাব এসে গেল, বাধাটা একসঙ্গে আবার চোখের সামনে ভেসে উঠল, আর তিনি বিস্মিত হলেন। এ প্রশ্ন তিনি যা চেয়েছিলেন তা থেকে পিছিয়ে আসা নয়। বরং এ সেই মানুষের বিস্ময়, যে অসম্ভবের জন্য দোয়া করেছিল আর এইমাত্র শুনল তা মঞ্জুর হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Denial but Wonder",
          "bn": "অস্বীকার নয়, বিস্ময়"
        },
        "p": [
          {
            "en": "Al-Qurtubi settles the sense of the question in a single line. It is not, he says, spoken in the sense of denial of what Allah has told him, but by way of wonder at the power of Allah to bring a child out of a barren woman and an aged old man. The wonder is aimed at the greatness of what is promised, not against the One who promised it. Ibn Kathir reads the same astonishment into the words.",
            "bn": "প্রশ্নটার মানে কুরতুবী এক লাইনে থিতু করে দেন। তিনি বলেন, আল্লাহ যা জানিয়েছেন তা অস্বীকার করার অর্থে এ কথা নয়, বরং আল্লাহর ক্ষমতা নিয়ে বিস্ময়ের অর্থে। বন্ধ্যা এক নারী আর বৃদ্ধ এক মানুষের কোল থেকে যে তিনি সন্তান বের করে আনবেন, তা নিয়েই এই বিস্ময়। বিস্ময়টা প্রতিশ্রুত জিনিসের বিশালতার দিকে, যিনি প্রতিশ্রুতি দিয়েছেন তাঁর বিরুদ্ধে নয়। ইবন কাসীরও এ কথাগুলোয় সেই একই বিস্ময় পড়েন।"
          },
          {
            "en": "At-Tabari reaches the same place by a different road. He takes the question as Zakariyya (AS) seeking from his Lord firm knowledge of the way by which the promised child would come, and states plainly that it is not a denial from him of the reality of what Allah promised. His proof is the man's own earlier words: this is the one who had begun by asking, give me from Yourself an heir, after saying my bones have weakened. A man does not deny the very gift he just begged for.",
            "bn": "তাবারী একই জায়গায় পৌঁছান অন্য পথ ধরে। তাঁর মতে, যাকারিয়্যা (আঃ) রবের কাছে পাকা করে জেনে নিতে চাইছেন, প্রতিশ্রুত সন্তান কোন পথে আসবে। আর তিনি স্পষ্ট বলেন, যাকারিয়্যা এতে আল্লাহর ওয়াদার সত্যতা অস্বীকার করছেন না। তাঁর প্রমাণ মানুষটির নিজেরই আগের কথা। ইনিই তো শুরুতে বলেছিলেন, আমার হাড় দুর্বল হয়ে গেছে, তারপর চেয়েছিলেন, আপনার পক্ষ থেকে আমাকে একজন উত্তরাধিকারী দিন। যে দান কেউ এইমাত্র কাকুতি-মিনতি করে চেয়েছে, সেটাকেই সে অস্বীকার করে না।"
          },
          {
            "en": "At-Tabari also records a narration going back to as-Suddi in which, after the call reached him, a whisper came suggesting the voice was not from Allah. At-Tabari does not adopt this as the meaning of the verse; his own verdict, as above, is that the question asks about the manner and denies nothing. The reading to carry, shared by al-Qurtubi and Ibn Kathir, is wonder at how Allah's power will work, not any wavering in a prophet's certainty about his Lord.",
            "bn": "তাবারী সুদ্দী পর্যন্ত পৌঁছানো একটি বর্ণনাও তুলে ধরেন, যেখানে ডাক আসার পর একটা কুমন্ত্রণা এসে বলে, স্বরটা আল্লাহর কাছ থেকে নয়। তাবারী একে আয়াতের অর্থ হিসেবে গ্রহণ করেন না। উপরে বলা তাঁর নিজের রায় হলো, প্রশ্নটা ধরন নিয়ে, কিছুই অস্বীকার করছে না। যে পাঠটা সঙ্গে নিতে হবে, কুরতুবী ও ইবন কাসীর যাতে একমত, তা হলো বিস্ময়—আল্লাহর ক্ষমতা কীভাবে কাজ করবে তা নিয়ে, কোনো নবীর রব সম্পর্কে নিশ্চয়তায় টাল খাওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "By What Door",
          "bn": "কোন পথ ধরে"
        },
        "p": [
          {
            "en": "The word anna carries the question's real weight. At-Tabari glosses it as from what direction will this be for me, and al-Baghawi reads it simply as from where. The word does not ask whether the thing can be; it asks by which route it will arrive. Zakariyya (AS) is looking for the door. He has been promised a son, and he wants to know through which opening a son can still enter a house where both the natural ways are closed.",
            "bn": "প্রশ্নের আসল ভার বহন করে 'আন্না' শব্দটা। তাবারী এর অর্থ করেন, কোন দিক থেকে এটা আমার হবে, আর বাগাভী সোজা পড়েন, কোথা থেকে। শব্দটা জিজ্ঞেস করে না জিনিসটা হতে পারে কি না; জিজ্ঞেস করে কোন পথ ধরে তা আসবে। যাকারিয়্যা (আঃ) দরজাটা খুঁজছেন। তাঁকে এক পুত্রের ওয়াদা দেওয়া হয়েছে, আর তিনি জানতে চান কোন ফাঁক গলে সেই পুত্র এমন এক ঘরে ঢুকবে, যেখানে স্বাভাবিক দুটো পথই বন্ধ।"
          },
          {
            "en": "At-Tabari even lays out the possibilities the old man may be weighing. Will his Lord strengthen him past the weakness that has overtaken him and make his barren wife bear? Or will the child come by some other way, such as a marriage to a wife who is not the barren one? Zakariyya (AS) does not choose between them. He hands the manner back to his Lord, who is able to do this and whatever else He wills, and simply asks to be shown which it will be.",
            "bn": "তাবারী বৃদ্ধ মানুষটির মনে যেসব সম্ভাবনা ঘুরছে তা-ও খুলে দেন। তাঁর রব কি তাঁকে যে দুর্বলতা পেয়ে বসেছে তা থেকে শক্তি ফিরিয়ে দেবেন আর তাঁর বন্ধ্যা স্ত্রীকে সন্তানধারিণী করবেন? নাকি সন্তান আসবে অন্য কোনো পথে, যেমন বন্ধ্যা নয় এমন কোনো স্ত্রীর সঙ্গে বিয়ের মাধ্যমে? যাকারিয়্যা (আঃ) দুটোর মধ্যে একটাও বেছে নেন না। ধরনটা তিনি রবের হাতে ফিরিয়ে দেন, যিনি এটা এবং তিনি যা চান সবই করতে সক্ষম, আর শুধু জানতে চান কোনটা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wife Who Never Bore",
          "bn": "চিরবন্ধ্যা স্ত্রী"
        },
        "p": [
          {
            "en": "The first barrier is his wife. Wa kanat imra'ati aqiran: and my wife has been barren. At-Tabari glosses aqir as one who does not conceive, and Ibn Kathir sharpens it: she had not given birth from the beginning of her life. This is not a woman who bore and then stopped. It is a lifetime with no child at all, and now that lifetime has run into old age. The one womb that might have carried an heir never carried anything.",
            "bn": "প্রথম বাধা তাঁর স্ত্রী। ওয়া কানাত ইমরাতী আকির: আর আমার স্ত্রী বন্ধ্যা। তাবারী আকির-এর অর্থ করেন, যে গর্ভধারণ করে না, আর ইবন কাসীর তা আরও ধারালো করেন: সে জীবনের শুরু থেকেই কোনো সন্তান জন্ম দেয়নি। এ এমন নারী নয় যে সন্তান জন্ম দিয়ে পরে থেমে গেছে। এ পুরো একটা জীবন একটিও সন্তান ছাড়া, আর এখন সেই জীবন বার্ধক্যে গিয়ে ঠেকেছে। যে একটিমাত্র গর্ভ উত্তরাধিকারী বহন করতে পারত, তা কখনো কিছুই বহন করেনি।"
          },
          {
            "en": "As-Sa'di draws the two barriers together. The impediment to a child, he says, was present in both of them, in Zakariyya (AS) and in his wife alike. It is worth pausing on how completely the way was shut. Barrenness on her side, extreme age on his, and no ordinary means left between them by which a child arrives. The verse builds the wall high on purpose, so that what follows can be seen for what it is: a thing no natural cause can explain.",
            "bn": "সা'দী দুই বাধাকে এক জায়গায় আনেন। তিনি বলেন, সন্তান না হওয়ার কারণ দুজনের মধ্যেই ছিল, যাকারিয়্যা (আঃ) আর তাঁর স্ত্রী উভয়ের মধ্যে। পথটা কতটা পুরোপুরি বন্ধ ছিল, একটু ভেবে দেখুন। একদিকে বন্ধ্যাত্ব, অন্যদিকে চরম বার্ধক্য, আর তাঁদের মাঝে সন্তান আসার কোনো স্বাভাবিক উপায় বাকি নেই। আয়াত ইচ্ছে করেই দেয়ালটা উঁচু করে তোলে, যাতে এরপর যা ঘটে তাকে তার আসল রূপে চেনা যায়: এমন কিছু, কোনো স্বাভাবিক কারণ দিয়ে যার ব্যাখ্যা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dried Branch",
          "bn": "শুকনো ডাল"
        },
        "p": [
          {
            "en": "Then the second barrier, in a word chosen with striking force: wa qad balaghtu min al-kibar itiyya. At-Tabari explains itiyy through an image from the desert. The Arabs said of a stick that had dried out that it ata ya'tu, it withered and hardened past all suppleness. A man who has reached itiyy, at-Tabari says, has become of thinned and dried-out bone. Al-Baghawi and al-Qurtubi carry the same picture: the aged man is like the branch gone to dryness and brittleness.",
            "bn": "এরপর দ্বিতীয় বাধা, আর সেটা আসে ভীষণ জোরালো একটি শব্দে: ওয়া কাদ বালাগতু মিনাল কিবারি ইতিয়্যা। তাবারী ইতিয়্য বোঝান মরুভূমির এক ছবি দিয়ে। শুকিয়ে যাওয়া ডাল সম্পর্কে আরবরা বলত, তা 'আতা ইয়া'তু', অর্থাৎ নমনীয়তা হারিয়ে শুকিয়ে শক্ত হয়ে গেছে। তাবারী বলেন, যে মানুষ ইতিয়্যে পৌঁছেছে, তার হাড় সরু হয়ে শুকিয়ে গেছে। বাগাভী ও কুরতুবীর কাছেও একই ছবি: বৃদ্ধ মানুষটা যেন শুকিয়ে ভঙ্গুর হয়ে যাওয়া ডাল।"
          },
          {
            "en": "The commentators bring the image down to the body. Mujahid glosses itiyy as the thinning of the bone, and Qatada reads it the same way. The Muyassar renders the whole clause as I have reached the utmost of old age and the thinning of the bone. Ibn Kathir puts it most bluntly: his bone had withered and grown thin, and there remained in him no fertility. The word does not describe a tired man. It describes a body whose capacity for fathering has physically dried up.",
            "bn": "তাফসীরকারেরা ছবিটা শরীরে নামিয়ে আনেন। মুজাহিদ ইতিয়্য-এর অর্থ করেন হাড় সরু হয়ে যাওয়া, আর কাতাদা পড়েন একইভাবে। মুয়াসসার গোটা বাক্যটা অনুবাদ করে এভাবে: আমি বার্ধক্যের আর হাড় সরু হয়ে যাওয়ার শেষ প্রান্তে পৌঁছে গেছি। ইবন কাসীর কথাটা সবচেয়ে স্পষ্ট করে বলেন: তার হাড় শুকিয়ে সরু হয়ে গেছে, আর তার মধ্যে সন্তান জন্মদানের ক্ষমতা আর অবশিষ্ট নেই। শব্দটা ক্লান্ত মানুষ বোঝায় না। বোঝায় এমন এক শরীর, যার সন্তান জন্ম দেওয়ার সামর্থ্য শারীরিকভাবেই শুকিয়ে গেছে।"
          },
          {
            "en": "Al-Qurtubi gathers the senses into three: the utmost in old age, in dryness, and in withering. He cites al-Asma'i that the root is used of a thing that has dried and gone hard. Ma'arif al-Qur'an, in English, traces the word to a root meaning unresponsive or insensitive, and settles here on the dryness of the bones. Across every source the direction is the same: this is age at the very end of its road, the sap gone out of the wood.",
            "bn": "কুরতুবী অর্থগুলো তিন ভাগে জড়ো করেন: বার্ধক্যের শেষ সীমা, শুষ্কতার শেষ সীমা, আর শুকিয়ে যাওয়ার শেষ সীমা। তিনি আসমাঈর সূত্রে বলেন, ধাতুটা এমন জিনিসের বেলায় ব্যবহার হয়, যা শুকিয়ে শক্ত হয়ে গেছে। মাআরিফুল কুরআনের ইংরেজি সংস্করণ শব্দটির মূল খুঁজে পায় এমন এক ধাতুতে, যার অর্থ সাড়াহীন বা অসাড়; আর এখানে অর্থ ধরে হাড়ের শুষ্কতা। প্রতিটি সূত্রেই দিকটা এক: এ বার্ধক্য তার পথের একেবারে শেষে, কাঠ থেকে রস শুকিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Old Age or Withering",
          "bn": "বার্ধক্য নাকি শুকিয়ে যাওয়া"
        },
        "p": [
          {
            "en": "On exactly how much the word says, the early authorities differ, and the difference is worth keeping. Ibn Abbas and ad-Dahhak, as at-Tabari reports them, read itiyy as simply old age. Mujahid reads it more narrowly as the thinning of the bone, a bodily state within old age rather than the years themselves. Ibn Kathir weighs the two and inclines to the narrower reading: what is apparent, he says, is that the word is more specific than old age. Both readings sit in the sources side by side.",
            "bn": "শব্দটা ঠিক কতটুকু বলে, তা নিয়ে আদি বিশেষজ্ঞরা ভিন্নমত পোষণ করেন, আর সেই ভিন্নতা ধরে রাখা দরকার। ইবন আব্বাস ও দাহহাক, তাবারী যেমন তাঁদের বর্ণনা করেন, ইতিয়্য-কে পড়েন শুধু বার্ধক্য অর্থে। মুজাহিদ পড়েন আরও সংকীর্ণভাবে, হাড় সরু হয়ে যাওয়া অর্থে, যা বছরের সংখ্যা নয় বরং বার্ধক্যের ভেতরের এক শারীরিক অবস্থা। ইবন কাসীর দুটি ওজন করে সংকীর্ণ পাঠের দিকে ঝোঁকেন: যা স্পষ্ট মনে হয়, তিনি বলেন, তা হলো শব্দটা বার্ধক্যের চেয়ে বেশি নির্দিষ্ট। দুটি পাঠই সূত্রে পাশাপাশি বসে আছে।"
          },
          {
            "en": "Qatada adds a figure: this was a man of some seventy-odd years. There is also a note about the reading itself. At-Tabari and Ibn Kathir both carry a report from Ibn Abbas that he knew the whole sunna yet was unsure how the Messenger recited this one word, whether itiyya or asiyya, two forms al-Qurtubi records as two dialects of the same sense. It is an honest transmitter's admission, and it leaves the meaning untouched: withered, dried, at the end of age, however the letter is voiced.",
            "bn": "কাতাদা একটা সংখ্যা জুড়ে দেন: ইনি ছিলেন সত্তরের কোঠার এক মানুষ। পাঠ নিয়েও একটা কথা আছে। তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাসের একটি বর্ণনা তুলে ধরেন, যেখানে তিনি বলেন গোটা সুন্নাহ তিনি জানেন, তবু এই একটি শব্দ রাসূল ﷺ কীভাবে পড়তেন তা তিনি নিশ্চিত নন—ইতিয়্যা নাকি আসিয়্যা। কুরতুবী এ দুটোকে একই অর্থের দুই উপভাষা বলে লেখেন। এ এক সৎ বর্ণনাকারীর স্বীকারোক্তি, আর এতে অর্থ অটুট থাকে: শুকনো, শুষ্ক, বার্ধক্যের শেষে, হরফটা যেভাবেই উচ্চারিত হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Means Are Gone",
          "bn": "উপায় যখন ফুরিয়ে যায়"
        },
        "p": [
          {
            "en": "Set the two barriers together and the shape of the test appears. A womb that has never held a child, and a body dried past fathering, are not two ordinary difficulties. They are the closing of every natural road by which a child comes into the world. This is the setting the verse has been building, clause by clause, from the barren wife to the withered bone. The question rises exactly here, where the means have run out and only the Giver of means remains.",
            "bn": "দুই বাধা পাশাপাশি রাখলে পরীক্ষার আকৃতিটা ফুটে ওঠে। যে গর্ভ কখনো সন্তান ধারণ করেনি আর যে শরীর সন্তান জন্ম দেওয়ার বয়স পেরিয়ে শুকিয়ে গেছে, এ দুটো সাধারণ অসুবিধা নয়। এ হলো সন্তান পৃথিবীতে আসার প্রতিটি স্বাভাবিক পথের বন্ধ হয়ে যাওয়া। আয়াত ঠিক এই পরিবেশটাই গড়ে তুলছিল, বাক্যাংশে বাক্যাংশে, বন্ধ্যা স্ত্রী থেকে শুকনো হাড় পর্যন্ত। প্রশ্নটা ঠিক এখানেই ওঠে, যেখানে উপায় ফুরিয়ে গেছে আর শুধু উপায়ের দাতাই বাকি।"
          },
          {
            "en": "This is why the commentators are careful to name the wonder correctly. Al-Qurtubi ties it directly to the power of Allah: the astonishment is at how that power will bring a child from a barren woman and an aged man. The wonder faces the means, not the Giver. A servant can stand before something his own strength cannot reach and marvel at it, while never once supposing that his Lord's reach ends where his own does. That is the posture the verse puts on record.",
            "bn": "এ কারণেই তাফসীরকারেরা বিস্ময়টাকে ঠিকভাবে চিহ্নিত করতে যত্নশীল। কুরতুবী একে সরাসরি আল্লাহর ক্ষমতার সঙ্গে বাঁধেন: বিস্ময়টা এই নিয়ে যে সেই ক্ষমতা কীভাবে বন্ধ্যা নারী আর বৃদ্ধ মানুষের কোল থেকে সন্তান আনবে। বিস্ময়টা উপায়ের মুখোমুখি, দাতার বিরুদ্ধে নয়। বান্দা এমন কিছুর সামনে দাঁড়িয়ে বিস্মিত হতে পারে যা তার নিজের শক্তির নাগালের বাইরে, অথচ একটিবারও ভাবে না যে তার রবের নাগাল সেখানেই শেষ যেখানে তার নিজেরটা শেষ। আয়াত এই ভঙ্গিটাই নথিভুক্ত করে।"
          },
          {
            "en": "One honest note belongs here. No sound hadith of the Prophet (peace be upon him) comes attached to this particular verse in the tafsirs consulted; what the commentators transmit are the words of the Companions and Followers about the language and the sense, not a marfu report on the meaning of the ayah. Where there is no sound narration to add, the right course is to say so and let the verse and its language carry the weight.",
            "bn": "এখানে একটা সৎ কথা বলা দরকার। যেসব তাফসীর দেখা হয়েছে, তাতে এই নির্দিষ্ট আয়াতের সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদিস জুড়ে আসেনি। তাফসীরকারেরা যা বর্ণনা করেন তা সাহাবা ও তাবিঈদের কথা, ভাষা আর অর্থ নিয়ে, আয়াতের মানে নিয়ে কোনো মারফূ বর্ণনা নয়। যেখানে জোড়ার মতো কোনো সহীহ বর্ণনা নেই, সেখানে সঠিক পথ হলো তা বলে দেওয়া আর আয়াত ও তার ভাষাকেই ভার বহন করতে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing at the Impossible",
          "bn": "অসম্ভবের কিনারায়"
        },
        "p": [
          {
            "en": "For the believer who reads this, the verse models a way to stand. Zakariyya (AS) had asked for a child when his own words admitted his bones were weak, and when the answer came against every odd, he did not turn suspicious of it. He marvelled, and he asked, in effect, show me how. There is a lesson in praying like a man who means it, and then, when granted the thing you had no natural claim to, receiving it as a wonder rather than a problem to solve.",
            "bn": "যে মুমিন এ আয়াত পড়ে, আয়াত তাকে দেখিয়ে দেয় এমন মুহূর্তে কীভাবে দাঁড়াতে হয়। যাকারিয়্যা (আঃ) সন্তান চেয়েছিলেন এমন সময়, যখন তিনি নিজের মুখেই স্বীকার করছিলেন যে তাঁর হাড় দুর্বল। আর সব হিসাব উল্টে দিয়ে যখন জবাব এল, তিনি তাতে সন্দেহ করেননি। তিনি বিস্মিত হলেন, আর যেন বললেন, আমাকে দেখান, কীভাবে হবে। এখানে শিক্ষা আছে: দোয়া করুন এমন মানুষের মতো, যে সত্যিই চায়। তারপর যে জিনিস পাওয়ার স্বাভাবিক কোনো দাবি আপনার ছিল না, তা পেলে সেটাকে সমস্যা হিসেবে নয়, বিস্ময় হিসেবে গ্রহণ করুন।"
          },
          {
            "en": "There is a warning folded in as well. Because the words can be misread as doubt, they hold up a mirror to our own asking. When we pray for something and the means for it are visibly gone, do we quietly stop, deciding the door is shut for good? And when an answer arrives that we cannot account for, is our first response gratitude and amazement, or a suspicious search for the ordinary cause behind it? The verse trains the heart to keep asking and to keep marvelling.",
            "bn": "এর ভেতরে একটা সতর্কবার্তাও লুকিয়ে আছে। কথাগুলো যেহেতু সন্দেহ বলে ভুল পড়া যায়, তাই তা আমাদের নিজেদের চাওয়ার সামনে একটা আয়না ধরে। আমরা যখন কিছুর জন্য দোয়া করি আর তার উপায় চোখের সামনে ফুরিয়ে যায়, আমরা কি চুপচাপ থেমে যাই, ভেবে নিই দরজা চিরতরে বন্ধ? আর এমন জবাব এলে, যার হিসাব আমরা মেলাতে পারি না, আমাদের প্রথম সাড়া কি কৃতজ্ঞতা আর বিস্ময়, নাকি সন্দেহ নিয়ে এর পেছনের সাধারণ কারণ খোঁজা? আয়াত অন্তরকে শেখায় চাইতে থাকতে আর বিস্মিত হতে থাকতে।"
          },
          {
            "en": "So Zakariyya (AS) hands the how back to his Lord who promised, and waits. That is where the verse leaves him, and it is a settled place to be. The believer is not asked to see the mechanism before he trusts the outcome; he is asked to hold the promise firmly while the manner remains his Lord's business. A servant who can carry a promise he cannot yet explain has learned the very lesson this old man is teaching from the edge of the impossible.",
            "bn": "তাই যাকারিয়্যা (আঃ) 'কীভাবে'-র ভার ফিরিয়ে দেন ওয়াদাকারী রবের হাতে, আর অপেক্ষা করেন। আয়াত তাঁকে এখানেই রেখে যায়, আর জায়গাটা স্থির, নিশ্চিন্ত। মুমিনকে বলা হয়নি, ফলাফলে ভরসা করার আগে ভেতরের কলকবজা দেখে নিতে। বলা হয়েছে প্রতিশ্রুতিটা শক্ত করে ধরে রাখতে, আর কীভাবে হবে তা রবের হাতে ছেড়ে দিতে। যে বান্দা এমন প্রতিশ্রুতি বুকে ধরে রাখতে পারে, যার ব্যাখ্যা সে এখনো জানে না, সে সেই শিক্ষাটাই শিখে নিয়েছে, যা এই বৃদ্ধ মানুষটি অসম্ভবের কিনারে দাঁড়িয়ে শেখাচ্ছেন।"
          }
        ]
      }
    ]
  },
  "19:10": {
    "sections": [
      {
        "h": {
          "en": "Asking After the Answer",
          "bn": "উত্তর পাওয়ার পরেও চাওয়া"
        },
        "p": [
          {
            "en": "Qala rabbi j'al li ayah: he said, My Lord, make for me a sign. The speaker is Zakariyya (AS), and the moment matters. He has prayed for an heir, received the good news of a boy named Yahya, asked in wonder how that could be, and been answered that it is easy for his Lord, who created him before when he was nothing. Only then does he ask for a sign. The reply follows at once: ayatuka alla tukallima n-nasa thalatha layalin sawiyya, your sign is that you will not speak to people for three nights, sound.",
            "bn": "কালা রাব্বিজ‘আল লী আয়াহ: সে বলল, হে আমার রব, আমার জন্য একটি নিদর্শন ঠিক করে দিন। বক্তা যাকারিয়্যা (আঃ), আর মুহূর্তটা গুরুত্বপূর্ণ। তিনি উত্তরাধিকারী চেয়ে দোয়া করেছেন। ইয়াহইয়া নামের এক পুত্রের সুসংবাদ পেয়েছেন। বিস্ময়ে জিজ্ঞেস করেছেন, এ কীভাবে হবে। জবাব এসেছে, এ তাঁর রবের কাছে সহজ, যিনি তাঁকে আগেই সৃষ্টি করেছেন যখন তিনি কিছুই ছিলেন না। এতসবের পরে তিনি নিদর্শন চাইলেন। উত্তর এল সঙ্গে সঙ্গে: আয়াতুকা আল্লা তুকাল্লিমান নাসা সালাসা লায়ালিন সাবিয়্যা, তোমার নিদর্শন এই যে, তুমি সুস্থ থেকেও তিনটি রাত মানুষের সঙ্গে কথা বলবে না।"
          },
          {
            "en": "Ayah here means a mark and a proof. Ibn Kathir glosses it as 'alama wa-dalil, a sign and an indication that what was promised has come into being. At-Tabari has 'alam wa-dalil, a marker and an indication of what the angels had announced of this boy, by Allah's command and message. Al-Qurtubi notes where the request falls: after the angels' good news, and after the words of 19:9, I created you before when you were nothing. The verse before this one asked how the gift could come; this one asks for something to see.",
            "bn": "এখানে আয়াহ মানে আলামত ও প্রমাণ। ইবন কাসীর এর ব্যাখ্যা দেন আলামাহ ওয়া দালীল দিয়ে: যা ওয়াদা করা হয়েছে, তা যে বাস্তবে ঘটছে, তার চিহ্ন ও প্রমাণ। তাবারী লেখেন আলাম ওয়া দালীল। অর্থাৎ ফেরেশতারা আল্লাহর আদেশ ও বার্তা নিয়ে এই পুত্রের যে সুসংবাদ দিয়েছেন, তার নিশানা ও প্রমাণ। কুরতুবী খেয়াল করিয়ে দেন, চাওয়াটা কোথায় এসেছে। ফেরেশতাদের সুসংবাদের পরে, আর ১৯:৯ আয়াতের কথার পরে: আমি তোমাকে আগেই সৃষ্টি করেছি, যখন তুমি কিছুই ছিলে না। আগের আয়াতে প্রশ্ন ছিল দানটা কীভাবে আসবে। এ আয়াতে চাওয়া হচ্ছে চোখে দেখার মতো একটা কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "So the Heart Can Settle",
          "bn": "হৃদয় যেন থিতু হয়"
        },
        "p": [
          {
            "en": "Why ask for a sign after so clear a promise? Ibn Kathir answers in Zakariyya's voice: so that my soul may settle and my heart be at ease with what You promised me. He then sets the request beside Ibrahim's in 2:260, My Lord, show me how You give life to the dead, and the reply, Do you not believe? Yes, but so that my heart may be at rest. At-Tabari gives the same aim in his gloss, so that my heart may be reassured by it. Al-Muyassar opens its line with it: Zakariyya said this as an increase in his reassurance.",
            "bn": "এত স্পষ্ট ওয়াদার পরে আবার নিদর্শন কেন? ইবন কাসীর উত্তর দেন যাকারিয়্যা (আঃ)-এর জবানিতে: যাতে আমার মন স্থির হয়, আর আপনি যে ওয়াদা করেছেন তাতে আমার হৃদয় প্রশান্তি পায়। তারপর তিনি এই চাওয়াকে পাশে রাখেন ২:২৬০ আয়াতে ইবরাহীম (আঃ)-এর চাওয়ার সঙ্গে: হে আমার রব, আমাকে দেখান আপনি কীভাবে মৃতকে জীবিত করেন। প্রশ্ন এল, তুমি কি ঈমান আনোনি? তিনি বললেন, অবশ্যই, তবে যাতে আমার হৃদয় প্রশান্ত হয়। তাবারীও তাঁর ব্যাখ্যায় একই উদ্দেশ্যের কথা বলেন: যাতে এতে আমার হৃদয় নিশ্চিন্ত হয়। মুয়াসসারের প্রথম কথাও এটাই: যাকারিয়্যা (আঃ) এ কথা বলেছিলেন নিজের প্রশান্তি আরও বাড়াতে।"
          },
          {
            "en": "As-Sa'di says it most directly: this is not doubt in Allah's news. It is, he writes, like what al-Khalil said, and Zakariyya sought an increase in knowledge, reaching 'ayn al-yaqin, the certainty of seeing, after 'ilm al-yaqin, the certainty of knowing. Allah granted his request, as-Sa'di adds, out of mercy to him. Al-Qurtubi uses the same word as al-Muyassar, ziyadat tuma'nina, more reassurance. On this reading a person can be certain of a thing and still long to see it, and the request belongs to that longing, not to any wavering.",
            "bn": "সা'দী কথাটা বলেন সবচেয়ে সোজাসুজি: এটা আল্লাহর খবরে সন্দেহ নয়। তাঁর ভাষায়, এ হলো খলীল ইবরাহীম (আঃ)-এর সেই কথার মতো। যাকারিয়্যা (আঃ) জ্ঞান আরও বাড়াতে চেয়েছিলেন। ইলমুল ইয়াকীন, অর্থাৎ জেনে নিশ্চিত হওয়ার পরে, আইনুল ইয়াকীন, অর্থাৎ দেখে নিশ্চিত হওয়ার স্তরে পৌঁছাতে চেয়েছিলেন। সা'দী যোগ করেন, আল্লাহ তাঁর প্রতি রহম করে তাঁর চাওয়া পূরণ করলেন। কুরতুবীও মুয়াসসারের মতো একই শব্দ ব্যবহার করেন: যিয়াদাতু তুমানীনাহ, প্রশান্তির আরও বৃদ্ধি। এ ব্যাখ্যা অনুযায়ী, কোনো বিষয়ে নিশ্চিত থেকেও মানুষ তা চোখে দেখতে চাইতে পারে। এ চাওয়া সেই আকুলতা থেকেই, কোনো দোদুল্যমানতা থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Pointing to What",
          "bn": "নিদর্শনটা কিসের"
        },
        "p": [
          {
            "en": "The commentators name what the sign was to point to in slightly different terms. Al-Baghawi has Zakariyya ask for an indication of his wife's pregnancy, and al-Qurtubi likewise says he sought a sign of her conception. Ma'arif al-Qur'an calls what followed a miracle and a sign from Allah about his wife's pregnancy. Ibn Kathir keeps it general: a sign of the coming into being of what Allah had promised. Wahb ibn Munabbih, in a report at-Tabari carries through Ibn Ishaq, says the three days were what Allah made a sign confirming the gift He had promised him.",
            "bn": "নিদর্শনটা কিসের দিকে ইশারা করবে, তাফসীরকারেরা তা বলেন একটু ভিন্ন ভিন্ন ভাষায়। বাগাভীর বর্ণনায় যাকারিয়্যা (আঃ) চেয়েছিলেন স্ত্রীর গর্ভধারণের আলামত। কুরতুবীও বলেন, তিনি স্ত্রীর গর্ভসঞ্চারের নিদর্শন চেয়েছিলেন। মাআরিফুল কুরআন পরের ঘটনাকে বলে মুজিযা, আর স্ত্রীর গর্ভধারণ সম্পর্কে আল্লাহর পক্ষ থেকে এক নিদর্শন। ইবন কাসীর কথাটা রাখেন সাধারণভাবে: আল্লাহ যা ওয়াদা করেছেন তা ঘটছে, তার নিদর্শন। তাবারী ইবন ইসহাকের সূত্রে ওয়াহব ইবন মুনাব্বিহের একটি বর্ণনা আনেন। সেখানে ওয়াহব বলেন, ওই তিনটি দিনকেই আল্লাহ নিদর্শন বানিয়েছিলেন, তিনি যে সন্তান দানের ওয়াদা করেছিলেন তার সত্যতার প্রমাণ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi gives the request a warm reading: complete the blessing by giving me a sign, and that sign would itself be a further blessing and an honour, ziyadat ni'ma wa-karama. At-Tabari, after his own gloss, cites two early voices. Ibn Zayd says Zakariyya asked, Make for me a sign that this is from You. As-Suddi has him say, My Lord, if this voice is from You, then make a sign for me. Both phrase the request around the source of the news he had heard, not around whether Allah could do what He had said.",
            "bn": "কুরতুবী চাওয়াটাকে পড়েন উষ্ণ দৃষ্টিতে: একটি নিদর্শন দিয়ে আমার প্রতি নিয়ামত পূর্ণ করুন। আর সেই নিদর্শন নিজেই হবে বাড়তি নিয়ামত ও সম্মান, যিয়াদাতু নি‘মাতিন ওয়া কারামাহ। তাবারী নিজের ব্যাখ্যার পরে প্রথম যুগের দুজনের কথা আনেন। ইবন যায়দ বলেন, যাকারিয়্যা (আঃ) চেয়েছিলেন: আমাকে এমন নিদর্শন দিন, যাতে বুঝি এটা আপনার পক্ষ থেকে। সুদ্দীর বর্ণনায় তিনি বলেন: হে রব, এই আওয়াজ যদি আপনার পক্ষ থেকে হয়, তবে আমার জন্য একটি নিদর্শন ঠিক করে দিন। দুজনের কথাতেই প্রশ্নটা খবরের উৎস নিয়ে, যা তিনি শুনেছিলেন। আল্লাহ যা বলেছেন তা করতে পারেন কি না, সে প্রশ্ন সেখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Lines Kept as Theirs",
          "bn": "দুটি মত, যার যার নামে"
        },
        "p": [
          {
            "en": "Two further readings exist, and they are reported here as their owners' words. Al-Qurtubi relates, under the formula it is said, that Zakariyya sought a sign showing that the good news of Yahya was from Allah and not from Satan, because Iblis had put that thought to him. He names ad-Dahhak for it and says it is the sense of as-Suddi's words too. Then he objects: fihi nazar, this is open to question, because Allah has told us that the angels called him, as Surat Al 'Imran has already related.",
            "bn": "আরও দুটি ব্যাখ্যা আছে। সেগুলো এখানে আনা হচ্ছে যাঁদের কথা, তাঁদের নামেই। কুরতুবী 'বলা হয়' শব্দে একটি মত বর্ণনা করেন: যাকারিয়্যা (আঃ) এমন নিদর্শন চেয়েছিলেন, যাতে বোঝা যায় ইয়াহইয়ার সুসংবাদ আল্লাহর পক্ষ থেকে, শয়তানের পক্ষ থেকে নয়। কারণ ইবলিস তাঁর মনে এমন ধারণা জাগিয়েছিল। কুরতুবী এ মত যাহহাকের নামে আনেন এবং বলেন, সুদ্দীর কথার অর্থও এটাই। তারপর তিনি আপত্তি তোলেন: ফীহি নাযার, এতে প্রশ্ন আছে। কারণ আল্লাহ নিজেই জানিয়েছেন, ফেরেশতারা তাঁকে ডেকেছিলেন, যেমনটা সূরা আলে ইমরানে আগেই বলা হয়েছে।"
          },
          {
            "en": "The second is Qatada's, in at-Tabari. After glossing sawiyya as without harm or muteness, Qatada says Zakariyya was penalised with this only because he asked for a sign after the angels had spoken to him face to face, and his tongue was taken so that he could only gesture. That is Qatada's view as at-Tabari carries it. The other commentaries fetched for this verse read the request as a search for reassurance, and as-Sa'di and al-Qurtubi speak of the sign itself as an answer given in mercy and an added honour.",
            "bn": "দ্বিতীয় মতটি কাতাদার, তাবারীর বর্ণনায়। সাবিয়্যার অর্থ কোনো ক্ষতি ও বোবামি ছাড়া বলে ব্যাখ্যা করার পর কাতাদা বলেন, ফেরেশতারা মুখোমুখি কথা বলার পরেও নিদর্শন চাওয়ায় তাঁকে এর মাধ্যমে শাস্তি দেওয়া হয়েছিল। তাঁর জিহ্বা ধরে রাখা হলো, ফলে তিনি কেবল ইশারাই করতে পারতেন। এটা কাতাদার মত, তাবারী যেভাবে এনেছেন। এ আয়াতের জন্য সংগৃহীত বাকি তাফসীরগুলো চাওয়াটাকে পড়ে প্রশান্তির খোঁজ হিসেবে। আর সা'দী ও কুরতুবী নিদর্শনটাকেই বলেন রহমত থেকে দেওয়া জবাব এবং বাড়তি সম্মান।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Tongue, Healthy Body",
          "bn": "জিহ্বা বাঁধা, দেহ সুস্থ"
        },
        "p": [
          {
            "en": "Then the sign itself, and with it the verse's one real dispute: the last word, sawiyya. On the first reading it describes Zakariyya. At-Tabari paraphrases: while you are sound and healthy, with no defect of muteness or illness keeping you from speech, and he adds that the people of interpretation said the same. Ibn Kathir: your tongue held back from speech for three nights while you are healthy and sound, without illness or defect. Al-Baghawi: healthy and whole, with no harm and no muteness. Al-Muyassar: unable to speak to people, though healthy and well.",
            "bn": "এবার নিদর্শনটি, আর তার সঙ্গে আয়াতের একমাত্র আসল মতভেদ: শেষ শব্দ সাবিয়্যা। প্রথম ব্যাখ্যায় শব্দটি যাকারিয়্যা (আঃ)-এর অবস্থা বোঝায়। তাবারী অর্থ করেন: তুমি থাকবে সুস্থ, নিখুঁত। বোবামি বা রোগের এমন কোনো ত্রুটি থাকবে না, যা তোমাকে কথা বলতে বাধা দেয়। তিনি যোগ করেন, তাফসীরবিদেরাও এ কথাই বলেছেন। ইবন কাসীর বলেন: তিনটি রাত তোমার জিহ্বা কথা থেকে আটকে থাকবে, অথচ তুমি থাকবে সুস্থ-সবল, কোনো রোগ বা দোষ ছাড়াই। বাগাভীর ভাষায়: সুস্থ ও অক্ষত, কোনো ক্ষতি নেই, বোবামিও নেই। মুয়াসসার বলে: মানুষের সঙ্গে কথা বলতে পারবে না, যদিও থাকবে সুস্থ ও নিরাপদ।"
          },
          {
            "en": "At-Tabari lists the early names behind this. Ibn 'Abbas, in one chain: his tongue was held without illness; in another: without muteness. Mujahid: no illness keeps you from speaking. 'Ikrima: sound, without muteness. Qatada: without harm or muteness. Wahb ibn Munabbih: Allah took hold of his tongue without any ill. As-Suddi: without muteness, except by sign. Ibn Kathir names most of the same and adds Malik from Zayd ibn Aslam: sawiyya means without muteness. Ma'arif al-Qur'an says the word was added to show the loss of speech came from no illness.",
            "bn": "এ মতের পেছনে প্রথম যুগের যাঁরা আছেন, তাবারী তাঁদের নাম গুনিয়ে দেন। ইবন আব্বাস (রাঃ) এক সূত্রে বলেন: রোগ ছাড়াই তাঁর জিহ্বা আটকে গিয়েছিল। আরেক সূত্রে: বোবামি ছাড়াই। মুজাহিদ: কোনো রোগ তোমাকে কথা বলা থেকে আটকাবে না। ইকরিমা: সুস্থ, বোবামি ছাড়া। কাতাদা: কোনো ক্ষতি বা বোবামি ছাড়া। ওয়াহব ইবন মুনাব্বিহ: কোনো অসুখ ছাড়াই আল্লাহ তাঁর জিহ্বা ধরে রাখলেন। সুদ্দী: বোবামি ছাড়া, তবে ইশারা চলবে। ইবন কাসীর প্রায় একই নামগুলো আনেন, সঙ্গে যোগ করেন মালিকের সূত্রে যায়দ ইবন আসলামের কথা: সাবিয়্যা মানে বোবামি ছাড়া। মাআরিফুল কুরআন বলে, শব্দটি যোগ হয়েছে এটা বোঝাতে যে কথা হারানোর পেছনে কোনো রোগ ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Three Nights in a Row",
          "bn": "নাকি পরপর তিন রাত"
        },
        "p": [
          {
            "en": "The second reading moves the word from the man to the nights. At-Tabari introduces it as the view of others: sawiyy is a description of the days, and the meaning is, your sign is that you will not speak to people for three consecutive nights. He gives it from Ibn 'Abbas through a separate family chain. Ibn Kathir reports the same from Ibn 'Abbas through al-'Awfi: three nights sawiyya, that is, consecutive. Al-Baghawi lists it with the formula it is said. So Ibn 'Abbas stands behind both readings, through different chains of transmission.",
            "bn": "দ্বিতীয় ব্যাখ্যা শব্দটিকে মানুষ থেকে সরিয়ে রাতের সঙ্গে জুড়ে দেয়। তাবারী একে আনেন অন্যদের মত হিসেবে: সাবিয়্য হলো দিনগুলোর বিশেষণ। তখন অর্থ দাঁড়ায়, তোমার নিদর্শন এই যে, তুমি পরপর তিনটি রাত মানুষের সঙ্গে কথা বলবে না। তিনি এটা আনেন ইবন আব্বাস (রাঃ) থেকে, আলাদা একটি পারিবারিক সূত্রে। ইবন কাসীর একই কথা আনেন আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে: সালাসা লায়ালিন সাবিয়্যা, অর্থাৎ একটানা তিনটি রাত। বাগাভী এটাকে উল্লেখ করেন 'বলা হয়' শব্দে। ফলে দুটি ব্যাখ্যার পেছনেই আছেন ইবন আব্বাস (রাঃ), ভিন্ন ভিন্ন বর্ণনাসূত্রে।"
          },
          {
            "en": "The commentators who weigh the two give the first the preference. Ibn Kathir says the first statement, reported from Ibn 'Abbas and from the majority, is sounder, and he supports it from 3:41. Al-Baghawi closes his note with the same verdict: the first is sounder. At-Tabari writes the first reading into his own paraphrase and says the people of interpretation held it, before setting out the second as the view of others. That preference belongs to them. Either way the shape of the sign is the same: three nights in which he could not address people.",
            "bn": "যাঁরা দুটি মত মিলিয়ে দেখেছেন, তাঁরা প্রথমটিকে অগ্রাধিকার দেন। ইবন কাসীর বলেন, ইবন আব্বাস (রাঃ) ও অধিকাংশ আলিম থেকে বর্ণিত প্রথম মতটিই বেশি সঠিক। এর সমর্থনে তিনি ৩:৪১ আয়াত আনেন। বাগাভীও নিজের টীকা শেষ করেন একই রায়ে: প্রথমটিই বেশি সঠিক। তাবারী প্রথম ব্যাখ্যাটি নিজের অর্থ বর্ণনার মধ্যেই রেখেছেন। তিনি বলেন, তাফসীরবিদেরা এ মতই পোষণ করেছেন, তারপর দ্বিতীয়টিকে আনেন অন্যদের মত হিসেবে। এই অগ্রাধিকার তাঁদের রায়। যে মতই নেওয়া হোক, নিদর্শনের চেহারা একই থাকে: তিনটি রাত তিনি মানুষের সঙ্গে কথা বলতে পারেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Nights Here, Days in Al 'Imran",
          "bn": "এখানে রাত, আলে ইমরানে দিন"
        },
        "p": [
          {
            "en": "Surat Al 'Imran tells the same sign in 3:41: thalathata ayyamin illa ramza, three days except by gesture. Here it is three nights. As-Sa'di says the meaning is one: the Qur'an sometimes expresses it with nights and sometimes with days, and both come to the same. Al-Muyassar writes three nights and their days. Ibn Kathir reads the two verses together and draws the conclusion: this is proof that he did not speak to people during these three nights and their days, except by gesture. As-Suddi, in at-Tabari, says his tongue was held three days and three nights.",
            "bn": "সূরা আলে ইমরানের ৩:৪১ আয়াতে একই নিদর্শনের কথা আছে: সালাসাতা আইয়ামিন ইল্লা রামযা, ইশারা ছাড়া তিনটি দিন। এখানে বলা হয়েছে তিনটি রাত। সা'দী বলেন, অর্থ একটাই। কুরআন কখনো রাত দিয়ে প্রকাশ করে, কখনো দিন দিয়ে, আর দুটোর ফল একই। মুয়াসসার লেখে: তিনটি রাত ও সেগুলোর দিন। ইবন কাসীর দুটি আয়াত পাশাপাশি পড়ে সিদ্ধান্ত টানেন: এ থেকে প্রমাণ হয়, এই তিনটি রাত ও তার দিনগুলোতে তিনি ইশারা ছাড়া মানুষের সঙ্গে কথা বলেননি। তাবারীর বর্ণনায় সুদ্দী বলেন, তিনটি দিন ও তিনটি রাত তাঁর জিহ্বা আটকে ছিল।"
          },
          {
            "en": "Al-Qurtubi, for his part, does not repeat himself: the explanation, he says, was given under Al 'Imran, so there is no point in going over it again. As-Sa'di dwells on what kind of sign it was. He counts it among the wondrous signs: to be kept from speech for three days and unable to speak, without muteness or defect, sound with nothing lacking, is among the proofs of Allah's power that break through the ordinary course of things. How Zakariyya then came out to his people and signalled to them is the subject of 19:11.",
            "bn": "কুরতুবী অবশ্য এখানে পুনরাবৃত্তি করেন না। তিনি বলেন, সূরা আলে ইমরানে এর ব্যাখ্যা দেওয়া হয়ে গেছে, তাই আবার বলার কোনো অর্থ নেই। সা'দী থামেন নিদর্শনটির ধরন নিয়ে। তিনি একে গণ্য করেন বিস্ময়কর নিদর্শনগুলোর একটি হিসেবে। তিনটি দিন কথা থেকে আটকে থাকা, কথা বলতে অক্ষম হওয়া, অথচ বোবামি বা কোনো ত্রুটি নেই, পুরোপুরি সুস্থ, কোনো কমতি নেই। তাঁর মতে এ হলো আল্লাহর সেই কুদরতের প্রমাণ, যা চিরাচরিত নিয়ম ভেঙে দেয়। এরপর যাকারিয়্যা (আঃ) কীভাবে নিজের কওমের কাছে বেরিয়ে এসে ইশারা করলেন, সে কথা ১৯:১১ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Silent to People, Not to Allah",
          "bn": "মানুষের কাছে চুপ, রবের কাছে নয়"
        },
        "p": [
          {
            "en": "What exactly was held back? As-Sa'di draws the line clearly. Zakariyya was kept from the speech that concerns human beings and addressing them; glorification, tahlil, remembrance and the like were not withheld from him. That, he says, is why the other verse adds, and remember your Lord much and glorify Him in the evening and the morning (3:41). Al-Baghawi, citing what is told in the story, says he could not talk with people, but when he wished to remember Allah his tongue was set free. Ma'arif al-Qur'an says that throughout the three days he could utter words of prayer and supplication.",
            "bn": "ঠিক কী আটকে রাখা হয়েছিল? সা'দী সীমারেখাটা স্পষ্ট করে টানেন। যাকারিয়্যা (আঃ)-কে বিরত রাখা হয়েছিল মানুষের সঙ্গে সম্পর্কিত কথা আর তাদের সম্বোধন করা থেকে। তাসবীহ, তাহলীল, জিকির ও এ জাতীয় কিছুতে তাঁর কোনো বাধা ছিল না। সা'দী বলেন, এ জন্যই অন্য আয়াতে যোগ হয়েছে: আর তোমার রবকে বেশি বেশি স্মরণ করো এবং সন্ধ্যা ও সকালে তাঁর তাসবীহ পাঠ করো (৩:৪১)। বাগাভী কাহিনিতে যা বলা হয় তার বরাতে লেখেন, তিনি মানুষের সঙ্গে কথা বলতে পারতেন না, কিন্তু আল্লাহর জিকির করতে চাইলে জিহ্বা খুলে যেত। মাআরিফুল কুরআন বলে, পুরো তিনটি দিন তিনি দোয়া ও মুনাজাতের শব্দ উচ্চারণ করতে পারতেন।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, describes the same days: his tongue was held so that he could not speak to anyone, and all the while he glorified Allah and read the Torah and the Injil, and when he wanted to speak to people he could not. That wording is Ibn Zayd's, and nothing here rests on its detail. Ibn Kathir quotes him briefly: he would recite and glorify, but could not speak to his people except by gesture. As-Sa'di ends on the outcome: his heart was reassured, he rejoiced at the great good news, and he answered the command to give thanks with worship and remembrance, keeping to his prayer chamber.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দও সেই দিনগুলোর কথা বলেন। তাঁর জিহ্বা আটকে রাখা হয়েছিল, তিনি কারও সঙ্গে কথা বলতে পারতেন না। অথচ সারাক্ষণ তিনি তাসবীহ করতেন, তাওরাত ও ইনজীল পড়তেন। মানুষের সঙ্গে কথা বলতে চাইলে পারতেন না। এ ভাষা ইবন যায়দের, আর এখানে কোনো কথা এর খুঁটিনাটির উপর দাঁড় করানো হয়নি। ইবন কাসীর তাঁর কথা আনেন সংক্ষেপে: তিনি তিলাওয়াত ও তাসবীহ করতেন, কিন্তু ইশারা ছাড়া নিজের কওমের সঙ্গে কথা বলতে পারতেন না। সা'দী শেষ করেন পরিণতির কথায়। তাঁর হৃদয় প্রশান্ত হলো, মহান সুসংবাদে তিনি আনন্দিত হলেন। শোকর আদায়ের আদেশ তিনি পালন করলেন ইবাদত ও জিকির দিয়ে, মিহরাবে নিজেকে আটকে রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy Inside the Silence",
          "bn": "নীরবতার ভেতরে রহমত"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so no report from the Prophet ﷺ is built on here. What the verse gives instead is a pattern. A servant who has already accepted a promise asks for his heart to be settled about it. Ibn Kathir and as-Sa'di both set the request beside Ibrahim's, and as-Sa'di states outright that it was not doubt. The answer, as al-Qurtubi and as-Sa'di describe it, was itself a gift: an added honour in the one's words, a request granted in mercy in the other's.",
            "bn": "এ আয়াতের জন্য সংগৃহীত কোনো তাফসীরে এর সঙ্গে যুক্ত কোনো হাদীস নেই। তাই নবী ﷺ-এর কোনো বর্ণনার উপর এখানে কিছু দাঁড় করানো হয়নি। আয়াতটি বরং একটা ধরন দেখায়। যে বান্দা ওয়াদা আগেই মেনে নিয়েছে, সে চায় তার হৃদয়টা এ ব্যাপারে থিতু হোক। ইবন কাসীর ও সা'দী দুজনেই এই চাওয়াকে রাখেন ইবরাহীম (আঃ)-এর চাওয়ার পাশে। আর সা'দী পরিষ্কার বলে দেন, এটা সন্দেহ ছিল না। কুরতুবী ও সা'দীর বর্ণনায় জবাবটাও ছিল এক উপহার। একজনের ভাষায় বাড়তি সম্মান, আরেকজনের ভাষায় রহমত থেকে পূরণ করা চাওয়া।"
          },
          {
            "en": "For the reader, two things follow. Asking Allah to steady the heart about something He has promised sits within the manners of the prophets, as these commentators read the request. And the form of the sign carries its own reminder: the tongue was closed to people and left open to its Lord. Someone waiting on a hoped-for good can take a smaller share of the same, with less talk about the hope and more remembrance of the One who gives it. The verse commands no one to fall silent. It shows what one prophet's three nights were filled with.",
            "bn": "পাঠকের জন্য এখান থেকে দুটি কথা আসে। আল্লাহ যা ওয়াদা করেছেন, সে বিষয়ে হৃদয় স্থির করে দেওয়ার জন্য তাঁর কাছে চাওয়া নবীদের আদবের ভেতরেই পড়ে, এই তাফসীরকারেরা চাওয়াটাকে যেভাবে পড়েছেন সে অনুযায়ী। আর নিদর্শনের চেহারাতেই আছে এক স্মরণিকা। জিহ্বা বন্ধ হলো মানুষের জন্য, খোলা রইল রবের জন্য। কোনো কল্যাণের আশায় যিনি অপেক্ষা করছেন, তিনিও এর ছোট্ট একটা অংশ নিতে পারেন। আশা নিয়ে কথা কম, আর যিনি দেন তাঁর জিকির বেশি। আয়াতটি কাউকে চুপ থাকার হুকুম দেয় না। এক নবীর তিনটি রাত কী দিয়ে ভরা ছিল, শুধু সেটুকু দেখায়।"
          }
        ]
      }
    ]
  },
  "19:11": {
    "sections": [
      {
        "h": {
          "en": "Coming Out Unable to Speak",
          "bn": "কথা বন্ধ, তবু বেরিয়ে এলেন"
        },
        "p": [
          {
            "en": "Fa-kharaja 'ala qawmihi mina l-mihrab: so he came out to his people from the mihrab. The sign asked for in 19:10 has begun: three nights of not speaking to people while sound in body, given in 3:41 as three days of speaking only by gesture. At-Tabari opens with that link. Zakariyya (AS) came out from his place of prayer when his tongue had been held back from speaking to people, a sign from Allah to him of the truth of His promise.",
            "bn": "ফাখারাজা আলা কাওমিহী মিনাল মিহরাব: অতঃপর তিনি মিহরাব থেকে বেরিয়ে তাঁর সম্প্রদায়ের সামনে এলেন। ১৯:১০ আয়াতে চাওয়া নিদর্শন এখন শুরু হয়ে গেছে: সুস্থ শরীরেও তিনটি রাত মানুষের সঙ্গে কথা বলতে না পারা। ৩:৪১ আয়াতে একই নিদর্শন এসেছে তিনটি দিনের কথায়, যখন ইশারা ছাড়া কথা চলবে না। তাবারী ব্যাখ্যা শুরু করেন এই সূত্র ধরেই। মানুষের সঙ্গে কথা বলা থেকে যখন যাকারিয়্যা (আঃ)-এর জিহ্বা আটকে দেওয়া হলো, তখন তিনি নামাজের জায়গা থেকে বেরিয়ে এলেন। আল্লাহর ওয়াদা যে সত্য, এই আটকে যাওয়াই ছিল তাঁর জন্য তার নিদর্শন।"
          },
          {
            "en": "Ibn Kathir and the Muyassar define the place by what happened in it: it is where he was given the good news of the child. The man walking out of that room carries a promise and a silence that confirms it. The abridged English Ibn Kathir reads 3:41 beside 19:10 as proof that he did not speak to his people for the three nights and their days alike. The son himself is first addressed only in 19:12.",
            "bn": "জায়গাটা কী, ইবন কাসীর ও মুয়াসসার তা বলেন সেখানে কী ঘটেছিল তা দিয়ে: এখানেই তাঁকে সন্তানের সুসংবাদ দেওয়া হয়েছিল। তাই ঘর থেকে যিনি বেরিয়ে আসছেন, তিনি বয়ে আনছেন একটি ওয়াদা আর এমন এক নীরবতা, যা সেই ওয়াদাকে সত্য বলে জানিয়ে দেয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৩:৪১ আয়াতকে ১৯:১০ আয়াতের পাশে রেখে বলে, এ থেকে বোঝা যায় তিনি তিনটি রাত এবং সেগুলোর দিনেও লোকদের সঙ্গে কথা বলেননি। পুত্রকে প্রথম সম্বোধন করা হয় কেবল ১৯:১২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Chamber Set on High",
          "bn": "উঁচুতে গড়া নামাজের ঘর"
        },
        "p": [
          {
            "en": "What was the mihrab? At-Tabari says he explained the word earlier and lets two early voices speak. Ibn Zayd says the mihrab was his musalla, his place of prayer, and recites 3:39: the angels called him while he stood praying in the mihrab. Ibn Jurayj reads fa-kharaja as ashrafa: he looked out over his people from the mihrab, appearing to them from above rather than simply stepping through a door.",
            "bn": "মিহরাব কী ছিল? তাবারী বলেন, শব্দটির ব্যাখ্যা তিনি আগেই দিয়েছেন। এখানে তিনি দুজন প্রাচীন ব্যাখ্যাকারের কথা তুলে আনেন। ইবন যায়দ বলেন, মিহরাব ছিল তাঁর মুসাল্লা, অর্থাৎ নামাজের জায়গা। প্রমাণ হিসেবে তিনি ৩:৩৯ আয়াত পাঠ করেন: তিনি যখন মিহরাবে দাঁড়িয়ে নামাজ পড়ছিলেন, ফেরেশতারা তাঁকে ডাক দিলেন। ইবন জুরাইজের কাছে ফাখারাজার মানে আশরাফা: মিহরাব থেকে তিনি উপর থেকে লোকদের দিকে তাকালেন। শুধু দরজা পেরিয়ে বাইরে আসা নয়, উঁচু জায়গা থেকে তাদের সামনে দেখা দেওয়া।"
          },
          {
            "en": "Al-Qurtubi builds on the same reading. He came out means he looked down on them from the place of prayer, and the mihrab is the highest of places and the noblest of seats. People used to set their mihrabs on raised ground, he says, citing the mihrab of Dawud (AS), which the Qur'an names in 38:21, where the disputants climb over its wall. On this reading the people stood below, and the one they waited for appeared above them.",
            "bn": "কুরতুবীও একই ব্যাখ্যার উপর দাঁড়ান। তাঁর মতে বেরিয়ে আসার অর্থ, নামাজের জায়গা থেকে তিনি তাদের দিকে উপর থেকে তাকালেন। মিহরাব হলো সবচেয়ে উঁচু জায়গা, সবচেয়ে সম্মানের আসন। তিনি বলেন, লোকেরা উঁচু ভূমিতে মিহরাব বানাত, আর প্রমাণ হিসেবে আনেন দাউদ (আঃ)-এর মিহরাব। কুরআন ৩৮:২১ আয়াতে সেই মিহরাবের নাম নিয়েছে, যেখানে বিবাদকারীরা প্রাচীর টপকে ভেতরে আসে। এই ব্যাখ্যায় লোকেরা দাঁড়িয়ে ছিল নিচে, আর যাঁর অপেক্ষায় তারা ছিল, তিনি দেখা দিলেন তাদের উপরে।"
          },
          {
            "en": "Al-Qurtubi also records a difference over where the word comes from, and leaves both sides standing. One group derives it from harb, war, as though the one who keeps to the mihrab is at war with Satan and with desires. Another derives it from harab, with the middle letter vowelled, as though the one who keeps to it meets there with hardship, toil and fatigue. Either way the word describes a place of effort. The verse brings Zakariyya (AS) out of that place with the answer to his prayer already given.",
            "bn": "শব্দটা কোথা থেকে এসেছে, তা নিয়েও কুরতুবী একটি মতভেদ উল্লেখ করেন এবং দুই মতই রেখে দেন। একদল বলেন, এটি এসেছে হারব থেকে, যার অর্থ যুদ্ধ। যেন মিহরাবে যিনি পড়ে থাকেন, তিনি শয়তান আর কুপ্রবৃত্তির বিরুদ্ধে লড়াই করছেন। আরেক দল বলেন, এর মূল হারাব, মাঝের অক্ষরে যবর দিয়ে। যেন সেখানে যিনি লেগে থাকেন, তিনি কষ্ট, খাটুনি আর ক্লান্তির মুখোমুখি হন। যে মতই ধরা হোক, শব্দটা মেহনতের জায়গার কথা বলে। আর আয়াতটি যাকারিয়্যা (আঃ)-কে সেই জায়গা থেকে বের করে আনে এমন সময়, যখন তাঁর দোয়ার জবাব আগেই মিলে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Crowd Behind the Door",
          "bn": "দরজার ওপাশে অপেক্ষমাণ লোকেরা"
        },
        "p": [
          {
            "en": "Al-Baghawi pictures the other side of the door. The people were behind the mihrab, he says, waiting for him to open the door so that they could come in and pray, when Zakariyya (AS) came out to them with his colour changed. They found him unlike himself and asked: what is the matter with you, O Zakariyya? He gives no chain or named narrator for this, so it reads as his account of the scene, not a report traced to anyone.",
            "bn": "দরজার অপর পাশের ছবিটা আঁকেন বাগাভী। তিনি বলেন, লোকেরা মিহরাবের পেছনে অপেক্ষা করছিল কখন তিনি দরজা খুলবেন, যাতে তারা ভেতরে ঢুকে নামাজ পড়তে পারে। এমন সময় যাকারিয়্যা (আঃ) বেরিয়ে এলেন, তাঁর চেহারার রং বদলে গেছে। তাঁকে অচেনা লাগল তাদের কাছে। তারা জিজ্ঞেস করল: হে যাকারিয়্যা, আপনার কী হয়েছে? বাগাভী কথাটা বলেন কোনো সনদ বা বর্ণনাকারীর নাম ছাড়াই। তাই একে কারও কাছ থেকে আসা বর্ণনা না ধরে দৃশ্যটির ব্যাপারে তাঁর নিজের বিবরণ হিসেবে পড়াই ভালো।"
          },
          {
            "en": "Al-Baghawi then explains the instruction. Zakariyya (AS), he says, used to come out to his people morning and evening and command them to pray. When the time of his wife's pregnancy came and speech was withheld from him, he came out as before and commanded them to pray, this time by gesture. On this reading nothing in the instruction was new. The habit of years went on through the sign; only the means had changed, from a spoken word to a gesture.",
            "bn": "তারপর বাগাভী নির্দেশটির অর্থ খুলে বলেন। তাঁর ভাষায়, যাকারিয়্যা (আঃ) প্রতিদিন সকালে ও সন্ধ্যায় লোকদের সামনে বেরিয়ে এসে তাদের নামাজের হুকুম দিতেন। যখন তাঁর স্ত্রীর গর্ভধারণের সময় এল এবং তাঁর কথা বন্ধ করে দেওয়া হলো, তখনো তিনি আগের মতোই বেরিয়ে এলেন এবং নামাজের হুকুম দিলেন, তবে এবার ইশারায়। এই ব্যাখ্যায় নির্দেশের মধ্যে নতুন কিছু নেই। বহু বছরের অভ্যাস নিদর্শনের দিনগুলোতেও চালু রইল। বদলেছে শুধু মাধ্যম: মুখের কথার জায়গায় ইশারা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand, or Letters on Earth",
          "bn": "হাতের ইশারা, নাকি মাটিতে লেখা"
        },
        "p": [
          {
            "en": "Fa-awha ilayhim: and he conveyed to them. At-Tabari glosses it as he signalled to them, and adds that such a signal may be made with the hand, with writing, or by any other means through which he is understood. The Arabs, he notes, have two forms of the verb, waha and awha, just as they say both wama and awma for gesturing. The early interpreters differed. Some said it was a sign of the hand: Mujahid, through Ibn Abi Najih, has Zakariyya gesture; Wahb ibn Munabbih says al-wahy is gesture; Qatada says he motioned to them.",
            "bn": "ফাআওহা ইলাইহিম: আর তিনি তাদের জানিয়ে দিলেন। তাবারী এর অর্থ করেন, তিনি তাদের ইশারা করলেন। সঙ্গে যোগ করেন, এমন ইশারা হতে পারে হাত দিয়ে, লিখে, কিংবা অন্য যেকোনো উপায়ে, যাতে তাঁর কথা বোঝা যায়। তিনি জানান, আরবদের মধ্যে ক্রিয়াটির দুটি রূপ চালু আছে, ওয়াহা ও আওহা, যেমন ইশারা বোঝাতে তারা ওয়ামা ও আওমা দুটোই বলে। প্রথম যুগের ব্যাখ্যাকারেরা এখানে ভিন্নমত পোষণ করেছেন। কেউ বলেন, এটা ছিল হাতের ইশারা। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেন, যাকারিয়্যা ইশারা করলেন। ওয়াহব ইবন মুনাব্বিহ বলেন, ওয়াহি মানে ইশারা। কাতাদা বলেন, তিনি তাদের দিকে ইঙ্গিত করলেন।"
          },
          {
            "en": "Others said awha means he wrote. Mujahid again, this time through al-Hakam, says he wrote for them on the ground; al-Hakam himself says he wrote for them; as-Suddi says he wrote for them in a writing. A third group, at-Tabari says, took it as he commanded them, and Ibn Zayd states the whole difficulty honestly: I do not know whether it was a writing he wrote for them or a gesture he made, and Allah knows best; he commanded them to glorify morning and evening, without speaking to them.",
            "bn": "অন্যরা বলেন, আওহার অর্থ তিনি লিখলেন। মুজাহিদের কাছ থেকেই, এবার হাকামের সূত্রে, বর্ণিত আছে যে তিনি তাদের জন্য মাটিতে লিখলেন। হাকাম নিজে বলেন, তিনি তাদের জন্য লিখলেন। সুদ্দী বলেন, তিনি তাদের জন্য একটি লেখায় লিখে দিলেন। তাবারী জানান, তৃতীয় একদল এর অর্থ করেছেন, তিনি তাদের হুকুম দিলেন। আর ইবন যায়দ পুরো জটিলতাটা অকপটে স্বীকার করেন। তিনি বলেন: আমি জানি না, তিনি তাদের জন্য কিছু লিখেছিলেন, নাকি ইশারা করেছিলেন। আল্লাহই ভালো জানেন। তিনি তাদের সকাল-সন্ধ্যা তাসবীহ করতে হুকুম দিলেন, তাদের সঙ্গে কথা না বলেই।"
          },
          {
            "en": "Ibn Kathir gives the same split: gesture from Mujahid, Wahb and Qatada; writing on the ground from Mujahid in another report, and from as-Suddi. So as-Suddi is relayed differently, on the ground in Ibn Kathir and in a writing in at-Tabari. Al-Qurtubi lists al-Kalbi, Qatada and Ibn Munabbih for gesture, al-Qutabi for motioning, Mujahid for writing on the ground and Ikrima for writing in a book. Wahy in Arab speech, he adds, means writing, and he quotes lines of Dhu r-Rumma and Antara as proof.",
            "bn": "ইবন কাসীরের কাছেও একই বিভাজন। মুজাহিদ, ওয়াহব ও কাতাদা বলেন, তিনি ইশারা করেছিলেন। আর মুজাহিদের আরেক বর্ণনায় এবং সুদ্দীর মতে, তিনি মাটিতে তাদের জন্য লিখেছিলেন। খেয়াল করার মতো ব্যাপার, সুদ্দীর কথাটা দুই জায়গায় দুইভাবে এসেছে। ইবন কাসীরে মাটিতে লেখা, তাবারীতে একটি লেখায়। কুরতুবীর তালিকায় ইশারার পক্ষে আছেন কালবী, কাতাদা ও ইবন মুনাব্বিহ। কুতাবী বলেন ইঙ্গিত করা। মুজাহিদ বলেন মাটিতে লেখা, ইকরিমা বলেন কিতাবে লেখা। কুরতুবী যোগ করেন, আরবদের ভাষায় ওয়াহি মানে লেখা। প্রমাণে তিনি যুর রুম্মা ও আনতারার কবিতার পঙ্‌ক্তি উদ্ধৃত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembrance, or the Prayer",
          "bn": "জিকির, নাকি নামাজ"
        },
        "p": [
          {
            "en": "An sabbihu bukratan wa 'ashiyya: that you glorify morning and evening. At-Tabari allows two senses of tasbih here. It may be the tasbih that is remembrance of Allah, so that he told them to give themselves to remembering Allah at the two ends of the day. Or it may mean the prayer, so that he told them to pray at those two times. He does not choose between them. Qatada, in at-Tabari's own chain, takes the second: he motioned to them to pray morning and evening.",
            "bn": "আন সাব্বিহূ বুকরাতাঁও ওয়া আশিয়্যা: তোমরা সকাল-সন্ধ্যা তাসবীহ করো। তাবারী এখানে তাসবীহর দুটি অর্থের সুযোগ রাখেন। হতে পারে এটি সেই তাসবীহ, যা আল্লাহর জিকির। তাহলে তিনি তাদের বলেছিলেন দিনের দুই প্রান্তে আল্লাহর জিকিরে মন দিতে। আবার হতে পারে এর অর্থ নামাজ। তাহলে তিনি তাদের ওই দুই সময়ে নামাজ পড়তে বলেছিলেন। তাবারী দুটির কোনোটিকে বেছে নেন না। তবে তাঁরই উল্লেখ করা সনদে কাতাদা দ্বিতীয় অর্থটি নেন: তিনি তাদের সকাল-সন্ধ্যা নামাজ পড়তে ইশারা করলেন।"
          },
          {
            "en": "Al-Baghawi says it plainly: sabbihu means pray to Allah. He glosses bukra as ghudwa, the early morning. Al-Qurtubi treats both words as adverbs of time and adds al-Farra's view that 'ashiyy is feminine, may be treated as masculine when left indefinite, and may also be the plural of 'ashiyya. The Muyassar keeps to the plain sense: glorify Allah morning and evening. In 3:41 the same pair was a command to Zakariyya (AS) himself, glorify in the evening and the morning; here he passes it on to his people.",
            "bn": "বাগাভী সোজাসুজি বলেন: সাব্বিহূ মানে আল্লাহর জন্য নামাজ পড়ো। বুকরার অর্থ তিনি করেন গুদওয়া, অর্থাৎ ভোরবেলা। কুরতুবী বলেন, দুটি শব্দই এখানে সময় বোঝাচ্ছে। সঙ্গে ফাররার মত উল্লেখ করেন: আশিয়্যু স্ত্রীলিঙ্গ, তবে অনির্দিষ্ট রাখলে পুংলিঙ্গেও ব্যবহার চলে, আর এটি আশিয়্যার বহুবচনও হতে পারে। মুয়াসসার সাদামাটা অর্থে থাকে: সকালে ও সন্ধ্যায় আল্লাহর তাসবীহ করো। ৩:৪১ আয়াতে এই একই জোড়া এসেছিল যাকারিয়্যা (আঃ)-এর প্রতি সরাসরি হুকুম হিসেবে, সন্ধ্যায় ও সকালে তাসবীহ করো। আর এখানে তিনি সেই হুকুম পৌঁছে দিচ্ছেন নিজের সম্প্রদায়ের কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Meant for All",
          "bn": "সুসংবাদ সবার জন্য"
        },
        "p": [
          {
            "en": "Why should the people glorify at all, when the child was promised to him? Ibn Kathir answers that it was so they would join him in what he had been commanded during these days, over and above his own works, and in thanks to Allah for what He had granted him. The Muyassar also gives thanks as the reason: glorify Allah morning and evening in gratitude to Him. As-Sa'di widens the circle further. The good news of Yahya, he says, concerned all of them, because it was a benefit for their religion.",
            "bn": "সন্তানের ওয়াদা তো তাঁকে দেওয়া হয়েছিল, তাহলে লোকেরা কেন তাসবীহ করবে? ইবন কাসীরের জবাব: যাতে এই দিনগুলোতে তাঁকে যা করতে হুকুম দেওয়া হয়েছিল, তাতে তারা তাঁর সঙ্গে শরিক হয়। তাঁর নিজের আমলের উপর বাড়তি হিসেবে, আর আল্লাহ তাঁকে যা দান করেছেন তার শুকরিয়া হিসেবে। মুয়াসসারও কারণ হিসেবে শুকরিয়ার কথা বলে: তাঁর প্রতি কৃতজ্ঞতায় সকাল-সন্ধ্যা আল্লাহর তাসবীহ করো। সা'দী বৃত্তটা আরও বড় করেন। তাঁর মতে ইয়াহইয়া (আঃ)-এর সুসংবাদ সবার সঙ্গেই সম্পর্কিত ছিল, কারণ তাতে ছিল তাদের দ্বীনের কল্যাণ।"
          },
          {
            "en": "The silence itself was of a particular kind. The abridged Ibn Kathir relays from Ibn Abbas, Mujahid, Qatada and others that his tongue was held back without any sickness, and from Abd ar-Rahman ibn Zayd ibn Aslam that he recited and glorified Allah but could speak to his people only by gestures. Ma'arif al-Qur'an reads sawiyya in 19:10 the same way: no illness, for throughout those days he could utter words of prayer and supplication. Speech was closed towards people and open towards Allah.",
            "bn": "নীরবতাটাও ছিল বিশেষ ধরনের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা প্রমুখের কাছ থেকে বর্ণনা করে যে কোনো অসুখ ছাড়াই তাঁর জিহ্বা আটকে দেওয়া হয়েছিল। আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে বর্ণনা করে যে তিনি তিলাওয়াত করতেন, আল্লাহর তাসবীহও করতেন, কিন্তু ইশারা ছাড়া লোকদের সঙ্গে কথা বলতে পারতেন না। মাআরিফুল কুরআনও ১৯:১০ আয়াতের সাওয়িয়্যা শব্দটি একইভাবে পড়ে: এটা কোনো রোগ ছিল না, কারণ ওই দিনগুলো জুড়ে তিনি দোয়া ও মুনাজাতের শব্দ উচ্চারণ করতে পারতেন। মানুষের দিকে কথা বন্ধ, আল্লাহর দিকে খোলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Imam Should Stand",
          "bn": "ইমাম দাঁড়াবেন কোথায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws five issues from this verse, and the second rests on the reading that he looked down on them. It shows, he says, that an imam's standing higher than those behind him was lawful for them in their prayer. The jurists of the cities then differ over our own prayer. Ahmad and others allowed it, holding to the story of the minbar. Malik forbade a large elevation but allowed a slight rise, and his companions gave fear of pride in the imam as the reason. Al-Qurtubi finds that reasoning open to question.",
            "bn": "কুরতুবী এ আয়াত থেকে পাঁচটি মাসআলা বের করেন। দ্বিতীয়টি দাঁড়িয়ে আছে এই ব্যাখ্যার উপর যে তিনি উপর থেকে তাদের দিকে তাকিয়েছিলেন। কুরতুবী বলেন, এ থেকে বোঝা যায় তাদের নামাজে মুক্তাদিদের চেয়ে ইমামের উঁচুতে দাঁড়ানো জায়েজ ছিল। আমাদের নামাজের ব্যাপারে বিভিন্ন শহরের ফকীহরা এখানে ভিন্নমত পোষণ করেন। ইমাম আহমদ ও অন্যরা মিম্বারের ঘটনাকে দলিল ধরে একে জায়েজ বলেছেন। ইমাম মালিক বেশি উঁচুতে দাঁড়াতে নিষেধ করেছেন, সামান্য উঁচুতে নয়। তাঁর অনুসারীরা কারণ হিসেবে বলেছেন, এতে ইমামের মনে অহংকার জাগার ভয় আছে। কুরতুবী এই যুক্তিকে প্রশ্নসাপেক্ষ মনে করেন।"
          },
          {
            "en": "The best evidence, he says, is Abu Dawud's narration, found on the page for Abu Dawud 597: Hudhayfa led the people in prayer at al-Mada'in on a raised bench, and Abu Mas'ud took hold of his shirt and pulled him; when the prayer was over he said, do you not know that they used to be forbidden from this? Hudhayfa said, yes, I remembered when you pulled me. Abu Dawud gives no grading. A second narration al-Qurtubi cites, Abu Dawud 598, relays a saying of the Prophet ﷺ on the matter through an unnamed man; it too is ungraded.",
            "bn": "কুরতুবী বলেন, এ বিষয়ে সবচেয়ে ভালো দলিল আবু দাউদের বর্ণনা। আবু দাউদ ৫৯৭-এর পাতায় সেটি আছে: হুযাইফা (রাঃ) মাদায়েনে একটি উঁচু চাতালে দাঁড়িয়ে লোকদের নামাজ পড়ালেন। আবু মাসঊদ (রাঃ) তাঁর জামা ধরে টেনে নামালেন। নামাজ শেষে তিনি বললেন, আপনি কি জানেন না, লোকদের এ থেকে নিষেধ করা হতো? হুযাইফা বললেন, হ্যাঁ, আপনি যখন আমাকে টানলেন তখনই আমার মনে পড়ে গেল। আবু দাউদ এর কোনো মান উল্লেখ করেননি। কুরতুবী আরেকটি বর্ণনাও আনেন, আবু দাউদ ৫৯৮। এতে এ বিষয়ে নবী ﷺ-এর একটি কথা এসেছে এমন এক লোকের মাধ্যমে, যার নাম সনদে নেই। এরও কোনো মান উল্লেখ নেই।"
          },
          {
            "en": "From these al-Qurtubi argues that three Companions reported the prohibition and none of them cited the minbar against another, which to him shows the minbar ruling was abrogated. That is his conclusion; Ahmad's position stands against it, and the article takes neither side. No tafsir fetched for this verse attaches a hadith to its meaning. These narrations serve a jurists' question that al-Qurtubi hangs on a single word, the looking down from the mihrab.",
            "bn": "এসব থেকে কুরতুবী যুক্তি দেন, তিনজন সাহাবি এই নিষেধের কথা জানিয়েছেন, অথচ তাঁদের কেউ অন্যের বিরুদ্ধে মিম্বারের ঘটনা দলিল হিসেবে আনেননি। তাঁর মতে এ থেকে বোঝা যায়, মিম্বারের বিধান মানসুখ হয়ে গেছে। এটি তাঁর সিদ্ধান্ত। ইমাম আহমদের মত রয়েছে এর বিপরীতে, আর এই লেখা কোনো পক্ষ নিচ্ছে না। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, কোনোটিই আয়াতের অর্থের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। এই বর্ণনাগুলো ফকীহদের একটি প্রশ্নের অংশ, যা কুরতুবী ঝুলিয়েছেন আয়াতের একটিমাত্র কথার উপর: মিহরাব থেকে উপর থেকে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "When Writing Stands for Speech",
          "bn": "কথার জায়গায় যখন লেখা"
        },
        "p": [
          {
            "en": "Because some read awha as writing, al-Qurtubi's fourth issue asks whether writing counts as speaking. Someone swears not to speak to a person, then writes to him or sends a messenger. Malik first said he breaks his oath unless he meant face-to-face speech, then went back on it: intention does not help with a letter, and he breaks his oath unless he takes the letter back before it arrives. Ibn al-Qasim and Ashhab then differ over whose reading of the letter counts.",
            "bn": "কেউ কেউ আওহার অর্থ লেখা ধরেছেন বলেই কুরতুবীর চতুর্থ মাসআলা প্রশ্ন তোলে: লেখা কি কথা বলার মধ্যে পড়ে? ধরা যাক কেউ কসম খেল, অমুকের সঙ্গে কথা বলবে না। তারপর তাকে চিঠি লিখল বা কারও মাধ্যমে খবর পাঠাল। ইমাম মালিক প্রথমে বলেছিলেন, তার কসম ভেঙে যাবে, যদি না সে মুখোমুখি কথা বলার নিয়ত করে থাকে। পরে তিনি এ মত থেকে ফিরে আসেন। বলেন, চিঠির বেলায় নিয়ত কাজে আসবে না। চিঠি পৌঁছানোর আগে ফিরিয়ে না নিলে কসম ভেঙে যাবে। তারপর চিঠি কার পড়া ধর্তব্য, তা নিয়ে ইবনুল কাসিম ও আশহাব ভিন্নমত পোষণ করেন।"
          },
          {
            "en": "The fifth issue turns to the mute. Malik, ash-Shafi'i and the Kufans agree, al-Qurtubi reports, that a divorce a mute person writes with his own hand binds him. The Kufans make an exception of a man who has fallen silent for some days and then writes. At-Tahawi explains the line: muteness differs from a passing silence, as an inability from a day's illness differs from inability beyond hope. Al-Qurtubi applies none of this to Zakariyya (AS); the verse only opens the question of gesture and writing.",
            "bn": "পঞ্চম মাসআলা বোবা মানুষকে নিয়ে। কুরতুবী জানান, ইমাম মালিক, শাফিঈ ও কুফার আলেমরা একমত যে বোবা ব্যক্তি নিজ হাতে তালাক লিখলে তা তার উপর কার্যকর হয়। তবে কুফার আলেমরা ব্যতিক্রম ধরেন সেই লোককে, যে কয়েক দিন ধরে বাকরুদ্ধ, তারপর লিখল। তাহাবী সীমারেখাটা বুঝিয়ে দেন। স্থায়ীভাবে বোবা হওয়া আর হঠাৎ কিছুদিনের জন্য চুপ হয়ে যাওয়া এক কথা নয়, যেমন এক দিনের অসুখে আসা অক্ষমতা আর আরোগ্যের আশাহীন অক্ষমতা আলাদা। তবে কুরতুবী এর কোনোটিই যাকারিয়্যা (আঃ)-এর উপর প্রয়োগ করেন না। ইশারা আর লেখার প্রশ্নটা কেবল এই আয়াত থেকে উঠে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call Without a Voice",
          "bn": "কণ্ঠ ছাড়াই ডাক"
        },
        "p": [
          {
            "en": "The verse is eleven words long. A prophet's long prayer has just been answered, and his first act before his people, with his tongue held, is to turn them towards their Lord at the two ends of the day. The verse records no announcement of the child. On al-Baghawi's reading he simply does what he always did each morning and evening, and the sign changes only the means. Good news becomes worship, and the worship is shared.",
            "bn": "আয়াতটি মাত্র ১১টি শব্দের। এক নবীর দীর্ঘ দিনের দোয়া এইমাত্র কবুল হয়েছে। জিহ্বা আটকে থাকা অবস্থায় লোকদের সামনে তাঁর প্রথম কাজ হলো দিনের দুই প্রান্তে তাদের রবের দিকে ফিরিয়ে দেওয়া। সন্তানের কোনো ঘোষণার কথা আয়াতে নেই। বাগাভীর ব্যাখ্যা ধরলে তিনি শুধু তা-ই করেন, যা প্রতি সকাল-সন্ধ্যায় সবসময় করে এসেছেন। নিদর্শন বদলায় কেবল মাধ্যমটুকু। সুসংবাদ পরিণত হয় ইবাদতে, আর সেই ইবাদতে সবাই শরিক হয়।"
          },
          {
            "en": "For the reader there are two quiet lessons here. Speech can be taken away, by illness, age, grief or circumstance, but the call to good need not go with it. A gesture, a written line, a habit of prayer kept at fixed times before others can carry what words would have carried. And a blessing is not finished when it arrives. It is finished when it has become thanks, best of all thanks that others are invited to join, morning and evening.",
            "bn": "পাঠকের জন্য এখানে দুটি নিঃশব্দ শিক্ষা আছে। অসুখে, বয়সে, শোকে বা পরিস্থিতির চাপে মুখের কথা হারিয়ে যেতে পারে। কিন্তু ভালোর দিকে ডাকার কাজটা তার সঙ্গে হারিয়ে যেতে হবে, এমন নয়। একটা ইশারা, লেখা একটা লাইন, অন্যদের সামনে নির্দিষ্ট সময়ে নামাজের একটা অভ্যাস, এগুলোও সেই কাজ করতে পারে, যা কথা করত। আর নিয়ামত পৌঁছে গেলেই তার কাজ শেষ হয় না। শেষ হয় তখন, যখন তা শুকরিয়ায় পরিণত হয়। সবচেয়ে ভালো হয় যদি সেই শুকরিয়ায় অন্যদেরও ডেকে নেওয়া যায়, সকালে আর সন্ধ্যায়।"
          }
        ]
      }
    ]
  },
  "19:12": {
    "sections": [
      {
        "h": {
          "en": "Between the Sign and the Son",
          "bn": "নীরব পিতা থেকে আহূত পুত্র"
        },
        "p": [
          {
            "en": "Ya Yahya, khudhi l-kitaba bi-quwwa: O Yahya, take the Book with strength. One verse earlier, in 19:11, Zakariyya (AS) came out of the prayer chamber and signalled to his people to glorify Allah morning and evening. Now the son promised in 19:7 is spoken to by name. Ibn Kathir says the verse carries an unspoken step: the boy who had been promised was found, he was Yahya (AS), and Allah taught him the Book. Al-Qurtubi calls it a compression that the speech itself points to: a son was born to him, and Allah said to the newborn.",
            "bn": "ইয়া ইয়াহইয়া, খুযিল কিতাবা বিকুওয়াহ: হে ইয়াহইয়া, কিতাবটি শক্ত করে ধরো। ঠিক আগের আয়াতে, ১৯:১১-এ, যাকারিয়া (আঃ) ইবাদতের কক্ষ থেকে বেরিয়ে ইশারায় লোকদের সকাল-সন্ধ্যা আল্লাহর তাসবীহ পড়তে বলেছিলেন। আর এখানে ১৯:৭-এ যে পুত্রের সুসংবাদ এসেছিল, তাকেই নাম ধরে ডাকা হচ্ছে। ইবন কাসীর বলেন, আয়াতের ভেতরে একটা ধাপ উহ্য আছে: প্রতিশ্রুত ছেলেটি এসেছে, সে-ই ইয়াহইয়া (আঃ), আর আল্লাহ তাঁকে কিতাব শিখিয়েছেন। কুরতুবী একে বলেন এমন সংক্ষেপ, যা কথার ধারাই বুঝিয়ে দেয়। অর্থাৎ তাঁর একটি ছেলে জন্মাল, আর আল্লাহ সেই নবজাতককে বললেন।"
          },
          {
            "en": "Where the leap lands is pictured a little differently. At-Tabari's paraphrase names only the birth: Yahya was born to Zakariyya, and once he was born Allah said to him, O Yahya, take this Book with strength. Al-Baghawi supplies a similar missing clause: We granted him Yahya and said to him. As-Sa'di and the Muyassar place the address later. In as-Sa'di's words, what came before points to Yahya's birth, youth and upbringing, and the command came when he reached a state in which he could understand being spoken to. The verse itself gives only the address.",
            "bn": "লাফটা ঠিক কোথায় গিয়ে থামে, তার ছবি একটু ভিন্ন ভিন্ন। তাবারীর ব্যাখ্যায় শুধু জন্মের কথা আছে: যাকারিয়ার ঘরে ইয়াহইয়া জন্মালেন, আর জন্মের পর আল্লাহ তাঁকে বললেন, হে ইয়াহইয়া, এই কিতাব শক্ত করে ধরো। বাগাভীও প্রায় একই রকম উহ্য বাক্য বসান: আমি তাঁকে ইয়াহইয়া দান করলাম এবং তাঁকে বললাম। সা'দী ও মুয়াসসার সম্বোধনটাকে আরও পরে রাখেন। সা'দীর ভাষায়, আগের কথাগুলো ইয়াহইয়ার জন্ম, বেড়ে ওঠা আর লালনপালনের ইঙ্গিত দেয়। তারপর যখন তিনি কথা বোঝার বয়সে পৌঁছালেন, তখন এল আদেশ। আয়াত নিজে শুধু সম্বোধনটুকুই জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scripture Already Given",
          "bn": "আগে থেকেই নাজিল কিতাব"
        },
        "p": [
          {
            "en": "Which Book? Al-Qurtubi answers at once: the Torah, without disagreement. At-Tabari says the Book of Allah that He sent down to Musa (AS), which is the Torah, and al-Baghawi and the Muyassar name it the same way. Ibn Kathir describes it as the Torah that they used to study among themselves, by which the prophets who submitted judged for the Jews, and the rabbis and scholars too. His wording echoes 5:44. Yahya (AS) is not handed a new scripture here; he is told to hold one already in his people's hands.",
            "bn": "কোন কিতাব? কুরতুবী উত্তর দেন অল্প কথায়: তাওরাত, এতে কোনো মতভেদ নেই। তাবারী বলেন, আল্লাহর সেই কিতাব যা তিনি মূসা (আঃ)-এর উপর নাজিল করেছিলেন, অর্থাৎ তাওরাত। বাগাভী আর মুয়াসসারও একই নাম বলেন। ইবন কাসীরের বর্ণনায় এ সেই তাওরাত, যা তারা নিজেদের মধ্যে পড়াশোনা করত। আল্লাহর অনুগত নবীরা ইহুদিদের মাঝে এর দ্বারাই বিচার করতেন, আর আলেম ও ধর্মযাজকেরাও করতেন। তাঁর এ কথায় ৫:৪৪ আয়াতের প্রতিধ্বনি শোনা যায়। মানে ইয়াহইয়া (আঃ)-কে এখানে নতুন কোনো কিতাব দেওয়া হচ্ছে না। তাঁকে বলা হচ্ছে, তাঁর জাতির হাতে যে কিতাব আগে থেকেই আছে, সেটাকে দৃঢ়ভাবে ধরতে।"
          },
          {
            "en": "The imperative is familiar. Khudh, take, is what Musa (AS) heard about the tablets in 7:145, and the page on that verse already sets out how the commentators read bi-quwwa there and where else the order recurs, so that ground is not covered again here. What is distinct in 19:12 is who receives it. The command is not given at the moment a scripture first comes down, but to a later prophet, still young, about a Book that came long before him.",
            "bn": "আদেশসূচক শব্দটা পরিচিত। খুয, অর্থাৎ ধরো, এই কথাটাই মূসা (আঃ) শুনেছিলেন ফলকগুলো নিয়ে, ৭:১৪৫ আয়াতে। সেখানে বিকুওয়াহ শব্দটা তাফসীরকারেরা কীভাবে বুঝেছেন আর এই আদেশ কুরআনে আর কোথায় কোথায় ফিরে এসেছে, ওই আয়াতের পাতায় তা বলা আছে। তাই এখানে সে আলোচনা আবার করা হচ্ছে না। ১৯:১২ আয়াতের বিশেষত্ব হলো, আদেশটা কে পাচ্ছেন। কিতাব প্রথম নাজিলের মুহূর্তে এ আদেশ আসছে না। আসছে পরবর্তী এক নবীর কাছে, যিনি তখনো বয়সে ছোট, আর কিতাবটি এসেছিল তাঁর বহু আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Means Earnestness",
          "bn": "শক্তি মানে একাগ্রতা"
        },
        "p": [
          {
            "en": "Bi-quwwa, with strength. At-Tabari glosses it with a single word, bi-jidd, with earnestness, and supports it with two early authorities: Qatadah, through Ma'mar, and Mujahid, through more than one chain, both saying bi-jidd. Al-Qurtubi gives Mujahid's gloss as earnestness and effort. Ibn Kathir reads the command as learn the Book, and explains the strength as jidd, hirs and ijtihad: earnestness, eagerness and striving. His abridged English puts it as learning it well, with zeal and studious effort.",
            "bn": "বিকুওয়াহ, শক্তির সঙ্গে। তাবারী এর ব্যাখ্যা দেন একটি শব্দে: বিজিদ্দ, অর্থাৎ ঐকান্তিকতায়। এর পক্ষে তিনি আনেন দুজন প্রাথমিক যুগের আলেমকে। মা'মারের সূত্রে কাতাদা, আর একাধিক সূত্রে মুজাহিদ, দুজনেই বলেন বিজিদ্দ। কুরতুবী মুজাহিদের ব্যাখ্যা উল্লেখ করেন ঐকান্তিকতা ও প্রাণপণ চেষ্টা হিসেবে। ইবন কাসীর আদেশটাকে পড়েন কিতাব শেখার নির্দেশ হিসেবে। আর শক্তির ব্যাখ্যায় তিন শব্দ আনেন: জিদ্দ, হিরস আর ইজতিহাদ, মানে ঐকান্তিকতা, আগ্রহ আর অক্লান্ত চেষ্টা। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, ভালো করে শেখো, উদ্যম আর মনোযোগী পরিশ্রম নিয়ে।"
          },
          {
            "en": "A second gloss moves from study to practice. Ibn Zayd, in at-Tabari, says that strength here is that he do what Allah commanded him and keep away from what Allah forbade him. Al-Qurtubi gives nearly the same reading under the words it was said: knowing the Book, keeping it and acting on it, which is holding to its commands and refraining from its prohibitions. He credits it to Zayd ibn Aslam, where at-Tabari has Ibn Zayd, and both names are kept here as each mufassir gives them.",
            "bn": "দ্বিতীয় এক ব্যাখ্যা পড়াশোনা থেকে আমলের দিকে নিয়ে যায়। তাবারীতে ইবন যায়দ বলেন, এখানে শক্তি মানে আল্লাহ যা আদেশ করেছেন তা পালন করা, আর যা নিষেধ করেছেন তা থেকে দূরে থাকা। কুরতুবী 'বলা হয়েছে' বলে প্রায় একই ব্যাখ্যা আনেন: কিতাবকে জানা, সংরক্ষণ করা আর সে অনুযায়ী আমল করা। অর্থাৎ এর আদেশগুলো আঁকড়ে থাকা আর নিষেধগুলো থেকে বিরত থাকা। কুরতুবী কথাটা যায়দ ইবন আসলামের নামে বলেন, অথচ তাবারীতে নাম আছে ইবন যায়দের। প্রত্যেক মুফাসসির যে নাম দিয়েছেন, এখানে সেটাই রাখা হলো।"
          },
          {
            "en": "Neither treats the phrase as new ground. At-Tabari says he has already explained its meaning, with supporting evidence, earlier in his commentary, and will not repeat it. Al-Qurtubi points back to al-Baqarah, where the Children of Israel were given the same command in 2:63. Across every gloss quoted, the strength is not physical force. It is earnestness in learning and firmness in obeying, a grip on the Book that shows in effort and in conduct, the two halves that the next commentators join together.",
            "bn": "দুজনের কেউই শব্দটাকে নতুন কিছু হিসেবে দেখেন না। তাবারী বলেন, প্রমাণসহ এর অর্থ তিনি তাঁর তাফসীরের আগের অংশে ব্যাখ্যা করেছেন, তাই আর পুনরাবৃত্তি করবেন না। কুরতুবী ফিরিয়ে নেন সূরা বাকারায়, যেখানে ২:৬৩ আয়াতে বনী ইসরাঈলকে একই আদেশ দেওয়া হয়েছিল। উদ্ধৃত সব ব্যাখ্যাতেই শক্তি মানে গায়ের জোর নয়। শক্তি মানে শেখায় ঐকান্তিকতা আর মানায় দৃঢ়তা। কিতাবকে এমনভাবে ধরা, যা চেষ্টায় আর আচরণে চোখে পড়ে। পরের তাফসীরকারেরা এই দুই দিককে এক জায়গায় জুড়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Memorise, Understand, Obey",
          "bn": "মুখস্থ, অনুধাবন, আমল"
        },
        "p": [
          {
            "en": "As-Sa'di turns the gloss into three tasks. With strength, he says, means with earnestness and effort, and that is by striving to memorise its words, to understand its meanings, and to act on its commands and prohibitions; this, he adds, is the complete taking of the Book with strength. The Muyassar gives the same three in almost the same words: take the Torah with earnestness and effort, by keeping its wording, understanding its meanings and acting on it. Neither lets one part stand in for the whole.",
            "bn": "সা'দী ব্যাখ্যাটাকে তিনটি কাজে ভাগ করেন। তিনি বলেন, শক্তির সঙ্গে মানে ঐকান্তিকতা ও চেষ্টার সঙ্গে। আর তা হয় এর শব্দ মুখস্থ করার চেষ্টায়, অর্থ বোঝায় আর আদেশ-নিষেধ মেনে চলায়। তাঁর ভাষায়, কিতাবকে শক্ত করে ধরার পূর্ণতা এটাই। মুয়াসসারও প্রায় একই ভাষায় এই তিনটি বলে: ঐকান্তিকতা ও চেষ্টা নিয়ে তাওরাত ধরো, এর শব্দ সংরক্ষণ করে, অর্থ বুঝে আর সে অনুযায়ী আমল করে। কেউই একটি অংশকে পুরোটার জায়গা নিতে দেন না।"
          },
          {
            "en": "As-Sa'di then tells what Yahya (AS) did with the command. He obeyed his Lord, turned to the Book, memorised it and understood it, and Allah placed in him a sharpness and insight not found in others; for this reason, he says, Allah said: and We gave him hukm as a boy. In his reading the two halves of the verse are joined, the gift following the taking. The other commentators fetched for this verse set the two clauses side by side without stating that link.",
            "bn": "এরপর সা'দী জানান, আদেশ পেয়ে ইয়াহইয়া (আঃ) কী করলেন। তিনি রবের আদেশ মানলেন, কিতাবের দিকে মন দিলেন, তা মুখস্থ করলেন আর বুঝলেন। আল্লাহ তাঁর মধ্যে এমন মেধা আর তীক্ষ্ণ বুদ্ধি দিলেন, যা অন্যদের মধ্যে পাওয়া যায় না। সা'দী বলেন, এ কারণেই আল্লাহ বলেছেন: আর আমি তাঁকে শৈশবেই হুকম দান করেছিলাম। তাঁর পাঠে আয়াতের দুই অংশ পরস্পর যুক্ত। আগে কিতাব ধরা, তারপর দান। এ আয়াতের জন্য দেখা অন্য তাফসীরগুলো দুটি বাক্যকে পাশাপাশি রাখে, তবে এই সম্পর্কের কথা স্পষ্ট করে বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hukm Before Manhood",
          "bn": "যৌবনের আগেই হুকম"
        },
        "p": [
          {
            "en": "Wa ataynahu l-hukma sabiyya: and We gave him hukm as a boy. What is hukm here? Ibn Abbas, in al-Baghawi, says prophethood. Al-Baghawi then gives a second view, under the words it was said: hukm meant understanding the Book, so that he read the Torah while he was small. At-Tabari takes the understanding side: We gave him understanding of the Book of Allah in the state of his boyhood, before he reached the years of men. The two readings are not the same claim, and both are kept.",
            "bn": "ওয়া আতাইনাহুল হুকমা সাবিয়্যা: আর আমি তাঁকে শৈশবেই হুকম দান করেছিলাম। এখানে হুকম কী? বাগাভীতে ইবন আব্বাস (রাঃ) বলেন, নবুওয়াত। এরপর বাগাভী 'বলা হয়েছে' বলে আরেকটি মত আনেন: হুকম মানে কিতাবের বুঝ, তাই ছোট বয়সেই তিনি তাওরাত পড়েছিলেন। তাবারী বুঝের পক্ষেই যান। তাঁর ভাষায়, আমি তাঁকে শৈশবে, পুরুষের বয়সে পৌঁছানোর আগেই আল্লাহর কিতাবের বুঝ দান করেছিলাম। দুটি পাঠ এক কথা বলে না, তাই দুটোই এখানে রাখা হলো।"
          },
          {
            "en": "Others widen the understanding reading. Ibn Kathir gives hukm as understanding and knowledge, earnestness and resolve, turning towards good, giving himself to it and striving in it, while he was small and young in years. As-Sa'di says knowledge of Allah's rulings and judging by them, in the state of his childhood. Al-Qurtubi records, under it was said, the rulings and knowledge of them. The Muyassar has wisdom and sound understanding while he was young in age. Each gloss pairs knowing with acting.",
            "bn": "অন্যরা বুঝের ব্যাখ্যাটাকে আরও প্রশস্ত করেন। ইবন কাসীরের মতে হুকম মানে বুঝ ও জ্ঞান, ঐকান্তিকতা ও সংকল্প, কল্যাণের দিকে মনোযোগ, তাতে নিজেকে ঢেলে দেওয়া আর তার জন্য চেষ্টা করা, তাও আবার অল্প বয়সে। সা'দী বলেন, আল্লাহর বিধানের জ্ঞান আর সে অনুযায়ী ফয়সালা করা, শৈশব অবস্থাতেই। কুরতুবী 'বলা হয়েছে' বলে উল্লেখ করেন: বিধিবিধান ও সেগুলোর জ্ঞান। মুয়াসসার বলে, প্রজ্ঞা আর সুন্দর বুঝ, তখনো তিনি অল্পবয়সী। প্রতিটি ব্যাখ্যাতেই জানা আর করা হাত ধরাধরি করে চলে।"
          },
          {
            "en": "So the readings fall into two families. In one, hukm is prophethood, given to Yahya (AS) as a boy, as Ibn Abbas says in al-Baghawi. In the other, it is understanding, knowledge or rulings, as at-Tabari, Ibn Kathir, as-Sa'di and the Muyassar give it. The texts fetched for this verse do not settle between them. Al-Qurtubi adds a point of grammar: sabiyyan is in the accusative as a hal, a state. It fixes when the gift came, in boyhood, and leaves the number of years open.",
            "bn": "তাহলে ব্যাখ্যাগুলো দুই ভাগে পড়ে। এক ভাগে হুকম মানে নবুওয়াত, যা ইয়াহইয়া (আঃ) শৈশবেই পেয়েছিলেন। বাগাভীতে ইবন আব্বাস (রাঃ) এ কথাই বলেন। অন্য ভাগে হুকম মানে বুঝ, জ্ঞান বা বিধিবিধান। তাবারী, ইবন কাসীর, সা'দী আর মুয়াসসার এভাবেই ব্যাখ্যা করেন। এ আয়াতের জন্য সংগৃহীত লেখাগুলো এ দুইয়ের মধ্যে মীমাংসা করে না। কুরতুবী একটি ব্যাকরণগত কথা যোগ করেন: সাবিয়্যান শব্দটি হাল হিসেবে মানসূব, অর্থাৎ অবস্থা বোঝায়। দানটা কখন এসেছিল তা এ শব্দ ঠিক করে দেয়, শৈশবে। কিন্তু বয়স কত ছিল, সে প্রশ্ন খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Years or Three",
          "bn": "দুই বছর, নাকি তিন"
        },
        "p": [
          {
            "en": "Some early commentators did put a number on it. Al-Qurtubi relays Qatadah: he was two or three years old; and Muqatil: he was three. Al-Baghawi, straight after Ibn Abbas's gloss of hukm as prophethood, adds and he was three years old, without making clear whether Ibn Abbas is still speaking. None of these comes with a chain in the texts read here, and none is a word of the Prophet ﷺ. They are the views of early commentators, and the verse itself says only as a boy.",
            "bn": "প্রাথমিক যুগের কয়েকজন তাফসীরকার অবশ্য বয়সের সংখ্যাও বলেছেন। কুরতুবী কাতাদার কথা উল্লেখ করেন: তখন তাঁর বয়স ২ বা ৩ বছর। আর মুকাতিলের কথা: ৩ বছর। বাগাভী ইবন আব্বাস (রাঃ)-এর 'হুকম মানে নবুওয়াত' ব্যাখ্যার ঠিক পরেই লেখেন, তখন তাঁর বয়স ৩ বছর। তবে এ কথাও ইবন আব্বাসের কি না, তা স্পষ্ট নয়। এখানে পড়া লেখাগুলোতে এর কোনোটারই সনদ নেই, কোনোটাই নবী ﷺ-এর বাণী নয়। এগুলো প্রাথমিক তাফসীরকারদের মত। আয়াত নিজে শুধু বলে, শৈশবে।"
          },
          {
            "en": "A different saying brings the phrase within reach of ordinary readers. Al-Qurtubi relays from Ibn Abbas that whoever recites the Qur'an before reaching puberty is among those given hukm as a boy, and al-Baghawi gives the same from some of the early generations. The saying does not make such a child a prophet. It borrows the verse's words for a child who meets the Book early, and so turns a description of Yahya (AS) into something a household can aim for.",
            "bn": "আরেকটি উক্তি আয়াতের এ কথাটিকে সাধারণ পাঠকের নাগালে এনে দেয়। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: যে বালেগ হওয়ার আগে কুরআন পড়ে, সে তাদের একজন যাদের শৈশবেই হুকম দেওয়া হয়েছে। বাগাভী একই কথা আনেন সালাফের কারও কারও কাছ থেকে। এ কথা ওই শিশুকে নবী বানায় না। যে শিশু ছোটবেলাতেই কিতাবের সঙ্গে পরিচিত হয়, তার জন্য আয়াতের শব্দটা ধার নেওয়া হয়েছে মাত্র। ফলে ইয়াহইয়া (আঃ)-এর এক গুণের বর্ণনা হয়ে ওঠে এমন এক লক্ষ্য, যা যেকোনো পরিবার সামনে রাখতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Made for Play",
          "bn": "খেলার জন্য সৃষ্টি নই"
        },
        "p": [
          {
            "en": "The best-known story about Yahya's childhood comes through Ma'mar. Ibn Kathir gives it from Abdullah ibn al-Mubarak, from Ma'mar: the boys said to Yahya ibn Zakariyya, come with us and let us play. He said, I was not created for play. So Allah sent down: and We gave him hukm as a boy. At-Tabari gives it through Ahmad ibn Mani', from Ibn al-Mubarak, with Ma'mar saying it reached me, and notes that Ma'mar did not ascribe it to anyone. Al-Qurtubi simply says Ma'mar narrated it.",
            "bn": "ইয়াহইয়া (আঃ)-এর শৈশব নিয়ে সবচেয়ে পরিচিত ঘটনাটি এসেছে মা'মারের সূত্রে। ইবন কাসীর তা আনেন আবদুল্লাহ ইবনুল মুবারকের মাধ্যমে, মা'মার থেকে: ছেলেরা ইয়াহইয়া ইবন যাকারিয়াকে বলল, চলো আমাদের সঙ্গে, খেলি। তিনি বললেন, আমাকে খেলার জন্য সৃষ্টি করা হয়নি। তখন আল্লাহ নাজিল করলেন: আর আমি তাঁকে শৈশবেই হুকম দান করেছিলাম। তাবারী বর্ণনাটি আনেন আহমাদ ইবন মানী' থেকে, ইবনুল মুবারকের মাধ্যমে। সেখানে মা'মার বলেন, কথাটা আমার কাছে পৌঁছেছে। তাবারী জানিয়ে দেন, মা'মার এটি কারও নামে বর্ণনা করেননি। কুরতুবী শুধু বলেন, মা'মার বর্ণনা করেছেন।"
          },
          {
            "en": "That is its status: a saying that reached Ma'mar from no named source. It is not a hadith of the Prophet ﷺ, and its link between the verse and the incident rests on nothing named either. Told with that status, it pictures a boy who already knew what his days were for, which is the picture the verse paints in its own words. It gives no ruling on children's play, and none of the commentaries fetched for this verse draws such a ruling from it.",
            "bn": "বর্ণনাটির অবস্থান তাহলে এই: কোনো নামহীন সূত্র থেকে মা'মারের কাছে পৌঁছানো এক কথা। এটি নবী ﷺ-এর হাদীস নয়। আয়াত আর ঘটনার মধ্যে যে সম্পর্ক এখানে জোড়া হয়েছে, তারও কোনো নির্দিষ্ট ভিত্তি দেখানো হয়নি। এই মর্যাদা মাথায় রেখে বললে কাহিনিটি এমন এক বালকের ছবি আঁকে, যে আগেই জানত তার দিনগুলো কিসের জন্য। আয়াতও নিজের ভাষায় সেই ছবিই আঁকে। তবে শিশুদের খেলাধুলা নিয়ে এটি কোনো বিধান দেয় না। এ আয়াতের জন্য দেখা কোনো তাফসীরও এ থেকে তেমন বিধান বের করেনি।"
          },
          {
            "en": "Al-Qurtubi relays two more portraits, each as a Successor's saying with no chain given. Qatadah: Yahya (AS) never disobeyed Allah in anything small or great, and never inclined towards a woman. Mujahid: his food was grass and wild herbs, and his tears had worn lasting channels down his cheeks. Al-Qurtubi also relays a narration ascribed to the Prophet ﷺ about Yahya (AS); its source and grading could not be confirmed in the collections checked for this page, so it is not quoted here.",
            "bn": "কুরতুবী আরও দুটি বর্ণনা আনেন, দুটোই তাবেঈদের উক্তি, কোনো সনদ ছাড়া। কাতাদা বলেন, ইয়াহইয়া (আঃ) কখনো ছোট বা বড় কোনো ব্যাপারে আল্লাহর নাফরমানি করেননি, কোনো নারীর প্রতি ঝোঁকেননি। মুজাহিদ বলেন, তাঁর খাবার ছিল মাটির ঘাস-লতা, আর কাঁদতে কাঁদতে তাঁর দুই গালে চোখের পানির স্থায়ী দাগ পড়ে গিয়েছিল। ইয়াহইয়া (আঃ) সম্পর্কে নবী ﷺ-এর নামে একটি বর্ণনাও কুরতুবী উল্লেখ করেন। কিন্তু এ পাতার জন্য যাচাই করা হাদীসগ্রন্থগুলোতে এর উৎস ও মান নিশ্চিত করা যায়নি, তাই এখানে তা উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The First of Several Gifts",
          "bn": "দানের তালিকার শুরু"
        },
        "p": [
          {
            "en": "The gift in 19:12 opens a list that runs on. At-Tabari reads the next verse as joined to it: and as mercy from Us and love for him, We gave him hukm as a boy. For hanan he relays Ibn Abbas, through Ali ibn Abi Talha, and Ikrimah: mercy. Ibn Kathir's abridged English draws the same link, reading the clauses together as We gave him wisdom, compassion and purity, and adds that zakah means purity from filth, wickedness and sins.",
            "bn": "১৯:১২ আয়াতের দান আসলে একটি দীর্ঘ তালিকার শুরু। তাবারী পরের আয়াতকে এর সঙ্গে জুড়ে পড়েন: আমার পক্ষ থেকে রহমত আর তাঁর প্রতি ভালোবাসাস্বরূপ আমি তাঁকে শৈশবেই হুকম দিয়েছিলাম। হানান শব্দের অর্থে তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) আর ইকরিমার কথা আনেন: রহমত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই সম্পর্ক টানে। বাক্যগুলো একসঙ্গে পড়ে সেখানে অর্থ দাঁড়ায়: আমি তাঁকে দিলাম প্রজ্ঞা, কোমলতা আর পবিত্রতা। সেখানে আরও বলা হয়, যাকাত মানে নোংরামি, মন্দ আর গুনাহ থেকে পবিত্রতা।"
          },
          {
            "en": "Then 19:13 to 19:15 complete the portrait: he was God-fearing, dutiful to his parents, never a tyrant or disobedient, and peace is upon him the day he was born, the day he dies and the day he is raised alive. Ibn Kathir reads the order as obedience to his Lord first, then good treatment of his parents, then the reward of peace. Those verses are a passage of their own. Here they show the setting of the command: the boy told to take the Book is the boy described by all that follows.",
            "bn": "এরপর ১৯:১৩ থেকে ১৯:১৫ আয়াত ছবিটা পূর্ণ করে। তিনি ছিলেন আল্লাহভীরু, পিতা-মাতার অনুগত, কখনো উদ্ধত বা অবাধ্য নন। আর শান্তি তাঁর উপর, যেদিন তিনি জন্মেছেন, যেদিন মারা যাবেন আর যেদিন জীবিত অবস্থায় উত্থিত হবেন। ইবন কাসীর এ ধারাবাহিকতা পড়েন এভাবে: আগে রবের আনুগত্য, তারপর পিতা-মাতার সঙ্গে সদাচরণ, তারপর পুরস্কারস্বরূপ শান্তি। ওই আয়াতগুলোর আলোচনা আলাদা। এখানে সেগুলো শুধু আদেশের প্রেক্ষাপট দেখায়। যে বালককে কিতাব ধরতে বলা হলো, পরের সব গুণ তাঁরই বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Book, Taken Firmly",
          "bn": "নিজের কিতাব, শক্ত হাতে"
        },
        "p": [
          {
            "en": "For a Muslim the Book in hand is the Qur'an, and the three tasks give a usable check. Words: is some part of it memorised and revised so that it stays? Meanings: is a verse understood before moving on, with a tafsir read slowly? Commands: is there one ruling already known and not yet practised? Strength, on every gloss above, is earnestness rather than force, so the measure is steadiness across months, not a burst of fervour in one good week.",
            "bn": "একজন মুসলিমের হাতে যে কিতাব, তা কুরআন। আর ওই তিনটি কাজ দিয়ে নিজেকে সহজে যাচাই করা যায়। শব্দ: এর কোনো অংশ কি মুখস্থ আছে, আর তা কি নিয়মিত ঝালিয়ে নেওয়া হয়, যাতে হারিয়ে না যায়? অর্থ: পরের আয়াতে যাওয়ার আগে কি আগেরটা বুঝে নেওয়া হয়, ধীরে ধীরে কোনো তাফসীর পড়ে? আদেশ: এমন কোনো বিধান কি আছে, যা জানা কিন্তু এখনো মানা হয়নি? উপরের সব ব্যাখ্যাতেই শক্তি মানে ঐকান্তিকতা, জোরজবরদস্তি নয়। তাই আসল মাপকাঠি মাসের পর মাস অবিচল থাকা, এক ভালো সপ্তাহের উচ্ছ্বাস নয়।"
          },
          {
            "en": "Ibn Abbas's saying speaks to parents and teachers: a child who recites the Qur'an early has met the Book in the years the verse names. That is a gift to hand on with gentleness, not a load to press down. And for whoever began late, the command does not lapse. Hukm, on every reading, is Allah's to give. Taking the Book with strength is what is asked of whoever holds it, at whatever age the holding begins.",
            "bn": "ইবন আব্বাস (রাঃ)-এর উক্তিটি মা-বাবা আর শিক্ষকদের জন্য এক বার্তা। যে শিশু ছোটবেলাতেই কুরআন পড়ে, সে আয়াতে বলা সেই বয়সেই কিতাবের দেখা পেয়েছে। এ দান কোমলতার সঙ্গে তুলে দেওয়ার জিনিস, চাপিয়ে দেওয়ার বোঝা নয়। আর যিনি দেরিতে শুরু করেছেন, তাঁর জন্যও আদেশটা বাতিল হয়ে যায় না। হুকম, যে ব্যাখ্যাই ধরা হোক, আল্লাহরই দান। আর কিতাব শক্ত করে ধরা হলো তার কাজ, যার হাতে কিতাব আছে, যে বয়সেই সে ধরতে শুরু করুক।"
          }
        ]
      }
    ]
  },
  "19:13": {
    "sections": [
      {
        "h": {
          "en": "Six Words, Three Gifts",
          "bn": "ছয় শব্দে তিনটি দান"
        },
        "p": [
          {
            "en": "The verse is six Arabic words with no main verb of its own: wa-hananan min ladunna wa-zakatan, wa-kana taqiyya. And tenderness from Us, and purity, and he was God-fearing. The two nouns lean on the verse before, where Allah gave Yahya (AS) judgement while he was still a boy (19:12), and the verses after keep adding to the portrait (19:14, 19:15). This verse is the hinge between them: two more gifts, and then one sentence about the boy himself.",
            "bn": "আয়াতটি মাত্র ছয়টি আরবি শব্দ, নিজের কোনো মূল ক্রিয়া নেই: ওয়া হানানাম মিল লাদুন্না ওয়া যাকাতান, ওয়া কানা তাকিয়্যা। আর আমার পক্ষ থেকে কোমলতা, আর পবিত্রতা, আর তিনি ছিলেন আল্লাহভীরু। প্রথম দুটি শব্দ ভর দিয়ে আছে আগের আয়াতের উপর। সেখানে আল্লাহ ইয়াহইয়া (আঃ)-কে শৈশবেই হুকম দান করেছেন (১৯:১২)। পরের আয়াতগুলো ছবিটা আরও পূর্ণ করে (১৯:১৪, ১৯:১৫)। এ আয়াত দুইয়ের মাঝের কবজা। আরও দুটি দান, তারপর ছেলেটির নিজের সম্পর্কে একটি বাক্য।"
          },
          {
            "en": "The commentators read the link in two ways. Ibn Kathir calls it the apparent sense of the context that hanan is joined to al-hukm: We gave him judgement and tenderness, and made him one who has tenderness and purity. Al-Qurtubi says the same in three words, and as-Sa'di supplies the verb: and We also gave him tenderness from Us. At-Tabari's paraphrase puts it differently: and as mercy from Us and love for him, We gave him judgement as a boy. The tenderness then reads as the reason behind the earlier gift. On zakatan, though, he too joins it to al-hukm.",
            "bn": "এই যোগসূত্র তাফসীরকারেরা দুইভাবে পড়েন। ইবন কাসীর বলেন, প্রসঙ্গের বাহ্যিক অর্থ হলো হানান শব্দটি আল-হুকমের সঙ্গে যুক্ত। অর্থাৎ আমি তাকে হুকম দিয়েছি, কোমলতাও দিয়েছি, তাকে বানিয়েছি কোমলতা ও পবিত্রতার অধিকারী। কুরতুবী একই কথা বলেন তিনটি শব্দে। সা'দী ক্রিয়াটা নিজেই বসিয়ে দেন: আর তাকে আমার পক্ষ থেকে কোমলতাও দিয়েছি। তাবারীর ব্যাখ্যার ধরন আলাদা: আমার রহমত আর তার প্রতি ভালোবাসা থেকেই তাকে শৈশবে হুকম দিয়েছি। তখন কোমলতা হয়ে দাঁড়ায় আগের দানের কারণ। তবে যাকাত শব্দটিকে তিনিও আল-হুকমের সঙ্গেই যুক্ত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Ibn Abbas Paused",
          "bn": "যেখানে ইবন আব্বাস থেমে গেলেন"
        },
        "p": [
          {
            "en": "Before the meanings, an admission. Ikrimah reports that Ibn Abbas said: By Allah, I do not know what hananan is. At-Tabari gives it with its chain, through Ibn Jurayj and Amr ibn Dinar, and Ibn Kathir and al-Qurtubi both relay it. Ibn Kathir adds a second report from at-Tabari's book: Mansur asked Sa'id ibn Jubayr about the phrase, and Sa'id said he had asked about it himself and been given nothing in reply. The word that opens this verse is one the early scholars handled with care.",
            "bn": "অর্থের আলোচনার আগে একটি স্বীকারোক্তি। ইকরিমা বর্ণনা করেন, ইবন আব্বাস (রাঃ) বলেছেন: আল্লাহর কসম, হানানা কী, আমি জানি না। তাবারী কথাটি সনদসহ আনেন, ইবন জুরাইজ ও আমর ইবন দীনারের সূত্রে। ইবন কাসীর ও কুরতুবীও তা উল্লেখ করেন। ইবন কাসীর তাবারীর গ্রন্থ থেকে আরেকটি বর্ণনা যোগ করেন। মানসূর এ শব্দ নিয়ে সাঈদ ইবন জুবাইরকে জিজ্ঞেস করেছিলেন। সাঈদ বললেন, তিনি নিজেও এ নিয়ে প্রশ্ন করেছিলেন, কিন্তু কোনো উত্তর পাননি। আয়াতের প্রথম শব্দটিকে পূর্বসূরিরা খুব সাবধানে ধরেছেন।"
          },
          {
            "en": "The admission stands beside Ibn Abbas's own glosses. Through Ali ibn Abi Talha he explains the word as mercy from Us, in both at-Tabari and Ibn Kathir, and an-Nahhas, quoted by al-Qurtubi, reports two views from him on its meaning. The commentators set these side by side without reconciling them, and so does this article. What the reports preserve is a habit worth keeping: a man whose glosses fill these commentaries could say of one Qur'anic word that he did not know, and his students thought the sentence worth passing on.",
            "bn": "স্বীকারোক্তিটি ইবন আব্বাস (রাঃ)-এর নিজের ব্যাখ্যার পাশেই রয়ে গেছে। আলী ইবন আবী তালহার সূত্রে তিনি শব্দটির অর্থ বলেন, আমার পক্ষ থেকে রহমত। তাবারী ও ইবন কাসীর দুজনেই তা এনেছেন। আর কুরতুবী নাহহাসের বরাতে জানান, এর অর্থ নিয়ে তাঁর কাছ থেকে দুটি মত পাওয়া যায়। তাফসীরকারেরা এগুলো মেলানোর চেষ্টা না করে পাশাপাশি রেখে দিয়েছেন। এ লেখাও তাই করছে। বর্ণনাগুলো যে অভ্যাসটা ধরে রেখেছে, সেটাই আসল শিক্ষা। যাঁর ব্যাখ্যায় এসব তাফসীর ভরা, তিনি কুরআনের একটি শব্দ সম্পর্কে বলতে পেরেছেন, আমি জানি না। আর তাঁর ছাত্ররা কথাটিকে পরের প্রজন্মের কাছে পৌঁছে দেওয়ার মতো মনে করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mercy Only He Gives",
          "bn": "যে রহমত শুধু তিনিই দেন"
        },
        "p": [
          {
            "en": "The word has a picture behind it. At-Tabari roots it in hanna ila, said of someone drawn toward a thing and longing for it; from it comes tahannana 'ala, to soften toward a person, and a man's wife was called his hanna for his tenderness toward her. Ibn Kathir adds the she-camel yearning over her calf and a man longing for his homeland. In al-Qurtubi, Abu Ubayda says the Arabs said hananaka, Lord, meaning Your mercy, and Ibn al-A'rabi notes that al-Hannan, with a doubled n, is said of Allah as the Merciful, while the light hanan means tenderness, mercy, provision and blessing.",
            "bn": "শব্দটির পেছনে একটা ছবি আছে। তাবারী এর মূল খোঁজেন হান্না ইলা কথায়। কেউ কোনো কিছুর দিকে টান অনুভব করলে, তার জন্য ব্যাকুল হলে এ কথা বলা হয়। সেখান থেকে তাহান্নানা আলা, অর্থাৎ কারও প্রতি নরম হওয়া। স্ত্রীর প্রতি স্বামীর মমতার কারণে স্ত্রীকে বলা হতো তার হান্না। ইবন কাসীর যোগ করেন বাচ্চার জন্য উটনীর ব্যাকুলতা আর জন্মভূমির জন্য মানুষের টান। কুরতুবীতে আবূ উবাইদা বলেন, আরবরা বলত হানানাকা ইয়া রব্ব, মানে আপনার রহমত। ইবন আরাবী জানান, দুই নূনে আল-হান্নান আল্লাহর জন্য ব্যবহৃত হয় পরম দয়ালু অর্থে। হালকা উচ্চারণের হানান মানে কোমলতা, রহমত, রিযক ও বরকত।"
          },
          {
            "en": "Most of the early glosses settle on mercy, and they stress where it comes from. Ibn Abbas, through Ali ibn Abi Talha: mercy from Us. Ikrimah and Qatadah say the same in at-Tabari, and ad-Dahhak adds, in two chains there, that it is a mercy from Us whose giving no one but We controls. Ibn Kathir gives his addition as a mercy no one else is able to give. Al-Baghawi's gloss is the plain one, mercy from Us, and al-Qurtubi reports the majority of commentators as saying hanan is compassion, mercy and love, which he calls an act of the soul.",
            "bn": "প্রথম যুগের বেশির ভাগ ব্যাখ্যা রহমত অর্থে এসে থামে, আর জোর দেয় রহমতটা কোথা থেকে আসছে তার উপর। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ): আমার পক্ষ থেকে রহমত। তাবারীতে ইকরিমা ও কাতাদা একই কথা বলেন। দাহহাক সেখানে দুটি সনদে আরও যোগ করেন: আমার পক্ষ থেকে এমন রহমত, যা দেওয়ার ক্ষমতা আমি ছাড়া কারও নেই। ইবন কাসীর তাঁর সংযোজনটা আনেন এভাবে: এমন রহমত, যা আর কেউ দিতে পারে না। বাগাভীর ব্যাখ্যা সাদামাটা, আমার পক্ষ থেকে রহমত। কুরতুবী জানান, অধিকাংশ তাফসীরকারের মতে হানান হলো মমতা, রহমত ও ভালোবাসা। তাঁর ভাষায়, এটা অন্তরের এক ক্রিয়া।"
          },
          {
            "en": "Min ladunna, from Our very presence, is what ad-Dahhak's addition draws out. The verse does not present the tenderness as a temperament Yahya (AS) happened to have. It says it came from Allah, of a kind only He gives. As-Sa'di shows what it did in his life: a mercy and gentleness by which his affairs were made easy, his states set right and his actions kept straight. Al-Muyassar folds two of the senses together in one phrase: We gave him mercy and love from Us.",
            "bn": "মিল লাদুন্না, অর্থাৎ একেবারে আমার কাছ থেকে। দাহহাকের সংযোজন এই দিকটাই খুলে দেখায়। আয়াত কোমলতাকে ইয়াহইয়া (আঃ)-এর জন্মগত মেজাজ হিসেবে পেশ করেনি। বলেছে, এটা এসেছে আল্লাহর কাছ থেকে, আর এমন ধরনের, যা কেবল তিনিই দেন। তাঁর জীবনে এর ফল কী হয়েছিল, সা'দী তা দেখান। এ রহমত ও নম্রতার ফলে তাঁর কাজগুলো সহজ হয়েছিল, অবস্থা শুধরে গিয়েছিল, আমল সোজা পথে চলেছিল। মুয়াসসার দুটি অর্থ একটি বাক্যে মিলিয়ে দেয়: আমি তাকে আমার পক্ষ থেকে রহমত ও ভালোবাসা দিয়েছি।"
          },
          {
            "en": "At this point Ibn Kathir relays, from Imam Ahmad's Musnad, a narration from Anas attributed to the Prophet ﷺ in which this word appears in a call to Allah. He gives it no grading, and nothing in this article is built on it. Beyond that, none of the commentaries fetched for this verse attaches a sound hadith to it, and none gives an occasion of revelation; the verse is read in its place in the story of Zakariyya (AS) and his son.",
            "bn": "এ জায়গায় ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আনাস (রাঃ)-এর একটি বর্ণনা আনেন। বর্ণনাটি নবী ﷺ-এর দিকে সম্পৃক্ত, আর তাতে আল্লাহকে ডাকার সময় এ শব্দটি এসেছে। তিনি এর কোনো মান উল্লেখ করেননি, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। এর বাইরে এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করেনি। আয়াতটি তাই পড়া হয় যাকারিয়া (আঃ) ও তাঁর পুত্রের কাহিনির ভেতরে তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy on Father or Son",
          "bn": "পিতার প্রতি, না পুত্রের প্রতি"
        },
        "p": [
          {
            "en": "Whose tenderness, and toward whom? Here the early readings part ways, and at-Tabari lays them out one after another. One line reads it as mercy shown to Zakariyya (AS), which at-Tabari words as: mercy from Us to Zakariyya; We gave his son judgement as a boy and did for him what We did. He files a second report from Qatadah under this view, and Ibn Kathir records the same addition from Qatadah: by it He had mercy on Zakariyya. On this reading the gifts given to the son are themselves a mercy to the aged father who had asked for an heir.",
            "bn": "কোমলতা কার, আর কার প্রতি? এখানে প্রথম যুগের ব্যাখ্যাগুলো আলাদা হয়ে যায়। তাবারী একটার পর একটা মত সাজিয়ে দেন। এক মতে এটা যাকারিয়া (আঃ)-এর প্রতি রহমত। তাবারী মতটা এভাবে বলেন: যাকারিয়ার প্রতি আমার পক্ষ থেকে রহমত। তাই তাঁর পুত্রকে শৈশবেই হুকম দিয়েছি, তার সঙ্গে যা করার করেছি। এ মতের অধীনে তিনি কাতাদার আরেকটি বর্ণনা আনেন। ইবন কাসীরও কাতাদার এ সংযোজন উল্লেখ করেন: এর মাধ্যমে আল্লাহ যাকারিয়ার প্রতি রহম করেছেন। এ পাঠে পুত্রকে দেওয়া দানগুলোই বৃদ্ধ পিতার প্রতি রহমত। সেই পিতা, যিনি উত্তরসূরির জন্য দোয়া করেছিলেন।"
          },
          {
            "en": "Others turn it toward Yahya (AS). Mujahid, by two chains in at-Tabari: tenderness from his Lord upon him. Ikrimah, in another report: love for him. Ibn Zayd: as for hanan, it is love. Ata ibn Abi Rabah, in a report through Jabir, gives a different word altogether: veneration from Us. Ibn Atiyya, quoted by al-Qurtubi, records that the Arabs also used hanan for what is held great for Allah's sake, which sits close to Ata's gloss. At-Tabari's own opening joins two of the senses: mercy from Us and love for him.",
            "bn": "অন্যরা এটাকে ইয়াহইয়া (আঃ)-এর দিকে ফেরান। তাবারীতে দুটি সনদে মুজাহিদ বলেন: তার প্রতি তার রবের মমতা। আরেক বর্ণনায় ইকরিমা: তার প্রতি ভালোবাসা। ইবন যায়দ: হানান মানে ভালোবাসা। জাবিরের সূত্রে আতা ইবন আবী রাবাহ সম্পূর্ণ আলাদা একটি শব্দ দেন: আমার পক্ষ থেকে সম্মান ও মর্যাদা। কুরতুবীর উদ্ধৃতিতে ইবন আতিয়্যা জানান, আল্লাহর জন্য যা বড় করে দেখা হয়, আরবরা তাকেও হানান বলত। আতার ব্যাখ্যার সঙ্গে এর মিল আছে। তাবারী নিজে শুরুতেই দুটি অর্থ জুড়ে দেন: আমার পক্ষ থেকে রহমত আর তার প্রতি ভালোবাসা।"
          },
          {
            "en": "Ibn Kathir explains the word as love joined with compassion and inclination, and the abridged English of his tafsir calls Yahya a compassionate man. Ma'arif al-Qur'an reads it the same way: softheartedness, compassion and mercy, qualities specially granted to Yahya (AS). None of the commentators fetched here rules between the father and the son as the one first meant, and the two readings are left side by side. Both keep the tenderness as Allah's, given min ladunna.",
            "bn": "ইবন কাসীর শব্দটির ব্যাখ্যা দেন এভাবে: মমতা ও টান মেশানো ভালোবাসা। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইয়াহইয়াকে বলে দয়ালু মানুষ। মাআরিফুল কুরআনও একইভাবে পড়ে: নরম মন, মমতা ও দয়া, যা বিশেষভাবে ইয়াহইয়া (আঃ)-কে দেওয়া হয়েছিল। এখানে সংগ্রহ করা কোনো তাফসীর পিতা ও পুত্রের মধ্যে কে মূল উদ্দেশ্য, তা নিয়ে রায় দেয়নি। দুটি পাঠই পাশাপাশি রয়ে গেছে। দুটিতেই কোমলতা আল্লাহর, দেওয়া হয়েছে মিল লাদুন্না, তাঁর একান্ত কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tenderness Turned Outward",
          "bn": "মানুষের দিকে ফেরানো মমতা"
        },
        "p": [
          {
            "en": "A third reading moves the tenderness again, from Allah's mercy on Yahya (AS) to Yahya's mercy on others. Al-Qurtubi quotes an-Nahhas: there are two views from Ibn Abbas on hanan, one that it is Allah's tenderness toward him with mercy, the other the mercy toward people he was given, so that he might save them from disbelief and shirk. Az-Zamakhshari, also in al-Qurtubi, reads it as mercy to his parents and others, with tenderness and compassion. Al-Qurtubi then puts both directions in one line: tenderness from Us upon him, or from him upon creation.",
            "bn": "তৃতীয় এক পাঠ কোমলতাকে আরেক দিকে সরিয়ে নেয়। ইয়াহইয়া (আঃ)-এর প্রতি আল্লাহর রহমত থেকে অন্যদের প্রতি ইয়াহইয়ার রহমতের দিকে। কুরতুবী নাহহাসকে উদ্ধৃত করেন: হানান নিয়ে ইবন আব্বাস (রাঃ)-এর দুটি মত আছে। এক, রহমত নিয়ে তাঁর প্রতি আল্লাহর মমতা। দুই, মানুষের প্রতি যে দয়া তাঁকে দেওয়া হয়েছিল, যাতে তিনি তাদের কুফর ও শিরক থেকে উদ্ধার করতে পারেন। কুরতুবীর উদ্ধৃতিতে যামাখশারীর ব্যাখ্যা: পিতা-মাতা ও অন্যদের প্রতি দয়া, মমতা ও স্নেহ। তারপর কুরতুবী দুই দিককেই একটি বাক্যে রাখেন: আমার পক্ষ থেকে তার প্রতি মমতা, অথবা তার পক্ষ থেকে সৃষ্টির প্রতি।"
          },
          {
            "en": "Al-Baghawi builds his meaning of the whole verse on this outward line: We gave him mercy from Us and tenderness toward the servants, so that he would call them to the obedience of their Lord, and do righteous work with sincerity. On this reading the gift was given in order to be passed on, carried to people through his call. Whichever reading is followed, a reader can take something from each: tenderness begins with Allah, and it shows in how a person treats others.",
            "bn": "বাগাভী গোটা আয়াতের অর্থ দাঁড় করান এই বাইরের দিকের পাঠের উপর: আমি তাকে আমার পক্ষ থেকে রহমত দিয়েছি, আর বান্দাদের প্রতি মমতা দিয়েছি। যাতে সে তাদের রবের আনুগত্যের দিকে ডাকে, আর ইখলাসের সঙ্গে নেক আমল করে। এ পাঠে দানটা দেওয়া হয়েছিল অন্যের কাছে পৌঁছে দেওয়ার জন্য, আর তা মানুষের কাছে পৌঁছাত তাঁর দাওয়াতের মাধ্যমে। যে পাঠই গ্রহণ করুন, প্রতিটি থেকে পাঠকের নেওয়ার কিছু আছে। কোমলতার শুরু আল্লাহর কাছ থেকে, আর তার প্রকাশ মানুষের সঙ্গে আচরণে।"
          }
        ]
      },
      {
        "h": {
          "en": "Purity That Also Grows",
          "bn": "যে পবিত্রতা বাড়তেও থাকে"
        },
        "p": [
          {
            "en": "Then zakatan. At-Tabari defines it as purity from sins and the use of his body in his Lord's obedience, and joins it to al-hukm. He reports that the people of interpretation said much the same: Qatadah, the righteous deed; Ibn Jurayj, the pure righteous deed; ad-Dahhak, the righteous deed that is pure. Ibn Kathir's purity from filth, wickedness and sins was noted under 19:12, and he adds from Ibn Abbas, through al-Awfi, a different gloss: blessing.",
            "bn": "তারপর যাকাতান। তাবারী এর সংজ্ঞা দেন: গুনাহ থেকে পবিত্রতা, আর নিজের দেহকে রবের আনুগত্যে লাগানো। শব্দটিকে তিনি আল-হুকমের সঙ্গে যুক্ত করেন। তিনি জানান, তাফসীরের আলেমরা প্রায় একই কথা বলেছেন। কাতাদা: নেক আমল। ইবন জুরাইজ: পবিত্র নেক আমল। দাহহাক: যে নেক আমল খাঁটি। ময়লা, অন্যায় ও গুনাহ থেকে পবিত্রতা, ইবন কাসীরের এ ব্যাখ্যা ১৯:১২-এর আলোচনায় এসেছে। তিনি আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি ভিন্ন অর্থও আনেন: বরকত।"
          },
          {
            "en": "Al-Baghawi has Ibn Abbas say something else again: by zakah he meant obedience and sincerity. Al-Qurtubi gathers the root's senses, purification, blessing and growth in every kind of good, and offers three readings. We made him blessed for people, guiding them. Or, We purified him by praising him well, as witnesses vouch for a man. Or, as Ibn Qutayba said, a charity bestowed through him on his parents. Al-Baghawi gives that last view from al-Kalbi: a charity Allah gave to his parents.",
            "bn": "বাগাভীতে ইবন আব্বাস (রাঃ)-এর আরেক ব্যাখ্যা: যাকাত বলতে তিনি বুঝিয়েছেন আনুগত্য ও ইখলাস। কুরতুবী ধাতুটির অর্থগুলো একত্র করেন: পবিত্র করা, বরকত, আর সব রকম ভালো কাজে বৃদ্ধি। তারপর তিনটি পাঠ দেন। এক, আমি তাকে মানুষের জন্য বরকতময় করেছি, সে তাদের পথ দেখায়। দুই, তার সুনাম করে আমি তাকে পবিত্র ঘোষণা করেছি, যেমন সাক্ষীরা কোনো মানুষের সততার পক্ষে সাক্ষ্য দেয়। তিন, ইবন কুতাইবার মতে, তার মাধ্যমে তার পিতা-মাতাকে দেওয়া এক সাদাকা। বাগাভী শেষ মতটি আনেন কালবী থেকে: আল্লাহ তার পিতা-মাতাকে যে সাদাকা দিয়েছিলেন।"
          },
          {
            "en": "As-Sa'di explains purity as two movements at once. His heart was purified and his mind cleansed, which includes the removal of blameworthy traits and bad character, and an increase in good character and praiseworthy qualities. The word holds both: cleansing away, and growing. And Ibn Zayd's whole comment on zakah and taqwa here is a single line: as for zakah and taqwa, people already know them both. A reader may hear in it a quiet challenge: the meanings are known, and what remains is to live them.",
            "bn": "সা'দী পবিত্রতাকে দেখান একসঙ্গে দুই দিকের চলা হিসেবে। তাঁর অন্তর পবিত্র হয়েছিল, বুদ্ধি পরিশুদ্ধ হয়েছিল। এর ভেতরে আছে নিন্দনীয় স্বভাব ও খারাপ চরিত্র দূর হওয়া, আবার ভালো চরিত্র ও প্রশংসনীয় গুণ বেড়ে ওঠা। শব্দটা দুটোই ধরে রাখে: ধুয়ে ফেলা, আর বেড়ে ওঠা। আর যাকাত ও তাকওয়া নিয়ে ইবন যায়দের পুরো মন্তব্য মাত্র এক লাইনের: যাকাত আর তাকওয়া, দুটোই মানুষ চেনে। পাঠক এতে এক নিঃশব্দ তাগিদ শুনতে পারেন। অর্থ তো জানা, বাকি থাকে জীবনে তা পালন করা।"
          }
        ]
      },
      {
        "h": {
          "en": "From Gift to Character",
          "bn": "দান থেকে চরিত্রে"
        },
        "p": [
          {
            "en": "Wa-kana taqiyya: and he was God-fearing. The grammar changes here. Until now Allah has listed what He gave; now the verse says what Yahya (AS) was. At-Tabari spells taqwa out as four things: he feared Allah, performed what He made obligatory, avoided what He made forbidden, and hastened to obey Him. Al-Muyassar repeats the first three almost word for word. As-Sa'di gives the core in two, doing what is commanded and leaving what is forbidden, and draws a consequence for every believer: whoever is a believer and God-fearing is a friend of Allah, and of the people of the Garden prepared for the God-fearing.",
            "bn": "ওয়া কানা তাকিয়্যা: আর তিনি ছিলেন আল্লাহভীরু। এখানে বাক্যের ধরন বদলে যায়। এতক্ষণ আল্লাহ বলছিলেন তিনি কী দিয়েছেন। এবার আয়াত বলছে ইয়াহইয়া (আঃ) নিজে কেমন ছিলেন। তাবারী তাকওয়াকে চারটি কাজে ভাগ করে দেখান: তিনি আল্লাহকে ভয় করতেন, ফরজ আদায় করতেন, হারাম থেকে দূরে থাকতেন, আর আনুগত্যে তাড়াহুড়া করে এগিয়ে যেতেন। মুয়াসসার প্রথম তিনটি প্রায় হুবহু বলে। সা'দী মূল কথাটা দুই কথায় বলেন: আদেশ পালন, নিষেধ বর্জন। তারপর প্রত্যেক মুমিনের জন্য একটি ফল টানেন: যে মুমিন ও মুত্তাকী, সে আল্লাহর ওলী, আর মুত্তাকীদের জন্য তৈরি জান্নাতের বাসিন্দা।"
          },
          {
            "en": "Several commentators say more about him. Ibn Abbas, through al-Awfi in at-Tabari, says of zakatan wa-kana taqiyya that he was pure and did no sin, and Ibn Kathir carries the same words. Al-Baghawi says that of his taqwa was that he never committed a wrong nor even intended one. Al-Qurtubi reads taqiyy as obedient to Allah, and says that for this reason he never committed a wrong nor came near one. These are the commentators' statements about Yahya (AS), and they are reported here as theirs.",
            "bn": "কয়েকজন তাফসীরকার তাঁর সম্পর্কে আরও বলেন। তাবারীতে আওফীর সূত্রে ইবন আব্বাস (রাঃ) যাকাতান ওয়া কানা তাকিয়্যা সম্পর্কে বলেন: তিনি পবিত্র ছিলেন, কোনো গুনাহ করেননি। ইবন কাসীরও একই কথা এনেছেন। বাগাভী বলেন, তাঁর তাকওয়ার একটি দিক ছিল এই যে, তিনি কখনো কোনো ভুল কাজ করেননি, এমনকি তার ইচ্ছাও করেননি। কুরতুবী তাকিয়্যা মানে বলেন আল্লাহর অনুগত। তাঁর মতে এ কারণেই তিনি কোনো ভুল কাজ করেননি, তার ধারেকাছেও যাননি। এগুলো ইয়াহইয়া (আঃ) সম্পর্কে তাফসীরকারদের বক্তব্য, আর এখানে সেগুলো তাঁদের কথা হিসেবেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for a Softer Heart",
          "bn": "নরম মনের জন্য দোয়া"
        },
        "p": [
          {
            "en": "Read together, the verse shows an order in how good character is described. Understanding came first (19:12), then tenderness from Allah's presence, then purity, and only then the sentence about Yahya's own conduct. The next verse goes on to his dutifulness to his parents and his freedom from tyranny (19:14), and the passage closes with peace on him at birth, at death and at resurrection (19:15). Those verses have their own study; here it is enough to see the order.",
            "bn": "একসঙ্গে পড়লে দেখা যায়, আয়াত ভালো চরিত্রের বর্ণনা দেয় একটা ক্রম মেনে। প্রথমে বুঝ (১৯:১২), তারপর আল্লাহর কাছ থেকে কোমলতা, তারপর পবিত্রতা। সবশেষে ইয়াহইয়া (আঃ)-এর নিজের আচরণের কথা। পরের আয়াতে আসে পিতা-মাতার প্রতি তাঁর সদাচরণ, আর তিনি যে দাম্ভিক ছিলেন না সে কথা (১৯:১৪)। অংশটি শেষ হয় জন্ম, মৃত্যু ও পুনরুত্থানের দিনে তাঁর উপর শান্তির ঘোষণায় (১৯:১৫)। সেসব আয়াতের আলাদা আলোচনা আছে। এখানে ক্রমটা চোখে পড়াই যথেষ্ট।"
          },
          {
            "en": "For a reader, the order is both a comfort and a direction. It is a comfort because the verse names softness of heart as something given from Allah, not only a temperament one is born with or without, and what He gives can be asked of Him. It is a direction because the gift did not stay a private possession. In Yahya (AS) it sat beside mindfulness of his Lord and, on al-Baghawi's reading, became tenderness toward people that he might call them to their Lord. Ask for the softness, then let others feel it.",
            "bn": "পাঠকের জন্য এই ক্রম একই সঙ্গে সান্ত্বনা আর পথনির্দেশ। সান্ত্বনা, কারণ আয়াত মনের কোমলতাকে আল্লাহর দান বলে উল্লেখ করেছে। এটা শুধু জন্মগত মেজাজ নয় যে কারও থাকে, কারও থাকে না। আর যা তিনি দেন, তা তাঁর কাছে চাওয়াও যায়। পথনির্দেশ, কারণ দানটা ব্যক্তিগত সম্পদ হয়ে পড়ে থাকেনি। ইয়াহইয়া (আঃ)-এর মধ্যে তা ছিল রবের ভয়ের পাশাপাশি। আর বাগাভীর পাঠে তা হয়ে উঠেছিল মানুষের প্রতি মমতা, যাতে তিনি তাদের রবের দিকে ডাকতে পারেন। নরম মন চেয়ে নিন, তারপর মানুষকে তার স্পর্শ পেতে দিন।"
          }
        ]
      }
    ]
  },
  "19:16": {
    "sections": [
      {
        "h": {
          "en": "The Page Turns to Maryam",
          "bn": "পাতা ফেরে মারইয়ামের দিকে"
        },
        "p": [
          {
            "en": "The story opens with a command. At-Tabari reads it as Allah telling His Prophet Muhammad ﷺ: mention in the Book that We sent down to you in truth, Maryam the daughter of Imran, when she withdrew from her family. Al-Qurtubi gives the same address to the Prophet ﷺ and adds its purpose — make her story known to them, so they may recognise the perfection of Our power. The passage is not a stray reminiscence; it is handed to the Prophet as something to recite and pass on.",
            "bn": "কাহিনিটা শুরু হয় একটি নির্দেশ দিয়ে। তাবারী বলেন, আল্লাহ এখানে তাঁর নবী মুহাম্মদ ﷺ-কে বলছেন: যে কিতাব আমি সত্যসহ তোমার ওপর নাজিল করেছি, তাতে ইমরানের কন্যা মারইয়ামের কথা বর্ণনা কর, যখন সে তার পরিবার থেকে সরে গিয়েছিল। কুরতুবীও সম্বোধনটা নবী ﷺ-এর প্রতিই ধরেন, আর এর উদ্দেশ্যও জানান: তাদের কাছে তার কাহিনি তুলে ধরো, যাতে তারা আমাদের কুদরতের পূর্ণতা বুঝতে পারে। এ কোনো এলোমেলো স্মৃতিচারণ নয়। আল্লাহ কাহিনিটা নবীর হাতে তুলে দিয়েছেন তিলাওয়াত করে অন্যদের কাছে পৌঁছে দেওয়ার জন্য।"
          },
          {
            "en": "Ibn Kathir sets the placement plainly. After the account of Zakariyya, whom Allah blessed with a pure and righteous child in old age while his wife was barren, the surah turns to Maryam, from whom Allah brought forth her son Isa with no father at all. Between the two accounts, Ibn Kathir writes, lies a real kinship and likeness, which is why the same pairing stands in Surah Al Imran, here, and in Surah al-Anbiya — set together to show His servants His power, the might of His authority, and that He is able over whatever He wills.",
            "bn": "কাহিনিটা কেন এখানে, ইবন কাসীর তা সোজা ভাষায় বলেন। আগে এসেছে যাকারিয়ার কথা, যাঁকে আল্লাহ বার্ধক্যে, বন্ধ্যা স্ত্রীর ঘরে, এক পবিত্র নেক সন্তান দিয়েছিলেন। এরপর সূরা ফেরে মারইয়ামের দিকে, যাঁর কোলে আল্লাহ কোনো পিতা ছাড়াই এনেছিলেন পুত্র ঈসা (আঃ)-কে। ইবন কাসীর লেখেন, দুই কাহিনির মাঝে আছে সত্যিকারের মিল ও সাদৃশ্য। এ জন্যই সূরা আলে ইমরানে, এখানে আর সূরা আম্বিয়ায় কাহিনি দুটি পাশাপাশি এসেছে, যাতে বান্দারা দেখে তাঁর কুদরত, তাঁর রাজত্বের প্রতাপ, আর এই সত্য যে তিনি যা চান তা-ই করতে পারেন।"
          },
          {
            "en": "As-Sa'di reads the arrangement as a climb. Having told the wonder of Zakariyya and Yahya, the surah moves to something more wondrous still, rising by degrees from the lesser to the greater. A child given to an aged father and a barren mother is a marvel; a child given with no father at all is a greater marvel. Both rest on the same truth as-Sa'di keeps returning to: nothing at all constrains the Lord when He wills a thing into being.",
            "bn": "সা'দীর চোখে এই বিন্যাস যেন সিঁড়ি বেয়ে ওঠা। যাকারিয়া ও ইয়াহইয়ার বিস্ময় বলার পর সূরা এগোয় আরও বড় বিস্ময়ের দিকে, ধাপে ধাপে ছোট থেকে বড়র দিকে। বৃদ্ধ পিতা আর বন্ধ্যা মায়ের ঘরে সন্তান আসা এক আশ্চর্য; কোনো পিতা ছাড়াই সন্তান আসা তার চেয়ে বড় আশ্চর্য। দুটোই দাঁড়িয়ে সেই একই সত্যের ওপর, যার কাছে সা'দী বারবার ফেরেন: রব যখন কোনো কিছু অস্তিত্বে আনতে চান, তাঁকে আটকানোর মতো কিছুই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Kept in the Book",
          "bn": "কিতাবে রয়ে যাওয়া নাম"
        },
        "p": [
          {
            "en": "As-Sa'di dwells on the honour of the naming itself. Among the greatest of Maryam's merits, he writes, is that she is mentioned in this mighty Book — recited by Muslims across the east and the west of the earth, remembered there with the finest mention and the best praise. He reads it as a reward answering her excellent deed and her complete striving. Her name is not preserved by accident of history; it is set down by the choice of the Lord who was pleased with her.",
            "bn": "সা'দী বিশেষ করে থামেন নাম নেওয়ার এই সম্মানে। তিনি লেখেন, মারইয়ামের সবচেয়ে বড় ফজিলতের একটি হলো, এই মহান কিতাবে তাঁর কথা এসেছে। পৃথিবীর পুবে-পশ্চিমে মুসলিমরা এই কিতাব তিলাওয়াত করে, আর তাতে তাঁর স্মরণ আছে সবচেয়ে সুন্দর ভাষায়, সেরা প্রশংসায়। সা'দী একে দেখেন তাঁর উত্তম আমল আর পূর্ণ চেষ্টার প্রতিদান হিসেবে। তাঁর নাম ইতিহাসের কোনো আকস্মিকতায় টিকে যায়নি। যে রব তাঁর ওপর সন্তুষ্ট ছিলেন, তিনিই বেছে নিয়ে নামটা লিখে রেখেছেন।"
          },
          {
            "en": "Ibn Kathir fills in who she was. She is Maryam the daughter of Imran, of the line of Dawud, from a pure and wholesome house among the Children of Israel. Her mother had pledged her, freed for the service of the Sacred House in Jerusalem, and Allah accepted the gift. Ibn Kathir cites the words of Surah Al Imran: so her Lord accepted her with goodly acceptance and made her grow in a goodly manner (3:37). The withdrawing woman is, from the start, already dedicated.",
            "bn": "ইবন কাসীর জানান, তিনি কে ছিলেন। তিনি ইমরানের কন্যা মারইয়াম, দাউদ (আঃ)-এর বংশধর, বনী ইসরাইলের এক পবিত্র, ভালো পরিবারের মেয়ে। তাঁর মা তাঁকে মানত করেছিলেন, বায়তুল মাকদিসের খেদমতের জন্য মুক্ত করে দিয়েছিলেন, আর আল্লাহ সে দান কবুল করলেন। ইবন কাসীর সূরা আলে ইমরানের কথা তুলে ধরেন: তার রব তাকে উত্তমভাবে কবুল করলেন আর সুন্দরভাবে বাড়িয়ে তুললেন (৩:৩৭)। যে নারী এবার সরে যাচ্ছেন, তিনি গোড়া থেকেই আল্লাহর জন্য নিবেদিত।"
          },
          {
            "en": "The upbringing matters for what follows. Ibn Kathir describes Maryam as a devoted worshipper, known among the Children of Israel for remarkable worship, devotion and perseverance, raised under the care of Zakariyya, a Prophet the people turned to in their religion. At her side Zakariyya met astonishing signs — sustenance found out of its season, winter fruit in summer and summer fruit in winter, as Al Imran records. So the woman who now draws apart is no stranger to seclusion with Allah; it is the pattern of her life.",
            "bn": "সামনে যা ঘটবে, তা বুঝতে এই বেড়ে ওঠার কথা জানা দরকার। ইবন কাসীর মারইয়ামকে বর্ণনা করেন এক নিবেদিতা ইবাদতগুজার হিসেবে, যিনি বনী ইসরাইলের মধ্যে অসাধারণ ইবাদত, তাবাত্তুল আর অধ্যবসায়ের জন্য পরিচিত ছিলেন, আর বড় হয়েছিলেন যাকারিয়ার তত্ত্বাবধানে, সেই নবী, দ্বীনের ব্যাপারে লোকে যাঁর কাছে ফিরত। তাঁর কাছে গিয়ে যাকারিয়া বিস্ময়কর নিদর্শন দেখতেন: অসময়ের রিযিক, শীতে গ্রীষ্মের ফল আর গ্রীষ্মে শীতের ফল, যেমন আলে ইমরান বলে। তাই যে নারী এখন আলাদা হয়ে যাচ্ছেন, আল্লাহর সঙ্গে নিরিবিলি থাকা তাঁর অচেনা নয়; এ তাঁর জীবনেরই ধারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb of Casting Away",
          "bn": "ছুড়ে ফেলার অর্থে এক ক্রিয়া"
        },
        "p": [
          {
            "en": "The verb carries the sense of casting away. At-Tabari explains intabadhat as a form built from an-nabdh, and an-nabdh means to throw or to cast off; so she set herself apart and drew away from her family. Ma'arif al-Qur'an traces the same root — nabadha, to throw away — and renders intibadh as withdrawing from the crowd. Al-Qurtubi glosses it as moving aside and drawing far off, and points to the Qur'an's own use of the root elsewhere: so they cast it behind their backs.",
            "bn": "ক্রিয়াটির ভেতরে ছুড়ে ফেলার ভাব লুকিয়ে আছে। তাবারী বোঝান, ইনতাবাযাত শব্দটা এসেছে নবয থেকে, আর নবয মানে ছুড়ে ফেলা বা দূরে সরিয়ে দেওয়া; তাই তিনি নিজেকে আলাদা করে পরিবার থেকে দূরে সরে গেলেন। মাআরিফুল কুরআন একই মূলের কথা বলে, নবাযা মানে ছুড়ে ফেলা, আর ইনতিবাযকে বোঝায় ভিড় থেকে সরে আসা হিসেবে। কুরতুবী এর অর্থ করেন সরে যাওয়া আর দূরে চলে যাওয়া, আর দেখান কুরআন নিজেই অন্য জায়গায় এই মূল ব্যবহার করেছে: তারা তা তাদের পিঠের পেছনে ছুড়ে ফেলল।"
          },
          {
            "en": "On min ahliha the commentators agree. Qatadah, cited by at-Tabari, reads it as she separated herself from her family. Al-Qurtubi glosses ahliha as those who were with her, and al-Baghawi has her withdraw and seclude herself from her people. Al-Muyassar keeps the line at its plainest: she distanced herself from her family and took to a place toward the east. Every reading meets at the same fact — a deliberate, bodily drawing apart — and parts only over the reason behind it.",
            "bn": "মিন আহলিহা নিয়ে তাফসীরকারেরা একমত। তাবারী কাতাদার কথা আনেন: তিনি তাঁর পরিবার থেকে আলাদা হয়ে গেলেন। কুরতুবী আহলিহার অর্থ করেন, যারা তাঁর সঙ্গে ছিল; আর বাগভীর বর্ণনায় তিনি নিজের সম্প্রদায় থেকে সরে গিয়ে নিরিবিলি হলেন। মুয়াসসার কথাটা রাখেন সবচেয়ে সাদামাটাভাবে: তিনি পরিবার থেকে দূরে সরে পুব দিকের এক জায়গায় গিয়ে উঠলেন। সব ব্যাখ্যাই এক জায়গায় মেলে: তিনি ইচ্ছা করে, সশরীরে সরে গিয়েছিলেন। মতভেদ শুধু এর কারণ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why She Drew Apart",
          "bn": "কেন তিনি আলাদা হলেন"
        },
        "p": [
          {
            "en": "Why she drew apart divides the commentators. As-Suddi, reported by at-Tabari and Ibn Kathir, says she went out to the side of the prayer chamber because a menses had come upon her. Al-Qurtubi frames it the same way — that she withdrew to purify herself from menstrual or postnatal bleeding — while al-Baghawi has her already purified and going out to bathe. This strand of the commentary ties the leaving to purification, a private need drawing her away from the household.",
            "bn": "কেন তিনি সরে গেলেন, এ নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী ও ইবন কাসীরের বর্ণনায় সুদ্দী বলেন, তিনি মিহরাবের এক পাশে গিয়েছিলেন, কারণ তাঁর হায়েয শুরু হয়েছিল। কুরতুবীও একইভাবে বলেন, তিনি হায়েয বা নিফাসের রক্ত থেকে পবিত্র হতে সরে গিয়েছিলেন; আর বাগভীর বর্ণনায় তিনি আগেই পবিত্র হয়ে গিয়েছিলেন, গোসল করতে বেরিয়েছিলেন। ব্যাখ্যার এই ধারা সরে যাওয়াকে জুড়ে দেয় পবিত্রতার সঙ্গে: একান্ত এক প্রয়োজন তাঁকে ঘর থেকে দূরে নিয়ে গিয়েছিল।"
          },
          {
            "en": "Against that stands the reading al-Qurtubi prefers. He reports another view — that she withdrew in order to worship Allah — and calls it the sound view, since Maryam was given over to the guardianship and service of the sanctuary. She drew apart from people for that, he says, entering the eastern side by the prayer niche to be alone in her devotion. Ma'arif al-Qur'an notes that al-Qurtubi gave this explanation the preference, and Nawf al-Bikali, in Ibn Kathir, has her take a dwelling to worship in.",
            "bn": "এর বিপরীতে আছে সেই ব্যাখ্যা, যা কুরতুবী বেশি পছন্দ করেন। তিনি আরেকটি মত আনেন: মারইয়াম সরে গিয়েছিলেন আল্লাহর ইবাদত করতে। কুরতুবী একেই সঠিক মত বলেন, কারণ মারইয়াম ছিলেন ইবাদতখানার দেখাশোনা আর খেদমতে নিবেদিত। কুরতুবী বলেন, এ জন্যই তিনি মানুষ থেকে আলাদা হয়েছিলেন, আর মিহরাবের পুব পাশে ঢুকেছিলেন একান্তে ইবাদত করতে। মাআরিফুল কুরআন জানায়, কুরতুবী এই ব্যাখ্যাকেই অগ্রাধিকার দিয়েছেন; আর ইবন কাসীরের বর্ণনায় নওফ আল-বিকালি বলেন, তিনি ইবাদতের জন্য একটা আবাস বেছে নিয়েছিলেন।"
          },
          {
            "en": "The remaining reports are held side by side, not ranked. Muhammad ibn Ishaq, in Ibn Kathir, has her go out with her water jug to draw water, and al-Baghawi adds that it was a bitterly cold winter day and she sat in a sunlit spot. The commentators keep these as differing accounts, not rival verdicts, and not a single account lowers her. Whatever the reason taken, the verse shows a chaste and worshipping woman seeking her own privacy, and the honour the Qur'an gives her is left untouched.",
            "bn": "বাকি বর্ণনাগুলো তাফসীরকারেরা পাশাপাশি রাখেন, ওপর-নিচ করেন না। ইবন কাসীরের বর্ণনায় মুহাম্মদ ইবন ইসহাক বলেন, তিনি কলস নিয়ে পানি আনতে বেরিয়েছিলেন; আর বাগভী যোগ করেন, সেদিন ছিল কনকনে শীত, তিনি রোদ পড়া এক জায়গায় বসেছিলেন। এগুলো তাঁদের কাছে ভিন্ন ভিন্ন বর্ণনা, একে অন্যের বিরুদ্ধে রায় নয়, আর একটি বর্ণনাও তাঁকে ছোট করে না। কারণ যেটাই ধরা হোক, আয়াত দেখায় এক সতী, ইবাদতগুজার নারীকে, যিনি নিজের নিরিবিলি খুঁজছেন; আর কুরআন তাঁকে যে সম্মান দেয়, তা অটুট থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Place Toward Sunrise",
          "bn": "সূর্য ওঠার দিকের জায়গা"
        },
        "p": [
          {
            "en": "The place is named only as eastward. At-Tabari has her withdraw to a spot toward the rising of the sun rather than its setting, and Qatadah, whom he cites, reads it as the eastern side, and elsewhere as a far and remote place. As-Suddi sets it to the east of the prayer chamber; as-Sa'di reads it simply as toward the east from them; al-Baghawi places it within the house, on the side that faces the sunrise. The word fixes a direction, not an address.",
            "bn": "জায়গাটার পরিচয় শুধু এটুকু: পুব দিকে। তাবারীর বর্ণনায় তিনি সরে গিয়েছিলেন সূর্য ওঠার দিকে, অস্ত যাওয়ার দিকে নয়; আর তাবারী যাঁর কথা আনেন, সেই কাতাদা একে পড়েন পুব পাশ হিসেবে, আবার অন্য জায়গায় দূরের নির্জন জায়গা হিসেবে। সুদ্দী একে রাখেন মিহরাবের পুব দিকে; সা'দী পড়েন সরলভাবে, তাদের থেকে পুব দিকে; বাগভী রাখেন ঘরের ভেতরেই, যে পাশটা সূর্যোদয়ের দিকে ফেরানো। শব্দটা একটা দিক ঠিক করে, ঠিকানা নয়।"
          },
          {
            "en": "Al-Qurtubi pauses on the word itself. Ash-sharq, with the ra at rest, is the place where the sun rises; ash-sharaq, with the ra in motion, is the sun. He notes that the spot was singled out as the eastern spot, and reads the choice of east as carrying more than a bearing on a compass. That reading, which al-Qurtubi credits to at-Tabari, opens onto a question the next lines take up: why the east at all, and not any other quarter.",
            "bn": "কুরতুবী থামেন শব্দটার ওপরই। 'শারক', রা সাকিন দিয়ে, মানে যেখানে সূর্য ওঠে; 'শারাক', রা-তে যবর দিয়ে, মানে খোদ সূর্য। তিনি বলেন, জায়গাটাকে আলাদা করে পুবের জায়গা বলা হয়েছে, আর পুব বেছে নেওয়ার মধ্যে তিনি কম্পাসের নিছক দিকের চেয়ে বেশি কিছু দেখেন। এই ব্যাখ্যার কৃতিত্ব কুরতুবী দেন তাবারীকে। আর এখান থেকেই পরের প্রশ্নটা ওঠে: পুবই কেন, অন্য কোনো দিক নয় কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Why the East",
          "bn": "পুবের দিক কেন"
        },
        "p": [
          {
            "en": "The commentators explain the eastward choice. At-Tabari passes on that she came to a place toward the sunrise because, among her people, what lay to the east was better than what lay to the west, and the same esteem was held among the Arabs. Al-Qurtubi carries the point and credits it to at-Tabari: the spot was named eastern because they magnified the direction of the east and the quarter from which the lights rise, holding the eastern side of everything to be the more excellent.",
            "bn": "পুব কেন, তাফসীরকারেরা তার ব্যাখ্যা দেন। তাবারী জানান, তিনি সূর্যোদয়ের দিকের এক জায়গায় গিয়েছিলেন, কারণ তাঁর সম্প্রদায়ের কাছে পশ্চিমের চেয়ে পুব দিক ছিল উত্তম; আরবদের মধ্যেও পুবের একই কদর ছিল। কুরতুবীও কথাটা আনেন, আর তাবারীর নামেই আনেন: জায়গাটাকে পুবের বলা হয়েছে, কারণ তারা পুব দিককে, যেদিক থেকে আলো ওঠে সেদিককে, বড় করে দেখত; যেকোনো জিনিসের পুব পাশটাকেই বেশি মর্যাদার মনে করত।"
          },
          {
            "en": "Ibn Abbas draws a striking conclusion from the verse. He said, as at-Tabari, Ibn Kathir, al-Qurtubi and Ma'arif al-Qur'an all report, that he was the most knowing of people as to why the Christians took the east for their direction of prayer: it was because of this verse, for they took the birthplace of Isa as their qibla. Al-Qurtubi adds their own saying — that had any part of the earth been better than the east, Maryam would have laid Isa there.",
            "bn": "আয়াত থেকে ইবন আব্বাস এক চমকপ্রদ সিদ্ধান্ত টানেন। তাবারী, ইবন কাসীর, কুরতুবী আর মাআরিফুল কুরআন সবাই তাঁর কথাটা বর্ণনা করেছেন: খ্রিস্টানরা কেন পুবকে নিজেদের সালাতের দিক বানাল, তা মানুষের মধ্যে তিনিই সবচেয়ে ভালো জানেন। কারণ এই আয়াতই; তারা ঈসা (আঃ)-এর জন্মস্থানকে কিবলা বানিয়েছে। কুরতুবী তাদের নিজেদের একটা কথাও যোগ করেন: জমিনের কোনো অংশ যদি পুবের চেয়ে ভালো হতো, মারইয়াম সেখানেই ঈসা (আঃ)-কে প্রসব করতেন।"
          },
          {
            "en": "A second report from Ibn Abbas points the same way. Carried by at-Tabari and Ibn Kathir, it says the People of the Book had been commanded to pray toward the House and to make its pilgrimage, and nothing turned them away but their reading of this verse, so they prayed toward the sunrise. Al-Baghawi traces the Christians' eastward prayer to al-Hasan. The commentaries agree on the fact and part over the exact chain, and none of it disturbs the verse's plain sense: a chosen woman withdrew eastward.",
            "bn": "ইবন আব্বাসের দ্বিতীয় একটি বর্ণনাও একই দিকে ইঙ্গিত করে। তাবারী আর ইবন কাসীরের বরাতে আসে, আহলে কিতাবকে হুকুম দেওয়া হয়েছিল বায়তুল্লাহর দিকে সালাত পড়তে আর তার হজ করতে; কেবল এই আয়াতের পাঠই তাদের সেখান থেকে ফিরিয়ে দিল, তাই তারা সূর্যোদয়ের দিকে সালাত পড়ল। বাগভী খ্রিস্টানদের পুবমুখী সালাতের কথাটা আনেন হাসানের বরাতে। ঘটনাটায় তাফসীরগুলো একমত, আলাদা শুধু সনদের খুঁটিনাটিতে। আর এর কিছুই আয়াতের সরল অর্থকে টলায় না: আল্লাহর মনোনীতা এক নারী পুব দিকে সরে গিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Reports Rest On",
          "bn": "বর্ণনাগুলোর ভিত্তি কোথায়"
        },
        "p": [
          {
            "en": "Every reading here rests on the early authorities. The explanations come from the Companions and the Successors — Ibn Abbas, Qatadah, as-Suddi, Nawf al-Bikali and Muhammad ibn Ishaq — carried in the commentaries of at-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi and as-Sa'di. None of these commentaries attaches a sound Prophetic report to this verse's account of her withdrawal. So the reports are given as what they are, the words of those early authorities, and nothing is added beyond what the sources hold.",
            "bn": "এখানকার প্রতিটি ব্যাখ্যা দাঁড়িয়ে আছে পূর্বসূরি আলেমদের কথার ওপর। ব্যাখ্যাগুলো এসেছে সাহাবা আর তাবিয়ীদের কাছ থেকে: ইবন আব্বাস, কাতাদা, সুদ্দী, নওফ আল-বিকালি আর মুহাম্মদ ইবন ইসহাক। তাঁদের কথা পাওয়া যায় তাবারী, ইবন কাসীর, কুরতুবী, বাগভী আর সা'দীর তাফসীরে। এই তাফসীরগুলোর কোনোটিই তাঁর সরে যাওয়ার এই বর্ণনার সঙ্গে কোনো সহীহ নববী হাদিস জোড়ে না। তাই আমরা বর্ণনাগুলো যেমন আছে তেমনই দিলাম, সেই পূর্বসূরিদের কথা হিসেবে; সূত্রে যা আছে, তার বাইরে কিছু যোগ করিনি।"
          },
          {
            "en": "Al-Qurtubi does record a genuine disagreement over her rank. Some, he says, held Maryam to be a prophetess; others held her not a prophetess but a woman of the highest truth and favour, among the purest of her people. He marks the first position as the more apparent and refers the full treatment back to Surah Al Imran. The difference is kept here as a difference, both sides named and no verdict pressed, for her honour stands whole on either reading.",
            "bn": "তবে তাঁর মর্যাদা নিয়ে একটি সত্যিকারের মতভেদ কুরতুবী লিখে রেখেছেন। তিনি বলেন, কেউ কেউ মারইয়ামকে নবী মনে করেছেন; আবার কেউ বলেছেন, তিনি নবী নন, বরং সত্যনিষ্ঠা ও আল্লাহর অনুগ্রহে সর্বোচ্চ স্তরের এক নারী, নিজের সম্প্রদায়ের সবচেয়ে পবিত্রদের একজন। কুরতুবী প্রথম মতটিকে বেশি স্পষ্ট বলেন, আর পূর্ণ আলোচনার জন্য পাঠককে ফিরিয়ে দেন সূরা আলে ইমরানে। আমরাও মতভেদটাকে মতভেদ হিসেবেই রাখলাম: দুই পক্ষের কথাই রইল, কোনো রায় চাপাইনি। কারণ যে মতই ধরা হোক, তাঁর সম্মান পুরোপুরি অটুট।"
          }
        ]
      },
      {
        "h": {
          "en": "Withdrawing Toward Your Lord",
          "bn": "রবের দিকে সরে আসা"
        },
        "p": [
          {
            "en": "The verse hands us a picture before it hands us an event. A woman deliberately steps away from her people toward the east, and the Book lingers on the leaving itself. Whether she withdrew to purify herself, as as-Suddi held, or to worship, as al-Qurtubi preferred, the shape is the same: a turning aside from the crowd to be alone with her Lord. What the reader meets here is a settled habit of drawing apart for God, not a stray moment in a story.",
            "bn": "আয়াত আমাদের হাতে ঘটনা তুলে দেওয়ার আগে তুলে দেয় একটা ছবি। এক নারী ইচ্ছা করে নিজের লোকজন ছেড়ে পুব দিকে সরে যান, আর কিতাব থেমে থাকে সেই সরে যাওয়াটার ওপরই। তিনি পবিত্র হতে সরেছিলেন, যেমন সুদ্দী বলেন, নাকি ইবাদত করতে, যেমন কুরতুবী পছন্দ করেন, ছবিটা একই: ভিড় ছেড়ে সরে এসে রবের সঙ্গে একা হওয়া। পাঠক এখানে কাহিনির কোনো এলোমেলো মুহূর্ত দেখেন না; দেখেন আল্লাহর জন্য আলাদা হওয়ার এক স্থির অভ্যাস।"
          },
          {
            "en": "As-Sa'di found her lasting reward in exactly this — that she is named in the Book Muslims recite across the east and the west. A life spent in quiet worship, unseen by any crowd, was written down where no hand could erase it. What is done in seclusion for Allah is not lost to the eye of the world; it is the very thing He chose to keep. The reader is left to weigh how much of his own worship could bear to go unwitnessed.",
            "bn": "সা'দী তাঁর চিরস্থায়ী প্রতিদান খুঁজে পান ঠিক এখানেই: তাঁর নাম এসেছে সেই কিতাবে, যা মুসলিমরা পুবে-পশ্চিমে তিলাওয়াত করে। নিরিবিলি ইবাদতে কাটানো এক জীবন, কোনো ভিড়ের চোখে যা পড়েনি, লেখা হয়ে গেছে এমন জায়গায়, যেখান থেকে কোনো হাত তা মুছতে পারবে না। আল্লাহর জন্য নিরিবিলিতে যা করা হয়, তা দুনিয়ার চোখ থেকে হারিয়ে যায় না; বরং ঠিক সেটাই তিনি রেখে দিতে বেছে নিয়েছেন। পাঠকের জন্য রয়ে যায় একটা প্রশ্ন: নিজের ইবাদতের কতটুকু কারও চোখে না পড়েও টিকে থাকতে পারবে?"
          }
        ]
      }
    ]
  },
  "19:17": {
    "sections": [
      {
        "h": {
          "en": "Three Clauses, One Particle",
          "bn": "তিন বাক্যাংশ, এক অব্যয়"
        },
        "p": [
          {
            "en": "Fa-ttakhadhat min dunihim hijaban, fa-arsalna ilayha ruhana, fa-tamaththala laha basharan sawiyya: then she took, apart from them, a screen; then We sent to her Our spirit; then he took for her the likeness of a man, well formed. The verse is eleven Arabic words, and each of its three clauses opens with the same particle, fa, so that one movement follows straight on from the last. She withdraws behind the screen, the sending comes, and the one sent appears to her in a shape she can look upon.",
            "bn": "ফাত্তাখাযাত মিন দূনিহিম হিজাবা, ফাআরসালনা ইলাইহা রূহানা, ফাতামাসসালা লাহা বাশারান সাওইয়্যা: তারপর সে তাদের থেকে আড়াল করে একটা পর্দা নিল; তারপর আমি তার কাছে পাঠালাম আমার রূহকে; তারপর সে তার সামনে এক সুগঠিত মানুষের রূপ ধরল। আরবিতে আয়াতটি ১১ শব্দের। তিনটি বাক্যাংশের প্রতিটি শুরু হয়েছে একই অব্যয় 'ফা' দিয়ে, তাই একটার পরপরই আসে আরেকটা। তিনি পর্দার আড়ালে সরে যান, প্রেরণ আসে, আর প্রেরিত জন তাঁর সামনে দেখা দেন এমন রূপে, যার দিকে চোখ তুলে তাকানো যায়।"
          },
          {
            "en": "The verse picks up where 19:16 left her, gone from her family to a place toward the east. The reasons given for that withdrawal, and the reports about the east, are set out there and are not repeated here. What this verse adds is the screen, the angel sent, and the form he took. The next verse, 19:18, gives her words of refuge, and 19:19 gives his answer. This article stays with the eleven words in between, and with what the commentators read for this verse say about each of its clauses.",
            "bn": "১৯:১৬ আয়াত তাঁকে যেখানে রেখে গেছে, এ আয়াত সেখান থেকেই শুরু: পরিবার ছেড়ে তিনি পূর্ব দিকের এক জায়গায় চলে গেছেন। কেন সরে গেলেন আর পূর্ব দিক নিয়ে কী কী বর্ণনা আছে, সে আলোচনা ওই আয়াতেই হয়েছে, এখানে আর ফিরিয়ে আনা হচ্ছে না। এ আয়াতে নতুন যা আসে তা হলো পর্দা, প্রেরিত জন, আর তাঁর ধারণ করা রূপ। পরের আয়াত ১৯:১৮-এ আছে তাঁর আশ্রয় চাওয়ার কথা, আর ১৯:১৯-এ ফেরেশতার জবাব। এ লেখা থাকবে মাঝখানের এই ১১টি শব্দে, আর এ আয়াতের জন্য পড়া তাফসীরগুলো প্রতিটি বাক্যাংশ নিয়ে কী বলে, তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Screened Even From Her Family",
          "bn": "আপনজনদের থেকেও আড়াল"
        },
        "p": [
          {
            "en": "At-Tabari explains the first clause plainly: apart from her family she took a covering that screened her from them and from people. The Muyassar repeats that wording almost exactly, and Ibn Kathir puts it as two verbs: she hid herself from them and concealed herself. As-Sa'di calls the hijab a covering and a barrier. Al-Baghawi glosses the verb itself as fa-darabat, she set it up, and gives Ibn 'Abbas's reading that the hijab was a curtain, a sitr.",
            "bn": "প্রথম বাক্যাংশের ব্যাখ্যা তাবারী দেন সোজা কথায়: পরিবারের লোকদের থেকে আলাদা হয়ে তিনি একটা আবরণ নিলেন, যা তাঁকে তাদের থেকে আর অন্য মানুষের থেকে ঢেকে রাখে। মুয়াসসার প্রায় হুবহু একই কথা বলে। ইবন কাসীর বলেন দুই ক্রিয়ায়: তিনি তাদের থেকে নিজেকে লুকালেন, আড়াল করলেন। সা'দীর ভাষায় হিজাব মানে আবরণ ও প্রতিবন্ধক। বাগাভী খোদ ক্রিয়াটির অর্থ করেন 'ফাদারাবাত' দিয়ে, অর্থাৎ তিনি তা খাটিয়ে নিলেন। সঙ্গে আনেন ইবন আব্বাস (রাঃ)-এর মত: হিজাব ছিল একটা পর্দা, একটা 'সিতর'।"
          },
          {
            "en": "What the screen actually was, the verse does not say, and the reports differ. As-Suddi, in at-Tabari, says it was made of walls; al-Baghawi notes a view, introduced with it is said, that she sat behind a wall, and Muqatil's view that it was behind a mountain. At-Tabari also relays from Ibn 'Abbas that she came to a place lying toward the east, and that Allah shaded her with the sun and made it a screen for her. He gives a chained report of this under the words of 19:16: a place where the sun screened her so that none of them could see her.",
            "bn": "পর্দাটা আসলে কী ছিল, আয়াত তা বলে না, আর বর্ণনাগুলোও এক নয়। তাবারীতে সুদ্দী বলেন, তা ছিল দেয়াল। বাগাভী 'বলা হয়' দিয়ে একটি মত আনেন যে তিনি একটা দেয়ালের পেছনে বসেছিলেন, আর মুকাতিলের মত আনেন যে তা ছিল এক পাহাড়ের আড়ালে। তাবারী ইবন আব্বাস (রাঃ) থেকেও বর্ণনা করেন: তিনি পূর্বমুখী এক জায়গায় পৌঁছান, আর আল্লাহ সূর্য দিয়ে তাঁকে ছায়া দেন, সূর্যকেই তাঁর জন্য পর্দা বানিয়ে দেন। এ কথার একটি সনদসহ বর্ণনা তিনি দেন ১৯:১৬ আয়াতের শব্দের অধীনে: এমন জায়গা, যেখানে সূর্য তাঁকে এমনভাবে আড়াল করে রেখেছিল যে তাদের কেউ তাঁকে দেখতে পায়নি।"
          },
          {
            "en": "The commentators read here do not rank these accounts against one another; they set them side by side under the one general sense, a covering that hid her. The pronoun in min dunihim, from them, reaches back to her family in the verse before, and at-Tabari and the Muyassar both spell it out as her family. As-Sa'di draws the weight of it out in his next lines: she had screened herself from the people dearest to her. The verse, then, is not about hiding from strangers alone.",
            "bn": "এখানে পড়া তাফসীরকারেরা এসব বর্ণনার কোনোটাকে অন্যটার উপরে রাখেন না। একটাই সাধারণ অর্থের নিচে সবগুলো পাশাপাশি রাখেন: এমন এক আবরণ, যা তাঁকে ঢেকে রেখেছিল। 'মিন দূনিহিম', তাদের থেকে, এই সর্বনাম ফিরে যায় আগের আয়াতের পরিবারের দিকে। তাবারী আর মুয়াসসার দুজনেই খুলে বলেন যে এরা তাঁর পরিবারের লোক। কথাটার ভার সা'দী তুলে ধরেন তাঁর পরের বাক্যে: যারা তাঁর সবচেয়ে আপন, তাদের থেকেই তিনি নিজেকে আড়াল করেছিলেন। তাই আয়াতটা শুধু অচেনা মানুষ থেকে লুকানোর কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Apart for Devotion",
          "bn": "ইবাদতের জন্য আলাদা হওয়া"
        },
        "p": [
          {
            "en": "Why take a screen at all? As-Sa'di answers from the purpose of the whole withdrawal. The distance she put between herself and them, and the screen she took, were so that she might keep apart and be alone in the worship of her Lord, standing devoutly before Him in sincerity, humility and lowliness. He calls this her obedience to what the angels told her in 3:42 and 3:43, where she is told that Allah has chosen and purified her, and is bidden to be devout to her Lord.",
            "bn": "পর্দা নেওয়ারই বা কী দরকার ছিল? সা'দী জবাব দেন পুরো সরে যাওয়ার উদ্দেশ্য থেকে। পরিবারের সঙ্গে যে দূরত্ব তিনি তৈরি করলেন আর যে পর্দা টানলেন, তা এ জন্য যে তিনি আলাদা থাকবেন, একান্তে রবের ইবাদত করবেন। ইখলাস, বিনয় আর আল্লাহর সামনে নিজেকে ছোট করে রাখার অবস্থায় তাঁর সামনে একাগ্র হয়ে দাঁড়াবেন। সা'দী বলেন, এ ছিল ৩:৪২ ও ৩:৪৩ আয়াতে ফেরেশতাদের কথার আনুগত্য। সেখানে তাঁকে জানানো হয় যে আল্লাহ তাঁকে বেছে নিয়েছেন, পবিত্র করেছেন, আর আদেশ দেওয়া হয় রবের প্রতি একাগ্র থাকতে।"
          },
          {
            "en": "Other early reports tie the screen to her purification. As-Suddi, in at-Tabari, says that when she had become pure after her menses, there was suddenly a man with her; 'Ikrima, in al-Baghawi, says she would leave the place of worship during her menses and return once pure, and that the angel came to her as she was bathing. These are early reports, set out more fully at 19:16, and they are left here as reports. On either account the screen guards her privacy, and her honour stands untouched.",
            "bn": "আরও কিছু প্রাচীন বর্ণনা পর্দাকে তাঁর পবিত্রতা অর্জনের সঙ্গে যুক্ত করে। তাবারীতে সুদ্দী বলেন, হায়েয থেকে পবিত্র হওয়ার পর হঠাৎ দেখা গেল তাঁর সঙ্গে একজন পুরুষ। বাগাভীতে ইকরিমা বলেন, হায়েযের সময় তিনি ইবাদতের জায়গা ছেড়ে যেতেন, পবিত্র হয়ে ফিরে আসতেন, আর তিনি যখন গোসল করছিলেন তখন ফেরেশতা এলেন। এগুলো প্রথম যুগের বর্ণনা। ১৯:১৬ আয়াতে এগুলো আরও বিস্তারিত আছে, এখানে বর্ণনা হিসেবেই রেখে দেওয়া হলো। যে বর্ণনাই ধরা হোক, পর্দা তাঁর আড়াল রক্ষা করে, আর তাঁর সম্মান থাকে পুরোপুরি অক্ষুণ্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Spirit Who Was Sent",
          "bn": "যে রূহকে পাঠানো হলো"
        },
        "p": [
          {
            "en": "Fa-arsalna ilayha ruhana: then We sent to her Our spirit. Ibn Kathir names those who said the spirit here is Jibril (AS): Mujahid, ad-Dahhak, Qatada, Ibn Jurayj, Wahb ibn Munabbih and as-Suddi. He adds that this is the apparent sense of the Qur'an, and cites 26:193 and 26:194, where the trustworthy spirit brings the revelation down upon the Prophet's heart. At-Tabari gives the same identification, We sent Jibril to her once she had withdrawn and taken her screen, and says the people of interpretation said likewise.",
            "bn": "ফাআরসালনা ইলাইহা রূহানা: তারপর আমি তার কাছে পাঠালাম আমার রূহকে। কারা বলেছেন যে এখানে রূহ মানে জিবরীল (আঃ), ইবন কাসীর তাঁদের নাম দেন: মুজাহিদ, দাহহাক, কাতাদা, ইবন জুরাইজ, ওয়াহব ইবন মুনাব্বিহ আর সুদ্দী। তিনি যোগ করেন, কুরআনের বাহ্যিক অর্থও এটাই। প্রমাণ হিসেবে আনেন ২৬:১৯৩ ও ২৬:১৯৪ আয়াত, যেখানে বিশ্বস্ত রূহ ওহী নিয়ে নামেন নবীর হৃদয়ে। তাবারীও একই কথা বলেন: তিনি যখন সরে গেলেন আর পর্দা নিলেন, তখন আমি তাঁর কাছে জিবরীলকে পাঠালাম। তাঁর ভাষায়, তাফসীরের লোকেরাও এমনই বলেছেন।"
          },
          {
            "en": "At-Tabari then lets the early authorities speak. Qatada says: He sent Jibril to her, as has been mentioned to us. Wahb ibn Munabbih, by a chain, says she found Jibril with her, whom Allah had made to resemble a well-formed man; in another, that Allah sent Jibril to Maryam and he took for her the likeness of a well-formed man. The Muyassar names him the angel Jibril, and as-Sa'di says simply that he is Jibril. Al-Qurtubi notes that the spirit is joined to Allah as a mark of distinction and honour.",
            "bn": "এরপর তাবারী প্রাচীন আলেমদের কথা তুলে আনেন। কাতাদা বলেন: আমাদের কাছে যেমন বলা হয়েছে, তিনি তাঁর কাছে জিবরীলকে পাঠালেন। এক সনদে ওয়াহব ইবন মুনাব্বিহ বলেন, তিনি দেখলেন জিবরীল তাঁর কাছে, আল্লাহ যাঁকে এক সুগঠিত মানুষের মতো করে দিয়েছিলেন। আরেক সনদে তাঁর কথা: আল্লাহ জিবরীলকে মারইয়ামের কাছে পাঠালেন, আর তিনি তাঁর সামনে এক সুগঠিত মানুষের রূপ ধরলেন। মুয়াসসার তাঁকে বলে ফেরেশতা জিবরীল, আর সা'দী সরাসরি বলেন, তিনি জিবরীল। কুরতুবী উল্লেখ করেন, রূহকে আল্লাহর সঙ্গে যুক্ত করা হয়েছে বিশেষত্ব আর সম্মান বোঝাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Another Reading, Ranked Lower",
          "bn": "আরেক মত, নিচের স্তরে"
        },
        "p": [
          {
            "en": "A second reading takes ruhana to mean the spirit of 'Isa (AS) himself. Al-Qurtubi reports it, introduced with it is said: Allah created spirits before bodies, and set this spirit in the body of 'Isa that He created in her womb. Al-Baghawi reports it in the same way, that it was 'Isa who came in the form of a man, and she conceived him. Ma'arif al-Qur'an says some hold this view, and puts it as Allah placing before Maryam the likeness of the son who was to be born to her.",
            "bn": "দ্বিতীয় একটি মত অনুযায়ী 'রূহানা' মানে স্বয়ং ঈসা (আঃ)-এর রূহ। কুরতুবী 'বলা হয়' দিয়ে মতটি আনেন: আল্লাহ দেহের আগে রূহ সৃষ্টি করেছেন, আর এ রূহকে বসিয়ে দিয়েছেন ঈসার সেই দেহে, যা তিনি তাঁর গর্ভে সৃষ্টি করেন। বাগাভীও একইভাবে আনেন: ঈসাই এসেছিলেন মানুষের রূপে, আর তিনি তাঁকেই গর্ভে ধারণ করেন। মাআরিফুল কুরআন বলে, কেউ কেউ এ মত রাখেন। সেখানে এর ব্যাখ্যা: যে পুত্র জন্ম নেবেন, আল্লাহ মারইয়ামের সামনে তাঁরই প্রতিরূপ উপস্থিত করেছিলেন।"
          },
          {
            "en": "Each of the three who report it ranks it below the first. Al-Qurtubi says the apparent meaning is that the spirit is Jibril, and gives his reason from the verse itself: fa-tamaththala, he took a form, which is said of the angel. Al-Baghawi says plainly that the first view is sounder. Ma'arif al-Qur'an says the majority of scholars hold it to be Jibril, and that this is the more fitting view, confirmed by the statement that follows. Two of them, then, settle the question from the very next clause of the same verse.",
            "bn": "যে তিনজন এ মত উল্লেখ করেন, তিনজনই একে প্রথম মতের নিচে রাখেন। কুরতুবী বলেন, বাহ্যিক অর্থ হলো রূহ মানে জিবরীল। কারণটা তিনি দেখান আয়াত থেকেই: 'ফাতামাসসালা', সে রূপ ধরল, আর এ কথা ফেরেশতার বেলায় বলা। বাগাভী সোজাসুজি বলেন, প্রথম মতটিই অধিক সঠিক। মাআরিফুল কুরআন বলে, অধিকাংশ আলেমের মতে এ হলো জিবরীল, আর এ মতটিই বেশি যুক্তিযুক্ত। পরের কথাটাই একে সমর্থন করে। অর্থাৎ তাঁদের দুজন প্রশ্নটার মীমাংসা করেন একই আয়াতের ঠিক পরের বাক্যাংশ দিয়ে।"
          },
          {
            "en": "Ibn Kathir records a report from Ubayy ibn Ka'b, through Abu Ja'far ar-Razi from ar-Rabi' ibn Anas from Abu l-'Aliya, that makes the figure who appeared to her the spirit of 'Isa. He judges it utterly strange and objectionable, as though it came from the Israelite reports, so it is mentioned here only with his verdict and nothing is built on it. None of the commentaries read for this verse attaches a hadith of the Prophet ﷺ to it; what they carry are the words of early authorities and their own reasoning.",
            "bn": "ইবন কাসীর উবাই ইবন কা'ব (রাঃ) থেকে একটি বর্ণনা উল্লেখ করেন, যা এসেছে আবু জা'ফর রাযী থেকে, তিনি রাবী' ইবন আনাস থেকে, তিনি আবুল আলিয়া থেকে। এতে যিনি তাঁর সামনে দেখা দিয়েছিলেন, তাঁকে ঈসার রূহ বলা হয়েছে। ইবন কাসীর একে চরম অদ্ভুত ও আপত্তিকর বলেন, যেন তা ইসরাঈলী বর্ণনা থেকে এসেছে। তাই এখানে কেবল তাঁর রায়সহ এর উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হচ্ছে না। এ আয়াতের জন্য পড়া কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস এ আয়াতের সঙ্গে যুক্ত করে না। সেখানে যা আছে তা প্রথম যুগের আলেমদের কথা আর তাফসীরকারদের নিজস্ব যুক্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Man Balanced in Build",
          "bn": "সুষম গড়নের এক মানুষ"
        },
        "p": [
          {
            "en": "Fa-tamaththala laha basharan sawiyya. At-Tabari glosses the verb as tashabbaha: he took on a resemblance for her, in the form of a human being of even build, that is, a man of the sons of Adam, balanced in his make. Ibn Kathir says he came in the form of a complete and perfect human being; the Muyassar, a human of complete build. As-Sa'di fills it out most: complete among men, in a beautiful form and a fair appearance, with no flaw in him and nothing lacking.",
            "bn": "ফাতামাসসালা লাহা বাশারান সাওইয়্যা। তাবারী ক্রিয়াটির অর্থ করেন 'তাশাব্বাহা' দিয়ে: তিনি তাঁর সামনে সাদৃশ্য ধারণ করলেন, সুষম গড়নের এক মানুষের রূপে, অর্থাৎ আদমসন্তানদের মধ্যে এমন এক পুরুষ, যাঁর গঠন ভারসাম্যপূর্ণ। ইবন কাসীর বলেন, তিনি এলেন পূর্ণাঙ্গ ও নিখুঁত এক মানুষের আকৃতিতে। মুয়াসসারের ভাষায়, পূর্ণ গঠনের এক মানুষ। সবচেয়ে বিস্তারিত বলেন সা'দী: পুরুষদের মধ্যে পূর্ণাঙ্গ, সুন্দর অবয়ব আর সুন্দর চেহারার, যাঁর মধ্যে কোনো খুঁত নেই, কোনো ঘাটতি নেই।"
          },
          {
            "en": "Al-Qurtubi adds a note of grammar. Basharan, a man, stands either as a specification of the form taken or as a circumstantial accusative, and sawiyy means even in his make. The wording keeps the angel's nature and the form apart: he took a likeness, as at-Tabari puts it, and al-Qurtubi speaks of the angel taking a form. Al-Baghawi relays from 'Ikrima a description of the young man's looks; it is 'Ikrima's own report, and the other commentators read here go no further than the Qur'an's own word, well formed.",
            "bn": "কুরতুবী ব্যাকরণের একটি কথা যোগ করেন। 'বাশারান', মানুষ, শব্দটি হয় ধারণ করা রূপের ব্যাখ্যা, নয়তো অবস্থাবাচক পদ। আর 'সাওইয়্যুন' মানে গঠনে সুষম। শব্দচয়নে ফেরেশতার আসল সত্তা আর তাঁর ধারণ করা রূপ আলাদা থাকে। তাবারীর ভাষায় তিনি সাদৃশ্য ধারণ করেছিলেন, আর কুরতুবী বলেন ফেরেশতার রূপ ধরার কথা। বাগাভী ইকরিমা থেকে সেই যুবকের চেহারার একটি বিবরণ আনেন। তা কেবল ইকরিমার নিজের বর্ণনা। এখানে পড়া অন্য তাফসীরকারেরা কুরআনের নিজের শব্দ 'সুগঠিত'-এর বাইরে যান না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Form She Could Bear",
          "bn": "যে রূপ তিনি সইতে পারতেন"
        },
        "p": [
          {
            "en": "Why a human form at all? Al-Qurtubi answers in one clause: because she could not have borne Jibril, or looked at him, in his own form. As-Sa'di gives the same reason, that she could not bear to see him as he truly is. Ma'arif al-Qur'an widens it into a general statement: it is not given to a human being to see an angel in its real form without being overwhelmed by fright. Jibril came to Maryam as a man, it says, so as not to frighten her.",
            "bn": "মানুষের রূপই বা কেন? কুরতুবী এক বাক্যে জবাব দেন: কারণ জিবরীলকে তাঁর নিজের রূপে সহ্য করা, বা তাঁর দিকে তাকানো, তাঁর পক্ষে সম্ভব ছিল না। সা'দীও একই কারণ বলেন: জিবরীল আসলে যেমন, সেভাবে তাঁকে দেখা তিনি সইতে পারতেন না। মাআরিফুল কুরআন কথাটাকে আরও সাধারণ করে বলে, ফেরেশতাকে তার আসল রূপে দেখার সাধ্য মানুষের নেই। দেখলে ভয়ে সে অভিভূত হয়ে পড়বে। তাই জিবরীল মারইয়ামের কাছে এসেছিলেন মানুষের রূপে, যাতে তিনি ভয় না পান।"
          },
          {
            "en": "Ma'arif al-Qur'an points, for that general statement, to what happened to the Prophet ﷺ in the cave of Hira' at his first meeting with Jibril, and again later on. It names no collection or number there, and none is added here. The commentators' point stands on its own: the shape in which the angel came was chosen with her in view. The verse's own word for it, laha, to her, keeps her at the centre of the scene even as the angel arrives.",
            "bn": "এ সাধারণ কথার পক্ষে মাআরিফুল কুরআন ইঙ্গিত করে হেরা গুহায় জিবরীলের সঙ্গে প্রথম সাক্ষাতে, এবং পরেও, নবী ﷺ-এর যে অবস্থা হয়েছিল তার দিকে। সেখানে কোনো হাদীসগ্রন্থের নাম বা নম্বর দেওয়া নেই, এখানেও যোগ করা হচ্ছে না। তাফসীরকারদের মূল কথাটা নিজেই দাঁড়িয়ে থাকে: ফেরেশতা যে রূপে এলেন, তা বেছে নেওয়া হয়েছিল তাঁর কথা মাথায় রেখে। আয়াতের নিজের শব্দ 'লাহা', তার সামনে, ফেরেশতার আগমনের মুহূর্তেও দৃশ্যের কেন্দ্রে রাখে তাঁকেই।"
          },
          {
            "en": "Yet the form that spared her a fear brought another. Al-Qurtubi says that when she saw a man of handsome form who had broken through the screen to reach her, she thought he meant her harm. As-Sa'di draws the scene out: she was apart from her family, alone, away from people, screened even from those dearest to her, and seeing him so, she feared a man had come at her with ill intent. So she held fast to her Lord and sought refuge, which is where 19:18 takes up her words.",
            "bn": "তবু যে রূপ তাঁকে এক ভয় থেকে বাঁচাল, সেটাই আনল আরেক ভয়। কুরতুবী বলেন, সুদর্শন এক পুরুষকে যখন তিনি দেখলেন, যে পর্দা ভেদ করে তাঁর কাছে পৌঁছে গেছে, তখন ভাবলেন লোকটা তাঁর ক্ষতি করতে চায়। সা'দী দৃশ্যটা আরও খুলে বলেন। তিনি পরিবার থেকে আলাদা, একা, মানুষ থেকে দূরে, এমনকি সবচেয়ে আপনজনদের থেকেও আড়ালে। এ অবস্থায় তাঁকে দেখে তিনি ভয় পেলেন যে কোনো পুরুষ খারাপ মতলবে তাঁর দিকে এগিয়ে এসেছে। তাই তিনি রবকে আঁকড়ে ধরলেন, আশ্রয় চাইলেন। তাঁর সেই কথাই শুরু হয় ১৯:১৮ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise, Not a Ruling",
          "bn": "প্রশংসা, বিধান নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. Maryam is a woman of the highest honour in the Qur'an, praised again in 66:12 and given the good news in 3:45. The verse describes what she did: she drew apart to be alone with her Lord, and it praises that. It narrates; it sets no rule for women, gives no one licence to confine a woman or to judge a woman who lives otherwise, and invites no guessing about the angel's appearance beyond what the commentators relay. Nor is it a ground for quarrelling with anyone over her son.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআনে মারইয়াম সর্বোচ্চ সম্মানের এক নারী। ৬৬:১২ আয়াতে আবারও তাঁর প্রশংসা আছে, আর ৩:৪৫ আয়াতে তাঁকে সুসংবাদ দেওয়া হয়েছে। এ আয়াত বলে তিনি কী করেছিলেন: রবের সঙ্গে একান্তে থাকতে তিনি সরে গিয়েছিলেন, আর আয়াত সে কাজের প্রশংসা করে। এটা ঘটনার বর্ণনা, নারীদের জন্য কোনো বিধান নয়। কোনো নারীকে আটকে রাখার, বা যে অন্যভাবে জীবন কাটায় তাকে বিচার করার অনুমতি এখানে কারও নেই। তাফসীরকারেরা যা বর্ণনা করেছেন, তার বাইরে ফেরেশতার চেহারা নিয়ে অনুমানেরও জায়গা নেই। তাঁর পুত্রকে নিয়ে কারও সঙ্গে ঝগড়ারও ভিত্তি এ আয়াত নয়।"
          },
          {
            "en": "What a reader can carry away is simpler. She set a screen between herself and even the people she loved most, for the sake of her worship. The verse places the sending straight after the screen with a single fa; the commentators read here do not say that one caused the other, and neither does this article. They do say the form was chosen so that she could bear it, and that her fear, when it came, sent her to her Lord. A believer may keep a hidden hour for Allah, and run to Him when it is broken.",
            "bn": "পাঠকের জন্য শিক্ষাটা আরও সহজ। ইবাদতের জন্য তিনি নিজের আর সবচেয়ে প্রিয় মানুষগুলোর মাঝেও পর্দা টেনে দিয়েছিলেন। আয়াত একটিমাত্র 'ফা' দিয়ে পর্দার ঠিক পরেই প্রেরণের কথা আনে। তবে এখানে পড়া তাফসীরকারেরা বলেন না যে একটা অন্যটার কারণ, এ লেখাও তা বলছে না। তাঁরা এটুকু বলেন যে রূপটা বেছে নেওয়া হয়েছিল যাতে তিনি সইতে পারেন, আর ভয় যখন এল, সেই ভয় তাঁকে নিয়ে গেল রবের কাছে। একজন মুমিনও আল্লাহর জন্য একটা গোপন সময় রাখতে পারেন, আর সে সময় ভেঙে গেলে ছুটে যেতে পারেন তাঁরই কাছে।"
          }
        ]
      }
    ]
  },
  "19:19": {
    "sections": [
      {
        "h": {
          "en": "He Names His Sender",
          "bn": "সে জানায় কে পাঠিয়েছে"
        },
        "p": [
          {
            "en": "Qala innama ana rasulu rabbiki: he said, I am only the messenger of your Lord. The figure who had appeared to Maryam in the shape of a well-proportioned man, in 19:17, now speaks, and his answer to her plea in 19:18 is not a defence of himself but a naming of the One who sent him. As-Sa'di reads his words this way: when Jibril saw the alarm and fear in her, he said that his whole task and occupation was to carry out his Lord's message to her. The stranger begins by making himself small.",
            "bn": "কালা ইন্নামা আনা রাসূলু রব্বিকি: সে বলল, আমি তো তোমার রবের বার্তাবাহক মাত্র। যে আগন্তুক ১৯:১৭ আয়াতে পূর্ণাঙ্গ মানুষের রূপে মারইয়ামের সামনে এসেছিল, সে এবার কথা বলে। ১৯:১৮ আয়াতে তাঁর আকুতির জবাবে সে নিজের পক্ষে সাফাই গায় না, বরং জানিয়ে দেয় কে তাকে পাঠিয়েছেন। সাদী তার কথার অর্থ এভাবে ধরেন: জিবরীল তাঁর মধ্যে ভয় ও শঙ্কা দেখে বলল, তার একমাত্র কাজ আর দায়িত্ব হলো তার রবের বার্তা তাঁর কাছে পৌঁছে দেওয়া। আগন্তুক শুরুই করে নিজেকে ছোট করে।"
          },
          {
            "en": "The particle innama does careful work here. It restricts: it says nothing but this. He is not what she fears, not a suitor and not a threat, but a messenger and no more. The abridged Ibn Kathir catches the sense in plain words, that the angel said to her, in order to remove the fear she felt within herself, that he was not what she thought but the messenger of her Lord, meaning Allah had sent him to her. His identity is entirely borrowed. He stands there as an errand, not as a man with wishes of his own.",
            "bn": "ইন্নামা শব্দটি এখানে সূক্ষ্ম কাজ করে। শব্দটি গণ্ডি টেনে দেয়: এ ছাড়া আর কিছু নয়। তিনি যা ভয় পাচ্ছেন, সে তা নয়; বিয়ের প্রস্তাব নিয়ে আসা কেউ নয়, বিপদও নয়। সে কেবল একজন বার্তাবাহক, এর বেশি কিছু নয়। সংক্ষেপিত ইবন কাসীর কথাটা সোজা ভাষায় ধরে: ফেরেশতা তাঁর মনের ভয় দূর করতে বলল, তিনি যা ভাবছেন সে তা নয়, বরং তাঁর রবের বার্তাবাহক, অর্থাৎ আল্লাহ তাকে তাঁর কাছে পাঠিয়েছেন। তার পরিচয়টুকু পুরোপুরি ধার করা। সে সেখানে দাঁড়িয়ে আছে একটা দায়িত্ব হয়ে, নিজের চাওয়া-পাওয়া আছে এমন মানুষ হয়ে নয়।"
          },
          {
            "en": "Read against the verse before it, the reply lands exactly where her fear was. She had not asked who he was; she had sought protection from him. He answers the fear underneath the question. He does not say trust me, or you have nothing to worry about from me as a man. He moves the ground entirely off himself and onto his Sender, so that whatever comes next will arrive as your Lord's word and not as a stranger's proposal. Everything that follows in the verse rests on this opening: he is a carrier, and the message is not his.",
            "bn": "আগের আয়াতের পাশে রেখে পড়লে জবাবটা ঠিক সেখানেই গিয়ে পড়ে যেখানে তাঁর ভয় ছিল। তিনি জিজ্ঞেস করেননি সে কে, তিনি তার হাত থেকে আশ্রয় চেয়েছিলেন। সে প্রশ্নের তলায় লুকানো ভয়টারই জবাব দেয়। সে বলে না আমাকে বিশ্বাস করো, কিংবা মানুষ হিসেবে আমাকে নিয়ে তোমার ভয়ের কিছু নেই। সে গোটা মনোযোগ নিজের ওপর থেকে সরিয়ে নেয় তার প্রেরকের ওপর, যেন এরপর যা আসবে তা আসে রবের কথা হয়ে, কোনো আগন্তুকের প্রস্তাব হয়ে নয়। আয়াতের বাকি সবকিছু এই শুরুটার ওপরই দাঁড়িয়ে: সে একজন বাহক, আর বার্তাটা তার নিজের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Her Refuge",
          "bn": "আশ্রয় চাওয়ার জবাব"
        },
        "p": [
          {
            "en": "Her words in 19:18 had reached for the Most Merciful: I seek refuge in ar-Rahman from you, if you are God-fearing. She did not fight the stranger; she named her Lord and put herself behind that name. The messenger answers on the same ground she chose. He meets her mention of the Most Merciful by declaring himself the Most Merciful's envoy, as if to say the very Lord she fled to is the Lord who sent him. Her refuge and his errand turn out to have the same address, and the fear she felt has nowhere left to stand.",
            "bn": "১৯:১৮ আয়াতে তাঁর কথা রহমানের দিকে হাত বাড়িয়েছিল: আমি তোমা হতে রহমানের আশ্রয় চাই, যদি তুমি আল্লাহভীরু হও। তিনি আগন্তুকের সঙ্গে লড়াই করেননি, নিজের রবের নাম নিয়ে সেই নামের পেছনে আশ্রয় নিয়েছেন। বার্তাবাহক তাঁরই বেছে নেওয়া জায়গায় দাঁড়িয়ে জবাব দেয়। রহমানের কথা তোলার জবাবে সে নিজেকে রহমানেরই দূত বলে ঘোষণা করে, যেন বলছে, যাঁর কাছে তিনি পালিয়েছেন সেই তো তাকে পাঠিয়েছেন। তাঁর আশ্রয় আর তার দায়িত্ব দুটোরই ঠিকানা মিলে যায়, আর যে ভয় তিনি পেয়েছিলেন তার দাঁড়ানোর জায়গা আর থাকে না।"
          },
          {
            "en": "The abridged Ibn Kathir preserves an added report and marks it clearly as reported, with the words it is said: that when Maryam named ar-Rahman, Jibril fell apart from the human form and returned to his true shape as an angel, and then answered. The wording keeps its distance from certainty, and so should we; the point does not depend on it. What the verse itself makes plain is enough: he came to calm, not to frighten, and he did it by pointing past his own borrowed body to the Lord whose word he had come to carry.",
            "bn": "সংক্ষেপিত ইবন কাসীর একটি বাড়তি বর্ণনা রেখে দেয় এবং 'বলা হয়' কথাটি দিয়ে স্পষ্ট করে দেয় যে এটি বর্ণিত মাত্র: মারইয়াম যখন রহমানের নাম নিলেন, জিবরীল মানুষের রূপ থেকে সরে গিয়ে ফেরেশতার আসল আকৃতিতে ফিরে গেল, তারপর জবাব দিল। শব্দগুলো নিশ্চয়তা থেকে দূরত্ব রাখে, আমাদেরও তা-ই রাখা উচিত, কারণ মূল কথাটা এর ওপর নির্ভর করে না। আয়াত নিজেই যা স্পষ্ট করে দেয় তা-ই যথেষ্ট: সে এসেছে শান্ত করতে, ভয় দেখাতে নয়। আর সে কাজটা করেছে নিজের ধার করা শরীরকে পেরিয়ে সেই রবের দিকে ইশারা করে, যাঁর কথা বইতে সে এসেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways To Read",
          "bn": "দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "The next words carry a famous difference among the reciters, and the commentators lay it out rather than hide it. At-Tabari reports that the general body of reciters of the Hijaz and Iraq, apart from Abu Amr, read li-ahaba laki, that I may give you, taken as the messenger relating his errand. Abu Amr ibn al-Ala read li-yahaba laki, that He may give you, meaning your Lord will give you the boy. Ibn Kathir names the same pair, that Abu Amr read li-yahaba and the others li-ahaba, and adds that both readings have a sound sense and each entails the other.",
            "bn": "পরের শব্দগুলোয় কারীদের মধ্যে একটি প্রসিদ্ধ পার্থক্য আছে, আর তাফসীরকারেরা তা লুকান না, খুলে বলেন। তাবারী জানান, আবু আমর ছাড়া হিজায ও ইরাকের অধিকাংশ কারী পড়েছেন লিআহাবা লাকি, অর্থাৎ যাতে আমি তোমাকে দিই; এখানে বার্তাবাহক নিজের দায়িত্বের কথা বলছেন। আবু আমর ইবনুল আলা পড়েছেন লিয়াহাবা লাকি, অর্থাৎ যাতে তিনি তোমাকে দেন, মানে তোমার রব তোমাকে ছেলেটি দেবেন। ইবন কাসীরও এই দুটি পাঠের কথা বলেন: আবু আমর পড়েছেন লিয়াহাবা, অন্যরা লিআহাবা। তিনি যোগ করেন, দুটি পাঠের অর্থই সঠিক, আর একটির মধ্যে অন্যটি এসে যায়।"
          },
          {
            "en": "Al-Baghawi records the same split and puts the two meanings side by side. Nafi and the people of Basra read li-yahaba, that your Lord may give you; the others read li-ahaba, ascribing the verb to the messenger. Al-Qurtubi adds that Warsh, transmitting from Nafi, read li-yahaba on the meaning Allah has sent me that He may give you. So the disagreement is real and it is textual: does the verb sit in the mouth of the angel who conveys, or does it name the Lord who bestows? Both are read, both are carried in the tradition, and neither reader is faulted by these commentators.",
            "bn": "বাগভী একই বিভাজন লিপিবদ্ধ করেন এবং অর্থ দুটি পাশাপাশি রাখেন। নাফি ও বসরার লোকেরা পড়েছেন লিয়াহাবা, অর্থাৎ তোমার রব তোমাকে দেবেন; অন্যরা পড়েছেন লিআহাবা, ক্রিয়াটি বার্তাবাহকের দিকে ফিরিয়ে। কুরতুবী যোগ করেন, ওয়ারশ নাফি থেকে বর্ণনা করে পড়েছেন লিয়াহাবা, এই অর্থে যে আল্লাহ আমাকে পাঠিয়েছেন যাতে তিনি তোমাকে দেন। তাই মতভেদটি সত্যিকারের, আর তা পাঠের: ক্রিয়াটি কি সংবাদদাতা ফেরেশতার মুখে বসে, নাকি দাতা রবের নাম করে? দুটোই পড়া হয়, দুটোই ঐতিহ্যে বাহিত, আর এই তাফসীরকারেরা কোনো কারীকেই দোষ দেন না।"
          },
          {
            "en": "At-Tabari, having laid out both, states his own preference without unseating the other. He judges the correct reading to be the one the reciters of the great cities hold, li-ahaba with the alif rather than the ya, and his reason is textual: this is how it stands in the copies of the Qur'an the Muslims hold, and it is the reading of their old and their recent reciters apart from Abu Amr; he adds that it is not right to differ with what they agreed upon. This is a preference argued from the written tradition, not a charge that the other reading is wrong.",
            "bn": "দুটো পাঠই তুলে ধরার পর তাবারী নিজের পছন্দ জানান, তবে অন্যটিকে বাতিল না করে। তিনি সঠিক পাঠ ধরেন সেটিকে, যা বড় শহরগুলোর কারীরা পড়েন: ইয়া নয়, আলিফ দিয়ে লিআহাবা। তাঁর কারণটি লিখিত পাঠের: মুসলিমদের হাতে থাকা মুসহাফগুলোয় এভাবেই লেখা, আর আবু আমর ছাড়া আগের ও পরের সব কারীর পাঠ এটাই। তিনি যোগ করেন, তাঁরা যে বিষয়ে একমত হয়েছেন, তার বিরোধিতা করা ঠিক নয়। এ পছন্দের যুক্তি লিখিত পরম্পরা থেকে; অন্য পাঠকে তিনি ভুল বলছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Gift Stays Allah's",
          "bn": "দান থেকে যায় আল্লাহরই"
        },
        "p": [
          {
            "en": "The reason the difference does not trouble the meaning is that both readings end in the same place. Al-Baghawi states it directly: on the reading that ascribes the verb to the messenger, the giving is still from Allah, and it is only attributed to the messenger because Allah sent him with it. Al-Qurtubi says the same about Jibril, that he made the giving from himself because the announcing of it was from him. The angel's hand appears in the sentence, but the gift never becomes his. He is the one who tells; the Lord is the One who gives.",
            "bn": "পার্থক্যটি অর্থে গোলমাল বাধায় না, কারণ দুটি পাঠই একই জায়গায় গিয়ে থামে। বাগভী সোজাসুজি বলেন: যে পাঠে ক্রিয়াটি বার্তাবাহকের দিকে ফেরানো হয়, সেখানেও দান আল্লাহর কাছ থেকেই আসে, আর তা বার্তাবাহকের দিকে ফেরানো হয় কেবল এ কারণে যে আল্লাহ তাকে সেটা নিয়ে পাঠিয়েছেন। কুরতুবী জিবরীল সম্পর্কে একই কথা বলেন, সে দানটা নিজের দিক থেকে বলেছে কারণ ঘোষণাটা তার দিক থেকেই ছিল। ফেরেশতার হাত বাক্যে দেখা যায়, কিন্তু দান কখনো তার হয়ে যায় না। সে-ই খবর দেয়; আর রব-ই দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an explains the mechanism behind the ascription. Jibril attributed the gift of the child to himself because Allah had sent him to breathe into her collar, and this breath would be the means of her conceiving, whereas in reality this gift was by the act of Allah. So even the angel's part is instrumental, a means placed in his keeping and then withdrawn once it has served. The verb that seems to seat the giving in his hand is, on inspection, only pointing back up the chain to its source. The messenger conveys a decree; he does not author it.",
            "bn": "জিবরীল কেন দানটা নিজের দিকে ফিরিয়েছিল, মাআরিফুল কুরআন তা খুলে বলে। আল্লাহ তাকে পাঠিয়েছিলেন মারইয়ামের জামার গলায় ফুঁ দিতে, আর এই ফুঁ-ই হতো তাঁর গর্ভধারণের মাধ্যম; অথচ আসলে এই দান ছিল আল্লাহরই কাজ। তাই ফেরেশতার ভূমিকাটুকুও একটা উপলক্ষ মাত্র, তার হাতে রাখা একটি মাধ্যম, যা কাজ শেষ হলে তুলে নেওয়া হয়। যে ক্রিয়া দেখে মনে হয় দানটা তার হাতে, তা আসলে ধাপে ধাপে ওপরের দিকে, আসল উৎসের দিকেই ইশারা করছে। বার্তাবাহক একটি ফয়সালা পৌঁছে দেয়; সে নিজে তা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word For Pure",
          "bn": "পবিত্র শব্দটির ভার"
        },
        "p": [
          {
            "en": "Ghulaman zakiyyan: a pure boy. At-Tabari glosses az-zakiyy as the one kept clean of sins, and notes that the Arabs say both zakin and zakiyy for the same sense. Al-Muyassar keeps to the plain line, a boy pure of sins, and al-Baghawi reads it as a righteous child, pure of sins. The purity named here is not a hope pinned on the boy but part of the promise itself. Before he is born, before Maryam has even asked how, the announcement already tells her the kind of son he will be.",
            "bn": "গুলামান যাকিয়্যান: এক পুত-পবিত্র পুত্র। তাবারী যাকিয়্য শব্দের অর্থ করেন গুনাহ থেকে পাক রাখা হয়েছে এমন, আর বলেন আরবরা একই অর্থে যাকিন ও যাকিয়্য দুটোই বলে। মুয়াসসার সাদামাটা কথায় থাকে, গুনাহ থেকে পবিত্র এক ছেলে, আর বাগভী পড়েন গুনাহ থেকে পাক এক নেক সন্তান হিসেবে। এখানে যে পবিত্রতার নাম নেওয়া হলো তা ছেলেটির ওপর ঝুলিয়ে রাখা কোনো আশা নয়, তা প্রতিশ্রুতিরই অংশ। জন্মের আগে, মারইয়াম কেমন করে বলে জিজ্ঞেস করার আগেই ঘোষণা তাঁকে জানিয়ে দেয় ছেলেটি কেমন হবে।"
          },
          {
            "en": "As-Sa'di reads the word as a great glad tiding, both of the boy and of his purity, and unfolds what zakaa carries: it requires his being cleansed of blameworthy traits and marked instead by praiseworthy ones. Purity here is not merely the absence of stain but the presence of good grown in its place. The same surah has already used this note. A few verses earlier, in 19:13, Yahya is given with purity from his Lord, so the reader meets a second child described by the same quality, each one made pure not by himself but by the gift that brought him.",
            "bn": "সাদী শব্দটিকে পড়েন এক মহা সুসংবাদ হিসেবে, ছেলেটির জন্মের আর তার পবিত্রতার, দুটোরই। আর যাকা শব্দে কী আছে তা খুলে বলেন: নিন্দনীয় স্বভাব থেকে তাকে পরিচ্ছন্ন হতে হবে, আর তার জায়গায় থাকবে প্রশংসনীয় গুণ। এখানে পবিত্রতা মানে কেবল দাগ না থাকা নয়, দাগের জায়গায় ভালো কিছু গজিয়ে ওঠাও। এই সূরায় কথাটা আগেও এসেছে। কয়েক আয়াত আগে, ১৯:১৩-এ, ইয়াহইয়াকে দেওয়া হয়েছে তাঁর রবের পক্ষ থেকে পবিত্রতাসহ। ফলে পাঠক একই গুণে বর্ণিত দ্বিতীয় এক সন্তানের দেখা পান। দুজনের কেউই নিজে নিজে পবিত্র হননি; পবিত্র করেছে সেই দান, যা তাঁদের এনেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Given, Never Begotten",
          "bn": "দান, কারও ঔরসজাত নয়"
        },
        "p": [
          {
            "en": "It is worth pausing on the plain shape of the sentence, because the surah will spend much of its length on exactly this. A boy is being given. The abridged Ibn Kathir frames the whole passage as Allah granting Maryam a child without a father involved, and names this child His servant and His Messenger. A gift has a Giver and a recipient, and the two are never the same. The One who bestows the boy stands on one side of the verse, and the boy who is bestowed stands on the other. The grammar itself keeps the Lord and the servant apart.",
            "bn": "বাক্যটার সরল গড়নে একটু থামা দরকার, কারণ সূরার বড় একটা অংশ ঠিক এই কথাটাকে ঘিরেই। একটি ছেলে দেওয়া হচ্ছে। সংক্ষেপিত ইবন কাসীর গোটা অংশটাকে দেখে এভাবে: আল্লাহ মারইয়ামকে পিতা ছাড়াই এক সন্তান দান করছেন; আর এই সন্তানকে বলেন তাঁর বান্দা ও তাঁর রাসূল। দানের একজন দাতা থাকেন, একজন গ্রহীতা থাকে, আর দুজন কখনো এক নয়। যিনি ছেলেটিকে দেন, তিনি আয়াতের এক পাশে; যে ছেলেটিকে দেওয়া হয়, সে অন্য পাশে। ব্যাকরণ নিজেই রব আর বান্দাকে আলাদা করে রাখে।"
          },
          {
            "en": "This is why the announcement of a pure boy is quietly the surah's answer to a claim it names later, that Allah has taken a son. A son who must be given, whose purity must be granted, whose coming a messenger must announce, is by that very description a creature and not a Creator. The point can be made without heat. The verse does not argue; it simply describes a gift, and a gift received is the plainest proof that the one who receives it does not own all things. Isa is honoured here as servant and prophet, and honoured most by being placed exactly there.",
            "bn": "এ জন্যই পুত-পবিত্র এক ছেলের ঘোষণা নিঃশব্দে জবাব দিয়ে রাখে এমন এক দাবির, যার কথা সূরা পরে তুলবে: আল্লাহ সন্তান গ্রহণ করেছেন। যে সন্তানকে দিতে হয়, যার পবিত্রতা দান করতে হয়, যার আসার খবর একজন বার্তাবাহককে দিতে হয়, এই বর্ণনা থেকেই বোঝা যায় তিনি সৃষ্টি, স্রষ্টা নন। কথাটা উত্তেজনা ছাড়াই বলা যায়। আয়াত তর্ক করে না, শুধু একটি দানের বর্ণনা দেয়। আর যে দান গ্রহণ করে, সে যে সবকিছুর মালিক নয়, তার সবচেয়ে সরল প্রমাণ ওই দান গ্রহণ করাই। ঈসা (আঃ) এখানে সম্মানিত বান্দা ও নবী হিসেবে, আর তাঁর সবচেয়ে বড় সম্মান ঠিক সেই জায়গাতেই থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Report Fixed Here",
          "bn": "এ আয়াতে বাঁধা হাদিস নেই"
        },
        "p": [
          {
            "en": "Honesty about the sources means saying what is not there. None of the tafsir works consulted for this verse attaches a sound, verse-specific hadith to the words I am only the messenger of your Lord. The commentary here is philology and creed, the reading of the verb and the meaning of purity, not a chain of narration tied to the ayah. That is a normal and acceptable outcome. Where no sound report is fixed to a verse, the honest course is to leave the slot empty rather than fill it with something that was never transmitted about these words.",
            "bn": "সূত্রের ব্যাপারে সততা মানে যা নেই, সেটাও বলা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই 'আমি তো তোমার রবের বার্তাবাহক মাত্র' কথাটির সঙ্গে আয়াত-নির্দিষ্ট কোনো সহীহ হাদিস জুড়ে দেয় না। এখানকার আলোচনা ভাষা আর আকীদার: ক্রিয়াটি কীভাবে পড়া হয়, পবিত্রতার অর্থ কী। আয়াতের সঙ্গে বাঁধা কোনো বর্ণনাসূত্র নয়। এমনটা হওয়া স্বাভাবিক, এতে দোষের কিছু নেই। যে আয়াতের সঙ্গে কোনো সহীহ বর্ণনা বাঁধা নেই, সেখানে সততার দাবি হলো জায়গাটা খালি রাখা; এই কথাগুলো নিয়ে যা কখনো বর্ণিতই হয়নি, তা দিয়ে ফাঁক ভরানো নয়।"
          },
          {
            "en": "One sound narration is worth naming only as a distant echo, and it must be marked as such: it is not a comment on this verse. Sahih al-Bukhari records that among those whom Allah will shade on the Day when there is no shade but His is a youth who grew up in the worship of his Lord. Al-Bukhari graded it sound. It speaks to the theme of a boy given in purity and raised toward his Lord, and no further; it was transmitted about the shade of the Judgement, not about Maryam or Jibril, and it is offered here as resonance, not as tafsir.",
            "bn": "একটি সহীহ বর্ণনার নাম নেওয়া চলে কেবল দূরের একটা প্রতিধ্বনি হিসেবে, আর সেটিকে সেভাবেই চিহ্নিত করতে হবে: এটি এ আয়াতের ব্যাখ্যা নয়। সহীহ বুখারী বর্ণনা করে, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না সেদিন আল্লাহ যাদের ছায়া দেবেন তাদের একজন সেই যুবক, যে তার রবের ইবাদতে বেড়ে উঠেছে। বুখারী এটিকে সহীহ বলেছেন। এটি এক পুত-পবিত্র ছেলে দান আর রবের দিকে বেড়ে ওঠার ভাবনার সঙ্গে মেলে, এর বেশি নয়। এটি বর্ণিত হয়েছে কিয়ামতের ছায়া নিয়ে, মারইয়াম বা জিবরীলকে নিয়ে নয়, আর এখানে দেওয়া হলো অনুরণন হিসেবে, তাফসীর হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying What Is Lent",
          "bn": "ধার পাওয়া আমানত বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Step back from the philology and the verse leaves the reader with a picture of a perfect servant at work. The messenger arrives, calms a frightened woman, and delivers news that will change her life, and in the whole exchange he claims nothing. He does not linger over his own dignity or the wonder of what he carries. He says who sent him, he names the gift as the Lord's, and he is gone. Whatever the reciter's tongue does with the verb, the messenger's posture is fixed: he holds the good and hands it on.",
            "bn": "ভাষার আলোচনা থেকে একটু সরে দাঁড়ালে আয়াত পাঠকের সামনে রেখে যায় দায়িত্ব পালনরত এক নিখুঁত বান্দার ছবি। বার্তাবাহক আসে, ভয় পাওয়া এক নারীকে শান্ত করে, আর এমন খবর দেয় যা তাঁর জীবন বদলে দেবে; অথচ পুরো কথোপকথনে সে নিজের জন্য কিছুই দাবি করে না। নিজের মর্যাদা কিংবা যা বয়ে এনেছে তার বিস্ময় নিয়ে সে দাঁড়িয়ে থাকে না। সে জানায় কে তাকে পাঠিয়েছেন, দানটাকে রবের বলে জানায়, তারপর চলে যায়। ক্রিয়াটি যে পাঠেই পড়া হোক, বার্তাবাহকের ভঙ্গি একই: ভালো জিনিসটা সে হাতে নেয়, আর পৌঁছে দেয়।"
          },
          {
            "en": "There is a whole way of living folded into that posture. Almost everything good in a person's hands is lent, not owned: health, a skill, wealth, a word of comfort someone needs to hear, even the faith that lets them speak of their Lord at all. To carry these as this messenger carried his news, saying plainly whose they are and passing them on without pocketing the credit, is to imitate the manners of an angel. The reader who learns to say I am only a carrier has learned the humility the verse was quietly teaching all along.",
            "bn": "এই ভঙ্গির ভেতরেই লুকিয়ে আছে জীবন যাপনের পুরো একটা পথ। মানুষের হাতে থাকা ভালো জিনিসের প্রায় সবই ধার পাওয়া, নিজের নয়: স্বাস্থ্য, দক্ষতা, সম্পদ, কারও শোনার দরকার এমন একটা সান্ত্বনার কথা, এমনকি সেই ঈমান, যার জোরে সে রবের কথা মুখে আনতে পারে। এই বার্তাবাহক যেভাবে খবর বয়ে এনেছিল, সেভাবে এগুলো বয়ে নেওয়া, সোজা বলে দেওয়া এগুলো কার, আর কৃতিত্ব নিজের পকেটে না ভরে পৌঁছে দেওয়া, এ হলো ফেরেশতার আদব অনুসরণ করা। যে পাঠক বলতে শেখে 'আমি তো কেবল একজন বাহক', সে সেই বিনয়ই শিখে নিল, যা আয়াত এতক্ষণ চুপচাপ শেখাচ্ছিল।"
          }
        ]
      }
    ]
  },
  "19:22": {
    "sections": [
      {
        "h": {
          "en": "Straight From Decree to Result",
          "bn": "ফয়সালা থেকে সোজা ফলাফলে"
        },
        "p": [
          {
            "en": "Fa-hamalathu fa-ntabadhat bihi makanan qasiyya: so she conceived him, and withdrew with him to a far place. In Arabic the verse is five words in two short clauses, each opened by fa, and it comes straight after the angel's last sentence in 19:21, that the matter was already decreed. The announcement of 19:19 to 19:21 closes, and the very next thing the Qur'an tells us is that she was carrying him.",
            "bn": "ফাহামালাতহু ফানতাবাযাত বিহী মাকানান কাসিয়্যা: অতঃপর তিনি তাঁকে গর্ভে ধারণ করলেন, আর তাঁকে নিয়ে দূরের এক জায়গায় সরে গেলেন। আরবিতে আয়াতটি মাত্র পাঁচ শব্দের, দুটি ছোট বাক্যাংশে ভাগ করা, আর দুটিরই শুরু ফা দিয়ে। ১৯:২১ আয়াতে ফেরেশতার শেষ কথা ছিল, ব্যাপারটি আগেই ফয়সালা হয়ে আছে। ঠিক তার পরেই এ আয়াত। ১৯:১৯ থেকে ১৯:২১ পর্যন্ত সুসংবাদের পালা শেষ হতেই কুরআন সোজা জানিয়ে দেয়, তিনি তাঁকে গর্ভে বহন করছেন।"
          },
          {
            "en": "At-Tabari names what is missing. Something in this speech is left unmentioned, he writes, because what is mentioned points to it: so We breathed into her of Our spirit, with a boy, and she conceived him; and that is how the people of interpretation explained it. The breathing is told at 21:91 and 66:12. Of the moment itself, Wahb ibn Munabbih, in at-Tabari, and Ibn Kathir both report that she submitted: to Allah's command, in Wahb's words, and to His decree, in Ibn Kathir's.",
            "bn": "কী বাদ পড়েছে, তাবারী তা বলে দেন। তাঁর ভাষায়, এ বাক্যে একটা অংশ উহ্য রাখা হয়েছে, কারণ যা বলা হয়েছে তা-ই সেদিকে ইশারা করে: অতঃপর আমি তার মধ্যে আমার রূহ থেকে ফুঁকে দিলাম একটি পুত্রসহ, আর তিনি তাঁকে গর্ভে ধারণ করলেন। তাফসীরবিদেরা এভাবেই ব্যাখ্যা করেছেন। ফুঁকে দেওয়ার কথা কুরআন নিজেই বলেছে ২১:৯১ ও ৬৬:১২ আয়াতে। আর সেই মুহূর্তে মারইয়াম (আঃ) কী করেছিলেন? তাবারীতে ওয়াহব ইবন মুনাব্বিহ এবং ইবন কাসীর দুজনেই জানান, তিনি নিজেকে সঁপে দিয়েছিলেন। ওয়াহবের ভাষায় আল্লাহর হুকুমের কাছে, ইবন কাসীরের ভাষায় আল্লাহর ফয়সালার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Breath Reached Her",
          "bn": "ফুঁ যেভাবে পৌঁছাল"
        },
        "p": [
          {
            "en": "The verse says only that she conceived him; how, the commentators tell in reports. Al-Muyassar puts the common account plainly: Jibril breathed into the opening of her shift, the breath reached her womb, and the pregnancy came about through it. Ibn Kathir gives the same from more than one of the scholars of the early generations, closing with the words: so she conceived the child by the leave of Allah. Wahb, in at-Tabari, says the breath went on until it reached the womb.",
            "bn": "আয়াত শুধু বলে, তিনি তাঁকে গর্ভে ধারণ করলেন। কীভাবে, সেটা তাফসীরকারেরা বলেন, আর বলেন বর্ণনার আকারে। মুয়াসসার প্রচলিত বর্ণনাটা সহজ কথায় দেয়: জিবরীল তাঁর জামার গলার ফাঁকে ফুঁ দিলেন, সেই ফুঁ তাঁর গর্ভাশয়ে পৌঁছাল, আর তা থেকেই গর্ভ এল। ইবন কাসীর পূর্বসূরিদের একাধিক আলেম থেকে একই কথা আনেন, শেষে বলেন: আর আল্লাহর অনুমতিতে তিনি সন্তান গর্ভে ধারণ করলেন। তাবারীতে ওয়াহব বলেন, ফুঁ এগিয়ে গিয়ে গর্ভাশয় পর্যন্ত পৌঁছেছিল।"
          },
          {
            "en": "The details part company. As-Suddi, in at-Tabari, says she had drawn her outer wrap over herself when Jibril spoke to her; he took her by the two sleeves and breathed into the opening of her garment, which was split at the front, and the breath entered her breast. Ibn Jurayj, also in at-Tabari, keeps a distance: they say, he reports, that it was into the opening and the sleeve. Al-Baghawi lists views in turn, each introduced as something that was said.",
            "bn": "খুঁটিনাটিতে এসে বর্ণনাগুলো আলাদা হয়ে যায়। তাবারীতে সুদ্দীর বর্ণনা: জিবরীল যখন কথা বললেন, মারইয়াম (আঃ) তখন চাদরে নিজেকে ঢেকে নিয়েছিলেন। জিবরীল তাঁর দুই আস্তিন ধরলেন, আর জামার গলার ফাঁকে ফুঁ দিলেন। জামাটা সামনের দিকে চেরা ছিল, ফুঁ তাঁর বুকে প্রবেশ করল। ইবন জুরাইজ, তিনিও তাবারীতে, একটু দূরত্ব রেখে বলেন: লোকে বলে, ফুঁটা ছিল গলার ফাঁকে আর আস্তিনে। বাগাভী একের পর এক মত সাজান, প্রতিটির শুরুতে বলেন: বলা হয়েছে।"
          },
          {
            "en": "In al-Baghawi's list, Jibril lifted her garment and breathed into its opening, and she conceived when she put it on; or he widened the opening with his finger; or breathed into her sleeve, or her mouth; or breathed from a distance and the air reached her. None of these is a word of the Prophet ﷺ, and none is ranked above the rest. All of them share what the verse needs: a messenger sent by Allah, a breath, and a child that was Allah's act alone.",
            "bn": "বাগাভীর তালিকায় আছে: জিবরীল তাঁর জামা তুলে তার গলার ফাঁকে ফুঁ দিলেন, আর জামাটা পরতেই তিনি গর্ভবতী হলেন। অথবা আঙুল দিয়ে গলার ফাঁকটা টেনে ধরে সেখানে ফুঁ দিলেন। অথবা আস্তিনে, কিংবা মুখে ফুঁ দিলেন। অথবা দূর থেকে ফুঁ দিলেন, আর সেই বাতাস তাঁর কাছে পৌঁছাল। এর কোনোটিই নবী ﷺ-এর কথা নয়, আর কোনোটিকে অন্যগুলোর ওপরে রাখা হয়নি। আয়াতের যা দরকার, সব বর্ণনাতেই তা আছে: আল্লাহর পাঠানো দূত, একটি ফুঁ, আর এমন এক সন্তান যা পুরোপুরি আল্লাহরই কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure of Qasiyy",
          "bn": "কাসিয়্য কতটা দূর"
        },
        "p": [
          {
            "en": "Fa-ntabadhat bihi, at-Tabari explains, means she withdrew with the one she carried, who is Isa (AS), and moved him aside from people to a place qasiyy: remote and far off from them. Qasin and qasiyy, he says, have one meaning, and he cites a line of a rajaz poet with the seat of the far one in it. The verb behind it is qasa al-makan, said when a place lies far off.",
            "bn": "তাবারী ব্যাখ্যা করেন, ফানতাবাযাত বিহী মানে, যাঁকে তিনি গর্ভে বহন করছিলেন, অর্থাৎ ঈসা (আঃ)-কে নিয়ে তিনি আলাদা হয়ে গেলেন, মানুষ থেকে সরে গেলেন কাসিয়্য এক জায়গায়। কাসিয়্য মানে মানুষ থেকে দূরে, অনেক তফাতে। তাঁর মতে কাসিন আর কাসিয়্য একই অর্থের দুই রূপ, আর এর সমর্থনে তিনি এক রজয কবির পঙক্তি আনেন, যাতে দূরের লোকের বসার জায়গার কথা আছে। মূল ক্রিয়া কাসাল মাকান, জায়গাটা দূরে হলে এ কথা বলা হয়।"
          },
          {
            "en": "The early glosses agree. Ibn Abbas, through at-Tabari, says a distant place; Mujahid says far off; at-Tabari adds that the people of interpretation said the like. As-Suddi, in at-Tabari, has her go out, when her time to deliver came near, to the eastern side of the prayer chamber and on to its farthest end. Al-Qurtubi and al-Baghawi bring from Ibn Abbas the far end of the valley, the valley of Bayt Lahm, and al-Qurtubi puts it four miles from Iliya.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো একমত। তাবারীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, দূরবর্তী জায়গা। মুজাহিদ বলেন, অনেক দূরে। তাবারী জানান, তাফসীরবিদেরা এ রকমই বলেছেন। তাবারীতে সুদ্দীর বর্ণনা: প্রসবের সময় ঘনিয়ে এলে তিনি ইবাদতখানার পূর্ব পাশে বেরিয়ে গেলেন, তারপর তার একেবারে শেষ প্রান্তে পৌঁছালেন। কুরতুবী আর বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন: উপত্যকার শেষ প্রান্ত, অর্থাৎ বায়ত লাহমের উপত্যকা। কুরতুবী যোগ করেন, সেখান থেকে ঈলিয়ার দূরত্ব ৪ মাইল।"
          },
          {
            "en": "The further reports of where and how long belong to 19:23 and are not repeated here. Two small words deserve a look instead. The verb is the one used in 19:16, but there she withdrew from her family, and here she withdraws bihi, with him. And qasiyy names no place, only a distance: the Qur'an tells how far she went from people and leaves the map unsaid.",
            "bn": "কোথায় আর কতদিন, এ নিয়ে আরও বর্ণনা ১৯:২৩ আয়াতের আলোচনার বিষয়, এখানে আবার বলা হলো না। তার বদলে দুটি ছোট শব্দে একটু থামা যায়। ক্রিয়াটি সেই একই, যা ১৯:১৬ আয়াতে এসেছে। তবে সেখানে তিনি সরে গিয়েছিলেন পরিবার থেকে, আর এখানে সরে যাচ্ছেন বিহী, তাঁকে সঙ্গে নিয়ে। আর কাসিয়্য কোনো জায়গার নাম দেয় না, দেয় শুধু দূরত্ব। মানুষ থেকে তিনি কত দূরে গেলেন, কুরআন তা জানায়, মানচিত্রটা রেখে দেয় অনুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "What She Withdrew From",
          "bn": "কীসের থেকে সরে যাওয়া"
        },
        "p": [
          {
            "en": "Why go so far? The commentators answer in nearly the same words. Al-Qurtubi says she went far in flight from her people's reproach, that she had given birth without a husband, and al-Baghawi gives the same reason inside the report from Ibn Abbas. As-Sa'di says that once she had conceived Isa (AS) she feared disgrace, and moved away from people. Ibn Kathir says that when she sensed her people's suspicion she withdrew from them, so that she would not see them nor they her.",
            "bn": "এত দূরে কেন? তাফসীরকারদের জবাব প্রায় একই ভাষায়। কুরতুবী বলেন, স্বামী ছাড়া সন্তান জন্ম দেওয়ার জন্য তাঁর লোকেরা তাঁকে খোঁটা দেবে, সেই খোঁটা থেকে পালাতেই তিনি দূরে গিয়েছিলেন। বাগাভী ইবন আব্বাস (রাঃ)-এর বর্ণনার ভেতরেই একই কারণ দেন। সা'দী বলেন, ঈসা (আঃ)-কে গর্ভে ধারণ করার পর তিনি বদনামের ভয় পেলেন, তাই মানুষ থেকে দূরে সরে গেলেন। ইবন কাসীরের ভাষায়, নিজের লোকদের সন্দেহ টের পেয়ে তিনি তাদের থেকে সরে গেলেন, যাতে তিনি তাদের না দেখেন, তারাও তাঁকে না দেখে।"
          },
          {
            "en": "Ibn Kathir also names her burden before she left. She was straitened by it, he says, and did not know what to say to people, for she knew they would not believe what she told them. He then relays from Muhammad ibn Ishaq an account of the signs of pregnancy showing on her, of talk spreading among the Children of Israel, and of her hiding from people. It is a historian's report, not a narration from the Prophet ﷺ, and its details are left aside here.",
            "bn": "চলে যাওয়ার আগে তাঁর বুকে কী ভার ছিল, ইবন কাসীর তাও বলেন। তাঁর ভাষায়, তিনি এতে দিশেহারা হয়ে পড়েছিলেন, লোকদের কী বলবেন বুঝতে পারছিলেন না। কারণ তিনি জানতেন, তিনি যা বলবেন তারা তা বিশ্বাস করবে না। এরপর ইবন কাসীর মুহাম্মাদ ইবন ইসহাক থেকে একটি বর্ণনা আনেন: তাঁর শরীরে গর্ভের লক্ষণ দেখা দেওয়া, বনী ইসরাঈলের মধ্যে কথা ছড়িয়ে পড়া, আর তাঁর মানুষের চোখ থেকে আড়ালে চলে যাওয়া। এটি এক ইতিহাসবিদের বর্ণনা, নবী ﷺ থেকে আসা কোনো হাদীস নয়। তাই এর খুঁটিনাটি এখানে আনা হলো না।"
          },
          {
            "en": "The suspicion belongs to her people, and the Qur'an reports it only to answer it: by her own words in 19:20, by the angel's in 19:21, and by the child's speech a few verses on. Her honour is never left in question. The verse describes what her people were ready to say about her, and it licenses nothing against any living person or community: not against the descendants of those people, and not against any woman whose circumstances others are quick to read the worst way.",
            "bn": "সন্দেহটা ছিল তাঁর লোকদের, আর কুরআন সে কথা আনে কেবল তার জবাব দেওয়ার জন্য। জবাব আসে ১৯:২০ আয়াতে তাঁর নিজের কথায়, ১৯:২১ আয়াতে ফেরেশতার কথায়, আর কয়েক আয়াত পরে শিশুর মুখের কথায়। তাঁর ইজ্জত কোথাও প্রশ্নের মুখে ছেড়ে রাখা হয়নি। তাঁর লোকেরা তাঁর সম্পর্কে কী বলতে তৈরি ছিল, আয়াতটি সেটুকুই বর্ণনা করে। এর ভিত্তিতে আজকের কোনো মানুষ বা কোনো জাতির বিরুদ্ধে কিছু বলার অনুমতি নেই। সেই লোকদের বংশধরদের বিরুদ্ধেও নয়, আর এমন কোনো নারীর বিরুদ্ধেও নয়, যার অবস্থা দেখে লোকে চট করে সবচেয়ে খারাপটা ধরে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Thing by Its Measure",
          "bn": "প্রতিটি জিনিস নিজ মাপে"
        },
        "p": [
          {
            "en": "How long lay between the two clauses? Ibn Kathir says the commentators differed: the well-known view, from the majority, is nine months, and 'Ikrima said eight. Then he brings, through Ibn Jurayj and al-Mughira ibn 'Uthman, that Ibn Abbas was asked about Maryam's pregnancy and said it was nothing but this: she conceived, and she gave birth. Ibn Kathir calls this gharib, a strange report, and suggests that Ibn Abbas took it from the outward run of the verse into 19:23.",
            "bn": "দুই বাক্যাংশের মাঝে কতটা সময় ছিল? ইবন কাসীর বলেন, তাফসীরকারেরা এতে ভিন্নমত করেছেন। অধিকাংশের প্রসিদ্ধ মত ৯ মাস, আর ইকরিমা বলেছেন ৮ মাস। তারপর তিনি ইবন জুরাইজ ও মুগীরা ইবন উসমানের সূত্রে আনেন: ইবন আব্বাস (রাঃ)-কে মারইয়াম (আঃ)-এর গর্ভ সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেছিলেন, ব্যাপারটা এটুকুই, তিনি গর্ভে ধারণ করলেন আর প্রসব করলেন। ইবন কাসীর একে গরীব, অর্থাৎ অপরিচিত বর্ণনা বলেন। তাঁর ধারণা, ইবন আব্বাস (রাঃ) এটা নিয়েছেন ১৯:২৩ পর্যন্ত আয়াতের বাহ্যিক ধারা থেকে।"
          },
          {
            "en": "His answer is about grammar. The fa does mean that one thing follows another, he says, but each thing follows by its own measure. He points to 23:12 to 23:14, where the stages of the embryo are joined by fa though weeks pass between them, and to 22:63, where rain falls and the earth becomes green, again with fa. So the well-known and apparent view, he says, and Allah has power over all things, is that she carried him as women carry their children.",
            "bn": "তাঁর জবাব ব্যাকরণ নিয়ে। তিনি বলেন, ফা অবশ্যই বোঝায় যে একটার পর আরেকটা আসছে, তবে প্রতিটি জিনিস আসে তার নিজের মাপে। প্রমাণ হিসেবে তিনি দেখান ২৩:১২ থেকে ২৩:১৪ আয়াত। সেখানে মাতৃগর্ভে ভ্রূণের স্তরগুলো ফা দিয়ে জোড়া, অথচ মাঝে সপ্তাহের পর সপ্তাহ কেটে যায়। আরও দেখান ২২:৬৩ আয়াত, যেখানে বৃষ্টি নামে আর জমিন সবুজ হয়ে ওঠে, সেখানেও ফা। তাই তাঁর মতে প্রসিদ্ধ ও বাহ্যিক কথা হলো, আর আল্লাহ সবকিছুর ওপর ক্ষমতাবান, তিনি তাঁকে সেভাবেই গর্ভে বহন করেছিলেন যেভাবে নারীরা সন্তান বহন করে।"
          },
          {
            "en": "Al-Qurtubi hears the same fa the other way. He gives the report from Ibn Abbas, that she had no sooner conceived than she gave birth on the spot, and calls it the apparent sense, since Allah mentions the withdrawing straight after the conceiving. Al-Baghawi adds Muqatil ibn Sulayman: she conceived him in an hour, he was formed in an hour, and she delivered him in an hour. The two readings stand side by side. One hears the fa as immediate, the other as the next step in its natural measure.",
            "bn": "কুরতুবী একই ফা-কে শোনেন উল্টো দিক থেকে। তিনি ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন যে গর্ভে ধারণ করতে না করতেই তিনি সঙ্গে সঙ্গে প্রসব করেছিলেন, আর একেই বলেন আয়াতের বাহ্যিক অর্থ। কারণ আল্লাহ গর্ভধারণের ঠিক পরেই সরে যাওয়ার কথা বলেছেন। বাগাভী যোগ করেন মুকাতিল ইবন সুলাইমানের মত: এক ঘণ্টায় তিনি তাঁকে গর্ভে ধারণ করেন, এক ঘণ্টায় তাঁর আকৃতি গড়া হয়, আর এক ঘণ্টায় তিনি প্রসব করেন। দুটি পাঠ পাশাপাশি থাকে। একটি ফা-কে শোনে তাৎক্ষণিক হিসেবে, অন্যটি শোনে স্বাভাবিক মাপের পরের ধাপ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Days, Then Forty",
          "bn": "চল্লিশ দিন, তারপর আবার চল্লিশ"
        },
        "p": [
          {
            "en": "No sound hadith from the Prophet ﷺ is attached to this verse in the commentaries read for it. The one sound narration in the discussion enters through Ibn Kathir's argument, and it is general, about every human being, not about Maryam (AS). Ibn Kathir says only that it is established in the two Sahihs that forty days lie between each two stages. Al-Bukhari (3208) narrates from 'Abdullah ibn Mas'ud that Allah's Messenger ﷺ, \"the true and truly inspired\", said:",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোথাও নবী ﷺ থেকে আয়াতটির সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই। আলোচনায় যে একটিমাত্র সহীহ বর্ণনা আসে, তা আসে ইবন কাসীরের যুক্তির পথ ধরে। আর তা সাধারণ, প্রত্যেক মানুষ সম্পর্কে, মারইয়াম (আঃ) সম্পর্কে নয়। ইবন কাসীর শুধু বলেন, দুই সহীহ গ্রন্থে প্রমাণিত যে প্রতি দুই স্তরের মাঝে চল্লিশ দিন। বুখারী (৩২০৮) আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, সত্যবাদী ও সত্যায়িত রাসূলুল্লাহ ﷺ বলেছেন:"
          },
          {
            "en": "\"(The matter of the Creation of) a human being is put together in the womb of the mother in forty days, and then he becomes a clot of thick blood for a similar period, and then a piece of flesh for a similar period.\" The hadith goes on to the angel sent to write four things. Muslim (2643) carries it from the same Ibn Mas'ud. Ibn Kathir uses it only to show that stages joined by fa can lie weeks apart; it says nothing of how long Maryam (AS) carried her son.",
            "bn": "\"তোমাদের প্রত্যেকের সৃষ্টি মায়ের পেটে চল্লিশ দিন ধরে জমা হয়, তারপর ততদিন সে থাকে জমাট রক্ত, তারপর ততদিন মাংসপিণ্ড।\" (আমাদের অনুবাদ) হাদীসটি এরপর বলে সেই ফেরেশতার কথা, যাঁকে চারটি বিষয় লেখার জন্য পাঠানো হয়। মুসলিম (২৬৪৩)-ও একই ইবন মাসঊদ (রাঃ) থেকে এটি বর্ণনা করেছেন। ইবন কাসীর একে কাজে লাগান শুধু এটুকু দেখাতে যে ফা দিয়ে জোড়া স্তরগুলোর মাঝে সপ্তাহের ব্যবধান থাকতে পারে। মারইয়াম (আঃ) কতদিন সন্তান গর্ভে বহন করেছিলেন, হাদীসটি সে সম্পর্কে কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Mothers at the Door",
          "bn": "দরজায় দুই মা"
        },
        "p": [
          {
            "en": "As-Suddi, in at-Tabari, says that her sister, the wife of Zakariyya (AS), came by night to visit her; when Maryam opened the door, she embraced her and asked whether Maryam knew that she was pregnant. Maryam asked in turn whether she knew that she too was pregnant. Zakariyya's wife said she had found what was in her womb prostrating to what was in Maryam's, and as-Suddi ties this to the words confirming a word from Allah, in 3:39.",
            "bn": "তাবারীতে সুদ্দী বলেন, রাতের বেলা মারইয়াম (আঃ)-এর বোন, যাকারিয়া (আঃ)-এর স্ত্রী, তাঁকে দেখতে এলেন। মারইয়াম দরজা খুলতেই তিনি তাঁকে জড়িয়ে ধরে জিজ্ঞেস করলেন, তুমি কি জানো আমি গর্ভবতী? মারইয়াম পাল্টা জিজ্ঞেস করলেন, আপনি কি জানেন আমিও গর্ভবতী? যাকারিয়ার স্ত্রী বললেন, আমি টের পেলাম আমার পেটে যে আছে, সে তোমার পেটে যে আছে তাকে সিজদা করছে। সুদ্দী একে যুক্ত করেন ৩:৩৯ আয়াতের কথার সঙ্গে: আল্লাহর এক কালিমার সত্যায়নকারী।"
          },
          {
            "en": "Ibn Kathir tells it in his own words, adding that she disclosed her secret to that sister alone, since theirs was a house of faith and belief. He relays through Ibn Abi Hatim that Malik said: it has reached me that the two were cousins through their mothers and carried at the same time. Malik saw in the prostration Isa's (AS) precedence, since Allah gave him to raise the dead and heal the blind and the leper.",
            "bn": "ইবন কাসীর ঘটনাটা নিজের ভাষায় বলেন, আর যোগ করেন যে মারইয়াম (আঃ) তাঁর গোপন কথা শুধু এই বোনকেই জানিয়েছিলেন, কারণ তাঁদের ঘর ছিল ঈমান আর বিশ্বাসের ঘর। ইবন আবী হাতিমের সূত্রে তিনি জানান, ইমাম মালিক বলেছেন: আমার কাছে খবর পৌঁছেছে যে দুজন ছিলেন খালাতো ভাই, আর একই সময়ে গর্ভে ছিলেন। সিজদার মধ্যে মালিক দেখেছেন ঈসা (আঃ)-এর মর্যাদার অগ্রাধিকার, কারণ আল্লাহ তাঁকে মৃতকে জীবিত করার, জন্মান্ধ আর কুষ্ঠরোগীকে সুস্থ করার ক্ষমতা দিয়েছিলেন।"
          },
          {
            "en": "Ibn Kathir explains the prostration as honouring and humbling before him, and adds that prostration at greeting was lawful in their religion, as with Yusuf's (AS) family, but was made unlawful in ours to complete the reverence owed to the Lord. He also tells of Yusuf the carpenter, a righteous kinsman who served the sanctuary with her, who asked her whether a tree can grow without seed, or a child without a father. She understood, and answered that Allah created the first trees without seed, and Adam (AS) without father or mother.",
            "bn": "ইবন কাসীর সিজদার ব্যাখ্যা দেন সম্মান আর বিনয় হিসেবে। তিনি যোগ করেন, সালামের সময় সিজদা তাদের শরীয়তে বৈধ ছিল, যেমন ইউসুফ (আঃ)-এর পরিবারের বেলায় হয়েছিল। কিন্তু রবের প্রতি সম্মান পরিপূর্ণ করার জন্য আমাদের শরীয়তে তা হারাম করা হয়েছে। তিনি আরও বলেন ইউসুফ নাজ্জারের কথা, মারইয়াম (আঃ)-এর এক নেককার আত্মীয়, যিনি তাঁর সঙ্গে বায়তুল মাকদিসের খেদমত করতেন। তিনি মারইয়ামকে জিজ্ঞেস করলেন, বীজ ছাড়া কি গাছ হয়, বাবা ছাড়া কি সন্তান হয়? মারইয়াম ইশারাটা বুঝলেন, আর জবাব দিলেন: আল্লাহ প্রথম গাছ বীজ ছাড়াই সৃষ্টি করেছেন, আর আদম (আঃ)-কে সৃষ্টি করেছেন বাবা-মা ছাড়াই।"
          },
          {
            "en": "He accepted her answer, Ibn Kathir says. These are reports from the early generations, relayed without a grading and without a chain to the Prophet ﷺ. They are told here for what they show of the people around her, a household of faith and a kinsman who let her own words settle his question, and nothing in this reading of the verse rests on them.",
            "bn": "ইবন কাসীর বলেন, তিনি তাঁর জবাব মেনে নিলেন। এগুলো প্রথম যুগের লোকদের বর্ণনা, কোনো মান নির্ণয় ছাড়া, নবী ﷺ পর্যন্ত কোনো সনদ ছাড়া এসেছে। এখানে এগুলো আনা হলো তাঁর আশপাশের মানুষদের ছবিটা দেখাতে: একটি ঈমানদার পরিবার, আর একজন আত্মীয়, যিনি তাঁর নিজের কথাতেই নিজের প্রশ্নের মীমাংসা মেনে নিলেন। আয়াতের যে পাঠ এ লেখায় দেওয়া হয়েছে, তার কিছুই এসব বর্ণনার ওপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying What Was Given",
          "bn": "যা দেওয়া হলো তা বয়ে নেওয়া"
        },
        "p": [
          {
            "en": "The verse that holds one of the greatest signs in the story is told in its plainest words. She conceived him, and she went far away with him. The commentators fill the gap with reports, and keep them as reports; the Qur'an itself keeps its eye on two things only, that the child came by Allah's decree and that she carried him away from the crowd.",
            "bn": "কাহিনির সবচেয়ে বড় নিদর্শনগুলোর একটি যে আয়াতে, সেটি বলা হয়েছে সবচেয়ে সাদামাটা ভাষায়। তিনি তাঁকে গর্ভে ধারণ করলেন, আর তাঁকে নিয়ে দূরে চলে গেলেন। তাফসীরকারেরা ফাঁকটা ভরেন বর্ণনা দিয়ে, আর সেগুলোকে বর্ণনা হিসেবেই রাখেন। কুরআন নিজে চোখ রাখে কেবল দুটি জিনিসে: সন্তান এসেছে আল্লাহর ফয়সালায়, আর তিনি তাঁকে ভিড় থেকে দূরে বয়ে নিয়ে গেছেন।"
          },
          {
            "en": "There is a lesson in that for anyone given a trust that others will misread. She did not stand among people to argue for herself, and she did not wait to be stared at. She knew, in Ibn Kathir's words, that they would not believe what she told them, so she withdrew and carried what she had been given. The answer was not hers to give. It came from Allah, a few verses on, from the child she carried.",
            "bn": "যাঁর হাতে এমন আমানত, যা অন্যরা ভুল বুঝবে, তাঁর জন্য এখানে শিক্ষা আছে। মারইয়াম (আঃ) লোকজনের মাঝে দাঁড়িয়ে নিজের পক্ষে তর্ক করেননি, মানুষের চোখের সামনে বসেও থাকেননি। ইবন কাসীরের ভাষায়, তিনি জানতেন, তিনি যা বলবেন লোকে তা বিশ্বাস করবে না। তাই তিনি সরে গেলেন, আর যা তাঁকে দেওয়া হয়েছিল তা বয়ে নিলেন। জবাব দেওয়ার দায় তাঁর ছিল না। সেই জবাব এল আল্লাহর কাছ থেকে, কয়েক আয়াত পরে, তাঁর কোলের শিশুর মুখে।"
          }
        ]
      }
    ]
  },
  "19:23": {
    "sections": [
      {
        "h": {
          "en": "Brought There by Labour",
          "bn": "প্রসববেদনা যেখানে নিয়ে গেল"
        },
        "p": [
          {
            "en": "The verse before says only that Maryam (AS) conceived and withdrew to a remote place (19:22). Here the hardest hour begins: fa-ajaʾaha al-makhadu ila jidhʿi an-nakhla, and the pains of labour drove her to the trunk of the palm. At-Tabari explains the grammar. Ajaʾa is jaʾa, to come, made transitive: labour came with her, brought her there. Those who render it as forced her, he says, mean the same: what brought her there forced her there.",
            "bn": "আগের আয়াত শুধু এটুকু জানায়, মারইয়াম (আঃ) গর্ভধারণ করলেন আর দূরের এক জায়গায় সরে গেলেন (১৯:২২)। এ আয়াত শুরু হয় সবচেয়ে কঠিন মুহূর্ত থেকে: ফা-আজাআহাল মাখাদু ইলা জিযইন নাখলাহ, প্রসববেদনা তাঁকে খেজুর গাছের কাণ্ডের কাছে নিয়ে গেল। তাবারী ব্যাকরণটা খুলে বলেন। আজাআ আসলে জাআ, মানে আসা, যাকে সকর্মক করা হয়েছে। অর্থাৎ ব্যথা তাঁকে সঙ্গে করে সেখানে নিয়ে এল। তাঁর কথায়, যাঁরা এর অর্থ করেছেন বাধ্য করল, তাঁরাও একই কথা বলছেন: যে ব্যথা তাঁকে সেখানে নিয়ে গেল, সে-ই তাঁকে সেখানে যেতে বাধ্য করল।"
          },
          {
            "en": "The early interpreters he cites say the same in a word. Mujahid, as-Suddi, and Ibn ʿAbbas through Ibn Jurayj all gave aljaʾaha, labour drove her to take refuge there; Qatada gave idtarraha, it compelled her. Al-Qurtubi also defines ajaʾaha as compelled her, and records a variant reading, fajaʾaha, it came upon her suddenly, read by Shubayl and narrated from ʿAsim. Either way the picture is of a woman with no choice left about where she would go.",
            "bn": "তাবারী যে প্রাচীন ব্যাখ্যাকারদের কথা আনেন, তাঁরাও এক শব্দে একই কথা বলেন। মুজাহিদ, সুদ্দী আর ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) বলেছেন আলজাআহা, ব্যথা তাঁকে সেখানে আশ্রয় নিতে ঠেলে দিল। কাতাদা বলেছেন ইদতাররাহা, তাঁকে নিরুপায় করে দিল। কুরতুবীও আজাআহার অর্থ করেন নিরুপায় করল। তিনি একটি ভিন্ন কিরাআতও উল্লেখ করেন: ফাজাআহা, হঠাৎ এসে পড়ল, যা শুবাইল পড়েছেন আর আসিম থেকেও বর্ণিত। যে পাঠই ধরা হোক, ছবিটা এক নারীর, কোথায় যাবেন সে বিষয়ে যাঁর আর কোনো উপায় ছিল না।"
          },
          {
            "en": "Al-Makhad, al-Qurtubi says, is labour itself, the severity of giving birth and its pains. Why the trunk? Al-Qurtubi answers simply: it was as though she sought something to lean on and hold, the way a woman in labour holds on against the force of the pain, and al-Baghawi records the same reason as one view. What kind of tree it was, and what it later gave her, belongs to 19:25.",
            "bn": "কুরতুবী বলেন, মাখাদ মানে প্রসবের ব্যথা, সন্তান জন্মের কাঠিন্য আর যন্ত্রণা। কাণ্ডের কাছেই কেন? কুরতুবীর জবাব সহজ: যেন তিনি হেলান দেওয়ার আর আঁকড়ে ধরার মতো কিছু খুঁজছিলেন, প্রসববেদনার তীব্রতায় যেমন একজন নারী কিছু একটা আঁকড়ে ধরেন। বাগাভীও একটি মত হিসেবে একই কারণ উল্লেখ করেন। গাছটা কেমন ছিল আর পরে তা তাঁকে কী দিল, সে আলোচনা ১৯:২৫ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports of Place and Term",
          "bn": "স্থান আর সময় নিয়ে বর্ণনা"
        },
        "p": [
          {
            "en": "The Qur'an names no place beyond 'remote', and what the commentators add are reports, not text. Ibn Kathir says plainly that they differed. As-Suddi placed it east of her prayer niche in Bayt al-Maqdis. A report from Wahb ibn Munabbih has her fleeing her people toward Egypt, overtaken by labour where the land of Sham ends and Egypt begins; at-Tabari carries that report at length, with a kinsman named Yusuf the carpenter, and al-Qurtubi relays Ibn ʿAtiyya's verdict on such stories: all of this is weak.",
            "bn": "কুরআন শুধু বলে দূরের এক জায়গা, এর বেশি কিছু নয়। তাফসীরকারেরা যা যোগ করেন, তা বর্ণনা, কুরআনের ভাষ্য নয়। ইবন কাসীর সোজাসুজি বলেন, এ নিয়ে মতভেদ আছে। সুদ্দীর মতে জায়গাটা ছিল বাইতুল মাকদিসে তাঁর ইবাদতের মিহরাবের পূর্ব দিকে। ওয়াহব ইবন মুনাব্বিহর একটি বর্ণনায় তিনি নিজের লোকদের কাছ থেকে মিসরের দিকে চলে যাচ্ছিলেন, আর শামের সীমা যেখানে শেষ, মিসর যেখানে শুরু, সেখানে প্রসববেদনা ওঠে। তাবারী এ বর্ণনা বিস্তারিত এনেছেন, তাতে ইউসুফ নাজ্জার নামে এক আত্মীয়ের কথাও আছে। কুরতুবী এমন কাহিনি সম্পর্কে ইবন আতিয়্যার রায় উদ্ধৃত করেন: এসবই দুর্বল।"
          },
          {
            "en": "Another report from Wahb names Bethlehem, Bayt Lahm, a village near Iliya, Jerusalem. The distance itself varies between the books: at-Tabari's chain gives six miles, Ibn Kathir's wording gives eight. Ibn Kathir adds that reports of the Night Journey, from an-Nasaʾi through Anas and al-Bayhaqi through Shaddad ibn Aws, name Bethlehem, and that this is the well-known view, the one Christians hold without doubt. Yet he hedges it himself: Allah knows best, and it has come in a hadith, if that hadith is sound. Nothing here rests on those reports.",
            "bn": "ওয়াহবের আরেক বর্ণনায় জায়গাটার নাম বাইতে লাহম, অর্থাৎ বেথলেহেম, ঈলিয়া বা জেরুজালেমের কাছের এক গ্রাম। দূরত্ব নিয়েও কিতাবগুলোতে মিল নেই। তাবারীর সনদে ৬ মাইল, ইবন কাসীরের ভাষ্যে ৮ মাইল। ইবন কাসীর আরও বলেন, ইসরা বা রাত্রিভ্রমণের কিছু বর্ণনায় বেথলেহেমের নাম আছে, নাসাঈ তা এনেছেন আনাস (রাঃ)-এর সূত্রে আর বাইহাকী শাদ্দাদ ইবন আওস (রাঃ)-এর সূত্রে। তাঁর মতে এটাই প্রসিদ্ধ মত, আর খ্রিস্টানরাও এতে সন্দেহ করে না। তবু তিনি নিজেই সাবধানে বলেন: আল্লাহই ভালো জানেন, আর এ বিষয়ে একটি হাদীস এসেছে, যদি তা সহীহ হয়। এখানকার কোনো কথা সেসব বর্ণনার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "How long she carried him is also left to reports. At-Tabari narrates from Ibn ʿAbbas, through al-Mughira ibn ʿUthman, that it was nothing more than this: she conceived, and then she gave birth. Al-Qurtubi notes that the reports gather on eight months, citing ʿIkrima, and records nine and six as other views, before saying that what he cited from Ibn ʿAbbas is sounder and clearer. The verse fixes none of this, so it is best held lightly.",
            "bn": "কতদিন তিনি সন্তান গর্ভে বহন করেছিলেন, সেটাও বর্ণনার বিষয়। তাবারী মুগীরা ইবন উসমানের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ব্যাপারটা এর বেশি কিছু ছিল না, তিনি গর্ভধারণ করলেন, তারপর প্রসব করলেন। কুরতুবী জানান, বেশিরভাগ বর্ণনা ৮ মাসের দিকে ঝুঁকেছে, ইকরিমা এমন বলেছেন। ৯ মাস আর ৬ মাসের কথাও তিনি অন্য মত হিসেবে আনেন। তারপর বলেন, ইবন আব্বাস (রাঃ) থেকে তিনি যা উল্লেখ করেছেন, সেটাই বেশি সঠিক ও স্পষ্ট। আয়াত এর কোনোটাই নির্ধারণ করে না, তাই এসব বর্ণনা হালকাভাবে ধরে রাখাই ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Would I Had Died Before",
          "bn": "এর আগেই যদি মরে যেতাম"
        },
        "p": [
          {
            "en": "Then come her words, spoken in the middle of the pain: ya laytani mittu qabla hadha, oh, would that I had died before this. Before what? Ibn Kathir says before this state. The Muyassar says before this day. As-Suddi, in at-Tabari and again in Ibn Kathir, spells it out: before this distress I am in, and the grief of bearing a child without a husband. At-Tabari adds that she said it in labour, out of shame before people.",
            "bn": "তারপর আসে তাঁর কথা, ব্যথার মাঝখানে বলা: ইয়া লাইতানী মিত্তু কাবলা হাযা, হায়, এর আগেই যদি মরে যেতাম! কিসের আগে? ইবন কাসীর বলেন, এই অবস্থার আগে। মুয়াসসার বলে, আজকের এই দিনের আগে। তাবারী আর ইবন কাসীর দুজনেই সুদ্দীর যে বর্ণনা এনেছেন, তাতে কথাটা খোলাসা: যে কষ্টের ভেতর আমি আছি তার আগে, আর স্বামী ছাড়া সন্তান জন্ম দেওয়ার দুঃখের আগে। তাবারী যোগ করেন, প্রসববেদনার মধ্যেই মানুষের সামনে লজ্জার কারণে তিনি এ কথা বলেছিলেন।"
          },
          {
            "en": "Notice what the words reach for. She does not ask for the trial to be lifted, and she does not ask why. She looks backward, to a time before the matter began, as though the only refuge she can picture is never to have reached this hour. That is how unbearable moments speak. The Qur'an keeps her words exactly as they were said, at the trunk, in her solitude, and it answers them in the very next verse.",
            "bn": "কথাগুলো কোন দিকে হাত বাড়ায়, খেয়াল করুন। তিনি পরীক্ষা তুলে নেওয়ার দোয়া করছেন না, কেন এমন হলো সে প্রশ্নও করছেন না। তিনি তাকাচ্ছেন পেছনে, ঘটনা শুরুর আগের সময়ে। যেন এই মুহূর্তে না পৌঁছানোই একমাত্র আশ্রয় যা তিনি কল্পনা করতে পারছেন। অসহ্য মুহূর্ত এভাবেই কথা বলে। কুরআন তাঁর কথাগুলো ঠিক যেভাবে বলা হয়েছিল সেভাবেই রেখে দিয়েছে, কাণ্ডের পাশে, একাকীত্বের মধ্যে। আর ঠিক পরের আয়াতেই তার জবাব দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thing Left and Forgotten",
          "bn": "ফেলে রাখা, ভুলে যাওয়া জিনিস"
        },
        "p": [
          {
            "en": "Then the second wish: wa-kuntu nasyan mansiyya, and had been a thing forgotten, wholly forgotten. Al-Qurtubi explains nasy in the speech of the Arabs as the trivial thing whose nature is to be forgotten, whose loss no one feels, like a tent peg or a length of rope to a traveller. He reports that when the Arabs broke camp they would say, keep hold of your ansaʾ, the small things easily left behind. At-Tabari reads mansiyya as a passive participle: the thing thrown aside, abandoned and forgotten.",
            "bn": "তারপর দ্বিতীয় কামনা: ওয়া কুনতু নাসইয়াম মানসিয়্যা, আর যদি এমন কিছু হয়ে যেতাম যা ভুলে যাওয়া, একেবারে বিস্মৃত। কুরতুবী আরবদের ভাষায় নাসইয়ের অর্থ বলেন: এমন তুচ্ছ জিনিস যা ভুলে যাওয়াই তার স্বভাব, হারালে কারও খারাপ লাগে না। যেমন মুসাফিরের কাছে তাঁবুর একটা খুঁটি বা এক টুকরো দড়ি। তিনি জানান, আরবরা তাঁবু গুটিয়ে রওনা হওয়ার সময় বলত, তোমাদের আনসা সামলে রাখো, মানে ছোটখাটো জিনিস যা সহজেই চোখ এড়িয়ে পড়ে থাকে। তাবারী মানসিয়্যাকে কর্মবাচ্য বিশেষণ হিসেবে পড়েন: যা ছুড়ে ফেলা হয়েছে, ছেড়ে দেওয়া হয়েছে, ভুলে যাওয়া হয়েছে।"
          },
          {
            "en": "Each early interpreter shapes the image. Ibn ʿAbbas, in at-Tabari and Ibn Kathir: I had not been created, I had been nothing. Qatada: a thing not known and not mentioned, so that no one knows who I am; the Muyassar follows him closely. Ibn Zayd: I had never been anything on the earth at all. Ar-Rabiʿ ibn Anas: the stillborn. As-Suddi likens it to a cast-off cloth that is never looked for again, and al-Baghawi records from ʿIkrima, ad-Dahhak and Mujahid a carcass thrown away.",
            "bn": "প্রাচীন ব্যাখ্যাকারেরা ছবিটাকে যাঁর যাঁর মতো আকার দেন। তাবারী আর ইবন কাসীরে ইবন আব্বাস (রাঃ) বলেন: আমাকে যদি সৃষ্টিই করা না হতো, আমি যদি কিছুই না হতাম। কাতাদা বলেন: এমন কিছু যাকে কেউ চেনে না, কেউ মনে করে না, কেউ জানে না আমি কে। মুয়াসসার প্রায় হুবহু তাঁকেই অনুসরণ করে। ইবন যায়দ বলেন: পৃথিবীতে আমি যদি কখনো কিছুই না হতাম। রাবী ইবন আনাস বলেন: মৃত অবস্থায় জন্ম নেওয়া শিশু। সুদ্দী একে তুলনা করেন ফেলে দেওয়া এক টুকরো কাপড়ের সঙ্গে, যার খোঁজ আর কেউ করে না। বাগাভী ইকরিমা, দাহহাক আর মুজাহিদ থেকে আনেন: ছুড়ে ফেলা মৃতদেহ।"
          },
          {
            "en": "Two readings exist. Al-Baghawi records that Hamza and Hafs read nasyan with fatha, and the others nisyan with kasra; both he and at-Tabari call these two dialect forms of a single word, both correct. What the images share matters more than their differences. She did not wish to be punished or erased in disgrace. She wished to be small enough to be passed over, never to have become a name people would speak about.",
            "bn": "এ শব্দে দুটি কিরাআত আছে। বাগাভী জানান, হামযা ও হাফস পড়েছেন নাসইয়ান, যবর দিয়ে। অন্যরা পড়েছেন নিসইয়ান, যের দিয়ে। তিনি আর তাবারী দুজনেই বলেন, এ একই শব্দের দুই আঞ্চলিক রূপ, দুটোই সঠিক। তবে ছবিগুলোর পার্থক্যের চেয়ে মিলটাই বেশি গুরুত্বপূর্ণ। তিনি শাস্তি চাননি, অপমানের সঙ্গে মুছে যেতেও চাননি। চেয়েছেন এতটা তুচ্ছ হতে যাতে কারও চোখেই না পড়েন, এমন এক নাম কখনো না হতে যা নিয়ে মানুষ কথা বলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What She Was Afraid Of",
          "bn": "তাঁর ভয় ছিল কিসের"
        },
        "p": [
          {
            "en": "Why would one so chosen wish for death? The commentators answer with one voice on the main point: the fear was of people. Ibn Kathir writes that she knew she would be tried and tested by this child, that people would not take her case rightly or believe her account, and that after being known among them as a devout worshipper she would become, in what they imagined, an unchaste woman. Al-Baghawi says she wished for death out of shame before people and fear of disgrace.",
            "bn": "আল্লাহ যাঁকে এভাবে বেছে নিয়েছেন, তিনি কেন মৃত্যু কামনা করবেন? মূল কথায় তাফসীরকারেরা একই সুরে জবাব দেন: ভয়টা ছিল মানুষকে নিয়ে। ইবন কাসীর লেখেন, তিনি জানতেন এই সন্তানকে ঘিরে তাঁর পরীক্ষা হবে। মানুষ তাঁর ব্যাপারটা সঠিকভাবে বুঝবে না, তাঁর কথা বিশ্বাস করবে না। যিনি তাদের মধ্যে ইবাদতগুজার, দ্বীনদার বলে পরিচিত ছিলেন, তাদের ধারণায় তিনিই হয়ে যাবেন অসতী নারী। বাগাভী বলেন, মানুষের সামনে লজ্জা আর অপমানের ভয়েই তিনি মৃত্যু কামনা করেছিলেন।"
          },
          {
            "en": "As-Saʿdi gathers the weight of the hour into a single sentence. When the pain of childbirth hurt her, and the pain of being alone without food or drink, and the pain in her heart from what people would say, and she feared she would not be able to stay patient, she wished she had died before this event and been forgotten. Each strand he names is a real burden. None of them is a complaint against her Lord, and none of the commentators read here presents it as such.",
            "bn": "সেই মুহূর্তের পুরো ভার সা'দী এক বাক্যে জড়ো করেন। প্রসবের ব্যথা তাঁকে কষ্ট দিচ্ছিল। খাবার আর পানি ছাড়া একা থাকার কষ্ট ছিল। মানুষ কী বলবে, সেই চিন্তায় হৃদয়ের কষ্ট ছিল। আর ভয় ছিল, হয়তো ধৈর্য ধরে রাখতে পারবেন না। তখন তিনি কামনা করলেন, এ ঘটনার আগেই যদি মরে যেতেন আর সবাই তাঁকে ভুলে যেত। সা'দী যে কটি সুতো গুনেছেন, প্রতিটিই সত্যিকারের বোঝা। কিন্তু এর কোনোটাই রবের বিরুদ্ধে নালিশ নয়, আর এখানে পড়া তাফসীরকারদের কেউ একে তেমন করে দেখাননি।"
          },
          {
            "en": "Al-Qurtubi says she wished for death for the sake of her religion, for two reasons. First, she feared that evil would be thought of her faith, that she would be reproached, and that this would put her religion to trial. Second, she did not want people, because of her, to fall into slander and the charge of fornication, which is ruinous for them. Ibn Kathir's abridged English version, commenting on 19:22 and 19:23 together, records that when Jibril told her what Allah had said, she accepted the decree of Allah.",
            "bn": "কুরতুবী বলেন, তিনি মৃত্যু কামনা করেছিলেন দ্বীনের কারণে, আর তার দুটি দিক আছে। এক, তিনি ভয় পেয়েছিলেন যে তাঁর দ্বীন নিয়ে মানুষ খারাপ ধারণা করবে, তাঁকে লজ্জা দেবে, আর তা তাঁর দ্বীনকে পরীক্ষায় ফেলবে। দুই, তিনি চাননি তাঁর কারণে মানুষ অপবাদে জড়িয়ে পড়ুক, তাঁর উপর ব্যভিচারের দোষ চাপাক, কারণ সেটা তাদের ধ্বংস ডেকে আনে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৯:২২ ও ১৯:২৩ একসঙ্গে আলোচনা করতে গিয়ে জানায়, জিবরীল যখন তাঁকে আল্লাহর কথা জানালেন, তিনি আল্লাহর ফয়সালা মেনে নিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Beside the Prohibition",
          "bn": "নিষেধের হাদীসের পাশে"
        },
        "p": [
          {
            "en": "Yet the Prophet ﷺ forbade wishing for death. Al-Bukhari records in his Sahih (5671), from Anas ibn Malik, that the Prophet ﷺ said: 'None of you should wish for death because of a calamity befalling him; but if he has to wish for death, he should say: O Allah! Keep me alive as long as life is better for me, and let me die if death is better for me.' This is a general narration; no commentator read here attaches it to this verse.",
            "bn": "অথচ নবী ﷺ মৃত্যু কামনা করতে নিষেধ করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৫৬৭১) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: 'তোমাদের কেউ যেন তার উপর আসা কোনো বিপদের কারণে মৃত্যু কামনা না করে। আর যদি একান্তই করতে হয়, তবে যেন বলে: হে আল্লাহ, যতদিন বেঁচে থাকা আমার জন্য কল্যাণকর ততদিন আমাকে জীবিত রাখুন, আর যখন মৃত্যু আমার জন্য কল্যাণকর তখন আমাকে মৃত্যু দিন।' এটি একটি সাধারণ হাদীস। এখানে পড়া কোনো তাফসীরকার একে এ আয়াতের সঙ্গে জুড়ে দেননি।"
          },
          {
            "en": "The commentators reconcile verse and hadith through the kind of fear involved. Ibn Kathir reads the verse as evidence that wishing for death is permitted at a time of fitna, of trial, and says the hadiths he gave under 12:101 prohibit the wish except at such a time. Al-Qurtubi, having traced her wish to fear for her religion, says that within this limit wishing for death is permitted. The hadith speaks of harm that befalls a person; on al-Qurtubi's reading, her dread was for her faith and for what others would bring upon themselves.",
            "bn": "তাফসীরকারেরা আয়াত আর হাদীসের মধ্যে মিল খোঁজেন ভয়ের ধরন দেখে। ইবন কাসীরের মতে আয়াতটি প্রমাণ করে যে ফিতনা বা পরীক্ষার সময় মৃত্যু কামনা জায়েয। তিনি বলেন, ১২:১০১ আয়াতের আলোচনায় তিনি যে হাদীসগুলো এনেছেন, সেগুলো এমন সময় ছাড়া মৃত্যু কামনা নিষেধ করে। কুরতুবী তাঁর কামনার মূল দেখান দ্বীন নিয়ে ভয়ে, তারপর বলেন, এই সীমার মধ্যে মৃত্যু কামনা জায়েয। হাদীসের কথা মানুষের উপর আসা বিপদ নিয়ে। কুরতুবীর ব্যাখ্যায় মারইয়াম (আঃ)-এর আশঙ্কা ছিল নিজের ঈমান নিয়ে, আর অন্যরা নিজেদের উপর কী ডেকে আনবে তা নিয়ে।"
          },
          {
            "en": "Maʿarif al-Qurʾan lays out both possibilities. If the wish came from worldly hardship, she is excused, overpowered by her circumstances. If it came from a religious concern, it was justified in itself, since she feared that people would speak ill of her and that she could not bear it patiently. As-Saʿdi adds a different emphasis: the wish was born of that alarming moment, and there was no good or benefit for her in it; the good and the benefit lay in what Allah decreed.",
            "bn": "মাআরিফুল কুরআন দুটো সম্ভাবনাই সামনে রাখে। কামনাটা যদি দুনিয়াবি কষ্ট থেকে এসে থাকে, তবে তিনি মাজুর, পরিস্থিতির চাপে তিনি অভিভূত ছিলেন। আর যদি দ্বীনি চিন্তা থেকে এসে থাকে, তবে তা নিজেই সংগত, কারণ তিনি ভয় পাচ্ছিলেন মানুষ তাঁর সম্পর্কে মন্দ বলবে আর তিনি ধৈর্যের সঙ্গে তা সইতে পারবেন না। সা'দী জোর দেন অন্য জায়গায়: কামনাটা জন্মেছিল সেই অস্থির করা মুহূর্ত থেকে, আর তাতে তাঁর জন্য কোনো কল্যাণ বা উপকার ছিল না। কল্যাণ আর উপকার ছিল আল্লাহ যা নির্ধারণ করেছিলেন, তার মধ্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Her Honour Left Untouched",
          "bn": "তাঁর মর্যাদায় দাগ নেই"
        },
        "p": [
          {
            "en": "Nothing in this verse lowers Maryam (AS). The Qur'an has already given her own words, that no man had touched her and that she had never been unchaste (19:20), and it says elsewhere that Allah chose her, purified her and chose her above the women of the worlds (3:42). Her cry under the palm is not weakness of faith exposed. It is a pure woman's dread of a false charge, recorded by Allah, who knew she was innocent and who would make the infant in her arms speak for her (19:29 and 19:30).",
            "bn": "এ আয়াতে মারইয়াম (আঃ)-এর মর্যাদা এতটুকু কমে না। কুরআন আগেই তাঁর নিজের কথা জানিয়েছে: কোনো পুরুষ তাঁকে স্পর্শ করেনি, আর তিনি কখনো অসতী ছিলেন না (১৯:২০)। অন্য জায়গায় কুরআন বলে, আল্লাহ তাঁকে বেছে নিয়েছেন, পবিত্র করেছেন, আর বিশ্বজগতের নারীদের উপর মর্যাদা দিয়েছেন (৩:৪২)। খেজুর গাছের নিচে তাঁর আর্তনাদ ঈমানের দুর্বলতা ফাঁস হয়ে যাওয়া নয়। এ এক পবিত্র নারীর মিথ্যা অপবাদের আতঙ্ক। আর তা লিখে রেখেছেন আল্লাহ, যিনি জানতেন তিনি নির্দোষ, আর যিনি তাঁর কোলের শিশুকে দিয়েই তাঁর পক্ষে কথা বলাবেন (১৯:২৯ ও ১৯:৩০)।"
          },
          {
            "en": "The people whose words she feared appear a few verses later, when they say she has brought something unheard of (19:27 and 19:28). The verse describes one woman's fear of one people's accusation at one moment in the story, and it licenses nothing against any living person or community, Jews and Christians today included. It is not a ground for polemic. Its gaze is on her, and on what a believer may feel when an hour weighs more than she can carry.",
            "bn": "যাদের মুখের কথাকে তিনি ভয় পাচ্ছিলেন, তারা আসে কয়েক আয়াত পরে, যখন তারা বলে, তুমি তো এক অদ্ভুত জিনিস নিয়ে এসেছ (১৯:২৭ ও ১৯:২৮)। আয়াতটি কাহিনির এক মুহূর্তে এক জনগোষ্ঠীর অপবাদ নিয়ে এক নারীর ভয়ের বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি বা খ্রিস্টান কারও বিরুদ্ধেই, এ আয়াত কিছুরই অনুমতি দেয় না। বিতর্কের হাতিয়ার বানানোর জন্যও এ আয়াত নয়। এর দৃষ্টি তাঁর দিকে। কোনো মুহূর্তের ভার যখন সামর্থ্যের বাইরে মনে হয়, তখন একজন মুমিন কী অনুভব করতে পারেন, আয়াত সেটাই দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pain Before Its Meaning",
          "bn": "অর্থ বোঝার আগের কষ্ট"
        },
        "p": [
          {
            "en": "Read the verse from inside her hour. The pain is real, the solitude is real, the fear of people's tongues is real, and nothing in front of her explains any of it. She cannot see that the child is the sign and mercy promised in 19:21, or that the decree was already settled. All she can see is the trunk she is holding. Then, at once, a voice calls to her from beneath her: do not grieve; your Lord has placed a stream beneath you (19:24). The answer was nearer than her despair.",
            "bn": "আয়াতটি তাঁর সেই মুহূর্তের ভেতর থেকে পড়ুন। ব্যথা সত্যি, একাকীত্ব সত্যি, মানুষের মুখের ভয়ও সত্যি। আর চোখের সামনে এমন কিছু নেই যা এর কোনোটার ব্যাখ্যা দেয়। তিনি দেখতে পাচ্ছেন না যে এই সন্তানই ১৯:২১ আয়াতে প্রতিশ্রুত নিদর্শন আর রহমত, আর ফয়সালা আগেই চূড়ান্ত হয়ে আছে। তিনি দেখছেন শুধু সেই কাণ্ড, যা আঁকড়ে ধরে আছেন। তারপরই নিচ থেকে এক কণ্ঠ তাঁকে ডাকে: দুঃখ কোরো না, তোমার রব তোমার নিচে এক ঝরনা বইয়ে দিয়েছেন (১৯:২৪)। তাঁর হতাশার চেয়ে জবাব ছিল আরও কাছে।"
          },
          {
            "en": "That is the lesson for anyone in pain that seems to have no meaning while it lasts. As-Saʿdi's line holds the key: the good lay in what was decreed, not in the wish to escape it. The feeling in the hour is not the measure of the hour. When the weight becomes too much, the Prophet ﷺ gave words that hand the choice back to Allah: keep me alive while life is better for me. Say them, hold on to what is in front of you, and wait for the call.",
            "bn": "যে কষ্ট চলার সময় অর্থহীন মনে হয়, তার ভেতর দিয়ে যাওয়া যে কারও জন্য এখানে শিক্ষা আছে। সা'দীর কথাতেই চাবিটা আছে: কল্যাণ ছিল আল্লাহর ফয়সালার মধ্যে, তা থেকে পালানোর কামনায় নয়। মুহূর্তের অনুভূতি দিয়ে মুহূর্তের মাপ হয় না। ভার যখন অসহ্য হয়ে ওঠে, নবী ﷺ এমন কথা শিখিয়ে দিয়েছেন যা সিদ্ধান্তটা আল্লাহর হাতে ফিরিয়ে দেয়: যতদিন বেঁচে থাকা আমার জন্য কল্যাণকর, ততদিন আমাকে বাঁচিয়ে রাখুন। কথাগুলো বলুন, সামনে যা আছে তা আঁকড়ে ধরুন, আর সেই ডাকের অপেক্ষা করুন।"
          }
        ]
      }
    ]
  },
  "19:25": {
    "sections": [
      {
        "h": {
          "en": "The Palm She Was Sent To",
          "bn": "যে খেজুর গাছের কাছে পাঠানো হলো"
        },
        "p": [
          {
            "en": "The pains of childbirth had driven Maryam (AS) to the trunk of a palm tree, and she had cried out that she wished she had died before this day and been wholly forgotten (19:23). A voice then called to her from below, telling her not to grieve and pointing to a stream her Lord had placed beneath her (19:24). The commentators dispute whether that voice was the angel or the newborn ʿIsa (AS), and this reflection does not try to settle it. What matters here is what comes next: a command about the palm.",
            "bn": "প্রসবের ব্যথা মারইয়াম (আঃ)-কে টেনে নিয়ে গিয়েছিল এক খেজুর গাছের কাণ্ডের কাছে। তিনি আর্তনাদ করে উঠেছিলেন, হায়, এই দিনের আগেই যদি মরে যেতাম, মানুষের মন থেকে একেবারে মুছে যেতাম (১৯:২৩)। তখন নিচের দিক থেকে এক ডাক এল: দুঃখ কোরো না, তোমার রব তোমার পায়ের নিচে একটি ঝরনা বইয়ে দিয়েছেন (১৯:২৪)। সেই ডাক ফেরেশতার ছিল নাকি সদ্যজাত ঈসা (আঃ)-এর, তা নিয়ে তাফসীরকারদের মতভেদ আছে; এই আলোচনা তা মীমাংসা করতে যায় না। এখানে দেখার বিষয় এর পরের কথা: খেজুর গাছ নিয়ে একটি আদেশ।"
          },
          {
            "en": "The order is startling in its plainness. 'And shake toward you the trunk of the palm tree; it will drop upon you ripe, fresh dates' (19:25). At-Tabari and al-Baghawi read the verb huzzi as simply 'move it, shake it.' Ibn Zayd glossed it that way, and al-Baghawi notes that the Arabs say hazzahu and hazza bihi, shook it, with or without the connecting particle. A woman at the very end of her strength is told not to wait for rescue but to take hold of a tree and pull it toward herself.",
            "bn": "আদেশটা এত সাদামাটা যে অবাক লাগে। 'খেজুর গাছের কান্ড ধরে তুমি তোমার দিকে নাড়া দাও, তা তোমার উপর তাজা পরিপক্ব খেজুর ফেলবে' (১৯:২৫)। তাবারী ও বাগাভী 'হুযযী' ক্রিয়াটির সোজা অর্থ করেন: নাড়াও, ঝাঁকাও। ইবন যায়দও এই ব্যাখ্যাই দিয়েছেন। বাগাভী আরও বলেন, আরবেরা 'হাযযাহু' আর 'হাযযা বিহি' দুটোই বলে; জোড়-অব্যয় থাকুক বা না থাকুক, মানে একই: নাড়ানো। শক্তি যাঁর একেবারে ফুরিয়ে এসেছে, সেই নারীকে উদ্ধারের অপেক্ষায় বসে থাকতে বলা হচ্ছে না। বলা হচ্ছে গাছটা ধরে নিজের দিকে টানতে।"
          },
          {
            "en": "One small feature of the wording drew comment. The verse says bi-jidhʿ, 'by the trunk,' with a particle that could have been left out. At-Tabari, al-Qurtubi and al-Baghawi all treat this baʾ as an added, emphatic particle, the difference between saying 'take the reins' and 'take by the reins.' The meaning is the same either way: lay your hand on the trunk and shake. The grammar does not soften the command; it only underlines that her own hand is the instrument here, and the effort is asked of her plainly.",
            "bn": "শব্দচয়নের একটা ছোট্ট দিক তাফসীরকারদের নজর কেড়েছে। আয়াতে আছে 'বিজিয্‌ই', অর্থাৎ 'কান্ড ধরে', আর এখানে যে অব্যয়টা আছে তা বাদ দিলেও চলত। তাবারী, কুরতুবী ও বাগাভী তিনজনেই এই 'বা'-কে বাড়তি অব্যয় ধরেন, যা কেবল কথায় জোর আনে, যেমন কেউ 'লাগাম ধরো' না বলে বলে 'লাগামটা ধরে ফেলো'। অর্থ দুভাবেই এক: কান্ডে হাত রাখো আর নাড়াও। ব্যাকরণ আদেশটাকে নরম করে না। বরং আরও জোর দিয়ে বোঝায়, কাজটা হবে তাঁর নিজের হাতেই, আর খাটুনিটা সোজাসুজি তাঁর কাছেই চাওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Kind Of Tree",
          "bn": "গাছটা কেমন ছিল"
        },
        "p": [
          {
            "en": "The mufassirun did not agree on what the tree was. Ibn ʿAbbas said it was a dry, withered trunk, and Abu Nahik said the same. Mujahid read it as a fruit-bearing palm and named the variety ʿajwa, while ath-Thawri reported from Abu Dawud al-Aʿma that it was the kind called ṣarfana. As-Suddi went further and said it was a cut length of trunk that became a whole palm again once she shook it. The reports are kept here as they stand, a genuine difference among the early authorities rather than a settled picture.",
            "bn": "গাছটা আসলে কী ছিল, তা নিয়ে মুফাসসিরগণ একমত হননি। ইবন আব্বাস বলেন, ওটা ছিল শুকনো, মরা এক কান্ড; আবু নাহিকও তা-ই বলেন। মুজাহিদের মতে ওটা ছিল ফলধরা খেজুর গাছ, আর জাতের নামও তিনি বলেন: 'আজওয়া'। সাওরী আবু দাউদ আল-আ'মা থেকে বর্ণনা করেন, ওটা ছিল 'সারফানা' নামের খেজুর। সুদ্দী আরও এগিয়ে বলেন, ওটা ছিল কেটে রাখা এক টুকরো কান্ড, যা নাড়া দিতেই আবার আস্ত খেজুর গাছ হয়ে গেল। বর্ণনাগুলো এখানে যেমন আছে তেমনই রাখা হলো। আদি আলেমদের মধ্যে এ নিয়ে সত্যিকারের মতভেদ ছিল, কোনো একটা ছবিতে সবাই একমত হননি।"
          },
          {
            "en": "Ibn Kathir weighed these and preferred a middle reading: outwardly it was a real tree, but not in its season of fruiting, as Wahb ibn Munabbih held. That is why the dates were a favour worth mentioning at all, food and drink set beside a woman who had nothing. At-Tabari, for his part, judged that the differing reports converge: whether one pictures the bare trunk shedding fruit or the whole palm doing so, the result the verse describes is one and the same, and the argument over it changes little.",
            "bn": "ইবন কাসীর এসব মত যাচাই করে মাঝামাঝি একটা ব্যাখ্যা পছন্দ করেন, যা ওয়াহব ইবন মুনাব্বিহেরও মত: বাহ্যত ওটা সত্যিকারের গাছই ছিল, তবে তখন ফল ধরার মৌসুম ছিল না। এ কারণেই খেজুরগুলো আলাদা করে উল্লেখ করার মতো অনুগ্রহ। যাঁর হাতে কিছুই ছিল না, তাঁর পাশেই রেখে দেওয়া হলো খাবার আর পানীয়। তাবারী আবার মনে করেন, ভিন্ন ভিন্ন বর্ণনা শেষে একই জায়গায় এসে মেলে। খালি কান্ড থেকে ফল ঝরল নাকি গোটা গাছ থেকে, যেভাবেই ভাবা হোক, আয়াত যে ফলের কথা বলে তা একই। তাই এ নিয়ে তর্কে তেমন কিছু বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shake, Though The Fruit Is Given",
          "bn": "নাড়ো, যদিও ফল তাঁরই দেওয়া"
        },
        "p": [
          {
            "en": "Here al-Qurtubi opens the deepest question in the verse. He says Allah ordered Maryam to shake the dry trunk so that she might see a further sign, the reviving of dead wood. Then he notes what some drew from it: provision, though it is decreed and certain, is still tied by Allah to some effort of the servant's own. He commanded her to shake the palm in order to bring the sign about, when that very sign could just as easily have come to her with no shaking at all.",
            "bn": "এখানেই কুরতুবী আয়াতের সবচেয়ে গভীর প্রশ্নটা তোলেন। তিনি বলেন, আল্লাহ মারইয়ামকে শুকনো কান্ডটা নাড়াতে বললেন, যাতে তিনি আরও একটি নিদর্শন দেখেন: মরা কাঠে প্রাণ ফিরে আসা। এরপর তিনি জানান, কেউ কেউ এখান থেকে একটা শিক্ষা নিয়েছেন: রিজিক তাকদীরে লেখা ও নিশ্চিত, তবু আল্লাহ তা বান্দার নিজের কিছু চেষ্টার সঙ্গে বেঁধে দিয়েছেন। নিদর্শনটা ঘটানোর জন্য আল্লাহ তাঁকে গাছ নাড়াতে বললেন, অথচ একটুও না নাড়ালেও সেই নিদর্শন একই রকম সহজে তাঁর কাছে আসতে পারত।"
          },
          {
            "en": "This is the balance the verse teaches. Al-Qurtubi calls the command to work for your provision the very way of Allah with His servants, and says plainly that it takes nothing away from reliance upon Him, against the claim of the ignorant among the would-be ascetics. Trust is not the stilling of the hand. He who could have fed her without her lifting a finger chose instead to let the fruit fall only after she reached out for the trunk and moved it with her own strength.",
            "bn": "আয়াতটা এই ভারসাম্যই শেখায়। কুরতুবী বলেন, রিজিকের জন্য খাটার হুকুম বান্দাদের সঙ্গে আল্লাহর চিরকালের রীতি। তিনি সাফ জানিয়ে দেন, এতে আল্লাহর উপর ভরসার কিছুই কমে না; যারা নিজেদের দুনিয়াবিমুখ সাধক বলে দাবি করে, তাদের মধ্যে কিছু মূর্খের ধারণা এর উল্টো। ভরসা মানে হাত গুটিয়ে বসে থাকা নয়। মারইয়াম একটা আঙুলও না নাড়ালেও যিনি তাঁকে খাওয়াতে পারতেন, তিনিই ঠিক করলেন: আগে মারইয়াম হাত বাড়িয়ে কান্ডটা ধরবেন, নিজের শক্তিতে নাড়াবেন, তারপরই ফল ঝরবে।"
          },
          {
            "en": "The lesson reaches past Maryam (AS). If the Provider Himself ties His gift to a movement of her hand, then work and trust were never opposites to be balanced against each other. The believer who plants, trades, studies or treats the sick is not showing a weaker faith than someone who waits empty-handed; he is doing exactly what Allah did with the mother of His prophet. To reach for the means is obedience, and the certainty that the outcome is God's is what keeps the reaching calm and free of panic.",
            "bn": "শিক্ষাটা মারইয়াম (আঃ)-কে ছাড়িয়ে আরও দূরে যায়। রিজিকদাতা নিজেই যদি তাঁর দান মারইয়ামের হাতের একটু নড়াচড়ার সঙ্গে বেঁধে দেন, তবে বোঝা যায়, খাটুনি আর ভরসা কখনোই পরস্পরবিরোধী ছিল না যে একটাকে আরেকটার সঙ্গে মেপে মেপে চলতে হবে। যে মুমিন চাষ করে, ব্যবসা করে, পড়াশোনা করে বা রোগীর চিকিৎসা করে, খালি হাতে বসে থাকা লোকের চেয়ে তার ঈমান দুর্বল নয়। সে বরং ঠিক সেটাই করছে, যা আল্লাহ তাঁর নবীর মায়ের সঙ্গে করেছেন। উপায় অবলম্বন করা আল্লাহর হুকুম মানারই অংশ। আর ফল আল্লাহর হাতে, এই বিশ্বাসই সেই চেষ্টাকে শান্ত রাখে, অস্থির হতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "When Provision Came Unasked",
          "bn": "না চাইতেই যখন রিজিক আসত"
        },
        "p": [
          {
            "en": "Al-Qurtubi sharpens the point with a contrast from Maryam's own earlier life. Before this, provision had reached her with no earning at all: 'whenever Zakariyya entered upon her the sanctuary, he found provision with her' (3:37). Fruit simply appeared beside her. Yet now, having given birth, she is told to shake a tree for her food. Something has changed between the two scenes, and al-Qurtubi's teachers offered a tender reading of what it was, one that turns the labour into a mercy rather than a loss.",
            "bn": "কুরতুবী মারইয়ামের আগের জীবনের সঙ্গে একটা তুলনা টেনে কথাটা আরও ধারালো করেন। আগে তাঁর রিজিক আসত কোনো উপার্জন ছাড়াই: 'যখনই যাকারিয়া মিহরাবে তার কাছে ঢুকতেন, তার কাছে রিজিক পেতেন' (৩:৩৭)। ফল আপনা থেকেই তাঁর পাশে হাজির থাকত। অথচ এখন, সন্তান প্রসবের পর, খাবারের জন্য তাঁকে গাছ নাড়াতে বলা হচ্ছে। দুই দৃশ্যের মাঝে কিছু একটা বদলে গেছে। কুরতুবীর উস্তাদেরা সেই বদলের এক কোমল ব্যাখ্যা দিয়েছেন, যাতে খাটুনিটা আর ক্ষতি থাকে না, হয়ে ওঠে রহমত।"
          },
          {
            "en": "When her heart was empty of all but her Lord, they said, Allah spared her limbs the toil and sent her sustenance directly. Once ʿIsa (AS) was born and her heart filled with love and care for him, she was returned to the ordinary way of His servants, the way of reaching for means. The lifting of the burden had matched the emptiness of the heart; the return of the labour matched a heart now full. Provision through effort was not a punishment but a homecoming to the normal path.",
            "bn": "তাঁরা বলেন, মারইয়ামের মন যখন রব ছাড়া আর সবকিছু থেকে খালি ছিল, তখন আল্লাহ তাঁকে হাত-পায়ের খাটুনি থেকে রেহাই দিয়ে সরাসরি রিজিক পাঠাতেন। ঈসা (আঃ)-এর জন্মের পর যখন তাঁর মন ছেলের ভালোবাসা আর চিন্তায় ভরে উঠল, তখন তাঁকে ফিরিয়ে আনা হলো বান্দাদের সাধারণ পথে, উপায় অবলম্বনের পথে। মন যখন খালি ছিল, বোঝাও তখন তুলে নেওয়া হয়েছিল; মন যখন ভরে উঠল, খাটুনিও ফিরে এল। খেটে রিজিক পাওয়া তাই শাস্তি ছিল না, ছিল চেনা পথে ঘরে ফেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ripe And Freshly Picked",
          "bn": "তাজা, সদ্য পাড়া খেজুর"
        },
        "p": [
          {
            "en": "The dates are described as ruṭaban janiyyan, and the commentators dwell on the second word. At-Tabari explains jani as 'taken fresh,' fruit plucked while it is still moist. Al-Qurtubi records the answer of Abu ʿAmr ibn al-ʿAlaʾ, who said jani means the fruit has not dried out, has not hardened, and has not been kept long away from the hand that picks it, and al-Qurtubi calls this the sound explanation. Al-Baghawi adds that jani is fruit which has reached its peak and come to the very hour of picking.",
            "bn": "খেজুরকে বলা হয়েছে 'রুতাবান জানিয়্যান', আর তাফসীরকারেরা দ্বিতীয় শব্দটা নিয়ে বিশেষ করে কথা বলেন। তাবারী 'জানী'-র অর্থ করেন 'তাজা অবস্থায় তোলা', অর্থাৎ রস থাকতে থাকতেই পাড়া ফল। কুরতুবী আবু আমর ইবনুল আলার জবাব উদ্ধৃত করেন: জানী মানে যে ফল শুকিয়ে যায়নি, শক্ত হয়নি, আর পাড়ার পর বেশিক্ষণ পড়েও থাকেনি। কুরতুবী একেই সঠিক ব্যাখ্যা বলেন। বাগাভী যোগ করেন, জানী সেই ফল যা পুরোপুরি পেকে ঠিক পাড়ার সময়ে এসে পৌঁছেছে।"
          },
          {
            "en": "As-Saʿdi keeps it to a handful of warm words: fresh, delicious, and beneficial. Al-Muyassar renders the sense as dates soft and just gathered, picked at that very moment. Ruṭab, the mufassirun note, are the soft ripe dates, not the dried tamr that is kept in storage. Nothing about the description is incidental. To a woman spent by labour, in a wilderness, out of the fruiting season, what falls is not a hard mouthful to be soaked and saved but the softest, freshest food a palm can give.",
            "bn": "সা'দী অল্প কয়েকটা দরদি শব্দেই কথাটা সারেন: তাজা, সুস্বাদু, উপকারী। মুয়াসসার অর্থ করেন: নরম, সদ্য তোলা খেজুর, ঠিক সেই মুহূর্তেই পাড়া। মুফাসসিরগণ বলেন, রুতাব হলো নরম পাকা খেজুর, তুলে রাখা শুকনো তামর নয়। এই বর্ণনার কিছুই অকারণে নয়। মারইয়াম তখন প্রসবের কষ্টে নিঃশেষ, চারপাশে বিরান প্রান্তর, ফলের মৌসুমও নয়। এমন সময় যা ঝরে পড়ল, তা ভিজিয়ে নরম করতে হয় বা তুলে রাখতে হয় এমন শক্ত খেজুর নয়, বরং খেজুর গাছ যা দিতে পারে তার মধ্যে সবচেয়ে নরম, সবচেয়ে তাজা খাবার।"
          }
        ]
      },
      {
        "h": {
          "en": "The Trunk Comes Back To Life",
          "bn": "মরা কান্ডে ফিরে আসা প্রাণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi preserves a vivid picture from Ibn ʿAbbas of how the barren trunk answered her hand. It was decayed wood; when she shook it she looked up and saw the fronds sprout, then the flowering spadix break out from between them, then the small dates form green, redden, and ripen, all in the space of a single glance. And the ripe dates fell before her without one of them bruising as it landed. Dead wood carried living fruit in the time it takes to blink an eye.",
            "bn": "কুরতুবী ইবন আব্বাস থেকে একটা জীবন্ত ছবি তুলে ধরেন: বন্ধ্যা কান্ডটা কীভাবে মারইয়ামের হাতের ছোঁয়ায় সাড়া দিল। কান্ডটা ছিল পচা কাঠ। নাড়া দিতেই তিনি উপরে তাকিয়ে দেখলেন, পাতা গজাচ্ছে, তারপর পাতার ফাঁক থেকে ফুলের মঞ্জরি বেরোচ্ছে, তারপর ছোট ছোট খেজুর ধরল, সবুজ থেকে লাল হলো, পেকে গেল, সবই এক পলকের মধ্যে। আর পাকা খেজুরগুলো তাঁর সামনে ঝরে পড়ল, মাটিতে পড়ে একটাও থেঁতলে গেল না। চোখের পলক ফেলতে যতক্ষণ লাগে, ততক্ষণেই মরা কাঠে জীবন্ত ফল ধরল।"
          },
          {
            "en": "The reciters of old differed over whether the verb of dropping belonged to the trunk or to the whole palm, and al-Qurtubi lists the readings the grammarians recorded. At-Tabari, surveying them, said they meet in one meaning, for if the trunk sheds ripe dates while it stands, then the palm has shed them too. Wahb ibn Munabbih even placed the event in winter, far outside the season of dates, so that the whole scene declares a single thing: this fruit is a sign given, not a harvest gathered.",
            "bn": "পুরনো কারিগণ মতভেদ করেছেন, ঝরে পড়ার ক্রিয়াটা কান্ডের নাকি গোটা গাছের, আর কুরতুবী ব্যাকরণবিদদের লিপিবদ্ধ পাঠগুলো সাজিয়ে দেন। তাবারী সেগুলো পর্যালোচনা করে বলেন, সবই একই অর্থে মেলে, কারণ কান্ড দাঁড়িয়ে থেকেই যদি পাকা খেজুর ঝরায়, তবে গাছও তা ঝরিয়েছে। ওয়াহব ইবন মুনাব্বিহ ঘটনাটিকে শীতকালেও রাখেন, খেজুরের মৌসুম থেকে বহু দূরে, যাতে গোটা দৃশ্য একটি কথাই ঘোষণা করে: এই ফল দেওয়া এক নিদর্শন, কুড়ানো ফসল নয়।"
          },
          {
            "en": "There is a quiet fitness in the sign. A trunk with no life in it brings forth fresh fruit at a word, in the same hours that a woman with no husband has brought forth a child at His word. The commentators do not press the parallel, yet the verse sets the two side by side: the palm and the newborn, each a life where the ordinary course of things allowed for none. Maryam (AS) is being fed by the very kind of miracle she has just lived through herself.",
            "bn": "নিদর্শনটার মধ্যে একটা নীরব মিল আছে। যে কান্ডে প্রাণ নেই, তা এক কথায় তাজা ফল দিচ্ছে; আর ঠিক সেই সময়েই স্বামী ছাড়া এক নারী আল্লাহর কথায় সন্তান জন্ম দিয়েছেন। তাফসীরকারেরা এই মিলের উপর জোর দেন না, তবু আয়াত দুটোকে পাশাপাশি রেখেছে: খেজুর গাছ আর সদ্যোজাত শিশু। স্বাভাবিক নিয়মে দুটোর কোনোটিতেই প্রাণ আসার কথা ছিল না। মারইয়াম (আঃ)-কে খাওয়ানো হচ্ছে ঠিক সেই ধরনের মুজিজা দিয়ে, যা তিনি এইমাত্র নিজের জীবনে দেখে এলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Dates For The One In Childbirth",
          "bn": "প্রসূতির জন্য খেজুর"
        },
        "p": [
          {
            "en": "Several of the early commentators tie the choice of dates to the body of a woman in labour. ʿAmr ibn Maymun, having recited this verse, said there is nothing better for a woman in childbed than dates, fresh and dried alike; at-Tabari and Ibn Kathir both carry his words. Ar-Rabiʿ ibn Khuthaym said the like: nothing is better for the woman in childbirth than fresh dates, and had Allah known of anything better for her, He would have fed it to Maryam (AS) herself.",
            "bn": "আদি তাফসীরকারদের কয়েকজন খেজুর বেছে নেওয়ার কারণ খুঁজেছেন প্রসূতির শরীরের প্রয়োজনে। আমর ইবন মায়মূন এই আয়াত পড়ে বলেন, প্রসূতির জন্য খেজুরের চেয়ে ভালো কিছু নেই, তাজা হোক বা শুকনো। তাবারী আর ইবন কাসীর দুজনেই তাঁর কথাটি উল্লেখ করেছেন। রাবী ইবন খুসাইমও একই রকম বলেন: প্রসূতির জন্য তাজা খেজুরের চেয়ে ভালো কিছু নেই; আল্লাহ যদি এর চেয়ে ভালো কিছু জানতেন, তবে মারইয়াম (আঃ)-কে সেটাই খাওয়াতেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both record ar-Rabiʿ's saying, and al-Qurtubi links it to the later custom of giving dates to a mother and of taḥnik, softening a date for a newborn's mouth. These are the words of the early Muslims read alongside the verse, not sayings the mufassirun trace back to the Prophet ﷺ. It is worth stating plainly: none of the tafsir gathered here attaches a sound, elevated Prophetic hadith directly to this verse, and nothing beyond what the sources give has been claimed above.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই রাবীর কথাটি লিপিবদ্ধ করেছেন। কুরতুবী একে পরের যুগের রীতির সঙ্গে জুড়ে দেন: প্রসূতি মাকে খেজুর খাওয়ানো, আর তাহনীক, মানে খেজুর নরম করে নবজাতকের মুখে দেওয়া। এগুলো আদি মুসলিমদের কথা, তাঁরা আয়াতটির সঙ্গে মিলিয়ে বলেছেন; মুফাসসিররা এগুলোকে নবী ﷺ পর্যন্ত পৌঁছান না। সোজাসুজি বলে রাখা দরকার: এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে সরাসরি কোনো সহীহ মারফূ হাদিস জোড়ে না। আর সূত্রে যা আছে, তার বেশি কিছু উপরে দাবি করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Shaking Teaches",
          "bn": "নাড়া দেওয়া যা শেখায়"
        },
        "p": [
          {
            "en": "Return to the tenderness of the whole scene. Maʿarif al-Qurʾan notes the order of the gifts: water is named first, in the stream beneath her, and then the food to eat, the dates above her. Ibn Kathir says simply that Allah blessed her with food and drink in her hour of need. To a woman who had just wished herself dead, the answer from her Lord was not a reproach but a cool stream and soft fruit, placed exactly where a worn-out body would reach them without straining.",
            "bn": "এবার গোটা দৃশ্যের কোমলতার দিকে ফিরে তাকাই। মাআরিফুল কুরআন দানগুলোর ক্রম ধরিয়ে দেয়: আগে পানির কথা, তাঁর পায়ের নিচে বয়ে চলা ঝরনা; তারপর খাবারের কথা, মাথার উপরের খেজুর। ইবন কাসীর সোজা বলেন, প্রয়োজনের মুহূর্তে আল্লাহ তাঁকে খাবার আর পানীয় দিয়ে অনুগ্রহ করলেন। যিনি একটু আগেই নিজের মৃত্যু কামনা করেছিলেন, তাঁর রবের জবাব তিরস্কার ছিল না। জবাব ছিল শীতল ঝরনা আর নরম ফল, রাখা ঠিক সেখানে, যেখানে ক্লান্ত শরীর বেশি কষ্ট না করেই হাত বাড়িয়ে নাগাল পায়।"
          },
          {
            "en": "Al-Qurtubi records that Ṭalḥa ibn Sulayman found two mercies together in the stream and the dates: one for the body, its food and drink, and another for the heart, the comfort of watching two miracles unfold before her. That is the shape of the verse for anyone who reads it. The command to shake is real, and so is the certainty that the fruit is His to give. Reliance does not empty the hand; it steadies it, and lets it reach for the trunk that stands in front of it.",
            "bn": "কুরতুবী লিখেছেন, তালহা ইবন সুলায়মান ঝরনা আর খেজুরে একসঙ্গে দুটি রহমত দেখতে পান: একটি শরীরের জন্য, তার খাবার আর পানীয়; আরেকটি মনের জন্য, চোখের সামনে দুটি মুজিজা ঘটতে দেখার প্রশান্তি। যে-ই এ আয়াত পড়ুক, আয়াতের শিক্ষা তার কাছে এটাই। নাড়া দেওয়ার হুকুম সত্যি, আবার এটাও সত্যি যে ফল দেওয়া তাঁরই হাতে। ভরসা হাত গুটিয়ে নিতে বলে না; বরং হাতকে স্থির রাখে, আর সামনে দাঁড়ানো কান্ডটার দিকে হাত বাড়াতে দেয়।"
          }
        ]
      }
    ]
  },
  "19:28": {
    "sections": [
      {
        "h": {
          "en": "Spoken Over a Silent Woman",
          "bn": "নীরব এক নারীর সামনে"
        },
        "p": [
          {
            "en": "The verse carries on the words of Maryam's people. She has come back carrying her child (19:27), bound by a vow to speak to no one that day (19:26), and they have already called what she brought a monstrous thing. Now they press the point: ya ukhta Haruna, O sister of Harun, ma kana abuki imra'a saw'in wa ma kanat ummuki baghiyya, your father was not a man of evil, nor was your mother unchaste. Every word here is theirs. She answers none of it herself.",
            "bn": "আয়াতটি মারইয়াম (আঃ)-এর সম্প্রদায়ের কথারই ধারাবাহিকতা। তিনি সন্তান কোলে নিয়ে ফিরেছেন (১৯:২৭)। সেদিন কারও সঙ্গে কথা না বলার মানত তাঁর উপর (১৯:২৬)। লোকেরা আগেই বলে দিয়েছে, তুমি এক সাংঘাতিক কাণ্ড করে এনেছ। এবার তারা কথাটা আরও চেপে ধরে: ইয়া উখতা হারূনা, মা কানা আবূকিমরাআ সাওইন ওয়া মা কানাত উম্মুকি বাগিয়্যা। হে হারূনের বোন, তোমার বাবা খারাপ লোক ছিলেন না, তোমার মা-ও অসতী ছিলেন না। এখানে প্রতিটি শব্দ তাদের। তিনি নিজে এর একটিরও জবাব দেন না।"
          },
          {
            "en": "The charge is false, and the Qur'an answers it at once. She points to the child (19:29), and he speaks: I am the servant of Allah (19:30). Ibn Kathir, in the English abridgement, says that at this moment they were slandering her and falsely accusing her of a horrendous act, and he reads the child's words in 19:30 as a declaration of his mother's innocence from what was laid against her. Elsewhere the Qur'an itself calls what was said against Maryam a great slander (4:156).",
            "bn": "অভিযোগটা মিথ্যা, আর কুরআন সঙ্গে সঙ্গেই তার জবাব দেয়। তিনি শিশুটির দিকে ইশারা করেন (১৯:২৯), আর শিশু কথা বলে ওঠে: আমি আল্লাহর বান্দা (১৯:৩০)। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ বলে, ঠিক তখন তারা তাঁর নামে অপবাদ রটাচ্ছিল, জঘন্য এক কাজের মিথ্যা অভিযোগ তুলছিল। ১৯:৩০ আয়াতে শিশুর কথাগুলোকে তিনি দেখেন মায়ের নির্দোষিতার ঘোষণা হিসেবে, তাঁর উপর যা চাপানো হয়েছিল তা থেকে মুক্তি হিসেবে। অন্য জায়গায় কুরআন নিজেই মারইয়ামের বিরুদ্ধে বলা কথাকে বলেছে গুরুতর অপবাদ (৪:১৫৬)।"
          },
          {
            "en": "So this article spends little time on the accusation itself. What the commentators discuss at length is something else: who this Harun was, and why her people reached for her family in order to shame her. The second question also carries the verse's lesson, because it shows how a household's good name can be turned against one of its own, and what a believer owes that name in return.",
            "bn": "তাই এ লেখায় অভিযোগটা নিয়ে বেশি সময় দেওয়া হবে না। তাফসীরকারেরা বিস্তারিত আলোচনা করেছেন অন্য বিষয়ে। এই হারূন কে, আর তাঁকে লজ্জা দিতে লোকেরা কেন তাঁর পরিবারকে টেনে আনল। দ্বিতীয় প্রশ্নেই আছে আয়াতের শিক্ষা। একটা ঘরের সুনাম কীভাবে সেই ঘরেরই একজনের বিরুদ্ধে ব্যবহার করা যায়, আর বিনিময়ে সেই সুনামের প্রতি একজন মুমিনের কী দায়, এখানে তা দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was This Harun",
          "bn": "এই হারূন কে ছিলেন"
        },
        "p": [
          {
            "en": "At-Tabari opens by saying that the people of interpretation differed over why she was called sister of Harun, and who this Harun was. Al-Qurtubi begins the same way: people differed over the meaning of this brotherhood, and over who Harun is. The books fetched for this verse give several answers. The first answer, and the most widely carried, comes from Qatada: Harun was a righteous man of Maryam's own time.",
            "bn": "তাবারী শুরুতেই বলেন, তাঁকে কেন হারূনের বোন বলা হলো আর এই হারূন কে, তা নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। কুরতুবীও একইভাবে শুরু করেন: এই ভ্রাতৃত্বের অর্থ কী আর হারূন কে, তা নিয়ে মানুষ ভিন্ন ভিন্ন কথা বলেছে। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তাতে কয়েকটি জবাব পাওয়া যায়। প্রথম জবাব, যা সবচেয়ে বেশি তাফসীরে এসেছে, কাতাদার: হারূন ছিলেন মারইয়াম (আঃ)-এর নিজের যুগের এক নেককার মানুষ।"
          },
          {
            "en": "In at-Tabari's first report from Qatada, Harun was a righteous man among the Children of Israel, and they likened her to him: O you who resemble Harun in righteousness. A longer report adds that he was a man who set things right and was loved in his clan, not Harun the brother of Musa (AS) but another Harun. Qatada says it was mentioned to us that forty thousand men of the Children of Israel, each of them named Harun, followed his bier. Al-Baghawi carries the same detail as something reported.",
            "bn": "কাতাদা থেকে তাবারীর প্রথম বর্ণনায় হারূন বানী ইসরাঈলের এক নেককার লোক, আর লোকেরা মারইয়ামকে তাঁর সঙ্গে তুলনা করেছিল: নেকিতে হারূনের মতো যে মেয়ে। আরেকটি দীর্ঘ বর্ণনায় আছে, তিনি ছিলেন সংশোধনকারী, নিজের গোত্রে সবার প্রিয়। তিনি মূসা (আঃ)-এর ভাই হারূন নন, অন্য এক হারূন। কাতাদা বলেন, আমাদের কাছে বলা হয়েছে, তাঁর মৃত্যুর দিন বানী ইসরাঈলের চল্লিশ হাজার মানুষ তাঁর জানাযার পেছনে চলেছিল, যাদের প্রত্যেকের নাম ছিল হারূন। বাগাভীও এ বিবরণ আনেন বর্ণিত কথা হিসেবে।"
          },
          {
            "en": "Al-Qurtubi gives Qatada's view in a fuller form. There was in that time a worshipper among the Children of Israel, devoted wholly to Allah, called Harun, and they ascribed her to his brotherhood because she had been on his path, dedicated to serving the house of worship. The sense is: you, a righteous woman, were not fit for this. At-Tabari adds Ibn Zayd's short gloss, a name that matched a name, since many nations lay between Harun and them. The Muyassar adopts this reading outright: O sister of the righteous man Harun.",
            "bn": "কুরতুবী কাতাদার মত আরও খুলে বলেন। সে যুগে বানী ইসরাঈলে হারূন নামে এক আবেদ ছিলেন, যিনি পুরোপুরি আল্লাহর ইবাদতে ডুবে থাকতেন। মারইয়াম আগে থেকে তাঁরই পথে ছিলেন, ইবাদতখানার খেদমতে নিজেকে উৎসর্গ করেছিলেন। তাই লোকেরা তাঁকে ওই আবেদের বোন বলে ডাকল। কথার মানে: তোমার মতো নেককার নারীর তো এমন কাজ মানায় না। তাবারী এর সঙ্গে ইবন যায়দের ছোট্ট ব্যাখ্যাটি জুড়ে দেন: এক নামের সঙ্গে আরেক নামের মিল, কারণ হারূন আর তাঁদের মাঝে বহু জাতি গত হয়েছে। মুয়াসসার সরাসরি এ অর্থই নেয়: হে নেককার হারূনের বোন।"
          }
        ]
      },
      {
        "h": {
          "en": "Kin by Blood, or by Likeness",
          "bn": "রক্তের ভাই, নাকি মিলের"
        },
        "p": [
          {
            "en": "A second answer keeps Harun the prophet but reads sister as descent. As-Suddi, in at-Tabari, al-Baghawi and al-Qurtubi, says she was of the line of Harun the brother of Musa (AS), as you say to a man of Tamim, O brother of Tamim. Ibn Kathir gives this from ʿAli ibn Abi Talha and as-Suddi together. Al-Qurtubi relays az-Zamakhshari: a thousand years or more lay between them, so no one should imagine her the sister of Musa and Harun; if the link holds, it is through descent.",
            "bn": "দ্বিতীয় জবাবে হারূন নবী হারূনই, তবে বোন মানে বংশধর। তাবারী, বাগাভী আর কুরতুবীতে সুদ্দীর কথা আছে: তিনি ছিলেন মূসা (আঃ)-এর ভাই হারূনের বংশের মেয়ে। তামীম গোত্রের লোককে যেমন বলা হয়, হে তামীমের ভাই। ইবন কাসীর কথাটি আনেন আলী ইবন আবী তালহা আর সুদ্দী দুজনের নামে। কুরতুবী যামাখশারীর বক্তব্য উদ্ধৃত করেন: তাঁদের মাঝে হাজার বছর বা তারও বেশি সময়ের ব্যবধান। তাই কেউ যেন না ভাবে মারইয়াম ছিলেন মূসা ও হারূনের বোন। সম্পর্ক যদি থেকেই থাকে, তা বংশের সূত্রে।"
          },
          {
            "en": "A third answer makes the brother real. Al-Qurtubi and al-Baghawi both give al-Kalbi's view: she had a brother through her father named Harun, the finest man among the Children of Israel. Al-Qurtubi explains that the name was common among them, taken for the blessing of Harun the brother of Musa (AS). As-Saʿdi takes this as the apparent meaning: a true brother of hers, named after a prophet, as they used to name, and not Harun son of ʿImran, since many generations lay between the two.",
            "bn": "তৃতীয় জবাবে ভাইটি আসল ভাই। কুরতুবী আর বাগাভী দুজনেই কালবীর মত আনেন: বাবার দিক থেকে তাঁর হারূন নামে এক ভাই ছিল, বানী ইসরাঈলের সবচেয়ে ভালো মানুষ। কুরতুবী ব্যাখ্যা করেন, ওদের মধ্যে নামটা খুব প্রচলিত ছিল। মূসা (আঃ)-এর ভাই হারূনের নামের বরকত পাওয়ার আশায় লোকেরা এ নাম রাখত। সা'দীর মতে আয়াতের বাহ্যিক অর্থ এটাই। হারূন ছিলেন তাঁর সত্যিকারের ভাই, নবীর নামে যাঁর নাম রাখা হয়েছিল, কারণ ওরা নবীদের নামে নাম রাখত। ইনি ইমরানের ছেলে হারূন নন, কারণ দুজনের মাঝে বহু প্রজন্মের ব্যবধান।"
          },
          {
            "en": "Al-Baghawi reads it the other way. O sister of Harun means O you who resemble Harun; it is not brotherhood of lineage, just as the wasteful are called brothers of the devils (17:27), meaning their likes. Ibn Kathir opens on the same note, O you who resemble Harun in worship, and al-Qurtubi's first view has the brother of Musa (AS) in mind: we thought you were like Harun in devotion. So the difference stands: a blood brother for al-Kalbi and as-Saʿdi, a likeness for al-Baghawi and Qatada, descent for as-Suddi.",
            "bn": "বাগাভী ঠিক উল্টো দিক থেকে পড়েন। হে হারূনের বোন মানে হারূনের মতো যে নারী। এটা বংশের ভ্রাতৃত্ব নয়, যেমন অপচয়কারীদের বলা হয়েছে শয়তানের ভাই (১৭:২৭), মানে তাদের মতো। ইবন কাসীরও এই সুরেই শুরু করেন: ইবাদতে হারূনের সঙ্গে যার মিল। কুরতুবীর উল্লেখ করা প্রথম মতে হারূন মূসা (আঃ)-এর ভাই, আর কথার মানে: আমরা ভাবতাম তুমি ইবাদতে হারূনের মতো। ফলে মতভেদটা থেকেই যায়। কালবী আর সা'দীর কাছে তিনি রক্তের ভাই, বাগাভী আর কাতাদার কাছে মিলের সম্পর্ক, সুদ্দীর কাছে বংশের সম্পর্ক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Carried From Najran",
          "bn": "নাজরান থেকে আনা প্রশ্ন"
        },
        "p": [
          {
            "en": "One sound report bears directly on this verse. Muslim records it in his Sahih (2135): \"Mughira b. Shu'ba reported: When I came to Najran, they (the Christians of Najran) asked me: You read \"O sister of Harun\" (i. e. Hadrat Maryam) in the Qur'an, whereas Moses was born much before Jesus. When I came back to Allah's Messenger (ﷺ) I asked him about that, whereupon he said: The (people of the old age) used to give names (to their persons) after the names of Apostles and pious persons who had gone before them.\"",
            "bn": "এ আয়াতের সঙ্গে সরাসরি যুক্ত একটি সহীহ বর্ণনা আছে। মুসলিম তাঁর সহীহ গ্রন্থে (২১৩৫) এনেছেন। মুগীরা ইবন শু'বা (রাঃ) বলেন: আমি নাজরানে গেলে তারা আমাকে জিজ্ঞেস করল, তোমরা তো পড়ো 'হে হারূনের বোন', অথচ মূসা ছিলেন ঈসার এত এত কাল আগে। আল্লাহর রাসূল ﷺ-এর কাছে ফিরে এসে আমি তাঁকে বিষয়টি জিজ্ঞেস করলাম। তিনি বললেন: তারা তাদের আগের নবী ও নেককারদের নামে নাম রাখত।"
          },
          {
            "en": "Muslim places it in his Sahih, and the report carries no further grading from him. Al-Baghawi narrates it through his own chain running back to Muslim, at-Tabari through ʿAbdullah ibn Idris, and al-Qurtubi cites it as in Sahih Muslim. At-Tabari settles the question on it: the correct view is what came in the report from the Messenger of Allah ﷺ, and that she was linked by the name to a man of her own people. Al-Qurtubi draws a ruling from it: naming children after the prophets is permitted.",
            "bn": "মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, এর বাইরে তিনি আলাদা কোনো মান উল্লেখ করেননি। বাগাভী নিজের সনদে মুসলিম পর্যন্ত পৌঁছে বর্ণনাটি আনেন, তাবারী আনেন আবদুল্লাহ ইবন ইদরীসের সূত্রে, আর কুরতুবী একে সহীহ মুসলিমের বর্ণনা বলে উল্লেখ করেন। তাবারী এর উপর ভিত্তি করেই প্রশ্নের মীমাংসা করেন। তাঁর মতে সঠিক কথা সেটাই, যা আল্লাহর রাসূল ﷺ থেকে বর্ণনায় এসেছে: মারইয়ামকে তাঁর নিজের সম্প্রদায়ের এক লোকের নামের সঙ্গে যুক্ত করা হয়েছিল। কুরতুবী এ থেকে একটা মাসআলাও বের করেন: নবীদের নামে সন্তানের নাম রাখা জায়েয।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the saying can be read in two ways. Either Maryam (AS) was linked to Harun the prophet because she was of his line, or the Harun meant was her own brother, named after the prophet out of reverence, in which case sister keeps its literal sense. What the report rules out, on every reading, is that she was the sister of the prophet Harun himself. Which of the remaining readings is meant, it leaves to the commentators.",
            "bn": "মাআরিফুল কুরআন বলে, রাসূল ﷺ-এর কথাটি দুইভাবে বোঝা যায়। হয় মারইয়াম (আঃ)-কে নবী হারূনের সঙ্গে যুক্ত করা হয়েছে, কারণ তিনি ছিলেন তাঁর বংশধর। নয়তো এখানে হারূন মানে তাঁর নিজের ভাই, যাঁর নাম শ্রদ্ধাভরে নবীর নামে রাখা হয়েছিল। সে ক্ষেত্রে বোন শব্দটি আক্ষরিক অর্থেই থাকে। যে ব্যাখ্যাই ধরা হোক, বর্ণনাটি একটা কথা বাতিল করে দেয়: তিনি নবী হারূনের নিজের বোন ছিলেন না। বাকি ব্যাখ্যাগুলোর কোনটি উদ্দেশ্য, তা বর্ণনাটি তাফসীরকারদের আলোচনার উপরই ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings Firmly Refused",
          "bn": "দুটি মত, যা নাকচ হয়েছে"
        },
        "p": [
          {
            "en": "Ibn Kathir reports, through Ibn Abi Hatim, that Muhammad ibn Kaʿb al-Qurazi took the words literally: she was the full sister of Harun and of Musa (AS), the sister who followed the infant Musa from a distance (28:11). Ibn Kathir calls this a sheer error. Allah says He sent ʿIsa (AS) after the messengers, so he was the last prophet sent before Muhammad ﷺ. And Dawud (AS) came after Musa (AS), as 2:246 and 2:251 show; on al-Qurazi's view ʿIsa would have come before Dawud and Sulayman.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে জানান, মুহাম্মাদ ইবন কা'ব কুরাযী কথাটাকে আক্ষরিক অর্থে নিয়েছিলেন। তাঁর মতে মারইয়াম ছিলেন হারূন ও মূসা (আঃ)-এর আপন বোন, সেই বোন যিনি দূর থেকে শিশু মূসার পিছু পিছু গিয়েছিলেন (২৮:১১)। ইবন কাসীর একে বলেন নিছক ভুল। আল্লাহ জানিয়েছেন, তিনি রাসূলদের পরে ঈসা (আঃ)-কে পাঠিয়েছেন। তাই মুহাম্মাদ ﷺ-এর আগে তিনিই শেষ প্রেরিত নবী। আবার দাউদ (আঃ) এসেছেন মূসা (আঃ)-এর পরে, ২:২৪৬ আর ২:২৫১ আয়াত তা দেখায়। কুরাযীর কথা মানলে ঈসাকে দাউদ ও সুলাইমানেরও আগে ধরতে হয়।"
          },
          {
            "en": "He supports the point with a hadith of al-Bukhari, which is about ʿIsa (AS) in general and not about this verse. Al-Bukhari records (3442) from Abu Hurayra: \"I heard Allah's Messenger (ﷺ) saying, 'I am the nearest of all the people to the son of Mary, and all the prophets are paternal brothers, and there has been no prophet between me and him (i.e. Jesus).'\" Ibn Kathir then explains what misled al-Qurazi: a Torah passage in which Maryam daughter of ʿImran, sister of Musa and Harun, beats the tambourine after the sea crossing.",
            "bn": "কথাটির পক্ষে তিনি বুখারীর একটি হাদীস আনেন। হাদীসটি সাধারণভাবে ঈসা (আঃ) সম্পর্কে, এ আয়াত সম্পর্কে নয়। বুখারী (৩৪৪২) আবূ হুরাইরা (রাঃ) থেকে বর্ণনা করেন: আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, মানুষের মধ্যে আমিই মারইয়ামের ছেলের সবচেয়ে নিকটজন। নবীরা সবাই এক বাবার সন্তান, ভাই ভাই। আমার আর তাঁর মাঝে কোনো নবী নেই। এরপর ইবন কাসীর ব্যাখ্যা করেন কুরাযী কোথা থেকে ভুল বুঝেছিলেন। তাওরাতের এক জায়গায় আছে, সাগর পার হওয়ার পর মূসা ও হারূনের বোন ইমরানকন্যা মারইয়াম দফ বাজাচ্ছিলেন।"
          },
          {
            "en": "Al-Qurazi took that Maryam for the mother of ʿIsa, which Ibn Kathir calls a slip and a grave mistake: she merely bore the same name, for they named themselves after their prophets and righteous people. The second refused reading made Harun a notorious sinner of her time, so that the name was an insult. At-Tabari gives it under others said, without naming them; Ibn Kathir has Ibn Abi Hatim report it from Saʿid ibn Jubayr. Al-Qurtubi answers that the sound hadith refutes it, an explicit text that leaves no room for argument.",
            "bn": "কুরাযী সেই মারইয়ামকেই ঈসা (আঃ)-এর মা ভেবে বসেছিলেন। ইবন কাসীরের ভাষায় এটা পদস্খলন ও মারাত্মক ভুল। ঈসার মা শুধু একই নাম বহন করতেন, কারণ লোকেরা তাদের নবী ও নেককারদের নামে নাম রাখত। নাকচ হওয়া দ্বিতীয় মতটি হারূনকে বানায় সে যুগের এক কুখ্যাত পাপী, যাতে নামটা হয়ে যায় গালি। তাবারী এটা আনেন 'অন্যরা বলেছেন' বলে, কারও নাম না নিয়ে। ইবন কাসীরের বর্ণনায় ইবন আবী হাতিম এটি সাঈদ ইবন জুবাইর থেকে এনেছেন। কুরতুবীর জবাব: সহীহ হাদীস এ মতকে খণ্ডন করে, আর তা এমন স্পষ্ট দলিল যার পরে কারও কোনো কথা চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Father, a Mother, Two Denials",
          "bn": "বাবা, মা আর দুটি অস্বীকার"
        },
        "p": [
          {
            "en": "The second half names her parents. At-Tabari glosses imraʾa sawʾ as a man of evil who commits indecencies, and baghiyy, through as-Suddi, as a woman who commits zina. Al-Baghawi names the father as ʿImran and the mother as Hanna, and cites Ibn ʿAbbas glossing a man of evil as one who commits zina. At-Tabari also notes a point of grammar: the verse says baghiyy, not baghiyya with the feminine ending, because the word describes women only, and so behaves like haʾid, menstruating, and taliq, divorced.",
            "bn": "আয়াতের দ্বিতীয় অংশে তাঁর বাবা-মায়ের কথা। তাবারী ইমরাআ সাওয়ের অর্থ করেন এমন খারাপ লোক, যে অশ্লীল কাজ করে। আর সুদ্দীর সূত্রে বাগিয়্যের অর্থ করেন ব্যভিচারিণী। বাগাভী বাবার নাম বলেন ইমরান, মায়ের নাম হান্না, আর ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: খারাপ লোক মানে ব্যভিচারী। তাবারী একটি ব্যাকরণের দিকও দেখান। আরবীতে শব্দটি স্ত্রীলিঙ্গের বাড়তি চিহ্ন ছাড়াই এসেছে, কারণ এ গুণ কেবল নারীর বেলায় বলা হয়। হায়েয অবস্থার নারী বা তালাকপ্রাপ্তা নারী বোঝাতে যে শব্দ, তার মতোই এর ব্যবহার।"
          },
          {
            "en": "The word has come before in this surah. When the angel brought her the news, Maryam (AS) said: how can I have a boy, when no man has touched me and I have not been baghiyy (19:20)? Her people now use against her the very word she had already denied. Ibn Kathir gives their reasoning: you are from a good and pure house, known for righteousness, worship and restraint, so how did this come from you? As-Saʿdi adds that offspring mostly follow each other in goodness and its opposite, so they marvelled, going by what was in their hearts.",
            "bn": "শব্দটা এ সূরায় আগেও এসেছে। ফেরেশতা যখন সুসংবাদ নিয়ে এলেন, মারইয়াম (আঃ) বলেছিলেন: আমার ছেলে হবে কীভাবে, কোনো পুরুষ তো আমাকে স্পর্শ করেনি, আর আমি বাগিয়্যও নই (১৯:২০)। যে শব্দ তিনি আগেই নিজের সম্পর্কে অস্বীকার করেছিলেন, তাঁর লোকেরা এখন সেটাই তাঁর দিকে ছুড়ে দিচ্ছে। ইবন কাসীর তাদের যুক্তিটা তুলে ধরেন: তুমি তো ভালো ও পবিত্র ঘরের মেয়ে, যে ঘর নেকি, ইবাদত আর দুনিয়াবিমুখতার জন্য পরিচিত। তোমার কাছ থেকে এটা কীভাবে হলো? সা'দী যোগ করেন, ভালো-মন্দে বংশধরেরা সাধারণত একে অন্যের মতোই হয়। তাই মনে যা ছিল সে অনুযায়ী তারা অবাক হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hint That Accuses",
          "bn": "ইঙ্গিতে তোলা অভিযোগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the shape of their sentence closely. The meaning is: neither your father nor your mother was given to such a deed, so how have you come with it? This, he says, is an insinuation that does the work of an open statement, and in his school such insinuation brings the legal penalty for slander, a matter he defers to Surat an-Nur. They never name the act. They praise her parents, and the praise itself is the charge.",
            "bn": "কুরতুবী তাদের বাক্যের গড়নটা খুঁটিয়ে দেখেন। কথার মানে: তোমার বাবা বা মা কেউই এমন কাজের লোক ছিলেন না, তাহলে তুমি এটা নিয়ে এলে কী করে? তাঁর মতে এটা এমন ইঙ্গিত, যা খোলাখুলি বলার জায়গা নিয়ে নেয়। তাঁর মাযহাবে এমন ইঙ্গিতের জন্যও অপবাদের শরয়ী শাস্তি প্রযোজ্য। বিস্তারিত আলোচনা তিনি সূরা নূরের জন্য রেখে দেন। তারা কাজটার নাম মুখে আনে না। তারা তাঁর বাবা-মায়ের প্রশংসা করে, আর সেই প্রশংসাই হয়ে ওঠে অভিযোগ।"
          },
          {
            "en": "This needs saying plainly. The verse reports what one crowd said to one innocent woman on one day, and the next verses answer it through the child in her arms. It licenses nothing against any people or community living today, nor against the descendants of those speakers, nor against the Christians of Najran, whose words were a question and received an answer. Nor does it license anyone to hint at a woman's honour through her family. Al-Qurtubi's ruling points the other way.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। একদিন একদল মানুষ এক নির্দোষ নারীকে যা বলেছিল, আয়াতটি সেটুকুই জানায়। আর পরের আয়াতগুলোতে তাঁর কোলের শিশুর মুখেই এর জবাব আসে। আজকের কোনো জাতি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ওই বক্তাদের বংশধরদের বিরুদ্ধেও না, নাজরানের খ্রিস্টানদের বিরুদ্ধেও না। তাদের কথা ছিল একটা প্রশ্ন, আর তার জবাবও এসেছিল। পরিবারের নাম টেনে কোনো নারীর সম্মান নিয়ে ইঙ্গিত করার অনুমতিও এখানে নেই। কুরতুবীর মাসআলা বরং উল্টো কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight of a Good Name",
          "bn": "ভালো নামের ভার"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a lesson from the words your father was not a man of evil. When someone descended from righteous and pious forebears commits a sin, it says, the sin is graver than an ordinary person's, because it brings a bad name upon those pious elders. For that reason the descendants of the pious should make an extra effort in good deeds, and fear Allah at all times. A good family is not a shield. It is a trust carried in one's own conduct.",
            "bn": "তোমার বাবা খারাপ লোক ছিলেন না, এ কথা থেকে মাআরিফুল কুরআন একটি শিক্ষা টানে। নেককার ও মুত্তাকী পূর্বপুরুষের বংশের কেউ গুনাহ করলে সে গুনাহ সাধারণ মানুষের গুনাহর চেয়ে ভারী হয়। কারণ তাতে ওই নেককার মুরুব্বিদের নামে বদনাম আসে। তাই নেককারদের বংশধরদের উচিত নেক আমলে বাড়তি চেষ্টা করা, আর সব সময় আল্লাহকে ভয় করা। ভালো পরিবার তাই ঢাল নয়। এটা এক আমানত, যা বইতে হয় নিজের আচরণ দিয়ে।"
          },
          {
            "en": "The verse also shows that same reasoning turned the wrong way, against a woman who had done nothing. The honour you inherit binds you; it gives you no right to weigh another person's lineage against them. And the report from Najran adds a quieter lesson: al-Mughira did not answer from guesswork; he carried the question back and asked. Within a few verses, the child in her arms will call himself dutiful to his mother (19:32).",
            "bn": "আয়াতটি আবার দেখায়, একই যুক্তি ভুল দিকে ঘুরে গেলে কী হয়। তা গিয়ে পড়ে এমন এক নারীর উপর, যিনি কিছুই করেননি। উত্তরাধিকারে পাওয়া সম্মান আপনাকে দায়বদ্ধ করে। অন্যের বংশ টেনে তাকে মাপার অধিকার তা আপনাকে দেয় না। নাজরানের বর্ণনা আরও একটা নীরব শিক্ষা দেয়। মুগীরা (রাঃ) আন্দাজে জবাব দেননি, প্রশ্নটা ফিরিয়ে এনে জিজ্ঞেস করেছিলেন। কয়েক আয়াত পরেই কোলের সেই শিশু নিজেকে বলবে মায়ের প্রতি সদয় (১৯:৩২)।"
          }
        ]
      }
    ]
  },
  "19:29": {
    "sections": [
      {
        "h": {
          "en": "A Hand Raised Toward Him",
          "bn": "শিশুর দিকে তোলা হাত"
        },
        "p": [
          {
            "en": "Fa-asharat ilayh: so she pointed to him. Two words of Arabic carry the whole of Maryam's (AS) answer to the crowd. They had just spoken over her in 19:28, naming her lineage, her father and her mother, and the reply they receive is not a sentence but a gesture toward the infant she had carried to them in 19:27. Then comes their retort: kayfa nukallimu man kana fi l-mahdi sabiyya, how can we speak to one who is in the cradle a child? The verse ends there, on a question, and the answer belongs to 19:30.",
            "bn": "ফাআশারাত ইলাইহি: তখন তিনি তার দিকে ইশারা করলেন। আরবিতে মাত্র দুটি শব্দ, অথচ জনতার সামনে মারইয়াম (আঃ)-এর পুরো জবাব এর ভেতরেই। ১৯:২৮ আয়াতে ওরা তাঁর বংশ, তাঁর বাবা আর মাকে টেনে এনে কথা শুনিয়েছিল। জবাবে ওরা কোনো বাক্য পেল না, পেল একটা ইশারা। ইশারাটা সেই শিশুর দিকে, যাকে কোলে করে তিনি ১৯:২৭ আয়াতে তাদের কাছে এনেছিলেন। এরপর ওদের পাল্টা কথা: কাইফা নুকাল্লিমু মান কানা ফিল মাহদি সাবিয়্যা, দোলনার শিশুর সঙ্গে আমরা কথা বলব কীভাবে? আয়াত এখানেই থামে, একটা প্রশ্নে। জবাবটা ১৯:৩০ আয়াতের।"
          },
          {
            "en": "The commentators agree on what the gesture said. Qatada, in at-Tabari, puts it as: she told them to speak to him. Wahb ibn Munabbih, by a chain at-Tabari gives through Ibn Ishaq, and Ibn Jurayj both supply the same unspoken words: speak to him. Maymun ibn Mihran, quoted by Ibn Kathir, turns the gesture into exactly those words, kallimuhu. As-Sa'di and al-Baghawi gloss the pointing the same way, and the Muyassar adds the purpose: she pointed to her newborn 'Isa (AS) so that they would ask him and speak to him.",
            "bn": "ইশারাটা কী বলছিল, এ নিয়ে তাফসীরকারদের মধ্যে কোনো দ্বিমত নেই। তাবারীর বর্ণনায় কাতাদা বলেন: তিনি তাদের বললেন ওর সঙ্গে কথা বলতে। তাবারী ইবন ইসহাকের মাধ্যমে একটি সনদে ওয়াহব ইবন মুনাব্বিহ থেকে, আর ইবন জুরাইজ থেকেও একই না-বলা কথাটি আনেন: ওর সঙ্গে কথা বলো। ইবন কাসীর মাইমূন ইবন মিহরানের যে উক্তি আনেন, তাতে ইশারাটা হুবহু এই কথা হয়ে যায়: কাল্লিমূহু। সা'দী আর বাগাভীও ইশারার একই ব্যাখ্যা দেন। মুয়াসসার উদ্দেশ্যটাও বলে দেয়: তিনি সদ্যজাত ঈসা (আঃ)-এর দিকে ইশারা করলেন, যাতে ওরা তাঁকেই জিজ্ঞেস করে, তাঁর সঙ্গেই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Did She Say Anything First?",
          "bn": "আগে কি তিনি মুখ খুলেছিলেন?"
        },
        "p": [
          {
            "en": "Whether she spoke before she pointed is a real question, because 19:26 told her to say, if she saw anyone, that she had vowed a fast to the Most Merciful and would not speak to any human that day. At-Tabari opens his comment by saying that when her people spoke to her, she told them what 'Isa (AS) had commanded her to say, and then pointed to him, meaning: speak to him. He then cites as-Suddi: when they said that her father was not a man of evil, she told them what Allah had commanded her, and when after that they pressed her to talk, she pointed to 'Isa.",
            "bn": "ইশারার আগে তিনি কিছু বলেছিলেন কি না, প্রশ্নটা অমূলক নয়। কারণ ১৯:২৬ আয়াতে তাঁকে বলা হয়েছিল, কোনো মানুষ দেখলে বলবে: আমি রহমানের জন্য রোজার মানত করেছি, আজ কোনো মানুষের সঙ্গে কথা বলব না। তাবারী তাঁর ব্যাখ্যা শুরুই করেন এভাবে: লোকেরা যখন ওসব কথা বলল, ঈসা (আঃ) তাঁকে যা বলতে বলেছিলেন তিনি তা-ই বললেন, তারপর তাঁর দিকে ইশারা করলেন, অর্থাৎ ওর সঙ্গে কথা বলো। এরপর তিনি সুদ্দীর বর্ণনা আনেন। ওরা যখন বলল তোমার বাবা খারাপ লোক ছিল না, তিনি আল্লাহর দেওয়া হুকুমটুকু তাদের জানালেন। এরপর ওরা তাঁকে কথা বলাতে চাপ দিলে তিনি ঈসার দিকে ইশারা করলেন।"
          },
          {
            "en": "Al-Qurtubi reads the same verse the other way. Maryam (AS), he says, kept to what she had been commanded, which was to leave off speech. Nothing in this verse reports that she uttered the words 'I have vowed to the Most Merciful a fast'; it reports only that she pointed. For him that strengthens the view of those who said the command 'say' in 19:26 meant saying it by sign. Ibn Kathir's wording sits nearer to this side: on that day she was fasting and silent, so she referred the speaking to him and pointed them to address him.",
            "bn": "কুরতুবী একই আয়াত পড়েন উল্টো দিক থেকে। তাঁর কথায়, মারইয়াম (আঃ) কথা না বলার যে হুকুম পেয়েছিলেন, তা-ই আঁকড়ে ছিলেন। আমি রহমানের জন্য রোজার মানত করেছি, এ কথা তিনি মুখে উচ্চারণ করেছিলেন বলে এ আয়াতে কিছু নেই। আয়াত শুধু জানায়, তিনি ইশারা করলেন। কুরতুবীর মতে এতে তাঁদের মত জোরালো হয়, যাঁরা বলেন ১৯:২৬ আয়াতের 'বলবে' মানে ইশারায় বলা। ইবন কাসীরের ভাষ্য এই দিকেরই কাছাকাছি। সেদিন তিনি রোজা রেখেছিলেন, নীরব ছিলেন, তাই কথা বলার দায় শিশুর দিকে ঠেলে দিলেন আর তাকে সম্বোধন করতে ইশারা করলেন।"
          },
          {
            "en": "As-Sa'di ties the gesture straight to the instruction of 19:26: she pointed because she had been told that, when people addressed her, she was to say she had vowed a fast to the Most Merciful and would speak to no human that day. He does not say whether that sentence was spoken aloud or signed. So the sources leave two pictures side by side: a brief declaration and then a gesture, as as-Suddi and at-Tabari have it, or a gesture alone, as al-Qurtubi argues. On either picture, what she offered the crowd was the vow and the child, not an argument of her own.",
            "bn": "সা'দী ইশারাটাকে সরাসরি ১৯:২৬ আয়াতের নির্দেশের সঙ্গে জুড়ে দেন। তাঁকে বলা হয়েছিল, লোকে কথা বললে জানাবে যে তিনি রহমানের জন্য রোজার মানত করেছেন, আজ কোনো মানুষের সঙ্গে কথা বলবেন না। সে কারণেই তিনি ইশারা করলেন। বাক্যটা মুখে বলা হয়েছিল নাকি ইশারায়, সা'দী তা বলেন না। ফলে সূত্রগুলো দুটি ছবি পাশাপাশি রেখে দেয়। সুদ্দী ও তাবারীর মতে আগে ছোট্ট একটি ঘোষণা, তারপর ইশারা। কুরতুবীর মতে শুধুই ইশারা। যে ছবিই ধরুন, জনতার সামনে তিনি রেখেছিলেন মানত আর শিশুটিকে, নিজের পক্ষে কোনো যুক্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof That Was Not Hers",
          "bn": "যে প্রমাণ তাঁর নিজের নয়"
        },
        "p": [
          {
            "en": "Al-Baghawi relays from Ibn Mas'ud why she pointed at all: since she had no proof of her own, she pointed to him so that his speech would be her proof. The remark is short, and it explains the scene. A young woman holding a newborn, with no husband, had nothing she could say that would clear her before that crowd. Read in that light, the gesture is not evasion. She hands the case to the one witness whose word could never be taken as her own pleading, and that witness is the child who cannot yet speak.",
            "bn": "বাগাভী ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, তিনি আদৌ কেন ইশারা করলেন। নিজের পক্ষে কোনো প্রমাণ তাঁর ছিল না, তাই তিনি শিশুর দিকে ইশারা করলেন, যাতে তার কথাই তাঁর প্রমাণ হয়। কথাটা ছোট, কিন্তু পুরো দৃশ্যটা এতে খুলে যায়। কোলে সদ্যজাত শিশু, স্বামী নেই, এমন এক তরুণী ওই জনতার সামনে নিজেকে নির্দোষ প্রমাণ করতে কী-ই বা বলতে পারতেন? এভাবে দেখলে ইশারাটা পাশ কাটানো নয়। মামলাটা তিনি তুলে দিলেন এমন একজন সাক্ষীর হাতে, যার কথাকে কেউ তাঁর আত্মপক্ষের ওকালতি বলতে পারবে না। আর সেই সাক্ষী এমন এক শিশু, যে এখনো কথাই বলতে শেখেনি।"
          },
          {
            "en": "Ibn Kathir's English abridgement, introducing 19:27 to 19:33 as one passage, frames her silence the same way. She was commanded to fast that day and speak to no human, because her affair would be taken care of and her proof would be established; she accepted Allah's command and readily received His decree. Her silence, then, was not a retreat. It was the form obedience took that day. She carried the child back to her own people herself, as 19:27 says, and then stood among them while they spoke, leaving the answer where she had been told it lay.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৯:২৭ থেকে ১৯:৩৩ পর্যন্ত আয়াতগুলোকে এক অংশ হিসেবে শুরু করার সময় তাঁর নীরবতাকে একই চোখে দেখে। সেদিন তাঁকে রোজা রাখতে আর কোনো মানুষের সঙ্গে কথা না বলতে হুকুম দেওয়া হয়েছিল, কারণ তাঁর বিষয়টি সামলে নেওয়া হবে, তাঁর প্রমাণ প্রতিষ্ঠিত হবে। তিনি আল্লাহর হুকুম মেনে নিলেন, তাঁর ফয়সালা সহজে গ্রহণ করলেন। তাহলে এই নীরবতা পিছু হটা ছিল না। সেদিন আনুগত্যের চেহারাটাই ছিল এমন। ১৯:২৭ আয়াত বলছে, শিশুকে তিনি নিজেই কোলে করে নিজের লোকদের কাছে নিয়ে এলেন। তারপর ওরা যখন কথা শোনাচ্ছিল, তিনি তাদের মাঝে দাঁড়িয়ে রইলেন। জবাবের ভার রেখে দিলেন সেখানেই, যেখানে রাখতে তাঁকে বলা হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard as Scorn, or Wonder",
          "bn": "ঠাট্টা ভাবল, নাকি বিস্ময়"
        },
        "p": [
          {
            "en": "How did the crowd take the gesture? Ibn Kathir describes them as scoffing at her, thinking she was belittling them and toying with them. Maymun ibn Mihran, whom he quotes, gives their words: on top of the calamity she has brought us, she orders us to speak to one who is a child in the cradle! The Muyassar has them say it in rebuke of her. Al-Baghawi, under the words 'in the story', has the people grow angry and say: with what you have done, you also mock us? All of this is the crowd's voice, reported as theirs.",
            "bn": "ইশারাটা জনতা কীভাবে নিল? ইবন কাসীর বলেন, ওরা তাঁকে বিদ্রূপ করল। ওদের ধারণা ছিল, তিনি ওদের হেয় করছেন, ওদের নিয়ে খেলছেন। তিনি মাইমূন ইবন মিহরানের যে উক্তি আনেন, তাতে ওদের কথাটা এমন: যে বিপদ সে ঘটিয়ে এনেছে তার ওপর আবার হুকুম করছে দোলনার একটি শিশুর সঙ্গে কথা বলতে! মুয়াসসারের ভাষ্যে ওরা কথাটা বলেছিল তাঁকে তিরস্কার করে। বাগাভী 'কাহিনিতে আছে' বলে আনেন, লোকেরা রেগে গেল আর বলল: যা করার তা তো করেছ, এখন আবার আমাদের নিয়ে ঠাট্টা করছ? এ সবই জনতার কণ্ঠ, তাদের কথা হিসেবেই বর্ণিত।"
          },
          {
            "en": "As-Suddi, in Ibn Kathir, and al-Qurtubi, under 'it is narrated', go one step further: they report that the people called her making light of them harder to bear than the very charge they had already laid on her. That sentence belongs to the accusers and stands on an accusation the following verses overturn. It shows how sure of themselves they were, and nothing more. A reader who repeats it should repeat it only as what a mistaken crowd said, never as a description of Maryam (AS), whom the Qur'an clears in the child's own words.",
            "bn": "ইবন কাসীরে সুদ্দীর বর্ণনা আর কুরতুবীতে 'বর্ণিত আছে' বলে আনা কথাটি আরও একটা ধাপ এগোয়। তাতে আছে, লোকেরা বলেছিল, তিনি যে ওদের তুচ্ছ করছেন, এটা ওদের কাছে আগেই চাপানো অভিযোগের চেয়েও বেশি অসহ্য। এ বাক্য অভিযোগকারীদের নিজেদের। আর এর ভিত্তি এমন এক অভিযোগ, যা পরের আয়াতগুলোই খণ্ডন করে দেয়। এতে কেবল বোঝা যায় ওরা নিজেদের ধারণায় কতটা নিশ্চিত ছিল, এর বেশি কিছু নয়। কেউ কথাটা উল্লেখ করলে ভুল এক জনতার কথা হিসেবেই করবেন। মারইয়াম (আঃ)-এর বর্ণনা হিসেবে কখনো নয়, কারণ কুরআন শিশুর নিজের মুখের কথায় তাঁকে নির্দোষ ঘোষণা করেছে।"
          },
          {
            "en": "As-Sa'di hears something else in the same question. For him they were astonished, because no custom had ever run that way and nothing of the kind had come from anyone at that age. Al-Qurtubi says they put the question to her by way of taqrir, a question that presses the hearer to concede what seems plain. The words can carry both: scorn at what they took for a jest at their expense, and amazement at a thing outside all experience. The commentators hold both readings, and the verse itself does not settle which was uppermost in them.",
            "bn": "সা'দী একই প্রশ্নে অন্য সুর শোনেন। তাঁর মতে ওরা অবাক হয়েছিল, কারণ এমন কিছুর কোনো রেওয়াজ কখনো ছিল না, আর ওই বয়সে কারও কাছ থেকে এমন কিছু কখনো ঘটেনি। কুরতুবী বলেন, ওরা প্রশ্নটা করেছিল তাকরীরের ঢঙে। তাকরীর এমন প্রশ্ন, যা শ্রোতাকে স্পষ্ট মনে হওয়া জিনিসটা মেনে নিতে বাধ্য করে। শব্দগুলো দুটো অর্থই বইতে পারে। একদিকে বিদ্রূপ, কারণ ওরা ভেবেছিল ওদের নিয়ে তামাশা হচ্ছে। অন্যদিকে বিস্ময়, কারণ ব্যাপারটা সব অভিজ্ঞতার বাইরে। তাফসীরকারেরা দুটো পাঠই রেখেছেন, আর ওদের মনে কোনটা বেশি ছিল, আয়াত নিজে তা ঠিক করে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Everyone Was Once a Babe",
          "bn": "দোলনায় তো সবাই ছিল"
        },
        "p": [
          {
            "en": "Man kana fi l-mahdi sabiyya reads 'one who was in the cradle a child', yet everyone once was, so al-Qurtubi says kana cannot be the past; it means 'is now', and al-Baghawi glosses it as 'is'. At-Tabari makes it complete kana, 'is found', comparing 17:93 and Zuhayr's verse. Abu 'Ubayda, in al-Qurtubi and al-Baghawi, calls it redundant. A view in al-Qurtubi takes it as kana of occurrence, as in 2:280. Ibn al-Anbari, in al-Qurtubi, rejects both, since kana governs sabiyya, and reads man as conditional: whoever is a child in the cradle, how shall we speak to him? He compares 25:10, and the passage calls this the sound view.",
            "bn": "মান কানা ফিল মাহদি সাবিয়্যা, শব্দে শব্দে অর্থ: এমন একজন, যে দোলনায় শিশু ছিল। অথচ দোলনায় তো সবাই একদিন ছিল। তাই কুরতুবী বলেন, এখানে কানা অতীত বোঝায় না, বোঝায় 'এখন আছে'। বাগাভীও এর অর্থ করেন 'আছে'। তাবারী একে পূর্ণ কানা ধরেন, অর্থাৎ 'বিদ্যমান হয়েছে', আর তুলনা টানেন ১৭:৯৩ আয়াত ও যুহাইরের এক পঙক্তির সঙ্গে। কুরতুবী ও বাগাভী আবু উবাইদার মত আনেন: কানা এখানে বাড়তি। কুরতুবীতে আরেক মত, এটি ঘটে যাওয়া অর্থের কানা, যেমন ২:২৮০ আয়াতে। কুরতুবীতেই ইবনুল আনবারী দুটোই নাকচ করেন, কারণ কানা এখানে সাবিয়্যাকে নসব দিয়েছে। তাঁর মতে মান শর্তবাচক: যে দোলনার শিশু, তার সঙ্গে কথা বলব কীভাবে? তিনি ২৫:১০ আয়াতের তুলনা দেন, আর কুরতুবীর এ অংশে এ মতকেই সঠিক বলা হয়েছে।"
          },
          {
            "en": "The word al-mahd is itself read in more than one way. Qatada, in at-Tabari, says the mahd here is the lap, and al-Baghawi gives that first: he is in the mahd, meaning her lap. Al-Baghawi then adds, as a lesser view, that it is the cradle itself, and al-Qurtubi reports that it was a bed made like a cradle. Al-Qurtubi also records a third sense: one whose way, being so small, is still to be laid to sleep in a cradle. Ibn Kathir keeps to the plain picture, one present in his cradle in infancy, and the Muyassar adds that he was still a nursing baby.",
            "bn": "আল-মাহদ শব্দটিরও একাধিক ব্যাখ্যা আছে। তাবারীর বর্ণনায় কাতাদা বলেন, এখানে মাহদ মানে কোল। বাগাভীও প্রথমে এ অর্থই দেন: সে মাহদে আছে, মানে মায়ের কোলে। তারপর দুর্বলতর মত হিসেবে যোগ করেন, এটি আসল দোলনাই। কুরতুবী বর্ণনা করেন, সেটি ছিল দোলনার মতো করে বানানো একটি খাট। কুরতুবী তৃতীয় এক অর্থও রাখেন: এত ছোট যে যার এখনো দোলনায় ঘুমানোরই বয়স। ইবন কাসীর সাদামাটা ছবিটাই রাখেন: শৈশবের অবস্থায় নিজের দোলনায় থাকা এক শিশু। মুয়াসসার যোগ করে, সে তখনো দুধের শিশু।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Infant Answered",
          "bn": "শিশুর জবাবের আগমুহূর্ত"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a sound hadith to it. What they carry instead are brief reports about the moment between the crowd's question and the child's reply. Al-Baghawi relays one from as-Suddi, and another under 'it is said', describing the infant leaving off nursing and turning toward the people; Ibn Kathir's English abridgement gives a similar report from Nawf al-Bikali under 19:30. None of these is attributed to the Prophet ﷺ, and they are mentioned here only to mark where this verse hands over to the next.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তার বদলে আছে জনতার প্রশ্ন আর শিশুর জবাবের মাঝের মুহূর্তটি নিয়ে ছোট ছোট কিছু বর্ণনা। বাগাভী একটি আনেন সুদ্দী থেকে, আরেকটি 'বলা হয়' বলে। দুটোতেই আছে, শিশু দুধ খাওয়া ছেড়ে লোকদের দিকে ফিরল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৯:৩০ আয়াতের আলোচনায় নাওফ আল-বিকালী থেকে প্রায় একই রকম বর্ণনা দেয়। এগুলোর কোনোটিই নবী ﷺ-এর কথা হিসেবে বর্ণিত নয়। এখানে এগুলোর উল্লেখ শুধু এটুকু দেখাতে, কোথায় এ আয়াত পরের আয়াতের হাতে কথাটা তুলে দেয়।"
          },
          {
            "en": "The crowd's question was meant to close the matter: an infant cannot be spoken to, so an infant cannot answer. The next verse opens with qala, he said, and its first words are 'I am the servant of Allah'. What that answer means is for 19:30 to explain. What this verse does is set it up. The crowd names the one thing that cannot happen, and Allah lets exactly that thing happen in front of them. Their own question becomes the measure of the sign they are about to witness.",
            "bn": "জনতার প্রশ্নটা ছিল ব্যাপারটা চুকিয়ে দেওয়ার জন্য। দুধের শিশুর সঙ্গে কথা বলা যায় না, কাজেই সে জবাবও দিতে পারে না। পরের আয়াত শুরু হয় কালা দিয়ে, সে বলল। আর তার প্রথম কথা: আমি আল্লাহর বান্দা। সে জবাবের অর্থ খুলে বলার দায়িত্ব ১৯:৩০ আয়াতের। এ আয়াতের কাজ মঞ্চটা তৈরি করা। জনতা ঠিক সেই একটা জিনিসের নাম নেয়, যা কিছুতেই ঘটতে পারে না। আর আল্লাহ তাদের চোখের সামনে ঠিক সেটাই ঘটিয়ে দেন। ওদের নিজেদের প্রশ্নই হয়ে দাঁড়ায় সেই নিদর্শনের মাপকাঠি, যা ওরা একটু পরেই দেখতে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Charge the Child Undoes",
          "bn": "যে অপবাদ শিশুর মুখে খণ্ডিত"
        },
        "p": [
          {
            "en": "One thing must be kept straight in reading this scene. The suspicion in the crowd's voice is theirs, not the Qur'an's. Ibn Kathir says plainly that when they spoke, they were hinting at a charge of indecency against her and hurling a fabrication at her; the English abridgement renders it 'slandering her and falsely accusing her'. The reader already knows from 19:19 to 19:21 how the child came to be, and the infant's speech from 19:30 to 19:33 answers the crowd. Her innocence is not an open question that this verse leaves for anyone to weigh.",
            "bn": "এ দৃশ্য পড়তে গিয়ে একটা বিষয় পরিষ্কার রাখা জরুরি। জনতার কণ্ঠে যে সন্দেহ, তা ওদের, কুরআনের নয়। ইবন কাসীর স্পষ্ট বলেন, ওরা কথা বলছিল তাঁর বিরুদ্ধে অশ্লীলতার অপবাদের ইঙ্গিত দিয়ে, তাঁর ওপর মিথ্যা চাপিয়ে দিয়ে। ইংরেজি সংক্ষিপ্ত সংস্করণে আছে, ওরা তাঁর নামে অপবাদ দিচ্ছিল, মিথ্যা অভিযোগ করছিল। শিশুটি কীভাবে এল, পাঠক তা আগেই ১৯:১৯ থেকে ১৯:২১ আয়াতে জেনে গেছেন। আর ১৯:৩০ থেকে ১৯:৩৩ আয়াতে শিশুর কথাই জনতাকে জবাব দেয়। তাঁর নির্দোষিতা এমন কোনো খোলা প্রশ্ন নয়, যা এ আয়াত কারও বিচারের জন্য রেখে দিয়েছে।"
          },
          {
            "en": "This verse describes what one crowd said to one woman on one day, as the text describes it, and nothing beyond that. It licenses nothing against any person or community living today, nor against the descendants of those who spoke, nor against anyone who tells the story differently. And it gives no one leave to repeat a charge against a woman's honour, in jest or in earnest, on the strength of appearances. The crowd judged by what it could see, and what it saw misled it.",
            "bn": "এ আয়াত বর্ণনা করে একটি দিনে একজন নারীকে একদল লোক যা বলেছিল, পাঠ যেভাবে বলে ঠিক সেভাবে। এর বাইরে কিছু নয়। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যারা কথাগুলো বলেছিল তাদের বংশধরদের বিরুদ্ধেও নয়, কাহিনিটা অন্যভাবে যারা বলে তাদের বিরুদ্ধেও নয়। আর বাইরের চেহারা দেখে কোনো নারীর ইজ্জত নিয়ে অভিযোগ তোলার অনুমতিও এ আয়াত কাউকে দেয় না, ঠাট্টা করে হোক বা গুরুত্ব দিয়ে। জনতা বিচার করেছিল চোখে যা দেখেছিল তা দিয়ে, আর সেই দেখাই তাদের ভুল পথে নিয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Answer to Him",
          "bn": "জবাবের ভার তাঁর হাতে"
        },
        "p": [
          {
            "en": "The verse leaves the reader with two postures to weigh. One is the crowd's: certain of what they saw, offended by what they did not understand, and quick to call the unheard-of impossible. As-Sa'di's account of their wonder, that nothing like it had ever happened, is exactly the kind of reasoning the next verse breaks. What has never been seen is not for that reason beyond Allah, and a gesture one cannot read is not for that reason an insult. Both lessons sit inside their single question.",
            "bn": "আয়াতটি পাঠকের সামনে দুটি অবস্থান রেখে যায়। একটা জনতার: চোখে যা দেখেছে তাতে পুরো নিশ্চিত, যা বোঝেনি তাতে আহত, আর যা কখনো শোনেনি তাকে অসম্ভব বলতে তৎপর। সা'দী ওদের বিস্ময়ের যে কারণ বলেন, এমন কিছু আগে কখনো ঘটেনি, ঠিক এ ধরনের যুক্তিই পরের আয়াত ভেঙে দেয়। যা কখনো দেখা যায়নি, তা সে কারণে আল্লাহর ক্ষমতার বাইরে নয়। আর যে ইশারা বোঝা যায় না, সে কারণে তা অপমানও নয়। ওদের এক প্রশ্নের ভেতরেই দুটি শিক্ষা লুকিয়ে আছে।"
          },
          {
            "en": "The other posture is Maryam's (AS). She had been told what to do, and she did it, though it looked like folly to everyone watching. Her silence was neither weakness nor stubbornness; it was obedience held under pressure, with the defence left to Him who had commanded the silence. Few people will face a trial like hers. Many will face a smaller version of it: a moment when the right thing is to stop explaining, keep to what Allah asked, and wait for Him to answer in His own way and time.",
            "bn": "অন্য অবস্থানটি মারইয়াম (আঃ)-এর। তাঁকে বলা হয়েছিল কী করতে হবে, আর তিনি তা-ই করেছিলেন, যদিও চারপাশের সবার চোখে তা বোকামি মনে হচ্ছিল। তাঁর নীরবতা দুর্বলতা ছিল না, জেদও ছিল না। চাপের মুখে ধরে রাখা আনুগত্য ছিল সেটা। আত্মপক্ষের ভার তিনি ছেড়ে দিয়েছিলেন তাঁর হাতে, যিনি নীরব থাকার হুকুম দিয়েছিলেন। তাঁর মতো পরীক্ষার মুখে খুব কম মানুষই পড়বে। কিন্তু ছোট আকারে অনেকেই পড়বে। এমন মুহূর্ত আসবে, যখন সঠিক কাজ হলো ব্যাখ্যা থামিয়ে দেওয়া, আল্লাহ যা চেয়েছেন তা আঁকড়ে থাকা, আর তাঁর নিজের পথে, নিজের সময়ে তাঁর জবাবের অপেক্ষা করা।"
          }
        ]
      }
    ]
  },
  "19:31": {
    "sections": [
      {
        "h": {
          "en": "Whose He Is First",
          "bn": "প্রথম পরিচয়: আল্লাহর বান্দা"
        },
        "p": [
          {
            "en": "In 19:30 the child in the cradle answers his people with the plainest words a person can say about himself: indeed I am the servant of Allah. Ibn Kathir notes that the very first thing ʿĪsā (AS) uttered was a declaration of his Lord's honour and freedom from having any son, and an admission that he himself is a worshipper. Everything in 19:31 then continues that same self-portrait. It is not a claim of rank but a servant's account of what has been done with him.",
            "bn": "১৯:৩০ আয়াতে কোলের শিশু ঈসা (আঃ) তাঁর কওমের জবাবে নিজের সম্পর্কে সবচেয়ে সোজা কথাটি বলেন: আমি তো আল্লাহর বান্দা। ইবন কাসীর ধরিয়ে দেন, ঈসা (আঃ) সবার আগে মুখে যা আনলেন তা হলো রবের মর্যাদার ঘোষণা, তিনি যে সন্তান থেকে পবিত্র সেই ঘোষণা, আর নিজে যে একজন ইবাদতকারী বান্দা সেই স্বীকৃতি। ১৯:৩১ আয়াতের প্রতিটি কথা সেই আত্মপরিচয়েরই ধারাবাহিকতা। এখানে কোনো মর্যাদার দাবি নেই। আছে এক বান্দার বিবরণ, আল্লাহ তাঁকে নিয়ে কী করেছেন।"
          },
          {
            "en": "Read the verse's verbs and see who acts in them. He made me blessed, jaʿalanī; He enjoined upon me, awṣānī. In each clause Allah is the subject and ʿĪsā (AS) is acted upon. A person who says he was made blessed did not bless himself, and whoever reports that he was enjoined to pray and give stands beneath a command rather than above it. The grammar of 19:31 is, from beginning to end, the grammar of a servant describing his Master and not himself.",
            "bn": "আয়াতের ক্রিয়াগুলো পড়ুন, দেখুন কে সেখানে কাজ করছেন। তিনি আমাকে বরকতময় করেছেন, জাআলানী; তিনি আমাকে হুকুম দিয়েছেন, আওসানী। প্রতিটি বাক্যে আল্লাহই কর্তা, আর ঈসা (আঃ) যাঁর উপর কাজটি হচ্ছে। যে বলে তাকে বরকতময় করা হয়েছে, সে নিজে নিজেকে বরকত দেয়নি। আর যে জানায় তাকে নামাজ ও যাকাতের হুকুম দেওয়া হয়েছে, সে হুকুমের উপরে নয়, নিচে দাঁড়িয়ে। ১৯:৩১ আয়াতের ভাষা গোড়া থেকে শেষ পর্যন্ত এমন এক বান্দার ভাষা, যে নিজের নয়, নিজের মালিকের কথা বলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Blessed In Every Place",
          "bn": "সবখানেই বরকতময়"
        },
        "p": [
          {
            "en": "The next words are mubārakan ayna mā kuntu: made blessed wherever I am. Al-Muyassar renders the sense simply, that Allah made him great in good and benefit wherever he is found. What is striking is the phrase wherever I am. The blessing is not fastened to a temple, a homeland, or a single favoured hour; it travels with the person. As-Saʿdī glosses ayna mā kuntu as in any place and any time, so that no location and no season falls outside the reach of the good he was made to carry.",
            "bn": "এরপরের কথা: মুবারাকান আইনা মা কুনতু, যেখানেই থাকি, তিনি আমাকে বরকতময় করেছেন। মুয়াসসার অর্থটা সহজ করে বলে: আল্লাহ তাঁকে কল্যাণ ও উপকারে বড় করেছেন, তিনি যেখানেই থাকুন। বিশেষ করে নজর কাড়ে 'যেখানেই থাকি' কথাটা। বরকত কোনো উপাসনালয়, কোনো জন্মভূমি বা কোনো বিশেষ মুহূর্তে বাঁধা নয়; মানুষটার সঙ্গে সঙ্গেই তা চলে। সাদী 'আইনা মা কুনতু'-এর ব্যাখ্যা করেন: যেকোনো জায়গায়, যেকোনো সময়ে। অর্থাৎ এমন কোনো স্থান বা কাল নেই, যেখানে তাঁকে দেওয়া কল্যাণের নাগাল পৌঁছায় না।"
          },
          {
            "en": "So what is this blessing for? As-Saʿdī draws the picture outward: everyone who sat with him or met him attained his blessing, and whoever kept his company was made happy by it. That turns barakah from a private honour into something that reaches other people. It is not a warmth he keeps for himself but a good that others pick up merely by being near him. A blessed person, on this reading, is someone whose presence leaves the people around him better than it found them.",
            "bn": "তাহলে এই বরকত কীসের জন্য? সাদী ছবিটা আরও বড় করে দেখান: যে-ই তাঁর সঙ্গে বসেছে বা তাঁর দেখা পেয়েছে, সে-ই তাঁর বরকত পেয়েছে; যে তাঁর সঙ্গ পেয়েছে, সে তাতে সুখী হয়েছে। এতে বরকত আর কারও একার সম্মান থাকে না, তা অন্য মানুষের কাছেও পৌঁছে যায়। এটা এমন উষ্ণতা নয় যা তিনি নিজের কাছে জমিয়ে রাখেন; এ এমন কল্যাণ, যা কেবল কাছে থাকলেই অন্যরা পেয়ে যায়। এই ব্যাখ্যায় বরকতময় মানুষ তিনিই, যাঁর সংস্পর্শে এসে চারপাশের মানুষ আগের চেয়ে ভালো হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Blessing Was",
          "bn": "বরকত আসলে কী"
        },
        "p": [
          {
            "en": "At-Tabari records that the commentators differed over what this blessing was. One reading he transmits from Mujahid is that it means naffāʿan, one of great benefit to others. Another, which at-Tabari also carries from Mujahid and from Sufyan, is that Allah made him muʿalliman li'l-khayr, a teacher of good, wherever he went. Already the accounts pull in the same direction: whatever else it means, the blessing is something ʿĪsā (AS) does for the people he is among, not a comfort he enjoys apart from them.",
            "bn": "তাবারী জানান, এই বরকত কী ছিল তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। মুজাহিদ থেকে তিনি একটি ব্যাখ্যা আনেন: এর অর্থ নাফফাআন, অর্থাৎ অন্যের জন্য খুব উপকারী। আরেকটি ব্যাখ্যাও তাবারী মুজাহিদ ও সুফইয়ান থেকে আনেন: আল্লাহ তাঁকে বানিয়েছেন মুআল্লিমান লিল-খাইর, কল্যাণের শিক্ষক, যেখানেই তিনি যান। এখানেই বোঝা যায়, বর্ণনাগুলো একই দিকে যাচ্ছে। অর্থ আর যা-ই হোক, এই বরকত এমন কিছু যা ঈসা (আঃ) আশপাশের মানুষের জন্য করেন; তাদের থেকে আলাদা হয়ে একা ভোগ করার কোনো আরাম নয়।"
          },
          {
            "en": "A further reading is stronger still. At-Tabari and Ibn Kathir both carry a report through Wuhayb ibn al-Ward that his blessing was commanding good and forbidding evil, which the report calls the very religion of Allah that He sent His prophets with to His servants. On this reading the scholars, it says, agreed in understanding the verse, and when asked what his blessing was the answer came back: commanding good and forbidding evil, wherever he was. The blessing is thus tied directly to the work of calling people toward what is right.",
            "bn": "আরেকটি ব্যাখ্যা আরও জোরালো। তাবারী ও ইবন কাসীর দুজনেই ওহাইব ইবনুল ওয়ারদের সূত্রে একটি বর্ণনা এনেছেন: তাঁর বরকত ছিল সৎকাজের আদেশ আর অসৎকাজে নিষেধ। বর্ণনায় একে বলা হয়েছে আল্লাহরই দ্বীন, যা দিয়ে তিনি নবীদের তাঁর বান্দাদের কাছে পাঠিয়েছেন। বর্ণনাটি আরও বলে, আলিমরা আয়াতটির এই অর্থেই একমত ছিলেন। তাঁর বরকত কী ছিল, জিজ্ঞেস করা হলে জবাব আসত: সৎকাজের আদেশ আর অসৎকাজে নিষেধ, যেখানেই তিনি থাকুন। তাই বরকত সরাসরি জুড়ে আছে মানুষকে ভালোর দিকে ডাকার কাজের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi gathers the strands: he was made one of blessings and benefits in the religion, in calling toward it, and in teaching it, and he cites at-Tustarī that ʿĪsā would command good, forbid evil, guide the astray, help the wronged, and aid the distressed. As-Saʿdī reads the barakah as teaching good and calling to Allah in word and deed, and al-Baghawi adds ʿAṭāʾ's gloss that he calls people to Allah, to His oneness and His worship. Not one of them makes the blessing a private privilege; every reading turns it outward, toward others.",
            "bn": "কুরতুবী সুতোগুলো একসঙ্গে গোছান, তাঁকে বানানো হয়েছে দ্বীনের বরকত ও উপকারে ভরা একজন, দ্বীনের দিকে ডাকায় আর তা শেখানোয়। তিনি তুসতারীর উক্তি আনেন যে ঈসা সৎকাজের আদেশ দিতেন, অসৎকাজে বাধা দিতেন, পথহারাকে পথ দেখাতেন, মজলুমকে সাহায্য করতেন আর বিপন্নকে উদ্ধার করতেন। সাদী বরকতকে পড়েন কল্যাণ শেখানো আর কথায় ও কাজে আল্লাহর দিকে ডাকা হিসেবে। বাগভী জোড়েন আতার ব্যাখ্যা, তিনি মানুষকে ডাকেন আল্লাহর দিকে, তাঁর একত্ব ও তাঁর ইবাদতের দিকে। কেউই বরকতকে নিজের একার সম্মান বানান না, প্রতিটি ব্যাখ্যাই তা বাইরের দিকে, অন্যের দিকে ফেরায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Enjoined To Pray",
          "bn": "নামাজের হুকুম"
        },
        "p": [
          {
            "en": "The verse turns from what he was made to what he was told: wa awṣānī bi'ṣ-ṣalāti wa'z-zakāti, and He enjoined upon me prayer and zakāh. Ma'arif al-Qur'an points out that the verb awṣānī comes from waṣiyyah, which usually means to bequeath, but in the setting of an order it carries the force of an emphatic command, which is why it is rendered enjoined. ʿĪsā (AS) is reporting that Allah bound him to prayer and to almsgiving and pressed both upon him as duties to keep with care.",
            "bn": "আয়াত এবার তাঁকে কী বানানো হয়েছে সে কথা থেকে সরে আসে তাঁকে কী বলা হয়েছে সে কথায়: ওয়া আওসানী বিস-সালাতি ওয়াজ-জাকাতি, তিনি আমাকে নামাজ ও যাকাতের হুকুম দিয়েছেন। মাআরিফুল কুরআন ধরিয়ে দেয়, আওসানী ক্রিয়াটি এসেছে ওয়াসিয়্যাত থেকে, যার সাধারণ অর্থ অসিয়ত করা। কিন্তু আদেশের প্রসঙ্গে এলে শব্দটা জোরালো হুকুম বোঝায়, তাই অনুবাদে 'হুকুম দিয়েছেন'। ঈসা (আঃ) জানাচ্ছেন, আল্লাহ তাঁকে নামাজ আর দান-খয়রাতের সঙ্গে বেঁধে দিয়েছেন, আর দুটোকেই যত্নে পালন করার দায়িত্ব হিসেবে জোর দিয়ে তাঁর উপর দিয়েছেন।"
          },
          {
            "en": "Ma'arif adds that these two acts of worship, prayer and zakāh, were made obligatory in the law of every prophet from Ādam to the last of them, Muhammad ﷺ, though their details differed from code to code, and in the law given to ʿĪsā (AS) both were likewise made binding. At-Tabari explains the command over prayer as keeping to its limits and establishing it as it was prescribed for him. The point beneath the detail is quiet but firm: he is one who receives the command, not one who issues it.",
            "bn": "মাআরিফ আরও বলে, নামাজ ও যাকাত, এই দুই ইবাদত আদম থেকে শেষ নবী মুহাম্মদ ﷺ পর্যন্ত প্রত্যেক নবীর শরীয়তে ফরজ ছিল, যদিও শরীয়তভেদে খুঁটিনাটি আলাদা ছিল। ঈসা (আঃ)-কে দেওয়া শরীয়তেও দুটোই ফরজ ছিল। তাবারী নামাজের হুকুমের ব্যাখ্যা দেন এভাবে: তার সীমা মেনে চলা, আর যেভাবে তাঁর জন্য ফরজ করা হয়েছে সেভাবে কায়েম করা। খুঁটিনাটির আড়ালে কথাটা বলা হয়েছে নরম স্বরে, কিন্তু দৃঢ়ভাবে: তিনি হুকুম পান, হুকুম দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings Of Zakāh",
          "bn": "যাকাতের দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The word zakāh here divides the commentators, because ʿĪsā (AS) held no wealth. At-Tabari lays out two senses. One is zakāt al-māl, the due paid out of one's property. The other is a purification of the body from the filth of sins, so that the command becomes an order to abandon wrongdoing and shun disobedience. At-Tabari leans toward this second sense, reasoning that ʿĪsā is described as one who stored nothing for the morrow, so no wealth-tax would fall due on him, unless his prescribed zakāh was giving away all that exceeded his sustenance, which he allows as a sound reading too.",
            "bn": "এখানে যাকাত শব্দের অর্থ নিয়ে তাফসীরকারদের মত দুই ভাগ, কারণ ঈসা (আঃ)-এর কোনো সম্পদ ছিল না। তাবারী দুটি অর্থ তুলে ধরেন। একটি যাকাতুল-মাল, অর্থাৎ সম্পদ থেকে আদায় করা প্রাপ্য। অন্যটি গুনাহের ময়লা থেকে দেহকে পবিত্র রাখা; সে অর্থে হুকুমটা দাঁড়ায় অন্যায় ছেড়ে দেওয়া আর নাফরমানি থেকে দূরে থাকা। তাবারী দ্বিতীয় অর্থের দিকেই ঝোঁকেন। তাঁর যুক্তি: ঈসা আগামীকালের জন্য কিছুই জমিয়ে রাখতেন না, তাই সম্পদের যাকাত তাঁর উপর ফরজ হওয়ার কথা নয়। তবে তাঁর জন্য নির্ধারিত যাকাত যদি হয় খোরাকের বাইরে যা থাকে তার সবটা দান করে দেওয়া, তবে সেই ব্যাখ্যাকেও তিনি সঠিক বলে মানেন।"
          },
          {
            "en": "Ma'arif al-Qur'an holds instead to the plain sense of a charity on wealth. The rule of the niṣāb, it says, is general: whoever owns the threshold amount is liable, and this applied to ʿĪsā (AS) as well, so that whenever he owned that much he would pay, and if his wealth stayed below the threshold all his life he would never owe it, which sits at no odds with the ordinary law. Al-Baghawi keeps both doors open, glossing it as zakāh were I to have wealth, and also as increasing in good, while al-Qurtubi reads it as performing the two duties once he is able and answerable for them.",
            "bn": "মাআরিফুল কুরআন অবশ্য সম্পদের যাকাত, এই সোজা অর্থটাই ধরে থাকে। তার কথা: নিসাবের বিধান সবার জন্য। যে নিসাব পরিমাণ সম্পদের মালিক, তার উপরই যাকাত ফরজ, আর ঈসা (আঃ)-এর বেলায়ও তা-ই। যখনই তাঁর কাছে অতটা সম্পদ থাকত, তিনি যাকাত দিতেন; আর সারা জীবন সম্পদ নিসাবের নিচে থাকলে তাঁর উপর কখনো যাকাত আসত না। এতে সাধারণ বিধানের সঙ্গে কোনো বিরোধ নেই। বাগভী দুই দিকই খোলা রাখেন: এর অর্থ হতে পারে 'আমার সম্পদ থাকলে তার যাকাত', আবার হতে পারে 'কল্যাণে বেড়ে চলা'। আর কুরতুবীর ব্যাখ্যা: সামর্থ্য হলে এবং দায় বর্তালে এই দুই দায়িত্ব পালন করা।"
          },
          {
            "en": "It is worth letting this stay a disagreement rather than forcing it shut. Some read the zakāh as a due on property, real but conditional on his ever owning enough; others read it as a purity of the soul and a giving of surplus that does not wait on wealth at all. The verse itself does not settle between them, and neither reading needs the other to be wrong. What both hold in common is the thing that matters most here: ʿĪsā (AS) stands under an obligation to give, just as he stands under an obligation to pray.",
            "bn": "এই মতভেদকে জোর করে মিটিয়ে না ফেলে মতভেদ হিসেবেই থাকতে দেওয়া ভালো। কেউ যাকাত বলতে বোঝেন সম্পদের উপর প্রাপ্য, যা বাস্তব, তবে শর্ত হলো কখনো যথেষ্ট সম্পদের মালিক হওয়া। কেউ বোঝেন মনের পবিত্রতা আর প্রয়োজনের বাড়তিটুকু দান করে দেওয়া, যার জন্য সম্পদের অপেক্ষা করতে হয় না। আয়াত নিজে এর কোনোটার পক্ষে রায় দেয় না, আর একটা ঠিক হতে হলে অন্যটাকে ভুল হতে হয় না। দুই ব্যাখ্যার যেখানে মিল, এখানে সেটাই সবচেয়ে জরুরি: নামাজ পড়া যেমন ঈসা (আঃ)-এর দায়িত্ব, দান করাও তেমনি তাঁর দায়িত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "For As Long As I Live",
          "bn": "যতদিন আমি জীবিত থাকি"
        },
        "p": [
          {
            "en": "The clause mā dumtu ḥayyan sets the term of all this: as long as I remain alive. At-Tabari reads it as for as long as I am living and present in this world. Ma'arif al-Qur'an says the injunction of prayer and zakāh is thus forever, meaning for the whole of his life, and that the reference is plainly to life in this world, since these duties can only be discharged here. There is no season in which the servant is off duty; the command runs to the last breath and stops only there.",
            "bn": "মা দুমতু হাইয়্যান কথাটি এই সবকিছুর মেয়াদ বেঁধে দেয়: যতদিন আমি জীবিত থাকি। তাবারী এর অর্থ করেন: যতদিন আমি বেঁচে আছি, এই দুনিয়ায় আছি। মাআরিফুল কুরআন বলে, নামাজ ও যাকাতের এই হুকুম তাই চিরকালের, মানে তাঁর গোটা জীবনের জন্য। আর এখানে স্পষ্টতই দুনিয়ার জীবনের কথা বলা হচ্ছে, কারণ এই দায়িত্বগুলো কেবল এখানেই পালন করা যায়। বান্দার ছুটির কোনো মৌসুম নেই। হুকুম চলে শেষ নিঃশ্বাস পর্যন্ত, থামে কেবল সেখানেই।"
          },
          {
            "en": "Ibn Kathir sets this line beside Allah's word to the Prophet Muhammad ﷺ in 15:99, worship your Lord until the certainty comes to you, that is, until death. He then relates through Mālik ibn Anas that in telling ʿĪsā (AS) his duty would last until he died, Allah was informing him of what his whole affair would be, and Mālik calls this the firmest proof against those who deny Allah's decree, since a life of obedience foretold in the cradle could only be a life already known to Him who ordained it.",
            "bn": "ইবন কাসীর এই বাক্যকে রাখেন ১৫:৯৯ আয়াতে নবী মুহাম্মদ ﷺ-কে বলা আল্লাহর কথার পাশে, তোমার রবের ইবাদত করো যতক্ষণ না নিশ্চিত জিনিস তোমার কাছে আসে, অর্থাৎ মৃত্যু। এরপর তিনি মালিক ইবন আনাসের সূত্রে আনেন যে, ঈসা (আঃ)-কে মৃত্যু পর্যন্ত তাঁর দায়িত্ব থাকার কথা জানিয়ে আল্লাহ তাঁকে জানিয়ে দিয়েছেন তাঁর গোটা ভবিষ্যৎ কী হবে। মালিক একে বলেন আল্লাহর তাকদীর অস্বীকারকারীদের বিরুদ্ধে সবচেয়ে পোক্ত দলিল, কারণ কোলে থাকতেই যে আনুগত্যের জীবনের খবর দেওয়া হলো, তা কেবল সেই জীবনই হতে পারে যা এর নির্ধারণকারীর আগে থেকেই জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narrations Behind It",
          "bn": "আয়াতের পেছনের বর্ণনা"
        },
        "p": [
          {
            "en": "It is worth being clear about what kind of material the readings above rest on. They reach us as athar, transmitted comments from early figures such as Mujahid, Sufyan ath-Thawrī, ʿAmr ibn Qays, Wuhayb ibn al-Ward, ʿAṭāʾ, and the report carried from Mālik, all preserved inside the tafsirs rather than as sayings of the Prophet ﷺ himself. In the commentaries consulted here, no sound Prophetic hadith is attached directly to 19:31; the verse's meaning rests on its own wording and on these transmitted explanations, and that is enough.",
            "bn": "উপরের ব্যাখ্যাগুলো কী ধরনের উৎসের উপর দাঁড়িয়ে, তা পরিষ্কার করে বলা দরকার। এগুলো 'আসার', অর্থাৎ পূর্বসূরিদের বর্ণিত মন্তব্য: মুজাহিদ, সুফইয়ান সাওরী, আমর ইবন কায়স, ওহাইব ইবনুল ওয়ারদ, আতা প্রমুখের কথা, আর মালিক থেকে আসা বর্ণনা। এ সবই সংরক্ষিত আছে তাফসীরের ভেতরে, নবী ﷺ-এর নিজের বাণী হিসেবে নয়। এখানে যেসব তাফসীর দেখা হয়েছে, তাতে ১৯:৩১ আয়াতের সঙ্গে সরাসরি জোড়া কোনো সহীহ মারফূ হাদিস নেই। আয়াতের অর্থ দাঁড়িয়ে আছে তার নিজের শব্দের উপর আর এই বর্ণিত ব্যাখ্যাগুলোর উপর, আর সেটুকুই যথেষ্ট।"
          },
          {
            "en": "Nor does 19:31 come with a reported occasion of revelation; it belongs to the flow of the cradle-speech that runs from 19:29 through the verses that follow, in which ʿĪsā (AS) answers the charge laid against his mother by testifying to what Allah has made him and enjoined upon him. The verses just after, 19:32 and 19:33, carry that same self-description forward, into dutifulness to his mother and the peace upon him at birth, death, and resurrection. Those belong to their own reflection; here it is enough to see that 19:31 is one link in a servant's unbroken testimony about himself.",
            "bn": "১৯:৩১ আয়াতের কোনো বর্ণিত শানে নুযূলও নেই। এটা কোলে থেকে দেওয়া সেই ভাষণের অংশ, যা ১৯:২৯ থেকে শুরু হয়ে পরের আয়াতগুলো জুড়ে চলে। সেখানে ঈসা (আঃ) তাঁর মায়ের বিরুদ্ধে তোলা অভিযোগের জবাব দেন সাক্ষ্য দিয়ে: আল্লাহ তাঁকে কী বানিয়েছেন আর কীসের হুকুম দিয়েছেন। ঠিক পরের দুই আয়াত, ১৯:৩২ ও ১৯:৩৩, সেই আত্মপরিচয়কে আরও এগিয়ে নেয়: মায়ের প্রতি সদাচার, আর জন্ম, মৃত্যু ও পুনরুত্থানের দিনে তাঁর উপর শান্তি। সেগুলোর আলোচনা আলাদা। এখানে এটুকু দেখাই যথেষ্ট যে এক বান্দা নিজের সম্পর্কে যে টানা সাক্ষ্য দিয়ে চলেছেন, ১৯:৩১ তারই একটি অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Servant, Never Lord",
          "bn": "বান্দা, প্রভু নন"
        },
        "p": [
          {
            "en": "Gather the whole verse now and hear whose testimony it is. He made me blessed; He enjoined upon me prayer and zakāh; the term of it is my life. In every clause the speaker is acted upon, and Allah is the actor. Ibn Kathir puts it directly: the first thing ʿĪsā (AS) said, in 19:30, was to declare his Lord's honour and his own servanthood. A being who receives his blessing and his commands from another is, by his own account, a servant of that other, and nothing higher.",
            "bn": "এবার গোটা আয়াত একসঙ্গে ধরুন, আর শুনুন এটা কার সাক্ষ্য। তিনি আমাকে বরকতময় করেছেন; তিনি আমাকে নামাজ ও যাকাতের হুকুম দিয়েছেন; এর মেয়াদ আমার জীবন। প্রতিটি বাক্যে কাজ করছেন আল্লাহ, আর যিনি কথা বলছেন, কাজটা হচ্ছে তাঁর উপর। ইবন কাসীর সোজাসুজি বলেন, ১৯:৩০ আয়াতে ঈসা (আঃ) সবার আগে যা বললেন, তা হলো রবের মর্যাদার ঘোষণা আর নিজে বান্দা হওয়ার স্বীকৃতি। বরকত আর হুকুম, দুটোই যিনি অন্যের কাছ থেকে পান, তিনি নিজের কথাতেই সেই দাতার বান্দা, এর চেয়ে উঁচু কিছু নন।"
          },
          {
            "en": "So the very verse that a later tradition would raise ʿĪsā (AS) above his station on is, in his own mouth, his clearest word that he is a creature of Allah, blessed because Allah blessed him and bound because Allah bound him. It is said not in dispute but gently, by a prophet honoured above almost every creature, pointing away from himself toward Him whom he serves. The reader is simply asked to take him as he described himself. And that is where our own share opens: to be, like him, a servant who leaves good in every place and keeps the standing order to pray and give until death.",
            "bn": "পরবর্তী কালের এক ধারা যে আয়াতকে ধরে ঈসা (আঃ)-কে তাঁর মর্যাদার উপরে তুলতে চায়, সেই আয়াতই তাঁর নিজের মুখে সবচেয়ে স্পষ্ট ঘোষণা যে তিনি আল্লাহর এক সৃষ্টি। তিনি বরকতময়, কারণ আল্লাহ তাঁকে বরকত দিয়েছেন; তিনি দায়বদ্ধ, কারণ আল্লাহ তাঁকে দায়িত্বে বেঁধেছেন। কথাটা তিনি তর্কের সুরে বলেননি, বলেছেন নরম করে। সৃষ্টির প্রায় সবার উপরে সম্মান পাওয়া এক নবী নিজের দিক থেকে চোখ সরিয়ে ইশারা করছেন তাঁর দিকে, যাঁর তিনি ইবাদত করেন। পাঠকের কাছে চাওয়া শুধু এটুকু: তিনি নিজের যে পরিচয় দিয়েছেন, তাঁকে সেভাবেই মানা। আর এখানেই আমাদের নিজেদের ভাগের কথা আসে: তাঁর মতো বান্দা হওয়া, যে প্রতিটি জায়গায় কল্যাণ রেখে যায়, আর মৃত্যু পর্যন্ত নামাজ ও দানের স্থায়ী হুকুম আঁকড়ে থাকে।"
          }
        ]
      }
    ]
  },
  "19:32": {
    "sections": [
      {
        "h": {
          "en": "Made Dutiful, Or Enjoined",
          "bn": "সদাচারী বানানো, নাকি আদেশ"
        },
        "p": [
          {
            "en": "The cradle speech that opened in 19:30 with I am the servant of Allah runs on. After the blessing, the prayer and the zakāh of 19:31, ʿĪsā (AS) adds: wa barran bi-wālidatī, and dutiful to my mother. At-Tabari reads the word as joined to what came before: He made me blessed, and dutiful, that is, He made me dutiful to my mother. Al-Baghawi and al-Muyassar give the same construction. At-Tabari adds that barr here means bārr, the one who is dutiful, as in the saying he is barr to his father, and that the reciters of the great cities read it with the vowel a on its first letter.",
            "bn": "১৯:৩০ আয়াতে দোলনার যে কথা শুরু হয়েছিল ‘আমি আল্লাহর বান্দা’ দিয়ে, তা চলছেই। ১৯:৩১ আয়াতে বরকত, নামায আর যাকাতের কথা বলার পর ঈসা (আঃ) যোগ করেন: ওয়া বাররাম বিওয়ালিদাতী, আর আমার মায়ের প্রতি সদাচারী। তাবারী শব্দটিকে আগের কথার সঙ্গে জুড়ে পড়েন। অর্থ দাঁড়ায়: তিনি আমাকে বরকতময় করেছেন, আর সদাচারীও, মানে আমার মায়ের প্রতি সদাচারী বানিয়েছেন। বাগাভী আর মুয়াসসারও বাক্যটি এভাবেই সাজান। তাবারী আরও বলেন, এখানে ‘বার্র’ আর ‘বা-র্র’ একই অর্থ বহন করে, অর্থাৎ যে সদাচারী। যেমন বলা হয়, সে তার বাবার প্রতি বার্র। বড় শহরগুলোর কারীরা শব্দটির প্রথম অক্ষর যবর দিয়ে পড়েছেন।"
          },
          {
            "en": "At-Tabari then records a report from Abu Nahik, who took the phrase another way: He enjoined upon me prayer, zakāh and dutifulness to parents, just as He enjoined those. On that reading, at-Tabari explains, the word falls under the verb of enjoining, as one more thing commanded. Ibn Kathir and as-Saʿdī both gloss the clause in this second way: He commanded me to be dutiful to my mother; He enjoined me also to be good to her. The two readings do not quarrel over the duty itself. One makes it a trait Allah placed in him, the other an order he was given. On either, it came from Allah.",
            "bn": "এরপর তাবারী আবু নাহীকের একটি বর্ণনা আনেন। তিনি বাক্যটি ভিন্নভাবে বুঝেছিলেন: তিনি আমাকে নামায, যাকাত আর পিতামাতার প্রতি সদাচারের আদেশ দিয়েছেন, যেমন ওই দুটির আদেশ দিয়েছেন। তাবারী ব্যাখ্যা করেন, এই পাঠে শব্দটি আদেশের ক্রিয়ার অধীনে পড়ে, আদিষ্ট বিষয়গুলোর আরেকটি হয়ে। ইবন কাসীর আর সা'দী দুজনেই এ দ্বিতীয় পথে ব্যাখ্যা দেন। ইবন কাসীরের ভাষায়: তিনি আমাকে মায়ের প্রতি সদাচারের হুকুম দিয়েছেন। সা'দীর ভাষায়: মায়ের প্রতি ভালো ব্যবহারেরও তিনি আমাকে আদেশ করেছেন। কর্তব্য নিয়ে দুই পাঠে কোনো বিরোধ নেই। একটিতে এ গুণ আল্লাহ তাঁর ভেতরে রেখেছেন, অন্যটিতে এ তাঁর প্রতি দেওয়া হুকুম। দুই দিক থেকেই উৎস আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Only His Mother Named",
          "bn": "শুধু মায়ের নাম"
        },
        "p": [
          {
            "en": "The verse names one parent. Al-Qurtubi reports from Ibn ʿAbbās (RA) that when ʿĪsā said dutiful to my mother, and did not say bi-wālidī, a word that would have brought in a father, it was known that his was a matter from Allah. Ma'arif al-Qur'an makes the same observation: only the mother is mentioned here and not both parents, and so it is implied that his birth was a miracle, without a father. It adds that such speech coming from an infant was itself a miracle that proved that birth.",
            "bn": "আয়াতে পিতামাতার একজনেরই নাম এসেছে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ঈসা (আঃ) যখন বললেন ‘আমার মায়ের প্রতি সদাচারী’, আর ‘বিওয়ালিদী’ বললেন না, যে শব্দে বাবাও এসে পড়তেন, তখনই বোঝা গেল তাঁর ব্যাপারটা আল্লাহর পক্ষ থেকে। মাআরিফুল কুরআনও একই কথা বলে। এখানে শুধু মায়ের উল্লেখ, পিতামাতা দুজনের নয়। তাতে ইঙ্গিত মেলে, তাঁর জন্ম ছিল অলৌকিক, বাবা ছাড়াই। মাআরিফ আরও বলে, দুধের শিশুর মুখে এমন কথা নিজেই এক মুজিজা, যা সেই জন্মের প্রমাণ হয়ে দাঁড়ায়।"
          },
          {
            "en": "The setting sharpens the point. In 19:27 and 19:28 his people met Maryam (AS) with a charge, reminding her that her father was no evil man and her mother was not unchaste. She pointed to the child, and the child answered. Al-Qurtubi says his speaking was to make his mother's innocence plain, and that her innocence of the charge was established by his speech in the cradle. Read that way, the words in which he names his duty to her are themselves part of how that duty was first carried out: they are among the words that cleared her name.",
            "bn": "প্রেক্ষাপট কথাটাকে আরও ধারালো করে। ১৯:২৭ ও ১৯:২৮ আয়াতে তাঁর সম্প্রদায় মারইয়াম (আঃ)-কে অভিযোগ নিয়ে ঘিরে ধরে। তারা মনে করিয়ে দেয়, তাঁর বাবা খারাপ লোক ছিলেন না, মাও অসতী ছিলেন না। তিনি শিশুর দিকে ইশারা করলেন, আর শিশুই জবাব দিল। কুরতুবী বলেন, এই কথা বলার উদ্দেশ্য ছিল মায়ের নির্দোষিতা স্পষ্ট করা। দোলনায় তাঁর কথাতেই অভিযোগ থেকে মায়ের মুক্তি প্রতিষ্ঠিত হয়। এভাবে দেখলে, যে কথায় তিনি মায়ের প্রতি নিজের কর্তব্যের উল্লেখ করছেন, সে কথাই সেই কর্তব্য পালনের প্রথম ধাপ। মায়ের নাম যে কথাগুলো কলঙ্কমুক্ত করেছিল, এগুলো তারই অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Placed Right After Worship",
          "bn": "ইবাদতের ঠিক পরেই"
        },
        "p": [
          {
            "en": "Why mention his mother here, straight after prayer and zakāh? Ibn Kathir answers that he named it after obedience to Allah his Lord because Allah very often pairs the command to worship Him with dutifulness to parents. He cites two verses: your Lord has decreed that you worship none but Him, and goodness to parents (17:23); and give thanks to Me and to your parents, to Me is the return (31:14). The order of 19:31 and 19:32 follows the same pattern: first what is owed to Allah, then, without a break, what is owed to the mother.",
            "bn": "নামায আর যাকাতের ঠিক পরেই মায়ের কথা কেন? ইবন কাসীর জবাব দেন: রবের আনুগত্যের পর তিনি এর উল্লেখ করেছেন, কারণ আল্লাহ বহু জায়গায় নিজের ইবাদতের আদেশের সঙ্গে পিতামাতার প্রতি সদাচারের আদেশ জুড়ে দেন। তিনি দুটি আয়াত আনেন। একটি ১৭:২৩: তোমার রব ফয়সালা করেছেন, তোমরা তাঁকে ছাড়া কারও ইবাদত করবে না, আর পিতামাতার সঙ্গে সদ্ব্যবহার করবে। অন্যটি ৩১:১৪: আমার প্রতি আর তোমার পিতামাতার প্রতি কৃতজ্ঞ হও, ফিরে আসা আমারই কাছে। ১৯:৩১ ও ১৯:৩২ আয়াতের বিন্যাসও তাই। আগে আল্লাহর হক, তারপর কোনো বিরতি ছাড়াই মায়ের হক।"
          },
          {
            "en": "As-Saʿdī spells out what the duty holds: to be good to her with the utmost goodness and to do what is fitting toward her, because of her honour and her virtue, and because she is a mother, with the right of having borne him and all that follows from it. Al-Qurtubi draws a ruling from the passage. It shows, he says, that prayer, zakāh and dutifulness to parents were obligatory on the nations of the past, a ruling that stands and was never abrogated. The duty to one's mother did not begin with this Ummah; it reaches back through the prophets before.",
            "bn": "সা'দী কর্তব্যটার ভেতরের কথা খুলে বলেন। মায়ের প্রতি সর্বোচ্চ সদ্ব্যবহার করা, আর তাঁর প্রতি যা করা উচিত তা পালন করা। কারণ তাঁর মর্যাদা আছে, ফজিলত আছে, আর তিনি মা। জন্ম দেওয়ার হক তাঁর, সেই সঙ্গে তার পরের সব কিছুর হকও। কুরতুবী এই অংশ থেকে একটি বিধান বের করেন। তাঁর মতে এতে বোঝা যায়, নামায, যাকাত আর পিতামাতার প্রতি সদাচার আগের উম্মতগুলোর উপরও ফরজ ছিল। এ বিধান বহাল আছে, কখনো রহিত হয়নি। কাজেই মায়ের প্রতি কর্তব্য এই উম্মত থেকে শুরু হয়নি, এর শিকড় আগের নবীদের যুগ পর্যন্ত ছড়ানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Your Mother, Three Times",
          "bn": "তিনবার মায়ের নাম"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it, and the reports they do carry, from Qatādah and others, are comments of early scholars rather than sayings of the Prophet ﷺ. There is, however, a sound narration that speaks to the verse's subject in general terms. It is not tied to 19:32 by any of these tafsirs, and it is quoted here for its theme alone, as a general teaching on the right of mothers.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি। তারা কাতাদা ও অন্যদের যে বর্ণনাগুলো আনে, সেগুলো প্রথম যুগের আলেমদের মন্তব্য, নবী ﷺ-এর বাণী নয়। তবে একটি সহীহ বর্ণনা আছে, যা সাধারণভাবে এ আয়াতের বিষয় নিয়েই কথা বলে। এই তাফসীরগুলোর কোনোটি একে ১৯:৩২ আয়াতের সঙ্গে বাঁধেনি। এখানে তা আনা হলো শুধু বিষয়ের মিলের জন্য, মায়ের হক নিয়ে একটি সাধারণ শিক্ষা হিসেবে।"
          },
          {
            "en": "Al-Bukhari records it in his Sahih, no. 5971, from Abu Hurayra (RA): A man came to Allah's Messenger ﷺ and said, \"O Allah's Messenger! Who is more entitled to be treated with the best companionship by me?\" The Prophet ﷺ said, \"Your mother.\" The man said, \"Who is next?\" The Prophet said, \"Your mother.\" The man further said, \"Who is next?\" The Prophet ﷺ said, \"Your mother.\" The man asked for the fourth time, \"Who is next?\" The Prophet ﷺ said, \"Your father.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে, ৫৯৭১ নম্বরে, আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন: এক ব্যক্তি আল্লাহর রাসূল ﷺ-এর কাছে এসে বলল, ‘হে আল্লাহর রাসূল! আমার কাছ থেকে সবচেয়ে উত্তম সাহচর্য পাওয়ার সবচেয়ে বেশি হকদার কে?’ নবী ﷺ বললেন, ‘তোমার মা।’ লোকটি বলল, ‘তারপর কে?’ নবী বললেন, ‘তোমার মা।’ লোকটি আবার বলল, ‘তারপর কে?’ নবী ﷺ বললেন, ‘তোমার মা।’ লোকটি চতুর্থবার জিজ্ঞেস করল, ‘তারপর কে?’ নবী ﷺ বললেন, ‘তোমার বাবা।’"
          },
          {
            "en": "Al-Bukhari also records from Abu Hurayra (RA), no. 3436, the Prophet's ﷺ saying that none spoke in the cradle but three, and the first he names is ʿĪsā (AS). That narration is too long to quote whole here, and it is not clipped. It too is general, not attached to this verse by the commentaries, though one of its stories, of a man of Bani Isra'il named Jurayj, turns on a mother who called her son while he was praying.",
            "bn": "বুখারী আবু হুরায়রা (রাঃ) থেকে ৩৪৩৬ নম্বরে নবী ﷺ-এর আরেকটি বাণী এনেছেন: দোলনায় তিনজন ছাড়া কেউ কথা বলেনি, আর তাদের প্রথম নামটি ঈসা (আঃ)-এর। বর্ণনাটি এত দীর্ঘ যে এখানে পুরোটা উদ্ধৃত করা যায় না, আর কেটে ছোট করেও দেওয়া হচ্ছে না। এটিও সাধারণ বর্ণনা, তাফসীরগুলো একে এ আয়াতের সঙ্গে বাঁধেনি। তবে এর একটি কাহিনি বনী ইসরাঈলের জুরাইজ নামের এক ব্যক্তিকে নিয়ে, আর সে কাহিনির মোড় ঘোরে এক মাকে ঘিরে, যিনি ছেলেকে ডেকেছিলেন যখন ছেলে নামাযে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tyrant He Was Not",
          "bn": "যে জাব্বার তিনি নন"
        },
        "p": [
          {
            "en": "Then comes the denial: wa lam yajʿalnī jabbāran shaqiyyā, and He has not made me a jabbār, a shaqī. At-Tabari explains jabbār as one who is arrogant against Allah in what He commanded and forbade him; rather, ʿĪsā is saying, He humbled me to His obedience and made me humble. Ibn Kathir reads it as not too proud to worship Him, obey Him and be dutiful to my mother, and so become wretched by it. As-Saʿdī joins the two directions that arrogance can take: arrogant toward Allah, and raising oneself above His servants.",
            "bn": "এরপর আসে অস্বীকৃতি: ওয়া লাম ইয়াজআলনী জাব্বারান শাকিয়্যা, আর তিনি আমাকে জাব্বার ও শাকী বানাননি। তাবারী জাব্বারের ব্যাখ্যা দেন এভাবে: যে আল্লাহর আদেশ-নিষেধের ব্যাপারে তাঁর বিরুদ্ধে অহংকার করে। ঈসা (আঃ) যেন বলছেন, তিনি বরং আমাকে তাঁর আনুগত্যে নত করেছেন, বিনয়ী বানিয়েছেন। ইবন কাসীরের পাঠে অর্থ হলো: তাঁর ইবাদত, তাঁর আনুগত্য আর মায়ের প্রতি সদাচারের বেলায় আমাকে এমন অহংকারী করেননি যে তার ফলে হতভাগা হয়ে যাই। সা'দী অহংকারের দুই দিক একসঙ্গে ধরেন। একটি আল্লাহর প্রতি ঔদ্ধত্য, অন্যটি তাঁর বান্দাদের উপর নিজেকে উঁচু করে দেখা।"
          },
          {
            "en": "Al-Qurtubi gives the word a harder edge: one who holds himself great and proud, who kills and strikes in anger. He adds a second definition, introduced with it was said: the jabbār is one who never sees that anyone has any right over him at all. Ibn Kathir relays Sufyān ath-Thawrī: the jabbār shaqī is the one who gives himself over to anger. Taken together, the word describes a person whose pride has outgrown every claim on him, whether Allah's, a mother's or anyone else's, and who lets his anger do the speaking.",
            "bn": "কুরতুবী শব্দটিকে আরও কঠিন রূপে দেখান: যে নিজেকে বড় মনে করে, দম্ভ করে, রাগের মাথায় মারে, খুন করে। ‘বলা হয়েছে’ বলে তিনি দ্বিতীয় একটি সংজ্ঞাও আনেন: জাব্বার সে, যে কখনো মনে করে না তার উপর কারও কোনো হক আছে। ইবন কাসীর সুফিয়ান সাওরীর কথা উদ্ধৃত করেন: জাব্বার শাকী সে, যে রাগের হাতে নিজেকে ছেড়ে দেয়। সব মিলিয়ে শব্দটি এমন মানুষের ছবি আঁকে, যার অহংকার তার উপর থাকা সব দাবিকে ছাড়িয়ে গেছে। আল্লাহর দাবি, মায়ের দাবি, কারও দাবিই সে আর মানে না, আর তার হয়ে কথা বলে তার রাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Wretched, Read Several Ways",
          "bn": "শাকী শব্দের নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Shaqī draws several glosses. Al-Qurtubi gives first khāʾiban min al-khayr, one who has missed out on good. He reports from Ibn ʿAbbās (RA) a sharper sense: ʿāqq, undutiful to parents. Then come two more, each introduced with it was said: disobedient to his Lord; and one who abandons Allah's command and so becomes wretched, as Iblīs became wretched when he abandoned His command. Al-Baghawi and al-Muyassar give disobedient to his Lord, and al-Baghawi adds, again with it was said, that the shaqī is the one who sins and does not repent.",
            "bn": "শাকী শব্দের ব্যাখ্যা অনেক রকম। কুরতুবী প্রথমে বলেন খাইবান মিনাল খাইর, অর্থাৎ যে কল্যাণ থেকে বঞ্চিত। ইবন আব্বাস (রাঃ) থেকে তিনি আরও ধারালো একটি অর্থ আনেন: আক্ক, পিতামাতার অবাধ্য। এরপর ‘বলা হয়েছে’ দিয়ে আরও দুটি মত। এক, যে রবের নাফরমান। দুই, যে আল্লাহর আদেশ ছেড়ে দিয়ে হতভাগা হয়, যেমন ইবলীস আদেশ অমান্য করে হতভাগা হয়েছিল। বাগাভী আর মুয়াসসার অর্থ করেন রবের নাফরমান। বাগাভী ‘বলা হয়েছে’ বলে যোগ করেন: শাকী সে, যে গুনাহ করে অথচ তওবা করে না।"
          },
          {
            "en": "As-Saʿdī reads it as wretched in this world or the next, and turns the denial into its positive: Allah made him obedient, submissive and lowly before Him, humble toward His servants, happy in this world and the Hereafter, he and whoever followed him. Ibn ʿAbbās's gloss deserves another look. If shaqī can mean undutiful to parents, the verse's two halves face each other exactly: dutiful to my mother, and not made undutiful. The second clause then says in the negative what the first has said in the positive.",
            "bn": "সা'দী অর্থ করেন দুনিয়ায় বা আখিরাতে হতভাগা। তারপর অস্বীকৃতিকে উল্টে তার ইতিবাচক রূপটা দেখান: আল্লাহ তাঁকে বানিয়েছেন অনুগত, তাঁর সামনে নত ও বিনীত, তাঁর বান্দাদের প্রতি নম্র, দুনিয়া ও আখিরাতে সৌভাগ্যবান। তিনি নিজে, আর যারা তাঁকে অনুসরণ করেছে তারাও। ইবন আব্বাসের ব্যাখ্যাটা আরেকবার ভেবে দেখার মতো। শাকী যদি পিতামাতার অবাধ্য অর্থ দেয়, তাহলে আয়াতের দুই অংশ মুখোমুখি দাঁড়ায়। মায়ের প্রতি সদাচারী, আর অবাধ্য বানানো হয়নি। প্রথম অংশ যা হ্যাঁ-বাচক ভাষায় বলেছে, দ্বিতীয় অংশ তা-ই বলছে না-বাচক ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Undutifulness Leads",
          "bn": "অবাধ্যতা কোথায় গিয়ে ঠেকে"
        },
        "p": [
          {
            "en": "Ibn Kathir relays a saying from some of the Salaf, which at-Tabari carries with a chain through ʿAbdullāh ibn Wāqid Abū Rajāʾ from some of the people of knowledge: you will not find anyone undutiful to his parents without finding him jabbār and shaqī. Then he recited this verse. He added: and you will not find anyone who treats badly those in his charge without finding him conceited and boastful, and he recited the words of 4:36 about those your right hands possess, that Allah does not love the conceited and boastful.",
            "bn": "ইবন কাসীর সালাফের কারও কারও একটি কথা আনেন। তাবারী একই কথা সনদসহ আনেন আবদুল্লাহ ইবন ওয়াকিদ আবু রাজা থেকে, তিনি কিছু আলেম থেকে। কথাটি এই: পিতামাতার অবাধ্য কাউকে পাবে না, যাকে জাব্বার ও শাকী পাবে না। তারপর তিনি এ আয়াত পড়েন। তিনি আরও বলেন: অধীনস্থদের সঙ্গে খারাপ আচরণ করে এমন কাউকে পাবে না, যাকে দাম্ভিক ও অহংকারী পাবে না। তারপর তিনি ৪:৩৬ আয়াতের সেই অংশ পড়েন, যেখানে ডান হাতের অধিকারভুক্তদের কথা আছে, আর আছে যে আল্লাহ দাম্ভিক অহংকারীকে ভালোবাসেন না।"
          },
          {
            "en": "The saying is an observation from experience, not a hadith, given here as the commentators give it. Its logic is still worth weighing. Undutifulness rarely begins as hatred. More often it begins as a feeling of having outgrown the person who raised you, as if her claims no longer bind. That is close to al-Qurtubi's second jabbār, who sees no right of anyone over him. The verse sets the remedy beside the illness: dutifulness to the mother stands in the same breath as the denial of tyranny.",
            "bn": "কথাটি অভিজ্ঞতা থেকে আসা পর্যবেক্ষণ, হাদিস নয়। তাফসীরকারেরা যেভাবে এনেছেন, এখানেও সেভাবেই আনা হলো। তবু এর যুক্তিটা ভেবে দেখার মতো। অবাধ্যতা সাধারণত ঘৃণা দিয়ে শুরু হয় না। বেশির ভাগ সময় শুরু হয় এক অনুভূতি থেকে: যিনি বড় করেছেন, তাঁকে আমি ছাড়িয়ে এসেছি, তাঁর দাবি আর আমার উপর খাটে না। কুরতুবীর দ্বিতীয় সংজ্ঞার জাব্বারের সঙ্গে এর মিল স্পষ্ট, যে নিজের উপর কারও হক দেখে না। আয়াত রোগের পাশেই ওষুধ রেখেছে। মায়ের প্রতি সদাচার আর জাব্বার না হওয়া, দুটো কথা এক নিঃশ্বাসে।"
          },
          {
            "en": "At-Tabari carries from Qatādah, introduced with it was mentioned to us, that ʿĪsā would say: ask me, for my heart is soft, and I am small in my own eyes, from the humility Allah had given him. Al-Qurtubi describes ʿĪsā (AS) as utterly humble: he ate from the trees, wore garments of hair, sat on the dust and sheltered wherever night overtook him, with no dwelling of his own. These come as reports in the tafsirs, not as narrations from the Prophet ﷺ, and they are given here as such.",
            "bn": "তাবারী কাতাদা থেকে ‘আমাদের কাছে উল্লেখ করা হয়েছে’ বলে একটি বর্ণনা আনেন। ঈসা (আঃ) বলতেন: আমাকে জিজ্ঞেস করো, আমার মন নরম, আর নিজের চোখে আমি ছোট। আল্লাহ তাঁকে যে বিনয় দিয়েছিলেন, এ তারই প্রকাশ। কুরতুবী ঈসা (আঃ)-এর বিনয়কে চরম বলে বর্ণনা করেন। তিনি গাছের ফল-পাতা খেতেন, পশমের পোশাক পরতেন, মাটিতে বসতেন। যেখানে রাত নামত, সেখানেই আশ্রয় নিতেন, নিজের কোনো ঘর ছিল না। এগুলো তাফসীরে আসা বর্ণনা, নবী ﷺ থেকে আসা হাদিস নয়, আর এখানে সেভাবেই আনা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Blessed Is The Follower",
          "bn": "অনুসারীই সৌভাগ্যবান"
        },
        "p": [
          {
            "en": "Qatādah's other report, again introduced with it was mentioned to us, appears in both at-Tabari and Ibn Kathir. A woman saw the son of Maryam raising the dead and healing the blind and the leper, among signs Allah gave him power over and permitted him, and she said: blessed is the womb that carried you and the breast that nursed you. He answered her: blessed is whoever recites the Book of Allah and follows what is in it, and is not jabbār shaqī. At-Tabari's wording has the Book of Allah; Ibn Kathir's has the word of Allah.",
            "bn": "কাতাদার আরেকটি বর্ণনা, এটিও ‘আমাদের কাছে উল্লেখ করা হয়েছে’ বলে শুরু, তাবারী ও ইবন কাসীর দুজনেই এনেছেন। এক নারী দেখলেন, মারইয়াম-পুত্র মৃতকে জীবিত করছেন, জন্মান্ধ আর কুষ্ঠরোগীকে সারিয়ে তুলছেন। এগুলো ছিল সেই নিদর্শন, যার ক্ষমতা আল্লাহ তাঁকে দিয়েছিলেন, যার অনুমতি দিয়েছিলেন। নারীটি বললেন: ধন্য সেই গর্ভ, যা তোমাকে ধারণ করেছে, আর সেই স্তন, যা তোমাকে দুধ পান করিয়েছে। তিনি জবাব দিলেন: ধন্য সে, যে আল্লাহর কিতাব তিলাওয়াত করে, তাতে যা আছে তা মেনে চলে, আর জাব্বার শাকী নয়। তাবারীর পাঠে আছে আল্লাহর কিতাব, ইবন কাসীরের পাঠে আল্লাহর কালাম।"
          },
          {
            "en": "Notice where his answer moves the blessing. The woman offered it to the mother who bore him; his reply carries it to anyone who follows what Allah revealed and refuses arrogance, and ends on this verse's own words. The next verse, 19:33, closes the cradle speech with peace upon him the day he was born, the day he dies and the day he is raised alive. This verse describes what ʿĪsā (AS) said of himself, in honour of his mother and his Lord. It licenses nothing against any living person or community, Christians today included.",
            "bn": "খেয়াল করুন, তাঁর জবাব সৌভাগ্যকে কোথায় সরিয়ে নিল। নারীটি তা দিয়েছিলেন সেই মাকে, যিনি তাঁকে জন্ম দিয়েছেন। তাঁর জবাব তা পৌঁছে দিল এমন যে কারও কাছে, যে আল্লাহর নাজিল করা বিধান মানে আর অহংকার ছাড়ে। জবাবটা শেষও হলো এ আয়াতেরই শব্দে। পরের আয়াত ১৯:৩৩ দোলনার কথা শেষ করে শান্তির কথায়: যেদিন তিনি জন্মেছেন, যেদিন মারা যাবেন, আর যেদিন জীবিত হয়ে উঠবেন। এ আয়াত বর্ণনা করে ঈসা (আঃ) নিজের সম্পর্কে কী বলেছেন, মা আর রবের সম্মানে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না, আজকের খ্রিস্টানরাও এর বাইরে নন।"
          },
          {
            "en": "What the verse leaves the reader is a pairing. A prophet given the Scripture and made blessed names, among his first words, his duty to his mother, and in the same breath disowns tyranny and wretchedness. These are not separate virtues. To be dutiful is to admit that someone has a right over you; to be a jabbār, in al-Qurtubi's second definition, is to deny that anyone has. Whoever grows impatient with a mother's claims has found the first thread of that arrogance, and the verse shows which way to pull it.",
            "bn": "আয়াতটি পাঠকের হাতে একটি জোড়া রেখে যায়। কিতাবপ্রাপ্ত, বরকতময় একজন নবী তাঁর প্রথম কথাগুলোর মধ্যেই মায়ের প্রতি কর্তব্যের উল্লেখ করেন, আর একই নিঃশ্বাসে জাব্বার ও শাকী হওয়াকে অস্বীকার করেন। এ দুটো আলাদা গুণ নয়। সদাচারী হওয়া মানে মেনে নেওয়া যে আপনার উপর কারও হক আছে। কুরতুবীর দ্বিতীয় সংজ্ঞায় জাব্বার হওয়া মানে অস্বীকার করা যে কারও হক আছে। মায়ের দাবিতে যিনি অধৈর্য হয়ে ওঠেন, তিনি সেই অহংকারের প্রথম সুতাটা খুঁজে পেয়েছেন। কোন দিকে টানলে তা খুলে আসে, আয়াত তা দেখিয়ে দেয়।"
          }
        ]
      }
    ]
  },
  "19:34": {
    "sections": [
      {
        "h": {
          "en": "The Child Is Named",
          "bn": "শিশুটির নাম ঘোষণা"
        },
        "p": [
          {
            "en": "Dhalika 'Isa ibnu Maryam: that is 'Isa, son of Maryam. The cradle has just fallen silent. Through 19:30 to 19:33 the infant has spoken for himself, and now another voice takes over. Ibn Kathir reads the verse as Allah addressing His Messenger ﷺ: that is what We have narrated to you of the report of 'Isa. Al-Muyassar says it in plain words: he whose description and story We told you, O Messenger, is 'Isa son of Maryam, without doubt or uncertainty.",
            "bn": "যালিকা ঈসাবনু মারইয়াম: ইনিই মারইয়ামের পুত্র ঈসা। দোলনা সবে চুপ হয়েছে। ১৯:৩০ থেকে ১৯:৩৩ পর্যন্ত শিশুটি নিজের কথা নিজে বলেছে। এবার অন্য এক কণ্ঠ কথা ধরে। ইবন কাসীর আয়াতটিকে পড়েন রাসূল ﷺ-এর প্রতি আল্লাহর সম্বোধন হিসেবে: ঈসার যে খবর আমি তোমাকে শোনালাম, এই সেই। মুয়াসসার কথাটা বলে সাদামাটা ভাষায়। হে রাসূল, যাঁর গুণ আর কাহিনি আমি তোমাকে বললাম, তিনিই মারইয়ামের পুত্র ঈসা, এতে কোনো সন্দেহ বা দ্বিধা নেই।"
          },
          {
            "en": "At-Tabari lingers on the pointing word. This, he paraphrases, whose description I have made clear and whose report I have given you, the boy whom Maryam carried, is 'Isa son of Maryam; this description is his and this report is his. Al-Baghawi carries a gloss from az-Zajjaj that points back to one sentence: the one who said, I am the servant of Allah, is 'Isa son of Maryam. The name is fastened to the child's first words about himself, servant before anything else, which is how 19:30 opened.",
            "bn": "ইশারার শব্দটিতে তাবারী একটু থামেন। তাঁর ভাষায় কথাটা দাঁড়ায় এমন: যাঁর গুণ আমি খুলে বললাম, যাঁর খবর তোমাদের দিলাম, মারইয়াম যে শিশুকে গর্ভে ধারণ করেছিলেন, তিনিই মারইয়ামের পুত্র ঈসা। এ গুণ তাঁরই, এ খবরও তাঁরই। বাগাভী যাজ্জাজের একটি ব্যাখ্যা আনেন, যা ইশারা করে একটিমাত্র বাক্যের দিকে। যিনি বলেছিলেন, আমি আল্লাহর বান্দা, তিনিই মারইয়ামের পুত্র ঈসা। নামটা তাই জুড়ে আছে নিজের সম্পর্কে শিশুর প্রথম কথার সঙ্গে: সবার আগে তিনি বান্দা। ১৯:৩০ আয়াত শুরুই হয়েছিল এ কথা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Through His Mother",
          "bn": "মায়ের নামে পরিচয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the identification as a creed handed to the listener: that is the one We mentioned, so hold him to be exactly that. He names what it answers on each side. Not as the Jews said, that he was born outside lawful wedlock and was the son of Yusuf the carpenter; and not as the Christians said, that he is God or the son of God. At-Tabari sets out the same two rejected claims in Allah's voice: say this about 'Isa, O people, and not what either party said.",
            "bn": "কুরতুবী এই পরিচয়কে পড়েন শ্রোতার হাতে তুলে দেওয়া এক আকীদা হিসেবে। যাঁর কথা আমি বললাম, তিনিই মারইয়ামের পুত্র ঈসা, কাজেই তাঁকে ঠিক এভাবেই বিশ্বাস করো। এরপর তিনি দেখান, কথাটা দুই দিকের দুটি দাবির জবাব দেয়। ইহুদিরা বলেছিল, তাঁর জন্ম বৈধ বিয়ের বাইরে, আর তিনি কাঠমিস্ত্রি ইউসুফের ছেলে। আয়াতের কথা তেমন নয়। খ্রিস্টানরা বলেছিল, তিনিই ইলাহ, অথবা ইলাহের পুত্র। আয়াতের কথা তেমনও নয়। তাবারী একই দুটি দাবি বাতিল করেন আল্লাহর জবানিতে: হে মানুষ, ঈসা সম্পর্কে এ কথাই বলো, দুই দলের কারও কথা নয়।"
          },
          {
            "en": "At-Tabari adds that the first party called him a sorcerer and a liar, and he closes the second claim with the answer 19:35 will give: Allah has not taken a son, and it does not befit Him. Ma'arif al-Qur'an calls the two positions opposite extremes, some raising him so high that they called him the son of Allah, others denigrating him. The phrase son of Maryam stands between the two. Since 19:16 the surah has told his story through his mother; this is its first verse to say his name, and it gives hers with it.",
            "bn": "প্রথম দাবির বর্ণনায় তাবারী যোগ করেন, তারা তাঁকে জাদুকর ও মিথ্যাবাদীও বলেছিল। দ্বিতীয় দাবির বর্ণনা তিনি শেষ করেন সেই জবাব দিয়ে, যা ১৯:৩৫ আয়াতে আসবে: আল্লাহ কোনো সন্তান গ্রহণ করেননি, আর তা তাঁর শানের উপযুক্তও নয়। মাআরিফুল কুরআন দুটি অবস্থানকে বলে দুই বিপরীত প্রান্ত। এক দল তাঁকে এত উঁচুতে তুলল যে আল্লাহর পুত্র বলে বসল, অন্য দল তাঁকে হেয় করল। মারইয়ামের পুত্র কথাটি দাঁড়িয়ে আছে এ দুইয়ের মাঝখানে। ১৯:১৬ থেকে সূরাটি তাঁর কাহিনি বলে এসেছে মায়ের দিক থেকে। সূরা মারইয়ামে তাঁর নাম এই প্রথম এল, আর এল মায়ের নামের সঙ্গে জুড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qawlu Or Qawla",
          "bn": "কাওলু, না কাওলা"
        },
        "p": [
          {
            "en": "Then come two words: qawl al-haqq, the word of truth. The readers divided over one vowel on the first of them. At-Tabari reports that the general body of readers of the Hijaz and Iraq read qawlu, in the nominative, and Ibn Kathir calls it the reading of the majority. 'Asim and 'Abdullah ibn 'Amir read qawla, in the accusative, as at-Tabari, al-Qurtubi and Ibn Kathir all record; al-Baghawi adds Ya'qub to them. The Arabic printed with this verse carries the accusative, and Ma'arif al-Qur'an calls it the normal reading.",
            "bn": "এরপর দুটি শব্দ: কাওলুল হাক্ক, সত্য কথা। প্রথম শব্দের একটি হরকত নিয়ে কারীদের পাঠ ভাগ হয়ে গেছে। তাবারী জানান, হিজায ও ইরাকের অধিকাংশ কারী পড়েছেন কাওলু, পেশ দিয়ে। ইবন কাসীর একে বলেন বেশির ভাগ কারীর পাঠ। আসিম ও আবদুল্লাহ ইবন আমির পড়েছেন কাওলা, যবর দিয়ে। তাবারী, কুরতুবী ও ইবন কাসীর তিনজনই এ কথা লিখেছেন, আর বাগাভী তাঁদের সঙ্গে ইয়াকূবের নামও যোগ করেন। এ আয়াতের সঙ্গে যে আরবি পাঠ ছাপা আছে, তাতে যবর। মাআরিফুল কুরআনও যবরকেই বলে প্রচলিত পাঠ।"
          },
          {
            "en": "Two rarer readings are recorded beside these. At-Tabari, al-Qurtubi and Ibn Kathir report that Ibn Mas'ud (RA) read qalu l-haqq. At-Tabari explains that qal here is simply another form of the noun qawl, as two spellings of one word for a fault exist side by side in Arabic. Al-Qurtubi adds that al-Hasan read qulu l-haqq, with a damma on the qaf, and says that qawl, qal and qul all carry a single meaning. None of these changes who 'Isa is; they change what the phrase is fastened to.",
            "bn": "এ দুটির পাশে আরও দুটি বিরল পাঠ লেখা আছে। তাবারী, কুরতুবী ও ইবন কাসীর জানান, ইবন মাসঊদ (রাঃ) পড়েছেন কালুল হাক্ক। তাবারীর ব্যাখ্যা, এখানে কাল শব্দটি কাওল বিশেষ্যেরই আরেক রূপ। আরবিতে দোষ বোঝাতেও এমন একই শব্দের দুই রূপ পাশাপাশি চলে। কুরতুবী আরও জানান, হাসান পড়েছেন কুলুল হাক্ক, কাফে পেশ দিয়ে। তাঁর মতে কাওল, কাল আর কুল, তিনটির অর্থ একই। এসব পাঠে ঈসা কে, সে কথা বদলায় না। বদলায় শুধু, শব্দদুটি কিসের সঙ্গে জুড়ে আছে।"
          },
          {
            "en": "At-Tabari states his own preference: the nominative is the correct reading in his view, because the authoritative body of readers agrees on it. Ibn Kathir says the nominative is the clearer of the two in its grammar, and he finds a witness for it in Al 'Imran 3:60, where the same story about 'Isa ends: the truth is from your Lord, so do not be among those who doubt. Behind both preferences sits a single question: what exactly is called the word of truth?",
            "bn": "তাবারী নিজের পছন্দ জানিয়ে দেন: তাঁর মতে পেশের পাঠই সঠিক, কারণ নির্ভরযোগ্য কারীদের জামাআত এতে একমত। ইবন কাসীর বলেন, ব্যাকরণের দিক থেকে পেশের পাঠ বেশি স্পষ্ট। এর পক্ষে তিনি সাক্ষী আনেন আলে ইমরানের ৩:৬০ আয়াত, যেখানে ঈসার একই কাহিনি শেষ হয় এ কথায়: সত্য তোমার রবের পক্ষ থেকে, কাজেই সন্দেহকারীদের দলে থেকো না। দুজনের পছন্দের পেছনে আসলে একটিই প্রশ্ন: ঠিক কোন জিনিসটিকে সত্য কথা বলা হচ্ছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Parsing Each Vowel",
          "bn": "দুই হরকতের দুই ব্যাকরণ"
        },
        "p": [
          {
            "en": "Those who read qawla parse it in more than one way, and al-Qurtubi lists them. As a circumstantial accusative, I say a true saying, governed by the sense of pointing in dhalika. As a verbal noun, which is az-Zajjaj's view: I say the word of truth, since what comes before implies the verb. Al-Baghawi takes that line, he said the word of truth, and Ma'arif al-Qur'an fills in the same missing verb. Al-Qurtubi also records readings of it as praise, and as urging.",
            "bn": "যাঁরা কাওলা পড়েন, তাঁরা একে একাধিকভাবে ব্যাখ্যা করেন। কুরতুবী সেগুলো একে একে গুনিয়ে দেন। এক, হাল হিসেবে: আমি সত্য কথা বলছি, আর যালিকা শব্দের ইশারার অর্থটাই এখানে ক্রিয়ার কাজ করছে। দুই, মাসদার হিসেবে, এটা যাজ্জাজের মত: আমি সত্য কথা বলছি, কারণ আগের কথাতেই ক্রিয়াটা বোঝা যায়। বাগাভীও এ পথে যান, অর্থাৎ তিনি সত্য কথা বললেন। মাআরিফুল কুরআনও একই উহ্য ক্রিয়া বসিয়ে অর্থ করে। কুরতুবী আরও দুটি মত লেখেন: প্রশংসা, অথবা উৎসাহ দেওয়া।"
          },
          {
            "en": "For the nominative, at-Tabari turns down a common parsing that makes qawlu a description of 'Isa. He accepts it only if qawl is taken to mean word, kalima, in which case it can describe 'Isa. Otherwise, he says, it is the predicate of an unstated subject: this is the word of truth. In his reading the story ends at that is 'Isa son of Maryam, and a fresh statement begins. The truth in what the nations dispute about 'Isa is this account, which Allah gave His servants, and no other.",
            "bn": "পেশের পাঠে তাবারী একটি প্রচলিত ব্যাখ্যা মানেন না। কেউ কেউ কাওলুকে ঈসার গুণবাচক বিশেষণ ধরেছিলেন। তাবারী বলেন, এটা চলে কেবল তখনই, যদি কাওল মানে কালিমা, অর্থাৎ বাণী ধরা হয়। তখন শব্দটি ঈসার বিশেষণ হতে পারে। নইলে তাঁর মতে এটি একটি উহ্য উদ্দেশ্যের বিধেয়: এ হলো সত্য কথা। তাঁর পাঠে ঈসা ও তাঁর মায়ের কাহিনি শেষ হয়েছে যালিকা ঈসাবনু মারইয়াম পর্যন্ত এসে। এরপর নতুন কথা শুরু। ঈসাকে নিয়ে জাতিগুলো যে বিষয়ে বিতর্ক করে, তাতে সত্য হলো এই বিবরণ, যা আল্লাহ তাঁর বান্দাদের জানিয়েছেন। অন্য কোনো বিবরণ নয়।"
          },
          {
            "en": "Al-Qurtubi records the same parsing from Abu Hatim, it is the word of truth, and another that supplies this speech is the word of truth. Al-Baghawi gives the nominative that sense too, this speech is the word of truth, and explains the construction: word is joined to truth the way truth is joined to certainty in haqq al-yaqin, and promise to truthfulness in wa'd as-sidq, so that the true word is meant. At-Tabari cites both phrases, al-Qurtubi the second. Here truth is a quality of the speech itself.",
            "bn": "কুরতুবী আবূ হাতিম থেকে একই ব্যাখ্যা আনেন: তা হলো সত্য কথা। আরেকটি মতে উহ্য শব্দটি হলো, এই কথা সত্য কথা। বাগাভীও পেশের পাঠের অর্থ করেন এভাবে: এই বক্তব্যই সত্য কথা। গঠনটাও তিনি বুঝিয়ে দেন। হাক্কুল ইয়াকীন কথায় যেমন হাক্ককে জোড়া হয়েছে ইয়াকীনের সঙ্গে, ওয়া'দাস সিদক কথায় যেমন ওয়াদাকে সত্যের সঙ্গে, এখানেও কথাকে তেমনি জুড়ে দেওয়া হয়েছে হাক্কের সঙ্গে। অর্থ দাঁড়ায়: সত্য কথা। তাবারী এ পাঠ বোঝাতে এই দুটি উদাহরণই আনেন, কুরতুবী আনেন দ্বিতীয়টি। এ ব্যাখ্যায় সত্য হলো বক্তব্যেরই গুণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Is He The Word Itself",
          "bn": "তিনিই কি সেই বাণী"
        },
        "p": [
          {
            "en": "Here lies the real difference, and the commentators keep it open. A first view takes the word of truth to be 'Isa himself. Al-Qurtubi gives it from al-Kisa'i: qawl al-haqq describes 'Isa, so that the verse means that is 'Isa son of Maryam, the word of truth. He is called the word of the Truth just as he is called the word of Allah, and al-Haqq here is Allah. Al-Baghawi records the same view, introduced with it is said, and glosses it: that is 'Isa son of Maryam, the word of Allah.",
            "bn": "আসল মতভেদটা এখানেই, আর তাফসীরকারেরা তা খোলাই রাখেন। এক মত অনুযায়ী সত্য কথা হলেন ঈসা নিজেই। কুরতুবী এ মত আনেন কিসাঈ থেকে। তাঁর মতে কাওলুল হাক্ক ঈসার বিশেষণ, অর্থাৎ ইনিই মারইয়ামের পুত্র ঈসা, সত্য বাণী। তাঁকে যেমন আল্লাহর কালিমা বলা হয়, তেমনি বলা হয়েছে আল-হাক্কের বাণী। আর এখানে আল-হাক্ক মানে আল্লাহ। বাগাভীও এ মত লেখেন, 'বলা হয়' কথাটি দিয়ে শুরু করে। তাঁর ব্যাখ্যা: ইনিই মারইয়ামের পুত্র ঈসা, আল্লাহর কালিমা।"
          },
          {
            "en": "At-Tabari relays that Ibrahim took qawl in this verse to mean the word of Allah, and from Mujahid he relays a two-word gloss on the phrase: al-Haqq is Allah. Ma'arif al-Qur'an, citing al-Qurtubi, ties this sense to the nominative reading and explains it. 'Isa is titled the word of Allah because he came into being directly by Allah's word, with no ordinary worldly cause behind his birth. On this reading the verse names him first by his mother and then by the way he came to be.",
            "bn": "তাবারী জানান, ইবরাহীম এ আয়াতে কাওল শব্দের অর্থ নিয়েছেন আল্লাহর কালিমা। আর মুজাহিদ থেকে তিনি আনেন শব্দদুটির ছোট্ট এক ব্যাখ্যা: আল-হাক্ক হলেন আল্লাহ। মাআরিফুল কুরআন কুরতুবীর বরাত দিয়ে এ অর্থকে পেশের পাঠের সঙ্গে যুক্ত করে, আর কারণটাও বুঝিয়ে দেয়। ঈসাকে আল্লাহর কালিমা বলা হয়, কারণ তিনি সরাসরি আল্লাহর হুকুমে অস্তিত্বে এসেছেন। তাঁর জন্মের পেছনে দুনিয়ার কোনো স্বাভাবিক কারণ ছিল না। এ পাঠে আয়াতটি তাঁকে চেনায় প্রথমে মায়ের নামে, তারপর তাঁর সৃষ্টির ধরন দিয়ে।"
          },
          {
            "en": "Others read the word of truth as the account itself. At-Tabari holds this: the report I have told you is the word of truth, Allah's speech and His report, not another's report in which error and doubt, adding and dropping can enter. Al-Qurtubi relays from Ibn 'Abbas (RA) a third angle: this is the speech of 'Isa, a word of truth and not falsehood, which points to what the child said in the cradle. At-Tabari leans to the account; al-Qurtubi sets the views side by side without settling it, and so does this article.",
            "bn": "অন্যরা সত্য কথা বলতে বোঝেন বিবরণটিকেই। তাবারীর মত এটাই। যে খবর আমি তোমাদের শোনালাম, তা-ই সত্য কথা। এ আল্লাহর বাণী, তাঁরই দেওয়া খবর। অন্য কারও খবর নয়, যাতে ভুল আর সন্দেহ ঢুকতে পারে, কিছু বাড়তে বা কমতে পারে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে তৃতীয় আরেকটি দিক আনেন: এ হলো ঈসার কথা, সত্য কথা, বাতিল নয়। অর্থাৎ দোলনায় শিশুটি যা বলেছিল, সেদিকেই ইশারা। তাবারী ঝোঁকেন বিবরণের দিকে। কুরতুবী মতগুলো পাশাপাশি রেখে দেন, কোনোটির পক্ষে রায় দেন না। এ লেখাও তা-ই করে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Doubt Turns To Quarrel",
          "bn": "সন্দেহ যখন ঝগড়ায় গড়ায়"
        },
        "p": [
          {
            "en": "The verse closes on alladhi fihi yamtarun, about which they dispute. At-Tabari takes yamtarun as they contend and differ, from the Arab saying maraytu fulanan, I disputed with him and argued against him. Al-Qurtubi gives two glosses, they doubt, or they differ, and al-Baghawi joins both: they doubt, they differ, and they say what is not the truth. Al-Qurtubi also records that Abu 'Abd ar-Rahman as-Sulami and others read tamtarun, you dispute, which turns the last words into direct address.",
            "bn": "আয়াত শেষ হয় আল্লাযী ফীহি ইয়ামতারূন কথায়: যা নিয়ে তারা বিতর্ক করে। তাবারী ইয়ামতারূনের অর্থ করেন, তারা ঝগড়া করে ও মতভেদ করে। আরবরা বলে মারাইতু ফুলানান, অর্থাৎ অমুকের সঙ্গে তর্ক করলাম, তার বিরুদ্ধে বিবাদে নামলাম। শব্দটি এসেছে সেখান থেকেই। কুরতুবী দুটি অর্থ দেন: তারা সন্দেহ করে, অথবা মতভেদ করে। বাগাভী দুটিকে এক করে বলেন: তারা সন্দেহ করে, মতভেদ করে, আর সত্য নয় এমন কথা বলে। কুরতুবী আরও জানান, আবূ আবদুর রহমান সুলামী ও অন্যরা পড়েছেন তামতারূন, অর্থাৎ তোমরা বিতর্ক করো। এতে শেষ কথাটি হয়ে যায় সরাসরি সম্বোধন।"
          },
          {
            "en": "As-Sa'di shows how the two senses meet. They doubt, he says, and then they quarrel with their doubt and argue from guesswork. Doubt is where the dispute starts, and argument is what it becomes once it is spoken aloud. Ibn Kathir's witness from 3:60 uses the same root, warning against being among the mumtarin, those who doubt and dispute. The verse names the quarrel without lending it any weight. It has already said where the truth lies, and the arguing comes after it, not before.",
            "bn": "দুটি অর্থ কোথায় এসে মেলে, সা'দী তা দেখিয়ে দেন। তাঁর ভাষায়, তারা সন্দেহ করে, তারপর সেই সন্দেহ নিয়েই তর্কে নামে, আন্দাজের উপর ভর করে বিবাদ করে। বিবাদের শুরু সন্দেহে। মুখে আনলেই সেটা হয়ে যায় তর্ক। ইবন কাসীর ৩:৬০ আয়াতকে সাক্ষী হিসেবে আনেন, সেখানেও একই ধাতু। সেখানে সতর্ক করা হয়েছে মুমতারীনের দলে না পড়তে, অর্থাৎ যারা সন্দেহ ও বিতর্ক করে। আয়াতটি বিবাদের কথা বলে, কিন্তু তাকে কোনো ওজন দেয় না। সত্য কোথায়, তা আগেই বলা হয়ে গেছে। তর্ক এসেছে তার পরে, আগে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Quarrelled Over Him",
          "bn": "যারা তাঁকে নিয়ে বিবাদ করল"
        },
        "p": [
          {
            "en": "Al-Muyassar names the two parties plainly: the Jews and the Christians doubted it. At-Tabari carries the same pair from Qatada, with the Jews calling him a sorcerer and a liar and the Christians calling him the son of Allah, the third of three and a god. Qatada rejects them all: he is the servant of Allah and His messenger, His word and His spirit. Al-Baghawi lists the claims without naming parties: some said he is the son of Allah, some said he is Allah, some said a lying sorcerer.",
            "bn": "মুয়াসসার দুই দলের নাম সোজাসুজি বলে দেয়: ইহুদি ও খ্রিস্টানরা এ নিয়ে সন্দেহ করেছিল। তাবারী কাতাদা থেকে একই দুই দলের কথা আনেন। ইহুদিরা তাঁকে বলেছিল জাদুকর ও মিথ্যাবাদী। খ্রিস্টানরা বলেছিল আল্লাহর পুত্র, তিনজনের একজন, আর ইলাহ। কাতাদা সবগুলো দাবিই নাকচ করেন। তাঁর কথায়, ঈসা আল্লাহর বান্দা ও রাসূল, তাঁর কালিমা ও তাঁর রূহ। বাগাভী দলের নাম না নিয়ে শুধু দাবিগুলো গুনিয়ে দেন। কেউ বলেছে তিনি আল্লাহর পুত্র, কেউ বলেছে তিনিই আল্লাহ, কেউ বলেছে মিথ্যাবাদী জাদুকর।"
          },
          {
            "en": "Ibn Kathir frames the dispute more widely, between the people of falsehood and the people of truth, among those who believed in him and those who rejected him. The longer account of how the parties split after he was raised, which at-Tabari and al-Qurtubi carry from Qatada and Ibn Jurayj, stops at those two men, not at the Prophet ﷺ, and is treated with 19:37. No commentator attaches a hadith to this verse itself. Sahih al-Bukhari 3435, a sound narration naming 'Isa His word, is treated there too.",
            "bn": "ইবন কাসীর বিবাদটিকে দেখেন আরও বড় পরিসরে। এ বিবাদ বাতিলপন্থী আর হকপন্থীদের মধ্যে, যারা তাঁর উপর ঈমান এনেছে আর যারা তাঁকে অস্বীকার করেছে তাদের মধ্যে। তাঁকে তুলে নেওয়ার পর দলগুলো কীভাবে ভাগ হলো, তার দীর্ঘ বিবরণ তাবারী ও কুরতুবী আনেন কাতাদা ও ইবন জুরাইজ থেকে। বর্ণনাটি ওই দুজনেই থেমে যায়, নবী ﷺ-এর বাণী নয়। এর জায়গা ১৯:৩৭ আয়াতে, সেখানেই তা আলোচিত হয়েছে। এ আয়াতের সঙ্গে কোনো তাফসীরকার কোনো হাদীস যুক্ত করেননি। সহীহ বুখারীর ৩৪৩৫ নম্বর সহীহ বর্ণনা, যেখানে ঈসাকে আল্লাহর কালিমা বলা হয়েছে, তার আলোচনাও সেখানে।"
          },
          {
            "en": "This must be said firmly. The verse reports an ancient dispute about 'Isa (AS) and states where the truth lies, and the commentators name the parties to that dispute as they knew them. It licenses nothing against any living person or community. No Jew or Christian today may be insulted, mocked or wronged on its basis, and no one may use it to justify harm of any kind. What the Qur'an gives here is a statement of who 'Isa is, not a sentence passed on a people.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি ঈসা (আঃ)-কে নিয়ে প্রাচীন এক বিবাদের খবর দেয়, আর সত্য কোথায় তা জানিয়ে দেয়। তাফসীরকারেরা সেই বিবাদের পক্ষগুলোর নাম বলেছেন, যেভাবে তাঁরা তাদের চিনতেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো ইহুদি বা খ্রিস্টানকে এর ভিত্তিতে অপমান করা, উপহাস করা বা তার উপর অন্যায় করা চলে না। কোনো রকম ক্ষতির পক্ষে কেউ এ আয়াতকে দলিল বানাতে পারে না। কুরআন এখানে বলছে ঈসা কে। কোনো জাতির উপর রায় ঘোষণা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding To The Settled Word",
          "bn": "মীমাংসিত কথায় অটল থাকা"
        },
        "p": [
          {
            "en": "At-Tabari draws the practical instruction straight from the verse: say about 'Isa what Allah has told you of him. The contrast he draws is between two kinds of report. Allah's report carries no error and no doubt, while any other report can carry error and doubt, additions and omissions. As-Sa'di puts it as a matter of rank. This is the word of Allah, than whom no one is truer in speech and no one better in what he tells, and so what it says about 'Isa (AS) is certain.",
            "bn": "তাবারী আয়াত থেকে সরাসরি একটি করণীয় বের করে আনেন: ঈসা সম্পর্কে আল্লাহ যা জানিয়েছেন, সেটাই বলো। তিনি দুই রকম খবরের তফাত দেখান। আল্লাহর খবরে কোনো ভুল নেই, কোনো সন্দেহ নেই। অন্য যেকোনো খবরে ভুল আর সন্দেহ ঢুকতে পারে, কিছু যোগ হতে পারে, কিছু বাদ পড়তে পারে। সা'দী কথাটা বলেন মর্যাদার দিক থেকে। এ হলো আল্লাহর বাণী। কথায় তাঁর চেয়ে সত্যবাদী কেউ নেই, বর্ণনায় তাঁর চেয়ে সুন্দর কেউ নেই। তাই ঈসা (আঃ) সম্পর্কে এ বাণী যা বলে, তা নিশ্চিত।"
          },
          {
            "en": "The lesson reaches past the old dispute. A believer can hold the right creed and still treat it as one opinion among several, open to whatever is said most loudly. The verse closes that door. It also guards against the opposite failing. The honour Allah gave 'Isa is the honour he claimed for himself from the cradle, servant and prophet, and love for him stays true by keeping him there. What this verse says is settled; the reader's part is to hold it, and to speak from it rather than from guesswork.",
            "bn": "শিক্ষাটা পুরোনো ওই বিবাদের সীমা ছাড়িয়ে যায়। একজন মুমিন সঠিক আকীদা ধরে রেখেও তাকে অনেক মতের একটি বানিয়ে ফেলতে পারেন, যেখানে যার গলা সবচেয়ে চড়া, তার কথাই ঢুকে পড়ে। আয়াতটি সে দরজা বন্ধ করে দেয়। উল্টো দিকের ভুল থেকেও আয়াতটি সাবধান করে। আল্লাহ ঈসাকে যে মর্যাদা দিয়েছেন, দোলনা থেকে তিনি নিজের জন্য সেটাই দাবি করেছিলেন: বান্দা ও নবী। তাঁকে সেখানে রাখলেই তাঁর প্রতি ভালোবাসা খাঁটি থাকে। এ আয়াত যা বলেছে, তার মীমাংসা হয়ে গেছে। পাঠকের কাজ তা আঁকড়ে ধরা, আর আন্দাজ নয়, এ কথা থেকেই কথা বলা।"
          }
        ]
      }
    ]
  },
  "19:35": {
    "sections": [
      {
        "h": {
          "en": "The Voice After the Cradle",
          "bn": "দোলনার পরে যাঁর কণ্ঠ"
        },
        "p": [
          {
            "en": "Ma kana li-llahi an yattakhidha min walad: it is not for Allah to take a son. Up to 19:33 the child in the cradle has been speaking, and 19:34 names him: that is 'Isa (AS), son of Maryam. Now the speaker is no longer the child. Ibn Kathir marks the turn: once Allah had mentioned that He created him a servant and a prophet, He declared His own holy self far above the claim. The verse stands right after the child's first words in 19:30, I am the servant of Allah.",
            "bn": "মা কানা লিল্লাহি আন ইয়াত্তাখিযা মিন ওয়ালাদ: সন্তান গ্রহণ করা আল্লাহর কাজ নয়। ১৯:৩৩ পর্যন্ত কথা বলছিল দোলনার শিশুটি, আর ১৯:৩৪ তার পরিচয় দেয়: তিনিই মারইয়ামের পুত্র ঈসা (আঃ)। এবার বক্তা আর সেই শিশু নন। মোড়টা ইবন কাসীর চিহ্নিত করেন এভাবে: আল্লাহ যখন জানালেন যে তিনি তাঁকে বান্দা ও নবী করে সৃষ্টি করেছেন, তখন নিজের পবিত্র সত্তাকে ওই দাবির বহু ঊর্ধ্বে ঘোষণা করলেন। আয়াতটি এসেছে ১৯:৩০-এ শিশুর মুখের প্রথম কথার ঠিক পরে: আমি আল্লাহর বান্দা।"
          },
          {
            "en": "At-Tabari opens his comment with the verdict the verse carries: those who said that 'Isa is the son of Allah have disbelieved, and have made their fabrication against Him enormous. Only then does he paraphrase the words. The verse itself has sixteen Arabic words and moves in three steps: a denial, a single word of glorification, subhanahu, and a statement of how Allah brings anything into being. The sections below follow that order, letting each commentator speak to the part he actually explains, and marking where they read the same words differently.",
            "bn": "তাবারী তাঁর আলোচনা শুরু করেন আয়াতের ভেতরের রায়টি দিয়ে: যারা বলেছে ঈসা আল্লাহর পুত্র, তারা কুফরি করেছে এবং আল্লাহর বিরুদ্ধে তাদের মিথ্যা রটনাকে বিরাট করে তুলেছে। এর পরেই তিনি শব্দগুলোর ব্যাখ্যায় যান। আয়াতে আরবি শব্দ ষোলোটি, আর তা এগোয় তিনটি ধাপে। প্রথমে অস্বীকার, তারপর তাসবীহের একটিমাত্র শব্দ, সুবহানাহু, শেষে আল্লাহ কীভাবে কোনো কিছু অস্তিত্বে আনেন তার বিবরণ। নিচের অংশগুলো এই ক্রমেই চলবে। প্রত্যেক তাফসীরকার যে অংশটি সত্যিই ব্যাখ্যা করেছেন, সেখানেই তাঁর কথা আসবে, আর একই শব্দ যেখানে তাঁরা ভিন্নভাবে পড়েছেন, তা আলাদা করে দেখানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Unfitting, and Never Happening",
          "bn": "অশোভন, আর কখনো ঘটেও না"
        },
        "p": [
          {
            "en": "Most of the commentators gloss ma kana li- as a denial of fitness. At-Tabari: it does not befit Allah to take a son, it is not proper for Him, and it does not happen. Al-Qurtubi: it does not befit Him and is not permissible. As-Sa'di: it does not befit Him and is not suitable, because it is among impossible things. The Muyassar: it is not fitting for Him. Read together, the glosses deny two things at once, that a son would suit Allah and that one could exist at all; at-Tabari's it does not happen and as-Sa'di's impossible carry the second.",
            "bn": "মা কানা লি- কথাটিকে বেশির ভাগ তাফসীরকার ব্যাখ্যা করেন শোভনীয়তার অস্বীকার হিসেবে। তাবারী বলেন, সন্তান গ্রহণ আল্লাহর জন্য শোভন নয়, তাঁর জন্য সংগত নয়, আর তা ঘটেও না। কুরতুবী বলেন, তাঁর জন্য তা শোভন নয়, বৈধও নয়। সা'দী বলেন, তা তাঁর জন্য শোভন নয়, মানানসইও নয়, কারণ এটা অসম্ভব বিষয়গুলোর একটি। মুয়াসসার বলে, তা তাঁর জন্য মানানসই নয়। সব ব্যাখ্যা পাশাপাশি রাখলে দুটি জিনিস একসঙ্গে অস্বীকার হয়। সন্তান আল্লাহর জন্য মানানসই নয়, আর আদৌ থাকতেও পারে না। দ্বিতীয় কথাটা বহন করে তাবারীর 'ঘটেও না' আর সা'দীর 'অসম্ভব'।"
          },
          {
            "en": "A second gloss looks at Allah's attributes rather than at propriety. Al-Qurtubi gives it after his first: it is not of His attribute to take a child. Al-Baghawi makes it his main gloss of the clause. Al-Baghawi then adds, under the words it is said, that the lam has been moved: the sense is ma kana Allahu li-yattakhidha min walad, Allah was not one to take a son. He offers that without weighing it against his own gloss. At-Tabari also supports his reading with a line of the poet 'Amr ibn Ahmar; that line was treated at 19:91 and is not repeated here.",
            "bn": "দ্বিতীয় এক ব্যাখ্যা শোভনীয়তার দিকে না তাকিয়ে তাকায় আল্লাহর গুণের দিকে। কুরতুবী প্রথম ব্যাখ্যার পরে এটিও দেন: সন্তান গ্রহণ তাঁর গুণের অন্তর্ভুক্ত নয়। বাগাভীর কাছে বাক্যটির মূল ব্যাখ্যা এটিই। এরপর বাগাভী 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: লাম অক্ষরটি জায়গা বদলেছে। তখন অর্থ দাঁড়ায় মা কানাল্লাহু লিয়াত্তাখিযা মিন ওয়ালাদ, আল্লাহ সন্তান গ্রহণ করার মতো নন। নিজের ব্যাখ্যার সঙ্গে এ মতটিকে তিনি তুলনা করে দেখান না। তাবারী তাঁর ব্যাখ্যার পক্ষে কবি আমর ইবন আহমারের একটি পঙক্তিও আনেন। সেটি ১৯:৯১-এর আলোচনায় এসেছে, এখানে আর পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken From His Own Servants",
          "bn": "নিজের বান্দাদের মধ্য থেকেই?"
        },
        "p": [
          {
            "en": "The grammar is brief. Al-Qurtubi and at-Tabari both say that the clause an yattakhidha, that He should take, stands in the nominative as the subject of kana. Al-Qurtubi adds that min before walad is a connective particle, so that the meaning is simply to take a son. In plain terms, the thing denied is the act of taking itself: the sentence says that taking a son is not something that belongs to Allah. The Arabic verb is ittakhadha, to take or adopt for oneself, and two of the commentators dwell on where such a son would be taken from.",
            "bn": "ব্যাকরণের কথা সংক্ষিপ্ত। কুরতুবী ও তাবারী দুজনেই বলেন, আন ইয়াত্তাখিযা, অর্থাৎ তিনি গ্রহণ করবেন, এই বাক্যাংশটি কানা-র কর্তা হিসেবে রফা অবস্থায় আছে। কুরতুবী যোগ করেন, ওয়ালাদ শব্দের আগের মিন একটি সংযোজক অব্যয়। ফলে অর্থ দাঁড়ায় সোজা: সন্তান গ্রহণ করা। সহজ কথায়, অস্বীকার করা হচ্ছে গ্রহণের কাজটিকেই। বাক্যটি বলছে, সন্তান গ্রহণ আল্লাহর সঙ্গে খাটে এমন কোনো ব্যাপার নয়। আরবি ক্রিয়াটি ইত্তাখাযা, অর্থাৎ নিজের জন্য গ্রহণ করা বা বানিয়ে নেওয়া। এমন সন্তান তবে আসবে কোথা থেকে, দুজন তাফসীরকার সে কথায় থামেন।"
          },
          {
            "en": "The Muyassar answers in its paraphrase: it is not fitting for Allah to take a son from among His servants and His creation. As-Sa'di asks it as a question: how would He take a son from His own servants and those He owns? At-Tabari states the ground behind both: everything besides Him is His creation. Whoever might be called His son would already be one of His creatures, and so His servant. That is the very word the child used of himself in 19:30, and the surah returns to it in 19:93, where everyone in the heavens and earth comes to the Most Merciful as a servant.",
            "bn": "মুয়াসসার তার ব্যাখ্যাতেই উত্তর দেয়: নিজের বান্দা ও সৃষ্টির মধ্য থেকে সন্তান গ্রহণ করা আল্লাহর জন্য মানানসই নয়। সা'দী কথাটা তোলেন প্রশ্নের আকারে: নিজের বান্দা আর নিজের মালিকানাধীনদের মধ্য থেকে তিনি সন্তান নেবেন কীভাবে? দুটির পেছনের ভিত্তি তাবারী সরাসরি বলে দেন: তিনি ছাড়া সব কিছুই তাঁর সৃষ্টি। কাজেই যাকে তাঁর সন্তান বলা হবে, সে আগে থেকেই তাঁর একটি সৃষ্টি, তাই তাঁর বান্দা। ১৯:৩০-এ শিশুটি নিজের জন্য ঠিক এই শব্দই বলেছিল। সূরাটি আবার এতে ফেরে ১৯:৯৩-এ, যেখানে আসমান ও জমিনের প্রত্যেকে দয়াময়ের কাছে আসে বান্দা হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Owner of Every Dominion",
          "bn": "সব রাজত্বের মালিক"
        },
        "p": [
          {
            "en": "Why is it impossible, and not merely unfitting? As-Sa'di gives his reason in one line: because He is al-Ghani, al-Hamid, the owner of all dominions. Al-Ghani is the one free of every need, al-Hamid the one praised in Himself. One way to hear his point, offered as a reading and not as his words: a child is taken to meet a want, to carry a name, to give help, to inherit. Allah has no want of that kind, and all that might be taken is already His. As-Sa'di's question follows from it: so how would He take a child from His own servants and the ones He owns?",
            "bn": "কেন এটা শুধু অশোভন নয়, একেবারে অসম্ভব? সা'দী কারণটা দেন একটিমাত্র বাক্যে: কারণ তিনি আল-গনী, আল-হামীদ, সব রাজত্বের মালিক। আল-গনী মানে যিনি সব প্রয়োজন থেকে মুক্ত, আল-হামীদ মানে যিনি নিজেই প্রশংসিত। তাঁর কথাটা এভাবেও শোনা যায়, তবে এটা আমাদের বোঝা, তাঁর শব্দ নয়। মানুষ সন্তান নেয় কোনো অভাব পূরণ করতে: নাম টিকিয়ে রাখতে, সাহায্য পেতে, উত্তরাধিকারী রেখে যেতে। আল্লাহর এমন কোনো অভাব নেই, আর যা কিছু নেওয়া যেতে পারে, সবই আগে থেকে তাঁর। সা'দীর প্রশ্নটা আসে সেখান থেকেই: তবে নিজের বান্দা আর নিজের মালিকানাধীনদের মধ্য থেকে তিনি সন্তান নেবেন কীভাবে?"
          },
          {
            "en": "As-Sa'di draws a second reason from the end of the verse itself. If His decree and His will run through the upper world and the lower, how could He have a child? Put plainly, in our words: one who commands a thing and it simply is has no use for a son to act for Him, and nothing in either world stands outside His reach. As-Sa'di gives further grounds on the parallel wording of 19:92, deficiency and need among them; those were set out with the passage at 19:91. Here he keeps to dominion, sufficiency and a will that nothing resists.",
            "bn": "দ্বিতীয় কারণটি সা'দী নেন আয়াতের শেষ অংশ থেকেই। ঊর্ধ্বজগৎ আর নিম্নজগৎ, দুই জায়গাতেই যদি তাঁর ফয়সালা ও ইচ্ছা কার্যকর থাকে, তবে তাঁর সন্তান থাকবে কীভাবে? আমাদের ভাষায় সোজা করে বললে: যিনি কোনো কিছুকে হুকুম দিলেই তা হয়ে যায়, তাঁর হয়ে কাজ করার জন্য সন্তানের কোনো প্রয়োজন নেই। কোনো জগতের কিছুই তাঁর নাগালের বাইরে নয়। ১৯:৯২-এর প্রায় একই শব্দের আয়াতে সা'দী আরও কারণ দেন, তার মধ্যে আছে ত্রুটি আর অভাবের কথা। সেগুলো এসেছে ১৯:৯১-এর আলোচনায়। এখানে তিনি থাকেন রাজত্ব, অমুখাপেক্ষিতা আর এমন এক ইচ্ছার কথায়, যাকে কিছুই ঠেকাতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word of Glorification",
          "bn": "এক শব্দের তাসবীহ"
        },
        "p": [
          {
            "en": "Subhanahu, glory be to Him, is a single word in the Arabic, set between the denial and the proof. At-Tabari glosses it as tanzih and tabri'a: declaring Allah clear and free of having what the disbelievers ascribed to Him, those who say that 'Isa is the son of Allah. Al-Qurtubi: then He declared Himself clear of their saying, glory be to Him above having a child. As-Sa'di widens it slightly: He is clear and holy above a child and above every deficiency. The Muyassar: He is clear and holy above that.",
            "bn": "সুবহানাহু, তিনি পবিত্র। আরবিতে এটি একটিমাত্র শব্দ, বসেছে অস্বীকার আর প্রমাণের মাঝখানে। তাবারী এর ব্যাখ্যা করেন তানযীহ ও তাবরিআ দিয়ে: কাফিররা আল্লাহর প্রতি যা আরোপ করেছে, অর্থাৎ যারা বলে ঈসা আল্লাহর পুত্র, তা থেকে আল্লাহকে পবিত্র ও মুক্ত ঘোষণা করা। কুরতুবী বলেন, এরপর আল্লাহ তাদের কথা থেকে নিজেকে পবিত্র ঘোষণা করলেন: তাঁর সন্তান থাকবে, এ থেকে তিনি পবিত্র। সা'দী কথাটা একটু প্রসারিত করেন: তিনি সন্তান থেকে এবং সব ত্রুটি থেকে পবিত্র ও মহিমান্বিত। মুয়াসসার বলে: তিনি এ থেকে পবিত্র ও মহান।"
          },
          {
            "en": "Ibn Kathir's gloss is sharper: glory be to Him, far exalted above what these ignorant, wrongdoing, transgressing people say. Those three words of judgement are his, spoken of the saying's authors, and this article reports them as his rather than adopting them. What every commentator shares is the core of tasbih: it clears Allah of something said about Him. That is the meaning inside the subhan Allah a Muslim repeats in remembrance many times a day. Here the word is seen doing its first work, answering a specific claim about Him.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আরও কড়া: তিনি পবিত্র, এই অজ্ঞ, জালিম, সীমালঙ্ঘনকারী লোকেরা তাঁর সম্পর্কে যা বলে তার বহু ঊর্ধ্বে। রায়ের এই তিনটি শব্দ তাঁর নিজের, কথাটি যারা বলেছে তাদের সম্পর্কে বলা। এ লেখা শব্দগুলো তাঁর বলেই উল্লেখ করছে, নিজের করে নিচ্ছে না। সব তাফসীরকার যেখানে একমত, তা তাসবীহের মূল কথা: আল্লাহ সম্পর্কে বলা কোনো কথা থেকে তাঁকে মুক্ত ঘোষণা করা। একজন মুসলিম দিনে বহুবার জিকিরে যে সুবহানাল্লাহ বলেন, তার ভেতরের অর্থ এটাই। এখানে শব্দটিকে দেখা যায় তার প্রথম কাজে: তাঁর সম্পর্কে নির্দিষ্ট এক দাবির জবাব দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever He Wills, Small or Great",
          "bn": "যা চান, ছোট হোক বা বড়"
        },
        "p": [
          {
            "en": "Idha qada amran: when He decrees a matter. The commentators read qada as His will directed at bringing something about. Al-Baghawi: when He wills to bring a matter into being. Ibn Kathir: whenever He wills a thing, He only commands it, and it becomes as He wills. The Muyassar adds the range: when He decrees any matter and wills it, small or great, it is not withheld from Him. As-Sa'di says the same of matters small and great: nothing refuses Him and nothing is hard for Him. Al-Qurtubi says only that the clause was treated in full in al-Baqara, at 2:117.",
            "bn": "ইযা কাদা আমরান: যখন তিনি কোনো বিষয় স্থির করেন। তাফসীরকারেরা কাদা শব্দটিকে পড়েন কোনো কিছু ঘটানোর দিকে তাঁর ইচ্ছা হিসেবে। বাগাভী বলেন, যখন তিনি কোনো বিষয় অস্তিত্বে আনতে চান। ইবন কাসীর বলেন, যখনই তিনি কিছু চান, শুধু হুকুম দেন, আর তা তাঁর ইচ্ছামতো হয়ে যায়। মুয়াসসার পরিধিটা জুড়ে দেয়: যে বিষয়ই তিনি স্থির করেন ও চান, ছোট হোক বা বড়, তা তাঁর কাছে আটকে থাকে না। সা'দীও ছোট-বড় সব বিষয়ের কথা বলেন: কিছুই তাঁকে ফিরিয়ে দেয় না, কিছুই তাঁর জন্য কঠিন নয়। কুরতুবী শুধু জানান, সূরা বাকারায় ২:১১৭ আয়াতে এর পূর্ণ আলোচনা হয়ে গেছে।"
          },
          {
            "en": "At-Tabari states the rule in general before applying it. This, he says, is how Allah originates things and invents them: when He decrees the creating or producing of a thing, He says Be, and it is, existing and newly come to be. Its creation is not great upon Him, because He does not create it with effort and burden, nor produce it with labour and strain. In 2:117 the same words follow Originator of the heavens and the earth; here they follow a birth. The command given for the heavens is the command given for a child.",
            "bn": "নিয়মটা তাবারী আগে সাধারণভাবে বলেন, তারপর প্রয়োগ করেন। তাঁর ভাষায়, আল্লাহ এভাবেই সব কিছুর সূচনা করেন, উদ্ভাবন করেন। কোনো কিছু সৃষ্টি বা গঠন করার ফয়সালা করলে তিনি বলেন, হও, আর তা অস্তিত্ব নিয়ে নতুন করে হয়ে যায়। সেটা সৃষ্টি করা তাঁর কাছে বড় কোনো ব্যাপার নয়, কারণ তিনি তা কষ্ট আর ভার বয়ে সৃষ্টি করেন না, পরিশ্রম আর চাপ সয়ে গড়েন না। ২:১১৭-এ এই শব্দগুলো এসেছে আসমান ও জমিনের স্রষ্টার কথার পরে, আর এখানে এসেছে এক জন্মের কথার পরে। আসমানের জন্য যে হুকুম, একটি শিশুর জন্যও সেই হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Be, Spoken Over a Birth",
          "bn": "এক জন্মের উপর 'হও'"
        },
        "p": [
          {
            "en": "At-Tabari then applies the rule to 'Isa (AS). Allah began his creation as a fresh beginning and produced him without any male coming to his mother; He said to him Be, and he was. As-Sa'di frames it as a question: if, whenever He wills a thing, He says to it Be and it is, how can His bringing 'Isa into being without a father be thought far-fetched? On both readings the clause is not a general remark set down here at random. It answers the very wonder the story has just told.",
            "bn": "এরপর তাবারী নিয়মটি ঈসা (আঃ)-এর বেলায় প্রয়োগ করেন। আল্লাহ তাঁর সৃষ্টি শুরু করেছেন একেবারে নতুনভাবে। তাঁর মায়ের কাছে কোনো পুরুষের আগমন ছাড়াই তাঁকে গড়েছেন, তাঁকে বলেছেন হও, আর তিনি হয়ে গেছেন। সা'দী কথাটা রাখেন প্রশ্নের আকারে: তিনি যখনই কিছু চান, তাকে বলেন হও আর তা হয়ে যায়। তবে বাবা ছাড়া ঈসাকে অস্তিত্বে আনা অবিশ্বাস্য মনে হবে কেন? দুজনের পাঠেই বাক্যটি এখানে খেয়ালখুশিমতো বসানো কোনো সাধারণ মন্তব্য নয়। গল্পটি এইমাত্র যে বিস্ময়ের কথা বলেছে, এটি তারই জবাব।"
          },
          {
            "en": "Ibn Kathir points to another surah for the same answer, citing 3:59 and 3:60: the likeness of 'Isa with Allah is like that of Adam; He created him from dust, then said to him Be, and he was. The truth is from your Lord, so do not be among the doubters. Under 19:34 he had already cited the second of those verses for the phrase about those who dispute. Read side by side, and put in our words, the comparison is plain: if Adam came to be with no father and no mother, a child with a mother and no father is no harder.",
            "bn": "একই জবাবের জন্য ইবন কাসীর আরেক সূরার দিকে ইঙ্গিত করেন, উদ্ধৃত করেন ৩:৫৯ ও ৩:৬০: আল্লাহর কাছে ঈসার দৃষ্টান্ত আদমের মতো। তিনি তাঁকে মাটি থেকে সৃষ্টি করেছেন, তারপর বলেছেন হও, আর তিনি হয়ে গেছেন। এ সত্য তোমার রবের পক্ষ থেকে, কাজেই তুমি সন্দেহকারীদের অন্তর্ভুক্ত হয়ো না। ১৯:৩৪-এর আলোচনায় তিনি দ্বিতীয় আয়াতটি আগেই এনেছিলেন, যারা বিতর্ক করে তাদের প্রসঙ্গে। দুটি অংশ পাশাপাশি রাখলে, আমাদের ভাষায়, তুলনাটা স্পষ্ট। বাবা-মা কেউ ছাড়াই যদি আদম অস্তিত্বে আসতে পারেন, তবে মা আছেন অথচ বাবা নেই, এমন সন্তান তার চেয়ে কঠিন নয়।"
          },
          {
            "en": "One more thread runs inside Surah Maryam itself, offered as an observation from the text and not as any commentator's reading. When Maryam asked how she could have a boy, the answer in 19:21 ended: and it is a matter already decreed, amran maqdiyya. The same two words return here as qada amran, when He decrees a matter. And twice in the surah, in 19:9 to Zakariyya (AS) and in 19:21 to Maryam, the Lord says: it is easy for Me. At-Tabari's not by effort or toil says the same thing in prose.",
            "bn": "সূরা মারইয়ামের ভেতরেই আরও একটি সূত্র আছে। এটা পাঠ থেকে আমাদের একটি পর্যবেক্ষণ, কোনো তাফসীরকারের মত নয়। মারইয়াম যখন জানতে চাইলেন কীভাবে তাঁর ছেলে হবে, ১৯:২১-এর জবাব শেষ হয়েছিল এ কথায়: আর এটা স্থির হয়ে যাওয়া বিষয়, আমরান মাকদিয়্যা। সেই দুটি শব্দই এখানে ফিরে আসে কাদা আমরান হয়ে: যখন তিনি কোনো বিষয় স্থির করেন। সূরাটিতে দুবার, ১৯:৯-এ যাকারিয়া (আঃ)-কে আর ১৯:২১-এ মারইয়ামকে, রব বলেন: এটা আমার জন্য সহজ। তাবারীর 'কষ্ট বা পরিশ্রম ছাড়া' কথাটি গদ্যে সেই একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim Answered, Not People",
          "bn": "দাবির জবাব, মানুষের বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives a cause of revelation. Ibn Kathir's English abridgement carries reports under the verses that follow, and two of them are treated elsewhere in this collection: the hadith on Allah's patience with those who ascribe a child to Him, at 19:91 from Muslim 2804, and 'Ubada's report that 'Isa is Allah's servant and messenger, at 19:37 from al-Bukhari 3435. A third, on the son of Adam who denies Allah, is at 19:68 from al-Bukhari 4974. They are pointed to here, not quoted again.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করে না, শানে নুযূলও দেয় না। ইবন কাসীরের ইংরেজি সংক্ষেপে পরের আয়াতগুলোর অধীনে কিছু বর্ণনা আছে, তার দুটি এ সংকলনের অন্য জায়গায় আলোচিত। একটি হলো আল্লাহর প্রতি যারা সন্তান আরোপ করে, তাদের উপর তাঁর ধৈর্যের হাদীস, ১৯:৯১-এ মুসলিম (২৮০৪) থেকে। আরেকটি উবাদা (রাঃ)-এর বর্ণনা, যাতে আছে ঈসা আল্লাহর বান্দা ও রাসূল, ১৯:৩৭-এ বুখারী (৩৪৩৫) থেকে। তৃতীয়টি, আদমসন্তান যে আল্লাহকে অস্বীকার করে তার কথা, আছে ১৯:৬৮-এ বুখারী (৪৯৭৪) থেকে। এখানে শুধু সেগুলোর দিকে ইঙ্গিত করা হলো, আবার উদ্ধৃত করা হলো না।"
          },
          {
            "en": "This has to be said plainly. The verse refutes a belief about Allah. It describes what the text describes and licenses nothing against any living person or community: no insult, no contempt, no harm and no withholding of any right owed to them. The neighbouring verses, 19:34 and 19:37, already deal with who held which view, and that is not retold here. The next verse, 19:36, has 'Isa (AS) himself say: Allah is my Lord and your Lord, so worship Him. The surah returns to the same claim in 19:88 to 19:92.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহ সম্পর্কে একটি বিশ্বাস খণ্ডন করে। পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না: অপমানের নয়, অবজ্ঞার নয়, ক্ষতির নয়, তাদের প্রাপ্য কোনো হক আটকে রাখারও নয়। কে কোন মত ধরেছিল, পাশের আয়াত ১৯:৩৪ ও ১৯:৩৭ সে আলোচনা আগেই করেছে, এখানে আর বলা হলো না। পরের আয়াত ১৯:৩৬-এ ঈসা (আঃ) নিজেই বলেন: আল্লাহ আমার রব এবং তোমাদেরও রব, কাজেই তাঁর ইবাদত করো। একই দাবির কাছে সূরাটি আবার ফেরে ১৯:৮৮ থেকে ১৯:৯২ আয়াতে।"
          },
          {
            "en": "For the reader, the verse asks two things. The first is care in what is said about Allah, and in how one answers what others say about Him. The verse clears Him in a single word and moves straight to proof, without abuse of anyone. The second is trust. If a birth without a father cost Allah no effort, as at-Tabari put it, then no matter a person carries is beyond the reach of Be. The Muyassar's small or great covers both what feels heavy to us and what we never thought to ask about.",
            "bn": "পাঠকের কাছে আয়াতটি দুটি জিনিস চায়। প্রথমটি হলো আল্লাহ সম্পর্কে যা বলা হয় তাতে সাবধানতা, আর অন্যরা তাঁর সম্পর্কে যা বলে তার জবাব দেওয়াতেও সাবধানতা। আয়াতটি একটিমাত্র শব্দে তাঁকে পবিত্র ঘোষণা করে সোজা প্রমাণে চলে যায়, কাউকে গালি দেয় না। দ্বিতীয়টি তাওয়াক্কুল। তাবারীর ভাষায়, বাবা ছাড়া একটি জন্ম যদি আল্লাহর কোনো পরিশ্রম না নিয়ে থাকে, তবে মানুষ যে বোঝাই বয়ে বেড়াক, তা 'হও'-এর নাগালের বাইরে নয়। মুয়াসসারের 'ছোট হোক বা বড়' কথাটি আমাদের কাছে ভারী মনে হওয়া বিষয় আর যা চাওয়ার কথা কখনো ভাবিনি, দুটোকেই ধরে।"
          }
        ]
      }
    ]
  },
  "19:37": {
    "sections": [
      {
        "h": {
          "en": "After the Clear Word",
          "bn": "স্পষ্ট কথার পরেই"
        },
        "p": [
          {
            "en": "The verse opens on a single connecting letter, faʾ: then, and so. What sits before it is the plainest possible word about ʿĪsā (AS), spoken in his own voice in 19:36 — Allah is my Lord and your Lord, so worship Him; this is a straight path. Ibn Kathir reads faktalafa al-aḥzāb as the People of the Book differing about ʿĪsā after his affair had been made clear and his situation laid bare. As-Sa'di frames it the same way: the dispute came after the clarity, not before it.",
            "bn": "আয়াতটি শুরু হয় একটিমাত্র সংযোগ-অক্ষর দিয়ে, 'ফা', অর্থাৎ অতঃপর, তখন। এর ঠিক আগে আছে ঈসা (আঃ)-কে নিয়ে সবচেয়ে স্পষ্ট কথাটি, যা ১৯:৩৬ আয়াতে তিনি নিজের মুখে বলেছেন: আল্লাহই আমার ও তোমাদের রব, কাজেই তাঁরই ইবাদাত করো, এটাই সোজা পথ। ইবন কাসীর ‘ফাখতালাফাল আহযাব’-এর অর্থ করেন: ঈসার ব্যাপারটা স্পষ্ট হয়ে যাওয়ার পর, তাঁর অবস্থা খোলাসা হওয়ার পরও আহলে কিতাব তাঁকে নিয়ে মতভেদ করল। সাদীও একই কথা বলেন: বিতর্কটা এসেছে স্পষ্টতার পরে, আগে নয়।"
          },
          {
            "en": "This placement carries its own argument. Sūrah Maryam has walked through ʿĪsā's birth, his speech from the cradle, his confession of servanthood, and then, in 19:35, the flat denial that Allah takes a son. Only after all of that does the differing begin. The disagreement is not the fumbling of people who were never told; it is a turning from a matter already settled in front of them. That is why the woe that follows lands on a particular failure, not on honest confusion.",
            "bn": "আয়াতের এই জায়গাটাই একটা যুক্তি। সূরা মারইয়াম একে একে বলে এসেছে ঈসার জন্ম, দোলনা থেকে তাঁর কথা বলা, নিজে বান্দা হওয়ার স্বীকৃতি, তারপর ১৯:৩৫ আয়াতে সাফ ঘোষণা যে আল্লাহ সন্তান গ্রহণ করেন না। এত কিছুর পরেই মতভেদ শুরু। এ মতভেদ এমন লোকদের হাতড়ানো নয়, যাদের কখনো কিছু বলা হয়নি; এ হলো চোখের সামনে মীমাংসা হয়ে যাওয়া বিষয় থেকে মুখ ফিরিয়ে নেওয়া। তাই পরের ধ্বংসবাণী পড়ে একটা নির্দিষ্ট ব্যর্থতার উপর, সরল মনের বিভ্রান্তির উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who The Factions Were",
          "bn": "দলগুলো কারা ছিল"
        },
        "p": [
          {
            "en": "The word is al-aḥzāb, the parties or factions. At-Tabari carries from Mujahid the plain gloss that they are the People of the Book. Al-Muyassar and as-Sa'di read them the same way, as the sects of the People of the Book, Jews and Christians; as-Sa'di widens it to the factions of misguidance of every class. Al-Baghawi narrows the reference to the Christians in particular, calling them aḥzāb because they had broken into three parties over ʿĪsā — the Nasṭūriyya, the Malkāniyya and the Yaʿqūbiyya.",
            "bn": "শব্দটা ‘আল-আহযাব’, দল বা পক্ষ। তাবারী মুজাহিদের সূত্রে সাদামাটা অর্থ দেন: এরা আহলে কিতাব। মুয়াসসার আর সাদীও একইভাবে পড়েন, আহলে কিতাবের বিভিন্ন দল, ইহুদি ও নাসারা; সাদী একে আরও বাড়িয়ে বলেন সব শ্রেণির গোমরাহ দল। বাগাভী অর্থটা সংকীর্ণ করে বিশেষভাবে নাসারাদের বোঝান, আর তাদের ‘আহযাব’ বলেন এ কারণে যে তারা ঈসাকে নিয়ে তিনটি দলে ভেঙে গিয়েছিল: নাসতূরিয়া, মালকানিয়া আর ইয়াকূবিয়া।"
          },
          {
            "en": "Al-Qurtubi preserves a second reading, and it is worth keeping as a genuine difference rather than smoothing it away. Where most of the commentators take al-aḥzāb as the ancient sects who split over ʿĪsā, Ibn ʿAbbas is reported to have understood the parties as those who banded together against the Prophet ﷺ and denied him, from among the idolaters of his own day. The two readings are not reconciled here; the wording carries both, and this article follows the majority reading while noting that Ibn ʿAbbas read it otherwise.",
            "bn": "কুরতুবী দ্বিতীয় একটা পাঠও ধরে রাখেন, আর সেটাকে সত্যিকার মতপার্থক্য হিসেবেই রাখা ভালো, চেপে যাওয়া নয়। অধিকাংশ তাফসীরকার যেখানে ‘আল-আহযাব’ বোঝেন সেই পুরনো দলগুলো যারা ঈসাকে নিয়ে ভাগ হয়েছিল, সেখানে ইবন আব্বাস থেকে বর্ণিত আছে যে তিনি এই দল বলতে বুঝতেন তাদের, যারা নবী ﷺ-এর বিরুদ্ধে জোট বেঁধেছিল আর তাঁকে অস্বীকার করেছিল, অর্থাৎ তাঁর যুগের মুশরিকদের। দুই পাঠকে এখানে মিলিয়ে ফেলা হয়নি। আয়াতের শব্দ দুটোকেই ধারণ করে; আলোচনা অধিকাংশের পাঠ অনুসরণ করছে, তবে ইবন আব্বাসের ভিন্ন পাঠটাও উল্লেখ থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Opposite Extremes",
          "bn": "দুই বিপরীত প্রান্ত"
        },
        "p": [
          {
            "en": "The commentators agree on the shape of the error before its content: it ran to two opposite edges. Al-Qurtubi puts it in a balanced pair: the Christians went to excess, the Jews fell short. Ma'arif al-Qur'an describes the same two extremes: one side exalted ʿĪsā until they called him the son of Allah, the other denigrated him. As-Sa'di sorts every faction as going beyond bounds or falling away. Truth, in each telling, was the narrow ground both sides had abandoned.",
            "bn": "ভুলটার বিষয়বস্তুতে যাওয়ার আগে তার ধরন নিয়ে তাফসীরকারেরা একমত: ভুলটা গেছে দুই বিপরীত প্রান্তে। কুরতুবী কথাটা বলেন সুষম এক জোড়ায়: নাসারা বাড়াবাড়ি করল, ইহুদি কমতি করল। মাআরিফুল কুরআনও একই দুই প্রান্তের কথা বলে: একদল ঈসাকে এত উপরে তুলল যে তাঁকে আল্লাহর সন্তান বলে বসল, আরেক দল তাঁকে হেয় করল। সাদী প্রতিটি দলকে এই দুইয়ের কোনো একটিতে ফেলেন: হয় সীমা ছাড়িয়েছে, নয়তো ঘাটতি করেছে। প্রতিটি বর্ণনাতেই সত্য ছিল মাঝখানের সেই সরু জমি, যা দুই পক্ষই ছেড়ে গিয়েছিল।"
          },
          {
            "en": "On the side of excess, the reports line up three positions, listed alike by al-Muyassar, as-Sa'di and Ibn Kathir: some said ʿĪsā was Allah, some the son of Allah, some the third of three — al-Muyassar breaking off to add, exalted is Allah above what they say. Al-Qurtubi and al-Baghawi attach the three to named parties: the Yaʿqūbiyya said he was Allah, the Nasṭūriyya his son, the Malkāniyya one of three. Three doors out of one truth, each opened by going too far.",
            "bn": "বাড়াবাড়ির দিকে বর্ণনাগুলো তিনটি অবস্থান সাজিয়ে দেয়। মুয়াসসার, সাদী আর ইবন কাসীর প্রত্যেকে গুনে বলেন: কেউ বলল ঈসাই আল্লাহ, কেউ বলল তিনি আল্লাহর সন্তান, কেউ বলল তিনি তিনজনের একজন; মুয়াসসার এখানে থেমে যোগ করেন, তারা যা বলে আল্লাহ তার থেকে অনেক ঊর্ধ্বে। কুরতুবী আর বাগাভী এই তিনটিকে নির্দিষ্ট দলের সঙ্গে জোড়েন: ইয়াকূবিয়া বলত তিনি আল্লাহ, নাসতূরিয়া বলত তিনি আল্লাহর সন্তান, আর মালকানিয়া বলত তিনি তিনজনের একজন। এক সত্য থেকে বেরোনোর তিনটি দরজা, প্রতিটি খোলা হয়েছিল বাড়াবাড়ি করে।"
          },
          {
            "en": "On the side of deficiency, the same sources report the opposite. Al-Muyassar has this faction call ʿĪsā a sorcerer and the son of Yūsuf the carpenter. Ibn Kathir and as-Sa'di report a group that branded him a child of adultery, dismissing his speech from the cradle as mere magic. These were the ancient factions' positions, and the Qur'an has already answered them: 19:34 calls ʿĪsā the word of truth, and 19:35 that no son befits Allah at all. The excess and the insult are two ways of missing the same servant.",
            "bn": "ঘাটতির দিকে একই সূত্রগুলো উল্টো কথা বর্ণনা করে। মুয়াসসারের বর্ণনায় এই দল ঈসাকে জাদুকর বলে, আর বলে তিনি কাঠমিস্ত্রি ইউসুফের ছেলে। ইবন কাসীর আর সাদী এমন একদলের কথা বলেন, যারা তাঁকে ব্যভিচারের সন্তান বলে দাগিয়ে দিল, আর দোলনা থেকে তাঁর কথা বলাকে নিছক জাদু বলে উড়িয়ে দিল। এগুলো সেই পুরনো দলগুলোর অবস্থান, আর কুরআন আগেই এর জবাব দিয়ে রেখেছে: ১৯:৩৪ ঈসাকে বলে সত্য কথা, আর ১৯:৩৫ বলে, সন্তান গ্রহণ আল্লাহর শানে মোটেই শোভা পায় না। বাড়াবাড়ি আর অপমান, দুটোই একই বান্দাকে চিনতে ভুল করার দুই পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Four Who Were Asked",
          "bn": "প্রশ্ন করা হলো চারজনকে"
        },
        "p": [
          {
            "en": "At-Tabari and Ibn Kathir both carry a longer narration from Qatādah, opened with the guarded it was mentioned to us. After ʿĪsā was raised up, the Children of Israel picked four of their scholars and asked each in turn what he said about ʿĪsā. The first answered that he was Allah, come to earth, giving life and dealing death, then risen; a body of people followed him. The other three declared him a liar. The scene is not abstract theology; it is a bench of scholars breaking apart one answer at a time.",
            "bn": "তাবারী আর ইবন কাসীর দুজনেই কাতাদার সূত্রে একটি দীর্ঘ বর্ণনা আনেন, যা শুরু হয় সাবধানী ভাষায়: আমাদের কাছে উল্লেখ করা হয়েছে। বর্ণনায় আছে, ঈসাকে তুলে নেওয়ার পর বনী ইসরাঈল তাদের চারজন আলেমকে বেছে নিল, আর একে একে প্রত্যেককে জিজ্ঞেস করল: ঈসার ব্যাপারে তুমি কী বলো? প্রথমজন বলল, তিনি আল্লাহ; যমীনে নেমে এসেছিলেন, জীবন দিয়েছেন, মৃত্যু দিয়েছেন, তারপর আবার উপরে উঠে গেছেন। একদল মানুষ তার অনুসারী হলো। বাকি তিনজন তাকে মিথ্যুক বলল। এটা কোনো বিমূর্ত তত্ত্বকথা নয়; এ যেন আলেমদের এক মজলিস, একেকটা জবাবের সঙ্গে সঙ্গে যা টুকরো টুকরো হয়ে যাচ্ছে।"
          },
          {
            "en": "The second scholar said ʿĪsā was the son of Allah and gathered a following; the third said that ʿĪsā, his mother and Allah were three gods, and gathered a third party. Only the fourth held that ʿĪsā was the servant of Allah and His messenger, His word and a spirit from Him. He argued from the plainest facts, that ʿĪsā ate and slept while Allah does neither, and in the report the true believers held the ground. At-Tabari adds that the factions then came to blows, and reads Āl ʿImrān 3:21, on killing those who enjoin justice, as revealed about it.",
            "bn": "দ্বিতীয় আলেম বলল, ঈসা আল্লাহর সন্তান, আর সে নিজের অনুসারী জোটাল। তৃতীয়জন বলল, ঈসা, তাঁর মা আর আল্লাহ, এই তিনজনই উপাস্য; সে-ও তৃতীয় একটা দল জোটাল। কেবল চতুর্থজন অটল রইল যে ঈসা আল্লাহর বান্দা ও তাঁর রাসূল, তাঁর কালেমা এবং তাঁর কাছ থেকে আসা এক রূহ। সে যুক্তি দিল সবচেয়ে সাদামাটা সত্য দিয়ে: ঈসা খেতেন, ঘুমাতেন, অথচ আল্লাহ এর কোনোটাই করেন না। বর্ণনামতে খাঁটি মুমিনরাই শেষে টিকে রইল। তাবারী যোগ করেন, এরপর দলগুলোর মধ্যে মারামারি বাধল; আর আলে ইমরান ৩:২১ আয়াত, যেখানে ন্যায়ের আদেশদাতাদের হত্যার কথা আছে, তাঁর মতে এই ঘটনা নিয়েই নাজিল হয়েছে।"
          },
          {
            "en": "Two cautions keep this in proportion. The account is Qatādah's own telling, opened with it was mentioned to us, not a saying traced to the Prophet ﷺ; the commentators carry it to show how the sects hardened, not as a ruling. Ibn Kathir sets beside it what historians record of a great council gathered under Constantine, where thousands of bishops differed and only a few hundred settled on one creed that the ruler then backed. Whichever detail one weighs, the verse's own point stands above the history: clarity was given, and men still divided over it.",
            "bn": "দুটি সতর্কতা মনে রাখলে বর্ণনাটা তার ঠিক জায়গায় থাকে। এটা কাতাদার নিজের বর্ণনা, শুরু হয়েছে 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে; নবী ﷺ পর্যন্ত পৌঁছানো কোনো হাদিস নয়। আর তাফসীরকারেরা এটা আনেন দলগুলো কীভাবে কট্টর হয়ে উঠল তা দেখাতে, কোনো বিধান হিসেবে নয়। ইবন কাসীর এর পাশে রাখেন ঐতিহাসিকদের বর্ণনা: কনস্টানটাইনের আমলে ডাকা এক বিশাল সভা, যেখানে হাজার হাজার পাদ্রি মতভেদ করল, আর মাত্র কয়েকশো জন একটি আকীদায় একমত হলো, যাকে পরে শাসক সমর্থন দিল। খুঁটিনাটি যেভাবেই বিচার করা হোক, আয়াতের মূল কথা ইতিহাসের উপরে: স্পষ্ট করে বলে দেওয়া হয়েছিল, তবু মানুষ তা নিয়ে ভাগ হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Statement Of Truth",
          "bn": "সত্য কথাটি"
        },
        "p": [
          {
            "en": "Set against the three excesses and the one insult, the sources name a single position as true. Ibn Kathir states it directly: ʿĪsā is the servant of Allah, His messenger, His word that He cast to Maryam and a spirit from Him; this, he writes, is the statement of truth Allah guided the believers to. He reports the same from ʿAmr b. Maymūn, Ibn Jurayj and Qatādah. It answers 19:34, where ʿĪsā is the word of truth they dispute; the quarrel of 19:37 is the dispute that verse foretold.",
            "bn": "তিনটি বাড়াবাড়ি আর একটি অপমানের বিপরীতে সূত্রগুলো একটিমাত্র অবস্থানকে সত্য বলে চিহ্নিত করে। ইবন কাসীর সরাসরি বলেন: ঈসা আল্লাহর বান্দা, তাঁর রাসূল, তাঁর কালেমা যা তিনি মারইয়ামের কাছে পাঠিয়েছেন, এবং তাঁর কাছ থেকে আসা এক রূহ। তিনি লেখেন, এটাই সেই সত্য কথা, যার দিকে আল্লাহ মুমিনদের পথ দেখিয়েছেন। একই কথা তিনি আমর ইবন মাইমূন, ইবন জুরাইজ আর কাতাদা থেকেও বর্ণনা করেন। এটা ১৯:৩৪ আয়াতের সঙ্গে মিলে যায়, যেখানে ঈসাকে বলা হয়েছে সেই সত্য কথা, যা নিয়ে তারা বিতর্ক করে। ১৯:৩৭-এর বিবাদ সেই বিবাদই, যার কথা ঐ আয়াত আগেই জানিয়ে রেখেছিল।"
          },
          {
            "en": "The true statement is powerful precisely because it sits between the two edges. It neither lifts ʿĪsā to godhood nor drags him to fraud; it holds him at the exact rank he claimed one verse earlier, a servant who worships his Lord. Ma'arif al-Qur'an, following al-Qurtubi, notes a reading of 19:34 in which the word of truth describes ʿĪsā himself, titled the word of Allah, since he came to be by Allah's word without an ordinary cause. To honour him rightly is to keep him where he placed himself.",
            "bn": "সত্য কথাটা এ কারণেই শক্তিশালী যে তা দুই কিনারার ঠিক মাঝখানে দাঁড়ায়। এটা ঈসাকে খোদায়ীতে তোলে না, আবার জালিয়াতিতেও নামায় না; বরং এক আয়াত আগে তিনি নিজের জন্য যে মর্যাদা দাবি করেছিলেন সেখানেই তাঁকে রাখে, এক বান্দা যিনি তাঁর রবের ইবাদাত করেন। মাআরিফুল কুরআন, কুরতুবীকে অনুসরণ করে, ১৯:৩৪ আয়াতের একটি পাঠের কথা বলে যেখানে ‘সত্য কথা’ ঈসাকেই বোঝায়, যেমন তাঁকে ‘আল্লাহর কালেমা’ বলা হয়, কারণ তিনি কোনো সাধারণ কারণ ছাড়াই আল্লাহর কথায় অস্তিত্বে এসেছেন। তাঁকে যথাযথ সম্মান দেওয়ার অর্থ তাঁকে সেখানেই রাখা, যেখানে তিনি নিজেকে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Sound Report Fixes",
          "bn": "সহীহ হাদিস যা পাকা করে দেয়"
        },
        "p": [
          {
            "en": "Ibn Kathir ends on a sound narration that fixes the true statement in the Prophet's ﷺ own words: Sahih al-Bukhari 3435, from ʿUbādah b. aṣ-Ṣāmit (RA), who reported that the Prophet ﷺ said: whoever testifies that there is no god but Allah alone, with no partner, that Muhammad is His slave and messenger, and that ʿĪsā is the slave of Allah and His messenger and His word which He cast to Maryam and a spirit from Him, and that Paradise is true and the Fire is true, Allah will admit him into Paradise, whatever his deeds. Graded sound in Bukhari's Sahih.",
            "bn": "ইবন কাসীর আলোচনা শেষ করেন একটি সহীহ বর্ণনা দিয়ে, যা সত্য কথাটাকে নবী ﷺ-এর নিজের ভাষায় পাকা করে দেয়। হাদিসটি সহীহ বুখারীর ৩৪৩৫ নম্বর, উবাদা ইবনুস সামিত (রাঃ) থেকে বর্ণিত। নবী ﷺ বলেছেন: যে সাক্ষ্য দেয় যে আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই; মুহাম্মদ তাঁর বান্দা ও রাসূল; ঈসা আল্লাহর বান্দা ও তাঁর রাসূল, তাঁর কালেমা যা তিনি মারইয়ামের কাছে পৌঁছে দিয়েছেন, এবং তাঁর কাছ থেকে আসা এক রূহ; জান্নাত সত্য, জাহান্নাম সত্য; তার আমল যেমনই হোক, আল্লাহ তাকে জান্নাতে প্রবেশ করাবেন। সহীহ বুখারীতে হাদিসটির মান: সহীহ।"
          },
          {
            "en": "The narration earns its place twice over. First, it repeats almost word for word the position the sources drew from the verse: ʿĪsā as slave, messenger, the word cast to Maryam and a spirit from Him; the sects had wandered from exactly this. Second, it binds that creed to the Hereafter, making belief in a real Paradise and Fire part of the same testimony. That is the ground 19:37 stands on: its woe is not settled here but on a Day, and the Prophet ﷺ ties the true word about ʿĪsā to that very reckoning.",
            "bn": "বর্ণনাটা দুই কারণে এখানে আসার যোগ্য। প্রথমত, সূত্রগুলো আয়াত থেকে যে অবস্থান বের করেছিল, এটা প্রায় হুবহু সেটাই বলে: ঈসা বান্দা, রাসূল, মারইয়ামের কাছে পাঠানো কালেমা আর তাঁর কাছ থেকে আসা রূহ। দলগুলো ঠিক এখান থেকেই সরে গিয়েছিল। দ্বিতীয়ত, এটা সেই আকীদাকে আখিরাতের সঙ্গে বেঁধে দেয়: সত্যিকার জান্নাত আর জাহান্নামে বিশ্বাসও একই সাক্ষ্যের অংশ। ১৯:৩৭ এর উপরই দাঁড়িয়ে। আয়াতে যে ধ্বংসের কথা, তার ফয়সালা এই দুনিয়ায় নয়, হবে সেই মহাদিনে। আর নবী ﷺ ঈসা সম্পর্কে সত্য কথাটাকে ঠিক সেই হিসাবের দিনের সঙ্গেই জুড়ে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Scene Of That Day",
          "bn": "সেই দিনের দৃশ্য"
        },
        "p": [
          {
            "en": "The threat turns on a single scene: min mashhadi yawmin ʿaẓīm, from the scene of a tremendous Day. At-Tabari explains wayl as the valley of Jahannam that bears that name, promised to those who disbelieved — among them those who claim Allah has a son — arising from their witnessing a Day whose matter is immense, and that Day, he says, is the Resurrection. Qatādah, whom he quotes, glosses it simply: they witnessed a tremendous terror. Al-Baghawi and the others agree that the Day meant is the Day of Standing.",
            "bn": "হুমকিটা ঘোরে একটিমাত্র দৃশ্য ঘিরে: মিন মাশহাদি ইয়াওমিন আযীম, এক ভয়াবহ দিনের দৃশ্য থেকে। তাবারী বলেন, 'ওয়াইল' জাহান্নামের এক উপত্যকার নাম। কাফিরদের জন্য তা নির্ধারিত, আর আল্লাহর সন্তান আছে বলে যারা দাবি করে, তারাও তাদের মধ্যে। এই দুর্ভোগ আসবে এমন এক দিনের সাক্ষী হওয়ার কারণে, যার ব্যাপার বিরাট; আর সেই দিন, তাবারীর ভাষায়, কিয়ামতের দিন। কাতাদা, যাঁকে তিনি উদ্ধৃত করেন, সহজ করে বলেন: তারা এক বিরাট ভয়ংকর দৃশ্যের সাক্ষী হবে। বাগাভী ও অন্যরাও একমত যে এখানে দিন বলতে কিয়ামতের দিনই বোঝানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi turns the word mashhad over three ways. Read as a verbal noun, it is the disbelievers' attendance at the Resurrection, the woe of being made to stand there. Read as a place, it is the ground the whole creation is gathered to witness, like the maḥshar. And he offers a third, sharper sense: woe to them from the great assembly they once gathered in, the council where they agreed together on disbelief, saying that Allah was the third of three. On that reading, the very meeting where the doctrine was fixed becomes part of the charge.",
            "bn": "কুরতুবী ‘মাশহাদ’ শব্দটাকে তিনভাবে উল্টেপাল্টে দেখেন। ক্রিয়ামূল হিসেবে পড়লে এটা কিয়ামতের দিনে কাফিরদের নিজেদের উপস্থিতি, আর ধ্বংস আসে তাদের সেখানে দাঁড় করানো থেকে। স্থান হিসেবে পড়লে এটা সেই জমি যেখানে গোটা সৃষ্টিকে সাক্ষী করতে জড়ো করা হয়, যেমন হাশরের ময়দানে সবাইকে হাঁকিয়ে আনা হয়। আর তিনি তৃতীয় একটি ধারালো অর্থ দেন: ধ্বংস তাদের জন্য সেই বড় সমাবেশ থেকে, যেখানে তারা একদিন জড়ো হয়েছিল, যে মজলিসে পরামর্শ করে তারা একসঙ্গে কুফরিতে একমত হয়েছিল, বলেছিল আল্লাহ তিনজনের একজন। এই পাঠে, যে বৈঠকে আকীদাটা পাকা হলো, সেটাই অভিযোগের অংশ হয়ে যায়।"
          },
          {
            "en": "As-Sa'di dwells on why the Day is called tremendous. It is the scene the first and the last are brought to, the people of heaven and earth, the Creator and every creature; filled with quaking and terror, carrying the settling of accounts. On that Day, he writes, what people hid and what they showed are at last laid open. The doctrine argued over in secret councils and public creeds does not stay a matter of opinion; it is carried to a place where every claim is finally seen for what it was.",
            "bn": "এই দিনকে কেন ভয়াবহ বলা হলো, সাদী সে কথায় একটু থামেন। এটা সেই দৃশ্য, যেখানে আগের ও পরের সবাইকে হাজির করা হবে, আসমান ও যমীনের অধিবাসী সবাই, স্রষ্টা ও প্রতিটি সৃষ্টি। দিনটি কম্পন আর আতঙ্কে ভরা, আর সেদিনই হবে আমলের হিসাব-নিকাশ। তিনি লেখেন, সেই দিন মানুষ যা লুকিয়ে রেখেছিল আর যা প্রকাশ করেছিল, সবই শেষমেশ খুলে যাবে। গোপন মজলিসে আর প্রকাশ্য আকীদায় যে মতবাদ নিয়ে এত তর্ক, তা আর মতামতের বিষয় থাকবে না। তা পৌঁছাবে এমন জায়গায়, যেখানে প্রতিটি দাবির আসল চেহারা শেষ পর্যন্ত দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What The Woe Does Not License",
          "bn": "এই ধ্বংসবাণী যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This must be said plainly. This verse describes a doctrinal error, the ancient sects splitting into factions over the nature of ʿĪsā (AS), as the commentators reported it. It licenses nothing against any living person or community, and hands no one today a verdict over his neighbour. The woe is Allah's to pronounce, tied not to any earthly quarrel but to a tremendous Day where He alone judges. To read the verse as a warrant for contempt toward a people is to misread it exactly as the factions misread ʿĪsā, by dragging a clear word somewhere it never went.",
            "bn": "একটা কথা সাফ বলে রাখা দরকার। এই আয়াত একটি আকীদাগত ভুলের বর্ণনা দেয়: তাফসীরকারদের বর্ণনামতে, ঈসা (আঃ)-এর প্রকৃতি নিয়ে পুরনো দলগুলোর ভাগ ভাগ হয়ে যাওয়া। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটা কোনো কিছুরই অনুমতি দেয় না, আর কাউকে প্রতিবেশীর উপর রায় দেওয়ার অধিকারও দেয় না। ধ্বংসবাণী উচ্চারণ করার এখতিয়ার আল্লাহর। তিনি একে বেঁধেছেন দুনিয়ার কোনো বিবাদের সঙ্গে নয়, এক ভয়াবহ দিনের সঙ্গে, যেখানে বিচার করবেন কেবল তিনিই। এই আয়াতকে কোনো জাতিকে তুচ্ছ করার ছাড়পত্র বানানো মানে আয়াতটাকে ঠিক সেভাবেই ভুল পড়া, যেভাবে দলগুলো ঈসাকে ভুল বুঝেছিল: স্পষ্ট একটা কথাকে টেনে এমন জায়গায় নেওয়া, যেখানে তা কখনো যায়নি।"
          },
          {
            "en": "The verse also holds up a mirror, because the drift it describes is a human habit, not a dead one. A clear word is spoken; and instead of bending to it, people sort themselves into camps and then read the word through the camp. The cure is the one the fourth man reached for: to keep to the plainest facts and the plainest speech, and to let them, not our loyalties, decide. ʿĪsā (AS) placed himself as a servant on a straight path. To honour that word as it stands, over any side we have already chosen, is the whole burden of the verse.",
            "bn": "আয়াতটা আমাদের সামনে একটা আয়নাও ধরে, কারণ যে বিচ্যুতির কথা এটা বলে, তা মানুষের চিরকালের অভ্যাস, অতীতের মরা কোনো ঘটনা নয়। স্পষ্ট একটা কথা বলা হয়; আর তার সামনে মাথা নোয়ানোর বদলে মানুষ দলে দলে ভাগ হয়ে যায়, তারপর কথাটাকে পড়ে নিজের দলের চোখ দিয়ে। এর প্রতিকার সেটাই, যা চতুর্থ লোকটি ধরেছিল: সবচেয়ে সাদামাটা তথ্য আর সবচেয়ে সাফ কথা আঁকড়ে থাকা, আর ফয়সালার ভার নিজের পক্ষপাতকে নয়, সেগুলোকেই দেওয়া। ঈসা (আঃ) নিজেকে রেখেছিলেন সোজা পথের উপর এক বান্দা হিসেবে। আমরা আগে থেকে যে পক্ষই বেছে নিয়ে থাকি না কেন, তার উপরে সেই কথাকে যেমন আছে তেমনই মেনে নেওয়া, এটাই এ আয়াতের পুরো দাবি।"
          }
        ]
      }
    ]
  },
  "19:39": {
    "sections": [
      {
        "h": {
          "en": "Told Now, Before It Comes",
          "bn": "আসার আগেই জানিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Wa-andhirhum yawma l-hasrah: and warn them of the Day of Regret. The verse follows two verses about the same Day seen from two sides. 19:37 promised woe to the disbelieving factions from the scene of a tremendous Day, and 19:38 said how sharply they will hear and see when they come, while the wrongdoers today are in plain error. This verse gives the Prophet ﷺ a task in the face of that contrast: tell them now. As-Sa'di defines indhar as informing someone of what is to be feared, by way of alarm, and describing what it is like.",
            "bn": "ওয়া আনযিরহুম ইয়াওমাল হাসরাহ: আর তাদের সতর্ক করুন আফসোসের দিন সম্পর্কে। এর আগের দুটি আয়াতও সেই একই দিনের কথা বলে, দুই দিক থেকে। ১৯:৩৭ আয়াত কুফরকারী দলগুলোর জন্য এক মহাদিবসের উপস্থিতিতে ধ্বংসের ঘোষণা দিয়েছে। ১৯:৩৮ আয়াত বলেছে, যেদিন তারা আসবে সেদিন কত স্পষ্ট শুনবে আর দেখবে, অথচ যালিমরা আজ স্পষ্ট গোমরাহিতে ডুবে আছে। এই ফারাকের সামনে দাঁড়িয়ে নবী ﷺ-কে একটা দায়িত্ব দেওয়া হলো: এখনই তাদের জানিয়ে দিন। সা'দী ইনযারের সংজ্ঞা দেন এভাবে: ভয়ের জিনিস সম্পর্কে ভয় জাগিয়ে খবর দেওয়া, আর সেটা কেমন তা খুলে বলা।"
          },
          {
            "en": "The commentators differ over who is to be warned. At-Tabari reads the pronoun closely: warn, O Muhammad, these who associate partners with Allah, of the day of their regret and their remorse. Ibn Kathir widens it: warn the creation, al-khala'iq, of the Day of Regret. The Muyassar says simply the people. The verse's setting is the factions of 19:37, and at-Tabari keeps to that setting; Ibn Kathir lets the warning reach everyone the verse reaches. As-Sa'di adds that of everything people are warned about, the Day of Regret is the most deserving of a warning.",
            "bn": "কাদের সতর্ক করতে হবে, এ নিয়ে তাফসীরকারদের মধ্যে পার্থক্য আছে। তাবারী সর্বনামটাকে কাছের অর্থে নেন: হে মুহাম্মদ, যারা আল্লাহর সঙ্গে শরিক করে, তাদের সতর্ক করুন তাদের আফসোস আর অনুতাপের দিন সম্পর্কে। ইবন কাসীর পরিসরটা বড় করেন: সমগ্র সৃষ্টিকে, আল-খালায়িককে, আফসোসের দিনের ব্যাপারে সতর্ক করুন। মুয়াসসার সোজা বলে, মানুষকে। আয়াতের প্রেক্ষাপট ১৯:৩৭ আয়াতের দলগুলো, আর তাবারী সেই প্রেক্ষাপটের ভেতরেই থাকেন। ইবন কাসীরের পাঠে সতর্কবাণী পৌঁছায় তাদের সবার কাছে, যাদের কাছে আয়াতটি পৌঁছায়। সা'দী আরও বলেন, মানুষকে যত কিছুর ব্যাপারে ভয় দেখানো হয়, তার মধ্যে আফসোসের দিনই সতর্কবাণীর সবচেয়ে বেশি হকদার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name for Remorse",
          "bn": "অনুতাপের নামে এক দিন"
        },
        "p": [
          {
            "en": "What kind of day carries that name? At-Tabari glosses al-hasrah with two words, their regret and their remorse, and then says what it is over: what they neglected in their duty to Allah. He pictures it in homes. Their dwellings in Paradise are given as an inheritance to the people of faith and obedience, and they are placed in the dwellings of the Fire that would have been the believers'. Both parties become certain of everlasting abode, a life with no death after it. He ends the paragraph with an exclamation: what a regret that is, and what a remorse.",
            "bn": "কেমন দিনের নাম এমন হয়? তাবারী আল-হাসরাহর ব্যাখ্যা দেন দুটি শব্দে: তাদের আফসোস আর তাদের অনুতাপ। তারপর বলেন, আফসোসটা কী নিয়ে: আল্লাহর হকের ব্যাপারে তারা যে অবহেলা করেছিল, তা নিয়ে। ছবিটা তিনি আঁকেন ঘরবাড়ি দিয়ে। জান্নাতে তাদের জন্য যে বাসস্থান ছিল, তা উত্তরাধিকার হিসেবে দেওয়া হয় ঈমানদার ও আনুগত্যশীলদের। আর তাদের ঢোকানো হয় জাহান্নামের সেই বাসস্থানে, যা ঈমানদারদের হতে পারত। দুই দলই তখন নিশ্চিত হয়ে যায় চিরস্থায়ী থাকার ব্যাপারে, এমন জীবন যার পরে আর মৃত্যু নেই। অনুচ্ছেদটা তিনি শেষ করেন এক বিস্ময়ধ্বনিতে: কী সেই আফসোস, কী সেই অনুতাপ!"
          },
          {
            "en": "Two early readings fix the name to the Last Day itself. ʿAli b. Abi Talhah reports Ibn ʿAbbas (RA): the Day of Regret is one of the names of the Day of Resurrection, which Allah made great and warned His servants of. Ibn Zayd says the same, and recites 39:56, where a soul cries out, alas, my regret over what I neglected in regard to Allah. The Muyassar calls it the day of remorse. Ma'arif al-Qur'an explains the name: those consigned to the Fire will regret disregarding the right way and wish they had lived as believers.",
            "bn": "প্রথম যুগের দুটি ব্যাখ্যা নামটিকে সরাসরি কিয়ামতের দিনের সঙ্গে জুড়ে দেয়। আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ)-এর কথা বর্ণনা করেন: আফসোসের দিন কিয়ামতের দিনের একটি নাম। আল্লাহ এ দিনকে মহান করেছেন আর তাঁর বান্দাদের এ দিনের ব্যাপারে সাবধান করেছেন। ইবন যায়দও একই কথা বলেন, আর তিলাওয়াত করেন ৩৯:৫৬ আয়াত, যেখানে এক প্রাণ চিৎকার করে বলে: হায় আফসোস, আল্লাহর ব্যাপারে আমি কত অবহেলা করেছি! মুয়াসসার একে বলে অনুতাপের দিন। মাআরিফুল কুরআন নামটির কারণ বোঝায় এভাবে: যাদের জাহান্নামে পাঠানো হবে, তারা সঠিক পথকে অবহেলা করার জন্য আফসোস করবে, আর কামনা করবে, যদি ঈমানদারের মতো জীবন কাটাত!"
          }
        ]
      },
      {
        "h": {
          "en": "Which Hour the Regret Strikes",
          "bn": "আফসোস ধরে কোন মুহূর্তে"
        },
        "p": [
          {
            "en": "At-Tabari, with his chain through Abu z-Zaʿraʾ, gives a saying of ʿAbdullah b. Masʿud (RA), and Ibn Kathir repeats it. There is no soul but that it looks at a house in Paradise and a house in the Fire, and that is the Day of Regret. The people of the Fire see the house Allah had prepared for them had they believed, and they are told: had you believed and done good, what you see in Paradise would be yours; and regret seizes them. The people of Paradise see the house in the Fire, and are told: had Allah not been gracious to you.",
            "bn": "তাবারী আবুয যা'রার সূত্রে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি কথা উল্লেখ করেন, ইবন কাসীরও তা উদ্ধৃত করেন। এমন কোনো প্রাণ নেই, যে জান্নাতে একটি ঘর আর জাহান্নামে একটি ঘরের দিকে তাকাবে না। আর এটাই আফসোসের দিন। জাহান্নামীরা দেখবে সেই ঘর, যা আল্লাহ তাদের জন্য তৈরি রেখেছিলেন, যদি তারা ঈমান আনত। তাদের বলা হবে: তোমরা যদি ঈমান আনতে আর নেক আমল করতে, জান্নাতে যা দেখছ তা তোমাদেরই হতো। তখন আফসোস তাদের পেয়ে বসবে। জান্নাতীরা দেখবে জাহান্নামের ঘরটি, আর তাদের বলা হবে: আল্লাহ যদি তোমাদের উপর অনুগ্রহ না করতেন।"
          },
          {
            "en": "That is Ibn Masʿud's own description, not words he raises to the Prophet ﷺ, and other reports place the regret at other moments. Ibn Kathir cites a second report from Ibn Masʿud, through as-Suddi, which he says Ibn Abi Hatim recorded: the verse refers to the moment death is slaughtered. Ibn Jurayj, in at-Tabari, says the same of the phrase when the matter is decided. Al-Qurtubi gives the house saying in a shorter form, then a third view introduced with it is said: the regret falls when a person is handed his record in his left hand. Neither Ibn Kathir nor al-Qurtubi chooses between them.",
            "bn": "এ বর্ণনা ইবন মাসউদের নিজের কথা, নবী ﷺ-এর বাণী হিসেবে তিনি এটা বলেননি। অন্য বর্ণনাগুলো আফসোসের মুহূর্তটাকে অন্য সময়ে রাখে। ইবন কাসীর সুদ্দীর সূত্রে ইবন মাসউদের আরেকটি বর্ণনা আনেন, আর বলেন যে ইবন আবী হাতিম তা লিপিবদ্ধ করেছেন। সেখানে আয়াতের ইঙ্গিত সেই মুহূর্তের দিকে, যখন মৃত্যুকে যবেহ করা হবে। তাবারীর বর্ণনায় ইবন জুরাইজও 'যখন ব্যাপার চূড়ান্ত হবে' অংশটির একই ব্যাখ্যা দেন। কুরতুবী ঘরের কথাটা সংক্ষেপে আনেন, তারপর 'বলা হয়' বলে তৃতীয় একটি মত উল্লেখ করেন: আফসোস নেমে আসে তখন, যখন মানুষের হাতে তার আমলনামা দেওয়া হবে বাঁ হাতে। ইবন কাসীর বা কুরতুবী, কেউই এ মতগুলোর একটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Decision Already Made",
          "bn": "যে ফয়সালা হয়েই গেছে"
        },
        "p": [
          {
            "en": "Idh qudiya l-amr: when the matter is decided. Ibn Kathir: the people of Paradise are separated from the people of the Fire, and each enters what he has come to, to remain in it forever. Al-Qurtubi and al-Baghawi: the reckoning is finished, and the people of Paradise are brought into Paradise and the people of the Fire into the Fire; al-Baghawi adds, and death is slaughtered. At-Tabari puts it as a judgment completed: the verdict of everlasting stay for the people of the Fire, and of an abode without end for the people of Paradise, sealed by the slaughter of death.",
            "bn": "ইয কুদিয়াল আমর: যখন ব্যাপারটা চূড়ান্ত করা হবে। ইবন কাসীর বলেন: জান্নাতীদের আলাদা করা হবে জাহান্নামীদের থেকে, আর প্রত্যেকে প্রবেশ করবে তার নির্ধারিত ঠিকানায়, সেখানে চিরকাল থাকার জন্য। কুরতুবী আর বাগাভী বলেন: হিসাব শেষ হবে, জান্নাতীদের জান্নাতে আর জাহান্নামীদের জাহান্নামে প্রবেশ করানো হবে। বাগাভী এর সঙ্গে যোগ করেন: আর মৃত্যুকে যবেহ করা হবে। তাবারী একে দেখেন সম্পূর্ণ হয়ে যাওয়া এক রায় হিসেবে। জাহান্নামীদের জন্য সেখানে চিরকাল থাকার রায়, জান্নাতীদের জন্য অনন্ত আবাসের রায়, আর মৃত্যুর যবেহ দিয়ে সেই রায়ে চূড়ান্ত সিলমোহর।"
          },
          {
            "en": "As-Sa'di starts the decision earlier. The first and the last are gathered in a single standing and asked about their deeds. Whoever believed in Allah and followed His messengers is made happy with a happiness after which there is no misery; whoever did not is made wretched with a misery after which there is no happiness, and has lost himself and his family. The Muyassar holds the two moments together: death is brought like a ram and slaughtered, and the creation is separated. The verb qudiya is past and passive, told of a Day still to come as though it were already done.",
            "bn": "সা'দী ফয়সালার শুরুটা ধরেন আরও আগে থেকে। আগের ও পরের সব মানুষকে এক জায়গায় দাঁড় করানো হবে, আর তাদের আমল সম্পর্কে জিজ্ঞেস করা হবে। যে আল্লাহর উপর ঈমান এনেছে আর তাঁর রাসূলদের অনুসরণ করেছে, সে এমন সৌভাগ্য পাবে যার পরে আর দুর্ভাগ্য নেই। যে তা করেনি, সে এমন দুর্ভাগ্যে পড়বে যার পরে আর সৌভাগ্য নেই, সে নিজেকে আর নিজের পরিবারকে হারিয়ে বসেছে। মুয়াসসার দুটি মুহূর্তকে একসঙ্গে রাখে: মৃত্যুকে ভেড়ার আকারে এনে যবেহ করা হবে, আর সৃষ্টিকে আলাদা আলাদা করা হবে। কুদিয়া ক্রিয়াটি অতীতকালের ও কর্মবাচ্যের। যে দিন এখনো আসেনি, তার কথা বলা হচ্ছে এমনভাবে, যেন তা ঘটেই গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Death Led Out Like a Ram",
          "bn": "ভেড়ার রূপে আনা মৃত্যু"
        },
        "p": [
          {
            "en": "Four of the commentators fetched here cite one narration, and the Muyassar alludes to it. Al-Bukhari records it in his Sahih (4730), from Abu Saʿid al-Khudri (RA), who said that the Messenger of Allah ﷺ said: Death will be brought in the form of a black-and-white ram, and a caller will call: O people of Paradise! They will crane their necks and look, and he will say: Do you know this? They will say: Yes, this is death; and all of them have seen it. Then he will call: O people of the Fire! They will crane their necks and look, and he will say: Do you know this?",
            "bn": "এখানে দেখা চারজন তাফসীরকার একটি বর্ণনা উল্লেখ করেন, আর মুয়াসসার তার দিকে ইঙ্গিত করে। বুখারী তা তাঁর সহীহ গ্রন্থে (৪৭৩০) এনেছেন আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে। তিনি বলেন, রাসূলুল্লাহ ﷺ বলেছেন: মৃত্যুকে আনা হবে সাদা-কালো রঙের একটি ভেড়ার আকারে। তখন একজন ঘোষক ডাক দেবে: হে জান্নাতবাসীরা! তারা গলা উঁচিয়ে তাকাবে। ঘোষক বলবে: তোমরা কি একে চেনো? তারা বলবে: হ্যাঁ, এ তো মৃত্যু। ততক্ষণে তাদের প্রত্যেকেই তাকে দেখে ফেলেছে। তারপর সে ডাক দেবে: হে জাহান্নামবাসীরা! তারা গলা উঁচিয়ে তাকাবে। ঘোষক বলবে: তোমরা কি একে চেনো?"
          },
          {
            "en": "They will say: Yes, this is death; and all of them have seen it. Then it is slaughtered, and he will say: O people of Paradise, everlasting life and no death; and O people of the Fire, everlasting life and no death. Then he recited: And warn them of the Day of Regret, when the matter is decided, while they are in heedlessness; and these are in heedlessness, the people of this world; and they do not believe. It is graded sound by its place in al-Bukhari's Sahih, and no tafsir fetched here questions it.",
            "bn": "তারা বলবে: হ্যাঁ, এ তো মৃত্যু। ততক্ষণে তাদের প্রত্যেকেই তাকে দেখে ফেলেছে। তারপর একে যবেহ করা হবে, আর ঘোষক বলবে: হে জান্নাতবাসীরা, চিরস্থায়ী জীবন, আর মৃত্যু নেই। হে জাহান্নামবাসীরা, চিরস্থায়ী জীবন, আর মৃত্যু নেই। তারপর তিনি তিলাওয়াত করলেন: আর তাদের সতর্ক করুন আফসোসের দিন সম্পর্কে, যখন ব্যাপার চূড়ান্ত হবে, অথচ তারা উদাসীন; আর এরা উদাসীন, দুনিয়ার মানুষ; আর তারা ঈমান আনে না। বুখারীর সহীহ গ্রন্থে স্থান পাওয়ায় বর্ণনাটি সহীহ হিসেবে গণ্য, আর এখানে দেখা কোনো তাফসীর এ নিয়ে প্রশ্ন তোলে না।"
          },
          {
            "en": "Muslim records it too (2849), through Abu Muʿawiyah from al-Aʿmash: there the ram is made to stand between Paradise and the Fire, and as he recited, the Prophet ﷺ pointed with his hand toward this world. Ibn Kathir gives Imam Ahmad's version with the same gesture and notes that the wording in al-Bukhari and Muslim is close to it. Al-Baghawi adds a second narration from al-Bukhari (6548), from Ibn ʿUmar (RA), in which death is set between Paradise and the Fire and slaughtered, and which ends: so the people of Paradise will have joy added to their joy, and the people of the Fire grief added to their grief.",
            "bn": "মুসলিমও বর্ণনাটি এনেছেন (২৮৪৯), আবু মুআবিয়ার সূত্রে আ'মাশ থেকে। সেখানে ভেড়াটিকে জান্নাত আর জাহান্নামের মাঝখানে দাঁড় করানো হয়, আর তিলাওয়াতের সময় নবী ﷺ হাত দিয়ে এই দুনিয়ার দিকে ইশারা করেন। ইবন কাসীর ইমাম আহমাদের বর্ণনা আনেন, তাতেও একই ইশারা আছে। তিনি বলেন, বুখারী আর মুসলিমের শব্দও এর কাছাকাছি। বাগাভী বুখারী থেকে আরেকটি বর্ণনা যোগ করেন (৬৫৪৮), ইবন উমর (রাঃ)-এর সূত্রে। তাতে মৃত্যুকে জান্নাত আর জাহান্নামের মাঝখানে রেখে যবেহ করা হয়, আর শেষে আছে: তখন জান্নাতবাসীদের আনন্দের উপর আনন্দ বাড়বে, আর জাহান্নামবাসীদের দুঃখের উপর দুঃখ বাড়বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heedless While It Is Today",
          "bn": "আজ যারা উদাসীন"
        },
        "p": [
          {
            "en": "Wa-hum fi ghaflatin wa-hum la yu'minun: while they are in heedlessness, and they do not believe. Ibn Kathir, the Muyassar and as-Sa'di place this heedlessness in the present world, not on that Day. Ibn Kathir glosses the pronoun with one word, today: they are heedless of what they were warned of, and they do not believe it, meaning they do not hold it true. The Muyassar: today, in this world, they are heedless of what they were warned of, so they neither believe nor do righteous deeds. The narration points the same way, in al-Bukhari's wording to the people of this world, and in Muslim's with a gesture toward it.",
            "bn": "ওয়া হুম ফী গাফলাতিন ওয়া হুম লা ইউমিনূন: অথচ তারা উদাসীন, আর তারা ঈমান আনে না। ইবন কাসীর, মুয়াসসার আর সা'দী এই উদাসীনতাকে রাখেন বর্তমান দুনিয়ায়, সেই দিনে নয়। ইবন কাসীর সর্বনামটির ব্যাখ্যা দেন একটি শব্দে: আজ। যে বিষয়ে তাদের সতর্ক করা হয়েছে, আজ তারা সে ব্যাপারে উদাসীন, আর তা বিশ্বাস করে না, মানে সত্য বলে মানে না। মুয়াসসার বলে: আজ এই দুনিয়ায় তারা সতর্কবাণী থেকে গাফেল, তাই না ঈমান আনে, না নেক আমল করে। হাদীসটিও একই দিকে ইঙ্গিত করে। বুখারীর শব্দে উদাসীনরা হলো দুনিয়ার মানুষ, আর মুসলিমের বর্ণনায় আছে দুনিয়ার দিকে হাতের ইশারা।"
          },
          {
            "en": "At-Tabari spells out what they are heedless of: what Allah will do with them on the day they come out of their graves to Him, keeping them forever in Jahannam and giving their homes in Paradise to others. They do not believe in the Resurrection, the raising, and Allah's recompense for their evil deeds. As-Sa'di reads the clause as a circumstance: all this lies ahead of them, while in this world the matter does not even cross their hearts, or crosses them only in passing. Heedlessness has covered them, and a stupor has wrapped them; their worldly life has distracted them, and passing desires stand between them and faith.",
            "bn": "তারা কী নিয়ে উদাসীন, তাবারী তা খুলে বলেন। যেদিন তারা কবর থেকে বেরিয়ে আল্লাহর কাছে আসবে, সেদিন আল্লাহ তাদের সঙ্গে কী করবেন: তাদের চিরকালের জন্য জাহান্নামে রাখবেন, আর জান্নাতে তাদের ঘরবাড়ি দিয়ে দেবেন অন্যদের। কিয়ামত, পুনরুত্থান আর তাদের মন্দ আমলের প্রতিদান, এর কোনোটাই তারা বিশ্বাস করে না। সা'দী অংশটিকে পড়েন অবস্থা বোঝাতে: এসব তাদের সামনে অপেক্ষা করছে, অথচ দুনিয়ায় এ মহা বিষয়টা তাদের মনেই আসে না, আর এলেও আসে উদাসীনভাবে। গাফলতি তাদের ঢেকে ফেলেছে, এক ঘোর তাদের ঘিরে ধরেছে। দুনিয়া তাদের ভুলিয়ে রেখেছে, আর ক্ষণস্থায়ী কামনা-বাসনা তাদের আর ঈমানের মাঝে আড়াল হয়ে দাঁড়িয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown the Seat Not Taken",
          "bn": "না-পাওয়া আসনটি দেখানো"
        },
        "p": [
          {
            "en": "Al-Baghawi brings a narration that shows how the regret is fed. Al-Bukhari records it in his Sahih (6569) from Abu Hurayrah (RA): the Prophet ﷺ said, No one enters Paradise but is shown his seat in the Fire had he done evil, so that he grows more grateful; and no one enters the Fire but is shown his seat in Paradise had he done good, so that it becomes a regret for him. Al-Bukhari does not file it under this verse. It is a general narration that al-Baghawi sets here, and it meets Ibn Masʿud's saying about the two houses.",
            "bn": "আফসোস কীভাবে বাড়ে, বাগাভী এমন একটি বর্ণনা আনেন। বুখারী তাঁর সহীহ গ্রন্থে তা লিপিবদ্ধ করেছেন (৬৫৬৯) আবু হুরায়রা (রাঃ)-এর সূত্রে। নবী ﷺ বলেছেন: যে-ই জান্নাতে প্রবেশ করবে, তাকে দেখানো হবে জাহান্নামে তার সেই আসন, যা মন্দ কাজ করলে তার হতো, যাতে তার শোকর আরও বাড়ে। আর যে-ই জাহান্নামে প্রবেশ করবে, তাকে দেখানো হবে জান্নাতে তার সেই আসন, যা ভালো কাজ করলে তার হতো, যাতে তা তার জন্য আফসোস হয়ে থাকে। বুখারী এটি এই আয়াতের অধীনে আনেননি। এটি একটি সাধারণ বর্ণনা, বাগাভী একে এখানে রেখেছেন। দুই ঘরের ব্যাপারে ইবন মাসউদের কথার সঙ্গে এর মিল স্পষ্ট।"
          },
          {
            "en": "Two further reports reach this verse without support in what was fetched. Ma'arif al-Qur'an, quoting al-Mazhari, relays a narration through at-Tabarani and Abu Yaʿla on regret felt in Paradise, and al-Baghawi relays one through Ibn al-Mubarak on regret felt at death. Neither carries a grading in the texts read for this verse, so they are only mentioned, and nothing here rests on them. Al-Qurtubi, finally, draws a point of creed from the ram narration and these verses: the disbelievers remain in the Fire for good, which he sets against those who claimed that the divine anger comes to an end.",
            "bn": "আরও দুটি বর্ণনা এ আয়াতের সঙ্গে আসে, কিন্তু যা পড়া হয়েছে তাতে সেগুলোর কোনো সমর্থন মেলেনি। মাআরিফুল কুরআন মাযহারীর বরাতে তাবারানী আর আবু ইয়া'লার সূত্রে জান্নাতে আফসোস নিয়ে একটি বর্ণনা আনে। বাগাভী ইবনুল মুবারকের সূত্রে মৃত্যুর সময়ের আফসোস নিয়ে আরেকটি বর্ণনা আনেন। এ আয়াতের জন্য যে লেখাগুলো পড়া হয়েছে, তাতে এ দুটির কোনো মান নির্ধারণ নেই। তাই এখানে শুধু এগুলোর উল্লেখ থাকল, এগুলোর উপর কিছুই দাঁড় করানো হয়নি। সবশেষে কুরতুবী ভেড়ার বর্ণনা আর এ আয়াতগুলো থেকে আকীদার একটি কথা বের করেন: কাফিররা চিরকাল জাহান্নামে থাকবে। যারা দাবি করেছিল যে আল্লাহর ক্রোধ একসময় শেষ হয়ে যায়, তিনি একে তাদের জবাব হিসেবে দাঁড় করান।"
          }
        ]
      },
      {
        "h": {
          "en": "What That Day Does Not License",
          "bn": "সেই দিন যা বৈধ করে না"
        },
        "p": [
          {
            "en": "The verse describes the people it describes: in at-Tabari's reading, the associators who denied the Resurrection, and in Ibn Kathir's, everyone who is warned. It describes what the text describes, and it licenses nothing against any living person or community. No reader is told who will regret on that Day, and the warning is to be passed on as the Prophet ﷺ was told to pass it on, as a warning given in time, not a verdict already pronounced. The only place a reader can apply it with certainty is his own heedlessness.",
            "bn": "আয়াতটি যাদের কথা বলে, বর্ণনা শুধু তাদেরই। তাবারীর পাঠে তারা সেই মুশরিকরা, যারা কিয়ামতকে অস্বীকার করত। ইবন কাসীরের পাঠে তারা সবাই, যাদের সতর্ক করা হয়েছে। এর শব্দে যা আছে, আয়াত সেটুকুই বর্ণনা করে, আর কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। সেদিন কে আফসোস করবে, তা কোনো পাঠককে জানানো হয়নি। সতর্কবাণীটা পৌঁছে দিতে হবে সেভাবেই, যেভাবে নবী ﷺ-কে পৌঁছে দিতে বলা হয়েছিল: সময় থাকতে দেওয়া এক সাবধানবাণী হিসেবে, আগেই ঘোষিত রায় হিসেবে নয়। নিশ্চিতভাবে এ আয়াত খাটানো যায় কেবল এক জায়গায়: পাঠকের নিজের উদাসীনতার উপর।"
          },
          {
            "en": "As-Sa'di reads 19:39 and 19:40 together. What regret, he asks, is greater than losing Allah's pleasure and His Garden and earning His anger and the Fire, with no way to go back and begin the work again? Then 19:40: the world and all in it will leave its people, and they will leave it; Allah will inherit the earth and whoever is on it, and return them to Himself to repay them for what they did. He closes: whoever has done good, let him praise Allah, and whoever finds otherwise, let him blame no one but himself.",
            "bn": "সা'দী ১৯:৩৯ আর ১৯:৪০ আয়াত একসঙ্গে পড়েন। তিনি প্রশ্ন রাখেন: আল্লাহর সন্তুষ্টি আর তাঁর জান্নাত হারানো, তাঁর ক্রোধ আর জাহান্নামের যোগ্য হয়ে যাওয়া, অথচ ফিরে গিয়ে আবার আমল শুরু করার কোনো পথ নেই, এর চেয়ে বড় আফসোস আর কী হতে পারে? তারপর ১৯:৪০ আয়াত। দুনিয়া আর তার সবকিছু একদিন তার মানুষদের ছেড়ে চলে যাবে, মানুষও দুনিয়া ছেড়ে চলে যাবে। পৃথিবী আর তার উপর যারা আছে, সবকিছুর উত্তরাধিকারী হবেন আল্লাহ। তিনি সবাইকে নিজের কাছে ফিরিয়ে নেবেন, আর যার যা আমল, তার প্রতিদান দেবেন। শেষে তিনি বলেন: যে ভালো কাজ করেছে, সে যেন আল্লাহর প্রশংসা করে; আর যে অন্য কিছু পেল, সে যেন নিজেকে ছাড়া আর কাউকে দোষ না দেয়।"
          }
        ]
      }
    ]
  },
  "19:42": {
    "sections": [
      {
        "h": {
          "en": "A Question Before Any Claim",
          "bn": "দাবির আগে একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Idh qala li-abihi ya abati lima ta'budu ma la yasma'u wa la yubsiru wa la yughni 'anka shay'a: when he said to his father, O my father, why do you worship what does not hear and does not see and does not avail you at all? The verse before, 19:41, opens the account by telling the Prophet ﷺ to mention Ibrahim (AS) in the Book, a man of truth and a prophet. At-Tabari joins the two: idh qala means, remember him at the time when he said to his father.",
            "bn": "ইয কালা লি-আবীহি ইয়া আবাতি লিমা তা'বুদু মা লা ইয়াসমা'উ ওয়া লা ইউবসিরু ওয়া লা ইউগনী 'আনকা শাই'আ: যখন তিনি তাঁর পিতাকে বললেন, হে আমার পিতা, আপনি কেন এমন কিছুর ইবাদত করেন, যা শোনে না, দেখে না, আর আপনার কোনো কাজেই আসে না? আগের আয়াত, ১৯:৪১, কাহিনির শুরু। সেখানে নবী ﷺ-কে বলা হয়েছে কিতাবে ইবরাহীম (আঃ)-এর কথা স্মরণ করতে, যিনি ছিলেন সত্যনিষ্ঠ ও নবী। তাবারী দুই আয়াতকে জুড়ে দেন। তাঁর ব্যাখ্যায় ইয কালা মানে: তাঁকে স্মরণ করুন সেই সময়ে, যখন তিনি পিতাকে বলেছিলেন।"
          },
          {
            "en": "So the first scene the Qur'an recalls of this man of truth is not a sermon or a miracle but a question put to his own father. Ibn Kathir, in the abridged English on 19:41 to 19:45, gives the setting of the recital: the Prophet ﷺ is told to recite this to the idol worshippers among his people, who were Ibrahim's descendants and claimed to follow his religion, and to tell them how he forbade his father from worshipping idols. In his Arabic, Ibn Kathir introduces our verse the same way: how he forbade him the worship of idols.",
            "bn": "অর্থাৎ এই সত্যনিষ্ঠ মানুষটির যে দৃশ্য কুরআন প্রথম মনে করিয়ে দেয়, তা কোনো ভাষণ নয়, কোনো মু'জিযাও নয়। তা নিজের পিতার কাছে রাখা একটি প্রশ্ন। ইবন কাসীর, ১৯:৪১ থেকে ১৯:৪৫ আয়াতের সংক্ষিপ্ত ইংরেজি তাফসীরে, তিলাওয়াতের প্রেক্ষাপট বলে দেন। নবী ﷺ-কে বলা হচ্ছে, তাঁর কওমের যারা মূর্তিপূজা করে, তাদের এ কাহিনি শোনাতে। তারা ইবরাহীমের বংশধর, আর দাবি করে তারা তাঁরই দীনের অনুসারী। তাদের জানাতে হবে, তিনি কীভাবে পিতাকে মূর্তিপূজা থেকে নিষেধ করেছিলেন। আরবী তাফসীরেও ইবন কাসীর আমাদের আয়াতটি এভাবেই শুরু করেন: তিনি কীভাবে পিতাকে মূর্তির ইবাদত থেকে নিষেধ করলেন।"
          },
          {
            "en": "Yet the forbidding arrives as a why, not as a command. Nothing in the sentence tells the father what he is; everything in it asks him to look at what he serves. The call ya abati, which opens this and each of the three sentences after it, is discussed in the article on 19:43 and 19:44, together with what the grammarians said about its final letter. This article stays with the question itself: what it asks, the three things it denies, and the answer it leaves for the listener to reach on his own.",
            "bn": "তবু নিষেধটা এসেছে প্রশ্নের আকারে, হুকুমের আকারে নয়। বাক্যের কোথাও পিতাকে বলা হয়নি তিনি কী। পুরো বাক্যটা তাঁকে বলে, আপনি যার সেবা করছেন, সেদিকে একবার তাকান। ইয়া আবাতি ডাকটি এই বাক্যের শুরুতে আছে, পরের তিন বাক্যের শুরুতেও আছে। ডাকটি নিয়ে, আর তার শেষ বর্ণ নিয়ে ব্যাকরণবিদদের কথা নিয়ে আলোচনা আছে ১৯:৪৩ ও ১৯:৪৪ আয়াতের প্রবন্ধে। এ প্রবন্ধ থাকবে প্রশ্নটার সঙ্গেই: প্রশ্নটা কী জানতে চায়, কোন তিনটি জিনিস সে অস্বীকার করে, আর কোন উত্তর সে শ্রোতার জন্য রেখে দেয়, যাতে শ্রোতা নিজেই সেখানে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "For What, and to What End",
          "bn": "কিসের জন্য, কী লাভে"
        },
        "p": [
          {
            "en": "Lima ta'budu: why do you worship, or more literally, for what do you worship. Al-Qurtubi glosses it as li-ayyi shay'in ta'budu, for what thing do you worship, and adds a short clause to say what the verse means by the thing that does not hear: he means the idols. The Muyassar uses the same words, for what thing, names the father Azar, as 6:74 does, and specifies the object: why do you worship, of the idols, what does not hear or see, and wards nothing off from you, besides Allah?",
            "bn": "লিমা তা'বুদু: আপনি কেন ইবাদত করেন, শব্দে শব্দে বললে, কিসের জন্য ইবাদত করেন। কুরতুবী এর ব্যাখ্যা দেন লি-আইয়ি শাই'ইন তা'বুদু, অর্থাৎ কোন জিনিসের জন্য আপনি ইবাদত করেন। সঙ্গে ছোট্ট একটি কথা জুড়ে দেন: যা শোনে না, তা বলতে আয়াত মূর্তিগুলোকেই বোঝাচ্ছে। মুয়াসসারও একই শব্দ ব্যবহার করে, কোন জিনিসের জন্য। পিতার নাম বলে আযর, যেমন ৬:৭৪ আয়াতে আছে, আর ইবাদতের বস্তুটাও স্পষ্ট করে: আপনি কেন মূর্তিগুলোর মধ্যে এমন কিছুর ইবাদত করেন, যা শোনে না, দেখে না, আর আল্লাহকে বাদ দিয়ে আপনার উপর থেকে কিছুই সরাতে পারে না?"
          },
          {
            "en": "At-Tabari words it from the other side: ma tasna'u bi-'ibadati l-wathani lladhi la yasma', what do you do with the worship of an idol that does not hear? What do you make of it, what do you get from it? The two glosses agree on the sense and lean differently. One asks for a reason, the other for a return. Neither is a request for information. Each is a question only the father can answer, and each, honestly answered, comes back empty: no reason can be found, and nothing has been gained.",
            "bn": "তাবারী কথাটা বলেন অন্য দিক থেকে: মা তাসনা'উ বি-'ইবাদাতিল ওয়াসানিল্লাযী লা ইয়াসমা', যে মূর্তি শোনে না, তার ইবাদত দিয়ে আপনি কী করবেন? তা থেকে কী পান, কী আদায় হয়? দুই ব্যাখ্যার অর্থ এক, ঝোঁক আলাদা। একটি কারণ জানতে চায়, অন্যটি প্রাপ্তির হিসাব। কোনোটাই তথ্য চাওয়ার প্রশ্ন নয়। দুটোর উত্তরই দিতে হবে পিতাকে নিজে। আর সৎভাবে উত্তর দিলে দুটোই ফিরে আসে খালি হাতে। কোনো কারণ খুঁজে পাওয়া যায় না, কোনো লাভও হাতে আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Denials in a Row",
          "bn": "পরপর তিনটি না"
        },
        "p": [
          {
            "en": "Ma la yasma'u wa la yubsiru wa la yughni 'anka shay'a: what does not hear, and does not see, and does not avail you anything. Each denial has its own la. The verse never names the idol or says what it is made of; it identifies it only by what it lacks. Al-Baghawi supplies the missing objects: it does not hear a voice, and it does not see anything. He also says who was asking whom: Ibrahim (AS) to his father Azar, and the father was worshipping idols.",
            "bn": "মা লা ইয়াসমা'উ ওয়া লা ইউবসিরু ওয়া লা ইউগনী 'আনকা শাই'আ: যা শোনে না, দেখে না, আর আপনার কোনো কাজে আসে না। প্রতিটি অস্বীকারের আগে আলাদা করে লা বসেছে। আয়াত মূর্তির নাম বলে না, কী দিয়ে তৈরি তাও বলে না। তাকে চেনায় শুধু তার অভাব দিয়ে। কী শোনে না আর কী দেখে না, বাগাভী তা পূরণ করে দেন: কোনো আওয়াজ শোনে না, কিছুই দেখে না। কে কাকে প্রশ্ন করছেন, তাও তিনি বলেন: ইবরাহীম (আঃ) তাঁর পিতা আযরকে, আর পিতা তখন মূর্তির ইবাদত করতেন।"
          },
          {
            "en": "Read in order, the three denials follow the path of anyone who worships. He calls, and wants to be heard. He is in need, and wants to be seen. He is in danger, and wants it lifted. The idol fails at the first step, so the second and third never come. The first two denials are about what the thing is, a pair of senses it does not have. The third is about what it does for the worshipper, and that is where the verse turns from the idol to the father: 'anka, from you.",
            "bn": "ক্রম ধরে পড়লে তিনটি না যেকোনো ইবাদতকারীর পথ অনুসরণ করে। মানুষ ডাকে, চায় কেউ শুনুক। অভাবে পড়ে, চায় কেউ দেখুক। বিপদে পড়ে, চায় কেউ তা সরিয়ে দিক। মূর্তি প্রথম ধাপেই ব্যর্থ, তাই দ্বিতীয় আর তৃতীয় ধাপ আর আসেই না। প্রথম দুটি না জিনিসটার নিজের সম্পর্কে: দুটি ইন্দ্রিয়, যা তার নেই। তৃতীয়টি ইবাদতকারীর জন্য সে কী করে, সে সম্পর্কে। এখানেই আয়াত মূর্তি থেকে মুখ ফেরায় পিতার দিকে: 'আনকা, আপনার থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Shield Nor Enough",
          "bn": "না ঢাল, না যথেষ্ট"
        },
        "p": [
          {
            "en": "Wa la yughni 'anka shay'a. At-Tabari glosses it: it does not ward off from you the harm of anything. Then he says what the idol really is: only a fashioned image, which neither harms nor benefits. Ibn Kathir, in his Arabic, gives the same pair in a single line: it does not benefit you, and it does not ward harm off from you. The abridged English renders his words as: these idols will not benefit you, nor can they protect you from any harm.",
            "bn": "ওয়া লা ইউগনী 'আনকা শাই'আ। তাবারীর ব্যাখ্যা: কোনো কিছুর ক্ষতিই সে আপনার উপর থেকে সরাতে পারে না। তারপর তিনি বলে দেন মূর্তিটা আসলে কী: গড়ে তোলা একটা ছবি মাত্র, যা না ক্ষতি করতে পারে, না উপকার। ইবন কাসীর আরবী তাফসীরে এক লাইনেই একই জোড়া কথা বলেন: সে আপনার কোনো উপকার করে না, আপনার উপর থেকে কোনো ক্ষতিও ঠেকায় না। সংক্ষিপ্ত ইংরেজি সংস্করণে তাঁর কথা এভাবে এসেছে: এই মূর্তিগুলো আপনার কোনো উপকারে আসবে না, কোনো ক্ষতি থেকে আপনাকে রক্ষাও করতে পারবে না।"
          },
          {
            "en": "Al-Baghawi gives another face of the same word: la yughni 'anka, that is, la yakfika, it does not suffice you. The Muyassar's version, quoted above, keeps to protection: it wards nothing off from you. The glosses do not disagree. Between them they show two things a worshipper asks of what he worships, that it keep harm away and that it be enough for him, and the idol is denied both. The final shay'a, anything, closes the sentence on an open, indefinite word: not even the smallest thing.",
            "bn": "বাগাভী একই শব্দের আরেকটি দিক দেখান: লা ইউগনী 'আনকা, মানে লা ইয়াকফীকা, সে আপনার জন্য যথেষ্ট নয়। মুয়াসসারের যে ভাষ্য আগে উদ্ধৃত হয়েছে, তা থাকে রক্ষার দিকেই: আপনার উপর থেকে কিছুই সরাতে পারে না। ব্যাখ্যাগুলোর মধ্যে কোনো মতভেদ নেই। একসঙ্গে পড়লে বোঝা যায়, মানুষ যার ইবাদত করে তার কাছে দুটি জিনিস চায়: সে ক্ষতি ঠেকাবে, আর সে যথেষ্ট হবে। মূর্তির কাছে দুটোই নেই। বাক্যের শেষ শব্দ শাই'আ, কোনো কিছু। খোলা, অনির্দিষ্ট এই শব্দ দিয়ে বাক্যটা শেষ হয়: সবচেয়ে ছোট জিনিসটাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Answer Inside the Question",
          "bn": "প্রশ্নে লুকানো জবাব"
        },
        "p": [
          {
            "en": "At-Tabari does not stop at the denials. Having called the idol a fashioned image, he restates the question, so what do you make of worshipping a thing of this description?, and then turns it inside out. Worship Him who, when you call Him, hears your call; who, when you are hemmed in, sees you and comes to your help; and who, when harm comes down on you, wards it off from you. The son's question had carried this answer all along without saying it.",
            "bn": "তাবারী অস্বীকারগুলোতেই থেমে যান না। মূর্তিকে গড়া ছবি বলার পর তিনি প্রশ্নটা আবার তোলেন: যার এই অবস্থা, তার ইবাদত দিয়ে আপনি কী করবেন? তারপর প্রশ্নটা উল্টে দেন। ইবাদত করুন তাঁর, যাঁকে ডাকলে তিনি আপনার ডাক শোনেন। চারদিক থেকে বিপদ ঘিরে ধরলে যিনি আপনাকে দেখেন আর সাহায্য করেন। আর ক্ষতি নেমে এলে যিনি তা আপনার উপর থেকে সরিয়ে দেন। ছেলের প্রশ্ন মুখে না বলেও এই উত্তরটা শুরু থেকেই বয়ে বেড়াচ্ছিল।"
          },
          {
            "en": "Set beside the verse, at-Tabari's three clauses answer its three denials one by one. Does not hear becomes hears your call. Does not see becomes sees you when you are hemmed in, and helps. Does not avail you becomes wards off the harm that lands on you. The verse speaks only in negatives; his paraphrase writes out the positive each one implies. The father is never told in so many words whom to worship instead. He is shown three empty places, and each has only one possible occupant.",
            "bn": "আয়াতের পাশে রাখলে দেখা যায়, তাবারীর তিনটি বাক্য আয়াতের তিনটি না-এর জবাব দেয়, একটার পর একটা। শোনে না, হয়ে যায় আপনার ডাক শোনেন। দেখে না, হয়ে যায় বিপদে ঘেরা অবস্থায় আপনাকে দেখেন, সাহায্য করেন। কাজে আসে না, হয়ে যায় নেমে আসা ক্ষতি সরিয়ে দেন। আয়াত কথা বলে শুধু না দিয়ে। তাবারীর ব্যাখ্যা প্রতিটি না-এর ভেতরের হ্যাঁ খুলে লেখে। পিতাকে সরাসরি বলা হয় না, তাহলে কার ইবাদত করবেন। তাঁকে দেখানো হয় তিনটি খালি জায়গা, আর প্রতিটি পূরণ করার মতো আছেন কেবল একজন।"
          },
          {
            "en": "Ibrahim (AS) fills those places himself elsewhere in the Qur'an. In 14:39 he praises Allah for the sons given him in old age and says: indeed my Lord is the Hearer of supplication, sami'u d-du'a, the very hearing the idol lacks. And when Allah sends Musa and Harun to Pharaoh, He tells them in 20:46: fear not, I am with you both; I hear and I see, asma'u wa ara. The two senses the son denies to the idol are the two Allah affirms of Himself to frightened servants.",
            "bn": "ইবরাহীম (আঃ) নিজেই কুরআনের অন্য জায়গায় সেই খালি জায়গাগুলো পূরণ করেছেন। ১৪:৩৯ আয়াতে বৃদ্ধ বয়সে পাওয়া সন্তানদের জন্য তিনি আল্লাহর প্রশংসা করেন আর বলেন: নিশ্চয়ই আমার রব দোয়া শোনেন, সামী'উদ দু'আ। মূর্তির যে শোনা নেই, ঠিক সেটাই। আবার মূসা ও হারুন (আঃ)-কে ফিরআউনের কাছে পাঠানোর সময় আল্লাহ ২০:৪৬ আয়াতে বলেন: ভয় পেয়ো না, আমি তোমাদের সঙ্গে আছি, আমি শুনি ও দেখি, আসমা'উ ওয়া আরা। ছেলে মূর্তির যে দুটি ইন্দ্রিয় অস্বীকার করেন, আল্লাহ ভীত বান্দাদের সামনে ঠিক সেই দুটিই নিজের বলে ঘোষণা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Lacking in Itself and Its Acts",
          "bn": "সত্তায় অপূর্ণ, কাজেও অপূর্ণ"
        },
        "p": [
          {
            "en": "As-Sa'di builds the same argument as a proof. Why do you worship idols, he paraphrases, deficient in themselves and in their acts? They do not hear, they do not see, and they own for the one who worships them neither benefit nor harm. Indeed, he adds, they own nothing of benefit even for themselves, and are able to ward nothing off. The idol cannot help its worshipper because it cannot help itself, and the son's question only asks the father to notice this.",
            "bn": "সা'দী একই কথাকে দাঁড় করান দলিল হিসেবে। তাঁর ব্যাখ্যায় প্রশ্নটা এমন: আপনি কেন এমন মূর্তির ইবাদত করেন, যা নিজের সত্তায় অপূর্ণ, কাজেও অপূর্ণ? সেগুলো শোনে না, দেখে না, যে তাদের ইবাদত করে তার কোনো উপকার বা ক্ষতির মালিক নয়। বরং, তিনি যোগ করেন, নিজেদের জন্যও তারা কোনো উপকারের মালিক নয়, কোনো কিছু ঠেকানোর ক্ষমতাও তাদের নেই। যে নিজেকে সাহায্য করতে পারে না, সে ইবাদতকারীকে কী সাহায্য করবে? ছেলের প্রশ্ন পিতাকে শুধু এটুকু খেয়াল করতে বলে।"
          },
          {
            "en": "Then as-Sa'di names what kind of argument it is: a clear proof that worshipping what is deficient in itself and its acts is ugly by reason and by law, 'aqlan wa shar'an. The first step needs no revelation. Anyone can check whether a carved figure hears. Ma'arif al-Qur'an, on 19:42 to 19:46, reads the opening sentence the same way: guided by prophetic wisdom, he only drew his father's attention to the helplessness of his idols, so that he might himself realise the fallacy of his beliefs.",
            "bn": "তারপর সা'দী বলে দেন এটা কোন ধরনের যুক্তি: এক স্পষ্ট দলিল যে, সত্তায় ও কাজে অপূর্ণ কিছুর ইবাদত বিবেকের দিক থেকেও মন্দ, শরীয়তের দিক থেকেও মন্দ, 'আকলান ওয়া শার'আন। প্রথম ধাপের জন্য ওহীর দরকার পড়ে না। খোদাই করা একটা মূর্তি শোনে কি না, যে কেউ যাচাই করতে পারে। মাআরিফুল কুরআন ১৯:৪২ থেকে ১৯:৪৬ আয়াতের আলোচনায় প্রথম বাক্যটা এভাবেই পড়ে। নবুয়তের প্রজ্ঞায় তিনি শুধু পিতার দৃষ্টি মূর্তিগুলোর অসহায়ত্বের দিকে টেনেছিলেন, যাতে পিতা নিজেই নিজের বিশ্বাসের ভুল ধরতে পারেন।"
          },
          {
            "en": "The proof has a second half, and as-Sa'di draws it out by what the verse hints and points to. If worship is not owed to the deficient, it is owed to Him who has perfection, from whom alone the servants receive any blessing, and who alone wards off any calamity from them, and He is Allah the Exalted. The verse argues from absence to presence. By describing carefully what the idol is not, it outlines Him whom it never names.",
            "bn": "দলিলের দ্বিতীয় অর্ধেকও আছে, আর সা'দী তা বের করেন আয়াতের ইঙ্গিত ও ইশারা থেকে। অপূর্ণ কিছু যদি ইবাদতের যোগ্য না হয়, তবে ইবাদতের যোগ্য তিনিই, যাঁর আছে পূর্ণতা। বান্দারা যা কিছু নিয়ামত পায়, পায় কেবল তাঁর কাছ থেকে। কোনো বিপদ তাদের উপর থেকে সরান কেবল তিনিই। তিনি আল্লাহ তা'আলা। আয়াতের যুক্তি চলে না-থাকা থেকে থাকার দিকে। মূর্তি কী নয়, তা যত্ন করে বলে দিয়ে আয়াত তাঁর ছবি এঁকে দেয়, যাঁর নাম সে একবারও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Test, Many Settings",
          "bn": "একই পরীক্ষা, ভিন্ন ভিন্ন জায়গায়"
        },
        "p": [
          {
            "en": "The same test returns whenever Ibrahim (AS) faces idols in the Qur'an, so this verse is no one-off retort. To his people, in 26:72 and 26:73: do they hear you when you call, or do they benefit you, or harm? In 21:66: do you then worship, instead of Allah, what does not benefit you at all, or harm you? In 37:95: do you worship what you yourselves carve? That last echoes at-Tabari's word for the idol, a fashioned image, and 6:74 puts a plain question to the father: do you take idols as gods?",
            "bn": "কুরআনে যেখানেই ইবরাহীম (আঃ) মূর্তির মুখোমুখি, সেখানেই এই পরীক্ষা ফিরে আসে। তাই এ আয়াত হঠাৎ বলে ফেলা কোনো জবাব নয়। কওমকে তিনি বলেন, ২৬:৭২ ও ২৬:৭৩ আয়াতে: তোমরা যখন ডাকো, তারা কি তোমাদের কথা শোনে? নাকি তোমাদের উপকার বা ক্ষতি করে? ২১:৬৬ আয়াতে: তবে কি তোমরা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করো, যা তোমাদের কোনো উপকারও করে না, ক্ষতিও না? ৩৭:৯৫ আয়াতে: তোমরা কি তারই ইবাদত করো, যা নিজেরা খোদাই করো? এখানে তাবারীর সেই কথার প্রতিধ্বনি, গড়া ছবি। আর ৬:৭৪ আয়াতে পিতার কাছে সোজা প্রশ্ন: আপনি কি মূর্তিগুলোকে উপাস্য বানিয়ে নিচ্ছেন?"
          },
          {
            "en": "In 26:78 to 26:80 Ibrahim (AS) gives the other half in his own voice, much as at-Tabari wrote it out: the One who created me and guides me, who feeds me and gives me drink, and who heals me when I am ill. And 7:195 asks the same of idols in general, running through the faculties one by one: do they have eyes to see with, or ears to hear with? Across the passages the test keeps its two halves: what the idol cannot do, and what the Lord does.",
            "bn": "২৬:৭৮ থেকে ২৬:৮০ আয়াতে ইবরাহীম (আঃ) নিজের মুখে বাকি অর্ধেকটা বলেন, অনেকটা তাবারী যেভাবে খুলে লিখেছেন। তিনিই আমাকে সৃষ্টি করেছেন, তিনিই পথ দেখান। তিনিই আমাকে খাওয়ান, পান করান। আর অসুস্থ হলে তিনিই আমাকে সুস্থ করেন। ৭:১৯৫ আয়াত সাধারণভাবে সব মূর্তির ব্যাপারে একই প্রশ্ন তোলে, একটার পর একটা ক্ষমতার কথা ধরে: তাদের কি দেখার চোখ আছে, নাকি শোনার কান? সব জায়গায় পরীক্ষার দুই অংশ থেকে যায়। মূর্তি কী পারে না, আর রব কী করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Exposing the Idol, Sparing the Man",
          "bn": "দোষ মূর্তির, মানুষটা রেহাই পায়"
        },
        "p": [
          {
            "en": "As-Sa'di says Ibrahim (AS) put the question muhajjinan lahu 'ibadata l-awthan, showing his father how ugly the worship of idols is. The ugliness falls on the worship, not on the worshipper. Every predicate in the verse lands on the idol: it does not hear, does not see, does not avail. Of the father the verse says only that he worships, and asks him why. This article keeps the same line, describing the idols as the verse does; Ma'arif's remark on the tone of the whole address is taken up under 19:43 and 19:44.",
            "bn": "সা'দী বলেন, ইবরাহীম (আঃ) প্রশ্নটা করেছিলেন মুহাজ্জিনান লাহু 'ইবাদাতাল আওসান, অর্থাৎ পিতাকে মূর্তিপূজার কদর্যতা দেখিয়ে দিতে। কদর্যতা গিয়ে পড়ে ইবাদতের উপর, ইবাদতকারীর উপর নয়। আয়াতের প্রতিটি বিধেয় মূর্তিকে ঘিরে: শোনে না, দেখে না, কাজে আসে না। পিতার সম্পর্কে আয়াত শুধু এটুকু বলে যে তিনি ইবাদত করেন, আর জানতে চায় কেন। এ প্রবন্ধও সেই রেখায় থাকে, মূর্তির বর্ণনা দেয় যেভাবে আয়াত দেয়। পুরো সম্বোধনের সুর নিয়ে মাআরিফের মন্তব্যের আলোচনা আছে ১৯:৪৩ ও ১৯:৪৪ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "What came of the question is told in the verses after it: the knowledge claimed in 19:43, the warnings of 19:44 and 19:45, the father's threat in 19:46, and the son's answer of peace in 19:47. Each has its own place, and this article only points to them. No commentator fetched on 19:42 attaches a hadith or an occasion of revelation to the verse, and none is cited here. The verse is carried by its own argument, and by the setting 19:41 gives it.",
            "bn": "প্রশ্নের পর কী হলো, তা আছে পরের আয়াতগুলোতে। ১৯:৪৩ আয়াতে জ্ঞানের দাবি, ১৯:৪৪ ও ১৯:৪৫ আয়াতে সতর্কবাণী, ১৯:৪৬ আয়াতে পিতার হুমকি, আর ১৯:৪৭ আয়াতে ছেলের সালামের জবাব। প্রতিটির নিজস্ব জায়গা আছে, এ প্রবন্ধ শুধু সেদিকে ইশারা করে। ১৯:৪২ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়ে না, তাই এখানে কোনোটি উদ্ধৃত হয়নি। আয়াত দাঁড়িয়ে আছে নিজের যুক্তির উপর, আর ১৯:৪১ আয়াত তাকে যে প্রেক্ষাপট দিয়েছে তার উপর।"
          },
          {
            "en": "This needs saying plainly. The verse describes one father who worshipped idols, in one story, and a question put to him by a son who was a prophet. It describes what it describes and licenses nothing against any living person or community: no mockery of anyone's worship, and no contempt for any parent. The question it leaves the reader runs inward instead. What do I lean on that cannot hear me, cannot see me, and will not avail me at all, and whom do I call when it counts?",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি কাহিনির ভেতরে মূর্তিপূজারী একজন পিতার কথা বলে, আর তাঁর সন্তান, যিনি নবী, তাঁর রাখা একটি প্রশ্নের কথা। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি সে দেয় না। কারও উপাসনা নিয়ে ঠাট্টার অনুমতি নেই, কোনো মা-বাবাকে তুচ্ছ করার অনুমতিও নেই। পাঠকের জন্য প্রশ্নটা বরং ভেতরের দিকে ঘোরে। আমি কিসের উপর ভর দিয়ে আছি, যা আমার কথা শোনে না, আমাকে দেখে না, কোনো কাজেই আসবে না? আর আসল সময়ে আমি ডাকি কাকে?"
          }
        ]
      }
    ]
  },
  "19:43-44": {
    "sections": [
      {
        "h": {
          "en": "Every Sentence Opens With Father",
          "bn": "প্রতিটি বাক্যের শুরুতে বাবা"
        },
        "p": [
          {
            "en": "The account opens in 19:41, which calls Ibrahim (AS) a man of truth and a prophet, and 19:42 gives his first question: why worship what neither hears nor sees? Our two verses carry his second and third sentences, and each opens the same way: ya abati, O my father. Ibn Kathir, in the abridged English on 19:41 to 19:45, reads the passage as said to the Prophet ﷺ: recite this to your people who worship idols, who are Ibrahim's descendants and claim to follow his religion.",
            "bn": "কাহিনির শুরু ১৯:৪১ আয়াতে, যেখানে ইবরাহীম (আঃ)-কে বলা হয়েছে সত্যনিষ্ঠ ও নবী। ১৯:৪২ আয়াতে তাঁর প্রথম প্রশ্ন: যা শোনে না, দেখে না, তার ইবাদত কেন করেন? আমাদের দুই আয়াতে আছে তাঁর দ্বিতীয় ও তৃতীয় কথা, আর দুটিই শুরু হয় একইভাবে: ইয়া আবাতি, হে আমার পিতা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৯:৪১ থেকে ১৯:৪৫ পর্যন্ত অংশটিকে পড়ে নবী ﷺ-এর প্রতি নির্দেশ হিসেবে। আপনার মূর্তিপূজারি কওমকে এ কথা শোনান। তারা ইবরাহীমেরই বংশধর, আর তাঁর দ্বীন মানার দাবিও করে।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 19:42 to 19:46, says that in Arabic ya abati conveys deep respect and intense love for one's father, and that Ibrahim (AS) placed it at the beginning of each sentence of the address. He found his father in unbelief and calling others to it, the very thing he was sent to end, and he still felt a son's love and respect. Ma'arif's point is how he held the two together: not one word to wound, no 'infidel' or 'sinner', only his father's attention drawn to the helplessness of the idols.",
            "bn": "মাআরিফুল কুরআন ১৯:৪২ থেকে ১৯:৪৬ আয়াতের আলোচনায় বলে, আরবিতে ইয়া আবাতি শব্দে বাবার প্রতি গভীর শ্রদ্ধা আর তীব্র ভালোবাসা ফুটে ওঠে। ইবরাহীম (আঃ) প্রতিটি বাক্যের শুরুতেই এ ডাক রেখেছেন। তিনি দেখছিলেন, বাবা কুফরে ডুবে আছেন, অন্যদেরও সেদিকে ডাকছেন। অথচ ঠিক এটা মুছে দিতেই তাঁকে পাঠানো হয়েছে। আবার মনের ভেতরে ছেলের ভালোবাসা আর সম্মানও আছে। মাআরিফের মতে লক্ষ করার বিষয় হলো, দুটিকে তিনি একসঙ্গে ধরে রেখেছেন। একটিও আঘাত দেওয়া শব্দ নেই, কাফির বা গুনাহগার বলে ডাকা নেই। শুধু বাবার চোখ টেনে নিয়েছেন মূর্তিগুলোর অসহায়ত্বের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ta Where My Stood",
          "bn": "‘আমার’-এর জায়গায় একটি তা"
        },
        "p": [
          {
            "en": "The form is unusual. Elsewhere the Qur'an says li-abihi, to his father, and the plain vocative would be ya abi, O my father; here it is ya abati, with a ta'. At-Tabari, on 19:42, where the call first occurs in this passage, reports that grammarians differed over the letter. Some Basran grammarians held it was an added ha', said ya abah in pause, made binding because ab has only two letters. Some Kufan grammarians held it began as a pausal ha' that grew so common it was treated like the feminine ending, and whoever means my must say it with ta'.",
            "bn": "রূপটা একটু ব্যতিক্রমী। অন্য জায়গায় কুরআন বলে লি-আবীহি, তার পিতাকে, আর সাধারণ সম্বোধন হতো ইয়া আবী, হে আমার পিতা। এখানে আছে ইয়া আবাতি, শেষে একটি তা। এ অংশে ডাকটা প্রথম এসেছে ১৯:৪২ আয়াতে। সেখানে তাবারী জানান, এ অক্ষর নিয়ে ব্যাকরণবিদদের মতভেদ আছে। বসরার কিছু ব্যাকরণবিদ বলেন, এটি বাড়তি একটি হা, থামলে বলা হয় ইয়া আবাহ। শব্দ আব মাত্র দুই অক্ষরের বলে হা-টি স্থায়ী হয়ে গেছে। কুফার কিছু ব্যাকরণবিদ বলেন, শুরুতে এটি ছিল থামার হা। মুখে মুখে এত চলেছে যে স্ত্রীলিঙ্গের চিহ্নের মতো ধরা হয়। আর যে ‘আমার’ বোঝাতে চায়, তাকে তা দিয়েই বলতে হয়।"
          },
          {
            "en": "Al-Qurtubi, on 19:42, refers back to his discussion at 12:4, where Yusuf (AS) uses the same call to his father. There he gives the Basran view that the ta' is the feminine marker, brought onto ab in the vocative only, in place of the ya' of my; an-Nahhas reports that for Sibawayh the ta' replaces that ya', and so no one says ya abatiya, since the two are never combined. Al-Farra' held that the vowel still points to an intended ya'; Abu Ishaq called that a mistake. Neither commentator says that the ta' itself adds tenderness.",
            "bn": "কুরতুবী ১৯:৪২ আয়াতে এসে পাঠককে পাঠান ১২:৪ আয়াতের আলোচনায়, যেখানে ইউসুফ (আঃ) তাঁর পিতাকে একই ডাকে ডেকেছেন। সেখানে তিনি বসরার মত তুলে ধরেন। তাঁদের মতে তা হলো স্ত্রীলিঙ্গের চিহ্ন, শুধু সম্বোধনের সময় আব শব্দে বসে, ‘আমার’ বোঝানো ইয়া-এর বদলে। নাহহাস জানান, সিবাওয়াইহের মতেও তা ওই ইয়া-এর স্থান নিয়েছে। তাই কেউ ইয়া আবাতিয়া বলে না, দুটো একসঙ্গে বসে না। ফাররার মতে স্বরচিহ্নটি এখনো উহ্য ইয়া-এর দিকে ইশারা করে। আবু ইসহাক একে ভুল বলেছেন। তবে দুই মুফাসসিরের কেউই বলেননি যে তা অক্ষরটি নিজে আলাদা কোমলতা যোগ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Claimed Without Contempt",
          "bn": "জ্ঞানের দাবি, তাচ্ছিল্য ছাড়া"
        },
        "p": [
          {
            "en": "Ya abati, inni qad ja'ani mina l-'ilmi ma lam ya'tika: there has come to me of knowledge what has not come to you. Ibn Kathir voices what the sentence answers. Though I am from your loins, and you see me as lesser than you because I am your son, know that I have been shown knowledge from Allah that you do not know, and that has not reached you. As-Sa'di puts it more directly in the son's mouth: do not look down on me, saying, I am your son, and you have what I do not.",
            "bn": "ইয়া আবাতি, ইন্নী কাদ জাআনী মিনাল ইলমি মা লাম ইয়াতিক: আমার কাছে এমন জ্ঞান এসেছে, যা আপনার কাছে আসেনি। বাক্যটা কোন কথার জবাব, ইবন কাসীর তা খুলে বলেন। আমি আপনারই ঔরসের সন্তান, ছেলে বলে আপনি আমাকে নিজের চেয়ে ছোট ভাবেন। তবু জেনে রাখুন, আল্লাহর কাছ থেকে আমাকে এমন জ্ঞান জানানো হয়েছে, যা আপনি জানেন না, আপনার কাছে তা পৌঁছায়নি। সা'দী কথাটা আরও সরাসরি ছেলের মুখে বসান: আমাকে তুচ্ছ ভাববেন না, বলবেন না যে আমি আপনার ছেলে আর আপনার কাছে এমন কিছু আছে যা আমার কাছে নেই।"
          },
          {
            "en": "As-Sa'di then names the gentleness in the wording. Ibrahim (AS) did not say, father, I am learned and you are ignorant, or, you have no knowledge at all. He chose a form implying that both of them have knowledge, and that what reached him had not reached his father; so the father ought to follow the proof and yield to it. At-Tabari and the Muyassar make the giver explicit in their paraphrase: Allah has given me of knowledge what He has not given you. The claim rests on a gift received, not on the son's own standing.",
            "bn": "এরপর সা'দী শব্দচয়নের কোমলতাটা চিনিয়ে দেন। ইবরাহীম (আঃ) বলেননি, বাবা, আমি জ্ঞানী আর আপনি মূর্খ। বলেননি, আপনার কাছে কোনো জ্ঞানই নেই। তিনি এমন ভঙ্গি বেছেছেন, যাতে বোঝা যায় দুজনের কাছেই জ্ঞান আছে, শুধু তাঁর কাছে যা পৌঁছেছে তা বাবার কাছে পৌঁছায়নি। কাজেই বাবার উচিত দলিলের পেছনে চলা, দলিল মেনে নেওয়া। তাবারী আর মুয়াসসার নিজেদের ব্যাখ্যায় দাতার নামটা স্পষ্ট করে দেন: আল্লাহ আমাকে এমন জ্ঞান দিয়েছেন, যা আপনাকে দেননি। দাবির ভিত্তি তাই পাওয়া এক দান, ছেলের নিজের মর্যাদা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Level Road on Offer",
          "bn": "সোজা সমান পথের প্রস্তাব"
        },
        "p": [
          {
            "en": "What that knowledge was, the commentators fill in. Al-Qurtubi: certainty, and knowledge of Allah and of what comes after death, and that whoever worships other than Allah will be punished. Al-Baghawi: knowledge of Allah and recognition of Him. Ma'arif speaks of the prophetic knowledge granted to him by Allah. As-Sa'di says the knowledge clause is there for the sake of what follows it: fattabi'ni ahdika siratan sawiyya, so follow me, and I will guide you to an even path.",
            "bn": "সেই জ্ঞান কী ছিল, মুফাসসিরেরা তা বলে দেন। কুরতুবীর মতে, ইয়াকীন, আল্লাহর পরিচয়, মৃত্যুর পরে কী ঘটে তার জ্ঞান, আর এ জ্ঞান যে আল্লাহ ছাড়া অন্যের ইবাদত করে তার আযাব হবে। বাগাভীর মতে, আল্লাহর জ্ঞান ও তাঁকে চেনা। মাআরিফুল কুরআন বলে, আল্লাহর দেওয়া নবুওয়াতের জ্ঞান। সা'দী বলেন, জ্ঞানের কথাটা এসেছে পরের কথার জন্যই: ফাত্তাবি'নী আহদিকা সিরাতান সাওয়িয়্যা, কাজেই আমার অনুসরণ করুন, আমি আপনাকে সোজা পথ দেখাব।"
          },
          {
            "en": "At-Tabari glosses fattabi'ni as: accept my counsel. He reads ahdika as: I will show you the guidance of the level road, on which you will not go astray if you keep to it, and that is the religion of Allah, in which there is no crookedness. Ibn Kathir: a straight road that brings you to what is sought and saves you from what is feared. As-Sa'di: straight and balanced, which is worshipping Allah alone, with no partner, and obeying Him in every state. Al-Qurtubi: a straight religion in which there is salvation.",
            "bn": "তাবারী ফাত্তাবি'নী-র ব্যাখ্যা করেন এভাবে: আমার নসিহত কবুল করুন। আহদিকা-র অর্থ তাঁর কাছে: আমি আপনাকে সমান পথের দিশা দেখাব। সে পথ আঁকড়ে থাকলে আপনি পথ হারাবেন না। সেটাই আল্লাহর দ্বীন, যাতে কোনো বাঁক নেই। ইবন কাসীর বলেন, এমন সোজা পথ, যা কাঙ্ক্ষিত লক্ষ্যে পৌঁছে দেয় আর ভয়ের জিনিস থেকে বাঁচায়। সা'দী বলেন, সোজা ও ভারসাম্যপূর্ণ পথ, আর তা হলো শরিকহীনভাবে এক আল্লাহর ইবাদত, প্রতিটি অবস্থায় তাঁর আনুগত্য। কুরতুবীর ভাষায়, এক সোজা দ্বীন, যাতে মুক্তি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Obeying Him Is Worshipping Him",
          "bn": "যার কথা মানা, তারই ইবাদত"
        },
        "p": [
          {
            "en": "Ya abati, la ta'budi sh-shaytan: O my father, do not worship Satan. The father bowed to idols, not to Satan by name, and the commentators read the command through obedience. Ibn Kathir: do not obey him in this worship of yours, these idols, for it is he who calls to it and is pleased with it. Al-Baghawi: do not obey him in the disbelief and shirk he makes attractive to you. The Muyassar: do not obey Satan and so worship these idols. The idol is what the eye sees; the obedience runs to someone else.",
            "bn": "ইয়া আবাতি, লা তা'বুদিশ শাইতান: হে আমার পিতা, শয়তানের ইবাদত করবেন না। বাবা তো মাথা নোয়াতেন মূর্তির সামনে, নাম ধরে শয়তানের সামনে নয়। তাই মুফাসসিরেরা নিষেধটা পড়েন আনুগত্যের অর্থে। ইবন কাসীর বলেন, এই যে মূর্তিপূজা, এতে তার কথা মানবেন না। সে-ই এর দিকে ডাকে, আর এতেই সে খুশি। বাগাভী বলেন, যে কুফর আর শিরক সে আপনার চোখে সুন্দর করে দেখায়, তাতে তার আনুগত্য করবেন না। মুয়াসসার বলে, শয়তানের কথা মেনে এসব মূর্তির ইবাদত করবেন না। চোখে পড়ে মূর্তি, অথচ আনুগত্য যায় অন্য কারও কাছে।"
          },
          {
            "en": "Al-Qurtubi states the principle in one line: whoever obeys something in disobedience to Allah has worshipped it. As-Sa'di frames it from the other side: whoever worships other than Allah has worshipped Satan. Ibn Kathir and as-Sa'di both cite 36:60, Did I not enjoin you, children of Adam, not to worship Satan?, and Ibn Kathir adds 4:117, where those who call on others besides Him call on none but a rebellious Satan. As-Sa'di draws the consequence: whoever follows his footsteps has taken him as a patron, and becomes, like him, disobedient to Allah.",
            "bn": "কুরতুবী মূলনীতিটা বলেন এক বাক্যে: আল্লাহর নাফরমানিতে যে কারও কথা মানে, সে তারই ইবাদত করল। সা'দী একই কথা বলেন উল্টো দিক থেকে: যে আল্লাহ ছাড়া অন্যের ইবাদত করে, সে আসলে শয়তানেরই ইবাদত করে। ইবন কাসীর ও সা'দী দুজনেই আনেন ৩৬:৬০ আয়াত: হে আদমসন্তান, আমি কি তোমাদের থেকে অঙ্গীকার নিইনি যে শয়তানের ইবাদত করবে না? ইবন কাসীর যোগ করেন ৪:১১৭ আয়াত, যেখানে আল্লাহকে ছেড়ে যারা অন্যকে ডাকে, তারা আসলে ডাকে এক বিদ্রোহী শয়তানকেই। সা'দী পরিণতিটাও টানেন: যে তার পদচিহ্ন ধরে চলে, সে তাকে অভিভাবক বানিয়ে নিল, আর তারই মতো আল্লাহর নাফরমান হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebel Against the Most Merciful",
          "bn": "দয়াময়ের বিরুদ্ধে নাফরমান"
        },
        "p": [
          {
            "en": "Inna sh-shaytana kana li-r-Rahmani 'asiyya: Satan has ever been, to the Most Merciful, disobedient. At-Tabari explains 'asiyy as the one possessed of disobedience, as 'alim is the one possessed of knowledge, and adds that some scholars of Arabic took it simply as 'asi, the one who disobeys, citing a line of Tarif al-'Anbari. Al-Qurtubi reports al-Kisa'i: the two forms mean one thing. On kana he lists three views: an added word, or it means became, or it describes a present state; al-Baghawi takes the last.",
            "bn": "ইন্নাশ শাইতানা কানা লির রাহমানি আসিয়্যা: শয়তান তো দয়াময়ের বড় নাফরমান। তাবারী আসিয়্যু শব্দের ব্যাখ্যা দেন নাফরমানির অধিকারী হিসেবে, যেমন আলীম মানে জ্ঞানের অধিকারী। তিনি আরও জানান, আরবি ভাষার কিছু আলেম একে সরাসরি আসি, অর্থাৎ যে অমান্য করে, অর্থে নিয়েছেন। প্রমাণ হিসেবে তাঁরা তারীফ আল-আনবারীর এক পঙক্তি এনেছেন। কুরতুবী কিসাঈর কথা উদ্ধৃত করেন: দুটি রূপের অর্থ একই। কানা শব্দ নিয়ে তিনি তিনটি মত দেন। এটি বাড়তি শব্দ, অথবা এর অর্থ হয়ে গেল, অথবা এটি বর্তমান অবস্থা বোঝায়। বাগাভী শেষ মতটি নেন।"
          },
          {
            "en": "Ibn Kathir gives the sense: opposing, and too proud to obey his Lord, so He expelled him and drove him far; then he turns it into the son's warning: do not follow him, or you will become like him. Why ar-Rahman here? As-Sa'di answers that tying the disobedience to the name the Most Merciful signals that sins bar the servant from Allah's mercy and close its doors on him, just as obedience is the greatest means of reaching it. The next verse, 19:45, keeps the name: I fear that a punishment from the Most Merciful will touch you.",
            "bn": "ইবন কাসীর অর্থটা বলেন এভাবে: বিরোধী, রবের আনুগত্যের ব্যাপারে অহংকারী। তাই আল্লাহ তাকে তাড়িয়ে দূরে সরিয়ে দিয়েছেন। তারপর তিনি কথাটাকে ছেলের সতর্কবাণী বানিয়ে দেন: তার পেছনে চলবেন না, নইলে আপনিও তার মতো হয়ে যাবেন। এখানে আর-রাহমান নামটাই কেন? সা'দীর জবাব, নাফরমানিকে দয়াময় নামের সঙ্গে জুড়ে দেওয়ার ইশারা হলো, গুনাহ বান্দাকে আল্লাহর রহমত থেকে আটকে দেয়, রহমতের দরজাগুলো তার সামনে বন্ধ করে দেয়। আর আনুগত্যই রহমত পাওয়ার সবচেয়ে বড় উপায়। পরের আয়াত ১৯:৪৫-ও নামটা ধরে রাখে: আমার ভয় হয়, দয়াময়ের পক্ষ থেকে কোনো আযাব আপনাকে ছুঁয়ে ফেলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reply, and a Name",
          "bn": "বাবার জবাব, আর একটি নাম"
        },
        "p": [
          {
            "en": "In 19:46 the father answers without softness: are you turning from my gods, Ibrahim? If you do not stop, I will stone you; so leave me for a long while. Ma'arif notes that the repeated ya abati should have drawn a tender ya bunayya, my dear son, and instead he called him by his bare name. In 19:47 Ibrahim (AS) answers with peace and a promise to ask his Lord's forgiveness for him. Of that promise, 9:114 says his asking was only because of a promise he had made.",
            "bn": "১৯:৪৬ আয়াতে বাবার জবাবে কোনো নরমভাব নেই: ইবরাহীম, তুমি কি আমার দেবতাদের থেকে মুখ ফিরিয়ে নিচ্ছ? না থামলে তোমাকে পাথর মেরে শেষ করব। দীর্ঘ সময়ের জন্য আমার কাছ থেকে দূর হও। মাআরিফুল কুরআন লক্ষ করে, বারবার ইয়া আবাতি ডাকের জবাবে আসা উচিত ছিল স্নেহের ইয়া বুনাইয়া, আমার বাছা। অথচ বাবা তাঁকে ডাকলেন শুধু নাম ধরে। ১৯:৪৭ আয়াতে ইবরাহীম (আঃ) জবাব দেন সালাম দিয়ে, আর রবের কাছে বাবার জন্য মাগফিরাত চাওয়ার ওয়াদা দিয়ে। সেই ওয়াদা সম্পর্কে ৯:১১৪ আয়াত বলে, তাঁর ইস্তিগফার ছিল কেবল এক প্রতিশ্রুতির কারণে।"
          },
          {
            "en": "Ibn Kathir, on 9:114, relays from Ibn Abbas that Ibrahim (AS) kept asking forgiveness for his father until he died, and when it became clear he had died an enemy of Allah, he dissociated himself from him. The name is a separate question. Al-Qurtubi and al-Baghawi, on 19:42, call the father Azar, as 6:74 does. On 6:74 Ibn Kathir relays from Ibn Abbas that his name was Tarih and that Azar was an idol, a view also given from Mujahid and as-Suddi; he reports that at-Tabari held the name was Azar, allowing two names or a title, and calls that strong.",
            "bn": "ইবন কাসীর ৯:১১৪ আয়াতের আলোচনায় ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন: বাবার মৃত্যু পর্যন্ত ইবরাহীম (আঃ) তাঁর জন্য মাগফিরাত চেয়ে গেছেন। যখন স্পষ্ট হলো যে তিনি আল্লাহর শত্রু অবস্থায় মারা গেছেন, তখন তিনি তাঁর থেকে সম্পর্কমুক্ত হলেন। নামের প্রশ্নটা আলাদা। কুরতুবী ও বাগাভী ১৯:৪২ আয়াতে বাবার নাম বলেন আযর, যেমন ৬:৭৪ আয়াতে আছে। ৬:৭৪ আয়াতের আলোচনায় ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, তাঁর নাম ছিল তারিহ, আর আযর এক মূর্তির নাম। মুজাহিদ ও সুদ্দী থেকেও এ মত আছে। তিনি জানান, তাবারীর মতে নাম আযরই, হয়তো দুটি নাম ছিল, বা একটি উপাধি। ইবন কাসীর এ জবাবকে মজবুত বলেন।"
          },
          {
            "en": "Al-Qurtubi adds Muqatil's view that Azar was a title and Tarih the name, and notes that it could be the reverse. The commentators fetched here do not settle it, and neither does this article. For these two verses the Qur'an's own word is enough: abihi, his father, and ya abati in every sentence. Whatever the name, the address is a son's, and the son is a prophet whom 19:41 calls a man of truth; nothing in the disagreement touches his standing.",
            "bn": "কুরতুবী মুকাতিলের মতও আনেন: আযর উপাধি, তারিহ আসল নাম। তিনি বলেন, উল্টোটাও হতে পারে। এখানে আনা মুফাসসিরদের লেখায় প্রশ্নটার মীমাংসা হয়নি, এ লেখাও কোনো পক্ষ নেয় না। এই দুই আয়াতের জন্য কুরআনের নিজের শব্দই যথেষ্ট: আবীহি, তাঁর পিতা, আর প্রতিটি বাক্যে ইয়া আবাতি। নাম যা-ই হোক, সম্বোধনটা এক ছেলের। আর সেই ছেলে এমন নবী, যাঁকে ১৯:৪১ আয়াত সত্যনিষ্ঠ বলেছে। এ মতভেদ তাঁর মর্যাদায় কোনো দাগ ফেলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Father and Son, Met Again",
          "bn": "আবার মুখোমুখি বাবা ও ছেলে"
        },
        "p": [
          {
            "en": "No commentator fetched on 19:43 or 19:44 attaches a hadith. One sound narration, not attached to them, takes up the same father and son. Al-Bukhari reports from Abu Huraira that the Prophet ﷺ said: “Ibrahim will meet his father Azar on the Day of Resurrection, and on Azar's face will be darkness and dust. Ibrahim will say to him: Did I not tell you not to disobey me? His father will say: Today I will not disobey you. Ibrahim will say: My Lord, You promised me that You would not disgrace me on the Day they are raised; what disgrace is greater than my father, the most distant?",
            "bn": "১৯:৪৩ বা ১৯:৪৪ আয়াতে যেসব মুফাসসিরের লেখা আনা হয়েছে, তাঁদের কেউ এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। তবে একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, একই বাবা-ছেলের কথা বলে। বুখারী আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: “কিয়ামতের দিন ইবরাহীম তাঁর পিতা আযরের দেখা পাবেন। আযরের মুখে থাকবে কালিমা আর ধুলো। ইবরাহীম তাঁকে বলবেন: আমি কি আপনাকে বলিনি, আমার অবাধ্য হবেন না? তাঁর পিতা বলবে: আজ আর তোমার অবাধ্য হব না। ইবরাহীম বলবেন: হে আমার রব, আপনি আমাকে কথা দিয়েছিলেন, পুনরুত্থানের দিন আমাকে লাঞ্ছিত করবেন না। দূরতম হয়ে যাওয়া আমার পিতার চেয়ে বড় লাঞ্ছনা আর কী হতে পারে?"
          },
          {
            "en": "Allah the Exalted will say: I have forbidden Paradise to the disbelievers. Then it will be said: Ibrahim, what is beneath your feet? He will look, and there is a hyena, smeared, and it is taken by its legs and thrown into the Fire.” It is Bukhari 3350, and its grading is its place in al-Bukhari's Sahih. Its question, did I not tell you not to disobey me, reads like a late echo of follow me in 19:43; the hadith itself does not draw that line.",
            "bn": "মহান আল্লাহ বলবেন: আমি কাফিরদের জন্য জান্নাত হারাম করেছি। তারপর বলা হবে: ইবরাহীম, তোমার পায়ের নিচে ওটা কী? তিনি তাকাবেন, দেখবেন এক হায়েনা, সারা গায়ে লেপটানো। তার পা ধরে তাকে আগুনে ছুড়ে ফেলা হবে।” এটি বুখারী ৩৩৫০, আর এর মান হলো বুখারীর সহীহ গ্রন্থে এর স্থান পাওয়া। আমার অবাধ্য হবেন না বলিনি কি, এ প্রশ্নটা যেন ১৯:৪৩ আয়াতের আমার অনুসরণ করুন কথাটার দেরিতে আসা প্রতিধ্বনি। তবে হাদীস নিজে এ যোগসূত্র টানেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Gentleness at One's Own Door",
          "bn": "নিজের ঘরের দরজায় কোমলতা"
        },
        "p": [
          {
            "en": "The model is in the verses themselves. He began with the bond, ya abati, and kept returning to it. He spoke of his knowledge as something that came to him, and the commentators name Allah as its giver. He asked to be followed toward a road, not to be agreed with for his own sake. He named the danger plainly, Satan's pull and its end, without one insult to the man. As-Sa'di's phrase for it is gentleness and softness of address, and Ma'arif heads its note on the passage: how to give counsel to elders.",
            "bn": "আদর্শটা আয়াতগুলোর ভেতরেই আছে। তিনি শুরু করেছেন সম্পর্কের টান দিয়ে, ইয়া আবাতি, আর বারবার সেখানেই ফিরেছেন। নিজের জ্ঞানের কথা বলেছেন এমনভাবে, যেন তা তাঁর কাছে এসে পৌঁছেছে। মুফাসসিরেরা সে জ্ঞানের দাতা বলেছেন আল্লাহকে। তিনি চেয়েছেন বাবা এক পথে তাঁর সঙ্গী হোন, নিজের খাতিরে তাঁর কথায় সায় দিন, এমন নয়। বিপদের কথা বলেছেন খোলাখুলি, শয়তানের টান আর তার পরিণাম। অথচ মানুষটাকে একটিও অপমানের কথা বলেননি। সা'দী একে বলেন কথার কোমলতা ও নরমভাব। মাআরিফুল কুরআন এ অংশের আলোচনার শিরোনাম দিয়েছে: বড়দের কীভাবে নসিহত করতে হয়।"
          },
          {
            "en": "This needs saying plainly. The verses describe one father in one story, and what the Qur'an says of him belongs to that story. They give no licence to treat any living parent or relative with contempt, to cut them off, or to pronounce on anyone's end; they describe what they describe and license nothing against any living person. The model runs the other way: the son who was right still spoke as a son. And when gentle words met a threat, 19:47 shows his next words: peace upon you.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতগুলো একটি কাহিনির একজন বাবার কথা বলে, আর তাঁর সম্পর্কে কুরআন যা বলেছে তা সেই কাহিনিরই অংশ। জীবিত কোনো মা-বাবা বা আত্মীয়কে তাচ্ছিল্য করার, তাদের সঙ্গে সম্পর্ক ছিন্ন করার, বা কারও শেষ পরিণতি নিয়ে রায় দেওয়ার কোনো অনুমতি এ আয়াত দেয় না। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষের বিরুদ্ধে কিছুরই অনুমতি দেয় না। আদর্শটা বরং উল্টো দিকে টানে। যে ছেলে সঠিক ছিলেন, তিনিও কথা বলেছেন ছেলে হয়েই। আর নরম কথার জবাবে হুমকি এলে তাঁর পরের কথা কী ছিল, ১৯:৪৭ আয়াত দেখায়: আপনার প্রতি সালাম।"
          }
        ]
      }
    ]
  },
  "19:45": {
    "sections": [
      {
        "h": {
          "en": "The Last of Four Appeals",
          "bn": "চার আবেদনের শেষটি"
        },
        "p": [
          {
            "en": "Ya abati, inni akhafu an yamassaka 'adhabun mina r-Rahmani fa-takuna li-sh-shaytani waliyya: O my father, I fear that a punishment from the Most Merciful will touch you, and you will become an ally of Satan. This is the fourth sentence of Ibrahim's (AS) address to his father, and like the three before it, in 19:42 to 19:44, it opens with ya abati. The article on 19:43 and 19:44 covers that call. This verse is where the address ends; in 19:46 the father answers it with a threat.",
            "bn": "ইয়া আবাতি, ইন্নী আখাফু আঁই ইয়ামাসসাকা আযাবুম মিনার রহমানি ফাতাকূনা লিশ শাইতানি ওয়ালিয়্যা: হে আমার পিতা, আমার ভয় হয়, দয়াময়ের কাছ থেকে কোনো শাস্তি আপনাকে ছুঁয়ে ফেলবে, আর আপনি হয়ে যাবেন শয়তানের বন্ধু। পিতার উদ্দেশে ইবরাহীম (আঃ)-এর কথার এটি চতুর্থ বাক্য। আগের তিনটির মতো, ১৯:৪২ থেকে ১৯:৪৪ আয়াতে, এটিও শুরু হয়েছে ইয়া আবাতি দিয়ে। ওই ডাকের আলোচনা আছে ১৯:৪৩ ও ১৯:৪৪-এর প্রবন্ধে। এই আয়াতে এসে কথা শেষ হয়। ১৯:৪৬ আয়াতে পিতা তার জবাব দেয় হুমকি দিয়ে।"
          },
          {
            "en": "As-Sa'di, on this verse, finds an order in the whole address. Ibrahim (AS), he says, led his father on by degrees, from the easiest to the next easiest. He told him of the knowledge he had been given, which obliged the father to follow him to a straight road. Then he forbade him the worship of Satan and told him the harm in it. Only then did he warn him of Allah's punishment and vengeance if he stayed as he was, and that he would become Satan's ally.",
            "bn": "এই আয়াতে এসে সা'দী গোটা আলাপের ভেতরে একটা ক্রম খুঁজে পান। তাঁর ভাষায়, ইবরাহীম (আঃ) পিতাকে ধাপে ধাপে এগিয়ে নিয়েছেন, সহজ থেকে তার পরের সহজে। প্রথমে জানিয়েছেন তাঁকে দেওয়া জ্ঞানের কথা। বলেছেন, এ জ্ঞানের দাবি হলো পিতা তাঁর অনুসরণ করবেন, আর কথা মানলে সরল পথ পাবেন। এরপর শয়তানের ইবাদত করতে নিষেধ করেছেন, আর তাতে কী ক্ষতি, তা বুঝিয়ে বলেছেন। সবশেষে সাবধান করেছেন: এ অবস্থায় অটল থাকলে আল্লাহর শাস্তি ও প্রতিশোধ নেমে আসবে, আর তিনি হয়ে যাবেন শয়তানের বন্ধু।"
          },
          {
            "en": "Ma'arif al-Qur'an, on 19:42 to 19:46, reads the same order. In the third and fourth sentences, it says, he warned his father against the divine wrath that would fall on him as the punishment for unbelief and idolatry. Ma'arif also observes that the whole address holds not a single word that could hurt the father's feelings, and that words such as infidel or sinner were carefully avoided. That holds here too, at its hardest point.",
            "bn": "মাআরিফুল কুরআন ১৯:৪২ থেকে ১৯:৪৬ আয়াতের আলোচনায় একই ক্রম দেখে। তার কথায়, তৃতীয় ও চতুর্থ বাক্যে তিনি পিতাকে সেই আল্লাহর গজব থেকে সাবধান করেছেন, কুফর ও মূর্তিপূজার শাস্তি হিসেবে যা তার উপর নেমে আসত। মাআরিফ আরও লক্ষ করে, গোটা আলাপে পিতার মনে আঘাত দেওয়ার মতো একটি শব্দও নেই, কাফির বা গুনাহগারের মতো শব্দ সযত্নে এড়ানো হয়েছে। সবচেয়ে কঠিন এই জায়গাতেও কথাটা খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear That Means Knowing",
          "bn": "যে ভয়ের মানে জানা"
        },
        "p": [
          {
            "en": "Inni akhafu: I fear. At-Tabari does not take the verb as a doubt. He paraphrases: O my father, I know that if you die upon the worship of Satan, a punishment from among the punishments of Allah will touch you. Then he states the point outright. Fear in this place means knowledge, he says, just as khashya, dread, means knowledge in the words of Surat al-Kahf, fa-khashina an yurhiqahuma tughyanan wa kufra, in 18:80: and we feared that he would burden them with transgression and disbelief.",
            "bn": "ইন্নী আখাফু: আমার ভয় হয়। তাবারী এ ক্রিয়াকে সন্দেহ হিসেবে নেন না। তাঁর ব্যাখ্যা: হে আমার পিতা, আমি জানি, আপনি যদি শয়তানের ইবাদতের উপর মারা যান, তবে আল্লাহর শাস্তিগুলোর একটি আপনাকে ছুঁয়ে ফেলবে। এরপর তিনি কথাটা সরাসরি বলেন। তাঁর মতে এখানে ভয় মানে জ্ঞান। ঠিক যেমন সূরা কাহফের ১৮:৮০ আয়াতে খাশইয়া, অর্থাৎ আশঙ্কা, মানে জ্ঞান: ফাখাশীনা আঁই ইউরহিকাহুমা তুগইয়ানাও ওয়া কুফরা, আমরা আশঙ্কা করলাম যে সে তাদের দুজনকে অবাধ্যতা ও কুফরে জড়িয়ে ফেলবে।"
          },
          {
            "en": "Al-Baghawi gives the same gloss in a single word: akhafu, that is, a'lamu, I know. Tanwir al-Miqbas, the commentary circulated under Ibn Abbas's name, read on quranx, does the same: I fear, meaning I know. On this reading the son is not guessing at where his father's road goes. He is telling him something he has been taught, and the verse sits close to his words two verses earlier in 19:43: there has come to me of knowledge what has not come to you.",
            "bn": "বাগাভী একই ব্যাখ্যা দেন এক শব্দে: আখাফু, মানে আ'লামু, আমি জানি। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস, কুরআনএক্স-এ পড়া, একই কথা বলে: আমার ভয় হয়, অর্থাৎ আমি জানি। এ পাঠে ছেলে আন্দাজে বলছেন না পিতার পথ কোথায় গিয়ে ঠেকবে। তাঁকে যা শেখানো হয়েছে, সেটাই জানাচ্ছেন। দুই আয়াত আগে ১৯:৪৩-এ তিনি বলেছিলেন, আমার কাছে এমন জ্ঞান এসেছে যা আপনার কাছে আসেনি। এ আয়াত সেই কথার খুব কাছাকাছি।"
          },
          {
            "en": "Al-Qurtubi keeps both readings open. He first gives the condition, if you die on what you are on, and then the gloss that akhafu means a'lamu. But it is also permissible, he says, for akhafu to keep its own sense, so that the meaning is: I fear that you will die in your unbelief and the punishment will touch you. The Muyassar and al-Jalalayn keep the plain verb, I fear. So the commentators divide: at-Tabari, al-Baghawi and Tanwir read knowledge, the Muyassar and al-Jalalayn read fear, and al-Qurtubi allows both.",
            "bn": "কুরতুবী দুটো পাঠই খোলা রাখেন। প্রথমে শর্তটা বলেন: আপনি যে অবস্থায় আছেন, তার উপর যদি মারা যান। তারপর সেই ব্যাখ্যা দেন যে আখাফু মানে আ'লামু। কিন্তু তিনি এটাও বলেন, আখাফু নিজের অর্থে থাকতে পারে। তখন অর্থ দাঁড়ায়: আমার ভয় হয়, আপনি কুফরের উপর মারা যাবেন আর শাস্তি আপনাকে ছুঁয়ে ফেলবে। মুয়াসসার আর জালালাইন সাদামাটা ক্রিয়াটাই রাখে: আমার ভয় হয়। ফলে মত ভাগ হয়ে যায়। তাবারী, বাগাভী ও তানবীর পড়েন জ্ঞান, মুয়াসসার ও জালালাইন পড়ে ভয়, আর কুরতুবী দুটোই মেনে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Gloss Adds an If",
          "bn": "প্রতিটি ব্যাখ্যায় একটি যদি"
        },
        "p": [
          {
            "en": "Whichever way the verb is read, no commentator lets the sentence stand without a condition. At-Tabari: if you die upon the worship of Satan. Al-Qurtubi: if you die on what you are on. Al-Baghawi: if you remain in unbelief. The Muyassar: that you die in your unbelief. Al-Jalalayn: if you do not repent. Tanwir al-Miqbas: if you do not believe in Him. Even those who read the verb as I know make the son know a consequence, not a fate: what follows if his father dies as he is now.",
            "bn": "ক্রিয়াটি যেভাবেই পড়া হোক, কোনো তাফসীরকারই বাক্যটিকে শর্ত ছাড়া রেখে দেন না। তাবারী: যদি শয়তানের ইবাদতের উপর মারা যান। কুরতুবী: যে অবস্থায় আছেন, তার উপর যদি মারা যান। বাগাভী: যদি কুফরে অটল থাকেন। মুয়াসসার: যদি কুফরের উপর আপনার মৃত্যু হয়। জালালাইন: যদি তওবা না করেন। তানবীরুল মিকবাস: যদি তাঁর উপর ঈমান না আনেন। যাঁরা ক্রিয়াটিকে 'আমি জানি' অর্থে পড়েন, তাঁরাও ছেলেকে পরিণতির জ্ঞান দেন, ভাগ্যের নয়। তিনি জানেন, পিতা এখন যেমন আছেন তেমন অবস্থায় মারা গেলে কী ঘটবে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di name the cause rather than the condition. Ibn Kathir: on account of your shirk and your disobedience to what I command you. As-Sa'di: because of your persisting in unbelief and going on in transgression. Both put the weight on what the father keeps doing, not on who he is. The verse itself has no if in it; the commentators supply it, and they agree on where it falls. A warning given to a living man is given while his road can still turn, and that is why it is worth giving.",
            "bn": "ইবন কাসীর আর সা'দী শর্তের বদলে কারণটা বলেন। ইবন কাসীর: আপনার শিরকের কারণে, আর আমি যা বলি তা না মানার কারণে। সা'দী: কুফরে আপনার জেদ ধরে থাকা আর সীমালঙ্ঘনে এগিয়ে চলার কারণে। দুজনেই জোর দেন পিতা যা করে চলেছেন তার উপর, তিনি কে তার উপর নয়। আয়াতের শব্দে কোনো 'যদি' নেই। তাফসীরকারেরা সেটা যোগ করেন, আর কোথায় বসবে তা নিয়ে তাঁরা একমত। জীবিত মানুষকে সাবধান করা হয় এমন সময়ে, যখন তার পথ এখনো ঘুরতে পারে। এ কারণেই সাবধান করাটা অর্থবহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Punishment Named With Mercy",
          "bn": "রহমতের নামে শাস্তির কথা"
        },
        "p": [
          {
            "en": "'Adhabun mina r-Rahman: a punishment from the Most Merciful. The verse before had said that Satan has ever been disobedient to ar-Rahman, and this verse keeps the name. As-Sa'di, on 19:44, gives his reading of that first pairing: tying the disobedience to the name of mercy signals that sins keep the servant from Allah's mercy and shut its doors on him, just as obedience is the greatest means of attaining it. The article on 19:43 and 19:44 sets that out. Here the same name stands beside the punishment itself.",
            "bn": "আযাবুম মিনার রহমান: দয়াময়ের কাছ থেকে শাস্তি। আগের আয়াতে বলা হয়েছিল, শয়তান বরাবরই রহমানের অবাধ্য। এ আয়াতেও নামটা রয়ে গেছে। প্রথম জোড়াটির ব্যাখ্যা সা'দী দেন ১৯:৪৪-এ। তাঁর মতে অবাধ্যতাকে রহমতের নামের সঙ্গে জুড়ে দেওয়া ইঙ্গিত দেয় যে গুনাহ বান্দাকে আল্লাহর রহমত থেকে আটকে রাখে, তার দরজাগুলো বন্ধ করে দেয়। ঠিক যেমন আনুগত্য সে রহমত পাওয়ার সবচেয়ে বড় উপায়। ১৯:৪৩ ও ১৯:৪৪-এর প্রবন্ধে সে আলোচনা আছে। এখানে সেই নামই দাঁড়িয়ে আছে শাস্তির পাশে।"
          },
          {
            "en": "On 19:45 itself the commentators fetched do not stop over the name. At-Tabari paraphrases it away: a punishment from among the punishments of Allah. Al-Jalalayn renders it the Compassionate One and Tanwir al-Miqbas the Beneficent, without comment. No commentary read for this verse gives a reason for the pairing, and this article will not supply one. The son does not reach for a harsher name to frighten his father. He speaks of punishment and of mercy in one breath, and leaves his father to hear both.",
            "bn": "১৯:৪৫ আয়াতে এসে পড়া তাফসীরগুলো নামটা নিয়ে থামে না। তাবারী নামটা নিজের ব্যাখ্যায় রাখেনই না, বলেন: আল্লাহর শাস্তিগুলোর একটি। জালালাইন একে বলে পরম দয়ালু, তানবীরুল মিকবাস বলে পরম করুণাময়, কোনো মন্তব্য ছাড়াই। এ আয়াতের জন্য পড়া কোনো তাফসীর এই জোড়ার কারণ বলে না, আর এ প্রবন্ধও নিজে থেকে কারণ বানাবে না। পিতাকে ভয় দেখাতে ছেলে কোনো কঠোর নাম বেছে নেন না। এক নিঃশ্বাসে তিনি শাস্তির কথা বলেন, রহমতের নামও নেন, আর দুটোই শোনার ভার রেখে দেন পিতার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Comrade, Ally or Patron",
          "bn": "সঙ্গী, মিত্র, না অভিভাবক"
        },
        "p": [
          {
            "en": "Fa-takuna li-sh-shaytani waliyya: so that you become, to Satan, a waliyy. The commentators give the word more than one face, and they part ways over when the closeness comes. Al-Qurtubi, al-Baghawi and the Muyassar gloss it alike: a qarin, a companion, in the Fire. Tanwir al-Miqbas has a companion of the devil in hell, and al-Jalalayn an assistant and a comrade of his in the Fire. On this reading the verse runs in sequence: the punishment touches him, and then he ends beside the one he obeyed.",
            "bn": "ফাতাকূনা লিশ শাইতানি ওয়ালিয়্যা: ফলে আপনি হয়ে যাবেন শয়তানের ওয়ালী। শব্দটির একাধিক চেহারা তাফসীরকারেরা দেখান, আর এই ঘনিষ্ঠতা কখন আসে, তা নিয়ে তাঁদের পথ আলাদা হয়ে যায়। কুরতুবী, বাগাভী ও মুয়াসসারের ব্যাখ্যা একই: জাহান্নামে কারীন, অর্থাৎ সঙ্গী। তানবীরুল মিকবাস বলে, জাহান্নামে শয়তানের সাথি। জালালাইন বলে, জাহান্নামে তার সহযোগী ও সঙ্গী। এ পাঠে আয়াতটি ধাপে ধাপে চলে। আগে শাস্তি তাঁকে ছোঁয়, তারপর তিনি গিয়ে পৌঁছান তারই পাশে, যার কথা তিনি মেনে চলেছিলেন।"
          },
          {
            "en": "Ibn Kathir reads it as patronage. Then you will have no protector, no helper and no rescuer but Iblis, he paraphrases, and neither he nor anyone else has any say in the matter; rather, your following him is what makes the punishment surround you. At-Tabari: you will be his ally apart from Allah, and Allah will disown you, and you will perish. As-Sa'di widens it to both worlds: an ally in this world and the next, so that you come down in his blameworthy stations and graze in his unwholesome pastures.",
            "bn": "ইবন কাসীর একে পড়েন অভিভাবকত্ব হিসেবে। তাঁর ব্যাখ্যায়: তখন ইবলীস ছাড়া আপনার কোনো অভিভাবক থাকবে না, কোনো সাহায্যকারী থাকবে না, বিপদে ডাক শোনার কেউ থাকবে না। অথচ বিষয়টায় তার বা অন্য কারও কোনো হাত নেই। বরং তার অনুসরণই শাস্তিকে আপনার চারপাশ ঘিরে ফেলার কারণ হবে। তাবারী বলেন: আল্লাহকে বাদ দিয়ে আপনি হবেন তার বন্ধু, আল্লাহ আপনার থেকে দায়মুক্ত হবেন, আর আপনি ধ্বংস হবেন। সা'দী একে দুই জগতে ছড়িয়ে দেন: দুনিয়া ও আখিরাত, দুই জায়গাতেই তার বন্ধু। ফলে আপনি নামবেন তার নিন্দিত ঠিকানাগুলোতে, চরে বেড়াবেন তার অশুভ চারণভূমিতে।"
          },
          {
            "en": "The readings place the weight differently. For the first group the waliyy is the companion of the end, met in the Fire. For Ibn Kathir and at-Tabari it is the patron a man chooses in place of Allah, who turns out to own nothing. For as-Sa'di the bond begins now and carries on after death. The commentators fetched here set them side by side without ranking them. This article leaves them there, as they leave them.",
            "bn": "পাঠগুলো জোর দেয় আলাদা আলাদা জায়গায়। প্রথম দলের কাছে ওয়ালী হলো শেষ পরিণতির সঙ্গী, যার দেখা মিলবে জাহান্নামে। ইবন কাসীর ও তাবারীর কাছে সে এমন অভিভাবক, যাকে মানুষ আল্লাহর জায়গায় বেছে নেয়, অথচ শেষে দেখা যায় তার হাতে কিছুই নেই। সা'দীর কাছে বন্ধনটা শুরু হয় এখনই, আর মৃত্যুর পরেও চলতে থাকে। এখানে পড়া তাফসীরগুলো এগুলো পাশাপাশি রাখে, কোনোটিকে উপরে তোলে না। এ প্রবন্ধও তাদের মতোই সেগুলো পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Protector Who Owns Nothing",
          "bn": "যে অভিভাবকের হাতে কিছু নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir supports his reading with 16:63: by Allah, We sent messengers to nations before you, but Satan made their deeds seem fair to them, so he is their waliyy today, and theirs is a painful punishment. There, as in 19:45, Satan taken for patron and a punishment stand together. Ibn Kathir's gloss draws out the bitterness of the choice. The protector relied on has no power over the outcome at all, and following him only brings the punishment closer.",
            "bn": "নিজের পাঠের সমর্থনে ইবন কাসীর আনেন ১৬:৬৩: আল্লাহর কসম, আপনার আগেও আমি বহু জাতির কাছে রসূল পাঠিয়েছি, কিন্তু শয়তান তাদের কাজগুলো তাদের চোখে সুন্দর করে দেখিয়েছে। তাই আজ সে-ই তাদের ওয়ালী, আর তাদের জন্য আছে যন্ত্রণাদায়ক শাস্তি। ১৯:৪৫-এর মতো সেখানেও দুটো জিনিস পাশাপাশি: অভিভাবক হিসেবে ধরা শয়তান, আর শাস্তি। ইবন কাসীরের ব্যাখ্যা এ বেছে নেওয়ার তিক্ততাটা খুলে দেখায়। যাকে রক্ষক ভেবে ভরসা করা হলো, পরিণামের উপর তার কোনো ক্ষমতাই নেই। তার পেছনে চললে শাস্তি কেবল আরও কাছে আসে।"
          },
          {
            "en": "As-Sa'di, on the verse before, had already named the first step: whoever follows Satan's footsteps has taken him as a waliyy, and has become, like him, disobedient to Allah. Read beside that, 19:45 shows where the step leads. Ibn Kathir, in the abridged English on 19:41 to 19:45, has the son say: do not follow him, or you will become like him. Maududi, on quranx, notes that the father did not worship Satan as he worshipped idols; he followed and obeyed him. The closeness grew by obedience, without ever being chosen by name.",
            "bn": "আগের আয়াতে সা'দী প্রথম ধাপটার নাম আগেই বলে দিয়েছিলেন: যে শয়তানের পদচিহ্ন ধরে চলে, সে তাকে ওয়ালী বানিয়ে নিয়েছে, আর তারই মতো আল্লাহর অবাধ্য হয়ে গেছে। সে কথার পাশে রাখলে ১৯:৪৫ দেখায়, ধাপটা কোথায় গিয়ে শেষ হয়। ১৯:৪১ থেকে ১৯:৪৫ আয়াতের আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ছেলের মুখে বলায়: তার অনুসরণ করবেন না, করলে তার মতোই হয়ে যাবেন। কুরআনএক্স-এ মওদূদী লক্ষ করেন, মূর্তির যেভাবে পূজা হতো, পিতা শয়তানের সেভাবে পূজা করেননি। তিনি তার পেছনে চলেছেন, তার কথা মেনেছেন। ঘনিষ্ঠতাটা বেড়েছে আনুগত্যের পথ ধরে, নাম ধরে কখনো বেছে নেওয়া ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Met the Warning",
          "bn": "সতর্কবার্তার জবাবে যা এল"
        },
        "p": [
          {
            "en": "In 19:46 the father asks whether his son is turning away from his gods, threatens to stone him, and tells him to keep away for a long while. Ma'arif sets this against the son's repeated ya abati: tenderness that should have drawn a tender my dear son, and instead he called him by his bare name. In 19:47 Ibrahim (AS) answers with peace and a promise to ask his Lord's forgiveness for him. 9:114 says that this asking was only because of a promise he had made. The article on 19:43 and 19:44 follows that thread.",
            "bn": "১৯:৪৬ আয়াতে পিতা জানতে চায়, ছেলে কি তার দেবতাদের থেকে মুখ ফিরিয়ে নিচ্ছে। পাথর মেরে হত্যার হুমকি দেয়, আর বলে দীর্ঘ সময়ের জন্য দূরে সরে যেতে। মাআরিফ এর পাশে রাখে ছেলের বারবার বলা ইয়া আবাতি। এমন কোমল ডাকের জবাবে আসা উচিত ছিল স্নেহের 'ইয়া বুনাইয়া, আমার বাছা'। অথচ পিতা তাঁকে ডাকল শুধু নাম ধরে। ১৯:৪৭ আয়াতে ইবরাহীম (আঃ) জবাব দেন সালাম দিয়ে, আর রবের কাছে পিতার জন্য ক্ষমা চাওয়ার কথা দিয়ে। ৯:১১৪ বলে, তাঁর সেই ক্ষমা চাওয়া ছিল কেবল একটি প্রতিশ্রুতির কারণে। ১৯:৪৩ ও ১৯:৪৪-এর প্রবন্ধ সে সূত্র ধরে এগিয়েছে।"
          },
          {
            "en": "Maududi, on the quranx page for 19:41 to 19:45, reads the passage as turned towards the people of Makkah, who had forced their own near relatives to leave their homes, just as Ibrahim (AS) was driven out by his own father and kin. The story was chosen, he says, because the Quraysh claimed Ibrahim as their religious leader and were proud to descend from him. On that reading the warning was recited to a city where fathers and sons stood on opposite sides.",
            "bn": "১৯:৪১ থেকে ১৯:৪৫ আয়াতের কুরআনএক্স পাতায় মওদূদী বলেন, এখান থেকে কথাটা ফিরেছে মক্কার লোকদের দিকে। তারা নিজেদের আপনজনদেরই ঘরছাড়া হতে বাধ্য করেছিল, যেমন ইবরাহীম (আঃ)-কে তাঁর নিজের পিতা ও স্বজনেরা তাড়িয়ে দিয়েছিল। তাঁর মতে এ কাহিনি বেছে নেওয়ার কারণ, কুরাইশরা ইবরাহীমকে নিজেদের ধর্মীয় নেতা বলে মানত, আর তাঁর বংশধর হওয়া নিয়ে গর্ব করত। এ পাঠ ধরলে ছেলের সতর্কবার্তা পড়ে শোনানো হচ্ছিল এমন এক শহরে, যেখানে বাবা আর ছেলে দাঁড়িয়ে ছিল দুই বিপরীত শিবিরে।"
          },
          {
            "en": "No commentator fetched on 19:45 attaches a hadith or an occasion of revelation to it. One sound narration, not attached to this verse, shows the same father and son on the Day of Resurrection: al-Bukhari 3350, from Abu Huraira, in which Ibrahim (AS) asks his father whether he had not told him not to disobey him. Its full wording, from the fetched page, is given in the article on 19:43 and 19:44, and its grading is its place in al-Bukhari's Sahih.",
            "bn": "১৯:৪৫-এর জন্য পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়ে না। এ আয়াতের সঙ্গে যুক্ত নয়, এমন একটি সহীহ বর্ণনায় একই পিতা-পুত্রকে দেখা যায় কিয়ামতের দিন। সেটি বুখারী ৩৩৫০, আবু হুরায়রা (রাঃ) থেকে। তাতে ইবরাহীম (আঃ) পিতাকে জিজ্ঞেস করেন, আমি কি আপনাকে বলিনি যে আমার অবাধ্য হবেন না? সংগৃহীত পাতা থেকে তার পূর্ণ ভাষ্য দেওয়া আছে ১৯:৪৩ ও ১৯:৪৪-এর প্রবন্ধে। তার মানের প্রমাণ বুখারীর সহীহ গ্রন্থে তার স্থান।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Without a Sneer",
          "bn": "তাচ্ছিল্যহীন ভয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one father in one story, and the son who speaks is a prophet who had been given knowledge. It gives no licence to speak to any living parent, relative or neighbour as though their end were already known, and no licence to treat a parent with disrespect in the name of truth. It describes what it describes and licenses nothing against any living person or community. Even in this sentence, at the hardest point of the address, the son keeps calling his father father.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি কাহিনির একজন পিতার কথা বলে, আর যে ছেলে কথা বলছেন, তিনি এমন একজন নবী যাঁকে জ্ঞান দেওয়া হয়েছিল। কোনো জীবিত মা-বাবা, আত্মীয় বা প্রতিবেশীর সঙ্গে এমনভাবে কথা বলার অনুমতি এ আয়াত দেয় না, যেন তাদের পরিণতি জানা হয়ে গেছে। সত্যের দোহাই দিয়ে মা-বাবার সঙ্গে বেয়াদবির অনুমতিও দেয় না। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। আলাপের সবচেয়ে কঠিন এই বাক্যেও ছেলে পিতাকে ডেকে চলেন পিতা বলেই।"
          },
          {
            "en": "What the verse does offer is a shape for a hard warning. It opens with the bond, ya abati. It says I fear before it says punishment. It names the danger without softening it: a punishment, and closeness to Satan. It ties the danger to what the listener keeps doing, not to who he is. And it calls the One who punishes by His name of mercy. The father's reply in 19:46 shows that even such words can be refused. They are still the words to begin with.",
            "bn": "আয়াতটি যা দেয়, তা হলো কঠিন সতর্কবার্তার একটা গড়ন। শুরু হয় সম্পর্ক দিয়ে, ইয়া আবাতি। শাস্তির কথার আগে আসে 'আমার ভয় হয়'। বিপদের কথা নরম করা হয় না: শাস্তি আছে, আছে শয়তানের ঘনিষ্ঠতা। বিপদটাকে জোড়া হয় শ্রোতা যা করে চলেছে তার সঙ্গে, সে কে তার সঙ্গে নয়। আর যিনি শাস্তি দেবেন, তাঁকে ডাকা হয় তাঁর রহমতের নামে। ১৯:৪৬-এ পিতার জবাব দেখায়, এমন কথাও ফিরিয়ে দেওয়া যায়। তবু শুরু করতে হয় এমন কথা দিয়েই।"
          }
        ]
      }
    ]
  },
  "19:49": {
    "sections": [
      {
        "h": {
          "en": "The Answer After the Argument",
          "bn": "তর্কের পরের জবাব"
        },
        "p": [
          {
            "en": "Just before this, Ibrahim's father had answered his son's gentle call with a threat: desist, or I will stone you, and keep away from me for a long while. Ibrahim (AS) replied with a greeting of peace and a promise to seek forgiveness for him, then said he would withdraw from them all and call upon his own Lord instead, in the hope that calling on Him he would not be left wretched. Ma'arif al-Qur'an reads that closing hope as a quiet prayer, a plea that Allah would not abandon him to loneliness once he had walked away from his house and his family.",
            "bn": "এ আয়াতের ঠিক আগেই ইবরাহীম (আঃ)-এর বাবা ছেলের নরম ডাকের জবাব দিয়েছিল হুমকি দিয়ে: থামো, নইলে আমি তোমাকে পাথর মেরে মারব, আর অনেক দিনের জন্য আমার কাছ থেকে দূরে থাকো। ইবরাহীম (আঃ) জবাবে সালাম জানালেন, বাবার জন্য ক্ষমা চাওয়ার ওয়াদা করলেন, তারপর বললেন তিনি তাদের সবাইকে ছেড়ে সরে যাবেন আর তার বদলে নিজের রবকেই ডাকবেন, এই আশায় যে তাঁকে ডেকে তিনি বঞ্চিত হবেন না। মাআরিফুল কুরআন এই শেষ আশাটুকুকে পড়ে এক নীরব দোয়া হিসেবে, ঘর আর পরিবার ছেড়ে আসার পর আল্লাহ যেন তাঁকে একাকীত্বে ফেলে না রাখেন, সেই মিনতি হিসেবে।"
          },
          {
            "en": "This verse is the answer to that prayer, and the voice changes to deliver it. In the previous line Ibrahim (AS) is the speaker: I will withdraw from you. Here it is Allah who speaks about him: so when he had withdrawn from them, We gave him. The opening word, fa-lamma, so when, ties the two halves together like a cause and its consequence. Ma'arif al-Qur'an says the sentence describes the very manner in which his hope was granted. He had feared being left alone, and the reply names exactly what came in to fill the emptiness.",
            "bn": "এই আয়াত সেই দোয়ারই জবাব, আর জবাব দিতে গিয়ে কণ্ঠ বদলে যায়। আগের লাইনে বলছেন ইবরাহীম (আঃ): আমি আপনাদের ছেড়ে সরে যাব। এখানে আল্লাহ তাঁর সম্পর্কে বলছেন: অতঃপর সে যখন তাদের ছেড়ে সরে গেল, আমি তাকে দান করলাম। শুরুর শব্দ ফালাম্মা, অর্থাৎ অতঃপর যখন, দুই দিককে জুড়ে দেয় কারণ আর ফলের মতো করে। মাআরিফুল কুরআন বলে, বাক্যটি ঠিক সেই ধরনটাই দেখিয়ে দেয় যেভাবে তাঁর আশা পূরণ হলো। তিনি একা পড়ে থাকার ভয় করছিলেন, আর জবাব ধরিয়ে দেয় কী এসে সেই শূন্যতা ভরল।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving Them and Their Idols",
          "bn": "তাদের ও তাদের মূর্তি ছেড়ে"
        },
        "p": [
          {
            "en": "What did the withdrawal include? At-Tabari fills it in: when Ibrahim withdrew from his people and from the worship of the idols they served besides Allah. Al-Muyassar keeps both objects in view, saying that he parted from them and from their gods, the ones they worshipped in place of Allah. The leaving, then, was not only of persons. It was of persons and of a whole apparatus of false worship at once, the family he loved and the religion he could no longer share bound up so tightly that to keep one he had to let go of the other.",
            "bn": "সরে যাওয়ার মধ্যে কী কী ছিল? তাবারী বিষয়টা খুলে বলেন: ইবরাহীম (আঃ) সরে গেলেন তাঁর কওম থেকে, আর আল্লাহকে বাদ দিয়ে তারা যেসব মূর্তির ইবাদত করত, সেই ইবাদত থেকে। মুয়াসসারও দুটো দিকই সামনে রাখেন: তিনি তাদের ছেড়ে গেলেন, ছেড়ে গেলেন তাদের সেই উপাস্যদেরও, আল্লাহর বদলে যাদের তারা পূজা করত। অর্থাৎ শুধু কিছু মানুষকে ছাড়া নয়। একসঙ্গে ছাড়তে হলো মানুষগুলোকে আর মিথ্যা উপাসনার গোটা ব্যবস্থাটাকে। যে পরিবারকে তিনি ভালোবাসতেন, আর যে ধর্মে তিনি আর তাদের সঙ্গী হতে পারছিলেন না, দুটো এমন শক্ত করে জড়ানো ছিল যে একটাকে রাখতে গেলে অন্যটাকে ছাড়তেই হতো।"
          },
          {
            "en": "This was iʿtizal, a deliberate stepping aside for the sake of faith, not a falling-out over property or wounded pride. Ibrahim (AS) had brought his father knowledge and warning and had been met with rejection and the threat of stones. Withdrawing was the last move left to a man set on keeping his religion when the people nearest to him would not keep it with him. Yet he did not curse them as he went. The verse just before shows him leaving with a greeting of peace on his lips and a prayer still there for the very father who had driven him away.",
            "bn": "এ ছিল ইতিযাল, ঈমানের খাতিরে ইচ্ছে করে সরে দাঁড়ানো, সম্পত্তি বা আহত অহংকার নিয়ে ঝগড়া নয়। ইবরাহীম (আঃ) বাবার কাছে এনেছিলেন জ্ঞান আর সতর্কবার্তা, বিনিময়ে পেয়েছিলেন প্রত্যাখ্যান আর পাথরের হুমকি। কাছের মানুষগুলো যখন তাঁর সঙ্গে ধর্ম রাখল না, তখন ধর্ম আঁকড়ে রাখতে চাওয়া মানুষটার হাতে সরে যাওয়া ছাড়া আর কিছু বাকি ছিল না। তবু যাওয়ার সময় তিনি তাদের অভিশাপ দেননি। ঠিক আগের আয়াতই দেখায়, তিনি বেরিয়ে যাচ্ছেন ঠোঁটে সালাম নিয়ে, আর যে বাবা তাঁকে তাড়িয়ে দিল তার জন্য তখনো দোয়া রেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Left For Allah",
          "bn": "আল্লাহর জন্য যা ছাড়া হয়"
        },
        "p": [
          {
            "en": "Before he names the gift, as-Sa'di pauses on the cost. Leaving one's homeland, one's familiar surroundings, one's family and one's people, he writes, is among the hardest things the soul can bear, for many well-known reasons. Among them is that a person is cut off from the very people through whom he feels strong and by whom his numbers are swelled. To walk away alone is to give up not merely a place but the whole sense of standing backed by a crowd. That is the weight this verse is about to lift off him.",
            "bn": "দানের কথায় যাওয়ার আগে সা'দী একটু থামেন, এই ছেড়ে আসার দাম কত চড়া তা নিয়ে। তিনি লেখেন, নিজের দেশ, চেনা পরিবেশ, পরিবার আর কওম ছেড়ে যাওয়া মানুষের মনের পক্ষে সবচেয়ে কঠিন কাজগুলোর একটি, আর এর পেছনে বহু জানা কারণ আছে। তার একটি হলো, মানুষ তখন সেই আপনজনদের থেকে বিচ্ছিন্ন হয়ে পড়ে, যাদের নিয়ে সে নিজেকে শক্তিশালী মনে করে, যাদের কারণে তার দল ভারী হয়। একা বেরিয়ে পড়া মানে কেবল একটা জায়গা ছাড়া নয়; পেছনে লোকবল আছে, এই ভরসাটুকুও ছেড়ে দেওয়া। এ আয়াত এখন তাঁর কাঁধ থেকে ঠিক এই বোঝাটাই নামিয়ে দিতে চলেছে।"
          },
          {
            "en": "Then as-Sa'di states the rule the whole story turns on: whoever leaves a thing for the sake of Allah, Allah replaces it for him with something better than it. Ibrahim (AS) had left his people, so Allah gave him a family. Ma'arif al-Qur'an makes the same point plainly: when Ibrahim left his home, his family and their idols, Allah rewarded him with a son to make up for what he had lost, and it was revealed that this son would live long and himself father a son. The loss was real, and the compensation was just as real.",
            "bn": "তারপর সা'দী সেই নিয়মটা বলেন, গোটা কাহিনি যার উপর ঘোরে: যে আল্লাহর জন্য কিছু ছাড়ে, আল্লাহ তাকে তার বদলে আরও ভালো কিছু দেন। ইবরাহীম (আঃ) কওম ছেড়েছিলেন, তাই আল্লাহ তাঁকে দিলেন এক পরিবার। মাআরিফুল কুরআনও সোজা ভাষায় একই কথা বলে: ইবরাহীম (আঃ) যখন ঘর, পরিবার আর তাদের মূর্তিগুলো ছেড়ে এলেন, তখন তিনি যা হারিয়েছিলেন তা পুষিয়ে দিতে আল্লাহ তাঁকে এক পুত্র দিলেন। সেই সঙ্গে জানিয়ে দেওয়া হলো, এই পুত্র দীর্ঘ আয়ু পাবেন, আর নিজেও এক পুত্রের বাবা হবেন। হারানোটা যেমন সত্যি ছিল, পুষিয়ে দেওয়াটাও ঠিক ততটাই সত্যি।"
          },
          {
            "en": "Notice the shape of this exchange. Ibrahim (AS) gave up what he could see and hold, a household already gathered around him, for the sake of a Lord he could not see at all. What came back to him was not paid in the same coin but in a far better one: not the household he had left, which had turned against him, but a household of prophets who would carry his faith forward through the ages. The verse does not promise that every loss is repaid in kind. It promises the thing under the story: that nothing handed over to Allah is ever handed into nothing.",
            "bn": "এই লেনদেনের ধরনটা খেয়াল করুন। যা চোখে দেখা যায়, হাতে ধরা যায়, ইবরাহীম (আঃ) তা ছেড়েছিলেন: চারপাশে গড়ে ওঠা নিজের সংসার। ছেড়েছিলেন এমন এক রবের জন্য, যাঁকে চোখে দেখাই যায় না। বদলে তিনি যা পেলেন, তা একই জিনিসে শোধ নয়, তার চেয়ে অনেক বড় কিছু। যে পরিবার তাঁর বিরুদ্ধে দাঁড়িয়েছিল সেটা ফেরত নয়, বরং নবীদের এক পরিবার, যাঁরা যুগ যুগ ধরে তাঁর ঈমান বয়ে নিয়ে যাবেন। আয়াত এমন কথা দেয় না যে প্রতিটি ক্ষতি একই জিনিসে পূরণ হবে। আয়াতের ওয়াদা কাহিনির গভীরের কথাটা: আল্লাহর হাতে যা তুলে দেওয়া হয়, তা কখনো বৃথা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Consoling the Solitude",
          "bn": "একাকীত্বে সান্ত্বনা"
        },
        "p": [
          {
            "en": "The commentators dwell on the tenderness inside the reward. At-Tabari says that Allah consoled his loneliness at being parted from them, and gave him in their place those who were better and nobler in Allah's sight. Al-Baghawi echoes it: We consoled his loneliness and gladdened his eye with children honoured before Allah. Both read the gift not as a bare making-up of numbers but as a healing of the particular wound the leaving had opened, the ache of a man suddenly left without any of his own around him.",
            "bn": "এই প্রতিদানের ভেতরে যে কোমলতা আছে, তাফসীরকারেরা সেখানে থামেন। তাবারী বলেন, কওম থেকে বিচ্ছিন্ন হওয়ার একাকীত্বে আল্লাহ তাঁকে সান্ত্বনা দিলেন, আর তাদের জায়গায় দিলেন এমন মানুষ, যাঁরা আল্লাহর কাছে তাদের চেয়ে ভালো আর বেশি সম্মানিত। বাগভীও একই সুরে বলেন: আমি তাঁর একাকীত্বে সান্ত্বনা দিলাম আর আল্লাহর কাছে সম্মানিত সন্তান দিয়ে তাঁর চোখ জুড়ালাম। দুজনের কাছেই এই দান শুধু সংখ্যা পূরণ নয়। ছেড়ে আসার ফলে যে বিশেষ ক্ষতটা তৈরি হয়েছিল, এ দান সেটাকে সারিয়ে তোলা: হঠাৎ আপন কেউ পাশে না থাকার যে যন্ত্রণা, তার উপশম।"
          },
          {
            "en": "Al-Qurtubi carries a narration to the same effect, reported from Ibn Abbas and others: Allah consoled his loneliness with a child. It is a small phrase, but it fixes the meaning of the whole verse. The gift was measured out to the size of the loss. Ibrahim (AS) had lost the company of a father and of a people; what he was handed first was company again, a son, and then that son's son, so that the house left empty by his faith began at once to fill with a faith of its own.",
            "bn": "কুরতুবী একই অর্থের একটি বর্ণনা আনেন, ইবন আব্বাস ও অন্যদের থেকে বর্ণিত: আল্লাহ এক সন্তান দিয়ে তাঁর একাকীত্বে সান্ত্বনা দিলেন। কথাটা ছোট, তবে গোটা আয়াতের মানে এটাই ঠিক করে দেয়। দান মাপা হয়েছিল ক্ষতির মাপ ধরে। ইবরাহীম (আঃ) হারিয়েছিলেন এক বাবা আর এক কওমের সঙ্গ। তাঁকে প্রথমে যা দেওয়া হলো তা আবার সেই সঙ্গ, এক পুত্র, তারপর সেই পুত্রের পুত্র, যাতে ঈমানের কারণে খালি হয়ে যাওয়া ঘর সঙ্গে সঙ্গে নিজের ঈমানে ভরতে শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Isaac and Jacob",
          "bn": "কেন ইসহাক ও ইয়াকুব"
        },
        "p": [
          {
            "en": "One name is missing here, and it is worth pausing over. Ismail (AS), Ibrahim's firstborn, is not mentioned in this verse; he is honoured on his own a few lines later, at 19:54. Why name Ishaq and Yaʿqub and leave him out? Al-Baghawi points to the timing of the gift. Ibrahim, he says, went out as a migrant, and it was after that migration that Allah gave him Ishaq and Yaʿqub. The two named in this verse are, on Baghawi's reading, the children who came to him once he had already left.",
            "bn": "এখানে একটি নাম অনুপস্থিত, আর সেটার দিকে একটু থামা দরকার। ইসমাঈল (আঃ), ইবরাহীম (আঃ)-এর প্রথম সন্তান, এ আয়াতে নেই। তাঁকে আলাদা করে সম্মান দেওয়া হয়েছে কয়েক লাইন পরে, ১৯:৫৪ আয়াতে। তবে ইসহাক (আঃ) আর ইয়াকুব (আঃ)-এর নাম নিয়ে তাঁকে বাদ কেন? বাগভী দানের সময়ের দিকে ইঙ্গিত করেন। ইবরাহীম (আঃ), তিনি বলেন, বেরিয়ে গেলেন মুহাজির হয়ে, আর সেই হিজরতের পরেই আল্লাহ তাঁকে দিলেন ইসহাক (আঃ) আর ইয়াকুব (আঃ)-কে। এ আয়াতে নাম-নেওয়া দুজন, বাগভীর পড়ায়, সেই সন্তান যারা আগেই ছেড়ে আসার পরে তাঁর কাছে এসেছিল।"
          },
          {
            "en": "Ibn Kathir gives a second reason drawn from the wording itself. Allah mentioned only Ishaq and Yaʿqub here, he says, to show that He raised up prophets from among Ibrahim's own descendants and successors, and did so within Ibrahim's lifetime, so that his eyes were gladdened by them while he still lived. On this reading the two names are chosen to make a point about the line: prophethood did not merely follow Ibrahim (AS) at some distance in time, it was already running in his own house in his own days.",
            "bn": "ইবন কাসীর শব্দ থেকেই দ্বিতীয় একটি কারণ বের করেন। তিনি বলেন, আল্লাহ এখানে শুধু ইসহাক (আঃ) আর ইয়াকুব (আঃ)-এর নাম নিয়েছেন এটা দেখাতে যে তিনি ইবরাহীম (আঃ)-এর নিজের বংশধর ও উত্তরসূরিদের মধ্য থেকেই নবী তুলে এনেছেন, আর তা করেছেন ইবরাহীম (আঃ)-এর জীবদ্দশাতেই, যাতে বেঁচে থাকতেই তাঁদের দেখে তাঁর চোখ জুড়ায়। এই ব্যাখ্যায় নাম দুটো বেছে নেওয়া হয়েছে বংশধারা সম্পর্কে একটা কথা বোঝাতে: নবুয়ত ইবরাহীম (আঃ)-এর অনেক পরে কোনো এক সময় তাঁর বংশে এসেছে, ব্যাপারটা এমন নয়; তাঁর নিজের জীবদ্দশায়, তাঁর নিজের ঘরেই তা চালু হয়ে গিয়েছিল।"
          },
          {
            "en": "It is worth being exact about what the commentaries consulted here do and do not say. They explain the naming through the migration and through this lineage of prophethood arriving in Ibrahim's lifetime. They do not, in the texts consulted here, rest it on the point that Ismail was left in Makkah while Ishaq's line settled elsewhere. What can be said with confidence is only what they actually say: Ismail (AS) has his own place in the surah, and this verse is turned toward the two who came to Ibrahim after the leaving.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো কী বলে আর কী বলে না, তা ঠিকঠাক বলা দরকার। সেগুলো নামকরণটা ব্যাখ্যা করে হিজরত দিয়ে, আর ইবরাহীম (আঃ)-এর জীবদ্দশায় নবুয়তের এই ধারা শুরু হওয়া দিয়ে। এই যুক্তির উপর সেগুলো ভর দেয় না যে ইসমাঈল (আঃ) মক্কায় থেকে গিয়েছিলেন আর ইসহাক (আঃ)-এর বংশ অন্যত্র থিতু হয়েছিল। নিশ্চিত করে কেবল ততটুকুই বলা যায়, যতটুকু তাফসীরগুলো আসলে বলে: সূরায় ইসমাঈল (আঃ)-এর নিজের আলাদা জায়গা আছে, আর এ আয়াতের নজর সেই দুজনের দিকে, যাঁরা ছেড়ে আসার পরে ইবরাহীম (আঃ)-এর কাছে এসেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Son and Grandson",
          "bn": "পুত্র ও পৌত্র"
        },
        "p": [
          {
            "en": "Who exactly are the two? Ibn Kathir spells out the relation: Ishaq is Ibrahim's son, and Yaʿqub is Ishaq's son, which makes Yaʿqub Ibrahim's grandson. He supports it from elsewhere in the Qur'an, where Yaʿqub is named as a grandson given over and above the son, in 21:72, and where the promise reads that after Ishaq there came Yaʿqub, in 11:71. So the single gift of this verse reaches across two generations at once, a son and, through that son, a grandson.",
            "bn": "এই দুজন আসলে কারা? ইবন কাসীর সম্পর্কটা খুলে বলেন: ইসহাক (আঃ) ইবরাহীম (আঃ)-এর পুত্র, আর ইয়াকুব (আঃ) ইসহাক (আঃ)-এর পুত্র, ফলে ইয়াকুব (আঃ) হলেন ইবরাহীম (আঃ)-এর পৌত্র। কুরআনের অন্য জায়গা থেকেও তিনি এর সমর্থন আনেন: ২১:৭২ আয়াতে ইয়াকুব (আঃ)-কে পুত্রের উপরি পাওনা হিসেবে পৌত্র বলে উল্লেখ করা হয়েছে, আর ১১:৭১ আয়াতের সুসংবাদে আছে, ইসহাক (আঃ)-এর পরে ইয়াকুব (আঃ)। তাই এ আয়াতের একটিমাত্র দান একসঙ্গে দুই প্রজন্ম ছুঁয়ে যায়: এক পুত্র, আর সেই পুত্রের মাধ্যমে এক পৌত্র।"
          },
          {
            "en": "Ibn Kathir adds that there is no disagreement at all that Ishaq is the father of Yaʿqub, and points to the plain text of the Qur'an in 2:133, where Yaʿqub, near death, gathers his sons and asks what they will worship after him, and they answer: the God of your fathers, Ibrahim and Ismail and Ishaq. The verse settles the family tree from Yaʿqub's own mouth, and with it the shape of the gift Ibrahim received. He was given not a single prophet but the head of a whole prophetic line.",
            "bn": "ইবন কাসীর আরও বলেন, ইসহাক (আঃ)-ই যে ইয়াকুব (আঃ)-এর বাবা, এতে কোনো মতভেদই নেই। তিনি দেখিয়ে দেন ২:১৩৩ আয়াতের স্পষ্ট বক্তব্য: মৃত্যুর সময় ঘনিয়ে এলে ইয়াকুব (আঃ) ছেলেদের ডেকে জিজ্ঞেস করেন, আমার পরে তোমরা কার ইবাদত করবে? তারা জবাব দেয়: আপনার পিতৃপুরুষ ইবরাহীম, ইসমাঈল আর ইসহাকের ইলাহের। ইয়াকুব (আঃ)-এর নিজের মুখেই এ আয়াত বংশধারাটা নিশ্চিত করে দেয়, আর সেই সঙ্গে ইবরাহীম (আঃ) যে দান পেয়েছিলেন তার রূপটাও। তিনি পেয়েছিলেন শুধু একজন নবী নয়, গোটা এক নবী-বংশের সূচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "And Each a Prophet",
          "bn": "আর প্রত্যেকে নবী"
        },
        "p": [
          {
            "en": "Then the closing clause: wa kullan jaʿalna nabiyyan, and each of them We made a prophet. At-Tabari notices the grammar. Allah said nabiyyan, a prophet, in the singular, rather than anbiyaa, prophets, in the plural, because the word kull, each, is itself singular in form and governs what follows it. That small choice keeps the eye on them singly. It is not a crowd being labelled from a distance; it is each of them, on his own, raised to prophethood by name.",
            "bn": "তারপর শেষ অংশ: ওয়া কুল্লান জাআলনা নাবিয়্যা, আর তাদের প্রত্যেককে আমি নবী করলাম। তাবারী এখানকার ব্যাকরণ লক্ষ করেন। আল্লাহ বলেছেন নাবিয়্যান, একবচনে 'একজন নবী'; বহুবচনে আম্বিয়া, 'নবীগণ', বলেননি। কারণ কুল্ল, অর্থাৎ 'প্রত্যেক', শব্দটা নিজেই গঠনে একবচন, আর পরের শব্দকেও সেভাবেই চালায়। এই ছোট্ট বাছাইটুকু নজর রাখে প্রত্যেকের উপর আলাদা করে। দূর থেকে একটা দলের গায়ে নাম সেঁটে দেওয়া হচ্ছে না; প্রত্যেককে আলাদাভাবে, নাম ধরে, নবুয়তের মর্যাদায় তোলা হচ্ছে।"
          },
          {
            "en": "As-Sa'di draws out the honour in it. What Ibrahim received, he says, was the gift of these righteous ones, messengers sent to people, whom Allah singled out with His revelation, chose for His message, and selected out of all the worlds. Read against the opening of the same verse, the contrast is stark. A man walks away from his people carrying nothing, and what is placed in his hands in return is a lineage that Allah Himself picks out of the whole of creation to carry His word.",
            "bn": "সা'দী এখানে সম্মানের দিকটা খুলে দেখান। তিনি বলেন, ইবরাহীম (আঃ) পেয়েছিলেন এই নেককার মানুষদের দান: মানুষের কাছে পাঠানো রাসূল, যাঁদের আল্লাহ নিজের ওহি দিয়ে আলাদা করেছেন, নিজের রিসালাতের জন্য মনোনীত করেছেন, আর গোটা জগতের মধ্য থেকে বাছাই করেছেন। একই আয়াতের শুরুটার পাশে রেখে পড়লে তফাতটা চোখে লাগে। একজন মানুষ খালি হাতে নিজের কওম ছেড়ে চলে গেলেন, আর বদলে তাঁর হাতে এল এমন এক বংশধারা, যাকে আল্লাহ নিজে গোটা সৃষ্টির মধ্য থেকে বেছে নিয়েছেন তাঁর বাণী বহনের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration of the Line",
          "bn": "বংশধারার হাদিস"
        },
        "p": [
          {
            "en": "Ibn Kathir finds a further point in the clause. Had Yaʿqub not already been a prophet in Ibrahim's lifetime, he argues, the promise here would not have stopped at him; Yusuf, Yaʿqub's own son, was a prophet too, and yet he is not named in this verse. The naming of Ishaq and Yaʿqub alone, and the stopping there, is itself evidence that both of them were prophets within Ibrahim's own days. To seal the point, Ibn Kathir turns to a hadith about this very line of fathers and sons.",
            "bn": "এই অংশে ইবন কাসীর আরেকটা সূক্ষ্ম কথা খুঁজে পান। তাঁর যুক্তি: ইবরাহীম (আঃ)-এর জীবদ্দশাতেই যদি ইয়াকুব (আঃ) নবী না হতেন, তবে এখানকার ওয়াদা তাঁর কাছে এসে থামত না। ইয়াকুব (আঃ)-এর নিজের ছেলে ইউসুফ (আঃ)-ও তো নবী ছিলেন, অথচ এ আয়াতে তাঁর নাম নেই। শুধু ইসহাক (আঃ) আর ইয়াকুব (আঃ)-এর নাম নিয়ে সেখানেই থেমে যাওয়াটাই প্রমাণ করে যে দুজনেই ইবরাহীম (আঃ)-এর জীবদ্দশাতেই নবী ছিলেন। কথাটা পাকা করতে ইবন কাসীর বাবা-ছেলের এই ধারা নিয়ে একটি হাদিস আনেন।"
          },
          {
            "en": "The hadith is recorded in Sahih al-Bukhari, number 3353. Abu Huraira relates that the people asked, Messenger of Allah, who is the most honourable of people? He said, the most God-fearing of them. They said, this is not what we are asking you. He said: then Yusuf, the prophet of Allah, the son of the prophet of Allah, the son of the prophet of Allah, the son of the khalil of Allah, that is Yusuf son of Yaʿqub son of Ishaq son of Ibrahim. Ibn Kathir cites it as agreed upon between the two Shaykhs, and it is sound.",
            "bn": "হাদিসটি সহীহ বুখারীতে আছে, নম্বর ৩৩৫৩। আবু হুরায়রা (রাঃ) বর্ণনা করেন, লোকেরা জিজ্ঞেস করল, হে আল্লাহর রাসূল, মানুষের মধ্যে সবচেয়ে সম্মানিত কে? তিনি ﷺ বললেন, তাদের মধ্যে যে আল্লাহকে সবচেয়ে বেশি ভয় করে। তারা বলল, আমরা আপনাকে এ কথা জিজ্ঞেস করছি না। তিনি ﷺ বললেন: তাহলে ইউসুফ, আল্লাহর নবী, আল্লাহর নবীর পুত্র, আল্লাহর নবীর পুত্র, আল্লাহর খলিলের পুত্র; অর্থাৎ ইউসুফ ইবনে ইয়াকুব ইবনে ইসহাক ইবনে ইবরাহীম। ইবন কাসীর একে দুই শায়খের মুত্তাফাক আলাইহি হাদিস বলে উল্লেখ করেন, আর হাদিসটি সহীহ।"
          }
        ]
      }
    ]
  },
  "19:52": {
    "sections": [
      {
        "h": {
          "en": "Two Verbs, One Meeting",
          "bn": "দুই ক্রিয়া, এক সাক্ষাৎ"
        },
        "p": [
          {
            "en": "Seven Arabic words make up this verse, and two verbs carry them: nadaynahu, We called him, and qarrabnahu, We brought him near. Both are spoken in the divine We, and both have Musa (AS) as their object. Between the two verbs stands a place, the right side of the Tur. At the end stands one word describing him as he was drawn close: najiyya. The verse follows 19:51, which introduces him as chosen, a messenger and a prophet. That verse is not treated here, but it tells the listener who it is that is called.",
            "bn": "আয়াতটি আরবিতে সাতটি শব্দের, আর শব্দগুলোর ভার বইছে দুটি ক্রিয়া: নাদাইনাহু, আমি তাকে ডাকলাম, আর কাররাবনাহু, আমি তাকে কাছে টেনে নিলাম। দুটিই আল্লাহর নিজের 'আমি' রূপে বলা, আর দুটিরই কর্ম মূসা (আঃ)। দুই ক্রিয়ার মাঝে আছে একটি জায়গা, তূরের ডান পাশ। শেষে একটিমাত্র শব্দ, নাজিয়্যা, যা কাছে টেনে নেওয়ার মুহূর্তে তাঁর অবস্থা জানায়। এর আগের আয়াত ১৯:৫১ তাঁকে পরিচয় করায় মনোনীত, রাসূল ও নবী হিসেবে। সে আয়াত এখানে আলোচ্য নয়, তবে কাকে ডাকা হচ্ছে, শ্রোতা সেখান থেকেই জানে।"
          },
          {
            "en": "Surah Maryam's roll of prophets often names a man and then praises a quality in him: Isma'il (AS) true to his promise in 19:54, Idris (AS) a man of truth in 19:56. Here the praise takes another shape. Nothing that Musa (AS) did is recorded. What is recorded is what was done to him: he was called, and he was brought near. Al-Baghawi and al-Qurtubi set the scene on his journey from Madyan; Ibn Kathir at the moment he went towards a fire. The next verse, 19:53, turns to the gift of his brother. This one stays with the meeting itself.",
            "bn": "সূরা মারইয়ামের নবীদের তালিকায় প্রায়ই একজনের নাম নিয়ে তাঁর কোনো গুণের প্রশংসা করা হয়। যেমন ১৯:৫৪-এ ইসমাঈল (আঃ) ওয়াদা রক্ষায় সত্যবাদী, ১৯:৫৬-এ ইদরীস (আঃ) সত্যনিষ্ঠ। এখানে প্রশংসার ধরন আলাদা। মূসা (আঃ) নিজে কী করেছিলেন, তার কোনো উল্লেখ নেই। উল্লেখ আছে তাঁর সঙ্গে কী করা হয়েছিল: তাঁকে ডাকা হয়েছিল, তাঁকে কাছে টেনে নেওয়া হয়েছিল। বাগাভী ও কুরতুবী ঘটনাটিকে রাখেন মাদইয়ান থেকে তাঁর আসার পথে। ইবন কাসীর রাখেন সেই মুহূর্তে, যখন তিনি একটা আগুনের দিকে এগিয়ে যাচ্ছিলেন। পরের আয়াত ১৯:৫৩ চলে যায় ভাইকে দান করার প্রসঙ্গে। এ আয়াত থেমে থাকে সাক্ষাতের মুহূর্তটিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Right Side Is Meant",
          "bn": "ডান পাশ, কার দিক থেকে"
        },
        "p": [
          {
            "en": "Min janibi t-turi l-aymani: from the side of the Tur, the right. At-Tabari glosses the first words as the direction of the mountain, then says that al-ayman means the right of Musa (AS), because a mountain has no right and no left. It is the way one says that someone stood to the right of the qibla or to its left. He adds that the people of interpretation said much the same, and cites Qatada with his chain: the right side of the mountain. Qatada restates the wording, putting jabal in place of Tur, and at-Tabari counts him in support.",
            "bn": "মিন জানিবিত তূরিল আইমান: তূরের পাশ থেকে, ডান দিকের। তাবারী প্রথম অংশের ব্যাখ্যা দেন পাহাড়ের দিক বলে। তারপর বলেন, আল-আইমান মানে মূসা (আঃ)-এর ডান দিক। কারণ পাহাড়ের নিজের কোনো ডান-বাম নেই। লোকে যেমন বলে, অমুক কিবলার ডানে দাঁড়াল বা বামে, কথাটা তেমনই। তিনি জানান, তাফসীরকারেরাও প্রায় একই কথা বলেছেন, আর সনদসহ কাতাদার উক্তি আনেন: পাহাড়ের ডান পাশ। কাতাদা আয়াতের শব্দই আবার বলেছেন, শুধু তূরের জায়গায় 'জাবাল' অর্থাৎ পাহাড় শব্দটি বসিয়ে। তাবারী তাঁকে নিজের মতের সমর্থনেই গণ্য করেন।"
          },
          {
            "en": "Al-Qurtubi follows, naming at-Tabari and others. In his account the tree stood on the side of the mountain to the right of Musa (AS) as he came from Madyan towards Egypt, and he repeats the reason: mountains have no right or left. Al-Baghawi too says Musa's right. The Muyassar renders it as the right-hand side of Mount Tur Sina' from Musa's position. Ma'arif al-Qur'an says the same in its own words: he had set out from Madyan, and as he approached the Tur it lay on his right.",
            "bn": "কুরতুবী একই পথে চলেন, তাবারী ও অন্যদের নাম নিয়ে। তাঁর বর্ণনায় গাছটি ছিল পাহাড়ের সেই পাশে, যা মাদইয়ান থেকে মিসরের দিকে আসার সময় মূসা (আঃ)-এর ডান দিকে পড়েছিল। কারণটাও তিনি আবার বলেন: পাহাড়ের ডান-বাম হয় না। বাগাভীও বলেন, মূসার ডান দিক। মুয়াসসার অর্থ করে এভাবে: মূসার অবস্থান থেকে তূর সাইনা পাহাড়ের ডান দিক। মাআরিফুল কুরআনও নিজের ভাষায় একই কথা বলে। তিনি মাদইয়ান থেকে যাত্রা করেছিলেন, আর তূরের কাছে পৌঁছালে পাহাড় পড়েছিল তাঁর ডানে।"
          },
          {
            "en": "Ibn Kathir fills in the scene. The side was the right of Musa (AS) when he went to fetch a firebrand from that fire. He saw it glowing, made for it, and found it on the right side of the Tur from where he stood, at the edge of the valley. Then, he says, Allah spoke to him: called him, brought him near and confided in him. The Qur'an tells the same scene elsewhere: the fire seen and the hope of a brand in 28:29, and in 28:30 a call from the right side of the valley, from the tree.",
            "bn": "ইবন কাসীর দৃশ্যটা পূর্ণ করেন। মূসা (আঃ) যখন ওই আগুন থেকে একটা জ্বলন্ত কাঠ আনতে গেলেন, এ পাশ ছিল তাঁর ডানে। তিনি আগুনটা জ্বলতে দেখলেন, সেদিকে রওনা দিলেন, আর নিজের অবস্থান থেকে তূরের ডান পাশে, উপত্যকার কিনারায় সেটা পেলেন। ইবন কাসীর বলেন, তখন আল্লাহ তাঁর সঙ্গে কথা বললেন: তাঁকে ডাকলেন, কাছে টানলেন, একান্তে কথা বললেন। কুরআন অন্য জায়গাতেও এই দৃশ্যের কথা বলে। ২৮:২৯ আয়াতে আছে আগুন দেখা আর জ্বলন্ত কাঠ আনার আশা, আর ২৮:৩০ আয়াতে উপত্যকার ডান পাশ থেকে, গাছ থেকে আসা ডাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Right as in Blessed",
          "bn": "ডান মানে বরকতময়"
        },
        "p": [
          {
            "en": "As-Sa'di gives two readings joined by 'or' and does not choose between them. The first is the familiar one: the right of Musa (AS) at that point in his journey. The second takes al-ayman from yumn, blessing, so that it means the more blessed side. He supports it with 27:8, the words Musa heard when he reached the fire: blessed is whoever is at the fire and whoever is around it. On this second reading the word names a quality of the place rather than a direction from the traveller.",
            "bn": "সা'দী দুটি অর্থ দেন, মাঝখানে 'অথবা' রেখে, আর কোনোটিকে বেছে নেন না। প্রথমটি পরিচিত অর্থ: যাত্রার ওই মুহূর্তে মূসা (আঃ)-এর ডান দিক। দ্বিতীয়টিতে আল-আইমান এসেছে ইউমন থেকে, যার অর্থ বরকত। তখন মানে দাঁড়ায় বেশি বরকতময় পাশ। এর সমর্থনে তিনি আনেন ২৭:৮, আগুনের কাছে পৌঁছে মূসা যে কথা শুনেছিলেন: বরকতময় সে, যে আছে আগুনের মধ্যে, আর যারা আছে তার চারপাশে। এই দ্বিতীয় পাঠে শব্দটি পথিকের দিক বোঝায় না। বোঝায় জায়গাটার একটি গুণ।"
          },
          {
            "en": "On the Tur itself the fetched commentaries say little, and this article goes no further than they do. Al-Baghawi calls it a mountain between Egypt and Madyan and adds, as something that is said, that its name was az-Zubayr. Ma'arif al-Qur'an calls it a famous mountain, Tur or Sinai, lying between Madyan and Egypt and still known by that name, one Allah has given a distinct position in many ways. The Muyassar names it Tur Sina'. At-Tabari says he has already explained the word at-Tur, and the disagreement over it, in an earlier place, and does not repeat it here.",
            "bn": "তূর পাহাড় নিয়ে সংগৃহীত তাফসীরগুলো বেশি কিছু বলে না, আর এ লেখাও তার বাইরে যায় না। বাগাভী একে বলেন মিসর ও মাদইয়ানের মাঝের একটি পাহাড়। সঙ্গে 'বলা হয়' কথাটি জুড়ে জানান, এর নাম ছিল যুবাইর। মাআরিফুল কুরআন বলে, এটি এক বিখ্যাত পাহাড়, তূর বা সিনাই নামে পরিচিত, মাদইয়ান ও মিসরের মাঝে অবস্থিত, আর আজও সেই নামেই চেনা। আল্লাহ একে নানা দিক থেকে বিশেষ মর্যাদা দিয়েছেন। মুয়াসসার নাম বলে তূর সাইনা। তাবারী জানান, তূর শব্দের অর্থ আর তা নিয়ে মতভেদের কথা তিনি আগেই অন্য জায়গায় বলে এসেছেন, তাই এখানে আর পুনরাবৃত্তি করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised Voice and Quiet Speech",
          "bn": "উঁচু ডাক, নিচু স্বরের কথা"
        },
        "p": [
          {
            "en": "As-Sa'di notices that the verse uses two different words for Allah's speaking to Musa (AS). Nida', calling, is the raised voice; naja', confiding, is speech below that. The verse names both: Musa was called, and then brought near and spoken with in confidence. As-Sa'di reads in this an affirmation that Allah speaks, and that His speech has kinds, a call and a confiding. He sets it down as a point of creed, against those who denied it.",
            "bn": "সা'দী লক্ষ করেন, মূসা (আঃ)-এর সঙ্গে আল্লাহর কথা বলার জন্য আয়াতে দুটি আলাদা শব্দ এসেছে। নিদা মানে ডাক, উঁচু আওয়াজ। নাজা মানে একান্ত আলাপ, তার চেয়ে নিচু স্বরের কথা। আয়াতে দুটিই আছে। মূসাকে ডাকা হয়েছিল, তারপর কাছে টেনে নিয়ে তাঁর সঙ্গে চুপিচুপি কথা বলা হয়েছিল। সা'দী এখান থেকে প্রমাণ করেন যে আল্লাহ কথা বলেন, আর তাঁর কথার নানা ধরন আছে: ডাক, আর একান্ত আলাপ। কথাটি তিনি লেখেন আকীদার বিষয় হিসেবে, যারা একে অস্বীকার করেছে তাদের বিপরীতে।"
          },
          {
            "en": "The Muyassar says the same in fewer words: We brought him near and honoured him with Our confiding speech to him, and in this is the affirmation of the attribute of speech for Allah, as befits His majesty and perfection. That closing phrase marks the boundary these commentators keep. They affirm what the verse states, that He called and that He confided, and none of the fetched texts describes how. The Qur'an makes the same affirmation in 7:144, where Musa (AS) is told that he was chosen over the people with My messages and My words.",
            "bn": "মুয়াসসার একই কথা বলে আরও সংক্ষেপে: আমি তাকে কাছে টেনে নিলাম এবং তার সঙ্গে আমার একান্ত আলাপের মাধ্যমে তাকে সম্মানিত করলাম। এতে প্রমাণ আছে যে কালাম, অর্থাৎ কথা বলা, আল্লাহর একটি সিফাত, যেভাবে তা তাঁর মহিমা ও পূর্ণতার উপযুক্ত। শেষ কথাটিই এই তাফসীরকারদের সীমারেখা। আয়াত যা বলে, তাঁরা তা মেনে নেন: তিনি ডেকেছেন, তিনি একান্তে কথা বলেছেন। কীভাবে, সে বর্ণনা সংগৃহীত কোনো লেখায় নেই। কুরআন একই কথা বলে ৭:১৪৪ আয়াতে। সেখানে মূসা (আঃ)-কে জানানো হয়, তাঁকে মানুষের মধ্য থেকে বেছে নেওয়া হয়েছে আমার রিসালাত ও আমার কালাম দিয়ে।"
          },
          {
            "en": "Al-Qurtubi adds a point of grammar and a short gloss. Najiyya, he says, stands in the accusative as a hal, a word describing the state of Musa (AS) at that moment, and he glosses it: We spoke to him without wahy. He does not expand on the phrase. The Qur'an, in 42:51, names three ways in which Allah speaks to a human being: by wahy, from behind a partition, or by sending a messenger. Read beside that verse, the gloss seems to set the speaking at the Tur apart from the first of the three, and says nothing further about its manner.",
            "bn": "কুরতুবী যোগ করেন ব্যাকরণের একটি কথা আর একটি ছোট ব্যাখ্যা। তাঁর মতে নাজিয়্যা শব্দটি 'হাল' হিসেবে নসবযুক্ত, অর্থাৎ শব্দটি ওই মুহূর্তে মূসা (আঃ)-এর অবস্থা জানায়। ব্যাখ্যায় তিনি বলেন: আমি তার সঙ্গে কথা বলেছি ওয়াহী ছাড়া। কথাটি তিনি আর খুলে বলেন না। কুরআন ৪২:৫১ আয়াতে মানুষের সঙ্গে আল্লাহর কথা বলার তিনটি পথ উল্লেখ করেছে: ওয়াহীর মাধ্যমে, পর্দার আড়াল থেকে, অথবা কোনো দূত পাঠিয়ে। ওই আয়াতের পাশে রেখে পড়লে মনে হয়, কুরতুবীর ব্যাখ্যা তূরের এই কথোপকথনকে প্রথম পথটি থেকে আলাদা করে। এর ধরন সম্পর্কে এর বেশি কিছু তিনি বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Confidant, or Saved by Truth",
          "bn": "অন্তরঙ্গ সঙ্গী, নাকি সত্যে রক্ষা"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss on najiyya is: We brought him close, confiding with him, just as people say that a man is another's nadim and munadim, his drinking companion, or his jalis and mujalis, his sitting companion. The form najiyy names a partner in the act. Al-Baghawi says the same and uses the same two comparisons, jalis and nadim. Ma'arif al-Qur'an explains it for its readers in three steps: najwa is a whisper, munajat is confidential talk, and najiyy is a confidant.",
            "bn": "নাজিয়্যা শব্দের ব্যাখ্যায় তাবারীর নিজের কথা: আমি তাকে কাছে টেনে নিলাম একান্ত আলাপের সঙ্গী হিসেবে। যেমন বলা হয়, অমুক তমুকের নাদীম ও মুনাদিম, অর্থাৎ পানাহারের সঙ্গী, কিংবা তার জালীস ও মুজালিস, অর্থাৎ পাশে বসার সঙ্গী। নাজিয়্যু শব্দের এই গঠন বোঝায়, কাজটিতে সে অংশীদার। বাগাভীও একই কথা বলেন, তুলনা দেন সেই দুটি শব্দেই, জালীস আর নাদীম। মাআরিফুল কুরআন পাঠকের জন্য তিনটি ধাপে বুঝিয়ে দেয়: নাজওয়া মানে ফিসফিস কথা, মুনাজাত মানে গোপন আলাপ, আর নাজিয়্যু মানে অন্তরঙ্গ বন্ধু।"
          },
          {
            "en": "Then at-Tabari records a different reading from Qatada, through 'Abd ar-Razzaq from Ma'mar: naja bi-sidqihi, he was saved by his truthfulness. Ibn Kathir cites the same words by the same route. Here najiyy is read in the sense of naja, to escape, and describes what Musa (AS) came away with, not the manner of the meeting. At-Tabari sets his own gloss first and leaves Qatada's without comment; Ibn Kathir lists it among the others without weighing it. The sources keep both readings, and this article settles neither.",
            "bn": "এরপর তাবারী কাতাদার একটি ভিন্ন ব্যাখ্যা উল্লেখ করেন, আবদুর রাযযাক থেকে মা'মারের সূত্রে: নাজা বিসিদকিহি, সে তার সত্যবাদিতার কারণে রক্ষা পেয়েছিল। ইবন কাসীরও একই সূত্রে একই কথা আনেন। এ পাঠে নাজিয়্যু শব্দটি নেওয়া হয়েছে 'নাজা' অর্থে, অর্থাৎ রক্ষা পাওয়া। তখন শব্দটি সাক্ষাতের ধরন বোঝায় না, বোঝায় মূসা (আঃ) সেখান থেকে কী নিয়ে ফিরলেন। তাবারী নিজের ব্যাখ্যা আগে রাখেন, কাতাদার কথার উপর কোনো মন্তব্য করেন না। ইবন কাসীরও অন্যদের সঙ্গে এটি উল্লেখ করেন, কোনোটিকে প্রাধান্য দেন না। উৎসগুলো দুই পাঠই রেখেছে, এ লেখাও কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Nearness Gave",
          "bn": "নৈকট্য যা দিয়েছিল"
        },
        "p": [
          {
            "en": "What was the nearness? Al-Baghawi cites Ibn 'Abbas: its meaning is that He brought him near and spoke to him, and the same passage explains the bringing near as His making him hear His speech. Al-Qurtubi records a second account under 'it is said': We brought him near to raise his standing, until We spoke to him. The Muyassar joins the two: brought near, and so honoured with confiding speech. Each of these explains the nearness by what it gave Musa (AS), a hearing and a rank, and none of them measures it.",
            "bn": "নৈকট্যটা কী ছিল? বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এর অর্থ, তিনি তাকে কাছে টেনে নিলেন এবং তার সঙ্গে কথা বললেন। একই অনুচ্ছেদে কাছে টানার ব্যাখ্যা দেওয়া হয়েছে এভাবে: তাকে নিজের কালাম শোনানো। কুরতুবী 'বলা হয়' কথাটি জুড়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: মর্যাদা বাড়ানোর জন্য তাকে কাছে টেনেছি, শেষে তার সঙ্গে কথা বলেছি। মুয়াসসার দুটিকে মিলিয়ে দেয়: কাছে টেনে নিয়ে একান্ত আলাপে সম্মানিত করা। প্রতিটি ব্যাখ্যাই নৈকট্যকে বোঝায় মূসা (আঃ) তা থেকে কী পেলেন সেই দিয়ে: শোনার সৌভাগ্য, আর মর্যাদা। কেউই একে মাপজোখ করেন না।"
          },
          {
            "en": "That is as far as these glosses go, and a sound place for the reader to stop. The verse says he was brought near; it gives no measure of place or distance, and no account of how. The call came from the side of the mountain, and the nearness came to him as speech heard. To affirm both as befits His majesty, in the Muyassar's phrase, is to take the verse at its word without filling in what it leaves unsaid.",
            "bn": "এ ব্যাখ্যাগুলো এর বেশি যায় না, আর পাঠকেরও এখানেই থেমে যাওয়া নিরাপদ। আয়াত বলে, তাঁকে কাছে টেনে নেওয়া হয়েছিল। কোনো জায়গা বা দূরত্বের মাপ সে দেয় না, কীভাবে ঘটেছিল তারও বিবরণ দেয় না। ডাক এসেছিল পাহাড়ের পাশ থেকে, আর নৈকট্য তাঁর কাছে এসেছিল শোনা কালাম হয়ে। মুয়াসসারের ভাষায়, আল্লাহর মহিমার উপযুক্তভাবে দুটিকেই মেনে নেওয়ার অর্থ আয়াতের কথাকে কথামতো গ্রহণ করা। আয়াত যা বলেনি, নিজের কল্পনা দিয়ে তা ভরাট না করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Relayed Without Grading",
          "bn": "মান যাচাই ছাড়া আসা বর্ণনা"
        },
        "p": [
          {
            "en": "Several early reports picture the nearness, and the commentators relay them, often with chains, but grade none. The best known is from Ibn 'Abbas, which at-Tabari carries through 'Ata' ibn as-Sa'ib from Sa'id ibn Jubayr: he was brought near until he heard the scratching of the pen. At-Tabari gives the same from Abu l-'Aliya and from Maysara, who adds 'on the Tablet'. Ibn Kathir quotes Ibn 'Abbas's report from at-Tabari, says that Mujahid, Abu l-'Aliya and others said the same, and explains that they meant the pen writing the Tawrah.",
            "bn": "আগের যুগের কয়েকটি বর্ণনা এই নৈকট্যের একটা ছবি আঁকে। তাফসীরকারেরা সেগুলো আনেন, বেশির ভাগই সনদসহ, কিন্তু কোনোটির মান নির্ধারণ করেন না। সবচেয়ে পরিচিতটি ইবন আব্বাস (রাঃ)-এর, যা তাবারী আনেন আতা ইবনুস সায়িব থেকে, তিনি সাঈদ ইবন জুবাইর থেকে: তাঁকে এত কাছে নেওয়া হয়েছিল যে তিনি কলমের খসখস আওয়াজ শুনতে পেলেন। তাবারী একই কথা আনেন আবুল আলিয়া ও মায়সারা থেকেও। মায়সারা যোগ করেন, লাওহে লেখার আওয়াজ। ইবন কাসীর তাবারী থেকে ইবন আব্বাস (রাঃ)-এর বর্ণনাটি উদ্ধৃত করে বলেন, মুজাহিদ, আবুল আলিয়া ও অন্যরাও এমন বলেছেন। তাঁর ব্যাখ্যায়, তাঁরা বুঝিয়েছেন তাওরাত লেখার কলম।"
          },
          {
            "en": "Others go further. At-Tabari has a report through Ibn Abi Najih, who says only 'I think it was from Mujahid', about veils of light and darkness between the heaven and the Throne; it ends with the request of Musa (AS) in 7:143. Ibn Kathir relays from as-Suddi that he was taken into the heaven and spoken to, and something similar from Mujahid. At-Tabari notes Shu'ba saying that Jibril took him up behind him. Al-Baghawi puts a raising above the veils under 'it is said'. Al-Qurtubi opens by placing the speaking on the eve of Friday, and names no source for it.",
            "bn": "কিছু বর্ণনা আরও দূর যায়। তাবারী ইবন আবী নাজীহ-এর সূত্রে একটি বর্ণনা আনেন, যেখানে বর্ণনাকারী নিজেই শুধু বলেন, 'আমার ধারণা এটা মুজাহিদ থেকে'। এর বিষয় আসমান ও আরশের মাঝে আলো আর অন্ধকারের পর্দা। বর্ণনাটি শেষ হয় ৭:১৪৩ আয়াতে মূসা (আঃ)-এর সেই আবেদনে। ইবন কাসীর সুদ্দী থেকে আনেন, তাঁকে আসমানে নিয়ে গিয়ে কথা বলা হয়েছিল, আর মুজাহিদ থেকেও কাছাকাছি কথা। তাবারী উল্লেখ করেন, শু'বা বলেছেন জিবরীল (আঃ) তাঁকে নিজের পেছনে বসিয়ে নিয়ে গিয়েছিলেন। বাগাভী পর্দাগুলোর উপরে তোলার কথা আনেন 'বলা হয়' দিয়ে। কুরতুবী শুরুতেই বলেন, কথা হয়েছিল জুমার রাতে, কিন্তু এর কোনো সূত্র জানান না।"
          },
          {
            "en": "Ibn Kathir also relays, from Ibn Abi Hatim, a report from 'Amr ibn Ma'dikarib about words addressed to Musa (AS) at that moment. It is not a saying of the Prophet ﷺ, and no grading is given for it. None of these reports is raised to the Prophet ﷺ, and none of the fetched commentaries attaches a sound hadith to this verse. Some of the reports place the nearness in the heaven, while Ibn Kathir, al-Qurtubi and al-Baghawi place the call at the mountain. They are set down here as what was relayed, and nothing in this article rests on them.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে আমর ইবন মা'দীকারিবের একটি বর্ণনাও আনেন। এর বিষয়, ওই মুহূর্তে মূসা (আঃ)-কে বলা কিছু কথা। এটি নবী ﷺ-এর বাণী নয়, আর এর কোনো মান নির্ধারণও করা হয়নি। এসব বর্ণনার একটিও নবী ﷺ পর্যন্ত পৌঁছায় না। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীসও যুক্ত করেনি। কিছু বর্ণনা নৈকট্যকে রাখে আসমানে, অথচ ইবন কাসীর, কুরতুবী ও বাগাভী ডাকের জায়গা বলেন পাহাড়। এগুলো এখানে রাখা হল শুধু বর্ণিত কথা হিসেবে। এ লেখার কোনো সিদ্ধান্ত এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "When His Words Are Recited",
          "bn": "যখন তাঁর কালাম পড়া হয়"
        },
        "p": [
          {
            "en": "Musa (AS) went towards the fire for his family's sake, hoping for a brand or some news, as 28:29 tells. What met him there was a call from his Lord, and then nearness. In 7:144 the gift is named, his being chosen with messages and words, and the instruction that follows it is plain: so take what I have given you and be among the grateful. What is asked of the one spoken to is to hold fast to the gift, and to be grateful.",
            "bn": "মূসা (আঃ) আগুনের দিকে গিয়েছিলেন পরিবারের জন্য, একটা জ্বলন্ত কাঠ বা কোনো খবর পাওয়ার আশায়, যেমনটি ২৮:২৯ আয়াতে আছে। সেখানে তাঁর সামনে এল তাঁর রবের ডাক, তারপর নৈকট্য। ৭:১৪৪ আয়াতে এই দানের নাম বলা হয়েছে: রিসালাত ও কালাম দিয়ে তাঁকে বেছে নেওয়া। তার পরের নির্দেশটিও স্পষ্ট: যা তোমাকে দিয়েছি তা গ্রহণ কর, আর শোকরগুজারদের অন্তর্ভুক্ত হও। যার সঙ্গে কথা বলা হল, তার কাছে চাওয়া হচ্ছে দুটি জিনিস। যা পেয়েছে তা শক্ত করে ধরে রাখা, আর তার জন্য শোকর আদায় করা।"
          },
          {
            "en": "The reader is not Musa (AS), and no one now is called as he was. Yet what Allah spoke has reached the reader in another form. The Qur'an, in 9:6, calls what is recited to a polytheist who seeks protection the words of Allah. When it is recited, it can be heard as address and not merely as sound. And the reader has a quiet speech of his own to offer: the low-voiced supplication between a servant and his Lord, which no one else needs to hear.",
            "bn": "পাঠক মূসা (আঃ) নন, আর এখন কাউকে তাঁর মতো করে ডাকা হয় না। তবু আল্লাহ যা বলেছেন, তা পাঠকের কাছে পৌঁছেছে অন্য রূপে। ৯:৬ আয়াতে কুরআন নিজেই বলে, আশ্রয়প্রার্থী মুশরিককে যা শোনানো হবে তা আল্লাহর কালাম। কাজেই কুরআন তিলাওয়াত হলে তা কেবল আওয়াজ হিসেবে নয়, নিজের প্রতি সম্বোধন হিসেবেও শোনা যায়। আর পাঠকের নিজেরও একান্ত কিছু বলার আছে: বান্দা ও তার রবের মাঝে নিচু স্বরের দোয়া, যা আর কারও শোনার দরকার নেই।"
          }
        ]
      }
    ]
  },
  "19:53": {
    "sections": [
      {
        "h": {
          "en": "After He Was Brought Near",
          "bn": "কাছে টেনে নেওয়ার পর"
        },
        "p": [
          {
            "en": "Surah Maryam moves like a roll-call of prophets, each one named and briefly praised. Just before this verse Moses (AS) is introduced: chosen, a messenger and a prophet, called from the right side of the mount and brought near for whispered speech (19:51 to 19:52). Ibn Kathir notes the ordering — after Abraham, the friend of God, the surah turns to al-Kalim, the one God spoke to directly. The listener naturally expects the account to continue with Moses himself. Instead the next line looks sideways, to someone standing beside him.",
            "bn": "সূরা মারইয়াম যেন নবীদের নাম ডেকে ডেকে এগোয়: একেকজনের নাম আসে, সঙ্গে দু-এক কথায় প্রশংসা। এ আয়াতের ঠিক আগে এসেছে মূসা (আঃ)-এর পরিচয়: তিনি মনোনীত, রাসূল ও নবী, তূর পাহাড়ের ডান দিক থেকে আল্লাহ তাঁকে ডেকেছেন আর একান্তে কথা বলার জন্য কাছে টেনে নিয়েছেন (১৯:৫১ ও ১৯:৫২)। ইবন কাসীর ক্রমটা ধরিয়ে দেন: আল্লাহর খলীল ইবরাহীম (আঃ)-এর পর সূরা আসে আল-কালীমের কথায়, যাঁর সঙ্গে আল্লাহ সরাসরি কথা বলেছেন। শ্রোতা স্বাভাবিকভাবেই ভাবে, এবার মূসা (আঃ)-কে নিয়েই কথা চলবে। অথচ পরের লাইনটা পাশ ফিরে তাকায়, তাঁর পাশে দাঁড়ানো একজনের দিকে।"
          },
          {
            "en": "That someone is his brother. The whole of verse 53 is seven words in Arabic: and We gave him, out of Our mercy, his brother Aaron, a prophet. It records no miracle of Moses, no sign before Pharaoh, no parting of a sea. It records a gift of company. In a passage crowded with a single man's honours, one whole line is spent on the man beside him, and on the fact that he too was made a prophet, not a mere assistant handed over for the errand.",
            "bn": "সেই একজন তাঁর ভাই। আরবিতে ৫৩ নম্বর আয়াতটি মাত্র সাত শব্দের: আর আমি নিজ রহমতে তাকে দান করলাম তার ভাই হারূনকে, নবী করে। এতে মূসার কোনো মুজিযার কথা নেই, ফেরাউনের সামনে কোনো নিদর্শনের কথা নেই, সাগর দুই ভাগ হওয়ার কথাও নেই। আছে শুধু একজন সঙ্গী দান করার কথা। যে অংশ একজন মানুষের সম্মানের বর্ণনায় ভরা, সেখানে পুরো একটা লাইন রাখা হলো তাঁর পাশের মানুষটির জন্য। আর জানিয়ে দেওয়া হলো, তিনিও নবী; কাজ সারার জন্য হাতে তুলে দেওয়া নিছক কোনো সহকারী নন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Brother, Given",
          "bn": "উপহার হয়ে আসা ভাই"
        },
        "p": [
          {
            "en": "The verb is wahabna, We gave, from the root of hiba, a gift. Ma'arif al-Qur'an, citing Mazhari, notes that hiba literally means a gift freely bestowed, and that because this very word is used here, Aaron (AS) came to be known as the Gift of God, hibatullah. Al-Baghawi makes the same connection: God answered Moses's prayer and sent Aaron, and for that reason He named him a gift to his brother. Aaron is not described as appointed or assigned. He is given.",
            "bn": "ক্রিয়াপদটি ওয়াহাবনা, অর্থাৎ আমি দান করলাম। এর মূলে আছে হিবা, মানে উপহার। মাআরিফুল কুরআন মাযহারীর বরাতে বলে, হিবার আক্ষরিক অর্থ খুশিমনে, বিনিময় ছাড়া দেওয়া দান। আর এখানে ঠিক এই শব্দটি এসেছে বলেই হারূন (আঃ) পরিচিত হলেন হিবাতুল্লাহ, অর্থাৎ আল্লাহর দান নামে। বাগাভীও একই সূত্র ধরেন: আল্লাহ মূসার দোয়া কবুল করে হারূনকে পাঠালেন, আর এ কারণেই তাঁকে ভাইয়ের জন্য দান বলে নাম দিলেন। হারূনকে নিয়োগ দেওয়া হয়েছে বা দায়িত্বে বসানো হয়েছে, এমন বলা হয়নি। তাঁকে দান করা হয়েছে।"
          },
          {
            "en": "The word also links this line to what came a few verses earlier. Of Abraham (AS) the surah had said, We gave him Isaac and Jacob, and each We made a prophet, and We gave them of Our mercy (19:49 to 19:50). The same generosity now reaches Moses. Where Abraham was given sons and grandsons, Moses is given a brother, his elder and now a partner in office. The gift is not always a new generation; sometimes it is the person already at your side, raised.",
            "bn": "এই শব্দটি এ লাইনকে কয়েক আয়াত আগের কথার সঙ্গেও জুড়ে দেয়। ইবরাহীম (আঃ) সম্পর্কে সূরা বলেছিল, আমি তাকে দান করলাম ইসহাক ও ইয়াকুব, প্রত্যেককে নবী করলাম, আর তাদের দিলাম আমার রহমত থেকে (১৯:৪৯ ও ১৯:৫০)। সেই একই দানশীলতা এবার মূসার কাছে পৌঁছাল। ইবরাহীম পেয়েছিলেন ছেলে ও নাতি; মূসা পেলেন একজন ভাই, বয়সে তাঁর চেয়ে বড়, আর এখন দায়িত্বেও অংশীদার। দান সবসময় নতুন প্রজন্ম হয়ে আসে না। কখনো তা আগে থেকেই আপনার পাশে থাকা মানুষটি, যাঁকে উপরে তুলে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of His Mercy",
          "bn": "তাঁর রহমত থেকে"
        },
        "p": [
          {
            "en": "The gift is qualified by two words that are easy to read past: min rahmatina, out of Our mercy. The help Moses received is not filed under strategy or reward but under mercy. The same phrase had just described what Abraham's line was given (19:50), so the surah is deliberate: a supportive companion for a hard task is one of the forms that mercy takes. It is not softer than mercy, and not less than it. A helper, here, is the mercy itself.",
            "bn": "দানের সঙ্গে দুটি শব্দ জুড়ে আছে, যা পড়ার সময় সহজেই চোখ এড়িয়ে যায়: মিন রাহমাতিনা, আমার রহমত থেকে। মূসা যে সাহায্য পেলেন, তা কৌশল বা পুরস্কারের খাতায় লেখা হয়নি, লেখা হয়েছে রহমতের খাতায়। একটু আগে ইবরাহীমের বংশধরদের দান নিয়েও ঠিক এই কথাটাই এসেছে (১৯:৫০)। তাই সূরা বুঝেশুনেই বলছে: কঠিন কাজে পাশে দাঁড়ানো একজন সঙ্গী রহমতেরই একটা রূপ। সে রহমতের চেয়ে হালকা কিছু নয়, কমও নয়। এখানে সাহায্যকারী মানুষটিই রহমত।"
          },
          {
            "en": "This reframes how we might think of the people who carry things with us. We are used to counting mercy in rescue and provision, the danger averted, the need met. The verse adds another column. The brother who shoulders half the errand, the companion who confirms you when you fear being called a liar, is listed by God under the same heading as rain and forgiveness. To be given a good partner is to have been shown mercy, whether or not it ever felt like a gift.",
            "bn": "যারা আমাদের সঙ্গে বোঝা বয়ে চলে, তাদের নিয়ে এ আয়াত নতুন করে ভাবায়। রহমত আমরা সাধারণত গুনি বিপদ থেকে উদ্ধার আর রিজিকে: বিপদ কেটে গেল, অভাব মিটল। আয়াত এখানে আরেকটা খাত যোগ করে। যে ভাই কাজের অর্ধেক নিজের কাঁধে নেয়, লোকে মিথ্যুক বলবে এই ভয়ের সময় যে সঙ্গী আপনার কথার সত্যতা স্বীকার করে, আল্লাহ তাকে বৃষ্টি আর মাগফিরাতের সঙ্গে একই শিরোনামে রাখেন। একজন ভালো সঙ্গী পাওয়া মানেই রহমত পাওয়া, তা কখনো উপহার বলে মনে হোক বা না হোক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Helper He Prayed For",
          "bn": "যে সহযোগী তিনি চেয়েছিলেন"
        },
        "p": [
          {
            "en": "Aaron was not an unrequested surprise. Al-Qurtubi and al-Baghawi both tie this gift to Moses's own prayer: appoint for me a minister from my family, Aaron my brother (Ta-Ha 20:29 to 20:30). Moses had named the man he wanted and named the reason, a heavy tongue, a hard errand, a fear of being disbelieved. Al-Baghawi says God answered that supplication and sent Aaron, and this is precisely why the verse calls him a gift. The gift has the shape of the request.",
            "bn": "হারূন না-চাইতে আসা কোনো চমক ছিলেন না। কুরতুবী ও বাগাভী দুজনেই এ দানকে মূসার নিজের দোয়ার সঙ্গে জুড়ে দেন: আমার পরিবার থেকে আমার জন্য একজন সহকারী করে দিন, আমার ভাই হারূনকে (তা-হা ২০:২৯ ও ২০:৩০)। মূসা যাঁকে চান, তাঁর নাম বলেছিলেন, কারণও বলেছিলেন: জবানে জড়তা, দায়িত্ব কঠিন, আর ভয়, লোকে তাঁকে বিশ্বাস করবে না। বাগাভী বলেন, আল্লাহ সেই দোয়া কবুল করে হারূনকে পাঠালেন, আর ঠিক এ কারণেই আয়াত তাঁকে দান বলে। যা চাওয়া হয়েছিল, দানটা হুবহু তারই মাপে এসেছে।"
          },
          {
            "en": "Ibn Kathir gathers the other places where the same answer is recorded. In one, Moses says, my brother Aaron is more eloquent than me in speech, so send him with me as a helper who confirms me; I fear they will deny me (al-Qasas 28:34). In another, God replies, you have been granted your request, O Moses (Ta-Ha 20:36). In a third, Moses pleads, so send for Aaron, I fear they will kill me (ash-Shu'ara 26:13 to 26:14). The single line here is the granting of all of it.",
            "bn": "একই জবাব কুরআনের আর যেসব জায়গায় এসেছে, ইবন কাসীর সেগুলো এক জায়গায় করেন। এক জায়গায় মূসা বলেন, আমার ভাই হারূন আমার চেয়ে স্পষ্ট করে কথা বলতে পারে, তাই তাকে আমার সাহায্যকারী করে আমার সঙ্গে পাঠান, সে আমার কথার সত্যতা স্বীকার করবে; আমার ভয় হয়, তারা আমাকে মিথ্যাবাদী বলবে (আল-কাসাস ২৮:৩৪)। আরেক জায়গায় আল্লাহ জবাব দেন, হে মূসা, তোমার চাওয়া তোমাকে দেওয়া হলো (তা-হা ২০:৩৬)। তৃতীয় জায়গায় মূসা মিনতি করেন, তাই হারূনের কাছেও বার্তা পাঠান; আমার ভয় হয়, তারা আমাকে হত্যা করবে (আশ-শুআরা ২৬:১৩ ও ২৬:১৪)। এখানকার এক লাইনেই এর সবকিছু মঞ্জুর হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleading for His Brother",
          "bn": "ভাইয়ের জন্য আরজি"
        },
        "p": [
          {
            "en": "There is something striking in what Moses asked for. He did not pray only for strength, or for the mission to be made lighter on himself. He prayed that his brother be raised, made a prophet alongside him, a sharer in the very office. Ibn Kathir reports that some of the early Muslims said no one in this world ever interceded for another with an intercession greater than Moses's plea for Aaron to be made a prophet. The ask was large, and it was for someone else.",
            "bn": "মূসা কী চেয়েছিলেন, সেখানে একটা ব্যাপার নজর কাড়ে। তিনি শুধু শক্তি চাননি, নিজের দায়িত্বটা হালকা করে দেওয়ার দোয়াও করেননি। তিনি চেয়েছেন তাঁর ভাইকে উপরে তোলা হোক, তাঁর পাশে নবী করা হোক, একই দায়িত্বের শরিক করা হোক। ইবন কাসীর জানান, সালাফদের কেউ কেউ বলেছেন: দুনিয়ায় কেউ কারও জন্য এর চেয়ে বড় সুপারিশ করেনি, যেমন সুপারিশ মূসা করেছিলেন হারূনকে নবী বানানোর জন্য। চাওয়াটা ছিল অনেক বড়, আর তা ছিল অন্য একজনের জন্য।"
          },
          {
            "en": "As-Sa'di reads the whole episode as among Moses's finest qualities, his goodness and his sincere counsel toward his brother. Moses wanted Aaron not beneath him but beside him, sharing his rank and his burden. It is a rare kind of ambition: to want the highest thing not for yourself alone but for the person nearest you, and then to press that request before God. The verse quietly praises whoever prays his brother upward rather than guarding the height for himself.",
            "bn": "সাদী গোটা ঘটনাটিকে পড়েন মূসার অন্যতম সেরা গুণ হিসেবে, ভাইয়ের প্রতি তাঁর ইহসান আর খাঁটি কল্যাণকামিতা। মূসা হারূনকে নিজের নিচে নয়, নিজের পাশে চেয়েছিলেন, তাঁর মর্যাদা আর বোঝা ভাগ করে নিতে। এ এক বিরল ধরনের আকাঙ্ক্ষা: সর্বোচ্চ জিনিসটা কেবল নিজের জন্য নয়, নিজের সবচেয়ে কাছের মানুষটির জন্যও চাওয়া, আর সে চাওয়া আল্লাহর সামনে পেশ করা। আয়াত চুপচাপ তাঁরই প্রশংসা করে, যিনি উচ্চতা আঁকড়ে না রেখে ভাইকেও উপরে ওঠার দোয়া করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Elder Who Followed",
          "bn": "বড় ভাই, তবু অনুগামী"
        },
        "p": [
          {
            "en": "A detail preserved by the commentators complicates the picture in a useful way. At-Tabari and Ibn Kathir both record, on the authority of Ibn Abbas, that Aaron was older than Moses. He was the elder brother, yet Moses is the one addressed, the one sent first, the one for whom Aaron is the gift and the helper. The narration adds that the meaning of the verse is that God granted Aaron his prophethood; the seniority of years did not decide the order of the mission.",
            "bn": "তাফসীরকারদের সংরক্ষিত একটি তথ্য ছবিটাকে একটু জটিল করে, আর সেই জটিলতা কাজেরই। তাবারী ও ইবন কাসীর দুজনেই ইবন আব্বাসের বরাতে লেখেন, হারূন বয়সে মূসার চেয়ে বড় ছিলেন। বড় ভাই তিনিই, তবু আল্লাহ সম্বোধন করেন মূসাকে, আগে পাঠান মূসাকেই, আর মূসার জন্যই হারূন দান ও সহায়। বর্ণনায় আরও আছে, আয়াতের অর্থ হলো আল্লাহ হারূনকে নবুওয়াত দান করলেন। কে আগে দায়িত্ব পাবেন, তা বয়সের জ্যেষ্ঠতা ঠিক করেনি।"
          },
          {
            "en": "The grading matters, so it is worth stating plainly. This is a saying of the companion Ibn Abbas, not a report from the Prophet ﷺ, and Ibn Kathir notes that Ibn Abi Hatim carried it with a suspended chain (mu'allaq). It is taken as an explanatory note, not as a binding proof. What the Qur'an itself asserts is only that Aaron was made a prophet out of mercy; the ages of the two brothers are the commentators' addition, offered to explain how the elder came to follow.",
            "bn": "বর্ণনাটির মান এখানে গুরুত্বপূর্ণ, তাই সোজাসুজি বলে রাখা ভালো। এটি সাহাবি ইবন আব্বাসের উক্তি, নবী ﷺ থেকে বর্ণিত কোনো হাদিস নয়। ইবন কাসীর জানান, ইবন আবী হাতিম এটি এনেছেন মুআল্লাক (ঝুলন্ত) সনদে। তাই একে ব্যাখ্যার সহায়ক টীকা হিসেবে নেওয়া হয়, চূড়ান্ত দলিল হিসেবে নয়। কুরআন নিজে শুধু এটুকু বলে যে হারূনকে রহমত করে নবী বানানো হয়েছিল। দুই ভাইয়ের বয়সের কথাটা তাফসীরকারদের যোগ করা, বড় ভাই কেন ছোট ভাইয়ের অনুগামী হলেন তা বোঝানোর জন্য।"
          },
          {
            "en": "As-Sa'di draws the relationship out: Aaron's prophethood, he says, is subordinate to Moses's, following it and supporting it, peace be upon them both. This does not shrink Aaron. He is a full prophet, addressed by God, entrusted with the people when Moses climbs the mountain. But the mission has one primary voice, and the older brother is content to strengthen it. Rank in this account is not measured by age, and being second in order is no diminishment when the cause is one.",
            "bn": "সাদী সম্পর্কটা খুলে বলেন: তাঁর ভাষায় হারূনের নবুওয়াত মূসার নবুওয়াতের অধীন, তার অনুগামী ও সহায়ক; তাঁদের দুজনের উপর শান্তি বর্ষিত হোক। এতে হারূন ছোট হয়ে যান না। তিনি পূর্ণ নবী, আল্লাহ তাঁকেও সম্বোধন করেছেন, আর মূসা যখন পাহাড়ে যান, তখন কওমের দায়িত্ব তাঁর হাতেই থাকে। তবু দাওয়াতের মূল কণ্ঠ একটাই, আর বড় ভাই সেই কণ্ঠকে শক্তি জোগাতে পেরেই খুশি। এখানে মর্যাদা বয়স দিয়ে মাপা হয় না। লক্ষ্য যখন এক, তখন ক্রমে দ্বিতীয় হওয়া কোনো হীনতা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent to Strengthen Him",
          "bn": "শক্তি জোগাতে পাঠানো"
        },
        "p": [
          {
            "en": "What was the gift for? The commentators answer with a cluster of near-synonyms. At-Tabari glosses the word prophet here as meaning God strengthened Moses with Aaron's prophethood and aided him by it. Al-Muyassar keeps the plain sense: We gave him his brother Aaron, a prophet, to support him and back him. As-Sa'di says Aaron helped Moses in his affair and assisted him upon it. The gift is not decorative; it is functional. Aaron is in this verse to make Moses stronger for what is coming.",
            "bn": "দানটা কীসের জন্য? তাফসীরকারেরা জবাব দেন কাছাকাছি অর্থের কয়েকটি শব্দে। তাবারী এখানে 'নবী' কথাটির ব্যাখ্যায় বলেন, আল্লাহ হারূনের নবুওয়াত দিয়ে মূসাকে শক্তি জোগালেন, তাঁকে সাহায্য করলেন। মুয়াসসার সরল অর্থটাই রাখে: আমি তাকে দান করলাম তার ভাই হারূনকে, নবী করে, যেন সে তার পাশে দাঁড়ায়, তাকে সমর্থন করে। সাদী বলেন, হারূন মূসার কাজে তাঁর সহযোগী ছিলেন, তাঁকে সাহায্য করতেন। দানটা শোভার জন্য নয়, কাজের জন্য। সামনে যা আসছে, তার জন্য মূসাকে শক্ত করতেই এ আয়াতে হারূনের উপস্থিতি।"
          },
          {
            "en": "This is worth sitting with. The mission to Pharaoh was among the hardest any prophet was sent on, and God's provision for it was not a weapon or a shield but a person, a brother. Someone to speak when Moses's tongue caught, to confirm him when he feared the lie, to share the weight of standing before a tyrant. Divine help often arrives wearing a human face. The answer to the impossible errand was another believer, made able and sent to stand at your shoulder.",
            "bn": "এখানে একটু থেমে ভাবা দরকার। ফেরাউনের কাছে যাওয়ার দায়িত্ব ছিল নবীদের পাওয়া সবচেয়ে কঠিন দায়িত্বগুলোর একটি। অথচ এর জন্য আল্লাহ যে ব্যবস্থা দিলেন, তা কোনো অস্ত্র বা ঢাল নয়, একজন মানুষ, একজন ভাই। মূসার জবান আটকে গেলে যে কথা বলবে, মিথ্যাবাদী বলার ভয় যখন চেপে ধরবে তখন যে তাঁর কথার সত্যতা স্বীকার করবে, জালিম শাসকের সামনে দাঁড়ানোর ভার যে ভাগ করে নেবে। আল্লাহর সাহায্য প্রায়ই আসে মানুষের চেহারা নিয়ে। অসম্ভব মনে হওয়া দায়িত্বের জবাব ছিল আরেকজন মুমিন, যাঁকে আল্লাহ যোগ্য করে আপনার কাঁধে কাঁধ মিলিয়ে দাঁড়াতে পাঠান।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stands Behind the Verse",
          "bn": "আয়াতের পেছনে যা আছে"
        },
        "p": [
          {
            "en": "It is worth being honest about the sources. The commentaries on this verse rest on two things: the Qur'an's own cross-references, where Moses's prayer and its granting are recorded (Ta-Ha, al-Qasas and ash-Shu'ara), and the companion-report from Ibn Abbas about Aaron's age. None of the tafsirs consulted attaches a sound saying of the Prophet ﷺ directly to this verse, and there is no established occasion of revelation for it; it stands as part of the surah's ordered procession of prophets. Where the record is thin, it is better named than dressed up.",
            "bn": "সূত্রের ব্যাপারে খোলাখুলি থাকা দরকার। এ আয়াতের তাফসীর দুটি জিনিসের উপর দাঁড়িয়ে: এক, কুরআনের অন্য আয়াত, যেখানে মূসার দোয়া আর তা কবুল হওয়ার কথা আছে (তা-হা, আল-কাসাস ও আশ-শুআরা); দুই, হারূনের বয়স নিয়ে সাহাবি ইবন আব্বাসের বর্ণনা। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই নবী ﷺ-এর কোনো সহীহ হাদিস সরাসরি এ আয়াতের সঙ্গে জোড়ে না। এ আয়াতের কোনো প্রতিষ্ঠিত শানে নুযূলও নেই; সূরার সাজানো নবী-মিছিলের অংশ হিসেবেই আয়াতটি এসেছে। বর্ণনা যেখানে কম, সেখানে সাজিয়ে-গুছিয়ে বাড়ানোর চেয়ে সেটা খোলাখুলি স্বীকার করাই ভালো।"
          },
          {
            "en": "What remains is plain and strong. A man was given a heavy task and a companion to carry it with, and both the task and the companion came from mercy. He had asked for that help by name, and had asked that his brother be raised rather than merely used. When the answer came, it came as a person made a prophet. The verse leaves the reader with a small, exacting question: when help stands next to me in human form, do I see it as the gift it is?",
            "bn": "এরপর যা থাকে, তা সহজ কথা, আর জোরালো কথা। একজন মানুষকে ভারী এক দায়িত্ব দেওয়া হলো, সঙ্গে সেই ভার বইবার একজন সঙ্গী; আর দায়িত্ব ও সঙ্গী দুটোই এলো রহমত থেকে। তিনি নাম ধরে সেই সাহায্য চেয়েছিলেন। চেয়েছিলেন তাঁর ভাইকে উপরে তোলা হোক, শুধু কাজে লাগানো না হোক। জবাব যখন এলো, এলো একজন মানুষ হয়ে, যাঁকে নবী করা হয়েছে। আয়াত পাঠকের সামনে ছোট অথচ কঠিন একটা প্রশ্ন রেখে যায়: সাহায্য যখন মানুষের রূপে আমার পাশে এসে দাঁড়ায়, আমি কি চিনতে পারি যে এ এক দান?"
          }
        ]
      }
    ]
  },
  "19:55": {
    "sections": [
      {
        "h": {
          "en": "Praise That Moves Indoors",
          "bn": "প্রশংসা এবার ঘরের ভেতরে"
        },
        "p": [
          {
            "en": "The passage on Isma'il (AS) runs over two verses. In 19:54 he is to be mentioned in the Book as one true to his promise, a messenger and a prophet. This verse completes the portrait in two further clauses: wa-kana ya'muru ahlahu bis-salati waz-zakati, and he used to enjoin prayer and zakah on his ahl; wa-kana 'inda rabbihi mardiyya, and with his Lord he was one found pleasing. The first verse speaks of his word and his office. The second turns to his household, and then to how he stood before Allah.",
            "bn": "ইসমাঈল (আঃ)-এর আলোচনা চলেছে দুটি আয়াত জুড়ে। ১৯:৫৪ আয়াত কিতাবে তাঁকে স্মরণ করতে বলে এমন একজন হিসেবে, যিনি ওয়াদা রক্ষায় সত্যবাদী, একজন রসূল ও নবী। এ আয়াত আরও দুটি বাক্যে ছবিটা পূর্ণ করে। ওয়া কানা ইয়া'মুরু আহলাহু বিস-সালাতি ওয়ায-যাকাতি: তিনি তাঁর আহলকে নামায ও যাকাতের আদেশ দিতেন। ওয়া কানা ইনদা রব্বিহি মারদিয়্যা: আর তাঁর রবের কাছে তিনি ছিলেন সন্তুষ্টির পাত্র। আগের আয়াতে তাঁর কথা রাখা আর তাঁর দায়িত্বের পরিচয়। এ আয়াত চোখ ফেরায় তাঁর ঘরের দিকে, তারপর আল্লাহর সামনে তাঁর অবস্থানের দিকে।"
          },
          {
            "en": "Ibn Kathir calls this another instance of beautiful praise, a commendable attribute and a sound trait, and he gives the reason in a single clause: Isma'il persevered in obeying his Lord and enjoined that obedience on his ahl. The verse's grammar suits the word persevered. Kana followed by a present-tense verb describes what someone kept doing rather than a single occasion, so the verse presents the enjoining as a standing habit of his life. Two verbs of being frame the whole sentence: he used to enjoin, and he was pleasing.",
            "bn": "ইবন কাসীর একে বলেন আরেকটি সুন্দর প্রশংসা, প্রশংসনীয় গুণ আর সঠিক স্বভাব। কারণটাও তিনি এক বাক্যে বলে দেন: ইসমাঈল নিজে রবের আনুগত্যে লেগে থাকতেন, আর সেই আনুগত্যের আদেশ দিতেন তাঁর আহলকে। 'লেগে থাকা' কথাটার সঙ্গে আয়াতের ব্যাকরণও মেলে। কানা-র পরে বর্তমান কালের ক্রিয়া এলে বোঝায় কেউ কাজটা করতেই থাকত, একবার করে থেমে যায়নি। তাই আয়াতে এই আদেশ দেওয়া তাঁর জীবনের স্থায়ী অভ্যাস। পুরো বাক্যটা দুই 'কানা'র ফ্রেমে বাঁধা: তিনি আদেশ দিতেন, আর তিনি ছিলেন সন্তুষ্টির পাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Counted as His Ahl",
          "bn": "আহল বলতে কারা"
        },
        "p": [
          {
            "en": "The word ahl carries the verse's main disagreement. Ibn Kathir reads it as his family. He brings in the command to the Prophet ﷺ to enjoin prayer on his own ahl, and the call to believers to guard themselves and their families, both of them verses about the people of one's house. As-Sa'di says the same in his own terms: Isma'il completed himself and completed others, and especially those closest to him, his ahl, because they had more right to his call than anyone else.",
            "bn": "আয়াতের প্রধান মতভেদটা 'আহল' শব্দে। ইবন কাসীর এর অর্থ নেন তাঁর পরিবার। তিনি পাশে আনেন দুটি আয়াত: একটিতে নবী ﷺ-কে নিজের আহলকে নামাযের আদেশ দিতে বলা হয়েছে, অন্যটিতে মুমিনদের ডাকা হয়েছে নিজেদের ও পরিবারকে রক্ষা করতে। দুটোই ঘরের মানুষদের নিয়ে। সা'দী নিজের ভাষায় একই কথা বলেন। ইসমাঈল নিজেকে পূর্ণ করেছিলেন, অন্যদেরও পূর্ণ করেছিলেন, বিশেষ করে তাঁর সবচেয়ে কাছের মানুষদের, অর্থাৎ তাঁর আহলকে। কারণ তাঁর দাওয়াতের উপর অন্য সবার চেয়ে তাদের হক বেশি।"
          },
          {
            "en": "Al-Qurtubi records a wider reading. Al-Hasan said that ahl here means his umma, the whole community he was sent to. Al-Baghawi opens with a gloss of his own, qawmahu, his people, and then adds, under the words it is said, that it means his family and all of his nation together. On this reading the verse describes a prophet's mission to everyone placed in his charge, not only the circle of his home.",
            "bn": "কুরতুবী একটি প্রশস্ত ব্যাখ্যাও উল্লেখ করেন। হাসান বলেছেন, এখানে আহল মানে তাঁর উম্মত, যে গোটা সম্প্রদায়ের কাছে তিনি প্রেরিত হয়েছিলেন। বাগাভী শুরু করেন নিজের ব্যাখ্যা দিয়ে: কাওমাহু, অর্থাৎ তাঁর কওম। তারপর 'বলা হয়' কথাটি দিয়ে যোগ করেন, এর অর্থ তাঁর পরিবার আর তাঁর গোটা উম্মত একসঙ্গে। এই ব্যাখ্যায় আয়াতটি শুধু ঘরের গণ্ডির কথা বলে না। বলে একজন নবীর সেই দাওয়াতের কথা, যা তাঁর দায়িত্বে থাকা প্রত্যেকের কাছে পৌঁছায়।"
          },
          {
            "en": "Al-Qurtubi also cites a wording from the harf of Ibn Mas'ud, that Companion's reading of the text: he used to enjoin on his ahl, Jurhum and his children, prayer and zakah. Those added words are not in the text that is recited, and al-Qurtubi gives them only as Ibn Mas'ud's wording. They show an early understanding that named, beside his own children, Jurhum as part of his ahl. The commentators leave both readings standing, family and wider people, and so does this article.",
            "bn": "কুরতুবী ইবন মাসউদ (রাঃ)-এর হারফ, অর্থাৎ তাঁর পাঠ থেকেও একটি শব্দরূপ আনেন: তিনি তাঁর আহলকে, জুরহুম ও তাঁর সন্তানদের, নামায ও যাকাতের আদেশ দিতেন। বাড়তি শব্দগুলো তিলাওয়াতের পাঠে নেই, আর কুরতুবী সেগুলো কেবল ইবন মাসউদের শব্দরূপ হিসেবেই আনেন। তবু এতে একটি প্রাচীন বোঝাপড়া চোখে পড়ে, যেখানে নিজের সন্তানদের পাশাপাশি জুরহুমকেও তাঁর আহলের মধ্যে ধরা হয়েছে। তাফসীরকারেরা দুই ব্যাখ্যাই রেখে দিয়েছেন, পরিবার আর বৃহত্তর কওম। এ লেখাও কোনো একটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Command, Given Again",
          "bn": "একই আদেশ, আবার"
        },
        "p": [
          {
            "en": "Ibn Kathir places two verses next to this one. The first is addressed to the Prophet ﷺ in 20:132: wa'mur ahlaka bis-salati wastabir 'alayha, enjoin prayer on your family and be steadfast in it; We ask no provision of you, We provide for you, and the good end belongs to taqwa. The same verb of commanding and the same word ahl appear in both. What Isma'il (AS) did as a habit, the final Messenger ﷺ was told to do, with steadfastness written into the command itself.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও দুটি আয়াত রাখেন। প্রথমটি ২০:১৩২, নবী ﷺ-কে সম্বোধন করে: ওয়া'মুর আহলাকা বিস-সালাতি ওয়াসতাবির আলাইহা। নিজের পরিবারকে নামাযের আদেশ দাও আর নিজেও তাতে অবিচল থাকো। আমি তোমার কাছে রিযিক চাই না, আমিই তোমাকে রিযিক দিই, আর শুভ পরিণাম তাকওয়ার। দুই আয়াতেই আদেশ দেওয়ার একই ক্রিয়া, একই 'আহল' শব্দ। ইসমাঈল (আঃ) যা অভ্যাস হিসেবে করতেন, শেষ রসূল ﷺ-কে ঠিক সেটাই করতে বলা হলো, আর আদেশের ভেতরেই জুড়ে দেওয়া হলো অবিচল থাকার কথা।"
          },
          {
            "en": "The second is 66:6, where believers are told to protect themselves and their families from a Fire whose fuel is people and stones. Ibn Kathir explains it: command them to what is right, forbid them what is wrong, and do not leave them neglected, so that the Fire consumes them on the Day of Resurrection. The order inside that verse matters, yourselves first and then your families, and Ibn Kathir's description of Isma'il keeps the same order: his own obedience first, then the command to others.",
            "bn": "দ্বিতীয়টি ৬৬:৬। সেখানে মুমিনদের বলা হয়েছে নিজেদের আর নিজেদের পরিবারকে এমন আগুন থেকে বাঁচাতে, যার জ্বালানি মানুষ আর পাথর। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: তাদের ভালো কাজের আদেশ দাও, মন্দ কাজ থেকে নিষেধ করো, আর তাদের অবহেলায় ফেলে রেখো না। নইলে কিয়ামতের দিন আগুন তাদের গ্রাস করবে। সে আয়াতের ক্রমটাও খেয়াল করার মতো: আগে নিজেরা, তারপর পরিবার। ইবন কাসীর ইসমাঈলের যে বর্ণনা দেন, তাতেও একই ক্রম। আগে তাঁর নিজের আনুগত্য, তারপর অন্যদের প্রতি আদেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Nearest Circle First",
          "bn": "আগে সবচেয়ে কাছের বৃত্ত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the obvious question. If every Muslim is told in 66:6 to save his family from the Fire, why is Isma'il (AS) singled out for doing it? Its answer is that the duty is shared by all, but he made a special effort in carrying it out. It adds that the Prophet ﷺ was given his own particular instruction, in 26:214, to warn his nearest kin, and that he gathered them all and conveyed Allah's command to them.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটাই তোলে। ৬৬:৬ আয়াতে যদি প্রত্যেক মুসলিমকেই পরিবারকে আগুন থেকে বাঁচাতে বলা হয়ে থাকে, তবে এ কাজের জন্য ইসমাঈল (আঃ)-কে আলাদা করে উল্লেখ করা হলো কেন? তার উত্তর: দায়িত্বটা সবার, কিন্তু তিনি তা পালনে বিশেষ চেষ্টা করতেন। সেখানে আরও বলা হয়েছে, নবী ﷺ-কেও ২৬:২১৪ আয়াতে আলাদা নির্দেশ দেওয়া হয়েছিল নিকটাত্মীয়দের সতর্ক করতে। তিনি তাদের সবাইকে একত্র করে আল্লাহর আদেশ পৌঁছে দিয়েছিলেন।"
          },
          {
            "en": "A second question follows. Prophets are sent to whole peoples, so why mention the family at all? Ma'arif answers that one principle the prophets keep when calling people to righteousness is to call their own family first. Family members are easier to persuade and their practice easier to watch over; once a household lives by a way of life, others see it and take it up more readily. It closes on an observation from experience: virtue and vice both spread faster through a receptive environment than through teaching and preaching.",
            "bn": "এরপর দ্বিতীয় প্রশ্ন। নবীরা তো প্রেরিত হন গোটা জাতির কাছে, তাহলে আলাদা করে পরিবারের কথা কেন? মাআরিফের উত্তর: মানুষকে সৎপথে ডাকার সময় নবীরা কিছু নীতি মেনে চলেন, তার একটি হলো সবার আগে নিজের পরিবারকে ডাকা। পরিবারের লোকদের রাজি করানো সহজ, তাদের আমলের খোঁজ রাখাও সহজ। একটা ঘর যখন কোনো জীবনধারায় অভ্যস্ত হয়ে যায়, বাইরের লোকেরা তা দেখে আরও সহজে গ্রহণ করে। শেষে আছে অভিজ্ঞতার একটি কথা: শিক্ষা আর ওয়াজের চেয়ে অনুকূল পরিবেশেই ভালো আর মন্দ দুটোই দ্রুত ছড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Pair Contained",
          "bn": "দুই আমলের ভেতরের কথা"
        },
        "p": [
          {
            "en": "What were the prayer and zakah that Isma'il enjoined? Al-Baghawi relays from Ibn Abbas that they were the ones Allah had made obligatory on them, and that this was the hanifiyya, the same upright way that has been made obligatory on us. At-Tabari supplies the verbs the verse leaves implied: he enjoined the establishing of prayer and the giving of zakah, and the Muyassar keeps to those two phrases. None of them describes the form of the prayer or the measure of the giving in his time, and this article does not guess.",
            "bn": "ইসমাঈল যে নামায আর যাকাতের আদেশ দিতেন, তা কেমন ছিল? বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আল্লাহ তাদের উপর যা ফরয করেছিলেন সেটাই, আর তা ছিল হানীফিয়্যা, সেই একই সরল পথ, যা আমাদের উপরও ফরয করা হয়েছে। আয়াতে যে ক্রিয়া উহ্য, তাবারী তা খুলে বলেন: তিনি নামায কায়েম করার আর যাকাত আদায় করার আদেশ দিতেন। মুয়াসসারও এই দুই কথাতেই থামে। তাঁর যুগে নামাযের ধরন বা দানের পরিমাণ কী ছিল, তাঁদের কেউ তা বলেননি। এ লেখাও অনুমান করে তা ভরাট করে না।"
          },
          {
            "en": "As-Sa'di reads the pair as facing two directions. Prayer, he says, contains sincerity toward the One who is worshipped; zakah contains kindness toward His servants. The command therefore gathered into two words what is owed to Allah and what is owed to people. In as-Sa'di's phrase, Isma'il was upholding Allah's command over his household. Read this way, the verse does not praise a man who taught rituals alone, but one who taught his house to stand before Allah and to give to those around it.",
            "bn": "সা'দী এই জোড়াকে দেখেন দুই দিকে মুখ করা দুটি আমল হিসেবে। তাঁর মতে নামাযের মধ্যে আছে যাঁর ইবাদত করা হয় তাঁর প্রতি ইখলাস, আর যাকাতের মধ্যে আছে তাঁর বান্দাদের প্রতি ইহসান। ফলে দুটি শব্দেই এক হয়ে গেছে আল্লাহর হক আর মানুষের হক। সা'দীর ভাষায়, ইসমাঈল তাঁর পরিবারের উপর আল্লাহর হুকুম কায়েম রাখতেন। এভাবে পড়লে আয়াতটি শুধু আচার-অনুষ্ঠান শেখানো কোনো মানুষের প্রশংসা করে না। প্রশংসা করে এমন একজনের, যিনি ঘরকে শিখিয়েছিলেন আল্লাহর সামনে দাঁড়াতে আর আশপাশের মানুষকে দিতে।"
          },
          {
            "en": "The pairing recurs within this surah. Earlier on, the infant 'Isa (AS) says in 19:31 that his Lord enjoined on him prayer and zakah for as long as he lives. A little further on, 19:59 describes successors who came after the favoured prophets, lost the prayer and followed their desires. Between the two, the household of Isma'il stands as the picture of a prayer kept and handed on. That later verse describes those it describes, and licenses no one to fasten its label on any family or community living today.",
            "bn": "এই সূরাতেই জোড়াটি আবার ফিরে আসে। এর আগে ১৯:৩১ আয়াতে শিশু ঈসা (আঃ) বলেন, তাঁর রব তাঁকে যতদিন বেঁচে থাকবেন ততদিন নামায ও যাকাতের নির্দেশ দিয়েছেন। আর একটু পরেই ১৯:৫৯ আয়াতে আছে এমন উত্তরসূরিদের কথা, যারা অনুগ্রহপ্রাপ্ত নবীদের পরে এসে নামায নষ্ট করেছে আর লালসার পেছনে ছুটেছে। এ দুইয়ের মাঝখানে ইসমাঈলের পরিবার যেন সেই নামাযের ছবি, যা রক্ষা করা হয়েছে আর পরের হাতে তুলে দেওয়া হয়েছে। পরের আয়াতটি যাদের কথা বলে, শুধু তাদেরই কথা বলে। আজকের কোনো পরিবার বা সম্প্রদায়ের গায়ে সেই তকমা লাগানোর অনুমতি এ আয়াত কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleasing in His Lord's Sight",
          "bn": "রবের দৃষ্টিতে পছন্দনীয়"
        },
        "p": [
          {
            "en": "The last clause says where he stood. At-Tabari explains mardiyy as his deeds being approved: praised in what his Lord had charged him with, and never falling short in obeying Him. The Muyassar gives the plain sense, one with whom his Lord was pleased. Al-Qurtubi glosses the word with three adjectives, radiyy, zakiyy, salih: approved, pure and righteous. Al-Baghawi offers two readings. One is that he stood firm in obedience to Him; the other, under it is said, is that Allah approved him for His prophethood and messengership.",
            "bn": "শেষ বাক্যটি বলে আল্লাহর কাছে তাঁর অবস্থান কোথায়। তাবারী 'মারদিয়্যি'-র ব্যাখ্যায় বলেন, তাঁর আমল ছিল পছন্দনীয়। রব তাঁকে যে দায়িত্ব দিয়েছিলেন তাতে তিনি প্রশংসিত, তাঁর আনুগত্যে কোনো কমতি করেননি। মুয়াসসার সোজা অর্থটা দেয়: তিনি এমন একজন, যাঁর উপর তাঁর রব সন্তুষ্ট। কুরতুবী শব্দটির ব্যাখ্যা দেন তিনটি বিশেষণে, রাদিয়্যি, যাকিয়্যি, সালিহ: পছন্দনীয়, পবিত্র, নেককার। বাগাভী দুটি ব্যাখ্যা দেন। একটি হলো, তিনি আল্লাহর আনুগত্যে অবিচল ছিলেন। অন্যটি তিনি আনেন 'বলা হয়' দিয়ে: আল্লাহ তাঁকে নবুওয়াত ও রিসালাতের জন্য পছন্দ করে নিয়েছিলেন।"
          },
          {
            "en": "As-Sa'di ties the clause to the one before it. Because Isma'il complied with what pleases his Lord and strove in it, Allah approved of him and made him one of His chosen servants and close allies; Allah was pleased with him, and he was pleased with his Lord. The difference between the readings is real. Al-Baghawi's second gloss links being found pleasing to Allah's choosing him for prophethood, while as-Sa'di and at-Tabari link it to his conduct and his obedience. The commentators record both without settling between them.",
            "bn": "সা'দী এ বাক্যকে আগের বাক্যের সঙ্গে জুড়ে দেন। ইসমাঈল রবের সন্তুষ্টির কাজগুলো মেনে চলতেন আর তাতে প্রাণপণ চেষ্টা করতেন। সে কারণে আল্লাহ তাঁকে পছন্দ করে নিলেন, তাঁকে করলেন নিজের বিশেষ বান্দা আর নৈকট্যপ্রাপ্ত ওলিদের একজন। আল্লাহ তাঁর উপর সন্তুষ্ট হলেন, আর তিনিও সন্তুষ্ট হলেন তাঁর রবের উপর। ব্যাখ্যাগুলোর পার্থক্যটা সত্যিকারের। বাগাভীর দ্বিতীয় ব্যাখ্যা এই সন্তুষ্টিকে জোড়ে নবুওয়াতের জন্য আল্লাহর বেছে নেওয়ার সঙ্গে। সা'দী আর তাবারী জোড়েন তাঁর আচরণ আর আনুগত্যের সঙ্গে। তাফসীরকারেরা দুটোই উল্লেখ করেছেন, কোনোটির পক্ষে রায় দেননি।"
          },
          {
            "en": "Al-Qurtubi also pauses on the form of the word. He reports from al-Kisa'i and al-Farra' that whoever says mardiyy builds it on raditu, and that the people of the Hijaz say mardu, with a waw. Both add that some Arabs form the related dual with a waw and some with a ya, while the grammarians of Basra, he notes, allow only the waw. The form the verse uses, mardiyya, also keeps the rhyme that runs through this passage: nabiyya, najiyya, 'aliyya, mardiyya.",
            "bn": "কুরতুবী শব্দটির গঠন নিয়েও একটু থামেন। তিনি কিসাঈ আর ফাররা থেকে বর্ণনা করেন: যিনি 'মারদিয়্যি' বলেন, তিনি একে গড়েন 'রাদিতু' থেকে, আর হিজাযের লোকেরা বলে 'মারদু', ওয়াও দিয়ে। তাঁরা দুজন আরও বলেন, সংশ্লিষ্ট দ্বিবচন কোনো কোনো আরব ওয়াও দিয়ে গড়ে, কেউ কেউ ইয়া দিয়ে। কুরতুবী জানান, বসরার ব্যাকরণবিদেরা কেবল ওয়াও-ই মানেন। আয়াত যে রূপটি নিয়েছে, মারদিয়্যা, তা এ অংশের অন্ত্যমিলও রক্ষা করে: নাবিয়্যা, নাজিয়্যা, আলিয়্যা, মারদিয়্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Waking Each Other at Night",
          "bn": "রাতে একে অন্যকে জাগানো"
        },
        "p": [
          {
            "en": "None of the commentaries attaches a hadith to this verse itself, and none reports an occasion of revelation for it. Ibn Kathir brings in a general narration to illustrate enjoining prayer at home, and it should be read as that, not as an explanation of the verse. Abu Dawud records it from Abu Hurayrah: May Allah have mercy on a man who gets up at night and prays, and awakens his wife; if she refuses, he should sprinkle water on her face. May Allah have mercy on a woman who gets up at night and prays, and awakens her husband; if he refuses, she would sprinkle water on his face.",
            "bn": "কোনো তাফসীর এ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি, আর কেউ এর শানে নুযূলও বর্ণনা করেনি। ঘরে নামাযের আদেশ দেওয়ার উদাহরণ হিসেবে ইবন কাসীর একটি সাধারণ বর্ণনা আনেন। একে সেভাবেই পড়তে হবে, আয়াতের ব্যাখ্যা হিসেবে নয়। আবু দাউদ আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেন: আল্লাহ রহম করুন সেই পুরুষের উপর, যে রাতে উঠে নামায পড়ে আর তার স্ত্রীকে জাগায়; স্ত্রী রাজি না হলে সে তার মুখে পানি ছিটিয়ে দেয়। আল্লাহ রহম করুন সেই নারীর উপর, যে রাতে উঠে নামায পড়ে আর তার স্বামীকে জাগায়; স্বামী রাজি না হলে সে তার মুখে পানি ছিটিয়ে দেয়।"
          },
          {
            "en": "Abu Dawud gives no grading for it (Sunan Abu Dawud 1308), and Ibn Kathir notes that Ibn Majah records it too. Its shape is worth noticing: the same prayer for mercy, the same waking and the same water are given to the husband and to the wife alike, so the call to prayer inside a marriage runs in both directions. Ibn Kathir follows it with a second report on spouses praying together at night. Abu Dawud himself notes that one transmission of it stops at the Companion, so it is only mentioned here and nothing is built on it.",
            "bn": "আবু দাউদ এর কোনো মান উল্লেখ করেননি (সুনান আবু দাউদ ১৩০৮), আর ইবন কাসীর জানান, ইবন মাজাহও এটি বর্ণনা করেছেন। বর্ণনাটির গড়ন লক্ষ করার মতো। রহমতের একই দোয়া, একই জাগানো, একই পানি, স্বামী আর স্ত্রী দুজনের বেলাতেই। অর্থাৎ দাম্পত্যের ভেতরে নামাযের ডাক দুই দিক থেকেই চলে। এরপর ইবন কাসীর স্বামী-স্ত্রীর একসঙ্গে রাতের নামায নিয়ে আরেকটি বর্ণনা আনেন। আবু দাউদ নিজেই জানান, এর একটি সূত্র সাহাবী পর্যন্ত গিয়ে থেমে যায়। তাই এখানে শুধু এর উল্লেখটুকু থাকল, এর উপর কিছু দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Practice Before the Instruction",
          "bn": "আদেশের আগে নিজের আমল"
        },
        "p": [
          {
            "en": "Read together, the commentators describe an order. Ibn Kathir's clause puts Isma'il's own perseverance before his command to others, and as-Sa'di says he completed himself before completing others; 66:6 itself says yourselves, then your families. None of them pictures a man lecturing a household he did not lead by practice. For a reader today, the verse is a question about the home before it is a question about the wider world: is prayer something my house sees me keep, and is giving something we do together?",
            "bn": "তাফসীরকারদের কথা একসঙ্গে পড়লে একটা ক্রম চোখে পড়ে। ইবন কাসীরের বাক্যে অন্যদের আদেশ দেওয়ার আগে আসে ইসমাঈলের নিজের লেগে থাকা। সা'দী বলেন, অন্যদের পূর্ণ করার আগে তিনি নিজেকে পূর্ণ করেছিলেন। ৬৬:৬ আয়াতও বলে, আগে নিজেরা, তারপর পরিবার। তাঁদের কেউ এমন মানুষের ছবি আঁকেননি, যে নিজে আমল না করে ঘরের লোকদের উপদেশ শোনায়। আজকের পাঠকের কাছে আয়াতটি বাইরের দুনিয়ার আগে ঘরের প্রশ্ন: আমার ঘর কি আমাকে নামায কায়েম করতে দেখে? আর দান কি আমরা একসঙ্গে করি?"
          },
          {
            "en": "The household is also the hardest audience. Ma'arif's point that a family is easier to persuade sits beside an everyday truth: it is also the audience that knows every lapse. Perhaps that is why the verse ends where it does. Its final clause does not record how many in his home answered him. It records that he was pleasing to his Lord, and that is the measure it leaves for anyone who takes up the same habit: the persistence is ours to keep, and the outcome belongs to Allah.",
            "bn": "ঘরের মানুষই আবার সবচেয়ে কঠিন শ্রোতা। মাআরিফ বলে, পরিবারকে রাজি করানো সহজ। তার পাশেই আছে রোজকার একটা সত্য: এই শ্রোতারাই আমাদের প্রতিটি গাফিলতি চেনে। হয়তো এ কারণেই আয়াতটি যেখানে থেমেছে সেখানেই থেমেছে। শেষ বাক্যটি জানায় না, তাঁর ঘরের কতজন তাঁর ডাকে সাড়া দিয়েছিল। জানায় শুধু, তিনি তাঁর রবের কাছে সন্তুষ্টির পাত্র ছিলেন। একই অভ্যাস যে গড়ে নিতে চায়, তার জন্য আয়াত এই মাপকাঠিই রেখে যায়: লেগে থাকা আমাদের কাজ, ফলাফল আল্লাহর হাতে।"
          }
        ]
      }
    ]
  },
  "19:58": {
    "sections": [
      {
        "h": {
          "en": "One Verse Gathers Them",
          "bn": "এক আয়াতে সবাই জড়ো"
        },
        "p": [
          {
            "en": "Ulaika alladhina anama Allahu alayhim mina an-nabiyyin: those were the ones upon whom Allah bestowed favour, from among the prophets. After naming Zakariyya, Yahya, Isa, Ibrahim, Ishaq, Yaqub, Musa, Harun, Ismail and Idris across the surah, one demonstrative pronoun now reaches back and gathers every one of them. Ibn Kathir notes that the verse does not mean only those named here; it moves from the individuals to the whole class of prophets, so the honour just paid to the named few is quietly widened to all whom Allah ever sent.",
            "bn": "উলাইকাল্লাযীনা আনআমাল্লাহু আলাইহিম মিনান নাবিয়্যীন: এঁরাই নবীদের মধ্যে তাঁরা, যাঁদের উপর আল্লাহ অনুগ্রহ করেছেন। সূরাজুড়ে যাকারিয়্যা, ইয়াহইয়া, ঈসা, ইবরাহীম, ইসহাক, ইয়াকুব, মূসা, হারূন, ইসমাঈল ও ইদরীস (আঃ)-এর নাম এসেছে। এবার 'উলাইকা', অর্থাৎ 'এঁরাই', এই একটি শব্দ পেছনে ফিরে সবাইকে এক জায়গায় জড়ো করে। ইবন কাসীর বলেন, এখানে শুধু নাম নেওয়া কয়েকজন উদ্দেশ্য নন; আয়াত ব্যক্তি থেকে সরে গোটা নবী-সমাজের কথা বলছে। ফলে নাম ধরে বলা এই কজনকে যে সম্মান দেওয়া হলো, নীরবে তা ছড়িয়ে যায় আল্লাহর পাঠানো সব নবীর উপর।"
          },
          {
            "en": "As-Sa'di weighs the word anama, favoured. The favour meant, he says, is a grace that none can catch up to and a gift that none came before — the favour of prophethood and messengership itself. He then makes a link a worshipper prays every day: these are the very ones Allah taught us to ask to be guided among, the path of those upon whom You have bestowed favour. To obey Allah, as-Sa'di adds, is to be gathered with them, at the far end of that same road.",
            "bn": "সা'দী 'আনআমা', অর্থাৎ অনুগ্রহ করা, শব্দটি নিয়ে ভাবেন। তিনি বলেন, এখানে অনুগ্রহ মানে এমন নিয়ামত, যার নাগাল আর কেউ পায় না, এমন দান, যাতে কেউ তাঁদের আগে পৌঁছায়নি: নবুওয়াত ও রিসালাতের নিয়ামত। তারপর তিনি এমন এক যোগসূত্র দেখান, যা একজন বান্দা প্রতিদিন নামাজে পড়ে। এঁরাই সেই মানুষ, যাঁদের দলে থাকার জন্য দোয়া করতে আল্লাহ আমাদের শিখিয়েছেন: 'তাঁদের পথ, যাঁদের উপর আপনি অনুগ্রহ করেছেন।' সা'দী আরও বলেন, আল্লাহর আনুগত্য করা মানেই সেই একই পথের শেষ মাথায় তাঁদের সঙ্গে মিলিত হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Lines of Descent",
          "bn": "বংশের চার ধারা"
        },
        "p": [
          {
            "en": "The verse sorts the favoured into four lines of descent, and the early commentators map each one. Reporting as-Suddi and Ibn Jarir at-Tabari, Ibn Kathir assigns them thus: from the seed of Adam, Idris; from those We carried with Nuh, Ibrahim; from the seed of Ibrahim, Ishaq, Yaqub and Ismail; and from the seed of Israel — that is, Yaqub — Musa, Harun, Zakariyya, Yahya and Isa son of Maryam. At-Tabari gives the same division in his own words, closing his list with Isa and his mother Maryam.",
            "bn": "আয়াতটি অনুগ্রহপ্রাপ্তদের চারটি বংশধারায় সাজিয়ে দেয়, আর আদি তাফসীরকারেরা প্রতিটি ধারার হিসাব মিলিয়ে দেন। সুদ্দী ও ইবন জারীর তাবারীর বরাত দিয়ে ইবন কাসীর এভাবে ভাগ করেন: আদমের বংশ থেকে ইদরীস; নূহের সঙ্গে যাদেরকে আমি আরোহণ করিয়েছিলাম তাদের থেকে ইবরাহীম; ইবরাহীমের বংশ থেকে ইসহাক, ইয়াকুব ও ইসমাঈল; আর ইসরাঈল অর্থাৎ ইয়াকুবের বংশ থেকে মূসা, হারূন, যাকারিয়্যা, ইয়াহইয়া ও মারইয়াম-তনয় ঈসা (আঃ)। তাবারী নিজের ভাষায় একই ভাগ দেন, আর তালিকা শেষ করেন ঈসা ও তাঁর মা মারইয়ামকে দিয়ে।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi keep the same frame but widen the first line: from the seed of Adam, they read, Idris and Nuh both, since both stand near Adam in descent. Al-Baghawi then anchors the second line in lineage, noting that Ibrahim is counted among the seed of those carried in the ship because he was born of Sam, the son of Nuh. So Idris and Nuh take the honour of nearness to Adam, al-Qurtubi says, Ibrahim the honour of nearness to Nuh, and Ishaq, Yaqub and Ismail the honour of nearness to Ibrahim.",
            "bn": "বাগভী ও কুরতুবী একই কাঠামো রাখেন, তবে প্রথম ধারাটি একটু প্রশস্ত করেন: আদমের বংশ থেকে তাঁরা পড়েন ইদরীস ও নূহ দুজনকেই, কেননা বংশক্রমে দুজনেই আদমের কাছের। এরপর বাগভী দ্বিতীয় ধারাটির শিকড় বংশে খুঁজে দেন। তিনি বলেন, ইবরাহীমকে নৌকায় আরোহণকারীদের বংশে গোনা হয়েছে, কারণ তিনি জন্মেছিলেন নূহের ছেলে সামের ঔরসে। তাই ইদরীস ও নূহ পেলেন আদমের নৈকট্যের শরফ, ইবরাহীম পেলেন নূহের নৈকট্যের শরফ, আর ইসহাক, ইয়াকুব ও ইসমাঈল পেলেন ইবরাহীমের নৈকট্যের শরফ, কুরতুবীর ভাষায়।"
          },
          {
            "en": "Al-Muyassar smooths the third and fourth lines into one flow, naming the seed of Ibrahim and then the seed of Yaqub, since Israel is Yaqub's own name. The mapping is not the verse's main work, but it repays attention: every prophet in the surah is being tied by blood to Adam, to Nuh, to Ibrahim, so that the favour reads as one long inheritance running down a single family tree.",
            "bn": "মুয়াসসার তৃতীয় ও চতুর্থ ধারাকে এক টানে মিলিয়ে দেন: আগে ইবরাহীমের বংশ, তারপর ইয়াকুবের বংশ, কেননা ইসরাঈল তো ইয়াকুবেরই নাম। বংশের এই হিসাব আয়াতের মূল কথা নয়, তবু খেয়াল করার মতো। সূরার প্রতিটি নবীকে রক্তের সম্পর্কে বেঁধে দেওয়া হচ্ছে আদমের সঙ্গে, নূহের সঙ্গে, ইবরাহীমের সঙ্গে। ফলে অনুগ্রহটা মনে হয় একটাই বংশবৃক্ষ বেয়ে নেমে আসা দীর্ঘ এক উত্তরাধিকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Idris Belongs",
          "bn": "ইদরীস কোন দলে"
        },
        "p": [
          {
            "en": "Why split the genealogies at all, when Adam fathers every one of them? Ibn Jarir answers that among the favoured is one who does not descend from those who sailed with Nuh, and that is Idris; for Idris, he holds, was the grandfather of Nuh. Placing Idris under the seed of Adam rather than under Nuh's passengers is therefore not loose grouping but exact lineage. Ibn Kathir calls this the most apparent reading — that Idris stands in the ancestral line of Nuh, and so must be counted from Adam directly.",
            "bn": "আদমই যখন সবার পিতা, তখন বংশগুলো আলাদা করার দরকার কী? ইবন জারীর জবাব দেন: অনুগ্রহপ্রাপ্তদের মধ্যে একজন আছেন, যিনি নূহের সঙ্গে নৌকায় ওঠা লোকদের বংশধর নন। তিনি ইদরীস, কারণ তাঁর মতে ইদরীস ছিলেন নূহের দাদা। তাই ইদরীসকে নূহের নৌকার যাত্রীদের বংশে না রেখে আদমের বংশে রাখা ঢিলেঢালা কোনো ভাগ নয়, একেবারে নিখুঁত বংশপরিচয়। ইবন কাসীরও এ পাঠকেই সবচেয়ে স্পষ্ট বলেন: ইদরীস নূহের পূর্বপুরুষদের একজন, তাই তাঁকে সরাসরি আদম থেকেই গুনতে হবে।"
          },
          {
            "en": "But Ibn Kathir does not close the door. It has been said, he reports, that Idris was rather one of the prophets of the Children of Israel, a view drawn from the narration of the Night Journey: when the Prophet passed Idris in the heavens, Idris greeted him as the righteous brother, not as the righteous son, the words Adam and Ibrahim had used. Ibn Kathir sets the two readings side by side and states his own preference without silencing the other; the surah leaves the exact branch of Idris an open question.",
            "bn": "তবে ইবন কাসীর অন্য মতের দরজা বন্ধ করেন না। তিনি জানান, কেউ কেউ বলেছেন, ইদরীস বরং বনী ইসরাঈলের নবীদেরই একজন। এ মতের ভিত্তি মিরাজের বর্ণনা: আকাশে নবী ﷺ যখন ইদরীসের কাছ দিয়ে যান, ইদরীস তাঁকে স্বাগত জানান 'নেককার ভাই' বলে, 'নেককার পুত্র' বলে নয়; আদম ও ইবরাহীম তাঁকে বলেছিলেন 'নেককার পুত্র'। ইবন কাসীর দুটি মত পাশাপাশি রাখেন, নিজের পছন্দটাও জানান, তবে অন্যটিকে বাতিল করে দেন না। ইদরীস ঠিক কোন শাখার, সূরা সে প্রশ্ন খোলা রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited To, They Fell",
          "bn": "পড়া হলে লুটিয়ে পড়ত"
        },
        "p": [
          {
            "en": "Idha tutla alayhim ayatu ar-Rahmani kharru sujjadan wa bukiyya: when the verses of the Most Merciful were recited to them, they fell down prostrate and weeping. Here the verse turns from lineage to response, and this is its heart. Ibn Kathir reads it plainly: when they heard the speech of Allah, carrying His proofs and evidences, they prostrated to their Lord in humility and submission, in praise and thanks for the vast favours they had been given. The prostration is not a ritual performed on cue; it is what the words did to them where they stood.",
            "bn": "ইযা তুতলা আলাইহিম আয়াতুর রাহমানি খাররু সুজ্জাদাও ওয়া বুকিয়্যা: দয়াময়ের আয়াত যখন তাঁদের সামনে পড়া হতো, তাঁরা কাঁদতে কাঁদতে সিজদায় লুটিয়ে পড়তেন। এখানে এসে আয়াত বংশপরিচয় ছেড়ে সাড়ার কথায় আসে, আর এটাই আয়াতের প্রাণ। ইবন কাসীর সোজা অর্থই নেন: আল্লাহর কালাম, যাতে আছে তাঁর প্রমাণ ও দলিল, শুনলেই তাঁরা বিনয় আর আত্মসমর্পণ নিয়ে রবের সামনে সিজদায় পড়ে যেতেন; পাওয়া বিশাল নিয়ামতের জন্য তাঁর প্রশংসা ও শোকর আদায় করতেন। এ সিজদা ইশারা পেয়ে করা কোনো আনুষ্ঠানিকতা নয়। কথাগুলো শুনে যেখানে ছিলেন সেখানেই তাঁরা লুটিয়ে পড়তেন; এ সিজদা কালামেরই প্রভাব।"
          },
          {
            "en": "As-Sa'di fills in what those verses carried: news of the unseen and of the attributes of the Knower of all that is hidden, word of the Last Day, the promise and the threat. Faced with this, he writes, their hearts bowed and were awed; faith, longing and fear worked in them until weeping, turning back to Allah, and prostration were the only fit answer. And he sets them against a second kind of listener, the one who, when the verses of Allah are recited, falls upon them deaf and blind. The same words reach two hearts and part them.",
            "bn": "সেই আয়াতগুলোতে কী থাকত, সা'দী তা খুলে বলেন: গায়েবের খবর, যিনি সব গোপন জানেন তাঁর গুণাবলি, আখিরাতের কথা, ওয়াদা আর সতর্কবাণী। তিনি লেখেন, এসব শুনে তাঁদের অন্তর নুয়ে পড়ত, ভয়ে-শ্রদ্ধায় কেঁপে উঠত। ঈমান, আগ্রহ আর ভয় ভেতরে এমনভাবে কাজ করত যে কান্না, আল্লাহর দিকে ফিরে আসা আর সিজদা ছাড়া আর কোনো জবাব মানাত না। এর বিপরীতে তিনি আরেক ধরনের শ্রোতাকে দাঁড় করান, যে আল্লাহর আয়াত শুনে তার উপর বধির ও অন্ধের মতো পড়ে থাকে। একই কথা দুটি অন্তরে পৌঁছায়, আর দুটিকে দুই দিকে আলাদা করে দেয়।"
          },
          {
            "en": "This is one of the places where the reader of the Qur'an prostrates. The end of the verse carries the sajda mark, and when a reciter reaches these words he sets his own forehead down, joining the very act the verse is describing. The description does not stay on the page; it steps off it and tells the reader to do the thing being praised. Here reciting the verse and obeying it meet at a single point, and the moment of hearing becomes at once a deed.",
            "bn": "কুরআনের যে কয়েকটি জায়গায় পাঠক সিজদা করেন, এটি তার একটি। আয়াতের শেষে সিজদার চিহ্ন আছে। তিলাওয়াতকারী এ কথাগুলোয় পৌঁছে নিজের কপাল মাটিতে রাখেন, আর আয়াত যে কাজের বর্ণনা দিচ্ছে, নিজেও ঠিক সেই কাজে শামিল হন। বর্ণনাটা পাতায় আটকে থাকে না; পাতা থেকে নেমে এসে পাঠককে বলে, যে কাজের প্রশংসা হচ্ছে, সেটা আপনিও করুন। এখানে আয়াত পড়া আর আয়াত মানা এক বিন্দুতে মিলে যায়; শোনার মুহূর্তটাই হয়ে ওঠে আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tears the Verse Praises",
          "bn": "যে কান্নার প্রশংসা"
        },
        "p": [
          {
            "en": "No commentator here attaches a saying of the Prophet to the wording of this verse; what they do attach is the practice of those who first received it. At-Tabari and Ibn Kathir report, through Ibrahim an-Nakhai, that Umar ibn al-Khattab recited Surah Maryam, prostrated at this verse, and then said: this is the prostration — so where is the weeping? He had performed the sajda the verse commands and missed the tears it praises, and he named the lack aloud. The report is a saying of Umar, carried by Ibn Jarir and Ibn Abi Hatim, not a Prophetic hadith.",
            "bn": "এখানকার কোনো তাফসীরকার এ আয়াতের শব্দের সঙ্গে নবী ﷺ-এর কোনো বাণী জোড়েন না। তাঁরা জোড়েন সেই মানুষদের আমল, যাঁদের কাছে প্রথম এ আয়াত এসেছিল। তাবারী ও ইবন কাসীর ইবরাহীম নাখঈর সূত্রে বর্ণনা করেন, উমর ইবনুল খাত্তাব (রাঃ) সূরা মারইয়াম পড়লেন, এ আয়াতে এসে সিজদা করলেন, তারপর বললেন: সিজদা তো হলো, কিন্তু কান্না কোথায়? আয়াত যে সিজদার হুকুম দেয়, তা তিনি আদায় করেছিলেন; কিন্তু যে কান্নার প্রশংসা করে, তা তাঁর হয়নি। আর সেই কমতির কথা তিনি মুখ ফুটে বলে ফেললেন। বর্ণনাটি উমর (রাঃ)-এর নিজের কথা, ইবন জারীর ও ইবন আবী হাতিম এনেছেন; এটি নবীর হাদিস নয়।"
          },
          {
            "en": "Ibn Kathir does cite a sound report near this theme: in Sahih al-Bukhari, Mujahid asked Ibn Abbas whether there is a prostration in Surah Sad; he said yes, recited that Allah's guided prophets are those whose guidance we are told to follow, and added that our Prophet is among those commanded to follow them. On the tears themselves, Sahih al-Bukhari elsewhere praises, among those Allah will shade, a man who remembered Allah alone and his eyes overflowed — a sound narration on the weeping this verse honours, though the commentators do not tie it to these words.",
            "bn": "এ প্রসঙ্গের কাছাকাছি ইবন কাসীর একটি সহীহ বর্ণনা আনেন। সহীহ বুখারীতে আছে, মুজাহিদ ইবন আব্বাসকে জিজ্ঞেস করলেন, সূরা সাদে কি সিজদা আছে? তিনি বললেন, হ্যাঁ। তারপর সেই আয়াত তিলাওয়াত করলেন, যাতে আল্লাহর হেদায়েতপ্রাপ্ত নবীদের পথ অনুসরণ করতে বলা হয়েছে, আর যোগ করলেন, আমাদের নবী ﷺ-ও তাঁদের একজন, যাঁদের সেই নবীদের অনুসরণ করার আদেশ দেওয়া হয়েছে। আর কান্নার ব্যাপারে, সহীহ বুখারীর আরেক জায়গায় আছে: আল্লাহ যাদের ছায়া দেবেন, তাদের একজন সেই ব্যক্তি, যে একা আল্লাহর জিকির করল আর তার চোখ দিয়ে অশ্রু ঝরল। এ আয়াত যে কান্নাকে সম্মান দেয়, এটি তার পক্ষে সহীহ বর্ণনা, যদিও তাফসীরকারেরা একে এ আয়াতের শব্দের সঙ্গে জোড়েন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Name ar-Rahman",
          "bn": "নাম কেন আর-রাহমান"
        },
        "p": [
          {
            "en": "The verse does not say the verses of Allah, or the verses of your Lord; it says the verses of ar-Rahman, the Most Merciful. As-Sa'di draws the point out: attaching the verses to this name shows that His verses are themselves part of His mercy to His servants. By them He guided them to the truth, gave them sight after blindness, pulled them out of misguidance, and taught them out of ignorance. Revelation is not a demand laid on people from outside; it is the same mercy that made them, now put into words.",
            "bn": "আয়াত বলে না 'আল্লাহর আয়াত', বলে না 'তোমার রবের আয়াত'; বলে 'আর-রাহমানের আয়াত', পরম দয়াময়ের আয়াত। সা'দী এর তাৎপর্য খুলে বলেন: আয়াতগুলোকে এই নামের সঙ্গে জোড়া হয়েছে, কারণ তাঁর আয়াত নিজেই বান্দাদের প্রতি তাঁর রহমতের অংশ। এই আয়াত দিয়েই তিনি তাদের সত্যের পথ দেখিয়েছেন, অন্ধত্বের পর চোখ খুলে দিয়েছেন, গোমরাহি থেকে টেনে তুলেছেন, অজ্ঞতা দূর করে শিখিয়েছেন। ওহি বাইরে থেকে মানুষের ঘাড়ে চাপানো কোনো দাবি নয়। যে রহমত মানুষকে সৃষ্টি করেছে, ওহি সেই রহমতই, এবার কথার রূপে।"
          },
          {
            "en": "What are these verses of ar-Rahman? Al-Qurtubi records more than one answer. Al-Hasan took it that they fell prostrate and wept within the prayer itself. Al-Asamm read the verses of ar-Rahman as the revealed Books that carry His oneness and His proofs, at whose recitation they would prostrate and weep. And it is related from Ibn Abbas that the Qur'an in particular is meant. The three answers differ over the reference but agree on the result, and it is the result the verse presses on a living heart.",
            "bn": "আর-রাহমানের এই আয়াত বলতে কী বোঝানো হয়েছে? কুরতুবী একাধিক জবাব উল্লেখ করেন। হাসান (বসরী) বুঝেছেন, তাঁরা নামাজের ভেতরেই সিজদায় লুটিয়ে পড়তেন আর কাঁদতেন। আসাম্মের মতে আর-রাহমানের আয়াত মানে নাজিল হওয়া কিতাবগুলো, যাতে আছে আল্লাহর একত্ব ও তাঁর প্রমাণ; সেগুলোর তিলাওয়াত শুনে তাঁরা সিজদা করতেন, কাঁদতেন। আর ইবন আব্বাস থেকে বর্ণিত, এখানে বিশেষভাবে কুরআনই উদ্দেশ্য। আয়াত বলতে কী বোঝায়, তা নিয়ে তিনটি জবাব আলাদা, কিন্তু ফল নিয়ে একমত। আর জীবন্ত অন্তরের কাছে আয়াত সেই ফলটাই চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Is the Prostration Owed",
          "bn": "সিজদা কি ওয়াজিব"
        },
        "p": [
          {
            "en": "That the reader prostrates here is agreed; whether he must is not. Ibn Kathir reports the scholars' consensus that prostration at this verse is legislated, done in imitation of these prophets and in step with their way of worship. Al-Qurtubi carries the sharper question. Abu Bakr ar-Razi argued from this very verse that the prostration is an obligation on reciter and hearer alike. Al-Kiya answered that this is far-fetched, for the description covers all of Allah's verses without exception, and shows the prophets' way of magnifying Him rather than proving a duty at one fixed verse.",
            "bn": "এখানে পাঠক সিজদা করেন, এ ব্যাপারে সবাই একমত; সিজদা করা বাধ্যতামূলক কিনা, তাতে একমত নন। ইবন কাসীর আলিমদের ইজমা উল্লেখ করেন যে এ আয়াতে সিজদা শরিয়তসম্মত (মাশরূ), এই নবীদের অনুসরণে এবং তাঁদের ইবাদতের ধারার সঙ্গে মিল রেখে। কুরতুবী আরও কঠিন প্রশ্নটি তোলেন। আবু বকর রাযী এই আয়াত থেকেই যুক্তি দেন, পাঠক ও শ্রোতা দুজনের উপরই এ সিজদা ওয়াজিব। ইলকিয়া জবাব দেন, এ যুক্তি টানাটানির, কারণ এ বর্ণনা আল্লাহর সব আয়াতের বেলায় খাটে, কোনো ব্যতিক্রম নেই। এটি নবীদের আল্লাহর বড়ত্ব ঘোষণার ধারা দেখায়, নির্দিষ্ট একটি আয়াতে কোনো বাধ্যবাধকতা প্রমাণ করে না।"
          },
          {
            "en": "Both al-Qurtubi and Ma'arif al-Quran add a gentler note: the scholars held it good for whoever prostrates at a sajda-verse to pray something fitted to the verse he has just read. For this one they teach a supplication that turns its own words back to Allah — O Allah, make me one of Your servants upon whom You bestowed favour, the guided who prostrate to You, who weep at the recitation of Your verses. The reader is being handed the very language of the verse to ask for the state it describes.",
            "bn": "কুরতুবী ও মাআরিফুল কুরআন দুটোতেই একটি কোমল কথা আছে: আলিমরা পছন্দ করেছেন, সিজদার আয়াতে যে সিজদা করে, সে যেন সদ্য পড়া আয়াতের সঙ্গে মিলিয়ে কোনো দোয়া করে। এ আয়াতের জন্য তাঁরা এমন একটি দোয়া শেখান, যা আয়াতের নিজের কথাগুলোই আল্লাহর কাছে ফিরিয়ে দেয়: হে আল্লাহ, আমাকে আপনার সেই বান্দাদের একজন করুন, যাঁদের উপর আপনি অনুগ্রহ করেছেন, যাঁরা হেদায়েতপ্রাপ্ত, আপনাকে সিজদা করেন, আপনার আয়াত তিলাওয়াতের সময় কাঁদেন। আয়াতের ভাষাটাই পাঠকের হাতে তুলে দেওয়া হচ্ছে, যেন আয়াত যে অবস্থার কথা বলে, সে সেটাই চেয়ে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Known by Their Falling",
          "bn": "লুটিয়ে পড়াতেই পরিচয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Quran, following Bayan ul-Quran, reads a purpose into the placing of this verse. The surah has just raised prophet after prophet very high, and a danger sits in that height: people have overstepped it before, as some called Uzair a son of God and others said the same of Isa. So the moment the exalting is done, the next stroke shows these same prophets face-down and in tears before Allah. Their greatness is real, and it is the greatness of servants — the higher the verse lifts them, the lower it shows them bowing.",
            "bn": "মাআরিফুল কুরআন, বায়ানুল কুরআনের অনুসরণে, এ আয়াতের অবস্থানে একটি উদ্দেশ্য দেখতে পায়। সূরা এইমাত্র একের পর এক নবীকে অনেক উঁচুতে তুলে ধরেছে, আর সেই উচ্চতায় একটা বিপদ লুকিয়ে থাকে। মানুষ আগেও সীমা ছাড়িয়েছে: কেউ উযায়েরকে আল্লাহর পুত্র বলেছে, কেউ ঈসা সম্পর্কে একই কথা বলেছে। তাই মর্যাদা তুলে ধরা শেষ হতেই পরের কথায় দেখানো হয়, এই নবীরাই আল্লাহর সামনে সিজদায় লুটিয়ে আছেন, চোখে পানি। তাঁদের মহত্ত্ব সত্য, তবে তা বান্দার মহত্ত্ব। আয়াত তাঁদের যত উঁচুতে তোলে, তত নিচু হয়ে নুয়ে পড়তে দেখায়।"
          },
          {
            "en": "So the sign of the favoured is set before us, and it is not out of reach. They were not marked by wonders we cannot copy but by what they did when the words came: they went down and they wept. The path we ask for daily is the path of exactly these people. To walk it is to let ar-Rahman's verses reach far enough in that the forehead follows and the eyes fill. Nothing rarer is asked of us, and nothing plainer. That is the imitation the verse invites.",
            "bn": "তাই অনুগ্রহপ্রাপ্তদের চিহ্ন আমাদের সামনে রাখা হলো, আর তা নাগালের বাইরে নয়। তাঁদের পরিচয় এমন কোনো অলৌকিক কাজে নয়, যা আমরা করতে পারি না। তাঁদের পরিচয় সেই কাজে, যা আল্লাহর কালাম এলে তাঁরা করতেন: সিজদায় লুটিয়ে পড়তেন, কাঁদতেন। যে পথ আমরা প্রতিদিন চাই, তা ঠিক এই মানুষগুলোরই পথ। সে পথে চলা মানে আর-রাহমানের আয়াতকে ভেতরে এতদূর পৌঁছাতে দেওয়া, যাতে কপাল নিজে থেকেই মাটিতে নেমে আসে, চোখ ভিজে ওঠে। আমাদের কাছে এর চেয়ে দুর্লভ কিছু চাওয়া হয়নি, এর চেয়ে সহজ কিছুও নয়। আয়াত এই অনুসরণের দিকেই ডাকে।"
          }
        ]
      }
    ]
  },
  "19:62": {
    "sections": [
      {
        "h": {
          "en": "Inside the Promised Gardens",
          "bn": "প্রতিশ্রুত বাগানের ভেতরে"
        },
        "p": [
          {
            "en": "This verse sits in a short passage that turns on one exception. Verse 19:59 spoke of a later generation who neglected the prayer and followed their desires, and warned that they would meet ghayy. Verse 19:60 opens a door: except whoever repents, believes and does righteous deeds; they will enter the Garden and will not be wronged in the least. Verse 19:61 names the place: the Gardens of 'Adn, promised by the Most Merciful to His servants in the unseen.",
            "bn": "আয়াতটি এমন এক ছোট অংশে বসানো, যার মোড় ঘোরে একটি ব্যতিক্রমে। ১৯:৫৯ আয়াতে এসেছে পরবর্তী এক প্রজন্মের কথা, যারা নামায নষ্ট করেছে আর প্রবৃত্তির পেছনে ছুটেছে। তাদের সতর্ক করা হয়েছে, তারা গাইয়ের মুখোমুখি হবে। ১৯:৬০ আয়াত তারপর দরজা খুলে দেয়: তবে যে তওবা করে, ঈমান আনে আর নেক আমল করে, সে জান্নাতে যাবে, আর তার উপর বিন্দুমাত্র যুলম হবে না। ১৯:৬১ আয়াত জায়গাটির নাম বলে দেয়: আদনের বাগান, যার ওয়াদা দয়াময় তাঁর বান্দাদের দিয়েছেন অদেখা জগতের বিষয় হিসেবে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, explains 'Adn as eternity, and the promise in the unseen as Gardens that believers hold true without ever having seen them. Our verse is the first look inside, and it is worth noticing what it shows first. Not rivers, not palaces, but what is heard there and what is eaten there. Then 19:63 closes the description: that is the Garden which We give as inheritance to those of Our servants who were God-fearing. Sound and sustenance stand between the promise and the naming of its heirs.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আদনের অর্থ চিরস্থায়িত্ব। আর অদেখা জগতের ওয়াদা মানে এমন বাগান, যা মুমিনরা কখনো চোখে না দেখেও সত্য বলে মানে। আমাদের আয়াত সেই বাগানের ভেতরে প্রথম দৃষ্টি। খেয়াল করার মতো ব্যাপার, প্রথমে কী দেখানো হলো। নদী নয়, প্রাসাদ নয়। দেখানো হলো সেখানে কী শোনা যায় আর কী খাওয়া হয়। তারপর ১৯:৬৩ আয়াত বর্ণনা শেষ করে: এই সেই জান্নাত, যার উত্তরাধিকারী আমি করি আমার বান্দাদের মধ্যে মুত্তাকীদের। ওয়াদা আর তার উত্তরাধিকারীদের নামের মাঝখানে দাঁড়িয়ে আছে দুটি জিনিস: শব্দ আর রিজিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk That Falls Away",
          "bn": "যে কথা ঝরে পড়ে"
        },
        "p": [
          {
            "en": "La yasma'una fiha laghwan: they will not hear in it any laghw. At-Tabari glosses the word as falsehood in speech and talk. Al-Qurtubi gathers four things under it: what is false in speech, what is obscene, what is superfluous, and whatever brings no benefit. Al-Baghawi lists falsehood, obscenity and superfluous talk, then relays Muqatil, who narrows it to the lying oath. Ibn Kathir calls it fallen, worthless speech with no meaning in it, and adds a telling phrase: as may be found in this world.",
            "bn": "লা ইয়াসমাউনা ফীহা লাগওয়ান: সেখানে তারা কোনো লাগব শুনবে না। তাবারী শব্দটির ব্যাখ্যা দেন কথাবার্তার ভেতরের অসার আর মিথ্যা বলে। কুরতুবী এর নিচে চারটি জিনিস জড়ো করেন: মিথ্যা কথা, অশ্লীল কথা, বাড়তি কথা, আর যে কথায় কোনো উপকার নেই। বাগাভী গোনেন মিথ্যা, অশ্লীলতা আর বাড়তি কথা। তারপর মুকাতিলের মত আনেন, যিনি একে সীমিত করেন মিথ্যা কসমে। ইবন কাসীর বলেন, এ হলো পড়ে যাওয়া, মূল্যহীন, অর্থহীন কথা। সঙ্গে জুড়ে দেন একটি অর্থপূর্ণ বাক্যাংশ: যেমনটা দুনিয়ায় পাওয়া যায়।"
          },
          {
            "en": "As-Sa'di widens the circle. Laghw is idle speech with no benefit, and also speech that brings sin: so they hear no insult there, no fault-finding, no word of disobedience to Allah, and no word that clouds the heart. Al-Qurtubi relays the widest reading from Ibn 'Abbas: laghw is everything in which there is no remembrance of Allah, meaning that their speech in the Garden is praise and glorification of Allah.",
            "bn": "সা'দী বৃত্তটা আরও বড় করেন। লাগব হলো উপকারহীন অনর্থক কথা, আবার গুনাহ ডেকে আনা কথাও। তাই সেখানে তারা কোনো গালি শুনবে না, কারও দোষ ধরা শুনবে না, আল্লাহর নাফরমানির কোনো কথা শুনবে না, মন বিষিয়ে দেওয়া কোনো কথাও না। সবচেয়ে বড় অর্থটি কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর সূত্রে: যে কথায় আল্লাহর জিকির নেই, তা-ই লাগব। অর্থাৎ জান্নাতে তাদের কথা হবে আল্লাহর হামদ আর তাসবীহ।"
          },
          {
            "en": "Al-Qurtubi shows the word at work with a hadith, which al-Bukhari records in his Sahih (934) from Abu Hurayrah. In the Arabic of that collection the Prophet ﷺ said: if you say to your companion on Friday, be quiet, while the imam is preaching, you have committed laghw. The example is striking. The words are not foul, and they are even meant to correct someone, yet in that moment they are laghw. The word covers more than ugly talk. It reaches any speech that is out of place.",
            "bn": "কুরতুবী শব্দটির ব্যবহার দেখান একটি হাদীস দিয়ে। বুখারী তাঁর সহীহ গ্রন্থে (৯৩৪) আবু হুরায়রা (রাঃ)-এর সূত্রে হাদীসটি এনেছেন। সেখানে আরবিতে নবী ﷺ বলেছেন: জুমার দিন ইমাম যখন খুতবা দিচ্ছেন, তখন যদি তুমি তোমার সঙ্গীকে বলো, চুপ করো, তবে তুমি লাগব করলে। উদাহরণটা চমকে দেওয়ার মতো। কথাটা অশ্লীল নয়, বরং কাউকে শুধরে দেওয়ার উদ্দেশ্যেই বলা। তবু সেই মুহূর্তে তা লাগব। শব্দটা তাই কেবল কুৎসিত কথায় আটকে থাকে না। বেজায়গায় বলা যেকোনো কথাই এর মধ্যে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Excepted, Yet Not of It",
          "bn": "ব্যতিক্রম, তবু ভিন্ন জাতের"
        },
        "p": [
          {
            "en": "Illa salaman: except salam. On the surface the grammar is odd, since salam is no kind of laghw, so how can it be excepted from laghw? Ibn Kathir, at-Tabari and al-Qurtubi all name the construction istithna' munqati', a disconnected exception, and al-Baghawi describes it as an exception from outside its own kind. At-Tabari then spells out the sense: but they hear salam. Al-Muyassar puts the whole clause plainly: the people of the Garden hear no false speech there, but they hear salam as a greeting to them.",
            "bn": "ইল্লা সালামা: সালাম ছাড়া। ওপর থেকে দেখলে ব্যাকরণটা অদ্ভুত ঠেকে। সালাম তো লাগবের কোনো প্রকার নয়, তাহলে লাগব থেকে তাকে বাদ দেওয়া হবে কীভাবে? ইবন কাসীর, তাবারী আর কুরতুবী তিনজনই একে বলেন ইসতিসনা মুনকাতি, অর্থাৎ বিচ্ছিন্ন ব্যতিক্রম। বাগাভী বলেন, এটি নিজের জাতের বাইরে থেকে আনা ব্যতিক্রম। তাবারী অর্থটা খুলে দেন: বরং তারা সালাম শুনবে। মুয়াসসার পুরো বাক্যটা সহজ কথায় বলে: জান্নাতবাসীরা সেখানে কোনো অসার কথা শুনবে না, শুনবে তাদের প্রতি অভিবাদন হিসেবে সালাম।"
          },
          {
            "en": "The construction matters for the meaning. The verse does not say that peace is a permitted share of idle talk. It says the sound of the Garden is of another substance altogether. Ibn Kathir sets beside it 56:25 and 56:26: they will not hear in it laghw or any sinful talk, only the saying, peace, peace. There too the exception stands outside what it excepts, and there too the ear is left with a single word.",
            "bn": "এই গঠনের প্রভাব পড়ে অর্থের ওপর। আয়াতটি বলছে না যে শান্তি অনর্থক কথারই এক অনুমোদিত অংশ। আয়াত বলছে, জান্নাতের শব্দ একেবারে ভিন্ন উপাদানে গড়া। ইবন কাসীর এর পাশে রাখেন ৫৬:২৫ ও ৫৬:২৬ আয়াত: সেখানে তারা শুনবে না কোনো লাগব, কোনো গুনাহের কথা, শুধু এই কথা: সালাম, সালাম। সেখানেও ব্যতিক্রমটি দাঁড়িয়ে আছে যা থেকে বাদ দেওয়া হলো তার বাইরে। সেখানেও কানে থেকে যায় একটিমাত্র শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Salam Reaches Them",
          "bn": "কার সালাম পৌঁছায় তাদের কানে"
        },
        "p": [
          {
            "en": "Who speaks this salam? At-Tabari gives one answer: it is the angels' greeting to them. Al-Qurtubi relays from Muqatil and others a double answer: the salam of some of them to others, and the salam of the angel to them. Al-Baghawi offers three, the last two under the words it is said: speech that brings them no harm, the greeting of one another and of the angels, and Allah's own greeting to them.",
            "bn": "এই সালাম কে বলে? তাবারীর উত্তর একটাই: ফেরেশতারা তাদের যে অভিবাদন জানায়, সেটাই। কুরতুবী মুকাতিল ও অন্যদের সূত্রে দুটি উত্তর আনেন: তাদের একে অপরকে সালাম দেওয়া, আর তাদের প্রতি ফেরেশতার সালাম। বাগাভী তিনটি কথা বলেন, শেষ দুটি 'বলা হয়' দিয়ে। এক, এমন কথা যাতে তাদের কোনো ক্ষতি নেই। দুই, পরস্পরের আর ফেরেশতাদের সালাম। তিন, তাদের প্রতি স্বয়ং আল্লাহর সালাম।"
          },
          {
            "en": "Others read the word more broadly. Al-Qurtubi calls salam a name that gathers all good: they hear in the Garden only what they love. Al-Baghawi argues from the root: salam contains safety, so they hear nothing there that would make them sinful. As-Sa'di fills the picture: remembrance of Allah, greeting, words of joy and glad tidings, good talk between brothers, the address of the Most Merciful. His reason is that the abode is Dar as-Salam, the Home of Peace, with nothing in it but complete peace.",
            "bn": "অন্যরা শব্দটিকে আরও বড় অর্থে পড়েন। কুরতুবী বলেন, সালাম এমন এক নাম যা সব কল্যাণকে একত্র করে, তাই জান্নাতে তারা শুধু সেটাই শুনবে যা তারা ভালোবাসে। বাগাভী যুক্তি দেন শব্দের মূল থেকে: সালামের ভেতরে আছে নিরাপত্তা, তাই সেখানে তারা গুনাহগার করার মতো কিছুই শুনবে না। সা'দী ছবিটা পূর্ণ করেন: আল্লাহর জিকির, সালাম, আনন্দ আর সুসংবাদের কথা, ভাইদের মধ্যে সুন্দর আলাপ, দয়াময়ের সম্বোধন। তাঁর যুক্তি, এ ঘর দারুস সালাম, শান্তির ঘর, সেখানে পূর্ণ শান্তি ছাড়া আর কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Mornings Without a Sunrise",
          "bn": "সূর্যোদয় ছাড়া সকাল"
        },
        "p": [
          {
            "en": "Wa lahum rizquhum fiha bukratan wa 'ashiyya: and they will have their provision in it, morning and evening. The commentators meet a question at once, because the Garden has no night and no day. At-Tabari answers that it means their food, and whatever food and drink they desire, in the measure of the morning and evening times of this world's days. The interval between their midday meal and supper in the Garden equals the interval between ours here, since there is neither night nor day there.",
            "bn": "ওয়া লাহুম রিযকুহুম ফীহা বুকরাতাঁও ওয়া আশিয়্যা: সেখানে সকালে আর সন্ধ্যায় তাদের জন্য থাকবে তাদের রিজিক। তাফসীরকারেরা এখানে সঙ্গে সঙ্গে একটি প্রশ্নের সামনে পড়েন, কারণ জান্নাতে রাত নেই, দিনও নেই। তাবারীর উত্তর: এর অর্থ তাদের খাবার, আর খাদ্য-পানীয়ের যা কিছু তারা চায়, দুনিয়ার দিনের সকাল আর সন্ধ্যার সময়ের পরিমাপে। দুনিয়ায় আমাদের দুপুরের খাবার আর রাতের খাবারের মাঝে যতটা ফাঁক, জান্নাতে তাদের দুই বেলার মাঝেও ততটা। কেননা সেখানে রাতও নেই, দিনও নেই।"
          },
          {
            "en": "At-Tabari compares the days of creation: He created the earth in two days (41:9), days by the measure of this world. Ibn Kathir reads the verse the same way: in the like of mornings and evenings, not that there is night or day there, but times that follow one another, whose passing they know by lights and brightness. He relays from ad-Dahhak from Ibn 'Abbas: the measures of night and day. Qatada, in at-Tabari and Ibn Kathir, says there are two hours in it, morning and evening, and no night, only brightness and light.",
            "bn": "তাবারী তুলনা টানেন সৃষ্টির দিনগুলোর সঙ্গে: তিনি পৃথিবী সৃষ্টি করেছেন দুই দিনে (৪১:৯), আর সেই দিন দুনিয়ার দিনের মাপে। ইবন কাসীরও আয়াতটি একইভাবে পড়েন: সকাল আর সন্ধ্যার মতো সময়ে। সেখানে রাত বা দিন আছে, ব্যাপারটা তা নয়। বরং একের পর এক আসা সময়, যার পেরিয়ে যাওয়া তারা টের পায় আলো আর উজ্জ্বলতা দিয়ে। তিনি দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: রাত আর দিনের পরিমাপ। তাবারী আর ইবন কাসীরে কাতাদা বলেন, সেখানে দুটি সময় আছে, সকাল আর সন্ধ্যা। রাত নেই, আছে শুধু আলো আর দীপ্তি।"
          },
          {
            "en": "Al-Qurtubi gives the measure reading from Ibn 'Abbas, Ibn Jurayj and others, comparing 34:12, where Sulayman's wind ran a month's journey in its morning and a month's in its evening. How the measure is known comes from Zuhayr ibn Muhammad, in at-Tabari and Ibn Kathir: there is no night in the Garden, they are in light forever, and they know night by curtains lowered and doors closed, and day by curtains raised and doors opened. Al-Qurtubi gives this as the saying of the scholars, not of the Prophet ﷺ.",
            "bn": "কুরতুবী পরিমাপের ব্যাখ্যাটি আনেন ইবন আব্বাস (রাঃ), ইবন জুরাইজ ও অন্যদের সূত্রে, আর তুলনা টানেন ৩৪:১২ আয়াতের সঙ্গে, যেখানে সুলাইমান (আঃ)-এর বাতাস সকালে এক মাসের পথ আর সন্ধ্যায় এক মাসের পথ পাড়ি দিত। পরিমাপটা কীভাবে বোঝা যায়, তা আসে যুহাইর ইবন মুহাম্মাদ থেকে, তাবারী আর ইবন কাসীরে: জান্নাতে রাত নেই, তারা চিরকাল আলোর মধ্যে। রাত তারা চেনে পর্দা নামানো আর দরজা বন্ধ হওয়া দেখে, দিন চেনে পর্দা ওঠানো আর দরজা খোলা দেখে। কুরতুবী একে বলেন আলেমদের কথা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Meals, or Without End",
          "bn": "দুই বেলা, নাকি অফুরান"
        },
        "p": [
          {
            "en": "Why name these two times at all? Another line of explanation looks at the first listeners. At-Tabari relays from Yahya, whom al-Qurtubi names as Yahya ibn Abi Kathir, that the Arabs of that time counted anyone who found both a midday meal and a supper as living in comfort, so Allah revealed this. From Qatada he relays that people marvelled at whoever got both. Ibn Kathir gives it from al-Hasan, Qatada and others: the Qur'an came down on what they held to be ease.",
            "bn": "এই দুটি সময়ের নামই বা কেন নেওয়া হলো? ব্যাখ্যার আরেকটি ধারা তাকায় প্রথম শ্রোতাদের দিকে। তাবারী ইয়াহইয়ার সূত্রে আনেন, কুরতুবী যাঁর পুরো নাম বলেন ইয়াহইয়া ইবন আবী কাসীর: সে যুগের আরবরা দুপুর আর রাত দুই বেলার খাবার যে পেত, তাকে সুখী মানুষ মনে করত। তাই আল্লাহ এ আয়াত নাযিল করেন। কাতাদার সূত্রে তিনি আনেন, কেউ দুই বেলা খাবার পেলে লোকে অবাক হয়ে যেত। ইবন কাসীর কথাটি আনেন হাসান বসরী, কাতাদা ও অন্যদের সূত্রে: তারা যাকে সুখ মনে করত, কুরআন সেই ভাষাতেই নেমেছে।"
          },
          {
            "en": "Mujahid takes the opposite line. In at-Tabari and Ibn Kathir he says: there is no morning there and no evening, but it is brought to them as they used to desire it in this world. So the two named times are not hours on a clock at all. Others read them as a figure for supply that never stops. Al-Qurtubi gives the view that their provision there is never cut off, as in 56:33, neither cut off nor withheld, just as one says, I spend morning and evening remembering you, meaning always.",
            "bn": "মুজাহিদ যান উল্টো পথে। তাবারী আর ইবন কাসীরে তাঁর কথা: সেখানে সকালও নেই, সন্ধ্যাও নেই। বরং দুনিয়ায় তারা যেমনটা চাইত, তেমনভাবেই রিজিক তাদের কাছে আনা হবে। তাহলে নাম নেওয়া দুই বেলা আসলে ঘড়ির কোনো সময় নয়। অন্যরা দুই শব্দকে পড়েন কখনো না থামা জোগানের রূপক হিসেবে। কুরতুবী একটি মত আনেন যে সেখানে তাদের রিজিক কখনো বন্ধ হবে না, যেমন ৫৬:৩৩ আয়াতে আছে: যা শেষও হবে না, নিষিদ্ধও হবে না। মানুষ যেমন বলে, সকাল-সন্ধ্যা তোমাকে মনে করি, মানে সবসময়।"
          },
          {
            "en": "Al-Muyassar takes the same side: food and drink always, whenever they wish, neither confined nor limited. Al-Baghawi records the view that the phrase means ease of living and ample provision. As-Sa'di holds both together: their provision continues whenever they wish, and yet part of its completeness is that it comes at known times, so that its arrival is felt the more. The difference itself stays: Mujahid and Qatada read the same two words in opposite directions.",
            "bn": "মুয়াসসারও একই দিকে: খাদ্য আর পানীয় সবসময়, যখনই তারা চাইবে, কোনো সীমা বা মাপজোখ ছাড়া। বাগাভী একটি মত উল্লেখ করেন যে কথাটির অর্থ সচ্ছল জীবন আর প্রশস্ত রিজিক। সা'দী দুই দিককে একসঙ্গে ধরেন: রিজিক চলতেই থাকবে, যখনই তারা চাইবে। তবু এর পূর্ণতার একটা অংশ হলো, তা আসবে নির্দিষ্ট সময়ে, যাতে এর আগমন মনে আরও গভীর দাগ কাটে। মতভেদটা তবু থেকেই যায়: মুজাহিদ আর কাতাদা একই দুটি শব্দ পড়েন সম্পূর্ণ উল্টো দুই দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glorifying at Both Ends",
          "bn": "দুই প্রান্তে তাসবীহ"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a hadith from the two Sahihs here, through Imam Ahmad from Ma'mar from Hammam from Abu Hurayrah. In al-Bukhari's wording (3245), by the same route, the Prophet ﷺ said: \"The first group who will enter Paradise will be (glittering) like the moon when it is full. They will not spit or blow their noses or relieve nature. Their utensils will be of gold and their combs of gold and silver; in their censers the aloe wood will be used, and their sweat will smell like musk.\"",
            "bn": "ইবন কাসীর এখানে দুই সহীহ গ্রন্থের একটি হাদীস আনেন, ইমাম আহমাদের সূত্রে মা'মার থেকে, তিনি হাম্মাম থেকে, তিনি আবু হুরায়রা (রাঃ) থেকে। একই সূত্রে বুখারীর ভাষায় (৩২৪৫) নবী ﷺ বলেছেন: \"জান্নাতে প্রথম যে দলটি প্রবেশ করবে, তাদের চেহারা হবে পূর্ণিমার রাতের চাঁদের মতো। তারা সেখানে থুথু ফেলবে না, নাক ঝাড়বে না, মলত্যাগ করবে না। সেখানে তাদের পাত্র হবে সোনার, চিরুনি হবে সোনা আর রুপার। তাদের ধুনুচিতে জ্বলবে আগর কাঠ, আর তাদের ঘাম হবে মিশকের মতো সুগন্ধি।\""
          },
          {
            "en": "The hadith goes on: \"Everyone of them will have two wives; the marrow of the bones of the wives' legs will be seen through the flesh out of excessive beauty. They (i.e. the people of Paradise) will neither have differences nor hatred amongst themselves; their hearts will be as if one heart and they will be glorifying Allah in the morning and in the evening.\" It is in al-Bukhari's Sahih. Ibn Kathir cites it to show that the Garden has times that follow one another, though not night and day.",
            "bn": "হাদীসটি চলতে থাকে: \"তাদের প্রত্যেকের থাকবে দুজন স্ত্রী। অপরূপ সৌন্দর্যের কারণে তাদের পায়ের হাড়ের মজ্জা মাংসের ভেতর দিয়ে দেখা যাবে। তাদের মধ্যে থাকবে না কোনো মতভেদ, থাকবে না কোনো বিদ্বেষ। তাদের সবার অন্তর হবে যেন একটি অন্তর। তারা সকালে আর সন্ধ্যায় আল্লাহর তাসবীহ পাঠ করবে।\" হাদীসটি বুখারীর সহীহ গ্রন্থে আছে। ইবন কাসীর এটি আনেন এ কথা দেখাতে যে জান্নাতে রাত-দিন না থাকলেও একের পর এক আসা সময় আছে।"
          },
          {
            "en": "Notice what the hadith speaks of. Its bukratan wa 'ashiyya belongs to glorification, not to meals, so it does not explain the provision clause by itself. Yet it sits close to the first half of the verse: hearts like one heart, no difference and no hatred, and the hours filled with praise of Allah. A place with no laghw is a place with nothing to quarrel over. The other reports brought here are left aside; Ibn Abi Hatim, who records one of them, himself calls it munkar.",
            "bn": "খেয়াল করুন, হাদীসটি কিসের কথা বলছে। এর 'সকালে আর সন্ধ্যায়' তাসবীহের সঙ্গে যুক্ত, খাবারের সঙ্গে নয়। তাই এটি একা রিজিকের অংশটির ব্যাখ্যা দেয় না। তবু আয়াতের প্রথম অর্ধেকের খুব কাছাকাছি এর অবস্থান: সবার অন্তর যেন একটি অন্তর, মতভেদ নেই, বিদ্বেষ নেই, আর সময়গুলো ভরা আল্লাহর প্রশংসায়। যেখানে লাগব নেই, সেখানে ঝগড়া করার মতো কিছুও নেই। এখানে আনা অন্য বর্ণনাগুলো বাদ রাখা হলো। তার একটি যিনি বর্ণনা করেছেন, সেই ইবন আবী হাতিম নিজেই একে মুনকার বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rehearsing That Quiet Now",
          "bn": "সেই নীরবতার মহড়া এখনই"
        },
        "p": [
          {
            "en": "The Qur'an describes believers in this world with the same word. In 23:3 they turn away from laghw. In 25:72, when they pass by laghw, they pass by with dignity. In 28:55, when they hear laghw they turn away and say: to us our deeds and to you yours; salam 'alaykum, we do not seek the ignorant. That verse holds both words of ours in a single exchange: laghw met, and salam given back. What the Garden makes permanent, the believer practises here by choice.",
            "bn": "দুনিয়ার মুমিনদের বর্ণনাতেও কুরআন একই শব্দ ব্যবহার করে। ২৩:৩ আয়াতে তারা লাগব থেকে মুখ ফিরিয়ে রাখে। ২৫:৭২ আয়াতে, লাগবের পাশ দিয়ে গেলে তারা সম্মানের সঙ্গে পেরিয়ে যায়। ২৮:৫৫ আয়াতে, লাগব কানে এলে তারা মুখ ফিরিয়ে নেয় আর বলে: আমাদের আমল আমাদের, তোমাদের আমল তোমাদের, তোমাদের প্রতি সালাম, আমরা অজ্ঞদের সঙ্গ চাই না। এই আয়াতে আমাদের আয়াতের দুটি শব্দই এক কথোপকথনে এসে গেছে: লাগবের মুখোমুখি হওয়া, আর জবাবে সালাম দেওয়া। জান্নাত যা স্থায়ী করে দেয়, মুমিন এখানে তা চর্চা করে নিজের ইচ্ছায়।"
          },
          {
            "en": "That makes the verse practical rather than an escape. It comes straight after a generation who lost the prayer and followed their desires, and after a door opened for whoever repents. As-Sa'di's list of what is absent there reads like a list of what fills an ordinary day: the insult, the fault-finding, the word of disobedience, the remark that clouds someone's heart. Each of them can be cut now, one at a time: a rumour not passed on, an argument not joined, a provocation answered with a word of peace.",
            "bn": "ফলে আয়াতটি পালানোর স্বপ্ন নয়, হাতে-কলমে কাজের কথা। এটি এসেছে ঠিক সেই প্রজন্মের কথার পরে, যারা নামায নষ্ট করেছে আর প্রবৃত্তির পেছনে ছুটেছে। এসেছে তওবাকারীর জন্য দরজা খুলে দেওয়ার পরে। সেখানে কী কী থাকবে না, সা'দীর সেই তালিকা যেন আমাদের সাধারণ একটা দিনেরই তালিকা: গালি, দোষ ধরা, নাফরমানির কথা, কারও মন বিষিয়ে দেওয়া মন্তব্য। এর প্রতিটি এখনই ছাঁটা যায়, একটা একটা করে। একটা গুজব আর না ছড়ানো, একটা তর্কে না জড়ানো, একটা খোঁচার জবাবে শান্তির একটা কথা বলা।"
          },
          {
            "en": "The provision clause carries a quieter lesson. The first listeners counted two meals a day as comfort, and the verse met them there. Whoever has today's food has a share of what they called ease, and owes thanks for it. The heirs of the Garden, says 19:63, are the God-fearing, and taqwa of the tongue is part of that fear. Whoever wants to be at home where only salam is heard begins by making salam the usual sound of their own mouth.",
            "bn": "রিজিকের অংশটিতে আছে আরও নিঃশব্দ এক শিক্ষা। প্রথম শ্রোতারা দিনে দুই বেলা খাবারকেই সুখ মনে করত, আর আয়াত তাদের সঙ্গে কথা বলেছে সেই জায়গা থেকেই। আজকের খাবার যার আছে, সে তাদের সেই সুখের একটা ভাগ পেয়েছে, আর এর জন্য তার শোকর করা উচিত। ১৯:৬৩ আয়াত বলে, জান্নাতের উত্তরাধিকারী মুত্তাকীরা, আর জিহ্বার তাকওয়া সেই তাকওয়ারই অংশ। যেখানে শুধু সালাম শোনা যায়, সেখানে যে স্বস্তি পেতে চায়, তার শুরু হয় নিজের মুখের স্বাভাবিক সুর সালাম বানিয়ে।"
          }
        ]
      }
    ]
  },
  "19:63": {
    "sections": [
      {
        "h": {
          "en": "Nine Words Close the Picture",
          "bn": "নয় শব্দে ছবির ইতি"
        },
        "p": [
          {
            "en": "Tilka l-jannatu llati nurithu min 'ibadina man kana taqiyya: that is the Garden which We give as an inheritance to those of Our servants who were God-fearing. The verse is nine Arabic words, and it closes a passage. In 19:60 those who repent, believe and do righteous deeds enter the Garden. In 19:61 it is named, gardens of 'Adn that the Most Merciful promised His servants in the unseen. In 19:62 we hear what is heard and eaten there. This verse turns back, points at all of it, and says who receives it.",
            "bn": "তিলকাল জান্নাতুল্লাতী নূরিসু মিন ইবাদিনা মান কানা তাকিয়্যা: এই সেই জান্নাত, আমার বান্দাদের মধ্যে যারা মুত্তাকী ছিল, যার উত্তরাধিকারী আমি তাদের করি। আরবিতে আয়াতটি নয়টি শব্দের, আর এতে একটি অংশের সমাপ্তি। ১৯:৬০ আয়াতে যারা তওবা করে, ঈমান আনে আর নেক আমল করে, তারা জান্নাতে প্রবেশ করে। ১৯:৬১ আয়াতে তার নাম আসে: আদনের বাগান, যার ওয়াদা দয়াময় তাঁর বান্দাদের দিয়েছেন অদেখা অবস্থায়। ১৯:৬২ আয়াতে শোনা যায় সেখানে কী শোনা যায় আর কী খাওয়া হয়। এ আয়াত পেছনে ফিরে পুরো ছবিটার দিকে ইশারা করে, তারপর বলে দেয় কে তা পাবে।"
          },
          {
            "en": "Five of the commentators read here tie the pointing word to that description. At-Tabari has Allah say: this Garden whose description I gave you, O people. Ibn Kathir: this Garden that We described with these magnificent attributes. Al-Qurtubi: this Garden whose people's states We described. Those three render the Arabic tilka, that, as this; as-Sa'di and the Muyassar keep that, the Garden described by what was mentioned. For the description itself the reader can turn to 19:62. Here the weight falls on two things the verse adds: the verb, and the condition.",
            "bn": "এখানে পড়া পাঁচজন তাফসীরকার ইশারার শব্দটিকে ওই বর্ণনার সঙ্গেই জুড়ে দেন। তাবারীর ভাষ্যে আল্লাহ বলছেন: হে মানুষ, এই সেই জান্নাত, যার গুণাবলি আমি তোমাদের শুনিয়েছি। ইবন কাসীর বলেন: এই জান্নাত, যাকে আমি এসব মহান গুণে বর্ণনা করেছি। কুরতুবী বলেন: এই জান্নাত, যার অধিবাসীদের অবস্থা আমি বর্ণনা করেছি। আরবিতে শব্দটা তিলকা, অর্থাৎ ওই। এ তিনজন তার ব্যাখ্যা করেছেন 'এই' দিয়ে। সা'দী আর মুয়াসসার 'ওই'-ই রেখেছেন: আগে যে গুণের কথা এসেছে, সেই গুণের জান্নাত। বর্ণনাটা পাঠক ১৯:৬২ আয়াতে পাবেন। এখানে মনোযোগ আয়াতের নতুন দুটি জিনিসে: ক্রিয়াপদটি আর শর্তটি।"
          }
        ]
      },
      {
        "h": {
          "en": "An Inheritance Thread in Maryam",
          "bn": "মারইয়াম সূরায় উত্তরাধিকারের সুতো"
        },
        "p": [
          {
            "en": "The root of nurithu, w-r-th, runs through this sura. Zakariyya (AS) asks in 19:5 and 19:6 for an heir who will inherit from him and from the family of Ya'qub. In 19:40 Allah says that it is He who inherits the earth and whoever is on it, and in 19:80 that He will inherit from the boaster what he speaks of. In those verses the verb is plain: someone inherits. Here alone it is causative. He who inherits everything is He who makes others inherit the Garden.",
            "bn": "নূরিসু শব্দের ধাতু ও-র-স, আর এ ধাতু গোটা সূরা জুড়ে ফিরে ফিরে আসে। ১৯:৫ ও ১৯:৬ আয়াতে যাকারিয়া (আঃ) এমন এক ওয়ারিস চান, যে তাঁর এবং ইয়াকুবের বংশের উত্তরাধিকার পাবে। ১৯:৪০ আয়াতে আল্লাহ বলেন, পৃথিবী আর তার উপর যারা আছে, সবকিছুর উত্তরাধিকারী তিনিই। ১৯:৮০ আয়াতে বলেন, দাম্ভিক লোকটি যার কথা বলে বেড়ায়, তার উত্তরাধিকারী হবেন তিনি। ওসব আয়াতে ক্রিয়াটি সরল: কেউ উত্তরাধিকার পায়। কেবল এখানে তা অন্যকে উত্তরাধিকারী বানানোর অর্থে। যিনি সবকিছুর উত্তরাধিকারী, তিনিই অন্যদের জান্নাতের উত্তরাধিকারী করেন।"
          },
          {
            "en": "The adjective in the condition, taqiyy, has its own short history in the sura. It is said of Yahya (AS) in 19:13, wa kana taqiyya, and he was God-fearing: the heir Zakariyya had prayed for. Maryam uses it in 19:18 when she seeks refuge in the Most Merciful from the one who appeared before her, in kunta taqiyya, if you are God-fearing. Then it returns here as the mark of the Garden's heirs. The articles on 19:5 and 19:13 treat those verses; read in sequence, a word that first described a prophet now describes whoever among Allah's servants shares it.",
            "bn": "শর্তের বিশেষণ তাকী শব্দটিরও এ সূরায় ছোট্ট একটা ইতিহাস আছে। ১৯:১৩ আয়াতে ইয়াহইয়া (আঃ) সম্পর্কে বলা হয়েছে, ওয়া কানা তাকিয়্যা, তিনি ছিলেন মুত্তাকী। ইনিই সেই ওয়ারিস, যার জন্য যাকারিয়া (আঃ) দোয়া করেছিলেন। ১৯:১৮ আয়াতে মারইয়াম শব্দটি বলেন, যখন সামনে আসা লোকটির থেকে তিনি দয়াময়ের আশ্রয় চান: ইন কুনতা তাকিয়্যা, যদি তুমি মুত্তাকী হও। তারপর শব্দটি এখানে ফিরে আসে জান্নাতের ওয়ারিসদের পরিচয় হয়ে। ১৯:৫ ও ১৯:১৩ আয়াতের আলোচনা নিজ নিজ জায়গায় আছে। ক্রমানুসারে পড়লে দেখা যায়, যে শব্দ প্রথমে এক নবীর গুণ ছিল, তা এখন আল্লাহর বান্দাদের মধ্যে যে কেউ ওই গুণ ধারণ করে, তার পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwellings, or the Gift Itself",
          "bn": "বাসস্থান, নাকি দানটাই"
        },
        "p": [
          {
            "en": "What does it mean to be given the Garden as an inheritance? The commentators answer in two ways. At-Tabari reads the verb concretely: nurithu means We give as an inheritance the dwellings in it that belonged to the people of the Fire. Al-Baghawi keeps that picture as a second reading, introduced with it is said: Allah gives His believing servants as an inheritance the dwellings that would have belonged to the people of the Fire, had they believed. On this reading the places were real and prepared; others lost them, and the heirs take them up.",
            "bn": "জান্নাতকে উত্তরাধিকার হিসেবে দেওয়ার মানে কী? তাফসীরকারদের উত্তর দুই রকম। তাবারী ক্রিয়াটিকে নেন বাস্তব অর্থে: নূরিসু মানে, জাহান্নামবাসীদের জন্য জান্নাতে যে বাসস্থান ছিল, তার উত্তরাধিকারী আমি এদের করি। বাগাভী এ ছবিটি রাখেন দ্বিতীয় মত হিসেবে, 'বলা হয়েছে' কথাটি দিয়ে: আল্লাহ তাঁর মুমিন বান্দাদের সেই বাসস্থানের উত্তরাধিকারী করবেন, যা জাহান্নামবাসীদের হতো, যদি তারা ঈমান আনত। এ পাঠে জায়গাগুলো সত্যিই ছিল, প্রস্তুত করা ছিল। অন্যরা তা হারিয়েছে, আর ওয়ারিসরা তা বুঝে নেয়।"
          },
          {
            "en": "Al-Baghawi's first gloss is plainer: na'ti wa nunzil, We give and We settle them in it. The Muyassar is plainer still: We give it to Our God-fearing servants as an inheritance, and grant it to them. As-Sa'di draws out what the word holds of permanence: We make it their lasting home, which they do not leave and from which they seek no change. These three say nothing of anyone else's dwellings. On their reading the word says two things only: the Garden is given, and once given it is kept.",
            "bn": "বাগাভীর প্রথম ব্যাখ্যা আরও সোজা: না'তী ওয়া নুনযিল, আমি দিই আর সেখানে বসিয়ে দিই। মুয়াসসার আরও সাদামাটা: আমার মুত্তাকী বান্দাদের আমি তা উত্তরাধিকার হিসেবে দিই, তাদের হাতে তুলে দিই। সা'দী শব্দটির ভেতরের স্থায়িত্বটুকু বের করে আনেন: আমি তা তাদের চিরস্থায়ী নিবাস বানিয়ে দিই। সেখান থেকে তারা কোথাও যায় না, অন্য কিছুতে বদলাতেও চায় না। এ তিনটি ব্যাখ্যায় অন্য কারও বাসস্থানের কোনো কথা নেই। তাঁদের পাঠে শব্দটি কেবল দুটি কথা বলে: জান্নাত দেওয়া হয়, আর একবার দেওয়া হলে তা আর হাতছাড়া হয় না।"
          },
          {
            "en": "Both readings are in the sources, and neither is set aside here. The dwellings reading has its narration, and it is treated elsewhere: the 19:39 article gives at-Tabari's picture of it, and the 23:11 article quotes the report on the two dwellings that every person has. None of the commentaries read for this verse attaches a hadith to it. The reports Ibn Kathir brings in this passage, on the first group to enter the Garden and on the martyrs' provision, concern 19:62 and are discussed there.",
            "bn": "দুটি পাঠই উৎসে আছে, আর এখানে কোনোটিকেই বাদ দেওয়া হচ্ছে না। বাসস্থানের পাঠের পেছনে একটি বর্ণনা আছে, যার আলোচনা অন্য জায়গায় হয়েছে। ১৯:৩৯ আয়াতের প্রবন্ধে আছে তাবারীর আঁকা ছবিটি, আর ২৩:১১ আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে সেই বর্ণনা, যাতে বলা হয়েছে প্রত্যেক মানুষের দুটি বাসস্থান থাকে। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। এ অংশে ইবন কাসীর যে বর্ণনাগুলো আনেন, জান্নাতে প্রবেশকারী প্রথম দল আর শহীদদের রিযিক নিয়ে, সেগুলো ১৯:৬২ আয়াতের বিষয়, আলোচনাও সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ya'qub's Doubled Ra",
          "bn": "ইয়াকুবের তাশদীদওয়ালা রা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records how the verb is read. He gives nurithu, with the ra light, and reports that Ya'qub read nuwarrithu, with the waw carrying a fatha and the ra doubled. Al-Qurtubi prefers the light reading and gives his reason in a single verse: thumma awrathna l-kitab, then We gave the Book as an inheritance (35:32). The light form is the one the Qur'an uses there, and he reads this verse to match it. On either reading the subject is the same: it is Allah who makes the heirs inherit.",
            "bn": "ক্রিয়াটি কীভাবে পড়া হয়, কুরতুবী তা লিখে রেখেছেন। তিনি পড়েন নূরিসু, রা হালকা রেখে। আর জানান, ইয়াকুব পড়েছেন নুওয়াররিসু, ওয়াও-এ যবর আর রা-তে তাশদীদ দিয়ে। কুরতুবী হালকা পাঠটিকেই বেছে নেন, আর কারণ হিসেবে একটি আয়াত আনেন: সুম্মা আওরাসনাল কিতাব, তারপর আমি কিতাবের উত্তরাধিকারী করলাম (৩৫:৩২)। সেখানে কুরআন হালকা রূপটিই ব্যবহার করেছে, আর কুরতুবী এ আয়াতকেও তার সঙ্গে মিলিয়ে পড়েন। যে পাঠই ধরা হোক, কর্তা একই: আল্লাহই ওয়ারিসদের উত্তরাধিকার দেন।"
          },
          {
            "en": "That verse is worth setting beside ours, as al-Qurtubi does. In 35:32 the inheritance is the Book, given to those We chose min 'ibadina, of Our servants. Here it is the Garden, given min 'ibadina, of Our servants, to whoever was God-fearing. Al-Qurtubi also reports, under it is said, that the clause has its order reversed, and that its sense is nurithu man kana taqiyyan min 'ibadina: We give it as an inheritance to whoever was God-fearing, of Our servants. In that arrangement the heir is named by his quality first.",
            "bn": "কুরতুবী যেমন করেছেন, ওই আয়াতটি এ আয়াতের পাশে রেখে দেখার মতো। ৩৫:৩২ আয়াতে উত্তরাধিকার হলো কিতাব, যা দেওয়া হয়েছে তাদের, যাদের আমি বেছে নিয়েছি মিন ইবাদিনা, আমার বান্দাদের মধ্য থেকে। এখানে উত্তরাধিকার জান্নাত, যা দেওয়া হয় মিন ইবাদিনা, আমার বান্দাদের মধ্য থেকে তাকে, যে মুত্তাকী ছিল। কুরতুবী 'বলা হয়েছে' বলে আরেকটি মতও জানান: বাক্যটিতে আগে-পিছে করা হয়েছে, আর আসল বিন্যাস হলো নূরিসু মান কানা তাকিয়্যান মিন ইবাদিনা। অর্থাৎ, যে মুত্তাকী ছিল, আমার বান্দাদের মধ্যে তাকেই আমি উত্তরাধিকারী করি। এ বিন্যাসে ওয়ারিসের পরিচয় আসে আগে তার গুণ দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes Someone Taqiyy",
          "bn": "কাকে বলে তাকী"
        },
        "p": [
          {
            "en": "Man kana taqiyya: whoever was God-fearing. At-Tabari defines it as having guarded against Allah's punishment by performing what He made obligatory and avoiding disobedience to Him. The Muyassar describes the heirs as Our servants who fear Us, by carrying out Our commands and keeping away from what We forbade. Al-Qurtubi gives the words of Ibn 'Abbas (RA): whoever feared Me and acted in obedience to Me. Al-Baghawi says only: the God-fearing among His servants. Each definition joins an inner fear to an outward deed.",
            "bn": "মান কানা তাকিয়্যা: যে মুত্তাকী ছিল। তাবারীর সংজ্ঞায় তাকী সে, যে আল্লাহর ফরজগুলো আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে তাঁর আযাব থেকে নিজেকে বাঁচিয়েছে। মুয়াসসার ওয়ারিসদের বর্ণনা দেয় এভাবে: আমার সেই বান্দারা, যারা আমার হুকুম মেনে আর আমার নিষেধ এড়িয়ে আমাকে ভয় করে চলে। কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর কথা: যে আমাকে ভয় করেছে আর আমার আনুগত্যে আমল করেছে। বাগাভী শুধু বলেন: তাঁর বান্দাদের মধ্যে যারা মুত্তাকী। প্রতিটি সংজ্ঞাই ভেতরের ভয়কে বাইরের আমলের সঙ্গে জুড়ে দেয়।"
          },
          {
            "en": "So the definitions agree: taqwa is a fear that shows in conduct, in what is done and what is left. The 19:72 article sets out at length who counts as having feared, and that need not be repeated. What this verse adds is in its verb. The condition is worded with kana, was: the heirs are described as they had been. The description looks at a life from its far end, and a life still being lived has not yet finished answering to it.",
            "bn": "তাহলে সংজ্ঞাগুলো এক জায়গায় মেলে: তাকওয়া এমন ভয়, যা আচরণে ধরা পড়ে। কী করা হলো আর কী ছেড়ে দেওয়া হলো, তাতেই তার পরিচয়। কারা ভয় করেছে বলে গণ্য, ১৯:৭২ আয়াতের প্রবন্ধে তা বিস্তারিত এসেছে, এখানে আর পুনরাবৃত্তির দরকার নেই। এ আয়াত নতুন যা যোগ করে, তা তার ক্রিয়ায়। শর্তটা বলা হয়েছে কানা দিয়ে, অর্থাৎ 'ছিল'। ওয়ারিসদের বর্ণনা দেওয়া হয়েছে তারা যেমন ছিল তেমনভাবে। বর্ণনাটা জীবনকে দেখে তার শেষ প্রান্ত থেকে। যে জীবন এখনো চলছে, তার জবাব দেওয়া এখনো শেষ হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedient in Ease and Hardship",
          "bn": "সুদিনে-দুর্দিনে অনুগত"
        },
        "p": [
          {
            "en": "Ibn Kathir fills in the definition with a portrait. The God-fearing heirs, he says, are those who obey Allah, mighty and majestic, in ease and in hardship, who restrain their anger and pardon people. His wording echoes 3:134, which describes those who spend in ease and in hardship, restrain anger and pardon people. Where that verse speaks of spending, his gloss speaks of obedience. As-Sa'di reaches the same passage from the verse before it, citing 3:133: a Garden as wide as the heavens and the earth, prepared for the God-fearing.",
            "bn": "ইবন কাসীর সংজ্ঞাটিকে একটি পূর্ণ ছবিতে রূপ দেন। তাঁর ভাষায় মুত্তাকী ওয়ারিসরা হলো তারা, যারা সচ্ছলতায় ও সংকটে মহামহিম আল্লাহর আনুগত্য করে, রাগ চেপে রাখে আর মানুষকে মাফ করে দেয়। তাঁর কথায় ৩:১৩৪ আয়াতের প্রতিধ্বনি শোনা যায়। সেখানে বলা হয়েছে তাদের কথা, যারা সচ্ছলতায় ও সংকটে খরচ করে, রাগ সংবরণ করে আর মানুষকে ক্ষমা করে। আয়াতে যেখানে খরচের কথা, তাঁর ব্যাখ্যায় সেখানে আনুগত্যের কথা। সা'দী একই অংশে পৌঁছান তার আগের আয়াত থেকে। তিনি আনেন ৩:১৩৩: আসমান-জমিনের মতো প্রশস্ত এক জান্নাত, যা প্রস্তুত করা হয়েছে মুত্তাকীদের জন্য।"
          },
          {
            "en": "So two commentators, each on his own line, point to adjoining verses: one to the Garden prepared for the God-fearing, the other to the description of who they are. Read together, they tie the single word taqiyy here to that fuller passage in Al 'Imran. Taqwa there is not only worship and abstaining. It is also how a person behaves when wronged: the anger held back, the offence forgiven, and the same obedience whether the day is easy or hard.",
            "bn": "দুই তাফসীরকার নিজ নিজ পথে পাশাপাশি দুটি আয়াতের দিকে ইশারা করেন। একজন দেখান মুত্তাকীদের জন্য প্রস্তুত জান্নাত, অন্যজন দেখান তারা কেমন মানুষ। দুটি একসঙ্গে পড়লে এখানকার তাকী শব্দটি জুড়ে যায় আলে ইমরানের সেই বিস্তারিত অংশের সঙ্গে। সেখানে তাকওয়া শুধু ইবাদত আর বিরত থাকা নয়। অন্যায়ের শিকার হলে মানুষ কেমন আচরণ করে, তাও তাকওয়ার অংশ: রাগ সামলে রাখা, অপরাধ মাফ করে দেওয়া, আর দিন সহজ হোক বা কঠিন, আনুগত্য একই রকম রাখা।"
          },
          {
            "en": "Ibn Kathir then gives the parallel that shares this verse's word. At the opening of Surat al-Mu'minun the believers are described, beginning with those humble in their prayer, until the verdict: those are the heirs, who inherit al-Firdaws and abide in it for ever (23:1 to 23:11). He sets that passage beside this verse with the words: as Allah said. The 23:11 article treats those verses and their word inherit at length; here it is enough that Ibn Kathir reads the qualities listed there as the qualities of the taqiyy.",
            "bn": "এরপর ইবন কাসীর এমন একটি সমান্তরাল আয়াত আনেন, যাতে এ আয়াতের শব্দটিই আছে। সূরা মুমিনূনের শুরুতে মুমিনদের বর্ণনা দেওয়া হয়েছে, নামাযে বিনয়ীদের কথা দিয়ে শুরু করে শেষ রায় পর্যন্ত: তারাই ওয়ারিস, যারা ফিরদাউসের উত্তরাধিকার পাবে, সেখানে তারা চিরকাল থাকবে (২৩:১ থেকে ২৩:১১)। 'যেমন আল্লাহ বলেছেন' কথাটি দিয়ে তিনি ওই অংশকে এ আয়াতের পাশে বসান। ২৩:১১ আয়াতের প্রবন্ধে ওই আয়াতগুলো আর তাদের 'উত্তরাধিকার' শব্দের বিস্তারিত আলোচনা আছে। এখানে এটুকুই যথেষ্ট যে, ইবন কাসীর সেখানে বলা গুণগুলোকে তাকী মানুষের গুণ হিসেবেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "An Estate No One Buys",
          "bn": "যে সম্পত্তি কেউ কেনে না"
        },
        "p": [
          {
            "en": "Why inheritance, and not wage or price? In the verse the speaker is Allah and the verb is His: We give as an inheritance. Every gloss keeps Him as the giver. The Muyassar adds We grant it; al-Baghawi, We settle them in it; as-Sa'di, We make it their lasting home. An heir does not purchase an estate. It reaches him from whoever leaves it, through a bond between them, and he receives what he did not build. That is the picture the word brings, whatever else is said about it.",
            "bn": "মজুরি বা দাম নয়, কেন উত্তরাধিকার? আয়াতে বক্তা আল্লাহ, ক্রিয়াটিও তাঁর: আমি উত্তরাধিকারী করি। প্রতিটি ব্যাখ্যায় দাতা তিনিই থাকেন। মুয়াসসার যোগ করে, আমি তা দান করি। বাগাভী বলেন, আমি সেখানে তাদের বসিয়ে দিই। সা'দী বলেন, আমি তা তাদের স্থায়ী নিবাস বানাই। ওয়ারিস সম্পত্তি কিনে নেয় না। যিনি রেখে যান, তাঁর সঙ্গে এক বন্ধনের সূত্রে তা তার কাছে আসে, আর সে পায় এমন কিছু, যা সে নিজে গড়েনি। শব্দটা নিয়ে আর যা-ই বলা হোক, এ ছবিটা শব্দটির সঙ্গেই আসে।"
          },
          {
            "en": "The Qur'an does not leave deeds out. Two other verses use the same verb for the Garden and add a phrase. In 43:72: that is the Garden you have been given as an inheritance for what you used to do. In 7:43 the same words are called out to the people of the Garden. Yet in 7:43 those people first say: praise be to Allah, who guided us to this; we would never have been guided had Allah not guided us. The deeds are named, and the guidance that led to them is credited to Him.",
            "bn": "কুরআন আমলকে বাদ দেয় না। আরও দুটি আয়াত জান্নাতের বেলায় এই একই ক্রিয়া ব্যবহার করে, সঙ্গে একটি কথা যোগ করে। ৪৩:৭২ আয়াতে: এই সেই জান্নাত, তোমরা যা করতে তার বিনিময়ে যার উত্তরাধিকারী তোমাদের করা হয়েছে। ৭:৪৩ আয়াতে জান্নাতবাসীদের ডেকে একই কথা শোনানো হয়। কিন্তু ৭:৪৩ আয়াতেই তার আগে তারা নিজেরা বলে: সব প্রশংসা আল্লাহর, যিনি আমাদের এ পর্যন্ত পথ দেখিয়েছেন। আল্লাহ পথ না দেখালে আমরা কখনো পথ পেতাম না। আমলের কথা বলা হয়েছে, আর যে হিদায়াত সেই আমল পর্যন্ত পৌঁছে দিয়েছে, তার কৃতিত্ব দেওয়া হয়েছে তাঁকে।"
          },
          {
            "en": "Set beside 19:60 and 19:61, the verse completes a line. Those who repent, believe and act are told they will enter and not be wronged in the least. The gardens are a promise the Most Merciful made to His servants, and His promise comes to pass. Here the promise is fulfilled in the form of an inheritance. Every step of that line is spoken by Allah about His servants. The verse names no price. It names a relation, Our servants, and a quality, taqwa.",
            "bn": "১৯:৬০ ও ১৯:৬১ আয়াতের পাশে রাখলে এ আয়াত একটি ধারা পূর্ণ করে। যারা তওবা করে, ঈমান আনে আর আমল করে, তাদের বলা হয় তারা প্রবেশ করবে, আর তাদের উপর বিন্দুমাত্র জুলুম হবে না। বাগানগুলো দয়াময়ের ওয়াদা, যা তিনি তাঁর বান্দাদের দিয়েছেন, আর তাঁর ওয়াদা পূর্ণ হবেই। এখানে সেই ওয়াদা পূরণ হয় উত্তরাধিকারের রূপে। এ ধারার প্রতিটি কথা আল্লাহ বলছেন তাঁর বান্দাদের সম্পর্কে। আয়াতে কোনো দামের উল্লেখ নেই। আছে একটি সম্পর্ক, আমার বান্দা, আর একটি গুণ, তাকওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Condition Stays in Front",
          "bn": "শর্তটা থাকে সবার আগে"
        },
        "p": [
          {
            "en": "The passage began with another succession. In 19:59 a later generation came after the prophets and their line, lost the prayer and followed their desires, and 19:60 at once leaves the door open for whoever repents. Read in order, the verse on heirs follows a verse on successors who wasted what they had been left. Descent from the prophets named in 19:58 does not decide who inherits the Garden; this verse decides it by a quality, and gives it to whoever among Allah's servants was God-fearing.",
            "bn": "এ অংশের শুরু আরেক রকম উত্তরসূরিদের কথা দিয়ে। ১৯:৫৯ আয়াতে নবীদের ও তাঁদের বংশের পরে আসে এক প্রজন্ম, যারা নামায হারায় আর প্রবৃত্তির পেছনে চলে। আর ১৯:৬০ আয়াত সঙ্গে সঙ্গেই তওবাকারীর জন্য দরজা খোলা রাখে। ক্রমানুসারে পড়লে দেখা যায়, ওয়ারিসদের আয়াত আসে এমন উত্তরসূরিদের আয়াতের পরে, যারা হাতে পাওয়া জিনিস নষ্ট করেছিল। ১৯:৫৮ আয়াতে নাম আসা নবীদের বংশধারা ঠিক করে না কে জান্নাতের ওয়ারিস হবে। এ আয়াত তা ঠিক করে একটি গুণ দিয়ে: আল্লাহর বান্দাদের মধ্যে যে মুত্তাকী ছিল, সে-ই।"
          },
          {
            "en": "That shapes how the verse may be used. It does not tell any reader that he is an heir, and it gives no one the standing to name others as heirs or as disinherited. Man kana taqiyya stands in front of the gift, worded as a life seen whole, and only Allah, who knows how each life ends, knows who answered to it. What the verse hands the living is the description, and beside it the door of 19:60, still open to whoever repents, believes and does good.",
            "bn": "আয়াতটি কীভাবে কাজে লাগানো যায়, তাও এখান থেকে ঠিক হয়। কোনো পাঠককে এ আয়াত বলে না যে সে ওয়ারিস। অন্য কাউকে ওয়ারিস বা বঞ্চিত বলে ঘোষণা করার অধিকারও কাউকে দেয় না। মান কানা তাকিয়্যা কথাটি দানের সামনে দাঁড়িয়ে আছে, আর তা বলা হয়েছে গোটা জীবনকে সামনে রেখে। কার জীবন কীভাবে শেষ হবে, তা জানেন কেবল আল্লাহ। তাই কে এ বর্ণনার জবাব দিতে পেরেছে, তাও তিনিই জানেন। জীবিতদের হাতে আয়াত তুলে দেয় বর্ণনাটুকু, আর পাশে ১৯:৬০ আয়াতের দরজা, যা তওবা করা, ঈমান আনা আর নেক আমল করা মানুষের জন্য এখনো খোলা।"
          },
          {
            "en": "For the reader, then, the verse is less an announcement than a measure. The question it leaves is the one Ibn Kathir's portrait sharpens: does my obedience hold in ease and in hardship alike, and what do I do with my anger when I am wronged? The Garden is described in 19:61 and 19:62 so that it may be longed for; this verse tells whoever longs for it what to become. The giving, from first to last, remains with Allah.",
            "bn": "পাঠকের কাছে তাই আয়াতটি ঘোষণার চেয়ে বেশি একটি মাপকাঠি। ইবন কাসীরের আঁকা ছবি যে প্রশ্নটাকে আরও ধারালো করে, আয়াত সেটাই রেখে যায়: সুদিনে আর দুর্দিনে আমার আনুগত্য কি একই রকম টিকে থাকে? অন্যায়ের শিকার হলে আমার রাগ নিয়ে আমি কী করি? ১৯:৬১ ও ১৯:৬২ আয়াতে জান্নাতের বর্ণনা এসেছে, যাতে মানুষ তা পেতে চায়। আর যে তা পেতে চায়, এ আয়াত তাকে বলে দেয় তাকে কেমন হতে হবে। দেওয়ার কাজটা শুরু থেকে শেষ পর্যন্ত আল্লাহরই হাতে।"
          }
        ]
      }
    ]
  },
  "19:65": {
    "sections": [
      {
        "h": {
          "en": "The Visit That Came Late",
          "bn": "যে সাক্ষাৎ দেরিতে এল"
        },
        "p": [
          {
            "en": "Rabbu-s-samawati wa-l-ardi wa ma baynahuma, fa'budhu wa-stabir li-'ibadatihi, hal ta'lamu lahu samiyya: Lord of the heavens and the earth and whatever is between them, so worship Him and be steadfast in His worship; do you know of any samiyy for Him? The verse is hard to read apart from the verse before it. 19:64 says: and we do not descend except by the command of your Lord; to Him belongs what is before us and what is behind us and what is between that, and your Lord is never forgetful.",
            "bn": "রাব্বুস সামাওয়াতি ওয়াল আরদি ওয়া মা বাইনাহুমা, ফা'বুদহু ওয়াসতাবির লি-ইবাদাতিহি, হাল তা'লামু লাহু সামিয়্যা: তিনি আসমানসমূহ, যমীন আর এ দুয়ের মাঝে যা কিছু আছে সবকিছুর রব। কাজেই তাঁর ইবাদত করো আর তাঁর ইবাদতে অবিচল থাকো। তুমি কি তাঁর কোনো 'সামিয়্য' জান? আগের আয়াত বাদ দিয়ে এ আয়াত পড়া কঠিন। ১৯:৬৪ বলে: আমরা আপনার রবের আদেশ ছাড়া অবতরণ করি না। আমাদের সামনে যা আছে, পেছনে যা আছে আর এ দুয়ের মাঝে যা আছে, সবই তাঁর। আর আপনার রব কখনো ভুলে যান না।"
          },
          {
            "en": "Ibn Kathir, on that verse, says Imam Ahmad recorded from Ibn 'Abbas (RA) the Prophet's ﷺ question to Jibril (AS), and adds that al-Bukhari also recorded it, in his tafsir of the verse. The wording in Sahih al-Bukhari (4731) is: \"Narrated Ibn 'Abbas: The Prophet ﷺ said to Gabriel, 'What prevents you from visiting us more often than you visit us now?' So there was revealed: 'And we (angels) descend not but by the command of your Lord. To Him belongs what is before us and what is behind us...' (19:64).\" It stands in al-Bukhari's Sahih, and it concerns 19:64.",
            "bn": "ইবন কাসীর ১৯:৬৪-এর আলোচনায় বলেন, ইমাম আহমাদ ইবন আব্বাস (রাঃ) থেকে জিবরীল (আঃ)-এর কাছে নবী ﷺ-এর প্রশ্নটি বর্ণনা করেছেন। তিনি যোগ করেন, বুখারীও এটি এনেছেন, এই আয়াতের তাফসীর অধ্যায়ে। সহীহ বুখারীর (৪৭৩১) ভাষ্য এই: \"ইবন আব্বাস (রাঃ) বর্ণনা করেন, নবী ﷺ জিবরীলকে বললেন, 'আপনি এখন যতবার আসেন, তার চেয়ে বেশি আমাদের কাছে আসতে কীসে আপনাকে বাধা দেয়?' তখন নাযিল হলো: 'আর আমরা (ফেরেশতারা) আপনার রবের আদেশ ছাড়া অবতরণ করি না। আমাদের সামনে যা আছে আর আমাদের পেছনে যা আছে, সবই তাঁর...' (১৯:৬৪)।\" হাদীসটি বুখারীর সহীহ গ্রন্থে আছে, আর তা ১৯:৬৪ সম্পর্কে।"
          },
          {
            "en": "Ibn Kathir then brings a second report, through al-'Awfi from Ibn 'Abbas, that fills in the feeling: Jibril was kept from visiting the Messenger ﷺ, who was disturbed and grieved by it, until Jibril came and said, O Muhammad, we do not descend except by the command of your Lord. Ibn Kathir gives no grading for this report, so it is cited here only as his. On the last clause of 19:64 he quotes Mujahid: your Lord has not forgotten you. Our verse opens straight out of that assurance.",
            "bn": "এরপর ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা আনেন, যাতে মনের অবস্থাটা ফুটে ওঠে। জিবরীল (আঃ) কিছুদিন রাসূলুল্লাহ ﷺ-এর কাছে আসেননি। এতে তিনি অস্থির ও দুঃখিত হয়ে পড়েন। তারপর জিবরীল এসে বললেন, হে মুহাম্মাদ, আমরা আপনার রবের আদেশ ছাড়া অবতরণ করি না। এ বর্ণনার কোনো মান ইবন কাসীর উল্লেখ করেননি, তাই এখানে এটি কেবল তাঁর উদ্ধৃতি হিসেবেই রইল। ১৯:৬৪-এর শেষ অংশে তিনি মুজাহিদের কথা আনেন: আপনার রব আপনাকে ভোলেননি। আমাদের আয়াত শুরু হয় ঠিক এই আশ্বাসের পর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Voice Carries On",
          "bn": "কথা চলছে কার মুখে"
        },
        "p": [
          {
            "en": "Who is speaking in 19:65? None of the commentaries fetched for this verse says in so many words that Jibril's speech runs on through it, and none says that it stops. At-Tabari reads the two verses as one sentence. He takes rabb as nominative, referring back to rabbuka at the end of 19:64, so the sense is: your Lord, O Muhammad, Lord of the heavens and the earth and what is between them, was never forgetful. Were He forgetful, he reasons, none of that could stand upright; it would perish but for His keeping it.",
            "bn": "১৯:৬৫-এ কথা বলছে কে? এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই স্পষ্ট করে বলে না যে জিবরীল (আঃ)-এর কথা এখানেও চলছে। আবার কোনোটি এ কথাও বলে না যে তাঁর কথা এখানে থেমে গেছে। তাবারী দুই আয়াতকে একটি বাক্য হিসেবে পড়েন। তাঁর মতে 'রাব্বু' শব্দটি পেশযুক্ত, কারণ তা ১৯:৬৪-এর শেষে 'রাব্বুকা'-র দিকে ফিরে যায়। তখন অর্থ দাঁড়ায়: হে মুহাম্মাদ, আপনার রব, যিনি আসমান, যমীন ও এ দুয়ের মাঝের সবকিছুর রব, কখনো ভুলে যান না। তাবারীর যুক্তি: তিনি ভুলে গেলে এর কিছুই ঠিকঠাক টিকে থাকত না। তাঁর হেফাজত না থাকলে সবকিছু ধ্বংস হয়ে যেত।"
          },
          {
            "en": "As-Sa'di reads the link the same way: the verse gives the reason for the reach of His knowledge and for His never forgetting. Ibn Kathir's English abridgement introduces both the middle of 19:64 and our verse with the words Allah said. The English translation printed with the verse closes Gabriel's quotation at the end of 19:65, but that is the translator's punctuation, not a commentary. Where the commentators name the addressee, the answer is plain: at-Tabari says O Muhammad, al-Muyassar says O Prophet, and al-Qurtubi tells him not to grieve over the delay of revelation.",
            "bn": "সা'দীও যোগসূত্রটি এভাবেই দেখেন। তাঁর মতে আয়াতটি কারণ বলে দেয়: কেন আল্লাহর জ্ঞান সবকিছু ঘিরে আছে, আর কেন তিনি কখনো ভোলেন না। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ১৯:৬৪-এর মাঝের অংশ আর আমাদের আয়াত, দুটোর আগেই লিখেছে: আল্লাহ বলেছেন। আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদে জিবরীলের উদ্ধৃতি শেষ হয়েছে ১৯:৬৫-এর শেষে। তবে সেটা অনুবাদকের যতিচিহ্ন, কোনো তাফসীর নয়। কাকে সম্বোধন করা হচ্ছে, সে প্রশ্নে মুফাসসিরদের উত্তর পরিষ্কার। তাবারী বলেন: হে মুহাম্মাদ। মুয়াসসার বলে: হে নবী। আর কুরতুবী তাঁকে বলেন, ওহি আসতে দেরি হওয়ায় দুঃখ করবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord of Times and Things",
          "bn": "সময়ের রব, বস্তুরও রব"
        },
        "p": [
          {
            "en": "What does rabb hold here? Ibn Kathir: the Creator of all that and its Disposer, the Judge over it and its Controller, whose decision none can reverse. Al-Muyassar opens with He is Allah, then glosses Owner, Creator and Disposer of it all. Al-Qurtubi: their Lord, their Creator and the Creator of what is between them, their Owner and the Owner of what is between them; and he adds that just as the ordering of the times belongs to Him, so does the ordering of the things themselves.",
            "bn": "এখানে 'রব' শব্দে কী কী ধরা আছে? ইবন কাসীর বলেন: তিনি এসবের স্রষ্টা ও পরিচালক, এর ওপর ফয়সালাকারী, এতে যা খুশি করার অধিকারী, তাঁর ফয়সালা কেউ উল্টাতে পারে না। মুয়াসসার শুরু করে এভাবে: তিনিই আল্লাহ। তারপর বলে, তিনি এ সবকিছুর মালিক, স্রষ্টা ও পরিচালক। কুরতুবীর ব্যাখ্যা: তিনি আসমান ও যমীনের রব, এ দুয়ের এবং এ দুয়ের মাঝের সবকিছুর স্রষ্টা ও মালিক। তিনি আরও বলেন, সময়ের ব্যবস্থাপনা যেমন তাঁর হাতে, তেমনি বস্তুসমূহের ব্যবস্থাপনাও তাঁরই হাতে।"
          },
          {
            "en": "That last remark looks back to 19:64, where Ibn Kathir reports what before us, behind us and between were taken to mean: this world, the Hereafter, and the span between the two blasts of the Trumpet, from Abu al-'Aliyah, 'Ikrimah and Mujahid; or the Hereafter still to come, this life already past, and what lies between, the reading he says Ibn Jarir preferred. Al-Qurtubi also draws a doctrinal point: rabb here can only mean Owner, so whatever people acquire by their deeds falls within what He owns, which he calls the position of the people of truth.",
            "bn": "কুরতুবীর এই শেষ কথাটি ১৯:৬৪-এর দিকে ইঙ্গিত করে। সেখানে 'আমাদের সামনে', 'আমাদের পেছনে' আর 'এ দুয়ের মাঝে' কথাগুলোর ব্যাখ্যা ইবন কাসীর দুইভাবে উল্লেখ করেন। আবুল আলিয়া, ইকরিমা ও মুজাহিদের মতে এর মানে দুনিয়া, আখিরাত আর শিঙার দুই ফুঁৎকারের মাঝের সময়। অন্য মতে, সামনে মানে আখিরাতের আগত বিষয়, পেছনে মানে দুনিয়ার ঘটে যাওয়া বিষয়, আর মাঝে মানে এ দুয়ের মধ্যবর্তী সময়। ইবন কাসীর বলেন, ইবন জারীর এই দ্বিতীয় মতটিকেই অগ্রাধিকার দিয়েছেন। কুরতুবী এখান থেকে একটি আকীদাগত কথাও টানেন। তাঁর মতে এখানে 'রব' মানে কেবল মালিক। তাই মানুষ নিজের আমলে যা অর্জন করে, তাও তাঁর মালিকানার ভেতরে পড়ে। এটিকে তিনি আহলুল হকের মত বলে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Drawn From Lordship",
          "bn": "রুবুবিয়্যাত থেকে ইবাদত"
        },
        "p": [
          {
            "en": "Fa'budhu: so worship Him. The command arrives as a consequence of the description, and as-Sa'di spells the step out. His lordship over the heavens and the earth, set in the finest and most complete order, with no heedlessness in it, no neglect, nothing left aimless and nothing false, is for him a decisive proof of His all-embracing knowledge. Then he turns to the listener: so do not occupy yourself with that, but occupy yourself with what benefits you and returns its yield to you, which is worshipping Him alone, without partner.",
            "bn": "ফা'বুদহু: কাজেই তাঁর ইবাদত করো। আদেশটি এসেছে আগের বর্ণনার ফল হিসেবে, আর সা'দী ধাপটি খুলে বলেন। আসমান ও যমীন সবচেয়ে সুন্দর ও পূর্ণ শৃঙ্খলায় চলছে। তাতে কোনো উদাসীনতা নেই, অবহেলা নেই, কিছুই উদ্দেশ্যহীন বা অনর্থক নয়। তাঁর মতে এই রুবুবিয়্যাতই আল্লাহর সর্বব্যাপী জ্ঞানের অকাট্য প্রমাণ। তারপর তিনি শ্রোতার দিকে ফেরেন: কাজেই ওই চিন্তায় নিজেকে ব্যস্ত রেখো না। নিজেকে ব্যস্ত রাখো এমন কাজে, যা তোমার উপকারে আসে আর যার ফল তোমার কাছেই ফিরে আসে। সেটা হলো শরীকহীনভাবে কেবল তাঁরই ইবাদত।"
          },
          {
            "en": "The others gloss the same command in their own terms. At-Tabari: hold fast to His obedience, and humble yourself before His command and His prohibition. Al-Qurtubi: worship Him alone, for that reason, meaning because He is the Lord just described. He then defines the reality of worship as obedience with the utmost submission, and says that none deserves it except the Owner who is worshipped. Al-Muyassar keeps it to a few words: worship Him alone, O Prophet. Each puts lordship first and draws the worship from it.",
            "bn": "অন্য মুফাসসিররাও একই আদেশ নিজের ভাষায় ব্যাখ্যা করেন। তাবারী বলেন: তাঁর আনুগত্যে লেগে থাকো, তাঁর আদেশ-নিষেধের সামনে নিজেকে নত করো। কুরতুবী বলেন: সে কারণেই কেবল তাঁর ইবাদত করো, অর্থাৎ যেহেতু তিনিই সেই রব, যাঁর বর্ণনা এইমাত্র এল। এরপর তিনি ইবাদতের মূল সংজ্ঞা দেন: চূড়ান্ত বিনয়ের সঙ্গে আনুগত্য। আর বলেন, যিনি মালিক ও মা'বুদ, তিনি ছাড়া কেউ এর হকদার নয়। মুয়াসসার অল্প কথায় সারে: হে নবী, কেবল তাঁরই ইবাদত করুন। প্রত্যেকেই আগে রুবুবিয়্যাতের কথা বলেন, তারপর সেখান থেকে ইবাদতের দাবি টানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Istabir, a Word Built for Strain",
          "bn": "ইসতাবির: ভার বইবার শব্দ"
        },
        "p": [
          {
            "en": "The verb chosen is wa-stabir, from the root of sabr but not its plain imperative. Al-Qurtubi explains how the word was built: its base is istabara, but the ta and the sad sit heavily together because they differ, so the ta was changed to a ta', as istama is formed from sawm. He records only that change of sound. The sense of strain is given by Ma'arif al-Qur'an: istibar means perseverance in the face of acute distress and hardship, so whoever wishes to be constant in his prayers must be ready to undergo pain and suffering.",
            "bn": "এখানে বেছে নেওয়া ক্রিয়াটি 'ওয়াসতাবির'। ধাতু সবরেরই, তবে সাধারণ আদেশসূচক রূপ নয়। কুরতুবী শব্দটির গঠন ব্যাখ্যা করেন। এর মূল রূপ ছিল 'ইসতাবারা'। কিন্তু 'তা' আর 'সাদ' দুটি ভিন্ন ধরনের অক্ষর, পাশাপাশি বসলে উচ্চারণ ভারী হয়। তাই 'তা'-কে 'ত্বা' দিয়ে বদলে দেওয়া হয়েছে, যেমন 'সাওম' থেকে হয় 'ইসতামা'। কুরতুবী শুধু এই ধ্বনিবদলের কথাই বলেন। কষ্টের অর্থটি আসে মাআরিফুল কুরআন থেকে। সেখানে বলা হয়েছে, 'ইসতিবার' মানে তীব্র কষ্ট ও কঠিন অবস্থার মুখে অবিচল থাকা। তাই যে নিজের নামাযে নিয়মিত ও দৃঢ় থাকতে চায়, তাকে কষ্ট ও যন্ত্রণা সইতে প্রস্তুত থাকতে হবে।"
          },
          {
            "en": "What the patience is for is glossed in several ways. At-Tabari: hold yourself to carrying out His command and His prohibition and to acting in His obedience, and you will win His good pleasure. Al-Baghawi: be patient upon His command and His prohibition. As-Sa'di: hold yourself to it and strive against yourself, and stand to it in the fullest and most complete way your ability allows. Al-Qurtubi: for His obedience; do not grieve at the delay of revelation, but busy yourself with what you were commanded. Al-Muyassar widens the circle: you and those who follow you.",
            "bn": "এই ধৈর্য কীসের জন্য, তার ব্যাখ্যা কয়েক রকম। তাবারী বলেন: তাঁর আদেশ-নিষেধ পালনে আর তাঁর আনুগত্যের আমলে নিজেকে ধরে রাখো, তাহলে তাঁর সন্তুষ্টি লাভ করবে। বাগাভী বলেন: তাঁর আদেশ ও নিষেধের ওপর ধৈর্য ধরো। সা'দী বলেন: নিজেকে এর ওপর ধরে রাখো, নিজের নফসের সঙ্গে লড়াই করো, আর সাধ্যমতো সবচেয়ে পূর্ণভাবে তা আদায় করো। কুরতুবী বলেন: তাঁর আনুগত্যের জন্য ধৈর্য ধরো। ওহি আসতে দেরি হচ্ছে বলে দুঃখ করো না, বরং যা করতে বলা হয়েছে তাতে মন দাও। মুয়াসসার বৃত্তটা বড় করে: আপনি এবং আপনার অনুসারীরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship That Consoles",
          "bn": "ইবাদতেই সান্ত্বনা"
        },
        "p": [
          {
            "en": "As-Sa'di adds a line that turns the command from a weight into a relief: in being occupied with the worship of Allah there is consolation for the worshipper from every attachment and every craving. He supports it with 20:131, and do not extend your eyes toward what We have given some pairs of them to enjoy, the flower of the life of this world, so that We may test them by it, and then 20:132, and enjoin prayer on your family and be steadfast in it. The verb there is wa-stabir again, this time with 'alayha, upon it.",
            "bn": "সা'দী আরেকটি কথা যোগ করেন, যাতে আদেশটা বোঝা থেকে স্বস্তিতে বদলে যায়। আল্লাহর ইবাদতে ব্যস্ত থাকার মধ্যেই ইবাদতকারীর জন্য সান্ত্বনা আছে, সব রকম টান আর সব রকম লালসা থেকে। এর সমর্থনে তিনি ২০:১৩১ আনেন: তাদের কোনো কোনো দলকে পরীক্ষার জন্য দুনিয়ার জীবনের যে চাকচিক্য ভোগ করতে দিয়েছি, সেদিকে চোখ তুলে তাকিয়ো না। তারপর আনেন ২০:১৩২: তোমার পরিবারকে নামাযের আদেশ দাও, আর নিজেও তাতে অবিচল থাকো। সেখানেও ক্রিয়াটি সেই 'ওয়াসতাবির', এবার সঙ্গে 'আলাইহা', অর্থাৎ তার ওপর।"
          },
          {
            "en": "Read after the occasion Ibn Kathir reports for 19:64, the shape of the answer stands out. A question about how seldom the visits came is met by naming the Lord of everything and handing over a task, with no timetable for the next visit. As-Sa'di closes his comment by stating the order himself: He commanded worship of Him alone and steadfastness for it, and grounded that in His perfection and in His being alone in greatness and in the most beautiful names. That last phrase is where the verse's closing question begins.",
            "bn": "১৯:৬৪-এর যে প্রেক্ষাপট ইবন কাসীর বর্ণনা করেন, তার পরে পড়লে জবাবের ধরনটা চোখে পড়ে। প্রশ্ন ছিল, সাক্ষাৎ এত কম কেন। জবাবে পরের সাক্ষাতের কোনো সময়সূচি দেওয়া হয়নি। বরং সবকিছুর রবের পরিচয় দেওয়া হয়েছে, আর হাতে তুলে দেওয়া হয়েছে একটি কাজ। সা'দী নিজের আলোচনা শেষ করেন এই বিন্যাসটি বলে দিয়ে। আল্লাহ কেবল তাঁর ইবাদত আর তাতে অবিচল থাকার আদেশ দিয়েছেন, আর এর ভিত্তি রেখেছেন তাঁর পূর্ণতায়, মহত্ত্বে তাঁর একক হওয়ায় এবং তাঁর সুন্দরতম নামসমূহে। আয়াতের শেষ প্রশ্নটি শুরু হয় ঠিক এখান থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Namesake, Peer or Rival",
          "bn": "সমনামী, সমকক্ষ, না প্রতিদ্বন্দ্বী"
        },
        "p": [
          {
            "en": "Hal ta'lamu lahu samiyya. The commentators read samiyy in more than one way, and their reports do not settle into one. The first reading is namesake. Ibn Kathir has 'Ikrimah from Ibn 'Abbas: no one is named ar-Rahman except Him. Al-Qurtubi gives it through Isra'il from Simak from 'Ikrimah, and quotes an-Nahhas: this is the finest chain I know for this word, it is a sound statement, and ar-Rahman is said of none but Allah. Al-Qurtubi gives Qatadah and al-Kalbi, and al-Baghawi al-Kalbi: do you know anyone called Allah other than Allah? Ma'arif al-Qur'an favours this literal sense.",
            "bn": "হাল তা'লামু লাহু সামিয়্যা। মুফাসসিররা 'সামিয়্য' শব্দটি একাধিকভাবে পড়েছেন, আর তাঁদের বর্ণনাগুলো এক অর্থে এসে থামে না। প্রথম পাঠ: সমনামী। ইবন কাসীর ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: তিনি ছাড়া আর কারও নাম আর-রহমান নয়। কুরতুবী একই কথা আনেন ইসরাঈল, সিমাক ও ইকরিমার সূত্রে, আর নাহহাসের মন্তব্য উদ্ধৃত করেন: এ শব্দের ব্যাখ্যায় আমার জানা সবচেয়ে উত্তম সনদ এটি, কথাটি সঠিক, আর আর-রহমান আল্লাহ ছাড়া কাউকে বলা হয় না। কুরতুবী কাতাদা ও কালবী থেকে, আর বাগাভী কালবী থেকে আনেন: আল্লাহ ছাড়া আর কাউকে কি আল্লাহ নামে ডাকা হয় বলে জান? মাআরিফুল কুরআন এই আক্ষরিক অর্থটিকেই অগ্রাধিকার দেয়।"
          },
          {
            "en": "The second reading is a like or an equal. At-Tabari and Ibn Kathir carry it from Ibn 'Abbas through 'Ali ibn Abi Talhah: do you know for the Lord a likeness or anything resembling Him? Ibn Kathir adds that Mujahid, Sa'id ibn Jubayr, Qatadah, Ibn Jurayj and others said the same. At-Tabari gives Mujahid: a resemblance, a likeness; Qatadah: Allah has no samiyy and no equal; Ibn Jurayj: no partner and no like. Al-Qurtubi has Ibn al-Musayyab: an equal. As-Sa'di reads it as any creature that rivals, resembles or matches Him. At-Tabari makes this reading his own.",
            "bn": "দ্বিতীয় পাঠ: সদৃশ বা সমকক্ষ। তাবারী ও ইবন কাসীর এটি আনেন আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে: রবের কোনো তুলনা বা সাদৃশ্যপূর্ণ কিছু কি তুমি জান? ইবন কাসীর যোগ করেন, মুজাহিদ, সাঈদ ইবন জুবাইর, কাতাদা, ইবন জুরাইজ ও আরও অনেকে এ কথাই বলেছেন। তাবারী মুজাহিদ থেকে আনেন: সাদৃশ্যপূর্ণ কেউ, সমতুল্য কেউ। কাতাদা থেকে: আল্লাহর কোনো সামিয়্য নেই, কোনো সমকক্ষও নেই। ইবন জুরাইজ থেকে: তাঁর কোনো শরীক নেই, তাঁর মতো কেউ নেই। কুরতুবী আনেন ইবনুল মুসাইয়িবের কথা: সমকক্ষ। সা'দীর ব্যাখ্যায় এর মানে সৃষ্টির মধ্যে এমন কেউ, যে তাঁর প্রতিদ্বন্দ্বী, তাঁর সদৃশ বা তাঁর সমান। তাবারী এই পাঠটিকেই নিজের মত হিসেবে গ্রহণ করেন।"
          },
          {
            "en": "A third strand ties the word to deserving and to rivalry. Al-Qurtubi's first report from Ibn 'Abbas reads: do you know for Him a child, meaning a counterpart, a likeness or a resemblance, who deserves the like of His name ar-Rahman? He also records, without further gloss, Mujahid's remark that the word is taken from al-musamah. At-Tabari frames the likeness through worship: a like in generosity and bounty, whom you would worship in hope of his favour instead of Him, and no such thing exists. Qatadah appears on more than one side, depending on which commentary carries him. The article chooses none.",
            "bn": "তৃতীয় একটি ধারা শব্দটিকে যোগ্যতা ও প্রতিদ্বন্দ্বিতার সঙ্গে জুড়ে দেয়। কুরতুবীর প্রথম বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: তুমি কি তাঁর কোনো সন্তান জান, অর্থাৎ এমন কোনো সমতুল্য, সদৃশ বা অনুরূপ, যে তাঁর আর-রহমান নামের মতো নামের যোগ্য? কুরতুবী মুজাহিদের এ মন্তব্যও আনেন যে শব্দটি 'আল-মুসামাহ' থেকে নেওয়া, তবে আর কোনো ব্যাখ্যা দেন না। তাবারী সাদৃশ্যের কথাটা ইবাদতের দিক থেকে বলেন: দানশীলতা ও অনুগ্রহে তাঁর মতো এমন কেউ, যার অনুগ্রহের আশায় তুমি তাঁকে বাদ দিয়ে তার ইবাদত করবে। এমন কিছুর অস্তিত্বই নেই। লক্ষ করার মতো যে, কোন তাফসীর বর্ণনা করছে তার ওপর নির্ভর করে কাতাদার নাম একাধিক পাঠের পক্ষে আসে। এ প্রবন্ধ কোনোটিকেই বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Means No",
          "bn": "যে প্রশ্নের উত্তর 'না'"
        },
        "p": [
          {
            "en": "Two commentators say outright what kind of question this is. Al-Qurtubi: hal here has the sense of la, that is, you do not know. As-Sa'di: a question meaning negation, known by reason. He gives the reasoning: He is the Lord and everything else is lorded over; the Creator, and everything else created; free of need in every respect, while everything else is needy in its very being; perfect with an absolute perfection, while everything else lacks, except what Allah has given it. This, he says, is decisive proof that Allah alone deserves worship.",
            "bn": "এটা কেমন প্রশ্ন, দুজন মুফাসসির তা সরাসরি বলে দেন। কুরতুবী বলেন: এখানে 'হাল' মানে 'লা', অর্থাৎ তুমি জান না। সা'দী বলেন: প্রশ্নটি না-বাচক অর্থে, আর তা বিবেক দিয়েই বোঝা যায়। তিনি যুক্তিটাও সাজিয়ে দেন। তিনি রব, বাকি সবাই প্রতিপালিত। তিনি স্রষ্টা, বাকি সবাই সৃষ্ট। তিনি সব দিক থেকে অভাবমুক্ত, আর বাকি সবাই নিজ সত্তাতেই সব দিক থেকে অভাবী। তিনি নিরঙ্কুশ পূর্ণতার অধিকারী, আর বাকি সবাই অপূর্ণ, আল্লাহ যতটুকু দিয়েছেন তার বাইরে তাদের কোনো পূর্ণতা নেই। সা'দীর ভাষায়, এটাই অকাট্য প্রমাণ যে কেবল আল্লাহই ইবাদতের হকদার।"
          },
          {
            "en": "Al-Muyassar puts it in one line: nothing is like Him in His essence, His names, His attributes or His acts; its words laysa ka-mithlihi shay' are those of 42:11. Qatadah, in at-Tabari, adds that all His creatures affirm Him as their Creator, and recites: and if you asked them who created them, they would surely say Allah (43:87). The next verses turn to the man who asks, when I have died, will I be brought out alive (19:66), and answer him: does man not remember that We created him before, when he was nothing (19:67). The verse between leaves its hearer a command and a question.",
            "bn": "মুয়াসসার এক বাক্যে বলে: সত্তায়, নামে, গুণে বা কাজে তাঁর মতো কিছুই নেই। 'লাইসা কামিসলিহি শাইউন' কথাটি হুবহু ৪২:১১-এর শব্দ। তাবারীর বর্ণনায় কাতাদা যোগ করেন, তাঁর সৃষ্টির সবাই তাঁকে নিজের স্রষ্টা বলে স্বীকার করে। তারপর তিনি পড়েন: তুমি যদি তাদের জিজ্ঞেস করো, কে তাদের সৃষ্টি করেছে, তারা অবশ্যই বলবে, আল্লাহ (৪৩:৮৭)। পরের আয়াতগুলো এমন এক মানুষের দিকে ফেরে, যে বলে: আমি মরে গেলে কি আমাকে আবার জীবিত করে বের করা হবে (১৯:৬৬)? জবাব আসে: মানুষ কি স্মরণ করে না যে, আমি তাকে আগেই সৃষ্টি করেছি, যখন সে কিছুই ছিল না (১৯:৬৭)? মাঝের এ আয়াত শ্রোতার হাতে রেখে যায় একটি আদেশ আর একটি প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "19:68": {
    "sections": [
      {
        "h": {
          "en": "A Scoff, Then an Oath",
          "bn": "বিদ্রূপ, তারপর কসম"
        },
        "p": [
          {
            "en": "Two verses earlier a man had tossed out a question meant to end the conversation: when I am dead, am I going to be brought forth alive? At-Tabari reads our verse as the answer God tells His Prophet Muhammad to carry back: by your Lord, We will surely gather these very people who said they would never be raised from their graves. The scoffer wanted the subject closed. The reply does not argue him down point by point. It swears. An oath is what you reach for when a person has stopped listening to reasons, and this is a denial that no ordinary reason had moved.",
            "bn": "দুই আয়াত আগে একজন মানুষ এমন এক প্রশ্ন ছুড়ে দিয়েছিল, যা দিয়ে সে আলোচনাটাই থামিয়ে দিতে চেয়েছিল: মরে যাওয়ার পর আমাকে কি জীবিত করে তোলা হবে? তাবারী এ আয়াতকে পড়েন সেই জবাব হিসেবে, যা আল্লাহ তাঁর নবী মুহাম্মদ ﷺ-কে পৌঁছে দিতে বলেন: তোমার রবের কসম, যারা বলেছিল কবর থেকে তাদের কখনো ওঠানো হবে না, ঠিক তাদেরই আমি অবশ্যই একত্র করব। বিদ্রূপকারী চেয়েছিল প্রসঙ্গটা চাপা পড়ুক। জবাব তার সঙ্গে একটা একটা করে যুক্তির লড়াইয়ে নামে না। জবাব কসম খায়। মানুষ যখন যুক্তি শোনাই বন্ধ করে দেয়, তখন কসমের আশ্রয় নিতে হয়। আর এ এমন অস্বীকার, যাকে সাধারণ কোনো যুক্তি টলাতে পারেনি।"
          },
          {
            "en": "Al-Qurtubi notices where the oath is placed. God swears by Himself, he says, after the proof is already established — the proof of the verse just before, that He created this man when he was nothing at all. The gathering He now swears to is no stranger act than the first making; it is the same Lord doing again what He has done before. He will gather these deniers from their graves, al-Qurtubi adds, just as He gathers the believers. The raising they laughed at is not reserved for them; it is the common road of everyone who ever lived.",
            "bn": "কসমটা ঠিক কোথায় বসানো, কুরতুবী তা লক্ষ করেন। তিনি বলেন, প্রমাণ দাঁড় করানোর পরেই আল্লাহ নিজের কসম খান। সেই প্রমাণ আগের আয়াতে: মানুষ যখন কিছুই ছিল না, তখন তিনি তাকে সৃষ্টি করেছেন। এখন যে একত্র করার কসম, তা প্রথম সৃষ্টির চেয়ে অদ্ভুত কোনো কাজ নয়। যা আগে করেছেন, সেই একই রব তা আবার করছেন। কুরতুবী আরও বলেন, এই অস্বীকারকারীদের তিনি কবর থেকে একত্র করবেন, ঠিক যেভাবে মুমিনদের একত্র করবেন। যে পুনরুত্থান নিয়ে তারা হাসাহাসি করেছিল, তা শুধু তাদের জন্য রাখা নয়। দুনিয়ায় যত মানুষ এসেছে, এ সবারই পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Oath Rests On",
          "bn": "কসমের ভিত্তি"
        },
        "p": [
          {
            "en": "Ibn Kathir says plainly what God swears by here: He swears by His own Noble Self that He will surely gather all of these who worshipped others beside Him, and their devils along with them. As-Sa'di reads the same oath as sworn by His Lordship, His being everyone's Rabb, and pauses to remind the reader that the One swearing is the most truthful of all who speak. When such a One binds His word with His own name, the thing sworn to is as settled as anything can be. There is nothing left to add to the certainty; the oath is not persuasion but announcement.",
            "bn": "এখানে আল্লাহ কীসের কসম খান, ইবন কাসীর তা সোজাসুজি বলেন: নিজের সম্মানিত সত্তার কসম খান যে, তাঁকে ছেড়ে অন্যের ইবাদত করা এই সবাইকে তিনি অবশ্যই একত্র করবেন, তাদের শয়তানদেরসহ। সা'দী একই কসমকে পড়েন তাঁর রুবুবিয়্যাতের কসম হিসেবে, তিনি যে সবার রব সেই সূত্রে। আর থেমে পাঠককে মনে করিয়ে দেন, যিনি কসম খাচ্ছেন তিনি সব বক্তার মধ্যে সবচেয়ে সত্যবাদী। এমন একজন যখন নিজের নাম দিয়ে নিজের কথা বাঁধেন, তখন যা নিয়ে কসম তা যতটা নিশ্চিত হওয়া সম্ভব ততটাই নিশ্চিত। নিশ্চয়তার সঙ্গে আর কিছু যোগ করার নেই। কসমটা বোঝানোর জন্য নয়, ঘোষণার জন্য।"
          },
          {
            "en": "At-Tabari keeps the address close and personal: by your Lord, O Muhammad. It is the same Lord the surah has just been naming — the Lord of the heavens and the earth and all that lies between, whom 19:65 told the Prophet to worship and to hold fast in worship. The denier had set his small certainty against the whole order of creation. The oath answers him with the Owner of that order. When a claim that death is the end runs up against the Lord of the heavens and the earth, it is the claim, not the Lord, that has misjudged its size.",
            "bn": "তাবারী সম্বোধনটা কাছের ও ব্যক্তিগত রাখেন: হে মুহাম্মদ, তোমার রবের কসম। এ সেই রব, সূরা যাঁকে এইমাত্র নাম ধরে বলছিল, আকাশ ও যমীন এবং এ দুয়ের মাঝে যা কিছু আছে তার রব, যাঁর ইবাদত করতে আর ইবাদতে অবিচল থাকতে ১৯:৬৫ আয়াত নবীকে বলেছিল। অস্বীকারকারী তার ছোট্ট নিশ্চয়তাটা দাঁড় করিয়েছিল গোটা সৃষ্টির শৃঙ্খলার বিরুদ্ধে। কসম তাকে জবাব দেয় সেই শৃঙ্খলার মালিককে দিয়ে। মৃত্যুই শেষ, এমন দাবি যখন আকাশ ও যমীনের রবের মুখোমুখি হয়, তখন নিজের মাপ ভুল বুঝেছে দাবিটাই, রব নন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Behind the Vow",
          "bn": "কসমের পেছনের প্রমাণ"
        },
        "p": [
          {
            "en": "Ibn Kathir draws out the logic the oath rests on, taken from the verse just before. God uses the beginning of creation as proof of its repetition: He made the human being when he was nothing, so can He not remake him after the human has actually become something? The second making is not harder than the first. The denier's whole objection was that raising the dead is far-fetched, a stretch beyond reason. The Qur'an answers that he has the difficulty backwards. The strange thing already happened, when he was brought out of nothing; doing it again to something that already exists asks less, not more.",
            "bn": "কসম যে যুক্তির উপর দাঁড়িয়ে, ইবন কাসীর আগের আয়াত থেকে তা বের করে আনেন। আল্লাহ প্রথম সৃষ্টিকে দ্বিতীয়বার সৃষ্টির প্রমাণ হিসেবে দাঁড় করান: মানুষ যখন কিছুই ছিল না, তখন তিনি তাকে সৃষ্টি করেছেন; তাহলে মানুষ সত্যি সত্যি কিছু একটা হয়ে যাওয়ার পর তিনি কি তাকে আবার গড়তে পারবেন না? দ্বিতীয়বার গড়া প্রথমবারের চেয়ে কঠিন নয়। অস্বীকারকারীর পুরো আপত্তি ছিল, মৃতকে জীবিত করা অবাস্তব, যুক্তির বাইরে। কুরআন জবাব দেয়, সে কঠিন-সহজের হিসাবটাই উল্টো বুঝেছে। আশ্চর্য কাজটা তো আগেই ঘটে গেছে, যখন তাকে শূন্য থেকে বের করে আনা হয়েছিল। যা আগে থেকেই আছে, তাকে আবার গড়তে লাগে কম, বেশি নয়।"
          },
          {
            "en": "Ibn Kathir attaches here a sound hadith, Sahih al-Bukhari 4974, reported from Abu Hurayra; the Prophet Muhammad relayed God's words: \"The son of Adam denies Me, though he has no right to do so, and he abuses Me, though he has no right to do so. His denying Me is his saying that I will not recreate him as I created him the first time — yet the first creation was not easier for Me than recreating him. His abusing Me is his saying that God has taken a child, while I am the One, the Self-Sufficient, who begets not, nor was begotten, and there is none like unto Me.\"",
            "bn": "ইবন কাসীর এখানে একটি সহীহ হাদিসে কুদসী আনেন, সহীহ বুখারী ৪৯৭৪, আবু হুরাইরা (রাঃ)-এর সূত্রে। নবী মুহাম্মদ ﷺ আল্লাহর বাণী বর্ণনা করেন: \"আদম-সন্তান আমাকে মিথ্যা প্রতিপন্ন করে, অথচ তার সে অধিকার নেই; আর আমাকে গালি দেয়, অথচ তার সে অধিকারও নেই। আমাকে মিথ্যা প্রতিপন্ন করা হলো তার এই কথা যে, আমি তাকে প্রথমবার যেভাবে সৃষ্টি করেছি, সেভাবে আর সৃষ্টি করব না। অথচ তাকে দ্বিতীয়বার সৃষ্টি করার চেয়ে প্রথম সৃষ্টি আমার জন্য সহজ ছিল না। আর আমাকে গালি দেওয়া হলো তার এই কথা যে, আল্লাহ সন্তান গ্রহণ করেছেন। অথচ আমি এক, অমুখাপেক্ষী; আমি জন্ম দিইনি, জন্ম নিইনি, আর আমার সমকক্ষ কেউ নেই।\""
          }
        ]
      },
      {
        "h": {
          "en": "Chained to the Whisperer",
          "bn": "কুমন্ত্রণাদাতার সঙ্গে বাঁধা"
        },
        "p": [
          {
            "en": "We will surely gather them and the devils. At-Tabari reads it as gathering them coupled with their allies among the devils. Al-Baghawi takes the connecting word here to carry the sense of with rather than merely and: every disbeliever is gathered with his devil, he says, joined in a single chain. The picture is not of two crowds herded to the same field, the humans over here and the devils over there. It is of pairs. Each person is fastened to the particular spirit whose company he kept, so that the gathering itself displays who was walking beside whom.",
            "bn": "আমি তাদের অবশ্যই একত্র করব, আর শয়তানদেরও। তাবারীর ব্যাখ্যায়, তাদের একত্র করা হবে শয়তানদের মধ্যে তাদের বন্ধুদের সঙ্গে জুড়ে দিয়ে। বাগাভী এখানে সংযোজক শব্দটিকে শুধু 'আর' অর্থে নেন না, নেন 'সঙ্গে' অর্থে। তিনি বলেন, প্রত্যেক কাফিরকে একত্র করা হবে তার শয়তানের সঙ্গে, একই শিকলে বেঁধে। ছবিটা এমন নয় যে দুটি ভিড়কে একই মাঠে তাড়িয়ে আনা হলো, মানুষ এদিকে আর শয়তান ওদিকে। ছবিটা জোড়ায় জোড়ায়। প্রত্যেক মানুষকে বাঁধা হয় সেই নির্দিষ্ট শয়তানের সঙ্গে, যার সঙ্গ সে ধরে রেখেছিল। ফলে এই জমায়েতই দেখিয়ে দেয়, কে কার পাশে পাশে হেঁটেছিল।"
          },
          {
            "en": "Al-Qurtubi weighs the grammar and lands the same way: reading the particle as with is the more fitting sense, and the meaning is that they are gathered with the devils who led them astray, each disbeliever linked to a devil in a chain. Beside it he sets another verse of gathering — gather those who did wrong and their kinds. As-Sa'di puts it simply: they and their devils, brought together for a known day. The same note sounds across them all: the influence a person chose in life is not left behind at death; it is what he is tied to when he rises.",
            "bn": "কুরতুবী ব্যাকরণ ওজন করে একই সিদ্ধান্তে পৌঁছান: শব্দটিকে 'সঙ্গে' অর্থে পড়াই বেশি মানানসই। অর্থ দাঁড়ায়, যে শয়তানরা তাদের পথভ্রষ্ট করেছিল, তাদের সঙ্গেই তাদের একত্র করা হবে; প্রত্যেক কাফির এক শয়তানের সঙ্গে শিকলে বাঁধা। পাশাপাশি তিনি একত্র করার আরেকটি আয়াত আনেন: যারা জুলুম করেছে তাদের আর তাদের সমগোত্রীয়দের একত্র কর। সা'দী সহজ করে বলেন: তারা আর তাদের শয়তানরা, এক নির্ধারিত দিনের জন্য একত্র। সবার কথায় একই সুর: জীবনে মানুষ যার প্রভাব বেছে নিয়েছিল, মৃত্যুর সময় তা পেছনে পড়ে থাকে না। আবার যখন ওঠানো হবে, তার সঙ্গেই সে বাঁধা থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Only the Deniers, or Everyone?",
          "bn": "শুধু অস্বীকারকারী, না সবাই?"
        },
        "p": [
          {
            "en": "There is a genuine question the commentators leave open, and it is worth keeping so. Who are the them that will be gathered? Al-Qurtubi raises it directly: if the man of the earlier verses means the disbelievers in particular, gathering them with the devils is straightforward — each is chained to the spirit who ruined him. But if the word is read for humankind at large, how does gathering all of them with the devils hold? His answer: when everyone is gathered together, and the disbelievers among them are chained to devils, then in that sense all have been gathered with the devils, as all were gathered with the disbelievers.",
            "bn": "এখানে একটা সত্যিকারের প্রশ্ন আছে, যা তাফসীরকারেরা মীমাংসা না করে খোলা রাখেন, আর খোলা রাখাই ভালো। যাদের একত্র করা হবে, সেই 'তারা' কারা? কুরতুবী সরাসরি প্রশ্নটা তোলেন। আগের আয়াতগুলোর 'মানুষ' যদি বিশেষভাবে কাফিরদের বোঝায়, তবে শয়তানদের সঙ্গে তাদের একত্র করার কথা সোজা: প্রত্যেকে সেই শয়তানের সঙ্গে শিকলে বাঁধা, যে তাকে ধ্বংস করেছে। কিন্তু শব্দটাকে যদি সব মানুষের জন্য ধরা হয়, তবে সবাইকে শয়তানদের সঙ্গে একত্র করার কথা কীভাবে খাটে? তাঁর জবাব: যখন সবাইকে এক জায়গায় জড়ো করা হবে আর তাদের মধ্যকার কাফিররা শয়তানদের সঙ্গে শিকলে বাঁধা থাকবে, তখন সেই অর্থে সবাইকেই শয়তানদের সঙ্গে একত্র করা হলো, যেমন সবাইকে কাফিরদের সঙ্গেও একত্র করা হলো।"
          },
          {
            "en": "Ma'arif al-Qur'an lays the two readings out without forcing a choice. On the first, every rejecter is brought before God along with his own devil, and the verse is about the gathering of the rejecters and their devils. On the wider reading, believers and rejecters are assembled at once, so the devils stand gathered among the whole assembly. The commentators disagree, and the disagreement is no flaw to be smoothed over; it marks the edge of what the words alone decide. What both readings share is the certainty of the gathering, and that whoever chose a whisperer will not, on that day, stand apart from it.",
            "bn": "মাআরিফুল কুরআন দুটি পাঠই পাশাপাশি রাখে, কোনো একটি বেছে নিতে চাপ দেয় না। প্রথম পাঠে প্রত্যেক অস্বীকারকারীকে তার নিজের শয়তানসহ আল্লাহর সামনে হাজির করা হবে, আর আয়াতটি অস্বীকারকারী ও তাদের শয়তানদের একত্র করার কথা বলছে। ব্যাপক পাঠে মুমিন ও অস্বীকারকারী সবাইকে একসঙ্গে জড়ো করা হবে, ফলে শয়তানরাও সেই পুরো জমায়েতের মধ্যে থাকবে। তাফসীরকারেরা এখানে একমত নন, আর এই মতভেদ ঘষেমেজে মুছে ফেলার মতো কোনো খুঁত নয়। শুধু শব্দ দিয়ে কতটুকু মীমাংসা হয়, এ তারই সীমারেখা। দুই পাঠেই যা এক: একত্র হওয়া নিশ্চিত, আর যে কুমন্ত্রণাদাতাকে বেছে নিয়েছে, সেদিন সে তার থেকে আলাদা হয়ে দাঁড়াতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought to the Knees",
          "bn": "নতজানু করে আনা"
        },
        "p": [
          {
            "en": "Then We will bring them round Hell, jithiyy. The Muyassar renders the word directly: kneeling upon their knees, from the sheer severity of the terror they are in, unable to stand up. As-Sa'di reads it the same and lengthens the scene — kneeling on their knees from the ferocity of the horrors, the many convulsions, the ghastliness of the conditions, waiting for the ruling of the Great, the Most High. Both take jithiyy as a posture forced by dread. These are not people arranged in ranks. They are people whose legs have given out, brought to the edge of the Fire in the only position terror has left them.",
            "bn": "অতঃপর আমি তাদের জাহান্নামের চারপাশে হাজির করব, জিছিয়্যা অবস্থায়। মুয়াসসার শব্দটার সরাসরি অর্থ দেয়: হাঁটু গেড়ে বসা; যে আতঙ্কের মধ্যে তারা আছে, তার তীব্রতায় উঠে দাঁড়ানোর শক্তিটুকুও নেই। সা'দীও একই অর্থ নেন, আর দৃশ্যটা আরও বিস্তার করেন: ভয়াবহতার প্রচণ্ডতায়, একের পর এক কম্পনে, অবস্থার বীভৎসতায় তারা হাঁটু গেড়ে বসে আছে, মহান ও সর্বোচ্চ আল্লাহর ফয়সালার অপেক্ষায়। দুজনেই জিছিয়্যাকে ধরেন ভয়ে বাধ্য হয়ে নেওয়া এক ভঙ্গি হিসেবে। এরা সারি বেঁধে দাঁড়ানো মানুষ নয়। এদের পা আর ভার বইতে পারছে না। আতঙ্ক তাদের এই একটি ভঙ্গিতেই রেখে দিয়েছে, আর সেভাবেই তাদের আগুনের কিনারায় আনা হয়েছে।"
          },
          {
            "en": "The early authorities did not read the one word alike, and the commentators preserve the difference rather than paper over it. Al-Baghawi lists three: Ibn Abbas took jithiyy to mean groups, heaps of people gathered kind by kind; al-Hasan and ad-Dahhak took it as kneeling on the knees; as-Suddi read it as standing on the knees, on account of how cramped the place is. Ibn Kathir carries the split too, reporting from Ibn Abbas the sense of sitting, likened to the verse you will see every nation kneeling, and from as-Suddi and Ibn Mas'ud the sense of standing.",
            "bn": "এই একটি শব্দ আদি যুগের আলিমরা এক রকম বোঝেননি, আর তাফসীরকারেরা সেই মতভেদ চাপা না দিয়ে রেখে দিয়েছেন। বাগাভী তিনটি মত উল্লেখ করেন: ইবন আব্বাস (রাঃ) জিছিয়্যা মানে বলেছেন দল, শ্রেণি ধরে ধরে জড়ো হওয়া মানুষের স্তূপ; হাসান ও দাহহাক বলেছেন হাঁটু গেড়ে বসা; আর সুদ্দী বলেছেন হাঁটুর উপর দাঁড়ানো, জায়গাটা এতই সংকীর্ণ বলে। ইবন কাসীরও এই মতভেদ উল্লেখ করেন: ইবন আব্বাস (রাঃ) থেকে বসা অর্থ, যাকে 'তুমি প্রত্যেক জাতিকে নতজানু দেখবে' আয়াতের সঙ্গে মেলানো হয়; আর সুদ্দী ও ইবন মাসউদ (রাঃ) থেকে দাঁড়ানো অর্থ।"
          },
          {
            "en": "Al-Qurtubi gathers all of this and adds his own picture. Read of the disbelievers in particular, they are dragged from the standing-place to the shore of Hell in the very state they were already in — kneeling on their knees, not walking on their feet — since the whole assembly is described elsewhere as kneeling. The reason, he explains, is the restless dread of that station, or a matter too heavy to stand under. He also notes an older reading, from Ibn Abbas and Muqatil, of jithiyy as heaps and gatherings, one company set apart from another.",
            "bn": "কুরতুবী এসব মত একত্র করেন, আর নিজের একটা ছবিও যোগ করেন। বিশেষভাবে কাফিরদের কথা ধরলে, তাদের হাশরের ময়দান থেকে জাহান্নামের কিনারায় টেনে আনা হবে ঠিক যে অবস্থায় তারা আগে থেকেই ছিল: হাঁটু গেড়ে, পায়ে হেঁটে নয়; কারণ অন্য আয়াতে গোটা জমায়েতকেই নতজানু বলা হয়েছে। কারণ হিসেবে তিনি বলেন, হয় সেই স্থানের অস্থির করা আতঙ্ক, নয়তো এমন ভারী ব্যাপার, যার নিচে দাঁড়িয়ে থাকা যায় না। ইবন আব্বাস (রাঃ) ও মুকাতিল থেকে তিনি একটি পুরোনো ব্যাখ্যাও উল্লেখ করেন: জিছিয়্যা মানে স্তূপ ও দল, এক দল আরেক দল থেকে আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Around the Fire, Waiting",
          "bn": "আগুন ঘিরে, অপেক্ষায়"
        },
        "p": [
          {
            "en": "The word around carries its own weight. Al-Qurtubi notes that round Hell can be read as at its rim, encircling it before entry, or even as within it, the way a group may sit round a house yet inside it. On either reading the posture is the same, and the moment is one of suspension: brought to the edge, held kneeling, not yet where they are going. As-Sa'di fixes what fills the pause — they await the ruling of the Great, the Most High. The kneeling is not yet the punishment. It is the standing before it, the dread of a verdict known to be coming and not yet spoken.",
            "bn": "'চারপাশে' শব্দটারও নিজস্ব ওজন আছে। কুরতুবী বলেন, 'জাহান্নামের চারপাশে' মানে হতে পারে তার কিনারায়, ঢোকার আগে তাকে ঘিরে; আবার তার ভেতরেও হতে পারে, যেমন একদল লোক ঘরের চারপাশে বসে, অথচ ঘরের ভেতরেই। যে অর্থই ধরা হোক, ভঙ্গি একই, আর মুহূর্তটা ঝুলে থাকার: কিনারায় আনা হয়েছে, হাঁটু গেড়ে বসিয়ে রাখা হয়েছে, গন্তব্যে তখনো পৌঁছায়নি। এই বিরতিটুকু কীসে ভরা, সা'দী তা বলে দেন: তারা মহান, সর্বোচ্চ আল্লাহর ফয়সালার অপেক্ষায়। হাঁটু গেড়ে বসে থাকাটা এখনো শাস্তি নয়। এ শাস্তির আগের অপেক্ষা, এমন রায়ের ভয়, যা আসছে বলে জানা, অথচ এখনো ঘোষণা হয়নি।"
          },
          {
            "en": "Read in its wider sense, al-Qurtubi and Ma'arif al-Qur'an explain why the assembly is not sorted first. The happy are not parted from the wretched at this gathering the way they will be at the recompense; all are brought kneeling round the Fire together, so that those God saves may see with their own eyes the state He kept them from. The passage then turns to what follows — the dragging out of the worst, the crossing, the parting of the saved from the wrongdoers — but that is the ground of the verses ahead. Here the view holds on the ring of kneeling figures, the verdict still held back.",
            "bn": "ব্যাপক অর্থে পড়লে কেন জমায়েতকে আগে বাছাই করা হয় না, কুরতুবী ও মাআরিফুল কুরআন তা ব্যাখ্যা করেন। প্রতিদানের সময় যেভাবে সৌভাগ্যবানদের হতভাগাদের থেকে আলাদা করা হবে, এই জমায়েতে সেভাবে করা হয় না। সবাইকে একসঙ্গে আগুনের চারপাশে হাঁটু গেড়ে বসিয়ে আনা হয়, যেন আল্লাহ যাদের বাঁচাবেন, তারা নিজের চোখে দেখে নেয় কোন অবস্থা থেকে তিনি তাদের রক্ষা করেছেন। এরপর আয়াতগুলো সামনের ঘটনায় যায়: সবচেয়ে অবাধ্যদের টেনে বের করা, পার হওয়া, জালিমদের থেকে রক্ষা-পাওয়াদের আলাদা করা। তবে সেটা পরের আয়াতগুলোর বিষয়। এখানে দৃষ্টি থেমে থাকে হাঁটু গেড়ে বসা মানুষের সেই বৃত্তে, রায় তখনো ঘোষণা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "What It Does Not Hand Us",
          "bn": "যা আয়াত আমাদের হাতে দেয় না"
        },
        "p": [
          {
            "en": "This must be said plainly, in case the scene is misread. The verse describes what the Hereafter will do to those who denied the raising and followed the whisperer — a gathering, a chaining, a bringing to the knees around the Fire. It is a picture of God's justice on His own day, and it hands nobody a verdict to pass on any living person or community. No reader may set a neighbour in that ring. The gathering belongs to the Lord who swore it; carrying it out is His, not ours. What this verse gives the living is warning about oneself, never a warrant against another.",
            "bn": "দৃশ্যটা যাতে ভুল না বোঝা হয়, তাই কথাটা সোজাসুজি বলা দরকার। পুনরুত্থান যারা অস্বীকার করেছিল আর কুমন্ত্রণাদাতার পিছু নিয়েছিল, আখিরাতে তাদের কী হবে, আয়াত সেটাই বর্ণনা করে: একত্র করা, শিকলে বাঁধা, আগুনের চারপাশে হাঁটু গেড়ে বসানো। এ হলো আল্লাহর নিজের দিনে তাঁর ইনসাফের ছবি। কোনো জীবিত মানুষ বা জনগোষ্ঠীর ব্যাপারে রায় দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। কোনো পাঠক তার প্রতিবেশীকে ওই বৃত্তে বসিয়ে দিতে পারে না। এ জমায়েতের মালিক সেই রব, যিনি এর কসম খেয়েছেন; তা কার্যকর করাও তাঁর কাজ, আমাদের নয়। জীবিতদের জন্য এ আয়াত নিজের ব্যাপারে সতর্কবাণী, অন্যের বিরুদ্ধে ছাড়পত্র কখনো নয়।"
          },
          {
            "en": "And so the verse turns back on whoever recites it. The scoffer was sure, and his sureness had a source he did not examine — a voice he had let sit close. Everyone carries some certainty they have never checked against the Lord of the heavens and the earth, and some voice they trust more than they would admit. The oath does not ask me to fear a scene I cannot picture. It asks a plainer thing: to notice what I dismiss because it will not fit inside my imagining, and to notice whose company I am keeping at the very moment I dismiss it.",
            "bn": "এভাবে আয়াতটি ফিরে আসে যে পড়ছে, তার নিজের দিকেই। বিদ্রূপকারী নিশ্চিত ছিল, আর তার নিশ্চয়তার একটা উৎস ছিল, যা সে কখনো যাচাই করেনি: এমন এক কণ্ঠ, যাকে সে কাছে ঘেঁষতে দিয়েছিল। প্রত্যেকেই এমন কোনো নিশ্চয়তা বয়ে বেড়ায়, যা কখনো আকাশ ও যমীনের রবের সামনে রেখে যাচাই করা হয়নি; আর এমন কোনো কণ্ঠকে ভরসা করে, যতটা সে মুখে স্বীকার করবে তার চেয়েও বেশি। কসম আমাকে এমন কোনো দৃশ্যকে ভয় করতে বলে না, যা আমি কল্পনাই করতে পারি না। বলে আরও সহজ একটা কথা: আমার কল্পনায় আঁটে না বলে আমি কী কী উড়িয়ে দিই, তা খেয়াল করা; আর ঠিক যে মুহূর্তে উড়িয়ে দিই, তখন আমি কার সঙ্গে আছি, তা-ও খেয়াল করা।"
          }
        ]
      }
    ]
  },
  "19:70": {
    "sections": [
      {
        "h": {
          "en": "From Acts to Knowledge",
          "bn": "কাজের বর্ণনা থেকে জ্ঞানের ঘোষণা"
        },
        "p": [
          {
            "en": "Thumma la-nahnu a'lamu bi-lladhina hum awla biha siliyya: then it is surely We who know best those most deserving of burning in it. Eight Arabic words close a short run of sworn statements. In 19:68 an oath, by your Lord, promised that they would be gathered with the devils and brought round Hell on their knees; that verse has its own reflection. In 19:69 He said that from every group He would draw out whichever of them was worst in insolence against the Most Merciful. Our verse is the next step, and it stands on both.",
            "bn": "সুম্মা লানাহনু আ'লামু বিল্লাযীনা হুম আওলা বিহা সিলিয়্যা: অতঃপর আমিই অবশ্যই সবচেয়ে ভালো জানি, কারা সেখানে দগ্ধ হওয়ার সবচেয়ে উপযুক্ত। আরবিতে মাত্র আটটি শব্দ, আর এ দিয়েই শেষ হয় কসম করে বলা কথার ছোট্ট একটি ধারা। ১৯:৬৮ আয়াতে 'তোমার রবের কসম' বলে জানানো হয়েছে, তাদের শয়তানদের সঙ্গে একত্র করা হবে, তারপর জাহান্নামের চারপাশে নতজানু অবস্থায় হাজির করা হবে। সে আয়াতের আলোচনা আলাদা জায়গায় আছে। ১৯:৬৯ আয়াতে বলা হয়েছে, প্রতিটি দল থেকে দয়াময়ের প্রতি সবচেয়ে উদ্ধতকে টেনে বের করা হবে। আমাদের আয়াত তার পরের ধাপ, দাঁড়িয়ে আছে এ দুটির উপর।"
          },
          {
            "en": "Look at what the verbs do across the run. Each step carries the same emphatic lam: la-nahshurannahum, We will surely gather them; la-nuhdirannahum, We will surely bring them; la-nanzi'anna, We will surely draw out. Those three are acts. The fourth is not an act at all. La-nahnu a'lamu: surely We are the most knowing. The scene of gathering, kneeling and extraction stops on a sentence about who holds the knowledge behind it, and the word chosen is not a verb of doing but a'lam, most knowing.",
            "bn": "ধারাটির ক্রিয়াগুলোর দিকে একবার তাকান। প্রতিটি ধাপে আছে জোর দেওয়ার একই 'লাম'। লানাহশুরান্নাহুম: আমি অবশ্যই তাদের একত্র করব। লানুহদিরান্নাহুম: অবশ্যই তাদের হাজির করব। লানানযি'আন্না: অবশ্যই টেনে বের করব। এ তিনটিই কাজ। চতুর্থটি কোনো কাজই নয়। লানাহনু আ'লামু: আমিই সবচেয়ে বেশি জানি। একত্র করা, নতজানু করা, টেনে বের করার দৃশ্য এসে থামে এমন এক বাক্যে, যা বলে এসবের পেছনের জ্ঞান কার হাতে। আর এখানে বেছে নেওয়া শব্দটি করার কোনো ক্রিয়া নয়, 'আ'লাম', সর্বাধিক জ্ঞাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Report Joined to Report",
          "bn": "এক খবরের সঙ্গে আরেক খবর"
        },
        "p": [
          {
            "en": "Ibn Kathir begins with the small word at the front. Thumma usually marks one thing following another in time, but here, he says, it serves to join one report to another: thumma hahuna li-'atf al-khabar 'ala al-khabar. On his reading the verse does not set a later event after the extraction. It adds a second piece of information to the first. They will be drawn out from every group; and the One who draws them out is the One who knows best who deserves what. The knowledge is not a stage that comes after the scene; it lies beneath the whole of it.",
            "bn": "ইবন কাসীর শুরু করেন সামনের ছোট্ট শব্দটি দিয়ে। 'সুম্মা' সাধারণত বোঝায় সময়ের হিসাবে একটির পর আরেকটি। কিন্তু তিনি বলেন, এখানে এর কাজ এক খবরের সঙ্গে আরেক খবর জুড়ে দেওয়া: সুম্মা হাহুনা লি'আতফিল খাবারি 'আলাল খাবার। তাঁর পাঠে আয়াতটি টেনে বের করার পর নতুন কোনো ঘটনা বসাচ্ছে না। প্রথম খবরের সঙ্গে যোগ করছে দ্বিতীয় একটি খবর। প্রতিটি দল থেকে তাদের টেনে বের করা হবে, আর যিনি টেনে বের করবেন, কে কীসের উপযুক্ত তা তিনিই সবচেয়ে ভালো জানেন। জ্ঞানটা দৃশ্যের পরে আসা কোনো ধাপ নয়। পুরো দৃশ্যের নিচেই তা বিছানো।"
          },
          {
            "en": "At-Tabari ties the verse tightly to the verse before it. His paraphrase reads: then We know best, of these whom We draw out from every sect, which of them are most fitting for the severity of the punishment and most deserving of the greatest penalty, awlahum bi-shiddat al-'adhab wa-ahaqquhum bi-'azim al-'uquba. For him the verse works inside the group already pulled out. The most insolent of every sect have been separated, and among them the knowledge of degrees now does its work. As-Sa'di widens the frame without contradicting this: Our knowledge, he writes, encompasses whoever is most deserving of burning in the Fire.",
            "bn": "তাবারী আয়াতটিকে আগের আয়াতের সঙ্গে শক্ত করে বেঁধে দেন। তাঁর ব্যাখ্যা এরকম: প্রতিটি দল থেকে যাদের আমি টেনে বের করব, তাদের মধ্যে কারা কঠিন শাস্তির সবচেয়ে উপযুক্ত আর ভয়াবহ সাজার সবচেয়ে বেশি হকদার, তা আমিই সবচেয়ে ভালো জানি। আওলাহুম বিশিদ্দাতিল 'আযাব, ওয়া আহাক্কুহুম বি'আযীমিল 'উকূবা। তাঁর মতে আয়াতটির কাজ চলছে আগেই বের করে আনা দলটির ভেতরে। প্রতিটি দলের সবচেয়ে উদ্ধতদের আলাদা করা হয়েছে, এবার তাদের মধ্যে স্তরভেদের জ্ঞান কাজ করছে। সা'দী এর বিরোধিতা না করেই পরিধিটা বড় করেন। তিনি লেখেন, আগুনে দগ্ধ হওয়ার সবচেয়ে উপযুক্ত যে-ই হোক, আমার জ্ঞান তাকে ঘিরে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eternity, or Degrees Within",
          "bn": "চিরস্থায়িত্ব, নাকি ভেতরের স্তর"
        },
        "p": [
          {
            "en": "At-Tabari then records an earlier gloss, through his own chain to Ibn Jurayj: most deserving of abiding forever in Hell, awla bil-khulud fi jahannam. He does not let it stand. This saying of Ibn Jurayj, he writes, is a saying without meaning. His reason is worth following step by step. Allah has said that those drawn out of every sect of the disbelievers are the most severe of them in disbelief. And there is no doubt, at-Tabari adds, that every disbeliever in Allah is consigned to the Fire forever, so all of them are already abiding there.",
            "bn": "এরপর তাবারী নিজের সনদে ইবন জুরাইজের একটি পুরোনো ব্যাখ্যা উল্লেখ করেন: জাহান্নামে চিরকাল থাকার সবচেয়ে উপযুক্ত, আওলা বিলখুলূদি ফী জাহান্নাম। কিন্তু তিনি এ ব্যাখ্যা মেনে নেন না। তাঁর ভাষায়, ইবন জুরাইজের এ কথার কোনো অর্থ দাঁড়ায় না। কারণটা ধাপে ধাপে দেখার মতো। আল্লাহ জানিয়েছেন, কাফিরদের প্রতিটি দল থেকে যাদের বের করা হবে, তারা কুফরিতে সবচেয়ে কঠোর। আর তাবারী যোগ করেন, এতে কোনো সন্দেহ নেই যে আল্লাহকে অস্বীকারকারী প্রত্যেকেই চিরকাল আগুনে থাকবে। তাহলে তারা সবাই তো সেখানে চিরস্থায়ী।"
          },
          {
            "en": "So, he argues, it makes no sense to say: We know best which of these, all of them abiding forever, is more deserving of abiding forever. The verse must be ranking something that differs among them, and that is the severity of what each receives. He then allows a second possibility, marked as only possible: it may also mean, We know best those most deserving of burning in certain levels of Hell, bi-ba'd tabaqat jahannam. On either of his readings the verse distinguishes by degree and place within the Fire, not by who stays.",
            "bn": "তাই তাঁর যুক্তি হলো, এমন কথা বলার কোনো মানে হয় না যে, এরা প্রত্যেকেই চিরস্থায়ী, তবু এদের মধ্যে কে চিরস্থায়িত্বের বেশি উপযুক্ত তা আমি সবচেয়ে ভালো জানি। আয়াতটি নিশ্চয়ই এমন কিছুর ক্রম ঠিক করছে, যা তাদের মধ্যে আলাদা। আর সেটা হলো প্রত্যেকে যা পাবে তার কঠোরতা। এরপর তিনি আরেকটি সম্ভাবনার কথা বলেন, তবে শুধু সম্ভাবনা হিসেবেই: এর অর্থ এ-ও হতে পারে যে, জাহান্নামের কোনো কোনো স্তরে দগ্ধ হওয়ার সবচেয়ে উপযুক্ত কারা, তা আমি সবচেয়ে ভালো জানি। বিবা'দি তাবাকাতি জাহান্নাম। তাঁর দুই পাঠেই আয়াতের পার্থক্যটা মাত্রা আর আগুনের ভেতরের অবস্থানের, কে থেকে যাবে তার নয়।"
          },
          {
            "en": "Ibn Kathir's gloss does not follow at-Tabari's line exactly, and the difference is worth keeping as it stands. He reads the verse as Allah knowing best which of His servants deserve to burn in the fire of Jahannam and abide in it forever, yukhalladu fiha, and which deserve to have the punishment doubled, tad'if al-'adhab. Abiding forever sits inside his gloss, beside the doubling, where at-Tabari had judged that abiding could not carry the verse's point. Both read the verse as grading those in the Fire; they differ on whether its knowledge is also said to cover who remains there.",
            "bn": "ইবন কাসীরের ব্যাখ্যা হুবহু তাবারীর পথে চলে না, আর পার্থক্যটা যেমন আছে তেমনই রেখে দেওয়া ভালো। তাঁর পাঠে আল্লাহ সবচেয়ে ভালো জানেন, তাঁর বান্দাদের মধ্যে কারা জাহান্নামের আগুনে দগ্ধ হওয়ার আর সেখানে চিরকাল থাকার উপযুক্ত, ইউখাল্লাদু ফীহা। আর কারা দ্বিগুণ শাস্তির উপযুক্ত, তাদ'ঈফুল 'আযাব। চিরস্থায়িত্ব তাঁর ব্যাখ্যার ভেতরেই আছে, দ্বিগুণ শাস্তির পাশাপাশি। অথচ তাবারী মনে করেছিলেন, চিরস্থায়িত্ব দিয়ে আয়াতের মূল কথা ধরা যায় না। দুজনেই আয়াতটিকে আগুনের বাসিন্দাদের স্তরভেদ হিসেবে পড়েন। তফাত এখানে: কে সেখানে থেকে যাবে, সেটাও এ জ্ঞানের আওতায় বলা হয়েছে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Siliyy: To Enter and Endure",
          "bn": "সিলিয়্যা: প্রবেশ আর দহন সওয়া"
        },
        "p": [
          {
            "en": "The last word, siliyya, names what the worthiness is for. The Muyassar renders the phrase as most deserving of entering the Fire and enduring its heat, bi-dukhul an-nar wa-muqasat harriha. Al-Qurtubi and al-Baghawi both gloss awla with ahaqq: more entitled, with the stronger claim, to enter the Fire. The pronoun in biha points back to the Hell named in 19:68, so the burning here is not burning in general. It is this Fire, round which they have just been brought on their knees.",
            "bn": "শেষ শব্দ 'সিলিয়্যা' বলে দেয়, উপযুক্ততাটা কীসের। মুয়াসসার অংশটির অর্থ করেছে এভাবে: আগুনে প্রবেশ করার আর তার উত্তাপ সহ্য করার সবচেয়ে উপযুক্ত, বিদুখূলিন নারি ওয়া মুকাসাতি হাররিহা। কুরতুবী আর বাগাভী দুজনেই 'আওলা'-র অর্থ করেছেন 'আহাক্ক' দিয়ে, অর্থাৎ আগুনে প্রবেশের বেশি হকদার। 'বিহা' শব্দের সর্বনাম ফিরে যায় ১৯:৬৮ আয়াতে উল্লেখ করা জাহান্নামের দিকে। তাই এখানে দহন মানে যেকোনো দহন নয়। এ সেই আগুন, যার চারপাশে তাদের এইমাত্র নতজানু করে আনা হয়েছে।"
          },
          {
            "en": "The commentators also look at the build of the word. At-Tabari calls siliyy a verbal noun of the verb for burning, built on the pattern fu'ul; its waw turned into a ya and merged into the ya that is the verb's final root letter, so that the word ends in a doubled ya. Al-Baghawi lists two verbs behind it and pairs each with a familiar model: saliya yasla, like laqiya yalqa, to meet; and sala yasli, like mada yamdi, to pass on. Both, he says, are used when one enters the Fire and suffers its heat.",
            "bn": "শব্দটির গঠনও তাফসীরকারেরা খুঁটিয়ে দেখেছেন। তাবারী বলেন, 'সিলিয়্যু' দগ্ধ হওয়ার ক্রিয়ার ক্রিয়াবাচক বিশেষ্য, গড়ে উঠেছে 'ফু'ঊল' ছাঁচে। এর 'ওয়াও' বদলে 'ইয়া' হয়েছে, তারপর মিশে গেছে ক্রিয়ার শেষ মূল অক্ষর 'ইয়া'-র সঙ্গে। ফলে শব্দের শেষে দাঁড়িয়েছে তাশদীদযুক্ত 'ইয়া'। বাগাভী এর পেছনে দুটি ক্রিয়ার কথা বলেন, আর প্রতিটির পাশে রাখেন পরিচিত একটি নমুনা। একটি সালিয়া ইয়াসলা, যেমন লাকিয়া ইয়ালকা, সাক্ষাৎ পাওয়া। অন্যটি সালা ইয়াসলী, যেমন মাদা ইয়ামদী, চলে যাওয়া। তাঁর কথায়, দুটিই বলা হয় যখন কেউ আগুনে ঢোকে আর তার উত্তাপ ভোগ করে।"
          },
          {
            "en": "Al-Qurtubi, quoting the lexicographer al-Jawhari, records a distinction of use. Salaytu ar-rajula naran means I made the man enter a fire; but if you threw him into it as if meaning to burn him, you say aslaytuhu. He adds that one also says saliya bil-amr when a person has suffered the heat and hardness of an affair, and quotes a poet on fighters whose valour does not wear out though they burn in war time after time. The word holds together the two senses the Muyassar's gloss keeps side by side: to enter, and to undergo.",
            "bn": "কুরতুবী অভিধানবিদ জাওহারীর কথা উদ্ধৃত করে ব্যবহারের একটি সূক্ষ্ম পার্থক্য তুলে ধরেন। 'সালাইতুর রাজুলা নারান' মানে আমি লোকটিকে আগুনে ঢুকিয়েছি। কিন্তু যদি পুড়িয়ে ফেলার মতলবে তাকে ছুড়ে ফেলেন, তবে বলবেন 'আসলাইতুহু'। তিনি আরও বলেন, কেউ কোনো ব্যাপারের উত্তাপ আর কাঠিন্য সয়ে গেলে বলা হয় 'সালিয়া বিলআমর'। সঙ্গে এক কবির পঙক্তি আনেন, এমন যোদ্ধাদের নিয়ে যাদের সাহস ক্ষয় হয় না, যদিও বারবার তারা যুদ্ধের আগুনে পোড়ে। শব্দটি তাই দুটি অর্থ একসঙ্গে ধরে রাখে, যা মুয়াসসারের ব্যাখ্যায়ও পাশাপাশি আছে: ভেতরে ঢোকা, আর তা সয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "And Yet You Do Not Know",
          "bn": "অথচ তোমরা জান না"
        },
        "p": [
          {
            "en": "Ibn Kathir does not leave the verse on its own. He sets beside it a passage from Surat al-A'raf, as he had on the verse before. There the nations enter the Fire one after another, and when all of them have caught up with each other inside it, the last of them say of the first: Our Lord, these are the ones who misled us, so give them a double punishment of the Fire. The answer comes in the same verse, 7:38: for each there is a double, but you do not know.",
            "bn": "ইবন কাসীর আয়াতটিকে একা রেখে যান না। এর পাশে তিনি রাখেন সূরা আ'রাফের একটি অংশ, যেমনটা আগের আয়াতেও রেখেছিলেন। সেখানে জাতিগুলো একের পর এক আগুনে ঢোকে। যখন সবাই ভেতরে একত্র হয়ে যায়, তখন পরের দল আগের দল সম্পর্কে বলে: হে আমাদের রব, এরাই আমাদের পথভ্রষ্ট করেছিল, কাজেই এদের আগুনের দ্বিগুণ শাস্তি দিন। জবাব আসে ওই আয়াতেই, ৭:৩৮: প্রত্যেকের জন্যই দ্বিগুণ, কিন্তু তোমরা জান না।"
          },
          {
            "en": "Set the two verses side by side and the contrast is there in the wording itself. In al-A'raf the followers try to fix the measure of their leaders' punishment, and they are told that they do not know. Here the speaker is He who does know: We know best. Neither the grievance of the crowd nor the rank of those who led it settles who deserves what. Ibn Kathir makes the doubling part of what this verse says Allah knows, so the sorting of 19:70 reaches past who enters to how much each bears.",
            "bn": "দুটি আয়াত পাশাপাশি রাখলে বৈপরীত্যটা শব্দের মধ্যেই চোখে পড়ে। আ'রাফে অনুসারীরা নিজেরাই নেতাদের শাস্তির মাপ ঠিক করে দিতে চায়, আর তাদের বলা হয়, তোমরা জান না। আর এখানে যিনি কথা বলছেন, তিনিই সেই জন যিনি জানেন: আমিই সবচেয়ে ভালো জানি। কে কীসের উপযুক্ত, তা ঠিক হয় না ভিড়ের অভিযোগে, আবার ভিড়ের নেতাদের পদমর্যাদাতেও না। ইবন কাসীর দ্বিগুণ শাস্তিকে এ আয়াতে বলা আল্লাহর জ্ঞানের অংশ করে নেন। ফলে ১৯:৭০-এর বাছাই কে ঢুকবে শুধু সেখানে থামে না, কে কতটা বইবে সেখানেও পৌঁছায়।"
          },
          {
            "en": "The verse before has its own early report, which Ibn Kathir relays from Ibn Mas'ud (RA): the gathered are bound together until their number is complete, and then Allah begins with the greatest of them in crime and continues in order. Ma'arif al-Qur'an notes commentators who read the extraction as an order of committal by the weight of sin. Those readings belong to 19:69 and are only pointed to here. No tafsir fetched on our verse attaches a hadith of the Prophet ﷺ to it; the sound hadith in Ibn Kathir's passage belongs to 19:66 and 19:67.",
            "bn": "আগের আয়াতের সঙ্গে আছে পূর্বসূরিদের একটি বর্ণনা, যা ইবন কাসীর ইবন মাসঊদ (রাঃ) থেকে উল্লেখ করেন: একত্র করা লোকদের একে অপরের সঙ্গে বেঁধে রাখা হবে, যতক্ষণ না তাদের সংখ্যা পূর্ণ হয়। তারপর আল্লাহ শুরু করবেন তাদের মধ্যে সবচেয়ে বড় অপরাধীকে দিয়ে, এরপর ক্রমান্বয়ে। মাআরিফুল কুরআন এমন কিছু তাফসীরকারের কথা বলে, যাঁরা টেনে বের করাকে গুনাহের ভার অনুযায়ী জাহান্নামে পাঠানোর ক্রম হিসেবে পড়েন। এসব পাঠ ১৯:৬৯ আয়াতের, এখানে শুধু ইঙ্গিত দেওয়া হলো। আমাদের আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের এ অংশের সহীহ হাদীসটি ১৯:৬৬ ও ১৯:৬৭ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Deed's Measured Portion",
          "bn": "প্রতিটি আমলের মাপা হিস্যা"
        },
        "p": [
          {
            "en": "As-Sa'di puts the verse in a single line, and the line is about completeness. Our knowledge encompasses whoever is most deserving of burning in the Fire; We have known them, and known their deeds, what those deeds deserve, and their portion of the punishment: wa-'alimna a'malahum wa-istihqaqaha wa-qistaha min al-'adhab. Four things are known in that sentence: the people, their deeds, what the deeds have earned, and the share that answers to it. Nothing in it is guessed or rounded.",
            "bn": "সা'দী আয়াতটিকে একটি বাক্যে ধরেন, আর বাক্যটির মূল কথা পূর্ণতা। আগুনে দগ্ধ হওয়ার সবচেয়ে উপযুক্ত যে-ই হোক, আমার জ্ঞান তাকে ঘিরে আছে। আমি তাদের জেনেছি, তাদের আমল জেনেছি, সে আমল কী পাওয়ার যোগ্য তা জেনেছি, আর শাস্তিতে তাদের হিস্যাও জেনেছি: ওয়া 'আলিমনা আ'মালাহুম ওয়াসতিহকাকাহা ওয়া কিসতাহা মিনাল 'আযাব। এ বাক্যে জানা চারটি জিনিস: মানুষগুলো, তাদের আমল, আমলগুলো কী অর্জন করেছে, আর তার সমান মাপের অংশ। এখানে কিছুই আন্দাজে নয়, কিছুই মোটা দাগে নয়।"
          },
          {
            "en": "Read this way, the verse is as much a statement about measure as a warning. No one in that assembly is given what belongs to another, and no deed is counted that was not done. At-Tabari spoke of degrees, Ibn Kathir of doubling, as-Sa'di of portions; under each is the claim the verse makes in eight words, that the measure rests with Him whose knowledge does not fail. Then 19:71 turns to the listeners directly: there is none of you but will come to it. What that coming means is that verse's question, not this verse's.",
            "bn": "এভাবে পড়লে আয়াতটি যতটা সতর্কবাণী, ততটাই মাপের ঘোষণা। সেই সমাবেশে কাউকে অন্যের প্রাপ্য দেওয়া হবে না, আর যে কাজ করা হয়নি তা কারও হিসাবে উঠবে না। তাবারী বলেছেন স্তরের কথা, ইবন কাসীর দ্বিগুণ শাস্তির কথা, সা'দী হিস্যার কথা। প্রতিটির নিচে আছে সেই দাবি, যা আয়াতটি আটটি শব্দে বলে দেয়: মাপের ভার তাঁর হাতে, যাঁর জ্ঞানে কোনো ভুল নেই। এরপর ১৯:৭১ আয়াত সরাসরি শ্রোতাদের দিকে ফেরে: তোমাদের এমন কেউ নেই, যে সেখানে পৌঁছাবে না। সে পৌঁছানোর অর্থ কী, সেটা ওই আয়াতের প্রশ্ন, এ আয়াতের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge He Never Delegated",
          "bn": "যে জ্ঞান কাউকে দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse describes what the text describes: a scene on the Day of Judgement, among those gathered round Hell, sorted by Allah's own knowledge. It licenses nothing against any living person or community. It names no one alive as deserving the Fire, and no group, nation or sect of today. If anything it says the opposite of what a condemner wants to hear: the knowledge of who is most deserving is claimed by Allah, in the first person, and is handed to no one else.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর শব্দে আছে: বিচারের দিনের একটি দৃশ্য, জাহান্নামের চারপাশে জড়ো করা মানুষ, আর আল্লাহর নিজের জ্ঞানে তাদের বাছাই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজকের কোনো জীবিত ব্যক্তিকে এ আয়াত জাহান্নামের উপযুক্ত বলে চিহ্নিত করে না, কোনো দল, জাতি বা মতের লোককেও না। বরং যে অন্যকে দোষী সাব্যস্ত করতে চায়, তার জন্য এখানে উল্টো বার্তা। কারা সবচেয়ে উপযুক্ত, সে জ্ঞানের দাবি আল্লাহ নিজের বলে করেছেন, আর তা আর কারও হাতে তুলে দেননি।"
          },
          {
            "en": "The commentators fetched here keep to that line. At-Tabari explains the grades among those drawn out; al-Qurtubi and al-Baghawi explain the word; as-Sa'di speaks of what Allah has known. None of them turns the verse into a list of the living. A reader who hears We know best and turns it into I know has reversed the verse. The only use it allows is the use the surah itself made two verses earlier: the man of 19:66 was told to remember his own creation, not to judge someone else's end.",
            "bn": "এখানে আনা তাফসীরগুলোও এ সীমার ভেতরে থাকে। তাবারী ব্যাখ্যা করেন বের করে আনা লোকদের মধ্যকার স্তর। কুরতুবী আর বাগাভী ব্যাখ্যা করেন শব্দটি। সা'দী বলেন আল্লাহ কী জেনেছেন, সে কথা। কেউই আয়াতটিকে জীবিত মানুষের তালিকা বানাননি। যে পাঠক 'আমিই সবচেয়ে ভালো জানি' শুনে বানিয়ে ফেলে 'আমি জানি', সে আয়াতটিকে উল্টে দিয়েছে। আয়াতের একমাত্র অনুমোদিত ব্যবহার সেটাই, যা সূরা নিজেই দুই আয়াত আগে দেখিয়েছে। ১৯:৬৬ আয়াতের লোকটিকে বলা হয়েছিল নিজের সৃষ্টির কথা স্মরণ করতে, অন্যের পরিণতির বিচার করতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Insolence Against the Merciful",
          "bn": "দয়াময়ের সামনে ঔদ্ধত্য"
        },
        "p": [
          {
            "en": "So the verse turns back on whoever recites it. Those drawn out first were described in 19:69 by a single quality, 'utiyy, insolence, and by its direction: against ar-Rahman, the Most Merciful. The name chosen at that point is the name of mercy, and the defiance is measured against it. That is a question a reader can put to himself without presuming anything about anyone else. Toward the One who has been most merciful to me, where am I most defiant?",
            "bn": "তাই আয়াতটি ফিরে আসে যে তিলাওয়াত করছে, তার নিজের দিকে। ১৯:৬৯ আয়াতে যাদের আগে টেনে বের করা হবে, তাদের চেনানো হয়েছে একটিমাত্র গুণ দিয়ে, 'উতিয়্যু, ঔদ্ধত্য। আর বলা হয়েছে তার দিকও: আর-রহমানের প্রতি, পরম দয়াময়ের প্রতি। সেখানে বেছে নেওয়া নামটি দয়ার নাম, আর অবাধ্যতা মাপা হয়েছে সেই নামের সামনে। এ প্রশ্ন পাঠক নিজেকেই করতে পারেন, অন্য কারও সম্পর্কে কিছু ধরে না নিয়ে। যিনি আমার প্রতি সবচেয়ে বেশি দয়া করেছেন, তাঁর প্রতি আমার নাফরমানি সবচেয়ে বেশি কোথায়?"
          },
          {
            "en": "As-Sa'di's line points the same way. If deeds are known together with what they deserve and their exact portion, then the inventory worth taking is my own. Which deed would I want weighed differently? Which warning have I treated the way the man of 19:66 treated the raising, as too far-fetched to take seriously? The verse closes on Allah's knowledge and leaves the reader one task: to live with that knowledge in view, and to bring before it deeds he would not mind having known.",
            "bn": "সা'দীর বাক্যও একই দিকে ইশারা করে। আমলগুলো যদি জানা থাকে, সঙ্গে জানা থাকে তাদের প্রাপ্য আর ঠিক কতটুকু হিস্যা, তাহলে হিসাব নেওয়ার মতো খাতা আমার নিজেরটাই। কোন আমলটা আমি চাইতাম অন্যভাবে মাপা হোক? কোন সতর্কবাণীকে আমি সেভাবে নিয়েছি, যেভাবে ১৯:৬৬ আয়াতের লোকটি পুনরুত্থানকে নিয়েছিল, এত দূরের কথা যে গুরুত্ব দেওয়ার দরকার নেই? আয়াতটি শেষ হয় আল্লাহর জ্ঞানে এসে। পাঠকের জন্য রেখে যায় একটিমাত্র কাজ: সে জ্ঞান চোখের সামনে রেখে বাঁচা, আর তাঁর সামনে এমন আমল নিয়ে যাওয়া, যা জানাজানি হলেও লজ্জা পেতে হবে না।"
          }
        ]
      }
    ]
  },
  "19:72": {
    "sections": [
      {
        "h": {
          "en": "The Sentence After the Decree",
          "bn": "ফয়সালার পরের বাক্য"
        },
        "p": [
          {
            "en": "Surah Maryam has been answering a man who asks whether, once dead, he will really be brought out alive. The oath of 19:68 swore that the deniers would be gathered with the devils and brought round Hell on their knees, and that verse has its own reflection. Then 19:69 and 19:70 speak of drawing out the most insolent of every party, and 19:71 turns to the listeners themselves: there is none of you but will come to it, a decree your Lord has made binding.",
            "bn": "সূরা মারইয়াম এক লোকের প্রশ্নের জবাব দিয়ে চলেছে। লোকটি জানতে চায়, মরে যাওয়ার পর সত্যিই কি তাকে জীবিত করে ওঠানো হবে? ১৯:৬৮ আয়াতের কসমে বলা হয়েছে, অস্বীকারকারীদের শয়তানদের সঙ্গে একত্র করা হবে, তারপর নতজানু অবস্থায় জাহান্নামের চারপাশে হাজির করা হবে। সে আয়াতের আলাদা আলোচনা আছে। এরপর ১৯:৬৯ ও ১৯:৭০ আয়াতে প্রত্যেক দল থেকে সবচেয়ে উদ্ধতদের টেনে বের করার কথা। আর ১৯:৭১ আয়াত ফিরে তাকায় শ্রোতাদের দিকেই: তোমাদের মধ্যে এমন কেউ নেই যে সেখানে পৌঁছাবে না, এ তোমার রবের অবধারিত ফয়সালা।"
          },
          {
            "en": "Our verse is the sentence that follows that decree, and it is eight Arabic words long: thumma nunajji alladhina ittaqaw wa-nadharu az-zalimina fiha jithiyya. Then We will save those who kept their duty, and leave the wrongdoers in it, on their knees. The first half is a rescue and the second a leaving behind. Both are spoken in the first person plural of majesty, and both take place at the same spot. What separates the two groups is named in a single verb, ittaqaw.",
            "bn": "আমাদের আয়াতটি সেই ফয়সালার পরের বাক্য, আরবিতে মোট আটটি শব্দ: সুম্মা নুনাজ্জিল্লাযীনাত্তাকাও ওয়া নাযারুয যালিমীনা ফীহা জিসিয়্যা। তারপর যারা তাকওয়া অবলম্বন করেছে তাদের আমি রক্ষা করব, আর যালিমদের সেখানে নতজানু অবস্থায় রেখে দেব। বাক্যের প্রথম অর্ধেক উদ্ধার, দ্বিতীয় অর্ধেক পেছনে ফেলে রাখা। দুটোই আল্লাহ বলছেন মহিমার বহুবচনে, আর দুটোই ঘটছে একই জায়গায়। দুই দলকে আলাদা করে দিয়েছে একটিমাত্র ক্রিয়া: ইত্তাকাও, তারা তাকওয়া অবলম্বন করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Entering It, or Passing Over",
          "bn": "ভেতরে প্রবেশ, নাকি উপর দিয়ে পার"
        },
        "p": [
          {
            "en": "What does it mean to come to it, the wurud of 19:71? The commentators fetched on this verse do not agree, and the disagreement is worth keeping as it is. Al-Qurtubi takes our verse as evidence that wurud means entering: Allah did not say And We will admit the wrongdoers, but We will leave them, so they were already inside. Al-Baghawi argues the same way from the verb itself. Rescue, he says, is only ever from something you have entered, and the verse shows that all entered and Allah then brought out those who feared Him.",
            "bn": "১৯:৭১ আয়াতের উরূদ, অর্থাৎ সেখানে পৌঁছানো, এর মানে কী? এ আয়াতে যেসব তাফসীর দেখা হয়েছে, সেগুলো এক কথা বলে না। মতভেদটা যেমন আছে তেমনই রাখা ভালো। কুরতুবী আমাদের আয়াতকে প্রমাণ ধরেন যে উরূদ মানে প্রবেশ। কারণ আল্লাহ বলেননি, যালিমদের আমি প্রবেশ করাব। বলেছেন, তাদের রেখে দেব। অর্থাৎ তারা আগে থেকেই ভেতরে। বাগাভীও ক্রিয়াটি থেকে একই যুক্তি টানেন। তাঁর কথায়, মানুষ রক্ষা পায় কেবল সেখান থেকেই, যেখানে সে ঢুকেছে। আয়াত দেখায়, সবাই ঢুকেছিল, তারপর আল্লাহ মুত্তাকীদের বের করে এনেছেন।"
          },
          {
            "en": "Ibn Kathir reads the scene as a crossing. All creatures pass over the Fire and some fall into it; the believers are saved by their deeds, and their speed over the Sirat is measured by what they did in the world. In his commentary on 19:71 and 19:72 together he relays from at-Tabari a report from Abdullah describing the bridge over Hell, crossed in groups, the first like lightning and the next like the wind. He also relays from Abd ar-Rahman ibn Zayd ibn Aslam a split reading: for the Muslims, wurud is passing over a bridge above it; for the idolaters it is entry.",
            "bn": "ইবন কাসীর দৃশ্যটাকে দেখেন পার হওয়া হিসেবে। সমস্ত সৃষ্টি আগুনের উপর দিয়ে পার হবে, কেউ কেউ তাতে পড়ে যাবে। মুমিনরা রক্ষা পাবে নিজ নিজ আমলের জোরে। সিরাতের উপর দিয়ে তাদের পার হওয়ার গতি মাপা হবে দুনিয়ার আমল দিয়ে। ১৯:৭১ ও ১৯:৭২ আয়াতের একত্র আলোচনায় তিনি তাবারীর সূত্রে আবদুল্লাহ (রাঃ)-এর একটি বর্ণনা আনেন। তাতে জাহান্নামের উপরের সেতুর কথা আছে, যা মানুষ দলে দলে পার হবে: প্রথম দল বিদ্যুতের মতো, পরের দল বাতাসের মতো। আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে তিনি আনেন দুই ভাগের এক ব্যাখ্যা। মুসলিমদের উরূদ মানে তার উপরের সেতু দিয়ে পার হওয়া, আর মুশরিকদের উরূদ মানে ভেতরে প্রবেশ।"
          },
          {
            "en": "Two voices sit between the positions. Ma'arif al-Qur'an says everyone, believer or not, will go across Hell without staying in it, and adds that even if the word means entry, the fire will do the pious believers no harm. Al-Baghawi himself records Khalid ibn Ma'dan: the people of Paradise will ask whether their Lord had not promised that they would come to the Fire, and be told, yes, but you passed by it while it was quenched. These sources do not settle which reading is right, and neither will this page.",
            "bn": "দুই মতের মাঝামাঝি দুটি কণ্ঠ আছে। মাআরিফুল কুরআন বলে, মুমিন হোক বা কাফির, সবাই জাহান্নামের উপর দিয়ে পার হবে, তবে সেখানে থাকবে না। সঙ্গে যোগ করে, শব্দটির মানে প্রবেশ হলেও আগুন মুত্তাকী মুমিনদের কোনো ক্ষতি করবে না। বাগাভী নিজেই খালিদ ইবন মা'দান থেকে আনেন: জান্নাতবাসীরা জিজ্ঞেস করবে, আমাদের রব কি ওয়াদা করেননি যে আমরা আগুনের কাছে পৌঁছাব? তাদের বলা হবে, হ্যাঁ, তবে তোমরা যখন তার পাশ দিয়ে গেছ, তখন তা নিভে ছিল। কোন ব্যাখ্যা ঠিক, এ উৎসগুলো নিজেদের মধ্যে তার মীমাংসা করেনি। এ লেখাও করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lit by Their Own Good Deeds",
          "bn": "নিজের নেকির আলোয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first half plainly. Then We will save from the Fire, after all of them have come to it, those who feared Him, by carrying out what He made obligatory and avoiding disobedience to Him. Then he reports a picture from Qatada. People came to Jahannam while it was black and dark. As for the believers, their good deeds gave them light, and they were brought out of it. As for the disbelievers, their deeds ruined them, and they were held back by their sins.",
            "bn": "প্রথম অর্ধেকের ব্যাখ্যা তাবারী দেন সোজা কথায়। সবাই সেখানে পৌঁছানোর পর আল্লাহ আগুন থেকে রক্ষা করবেন তাদের, যারা তাঁকে ভয় করেছে: তাঁর ফরজ আদায় করে আর তাঁর নাফরমানি থেকে বেঁচে থেকে। তারপর তিনি কাতাদা থেকে একটি ছবি আনেন। মানুষ জাহান্নামে পৌঁছাল, আর তা তখন কালো, অন্ধকার। মুমিনদের নেক আমল তাদের জন্য আলো হয়ে জ্বলে উঠল, আর তারা সেখান থেকে বেরিয়ে এল। কাফিরদের আমল তাদের ধ্বংস করল, আর নিজেদের গুনাহে তারা আটকে রইল।"
          },
          {
            "en": "Notice where Qatada places the light. Nothing is handed to the believers at the edge; the light is what they did, arriving with them. The verb nunajji is still Allah's own act, We will save, so the rescue is His. But in Qatada's picture and in Ibn Kathir's measure of the crossing, the means of it were gathered long before, prayer by prayer and refusal by refusal. That is why the verse is a warning to the living rather than only a description of the dead.",
            "bn": "কাতাদা আলোটা কোথায় রেখেছেন, খেয়াল করুন। কিনারায় পৌঁছে মুমিনদের হাতে নতুন কিছু তুলে দেওয়া হয়নি। আলো তাদেরই আমল, যা তাদের সঙ্গেই এসেছে। নুনাজ্জী ক্রিয়াটি অবশ্য আল্লাহর নিজের কাজ: আমি রক্ষা করব। উদ্ধার তাই তাঁরই হাতে। তবু কাতাদার ছবিতে আর ইবন কাসীরের পার হওয়ার মাপে, সেই উদ্ধারের উপকরণ জমা হয়েছে অনেক আগে। এক এক ওয়াক্ত নামাজে, এক এক বার গুনাহ থেকে ফিরে আসায়। এ কারণেই আয়াতটি কেবল মৃতদের পরিণতির বর্ণনা নয়, জীবিতদের জন্য সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Counts as Having Feared",
          "bn": "ভয় করেছে কারা"
        },
        "p": [
          {
            "en": "Alladhina ittaqaw: those who feared, who kept their duty. Three of the commentators read it broadly. At-Tabari has them fear Allah by fulfilling His obligations and avoiding what He forbids. The Muyassar has them fear their Lord by obeying Him and keeping far from disobeying Him. As-Sa'di has them fear Allah by doing what was commanded and avoiding what was prohibited. Al-Baghawi reads it narrowly: they feared shirk, and they are the believers. His reading matches his gloss of the other half, where those left behind are the idolaters.",
            "bn": "আল্লাযীনাত্তাকাও: যারা ভয় করেছে, যারা দায়িত্ব রক্ষা করেছে। তিনজন তাফসীরকার শব্দটিকে বিস্তৃত অর্থে নেন। তাবারীর মতে, তারা আল্লাহকে ভয় করেছে তাঁর ফরজ আদায় করে আর নিষেধ থেকে দূরে থেকে। মুয়াসসারের মতে, তারা রবকে ভয় করেছে তাঁর আনুগত্য করে আর নাফরমানি থেকে দূরে থেকে। সা'দীর মতে, হুকুম পালন আর নিষিদ্ধ বিষয় বর্জন করে। বাগাভী অর্থটা সংকীর্ণ করে নেন: তারা শিরক থেকে বেঁচেছে, আর তারাই মুমিন। এ পাঠ তাঁর অন্য অর্ধেকের ব্যাখ্যার সঙ্গে মেলে, কারণ তাঁর মতে যাদের রেখে দেওয়া হবে, তারা মুশরিক।"
          },
          {
            "en": "That narrower line opens the question of the believer who sinned gravely. Ibn Kathir answers it at length. After the God-fearing are saved, intercession is granted for believers who committed major sins; the angels, the prophets and the believers intercede, and people are brought out according to the faith in their hearts, first whoever has a dinar's weight of it, down to the least atom's weight. Then Allah brings out whoever said la ilaha illa Allah on any day of his life. He says the sound hadiths reported this.",
            "bn": "সংকীর্ণ এ পাঠ থেকে প্রশ্ন ওঠে, কবীরা গুনাহ করা মুমিনের কী হবে? ইবন কাসীর এর জবাব দেন বিস্তারিত। মুত্তাকীরা রক্ষা পাওয়ার পর কবীরা গুনাহগার মুমিনদের জন্য শাফাআতের অনুমতি মিলবে। ফেরেশতা, নবী আর মুমিনরা সুপারিশ করবেন। মানুষকে বের করা হবে অন্তরের ঈমান অনুযায়ী: প্রথমে যার অন্তরে এক দীনার পরিমাণ ঈমান, এভাবে নামতে নামতে অণু পরিমাণ পর্যন্ত। তারপর আল্লাহ বের করবেন তাকে, যে জীবনের কোনো একদিন লা ইলাহা ইল্লাল্লাহ বলেছিল। তাঁর ভাষায়, সহীহ হাদীসগুলো এ কথাই এনেছে।"
          },
          {
            "en": "Al-Qurtubi states the same position as the settled one. A person guilty of a major sin, if he enters, is punished in proportion to his sin and is then saved. He reports two groups who held otherwise: one said such a person does not enter at all, and the other said he remains in it forever. Only those for whom staying forever has become due remain, in Ibn Kathir's words, and this is why the verse ends as it does, with the wrongdoers left in it.",
            "bn": "কুরতুবী একই অবস্থানকে প্রতিষ্ঠিত মত হিসেবে বলেন। কবীরা গুনাহগার যদি প্রবেশ করেও, গুনাহের পরিমাণ অনুযায়ী শাস্তি ভোগ করে, তারপর রক্ষা পায়। এর বিপরীতে তিনি দুটি দলের কথা উল্লেখ করেন। একদল বলেছে, সে প্রবেশই করবে না। আরেক দল বলেছে, সে সেখানে চিরকাল থাকবে। ইবন কাসীরের ভাষায়, শেষ পর্যন্ত সেখানে থেকে যাবে কেবল তারাই, যাদের জন্য চিরস্থায়ী থাকা অবধারিত হয়েছে। আর এ কারণেই আয়াতটি শেষ হয় যালিমদের সেখানে রেখে দেওয়ার কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nunajji, Doubled or Light",
          "bn": "নুনাজ্জী, তাশদীদসহ বা ছাড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi glosses nunajji as nukhallisuhum, We will free them, and records the readings. Asim al-Jahdari and Mu'awiya ibn Qurra read it light, nunji, from anja, and he names this as the reading of Humayd, Ya'qub and al-Kisa'i; the rest read it with the doubled consonant. Al-Baghawi notes the same split, naming al-Kisa'i and Ya'qub for the light form. Ibn Abi Layla, al-Qurtubi adds, read thamma with an open first vowel, meaning there: There We will save.",
            "bn": "কুরতুবী নুনাজ্জী শব্দের অর্থ করেন নুখাল্লিসুহুম, আমি তাদের মুক্ত করব। সঙ্গে কিরাআতের পার্থক্যও উল্লেখ করেন। আসিম আল-জাহদারী ও মুআবিয়া ইবন কুররা শব্দটি পড়েছেন হালকা করে, নুনজী, আনজা ক্রিয়া থেকে। তাঁর কথায় এটি হুমায়দ, ইয়াকুব ও কিসাঈর কিরাআত, বাকিরা পড়েছেন তাশদীদ দিয়ে। বাগাভীও একই ভাগের কথা বলেন, আর হালকা পাঠের জন্য কিসাঈ ও ইয়াকুবের নাম নেন। কুরতুবী আরও জানান, ইবন আবী লায়লা পড়েছেন সাম্মা, প্রথম অক্ষরে যবর দিয়ে। তার মানে সেখানে: সেখানে আমি রক্ষা করব।"
          },
          {
            "en": "Neither reading changes who is saved or who saves. What both keep is the word that opens the verse. In the common reading it is thumma, then: the rescue comes after the arrival that 19:71 decreed, not in place of it. At-Tabari carries that order into his gloss, after all of them have come to it. On every reading fetched here, the God-fearing are not spared the arrival. What they receive is a way out of it, whether that means being brought out after entering or carried safely across above it.",
            "bn": "কোনো পাঠেই বদলায় না কে রক্ষা পায় বা কে রক্ষা করেন। দুটোতেই থেকে যায় আয়াতের প্রথম শব্দটির গুরুত্ব। প্রচলিত পাঠে তা সুম্মা, অর্থাৎ তারপর। উদ্ধার আসে ১৯:৭১ আয়াতে ঘোষিত সেই পৌঁছানোর পরে, তার বদলে নয়। তাবারীও তাঁর ব্যাখ্যায় এই ক্রম ধরে রেখেছেন: সবাই সেখানে পৌঁছানোর পর। এখানে দেখা প্রতিটি ব্যাখ্যাতেই মুত্তাকীরা পৌঁছানো থেকে রেহাই পায় না। তারা পায় সেখান থেকে বেরোনোর পথ। সেটা ভেতরে ঢোকার পর বের করে আনা হোক, কিংবা উপর দিয়ে নিরাপদে পার করে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Wronged Their Own Souls",
          "bn": "নিজের উপর যারা জুলুম করেছে"
        },
        "p": [
          {
            "en": "Wa-nadharu az-zalimin: and We leave the wrongdoers. At-Tabari explains whom he means: those who wronged themselves, worshipped other than Allah, disobeyed their Lord and went against His command and His prohibition. The Muyassar says they wronged themselves through disbelief in Allah. As-Sa'di reads the same, wronging themselves by disbelief and sins, and gives the reason in three clauses: because of their wrong and their disbelief, staying forever became due to them, the punishment fell due upon them, and every means of escape was cut off from them.",
            "bn": "ওয়া নাযারুয যালিমীন: আর যালিমদের আমি রেখে দেব। তাবারী বলে দেন কাদের কথা: যারা নিজেদের উপর জুলুম করেছে, আল্লাহ ছাড়া অন্যের ইবাদত করেছে, রবের নাফরমানি করেছে, তাঁর আদেশ-নিষেধের বিরুদ্ধে চলেছে। মুয়াসসারের ভাষায়, তারা আল্লাহকে অস্বীকার করে নিজেদের উপর জুলুম করেছে। সা'দীও একই কথা বলেন, কুফর আর গুনাহ দিয়ে নিজের উপর জুলুম। কারণটাও তিনি দেন তিনটি বাক্যাংশে। তাদের জুলুম আর কুফরের কারণে চিরস্থায়ী থাকা তাদের জন্য অবধারিত হলো, শাস্তি তাদের উপর সাব্যস্ত হলো, আর বাঁচার সব উপায় তাদের থেকে ছিন্ন হয়ে গেল।"
          },
          {
            "en": "The commentators begin their definition at the self: at-Tabari, the Muyassar and as-Sa'di all name the soul that was wronged as the wrongdoer's own. Then comes the posture, jithiyy, the same word that closed 19:68, where its readings are treated at length. Here at-Tabari gives kneeling on their knees, and reports the same from Qatada. Ibn Zayd adds why the posture is chosen: jithiyy is the worst way of sitting, and a man sits so only when distress has come down upon him. Al-Baghawi offers first a different sense, all together, then kneeling, under it is said.",
            "bn": "তাফসীরকারেরা যালিমের সংজ্ঞা শুরু করেন নিজের সত্তা থেকে। তাবারী, মুয়াসসার আর সা'দী, তিনজনের কথাতেই যার উপর জুলুম হয়েছে সে যালিমের নিজেরই প্রাণ। এরপর আসে অবস্থার বর্ণনা: জিসিয়্যা। একই শব্দ ১৯:৬৮ আয়াতের শেষেও এসেছে, আর এর নানা অর্থ সেখানে বিস্তারিত আলোচিত। এখানে তাবারী অর্থ করেন হাঁটু গেড়ে বসা, কাতাদা থেকেও একই কথা আনেন। ইবন যায়দ যোগ করেন, এ ভঙ্গি কেন: জিসিয়্যা বসার সবচেয়ে খারাপ ধরন। মানুষ এভাবে বসে কেবল তখনই, যখন তার উপর কোনো বিপদ নেমে আসে। বাগাভী প্রথমে আরেকটি অর্থ দেন, সবাই একসঙ্গে। তারপর 'বলা হয়' কথাটি জুড়ে আনেন হাঁটু গেড়ে বসার অর্থ।"
          },
          {
            "en": "The two verses hold the word at two moments. In 19:68 the deniers are brought round Hell on their knees. Here the wrongdoers are left in it on their knees, after the God-fearing have been brought out. The posture is the same; what has changed is that the others are gone. The verse adds no further detail, and this page will not supply any. A posture of distress is held in place, while those whose deeds gave them light have been led away.",
            "bn": "দুই আয়াতে শব্দটি দুই মুহূর্তের ছবি ধরে। ১৯:৬৮ আয়াতে অস্বীকারকারীদের জাহান্নামের চারপাশে নতজানু অবস্থায় হাজির করা হয়। এখানে মুত্তাকীদের বের করে আনার পর যালিমদের সেখানেই নতজানু অবস্থায় রেখে দেওয়া হয়। ভঙ্গি একই, বদলেছে শুধু এটুকু যে অন্যরা আর সেখানে নেই। আয়াত এর বেশি খুঁটিনাটি দেয়নি, এ লেখাও দেবে না। বিপদের ভঙ্গিতে কিছু মানুষ আটকে আছে, আর যাদের আমল তাদের আলো দিয়েছিল, তাদের সরিয়ে নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hafsa Asks, He Recites",
          "bn": "হাফসার প্রশ্ন, নবীজির তিলাওয়াত"
        },
        "p": [
          {
            "en": "This verse has a sound hadith attached to it by name. Muslim records in his Sahih (no. 2496) from Jabir ibn Abd Allah: Umm Mubashshir told me that she heard the Prophet ﷺ say, in Hafsa's presence, None of the people of the Tree, those who pledged allegiance beneath it, will enter the Fire, if Allah wills. She said, Yes they will, O Messenger of Allah, and he rebuked her. Hafsa said, And there is none of you but will come to it. The Prophet ﷺ said, Allah, Mighty and Majestic, has said: Then We will save those who feared, and leave the wrongdoers in it on their knees.",
            "bn": "এ আয়াতের সঙ্গে নাম ধরে যুক্ত একটি সহীহ হাদীস আছে। মুসলিম তাঁর সহীহ গ্রন্থে (নং ২৪৯৬) জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেন: উম্মে মুবাশশির (রাঃ) আমাকে জানিয়েছেন, তিনি হাফসা (রাঃ)-এর উপস্থিতিতে নবী ﷺ-কে বলতে শুনেছেন, ইনশাআল্লাহ, গাছের নিচে যারা বাইআত করেছিল, সেই গাছের লোকদের কেউ জাহান্নামে প্রবেশ করবে না। তিনি বললেন, অবশ্যই করবে, হে আল্লাহর রাসূল। নবীজি তাঁকে ধমক দিলেন। হাফসা (রাঃ) বললেন, তোমাদের মধ্যে এমন কেউ নেই যে সেখানে পৌঁছাবে না। নবী ﷺ বললেন, আল্লাহ তাআলা তো বলেছেন: তারপর যারা তাকওয়া অবলম্বন করেছে তাদের আমি রক্ষা করব, আর যালিমদের সেখানে নতজানু অবস্থায় রেখে দেব।"
          },
          {
            "en": "Al-Baghawi carries the exchange with his own chain, and Ibn Kathir relays it from Ahmad, in a wording that names those present at Badr and al-Hudaybiyya. Muslim's wording is what is quoted here. The shape of the answer also teaches. Questioned with a verse, the Prophet ﷺ did not deny it or explain it away. He recited the verse after it. The arrival in 19:71 stands; what the believer holds on to is the rescue that follows it, and the condition the rescue names.",
            "bn": "বাগাভী নিজের সনদে এ কথোপকথন এনেছেন, আর ইবন কাসীর আনেন আহমাদের সূত্রে, এমন শব্দে যেখানে বদর ও হুদায়বিয়ায় উপস্থিতদের কথা আছে। এখানে উদ্ধৃত হয়েছে মুসলিমের শব্দ। জবাবের ধরনটাও কিছু শেখায়। এক আয়াত দিয়ে প্রশ্ন করা হলে নবী ﷺ সে আয়াত অস্বীকার করেননি, ঘুরিয়ে ব্যাখ্যাও করেননি। পড়ে শুনিয়েছেন তার পরের আয়াত। ১৯:৭১ আয়াতের পৌঁছানো বহাল থাকে। মুমিন আঁকড়ে ধরে তার পরের উদ্ধার, আর সেই উদ্ধারের শর্তটি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Living Name in That Place",
          "bn": "সেখানে জীবিত কারও নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah will do on His own day: save those who feared Him and leave the wrongdoers where they knelt. It describes what the text describes and licenses nothing against any living person or community. No living person may be named among the wrongdoers left in it. Al-Qurtubi's own discussion shows that even the scholars disagreed over who stays and for how long; a reader who settles that question about a neighbour has claimed a judgement the verse reserves for its Speaker.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে আল্লাহ তাঁর নিজের দিনে কী করবেন: যারা তাঁকে ভয় করেছে তাদের রক্ষা করবেন, আর যালিমদের যেখানে তারা নতজানু ছিল সেখানেই রেখে দেবেন। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। সেখানে রেখে দেওয়া যালিমদের মধ্যে কোনো জীবিত মানুষের নাম বসানো যাবে না। কুরতুবীর আলোচনাই দেখায়, কে থেকে যাবে আর কতদিন, তা নিয়ে আলেমদের মধ্যেও মতভেদ ছিল। প্রতিবেশীর বেলায় যে পাঠক এ প্রশ্নের মীমাংসা করে ফেলে, সে এমন বিচার নিজের হাতে নিল, যা আয়াত রেখে দিয়েছে তার বক্তার জন্য।"
          },
          {
            "en": "What the verse gives the living is a question about themselves. If everyone arrives, the arrival decides nothing; what decides is ittaqaw, a past tense, something already done before that day. In the glosses fetched here it is plain work: obligations carried out, prohibitions avoided, the soul not wronged. Qatada's believers did not find their light at the edge. They brought it, and it was made of what they had done. Taqwa in this verse is not a feeling of fear but the thing that carries a person across.",
            "bn": "জীবিতদের জন্য আয়াত রেখে যায় নিজের সম্পর্কে একটি প্রশ্ন। সবাই যদি পৌঁছায়, তবে পৌঁছানো কিছুই ঠিক করে না। যা ঠিক করে তা ইত্তাকাও, অতীত কালের ক্রিয়া, সেই দিনের আগেই করে রাখা কাজ। এখানে দেখা ব্যাখ্যাগুলোতে তা সাদামাটা আমল: ফরজ আদায়, নিষেধ বর্জন, নিজের উপর জুলুম না করা। কাতাদার বর্ণনার মুমিনরা কিনারায় গিয়ে আলো খুঁজে পায়নি। তারা আলো সঙ্গে করে এনেছিল, আর সে আলো ছিল তাদের নিজেদেরই আমল। এ আয়াতে তাকওয়া শুধু ভয়ের অনুভূতি নয়, এ সেই জিনিস যা মানুষকে পার করে নিয়ে যায়।"
          },
          {
            "en": "So the verse can be read as an inventory taken early. Which obligation am I carrying, and which have I left lying? Which prohibition am I still bargaining with? The Prophet ﷺ answered fear with the next verse, and the next verse answers with a condition. That condition is kept or neglected in the next prayer and the next refusal, long before anyone kneels.",
            "bn": "তাই আয়াতটিকে পড়া যায় আগেভাগে নেওয়া এক হিসাব হিসেবে। কোন ফরজ আমি বয়ে নিয়ে চলেছি, আর কোনটা ফেলে রেখেছি? কোন নিষেধ নিয়ে এখনো নিজের সঙ্গে দরকষাকষি করছি? ভয়ের জবাবে নবী ﷺ পড়েছিলেন পরের আয়াত। আর পরের আয়াত জবাব দেয় একটি শর্ত দিয়ে। কেউ নতজানু হওয়ার অনেক আগে, পরের নামাজে আর পরের বার গুনাহ ফিরিয়ে দেওয়ায়, সে শর্ত রক্ষা হয় কিংবা অবহেলিত হয়।"
          }
        ]
      }
    ]
  },
  "19:73": {
    "sections": [
      {
        "h": {
          "en": "Verses Recited, a Boast Returned",
          "bn": "আয়াতের জবাবে অহংকার"
        },
        "p": [
          {
            "en": "And when Our verses are recited to them as clear proofs. Al-Qurtubi first asks who them refers to, and answers from the passage itself: the disbelievers already named, the one who asked in 19:66 whether, once dead, he would really be brought out alive, and the wrongdoers of 19:72 who are left on their knees. When the Qur'an is read to such people, he says, they take pride in the world and say: what is it with us, if we are on falsehood, that we have more wealth and a mightier band of men?",
            "bn": "আর যখন তাদের কাছে আমার আয়াতগুলো স্পষ্ট প্রমাণ হিসেবে তিলাওয়াত করা হয়। কুরতুবী প্রথমে জানতে চান, 'তাদের' বলতে কাদের বোঝানো হয়েছে। উত্তরটা তিনি এই অংশ থেকেই দেন। এরা সেই কাফির, যাদের কথা আগেই এসেছে। একজন ১৯:৬৬ আয়াতে প্রশ্ন তুলেছিল, মরে যাওয়ার পর কি সত্যিই আমাকে জীবিত করে বের করা হবে? আর আছে ১৯:৭২ আয়াতের সেই যালিমরা, যাদের নতজানু অবস্থায় রেখে দেওয়া হবে। কুরতুবী বলেন, এদের সামনে কুরআন পড়া হলে এরা দুনিয়া নিয়ে গর্ব করে আর বলে: আমরা যদি বাতিলের উপরই থাকি, তবে আমাদের সম্পদ বেশি আর দলবল শক্তিশালী কেন?"
          },
          {
            "en": "The word bayyinat, clear proofs, is not decoration. At-Tabari glosses it as plain to whoever reflects on the verses and thinks them over: they are proofs of what Allah made them proofs of for His servants. Al-Qurtubi lists the ways they can be clear: set out in wording and distinct in meaning and aim; or openly inimitable, a challenge no one could meet; or arguments and demonstrations. Then he chooses. The word is best read as an emphatic circumstantial clause, like musaddiqan in 2:91, because Allah's verses are never anything but clear.",
            "bn": "বাইয়িনাত, অর্থাৎ স্পষ্ট প্রমাণ, শব্দটা এখানে নিছক অলংকার নয়। তাবারীর ব্যাখ্যায়, যে আয়াতগুলো নিয়ে ভাবে ও চিন্তা করে, তার কাছে এগুলো পরিষ্কার। আল্লাহ বান্দাদের জন্য যে বিষয়ের প্রমাণ হিসেবে এগুলো দিয়েছেন, এগুলো সেই বিষয়েরই প্রমাণ। আয়াত কোন কোন দিক থেকে স্পষ্ট হতে পারে, কুরতুবী তার একটা তালিকা দেন। শব্দে গোছানো, অর্থে আর উদ্দেশ্যে পরিষ্কার। অথবা খোলাখুলি অলৌকিক, এমন চ্যালেঞ্জ যার মোকাবিলা কেউ করতে পারেনি। অথবা যুক্তি ও প্রমাণ। তারপর তিনি একটি মত বেছে নেন। শব্দটাকে জোর দেওয়ার জন্য আনা অবস্থাবাচক পদ ধরাই উত্তম, ঠিক যেমন ২:৯১ আয়াতে মুসাদ্দিকান। কারণ আল্লাহর আয়াত স্পষ্ট না হয়ে পারে না।"
          },
          {
            "en": "As-Sa'di draws out what such clarity ought to produce. The verses point plainly, he writes, to the oneness of Allah and the truthfulness of His messengers, and they require of whoever hears them sincere faith and firm certainty. These listeners met them with the opposite of what they deserved. They mocked the verses and those who believed in them, and argued from their own good condition in the world that they were better than the believers. The reply in the verse is not an answer to the recitation. It is a way of turning from it.",
            "bn": "এমন স্পষ্টতার ফল কী হওয়া উচিত, সা'দী তা খুলে বলেন। তাঁর ভাষায়, আয়াতগুলো পরিষ্কারভাবে আল্লাহর একত্ব আর তাঁর রাসূলদের সত্যবাদিতার দিকে ইশারা করে। যে শোনে, তার উপর এগুলো দাবি রাখে খাঁটি ঈমান আর দৃঢ় ইয়াকীনের। কিন্তু এই শ্রোতারা আয়াতের প্রাপ্যের ঠিক উল্টো আচরণ করল। তারা আয়াত নিয়ে ঠাট্টা করল, যারা ঈমান এনেছে তাদের নিয়েও। আর দুনিয়াতে নিজেদের ভালো অবস্থাকে দলিল বানিয়ে দাবি করল, তারা মুমিনদের চেয়ে উত্তম। তাই আয়াতে উদ্ধৃত জবাবটা তিলাওয়াতের জবাব নয়। এটা তিলাওয়াত থেকে মুখ ফিরিয়ে নেওয়ার একটা ধরন।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh Facing the Companions",
          "bn": "সাহাবিদের সামনে কুরাইশ"
        },
        "p": [
          {
            "en": "At-Tabari names the two sides without hesitation. Those who disbelieve are Quraysh; those who believe are the Companions of Muhammad ﷺ. He relays the same identification from Mujahid through two chains: it is Quraysh who say this to the Companions, and it is their own gatherings they boast of. Al-Qurtubi and al-Baghawi narrow the first party to an-Nadr ibn al-Harith and his circle of Quraysh, and the second to the poor among the Companions. Al-Muyassar keeps it general: those who disbelieve in Allah, speaking to those who believe in Him.",
            "bn": "দুই পক্ষের নাম তাবারী দ্বিধা ছাড়াই বলে দেন। যারা কুফরি করেছে, তারা কুরাইশ। আর যারা ঈমান এনেছে, তারা মুহাম্মাদ ﷺ-এর সাহাবিরা। মুজাহিদ থেকেও তিনি দুটি সনদে একই কথা আনেন: কুরাইশরাই সাহাবিদের উদ্দেশে কথাটা বলত, আর গর্ব করত নিজেদের মজলিস নিয়ে। কুরতুবী ও বাগাভী প্রথম পক্ষকে আরও নির্দিষ্ট করেন: কুরাইশের নাদর ইবনুল হারিস ও তার লোকজন। দ্বিতীয় পক্ষ বলতে তাঁরা বোঝান সাহাবিদের মধ্যে যারা গরিব ছিলেন। মুয়াসসার কথাটা সাধারণ রাখে: আল্লাহকে যারা অস্বীকার করে, তারা বলছে আল্লাহর উপর যারা ঈমান এনেছে তাদের।"
          },
          {
            "en": "Why would such a question bite? Qatada, in at-Tabari's report, says the idolaters saw roughness in the Companions' way of living and a hard, unkempt look about them, so they hinted at it in the words you hear. Al-Qurtubi fills in the picture, and al-Baghawi's wording is nearly the same. The believers were rough in living and shabby in dress, while the idolaters combed their hair, oiled their heads and wore their finest clothes. Then they turned to the believers and asked which of the two parties was better in maqam and finer in nadiyy.",
            "bn": "এমন প্রশ্ন গায়ে লাগত কেন? তাবারীর বর্ণনায় কাতাদা বলেন, মুশরিকরা দেখত সাহাবিদের জীবনযাপনে কষ্ট আর চেহারায় রুক্ষ, অযত্নের ছাপ। তাই তারা এই কথাগুলোর মধ্য দিয়ে খোঁচা দিত। কুরতুবী ছবিটা আরও পূর্ণ করেন, আর বাগাভীর ভাষাও প্রায় একই। মুমিনদের দিন কাটত টানাটানিতে, পরনে থাকত জীর্ণ কাপড়। অন্যদিকে মুশরিকরা চুল আঁচড়াত, মাথায় তেল দিত, সবচেয়ে ভালো পোশাকটা পরত। তারপর মুমিনদের দিকে ফিরে জিজ্ঞেস করত, দুই দলের মধ্যে কারা মাকামে উত্তম, আর নাদিয়্যে কারা বেশি সুন্দর?"
          }
        ]
      },
      {
        "h": {
          "en": "Maqam: A House or a Rank",
          "bn": "মাকাম: ঘর, নাকি প্রতিপত্তি"
        },
        "p": [
          {
            "en": "The first measure is maqam. At-Tabari reads it as the place where they reside, meaning their homes and dwellings, and supports it from Ibn 'Abbas through several chains. In Abu Zabyan's report, Ibn 'Abbas said: the maqam is the dwelling, and the nadiyy is the sitting. Through al-'Awfi's chain he joins to the dwelling and the sitting the comfort and delight they lived in, and points to Pharaoh's people, who left behind gardens and springs, crops and a maqam karim, a noble place (44:25 and 44:26).",
            "bn": "প্রথম মাপকাঠি মাকাম। তাবারী এর অর্থ করেন যেখানে তারা বসবাস করে, অর্থাৎ তাদের ঘরবাড়ি ও আবাস। এর পক্ষে তিনি ইবন আব্বাস (রাঃ) থেকে একাধিক সনদে বর্ণনা আনেন। আবু যাবইয়ানের বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: মাকাম মানে বাসস্থান, আর নাদিয়্য মানে মজলিস। আওফীর সনদে তিনি বাসস্থান আর মজলিসের সঙ্গে যোগ করেন সেই আরাম আর আনন্দ, যার মধ্যে তারা ডুবে ছিল। তারপর তিনি ফিরআউনের লোকদের কথা মনে করিয়ে দেন, যারা পেছনে ফেলে গিয়েছিল বাগান, ঝরনা, শস্যক্ষেত আর মাকামিন কারীম, অর্থাৎ সম্মানজনক আবাস (৪৪:২৫ ও ৪৪:২৬)।"
          },
          {
            "en": "Ibn Kathir the commentator stays with houses: finer dwellings and loftier homes. Al-Qurtubi records the same sense and then a second, introduced with it is said: maqam as the place where weighty matters are settled, so that the question becomes which party has more standing and more supporters. As-Sa'di reads it as their position in this world: abundant wealth and children, and desires amply met. The commentators draw the word at different widths: a house, a rank, or a whole condition of life.",
            "bn": "তাফসীরকার ইবন কাসীর ঘরবাড়ির অর্থেই থাকেন: আরও সুন্দর আবাস, আরও উঁচু বাড়ি। কুরতুবী এই অর্থ উল্লেখ করে 'বলা হয়' কথাটি দিয়ে আরেকটি অর্থ আনেন। মাকাম সেই জায়গা, যেখানে বড় বড় বিষয়ের ফয়সালা হয়। তখন প্রশ্নটা দাঁড়ায়, কোন দলের প্রভাব বেশি, সাহায্যকারী বেশি? সা'দী এর অর্থ করেন দুনিয়াতে তাদের অবস্থান: বিপুল ধনসম্পদ, অনেক সন্তান, আর মনের চাওয়াগুলো ভরপুর মিটে যাওয়া। তাফসীরকারেরা শব্দটাকে ভিন্ন ভিন্ন পরিসরে ধরেছেন। কারও কাছে এটা ঘর, কারও কাছে প্রতিপত্তি, কারও কাছে গোটা জীবনের অবস্থা।"
          },
          {
            "en": "There is a difference in recitation too. Al-Qurtubi reports that Ibn Kathir the Qur'an reciter, a different man from the commentator just quoted, read muqaman with a damma, as did Ibn Muhaysin, Humayd and Shibl ibn 'Abbad. On that reading the word is the place of residing, or a verbal noun meaning the act of residing. Al-Baghawi notes the same reading from Ibn Kathir and glosses it as residence. The rest read maqaman, which both take as home and dwelling. Either way, the boast concerns where and how one lives.",
            "bn": "কিরাআতেও একটা পার্থক্য আছে। কুরতুবী জানান, কারী ইবন কাসীর পড়েছেন মুকামান, মীমে পেশ দিয়ে। ইনি একটু আগে উদ্ধৃত তাফসীরকার ইবন কাসীর নন, ভিন্ন মানুষ। ইবন মুহাইসিন, হুমাইদ আর শিবল ইবন আব্বাদও এভাবে পড়েছেন। এই কিরাআতে শব্দটার অর্থ বসবাসের জায়গা, অথবা ক্রিয়াবাচক বিশেষ্য হিসেবে বসবাস করাটাই। বাগাভীও ইবন কাসীরের এই কিরাআত উল্লেখ করে অর্থ করেন অবস্থান। বাকিরা পড়েছেন মাকামান, যার অর্থ দুজনের কাছেই ঘর ও আবাস। যেভাবেই পড়া হোক, গর্বের বিষয় একটাই: কোথায় আর কীভাবে থাকা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nadiyy, While the Seats Are Filled",
          "bn": "নাদিয়্য: যতক্ষণ আসর জমে"
        },
        "p": [
          {
            "en": "The second measure is nadiyy, and on its core sense the sources agree: the majlis, the sitting where people gather. At-Tabari gives the verb behind it, nadawtu l-qawm, I gathered the people in a sitting, and says that to be in the nadiyy of one's people or in their nadi is the same thing. He cites a line of Hatim, who boasts of being called among the first of the assembly and not looked at with narrowed eyes. His text also recalls Lut's people, who did wrong in your nadi (29:29), and Qatada recites let him call his nadi (96:17).",
            "bn": "দ্বিতীয় মাপকাঠি নাদিয়্য। এর মূল অর্থে সব সূত্র একমত: মজলিস, যেখানে লোকজন একসঙ্গে বসে। তাবারী এর পেছনের ক্রিয়াটি দেখান: নাদাওতুল কাওম, অর্থাৎ আমি লোকদের এক মজলিসে জড়ো করলাম। তিনি বলেন, কেউ নিজের লোকদের নাদিয়্যে আছে বলা আর তাদের নাদীতে আছে বলা একই কথা। প্রমাণ হিসেবে তিনি হাতিমের একটি পঙক্তি আনেন। সেখানে কবি গর্ব করেন, মজলিসের প্রথম সারির লোকদের মধ্যে তাঁকে ডাকা হয়েছে, কেউ তাঁর দিকে বাঁকা চোখে তাকায়নি। তাবারীর আলোচনায় লূত (আঃ)-এর কওমের কথাও আসে, যারা তোমাদের নাদীতে মন্দ কাজ করত (২৯:২৯)। আর কাতাদা তিলাওয়াত করেন: সে তার নাদীকে ডাকুক (৯৬:১৭)।"
          },
          {
            "en": "Ibn Kathir defines the word as the gathering of men for talk, and draws out the boast inside it: their meeting place was busier, with more people arriving and calling in. Al-Qurtubi gives a second gloss from Ibn 'Abbas, al-manzar, the look or outward show, and links the word to Dar an-Nadwa, the house where the idolaters met to consult on their affairs. He closes with a precise note from the lexicographer al-Jawhari: the nadiyy is a people's sitting and the place of their talk, and once they disperse, it is no longer a nadiyy.",
            "bn": "ইবন কাসীর শব্দটির সংজ্ঞা দেন: পুরুষদের কথাবার্তার জন্য জমায়েত। তারপর এর ভেতরের গর্বটুকু বের করে আনেন। তাদের বৈঠকখানা ছিল বেশি সরগরম, সেখানে আসা-যাওয়ার লোক বেশি। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরেকটি অর্থ আনেন: আল-মানযার, অর্থাৎ চেহারা বা বাইরের জৌলুস। শব্দটাকে তিনি দারুন নাদওয়ার সঙ্গেও মেলান, যে ঘরে বসে মুশরিকরা নিজেদের বিষয়ে পরামর্শ করত। শেষে তিনি অভিধানবিদ জাওহারীর একটি সূক্ষ্ম কথা উদ্ধৃত করেন। নাদিয়্য হলো লোকদের বসার আর গল্পের জায়গা। তারা উঠে চলে গেলে সেটা আর নাদিয়্য থাকে না।"
          },
          {
            "en": "As-Sa'di adds the decor: their gatherings and meeting places were adorned and embellished. Al-Jawhari's note shows why the boast was about more than furniture. A nadiyy is not a room but a room in use; it exists only while people fill it. What the deniers held up as proof was a crowd: who sits with whom, how many come, how often. Asking which party has the finer nadiyy is asking whose company is more sought after, and it assumes that the busier table must sit nearer the truth.",
            "bn": "সা'দী সাজসজ্জার কথাও যোগ করেন: তাদের মজলিস আর বৈঠকখানা ছিল সাজানো-গোছানো, চাকচিক্যে ভরা। জাওহারীর কথা থেকে বোঝা যায়, গর্বটা শুধু আসবাবপত্র নিয়ে ছিল না। নাদিয়্য কোনো খালি ঘর নয়, লোকে ভরা ঘর। মানুষ যতক্ষণ বসে থাকে, ততক্ষণই তার অস্তিত্ব। অবিশ্বাসীরা যাকে প্রমাণ হিসেবে তুলে ধরল, তা আসলে ভিড়: কে কার সঙ্গে বসে, কতজন আসে, কত ঘন ঘন। কাদের নাদিয়্য বেশি সুন্দর, এই প্রশ্নের মানে কাদের সঙ্গ মানুষ বেশি খোঁজে। আর প্রশ্নটা ধরে নেয়, যে আসরে ভিড় বেশি, সত্যও বুঝি সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reasoning From a Full House",
          "bn": "ভরা ঘর থেকে টানা যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari rewrites the question in full, and the paraphrase shows how much the two short phrases carry. Which of the two parties, we or you, is wider in living, easier of mind, better housed, better seated, and more gathered in number and following at its sitting? Ibn Kathir says what the question was for. They spoke boasting over the believers and arguing from these things that their false religion was sound. They meant: how could we, living like this, be on falsehood, while those hiding in the house of al-Arqam ibn Abi l-Arqam and houses like it are on the truth?",
            "bn": "তাবারী পুরো প্রশ্নটা নিজের ভাষায় খুলে লেখেন। তাতে বোঝা যায়, ছোট্ট দুটি শব্দগুচ্ছে কতখানি কথা ধরা আছে। দুই দলের মধ্যে, আমরা না তোমরা, কাদের জীবন বেশি সচ্ছল, মন বেশি নিশ্চিন্ত, ঘর বেশি ভালো, মজলিস বেশি সুন্দর? কাদের মজলিসে লোকজন আর অনুসারী বেশি জড়ো হয়? প্রশ্নটা কেন করা হতো, ইবন কাসীর তা বলে দেন। তারা মুমিনদের সামনে গর্ব করত, আর এসব দিয়ে প্রমাণ করতে চাইত যে তাদের বাতিল ধর্মটাই ঠিক। তাদের কথার মানে ছিল: এমন অবস্থায় থেকেও আমরা বাতিলের উপর, আর যারা আরকাম ইবন আবিল আরকামের ঘরে ও তার মতো আরও কিছু ঘরে লুকিয়ে থাকে, তারা হকের উপর, এ কী করে হয়?"
          },
          {
            "en": "Ibn Kathir sets the boast beside three others the Qur'an records. Those who disbelieve said of those who believe: had it been good, they would not have reached it before us (46:11). Nuh's people said: shall we believe in you, when the lowliest follow you (26:111)? And Allah says He tried some by means of others, so that they would say: are these the ones Allah has favoured from among us? Is Allah not most knowing of the grateful (6:53)? Each time, the standing of the followers is offered as the verdict on the message.",
            "bn": "ইবন কাসীর এই গর্বকে কুরআনে উল্লিখিত আরও তিনটি কথার পাশে রাখেন। কাফিররা মুমিনদের সম্পর্কে বলেছিল: এটা যদি ভালো কিছু হতো, তবে এরা আমাদের আগে সেখানে পৌঁছাতে পারত না (৪৬:১১)। নূহ (আঃ)-এর কওম বলেছিল: আমরা কি তোমার উপর ঈমান আনব, অথচ নিচু শ্রেণির লোকেরা তোমার অনুসরণ করছে (২৬:১১১)? আর আল্লাহ বলেন, তিনি কিছু লোককে অন্যদের দিয়ে পরীক্ষা করেছেন, যাতে তারা বলে: আমাদের মধ্যে এদের উপরই কি আল্লাহ অনুগ্রহ করলেন? আল্লাহ কি কৃতজ্ঞদের সবচেয়ে ভালো জানেন না (৬:৫৩)? প্রতিবারই অনুসারীদের সামাজিক অবস্থানকে বার্তার বিচারের রায় হিসেবে পেশ করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Doubt Aimed at the Weak",
          "bn": "দুর্বলের মনে সন্দেহের বীজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi looks past the speakers to the audience they had in mind. Their aim, he writes, was to bring doubt into the hearts of the weak, and to make them imagine that a man's growing wealth shows he is right about his religion. As if, he adds, they had never seen a poor man among the disbelievers or a rich man among the Muslims. And they did not know that Allah had steered His friends away from being deceived by this world and from leaning too far towards it.",
            "bn": "কুরতুবী বক্তাদের ছাড়িয়ে তাকান সেই শ্রোতাদের দিকে, যাদের লক্ষ্য করে কথাটা বলা। তিনি লেখেন, তাদের উদ্দেশ্য ছিল দুর্বলদের মনে সন্দেহ ঢুকিয়ে দেওয়া। তারা বোঝাতে চাইত, যার সম্পদ বাড়ছে, দ্বীনের ব্যাপারে সেই বুঝি সঠিক। কুরতুবী যোগ করেন, যেন তারা কাফিরদের মধ্যে কোনো গরিব দেখেনি, আর মুসলিমদের মধ্যে কোনো ধনী দেখেনি! তারা এটাও জানত না যে আল্লাহ তাঁর প্রিয় বান্দাদের দুনিয়ার ধোঁকায় পড়া থেকে আর দুনিয়ার দিকে মাত্রাছাড়া ঝুঁকে পড়া থেকে দূরে রেখেছেন।"
          },
          {
            "en": "As-Sa'di sets the argument out as premise and conclusion, then breaks it. Their premise was that they had more wealth and children, had gained most of what they sought from the world, and sat in adorned gatherings, while the believers had none of this; so they concluded that they were better than the believers. This, he says, is a proof in the utmost corruption, a case of turning realities upside down. Abundant wealth and children and a fine appearance are very often the cause of their owner's ruin, his misery and his harm.",
            "bn": "সা'দী যুক্তিটাকে ভিত্তি আর সিদ্ধান্তে ভাগ করে সাজান, তারপর ভেঙে দেন। তাদের ভিত্তি ছিল এই: আমাদের সম্পদ আর সন্তান বেশি, দুনিয়াতে যা চেয়েছি তার বেশির ভাগই পেয়েছি, আমাদের মজলিস সাজানো-গোছানো। মুমিনদের এসবের কিছুই নেই। অতএব সিদ্ধান্ত: আমরা মুমিনদের চেয়ে উত্তম। সা'দী বলেন, এটা চরম ভ্রান্ত এক দলিল, বাস্তবতাকে উল্টে দেওয়ার নমুনা। কারণ বিপুল সম্পদ, অনেক সন্তান আর সুন্দর চেহারা প্রায়ই তার মালিকের ধ্বংস, দুর্ভাগ্য আর অনিষ্টের কারণ হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Claim on Trial, Not Wealth",
          "bn": "বিচার সম্পদের নয়, দাবির"
        },
        "p": [
          {
            "en": "The verse judges a claim, not wealth itself, and Ma'arif al-Qur'an, on this passage, is careful about the difference. There are good people, it says, who follow the Qur'an's teaching and do not count wealth and worldly honour as the fruit of their own effort and merit, but as Allah's bounty, held as a trust from Him and spent as He commands. They know it will not last, and the prospect of losing it does not trouble them. Among them it names the prophets Sulayman and Dawud (AS), many followers of the Prophet ﷺ and a multitude of pious believers.",
            "bn": "আয়াতটি বিচার করছে একটা দাবির, সম্পদের নিজের নয়। মাআরিফুল কুরআন এই অংশের আলোচনায় পার্থক্যটা সতর্কভাবে ধরে রাখে। সেখানে বলা হয়েছে, এমন নেক মানুষও আছেন, যারা কুরআনের শিক্ষা মেনে সম্পদ আর দুনিয়ার সম্মানকে নিজের চেষ্টা বা যোগ্যতার ফল মনে করেন না। তাঁরা একে দেখেন আল্লাহর দান হিসেবে, তাঁর পক্ষ থেকে আমানত, যা খরচ হবে তাঁরই হুকুম মতো। তাঁরা জানেন, এসব চিরকাল থাকবে না, আর হারানোর আশঙ্কাও তাঁদের অস্থির করে না। এঁদের মধ্যে মাআরিফ নাম করে সুলাইমান ও দাউদ (আঃ)-এর, নবী ﷺ-এর বহু অনুসারীর আর অসংখ্য মুত্তাকী মুমিনের।"
          },
          {
            "en": "So the error in the question is not owning fine houses or keeping a full gathering. It is reading them as a verdict. Ma'arif puts it plainly: passing prosperity is neither a token of Allah's goodwill nor a mark of personal merit, since it often happens that the foolish and undeserving are laden with wealth while the wise and learned spend their lives in poverty. The next verse, 19:74, answers the boast in its own terms. None of the commentaries fetched for this verse attaches a hadith to it.",
            "bn": "তাহলে প্রশ্নটার ভুল সুন্দর বাড়ির মালিক হওয়ায় নয়, ভরা মজলিস জমানোতেও নয়। ভুল হলো এগুলোকে রায় হিসেবে পড়া। মাআরিফ সোজা কথায় বলে, ক্ষণস্থায়ী সচ্ছলতা আল্লাহর সন্তুষ্টির নিদর্শনও নয়, নিজের যোগ্যতার প্রমাণও নয়। কারণ প্রায়ই দেখা যায়, নির্বোধ আর অযোগ্য লোকের ঘরে সম্পদের পাহাড়, অথচ জ্ঞানী আর বিদ্বান মানুষ সারা জীবন অভাবে কাটান। পরের আয়াত, ১৯:৭৪, এই গর্বের জবাব দেয় তারই ভাষায়। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Asked in Silence",
          "bn": "নীরবে করা সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "One caution needs saying plainly. The verse describes what particular men of Quraysh said to particular believers, as the commentators report it. It licenses nothing against any living person or community. It is no measure for ranking rich and poor nations, wealthy and struggling families, or any group today, in either direction: it makes neither the prosperous into deniers nor the poor into the faithful. The flaw it exposes is a way of reasoning, and that flaw is open to anyone, believer or not, who reads comfort as approval.",
            "bn": "একটা সতর্কবাণী সোজাসুজি বলা দরকার। তাফসীরকারদের বর্ণনা অনুযায়ী, আয়াতটি নির্দিষ্ট কিছু কুরাইশ নির্দিষ্ট কিছু মুমিনকে যা বলেছিল, তারই বিবরণ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। ধনী আর গরিব দেশ, সচ্ছল আর টানাটানির পরিবার, কিংবা আজকের কোনো দলকে মাপার মাপকাঠিও এটা নয়, কোনো দিক থেকেই নয়। এ আয়াত সচ্ছলদের অবিশ্বাসী বানায় না, গরিবদেরও ঈমানদার বানায় না। এটি যে ত্রুটি ধরিয়ে দেয়, তা চিন্তার একটা ধরন। আর সেই ফাঁদে যে কেউ পড়তে পারে, মুমিন হোক বা না হোক, যদি সে আরামকে আল্লাহর সন্তুষ্টি ভেবে বসে।"
          },
          {
            "en": "That is where the verse turns towards the reader. The question which party is better in house and gathering can be asked silently, from inside a comfortable life. It surfaces when a reminder is set aside because the person giving it seems unpolished, when a circle is preferred because it is busy and well dressed, or when personal ease is taken as a sign of being on the right side. The verse records the question so that it can be recognised, including when it is the reader's own.",
            "bn": "এখানে এসেই আয়াতটি পাঠকের দিকে ফেরে। কোন দলের ঘর আর মজলিস বেশি ভালো, এই প্রশ্ন মুখে না এনেও করা যায়, নিজের আরামের ভেতরে বসেই। প্রশ্নটা মাথা তোলে, যখন নসিহতকারীকে সাদাসিধে দেখে তার কথা সরিয়ে রাখা হয়। যখন কোনো মজলিসকে বেছে নেওয়া হয় শুধু ভিড় আর পরিপাটি পোশাক দেখে। কিংবা যখন নিজের স্বাচ্ছন্দ্যকেই ধরে নেওয়া হয় ঠিক পক্ষে থাকার আলামত। আয়াতটি প্রশ্নটা লিখে রেখেছে, যাতে তাকে চেনা যায়, এমনকি যখন সেটা নিজের মনেরই প্রশ্ন।"
          }
        ]
      }
    ]
  },
  "19:75": {
    "sections": [
      {
        "h": {
          "en": "Reply to a Boast",
          "bn": "গর্বের জবাব"
        },
        "p": [
          {
            "en": "Say. The verse opens with a command to the Prophet, and at-Tabari fixes exactly whom he is to address: those idolaters who, when Our clear verses are recited, ask which of the two parties is better in station and finer in assembly. That question is the taunt of 19:73, thrown by the wealthy at the poor believers. Ibn Kathir adds that these same deniers claimed to be on the truth and the believers on falsehood. So this is not a new subject; it is the answer to a boast just made.",
            "bn": "বল। আয়াতটি শুরু হয় নবীকে দেওয়া এক নির্দেশ দিয়ে, আর তাবারী ঠিক ধরিয়ে দেন কাদের উদ্দেশ্যে তা বলতে হবে: সেই মুশরিকরা, আমার স্পষ্ট আয়াত যখন তাদের সামনে পড়া হয় তখন যারা জিজ্ঞেস করে, দুই দলের মধ্যে মর্যাদায় কে শ্রেষ্ঠ আর মজলিসে কে উত্তম। এই প্রশ্নটাই ১৯:৭৩ আয়াতের সেই টিটকারি, ধনী কাফিররা যা ছুঁড়ে দিত গরিব মু'মিনদের দিকে। ইবন কাসীর যোগ করেন, এই অস্বীকারকারীরাই দাবি করত তারা হকের উপর আর মু'মিনরা বাতিলের উপর। তাই এটা নতুন কোনো প্রসঙ্গ নয়, সদ্য করা এক গর্বের জবাব।"
          },
          {
            "en": "Notice what the answer refuses to concede. At-Tabari and Ibn Kathir both read whoever is in error as covering us and you alike — the Prophet is told to say, whichever of the two of us is astray, let the Merciful extend him. The station the deniers were counting was material: Ma'arif al-Qur'an describes them as rich, with retinues, followers and supporters, while the believers were poor. Their mistake was to read that abundance as a token of God's favour and their own merit, a mistake history has buried under many ruined nations.",
            "bn": "জবাবটি কী মানতে অস্বীকার করছে, খেয়াল করুন। তাবারী আর ইবন কাসীর দুজনেই 'যে গুমরাহীতে আছে' কথাটিকে পড়েন আমাদের ও তোমাদের উভয়কে ধরে। নবীকে বলা হচ্ছে, আমাদের দুই পক্ষের যে-ই পথভ্রষ্ট, রহমান তাকেই ঢিল দিন। কাফিররা যে মর্যাদার হিসাব কষছিল, তা ছিল বস্তুগত। মাআরিফুল কুরআন জানায়, তারা ছিল ধনী, সঙ্গে লোকলস্কর, অনুসারী আর সমর্থক; আর মু'মিনরা তখন গরিব। তাদের ভুল ছিল এই প্রাচুর্যকে আল্লাহর অনুগ্রহ আর নিজেদের যোগ্যতার প্রমাণ ভেবে নেওয়া। এই ভুলকে ইতিহাস বহু বিলুপ্ত জাতির ধ্বংসস্তূপের নিচে চাপা দিয়ে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Predicts",
          "bn": "যে নির্দেশ আসলে সংবাদ"
        },
        "p": [
          {
            "en": "Let the Most Merciful extend for him an extension. The wording is an imperative — let Him extend — but al-Baghawi and al-Qurtubi both stop to say the form is a command whose meaning is a statement. It is not the Prophet ordering God to do anything; it is God reporting what He does: whoever is content with error, He leaves in it. At-Tabari and Ibn Kathir gloss the phrase with Mujahid's short line, that Allah leaves him in his transgression, and at-Tabari adds his own word for it, imlaa, a granting of respite.",
            "bn": "রহমান তাকে ঢিল দিন, লম্বা ঢিল। শব্দগুলো আদেশের রূপে: তিনি ঢিল দিন। কিন্তু বাগাভী আর কুরতুবী দুজনেই থেমে বলেন, রূপটা আদেশের হলেও অর্থটা সংবাদের। নবী এখানে আল্লাহকে কিছু করার হুকুম দিচ্ছেন না; আল্লাহ জানাচ্ছেন তিনি কী করেন: যে গোমরাহিতে সন্তুষ্ট, তাকে তিনি তাতেই ছেড়ে রাখেন। তাবারী আর ইবন কাসীর এর ব্যাখ্যায় মুজাহিদের ছোট্ট কথাটি আনেন: আল্লাহ তাকে তার সীমালঙ্ঘনে ছেড়ে দেন। আর তাবারী নিজের একটি শব্দও যোগ করেন: ইমলা, অর্থাৎ অবকাশ দেওয়া।"
          },
          {
            "en": "Al-Qurtubi records a second reading he does not dismiss. On it, the sentence is a supplication the Prophet is told to make, the way a wronged man says, whoever stole my property, may God cut off his hand. Read that way, extend for him is a prayer against the misguided, not a prediction about them, and the imperative keeps its plain force. Al-Qurtubi lays both readings side by side without ruling between them. Either way the outcome is the same: the extension runs against the very person it is granted to.",
            "bn": "কুরতুবী আরেকটি পাঠও উল্লেখ করেন, আর সেটাকে তিনি উড়িয়ে দেন না। এই পাঠে বাক্যটি আসলে একটি দোয়া, যা নবীকে করতে বলা হচ্ছে। মজলুম যেমন বলে: যে আমার মাল চুরি করেছে, আল্লাহ তার হাত কেটে দিন। এভাবে পড়লে 'তার জন্য ঢিল দিন' গুমরাহদের সম্পর্কে কোনো ভবিষ্যদ্বাণী নয়, তাদের বিরুদ্ধে বদদোয়া; আর আদেশটি তার সোজা অর্থেই থাকে। কুরতুবী দুটি পাঠ পাশাপাশি রেখে দেন, কোনটি ঠিক তা বলেন না। যেভাবেই পড়ুন, পরিণাম একই: যাকে ঢিল দেওয়া হয়, ঢিলটা তারই বিপক্ষে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rope Let Out",
          "bn": "ঢিল দেওয়া রশি"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the one who spells out how a mercy-shaped word can carry a threat. The Merciful extends him an extension, he writes, so that his delusion lengthens, and that becomes more severe for his punishment. The respite is not the sentence lifted; it is the sentence deepened. He reaches for a verse that says the mechanism outright: We only extend to them that they may increase in sin (3:178), and another, We leave them wandering blind in their transgression. The extra time is rope, and the one holding it is walking toward a cliff.",
            "bn": "দয়ার মোড়কে মোড়া একটি শব্দ কীভাবে হুমকি বয়ে আনে, কুরতুবীই তা খুলে বলেন। তিনি লেখেন: রহমান তাকে ঢিল দেন, যাতে তার বিভ্রান্তি আরও দীর্ঘ হয়, আর তাতে তার শাস্তি আরও কঠিন হয়। ঢিল মানে সাজা তুলে নেওয়া নয়, সাজা আরও গভীর হওয়া। এর পক্ষে তিনি এমন আয়াত আনেন, যেখানে কথাটা সরাসরি বলা আছে: আমি তো তাদের ঢিল দিই কেবল এজন্য যেন তারা গুনাহ বাড়িয়ে নেয় (৩:১৭৮)। আরেকটি আয়াত: আমি তাদের ছেড়ে দিই, তারা নিজেদের অবাধ্যতায় অন্ধের মতো ঘুরে বেড়ায়। বাড়তি সময়টাই রশি, আর যে তা ধরে আছে সে হাঁটছে খাদের দিকে।"
          },
          {
            "en": "At-Tabari names the same act more gently and no less gravely: let God prolong him in his error and grant him respite in it, imlaa. Al-Qurtubi draws out the picture — let the man live as long as he likes and widen his own lease on life, for his end is death and the reckoning. Then he calls the whole verse the utmost in threat and warning. What sounds, on the surface, like room to breathe is on their reading the tightening of a case that will not be reopened.",
            "bn": "তাবারী একই কথা বলেন আরও নরম ভাষায়, তবে গুরুত্ব তাতে একটুও কমে না: আল্লাহ তাকে তার ভ্রান্তিতে আরও সময় দিন, তাতে অবকাশ দিন। এরই নাম ইমলা। কুরতুবী ছবিটা আরও ফুটিয়ে তোলেন: লোকটা যত দিন খুশি বাঁচুক, নিজের আয়ু যত ইচ্ছা বাড়িয়ে নিক, শেষে তো তার মৃত্যু আর হিসাব। তারপর তিনি গোটা আয়াতটিকে বলেন হুমকি আর সতর্কবাণীর চূড়ান্ত রূপ। বাইরে থেকে যাকে দম ফেলার সুযোগ মনে হয়, তাঁদের ব্যাখ্যায় তা আসলে মামলার ফাঁস আরও শক্ত হওয়া, যে মামলা আর কখনো খোলা হবে না।"
          },
          {
            "en": "The tradition has a name for this pattern, istidraj — being drawn on, step by step, by the very gifts one misreads as approval. The commentators here do not use the word, but they describe the thing exactly: an ease that is not withheld, precisely so that the loss can grow. That is why the verb the Qur'an chooses for it elsewhere, numli, sits so close to at-Tabari's imlaa. The kindness is real as sound; it is the reading of the kindness that is deadly.",
            "bn": "ইসলামী পরিভাষায় এই ধারার একটা নাম আছে: ইসতিদরাজ। অর্থাৎ যে নিয়ামতকে মানুষ আল্লাহর সন্তুষ্টির চিহ্ন বলে ভুল বোঝে, সেই নিয়ামত দিয়েই তাকে ধাপে ধাপে টেনে নেওয়া। এখানকার তাফসীরকারেরা শব্দটা ব্যবহার করেননি, কিন্তু জিনিসটার হুবহু বর্ণনা দিয়েছেন: সুখ-স্বাচ্ছন্দ্য কেড়ে নেওয়া হয় না, ঠিক এজন্যই যেন ক্ষতিটা বাড়তে থাকে। এ কারণেই কুরআন অন্য জায়গায় এর জন্য যে ক্রিয়া বেছে নিয়েছে, নুমলি, তা তাবারীর 'ইমলা'র এত কাছাকাছি। দয়াটা শুনতে সত্যিকারের দয়াই; প্রাণঘাতী হলো সেই দয়াকে ভুল বোঝা।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Read as Verdict",
          "bn": "অবকাশ যখন রায়"
        },
        "p": [
          {
            "en": "As-Sa'di sharpens the moral logic. Having laid out the deniers' false proof — the sign of how hard their obstinacy and how deep their misguidance had grown — he says that whoever is in error, in that he has grown content with it and worked at it, God extends him in it and increases him in love of it, as a punishment for choosing it over guidance. The respite is not neutral time; it is a verdict already being carried out. Their own preference is handed back to them, magnified.",
            "bn": "সা'দী বিষয়টার নৈতিক যুক্তি আরও স্পষ্ট করেন। অস্বীকারকারীরা যে মিথ্যা প্রমাণ দাঁড় করিয়েছিল, তা ছিল তাদের গোঁয়ার্তুমি কত শক্ত আর গুমরাহী কত গভীর হয়ে গেছে তারই নিদর্শন। এ কথা বলার পর তিনি লেখেন: যে গুমরাহীতে আছে, মানে তাতেই সন্তুষ্ট হয়ে তার পেছনে খেটেছে, আল্লাহ তাকে তাতেই ঢিল দেন, আর গুমরাহীর প্রতি তার ভালোবাসা বাড়িয়ে দেন। হিদায়াতের বদলে গুমরাহী বেছে নেওয়ার এটাই শাস্তি। তাই অবকাশ নিরপেক্ষ সময় নয়; এ এক রায়, যা কার্যকর হতে শুরু করেছে। তাদের নিজেদের পছন্দই বহুগুণ বড় হয়ে তাদের হাতে ফিরে আসে।"
          },
          {
            "en": "He grounds this in two verses about the same law. When they deviated, God made their hearts deviate (61:5); and, We turn their hearts and their sight away, as they did not believe in it the first time, and leave them wandering blind in their rebellion. On this reading the extension is God ratifying a choice the person made first. It answers a question the verse quietly raises: why would the Merciful lengthen anyone in ruin? Because the ruin was chosen, and the lengthening lets the choice bear its fruit.",
            "bn": "এর ভিত্তি হিসেবে তিনি একই নিয়মের কথা বলা দুটি আয়াত আনেন। তারা যখন বাঁকা পথ ধরল, আল্লাহ তাদের অন্তর বাঁকা করে দিলেন (৬১:৫)। আর: তারা যেমন প্রথমবার এতে ঈমান আনেনি, তেমনি আমি তাদের অন্তর আর দৃষ্টি ঘুরিয়ে দিই, আর তাদের ছেড়ে দিই, তারা নিজেদের অবাধ্যতায় অন্ধের মতো ঘুরে বেড়ায়। এই ব্যাখ্যায় ঢিল দেওয়া মানে, মানুষ আগে নিজে যা বেছে নিয়েছে, আল্লাহ তাতে সিলমোহর দেন। আয়াতটি নীরবে যে প্রশ্ন তোলে, তার জবাবও এখানেই: রহমান কেন কাউকে ধ্বংসের পথে আরও সময় দেবেন? কারণ ধ্বংসটা সে নিজেই বেছে নিয়েছিল, আর এই বাড়তি সময় সেই পছন্দকে ফল পর্যন্ত পৌঁছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Extended by the Merciful",
          "bn": "রহমানের দেওয়া ঢিল"
        },
        "p": [
          {
            "en": "Read the sentence again and the chosen Name jars. It is ar-Rahman, the Most Merciful, who lets the rope out. Surah Maryam returns to that Name again and again; through the story of Zakariyya, of Maryam, of the prophets who fell prostrate, it has been the surah's steady refrain. Here the same Name governs the respite given to those who deny Him. The mercy is not being suspended for the deniers; the extension itself issues from the Merciful, and that is precisely what makes it so easy to misread.",
            "bn": "বাক্যটা আবার পড়ুন, বেছে নেওয়া নামটা কানে বাধে। রশি ঢিল দিচ্ছেন যিনি, তিনি আর-রহমান, পরম দয়াময়। সূরা মারইয়াম বারবার এই নামে ফিরে আসে; যাকারিয়্যা (আঃ), মারইয়াম আর সিজদায় লুটিয়ে পড়া নবীদের কাহিনি জুড়ে এই নামই সূরার ধুয়া। আর এখানে, যারা তাঁকে অস্বীকার করে, তাদের অবকাশও দেওয়া হচ্ছে সেই নামেই। অস্বীকারকারীদের বেলায় দয়া মুলতবি রাখা হয়নি; ঢিলটা আসছে দয়াময়ের কাছ থেকেই। ঠিক এ কারণেই একে ভুল বোঝা এত সহজ।"
          },
          {
            "en": "So the irony is built into the wording. The word for what He does, extend, is on al-Qurtubi's reading a lengthening toward greater punishment; the One who does it is named for His mercy. A person inside that respite feels only the mercy. The open years, the untouched wealth, and nothing of the case being built against him reaches his ears. That is the danger the verse means to expose. To be handled gently by the Merciful is not, on its own, evidence of anything; the same gentleness covers the guided and the misguided alike, and only the end tells them apart.",
            "bn": "তাই পরিহাসটা শব্দের ভেতরেই গাঁথা। তিনি যা করেন, সেই 'ঢিল দেওয়া' কুরতুবীর ব্যাখ্যায় কঠিনতর শাস্তির দিকে টেনে লম্বা করা; অথচ যিনি তা করেন, তাঁর নাম দয়ার নাম। সেই অবকাশের ভেতরে থাকা মানুষ কেবল দয়াটাই টের পায়। বছরের পর বছর অবাধ সময়, অক্ষত সম্পদ; আর তার বিরুদ্ধে যে মামলা সাজানো হচ্ছে, তার কিছুই তার কানে পৌঁছায় না। আয়াত ঠিক এই বিপদটাই খুলে দেখাতে চায়। দয়াময় কারও সঙ্গে নরম আচরণ করছেন, শুধু এটুকু দিয়ে কিছুই প্রমাণ হয় না। একই নরম আচরণ হেদায়েতপ্রাপ্ত আর গুমরাহ দুজনের ওপরই থাকে; কে কোন দলে, তা বোঝা যায় কেবল শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until the Promise Arrives",
          "bn": "ওয়াদা যতক্ষণ না আসে"
        },
        "p": [
          {
            "en": "The respite has a horizon: until, when they see what they are promised. The commentators split the promise into its two named halves. The first, the punishment, they read as a worldly blow. Al-Qurtubi and al-Baghawi understand it as the believers' victory over them, the sword and captivity; as-Sa'di allows killing or the like. This is punishment that arrives inside history, before death, catching the boast while its makers still stand in the very stations they were bragging about.",
            "bn": "অবকাশের একটা সীমা আছে: যতক্ষণ না তারা দেখবে, যার ওয়াদা তাদের দেওয়া হয়েছে। আয়াতে এই ওয়াদার দুটি অংশের নাম আছে, আর তাফসীরকারেরা দুটিকে আলাদা করে দেখেন। প্রথমটি শাস্তি; একে তাঁরা দুনিয়ার আঘাত বলে বোঝেন। কুরতুবী আর বাগাভীর মতে এ হলো তাদের ওপর মু'মিনদের বিজয়, তলোয়ার আর বন্দিত্ব; সা'দী হত্যা বা এমন কিছুর কথা বলেন। এ শাস্তি আসে ইতিহাসের ভেতরেই, মৃত্যুর আগে। যারা বড়াই করছিল, তারা তখনো সেই মর্যাদার আসনেই দাঁড়িয়ে, যা নিয়ে তাদের এত গর্ব; ঠিক তখনই শাস্তি তাদের ধরে ফেলে।"
          },
          {
            "en": "The second half is the Hour. As-Sa'di calls it the gate of recompense for deeds; al-Qurtubi and al-Baghawi say simply that it comes and they enter the Fire. Either the near thing or the far one will pull the covering off. At-Tabari joins the two into one long sentence: let the Merciful extend him in his error until God's affair reaches him, whether a swift punishment or the meeting with their Lord when the Hour stands. The extension, however long, is bounded on both sides by a day of seeing.",
            "bn": "দ্বিতীয় অংশটি কিয়ামত। সা'দী একে বলেন আমলের প্রতিদানের দরজা; কুরতুবী আর বাগাভী সোজা বলেন, কিয়ামত আসবে আর তারা আগুনে ঢুকবে। কাছেরটা হোক বা দূরেরটা, কোনো একটা এসে পর্দা সরিয়ে দেবেই। তাবারী দুটোকে এক লম্বা বাক্যে জুড়ে দেন: রহমান তাকে তার ভ্রান্তিতে ঢিল দিন, যতক্ষণ না আল্লাহর হুকুম তার কাছে পৌঁছায়, তা দ্রুত কোনো শাস্তিই হোক কিংবা কিয়ামত কায়েম হলে রবের সঙ্গে সাক্ষাৎই হোক। ঢিল যত লম্বাই হোক, দুই দিক থেকেই তা গিয়ে ঠেকে এমন এক দিনে, যেদিন সব চোখের সামনে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Worse in Place, Weaker in Host",
          "bn": "মর্যাদায় নিকৃষ্ট, জনবলে দুর্বল"
        },
        "p": [
          {
            "en": "Then they will know who is worse in position and weaker in host. Every commentator hears this as the deliberate mirror of the taunt in 19:73. They had asked which party is better in station and assembly; the verse hands the same two measures back inverted. Ibn Kathir says it stands in counter to their argument from fine stations and splendid gatherings. Al-Baghawi spells the reversal out: worse in dwelling, fewer in helpers — they, or the believers? — since these end in the Fire and the believers in the Garden.",
            "bn": "তখন তারা জানবে, মর্যাদায় কে নিকৃষ্ট আর জনবলে কে দুর্বল। সব তাফসীরকারই এখানে ১৯:৭৩ আয়াতের টিটকারির সচেতন প্রতিধ্বনি শোনেন। তারা জিজ্ঞেস করেছিল, দুই দলের মধ্যে মর্যাদায় আর মজলিসে কে শ্রেষ্ঠ; আয়াত সেই দুটো মাপকাঠিই উল্টে তাদের হাতে ফিরিয়ে দেয়। ইবন কাসীর বলেন, সুন্দর আসন আর জমকালো মজলিস দিয়ে তারা যে যুক্তি দিয়েছিল, এ তার পাল্টা জবাব। বাগাভী উল্টে যাওয়াটা খুলে বলেন: বাসস্থানে কে নিকৃষ্ট, সাহায্যকারীতে কে কম, তারা নাকি মু'মিনরা? এদের শেষ তো আগুনে, আর মু'মিনদের জান্নাতে।"
          },
          {
            "en": "As-Sa'di presses on to the cruelty of the timing. When they see it, he writes, the falseness of their claim becomes plain to them; it was a claim already dissolving, and they grow certain that they are the people of evil and the weaker host. But, and this is his point, the knowledge will do them no good, because there is no returning to the world to do other than the deeds they first did. The answer to their question comes exactly when it can no longer be acted on.",
            "bn": "সা'দী আরও এগিয়ে সময়টার নির্মমতা দেখান। তিনি লেখেন, তারা যখন তা দেখবে, তখন তাদের দাবি যে মিথ্যা, তা তাদের কাছে স্পষ্ট হয়ে যাবে; সে দাবি আগেই ভেঙে পড়ছিল। তারা নিশ্চিত হবে, তারাই মন্দ লোক, জনবলে তারাই দুর্বল। কিন্তু তাঁর আসল কথা এখানে: এই জানা তাদের কোনো কাজে আসবে না, কারণ দুনিয়ায় ফিরে গিয়ে আগের আমলের বদলে অন্য কিছু করার আর সুযোগ নেই। তাদের প্রশ্নের জবাব আসে ঠিক তখন, যখন সে অনুযায়ী আর কিছুই করা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning It on Yourself",
          "bn": "আঙুল নয়, আয়না"
        },
        "p": [
          {
            "en": "One caution must be stated plainly, in the reading and in the living of it alike. This verse describes a specific people: the deniers of the Prophet's own day who mocked the believers and read their own wealth as proof of God's favour. It licenses nothing against any living person or community. It is not a tool for looking at a comfortable neighbour, a prosperous rival or another faith and pronouncing them the ones being drawn to ruin. The verse gives no one that verdict to pass. Its whole force turns the other way, inward, on the reader's own respite.",
            "bn": "একটা সতর্কতা সোজাসুজি বলা দরকার, পড়ার বেলায়ও, জীবনে মানার বেলায়ও। এই আয়াত এক নির্দিষ্ট দলের কথা বলে: নবীর যুগের সেই অস্বীকারকারীরা, যারা মু'মিনদের বিদ্রূপ করত আর নিজেদের সম্পদকে আল্লাহর অনুগ্রহের প্রমাণ মনে করত। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। সচ্ছল প্রতিবেশী, উন্নতি করা প্রতিদ্বন্দ্বী বা অন্য ধর্মের মানুষের দিকে তাকিয়ে 'এদেরই ধ্বংসের দিকে টেনে নেওয়া হচ্ছে' বলে রায় দেওয়ার জন্য এ আয়াত নয়। এমন রায় দেওয়ার অধিকার আয়াত কাউকে দেয়নি। এর পুরো জোর উল্টো দিকে, ভেতরের দিকে: পাঠকের নিজের অবকাশের ওপর।"
          },
          {
            "en": "There is a sound narration that names this very law, though the Prophet attached it to a different verse. Sahih al-Bukhari records that the Messenger صلى الله عليه وسلم said, Allah gives respite to the wrongdoer, but when He seizes him He does not let him go, and then he recited, not this verse, but such is the seizure of your Lord when He seizes the towns while they do wrong (11:102). The word he used for respite, yumli, is the very verb the commentators reached for here. It is a general truth about imlaa, not a report tied to 19:75.",
            "bn": "একটি সহীহ বর্ণনায় ঠিক এই নিয়মের কথাই এসেছে, যদিও নবী صلى الله عليه وسلم তা অন্য একটি আয়াতের সঙ্গে যুক্ত করেছিলেন। সহীহ বুখারীতে আছে, রাসূলুল্লাহ صلى الله عليه وسلم বলেছেন: আল্লাহ জালিমকে ঢিল দেন, কিন্তু যখন পাকড়াও করেন, তখন আর ছাড়েন না। তারপর তিনি এই আয়াত নয়, বরং এটি তিলাওয়াত করেন: তোমার রবের পাকড়াও এমনই, যখন তিনি জুলুমে লিপ্ত জনপদগুলোকে পাকড়াও করেন (১১:১০২)। অবকাশ বোঝাতে তিনি যে শব্দ বলেছেন, ইউমলি, এখানে তাফসীরকারেরাও ঠিক সেই ক্রিয়াই বেছে নিয়েছেন। এটি ইমলা সম্পর্কে একটি সাধারণ সত্য, ১৯:৭৫-এর সঙ্গে সরাসরি যুক্ত কোনো বর্ণনা নয়।"
          },
          {
            "en": "So the honest use of the verse is a mirror, not a pointing finger. If nothing I do seems to cost me, the question is not whether God has approved my life but whether I have mistaken His patience for approval. The frightening possibility is that a lengthening loss can feel, from the inside, exactly like ease. The verse leaves the misguided at their unopened reckoning and, in the line that follows, turns to those who take guidance. But that is the next verse's mercy, and its own to tell.",
            "bn": "তাই এ আয়াতের সৎ ব্যবহার হলো আয়না হিসেবে, অন্যের দিকে আঙুল তোলার জন্য নয়। আমি যা-ই করি, যদি কোনো কিছুরই দাম দিতে না হয়, তবে প্রশ্নটা এই নয় যে আল্লাহ আমার জীবন মেনে নিয়েছেন কিনা; প্রশ্ন হলো, আমি তাঁর ধৈর্যকেই তাঁর সম্মতি ভেবে ভুল করছি কিনা। ভয়ের কথা হলো, ক্রমে বাড়তে থাকা ক্ষতি ভেতর থেকে ঠিক আরামের মতোই লাগতে পারে। আয়াতটি গুমরাহদের ছেড়ে যায় তাদের এখনো না-খোলা হিসাবের সামনে, আর পরের লাইনেই ফিরে তাকায় তাদের দিকে, যারা হেদায়েতের পথ ধরে। তবে সেটা পরের আয়াতের রহমত, সে কথা সেখানেই।"
          }
        ]
      }
    ]
  },
  "19:78": {
    "sections": [
      {
        "h": {
          "en": "Two Questions for One Boast",
          "bn": "এক দম্ভের জবাবে দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "A-ttala'a al-ghayba ami-ttakhadha 'inda ar-Rahmani 'ahda: has he looked into the unseen, or has he taken a covenant with the Most Merciful? Seven Arabic words, and not one statement among them. The verse answers the man of 19:77, who disbelieved in Allah's signs and declared that he would surely be given wealth and children, and it answers him with nothing but questions. As-Sa'di names their tone: Allah says this as a rebuke to him and a giving of the lie. Al-Qurtubi calls the meaning tawbikh, reproach, carried by the form of a question.",
            "bn": "আত্তালাআল গাইবা আমিত্তাখাযা ইনদার রাহমানি আহদা: সে কি অদৃশ্যে উঁকি দিয়েছে, নাকি দয়াময়ের কাছ থেকে কোনো অঙ্গীকার নিয়েছে? আরবিতে মাত্র সাতটি শব্দ, অথচ এর একটিও কোনো বিবৃতি নয়। ১৯:৭৭ আয়াতে যে লোকটির কথা এসেছে, আল্লাহর নিদর্শন অস্বীকার করেও যে বলেছিল তাকে অবশ্যই ধন-সম্পদ আর সন্তান দেওয়া হবে, এ আয়াত তারই জবাব। আর জবাবটা আসে শুধু প্রশ্নের আকারে। সুরটা কেমন, সা'দী তা বলে দেন: আল্লাহ এ কথা বলছেন তাকে ভর্ৎসনা করে আর তার দাবিকে মিথ্যা সাব্যস্ত করে। কুরতুবী এর অর্থকে বলেন তাওবীখ, অর্থাৎ তিরস্কার, যা প্রশ্নের রূপ ধরে এসেছে।"
          },
          {
            "en": "Ibn Kathir reads the first question as a denial aimed at the man who made the claim, and he fixes when the man expected to collect: on the Day of Resurrection. His paraphrase brings out the oath inside la-utayanna: does he know what he will have in the Hereafter, so that he swore to it and bound himself by an oath? The Muyassar keeps to the plain line: did he look into the unseen and see that he will have wealth and children, or does he hold a covenant from Allah for it? The next verse opens with the answer to both: kalla, no.",
            "bn": "ইবন কাসীর প্রথম প্রশ্নটিকে পড়েন দাবিদারের বিরুদ্ধে এক প্রত্যাখ্যান হিসেবে। লোকটি কবে এসব পাওয়ার আশা করছিল, তাও তিনি নির্দিষ্ট করে দেন: কিয়ামতের দিন। লা-উতাইয়ান্না শব্দে যে শপথের জোর আছে, তাঁর ব্যাখ্যায় সেটা স্পষ্ট হয়ে ওঠে। আখিরাতে তার জন্য কী আছে, সে কি তা জেনে ফেলেছে, যে কারণে কসম খেয়ে নিজেকে এ কথায় বেঁধে ফেলল? মুয়াসসার সাদামাটা অর্থেই থামে: সে কি অদৃশ্যে উঁকি দিয়ে দেখে এসেছে যে তার ধন-সম্পদ আর সন্তান থাকবে, নাকি এ ব্যাপারে আল্লাহর কাছে তার কোনো অঙ্গীকার আছে? দুই প্রশ্নেরই উত্তর দিয়ে পরের আয়াত শুরু হয়: কাল্লা, কখনো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sword Made, Never Paid",
          "bn": "তলোয়ার বানানো হলো, দাম মিলল না"
        },
        "p": [
          {
            "en": "Al-Bukhari's Sahih, narration 4733, from Khabbab (RA): \"I was a blacksmith in Mecca. Once I made a sword for Al-'Asi bin Wail As-Sahmi. When I went to demand its price, he said, 'I will not give it to you till you disbelieve in Muhammad.' I said, 'I shall not disbelieve in Muhammad till Allah make you die and then bring you to life again.' He said, 'If Allah should make me die and then resurrect me and I would have wealth and children.'\"",
            "bn": "সহীহ বুখারী, বর্ণনা নং ৪৭৩৩, খাব্বাব (রাঃ) বলেন: \"আমি মক্কায় কামারের কাজ করতাম। একবার আস ইবন ওয়াইল সাহমীর জন্য একটা তলোয়ার বানালাম। দাম চাইতে গেলে সে বলল, 'যতক্ষণ না তুমি মুহাম্মাদকে অস্বীকার করছ, আমি তোমাকে এটা দেব না।' আমি বললাম, 'আল্লাহ তোমাকে মৃত্যু দিয়ে আবার জীবিত না করা পর্যন্ত আমি মুহাম্মাদকে ﷺ অস্বীকার করব না।' সে বলল, 'আল্লাহ যখন আমাকে মৃত্যু দেবেন, তারপর আবার ওঠাবেন, তখন তো আমার ধন-সম্পদ আর সন্তান থাকবে।'\""
          },
          {
            "en": "The narration continues: \"So Allah revealed: 'Have you seen him who disbelieved in Our Signs, and (yet) says I shall certainly be given wealth and children? Has he known the unseen or has he taken a covenant from (Allah) the Beneficent?'\" In the Arabic the narrator then adds a single word, mawthiqan, a firm pledge, as the meaning of 'ahd, and Ibn Kathir recalls that in al-Bukhari the covenant means a binding pledge. Al-Bukhari then notes that al-Ashja'i, reporting from Sufyan, mentioned neither the sword nor that gloss. The gloss rests on a single line of transmission, and al-Bukhari says so himself.",
            "bn": "বর্ণনাটি এগিয়ে চলে: \"তখন আল্লাহ নাযিল করলেন: 'তুমি কি তাকে দেখেছ, যে আমার নিদর্শনসমূহ অস্বীকার করেছে আর বলে, আমাকে অবশ্যই ধন-সম্পদ ও সন্তান দেওয়া হবে? সে কি অদৃশ্য জেনে ফেলেছে, নাকি দয়াময়ের কাছ থেকে কোনো অঙ্গীকার নিয়েছে?'\" আরবি পাঠে এরপর বর্ণনাকারী একটি মাত্র শব্দ যোগ করেন: মাওসিকান, অর্থাৎ পাকা প্রতিশ্রুতি। এটাই আহদ শব্দের অর্থ। ইবন কাসীরও স্মরণ করিয়ে দেন, বুখারীতে অঙ্গীকার মানে দৃঢ় প্রতিশ্রুতি। এরপর বুখারী জানিয়ে দেন, সুফইয়ান থেকে আশজাঈ যে বর্ণনা করেছেন, তাতে তলোয়ারের কথাও নেই, এই ব্যাখ্যাও নেই। অর্থাৎ ব্যাখ্যাটি একটিমাত্র সূত্রের ওপর দাঁড়িয়ে, আর বুখারী নিজেই তা বলে দিয়েছেন।"
          },
          {
            "en": "The story itself is not in doubt: al-Bukhari gives it in three more wordings, and Muslim carries it too. They differ in small ways. In one, Khabbab was a smith in the days before Islam; in another, al-'As asks, will I be raised after death? In Muslim's wording, through Waki' from al-A'mash, what came down runs from 19:77 to he will come to Us alone (19:80), as in one of al-Bukhari's. At-Tabari relays the report through Masruq too. So this verse is no isolated retort but the second step of a four-verse answer to one man's mockery.",
            "bn": "মূল ঘটনা নিয়ে অবশ্য কোনো সংশয় নেই। বুখারী আরও তিনটি ভাষ্যে এটি এনেছেন, মুসলিমেও ঘটনাটি আছে। ভাষ্যগুলোর মধ্যে ছোটখাটো পার্থক্য আছে। একটিতে খাব্বাব বলেন, তিনি জাহিলী যুগে কামার ছিলেন। আরেকটিতে আস জিজ্ঞেস করে, মৃত্যুর পর আমাকে আবার ওঠানো হবে? আ'মাশ থেকে ওয়াকী'র সূত্রে মুসলিমের ভাষ্যে নাযিল হওয়া অংশ ১৯:৭৭ থেকে 'সে আমার কাছে আসবে একা' (১৯:৮০) পর্যন্ত, বুখারীর একটি ভাষ্যেও তাই। তাবারীও মাসরূকের সূত্রে ঘটনাটি এনেছেন। তাই এ আয়াত বিচ্ছিন্ন কোনো পাল্টা কথা নয়। একজন মানুষের ঠাট্টার জবাবে আসা চার আয়াতের উত্তরের এটি দ্বিতীয় ধাপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Behind the Veil",
          "bn": "পর্দার ওপারে উঁকি"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the first question this way: did the man who said this know the knowledge of the unseen, and so know that he will have wealth and children in the Hereafter, by looking into what is hidden from him? Al-Baghawi relays two sharper readings. Ibn Abbas: did he look into al-Lawh al-Mahfuz, the Preserved Tablet? Mujahid: did he know the unseen, so that he knows whether he is in Paradise or not? The first places the hidden thing in the written decree; the second places it in the man's own end, the very thing he spoke about so confidently.",
            "bn": "প্রথম প্রশ্নটিকে তাবারী এভাবে খুলে বলেন: যে এ কথা বলেছে, সে কি অদৃশ্যের জ্ঞান জেনে ফেলেছে? তার কাছে যা গোপন, তাতে উঁকি দিয়ে কি সে জেনে নিয়েছে যে আখিরাতে তার ধন-সম্পদ আর সন্তান থাকবে? বাগাভী আরও তীক্ষ্ণ দুটি ব্যাখ্যা আনেন। ইবন আব্বাস বলেন: সে কি লাওহে মাহফুযে উঁকি দিয়েছে? মুজাহিদ বলেন: সে কি অদৃশ্যের জ্ঞান পেয়ে গেছে, যাতে জানতে পারে সে জান্নাতে যাবে কি না? প্রথম ব্যাখ্যায় গোপন বিষয়টি লেখা তাকদীরে। দ্বিতীয়টিতে তা লোকটির নিজের পরিণতি, ঠিক যে বিষয়ে সে এত জোর দিয়ে কথা বলছিল।"
          },
          {
            "en": "As-Sa'di draws the boundary that makes the first question unanswerable. Has his knowledge encompassed the unseen, he asks, so that he knows what will be, and that among what will be is his being given wealth and children on the Day of Resurrection? Then he states the rule beneath it: knowledge of the hidden things of the future belongs to Allah alone, and no one knows any of it except a messenger to whom Allah discloses it. The man in this verse claimed no such message. He had just demanded that another man renounce the Messenger, so the first door was shut before he reached it.",
            "bn": "সা'দী সেই সীমারেখা টেনে দেন, যার কারণে প্রথম প্রশ্নের কোনো উত্তর হয় না। তিনি জিজ্ঞেস করেন, তার জ্ঞান কি অদৃশ্যকে ঘিরে ফেলেছে, যাতে সে জানে ভবিষ্যতে কী ঘটবে, আর সেসবের মধ্যে এটাও যে কিয়ামতের দিন তাকে ধন-সম্পদ ও সন্তান দেওয়া হবে? এরপর তিনি মূল নিয়মটি বলেন: ভবিষ্যতের গোপন বিষয়ের জ্ঞান একমাত্র আল্লাহর। তিনি যে রাসূলকে জানান, তিনি ছাড়া কেউ এর কিছুই জানে না। এ আয়াতের লোকটি এমন কোনো বার্তা পাওয়ার দাবি করেনি। উল্টো সে কিছুক্ষণ আগে আরেকজনকে রাসূলকে অস্বীকার করতে বলেছিল। তাই প্রথম দরজাটা তার কাছে পৌঁছানোর আগেই বন্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hamza That Asks",
          "bn": "প্রশ্নবোধক হামযা"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops on the first letter. The alif of a-ttala'a is the alif of a question, he says, because am, or, comes after it, and its meaning is reproach. Its root form was a-ittala'a, and the second alif dropped because it was only a connecting alif. Why, then, no lengthened vowel, as in a-Allahu khayrun or a-l-dhakarayni? There, he explains, the madda was needed to keep a question from being read as a statement. Here it is not: the question alif takes a fatha, while the plain verb would open with a kasra, so the vowel alone tells them apart.",
            "bn": "কুরতুবী থামেন প্রথম অক্ষরটিতে। তিনি বলেন, আত্তালাআ শব্দের আলিফটি প্রশ্নের আলিফ, কারণ এর পরে আম, অর্থাৎ 'নাকি', এসেছে। আর এর অর্থ তিরস্কার। মূলে শব্দটি ছিল আ-ইত্তালাআ। দ্বিতীয় আলিফটি শুধু সংযোগের আলিফ ছিল বলে বাদ পড়ে গেছে। তাহলে আ-আল্লাহু খাইরুন বা আ-য্যাকারাইনি শব্দে যেমন লম্বা টান আছে, এখানে তেমন নেই কেন? তাঁর ব্যাখ্যা: ওসব জায়গায় প্রশ্নকে বিবৃতি থেকে আলাদা রাখতে মাদ্দ দরকার ছিল। এখানে দরকার নেই। প্রশ্নের আলিফে যবর, আর সাধারণ ক্রিয়াটি শুরু হতো যের দিয়ে। শুধু এই স্বরচিহ্নই দুটিকে আলাদা করে দেয়।"
          },
          {
            "en": "The detail matters for the reader as much as for the grammarian. Opened with a kasra, ittala'a al-ghayb would be a report: he looked into the unseen. Opened with the fatha it carries, it becomes a challenge that already expects its answer, and as-Sa'di spells that answer out: nothing of the sort happened, so it is known that he is a fabricator, saying what he has no knowledge of. One short vowel separates a claim the verse would be making on the man's behalf from the question it actually puts to him.",
            "bn": "খুঁটিনাটিটা ব্যাকরণবিদের মতো সাধারণ পাঠকের জন্যও গুরুত্বপূর্ণ। যের দিয়ে শুরু হলে ইত্তালাআল গাইব হতো একটি সংবাদ: সে অদৃশ্যে উঁকি দিয়েছে। অথচ যবর দিয়ে শুরু হওয়ায় এটি এমন এক চ্যালেঞ্জ, যার উত্তর আগেই ঠিক হয়ে আছে। সা'দী সেই উত্তর খুলে বলেন: এর কিছুই ঘটেনি। তাতেই জানা গেল, সে বানিয়ে কথা বলছে, এমন কথা বলছে যার কোনো জ্ঞান তার নেই। একটি ছোট্ট স্বরচিহ্নের তফাত। একদিকে লোকটির পক্ষে আয়াতের নিজের মুখে দাবি, অন্যদিকে তার সামনে রাখা প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Would Count as a Pledge",
          "bn": "অঙ্গীকার বলে গণ্য হতো কী"
        },
        "p": [
          {
            "en": "The second question searches deeper, because it names something that really exists. At-Tabari reads it: or did he believe in Allah, act on what He commanded and refrain from what He forbade, so that he would have by that a covenant with Allah to give him the wealth and children he speaks of? He supports it with Qatada: by a righteous deed he sent ahead. Al-Baghawi relays Qatada in the same words. On this reading the covenant is not a document produced on demand but a life lived: faith and obedience, which Allah has undertaken to reward.",
            "bn": "দ্বিতীয় প্রশ্নটি আরও গভীরে যায়, কারণ এতে এমন জিনিসের নাম আছে যা সত্যিই আছে। তাবারী এর ব্যাখ্যা দেন এভাবে: নাকি সে আল্লাহর ওপর ঈমান এনেছে, তাঁর আদেশ পালন করেছে আর তাঁর নিষেধ থেকে বিরত থেকেছে, যার ফলে আল্লাহর কাছে তার এমন অঙ্গীকার জমা আছে যে তিনি তাকে তার বলা সম্পদ আর সন্তান দেবেন? এর সমর্থনে তিনি কাতাদার কথা আনেন: আগে পাঠানো কোনো নেক আমলের মাধ্যমে। বাগাভীও কাতাদার একই কথা উদ্ধৃত করেন। এ ব্যাখ্যায় অঙ্গীকার চাইলেই বের করে দেখানোর মতো কোনো দলিল নয়, বরং যাপিত জীবন: ঈমান আর আনুগত্য, যার প্রতিদান দেওয়ার দায়িত্ব আল্লাহ নিজে নিয়েছেন।"
          },
          {
            "en": "Ibn Kathir gathers the readings that put the covenant into a sentence. Through ad-Dahhak, Ibn Abbas: la ilaha illa Allah, by which one then hopes. Muhammad ibn Ka'b al-Qurazi: the testimony that there is no god but Allah, after which he recited the verse. Al-Baghawi likewise glosses it as having said la ilaha illa Allah. Al-Kalbi, in al-Baghawi, reads it as a promise made to him that he would enter Paradise. Ma'arif al-Qur'an keeps to the man's own terms: has he obtained a promise from Allah for his wealth and children? And al-Bukhari's narration, as seen, glosses it as a firm pledge.",
            "bn": "অঙ্গীকারকে যে ব্যাখ্যাগুলো একটি বাক্যে বেঁধে দেয়, ইবন কাসীর সেগুলো একত্র করেন। দাহহাকের সূত্রে ইবন আব্বাস বলেন: লা ইলাহা ইল্লাল্লাহ, যার ভরসায় মানুষ আশা রাখে। মুহাম্মাদ ইবন কা'ব কুরাযী বলেন: এ সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই। এরপর তিনি আয়াতটি তিলাওয়াত করেন। বাগাভীও এর ব্যাখ্যা দেন লা ইলাহা ইল্লাল্লাহ বলা দিয়ে। বাগাভীতেই কালবী একে পড়েন এমন এক প্রতিশ্রুতি হিসেবে যে তাকে জান্নাতে প্রবেশ করানো হবে। মাআরিফুল কুরআন লোকটির নিজের দাবির ভাষাতেই থাকে: সে কি তার সম্পদ আর সন্তানের জন্য আল্লাহর কাছ থেকে কোনো প্রতিশ্রুতি আদায় করেছে? আর আগেই দেখা গেছে, বুখারীর বর্ণনায় এর অর্থ পাকা প্রতিশ্রুতি।"
          },
          {
            "en": "These readings differ in emphasis rather than collide. Some name the word spoken, some the deed sent ahead, at-Tabari both together, others the promise received. The same word returns nine verses on, where intercession is owned only by whoever has taken a covenant with the Most Merciful (19:87), and the article there treats the covenant at length. Here its role is narrower: it is the only lawful ground on which anyone could say with confidence what he will be given hereafter. The man had denied the signs and demanded that another renounce the testimony. He had neither door open to him.",
            "bn": "এই ব্যাখ্যাগুলো পরস্পরবিরোধী নয়, শুধু জোর পড়েছে ভিন্ন জায়গায়। কেউ বলেন মুখে উচ্চারিত কালিমার কথা, কেউ আগে পাঠানো আমলের কথা। তাবারী দুটোকে একসঙ্গে ধরেন, অন্যরা বলেন পাওয়া প্রতিশ্রুতির কথা। নয়টি আয়াত পরে শব্দটি আবার আসে। সেখানে বলা হয়েছে, দয়াময়ের কাছ থেকে যে অঙ্গীকার নিয়েছে সে ছাড়া কারও সুপারিশের ক্ষমতা থাকবে না (১৯:৮৭), আর সে আয়াতের প্রবন্ধে অঙ্গীকার নিয়ে বিস্তারিত আলোচনা আছে। এখানে এর ভূমিকা সীমিত। আখিরাতে কী পাবে, তা জোর দিয়ে বলার একমাত্র বৈধ ভিত্তি এটাই। লোকটি নিদর্শন অস্বীকার করেছিল, অন্যকেও সাক্ষ্য ছাড়তে চাপ দিয়েছিল। তার সামনে কোনো দরজাই খোলা ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Left With No Third Ground",
          "bn": "তৃতীয় কোনো ভিত নেই"
        },
        "p": [
          {
            "en": "As-Sa'di sees in the verse's either-or a complete argument. This division and alternation, he says, is the utmost there can be in binding an opponent and establishing the proof. Whoever claims that some good awaits him with Allah in the Hereafter cannot escape two possibilities. Either his word comes from knowledge of the future unseen, and that belongs to Allah alone. Or he has taken a covenant with Allah by faith in Him and by following His messengers, whose followers Allah has pledged are the people of the Hereafter, the saved and the successful.",
            "bn": "আয়াতের এই 'হয় এটা, নয় ওটা' রূপের মধ্যে সা'দী একটি পূর্ণাঙ্গ যুক্তি দেখতে পান। তিনি বলেন, প্রতিপক্ষকে আটকে ফেলা আর প্রমাণ প্রতিষ্ঠা করার ক্ষেত্রে এই ভাগ করে দুই বিকল্প সামনে রাখার চেয়ে জোরালো আর কিছু হয় না। আখিরাতে আল্লাহর কাছে তার জন্য কল্যাণ আছে, যে এমন দাবি করে, তার সামনে দুটি পথ ছাড়া তৃতীয় কিছু নেই। হয় তার কথা এসেছে ভবিষ্যতের অদৃশ্য জ্ঞান থেকে, আর সে জ্ঞান একমাত্র আল্লাহর। নয়তো সে আল্লাহর ওপর ঈমান এনে আর তাঁর রাসূলদের অনুসরণ করে আল্লাহর কাছে অঙ্গীকার নিয়েছে। সেই অনুসারীদের ব্যাপারেই আল্লাহ কথা দিয়েছেন যে তারাই আখিরাতের অধিকারী, তারাই মুক্তিপ্রাপ্ত ও সফল।"
          },
          {
            "en": "When both are absent, as-Sa'di concludes, the falseness of the claim is known by that alone. Notice what the argument does not need. It does not stop to prove that the resurrection is real, though the man had scoffed at it and the verses that follow do warn him of it. It asks only for the claimant's grounds. Two questions, and the boast is left standing on nothing. The same test reaches any confident word about the next life, whoever speaks it.",
            "bn": "সা'দীর উপসংহার: এ দুটির কোনোটি না থাকলে শুধু এ থেকেই দাবিটির অসারতা প্রমাণ হয়ে যায়। লক্ষ করুন, যুক্তিটির কী প্রয়োজন পড়েনি। পুনরুত্থান যে সত্য, তা প্রমাণ করতে এটি থামেনি, যদিও লোকটি একে নিয়ে ঠাট্টা করেছিল আর পরের আয়াতগুলো তাকে সে বিষয়ে সতর্কও করে। যুক্তিটি শুধু দাবিদারের ভিত্তি জানতে চায়। দুটি প্রশ্নেই দম্ভটা শূন্যের ওপর দাঁড়িয়ে থাকে। পরকাল নিয়ে যে-ই জোর দিয়ে কিছু বলুক, এই পরীক্ষা তার কথাতেও খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Asked for More",
          "bn": "সে চেয়েছিল আরও বেশি"
        },
        "p": [
          {
            "en": "The questions are followed at once by kalla, which Ibn Kathir calls a particle that opposes what came before it and lends weight to what follows. We will record what he says and extend for him the punishment (19:79); We will inherit from him what he speaks of, and he will come to Us alone (19:80). Ibn Kathir reads the inheritance as the wealth and children: Allah takes them from him, against his claim that he would be given more in the Hereafter than he had in this life. The man asked for more and arrives with nothing.",
            "bn": "প্রশ্ন দুটির পরপরই আসে কাল্লা। ইবন কাসীরের ভাষায়, এই অব্যয়টি আগের কথাকে নাকচ করে আর পরের কথাকে জোরালো করে। আমি লিখে রাখব সে যা বলে, আর তার জন্য শাস্তি বাড়িয়েই চলব (১৯:৭৯)। সে যা নিয়ে কথা বলে, তার উত্তরাধিকারী হব আমি, আর সে আমার কাছে আসবে একা (১৯:৮০)। ইবন কাসীর এই উত্তরাধিকারকে পড়েন ধন-সম্পদ আর সন্তান হিসেবে। আল্লাহ এগুলো তার কাছ থেকে নিয়ে নেবেন। অথচ তার দাবি ছিল, দুনিয়ায় যা ছিল আখিরাতে তার চেয়েও বেশি পাবে। আরও বেশি চেয়েছিল যে, সে পৌঁছায় একেবারে খালি হাতে।"
          },
          {
            "en": "This needs stating plainly. The verse answers one man's claim, made in Makkah to a companion whose earned price he withheld, and it describes what the text describes: his boast, its emptiness and the answer that came down to it. It licenses nothing against any living person, any community or any descendant of his, and it gives no one the right to declare of another that he is bound for loss. The verdict in these verses is Allah's, spoken about one claim. Our share in them is to test our own claims against the same two questions.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একজন মানুষের দাবির জবাব। মক্কায় সে এক সাহাবির ন্যায্য পাওনা আটকে রেখে এ দাবি করেছিল। আয়াত ঠিক ততটুকুই বর্ণনা করে, যতটুকু এর পাঠে আছে: তার দম্ভ, সে দম্ভের অন্তঃসারশূন্যতা, আর তার জবাবে নাযিল হওয়া উত্তর। জীবিত কোনো মানুষ, কোনো সম্প্রদায় বা তার কোনো বংশধরের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্য কাউকে ধ্বংসের পথের যাত্রী বলে ঘোষণা দেওয়ার অধিকারও কাউকে দেয় না। এই আয়াতগুলোর রায় আল্লাহর, একটি নির্দিষ্ট দাবির ব্যাপারে। আমাদের ভাগে আছে নিজেদের দাবিগুলোকে এই একই দুই প্রশ্নে যাচাই করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing My Own Assurances",
          "bn": "নিজের আশ্বাস মেপে দেখা"
        },
        "p": [
          {
            "en": "The man's mistake has a familiar shape. He assumed that the abundance he had here would follow him there, as if the next life merely continued this. Four verses earlier, 19:75 had warned against reading respite as approval; this verse adds the question that exposes the assumption: how do you know? I rarely say anything as crude as he did. But I may carry an unexamined certainty that my standing with Allah is secure, resting on my family, my comforts, my habits, or simply on the fact that nothing has gone wrong yet.",
            "bn": "লোকটির ভুলের চেহারা আমাদের চেনা। সে ধরে নিয়েছিল, এখানে যে প্রাচুর্য আছে, তা ওখানেও তার সঙ্গে যাবে, যেন পরকাল এই জীবনেরই আরেক অধ্যায়। চারটি আয়াত আগে ১৯:৭৫ সতর্ক করেছিল, ঢিল দেওয়াকে সন্তুষ্টি ভেবে বসা যাবে না। এ আয়াত যোগ করে সেই প্রশ্ন, যা ধারণাটির মুখোশ খুলে দেয়: তুমি জানলে কীভাবে? তার মতো এত স্থূল কথা আমি কমই বলি। তবু মনের ভেতরে হয়তো যাচাই না করা এক নিশ্চয়তা বয়ে বেড়াই যে আল্লাহর কাছে আমার অবস্থান নিরাপদ। সে নিশ্চয়তার ভর আমার পরিবার, আমার আরাম, আমার অভ্যাস, কিংবা শুধু এই যে এখনো খারাপ কিছু ঘটেনি।"
          },
          {
            "en": "The verse does not leave the believer without ground to stand on. It names the one ground there is: a covenant with the Most Merciful, which the readings gathered here spell out as the testimony of His oneness, faith joined to obedience, and righteous deeds sent ahead. Khabbab (RA) would not trade that testimony even to recover what he was owed. My hope is only as firm as the covenant I am keeping today, in what I say and in what I do, and the question of this verse is one I can put to myself before it is put to me.",
            "bn": "মু'মিনকে আয়াতটি ভিত্তিহীন অবস্থায় ফেলে রাখে না। যে একটিমাত্র ভিত্তি আছে, তার নাম বলে দেয়: দয়াময়ের সঙ্গে অঙ্গীকার। এখানে জড়ো করা ব্যাখ্যাগুলো একে খুলে বলে তাঁর একত্বের সাক্ষ্য হিসেবে, আনুগত্যের সঙ্গে যুক্ত ঈমান হিসেবে, আর আগে পাঠানো নেক আমল হিসেবে। খাব্বাব (রাঃ) নিজের পাওনা আদায়ের জন্যও সেই সাক্ষ্য ছাড়তে রাজি হননি। আজ আমি যে অঙ্গীকার রক্ষা করে চলছি, কথায় আর কাজে, আমার আশা ঠিক ততটুকুই মজবুত। এ আয়াতের প্রশ্নটা আমাকে করা হওয়ার আগে আমি নিজেই নিজেকে করতে পারি।"
          }
        ]
      }
    ]
  },
  "19:80": {
    "sections": [
      {
        "h": {
          "en": "The Reply Reaches Its End",
          "bn": "জবাবের শেষ ধাপ"
        },
        "p": [
          {
            "en": "Wa narithuhu ma yaqulu wa ya'tina farda: and We will inherit from him what he speaks of, and he will come to Us alone. Five Arabic words close a reply that began at 19:77, where a man who disbelieved in Allah's verses said he would surely be given wealth and children. 19:78 put two questions to him. 19:79 answered with kalla, no, and promised that his words would be recorded and his punishment extended. This verse takes the substance of his claim and turns it the other way.",
            "bn": "ওয়া নারিসুহু মা ইয়াকূলু ওয়া ইয়া'তীনা ফারদা: সে যা নিয়ে কথা বলে, আমি তার উত্তরাধিকারী হব, আর সে আমার কাছে আসবে একা। আরবিতে মাত্র পাঁচ শব্দ, অথচ এগুলো দিয়েই শেষ হচ্ছে সেই জবাব, যার শুরু ১৯:৭৭ আয়াতে। সেখানে আল্লাহর আয়াত অস্বীকারকারী এক লোক বলেছিল, তাকে অবশ্যই সম্পদ আর সন্তান দেওয়া হবে। ১৯:৭৮ আয়াত তাকে দুটি প্রশ্ন করেছে। ১৯:৭৯ আয়াত কাল্লা, অর্থাৎ কক্ষনো না, বলে জানিয়েছে, তার কথা লিখে রাখা হবে আর তার শাস্তি বাড়ানো হবে। এ আয়াত তার দাবির মূল বিষয়টাকেই ধরে উল্টো দিকে ঘুরিয়ে দেয়।"
          },
          {
            "en": "The occasion is told at 19:78: Khabbab's report, in al-Bukhari, of a sword made for al-'As ibn Wa'il and never paid for. Ibn Kathir, in the abridged English, gives Imam Ahmad's wording of it, with the revelation running as far as the words he shall come to Us alone, and says the two Sahihs record it too. It is not retold here. What concerns this article is the verb chosen for the reply. The verse does not say We will take; it says We will inherit, narithu, and the commentators work to say what is inherited.",
            "bn": "আয়াত নাযিলের প্রেক্ষাপট বলা হয়েছে ১৯:৭৮ আয়াতের আলোচনায়: বুখারীতে খাব্বাব (রাঃ)-এর বর্ণনা, আস ইবন ওয়াইলের জন্য একটি তলোয়ার বানানো হয়েছিল, যার দাম সে কখনো দেয়নি। ইবন কাসীর, সংক্ষিপ্ত ইংরেজি সংস্করণে, ইমাম আহমাদের শব্দে বর্ণনাটি এনে দেখান যে নাযিল হওয়া অংশ গিয়ে থেমেছে 'সে আমার কাছে আসবে একা' কথাটিতে, আর বলেন দুই সহীহ গ্রন্থেও এটি আছে। ঘটনাটা এখানে আবার বলা হবে না। এ লেখার বিষয় জবাবে বেছে নেওয়া ক্রিয়াটি। আয়াত বলেনি 'আমি নিয়ে নেব', বলেছে 'আমি উত্তরাধিকারী হব', নারিসু। কী উত্তরাধিকারে যায়, তাফসীরকারেরা সেটাই খুলে বলতে চেষ্টা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Glossed as Stripping Away",
          "bn": "ছিনিয়ে নেওয়া অর্থে ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the verse in Allah's voice: We strip this man, who said I will be given wealth and children in the Hereafter, of his wealth and his children; his wealth and his children become Ours and not his; and he comes to Us on the Day of Resurrection alone, with no wealth and no child. He adds that the people of interpretation said the same, and lists them. The verb in his gloss is naslubu, we strip, and its result is a transfer: yasiru lana, it becomes Ours.",
            "bn": "তাবারী আয়াতটিকে আল্লাহর জবানিতেই খুলে বলেন: যে লোক বলেছিল 'আখিরাতে আমাকে সম্পদ আর সন্তান দেওয়া হবে', আমি তার কাছ থেকে তার সম্পদ আর সন্তান ছিনিয়ে নেব। তার সম্পদ আর সন্তান তার থাকবে না, আমার হয়ে যাবে। আর কিয়ামতের দিন সে আমার কাছে আসবে একা, সঙ্গে না থাকবে সম্পদ, না সন্তান। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনটাই বলেছেন, তারপর তাঁদের বর্ণনাগুলো সাজিয়ে দেন। তাঁর ব্যাখ্যায় মূল ক্রিয়া নাসলুবু, আমরা ছিনিয়ে নিই। আর তার ফল হাতবদল: ইয়াসীরু লানা, তা আমাদের হয়ে যায়।"
          },
          {
            "en": "Ibn Kathir uses the same verb. Of wealth and children, he writes, We strip him of it, the reverse of what he said. He claimed he would be given wealth and children in the Hereafter on top of what he had in this world; instead, in the Hereafter he is stripped of what he did have. Al-Qurtubi's first gloss is close, with one phrase added: We strip him of what We gave him in this world, of wealth and children. Before it was anything he could lose, it was something he had been given.",
            "bn": "ইবন কাসীরও একই ক্রিয়া ব্যবহার করেন। তিনি লেখেন, সম্পদ আর সন্তান, আমি তার কাছ থেকে সেগুলো ছিনিয়ে নেব, যা সে বলেছিল ঠিক তার উল্টো। তার দাবি ছিল, দুনিয়াতে যা আছে তার ওপর আখিরাতে আরও সম্পদ ও সন্তান পাবে। বাস্তবে আখিরাতে দুনিয়ার সেই সম্পদটুকুও তার কাছ থেকে নিয়ে নেওয়া হবে। কুরতুবীর প্রথম ব্যাখ্যা প্রায় একই, শুধু একটি কথা বেশি: দুনিয়াতে আমি তাকে সম্পদ ও সন্তানের যা দিয়েছিলাম, তা ছিনিয়ে নেব। হারানোর আগে জিনিসগুলো ছিল তাকে দেওয়া দান।"
          },
          {
            "en": "Al-Muyassar puts it in one line: We inherit his wealth and his child, and he comes to Us on the Day of Resurrection alone, with no wealth and no child. As-Sa'di reads the verb in the same way, and then has the man pass out of this world alone. Ma'arif al-Qur'an draws out the irony: it is foolish of him to talk of keeping his wealth and children in the Hereafter, since he must leave behind even what he has in this world, and all of it will revert to Allah.",
            "bn": "মুয়াসসার একটি বাক্যেই বলে দেয়: আমি তার সম্পদ আর সন্তানের উত্তরাধিকারী হব, আর কিয়ামতের দিন সে আমার কাছে আসবে একা, সঙ্গে সম্পদও থাকবে না, সন্তানও না। সা'দীও ক্রিয়াটি এভাবেই বোঝেন, তারপর বলেন, লোকটি দুনিয়া ছেড়ে যাবে একা। মাআরিফুল কুরআন এর ভেতরের বিদ্রূপটা স্পষ্ট করে দেয়। আখিরাতে সম্পদ আর সন্তান ধরে রাখার কথা বলা তার বোকামি, কারণ দুনিয়াতে যা তার হাতে আছে তাও তাকে রেখে যেতে হবে। আর এর সবই ফিরে যাবে আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Inherited Once He Is Gone",
          "bn": "সে চলে গেলে যা হাতবদল হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi then sets a second reading beside his own, from Ibn 'Abbas and others: We inherit the wealth and the child after We have destroyed him. Here the inheritance happens as inheritance ordinarily does, at a death; what the man held passes on when he passes. Al-Baghawi frames it the same way: what he has of wealth and children, by Our destroying him and voiding his ownership. In this reading the inheriting comes at his death. His ownership simply ends, and what he spoke of goes on without him.",
            "bn": "কুরতুবী এরপর নিজের ব্যাখ্যার পাশে আরেকটি ব্যাখ্যা রাখেন, ইবন আব্বাস (রাঃ) ও অন্যদের সূত্রে: তাকে ধ্বংস করার পর আমি তার সম্পদ আর সন্তানের উত্তরাধিকারী হব। এখানে উত্তরাধিকার ঘটে সাধারণ উত্তরাধিকারের মতোই, মৃত্যুর সময়। মানুষটা চলে গেলে তার হাতের জিনিসও হাতবদল হয়। বাগাভীও একই ভঙ্গিতে বলেন: তার কাছে যে সম্পদ ও সন্তান আছে, তাকে ধ্বংস করে আর তার মালিকানা বাতিল করে আমি সেগুলোর উত্তরাধিকারী হব। এ ব্যাখ্যায় উত্তরাধিকার ঘটে তার মৃত্যুতেই। তার মালিকানা স্রেফ ফুরিয়ে যায়, আর যা নিয়ে সে গর্ব করত, তা থেকে যায় তাকে ছাড়াই।"
          },
          {
            "en": "Two reports under Ibn 'Abbas's name should be kept apart. At-Tabari and Ibn Kathir both carry one, through 'Ali ibn Abi Talha, that gives only the word narithuhu, We inherit from him, with nothing after it. A gloss that repeats the verse settles nothing, and nothing is built on it here. The fuller line, after We have destroyed him, is the one al-Qurtubi relays from Ibn 'Abbas and others, and he gives no chain for it. It is reported here as al-Qurtubi gives it, and no further.",
            "bn": "ইবন আব্বাস (রাঃ)-এর নামে আসা দুটি বর্ণনা আলাদা রাখা দরকার। তাবারী আর ইবন কাসীর দুজনেই আলী ইবন আবী তালহার সূত্রে একটি বর্ণনা আনেন, যাতে আছে শুধু নারিসুহু শব্দটি, অর্থাৎ আমি তার উত্তরাধিকারী হব, এর পরে আর কিছু নেই। আয়াতের শব্দই যে ব্যাখ্যায় ফিরে আসে, তা কিছুই মীমাংসা করে না, তাই এখানে তার ওপর কিছু দাঁড় করানো হয়নি। পূর্ণতর কথাটি, অর্থাৎ ধ্বংস করার পর, কুরতুবী আনেন ইবন আব্বাস (রাঃ) ও অন্যদের নামে, কোনো সনদ ছাড়া। এখানে কথাটি ঠিক ততটুকুই বলা হলো, যতটুকু কুরতুবী বলেছেন।"
          },
          {
            "en": "The verb is not new to the surah. At 19:40 Allah says: Indeed, it is We who will inherit the earth and whoever is on it, and to Us they will be returned. The same verb, in the same first person plural, there takes in the whole earth and everyone on it. Here it is narrowed to one man and the things he named. Whichever reading of the timing is taken, what he spoke of as his own sat all along inside what was always going to be inherited.",
            "bn": "এ সূরায় ক্রিয়াটি নতুন নয়। ১৯:৪০ আয়াতে আল্লাহ বলেছেন: পৃথিবী আর তার ওপর যারা আছে, সবার উত্তরাধিকারী তো আমিই, আর আমার কাছেই তাদের ফিরিয়ে আনা হবে। সেখানে একই ক্রিয়া, একই 'আমরা' রূপে, গোটা পৃথিবী আর তার সব বাসিন্দাকে ধরে নেয়। এখানে তা এসে ঠেকেছে একজন মানুষ আর তার মুখে বলা জিনিসগুলোতে। সময়ের ব্যাপারে যে ব্যাখ্যাই নেওয়া হোক, সে যাকে নিজের বলত, তা গোড়া থেকেই ছিল সেই বিশাল উত্তরাধিকারের ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Talk, or What It Named",
          "bn": "কথা, নাকি কথার বিষয়"
        },
        "p": [
          {
            "en": "The object of the verb is unexpected: not his wealth, but ma yaqulu, what he says. Mujahid, in two chains in at-Tabari and again in Ibn Kathir, answers directly: his wealth and his children, and that is what al-'As ibn Wa'il said. Qatada, through Ma'mar, gives ma 'indahu, what he has, and explains that this is his saying, I will surely be given wealth and children. Through another chain at-Tabari has Qatada gloss the whole verse briefly: no wealth for him and no child.",
            "bn": "ক্রিয়াটির কর্ম এখানে অপ্রত্যাশিত। বলা হয়নি তার সম্পদ, বলা হয়েছে মা ইয়াকূলু, সে যা বলে। তাবারীর দুটি সনদে আর ইবন কাসীরে মুজাহিদ সরাসরি উত্তর দেন: তার সম্পদ আর তার সন্তান, আর এ কথাই বলেছিল আস ইবন ওয়াইল। কাতাদা, মা'মারের সূত্রে, বলেন মা ইন্দাহু, তার কাছে যা আছে। তিনি ব্যাখ্যা করেন, এটাই তার সেই কথা: 'আমাকে অবশ্যই সম্পদ আর সন্তান দেওয়া হবে।' আরেক সনদে তাবারী কাতাদার মুখে গোটা আয়াতের ছোট্ট ব্যাখ্যা আনেন: তার না থাকবে সম্পদ, না সন্তান।"
          },
          {
            "en": "Qatada adds a note on wording: in the harf of Ibn Mas'ud the verse runs wa narithuhu ma 'indahu, and We inherit from him what he has. At-Tabari and Ibn Kathir both carry the note, and neither says more about it. It is reported as Ibn Mas'ud's harf, a wording recorded from his reading, and it is cited here only for the sense it gives, not as a recitation to follow. What it shows is how early readers took ma yaqulu: as the things he talked about, not the talk.",
            "bn": "কাতাদা শব্দ নিয়ে একটি তথ্যও যোগ করেন: ইবন মাসউদ (রাঃ)-এর হারফে আয়াতটি এভাবে আছে, ওয়া নারিসুহু মা ইন্দাহু, তার কাছে যা আছে আমি তার উত্তরাধিকারী হব। তাবারী আর ইবন কাসীর দুজনেই তথ্যটি এনেছেন, কেউই এ নিয়ে আর কিছু বলেননি। এটি ইবন মাসউদ (রাঃ)-এর হারফ হিসেবে বর্ণিত, অর্থাৎ তাঁর পাঠ থেকে লিপিবদ্ধ একটি শব্দরূপ। এখানে তা আনা হলো কেবল অর্থ বোঝার জন্য, তিলাওয়াতে অনুসরণের পাঠ হিসেবে নয়। এ থেকে বোঝা যায়, আগের যুগের পাঠকেরা মা ইয়াকূলু বলতে বুঝতেন তার মুখে বলা জিনিসগুলো, মুখের কথাটা নয়।"
          },
          {
            "en": "Al-Baghawi explains why the verse says what he says rather than naming the wealth. The man claimed he would have wealth and children in the Hereafter; Allah will not give them to him, and will give them to another. So, he writes, the inheriting goes back to what lies under the saying, not to the saying itself. The words are only a label, and what is inherited is what the label pointed at. A boast is answered not by refuting the sentence but by disposing of its contents.",
            "bn": "আয়াতে সম্পদের নাম না নিয়ে কেন 'সে যা বলে' বলা হলো, বাগাভী তার ব্যাখ্যা দেন। লোকটির দাবি ছিল, আখিরাতে তার সম্পদ আর সন্তান থাকবে। আল্লাহ সেগুলো তাকে দেবেন না, দেবেন অন্য কাউকে। তাই, বাগাভীর ভাষায়, উত্তরাধিকার গিয়ে পড়ে কথার আড়ালে থাকা জিনিসের ওপর, কথাটার ওপর নয়। শব্দগুলো কেবল একটা নাম, আর উত্তরাধিকারে যায় সেই নাম যা বোঝাত। গর্বের জবাব তাই বাক্যটা খণ্ডন করে নয়, বাক্যের ভেতরের জিনিসগুলোর ব্যবস্থা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Accounts, None Settled",
          "bn": "পাঁচ ব্যাখ্যা, মীমাংসা ছাড়াই"
        },
        "p": [
          {
            "en": "Set side by side, the commentators fetched for this verse give five accounts of the phrase. First, the wealth and children he had are stripped from him and become Allah's: at-Tabari, Mujahid, Ibn Kathir, al-Muyassar, as-Sa'di. Second, they are inherited after Allah destroys him: Ibn 'Abbas and others in al-Qurtubi, and al-Baghawi. Third, what he wished for in the Hereafter is withheld from him and given to others; al-Qurtubi records this under the words it is said, naming the others as Muslims, and al-Baghawi's reasoning about the saying runs the same way.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, পাশাপাশি রাখলে কথাটির পাঁচটি ব্যাখ্যা পাওয়া যায়। প্রথমটি: তার হাতে থাকা সম্পদ আর সন্তান ছিনিয়ে নেওয়া হবে, সেগুলো আল্লাহর হয়ে যাবে। এ মত তাবারী, মুজাহিদ, ইবন কাসীর, মুয়াসসার আর সা'দীর। দ্বিতীয়টি: আল্লাহ তাকে ধ্বংস করার পর সেগুলোর উত্তরাধিকারী হবেন। কুরতুবীতে এটি ইবন আব্বাস (রাঃ) ও অন্যদের মত, আর বাগাভীরও। তৃতীয়টি: আখিরাতে সে যা চেয়েছিল, তা তাকে না দিয়ে অন্যদের দেওয়া হবে। কুরতুবী এটি আনেন 'বলা হয়' বলে, আর অন্যরা বলতে মুসলিমদের বোঝান। বাগাভীর 'কথা'-সংক্রান্ত যুক্তিও একই দিকে যায়।"
          },
          {
            "en": "Fourth, al-Baghawi records, again under it is said, that the phrase means We preserve what he says until We requite him for it. The preceding verse also has ma yaqulu, with the verb We will record; al-Baghawi does not connect the two, and gives this view only second place. Fifth, Ibn Zayd, in at-Tabari and Ibn Kathir, widens the object: what he gathered of the world and what he did in it. On this reading not only his possessions but his works are taken in.",
            "bn": "চতুর্থটি: বাগাভী আবারও 'বলা হয়' বলে আনেন, কথাটির অর্থ হলো, সে যা বলে আমি তা সংরক্ষণ করব, যতক্ষণ না এর প্রতিফল তাকে দিই। আগের আয়াতেও মা ইয়াকূলু আছে, সেখানে ক্রিয়া 'আমি লিখে রাখব'। তবে বাগাভী দুটিকে জোড়া দেননি, আর এ মতকে রেখেছেন দ্বিতীয় স্থানে। পঞ্চমটি: তাবারী আর ইবন কাসীরে ইবন যায়দ কর্মের পরিধি বাড়িয়ে দেন: দুনিয়াতে সে যা জমিয়েছে আর সেখানে যা করেছে। এ ব্যাখ্যায় শুধু তার সম্পত্তি নয়, তার কাজকর্মও এর ভেতরে পড়ে।"
          },
          {
            "en": "These accounts are not ranked here. At-Tabari says the people of interpretation said as he did, and his chains bear that out for the first. Al-Qurtubi and al-Baghawi each give their own gloss before the others; al-Qurtubi marks the third with it is said, and al-Baghawi the fourth. Ibn Zayd's account widens rather than contradicts. The real difference lies between taking away what the man had and withholding what he hoped for, and the sources keep both, as this article does.",
            "bn": "এখানে ব্যাখ্যাগুলোর কোনো ক্রম ঠিক করে দেওয়া হচ্ছে না। তাবারী বলেন, তাফসীরের আলেমরা তাঁর মতোই বলেছেন, আর প্রথম ব্যাখ্যার বেলায় তাঁর সনদগুলো সে কথার সাক্ষ্য দেয়। কুরতুবী আর বাগাভী দুজনেই আগে নিজের ব্যাখ্যা দেন, তারপর অন্যগুলো। কুরতুবী তৃতীয়টির গায়ে লাগান 'বলা হয়', বাগাভী লাগান চতুর্থটির গায়ে। ইবন যায়দের ব্যাখ্যা অন্যগুলোর বিরোধী নয়, বরং পরিসর বাড়ায়। আসল পার্থক্য দুটি কথার মাঝে: লোকটির যা ছিল তা কেড়ে নেওয়া, নাকি সে যা আশা করেছিল তা না দেওয়া। তাফসীরগুলো দুটোই রেখেছে, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving Without an Escort",
          "bn": "সঙ্গীহীন হাজিরা"
        },
        "p": [
          {
            "en": "Wa ya'tina farda: and he will come to Us alone. At-Tabari has him alone, with no wealth with him and no child; Qatada and al-Muyassar say the same, and al-Baghawi places it on the Day of Resurrection, without wealth or child. Al-Qurtubi adds a third absence: munfaridan, by himself, with no wealth, no child and no clan to help him. As-Sa'di lists no wealth, no family, no supporters and no aides, and then names what he will meet: grievous torment and painful punishment, the requital of his like among the wrongdoers.",
            "bn": "ওয়া ইয়া'তীনা ফারদা: আর সে আমার কাছে আসবে একা। তাবারীর ব্যাখ্যায় সে একা, সঙ্গে না সম্পদ, না সন্তান। কাতাদা আর মুয়াসসারও একই কথা বলেন, আর বাগাভী একে কিয়ামতের দিনের সঙ্গে জুড়ে দেন: সম্পদও নেই, সন্তানও নেই। কুরতুবী তৃতীয় একটি শূন্যতা যোগ করেন: মুনফারিদান, নিঃসঙ্গ, না সম্পদ, না সন্তান, না এমন গোষ্ঠী যারা তাকে সাহায্য করবে। সা'দী তালিকা দেন: সম্পদ নেই, পরিবার নেই, সমর্থক নেই, সহযোগী নেই। তারপর বলেন কী তার সামনে আসবে: কঠিন আযাব আর যন্ত্রণাদায়ক শাস্তি, তার মতো জালিমদের যা প্রাপ্য।"
          },
          {
            "en": "Ibn Zayd's gloss, in at-Tabari and Ibn Kathir, is the most complete: alone from all of that, with not a little and not a lot following him. The word farda returns at 19:95, said there of everyone in the heavens and the earth, and is explored at that verse alongside 6:94 and 26:88 and 26:89. Here it is said of one man, and its edge is the contrast with what he expected. He expected to be given more than he had. He arrives with nothing he can call his.",
            "bn": "তাবারী আর ইবন কাসীরে ইবন যায়দের ব্যাখ্যাই সবচেয়ে পূর্ণ: এ সবকিছু থেকে বিচ্ছিন্ন, একা, অল্প বা বেশি কিছুই তার পিছু নেবে না। ফারদা শব্দটি আবার আসে ১৯:৯৫ আয়াতে, সেখানে আসমান ও যমীনের সবার সম্পর্কে। সে আয়াতের আলোচনায় শব্দটি দেখা হয়েছে ৬:৯৪, ২৬:৮৮ ও ২৬:৮৯ আয়াতের পাশে রেখে। এখানে কথাটা একজন মানুষকে নিয়ে, আর এর ধার আসে তার প্রত্যাশার সঙ্গে বৈপরীত্য থেকে। সে আশা করেছিল যা আছে তার চেয়েও বেশি পাবে। অথচ সে হাজির হয় এমন অবস্থায় যে নিজের বলার মতো কিছুই তার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Claim, One Answer",
          "bn": "একটি দাবি, একটি জবাব"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it beyond the occasion already given at 19:78, so no further narration is offered here. Mujahid names the man as al-'As ibn Wa'il, and the report from Khabbab names him too; the commentators fetched here name no one else under this verse and widen it to no group. What the verse says, it says about a claim one man made about the next life, and about the answer that the Qur'an gave to it.",
            "bn": "এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই, ১৯:৭৮ আয়াতে বলা প্রেক্ষাপটের বাইরে, এর সঙ্গে আর কোনো হাদীস যুক্ত করেনি। তাই এখানে আর কোনো বর্ণনা আনা হচ্ছে না। মুজাহিদ লোকটির নাম বলেছেন আস ইবন ওয়াইল, খাব্বাব (রাঃ)-এর বর্ণনাতেও তার নাম আছে। এখানে দেখা তাফসীরকারেরা এ আয়াতের অধীনে আর কারও নাম নেননি, কোনো দলের ওপরও কথাটা ছড়িয়ে দেননি। আয়াতটি যা বলে, তা বলে একজন মানুষের আখিরাত নিয়ে করা একটিমাত্র দাবি আর তার জবাবে কুরআনের কথা নিয়ে।"
          },
          {
            "en": "So this should be said plainly. The verse describes what the text describes: one man's boast about the Hereafter and Allah's reply to it. It licenses nothing against any living person or any community, nor against anyone descended from him, and it gives no one the right to say of another that his wealth will be stripped from him or that he will arrive alone into punishment. That verdict belongs to Allah, spoken about one claim. A reader's share in the verse is the question it puts to his own claims.",
            "bn": "কথাটা তাই সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা এর শব্দে আছে: আখিরাত নিয়ে এক ব্যক্তির অহংকারী দাবি আর তার জবাবে আল্লাহর কথা। এ আয়াত কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না, তার কোনো বংশধরের বিরুদ্ধেও নয়। কারও সম্পর্কে এ কথা বলার অধিকারও কাউকে দেয় না যে তার সম্পদ কেড়ে নেওয়া হবে বা সে একা শাস্তির দিকে যাবে। সেই রায় আল্লাহর, আর তা একটিমাত্র দাবি সম্পর্কে। পাঠকের ভাগে আছে কেবল সেই প্রশ্নটা, যা আয়াতটি তার নিজের দাবিগুলোর সামনে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Things I Speak of as Mine",
          "bn": "যাকে আমি আমার বলি"
        },
        "p": [
          {
            "en": "The phrase ma yaqulu turns the verse toward the reader. Most of what any of us owns, we also talk about: my house, my savings, my sons, my plans. The man in these verses went further and spoke for the next life as well. The answer did not deny that he had wealth and children; it said where they were going. And al-Qurtubi's phrasing, what We gave him in this world, says where they had come from. Between the giving and the inheriting lies the whole of a life.",
            "bn": "মা ইয়াকূলু কথাটি আয়াতটিকে পাঠকের দিকে ঘুরিয়ে দেয়। আমাদের যা কিছু আছে, তার বেশিরভাগ নিয়েই আমরা কথা বলি: আমার বাড়ি, আমার সঞ্চয়, আমার ছেলেরা, আমার পরিকল্পনা। এ আয়াতগুলোর লোকটি আরও এক ধাপ এগিয়ে আখিরাতের হয়েও কথা বলেছিল। জবাবে অস্বীকার করা হয়নি যে তার সম্পদ আর সন্তান ছিল। বলা হয়েছে, সেগুলো কোথায় যাচ্ছে। আর কুরতুবীর ভাষা, 'দুনিয়াতে আমি তাকে যা দিয়েছিলাম', বলে দেয় সেগুলো এসেছিল কোথা থেকে। দেওয়া আর উত্তরাধিকারে ফিরে যাওয়ার মাঝখানেই গোটা একটা জীবন।"
          },
          {
            "en": "The verse names no remedy, but the passage around it does. Four verses earlier, 19:76 says that the enduring good deeds are better with your Lord in reward and better in return. Read beside 19:80, the contrast is plain: some of what we hold is inherited from us, and some stays to be rewarded. The man of 19:77 spoke confidently about what he would be given. A reader who wants to come before Allah with something can start by speaking more humbly about what he has now.",
            "bn": "আয়াতটি কোনো প্রতিকারের নাম বলে না, তবে আশপাশের আয়াত বলে। চারটি আয়াত আগে, ১৯:৭৬ আয়াতে আছে, স্থায়ী নেক আমল তোমার রবের কাছে প্রতিদানে উত্তম, পরিণামেও উত্তম। ১৯:৮০ আয়াতের পাশে রেখে পড়লে বৈপরীত্যটা স্পষ্ট। আমাদের হাতের কিছু জিনিস উত্তরাধিকারে চলে যায়, আর কিছু থেকে যায় প্রতিদান পাওয়ার জন্য। ১৯:৭৭ আয়াতের লোকটি খুব আত্মবিশ্বাসের সঙ্গে বলেছিল তাকে কী দেওয়া হবে। যে পাঠক কিছু নিয়ে আল্লাহর সামনে হাজির হতে চায়, সে শুরু করতে পারে আজ নিজের হাতে যা আছে তা নিয়ে আরও বিনয়ের সঙ্গে কথা বলে।"
          }
        ]
      }
    ]
  },
  "19:82": {
    "sections": [
      {
        "h": {
          "en": "Honour Sought From Below",
          "bn": "ভুল জায়গায় খোঁজা সম্মান"
        },
        "p": [
          {
            "en": "The verses before this verse follow a single man. In 19:77 he rejects Allah's signs and still swears that he will be given wealth and children; 19:79 and 19:80 answer that his words are recorded and that he will come to Allah alone. Then 19:81 widens from that man to a whole practice: they took gods besides Allah, li-yakunu lahum 'izzan, so that these would be a source of honour for them.",
            "bn": "এর আগের আয়াতগুলো এক ব্যক্তির পিছু নেয়। ১৯:৭৭-এ সে আল্লাহর নিদর্শন অস্বীকার করে, তবু কসম খেয়ে বলে, তাকে সম্পদ আর সন্তান দেওয়া হবেই। ১৯:৭৯ ও ১৯:৮০ তার জবাব দেয়: তার কথা লিখে রাখা হচ্ছে, আর সে আল্লাহর কাছে আসবে একা। এরপর ১৯:৮১ সেই মানুষটি থেকে সরে পুরো এক রীতির দিকে তাকায়: তারা আল্লাহকে বাদ দিয়ে উপাস্য ধরেছে, লিইয়াকূনূ লাহুম ইযযা, যাতে সেগুলো তাদের জন্য সম্মানের উৎস হয়।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, spells out what they expected: they thought these gods would give them power and make them victorious. Al-Muyassar on 19:81 says it in two clauses: so that the gods would help them, and so that they would gain strength and standing through them. Then comes 19:82, six Arabic words: kalla, sa-yakfuruna bi-'ibadatihim wa-yakununa 'alayhim diddan. The verse does not argue about what the gods are. It says what they will do on the Day, and what they do is the reverse of what was hoped.",
            "bn": "তারা কী আশা করেছিল, ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তা খুলে বলে: তাদের ধারণা ছিল, এই উপাস্যরা তাদের শক্তি দেবে, বিজয়ী করবে। মুয়াসসার ১৯:৮১-এর ব্যাখ্যায় কথাটা বলে দুই টুকরায়: যাতে উপাস্যরা তাদের সাহায্য করে, আর যাতে তারা এদের মাধ্যমে শক্তি ও মর্যাদা পায়। এরপর আসে ১৯:৮২, আরবি ছয়টি শব্দ: কাল্লা, সাইয়াকফুরূনা বিইবাদাতিহিম ওয়া ইয়াকূনূনা আলাইহিম দিদ্দা। উপাস্যরা আসলে কী, আয়াতটি সে তর্কে যায় না। সেদিন তারা কী করবে, শুধু সেটাই বলে। আর তারা যা করবে, তা আশার ঠিক উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "A No That Also Affirms",
          "bn": "যে না-এর ভেতরে হ্যাঁ"
        },
        "p": [
          {
            "en": "Kalla opens the verse. Ibn Kathir, al-Baghawi and al-Muyassar read it as a refusal of what came before: the matter is not as they claimed, and, Ibn Kathir adds, it will not turn out as they hoped. Al-Muyassar names what is refused: the gods will not be an honour for them. Al-Qurtubi gives the same first sense, not as they supposed and imagined, and then a second: kalla may mean haqqan, truly, so that the verse runs, truly, they will deny their worship.",
            "bn": "আয়াতের শুরু কাল্লা দিয়ে। ইবন কাসীর, বাগাভী আর মুয়াসসার একে আগের কথার প্রত্যাখ্যান হিসেবে পড়েন: তারা যা দাবি করেছে, ব্যাপারটা তেমন নয়। ইবন কাসীর যোগ করেন, তারা যা আশা করেছে, তাও ঘটবে না। কী প্রত্যাখ্যাত হচ্ছে, মুয়াসসার তা নাম ধরে বলে: উপাস্যরা তাদের জন্য সম্মান হবে না। কুরতুবীও প্রথমে এই অর্থ দেন, তারা যেমন ধারণা ও কল্পনা করেছিল তেমন নয়। তারপর দ্বিতীয় অর্থ আনেন: কাল্লা হাক্কান অর্থেও হতে পারে, মানে সত্যিই। তখন আয়াতের অর্থ দাঁড়ায়, সত্যিই তারা তাদের ইবাদত অস্বীকার করবে।"
          },
          {
            "en": "He relays al-Mahdawi on the particle: kalla is deterrence, rebuke, a warning and a rejection of the speech before it, and it can also come to make firm what follows and call attention to it, as in kalla inna al-insana la-yatgha (96:6). On the first sense the reciter may pause on it; on the second he does not. Where both senses fit, a reciter may pause on it and also begin from it. Al-Qurtubi then counts four meanings: affirming, negating, alerting, and a link to an oath.",
            "bn": "এই অব্যয় নিয়ে তিনি মাহদাভীর কথা উদ্ধৃত করেন। কাল্লা মানে থামিয়ে দেওয়া, ধমক, সতর্ক করা, আর আগের কথাকে ফিরিয়ে দেওয়া। আবার পরের কথাকে পাকা করতে আর সেদিকে মনোযোগ টানতেও এটি আসে, যেমন কাল্লা ইন্নাল ইনসানা লাইয়াতগা (৯৬:৬)। প্রথম অর্থে পাঠক এর উপর থামতে পারেন, দ্বিতীয় অর্থে থামেন না। যেখানে দুই অর্থই খাটে, সেখানে এর উপর থামাও চলে, এখান থেকে নতুন করে শুরু করাও চলে। এরপর কুরতুবী চারটি অর্থ গুনে দেন: সত্য প্রতিষ্ঠা, নাকচ, সতর্ক করা আর কসমের সঙ্গে জোড়া লাগানো।"
          },
          {
            "en": "Al-Qurtubi also cites al-Kisa'i on how kalla differs from la. La only negates; kalla negates one thing and affirms another. If someone says, you ate dates, you answer, kalla, I ate honey, not dates. The verse has that shape: it denies that the gods will be honour and affirms that they will be deniers. Ibn Kathir, at-Tabari and al-Qurtubi also record a variant from Abu Nahik. Al-Qurtubi gives it as kallan, with tanwin, and relays from him the vowelling kullan as well: the gods, all of them, will deny.",
            "bn": "লা আর কাল্লার পার্থক্য বোঝাতে কুরতুবী কিসায়ীর কথাও আনেন। লা শুধু নাকচ করে। কাল্লা একটা জিনিস নাকচ করে, আরেকটা প্রতিষ্ঠা করে। কেউ বলল, তুমি খেজুর খেয়েছ। আপনি বললেন, কাল্লা, আমি মধু খেয়েছি, খেজুর নয়। আয়াতটির গড়নও তেমন। উপাস্যরা সম্মান হবে, এ কথা সে নাকচ করে, আর প্রতিষ্ঠা করে যে তারা অস্বীকারকারী হবে। ইবন কাসীর, তাবারী ও কুরতুবী আবু নাহীকের একটি ভিন্ন পাঠও উল্লেখ করেন। কুরতুবী তা দেন তানবীনসহ কাল্লান রূপে, আর তাঁর থেকে কুল্লান উচ্চারণটিও বর্ণনা করেন। তখন অর্থ: উপাস্যরা সবাই অস্বীকার করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Disowns Whom",
          "bn": "কে কাকে অস্বীকার করে"
        },
        "p": [
          {
            "en": "Who is the subject of sa-yakfuruna? At-Tabari takes it as the gods. In the Hereafter the gods will deny the worship these idolaters gave them, and their denial is their saying to their Lord: we declare our innocence before You, it was not us they were worshipping. They denied, he says, that the idolaters had worshipped them or that they had ordered it, and they disowned them; that is their kufr of the worship. Al-Baghawi reads it the same way and cites those words by their place, 28:63.",
            "bn": "সাইয়াকফুরূনা, তারা অস্বীকার করবে: এখানে তারা কারা? তাবারীর মতে উপাস্যরা। আখিরাতে এই মুশরিকদের দেওয়া ইবাদত উপাস্যরাই অস্বীকার করবে। সেই অস্বীকার হলো রবের কাছে তাদের এই কথা: আমরা তোমার কাছে দায়মুক্তি ঘোষণা করছি, এরা আমাদের ইবাদত করত না। তাবারী বলেন, মুশরিকরা যে তাদের ইবাদত করেছে বা তারা যে এর হুকুম দিয়েছে, দুটোই তারা অস্বীকার করবে আর তাদের থেকে সম্পর্ক ছিন্ন করবে। ইবাদতের প্রতি তাদের কুফর বলতে এটাই বোঝায়। বাগাভীও এভাবেই পড়েন, আর ওই কথাগুলোর জায়গা উল্লেখ করেন: ২৮:৬৩।"
          },
          {
            "en": "Al-Qurtubi keeps both possibilities open. Either the worshippers will deny that they ever worshipped the idols, or the gods will reject the idolaters' worship of them. He adds a reason for the second: the idols are lifeless things that do not know they are worshipped. Al-Muyassar takes the gods as the subject: these gods will deny in the Hereafter the worship given them. As-Suddi, in Ibn Kathir, glosses the phrase only as the worship of the idols, which names the object and leaves the speaker unstated.",
            "bn": "কুরতুবী দুই সম্ভাবনাই খোলা রাখেন। হয় উপাসকেরা অস্বীকার করবে যে তারা কখনো মূর্তির ইবাদত করেছিল, নয়তো উপাস্যরা মুশরিকদের ইবাদতকে প্রত্যাখ্যান করবে। দ্বিতীয়টির পক্ষে তিনি একটা কারণও দেন: মূর্তি তো জড় বস্তু, কেউ যে তার ইবাদত করছে, সে তা জানেই না। মুয়াসসার উপাস্যদেরই কর্তা ধরে: এই উপাস্যরা আখিরাতে তাদের প্রতি করা ইবাদত অস্বীকার করবে। ইবন কাসীরের বর্ণনায় সুদ্দী বাক্যটির ব্যাখ্যা দেন শুধু এটুকু: মূর্তিপূজা। এতে কিসের অস্বীকার তা বলা হয়, কিন্তু কে অস্বীকার করবে তা বলা হয় না।"
          },
          {
            "en": "So the verse can be heard two ways. On the first reading the worshipped turn on their worshippers. On the second, the worshippers themselves, faced with the outcome, deny what they did, which is the possibility al-Qurtubi allows. At-Tabari, al-Baghawi and al-Muyassar take the first; al-Qurtubi sets out both and does not choose. On either reading the bond the worship was meant to build breaks at the very moment it was meant to pay out.",
            "bn": "তাহলে আয়াতটি দুইভাবে শোনা যায়। প্রথম পাঠে উপাস্যরা উপাসকদের বিরুদ্ধে ঘুরে দাঁড়ায়। দ্বিতীয় পাঠে পরিণতি চোখের সামনে দেখে উপাসকেরা নিজেরাই নিজেদের কাজ অস্বীকার করে। কুরতুবী এই সম্ভাবনাটিও রেখেছেন। তাবারী, বাগাভী ও মুয়াসসার প্রথমটি নেন। কুরতুবী দুটোই সাজিয়ে রাখেন, কোনোটিকে বেছে নেন না। যে পাঠই ধরা হোক, ইবাদত দিয়ে যে বন্ধন গড়ার কথা ছিল, ঠিক যে মুহূর্তে তার কাজে আসার কথা, তখনই তা ছিঁড়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Diddan, Six Ways Glossed",
          "bn": "দিদ্দ শব্দের ছয় ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Diddan carries most of the disagreement. At-Tabari says plainly that the people of interpretation differed over it, and sets the views out in groups. The first: the gods will be 'awn, a help, against them. He reports it from Ibn Abbas (RA) through Ali ibn Abi Talha, a'wanan, helpers, and from Mujahid: a help against them, disputing with them and calling them liars. Through Ibn Jurayj, Mujahid also says where: their idols, on the Day of Resurrection, in the Fire.",
            "bn": "মতভেদের বড় অংশ দিদ্দা শব্দটিকে ঘিরে। তাবারী সোজাসুজি বলেন, ব্যাখ্যাকারেরা এর অর্থে একমত হননি। তারপর মতগুলো দলে দলে সাজান। প্রথম মত: উপাস্যরা তাদের বিরুদ্ধে আওন, অর্থাৎ সহায়ক হবে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি এ মত বর্ণনা করেন: আ'ওয়ানা, সহায়কেরা। মুজাহিদ থেকেও: তাদের বিরুদ্ধে সাহায্যকারী, যারা তাদের সঙ্গে বিবাদ করবে আর তাদের মিথ্যাবাদী বলবে। ইবন জুরাইজের সূত্রে মুজাহিদ জায়গাটাও বলে দেন: কিয়ামতের দিন জাহান্নামে তাদের মূর্তিগুলো।"
          },
          {
            "en": "The second view makes them qurana', companions tied to them. Ibn Abbas (RA) gives it, through al-Awfi as Ibn Kathir names the line, and at-Tabari has it from Qatada too: companions in the Fire, cursing and disowning each other. The third is ad-Dahhak's: enemies. The fourth is Ibn Zayd's: an affliction upon them. Ibn Kathir gives these and adds two more, as-Suddi's adversaries hard in dispute and Ikrima's saying that the didd is regret. Al-Baghawi leads with enemies, noting that they had been their allies in the world, and gives helpers against them, belying and cursing them, as another.",
            "bn": "দ্বিতীয় মত: তারা হবে কুরানা, তাদের সঙ্গে বাঁধা সাথি। ইবন আব্বাস (রাঃ) এ মত দিয়েছেন, ইবন কাসীরের ভাষায় আওফীর সূত্রে। তাবারী কাতাদা থেকেও এটি এনেছেন। কাতাদার কথায়: জাহান্নামের সাথি, যারা একে অপরকে লানত করবে, একে অপরের থেকে দায়মুক্ত হবে। তৃতীয় মত দাহহাকের: শত্রু। চতুর্থ মত ইবন যায়দের: তাদের উপর এক বিপদ। ইবন কাসীর এগুলো উল্লেখ করে আরও দুটি যোগ করেন। সুদ্দীর মতে, বিবাদে কঠোর প্রতিপক্ষ। ইকরিমার মতে, দিদ্দ মানে আফসোস। বাগাভী শুরু করেন শত্রু অর্থ দিয়ে, আর মনে করিয়ে দেন, দুনিয়ায় এরাই ছিল তাদের বন্ধু। দ্বিতীয় মত হিসেবে আনেন: তাদের বিরুদ্ধে সহায়ক, যারা তাদের মিথ্যাবাদী বলবে, লানত করবে।"
          },
          {
            "en": "At-Tabari then reasons from the language. Didd in the speech of the Arabs is khilaf, contrariness: a man is said to yudaddu another in some matter when he works against him in what he does, spoiling what the other set right. Since these gods disown their worshippers and pull away from them on that Day, they become their opposites, and the word describes them. Al-Muyassar joins two glosses in a single line: helpers against them in disputing with them and belying them, contrary to what they had thought of them.",
            "bn": "এরপর তাবারী ভাষা থেকে যুক্তি দেন। আরবদের কথায় দিদ্দ মানে খিলাফ, বিপরীতে চলা। কেউ কোনো ব্যাপারে আরেকজনের কাজের উল্টো কাজ করলে, সে যা ঠিক করে তা নষ্ট করে দিলে বলা হয়, লোকটি তার সঙ্গে ইউদাদ্দু করছে। সেদিন এই উপাস্যরা যেহেতু উপাসকদের থেকে দায়মুক্তি ঘোষণা করবে, তাদের থেকে সরে যাবে, তাই তারা হয়ে যাবে তাদের বিপরীত। শব্দটি তাদের এই অবস্থারই বর্ণনা। মুয়াসসার এক বাক্যে দুই ব্যাখ্যা জুড়ে দেয়: বিবাদে আর মিথ্যাবাদী সাব্যস্ত করায় তারা হবে তাদের বিরুদ্ধে সহায়ক, তাদের ধারণার ঠিক উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour Turned Inside Out",
          "bn": "সম্মান উল্টে প্রতিপক্ষ"
        },
        "p": [
          {
            "en": "Why is diddan singular when it describes a group? At-Tabari reports the grammarians differing. Some of Basra said the word serves for one and for many alike, like rasad, a watch, said of one watcher or many. Some of Kufa said it is singular because its sense is 'awn, help. Al-Qurtubi gives both: didd can be one or many, like 'aduw, enemy, and rasul, messenger; or it stands where a verbal noun would, so that the meaning is they will be a help against them.",
            "bn": "দিদ্দা শব্দটি একটা দলের বর্ণনা দিচ্ছে, তবু একবচন কেন? তাবারী জানান, ব্যাকরণবিদেরা এখানে ভিন্নমত পোষণ করেছেন। বসরার কেউ কেউ বলেছেন, শব্দটি এক ও বহু দুইয়ের জন্যই চলে, যেমন রাসাদ, অর্থাৎ পাহারা, যা একজন পাহারাদারকেও বোঝায়, অনেককেও। কুফার কেউ কেউ বলেছেন, একবচন কারণ এর অর্থ আওন, সাহায্য। কুরতুবী দুটোই দেন। দিদ্দ এক বা বহু দুই-ই হতে পারে, যেমন আদুউ, শত্রু, আর রাসূল, বার্তাবাহক। নয়তো শব্দটি ক্রিয়াবাচক বিশেষ্যের জায়গায় বসেছে, তখন অর্থ হবে, তারা তাদের বিরুদ্ধে সাহায্যকারী হবে।"
          },
          {
            "en": "Then al-Qurtubi makes the observation that ties the verse to the one before it: this stands opposite li-yakunu lahum 'izzan. 'Izz is a verbal noun, so the word set against it takes the same form. The text itself shows the rest. They wanted the gods to be lahum, for them, an 'izz; the gods will be 'alayhim, against them, a didd. Ibn Kathir says the same thing without the grammar: contrary to what they thought of them, and contrary to what they hoped from them.",
            "bn": "এরপর কুরতুবী এমন এক কথা বলেন, যা আয়াতটিকে আগের আয়াতের সঙ্গে বেঁধে দেয়। এটি দাঁড়িয়ে আছে লিইয়াকূনূ লাহুম ইযযা কথাটির মুখোমুখি। ইযয ক্রিয়াবাচক বিশেষ্য, তাই তার বিপরীতে রাখা শব্দটিও একই গড়ন নিয়েছে। বাকিটা পাঠ নিজেই দেখায়। তারা চেয়েছিল উপাস্যরা হবে লাহুম, তাদের পক্ষে, এক ইযয। সেই উপাস্যরা হবে আলাইহিম, তাদের বিপক্ষে, এক দিদ্দ। ব্যাকরণে না গিয়ে ইবন কাসীর একই কথা বলেন: তারা এদের সম্পর্কে যা ভেবেছিল তার উল্টো, আর এদের কাছে যা আশা করেছিল তারও উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "When Stone Is Given Speech",
          "bn": "পাথর যখন কথা পায়"
        },
        "p": [
          {
            "en": "How can an idol deny anything? Al-Qurtubi notes one reading on which the verse concerns the worshippers of idols and speaks of the idols as beings with understanding, following the imagining of those who worshipped them. Ibn Zayd, in al-Qurtubi, pictures it: their gods will be gathered, minds will be fitted into them so that they speak, and they will say, our Lord, punish these who worshipped us besides You. Ma'arif al-Qur'an gives the same scene: God will grant them speech, and they will ask Him to finish those who made them objects of worship.",
            "bn": "মূর্তি কীভাবে কিছু অস্বীকার করবে? কুরতুবী একটি পাঠ উল্লেখ করেন, যাতে আয়াতটি মূর্তিপূজারীদের নিয়ে, আর মূর্তিগুলোকে বিবেকবান সত্তার মতো করে বলা হয়েছে, পূজারীদের নিজেদের কল্পনার ধারা ধরে। কুরতুবীর বর্ণনায় ইবন যায়দ ছবিটা সরাসরি আঁকেন। তাদের উপাস্যদের একত্র করা হবে, তাদের ভেতরে বুদ্ধি বসিয়ে দেওয়া হবে, ফলে তারা কথা বলবে। তারা বলবে, হে আমাদের রব, আপনাকে ছেড়ে যারা আমাদের ইবাদত করেছে, এদের শাস্তি দিন। মাআরিফুল কুরআনেও একই দৃশ্য: আল্লাহ তাদের বাকশক্তি দেবেন, আর যারা তাদের ইবাদতের বস্তু বানিয়েছিল, তাদের শেষ করে দিতে তারা আল্লাহর কাছে আবেদন জানাবে।"
          },
          {
            "en": "Al-Qurtubi records a second view of who the gods are: the verse may concern those who worshipped the Messiah, 'Isa (AS), or the angels, or the jinn, or the devils. He closes with, and Allah knows best. The verb sa-yakfuruna covers them all alike, whether the worshipped is a stone that must be granted speech or a being that could speak all along. The verse does not narrow it, and al-Qurtubi leaves it open.",
            "bn": "উপাস্য কারা, এ নিয়ে কুরতুবী আরেকটি মতও লিখে রাখেন: আয়াতটি হতে পারে তাদের সম্পর্কে, যারা মাসীহ ঈসা (আঃ)-এর ইবাদত করেছে, কিংবা ফেরেশতাদের, কিংবা জিনের, কিংবা শয়তানদের। শেষে তিনি বলেন, আল্লাহই ভালো জানেন। সাইয়াকফুরূনা ক্রিয়াটি সবার বেলায় সমানভাবে খাটে। উপাস্য পাথর হোক, যাকে কথা বলার শক্তি দিতে হবে, কিংবা এমন কেউ, যে আগে থেকেই কথা বলতে পারত। আয়াত একে সীমিত করে না, কুরতুবীও প্রশ্নটা খোলা রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Announced Before It Happens",
          "bn": "ঘটার আগেই জানিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir sets 46:5 and 46:6 beside the verse: who is further astray than he who calls, besides Allah, on what will not answer him until the Day of Resurrection and is unaware of his calling; and when people are gathered, those called on will be enemies to them and deniers of their worship. 35:14 says it to the worshippers directly: if you call on them they do not hear, if they heard they would not answer, and on the Day of Resurrection they will deny your shirk.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে রাখেন ৪৬:৫ ও ৪৬:৬। তার চেয়ে বড় পথভ্রষ্ট কে, যে আল্লাহকে ছেড়ে এমন কাউকে ডাকে, যে কিয়ামত পর্যন্তও তার ডাকে সাড়া দেবে না, এমনকি তার ডাকের খবরও রাখে না? আর যখন মানুষকে একত্র করা হবে, যাদের ডাকা হতো তারা হবে এদের শত্রু, আর এদের ইবাদতকে অস্বীকার করবে। ৩৫:১৪ কথাটা উপাসকদের মুখের উপরই বলে দেয়: তোমরা ডাকলে তারা শোনে না, শুনলেও সাড়া দিত না, আর কিয়ামতের দিন তারা তোমাদের শিরক অস্বীকার করবে।"
          },
          {
            "en": "10:28 shows the scene itself, the partners saying that it was not them their worshippers had served; it is taken up at its own place and not retold here. What these verses share is timing. The denial is announced in this life, long before it happens, so that whoever leans on a partner cannot say he was not told. The next verse, 19:83, then speaks of the devils sent upon the disbelievers, urging them on.",
            "bn": "১০:২৮ দৃশ্যটাই দেখায়: শরীকেরা বলবে, উপাসকেরা আসলে তাদের ইবাদত করত না। সে আয়াত নিজ জায়গায় আলোচিত, এখানে আর তা বলা হলো না। এই আয়াতগুলোর মিল সময়ের দিক থেকে। অস্বীকারের খবর দেওয়া হচ্ছে এই দুনিয়াতেই, ঘটনা ঘটার অনেক আগে। ফলে শরীকের উপর ভর দেওয়া কেউ বলতে পারবে না যে তাকে জানানো হয়নি। এর পরের আয়াত, ১৯:৮৩, বলে কাফিরদের উপর ছেড়ে দেওয়া শয়তানদের কথা, যারা তাদের উসকে দেয়।"
          },
          {
            "en": "None of the commentaries fetched for this verse, at-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi, al-Muyassar and Ma'arif al-Qur'an, attaches a prophetic narration to it, and none gives an occasion of revelation; as-Sa'di's commentary was not available for this verse in the source used. So this article quotes no hadith. What the commentators bring instead is the Qur'an explaining the Qur'an, and the reports from Ibn Abbas (RA) and the Successors on what diddan means, given above with the lines they come through.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তাবারী, ইবন কাসীর, কুরতুবী, বাগাভী, মুয়াসসার আর মাআরিফুল কুরআন, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, শানে নুযূলও দেয়নি। ব্যবহৃত উৎসে এ আয়াতের জন্য সা'দীর তাফসীর পাওয়া যায়নি। তাই এই লেখায় কোনো হাদীস উদ্ধৃত হয়নি। এর বদলে তাফসীরকারেরা এনেছেন কুরআন দিয়ে কুরআনের ব্যাখ্যা, আর দিদ্দা শব্দের অর্থ নিয়ে ইবন আব্বাস (রাঃ) ও তাবিঈদের বর্ণনা। সেগুলো ওপরে তাদের সূত্রসহ দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where I Look for Standing",
          "bn": "মর্যাদা খুঁজি কোথায়"
        },
        "p": [
          {
            "en": "The verse describes those it describes: people who took gods besides Allah for honour, and what those gods will do on the Day. It is a statement about the Hereafter, and it licenses nothing against any living person or community, neither contempt nor harm; the judgment it speaks of belongs to Allah on that Day. Its use for the reader is a question turned inward. 19:81 names the motive exactly, 'izz, honour and strength, and that motive is not rare.",
            "bn": "আয়াতটি যাদের কথা বলে, শুধু তাদেরই কথা বলে: যারা সম্মানের আশায় আল্লাহকে বাদ দিয়ে উপাস্য ধরেছিল, আর সেদিন সেই উপাস্যরা কী করবে। এ হলো আখিরাতের খবর। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, না অবজ্ঞার, না ক্ষতির। যে বিচারের কথা এখানে, তা সেদিন আল্লাহর হাতে। পাঠকের কাজ হলো প্রশ্নটা নিজের দিকে ফেরানো। ১৯:৮১ উদ্দেশ্যটার নাম ঠিক ঠিক বলে দেয়: ইযয, সম্মান আর শক্তি। আর এই উদ্দেশ্য মোটেই বিরল নয়।"
          },
          {
            "en": "Few readers carve idols, yet honour is still sought in a family name, in wealth, in a following, in the regard of people whose opinion I fear. The man of 19:77 leaned on wealth and children, and 19:80 says he comes to Allah alone. The warning in this verse goes a step beyond loss. What was trusted does not simply fall silent on the Day; it stands on the other side.",
            "bn": "খুব কম পাঠকই মূর্তি গড়েন। তবু সম্মান খোঁজা হয় বংশের নামে, টাকায়, অনুসারীর সংখ্যায়, এমন মানুষের চোখে, যাদের মতামতকে আমি ভয় পাই। ১৯:৭৭-এর লোকটি ভর দিয়েছিল সম্পদ আর সন্তানের উপর, আর ১৯:৮০ বলে, সে আল্লাহর কাছে আসবে একা। এই আয়াতের সতর্কবাণী হারানোর চেয়েও এক ধাপ এগিয়ে। যার উপর ভরসা ছিল, সেদিন সে শুধু চুপ করে থাকে না, অপর পক্ষে গিয়ে দাঁড়ায়।"
          },
          {
            "en": "When I feel lowered, where do I go to feel raised again? If the answer is a person, a possession or a group, the verse asks whether that support will speak for me or against me when everyone is gathered. The wish for honour is not what the verse condemns; it condemns seeking it from what is taken besides Allah. The habit worth building is to seek standing through obedience to Him, and to hold every other support loosely, as help and not as the ground I stand on.",
            "bn": "নিজেকে ছোট মনে হলে আবার বড় বোধ করতে আমি কোথায় যাই? উত্তর যদি হয় কোনো মানুষ, কোনো সম্পদ বা কোনো দল, তাহলে আয়াত জিজ্ঞেস করে: সবাইকে যখন একত্র করা হবে, সেই অবলম্বন আমার পক্ষে কথা বলবে, নাকি বিপক্ষে? সম্মান চাওয়াটা আয়াতের নিন্দার বিষয় নয়। নিন্দা হলো আল্লাহকে বাদ দিয়ে ধরা কিছুর কাছ থেকে তা চাওয়া। গড়ে তোলার মতো অভ্যাস হলো তাঁর আনুগত্যের মধ্য দিয়ে মর্যাদা খোঁজা। আর বাকি সব অবলম্বনকে আলগা হাতে ধরা, সাহায্য হিসেবে, পায়ের নিচের মাটি হিসেবে নয়।"
          }
        ]
      }
    ]
  },
  "19:83": {
    "sections": [
      {
        "h": {
          "en": "A Question Put to the Prophet",
          "bn": "নবী ﷺ-কে করা এক প্রশ্ন"
        },
        "p": [
          {
            "en": "The verses before this verse deal with gods taken besides Allah for the sake of honour, and 19:82 has already said those gods will deny the worship and stand against their worshippers. Then come nine Arabic words: a-lam tara anna arsalna sh-shayatina 'ala l-kafirina ta'uzzuhum azza. Have you not seen that We sent the devils upon the disbelievers, pushing them on with a push? Straight after it, 19:84 tells the Prophet not to hasten against them, since Allah only counts out a count for them. That verse is for its own place.",
            "bn": "এর আগের আয়াতগুলোতে কথা চলছিল সেই উপাস্যদের নিয়ে, যাদের লোকেরা সম্মান পাওয়ার আশায় আল্লাহকে বাদ দিয়ে গ্রহণ করেছিল। ১৯:৮২ জানিয়ে দিয়েছে, ওরা সেই ইবাদত অস্বীকার করবে আর উপাসকদের বিরুদ্ধেই দাঁড়াবে। তারপর আসে আরবি নয়টি শব্দ: আলাম তারা আন্না আরসালনাশ শায়াতীনা আলাল কাফিরীনা তাউযযুহুম আয্যা। তুমি কি দেখোনি, আমি কাফিরদের উপর শয়তানদের পাঠিয়েছি, তারা ওদের ঠেলে নিয়ে চলে প্রবল ঠেলায়? ঠিক পরেই ১৯:৮৪ নবী ﷺ-কে বলে, ওদের ব্যাপারে তাড়াহুড়ো কোরো না, আমি তো ওদের জন্য গুনে গুনে হিসাব রাখছি। সে আয়াতের আলোচনা তার নিজের জায়গায়।"
          },
          {
            "en": "At-Tabari opens by naming who is spoken to: Allah says to His Prophet Muhammad ﷺ, have you not seen, O Muhammad, that We sent the devils upon the people of disbelief in Allah. Al-Muyassar keeps the same address, O Messenger, and the same question form. The grammar of the verse is worth a glance. The verb ta'uzzu is followed by its own verbal noun, azza, and almost every gloss reported below repeats that doubling: ighra'an, iz'ajan, ishla'an, ighwa'an. The commentators echo the shape of the verse even while explaining it.",
            "bn": "তাবারী শুরুতেই বলে দেন কাকে সম্বোধন করা হচ্ছে। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, তুমি কি দেখোনি, আমি আল্লাহর প্রতি কুফরকারীদের উপর শয়তানদের পাঠিয়েছি? মুয়াসসারও একই সম্বোধন রাখে, হে রাসূল, আর প্রশ্নের ধাঁচটাও রাখে। আয়াতের ব্যাকরণে একবার চোখ রাখা ভালো। তাউযযু ক্রিয়ার পরেই এসেছে তার নিজের মাসদার, আয্যা। নিচে যত ব্যাখ্যা আসবে, প্রায় সবগুলো এই দ্বিত্ব ধরে রেখেছে: ইগরাআন, ইযআজান, ইশলাআন, ইগওয়াআন। ব্যাখ্যা দিতে গিয়েও তাফসীরকারেরা আয়াতের গড়নটা ফিরিয়ে আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent, Loosed, or Assigned",
          "bn": "পাঠানো, ছেড়ে দেওয়া, না জুড়ে দেওয়া"
        },
        "p": [
          {
            "en": "What does arsalna, We sent, mean when the devils are what is sent? The commentators give three answers. Al-Qurtubi's own gloss is sallatnahum 'alayhim bi-l-ighwa': We gave them power over them through temptation. He ties it to the moment Allah said to Iblis, incite whomever of them you can with your voice (17:64). Al-Baghawi gives the same gloss and the same verse. Al-Muyassar also says sallatna, We gave power, and states the purpose: to lead them astray and push them from obedience to disobedience.",
            "bn": "শয়তানদের পাঠানো হয়েছে, আরসালনা, এর মানে কী? তাফসীরকারেরা তিনটি উত্তর দেন। কুরতুবীর নিজের ব্যাখ্যা: সাল্লাতনাহুম আলাইহিম বিল ইগওয়া, অর্থাৎ বিপথে টানার মাধ্যমে আমি ওদের উপর তাদের ক্ষমতা দিয়েছি। তিনি একে জুড়ে দেন সেই মুহূর্তের সঙ্গে, যখন আল্লাহ ইবলীসকে বলেছিলেন, ওদের মধ্যে যাকে পারো তোমার আওয়াজ দিয়ে উসকে দাও (১৭:৬৪)। বাগাভীও একই ব্যাখ্যা দেন, একই আয়াত টানেন। মুয়াসসারও বলে সাল্লাতনা, ক্ষমতা দিয়েছি, আর উদ্দেশ্যটাও জানায়: ওদের বিপথে নেওয়া, আনুগত্য থেকে নাফরমানির দিকে ঠেলে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi then reports a second reading under the words it is said: arsalna means khallayna, We let them be, as one says arsaltu l-ba'ir, I let the camel go loose. On this reading, he explains, We left the devils and the disbelievers together and did not guard the disbelievers from accepting what the devils offered. The weight moves from a commission to a withdrawal. On this reading nothing new is unleashed. A protection is simply not given, and the two parties are left to each other.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি পাঠ আনেন। আরসালনা মানে খাল্লাইনা, আমি ছেড়ে দিয়েছি, যেমন আরবরা বলে আরসালতুল বাঈর, উটটা ছেড়ে দিলাম। তাঁর ব্যাখ্যায় এর অর্থ দাঁড়ায়: আমি শয়তানদের আর কাফিরদের একসঙ্গে ছেড়ে রেখেছি, আর শয়তানদের কথা মেনে নেওয়া থেকে কাফিরদের রক্ষা করিনি। এখানে জোরটা সরে যায় দায়িত্ব দিয়ে পাঠানো থেকে হাত গুটিয়ে নেওয়ার দিকে। এ পাঠে নতুন কিছু লেলিয়ে দেওয়া হয়নি। সুরক্ষাটা শুধু দেওয়া হয়নি, আর দুই পক্ষকে একে অপরের হাতে ছেড়ে রাখা হয়েছে।"
          },
          {
            "en": "The third word is az-Zajjaj's, which al-Qurtubi records in one line: qayyadna, We assigned. Ibn Zayd, as both at-Tabari and Ibn Kathir report, met this verse by reciting another: whoever turns blind from the remembrance of the Most Merciful, We assign to him a devil, and he becomes his companion (43:36). As-Sa'di uses two of the words together, sallatahum and qayyadahum, He gave them power and assigned them. Al-Qurtubi sets the three readings side by side without arguing between them.",
            "bn": "তৃতীয় শব্দটি যাজ্জাজের, কুরতুবী এক লাইনে তা উল্লেখ করেন: কাইয়াদনা, আমি নির্ধারণ করে জুড়ে দিয়েছি। তাবারী ও ইবন কাসীর দুজনেই জানান, ইবন যায়দ এ আয়াতের জবাবে আরেকটি আয়াত পড়েছিলেন: যে দয়াময়ের যিকির থেকে চোখ ফিরিয়ে নেয়, আমি তার জন্য একটা শয়তান জুড়ে দিই, তারপর সে-ই হয় তার সঙ্গী (৪৩:৩৬)। সা'দী দুটো শব্দ একসঙ্গে ব্যবহার করেন: সাল্লাতাহুম আর কাইয়াদাহুম, ক্ষমতা দিয়েছেন আর জুড়ে দিয়েছেন। কুরতুবী তিনটি পাঠ পাশাপাশি রাখেন, কোনোটির পক্ষে যুক্তি দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Authority Won Through Allegiance",
          "bn": "বন্ধুত্বের পথে আসা কর্তৃত্ব"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse as a punishment, and he names its cause. The disbelievers did not seek protection in Allah or hold fast to His rope; they associated partners with Him and took His enemies, the devils, as allies. So He gave the devils power over them and assigned them to them. The devils then push them toward sins and drive them toward disbelief. They whisper to them and suggest to them, make falsehood look fair to them, and make the truth look ugly.",
            "bn": "সা'দী আয়াতটিকে পড়েন শাস্তি হিসেবে, আর কারণটাও বলে দেন। কাফিররা আল্লাহর কাছে আশ্রয় চায়নি, তাঁর রশি আঁকড়ে ধরেনি। উল্টো তাঁর সঙ্গে শরীক করেছে, আর তাঁর শত্রু শয়তানদের বন্ধু বানিয়েছে। তাই তিনি শয়তানদের ওদের উপর ক্ষমতা দিয়েছেন, ওদের পেছনে জুড়ে দিয়েছেন। এরপর শয়তানরা ওদের গুনাহের দিকে ঠেলে, কুফরের দিকে তাড়া দেয়। কানে কানে ওয়াসওয়াসা দেয়, মনে কথা ঢেলে দেয়। বাতিলকে সাজিয়ে সুন্দর করে দেখায়, আর হককে দেখায় কুৎসিত করে।"
          },
          {
            "en": "Then, as-Sa'di continues, love of falsehood enters the heart and soaks into it. The man strives for falsehood the way someone in the right strives for his right: he backs it with all his effort, fights for it, and contends with the people of truth on falsehood's behalf. All this is a recompense for the allegiance he chose, taking his enemy for an ally. Had he believed in Allah and relied on Him, it would have had no authority over him, and as-Sa'di closes with 16:99 and 16:100.",
            "bn": "সা'দী আরও বলেন, এরপর বাতিলের ভালোবাসা অন্তরে ঢোকে, ভিজিয়ে দেয় পুরোটা। লোকটি তখন বাতিলের জন্য খাটে ঠিক সেভাবে, যেভাবে হকদার খাটে নিজের হকের জন্য। সর্বশক্তি দিয়ে তার পক্ষ নেয়, তার হয়ে লড়ে, বাতিলের পথে হকপন্থীদের সঙ্গে বিবাদে নামে। এ সবই তার বেছে নেওয়া বন্ধুত্বের প্রতিদান: সে নিজের শত্রুকে বন্ধু বানিয়েছে। সে যদি আল্লাহর উপর ঈমান আনত, তাঁর উপর ভরসা করত, তবে তার উপর শয়তানের কোনো কর্তৃত্ব থাকত না। সা'দী শেষ করেন ১৬:৯৯ ও ১৬:১০০ দিয়ে।"
          },
          {
            "en": "Those two verses draw the line he means: it has no authority over those who believe and rely on their Lord; its authority is only over those who take it as an ally and those who associate partners with Him. In as-Sa'di's reading, then, the grip the devils have comes after a choice and answers it. That is as far as the commentators take it here. They do not use this verse to open the wider question of decree, and this article does not open it either.",
            "bn": "এই দুই আয়াত সেই সীমারেখা টেনে দেয়, যার কথা তিনি বলছেন: যারা ঈমান আনে আর নিজেদের রবের উপর ভরসা রাখে, তাদের উপর তার কোনো কর্তৃত্ব নেই। তার কর্তৃত্ব কেবল তাদের উপর, যারা তাকে বন্ধু বানায়, আর যারা আল্লাহর সঙ্গে শরীক করে। সা'দীর পাঠে তাই শয়তানের এই দখল আসে একটা বাছাইয়ের পরে, সেই বাছাইয়ের জবাব হয়ে। এখানে তাফসীরকারেরা এর বেশি এগোন না। তাকদীরের বড় প্রশ্নটা খোলার জন্য তাঁরা এ আয়াত ব্যবহার করেন না, এ লেখাও সেটা খুলবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sound of a Boiling Pot",
          "bn": "ফুটন্ত হাঁড়ির শব্দ"
        },
        "p": [
          {
            "en": "At-Tabari stops on the word itself. The Arabs say azaztu fulanan bi-kadha, he writes, when you have urged someone on to a thing: a'uzzuhu azzan wa azizan. They also say, I heard the aziz of the pot, which is the sound of its boiling over the fire. Al-Qurtubi gives the root in a phrase: its origin is movement and boiling. He adds the verb i'tazzat al-qidr, the pot's boiling grew fierce, and defines al-azz as stirring up and spurring on, tahyij and ighra'.",
            "bn": "তাবারী শব্দটার কাছে এসে থামেন। তিনি লেখেন, কাউকে কোনো কিছুর দিকে উসকে দিলে আরবরা বলে আযাযতু ফুলানান বিকাযা: আউযযুহু আয্যান ওয়া আযীযান। আবার বলে, হাঁড়ির আযীয শুনলাম, মানে আগুনের উপর হাঁড়ি ফোটার শব্দ। কুরতুবী শব্দমূলটা এক কথায় বলে দেন: এর মূলে আছে নড়াচড়া আর ফুটে ওঠা। সঙ্গে যোগ করেন ক্রিয়াটি, ইতাযযাতিল কিদর, হাঁড়ির ফোটা তীব্র হয়ে উঠল। আর আল-আয্য-এর সংজ্ঞা দেন তাহয়ীজ ও ইগরা দিয়ে, অর্থাৎ উত্তেজিত করা আর উসকে দেওয়া।"
          },
          {
            "en": "Al-Qurtubi also quotes al-Jawhari for a further sense: al-azz is mixing, and azaztu sh-shay' means I pressed its parts together. Al-Baghawi pairs the word with its near twin. Al-azz and al-hazz, he says, both mean tahrik, setting in motion, so the devils move the disbelievers and urge them on toward sins. The commentators leave the image there, and it is enough. Behind the verb stands a pot over a flame, its contents never allowed to rest, its sound heard from outside.",
            "bn": "কুরতুবী জাওহারী থেকে আরেকটা অর্থও উদ্ধৃত করেন: আল-আয্য মানে মিশিয়ে ফেলা। আযাযতুশ শাই মানে জিনিসটার এক অংশকে আরেক অংশের সঙ্গে চেপে জুড়ে দিলাম। বাগাভী শব্দটার কাছাকাছি এক জোড়া শব্দ পাশে রাখেন। তিনি বলেন, আল-আয্য আর আল-হায্য দুটোরই মানে তাহরীক, নাড়িয়ে দেওয়া। অর্থাৎ শয়তানরা কাফিরদের নাড়া দেয়, গুনাহের দিকে তাড়া দেয়। তাফসীরকারেরা ছবিটা এখানেই রেখে দেন, আর এটুকুই যথেষ্ট। ক্রিয়াটির পেছনে দাঁড়িয়ে আছে আগুনের উপর বসানো এক হাঁড়ি। ভেতরের কিছু থিতু হতে পারে না, আর বাইরে থেকে তার শব্দ শোনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Glosses, One Push",
          "bn": "অনেক ব্যাখ্যা, একই ঠেলা"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss comes first: the devils move them by tempting and misleading, drive them to acts of disobedience to Allah, and spur them toward those acts until they commit them. The people of interpretation, he says, said the same. His first witness is Ibn 'Abbas through 'Ali ibn Abi Talha: tughrihim ighra'an, they spur them on. Ibn Kathir gives that same chain as tughwihim ighwa'an, they lead them astray, and the abridged English follows him. One chain, two wordings; each belongs to the book that carries it.",
            "bn": "প্রথমে তাবারীর নিজের ব্যাখ্যা: শয়তানরা বিপথে টেনে আর পথ ভুলিয়ে ওদের নাড়া দেয়, আল্লাহর নাফরমানির দিকে তাড়িয়ে নেয়, আর সেসব কাজে উসকাতে থাকে যতক্ষণ না ওরা তা করে ফেলে। তিনি বলেন, ব্যাখ্যাকারেরাও এ কথাই বলেছেন। তাঁর প্রথম সাক্ষী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ): তুগরীহিম ইগরাআন, ওদের উসকে দেয়। ইবন কাসীর ঠিক এই সূত্রেই শব্দটা আনেন তুগওয়ীহিম ইগওয়াআন, ওদের বিপথে নেয়, আর সংক্ষিপ্ত ইংরেজি সংস্করণ তাঁকেই অনুসরণ করে। সূত্র একটিই, শব্দ দুটি আলাদা। যে কিতাবে যেটা আছে, সেটা সেই কিতাবের নামেই থাকবে।"
          },
          {
            "en": "Ibn Jurayj's report from Ibn 'Abbas, in at-Tabari, is the most vivid: a spurring into shirk, go on, go on in this matter, until they land them in the Fire; go on in error, go on. Al-Qurtubi carries two glosses from Ibn 'Abbas, one through ath-Tha'labi, they rattle them out of obedience into disobedience, and one through al-Mawardi with the same go on, go on, and remarks that the meaning is one. Ibn Kathir adds al-'Awfi's report from him: they incite them against Muhammad and his Companions.",
            "bn": "তাবারীতে ইবন জুরাইজ ইবন আব্বাস (রাঃ) থেকে যে বর্ণনা আনেন, সেটাই সবচেয়ে জীবন্ত: শিরকের দিকে উসকানি। চলো, চলো এই কাজে, যতক্ষণ না ওদের আগুনে ফেলে দেয়। গোমরাহিতে চলো, চলতে থাকো। কুরতুবী ইবন আব্বাস (রাঃ) থেকে দুটি ব্যাখ্যা আনেন। একটি সা'লাবীর সূত্রে: ওদের ঝাঁকিয়ে আনুগত্য থেকে নাফরমানিতে নিয়ে যায়। আরেকটি মাওয়ারদীর সূত্রে, সেই একই 'চলো, চলো' কথাসহ। তারপর তিনি মন্তব্য করেন, অর্থ একটাই। ইবন কাসীর যোগ করেন আওফীর সূত্রে তাঁর আরেকটি কথা: ওরা তাদের মুহাম্মাদ ﷺ ও তাঁর সাহাবীদের বিরুদ্ধে উসকে দেয়।"
          },
          {
            "en": "The Successors vary the verb. Mujahid, in Ibn Kathir and al-Qurtubi: tushlihim ishla'an, they set them on. Ibn Zayd, in at-Tabari, uses the same verb, they set them on toward acts of disobedience and spur them to it, and the text runs on: as one man eggs another on to something. Qatada, by three chains in at-Tabari: they rattle them into disobedience. In Ibn Kathir, ath-Thawri: they spur them and hurry them along; as-Suddi: they drive them to transgress. Ad-Dahhak appears twice: spurring in at-Tabari, misleading in al-Qurtubi.",
            "bn": "তাবিঈরা ক্রিয়াটা নানাভাবে বলেছেন। ইবন কাসীর ও কুরতুবীতে মুজাহিদ: তুশলীহিম ইশলাআন, ওদের লেলিয়ে দেয়। তাবারীতে ইবন যায়দও একই ক্রিয়া ব্যবহার করেন: নাফরমানির দিকে ওদের লেলিয়ে দেয়, সেদিকে উসকায়। তারপর লেখাটা এগিয়ে যায়: যেমন একজন মানুষ আরেকজনকে কোনো কাজে উসকে দেয়। তাবারীতে তিনটি সূত্রে কাতাদা: ওদের ঝাঁকিয়ে নাফরমানিতে ঠেলে দেয়। ইবন কাসীরে সাওরী: উসকায় আর তাড়াহুড়ো করায়। সুদ্দী: সীমা ছাড়িয়ে যেতে ঠেলে দেয়। দাহহাকের কথা এসেছে দুভাবে: তাবারীতে উসকানি, কুরতুবীতে বিপথে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Gain Shown, Harm Hidden",
          "bn": "লাভ সামনে, ক্ষতি আড়ালে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an sets the word among its neighbours. Hadd, fazz, azz and hazz, it says, are synonyms in Arabic, differing only in shade or degree, and all mean to urge or incite. Azz is the word that means applying strong pressure, pressing someone to do a thing. Then it gives the sense of the verse: the devils instigate the unbelievers to persist in their evil ways by presenting before their eyes the benefits, and hiding from them the wickedness, of what they do.",
            "bn": "মাআরিফুল কুরআন শব্দটাকে তার আত্মীয় শব্দগুলোর পাশে বসায়। তার মতে আরবিতে হাদ্দ, ফায্য, আয্য আর হায্য সমার্থক, তফাত শুধু মাত্রায় আর সূক্ষ্মতায়। সবগুলোর মানে কাউকে কোনো কাজে উসকে দেওয়া, তাড়া দেওয়া। এর মধ্যে আয্য মানে জোরালো চাপ দেওয়া, কাউকে দিয়ে কিছু করিয়ে নিতে চেপে ধরা। তারপর সে আয়াতের অর্থ বলে: শয়তানরা কাফিরদের মন্দ পথে টিকে থাকতে উসকায়। কাজগুলোর লাভ ওদের চোখের সামনে তুলে ধরে, আর মন্দটা ওদের কাছ থেকে লুকিয়ে রাখে।"
          },
          {
            "en": "This meets as-Sa'di's description, where the devils make falsehood look fair and truth look ugly, and al-Muyassar's, where they push from obedience to disobedience. In all three accounts the method is a matter of what is held up and what is kept out of view. So the useful question for a reader is less whether he feels pushed than what is being shown to him, and what he is not being allowed to see. A push that hides its cost does not announce itself as a push.",
            "bn": "সা'দীর বর্ণনার সঙ্গে এটা মিলে যায়, যেখানে শয়তানরা বাতিলকে সুন্দর আর হককে কুৎসিত করে দেখায়। মুয়াসসারের সঙ্গেও মেলে, যেখানে তারা আনুগত্য থেকে নাফরমানির দিকে ঠেলে দেয়। তিনটি বর্ণনাতেই কৌশলটা হলো কী সামনে তুলে ধরা হচ্ছে আর কী আড়ালে রাখা হচ্ছে। তাই পাঠকের কাজের প্রশ্নটা এই নয় যে সে ঠেলা টের পাচ্ছে কি না। প্রশ্ন হলো, তাকে কী দেখানো হচ্ছে, আর কী দেখতে দেওয়া হচ্ছে না। যে ঠেলা নিজের দাম লুকায়, সে নিজেকে ঠেলা বলে পরিচয় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Chest Simmering in Prayer",
          "bn": "নামাযে ফুটে ওঠা বুক"
        },
        "p": [
          {
            "en": "Right after the boiling pot, at-Tabari adds: and from this is the hadith of Mutarrif from his father, that he came to the Prophet ﷺ while he was praying, and his chest had an aziz like the aziz of a cauldron. Al-Qurtubi gives the same picture as a reported narration and adds that it was from weeping. Neither names a collection. Both bring it in for the word, to show what azz sounds like in use, and not as an explanation of the verse.",
            "bn": "ফুটন্ত হাঁড়ির কথার ঠিক পরেই তাবারী যোগ করেন, মুতাররিফ তাঁর পিতা থেকে যে হাদীস বর্ণনা করেন, সেটাও এখান থেকে। তিনি নবী ﷺ-এর কাছে এলেন, তখন তিনি নামায পড়ছিলেন, আর তাঁর বুকের ভেতর থেকে আসছিল ডেকচির আযীযের মতো আযীয। কুরতুবীও একই ছবি আনেন বর্ণিত খবর হিসেবে, আর যোগ করেন যে তা ছিল কান্নার কারণে। দুজনের কেউই কোনো সংকলনের নাম বলেন না। দুজনেই এটা আনেন শব্দটার জন্য, ব্যবহারে আয্য কেমন শোনায় তা দেখাতে, আয়াতের ব্যাখ্যা হিসেবে নয়।"
          },
          {
            "en": "The report is in an-Nasa'i's Sunan, number 1214: \"It was narrated from Mutarrif that his father said: \"I came to the Prophet (ﷺ) when he was praying, and there was a sound coming from his chest like the sound of water boiling,\" meaning, he was weeping.\" An-Nasa'i gives no grading of it. Abu Dawud (904) has it through the same narrators with a different likeness, a mill's rumbling. It is not attached to this verse, and no tafsir fetched here attaches a sound hadith to the verse's meaning.",
            "bn": "বর্ণনাটি আছে নাসাঈর সুনানে, ১২১৪ নম্বরে: \"মুতাররিফ থেকে বর্ণিত, তাঁর পিতা বলেছেন: আমি নবী ﷺ-এর কাছে এলাম, তিনি তখন নামায পড়ছিলেন। তাঁর বুকের ভেতর থেকে ফুটন্ত পানির শব্দের মতো একটা শব্দ আসছিল,\" অর্থাৎ তিনি কাঁদছিলেন (আমাদের অনুবাদ)। নাসাঈ এর কোনো মান উল্লেখ করেননি। আবু দাউদ (৯০৪) একই বর্ণনাকারীদের সূত্রে এটা এনেছেন, তবে সেখানে উপমাটা ভিন্ন: যাঁতার ঘর্ঘর শব্দ। বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। আর এখানে দেখা কোনো তাফসীর এ আয়াতের অর্থের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি।"
          },
          {
            "en": "Still, the pairing the commentators make is worth holding for a moment. One root names two kinds of inner boiling. In the verse it is the devils' push on those who turned from Allah, driving them toward what harms them. In the narration it is the Prophet's chest in prayer, stirred by weeping before his Lord. The word does not decide which of the two a heart will know. What is heating it does. That question is worth carrying into one's own prayer.",
            "bn": "তবু তাফসীরকারেরা যে জোড়াটা বেঁধে দিয়েছেন, তার সামনে একটু দাঁড়ানো যায়। একই শব্দমূল দুই রকম ভেতরের ফুটে ওঠার নাম। আয়াতে সেটা শয়তানের ঠেলা, যারা আল্লাহ থেকে মুখ ফিরিয়েছে তাদের উপর, যা ওদের ক্ষতির দিকে তাড়িয়ে নেয়। বর্ণনায় সেটা নামাযে নবী ﷺ-এর বুক, রবের সামনে কান্নায় আলোড়িত। কোন অন্তর কোনটা চিনবে, শব্দ তা ঠিক করে না। ঠিক করে, নিচে কোন আগুন জ্বলছে। প্রশ্নটা নিজের নামাযে নিয়ে যাওয়ার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Named, Nothing Licensed",
          "bn": "কারও নাম নেই, কোনো ছাড়পত্রও নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the devils' push on the disbelievers of the Prophet's own setting, who in al-'Awfi's report were incited against him and his Companions. It names no one living, and it licenses nothing against any person or community today. No reader is entitled to point at a neighbour, a rival or a people and declare them driven by devils. The very next verse, 19:84, tells the Prophet himself not to hasten against them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: নবী ﷺ-এর নিজের সময়ের কাফিরদের উপর শয়তানের ঠেলা। আওফীর বর্ণনায় সেই লোকদেরই তাঁর ও তাঁর সাহাবীদের বিরুদ্ধে উসকে দেওয়া হচ্ছিল। আয়াতে কোনো জীবিত মানুষের নাম নেই। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার ছাড়পত্রও এটা দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির দিকে আঙুল তুলে 'এদের শয়তানে চালাচ্ছে' বলার অধিকার কোনো পাঠকের নেই। ঠিক পরের আয়াত, ১৯:৮৪, স্বয়ং নবী ﷺ-কে বলে, ওদের ব্যাপারে তাড়াহুড়ো কোরো না।"
          },
          {
            "en": "What the verse does hand the reader is a mirror. As-Sa'di's line runs in both directions: the devils' authority comes through the allegiance a person gives them, and it has no hold over whoever believes and relies on his Lord. Ibn Zayd's companion verse, 43:36, places the opening in turning blind from the remembrance of the Most Merciful. So the practical reading is about my own remembrance and reliance: what keeps hurrying me, what is being shown and what hidden, and to whom I turn for refuge.",
            "bn": "আয়াতটি পাঠকের হাতে যা দেয়, তা এক আয়না। সা'দীর কথা দুদিকেই খাটে। মানুষ যে বন্ধুত্ব শয়তানকে দেয়, সেই পথেই আসে তার কর্তৃত্ব। আর যে ঈমান আনে, নিজের রবের উপর ভরসা রাখে, তার উপর সে কর্তৃত্বের কোনো জোর নেই। ইবন যায়দ যে আয়াত পাশে রেখেছেন, সেই ৪৩:৩৬ দরজা খোলার জায়গাটা দেখিয়ে দেয়: দয়াময়ের যিকির থেকে চোখ ফিরিয়ে নেওয়া। তাই কাজের পাঠটা আমার নিজের যিকির আর ভরসা নিয়ে। কোন জিনিস আমাকে তাড়া দিচ্ছে? কী দেখানো হচ্ছে, কী লুকানো হচ্ছে? আর আশ্রয়ের জন্য আমি কার কাছে ফিরি?"
          }
        ]
      }
    ]
  },
  "19:85-86": {
    "sections": [
      {
        "h": {
          "en": "One Day, Two Processions",
          "bn": "এক দিন, দুই মিছিল"
        },
        "p": [
          {
            "en": "The verses just before this told the Prophet not to be impatient with the deniers, because their days are being counted out to a fixed number (19:83 and 19:84). Here the counting ends and the Day itself arrives. In two short lines the Qur'an lays two processions side by side: the God-fearing gathered to the Most Merciful, and the criminals driven to Hell. Al-Muyassar reads the pair as one scene, one crowd brought as honoured delegations and the other driven to the Fire on foot and thirsty. Everything in the two verses turns on that single contrast.",
            "bn": "এর ঠিক আগের আয়াতগুলোতে নবী ﷺ-কে বলা হয়েছে অস্বীকারকারীদের নিয়ে তাড়াহুড়ো না করতে, কারণ তাদের দিনগুলো নির্দিষ্ট সংখ্যায় গোনা হচ্ছে (১৯:৮৩ ও ১৯:৮৪)। এখানে সেই গোনা শেষ হয়, দিন এসে যায়। মাত্র দুই লাইনে কুরআন পাশাপাশি রাখে দুই মিছিল: মুত্তাকীদের দয়াময়ের কাছে জড়ো করা হচ্ছে, আর অপরাধীদের জাহান্নামের দিকে তাড়িয়ে নেওয়া হচ্ছে। মুয়াসসার দুটোকে একসঙ্গে এক দৃশ্য হিসেবে পড়েন, এক দল আসে সম্মানিত অতিথি হয়ে, আর অন্য দলকে পায়ে হেঁটে, পিপাসার্ত অবস্থায় আগুনের দিকে তাড়ানো হয়। দুই আয়াতের সবকিছু ঘুরছে ওই একটিমাত্র বৈপরীত্যের ওপর।"
          },
          {
            "en": "The weight of each line sits on its last word. The first crowd arrives as a wafd, a delegation; the second is brought wirdan, in thirst. The two words share their sound and almost mirror each other, yet they name opposite fates. As-Sa'di opens his comment by naming exactly this: Allah is telling us the difference between the two parties, the God-fearing and the criminals. The lines do not describe two places so much as two arrivals, and the whole of a life is folded into the question of which arrival it earns.",
            "bn": "প্রতিটি লাইনের ওজন পড়েছে তার শেষ শব্দে। প্রথম দল আসে ওয়াফদ হয়ে, অর্থাৎ অতিথিদল; দ্বিতীয় দলকে আনা হয় ওয়িরদ অবস্থায়, অর্থাৎ পিপাসায়। শব্দ দুটির ধ্বনি প্রায় এক, দেখতেও যেন একে অন্যের প্রতিচ্ছবি, অথচ এরা দুই বিপরীত পরিণতির নাম। সা’দী আয়াতের ব্যাখ্যা শুরুই করেন এই কথা দিয়ে: আল্লাহ এখানে দুই দলের পার্থক্য জানাচ্ছেন, মুত্তাকী আর অপরাধী। লাইন দুটি যতটা না দুই জায়গার বর্ণনা, তার চেয়ে বেশি দুই আগমনের বর্ণনা। আর মানুষের গোটা জীবনের হিসাব এসে দাঁড়ায় একটি প্রশ্নে: সে কোন আগমনের যোগ্য হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Delegation Is",
          "bn": "অতিথিদল যাকে বলে"
        },
        "p": [
          {
            "en": "At-Tabari glosses wafd plainly: it means ar-rukban, the riders. The word is a collective, one in form but many in sense, from wafada, to arrive at someone; a people send a wafd to their commander when they dispatch a party ahead of them. Al-Baghawi reads it as jama'at, groups, the plural of wafid, one who arrives, on the pattern of rakb from rakib. Ibn Kathir fills in the picture: the wafd are those who come riding, and they will come upon noble mounts of light from the steeds of the Hereafter, arriving before the Best of those to whom delegations come.",
            "bn": "তাবারী ওয়াফদ শব্দের সোজা অর্থ দেন: আর-রুকবান, অর্থাৎ সওয়ারিরা। শব্দটি গঠনে একবচন, অর্থে বহুবচন। এসেছে ‘ওয়াফাদা’ থেকে, মানে কারও কাছে এসে পৌঁছানো। কোনো গোষ্ঠী নিজেদের আগে একটি দল পাঠিয়ে দিলে বলা হয়, তারা সেনাপতির কাছে ওয়াফদ পাঠিয়েছে। বাগাভীর মতে এর অর্থ জামাআত, অর্থাৎ দল; এটি ‘ওয়াফিদ’ (যে এসে পৌঁছায়)-এর বহুবচন, যেমন ‘রাকিব’ থেকে ‘রাকব’। ইবন কাসীর ছবিটা পূর্ণ করেন: ওয়াফদ মানে যারা সওয়ার হয়ে আসে। তারা আসবে আখিরাতের নূরের তৈরি সম্মানিত বাহনে চড়ে, আর হাজির হবে তাঁর সামনে, অতিথিদল যাঁদের কাছে যায় তাঁদের মধ্যে যিনি সর্বোত্তম।"
          },
          {
            "en": "Al-Qurtubi draws out what kind of arrival this is. One uses wafada, he says, when a person goes out to a king over a conquest or some grave matter, an envoy granted audience, not a traveller who wandered in. He adds a telling reason for the exact word: the custom of Arab delegations was to arrive bearing good news and then to wait for the ruler's gifts. So the God-fearing come as people with something to announce and a reward to expect. Ma'arif al-Qur'an keeps the same note: wafd is the word for those whom kings and princes receive with respect and honour.",
            "bn": "কুরতুবী খুলে বলেন এ কেমন আগমন। তিনি বলেন, ‘ওয়াফাদা’ শব্দ তখনই ব্যবহার হয়, যখন কেউ কোনো বিজয় বা গুরুতর বিষয়ে রাজার দরবারে হাজির হয়। এ যেন রাজদূত, দরবারে ডাক পাওয়া মানুষ, পথ হারিয়ে ঢুকে পড়া কোনো মুসাফির নয়। ঠিক এই শব্দ কেন, তার একটি অর্থবহ কারণও তিনি দেন: আরব দূতদলের রীতি ছিল সুসংবাদ নিয়ে আসা, তারপর রাজার পুরস্কারের অপেক্ষায় থাকা। তাই মুত্তাকীরা আসে শোনানোর মতো খবর হাতে নিয়ে, পুরস্কারের আশা বুকে নিয়ে। মাআরিফুল কুরআনও একই সুরে বলে: ওয়াফদ সেই শব্দ, রাজা-বাদশারা যাদের সম্মান ও মর্যাদায় বরণ করে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Received by the Merciful",
          "bn": "দয়াময়ের দরবারে বরণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes an omission in the words to the Most Merciful: the sense is to the Paradise of the Most Merciful and the abode of His honour, as when Ibrahim (AS) said, I am going to my Lord, He will guide me (37:99). No one arrives at Allah's very self; they arrive at the home of His generosity. Yet the verse names the destination by a name and not a place, and the name it chooses is ar-Rahman, the Most Merciful. The delegation of the God-fearing is received under the very attribute of mercy.",
            "bn": "কুরতুবী ‘দয়াময়ের কাছে’ কথাটায় একটি উহ্য অংশ দেখান: অর্থ হলো দয়াময়ের জান্নাতের কাছে, তাঁর সম্মানের আবাসের কাছে। যেমন ইবরাহীম (আঃ) বলেছিলেন, আমি আমার রবের দিকে চললাম, তিনি আমাকে পথ দেখাবেন (৩৭:৯৯)। কেউ আল্লাহর সত্তার কাছে গিয়ে পৌঁছায় না; তারা পৌঁছায় তাঁর দানশীলতার ঘরে। তবু আয়াত গন্তব্য বোঝাতে কোনো জায়গার নাম নেয়নি, নিয়েছে একটি নাম, আর সে নাম আর-রহমান, দয়াময়। মুত্তাকীদের অতিথিদলকে বরণ করা হয় তাঁর দয়ার গুণের ছায়াতেই।"
          },
          {
            "en": "As-Sa'di reads the honour into the details. The God-fearing, he says, are gathered honoured, dignified and magnified; their destination is the Most Merciful and their aim is al-Mannan, the Bestower. A delegate, he adds, must carry hope and a good expectation of the host he comes to, and so these come hoping for His mercy and for the winning of His gifts, turning to their Lord reassured and trusting in His grace. This surah has kept returning to the name ar-Rahman throughout; here that mercy becomes the door through which the honoured guests are led.",
            "bn": "সা’দী খুঁটিনাটির ভেতর থেকে সম্মানটা বের করে আনেন। তিনি বলেন, মুত্তাকীদের জড়ো করা হয় সম্মান, মর্যাদা আর গৌরবের সঙ্গে; তাদের গন্তব্য দয়াময়, আর লক্ষ্য আল-মান্নান, মহাদাতা। তিনি আরও বলেন, যে দূত হয়ে আসে, যাঁর কাছে আসছে তাঁর প্রতি তার মনে আশা আর সুধারণা থাকতেই হয়। তাই এরা আসে তাঁর রহমতের আশায়, তাঁর দান লাভের আশায়; রবের দিকে ফেরে প্রশান্ত মনে, তাঁর অনুগ্রহে ভরসা রেখে। এ সূরা বারবার ফিরে এসেছে আর-রহমান নামে; এখানে সেই রহমতই হয়ে ওঠে দরজা, যা দিয়ে সম্মানিত অতিথিদের ভেতরে নিয়ে যাওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mounts, and What Carries Them",
          "bn": "বাহন, আর যা বহন করে"
        },
        "p": [
          {
            "en": "The early authorities filled in the scene. Ibn Abbas said simply, riding; Abu Hurayra, on camels; Ibn Jurayj, on noble mounts. At-Tabari and Ibn Kathir both carry a fuller word from Ali: by Allah, the delegation is not gathered on their feet, nor are they driven along; rather they are brought she-camels the like of which creation has never seen, their saddles of gold and their reins of chrysolite, and they ride them until they knock at the gates of Paradise. Al-Baghawi's version adds that if the riders wish, the mounts move, and if they wish, they fly.",
            "bn": "প্রথম যুগের আলেমরা দৃশ্যটা আরও স্পষ্ট করে এঁকেছেন। ইবন আব্বাস (রাঃ) সংক্ষেপে বললেন, সওয়ার হয়ে; আবু হুরায়রা (রাঃ), উটের পিঠে; ইবন জুরাইজ, সম্মানিত বাহনে। তাবারী আর ইবন কাসীর দুজনেই আলী (রাঃ) থেকে আরও বিস্তারিত একটি কথা এনেছেন: আল্লাহর কসম, অতিথিদলকে পায়ে হাঁটিয়ে জড়ো করা হবে না, তাড়িয়েও নেওয়া হবে না; বরং তাদের জন্য আনা হবে এমন উটনী, যার মতো সৃষ্টিজগৎ কখনো দেখেনি। সেগুলোর হাওদা সোনার, লাগাম সবুজ যবরজদের। তারা তাতে চড়ে যাবে, শেষে জান্নাতের দরজায় কড়া নাড়বে। বাগাভীর বর্ণনায় আরও আছে, সওয়ারিরা চাইলে বাহন চলবে, চাইলে উড়বে।"
          },
          {
            "en": "A second image runs alongside the first. At-Tabari and al-Qurtubi report from Amr bin Qays that the believer, leaving his grave, meets a beautiful, sweet-smelling form that says, I am your righteous deed; long did you ride me in the world, so ride me now. Ma'arif al-Qur'an notes both readings, the mounts they used in worship, or their good deeds given shape. But the grading must be said. Al-Qurtubi records that Ibn al-Arabi judged this report unsound in its chain, and Ibn Kathir calls the raised form of Ali's narration very strange, holding the version stopped at Ali himself to be nearer the truth.",
            "bn": "প্রথম ছবির পাশেই চলে দ্বিতীয় একটি ছবি। তাবারী আর কুরতুবী আমর ইবন কায়স থেকে বর্ণনা করেন: মুমিন কবর থেকে বেরিয়ে এক সুন্দর, সুগন্ধি অবয়বের দেখা পায়। সে বলে: আমি তোমার নেক আমল; দুনিয়ায় তুমি অনেক দিন আমার পিঠে চড়েছ, আজ আমার পিঠে চড়ো। মাআরিফুল কুরআন দুটি ব্যাখ্যাই উল্লেখ করে: হয় দুনিয়ায় ইবাদতের কাজে ব্যবহৃত বাহন, নয়তো নেক আমলই রূপ ধরে আসবে। তবে বর্ণনাগুলোর মান কী, তাও বলা দরকার। কুরতুবী লেখেন, ইবনুল আরাবী এ বর্ণনাকে সনদের দিক থেকে দুর্বল বলেছেন। আর ইবন কাসীর আলী (রাঃ)-এর বর্ণনার মারফূ‘ রূপটিকে খুবই গরীব বলেন; যে রূপটি আলী (রাঃ)-র নিজের কথা হিসেবে থেমে আছে, সেটিকেই তিনি সত্যের বেশি কাছাকাছি মনে করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Parched, and Driven",
          "bn": "পিপাসার্ত, তাড়িত"
        },
        "p": [
          {
            "en": "The second line turns to the criminals. Where the God-fearing are gathered, these are driven, the verb being sawq, the herding of animals. Ibn Kathir writes that the criminals, who denied the messengers and opposed them, are driven violently to the Fire, and that wirdan means parched and thirsting for drink, a reading he traces to Ata', Ibn Abbas, Mujahid, al-Hasan, Qatada and others. Al-Muyassar renders the whole line to match: driven to the Fire on foot and thirsty. No mounts, no reception, no reins of emerald, only the goad from behind.",
            "bn": "দ্বিতীয় লাইন ফেরে অপরাধীদের দিকে। যেখানে মুত্তাকীদের জড়ো করা হয়, সেখানে এদের তাড়ানো হয়। ক্রিয়াটি ‘সাওক’, পশু হাঁকানোর শব্দ। ইবন কাসীর লেখেন, যে অপরাধীরা রাসূলদের অস্বীকার করেছে ও তাঁদের বিরোধিতা করেছে, তাদের কঠোরভাবে আগুনের দিকে তাড়ানো হবে, আর ‘ওয়িরদ’ মানে তৃষ্ণার্ত, পানির জন্য কাতর। এই ব্যাখ্যা তিনি এনেছেন আতা, ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান, কাতাদা প্রমুখের সূত্রে। মুয়াসসারও গোটা লাইনটার অর্থ করেছে সেভাবেই: পায়ে হেঁটে, পিপাসার্ত অবস্থায় আগুনের দিকে তাড়ানো। কোনো বাহন নেই, বরণ নেই, যবরজদের লাগাম নেই, শুধু পেছন থেকে হাঁকানি।"
          },
          {
            "en": "The word wird belongs to warada, to go down to water; a wird is the drove brought to a watering-place and the drink they come for. So the two words together draw one scene out of the herd: cattle driven, parched, down to a pool. But here the pool is Hell, and there is nothing in it to drink. The thirst the verse names is not relieved at the end of the driving; it is where the driving leads. The honoured guests arrive to be given; the driven arrive already in want, and find only want.",
            "bn": "‘ওয়িরদ’ শব্দ এসেছে ‘ওয়ারাদা’ থেকে, যার মানে পানির ঘাটে নামা; ওয়িরদ মানে পানির দিকে হাঁকিয়ে নেওয়া পশুপাল আর যে পানির জন্য তারা আসে। তাই দুটি শব্দ মিলে একটাই দৃশ্য আঁকে পশুপালের: তৃষ্ণার্ত গরু-বাছুরকে হাঁকিয়ে নেওয়া হচ্ছে জলাশয়ের দিকে। কিন্তু এখানে সেই জলাশয় জাহান্নাম, আর তাতে পান করার কিছু নেই। আয়াত যে তৃষ্ণার কথা বলে, তা হাঁকানির শেষে মেটে না; বরং সেই তৃষ্ণাই হাঁকানির গন্তব্য। সম্মানিত অতিথিরা আসে দান পেতে; আর তাড়িত দল আসে আগে থেকেই অভাব নিয়ে, শেষে অভাবই পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words, Two Ends",
          "bn": "দুই শব্দ, দুই পরিণতি"
        },
        "p": [
          {
            "en": "Set the two closing words next to each other and the Qur'an's economy shows. Wafd and wird share their consonant frame and their idea, both being a coming, an arrival at a destination, yet one names the highest honour and the other the lowest disgrace. The God-fearing come as envoys to a generous King; the criminals come as thirsting beasts to a dry pool. Two rhyming syllables carry two eternities. Nothing between them is described, because the verse's whole point is the fork itself: one road up, one road down, and no third.",
            "bn": "দুই লাইনের শেষ শব্দ দুটি পাশাপাশি রাখলেই কুরআনের সংক্ষিপ্ততা ধরা পড়ে। ওয়াফদ আর ওয়িরদ, দুটোর ব্যঞ্জনবর্ণের কাঠামো একই, ভাবও একই: দুটোই আগমন, কোনো গন্তব্যে গিয়ে পৌঁছানো। অথচ একটি সর্বোচ্চ সম্মানের নাম, অন্যটি চরম অপমানের। মুত্তাকীরা আসে দয়ালু রাজার দরবারে দূত হয়ে; অপরাধীরা আসে শুকনো জলাশয়ে তৃষ্ণার্ত পশুর মতো। ছন্দ মেলানো দুটি শব্দে ধরা আছে দুটি অনন্ত জীবন। এ দুইয়ের মাঝখানে আর কিছুর বর্ণনা নেই, কারণ আয়াতের পুরো কথাই এই দুই ভাগ হয়ে যাওয়া পথ: একটি পথ ওপরে, একটি নিচে, তৃতীয় কোনো পথ নেই।"
          },
          {
            "en": "Ibn Kathir reads these lines as the answer to a question raised earlier in the surah. When the deniers mocked the believers, they boasted, which of the two parties is better in standing and finer in assembly? (19:73). Here the assembly is shown. The party that seemed lowly in the world is gathered as a delegation to the Most Merciful; the party that boasted of its standing is driven, parched, to the Fire. The comparison the deniers made in pride is made again on that Day, and the verdict is reversed. Their boasted honour comes to nothing; the believers who seemed nothing arrive on mounts of light.",
            "bn": "ইবন কাসীর এ লাইনগুলোকে পড়েন সূরার আগের এক প্রশ্নের জবাব হিসেবে। অস্বীকারকারীরা যখন মুমিনদের নিয়ে ঠাট্টা করত, তখন গর্ব করে বলত: দুই দলের মধ্যে কোনটি মর্যাদায় ভালো আর মজলিসে সুন্দর? (১৯:৭৩)। এখানে সেই মজলিস দেখিয়ে দেওয়া হলো। দুনিয়ায় যে দলকে নিচু মনে হতো, তাদের অতিথিদল করে দয়াময়ের কাছে জড়ো করা হয়; আর যে দল নিজের মর্যাদা নিয়ে গর্ব করত, তাদের তৃষ্ণার্ত অবস্থায় আগুনের দিকে তাড়ানো হয়। অস্বীকারকারীরা অহংকারে যে তুলনা টেনেছিল, সেদিন সেই তুলনাই আবার হয়, আর রায় উল্টে যায়। তাদের গর্বের সম্মান সেদিন কোনো কাজে আসে না; আর যে মুমিনদের তুচ্ছ মনে হতো, তারা আসে নূরের বাহনে চড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sound Report Says",
          "bn": "সহীহ বর্ণনা যা বলে"
        },
        "p": [
          {
            "en": "Much of the mounted imagery reaches us through reports the commentators themselves flag as weak, so it is worth naming what stands on firm ground. Al-Qurtubi reconciles the mounts with a sound hadith about the gathering itself. Aisha reported that the Messenger of Allah said, the people will be gathered barefoot, naked and uncircumcised; she asked whether men and women would look at one another, and he answered that the matter will be too grave for that to concern them (Sahih al-Bukhari 6527). This is authentic, but it describes the general gathering, not the honoured delegation in particular.",
            "bn": "বাহনে চড়ে আসার এসব ছবির বেশির ভাগই এসেছে এমন বর্ণনার মাধ্যমে, যেগুলোকে তাফসীরকারেরা নিজেরাই দুর্বল বলেছেন। তাই কোনটা মজবুত ভিত্তির ওপর দাঁড়িয়ে, তা বলে রাখা ভালো। কুরতুবী এই বাহনের কথা মেলান হাশর নিয়ে একটি সহীহ হাদিসের সঙ্গে। আয়েশা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: মানুষকে জড়ো করা হবে খালি পায়ে, বিবস্ত্র, খতনাহীন অবস্থায়। আয়েশা জানতে চাইলেন, নারী-পুরুষ কি তখন একে অন্যের দিকে তাকাবে? জবাবে তিনি বললেন, সেদিনের অবস্থা এত কঠিন হবে যে সেদিকে কারও খেয়ালই থাকবে না (সহীহ বুখারী ৬৫২৭)। হাদিসটি সহীহ, তবে এতে সাধারণ হাশরের কথা বলা হয়েছে, বিশেষ করে সম্মানিত অতিথিদলের কথা নয়।"
          },
          {
            "en": "Al-Qurtubi's reading joins the two: the God-fearing leave their graves barefoot and bare like everyone else, and are given the mounts and the robes at the standing-place, once the reckoning is under way, not before. On the honoured arrival itself, no fully sound hadith is quoted whole; the vivid narrations of she-camels and gold saddles are graded weak, or very strange, by the very scholars who record them. That does not empty the verse, since the wafd and the honour are the Qur'an's own words; but it keeps the picture inside the plain sense and off the unverified detail.",
            "bn": "কুরতুবী দুটোকে এভাবে মেলান: মুত্তাকীরাও সবার মতোই কবর থেকে বের হবে খালি পায়ে, খালি গায়ে; বাহন আর পোশাক তাদের দেওয়া হবে হাশরের ময়দানে, হিসাব শুরু হওয়ার পর, তার আগে নয়। সম্মানিত এই আগমন নিয়ে পুরোপুরি সহীহ কোনো হাদিস পূর্ণাঙ্গ আকারে উদ্ধৃত হয়নি। উটনী আর সোনার হাওদার প্রাণবন্ত বর্ণনাগুলো যাঁরা লিপিবদ্ধ করেছেন, তাঁরাই সেগুলোকে দুর্বল কিংবা খুবই গরীব বলেছেন। এতে আয়াতের কথা ফাঁপা হয়ে যায় না, কারণ ওয়াফদ আর সম্মান তো খোদ কুরআনের শব্দ। তবে ছবিটা আয়াতের সরল অর্থের মধ্যেই রাখতে হয়, যাচাই না হওয়া খুঁটিনাটিতে যাওয়া চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Crowd, and When",
          "bn": "কোন দল, আর কখন"
        },
        "p": [
          {
            "en": "One thing must be said plainly. This verse sorts humankind on the Day of Resurrection into the God-fearing and the criminals, and describes what each group meets there. It licenses nothing against any living person or community. It names no one now, appoints no one to Hell in this life, and hands no reader the right to place another person in the driven crowd. The criminals here are those who, on that Day, are shown to have denied and opposed the messengers; who ends where is Allah's judgement, not a label anyone may pin on a neighbour today.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এ আয়াত কিয়ামতের দিন মানুষকে দুই ভাগে ভাগ করে, মুত্তাকী আর অপরাধী, আর বলে সেখানে কোন দল কী পাবে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এখানে এখনকার কারও নাম নেই; এ জীবনে কাউকে জাহান্নামি সাব্যস্ত করা হয়নি; আর কোনো পাঠককে এ অধিকার দেওয়া হয়নি যে সে অন্য কাউকে তাড়িত দলে ঢুকিয়ে দেবে। এখানে অপরাধী তারা, সেদিন যাদের সম্পর্কে প্রমাণ হবে যে তারা রাসূলদের অস্বীকার ও বিরোধিতা করেছিল। কার শেষ ঠিকানা কোথায়, সেটা আল্লাহর ফয়সালা; আজ কেউ প্রতিবেশীর গায়ে সেই তকমা সেঁটে দিতে পারে না।"
          },
          {
            "en": "What the verse hands the living is not a verdict but a question. Two arrivals are set out, and the only thing that separates them is what a person carried before the Day, taqwa kept, or messengers denied. The number of one's days is being counted down quietly, as the line before this said, and the mount for the honoured arrival is being saddled now, in each duty kept and each wrong left behind. The next verse will turn to who may speak for whom on that Day; this one asks only which of the two crowds today's living is joining.",
            "bn": "জীবিতদের হাতে আয়াত কোনো রায় দেয় না, একটা প্রশ্ন তুলে দেয়। দুটি আগমন সাজিয়ে রাখা হলো, আর এদের আলাদা করে কেবল একটা জিনিস: সেই দিনের আগে মানুষ কী সঙ্গে নিয়ে এসেছে, তাকওয়া ধরে রেখেছে, নাকি রাসূলদের অস্বীকার করেছে। আগের আয়াতে যেমন বলা হয়েছে, মানুষের দিনগুলো চুপচাপ গোনা হচ্ছে, কমে আসছে। আর সম্মানিত সেই আগমনের বাহন সাজানো হচ্ছে এখনই, প্রতিটি দায়িত্ব পালনে, প্রতিটি অন্যায় ছেড়ে দেওয়ায়। পরের আয়াত বলবে সেদিন কে কার হয়ে কথা বলতে পারবে; এ আয়াত শুধু জিজ্ঞেস করে, আজকের জীবিত মানুষ দুই দলের কোনটিতে গিয়ে মিশছে।"
          }
        ]
      }
    ]
  },
  "19:87": {
    "sections": [
      {
        "h": {
          "en": "Owning No Say on That Day",
          "bn": "সেদিন কারও হাতে নেই"
        },
        "p": [
          {
            "en": "La yamlikuna ash-shafa'ata: they will not own intercession. The line follows straight on from the two processions of 19:85 and 19:86, and at-Tabari ties it to that Day: these disbelievers will not hold intercession when the God-fearing are gathered to Him as a delegation and the people of faith intercede for each other before Allah. The verb is yamlikuna, to own or to control, and as-Sa'di presses on it: intercession is not their possession, and they have no share of it at all.",
            "bn": "লা ইয়ামলিকূনাশ শাফাআতা: তারা সুপারিশের মালিক হবে না। ১৯:৮৫ ও ১৯:৮৬ আয়াতের দুই মিছিলের ঠিক পরেই এই কথা, আর তাবারী একে সোজাসুজি সেই দিনের সঙ্গে জুড়ে দেন। যখন মুত্তাকীদের প্রতিনিধিদল হিসেবে আল্লাহর কাছে জড়ো করা হবে, আর ঈমানদারেরা আল্লাহর কাছে পরস্পরের জন্য সুপারিশ করবে, তখন এই কাফিররা সুপারিশের কোনো অধিকার পাবে না। ক্রিয়াটি ইয়ামলিকূন, মানে মালিক হওয়া, নিজের এখতিয়ারে রাখা। সা'দী এই শব্দের উপরই জোর দেন: সুপারিশ তাদের সম্পত্তি নয়, তাতে তাদের কোনো ভাগই নেই।"
          },
          {
            "en": "As-Sa'di finishes the thought: intercession belongs to Allah, and he cites qul lillahi ash-shafa'atu jami'a, say: to Allah belongs all intercession (39:44). Ibn Kathir reads the same negation from the side of those who need it: they will have no one to intercede for them, as the believers intercede for each other. Beside it he sets the confession the Qur'an gives the people of the Fire: so now we have no intercessors, nor any devoted friend (26:100 and 26:101).",
            "bn": "সা'দী কথাটা শেষ করেন এভাবে: সুপারিশ আল্লাহর। প্রমাণ হিসেবে আনেন কুল লিল্লাহিশ শাফাআতু জামীআ, বলুন, সমস্ত সুপারিশ আল্লাহরই (৩৯:৪৪)। ইবন কাসীর একই নাকচকে দেখেন যাদের সুপারিশ দরকার, তাদের দিক থেকে। তাদের হয়ে সুপারিশ করার কেউ থাকবে না, যেমন ঈমানদারেরা পরস্পরের জন্য করবে। পাশে তিনি রাখেন জাহান্নামিদের সেই স্বীকারোক্তি, যা কুরআন তাদের মুখে দিয়েছে: আমাদের কোনো সুপারিশকারী নেই, কোনো অন্তরঙ্গ বন্ধুও নেই (২৬:১০০ ও ২৬:১০১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hands Are Empty",
          "bn": "কাদের হাত খালি"
        },
        "p": [
          {
            "en": "Who, then, are they? At-Tabari, the Muyassar and al-Qurtubi's first reading answer: the disbelievers. Al-Qurtubi ties that reading back to 19:81, where they took gods besides Allah as a source of honour. On it, no intercession by the idol-worshippers will be accepted for anyone, nor any by the idols, and no one's intercession for them will avail them, as in fa-ma tanfa'uhum shafa'atu ash-shafi'in, the intercession of intercessors will not benefit them (74:48). What became of those gods was the subject of 19:82; this verse adds only the word on intercession.",
            "bn": "তাহলে 'তারা' কারা? তাবারী, মুয়াসসার আর কুরতুবীর প্রথম ব্যাখ্যা একই উত্তর দেয়: কাফিররা। কুরতুবী এই ব্যাখ্যাকে জুড়ে দেন ১৯:৮১ আয়াতের সঙ্গে, যেখানে তারা আল্লাহকে বাদ দিয়ে অন্য ইলাহ গ্রহণ করেছিল নিজেদের মর্যাদার উৎস বানাতে। এ পাঠে মূর্তিপূজকদের কোনো সুপারিশ কারও জন্য কবুল হবে না, মূর্তিগুলোর সুপারিশও না। তাদের জন্য কারও সুপারিশও তাদের কাজে আসবে না, যেমন বলা হয়েছে ফামা তানফাউহুম শাফাআতুশ শাফিঈন, সুপারিশকারীদের সুপারিশ তাদের কোনো উপকারে আসবে না (৭৪:৪৮)। ওই ইলাহগুলোর পরিণতি ১৯:৮২ আয়াতের বিষয়। এ আয়াত তাতে শুধু সুপারিশের কথাটুকু যোগ করে।"
          },
          {
            "en": "Al-Qurtubi then opens a wider reading. Al-mujrimin, the criminals driven to Hell in the verse before, takes in both the disbelievers and the disobedient. On that view none of them owns intercession except the disobedient believers, who have it in the sense that others intercede for them. He supports this with a report in which the Prophet keeps interceding until he asks for those who said la ilaha illa Allah, and says Muslim recorded it in meaning. He gives a summary, not the wording, so it is not quoted here.",
            "bn": "এরপর কুরতুবী আরও বিস্তৃত একটি পাঠ খোলেন। আগের আয়াতে জাহান্নামের দিকে হাঁকিয়ে নেওয়া আল-মুজরিমীন, অর্থাৎ অপরাধীরা, শব্দটির মধ্যে কাফির আর নাফরমান দুই দলই পড়ে। এ দৃষ্টিতে তাদের কেউ সুপারিশের মালিক নয়, তবে নাফরমান মুমিনরা ছাড়া। তারা এর মালিক এই অর্থে যে অন্যরা তাদের হয়ে সুপারিশ করবে। এর সমর্থনে তিনি এমন এক বর্ণনা আনেন, যেখানে নবী ﷺ সুপারিশ করতেই থাকেন, শেষে লা ইলাহা ইল্লাল্লাহ বলেছে এমন মানুষদের জন্য অনুমতি চান। কুরতুবী বলেন, মুসলিম অর্থগতভাবে এটি বর্ণনা করেছেন। তিনি মূল শব্দ দেননি, দিয়েছেন সারকথা। তাই এখানে তা উদ্ধৃত করা হলো না।"
          },
          {
            "en": "A third reading, introduced by al-Qurtubi with it is said, takes the subject as everyone gathered, the God-fearing and the criminals alike: no one holds intercession except the covenant-holder, meaning when Allah gives him leave. He points to man dha alladhi yashfa'u 'indahu illa bi-idhnihi, who could intercede with Him except by His leave? (2:255). So the pronoun is read three ways: the disbelievers, the criminals of every kind, or all who are gathered. The commentators set the three side by side, and so does this page.",
            "bn": "তৃতীয় একটি পাঠ কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে। এতে 'তারা' মানে জড়ো হওয়া সবাই, মুত্তাকী ও অপরাধী নির্বিশেষে: অঙ্গীকারধারী ছাড়া কেউই সুপারিশের মালিক নয়, অর্থাৎ যখন আল্লাহ তাকে অনুমতি দেন। এখানে তিনি ইশারা করেন মান যাল্লাযী ইয়াশফাউ ইনদাহু ইল্লা বিইযনিহ আয়াতের দিকে: কে আছে যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? (২:২৫৫)। ফলে সর্বনামটির তিনটি পাঠ পাওয়া যায়: কাফিররা, সব ধরনের অপরাধী, অথবা জড়ো হওয়া সবাই। তাফসীরকারেরা তিনটিকে পাশাপাশি রেখেছেন, এ লেখাও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Exception, Two Grammars",
          "bn": "এক ব্যতিক্রম, দুই ব্যাকরণ"
        },
        "p": [
          {
            "en": "Then comes illa man ittakhadha 'inda ar-Rahmani 'ahda, except whoever has taken a covenant with the Most Merciful. Ibn Kathir calls it a disconnected exception, meaning: but whoever took a covenant with the Most Merciful. Al-Qurtubi gives that reading first, as excepting a thing from outside its kind: the covenant-holders, who are not among the disbelievers, are the ones who intercede. He then records a second grammar, in which man replaces the subject of yamlikuna: no one holds intercession with Allah except the covenant-holder, and the exception is connected.",
            "bn": "এরপর আসে ইল্লা মানিত তাখাযা ইনদার রাহমানি আহদা: তবে সে ছাড়া, যে দয়াময়ের কাছ থেকে অঙ্গীকার নিয়েছে। ইবন কাসীর একে বলেন বিচ্ছিন্ন ব্যতিক্রম, যার মানে: বরং যে দয়াময়ের কাছ থেকে অঙ্গীকার নিয়েছে। কুরতুবীও প্রথমে এই পাঠটি দেন, ভিন্ন জাতের জিনিসকে বাদ দেওয়া হিসেবে। অঙ্গীকারধারীরা কাফিরদের দলের নয়, আর সুপারিশ করবে তারাই। তারপর তিনি আরেকটি ব্যাকরণ উল্লেখ করেন, যেখানে মান শব্দটি ইয়ামলিকূন ক্রিয়ার কর্তার জায়গায় বসে। তখন অর্থ দাঁড়ায়: আল্লাহর কাছে অঙ্গীকারধারী ছাড়া কেউই সুপারিশের মালিক নয়। এখানে ব্যতিক্রমটি যুক্ত।"
          },
          {
            "en": "At-Tabari shows that the choice of grammar hangs on the choice of subject. If they do not own intercession is said of the criminals, man is a disconnected exception and the meaning is: they do not own it, but whoever took a covenant with the Most Merciful owns it. Whoever reads it instead as except for whoever took a covenant must make the God-fearing the subject. Then the sense becomes: the delegation gathered to the Most Merciful will hold no intercession except on behalf of those who took a covenant.",
            "bn": "তাবারী দেখান, কোন ব্যাকরণ নেওয়া হবে তা নির্ভর করে কর্তা কে, তার উপর। 'তারা সুপারিশের মালিক নয়' কথাটি যদি অপরাধীদের সম্পর্কে হয়, তবে মান বিচ্ছিন্ন ব্যতিক্রম। তখন অর্থ হয়: তারা এর মালিক নয়, বরং যে দয়াময়ের কাছ থেকে অঙ্গীকার নিয়েছে, সে-ই এর মালিক। আর কেউ যদি পড়েন 'তবে তার জন্য, যে অঙ্গীকার নিয়েছে', তাহলে তাঁকে মুত্তাকীদেরই কর্তা ধরতে হবে। তখন অর্থ দাঁড়ায়: দয়াময়ের কাছে প্রতিনিধিদল হয়ে আসা মানুষেরা কেবল অঙ্গীকারধারীদের পক্ষেই সুপারিশ করতে পারবে।"
          },
          {
            "en": "In the first grammar the covenant-holder intercedes; in the second, he is interceded for. Al-Baghawi keeps both in view. After glossing the covenant as la ilaha illa Allah, he gives, as it is said, that intercessors intercede only for those with a covenant, the believers, citing wa la yashfa'una illa li-mani irtada, they do not intercede except for whom He approves (21:28). Then, again as it is said: none intercedes but the believer who testified there is no god but Allah.",
            "bn": "প্রথম ব্যাকরণে অঙ্গীকারধারী নিজে সুপারিশকারী, দ্বিতীয়টিতে তার জন্যই সুপারিশ করা হবে। বাগাভী দুটোকেই সামনে রাখেন। অঙ্গীকারের ব্যাখ্যা লা ইলাহা ইল্লাল্লাহ দিয়ে দেওয়ার পর তিনি 'বলা হয়' কথাটি দিয়ে আনেন: সুপারিশকারীরা কেবল অঙ্গীকারধারীদের, অর্থাৎ মুমিনদের জন্য সুপারিশ করবে। প্রমাণ হিসেবে আনেন ওয়া লা ইয়াশফাঊনা ইল্লা লিমানির তাদা, যাকে তিনি পছন্দ করেন, তার ছাড়া আর কারও জন্য তারা সুপারিশ করে না (২১:২৮)। তারপর আবার 'বলা হয়' দিয়ে: লা ইলাহা ইল্লাল্লাহর সাক্ষ্য দেওয়া মুমিন ছাড়া কেউ সুপারিশ করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Testimony and Its Rights",
          "bn": "সাক্ষ্য ও তার হক"
        },
        "p": [
          {
            "en": "What, then, is the 'ahd, the covenant? The first answer the commentators give comes from Ibn Abbas (RA), relayed through 'Ali ibn Abi Talhah by both at-Tabari and Ibn Kathir. The covenant is the testimony that there is no god but Allah, that a person disowns before Allah any power and strength of his own, and that he hopes in none but Allah. Al-Qurtubi gives the short form from Ibn Abbas, that the covenant is la ilaha illa Allah, and the longer form from Muqatil and Ibn Abbas together.",
            "bn": "তাহলে আহদ, অর্থাৎ অঙ্গীকার, কী? তাফসীরকারেরা প্রথম যে উত্তর আনেন, তা ইবন আব্বাস (রাঃ) থেকে। তাবারী ও ইবন কাসীর দুজনেই তা আনেন আলী ইবন আবী তালহার সূত্রে। অঙ্গীকার হলো এই সাক্ষ্য যে আল্লাহ ছাড়া কোনো ইলাহ নেই। সঙ্গে মানুষ আল্লাহর সামনে নিজের সব শক্তি-সামর্থ্যের দাবি ছেড়ে দেয়, আর আল্লাহ ছাড়া কারও কাছে কিছু আশা করে না। কুরতুবী ইবন আব্বাস (রাঃ) থেকে সংক্ষিপ্ত রূপটি দেন: অঙ্গীকার হলো লা ইলাহা ইল্লাল্লাহ। দীর্ঘ রূপটি দেন মুকাতিল ও ইবন আব্বাস (রাঃ) দুজনের নামে।"
          },
          {
            "en": "Others in at-Tabari's chains widen it. Ibn Jurayj says the covenant is righteous deeds. Qatada says it is obedience to Him. At-Tabari's own wording joins them: the covenant is faith in Allah, belief in His Messenger, acknowledging what he brought, and acting on what He commanded. Ibn Kathir keeps the testimony at the centre and adds standing by what it requires. The early answers differ in emphasis more than in substance: a word that is said, and a life that answers to it.",
            "bn": "তাবারীর অন্য সনদগুলোতে কেউ কেউ অর্থটাকে আরও ছড়িয়ে দেন। ইবন জুরাইজ বলেন, অঙ্গীকার হলো নেক আমল। কাতাদা বলেন, তাঁর আনুগত্য। তাবারী নিজের ভাষায় এগুলো একসঙ্গে বাঁধেন: অঙ্গীকার মানে আল্লাহর প্রতি ঈমান, তাঁর রাসূলকে সত্য বলে মানা, তিনি যা এনেছেন তা স্বীকার করা, আর আল্লাহ যা আদেশ করেছেন সে অনুযায়ী আমল করা। ইবন কাসীর সাক্ষ্যকেই কেন্দ্রে রাখেন, সঙ্গে জুড়ে দেন তার দাবিগুলো পালনের কথা। প্রথম যুগের এসব উত্তরের ফারাক মূলত জোরের জায়গায়, মর্মে নয়। একটা কথা যা মুখে বলা হয়, আর একটা জীবন যা সেই কথার জবাব দেয়।"
          },
          {
            "en": "Al-Qurtubi gathers it into a single phrase: 'ahd is a comprehensive word for faith and all the good deeds by which a person reaches the rank of those who intercede. He also links it to the man who said he would surely be given wealth and children (19:77) and was asked, has he looked into the unseen, or has he taken a covenant with the Most Merciful? (19:78). Ma'arif al-Qur'an, citing Ruh al-Ma'ani, adds that some took the covenant to mean committing the Qur'an to memory.",
            "bn": "কুরতুবী সবটা এক কথায় গুছিয়ে দেন: আহদ এমন এক ব্যাপক শব্দ, যার মধ্যে আছে ঈমান আর সেই সব নেক আমল, যা দিয়ে মানুষ সুপারিশকারীদের মর্যাদায় পৌঁছায়। তিনি একে সেই লোকের প্রসঙ্গের সঙ্গেও যুক্ত করেন, যে বলেছিল তাকে অবশ্যই ধন আর সন্তান দেওয়া হবে (১৯:৭৭)। তাকে প্রশ্ন করা হয়েছিল: সে কি অদৃশ্য দেখে ফেলেছে, নাকি দয়াময়ের কাছ থেকে কোনো অঙ্গীকার নিয়েছে? (১৯:৭৮)। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে যোগ করে, কেউ কেউ অঙ্গীকার বলতে কুরআন মুখস্থ করা বুঝেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Faith Is Named a Covenant",
          "bn": "ঈমানের নাম কেন অঙ্গীকার"
        },
        "p": [
          {
            "en": "As-Sa'di asks why faith is called a covenant at all, and answers from the other side of the bond. Allah named faith in Him and following His messengers a covenant because He pledged, in His books and on the tongues of His messengers, a fine reward for whoever follows them. The servant's faith is half the bond; Allah's promise is the rest. The believer who followed is among those Allah approves, and intercession reaches him.",
            "bn": "ঈমানকে অঙ্গীকার বলা হলো কেন, সা'দী এই প্রশ্ন তোলেন, আর উত্তর দেন বন্ধনের অপর প্রান্ত থেকে। আল্লাহ তাঁর প্রতি ঈমান আর রাসূলদের অনুসরণকে অঙ্গীকার নাম দিয়েছেন, কারণ তিনি নিজের কিতাবগুলোতে আর রাসূলদের মুখে কথা দিয়েছেন: যে তাঁদের অনুসরণ করবে, তার জন্য আছে সুন্দর প্রতিদান। বান্দার ঈমান বন্ধনের অর্ধেক, বাকিটা আল্লাহর প্রতিশ্রুতি। যে ঈমান এনে অনুসরণ করেছে, সে তাদের একজন যাদের আল্লাহ পছন্দ করেছেন, সুপারিশ তার কাছে পৌঁছাবে।"
          },
          {
            "en": "Notice where the covenant is held: 'inda ar-Rahman, with the Most Merciful, the name that runs through this passage, from the delegation gathered to the Most Merciful (19:85) to the answer to the claim of a son (19:88 to 19:93). A covenant kept with the Most Merciful is not a credit banked. The very report from Ibn Abbas that defines it includes disowning any power and strength of his own and hoping in Allah alone. Its holder has handed his case over; he has not built it himself.",
            "bn": "খেয়াল করুন, অঙ্গীকার রাখা হয়েছে কোথায়: ইনদার রাহমান, দয়াময়ের কাছে। এই নাম গোটা অংশজুড়ে ফিরে ফিরে আসে, দয়াময়ের কাছে প্রতিনিধিদল জড়ো হওয়ার কথা থেকে (১৯:৮৫) সন্তান দাবির জবাব পর্যন্ত (১৯:৮৮ থেকে ১৯:৯৩)। দয়াময়ের কাছে রাখা অঙ্গীকার এমন কোনো সঞ্চয় নয়, যা মানুষ নিজের নামে জমা করে। ইবন আব্বাস (রাঃ)-এর যে বর্ণনা এর সংজ্ঞা দেয়, তাতেই আছে নিজের শক্তি-সামর্থ্যের দাবি ছেড়ে দেওয়া আর শুধু আল্লাহর কাছে আশা রাখা। অঙ্গীকারধারী নিজের মামলা আল্লাহর হাতে সঁপে দিয়েছে, নিজে তা সাজিয়ে তোলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Covenant Put Into Words",
          "bn": "অঙ্গীকারের ভাষা"
        },
        "p": [
          {
            "en": "Ibn Kathir relays from Ibn Abi Hatim, by a chain to al-Aswad ibn Yazid, that Abdullah ibn Mas'ud (RA) recited this verse and said: take a covenant with Allah, for on the Day of Resurrection Allah will say, let whoever has a covenant with Allah stand. Asked to teach it, he said: say, O Allah, Originator of the heavens and the earth, Knower of the unseen and the seen, I make a covenant with You in this worldly life: if You leave me to my deeds, You bring me near to evil and far from good, and I trust in nothing but Your mercy.",
            "bn": "ইবন কাসীর ইবন আবী হাতিম থেকে আল-আসওয়াদ ইবন ইয়াযীদ পর্যন্ত সনদে বর্ণনা আনেন। আবদুল্লাহ ইবন মাসউদ (রাঃ) এই আয়াত তিলাওয়াত করে বললেন, আল্লাহর কাছে অঙ্গীকার নিয়ে রাখো। কারণ কিয়ামতের দিন আল্লাহ বলবেন, যার আল্লাহর কাছে অঙ্গীকার আছে, সে দাঁড়াক। লোকেরা শিখিয়ে দিতে বললে তিনি বললেন, এভাবে বলো: হে আল্লাহ, আসমান ও জমিনের স্রষ্টা, গোপন ও প্রকাশ্যের জ্ঞানী, এই দুনিয়ার জীবনে আমি আপনার কাছে অঙ্গীকার করছি। আপনি যদি আমাকে আমার আমলের হাতে ছেড়ে দেন, তবে আমাকে মন্দের কাছে আর কল্যাণ থেকে দূরে নিয়ে যাবেন। আমি আপনার রহমত ছাড়া আর কিছুর উপর ভরসা করি না।"
          },
          {
            "en": "It closes: so make for me a covenant with You that You will fulfil for me on the Day of Resurrection; You do not break the promise. Al-Mas'udi adds from al-Qasim that Ibn Mas'ud would join to it: fearing, seeking refuge, asking forgiveness, in awe and longing toward You. In Ibn Kathir this is Ibn Mas'ud's own teaching, and he gives it no grading. Al-Qurtubi gives a longer version as heard from the Prophet, with no chain or source. Neither grades it, so it stands here as a supplication they relay, not as a sound hadith.",
            "bn": "দোয়াটি শেষ হয় এভাবে: অতএব আপনার কাছে আমার জন্য এমন এক অঙ্গীকার রাখুন, যা কিয়ামতের দিন আপনি আমাকে পূর্ণ করে দেবেন। নিশ্চয়ই আপনি প্রতিশ্রুতি ভঙ্গ করেন না। আল-মাসঊদী আল-কাসিম থেকে যোগ করেন, ইবন মাসউদ (রাঃ) এর সঙ্গে জুড়ে দিতেন: ভীত, আশ্রয়প্রার্থী, ক্ষমাপ্রার্থী, ভয় ও আকাঙ্ক্ষা নিয়ে আপনার দিকে ফেরা। ইবন কাসীরের কাছে এটি ইবন মাসউদ (রাঃ)-এর নিজের শিক্ষা, এর কোনো মান তিনি বলেননি। কুরতুবী এর দীর্ঘ একটি রূপ আনেন নবী ﷺ থেকে শোনা কথা হিসেবে, কিন্তু কোনো সনদ বা উৎস দেননি। কেউই এর মান বলেননি, তাই এখানে এটি তাঁদের বর্ণিত দোয়া হিসেবেই থাকছে, সহীহ হাদীস হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers Speaking for Believers",
          "bn": "মুমিনের জন্য মুমিনের সুপারিশ"
        },
        "p": [
          {
            "en": "Behind the negation stands something the commentators take as given: on that Day the believers will intercede for each other. At-Tabari and Ibn Kathir say so, and Ibn Jurayj says it outright: the believers on that Day are intercessors for each other. Qatada read the verse with on that Day intercession will not benefit except whom the Most Merciful permits and whose word He approves (20:109), so that people would know Allah lets the believers intercede for each other. Al-Qurtubi adds that the reports are mutually supporting: people of virtue, knowledge and righteousness will intercede and be granted it.",
            "bn": "এই নাকচের পেছনে এমন এক কথা আছে, যা তাফসীরকারেরা স্বতঃসিদ্ধ ধরে নেন: সেদিন মুমিনরা পরস্পরের জন্য সুপারিশ করবে। তাবারী ও ইবন কাসীর এ কথা বলেন, আর ইবন জুরাইজ সরাসরি বলেন, সেদিন মুমিনরা পরস্পরের সুপারিশকারী। কাতাদা আয়াতটি পড়েন আরেকটি আয়াতের পাশে রেখে: সেদিন কারও সুপারিশ কাজে আসবে না, তবে দয়াময় যাকে অনুমতি দেন আর যার কথায় তিনি সন্তুষ্ট (২০:১০৯)। তাঁর মতে এটা এজন্য, যাতে মানুষ জানে আল্লাহ মুমিনদের পরস্পরের পক্ষে সুপারিশ করতে দেবেন। কুরতুবী যোগ করেন, বহু বর্ণনা একে অন্যকে সমর্থন করে: মর্যাদাবান, জ্ঞানী ও নেককার মানুষেরা সুপারিশ করবে, আর তাদের সুপারিশ কবুল হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Supplication Held Back",
          "bn": "তুলে রাখা দোয়া"
        },
        "p": [
          {
            "en": "No commentator fetched for this verse attaches a sound hadith to it, so the report below is general, not tied to the verse. In the quranx English of Sahih Muslim 199a, Abu Huraira said that the Messenger of Allah (ﷺ) said: There is for every apostle a prayer which is granted, but every prophet showed haste in his prayer. I have, however, reserved my prayer for the intercession of my Ummah on the Day of Resurrection, and it would be granted, if Allah so willed, in case of everyone amongst my Ummah provided he dies without associating anything with Allah.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস জোড়েনি। তাই নিচের বর্ণনাটি সুপারিশ বিষয়ে একটি সাধারণ হাদীস, এ আয়াতের সঙ্গে বাঁধা নয়। সহীহ মুসলিম ১৯৯ক-তে আবু হুরায়রা (রাঃ) বলেন, রাসূলুল্লাহ ﷺ বলেছেন: প্রত্যেক নবীর একটি দোয়া আছে যা কবুল হয়। প্রত্যেক নবী নিজের দোয়া আগেভাগে করে ফেলেছেন। আর আমি আমার দোয়া কিয়ামতের দিন আমার উম্মতের জন্য সুপারিশ হিসেবে তুলে রেখেছি। ইনশাআল্লাহ তা পৌঁছাবে আমার উম্মতের এমন প্রত্যেকের কাছে, যে আল্লাহর সঙ্গে কোনো কিছুকে শরীক না করে মারা যায়।"
          },
          {
            "en": "At-Tabari relays through Qatada a report from 'Awf ibn Malik (RA) with the same condition. That chain appears in Jami' at-Tirmidhi 2441, and the page fetched shows no grading from at-Tirmidhi, so none is given here. Muslim's report meets the verse twice. Its condition, dying without associating anything with Allah, is the testimony Ibn Abbas named the covenant. And if Allah so willed rests even the reserved prayer on Allah's leave, as-Sa'di's point that intercession is His. How intercession unfolds, theologians have long discussed; this page keeps to the lines the verse and its commentators draw.",
            "bn": "তাবারী কাতাদার সূত্রে আওফ ইবন মালিক (রাঃ) থেকে একই শর্তসহ একটি বর্ণনা আনেন। সেই সনদ জামে তিরমিযী ২৪৪১-এ আছে। যে পাতা দেখা হয়েছে, তাতে তিরমিযীর কোনো মান-নির্ণয় নেই, তাই এখানেও কোনো মান বলা হলো না। মুসলিমের বর্ণনা আয়াতের সঙ্গে দুই জায়গায় মেলে। এর শর্ত, আল্লাহর সঙ্গে কিছু শরীক না করে মৃত্যু, ঠিক সেই সাক্ষ্য, যাকে ইবন আব্বাস (রাঃ) অঙ্গীকার বলেছেন। আর ইনশাআল্লাহ কথাটি নবী ﷺ-এর তুলে রাখা দোয়াকেও আল্লাহর অনুমতির উপর রাখে। সা'দীর কথাও এটাই, সুপারিশ আল্লাহর। সুপারিশ কীভাবে ঘটবে, তা নিয়ে আলেমরা দীর্ঘ আলোচনা করেছেন। আয়াত আর তার তাফসীরকারেরা যে সীমারেখা টানেন, এ লেখা তার বাইরে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Being Kept Now",
          "bn": "এখন যে কথা রাখছি"
        },
        "p": [
          {
            "en": "One thing must be said plainly. The verse describes the criminals of that Day and what they lack there; it licenses nothing against any living person or community. It names no one now and hands no reader the intercession or the verdict. The commentators state the condition, a covenant with the Most Merciful, but who meets it at the end is Allah's knowledge. Whoever uses this verse to place another person in the driven crowd has claimed the very ownership the verse denies.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। আয়াতটি সেই দিনের অপরাধীদের কথা বলে, আর সেখানে তাদের কী থাকবে না, তা জানায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজ এটি কারও নাম নেয় না, কোনো পাঠকের হাতে সুপারিশ বা রায়ের ক্ষমতা তুলে দেয় না। তাফসীরকারেরা শর্তটা বলে দিয়েছেন: দয়াময়ের সঙ্গে অঙ্গীকার। কিন্তু শেষ পর্যন্ত কে সেই শর্ত পূরণ করবে, তা আল্লাহর জ্ঞানে। কেউ যদি এ আয়াত দিয়ে অন্যকে হাঁকিয়ে নেওয়া দলে বসিয়ে দেয়, তবে আয়াত যে মালিকানা অস্বীকার করেছে, সে নিজেই সেটার দাবি করে বসল।"
          },
          {
            "en": "What the verse hands the living is a question about the present. Ibn Mas'ud's words make it concrete: I make a covenant with You in this worldly life. A covenant is taken here, before the Day, and kept here: in the testimony said and the life that answers to it, in disowning one's own strength and hoping in Allah alone. Which covenant am I keeping with the Most Merciful today, and which have I let lapse?",
            "bn": "জীবিত মানুষের হাতে আয়াত যা তুলে দেয়, তা বর্তমান সম্পর্কে একটি প্রশ্ন। ইবন মাসউদ (রাঃ)-এর কথা একে স্পষ্ট করে দেয়: এই দুনিয়ার জীবনে আমি আপনার কাছে অঙ্গীকার করছি। অঙ্গীকার নিতে হয় এখানেই, সেই দিনের আগে। রক্ষাও করতে হয় এখানেই: মুখে বলা সাক্ষ্যে আর সেই সাক্ষ্যের জবাব দেওয়া জীবনে, নিজের শক্তির দাবি ছেড়ে দেওয়ায় আর শুধু আল্লাহর কাছে আশা রাখায়। দয়াময়ের সঙ্গে আজ আমি কোন অঙ্গীকার রক্ষা করছি, আর কোনটা ভুলে বসে আছি?"
          }
        ]
      }
    ]
  },
  "19:91": {
    "sections": [
      {
        "h": {
          "en": "Four Words Carrying the Cause",
          "bn": "চার শব্দে কারণের কথা"
        },
        "p": [
          {
            "en": "An da'aw li-r-rahmani walada: that they ascribed a son to ar-Rahman. The verse is four Arabic words and cannot stand alone. It completes the sentence begun in 19:90, where the heavens almost tear, the earth splits and the mountains fall in ruin, and it names the cause. At-Tabari draws the link in his paraphrase: the mountains nearly fall in collapse because they ascribed a son to ar-Rahman. The claim itself is quoted in 19:88, and the verdict on it in 19:89: you have brought a thing idd.",
            "bn": "আন দাআও লির-রহমানি ওয়ালাদা: কারণ তারা আর-রহমানের প্রতি সন্তান আরোপ করেছে। আয়াতটি মাত্র চারটি আরবি শব্দ, একা দাঁড়াতে পারে না। ১৯:৯০ আয়াতে বাক্যটা শুরু হয়েছিল: আকাশ ফেটে পড়ার উপক্রম, জমিন বিদীর্ণ হওয়ার উপক্রম, পাহাড় ধসে পড়ার উপক্রম। এ আয়াত সেই বাক্য শেষ করে আর কারণটা জানিয়ে দেয়। তাবারী তাঁর ব্যাখ্যায় যোগসূত্রটা খুলে বলেন: পাহাড়গুলো ধসে পড়ার উপক্রম হয়, কারণ তারা আর-রহমানের জন্য সন্তান সাব্যস্ত করেছে। দাবিটা উদ্ধৃত হয়েছে ১৯:৮৮ আয়াতে, আর তার রায় ১৯:৮৯ আয়াতে: তোমরা তো এক ইদ্দ বিষয় নিয়ে এসেছ।"
          },
          {
            "en": "Ibn Kathir reports Ibn Abbas (RA), Mujahid, Qatadah and Malik glossing idd as grave, and al-Baghawi says that in Arab usage it is the greatest of calamities. Ibn Kathir also places the passage: once the surah has established that 'Isa (AS) is Allah's servant, and told of his creation from Maryam without a father, it turns to answer those who claim that Allah has a son. The surah had already said it once, in 19:35: it is not for Allah to take a son; glory be to Him.",
            "bn": "ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও মালিক ইদ্দ শব্দের অর্থ করেছেন গুরুতর। বাগাভী বলেন, আরবদের ভাষায় ইদ্দ হলো সবচেয়ে বড় বিপদ। অংশটা সূরার কোথায় বসেছে, ইবন কাসীর তা-ও দেখান। সূরা আগে প্রতিষ্ঠা করেছে যে ঈসা (আঃ) আল্লাহর বান্দা, আর বলেছে কীভাবে মারইয়ামের গর্ভে পিতা ছাড়াই তাঁকে সৃষ্টি করা হয়েছে। তারপরই সূরা ফেরে তাদের দিকে, যারা দাবি করে আল্লাহর সন্তান আছে। সূরা এ কথা আগেও একবার বলেছে, ১৯:৩৫ আয়াতে: সন্তান গ্রহণ করা আল্লাহর কাজ নয়, তিনি পবিত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming as Assigning",
          "bn": "নাম দেওয়া মানেই জুড়ে দেওয়া"
        },
        "p": [
          {
            "en": "The verb here is not qalu, they said, as in 19:88, but da'aw. At-Tabari explains an da'aw as an ja'alu: that they made, or assigned, a son to Him. He supports the sense with two lines of Arab poetry in which da'a carries that meaning. Al-Baghawi glosses the clause the same way, for the reason that they assigned to ar-Rahman a son. As-Sa'di uses the noun from the same root: it is because of this ugly da'wa, this claim, that created things nearly suffer what 19:90 describes.",
            "bn": "এখানে ক্রিয়াটা ১৯:৮৮ আয়াতের মতো কালূ, তারা বলল, নয়। এখানে দাআও। তাবারী আন দাআও-এর ব্যাখ্যা করেন আন জাআলূ দিয়ে: তারা তাঁর জন্য সন্তান বানিয়ে নিল, জুড়ে দিল। অর্থটার পক্ষে তিনি আরবি কবিতার দুটি পঙ্‌ক্তি আনেন, যেখানে দাআ শব্দ এই অর্থেই এসেছে। বাগাভীও বাক্যাংশটা একইভাবে বোঝান: কারণ তারা আর-রহমানের জন্য সন্তান সাব্যস্ত করেছে। সা'দী আনেন একই ধাতুর বিশেষ্য: এই কুৎসিত দাওয়া, অর্থাৎ দাবির কারণেই সৃষ্টিজগতের সেই দশা হওয়ার উপক্রম, যা ১৯:৯০ আয়াতে বলা হয়েছে।"
          },
          {
            "en": "The small word an, that, drew the grammarians. At-Tabari reports that some held it to be in the accusative because it is joined to the verb, and another in the genitive by an implied preposition; he says he has given the correct view elsewhere and does not repeat it. Al-Qurtubi says al-Farra' took it as accusative, meaning li-an da'aw, because they ascribed, with the preposition dropped, and that al-Farra' reported al-Kisa'i as holding the genitive. On either parsing the clause gives the cause.",
            "bn": "ছোট্ট শব্দ আন, অর্থাৎ যে, ব্যাকরণবিদদের ভাবিয়েছে। তাবারী জানান, কারও মতে ক্রিয়ার সঙ্গে যুক্ত থাকায় এর অবস্থান নসব, আর আরেকজনের মতে উহ্য অব্যয়ের কারণে জার। কোন মতটা সঠিক, তা তিনি বইয়ের অন্য জায়গায় বলেছেন বলে এখানে আর বলেননি। কুরতুবী বলেন, ফাররা একে নসব ধরেছেন, অর্থ লি-আন দাআও, কারণ তারা আরোপ করেছে, মাঝখান থেকে অব্যয়টা পড়ে গেছে। ফাররা এ-ও জানিয়েছেন যে কিসাঈর মতে এটি জার। যেভাবেই বিশ্লেষণ করা হোক, বাক্যাংশটা কারণই বলছে।"
          },
          {
            "en": "There is also a difference of reading in the last word. Al-Baghawi reports that Hamza and al-Kisa'i read wuldan, with the first letter rounded and the second unvowelled, in this passage, in az-Zukhruf and in Nuh, and the rest walada; he calls them two dialect forms, like 'arab and 'urb. Al-Qurtubi gives the same, names this verse and 19:92 among the places, and adds al-Jawhari's remark that walad can be one child or many, and wuld likewise.",
            "bn": "শেষ শব্দটার পাঠেও ভিন্নতা আছে। বাগাভী জানান, হামযা ও কিসাঈ এই অংশে, সূরা যুখরুফে আর সূরা নূহে পড়েছেন উলদান, প্রথম অক্ষরে পেশ আর দ্বিতীয়টি সাকিন। বাকিরা পড়েছেন ওয়ালাদা। তাঁর মতে দুটোই আরবির দুই রূপ, যেমন আরাব আর উরব। কুরতুবীও একই কথা বলেন, যেসব জায়গায় এ পাঠ এসেছে তার মধ্যে এ আয়াত আর ১৯:৯২ আয়াতের নাম নেন। সঙ্গে জাওহারীর মন্তব্য জুড়ে দেন: ওয়ালাদ শব্দে এক সন্তানও বোঝায়, বহু সন্তানও, আর উলদ শব্দেও তাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Saying Is Quoted",
          "bn": "কার কথা উদ্ধৃত হলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi, on 19:88, name those meant: the Jews and the Christians, and whoever claimed that the angels are daughters of Allah. As-Sa'di spells out each saying: the Christians' that the Messiah is the son of God, the Jews' that 'Uzayr is the son of God, and the idolaters' that the angels are God's daughters. The first two are sayings the Qur'an itself reports in 9:30. At-Tabari keeps it general: these who disbelieve said it, and Allah tells those of His creation who say it that they have brought a grave and repugnant saying.",
            "bn": "কারা উদ্দেশ্য, ১৯:৮৮ আয়াতের আলোচনায় কুরতুবী ও বাগাভী তা বলেন: ইহুদি ও খ্রিস্টানরা, আর যারা দাবি করেছে ফেরেশতারা আল্লাহর কন্যা। সা'দী প্রত্যেকের কথা আলাদা করে বলেন। খ্রিস্টানদের কথা, মাসীহ আল্লাহর পুত্র। ইহুদিদের কথা, উযাইর আল্লাহর পুত্র। আর মুশরিকদের কথা, ফেরেশতারা আল্লাহর কন্যা। প্রথম দুটি কথা কুরআন নিজেই উদ্ধৃত করেছে ৯:৩০ আয়াতে। তাবারী কথাটা সাধারণ রাখেন: আল্লাহকে অস্বীকারকারী এরা এ কথা বলেছে, আর যারা বলে, সৃষ্টির মধ্যে তাদের আল্লাহ জানিয়ে দেন, তোমরা এক গুরুতর ও জঘন্য কথা নিয়ে এসেছ।"
          },
          {
            "en": "This must be said without hedging. The passage reports a claim and gives Allah's verdict on the claim. It licenses nothing against any living person or community, Christians and Jews today included: no insult, no contempt, no harm, no withholding of any right owed to them. The commentators name groups to explain whose saying is quoted, not to point out targets. Judgement on belief belongs to Allah alone, and a hadith below shows Him still providing for those who say it. What follows stays with tawhid and with reverence.",
            "bn": "কথাটা কোনো দ্বিধা না রেখে বলা দরকার। এ অংশ একটি দাবির কথা জানায়, আর সেই দাবির ব্যাপারে আল্লাহর রায় জানায়। আজকের খ্রিস্টান ও ইহুদিসহ জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। গালি দেওয়ার নয়, তুচ্ছ করার নয়, ক্ষতি করার নয়, তাদের কোনো প্রাপ্য হক আটকে রাখারও নয়। তাফসীরকারেরা দলগুলোর নাম নেন কেবল বোঝাতে যে কার কথা উদ্ধৃত হয়েছে, কাউকে নিশানা বানাতে নয়। বিশ্বাসের বিচার একমাত্র আল্লাহর হাতে। নিচের এক হাদীস দেখাবে, যারা এ কথা বলে, তিনি তখনো তাদের রিজিক দিয়ে যান। এরপরের আলোচনা থাকবে তাওহীদ আর সম্ভ্রমের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Heaven, Earth and Mountain Recoil",
          "bn": "আসমান, জমিন ও পাহাড়ের শিহরন"
        },
        "p": [
          {
            "en": "Why would created things react at all? Ibn Kathir answers that it nearly happens when they hear this saying from the wicked among the children of Adam, out of veneration and exaltation of the Lord, because they are created and founded upon His tawhid: that there is no god but He, and He has no partner, no peer, no child, no consort and no equal, but is al-Ahad, as-Samad. As-Sa'di reads the nearness itself as the measure: so enormous is the claim that the heavens, for all their vastness and firmness, almost split from it.",
            "bn": "সৃষ্টির কোনো প্রতিক্রিয়া হবেই বা কেন? ইবন কাসীরের জবাব: আদম সন্তানদের মধ্যে যারা পাপাচারী, তাদের মুখে এ কথা শুনলে এমনটা ঘটার উপক্রম হয় রবের প্রতি সম্মান ও মহিমাবোধ থেকে। কারণ এরা সৃষ্টি, আর এদের ভিত্তিই তাঁর তাওহীদের উপর: তিনি ছাড়া কোনো ইলাহ নেই, তাঁর কোনো শরিক নেই, সমকক্ষ নেই, সন্তান নেই, স্ত্রী নেই, সমতুল্য কেউ নেই। তিনি আল-আহাদ, আস-সামাদ। সা'দী উপক্রম হওয়াটাকেই মাপকাঠি ধরেন। দাবিটা এত ভয়ংকর যে আকাশ এত বিশাল আর মজবুত হয়েও এর কারণে ফেটে যাওয়ার উপক্রম হয়।"
          },
          {
            "en": "The commentators name more than one motive. Ad-Dahhak, in Ibn Kathir, says the heavens nearly split from fear of Allah's majesty; 'Abd ar-Rahman ibn Zayd says the earth splits in anger for Allah, and at-Tabari has Ibn Zayd say the same of the mountains. The Muyassar joins the hideousness of the saying to anger for Allah. At-Tabari and Ibn Kathir carry Ibn Abbas (RA): shirk terrified the heavens, the earth, the mountains and every creature except the two weighty ones, humans and jinn, and they nearly ceased to be, because of the greatness of Allah.",
            "bn": "তাফসীরকারেরা একাধিক কারণের কথা বলেন। ইবন কাসীরের বর্ণনায় দাহহাক বলেন, আল্লাহর মহিমার ভয়ে আকাশ ফেটে যাওয়ার উপক্রম হয়। আবদুর রহমান ইবন যায়দ বলেন, জমিন ফেটে যায় আল্লাহর জন্য ক্রোধে। তাবারীর বর্ণনায় ইবন যায়দ পাহাড় সম্পর্কেও একই কথা বলেন। মুয়াসসার দুটো একসঙ্গে বলে: কথাটার জঘন্যতা, আর আল্লাহর জন্য ক্রোধ। তাবারী ও ইবন কাসীর ইবন আব্বাস (রাঃ)-এর কথা আনেন: শিরকের কারণে আকাশ, জমিন, পাহাড় আর মানুষ ও জিন এই দুই ভারী সৃষ্টি ছাড়া সব সৃষ্টি আতঙ্কিত হয়। আল্লাহর মহত্ত্বের কারণে তাদের বিলীন হয়ে যাওয়ার উপক্রম হয়।"
          },
          {
            "en": "Some glossed the words more literally. Al-Baghawi reports, under it is said, that the earth would swallow them, the sky fall on them and the mountains close over them. On hadda, at-Tabari says it is falling, Ibn Abbas glosses it as demolition, and Sa'id ibn Jubayr, in Ibn Kathir, as breaking one part upon another in succession. Ma'arif al-Qur'an sees in the verses a degree of perception in the earth and mountains, less than a human's, and links it to 17:44: there is nothing that does not glorify His praise.",
            "bn": "কেউ কেউ শব্দগুলোর ব্যাখ্যা করেছেন আরও আক্ষরিকভাবে। বাগাভী 'বলা হয়' কথাটি দিয়ে আনেন: জমিন তাদের নিয়ে ধসে যেত, আকাশ তাদের উপর ভেঙে পড়ত, পাহাড় তাদের উপর চেপে বসত। হাদ্দা শব্দের অর্থ তাবারীর মতে পড়ে যাওয়া। ইবন আব্বাস (রাঃ) এর অর্থ করেন ভেঙে ধসে পড়া। ইবন কাসীরের বর্ণনায় সাঈদ ইবন জুবাইর বলেন, একটা অংশ আরেকটা অংশের উপর একের পর এক ভেঙে পড়া। মাআরিফুল কুরআন এ আয়াতগুলোতে দেখে, জমিন ও পাহাড়ের এক ধরনের বোধ আছে, যদিও মানুষের চেয়ে কম। তারপর একে মিলিয়ে দেয় ১৭:৪৪ আয়াতের সঙ্গে: এমন কিছু নেই যা তাঁর প্রশংসাসহ পবিত্রতা ঘোষণা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Does the Mountain Listen?",
          "bn": "পাহাড় কি শোনে?"
        },
        "p": [
          {
            "en": "Ibn Kathir, through Ibn Abi Hatim, gives a saying of 'Awn ibn 'Abdullah: one mountain calls another by its name, so-and-so, has anyone remembering Allah passed you today? It says yes, and is glad. 'Awn added: they are readier to hear good; would they hear falsehood when it is spoken and hear nothing else? Then he recited 19:90. Al-Qurtubi carries it through Ibn al-Mubarak with 'Awn relating it from 'Abdullah ibn Mas'ud (RA), who recited 19:88 and asked: do you think they hear falsehood and do not hear good?",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে আওন ইবন আবদুল্লাহর একটি কথা আনেন। এক পাহাড় আরেক পাহাড়কে নাম ধরে ডাকে: অমুক, আজ কি আল্লাহর জিকিরকারী কেউ তোমার পাশ দিয়ে গেছে? সে বলে, হ্যাঁ, আর খুশি হয়। আওন যোগ করেন: ভালো কথা শোনার দিকেই তো ওদের ঝোঁক বেশি। মিথ্যা ও বাতিল কথা বলা হলে ওরা তা শুনবে, আর বাকি কিছুই শুনবে না? তারপর তিনি ১৯:৯০ আয়াত পড়েন। কুরতুবী একই কথা আনেন ইবনুল মুবারকের সূত্রে, সেখানে আওন তা বর্ণনা করেন আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে। ইবন মাসঊদ (রাঃ) ১৯:৮৮ আয়াত পড়ে জিজ্ঞেস করেন: তোমার কি মনে হয়, ওরা মিথ্যা শোনে আর ভালো কথা শোনে না?"
          },
          {
            "en": "So the two differ on whose words these are, 'Awn's own in Ibn Kathir and Ibn Mas'ud's in al-Qurtubi, and neither presents them as the Prophet's. Al-Qurtubi also quotes Muhammad ibn Ka'b: the enemies of Allah nearly brought the Hour upon us, and he recited this passage. Ibn Abbas (RA), in at-Tabari, draws a hope from it: just as the good deeds of one who associates partners do not avail him alongside shirk, so we hope that Allah forgives the sins of those who affirm His Oneness.",
            "bn": "তাহলে কথাগুলো কার, তা নিয়ে দুজনের বর্ণনায় ভিন্নতা আছে। ইবন কাসীরে তা আওনের নিজের কথা, কুরতুবীতে ইবন মাসঊদ (রাঃ)-এর। দুজনের কেউই একে নবী ﷺ-এর কথা হিসেবে পেশ করেন না। কুরতুবী মুহাম্মাদ ইবন কা'বের কথাও আনেন: আল্লাহর শত্রুরা তো আমাদের উপর কিয়ামত প্রায় ঘটিয়েই ফেলেছিল। এই বলে তিনি এ আয়াতগুলো পড়েন। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) এখান থেকে একটা আশা খুঁজে পান। শিরকের সঙ্গে যেমন মুশরিকের নেক কাজ কোনো কাজে আসে না, তেমনি আমরা আশা করি, যারা আল্লাহর একত্বে বিশ্বাস রাখে, আল্লাহ তাদের গুনাহ মাফ করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Does Not Befit Him",
          "bn": "যা তাঁর শানে মানায় না"
        },
        "p": [
          {
            "en": "The next verse answers the claim: wa ma yanbaghi li-r-rahmani an yattakhidha walada, it does not befit ar-Rahman to take a son. At-Tabari explains why: Allah is not like created beings whom desires overpower and whom pleasures drive to union with women, and no child comes into being except from a female, while Allah is exalted above being like His creation. He cites a line of Ibn Ahmar for yanbaghi in the sense of is not fitting, does not happen. Al-Baghawi says it neither befits Him nor describes Him.",
            "bn": "পরের আয়াতই দাবির জবাব দেয়: ওয়ামা ইয়ামবাগী লির-রহমানি আন ইয়াত্তাখিযা ওয়ালাদা, সন্তান গ্রহণ করা আর-রহমানের শানে মানায় না। কেন মানায় না, তাবারী তা বুঝিয়ে বলেন। আল্লাহ সৃষ্টির মতো নন, যাদের উপর কামনা চেপে বসে, আর ভোগের টান যাদের নারীর সঙ্গে মিলনে বাধ্য করে। নারী ছাড়া কোনো সন্তান জন্মায় না, আর আল্লাহ তাঁর সৃষ্টির মতো হওয়া থেকে বহু ঊর্ধ্বে। ইয়ামবাগী শব্দটা যে মানায় না, ঘটে না অর্থে আসে, তার প্রমাণে তিনি ইবন আহমারের একটি পঙ্‌ক্তি আনেন। বাগাভী বলেন, এটা তাঁর শানে মানায়ও না, তাঁর গুণ হিসেবেও বলা যায় না।"
          },
          {
            "en": "Al-Qurtubi gives the reason in terms of what a son entails: a son implies sameness of kind and coming into being in time, and there is no child except from a parent who himself has a parent and an origin, while Allah is far above that. As-Sa'di gives two grounds. Taking a son would point to deficiency and need, while He is al-Ghani, al-Hamid; and a child is of its parent's kind, while Allah has no likeness, no peer and no namesake. The Muyassar likewise speaks of deficiency and need.",
            "bn": "কুরতুবী কারণটা বলেন সন্তান থাকার অনিবার্য দাবি থেকে। সন্তান মানেই একই জাতের হওয়া, আর সময়ের মধ্যে অস্তিত্বে আসা। এমন কোনো সন্তান নেই, যার পিতা নেই, আর সেই পিতারও পিতা ও মূল নেই। আল্লাহ এসব থেকে পবিত্র, বহু ঊর্ধ্বে। সা'দী দুটি কারণ দেন। প্রথমত, সন্তান গ্রহণ করা অপূর্ণতা আর প্রয়োজনের প্রমাণ, অথচ তিনি আল-গানী, আল-হামীদ। দ্বিতীয়ত, সন্তান হয় পিতার জাতেরই, অথচ আল্লাহর কোনো সদৃশ নেই, সমকক্ষ নেই, সমনামও নেই। মুয়াসসারও একইভাবে অপূর্ণতা ও প্রয়োজনের কথা বলে।"
          },
          {
            "en": "Then 19:93: there is no one in the heavens and the earth but comes to ar-Rahman as a servant. Ibn Kathir joins the two verses: there is no equal to Him among His creation, because all creatures are His servants, and that is why the next verse follows. Al-Qurtubi asks how one of them could be a son to Him, when all creation are His servants, and observes that Allah has set sonship and servanthood at opposite ends, denying the one and affirming the other. He even draws a point of law from that opposition.",
            "bn": "তারপর ১৯:৯৩: আসমান ও জমিনে এমন কেউ নেই, যে আর-রহমানের কাছে বান্দা হয়ে আসবে না। ইবন কাসীর দুই আয়াত জুড়ে দেন। তাঁর সৃষ্টির মধ্যে তাঁর সমকক্ষ কেউ নেই, কারণ সব সৃষ্টিই তাঁর বান্দা। এ জন্যই পরের আয়াতটি এসেছে। কুরতুবী প্রশ্ন তোলেন, সব সৃষ্টিই যখন তাঁর বান্দা, তখন তাদের কেউ তাঁর সন্তান হবে কীভাবে? তিনি লক্ষ করেন, আল্লাহ সন্তান হওয়া আর বান্দা হওয়াকে দুই বিপরীত প্রান্তে রেখেছেন। একটিকে নাকচ করেছেন, অন্যটিকে সাব্যস্ত করেছেন। এই বৈপরীত্য থেকে তিনি একটি ফিকহি মাসআলাও বের করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name Kept Through the Passage",
          "bn": "পুরো অংশজুড়ে একটি নাম"
        },
        "p": [
          {
            "en": "Ar-Rahman occurs sixteen times in Surah Maryam, leaving aside the basmala, and four of those fall within six verses here: in the claim (19:88), in its cause (19:91), in its denial (19:92) and in the servants who come before Him (19:93). Where 19:35 answered the same claim with the name Allah, this passage keeps to ar-Rahman. None of the commentaries consulted for these verses stops to explain the choice of name, and this reading will not put an explanation in their mouths.",
            "bn": "বিসমিল্লাহ বাদ দিলে সূরা মারইয়ামে আর-রহমান নামটি এসেছে ১৬ বার। তার চারটি পড়েছে এখানকার মাত্র ছয়টি আয়াতের ভেতরে: দাবিতে (১৯:৮৮), দাবির কারণে (১৯:৯১), দাবি নাকচ করায় (১৯:৯২), আর তাঁর সামনে বান্দা হয়ে হাজির হওয়ার কথায় (১৯:৯৩)। ১৯:৩৫ আয়াত একই দাবির জবাব দিয়েছিল আল্লাহ নাম নিয়ে, আর এ অংশ ধরে রেখেছে আর-রহমান নাম। এ আয়াতগুলোর যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই থেমে ব্যাখ্যা করে না কেন এ নাম বেছে নেওয়া হলো। তাই তাঁদের মুখে কোনো ব্যাখ্যা বসিয়ে দেওয়া হবে না।"
          },
          {
            "en": "What the passage itself places side by side can still be noticed, offered as a reflection and not as any commentator's view. The name of mercy is the very name to which a son is ascribed, and the same name is the one before which every creature arrives as a servant. Set beside the reasons the commentators do give, the contrast sharpens: a son would mean need, likeness and desire, while every creature is a receiver from ar-Rahman. Three verses on, in 19:96, the same name gives love to those who believe.",
            "bn": "তবে অংশটা নিজে যা পাশাপাশি রেখেছে, তা লক্ষ করা যায়। এটা কোনো তাফসীরকারের মত নয়, কেবল একটি ভাবনা। রহমতের নামটির প্রতিই সন্তান আরোপ করা হয়েছে, আর সেই নামের সামনেই প্রতিটি সৃষ্টি হাজির হয় বান্দা হয়ে। তাফসীরকারেরা যে কারণগুলো দেন, তার পাশে রাখলে বৈপরীত্যটা আরও স্পষ্ট হয়। সন্তান মানে প্রয়োজন, সাদৃশ্য আর কামনা। অথচ প্রতিটি সৃষ্টি আর-রহমানের কাছ থেকে কেবল নেয়। তিনটি আয়াত পরে, ১৯:৯৬ আয়াতে, এই নামই ঈমানদারদের জন্য ভালোবাসা দান করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient Over What He Hears",
          "bn": "যা শোনেন, তাতেও ধৈর্য"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith to this passage, citing it from Imam Ahmad and saying both Sahihs record it. In the wording of Sahih Muslim (2804), Abu Musa (RA) reports that the Messenger of Allah ﷺ said: \"There is no one more patient over hurt that He hears than Allah, Mighty and Majestic. Partners are associated with Him and a child is ascribed to Him, and then He grants them well-being and provides for them.\" Muslim gives it no grading beyond placing it in his Sahih.",
            "bn": "ইবন কাসীর এ অংশের সঙ্গে একটি হাদীস যুক্ত করেন। তিনি তা আনেন ইমাম আহমাদ থেকে, আর বলেন, দুই সহীহ গ্রন্থেই এটি আছে। সহীহ মুসলিমের (২৮০৪) ভাষায়, আবু মূসা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"কষ্টদায়ক কথা শুনে মহান ও পরাক্রমশালী আল্লাহর চেয়ে বেশি ধৈর্য ধরার কেউ নেই। তাঁর সঙ্গে শরিক করা হয়, তাঁর প্রতি সন্তান আরোপ করা হয়, তারপরও তিনি তাদের সুস্থ রাখেন আর রিজিক দেন।\" মুসলিম তাঁর সহীহ গ্রন্থে স্থান দেওয়ার বাইরে এর আলাদা কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "Two of the commentators' sources point the same way. Al-Qurtubi quotes Ibn al-Arabi: it is a great saying, already written in the decree, and were it not that the Creator is neither lowered by the disbeliever's disbelief nor raised by the believer's faith, none of it would have run on tongues; but He is al-Quddus, al-Hakim, al-Halim. And Ibn Zayd, in at-Tabari, says Allah called those who said such things to repentance, citing 5:73 and 5:74, which ends: and Allah is Forgiving, Merciful.",
            "bn": "তাফসীরকারদের দুটি উৎসও একই দিকে ইঙ্গিত করে। কুরতুবী ইবনুল আরাবীর কথা উদ্ধৃত করেন: এ এক ভয়াবহ কথা, তাকদীরে আগেই লেখা হয়ে আছে। স্রষ্টা যদি এমন না হতেন, যাঁকে কাফিরের কুফর নিচু করে না, মুমিনের ঈমানও উঁচু করে না, তবে এর কিছুই মানুষের জবানে আসত না। কিন্তু তিনি আল-কুদ্দূস, আল-হাকীম, আল-হালীম। আর তাবারীর বর্ণনায় ইবন যায়দ বলেন, যারা এমন কথা বলেছে, আল্লাহ তাদের তওবার দিকে ডেকেছেন। প্রমাণ হিসেবে তিনি ৫:৭৩ ও ৫:৭৪ আয়াত আনেন, যার শেষ কথা: আর আল্লাহ ক্ষমাশীল, পরম দয়ালু।"
          },
          {
            "en": "For the reader, the passage weighs one sentence about Allah by what it does to creation. A Muslim may hold the right creed and still speak of Him lightly, in a careless oath, a joke, a complaint flung at the sky. These verses ask for more than correct belief: a sense of His greatness heavy enough to be felt, as 'Awn pictured the mountains listening for those who remember Him. And from the hadith comes a patience with those who differ, a creature's small copy of the patience of Him who keeps providing.",
            "bn": "পাঠকের জন্য কথা এই: আল্লাহ সম্পর্কে একটি বাক্যের ওজন এ অংশ মাপে সৃষ্টির উপর তার প্রভাব দিয়ে। একজন মুসলিমের আকিদা সঠিক থেকেও তাঁর কথা হালকাভাবে মুখে আসতে পারে। বেখেয়ালে কসম খেয়ে, ঠাট্টা করে, কিংবা আকাশের দিকে অভিযোগ ছুড়ে দিয়ে। এ আয়াতগুলো সঠিক বিশ্বাসের চেয়ে বেশি কিছু চায়। চায় তাঁর মহত্ত্বের এমন বোধ, যার ভার টের পাওয়া যায়। আওন যেমন ভেবেছিলেন, পাহাড় কান পেতে থাকে জিকিরকারীর অপেক্ষায়। আর হাদীস থেকে আসে ভিন্নমতের মানুষের প্রতি ধৈর্য। যিনি রিজিক দিয়েই যান, তাঁর ধৈর্যের সামনে এটা এক সৃষ্টির ছোট্ট অনুকরণ মাত্র।"
          }
        ]
      }
    ]
  },
  "19:95": {
    "sections": [
      {
        "h": {
          "en": "Five Words Closing a Passage",
          "bn": "পাঁচ শব্দে একটি অংশের সমাপ্তি"
        },
        "p": [
          {
            "en": "Wa-kulluhum atihi yawma-l-qiyamati farda: and every one of them is coming to Him on the Day of Resurrection alone. Five Arabic words close the passage that began at 19:88 with the claim that ar-Rahman has taken a son. Ibn Kathir, in the English abridgement, treats 19:88 to 19:95 as one unit under the heading of a stern rejection of that claim, and this verse is its last line. Before the surah turns to the believers in 19:96, it leaves the reader with one picture: each creature, by itself, before its Lord.",
            "bn": "ওয়া কুল্লুহুম আতীহি ইয়াওমাল কিয়ামাতি ফারদা: আর কিয়ামতের দিন তাদের প্রত্যেকে তাঁর কাছে আসবে একা। ১৯:৮৮ আয়াতে যে অংশের শুরু, রাহমান সন্তান গ্রহণ করেছেন এই দাবি দিয়ে, আরবি পাঁচটি শব্দে তার সমাপ্তি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৯:৮৮ থেকে ১৯:৯৫ পর্যন্ত আয়াতগুলোকে এক অংশ ধরে শিরোনাম দেয়: সেই দাবির কঠোর প্রত্যাখ্যান। এ আয়াত সেই অংশের শেষ লাইন। ১৯:৯৬ আয়াতে মুমিনদের কথায় যাওয়ার আগে সূরাটি পাঠকের সামনে একটি ছবি রেখে যায়: প্রতিটি সৃষ্টি নিজের রবের সামনে, একা।"
          },
          {
            "en": "Al-Qurtubi pauses on the grammar. Kulluhum, all of them, is singular in form and plural in sense, and the verse follows the form: atihi, coming to Him, is singular. Read by the sense, he says, it would be atuhu, in the plural. The Qur'an does use the plural elsewhere. In 27:87, which al-Qurtubi quotes under 19:93 for its last word, wa-kullun atawhu dakhirin, and all will come to Him humbled, the verb is plural. Here the singular stands, next to a final word that means alone.",
            "bn": "কুরতুবী এখানে ব্যাকরণের দিকে নজর দেন। কুল্লুহুম, অর্থাৎ তাদের সবাই, শব্দটি গঠনে একবচন, অর্থে বহুবচন। আয়াত গঠনটিকেই অনুসরণ করেছে, তাই আতীহি (তাঁর কাছে আগমনকারী) এসেছে একবচনে। তিনি বলেন, অর্থ ধরে বললে হতো আতূহু, বহুবচনে। কুরআনের অন্য জায়গায় বহুবচনও আছে। ২৭:৮৭ আয়াতে বলা হয়েছে ওয়া কুল্লুন আতাওহু দাখিরীন, আর সবাই তাঁর কাছে আসবে অবনত হয়ে। সেখানে ক্রিয়াটি বহুবচন। কুরতুবী ১৯:৯৩ আয়াতের আলোচনায় এ আয়াত উদ্ধৃত করেন তার শেষ শব্দটির জন্য। এখানে কিন্তু একবচনই রয়ে গেছে, আর তার পাশে শেষ শব্দটির অর্থও একা।"
          },
          {
            "en": "The word ati also ties this verse to 19:93, where everyone in the heavens and the earth is ati ar-Rahmani 'abda, coming to the Most Merciful as a servant. At-Tabari explains the form there: ati is the active participle of ataytuhu, I came to him, so that one says fa-ana atihi, I am coming to him, the very word of this verse. Al-Qurtubi adds that it is written with a ya, its original tanwin dropped for lightness and the word joined to what follows. One participle carries both lines: in the first each arrives as a servant, in the second alone.",
            "bn": "আতী শব্দটি এ আয়াতকে ১৯:৯৩ আয়াতের সঙ্গেও বেঁধে দেয়। সেখানে আসমান ও জমিনের প্রত্যেকে আতির রাহমানি আবদা, অর্থাৎ পরম দয়াময়ের কাছে আসবে বান্দা হয়ে। তাবারী সেখানে শব্দের গঠন বুঝিয়ে দেন। আতী হলো আতাইতুহু (আমি তার কাছে এলাম) থেকে কর্তাবাচক রূপ। তাই বলা হয় ফা-আনা আতীহি, আমি তার কাছে আসছি। এ আয়াতে ঠিক এই শব্দটিই আছে। কুরতুবী যোগ করেন, শব্দটি লেখা হয় ইয়া দিয়ে। মূলে তানউইন ছিল, হালকা করার জন্য তা বাদ দিয়ে পরের শব্দের সঙ্গে জুড়ে দেওয়া হয়েছে। একই শব্দ দুটি আয়াতকে বহন করে। প্রথমটিতে প্রত্যেকে আসে বান্দা হয়ে, দ্বিতীয়টিতে আসে একা।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Before Being Called",
          "bn": "ডাক আসার আগেই গণনা"
        },
        "p": [
          {
            "en": "The verse between them is short: laqad ahsahum wa 'addahum 'adda, He has encompassed them and counted them a full count (19:94). The commentators on it turn on knowledge. At-Tabari says the full number of His creation is not hidden from Him and not one of them escapes Him. Ibn Kathir says He has known their number from when He created them until the Day of Resurrection, male and female, small and great. Al-Baghawi says He counted their breaths, their days and the traces they leave.",
            "bn": "এ দুই আয়াতের মাঝের আয়াতটি ছোট: লাকাদ আহসাহুম ওয়া আদ্দাহুম আদ্দা, তিনি তাদের ঘিরে রেখেছেন আর পুরোপুরি গুনে রেখেছেন (১৯:৯৪)। এর ব্যাখ্যায় তাফসীরকারদের কথা ঘোরে জ্ঞানকে ঘিরে। তাবারী বলেন, তাঁর সৃষ্টির মোট সংখ্যা তাঁর কাছে গোপন নয়, তাদের একজনও তাঁর জ্ঞানের বাইরে যায় না। ইবন কাসীর বলেন, সৃষ্টির শুরু থেকে কিয়ামত পর্যন্ত তাদের সংখ্যা তিনি জানেন: পুরুষ ও নারী, ছোট ও বড়। বাগাভী বলেন, তিনি গুনে রেখেছেন তাদের নিঃশ্বাস, তাদের দিন, আর তারা যে চিহ্ন রেখে যায় তা-ও।"
          },
          {
            "en": "As-Sa'di widens the count to deeds: His knowledge encompasses all creatures, the people of the heavens and the earth, and He has counted them and counted their deeds, neither erring nor forgetting. Ma'arif al-Qur'an likewise reads the full count as Allah's full knowledge of their doings. Set beside 19:95, the order is plain. First each is known and numbered; then each arrives singly. Nobody is lost in the crowd on the way in, and nobody can hide in it either.",
            "bn": "সা'দী গণনাকে আমল পর্যন্ত বিস্তৃত করেন। তাঁর জ্ঞান সব সৃষ্টিকে ঘিরে আছে, আসমান ও জমিনের সব বাসিন্দাকে। তিনি তাদের গুনে রেখেছেন, তাদের আমলও গুনে রেখেছেন। তিনি ভুল করেন না, ভুলেও যান না। মাআরিফুল কুরআনও এই পূর্ণ গণনাকে পড়ে তাদের কাজকর্ম সম্পর্কে আল্লাহর পূর্ণ জ্ঞান হিসেবে। ১৯:৯৫ আয়াতের পাশে রাখলে ক্রমটা পরিষ্কার। আগে প্রত্যেককে জানা ও গোনা হয়েছে, তারপর প্রত্যেকে আসবে আলাদা করে। ঢোকার পথে ভিড়ের মধ্যে কেউ হারিয়ে যাবে না, আবার ভিড়ে লুকিয়েও থাকতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Word Fard Leaves Out",
          "bn": "ফারদ শব্দে যা বাদ পড়ে"
        },
        "p": [
          {
            "en": "Fard means one, single, by oneself, and the commentators fetched for this verse explain it mostly by naming what will be missing. At-Tabari has wahid, alone, with no helper for him against Allah and no one to defend him. Al-Qurtubi has wahid too: one, with no helper, and no wealth with him that would benefit him. Ibn Kathir names no helper and no protector except Allah alone. The Jalalayn, as quranx carries it, says each comes alone, without wealth or any helper to protect him.",
            "bn": "ফারদ মানে এক, একক, একা। এ আয়াতের যেসব তাফসীর দেখা হয়েছে, সেগুলো শব্দটি বোঝায় মূলত কী কী থাকবে না তার নাম করে। তাবারী বলেন ওয়াহিদ, অর্থাৎ একা: আল্লাহর মোকাবেলায় তার কোনো সাহায্যকারী নেই, তাকে রক্ষা করারও কেউ নেই। কুরতুবীও বলেন ওয়াহিদ: একজন, যার কোনো সাহায্যকারী নেই, আর সঙ্গে এমন কোনো সম্পদও নেই যা তার কাজে আসবে। ইবন কাসীর বলেন, একমাত্র আল্লাহ ছাড়া তার কোনো সাহায্যকারী নেই, কোনো আশ্রয়দাতাও নেই। কুরআনএক্স-এ উদ্ধৃত জালালাইন বলে, প্রত্যেকে আসবে একা, সম্পদ ছাড়া, তাকে রক্ষা করার মতো কোনো সাহায্যকারী ছাড়া।"
          },
          {
            "en": "Others list what a person owned and fathered. The Muyassar says every individual of creation will come to his Lord alone, with no wealth of his and no child with him. The Tanwir al-Miqbas, which quranx carries under Ibn 'Abbas's name, says without wealth or offspring. Al-Baghawi compresses it furthest: wahid, alone, having nothing of this world with him. As-Sa'di gathers all three in one line: no children, no wealth and no helpers, and then he adds a fourth thing, which is not missing at all.",
            "bn": "অন্যরা তালিকা দেন মানুষের মালিকানা আর সন্তানের। মুয়াসসার বলে, সৃষ্টির প্রত্যেক ব্যক্তি তার রবের কাছে আসবে একা, তার কোনো সম্পদ থাকবে না, সঙ্গে কোনো সন্তানও থাকবে না। তানবীরুল মিকবাস, কুরআনএক্স যাকে ইবন আব্বাস (রাঃ)-এর নামে উদ্ধৃত করে, বলে: সম্পদ ছাড়া, সন্তান ছাড়া। বাগাভী কথাটাকে সবচেয়ে ছোট করে আনেন: ওয়াহিদ, একা, দুনিয়ার কোনো কিছুই তার সঙ্গে নেই। সা'দী এক লাইনে তিনটিকেই একত্র করেন: সন্তান নেই, সম্পদ নেই, সাহায্যকারী নেই। তারপর তিনি চতুর্থ একটি জিনিসের কথা বলেন, যা মোটেও হারায় না।"
          },
          {
            "en": "These lists do not contradict one another; they describe the same emptiness from different sides. Some commentators look at a person's defenders, who will not stand up for him. Some look at his possessions and his children, which will not come. Al-Baghawi looks at the whole world, none of which comes. Only as-Sa'di names what is left once everything else is subtracted: laysa ma'ahu illa 'amaluhu, nothing is with him except his deed. The sections that follow take up both halves of that sentence.",
            "bn": "এই তালিকাগুলো পরস্পরবিরোধী নয়। একই শূন্যতাকে ভিন্ন ভিন্ন দিক থেকে দেখা হয়েছে। কেউ তাকিয়েছেন মানুষের রক্ষকদের দিকে, যারা তার পক্ষে দাঁড়াবে না। কেউ তাকিয়েছেন তার সম্পদ আর সন্তানের দিকে, যারা সঙ্গে আসবে না। বাগাভী তাকিয়েছেন গোটা দুনিয়ার দিকে, যার কিছুই আসবে না। বাকি সব বাদ দেওয়ার পর কী থেকে যায়, তা বলেছেন কেবল সা'দী: লাইসা মাআহু ইল্লা আমালুহু, তার আমল ছাড়া তার সঙ্গে কিছুই নেই। পরের অংশগুলো এ বাক্যের দুই দিকই ধরে এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Defender Against Him",
          "bn": "তাঁর মোকাবেলায় কোনো রক্ষক নেই"
        },
        "p": [
          {
            "en": "A small difference of phrasing between at-Tabari and Ibn Kathir is worth noticing. At-Tabari says each comes la nasira lahu mina-llah, with no helper for him against Allah, and no defender. The helper he denies is one who might stand between the person and Allah's judgement. Ibn Kathir says la nasira lahu wa la mujira illa-llahu wahdahu la sharika lah: no helper and no protector except Allah alone, who has no partner. He does not only take the helpers away; he names the one who remains.",
            "bn": "তাবারী ও ইবন কাসীরের বাক্যগঠনে ছোট একটি পার্থক্য লক্ষ করার মতো। তাবারী বলেন, প্রত্যেকে আসবে লা নাসিরা লাহু মিনাল্লাহ অবস্থায়: আল্লাহর মোকাবেলায় তার কোনো সাহায্যকারী নেই, রক্ষাকারীও নেই। তিনি যে সাহায্যকারীকে নাকচ করছেন, সে এমন কেউ যে মানুষ আর আল্লাহর ফয়সালার মাঝে দাঁড়াতে পারত। ইবন কাসীর বলেন লা নাসিরা লাহু ওয়া লা মুজীরা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহ: একমাত্র আল্লাহ ছাড়া তার কোনো সাহায্যকারী নেই, আশ্রয়দাতাও নেই, আর তাঁর কোনো শরিক নেই। তিনি শুধু সাহায্যকারীদের সরিয়ে দেন না, যিনি থেকে যান তাঁর নামও বলে দেন।"
          },
          {
            "en": "Both phrasings fit the surah. A few verses earlier, 19:81 and 19:82 speak of gods taken besides Allah for honour, who will deny the worship given them. At-Tabari's wording closes the door from one side: nobody shields anyone from Him. Ibn Kathir's wording opens the other side: the only refuge on that Day is the One being approached. Neither commentator says the other is wrong, and nothing in either text sets them against each other. Taken together they say: no shelter from Him, and shelter only in Him.",
            "bn": "দুটি বাক্যই সূরার সঙ্গে মেলে। কয়েক আয়াত আগে ১৯:৮১ ও ১৯:৮২ আয়াতে এসেছে সেই উপাস্যদের কথা, যাদের আল্লাহকে বাদ দিয়ে সম্মানের আশায় গ্রহণ করা হয়েছিল, আর যারা তাদের উপাসনা অস্বীকার করবে। তাবারীর কথা দরজাটা এক দিক থেকে বন্ধ করে: তাঁর হাত থেকে কেউ কাউকে আড়াল করতে পারবে না। ইবন কাসীরের কথা অন্য দিকটা খুলে দেয়: সেদিন একমাত্র আশ্রয় তিনিই, যাঁর কাছে সবাই যাচ্ছে। দুজনের কেউ অন্যজনকে ভুল বলেননি, আর তাঁদের লেখায় দুটি কথাকে মুখোমুখি দাঁড় করানোও হয়নি। একসঙ্গে পড়লে অর্থ দাঁড়ায়: তাঁর থেকে বাঁচার কোনো আশ্রয় নেই, আশ্রয় কেবল তাঁরই কাছে।"
          },
          {
            "en": "Both then say what follows the arrival. At-Tabari: Allah will decree concerning him what He decrees, and do with him what He does. Ibn Kathir: He judges His creation as He wills, and He is the Just who does not wrong anyone by an atom's weight. As-Sa'di: Allah will requite him and pay his reckoning in full, if good then good, and if evil then evil. The solitude in the verse is therefore not neglect. It is the setting of a hearing that is complete and fair.",
            "bn": "এরপর দুজনেই বলেন, পৌঁছানোর পরে কী হবে। তাবারী বলেন, আল্লাহ তার ব্যাপারে যা ফয়সালা করার করবেন, তার সঙ্গে যা করার করবেন। ইবন কাসীর বলেন, তিনি তাঁর সৃষ্টির মধ্যে যেমন ইচ্ছা ফয়সালা করেন, আর তিনি ন্যায়বিচারক, অণু পরিমাণও কারও উপর জুলুম করেন না। সা'দী বলেন, আল্লাহ তাকে প্রতিদান দেবেন, তার হিসাব পুরোপুরি চুকিয়ে দেবেন। ভালো হলে ভালো, মন্দ হলে মন্দ। তাই আয়াতের এই একাকীত্ব অবহেলা নয়। এ হলো এমন এক শুনানির পরিবেশ, যা পূর্ণাঙ্গ আর ন্যায্য।"
          }
        ]
      },
      {
        "h": {
          "en": "When Wealth and Sons Stay Behind",
          "bn": "সম্পদ ও সন্তান যখন পেছনে থাকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi supports his gloss with 26:88 and 26:89: the Day when neither wealth nor sons will benefit, except one who comes to Allah with a sound heart. Then he draws the conclusion in one line: nothing will benefit him except the deeds he sent ahead. As-Sa'di supports his own gloss with 6:94: you have come to Us alone, furada, as We created you the first time. The verse in al-An'am uses the plural of the same word, and each commentator reaches for a verse that makes the same point from another place.",
            "bn": "কুরতুবী তাঁর ব্যাখ্যার সমর্থনে আনেন ২৬:৮৮ ও ২৬:৮৯ আয়াত: সেদিন সম্পদ ও সন্তান কোনো কাজে আসবে না, শুধু সে ছাড়া যে আল্লাহর কাছে আসবে বিশুদ্ধ অন্তর নিয়ে। তারপর তিনি এক বাক্যে উপসংহার টানেন: আগে পাঠানো আমল ছাড়া আর কিছুই তার উপকারে আসবে না। সা'দী তাঁর ব্যাখ্যার সমর্থনে আনেন ৬:৯৪ আয়াত: তোমরা আমার কাছে এসেছ একা একা, ফুরাদা, যেমন প্রথমবার তোমাদের সৃষ্টি করেছিলাম। সূরা আনআমের আয়াতে একই শব্দের বহুবচন এসেছে। দুজন তাফসীরকারই এমন আয়াত বেছে নেন, যা অন্য জায়গা থেকে একই কথা বলে।"
          },
          {
            "en": "Within Maryam itself the word has already been heard. The man of 19:77 said he would surely be given wealth and children, and 19:80 answers him: We shall inherit what he speaks of, and he will come to Us alone, farda. That verse is about a single boaster; this verse widens the word to everyone in the heavens and the earth. What the boaster expected to bring with him is the very list that the commentators on 19:95 give as absent: wealth, children and helpers.",
            "bn": "সূরা মারইয়ামের ভেতরেই শব্দটি আগে একবার এসেছে। ১৯:৭৭ আয়াতের লোকটি বলেছিল, তাকে অবশ্যই সম্পদ আর সন্তান দেওয়া হবে। ১৯:৮০ আয়াত তার জবাব দেয়: সে যা বলে তার উত্তরাধিকারী হব আমি, আর সে আমার কাছে আসবে একা, ফারদা। সেই আয়াত এক অহংকারী মানুষকে নিয়ে। এ আয়াত শব্দটিকে ছড়িয়ে দেয় আসমান ও জমিনের সবার উপর। অহংকারী লোকটি যা সঙ্গে নিয়ে যাওয়ার আশা করেছিল, ১৯:৯৫ আয়াতের তাফসীরকারেরা ঠিক সেগুলোকেই অনুপস্থিত বলে গণ্য করেন: সম্পদ, সন্তান আর সাহায্যকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "No Interpreter Standing Between",
          "bn": "মাঝখানে কোনো দোভাষী নেই"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it (the narrations in Ibn Kathir's grouped passage belong to 19:90 and 19:91), and none gives an occasion of revelation for it. Two narrations in Sahih al-Bukhari describe the same scene in general terms. Neither is reported about this verse, and neither should be read as its explanation; they stand beside it. The first, from 'Adi ibn Hatim, speaks of each person facing his Lord with no go-between. The second, from Anas ibn Malik, speaks of what turns back at the grave and what stays.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও উল্লেখ করেনি। ইবন কাসীরের একত্র আলোচনায় যে বর্ণনাগুলো আছে, সেগুলো ১৯:৯০ ও ১৯:৯১ আয়াতের। সহীহ বুখারীতে দুটি বর্ণনা আছে, যা সাধারণভাবে একই দৃশ্যের কথা বলে। কোনোটিই এ আয়াত সম্পর্কে বর্ণিত নয়, তাই কোনোটিকেই এর ব্যাখ্যা হিসেবে পড়া ঠিক হবে না। এগুলো আয়াতের পাশে রাখা যায়, এই পর্যন্ত। প্রথমটি আদী ইবন হাতিম (রাঃ) থেকে, মাঝখানে কেউ ছাড়া রবের মুখোমুখি হওয়ার কথা। দ্বিতীয়টি আনাস ইবন মালিক (রাঃ) থেকে, কবর থেকে কী ফিরে আসে আর কী থেকে যায় তার কথা।"
          },
          {
            "en": "'Adi ibn Hatim reported that the Messenger of Allah ﷺ said: \"There will be none among you but his Lord will talk to him, and there will be no interpreter between him and Allah. He will look to his right and see nothing but his deeds which he has sent forward, and will look to his left and see nothing but his deeds which he has sent forward, and will look in front of him and see nothing but the (Hell) Fire facing him. So save yourself from the (Hell) Fire even with half a date (given in charity).\" (Bukhari 7512)",
            "bn": "আদী ইবন হাতিম (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের প্রত্যেকের সঙ্গে তার রব কথা বলবেন, তার আর তাঁর মাঝে কোনো দোভাষী থাকবে না। সে ডান দিকে তাকাবে, নিজের আগে পাঠানো আমল ছাড়া কিছুই দেখবে না। বাঁ দিকে তাকাবে, আগে পাঠানো আমল ছাড়া কিছুই দেখবে না। সামনে তাকাবে, মুখের সামনে জাহান্নাম ছাড়া কিছুই দেখবে না। অতএব আধখানা খেজুর দিয়ে হলেও জাহান্নাম থেকে বাঁচো।\" (বুখারী ৭৫১২)"
          },
          {
            "en": "Anas ibn Malik reported that the Messenger of Allah ﷺ said: \"When carried to his grave, a dead person is followed by three, two of which return (after his burial) and one remains with him: his relative, his property, and his deeds follow him; relatives and his property go back while his deeds remain with him.\" (Bukhari 6514) Both reports are in al-Bukhari's Sahih. The second reads almost like as-Sa'di's line, but it is the reader, not as-Sa'di, who sets the two side by side.",
            "bn": "আনাস ইবন মালিক (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"মৃত ব্যক্তির পেছনে পেছনে তিনটি জিনিস যায়। দুটি ফিরে আসে, একটি তার সঙ্গে থেকে যায়। তার পেছনে যায় তার পরিবার, তার সম্পদ আর তার আমল। পরিবার ও সম্পদ ফিরে আসে, থেকে যায় তার আমল।\" (বুখারী ৬৫১৪) দুটি বর্ণনাই সহীহ বুখারীর। দ্বিতীয়টি পড়লে সা'দীর বাক্যটির কথা মনে পড়ে। তবে দুটিকে পাশাপাশি রাখছেন পাঠক নিজে, সা'দী নন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Servant, Never a Son",
          "bn": "বান্দা, সন্তান কখনো নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his note on 19:95 with a remark he relays from al-Qushayri. The verse, al-Qushayri says, carries a hint: you would not accept for yourselves that your own children be made your slaves, and all are His servants, so how have you accepted for Him what you do not accept for yourselves? The note goes on to set this beside a like rebuttal, of those who would not accept daughters for themselves yet said the angels, and their idols, were daughters of Allah, and it quotes 6:136.",
            "bn": "১৯:৯৫ আয়াতের আলোচনা কুরতুবী শেষ করেন কুশাইরীর একটি কথা উদ্ধৃত করে। কুশাইরী বলেন, আয়াতে একটি ইঙ্গিত আছে। নিজের সন্তানকে নিজের গোলাম বানানো তোমরা নিজেদের জন্য মেনে নাও না। অথচ সবাই তাঁর বান্দা। তাহলে যা নিজেদের জন্য মেনে নাও না, তা তাঁর জন্য কীভাবে মেনে নিলে? আলোচনাটি এরপর এর পাশে রাখে একই ধরনের আরেকটি জবাব। সেটি তাদের নিয়ে, যারা নিজেদের জন্য কন্যাসন্তান পছন্দ করত না, অথচ ফেরেশতাদের, আর তাদের মূর্তিগুলোকেও, আল্লাহর কন্যা বলত। সঙ্গে উদ্ধৃত হয় ৬:১৩৬ আয়াত।"
          },
          {
            "en": "Under 19:93 al-Qurtubi makes a related point: the verse places sonship and servitude at opposite ends, denying the first and affirming the second. That is why the passage can end where it does. The claim made in 19:88 is answered not only by His majesty but by the arrival of every creature as a servant, and alone. These verses describe that claim, and the boaster of 19:77, as the text describes them; they license nothing against any living person or community.",
            "bn": "১৯:৯৩ আয়াতের আলোচনায় কুরতুবী এর কাছাকাছি একটি কথা বলেন: আয়াতটি সন্তান হওয়া আর বান্দা হওয়াকে দুই বিপরীত প্রান্তে রেখেছে। প্রথমটিকে নাকচ করেছে, দ্বিতীয়টিকে সাব্যস্ত করেছে। তাই অংশটি এখানে এসে শেষ হতে পারে। ১৯:৮৮ আয়াতের দাবির জবাব দেওয়া হয়েছে শুধু তাঁর মহিমা দিয়ে নয়, বরং প্রতিটি সৃষ্টির বান্দা হয়ে, একা হয়ে হাজির হওয়ার কথা দিয়েও। এ আয়াতগুলো সেই দাবি আর ১৯:৭৭ আয়াতের অহংকারী লোকটির কথা বলে ঠিক যেভাবে কুরআন বলেছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving Alone, Preparing Now",
          "bn": "একা পৌঁছানো, প্রস্তুতি এখনই"
        },
        "p": [
          {
            "en": "Read slowly, the verse removes three supports people lean on: those who would defend them, the wealth that gives them standing, and the children through whom they feel carried forward. The commentators do not say these are worthless in this life; they say these will not come. As-Sa'di's phrase is the one to carry away: nothing is with him except his deed. What a person does is the only companion the verse leaves in place.",
            "bn": "ধীরে পড়লে দেখা যায়, আয়াতটি মানুষের ভর দেওয়ার তিনটি অবলম্বন সরিয়ে নেয়: যারা তার পক্ষে লড়ত, যে সম্পদ তাকে মর্যাদা দেয়, আর যে সন্তানদের মাধ্যমে সে নিজেকে টিকে থাকতে দেখে। তাফসীরকারেরা বলেন না যে দুনিয়ার জীবনে এগুলো মূল্যহীন। তাঁরা বলেন, এগুলো সঙ্গে যাবে না। সা'দীর কথাটাই মনে রাখার মতো: তার আমল ছাড়া তার সঙ্গে কিছুই নেই। মানুষের আমলই একমাত্র সঙ্গী, যাকে আয়াতটি সরিয়ে দেয় না।"
          },
          {
            "en": "That turns a fearful picture into a practical one. If each will come alone, the time to prepare is now, while helpers, wealth and family are still here and can be spent in obedience. The next verse, 19:96, speaks of the love ar-Rahman sets for those who believe and do righteous deeds, and it has its own article. This one leaves the reader with a single figure, counted and known, walking toward the Most Merciful with what he sent ahead.",
            "bn": "এতে ভয়ের ছবিটা হয়ে ওঠে কাজের কথা। প্রত্যেকে যদি একাই যায়, তবে প্রস্তুতির সময় এখনই, যখন সাহায্যকারী, সম্পদ আর পরিবার এখনো কাছে আছে, আর তাদের আল্লাহর আনুগত্যে কাজে লাগানো যায়। পরের আয়াত ১৯:৯৬ বলে, যারা ঈমান আনে আর সৎকাজ করে, রাহমান তাদের জন্য ভালোবাসা তৈরি করে দেবেন। তার আলোচনা আলাদা প্রবন্ধে। এ আয়াত পাঠকের সামনে রেখে যায় একটি মাত্র মানুষকে, গোনা ও চেনা, যে নিজের আগে পাঠানো আমল নিয়ে পরম দয়াময়ের দিকে হেঁটে যাচ্ছে।"
          }
        ]
      }
    ]
  },
  "19:96": {
    "sections": [
      {
        "h": {
          "en": "After Each Comes Alone",
          "bn": "একা হাজিরার পরের আয়াত"
        },
        "p": [
          {
            "en": "Inna-lladhina amanu wa 'amilu-s-salihati sa-yaj'alu lahumu-r-rahmanu wudda: those who believe and do righteous deeds, ar-Rahman will make for them love. The verse arrives straight after a scene of solitude. In 19:93 everyone in the heavens and the earth comes to ar-Rahman as a servant; in 19:94 He has taken account of them and counted them exactly; in 19:95 each of them comes to Him on the Day of Resurrection alone. Against that picture of every soul standing by itself, the next sentence speaks of hearts drawn together.",
            "bn": "ইন্নাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি সাইয়াজআলু লাহুমুর রাহমানু উদ্দা: যারা ঈমান আনে আর সৎকাজ করে, রাহমান তাদের জন্য ভালোবাসা তৈরি করে দেবেন। আয়াতটি আসে একাকীত্বের এক দৃশ্যের ঠিক পরে। ১৯:৯৩ আয়াতে আসমান ও জমিনের প্রত্যেকে রাহমানের কাছে আসে বান্দা হয়ে। ১৯:৯৪ আয়াতে তিনি তাদের ঘিরে রেখেছেন, গুনে গুনে হিসাব রেখেছেন। ১৯:৯৫ আয়াতে কিয়ামতের দিন তাদের প্রত্যেকে তাঁর কাছে আসবে একা। প্রতিটি প্রাণ যখন নিজের ভারে একা দাঁড়িয়ে, ঠিক তখনই পরের বাক্যটি শোনায় মনের সঙ্গে মন জুড়ে যাওয়ার কথা।"
          },
          {
            "en": "Two plain features of the wording frame what the commentators say. The verb is future: He will make, a promise standing ahead of its fulfilment. And the giver is named ar-Rahman, the name that also closes 19:93, so the Most Merciful before whom every servant stands alone is He who sets love around the believers. The word wudd is a noun of love and affection. The commentators gloss it with hubb and mahabba, both meaning love, and they differ on where and when it is placed; the sections below follow them.",
            "bn": "শব্দচয়নের দুটি সহজ দিক তাফসীরকারদের সব কথার কাঠামো তৈরি করে দেয়। ক্রিয়াটি ভবিষ্যৎকালের: তিনি করে দেবেন। প্রতিশ্রুতিটা আগে এসে দাঁড়িয়ে আছে, পূরণ হবে পরে। আর দাতার নাম এসেছে রাহমান, ১৯:৯৩ আয়াতও শেষ হয়েছে এই নামে। যে পরম দয়াময়ের সামনে প্রত্যেক বান্দা একা দাঁড়াবে, মুমিনদের চারপাশে ভালোবাসা বিছিয়ে দেবেন তিনিই। উদ্দ শব্দের অর্থ ভালোবাসা ও মমতা। তাফসীরকারেরা একে বোঝান হুব্ব ও মাহাব্বা দিয়ে, দুটোরই মানে ভালোবাসা। এ ভালোবাসা কোথায় আর কখন দেওয়া হবে, তা নিয়ে তাঁদের মত ভিন্ন। পরের অংশগুলো তাঁদের কথা ধরে এগোবে।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Word Wudd Was Glossed",
          "bn": "উদ্দ শব্দের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari reads the promise as wudd in this world, in the breasts of His believing servants, and says the people of interpretation said much the same. He then lines up the reports. From Ibn Abbas (RA), through Mujahid: love among people in this world. Through 'Ali ibn Abi Talhah, a single word: hubban, love. Al-Baghawi glosses wudd as mahabba, al-Qurtubi as love in the hearts of His servants, and the Muyassar as love and affection in the hearts of His servants. On the bare meaning, the commentaries speak with one voice.",
            "bn": "তাবারী প্রতিশ্রুতিটি পড়েন এভাবে: দুনিয়াতেই ভালোবাসা, তাঁর মুমিন বান্দাদের বুকে। তিনি জানান, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন। তারপর তিনি বর্ণনাগুলো সাজিয়ে দেন। ইবন আব্বাস (রাঃ) থেকে মুজাহিদের সূত্রে: দুনিয়ায় মানুষের মাঝে ভালোবাসা। আলী ইবন আবী তালহার সূত্রে মাত্র একটি শব্দ: হুব্বান, ভালোবাসা। বাগাভী উদ্দ-এর অর্থ করেন মাহাব্বা। কুরতুবীর ভাষায় তাঁর বান্দাদের অন্তরে ভালোবাসা, মুয়াসসারের ভাষায় তাঁর বান্দাদের অন্তরে মাহাব্বা ও মমতা। শব্দের মূল অর্থে তাফসীরগুলো তাই একমত।"
          },
          {
            "en": "The reports then show the love running in two directions. Mujahid, by several chains in at-Tabari: He loves them and makes them beloved to His creation, or in another wording, to the believers. Sa'id ibn Jubayr from Ibn Abbas (RA) says the same, and Ibn Kathir adds that ad-Dahhak and others said it too. Al-'Awfi's report from Ibn Abbas (RA) widens the gift: affection from the Muslims in this world, good provision, and a truthful tongue. So the wudd begins with Allah's own love and reaches people's hearts after it.",
            "bn": "এরপর বর্ণনাগুলো দেখায়, ভালোবাসা বইছে দুই দিকে। তাবারীতে কয়েকটি সূত্রে মুজাহিদের কথা: তিনি তাদের ভালোবাসেন এবং তাঁর সৃষ্টির কাছে তাদের প্রিয় করে দেন। আরেক বর্ণনায় আছে, মুমিনদের কাছে প্রিয় করে দেন। সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ) থেকে একই কথা বলেন। ইবন কাসীর যোগ করেন, দাহহাক ও আরও অনেকে এমনটিই বলেছেন। ইবন আব্বাস (রাঃ) থেকে আওফীর বর্ণনায় দানটা আরও প্রশস্ত: দুনিয়ায় মুসলিমদের ভালোবাসা, উত্তম রিজিক আর সত্যবাদী জবান। অর্থাৎ উদ্দ শুরু হয় আল্লাহর নিজের ভালোবাসা দিয়ে, তারপর তা পৌঁছায় মানুষের অন্তরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Two Conditions Named",
          "bn": "যে দুটি শর্তের কথা আছে"
        },
        "p": [
          {
            "en": "The promise is tied to two things, and the commentators spell both out. At-Tabari: those who believed in Allah and His messengers, affirmed what came to them from their Lord and acted on it, treating as lawful what it made lawful and as forbidden what it forbade. Al-Qurtubi glosses amanu as saddaqu, they affirmed as true. The Muyassar: they believed in Allah, followed His messengers, and did righteous deeds in keeping with His law. Faith here is not a feeling kept private; in every gloss it is belief that has turned into conduct.",
            "bn": "প্রতিশ্রুতিটা দুটি জিনিসের সঙ্গে বাঁধা, আর তাফসীরকারেরা দুটিই খুলে বলেছেন। তাবারীর ব্যাখ্যা: যারা আল্লাহ ও তাঁর রাসূলদের প্রতি ঈমান এনেছে, রবের কাছ থেকে যা এসেছে তা সত্য বলে মেনেছে এবং সে অনুযায়ী আমল করেছে। তার হালালকে হালাল আর হারামকে হারাম মেনেছে। কুরতুবী আমানূ-র অর্থ করেন সাদ্দাকূ, অর্থাৎ সত্য বলে মেনে নিয়েছে। মুয়াসসারের ভাষায়: তারা আল্লাহর প্রতি ঈমান এনেছে, রাসূলদের অনুসরণ করেছে আর তাঁর শরীয়ত মেনে সৎকাজ করেছে। এখানে ঈমান মনের গোপন অনুভূতি নয়। প্রতিটি ব্যাখ্যায় তা এমন বিশ্বাস, যা আচরণে রূপ নিয়েছে।"
          },
          {
            "en": "Ibn Kathir defines righteous deeds as the deeds that please Allah because they follow the law brought by Muhammad ﷺ. His verb for the gift is vivid: Allah plants (yaghrisu) love for these servants in the hearts of His righteous servants. He then adds that this is a matter that must come to pass, with no turning away from it. Notice what the verse does not ask of anyone. It names belief and righteous action, and then names who places the love. Being liked is not on the list of the servant's tasks.",
            "bn": "ইবন কাসীর সৎকাজের সংজ্ঞা দেন এভাবে: যে আমল আল্লাহকে সন্তুষ্ট করে, কারণ তা মুহাম্মাদ ﷺ-এর আনা শরীয়তের অনুসারী। দানটার জন্য তাঁর বেছে নেওয়া ক্রিয়াটি চোখে ছবি এনে দেয়: আল্লাহ তাঁর নেক বান্দাদের অন্তরে এদের প্রতি ভালোবাসা রোপণ করেন (ইয়াগরিসু)। তিনি আরও বলেন, এটা ঘটবেই, এ থেকে সরে যাওয়ার উপায় নেই। খেয়াল করুন, আয়াতটি কারও কাছে কী চায় না। এতে আছে ঈমান আর সৎকাজের কথা, তারপর আছে ভালোবাসা কে দেবেন তাঁর নাম। মানুষের প্রিয় হওয়া বান্দার কাজের তালিকায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Announced in Heaven Before Earth",
          "bn": "জমিনের আগে আসমানে ঘোষণা"
        },
        "p": [
          {
            "en": "Five of the commentaries attach one hadith to this verse. Ibn Kathir opens by saying that sound hadiths have come on it from the Messenger of Allah ﷺ by more than one route. Al-Qurtubi, al-Baghawi and as-Sa'di quote it, and Ma'arif al-Qur'an relays it through Ruh al-Ma'ani. Al-Qurtubi and Ibn Kathir both point to at-Tirmidhi's version, because its wording ties the report to this very verse. That version is given here whole, in the wording of at-Tirmidhi's collection, with the grade he himself gave it.",
            "bn": "পাঁচটি তাফসীর এ আয়াতের সঙ্গে একটি হাদীস জুড়ে দিয়েছে। ইবন কাসীর শুরুতেই বলেন, এ বিষয়ে রাসূলুল্লাহ ﷺ থেকে একাধিক সূত্রে সহীহ হাদীস এসেছে। কুরতুবী, বাগাভী ও সা'দী হাদীসটি উদ্ধৃত করেছেন, আর মাআরিফুল কুরআন তা এনেছে রূহুল মাআনী থেকে। কুরতুবী ও ইবন কাসীর দুজনেই তিরমিযীর বর্ণনার দিকে ইঙ্গিত করেন, কারণ সে বর্ণনার শব্দ হাদীসটিকে সরাসরি এ আয়াতের সঙ্গে বেঁধে দেয়। নিচে সেই বর্ণনা পুরোটা দেওয়া হলো, তিরমিযীর সংকলনের শব্দে, আর সঙ্গে তাঁর নিজের দেওয়া মান।"
          },
          {
            "en": "Jami' at-Tirmidhi 3161, from Abu Hurayrah (RA): the Messenger of Allah ﷺ said, \"When Allah loves a slave He calls Jibra'il, saying: Indeed I love so-and-so, so love him.\" He said: \"So he calls out in the heavens. Then love for him descends among the people of the earth. That is as in the saying of Allah: Verily, those who believe and work deeds of righteousness, the Most Gracious will grant love for them. And when Allah hates a slave He calls out to Jibra'il, saying: Indeed I hate so-and-so. So he calls out in the heavens. Then hatred for him descends upon the earth.\" At-Tirmidhi said: hasan sahih.",
            "bn": "জামে তিরমিযী ৩১৬১, আবু হুরায়রা (রাঃ) থেকে: রাসূলুল্লাহ ﷺ বলেছেন, \"আল্লাহ যখন কোনো বান্দাকে ভালোবাসেন, তখন জিবরীলকে ডেকে বলেন: আমি অমুককে ভালোবাসি, তুমিও তাকে ভালোবাসো।\" তিনি বলেন: \"তখন তিনি আসমানে ঘোষণা দেন। তারপর পৃথিবীবাসীর মাঝে তার জন্য ভালোবাসা নেমে আসে। এটাই আল্লাহর এই বাণীর অর্থ: যারা ঈমান আনে ও সৎকাজ করে, রাহমান তাদের জন্য ভালোবাসা তৈরি করে দেবেন। আর আল্লাহ যখন কোনো বান্দাকে অপছন্দ করেন, তখন জিবরীলকে ডেকে বলেন: আমি অমুককে অপছন্দ করি। তখন তিনি আসমানে ঘোষণা দেন। তারপর পৃথিবীতে তার জন্য ঘৃণা নেমে আসে।\" তিরমিযী বলেছেন: হাসান সহীহ।"
          },
          {
            "en": "Al-Bukhari (3209) and Muslim (2637) carry the same hadith from Abu Hurayrah (RA) in their Sahihs without reciting the verse; there, acceptance (al-qabul) is placed for him on the earth, and Muslim's wording adds the counterpart of hatred. Al-Baghawi gives it through Malik, who said he reckoned the Prophet ﷺ said the like about hatred. Ibn Kathir also brings two further reports through Imam Ahmad, from Thawban (RA) and from Abu Umamah (RA), and labels each gharib, so they are not used here. The order of the sound report stays: heaven first, then earth.",
            "bn": "বুখারী (৩২০৯) ও মুসলিম (২৬৩৭) তাঁদের সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে একই হাদীস এনেছেন, তবে আয়াতটি তিলাওয়াতের উল্লেখ ছাড়া। সেখানে আছে, তারপর পৃথিবীতে তার জন্য গ্রহণযোগ্যতা (কাবূল) রেখে দেওয়া হয়। মুসলিমের বর্ণনায় অপছন্দের দিকটিও আছে। বাগাভী হাদীসটি এনেছেন ইমাম মালিকের সূত্রে। মালিক বলেছেন, তাঁর ধারণা, অপছন্দের ব্যাপারেও নবী ﷺ একই কথা বলেছিলেন। ইবন কাসীর ইমাম আহমাদের সূত্রে সাওবান (রাঃ) ও আবু উমামা (রাঃ) থেকে আরও দুটি বর্ণনা আনেন এবং দুটিকেই গরীব বলেন। তাই সেগুলো এখানে নেওয়া হয়নি। সহীহ বর্ণনার ক্রমটা থেকেই যায়: আগে আসমান, তারপর জমিন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Heart Turned, Hearts Turning",
          "bn": "মন ফেরালে মন ফেরে"
        },
        "p": [
          {
            "en": "Beside the hadith, the commentaries carry a saying of Harim ibn Hayyan. At-Tabari reports it through Qatadah, who says \"it was mentioned to us\"; Ibn Kathir, al-Baghawi and al-Qurtubi give it too: no servant turns to Allah with his heart but Allah turns the hearts of the believers towards him, until He grants him their affection and their mercy. This is the tafsirs' report of Harim's own words, not a hadith. Qatadah's own comment on the verse is short: yes, by Allah, in the hearts of the people of faith.",
            "bn": "হাদীসের পাশাপাশি তাফসীরগুলোতে আছে হারিম ইবন হাইয়ানের একটি উক্তি। তাবারী তা এনেছেন কাতাদার সূত্রে, যিনি বলেন, \"আমাদের কাছে উল্লেখ করা হয়েছে\"। ইবন কাসীর, বাগাভী ও কুরতুবীও উক্তিটি এনেছেন: কোনো বান্দা যখন অন্তর দিয়ে আল্লাহর দিকে ফেরে, আল্লাহ তখন মুমিনদের অন্তর তার দিকে ফিরিয়ে দেন, শেষে তাদের ভালোবাসা ও দয়া তার রিজিক করে দেন। এটি হারিমের নিজের কথা, তাফসীরগুলো তা বর্ণনা করেছে। এটি হাদীস নয়। আয়াত নিয়ে কাতাদার নিজের মন্তব্য ছোট: হ্যাঁ, আল্লাহর কসম, ঈমানদারদের অন্তরে।"
          },
          {
            "en": "Through the same Qatadah, at-Tabari and Ibn Kathir add a saying of 'Uthman ibn 'Affan (RA): no servant does good or evil but Allah clothes him in the cloak of his deed. As-Sa'di gives a reason from inside the verse: Allah made love for them because they loved Him, so He made them beloved to His friends and loved ones. Read together, the three say one thing from different sides. The heart that turns towards Allah is answered by hearts turning towards it, and what a person does long enough becomes what others see on him.",
            "bn": "একই কাতাদার সূত্রে তাবারী ও ইবন কাসীর উসমান ইবন আফফান (রাঃ)-এর একটি উক্তি যোগ করেন: কোনো বান্দা ভালো বা মন্দ যা-ই করুক, আল্লাহ তাকে তার আমলের চাদর পরিয়ে দেন। সা'দী আয়াতের ভেতর থেকেই একটা কারণ দেখান: আল্লাহ তাদের জন্য ভালোবাসা তৈরি করেছেন, কারণ তারা তাঁকে ভালোবেসেছে। তাই তিনি তাঁর বন্ধু ও প্রিয়জনদের কাছে তাদের প্রিয় করে দিয়েছেন। তিনটি কথা একসঙ্গে পড়লে বোঝা যায়, সবাই একই কথা বলছেন ভিন্ন দিক থেকে। যে মন আল্লাহর দিকে ফেরে, তার জবাবে অন্য মনগুলো তার দিকে ফেরে। আর মানুষ দীর্ঘদিন যা করে, অন্যেরা তার গায়ে সেটাই দেখতে পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven Months of Being Watched",
          "bn": "সাত মাস লোকের চোখে"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a story from al-Hasan al-Basri, through Ibn Abi Hatim. A man said: by Allah, I will worship Allah in a way I will be remembered for. At every prayer time he was seen standing in prayer, first into the mosque and last out, yet no one esteemed him. Seven months passed, and whenever he went by people they said: look at this show-off. Then he turned on himself: I see I am remembered only for bad; I will make all my deeds for Allah.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন হাসান বসরীর একটি ঘটনা দিয়ে, ইবন আবী হাতিমের সূত্রে। এক লোক বলল: আল্লাহর কসম, আমি এমনভাবে আল্লাহর ইবাদত করব, যাতে লোকে আমাকে মনে রাখে। প্রতি ওয়াক্তে তাকে দেখা যেত দাঁড়িয়ে নামায পড়ছে। মসজিদে সে ঢুকত সবার আগে, বের হত সবার শেষে। তবু কেউ তাকে সম্মান করত না। এভাবে সাতটি মাস কেটে গেল। যে দলের পাশ দিয়েই সে যেত, তারা বলত: দেখো, এই সেই লোকদেখানো লোক। তখন সে নিজের দিকে ফিরে বলল: দেখছি মানুষ আমাকে শুধু মন্দ দিয়েই মনে রাখে। এবার আমার সব আমল হবে আল্লাহর জন্য।"
          },
          {
            "en": "He changed nothing but his intention and added nothing to the deeds he already did. Afterwards, when he passed the same people, they said: may Allah have mercy on so-and-so now. Al-Hasan then recited this verse. As-Sa'di describes what such love brings with it: when servants have affection in people's hearts, many of their affairs are made easy, and they receive good things, prayers made for them, guidance, acceptance and leadership. The story shows the order. The love came as fruit once he stopped chasing it.",
            "bn": "সে কেবল নিয়ত বদলাল। আগের আমলের সঙ্গে নতুন কিছুই যোগ করল না। এরপর যখন সে সেই লোকদের পাশ দিয়ে যেত, তারা বলত: আল্লাহ এবার অমুকের উপর রহম করুন। হাসান তারপর এ আয়াতটি তিলাওয়াত করেন। সা'দী বলেন, এমন ভালোবাসা সঙ্গে কী নিয়ে আসে। মানুষের অন্তরে যাদের জন্য মমতা থাকে, তাদের অনেক কাজ সহজ হয়ে যায়। তারা পায় কল্যাণ, মানুষের দোয়া, পথনির্দেশ, গ্রহণযোগ্যতা আর নেতৃত্ব। ঘটনাটা ক্রমটা দেখিয়ে দেয়। যখন সে ভালোবাসার পিছু ছোটা বন্ধ করল, তখনই ভালোবাসা এল ফল হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "This World, or That Day",
          "bn": "দুনিয়ায়, নাকি সেই দিনে"
        },
        "p": [
          {
            "en": "On when the love is placed, the commentaries keep two views. At-Tabari puts it in this world, and so do his reports from Ibn Abbas (RA) and Mujahid: love among people, and among the Muslims, in this world. Al-Qurtubi records another view, introduced with qila, it was said: Allah will make love for them in the hearts of the believers and the angels on the Day of Resurrection. His own comment joins them without cancelling either: whoever is beloved in this world is so in the Hereafter, for Allah loves only a believer who is God-fearing.",
            "bn": "ভালোবাসা কখন দেওয়া হবে, এ নিয়ে তাফসীরে দুটি মত আছে। তাবারী একে রাখেন দুনিয়ায়, আর ইবন আব্বাস (রাঃ) ও মুজাহিদ থেকে তাঁর বর্ণনাগুলোও তাই বলে: দুনিয়ায় মানুষের মাঝে, মুসলিমদের মাঝে ভালোবাসা। কুরতুবী আরেকটি মত আনেন 'কীলা' (বলা হয়েছে) শব্দে: কিয়ামতের দিন আল্লাহ মুমিন ও ফেরেশতাদের অন্তরে তাদের জন্য ভালোবাসা তৈরি করবেন। তাঁর নিজের মন্তব্য দুটিকে মিলিয়ে দেয়, কোনোটিকে বাতিল না করে। দুনিয়ায় যে প্রিয়, আখিরাতেও সে প্রিয়। কারণ আল্লাহ শুধু মুত্তাকী মুমিনকেই ভালোবাসেন।"
          },
          {
            "en": "Ma'arif al-Qur'an stresses the bond among believers themselves. For those steadfast in faith, it says, Allah creates an environment of friendship and love for each other, and by their conduct they win the admiration and respect of those they meet. It sets beside the verse the prayer of Ibrahim (AS) in 14:37, that hearts among people should incline towards the family he left in the valley of Makkah. The prayer was granted, it says, so that people still love Makkah and travel to it at heavy cost and through hardship.",
            "bn": "মাআরিফুল কুরআন জোর দেয় মুমিনদের নিজেদের পারস্পরিক বন্ধনের উপর। তার ভাষ্যে, ঈমানে যারা অবিচল, আল্লাহ তাদের মাঝে পরস্পরের প্রতি বন্ধুত্ব ও ভালোবাসার আবহ তৈরি করে দেন। আর আচার-আচরণের গুণে তারা যার সংস্পর্শেই আসে, তার শ্রদ্ধা ও সম্মান পায়। আয়াতের পাশে সে রাখে ১৪:৩৭ আয়াতে ইবরাহীম (আঃ)-এর দোয়া। মক্কার উপত্যকায় যে পরিবারকে তিনি রেখে এসেছিলেন, মানুষের অন্তর যেন তাদের দিকে ঝুঁকে পড়ে। মাআরিফ বলে, দোয়াটি কবুল হয়েছে। তাই মানুষ আজও মক্কাকে ভালোবাসে, বহু খরচ আর কষ্ট সয়ে সেখানে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports on the Occasion",
          "bn": "নাযিলের উপলক্ষ নিয়ে বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes that the commentators differ over whom the verse came down about. One report, from al-Bara' ibn 'Azib (RA), which he says ath-Tha'labi mentioned: the Prophet ﷺ told 'Ali (RA) to say, O Allah, make for me a covenant with You and make for me affection in the hearts of the believers, and the verse came down. He also gives a saying of Ibn Abbas (RA) that it came down about 'Abd ar-Rahman ibn 'Awf (RA), for whom Allah placed such affection that every believer honoured him. Al-Qurtubi grades neither report.",
            "bn": "কুরতুবী জানান, আয়াতটি কার ব্যাপারে নাযিল হয়েছে তা নিয়ে মতভেদ আছে। একটি বর্ণনা বারা ইবন আযিব (রাঃ) থেকে, কুরতুবী বলেন সা'লাবী এটি উল্লেখ করেছেন: নবী ﷺ আলী (রাঃ)-কে বললেন, বলো, হে আল্লাহ, তোমার কাছে আমার জন্য একটি অঙ্গীকার রাখো, আর মুমিনদের অন্তরে আমার জন্য মমতা দাও। তখন আয়াতটি নাযিল হয়। তিনি ইবন আব্বাস (রাঃ)-এর একটি উক্তিও আনেন: আয়াতটি নাযিল হয়েছে আবদুর রহমান ইবন আওফ (রাঃ)-এর ব্যাপারে। আল্লাহ মানুষের অন্তরে তাঁর জন্য এমন মমতা দিয়েছিলেন যে প্রত্যেক মুমিন তাঁকে সম্মান করত। কুরতুবী কোনো বর্ণনারই মান উল্লেখ করেননি।"
          },
          {
            "en": "At-Tabari says it was mentioned that the verse came down about 'Abd ar-Rahman ibn 'Awf (RA), and gives a chain to him: when he emigrated to Madinah he felt the parting from people he had known in Makkah, Shaybah and 'Utbah ibn Rabi'ah and Umayyah ibn Khalaf among them. Ibn Kathir calls this a mistake, since the whole surah is Makkan with nothing in it revealed after the Hijrah, and says its chain is not sound. These reports stand here only as the tafsirs carry them; the verse's own words are general, for all who believe and do righteous deeds.",
            "bn": "তাবারী বলেন, উল্লেখ করা হয়েছে যে আয়াতটি নাযিল হয়েছে আবদুর রহমান ইবন আওফ (রাঃ)-এর ব্যাপারে। তিনি তাঁর পর্যন্ত একটি সনদও দেন: মদীনায় হিজরতের পর মক্কার পরিচিত লোকদের ছেড়ে আসার কষ্ট তিনি মনে অনুভব করেছিলেন। তাদের মধ্যে ছিল শাইবা ও উতবা ইবন রাবীআ এবং উমাইয়া ইবন খালাফ। ইবন কাসীর একে ভুল বলেন। কারণ গোটা সূরাটি মক্কী, হিজরতের পর এর কিছুই নাযিল হয়নি। তিনি আরও বলেন, এর সনদ সহীহ নয়। এ বর্ণনাগুলো এখানে এসেছে কেবল তাফসীরে যেভাবে আছে সেভাবে। আয়াতের নিজের ভাষা সবার জন্য, যারাই ঈমান আনে ও সৎকাজ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eased on the Prophet's Tongue",
          "bn": "নবীর ভাষায় সহজ করা বাণী"
        },
        "p": [
          {
            "en": "Two verses then close the surah. In Ibn Kathir's explanation, 19:97 says the Qur'an was made easy on the Prophet's ﷺ tongue, in pure and eloquent Arabic, to give glad tidings to the God-fearing, those who answer Allah and believe in His Messenger, and to warn a people ludda, who have turned from the truth towards falsehood. 19:98 asks whether any of the destroyed generations can be seen, or a whisper of them heard. These verses describe what they describe and license nothing against any living person or community.",
            "bn": "এরপর দুটি আয়াত দিয়ে সূরাটি শেষ হয়। ইবন কাসীরের ব্যাখ্যায় ১৯:৯৭ আয়াত বলে, কুরআনকে নবী ﷺ-এর ভাষায়, বিশুদ্ধ ও প্রাঞ্জল আরবিতে সহজ করা হয়েছে। উদ্দেশ্য, মুত্তাকীদের সুসংবাদ দেওয়া, অর্থাৎ যারা আল্লাহর ডাকে সাড়া দেয় ও তাঁর রাসূলের প্রতি ঈমান আনে। আর লুদ্দ সম্প্রদায়কে সতর্ক করা, যারা সত্য থেকে সরে মিথ্যার দিকে ঝুঁকেছে। ১৯:৯৮ আয়াত প্রশ্ন করে, ধ্বংস হওয়া প্রজন্মগুলোর কাউকে কি দেখা যায়, তাদের ক্ষীণ আওয়াজও কি শোনা যায়? এ আয়াতগুলো যা বর্ণনা করে কেবল তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না।"
          },
          {
            "en": "Read in order, the promise of love sits just before the verse about glad tidings for the God-fearing, and the surah ends on generations of whom no sound is left. What the verse asks of a reader is plain. Keep to the two named conditions, belief and righteous deeds, and leave the hearts to ar-Rahman. The man in al-Hasan's story did the same prayers before and after; only the one he did them for changed. Whatever affection follows is placed, in the hadith's order, in heaven first and then on earth.",
            "bn": "ক্রম ধরে পড়লে দেখা যায়, ভালোবাসার প্রতিশ্রুতি এসেছে মুত্তাকীদের সুসংবাদের আয়াতের ঠিক আগে। আর সূরা শেষ হয়েছে এমন প্রজন্মের কথায়, যাদের কোনো আওয়াজও আর বাকি নেই। পাঠকের কাছে আয়াতটির চাওয়া সোজা। নাম ধরে বলা দুটি শর্তে অটল থাকুন: ঈমান আর সৎকাজ। অন্তরগুলোর ভার ছেড়ে দিন রাহমানের হাতে। হাসান বসরীর ঘটনার লোকটি আগে ও পরে একই নামায পড়েছিল। বদলেছিল শুধু, কার জন্য পড়ছে সেটা। এরপর যে মমতা আসে, হাদীসের ক্রম অনুযায়ী তা রাখা হয় আগে আসমানে, তারপর জমিনে।"
          }
        ]
      }
    ]
  }
});
