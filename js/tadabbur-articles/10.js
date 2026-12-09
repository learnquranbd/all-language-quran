/**
 * Tadabbur long-form articles — surah 10.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "10:1": {
    "sections": [
      {
        "h": {
          "en": "Five Words Opening Yunus",
          "bn": "পাঁচ শব্দে ইউনুসের সূচনা"
        },
        "p": [
          {
            "en": "Surat Yunus opens with five words: Alif Lam Ra, then tilka ayatu l-kitabi l-hakim, these are the verses of the wise Book. Al-Qurtubi records that the sura is Makki in the view of al-Hasan, 'Ikrima, 'Ata' and Jabir. Ibn 'Abbas, he adds, excepted three verses beginning at 10:94; Muqatil excepted two; al-Kalbi excepted only 10:40, saying it came down at Madina about the Jews; and a group held that about forty verses from its start were revealed at Makka and the rest at Madina.",
            "bn": "সূরা ইউনুস শুরু হয় পাঁচটি শব্দে: আলিফ লাম রা, তারপর তিলকা আয়াতুল কিতাবিল হাকীম, এগুলো হাকীম কিতাবের আয়াত। কুরতুবী জানান, হাসান, ইকরিমা, আতা ও জাবিরের মতে সূরাটি মাক্কী। তিনি যোগ করেন, ইবন আব্বাস (রাঃ) ১০:৯৪ থেকে শুরু হওয়া তিনটি আয়াতকে এর বাইরে রেখেছেন। মুকাতিল বাদ দিয়েছেন দুটি আয়াত। কালবী বাদ দিয়েছেন শুধু ১০:৪০, তাঁর মতে সেটি মদীনায় ইহুদিদের প্রসঙ্গে নাযিল হয়। আর একদলের মত, শুরুর দিকের প্রায় চল্লিশটি আয়াত মক্কায় আর বাকিগুলো মদীনায় নাযিল হয়েছে।"
          },
          {
            "en": "Al-Baghawi states the first exception without naming anyone: Makki, except three verses from 'if you are in doubt' to the end. Ma'arif al-Qur'an likewise counts it Makki, with three verses revealed after the Hijra. It sums up the sura's subject as the proof of Allah's Oneness, the Messenger's mission and the certainty of the Hereafter, drawn from the universe we observe, with stories that warn those who ignore the open signs. It places Yunus after at-Tawba as a Makkan sura that argues by proofs, revealed before jihad was ordained.",
            "bn": "বাগাভী প্রথম ব্যতিক্রমটি কারও নাম না নিয়েই বলেন: সূরাটি মাক্কী, তবে 'যদি তুমি সন্দেহে থাকো' থেকে শেষ পর্যন্ত তিনটি আয়াত বাদে। মাআরিফুল কুরআনও একে মাক্কী ধরে, সঙ্গে হিজরতের পর নাযিল হওয়া তিনটি আয়াত। সূরার মূল বিষয় সেখানে এভাবে বলা হয়েছে: আল্লাহর একত্ব, রাসূলের রিসালাত আর আখিরাত যে অবধারিত, তার প্রমাণ। প্রমাণগুলো আসে চোখের সামনের এই জগৎ থেকে, সঙ্গে কিছু কাহিনি, যা আল্লাহর খোলা নিদর্শন উপেক্ষাকারীদের সতর্ক করে। তাওবার পর ইউনুসকে সেখানে দেখা হয় এমন এক মাক্কী সূরা হিসেবে, যা জিহাদের হুকুম আসার আগে নাযিল হয়েছে এবং কেবল যুক্তি-প্রমাণ দিয়ে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Alif Lam Ra, Briefly",
          "bn": "আলিফ লাম রা, সংক্ষেপে"
        },
        "p": [
          {
            "en": "Of Alif Lam Ra the early authorities gave several accounts, and none is settled here. Ibn 'Abbas, through Abu d-Duha, and ad-Dahhak read it as ana Allahu ara, I am Allah, I see; at-Tabari, al-Baghawi and Ibn Kathir relay it. Through 'Ikrima, Ibn 'Abbas called Alif Lam Ra, Ha Mim and Nun the letters of ar-Rahman spread apart, and Salim ibn 'Abdullah and Sa'id ibn Jubayr said the same. Qatada called it a name of the Qur'an, or of the sura; al-Hasan and 'Ikrima an oath; Mujahid the openings of suras; Muhammad ibn Yazid a call to attention.",
            "bn": "আলিফ লাম রা নিয়ে পূর্বসূরিরা কয়েক রকম ব্যাখ্যা দিয়েছেন, এখানে কোনোটির পক্ষে রায় দেওয়া হচ্ছে না। আবুদ দুহার সূত্রে ইবন আব্বাস (রাঃ) এবং দাহহাক এর অর্থ করেছেন আনাল্লাহু আরা, আমি আল্লাহ, আমি দেখি। তাবারী, বাগাভী ও ইবন কাসীর এ বর্ণনা এনেছেন। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, আলিফ লাম রা, হা মীম আর নূন হলো আর-রাহমান নামের ছড়িয়ে থাকা হরফ। সালিম ইবন আবদুল্লাহ ও সাঈদ ইবন জুবাইরও একই কথা বলেছেন। কাতাদার মতে এটি কুরআনের একটি নাম, অন্য বর্ণনায় সূরার নাম। হাসান ও ইকরিমার মতে এটি শপথ, মুজাহিদের মতে সূরার সূচনা, আর মুহাম্মাদ ইবন ইয়াযীদের মতে মনোযোগ আকর্ষণের ডাক।"
          },
          {
            "en": "At-Tabari explains why he lists these views at all: the same authorities said something different here from what they said on Alif Lam Mim, and for his own verdict he refers the reader back to the opening of al-Baqara. Ibn Kathir and al-Muyassar point back there too, and al-Baghawi notes that the spelled letters were discussed earlier. Ma'arif al-Qur'an reports that the Companions, the Successors and the salaf treated such letters as secret signs, and adds that nothing a Muslim must do depends on knowing them. 14:1 and 15:1 open with the same three letters.",
            "bn": "এত মত তাবারী কেন উল্লেখ করলেন, তার কারণ তিনি নিজেই বলেন: আলিফ লাম মীম নিয়ে এই বর্ণনাকারীরা যা বলেছিলেন, এখানে বলেছেন তার থেকে ভিন্ন কথা। আর নিজের রায়ের জন্য তিনি পাঠককে ফিরিয়ে দেন সূরা বাকারার শুরুতে। ইবন কাসীর ও মুয়াসসারও সেখানেই ফিরিয়ে দেন, আর বাগাভী মনে করিয়ে দেন, এই হরফগুলোর আলোচনা আগেই হয়ে গেছে। মাআরিফুল কুরআন জানায়, সাহাবা, তাবেঈন ও সালাফ এ হরফগুলোকে গোপন সংকেত বলে গণ্য করতেন। সঙ্গে যোগ করে, একজন মুসলিমের কোনো করণীয় এগুলোর অর্থ জানার উপর নির্ভর করে না। ১৪:১ ও ১৫:১ আয়াতও এই তিনটি হরফ দিয়েই শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Pointing Near or Far",
          "bn": "ইশারা কাছের, না দূরের"
        },
        "p": [
          {
            "en": "Tilka is a pointing word for something distant or absent, and that grammar drives the first reading. Mujahid said the verses meant are those of the Tawrat and the Injil; Qatada said the books that came before the Qur'an; al-Hasan, in Ibn Kathir's report, the Tawrat and the Zabur. Al-Qurtubi gives the reason in a clause: tilka points to an absent feminine thing. Al-Baghawi keeps the view as a 'some said': the verses He revealed before this, which is why He said tilka.",
            "bn": "তিলকা এমন ইশারাবাচক শব্দ, যা দূরের বা অনুপস্থিত কিছুর দিকে ইঙ্গিত করে। প্রথম ব্যাখ্যাটি দাঁড়িয়ে আছে এই ব্যাকরণের উপর। মুজাহিদ বলেছেন, এখানে উদ্দেশ্য তাওরাত ও ইঞ্জিলের আয়াত। কাতাদা বলেছেন, কুরআনের আগের কিতাবসমূহ। ইবন কাসীরের বর্ণনায় হাসানের মত, তাওরাত ও যাবুর। কুরতুবী কারণটা এক কথায় বলেন: তিলকা অনুপস্থিত স্ত্রীলিঙ্গবাচক কিছুর দিকে ইশারা করে। বাগাভী মতটি রাখেন 'কেউ কেউ বলেছেন' বলে: আল্লাহ এর আগে যে আয়াতগুলো নাযিল করেছিলেন, সেগুলো, আর সে কারণেই তিলকা বলা হয়েছে।"
          },
          {
            "en": "At-Tabari takes the other side and gives his reason. The better of the two readings, he says, is 'these are the verses of the Qur'an', with tilka in the sense of hadhihi, these here, because the Tawrat and the Injil have neither been mentioned before this point nor recited after it, so the statement has nothing to refer to. Al-Qurtubi calls the same reading the more correct, for that reason and one more: hakim is a description of the Qur'an, as 11:1 shows. He cites al-A'sha using tilka for what is at hand: tilka khayli, these are my horses.",
            "bn": "তাবারী অন্য পক্ষ নেন এবং কারণও জানান। তাঁর মতে দুই ব্যাখ্যার মধ্যে সঠিকতর হলো: এগুলো কুরআনের আয়াত, এখানে তিলকা মানে হাযিহি, অর্থাৎ এই যে এগুলো। কারণ এর আগে তাওরাত বা ইঞ্জিলের কোনো উল্লেখ আসেনি, পরেও তা পাঠ করা হয়নি, তাই কথাটা সেদিকে ফেরানোর কিছু নেই। কুরতুবীও এ ব্যাখ্যাকে বেশি সঠিক বলেন, একই কারণে, সঙ্গে আরেকটি কারণ যোগ করে: হাকীম কুরআনেরই গুণ, যার প্রমাণ ১১:১। হাতের কাছের জিনিসের জন্যও যে তিলকা বলা হয়, তার নজির হিসেবে তিনি আ'শার কবিতার চরণ আনেন: তিলকা খাইলী, এই যে আমার ঘোড়াগুলো।"
          },
          {
            "en": "Ibn Kathir's own gloss is plain: these are the verses of the Qur'an, firm and clear. After relaying Qatada's view that the earlier books are meant, he adds a pointed sentence: this is a view whose sense and meaning I do not know. Al-Baghawi, before his 'some said', opens with the same reading: tilka means these, and by the wise Book He meant the Qur'an. Ma'arif al-Qur'an narrows the pointing further, to the verses of this sura that follow.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা সরল: এগুলো সুদৃঢ় ও সুস্পষ্ট কুরআনের আয়াত। আগের কিতাবগুলোই উদ্দেশ্য, কাতাদার এই মত উল্লেখ করার পর তিনি একটি তীক্ষ্ণ বাক্য জুড়ে দেন: এ মতের দিক বা অর্থ কোনোটাই আমি বুঝি না। বাগাভীও 'কেউ কেউ বলেছেন' আনার আগে এই ব্যাখ্যা দিয়েই শুরু করেন: তিলকা মানে এগুলো, আর হাকীম কিতাব বলতে আল্লাহ কুরআনকেই বুঝিয়েছেন। মাআরিফুল কুরআন ইশারাটাকে আরও নির্দিষ্ট করে: এই সূরার পরের আয়াতগুলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses as Waymarks",
          "bn": "আয়াত মানে পথের নিশানা"
        },
        "p": [
          {
            "en": "At-Tabari pauses on the two nouns. Al-ayat, he says, are al-a'lam, the markers, and al-kitab is one of the names of the Qur'an. A marker is something set up to be seen and followed. As-Sa'di describes the same verses by what they indicate: the truths of faith on one side, and the commands and prohibitions of the law on the other. On both accounts a verse is more than a unit of text. It is a sign that shows the reader where to look and which way to go.",
            "bn": "তাবারী দুটি বিশেষ্যের উপর একটু থামেন। তাঁর ভাষায় আল-আয়াত মানে আল-আলাম, নিশানা। আর আল-কিতাব কুরআনের নামগুলোর একটি। নিশানা খাড়া করা হয় যাতে লোকে দেখে, দেখে পথ চলে। সা'দী একই আয়াতগুলোর পরিচয় দেন সেগুলো কী দেখিয়ে দেয় তা দিয়ে: একদিকে ঈমানের সত্যগুলো, অন্যদিকে শরীয়তের আদেশ ও নিষেধ। দুই ব্যাখ্যাতেই আয়াত নিছক লেখার একটি টুকরো নয়। আয়াত এমন নিশানা, যা পাঠককে দেখিয়ে দেয় কোথায় তাকাতে হবে, কোন দিকে চলতে হবে।"
          },
          {
            "en": "The sura soon uses the same word for things outside the written page. In 10:5, after naming the sun and the moon, Allah says He details the ayat for a people who know; in 10:6 the alternation of night and day, and all He created in the heavens and the earth, hold ayat for a people who are mindful of Him. The recited verses and the visible signs share one name. That link is our own observation from the wording; none of the commentators fetched for this verse draws it here.",
            "bn": "লেখা পাতার বাইরের জিনিসের জন্যও সূরাটি অল্প পরেই একই শব্দ ব্যবহার করে। ১০:৫ আয়াতে সূর্য ও চাঁদের কথা বলার পর আল্লাহ বলেন, জ্ঞানী সম্প্রদায়ের জন্য তিনি আয়াতগুলো বিশদ করেন। ১০:৬ আয়াতে রাত-দিনের পালাবদল আর আসমান-জমিনে তাঁর সব সৃষ্টির মধ্যে আছে মুত্তাকী সম্প্রদায়ের জন্য আয়াত। তিলাওয়াতের আয়াত আর চোখে দেখা নিদর্শন, দুটোর নাম একই। এই যোগসূত্র শব্দচয়ন থেকে আমাদের নিজেদের পর্যবেক্ষণ। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এখানে এ কথা বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Firm by Its Sender",
          "bn": "যিনি পাঠালেন, তিনিই সুদৃঢ় করলেন"
        },
        "p": [
          {
            "en": "The last word, al-hakim, carries most of the commentary. At-Tabari reads it here as al-muhkam, the made-firm, with the pattern fa'il standing in for muf'al, just as 'adhabun alim, a painful punishment, means one that causes pain. He supports the usage with a line of old poetry and with 11:1, Alif Lam Ra, a Book whose verses have been made firm. So the meaning, in his words, is the firm Book that Allah made firm and made clear to His servants. Al-Muyassar uses almost the same words.",
            "bn": "শেষ শব্দ আল-হাকীমকে ঘিরেই তাফসীরের বেশির ভাগ আলোচনা। তাবারী এখানে এর অর্থ করেন আল-মুহকাম, যাকে সুদৃঢ় করা হয়েছে। তাঁর ব্যাখ্যায় ফাঈল ওজনের শব্দটি এখানে মুফআলের জায়গায় বসেছে, যেমন আযাবুন আলীম মানে যে শাস্তি যন্ত্রণা দেয়। এ ব্যবহারের সমর্থনে তিনি প্রাচীন কবিতার একটি চরণ আনেন, সঙ্গে ১১:১ আয়াত: আলিফ লাম রা, এমন কিতাব যার আয়াতগুলো সুদৃঢ় করা হয়েছে। তাঁর ভাষায় তাই অর্থ দাঁড়ায়: সেই সুদৃঢ় কিতাব, যাকে আল্লাহ সুদৃঢ় করেছেন এবং বান্দাদের জন্য স্পষ্ট করেছেন। মুয়াসসারের ভাষাও প্রায় হুবহু এক।"
          },
          {
            "en": "Others say what the firmness consists in. Al-Qurtubi quotes Abu 'Ubayda: made firm with the lawful and the unlawful, the limits and the rulings, and al-Baghawi uses the same phrase. Muqatil, also in al-Qurtubi, names a different content: made firm against falsehood, with no lie in it and no discrepancy. He too reads fa'il for muf'al, and the support al-Qurtubi gives is a line in which al-A'sha calls a poem of his own, one that travels to the courts of kings, hakima, in the sense of finely made.",
            "bn": "সুদৃঢ়তা আসলে কিসে, তা অন্যরা বলে দেন। কুরতুবী আবু উবাইদার কথা উদ্ধৃত করেন: হালাল-হারাম, সীমারেখা ও বিধানের দিক থেকে সুদৃঢ়। বাগাভীও একই কথা বলেন। কুরতুবীর বর্ণনায় মুকাতিল আবার সুদৃঢ়তার অন্য বিষয় দেখান: বাতিল থেকে সুরক্ষিত, এতে কোনো মিথ্যা নেই, কোনো অসংগতিও নেই। তিনিও ফাঈলকে মুফআল অর্থে নেন। কুরতুবী এর সমর্থনে আ'শার একটি চরণ আনেন। সেখানে কবি রাজদরবারে পৌঁছে যাওয়া নিজের এক কবিতাকে বলেছেন হাকীমা, অর্থাৎ নিপুণভাবে গাঁথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Judge, Judged In, or Wise",
          "bn": "বিচারক, বিচারের আধার, না প্রজ্ঞাময়"
        },
        "p": [
          {
            "en": "A second reading takes hakim in the active sense, as al-hakim, that which judges, with fa'il in its own meaning. Al-Baghawi and al-Qurtubi both report it with 'it is said', and both support it with 2:213, where Allah sent down the Book with the truth to judge between people in what they differed over. Al-Qurtubi spells it out: the Book rules by the lawful and the unlawful, and judges between people with the truth.",
            "bn": "দ্বিতীয় ব্যাখ্যায় হাকীম কর্তৃবাচক অর্থে, আল-হাকিম, অর্থাৎ যে বিচার করে। ফাঈল এখানে নিজের অর্থেই। বাগাভী ও কুরতুবী দুজনেই মতটি এনেছেন 'বলা হয়েছে' বলে, আর দুজনেই এর পক্ষে ২:২১৩ আয়াত উল্লেখ করেছেন। সেখানে আল্লাহ সত্যসহ কিতাব নাযিল করেছেন, যাতে মানুষ যে বিষয়ে মতভেদ করেছে, তাতে সেটি তাদের মধ্যে ফয়সালা করে। কুরতুবী কথাটা খুলে বলেন: এ কিতাব হালাল-হারামের হুকুম দেয়, আর মানুষের মাঝে হক অনুযায়ী বিচার করে।"
          },
          {
            "en": "A third reading turns the pattern round: hakim as mahkum fihi, that in which judgement has been given. Al-Hasan, reported by both al-Baghawi and al-Qurtubi, explains it in words that echo 16:90. Allah judged in it with justice, excellence and giving to kin, and with the forbidding of indecency, wrongdoing and transgression; and He judged in it the Garden for whoever obeys Him and the Fire for whoever disobeys Him. On this reading the Book is where the verdicts are already written.",
            "bn": "তৃতীয় ব্যাখ্যা ওজনটাকে উল্টো দিক থেকে পড়ে: হাকীম মানে মাহকূম ফীহ, যার ভেতরে ফয়সালা দেওয়া হয়েছে। বাগাভী ও কুরতুবী দুজনেই হাসানের ব্যাখ্যা এনেছেন, যার ভাষায় ১৬:৯০ আয়াতের প্রতিধ্বনি। আল্লাহ এতে ফয়সালা দিয়েছেন ন্যায়, ইহসান ও আত্মীয়দের দানের পক্ষে, আর অশ্লীলতা, অন্যায় ও সীমালঙ্ঘন নিষেধ করে। তিনি এতে আরও ফয়সালা দিয়েছেন, যে তাঁর আনুগত্য করে তার জন্য জান্নাত, আর যে নাফরমানি করে তার জন্য জাহান্নাম। এ ব্যাখ্যায় কিতাবটি সেই জায়গা, যেখানে রায়গুলো আগেই লেখা।"
          },
          {
            "en": "A fourth sense keeps the plain meaning of wisdom. As-Sa'di describes the Qur'an as containing al-hikma wa-l-ahkam, wisdom and rulings, and Ma'arif al-Qur'an renders the phrase 'the Book of Wisdom'. Ibn Kathir's English abridgement speaks of verses in which the wisdom of judgement is clear. At-Tabari alone states a verdict, for muhkam 'in this place'; al-Baghawi and al-Qurtubi set the other meanings after it with 'it is said', and none of them strikes the others out.",
            "bn": "চতুর্থ অর্থ হিকমতের সাধারণ অর্থটাই ধরে রাখে। সা'দী কুরআনের পরিচয় দেন আল-হিকমা ওয়াল আহকাম, প্রজ্ঞা ও বিধানে পূর্ণ কিতাব হিসেবে। মাআরিফুল কুরআন শব্দবন্ধটির অনুবাদ করে 'প্রজ্ঞার কিতাব'। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ বলে, এগুলো এমন আয়াত যাতে ফয়সালার হিকমত স্পষ্ট। স্পষ্ট রায় দেন কেবল তাবারী, 'এই জায়গায়' মুহকাম অর্থের পক্ষে। বাগাভী ও কুরতুবী অন্য অর্থগুলো এর পরে রাখেন 'বলা হয়েছে' বলে, আর কেউই অন্যগুলোকে বাতিল করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Contentment, Acceptance, Submission",
          "bn": "সন্তুষ্টি, কবুল, আনুগত্য"
        },
        "p": [
          {
            "en": "As-Sa'di closes his short note with a duty rather than a definition. This Qur'an, he says, is one the whole umma must receive bi-r-rida wa-l-qabul wa-l-inqiyad: with contentment, acceptance and submission. The three words do different work. Acceptance takes the verse as true. Submission does what it says. Contentment does it without resentment, and without the quiet search for a reading that would excuse. A person can have the first two and still lack the third.",
            "bn": "সা'দী তাঁর ছোট্ট ব্যাখ্যা শেষ করেন সংজ্ঞা দিয়ে নয়, একটি দায়িত্বের কথা বলে। তাঁর ভাষায় এ সেই কুরআন, যা গোটা উম্মাহকে গ্রহণ করতে হবে বির-রিদা ওয়াল কাবূল ওয়াল ইনকিয়াদ দিয়ে: সন্তুষ্টি, কবুল ও আনুগত্যের সঙ্গে। তিনটি শব্দের কাজ আলাদা। কবুল মানে আয়াতকে সত্য বলে মেনে নেওয়া। আনুগত্য মানে আয়াত যা বলে তা করা। আর সন্তুষ্টি মানে সেটা করা মনে কোনো ক্ষোভ না রেখে, ছাড় পাওয়ার মতো কোনো ব্যাখ্যা চুপিচুপি না খুঁজে। কারও মধ্যে প্রথম দুটি থাকতে পারে, অথচ তৃতীয়টা না-ও থাকতে পারে।"
          },
          {
            "en": "Each meaning of hakim gives that receiving a reason. If the Book is firm, guarded from falsehood and discrepancy, there is nothing in it to hold at arm's length. If it judges, a dispute brought to it is settled rather than merely discussed. If judgement was given in it, the Garden and the Fire are already written there for those who obey and those who refuse. And if it is wise, its commands carry reasons even where the reader has not yet seen them.",
            "bn": "হাকীমের প্রতিটি অর্থ এভাবে গ্রহণ করার একটা করে কারণ দেয়। কিতাবটি যদি সুদৃঢ় হয়, বাতিল ও অসংগতি থেকে সুরক্ষিত, তবে একে দূরে সরিয়ে রাখার কিছু এতে নেই। যদি এটি বিচারক হয়, তবে এর কাছে আনা বিবাদ কেবল আলোচনায় আটকে থাকে না, মীমাংসা পায়। যদি এর ভেতরে ফয়সালা লেখা থাকে, তবে অনুগত আর অবাধ্য দুই দলের জন্য জান্নাত ও জাহান্নাম সেখানে আগেই লেখা। আর যদি এটি প্রজ্ঞাময় হয়, তবে পাঠক এখনো দেখতে না পেলেও এর প্রতিটি হুকুমের পেছনে কারণ আছে।"
          },
          {
            "en": "The verse that follows, 10:2, turns to people who met this Book with amazement that it came as revelation to a man from among them. That reaction belongs to its own verse. Here the opening only sets out what kind of Book is about to speak, before the sura's argument from creation begins in 10:3 with the One who created the heavens and the earth and arranges every matter.",
            "bn": "পরের আয়াত, ১০:২, সেই মানুষদের কথা বলে, যারা অবাক হয়েছিল যে এ কিতাব তাদেরই মধ্যকার একজন মানুষের কাছে ওয়াহী হয়ে এসেছে। সে প্রতিক্রিয়ার আলোচনা ওই আয়াতের। এখানে সূচনাটি শুধু জানিয়ে দেয়, কেমন কিতাব কথা বলতে যাচ্ছে। এরপর ১০:৩ আয়াতে শুরু হয় সৃষ্টিজগৎ থেকে সূরার যুক্তি, সেই সত্তাকে দিয়ে, যিনি আসমান ও জমিন সৃষ্টি করেছেন এবং সব বিষয় পরিচালনা করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding What Is Clear",
          "bn": "যা স্পষ্ট, তা আঁকড়ে ধরা"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it, and none is brought in here. The weight rests on the five words and on what the commentators drew from them. The letters remain an open question. The pointing word points either to this Qur'an or, for some early authorities, to the books before it. The closing word holds at least four meanings, which the commentators list side by side.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস আনা হয়নি। সব ভার এই পাঁচটি শব্দের উপর, আর তাফসীরকারেরা এগুলো থেকে যা বের করেছেন তার উপর। হরফগুলো খোলা প্রশ্ন হয়েই থাকে। ইশারার শব্দটি হয় এই কুরআনের দিকে, নয়তো পূর্বসূরিদের কারও কারও মতে আগের কিতাবগুলোর দিকে। আর শেষ শব্দটির অন্তত চারটি অর্থ, যেগুলো তাফসীরকারেরা পাশাপাশি সাজিয়ে রেখেছেন।"
          },
          {
            "en": "That shape is itself instructive. The verse begins with something the reader may never fully grasp, three letters recited with care although, as Ma'arif al-Qur'an puts it, nothing a Muslim must do depends on decoding them. It ends with something the reader cannot avoid: a claim about the Book in his hands. The first asks for humility. The second asks for an answer in conduct, and is not answered by admiration alone.",
            "bn": "এই গড়নটাই একটা শিক্ষা। আয়াতের শুরু এমন কিছু দিয়ে, যা পাঠক হয়তো কখনো পুরোপুরি বুঝবেন না: তিনটি হরফ, যত্ন করে তিলাওয়াত করা হয়, অথচ মাআরিফুল কুরআনের ভাষায় এর অর্থ উদ্ধারের উপর একজন মুসলিমের কোনো করণীয় নির্ভর করে না। আর শেষ এমন কিছু দিয়ে, যা এড়ানোর উপায় নেই: পাঠকের হাতের কিতাবটি সম্পর্কে একটি দাবি। প্রথমটি চায় বিনয়। দ্বিতীয়টি চায় আচরণে উত্তর, শুধু মুগ্ধতা দিয়ে সে উত্তর দেওয়া হয় না।"
          },
          {
            "en": "So the questions the verse leaves are practical ones. Do I open this Book expecting to be judged by it, or only to be reassured? When a ruling in it costs me something, do I look first for its wisdom, or first for a way around it? And when I disagree with someone, do I bring the matter to the Book I call hakim, or to my own preference dressed in its words?",
            "bn": "তাই আয়াতটি যে প্রশ্নগুলো রেখে যায়, সেগুলো হাতে-কলমের প্রশ্ন। আমি কি এ কিতাব খুলি এর কাছে বিচারিত হওয়ার প্রস্তুতি নিয়ে, নাকি শুধু সান্ত্বনা পেতে? এর কোনো হুকুম যখন আমার কাছে কিছু দাবি করে, আমি কি আগে এর হিকমত খুঁজি, নাকি আগে পাশ কাটানোর পথ? আর কারও সঙ্গে মতভেদ হলে আমি কি বিষয়টা নিয়ে যাই সেই কিতাবের কাছে, যাকে হাকীম বলে জানি, নাকি কিতাবের শব্দে মোড়া নিজের পছন্দের কাছে?"
          }
        ]
      }
    ]
  },
  "10:3": {
    "sections": [
      {
        "h": {
          "en": "Answering the Magician Charge",
          "bn": "জাদুকর অপবাদের জবাব"
        },
        "p": [
          {
            "en": "Surah Yunus opens with the letters Alif, Lam, Ra and a claim about what follows: these are the verses of the wise Book. 10:2 then reports how it was received. People were amazed that revelation had come to a man from among them, and the disbelievers said that this is plainly a magician. The next sentence does not defend the man or answer the word magician. It turns the listener from the messenger to the One who sent him.",
            "bn": "সূরা ইউনুস শুরু হয় আলিফ-লাম-রা হরফগুলো দিয়ে, সঙ্গে একটি ঘোষণা: এগুলো প্রজ্ঞাময় কিতাবের আয়াত। এরপর ১০:২ জানায়, মানুষ তা কীভাবে নিল। তাদেরই একজন মানুষের কাছে ওয়াহী এসেছে, এতেই তারা অবাক। কাফিররা বলে দিল, এ তো স্পষ্ট জাদুকর। পরের বাক্যটি মানুষটির পক্ষে সাফাই দেয় না, জাদুকর শব্দটিরও জবাব দেয় না। শ্রোতার চোখ বাহকের উপর থেকে সরিয়ে নিয়ে যায় তাঁর দিকে, যিনি তাঁকে পাঠিয়েছেন।"
          },
          {
            "en": "That turn shapes the whole of 10:3. It names the Lord, says what He made and how He governs, shuts out any intercessor without leave, and draws one command from it all: worship Him. 10:4 follows with the return of everyone to Him, and 10:5, on the sun and the moon, has its own article. Al-Qurtubi and al-Baghawi both read one clause of it as a reply to the idolaters, and Ibn Kathir hears its closing question as addressed to them directly.",
            "bn": "এই মোড় ঘোরানোটাই ১০:৩ আয়াতের পুরো চেহারা ঠিক করে দেয়। আয়াতটি রবের নাম বলে, তিনি কী বানিয়েছেন আর কীভাবে পরিচালনা করেন তা জানায়, অনুমতি না পাওয়া সব সুপারিশকারীর পথ বন্ধ করে দেয়, তারপর সব কিছু থেকে একটাই আদেশ বের করে আনে: তাঁর ইবাদত কর। পরে ১০:৪ আয়াতে আসে সবার তাঁর কাছে ফিরে যাওয়ার কথা। সূর্য ও চাঁদ নিয়ে ১০:৫ আয়াতের আলাদা প্রবন্ধ আছে। কুরতুবী ও বাগাভী দুজনেই এর একটি অংশকে মুশরিকদের দাবির জবাব হিসেবে পড়েন। আর শেষের প্রশ্নটিকে ইবন কাসীর সরাসরি তাদের উদ্দেশেই বলা কথা হিসেবে শোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Name, Then the Credentials",
          "bn": "আগে নাম, তারপর পরিচয়"
        },
        "p": [
          {
            "en": "Inna rabbakumu Allah: indeed your Lord is Allah. At-Tabari fills out what the name carries. Your Lord, he writes, is He to whom the worship of everything belongs, and worship befits Him alone. He created the seven heavens and the seven earths in six days, and He was alone in creating them, with no partner and no helper. Read this way, the rest of the verse lists credentials, and its closing command, worship Him, is why they were listed.",
            "bn": "ইন্না রাব্বাকুমুল্লাহ: নিশ্চয়ই তোমাদের রব আল্লাহ। নামটির ভেতরে কী আছে, তাবারী তা খুলে বলেন। তাঁর ভাষায়, তোমাদের রব তিনিই, সব কিছুর ইবাদত যাঁর প্রাপ্য, আর ইবাদত শোভা পায় একমাত্র তাঁরই জন্য। তিনি ছয়টি দিনে সাতটি আসমান ও সাতটি জমিন সৃষ্টি করেছেন। সৃষ্টিতে তিনি একা ছিলেন, কোনো শরিক ছিল না, কোনো সাহায্যকারীও না। এভাবে পড়লে আয়াতের বাকি অংশ তাঁর পরিচয়ের একেকটি সনদ। আর শেষের আদেশ, তাঁর ইবাদত কর, সেই সনদগুলো গুনিয়ে বলার কারণ।"
          },
          {
            "en": "As-Sa'di introduces the verse as Allah making plain His lordship, His divinity and His greatness. Ma'arif al-Qur'an sets it out as an argument. No one shares with Allah in creating the heavens and the earth, or in managing and running the whole system of the universe. Once that stands, it asks, how could anyone be made a partner in His divinity, in worship of Him or in obedience to Him? Doing so, it says, is the highest injustice conceivable.",
            "bn": "সা'দী আয়াতটির ভূমিকা টানেন এভাবে: আল্লাহ এখানে তাঁর রুবূবিয়্যাত, উলূহিয়্যাত আর মহিমা স্পষ্ট করে দিচ্ছেন। মাআরিফুল কুরআন একে সাজায় যুক্তির আকারে। আকাশ ও পৃথিবী সৃষ্টিতে আল্লাহর কোনো অংশীদার নেই। গোটা বিশ্বব্যবস্থা চালানো ও পরিচালনাতেও কেউ তাঁর শরিক নয়। এ কথা প্রতিষ্ঠিত হলে প্রশ্ন ওঠে, তাঁর উলূহিয়্যাতে, তাঁর ইবাদতে বা তাঁর আনুগত্যে অন্য কাউকে শরিক করা যায় কীভাবে? মাআরিফের মতে এটাই কল্পনাযোগ্য সবচেয়ে বড় জুলুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Days Like Ours, or Longer",
          "bn": "আমাদের মতো দিন, নাকি দীর্ঘ"
        },
        "p": [
          {
            "en": "Fi sittati ayyam: in six days. Ibn Kathir, on this verse, gives two readings and does not choose. It was said that they were days like these, and it was said that each day was like a thousand years of what you count, which is the wording of 22:47. In his comment on 7:54 he names Mujahid and Imam Ahmad for the longer reading. Ma'arif al-Qur'an notes that a day as we know it runs from sunrise to sunset, and there was no sun yet; what is meant is that measure of time.",
            "bn": "ফী সিত্তাতি আইয়াম: ছয়টি দিনে। এ আয়াতে ইবন কাসীর দুটি মত উল্লেখ করেন, কোনোটিকে বেছে নেন না। কেউ বলেছেন, দিনগুলো আমাদের এই দিনের মতোই। আবার কেউ বলেছেন, প্রতিটি দিন তোমাদের গণনার এক হাজার বছরের সমান। শেষের কথাটি ২২:৪৭ আয়াতের শব্দ। ৭:৫৪ আয়াতের আলোচনায় তিনি দীর্ঘ দিনের মতের পক্ষে মুজাহিদ ও ইমাম আহমাদের নাম নেন। মাআরিফুল কুরআন মনে করিয়ে দেয়, আমাদের চেনা দিন সূর্যোদয় থেকে সূর্যাস্ত পর্যন্ত। তখন সূর্যই ছিল না, তাই এখানে বোঝানো হয়েছে ততটুকু সময়ের পরিমাণ।"
          },
          {
            "en": "As-Sa'di asks the other question, why a span at all. Allah was able to create them in a single moment, he says, but did it this way for a divine wisdom, and because He is rafiq, gentle and unhurried, in His acts. Part of that wisdom is that He created them with the truth and for the truth, so that He would be known by His names and attributes and be singled out in worship. The day-by-day reports, and why six, are taken up in the articles on 41:12 and 32:4.",
            "bn": "সা'দী অন্য প্রশ্নটি তোলেন: আদৌ সময় নিলেন কেন? তিনি বলেন, আল্লাহ এক পলকেই সব সৃষ্টি করতে পারতেন। কিন্তু এভাবে করেছেন এক ঐশী হিকমতের কারণে, আর এজন্য যে তিনি তাঁর কাজে রাফীক, কোমল ও ধীরস্থির। সেই হিকমতের একটি অংশ হলো, তিনি এগুলো সত্যসহ এবং সত্যের জন্য সৃষ্টি করেছেন, যাতে তাঁর নাম ও গুণাবলি দিয়ে তাঁকে চেনা যায় আর একমাত্র তাঁরই ইবাদত হয়। দিনভিত্তিক বর্ণনা আর ছয়টি দিনের প্রশ্নের আলোচনা আছে ৪১:১২ ও ৩২:৪ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Istawa, Each in His Words",
          "bn": "ইসতাওয়া, যাঁর যেমন ভাষা"
        },
        "p": [
          {
            "en": "Thumma istawa 'ala al-'arsh: then He rose over the Throne. This clause concerns an attribute of Allah; the article reports the commentators and adds no reading of its own. At-Tabari, on this verse, says only that He rose over His Throne, managing the affairs; his editor's note points to his longer treatments earlier. The Muyassar glosses istawa as 'ala wa irtafa'a, He was high and rose, a rising that befits His majesty and greatness. As-Sa'di reads thumma as after creating the heavens and the earth, and says: a rising that befits His greatness.",
            "bn": "সুম্মাসতাওয়া আলাল আরশ: তারপর তিনি আরশের উপর সমুন্নত হলেন। এটি আল্লাহর এক গুণের কথা। তাই এখানে তাফসীরকারদের লেখাই তুলে ধরা হচ্ছে, প্রবন্ধ নিজের কোনো ব্যাখ্যা যোগ করছে না। এ আয়াতে তাবারী শুধু বলেন, তিনি তাঁর আরশের উপর সমুন্নত হলেন, সব বিষয় পরিচালনা করে। সম্পাদকের টীকা দেখিয়ে দেয় গ্রন্থের আগের দীর্ঘ আলোচনা। মুয়াসসার ইসতাওয়ার অর্থ দেয় আলা ওয়া ইরতাফা‘আ: তিনি উঁচু হলেন ও ঊর্ধ্বে উঠলেন, এমনভাবে যা তাঁর মহিমা ও বড়ত্বের উপযুক্ত। সা'দী সুম্মা শব্দটি পড়েন আকাশ ও পৃথিবী সৃষ্টির পরে অর্থে, আর বলেন: তাঁর বড়ত্বের উপযুক্ত ইসতাওয়া।"
          },
          {
            "en": "Ibn Kathir, on this verse, describes the Throne rather than the rising: it is the greatest of created things and their roof. His comment on the rising stands at 7:54, which has its own article. There he says people hold very many views on this point, and that the way followed is that of the righteous predecessors, among them Malik, al-Awza'i, ath-Thawri, al-Layth, ash-Shafi'i, Ahmad and Ishaq: passing it on as it came, without takyif, tashbih or ta'til, that is, without asking how, likening it to creation, or denying it.",
            "bn": "এ আয়াতে ইবন কাসীর ইসতাওয়ার চেয়ে আরশের বর্ণনাই দেন: আরশ সবচেয়ে বড় সৃষ্টি, আর সব সৃষ্টির ছাদ। ইসতাওয়া নিয়ে তাঁর বক্তব্য আছে ৭:৫৪ আয়াতে, যার নিজস্ব প্রবন্ধ আছে। সেখানে তিনি বলেন, এ বিষয়ে মানুষের মত অনেক। আর অনুসরণ করা হয় সালাফে সালিহীনের পথ, যাঁদের মধ্যে আছেন মালিক, আওযাঈ, সাওরী, লাইস, শাফিঈ, আহমাদ ও ইসহাক। সে পথ হলো, যেভাবে এসেছে সেভাবেই মেনে নিয়ে এগিয়ে যাওয়া, তাকয়ীফ, তাশবীহ বা তা‘তীল ছাড়া। অর্থাৎ ধরন জিজ্ঞেস না করা, সৃষ্টির সঙ্গে তুলনা না করা, অর্থশূন্যও না করা।"
          },
          {
            "en": "Al-Qurtubi, on this verse, says only that the clause was treated in al-A'raf. At 7:54 he reports that he set out fourteen views in another book. He records the view he ascribes to most scholars and calls the theologians', that Allah is free of direction; then, that the first generations affirmed direction and none of them denied that He rose over His Throne in reality, while they did not know how. He quotes Malik: the rising is known, its how unknown.",
            "bn": "এ আয়াতে কুরতুবী শুধু জানান, অংশটির আলোচনা সূরা আ‘রাফে হয়ে গেছে। ৭:৫৪ আয়াতে তিনি বলেন, অন্য এক গ্রন্থে তিনি চৌদ্দটি মত লিখেছেন। তিনি একটি মত উল্লেখ করেন, যা তাঁর ভাষায় বেশির ভাগ আলিমের এবং কালামশাস্ত্রবিদদের মত: আল্লাহ দিক থেকে পবিত্র। তারপর জানান, প্রথম যুগের মনীষীরা দিক সাব্যস্ত করতেন, আর তিনি যে প্রকৃতই আরশে সমুন্নত হয়েছেন তা তাঁদের কেউ অস্বীকার করেননি, যদিও তার ধরন তাঁরা জানতেন না। সঙ্গে তিনি ইমাম মালিকের কথা আনেন: ইসতাওয়া জানা, এর ধরন অজানা।"
          },
          {
            "en": "Ma'arif al-Qur'an, on this verse, counts the clause among the mutashabihat and cites 3:7. The belief of most scholars, it says, is to hold these words true in their place, to hold that what Allah means by them is right, and to set aside the question of their nature. Later scholars who offered meanings did so only as probabilities, and the plain course is that of the Companions, the Successors and the early generations, who entrusted the reality to Allah's knowledge. These formulations are not identical, and each is left here in its author's own words.",
            "bn": "মাআরিফুল কুরআন এ আয়াতে অংশটিকে মুতাশাবিহাতের মধ্যে গণ্য করে এবং ৩:৭ আয়াত উদ্ধৃত করে। তার ভাষায়, বেশির ভাগ আলিমের আকীদা হলো, এ শব্দগুলো নিজ জায়গায় সত্য, এগুলো দিয়ে আল্লাহ যা বোঝান তা সঠিক, আর এর স্বরূপ জানার চিন্তা সরিয়ে রাখা। পরবর্তী যুগের যে আলিমরা কিছু অর্থ প্রস্তাব করেছেন, তাঁরা তা করেছেন কেবল সম্ভাবনা হিসেবে। সোজা পথ সাহাবা, তাবিঈন ও সালাফের পথ, যাঁরা এর প্রকৃত রূপ আল্লাহর জ্ঞানের উপর সোপর্দ করেছিলেন। এই ভাষ্যগুলো হুবহু এক নয়। প্রত্যেকটি এখানে তার লেখকের নিজের ভাষাতেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "He Decrees It Alone",
          "bn": "ফয়সালা তাঁর একার"
        },
        "p": [
          {
            "en": "Yudabbiru al-amr: He arranges the matter. At-Tabari records Mujahid's gloss through five chains, each time in the same words: yaqdihi wahdah, He decrees it alone. Al-Qurtubi gives Mujahid as He decrees and measures it alone, and Ibn Abbas as no one shares with Him in managing His creation. At-Tabari's own paraphrase spells out what alone excludes: He decrees in His creation what He loves, no one opposes Him in His decree, no one comes after Him to revise His arranging, and no flaw enters His affairs.",
            "bn": "ইউদাব্বিরুল আমর: তিনি সব বিষয় পরিচালনা করেন। তাবারী পাঁচটি সনদে মুজাহিদের ব্যাখ্যা আনেন, প্রতিবারই একই শব্দে: ইয়াকদীহি ওয়াহদাহ, তিনি একাই তার ফয়সালা করেন। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, তিনি একাই তা ফয়সালা করেন ও পরিমাপ ঠিক করেন। আর ইবন আব্বাস (রাঃ) বলেন, সৃষ্টির পরিচালনায় কেউ তাঁর শরিক নয়। একা কথাটি কী কী বাদ দেয়, তাবারী নিজের ব্যাখ্যায় তা খুলে বলেন। তিনি সৃষ্টির মধ্যে যা পছন্দ করেন তা-ই ফয়সালা করেন। তাঁর ফয়সালার বিরোধিতা কেউ করতে পারে না। তাঁর পরিচালনা পরে এসে কেউ শুধরে দেয় না। তাঁর কাজে কোনো ত্রুটি ঢোকে না।"
          },
          {
            "en": "Al-Qurtubi adds further glosses under it is said: He sends the command, He sends it down, He commands it and carries it out, and he says the meanings are close. He then names the angels through whom it is carried: Jibril for revelation, Mika'il for rain, Israfil for the Trumpet, and 'Azra'il for taking souls. On the word itself, he says tadbir is derived from dubur, the back or end of a thing, and that its reality is setting matters in their ranks according to what their outcomes require.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও কয়েকটি ব্যাখ্যা যোগ করেন: তিনি আদেশ পাঠান, আদেশ নাজিল করেন, আদেশ দেন ও তা কার্যকর করেন। তাঁর মতে অর্থগুলো কাছাকাছি। তারপর তিনি সেই ফেরেশতাদের নাম বলেন, যাঁদের মাধ্যমে আদেশ বাস্তবায়িত হয়: ওয়াহীর জন্য জিবরীল, বৃষ্টির জন্য মীকাঈল, শিঙার জন্য ইসরাফীল, আর রূহ কবজের জন্য আযরাঈল। শব্দটি নিয়ে তিনি বলেন, তাদবীর এসেছে দুবুর থেকে, যার অর্থ কোনো কিছুর পেছন বা শেষ প্রান্ত। আর তাদবীরের প্রকৃত অর্থ হলো, পরিণতি যা দাবি করে সেই অনুযায়ী প্রতিটি বিষয়কে তার নিজ স্তরে বসানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Wearied by Asking",
          "bn": "চাওয়ায় তিনি ক্লান্ত হন না"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the clause its widest reach. He arranges the affairs of the creatures, and not a speck's weight escapes Him in the heavens or the earth, he says, citing 34:3. No affair distracts Him from another, the questions do not weigh on Him, the persistence of those who insist does not annoy Him, and arranging the great does not divert Him from the small. He joins 11:6, on provision for every creature, and 6:59, on the leaf that never falls unknown.",
            "bn": "ইবন কাসীর অংশটিকে সবচেয়ে বিস্তৃত অর্থে পড়েন। তিনি সৃষ্টির সব বিষয় পরিচালনা করেন, আকাশ ও পৃথিবীতে অণু পরিমাণ কিছুও তাঁর অগোচরে থাকে না, বলে তিনি ৩৪:৩ আয়াত উদ্ধৃত করেন। এক কাজ তাঁকে অন্য কাজ থেকে অন্যমনস্ক করে না। প্রশ্নের ভিড় তাঁর উপর ভারী হয় না। নাছোড় প্রার্থনাকারীর পীড়াপীড়িতে তিনি বিরক্ত হন না। বড় বিষয় সামলাতে গিয়ে ছোট বিষয় তাঁর নজর এড়ায় না। এরপর তিনি জুড়ে দেন ১১:৬, প্রতিটি প্রাণীর রিজিকের কথা, আর ৬:৫৯, যে পাতাই ঝরে তিনি তা জানেন।"
          },
          {
            "en": "As-Sa'di lists the matters by kind, in the upper world and the lower: causing death and giving life, sending down provision, turning the days among people, lifting harm from those it has struck, and answering those who ask. Every kind of arranging, he says, comes down from Him and goes up to Him, and all creation yields to His might. Beside Ibn Kathir's line about the persistent, this turns practical: asking a hundred times for the same thing wears nothing out on the other side.",
            "bn": "সা'দী বিষয়গুলো ধরন অনুযায়ী সাজান, ঊর্ধ্বজগতে ও নিম্নজগতে: মৃত্যু দেওয়া ও জীবন দেওয়া, রিজিক নাজিল করা, মানুষের মধ্যে দিনের পালাবদল ঘটানো, বিপদগ্রস্তের বিপদ দূর করা, প্রার্থনাকারীর প্রার্থনায় সাড়া দেওয়া। তাঁর ভাষায়, সব রকম পরিচালনা তাঁর কাছ থেকে নামে, আবার তাঁর কাছেই ওঠে। গোটা সৃষ্টি তাঁর প্রতাপের সামনে নত। নাছোড় প্রার্থনাকারী নিয়ে ইবন কাসীরের কথাটির পাশে রাখলে বিষয়টা একেবারে দৈনন্দিন হয়ে যায়: একই জিনিস একশো বার চাইলেও ওপারে কিছুই ফুরিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Speaking Only When Permitted",
          "bn": "অনুমতি পেলে তবেই কথা"
        },
        "p": [
          {
            "en": "Ma min shafi'in illa min ba'di idhnih: there is no intercessor except after His permission. At-Tabari places it on the Day of Resurrection: no intercessor intercedes with Him for anyone until He permits the intercession. Al-Qurtubi says no one, prophet or other, intercedes except by His leave, and names whom the clause answers. It is a reply to the disbelievers who said of what they worshipped besides Allah, these are our intercessors with Allah, the claim this surah quotes at 10:18. If no one intercedes for anyone without His leave, al-Qurtubi asks, what then of idols that do not reason?",
            "bn": "মা মিন শাফী‘ইন ইল্লা মিন বা‘দি ইযনিহ: তাঁর অনুমতির পর ছাড়া কোনো সুপারিশকারী নেই। তাবারী একে কিয়ামতের দিনের সঙ্গে যুক্ত করেন: সেদিন কোনো সুপারিশকারী কারও জন্য তাঁর কাছে সুপারিশ করবে না, যতক্ষণ না তিনি সুপারিশের অনুমতি দেন। কুরতুবী বলেন, নবী হোন বা অন্য কেউ, তাঁর অনুমতি ছাড়া কেউ সুপারিশ করতে পারে না। তারপর তিনি জানান, অংশটি কাদের জবাব। আল্লাহকে ছেড়ে যাদের পূজা করত, কাফিররা তাদের সম্পর্কে বলত: এরা আল্লাহর কাছে আমাদের সুপারিশকারী। এ সূরাই ১০:১৮ আয়াতে দাবিটি উদ্ধৃত করেছে। কুরতুবীর প্রশ্ন, তাঁর অনুমতি ছাড়া কেউ যখন কারও জন্য সুপারিশ করতে পারে না, তখন বোধহীন মূর্তির সুপারিশের কী দাম?"
          },
          {
            "en": "Al-Baghawi makes the reply particular. It answers an-Nadr ibn al-Harith, he says, who used to claim that on the Day of Resurrection al-Lat and al-'Uzza would intercede for him; he gives no chain for it. The verse answers what the text says was claimed, and it licenses nothing against any living person. It denies an intercessor who steps forward on his own standing. The same Qur'an affirms intercession that comes by permission, in 2:255, who could intercede with Him except by His leave, and in 20:109, where intercession benefits only one whom the Most Merciful has permitted and whose word He approves.",
            "bn": "বাগাভী জবাবটিকে নির্দিষ্ট একজনের দিকে ফেরান। তাঁর মতে এটি নাদর ইবনুল হারিসের জবাব, যে বলে বেড়াত কিয়ামতের দিন লাত ও উযযা তার জন্য সুপারিশ করবে। এর কোনো সনদ তিনি দেন না। আয়াত জবাব দেয় সেই দাবির, যা পাঠ্যে উল্লেখ আছে। আজকের কোনো জীবিত মানুষের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। আয়াত যা নাকচ করে তা হলো এমন সুপারিশকারী, যে নিজের মর্যাদার জোরে এগিয়ে আসে। অনুমতিসাপেক্ষ সুপারিশ এই কুরআনই সাব্যস্ত করে। ২:২৫৫ আয়াতে আছে, তাঁর অনুমতি ছাড়া কে তাঁর কাছে সুপারিশ করবে? আর ২০:১০৯ আয়াতে আছে, সেদিন সুপারিশ কাজে আসবে শুধু তার, যাকে পরম দয়াময় অনুমতি দেন এবং যার কথায় তিনি সন্তুষ্ট।"
          },
          {
            "en": "As-Sa'di states the conditions. No one, even the best of creation, steps forward to intercede until Allah permits, and He permits only for whoever He is pleased with, and He is pleased only with the people of sincerity and tawhid. Ibn Kathir sets the clause beside 2:255; 53:26, on the angels whose intercession avails nothing until Allah gives leave; and 34:23. 2:255 and 32:4 have their own articles, and 10:28, a few verses on, shows the claimed intercessors disowning their worshippers.",
            "bn": "সা'দী শর্তগুলো বলে দেন। সৃষ্টির শ্রেষ্ঠ জনও আল্লাহর অনুমতি ছাড়া সুপারিশে এগোবেন না। তিনি অনুমতি দেন কেবল তার জন্য, যার উপর তিনি সন্তুষ্ট। আর তিনি সন্তুষ্ট কেবল ইখলাস ও তাওহীদের লোকদের উপর। ইবন কাসীর অংশটির পাশে রাখেন ২:২৫৫, ৫৩:২৬ আর ৩৪:২৩ আয়াত। ৫৩:২৬ আয়াত বলে, আকাশে বহু ফেরেশতা আছে, আল্লাহ অনুমতি না দেওয়া পর্যন্ত যাদের সুপারিশ কোনো কাজে আসে না। ২:২৫৫ ও ৩২:৪ আয়াতের আলাদা প্রবন্ধ আছে। আর কয়েক আয়াত পরে ১০:২৮ দেখায়, কল্পিত সুপারিশকারীরা তাদের উপাসকদের অস্বীকার করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remembering What You Know",
          "bn": "যা জানেন, তা মনে করা"
        },
        "p": [
          {
            "en": "Dhalikumu Allahu rabbukum fa'buduh: that is Allah, your Lord, so worship Him. At-Tabari reads that as pointing back over the whole description. He who has these attributes is your master and patron, not the gods and idols that neither hear nor see nor arrange nor decree. Make the worship sincere, he says, and single Him out in divinity and lordship. As-Sa'di says the name Allah carries divinity, which gathers the attributes of perfection, and Lord carries lordship, which gathers the attributes of action; worship means singling Him out with every kind of servitude you are able to give.",
            "bn": "যালিকুমুল্লাহু রাব্বুকুম ফা‘বুদূহ: তিনিই আল্লাহ, তোমাদের রব, অতএব তাঁর ইবাদত কর। তাবারীর মতে যালিকুম শব্দটি পুরো বর্ণনার দিকে ফিরে ইঙ্গিত করে। এসব গুণ যাঁর, তিনিই তোমাদের মালিক ও অভিভাবক। সেই দেবদেবী ও মূর্তি নয়, যারা শোনে না, দেখে না, পরিচালনা করে না, ফয়সালাও করে না। তিনি বলেন, ইবাদত খাঁটি কর, আর উলূহিয়্যাত ও রুবূবিয়্যাত তাঁর জন্যই নির্দিষ্ট কর। সা'দী বলেন, আল্লাহ নামটি বহন করে উলূহিয়্যাত, যা সব পূর্ণতার গুণ ধারণ করে। আর রব শব্দটি বহন করে রুবূবিয়্যাত, যা তাঁর কাজের গুণগুলো ধারণ করে। ইবাদত মানে, বান্দেগির যত রকম আপনার সাধ্যে আছে, সব তাঁর জন্য নির্দিষ্ট করা।"
          },
          {
            "en": "Afala tadhakkarun: will you not then remember? Ibn Kathir hears it addressed to the idolaters, who worship others with Allah while knowing that He alone creates, and cites 43:87, if you asked them who created them they would say Allah, and 23:86 and 23:87. At-Tabari reads it as: will you not take admonition from these signs and proofs, turn to submit to His oneness, and cast off the rivals? Al-Qurtubi: remember that these are His creations, so that you reason from them to Him. Remembering here means drawing the conclusion from what is already known.",
            "bn": "আফালা তাযাক্কারূন: তবুও কি তোমরা মনে করবে না? ইবন কাসীর এ প্রশ্নকে মুশরিকদের উদ্দেশে বলা কথা হিসেবে শোনেন। তারা আল্লাহর সঙ্গে অন্যের ইবাদত করে, অথচ জানে যে সৃষ্টি তিনি একাই করেছেন। তিনি উদ্ধৃত করেন ৪৩:৮৭, তাদের জিজ্ঞেস করলে কে তাদের সৃষ্টি করেছে, তারা বলবে আল্লাহ। সঙ্গে আনেন ২৩:৮৬ ও ২৩:৮৭। তাবারী পড়েন এভাবে: এসব নিদর্শন ও প্রমাণ থেকে কি তোমরা উপদেশ নেবে না, তাঁর একত্ব মেনে নিতে ফিরে আসবে না, শরিকদের ছুড়ে ফেলবে না? কুরতুবীর ব্যাখ্যা: মনে কর যে এগুলো তাঁর সৃষ্টি, যাতে এগুলো থেকে তাঁর দিকে পৌঁছাতে পার। এখানে মনে করা মানে, যা আগে থেকেই জানা তা থেকে সিদ্ধান্তে পৌঁছানো।"
          },
          {
            "en": "None of the commentators fetched for this verse attaches a sound hadith to it, so none is quoted here. The verse leaves a short chain of questions for an ordinary day. Who made what I see? Who arranges what I cannot control? Who may speak for me, and on whose permission? If the answers are already Allah, Allah, and no one except by His leave, then what remains is the step the verse asks for, worship Him, and the only question is whether I have taken it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটি রেখে যায় সাধারণ দিনের জন্য ছোট কয়েকটি প্রশ্ন। যা দেখছি, তা কে বানিয়েছেন? যা আমার হাতে নেই, তা কে পরিচালনা করেন? আমার হয়ে কে কথা বলতে পারে, কার অনুমতিতে? উত্তরগুলো যদি আগে থেকেই হয় আল্লাহ, আল্লাহ, আর তাঁর অনুমতি ছাড়া কেউ নয়, তবে বাকি থাকে শুধু সেই ধাপ, যা আয়াত চাইছে: তাঁর ইবাদত। প্রশ্ন কেবল এটুকু, সে ধাপ আমি নিয়েছি কি না।"
          }
        ]
      }
    ]
  },
  "10:5": {
    "sections": [
      {
        "h": {
          "en": "After the Throne, the Sky",
          "bn": "আরশের পরে আকাশ"
        },
        "p": [
          {
            "en": "Huwa alladhi ja'ala ash-shamsa diya'an wal-qamara nuran: it is He who made the sun a radiance and the moon a light. The verse is twenty-three Arabic words, and it opens no new subject. In 10:2 the disbelievers call the man who warns them an obvious magician. 10:3 answers that your Lord is Allah, who created the heavens and the earth in six days and arranges the matter, and 10:4 adds that to Him is the return of all. Then this verse lifts the listener's eyes.",
            "bn": "হুওয়াল্লাযী জা'আলাশ শামসা যিয়াআন ওয়াল কামারা নূরা: তিনিই সূর্যকে করেছেন দীপ্তি, আর চাঁদকে করেছেন আলো। আয়াতটি আরবিতে ২৩টি শব্দের, আর এখানে নতুন কোনো প্রসঙ্গ শুরু হয়নি। ১০:২ আয়াতে কাফিররা সতর্ককারীকে বলে প্রকাশ্য জাদুকর। ১০:৩ আয়াত জবাব দেয়: তোমাদের রব আল্লাহ, যিনি ৬ দিনে আসমান ও জমিন সৃষ্টি করেছেন এবং সব বিষয় পরিচালনা করেন। ১০:৪ আয়াত যোগ করে, সবাইকে তাঁর কাছেই ফিরতে হবে। এরপর এ আয়াত শ্রোতার চোখ তুলে দেয় আকাশের দিকে।"
          },
          {
            "en": "As-Sa'di names the move. Once the passage has established Allah's lordship and His sole right to worship, he says, it brings rational proofs from the horizons: the sun and the moon, the heavens and the earth, and every kind of thing created in them. Ma'arif al-Qur'an calls these two verses an extension of what 10:3 said briefly about Allah managing the matter, and reads them as proof that the One who keeps such order can end the world and bring everyone back to account.",
            "bn": "সা'দী এই পালাবদলটা চিনিয়ে দেন। তাঁর কথায়, আল্লাহর রুবুবিয়্যাত আর একমাত্র তাঁরই ইবাদতের হক প্রতিষ্ঠা করার পর আয়াতগুলো দিগন্ত থেকে বুদ্ধির দলিল আনে: সূর্য ও চাঁদ, আসমান ও জমিন, আর এগুলোর মধ্যে সৃষ্ট সব ধরনের জিনিস। মাআরিফুল কুরআন বলে, এ দুটি আয়াত ১০:৩ আয়াতের সেই সংক্ষিপ্ত কথারই বিস্তার, যেখানে আল্লাহ সব বিষয় পরিচালনা করেন বলা হয়েছিল। তার মতে এগুলো প্রমাণ করে, যিনি এমন শৃঙ্খলা ধরে রাখেন, তিনি দুনিয়া শেষ করে সবাইকে আবার হিসাবের জন্য ফিরিয়ে আনতেও সক্ষম।"
          }
        ]
      },
      {
        "h": {
          "en": "Radiance by Day, Light by Night",
          "bn": "দিনে দীপ্তি, রাতে আলো"
        },
        "p": [
          {
            "en": "Grammar first. Al-Qurtubi notes that ja'ala here takes two objects. He glosses diya' as mudi'ah, shining, or as dhat diya', possessing radiance, and says the word is not made feminine because it is a verbal noun; nur he glosses as munir, giving light, or dhu nur. At-Tabari puts the sense in one line: He made the sun shine and made the moon give light, the sun by day and the moon by night. Al-Baghawi keeps the same pairing of day and night.",
            "bn": "আগে ব্যাকরণ। কুরতুবী বলেন, এখানে জা'আলা ক্রিয়া দুটি কর্ম নিয়েছে। যিয়ার অর্থ তিনি করেন মুদীআহ, অর্থাৎ দীপ্তিময়, কিংবা যাতু যিয়া, দীপ্তির অধিকারী। শব্দটি ক্রিয়াবাচক বিশেষ্য বলে স্ত্রীলিঙ্গে রূপ নেয়নি। আর নূরের অর্থ করেন মুনীর, আলো দানকারী, কিংবা যূ নূর। তাবারী পুরো অর্থটা একটি বাক্যেই বলেন: তিনি সূর্যকে দীপ্ত করেছেন আর চাঁদকে আলোকিত করেছেন, সূর্যকে দিনের জন্য আর চাঁদকে রাতের জন্য। বাগাভীও দিন আর রাতের এই জোড়া ধরে রাখেন।"
          },
          {
            "en": "Then the difference. Ibn Kathir says Allah made the ray issuing from the body of the sun diya' and the ray of the moon nur, this one kind and that another, and set them apart so that the two would not be confused; the sun was given its rule by day and the moon by night. Al-Qurtubi defines the pair: diya' is what lights up other things, and nur is what appears and then is hidden, since nur and nar, fire, share one root.",
            "bn": "এরপর পার্থক্যের কথা। ইবন কাসীর বলেন, সূর্যের দেহ থেকে বেরোনো রশ্মিকে আল্লাহ করেছেন যিয়া, আর চাঁদের রশ্মিকে করেছেন নূর। এটা এক ধরন, ওটা আরেক ধরন। দুটির মধ্যে তিনি ফারাক রেখেছেন, যাতে একটার সাথে আরেকটা গুলিয়ে না যায়। দিনের রাজত্ব দিয়েছেন সূর্যকে, রাতের রাজত্ব চাঁদকে। কুরতুবী জোড়াটির সংজ্ঞা দেন এভাবে: যিয়া হলো যা অন্য জিনিসকে আলোকিত করে, আর নূর হলো যা প্রকাশ পায়, তারপর লুকিয়ে যায়। কারণ নূর আর নার, অর্থাৎ আগুন, একই মূল থেকে এসেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an reports that many master lexicographers took the two words as synonyms, since both mean light. It then cites az-Zamakhshari and at-Tibi, among others, for a distinction. Nur is the general word: every light, strong or weak, dim or clear, is called nur, while daw' and diya' name light that is strong and clear. Al-Qurtubi, for his part, takes diya' as the plural of daw', on the pattern of siyat from sawt, a whip, and hiyad from hawd, a basin.",
            "bn": "মাআরিফুল কুরআন জানায়, ভাষাবিদদের অনেক বড় ইমাম শব্দ দুটিকে সমার্থক ধরেছেন, কারণ দুটোরই অর্থ আলো। তারপর যামাখশারী, তীবী ও আরও কয়েকজনের বরাতে একটি পার্থক্য তুলে ধরে। নূর হলো সাধারণ শব্দ। জোরালো হোক বা দুর্বল, ম্লান হোক বা উজ্জ্বল, সব আলোকেই নূর বলা যায়। আর দাও ও যিয়া বলা হয় কেবল জোরালো, স্পষ্ট আলোকে। কুরতুবী অবশ্য যিয়াকে দাওয়ের বহুবচন ধরেন, যেমন সাওতের (চাবুক) বহুবচন সিয়াত আর হাওদের (চৌবাচ্চা) বহুবচন হিয়াদ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Borrowed-Light Question",
          "bn": "ধার করা আলোর প্রশ্ন"
        },
        "p": [
          {
            "en": "The English rendering printed with this verse calls the moon a derived light, and Ma'arif al-Qur'an takes up exactly that idea. Because the Qur'an calls the sun a siraj, a lamp, at 71:16 and 25:61, and a lamp's light is its own, some commentators, it says, made diya' a thing's intrinsic light and nur a light derived from something else. Its verdict is blunt: the approach appears influenced by Greek thought, has no lexical basis, and the Qur'an gives no categorical ruling on it.",
            "bn": "এ আয়াতের সাথে ছাপা ইংরেজি অনুবাদে চাঁদের আলোকে বলা হয়েছে ধার করা আলো। মাআরিফুল কুরআন ঠিক এই ধারণাটিই আলোচনায় আনে। কুরআন ৭১:১৬ ও ২৫:৬১ আয়াতে সূর্যকে বলেছে সিরাজ, অর্থাৎ প্রদীপ, আর প্রদীপের আলো তার নিজের। তাই কোনো কোনো মুফাসসির, মাআরিফের ভাষায়, যিয়াকে ধরেছেন কোনো জিনিসের নিজস্ব আলো, আর নূরকে অন্য কিছু থেকে আসা আলো। মাআরিফের রায় সোজাসাপটা: এ ব্যাখ্যায় গ্রিক চিন্তার ছাপ আছে বলে মনে হয়। আভিধানিক কোনো ভিত্তি এর নেই, আর কুরআনও এ নিয়ে চূড়ান্ত কোনো ফয়সালা দেয়নি।"
          },
          {
            "en": "It next reports that az-Zajjaj took diya' as the plural of daw', and adds, citing al-Manar and with a perhaps, that the plural may hint at the sun holding the seven colours that show in a rainbow after rain. That is al-Manar's guess as Ma'arif reports it; this article makes no claim of its own about how either body comes by its light. The lamp of 71:16 has its own article.",
            "bn": "মাআরিফ এরপর জানায়, যাজ্জাজ যিয়াকে দাওয়ের বহুবচন ধরেছিলেন। সাথে আল-মানারের বরাতে 'হয়তো' শব্দ জুড়ে যোগ করে, এই বহুবচন হয়তো ইঙ্গিত দেয় যে বৃষ্টির পর রংধনুতে যে সাতটি রং দেখা যায়, সূর্যের আলোয় তার সবই আছে। এটা মাআরিফের বর্ণনায় আল-মানারের অনুমান মাত্র। কোন বস্তু কীভাবে আলো পায়, সে বিষয়ে এ লেখা নিজে থেকে কোনো দাবি করে না। ৭১:১৬ আয়াতের প্রদীপ নিয়ে আলাদা প্রবন্ধ আছে।"
          },
          {
            "en": "Ma'arif's firmer point concerns people rather than physics. Both kinds of light are needed, it says. The day's work wants light that is sharp and clear, and the night's lighter chores and rest want a gentler light. Were the day lit only by the pale light of the moon, livelihoods would suffer; were the sun to keep shining through the night, sleep and the tasks that belong to the night would be disturbed.",
            "bn": "মাআরিফের আরও শক্ত কথাটা পদার্থবিদ্যা নিয়ে নয়, মানুষ নিয়ে। তার মতে দুই রকম আলোই দরকার। দিনের কাজকর্মে চাই তীক্ষ্ণ, স্পষ্ট আলো। আর রাতের হালকা কাজ ও বিশ্রামে চাই কোমল আলো। দিন যদি শুধু চাঁদের ম্লান আলোয় চলত, রুজি-রোজগার ক্ষতিগ্রস্ত হতো। আবার রাতেও যদি সূর্য জ্বলতে থাকত, ঘুম আর রাতের কাজ দুটোই ব্যাহত হতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Stations, Moon or Both",
          "bn": "মানযিল কার, চাঁদের না দুটোরই"
        },
        "p": [
          {
            "en": "Wa qaddarahu manazila: and He measured it out in stations. The pronoun is singular after two bodies have been named, and at-Tabari offers two ways without choosing. Either the hu is the moon alone, because the passing of months and years is known by the crescents and not by the sun, or one is named and suffices for both, as in 9:62: Allah and His Messenger are more worthy that they should please Him. Al-Qurtubi and al-Baghawi set out the same two views, each introduced with it was said.",
            "bn": "ওয়া কাদ্দারাহু মানাযিলা: আর তিনি তাকে মেপে দিয়েছেন মানযিলে মানযিলে। দুটি বস্তুর নাম আসার পর সর্বনামটি এসেছে একবচনে। তাবারী এর দুটি ব্যাখ্যা দেন, কোনোটিকে বেছে নেন না। হয়তো 'হু' দিয়ে কেবল চাঁদকে বোঝানো হয়েছে, কারণ মাস আর বছর কখন শেষ হলো তা জানা যায় নতুন চাঁদ দেখে, সূর্য দেখে নয়। নয়তো একটির উল্লেখেই দুটি বোঝানো হয়েছে, যেমন ৯:৬২ আয়াতে: আল্লাহ ও তাঁর রাসূলই বেশি হকদার যে তারা তাঁকে সন্তুষ্ট করবে। কুরতুবী আর বাগাভীও এই দুই মত তুলে ধরেন, প্রতিটির শুরুতে 'বলা হয়েছে' কথাটি জুড়ে।"
          },
          {
            "en": "Ibn Kathir and the Muyassar are direct: it is the moon. Ma'arif al-Qur'an records both positions and argues for the moon. The sun's stage on a given day cannot be read by eye, it says, since it rises and sets alike all year, while the moon changes nightly and vanishes at the month's end, so even the unschooled can tell the date by it. Its example: on the eighth of March, no one looking at the sun can say whether it is the eighth or the twenty-first.",
            "bn": "ইবন কাসীর আর মুয়াসসার সরাসরি বলেন: এখানে চাঁদের কথা। মাআরিফুল কুরআন দুটি মতই উল্লেখ করে, তারপর চাঁদের পক্ষে যুক্তি দেয়। তার কথায়, কোনো দিন সূর্য কোন মানযিলে আছে, চোখে দেখে তা বোঝা যায় না। সারা বছর সূর্য একইভাবে ওঠে আর অস্ত যায়। চাঁদ কিন্তু প্রতি রাতে বদলায়, আর মাসের শেষে হারিয়ে যায়। তাই লেখাপড়া না জানা মানুষও চাঁদ দেখে তারিখ বলতে পারে। মাআরিফের উদাহরণ: আজ যদি মার্চের ৮ তারিখ হয়, সূর্যের দিকে তাকিয়ে কেউ বলতে পারবে না আজ ৮ তারিখ, না ২১ তারিখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Stations It Never Overruns",
          "bn": "যে মানযিল সে ডিঙায় না"
        },
        "p": [
          {
            "en": "At-Tabari: He decreed it and set it in stations that it neither passes beyond nor falls short of, in a single state forever. Al-Baghawi: He prepared stations for it that it does not overstep or stop short of. Ibn Kathir describes the visible cycle: the moon first appears small, then its light and body grow until it is full, then it begins to wane until it returns to its first state over a whole month, citing 36:39 and 36:40.",
            "bn": "তাবারী: তিনি তা স্থির করে দিয়েছেন এবং এমন সব মানযিলে সাজিয়েছেন, যা সে পেরিয়েও যায় না, তার আগে থেমেও যায় না, চিরকাল একই নিয়মে। বাগাভী: তিনি তার জন্য মানযিল প্রস্তুত করে রেখেছেন, যা সে ডিঙায় না, যার আগে থামেও না। ইবন কাসীর চোখে দেখা চক্রটা বর্ণনা করেন: চাঁদ প্রথমে ছোট দেখা দেয়, তারপর তার আলো ও দেহ বাড়তে বাড়তে পূর্ণ হয়। এরপর কমতে শুরু করে, আর পুরো এক মাসে ফিরে যায় প্রথম অবস্থায়। এর সমর্থনে তিনি আনেন ৩৬:৩৯ ও ৩৬:৪০ আয়াত।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give the count as twenty-eight stations. Al-Qurtubi adds two days for the waning and the dark of the moon. Al-Baghawi has the moon alight in one station each night and stay hidden two nights in a thirty-day month, one night in a month of twenty-nine; he names the stations, from ash-Sharatayn to Batn al-Hut, and spreads them over the twelve burj. Ma'arif notes that such names came from the Arabs before Islam and from astronomers, and that the Qur'an, above that terminology, names none.",
            "bn": "কুরতুবী আর বাগাভী মানযিলের সংখ্যা বলেন ২৮টি। কুরতুবী এর সাথে যোগ করেন, চাঁদ ক্ষয়ে যাওয়া আর একেবারে অদৃশ্য থাকার জন্য আরও দুই দিন। বাগাভীর বর্ণনায় চাঁদ প্রতি রাতে একটি মানযিলে নামে। মাস ৩০ দিনের হলে সে দুই রাত লুকিয়ে থাকে, আর ২৯ দিনের হলে এক রাত। তিনি মানযিলগুলোর নামও দেন, শারাতাইন থেকে বাতনুল হূত পর্যন্ত, আর সেগুলো ১২টি বুরূজে ভাগ করেন। মাআরিফ জানায়, এসব নাম এসেছে ইসলামের আগের আরবদের কাছ থেকে আর জ্যোতির্বিদদের কাছ থেকে। কুরআন এসব পরিভাষার ঊর্ধ্বে থেকে কোনোটির নামই নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Counting Years by Crescents",
          "bn": "নতুন চাঁদে বছরের হিসাব"
        },
        "p": [
          {
            "en": "Li-ta'lamu 'adada as-sinina wal-hisab: that you may know the number of years and the reckoning. For at-Tabari, the number of years is the coming in of those that arrive, or the close of those ahead; the reckoning is the reckoning of the years' times, the count of their days and the hours of their days. Al-Baghawi agrees: the years' entry and end, and the reckoning of months, days and hours. Ibn Kathir and the Muyassar divide the work: days are known by the sun, months and years by the moon.",
            "bn": "লিতা'লামূ আদাদাস সিনীনা ওয়াল হিসাব: যাতে তোমরা বছরের সংখ্যা আর হিসাব জানতে পারো। তাবারীর ব্যাখ্যায় বছরের সংখ্যা মানে, কোন বছর শুরু হলো, কিংবা সামনের কোন বছর শেষ হবে। আর হিসাব মানে বছরের সময়গুলোর হিসাব, তার দিনের সংখ্যা, আর সেসব দিনের ঘণ্টার হিসাব। বাগাভীও একই কথা বলেন: বছরের শুরু ও শেষ, আর মাস, দিন ও ঘণ্টার হিসাব। ইবন কাসীর আর মুয়াসসার কাজটা ভাগ করে দেখান: দিন চেনা যায় সূর্য দিয়ে, মাস আর বছর চাঁদ দিয়ে।"
          },
          {
            "en": "Al-Qurtubi quotes Ibn 'Abbas on the alternative: had Allah made two suns, a sun by day and a sun by night, with no darkness and no night, the number of years and the reckoning of months would not be known. Ma'arif al-Qur'an sets beside this verse 17:12, where the night and the day are made two signs and the same words follow, that you may know the number of years and the reckoning. It takes the sign of the night there to be the moon, and the sign of the day the sun.",
            "bn": "কুরতুবী ইবন আব্বাসের একটি কথা আনেন, উল্টোটা হলে কী হতো তা নিয়ে। আল্লাহ যদি দুটি সূর্য বানাতেন, একটি দিনে আর একটি রাতে, কোনো অন্ধকার নেই, কোনো রাত নেই, তাহলে বছরের সংখ্যা আর মাসের হিসাব জানা যেত না। মাআরিফুল কুরআন এ আয়াতের পাশে রাখে ১৭:১২ আয়াত। সেখানে রাত আর দিনকে দুটি নিদর্শন বানানো হয়েছে, আর তার পরেই এসেছে একই কথা: যাতে তোমরা বছরের সংখ্যা আর হিসাব জানতে পারো। মাআরিফের মতে সেখানে রাতের নিদর্শন চাঁদ, আর দিনের নিদর্শন সূর্য।"
          },
          {
            "en": "From here Ma'arif draws a legal consequence. Because Islam's injunctions are meant to be easy for everyone, educated or not, townsman or villager, it says the lunar calendar governs obligations such as Salah, Sawm, Zakah and 'Iddah. Using the solar calendar for trade and work is not forbidden, provided Muslims keep the lunar one in collective use, so that the times of Ramadan and Hajj stay common knowledge. Muslim jurists, it reports, made keeping the lunar calendar alive a communal obligation, fard kifayah.",
            "bn": "এখান থেকে মাআরিফ একটি ফিকহি সিদ্ধান্তে পৌঁছে। ইসলামের বিধান সবার জন্য সহজ রাখার কথা, শিক্ষিত বা অশিক্ষিত, শহুরে বা গ্রামের মানুষ। তাই তার মতে নামাজ, রোজা, জাকাত আর ইদ্দতের মতো ফরজ বিষয়ে চলে চান্দ্র পঞ্জিকা। ব্যবসা আর পেশার কাজে সৌর পঞ্জিকা ব্যবহার করা নিষিদ্ধ নয়। শর্ত হলো, মুসলিমদের সমষ্টিগতভাবে চান্দ্র পঞ্জিকা চালু রাখতে হবে, যাতে রমজান আর হজের সময় সবার জানা থাকে। মাআরিফ জানায়, মুসলিম ফকীহগণ চান্দ্র পঞ্জিকা জীবিত রাখাকে ফরজে কিফায়া বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Made With Right, Not Sport",
          "bn": "খেলা নয়, হক দিয়ে গড়া"
        },
        "p": [
          {
            "en": "Ma khalaqa Allahu dhalika illa bil-haqq: Allah did not create that except with truth. At-Tabari takes dhalika as the sun, the moon and their stations, and voices the clause in the first person: I created all of that with right, alone, without helper or partner. Al-Baghawi refers dhalika instead to the creating and the measuring, since for the bodies themselves, he says, the verse would have said tilka. Not in falsehood, he glosses, but to display His making and point to His power.",
            "bn": "মা খালাকাল্লাহু যালিকা ইল্লা বিল হাক্ক: আল্লাহ এটা হক ছাড়া সৃষ্টি করেননি। তাবারীর মতে 'যালিকা' মানে সূর্য, চাঁদ আর তাদের মানযিল। তিনি বাক্যটিকে আল্লাহর নিজের জবানিতে খুলে বলেন: আমি এসবই সৃষ্টি করেছি হক দিয়ে, একা, কোনো সাহায্যকারী বা শরীক ছাড়া। বাগাভী অবশ্য 'যালিকা'কে ফেরান সৃষ্টি আর পরিমাপ করার কাজের দিকে। তাঁর যুক্তি, বস্তুগুলো বোঝালে আয়াতে বলা হতো 'তিলকা'। তাঁর ব্যাখ্যায়, এগুলো অনর্থক সৃষ্টি হয়নি, বরং তাঁর সৃষ্টিকৌশল দেখাতে আর তাঁর কুদরতের দিকে ইশারা করতে।"
          },
          {
            "en": "Ibn Kathir glosses the clause as not in vain, 'abathan, but for great wisdom and a conclusive proof, citing 38:27 and 23:115. Al-Qurtubi gathers the meaning into a list: wisdom and rightness, the display of His craft, a proof of His power and knowledge, and that every soul be repaid for what it earned. This, he says, is the haqq. His last item answers the purpose already stated in 10:4, that He may reward those who believed and did righteous deeds, in justice.",
            "bn": "ইবন কাসীর বাক্যটির অর্থ করেন: অনর্থক বা আবাসান নয়, বরং মহা হিকমত আর অকাট্য প্রমাণের জন্য। সাথে আনেন ৩৮:২৭ ও ২৩:১১৫ আয়াত। কুরতুবী অর্থটা একটা তালিকায় গুছিয়ে দেন: হিকমত ও যথার্থতা, আল্লাহর সৃষ্টিকৌশলের প্রকাশ, তাঁর কুদরত ও ইলমের প্রমাণ, আর প্রত্যেক প্রাণ যেন নিজের উপার্জনের প্রতিদান পায়। তিনি বলেন, এটাই হক। তালিকার শেষ কথাটি মিলে যায় ১০:৪ আয়াতে আগেই বলা উদ্দেশ্যের সাথে: যারা ঈমান এনেছে ও নেক আমল করেছে, তিনি যেন তাদের ইনসাফের সাথে প্রতিদান দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "With Ya' or With Nun",
          "bn": "ইয়া দিয়ে, না নূন দিয়ে"
        },
        "p": [
          {
            "en": "Yufassilu al-ayat: He sets out the signs in detail. Al-Qurtubi and al-Baghawi report that Ibn Kathir the reciter, Abu 'Amr, Hafs and Ya'qub read yufassilu, with ya', He details, and the rest nufassilu, with nun, We detail, the plural of majesty. Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim preferred ya', to match ma khalaqa Allahu before it and wa ma khalaqa Allahu after it in 10:6, and records a passive reading, tufassalu al-ayatu, from Ibn as-Samayfa'.",
            "bn": "ইউফাসসিলুল আয়াত: তিনি নিদর্শনগুলো বিশদভাবে বর্ণনা করেন। কুরতুবী আর বাগাভী জানান, কারী ইবন কাসীর, আবু আমর, হাফস ও ইয়াকুব পড়েছেন 'ইউফাসসিলু', ইয়া দিয়ে, অর্থাৎ তিনি বিশদ করেন। বাকিরা পড়েছেন 'নুফাসসিলু', নূন দিয়ে, অর্থাৎ আমি বিশদ করি, মর্যাদা বোঝানো বহুবচনে। কুরতুবী যোগ করেন, আবু উবাইদ ও আবু হাতিম ইয়া-র পাঠ বেছে নিয়েছেন, যাতে তা আগের 'মা খালাকাল্লাহু' আর ১০:৬ আয়াতে পরের 'ওয়া মা খালাকাল্লাহু'র সাথে মেলে। তিনি ইবনুস সামাইফা থেকে একটি কর্মবাচ্য পাঠও উল্লেখ করেন: 'তুফাসসালুল আয়াতু'।"
          },
          {
            "en": "The gloss is shared. At-Tabari and Ibn Kathir both say He makes plain the proofs and evidences. At-Tabari completes it: for a people who know, when they reflect on them, the reality of Allah's oneness and the truth of what Muhammad ﷺ called them to, casting off rivals and disowning idols. Al-Qurtubi sees the detailing in a contrast: the night is marked by its darkness and the day by its light, neither having earned it, and that proves the will of Him who wills.",
            "bn": "ব্যাখ্যায় সবাই কাছাকাছি। তাবারী ও ইবন কাসীর দুজনেই বলেন, তিনি দলিল-প্রমাণ স্পষ্ট করে দেন। তাবারী কথাটা শেষ করেন এভাবে: যারা জানে, তারা এসব নিয়ে তাদাব্বুর করলে বুঝতে পারে আল্লাহর একত্বের হাকিকত, আর মুহাম্মাদ ﷺ যে দাওয়াত দিয়েছেন তার সত্যতা: শরীকদের ছুড়ে ফেলা আর মূর্তি থেকে সম্পর্ক ছিন্ন করা। কুরতুবী বিশদ বর্ণনাটা দেখেন এক বৈপরীত্যে। রাতকে আলাদা করা হয়েছে অন্ধকার দিয়ে, দিনকে আলো দিয়ে, অথচ দুটোর কোনোটিই তা নিজের যোগ্যতায় পায়নি। এটাই প্রমাণ করে, পেছনে আছে এক ইচ্ছাময়ের ইচ্ছা।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, Then Guarding",
          "bn": "জানা থেকে তাকওয়ায়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse with the verse after it. Here the closing words are for a people who know; 10:6, which turns to the alternation of night and day, closes with a people who fear Allah. Knowledge, he explains, guides to what the signs point to and how to draw the proof from them, while taqwa stirs in the heart desire for good and dread of evil. The benefits of the two lights, he adds, show Allah's mercy and His care for His servants.",
            "bn": "সা'দী এ আয়াতকে পড়েন পরের আয়াতের সাথে মিলিয়ে। এখানে শেষ কথা, জ্ঞানী সম্প্রদায়ের জন্য। আর ১০:৬ আয়াত রাত-দিনের আবর্তনের কথা তুলে শেষ হয় মুত্তাকী সম্প্রদায়ের কথায়। তাঁর ব্যাখ্যা: ইলম মানুষকে দেখিয়ে দেয় নিদর্শনগুলো কিসের দিকে ইশারা করে, আর তা থেকে কীভাবে দলিল বের করতে হয়। আর তাকওয়া অন্তরে জাগায় কল্যাণের আকাঙ্ক্ষা আর মন্দের ভয়। তিনি যোগ করেন, দুই আলোর মধ্যে যে উপকার আছে, তা বান্দাদের প্রতি আল্লাহর রহমত আর যত্নের প্রমাণ।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it; Ibn 'Abbas's words in al-Qurtubi are a Companion's explanation, not a report from the Prophet ﷺ. As-Sa'di's closing warning fits anyone who glances up and thinks nothing: reflecting on creation opens insight and adds to faith and understanding, while neglecting it is carelessness with what Allah commanded, a shutting off of increase in faith, and a freezing of the mind.",
            "bn": "এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সাথে কোনো হাদীস যুক্ত করেনি। কুরতুবীতে ইবন আব্বাস (রাঃ)-এর যে কথা আছে, তা একজন সাহাবীর ব্যাখ্যা, নবী ﷺ থেকে বর্ণিত হাদীস নয়। যে মানুষ আকাশের দিকে চোখ তুলেও কিছু ভাবে না, সা'দীর শেষ সতর্কবাণী তার জন্যই। সৃষ্টি নিয়ে চিন্তা করলে অন্তর্দৃষ্টি খুলে যায়, ঈমান আর বুঝ বাড়ে। আর তা অবহেলা করা মানে আল্লাহর আদেশকে হালকা করে দেখা, ঈমান বাড়ার দরজা বন্ধ করা, আর মনকে জমিয়ে ফেলা।"
          }
        ]
      }
    ]
  },
  "10:6": {
    "sections": [
      {
        "h": {
          "en": "From Two Lights to Everything",
          "bn": "দুই আলো থেকে গোটা সৃষ্টিতে"
        },
        "p": [
          {
            "en": "Surah Yunus opens on a charge: revelation has come to a man from among the people, so the disbelievers call him a plain magician (10:2). The verses that follow do not argue about the man; they point past him to his Sender. 10:3 names the Lord who created the heavens and the earth and arranges every matter, 10:4 promises the return to Him, and 10:5 makes the sun a radiance and the moon a light, ending on signs for a people who know. Then come these fourteen Arabic words.",
            "bn": "সূরা ইউনুস শুরু হয় এক অভিযোগ দিয়ে। তাদেরই একজন মানুষের কাছে ওহি এসেছে, তাই কাফিররা তাঁকে বলে প্রকাশ্য জাদুকর (১০:২)। পরের আয়াতগুলো মানুষটিকে নিয়ে তর্কে যায় না। তারা আঙুল তোলে তাঁর প্রেরকের দিকে। ১০:৩ সেই রবের পরিচয় দেয়, যিনি আকাশ ও পৃথিবী সৃষ্টি করেছেন এবং সব বিষয় পরিচালনা করেন। ১০:৪ তাঁর কাছে ফিরে যাওয়ার প্রতিশ্রুতি দেয়। ১০:৫ সূর্যকে করে দীপ্তি, চাঁদকে আলো, আর শেষ হয় জ্ঞানী সম্প্রদায়ের জন্য নিদর্শনের কথায়। তারপর আসে এই চৌদ্দ শব্দের আয়াত।"
          },
          {
            "en": "As-Sa'di frames the passage this way: having established Allah's lordship and His sole right to worship, the verses bring proofs drawn from the horizons, proofs the mind can follow, from the sun and moon to the heavens, the earth and every kind of creature in them. This verse widens the frame of 10:5. There it was two lights and the stations of one; here it is the whole handover of night and day, and then everything made above and below.",
            "bn": "সা'দী এই অংশের কাঠামো বোঝান এভাবে: আল্লাহর রুবুবিয়্যাত আর একমাত্র তাঁরই ইবাদতের হক প্রতিষ্ঠার পর আয়াতগুলো দিগন্ত থেকে নেওয়া প্রমাণ সামনে আনে। এগুলো এমন প্রমাণ, যা বুদ্ধি দিয়ে অনুসরণ করা যায়: সূর্য, চাঁদ, আকাশ, পৃথিবী আর তাতে থাকা সব রকম সৃষ্টি। এ আয়াত ১০:৫-এর পরিসর বড় করে দেয়। সেখানে ছিল দুটি আলো আর একটির মানযিল। এখানে রাত-দিনের পুরো হাতবদল, তারপর উপরে-নিচে যা কিছু বানানো হয়েছে সব।"
          }
        ]
      },
      {
        "h": {
          "en": "One Comes, the Other Goes",
          "bn": "একটি আসে, অন্যটি যায়"
        },
        "p": [
          {
            "en": "Inna fi-khtilafi l-layli wa n-nahar: indeed, in the alternation of the night and the day. Each commentary fetched for this verse that glosses ikhtilaf reads it as succession. At-Tabari's word is i'tiqab, each following on the other: when this one goes, that one comes, and when this one comes, that one goes. Ibn Kathir uses ta'aqub in the same mirrored phrasing and adds that neither lags behind the other in the slightest. Al-Muyassar also has ta'aqub, and Ma'arif al-Qur'an speaks of the night coming after the day and the day after the night.",
            "bn": "ইন্না ফি-খতিলাফিল লাইলি ওয়ান নাহার: নিশ্চয়ই রাত ও দিনের আবর্তনে। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর যেগুলো ইখতিলাফ শব্দের ব্যাখ্যা দেয়, সবগুলোই একে পড়ে পালাক্রম অর্থে। তাবারীর শব্দ ই'তিকাব, অর্থাৎ একটির পেছনে আরেকটির আসা: এটা গেলে ওটা আসে, ওটা এলে এটা যায়। ইবন কাসীর একই উল্টো-পাল্টা বাক্যে বলেন তা'আকুব, আর যোগ করেন যে কেউ কারও থেকে এতটুকুও পিছিয়ে থাকে না। মুয়াসসারও বলে তা'আকুব। মাআরিফুল কুরআনের ভাষায়, দিনের পরে রাত আসে, রাতের পরে দিন।"
          },
          {
            "en": "Ibn Kathir then lays three verses beside this verse. In 7:54 the night covers the day, seeking it swiftly. In 36:40 it is not for the sun to overtake the moon, nor does the night outstrip the day. In 6:96 Allah is the Cleaver of daybreak, who made the night for rest and the sun and moon for reckoning. Al-Qurtubi, for his part, says only that the meaning was explained earlier, in al-Baqara and elsewhere; the 2:164 article covers that ground.",
            "bn": "এরপর ইবন কাসীর এ আয়াতের পাশে আরও তিনটি আয়াত রাখেন। ৭:৫৪ আয়াতে রাত দিনকে ঢেকে দেয়, দ্রুত তার পিছু নেয়। ৩৬:৪০ আয়াতে সূর্যের সাধ্য নেই চাঁদকে ধরে ফেলার, রাতও দিনকে ছাড়িয়ে যেতে পারে না। ৬:৯৬ আয়াতে আল্লাহ ভোরের উন্মেষকারী, যিনি রাতকে করেছেন বিশ্রামের সময়, আর সূর্য ও চাঁদকে হিসাবের মাপ। কুরতুবী শুধু বলেন, এর অর্থ আগেই বলা হয়েছে সূরা বাকারা ও অন্যত্র। ২:১৬৪-এর প্রবন্ধে সে আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Above, Below, and Unnumbered",
          "bn": "উপরে, নিচে, অগণিত"
        },
        "p": [
          {
            "en": "Wa ma khalaqa llahu fi s-samawati wa l-ard: and in what Allah has created in the heavens and the earth. At-Tabari fills in both halves. In the heavens: the sun, the moon and the stars. In the earth: the wonders of creation that show it has a Maker, one like whom there is nothing. Al-Muyassar names the wonders of creation too, and adds the originality and the order found in the heavens and the earth. Ibn Kathir keeps it brief: the phrase means the signs that point to Allah's greatness.",
            "bn": "ওয়া মা খালাকাল্লাহু ফিস সামাওয়াতি ওয়াল আরদ: আর আকাশমণ্ডলী ও পৃথিবীতে আল্লাহ যা সৃষ্টি করেছেন তাতে। তাবারী দুই অংশই খুলে বলেন। আকাশে আছে সূর্য, চাঁদ আর তারকারাজি। পৃথিবীতে আছে সৃষ্টির নানা বিস্ময়, যা জানিয়ে দেয় এর একজন স্রষ্টা আছেন, যাঁর মতো কিছুই নেই। মুয়াসসারও সৃষ্টির বিস্ময়ের কথা বলে, আর যোগ করে আকাশ ও পৃথিবীর অভিনব নির্মাণ আর তাদের শৃঙ্খলার কথা। ইবন কাসীর সংক্ষেপে সারেন: এ কথার মানে সেই নিদর্শনগুলো, যা আল্লাহর মহত্ত্বের দিকে ইঙ্গিত করে।"
          },
          {
            "en": "Ibn Kathir supports the phrase with three further verses: 12:105, on how many a sign in the heavens and the earth people pass by while turning away; 10:101, the command to look at what is in the heavens and the earth, with its warning that signs and warners do not avail a people who will not believe; and 34:9, which asks whether they do not see what lies before and behind them of sky and earth. As for la-ayat, at-Tabari explains ayat as proofs, arguments and clear waymarks.",
            "bn": "ইবন কাসীর কথাটির সমর্থনে আরও তিনটি আয়াত আনেন। ১২:১০৫ আয়াতে আকাশ ও পৃথিবীর কত নিদর্শন, যার পাশ দিয়ে মানুষ মুখ ফিরিয়ে চলে যায়। ১০:১০১ আয়াতে আদেশ আসে আকাশ ও পৃথিবীতে কী আছে তা দেখার, সঙ্গে সতর্কবাণী: যারা ঈমান আনবে না, নিদর্শন আর সতর্ককারী তাদের কোনো কাজে আসে না। ৩৪:৯ আয়াত প্রশ্ন করে, তারা কি দেখে না তাদের সামনে-পেছনে আকাশ ও পৃথিবীর কী আছে? আর লা-আয়াত শব্দের ব্যাখ্যায় তাবারী বলেন, আয়াত মানে দলিল, যুক্তি আর স্পষ্ট নিশানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding Against What, Exactly",
          "bn": "বাঁচা, কিন্তু কিসের থেকে"
        },
        "p": [
          {
            "en": "The verse closes li-qawmin yattaqun: for a people who have taqwa. Here sits its real question. Whom are the signs for, and what does their taqwa guard against? The commentaries fetched for this verse give three answers. The first, and the most widely stated, is fear of Allah's punishment. At-Tabari explains it as those who have taqwa of Allah, so that they fear His threat and dread His punishment. Ibn Kathir glosses it as fearing Allah's punishment, His wrath and His torment, and al-Muyassar uses the same three words.",
            "bn": "আয়াত শেষ হয় লি-কাওমিন ইয়াত্তাকূন দিয়ে: তাকওয়া অবলম্বনকারী সম্প্রদায়ের জন্য। আয়াতের আসল প্রশ্নটা এখানেই। নিদর্শন কাদের জন্য, আর তাদের তাকওয়া কিসের থেকে বাঁচায়? এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোতে তিন রকম উত্তর পাওয়া যায়। প্রথম উত্তর, এবং সবচেয়ে বেশি যা বলা হয়েছে, আল্লাহর শাস্তির ভয়। তাবারীর ব্যাখ্যায় তারা আল্লাহকে ভয় করে, ফলে তাঁর হুঁশিয়ারিকে ডরায় আর তাঁর শাস্তিকে ভয় পায়। ইবন কাসীর এর অর্থ করেন আল্লাহর শাস্তি, ক্রোধ ও আযাবের ভয়। মুয়াসসারও ঠিক এই তিনটি শব্দই ব্যবহার করে।"
          },
          {
            "en": "The second answer is al-Qurtubi's: those who guard against shirk, associating partners with Allah. He adds a pointed sentence: as for one who associates partners and does not draw the inference, the sign is no sign for him. The third is al-Baghawi's, who glosses yattaqun with a single word, yu'minun: those who believe. The three readings stand in the sources side by side; none of these commentators argues against the others, and this article does not choose between them. The reader is left with three descriptions of the people the signs are for: those who fear punishment, those free of shirk, and those who believe.",
            "bn": "দ্বিতীয় উত্তর কুরতুবীর: যারা শিরক থেকে, অর্থাৎ আল্লাহর সঙ্গে শরিক করা থেকে, বেঁচে থাকে। তিনি একটি ধারালো বাক্যও যোগ করেন: যে শিরক করে আর প্রমাণ থেকে সিদ্ধান্তে পৌঁছায় না, তার কাছে নিদর্শন আর নিদর্শন থাকে না। তৃতীয় উত্তর বাগাভীর। তিনি ইয়াত্তাকূন শব্দের ব্যাখ্যা দেন একটিমাত্র শব্দে, ইউ'মিনূন: যারা ঈমান আনে। তিনটি ব্যাখ্যা উৎসগুলোতে পাশাপাশি দাঁড়িয়ে আছে। এই তাফসীরকারদের কেউ অন্যদের খণ্ডন করেন না, আর এ প্রবন্ধও তাদের মধ্যে কোনোটিকে বেছে নেয় না। নিদর্শন কাদের জন্য, পাঠকের সামনে তার তিনটি বর্ণনা রইল: যারা শাস্তিকে ভয় করে, যারা শিরকমুক্ত, আর যারা ঈমান আনে।"
          },
          {
            "en": "Ibn Kathir draws one more contrast. He sets this ending beside 3:190, where the creation of the heavens and the earth and the alternation of night and day are likewise called signs, but for uli l-albab, which he glosses as people of intellect. Here, he notes, the same kind of signs are for those who have taqwa, which he takes as fear of Allah's punishment. He glosses each ending and leaves the pairing there.",
            "bn": "ইবন কাসীর আরও একটি তুলনা টানেন। তিনি এই সমাপ্তিকে রাখেন ৩:১৯০ আয়াতের পাশে। সেখানেও আকাশ ও পৃথিবীর সৃষ্টি আর রাত-দিনের আবর্তনকে নিদর্শন বলা হয়েছে, তবে উলুল আলবাবের জন্য, যার অর্থ তিনি করেন বুদ্ধিমান লোক। আর এখানে, তিনি দেখান, একই ধরনের নিদর্শন তাকওয়া অবলম্বনকারীদের জন্য, যার অর্থ তাঁর কাছে আল্লাহর শাস্তির ভয়। দুটি সমাপ্তির অর্থ বলে দিয়েই তিনি থামেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain to Every Sound Nature",
          "bn": "সুস্থ ফিতরার কাছে স্পষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari raises the obvious objection himself. If someone asks whether what Allah created in the heavens and the earth holds no evidence of its Maker except for whoever has taqwa, he replies that the evidence in it is clear to everyone whose fitra is sound and whose heart is free of defects. The verse, he says, was not meant to report that the evidence exists only for someone who has already clothed himself in taqwa. The signs are not locked away from anyone; they are set out in plain view.",
            "bn": "স্বাভাবিক আপত্তিটা তাবারী নিজেই তোলেন। কেউ যদি জিজ্ঞেস করে, আকাশ ও পৃথিবীতে আল্লাহর সৃষ্টির মধ্যে কি স্রষ্টার কোনো প্রমাণ নেই, শুধু মুত্তাকী ছাড়া আর কারও জন্য? তাঁর উত্তর: যার ফিতরা সুস্থ আর অন্তর রোগমুক্ত, তাদের প্রত্যেকের জন্য এতে স্পষ্ট প্রমাণ আছে। তিনি বলেন, আয়াতের উদ্দেশ্য এ খবর দেওয়া নয় যে প্রমাণ শুধু তারই জন্য, যে আগে থেকেই তাকওয়ার পোশাক পরে নিয়েছে। নিদর্শন কারও কাছ থেকে তালাবদ্ধ নয়। সবার চোখের সামনে খোলা।"
          },
          {
            "en": "What the verse does mean, at-Tabari continues, is this: there are signs in it for the one who fears Allah's punishment, so that his own desire does not carry him against the truth that has become clear to him. For the creation shows every person of sound nature that he has a Disposer of his affairs, who alone deserves submission in worship, and not the gods and rivals set up beside Him. On this reading taqwa is not what lets a person see. It is what keeps him from turning away once he has seen.",
            "bn": "তাবারী এরপর বলেন আয়াতের আসল অর্থ কী। এতে নিদর্শন আছে তার জন্য, যে আল্লাহর শাস্তিকে ভয় করে, ফলে তার প্রবৃত্তি তাকে সেই সত্যের বিরুদ্ধে টেনে নিয়ে যায় না, যা তার সামনে স্পষ্ট হয়ে গেছে। কারণ সৃষ্টি প্রত্যেক সুস্থ স্বভাবের মানুষকে দেখিয়ে দেয়, তার একজন পরিচালক আছেন। ইবাদতে আনুগত্য একমাত্র তাঁরই প্রাপ্য, তাঁর পাশে দাঁড় করানো উপাস্য আর প্রতিদ্বন্দ্বীদের নয়। এই ব্যাখ্যায় তাকওয়া এমন কিছু নয়, যা মানুষকে দেখতে সাহায্য করে। তাকওয়া হলো সেই জিনিস, যা দেখার পর তাকে মুখ ফিরিয়ে নিতে দেয় না।"
          },
          {
            "en": "This guards the verse from a misreading. Li-qawmin yattaqun does not divide people into those who can see the signs and those who cannot, and it gives no one leave to say that others are blind while he alone has sight. On at-Tabari's account the dividing line runs elsewhere: between the one who follows what he has seen and the one whose desire pulls him away from it. That line runs through every reader, including the one who has just finished reading this verse.",
            "bn": "এই ব্যাখ্যা আয়াতটিকে একটি ভুল পাঠ থেকে রক্ষা করে। লি-কাওমিন ইয়াত্তাকূন মানুষকে এমন দুই দলে ভাগ করে না, যাদের একদল নিদর্শন দেখতে পায় আর আরেক দল পায় না। কেউ যে বলবে অন্যরা অন্ধ আর শুধু সে-ই চোখে দেখে, সে অনুমতিও আয়াত দেয় না। তাবারীর ব্যাখ্যায় বিভাজনরেখা অন্যখানে। যে দেখার পর তা মেনে চলে, আর যার প্রবৃত্তি তাকে দেখা জিনিস থেকে টেনে সরিয়ে নেয়, তাদের মাঝখানে। এ রেখা প্রত্যেক পাঠকের ভেতর দিয়ে যায়, যে এইমাত্র আয়াতটি পড়া শেষ করল, তার ভেতর দিয়েও।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Finds, Taqwa Moves",
          "bn": "জ্ঞান খোঁজে, তাকওয়া চালায়"
        },
        "p": [
          {
            "en": "As-Sa'di reads the two endings together: li-qawmin ya'lamun in 10:5 and li-qawmin yattaqun here. Knowledge, he says, guides a person to what the signs indicate and to how the proof is drawn from them by the nearest route. Taqwa produces in the heart desire for good and dread of evil, both arising from the proofs and demonstrations, and from knowledge and certainty. The 10:5 article dwells on the knowing; this verse carries the second half. A sign has done its work when it reaches what a person wants and what he fears.",
            "bn": "সা'দী দুই আয়াতের সমাপ্তি একসঙ্গে পড়েন: ১০:৫-এর লি-কাওমিন ইয়া'লামূন আর এখানকার লি-কাওমিন ইয়াত্তাকূন। তাঁর ভাষায়, জ্ঞান মানুষকে দেখিয়ে দেয় নিদর্শন কিসের দিকে ইঙ্গিত করছে, আর সবচেয়ে কাছের পথে কীভাবে তা থেকে প্রমাণ বের করতে হয়। তাকওয়া হৃদয়ে জন্ম দেয় ভালোর প্রতি আগ্রহ আর মন্দের প্রতি ভয়। দুটোই আসে দলিল-প্রমাণ থেকে, জ্ঞান আর ইয়াকীন থেকে। ১০:৫-এর প্রবন্ধ জানার দিকটা নিয়ে কথা বলে। এ আয়াত বহন করে দ্বিতীয় অর্ধেক। নিদর্শনের কাজ পূর্ণ হয় তখন, যখন তা মানুষের চাওয়া আর ভয় পর্যন্ত পৌঁছায়।"
          },
          {
            "en": "He then reads the signs layer by layer. The bare fact that these things were created with these qualities shows the perfection of Allah's power, knowledge, life and qayyumiyya, His sustaining of all. The mastery, precision, originality and beauty in them show the perfection of His wisdom, the excellence of His making and the breadth of His knowledge. Their many benefits, such as the sun made a radiance and the moon a light, show His mercy, His care for His servants and His vast goodness. And their particular distinctions show His will, which is always carried out.",
            "bn": "এরপর তিনি নিদর্শনগুলো পড়েন স্তরে স্তরে। শুধু এ কথাটুকুই যে এগুলো এই গুণাবলিসহ সৃষ্টি হয়েছে, তা আল্লাহর পূর্ণ কুদরত, ইলম, হায়াত আর কাইয়ূমিয়্যাতের প্রমাণ, অর্থাৎ তিনিই সবকিছুকে ধরে রেখেছেন। এগুলোর নিপুণতা, নিখুঁত গঠন, অভিনবত্ব আর সৌন্দর্য দেখায় তাঁর হিকমতের পূর্ণতা, তাঁর সৃষ্টির উৎকর্ষ আর তাঁর জ্ঞানের ব্যাপ্তি। এগুলোর নানা উপকার, যেমন সূর্যকে দীপ্তি আর চাঁদকে আলো বানানো, প্রমাণ করে তাঁর রহমত, বান্দাদের প্রতি তাঁর যত্ন আর তাঁর বিপুল অনুগ্রহ। আর প্রতিটি জিনিসের নিজস্ব বৈশিষ্ট্য দেখায় তাঁর ইচ্ছা, যা সবসময় কার্যকর হয়।"
          },
          {
            "en": "Where does the reading lead? To this, in as-Sa'di's words: that Allah alone is the one worshipped, loved and praised, the possessor of majesty and honour; that desire and dread are fitting toward none but Him; and that sincere supplication is turned to no one else, not to any created thing that is itself in need of Allah in all its affairs. He ends with a warning that the 10:5 article carries in full: neglecting this reflection is carelessness with what Allah commanded, and it leaves the mind frozen.",
            "bn": "এই পাঠ কোথায় নিয়ে যায়? সা'দীর ভাষায় এখানে: একমাত্র আল্লাহই ইবাদতের যোগ্য, ভালোবাসার যোগ্য, প্রশংসার যোগ্য, মহিমা ও সম্মানের অধিকারী। আগ্রহ আর ভয় তাঁকে ছাড়া আর কারও দিকে যাওয়া সাজে না। খাঁটি দু'আ তিনি ছাড়া আর কারও দিকে ফেরানো যায় না, এমন কোনো সৃষ্টির দিকে তো নয়ই, যে নিজেই তার সব বিষয়ে আল্লাহর মুখাপেক্ষী। শেষে তিনি একটি সতর্কবাণী দেন, ১০:৫-এর প্রবন্ধে যা পুরোটা উদ্ধৃত আছে: এই চিন্তা অবহেলা করা আল্লাহর আদেশকে হালকা করে দেখা, আর তা মনকে জমিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order That Implies Reckoning",
          "bn": "যে শৃঙ্খলা হিসাবের ইঙ্গিত দেয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an finds two things proved by these signs: the oneness of Allah, and the certainty of the Hereafter. The first, it says, is not hard to see. He has the power to make things happen and makes them as no one else can. He creates without materials, without helpers and without a prototype, and He runs what He has made under a system that never breaks down and never has to be replaced.",
            "bn": "মাআরিফুল কুরআন এই নিদর্শনগুলো থেকে দুটি বিষয়ের প্রমাণ পায়: আল্লাহর একত্ব আর আখিরাতের অনিবার্যতা। প্রথমটি, তার ভাষায়, বুঝতে কঠিন নয়। ঘটানোর ক্ষমতা তাঁর আছে, আর তিনি এমনভাবে বানান যেভাবে আর কেউ পারে না। তিনি সৃষ্টি করেন উপকরণ ছাড়া, সাহায্যকারী ছাড়া, কোনো নমুনা ছাড়া। আর যা বানিয়েছেন তা চালান এমন এক ব্যবস্থায়, যা কখনো ভেঙে পড়ে না, বদলাতেও হয় না।"
          },
          {
            "en": "The second proof takes a few more steps, and Ma'arif lays them out. A Creator who made things of such proportion for the benefit of human beings, and set them on so stable a course, would not have made those human beings, the served ones of this universe, for nothing. If duties apply to them, those who keep them and those who do not must face an accounting. Yet in this world a criminal may live better than someone innocent and God-fearing. So there must be a Day for deeds, rewards and punishments: the Last Day and the Hereafter.",
            "bn": "দ্বিতীয় প্রমাণে আরও কয়েকটি ধাপ আছে, মাআরিফ সেগুলো সাজিয়ে দেখায়। যে স্রষ্টা মানুষের উপকারের জন্য এমন মাপজোখ করা জিনিস বানিয়েছেন, আর সেগুলোকে এমন স্থির নিয়মে চালিয়েছেন, তিনি মানুষকে বিনা উদ্দেশ্যে সৃষ্টি করেননি, অথচ এ বিশ্বজগতের সব সেবা তাদেরই জন্য। তাদের উপর দায়িত্ব থাকলে, যারা তা পালন করে আর যারা করে না, সবাইকে একদিন হিসাব দিতেই হবে। অথচ এ দুনিয়ায় একজন অপরাধী নির্দোষ, আল্লাহভীরু মানুষের চেয়েও ভালো থাকতে পারে। তাই হিসাব, পুরস্কার আর শাস্তির জন্য একটি দিন থাকতেই হবে: কিয়ামত আর আখিরাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Having Seen, Not Looking Away",
          "bn": "দেখার পর চোখ না ফেরানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi also relays, under the words it has been said and with Ibn 'Abbas's name attached, a report that the occasion of this verse was the people of Makka asking for a sign, and that they were sent back to reflecting on what Allah has made. He gives no chain for it, so it is noted here and nothing is built on it. None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and none is brought in from elsewhere.",
            "bn": "কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে, ইবন আব্বাস (রাঃ)-এর নাম যুক্ত করে, একটি বর্ণনাও উল্লেখ করেন: মক্কার লোকেরা একটি নিদর্শন চেয়েছিল, আর তাদেরকে ফিরিয়ে দেওয়া হয়েছিল আল্লাহর সৃষ্টি নিয়ে চিন্তা করার দিকে। এটাই নাকি আয়াত নাযিলের উপলক্ষ। তিনি এর কোনো সনদ দেন না। তাই এখানে কেবল উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলোর কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, আর বাইরে থেকেও কোনো হাদীস আনা হয়নি।"
          },
          {
            "en": "The verse itself asks very little equipment of its reader. Night will fall this evening and lift tomorrow, without asking leave and without arriving late. At-Tabari has already said that the proof in them is plain to any sound nature, so the open question is not whether the signs are clear. It is what happens next: whether what I see is allowed to shape what I want and what I dread, or whether my desire is allowed to argue it away.",
            "bn": "আয়াতটি পাঠকের কাছে খুব বেশি সরঞ্জাম চায় না। আজ সন্ধ্যায় রাত নামবে, কাল ভোরে উঠে যাবে, অনুমতি না চেয়ে, দেরি না করে। তাবারী আগেই বলেছেন, এগুলোর মধ্যে থাকা প্রমাণ যেকোনো সুস্থ স্বভাবের কাছে স্পষ্ট। তাই খোলা প্রশ্নটা এই নয় যে নিদর্শন স্পষ্ট কি না। প্রশ্ন হলো এরপর কী ঘটে। যা দেখি, তাকে কি আমার চাওয়া আর ভয়ের রূপ দিতে দিই, নাকি আমার প্রবৃত্তিকে সুযোগ দিই সেটাকে তর্ক করে উড়িয়ে দিতে?"
          },
          {
            "en": "The next verse, 10:7, names those who are heedless of Allah's signs, and the 10:8 article follows that thread. This verse ends, by contrast, on the people the signs reach. What separates them is not eyesight. Ibn Kathir's parallel in 12:105 describes signs that people pass by while turning away; the reader of 10:6 is asked to stop. Watching one dusk with that question in mind, asking who brought it and what He asks of me, is a small way to begin.",
            "bn": "পরের আয়াত ১০:৭ তাদের কথা বলে, যারা আল্লাহর নিদর্শন থেকে উদাসীন। সে ধারা ধরে এগিয়েছে ১০:৮-এর প্রবন্ধ। এ আয়াত, তার বিপরীতে, শেষ হয় সেই মানুষদের কথায়, নিদর্শন যাদের কাছে পৌঁছায়। তাদের পার্থক্য চোখের দৃষ্টিতে নয়। ইবন কাসীরের আনা ১২:১০৫ আয়াত এমন নিদর্শনের কথা বলে, যার পাশ দিয়ে মানুষ মুখ ফিরিয়ে চলে যায়। ১০:৬-এর পাঠককে বলা হচ্ছে থেমে দাঁড়াতে। এই প্রশ্ন মনে রেখে একটিমাত্র সন্ধ্যা দেখা, কে এটা আনল আর আমার কাছে তিনি কী চান, শুরু করার একটি ছোট্ট উপায়।"
          }
        ]
      }
    ]
  },
  "10:8": {
    "sections": [
      {
        "h": {
          "en": "Finishing What 10:7 Began",
          "bn": "১০:৭ যা শুরু করেছিল"
        },
        "p": [
          {
            "en": "Ula'ika ma'wahumu an-naru bima kanu yaksibun: those, their refuge is the Fire, because of what they used to earn. Six Arabic words, and none says who 'those' are; the answer lies one verse back. Verse 10:7 opens with inna, indeed, and lays out a description in four clauses: those who do not hope for meeting Us, who are content with the life of this world, who are at rest in it, and who are heedless of Our signs. Then it stops, without saying what becomes of them.",
            "bn": "উলা-ইকা মা'ওয়াহুমুন নারু বিমা কানূ ইয়াকসিবূন: ওরাই তারা, যাদের ঠিকানা আগুন, তাদের কৃতকর্মের কারণে। আরবিতে মাত্র ছয়টি শব্দ, অথচ 'ওরা' কারা, তার উল্লেখ এতে নেই। উত্তরটা আছে এক আয়াত পেছনে। ১০:৭ আয়াত শুরু হয় ইন্না দিয়ে, অর্থাৎ নিশ্চয়ই। তারপর চারটি অংশে একটি পরিচয় সাজানো হয়: যারা আমার সাক্ষাতের আশা রাখে না, দুনিয়ার জীবন নিয়ে সন্তুষ্ট, তাতেই নিশ্চিন্ত, আর আমার নিদর্শনগুলো থেকে উদাসীন। এরপর আয়াত থেমে যায়। তাদের কী হবে, সে কথা সেখানে বলা হয় না।"
          },
          {
            "en": "Verse 10:8 supplies the missing half. At-Tabari glosses ula'ika as these people whose description this is, and as-Sa'di uses almost the same words: those who have this description. Neither reads the verse apart from the one before it, and neither will this article. The pair follows a run of signs. Verses 10:3 to 10:6 have just set out the creation of the heavens and the earth, the sun's radiance, the moon's stations and the alternation of night and day. The people of 10:7 are the ones who walk past all of it.",
            "bn": "বাকি অর্ধেকটা আসে ১০:৮ আয়াতে। তাবারী উলা-ইকার ব্যাখ্যা দেন এভাবে: এই হলো সেই লোকেরা, যাদের পরিচয় এমন। সা'দীর ভাষাও প্রায় এক: যাদের বৈশিষ্ট্য এই। দুজনের কেউই আয়াতটিকে আগের আয়াত থেকে আলাদা করে পড়েন না, এই প্রবন্ধও পড়বে না। আয়াত দুটির আগে আছে নিদর্শনের একটি ধারা। ১০:৩ থেকে ১০:৬ আয়াতে এইমাত্র এসেছে আকাশ ও পৃথিবীর সৃষ্টি, সূর্যের দীপ্তি, চাঁদের মানযিল, আর রাত-দিনের পালাবদল। ১০:৭ আয়াতের মানুষেরা এর সবকিছুর পাশ দিয়ে হেঁটে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope, Fear, or Both",
          "bn": "আশা, ভয়, নাকি দুটোই"
        },
        "p": [
          {
            "en": "The first clause turns on one verb. La yarjuna liqa'ana is usually rendered 'do not hope for' the meeting with Us, but at-Tabari reads it as fear: those who do not fear meeting Us on the Day of Resurrection, and who therefore deny the reward and the punishment. He grounds this in Arab usage, where a man does not yarju another when he does not fear him, citing 71:13, ma lakum la tarjuna lillahi waqara, and a line by the poet Abu Dhu'ayb about a man stung by bees who does not fear their sting.",
            "bn": "প্রথম অংশটি একটি ক্রিয়ার উপর দাঁড়িয়ে। লা ইয়ারজূনা লিকা-আনা সাধারণত অনুবাদ হয় 'আমার সাক্ষাতের আশা রাখে না'। তাবারী কিন্তু এখানে ভয়ের অর্থ পড়েন: যারা কিয়ামতের দিন আমার সাক্ষাৎকে ভয় করে না, আর সে কারণে সওয়াব ও শাস্তিকে অস্বীকার করে। এর ভিত্তি তিনি দেখান আরবদের ব্যবহারে। কেউ কাউকে ভয় না করলে আরবরা বলে, অমুক অমুককে 'ইয়ারজূ' করে না। প্রমাণ হিসেবে তিনি আনেন ৭১:১৩ আয়াত, মা লাকুম লা তারজূনা লিল্লাহি ওয়াকারা। সঙ্গে আনেন কবি আবু যুআইবের একটি পঙক্তি, যেখানে মৌমাছির কামড় খেয়েও এক লোক সেই কামড়কে ভয় পায় না।"
          },
          {
            "en": "Al-Qurtubi gives both senses. Yarjuna can mean fear or hope, each backed by a line of poetry, so that raja' holds fear and hope together: they neither fear a punishment nor hope for a reward. He adds that meeting the reward and the punishment was called meeting Allah to magnify them, and records a further view that takes the meeting at face value, as seeing: they do not hope to see Us. Al-Baghawi keeps the double sense: they neither fear Our punishment nor hope for Our reward.",
            "bn": "কুরতুবী দুটো অর্থই দেন। ইয়ারজূনা মানে হতে পারে ভয় করা, আবার আশা করাও, আর দুটোর পক্ষেই তিনি কবিতার পঙক্তি আনেন। ফলে রাজা শব্দে ভয় আর আশা একসঙ্গে থাকে: তারা শাস্তির ভয়ও করে না, সওয়াবের আশাও রাখে না। তিনি আরও বলেন, সওয়াব আর শাস্তির মুখোমুখি হওয়াকে আল্লাহর সাক্ষাৎ বলা হয়েছে এ দুটোর গুরুত্ব বোঝাতে। আরেকটি মতও তিনি উল্লেখ করেন, যেখানে সাক্ষাৎ মানে সরাসরি দেখা: তারা আমাকে দেখার আশা রাখে না। বাগাভীও দুটো অর্থ একসঙ্গে রাখেন: তারা আমার শাস্তিকে ভয় করে না, আমার সওয়াবের আশাও রাখে না।"
          },
          {
            "en": "Al-Qurtubi then reports a real disagreement among scholars. Some hold that raja' carries the sense of fear only when it is negated, as in 71:13; others say it can carry that sense wherever the context points to it. He leaves the question there, and so does this article. As-Sa'di takes the plain sense of hope and gives it weight: the meeting with Allah is the greatest thing any hoper hopes for and the highest thing anyone longs for, and these people turned away from it, and perhaps denied it outright.",
            "bn": "এরপর কুরতুবী আলেমদের মধ্যে একটি সত্যিকারের মতভেদের কথা জানান। কারও মতে রাজা শব্দ ভয়ের অর্থ দেয় কেবল না-বাচক বাক্যে, যেমন ৭১:১৩ আয়াতে। অন্যদের মতে প্রসঙ্গ যেখানে এ অর্থের দিকে ইঙ্গিত করে, সেখানেই তা ভয় বোঝাতে পারে। কুরতুবী প্রশ্নটা সেখানেই রেখে দেন, এই প্রবন্ধও তাই করছে। সা'দী সরল অর্থে আশাটাকেই ধরেন এবং তাকে বড় করে দেখান। আল্লাহর সাক্ষাৎ হলো আশাবাদীদের সবচেয়ে বড় আশা, আকাঙ্ক্ষীদের সবচেয়ে উঁচু আকাঙ্ক্ষা। অথচ এরা তা থেকে মুখ ফিরিয়ে নিয়েছে, হয়তো সরাসরি অস্বীকারও করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Content, Then Settled In",
          "bn": "খুশি, তারপর থিতু"
        },
        "p": [
          {
            "en": "Radu bil-hayati d-dunya: they are content with the life of this world. At-Tabari, al-Qurtubi and as-Sa'di all add the same qualifier: content with it in exchange for the Hereafter, as its substitute. The fault is not enjoying the world but taking it as the whole bargain. Al-Qurtubi and al-Baghawi say they worked for it, and al-Baghawi that they chose it. Mujahid, in reports at-Tabari carries, likens the clause to 11:15: whoever desires the life of this world and its adornment, We repay them in full for their deeds therein.",
            "bn": "রাদূ বিল হায়াতিদ দুনইয়া: তারা দুনিয়ার জীবন নিয়ে সন্তুষ্ট। তাবারী, কুরতুবী আর সা'দী তিনজনই এখানে একই শর্ত জুড়ে দেন: আখিরাতের বদলে, আখিরাতের বিকল্প হিসেবে তারা এতে খুশি। তাহলে দোষটা দুনিয়া উপভোগ করায় নয়। দোষ হলো দুনিয়াকেই পুরো লেনদেন বলে মেনে নেওয়া। কুরতুবী ও বাগাভী বলেন, তারা এর জন্যই খেটেছে, আর বাগাভী যোগ করেন, তারা এটাকেই বেছে নিয়েছে। তাবারীর আনা বর্ণনায় মুজাহিদ অংশটিকে ১১:১৫ আয়াতের সঙ্গে মেলান: যে দুনিয়ার জীবন ও তার শোভা চায়, আমি দুনিয়াতেই তাদের কাজের পুরো প্রতিদান দিয়ে দিই।"
          },
          {
            "en": "Qatada, also in at-Tabari, draws the portrait in one breath: if you wish, you will see a man of this world; for it he rejoices, for it he grieves, for it he is angry and for it he is pleased. Ibn Kathir relays a sworn remark from al-Hasan about how they came to be content, which his English abridgement renders: they adorned it and praised it until they were well pleased with it. In that rendering, the contentment was something they worked themselves into.",
            "bn": "তাবারীতেই কাতাদার একটি বর্ণনা আছে, যেখানে এক নিঃশ্বাসে পুরো ছবিটা আঁকা: চাইলেই তুমি দুনিয়াদার মানুষ দেখতে পাবে। দুনিয়ার জন্যই সে খুশি হয়, দুনিয়ার জন্যই দুঃখ পায়। দুনিয়ার জন্যই রাগ করে, দুনিয়ার জন্যই সন্তুষ্ট হয়। ইবন কাসীর হাসান থেকে কসম খেয়ে বলা একটি কথা আনেন, তারা কীভাবে সন্তুষ্ট হলো সে বিষয়ে। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটির অনুবাদ: তারা দুনিয়াকে সাজিয়েছে, তার প্রশংসা করেছে, শেষে তাতেই পুরোপুরি খুশি হয়ে গেছে। এই অনুবাদ অনুযায়ী সন্তুষ্টিটা এমনি আসেনি, তারা নিজেরাই খেটেখুটে সেখানে পৌঁছেছে।"
          },
          {
            "en": "Wa-tma'annu biha: and they are at rest in it. At-Tabari says they are at ease in it and settled. Al-Qurtubi says they rejoiced in it and settled into it. As-Sa'di draws the sharpest picture. They leaned on it and made it the limit of their aim, seizing its pleasures by whatever road they came, as if they had been created to stay in it, and as if it were not a house of passage, where travellers take provision for the lasting home towards which the first and the last are all journeying.",
            "bn": "ওয়াতমাআন্নূ বিহা: আর তারা তাতেই নিশ্চিন্ত। তাবারী বলেন, তারা এতে স্বস্তিতে আছে, থিতু হয়ে বসেছে। কুরতুবীর ভাষায়, তারা এ নিয়ে আনন্দে মেতেছে, এর মধ্যেই স্থির হয়েছে। সবচেয়ে স্পষ্ট ছবি আঁকেন সা'দী। তারা দুনিয়ার উপর ভর দিয়েছে, একেই বানিয়েছে চাওয়া-পাওয়ার শেষ সীমা। যে পথেই এর ভোগ হাতে আসুক, তারা তা লুফে নিয়েছে। যেন এখানে থেকে যাওয়ার জন্যই তাদের সৃষ্টি। যেন এটা পার হয়ে যাওয়ার ঘর নয়, যেখান থেকে মুসাফিররা স্থায়ী ঘরের পাথেয় সংগ্রহ করে। অথচ আগের ও পরের সবাই সেই স্থায়ী ঘরের দিকেই যাত্রা করছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heedless of Which Signs",
          "bn": "কোন নিদর্শন থেকে উদাসীন"
        },
        "p": [
          {
            "en": "The fourth clause is wal-ladhina hum 'an ayatina ghafilun: and those who are heedless of Our signs. At-Tabari defines the signs as Allah's proofs of His oneness and His arguments to His servants for worshipping Him sincerely, and the heedlessness as turning away and being distracted. They do not consider the signs the way someone would who wishes himself well, which would have shown them the truth the signs point to and the falsehood of what they persist in. Al-Qurtubi says simply: they take no lesson and do not reflect.",
            "bn": "চতুর্থ অংশ হলো ওয়াল্লাযীনা হুম আন আয়াতিনা গাফিলূন: আর যারা আমার নিদর্শনগুলো থেকে উদাসীন। তাবারীর মতে নিদর্শন মানে আল্লাহর একত্বের প্রমাণ, আর খাঁটিভাবে তাঁর ইবাদত করার পক্ষে বান্দাদের সামনে রাখা তাঁর যুক্তি। আর উদাসীনতা মানে মুখ ফিরিয়ে নেওয়া, অন্য কিছুতে মজে থাকা। নিজের ভালো চায় এমন মানুষ যেভাবে ভেবে দেখে, তারা নিদর্শনগুলো সেভাবে ভেবে দেখে না। দেখলে নিদর্শন যে সত্যের দিকে ইশারা করে তা তারা জানত, যে ভুলের উপর তারা অটল তার অসারতাও বুঝত। কুরতুবীর কথা সংক্ষিপ্ত: তারা শিক্ষা নেয় না, চিন্তাও করে না।"
          },
          {
            "en": "Others widen the word signs. Ibn Kathir names the signs in creation, on which these people do not reflect, and the signs of revealed law, which they do not obey. Al-Muyassar uses the same pair. As-Sa'di names the verses of the Qur'an, the signs on the horizons and the signs within the self, and adds that turning away from a proof carries with it turning away from what the proof points to. Al-Baghawi reports Ibn Abbas (RA) as saying that 'Our signs' here means Muhammad ﷺ and the Qur'an.",
            "bn": "অন্যরা নিদর্শন শব্দটিকে আরও বিস্তৃত করেন। ইবন কাসীর উল্লেখ করেন সৃষ্টিজগতের নিদর্শন, যা নিয়ে এরা চিন্তা করে না, আর শরীয়তের নিদর্শন, যা এরা মানে না। মুয়াসসারও এ দুটোর কথাই বলে। সা'দী উল্লেখ করেন কুরআনের আয়াত, দিগন্তের নিদর্শন, আর মানুষের নিজের ভেতরের নিদর্শন। সঙ্গে তিনি বলেন, প্রমাণ থেকে মুখ ফেরালে প্রমাণ যার দিকে ইশারা করে, তা থেকেও মুখ ফেরানো হয়ে যায়। বাগাভী ইবন আব্বাস (রাঃ)-এর উক্তি আনেন: এখানে 'আমার নিদর্শন' মানে মুহাম্মাদ ﷺ ও কুরআন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dwelling They Never Leave",
          "bn": "যে ঘর আর ছাড়া যায় না"
        },
        "p": [
          {
            "en": "Ma'wa, rendered refuge, is explained by every commentator here with words of settling. At-Tabari calls it their destination: the Fire of Jahannam in the Hereafter. Al-Qurtubi calls it their lodging and their place of staying. Al-Muyassar calls it their settled place. As-Sa'di calls it their settled place and their dwelling, which they do not leave, and Ibn Kathir places it on the Day of their Return. In every gloss it names where a person finally comes to rest.",
            "bn": "মা'ওয়া শব্দের অনুবাদ ঠিকানা বা আশ্রয়। এখানকার প্রত্যেক তাফসীরকার শব্দটি বোঝান থিতু হওয়ার শব্দ দিয়ে। তাবারীর কাছে এটা তাদের গন্তব্য, আখিরাতে জাহান্নামের আগুন। কুরতুবী বলেন, তাদের অবস্থানস্থল, থাকার জায়গা। মুয়াসসার বলে, তাদের স্থায়ী জায়গা। সা'দী বলেন, তাদের স্থায়ী জায়গা ও বাসস্থান, যেখান থেকে তারা আর সরবে না। আর ইবন কাসীর এর সময় বলে দেন, তাদের ফিরে যাওয়ার দিন। প্রতিটি ব্যাখ্যায় এটি সেই জায়গা, যেখানে মানুষ শেষ পর্যন্ত গিয়ে থামে।"
          },
          {
            "en": "Read beside 10:7, the glosses are pointed. At-Tabari described these people as at ease in the world and settled in it; as-Sa'di said they lived as though created to stay, in a house that was only a passage. Verse 10:8 answers with a ma'wa that as-Sa'di calls a dwelling they will not leave. They expected to stay, and stay they will, only not where they expected. That contrast is this article's own reading; no commentator here states it in these words.",
            "bn": "১০:৭ আয়াতের পাশে রেখে পড়লে ব্যাখ্যাগুলো আরও ধারালো হয়ে ওঠে। তাবারী এদের বর্ণনা দিয়েছিলেন দুনিয়ায় স্বস্তিতে থিতু হয়ে বসা মানুষ হিসেবে। সা'দী বলেছিলেন, তারা এমনভাবে বেঁচেছে যেন এখানে থেকে যাওয়ার জন্যই তাদের সৃষ্টি, অথচ ঘরটা ছিল কেবল পার হওয়ার। এর জবাবে ১০:৮ আয়াত দেয় এমন এক মা'ওয়া, যাকে সা'দী বলেন এমন বাসস্থান যা তারা আর ছাড়বে না। তারা থেকে যেতে চেয়েছিল। থেকে তারা যাবেই, তবে যেখানে ভেবেছিল সেখানে নয়। এই বৈপরীত্য এই প্রবন্ধের নিজের পাঠ। এখানকার কোনো তাফসীরকার কথাটা এভাবে বলেননি।"
          },
          {
            "en": "The same phrase, ma'wahumu an-nar, closes clauses in 3:151 and 24:57. In the second person, ma'wakumu an-nar, it is spoken to people in 45:34: today We forget you as you forgot the meeting of this Day of yours, and your refuge is the Fire. That verse joins the same two ideas as 10:7 and 10:8, a meeting put out of mind and a refuge in the Fire. Surah an-Nazi'at uses al-ma'wa for both ends: the Blaze is the refuge in 79:39, and the Garden is the refuge in 79:41.",
            "bn": "মা'ওয়াহুমুন নার, এই একই বাক্যাংশ ৩:১৫১ আর ২৪:৫৭ আয়াতেও এসেছে। আবার সরাসরি সম্বোধনে, মা'ওয়াকুমুন নার রূপে, তা বলা হয়েছে ৪৫:৩৪ আয়াতে: আজ আমি তোমাদের ভুলে যাব, যেমন তোমরা এই দিনের সাক্ষাৎ ভুলে গিয়েছিলে, আর তোমাদের ঠিকানা আগুন। ১০:৭ ও ১০:৮ আয়াতের দুটো কথাই সেখানে একসঙ্গে আছে: মন থেকে সরিয়ে রাখা সাক্ষাৎ, আর আগুনে ঠিকানা। সূরা নাযিআত আল-মা'ওয়া শব্দটি দুই পরিণতির জন্যই ব্যবহার করে। ৭৯:৩৯ আয়াতে জাহীম হলো ঠিকানা, আর ৭৯:৪১ আয়াতে জান্নাত হলো ঠিকানা।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Earning Held",
          "bn": "উপার্জনের ঝুলিতে কী ছিল"
        },
        "p": [
          {
            "en": "Bima kanu yaksibun: because of what they used to earn. The commentators differ over what they place inside that earning. Al-Qurtubi and al-Baghawi name it as disbelief and denial. At-Tabari names the sins, crimes and evil deeds they committed in this world, and al-Muyassar names sins and errors. Ibn Kathir combines them: the sins, errors and crimes they earned in their worldly life, together with their disbelief in Allah, His Messenger and the Last Day. As-Sa'di lists disbelief, associating partners with Allah, and kinds of disobedience.",
            "bn": "বিমা কানূ ইয়াকসিবূন: তারা যা উপার্জন করত, তার কারণে। এই উপার্জনের ভেতরে কী আছে, তা নিয়ে তাফসীরকারদের মধ্যে পার্থক্য আছে। কুরতুবী আর বাগাভীর মতে তা কুফর আর মিথ্যা প্রতিপন্ন করা। তাবারীর মতে দুনিয়ায় করা গুনাহ, অপরাধ আর মন্দ কাজ। মুয়াসসার বলে গুনাহ আর ভুলত্রুটি। ইবন কাসীর সবগুলোকে একসঙ্গে আনেন: দুনিয়ার জীবনে তারা যে গুনাহ, ভুল আর অপরাধ কামিয়েছে, তার সঙ্গে আল্লাহ, তাঁর রসূল ও আখিরাতের প্রতি তাদের কুফর। সা'দীর তালিকায় আছে কুফর, শিরক আর নানা রকম নাফরমানি।"
          },
          {
            "en": "Two things follow from the wording itself. The cause is stated with bi, because of, so the refuge is given as recompense; Ibn Kathir and al-Muyassar both use the word jaza', recompense. Ma'arif al-Qur'an says the same in plain terms: this punishment is nothing but the outcome of their own deeds. And the verb is kanu yaksibun, what they used to earn, a past habit rather than a single slip. The four marks of 10:7 describe a way of living, and the earning grew out of it day by day.",
            "bn": "শব্দগুলো থেকেই দুটি কথা বেরিয়ে আসে। কারণটা বলা হয়েছে বি দিয়ে, অর্থাৎ এর কারণে। তাই ঠিকানাটা আসে প্রতিদান হিসেবে। ইবন কাসীর আর মুয়াসসার দুটোতেই জাযা শব্দটি আছে, যার অর্থ প্রতিফল। মাআরিফুল কুরআনও সোজা কথায় একই কথা বলে: এই শাস্তি তাদের নিজেদের কাজেরই ফল, এর বেশি কিছু নয়। দ্বিতীয় কথা, ক্রিয়াটি কানূ ইয়াকসিবূন, অর্থাৎ যা তারা উপার্জন করে চলত। এটা অতীতের অভ্যাস, একবারের পদস্খলন নয়। ১০:৭ আয়াতের চারটি চিহ্ন একটি জীবনধারার ছবি, আর উপার্জনটা দিনে দিনে সেখান থেকেই জমেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Rest",
          "bn": "দুই রকম স্বস্তি"
        },
        "p": [
          {
            "en": "Verse 10:9 opens with the same inna and turns the picture over: those who believed and did righteous deeds, their Lord guides them by their faith, with rivers flowing beneath them in the Gardens of Bliss. The causes sit side by side in the same grammar. In 10:8 the Fire comes bima kanu yaksibun, because of what they earned; in 10:9 the guidance comes bi-imanihim, by their faith. Ma'arif al-Qur'an reads the passage this way, as people splitting into two groups in front of the same open signs.",
            "bn": "১০:৯ আয়াতও শুরু হয় সেই ইন্না দিয়ে, কিন্তু ছবিটা উল্টে দেয়: যারা ঈমান এনেছে ও সৎকাজ করেছে, তাদের রব তাদের ঈমানের কারণে তাদের পথ দেখান। নিয়ামতে ভরা জান্নাতে তাদের নিচ দিয়ে নহর বয়ে যায়। দুই আয়াতে কারণ বলার ধরনটা একই। ১০:৮ আয়াতে আগুন আসে বিমা কানূ ইয়াকসিবূন, তাদের উপার্জনের কারণে। ১০:৯ আয়াতে হিদায়াত আসে বি-ঈমানিহিম, তাদের ঈমানের কারণে। মাআরিফুল কুরআনও অংশটিকে এভাবেই পড়ে: একই খোলা নিদর্শনের সামনে দাঁড়িয়ে মানুষ দুই দলে ভাগ হয়ে যায়।"
          },
          {
            "en": "The verb of 10:7 has a counterpart elsewhere. These people itma'annu, were at rest, in the life of this world. In 13:28 the believers are those whose hearts find rest, tatma'innu, in the remembrance of Allah, and the verse adds that it is by the remembrance of Allah that hearts find rest. The Qur'an does not fault the need for rest; it asks where the heart has put its weight. Verse 10:10 then shows the other group at rest, glorifying and praising Allah in the Garden.",
            "bn": "১০:৭ আয়াতের ক্রিয়াটির একটি জোড়া কুরআনের অন্য জায়গায় আছে। এরা দুনিয়ার জীবনে ইতমাআন্নূ করেছে, অর্থাৎ নিশ্চিন্ত হয়েছে। আর ১৩:২৮ আয়াতে মুমিন তারা, যাদের অন্তর আল্লাহর জিকিরে তাতমাইন্নু করে, অর্থাৎ প্রশান্তি পায়। সেই আয়াতই যোগ করে, জেনে রাখো, আল্লাহর জিকিরেই অন্তর প্রশান্তি পায়। স্বস্তির প্রয়োজনকে কুরআন দোষ দেয় না। সে জানতে চায়, অন্তর তার ভার কোথায় রেখেছে। এরপর ১০:১০ আয়াত দেখায় অন্য দলের স্বস্তি: জান্নাতে তারা আল্লাহর পবিত্রতা ঘোষণা করে, তাঁর প্রশংসা করে।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a sound hadith to it. A general narration, not tied to the verse, speaks to its theme. In Sahih al-Bukhari (6416), Abdullah ibn Umar (RA) said that the Messenger of Allah ﷺ took hold of his shoulder and said: 'Be in this world as if you were a stranger or a traveler.' Ibn Umar used to add his own advice: take from your health for your sickness, and from your life for your death.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবে আয়াতের সঙ্গে সরাসরি যুক্ত নয়, এমন একটি সাধারণ বর্ণনা এর বিষয়ের সঙ্গে মেলে। সহীহ বুখারীতে (৬৪১৬) আবদুল্লাহ ইবন উমার (রাঃ) বলেন, আল্লাহর রসূল ﷺ তাঁর কাঁধ ধরে বললেন: 'দুনিয়াতে এমনভাবে থাকো, যেন তুমি এক অচেনা মানুষ, কিংবা পথ পাড়ি দেওয়া এক পথিক।' ইবন উমার (রাঃ) নিজের পক্ষ থেকে উপদেশ যোগ করতেন: সুস্থতা থেকে অসুস্থতার জন্য, আর জীবন থেকে মৃত্যুর জন্য সঞ্চয় করে নাও।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Not a Sentence",
          "bn": "রায় নয়, নিজের আয়না"
        },
        "p": [
          {
            "en": "Ibn Zayd, in a report at-Tabari carries, says of 10:7: these are the people of disbelief, and then recites 10:8. The verse describes what its text describes: those who deny the meeting with Allah and live for this world alone. This article declares no person destined for the Fire, and the verse licenses no one to pass that sentence on any living person or community. The verdict belongs to Allah, who alone knows the full truth of every heart and every ending. Using it to sort neighbours into groups misses its purpose.",
            "bn": "তাবারীর আনা এক বর্ণনায় ইবন যায়দ ১০:৭ আয়াত সম্পর্কে বলেন: এরা কুফরের লোক। তারপর তিনি ১০:৮ আয়াত পড়েন। আয়াতটির পাঠ যা বর্ণনা করে, আয়াত কেবল তা-ই বর্ণনা করে: যারা আল্লাহর সাক্ষাৎ অস্বীকার করে আর শুধু দুনিয়ার জন্যই বাঁচে। এই প্রবন্ধ কোনো মানুষকে জাহান্নামী ঘোষণা করে না। আর জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের উপর এমন রায় দেওয়ার অনুমতিও এ আয়াত কাউকে দেয় না। রায় আল্লাহর হাতে। প্রতিটি অন্তর আর প্রতিটি পরিণতির পুরো সত্য কেবল তিনিই জানেন। প্রতিবেশীদের ভাগ করে চিহ্নিত করতে আয়াতটি ব্যবহার করলে তার আসল উদ্দেশ্যই হারিয়ে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an turns the verse inward. It says, with regret, that the marks the Qur'an gives here for deniers are not far from the present condition of Muslims: lives with no visible concern beyond this world, while we sit comfortably sure of our faith. This article does not take that to mean such Muslims share the verdict of 10:8. It takes the marks of 10:7 as a mirror, since they can take root in any heart. So ask: do I look forward to meeting Allah? Where has my heart come to rest? Which of His signs did I pass today?",
            "bn": "মাআরিফুল কুরআন আয়াতটিকে ভেতরের দিকে ঘুরিয়ে দেয়। আক্ষেপ নিয়ে সেখানে বলা হয়, অস্বীকারকারীদের যে চিহ্ন কুরআন এখানে দিয়েছে, মুসলমানদের বর্তমান অবস্থা তা থেকে খুব দূরে নয়। জীবনযাপন দেখে মনে হয় চোখের সামনের দুনিয়া ছাড়া আর কোনো চিন্তা নেই, অথচ নিজের ঈমান নিয়ে আমরা দিব্যি নিশ্চিন্তে বসে আছি। এর মানে এই প্রবন্ধ এটা ধরে না যে এমন মুসলমানরা ১০:৮ আয়াতের রায়ের ভাগীদার। বরং ১০:৭ আয়াতের চিহ্নগুলোকে সে আয়না হিসেবে নেয়, কারণ যেকোনো অন্তরেই এগুলো শিকড় গাড়তে পারে। তাই নিজেকে জিজ্ঞেস করুন: আমি কি আল্লাহর সাক্ষাতের অপেক্ষায় থাকি? আমার অন্তর কোথায় থিতু হয়েছে? আজ তাঁর কোন নিদর্শনের পাশ দিয়ে আমি চলে গেছি?"
          }
        ]
      }
    ]
  },
  "10:11": {
    "sections": [
      {
        "h": {
          "en": "Between Praise and Forgetting",
          "bn": "প্রশংসা আর ভুলে যাওয়ার মাঝখানে"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and this stretch of it is about calling on Allah. 10:10 has just shown the people of the Garden at their call: glorification, peace for a greeting, and praise to the Lord of the worlds last. Our verse turns to a caller who asks for harm and wants it as fast as he expects good. Then 10:12 adds the man who calls while affliction touches him and walks on as if he never called once it lifts.",
            "bn": "সূরা ইউনুস মাক্কী সূরা, আর তার এই অংশটা আল্লাহকে ডাকা নিয়ে। ১০:১০ আয়াতে জান্নাতবাসীদের ডাক সদ্য দেখানো হয়েছে। সেখানে আল্লাহর পবিত্রতার ঘোষণা, অভিবাদন হিসেবে সালাম, আর সবশেষে জগৎসমূহের প্রতিপালকের প্রশংসা। আমাদের আয়াত আনে অন্য রকম এক ডাকনেওয়ালাকে, যে ক্ষতি চায় আর চায় ভালো জিনিসের মতোই তাড়াতাড়ি সেটাও হাতে আসুক। এরপর ১০:১২ আয়াত আনে সেই মানুষকে, কষ্ট লাগলে যে আল্লাহকে ডাকতেই থাকে, আর কষ্ট সরে গেলে এমনভাবে চলে যায় যেন কখনো ডাকেইনি।"
          },
          {
            "en": "Was there an occasion? Al-Baghawi reports that it is said the verse came down about an-Nadr ibn al-Harith, when he said what 8:32 records: O Allah, if this should be the truth from You, rain down upon us stones from the sky. Al-Qurtubi passes the same on as something said, that the verse means the people of Makkah, and closes with and Allah knows best. Neither gives it a chain, so the placement, not the occasion, carries the weight.",
            "bn": "নাজিল হওয়ার কোনো উপলক্ষ আছে কি? বাগাভী বলছেন, বলা হয়ে থাকে যে আয়াতটি নেমেছে নাযর ইবনুল হারিসকে নিয়ে, যখন সে ৮:৩২ আয়াতে ধরা কথাটা বলেছিল, হে আল্লাহ, এটা যদি আপনার কাছ থেকে আসা সত্য হয়, তবে আমাদের উপর আসমান থেকে পাথর বর্ষণ করুন। কুরতুবীও কথাটা এভাবেই আনেন, বলা হয়ে থাকে যে আয়াতের লক্ষ্য মক্কার লোকেরা, আর শেষে যোগ করেন, আল্লাহই ভালো জানেন। কেউই সনদ দেন না। তাই এখানে উপলক্ষের চেয়ে আয়াতের অবস্থানটাই ভরসার জিনিস।"
          },
          {
            "en": "The surah's own frame supports reading it by position. 10:7 has already named a group who do not expect the meeting with Us, satisfied with the life of this world and secure in it. Our verse picks up that exact description at its close and says what is done with them. So this is not an aside about bad temper. It is the second half of a portrait the surah had already begun.",
            "bn": "অবস্থান ধরে পড়ার পক্ষে সূরার নিজের গড়নটাই কথা বলে। ১০:৭ আয়াতে এমন এক দলের কথা আগেই এসেছে, যারা আমার সাক্ষাতের আশা রাখে না, দুনিয়ার জীবন নিয়েই সন্তুষ্ট আর তাতেই নিশ্চিন্ত। আমাদের আয়াত শেষে গিয়ে হুবহু সেই পরিচয়টাই তুলে নেয়, আর বলে তাদের নিয়ে কী করা হয়। তাহলে এটি নিছক বদমেজাজ নিয়ে ফেলে রাখা কোনো প্রসঙ্গান্তর নয়। সূরা আগেই যে ছবিটা আঁকতে শুরু করেছিল, এটি তার বাকি অর্ধেক।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words for Hurry",
          "bn": "তাড়াহুড়োর দুটো শব্দ"
        },
        "p": [
          {
            "en": "The condition clause runs to seven Arabic words: wa law yu'ajjilu Allahu li-n-nasi ash-sharra isti'jalahum bi-l-khayr. Two forms of the root 'a-j-l stand inside it. Yu'ajjilu is the second form, to make a thing come early, and Allah is its subject. Isti'jalahum is the tenth form's verbal noun with their pronoun attached, their own demanding that it come early. Al-Qurtubi keeps the scholars' summary in one line: the hastening is from Allah, the hurrying from the servant.",
            "bn": "শর্তের অংশটা সাতটি আরবি শব্দ: ওয়া লাও ইউআজ্জিলুল্লাহু লিন্নাসিশ শাররা ইস্তিজালাহুম বিল খাইর। এক মূল থেকে আসা দুটি রূপ এর ভেতরে পাশাপাশি বসে আছে, মূলটা আইন-জীম-লাম। ইউআজ্জিলু দ্বিতীয় বাবের ক্রিয়া, অর্থ কোনো কিছু আগেই আনিয়ে দেওয়া, আর এর কর্তা আল্লাহ নিজে। ইস্তিজালাহুম দশম বাবের মাসদার, সঙ্গে তাদের সর্বনাম লাগানো, অর্থ তাদের নিজেদের তাড়া দেওয়া যেন জিনিসটা আগেই আসে। কুরতুবী আলিমদের কথাটা একটি লাইনে ধরে রেখেছেন। তাড়াতাড়ি করাটা আল্লাহর দিক থেকে, তাড়া দেওয়াটা বান্দার দিক থেকে।"
          },
          {
            "en": "At-Tabari explains why isti'jalahum sits in the accusative: the verb yu'ajjilu falls upon it, as in qumtu al-yawma qiyamaka, I stood as you stand. He adds a test: it cannot be the verbal noun of yu'ajjilu, since then the kaf of comparison could not have entered it, a point he refers to al-Farra'. Al-Qurtubi leaves it open. Abu Ali held both hastenings to be Allah's with a word elided, which he ascribes to al-Khalil and Sibawayh; al-Akhfash and al-Farra' read ka-isti'jalihim with the kaf dropped.",
            "bn": "ইস্তিজালাহুম কেন নাসবের অবস্থায় বসেছে, তাবারী তা বুঝিয়ে দেন। ইউআজ্জিলু ক্রিয়াটাই তার উপর গিয়ে পড়েছে, যেমন কুমতুল ইয়াওমা কিয়ামাকা, মানে আমি দাঁড়িয়েছি তোমার দাঁড়ানোর মতো। তিনি একটা যাচাইও দেন। এটি ইউআজ্জিলুর মাসদার হতে পারে না, কারণ তা হলে তুলনার কাফ এর ভেতরে ঢুকতে পারত না, আর এই কথার জন্য তিনি ফাররার দিকে ইশারা করেন। কুরতুবী প্রশ্নটা খোলা রাখেন। আবু আলীর মত, দুটো তাড়াই আল্লাহর দিক থেকে আর মাঝে একটি শব্দ উহ্য, আর এটিকে তিনি খলীল ও সীবাওয়াইহির অবস্থান বলেন। আখফাশ ও ফাররা পড়েন কা-ইস্তিজালিহিম, কাফ ফেলে দিয়ে।"
          },
          {
            "en": "The answer clause is three words: la-qudiya ilayhim ajaluhum. At-Tabari glosses the verb as finished off and cast to them, propping the usage on a line of Abu Dhu'ayb about two coats of mail that Dawud finished. Then, plainly: they would have perished, and death, which is the term, would have been brought forward. He renders transgression as defiance and insolence, and wandering blindly as going back and forth, which as-Sa'di and al-Qurtubi both sharpen to being bewildered.",
            "bn": "জবাবের অংশটা তিনটি শব্দ: লাকুদিয়া ইলাইহিম আজালুহুম। তাবারী ক্রিয়াটির অর্থ করেন, তাদের মেয়াদ চুকিয়ে তাদের দিকে ছুঁড়ে দেওয়া হত। ব্যবহারটা দেখাতে তিনি আবু যুআইবের পঙক্তি আনেন, যেখানে দাউদ দুটি বর্ম বানিয়ে শেষ করেছেন। তারপর সোজা কথায়, তারা ধ্বংস হয়ে যেত, আর মৃত্যু, যেটাই মেয়াদ, তাদের জন্য আগিয়ে আনা হত। তুগইয়ানের অর্থ তিনি দেন গোঁয়ার্তুমি আর ঔদ্ধত্য, আর ইয়ামহুনের অর্থ এদিক-ওদিক ঘোরা, যেটাকে সা'দী আর কুরতুবী দুজনেই আরও ধারালো করে বলেন, দিশেহারা হওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Hastened Evil Is",
          "bn": "তাড়াতাড়ি আনা অকল্যাণ বলতে কী"
        },
        "p": [
          {
            "en": "At-Tabari opens by supplying a word the verse leaves out. If Allah were to hasten the answering of their supplication for evil, meaning whatever harms a person or his property, as He hastens the good when they call for it, they would perish. Mujahid, cited there through four chains, makes it domestic: a man's word when angry at his child or his property, O Allah, do not bless him and curse him. Qatada puts it broadly: a supplication against himself and his wealth with what he would hate answered.",
            "bn": "তাবারী শুরু করেন আয়াতের একটি উহ্য শব্দ যোগ করে। আল্লাহ যদি মানুষের অকল্যাণের দু'আ কবুল করায় তাড়াতাড়ি করতেন, অর্থাৎ যা তার নিজের বা তার সম্পদের ক্ষতি ডেকে আনে, ঠিক যেমন কল্যাণের ডাকে তিনি তাড়াতাড়ি সাড়া দেন, তাহলে তারা ধ্বংস হয়ে যেত। সেখানে চারটি সনদে তিনি মুজাহিদের কথা আনেন, আর ব্যাপারটা একেবারে ঘরের ভেতরের। সন্তানের বা সম্পদের উপর রাগ হলে মানুষ বলে ফেলে, হে আল্লাহ, এতে বরকত দেবেন না, একে লানত করুন। কাতাদা কথাটা চওড়া করে বলেন, মানুষ নিজের আর নিজের মালের বিরুদ্ধে এমন দু'আ করে, যা কবুল হলে তার নিজেরই অপছন্দ।"
          },
          {
            "en": "Al-Baghawi adds Ibn Abbas: it is what a man says in anger to his household and his child, may Allah curse you and not bless you. As-Sa'di does not limit the verse to supplication. He reads it of sin and consequence. If Allah hastened the evil when they brought about its causes, as He hastens the good when they bring about theirs, the punishment would have wiped them out. His summary is a pair of near-identical verbs: He grants them respite and does not neglect them.",
            "bn": "বাগাভী যোগ করেন ইবনু আব্বাসকে। রাগের মুহূর্তে মানুষ নিজের পরিবার আর সন্তানকে যা বলে ফেলে, আল্লাহ তোমাদের লানত করুন, তোমাদের বরকত না দিন। সা'দী আয়াতটিকে দু'আর মধ্যে আটকে রাখেন না। তিনি পড়েন গুনাহ আর তার পরিণাম হিসেবে। মানুষ যখন অকল্যাণের কারণগুলো নিজেই জোগাড় করে, তখন আল্লাহ যদি তাড়াতাড়ি সেই অকল্যাণ এনে দিতেন, যেমন কল্যাণের কারণ জোগাড় করলে তিনি কল্যাণ তাড়াতাড়ি দেন, তাহলে শাস্তিই তাদের মুছে দিত। সা'দীর সারকথা প্রায় একই রকম দুটি ক্রিয়ায় বাঁধা, তিনি অবকাশ দেন কিন্তু অবহেলা করেন না।"
          },
          {
            "en": "Al-Qurtubi lays the readings side by side instead of choosing. One is that if He hastened the punishment as they hasten the reward they would simply die, since in this world they were created weak, and will not be on the Day of Resurrection, created to last. Another, which he gives to Ibn Ishaq, restricts it to the disbeliever, whose term would be closed early so he reached the punishment of the hereafter sooner. Muqatil names an-Nadr. So the supplication reading and the punishment reading are a real disagreement.",
            "bn": "কুরতুবী কোনো একটা মত বেছে না নিয়ে সবগুলো পাশাপাশি সাজান। একটি মত এই, তিনি যদি শাস্তি ততটাই তাড়াতাড়ি আনতেন যতটা তাড়াতাড়ি তারা পুরস্কার চায়, তবে তারা মরেই যেত। দুনিয়ায় তারা দুর্বল করেই সৃষ্টি, কিয়ামতের দিন তারা দুর্বল থাকবে না, সেদিন তাদের গড়া হবে টিকে থাকার জন্য। আরেক মত তিনি দেন ইবনু ইসহাকের নামে, যা আয়াতটিকে কাফিরের মধ্যে সীমিত করে। তার মেয়াদ আগেই চুকিয়ে দেওয়া হত, যাতে সে আখিরাতের শাস্তিতে তাড়াতাড়ি পৌঁছে যায়। নাযরের নামটা আনেন মুকাতিল। তাহলে আয়াতটিকে দু'আর অর্থে নেওয়া আর শাস্তির অর্থে নেওয়া, এ দুইয়ের মধ্যে সত্যিকারের মতভেদ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reading From Ash-Sham",
          "bn": "শামের ক্বিরাআত"
        },
        "p": [
          {
            "en": "At-Tabari reports the split in the answer clause. The reciters of the Hijaz and Iraq read la-qudiya, passive, with a damma on the qaf and the term in the nominative, naming no agent: their term would have been finished for them. The people of ash-Sham read la-qada, active, with the term in the accusative: He would have decreed their term to them. At-Tabari's verdict is relaxed: the two agree in meaning, either is correct, and he recites the passive only because most reciters do.",
            "bn": "জবাবের অংশটা নিয়ে তাবারী মতভেদটা তুলে ধরেন। হিজাজ আর ইরাকের ক্বারীরা পড়েন লাকুদিয়া, কর্মবাচ্যে, কাফের উপর পেশ আর আজাল রফয়ে। এতে কর্তার নাম আসে না, শুধু বলা হয়, তাদের মেয়াদ তাদের জন্য চুকিয়ে দেওয়া হত। শামের লোকেরা পড়েন লাকাদা, কর্তৃবাচ্যে, আর আজাল আসে নাসবে, অর্থ তিনি তাদের মেয়াদ তাদের দিকে চুকিয়ে দিতেন। তাবারীর রায়টা নরম। দুই ক্বিরাআতের অর্থ একই, যে যেটাই পড়ুক সে ঠিক আছে, আর তিনি নিজে কর্মবাচ্যেই পড়েন শুধু এই কারণে যে অধিকাংশ ক্বারী সেটার উপরেই আছেন।"
          },
          {
            "en": "Al-Qurtubi names Ibn Amir for la-qada and calls it a fine reading, because it joins the opening clause, where Allah is already the subject of the hastening. Al-Baghawi names Ibn Amir and Ya'qub for it and spells out each yield. Passive, their destruction would have been completed and they would all have died. Active, He would have destroyed the one prayed against and put him to death. So one reading veils the agent and spreads the ruin; the other names Allah and narrows it to the person the curse targeted.",
            "bn": "লাকাদা পড়াটার জন্য কুরতুবী নাম করেন ইবনু আমিরের, আর এটিকে সুন্দর ক্বিরাআত বলেন, কারণ এটি শুরুর অংশের সঙ্গে জুড়ে যায়, যেখানে তাড়াতাড়ি করার ক্রিয়ার কর্তা হিসেবে আল্লাহর নাম আগেই এসেছে। বাগাভী এর জন্য ইবনু আমির ও ইয়াকুব দুজনের নাম দেন, আর খুলে বলেন কোন পড়ায় কী অর্থ দাঁড়ায়। কর্মবাচ্যে, তাদের ধ্বংস পুরো হয়ে যেত আর তারা সবাই মরে যেত। কর্তৃবাচ্যে, যার বিরুদ্ধে দু'আ করা হয়েছে তাকে তিনি ধ্বংস করে দিতেন, মেরেই ফেলতেন। তাই এক পড়া কর্তাকে আড়ালে রাখে আর ধ্বংসটা ছড়িয়ে দেয়, অন্যটা আল্লাহর নাম সামনে আনে আর ধ্বংসটা সেই একজনের মধ্যে গুটিয়ে আনে, যার দিকে বদদু'আটা ছোঁড়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Do Not Curse Your Own",
          "bn": "আপনজনকে বদদু'আ নয়"
        },
        "p": [
          {
            "en": "The narration attached here comes from Jabir ibn Abdullah (RA). Ibn Kathir brings it here from the Musnad of Abu Bakr al-Bazzar and notes that Abu Dawud recorded it too. Abu Dawud's wording, at number 1532, runs: Do not invoke curse on yourselves, and do not invoke curse on your children, and do not invoke curse on your servants, and do not invoke curse on your property, lest you happen to do it at a time when Allah is asked for something and grants your request. Abu Dawud adds that the chain is connected: Ubadah ibn al-Walid met Jabir (RA).",
            "bn": "এই আয়াতের সঙ্গে জোড়া হাদিসটি জাবির ইবনু আবদুল্লাহ (রাঃ) থেকে। ইবনু কাসীর এটি এখানে আনেন আবু বকর বাযযারের মুসনাদ থেকে, আর জানিয়ে দেন যে আবু দাউদও এটি সংকলন করেছেন। আবু দাউদের সংকলনে ১৫৩২ নম্বরে শব্দগুলো এই, নিজেদের বিরুদ্ধে বদদু'আ করো না, তোমাদের সন্তানের বিরুদ্ধে বদদু'আ করো না, তোমাদের খাদেমের বিরুদ্ধে বদদু'আ করো না, তোমাদের সম্পদের বিরুদ্ধে বদদু'আ করো না, এমন যেন না হয় যে আল্লাহর কাছে কিছু চাওয়ার আর দেওয়ার সেই সময়টাতেই তা পড়ে যায় আর তোমাদের চাওয়া কবুল হয়ে যায়। আবু দাউদ যোগ করেন, এই হাদিসের সনদ মিলিত, উবাদা ইবনুল ওয়ালীদ জাবির (রাঃ)-এর সাক্ষাৎ পেয়েছেন।"
          },
          {
            "en": "Al-Qurtubi cites the same prohibition from Sahih Muslim, in the expedition of Batn Buwat, where an Ansari's camel balked under him and he said to it, may Allah curse you. The Prophet ﷺ asked who was cursing his camel and told him to dismount and not travel in their company on something cursed. He also passes on, with no collection and no chain, a report that the Prophet ﷺ asked Allah not to answer a lover's supplication against the one he loves. Nothing rests on that.",
            "bn": "একই নিষেধ কুরতুবী আনেন সহীহ মুসলিম থেকে, বাতনে বুওয়াতের অভিযানের ঘটনার ভেতর থেকে। এক আনসারীর উটটি তাঁর নিচে গোঁ ধরে বসে, আর তিনি উটটিকে বলে ফেলেন, আল্লাহ তোকে লানত করুন। নবী ﷺ জিজ্ঞেস করেন, কে নিজের উটকে লানত করল, তারপর তাকে নেমে যেতে বলেন, আর লানতপ্রাপ্ত কিছু নিয়ে তাঁদের সঙ্গে সফর করতে নিষেধ করেন। তিনি আরেকটি বর্ণনাও আনেন, কোনো সংকলনের নাম নেই, সনদও নেই, যেখানে নবী ﷺ আল্লাহর কাছে চেয়েছেন, কেউ যাকে ভালোবাসে, তার বিরুদ্ধে তার বদদু'আ যেন কবুল না হয়। এই লেখার কিছুই তার উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Delay Recurs",
          "bn": "যে আয়াতগুলোয় দেরিটা ফিরে আসে"
        },
        "p": [
          {
            "en": "17:11 says man supplicates for evil as he does for good, and adds what our verse withholds, that man is ever hasty. Ibn Kathir sets it beside this verse himself. 13:6 turns the same haste outward, where they urge the Prophet ﷺ to bring on evil before good, and answers that his Lord is full of forgiveness despite their wrongdoing and severe in penalty. 16:61 states the rule our verse implies: were Allah to blame people for their wrongdoing He would leave no creature on the earth, but defers them to a named term. As-Sa'di quotes it here.",
            "bn": "১৭:১১ আয়াত বলছে, মানুষ যেভাবে কল্যাণের জন্য দু'আ করে, সেভাবেই অকল্যাণের জন্যও দু'আ করে বসে। সঙ্গে সে আয়াত এমন একটি কথা বলে দেয়, যা আমাদের আয়াত বলে না: মানুষ বড়ই তাড়াহুড়াপ্রবণ। ইবনু কাসীর নিজেই ওই আয়াতটিকে এই আয়াতের পাশে বসান। ১৩:৬ আয়াতে একই তাড়া বাইরের দিকে ঘোরানো, সেখানে তারা কল্যাণের আগেই অকল্যাণ আনার জন্য নবী ﷺ-কে তাড়া দেয়, আর জবাব আসে, মানুষ সীমালঙ্ঘন করলেও তাঁর প্রতিপালক ক্ষমাশীল, আর তিনি শাস্তিদানেও কঠোর। ১৬:৬১ আয়াত সেই নিয়মটাই বলে, যা আমাদের আয়াত ইশারায় ধরে। আল্লাহ মানুষকে তাদের সীমালঙ্ঘনের জন্য পাকড়াও করলে যমীনে কোনো প্রাণীই রেহাই পেত না, কিন্তু তিনি নির্দিষ্ট কাল পর্যন্ত সময় দেন। সা'দী এটিই এখানে উদ্ধৃত করেন।"
          },
          {
            "en": "Two more sit close by. 10:19 carries the same passive verb and puts it to another use: were it not for a word that preceded from your Lord, it would have been judged between them over what they differ in. So the Quran twice says that a judgement was ready and a word held it back. The closing clause here is a formula kept for the same condition, as in 7:186. Heard together, the delay stops looking like slowness and starts looking like a decision He made and described.",
            "bn": "আরও দুটি আয়াত কাছেই আছে। ১০:১৯ আয়াত আমাদের আয়াতের সেই কর্মবাচ্য ক্রিয়াটিই বহন করে, তবে অন্য কাজে লাগায়। তোমার প্রতিপালকের পক্ষ থেকে আগেই একটি কথা ঠিক না হয়ে থাকলে তারা যে বিষয়ে মতভেদ করছে তার মীমাংসা করেই দেওয়া হত। তাহলে কুরআন দুবার বলছে, ফয়সালা তৈরি ছিল আর একটি কথা তাকে আটকে রেখেছে। এই আয়াতের শেষ বাক্যটিও একই অবস্থার জন্য কুরআনের বাঁধা ভাষা, যেমন ৭:১৮৬ আয়াতে। সব একসঙ্গে শুনলে দেরিটাকে আর ধীরগতি মনে হয় না, মনে হয় এটি তাঁর নেওয়া আর বলে দেওয়া সিদ্ধান্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding the Angry Tongue",
          "bn": "রাগের মুখে জিভ সামলানো"
        },
        "p": [
          {
            "en": "The verse has a use in the minute after something breaks. A child ruins something expensive, a spouse says the sentence that cannot be taken back, a partner disappears with money that was not his, and the mouth reaches for a curse before the mind reaches for anything. Mujahid's example is that minute, and the hadith asks a discipline small to describe and hard to do: say nothing then about your child, your household, your property or your own life that you would be ruined by if it were granted.",
            "bn": "আয়াতটির কাজ আছে কিছু ভেঙে যাওয়ার পরের মিনিটটায়। সন্তান দামি কিছু নষ্ট করে ফেলল, স্বামী বা স্ত্রী এমন কথা বলল যা আর ফেরানো যায় না, শরিক অন্যের টাকা নিয়ে উধাও হল। মন কিছু ভাবার আগেই মুখ থেকে বদদু'আ বেরিয়ে আসতে চায়। মুজাহিদের উদাহরণটা ওই মিনিটটার, আর হাদিস যে অভ্যাসটা চায় তা বলতে ছোট, করতে কঠিন। ওই মিনিটে সন্তান, পরিবার, সম্পদ কিংবা নিজের জীবন নিয়ে এমন কিছু মুখে আনবেন না, যা কবুল হয়ে গেলে আপনার সর্বনাশ হয়ে যায়।"
          },
          {
            "en": "The other half is a gratitude most people never practise. Nearly everyone can name a supplication that went unanswered, and many are quietly aggrieved about it still. Keep a second list beside that one: the prayers refused that should always have been refused. The job you begged for and did not get. The person you swore you could not live without. The ruin you called down on someone now closer to you than family. As-Sa'di's phrase covers the list: He gives respite, and He is not neglecting.",
            "bn": "বাকি অর্ধেকটা হল এমন এক কৃতজ্ঞতা, যার চর্চা বেশিরভাগ মানুষ করেই না। প্রায় সবাই এমন কোনো দু'আর নাম বলতে পারে যা কখনো কবুল হয়নি, আর অনেকেই সেই অভিমান চুপচাপ বয়ে বেড়ায়। ওই তালিকার পাশে আরেকটি তালিকা রাখুন, যেসব চাওয়া ফিরিয়ে দেওয়া হয়েছে আর ফিরিয়ে দেওয়াই উচিত ছিল। যে চাকরিটার জন্য কেঁদেছিলেন আর পাননি। যে মানুষটাকে ছাড়া বাঁচবেন না বলে কসম খেয়েছিলেন। যার সর্বনাশ চেয়েছিলেন, আজ যে আপনার আত্মীয়ের চেয়েও কাছের। সা'দীর একটি কথাই গোটা তালিকাটা ঢেকে দেয়, তিনি অবকাশ দেন, তিনি অবহেলা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer Against My Prayers",
          "bn": "নিজের দু'আর বিরুদ্ধে দু'আ"
        },
        "p": [
          {
            "en": "The verse can be turned into a supplication in its own vocabulary, named as that rather than offered as a Sunnah text. O Allah, You do not hasten evil for us as we hurry You for good. Do not answer me in what I ask against myself, my children and my property. Hold back from me the words I say in anger, and keep me in the respite You give until I have used it for what it was given for.",
            "bn": "আয়াতটিকে তার নিজের ভাষা দিয়েই দু'আ বানিয়ে নেওয়া যায়, তবে সেটিকে দু'আ বলেই চেনানো উচিত, সুন্নাহর কোনো পাঠ বলে নয়। হে আল্লাহ, আমরা যেভাবে কল্যাণের জন্য আপনাকে তাড়া দিই, আপনি সেভাবে আমাদের জন্য অকল্যাণ তাড়াতাড়ি আনেন না। নিজের বিরুদ্ধে, সন্তানের বিরুদ্ধে আর সম্পদের বিরুদ্ধে যা চেয়ে ফেলি, তাতে আমাকে সাড়া দেবেন না। রাগের মুখে বলা কথাগুলো আমার কাছ থেকে ফিরিয়ে রাখুন। আপনার দেওয়া অবকাশেই আমাকে রাখুন, যতক্ষণ না যে কাজের জন্য তা দেওয়া হয়েছে সেই কাজে তা লাগাতে পারি।"
          },
          {
            "en": "A second move is nearer to hand. The previous verse has supplied the vocabulary of a call that is safe to have answered: glorification, peace, and praise to the Lord of the worlds last. Nothing on that list can harm the one who says it. So when something must come out of the mouth, one of those is available, and it costs the same breath as the curse. Our verse warns about a speed; 10:10 hands over the words.",
            "bn": "আরেকটা পথও আছে, আর তা আরও হাতের কাছে। আগের আয়াতই এমন এক ডাকের ভাষা দিয়ে রেখেছে, যা কবুল হলেও কোনো ভয় নেই। আল্লাহর পবিত্রতার ঘোষণা, সালাম, আর সবশেষে জগৎসমূহের প্রতিপালকের প্রশংসা। এই তালিকার কোনো কথাই যে বলে তার ক্ষতি করতে পারে না। তাই মুখ দিয়ে কিছু একটা বেরোতেই হলে এগুলোর যেকোনোটি হাতের কাছেই আছে, আর বদদু'আয় যতটুকু নিঃশ্বাস যায়, এগুলোতেও ততটুকুই। আমাদের আয়াত একটা গতি নিয়ে সতর্ক করে, আর ১০:১০ আয়াত শব্দগুলো ধরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions For the Next Anger",
          "bn": "পরের রাগটার জন্য প্রশ্ন"
        },
        "p": [
          {
            "en": "What did I ask for the last time I was furious, and what would my life look like if it had been granted the moment I said it? Which refused supplication am I still resentful about, and can I claim to know it was good for me? When I talk about my children or my money in anger, am I willing for Allah to act on those words as I said them? Which sentence do I reach for first when something breaks, the curse or the praise?",
            "bn": "শেষবার যখন প্রচণ্ড রাগ হয়েছিল, আমি কী চেয়েছিলাম, আর যে মুহূর্তে বলেছিলাম সেই মুহূর্তেই তা পেয়ে গেলে আজ আমার জীবনটা কেমন দাঁড়াত? কোন দু'আ ফিরিয়ে দেওয়া হয়েছে বলে আমি এখনো অভিমান পুষে রাখি, আর সত্যিই কি দাবি করতে পারি যে ওটা আমার জন্য ভালো ছিল? সন্তান বা সম্পদ নিয়ে রাগের মাথায় যা বলি, আল্লাহ যদি ঠিক সেই কথামতোই ব্যবস্থা নেন, আমি কি তাতে রাজি? আর কিছু ভেঙে গেলে আমার মুখে প্রথমে কোন বাক্যটা আসে, বদদু'আ না প্রশংসা?"
          },
          {
            "en": "The verse ends on people left wandering inside their own excess, describing what the text describes. It passes no sentence on any living community and hands nobody a verdict to carry out. So its question turns inward. If my term had been closed the first time I earned it, which part of my life would be missing, and who else would be missing it with me? Is there anyone I once cursed by name whom I now need to pray for by name?",
            "bn": "আয়াতটি শেষ হয় এমন মানুষদের কথায়, যাদের নিজেদের সীমালঙ্ঘনের ভেতরেই ঘুরতে ছেড়ে দেওয়া হয়েছে। এটি যা বর্ণনা করে, ততটুকুই বর্ণনা করে। জীবিত কোনো জনগোষ্ঠীর উপর এটি কোনো রায় দেয় না, আর কারও হাতে কার্যকর করার মতো কোনো ফয়সালাও তুলে দেয় না। তাই আয়াতের রেখে যাওয়া প্রশ্নটা নিজের দিকেই ফেরে। প্রথমবার শাস্তি পাওয়ার মতো কাজ করার দিনেই মেয়াদ চুকে গেলে আমার জীবনের কোন অংশটা থাকত না, আর আমার সঙ্গে আর কারা সেটা হারাত? আর এমন কেউ আছে কি, যার নাম ধরে একদিন বদদু'আ করেছিলাম, আজ নাম ধরে দু'আ করা দরকার?"
          }
        ]
      }
    ]
  },
  "10:13": {
    "sections": [
      {
        "h": {
          "en": "From One Man to Nations",
          "bn": "এক মানুষ থেকে বহু জাতি"
        },
        "p": [
          {
            "en": "The verse before this one, 10:12, draws a single human being. Affliction touches him and he calls on Allah lying on his side, sitting or standing; once it is lifted he passes on as if he had never called. Ma'arif al-Qur'an reads 10:13 as the same subject pressed from a different angle. Respite, it says, should lead no one to miscalculate that punishment cannot come in this world, since the history of past peoples shows punishments of different kinds reaching them here, for their obstinacy and disobedience.",
            "bn": "আগের আয়াত, ১০:১২, একজন মানুষের ছবি আঁকে। বিপদ ছুঁলে সে শুয়ে, বসে, দাঁড়িয়ে আল্লাহকে ডাকে। বিপদ সরে গেলে এমনভাবে চলে যায় যেন কখনো ডাকেইনি। মাআরিফুল কুরআনের মতে ১০:১৩ একই বিষয়কে ভিন্ন দিক থেকে জোর দিয়ে বলছে। অবকাশ পেয়ে কেউ যেন ভুল হিসাব না করে যে দুনিয়াতে শাস্তি আসতে পারে না। অতীতের জাতিগুলোর ইতিহাস দেখায়, তাদের একগুঁয়েমি আর নাফরমানির কারণে নানা রকম শাস্তি এই দুনিয়াতেই তাদের উপর নেমেছে।"
          },
          {
            "en": "Then the view widens from one person to whole generations, and the address turns to 'you'. At-Tabari makes the 'you' explicit: We destroyed the nations that denied the messengers of Allah before you, O you who associate partners with your Lord. Al-Qurtubi says the nations meant are those who came before the people of Makka, and both he and al-Baghawi name the purpose in the same words: He warns the disbelievers of Makka with the punishment of the nations that went before. It is a warning in the middle of an argument, not a chronicle.",
            "bn": "এরপর দৃষ্টি এক মানুষ থেকে ছড়িয়ে পড়ে গোটা প্রজন্মের উপর, আর সম্বোধন ঘুরে যায় 'তোমাদের' দিকে। তাবারী এই 'তোমাদের' খুলে বলেন: হে তোমরা যারা নিজেদের রবের সঙ্গে শরীক কর, তোমাদের আগে যে জাতিগুলো আল্লাহর রসূলদের মিথ্যা বলেছিল, আমি তাদের ধ্বংস করেছি। কুরতুবী বলেন, এখানে উদ্দেশ্য মক্কাবাসীর আগের জাতিগুলো। তিনি আর বাগাভী উদ্দেশ্যটাও একই ভাষায় বলেন: আল্লাহ মক্কার কাফিরদের অতীত জাতিগুলোর শাস্তির ভয় দেখাচ্ছেন। তাই আয়াতটি কোনো ইতিহাসের খাতা নয়। একটা চলমান বিতর্কের মাঝখানে এটি এসেছে সতর্কবাণী হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Qurun Were",
          "bn": "কুরূন বলতে কারা"
        },
        "p": [
          {
            "en": "The verse has seventeen Arabic words, and in them Allah speaks of Himself as 'We' twice: ahlakna, We destroyed, and najzi, We recompense. The first verb is in the past, the second in the present. Between them sit three short clauses: the cause, the coming of the messengers, and the refusal. The shape says something before any commentator does. One thing was done once, to them; another is still being done, to whoever fits the description in the closing words.",
            "bn": "আয়াতে আরবি শব্দ সতেরোটি। তার মধ্যে দুবার আল্লাহ নিজের কথা বলেন 'আমি' হিসেবে: আহলাকনা, আমি ধ্বংস করেছি, আর নাজযী, আমি প্রতিদান দিই। প্রথম ক্রিয়া অতীত কালের, দ্বিতীয়টি বর্তমানের। মাঝখানে তিনটি ছোট বাক্যাংশ: কারণ, রসূলদের আগমন আর প্রত্যাখ্যান। কোনো তাফসীরকারের কথায় যাওয়ার আগেই গঠনটা কিছু বলে দেয়। একটা কাজ একবার ঘটে গেছে, তাদের সঙ্গে। আরেকটা এখনো ঘটে চলেছে, শেষ বাক্যের বর্ণনার সঙ্গে যে-ই মিলে যায় তার সঙ্গে।"
          },
          {
            "en": "Al-qurun, translated generations, is glossed by the commentators as umam, nations. At-Tabari specifies them as the nations that denied the messengers of Allah, and the Muyassar repeats his wording. Al-Qurtubi and as-Sa'di call them the past nations, and Ibn Kathir speaks of what Allah brought upon the bygone generations for denying the messengers. None of these texts names the nations here. The verse leaves them as a class, marked out by what they did rather than by where or when they lived.",
            "bn": "আল-কুরূন শব্দের অনুবাদ প্রজন্ম, আর তাফসীরকারেরা এর ব্যাখ্যা দেন উমাম, অর্থাৎ জাতিসমূহ। তাবারী তাদের চিহ্নিত করেন সেই জাতিগুলো হিসেবে যারা আল্লাহর রসূলদের মিথ্যা বলেছিল। মুয়াসসার তাঁর কথাই পুনরাবৃত্তি করে। কুরতুবী আর সা'দী তাদের বলেন অতীতের জাতিসমূহ। ইবন কাসীর বলেন, রসূলদের অস্বীকারের কারণে বিগত প্রজন্মগুলোর উপর আল্লাহ যা নামিয়েছিলেন তার কথা। এখানে এই তাফসীরগুলোর কোনোটিই জাতিগুলোর নাম বলে না। আয়াত তাদের রেখে দেয় একটা শ্রেণি হিসেবে। তারা কোথায় বা কখন ছিল তা দিয়ে নয়, তারা কী করেছিল তা দিয়েই তাদের চেনা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wrong Done to Themselves",
          "bn": "নিজেদের উপরই যুলুম"
        },
        "p": [
          {
            "en": "Lamma zalamu: when they wronged. Every commentator fetched for this verse reads the wrong as the gravest one. At-Tabari: when they associated partners with Allah and opposed His command and His prohibition. Al-Baghawi and the Muyassar give a single word, ashraku, they associated partners. Al-Qurtubi: they disbelieved and associated partners. As-Sa'di folds the two into one phrase, by their wrongdoing and their disbelief. By these readings, the wrong that brought the end was shirk and the refusal that went with it, not first a quarrel between neighbours.",
            "bn": "লাম্মা যালামূ: যখন তারা যুলুম করল। এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার প্রতিটিই এই যুলুমকে সবচেয়ে বড় যুলুম হিসেবে পড়ে। তাবারী বলেন: যখন তারা শিরক করল এবং আল্লাহর আদেশ ও নিষেধের বিরোধিতা করল। বাগাভী আর মুয়াসসার একটি শব্দেই বলে: আশরাকূ, তারা শিরক করল। কুরতুবী বলেন: তারা কুফরি করল ও শিরক করল। সা'দী দুটি বিষয়কে এক বাক্যে মেলান: তাদের যুলুম আর কুফরির কারণে। এই ব্যাখ্যা অনুযায়ী যে যুলুম তাদের শেষ ডেকে এনেছিল তা আসলে শিরক আর তার সঙ্গী প্রত্যাখ্যান, প্রতিবেশীর সঙ্গে ঝগড়া নয়।"
          },
          {
            "en": "Closing his comment, at-Tabari, turning back to the Makkans, names three strands of the past nations' wrong: their wronging of themselves, their denial of their messengers, and their rejection of the messengers' sincere counsel. He then speaks of the Makkans' own wrong in the same terms, your wronging of yourselves by your shirk. The harm of shirk is placed on the one who commits it. The rejected counsel matters too: a messenger in his reading comes as one who advises, and turning his advice away is counted among the causes of the end.",
            "bn": "ব্যাখ্যার শেষে মক্কাবাসীর দিকে ফিরে তাবারী অতীত জাতিগুলোর যুলুমের তিনটি দিক উল্লেখ করেন: নিজেদের উপর যুলুম, নিজেদের রসূলদের মিথ্যা বলা, আর রসূলদের আন্তরিক নসীহত ফিরিয়ে দেওয়া। এরপর মক্কাবাসীর নিজেদের অপরাধও তিনি একই ভাষায় বলেন: শিরক করে তোমরা নিজেদের উপরই যুলুম করছ। শিরকের ক্ষতি গিয়ে পড়ে শিরককারীর ঘাড়েই। নসীহত ফিরিয়ে দেওয়ার কথাটাও গুরুত্বপূর্ণ। তাঁর ব্যাখ্যায় রসূল আসেন একজন হিতাকাঙ্ক্ষী হয়ে। তাঁর উপদেশ ঠেলে দেওয়াকেও ধ্বংসের কারণগুলোর মধ্যে গণ্য করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proof Before the End",
          "bn": "ধ্বংসের আগে প্রমাণ"
        },
        "p": [
          {
            "en": "Wa ja'athum rusuluhum bi-l-bayyinat: and their messengers had come to them with clear proofs. At-Tabari defines al-bayyinat as the signs and arguments that make plain the truthfulness of whoever brings them, and paraphrases: their messengers came with signs that were clear in showing they were true. The Muyassar speaks of clear miracles and of arguments showing the bringer's truth. Al-Qurtubi has clear miracles and luminous proofs, and Ibn Kathir clear signs and evident arguments. At-Tabari and the Muyassar tie the proofs to the messenger himself: they showed that he was who he said he was.",
            "bn": "ওয়া জাআতহুম রুসুলুহুম বিল-বাইয়্যিনাত: আর তাদের রসূলেরা সুস্পষ্ট প্রমাণ নিয়ে তাদের কাছে এসেছিলেন। তাবারীর সংজ্ঞায় বাইয়্যিনাত হল সেসব নিদর্শন ও যুক্তি, যা বাহকের সত্যবাদিতা খোলাখুলি দেখিয়ে দেয়। তাঁর ব্যাখ্যায়, রসূলেরা এমন নিদর্শন নিয়ে এসেছিলেন যা পরিষ্কার জানিয়ে দিত যে সেগুলো সত্য। মুয়াসসার বলে সুস্পষ্ট মু'জিযা আর বাহকের সত্যতা প্রমাণকারী যুক্তির কথা। কুরতুবী বলেন সুস্পষ্ট মু'জিযা ও উজ্জ্বল দলিলের কথা, আর ইবন কাসীর সুস্পষ্ট নিদর্শন ও পরিষ্কার যুক্তির কথা। তাবারী আর মুয়াসসার প্রমাণগুলোকে রসূলের নিজের সঙ্গে জুড়ে দেন। সেগুলো দেখিয়ে দিত, তিনি যা দাবি করছেন তিনি তা-ই।"
          },
          {
            "en": "As-Sa'di fixes the order in time. Allah destroyed the past nations, he writes, after the clear proofs had come to them at the hands of the messengers and the truth had become plain, and still they did not submit to it and did not believe. In his telling, the destruction did not fall on people who had never been shown anything. It came after the showing, and after the refusal. The Muyassar puts the consequence in a short clause: so they deserved destruction.",
            "bn": "সা'দী সময়ের ক্রমটা নির্দিষ্ট করে দেন। তিনি লেখেন, রসূলদের হাতে সুস্পষ্ট প্রমাণ তাদের কাছে পৌঁছেছিল, সত্য পরিষ্কার হয়ে গিয়েছিল, তারপরও তারা তার কাছে নত হয়নি, ঈমানও আনেনি। এর পরেই আল্লাহ অতীতের জাতিগুলোকে ধ্বংস করেছেন। তাঁর বর্ণনায় ধ্বংস এমন মানুষের উপর নামেনি যাদের কখনো কিছু দেখানো হয়নি। দেখানোর পরে এসেছে, প্রত্যাখ্যানের পরে এসেছে। মুয়াসসার পরিণতিটা বলে ছোট্ট এক বাক্যে: তাই তারা ধ্বংসের যোগ্য হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Going to Believe",
          "bn": "ঈমান আনার লোক ছিল না"
        },
        "p": [
          {
            "en": "The clause wa ma kanu li-yu'minu, but they were not to believe, carries the verse's hardest question, and the commentators fetched here do not read it one way. At-Tabari takes it as a description of the nations themselves: these peoples whom We destroyed were not going to believe their messengers, or accept what the messengers called them to, the oneness of Allah and worship made sincere for Him. The Muyassar follows the same line: they were not going to believe their messengers and yield to them.",
            "bn": "ওয়া মা কানূ লিয়ু'মিনূ, তারা ঈমান আনার ছিল না। আয়াতের সবচেয়ে কঠিন প্রশ্নটা এই বাক্যাংশেই, আর এখানে সংগৃহীত তাফসীরকারেরা এটাকে এক রকমভাবে পড়েন না। তাবারী একে জাতিগুলোর নিজেদের অবস্থার বর্ণনা ধরেন। যাদের আমি ধ্বংস করেছি, তারা নিজেদের রসূলদের উপর ঈমান আনার লোক ছিল না। রসূলেরা তাদের যে দিকে ডেকেছিলেন, অর্থাৎ আল্লাহর তাওহীদ আর তাঁর জন্য খাঁটি ইবাদতের দিকে, সেটাও তারা মেনে নেওয়ার ছিল না। মুয়াসসারও একই পথে: তারা রসূলদের বিশ্বাস করে তাঁদের অনুগত হওয়ার ছিল না।"
          },
          {
            "en": "Al-Qurtubi gives two readings. The first, in his own voice: We destroyed them because We knew that they would not believe. Then, introduced with 'it was said', a second: the clause means that He recompensed them for their disbelief by sealing their hearts, and the evidence for it is the words that follow, thus do We recompense the criminal people. In the first reading the clause gives the reason for the destruction; in the second, the not-believing is itself part of the recompense. He sets them side by side without weighing them, and this article leaves them there.",
            "bn": "কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটি তাঁর নিজের ভাষায়: আমি তাদের ধ্বংস করেছি, কারণ আমি জানতাম তারা ঈমান আনবে না। তারপর 'বলা হয়েছে' দিয়ে দ্বিতীয়টি আনেন: এর অর্থ, আল্লাহ তাদের কুফরির প্রতিদান দিয়েছেন তাদের অন্তরে মোহর মেরে। এর প্রমাণ হিসেবে তিনি পরের কথাটা দেখান, এভাবেই আমি অপরাধী জাতিকে প্রতিদান দিই। প্রথম ব্যাখ্যায় বাক্যাংশটি ধ্বংসের কারণ বলে দেয়। দ্বিতীয়টিতে ঈমান না আনাটাই প্রতিদানের অংশ। কুরতুবী দুটোকে পাশাপাশি রেখেছেন, কোনোটিকে অগ্রাধিকার দেননি। এই লেখাও সেভাবেই রেখে দিচ্ছে।"
          },
          {
            "en": "Between the two readings al-Qurtubi places one line of creed: this verse, he says, answers the people of error who hold that guidance and faith are of the servant's own making. We note it and go no further. What the positions share is plainer. The refusal was real, it came after the proof, and no commentator fetched here suggests that the messengers' proofs were too weak to be believed. What failed in these nations was not the evidence.",
            "bn": "দুই ব্যাখ্যার মাঝখানে কুরতুবী আকীদার একটি বাক্য রাখেন। তাঁর মতে এ আয়াত সেই পথভ্রষ্টদের জবাব, যারা বলে হিদায়াত আর ঈমান বান্দা নিজেই সৃষ্টি করে। আমরা কথাটা উল্লেখ করেই থামছি। সব মতের মধ্যে যে মিলটুকু আছে তা আরও সোজা। প্রত্যাখ্যান ছিল সত্যিকারের, তা এসেছিল প্রমাণের পরে। আর এখানে সংগৃহীত কোনো তাফসীরকার বলেন না যে রসূলদের প্রমাণ বিশ্বাস করার মতো জোরালো ছিল না। এই জাতিগুলোর ব্যর্থতা প্রমাণের ঘাটতিতে ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Makka Was Given Time",
          "bn": "মক্কা কেন সময় পেল"
        },
        "p": [
          {
            "en": "If past nations were destroyed for denying their messengers, why were the Makkans who denied Muhammad ﷺ not destroyed at once? Al-Qurtubi answers the question in a paraphrase spoken in Allah's voice: We are able to destroy these people for their denial of Muhammad ﷺ, but We give them respite, because We know that among them are some who will believe, or that from their loins will come those who believe. The delay, in his reading, is held open for people not yet turned and for people not yet born.",
            "bn": "অতীতের জাতিগুলো যদি রসূলদের অস্বীকার করে ধ্বংস হয়ে থাকে, তবে মুহাম্মাদ ﷺ-কে যারা অস্বীকার করল, মক্কার সেই লোকেরা সঙ্গে সঙ্গে ধ্বংস হল না কেন? কুরতুবী এর উত্তর দেন আল্লাহর জবানিতে সাজানো এক ব্যাখ্যায়। মুহাম্মাদ ﷺ-কে অস্বীকার করার কারণে এদের ধ্বংস করতে আমি সক্ষম। কিন্তু আমি তাদের অবকাশ দিই, কারণ আমি জানি তাদের মধ্যে কেউ কেউ ঈমান আনবে, কিংবা তাদের ঔরস থেকে এমন লোক আসবে যারা ঈমান আনবে। তাঁর ব্যাখ্যায় এই বিলম্ব খোলা রাখা হয়েছে তাদের জন্য, যারা এখনো ফেরেনি, আর যারা এখনো জন্মায়নি।"
          },
          {
            "en": "At-Tabari makes the warning conditional. As I destroyed these generations before you, O you who associate partners, for wronging themselves, denying their messengers and rejecting their counsel, so will I do with you, and destroy you as I destroyed them, for denying your messenger Muhammad ﷺ and wronging yourselves by your shirk, if you do not turn and repent to Allah from it. He ends on the rule behind the threat: part of the disbeliever's recompense is that Allah destroys him by His anger in this world and brings him to the Fire in the next.",
            "bn": "তাবারী সতর্কবাণীটিকে শর্তের সঙ্গে বাঁধেন। হে শরীককারীরা, তোমাদের আগের এই প্রজন্মগুলোকে যেমন আমি ধ্বংস করেছি তাদের নিজেদের উপর যুলুম, রসূলদের মিথ্যা বলা আর তাঁদের নসীহত ফিরিয়ে দেওয়ার কারণে, তোমাদের সঙ্গেও তেমনই করব। তোমাদের রসূল মুহাম্মাদ ﷺ-কে মিথ্যা বলা আর শিরক করে নিজেদের উপর যুলুমের কারণে তাদের মতোই তোমাদের ধ্বংস করব, যদি তোমরা শিরক ছেড়ে আল্লাহর দিকে ফিরে না আস, তওবা না কর। শেষে তিনি সতর্কবাণীর পেছনের নিয়মটি বলেন: কাফিরের প্রতিদানের একটি অংশ হল, আল্লাহ তাকে নিজের ক্রোধে দুনিয়াতে ধ্বংস করেন আর আখিরাতে জাহান্নামে পৌঁছান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rule Across Nations",
          "bn": "সব জাতির জন্য এক নিয়ম"
        },
        "p": [
          {
            "en": "Kadhalika najzi l-qawma l-mujrimin: thus do We recompense the criminal people. The commentators draw the circle of 'the criminal people' at different widths. Al-Baghawi reads najzi as We punish and destroy, and al-mujrimin as the disbelievers who deny Muhammad ﷺ, with the Makkans again in view. The Muyassar widens it to every criminal who oversteps the bounds of Allah. As-Sa'di speaks of His punishment, which is not turned back from any criminal who dares to break what Allah has made sacred, and he adds: this is His way among all nations.",
            "bn": "কাযালিকা নাজযিল কাওমাল মুজরিমীন: এভাবেই আমি অপরাধী জাতিকে প্রতিদান দিই। 'অপরাধী জাতি'র পরিধি তাফসীরকারেরা ভিন্ন ভিন্ন মাপে টানেন। বাগাভী নাজযী অর্থ করেন, আমি শাস্তি দিই ও ধ্বংস করি। আর মুজরিমীন বলতে বোঝান সেই কাফিরদের, যারা মুহাম্মাদ ﷺ-কে মিথ্যা বলে। এখানেও তাঁর চোখ মক্কাবাসীর দিকে। মুয়াসসার পরিধিটা বাড়িয়ে আনে আল্লাহর সীমা লঙ্ঘনকারী প্রত্যেক অপরাধী পর্যন্ত। সা'দী বলেন আল্লাহর এমন শাস্তির কথা, যা আল্লাহর হারাম করা বিষয়ে দুঃসাহস দেখানো কোনো অপরাধীর উপর থেকে ফেরানো যায় না। তারপর যোগ করেন: সব জাতির মধ্যে এটাই তাঁর সুন্নাহ।"
          },
          {
            "en": "Ma'arif al-Qur'an carries the line into the present with care. Allah has promised, it says, that no mass punishment will come upon the Muslim ummah, in consideration of the honour of the Prophet ﷺ. Yet this very indulgence has made people bold enough to invite, even demand, divine punishment. Indifference to that punishment, it warns, is not proper in any condition, even for Muslims: the promise covers the ummah and the world as a whole, while punishment reaching particular individuals and nations remains possible even now.",
            "bn": "মাআরিফুল কুরআন কথাটাকে সাবধানে বর্তমান পর্যন্ত টেনে আনে। এর বক্তব্য, নবী ﷺ-এর মর্যাদার খাতিরে আল্লাহ প্রতিশ্রুতি দিয়েছেন যে মুসলিম উম্মাহর উপর সর্বগ্রাসী শাস্তি আসবে না। কিন্তু আল্লাহর এই উদারতার সুযোগেই মানুষ এতটা দুঃসাহসী হয়ে উঠেছে যে শাস্তিকে ডেকে আনে, এমনকি দাবি করে বসে। মাআরিফ সতর্ক করে, শাস্তির ব্যাপারে উদাসীন থাকা কোনো অবস্থাতেই ঠিক নয়, মুসলমানদের জন্যও নয়। প্রতিশ্রুতিটা গোটা উম্মাহ আর গোটা দুনিয়ার ব্যাপারে। নির্দিষ্ট কিছু ব্যক্তি বা জাতির উপর শাস্তি আসা এখনো সম্ভব।"
          },
          {
            "en": "That last sentence needs a boundary of its own. The verse describes what it describes: generations destroyed in the past after rejecting their messengers, and a warning to the Makkan mushrikun who denied the Prophet ﷺ in his lifetime. It licenses nothing against any living person or community. It gives no one the right to read a flood, a war or a collapse in our own time as proof that those who suffered were criminals. Ma'arif's warning points inward, against feeling safe, not outward, against others.",
            "bn": "শেষ কথাটার জন্য আলাদা একটা সীমারেখা টানা দরকার। আয়াতটি ঠিক ততটুকুই বর্ণনা করে, যতটুকু এতে আছে: রসূলদের প্রত্যাখ্যান করার পর অতীতে ধ্বংস হয়ে যাওয়া প্রজন্মগুলো, আর নবী ﷺ-এর জীবদ্দশায় তাঁকে অস্বীকারকারী মক্কার মুশরিকদের প্রতি সতর্কবাণী। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আমাদের সময়ের কোনো বন্যা, যুদ্ধ বা বিপর্যয় দেখে ভুক্তভোগীদের অপরাধী সাব্যস্ত করার অধিকার এটি কাউকে দেয় না। মাআরিফের সতর্কবাণীর মুখ নিজের দিকে, নিজেকে নিরাপদ ভাবার বিরুদ্ধে। অন্যের দিকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Heirs Under Observation",
          "bn": "উত্তরসূরিদের উপর দৃষ্টি"
        },
        "p": [
          {
            "en": "The next verse, 10:14, completes the thought: then We made you successors in the land after them, so that We may observe how you will do. Ibn Kathir, who comments on the two verses together, puts it plainly: Allah made this nation successors after the past generations and sent them a Messenger to test their obedience to Him and their following of His Messenger. Under the pair he brings a hadith whose wording belongs to 10:14 more than to 10:13, and here it serves only as a bridge.",
            "bn": "পরের আয়াত, ১০:১৪, কথাটা সম্পূর্ণ করে: তারপর তাদের পরে আমি তোমাদের জমিনে স্থলাভিষিক্ত করেছি, যাতে দেখি তোমরা কেমন আমল কর। ইবন কাসীর দুই আয়াতের ব্যাখ্যা একসঙ্গে দেন, আর কথাটা সোজা করে বলেন: অতীত প্রজন্মগুলোর পরে আল্লাহ এই উম্মতকে তাদের স্থলাভিষিক্ত করেছেন, আর তাদের কাছে একজন রসূল পাঠিয়েছেন। উদ্দেশ্য, তারা আল্লাহর আনুগত্য আর তাঁর রসূলের অনুসরণ কতটা করে তা পরীক্ষা করা। এই দুই আয়াতের অধীনে তিনি একটি হাদীস আনেন, যার শব্দ ১০:১৩-এর চেয়ে ১০:১৪-এর সঙ্গেই বেশি মেলে। এখানে হাদীসটি শুধু দুই আয়াতের মধ্যে সেতুর কাজ করছে।"
          },
          {
            "en": "Muslim records it from Abu Nadra from Abu Sa'id al-Khudri (RA), from Allah's Messenger ﷺ; its English on quranx reads: \"The world is sweet and green (alluring) and verily Allah is going to install you as vicegerent in it in order to see how you act. So avoid the allurement of women: verily, the first trial for the people of Isra'il was caused by women.\" It is Sahih Muslim 2742, and Muslim adds no grading of his own. His Arabic also has fa-ttaqu d-dunya, \"so be wary of the world\" (our translation), before the line on women, which that English passes over.",
            "bn": "ইমাম মুসলিম হাদীসটি এনেছেন আবু নাদরার সূত্রে, আবু সাঈদ খুদরী (রাঃ) থেকে। রসূলুল্লাহ ﷺ বলেছেন: \"দুনিয়া মিষ্টি ও সবুজ-শ্যামল। আল্লাহ তোমাদের এতে প্রতিনিধি বানাবেন, তারপর দেখবেন তোমরা কেমন আমল কর। সুতরাং দুনিয়া থেকে সাবধান থাকো, নারীদের ব্যাপারে সাবধান থাকো। কারণ বনী ইসরাঈলের প্রথম ফিতনা ছিল নারীদের নিয়ে।\" (আমাদের অনুবাদ) এটি সহীহ মুসলিমের ২৭৪২ নম্বর হাদীস। ইমাম মুসলিম আলাদা কোনো মান উল্লেখ করেননি। কুরআনএক্স-এর ইংরেজি অনুবাদে 'দুনিয়া থেকে সাবধান থাকো' অংশটি বাদ পড়েছে, তবে মুসলিমের আরবি পাঠে তা আছে।"
          },
          {
            "en": "Ibn Kathir also relays, from Ibn Jarir through Ibn Abi Layla, a report about a dream 'Awf ibn Malik (RA) told Abu Bakr (RA), retold to 'Umar (RA) after he became caliph, in which 10:14 is recited. It comes there without a grading and concerns the next verse, so we only mention it. None of the commentators fetched for 10:13 gives an occasion of revelation for it; its setting is its place straight after 10:12.",
            "bn": "ইবন কাসীর ইবন জারীর থেকে, ইবন আবী লায়লার সূত্রে, আরও একটি বর্ণনা আনেন। আওফ ইবন মালিক (রাঃ) একটি স্বপ্নের কথা আবু বকর (রাঃ)-কে বলেছিলেন, পরে উমর (রাঃ) খলীফা হলে সেটি তাঁকেও শোনানো হয়, আর তাতে ১০:১৪ আয়াত পড়া হয়। সেখানে এর কোনো মান উল্লেখ নেই, আর বিষয়টি পরের আয়াতের। তাই আমরা শুধু উল্লেখ করে রাখছি। ১০:১৩-এর জন্য সংগৃহীত কোনো তাফসীরে এর শানে নুযূল নেই। এর প্রেক্ষাপট হল ১০:১২-এর ঠিক পরে এর অবস্থান।"
          },
          {
            "en": "Read this way, 10:13 is less about ruins than about inheritance. It asks what proofs have already reached you, not whether more will come. It asks whether a long absence of punishment has begun to feel like approval. It asks whether the wrong in your own life is the same wrong those generations were destroyed for, or something you have learned to call small. The verse answers none of these for you. It only reminds you that He who removed them is watching how you act.",
            "bn": "এভাবে পড়লে ১০:১৩ ধ্বংসস্তূপের চেয়ে উত্তরাধিকারের কথাই বেশি বলে। আরও প্রমাণ আসবে কি না, সে প্রশ্ন এটি তোলে না। প্রশ্ন তোলে, কোন প্রমাণ আপনার কাছে ইতিমধ্যে পৌঁছেছে। দীর্ঘদিন শাস্তি না আসায় সেটাকে কি আপনি সম্মতি ভাবতে শুরু করেছেন? আপনার জীবনের গুনাহটা কি সেই গুনাহ, যার জন্য ওই প্রজন্মগুলো ধ্বংস হয়েছিল, নাকি এমন কিছু যাকে আপনি ছোট বলে ডাকতে শিখে গেছেন? এসব প্রশ্নের উত্তর আয়াত আপনার হয়ে দেয় না। শুধু মনে করিয়ে দেয়, যিনি তাদের সরিয়ে দিয়েছেন, তিনি দেখছেন আপনি কেমন আমল করেন।"
          }
        ]
      }
    ]
  },
  "10:15": {
    "sections": [
      {
        "h": {
          "en": "Bring Another or Change It",
          "bn": "আরেকটা আনো, নয়তো বদলে দাও"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and the verses just before this one set the scene. 10:12 has the man who calls on Allah while affliction touches him and walks on as if he never called once it lifts. 10:13 recalls generations destroyed when they wronged, though their messengers had come with clear proofs. 10:14 then makes this people successors in the land so that it may be seen how they act. Our verse is what they do when the verses are recited.",
            "bn": "সূরা ইউনুস মাক্কী, আর ঠিক আগের আয়াতগুলোই দৃশ্যটা সাজিয়ে দেয়। ১০:১২ আয়াতে সেই মানুষ, যে বিপদ ছোঁয়ার সময় আল্লাহকে ডাকে, আর বিপদ সরে গেলে এমনভাবে চলে যেন কখনো ডাকেইনি। ১০:১৩ আয়াত মনে করিয়ে দেয়, আগের বহু জাতিকে ধ্বংস করা হয়েছে যখন তারা যুলুম করেছিল, অথচ তাদের রাসূলরা স্পষ্ট প্রমাণ নিয়েই এসেছিলেন। ১০:১৪ আয়াত এরপর এই লোকদের যমীনে উত্তরাধিকারী বানায়, যাতে দেখা যায় তারা কী করে। আর আমাদের আয়াত দেখায়, আয়াত পড়ে শোনালে তারা কী করে।"
          },
          {
            "en": "Al-Qurtubi glosses tutla plainly as tuqra', is recited, and takes bayyinat as a circumstantial accusative: clear, with nothing confused or difficult in them. So the demand is not raised against something obscure. It is raised against verses whose meaning had already landed. At-Tabari reads those who do not expect Our meeting as those who do not fear Our punishment, are not certain of the return to Us, and do not affirm the raising.",
            "bn": "কুরতুবী তুতলা শব্দের অর্থ করেন সহজভাবেই, তুক্বরা, অর্থাৎ পড়ে শোনানো হয়; আর বাইয়িনাত-কে নেন হাল হিসেবে, মানে স্পষ্ট, যাতে জট নেই, বোঝার অসুবিধাও নেই। তাই দাবিটা অস্পষ্ট কিছুর বিরুদ্ধে ওঠেনি। উঠেছে এমন আয়াতের বিরুদ্ধে, যার মানে তাদের ভেতরে পৌঁছে গিয়েছিল। তাবারী যারা আমাদের সাক্ষাতের আশা রাখে না বলতে বোঝেন, যারা আমাদের শাস্তিকে ভয় করে না, আমাদের কাছে ফেরার ব্যাপারে নিশ্চিত নয়, আর পুনরুত্থান মানে না।"
          },
          {
            "en": "Who asked? Qatada, quoted by both al-Qurtubi and al-Baghawi, says the mushriks of Makkah. Al-Baghawi adds a narrower report from Muqatil, that they were five men, and names them: Abdullah ibn Umayyah al-Makhzumi, al-Walid ibn al-Mughira, Mukriz ibn Hafs, Amr ibn Abdullah ibn Abi Qays al-Amiri, and al-As ibn Amir ibn Hashim. No chain is given for that list. The verse describes the men who said this and passes no verdict on anyone alive now.",
            "bn": "কে চেয়েছিল? কাতাদার কথা কুরতুবী আর বাগাভী দুজনেই আনেন, তিনি বলেন মাক্কার মুশরিকরা। বাগাভী মুকাতিলের আরেকটি সংকীর্ণ বর্ণনা যোগ করেন, তারা ছিল পাঁচজন, আর নামও বলেন, আবদুল্লাহ ইবনু উমাইয়া মাখযূমী, ওয়ালীদ ইবনুল মুগীরা, মুকরিয ইবনু হাফস, আমর ইবনু আবদুল্লাহ ইবনু আবী কায়স আমিরী আর আস ইবনু আমির ইবনু হাশিম। এই তালিকার কোনো সনদ দেওয়া হয়নি। আয়াত যারা এ কথা বলেছিল তাদেরই কথা বলছে, আজ বেঁচে থাকা কারো উপর কোনো রায় দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Thirty-Nine Words, One Root",
          "bn": "উনচল্লিশ শব্দ, একই ধাতু"
        },
        "p": [
          {
            "en": "The verse is thirty-nine words, leaving out the four pause marks printed in the line, and it splits cleanly: sixteen words carry the demand, twenty-three carry the ordered reply. The hinge between them is one root. Their imperative is baddil-hu, change it. The reply takes the very same verb into the first person, an ubaddila-hu, that I should change it, and sets ma yakunu li in front of it.",
            "bn": "আয়াতটিতে উনচল্লিশটি শব্দ, লাইনে ছাপা চারটি ওয়াকফ চিহ্ন বাদ দিয়ে গুনলে। ভাগটাও পরিষ্কার: ষোলো শব্দে দাবি, তেইশ শব্দে সেই জবাব, যা দিতে হুকুম করা হয়েছে। দুই ভাগকে জুড়ে রেখেছে একটিমাত্র ধাতু। তাদের হুকুম ছিল বাদ্দিলহু, এটা বদলে দাও। জবাবে সেই একই ক্রিয়া আসে নবীর নিজের মুখে, 'আমি' হয়ে: আন উবাদ্দিলাহু, অর্থাৎ আমি এটা বদলাব। আর তার আগে বসে মা ইয়াকূনু লী।"
          },
          {
            "en": "That phrase is the whole verse. It does not say I am unable. As-Sa'di reads it as it is not fitting for me and does not befit me. Then comes min tilqa'i nafsi, which at-Tabari renders min indi, from my own side. The restriction follows with in and illa: I follow nothing except what is revealed to me. And the last eight words give the reason, which is fear of the punishment of a tremendous Day.",
            "bn": "এই কথাটাই গোটা আয়াত। এখানে বলা হয়নি, আমি পারি না। সা'দী এর অর্থ করেন, এটা আমার জন্য উচিত নয়, আমাকে মানায়ও না। এরপর আসে মিন তিলক্বাই নাফসী, যার অর্থ তাবারী করেন মিন ইনদী, অর্থাৎ নিজের কাছ থেকে। এরপর ইন আর ইল্লা দিয়ে সীমা বাঁধা হয়, আমার কাছে যা ওয়াহী করা হয় তা ছাড়া আমি কিছুরই অনুসরণ করি না। আর শেষ আট শব্দে আসে কারণ, ভয়ানক এক দিনের শাস্তির ভয়।"
          },
          {
            "en": "At-Tabari glosses that Day with the words of 22:2: every nursing mother distracted from the child she nursed, every pregnant woman delivering what she carries, and the people seen as though drunk while they are not drunk. So the man asked to edit the Book answers by naming what he fears, and what he fears is not the men standing in front of him.",
            "bn": "সেই দিনটাকে তাবারী বোঝান ২২:২ আয়াতের কথায়, প্রতিটি দুধপানকারিণী তার দুধের শিশুকে ভুলে যাবে, প্রতিটি গর্ভবতী তার গর্ভের বোঝা নামিয়ে দেবে, আর মানুষকে দেখা যাবে মাতালের মতো, অথচ তারা মাতাল নয়। তাই কিতাব বদলে দেওয়ার দাবি যাঁকে করা হয়েছিল, তিনি জবাবে বলে দেন তিনি কাকে ভয় করেন; আর সেই ভয়ের নাম সামনে দাঁড়ানো লোকগুলো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Actually Asked",
          "bn": "তারা ঠিক কী চেয়েছিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi separates the two halves of the demand with a distinction worth keeping: changing this Qur'an cannot stand together with it, while bringing another may stand together with it. So two exits were offered, a second book beside this one or this one amended. Then he lists three readings of what the amendment meant, and names the holder of each.",
            "bn": "কুরতুবী দাবির দুই অংশকে আলাদা করেছেন, আর পার্থক্যটা মনে রাখার মতো। এই কুরআনকে বদলে দিলে এটি আর আগের মতো টিকে থাকে না; কিন্তু আরেকটা আনলে এটি পাশে থেকেই যেতে পারে। তাই তাঁর সামনে দুটি পথ রাখা হয়েছিল: এটির পাশে আরেকটি কিতাব, নয়তো এটিকেই কেটে-ছেঁটে নেওয়া। এরপর কুরতুবী সেই কাটাছেঁড়ার তিনটি ব্যাখ্যা সাজান, আর প্রত্যেকটি কার মত, তাও বলেন।"
          },
          {
            "en": "The first he gives to at-Tabari: that a verse of threat be turned into a verse of promise and a promise into a threat, the forbidden made lawful and the lawful forbidden. That reading is indeed in at-Tabari's own text. The second he gives to Ibn Isa: drop from the Qur'an what faults their gods and calls their judgement foolish. The third he gives to az-Zajjaj: drop what it says about the resurrection and the raising of the dead.",
            "bn": "প্রথমটি তিনি তোলেন তাবারীর নামে, ভয়ের আয়াতকে প্রতিশ্রুতির আয়াত বানানো হোক আর প্রতিশ্রুতির আয়াতকে ভয়ের, হারামকে হালাল আর হালালকে হারাম। এই ব্যাখ্যা সত্যিই তাবারীর নিজের লেখাতেই আছে। দ্বিতীয়টি তিনি তোলেন ইবনু ঈসার নামে, কুরআন থেকে তাদের মা'বুদদের দোষ ধরা আর তাদের বুদ্ধিকে বোকা বলার কথাগুলো বাদ দেওয়া হোক। তৃতীয়টি যাজ্জাজের নামে, পুনরুত্থান আর মৃতদের উঠানোর কথাগুলো বাদ দেওয়া হোক।"
          },
          {
            "en": "Al-Baghawi's report from Muqatil is the most concrete of all. They told the Prophet ﷺ that if he wanted them to believe him, he should bring a Qur'an with no abandoning of al-Lat, al-Uzza and Manat in it and no faulting of them, and if Allah had not sent that down, then say it yourself, from yourself. Or change it: put a verse of mercy where a verse of punishment stands. Belief was offered in exchange for an edit.",
            "bn": "মুকাতিল থেকে বাগাভীর বর্ণনাটাই সবচেয়ে খোলাসা। তারা নবী ﷺ-কে বলেছিল, আপনি যদি চান আমরা আপনাকে মানি, তবে এমন কুরআন আনুন যাতে লাত, উযযা আর মানাতের ইবাদত ছাড়ার কথা নেই, তাদের দোষ ধরার কথাও নেই; আর আল্লাহ তা না নামালে আপনি নিজের কাছ থেকেই বলে দিন। কিংবা এটিকেই বদলে দিন, শাস্তির আয়াতের জায়গায় রহমতের আয়াত বসিয়ে দিন। ঈমানের বদলে চাওয়া হয়েছিল কিছু কাটাছেঁড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Under Orders",
          "bn": "হুকুমের অধীন এক রাসূল"
        },
        "p": [
          {
            "en": "At-Tabari draws the conclusion in words the commentators share. Allah commanded His Prophet ﷺ to inform them that this is not his to do, that it belongs to One whose ruling is not turned back and whose decree is not reviewed, and that he himself is only a messenger conveying and a commanded man following. Ibn Kathir says it more briefly still: I am but a servant who receives commands, a Messenger conveying from Allah.",
            "bn": "তাবারী সিদ্ধান্তটা টানেন এমন ভাষায়, যা মুফাসসিরদের মধ্যে একরকম। আল্লাহ তাঁর নবী ﷺ-কে হুকুম দিলেন তাদের জানিয়ে দিতে যে কাজটা তাঁর হাতে নেই, তা এমন একজনের হাতে যাঁর হুকুম ফেরানো হয় না, যাঁর ফয়সালা নিয়ে পুনর্বিচার চলে না; আর তিনি নিজে শুধু পৌঁছে দেওয়া রাসূল আর হুকুম মেনে চলা একজন। ইবনু কাসীর কথাটা আরও ছোট করে বলেন, আমি তো হুকুমের অধীন এক বান্দা, আল্লাহর পক্ষ থেকে পৌঁছে দেওয়া এক রাসূল।"
          },
          {
            "en": "As-Sa'di presses on the manners of it. I am purely a messenger, he has the verse say, I have no say in the matter at all; I am a slave under orders. Then he turns it on the askers. This is the speech of the best of creation and his adab before his Lord's commands and revelation, so what of these men, who joined ignorance to wrongdoing and obstinacy, do they not fear the punishment of a tremendous Day?",
            "bn": "সা'দী জোর দেন এর আদবের দিকে। আয়াতের মুখে তিনি রাখেন, আমি নিছক একজন রাসূল, এই বিষয়ে আমার কোনো কর্তৃত্বই নেই; আমি হুকুমের অধীন এক বান্দা। এরপর তিনি কথাটা প্রশ্নকারীদের দিকে ঘুরিয়ে দেন। এ তো সৃষ্টির সেরা মানুষের কথা, নিজের রবের হুকুম আর ওয়াহীর সামনে তাঁর আদব; তাহলে এই লোকদের কী হবে, যারা মূর্খতার সঙ্গে যুলুম আর গোঁয়ার্তুমি মিলিয়েছে, তারা কি ভয়ানক দিনের শাস্তিকে ভয় করে না?"
          }
        ]
      },
      {
        "h": {
          "en": "The Abrogation Argument",
          "bn": "নাসখ নিয়ে যে দলিল"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a use some scholars make of this verse in usul: that the Book cannot be abrogated by the Sunnah, since Allah told him to say that changing it from himself was not his to do. Al-Qurtubi does not accept the inference and calls it far-fetched. His first reason is what the verse was about. The mushriks were asking for a Qur'an like this one in its composition, which was not in the Messenger's power, and they did not ask him to change a ruling while keeping the wording.",
            "bn": "কুরতুবী জানান, কিছু আলিম উসূলে এই আয়াত থেকে একটি কথা বের করেন: সুন্নাহ দিয়ে কিতাবের নাসখ হয় না, কারণ আল্লাহ তাঁকে বলতে বলেছেন, নিজের পক্ষ থেকে এটি বদলানো তাঁর কাজ নয়। কুরতুবী এই দলিল মানেন না; বলেন, এটা অনেক টেনে আনা কথা। তাঁর প্রথম কারণ, আয়াতটি কোন প্রসঙ্গে এসেছে। মুশরিকরা চাইছিল গঠনে এই কুরআনের মতো আরেকটি কুরআন, যা রাসূল ﷺ এর সাধ্যে ছিল না। শব্দ ঠিক রেখে শুধু হুকুম বদলাতে তারা বলেনি।"
          },
          {
            "en": "His second reason goes to what the Prophet ﷺ says: when it is revelation it is not from himself at all but from Allah, so it is not the case of a man amending a text of his own accord. The disagreement is left standing with both sides named, and 2:106 is where the changing is spoken of as Allah's own act, no verse withdrawn or made forgotten except that He brings one better than it or like it.",
            "bn": "তাঁর দ্বিতীয় কারণ নবী ﷺ এর কথার স্বরূপ নিয়ে। সেই কথা যখন ওয়াহী, তখন তা তাঁর নিজের কাছ থেকে নয় বরং আল্লাহর কাছ থেকে; কাজেই এটি নিজের ইচ্ছায় কোনো মানুষের লেখা সংশোধনের মামলা নয়। মতভেদটা দুই পক্ষের নাম নিয়েই রেখে দেওয়া হল, আর ২:১০৬ আয়াতই সেই জায়গা যেখানে বদলানোটা আল্লাহর নিজের কাজ হিসেবে আসে, কোনো আয়াত তিনি রহিত করেন না বা ভুলিয়ে দেন না, যদি না তার চেয়ে উত্তম বা তার সমান কিছু আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Eight Words",
          "bn": "হুবহু আট শব্দ"
        },
        "p": [
          {
            "en": "The eight words that close this verse close two others. 6:15 and 39:13 are that sentence with qul in front of it, and the two are word for word the same: say, indeed I fear, if I should disobey my Lord, the punishment of a tremendous Day. 6:15 has its own entry in this module and is not retold here. What the repetition shows is that the answer to a demand for an edited revelation and the answer to pressure to worship otherwise are one answer.",
            "bn": "যে আট শব্দে এই আয়াত শেষ হয়, সেই আট শব্দেই শেষ হয় আরও দুটি আয়াত। ৬:১৫ আর ৩৯:১৩ সেই বাক্যই, সামনে শুধু কুল বসানো, আর দুটি আয়াত অক্ষরে অক্ষরে এক, বল, আমি আমার রবের নাফরমানি করলে ভয়ানক এক দিনের শাস্তির ভয় করি। ৬:১৫ আয়াতের আলোচনা এই মডিউলে আলাদা করেই আছে, তাই এখানে আর বলা হচ্ছে না। বারবার আসা থেকে যা বোঝা যায়, কাটাছেঁড়া করা ওয়াহীর দাবির জবাব আর অন্য কিছুর ইবাদত করার চাপের জবাব একটাই।"
          },
          {
            "en": "Two further verses guard the same door from the other side. 17:73 says they were about to tempt him away from what was revealed to him so that he would invent something else about Allah, and 17:74 says that had He not made him firm he would almost have inclined to them a little. 69:44-46 state what an invention would have cost: We would have seized him by the right hand, then cut from him the aorta. The editing was neither permitted nor survivable.",
            "bn": "আরও দুটি আয়াত একই দরজা অন্য দিক থেকে পাহারা দেয়। ১৭:৭৩ আয়াত বলছে, তারা তো চেয়েছিল তাঁকে ওহির পথ থেকে সরিয়ে আনতে, যাতে তিনি আল্লাহর নামে অন্য কিছু বানিয়ে বলেন; আর ১৭:৭৪ আয়াত বলছে, তিনি তাঁকে অবিচল না রাখলে তিনি অল্প হলেও তাদের দিকে ঝুঁকে পড়তেন। ৬৯:৪৪-৪৬ আয়াত বলে দেয় বানিয়ে বলার দাম কী হত, আমরা তাঁকে ডান হাত ধরে ধরতাম, তারপর তাঁর জীবন-ধমনি কেটে দিতাম। কাটাছেঁড়ার অনুমতিও ছিল না, সেটি করে বেঁচে থাকার উপায়ও ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Heraclius Was Told",
          "bn": "হিরাক্লিয়াসকে যা বলা হয়েছিল"
        },
        "p": [
          {
            "en": "None of the commentaries consulted attaches a prophetic narration to this verse itself. Ibn Kathir brings one under the verse that follows, where the argument becomes: I stayed among you a lifetime before this, will you not reason? What he brings is Heraclius questioning Abu Sufyan, which stands in Sahih al-Bukhari 7, narrated by Abdullah ibn Abbas (RA) from Abu Sufyan himself.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই আয়াতের সঙ্গে নবীজি ﷺ এর কোনো হাদিস জোড়ে না। ইবনু কাসীর একটি হাদিস আনেন পরের আয়াতের নিচে, যেখানে দলিলটা দাঁড়ায়, এর আগে তো আমি তোমাদের মধ্যেই জীবন কাটিয়েছি, তবু বুঝবে না? তিনি যা আনেন তা হিরাক্লিয়াসের আবু সুফিয়ানকে করা জিজ্ঞাসাবাদ, আর সেটি আছে সহীহ বুখারীর ৭ নম্বর হাদিসে, আবদুল্লাহ ইবনু আব্বাস (রাঃ) আবু সুফিয়ানের মুখ থেকেই যা বর্ণনা করেছেন।"
          },
          {
            "en": "One exchange in it is the one Ibn Kathir wants. Heraclius asked whether they had ever accused him of lying before he said what he said, and Abu Sufyan answered no. Heraclius then said that he wondered how a man who does not lie about people could lie about Allah. Abu Sufyan adds, in the same hadith, that had he not feared his companions would report him a liar, he would not have told the truth about the Prophet ﷺ. The testimony is the enemy's own.",
            "bn": "এর ভেতরের একটি কথা-চালাচালিই ইবনু কাসীরের দরকার। হিরাক্লিয়াস জিজ্ঞেস করেন, এই দাবি করার আগে তোমরা কখনো তাঁকে মিথ্যা বলার দোষ দিয়েছ কি; আবু সুফিয়ান বলেন, না। তখন হিরাক্লিয়াস বলেন, যে মানুষ মানুষের নামে মিথ্যা বলে না, সে আল্লাহর নামে মিথ্যা বলবে কী করে, তা তিনি ভেবে পান না। একই হাদিসে আবু সুফিয়ান নিজেই বলছেন, সঙ্গীরা তাঁকে মিথ্যাবাদী বলে ফাঁস করে দেবে এই ভয় না থাকলে তিনি নবী ﷺ এর ব্যাপারে সত্যটা বলতেন না। সাক্ষ্যটা শত্রুর নিজের মুখের।"
          }
        ]
      },
      {
        "h": {
          "en": "Editing by Skipping Verses",
          "bn": "আয়াত এড়িয়ে যাওয়াও বদলানো"
        },
        "p": [
          {
            "en": "Nobody today asks for a different Qur'an in those words. The editing happens by selection instead. A verse about wealth is read quickly, a verse about the tongue is heard as advice for other people, and a ruling that would cost something stays an open question for years. Al-Qurtubi's gloss on the fear closes that exit too: I fear, if I disobeyed my Lord, means if I differed by changing and altering it, or by leaving off acting on it.",
            "bn": "আজ কেউ ওই ভাষায় অন্য কুরআন চায় না। কাটাছেঁড়াটা হয় বেছে নেওয়ার মধ্য দিয়ে। সম্পদ নিয়ে আসা আয়াত দ্রুত পড়ে ফেলা হয়, জিভ নিয়ে আসা আয়াত শোনা হয় অন্যদের জন্য উপদেশ হিসেবে, আর যে হুকুম মানতে গেলে কিছু খরচ হয়, সেটি বছরের পর বছর আলোচনার বিষয় হয়ে পড়ে থাকে। ভয়ের ব্যাখ্যায় কুরতুবী এই রাস্তাটাও বন্ধ করে দেন, আমি আমার রবের নাফরমানি করলে ভয় করি, মানে বদলে-পাল্টে দিয়ে বিরোধিতা করলে, কিংবা সেটির উপর আমল ছেড়ে দিয়ে।"
          },
          {
            "en": "So the second half of that gloss is the one to carry away. Changing the text is available to nobody; abandoning the practice is available to everybody, and the verse puts both under one word, disobedience. The man to whom the revelation came said in public that he had no right to soften a single line of it. A reader who edits by skipping is claiming a right the Messenger ﷺ said was not his.",
            "bn": "তাই এই ব্যাখ্যার দ্বিতীয় অংশটাই সঙ্গে নেওয়ার মতো। লেখাটা বদলানোর সুযোগ কারো নেই; আমল ছেড়ে দেওয়ার সুযোগ সবারই আছে, আর আয়াত দুটোকেই এক শব্দের নিচে রাখে, নাফরমানি। যাঁর কাছে ওয়াহী এসেছিল, তিনি সবার সামনে বলেছেন, এর একটি লাইন নরম করার অধিকারও তাঁর নেই। আর যে পাঠক এড়িয়ে গিয়ে কাটাছেঁড়া করে, সে এমন অধিকার দাবি করে, যা রাসূল ﷺ বলেছেন তাঁরই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions From the Demand",
          "bn": "এই দাবির ভেতর থেকে প্রশ্ন"
        },
        "p": [
          {
            "en": "Four to sit with. Which verses do I pass over quickly, and what is it in them that I am getting away from? When the Qur'an says something I do not like, do I look first for a reading that softens it? If the power to remove one command from the Book had been handed to me, is there one I would have reached for? And what have I heard from it plainly and kept treating as an open question?",
            "bn": "চারটি প্রশ্ন নিয়ে বসুন। কোন আয়াতগুলো আমি দ্রুত পার করে দিই, আর সেগুলোর ভেতরে আসলে কী থেকে আমি সরে থাকি? কুরআন এমন কিছু বললে যা আমার পছন্দ নয়, আমি কি আগে এমন ব্যাখ্যা খুঁজি যা কথাটা নরম করে দেয়? কিতাব থেকে কোনো একটি হুকুম তুলে দেওয়ার ক্ষমতা আমার হাতে দেওয়া হলে, এমন কোনো হুকুম আছে যেখানে আমি হাত বাড়াতাম? আর কোন কথাটা আমি একেবারে স্পষ্ট শুনেছি, তবু আজও আলোচনার বিষয় বানিয়ে রেখেছি?"
          },
          {
            "en": "One more, from as-Sa'di's turn in the argument. The best of creation was made to say out loud that changing it was not his to do. If that was his standing before the revelation, what is mine? Ask that the next time a verse asks for something expensive, and answer it before going to look for an interpretation.",
            "bn": "আরও একটি প্রশ্ন, সা'দী যেভাবে কথাটা ঘুরিয়ে দিয়েছেন সেখান থেকে। সৃষ্টির সেরা মানুষকে মুখ ফুটে বলতে বলা হল, এটি বদলানো তাঁর হাতে নেই। ওয়াহীর সামনে তাঁর অবস্থান যদি এই হয়, আমার অবস্থান কী? পরেরবার কোনো আয়াত যখন দামি কিছু চেয়ে বসবে, তখন এই প্রশ্নটা করুন, আর ব্যাখ্যা খুঁজতে যাওয়ার আগেই জবাব দিন।"
          }
        ]
      }
    ]
  },
  "10:17": {
    "sections": [
      {
        "h": {
          "en": "A Lifetime, Then a Question",
          "bn": "এক জীবন, তারপর এক প্রশ্ন"
        },
        "p": [
          {
            "en": "Fa-man azlamu: so who does greater wrong? The opening fa ties this verse to the two before it. In 10:15 those who do not hope to meet Allah asked for a Qur'an other than this one, or a changed one, and the Prophet ﷺ was told to answer that he follows only what is revealed to him. In 10:16 he was given a second answer: had Allah willed, he would not have recited it to them, and he had lived among them a lifetime before it. Will you not reason?",
            "bn": "ফামান আযলামু: তবে কে বেশি যালিম? শুরুর ফা অক্ষরটি এ আয়াতকে আগের দুটি আয়াতের সঙ্গে বেঁধে দেয়। ১০:১৫ আয়াতে যারা আল্লাহর সাক্ষাতের আশা রাখে না, তারা দাবি করেছিল এ কুরআন বাদ দিয়ে অন্য কুরআন আনতে, নয়তো এটাকেই বদলে দিতে। নবী ﷺ-কে জবাব দিতে বলা হয়েছিল: আমার কাছে যা ওহি আসে, আমি শুধু তারই অনুসরণ করি। ১০:১৬ আয়াতে এল দ্বিতীয় জবাব। আল্লাহ চাইলে আমি তোমাদের এটা পড়ে শোনাতাম না। এর আগে আমি তো তোমাদের মাঝে গোটা একটা জীবন কাটিয়েছি। তবু কি তোমরা বুঝবে না?"
          },
          {
            "en": "At-Tabari reads 10:17 as the next thing the Prophet ﷺ is told to say, and he names the audience: say to these polytheists who ascribed what you brought them from your Lord to lying. So the charge on the table is forgery. The verse does not answer it with a protest of innocence, which 10:16 has already supplied. It answers with a question about who, in this quarrel, is the one doing wrong, and it leaves the listener to work out where he stands.",
            "bn": "তাবারী ১০:১৭-কে পড়েন নবী ﷺ-কে দেওয়া পরের কথাটি হিসেবে, আর শ্রোতাদেরও তিনি চিনিয়ে দেন। বলুন এই মুশরিকদের, রবের কাছ থেকে আপনি যা এনেছেন, তাকে যারা মিথ্যা বলে চালিয়েছে। অভিযোগটা তাহলে জালিয়াতির। নির্দোষ হওয়ার দাবি তো ১০:১৬ আয়াতেই এসে গেছে, এ আয়াত আর সে পথে যায় না। জবাব আসে একটি প্রশ্ন হয়ে: এই বিবাদে আসল যালিম কে? নিজে কোথায় দাঁড়িয়ে আছে, সেটা শ্রোতাকেই খুঁজে নিতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fourteen Words, Two Falsifications",
          "bn": "চৌদ্দ শব্দে দুই রকম মিথ্যা"
        },
        "p": [
          {
            "en": "The verse runs to fourteen Arabic words, and it is built as a question that is not really asking. Al-Qurtubi calls it an interrogative carrying the sense of denial: nobody is more unjust than whoever invents a lie about Allah. The Muyassar states it the same way, as a flat negative. At-Tabari glosses azlam with two phrases: which creature goes further in transgression, and which puts his speech more completely out of its proper place. That second phrase is the old sense of zulm, setting a thing where it does not belong.",
            "bn": "আয়াতটি আরবিতে চৌদ্দ শব্দের। গড়ন প্রশ্নের, কিন্তু আসলে কিছু জানতে চাওয়া হচ্ছে না। কুরতুবী একে বলেন অস্বীকৃতির অর্থে প্রশ্ন: আল্লাহর নামে যে মিথ্যা বানায়, তার চেয়ে বড় যালিম কেউ নেই। মুয়াসসারও কথাটা বলে সোজা না-বাচক বাক্যে। আযলাম শব্দের ব্যাখ্যায় তাবারী দুটি কথা বলেন। কোন সৃষ্টি সীমালঙ্ঘনে এর চেয়ে বেশি এগোয়? আর কে নিজের কথাকে এর চেয়ে বেশি বেজায়গায় বসায়? দ্বিতীয় কথাটিই যুলুমের পুরোনো অর্থ: কোনো জিনিসকে তার জায়গা থেকে সরিয়ে ভুল জায়গায় রাখা।"
          },
          {
            "en": "The root k-dh-b appears twice. Iftara 'ala Allahi kadhiban: he forged a lie against Allah. Kadhdhaba bi-ayatihi: he called His signs a lie. The first says Allah said what He did not say; the second says Allah did not say what He did say. Between them they close both doors through which revelation is falsified, adding to it and subtracting from it. Ma'arif al-Qur'an frames the verse in just those terms: attributing to Allah a statement that was not His Word, or denying what actually was, are crimes deserving severe punishment.",
            "bn": "ক-য-ব ধাতুটি এখানে আসে দুবার। ইফতারা আলাল্লাহি কাযিবান: সে আল্লাহর নামে মিথ্যা বানিয়েছে। কাযযাবা বিআয়াতিহি: সে তাঁর আয়াতকে মিথ্যা বলেছে। প্রথমজন বলে, আল্লাহ এমন কথা বলেছেন যা তিনি বলেননি। দ্বিতীয়জন বলে, আল্লাহ যা বলেছেন তা তিনি বলেননি। ওহিকে বিকৃত করার দুটো পথই এতে বন্ধ হয়ে যায়: বাড়িয়ে দেওয়া আর কমিয়ে ফেলা। মাআরিফুল কুরআন আয়াতটিকে ঠিক এভাবেই দেখে। আল্লাহর কথা নয় এমন কিছু তাঁর নামে চালানো, আর যা সত্যিই তাঁর কথা তা অস্বীকার করা, দুটোই কঠিন শাস্তির যোগ্য অপরাধ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Accusation Lands Twice",
          "bn": "অভিযোগ ফিরে আসে দুবার"
        },
        "p": [
          {
            "en": "At-Tabari makes the turn explicit. Having glossed the question, he puts into the Prophet's mouth the reply it implies: say to them, what you have ascribed to me is no more astonishing than your own lying about your Lord, your inventing against Him, and your denial of His signs. The people who accused him of the first wrong were, on this reading, committing it themselves in what they said about Allah, and committing the second as well by rejecting what he recited. The charge they threw at him comes back to them on both counts.",
            "bn": "তাবারী মোড়টা স্পষ্ট করে দেন। প্রশ্নের ব্যাখ্যা দেওয়ার পর প্রশ্নের ভেতরের জবাবটা তিনি নবী ﷺ-এর মুখে তুলে দেন। ওদের বলুন, তোমরা আমার ঘাড়ে যা চাপিয়েছ, তা তোমাদের নিজেদের কাজের চেয়ে বেশি আশ্চর্যের নয়। তোমরাই তো রবের নামে মিথ্যা বলো, তাঁর উপর অপবাদ বানাও, তাঁর আয়াতকে মিথ্যা বলো। এ পাঠ অনুযায়ী যারা তাঁকে প্রথম অপরাধে অভিযুক্ত করেছিল, আল্লাহ সম্পর্কে নিজেদের কথায় তারা নিজেরাই সে অপরাধ করছিল। তিনি যা পড়ে শোনাতেন তা প্রত্যাখ্যান করে দ্বিতীয়টাও করছিল। ছুড়ে দেওয়া অভিযোগ দুই দিক থেকেই ওদের কাছে ফিরে আসে।"
          },
          {
            "en": "As-Sa'di sets the two halves side by side as a choice his hearers cannot escape. If I were making it up, he has the Prophet ﷺ say, I would be the most unjust of people, success would have slipped from me, and my condition would not have stayed hidden from you. But I brought you the signs of Allah and you denied them, so the wrong has fastened on you. Whichever way the verse is read, it lands on somebody; there is no version of it in which both parties walk away innocent.",
            "bn": "সা'দী দুই অংশকে পাশাপাশি রাখেন, যেন শ্রোতার সামনে এমন দুটি পথ, যার বাইরে যাওয়ার উপায় নেই। তাঁর ব্যাখ্যায় নবী ﷺ যেন বলছেন: আমি বানিয়ে বললে মানুষের মধ্যে আমিই হতাম সবচেয়ে বড় যালিম, সফলতা আমার হাতছাড়া হতো, আর আমার আসল অবস্থা তোমাদের কাছে গোপন থাকত না। কিন্তু আমি তোমাদের কাছে আল্লাহর আয়াত এনেছি, আর তোমরা তা মিথ্যা বলেছ। কাজেই যুলুম তোমাদের ঘাড়েই চেপেছে। আয়াতটা যেভাবেই পড়া হোক, দায় কারও না কারও উপর পড়েই। দুই পক্ষই নির্দোষ থেকে যাবে, এমন কোনো পাঠ এতে নেই।"
          },
          {
            "en": "Al-Qurtubi arrives at the same two-sided reading. Nobody is more unjust, he writes, than whoever invents the lie against Allah, alters His speech and attributes to Him something He did not send down; and likewise nobody is more unjust than you, when you reject the Qur'an, invent the lie against Allah and say this is not His speech. On his reading the deniers fall under both halves at once, since saying of revelation that it is not Allah's speech is, for him, itself a lie told about Allah.",
            "bn": "কুরতুবীও পৌঁছান এই দুই-দিকের পাঠে। তিনি লেখেন, তার চেয়ে বড় যালিম কেউ নেই, যে আল্লাহর নামে মিথ্যা বানায়, তাঁর কালাম বদলে দেয়, আর তিনি যা নাযিল করেননি তা তাঁর নামে জুড়ে দেয়। তেমনি তোমাদের চেয়ে বড় যালিমও কেউ নেই, যখন তোমরা কুরআন অস্বীকার করো, আল্লাহর নামে মিথ্যা বানাও আর বলো, এটা তাঁর কালাম নয়। তাঁর পাঠে অস্বীকারকারীরা একসঙ্গে দুই অংশেরই আওতায় পড়ে। কারণ ওহি সম্পর্কে 'এটা আল্লাহর কালাম নয়' বলাটাই তাঁর দৃষ্টিতে আল্লাহর নামে এক মিথ্যা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Words, Aimed at Whom",
          "bn": "কার কথা, কাকে লক্ষ্য করে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a difference over whose words these are. His own running gloss treats the verse as one of the things the Messenger ﷺ was commanded to say to them, which matches at-Tabari's framing. Then, under the formula it is said, he gives the other view: that this is Allah's own speech, opening afresh. Under the same formula he records a second difference, over the two halves: that the inventor is the polytheist, and the denier of the signs is the People of the Book. He reports both views and argues neither.",
            "bn": "এ কথাগুলো কার মুখের, তা নিয়ে কুরতুবী একটি মতভেদ উল্লেখ করেন। তাঁর নিজের ধারাবাহিক ব্যাখ্যায় আয়াতটি সেই কথাগুলোর একটি, যা ওদের বলার জন্য রাসূল ﷺ-কে আদেশ করা হয়েছিল। তাবারীর ব্যাখ্যার সঙ্গে এটি মেলে। তারপর 'বলা হয়েছে' কথাটি দিয়ে তিনি আনেন অন্য মত: এটা শুরু থেকেই আল্লাহর নিজের বাণী। একই ভঙ্গিতে তিনি দুই অংশ নিয়ে আরেকটি মতভেদও জানান। কেউ বলেছেন, মিথ্যা রচনাকারী হলো মুশরিক, আর আয়াত অস্বীকারকারী আহলে কিতাব। দুটো মতই তিনি বর্ণনা করেন, কোনোটির পক্ষে যুক্তি দেন না।"
          },
          {
            "en": "The other commentators each give the two halves a particular content. Al-Baghawi says the inventor of a lie is whoever claims that Allah has a partner or a child, and the denier of His signs is whoever denies Muhammad ﷺ and the Qur'an. At-Tabari widens the signs to His proofs, His messengers and the verses of His Book. Ibn Kathir reads the first half as the false claim to prophethood itself: a man who speaks falsely of Allah and claims that Allah sent him, when it was not so.",
            "bn": "বাকি তাফসীরকারেরা দুই অংশের প্রত্যেকটিতে নির্দিষ্ট বিষয় বসান। বাগাভী বলেন, মিথ্যা রচনাকারী সে, যে দাবি করে আল্লাহর শরীক আছে বা সন্তান আছে। আর আয়াত অস্বীকারকারী সে, যে মুহাম্মাদ ﷺ ও কুরআনকে অস্বীকার করে। তাবারী আয়াতের অর্থ আরও বড় করে দেখেন: আল্লাহর প্রমাণসমূহ, তাঁর রাসূলগণ আর তাঁর কিতাবের আয়াত। ইবন কাসীর প্রথম অংশকে পড়েন নবুওয়াতের মিথ্যা দাবি হিসেবে। সে আল্লাহর নামে মিথ্যা বলে আর দাবি করে, আল্লাহ তাকে পাঠিয়েছেন, অথচ আসলে তা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Success Withheld From the Guilty",
          "bn": "অপরাধীর ভাগে সফলতা নেই"
        },
        "p": [
          {
            "en": "Innahu la yuflihu al-mujrimun: indeed, the guilty will not succeed. The clause is stated as a rule, and at-Tabari places it on the farthest horizon. Those who committed the crime of disbelief in this world, he says, will not prosper on the Day of Resurrection when they meet their Lord, and will not attain success. His phrase for the guilty, alladhina ijtaramu al-kufr, keeps the root of al-mujrimun, j-r-m: they are the ones who took disbelief upon themselves as their crime.",
            "bn": "ইন্নাহু লা ইউফলিহুল মুজরিমূন: নিশ্চয়ই অপরাধীরা সফল হয় না। বাক্যটি এসেছে একটি নিয়ম হিসেবে, আর তাবারী একে রাখেন সবচেয়ে দূরের দিগন্তে। তিনি বলেন, দুনিয়ায় যারা কুফরের অপরাধ করেছে, কিয়ামতের দিন রবের সঙ্গে সাক্ষাতের সময় তারা কামিয়াব হবে না, সফলতার নাগাল পাবে না। অপরাধীদের বোঝাতে তিনি যে কথা বলেন, আল্লাযীনাজতারামুল কুফর, তাতে মুজরিমূন শব্দের জ-র-ম ধাতুটাই থেকে যায়। অর্থাৎ এরা সেই লোক, যারা কুফরকে নিজেদের অপরাধ হিসেবে কাঁধে তুলে নিয়েছে।"
          },
          {
            "en": "The shorter commentaries word the clause differently. Al-Baghawi: the polytheists will not be saved. The Muyassar: whoever denied the prophets and messengers of Allah will not prosper, and they will not attain success. As-Sa'di, still speaking in the Prophet's voice, adds a nearer horizon: your affair is bound to dwindle, and you will not attain success for as long as you remain so. That closing condition matters. The door he describes stays shut only while they stay where they are. The verdict is on a condition, not on a name.",
            "bn": "ছোট তাফসীরগুলো বাক্যটি বলে ভিন্ন ভিন্ন শব্দে। বাগাভী: মুশরিকরা মুক্তি পাবে না। মুয়াসসার: যে আল্লাহর নবী ও রাসূলদের অস্বীকার করেছে, সে কামিয়াব হবে না, সফলতার নাগাল পাবে না। সা'দী নবী ﷺ-এর জবানিতেই আরেকটি কাছের দিগন্ত যোগ করেন: তোমাদের ব্যাপারটা ক্ষয়ে যাবেই, আর যতদিন তোমরা এ অবস্থায় থাকবে, ততদিন সফলতা পাবে না। শেষের শর্তটা গুরুত্বপূর্ণ। তাঁর বর্ণিত দরজা বন্ধ থাকে কেবল ততক্ষণ, যতক্ষণ তারা যেখানে আছে সেখানেই থাকে। রায়টা একটা অবস্থার উপর, কোনো নামের উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question Elsewhere in the Mushaf",
          "bn": "মুসহাফের অন্য জায়গায় এই প্রশ্ন"
        },
        "p": [
          {
            "en": "The question man azlamu mimman recurs across the Qur'an, and its wording shifts. 6:21 stands closest to this verse: the same words after an opening wa instead of fa, ending la yuflihu az-zalimun, the wrongdoers will not succeed, where this verse has al-mujrimun, the guilty. That word had just been used in 10:13: thus do We recompense the criminal people. 7:37 opens with the same first ten words as this verse, fa included, and then turns to the hour of death, when Our messengers come to take them and ask where are those you used to call on besides Allah.",
            "bn": "মান আযলামু মিম্মান, এই প্রশ্ন কুরআনে বারবার আসে, তবে শব্দ বদলায়। এ আয়াতের সবচেয়ে কাছের আয়াত ৬:২১। শুরুতে ফা-এর জায়গায় ওয়া, বাকি শব্দ একই। শেষে আছে লা ইউফলিহুয যালিমূন, যালিমরা সফল হয় না। এখানে সেই জায়গায় আছে আল-মুজরিমূন, অপরাধীরা। শব্দটি একটু আগে ১০:১৩ আয়াতে এসেছে: এভাবেই আমি অপরাধী জাতিকে প্রতিফল দিই। ৭:৩৭ শুরু হয় এ আয়াতের প্রথম দশটি শব্দ দিয়েই, ফা-সহ। তারপর আয়াতটি চলে যায় মৃত্যুর মুহূর্তে। জান কবজ করতে আমার ফেরেশতারা এসে জিজ্ঞেস করে, আল্লাহকে ছেড়ে যাদের ডাকতে, তারা কোথায়?"
          },
          {
            "en": "Others vary it. 11:18 asks only about whoever invents a lie against Allah, and says such people will be presented before their Lord. 29:68 has the truth in place of the signs: or denies the truth when it has come to him. 39:32 uses a different verb for the first wrong, kadhaba 'ala Allah, lied against Allah, and pairs it with denying the truth when it came. Near the end of his comment Ibn Kathir cites 6:93, which names forms of the lie: saying it has been revealed to me when nothing was, and saying I will send down the like of what Allah sent down.",
            "bn": "অন্য আয়াতগুলোতে এর রূপ কিছুটা বদলায়। ১১:১৮ আয়াতে প্রশ্ন কেবল আল্লাহর নামে মিথ্যা রচনাকারীকে নিয়ে, আর বলা হয়েছে এদের রবের সামনে হাজির করা হবে। ২৯:৬৮ আয়াতে আয়াতের জায়গায় এসেছে সত্য: অথবা সত্য তার কাছে আসার পর যে তা মিথ্যা বলে। ৩৯:৩২ আয়াতে প্রথম অপরাধের জন্য ভিন্ন ক্রিয়া, কাযাবা আলাল্লাহ, আল্লাহর নামে মিথ্যা বলল। সঙ্গে আছে সত্য আসার পর তা অস্বীকার করা। আলোচনার শেষ দিকে ইবন কাসীর ৬:৯৩ উদ্ধৃত করেন। সেখানে এ মিথ্যার কয়েকটি রূপের নাম আছে: কিছুই ওহি না এলেও বলা, আমার কাছে ওহি এসেছে। আর বলা, আল্লাহ যা নাযিল করেছেন, আমিও তেমন নাযিল করব।"
          }
        ]
      },
      {
        "h": {
          "en": "Mid-Morning Beside Midnight",
          "bn": "সকালের রোদ আর মাঝরাত"
        },
        "p": [
          {
            "en": "Ibn Kathir is the one commentator here who turns to history, and he does so to make a point about evidence. Such a claim, he argues, cannot stay hidden even from the dull-witted, so how could its maker be confused with the prophets? Whoever makes it, truthfully or falsely, Allah sets up proofs around him, of his integrity or his corruption, clearer than the sun. He names Musaylima, Sajah and al-Aswad al-Ansi, and says that for anyone who saw both men, the difference between Muhammad ﷺ and Musaylima was plainer than that between mid-morning and the middle of a pitch-black night.",
            "bn": "এখানে একমাত্র ইবন কাসীরই ইতিহাসের দিকে যান, আর যান প্রমাণ নিয়ে একটা কথা বোঝাতে। তাঁর যুক্তি, এমন দাবি স্থূলবুদ্ধির মানুষের কাছেও লুকিয়ে থাকে না। তাহলে দাবিদারকে নবীদের সঙ্গে গুলিয়ে ফেলা যাবে কী করে? দাবি সত্য হোক বা মিথ্যা, আল্লাহ দাবিদারের চারপাশে তার সততা বা পাপাচারের এমন প্রমাণ দাঁড় করিয়ে দেন, যা সূর্যের চেয়েও স্পষ্ট। তিনি মুসাইলামা, সাজাহ ও আসওয়াদ আনসীর নাম নেন। তিনি বলেন, যে দুজনকেই দেখেছে, তার কাছে মুহাম্মাদ ﷺ আর মুসাইলামার পার্থক্য ছিল সকালের রোদ আর ঘুটঘুটে অন্ধকার মাঝরাতের পার্থক্যের চেয়েও স্পষ্ট।"
          },
          {
            "en": "He brings witnesses for that plainness, none of them a report about this verse's revelation. The first is Abdullah ibn Salam (RA), whose words in Jami' at-Tirmidhi 2485 run: when the Messenger of Allah ﷺ came to al-Madinah, the people rushed to him, and it was said the Messenger of Allah has come. I came among the people to look at him, and when I saw his face clearly, I knew that his face was not the face of a liar. The first thing he said was: O people, spread the salam, feed others, and pray while people sleep; you will enter Paradise in peace. At-Tirmidhi grades it sahih.",
            "bn": "এই স্পষ্টতার পক্ষে তিনি কয়েকজন সাক্ষী আনেন। তাদের কারও কথাই এ আয়াত নাযিলের ঘটনা নয়। প্রথমজন আবদুল্লাহ ইবন সালাম (রাঃ)। জামি তিরমিযী ২৪৮৫-এ তাঁর কথা এরকম: রাসূলুল্লাহ ﷺ মদীনায় এলে লোকেরা তাঁর দিকে ছুটে গেল, আর বলাবলি হলো, রাসূলুল্লাহ এসেছেন। তাঁকে দেখতে আমিও লোকদের সঙ্গে গেলাম। যখন তাঁর চেহারা ভালো করে দেখলাম, বুঝলাম এ চেহারা কোনো মিথ্যুকের চেহারা নয়। তিনি প্রথম যে কথা বললেন তা হলো: হে লোকসকল, সালাম ছড়িয়ে দাও, খাবার খাওয়াও, আর মানুষ যখন ঘুমিয়ে থাকে তখন নামায পড়ো। শান্তির সঙ্গে জান্নাতে প্রবেশ করবে। তিরমিযী একে সহীহ বলেছেন।"
          },
          {
            "en": "The second is an anecdote Ibn Kathir introduces only with they mentioned, without a chain. Amr ibn al-As, before he embraced Islam, visited Musaylima, a friend from the days of ignorance, and was asked what had lately been revealed to his companion. Amr recited Surat al-'Asr. Musaylima thought for a while, produced some lines about a wabr, a small desert animal, its two ears and its chest, and asked his opinion. By Allah, Amr answered, you know that I know you are lying. Ibn Kathir's conclusion: if a man still in his idolatry could tell the two apart, what of people of insight?",
            "bn": "দ্বিতীয়টি একটি ঘটনা, যা ইবন কাসীর আনেন শুধু 'লোকেরা উল্লেখ করেছে' বলে, কোনো সনদ ছাড়া। আমর ইবনুল আস তখনো ইসলাম গ্রহণ করেননি। জাহিলিয়াতের দিনের বন্ধু মুসাইলামার কাছে তিনি গেলে মুসাইলামা জানতে চাইল, ইদানীং তোমাদের সঙ্গীর উপর কী নাযিল হয়েছে? আমর সূরা আসর পড়ে শোনালেন। মুসাইলামা কিছুক্ষণ ভেবে ওয়াবর নামের ছোট এক মরু-প্রাণী নিয়ে কয়েকটা চরণ বানাল, তার দুটো কান আর বুক নিয়ে, তারপর আমরের মত চাইল। আমর বললেন, আল্লাহর কসম, তুমি ভালোই জানো যে আমি জানি তুমি মিথ্যা বলছ। ইবন কাসীরের সিদ্ধান্ত: শিরকে থাকা অবস্থায় একজন মানুষই যদি দুজনের পার্থক্য ধরতে পারে, তবে অন্তর্দৃষ্টির মানুষদের কথা কী বলব?"
          }
        ]
      },
      {
        "h": {
          "en": "A Question to Turn Inward",
          "bn": "প্রশ্নটা নিজের দিকে ফেরান"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers people who called a truthful man a forger, and it describes what the text describes: the gravest wrong, and a verdict of no success on those who persist in it. It licenses nothing against any living person or community. It gives no one the standing to brand a neighbour, a scholar he disagrees with, or a whole people as liars against Allah on its strength. The men Ibn Kathir names are figures of history whom he judged by evidence; the verse itself names no one.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এক সত্যবাদী মানুষকে যারা জালিয়াত বলেছিল, আয়াতটি তাদের জবাব। পাঠ যা বর্ণনা করে, আয়াত তা-ই বর্ণনা করে: সবচেয়ে বড় যুলুম, আর তাতে যারা অটল থাকে তাদের ব্যর্থতার রায়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এর জোরে প্রতিবেশীকে, দ্বিমত আছে এমন কোনো আলেমকে, কিংবা গোটা কোনো জাতিকে আল্লাহর নামে মিথ্যাবাদী ঘোষণা করার অধিকার কারও নেই। ইবন কাসীর যাদের নাম নেন, তারা ইতিহাসের চরিত্র, প্রমাণ দেখে তিনি তাদের বিচার করেছেন। আয়াত নিজে কারও নাম নেয় না।"
          },
          {
            "en": "What it does give the reader is a question to put to himself. Al-Qurtubi's gloss on the first wrong includes attributing to Allah something He did not send down, and 16:116 shows how ordinary that can look: do not say of what your tongues falsely describe, this is lawful and this is forbidden, so as to invent a lie against Allah; those who invent a lie against Allah will not succeed. The same verdict, la yuflihun, closes both verses. A ruling announced with confidence and without knowledge is not a small slip.",
            "bn": "পাঠককে আয়াতটি যা দেয়, তা হলো নিজেকে করার মতো একটি প্রশ্ন। প্রথম অপরাধের ব্যাখ্যায় কুরতুবী আল্লাহ যা নাযিল করেননি তা তাঁর নামে জুড়ে দেওয়ার কথাও বলেন। ব্যাপারটা কত সাধারণ চেহারায় আসতে পারে, ১৬:১১৬ তা দেখিয়ে দেয়। তোমাদের জিহ্বা মিথ্যা বানিয়ে যা বলে, সে অনুযায়ী বোলো না যে এটা হালাল আর এটা হারাম, আল্লাহর নামে মিথ্যা রটানোর জন্য। যারা আল্লাহর নামে মিথ্যা রটায়, তারা সফল হয় না। দুই আয়াতেরই শেষে একই রায়, লা ইউফলিহূন। না জেনে জোর গলায় দেওয়া ফতোয়া তাই ছোটখাটো ভুল নয়।"
          },
          {
            "en": "The second half is quieter. Denying the signs need not be a speech against them; at-Tabari's signs are His proofs, His messengers and the verses of His Book, and a proof can be refused simply by never being weighed. As-Sa'di, closing his comment on this passage, says that what drove the demand in 10:15 was their not believing in the meeting with Allah and not hoping for it. Whoever does believe in that meeting, he adds, must yield to this Book and believe in it, because such a person's intention is sound.",
            "bn": "দ্বিতীয় অংশটা নীরব। আয়াত অস্বীকার করতে তার বিরুদ্ধে বক্তৃতা দেওয়া লাগে না। তাবারীর কাছে আয়াত মানে আল্লাহর প্রমাণসমূহ, তাঁর রাসূলগণ আর তাঁর কিতাবের আয়াত। আর কোনো প্রমাণকে কখনো যাচাই না করেও তা প্রত্যাখ্যান করা যায়। এই অংশের আলোচনা শেষ করতে গিয়ে সা'দী বলেন, ১০:১৫ আয়াতের দাবির পেছনে আসল চালিকা ছিল আল্লাহর সাক্ষাতে তাদের ঈমান না থাকা, সে সাক্ষাতের আশা না থাকা। তিনি যোগ করেন, যে সেই সাক্ষাতে ঈমান রাখে, সে এ কিতাবের কাছে নত হবেই, এতে ঈমান আনবেই, কারণ তার নিয়ত খাঁটি।"
          }
        ]
      }
    ]
  },
  "10:19": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Intercessors",
          "bn": "সুপারিশকারীর দাবির ঠিক পরে"
        },
        "p": [
          {
            "en": "The verse arrives straight after a charge. In 10:18 the idolaters worship what neither harms nor benefits them, call those things their intercessors with Allah, and are asked whether they would inform Allah of something He does not know. Ibn Kathir opens his comment on 10:19 by naming the link: Allah then tells that this shirk arose among people, coming to be after it had not been, and that all of mankind had once followed one religion, Islam. Idolatry, on this reading, is not humanity's first condition. It is a departure from it.",
            "bn": "আয়াতটি এসেছে একটি অভিযোগের ঠিক পরে। ১০:১৮ আয়াতে মুশরিকরা এমন জিনিসের ইবাদত করে যা তাদের ক্ষতিও করতে পারে না, উপকারও না। সেগুলোকেই তারা বলে আল্লাহর কাছে তাদের সুপারিশকারী। তাদের জিজ্ঞেস করা হয়, তোমরা কি আল্লাহকে এমন কিছু জানাতে চাও যা তিনি জানেন না? ইবন কাসীর ১০:১৯-এর ব্যাখ্যা শুরু করেন দুই আয়াতের যোগসূত্র দেখিয়ে। আল্লাহ এরপর জানাচ্ছেন, এই শিরক মানুষের মধ্যে পরে জন্মেছে, একসময় যার অস্তিত্বই ছিল না। সব মানুষ একদিন একই দ্বীনে ছিল, আর সে দ্বীন ইসলাম। এই ব্যাখ্যায় মূর্তিপূজা মানবজাতির আদি অবস্থা নয়, বরং সেখান থেকে সরে যাওয়া।"
          },
          {
            "en": "The surrounding passage is a long argument with the people of Makkah. In 10:15 they ask for a different Qur'an, or for this Qur'an to be changed. 10:17 asks who does greater wrong than whoever invents a lie about Allah or denies His signs. 10:20 reports their next demand: why is no sign sent down to him? Between the accusation and that demand, 10:19 steps back and takes in the whole of human history in seventeen Arabic words. It says how the differing began, and why it has not yet been settled.",
            "bn": "চারপাশের আয়াতগুলো মক্কার লোকদের সঙ্গে এক দীর্ঘ বিতর্ক। ১০:১৫ আয়াতে তারা চায় অন্য কোনো কুরআন, নয়তো এটাকেই বদলে দেওয়া হোক। ১০:১৭ প্রশ্ন তোলে, যে আল্লাহর নামে মিথ্যা বানায় বা তাঁর আয়াতকে মিথ্যা বলে, তার চেয়ে বড় জালিম আর কে? ১০:২০ জানায় তাদের পরের দাবি: তাঁর কাছে কোনো নিদর্শন নাযিল হয় না কেন? এই অভিযোগ আর ওই দাবির মাঝখানে ১০:১৯ এক পা পিছিয়ে দাঁড়ায়। আরবির সতেরোটি শব্দে সে গোটা মানব-ইতিহাসকে ধরে ফেলে। মতভেদ কীভাবে শুরু হলো, আর কেন এখনো তার মীমাংসা হয়নি, দুটো কথাই এখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventeen Words, Two Tenses",
          "bn": "সতেরো শব্দ, দুই কাল"
        },
        "p": [
          {
            "en": "The verse opens with a restriction: wa-ma kana an-nasu illa ummatan wahidatan, mankind was nothing but one community. The pairing of ma with illa shuts out every other description; at the start people were one, and only one. Then comes fa-khtalafu, and they differed. The particle fa marks what follows as coming after, and the verb is past. The split is recorded as something that happened at a point in history. Ibn Kathir's word for the shirk that came of it is the same idea: hadith, in its plain sense of newly arisen.",
            "bn": "আয়াতের শুরুতেই একটা সীমা টেনে দেওয়া হয়েছে: ওয়া মা কানান নাসু ইল্লা উম্মাতান ওয়াহিদাহ, মানুষ এক উম্মত ছাড়া আর কিছু ছিল না। 'মা' আর 'ইল্লা' একসঙ্গে এসে অন্য সব বর্ণনার পথ বন্ধ করে দেয়। শুরুতে মানুষ ছিল এক, শুধুই এক। তারপর আসে ফাখতালাফূ, অতঃপর তারা মতভেদ করল। 'ফা' বুঝিয়ে দেয় যে এটা ঘটেছে পরে, আর ক্রিয়াটিও অতীত কালের। বিভক্তিটা তাই ইতিহাসের এক নির্দিষ্ট সময়ে ঘটে যাওয়া ঘটনা। এর ফলে যে শিরক এল, ইবন কাসীর তাকে বলেছেন 'হাদিস', সাধারণ অর্থে: নতুন উদ্ভূত। কথাটা একই।"
          },
          {
            "en": "The second half is a conditional. Wa-law-la kalimatun sabaqat min rabbika: and were it not for a word that went before from your Lord. What law-la holds back is la-qudiya baynahum, it would have been decided between them. The verb leaves the decider unnamed, and al-Qurtubi records that a reciter named 'Isa read it la-qada, He would have decided. The last phrase shifts tense. Fima fihi yakhtalifun, in what they differ over, is present, though the differing began in the past with fa-khtalafu. The dispute that started then is still running.",
            "bn": "দ্বিতীয় অর্ধেক একটি শর্তবাক্য: ওয়া লাওলা কালিমাতুন সাবাকাত মির রাব্বিকা, তোমার রবের পক্ষ থেকে একটি কথা যদি আগেই না থাকত। 'লাওলা' যা আটকে রেখেছে তা হলো লাকুদিয়া বাইনাহুম, তাদের মধ্যে মীমাংসা হয়ে যেত। কে মীমাংসা করতেন, ক্রিয়াটি তা বলে না। কুরতুবী জানান, ঈসা নামের এক কারী পড়েছেন লাকাদা, যাতে কর্তা স্পষ্ট: তিনি মীমাংসা করে দিতেন। শেষ অংশে এসে কাল বদলে যায়। ফীমা ফীহি ইয়াখতালিফূন, যে বিষয়ে তারা মতভেদ করছে, বর্তমান কালের কথা। অথচ মতভেদ শুরু হয়েছিল অতীতে, ফাখতালাফূ দিয়ে। তখন যে বিরোধ শুরু হয়েছিল, তা আজও চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Qurun Upon Islam",
          "bn": "আদম থেকে নূহ, এক দ্বীন"
        },
        "p": [
          {
            "en": "Ibn Kathir names his source for the first community. Ibn Abbas (RA) said: between Adam and Nuh (AS) there were ten qurun, all of them upon Islam; then differing arose among people, and idols, rivals and images were worshipped, so Allah sent the messengers with His signs, His clear proofs and His conclusive arguments. The abridged English renders qurun as centuries. Ibn Kathir closes the thought with 8:42: so that whoever perished might perish upon clear evidence, and whoever lived might live upon clear evidence.",
            "bn": "প্রথম উম্মত নিয়ে ইবন কাসীর তাঁর সূত্রের নাম বলেন। ইবন আব্বাস (রাঃ) বলেছেন, আদম (আঃ) আর নূহ (আঃ)-এর মাঝে দশটি 'করন' কেটেছে, আর তারা সবাই ছিল ইসলামের উপর। তারপর মানুষের মধ্যে মতভেদ দেখা দিল। মূর্তি, প্রতিমা আর শরিকদের পূজা শুরু হলো। তখন আল্লাহ রাসূলদের পাঠালেন তাঁর নিদর্শন, সুস্পষ্ট প্রমাণ আর অকাট্য যুক্তি দিয়ে। সংক্ষিপ্ত ইংরেজি সংস্করণ 'করন' শব্দের অনুবাদ করেছে শতাব্দী। ইবন কাসীর কথাটি শেষ করেন ৮:৪২ দিয়ে: যে ধ্বংস হবে সে যেন সুস্পষ্ট প্রমাণ দেখেই ধ্বংস হয়, আর যে বাঁচবে সে যেন সুস্পষ্ট প্রমাণ দেখেই বাঁচে।"
          },
          {
            "en": "The other short commentaries agree on the substance. Al-Muyassar: people were on one religion, Islam, then differed, some disbelieving and some holding firm to the truth. Al-Baghawi: upon Islam, then they split into believer and disbeliever. As-Sa'di: agreed upon the sound religion, but they differed, so Allah sent messengers bearing good news and warning, with the Book to judge in what they differed over, words that echo 2:213. At-Tabari glosses one religion and one creed, and says he set out the disagreement over its meaning under 2:213.",
            "bn": "অন্য সংক্ষিপ্ত তাফসীরগুলোও মূল কথায় একমত। মুয়াসসার বলে, মানুষ ছিল একই দ্বীনে, ইসলামে। তারপর তারা মতভেদ করল, কেউ কুফরি করল, কেউ সত্যে অটল রইল। বাগাভীর কথায়, তারা ছিল ইসলামের উপর, পরে মুমিন আর কাফির দুই ভাগে ভাগ হয়ে গেল। সা'দী বলেন, তারা সঠিক দ্বীনে একমত ছিল, কিন্তু মতভেদ করল। তখন আল্লাহ সুসংবাদদাতা ও সতর্ককারী রাসূল পাঠালেন, সঙ্গে কিতাব দিলেন, যাতে মতভেদের বিষয়ে ফয়সালা হয়। কথাগুলো ২:২১৩-এর প্রতিধ্বনি। তাবারী শুধু বলেন এক দ্বীন, এক মিল্লাত, আর জানান যে এর অর্থ নিয়ে মতভেদ তিনি ২:২১৩-এর আলোচনায় তুলে ধরেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Tafsir Mazhari, says this single community of monotheists lasted until Nuh (AS), the first to confront shirk and kufr. It then makes a social point. Across that long span, colour, ethnicity, ways of life, region and perhaps language had certainly diversified, yet the Qur'an still calls them one community. What it names as the split is the departure from faith, and Ma'arif cites 64:2: He is the One who created you, and among you is a disbeliever and among you is a believer.",
            "bn": "মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে বলে, তাওহীদপন্থী এই এক উম্মত টিকে ছিল নূহ (আঃ) পর্যন্ত। তিনিই প্রথম শিরক আর কুফরের মুখোমুখি হন। এরপর সেখানে একটি সামাজিক কথা আসে। এত দীর্ঘ সময়ে মানুষের গায়ের রং, গোত্র, জীবনযাত্রা, বসতির এলাকা, হয়তো ভাষাও নিশ্চয়ই আলাদা হয়ে গিয়েছিল। তবু কুরআন তাদের এক উম্মতই বলেছে। বিভক্তির কারণ হিসেবে সে চিহ্নিত করেছে কেবল ঈমান থেকে সরে যাওয়াকে। মাআরিফ এখানে ৬৪:২ উদ্ধৃত করে: তিনিই তোমাদের সৃষ্টি করেছেন, অতঃপর তোমাদের কেউ কাফির, কেউ মুমিন।"
          }
        ]
      },
      {
        "h": {
          "en": "One in Shirk, or at Birth",
          "bn": "শিরকে এক, নাকি জন্মে এক"
        },
        "p": [
          {
            "en": "Not every commentator reads the unity that way. Al-Qurtubi says the meaning was treated in al-Baqarah and needs no repeating, then adds two views. Az-Zajjaj: they were the Arabs, and they were upon shirk. On this reading the one community was one in idolatry, not in faith. A second view, given with 'it is said': every child is born upon the fitrah, and people differed on reaching maturity. Here the one community is each human being at birth, not an age of history.",
            "bn": "ঐক্যটাকে সব তাফসীরকার এভাবে পড়েননি। কুরতুবী বলেন, এর অর্থ সূরা বাকারায় আলোচিত হয়েছে, আবার বলার দরকার নেই। তারপর তিনি আরও দুটি মত আনেন। যাজ্জাজের মতে, এরা ছিল আরব, আর তারা ছিল শিরকের উপর। এই পাঠে মানুষ একই পথে ছিল, তবে সে পথ মূর্তিপূজার, ঈমানের নয়। দ্বিতীয় মতটি তিনি আনেন 'বলা হয়' বলে: প্রতিটি শিশু ফিতরাতের উপর জন্মায়, আর বালেগ হওয়ার পর মানুষ মতভেদে জড়ায়। এখানে এক উম্মত মানে জন্মের মুহূর্তের প্রতিটি মানুষ, ইতিহাসের কোনো যুগ নয়।"
          },
          {
            "en": "At-Tabari, by three chains to Mujahid, gives a narrower point of departure: then they differed, when one of Adam's two sons killed his brother. The unity, for Mujahid, is the first family, and the first split is a killing. These readings do not agree, and this page does not choose between Ibn Abbas's account, carried by Ibn Kathir, and az-Zajjaj's, carried by al-Qurtubi. The 2:213 article sets out the two readings more fully. On every one of them, the differing comes after a unity, and it is the differing that awaits judgement.",
            "bn": "তাবারী তিনটি সনদে মুজাহিদ থেকে আরও সরু একটি সূচনাবিন্দু দেন: তারা মতভেদ করল তখন, যখন আদমের দুই ছেলের একজন তার ভাইকে হত্যা করল। মুজাহিদের কাছে ঐক্য মানে প্রথম পরিবার, আর প্রথম ফাটল একটি হত্যা। এই ব্যাখ্যাগুলো একমত নয়। ইবন কাসীরের আনা ইবন আব্বাসের বর্ণনা আর কুরতুবীর আনা যাজ্জাজের মত, এ দুয়ের মধ্যে এই লেখা কোনো পক্ষ নেয় না। দুই পাঠের বিস্তারিত আলোচনা আছে ২:২১৩-এর প্রবন্ধে। তবে প্রতিটি পাঠেই মতভেদ আসে এক ঐক্যের পরে, আর বিচারের অপেক্ষায় আছে সেই মতভেদই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Prior Word Was",
          "bn": "আগেই স্থির হয়ে থাকা কথা"
        },
        "p": [
          {
            "en": "What is the kalimah, the word that went before? Ibn Kathir gives two parts: that Allah punishes no one until the proof has been established against him, and that He has deferred creation to a counted term. At-Tabari: that He does not destroy a people until their appointed terms have run out. Al-Muyassar and as-Sa'di use the same words: respite for the disobedient, and not hastening them for their sins. Al-Baghawi: that He set a term for every community.",
            "bn": "এই 'কালিমা', আগেই চলে যাওয়া কথাটি আসলে কী? ইবন কাসীর এর দুটি দিক বলেন। এক, আল্লাহ কাউকে শাস্তি দেন না যতক্ষণ না তার বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়। দুই, তিনি সৃষ্টিকে একটি গোনা মেয়াদ পর্যন্ত সময় দিয়েছেন। তাবারীর কথায়, কোনো জাতির নির্ধারিত মেয়াদ শেষ না হওয়া পর্যন্ত তিনি তাদের ধ্বংস করেন না। মুয়াসসার আর সা'দী একই ভাষা ব্যবহার করেন: নাফরমানদের অবকাশ দেওয়া, গুনাহের জন্য তাদের তাড়াতাড়ি পাকড়াও না করা। বাগাভী বলেন, প্রতিটি জাতির জন্য তিনি একটি মেয়াদ বেঁধে দিয়েছেন।"
          },
          {
            "en": "Some tie the word to this ummah. Al-Kalbi, reported by both al-Baghawi and al-Qurtubi: Allah deferred this community, so He does not destroy them with punishment in this world. Al-Hasan, also in both: it had gone forth in His decree that He would not judge between them with reward and punishment short of the Resurrection; al-Qurtubi's version adds 'with His knowledge of what they would do'. So He made their appointment the Day itself. Al-Qurtubi calls the phrase a pointer to the divine decree, al-qada' wa-l-qadar.",
            "bn": "কেউ কেউ কথাটিকে এই উম্মতের সঙ্গে যুক্ত করেন। বাগাভী ও কুরতুবী দুজনেই কালবীর মত আনেন: আল্লাহ এই উম্মতকে সময় দিয়েছেন, তাই দুনিয়াতে আযাব দিয়ে তাদের ধ্বংস করবেন না। দুজনেই হাসানের মতও আনেন। তাঁর হুকুমে আগেই স্থির হয়ে ছিল যে, কিয়ামতের আগে সওয়াব আর শাস্তি দিয়ে তিনি তাদের মতভেদের ফয়সালা করবেন না। কুরতুবীর বর্ণনায় এর সঙ্গে আছে: তাদের কাজকর্ম জানা সত্ত্বেও। তাই তিনি তাদের প্রতিশ্রুত সময় করেছেন কিয়ামতের দিনকেই। কুরতুবী এই অংশকে বলেন কাযা ও কদরের দিকে ইঙ্গিত।"
          },
          {
            "en": "Al-Qurtubi gives two more views, each with 'it is said'. One: the prior word is that He seizes no one except with a proof, which is the sending of messengers, as in 17:15: and We never punish until We send a messenger. The other: the word is His saying, 'My mercy has preceded My wrath', and were it not for that, He would not have deferred the disobedient so they could repent. These views overlap more than they compete. Each names a reason the verdict is not given now: a term, a proof, a mercy.",
            "bn": "কুরতুবী 'বলা হয়' বলে আরও দুটি মত আনেন। একটি হলো, আগের কথাটি এই যে, প্রমাণ ছাড়া তিনি কাউকে পাকড়াও করেন না, আর সে প্রমাণ হলো রাসূল পাঠানো। যেমন ১৭:১৫ বলছে: রাসূল না পাঠানো পর্যন্ত আমি শাস্তি দিই না। অন্যটি হলো, কথাটি তাঁর এই বাণী: আমার রহমত আমার ক্রোধকে ছাড়িয়ে গেছে। তা না হলে নাফরমানদের তিনি তওবার সুযোগ দিয়ে পিছিয়ে রাখতেন না। মতগুলো একে অন্যের বিরোধী নয়, বরং অনেকটাই মিলে যায়। প্রতিটিই বলে দেয় রায় এখন কেন আসছে না: একটি মেয়াদ, একটি প্রমাণ, একটি রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "If the Verdict Came Now",
          "bn": "রায় যদি এখনই আসত"
        },
        "p": [
          {
            "en": "What would the decision have looked like? At-Tabari: it would have been decided between them by destroying the people of falsehood and saving the people of truth, and al-Muyassar says the same. As-Sa'di: We would save the believers and destroy the denying disbelievers, and that would separate them. Al-Baghawi: by sending down punishment and hastening the penalty for the deniers. Al-Hasan: He would have admitted the believers to Paradise and the disbelievers to the Fire in this world. Abu Rawq, in al-Qurtubi: He would have made the Hour arrive for them.",
            "bn": "ফয়সালাটা হলে কেমন হতো? তাবারী বলেন, বাতিলপন্থীদের ধ্বংস করে আর সত্যপন্থীদের বাঁচিয়ে তাদের মধ্যে মীমাংসা হয়ে যেত। মুয়াসসারও একই কথা বলে। সা'দীর ভাষায়, আমি মুমিনদের রক্ষা করতাম আর মিথ্যারোপকারী কাফিরদের ধ্বংস করতাম, আর এভাবেই দুই দল আলাদা হয়ে যেত। বাগাভী বলেন, আযাব নাযিল করে আর মিথ্যারোপকারীদের শাস্তি এগিয়ে এনে। হাসানের মতে, তিনি দুনিয়াতেই মুমিনদের জান্নাতে আর কাফিরদের জাহান্নামে প্রবেশ করাতেন। কুরতুবী আবু রাওকের মত আনেন: তিনি তাদের উপর কিয়ামত ঘটিয়ে দিতেন।"
          },
          {
            "en": "As-Sa'di then says why it was not done: He willed to test them, trying some of them by means of others, so that the truthful would be distinguished from the liar. Ibn Kathir describes the outcome being held back: the believers made happy and the disbelievers made wretched. Al-Qurtubi names whom the verse addresses. It is a consolation for the Prophet ﷺ over the delay of punishment for those who disbelieved in him. He was being told why his opponents were still standing, and that their standing settled nothing.",
            "bn": "সা'দী এরপর বলেন কেন তা করা হয়নি: তিনি তাদের পরীক্ষা করতে চেয়েছেন, একদলকে আরেকদল দিয়ে যাচাই করতে চেয়েছেন, যাতে সত্যবাদী আর মিথ্যাবাদী আলাদা হয়ে যায়। ইবন কাসীর বলেন, যে ফলাফল আটকে রাখা হয়েছে তা হলো মুমিনদের সৌভাগ্য আর কাফিরদের দুর্ভাগ্য। কুরতুবী জানান আয়াতটি কাকে উদ্দেশ করে। এ হলো নবী ﷺ-এর জন্য সান্ত্বনা, কারণ যারা তাঁকে অস্বীকার করেছিল তাদের শাস্তি দেরিতে আসছিল। তাঁকে বোঝানো হচ্ছিল, বিরোধীরা কেন এখনো টিকে আছে। তাদের টিকে থাকা কোনো কিছুর মীমাংসা নয়।"
          },
          {
            "en": "This needs saying plainly. The verse speaks of people who differed and of a judgement kept for its term. It does not tell the reader who, among living people, stands on which side, and it licenses nothing against any person or community today. In at-Tabari's words the outcome would have been destruction for the people of falsehood, but that outcome is Allah's to carry out, at the time He has fixed. Whoever hastens it against someone else has done what the verse says Allah Himself has not yet done.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন মানুষের কথা বলে যারা মতভেদ করেছিল, আর এমন এক বিচারের কথা যা তার মেয়াদের জন্য তুলে রাখা হয়েছে। আজকের জীবিত মানুষদের মধ্যে কে কোন পক্ষে, আয়াত তা পাঠককে জানায় না। কোনো ব্যক্তি বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এ আয়াত দেয় না। তাবারীর ভাষায় পরিণতি হতো বাতিলপন্থীদের ধ্বংস। কিন্তু সে পরিণতি ঘটানোর মালিক আল্লাহ, তাঁরই ঠিক করা সময়ে। যে কেউ অন্যের বিরুদ্ধে তা আগেভাগে ঘটাতে চায়, সে এমন কাজ করে যা আয়াত বলছে আল্লাহ নিজেই এখনো করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Written Above the Throne",
          "bn": "আরশের উপরে লেখা রহমত"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. The nearest link is the view al-Qurtubi gives with 'it is said', that the prior word is 'My mercy has preceded My wrath'. That wording is in Sahih al-Bukhari (7554), from Abu Hurayrah (RA), who heard the Messenger of Allah ﷺ say: 'Allah wrote a Book before He created the creation: My mercy has preceded My wrath. And it is written with Him above the Throne.' It is a general narration, not attached to this verse.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। সবচেয়ে কাছের যোগসূত্র কুরতুবীর 'বলা হয়' দিয়ে আনা মতটি, যাতে আগের কথাটি হলো: আমার রহমত আমার ক্রোধকে ছাড়িয়ে গেছে। এই ভাষ্য আছে সহীহ বুখারীতে (৭৫৫৪)। আবু হুরায়রা (রাঃ) আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: 'আল্লাহ সৃষ্টিজগৎ সৃষ্টির আগে একটি কিতাব লিখেছেন: আমার রহমত আমার ক্রোধকে ছাড়িয়ে গেছে। আর সেটি তাঁর কাছে আরশের উপরে লেখা আছে।' এটি একটি সাধারণ বর্ণনা, এই আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Read beside the verse on that one view, the narration gives the respite a face. The verdict of 10:19 is not delayed by indifference or by any inability. The delay is ordered, and the order was written before anyone differed. Al-Qurtubi's own clause draws the consequence: were it not for that, He would not have deferred the disobedient so that they could repent. The time between the differing and the judgement is, on this view, the time in which tawbah is still open, for the one who was wrong and knows it.",
            "bn": "ওই একটি মত ধরে হাদীসটি আয়াতের পাশে রাখলে অবকাশটার একটা চেহারা ফুটে ওঠে। ১০:১৯-এর রায় দেরিতে আসছে উদাসীনতার কারণে নয়, অক্ষমতার কারণেও নয়। দেরিটা হুকুম করা, আর সে হুকুম লেখা হয়েছিল কেউ মতভেদ করার আগেই। কুরতুবীর বাক্যেই পরিণতিটা বলা আছে: তা না হলে তিনি নাফরমানদের তওবার জন্য পিছিয়ে রাখতেন না। এই মত অনুযায়ী, মতভেদ আর বিচারের মাঝখানের সময়টুকুই সেই সময়, যখন তওবার দরজা এখনো খোলা। খোলা তার জন্যও, যে ভুল পথে ছিল আর তা জানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Within the Respite",
          "bn": "অবকাশটুকু কাজে লাগানো"
        },
        "p": [
          {
            "en": "The pairing of a lasting difference with a deferred verdict recurs. 11:118 says that had your Lord willed He would have made mankind one community, and they will not cease to differ. 10:93 ends: your Lord will judge between them on the Day of Resurrection in what they used to differ over. And the very next verse, 10:20, turns the same posture into an instruction for the Prophet ﷺ: the unseen belongs to Allah alone, so wait, and I am waiting with you. 10:19 explains why there is a wait; 10:20 says how to wait.",
            "bn": "স্থায়ী মতভেদ আর স্থগিত রায়ের এই জোড়া কুরআনে আবারও আসে। ১১:১১৮ বলছে, তোমার রব চাইলে মানুষকে এক উম্মত বানিয়ে দিতেন, অথচ তারা মতভেদ করতেই থাকবে। ১০:৯৩ শেষ হয় এভাবে: তারা যে বিষয়ে মতভেদ করত, কিয়ামতের দিন তোমার রব তাদের মধ্যে তার ফয়সালা করবেন। ঠিক পরের আয়াত ১০:২০ একই অবস্থানকে নবী ﷺ-এর জন্য নির্দেশে পরিণত করে: অদৃশ্যের মালিক কেবল আল্লাহ, তাই অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষা করছি। অপেক্ষা কেন, তা বলে ১০:১৯। কীভাবে অপেক্ষা করতে হয়, তা বলে ১০:২০।"
          },
          {
            "en": "For the reader the respite cuts two ways. Ibn Kathir calls it a counted term, which means it runs out. A person can take the absence of an immediate verdict as proof that none is coming, or take it as time still being given, and use it. The verse does not ask anyone to stop holding to the truth. It asks them not to sit in the judge's seat before the term ends, and to look first at their own differing, in case it is the kind on which the verdict, when it comes, will fall against them.",
            "bn": "পাঠকের জন্য অবকাশের দুটি দিক আছে। ইবন কাসীর একে বলেছেন গোনা মেয়াদ, মানে একদিন তা ফুরোবে। কেউ তাৎক্ষণিক রায় না দেখে ধরে নিতে পারে যে রায় আর আসবেই না। আবার কেউ একে দেখতে পারে এখনো দিয়ে রাখা সময় হিসেবে, আর সেটা কাজে লাগাতে পারে। আয়াত কাউকে সত্য আঁকড়ে থাকা ছাড়তে বলে না। বলে, মেয়াদ শেষ হওয়ার আগে বিচারকের আসনে বসবেন না। আগে নিজের মতভেদের দিকে তাকান। হতে পারে সেটাই এমন মতভেদ, যার রায় যখন আসবে, আপনার বিপক্ষেই যাবে।"
          }
        ]
      }
    ]
  },
  "10:21": {
    "sections": [
      {
        "h": {
          "en": "Straight After Their Demand",
          "bn": "দাবির ঠিক পরেই"
        },
        "p": [
          {
            "en": "The verse arrives straight after a demand. In 10:20 the deniers ask why no sign is sent down to him from his Lord, and the Prophet ﷺ is told to answer that the unseen belongs to Allah: wait, and I am waiting with you. Then 10:21 turns from the sign they demand to what they do with signs already in their hands. People who said they needed one more proof are shown meeting a mercy, which is itself a sign, with plotting. The next verse, 10:22, follows the same turn out to sea.",
            "bn": "আয়াতটি আসে একটি দাবির ঠিক পরে। ১০:২০ আয়াতে অস্বীকারকারীরা জানতে চায়, তাঁর রবের পক্ষ থেকে তাঁর কাছে কোনো নিদর্শন নামে না কেন। নবী ﷺ-কে জবাব শিখিয়ে দেওয়া হয়: গায়েবের মালিক আল্লাহ, কাজেই অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষায় আছি। এরপর ১০:২১ চাওয়া নিদর্শন ছেড়ে নজর দেয় হাতে পাওয়া নিদর্শনগুলোর দিকে, সেগুলো নিয়ে তারা কী করে। যারা বলছিল আরও একটা প্রমাণ দরকার, তাদেরকেই দেখা যায় রহমতের জবাবে কূটচাল করতে, অথচ সেই রহমতটাই একটা নিদর্শন। পরের আয়াত ১০:২২ একই ধারাকে নিয়ে যায় সমুদ্রে।"
          },
          {
            "en": "The verse runs to twenty-two Arabic words in three movements. Wa-idha adhaqna an-nasa rahmatan min ba'di darra'a massat-hum: and when We let people taste mercy after hardship has touched them. Idha lahum makrun fi ayatina: at once they have a plot in Our signs. Then the Prophet ﷺ is given a sentence to say, qul Allahu asra'u makra, and the verse closes on a statement of fact: inna rusulana yaktubuna ma tamkurun, Our messengers are writing down whatever you plot. Two small verbs, a taste and a touch, frame the whole test.",
            "bn": "আরবিতে আয়াতটি বাইশ শব্দের, চলে তিনটি ধাপে। ওয়া ইযা আযাকনান নাসা রাহমাতাম মিম বা'দি দাররাআ মাসসাতহুম: আর যখন আমি মানুষকে কষ্ট ছুঁয়ে যাওয়ার পর রহমতের স্বাদ দিই। ইযা লাহুম মাকরুন ফী আয়াতিনা: অমনি আমার নিদর্শন নিয়ে তাদের কূটচাল শুরু হয়। তারপর নবী ﷺ-কে একটি বাক্য বলতে দেওয়া হয়, কুলিল্লাহু আসরাউ মাকরা: বলো, কৌশলে আল্লাহ আরও দ্রুত। শেষে আসে একটি খবর: ইন্না রুসুলানা ইয়াকতুবূনা মা তামকুরূন, তোমরা যে কূটচাল করো আমার দূতেরা তা লিখে রাখছে। স্বাদ আর ছোঁয়া, এই দুটি ছোট ক্রিয়াই পুরো পরীক্ষাটিকে ঘিরে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Mercy, Which Hardship",
          "bn": "কোন রহমত, কোন কষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as speaking of the idolaters: when We grant those who associate partners with Allah relief after anguish and ease after a hardship that struck them. Then, under 'it is said', he records that rain after drought is meant. Darra', he says, is the hardship and rahma the relief. Al-Baghawi says 'the people' means the disbelievers, and glosses the mercy as rest and ease after hardship and affliction, again adding with 'it is said' that it is rain after drought. The Muyassar names the idolaters and lists ease, relief and comfort after difficulty and distress.",
            "bn": "তাবারী আয়াতটিকে পড়েন মুশরিকদের কথা হিসেবে: আল্লাহর সঙ্গে যারা শরীক করে, তাদের যখন আমি দুশ্চিন্তার পর মুক্তি আর বিপদের পর সচ্ছলতা দিই। তারপর 'বলা হয়েছে' বলে তিনি আরেকটি মত লিখে রাখেন: এখানে খরার পর বৃষ্টির কথা বলা হয়েছে। তাঁর ব্যাখ্যায় দাররা মানে কষ্ট, আর রহমত মানে মুক্তি। বাগাভীর মতে 'মানুষ' বলতে কাফিরদের বোঝানো হয়েছে। রহমতের অর্থ তিনি করেন কষ্ট ও বিপদের পর আরাম ও সচ্ছলতা, আর তিনিও 'বলা হয়েছে' বলে যোগ করেন, এর মানে খরার পর বৃষ্টি। মুয়াসসার মুশরিকদের নাম নেয় এবং গুনে বলে কাঠিন্য, বিপদ ও দুশ্চিন্তার পর সহজতা, মুক্তি ও সচ্ছলতা।"
          },
          {
            "en": "Al-Qurtubi is the most specific about the people: he means the disbelievers of Makkah. Under 'it is said' he gives the mercy as ease after hardship and fertility after barrenness. Ibn Kathir gives three pairs as examples, ease after hardship, fertility after barrenness and rain after drought, and adds 'and the like'. As-Sa'di widens the range into ordinary lives: health after sickness, wealth after poverty, safety after fear. They forget the harm that touched them, he says, give Allah no thanks for the ease, and carry on in their transgression and their plotting.",
            "bn": "মানুষগুলো কারা, তা সবচেয়ে নির্দিষ্ট করে বলেন কুরতুবী: তাঁর মতে এখানে মক্কার কাফিরদের বোঝানো হয়েছে। 'বলা হয়েছে' বলে তিনি রহমতের অর্থ দেন কষ্টের পর সচ্ছলতা আর অজন্মার পর ফসলের প্রাচুর্য। ইবন কাসীর উদাহরণ হিসেবে তিনটি জোড়া দেন: কাঠিন্যের পর সহজতা, অজন্মার পর উর্বরতা, খরার পর বৃষ্টি, আর সঙ্গে জুড়ে দেন 'এবং এ জাতীয় আরও'। সা'দী পরিধিটা নিয়ে আসেন সাধারণ মানুষের জীবনে: অসুখের পর সুস্থতা, অভাবের পর সচ্ছলতা, ভয়ের পর নিরাপত্তা। তিনি বলেন, যে কষ্ট তাদের ছুঁয়ে গিয়েছিল তা তারা ভুলে যায়, স্বস্তির জন্য আল্লাহর শুকরিয়া আদায় করে না, বরং নিজেদের সীমালঙ্ঘন আর কূটচালেই লেগে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mockery, or a Star's Name",
          "bn": "ঠাট্টা, নাকি তারার নাম"
        },
        "p": [
          {
            "en": "What was the plot? At-Tabari answers with Mujahid: mockery and denial, istihza' wa takdhib. He gives it through three chains, two from Ibn Abi Najih and one from Ibn Jurayj, each ending at Mujahid with the same words. Ibn Kathir, al-Qurtubi and al-Baghawi give the same gloss, and the Muyassar says they deny and mock Allah's verses. Ibn Kathir sets beside it 10:12, where harm touches a person and he calls on Allah lying down, sitting and standing, then, once the harm is removed, passes on as if he had never called.",
            "bn": "কূটচালটা কী ছিল? তাবারী জবাব দেন মুজাহিদের কথা দিয়ে: ঠাট্টা আর মিথ্যা প্রতিপন্ন করা, ইসতিহযা ওয়া তাকযীব। কথাটি তিনি আনেন তিনটি সনদে, দুটি ইবন আবী নাজীহ থেকে, একটি ইবন জুরাইজ থেকে, আর প্রতিটিই একই শব্দে মুজাহিদে গিয়ে শেষ হয়। ইবন কাসীর, কুরতুবী ও বাগাভীও একই ব্যাখ্যা দেন। মুয়াসসার বলে, তারা আল্লাহর আয়াতকে মিথ্যা বলে আর তা নিয়ে উপহাস করে। ইবন কাসীর এর পাশে রাখেন ১০:১২ আয়াত। সেখানে মানুষকে কষ্ট ছুঁলে সে শুয়ে, বসে, দাঁড়িয়ে আল্লাহকে ডাকে। কষ্ট সরিয়ে নিলেই এমনভাবে চলে যায় যেন কখনো ডাকেইনি।"
          },
          {
            "en": "Two other readings sit beside Mujahid's. Al-Baghawi cites Muqatil ibn Hayyan: they do not say that this is from Allah's provision; they say, we were given rain by such-and-such a star. The report links this to 56:82, where people make denial their response to the provision they are given. As-Sa'di reads the plot as an active campaign: they strive with falsehood in order to void the truth with it. One reading places the plot in mocking speech, one in a habit of crediting the wrong cause, one in a sustained effort against the truth. The sources set them side by side, and so does this article.",
            "bn": "মুজাহিদের মতের পাশে আরও দুটি পাঠ আছে। বাগাভী উদ্ধৃত করেন মুকাতিল ইবন হাইয়ানকে: তারা বলে না যে এটা আল্লাহর দেওয়া রিযিক, বলে, অমুক তারার কারণে আমরা বৃষ্টি পেয়েছি। বর্ণনাটি একে যুক্ত করে ৫৬:৮২ আয়াতের সঙ্গে, যেখানে মানুষ নিজেদের পাওয়া রিযিকের জবাব দেয় অস্বীকার দিয়ে। সা'দী কূটচালকে দেখেন সক্রিয় চেষ্টা হিসেবে: তারা বাতিল নিয়ে দৌড়ঝাঁপ করে, যাতে তা দিয়ে হককে নস্যাৎ করতে পারে। একটি পাঠে কূটচাল মুখের ঠাট্টায়, আরেক পাঠে ভুল কারণকে কৃতিত্ব দেওয়ার অভ্যাসে, তৃতীয় পাঠে হকের বিরুদ্ধে লাগাতার প্রচেষ্টায়। উৎসগুলো তিনটিকে পাশাপাশি রেখেছে, এ লেখাও তাই রাখছে।"
          },
          {
            "en": "Al-Qurtubi ends his comment with a report introduced only by 'it is said'. It concerns Abu Sufyan, a drought, and rain that came after the Prophet ﷺ prayed for it. Al-Qurtubi gives it no chain and names no source, and none of the other commentaries fetched for this verse carries it. It is noted here as al-Qurtubi's aside, and nothing is built on it. What the commentators agree on is narrower and firmer: the plot was a response to mercy, it came quickly, and it was aimed at Allah's signs.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন শুধু 'বলা হয়েছে' দিয়ে শুরু হওয়া একটি বর্ণনায়। বিষয় আবু সুফইয়ান, একটি খরা, আর নবী ﷺ বৃষ্টির জন্য দোয়া করার পর আসা বৃষ্টি। কুরতুবী এর কোনো সনদ দেননি, কোনো উৎসের নামও নেননি। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীরেও বর্ণনাটি নেই। তাই এটিকে কুরতুবীর একটি পার্শ্বমন্তব্য হিসেবেই উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। তাফসীরকারেরা যে কথায় একমত, তা আরও ছোট আর আরও মজবুত: কূটচালটা ছিল রহমতের জবাব, তা এসেছিল দ্রুত, আর তার নিশানা ছিল আল্লাহর নিদর্শন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Morning at Hudaybiyya",
          "bn": "হুদায়বিয়ার সেই সকাল"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir brings a narration about rain and the words people say after it. His Arabic text cites it as 'in the Sahih'; the English abridgement names al-Bukhari. It is in Sahih al-Bukhari (846, and again at 1038), from Zaid ibn Khalid al-Juhani (RA). It was not revealed about this verse and is not given as its occasion; it is a general narration that Ibn Kathir places alongside it. None of the commentaries fetched gives an occasion of revelation for 10:21, so the verse is read here from its place in the surah.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর বৃষ্টি আর বৃষ্টির পর মানুষের মুখের কথা নিয়ে একটি বর্ণনা আনেন। তাঁর আরবি পাঠে বলা আছে 'সহীহ গ্রন্থে', আর ইংরেজি সংক্ষিপ্ত সংস্করণ বুখারীর নাম নেয়। হাদীসটি সহীহ বুখারীতে আছে (৮৪৬, আবার ১০৩৮ নম্বরে), যায়েদ ইবন খালিদ আল-জুহানী (রাঃ) থেকে। এটি এ আয়াত নিয়ে নাযিল হয়নি, আয়াতের শানে নুযূল হিসেবেও আসেনি। এটি একটি সাধারণ বর্ণনা, ইবন কাসীর যাকে আয়াতের পাশে রেখেছেন। দেখা তাফসীরগুলোর কোনোটিই ১০:২১ আয়াতের কোনো শানে নুযূল দেয়নি, তাই আয়াতটিকে এখানে সূরার ভেতরে তার অবস্থান থেকেই পড়া হচ্ছে।"
          },
          {
            "en": "In al-Bukhari's wording (846), the narration opens on the scene: 'Narrated Zaid bin Khalid Al-Juhani: The Prophet (ﷺ) led us in the Fajr prayer at Hudaibiya after a rainy night. On completion of the prayer, he faced the people and said, \"Do you know what your Lord has said (revealed)?\" The people replied, \"Allah and His Apostle know better.\"' The answer that follows sorts the people of that morning by a single sentence each of them spoke.",
            "bn": "বুখারীর ভাষ্যে (৮৪৬) বর্ণনাটি শুরু হয় দৃশ্যটি দিয়ে: যায়েদ ইবন খালিদ আল-জুহানী (রাঃ) বর্ণনা করেন, নবী ﷺ বৃষ্টির এক রাতের পর হুদায়বিয়ায় আমাদের ফজরের সালাত পড়ালেন। সালাত শেষে তিনি লোকদের দিকে ফিরে বললেন, 'তোমরা কি জানো তোমাদের রব কী বলেছেন?' তারা বলল, 'আল্লাহ ও তাঁর রাসূলই ভালো জানেন।' এরপর যে জবাব আসে, তা সেই সকালের মানুষদের ভাগ করে দেয় প্রত্যেকের মুখের একটিমাত্র বাক্য দিয়ে।"
          },
          {
            "en": "The narration continues: 'He said, \"Allah has said, 'In this morning some of my slaves remained as true believers and some became non-believers; whoever said that the rain was due to the Blessings and the Mercy of Allah had belief in Me and he disbelieves in the stars, and whoever said that it rained because of a particular star had no belief in Me but believes in that star.' \"' Its place in al-Bukhari's Sahih is the narration's standing, and nothing is added to it here.",
            "bn": "বর্ণনাটি এগিয়ে চলে: তিনি বললেন, 'আল্লাহ বলেছেন: আজ সকালে আমার বান্দাদের কেউ রইল আমার প্রতি মুমিন, কেউ হলো কাফির। যে বলেছে আল্লাহর অনুগ্রহ ও রহমতে বৃষ্টি হয়েছে, সে আমার প্রতি ঈমান রাখে এবং তারাকে অস্বীকার করে। আর যে বলেছে অমুক তারার কারণে বৃষ্টি হয়েছে, সে আমাকে অস্বীকার করে এবং সেই তারার প্রতি ঈমান রাখে।' বর্ণনাটির মর্যাদা এটুকুই যে তা সহীহ বুখারীতে আছে, এখানে তার সঙ্গে কিছু যোগ করা হচ্ছে না।"
          },
          {
            "en": "What the narration brings to the verse is the shape of the test. The rain fell alike on everyone who woke that morning at Hudaybiyya; the difference lay in a sentence spoken about it. Muqatil's reading in al-Baghawi and this narration meet at exactly that sentence: a mercy can be received in a way that turns it into an occasion of disbelief, simply by naming the wrong cause for it. The verse's 'at once' shows how short that distance is, and how little time the turn needs.",
            "bn": "আয়াতের সঙ্গে বর্ণনাটি যা যোগ করে, তা হলো পরীক্ষাটির আকার। সেদিন সকালে হুদায়বিয়ায় যারা জেগেছিল, বৃষ্টি সবার উপর একই রকম পড়েছিল। পার্থক্য ছিল কেবল বৃষ্টি নিয়ে বলা একটি বাক্যে। বাগাভীতে মুকাতিলের ব্যাখ্যা আর এই বর্ণনা ঠিক সেই বাক্যে এসে মেলে। ভুল কারণের নাম নিলেই একটি রহমত কুফরের উপলক্ষ হয়ে যেতে পারে। আয়াতের 'অমনি' শব্দটি দেখায়, দূরত্বটা কত কম, আর মোড় ঘুরতে কত অল্প সময় লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Swifter Than Their Plotting",
          "bn": "তাদের কূটচালের চেয়ে দ্রুত"
        },
        "p": [
          {
            "en": "Qul Allahu asra'u makra. At-Tabari spells out the address: say, O Muhammad, to these idolaters who mock Our proofs, Allah is swifter in mihal against you, in drawing you on step by step (istidraj) and in punishment, than you are in plotting against His signs. The Muyassar says the same: swifter in plotting, in drawing you on and in punishing you. Al-Qurtubi notes on the grammar that makran specifies in what respect He is swifter.",
            "bn": "কুলিল্লাহু আসরাউ মাকরা। তাবারী সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ, আমার প্রমাণ নিয়ে যে মুশরিকরা ঠাট্টা করে, তাদের বলো, আল্লাহর নিদর্শন নিয়ে তোমাদের কূটচালের চেয়ে তোমাদের বিরুদ্ধে তাঁর মিহাল, ধাপে ধাপে টেনে নেওয়া (ইসতিদরাজ) আর শাস্তি আরও দ্রুত। মুয়াসসারও একই কথা বলে: কৌশলে, ধাপে ধাপে টেনে নেওয়ায় আর তোমাদের শাস্তি দেওয়ায় আল্লাহ আরও দ্রুত। কুরতুবী ব্যাকরণের দিক থেকে বলেন, মাকরান শব্দটি স্পষ্ট করে কোন দিক থেকে তিনি দ্রুততর।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both gloss the phrase as a'jalu 'uquba, quicker in punishment. For al-Qurtubi it is punishment as the recompense of their plotting: the punishment that comes to them is swifter in destroying them than the plotting they brought. Al-Baghawi adds two more comparatives, harder in seizing and more able to recompense, and explains: His punishment, in destroying you, reaches you faster than what you put forward to push the truth away. In both, His speed is measured against theirs.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই বাক্যাংশটির অর্থ করেন আ'জালু উকূবা, শাস্তিতে দ্রুততর। কুরতুবীর কাছে এ হলো তাদের কূটচালের প্রতিফল হিসেবে শাস্তি। তাদের উপর যে আযাব আসে, তা তাদের ধ্বংসে সেই কূটচালের চেয়েও দ্রুত, যা তারা নিয়ে এসেছিল। বাগাভী আরও দুটি তুলনা যোগ করেন: পাকড়াওয়ে কঠোরতর, প্রতিফল দিতে অধিক সক্ষম। তারপর ব্যাখ্যা করেন: হক ঠেকাতে তোমরা যা করো, তার চেয়ে তোমাদের ধ্বংসে তাঁর শাস্তি তোমাদের কাছে দ্রুত পৌঁছায়। দুজনের ব্যাখ্যাতেই তাঁর গতি মাপা হয়েছে তাদের গতির সঙ্গে তুলনা করে।"
          },
          {
            "en": "Ibn Kathir reads 'swifter' through respite: more severe in drawing them on and granting delay, until the criminal supposes he will not be punished, while he is only in a period of grace, and then he is taken unawares. As-Sa'di, in words that echo 35:43, says that evil plotting encircles none but its own people, so what they aimed at turns back on them. Why punishment is delayed at all is the subject of 10:11, and the question stays there.",
            "bn": "ইবন কাসীর 'দ্রুততর' কথাটি পড়েন অবকাশের ভেতর দিয়ে: ধাপে ধাপে টেনে নেওয়া আর ঢিল দেওয়ায় তিনি কঠোরতর। এক সময় অপরাধী ভাবে, তার কোনো শাস্তি হবে না, অথচ সে শুধু অবকাশের ভেতরে আছে। তারপর অপ্রস্তুত অবস্থায় তাকে ধরা হয়। সা'দী ৩৫:৪৩ আয়াতের প্রতিধ্বনি তোলা শব্দে বলেন, মন্দ কূটচাল তার নিজের লোকদেরই ঘিরে ধরে, ফলে তাদের উদ্দেশ্য উল্টে তাদের দিকেই ফিরে আসে। শাস্তি আদৌ কেন দেরিতে আসে, সে প্রশ্ন ১০:১১ আয়াতের বিষয়, প্রশ্নটি সেখানেই থাকছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plan, Not a Trick",
          "bn": "কৌশল, প্রতারণা নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an stops on the word itself. Makr, it says, means a secret plan or move that could be good or bad. Where the word has passed into everyday speech, as in Urdu, the language the commentary was written in, it has come to mean deception, so care is needed not to render it that way, and Allah, it adds, is obviously free of that. This article therefore uses 'planning' when the verse speaks of Allah.",
            "bn": "মাআরিফুল কুরআন শব্দটির উপরই থামে। তার ব্যাখ্যায় মাকর মানে গোপন পরিকল্পনা বা চাল, যা ভালোও হতে পারে, মন্দও হতে পারে। যে ভাষায় শব্দটি দৈনন্দিন কথায় ঢুকে গেছে, যেমন উর্দুতে, যে ভাষায় তাফসীরটি লেখা, সেখানে এর অর্থ দাঁড়িয়েছে প্রতারণা। তাই সে অর্থে অনুবাদ না করতে সতর্ক থাকা দরকার। তাফসীরটি যোগ করে, আল্লাহ যে তা থেকে পবিত্র, এ তো স্পষ্ট। এ কারণেই আয়াত যখন আল্লাহর কথা বলে, এ লেখা তখন 'কৌশল' শব্দ রাখে, প্রতারণা নয়।"
          },
          {
            "en": "The other commentators reach the same place through their glosses. None of them explains Allah's makr as trickery: they give drawing on and punishment, swifter punishment and firmer seizing, respite followed by seizure, and the plot recoiling on its makers. The verse itself uses the word of Allah only in reply to theirs: they have a plot in Our signs, and Allah is swifter in it. This article keeps to those glosses and goes no further.",
            "bn": "অন্য তাফসীরকারেরা নিজেদের ব্যাখ্যার ভেতর দিয়েই একই জায়গায় পৌঁছান। তাঁদের কেউই আল্লাহর মাকরকে চালাকি বলে ব্যাখ্যা করেননি। তাঁরা বলেন ধাপে ধাপে টেনে নেওয়া আর শাস্তির কথা, দ্রুততর শাস্তি আর কঠোরতর পাকড়াওয়ের কথা, অবকাশের পর পাকড়াওয়ের কথা, আর কূটচাল তার কারিগরদের উপরই ফিরে আসার কথা। আয়াত নিজেও শব্দটি আল্লাহর বেলায় এনেছে শুধু তাদের কূটচালের জবাবে: আমার নিদর্শন নিয়ে তাদের কূটচাল, আর তাতে আল্লাহ আরও দ্রুত। এ লেখা ওই ব্যাখ্যাগুলোর মধ্যেই থাকছে, তার বাইরে যাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Guardians Who Keep the Record",
          "bn": "রক্ষী ফেরেশতাদের খাতা"
        },
        "p": [
          {
            "en": "Inna rusulana: Our messengers. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar all identify them as al-hafaza, the guardian angels. In at-Tabari's words: Our guardians whom We send to you, O people, write against you what you plot in Our signs; the Muyassar adds, then We will hold you to account for it. Ibn Kathir calls them the noble scribes, who count everything and present it to the Knower of the unseen and the seen, who repays the slight and the great, down to an-naqir and al-qitmir, the tiniest marks on a date stone.",
            "bn": "ইন্না রুসুলানা: আমার দূতেরা। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার সবাই বলেন, এরা হাফাযা, রক্ষী ফেরেশতা। তাবারীর ভাষায়: হে মানুষ, আমার যে রক্ষীদের আমি তোমাদের কাছে পাঠাই, আমার নিদর্শন নিয়ে তোমাদের কূটচাল তারা তোমাদের বিপক্ষে লিখে রাখে। মুয়াসসার যোগ করে: তারপর আমি সে জন্য তোমাদের হিসাব নেব। ইবন কাসীর তাঁদের বলেন সম্মানিত লেখকগণ। তাঁরা সবকিছু গুনে রাখেন, তারপর পেশ করেন গায়েব ও প্রকাশ্যের জ্ঞানী আল্লাহর সামনে। তিনি ছোট-বড় সবকিছুর প্রতিফল দেন, এমনকি নাকীর আর কিতমীরের, অর্থাৎ খেজুর বিচির গায়ের সবচেয়ে ক্ষুদ্র চিহ্নের।"
          },
          {
            "en": "Two smaller points of language. The common reading is tamkurun, 'you plot', addressing them directly, as al-Qurtubi notes. Al-Baghawi reports that Ya'qub read yamkurun, 'they plot'; al-Qurtubi names Ya'qub in the transmission of Ruways and Abu 'Amr in that of Harun al-'Ataki, reading it so to match 'idha lahum makr' earlier in the verse. On the second idha, at-Tabari says the Arabs let it stand in place of the verb, so the sense is 'they plotted'; al-Qurtubi, following al-Khalil and Sibawayh, makes it the answer to the first.",
            "bn": "ভাষার আরও দুটি ছোট কথা। প্রচলিত পাঠ তামকুরূন, 'তোমরা কূটচাল করো', যা সরাসরি তাদের সম্বোধন করে, কুরতুবী তা উল্লেখ করেন। বাগাভী জানান, ইয়াকুব পড়েছেন ইয়ামকুরূন, 'তারা কূটচাল করে'। কুরতুবী নির্দিষ্ট করে বলেন, রুওয়াইসের বর্ণনায় ইয়াকুব আর হারুন আল-আতাকীর বর্ণনায় আবু আমর এভাবে পড়েছেন, আয়াতের শুরুর 'ইযা লাহুম মাকর'-এর সঙ্গে মিল রেখে। দ্বিতীয় ইযা নিয়ে তাবারী বলেন, আরবরা ক্রিয়ার জায়গায় একে বসিয়েই যথেষ্ট মনে করে, ফলে অর্থ দাঁড়ায় 'তারা কূটচাল করল'। কুরতুবী খলীল ও সীবাওয়াইহর মত অনুসারে একে প্রথম ইযার জবাব ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "When My Own Drought Breaks",
          "bn": "আমার খরা যখন ভাঙে"
        },
        "p": [
          {
            "en": "The commentators who name the people in this verse name the idolaters of Makkah, who met relief with mockery and denial of the signs. The verse describes what it describes. It licenses nothing against any living person or community, and gives no one the right to brand a neighbour a disbeliever over a careless remark about the weather. On the verse that follows, Ibn Kathir cites the parallel of 17:67, people who call on Allah alone at sea and turn away once on land; 10:23 carries this account forward and is left to its own place.",
            "bn": "যে তাফসীরকারেরা এ আয়াতের মানুষদের পরিচয় দেন, তাঁরা বলেন মক্কার মুশরিকদের কথা, যারা স্বস্তির জবাব দিয়েছিল নিদর্শন নিয়ে ঠাট্টা আর অস্বীকার দিয়ে। আয়াত যা বর্ণনা করে, ঠিক তাই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আবহাওয়া নিয়ে অসতর্ক কোনো কথার জন্য প্রতিবেশীকে কাফির বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। পরের আয়াতের আলোচনায় পরের আয়াতের আলোচনায় ইবন কাসীর সমান্তরাল হিসেবে আনেন ১৭:৬৭, যেখানে মানুষ সমুদ্রে কেবল আল্লাহকে ডাকে আর ডাঙায় পৌঁছেই মুখ ফিরিয়ে নেয়। ১০:২৩ আয়াত কাহিনিটিকে আরও এগিয়ে নেয়, সেটি তার নিজের জায়গার জন্য রাখা হলো।"
          },
          {
            "en": "Read as a mirror, the verse asks about the first sentence I speak when relief arrives, after an illness, a debt or a fear. The narration from Hudaybiyya shows the believer's version: crediting the rain to the blessing and mercy of Allah. The plot the verse describes need not be an argument; in Muqatil's reading it is a habit of speech that hands the credit elsewhere, in Mujahid's a joke at the expense of the signs. Both are written down. When the next drought in my life breaks, what will be written first?",
            "bn": "আয়নার মতো করে পড়লে আয়াতটি জানতে চায়, অসুখ, ঋণ বা ভয়ের পর স্বস্তি এলে আমার মুখ থেকে প্রথম কোন কথাটা বের হয়। হুদায়বিয়ার বর্ণনা মুমিনের কথাটা দেখিয়ে দেয়: বৃষ্টির কৃতিত্ব আল্লাহর অনুগ্রহ ও রহমতকে দেওয়া। আয়াত যে কূটচালের কথা বলে, তা তর্ক হতেই হবে এমন নয়। মুকাতিলের পাঠে সেটা কথার এক অভ্যাস, যা কৃতিত্ব অন্যখানে তুলে দেয়। মুজাহিদের পাঠে সেটা নিদর্শন নিয়ে ঠাট্টা। দুটোই লিখে রাখা হয়। আমার জীবনের পরের খরাটা যখন ভাঙবে, প্রথমে কী লেখা হবে?"
          }
        ]
      }
    ]
  },
  "10:23": {
    "sections": [
      {
        "h": {
          "en": "Ashore, and Overstepping at Once",
          "bn": "কূলে উঠেই সীমালঙ্ঘন"
        },
        "p": [
          {
            "en": "Fa-lamma anjahum idha hum yabghuna fi l-ardi bi-ghayri l-haqq: but when He saves them, at once they overstep on the earth without right. The verse finishes a scene that 10:22 began: travellers on a ship, a good wind that turns into a storm, waves from every side, and a cry to Allah alone with a promise of thanks if He saves them. This verse is the sequel, in twenty-five Arabic words. The rescue takes two of them, and the betrayal follows before the sentence has drawn breath.",
            "bn": "ফালাম্মা আনজাহুম ইযা হুম ইয়াবগূনা ফিল আরদি বিগাইরিল হাক্ক: অতঃপর তিনি যখন তাদের বাঁচিয়ে দেন, তখনই তারা যমীনে অন্যায়ভাবে সীমা ছাড়াতে থাকে। ১০:২২ যে দৃশ্য শুরু করেছিল, এ আয়াত সেটি শেষ করে। জাহাজে যাত্রী, অনুকূল হাওয়া হঠাৎ ঝড় হয়ে গেছে, চারদিক থেকে ঢেউ আসছে। তখন তারা একমাত্র আল্লাহকে ডাকে, আর কথা দেয়, বাঁচালে কৃতজ্ঞ হয়ে থাকবে। আরবিতে পঁচিশ শব্দের এ আয়াত তারই পরের অংশ। উদ্ধারের কথা আসে প্রথম দুই শব্দে, আর বাক্যটা দম নেওয়ার আগেই শুরু হয়ে যায় বিশ্বাসভঙ্গ।"
          },
          {
            "en": "At-Tabari reads the sequence as a broken promise. When Allah saved those who had thought, out at sea, that they were surrounded, and lifted the strain they were under, they went back on what they had promised Him. They overstepped on the earth, passing beyond what He had permitted them, into disbelief in Him and acting on His disobedience on its surface. Ibn Kathir describes the same turn from the other side: they carried on as if none of it had happened, and he sets beside it the words of 10:12, as if he had never called on Us for a harm that touched him.",
            "bn": "তাবারী পুরো ঘটনাটাকে দেখেন কথা ভাঙার ঘটনা হিসেবে। সাগরে যারা ভেবেছিল চারদিক থেকে ঘেরাও হয়ে গেছে, আল্লাহ তাদের সেই কষ্ট থেকে বাঁচালেন। আর তারা আল্লাহকে দেওয়া কথা ভেঙে ফেলল। যমীনে তারা সীমা ছাড়াল। আল্লাহ যতটুকুর অনুমতি দিয়েছিলেন তা পেরিয়ে চলে গেল কুফরিতে, আর যমীনের বুকে তাঁর নাফরমানিতে। ইবন কাসীর একই মোড়টা দেখান অন্য দিক থেকে। তারা এমনভাবে চলতে থাকে, যেন এসবের কিছুই ঘটেনি। পাশে তিনি এনে রাখেন ১০:১২ আয়াতের কথা: যেন যে বিপদ তাকে ছুঁয়েছিল, তার জন্য সে আমাকে কখনো ডাকেইনি।"
          },
          {
            "en": "The same pattern returns in 17:67, which Ibn Kathir's English abridgement quotes on the preceding verse: when harm touches you at sea, every other object of prayer vanishes except Him, and once He brings you safe to land, you turn away. Two verses earlier, 10:21 makes a related point about mercy after adversity, and the next verse, 10:24, moves from the ship to a field to give its parable of worldly life. Those belong to their own pages. This one stays with the rescued travellers and the sentence then addressed to everyone.",
            "bn": "একই ধারা আবার আসে ১৭:৬৭ আয়াতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আগের আয়াতের আলোচনায় সেটি উদ্ধৃত করে। সাগরে বিপদ ছুঁলে তিনি ছাড়া আর যাদের ডাকা হতো, সবাই হারিয়ে যায়। আর তিনি নিরাপদে ডাঙায় পৌঁছে দিলেই মানুষ মুখ ফিরিয়ে নেয়। দুই আয়াত আগে ১০:২১ কষ্টের পর রহমত পাওয়া নিয়ে কাছাকাছি একটি কথা বলে। পরের আয়াত ১০:২৪ জাহাজ ছেড়ে চলে যায় শস্যখেতে, দুনিয়ার জীবনের দৃষ্টান্ত দিতে। সেসব যার যার নিজের পাতায় আছে। এখানে আলোচনা থাকবে উদ্ধার পাওয়া যাত্রীদের নিয়ে, আর তার পর সবাইকে উদ্দেশ করে বলা বাক্যটি নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wound Gone Bad",
          "bn": "যে ক্ষত পেকে ওঠে"
        },
        "p": [
          {
            "en": "What is the baghy they return to? The commentators fetched for this verse give it different edges. At-Tabari, as above, makes it overstepping into disbelief and sins. Al-Muyassar and al-Qurtubi both gloss yabghuna as working corruption and sins on the earth. Al-Baghawi has them wronging and passing beyond Allah's command. The qualifier bi-ghayri l-haqq, without right, is read two ways as well: al-Baghawi explains it as by corruption, and al-Qurtubi as by denial of the truth.",
            "bn": "যে বাগইয়ের দিকে তারা ফিরে যায়, সেটা আসলে কী? এ আয়াতের যেসব তাফসীর সামনে আছে, সেগুলো শব্দটার ভিন্ন ভিন্ন দিক তুলে ধরে। তাবারীর কথা ওপরে এসেছে: কুফরি আর গুনাহর দিকে সীমা পেরোনো। মুয়াসসার ও কুরতুবী দুজনেই ইয়াবগূনার অর্থ করেন যমীনে ফাসাদ আর গুনাহর কাজ করা। বাগাভীর মতে তারা যুলুম করে, আর আল্লাহর হুকুমের সীমা ছাড়িয়ে যায়। বিগাইরিল হাক্ক, অর্থাৎ অন্যায়ভাবে, এ শর্তটিরও দুই রকম ব্যাখ্যা আছে। বাগাভী বলেন, ফাসাদের মাধ্যমে। কুরতুবী বলেন, সত্যকে মিথ্যা বলার মাধ্যমে।"
          },
          {
            "en": "Al-Qurtubi adds a note on the word itself. Baghy, he says, is corruption and shirk, taken from bagha l-jurh, said of a wound when it has gone bad. Its root sense is seeking: they seek to rise above others by means of corruption. The image is worth keeping. A wound festers when it is left untended after the first hurt, and these travellers had just been shown, in the storm, exactly who tends wounds. They walked off the ship and let the old infection back in.",
            "bn": "শব্দটি নিয়ে কুরতুবী আলাদা একটি কথা যোগ করেন। তাঁর মতে বাগই মানে ফাসাদ ও শিরক। শব্দটি এসেছে বাগাল জুরহু থেকে, ক্ষত পেকে উঠলে আরবরা যা বলে। আর এর মূল অর্থ খোঁজা বা চাওয়া। অর্থাৎ তারা ফাসাদের পথে অন্যদের উপরে উঠতে চায়। ছবিটা মনে রাখার মতো। প্রথম আঘাতের পর যত্ন না নিলে ক্ষত পেকে ওঠে। আর ঝড়ের মধ্যে এ যাত্রীরা নিজের চোখে দেখেছিল, ক্ষতে মলম কে লাগান। তবু জাহাজ থেকে নেমেই তারা পুরোনো সংক্রমণকে আবার ঢুকতে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincere Only in the Storm",
          "bn": "খাঁটি শুধু ঝড়ের সময়"
        },
        "p": [
          {
            "en": "As-Sa'di names the overstepping most precisely. They forgot that hardship and that prayer, and what they had bound themselves to, and they associated partners with Allah, the very One they had admitted is the only one who rescues them from hardships and lifts their distress. Then he asks the question the verse leaves hanging: why did they not make their worship sincere for Allah in ease, as they made it sincere in hardship? But this baghy, he adds, brings its harm back on them, and that is why the verse goes on as it does.",
            "bn": "সীমালঙ্ঘনটা কী, সবচেয়ে স্পষ্ট করে বলেন সা'দী। তারা সেই কষ্ট ভুলে গেল, সেই দোয়া ভুলে গেল, নিজেরা নিজেদের উপর যা বাধ্যতামূলক করে নিয়েছিল তাও ভুলে গেল। তারপর আল্লাহর সঙ্গে শরীক করল। অথচ তারা নিজেরাই মেনে নিয়েছিল, বিপদ থেকে একমাত্র তিনিই বাঁচান, সংকট একমাত্র তিনিই দূর করেন। এরপর সা'দী সেই প্রশ্নটা করেন, যা আয়াতের মধ্যে ঝুলে আছে: কষ্টের সময় যেমন ইবাদত খাঁটি করেছিল, আরামের সময় কেন তেমন করল না? তবে এ বাগইয়ের পরিণাম তাদের উপরই ফিরে আসে, তিনি বলেন। তাই আয়াতটি পরের কথাটা বলে।"
          },
          {
            "en": "Ibn Kathir's English abridgement, which treats 10:21 to 10:23 together, explains what the promised thanks of 10:22 meant: we will not ascribe partners to You, and we will worship You alone afterwards as we are calling on You here and now. So the gratitude on offer was tawhid kept after the danger. The real test, then, was never the storm, where sincerity came easily because nothing else was left. It was the calm on land afterwards, when the other things came back into view.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১০:২১ থেকে ১০:২৩ একসঙ্গে আলোচনা করে। সেখানে ১০:২২ আয়াতে দেওয়া কৃতজ্ঞতার কথার অর্থ বলা হয়েছে এভাবে: আমরা তোমার সঙ্গে কাউকে শরীক করব না, এখন যেমন একমাত্র তোমাকে ডাকছি, পরেও শুধু তোমারই ইবাদত করব। অর্থাৎ যে কৃতজ্ঞতার কথা দেওয়া হয়েছিল, তা হলো বিপদ কেটে যাওয়ার পরও তাওহীদে টিকে থাকা। আসল পরীক্ষা তাই ঝড় ছিল না। ঝড়ের মধ্যে খাঁটি হওয়া সহজ, কারণ তখন আর কিছুই বাকি থাকে না। পরীক্ষা ছিল ডাঙার শান্ত সময়টা, যখন বাকি সবকিছু আবার চোখের সামনে ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Harm Travels Inward",
          "bn": "ক্ষতির গন্তব্য নিজের দিকে"
        },
        "p": [
          {
            "en": "Ya ayyuha n-nas: the address widens from them to O people. Innama baghyukum 'ala anfusikum: your overstepping is only against yourselves. The commentators read against as the direction in which the harm travels. Al-Muyassar, al-Baghawi and al-Qurtubi say its ill consequence returns upon you, and as-Sa'di says the same of the rescued. At-Tabari: your transgression is upon yourselves, and it is yourselves you wrong. Ibn Kathir: it is you who will taste the evil end of this overstepping, and you will harm no one besides yourselves by it.",
            "bn": "ইয়া আইয়ুহান নাস: সম্বোধন এবার ছড়িয়ে পড়ে। আগে ছিল 'তারা', এখন 'হে মানুষ'। ইন্নামা বাগইয়ুকুম আলা আনফুসিকুম: তোমাদের সীমালঙ্ঘন কেবল তোমাদের নিজেদেরই বিরুদ্ধে। 'বিরুদ্ধে' শব্দটিকে তাফসীরকারেরা পড়েন ক্ষতির গতিপথ হিসেবে। মুয়াসসার, বাগাভী ও কুরতুবী বলেন, এর মন্দ পরিণাম তোমাদের উপরই ফিরে আসে। সা'দীও উদ্ধার পাওয়া লোকদের বেলায় একই কথা বলেন। তাবারীর ভাষায়: তোমরা যে বাড়াবাড়ি করো, তা তোমাদের নিজেদের উপর, আর যুলুম তোমরা নিজেদেরই করছ। ইবন কাসীর বলেন, এ সীমালঙ্ঘনের মন্দ ফল তোমরা নিজেরাই ভোগ করবে, এর দ্বারা নিজেদের ছাড়া আর কারও ক্ষতি করবে না।"
          },
          {
            "en": "Al-Qurtubi relays from the grammarian an-Nahhas a fine distinction, which he calls a subtle point between the two meanings. If the enjoyment of worldly life is the predicate of your baghy, then against yourselves means against one another, as in 24:61, greet yourselves, and 9:128, a messenger from yourselves. If against yourselves is itself the predicate, the meaning is that your corruption returns on you, as in 17:7, and if you do evil, it is against them. The first reading names a victim among you; the second names where the account finally settles.",
            "bn": "কুরতুবী ব্যাকরণবিদ নাহহাস থেকে একটি সূক্ষ্ম পার্থক্য তুলে আনেন। তাঁর ভাষায়, দুই অর্থের মাঝে একটা সূক্ষ্ম কথা আছে। 'দুনিয়ার জীবনের ভোগ' যদি 'তোমাদের বাগই'-এর বিধেয় হয়, তবে 'নিজেদের বিরুদ্ধে' মানে একে অপরের বিরুদ্ধে। যেমন ২৪:৬১ আয়াতে, নিজেদের সালাম দাও, আর ৯:১২৮ আয়াতে, তোমাদের নিজেদের মধ্য থেকে একজন রাসূল। আর যদি 'নিজেদের বিরুদ্ধে' কথাটাই বিধেয় হয়, তবে অর্থ দাঁড়ায়: তোমাদের ফাসাদ তোমাদের দিকেই ফিরে আসে। যেমন ১৭:৭ আয়াতে, আর মন্দ করলে তা নিজেদেরই জন্য। প্রথম পাঠ তোমাদের মধ্যেই একজন ভুক্তভোগী দেখায়। দ্বিতীয় পাঠ দেখায়, শেষ হিসাবটা কোথায় গিয়ে মেটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Breaks",
          "bn": "বাক্য থামে কোথায়"
        },
        "p": [
          {
            "en": "That distinction turns on how mata'a l-hayati d-dunya, the enjoyment of worldly life, attaches to what comes before. One reading starts a new sentence after against yourselves. At-Tabari, in his main explanation, takes it so: this which you are in is the enjoyment of worldly life, a provision to get you through your immediate world, and he compares 46:35, balagh, meaning this is a balagh. Al-Baghawi gives the same parsing, with the same verse. Al-Qurtubi says the speech is complete at against yourselves, then begins anew: it is the enjoyment of worldly life, and it does not last.",
            "bn": "পার্থক্যটা নির্ভর করে মাতাআল হায়াতিদ দুনইয়া, অর্থাৎ দুনিয়ার জীবনের ভোগ, কথাটা আগের অংশের সঙ্গে কীভাবে জুড়েছে তার উপর। এক পাঠে 'নিজেদের বিরুদ্ধে'-র পর নতুন বাক্য শুরু হয়। তাবারী তাঁর মূল ব্যাখ্যায় এভাবেই পড়েন: তোমরা যার মধ্যে আছ, তা দুনিয়ার জীবনের ভোগ, এ দুনিয়ায় দিন পার করার মতো সামান্য সম্বল। তুলনা হিসেবে তিনি আনেন ৪৬:৩৫ আয়াতের 'বালাগ' শব্দ, যার অর্থ: এটা এক বালাগ। বাগাভীও একই আয়াত টেনে একইভাবে বাক্য ভাগ করেন। কুরতুবী বলেন, 'নিজেদের বিরুদ্ধে'-তে কথা শেষ। তারপর নতুন করে শুরু: এটা দুনিয়ার জীবনের ভোগ, আর এর কোনো স্থায়িত্ব নেই।"
          },
          {
            "en": "The other reading keeps it one sentence: your baghy is the enjoyment of worldly life. At-Tabari allows it as a second possibility: your baghy in this life is against yourselves, because by your disbelief you earn them Allah's anger, as though He had said your baghy is an enjoyment of worldly life. Al-Baghawi records it with it is said: the speech is continuous, and the sense is that your baghy is an enjoyment of this life that is no fit provision for the return, since by it you incur Allah's anger. An-Nahhas, through al-Qurtubi, parses it this way first.",
            "bn": "অন্য পাঠে পুরোটা একটাই বাক্য: তোমাদের বাগই দুনিয়ার জীবনের ভোগ। তাবারী একে দ্বিতীয় সম্ভাবনা হিসেবে রাখেন। দুনিয়ার জীবনে তোমাদের বাগই তোমাদের নিজেদেরই বিরুদ্ধে, কারণ কুফরির মাধ্যমে তোমরা নিজেদের উপর আল্লাহর গযব টেনে আনছ। যেন বলা হলো, তোমাদের বাগই দুনিয়ার জীবনের এক ভোগমাত্র। বাগাভী 'বলা হয়' দিয়ে এ মতটি উল্লেখ করেন। তাঁর বর্ণনায় বাক্যটা টানা, আর অর্থ: তোমাদের বাগই দুনিয়ার এক ভোগ, যা আখিরাতের পাথেয় হওয়ার উপযুক্ত নয়, কারণ এর দ্বারা তোমরা আল্লাহর গযবের উপযুক্ত হয়ে পড়ো। কুরতুবীর উদ্ধৃতিতে নাহহাস প্রথমে এভাবেই বাক্য বিশ্লেষণ করেন।"
          },
          {
            "en": "Al-Qurtubi also reports from Sufyan ibn 'Uyayna that the meaning is that baghy is the enjoyment of worldly life in the sense that its punishment is hastened to its doer in this world, as the saying goes, al-baghyu masra'a, overstepping is a place of falling. As-Sa'di draws the moral without taking a side in the grammar: the most you can hope to gain by your baghy and your flight from sincerity is a scrap of the world's debris and a little standing, soon over, which you will leave against your will. The commentators do not settle on one parsing, and neither does this article.",
            "bn": "কুরতুবী সুফিয়ান ইবন উয়াইনা থেকেও একটি মত বর্ণনা করেন। বাগই দুনিয়ার জীবনের ভোগ, মানে এর শাস্তি দুনিয়াতেই অপরাধীর কাছে আগেভাগে পৌঁছে যায়। যেমন প্রবাদ আছে, আলবাগইউ মাসরাআ, সীমালঙ্ঘন মানুষকে আছড়ে ফেলে। ব্যাকরণের কোনো পক্ষ না নিয়ে সা'দী শিক্ষাটা টেনে আনেন। বাগই করে আর আল্লাহর প্রতি খাঁটি থাকা থেকে পালিয়ে বড়জোর যা পাওয়ার আশা করা যায়, তা দুনিয়ার আবর্জনার এক টুকরো আর সামান্য মানমর্যাদা। তা দ্রুত শেষ হবে, আর অনিচ্ছা সত্ত্বেও তা ছেড়ে চলে যেতে হবে। তাফসীরকারেরা কোনো একটি বিশ্লেষণে স্থির হননি, এ লেখাও হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mata'a, With Fatha or Damma",
          "bn": "মাতাআ: যবর, নাকি পেশ"
        },
        "p": [
          {
            "en": "One detail of reading sits under all this. The mushaf in common use, which follows the reading of Hafs, has mata'a with the accusative ending, nasb. Al-Baghawi notes that Hafs reads it with nasb and explains it as you enjoy the enjoyment of worldly life. At-Tabari, however, builds his explanation on the nominative, raf', and states that the readers read it with raf' except 'Abd Allah ibn Abi Ishaq, who read nasb, making it a circumstantial accusative: your baghy is against yourselves, as an enjoyment in this life.",
            "bn": "এ আলোচনার নিচে কিরাআতের একটি খুঁটিনাটি আছে। প্রচলিত মুসহাফ হাফসের কিরাআত অনুসরণ করে, আর সেখানে মাতাআ শব্দের শেষে যবর, অর্থাৎ নসব। বাগাভী উল্লেখ করেন, হাফস একে নসব দিয়ে পড়েন। তার অর্থ তিনি করেন: তোমরা দুনিয়ার জীবনের ভোগ ভোগ করছ। তাবারী অবশ্য তাঁর ব্যাখ্যা দাঁড় করান পেশ, অর্থাৎ রফ'-এর উপর। তাঁর বক্তব্য, আবদুল্লাহ ইবন আবী ইসহাক ছাড়া বাকি কারীরা একে রফ' দিয়ে পড়েছেন। ইবন আবী ইসহাক পড়েছেন নসব দিয়ে, অবস্থাবাচক হিসেবে: তোমাদের বাগই তোমাদের নিজেদের বিরুদ্ধে, দুনিয়ার জীবনে এক ভোগ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi likewise names Ibn Abi Ishaq for the nasb, and lists ways to parse it: as a verbal noun, you enjoy an enjoyment; with a dropped preposition, for the sake of an enjoyment; as a state, enjoying; or as an adverb, in the enjoyment of this life. The count of readers is at-Tabari's, in his own words; the text recited in the Hafs mushaf carries the nasb. On either vowel the commentators draw a close sense from the phrase: what overstepping gains belongs to this world, and does not last.",
            "bn": "কুরতুবীও নসবের পাঠ ইবন আবী ইসহাকের নামে উল্লেখ করেন, আর এর কয়েকটি ব্যাকরণগত ব্যাখ্যা দেন। ক্রিয়াবাচক বিশেষ্য হিসেবে: তোমরা ভোগ করছ। অব্যয় বাদ পড়েছে ধরে: ভোগের জন্য। অবস্থাবাচক হিসেবে: ভোগরত অবস্থায়। অথবা স্থান বা কালবাচক হিসেবে: দুনিয়ার জীবনের ভোগের মধ্যে। কারীদের সংখ্যার হিসাবটা তাবারীর, তাঁর নিজের কথায়। আর হাফসের মুসহাফে যা তিলাওয়াত হয়, তাতে নসবই আছে। যবর হোক বা পেশ, তাফসীরকারেরা কথাটা থেকে কাছাকাছি অর্থই বের করেন: সীমালঙ্ঘন যা এনে দেয়, তা এ দুনিয়ার জিনিস, আর তা টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sin Repaid Early",
          "bn": "আগেভাগে পাওয়া সাজা"
        },
        "p": [
          {
            "en": "On your baghy is against yourselves, Ibn Kathir adds as comes in the hadith, without naming a collection. At-Tirmidhi records it from Abu Bakrah: \"There is no sin more worthy of Allah hastening the punishment upon its practitioner in the world – along with what is in store for him in the Hereafter – than tyranny and severing the ties of kinship.\" At-Tirmidhi grades it hasan sahih (Tirmidhi 2511). Abu Dawud (4902) and Ibn Majah (4211) carry it too. It is a general narration that Ibn Kathir brings to illustrate the clause, not one reported as attached to this verse.",
            "bn": "'তোমাদের বাগই তোমাদের নিজেদেরই বিরুদ্ধে' কথাটির আলোচনায় ইবন কাসীর 'যেমন হাদীসে এসেছে' বলে একটি হাদীস আনেন, কোনো সংকলনের নাম না বলে। তিরমিযী আবূ বাকরা (রাঃ) থেকে হাদীসটি বর্ণনা করেছেন: \"বাগই ও আত্মীয়তার সম্পর্ক ছিন্ন করার চেয়ে বেশি উপযুক্ত এমন কোনো গুনাহ নেই, যার শাস্তি আল্লাহ দুনিয়াতেই অপরাধীকে আগেভাগে দেবেন, আখিরাতে তার জন্য যা জমা রাখেন তার সঙ্গে।\" (আমাদের অনুবাদ) তিরমিযী একে হাসান সহীহ বলেছেন (তিরমিযী ২৫১১)। আবূ দাউদ (৪৯০২) ও ইবন মাজাহ (৪২১১)-ও এটি বর্ণনা করেছেন। এটি একটি সাধারণ হাদীস। ইবন কাসীর আয়াতের এ অংশ বোঝাতে এটি এনেছেন, এ আয়াতের সঙ্গে যুক্ত করে বর্ণিত হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an draws from the clause that the curse of injustice is certain, and that its doer meets its consequences in this world before matters are settled in the Hereafter. It cites a related saying pairing quick reward for kindness to relatives with quick punishment for injustice and severing; Ibn Majah (4212) records a narration on that theme from 'A'isha, and Ibn Majah gives no grading. Ma'arif also relays, via Mazhari, from Abu sh-Shaykh and Ibn Marduwayh, a narration from 'A'isha about sins that recoil on whoever commits them. It is not graded there, and this article does not quote it.",
            "bn": "মাআরিফুল কুরআন এ অংশ থেকে সিদ্ধান্ত টানে, যুলুমের অভিশাপ নিশ্চিত। আখিরাতে ফয়সালা হওয়ার অনেক আগে দুনিয়াতেই যালিমকে এর পরিণাম ভোগ করতে হয়। সেখানে একটি সম্পর্কিত হাদীসের উল্লেখ আছে, যেখানে আত্মীয়দের প্রতি সদাচরণের দ্রুত প্রতিদান আর যুলুম ও সম্পর্কচ্ছেদের দ্রুত শাস্তির কথা পাশাপাশি এসেছে। ইবন মাজাহ (৪২১২) এ বিষয়ে আয়েশা (রাঃ) থেকে একটি বর্ণনা এনেছেন, তবে ইবন মাজাহ কোনো মান উল্লেখ করেননি। মাআরিফুল কুরআন মাযহারীর সূত্রে আবুশ শাইখ ও ইবন মারদুওয়াইহ থেকে আয়েশা (রাঃ)-এর আরেকটি বর্ণনাও আনে, এমন গুনাহ নিয়ে যা কর্তার ঘাড়েই ফিরে আসে। সেখানে এর কোনো মান বলা হয়নি, আর এ লেখায় তা উদ্ধৃত করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Deed Told Back",
          "bn": "প্রতিটি আমল ফিরে শোনানো"
        },
        "p": [
          {
            "en": "Thumma ilayna marji'ukum fa-nunabbi'ukum bima kuntum ta'malun: then to Us is your return, and We will inform you of what you used to do. At-Tabari: after that, after death, your return and destination is to Us; We will tell you on the Day of Resurrection of the disobedience you did in the world, and repay you for the deeds you sent ahead. Al-Muyassar: We will inform you of all your deeds and hold you to account for them. As-Sa'di finds in the close the utmost warning to them against carrying on as they were.",
            "bn": "সুম্মা ইলাইনা মারজিউকুম ফানুনাব্বিউকুম বিমা কুনতুম তা'মালূন: তারপর আমার কাছেই তোমাদের ফিরে আসা, তখন আমি তোমাদের জানিয়ে দেব তোমরা কী করতে। তাবারী বলেন, এরপর, মৃত্যুর পর, আমার কাছেই তোমাদের ফেরা আর শেষ ঠিকানা। দুনিয়ায় আল্লাহর যত নাফরমানি করেছ, কিয়ামতের দিন আমি তা তোমাদের জানাব, আর আগে পাঠানো আমলের প্রতিদান দেব। মুয়াসসার বলেন, তোমাদের সব আমলের খবর দেব আর সেগুলোর হিসাব নেব। সা'দী আয়াতের এই শেষাংশে দেখেন চূড়ান্ত সতর্কবাণী, যেন তারা যা করছিল তাতে আর অটল না থাকে।"
          },
          {
            "en": "Ibn Kathir closes with words of his own: We will tell you of all your deeds and pay them to you in full, so whoever finds good, let him praise Allah, and whoever finds otherwise, let him blame none but himself. The verse describes people rescued from the sea who then overstep, and it warns all people. It names nobody living and licenses nothing against any person or community today. Nobody may point at a neighbour who recovered from illness or loss and say he is among these. Its use is inward.",
            "bn": "ইবন কাসীর শেষ করেন নিজের ভাষায়: তোমাদের সব আমলের খবর দেব, আর তার পুরো প্রতিদান দেব। তাই যে ভালো পাবে, সে আল্লাহর প্রশংসা করুক। আর যে অন্য কিছু পাবে, সে যেন নিজেকে ছাড়া আর কাউকে দোষ না দেয়। আয়াতটি সাগর থেকে উদ্ধার পেয়ে সীমা ছাড়ানো লোকদের বর্ণনা দেয়, আর সব মানুষকে সতর্ক করে। আজকের কোনো জীবিত মানুষের নাম এতে নেই। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এটি দেয় না। রোগ বা বিপদ কাটিয়ে ওঠা কোনো প্রতিবেশীর দিকে আঙুল তুলে কেউ বলতে পারে না, এ সেই লোক। আয়াতটির কাজ ভেতরের দিকে।"
          },
          {
            "en": "Most rescues in an ordinary life are not storms at sea, but the shape can be the same: a promise in the hard hour, then ease, then forgetting. So the questions are practical. What did I promise in my last hardship, and did I keep it? Is my sincerity in comfort what it was in fear? What have I gained by overstepping on someone, and how much of it is left? And when my deeds are told back to me, will I find cause to praise Allah, or only myself to blame?",
            "bn": "সাধারণ জীবনের উদ্ধারগুলো বেশিরভাগ সময় সাগরের ঝড় নয়। তবে ধরনটা একই হতে পারে: কঠিন মুহূর্তে কথা দেওয়া, তারপর স্বস্তি, তারপর ভুলে যাওয়া। তাই প্রশ্নগুলো একেবারে বাস্তব। শেষ বিপদে আমি কী কথা দিয়েছিলাম, রেখেছি কি? ভয়ের সময় আমার যে খাঁটি ভাব ছিল, আরামের সময়ও কি তা আছে? কারও উপর সীমা ছাড়িয়ে আমি কী পেয়েছি, আর তার কতটুকু এখনো বাকি? আর আমার আমল যখন আমাকে পড়ে শোনানো হবে, তখন কি আল্লাহর প্রশংসা করার মতো কিছু পাব, নাকি দোষ দেওয়ার মতো শুধু নিজেকেই?"
          }
        ]
      }
    ]
  },
  "10:24": {
    "sections": [
      {
        "h": {
          "en": "After the Rescue at Sea",
          "bn": "সাগর থেকে বেঁচে ফেরার পর"
        },
        "p": [
          {
            "en": "The verse opens with innama, only, and it takes up the last phrase of the verse before it. Surah Yunus has just put travellers on a ship: a good wind, then a storm, waves from every side, a sincere cry to Allah and a promise to be thankful (10:22). Then 10:23: when He saves them, at once they transgress on the earth without right, and they are told that their transgression falls only on themselves, mata' al-hayat ad-dunya, the enjoyment of worldly life, and that to Allah is their return.",
            "bn": "আয়াতটি শুরু হয় ইন্নামা দিয়ে, অর্থাৎ ‘কেবল’। আর তা ধরে আগের আয়াতের শেষ কথাটি। সূরা ইউনুস এইমাত্র কিছু যাত্রীকে নৌকায় তুলেছে। অনুকূল হাওয়া, তারপর ঝড়, চারদিক থেকে ঢেউ, আল্লাহর কাছে খাঁটি মনে ফরিয়াদ আর শুকরগুজার হওয়ার ওয়াদা (১০:২২)। তারপর ১০:২৩: তিনি তাদের বাঁচিয়ে দিলেই তারা জমিনে অন্যায়ভাবে বাড়াবাড়ি শুরু করে। তাদের বলা হয়, এ বাড়াবাড়ির বোঝা তোমাদেরই ঘাড়ে, এ তো দুনিয়ার জীবনের ভোগ মাত্র, আর ফিরতে হবে আল্লাহরই কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Likened to What, Exactly",
          "bn": "তুলনাটা আসলে কীসের"
        },
        "p": [
          {
            "en": "The commentators do not all name the same thing as the subject of the likeness. Al-Qurtubi says the verse is tashbih and tamthil, comparison and parable: the description of worldly life in its passing away and vanishing, its slight worth and the pleasures taken in it, is like water. Al-Baghawi keeps to the first two, its passing and its vanishing. Ibn Kathir names the bloom of worldly life and its adornment, and the swiftness of its ending. ",
            "bn": "উপমাটা ঠিক কীসের, এ নিয়ে তাফসীরকারেরা সবাই একই জিনিসের নাম করেন না। কুরতুবী বলেন, আয়াতটি তাশবীহ ও তামসীল, অর্থাৎ তুলনা ও দৃষ্টান্ত। দুনিয়ার জীবনের বিলীন হয়ে যাওয়া, মিটে যাওয়া, তার সামান্য মূল্য আর তার ভেতরের মজা, এ সবের অবস্থা পানির মতো। বাগাভী প্রথম দুটিতেই থামেন: বিলীন হওয়া আর মিটে যাওয়া। ইবন কাসীর বলেন দুনিয়ার জীবনের চাকচিক্য ও সাজসজ্জার কথা, আর কত দ্রুত তা শেষ হয়ে যায় সে কথা। "
          },
          {
            "en": "At-Tabari and the Muyassar make the subject more pointed. At-Tabari: the likeness of what you vaunt in this world and boast of, its adornment and its wealth, together with the spoiling attached to it and its passing by annihilation and death. The Muyassar: worldly life and the adornment and wealth you boast of in it. And at-Tabari draws his point at the end of the story: so annihilation comes upon what you vaunt, as Our decree destroyed these plants after their beauty.",
            "bn": "তাবারী আর মুয়াসসার বিষয়টাকে আরও নির্দিষ্ট করেন। তাবারীর ভাষায়: দুনিয়ার যে সাজসজ্জা আর ধনসম্পদ নিয়ে তোমরা বড়াই করো, গর্ব করো, তার সঙ্গে জুড়ে দেওয়া আছে ঘোলাটে ভাব আর তিক্ততা, আর শেষে আছে মৃত্যু ও বিনাশ। এ সবের দৃষ্টান্ত ওই পানি। মুয়াসসার বলে: দুনিয়ার জীবন আর তাতে যে সাজসজ্জা ও সম্পদ নিয়ে তোমরা গর্ব করো। তাবারী নিজের সিদ্ধান্ত টানেন গল্পের শেষে এসে: আমার ফয়সালা যেমন সৌন্দর্যের পর এ উদ্ভিদ ধ্বংস করেছে, তোমাদের গর্বের জিনিসের উপরও তেমনি বিনাশ নেমে আসে।"
          },
          {
            "en": "As-Sa'di reads it as an exact picture of the world. Its pleasures, desires and rank bloom for their owner a short while, and once complete they fade; either they leave him or he leaves them, and he is left empty-handed, his heart full of worry, grief and regret. Two reports from Qatada move the focus onto the person. In at-Tabari he swears that whoever clings to the world and bends over it, the world is about to spit him out. In al-Baghawi, Allah's command reaches whoever clings to the world when he is at his most heedless.",
            "bn": "সা'দীর চোখে এ দুনিয়ার হুবহু ছবি। দুনিয়ার মজা, কামনা আর পদমর্যাদা অল্প কিছুদিন মালিকের চোখে ঝলমল করে। পূর্ণ হতেই তা ম্লান হয়ে আসে। হয় তা মালিককে ছেড়ে যায়, নয়তো মালিক তাকে ছেড়ে যায়। হাত থাকে খালি, আর মন ভরে থাকে দুশ্চিন্তা, দুঃখ আর আফসোসে। কাতাদার দুটি বক্তব্য নজরটা সরিয়ে আনে মানুষটার দিকে। তাবারীর বর্ণনায় তিনি কসম করে বলেন, যে দুনিয়া আঁকড়ে ধরে তার উপর ঝুঁকে থাকে, দুনিয়া তাকে প্রায় ছুড়ে ফেলল বলে। বাগাভীর বর্ণনায়, দুনিয়া আঁকড়ে থাকা মানুষের কাছে আল্লাহর হুকুম আসে ঠিক তখন, যখন সে সবচেয়ে বেখবর।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain and What Mingled",
          "bn": "বৃষ্টি আর মিশে যাওয়া উদ্ভিদ"
        },
        "p": [
          {
            "en": "Ka-ma'in anzalnahu mina s-sama': like water We sent down from the sky, which at-Tabari and the Muyassar both gloss as rain sent from the sky to the earth. Fa-khtalata bihi nabatu l-ard: at-Tabari reads it as kinds of plants growing by that rain, mixed with one another. He cites Ibn Abbas: it mingled, and by the water grew every colour of what people eat, wheat, barley, the other grains, herbs and fruits, and what livestock and grazing animals eat of grass and pasture.",
            "bn": "কা-মাইন আনযালনাহু মিনাস সামা: যেন পানি, যা আমি আকাশ থেকে নামিয়েছি। তাবারী ও মুয়াসসার দুজনেই এর ব্যাখ্যা দেন আকাশ থেকে জমিনে পাঠানো বৃষ্টি বলে। ফাখতালাতা বিহি নাবাতুল আরদ: তাবারীর পাঠে, সেই বৃষ্টিতে নানা জাতের উদ্ভিদ গজাল, একটার সঙ্গে আরেকটা মিশে। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: মিশে গেল, আর পানিতে গজাল মানুষের খাবারের সব রকম ফসল। গম, যব, অন্যান্য শস্য, শাকসবজি আর ফল। সঙ্গে গবাদি ও চরে বেড়ানো পশুর খাবার ঘাস আর চারণভূমির লতাপাতা।"
          },
          {
            "en": "Al-Qurtubi defines ikhtilat as things entering into one another, and records two ways of dividing the words. Nafi' is reported to have paused at fa-khtalata: the water mixed with the earth, and then a new clause, by it came the plants of the earth in many colours. Without that pause the plants are the subject: they mixed with the rain, drank of it, grew moist, fair and green. As for who eats, al-Qurtubi lists grains, fruits and herbs for people, pasture, straw and barley for livestock.",
            "bn": "কুরতুবী ইখতিলাতের সংজ্ঞা দেন: একটা জিনিসের ভেতরে আরেকটা ঢুকে যাওয়া। শব্দগুলো কোথায় ভাগ হবে, সে বিষয়ে তিনি দুটি মত আনেন। নাফে' সম্পর্কে বর্ণিত আছে, তিনি ফাখতালাতা-তে থামতেন। তখন অর্থ দাঁড়ায়: পানি মাটির সঙ্গে মিশল। তারপর নতুন বাক্য: তা দিয়েই এল জমিনের নানা রঙের উদ্ভিদ। না থামলে উদ্ভিদই কর্তা। উদ্ভিদ বৃষ্টির সঙ্গে মিশল, তা পান করল, সতেজ হলো, সুন্দর আর সবুজ হয়ে উঠল। কারা খায়, তারও তালিকা দেন কুরতুবী। মানুষের জন্য শস্য, ফল আর শাকসবজি, পশুর জন্য ঘাস, খড় আর যব।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth Puts On Gold",
          "bn": "জমিন যখন সোনালি সাজে"
        },
        "p": [
          {
            "en": "Hatta idha akhadhati l-ardu zukhrufaha: until, when the earth has taken its zukhruf. Al-Qurtubi glosses it as its beauty and adornment, and says that zukhruf is the perfection of a thing's beauty, which is why gold is called zukhruf. At-Tabari: its beauty and splendour appeared. Ibn Kathir adds one telling word: its adornment, the one that perishes. Al-Baghawi paints the flowers green, red, yellow and white.",
            "bn": "হাত্তা ইযা আখাযাতিল আরদু যুখরুফাহা: অবশেষে জমিন যখন তার যুখরুফ ধারণ করল। কুরতুবীর ব্যাখ্যায় যুখরুফ মানে তার রূপ আর সাজ। তিনি বলেন, কোনো জিনিসের সৌন্দর্যের পূর্ণতাকেই যুখরুফ বলে, আর এ কারণেই সোনাকেও যুখরুফ বলা হয়। তাবারী বলেন: তার রূপ আর ঔজ্জ্বল্য ফুটে উঠল। ইবন কাসীর একটি শব্দ যোগ করেন, আর সেটাই আসল কথা: সেই সাজ, যা ফুরিয়ে যায়। বাগাভী ফুলগুলোকে রাঙান সবুজ, লাল, হলুদ আর সাদায়।"
          },
          {
            "en": "Wa-zzayyanat: and it adorned itself. At-Tabari and al-Baghawi both say it means tazayyanat, and at-Tabari reports Qatada's gloss: it grew and became fair. Ibn Kathir: it became fair with what came out of its hills, fresh flowers of many shapes and colours; al-Qurtubi: with grains, fruits and flowers. Both at-Tabari and al-Qurtubi explain the form. The ta was merged into the za, at-Tabari says because the two are pronounced close together, and an alif was added to begin the word, since a letter without a vowel cannot open speech.",
            "bn": "ওয়াযযাইয়ানাত: আর সে সেজে উঠল। তাবারী ও বাগাভী দুজনেই বলেন, এর মানে তাযাইয়ানাত। তাবারী কাতাদার ব্যাখ্যাও আনেন: গাছপালা গজাল আর জমিন সুন্দর হলো। ইবন কাসীরের ভাষায়, টিলাগুলো থেকে বেরিয়ে আসা নানা আকার ও রঙের তাজা ফুলে জমিন সুন্দর হলো। কুরতুবী বলেন শস্য, ফল আর ফুলের কথা। শব্দের গঠনটাও তাবারী ও কুরতুবী খুলে বলেন। তা হরফটি যা-এর ভেতরে মিশে গেছে, তাবারীর মতে দুটির উচ্চারণের জায়গা কাছাকাছি বলে। আর শুরুতে একটি আলিফ যোগ হয়েছে, কারণ স্বরহীন হরফ দিয়ে কথা শুরু করা যায় না।"
          },
          {
            "en": "On the reading itself, at-Tabari says the general body of reciters in the Hijaz and Iraq read wa-zzayyanat, while Abu l-Aliya, Abu Raja', al-A'raj and others are reported to have read wa-azyanat, and he judges wa-zzayyanat correct by the agreement of the authoritative reciters. Al-Qurtubi gives wa-tazayyanat, the unmerged form, from Ibn Mas'ud and Ubayy ibn Ka'b, and al-Baghawi gives it from Ibn Mas'ud; al-Qurtubi gives wa-azyanat from al-Hasan, al-A'raj and Abu l-Aliya, meaning it brought forth its adornment, the crop. No fetched commentary records a variant for zukhrufaha.",
            "bn": "পাঠ নিয়ে তাবারী বলেন, হিজায ও ইরাকের অধিকাংশ কারী পড়েছেন ওয়াযযাইয়ানাত। আবুল আলিয়া, আবু রাজা, আ'রাজ ও আরও কয়েকজনের নামে বর্ণিত আছে ওয়া-আযইয়ানাত। তাবারীর রায়: নির্ভরযোগ্য কারীদের ঐকমত্যের কারণে ওয়াযযাইয়ানাতই সঠিক। কুরতুবী ইবন মাসউদ (রাঃ) ও উবাই ইবন কা'ব (রাঃ)-এর নামে আনেন না-মেলানো রূপ ওয়া-তাযাইয়ানাত, আর বাগাভী তা আনেন ইবন মাসউদ (রাঃ)-এর নামে। কুরতুবী হাসান, আ'রাজ ও আবুল আলিয়ার নামে আনেন ওয়া-আযইয়ানাত, যার মানে জমিন তার সাজ, অর্থাৎ ফসল, বের করে আনল। যুখরুফাহা শব্দের কোনো ভিন্ন পাঠ আমাদের সংগ্রহ করা তাফসীরগুলোতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain of the Harvest",
          "bn": "ফসল ঘরে তোলার নিশ্চয়তা"
        },
        "p": [
          {
            "en": "Wa-zanna ahluha annahum qadiruna 'alayha: and its people thought they had power over it. Al-Qurtubi glosses zanna here as ayqana, became certain, so the owners are not guessing but sure. Ibn Kathir names them as those who sowed and planted it. Power over what? At-Tabari: over what it had grown. Ibn Kathir: over cutting and harvesting it. Al-Qurtubi and the Muyassar: over its harvest and the benefit of it. Al-Baghawi lists the cutting of the dates, the picking of the fruit and the reaping.",
            "bn": "ওয়া যান্না আহলুহা আন্নাহুম কাদিরূনা আলাইহা: আর তার মালিকেরা ভাবল, এর উপর তাদের পূর্ণ ক্ষমতা। কুরতুবী এখানে যান্না-র অর্থ করেন আইকানা, অর্থাৎ নিশ্চিত হলো। মালিকেরা তাই আন্দাজ করছে না, তারা নিশ্চিত। ইবন কাসীর জানান, এরা সেই লোক যারা বীজ বুনেছে, চারা লাগিয়েছে। কীসের উপর ক্ষমতা? তাবারী বলেন: জমিন যা উৎপন্ন করেছে তার উপর। ইবন কাসীর: কেটে ঘরে তোলার উপর। কুরতুবী ও মুয়াসসার: ফসল কাটা আর তা কাজে লাগানোর উপর। বাগাভী তালিকা দেন খেজুর কাটা, ফল পাড়া আর ফসল তোলার।"
          },
          {
            "en": "There is a small point of grammar here. The pronoun in 'alayha is feminine and points back to the earth, but at-Tabari says the meaning is the plants, since the context makes clear what is meant; al-Qurtubi and al-Baghawi say the same, and add that it is also said to refer to the crop, or to the adornment. As-Sa'di describes the inner state behind the certainty: a greed arose in them that this would continue and last, because their wishes had come to rest there and their wants ended in it.",
            "bn": "এখানে ব্যাকরণের ছোট একটা কথা আছে। আলাইহা-র সর্বনাম স্ত্রীলিঙ্গ, তা ফিরে যায় জমিনের দিকে। তবে তাবারী বলেন, উদ্দেশ্য উদ্ভিদ, কারণ কথার ধারা থেকেই বোঝা যায় কী বোঝানো হচ্ছে। কুরতুবী ও বাগাভীও একই কথা বলেন, সঙ্গে যোগ করেন: কারও মতে সর্বনামটি ফসলের দিকে, কারও মতে সাজসজ্জার দিকে। এ নিশ্চয়তার পেছনে মনের অবস্থা কী, সা'দী তা বলেন। তাদের মনে লোভ জাগল যে এ অবস্থা চলতেই থাকবে, টিকে থাকবে। কারণ তাদের ইচ্ছা ওখানেই থেমে গিয়েছিল, তাদের সব চাওয়া ওখানেই শেষ।"
          },
          {
            "en": "At-Tabari also records that Marwan ibn al-Hakam recited this passage from the pulpit with an added clause, and Allah would not destroy it except for the sins of its people, and the remark is recorded that it is not in the mushaf. He was told that Ibn Abbas read it so, and Ibn Abbas said Ubayy ibn Ka'b had taught it to him. Ibn Kathir calls it a strange reading that seems to be an addition by way of explanation. The footnotes of the printed at-Tabari judge the chain ruined, and say such a line may not be recited as the Qur'an.",
            "bn": "তাবারী আরও বর্ণনা করেন, মারওয়ান ইবনুল হাকাম মিম্বরে এ অংশ পড়েছিলেন একটি বাড়তি বাক্যসহ: আর আল্লাহ এটি ধ্বংস করেন না, তার মালিকদের গুনাহ ছাড়া। সঙ্গে মন্তব্যটিও বর্ণিত আছে যে, এ বাক্য মুসহাফে নেই। তাঁকে জানানো হয়, ইবন আব্বাস (রাঃ) এভাবেই পড়েন। ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করা হলে তিনি বলেন, উবাই ইবন কা'ব (রাঃ) আমাকে এভাবে পড়িয়েছেন। ইবন কাসীর একে বলেন অদ্ভুত পাঠ, যা ব্যাখ্যা হিসেবে যোগ করা কথা বলে মনে হয়। তাবারীর মুদ্রিত সংস্করণের টীকায় বর্ণনাসূত্রটিকে একেবারে অচল বলা হয়েছে। টীকা আরও বলে, এমন বাক্য কুরআন হিসেবে তিলাওয়াত করা জায়েয নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Command That Comes Unannounced",
          "bn": "যে হুকুম আসে না জানিয়ে"
        },
        "p": [
          {
            "en": "Ataha amruna laylan aw naharan: Our command came to it by night or by day. At-Tabari glosses amr as Our decree to destroy the plants upon it, whether by night or by day; al-Baghawi: Our decree to destroy it. Al-Qurtubi gives two glosses, Our punishment, or Our command to destroy it, and parses night and day as two adverbs of time. Ibn Kathir pictures it: while they were in that state, a thunderbolt or a cold wind came, dried its leaves and ruined its fruit.",
            "bn": "আতাহা আমরুনা লাইলান আও নাহারা: রাতে বা দিনে তার উপর আমার হুকুম এসে পড়ল। তাবারী আমর-এর অর্থ করেন: জমিনের উদ্ভিদ ধ্বংস করার আমার ফয়সালা, রাতে হোক বা দিনে। বাগাভী বলেন: তা ধ্বংস করার আমার ফয়সালা। কুরতুবী দুটি অর্থ দেন, আমার শাস্তি, অথবা ধ্বংসের জন্য আমার হুকুম। রাত আর দিন, তাঁর বিশ্লেষণে, দুটি সময়বাচক শব্দ। ইবন কাসীর দৃশ্যটা এঁকে দেন। তারা যখন ওই অবস্থায়, তখনই এল বজ্রপাত, কিংবা হিমেল হাওয়া। পাতা শুকিয়ে গেল, ফল নষ্ট হলো।"
          },
          {
            "en": "Fa-ja'alnaha hasidan: and We made it hasid. At-Tabari: We made what was on it cut and torn out from its roots, and he says the word is mahsuda, harvested, turned into the form hasid. Al-Qurtubi explains why it is not made feminine: it is a fa'il form carrying the sense of maf'ul, and means harvested and cut, with nothing left in it. He quotes Abu Ubayd that al-hasid is what has been pulled out by the root.",
            "bn": "ফাজাআলনাহা হাসীদা: আর আমি তা বানিয়ে দিলাম হাসীদ। তাবারী বলেন, জমিনের উপর যা ছিল তা কেটে, শিকড়সুদ্ধ উপড়ে দিলাম। তাঁর মতে শব্দটি আসলে মাহসূদা, অর্থাৎ কাটা ফসল, রূপ বদলে হয়েছে হাসীদ। শব্দটি কেন স্ত্রীলিঙ্গ হলো না, কুরতুবী তা বুঝিয়ে দেন। এটি ফাঈল রূপ, কিন্তু অর্থ মাফঊলের, মানে কেটে ফেলা, যাতে আর কিছুই বাকি নেই। তিনি আবু উবাইদের কথা আনেন: হাসীদ হলো যা শিকড় থেকে উপড়ে ফেলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "As If It Never Stood There",
          "bn": "যেন সেখানে কিছুই ছিল না"
        },
        "p": [
          {
            "en": "Ka-an lam taghna bi-l-ams: as if it had not flourished yesterday. At-Tabari: as if those crops and plants had not stood growing on the face of the earth the day before. He traces the verb to ghaniya bi-makan, to stay in a place. Al-Qurtubi: as if it had not been inhabited and flourishing, noting that al-maghani are the dwellings people live in. Qatada, in at-Tabari: as if it had not lived, as if it had not known ease. Al-Qurtubi adds that Qatada read yaghna, referring the verb to the adornment.",
            "bn": "কাআন লাম তাগনা বিল আমস: যেন গতকালও তা সজীব ছিল না। তাবারী বলেন, যেন এক দিন আগেও এসব ফসল আর উদ্ভিদ জমিনের বুকে দাঁড়িয়ে বেড়ে ওঠেনি। ক্রিয়াটির মূল তিনি খুঁজে পান গানিয়া বিমাকান কথায়, যার মানে কোনো জায়গায় থেকে যাওয়া। কুরতুবী বলেন: যেন তা আবাদ আর জমজমাট ছিল না। তিনি মনে করিয়ে দেন, আল-মাগানী মানে মানুষের বসতবাড়ি। তাবারীর বর্ণনায় কাতাদা বলেন: যেন তা বাঁচেনি, যেন সুখের মুখ দেখেনি। কুরতুবী যোগ করেন, কাতাদা পড়তেন ইয়াগনা, ক্রিয়াটিকে সাজসজ্জার সঙ্গে যুক্ত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dipped Once, and Forgotten",
          "bn": "একবার ডুবিয়ে তোলা"
        },
        "p": [
          {
            "en": "Ibn Kathir draws a general rule, that things once passed are as if they had never been, and cites a hadith for it without naming its collector. It is in Sahih Muslim, from Anas ibn Malik, who reported that the Messenger of Allah ﷺ said: \"The one who lived most luxuriously in this world, of the people of the Fire, will be brought on the Day of Resurrection and dipped once in the Fire. Then it will be said: Son of Adam, did you ever see any good? Did any comfort ever pass your way? He will say: No, by Allah, my Lord.",
            "bn": "ইবন কাসীর একটি সাধারণ নিয়ম টানেন: জিনিস চলে গেলে এমন হয়ে যায়, যেন কখনো ছিলই না। এর পক্ষে তিনি একটি হাদীস আনেন, তবে কে সংকলন করেছেন তা বলেন না। হাদীসটি সহীহ মুসলিমে আছে, আনাস ইবন মালিক (রাঃ) থেকে। তিনি বলেন, রাসূলুল্লাহ ﷺ বলেছেন: “জাহান্নামীদের মধ্যে যে দুনিয়ায় সবচেয়ে বেশি আরাম-আয়েশে ছিল, কিয়ামতের দিন তাকে আনা হবে, আর জাহান্নামে একবার ডুবিয়ে তোলা হবে। তারপর বলা হবে: হে আদম সন্তান, তুমি কি কখনো কোনো ভালো কিছু দেখেছ? কোনো সুখ কি কখনো তোমার পাশ দিয়ে গেছে? সে বলবে: না, আল্লাহর কসম, হে আমার রব।"
          },
          {
            "en": "And the person who suffered the hardest misery in this world, of the people of Paradise, will be brought and dipped once in Paradise, and it will be said to him: Son of Adam, did you ever see any misery? Did any hardship ever pass your way? He will say: No, by Allah, my Lord, no misery ever passed my way and I never saw any hardship.\" Muslim recorded it in his Sahih (2807). Ibn Kathir's wording differs slightly; the words above are Muslim's. He brings it for that rule.",
            "bn": "আর জান্নাতীদের মধ্যে যে দুনিয়ায় সবচেয়ে কঠিন দুর্দশায় ছিল, তাকে আনা হবে, আর জান্নাতে একবার ডুবিয়ে তোলা হবে। তাকে বলা হবে: হে আদম সন্তান, তুমি কি কখনো কোনো দুর্দশা দেখেছ? কোনো কষ্ট কি কখনো তোমার পাশ দিয়ে গেছে? সে বলবে: না, আল্লাহর কসম, হে আমার রব, কোনো দুর্দশা কখনো আমার পাশ দিয়ে যায়নি, কোনো কষ্টও আমি কখনো দেখিনি।” ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে সংকলন করেছেন (২৮০৭)। ইবন কাসীরের শব্দ সামান্য আলাদা, ওপরের শব্দগুলো মুসলিমের। তিনি হাদীসটি আনেন ওই নিয়ম বোঝাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Laid Out for Thinkers",
          "bn": "চিন্তাশীলদের জন্য খোলা নিদর্শন"
        },
        "p": [
          {
            "en": "Kadhalika nufassilu l-ayati li-qawmin yatafakkarun: thus do We set out the signs in detail for a people who reflect. At-Tabari: as We have made plain to you the likeness of the world and taught you its rule, so We make plain Our proofs to whoever reflects, takes heed and looks. He singles out people of thought because they tell matters apart and examine the truth of doubts that rise in the breast. As-Sa'di: We make them clear by bringing meanings close to minds and striking parables, for those who put their thought to what benefits them; the heedless who turns away is not helped by signs.",
            "bn": "কাযালিকা নুফাসসিলুল আয়াতি লি-কাওমিন ইয়াতাফাক্কারূন: এভাবেই আমি চিন্তাশীল লোকদের জন্য নিদর্শনগুলো বিশদভাবে খুলে বলি। তাবারী বলেন, দুনিয়ার দৃষ্টান্ত আর তার হাল যেমন তোমাদের পরিষ্কার করে বুঝিয়েছি, তেমনি আমার প্রমাণগুলোও পরিষ্কার করি তার জন্য, যে ভাবে, শিক্ষা নেয় আর খুঁটিয়ে দেখে। চিন্তাশীলদের আলাদা করে বলার কারণও তিনি দেন। তারাই বিষয়গুলোর মধ্যে পার্থক্য করতে পারে, মনে যে সংশয় জাগে তার আসল রূপ যাচাই করে। সা'দী বলেন, অর্থকে মনের কাছে টেনে এনে আর দৃষ্টান্ত দিয়ে আমি তা স্পষ্ট করি, তাদের জন্য যারা উপকারী বিষয়ে চিন্তা খাটায়। আর যে বেখবর, মুখ ফিরিয়ে আছে, নিদর্শন তার কোনো কাজে আসে না।"
          },
          {
            "en": "Ibn Kathir names the lesson to be taken: how quickly the world leaves its people while they are deceived by it, trusting its promises as it slips from them, for it is its nature to flee whoever seeks it and to seek whoever flees it. Three other articles stand on near ground: 6:32 calls worldly life play and diversion; 18:45 sets this parable again, ending in dry stalks the winds scatter; and 57:20 sets it after play, adornment and boasting.",
            "bn": "কোন শিক্ষা নিতে হবে, ইবন কাসীর তা স্পষ্ট বলেন। দুনিয়া তার লোকদের ছেড়ে যায় কত দ্রুত, অথচ তারা তখনো তার ধোঁকায় ডুবে। তারা ভরসা করে তার প্রতিশ্রুতিতে, আর সে হাত ফসকে বেরিয়ে যায়। দুনিয়ার স্বভাবই এমন: যে তাকে খোঁজে তার কাছ থেকে পালায়, আর যে তার কাছ থেকে পালায় তাকে খোঁজে। কাছাকাছি বিষয়ে আরও তিনটি প্রবন্ধ আছে। ৬:৩২ দুনিয়ার জীবনকে বলে খেলা ও তামাশা। ১৮:৪৫ এ দৃষ্টান্তই আবার আনে, শেষ হয় শুকনো খড়কুটোয়, যা বাতাস উড়িয়ে নেয়। আর ৫৭:২০ তা আনে খেলা, সাজসজ্জা আর বড়াইয়ের কথার পরে।"
          },
          {
            "en": "In practice the verse points at one moment rather than the whole season: the hour when the yield looks certain. As-Sa'di's words supply the test. Where have my wishes come to rest, so that I want nothing beyond what I already hold? That is the place to say plainly whose command it is, and to send something ahead. The next verse gives the direction. 10:25 says Allah calls to Dar as-Salam, and Ibn Kathir notes that, having told of the world's swift ending, He invites to Paradise, an abode of peace because it is free of defect and misery.",
            "bn": "বাস্তব জীবনে আয়াতটি গোটা মৌসুম নয়, একটি মুহূর্তের দিকে আঙুল তোলে: যখন মনে হয়, ফসল তো ঘরে উঠেই গেছে। পরীক্ষাটা পাওয়া যায় সা'দীর কথায়। আমার ইচ্ছা কোথায় এসে থেমে গেছে, যে হাতে যা আছে তার বাইরে আর কিছু চাই না? ঠিক সেখানেই স্পষ্ট করে বলা দরকার, হুকুম কার। আর কিছু একটা আগেভাগে পাঠিয়ে রাখা দরকার। দিকটা দেখায় পরের আয়াত। ১০:২৫ বলে, আল্লাহ ডাকেন দারুস সালামের দিকে। ইবন কাসীর লক্ষ করেন, দুনিয়ার দ্রুত ফুরিয়ে যাওয়ার কথা বলার পরই তিনি জান্নাতের দিকে ডাকেন। তার নাম শান্তির ঘর, কারণ সেখানে কোনো খুঁত নেই, কোনো দুর্দশা নেই।"
          }
        ]
      }
    ]
  },
  "10:27": {
    "sections": [
      {
        "h": {
          "en": "Answering the Verse Before",
          "bn": "আগের আয়াতের জবাব"
        },
        "p": [
          {
            "en": "Wa-lladhina kasabu as-sayyi'at: and those who earned evil deeds. This verse is not meant to be read alone. The one before it, 10:26, promised those who did good al-husna and more, and said that neither gloom nor humiliation would cover their faces. This verse answers it almost word for word. The same verb returns, tarhaquhum, and with it the same dhilla, only now it does cover. The faces return, now darkened. And 'companions of Paradise, abiding therein' becomes 'companions of the Fire, abiding therein'. Two verses, one picture in two halves.",
            "bn": "ওয়াল্লাযীনা কাসাবুস সাইয়িআত: আর যারা মন্দ কাজ কামাই করেছে। এ আয়াত একা পড়ার জন্য নয়। এর আগের আয়াত, ১০:২৬, সৎকর্মশীলদের জন্য আল-হুসনা আর তার চেয়েও বেশির কথা দিয়েছে, আর বলেছে, তাদের মুখ কোনো মলিনতা বা অপমানে ঢাকবে না। এ আয়াত প্রায় শব্দে শব্দে তার জবাব দেয়। সেই ক্রিয়াই ফিরে আসে, তারহাকুহুম, সঙ্গে সেই যিল্লাহ। তফাত একটাই, এবার অপমান সত্যিই ঢেকে ফেলে। মুখগুলোও ফিরে আসে, তবে এবার অন্ধকার হয়ে। আর 'জান্নাতের অধিবাসী, সেখানে চিরকাল' হয়ে যায় 'জাহান্নামের অধিবাসী, সেখানে চিরকাল'। দুটি আয়াত মিলে একটিই ছবি, তার দুই অর্ধেক।"
          },
          {
            "en": "The commentators read the pairing in the same way. Ibn Kathir says that after Allah told of the state of the fortunate, whose good deeds are multiplied and who are given more besides, He turned to the state of the wretched and mentioned His justice among them. As-Sa'di puts it in a single clause: having mentioned the people of the Garden, He mentioned the people of the Fire. At-Tabari, as a later section shows, builds the link into the grammar itself, reading this verse as the continuation of its predecessor.",
            "bn": "তাফসীরকারেরাও জোড়াটা এভাবেই পড়েন। ইবন কাসীর বলেন, যাদের নেকি বহু গুণ করা হয় আর তার উপরে আরও দেওয়া হয়, সেই সৌভাগ্যবানদের অবস্থা জানানোর পর আল্লাহ হতভাগাদের অবস্থার দিকে ফেরেন, আর তাদের বেলায় নিজের ন্যায়বিচারের কথা বলেন। সা'দী কথাটা এক বাক্যে সারেন: জান্নাতবাসীদের কথা বলার পর তিনি জাহান্নামবাসীদের কথা বললেন। তাবারী আরও এক ধাপ এগোন। সামনের এক অংশে দেখা যাবে, তিনি সংযোগটাকে বাক্যের ব্যাকরণের মধ্যেই বসিয়ে দেন, আর এ আয়াতকে পড়েন আগের আয়াতেরই ধারাবাহিকতা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Goods Brought Back From the World",
          "bn": "দুনিয়া থেকে কেনা পুঁজি"
        },
        "p": [
          {
            "en": "Who are these earners? The commentators answer with different reach. At-Tabari: those who did evil deeds in the world, disobeyed Allah in it, and disbelieved in Him and in His Messenger. The Muyassar says much the same: they did evil in the world, disbelieving and disobeying Allah. Al-Qurtubi gives two readings. His first is general, they committed sins; his second, introduced with 'it is said', is that the evil meant is shirk. The difference matters for the verse's closing clause, and it is kept here as he gives it.",
            "bn": "এই কামাইকারীরা কারা? তাফসীরকারেরা উত্তর দেন ভিন্ন ভিন্ন পরিসরে। তাবারীর ভাষায়: যারা দুনিয়ায় মন্দ কাজ করেছে, সেখানে আল্লাহর নাফরমানি করেছে, আর আল্লাহ ও তাঁর রাসূলকে অস্বীকার করেছে। মুয়াসসারও প্রায় একই কথা বলে: তারা দুনিয়ায় মন্দ কাজ করেছে, কুফরি করেছে, আল্লাহর অবাধ্য হয়েছে। কুরতুবী দুটি ব্যাখ্যা দেন। প্রথমটি সাধারণ: তারা গুনাহ করেছে। দ্বিতীয়টি তিনি আনেন 'বলা হয়' বলে: এখানে মন্দ মানে শিরক। আয়াতের শেষ বাক্যের সঙ্গে এই পার্থক্যের সম্পর্ক আছে, তাই তিনি যেভাবে দিয়েছেন সেভাবেই রাখা হলো।"
          },
          {
            "en": "As-Sa'di reaches for a trader's word. Their bida'a, the stock they acquired in the world, was evil deeds that draw Allah's displeasure: kinds of disbelief and denial, and varieties of sin. The image fits the verb. Kasaba is to earn or acquire, to go out and come back holding something. A merchant returns from the market with whatever he chose to buy, and he cannot later claim the goods were forced on him. The verse does not say evil befell them. It says they earned it.",
            "bn": "সা'দী এখানে ব্যবসার একটা শব্দ বেছে নেন। দুনিয়া থেকে তারা যে পুঁজি (বিদাআহ) জোগাড় করেছিল, তা ছিল আল্লাহকে অসন্তুষ্ট করার মতো মন্দ আমল: নানা রকম কুফরি ও অস্বীকার, আর নানা ধরনের গুনাহ। ছবিটা ক্রিয়ার সঙ্গে মিলে যায়। কাসাবা মানে উপার্জন করা, অর্জন করা। বাইরে গিয়ে কিছু একটা হাতে নিয়ে ফেরা। বাজার থেকে সওদাগর ফেরে নিজের পছন্দে কেনা মাল নিয়ে। পরে সে বলতে পারে না যে মালটা জোর করে তার হাতে গুঁজে দেওয়া হয়েছিল। আয়াত বলে না যে মন্দ তাদের উপর এসে পড়েছে। বলে, তারা তা কামাই করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Like, and Nothing Added",
          "bn": "মন্দের বদলা কেবল তার সমান"
        },
        "p": [
          {
            "en": "Jaza'u sayyi'atin bi-mithliha: the recompense of an evil deed is its like. Ibn Kathir names what this clause shows: Allah's justice. He repays them for the evil deed with its like, and does not add to it. Al-Qurtubi explains the likeness the same way from the other side: the recompense is reckoned as matching their sins, which means they are not wronged. Al-Baghawi glosses it as 'theirs is its like' and points to 6:160: whoever comes with an evil deed will be recompensed only with its like.",
            "bn": "জাযাউ সাইয়িআতিম বিমিসলিহা: মন্দের প্রতিদান তার সমান। এই অংশ কী দেখায়, ইবন কাসীর তার নাম দেন: আল্লাহর ন্যায়বিচার। তিনি মন্দের বদলা দেন ঠিক তার সমান, তার উপর কিছু বাড়ান না। কুরতুবী একই কথা বলেন উল্টো দিক থেকে। প্রতিদানটা তাদের গুনাহর সমান বলে গণ্য হবে, অর্থাৎ তাদের উপর কোনো জুলুম হবে না। বাগাভী ব্যাখ্যা দেন, 'তাদের জন্য আছে তার সমান', আর ৬:১৬০ আয়াতের দিকে ইশারা করেন: যে মন্দ নিয়ে আসবে, তাকে কেবল তার সমান প্রতিদানই দেওয়া হবে।"
          },
          {
            "en": "As-Sa'di adds a shade the others leave implicit. The recompense is one that grieves them, measured by the evil they actually did, and it differs as their states differ. Like, then, does not mean one sentence handed to everyone. Each person meets the weight of his own record, no heavier. The verse of 6:160 that al-Baghawi cites opens with the other side of the same scale: whoever comes with a good deed will have ten like it. It ends with the words: and they will not be wronged.",
            "bn": "সা'দী এমন একটা দিক যোগ করেন, যা অন্যরা খুলে বলেননি। প্রতিদানটা তাদের কষ্ট দেবে, আর মাপা হবে তারা আসলে যতটা মন্দ করেছে সেই হিসাবে। মানুষের অবস্থা যেমন আলাদা, প্রতিদানও তেমন আলাদা। তাহলে 'সমান' মানে সবার জন্য এক রায় নয়। প্রত্যেকে মুখোমুখি হবে নিজের আমলনামার ওজনের, তার চেয়ে ভারী কিছুর নয়। বাগাভী যে ৬:১৬০ আয়াত উদ্ধৃত করেন, তার শুরুতেই আছে একই পাল্লার অন্য দিক: যে একটি নেকি নিয়ে আসবে, সে পাবে তার মতো দশটি। আর আয়াতের শেষ কথা: তাদের উপর জুলুম করা হবে না।"
          },
          {
            "en": "Here is the asymmetry the two verses draw together. For the doers of good in 10:26, al-husna and more. For the earners of evil in 10:27, its like and nothing added. Even in a verse that ends in the Fire, the measure is held exactly, and the text says so before it describes a single face. 4:40 states the same balance as a rule: Allah does not wrong anyone by an atom's weight, and if it is a good deed, He multiplies it. Generosity runs one way; strict fairness runs the other.",
            "bn": "দুই আয়াত মিলে যে অসমতাটা আঁকে, তা এই। ১০:২৬ আয়াতে সৎকর্মশীলদের জন্য আল-হুসনা, তার উপর আরও। ১০:২৭ আয়াতে মন্দ কামাইকারীদের জন্য তার সমান, বাড়তি কিছু নয়। যে আয়াত শেষ হয় জাহান্নামে, সেখানেও মাপ এতটুকু নড়ে না। আর কোনো চেহারার বর্ণনা দেওয়ার আগেই আয়াত সে কথা জানিয়ে দেয়। ৪:৪০ আয়াত একই ভারসাম্যকে নিয়মের মতো বলে: আল্লাহ অণু পরিমাণও জুলুম করেন না, আর নেকি হলে তিনি তা বহু গুণ করে দেন। দানশীলতা চলে এক দিকে, কড়া ইনসাফ অন্য দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Nominative Points Back",
          "bn": "পেশ যেদিকে ইশারা করে"
        },
        "p": [
          {
            "en": "A grammatical question sits inside the clause: why is jaza' in the nominative? At-Tabari reports that the grammarians differed. One of the Kufans took it as carried by an unstated lahum, 'and for them is the recompense', on the pattern of 2:196, where 'then a three-day fast' means 'then upon him is a fast'. One of the Basrans made jaza' the subject and bi-mithliha its predicate, with the ba' added, as in the Arab saying bi-hasbika qawlu as-su'. Others objected to that analysis.",
            "bn": "এ অংশের ভেতরে একটা ব্যাকরণের প্রশ্ন লুকিয়ে আছে: জাযা শব্দে পেশ কেন? তাবারী জানান, ব্যাকরণবিদেরা এ নিয়ে একমত হননি। কুফার এক ব্যাকরণবিদের মতে এখানে না-বলা 'লাহুম' শব্দটি উহ্য আছে: 'আর তাদের জন্য আছে প্রতিদান'। ঠিক যেমন ২:১৯৬ আয়াতে 'তবে তিন দিনের রোজা' মানে 'তবে তার উপর তিন দিনের রোজা'। বসরার এক ব্যাকরণবিদ জাযাকে উদ্দেশ্য আর বিমিসলিহাকে বিধেয় ধরেন। তাঁর মতে 'বা' অক্ষরটি বাড়তি, যেমন আরবদের কথায় আছে, বিহাসবিকা কাওলুস সূ। অন্য কেউ কেউ এই বিশ্লেষণে আপত্তি তুলেছেন।"
          },
          {
            "en": "At-Tabari's own preference is the implied lahum, and his reason is the previous verse. Allah said lil-ladhina ahsanu al-husna, describing what He had prepared for His friends, then followed it with what He had prepared for His enemies, so the closest fit is 'and for those who earned evil, the recompense of an evil deed'. Al-Qurtubi lists the same options and names Ibn Kaysan for the extra ba'. Whichever analysis holds, at-Tabari's choice keeps the two verses in one frame.",
            "bn": "তাবারী নিজে উহ্য 'লাহুম'-এর পক্ষে, আর কারণ হিসেবে দেখান আগের আয়াত। আল্লাহ বলেছেন, লিল্লাযীনা আহসানুল হুসনা। সেখানে তিনি নিজের প্রিয় বান্দাদের জন্য কী প্রস্তুত রেখেছেন তা বলেছেন, তারপর বলেছেন শত্রুদের জন্য কী রেখেছেন। তাই সবচেয়ে মানানসই পাঠ: 'আর যারা মন্দ কামাই করেছে, তাদের জন্য মন্দের প্রতিদান'। কুরতুবী একই বিকল্পগুলো তুলে ধরেন, আর বাড়তি 'বা'-এর মত ইবন কায়সানের নামে উল্লেখ করেন। যে বিশ্লেষণই টিকুক, তাবারীর পছন্দ দুই আয়াতকে এক ফ্রেমে ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Written, One Written",
          "bn": "দশ গুণ লেখা, একটি লেখা"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, and none gives it an occasion of revelation. There is, though, a narration that lays out the same scale in numbers. It is general and not attached to this verse. Al-Bukhari includes it in his Sahih (6491), from Ibn 'Abbas: the Prophet ﷺ, relating from his Lord, said the words below. Notice where the number one falls, and where 700 does.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, শানে নুযুলও বলেনি। তবে একটি বর্ণনা আছে, যা একই পাল্লাকে সংখ্যায় মেলে ধরে। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী তা তাঁর সহীহ গ্রন্থে (৬৪৯১) এনেছেন ইবন আব্বাস (রাঃ) থেকে। নবী ﷺ তাঁর রবের পক্ষ থেকে বর্ণনা করে নিচের কথাগুলো বলেছেন। খেয়াল করুন, 'একটি' সংখ্যাটা কোথায় বসেছে, আর '৭০০' কোথায়।"
          },
          {
            "en": "'Allah wrote down the good deeds and the bad deeds, then He made that clear. Whoever resolves on a good deed and does not do it, Allah writes it with Himself as a complete good deed. If he resolves on it and does it, Allah writes it with Himself as ten good deeds, up to 700 times, up to many times more. Whoever resolves on a bad deed and does not do it, Allah writes it with Himself as a complete good deed. If he resolves on it and does it, Allah writes it as one bad deed.'",
            "bn": "'আল্লাহ নেকি ও গুনাহগুলো লিখে রেখেছেন, তারপর তা স্পষ্ট করে দিয়েছেন। কেউ কোনো নেক কাজের ইচ্ছা করল কিন্তু করল না, আল্লাহ তাঁর কাছে সেটাকে একটি পূর্ণ নেকি হিসেবে লেখেন। আর যদি ইচ্ছা করে কাজটা করেও ফেলে, আল্লাহ তাঁর কাছে তা লেখেন দশটি নেকি হিসেবে, ৭০০ গুণ পর্যন্ত, এমনকি তারও বহু গুণ পর্যন্ত। কেউ কোনো মন্দ কাজের ইচ্ছা করল কিন্তু করল না, আল্লাহ তাঁর কাছে সেটাকেও একটি পূর্ণ নেকি হিসেবে লেখেন। আর যদি ইচ্ছা করে কাজটা করেই ফেলে, আল্লাহ তা লেখেন একটিমাত্র গুনাহ হিসেবে।'"
          }
        ]
      },
      {
        "h": {
          "en": "Humiliation That Reaches the Skin",
          "bn": "ভেতরের অপমান মুখে ওঠে"
        },
        "p": [
          {
            "en": "Wa-tarhaquhum dhilla: and humiliation covers them. At-Tabari explains it as humiliation and abasement overspreading them through Allah's punishing them, and he relates from Ibn 'Abbas, through 'Ali ibn Abi Talha, that humiliation and hardship cover them. Al-Qurtubi has abasement and disgrace. Ibn Kathir says it befalls them and rises over them, a humiliation born of their sins and of their fear of those sins. Beside it he sets 42:45: you will see them exposed to the Fire, humbled from humiliation, looking with a furtive glance.",
            "bn": "ওয়া তারহাকুহুম যিল্লাহ: আর অপমান তাদের ঢেকে ফেলবে। তাবারী ব্যাখ্যা করেন, আল্লাহ তাদের শাস্তি দেবেন বলে লাঞ্ছনা আর হীনতা তাদের ছেয়ে ফেলবে। আলী ইবন আবী তালহার সূত্রে তিনি ইবন আব্বাস (রাঃ) থেকে আনেন: লাঞ্ছনা আর কাঠিন্য তাদের ঢেকে ফেলবে। কুরতুবীর ভাষায়: হীনতা আর বেইজ্জতি। ইবন কাসীর বলেন, অপমান তাদের পেয়ে বসবে, তাদের ছাপিয়ে উঠবে। এ অপমান জন্মায় তাদের গুনাহ থেকে, আর সেই গুনাহর ভয় থেকে। পাশে তিনি রাখেন ৪২:৪৫ আয়াত: তুমি তাদের দেখবে আগুনের সামনে হাজির করা হচ্ছে, অপমানে মাথা নিচু, চোখের কোণ দিয়ে চুপিচুপি তাকাচ্ছে।"
          },
          {
            "en": "As-Sa'di traces the humiliation along a path. It sits first in their hearts, together with fear of Allah's punishment, a fear no one can push away from them. Then that inner humiliation spreads to their outward selves and becomes blackness on the faces. On his reading, the darkened face later in the verse is that same humiliation made visible. The commentary leaves the reader with a plain question for the present: what is my heart holding now that I would not want shown on my face?",
            "bn": "সা'দী অপমানটার একটা পথ দেখান। শুরুতে তা থাকে তাদের অন্তরে, সঙ্গে আল্লাহর শাস্তির ভয়, যে ভয় কেউ তাদের থেকে সরাতে পারবে না। তারপর ভেতরের সেই অপমান বাইরে ছড়িয়ে পড়ে, আর মুখে কালো রং হয়ে ফুটে ওঠে। তাঁর পাঠে আয়াতের পরের অংশের অন্ধকার মুখ আসলে এই অপমানেরই দৃশ্যমান রূপ। এ ব্যাখ্যা পাঠকের সামনে আজকের জন্য একটা সোজা প্রশ্ন রেখে যায়: আমার অন্তর এখন এমন কী বয়ে বেড়াচ্ছে, যা মুখে ফুটে উঠুক তা আমি চাই না?"
          }
        ]
      },
      {
        "h": {
          "en": "No Guard Between Them and Him",
          "bn": "মাঝখানে দাঁড়ানোর কেউ নেই"
        },
        "p": [
          {
            "en": "Ma lahum mina-llahi min 'asim: they will have no protector from Allah. At-Tabari: no one to hold Him back from them when He punishes them, no one to come between Him and them. Ibn Kathir: no barrier and no guard to shield them from the punishment, and he cites 75:10 to 75:12: man will say on that Day, where is the escape? No, there is no refuge; to your Lord that Day is the place of rest. Al-Baghawi treats the second min as a connective particle, so the sense is simply: they have no protector from Allah.",
            "bn": "মা লাহুম মিনাল্লাহি মিন আসিম: আল্লাহর হাত থেকে তাদের রক্ষা করার কেউ থাকবে না। তাবারী বলেন, তিনি যখন শাস্তি দেবেন, তখন তাঁকে ঠেকানোর মতো, তাঁর আর তাদের মাঝখানে দাঁড়ানোর মতো কেউ থাকবে না। ইবন কাসীরের ভাষায়: শাস্তি থেকে বাঁচানোর মতো কোনো বাধা নেই, কোনো পাহারাদার নেই। প্রমাণ হিসেবে তিনি আনেন ৭৫:১০ থেকে ৭৫:১২ আয়াত: সেদিন মানুষ বলবে, পালাব কোথায়? না, কোনো আশ্রয় নেই। সেদিন ঠাঁই কেবল তোমার রবের কাছে। বাগাভী দ্বিতীয় 'মিন'-কে সংযোজক অব্যয় ধরেন, ফলে অর্থ দাঁড়ায় সোজা: আল্লাহর হাত থেকে তাদের কোনো রক্ষাকারী নেই।"
          },
          {
            "en": "The word 'asim returns in the next surah on the lips of Nuh (AS), as the flood rises around his son: there is no protector today from the decree of Allah, except for whom He has mercy (11:43). And the very next verse here, 10:28, shows the partners these people had leaned on being set apart from them, denying they were ever worshipped. On that Day, whatever a person relied on beside Allah steps aside. The one exception 11:43 names is His mercy, sought from Him while it can still be sought.",
            "bn": "আসিম শব্দটা পরের সূরায় আবার আসে নূহ (আঃ)-এর মুখে, যখন প্লাবনের পানি তাঁর ছেলের চারপাশে উঠছে: আজ আল্লাহর হুকুম থেকে রক্ষা করার কেউ নেই, তিনি যার উপর দয়া করেন সে ছাড়া (১১:৪৩)। আর এখানে ঠিক পরের আয়াত, ১০:২৮, দেখায় যাদের উপর এরা ভরসা করত, সেই শরীকদের তাদের থেকে আলাদা করে দেওয়া হচ্ছে, আর তারা অস্বীকার করছে যে কেউ কখনো তাদের ইবাদত করেছিল। সেদিন আল্লাহকে বাদ দিয়ে মানুষ যার উপরই ভর দিয়েছিল, সে সরে দাঁড়ায়। ১১:৪৩ আয়াত একটিমাত্র ব্যতিক্রমের নাম বলে: তাঁর রহমত। তা চাইতে হয় তাঁরই কাছে, যতক্ষণ চাওয়ার সুযোগ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Night Laid Across the Face",
          "bn": "মুখের উপর রাতের আস্তর"
        },
        "p": [
          {
            "en": "Ka-annama ughshiyat wujuhuhum qita'an mina-l-layli muzlima: as if their faces had been covered with pieces of the night, dark. Ibn Kathir reads it as a report of the blackness of their faces in the Hereafter, and pairs it with 3:106, the Day when some faces turn white and some turn black, and with 80:40 and 80:41, faces with dust upon them, darkness covering them. That last verse says tarhaquha qatara, the very words 10:26 denied to the doers of good. The Muyassar: as if their faces were clothed in portions of the blackness of the dark night.",
            "bn": "কাআন্নামা উগশিয়াত উজূহুহুম কিতাআম মিনাল লাইলি মুযলিমা: যেন তাদের মুখ ঢেকে দেওয়া হয়েছে রাতের টুকরো দিয়ে, ঘোর অন্ধকার। ইবন কাসীর একে পড়েন আখিরাতে তাদের মুখ কালো হয়ে যাওয়ার খবর হিসেবে। সঙ্গে রাখেন ৩:১০৬ আয়াত, যেদিন কিছু মুখ সাদা হবে আর কিছু মুখ কালো। আর রাখেন ৮০:৪০ ও ৮০:৪১ আয়াত, যেখানে কিছু মুখে ধুলো জমবে, কালিমা তাদের ঢেকে ফেলবে। শেষ আয়াতটিতে আছে তারহাকুহা কাতারাহ, ঠিক সেই শব্দগুলো, যা ১০:২৬ আয়াত সৎকর্মশীলদের মুখ থেকে সরিয়ে রেখেছে। মুয়াসসারের ভাষায়: যেন তাদের মুখকে পরিয়ে দেওয়া হয়েছে অন্ধকার রাতের কালো অংশগুলো।"
          },
          {
            "en": "At-Tabari takes qita' as the plural of qit'a, a piece: each one's face is covered by a piece of the night's blackness, and the word is plural because the faces are many. Qatada, in at-Tabari's report, says simply: a darkness from the night. Then a reading difference. Al-Qurtubi and al-Baghawi record that the reader Ibn Kathir and al-Kisa'i, with Ya'qub added by al-Baghawi, read qit'an, a portion of the night, as in 11:81. At-Tabari ascribes that reading to some later readers and holds that only qita' may be followed, since the readers of the cities agreed on it.",
            "bn": "তাবারী কিতা'কে ধরেন কিত'আহ শব্দের বহুবচন হিসেবে, যার মানে টুকরো। প্রত্যেকের মুখ ঢাকা পড়বে রাতের কালোর একেকটা টুকরোয়। মুখ অনেক, তাই শব্দটাও বহুবচন। তাঁর বর্ণনায় কাতাদা শুধু বলেন: রাতের এক অন্ধকার। এরপর আসে কিরাআতের একটা পার্থক্য। কুরতুবী ও বাগাভী জানান, কারী ইবন কাসীর ও কিসাঈ পড়েছেন কিত'আন, অর্থাৎ রাতের একটা অংশ, যেমন ১১:৮১ আয়াতে আছে। বাগাভী এ দুজনের সঙ্গে ইয়া'কূবের নামও যোগ করেন। তাবারী এই পাঠকে কিছু পরবর্তী কারীর পাঠ বলে উল্লেখ করেন। তাঁর মতে অনুসরণযোগ্য একমাত্র পাঠ কিতা', কারণ বড় বড় নগরের কারীরা এতে একমত।"
          },
          {
            "en": "One more detail answers a careful reader's puzzle. Muzliman is masculine and singular, though qita' is plural. Al-Baghawi explains that it is a circumstantial word, not an adjective, which is why it is not muzlima: pieces of the night in the state of its darkness. At-Tabari gives the same analysis as his preferred one, noting that the Basrans call such a word hal and the Kufans qat'. The darkness, then, belongs to the night itself, and it is the night that is laid upon the face.",
            "bn": "একটা খুঁটিনাটি মনোযোগী পাঠকের খটকা দূর করে। কিতা' বহুবচন, অথচ মুযলিমান পুংলিঙ্গ ও একবচন। বাগাভী বলেন, শব্দটি অবস্থাবাচক, বিশেষণ নয়। সে কারণেই 'মুযলিমাহ' বলা হয়নি। অর্থ দাঁড়ায়: রাতের টুকরো, যখন রাত অন্ধকারে ডুবে আছে। তাবারীও এই বিশ্লেষণকেই বেশি ভালো বলে ধরেন, আর জানান, এমন শব্দকে বসরার আলেমরা বলেন 'হাল', কুফার আলেমরা বলেন 'কাত'। তাহলে অন্ধকারটা রাতেরই নিজের। আর মুখের উপর বিছিয়ে দেওয়া হয় সেই রাতটাকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Verdict on Anyone",
          "bn": "কারও বিরুদ্ধে রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the state of the people of the Fire on the Day of Judgement, a darkness Ibn Kathir places in the Hereafter and as-Sa'di reads as humiliation made visible. It says nothing about the colour of anyone's skin in this world, and it licenses nothing against any living person or community. No reader may look at a neighbour and assign him a face from this verse. Who ends among these people is Allah's judgement on that Day, and not ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ঠিক ততটুকুই বর্ণনা করে, যতটুকু তার শব্দে আছে: কিয়ামতের দিন জাহান্নামবাসীদের অবস্থা। ইবন কাসীর এই অন্ধকারকে রাখেন আখিরাতে, আর সা'দী একে পড়েন ভেতরের অপমানের দৃশ্যমান রূপ হিসেবে। দুনিয়ায় কারও গায়ের রং নিয়ে আয়াত কিছুই বলে না। আর আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুরই অনুমতি দেয় না। প্রতিবেশীর দিকে তাকিয়ে এ আয়াতের কোনো চেহারা তার গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। কে শেষে এদের দলে পড়বে, সে ফয়সালা সেদিন আল্লাহর, আমাদের নয়।"
          },
          {
            "en": "What the verse leaves its reader is a scale and a choice. The scale is generous one way and exact the other, so a small evil is not nothing, and a small good is never small. The choice is still open. At-Tabari places the earning in the world, which means it is happening now, in this week's deeds. Ask Allah for a face of the kind 10:26 describes, untouched by gloom or humiliation, and turn back today from whatever you would not want written down, even as one.",
            "bn": "আয়াত পাঠকের হাতে রেখে যায় একটা পাল্লা আর একটা বাছাই। পাল্লাটা এক দিকে উদার, অন্য দিকে নিখুঁত। তাই ছোট মন্দও শূন্য নয়, আর ছোট নেকিও কখনো ছোট থাকে না। বাছাইয়ের সুযোগ এখনো খোলা। তাবারী কামাইটাকে রাখেন দুনিয়ায়। তার মানে কামাই চলছে এখনই, এ সপ্তাহের আমলেই। আল্লাহর কাছে চান ১০:২৬ আয়াতের মতো একটা মুখ, যাকে কোনো মলিনতা বা অপমান ছুঁতে পারবে না। আর যা একটি গুনাহ হিসেবেও লেখা হোক তা আপনি চান না, আজই তা থেকে ফিরে আসুন।"
          }
        ]
      }
    ]
  },
  "10:28": {
    "sections": [
      {
        "h": {
          "en": "When the Intercessors Answer",
          "bn": "সুপারিশকারীরা যখন জবাব দেয়"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and this stretch of it argues with people who worshipped what could neither harm nor benefit them. 10:18 records their claim in their own words: these are our intercessors with Allah. Then 10:25 names the invitation to the Home of Peace, 10:26 gives the doers of good the best reward and something added to it, and 10:27 covers the faces of the others with pieces of the night. Our verse opens the Day itself and calls the claimed intercessors forward to speak for themselves.",
            "bn": "সূরা ইউনুস মাক্কী, আর এর এই অংশটা কথা বলছে সেই লোকদের সঙ্গে যারা এমন কিছুর ইবাদত করত যা তাদের ক্ষতিও করতে পারে না, উপকারও পারে না। ১০:১৮ আয়াতে তাদের নিজের মুখের দাবিটা ধরা আছে, এরাই আল্লাহর কাছে আমাদের সুপারিশকারী। এরপর ১০:২৫ আয়াতে শান্তির নীড়ের দিকে ডাক, ১০:২৬ আয়াতে নেককারদের জন্য উত্তম প্রতিদান আর তার সঙ্গে বাড়তি কিছু, আর ১০:২৭ আয়াতে অন্যদের চেহারা ঢেকে দেওয়া হয় রাতের টুকরো দিয়ে। আমাদের আয়াত সেই দিনটাই খুলে দেয়, আর দাবি করা সুপারিশকারীদের সামনে ডেকে এনে নিজেদের কথা বলতে বলে।"
          },
          {
            "en": "What follows finishes the scene. 10:29 gives the partners' oath that Allah is witness enough between us and you, and that we were unaware of your worship; Ma'arif al-Qur'an fills in the excuse behind it, that they had no senses, no movement and no intelligence to understand such matters. 10:30 then closes the passage: every soul is tested by what it sent ahead, they are returned to Allah their true master, and what they used to invent is lost to them. With 10:31 the cross-examination begins.",
            "bn": "এরপরের আয়াতগুলো দৃশ্যটা শেষ করে। ১০:২৯ আয়াতে শরীকরা কসম খায়, আমাদের আর তোমাদের মাঝে আল্লাহই সাক্ষী হিসেবে যথেষ্ট, তোমাদের ইবাদতের খবর আমরা রাখতাম না। মাআরিফুল কুরআন এর পেছনের অজুহাতটা খুলে বলে, তাদের অনুভূতি ছিল না, চলার শক্তি ছিল না, এসব বোঝার বুদ্ধিও ছিল না। ১০:৩০ আয়াত তারপর পর্বটা বন্ধ করে দেয়, প্রত্যেক প্রাণ তার আগে পাঠানো আমল যাচাই করে দেখবে, তাদের সত্যিকার অভিভাবক আল্লাহর কাছে তাদের ফিরিয়ে আনা হবে, আর তারা যা বানিয়ে নিয়েছিল সব হারিয়ে যাবে। ১০:৩১ আয়াত থেকে শুরু হয় জেরা।"
          },
          {
            "en": "Which Day is it? Ibn Kathir reads the gathering as wide as it will go: all the people of the earth, of men and jinn, the obedient and the rebellious, and he brings 18:47 for it, We shall gather them and leave none of them behind. At-Tabari records a dissent. Al-A'mash heard people report from Mujahid that al-hashr here means death. At-Tabari refuses it and says why: this is a report of what is said to the idolaters and what they answer, and that exchange does not happen in the grave. No established occasion of revelation is reported in the commentaries consulted for this verse.",
            "bn": "কোন দিনের কথা? ইবনু কাসীর একত্র করাটাকে যতদূর নেওয়া যায় নিয়েছেন, যমীনের সব মানুষ আর জিন, নেককার আর নাফরমান সবাই। তিনি এর সঙ্গে ১৮:৪৭ আয়াত আনেন, আমি তাদের একত্র করব, কাউকেও বাদ দেব না। তাবারী এখানে একটা ভিন্নমত রেখে দিয়েছেন। আ'মাশ লোকদের কাছ থেকে শুনেছেন, মুজাহিদ বলতেন এখানে হাশর মানে মৃত্যু। তাবারী তা মানেন না, আর কারণটাও বলেন, এটি তো সেই খবর যা মুশরিকদের বলা হবে আর তারা যা জবাব দেবে, আর কবরের ভেতরে এই কথা চালাচালি হয় না। এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তাতে নাজিলের কোনো প্রতিষ্ঠিত ঘটনা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Stay Where You Are",
          "bn": "নিজ জায়গায় দাঁড়িয়ে থাক"
        },
        "p": [
          {
            "en": "The verse runs to eighteen Arabic words, counting the text and leaving out the two pause marks printed in the line. Makanakum is the odd word in it: a noun of place standing alone as a command. At-Tabari fills in the missing verb, imkuthu makanakum, stay in your place, halt where you stand. Al-Qurtubi supplies ilzamu wa-thbutu, keep to it and hold still, and calls the sentence a threat. Al-Jalalayn says makanakum is accusative because an understood ilzamu governs it. Al-Muyassar adds the purpose the Arabic leaves out, until you see what is done with you.",
            "bn": "আয়াতটির আরবি শব্দ আঠারোটি, লাইনে ছাপা দুটি ওয়াকফ চিহ্ন বাদ দিয়ে গুনলে। এর ভেতরে খাপছাড়া শব্দটি মাকানাকুম, জায়গার শব্দ একা দাঁড়িয়ে আছে হুকুমের জায়গায়। তাবারী বাদ পড়া ক্রিয়াটা বসিয়ে দেন, উমকুসূ মাকানাকুম, নিজের জায়গায় থাক, যেখানে আছ সেখানেই থাম। কুরতুবী বসান ইলযামূ ওয়াসবুতূ, জায়গা আঁকড়ে থাক আর স্থির হয়ে থাক, আর বলেন এটি হুমকি। জালালাইন বলেন, মাকানাকুম নাসব অবস্থায় আছে কারণ ভেতরে লুকানো ইলযামূ তাকে চালাচ্ছে। মুয়াসসার আরবিতে না-বলা উদ্দেশ্যটা যোগ করেন, যতক্ষণ না দেখ তোমাদের সঙ্গে কী করা হয়।"
          },
          {
            "en": "Antum, the detached pronoun you, adds nothing to the sense. Al-Jalalayn explains why it is there: the imperative that has been left out already carries its subject inside it, and antum strengthens that hidden pronoun so that wa shuraka'ukum, and your partners, can be joined onto it. The partners are summoned by the same command as their worshippers. The denial that ends the verse is four words, ma kuntum iyyana ta'budun. Iyyana, the object us, stands in front of its verb, which al-Jalalayn puts down to the rhyme that closes the verses of this surah.",
            "bn": "আনতুম, আলাদা সর্বনাম তোমরা, অর্থে কিছু যোগ করে না। জালালাইন কারণটা বলেন, যে হুকুমের ক্রিয়াটা বাদ পড়েছে তার কর্তা তার ভেতরেই আছে, আর আনতুম সেই লুকানো কর্তাকে শক্ত করে, যাতে ওয়াশুরাকাউকুম অর্থাৎ তোমাদের শরীকরা তার সঙ্গে জোড়া দেওয়া যায়। ফলে শরীকদের ডাকা হচ্ছে ঠিক সেই হুকুমেই, যে হুকুমে তাদের পূজারিদের ডাকা হচ্ছে। আয়াত যে অস্বীকারে শেষ হয়, তা চারটি শব্দ, মা কুনতুম ইয়্যানা তা'বুদূন। ইয়্যানা অর্থাৎ আমাদের, কর্মটি নিজের ক্রিয়ার আগে বসেছে; জালালাইন এর কারণ বলেন এই সূরার আয়াতশেষের ছন্দ।"
          },
          {
            "en": "Fa-zayyalna is the second form of the root z-y-l, to part. At-Tabari derives it from ziltu ash-shay'a aziluhu, I parted a thing and marked it off from what lay beside it, then notices the doubling: He said fa-zayyalna, wanting the act multiplied and repeated, and He did not say fa-zilna baynahum. Both at-Tabari and al-Qurtubi also report a second recitation, fa-zayalna, with an alif where the doubling is. At-Tabari gives it anonymously, as mentioned of some of them, and compares the same alternation at 31:18; al-Qurtubi names al-Farra' as reporting it. Neither text traces it to a named reciter of the seven.",
            "bn": "ফাযায়্যালনা শব্দটি য-ইয়া-ল ধাতুর দ্বিতীয় বাবের, অর্থ আলাদা করা, সরিয়ে দেওয়া। তাবারী এটি বের করেন যিলতুশ শাইআ আযীলুহু থেকে, আমি জিনিসটাকে আলাদা করলাম আর পাশের জিনিস থেকে চিনিয়ে দিলাম। এরপর তিনি দ্বিত্ব অক্ষরটার দিকে নজর দেন, আল্লাহ বলেছেন ফাযায়্যালনা, কাজটা বহুবার ও বারবার হওয়া বোঝাতে, ফাযিলনা বাইনাহুম বলেননি। তাবারী আর কুরতুবী দুজনেই আরেকটি পাঠও উল্লেখ করেন, শাদ্দার জায়গায় আলিফ দিয়ে ফাযায়ালনা। তাবারী নাম না নিয়ে বলেন, কেউ কেউ এভাবে পড়তেন, আর ৩১:১৮ আয়াতে একই রকম বদলের কথা টানেন। ফাররার নাম নেন কুরতুবী। কোনো লেখাই এটি সাত ক্বারীর কারো নামে তোলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Parting Cuts",
          "bn": "এই বিচ্ছেদ কী ছিঁড়ে দেয়"
        },
        "p": [
          {
            "en": "At-Tabari adds the grammar that makes the two recitations legible. Arabic will sometimes put an alif in place of the doubling when the act belongs to a single agent, he says, and when it belongs to two parties acting on each other it scarcely uses anything else. He draws no conclusion from that, but it is why the doubled reading keeps a single Agent parting them over and over, while the alif reading sounds like a mutual parting. Al-Qurtubi settles the pattern by the verbal noun: you say tazyilan, so the verb is fa''altu; fay'altu would have given zilah.",
            "bn": "তাবারী ব্যাকরণের এমন একটি কথা যোগ করেন, যা দিয়ে দুই পাঠের ফারাকটা বোঝা যায়। তিনি বলেন, কাজটা যখন একজন কর্তার, আরবি তখন কখনো শাদ্দার বদলে আলিফ বসায়; আর কাজটা যখন দুই পক্ষের, একে অন্যের উপর, তখন আলিফ ছাড়া প্রায় কিছুই ব্যবহার করে না। তিনি নিজে এ থেকে কোনো সিদ্ধান্তে যান না, তবু এ কারণেই শাদ্দাওয়ালা পাঠে একজন কর্তা বারবার তাদের আলাদা করেন, আর আলিফওয়ালা পাঠে শোনায় যেন দুই পক্ষ পরস্পর থেকে সরে যাচ্ছে। কুরতুবী বাবটা ঠিক করেন মাসদার দিয়ে, বলা হয় তাযয়ীলান, কাজেই ক্রিয়াটি ফা'আলতু বাবের; ফাইআলতু হলে মাসদার হত যীলাহ।"
          },
          {
            "en": "Al-Qurtubi's sense of the verse is a severing: We parted them and cut off what had run between them in the world, the going back and forth that had tied them together. Al-Baghawi glosses the verb as distinguished and divided, and dates the moment exactly, when every object of worship besides Allah disowns the one who worshipped it. As-Sa'di makes the distance bodily and of the heart at once. Severe enmity comes up between them, he says, after the worshippers had given these partners their purest love in the world, and that allegiance turns over into hatred.",
            "bn": "কুরতুবীর কাছে আয়াতের মানে সম্পর্ক ছিঁড়ে ফেলা, আমরা তাদের আলাদা করে দিলাম আর দুনিয়ায় তাদের মধ্যে যে যাওয়া-আসা চলত, যা তাদের বেঁধে রেখেছিল, তা কেটে দিলাম। বাগাবী ক্রিয়াটির অর্থ করেন চিনিয়ে দেওয়া আর ভাগ করে দেওয়া, আর সময়টাও ঠিক করে বলেন, আল্লাহ ছাড়া প্রত্যেক মা'বুদ যখন নিজের পূজারিকে অস্বীকার করবে সেই মুহূর্ত। সা'দী দূরত্বটাকে একসঙ্গে শরীরের আর দিলের দূরত্ব বানান। তিনি বলেন, তাদের মধ্যে কড়া শত্রুতা দাঁড়িয়ে যাবে, অথচ দুনিয়ায় পূজারিরা এই শরীকদের খাঁটি ভালোবাসাটাই দিয়েছিল; সেই টান উল্টে গিয়ে ঘৃণা হয়ে যাবে।"
          },
          {
            "en": "Ibn Kathir and al-Jalalayn draw the line somewhere else. For them the idolaters are held at a marked place and set apart from where the believers stand, and Ibn Kathir brings 36:59, 30:14 and 30:43 for it, adding that it happens when the Lord comes for the decisive judgement. Maududi, in Tafhim al-Qur'an, rejects the severing reading outright as opposed to Arabic usage: the word means We will distinguish them from each other, the idolaters and their deities set face to face until each knows the truth about the other. The two readings stand unreconciled.",
            "bn": "ইবনু কাসীর আর জালালাইন দাগটা টানেন অন্য জায়গায়। তাঁদের মতে মুশরিকদের একটা নির্দিষ্ট জায়গায় আটকে রাখা হবে, মু'মিনরা যেখানে দাঁড়াবে তার থেকে আলাদা করে। ইবনু কাসীর এর পক্ষে ৩৬:৫৯, ৩০:১৪ আর ৩০:৪৩ আয়াত আনেন, আর বলেন, এটা ঘটবে যখন রব চূড়ান্ত ফয়সালার জন্য আসবেন। মওদূদী তাফহীমুল কুরআনে সম্পর্ক ছেঁড়ার ব্যাখ্যাটা সোজা বাতিল করে দেন; তাঁর মতে এটা আরবি ভাষার ব্যবহারের সঙ্গে মেলে না। তাঁর কাছে শব্দটার মানে, আমরা তাদের একে অন্যের থেকে আলাদা করে দেব। মুশরিক আর তাদের মা'বুদদের মুখোমুখি দাঁড় করানো হবে, যতক্ষণ না একে অন্যের আসল রূপ জেনে যায়। দুই ব্যাখ্যার মীমাংসা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Idol, Devil or Angel",
          "bn": "মূর্তি, শয়তান নাকি ফেরেশতা"
        },
        "p": [
          {
            "en": "Who are the partners that speak? Al-Qurtubi lists three answers and chooses none: the angels, or the devils, or the idols, which Allah makes speak so that this exchange can take place. He explains why the question matters. The idolaters pressed a charge against the devils they had obeyed and the idols they had worshipped, that these had ordered them to do it, saying we did not worship you until you commanded us. Tanwir al-Miqbas puts the same charge in their mouths and has the idols answer that they commanded nothing.",
            "bn": "যে শরীকরা কথা বলছে, তারা কারা? কুরতুবী তিনটি জবাব দেন, কোনোটিকেই বেছে নেন না: ফেরেশতা, নয়তো শয়তান, নয়তো মূর্তি; আল্লাহ এদের কথা বলাবেন, যাতে এই কথাবার্তাটা হতে পারে। প্রশ্নটা কেন জরুরি, তাও তিনি বলেন। মুশরিকরা যে শয়তানদের কথা মেনেছিল আর যে মূর্তিগুলোর পূজা করেছিল, তাদের বিরুদ্ধেই অভিযোগ তুলবে: এরাই আমাদের এ কাজের হুকুম দিয়েছিল। তারা বলবে, তোমরা হুকুম না দিলে আমরা তোমাদের পূজা করতাম না। তানবীরুল মিক্‌বাসও একই অভিযোগ তাদের মুখে দেয়, আর মূর্তিরা জবাব দেয়, তারা কোনো হুকুমই দেয়নি।"
          },
          {
            "en": "At-Tabari preserves the exchange itself in two reports. Mujahid describes an hour of severity on that Day in which the gods they used to worship are set up before them and it is said, these are the ones you worshipped besides Allah; the gods answer, by Allah we did not hear, we did not see, we did not understand, and we did not know that you were worshipping us. Ibn Zayd supplies the worshippers' reply, yes indeed, we used to worship you, and then the partners swear the oath of 10:29.",
            "bn": "তাবারী এই কথাবার্তাটাই দুটি রেওয়ায়েতে ধরে রেখেছেন। মুজাহিদ বর্ণনা করেন, সেদিন কঠিন এক সময় আসবে, তারা যাদের ইবাদত করত সেই মা'বুদদের তাদের সামনে দাঁড় করানো হবে, আর বলা হবে, আল্লাহ ছাড়া এদেরই তো তোমরা ইবাদত করতে। মা'বুদরা জবাব দেবে, আল্লাহর কসম, আমরা শুনতাম না, দেখতাম না, বুঝতাম না, আর জানতামও না যে তোমরা আমাদের ইবাদত করছ। ইবনু যায়দ পূজারিদের জবাবটা যোগ করেন, হ্যাঁ, আমরা তো তোমাদেরই ইবাদত করতাম; তারপর শরীকরা ১০:২৯ আয়াতের কসমটা খায়।"
          },
          {
            "en": "Is the denial honest? Al-Baghawi hears it narrower than it looks: you were not worshipping us at our bidding. As-Sa'di gives the partners a motive that clears Allah rather than themselves, for we declare Allah free of having any partner or equal. Al-Qurtubi raises the possibility of a lie: if the partners are the devils, they may speak in sheer bewilderment, or lie and scheme for a way out, and such a thing may still happen on that Day. So the same four words may be simple truth from stone and a last manoeuvre from a devil.",
            "bn": "এই অস্বীকার কি সত্যি? বাগাবীর কাছে কথাটার পরিধি যতটা মনে হয়, তার চেয়ে ছোট: তোমরা আমাদের কথায় আমাদের ইবাদত করতে না। সা'দী শরীকদের মুখে এমন এক কারণ দেন, যা তাদের নিজেদের নির্দোষ প্রমাণ করে না, আল্লাহকে দোষমুক্ত করে: আমরা আল্লাহকে সব শরীক ও সমকক্ষ থেকে পবিত্র ঘোষণা করি। কুরতুবী মিথ্যার সম্ভাবনাও তোলেন। শরীকরা যদি শয়তান হয়, তবে হয়তো তারা একেবারে হতভম্ব হয়ে কথাটা বলছে, কিংবা বাঁচার ফন্দি এঁটে মিথ্যা বলছে; সেদিনও এমনটা ঘটতে পারে। তাই একই চারটি শব্দ পাথরের মুখে সরল সত্য, আর শয়তানের মুখে শেষ চাল হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Denial Elsewhere",
          "bn": "অন্য জায়গাতেও একই অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir gathers the sisters himself. 19:82 says they will deny their worship of them and will be against them opponents. 2:166 has those who were followed disassociate themselves from those who followed, all of them seeing the punishment while the ties between them are cut off. 46:5-6 puts the two ends together: those invoked are unaware of the invocation now, and when the people are gathered they will be enemies to them and deniers of their worship. Three places, one sentence.",
            "bn": "এর সমগোত্রীয় আয়াতগুলো ইবনু কাসীর নিজেই এক জায়গায় এনেছেন। ১৯:৮২ আয়াত বলছে, তারা এদের ইবাদত অস্বীকার করবে আর এদের বিরুদ্ধ পক্ষ হয়ে দাঁড়াবে। ২:১৬৬ আয়াতে যাদের অনুসরণ করা হয়েছিল, তারা অনুসারীদের সঙ্গে সব সম্পর্ক অস্বীকার করে; সবাই তখন শাস্তি চোখের সামনে দেখছে, আর তাদের মধ্যের সব বাঁধন ছিঁড়ে গেছে। ৪৬:৫-৬ আয়াত দুই মাথা একসঙ্গে ধরে: যাদের ডাকা হয়, তারা এখনই এই ডাকের খবর রাখে না; আর যখন মানুষকে একত্র করা হবে, তখন তারা এদের শত্রু হয়ে যাবে আর এদের ইবাদত অস্বীকার করবে। তিন জায়গা, কথা একটাই।"
          },
          {
            "en": "Two more sharpen it. In 16:86 the idolaters point at their partners and say, our Lord, these are our partners whom we used to invoke besides You, and the answer thrown back at them is that they are liars. 35:14 states the case before the Day arrives at all: if you invoke them they do not hear, and if they heard they would not respond, and on the Day of Resurrection they will deny your association. The denial is not news. It was published in advance.",
            "bn": "আরও দুটি আয়াত কথাটায় শান দেয়। ১৬:৮৬ আয়াতে মুশরিকরা নিজেদের শরীকদের দেখিয়ে বলে, হে আমাদের রব, এরাই তো আমাদের সেই শরীক, আপনাকে ছাড়া যাদের আমরা ডাকতাম; জবাবে তাদের মুখের উপর বলা হয়, তোমরা মিথ্যাবাদী। ৩৫:১৪ আয়াত সেই দিন আসার আগেই বিষয়টা পরিষ্কার করে দেয়: তাদের ডাকলে তারা শোনে না, শুনলেও জবাব দিত না, আর কিয়ামতের দিন তারা তোমাদের এই শরীক করাটাই অস্বীকার করবে। তাই অস্বীকারটা নতুন খবর নয়। আগেভাগেই তা ঘোষণা করে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Nation and Its God",
          "bn": "প্রত্যেক জাতি আর তার মা'বুদ"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a prophetic narration to it. Ibn Kathir quotes one line, that on the Day of Resurrection we will be on a mound above the people, without naming a collection, and no number for it could be confirmed here, so nothing is built on it. What is confirmable stands in Sahih al-Bukhari, and it is brought here as a general principle rather than as a narration the commentators tie to this verse.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয় না। ইবনু কাসীর একটি বাক্য উদ্ধৃত করেন, কিয়ামতের দিন আমরা থাকব মানুষের উপরে উঁচু এক টিলায়। তবে কোনো কিতাবের নাম তিনি বলেন না, আর এখানে এর কোনো নম্বরও নিশ্চিত করা যায়নি; তাই এর উপর কিছু দাঁড় করানো হয়নি। যা নিশ্চিত করা গেছে, তা আছে সহীহ বুখারীতে। সেটা এখানে আনা হচ্ছে সাধারণ নীতি হিসেবে, মুফাসসিররা এই আয়াতের সঙ্গে জুড়েছেন এমন হাদিস হিসেবে নয়।"
          },
          {
            "en": "Bukhari 4581, from Abu Sa'id al-Khudri (RA): a call-maker will announce, let every nation follow that which they used to worship. Bukhari 806, from Abu Hurayrah (RA), reports the same order and then the answer of this nation, we shall stay in this place until our Lord comes to us. The posture in both is the posture our verse commands. One group is told to stay where it is and loses everything it stood with; the other stays where it is and waits for the One it worshipped.",
            "bn": "বুখারী ৪৫৮১, আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে: এক ঘোষক ঘোষণা দেবে, যে যার ইবাদত করত, প্রত্যেক জাতি তার পিছনে চলুক। বুখারী ৮০৬, আবু হুরায়রা (রাঃ)-এর সূত্রে, একই হুকুমের কথা বলে, তারপর এই উম্মতের জবাবটাও জানায়: আমাদের রব আমাদের কাছে না আসা পর্যন্ত আমরা এই জায়গাতেই থাকব। দুই হাদিসেই অবস্থাটা ঠিক তেমন, আমাদের আয়াত যার হুকুম দিচ্ছে। এক দলকে বলা হয়, নিজের জায়গায় থাকো, আর যাদের পাশে তারা দাঁড়িয়েছিল তাদের সবাইকে তারা হারায়। আরেক দল নিজের জায়গাতেই থাকে, আর যাঁর ইবাদত করত তাঁরই অপেক্ষা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Partner I Still Keep",
          "bn": "যে শরীক আজও রেখে দিয়েছি"
        },
        "p": [
          {
            "en": "The verse describes the people the text describes, those who set partners beside Allah and the things they set up. It passes no sentence on any living person or community and hands nobody a verdict to carry out. Its use is inward. 10:18 had already recorded the claim in their own words, these are our intercessors with Allah, and this verse calls those intercessors forward to answer for themselves. Anything leaned on in that way is asked the same question.",
            "bn": "আয়াত যাদের কথা বলছে, তাদেরই কথা বলছে: যারা আল্লাহর পাশে শরীক দাঁড় করিয়েছিল, আর যাদের দাঁড় করিয়েছিল। আজকের কোনো মানুষ বা জনগোষ্ঠীর উপর আয়াত কোনো রায় দেয় না, কারো হাতে কোনো ফয়সালা তুলেও দেয় না। এর কাজ ভেতরের দিকে। ১০:১৮ আয়াতে তাদের নিজের মুখের দাবিটা আগেই লেখা আছে, এরাই আল্লাহর কাছে আমাদের সুপারিশকারী। আর এই আয়াত সেই সুপারিশকারীদেরই সামনে ডেকে আনে, নিজেদের জবাব নিজেরা দিতে। এভাবে যার উপরই ভর দেওয়া হয়, তাকে এই একই প্রশ্নের সামনে দাঁড়াতে হয়।"
          },
          {
            "en": "As-Sa'di's sentence is the one to sit with: the purest love was spent on these partners in the world, and on that Day the allegiance turns over into hatred and severe enmity. So the test is not whether a person owns an idol. It is what he actually expects to speak for him when nothing else will, a reputation, a lineage, a teacher's name, money, a movement, and whether he has quietly asked it for what only Allah gives. What cannot answer for me then is not worth leaning on now.",
            "bn": "সা'দীর কথাটাই নিয়ে বসার মতো। দুনিয়ায় এই শরীকদের পিছনে খাঁটি ভালোবাসাটাই খরচ হয়েছিল, আর সেই দিন সেই টান উল্টে গিয়ে ঘৃণা আর কড়া শত্রুতা হয়ে যায়। তাই পরীক্ষাটা এই নয় যে কারো ঘরে মূর্তি আছে কি নেই। পরীক্ষাটা হল, আর কিছু যখন কাজে আসবে না তখন সে আসলে কার মুখের দিকে তাকিয়ে আছে, নিজের নাম, বংশ, কোনো উস্তাদের নাম, টাকা, নাকি কোনো দল; আর চুপচাপ তার কাছে এমন কিছু চেয়ে ফেলেছে কি না, যা কেবল আল্লাহই দেন। সেদিন যে আমার হয়ে কথা বলতে পারবে না, আজ তার উপর ভর দেওয়ার মানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Before That Day",
          "bn": "সেই দিনের আগে কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "Four to sit with. What do I expect to intercede for me, and have I ever checked whether it has any standing to? When I am frightened, whose name reaches my mouth first? If everything I lean on were stood in front of me and asked whether it had ever told me to lean on it, what would it say? And which of my attachments would go cold on that Day, the way as-Sa'di says these did?",
            "bn": "চারটি প্রশ্ন নিয়ে বসুন। আমার হয়ে সুপারিশ করবে বলে কার দিকে তাকিয়ে আছি, আর কখনো কি যাচাই করে দেখেছি, সুপারিশ করার মতো মর্যাদা তার আছে কি না? ভয় পেলে সবার আগে কার নাম মুখে আসে? আমি যার উপর ভর দিই, তাকে যদি সামনে দাঁড় করিয়ে জিজ্ঞেস করা হয়, সে কখনো আমাকে তার উপর ভর দিতে বলেছিল কি না, সে কী বলবে? আর সা'দী যেমন বলেছেন, আমার কোন টানটা সেই দিন ঠান্ডা হয়ে যাবে?"
          },
          {
            "en": "One more, from the command itself. Makanakum means stay where you are until you see what is done with you, as al-Muyassar fills it in. If that were said to me today, and the place I had to stand in were the place my own choices had built, where exactly would I be standing, and who would be standing beside me?",
            "bn": "আরও একটি প্রশ্ন, হুকুমটার ভেতর থেকেই। মাকানাকুম মানে নিজের জায়গায় দাঁড়িয়ে থাক, যতক্ষণ না দেখ তোমাদের সঙ্গে কী করা হয়, মুয়াসসার এভাবেই কথাটা পূরণ করেন। আজ যদি আমাকে এটা বলা হয়, আর দাঁড়াতে হয় ঠিক সেই জায়গায় যা আমার নিজের পছন্দগুলো বানিয়েছে, তবে আমি কোথায় দাঁড়িয়ে থাকব, আর আমার পাশে কারা দাঁড়াবে?"
          }
        ]
      }
    ]
  },
  "10:30": {
    "sections": [
      {
        "h": {
          "en": "There, After the Disowning",
          "bn": "সেখানে, অস্বীকারের পরে"
        },
        "p": [
          {
            "en": "Hunalika tablu kullu nafsin ma aslafat: there, every soul will be tested by what it sent ahead. The verse is sixteen Arabic words in three clauses: a testing, a return, and a loss. It comes straight after the scene of 10:28 and 10:29, in which the partners deny that they were ever worshipped and call Allah to witness between them and their worshippers. That exchange is the ground this verse stands on, and its first word, hunalika, there, points back to it.",
            "bn": "হুনালিকা তাবলূ কুল্লু নাফসিম মা আসলাফাত: সেখানে প্রতিটি প্রাণকে পরীক্ষা করা হবে তার আগে পাঠানো আমল দিয়ে। আরবিতে আয়াতটি ষোলো শব্দের, ভাগ তিনটি: এক পরীক্ষা, এক প্রত্যাবর্তন, এক হারিয়ে যাওয়া। এর ঠিক আগে ১০:২৮ ও ১০:২৯ আয়াতের দৃশ্য। সেখানে শরীকেরা অস্বীকার করে যে কেউ কখনো তাদের ইবাদত করেছে, আর নিজেদের ও উপাসকদের মাঝে আল্লাহকে সাক্ষী মানে। এ আয়াত দাঁড়িয়ে আছে সেই কথোপকথনের জমিনের উপরেই, আর এর প্রথম শব্দ হুনালিকা, অর্থাৎ সেখানে, আঙুল তুলে সেদিকেই দেখায়।"
          },
          {
            "en": "Al-Qurtubi parses hunalika as an adverb in the accusative and glosses it as at that time. Ibn Kathir places it in the standing for the reckoning on the Day of Resurrection, and al-Muyassar likewise speaks of that standing for the reckoning. As-Sa'di says simply: on that Day. So a word that ordinarily points to a place here marks a moment as well, and every commentator fetched for this verse names the same moment: the reckoning that follows the gathering of 10:28.",
            "bn": "কুরতুবী হুনালিকাকে ধরেন নাসব অবস্থার কালবাচক শব্দ হিসেবে, আর অর্থ করেন: সেই সময়ে। ইবন কাসীর একে রাখেন কিয়ামতের দিন হিসাবের জন্য দাঁড়ানোর জায়গায়। আল-মুয়াসসারও বলে হিসাবের সেই অবস্থানের কথা। সা'দী শুধু বলেন: সেদিন। সাধারণত যে শব্দ কোনো জায়গার দিকে ইশারা করে, এখানে তা একটা মুহূর্তকেও চিহ্নিত করছে। আর এ আয়াতের জন্য যত তাফসীর পড়া হয়েছে, সবাই একই মুহূর্তের নাম নেন: ১০:২৮ আয়াতের সমাবেশের পরের হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Tested, Known, Tasted",
          "bn": "পরীক্ষা, জানা, স্বাদ নেওয়া"
        },
        "p": [
          {
            "en": "Tablu comes from the root b-l-w, to test or try. At-Tabari gives the sense of this reading as: at that time every soul is tested by what it put forward of good or evil. He names Mujahid among those who read it so and explained it so, and carries Mujahid's gloss, tukhtabar, it is tested, by three chains, all running through Ibn Abi Najih. Al-Baghawi opens with the same word, and Ibn Kathir agrees: in the standing for the reckoning every soul is tested and comes to know what it sent ahead of its deeds, good and evil.",
            "bn": "তাবলূ এসেছে ব-ল-ও ধাতু থেকে, যার অর্থ পরীক্ষা করা, যাচাই করা। এই পাঠের অর্থ তাবারী দেন এভাবে: সেই সময়ে প্রতিটি প্রাণকে পরীক্ষা করা হবে, ভালো-মন্দ যা সে আগে পাঠিয়েছে তা দিয়ে। যাঁরা এভাবে পড়েছেন ও ব্যাখ্যা করেছেন, তাঁদের মধ্যে তিনি মুজাহিদের নাম নেন। মুজাহিদের ব্যাখ্যা তুখতাবার, অর্থাৎ পরীক্ষা করা হবে, তিনি তিনটি সনদে আনেন, তিনটিই ইবন আবী নাজীহের মাধ্যমে। বাগাভীও শুরু করেন এই শব্দ দিয়েই, ইবন কাসীরও একমত: হিসাবের অবস্থানে প্রতিটি প্রাণকে পরীক্ষা করা হবে, আর সে জেনে যাবে ভালো-মন্দ কোন আমল সে আগে পাঠিয়েছিল।"
          },
          {
            "en": "Others pressed the verb towards knowing and experiencing. Al-Qurtubi lists three glosses side by side: tadhuq, it tastes; al-Kalbi's ta'lam, it comes to know; and Mujahid's tukhtabar. Al-Baghawi records the knowing sense without a name: it comes to know it and stands over it. As-Sa'di says each soul examines its deeds and its earnings and is repaid according to them, good for good and evil for evil. Al-Muyassar adds that it sees them with its own eyes. Beside the verse Ibn Kathir sets 86:9, the Day the secrets are tested, and 75:13.",
            "bn": "কেউ কেউ ক্রিয়াটিকে টেনে নিয়েছেন জানা ও অভিজ্ঞতার দিকে। কুরতুবী তিনটি অর্থ পাশাপাশি রাখেন: তাযূক, অর্থাৎ স্বাদ নেবে; কালবীর মতে তা'লাম, অর্থাৎ জানবে; আর মুজাহিদের তুখতাবার। বাগাভী কারও নাম ছাড়াই জানার অর্থটি উল্লেখ করেন: সে তা জানবে এবং তার মুখোমুখি দাঁড়াবে। সা'দী বলেন, প্রতিটি প্রাণ নিজের আমল ও উপার্জন খুঁটিয়ে দেখবে, আর সে অনুযায়ী প্রতিদান পাবে। ভালো হলে ভালো, মন্দ হলে মন্দ। আল-মুয়াসসার যোগ করে, সে এগুলো নিজের চোখে দেখবে। ইবন কাসীর আয়াতের পাশে রাখেন ৮৬:৯, যেদিন গোপন বিষয় যাচাই করা হবে, আর ৭৫:১৩।"
          },
          {
            "en": "Ma aslafat, what it sent ahead, is in the past tense: the deeds were done earlier, in the world, and are only met here. Al-Qurtubi takes the phrase as the recompense of what it did and put forward, so the soul meets the outcome as well as the deed. He also reports, under the weak marker qila, it is said, a gloss of the verb as tuslimu: it hands over, against its will, the dues it owes to their owners. Nothing further is built on it here.",
            "bn": "মা আসলাফাত, অর্থাৎ যা সে আগে পাঠিয়েছে, ক্রিয়াটি অতীত কালের। আমলগুলো করা হয়েছিল আগে, দুনিয়াতে। এখানে কেবল সেগুলোর মুখোমুখি হওয়া। কুরতুবী বাক্যাংশটির অর্থ করেন: সে যা করেছে ও আগে পাঠিয়েছে তার প্রতিদান। অর্থাৎ প্রাণটি শুধু আমলের নয়, তার ফলেরও মুখোমুখি হবে। দুর্বলতা বোঝানো 'কীলা', অর্থাৎ 'বলা হয়', শব্দ দিয়ে তিনি আরেকটি ব্যাখ্যাও আনেন: তুসলিমু, অর্থাৎ নিজের ইচ্ছার বিরুদ্ধে সে তার উপর থাকা পাওনা হকদারদের হাতে তুলে দেবে। এর উপর এখানে আর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Tatlu, Read With Two Ta's",
          "bn": "দুই তা দিয়ে পড়া তাতলূ"
        },
        "p": [
          {
            "en": "A second reading changes the dots on one letter. Al-Qurtubi reports that Hamza and al-Kisa'i read tatlu, with two ta's; al-Baghawi names Hamza, al-Kisa'i and Ya'qub. At-Tabari, naming no readers, says that a group of the people of Kufa and some of the people of the Hijaz read it so. The mushaf in the reading of Hafs, the text quoted with this page, has tablu, and tablu remains the text here. The other reading sits beside it, because the commentators read the verse through both.",
            "bn": "দ্বিতীয় একটি পাঠে একটি অক্ষরের নুকতা বদলে যায়। কুরতুবী জানান, হামযা ও কিসাঈ পড়েছেন তাতলূ, দুই তা দিয়ে। বাগাভী নাম নেন হামযা, কিসাঈ ও ইয়া'কূবের। তাবারী আলাদা করে কারীদের নাম না নিয়ে বলেন, কূফার একদল আর হিজাযের কিছু লোক এভাবে পড়েছেন। এ পাতার সঙ্গে যে আয়াত উদ্ধৃত, তা হাফসের পাঠে লেখা মুসহাফ, সেখানে আছে তাবলূ। এখানে মূল পাঠ তাবলূই থাকছে। অন্য পাঠটি থাকছে তার পাশে, কারণ তাফসীরকারেরা আয়াতটি পড়েছেন দুই পাঠের আলোয়।"
          },
          {
            "en": "Those who read tatlu divided over what the verb means. The first sense is reading: each soul reads its record. At-Tabari reports it from some, al-Qurtubi gives it as each soul reading the book written against it, and al-Baghawi as reading its sahifa, its page. At-Tabari supports it with 17:13, where a person is brought out a book that he finds spread open, and Ibn Kathir cites 17:13 under this verse as well. On this sense the testing passes through a written record, and its reader is also its subject.",
            "bn": "যাঁরা তাতলূ পড়েছেন, ক্রিয়াটির অর্থ নিয়ে তাঁরা একমত হননি। প্রথম অর্থ পড়া: প্রতিটি প্রাণ নিজের আমলনামা পড়বে। তাবারী এটি কিছু লোকের কাছ থেকে উল্লেখ করেন। কুরতুবী বলেন, প্রতিটি প্রাণ পড়বে তার বিরুদ্ধে লিখে রাখা কিতাব। বাগাভী বলেন, পড়বে নিজের সহীফা, অর্থাৎ নিজের পাতা। তাবারী এর সমর্থনে আনেন ১৭:১৩, যেখানে মানুষের সামনে এমন কিতাব বের করা হবে যা সে খোলা অবস্থায় পাবে। ইবন কাসীরও এ আয়াতের আলোচনায় ১৭:১৩ উল্লেখ করেন। এ অর্থে পরীক্ষা হয় লিখিত দলিলের মাধ্যমে। যে পড়ছে, দলিলটা তারই সম্পর্কে।"
          },
          {
            "en": "A second sense is following. At-Tabari reports from some that each soul follows what it put forward in the world for that Day. Al-Qurtubi attributes this to as-Suddi and quotes a line of verse for the usage: inna l-muriba yattabi'u l-muriba, kama ra'aytu dh-dhiba yatlu dh-dhiba, the suspect follows the suspect, as I saw the wolf follow the wolf. A third sense comes from Ibn Zayd, through at-Tabari: tatlu means that it sees with its own eyes what it did. Al-Baghawi lists the same gloss without a name.",
            "bn": "দ্বিতীয় অর্থ অনুসরণ করা। তাবারী কিছু লোকের কাছ থেকে উল্লেখ করেন, দুনিয়াতে সেই দিনের জন্য যা সে আগে পাঠিয়েছে, প্রতিটি প্রাণ তার পিছু নেবে। কুরতুবী এ মত সুদ্দীর বলে উল্লেখ করেন, আর শব্দটির এ ব্যবহারের প্রমাণে কবিতার একটি লাইন আনেন: ইন্নাল মুরীবা ইয়াত্তাবিউল মুরীবা, কামা রায়াইতুয যীবা ইয়াতলুয যীবা। অর্থাৎ সন্দেহভাজন সন্দেহভাজনের পিছু নেয়, যেমন আমি দেখেছি নেকড়ে নেকড়ের পিছু চলে। তৃতীয় অর্থ ইবন যায়দের, তাবারীর সূত্রে: তাতলূ মানে, সে যা করেছে তা নিজের চোখে দেখবে। বাগাভী কারও নাম ছাড়া একই ব্যাখ্যা উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Readings Land Together",
          "bn": "দুই পাঠ এক জায়গায় মেলে"
        },
        "p": [
          {
            "en": "At-Tabari settles the question in his own voice. Both are well-known readings, he says, each read by leading imams of recitation, and the two are close in meaning, so whichever a reciter follows, he is right. His reasoning joins them. Whoever follows in the Hereafter what he sent ahead from the world is brought by it to where it leads, and there he learns what he sent of good or evil. Whoever learns it there learns it only after arriving where his deeds have placed him. Either way, he follows and he is tested.",
            "bn": "তাবারী নিজের ভাষায় প্রশ্নটির মীমাংসা করেন। তিনি বলেন, দুটিই প্রসিদ্ধ পাঠ, প্রতিটিই পড়েছেন কিরাআতের বড় বড় ইমাম, আর দুটির অর্থ কাছাকাছি। তাই কারী যেটিই পড়ুন, তিনি সঠিক। তাঁর যুক্তি দুটিকে এক করে দেয়। দুনিয়া থেকে যে যা আগে পাঠিয়েছে, আখিরাতে সে তার পিছু নিলে সেটাই তাকে টেনে নিয়ে যায় তার গন্তব্যে। সেখানে গিয়েই সে জানে, ভালো-মন্দ কী পাঠিয়েছিল। আবার যে সেখানে জানে, সে জানে আমল তাকে যেখানে পৌঁছে দিয়েছে সেখানে পৌঁছানোর পরেই। দুই অবস্থাতেই সে অনুসরণকারী, দুই অবস্থাতেই পরীক্ষিত।"
          },
          {
            "en": "At-Tabari also relays, under the tatlu reading, a report raised to the Prophet ﷺ that connects it with this verse. He says himself that it comes by a route and a chain that he does not accept, ghayr murtada. Its wording is therefore neither quoted nor paraphrased here, and nothing in this article rests on it. The narration Ibn Kathir points to under the same reading can be checked, and the next section takes it up.",
            "bn": "তাতলূ পাঠের আলোচনায় তাবারী নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনাও আনেন, যা এ পাঠকে এ আয়াতের সঙ্গে যুক্ত করে। তবে তিনি নিজেই বলেন, এর সূত্র ও সনদ তাঁর কাছে গ্রহণযোগ্য নয়, গাইরু মুরতাদা। তাই বর্ণনাটির শব্দ এখানে উদ্ধৃত করা হচ্ছে না, ভাবার্থও দেওয়া হচ্ছে না। এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই। একই পাঠের আলোচনায় ইবন কাসীর যে হাদীসের দিকে ইশারা করেন, তা যাচাই করা যায়। পরের অংশে তা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Behind What They Worshipped",
          "bn": "উপাস্যের পিছু পিছু"
        },
        "p": [
          {
            "en": "Ibn Kathir reports that some read tatlu, and that of those, some explained it as reading, some as following what the soul put forward of good and evil, and some by a hadith. He quotes that hadith in a short form and names no collection. His exact wording was not found as worded in the collections checked for this page, so it is not quoted in his form. Its closing lines, though, match a long hadith narrated by Abu Hurayra that both al-Bukhari and Muslim record.",
            "bn": "ইবন কাসীর জানান, কেউ কেউ তাতলূ পড়েছেন। তাঁদের কেউ এর অর্থ করেছেন পড়া, কেউ করেছেন ভালো-মন্দ যা আগে পাঠানো হয়েছে তার পিছু নেওয়া, আর কেউ ব্যাখ্যা করেছেন একটি হাদীস দিয়ে। হাদীসটি তিনি সংক্ষেপে উদ্ধৃত করেন, কোনো হাদীসগ্রন্থের নাম নেন না। এ পাতার জন্য যে গ্রন্থগুলো যাচাই করা হয়েছে, সেখানে তাঁর হুবহু শব্দ পাওয়া যায়নি। তাই তাঁর রূপে এটি উদ্ধৃত করা হচ্ছে না। তবে এর শেষ অংশ আবূ হুরায়রা (রাঃ) বর্ণিত একটি দীর্ঘ হাদীসের সঙ্গে মিলে যায়, যা বুখারী ও মুসলিম দুজনেই সংকলন করেছেন।"
          },
          {
            "en": "In Sahih al-Bukhari (7437), in a long hadith on seeing Allah on the Day of Resurrection, Abu Hurayra reports that the Prophet ﷺ said: \"Allah will gather all the people on the Day of Resurrection, and say, 'Whoever worshipped something (in the world) should follow (that thing),' so, whoever worshipped the sun will follow the sun, and whoever worshiped the moon will follow the moon, and whoever used to worship certain (other false) deities, he will follow those deities.\" Al-Bukhari places it in his Sahih, and Muslim records the same hadith (182).",
            "bn": "সহীহ বুখারীতে (৭৪৩৭) কিয়ামতের দিন আল্লাহকে দেখা সম্পর্কে একটি দীর্ঘ হাদীসে আবূ হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"কিয়ামতের দিন আল্লাহ সব মানুষকে একত্র করবেন এবং বলবেন, যে যার ইবাদত করত, সে যেন তার অনুসরণ করে। তখন যে সূর্যের ইবাদত করত সে সূর্যের অনুসরণ করবে, যে চাঁদের ইবাদত করত সে চাঁদের অনুসরণ করবে, আর যে তাগূতদের ইবাদত করত সে তাগূতদের অনুসরণ করবে।\" (আমাদের অনুবাদ) বুখারী এটি তাঁর সহীহ গ্রন্থে রেখেছেন, আর মুসলিমও একই হাদীস সংকলন করেছেন (১৮২)।"
          },
          {
            "en": "Neither al-Bukhari nor Muslim attaches this hadith to 10:30. The link to this verse is an interpretation that Ibn Kathir reports from some commentators, and it belongs to the tatlu reading only. Read with that caution, it shows following what one sent ahead at its starkest: worship given in the world becomes the direction a person takes on that Day. On tablu, the reading of the text here, the verse stands complete without it.",
            "bn": "বুখারী বা মুসলিম কেউই এ হাদীসকে ১০:৩০ আয়াতের সঙ্গে যুক্ত করেননি। এ আয়াতের সঙ্গে এর সংযোগ একটি ব্যাখ্যা মাত্র, যা ইবন কাসীর কিছু তাফসীরকারের কাছ থেকে উল্লেখ করেন। আর সে ব্যাখ্যা কেবল তাতলূ পাঠের সঙ্গেই খাটে। এ সতর্কতা মাথায় রেখে পড়লে হাদীসটি দেখায়, আগে পাঠানো জিনিসের পিছু নেওয়ার সবচেয়ে নগ্ন রূপ কেমন। দুনিয়াতে যার ইবাদত করা হয়েছে, সেদিন সে-ই হয়ে যায় মানুষের চলার দিক। তবে এখানকার পাঠ তাবলূ ধরলে আয়াতটি এ হাদীস ছাড়াই পূর্ণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Master Where No Helper Remains",
          "bn": "সাহায্যকারী নেই, তবু মাওলা"
        },
        "p": [
          {
            "en": "Wa ruddu ila Llahi mawlahumu l-haqq: and they are returned to Allah, their Master, the Truth. Al-Baghawi reads returned to Allah as returned to His judgement, so that He alone judges among them. At-Tabari names who is returned: these mushrikun go back on that Day to Allah, their Lord and Owner, the True beyond doubt, not to the lords they had claimed among their gods and rivals. Ibn Kathir widens it: all affairs return to Allah, the Just Judge, who decides them and sends the people of the Garden and of the Fire each to their place.",
            "bn": "ওয়া রুদ্দূ ইলাল্লাহি মাওলাহুমুল হাক্ক: আর তাদের ফিরিয়ে নেওয়া হবে আল্লাহর কাছে, যিনি তাদের সত্যিকারের মাওলা। বাগাভী আল্লাহর কাছে ফেরানোর অর্থ করেন তাঁর বিচারের কাছে ফেরানো, যেখানে তাদের ব্যাপারে ফয়সালা করবেন একা তিনিই। কাদের ফেরানো হবে, তাবারী তা স্পষ্ট করেন: এই মুশরিকরা সেদিন ফিরে যাবে আল্লাহর কাছে, যিনি তাদের রব ও মালিক, এমন সত্য যাতে কোনো সন্দেহ নেই। তাদের দাবি করা দেব-দেবী আর সমকক্ষদের কাছে নয়। ইবন কাসীর কথাটা আরও প্রশস্ত করেন: সব বিষয় ফিরে যাবে ন্যায়বিচারক আল্লাহর কাছে। তিনি ফয়সালা করবেন, আর জান্নাতি ও জাহান্নামিদের প্রত্যেককে তার জায়গায় পাঠাবেন।"
          },
          {
            "en": "Mawlahum raises a question that two commentators answer. 47:11 says that the kafirun have no mawla, so how can Allah be called their mawla here? Al-Baghawi answers that mawla there means helper, and here means owner: the One who takes charge of their affairs and owns them. Al-Qurtubi gives the same answer in other words. He is not their mawla in help and support, but He is their mawla in provision and in the steady flow of His favours.",
            "bn": "মাওলাহুম শব্দটি একটি প্রশ্ন তোলে, আর দুজন তাফসীরকার তার জবাব দেন। ৪৭:১১ আয়াত বলে, কাফিরদের কোনো মাওলা নেই। তাহলে এখানে আল্লাহকে তাদের মাওলা বলা হলো কীভাবে? বাগাভীর জবাব: সেখানে মাওলা মানে সাহায্যকারী, আর এখানে মানে মালিক, যিনি তাদের সব বিষয়ের দায়িত্ব নেন ও সেগুলোর মালিক। কুরতুবী একই জবাব দেন অন্য ভাষায়। সাহায্য ও সহযোগিতার দিক থেকে তিনি তাদের মাওলা নন। কিন্তু রিযিক দেওয়া আর অবিরাম নিয়ামত ঢেলে দেওয়ার দিক থেকে তিনি তাদেরও মাওলা।"
          },
          {
            "en": "Al-haqq follows as a description of Allah. Al-Qurtubi explains why He describes Himself so: because truth is from Him, just as He describes Himself as just because justice is from Him, so that every justice and every truth comes from His side. He also reports from Ibn 'Abbas that mawlahumu l-haqq means He who repays them with truth. Grammatically, he says, al-haqq is in the genitive, as a substitute for the divine name or a description of it. The phrase rabbukumu l-haqq two verses later, in 10:32, has its own page.",
            "bn": "এরপর আল-হাক্ক শব্দটি আসে আল্লাহর গুণ হিসেবে। কুরতুবী ব্যাখ্যা করেন, তিনি নিজেকে হাক্ক বলেছেন, কারণ সত্য তাঁর কাছ থেকেই আসে। ঠিক যেমন নিজেকে ন্যায়বিচারক বলেছেন, কারণ ন্যায় তাঁরই কাছ থেকে আসে। অর্থাৎ সব ন্যায় আর সব সত্যের উৎস তিনিই। তিনি ইবন আব্বাস (রাঃ)-এর মতও উল্লেখ করেন: মাওলাহুমুল হাক্ক মানে, যিনি তাদের প্রতিদান দেবেন সত্যের ভিত্তিতে। ব্যাকরণের দিক থেকে কুরতুবী বলেন, আল-হাক্ক শব্দটি জের অবস্থায় আছে, আল্লাহ নামের বদল বা গুণ হিসেবে। দুই আয়াত পরে ১০:৩২ আয়াতে রাব্বুকুমুল হাক্ক কথাটি আসে, তার আলোচনা সেই পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone, Not Argued Down",
          "bn": "খণ্ডন নয়, উধাও"
        },
        "p": [
          {
            "en": "Wa dalla 'anhum ma kanu yaftarun: and what they used to invent strays away from them. At-Tabari reads dalla as came to nothing: their fabrication and lie against Allah became void, the claim that their idols were partners of Allah and would bring them near to Him. He then gives Ibn Zayd's explanation: what they invented were the rivals and gods they used to call on with Him, made into rivals and gods alongside Allah out of fabrication and lies. Al-Baghawi glosses dalla as vanished and became void.",
            "bn": "ওয়া দাল্লা আনহুম মা কানূ ইয়াফতারূন: আর তারা যা বানিয়ে বলত, তা তাদের কাছ থেকে হারিয়ে যাবে। তাবারী দাল্লার অর্থ করেন বাতিল হয়ে যাওয়া। আল্লাহর নামে তাদের বানানো মিথ্যা অকেজো হয়ে যাবে। সেই মিথ্যা হলো এই দাবি যে তাদের মূর্তিগুলো আল্লাহর শরীক, আর এরা তাদের আল্লাহর নৈকট্যে পৌঁছে দেবে। এরপর তিনি ইবন যায়দের ব্যাখ্যা আনেন: তাদের বানানো জিনিস হলো সেই সমকক্ষ ও উপাস্যরা, যাদের তারা আল্লাহর সঙ্গে ডাকত। মিথ্যা আর বানোয়াট কথা দিয়েই তারা এদের আল্লাহর সমকক্ষ ও উপাস্য বানিয়েছিল। বাগাভী দাল্লার অর্থ করেন: মিলিয়ে গেল, বাতিল হয়ে গেল।"
          },
          {
            "en": "Others name the invention differently. As-Sa'di says it was their claim that the shirk they held was sound, and that what they worshipped besides Allah would benefit them and push the punishment away. Al-Baghawi makes it the denial they practised in the world. Ibn Kathir and al-Muyassar make it whatever the mushrikun worshipped besides Allah as a fabrication against Him. Gods, a claim about gods, a denial: three descriptions of one lie. The verse does not show it being argued down. It shows it missing at the moment it was counted on.",
            "bn": "অন্যরা বানানো জিনিসটির নাম দেন ভিন্নভাবে। সা'দী বলেন, তা ছিল তাদের এই দাবি যে তাদের শিরক সঠিক, আর আল্লাহকে ছেড়ে তারা যাদের ইবাদত করত তারা তাদের উপকার করবে, আযাব ঠেকিয়ে দেবে। বাগাভীর মতে তা দুনিয়াতে তাদের মিথ্যা প্রতিপন্ন করা। ইবন কাসীর ও আল-মুয়াসসারের মতে তা আল্লাহর নামে মিথ্যা রচনা করে আল্লাহকে ছেড়ে মুশরিকরা যাদের ইবাদত করত তারা। উপাস্য, উপাস্য নিয়ে দাবি, আর অস্বীকার। একই মিথ্যার তিনটি বর্ণনা। আয়াত দেখায় না যে সেই মিথ্যাকে তর্কে হারানো হলো। দেখায়, যে মুহূর্তে তার উপর ভরসা ছিল, ঠিক তখনই তা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Soul Includes the Reader",
          "bn": "প্রতিটি প্রাণে পাঠকও আছেন"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: those who associated partners with Allah, on the Day of reckoning, returned to Him while what they invented goes missing. It is a scene of the Hereafter, decided by Allah alone, and it licenses no judgement, label or action against any living person or community. The reader's share in the verse is not to place other people inside it, but to look at what he himself is sending ahead.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে: হিসাবের দিনে আল্লাহর সঙ্গে শরীককারীরা তাঁর কাছে ফিরে যাবে, আর তাদের বানানো সব কিছু হারিয়ে যাবে। এ আখিরাতের দৃশ্য, যার ফয়সালা একমাত্র আল্লাহর হাতে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো রায়, তকমা বা পদক্ষেপের অনুমতি এ আয়াত দেয় না। পাঠকের ভাগে এ আয়াত থেকে যা আসে, তা অন্যকে এর ভেতরে বসানো নয়। বরং নিজে কী আগে পাঠাচ্ছেন, সেদিকে তাকানো।"
          },
          {
            "en": "Kullu nafs, every soul, takes in whoever reads it. On tablu, the material of the test is what was sent ahead and nothing else; on tatlu it is a record read, a road followed, or a sight seen. Each sense points the same way: the time to decide what goes ahead is now. The verse leaves a double question. What am I sending, and what am I leaning on beside Allah that I expect to be there and that will not be? Ma'arif al-Qur'an says of that plain that \"all options of trust and support one usually looks up to will stand terminated.\"",
            "bn": "কুল্লু নাফস, অর্থাৎ প্রতিটি প্রাণ, এর মধ্যে পাঠকও আছেন। তাবলূ পাঠে পরীক্ষার উপকরণ কেবল আগে পাঠানো আমল, আর কিছু নয়। তাতলূ পাঠে তা হয় পড়া আমলনামা, নয়তো অনুসরণ করা পথ, নয়তো চোখে দেখা দৃশ্য। সব অর্থ একই দিকে দেখায়: কী আগে যাবে, তা ঠিক করার সময় এখনই। আয়াত দুটো প্রশ্ন রেখে যায়। আমি কী পাঠাচ্ছি? আর আল্লাহকে ছেড়ে এমন কিসের উপর ভর দিচ্ছি, যাকে সেখানে পাব বলে আশা করি অথচ পাব না? মাআরিফুল কুরআন সেই ময়দান সম্পর্কে বলে, মানুষ সাধারণত যত ভরসা আর আশ্রয়ের দিকে তাকায়, সেদিন সবই শেষ হয়ে যাবে।"
          }
        ]
      }
    ]
  },
  "10:32": {
    "sections": [
      {
        "h": {
          "en": "The Answer in Their Mouths",
          "bn": "তাদের মুখেই ছিল জবাব"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and this verse is the verdict on an argument the previous verse had already won. 10:31 puts four questions to the idolaters, one of them in two clauses: who provides for you from the heaven and the earth, who owns hearing and sight, who brings the living out of the dead and the dead out of the living, and who arranges the matter. The Arabic settles their reply before they give it, fa-sayaqulun Allah, and they will say, Allah. Our verse starts from that admission.",
            "bn": "সূরা ইউনুস মাক্কী, আর এই আয়াত হল সেই তর্কের রায় যে তর্ক আগের আয়াতেই জেতা হয়ে গেছে। ১০:৩১ আয়াতে মুশরিকদের সামনে চারটি প্রশ্ন রাখা হয়, একটির ভেতরে দুটি অংশ। আসমান আর যমীন থেকে কে তোমাদের রিযক দেন, শোনা আর দেখার মালিক কে, মৃত থেকে জীবিতকে আর জীবিত থেকে মৃতকে কে বের করেন, আর সব বিষয়ের পরিচালনা কার হাতে? আরবিতে তাদের জবাব তাদের মুখ থেকে বেরোনোর আগেই বসিয়ে দেওয়া আছে, ফাসাইয়াকূলূনাল্লাহ, তারা বলবে, আল্লাহ। আমাদের আয়াত সেই স্বীকারোক্তি থেকেই শুরু করে।"
          },
          {
            "en": "Ibn Kathir states the logic of the passage: the idolaters' recognition of Allah's oneness in lordship is an evidence against them, by which they ought to recognise His oneness in divinity and worship. He fills in each clause from elsewhere in the Book, bringing 67:21 for the provision that would stop if He withheld it, 67:23 and 6:46 for the hearing and the sight He gave and could take back, and 55:29 for the arranging, where everyone in the heavens and the earth begs of Him.",
            "bn": "ইবনু কাসীর পুরো অংশের যুক্তিটা খুলে দেন। রব হিসেবে আল্লাহর একত্ব মুশরিকরা যে মানছে, সেটাই তাদের বিরুদ্ধে দলিল, আর সেই দলিলেই তাদের মানা উচিত ছিল ইলাহ আর ইবাদতেও তিনি একক। আয়াতের প্রতিটি অংশের জন্য তিনি কুরআনের অন্য জায়গা টানেন। রিযকের জন্য ৬৭:২১, তিনি রিযক আটকে দিলে কে দেবে; শোনা আর দেখার জন্য ৬৭:২৩ আর ৬:৪৬, যে দুটো তিনি দিয়েছেন আর কেড়েও নিতে পারেন; আর পরিচালনার জন্য ৫৫:২৯, যেখানে আসমান ও যমীনের সবাই তাঁরই কাছে চায়।"
          },
          {
            "en": "What comes after keeps the same thread. 10:33 says the word of your Lord has come into effect upon those who defiantly disobeyed, that they will not believe; then 10:34 and 10:35 put the question again, about who begins creation and repeats it and who guides to the truth. None of the eight commentaries consulted for this verse reports an occasion of revelation for it, so its place inside that cross-examination is the context to read it in.",
            "bn": "পরের আয়াতগুলোও একই সুতো ধরে চলে। ১০:৩৩ বলে, যারা নাফরমানি করেছে তাদের ব্যাপারে আপনার রবের কথা সত্য হয়ে গেছে, তারা ঈমান আনবে না। এরপর ১০:৩৪ আর ১০:৩৫ আয়াতে প্রশ্নটা আবার আসে: কে সৃষ্টি শুরু করেন আর আবার তা ফিরিয়ে আনেন, আর কে সত্যের পথ দেখান? এই আয়াতের জন্য যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিতেই এর নাজিলের কোনো উপলক্ষ পাওয়া যায় না। তাই আয়াতটা পড়তে হবে এই জেরার ভেতরে তার অবস্থান থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Eleven Words, Al-Haqq Twice",
          "bn": "১১ শব্দ, দুবার আল-হক্ক"
        },
        "p": [
          {
            "en": "Counted in the text of surah Yunus, and leaving out the two pause marks printed in the line, the verse is eleven words. It falls into three clauses, each of them opening with the connective fa. Four words give the verdict, fa-dhalikumu Allahu rabbukumu al-haqq. Five put a question that has only one answer, fa-madha ba'da al-haqqi illa ad-dalal. Two close it, fa-anna tusrafun. The whole verse is a consequence drawn three times over from something the hearers had just conceded.",
            "bn": "সূরা ইউনুসের মূল পাঠে গুনলে, আর লাইনে ছাপা দুটি ওয়াকফ চিহ্ন বাদ দিলে, আয়াতটি ১১ শব্দের। ভাগ হয়েছে ৩ বাক্যে, আর প্রতিটি শুরু হয়েছে ফা দিয়ে। ৪ শব্দে রায়, ফাযালিকুমুল্লাহু রব্বুকুমুল হক্ক। ৫ শব্দে এমন প্রশ্ন যার জবাব একটাই, ফামাযা বা'দাল হক্কি ইল্লাদ দালাল। ২ শব্দে শেষ, ফাআন্না তুসরাফূন। শ্রোতারা এইমাত্র যা মেনে নিয়েছে, পুরো আয়াত সেখান থেকেই ৩ বার সিদ্ধান্ত টেনে আনে।"
          },
          {
            "en": "Fa-dhalikum is the far demonstrative with the plural you fastened onto it: that, all of you, is Allah. Both at-Tabari and al-Qurtubi paraphrase it with the near demonstrative instead, hadha, this One who does these things is your Lord, which shows how tightly the word is meant to point back at the four questions. As-Sa'di reads the same word as gathering up a description: fa-dhalikum, the One who has described Himself with what He has just described Himself with.",
            "bn": "ফাযালিকুম হল দূরের ইশারার শব্দ, আর তার সঙ্গে জোড়া আছে বহুবচনের সম্বোধন, অর্থাৎ ওই সত্তা, হে তোমরা সকলে, তিনিই আল্লাহ। তাবারী আর কুরতুবী দুজনেই কিন্তু এর অর্থ করেন কাছের ইশারা দিয়ে, হাযা, যিনি এসব করেন তিনিই তোমাদের রব। এতেই বোঝা যায়, শব্দটি কত শক্ত করে ওই চারটি প্রশ্নের দিকে ফিরে ইশারা করছে। সাদী একই শব্দে পান গোটা বর্ণনার সমাপ্তি, ফাযালিকুম, অর্থাৎ যিনি নিজেকে নিয়ে এইমাত্র যা বললেন, তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Lord Who Is Real",
          "bn": "যিনি সত্যিকারের রব"
        },
        "p": [
          {
            "en": "What does al-haqq attach to here? One line of reading keeps it on the lordship. At-Tabari: Allah is your Lord, al-haqq, there is no doubt in it. Al-Baghawi keeps it that short as well, the One who does these things is your Lord. Al-Muyassar spells it out, He is the truth in which there is no doubt, the One deserving worship alone, with no partner. Ibn Kathir draws the consequence, that every object of worship besides Him is false.",
            "bn": "আল-হক্ক শব্দটা এখানে কার সঙ্গে জোড়া? একটা ধারার পাঠ এটাকে রব হওয়ার সঙ্গেই রাখে। তাবারী বলেন, আল্লাহ তোমাদের রব, তিনিই হক্ক, এতে কোনো সন্দেহ নেই। বাগভীও কথাটা এত ছোট করেই রাখেন, যিনি এসব করেন তিনিই তোমাদের রব। মুয়াসসার খুলে বলেন, তিনিই সেই হক্ক যাঁতে কোনো সন্দেহ নেই, একমাত্র তিনিই ইবাদতের হকদার, তাঁর কোনো শরীক নেই। ইবনু কাসীর এর সিদ্ধান্তটা টানেন, তাঁকে বাদ দিয়ে যার ইবাদত করা হয় সবই বাতিল।"
          },
          {
            "en": "Al-Qurtubi's first question adds the entitlement: your Lord, al-haqq, means the One to whom godhood is due and who warrants being worshipped; and if that is so, setting anyone beside Him is misguidance and not truth. As-Sa'di piles the description up: the One worshipped and praised, who raises all creation on His blessings, alone in creating and arranging everything, from whom every favour the servants hold comes.",
            "bn": "কুরতুবী তাঁর প্রথম মাসআলায় এর সঙ্গে হকদার হওয়ার কথাটা যোগ করেন। তোমাদের রব, তিনিই হক্ক, অর্থাৎ ইলাহ হওয়ার অধিকার তাঁরই, আর ইবাদত পাওয়ার যোগ্য তিনিই। তা-ই যদি হয়, তবে তাঁর পাশে আর কাউকে বসানো গুমরাহি, হক নয়। সাদী বর্ণনার পাহাড় জমান: তিনিই ইবাদত পান আর প্রশংসা পান, সব সৃষ্টিকে তিনিই নিআমত দিয়ে গড়ে তোলেন, সৃষ্টি আর পরিচালনায় একমাত্র তিনিই, বান্দার হাতে যত নিআমত, সব তাঁর কাছ থেকেই।"
          },
          {
            "en": "His third question takes the word the other way, as a name of Allah, and defines it as the necessarily existent, from haqqa ash-shay', the thing was established and became due. The description is Allah's in reality, he argues, because His being is from Himself, with no non-existence before it or after it, while everything else so named came after non-existence. He quotes Labid's line, that all apart from Allah is batil, and points to 28:88. The two readings are not rivals; one commentator holds both.",
            "bn": "তৃতীয় মাসআলায় কুরতুবী শব্দটা অন্যভাবে নেন, আল্লাহর নাম হিসেবে, আর অর্থ করেন: যাঁর অস্তিত্ব অবশ্যম্ভাবী। শব্দটির মূল হক্কাশ শাইউ, অর্থাৎ জিনিসটা প্রতিষ্ঠিত হল আর অবধারিত হয়ে গেল। তাঁর যুক্তি, এই বিশেষণ প্রকৃত অর্থে আল্লাহরই, কারণ তাঁর অস্তিত্ব তাঁর নিজের থেকেই; তার আগেও অনস্তিত্ব নেই, পরেও নেই। আর এই নামে যাদের ডাকা হয়, বাকি সবাই অনস্তিত্ব থেকেই অস্তিত্বে এসেছে। তিনি লাবীদের সেই পঙক্তি টানেন, আল্লাহ ছাড়া সবই বাতিল, আর ২৮:৮৮ আয়াতের দিকে ইশারা করেন। দুটি পাঠে কোনো বিরোধ নেই; একই মুফাসসির দুটোই মানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Third Place to Stand",
          "bn": "তৃতীয় কোনো জায়গা নেই"
        },
        "p": [
          {
            "en": "Al-Qurtubi notes first that the dha in madha is sila, a filler joined to ma, so the sense is just what is after; al-Jalalayn adds that the interrogative is meant as an affirmative, there being nothing after the truth but error. At-Tabari reads the clause as a flat alternative, what thing other than the truth is there except misguidance, glossing misguidance as al-jawr an qasd as-sabil, swerving off the road you meant to take. For al-Qurtubi too the reality of dalal is going away from the truth, taken from losing a road and turning off its track.",
            "bn": "কুরতুবী প্রথমে ধরিয়ে দেন, মাযা-র ভেতরের যা হল সিলা, মা-র সঙ্গে জোড়া বাড়তি অংশ। তাই অর্থ দাঁড়ায় শুধু: এরপরে কী আছে? জালালাইন যোগ করেন, প্রশ্নটা আসলে জোর দিয়ে বলা কথা: হকের পরে গুমরাহি ছাড়া কিছুই নেই। তাবারী বাক্যটাকে নেন সোজা দুই বিকল্প হিসেবে: হক ছাড়া এমন কী আছে, যা গুমরাহি নয়? গুমরাহির অর্থ তিনি করেন আল-জাওর আন কাসদিস সাবীল, অর্থাৎ যে পথে যেতে চেয়েছিলেন, সেই পথ থেকে সরে যাওয়া। কুরতুবীর কাছেও গুমরাহি মানে হক থেকে সরে যাওয়া; শব্দটা এসেছে পথ হারানো আর পথের রেখা ছেড়ে দেওয়া থেকে।"
          },
          {
            "en": "Al-Qurtubi's second question draws a boundary. His scholars ruled from this verse, he reports, that there is no third rank between truth and falsehood in the matter of Allah's oneness, nor in the questions of usul, where truth lies on a single side. The branches are otherwise: he cites 5:48, to each of you We prescribed a law and a method, with the Prophet's ﷺ words that the halal is clear and the haram is clear and between them are doubtful matters, confirmed in Sahih al-Bukhari 2051 from an-Nu'man ibn Bashir (RA).",
            "bn": "কুরতুবী তাঁর দ্বিতীয় মাসআলায় সীমানা টেনে দেন। তিনি জানান, তাঁর আলিমরা এই আয়াত থেকে সিদ্ধান্ত নিয়েছেন যে আল্লাহর একত্বের প্রশ্নে হক আর বাতিলের মাঝখানে তৃতীয় কোনো স্তর নেই, উসূলের প্রশ্নগুলোতেও নেই; সেখানে হক থাকে কেবল এক দিকেই। শাখা-মাসআলা এমন নয়। এর জন্য তিনি টানেন ৫:৪৮, তোমাদের প্রত্যেকের জন্য আমি শরীয়ত আর পথ নির্ধারণ করেছি; সঙ্গে নবীর ﷺ কথা, হালাল স্পষ্ট আর হারাম স্পষ্ট, আর এ দুয়ের মাঝে আছে সন্দেহজনক বিষয়। এই কথাগুলো সহীহ বুখারীর ২০৫১ নম্বরে নুমান ইবনু বাশীর (রাঃ)-এর সূত্রে পাওয়া যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches the same limit, adding that in questions settled by ijtihad the majority hold that the other position cannot be called straying. Al-Qurtubi also records a wider use of the clause and then refuses it. Some earlier scholars took it to cover deeds, so that the forbidden is misguidance and the permitted is guidance; Malik, asked about chess and dice, answered with this very clause, and az-Zuhri called such play part of the batil. Al-Qurtubi's own verdict is the narrower reading, because what stands before it in 10:31 is provision and lordship.",
            "bn": "মাআরিফুল কুরআন একই সীমায় পৌঁছায়, আর যোগ করে, ইজতিহাদের মাসআলায় বিপরীত মতকে গুমরাহি বলা যায় না, এটাই অধিকাংশের কথা। কুরতুবী এই বাক্যটির আরো চওড়া ব্যবহারও লিখে রাখেন, তারপর তা নাকচ করেন। আগের কিছু আলিম এটাকে আমলের ক্ষেত্রেও টেনেছেন, তাতে হারাম হয় গুমরাহি আর মুবাহ হয় হিদায়াত। মালিককে দাবা আর পাশা খেলার কথা জিজ্ঞেস করা হলে তিনি এই বাক্যটিই শোনান, আর যুহরী এসব খেলাকে বলেন বাতিলের অংশ। কুরতুবীর নিজের রায় সংকীর্ণ পাঠটাই, কারণ এর আগে ১০:৩১ আয়াতে কথা চলছিল রিযক আর রব হওয়া নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned, Not Turning",
          "bn": "নিজে ঘুরছে না, ঘোরানো হচ্ছে"
        },
        "p": [
          {
            "en": "Now the two words at the end. At-Tabari expands them into a question with a sting: to which direction away from guidance and the truth are you turned, and which road other than those two are you walking, while you admit that what you are turned from is the truth? Al-Baghawi gives it briefly, where are you turned away from His worship while you confess Him. Ibn Kathir adds what makes it worse, that you know He is the Lord who created everything.",
            "bn": "এবার শেষের দুটি শব্দ। তাবারী এগুলো খুলে এমন এক প্রশ্ন বানান, যার ভেতরে কাঁটা আছে: হিদায়াত আর হক থেকে সরে কোন দিকে তোমাদের ঘোরানো হচ্ছে, এ দুটো ছেড়ে কোন পথে তোমরা হাঁটছ, অথচ নিজেরাই মানছ যে যা থেকে তোমাদের ঘোরানো হচ্ছে, সেটাই হক? বাগভী কথাটা ছোট করে বলেন: তাঁর ইবাদত থেকে সরিয়ে কোথায় তোমাদের নেওয়া হচ্ছে, অথচ তাঁকে তো তোমরা স্বীকার করছ। ইবনু কাসীর এমন কথা যোগ করেন, যা দোষটাকে আরো ভারী করে: তোমরা তো জানো, তিনিই সেই রব যিনি সব কিছু সৃষ্টি করেছেন।"
          },
          {
            "en": "Al-Qurtubi's closing line makes the hearer the agent of the turning: how do you turn your minds away, to the worship of something that does not provide, does not give life and does not cause death. Al-Jalalayn reads the turning as away from faith itself, and adds the aggravation, after the proofs had been established. Tanwir al-Miqbas goes somewhere else again, glossing the clause as, from where do you invent lies about Allah.",
            "bn": "কুরতুবী শেষ লাইনে ঘোরানোর কাজটা শ্রোতার হাতেই দেন: তোমরা নিজেদের বুদ্ধি কোন দিকে ঘুরিয়ে নিচ্ছ, এমন কিছুর ইবাদতের দিকে যা রিযক দেয় না, জীবন দেয় না, মৃত্যুও দেয় না? জালালাইন ঘোরানোটাকে নেন খোদ ঈমান থেকে সরে যাওয়া অর্থে, আর দোষটাকে আরো ভারী করে যোগ করেন: দলিল কায়েম হয়ে যাওয়ার পরেও। তানবীরুল মিকবাস আবার অন্য দিকে যায়; বাক্যটির অর্থ করে, আল্লাহর নামে মিথ্যা তোমরা কোথা থেকে বানাচ্ছ?"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, presses the passive voice instead. The questions are put to ordinary people, he says, so they are not asked whither are you turning away but whither are you being turned away, and the passive shows somebody must have been turning them. The Qur'an keeps back the names of the misguiders wherever it asks this, he adds, so that their followers weigh the matter coolly instead of rallying to a criticised leader. The earlier reading has the hearer turning his own mind; Maududi has him moved by hands he has not named.",
            "bn": "মওদূদী তাফহীমুল কুরআনে বরং কর্মবাচ্যের উপরেই জোর দেন। তাঁর কথা, প্রশ্নগুলো করা হচ্ছে সাধারণ মানুষকে। তাই বলা হয়নি, তোমরা কোথায় ঘুরে যাচ্ছ; বলা হয়েছে, তোমাদের কোথায় ঘুরিয়ে নেওয়া হচ্ছে। আর এই কর্মবাচ্যই দেখায়, নিশ্চয়ই কেউ তাদের ঘুরিয়ে নিচ্ছিল। তিনি আরো বলেন, কুরআন যেখানেই এই প্রশ্ন করে, সেখানেই পথভ্রষ্টকারীদের নাম চেপে রাখে, যাতে তাদের অনুসারীরা মাথা ঠান্ডা রেখে ভাবতে পারে, সমালোচিত নেতার পক্ষে দল বেঁধে না দাঁড়ায়। আগের পাঠে শ্রোতা নিজেই নিজের মন ঘুরিয়ে নিচ্ছে; মওদূদীর পাঠে তাকে সরাচ্ছে এমন সব হাত, যাদের নাম বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "You Are the Truth",
          "bn": "আপনিই হক্ক"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only commentary consulted here that brings a narration to this word. He says it is established from A'ishah (RA) that the Prophet ﷺ, rising to pray in the depth of the night, would say Allahumma laka al-hamd, a du'a containing, You are al-Haqq and Your promise is the truth. That wording stands in Sahih al-Bukhari 1120, from Ibn Abbas (RA), so the attribution is left as al-Qurtubi's. The other narrations on his page belong to his digression about play, and nothing here is built on them.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে কেবল কুরতুবীই এই শব্দের সঙ্গে হাদিস আনেন। তিনি বলেন, আয়িশা (রাঃ)-এর সূত্রে প্রমাণিত আছে, নবী ﷺ গভীর রাতে নামাজে দাঁড়িয়ে বলতেন, আল্লাহুম্মা লাকাল হামদ; সেই দুআর ভেতরে আছে, আপনিই হক্ক আর আপনার ওয়াদা হক্ক। এই শব্দগুলো সহীহ বুখারীর ১১২০ নম্বরে আছে, তবে সেখানে বর্ণনাকারী ইবনু আব্বাস (রাঃ)। তাই আয়িশা (রাঃ)-এর নামে জোড়াটা কুরতুবীর কথা হিসেবেই রেখে দেওয়া হল। তাঁর পাতার বাকি হাদিসগুলো খেলা নিয়ে তাঁর প্রসঙ্গান্তরের অংশ; এখানে সেগুলোর উপর কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "Part of it, from Bukhari 1120: O Allah, all the praises are for You, You are the Holder of the Heavens and the Earth and whatever is in them; and the praise runs on until, You are the Truth and Your Promise is the truth, and to meet You is true, Your Word is the truth, and Paradise is true and Hell is true and all the Prophets are true, and Muhammad ﷺ is true, and the Day of Resurrection is true. The du'a begins where the verse begins.",
            "bn": "বুখারীর ১১২০ নম্বর থেকে তার কিছু অংশ, হে আল্লাহ, সমস্ত প্রশংসা আপনারই, আসমান ও যমীন আর তাতে যা আছে সব ধরে রেখেছেন আপনিই; প্রশংসা চলতে থাকে, তারপর আসে, আপনিই হক্ক আর আপনার ওয়াদা হক্ক, আপনার সাক্ষাৎ হক্ক, আপনার কথা হক্ক, জান্নাত হক্ক আর জাহান্নাম হক্ক, নবীগণ হক্ক, মুহাম্মাদ ﷺ হক্ক, আর কিয়ামতের দিন হক্ক। দুআটি সেখান থেকেই শুরু করে যেখান থেকে আয়াত শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Else It Is Asked",
          "bn": "আর কোথায় এই প্রশ্ন"
        },
        "p": [
          {
            "en": "Other places keep al-haqq where this verse puts it. In 6:62 the servants are returned to Allah, their true Lord, and the judgement is His. 10:30, two verses before ours, uses the same phrase for the return, to Allah their master, the Truth, while what they used to invent is lost to them. The word does the same work at the end of the road.",
            "bn": "আরো কিছু জায়গায় আল-হক্ক শব্দটা ঠিক এই আয়াতের জায়গাতেই বসে আছে। ৬:৬২ আয়াতে বান্দাদের ফিরিয়ে আনা হয় আল্লাহর কাছে, তাদের প্রকৃত রবের কাছে, আর ফয়সালা তাঁরই। আমাদের আয়াতের দুই আয়াত আগে, ১০:৩০ আয়াতে, একই শব্দবন্ধ ফেরার কথায় আসে, তাদের প্রকৃত অভিভাবক আল্লাহর কাছে, আর তাদের বানানো সব মিথ্যা তাদের থেকে হারিয়ে যায়। পথের শেষেও শব্দটি একই কাজ করে।"
          },
          {
            "en": "Al-Qurtubi pairs it with falsehood too, quoting that Allah is the True Reality and what they call upon other than Him is falsehood; that wording is 22:62, and all but one word of it stands again at 31:30. The closing question has relatives as well: 23:89 ends a like exchange with fa-anna tusharun, rendered here as, then how are you deluded, and 29:61 and 43:87 both close with fa-anna yu'fakun.",
            "bn": "কুরতুবী শব্দটাকে বাতিলের সঙ্গেও জোড়া বেঁধে দেখান, তিনি সেই বাক্য টানেন, আল্লাহই হক আর তাঁকে বাদ দিয়ে তারা যাকে ডাকে তা বাতিল; তিনি যে শব্দগুলো আনেন সেগুলো ২২:৬২ আয়াতের, আর একটি শব্দের ফারাক রেখে প্রায় একই বাক্য আছে ৩১:৩০ আয়াতেও। শেষের প্রশ্নটিরও আত্মীয় আছে। ২৩:৮৯ আয়াতে এ ধরনের কথাবার্তাই শেষ হয় ফাআন্না তুসহারূন দিয়ে, যার অনুবাদ এখানে, তাহলে কেমন করে তোমরা যাদুগ্রস্ত হয়ে পড়ছ; আর ২৯:৬১ আর ৪৩:৮৭ দুটোই শেষ হয় ফাআন্না ইউফাকূন দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Inside the Admission",
          "bn": "স্বীকারোক্তির ভেতরে থাকা"
        },
        "p": [
          {
            "en": "The verse speaks about the people it speaks about, those who granted everything in 10:31 and worshipped beside Him anyway. It passes sentence on nobody alive and hands nobody a verdict to carry out. Its work is inward, and Ibn Kathir's framing is what makes it reach: the admission itself was the evidence against them. Whoever concedes that his provision and his senses are from Allah stands where the question is asked.",
            "bn": "আয়াত যাদের কথা বলছে, তাদেরই কথা বলছে: যারা ১০:৩১ আয়াতে সব মেনে নিয়েও তাঁর পাশে অন্যের ইবাদত করত। বেঁচে থাকা কারো ব্যাপারে আয়াত কোনো রায় দেয় না, কারো হাতে কোনো ফয়সালাও তুলে দেয় না। এর কাজ ভেতরের দিকে। আর ইবনু কাসীর যেভাবে কথাটা ধরেছেন, সেটাই আয়াতটাকে আমাদের পর্যন্ত টেনে আনে: স্বীকারোক্তিটাই ছিল তাদের বিরুদ্ধে দলিল। রিযক আর নিজের কান-চোখ আল্লাহর দেওয়া, এটা যিনি মানেন, প্রশ্নটা তাঁর সামনেই রাখা হচ্ছে।"
          },
          {
            "en": "So the test is small and can be run today. Find a place where a settled conviction and a standing habit do not match, and refuse the comfort of calling that gap a middle position, because the verse says there is none. Then, reading the passive Maududi's way, name the agents: whose opinion settled a matter you never checked, whose approval decided what you bought. A turn you can name is a turn you can refuse.",
            "bn": "তাই পরীক্ষাটা ছোট, আজই করে দেখা যায়। এমন একটা জায়গা খুঁজুন, যেখানে আপনার পাকা বিশ্বাস আর রোজকার অভ্যাস মেলে না। সেই ফাঁকটাকে মাঝামাঝি অবস্থান বলে নিজেকে সান্ত্বনা দেবেন না, কারণ আয়াত বলছে মাঝামাঝি বলে কিছু নেই। তারপর মওদূদীর মতো কর্মবাচ্যটা খেয়াল করুন, আর যারা ঘোরাচ্ছে তাদের নাম বলুন: কার মতামতে আপনি যাচাই না করেই একটা বিষয় মেনে নিয়েছেন, কার পছন্দ দেখে ঠিক করেছেন কী কিনবেন। যে টানের নাম আপনি বলতে পারেন, তাকে না-ও বলতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer, Then Four Questions",
          "bn": "দুআ, তারপর চার প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse addresses people, not Allah, so it is not itself a supplication; but the confession inside it can be prayed. What follows is composed here from the verse's own vocabulary and is not a narrated du'a: You are Allah, my Lord, the Truth; after Your truth there is nothing but going astray; keep me from being turned away from what I have already admitted, and let nothing turn me that I cannot name.",
            "bn": "আয়াত মানুষকে সম্বোধন করছে, আল্লাহকে নয়, তাই এটি নিজে কোনো দুআ নয়; তবে এর ভেতরের স্বীকারোক্তিটা দুআ হিসেবে বলা যায়। নিচের কথাগুলো আয়াতের শব্দ থেকেই এখানে সাজানো; এগুলো বর্ণিত কোনো দুআ নয়। আপনিই আল্লাহ, আমার রব, আপনিই হক্ক; আপনার হকের পরে গুমরাহি ছাড়া কিছু নেই। যা আমি আগেই মেনে নিয়েছি, তা থেকে আমাকে ঘুরে যেতে দেবেন না; আর যার নাম আমি জানি না, এমন কিছু যেন আমাকে ঘোরাতে না পারে।"
          },
          {
            "en": "Four to carry. The answer is already in my mouth, so where in the week does my life stop agreeing with it? What actually turns me, and could I name it out loud if somebody asked? Since there is no third place between truth and error, which habit have I parked in a middle that does not exist? And if He owns my hearing and my sight, what did I spend them on since yesterday?",
            "bn": "সঙ্গে নেওয়ার জন্য চারটি প্রশ্ন। জবাবটা তো আমার মুখেই আছে, তাহলে সপ্তাহের কোন জায়গায় আমার জীবন সেই জবাবের সঙ্গে আর মেলে না? আমাকে আসলে কে ঘোরায়, আর কেউ জিজ্ঞেস করলে তার নাম কি আমি মুখে বলতে পারব? হক আর গুমরাহির মাঝখানে যখন তৃতীয় কোনো জায়গা নেই, তখন কোন অভ্যাসটা আমি এমন মাঝখানে রেখে দিয়েছি যার অস্তিত্বই নেই? আর শোনা আর দেখার মালিক যখন তিনিই, গতকাল থেকে এ দুটো আমি কোন কাজে খরচ করলাম?"
          }
        ]
      }
    ]
  },
  "10:35": {
    "sections": [
      {
        "h": {
          "en": "Asked a Third Time",
          "bn": "তৃতীয়বার একই ধাঁচের প্রশ্ন"
        },
        "p": [
          {
            "en": "The passage presses one argument through a run of questions. 10:31 asked who provides, who owns hearing and sight, who brings the living out of the dead, and the idolaters' own answer was: Allah. 10:34 asked whether any of their partners begins creation and then repeats it. This verse asks for the third thing a god would have to do, which is to guide. Without its pause marks it is twenty-nine words, in four steps: a question, its answer, a comparison and a rebuke.",
            "bn": "এই অংশ একের পর এক প্রশ্ন দিয়ে একটি যুক্তিকে এগিয়ে নিচ্ছে। ১০:৩১ জিজ্ঞেস করেছে, কে রিযিক দেন, শ্রবণ আর দৃষ্টির মালিক কে, মৃত থেকে জীবিতকে কে বের করেন। মুশরিকদের নিজেদের উত্তর ছিল: আল্লাহ। ১০:৩৪ জানতে চেয়েছে, তাদের শরীকদের কেউ কি সৃষ্টির সূচনা করে আবার তার পুনরাবৃত্তি ঘটায়? এই আয়াত চায় তৃতীয় জিনিসটি, যা কোনো উপাস্যকে অবশ্যই পারতে হতো: পথ দেখানো। বিরতিচিহ্ন বাদ দিলে আয়াতে উনত্রিশটি শব্দ, আর তা এগোয় চারটি ধাপে: প্রশ্ন, তার উত্তর, একটি তুলনা, তারপর ভর্ৎসনা।"
          },
          {
            "en": "At-Tabari reads the opening as a challenge the idolaters could not take up. Which of your partners, the gods and idols you call on besides Allah, directs one who has strayed to the right course, and sets one who has swerved onto the plain straight road? They could not claim it for them, he says: what they saw would give them the lie, and testing the idols before their eyes would show their helplessness. Al-Qurtubi and al-Baghawi add the same aside: when they say no, and they must, say: Allah guides to the truth.",
            "bn": "তাবারীর চোখে আয়াতের শুরুটা এমন এক চ্যালেঞ্জ, যা মুশরিকরা গ্রহণ করতে পারেনি। আল্লাহকে ছেড়ে যেসব দেবতা আর মূর্তিকে তোমরা ডাকো, তাদের কেউ কি পথহারাকে সঠিক পথে আনতে পারে, হিদায়াত থেকে সরে যাওয়া মানুষকে সোজা সরল রাস্তায় তুলে দিতে পারে? তাবারী বলেন, এ দাবি তারা মূর্তিদের পক্ষে করতে পারত না। করলে চোখের দেখাই তাদের মিথ্যুক প্রমাণ করত, আর সামনাসামনি যাচাই করলেই মূর্তিদের অক্ষমতা ধরা পড়ত। কুরতুবী ও বাগাভী একই কথা জুড়ে দেন: তারা যখন বলবে না, আর না বলা ছাড়া উপায়ও নেই, তখন বলো, আল্লাহই সত্যের পথ দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "Ila and Li, One Road",
          "bn": "ইলা আর লি, একই রাস্তা"
        },
        "p": [
          {
            "en": "Of the partners the verse asks who yahdi ila al-haqq, guides to the truth; of Allah it answers yahdi li-l-haqq, with a different particle. The commentators consulted here make nothing of the change. Al-Qurtubi notes that the Arabs say hadahu li-t-tariq and hadahu ila t-tariq with one meaning, he guided him to the road, and al-Baghawi glosses li-l-haqq simply as ila al-haqq. What the guiding itself consists of is spelled out most fully by as-Sa'di.",
            "bn": "শরীকদের বেলায় আয়াত জিজ্ঞেস করে, কে ইয়াহদী ইলাল হাক্ক, অর্থাৎ সত্যের দিকে পথ দেখায়? আর আল্লাহর বেলায় উত্তর দেয় ইয়াহদী লিল হাক্ক, অন্য একটি ছোট শব্দ দিয়ে। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁরা এই বদলকে আলাদা গুরুত্ব দেননি। কুরতুবী বলেন, আরবরা হাদাহু লিত তারীক আর হাদাহু ইলাত তারীক একই অর্থে বলে: সে তাকে রাস্তা দেখাল। বাগাভীও লিল হাক্কের ব্যাখ্যা করেন সোজা ইলাল হাক্ক বলে। পথ দেখানো বলতে আসলে কী বোঝায়, তা সবচেয়ে পূর্ণভাবে খুলে বলেন সা'দী।"
          },
          {
            "en": "As-Sa'di reads the question as asking whether any partner guides to the truth by making it clear and pointing the way, or by inspiring a heart and granting it success. Allah alone, he says, guides to it with proofs and demonstrations, with inspiration and enabling, and with help to walk the most upright road. Ibn Kathir puts it from the other side: you know your partners cannot guide one who has strayed. It is Allah, besides whom there is no god, who guides the bewildered and the lost and turns hearts from error to right conduct.",
            "bn": "সা'দীর ব্যাখ্যায় প্রশ্নটা এই: শরীকদের কেউ কি সত্যকে স্পষ্ট করে বুঝিয়ে আর রাস্তা দেখিয়ে পথ দেখাতে পারে? কিংবা অন্তরে ইলহাম দিয়ে আর তাওফীক দিয়ে? তিনি বলেন, একমাত্র আল্লাহই সত্যের পথ দেখান দলিল ও প্রমাণ দিয়ে, ইলহাম ও তাওফীক দিয়ে, আর সবচেয়ে সোজা রাস্তায় চলার সাহায্য দিয়ে। ইবন কাসীর একই কথা বলেন উল্টো দিক থেকে। তোমরা তো জানো, পথহারাকে পথ দেখানোর ক্ষমতা তোমাদের শরীকদের নেই। দিশেহারা আর পথভ্রষ্টকে পথ দেখান আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই। তিনিই অন্তরগুলোকে ভ্রান্তি থেকে সঠিক পথের দিকে ফিরিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Ways With One Verb",
          "bn": "এক ক্রিয়া, ছয় রকম পাঠ"
        },
        "p": [
          {
            "en": "The verb in the comparison, la yahiddi, is recited in several ways, and at-Tabari reports four. The general readers of Madinah read it with a silent ha and a doubled dal, so that two silent letters meet; they took the base to be yahtadi, to be guided, with the ta merged into the dal. Some readers of Makkah, ash-Sham and Basrah read yahaddi, moving the ta's vowel onto the ha. Some readers of Kufah read yahiddi, giving the ha a kasrah. And the general Kufans read yahdi, light, saying that the Arabs use hadaytu for ihtadaytu.",
            "bn": "তুলনার অংশে যে ক্রিয়া, লা ইয়াহিদ্দী, তা কয়েক রকমে পড়া হয়। তাবারী চারটি পাঠের কথা বলেন। মদীনার সাধারণ কারীরা পড়েছেন হা সাকিন রেখে আর দালে তাশদীদ দিয়ে, ফলে দুটি সাকিন হরফ পাশাপাশি এসে পড়ে। তাঁদের ধারণা, মূল শব্দ ইয়াহতাদী, অর্থাৎ পথ পায়, আর তা হরফটি দালের সঙ্গে মিশে গেছে। মক্কা, শাম ও বসরার কিছু কারী পড়েছেন ইয়াহাদ্দী, তা-এর হরকত হা-এর উপর সরিয়ে দিয়ে। কূফার কিছু কারী পড়েছেন ইয়াহিদ্দী, হা-তে যের দিয়ে। আর কূফার সাধারণ কারীরা পড়েছেন হালকা করে, ইয়াহদী। তাঁদের যুক্তি, আরবরা ইহতাদাইতু অর্থে হাদাইতু বলে।"
          },
          {
            "en": "At-Tabari himself prefers yahaddi as the most eloquent usage, whose soundness no one learned in Arabic disputes. Al-Qurtubi counts six readings and names the readers: the people of Madinah except Warsh with the silent ha; Abu 'Amr, and Qalun in one transmission, between a vowel and silence; Ibn 'Amir, Ibn Kathir the reader, Warsh and Ibn Muhaysin with yahaddi; Hafs, Ya'qub and al-A'mash from Abu Bakr with yahiddi; Abu Bakr from 'Asim with yihiddi; and Hamza, al-Kisa'i, Khalaf, Yahya ibn Waththab and al-A'mash with yahdi.",
            "bn": "তাবারী নিজে ইয়াহাদ্দী পাঠকে অগ্রাধিকার দেন সবচেয়ে প্রাঞ্জল রূপ হিসেবে, যার বিশুদ্ধতা আরবি ভাষায় জ্ঞানী কেউ অস্বীকার করেন না। কুরতুবী গোনেন ছয়টি পাঠ, কারীদের নামসহ। ওয়ারশ ছাড়া মদীনাবাসীরা পড়েছেন হা সাকিন রেখে। আবূ আমর, আর একটি বর্ণনায় কালূন, পড়েছেন হরকত আর সাকিনের মাঝামাঝি। ইবন আমির, কারী ইবন কাসীর, ওয়ারশ ও ইবন মুহাইসিন পড়েছেন ইয়াহাদ্দী। হাফস, ইয়াকূব এবং আবূ বকর থেকে আমাশ পড়েছেন ইয়াহিদ্দী। আসিম থেকে আবূ বকর পড়েছেন ইয়িহিদ্দী। আর হামযা, কিসাঈ, খালাফ, ইয়াহইয়া ইবন ওয়াসসাব ও আমাশ পড়েছেন ইয়াহদী।"
          },
          {
            "en": "Al-Baghawi's list differs at one point: he puts Abu Ja'far and Qalun with the silent ha, and Abu 'Amr with a half-voiced ha. He agrees that Hafs reads an open ya with a kasrah on the ha, and the text printed with this verse, yahiddi, is that form. Then he states what holds all the readings together: in every one of them the meaning is yahtadi, is guided. Al-Qurtubi adds an-Nahhas's remark that no one can actually pronounce two silent letters together.",
            "bn": "বাগাভীর তালিকা একটি জায়গায় আলাদা। তিনি আবূ জাফর ও কালূনকে রাখেন হা সাকিনের পাঠে, আর আবূ আমরকে হা-এর আধা উচ্চারণের পাঠে। হাফসের বেলায় তিনিও একমত: ইয়া-তে যবর, হা-তে যের। এ আয়াতের সঙ্গে ছাপা পাঠ, ইয়াহিদ্দী, সেই রূপই। তারপর বাগাভী সব পাঠকে এক সুতোয় বাঁধেন: প্রতিটির অর্থই ইয়াহতাদী, পথ পায়। কুরতুবী নাহহাসের মন্তব্যও আনেন যে, দুটি সাকিন হরফ একসঙ্গে উচ্চারণ করা কারও পক্ষে আসলে সম্ভব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Moved Only When Carried",
          "bn": "বয়ে নিলে তবেই নড়ে"
        },
        "p": [
          {
            "en": "Who is the one who does not guide unless he is guided? Mujahid, in two reports that at-Tabari carries, answers: the idols, and in the other, the idol. At-Tabari also records that some of the people of interpretation took the phrase to mean one who cannot move from his place unless he is moved. Al-Qurtubi says the same of the idols: they guide no one, they do not walk unless they are carried, and they do not shift from their place unless they are shifted.",
            "bn": "যে নিজে পথ পায় না যতক্ষণ না তাকে পথ দেখানো হয়, সে কে? তাবারী মুজাহিদের দুটি বর্ণনা আনেন। একটিতে উত্তর: মূর্তিগুলো। অন্যটিতে: মূর্তি। তাবারী আরও জানান, তাফসীরকারদের কেউ কেউ বাক্যটির অর্থ করেছেন এভাবে: যে নিজের জায়গা থেকে নড়তে পারে না, যতক্ষণ না তাকে সরানো হয়। কুরতুবীও মূর্তি সম্পর্কে একই কথা বলেন। তারা কাউকে পথ দেখায় না, বহন না করলে হাঁটে না, সরিয়ে না দিলে নিজের জায়গা থেকে সরে না।"
          },
          {
            "en": "Al-Baghawi raises the obvious difficulty. How can the verse say unless he is guided, when an idol cannot be imagined either finding guidance or being given it? He offers two answers. In the first, guidance for an idol means moving: it does not pass from place to place unless it is carried and moved, and that exposes its helplessness. In the second, the wording is figurative: because the idolaters made idols gods and gave them the rank of beings that hear and understand, the Qur'an describes them in the terms used for those who know and reason.",
            "bn": "বাগাভী স্বাভাবিক প্রশ্নটা তোলেন। মূর্তির পক্ষে নিজে পথ পাওয়া বা কারও কাছ থেকে পথ পাওয়া, কোনোটাই তো কল্পনা করা যায় না। তাহলে আয়াত কীভাবে বলে, যতক্ষণ না তাকে পথ দেখানো হয়? তিনি দুটি জবাব দেন। প্রথম জবাবে, মূর্তির বেলায় হিদায়াত মানে স্থানান্তর। বহন করে না সরালে সে কোথাও যায় না, আর এতেই তার অক্ষমতা প্রকাশ পায়। দ্বিতীয় জবাবে, কথাটা রূপক। মুশরিকরা মূর্তিকে ইলাহ বানিয়ে শোনে-বোঝে এমন সত্তার আসনে বসিয়েছিল। তাই কুরআন তাদের বর্ণনা দিয়েছে জ্ঞান ও বুদ্ধিসম্পন্নদের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs Who Need a Guide",
          "bn": "যে সর্দারের নিজেরই দিশা লাগে"
        },
        "p": [
          {
            "en": "Al-Qurtubi then records a second view, introduced with it is said: that the ones meant are the chiefs, ar-ru'asa', and the misleaders, who do not direct even themselves to guidance unless they are directed. On this reading the comparison is no longer only between Allah and a statue. It sets Allah beside the men whose word the worshippers obeyed. Al-Qurtubi gives the idols first and this view second, without arguing between them, and both are kept here as he leaves them.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি মত উল্লেখ করেন। এখানে উদ্দেশ্য সর্দাররা, আর-রুআসা, আর সেই পথভ্রষ্টকারীরা, যারা নিজেরাই হিদায়াতের দিকে যেতে পারে না, যতক্ষণ না কেউ তাদের পথ দেখায়। এই পাঠে তুলনাটা আর শুধু আল্লাহ আর একটা মূর্তির মধ্যে থাকে না। এক পাশে আল্লাহ, অন্য পাশে সেই মানুষগুলো, যাদের কথা উপাসকেরা মেনে চলত। কুরতুবী আগে মূর্তির কথা বলেন, পরে এই মত, আর দুটোর মধ্যে কোনো মীমাংসা টানেন না। তাই দুটোকেই রাখা হলো যেভাবে তিনি রেখেছেন।"
          },
          {
            "en": "Two commentaries keep a wording that fits either reading. Al-Muyassar asks which is more worthy to be followed: the One who alone guides to the truth, or one who is not guided because of his lack of knowledge and his straying; these are your partners, who neither guide nor are guided unless they are guided. As-Sa'di uses nearly the same words. The Bengali Ahsanul Bayaan pictures a man blind and deaf, who cannot walk the road until someone sets him on it or leads him by the hand.",
            "bn": "দুটি তাফসীর এমন ভাষা ব্যবহার করে, যা দুই ব্যাখ্যাতেই খাটে। মুয়াসসার জিজ্ঞেস করে, অনুসরণের বেশি হকদার কে? যিনি একাই সত্যের পথ দেখান তিনি, নাকি সে, যে নিজের অজ্ঞতা আর পথভ্রষ্টতার কারণে পথ পায় না? এরাই তোমাদের শরীক, যারা পথ দেখায় না, পথ পায়ও না, যতক্ষণ না তাদের পথ দেখানো হয়। সা'দীও প্রায় একই শব্দ ব্যবহার করেন। বাংলা তাফসীর আহসানুল বায়ান ছবিটা আঁকে এভাবে: এক অন্ধ ও বধির মানুষ, যে রাস্তায় চলতেও পারে না, যতক্ষণ না অন্য কেউ তাকে পথে রেখে আসে বা হাত ধরে নিয়ে যায়।"
          },
          {
            "en": "A point of grammar in al-Qurtubi bears on the same question. For the light reading yahdi, al-Kisa'i and al-Farra' said it means yahtadi, is guided. Abu l-'Abbas answered that this usage is not known, and read it as one who does not guide anyone else, the sentence complete there. Unless he is guided then begins afresh, an exception cut off from what precedes: but he himself needs to be guided. It is like saying of someone, he makes no one hear unless he is made to hear.",
            "bn": "কুরতুবীর একটি ব্যাকরণগত আলোচনাও এই প্রশ্নের সঙ্গে যুক্ত। হালকা পাঠ ইয়াহদীর বেলায় কিসাঈ ও ফাররা বলেছেন, এর অর্থ ইয়াহতাদী, পথ পায়। আবুল আব্বাস জবাবে বলেন, এমন প্রয়োগ পরিচিত নয়। তাঁর মতে অর্থ হলো: যে অন্য কাউকে পথ দেখায় না, আর বাক্য সেখানেই শেষ। এরপর 'যতক্ষণ না তাকে পথ দেখানো হয়' নতুন করে শুরু হয়, আগের অংশ থেকে বিচ্ছিন্ন এক ব্যতিক্রম হিসেবে: বরং তার নিজেরই পথ দেখানোর দরকার। যেমন কারও সম্পর্কে বলা হয়, সে কাউকে শোনায় না যতক্ষণ না তাকে শোনানো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sight Given After Blindness",
          "bn": "অন্ধত্বের পরে দৃষ্টি"
        },
        "p": [
          {
            "en": "Ibn Kathir turns the comparison into a choice set before the servant. Shall he follow the One who guides to the truth and gives sight after blindness, or the one who guides to nothing unless he is guided, because he is blind and dumb? He then brings Ibrahim (AS), speaking to his father in 19:42: why do you worship that which does not hear and does not see and avails you nothing? And to his people, in 37:95 and 37:96: do you worship what you carve, when Allah created you and what you make?",
            "bn": "ইবন কাসীর তুলনাটাকে বান্দার সামনে একটি বাছাই হিসেবে রাখেন। সে কি তাঁর অনুসরণ করবে, যিনি সত্যের পথ দেখান আর অন্ধত্বের পর দৃষ্টি দেন? নাকি তার, যে অন্ধ ও বোবা বলে কাউকে কোনো দিকে পথ দেখায় না, যতক্ষণ না তাকেই পথ দেখানো হয়? এরপর তিনি ইবরাহীম (আঃ)-এর কথা আনেন। ১৯:৪২ আয়াতে পিতাকে তিনি বলেন: যে শোনে না, দেখে না, আর আপনার কোনো কাজেই আসে না, তার ইবাদাত কেন করেন? আর ৩৭:৯৫ ও ৩৭:৯৬ আয়াতে নিজের কওমকে বলেন: তোমরা কি নিজেদের খোদাই করা জিনিসের ইবাদাত করো, অথচ আল্লাহই তোমাদের আর তোমাদের বানানো জিনিসকে সৃষ্টি করেছেন?"
          }
        ]
      },
      {
        "h": {
          "en": "What Has Come Over You",
          "bn": "তোমাদের হলোটা কী"
        },
        "p": [
          {
            "en": "Fa-ma lakum kayfa tahkumun: then what is wrong with you, how do you judge? Ibn Kathir hears a question about the mind: what has carried off your reason, that you made Allah and His creation equal and worshipped both? Why did you not single out the Lord, the Owner, the Judge, the One who guides out of error, with worship alone, and turn to Him sincerely? At-Tabari expands it the same way, with a detail of his own: follow the One who guides you through the darknesses of land and sea.",
            "bn": "ফা মা লাকুম কাইফা তাহকুমূন: তোমাদের হয়েছে কী, কীভাবে তোমরা সিদ্ধান্ত নিচ্ছ? ইবন কাসীর এখানে শোনেন বুদ্ধির ব্যাপারে এক প্রশ্ন। কী এমন হলো যে তোমাদের বিবেক উধাও হয়ে গেল, আল্লাহ আর তাঁর সৃষ্টিকে সমান বানালে, দুটোরই ইবাদাত করলে? কেন তোমরা রবকে, যিনি মালিক, যিনি বিচারক, যিনি পথভ্রষ্টতা থেকে পথ দেখান, একাই ইবাদাতের জন্য নির্দিষ্ট করলে না, খাঁটি মনে তাঁর দিকেই ফিরলে না? তাবারীও একইভাবে কথাটা খুলে বলেন, নিজের একটি সংযোজনসহ: অনুসরণ করো তাঁর, যিনি স্থল ও সমুদ্রের অন্ধকারে তোমাদের পথ দেখান।"
          },
          {
            "en": "Al-Qurtubi reports Abu Ishaq dividing the phrase in two. Fa-ma lakum is a complete sentence: what is there for you in worshipping idols? Then kayfa tahkumun: how do you rule by this plain falsehood, worshipping gods that avail themselves nothing unless something is done to them, and leaving the worship of Allah, who does what He wills? Al-Baghawi keeps it short: how do you decide, when you have claimed that Allah has a partner? As-Sa'di asks what made them judge it sound to worship anyone alongside Allah, after the proof had appeared.",
            "bn": "কুরতুবী জানান, আবূ ইসহাক বাক্যটিকে দুই ভাগে ভাগ করেছেন। ফা মা লাকুম নিজেই পূর্ণ বাক্য: মূর্তিপূজায় তোমাদের কী আছে? তারপর কাইফা তাহকুমূন: তোমরা কীভাবে এমন খোলাখুলি বাতিল রায় দাও? এমন উপাস্যের ইবাদাত করো, যারা নিজেদেরও কোনো উপকার করতে পারে না, যতক্ষণ না কেউ তাদের নিয়ে কিছু করে। আর ছেড়ে দাও আল্লাহর ইবাদাত, যিনি যা চান তা-ই করেন। বাগাভী সংক্ষেপে বলেন: আল্লাহর শরীক আছে দাবি করে তোমরা কীভাবে ফয়সালা করো? সা'দী জিজ্ঞেস করেন, প্রমাণ স্পষ্ট হওয়ার পরও কিসে তোমাদের এই রায় দেওয়াল যে, আল্লাহর সঙ্গে অন্য কারও ইবাদাত ঠিক?"
          },
          {
            "en": "As-Sa'di then draws the conclusion of the passage. Their gods have no qualities and no deeds that would call for their worship beside Allah; they carry instead the deficiencies that cancel any claim to godhood. So why were they set up beside Him? The next verse, 10:36, gives the reason the idolaters never stated. In Ibn Kathir's English abridgment: they did not hold their religion on evidence and proof, but followed conjecture, and conjecture is no substitute for the truth.",
            "bn": "এরপর সা'দী গোটা অংশের উপসংহার টানেন। তাদের উপাস্যদের মধ্যে এমন কোনো গুণ নেই, এমন কোনো কাজও নেই, যার কারণে আল্লাহর সঙ্গে তাদের ইবাদাত করা যায়। উল্টো তাদের গায়ে লেগে আছে সেই সব ত্রুটি, যা তাদের ইলাহ হওয়ার দাবিকেই বাতিল করে দেয়। তাহলে কিসের ভিত্তিতে তাদের আল্লাহর পাশে বসানো হলো? পরের আয়াত, ১০:৩৬, সেই কারণটা জানায়, যা মুশরিকরা নিজেরা কখনো মুখে বলেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এমন: তারা দলিল ও প্রমাণের উপর নিজেদের ধর্ম ধরে রাখেনি, চলেছে অনুমানের পেছনে। আর অনুমান কোনোভাবেই সত্যের বিকল্প নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear Named for the Ummah",
          "bn": "উম্মাহর জন্য যে ভয়"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith to this verse. One general narration speaks to the second reading, and it is not tied to the verse. In Jami' at-Tirmidhi 2229, Thawban (RA) narrated that the Messenger of Allah ﷺ said: I only fear for my Ummah the misguiding imams. And he said that the Messenger of Allah ﷺ said: there will never cease to be a group from my Ummah manifest upon the truth; they will not be harmed by those who forsake them until Allah's decree comes. At-Tirmidhi grades it hasan sahih.",
            "bn": "এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেননি। দ্বিতীয় ব্যাখ্যার সঙ্গে মেলে এমন একটি সাধারণ হাদীস আছে, তবে তা এ আয়াতের সঙ্গে যুক্ত নয়। জামি তিরমিযীর ২২২৯ নম্বর হাদীসে সাওবান (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: আমি আমার উম্মাহর ব্যাপারে কেবল পথভ্রষ্টকারী ইমামদের ভয় করি। তিনি আরও বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: আমার উম্মাহর একটি দল সবসময় সত্যের উপর বিজয়ী থাকবে। যারা তাদের সঙ্গ ছেড়ে দেবে, তারা আল্লাহর ফয়সালা আসা পর্যন্ত তাদের কোনো ক্ষতি করতে পারবে না। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: people who set partners beside Allah and followed what could not guide, addressed through the Prophet ﷺ in his own time. It licenses nothing against any living person or community. The reading about chiefs gives no one a label to fasten on a teacher, scholar or ruler he dislikes, and the hadith names a danger, not a list of people. The verse asks each hearer whom he himself follows, not whom others follow.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, তা-ই বর্ণনা করে: সেই লোকদের কথা, যারা আল্লাহর সঙ্গে শরীক বানিয়েছিল আর এমন কিছুর অনুসরণ করেছিল, যা পথ দেখাতে পারে না। নবী ﷺ-এর মাধ্যমে তাঁর নিজের যুগে তাদেরকেই সম্বোধন করা হয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। সর্দারদের ব্যাখ্যা কাউকে এমন তকমা দেয় না, যা সে অপছন্দের কোনো শিক্ষক, আলিম বা শাসকের গায়ে লাগিয়ে দেবে। হাদীসটিও একটি বিপদ চেনায়, কোনো মানুষের তালিকা দেয় না। আয়াত প্রত্যেক শ্রোতাকে জিজ্ঞেস করে, সে নিজে কার অনুসরণ করছে। অন্যরা কার অনুসরণ করে, সে প্রশ্ন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Can They Guide Unguided",
          "bn": "দিশা না পেয়ে কি দিশা দেয়"
        },
        "p": [
          {
            "en": "The test the verse hands over can be carried anywhere. Most of what steers a life is not a statue but a voice: a parent's habit, a crowd's opinion, a speaker who sounds certain. The verse does not forbid learning from people. It asks where their direction comes from. Does this voice guide to the truth, or does it itself need guiding, and has the One who guides guided it? A teacher is worth following as far as he follows that guidance, and no further.",
            "bn": "আয়াতটি যে পরীক্ষা হাতে তুলে দেয়, তা যেকোনো জায়গায় নিয়ে যাওয়া যায়। জীবনকে যা চালায়, তার বেশির ভাগ কোনো মূর্তি নয়, কোনো না কোনো কণ্ঠ: বাবা-মায়ের অভ্যাস, ভিড়ের মত, কিংবা নিশ্চিত সুরে কথা বলা কোনো বক্তা। মানুষের কাছ থেকে শেখা আয়াত নিষেধ করে না। সে জানতে চায়, তাদের দিশা আসে কোথা থেকে। এই কণ্ঠ কি সত্যের পথ দেখায়, নাকি তার নিজেরই পথ দেখানোর দরকার? আর যিনি পথ দেখান, তাঁর কাছ থেকে কি সে পথ পেয়েছে? একজন শিক্ষক অনুসরণের যোগ্য ততটুকুই, যতটুকু তিনি সেই হিদায়াতের অনুসরণ করেন। এর বেশি নয়।"
          },
          {
            "en": "Then turn the question inward, because 10:36 says most of them followed only conjecture. Which of my convictions did I examine, and which did I simply inherit? When I last changed my mind on something that matters, was the truth shown to me, or did the people around me move? Whom do I go to first when I am lost, and can that person find the road without being led? And when did I last ask Allah, who alone guides to the truth, to guide me before I chose?",
            "bn": "এরপর প্রশ্নটা নিজের দিকে ফেরান, কারণ ১০:৩৬ বলে, তাদের অধিকাংশই কেবল অনুমানের অনুসরণ করত। আমার কোন বিশ্বাসগুলো আমি যাচাই করে নিয়েছি, আর কোনগুলো শুধু উত্তরাধিকার সূত্রে পেয়েছি? গুরুত্বপূর্ণ কোনো বিষয়ে শেষবার যখন মত বদলেছি, তা কি সত্য স্পষ্ট হয়েছিল বলে, নাকি আশপাশের লোকেরা সরে গিয়েছিল বলে? পথ হারালে প্রথমে কার কাছে যাই, আর সে কি কারও হাত ধরা ছাড়া নিজে পথ খুঁজে পায়? আর শেষ কবে বাছাই করার আগে আল্লাহর কাছে হিদায়াত চেয়েছি, যিনি একাই সত্যের পথ দেখান?"
          }
        ]
      }
    ]
  },
  "10:36": {
    "sections": [
      {
        "h": {
          "en": "When the Questions Stop",
          "bn": "প্রশ্ন যেখানে থামে"
        },
        "p": [
          {
            "en": "Surah Yunus has been asking questions for five verses. 10:31 asks who provides from the sky and the earth, who owns hearing and sight, who brings the living out of the dead and arranges every matter, and records that they will answer: Allah. 10:34 asks whether any of their partners begins creation and then repeats it, and 10:35 asks whether any of them guides to the truth. Each time the Prophet ﷺ is told to give the answer himself. Verse 36 asks nothing. It turns from the argument to the people being argued with, and says what they are actually standing on.",
            "bn": "পাঁচ আয়াত ধরে সূরা ইউনুস একের পর এক প্রশ্ন করে চলেছে। ১০:৩১ জিজ্ঞেস করে, আসমান ও যমীন থেকে কে রিযিক দেন, শোনা আর দেখার ক্ষমতা কার হাতে, কে মৃত থেকে জীবিতকে বের করেন আর সব বিষয় পরিচালনা করেন। সেখানেই বলা আছে, তারা জবাব দেবে: আল্লাহ। ১০:৩৪ জানতে চায়, তাদের শরীকদের কেউ কি সৃষ্টির সূচনা করে আবার তা ফিরিয়ে আনতে পারে। ১০:৩৫ জানতে চায়, তাদের কেউ কি সত্যের পথ দেখাতে পারে। প্রতিবার জবাবটা নবী ﷺ-কে নিজেই দিতে বলা হয়েছে। ৩৬ নম্বর আয়াত কোনো প্রশ্ন করে না। যুক্তি থেকে সরে এসে সে তাকায় সেই মানুষগুলোর দিকে, যাদের সঙ্গে যুক্তি চলছিল। আর বলে দেয়, আসলে তারা দাঁড়িয়ে আছে কিসের উপর।"
          },
          {
            "en": "The questions showed that the partners have no claim; this verse explains why the claim survives anyway. Al-Muyassar names the belief at issue: making the idols gods, and holding that they bring a worshipper near to Allah. That, it says, is followed out of nothing but takharrus and zann, guesswork and supposition. The articles on 10:32 and 10:35 take up the questions themselves. What follows here stays with the diagnosis: the seventeen Arabic words of 10:36 and what the commentators drew from them.",
            "bn": "প্রশ্নগুলো দেখিয়ে দিয়েছে, শরীকদের কোনো দাবিই টেকে না। এ আয়াত ব্যাখ্যা করে, তবুও দাবিটা কেন টিকে থাকে। কোন বিশ্বাসের কথা হচ্ছে, মুয়াসসার তা স্পষ্ট করে দেয়: মূর্তিগুলোকে ইলাহ বানানো, আর এই বিশ্বাস রাখা যে এরা আল্লাহর কাছাকাছি পৌঁছে দেয়। মুয়াসসারের ভাষায়, এর পেছনে তাখাররুস আর যান্ন ছাড়া কিছু নেই, মানে আন্দাজ আর অনুমান। প্রশ্নগুলোর আলোচনা আছে ১০:৩২ আর ১০:৩৫-এর প্রবন্ধে। এখানে আমরা থাকব আসল সমস্যাটুকু নিয়ে: ১০:৩৬-এর সতেরোটি আরবি শব্দ, আর মুফাসসিররা তা থেকে যা বের করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Zannan, Then Az-Zann",
          "bn": "যান্নান, তারপর আয-যান্ন"
        },
        "p": [
          {
            "en": "The verse runs in three clauses. Wa ma yattabi'u aktharuhum illa zannan: and most of them follow nothing but supposition. Inna az-zanna la yughni mina l-haqqi shay'an: supposition avails nothing against the truth. Inna Allaha 'alimun bima yaf'alun: Allah is Knowing of what they do. The first is built as a negation closed by illa, which shuts every other door: not supposition among other things, but supposition only. The second and third each open with inna, the particle of emphasis, so the verse states a fact and then confirms two judgements on it.",
            "bn": "আয়াতটি তিনটি অংশে চলে। ওয়ামা ইয়াত্তাবিউ আকসারুহুম ইল্লা যান্নান: তাদের বেশির ভাগ কেবল ধারণারই অনুসরণ করে। ইন্নায যান্না লা ইউগনী মিনাল হাক্কি শাইআন: সত্যের মোকাবেলায় ধারণা কোনো কাজে আসে না। ইন্নাল্লাহা আলীমুম বিমা ইয়াফআলূন: তারা যা করে, আল্লাহ তা ভালোভাবে জানেন। প্রথম অংশটা না-বাচক, আর শেষে ইল্লা এসে বাকি সব দরজা বন্ধ করে দেয়। অর্থাৎ নানা জিনিসের সঙ্গে ধারণাও আছে, ব্যাপারটা তা নয়। আছে শুধু ধারণা। দ্বিতীয় আর তৃতীয় অংশ শুরু হয় ইন্না দিয়ে, যা জোর দেওয়ার শব্দ। ফলে আয়াতটি প্রথমে একটা বাস্তবতা জানায়, তারপর তার উপর দুটি রায় পাকা করে দেয়।"
          },
          {
            "en": "The word zann appears twice and changes shape. The first time it is indefinite, zannan, a supposition: the particular one these people hold. The second time it carries the article, az-zann, and the sentence reads as a rule about supposition as such. At-Tabari's paraphrase keeps that widening. He glosses the first as what they have no knowledge of, and then states the second in general terms: doubt avails nothing of certainty, and does not stand in its place in anything.",
            "bn": "যান্ন শব্দটি দুবার আসে, আর দুবার দুই চেহারায়। প্রথমবার অনির্দিষ্ট, যান্নান: একটা ধারণা, এই লোকগুলো যে বিশেষ ধারণা পোষণ করে। দ্বিতীয়বার তার সঙ্গে আলিফ-লাম যুক্ত, আয-যান্ন। তখন বাক্যটি পড়া যায় ধারণা মাত্রেরই একটা নিয়ম হিসেবে। তাবারীর ব্যাখ্যায় এই বিস্তারটা ধরা থাকে। প্রথমটিকে তিনি বোঝান এমন কিছু দিয়ে, যার জ্ঞান তাদের নেই। তারপর দ্বিতীয়টি বলেন সাধারণ কথায়: সন্দেহ ইয়াকীনের কোনো কাজে আসে না, কোনো ব্যাপারেই তার জায়গা নিতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Most of Them, or All",
          "bn": "বেশির ভাগ, নাকি সবাই"
        },
        "p": [
          {
            "en": "Who are the most? At-Tabari reads aktharuhum as most of these mushrikun, and al-Muyassar uses the same words. Al-Qurtubi gives the word a sharper edge. The ones meant, he says, are the chiefs, ar-ru'asa'. They follow only hads and takhris, conjecture and guessing, that the idols are gods who intercede, and they have no proof with them. As for their followers, they follow the chiefs by taqlid, imitation. So al-Qurtubi sees two layers in the verse: leaders who guessed, and a following that took the guess on trust from them.",
            "bn": "বেশির ভাগ বলতে কারা? তাবারী আকসারুহুম-এর অর্থ করেন এই মুশরিকদের বেশির ভাগ, মুয়াসসারও একই কথা বলে। কুরতুবী শব্দটিকে আরও নির্দিষ্ট করেন। তাঁর মতে এখানে উদ্দেশ্য সর্দাররা, আর-রুআসা। তারা শুধু হাদস আর তাখরীসের পেছনে চলে, মানে অনুমান আর আন্দাজের। আন্দাজটা হলো, মূর্তিগুলো ইলাহ, তারা সুপারিশ করবে। এর পক্ষে তাদের কাছে কোনো দলীল নেই। আর তাদের অনুসারীরা? তারা সর্দারদের মানে তাকলীদ করে, অর্থাৎ দেখাদেখি। কুরতুবী তাই আয়াতে দুটি স্তর দেখেন। একদল নেতা, যারা আন্দাজ করেছে। আর একদল অনুসারী, যারা সেই আন্দাজ তাদের মুখের কথায় মেনে নিয়েছে।"
          },
          {
            "en": "Al-Baghawi reads the word another way. They say the idols are gods, and that they will intercede for them in the Hereafter, a supposition of their own; and by al-akthar, he says, Allah meant all who say it. On his reading the word does not set aside a better-informed minority among the idolaters; it covers everyone who holds the claim. The two readings stand side by side in the sources, and nothing in the texts fetched for this verse decides between them. They agree on what was followed and differ only on whom the word most counts.",
            "bn": "বাগাভী শব্দটি পড়েন অন্যভাবে। তারা বলে, মূর্তিগুলো ইলাহ, আর আখিরাতে এরা তাদের জন্য সুপারিশ করবে। এটা তাদের নিজেদের আন্দাজ। আর বাগাভী বলেন, আল-আকসার বলে আল্লাহ বুঝিয়েছেন যারাই এ কথা বলে তাদের সবাইকে। তাঁর পাঠে শব্দটি মূর্তিপূজকদের মধ্য থেকে বেশি জানা কোনো ছোট দলকে আলাদা করে রাখছে না। যারাই দাবিটা করে, সবাই এর আওতায়। দুটি পাঠ পাশাপাশি দাঁড়িয়ে আছে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর মীমাংসা করে না। কিসের অনুসরণ করা হয়েছিল, তা নিয়ে দুই পক্ষ একমত। মতভেদ শুধু এ নিয়ে যে 'বেশির ভাগ' শব্দটি কাদের গুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guess With No Warrant",
          "bn": "সনদহীন এক আন্দাজ"
        },
        "p": [
          {
            "en": "What exactly was the supposition? The commentators describe it from several sides. At-Tabari defines it by what is missing: they follow what they have no knowledge of, neither its reality nor its soundness; rather they are in doubt and uncertainty about it. For him, then, this zann is wavering, held without the knowledge that would settle it. Ibn Kathir defines it by its grounds: in this religion of theirs they follow no dalil and no burhan, no evidence and no proof, only a supposition, which he glosses as tawahhum and takhayyul, fancy and imagining.",
            "bn": "ধারণাটা আসলে কী ছিল? মুফাসসিররা একে দেখেন কয়েক দিক থেকে। তাবারী একে চেনান যা নেই তা দিয়ে। তারা এমন কিছুর পেছনে চলে, যার বাস্তবতা বা বিশুদ্ধতা সম্পর্কে তাদের কোনো জ্ঞান নেই। বরং তারা এ ব্যাপারে সন্দেহ আর দোটানায় আছে। তাঁর কাছে তাই এই যান্ন আত্মবিশ্বাসী কোনো ভুল নয়, বরং দোদুল্যমান এক ভুল। যে জ্ঞান থাকলে বিষয়টা মিটে যেত, তা ছাড়াই এটা ধরে রাখা। ইবন কাসীর একে চেনান এর ভিত্তি দিয়ে। নিজেদের এই দীনে তারা কোনো দলীল বা বুরহান মানে না, কোনো প্রমাণ বা যুক্তি নয়, শুধু ধারণা। সেই ধারণার ব্যাখ্যা তিনি দেন তাওয়াহহুম আর তাখাইয়ুল দিয়ে, মানে কল্পনা আর খেয়াল।"
          },
          {
            "en": "Al-Baghawi defines it by its origin: a supposition of their own, which no Book and no messenger brought. Al-Muyassar pairs zann with takharrus, the guesswork of one who estimates without measuring, from the same root as yakhrusun in 6:116 and 10:66. Taken together, the glosses describe a belief with nothing beneath it: not proved (Ibn Kathir), not revealed (al-Baghawi), not even firmly held (at-Tabari). The article on 6:116 gathers similar glosses on that verse.",
            "bn": "বাগাভী একে চেনান এর উৎস দিয়ে। এটা তাদের নিজেদের আন্দাজ, কোনো কিতাব বা কোনো রাসূল এ কথা নিয়ে আসেননি। মুয়াসসার যান্নের সঙ্গে জুড়ে দেয় তাখাররুস, মানে না মেপে আন্দাজে হিসাব কষা। এর ধাতু সেই একই, যা থেকে ৬:১১৬ আর ১০:৬৬ আয়াতের ইয়াখরুসূন শব্দটি এসেছে। সব ব্যাখ্যা একসঙ্গে রাখলে দাঁড়ায় এমন এক বিশ্বাস, যার নিচে কিছুই নেই। প্রমাণ নেই, এ কথা ইবন কাসীরের। ওহী নেই, এ কথা বাগাভীর। এমনকি দৃঢ়ভাবে ধরেও রাখা নয়, এ কথা তাবারীর। ৬:১১৬-এর প্রবন্ধে সেই আয়াতের উপর এমন কিছু ব্যাখ্যা একত্র করা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty, or Allah Himself",
          "bn": "ইয়াকীন, নাকি স্বয়ং আল্লাহ"
        },
        "p": [
          {
            "en": "La yughni mina l-haqqi shay'an: it avails nothing against the truth. Everything here turns on al-haqq, and the commentators read it two ways. The first takes al-haqq as certainty. At-Tabari: doubt avails nothing of certainty, does not stand in its place in anything, and brings no benefit where certainty is needed. Al-Muyassar likewise: it avails nothing of yaqin. Al-Qurtubi records this reading with qila, it is said: al-haqq here is certainty, meaning supposition is not like certainty. Al-Baghawi also gives a version of it with qila: it does not stand in the place of knowledge.",
            "bn": "লা ইউগনী মিনাল হাক্কি শাইআন: সত্যের মোকাবেলায় তা কোনো কাজে আসে না। সব কিছু নির্ভর করছে আল-হাক্ক শব্দটির উপর, আর মুফাসসিররা একে দুইভাবে পড়েন। প্রথম পাঠে আল-হাক্ক মানে ইয়াকীন, নিশ্চিত জ্ঞান। তাবারী বলেন, সন্দেহ ইয়াকীনের কোনো কাজে আসে না, কোনো ব্যাপারেই তার জায়গা নেয় না। আর যেখানে ইয়াকীন দরকার, সেখানে সন্দেহ দিয়ে কোনো উপকার হয় না। মুয়াসসারও বলে, ইয়াকীনের বেলায় এটা কোনো কাজে আসে না। কুরতুবী এই পাঠ উল্লেখ করেন 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে: এখানে আল-হাক্ক মানে ইয়াকীন, অর্থাৎ ধারণা ইয়াকীনের মতো নয়। বাগাভীও 'কীলা' দিয়ে এর একটি রূপ আনেন: ধারণা জ্ঞানের জায়গা নিতে পারে না।"
          },
          {
            "en": "The second reading takes al-haqq as Allah. Al-Qurtubi gives it first: the clause means it avails nothing against the punishment of Allah, for al-haqq is Allah. Al-Baghawi also gives it first, in his own words: it repels from them nothing of Allah's punishment. On this reading the verse is not comparing two states of knowledge. It says that a guess will not shield anyone from Him. Earlier in the passage, 10:32 calls Allah your Lord, al-haqq; that is the Qur'an's own wording, noted here, not a link these commentators draw.",
            "bn": "দ্বিতীয় পাঠে আল-হাক্ক মানে আল্লাহ। কুরতুবী এটিই প্রথমে আনেন: বাক্যটির অর্থ, আল্লাহর আযাবের মোকাবেলায় তা কোনো কাজে আসে না, কারণ আল-হাক্ক হলেন আল্লাহ। বাগাভীও এটি প্রথমে আনেন, নিজের ভাষায়: আল্লাহর আযাবের কিছুই তা তাদের থেকে ঠেকাতে পারে না। এ পাঠে আয়াতটি জ্ঞানের দুই অবস্থার তুলনা করছে না। বলছে, যাঁকে নিয়ে আন্দাজ, সেই আন্দাজ কাউকে তাঁর হাত থেকে বাঁচাতে পারবে না। এই অংশেরই আগে ১০:৩২ আল্লাহকে বলেছে তোমাদের রব, আল-হাক্ক। এটা কুরআনের নিজের শব্দ, এখানে শুধু খেয়াল করিয়ে দেওয়া হলো। এই মুফাসসিররা এমন কোনো যোগসূত্র টানেননি।"
          },
          {
            "en": "So al-Qurtubi and al-Baghawi each list both readings, putting the punishment reading first and the certainty reading after it is said, while at-Tabari and al-Muyassar give only the certainty reading. Neither side argues against the other in these texts, and the difference is kept here as a difference. At-Tabari's wording on the closing clause does come near the second idea, when he says their supposition will avail them nothing from Allah, but he says it there and not as his gloss on al-haqq.",
            "bn": "তাহলে দাঁড়াল এই: কুরতুবী আর বাগাভী দুজনেই দুটি পাঠ আনেন। আযাবের পাঠটি আগে, আর ইয়াকীনের পাঠটি পরে, 'বলা হয়' দিয়ে। অন্যদিকে তাবারী আর মুয়াসসার আনেন শুধু ইয়াকীনের পাঠ। এসব তাফসীরে কোনো পক্ষই অন্য পক্ষের বিরুদ্ধে যুক্তি দেয়নি। মতভেদটা এখানে মতভেদ হিসেবেই রাখা হলো। আয়াতের শেষ অংশের ব্যাখ্যায় তাবারীর একটি কথা অবশ্য দ্বিতীয় ভাবনার কাছাকাছি যায়। তিনি বলেন, আল্লাহর কাছে তাদের ধারণা তাদের কোনো কাজে আসবে না। তবে কথাটা তিনি বলেছেন সেখানে, আল-হাক্কের ব্যাখ্যা হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Enough for Belief",
          "bn": "আকীদায় আন্দাজ চলে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws one conclusion from the verse: in it is a proof that supposition does not suffice in al-'aqa'id, matters of creed. His sentence is about belief, and it should be kept there. The verse's subject is a claim about who deserves worship and who intercedes with Allah. In the text fetched for this verse he does not extend it to the questions of practice that scholars work out by ijtihad, and nothing here should be read as a verdict on those, or on any group of scholars.",
            "bn": "কুরতুবী আয়াত থেকে একটি সিদ্ধান্ত টানেন: এতে প্রমাণ আছে যে আকাইদ, অর্থাৎ আকীদার বিষয়ে ধারণা যথেষ্ট নয়। তাঁর কথাটা বিশ্বাস নিয়ে, আর একে সেখানেই রাখা উচিত। আয়াতের বিষয় একটা দাবি: ইবাদতের হকদার কে, আর আল্লাহর কাছে কে সুপারিশ করে। এ আয়াতের জন্য তাঁর যে লেখা দেখা হয়েছে, তাতে তিনি একে টেনে নিয়ে যাননি আমলের সেসব মাসআলায়, যেগুলো আলিমরা ইজতিহাদ করে বের করেন। এখানে যা বলা হলো, তাকে সেসব মাসআলা বা আলিমদের কোনো দলের উপর রায় হিসেবে পড়া যাবে না।"
          },
          {
            "en": "The Qur'an repeats the second clause word for word. 53:28 says of those who give the angels female names: they have no knowledge of it; they follow nothing but supposition, and supposition avails nothing against the truth. 4:157 says of those who differed over the Messiah: they have no knowledge of it except the following of supposition. In each place zann stands against 'ilm, knowledge, on a matter of the unseen. The article on 53:23 reports Ma'arif al-Qur'an's note on 53:28, which separates this blamed zann from the probable knowledge the Shari'ah accepts; it is pointed to here, not repeated.",
            "bn": "আয়াতের দ্বিতীয় বাক্যটি কুরআনে হুবহু আবার এসেছে। ফেরেশতাদের যারা মেয়েলি নাম দেয়, তাদের সম্পর্কে ৫৩:২৮ বলে: এ বিষয়ে তাদের কোনো জ্ঞান নেই, তারা শুধু ধারণার অনুসরণ করে, আর সত্যের মোকাবেলায় ধারণা কোনো কাজে আসে না। মাসীহকে নিয়ে যারা মতভেদ করেছিল, তাদের সম্পর্কে ৪:১৫৭ বলে: ধারণার অনুসরণ ছাড়া এ ব্যাপারে তাদের কোনো জ্ঞান নেই। প্রতিটি জায়গায় যান্ন দাঁড়িয়ে আছে ইলম, অর্থাৎ জ্ঞানের বিপরীতে, আর বিষয়টা গায়েবের। ৫৩:২৩-এর প্রবন্ধে ৫৩:২৮ নিয়ে মাআরিফুল কুরআনের একটি টীকা আছে। সেখানে এই নিন্দিত যান্নকে আলাদা করা হয়েছে সেই সম্ভাব্য জ্ঞান থেকে, যা শরীয়ত গ্রহণ করে। এখানে শুধু সেদিকে ইশারা করা হলো, আবার বলা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorned Until Believed",
          "bn": "সাজাতে সাজাতে বিশ্বাস"
        },
        "p": [
          {
            "en": "As-Sa'di asks the question the verse leaves unspoken. Once it is clear that their gods have no qualities of meaning and no qualities of action that would call for their worship beside Allah, but are marked instead by deficiencies that prove their divinity void, then for what reason were they made gods alongside Him? His answer: this is Shaytan's adornment for man, the ugliest slander and the furthest straying, until a man came to believe it, grew used to it and supposed it true, when it is nothing at all.",
            "bn": "আয়াত যে প্রশ্নটা মুখে আনে না, সা'দী সেটা তোলেন। যখন পরিষ্কার হয়ে গেল, তাদের উপাস্যদের মধ্যে এমন কোনো গুণ নেই, না অর্থের দিক থেকে, না কাজের দিক থেকে, যার জন্য আল্লাহর সঙ্গে তাদের ইবাদত করা যায়। বরং তারা এমন সব ত্রুটিতে ভরা, যা প্রমাণ করে তাদের ইলাহ হওয়ার দাবি বাতিল। তাহলে কিসের জন্য তাদের আল্লাহর সঙ্গে ইলাহ বানানো হলো? তাঁর জবাব: এ হলো মানুষের চোখে শয়তানের সাজিয়ে তোলা কাজ। সবচেয়ে কুৎসিত অপবাদ, সবচেয়ে দূরের গোমরাহি। শেষে মানুষ তা বিশ্বাস করে বসে, তাতে অভ্যস্ত হয়ে যায়, একে সত্য বলে ধরে নেয়, অথচ তা কিছুই নয়।"
          },
          {
            "en": "Note the order in his sentence: adorned, believed, grown used to, taken for truth. On his account the guess does not arrive looking like a guess. It is first made attractive, then familiar, and familiarity passes for certainty. He adds that they do not in reality follow partners of Allah, for Allah has no partner at all, by reason or by revelation. His comment here also quotes the wording of 10:66 and of 53:23, mere names you have named; those are other verses he cites, and only his point is taken from them.",
            "bn": "তাঁর বাক্যের ধাপগুলো একটু থেমে দেখার মতো: সাজানো, বিশ্বাস, অভ্যাস, তারপর সত্য বলে ধরে নেওয়া। তাঁর বর্ণনায় আন্দাজ আন্দাজের চেহারা নিয়ে আসে না। আগে তাকে আকর্ষণীয় করা হয়, তারপর চেনা, আর চেনা জিনিসটাই একসময় নিশ্চিত বলে মনে হয়। তিনি আরও বলেন, বাস্তবে তারা আল্লাহর কোনো শরীকের অনুসরণ করে না। কারণ আল্লাহর কোনো শরীকই নেই, না বুদ্ধির বিচারে, না ওহীর বর্ণনায়। এখানে তাঁর ব্যাখ্যায় ১০:৬৬ আর ৫৩:২৩-এর শব্দও উদ্ধৃত আছে, যেমন 'এগুলো কেবল কিছু নাম, যা তোমরা রেখেছ'। ওগুলো অন্য আয়াত, তিনি উদ্ধৃত করেছেন মাত্র। সেখান থেকে এখানে শুধু তাঁর মূল কথাটুকু নেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, and Watched For",
          "bn": "জানা আছে, নজরেও আছে"
        },
        "p": [
          {
            "en": "Inna Allaha 'alimun bima yaf'alun: Allah is Knowing of what they do. The commentators hear a threat in it. Ibn Kathir calls it a threat and a severe warning, because Allah has told them that He will recompense them for it with the fullest recompense. Al-Qurtubi names what they do as kufr and takdhib, disbelief and denial, and says the clause takes the form of a threat. As-Sa'di: He will recompense them for it with a far-reaching punishment. At-Tabari names the object of the knowledge: their following of supposition and their denial of the certain truth.",
            "bn": "ইন্নাল্লাহা আলীমুম বিমা ইয়াফআলূন: তারা যা করে, আল্লাহ তা ভালোভাবে জানেন। মুফাসসিররা এর মধ্যে হুমকি শোনেন। ইবন কাসীর একে বলেন হুমকি আর কঠিন সতর্কবাণী, কারণ আল্লাহ জানিয়ে দিয়েছেন, এর বদলা তিনি পুরোপুরি দেবেন। কুরতুবী তাদের কাজের নাম দেন কুফর আর তাকযীব, মানে অবিশ্বাস আর মিথ্যা বলে উড়িয়ে দেওয়া। তিনি বলেন, বাক্যটি এসেছে হুমকির ধাঁচে। সা'দী বলেন, এর জন্য তিনি তাদের কঠোর শাস্তি দেবেন। তাবারী জানান, আল্লাহর জানাটা কিসের: ধারণার পেছনে তাদের চলা, আর নিশ্চিত সত্যকে তাদের মিথ্যা বলা।"
          },
          {
            "en": "At-Tabari then adds that Allah is lahum bil-mirsad, lying in wait for them, where their supposition will avail them nothing from Him. The verse began with what they follow and ends with what they do. A guess about Allah does not stay in the head. It is acted on, in worship offered and in truth denied, and the acting is what is known and answered. None of the commentaries fetched for this verse attaches a hadith to it, and none is brought in here.",
            "bn": "তাবারী এরপর যোগ করেন, আল্লাহ তাদের জন্য বিল-মিরসাদ, মানে ওত পেতে আছেন। সেখানে আল্লাহর কাছে তাদের ধারণা তাদের কোনো কাজে আসবে না। আয়াত শুরু হয়েছিল তারা কিসের অনুসরণ করে তা দিয়ে, আর শেষ হলো তারা কী করে তা দিয়ে। আল্লাহকে নিয়ে কোনো আন্দাজ শুধু মাথার ভেতরে বসে থাকে না। তার উপর আমল হয়, কারও ইবাদতে, কোনো সত্যকে অস্বীকারে। আর সেই আমলই আল্লাহ জানেন, তারই জবাব দিতে হবে। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হয়নি।"
          },
          {
            "en": "This needs saying plainly. The verse describes the mushrikun it addresses, those who made idols into gods and intercessors, as the commentators describe them. It licenses nothing against any living person or community, and gives no one a label to fasten on people whose views he dislikes. What it offers a reader is a mirror to look into, not a charge to bring against others.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে সেই মুশরিকদের, যাদের উদ্দেশে কথা বলা হচ্ছিল, যারা মূর্তিকে ইলাহ আর সুপারিশকারী বানিয়েছিল, ঠিক যেমন মুফাসসিররা তাদের বর্ণনা দিয়েছেন। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। যার মত কারও অপছন্দ, তার গায়ে লাগানোর মতো কোনো তকমাও এ আয়াত কাউকে দেয় না। পাঠকের জন্য এটা একটা আয়না, নিজেকে দেখার জন্য। অন্যের বিরুদ্ধে অভিযোগ তোলার হাতিয়ার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "My Own Unexamined Beliefs",
          "bn": "যাচাই না করা নিজের বিশ্বাস"
        },
        "p": [
          {
            "en": "The rule in the second clause is general, and so is its reach. Much of what any of us holds about Allah, about the unseen and about what pleases Him came to us from people: parents, a sermon heard once, the confident talk of a crowd. Some of it is from the Book and from sound reports; some of it is only repeated. Learning from others is not the fault the verse names. Holding a claim about Allah that, in al-Baghawi's words, no Book and no messenger brought, is.",
            "bn": "দ্বিতীয় বাক্যের নিয়মটা সাধারণ, তাই এর নাগালও সাধারণ। আল্লাহ সম্পর্কে, গায়েব সম্পর্কে, কিসে তিনি খুশি হন সে সম্পর্কে আমাদের অনেক বিশ্বাস এসেছে মানুষের কাছ থেকে। বাবা-মা, একবার শোনা কোনো বয়ান, ভিড়ের আত্মবিশ্বাসী কথাবার্তা। এর কিছু এসেছে কিতাব আর সহীহ বর্ণনা থেকে, কিছু শুধু মুখে মুখে ঘুরেছে। অন্যের কাছ থেকে শেখা আয়াতের চোখে দোষ নয়। দোষ হলো আল্লাহ সম্পর্কে এমন দাবি ধরে রাখা, বাগাভীর ভাষায় যা কোনো কিতাব বা কোনো রাসূল নিয়ে আসেননি।"
          },
          {
            "en": "Three tests come out of the commentators' words, and each can be put to the reader's own beliefs. Is it held in doubt, as at-Tabari describes, or with knowledge? Does it rest on any evidence or proof, as Ibn Kathir asks? Did a Book or a messenger bring it, as al-Baghawi asks? A belief that fails all three is a guess, however many share it. And because Allah is Knowing of what is done, the time to check is before acting on it.",
            "bn": "মুফাসসিরদের কথা থেকে তিনটি পরীক্ষা বেরিয়ে আসে, আর প্রতিটি নিজের যেকোনো বিশ্বাসের উপর চালানো যায়। তাবারীর বর্ণনা ধরে প্রশ্ন: এটা কি সন্দেহের উপর দাঁড়িয়ে, নাকি জ্ঞানের উপর? ইবন কাসীরের প্রশ্ন: এর পক্ষে কোনো দলীল বা প্রমাণ আছে কি? বাগাভীর প্রশ্ন: কোনো কিতাব বা রাসূল কি এটা নিয়ে এসেছেন? তিনটিতেই যে বিশ্বাস ফেল করে, তা আন্দাজ, যত মানুষই তা মানুক। আর আল্লাহ যেহেতু জানেন কে কী করে, তাই যাচাইয়ের সময়টা আমলের আগে, পরে নয়।"
          }
        ]
      }
    ]
  },
  "10:39": {
    "sections": [
      {
        "h": {
          "en": "After the Challenge Failed",
          "bn": "চ্যালেঞ্জটা ব্যর্থ হওয়ার পর"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan. 10:36 said most of them follow nothing but assumption, which avails nothing against the truth. 10:37 states that this Qur'an could not have been produced by other than Allah. 10:38 puts the accusation into their mouths and answers it with a challenge: then bring a surah like it, and call on whoever you can besides Allah. Our verse begins with bal, rather, the word that drops the accusation and names what was underneath it.",
            "bn": "সূরা ইউনুস মাক্কী। ১০:৩৬ আয়াত বলেছে, তাদের অধিকাংশ কেবল ধারণার পিছনেই চলে, আর সত্যের মুকাবিলায় ধারণা কোনো কাজে আসে না। ১০:৩৭ আয়াত জানিয়ে দেয়, এই কুরআন আল্লাহ ছাড়া আর কারো রচনা হতে পারে না। ১০:৩৮ আয়াত তাদের মুখের অভিযোগটা তুলে ধরে, আর জবাব দেয় চ্যালেঞ্জ দিয়ে: তাহলে এর মতো সূরা নিয়ে আসো, আল্লাহকে বাদ দিয়ে যাকে পারো ডেকে নাও। আমাদের আয়াত শুরু হয় বাল দিয়ে, মানে বরং। এই শব্দ অভিযোগটাকে নামিয়ে রাখে, আর তার নিচে যা ছিল সেটার নাম বলে দেয়।"
          },
          {
            "en": "As-Sa'di reads the join tightly. Once their inability to meet the challenge was clear, their claim stood exposed as false, with no share of proof in it. What is left to explain is not their argument but their motive, and the verse supplies it: they had not encompassed the Book in knowledge. Tanwir al-Miqbas adds that the verse is also said to console the Prophet ﷺ, so that he bears their harm.",
            "bn": "সা'দী জোড়টা টানটান করে পড়েন। চ্যালেঞ্জের জবাব দিতে তাদের অক্ষমতা যখন ফাঁস হয়ে গেল, তখনই বোঝা গেল তাদের দাবির পিছনে দলিলের কোনো ভাগই নেই। তাহলে ব্যাখ্যা করার মতো বাকি থাকে কী? তাদের যুক্তি নয়, তাদের ভেতরের কারণ। আয়াতটাই সেটা বলে দেয়: কিতাবটাকে তারা জ্ঞানের ঘেরে আনতে পারেনি। তানভীরুল মিক্বাস আরো যোগ করে, বলা হয়েছে এই আয়াত নবী ﷺ-এর জন্য সান্ত্বনাও, যাতে তিনি তাদের কষ্ট সহ্য করতে পারেন।"
          },
          {
            "en": "Al-Muyassar fills in the speed of it: they rushed to deny the Qur'an the first time they heard it, before they had pondered its verses. What follows shows the verse is no blanket sentence on the audience. 10:40 divides them at once, some believing in it and some not, and 10:41 tells the Prophet ﷺ to hand each side its own account. Then 10:44 states that Allah wrongs nobody and that people wrong themselves.",
            "bn": "মুয়াসসার গতিটা ধরিয়ে দেয়: প্রথম শোনামাত্রই তারা কুরআনকে মিথ্যা বলতে ছুটেছিল, আয়াতগুলো নিয়ে ভেবে দেখার আগেই। এরপর যা আসে, তাতে বোঝা যায় আয়াতটা শ্রোতা সবার উপরে ঢালাও রায় নয়। ১০:৪০ আয়াত সঙ্গে সঙ্গে ভাগ করে দেয়, কেউ এতে ঈমান আনে আর কেউ আনে না। ১০:৪১ আয়াত নবী ﷺ-কে বলে, দুই পক্ষের হিসাব দুই পক্ষের হাতেই বুঝিয়ে দিতে। আর ১০:৪৪ আয়াত বলে, আল্লাহ কারো প্রতি যুলুম করেন না, মানুষ নিজেরাই নিজেদের প্রতি যুলুম করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nineteen Words, One Pivot",
          "bn": "উনিশ শব্দ, একটাই মোড়"
        },
        "p": [
          {
            "en": "The verse is nineteen Arabic words, counting the text and leaving out the two pause marks printed in the line. It opens on bal, the particle that withdraws what was just entertained and puts something else there. The accusation of 10:38 is not answered as an argument at all. At-Tabari renders the turn in his own words: what ails these mushriks is not their belying you, he has Allah tell His Prophet ﷺ, but their denying what they had not encompassed in knowledge.",
            "bn": "আয়াতটি ১৯টি আরবি শব্দের, লাইনে ছাপা দুটি ওয়াক্ফ চিহ্ন বাদ দিয়ে গোনা। শুরু হয় বাল দিয়ে, যে হরফ আগের কথাটা সরিয়ে রেখে সেই জায়গায় অন্য কিছু বসায়। ১০:৩৮ আয়াতের অভিযোগের জবাব যুক্তি দিয়ে একেবারেই দেওয়া হয়নি। তাবারী মোড়টা নিজের ভাষায় খুলে বলেন। এই মুশরিকদের আসল রোগ নবী ﷺ-কে মিথ্যা বলা নয়; বরং যা তারা জ্ঞানের ঘেরে আনতে পারেনি, সেটাকেই মিথ্যা বলা। কথাটা আল্লাহ তাঁর নবী ﷺ-কে বলছেন।"
          },
          {
            "en": "The verb in the relative clause is ahata, to go right round a thing so that nothing of it stays outside. Lam yuhitu bi-ilmihi is therefore not that they knew nothing of the Book, but that their knowledge of it never closed the circle. The Qur'an puts the same verb in the question asked on the Day, in 27:84: did you deny My signs while you encompassed them not in knowledge? The charge here is the charge they will hear read back to them.",
            "bn": "বাক্যের ভেতরের ক্রিয়াটা আহাতা, মানে কোনো জিনিসকে এমনভাবে ঘিরে ফেলা যাতে তার কিছুই বাইরে না থাকে। তাই লাম ইউহীতূ বি-ইলমিহি মানে এই নয় যে কিতাবের কিছুই তারা জানত না; মানে হল, তাদের জানাটা কখনো বৃত্ত পূরণ করেনি। কিয়ামতের দিনের প্রশ্নেও কুরআন এই ক্রিয়াই ব্যবহার করে। ২৭:৮৪ আয়াত: তোমরা কি আমার নিদর্শনকে মিথ্যা বলেছিলে, অথচ তা জ্ঞানের ঘেরে আনতে পারনি? এখানকার অভিযোগটাই সেদিন তাদের সামনে পড়ে শোনানো হবে।"
          },
          {
            "en": "The second clause changes the negative particle. Not lam ya'tihim, it did not come to them, but lamma ya'tihim, it has not come yet, the arrival still expected. As-Sa'di reads it exactly that way, glossing the phrase with ila'l-an, until now. And ta'wil is built on the root of ya'ulu, to come back to, to end up at. Both at-Tabari and al-Baghawi gloss the noun with that very verb: ma ya'ulu ilayhi, what the matter comes back to in the end.",
            "bn": "দ্বিতীয় বাক্যে না-বাচক হরফটা বদলে যায়। লাম ইয়াতিহিম, অর্থাৎ তাদের কাছে আসেনি, তা নয়; বলা হয়েছে লাম্মা ইয়াতিহিম, অর্থাৎ এখনো আসেনি, আসার অপেক্ষা এখনো আছে। সা'দী ঠিক এভাবেই পড়েন, কথাটার ব্যাখ্যায় জুড়ে দেন ইলাল-আন, অর্থাৎ এখন পর্যন্ত। আর তাবীল শব্দের মূল হল ইয়াউলু, কোনো কিছুতে ফিরে যাওয়া, শেষে গিয়ে ঠেকা। তাবারী আর বাগাভী দুজনেই এই ক্রিয়াটা দিয়েই শব্দটার ব্যাখ্যা দেন: মা ইয়াউলু ইলাইহি, শেষে ব্যাপারটা যেখানে গিয়ে ঠেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Consequence or Comprehension",
          "bn": "পরিণাম, নাকি বোঝা"
        },
        "p": [
          {
            "en": "What is the ta'wil that had not yet come? Most of the commentaries read it as the outcome the Qur'an had warned them of. At-Tabari says plainly: the clarification of what that threat, with which Allah threatened them in this Qur'an, will come back to. Al-Baghawi says the same and adds that they did not know where their own affair would end. As-Sa'di names the content of the promise: that the punishment would descend on them.",
            "bn": "যে তাবীল তখনো আসেনি, সেটা কী? বেশির ভাগ তাফসীর এটাকে নেয় সেই পরিণাম হিসেবে, যার ভয় কুরআন তাদের দেখিয়েছিল। তাবারী সোজাসুজি বলেন: এই কুরআনে আল্লাহ তাদের যে শাস্তির ভয় দেখিয়েছেন, সেই ভয়টা শেষে কোথায় গিয়ে ঠেকবে তার খোলাসা। বাগাভী একই কথা বলে যোগ করেন, নিজেদের ব্যাপারটা শেষে কোথায় গিয়ে দাঁড়াবে সেটা তারা জানত না। সা'দী প্রতিশ্রুতির ভেতরের জিনিসটার নাম বলে দেন: তাদের উপর শাস্তি নেমে আসবে।"
          },
          {
            "en": "Al-Jalalayn puts it briefly: the consequence of the threats made therein. Tanwir al-Miqbas says the same. Al-Muyassar and a report from ad-Dahhak that al-Qurtubi carries widen it: what they denied is the raising, the reckoning, the Garden and the Fire, and what has not reached them is the reality the Book promised. This app's two translations sit on opposite sides of the word: the English says whose interpretation has not yet come to them, the Bengali says whose outcome has not yet arrived.",
            "bn": "জালালাইন সংক্ষেপে বলে: এতে যে ভয় দেখানো হয়েছে, তারই পরিণাম। তানভীরুল মিক্বাসও একই কথা বলে। মুয়াসসার আর কুরতুবীর উদ্ধৃত দাহহাকের একটি বর্ণনা কথাটা আরো চওড়া করে। তাদের মতে তারা যা মিথ্যা বলেছিল, তা হল পুনরুত্থান, হিসাব, জান্নাত আর জাহান্নাম; আর যা তাদের কাছে এসে পৌঁছায়নি, তা হল কিতাবের প্রতিশ্রুত বাস্তবতা। এই অ্যাপের দুই অনুবাদ শব্দটার দুই পাশে দাঁড়িয়ে আছে: ইংরেজিতে বলা হয়েছে যার ব্যাখ্যা এখনো তাদের কাছে আসেনি, বাংলায় বলা হয়েছে যার পরিণাম ফল এখনও উপস্থিত হয়নি।"
          },
          {
            "en": "Ibn Kathir reads the clause the other way, and the difference is worth keeping as a difference. For him what had not reached them is the Book's own content: they had not attained the guidance and the religion of truth in it, up to the moment they denied it out of ignorance and folly. Al-Qurtubi's gloss on the first clause runs alongside it: they denied while ignorant of the Qur'an's meanings and its tafsir. Read the first way, the sentence is a delayed punishment; read the second, it is a meaning never let in.",
            "bn": "ইবনু কাসীর একই বাক্যকে উল্টো দিক থেকে পড়েন, আর এই মতভেদটা মতভেদ হিসেবেই রেখে দেওয়া উচিত। তাঁর কাছে যা তাদের কাছে পৌঁছায়নি সেটা কিতাবের নিজের ভেতরের জিনিস: এতে যে হিদায়াত আর সত্য দীন আছে, অজ্ঞতা আর বোকামির বশে মিথ্যা বলার সময় পর্যন্ত তারা তা হাতে পায়নি। কুরতুবীর প্রথম বাক্যের ব্যাখ্যাও এর পাশেই চলে: কুরআনের অর্থ আর তাফসীর না জেনেই তারা কুরআনকে মিথ্যা বলেছিল। প্রথম পড়ায় বাক্যটা পিছিয়ে দেওয়া শাস্তি; দ্বিতীয় পড়ায় ভেতরে ঢুকতেই না দেওয়া অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "Ignorant of a Thing",
          "bn": "যা জানি না, তার শত্রু"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave the observation as description. It was upon them to know the meanings by asking, he says, and then draws the rule: this shows it is obligatory to look into the ta'wil. The verse is being read as an argument for study. A person who has not examined a thing has no standing to rule on it, and the remedy named is the plainest there is: ask someone who knows.",
            "bn": "কুরতুবী কথাটাকে কেবল বর্ণনা হিসেবে ফেলে রাখেন না। তিনি বলেন, জিজ্ঞেস করে অর্থগুলো জেনে নেওয়া তাদের উপর ওয়াজিব ছিল। এরপর তিনি হুকুমটা বের করে আনেন: এতে বোঝা যায়, তাবীলের দিকে নজর দেওয়া ওয়াজিব। মানে আয়াতটাকে পড়া হচ্ছে ইলম হাসিলের দলিল হিসেবে। যে জিনিস কেউ যাচাই করে দেখেনি, তার উপর রায় দেওয়ার অধিকারও তার নেই। আর যে উপায় বলা হল, সেটাই সবচেয়ে সহজ: যে জানে তাকে জিজ্ঞেস করা।"
          },
          {
            "en": "Al-Qurtubi then records an exchange. Al-Husayn ibn al-Fadl was asked whether the saying whoever is ignorant of a thing becomes its enemy is in the Qur'an. He answered yes, in two places, and named them: this verse, and the closing words of 46:11, where those not guided by the Book say this is an ancient falsehood. The pairing is exact. Ignorance of a thing is not neutral in either verse; it hardens into hostility towards the thing not known.",
            "bn": "কুরতুবী এরপর একটা কথোপকথন উল্লেখ করেন। হুসাইন ইবনুল ফাদলকে জিজ্ঞেস করা হয়েছিল, মানুষ যা জানে না তার শত্রু হয়ে যায়, এই কথাটা কি কুরআনে আছে? তিনি বলেছিলেন, হ্যাঁ, দুই জায়গায়; আর জায়গা দুটোর নামও বলেছিলেন: এই আয়াত, আর ৪৬:১১ আয়াতের শেষ কথাগুলো, যেখানে কিতাব থেকে যারা হিদায়াত পায়নি তারা বলে, এটা তো এক পুরনো মিথ্যা। মিলটা হুবহু। দুই আয়াতেই না জানাটা নিরপেক্ষ থাকে না; যা জানা নেই, তার প্রতি শত্রুতায় জমাট বাঁধে।"
          },
          {
            "en": "As-Sa'di turns the same lesson into a discipline for anyone: in this is proof of taking care in matters, and that a person should not rush to accept or reject a thing before he has encompassed it in knowledge. Note that he makes acceptance as culpable as rejection. Maududi, in Tafhim al-Qur'an, presses the other half: they had no proof the Book was forged and no knowledge that its reports were false, yet challenged it like men who had researched it thoroughly.",
            "bn": "সা'দী একই শিক্ষাকে সবার জন্য একটা নিয়ম বানিয়ে দেন: এতে দলিল আছে যে কোনো ব্যাপারে থেমে যাচাই করা দরকার, আর জ্ঞানের ঘেরে আনার আগে কোনো কিছু মেনে নিতে বা নাকচ করতে তাড়াহুড়ো করা উচিত নয়। খেয়াল করুন, তিনি মেনে নেওয়াকেও নাকচ করার মতোই দোষের বলছেন। মওদূদী তাফহীমুল কুরআনে অন্য দিকটা চেপে ধরেন: কিতাবটা যে বানানো, তার কোনো প্রমাণ তাদের হাতে ছিল না; এর খবরগুলো যে মিথ্যা, সে জ্ঞানও ছিল না। তবু তারা এমনভাবে চ্যালেঞ্জ করছিল, যেন বিষয়টা খুঁটিয়ে গবেষণা করে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Miracles, and This Revelation",
          "bn": "মু'জিযা আর এই ওহি"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for 10:39 attaches a prophetic narration to this verse itself. At-Tabari, al-Qurtubi, as-Sa'di and al-Baghawi argue it from the words and the fate of earlier nations; the authorities al-Qurtubi names here, ad-Dahhak and al-Husayn ibn al-Fadl, are not Companions. Ibn Kathir does bring a hadith a few lines earlier in the same block, under the challenge of 10:38, and it is worth hearing here for what it says about how conviction arrives.",
            "bn": "১০:৩৯ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটাই এই আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয় না। তাবারী, কুরতুবী, সা'দী আর বাগাভী কথাটা প্রমাণ করেন শব্দ থেকে আর আগের জাতিগুলোর পরিণতি থেকে। কুরতুবী এখানে নাম ধরে যাঁদের কথা আনেন, দাহহাক আর হুসাইন ইবনুল ফাদল, তাঁরা সাহাবী ছিলেন না। তবে ইবনু কাসীর একই আলোচনার কয়েক লাইন আগে, ১০:৩৮ আয়াতের চ্যালেঞ্জের নিচে, একটা হাদিস আনেন। মানুষের মনে বিশ্বাস কীভাবে আসে, সে বিষয়ে হাদিসটা যা বলে, সেজন্যই এখানে এটা শোনা দরকার।"
          },
          {
            "en": "The wording is Sahih al-Bukhari 4981, from Abu Hurayra (RA). The Prophet ﷺ said: Every Prophet was given miracles because of which people believed, but what I have been given is Divine Inspiration which Allah has revealed to me. So I hope that my followers will outnumber the followers of the other Prophets on the Day of Resurrection. Ibn Kathir's point is that the sign given with this Book is the Book itself, so refusing to read it carefully is refusing the evidence.",
            "bn": "শব্দগুলো সহীহ বুখারীর ৪৯৮১ নম্বর হাদিসের, আবূ হুরায়রা (রাঃ)-এর সূত্রে। নবী ﷺ বলেছেন: প্রত্যেক নবীকে এমন মু'জিযা দেওয়া হয়েছে, যা দেখে মানুষ ঈমান এনেছে; আর আমাকে যা দেওয়া হয়েছে, তা হল ওহি, যা আল্লাহ আমার কাছে নাজিল করেছেন। তাই আমি আশা করি, কিয়ামতের দিন অন্য নবীদের চেয়ে আমার অনুসারী বেশি হবে। ইবনু কাসীর এটা এনে বোঝাতে চান, এই কিতাবের সঙ্গে যে নিদর্শন দেওয়া হয়েছে, তা কিতাব নিজেই। তাই মন দিয়ে পড়তে রাজি না হওয়া মানে প্রমাণটাকেই ফিরিয়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Ta'wil Comes Due",
          "bn": "পরিণাম যেখানে এসে দাঁড়ায়"
        },
        "p": [
          {
            "en": "The word that divides the commentators is settled elsewhere by the Qur'an itself. 7:53 asks whether they await anything but its ta'wil, then describes the Day its ta'wil comes, when those who forgot it ask for intercessors or a second chance; this app renders the word there as its result. 6:67 states the principle without narrative: every report has its appointed outcome, and you are going to know.",
            "bn": "যে শব্দ এখানে তাফসীরকারদের ভাগ করে দেয়, কুরআন নিজেই অন্য জায়গায় সেটা মিটিয়ে দিয়েছে। ৭:৫৩ আয়াত জিজ্ঞেস করে, তারা কি তার তাবীল ছাড়া আর কিছুর অপেক্ষা করছে? তারপর সেই দিনটা বর্ণনা করে যেদিন তার তাবীল এসে যায়, আর যারা একে ভুলে ছিল তারা সুপারিশকারী খোঁজে কিংবা আরেকবার সুযোগ চায়। এই অ্যাপ ওখানে শব্দটার অর্থ করে পরিণাম। ৬:৬৭ আয়াত কাহিনি ছাড়াই নীতিটা বলে দেয়, প্রত্যেক খবরের নির্ধারিত পরিণাম আছে, আর তোমরা জানতে পারবে।"
          },
          {
            "en": "27:84 turns the diagnosis into a question put to the deniers on the Day, in the verse's own vocabulary: did you deny My signs while you encompassed them not in knowledge? 17:36 gives the command that would have prevented it, do not pursue what you have no knowledge of, and names what will be questioned: the hearing, the sight and the heart. 38:88 closes the loop with the same not-yet as our verse: you will surely know its news after a time.",
            "bn": "২৭:৮৪ আয়াত এই দোষটাকেই কিয়ামতের দিন অস্বীকারকারীদের সামনে প্রশ্ন বানিয়ে রাখে, আর প্রশ্নের ভাষা আমাদের আয়াতেরই: তোমরা কি আমার নিদর্শনকে মিথ্যা বলেছিলে, অথচ তা জ্ঞানের ঘেরে আনতে পারনি? ১৭:৩৬ আয়াত সেই হুকুম দেয়, যা মানলে এর কিছুই ঘটত না: যে বিষয়ে জ্ঞান নেই, তার পিছনে ছুটবে না। তারপর নাম ধরে বলে দেয়, কী নিয়ে জিজ্ঞেস করা হবে: কান, চোখ আর অন্তর। ৩৮:৮৮ আয়াত আমাদের আয়াতের মতোই এখনো-না-আসার সুরে বৃত্তটা পূর্ণ করে: কিছুকাল পরেই এর খবর তোমরা অবশ্যই জানতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verdict Before the Reading",
          "bn": "পড়ার আগেই রায়"
        },
        "p": [
          {
            "en": "Begin with what the last clause is not. The verse tells the reader to look at how the end of the wrongdoers was, and at-Tabari fills that in from the Qur'an's own history: some destroyed by the earthquake, some swallowed by the earth, some drowned. It describes the peoples the text describes and hands nobody a verdict about any living person or community. The looking it commands is backward, at what happened, and its use is on oneself.",
            "bn": "আগে বলে রাখা ভালো, শেষ বাক্যটা কী নয়। আয়াত পাঠককে বলছে দেখে নাও জালিমদের পরিণতি কী হয়েছিল, আর তাবারী সেটা কুরআনের নিজের ইতিহাস থেকে ভরে দেন: কাউকে ভূমিকম্পে ধ্বংস করা হয়েছে, কাউকে মাটি গিলে নিয়েছে, কাউকে ডুবিয়ে দেওয়া হয়েছে। আয়াত যে জাতিগুলোর কথা বলছে, সেগুলোরই কথা বলছে; আজ বেঁচে থাকা কোনো মানুষ বা কোনো সমাজ নিয়ে কারো হাতে রায় তুলে দিচ্ছে না। যে দেখার হুকুম দেওয়া হচ্ছে সেটা পিছনের দিকে, যা ঘটে গেছে তার দিকে। আর কাজে লাগানোর জায়গা নিজের উপর।"
          },
          {
            "en": "The habit the verse catches is cheap and everywhere. A ruling is dismissed on the strength of a screenshot; a hadith is rejected because of how someone summarised it; a verse is decided against without being read in its passage. As-Sa'di's rule cuts both ways, so a claim swallowed in a second is the same fault as a verse refused in a second. Al-Qurtubi's remedy is the nearest to hand: they should have asked. Take the questions you have been leaving unasked to somebody qualified, and read a hard verse with its neighbours and a tafsir before holding a view.",
            "bn": "আয়াত যে অভ্যাসটা ধরে ফেলে, তা সস্তা আর সবখানে ছড়ানো। একটা স্ক্রিনশট দেখেই মাসআলা উড়িয়ে দেওয়া হয়; কে কীভাবে সারাংশ করেছে তা শুনেই হাদিস নাকচ হয়ে যায়; আশপাশের আয়াতের সঙ্গে না পড়েই একটা আয়াতের বিরুদ্ধে রায় দেওয়া হয়। সা'দীর নিয়ম দুই দিকেই খাটে: এক নিমেষে কোনো দাবি গিলে ফেলা আর এক নিমেষে আয়াত নাকচ করা, দোষ একই। কুরতুবীর বলা উপায়টা হাতের কাছেই: তাদের জিজ্ঞেস করা উচিত ছিল। যে প্রশ্নগুলো জিজ্ঞেস না করে ফেলে রেখেছেন, সেগুলো যোগ্য কারো কাছে নিয়ে যান। আর যে আয়াত কঠিন লাগে, মত তৈরি করার আগে সেটা পাশের আয়াত আর তাফসীর মিলিয়ে পড়ুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Not to Rush",
          "bn": "তাড়াহুড়ো না করার দুআ"
        },
        "p": [
          {
            "en": "The commentaries attach no narrated supplication to this verse, so what follows is composed here from its own words and offered as that, not as a Sunnah text. O Allah, do not let me rule on what I have not encompassed in knowledge. Keep me from denying what I have not troubled to learn, and from accepting what I have not troubled to check. Let the meaning of Your Book reach me before its outcome does.",
            "bn": "তাফসীরগুলো এই আয়াতের সঙ্গে বর্ণিত কোনো দুআ জুড়ে দেয় না। তাই নিচের কথাগুলো আয়াতের নিজের শব্দ থেকে এখানেই সাজানো, আর সেভাবেই পেশ করা হচ্ছে, সুন্নাহর কোনো পাঠ হিসেবে নয়। হে আল্লাহ, যা আমি জ্ঞানের ঘেরে আনতে পারিনি, তার উপর আমাকে রায় দিতে দেবেন না। যা শেখার কষ্ট আমি করিনি, তা অস্বীকার করা থেকে আমাকে বাঁচান; আর যা যাচাই করার কষ্ট আমি করিনি, তা মেনে নেওয়া থেকেও বাঁচান। আপনার কিতাবের পরিণাম আমার কাছে পৌঁছানোর আগেই তার অর্থ যেন আমার কাছে পৌঁছায়।"
          },
          {
            "en": "A shorter form can be taken straight from 17:36, whose command is the positive of this verse's charge, and asked as help to keep it: my Lord, hold me back from pursuing what I have no knowledge of, and guard my hearing, my sight and my heart, since I will be questioned about all of them. That is the verse turned into a request in its own vocabulary, marked as that rather than reported as a narration.",
            "bn": "আরো ছোট একটা রূপ সরাসরি ১৭:৩৬ আয়াত থেকে নেওয়া যায়। ওই আয়াতের হুকুম এই আয়াতের অভিযোগেরই উল্টো পিঠ, তাই সেটা মেনে চলার জন্য সাহায্য চাওয়া যায়: হে আমার রব, যে বিষয়ে আমার জ্ঞান নেই, তার পিছনে ছোটা থেকে আমাকে আটকে রাখুন, আর আমার কান, চোখ আর অন্তর হেফাজত করুন; কারণ এর প্রতিটির ব্যাপারে আমাকে জিজ্ঞেস করা হবে। এভাবে আয়াতকেই তার নিজের শব্দে দুআ বানানো হল, আর সেটা জানিয়েই দেওয়া হচ্ছে; এটা বর্ণিত কোনো হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About What I Reject",
          "bn": "যা নাকচ করি, তা নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Four questions, and they are about you rather than about Makkah. What do I hold a firm opinion about in my religion, on the basis of nothing I could name? When did I last say I do not know, and did it cost me anything? Which question have I not asked because the answer would put me under an obligation? And what have I already understood clearly, and am still treating as open?",
            "bn": "চারটি প্রশ্ন, আর সেগুলো মক্কা নিয়ে নয়, আপনাকে নিয়ে। দীনের কোন বিষয়ে আমার শক্ত মত আছে, অথচ কেউ জিজ্ঞেস করলে তার পক্ষে একটা কারণও আমি বলতে পারব না? শেষ কবে আমি বলেছি আমি জানি না, আর সেটা বলতে আমার কিছু খরচ হয়েছিল কি? কোন প্রশ্নটা আমি জিজ্ঞেস করিনি, কারণ জবাবটা আমার কাঁধে দায়িত্ব চাপাত? আর কোন কথাটা আমি স্পষ্ট বুঝে গেছি, তবু আজও খোলা প্রশ্ন বানিয়ে রেখেছি?"
          },
          {
            "en": "As-Sa'di ends his comment with a warning aimed at the living: let these beware of continuing in their denial, lest what befell the nations that denied befall them. He does not say it happened to them; he says beware. That is the shape of the verse's last clause too. The looking is at a closed history, and its point is that your own account is still open, and that the not-yet in this verse is time you were given.",
            "bn": "সা'দী তাঁর আলোচনা শেষ করেন জীবিতদের উদ্দেশে সতর্কবাণী দিয়ে: এরা যেন সাবধান হয়, অস্বীকারে লেগে থাকলে অস্বীকারকারী জাতিগুলোর উপর যা নেমেছিল, তা এদের উপরেও নামতে পারে। তিনি বলছেন না যে তা ঘটে গেছে; বলছেন, সাবধান হও। আয়াতের শেষ বাক্যটার ধরনও ঠিক এমন। যে ইতিহাসের দিকে তাকাতে বলা হচ্ছে, তা শেষ হয়ে গেছে; আর তাকানোর উদ্দেশ্য হল, আপনার নিজের হিসাব এখনো খোলা। এই আয়াতের এখনো-না-আসা সময়টুকু আসলে আপনাকেই দেওয়া সময়।"
          }
        ]
      }
    ]
  },
  "10:40": {
    "sections": [
      {
        "h": {
          "en": "From the Book to Its Hearers",
          "bn": "কিতাব থেকে শ্রোতার দিকে"
        },
        "p": [
          {
            "en": "The verses before ours argue about the Book. 10:37 says this Qur'an could not have been produced by other than Allah. 10:38 meets the charge of forgery with a challenge: bring a single surah like it, and call on whoever you can besides Allah. 10:39 says they denied what they had not encompassed in knowledge. Our verse stops arguing about the Book and turns to the people who heard it. It opens with wa minhum, and of them, and the audience that was just challenged is divided in two.",
            "bn": "আমাদের আয়াতের আগের আয়াতগুলোর বিষয় কিতাব। ১০:৩৭ বলে, এ কুরআন আল্লাহ ছাড়া আর কারও রচনা হতে পারে না। ১০:৩৮ জালিয়াতির অভিযোগের জবাব দেয় চ্যালেঞ্জ দিয়ে: এর মতো একটি সূরা নিয়ে এসো, আর আল্লাহ ছাড়া যাকে পারো ডেকে নাও। ১০:৩৯ বলে, যে বিষয় তারা জ্ঞানে আয়ত্ত করেনি, তাকেই তারা মিথ্যা বলেছে। আমাদের আয়াতে এসে কিতাব নিয়ে তর্ক থামে, নজর ঘোরে যারা কিতাব শুনেছে তাদের দিকে। শুরু হয় ওয়া মিনহুম দিয়ে, অর্থাৎ তাদের মধ্যে। যাদের এইমাত্র চ্যালেঞ্জ করা হলো, সেই শ্রোতারাই এবার দুই ভাগে ভাগ হয়ে যায়।"
          },
          {
            "en": "The verse after ours tells the Prophet ﷺ what to say if they deny him: for me are my deeds and for you are your deeds. So our verse stands between the challenge and that parting of ways. It is a statement of fact, set down before an instruction. It does not argue, and it does not command; it describes who is in front of him and closes on who knows them. The sections below take it clause by clause, through the commentaries fetched for it, and then ask what it leaves in a reader's hands.",
            "bn": "পরের আয়াত নবী ﷺ-কে বলে দেয়, তারা তাঁকে মিথ্যা বললে তিনি কী বলবেন: আমার কাজ আমার, তোমাদের কাজ তোমাদের। তাহলে আমাদের আয়াতের জায়গা চ্যালেঞ্জ আর সেই পথ আলাদা হওয়ার মাঝখানে। এটি এক নির্দেশের আগে বলে রাখা একটি বাস্তব চিত্র। এখানে তর্ক নেই, হুকুমও নেই। সামনে কারা আছে, আয়াত শুধু তা বলে, আর শেষ করে এ কথায় যে তাদের আসল পরিচয় কে জানেন। নিচের অংশগুলো এ আয়াতের জন্য সংগ্রহ করা তাফসীর ধরে একে একে প্রতিটি বাক্য খুলে দেখবে। তারপর প্রশ্ন রাখবে, পাঠকের হাতে আয়াতটি কী রেখে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Twelve Words and One La",
          "bn": "বারো শব্দ, মাঝে একটি লা"
        },
        "p": [
          {
            "en": "The verse has twelve Arabic words in three clauses. The first two mirror each other: wa minhum man yu'minu bihi, wa minhum man la yu'minu bihi. Every word of the first returns in the second, and the second adds only la, not. Both groups come from the same people, have heard the same Book, and are named with the same verb. A single particle stands between them. The third clause breaks the pattern. It leaves them and speaks of rabbuka, your Lord, turning to address the Prophet ﷺ directly.",
            "bn": "আয়াতটিতে আরবি শব্দ বারোটি, বাক্যাংশ তিনটি। প্রথম দুটি একে অপরের প্রতিচ্ছবি: ওয়া মিনহুম মান ইউ'মিনু বিহী, ওয়া মিনহুম মান লা ইউ'মিনু বিহী। প্রথমটির প্রতিটি শব্দ দ্বিতীয়টিতে ফিরে আসে, দ্বিতীয়টি শুধু যোগ করে লা, অর্থাৎ না। দুই দলই একই জাতি থেকে এসেছে, একই কিতাব শুনেছে, আর দুই দলকেই চেনানো হয়েছে একই ক্রিয়া দিয়ে। তাদের মাঝে দাঁড়িয়ে আছে মাত্র একটি অব্যয়। তৃতীয় বাক্যাংশ এ ছাঁচ ভেঙে দেয়। সেখানে আর 'তারা' নেই, আছে রাব্বুকা, তোমার রব। কথা এবার সরাসরি নবী ﷺ-কে।"
          },
          {
            "en": "Al-Qurtubi notes the grammar of the two clauses: man is in the nominative as the subject, the mubtada', and its predicate is the prepositional phrase minhum; the same holds for the second clause. Put simply, the verse does not say that some believe. It says that of them is one who believes, and of them is one who does not. Both the believer and the refuser are drawn out of the same them. Neither group arrives from outside the audience the Qur'an was addressing.",
            "bn": "কুরতুবী দুই বাক্যাংশের ব্যাকরণ দেখিয়ে দেন। মান শব্দটি উদ্দেশ্য বা মুবতাদা হিসেবে পেশযুক্ত, আর তার বিধেয় হলো অব্যয়যুক্ত মিনহুম। দ্বিতীয় বাক্যাংশেও একই গঠন। সোজা কথায়, আয়াত বলছে না যে কিছু লোক ঈমান আনে। বলছে, তাদের মধ্যে আছে এমন একজন যে ঈমান আনে, আর তাদের মধ্যেই আছে এমন একজন যে আনে না। মুমিন আর অস্বীকারকারী, দুজনকেই তোলা হয়েছে একই 'তাদের' ভেতর থেকে। কুরআন যাদের সম্বোধন করছিল, তাদের বাইরে থেকে কোনো দলই আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Quraysh, Scripture, or Everyone",
          "bn": "কুরাইশ, আহলে কিতাব, না সবাই"
        },
        "p": [
          {
            "en": "Who are the them? At-Tabari reads it as the Prophet's ﷺ own people: and of your people, O Muhammad, of Quraysh. Al-Muyassar says of your people, addressing the Messenger, and al-Baghawi says the same: of your people. Ibn Kathir words it a little more widely: of those to whom you were sent, O Muhammad. All four tie the pronoun to the deniers of the verses just before, the people told to bring a surah like it and call on whoever they could.",
            "bn": "এই 'তাদের' কারা? তাবারীর ব্যাখ্যায় নবী ﷺ-এর নিজের জাতি: হে মুহাম্মাদ, তোমার জাতির মধ্যে, কুরাইশের মধ্যে। মুয়াসসার রাসূলকে সম্বোধন করে বলে, তোমার জাতির মধ্যে। বাগাভীও একই কথা বলেন: তোমার জাতির মধ্যে। ইবন কাসীর কথাটা একটু প্রশস্ত করে বলেন: হে মুহাম্মাদ, যাদের কাছে তোমাকে পাঠানো হয়েছে তাদের মধ্যে। চারজনই সর্বনামটিকে জুড়ে দেন ঠিক আগের আয়াতগুলোর অস্বীকারকারীদের সঙ্গে। এরাই সেই লোক, যাদের বলা হয়েছিল এর মতো একটি সূরা আনতে আর যাকে পারে ডেকে আনতে।"
          },
          {
            "en": "Al-Qurtubi lays out the options in turn. It is said, he writes, that the people of Makka are meant. It is said that the People of the Book are meant. And it is said that the verse is general, covering all the disbelievers, and of this last he says: wa huwa s-sahih, and that is the sound view. The preference is al-Qurtubi's own. At-Tabari, al-Muyassar, al-Baghawi and Ibn Kathir stay with the Prophet's ﷺ people, and both positions are kept here as their holders state them.",
            "bn": "কুরতুবী সম্ভাব্য মতগুলো একের পর এক সাজিয়ে দেন। বলা হয়, এখানে মক্কাবাসী উদ্দেশ্য। বলা হয়, আহলে কিতাব উদ্দেশ্য। আবার বলা হয়, আয়াতটি ব্যাপক, সব কাফিরকেই শামিল করে। শেষ মতটি সম্পর্কে তিনি বলেন: ওয়া হুওয়াস সহীহ, এটাই সঠিক। এই পছন্দ কুরতুবীর নিজের। তাবারী, মুয়াসসার, বাগাভী ও ইবন কাসীর থেকে যান নবী ﷺ-এর জাতির মধ্যেই। দুই অবস্থানই এখানে রাখা হলো, যিনি যেভাবে বলেছেন সেভাবে।"
          },
          {
            "en": "The difference changes little in what the verse claims, and more in how a reader holds it. On the narrower reading, the verse describes a division inside one people in one generation, the people who first heard the challenge. On al-Qurtubi's preferred reading, the same division runs through every audience that disbelieved, wherever the Qur'an reached it. Either way the verse is first a report about a real audience, and only after that a mirror for anyone who now hears the same Book.",
            "bn": "এই মতভেদে আয়াতের মূল দাবি তেমন বদলায় না, বদলায় পাঠক আয়াতটিকে কীভাবে ধরবেন সেটা। সংকীর্ণ ব্যাখ্যায় আয়াত বর্ণনা করছে এক প্রজন্মের এক জাতির ভেতরের বিভাজন, যারা প্রথম এই চ্যালেঞ্জ শুনেছিল। কুরতুবীর পছন্দের ব্যাখ্যায় সেই একই বিভাজন চলে গেছে এমন প্রতিটি অস্বীকারকারী শ্রোতাগোষ্ঠীর ভেতর দিয়ে, কুরআন যেখানেই তাদের কাছে পৌঁছেছে। যেভাবেই পড়া হোক, আয়াতটি প্রথমে একটি বাস্তব শ্রোতাগোষ্ঠীর খবর। তারপরে গিয়ে এটি আয়না হয় তার জন্য, যে আজ সেই একই কিতাব শুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Faith Still on Its Way",
          "bn": "যে ঈমান এখনো পথে"
        },
        "p": [
          {
            "en": "Yu'minu is an imperfect verb, and at-Tabari reads it forward: man sawfa yu'minu bihi, whoever will in time believe in it. He explains what that believing is: whoever will affirm the Qur'an and acknowledge that it is from Allah. In his reading, then, the first group includes people who, when the verse came down, were still among those being challenged. The line between the groups was real, but it ran through hearers who had not yet crossed it themselves.",
            "bn": "ইউ'মিনু ক্রিয়াটি মুযারি রূপের, আর তাবারী একে পড়েন সামনের দিকে তাকিয়ে: মান সাওফা ইউ'মিনু বিহী, যে সময়ে এর উপর ঈমান আনবে। সেই ঈমান কী, তা-ও তিনি বলে দেন: যে কুরআনকে সত্য বলে মানবে আর স্বীকার করবে যে এটি আল্লাহর কাছ থেকে এসেছে। তাহলে তাঁর ব্যাখ্যায় প্রথম দলে এমন লোকও আছে, আয়াত নাযিলের সময় যারা তখনো চ্যালেঞ্জের মুখে দাঁড়ানো লোকদের দলে। দুই দলের সীমারেখা সত্যিই ছিল। কিন্তু তা চলে গিয়েছিল এমন শ্রোতাদের ভেতর দিয়ে, যারা নিজেরাই তখনো রেখাটা পার হয়নি।"
          },
          {
            "en": "Al-Qurtubi gives the same reading with a clause that sharpens it. Of them is one who will believe in it in the future, wa in tala takdhibuhu, even if his denial goes on for a long time, because of Allah's prior knowledge of them that they are among the fortunate, as-su'ada'. The believer of the first clause may, at that moment, be mocking the challenge of 10:38. His end is known to Allah before it is known to him, and long before anyone watching him could guess it.",
            "bn": "কুরতুবীও একই ব্যাখ্যা দেন, সঙ্গে জুড়ে দেন একটি বাক্যাংশ, যা কথাটাকে আরও ধারালো করে। তাদের মধ্যে এমন লোক আছে, যে ভবিষ্যতে এর উপর ঈমান আনবে, ওয়া ইন তালা তাকযীবুহু, তার অস্বীকার দীর্ঘ হলেও। কারণ আল্লাহ আগে থেকেই জানেন যে তারা সৌভাগ্যবানদের দলে, আস-সুআদা। প্রথম বাক্যাংশের মুমিন হয়তো সে মুহূর্তে ১০:৩৮-এর চ্যালেঞ্জ নিয়ে ঠাট্টা করছে। তার পরিণতি সে নিজে জানার আগেই আল্লাহ জানেন। আর যারা তাকে দেখছে, তাদের আন্দাজ করার অনেক আগেই।"
          },
          {
            "en": "Ibn Kathir describes what believing in it involves: whoever believes in this Qur'an, follows you, and benefits from what you were sent with. As-Sa'di widens the object beyond the text alone: bihi means the Qur'an and what it brought. On both readings, belief here is more than a verdict that the Book is genuine. It includes following the Messenger ﷺ who brought it and drawing benefit from what he brought, which is something a person does, not only something a person concludes.",
            "bn": "ঈমান আনার মধ্যে কী কী আছে, ইবন কাসীর তা বলেন: যে এই কুরআনের উপর ঈমান আনে, তোমার অনুসরণ করে, আর তোমাকে যা দিয়ে পাঠানো হয়েছে তা থেকে উপকৃত হয়। সা'দী বিষয়টা শুধু কিতাবের পাঠে আটকে রাখেন না: বিহী মানে কুরআন এবং কুরআন যা নিয়ে এসেছে তা। দুই ব্যাখ্যাতেই এখানে ঈমান কেবল 'কিতাবটি খাঁটি' এই রায় নয়। এর মধ্যে আছে যিনি এনেছেন তাঁকে অনুসরণ করা, আর তিনি যা এনেছেন তা থেকে উপকার নেওয়া। এটা মানুষ শুধু মনে মনে সিদ্ধান্তে পৌঁছায় না, জীবনে করে দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Holding Out Until Death",
          "bn": "মৃত্যু পর্যন্ত অনড়"
        },
        "p": [
          {
            "en": "The second clause is given a time frame too. At-Tabari adds abadan, ever: of them is one who will not affirm it or acknowledge it, ever. Ibn Kathir says that such a person dies upon that and is raised upon it, and al-Muyassar says the same, in almost the same words. Al-Qurtubi's wording is that he persists in his disbelief until he dies. On these readings the second group is not everyone who refuses today. It is the one whose refusal is never broken before death.",
            "bn": "দ্বিতীয় বাক্যাংশকেও সময়ের সীমায় বাঁধা হয়েছে। তাবারী যোগ করেন আবাদান, কখনো না: তাদের মধ্যে এমন লোক আছে, যে একে কখনো সত্য বলে মানবে না, স্বীকারও করবে না। ইবন কাসীর বলেন, এমন লোক এ অবস্থাতেই মারা যায় এবং এ অবস্থাতেই তাকে ওঠানো হবে। মুয়াসসার প্রায় একই শব্দে একই কথা বলে। কুরতুবীর ভাষায়, সে মৃত্যু পর্যন্ত নিজের কুফরে অটল থাকে। এসব ব্যাখ্যায় দ্বিতীয় দল মানে আজ যে-ই অস্বীকার করছে সে নয়। দ্বিতীয় দল সেই লোক, মৃত্যুর আগে যার অস্বীকার আর কখনো ভাঙে না।"
          },
          {
            "en": "Al-Baghawi sets the phrase li-'ilmi llahi s-sabiqi fihim, because of Allah's prior knowledge of them, directly after the second clause. Al-Qurtubi tied the same prior knowledge to the first group, the ones who would come in the end. Read together, the knowledge reaches both sides: Allah knew already who would come and who would not. Neither commentator says more about it on this verse, and this article does not go beyond their words.",
            "bn": "বাগাভী লি-ইলমিল্লাহিস সাবিকি ফীহিম, অর্থাৎ তাদের ব্যাপারে আল্লাহর পূর্বজ্ঞানের কারণে, কথাটি বসান ঠিক দ্বিতীয় বাক্যাংশের পরে। কুরতুবী এই একই পূর্বজ্ঞানকে জুড়েছিলেন প্রথম দলের সঙ্গে, যারা শেষ পর্যন্ত ঈমান আনবে। দুটো একসঙ্গে পড়লে দেখা যায়, এ জ্ঞান দুই দিকেই পৌঁছায়। কে আসবে আর কে আসবে না, আল্লাহ তা আগেই জানতেন। এ আয়াতে এ দুজনের কেউ এর বেশি কিছু বলেননি। এ লেখাও তাঁদের কথার বাইরে যাবে না।"
          },
          {
            "en": "Al-Qurtubi records one more reading, of the pronoun in bihi. It is said, he writes, that it refers to Muhammad ﷺ rather than to the Qur'an. The verse then carries news for him: Allah let him know that He had delayed the punishment only because some of them would yet believe. Set beside 10:39, which ends by pointing to the end of earlier wrongdoers, this reading explains why the hearers of the challenge were not swept away at once. At-Tabari, al-Baghawi, al-Muyassar, Ibn Kathir and as-Sa'di make the object the Qur'an; al-Qurtubi gives the other as a qila. Both are kept.",
            "bn": "বিহী শব্দের সর্বনাম নিয়ে কুরতুবী আরেকটি মত উল্লেখ করেন। বলা হয়, এর লক্ষ্য কুরআন নয়, মুহাম্মাদ ﷺ। তাহলে আয়াতে তাঁর জন্য একটি খবর আছে: আল্লাহ তাঁকে জানিয়ে দিলেন, শাস্তি পিছিয়ে রাখা হয়েছে শুধু এজন্য যে তাদের মধ্যে কেউ কেউ এখনো ঈমান আনবে। ১০:৩৯ শেষ হয়েছে আগের যালিমদের পরিণতির দিকে ইশারা করে। তার পাশে রাখলে এ মত ব্যাখ্যা করে, চ্যালেঞ্জ শোনা লোকেরা কেন সঙ্গে সঙ্গে ধ্বংস হয়নি। তাবারী, বাগাভী, মুয়াসসার, ইবন কাসীর ও সা'দী সর্বনামের লক্ষ্য ধরেন কুরআন। কুরতুবী অন্য মতটি আনেন 'বলা হয়' বলে। দুটোই এখানে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusal Given the Name Fasad",
          "bn": "অস্বীকারের নাম যখন ফাসাদ"
        },
        "p": [
          {
            "en": "The verse could have closed with your Lord knows best those who do not believe. It closes instead with al-mufsidin, those who work corruption. As-Sa'di says who they are: those who do not believe in it 'ala wajhi l-'inadi wa z-zulmi wa l-fasad, by way of stubbornness, wrongdoing and corruption. Al-Muyassar uses nearly the same words, and both add that He will repay them for their corruption with the severest punishment. On their reading the word names a refusal held out of stubbornness, not a lack of hearing.",
            "bn": "আয়াতটি শেষ হতে পারত এভাবে: যারা ঈমান আনে না, তোমার রব তাদের সবচেয়ে ভালো জানেন। কিন্তু শেষ হয়েছে আল-মুফসিদীন শব্দে, অর্থাৎ যারা ফাসাদ ঘটায়। এরা কারা, সা'দী বলে দেন: যারা এর উপর ঈমান আনে না 'আলা ওয়াজহিল ইনাদি ওয়াজ জুলমি ওয়াল ফাসাদ, অর্থাৎ জেদ, জুলুম আর ফাসাদের পথ ধরে। মুয়াসসার প্রায় একই শব্দ ব্যবহার করে। দুজনেই যোগ করেন, তাদের ফাসাদের প্রতিদান তিনি দেবেন সবচেয়ে কঠিন শাস্তি দিয়ে। তাঁদের ব্যাখ্যায় শব্দটি এমন অস্বীকারের নাম, যার পেছনে আছে জেদ, না শোনা নয়।"
          },
          {
            "en": "Al-Baghawi says simply: those who do not believe. At-Tabari glosses them as the deniers among them who never affirm it, of every individual, and says none of them is hidden from Him, and He stands behind their punishment. Al-Qurtubi defines them as whoever persists in his disbelief, and calls the clause a tahdid, a threat to them. Then at-Tabari's paraphrase turns, in Allah's voice: as for those of them for whom I have written that they will believe, I shall turn to them, sa-atubu 'alayhi. The clause that threatens the persistent holds the turning open for the rest.",
            "bn": "বাগাভী সংক্ষেপে বলেন: যারা ঈমান আনে না। তাবারীর ব্যাখ্যায় এরা তাদের মধ্যকার সেই মিথ্যা প্রতিপন্নকারীরা, যারা কখনো একে সত্য বলে মানে না, তারা যে-ই হোক। তিনি বলেন, এদের কেউ তাঁর কাছে গোপন নয়, আর এদের শাস্তি তাঁর হাতেই অপেক্ষা করছে। কুরতুবী এদের সংজ্ঞা দেন: যে নিজের কুফরে অটল থাকে। বাক্যটিকে তিনি বলেন তাহদীদ, তাদের প্রতি হুমকি। এরপর তাবারীর ব্যাখ্যা আল্লাহর জবানিতে মোড় নেয়: তাদের মধ্যে যার জন্য আমি লিখে রেখেছি যে সে ঈমান আনবে, আমি তার তওবা কবুল করব, সা-আতূবু আলাইহি। যে বাক্য অনড়দের হুমকি দেয়, সেটাই বাকিদের জন্য ফেরার দরজা খোলা রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sorcerers, Pharaoh and the Word",
          "bn": "যাদুকর, ফিরআউন ও একটি শব্দ"
        },
        "p": [
          {
            "en": "Al-mufsidin occurs three times in Surah Yunus: here, at 10:81 and at 10:91. At 10:81 Musa (AS) tells Pharaoh's sorcerers that what they have brought is magic, that Allah will expose its worthlessness, and that Allah does not set right the work of the corrupters. At 10:91 the word is said to Pharaoh himself, after 10:90 has him declare his belief as drowning overtook him: now? when you disobeyed before and were of the corrupters? No fetched commentary on 10:40 draws this link; it is offered only as a reading of the surah's own wording.",
            "bn": "সূরা ইউনুসে আল-মুফসিদীন শব্দটি এসেছে তিনবার: এখানে, ১০:৮১-তে আর ১০:৯১-তে। ১০:৮১-তে মূসা (আঃ) ফিরআউনের যাদুকরদের বলেন, তোমরা যা এনেছ তা যাদু, আল্লাহ তা অসার করে দেবেন, আল্লাহ ফাসাদকারীদের কাজ সফল হতে দেন না। ১০:৯০ জানায়, ডুবে যাওয়ার মুহূর্তে ফিরআউন ঈমানের ঘোষণা দিল। তারপর ১০:৯১-তে শব্দটি বলা হয় তাকেই: এখন? অথচ আগে তো তুমি নাফরমানি করেছ, আর ছিলে ফাসাদকারীদের দলে! ১০:৪০-এর কোনো সংগৃহীত তাফসীর এ যোগসূত্র টানেনি। এটি কেবল সূরার নিজের শব্দচয়ন থেকে একটি পাঠ।"
          },
          {
            "en": "Ibn Kathir, on the challenge of 10:37 and 10:38, recalls that the sorcerers of Pharaoh's time knew their craft, and when Musa (AS) brought his signs they knew it came through someone supported by Allah. The Qur'an tells it at 7:120 and 7:121: they fell down in prostration and said, we have believed in the Lord of the worlds. The work called corruption did not seal its workers. Both scenes describe Pharaoh and his court as the text describes them, and license nothing against any living person or community.",
            "bn": "১০:৩৭ ও ১০:৩৮-এর চ্যালেঞ্জ প্রসঙ্গে ইবন কাসীর মনে করিয়ে দেন, ফিরআউনের যুগের যাদুকরেরা নিজেদের বিদ্যা ভালো জানত। মূসা (আঃ) যখন তাঁর নিদর্শন আনলেন, তারা বুঝে গেল এটা এসেছে আল্লাহর সাহায্যপ্রাপ্ত কারও মাধ্যমে। কুরআন ঘটনাটি বলে ৭:১২০ ও ৭:১২১-এ: তারা সিজদায় লুটিয়ে পড়ল আর বলল, আমরা বিশ্বজগতের রবের উপর ঈমান আনলাম। যে কাজকে ফাসাদ বলা হয়েছিল, তা তার কারিগরদের উপর মোহর মেরে দেয়নি। দুটি দৃশ্যই ফিরআউন ও তার দরবারকে বর্ণনা করে ঠিক যেভাবে পাঠ বর্ণনা করেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুই বৈধ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaving the Sorting With Him",
          "bn": "বাছাইয়ের ভার তাঁরই হাতে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads a'lamu as knowledge that acts. He knows best who deserves guidance, so He guides him, and who deserves misguidance, so He leaves him astray. Then he adds at once that He is the Just who does not wrong, but gives each what he deserves. Four verses on, 10:44 puts it in the Qur'an's own words: Allah does not wrong people at all, but people wrong themselves. The commentators keep the knowledge and the justice side by side, and so does this article.",
            "bn": "ইবন কাসীর আ'লামু শব্দটিকে পড়েন এমন জ্ঞান হিসেবে, যা কাজে প্রকাশ পায়। হেদায়েতের যোগ্য কে, তিনি সবচেয়ে ভালো জানেন, তাই তাকে হেদায়েত দেন। আর পথভ্রষ্টতার যোগ্য কে, তা-ও জানেন, তাই তাকে পথভ্রষ্ট থাকতে দেন। সঙ্গে সঙ্গেই তিনি যোগ করেন, আল্লাহ ন্যায়পরায়ণ, জুলুম করেন না, বরং প্রত্যেককে তার প্রাপ্য দেন। চারটি আয়াত পরে ১০:৪৪ কুরআনের নিজের ভাষায় একই কথা বলে: আল্লাহ মানুষের প্রতি একটুও জুলুম করেন না, বরং মানুষ নিজেরাই নিজেদের প্রতি জুলুম করে। তাফসীরকারেরা জ্ঞান আর ইনসাফকে পাশাপাশি রাখেন, এ লেখাও তা-ই রাখে।"
          },
          {
            "en": "No fetched commentary attaches a hadith to this verse. The nearest is cited by Ibn Kathir on the challenge of 10:38, and it is general, not about our verse. Al-Bukhari records from Abu Huraira that the Prophet ﷺ said: \"Every Prophet was given miracles because of which people believed, but what I have been given, is Divine Inspiration which Allah has revealed to me. So I hope that my followers will outnumber the followers of the other Prophets on the Day of Resurrection.\" (Sahih al-Bukhari 4981).",
            "bn": "সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। সবচেয়ে কাছের হাদীসটি ইবন কাসীর এনেছেন ১০:৩৮-এর চ্যালেঞ্জ প্রসঙ্গে। হাদীসটি সাধারণ, আমাদের আয়াত নিয়ে নয়। বুখারী আবূ হুরাইরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"প্রত্যেক নবীকেই এমন নিদর্শন দেওয়া হয়েছিল, যার মতো দেখে মানুষ ঈমান এনেছে। আর আমাকে যা দেওয়া হয়েছে তা হলো ওহি, যা আল্লাহ আমার কাছে পাঠিয়েছেন। তাই আমি আশা করি, কিয়ামতের দিন অনুসারীর সংখ্যায় আমি তাঁদের সবার চেয়ে বেশি হব।\" (আমাদের অনুবাদ) (সহীহ বুখারী ৪৯৮১)।"
          },
          {
            "en": "The verse describes the deniers among the Prophet's ﷺ first hearers as it describes them, and licenses nothing against any living person or community. It gives no reader the right to place anyone today in its second group; on every reading above, that knowledge belongs to your Lord. What it hands the reader is the other task: to be among those who believe in the Book, follow the Messenger ﷺ and draw benefit from what he brought, while the time for that remains.",
            "bn": "আয়াতটি নবী ﷺ-এর প্রথম শ্রোতাদের মধ্যকার অস্বীকারকারীদের বর্ণনা দেয় ঠিক যেভাবে পাঠে আছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুই বৈধ করে না। আজ কাউকে এর দ্বিতীয় দলে বসিয়ে দেওয়ার অধিকার কোনো পাঠকের নেই। উপরের সব ব্যাখ্যাতেই সে জ্ঞান আপনার রবের। আয়াত পাঠকের হাতে তুলে দেয় অন্য কাজটা: কিতাবের উপর ঈমান আনা, রাসূল ﷺ-এর অনুসরণ করা আর তিনি যা এনেছেন তা থেকে উপকার নেওয়া। যতক্ষণ সময় আছে, ততক্ষণ।"
          }
        ]
      }
    ]
  },
  "10:42": {
    "sections": [
      {
        "h": {
          "en": "From Among the Deniers",
          "bn": "অস্বীকারকারীদের ভেতর থেকেই"
        },
        "p": [
          {
            "en": "The verses before ours sort the people the Qur'an reached. 10:40 says that of them are some who believe in it and some who do not, and that your Lord knows best the corrupters. 10:41 tells the Prophet ﷺ what to say if they deny him: for me are my deeds and for you are your deeds. Ibn Kathir's abridged English heads that verse as the command to be clear of the idolaters, citing 109:1 and 109:2, and 60:4. Our verse then opens with wa minhum, and among them, the same word that divided the people in 10:40.",
            "bn": "এ আয়াতের আগের আয়াতগুলো কুরআন যাদের কাছে পৌঁছেছে, তাদের ভাগ করে দেখায়। ১০:৪০ বলে, তাদের কেউ এতে ঈমান আনে, কেউ আনে না, আর ফাসাদকারীদের আপনার রবই সবচেয়ে ভালো জানেন। ১০:৪১ নবী ﷺ-কে শিখিয়ে দেয়, তারা অস্বীকার করলে কী বলতে হবে: আমার আমল আমার, তোমাদের আমল তোমাদের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ওই আয়াতের শিরোনাম দেয় মুশরিকদের থেকে দায়মুক্ত থাকার আদেশ, আর সঙ্গে আনে ১০৯:১ ও ১০৯:২ এবং ৬০:৪। এরপর আমাদের আয়াত শুরু হয় 'ওয়া মিনহুম' দিয়ে, অর্থাৎ তাদের মধ্যে কেউ কেউ। ১০:৪০-এ মানুষকে যে শব্দ দুই ভাগে ভাগ করেছিল, এটা সেই শব্দই।"
          },
          {
            "en": "Who are the them? At-Tabari answers: of these mushrikun, and on the twin verse, 10:43, he narrows it to the mushrikun of the Prophet's own people. As-Sa'di says Allah is informing about some of those who denied the Messenger and what he brought. The Muyassar says simply: of the disbelievers. So the listeners in this verse are not the believers of 10:40. They come from the other group, people who had already refused, and who still came near enough to hear. The verse begins with the one thing they did, which was to listen.",
            "bn": "এই 'তারা' কারা? তাবারীর জবাব: এই মুশরিকদের মধ্যে কেউ কেউ। পাশের জোড়া আয়াত ১০:৪৩-এ তিনি আরও নির্দিষ্ট করে বলেন, নবী ﷺ-এর নিজের কওমের মুশরিকরা। সা'দী বলেন, যারা রাসূলকে আর তাঁর আনা বাণীকে মিথ্যা বলেছিল, আল্লাহ এখানে তাদের কিছু লোকের খবর দিচ্ছেন। মুয়াসসার সোজা বলে দেয়: কাফিরদের মধ্যে কেউ কেউ। তাহলে এ আয়াতের শ্রোতারা ১০:৪০-এর মুমিনরা নন। তারা অন্য দলের মানুষ, যারা আগেই অস্বীকার করে বসেছিল, তবু শোনার মতো কাছে এসে বসত। আয়াতের শুরু তাদের একটিমাত্র কাজ দিয়ে, আর সেটা হলো শোনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Gives the Hearing",
          "bn": "শোনার ক্ষমতা কে দেয়"
        },
        "p": [
          {
            "en": "The verse is eleven words in Arabic, and the root s-m-' carries it twice. Yastami'una, they listen, is something the listeners do. Tusmi'u, you cause to hear, is something that would have to be done to them, and the verse puts that second verb to the Prophet ﷺ as a question. At-Tabari spells the question out in Allah's voice: is it you who create hearing for them, though they have no hearing they reason with, or I? The weight falls on anta, you, placed in front. The issue raised is who gives the hearing.",
            "bn": "আরবিতে আয়াতটি ১১টি শব্দের, আর স-ম-আ ধাতু এতে দুবার এসেছে। ইয়াসতামিঊনা, তারা শোনে, এটা শ্রোতাদের নিজের কাজ। তুসমিউ, তুমি শোনাবে, এটা এমন কাজ যা তাদের উপর কাউকে করে দিতে হবে। আর এই দ্বিতীয় ক্রিয়াটিই আয়াত নবী ﷺ-এর সামনে রাখে প্রশ্ন আকারে। তাবারী প্রশ্নটা আল্লাহর জবানিতে খুলে বলেন: তাদের তো এমন শ্রবণশক্তি নেই যা দিয়ে তারা বুঝবে, তবু কি তুমি তাদের জন্য শোনার শক্তি সৃষ্টি করবে, নাকি আমি? জোরটা পড়ে সামনে বসানো 'আনতা', তুমি, শব্দটির উপর। প্রশ্ন আসলে এই: শোনার ক্ষমতা দেয় কে।"
          },
          {
            "en": "Al-Qurtubi names the form: outwardly it is a question, and its meaning is negation, you will not make them hear. As-Sa'di calls it a question in the sense of a settled negation. There is also a detail of number. Man, those who, is singular in form, yet the verb after it is plural. Al-Qurtubi, comparing the twin verse, says yastami'una follows the meaning of man while yanzuru in 10:43 follows its form. The plural fits the scene the commentators describe: more than one person sat within earshot of the recitation, and none of them was moved.",
            "bn": "কুরতুবী রূপটার নাম বলে দেন: বাইরে থেকে এটা প্রশ্ন, কিন্তু অর্থে না-বাচক, অর্থাৎ তুমি তাদের শোনাতে পারবে না। সা'দী বলেন, এ প্রশ্নের অর্থ পাকা না-বাচক উক্তি। সংখ্যারও একটা খুঁটিনাটি আছে। 'মান', যারা, গঠনে একবচন, অথচ এর পরের ক্রিয়াটি বহুবচন। জোড়া আয়াতের সঙ্গে মিলিয়ে কুরতুবী বলেন, ইয়াসতামিঊনা চলেছে 'মান'-এর অর্থ ধরে, আর ১০:৪৩-এর ইয়ানযুরু চলেছে তার গঠন ধরে। তাফসীরকারেরা যে দৃশ্যের কথা বলেন, বহুবচন তার সঙ্গে মেলে। তিলাওয়াতের আওয়াজ পৌঁছায় এমন দূরত্বে একাধিক লোক বসে ছিল, অথচ কারও মন নড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough Reached Their Ears",
          "bn": "কানে যথেষ্টই পৌঁছেছিল"
        },
        "p": [
          {
            "en": "The commentators do not fault what was said to these listeners. Ibn Kathir lists what reached their ears: the Prophet's ﷺ fine speech, the mighty Qur'an, and his sound and eloquent sayings that benefit hearts, bodies and religion. In this, he adds, is a great sufficiency. The Muyassar says they heard his speech of truth and his recitation of the Qur'an, and yet they were not guided. Nothing was missing from the message and nothing from its delivery. The verse does not say the Prophet ﷺ spoke too softly, or that the words were obscure. It locates the problem elsewhere.",
            "bn": "এই শ্রোতাদের যা শোনানো হয়েছিল, তাতে তাফসীরকারেরা কোনো ঘাটতি দেখেন না। ইবন কাসীর গুনে গুনে বলেন তাদের কানে কী পৌঁছেছিল: নবী ﷺ-এর সুন্দর কথা, মহান কুরআন, আর তাঁর বিশুদ্ধ ও প্রাঞ্জল বাণী, যা অন্তর, দেহ আর দ্বীন সবকিছুর উপকারে আসে। তিনি যোগ করেন, এতেই আছে বিরাট যথেষ্টতা। মুয়াসসার বলে, তারা তাঁর হক কথা শুনেছে, তাঁর কুরআন তিলাওয়াতও শুনেছে, তবু হিদায়াত পায়নি। বাণীতে কিছু কম ছিল না, পৌঁছে দেওয়াতেও না। আয়াত বলে না যে নবী ﷺ আস্তে বলেছিলেন বা কথাগুলো দুর্বোধ্য ছিল। সমস্যাটা আয়াত অন্য জায়গায় দেখায়।"
          },
          {
            "en": "As-Sa'di draws the line that explains how both things can be true. There is hearing a proof, and there is hearing that benefits. As for hearing the proof, he says, they heard that by which Allah's conclusive proof, al-hujjah al-balighah, stands against them. What was shut was the second kind. He calls it a great road among the roads of knowledge, now closed to them: the road of things heard that lead to good. So the verse does not deny that sound reached them. It denies that the sound did them any good.",
            "bn": "দুটো কথাই কীভাবে একসঙ্গে সত্য, সা'দী তার একটা সীমারেখা টেনে দেন। এক হলো প্রমাণ শোনা, আরেক হলো এমন শোনা যা উপকারে আসে। প্রমাণ শোনার কথা যদি বলেন, তিনি বলেন, তারা ততটুকু শুনেছিল যাতে তাদের বিরুদ্ধে আল্লাহর চূড়ান্ত প্রমাণ, আল-হুজ্জাতুল বালিগা, কায়েম হয়ে যায়। বন্ধ হয়েছিল দ্বিতীয়টা। একে তিনি বলেন জ্ঞানের পথগুলোর মধ্যে এক বিরাট পথ, যা তাদের জন্য বন্ধ হয়ে গেছে: কল্যাণের সঙ্গে জড়িত শোনা জিনিসের পথ। তাই আয়াত এ কথা অস্বীকার করে না যে আওয়াজ তাদের কানে গিয়েছিল। অস্বীকার করে এটুকু যে সেই আওয়াজ তাদের কোনো কাজে লেগেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening for a Stumble",
          "bn": "হোঁচট খোঁজার কান"
        },
        "p": [
          {
            "en": "Where, then, was the problem? As-Sa'di finds it in the manner of the listening. They listened to the Prophet ﷺ while he recited the revelation, he says, not seeking guidance but as a spectacle, in denial, and hunting for slips. That listening, he says, does its owners no good and gains them nothing. Then he draws the consequence with la jarama, no wonder: the door of tawfiq was shut against them, and they were denied the benefit of listening. In his account the order matters. The aim they brought to the recitation came first, and the closed door followed it.",
            "bn": "তাহলে সমস্যাটা কোথায়? সা'দী তা খুঁজে পান শোনার ধরনে। তিনি বলেন, নবী ﷺ যখন ওহি তিলাওয়াত করতেন, তারা শুনত ঠিকই, তবে পথের খোঁজে নয়। শুনত তামাশা দেখতে, মিথ্যা বলতে আর ভুল খুঁজে বেড়াতে। এমন শোনা, তাঁর ভাষায়, শ্রোতার কোনো উপকার করে না, কোনো কল্যাণও এনে দেয় না। তারপর 'লা জারামা', তাতে আর আশ্চর্য কী, বলে তিনি ফলটা টানেন: তাওফীকের দরজা তাদের জন্য বন্ধ হয়ে গেল, শোনার উপকার থেকে তারা বঞ্চিত হলো। তাঁর বর্ণনায় ক্রমটা গুরুত্বপূর্ণ। তিলাওয়াতের কাছে তারা যে উদ্দেশ্য নিয়ে এসেছিল, সেটা আগে। বন্ধ দরজা এসেছে তার পরে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi describe two hearings in one person. Al-Qurtubi says they listened with their outward selves, while their hearts kept nothing of the truth he spoke or the Qur'an he recited. Al-Baghawi says they listened with their outward ears and it did not benefit them, and he glosses the deaf of the question as deafness of the heart's hearing. Two other verses, 6:25 and 47:16, open with nearly the same words, wa minhum man yastami'u ilayka. In 47:16 such listeners leave and ask those given knowledge, what did he say just now? The words passed through them and left nothing.",
            "bn": "কুরতুবী আর বাগাভী একই মানুষের ভেতরে দুই রকম শোনার কথা বলেন। কুরতুবীর ভাষায়, তারা শুনত বাইরের অবয়ব দিয়ে, অথচ নবী ﷺ যে হক কথা বলতেন আর যে কুরআন পড়তেন, তার কিছুই তাদের অন্তরে ধরা থাকত না। বাগাভী বলেন, তারা শুনত বাইরের কান দিয়ে, আর সে শোনা তাদের কোনো কাজে আসত না। প্রশ্নের 'বধির' শব্দটির ব্যাখ্যায় তিনি বলেন, এখানে উদ্দেশ্য অন্তরের শোনা। আরও দুটি আয়াত, ৬:২৫ ও ৪৭:১৬, প্রায় একই কথায় শুরু হয়: ওয়া মিনহুম মান ইয়াসতামিউ ইলাইকা। ৪৭:১৬-তে এমন শ্রোতারা বেরিয়ে গিয়ে জ্ঞানপ্রাপ্তদের জিজ্ঞেস করে, এই মাত্র সে কী বলল? কথাগুলো তাদের ভেতর দিয়ে চলে গেছে, কিছুই রেখে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Deaf, and Not Reasoning",
          "bn": "বধির, তার উপর বোঝেও না"
        },
        "p": [
          {
            "en": "The verse ends with wa law kanu la ya'qilun, even though they do not reason. At-Tabari folds it into the hearing itself: even though they have no hearing with which they reason. As-Sa'di reads it as a step further. You cannot make the deaf hear, he says, those who do not take in speech even if you say it aloud, and above all when their reason is absent. If making a deaf man who does not grasp speech hear is impossible, he concludes, then for these deniers too it is out of reach to be made to hear with a hearing they benefit from.",
            "bn": "আয়াত শেষ হয় 'ওয়া লাও কানূ লা ইয়া'কিলূন' দিয়ে, যদিও তারা বোঝে না। তাবারী অংশটাকে শোনার সঙ্গেই জুড়ে দেন: যদিও তাদের এমন শ্রবণশক্তি নেই যা দিয়ে তারা বোঝে। সা'দী একে পড়েন আরও এক ধাপ হিসেবে। তিনি বলেন, বধিরকে তুমি শোনাতে পারো না, যারা কথা কানে নেয় না, জোরে বললেও না। আর বিশেষ করে তখন, যখন তাদের বুদ্ধিই নেই। যে বধির কথা বোঝেই না, তাকে শোনানো যখন অসম্ভব, তখন এই অস্বীকারকারীদেরও এমনভাবে শোনানো যায় না, যাতে তারা উপকার পায়। এই তাঁর সিদ্ধান্ত।"
          },
          {
            "en": "The Muyassar joins the two in one clause: they are deaf to hearing the truth, and they do not understand it. The pairing of hearing with reasoning recurs elsewhere in the Qur'an, quoted here from the mushaf rather than from the commentators on this verse. In 67:10 the people of the Blaze say: had we been listening or reasoning, we would not be among them. 8:22 calls the worst of creatures before Allah the deaf and dumb who do not reason, and 8:21 warns the believers not to be like those who said, we have heard, while they do not hear.",
            "bn": "মুয়াসসার দুই কথাকে একটা বাক্যে বাঁধে: হক শোনার ব্যাপারে তারা বধির, আর তা তারা বোঝেও না। শোনা আর বোঝার এই জুটি কুরআনের আরও জায়গায় ফিরে আসে। আয়াতগুলো এখানে সরাসরি মুসহাফ থেকে আনা, এ আয়াতের তাফসীরকারেরা এগুলো উল্লেখ করেননি। ৬৭:১০-এ জাহান্নামের বাসিন্দারা বলবে: আমরা যদি শুনতাম অথবা বুঝতাম, তাহলে আজ এদের দলে থাকতাম না। ৮:২২ আল্লাহর কাছে সবচেয়ে নিকৃষ্ট জীব বলে তাদের, যারা বধির, বোবা, কিছুই বোঝে না। আর ৮:২১ মুমিনদের সাবধান করে, তোমরা তাদের মতো হয়ো না, যারা বলেছিল আমরা শুনলাম, অথচ তারা শোনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Not in a Speaker's Hand",
          "bn": "বক্তার হাতে যা নেই"
        },
        "p": [
          {
            "en": "At-Tabari says what the question is for. It is an announcement from Allah to His servants that tawfiq, the enabling to faith in Him, is in His hand and with no one besides Him. Then he has Allah address the Prophet ﷺ: just as you cannot make hear someone whom I have deprived of hearing, so you cannot make a heart understand My command and My prohibition when I have deprived it of that understanding, because I have sealed it so that it will not believe. Al-Qurtubi likewise ties the deafness to the seal and stamp upon their hearts.",
            "bn": "প্রশ্নটা কেন, তাবারী তা বলে দেন। এটা আল্লাহর পক্ষ থেকে তাঁর বান্দাদের জানিয়ে দেওয়া যে তাঁর উপর ঈমান আনার তাওফীক তাঁরই হাতে, আর কারও হাতে নয়। তারপর তিনি নবী ﷺ-এর প্রতি আল্লাহর কথা এভাবে তুলে ধরেন: যার শোনার শক্তি আমি কেড়ে নিয়েছি, তাকে তুমি যেমন শোনাতে পারো না, তেমনি যে অন্তর থেকে আমি আমার আদেশ-নিষেধ বোঝার শক্তি কেড়ে নিয়েছি, তাকেও তুমি তা বোঝাতে পারো না। কারণ আমি তাতে মোহর মেরে দিয়েছি, সে ঈমান আনবে না। কুরতুবীও বধিরতাকে বেঁধে দেন তাদের অন্তরের উপর পড়া মোহর আর ছাপের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi adds, on the twin verse, that Allah informs us no one believes except by His tawfiq and guidance, and he reads this as an answer to a group who held otherwise. Ibn Kathir puts it in two short clauses: that is not up to you, nor up to them, so you cannot guide them unless Allah wills. The Muyassar repeats the exception: unless Allah wills their guidance. As-Sa'di's order from the previous section stands beside all this. The commentators keep both statements, the listeners' own aim and Allah's hand over hearts, and this article adds nothing to them about decree.",
            "bn": "জোড়া আয়াতের আলোচনায় কুরতুবী যোগ করেন, আল্লাহ জানিয়ে দিচ্ছেন যে তাঁর তাওফীক আর হিদায়াত ছাড়া কেউ ঈমান আনে না। এর ভিন্ন মত পোষণকারী এক দলের জবাব হিসেবে তিনি একে পড়েন। ইবন কাসীর ব্যাপারটা বলেন দুটি ছোট বাক্যে: এটা নবী ﷺ-এর হাতেও নয়, তাদের হাতেও নয়। তাই আল্লাহ না চাইলে তিনি তাদের হিদায়াত দিতে পারবেন না। মুয়াসসারও একই ব্যতিক্রম রাখে: যদি না আল্লাহ তাদের হিদায়াত চান। আগের অংশে সা'দী যে ক্রম দেখিয়েছেন, সেটাও এর পাশেই দাঁড়িয়ে থাকে। তাফসীরকারেরা দুটো কথাই রাখেন, শ্রোতার নিজের উদ্দেশ্য আর অন্তরের উপর আল্লাহর হাত। তাকদীর নিয়ে এ লেখা তাঁদের কথার সঙ্গে কিছু যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Weight Lifted From Him",
          "bn": "তাঁর কাঁধ থেকে নামানো ভার"
        },
        "p": [
          {
            "en": "Three commentators say outright, on the twin verse, what this pair is for. At-Tabari calls it tasliyah from Allah for His Prophet ﷺ over a group of his people who disbelieved in him, turned their backs and denied, and a ta'ziyah, a consoling, about them. With it, he says, came a command to lift his hope of their turning to faith. Al-Qurtubi writes that the intended meaning is consolation for the Prophet ﷺ. Al-Baghawi calls it a consolation from Allah to His Prophet ﷺ, and like al-Qurtubi he speaks of hearing and sight together.",
            "bn": "জোড়া আয়াতের আলোচনায় তিনজন তাফসীরকার খোলাখুলি বলেন, এই আয়াত দুটির উদ্দেশ্য কী। তাবারী একে বলেন আল্লাহর পক্ষ থেকে তাঁর নবী ﷺ-এর জন্য তাসলিয়া, প্রবোধ। তাঁর কওমের যে দলটি তাঁকে অস্বীকার করেছিল, পিঠ ফিরিয়ে চলে গিয়েছিল আর মিথ্যা বলেছিল, তাদের ব্যাপারে এটা তা'যিয়া, সান্ত্বনা। তিনি বলেন, এর সঙ্গে ছিল একটা নির্দেশও: তারা ঈমানে ফিরবে, এ আশা তিনি যেন তুলে নেন। কুরতুবী লেখেন, উদ্দেশ্য নবী ﷺ-কে সান্ত্বনা দেওয়া। বাগাভীও একে বলেন আল্লাহর পক্ষ থেকে তাঁর নবী ﷺ-এর জন্য সান্ত্বনা। কুরতুবীর মতো তিনিও শোনা আর দেখার কথা একসঙ্গে বলেন।"
          },
          {
            "en": "The twin verse, 10:43, does for looking what ours does for listening: some look at you, but can you guide the blind, even though they do not see? As-Sa'di calls it the second road closed to them, and draws from it that looking at the Prophet's ﷺ conduct, character and deeds is among the greatest proofs of his truthfulness. Al-Baghawi's consolation names both roads in one sentence: you cannot make hear someone I have deprived of hearing, nor guide someone I have deprived of sight, nor enable to faith someone I have judged will not believe.",
            "bn": "জোড়া আয়াত ১০:৪৩ দেখার বেলায় তা-ই করে, যা আমাদের আয়াত করে শোনার বেলায়: কেউ কেউ তোমার দিকে তাকায়, কিন্তু তুমি কি অন্ধকে পথ দেখাবে, তারা না দেখলেও? সা'দী একে বলেন তাদের সামনে বন্ধ হয়ে যাওয়া দ্বিতীয় পথ। তিনি এখান থেকে এ কথাও বের করেন যে নবী ﷺ-এর চালচলন, চরিত্র আর আমলের দিকে তাকানো তাঁর সত্যবাদিতার সবচেয়ে বড় প্রমাণগুলোর একটি। বাগাভীর সান্ত্বনাবাক্যে দুই পথের কথাই এক বাক্যে আছে: যার শোনার শক্তি আমি কেড়ে নিয়েছি, তাকে তুমি শোনাতে পারো না। যার দৃষ্টি কেড়ে নিয়েছি, তাকে পথ দেখাতে পারো না। আর যার ব্যাপারে আমি ফয়সালা দিয়েছি সে ঈমান আনবে না, তাকে ঈমানের তাওফীক দিতে পারো না।"
          },
          {
            "en": "The verse describes those hearers, in that setting, around the Prophet ﷺ, and it licenses nothing against any living person or community. It gives no one today the right to call a listener deaf, or to stop speaking kindly because a hearer seems closed. What it lifted from the Prophet ﷺ was the weight of results, not the duty of the message; 10:41 had just told him what to say to those who denied. No fetched tafsir attaches a hadith to this verse, and al-Qurtubi's unattributed remark on the twin verse about whom it concerned is not used here.",
            "bn": "আয়াতটি নবী ﷺ-এর চারপাশের সেই পরিবেশের সেই শ্রোতাদের বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই। আজ কেউ এ আয়াত দেখিয়ে কোনো শ্রোতাকে বধির বলতে পারে না। শ্রোতাকে বন্ধ মনে হলেও নরম কথা বলা থামিয়ে দেওয়ার অনুমতিও এতে নেই। নবী ﷺ-এর কাঁধ থেকে আয়াত নামিয়েছে ফলাফলের ভার, বাণী পৌঁছানোর দায়িত্ব নয়। যারা অস্বীকার করে তাদের কী বলতে হবে, ১০:৪১ তো ঠিক আগেই তাঁকে বলে দিয়েছে। যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। জোড়া আয়াত কাদের নিয়ে, সে বিষয়ে কুরতুবীর সূত্রহীন একটি মন্তব্যও এখানে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Listener Who Follows the Best",
          "bn": "যে শোনে, আর উত্তমটা মানে"
        },
        "p": [
          {
            "en": "The same verb appears elsewhere for listeners whose listening did them good. 39:18 describes those who listen to the word, yastami'una al-qawl, and follow the best of it: those are the ones Allah has guided, and those are the people of understanding. 50:37 says that in what came before is a reminder for whoever has a heart, or gives ear while he is present. The ears in 10:42 and in 39:18 heard the same kind of speech. Read with as-Sa'di's comment on 10:42, the difference lies in what each listener came for; 50:37 adds whether he was present.",
            "bn": "একই ক্রিয়া কুরআনে অন্য শ্রোতাদের জন্যও এসেছে, যাদের শোনা তাদের উপকারে লেগেছিল। ৩৯:১৮ তাদের কথা বলে, যারা কথা মন দিয়ে শোনে, 'ইয়াসতামিঊনাল কাওল', আর তার উত্তমটা মেনে চলে। এরাই তারা, যাদের আল্লাহ হিদায়াত দিয়েছেন, এরাই বুদ্ধিমান। ৫০:৩৭ বলে, আগে যা বলা হলো তাতে উপদেশ আছে তার জন্য, যার অন্তর আছে, কিংবা যে হাজির মন নিয়ে কান পাতে। ১০:৪২-এর কান আর ৩৯:১৮-এর কান একই রকম কথা শুনেছিল। ১০:৪২-এ সা'দীর ব্যাখ্যার আলোয় পড়লে তফাতটা অন্যখানে: কে কী খুঁজতে এসেছিল। আর ৫০:৩৭ যোগ করে, শোনার সময় সে হাজির ছিল কি না।"
          },
          {
            "en": "A reader can take that home without accusing anyone. A person can hear the Qur'an for years and receive only the first of as-Sa'di's two hearings, the proof, without the second, the benefit. 8:23 says that had Allah known any good in them, He would have made them hear. So the remedy the verse points to is twofold: bring the aim of a seeker to every recitation, and ask Him who gives hearing for the hearing that benefits. And for those we love who will not listen, keep speaking, and leave their hearts where the verse leaves them.",
            "bn": "কাউকে দোষ না দিয়েও পাঠক কথাটা নিজের ঘরে নিয়ে যেতে পারেন। কেউ বছরের পর বছর কুরআন শুনেও সা'দীর বলা দুই শোনার শুধু প্রথমটা পেতে পারেন, অর্থাৎ প্রমাণ। দ্বিতীয়টা, উপকার, থেকে যেতে পারে অধরা। ৮:২৩ বলে, আল্লাহ যদি তাদের মধ্যে কোনো কল্যাণ আছে বলে জানতেন, তবে তাদের শোনাতেন। তাই আয়াত যে প্রতিকারের দিকে ইশারা করে, তার দুই দিক। প্রতিটি তিলাওয়াতের কাছে আসুন সত্য-সন্ধানীর উদ্দেশ্য নিয়ে। আর যিনি শোনার শক্তি দেন, তাঁর কাছে চান সেই শোনা, যা উপকারে আসে। প্রিয় যারা শুনতে চায় না, তাদের বলে যান, আর তাদের অন্তর রেখে দিন সেখানে, যেখানে আয়াত রেখেছে।"
          }
        ]
      }
    ]
  },
  "10:44": {
    "sections": [
      {
        "h": {
          "en": "Listening Like Spectators",
          "bn": "তামাশা দেখার মতো শোনা"
        },
        "p": [
          {
            "en": "The verse follows two verses about two kinds of hearer around the Prophet ﷺ. In 10:42, wa minhum man yastami'una ilayka: and among them are those who listen to you, but can you make the deaf hear, even though they do not reason? 10:43 repeats the shape for sight: among them are those who look at you, but can you guide the blind, even though they do not see? At-Tabari identifies them as the mushrikun of the Prophet's own people. As-Sa'di says they listened while the revelation was recited, not to be guided but as spectators, deniers and seekers of slips.",
            "bn": "এ আয়াতের ঠিক আগের দুই আয়াতে নবী ﷺ-এর চারপাশের দুই ধরনের শ্রোতার কথা আছে। ১০:৪২ বলে, তাদের কেউ কেউ তোমার কথা কান পেতে শোনে, কিন্তু তুমি কি বধিরকে শোনাতে পারবে, যদিও তারা বোঝে না? ১০:৪৩ একই ছাঁচে দৃষ্টির কথা বলে: কেউ কেউ তোমার দিকে তাকায়, কিন্তু তুমি কি অন্ধকে পথ দেখাতে পারবে, যদিও তারা দেখে না? তাবারী বলেন, এরা নবী ﷺ-এর নিজের কওমের মুশরিকরা। সা'দী বলেন, ওহি তিলাওয়াতের সময় তারা শুনত ঠিকই, তবে হিদায়াতের খোঁজে নয়। শুনত তামাশা দেখতে, মিথ্যা বলতে আর ভুল ধরতে।"
          },
          {
            "en": "Al-Qurtubi says they listened with their outward selves while their hearts kept nothing of the truth he recited, and he notes a detail of grammar: yastami'una is plural, following the meaning of man, while yanzuru is singular, following its form. Ibn Kathir describes what was before their eyes: the Prophet's ﷺ composure, bearing and great character, a clear sign of prophethood to people of insight. Believers looked at him with reverence, he says, and disbelievers with contempt, and he cites 25:41. The verses describe those hearers in that setting and license nothing against any living person or community.",
            "bn": "কুরতুবীর ভাষায়, তারা শুনত বাইরের কান দিয়ে, অথচ নবী ﷺ যে হক কথা বলতেন আর যে কুরআন পড়তেন, তার কিছুই তাদের অন্তরে থাকত না। ব্যাকরণের একটা খুঁটিনাটিও তিনি দেখান। ইয়াসতামিঊনা বহুবচন, কারণ তা 'মান' শব্দের অর্থের অনুসারী। আর ইয়ানযুরু একবচন, কারণ তা শব্দটির গঠনের অনুসারী। ইবন কাসীর বলেন, তাদের চোখের সামনে ছিল নবী ﷺ-এর ধীরস্থির ভাব, সুন্দর চালচলন আর মহান চরিত্র। অন্তর্দৃষ্টি যার আছে, তার কাছে এ-ই নবুওয়াতের স্পষ্ট প্রমাণ। মুমিনরা তাঁর দিকে তাকাত সম্মানের চোখে, কাফিররা তাচ্ছিল্যের চোখে। এখানে তিনি ২৫:৪১ উদ্ধৃত করেন। আয়াত দুটি সেই পরিবেশের সেই শ্রোতাদের বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু বলার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Sentence Follows",
          "bn": "বাক্যটি কেন এখানে আসে"
        },
        "p": [
          {
            "en": "At-Tabari reads 10:42 and 10:43 as consolation for the Prophet ﷺ over those of his people who disbelieved and turned away, and as a command to give up hoping they would turn to faith. In 10:42 he paraphrases the question as Allah's own: is it you who create hearing for them, or I? Al-Qurtubi says the same: as you cannot make one deprived of hearing hear, or create sight for the blind, you cannot bring these people to faith. That leaves a question about fairness, and the commentators read 10:44 as its answer.",
            "bn": "তাবারীর মতে ১০:৪২ ও ১০:৪৩ নবী ﷺ-এর জন্য সান্ত্বনা। তাঁর কওমের যারা কুফর করে মুখ ফিরিয়ে নিয়েছিল, তাদের ব্যাপারে এ আয়াত তাঁকে প্রবোধ দেয়। সঙ্গে নির্দেশ দেয়, তারা ঈমানে ফিরবে, এই আশা তিনি যেন ছেড়ে দেন। ১০:৪২-এর প্রশ্নটিকে তাবারী আল্লাহর জবানিতে খুলে বলেন: তাদের শ্রবণশক্তি কি তুমি সৃষ্টি করো, না আমি? কুরতুবীও একই কথা বলেন। যার শোনার ক্ষমতা কেড়ে নেওয়া হয়েছে, তাকে তুমি শোনাতে পারো না। অন্ধের জন্য চোখ বানাতে পারো না। তেমনি এদেরকেও ঈমানে আনতে পারো না। এতে ন্যায়বিচার নিয়ে একটা প্রশ্ন জাগে। তাফসীরকারেরা ১০:৪৪-কে সেই প্রশ্নেরই জবাব হিসেবে পড়েন।"
          },
          {
            "en": "Al-Qurtubi opens his comment by saying that, having mentioned the people of wretchedness, ahl ash-shaqa', Allah mentioned that He had not wronged them. Ibn Kathir introduces the verse with wa li-hadha, and that is why He said, after writing at the end of his comment on 10:43 that Allah wrongs no one in anything, though He guided some by it and led others away from faith. At-Tabari calls the verse an announcement to the Prophet ﷺ and the believers: Allah did not strip these people of faith as a first act of His own, with no prior offence from them.",
            "bn": "কুরতুবী তাঁর আলোচনা শুরু করেন এভাবে: হতভাগাদের, অর্থাৎ আহলুশ শাকার কথা বলার পর আল্লাহ জানিয়ে দিলেন, তিনি তাদের উপর যুলম করেননি। ইবন কাসীর ১০:৪৩-এর আলোচনার শেষে লেখেন, আল্লাহ কারও উপর কোনো যুলম করেন না, যদিও এর দ্বারা তিনি কাউকে হিদায়াত দিয়েছেন আর কাউকে ঈমান থেকে দূরে সরিয়ে দিয়েছেন। তারপর আয়াতটি আনেন 'ওয়া লিহাযা' বলে, অর্থাৎ এ কারণেই তিনি বলেছেন। তাবারীর মতে আয়াতটি নবী ﷺ ও মুমিনদের জন্য একটা ঘোষণা। কোনো আগের অপরাধ ছাড়া, নিজের দিক থেকে প্রথমেই আল্লাহ এদের ঈমান কেড়ে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Thing Altered",
          "bn": "একচুলও কমবেশি নয়"
        },
        "p": [
          {
            "en": "Inna Allaha la yazlimu an-nasa shay'an: indeed, Allah does not wrong the people at all. The app's word-by-word gloss gives shay'an as \"(in) anything\"; the app's English translation says \"at all\", and Ibn Kathir's abridged English \"in aught\". The Muyassar and as-Sa'di give the same concrete sense of what the denial covers: He does not add to people's bad deeds, and He does not take away from their good deeds. At-Tabari puts it as a rule of conduct: Allah does not do to His creation what they do not deserve from Him.",
            "bn": "ইন্নাল্লাহা লা ইয়াযলিমুন নাসা শাইআন: নিশ্চয়ই আল্লাহ মানুষের উপর বিন্দুমাত্র যুলম করেন না। অ্যাপের শব্দে শব্দে অর্থে শাইআন-এর বাংলা 'কিছুমাত্রও', ইংরেজি '(in) anything'। অ্যাপের ইংরেজি অনুবাদে আছে 'at all', আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে 'in aught'। এই না-বাচক কথা ঠিক কী কী ঢেকে রাখে, মুয়াসসার আর সা'দী তা একই ভাষায় বলেন: তিনি মানুষের গুনাহর পাল্লায় কিছু বাড়ান না, নেকির পাল্লা থেকেও কিছু কমান না। তাবারী একে নিয়মের আকারে বলেন: সৃষ্টির সঙ্গে আল্লাহ এমন আচরণ করেন না, যার যোগ্য তারা নয়।"
          },
          {
            "en": "At-Tabari continues: He punishes them only for their disobedience to Him, and torments them only for their disbelief in Him. Al-Baghawi gives the reason in a single line, that in all His acts Allah is mutafaddil, giving beyond what is owed, and 'adil, just. Al-Qurtubi says of Him likewise that He is just in all His acts. Between them the fetched commentators give the first half two concrete senses: the record of deeds is never altered against anyone, and the cause of any punishment is always the punished person's own act, never an injustice from above.",
            "bn": "তাবারী আরও বলেন, তিনি শাস্তি দেন কেবল তাঁর নাফরমানির জন্য, আযাব দেন কেবল তাঁর সঙ্গে কুফরির জন্য। বাগাভী কারণটা এক লাইনে বলে দেন: নিজের সব কাজে আল্লাহ মুতাফাদ্দিল, অর্থাৎ প্রাপ্যের চেয়ে বেশি দেন, আর আদিল, অর্থাৎ ন্যায়বান। কুরতুবীও বলেন, নিজের সব কাজে তিনি ন্যায়বান। এই তাফসীরগুলো মিলিয়ে পড়লে আয়াতের প্রথম অর্ধেকে দুটি সোজা কথা পাওয়া যায়। এক, কারও আমলনামা তার বিরুদ্ধে কখনো বদলানো হয় না। দুই, যে শাস্তি পায়, তার শাস্তির কারণ সবসময় তার নিজের কাজ। উপর থেকে আসা কোনো অবিচার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Means They Named",
          "bn": "নিজের উপর যুলমের উপায়"
        },
        "p": [
          {
            "en": "Wa lakinna an-nasa anfusahum yazlimun: but it is the people who wrong themselves. The commentators name the means. Al-Qurtubi and the Muyassar use nearly the same three terms: by disbelief, by disobedience, and by opposing the command of their Creator, which the Muyassar spells out as Allah's command and His prohibition. Al-Baghawi gives the first two, kufr and ma'siyah. At-Tabari puts it as earning: the people are the ones who wrong themselves, by committing what brings down on them Allah's anger and His displeasure.",
            "bn": "ওয়া লাকিন্নান নাসা আনফুসাহুম ইয়াযলিমূন: কিন্তু মানুষ নিজেরাই নিজেদের উপর যুলম করে। কীভাবে করে, তাফসীরকারেরা তা নাম ধরে বলেন। কুরতুবী আর মুয়াসসার প্রায় একই তিনটি কথা বলেন: কুফর দিয়ে, নাফরমানি দিয়ে, আর স্রষ্টার হুকুমের বিরোধিতা করে। মুয়াসসার শেষেরটা খুলে বলেন, আল্লাহর আদেশ ও নিষেধ অমান্য করা। বাগাভী প্রথম দুটির কথা বলেন, কুফর আর মাসিয়াত। তাবারী বলেন উপার্জনের ভাষায়: মানুষ এমন অপরাধ করে বসে, যার ফলে আল্লাহর ক্রোধ আর অসন্তুষ্টি তাদের উপর নেমে আসে। এভাবেই তারা নিজেদের উপর যুলম করে।"
          },
          {
            "en": "As-Sa'di describes the same thing as a sequence. The truth comes to them and they do not accept it; then, after that, Allah punishes them by sealing their hearts and setting a seal on their hearing and their sight. On 10:42 he says that because they listened that way, the door of tawfiq was shut to them and they were denied the benefit of listening, though they heard enough for Allah's conclusive proof to stand against them. On 10:43 he names the second road, looking, and asks: when minds, hearing and sight, the roads to knowledge, are corrupted, where is the road to the truth?",
            "bn": "সা'দী একই কথা বলেন ধাপে ধাপে। হক তাদের কাছে আসে, তারা তা কবুল করে না। তারপর আল্লাহ শাস্তি হিসেবে তাদের অন্তরে মোহর মেরে দেন, তাদের কান আর চোখের উপরও মোহর এঁটে দেন। ১০:৪২-এর আলোচনায় তিনি বলেন, তারা ওভাবে শুনত বলেই তাওফীকের দরজা তাদের জন্য বন্ধ হয়ে যায়, শোনার উপকার থেকে তারা বঞ্চিত হয়। তবু আল্লাহর অকাট্য প্রমাণ তাদের বিরুদ্ধে দাঁড়ানোর মতো যথেষ্ট কথা তারা শুনেছিল। ১০:৪৩-এ তিনি দ্বিতীয় পথের কথা বলেন, দেখার পথ। তারপর প্রশ্ন রাখেন: বুদ্ধি, কান আর চোখই তো জ্ঞানে পৌঁছানোর পথ। এগুলোই যখন নষ্ট হয়ে যায়, তখন হকে পৌঁছানোর পথ আর কোথায়?"
          }
        ]
      },
      {
        "h": {
          "en": "Stripped Because It Was Earned",
          "bn": "অর্জিত বলেই বঞ্চিত"
        },
        "p": [
          {
            "en": "At-Tabari's comment on 10:44 is the most explicit of the fetched texts on how the verse connects to the two before it. It informs the Prophet ﷺ, he says, that Allah did not strip these people of faith as a first act from Him, with no earlier crime on their part. He stripped them of it because they had come to deserve its loss, for sins they had earned, so that their Lord's word came true against them and He sealed their hearts. On 10:42 at-Tabari has Allah say of such a heart: I have sealed it, that it will not believe.",
            "bn": "১০:৪৪ আগের দুই আয়াতের সঙ্গে কীভাবে যুক্ত, সংগৃহীত তাফসীরগুলোর মধ্যে তাবারী তা সবচেয়ে খোলাখুলি বলেন। তাঁর মতে আয়াতটি নবী ﷺ-কে জানিয়ে দেয়, এদের আগের কোনো অপরাধ ছাড়া আল্লাহ নিজে থেকে প্রথমেই এদের ঈমান কেড়ে নেননি। কেড়ে নিয়েছেন, কারণ নিজেদের অর্জিত গুনাহর দরুন তারা তা হারানোর যোগ্য হয়ে গিয়েছিল। ফলে তাদের রবের কথা তাদের উপর সত্য হলো, আর তিনি তাদের অন্তরে মোহর মেরে দিলেন। ১০:৪২-এর আলোচনায় তাবারী এমন অন্তর সম্পর্কে আল্লাহর জবানিতে বলেন: আমি এর উপর মোহর মেরেছি যে, এটা ঈমান আনবে না।"
          },
          {
            "en": "Read this way, the deafness of 10:42 and the blindness of 10:43 are not the starting point in at-Tabari's account or in as-Sa'di's. Something comes first: the truth arrives, it is refused, sins are earned, and the seal follows as their consequence. The verse's two halves sit in that order. Allah's part is a punishment the people deserved; the people's part is the act that drew it. Both commentators keep the seal as Allah's act and the cause as the people's own, and they leave both statements standing side by side.",
            "bn": "এভাবে পড়লে তাবারী আর সা'দী কারও বর্ণনাতেই ১০:৪২-এর বধিরতা আর ১০:৪৩-এর অন্ধত্ব শুরুর বিন্দু নয়। তার আগে কিছু ঘটে গেছে। হক এসেছে, তারা তা ফিরিয়ে দিয়েছে, গুনাহ কামিয়েছে। মোহর এসেছে তার পরিণাম হিসেবে। আয়াতের দুই অর্ধেকও এই ক্রমেই সাজানো। আল্লাহর দিক থেকে যা, তা এমন শাস্তি যার যোগ্য তারা নিজেরাই হয়েছিল। মানুষের দিক থেকে যা, তা সেই কাজ যা শাস্তিটা ডেকে এনেছে। দুই তাফসীরকারই মোহরকে আল্লাহর কাজ বলেন, আর কারণকে মানুষের নিজের কাজ। দুটো কথাই তাঁরা পাশাপাশি রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Disposal Within His Dominion",
          "bn": "নিজ রাজত্বে তাঁর ইখতিয়ার"
        },
        "p": [
          {
            "en": "Al-Qurtubi and Ibn Kathir give a second explanation, resting on Allah's ownership. Al-Qurtubi says that decreeing wretchedness for them, and taking away the hearing and sight of the heart, is not injustice from Him, because it is His disposal of His own dominion as He wills, and He is just in all His acts. Ibn Kathir writes that by it Allah guided whom He guided, opened blind eyes, deaf ears and covered hearts, and led others away from faith; He is the Judge who disposes in His dominion as He wills.",
            "bn": "কুরতুবী আর ইবন কাসীর আরেকটি ব্যাখ্যা দেন, যার ভিত্তি আল্লাহর মালিকানা। কুরতুবী বলেন, তাদের জন্য দুর্ভাগ্য নির্ধারণ করা, আর অন্তরের শোনা ও দেখার ক্ষমতা কেড়ে নেওয়া তাঁর দিক থেকে যুলম নয়। কারণ এ তাঁর নিজের রাজত্বে তাঁর ইচ্ছামতো ইখতিয়ার খাটানো, আর নিজের সব কাজে তিনি ন্যায়বান। ইবন কাসীর লেখেন, এর দ্বারা আল্লাহ যাকে হিদায়াত দেওয়ার দিয়েছেন। অন্ধ চোখ খুলে দিয়েছেন, বধির কান খুলে দিয়েছেন, পর্দাঢাকা অন্তর খুলে দিয়েছেন। আবার অন্যদের ঈমান থেকে দূরে সরিয়ে দিয়েছেন। তিনিই বিচারক, নিজের রাজত্বে যা চান তা-ই করেন।"
          },
          {
            "en": "Ibn Kathir then uses the words of 21:23, He is not asked about what He does, while they are asked, and gives the grounds as His knowledge, His wisdom and His justice. So two explanations sit side by side in the fetched texts. At-Tabari and as-Sa'di stress the people's prior refusal and sins; al-Qurtubi and Ibn Kathir stress the Owner's right over what He owns, and al-Qurtubi still names the people's own disbelief in the second half. This article does not weigh one against the other, and it adds nothing to what they say about decree.",
            "bn": "এরপর ইবন কাসীর ২১:২৩ আয়াতের ভাষা ব্যবহার করেন: তিনি যা করেন সে বিষয়ে তাঁকে প্রশ্ন করা হবে না, বরং তাদেরকেই প্রশ্ন করা হবে। এর কারণ হিসেবে তিনি বলেন তাঁর জ্ঞান, তাঁর হিকমত আর তাঁর ন্যায়বিচারের কথা। সংগৃহীত তাফসীরে তাই দুটি ব্যাখ্যা পাশাপাশি আছে। তাবারী আর সা'দী জোর দেন মানুষের আগের অস্বীকার আর গুনাহর উপর। কুরতুবী আর ইবন কাসীর জোর দেন নিজের মালিকানার উপর মালিকের অধিকারে। তবে আয়াতের দ্বিতীয় অর্ধেকে কুরতুবীও মানুষের নিজের কুফরের কথা বলেন। এই লেখা একটিকে আরেকটির উপর প্রাধান্য দেয় না। তাকদীর নিয়ে তাঁরা যা বলেছেন, তার বাইরে কিছু যোগও করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lakinna, or Lakini",
          "bn": "লাকিন্না, নাকি লাকিনি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a difference of reading in the second half. Hamzah and al-Kisa'i read wa lakini, with the nun light, and an-nasu in the nominative; the printed text reads wa lakinna, with the nun doubled, and an-nasa in the accusative. In both readings the people are the ones who wrong themselves. What differs is the particle's grammar. The doubled form, an-Nahhas explains in al-Qurtubi's quotation, is inna with a lam and a kaf added and made into one particle, so it puts its noun in the accusative as inna does.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেকে কুরতুবী একটি কিরাআতের পার্থক্য উল্লেখ করেন। হামযা ও কিসাঈ পড়েন 'ওয়া লাকিনিন নাসু', নূন হালকা আর নাস শব্দে পেশ। ছাপা মুসহাফে আছে 'ওয়া লাকিন্নান নাসা', নূনে তাশদীদ আর নাস শব্দে যবর। দুই কিরাআতেই নিজেদের উপর যুলম করে মানুষই। পার্থক্য কেবল অব্যয়টির ব্যাকরণে। কুরতুবী নাহহাসের যে ব্যাখ্যা উদ্ধৃত করেন, তাতে আছে, তাশদীদওয়ালা রূপটি আসলে 'ইন্না', যার সঙ্গে লাম আর কাফ জুড়ে একটি অব্যয় বানানো হয়েছে। তাই ইন্নার মতোই এটি পরের বিশেষ্যকে যবর দেয়।"
          },
          {
            "en": "An-Nahhas, as al-Qurtubi quotes him, reports a pattern that a group of grammarians, al-Farra' among them, claimed: when the Arabs say lakin with a waw before it, they prefer the doubled form, and without the waw they prefer the light one. The reason given is that without the waw the word resembles bal, so they lightened it to make what follows it like what follows bal; with the waw it no longer resembles bal, so they doubled it. He cites a half-line of poetry, wa lakinnani min hubbiha la-'amidu, but I, from love of her, am stricken, where the lam appears because the particle is inna.",
            "bn": "কুরতুবীর উদ্ধৃতিতে নাহহাস জানান, ফাররাসহ একদল ব্যাকরণবিদ একটা নিয়মের দাবি করেছেন। আরবরা 'লাকিন'-এর আগে ওয়াও বসালে তাশদীদওয়ালা রূপ পছন্দ করে, আর ওয়াও না থাকলে হালকা রূপ। কারণ হিসেবে বলা হয়, ওয়াও ছাড়া শব্দটি দেখতে 'বাল'-এর মতো। তাই তারা একে হালকা করে, যাতে এর পরের অংশ 'বাল'-এর পরের অংশের মতো হয়। ওয়াও থাকলে আর 'বাল'-এর মতো থাকে না, তাই তারা তাশদীদ দেয়। প্রমাণ হিসেবে তিনি কবিতার একটি চরণাংশ আনেন: 'ওয়া লাকিন্ননী মিন হুব্বিহা লা-আমীদু', কিন্তু তার ভালোবাসায় আমি কাতর। এখানে লাম এসেছে, কারণ অব্যয়টি আসলে ইন্না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden Upon Himself",
          "bn": "নিজের উপর হারাম করেছেন"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a hadith qudsi to the verse and credits the full text to Muslim. Muslim's Sahih (2577) has it from Abu Dharr (RA), from the Prophet ﷺ, relating from Allah. It is a long hadith; the opening and closing lines Ibn Kathir quotes read, in Muslim's wording: \"O My servants, I have forbidden oppression for Myself and have made it forbidden amongst you, so do not oppress one another... O My servants, it is but your deeds that I record for you and then recompense you for. So let him who finds good, praise Allah, and let him who finds other than that blame no one but himself.\"",
            "bn": "ইবন কাসীর আয়াতটির সঙ্গে একটি হাদীসে কুদসী যুক্ত করেন এবং বলেন, পুরো হাদীসটি মুসলিম বর্ণনা করেছেন। সহীহ মুসলিমে (২৫৭৭) হাদীসটি আবু যার (রাঃ) থেকে বর্ণিত। তিনি নবী ﷺ থেকে বর্ণনা করেন, আর নবী ﷺ বর্ণনা করেন আল্লাহ থেকে। হাদীসটি দীর্ঘ। ইবন কাসীর এর শুরু আর শেষের যে অংশ উদ্ধৃত করেছেন, মুসলিমের ভাষায় তা এই: 'হে আমার বান্দারা, আমি নিজের উপর যুলম হারাম করেছি, আর তোমাদের মধ্যেও তা হারাম করেছি। অতএব তোমরা একে অপরের উপর যুলম করো না... হে আমার বান্দারা, এ তো তোমাদেরই আমল, যা আমি তোমাদের জন্য গুনে রাখি, তারপর তার পুরো প্রতিদান দিই। কাজেই যে কল্যাণ পায়, সে যেন আল্লাহর প্রশংসা করে। আর যে অন্য কিছু পায়, সে যেন নিজেকে ছাড়া আর কাউকে দোষ না দেয়।'"
          },
          {
            "en": "Muslim places it in his Sahih, which is its grading, and he adds a second chain, through Abu Asma', whose wording has Allah say He has made oppression unlawful for Himself and for His servants. Between the two lines Ibn Kathir quotes stand others in Muslim's text, among them: all of you are astray except those I have guided, so seek guidance of Me and I shall guide you. Sa'id, a narrator in the chain, reports that Abu Idris al-Khawlani knelt upon his knees whenever he narrated it. Ibn Kathir sets the hadith beside the verse; its last line places blame where the verse's second half places the wrong.",
            "bn": "মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন, এটাই এর মান। আবু আসমার সূত্রে তিনি আরেকটি সনদও আনেন, যার ভাষায় আল্লাহ বলেন, তিনি যুলমকে নিজের জন্য আর নিজের বান্দাদের জন্য হারাম করেছেন। ইবন কাসীর যে দুই অংশ উদ্ধৃত করেছেন, মুসলিমের পাঠে তার মাঝখানে আরও কথা আছে। তার একটি এই: তোমরা সবাই পথহারা, শুধু সে ছাড়া যাকে আমি হিদায়াত দিয়েছি। কাজেই আমার কাছে হিদায়াত চাও, আমি তোমাদের হিদায়াত দেব। সনদের এক বর্ণনাকারী সাঈদ জানান, আবু ইদরীস খাওলানী এ হাদীস বর্ণনা করার সময় হাঁটু গেড়ে বসে পড়তেন। ইবন কাসীর হাদীসটি আয়াতের পাশে রাখেন। আয়াতের দ্বিতীয় অর্ধেক যুলমের দায় যার উপর রাখে, হাদীসের শেষ লাইন দোষও রাখে তারই উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Hour of Gathering",
          "bn": "সমবেত হওয়ার দিনের আগে"
        },
        "p": [
          {
            "en": "The fetched commentators keep the verse in its setting: a word to the Prophet ﷺ about hearers who listened and looked and were not moved, and a statement that none of it was injustice from Allah. A reader can still take the verse's order to heart for himself. As-Sa'di's account begins with the truth arriving and being refused, and the seal comes after. The listening of 10:42 was real listening by his description; what it lacked was the purpose. It was spectacle, denial and a search for slips, where it could have been a search for guidance.",
            "bn": "সংগৃহীত তাফসীরগুলো আয়াতটিকে তার নিজের প্রসঙ্গেই রাখে। এ নবী ﷺ-এর প্রতি এমন শ্রোতাদের ব্যাপারে কথা, যারা শুনেছে, তাকিয়েছে, তবু নড়েনি। আর সঙ্গে ঘোষণা যে, এর কোনোটাই আল্লাহর দিক থেকে যুলম ছিল না। তবু পাঠক আয়াতের এই ক্রম নিজের জীবনেও মনে রাখতে পারেন। সা'দীর বর্ণনা শুরু হয় হক আসা আর তা ফিরিয়ে দেওয়া দিয়ে, মোহর আসে তার পরে। তাঁর বর্ণনায় ১০:৪২-এর শোনাটা সত্যিকারের শোনাই ছিল। অভাব ছিল কেবল উদ্দেশ্যের। শোনাটা হতে পারত হিদায়াতের খোঁজ, অথচ তা হয়ে রইল তামাশা, অস্বীকার আর ভুল খোঁজা।"
          },
          {
            "en": "The next verse, 10:45, turns to the Day He gathers them, when it will seem they had stayed no longer than an hour of the day. The hadith's closing line describes the account that waits there: deeds recorded, then repaid in full, praise to Allah for whatever good is found, and no one else to blame for the rest. The same hadith also keeps a door open before that Day, in Allah's own words to His servants: seek guidance of Me and I shall guide you. Between the verse and the hadith, the listener is told where the wrong lies and where the help is.",
            "bn": "পরের আয়াত ১০:৪৫ চলে যায় সেই দিনের কথায়, যেদিন তিনি তাদের একত্র করবেন। তখন মনে হবে, তারা দুনিয়ায় দিনের এক ঘণ্টার বেশি থাকেনি। সেখানে যে হিসাব অপেক্ষা করছে, হাদীসের শেষ লাইন তারই ছবি দেয়। আমল গুনে রাখা হয়, তারপর পুরো প্রতিদান দেওয়া হয়। যে কল্যাণ পায়, সে আল্লাহর প্রশংসা করে। বাকিটার জন্য নিজেকে ছাড়া দোষ দেওয়ার আর কেউ থাকে না। অথচ সেই দিনের আগে একই হাদীস একটা দরজাও খোলা রাখে, বান্দাদের প্রতি আল্লাহর নিজের কথায়: আমার কাছে হিদায়াত চাও, আমি তোমাদের হিদায়াত দেব। আয়াত আর হাদীস মিলে শ্রোতাকে জানিয়ে দেয়, যুলম কোথায় আর সাহায্য কোথায়।"
          }
        ]
      }
    ]
  },
  "10:47": {
    "sections": [
      {
        "h": {
          "en": "Show You, or Take You",
          "bn": "দেখানো হোক বা তুলে নেওয়া"
        },
        "p": [
          {
            "en": "The verse before this one speaks to the Prophet ﷺ: whether We show you some of what We promise them, or take you in death, to Us is their return, and Allah is witness over what they do. Ibn Kathir's abridged English heads 10:46 and 10:47 together: the criminals will certainly be avenged, whether in this world or in the Hereafter. That heading already holds both readings this article must keep apart.",
            "bn": "আগের আয়াতটি নবী ﷺ-কে উদ্দেশ করে বলা: তাদের যে প্রতিশ্রুতি দিয়েছি তার কিছু তোমাকে দেখাই, কিংবা তোমাকে তুলে নিই, তাদের ফিরে আসা আমারই কাছে, আর তারা যা করে আল্লাহ তার সাক্ষী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১০:৪৬ ও ১০:৪৭ আয়াতের উপর একটাই শিরোনাম বসায়: অপরাধীদের থেকে প্রতিশোধ নেওয়া হবেই, দুনিয়ায় হোক বা আখিরাতে। এ প্রবন্ধে যে দুটি ব্যাখ্যা আলাদা রাখতে হবে, দুটিই ওই শিরোনামে ধরা আছে।"
          },
          {
            "en": "Then comes the verse itself, twelve Arabic words: wa li-kulli ummatin rasul, fa-idha ja'a rasuluhum qudiya baynahum bil-qisti wa hum la yuzlamun. And for every nation is a messenger; so when their messenger comes, it is judged between them with justice, and they are not wronged. The next verse, 10:48, gives the deniers' reply in their own words: when is this promise, if you are truthful? So the verse stands between a promise about the end and a demand to name its date.",
            "bn": "তারপর আসে এ আয়াত, আরবিতে বারোটি শব্দ: ওয়া লিকুল্লি উম্মাতির রাসূল, ফাইযা জাআ রাসূলুহুম কুদিয়া বাইনাহুম বিলকিসতি ওয়া হুম লা ইউযলামূন। প্রত্যেক জাতির জন্য আছেন একজন রসূল। তাদের রসূল যখন আসেন, তখন ন্যায়ের সঙ্গে তাদের মাঝে ফায়সালা হয়, আর তাদের প্রতি যুলম করা হয় না। পরের আয়াত ১০:৪৮ অস্বীকারকারীদের জবাব তাদের নিজের ভাষায় তুলে ধরে: তোমরা সত্যবাদী হলে বলো, এ প্রতিশ্রুতি কবে? আয়াতটি তাই দাঁড়িয়ে আছে শেষ পরিণামের এক প্রতিশ্রুতি আর তার তারিখ জানতে চাওয়া এক দাবির মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qudiya, Qist, Yuzlamun",
          "bn": "কুদিয়া, কিসত, ইউযলামূন"
        },
        "p": [
          {
            "en": "The verse moves in four clauses. Li-kulli ummatin rasul puts the nation first: for every nation there is someone sent. Fa-idha, so when, ties the judgment to that coming. Qudiya baynahum is passive, it is judged between them, and it names no judge, because there is no other. Wa hum la yuzlamun is passive again: and they are not wronged.",
            "bn": "আয়াতটি চলে চারটি অংশে। লিকুল্লি উম্মাতির রাসূল অংশে জাতির উল্লেখ আগে: প্রত্যেক জাতির জন্য একজন প্রেরিত আছেন। ফাইযা, অর্থাৎ যখনই, ফায়সালাকে বেঁধে দেয় সেই আগমনের সঙ্গে। কুদিয়া বাইনাহুম কর্মবাচ্যে: তাদের মাঝে ফায়সালা করা হয়। বিচারকের নাম নেই, কারণ তিনি ছাড়া আর কোনো বিচারক নেই। ওয়া হুম লা ইউযলামূনও কর্মবাচ্যে: তাদের প্রতি যুলম করা হয় না।"
          },
          {
            "en": "Al-qist is defined the same way by every commentator fetched for this verse who stops on it. At-Tabari glosses it as al-'adl, justice, and backs the gloss with a report from Mujahid through Ibn Abi Najih: bil-qist, he said, means with justice. Al-Qurtubi and the Muyassar give the same word. Two verses on, 10:49 repeats the opening shape with one noun changed, li-kulli ummatin ajal, every nation has a term; that verse's own article takes up the pairing, so this one leaves it there.",
            "bn": "এ আয়াতের যে তাফসীরগুলো আনা হয়েছে, তার যেগুলো কিসত শব্দে থেমেছে, সবগুলো একই অর্থ দেয়। তাবারী একে বলেন আল-আদল, অর্থাৎ ন্যায়বিচার। সমর্থনে তিনি ইবন আবী নাজীহের সূত্রে মুজাহিদের একটি বর্ণনা আনেন: বিলকিসত মানে ন্যায়ের সঙ্গে। কুরতুবী ও মুয়াসসারও একই শব্দ দেন। দুই আয়াত পরে ১০:৪৯ আয়াতে শুরুর গড়নটা ফিরে আসে, শুধু একটি শব্দ বদলে: লিকুল্লি উম্মাতিন আজাল, প্রত্যেক জাতির আছে এক নির্ধারিত মেয়াদ। জোড়াটা নিয়ে সে আয়াতের প্রবন্ধেই আলোচনা আছে, তাই এখানে কথা ওইটুকুতেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Into Every Nation",
          "bn": "প্রত্যেক জাতির কাছে প্রেরিত"
        },
        "p": [
          {
            "en": "At-Tabari makes the first clause a word to the listeners: to every nation that passed before you, O people, there was a messenger I sent to them, as I sent Muhammad to you, and they called those they were sent to towards Allah's religion and obedience to Him. The Muyassar repeats his sentence almost word for word. As-Sa'di says the same of the past nations and names the content of the call: the oneness of Allah and His religion. Al-Qurtubi adds a function: a messenger who is a witness over them.",
            "bn": "তাবারী প্রথম অংশটিকে শ্রোতাদের প্রতি সরাসরি কথা হিসেবে পড়েন: হে মানুষ, তোমাদের আগে যত জাতি গত হয়েছে, তাদের প্রত্যেকের কাছে আমি একজন রসূল পাঠিয়েছিলাম, যেমন মুহাম্মাদকে পাঠিয়েছি তোমাদের কাছে। তাঁরা নিজ নিজ জাতিকে ডেকেছেন আল্লাহর দীন ও তাঁর আনুগত্যের দিকে। মুয়াসসার তাঁর বাক্যটি প্রায় হুবহু দোহরায়। সা'দীও অতীতের জাতিগুলোর কথাই বলেন, আর ডাকের বিষয়টা স্পষ্ট করেন: আল্লাহর একত্ব ও তাঁর দীন। কুরতুবী যোগ করেন রসূলের আরেকটি ভূমিকা: তিনি তাদের উপর সাক্ষী।"
          },
          {
            "en": "The Qur'an says this elsewhere in its own words. 16:36: We certainly sent into every nation a messenger, saying, worship Allah and avoid taghut. 35:24: there was no nation but a warner passed within it. Neither verse lists the nations or names their messengers, and 40:78 explains why: of the messengers before you are some whose stories We have told you, and some whose stories We have not. The Qur'an names some prophets and their peoples; for the rest it gives the rule and keeps back the names. To attach a particular prophet to a nation it does not name is to say more than it says.",
            "bn": "কুরআন অন্য জায়গাতেও নিজের ভাষায় একই কথা বলে। ১৬:৩৬ আয়াতে: প্রত্যেক জাতির কাছে আমি রসূল পাঠিয়েছি এ বার্তা দিয়ে যে, আল্লাহর ইবাদত করো আর তাগূতকে বর্জন করো। ৩৫:২৪ আয়াতে: এমন কোনো জাতি নেই, যার মাঝে একজন সতর্ককারী আসেননি। কোনো আয়াতেই জাতিগুলোর তালিকা নেই, রসূলদের নামও নেই। কেন নেই, তা বলে দেয় ৪০:৭৮: তোমার আগের রসূলদের কারও কাহিনি তোমাকে শুনিয়েছি, কারও শোনাইনি। কুরআন কয়েকজন নবী ও তাঁদের কওমের নাম বলেছে। বাকিদের বেলায় নিয়মটা জানিয়েছে, নামগুলো জানায়নি। কুরআন যে জাতির নাম নেয়নি, তার সঙ্গে নির্দিষ্ট কোনো নবীকে জুড়ে দেওয়া মানে কুরআনের চেয়ে বেশি বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Witness Is Brought",
          "bn": "যখন সাক্ষীকে হাজির করা হবে"
        },
        "p": [
          {
            "en": "Fa-idha ja'a rasuluhum, so when their messenger comes: which coming? The commentators fetched for this verse divide here, and both sides deserve a hearing. The first reading places it on the Day of Resurrection. At-Tabari says so in his own voice, fi al-akhira, in the Hereafter, and supports it with a report from Mujahid through Ibn Jurayj: when their messenger comes, he said, means the Day of Resurrection. Ibn Kathir quotes the same words from Mujahid, al-Baghawi gives them from Mujahid and Muqatil together, and the Muyassar adopts the Hereafter reading outright.",
            "bn": "ফাইযা জাআ রাসূলুহুম, যখন তাদের রসূল আসেন। কোন আসা? এখানে এসে আনা তাফসীরগুলো দুই ভাগ হয়ে যায়, আর দুই পক্ষের কথাই শোনার মতো। প্রথম ব্যাখ্যায় এ আসা কিয়ামতের দিন। তাবারী নিজের ভাষায় বলেন, ফিল আখিরাহ, অর্থাৎ আখিরাতে। সমর্থনে আনেন ইবন জুরাইজের সূত্রে মুজাহিদের বর্ণনা: তাদের রসূল যখন আসেন, মানে কিয়ামতের দিন। ইবন কাসীর মুজাহিদের একই কথা উদ্ধৃত করেন। বাগাভী কথাটি আনেন মুজাহিদ ও মুকাতিল দুজনের নামে। মুয়াসসার সরাসরি আখিরাতের ব্যাখ্যাই গ্রহণ করে।"
          },
          {
            "en": "Al-Qurtubi gives this reading first and frames it through 4:41: so how will it be when We bring from every nation a witness? On this view each nation's messenger is a witness over it, and judgment follows his coming on that Day. He then cites Ibn Abbas: tomorrow the disbelievers will deny that the messengers came to them, so the messenger will be brought and will say, I conveyed the message to you; then the punishment is decreed against them. His proof is 2:143: and the Messenger will be a witness over you.",
            "bn": "কুরতুবী এ ব্যাখ্যা আগে আনেন, আর তা বোঝান ৪:৪১ আয়াত দিয়ে: তখন কী অবস্থা হবে, যখন আমি প্রত্যেক জাতি থেকে একজন সাক্ষী হাজির করব? এ মতে প্রত্যেক জাতির রসূল তাদের উপর সাক্ষী, আর সেদিন তাঁর আসার পরই ফায়সালা। তারপর তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: কাল কাফিররা অস্বীকার করবে যে রসূলরা তাদের কাছে এসেছিলেন। তখন রসূলকে আনা হবে, তিনি বলবেন, আমি তোমাদের কাছে বার্তা পৌঁছে দিয়েছি। তখনই তাদের বিরুদ্ধে শাস্তির ফায়সালা হবে। তাঁর প্রমাণ ২:১৪৩: আর রসূল হবেন তোমাদের উপর সাক্ষী।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 39:69, which draws the same scene at length: the earth shines with the light of its Lord, the record is laid down, the prophets and the witnesses are brought, it is judged between them in truth, and they are not wronged. That last clause is word for word the close of 10:47. Ibn Kathir fills in the picture: every nation presented to Allah in its messenger's presence, its record laid down as a witness, its guardian angels witnesses too.",
            "bn": "ইবন কাসীর আয়াতটি রাখেন ৩৯:৬৯ আয়াতের পাশে, যেখানে একই দৃশ্য বিস্তারে আঁকা: জমিন তার রবের নূরে ঝলমল করে উঠবে, আমলনামা সামনে রাখা হবে, নবী ও সাক্ষীদের হাজির করা হবে, তাদের মাঝে সত্যের সঙ্গে ফায়সালা হবে, আর তাদের প্রতি যুলম করা হবে না। শেষ অংশটি হুবহু ১০:৪৭ আয়াতের শেষ অংশ। ইবন কাসীর ছবিটা পূর্ণ করেন: প্রত্যেক জাতিকে তার রসূলের উপস্থিতিতে আল্লাহর সামনে পেশ করা হবে, তার আমলনামা সাক্ষী হিসেবে রাখা থাকবে, আর পাহারাদার ফেরেশতারাও সাক্ষী থাকবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rescue and Ruin Here",
          "bn": "এই দুনিয়াতেই মুক্তি ও ধ্বংস"
        },
        "p": [
          {
            "en": "The second reading keeps the scene in this world. As-Sa'di explains it as the history of the past nations: their messenger came to them with signs, some believed him and others denied him, and Allah judged between them with justice by rescuing the believers and destroying the deniers. Al-Baghawi opens with the same reading before he quotes Mujahid: when their messenger came and they denied him, the judgment was that they were punished in this world and destroyed; before the messenger came, he adds, there was neither reward nor punishment.",
            "bn": "দ্বিতীয় ব্যাখ্যা দৃশ্যটিকে এই দুনিয়াতেই রাখে। সা'দী একে অতীত জাতিগুলোর ইতিহাস হিসেবে ব্যাখ্যা করেন। তাদের রসূল নিদর্শন নিয়ে এসেছিলেন। কেউ তাঁকে সত্য বলে মেনেছে, কেউ মিথ্যা বলেছে। তখন আল্লাহ ন্যায়ের সঙ্গে তাদের মাঝে ফায়সালা করেছেন: মুমিনদের বাঁচিয়েছেন, অস্বীকারকারীদের ধ্বংস করেছেন। বাগাভীও মুজাহিদের কথা আনার আগে এই ব্যাখ্যা দিয়েই শুরু করেন। তাঁর মতে, রসূল এলেন আর তারা তাঁকে মিথ্যা বলল, তখন ফায়সালা হলো দুনিয়াতেই শাস্তি আর ধ্বংস। তিনি যোগ করেন, রসূল আসার আগে কোনো পুরস্কারও নেই, শাস্তিও নেই।"
          },
          {
            "en": "Al-Qurtubi, having given the first reading, allows this one as well: the meaning may be that they are not punished in this world until a messenger has been sent to them, so whoever believes succeeds and is saved, and whoever does not perishes. His proof is 17:15: and never would We punish until We sent a messenger. Ahsanul Bayaan, the Bengali commentary carried in this app, sets out both meanings in turn and keeps both. This article does the same, since the fetched texts give no ground for choosing between them.",
            "bn": "প্রথম ব্যাখ্যা দেওয়ার পর কুরতুবী এটিকেও সম্ভব বলেন: অর্থ হতে পারে, কোনো জাতির কাছে রসূল না পাঠানো পর্যন্ত দুনিয়ায় তাদের শাস্তি দেওয়া হয় না। তারপর যে ঈমান আনে, সে সফল হয় ও রক্ষা পায়। যে আনে না, সে ধ্বংস হয়। তাঁর প্রমাণ ১৭:১৫ আয়াত: রসূল না পাঠানো পর্যন্ত আমি শাস্তি দিই না। এ অ্যাপে থাকা বাংলা তাফসীর আহসানুল বায়ানও দুটি অর্থ একের পর এক তুলে ধরে, আর দুটিকেই রাখে। এ প্রবন্ধও তা-ই করছে, কারণ আনা তাফসীরগুলোতে একটিকে বেছে নেওয়ার কোনো ভিত্তি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Last to Come, First Judged",
          "bn": "সবার শেষে এসে সবার আগে বিচার"
        },
        "p": [
          {
            "en": "Ibn Kathir, still on the first reading, adds a point about order. This nation, he says, though the last of the nations in creation, is the first on the Day of Resurrection to have its case decided, and he cites the Prophet ﷺ from the two Sahihs: we are the last and the foremost on the Day of Resurrection, for whom judgment is given before all creation. The wording that carries the clause about judgment was confirmed in Sahih Muslim, hadith 856a, from Abu Hurayra and Hudhayfa, and Muslim includes it in his Sahih.",
            "bn": "প্রথম ব্যাখ্যার ধারাতেই ইবন কাসীর ক্রম নিয়ে একটি কথা যোগ করেন। তাঁর ভাষায়, এই উম্মত সৃষ্টির দিক থেকে সব জাতির শেষে এলেও কিয়ামতের দিন সবার আগে এর ফায়সালা হবে। প্রমাণে তিনি দুই সহীহ গ্রন্থের বরাতে নবী ﷺ-এর কথা আনেন: আমরা সবার শেষে, অথচ কিয়ামতের দিন সবার আগে, সমস্ত সৃষ্টির আগে আমাদের ফায়সালা হবে। ফায়সালার অংশসহ শব্দগুলো যাচাই করা গেছে সহীহ মুসলিমে, হাদীস ৮৫৬ক, আবূ হুরাইরা (রাঃ) ও হুযাইফা (রাঃ)-এর বর্ণনায়। ইমাম মুসলিম এটি তাঁর সহীহ গ্রন্থে এনেছেন।"
          },
          {
            "en": "In full it reads: Allah turned those who came before us away from Friday. The Jews had Saturday and the Christians had Sunday. Then Allah brought us and guided us to Friday. So He made Friday, Saturday and Sunday, and in the same way they will follow us on the Day of Resurrection. We are the last of the people of this world and the first on the Day of Resurrection, for whom judgment is given before all creation. In the narration of Wasil, one of Muslim's two teachers here, the end reads: between whom judgment is given.",
            "bn": "পুরো হাদীসটি এই: আমাদের আগের লোকদের আল্লাহ জুমুআর দিন থেকে সরিয়ে দিয়েছেন। ইহুদিদের জন্য হলো শনিবার, খ্রিস্টানদের জন্য রবিবার। তারপর আল্লাহ আমাদের আনলেন এবং জুমুআর দিকে পথ দেখালেন। এভাবে তিনি ক্রম বানালেন জুমুআ, শনিবার, রবিবার। কিয়ামতের দিনও তারা এভাবে আমাদের পেছনে থাকবে। দুনিয়াবাসীর মধ্যে আমরা সবার শেষে, আর কিয়ামতের দিন সবার আগে, সমস্ত সৃষ্টির আগে আমাদের পক্ষে ফায়সালা হবে। এখানে ইমাম মুসলিমের দুই উস্তাদের একজন ওয়াসিলের বর্ণনায় শেষ কথাটি: যাদের মাঝে ফায়সালা হবে।"
          },
          {
            "en": "Sahih al-Bukhari (876), from Abu Hurayra, has the opening words, we are the last and the foremost on the Day of Resurrection, in a hadith about Friday, without the clause on judgment. Ibn Kathir gives the reason for the precedence: this nation won the lead only through the honour of its Messenger ﷺ. No fetched commentator attaches another hadith or an occasion of revelation to this verse.",
            "bn": "সহীহ বুখারীর ৮৭৬ নম্বর হাদীসে, আবূ হুরাইরা (রাঃ)-এর বর্ণনায়, শুরুর কথাটুকু আছে: আমরা সবার শেষে, অথচ কিয়ামতের দিন সবার আগে। হাদীসটি জুমুআ নিয়ে, তবে সেখানে ফায়সালার অংশটি নেই। এ অগ্রাধিকারের কারণ ইবন কাসীর বলেন এভাবে: এই উম্মত আগে থাকার মর্যাদা পেয়েছে কেবল তার রসূল ﷺ-এর মর্যাদার কারণে। আনা তাফসীরগুলোর কোনোটি এ আয়াতের সঙ্গে আর কোনো হাদীস বা নাযিলের প্রেক্ষাপট জোড়েনি।"
          },
          {
            "en": "A further narration bears on the scene, though no fetched commentator attaches it to this verse. Sahih al-Bukhari (4487), from Abu Sa'id al-Khudri: Nuh will be called on the Day of Resurrection and will say, here I am at Your service, my Lord. He will say, did you convey? He will say, yes. His nation will be asked, did he convey to you? They will say, no warner came to us. He will say, who testifies for you? He will say, Muhammad and his nation. So you will testify that he conveyed.",
            "bn": "আরেকটি বর্ণনা এ দৃশ্যের সঙ্গে মেলে, যদিও আনা তাফসীরগুলোর কোনোটি একে এ আয়াতের সঙ্গে জোড়েনি। সহীহ বুখারী (৪৪৮৭), আবূ সাঈদ খুদরী (রাঃ)-এর বর্ণনা: কিয়ামতের দিন নূহ (আঃ)-কে ডাকা হবে। তিনি বলবেন, হে আমার রব, আমি হাজির, আপনার খেদমতে। আল্লাহ বলবেন, তুমি কি পৌঁছে দিয়েছিলে? তিনি বলবেন, হ্যাঁ। তাঁর কওমকে জিজ্ঞেস করা হবে, তিনি কি তোমাদের কাছে পৌঁছে দিয়েছিলেন? তারা বলবে, আমাদের কাছে কোনো সতর্ককারী আসেনি। আল্লাহ বলবেন, তোমার পক্ষে কে সাক্ষ্য দেবে? তিনি বলবেন, মুহাম্মাদ ও তাঁর উম্মত। তখন তোমরা সাক্ষ্য দেবে যে তিনি পৌঁছে দিয়েছিলেন।"
          },
          {
            "en": "The report then recites 2:143, the verse al-Qurtubi gave as proof for Ibn Abbas's words, and glosses its wasat as 'adl, just. Al-Bukhari includes it in his Sahih. It shows the coming al-Qurtubi describes: the messenger affirms he conveyed, his people deny it, and witnesses settle it. Here it stands as a general narration about the Day, not as any commentator's explanation of this verse.",
            "bn": "বর্ণনাটি এরপর ২:১৪৩ আয়াত পাঠ করে, যে আয়াত কুরতুবী ইবন আব্বাস (রাঃ)-এর কথার প্রমাণে এনেছিলেন, আর বলে দেয় ওয়াসাত মানে আদল, ন্যায়পরায়ণ। ইমাম বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। কুরতুবী যে আসার কথা বলেন, এখানে তা-ই দেখা যায়: রসূল বলেন তিনি পৌঁছে দিয়েছেন, তাঁর কওম তা অস্বীকার করে, আর সাক্ষীরা মীমাংসা করে দেন। তবে এটি কিয়ামত নিয়ে একটি সাধারণ বর্ণনা, কোনো তাফসীরকারের দেওয়া এ আয়াতের ব্যাখ্যা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Wronged in Any Measure",
          "bn": "এতটুকু যুলমও নয়"
        },
        "p": [
          {
            "en": "Wa hum la yuzlamun, and they are not wronged. At-Tabari specifies: not wronged in anything of the recompense of their deeds. Then he sets out what the just decision contains. Whoever did good is repaid for it; the believer who did evil Allah either punishes or pardons; and the disbeliever abides in the Fire. That, he says, is Allah's judgment between them with justice, and it is without doubt justice and not wrong.",
            "bn": "ওয়া হুম লা ইউযলামূন, আর তাদের প্রতি যুলম করা হবে না। তাবারী খুলে বলেন: তাদের আমলের প্রতিদানের কোনো কিছুতেই তাদের প্রতি যুলম হবে না। তারপর ন্যায়ের ফায়সালায় কী থাকে, তা তিনি সাজিয়ে দেন। যে ভালো করেছে, সে তার ভালোর প্রতিদান পাবে। মুমিনদের মধ্যে যে মন্দ করেছে, আল্লাহ হয় তাকে শাস্তি দেবেন, নয়তো মাফ করে দেবেন। আর কাফির চিরকাল থাকবে জাহান্নামে। তাঁর ভাষায়, এটাই তাদের মাঝে আল্লাহর ন্যায়ের ফায়সালা, আর এ নিঃসন্দেহে ন্যায়, যুলম নয়।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi give the clause the same two edges: they are not punished without a sin, and they are not taken to account without a proof. Al-Baghawi adds two more: their good deeds are not reduced, and their bad deeds are not increased. As-Sa'di, on his worldly reading, gives a matching pair: no punishment before the messenger is sent and the proof made clear, and no punishment for anything but their own crime. 10:44 said it from Allah's side; this verse says it from the side of those judged.",
            "bn": "কুরতুবী ও বাগাভী এ অংশের দুটি দিক একইভাবে বলেন: গুনাহ ছাড়া শাস্তি দেওয়া হবে না, প্রমাণ ছাড়া পাকড়াও করা হবে না। বাগাভী আরও দুটি যোগ করেন: তাদের নেকি কমানো হবে না, গুনাহ বাড়ানো হবে না। সা'দী তাঁর দুনিয়ার ব্যাখ্যায় একই রকম দুটি কথা বলেন: রসূল পাঠানো ও প্রমাণ স্পষ্ট করার আগে শাস্তি নেই, আর নিজের অপরাধ ছাড়া অন্য কিছুর জন্যও শাস্তি নেই। ১০:৪৪ আয়াত কথাটি বলেছিল আল্লাহর দিক থেকে। এ আয়াত বলছে যাদের বিচার হবে, তাদের দিক থেকে।"
          },
          {
            "en": "This verse describes what the text describes: past nations, each sent a messenger, and a judgment that Allah gave between them, in this world or on the Day. It licenses nothing against any living person or community. It does not tell a reader which people today stand among the deniers, and it hands no one the role of judge. The verdict in it belongs to Allah alone, and so does the justice that the verse promises in it.",
            "bn": "এ আয়াত শুধু তা-ই বর্ণনা করে, যা তার শব্দে আছে: অতীতের জাতিগুলো, প্রত্যেকের কাছে একজন রসূল, আর তাদের মাঝে আল্লাহর ফায়সালা, দুনিয়ায় হোক বা কিয়ামতের দিন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজ কারা অস্বীকারকারীদের দলে, তা-ও পাঠককে বলে দেয় না, আর কাউকে বিচারকের আসনেও বসায় না। এখানে রায় একমাত্র আল্লাহর, আর আয়াত যে ন্যায়ের কথা দেয়, তা-ও তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, and Then What",
          "bn": "জানানো হলো, তারপর?"
        },
        "p": [
          {
            "en": "As-Sa'di ends his note by turning the verse on its first listeners: let those who deny you, he tells the Prophet ﷺ, beware of resembling the nations that were destroyed, lest what came down on them come down on these. Read inward, the warning reaches further. Whichever coming the verse means, its order does not change: the message arrives first, and the judgment follows it. No one is held to a message that never reached him. I cannot plead that excuse. The Qur'an is open in front of me.",
            "bn": "সা'দী তাঁর আলোচনা শেষ করেন আয়াতটি প্রথম শ্রোতাদের দিকে ফিরিয়ে। নবী ﷺ-কে উদ্দেশ করে তিনি বলেন: যারা তোমাকে মিথ্যা বলছে, তারা যেন ধ্বংস হওয়া জাতিগুলোর মতো হয়ে যাওয়া থেকে সাবধান থাকে, নইলে তাদের উপর যা নেমেছিল, এদের উপরও তা নামবে। নিজের দিকে ফিরিয়ে পড়লে সতর্কবাণী আরও দূরে পৌঁছায়। আয়াতে যে আসার কথাই হোক, ক্রম বদলায় না: আগে বার্তা পৌঁছায়, তারপর ফায়সালা। যার কাছে বার্তা পৌঁছায়নি, তাকে তা দিয়ে ধরা হয় না। এ অজুহাত আমার নেই। কুরআন আমার সামনে খোলা।"
          },
          {
            "en": "The deniers in the next verse ask when the promise will come. This verse has already given the useful answer, and it is not a date. It is an order: the messenger, then the judgment, with justice in it. So my question is not when, but what I am doing with what was delivered to me. O Allah, You wrong no one: make me act on what has reached me before the Day it is weighed, and make my messenger's witness a witness for me, not against me.",
            "bn": "পরের আয়াতে অস্বীকারকারীরা জানতে চায়, প্রতিশ্রুতি কবে আসবে। এ আয়াত কাজের জবাবটা আগেই দিয়ে রেখেছে, আর সে জবাব কোনো তারিখ নয়। জবাব হলো এক ক্রম: আগে রসূল, তারপর ফায়সালা, আর তাতে পুরো ন্যায়। তাই আমার প্রশ্ন কবে নয়। প্রশ্ন হলো, আমার কাছে যা পৌঁছানো হয়েছে, তা নিয়ে আমি কী করছি। হে আল্লাহ, আপনি কারও প্রতি যুলম করেন না। যা আমার কাছে পৌঁছেছে, তা ওজন হওয়ার দিনের আগেই আমাকে তার উপর আমল করার তাওফীক দিন। আর আমার রসূলের সাক্ষ্যকে আমার পক্ষে করুন, বিপক্ষে নয়।"
          }
        ]
      }
    ]
  },
  "10:49": {
    "sections": [
      {
        "h": {
          "en": "Where the Demand Lands",
          "bn": "দাবিটা কোথায় এসে পড়ে"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and this verse answers inside a running argument. 10:45 pictures the Day they are gathered, feeling they had stayed no longer than an hour of the day. 10:46 tells the Prophet ﷺ that whether he is shown part of what they are promised or taken in death first, their return is to Allah. 10:47 lays the rule down: every nation has a messenger, and when he comes it is judged between them in justice.",
            "bn": "সূরা ইউনুস মক্কী, আর এই আয়াত এসেছে চলমান এক তর্কের মাঝখানে, জবাব হয়ে। ১০:৪৫ সেই দিনের ছবি আঁকে, যেদিন তাদের জড়ো করা হবে আর মনে হবে, দিনের এক ঘণ্টার বেশি তারা থাকেইনি। ১০:৪৬ নবী ﷺ-কে বলছে, তাদের যে ওয়াদা দেওয়া হচ্ছে তার কিছুটা তাঁকে দেখানো হোক কিংবা তার আগেই তাঁকে তুলে নেওয়া হোক, ফেরা তাদের আল্লাহর কাছেই। ১০:৪৭ নিয়মটা বসিয়ে দেয়: প্রত্যেক জাতির জন্য রাসূল আছে, আর রাসূল এলে ইনসাফের সঙ্গে তাদের মধ্যে ফয়সালা হয়ে যায়।"
          },
          {
            "en": "Then 10:48 puts the taunt into their mouths: when is this promise, if you should be truthful? At-Tabari says these are the mushriks of the Prophet's own people, and that what they mean is the standing of the Hour. Al-Qurtubi names them the disbelievers of Makkah and traces the question to excessive denial and to wanting the punishment brought forward. No occasion of revelation is established for 10:49; the tafsir page consulted carries nothing from al-Wahidi, so the placement is what there is to go on.",
            "bn": "এরপর ১০:৪৮ তাদের মুখে খোঁচাটা তুলে দেয়: তোমরা সত্যবাদী হলে বলো, এই ওয়াদা কখন? তাবারী বলছেন, এরা নবী ﷺ-এর নিজের কওমেরই মুশরিক, আর তাদের উদ্দেশ্য কিয়ামত কায়েম হওয়া। কুরতুবী তাদের পরিচয় দেন মক্কার কাফির বলে, আর প্রশ্নটার উৎস খোঁজেন চূড়ান্ত অস্বীকারে এবং আযাব আগে এনে ফেলার তাড়ায়। ১০:৪৯-এর জন্য শানে নুযূল হিসেবে প্রতিষ্ঠিত কিছু নেই; যে তাফসীরের পাতা আনা হয়েছে তাতে ওয়াহিদীর কোনো বর্ণনা নেই। কাজেই ভরসা আয়াতের অবস্থান।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Before Benefit",
          "bn": "ক্ষতি আগে, লাভ পরে"
        },
        "p": [
          {
            "en": "The verse is 22 Arabic words once the three pause marks printed in the line are set aside, and it divides exactly down the middle. The first half is 11 words and ends on illa ma sha'Allah, except what Allah wills. The second half is 11 words and states the law of the term. The verb is la amliku, from the root m-l-k, which is ownership and the right of disposal rather than bare ability.",
            "bn": "লাইনে ছাপা তিনটি বিরামচিহ্ন বাদ দিলে আয়াতটা ২২টি আরবি শব্দের, আর ঠিক মাঝখানে দুই ভাগ হয়ে যায়। প্রথম ভাগ ১১ শব্দের, শেষ হয় ইল্লা মা শা-আল্লাহ দিয়ে, অর্থাৎ আল্লাহ যা চান তা ছাড়া। দ্বিতীয় ভাগও ১১ শব্দের, সেখানে নির্ধারিত মেয়াদের বিধানটা বলা। ক্রিয়াটা লা আমলিকু, মূল মীম-লাম-কাফ থেকে, যার ভাব মালিকানা ও হাতে রাখার অধিকার, নিছক সামর্থ্য নয়।"
          },
          {
            "en": "Then li-nafsi, for myself. The disclaimer is aimed at the nearest object first, and every commentator consulted builds from there. Al-Qurtubi reads the clause as that is not mine nor anyone else's, then presses it: how could I have power over the thing you are hastening? Al-Jalalayn puts the same step as a question. At-Tabari is sharper: if he cannot do even that except by His leave, he is more incapable still of knowing when the Hour will stand.",
            "bn": "এরপর লিনাফসী, অর্থাৎ নিজের জন্য। অস্বীকৃতিটা আগে তাক করা সবচেয়ে কাছের জিনিসটার দিকেই, আর যত মুফাসসিরের লেখা আনা হয়েছে সবাই যুক্তি তোলেন এখান থেকেই। কুরতুবী বাক্যটা পড়েন এভাবে: এ ক্ষমতা আমারও নয়, কারোরও নয়। তারপর চাপ দেন, তাহলে তোমরা যেটা তাড়াতাড়ি চাইছ তার মালিক আমি হই কী করে? জালালাইন একই ধাপটা প্রশ্ন করেই সেরে দেয়। তাবারী আরও ধারালো: তাঁর অনুমতি ছাড়া এটুকুই যখন পারি না, কিয়ামত কখন দাঁড়াবে তা জানার বেলায় আমি আরও অক্ষম।"
          },
          {
            "en": "The order of the two nouns matters. Here it runs darran wa la naf'an, harm and then benefit, because harm was what they were demanding be hurried. In 7:188 the same disclaimer runs naf'an wa la darran, benefit then harm, and that verse goes on to wealth and the unseen. Al-Baghawi glosses the pair as repelling a harm and drawing a benefit, which is the whole of what anybody wants from any power he turns to.",
            "bn": "দুই শব্দের ক্রমটা খেয়াল করার মতো। এখানে আছে দাররান ওয়ালা নাফআন, আগে ক্ষতি তারপর লাভ, কারণ তারা তাড়া দিচ্ছিল ক্ষতিটাকেই। ৭:১৮৮-এ এই অস্বীকৃতিই এসেছে উল্টো ক্রমে, নাফআন ওয়ালা দাররান, আর সেখানে আয়াত এগোয় সম্পদ ও গায়েবের দিকে। বাগাবী জোড়াটার ব্যাখ্যা করেন এভাবে: ক্ষতি ঠেকানো আর লাভ টেনে আনা। মানুষ যে শক্তির কাছেই হাত পাতুক, চাওয়ার পুরোটা এই দুইয়ের মধ্যেই ধরা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Messenger, Then Term",
          "bn": "আগে রাসূল, পরে মেয়াদ"
        },
        "p": [
          {
            "en": "The second half opens on three words, li-kulli ummatin ajal. Two verses earlier the surah opened a sentence on three words built the same way, wa li-kulli ummatin rasul. Every nation has a messenger; every nation has a term. The first is what it is given, the second is how long it has to answer. Al-Baghawi glosses ajal as a span struck out in advance, and Tanwir al-Miqbas as a respite with a determined limit.",
            "bn": "দ্বিতীয় ভাগ শুরু হয় তিনটি শব্দে, লিকুল্লি উম্মাতিন আজাল। দুই আয়াত আগে সূরাটা ঠিক একই গড়নের তিনটি শব্দে বাক্য শুরু করেছিল, ওয়া লিকুল্লি উম্মাতিন রাসূল। প্রত্যেক জাতির রাসূল আছে, প্রত্যেক জাতির মেয়াদ আছে। প্রথমটা তাকে যা দেওয়া হলো, দ্বিতীয়টা জবাব দেওয়ার জন্য তার হাতে কতটুকু সময়। বাগাবী আজালের ব্যাখ্যা করেন আগে থেকে কেটে রাখা মেয়াদ বলে, আর তানভীরুল মিকবাস পড়ে সীমা-বাঁধা অবকাশ হিসেবে।"
          },
          {
            "en": "The two verbs that close the verse, yasta'khiruna and yastaqdimuna, both take the istaf'ala pattern, built on the roots of putting back and putting forward. That pattern usually carries seeking, which suits men asking for the thing to be brought forward. Al-Baghawi glosses them plainly as they do not come later and they do not come earlier. Between them stands sa'atan, an hour, the word 10:45 had just used for how long their whole worldly life will feel.",
            "bn": "আয়াতের শেষ দুই ক্রিয়া ইয়াসতা'খিরূন আর ইয়াসতাকদিমূন, দুটোই ইসতিফআল বাবের, পেছানো আর এগোনোর মূল থেকে গড়া। এই বাবে সাধারণত চাওয়ার ভাব থাকে, আর যারা জিনিসটাকে এগিয়ে আনতে চাইছিল তাদের বেলায় সেটা খাপ খায়। বাগাবী সোজা করে বলেন, তারা পরেও আসে না, আগেও আসে না। মাঝখানে বসে আছে সাআতান, এক ঘণ্টা, ঠিক যে শব্দটা একটু আগেই ১০:৪৫ ব্যবহার করেছে গোটা দুনিয়ার জীবন তাদের কাছে কতটুকু মনে হবে তা বোঝাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Term Is",
          "bn": "মেয়াদ বলতে কী"
        },
        "p": [
          {
            "en": "What is the ajal? The commentators consulted do not all mean the same thing by it, and the difference is worth keeping as a difference. At-Tabari reads it as a fixed appointment for the expiry of their period and the running out of their lifespans. Al-Baghawi says much the same. Ibn Kathir narrows it to a generation, a measured span of life for every qarn, and sets 63:11 beside it: Allah will never delay a soul whose term has come.",
            "bn": "আজাল বলতে কী? যাঁদের তাফসীর আনা হয়েছে সবাই এক জিনিস বোঝাচ্ছেন না, আর পার্থক্যটা পার্থক্য হিসেবেই রাখা দরকার। তাবারী পড়েন, এ হলো তাদের কালপর্ব ফুরানোর আর আয়ু শেষ হওয়ার বাঁধা সময়। বাগাবী প্রায় একই কথা বলেন। ইবনে কাসীর আরও সরু করে ধরেন এক প্রজন্মকে, প্রত্যেক কারনের জন্য মেপে রাখা আয়ু, আর পাশে রাখেন ৬৩:১১: কোনো প্রাণের নির্ধারিত সময় এসে গেলে আল্লাহ তা আর পিছিয়ে দেন না।"
          },
          {
            "en": "Al-Qurtubi takes the word the other way. For him li-kulli ummatin ajal means that for their destruction and their punishment there is a time known in Allah's knowledge, so the term is the date of the reckoning rather than the length of the living. Tanwir al-Miqbas follows the same line. As-Sa'di holds both ends together: the punishment descends at the term He appointed, the moment He decreed, in agreement with His wisdom, and not before.",
            "bn": "কুরতুবী শব্দটা অন্যভাবে নেন। তাঁর কাছে লিকুল্লি উম্মাতিন আজাল মানে, তাদের ধ্বংস ও আযাবের জন্য আল্লাহর ইলমে জানা একটা সময় ঠিক করা আছে। তাহলে মেয়াদ মানে হিসাব চুকানোর তারিখ, বেঁচে থাকার দৈর্ঘ্য নয়। তানভীরুল মিকবাস এই পথেই চলে। সা'দী দুই মাথা একসঙ্গে ধরে রাখেন: আযাব নামে সেই নির্ধারিত সময়ে, যে মুহূর্তটা তিনি ঠিক করে রেখেছেন, তাঁর হিকমতের সঙ্গে মিলিয়ে, তার আগে নয়।"
          },
          {
            "en": "Maududi adds what the term is for. Allah is not hasty with reward or punishment; when He sends a messenger He gives each person and each community time to weigh the message and mend, and for a community that may run into centuries. Read that way, the delay the Makkans mocked was not the absence of the promise but the mercy inside it. As-Sa'di's warning comes in the same breath: let the deniers beware of hastening it.",
            "bn": "মওদূদী যোগ করেন, মেয়াদটা কী কাজে। আল্লাহ পুরস্কার বা শাস্তিতে তাড়াহুড়ো করেন না। রাসূল পাঠানোর পর তিনি প্রত্যেক মানুষ আর প্রত্যেক জাতিকে যথেষ্ট সময় দেন, যাতে বার্তাটা ভেবে দেখা যায় আর চলার পথ শোধরানো যায়; কোনো জাতির বেলায় সে সময় শতাব্দীও গড়াতে পারে। এভাবে পড়লে মক্কাবাসীরা যে দেরি নিয়ে ঠাট্টা করছিল সেটা ওয়াদার অনুপস্থিতি নয়, ওয়াদার ভেতরের রহমত। সা'দীর সতর্কবাণী আসে একই নিঃশ্বাসে: অস্বীকারকারীরা যেন আযাব তাড়াতাড়ি চাওয়া থেকে বাঁচে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Warning to His Kin",
          "bn": "নিজের আত্মীয়দের দেওয়া হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "None of the eight commentaries consulted for 10:49 attaches a prophetic narration to the verse itself. At-Tabari, al-Qurtubi, al-Baghawi, as-Sa'di, Ibn Kathir, al-Muyassar, al-Jalalayn and Tanwir al-Miqbas all argue it from the wording and from other verses. Ibn Kathir's supports here are Qur'anic throughout: 42:18, that those who do not believe in the Hour seek to hasten it while the believers fear it, and 63:11 on the soul whose term has arrived.",
            "bn": "১০:৪৯-এর জন্য আনা আটটি তাফসীরের একটিও আয়াতটার সঙ্গে কোনো নববী হাদিস জুড়ে দেয়নি। তাবারী, কুরতুবী, বাগাবী, সা'দী, ইবনে কাসীর, মুয়াসসার, জালালাইন আর তানভীরুল মিকবাস সবাই কথা তোলেন শব্দ থেকে আর অন্য আয়াত থেকে। ইবনে কাসীর এখানে যা দলিল আনেন তার পুরোটাই কুরআন: ৪২:১৮, যারা কিয়ামতে বিশ্বাস করে না তারাই তা তাড়াতাড়ি চায়, আর মুমিনরা তাকে ভয় করে; আর ৬৩:১১, যে প্রাণের নির্ধারিত সময় এসে গেছে তার প্রসঙ্গে।"
          },
          {
            "en": "What follows is brought only as the same disclaimer in his own mouth; the collection places it under 26:214. Sahih al-Bukhari 2753, from Abu Hurayra (RA): when the verse Warn your nearest kinsmen was revealed, Allah's Messenger ﷺ got up and said, O people of Quraish, buy yourselves as I cannot save you from Allah's Punishment; O Bani Abd Manaf, I cannot save you from Allah's Punishment; O Safiya, the Aunt of Allah's Messenger, I cannot save you from Allah's Punishment; O Fatima bint Muhammad, ask me anything from my wealth, but I cannot save you from Allah's Punishment.",
            "bn": "এরপরের বর্ণনাটা আনা হলো শুধু এই কারণে যে, এতে একই অস্বীকৃতি শোনা যায় তাঁর নিজের মুখে; সংকলনে এটি রাখা আছে ২৬:২১৪-এর অধীনে। সহীহ বুখারী ২৭৫৩, আবূ হুরাইরা (রাঃ) থেকে: যখন নাজিল হলো তোমার নিকটাত্মীয়দের সতর্ক করো, তখন আল্লাহর রাসূল ﷺ দাঁড়িয়ে বললেন, হে কুরাইশের লোকেরা, নিজেদের কিনে নাও, আল্লাহর শাস্তি থেকে আমি তোমাদের বাঁচাতে পারব না; হে বনূ আবদে মানাফ, আল্লাহর শাস্তি থেকে আমি তোমাদের বাঁচাতে পারব না; হে সাফিয়্যা, আল্লাহর রাসূলের ফুফু, আল্লাহর শাস্তি থেকে আমি তোমাকে বাঁচাতে পারব না; হে ফাতিমা বিনতে মুহাম্মাদ, আমার সম্পদ থেকে যা চাও চেয়ে নাও, কিন্তু আল্লাহর শাস্তি থেকে আমি তোমাকে বাঁচাতে পারব না।"
          },
          {
            "en": "The verse denies him power over his own harm and benefit; the narration shows him denying it out loud over his clan, his aunt, his daughter. As-Sa'di draws the balancing half at 7:188. Whoever comes to him ﷺ to obtain a benefit or push away a harm has misread him, since nothing of that is in his hand; and yet his benefit to people surpassed that of fathers and mothers, because he urged them towards every good.",
            "bn": "আয়াত তাঁর নিজের ক্ষতি ও লাভের উপর মালিকানা অস্বীকার করছে, আর বর্ণনাটা দেখাচ্ছে তিনি সেই অস্বীকার প্রকাশ্যে করছেন নিজের গোত্র, নিজের ফুফু, নিজের মেয়েকে নিয়ে। সা'দী ভারসাম্যের অন্য দিকটা টানেন ৭:১৮৮-এ। কেউ লাভ পাওয়ার বা ক্ষতি সরানোর জন্য তাঁর ﷺ কাছে হাত পাতলে সে তাঁকে ভুল বুঝেছে, কারণ এসবের কিছুই তাঁর হাতে নেই। অথচ মানুষের জন্য তাঁর উপকার বাপ-মায়ের উপকারকেও ছাড়িয়ে গেছে, কারণ তিনি প্রত্যেক ভালোর দিকে ঠেলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Clause Elsewhere",
          "bn": "একই বাক্য আরও যেখানে"
        },
        "p": [
          {
            "en": "The second half of this verse is not unique to it. 7:34 carries the same sentence with a single difference of placement: there the connecting fa stands in front of idha, here in front of la. 16:61 closes on the identical clause, after saying that if Allah seized people for their wrongdoing He would leave no creature on the earth, but defers them to a named term. Together the three make the term a standing law.",
            "bn": "এই আয়াতের দ্বিতীয় ভাগটা কেবল এখানেই নেই। ৭:৩৪-এ হুবহু একই বাক্য, বসার জায়গায় তফাত সামান্য: সেখানে সংযোজক ফা বসেছে ইযা-র আগে, এখানে বসেছে লা-র আগে। ১৬:৬১ শেষ হয় ঠিক এই বাক্যেই, তার আগে বলা হয়েছে আল্লাহ যদি মানুষকে তাদের যুলমের জন্য ধরতেন তবে যমীনে কোনো প্রাণীই রাখতেন না, কিন্তু তিনি নির্ধারিত মেয়াদ পর্যন্ত ঢিল দেন। তিনটি আয়াত একসঙ্গে পড়লে মেয়াদ দাঁড়ায় চালু এক বিধান হিসেবে।"
          },
          {
            "en": "15:5 and 23:43 say it from the other side, in the same words in both places: no nation outruns its term, nor do they lag behind it. 63:11 brings the rule down from the nation to the single soul, which is why Ibn Kathir reaches for it. And 29:53 names what the Makkans were doing: they urge you to hasten the punishment, and were it not for a specified term it would have reached them.",
            "bn": "১৫:৫ আর ২৩:৪৩ কথাটা বলে উল্টো দিক থেকে, আর দুই জায়গায় শব্দও এক: কোনো জাতি নিজের মেয়াদকে ছাড়িয়ে আগে যেতে পারে না, পিছিয়েও থাকতে পারে না। ৬৩:১১ বিধানটাকে জাতি থেকে নামিয়ে আনে একটিমাত্র প্রাণের উপর, আর সে কারণেই ইবনে কাসীর ওটা টেনে আনেন। আর ২৯:৫৩ মক্কাবাসীরা ঠিক যা করছিল তারই নাম বলে দেয়: তারা তোমাকে আযাব তাড়াতাড়ি আনতে বলে, নির্ধারিত সময় না থাকলে তা এসেই পড়ত।"
          },
          {
            "en": "For the first half, 6:17 is the plainest sister: if Allah touches you with harm there is no remover of it but Him. 48:11 turns the disclaimer into a question put to men who wanted the Prophet ﷺ to secure something for them: who could avail you anything against Allah if He intended you harm or benefit? And 33:63 leaves the timing where this verse leaves it, with Allah alone.",
            "bn": "প্রথম ভাগের সবচেয়ে সোজাসাপ্টা সঙ্গী ৬:১৭: আল্লাহ তোমাকে কোনো ক্ষতি স্পর্শ করালে তিনি ছাড়া কেউ তা সরাতে পারে না। ৪৮:১১ এই অস্বীকৃতিকেই প্রশ্নে বদলে দেয়, আর প্রশ্নটা ছোড়া হয় সেই লোকদের দিকে যারা নবী ﷺ-এর কাছ থেকে নিজেদের জন্য কিছু আদায় করাতে চেয়েছিল: আল্লাহ তোমাদের ক্ষতি বা লাভ চাইলে তাঁর বিপক্ষে কে তোমাদের কিছু দিতে পারে? আর ৩৩:৬৩ সময়ের হিসাব সেখানেই রাখে যেখানে এই আয়াত রাখে, একমাত্র আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Term Buys",
          "bn": "মেয়াদ দিয়ে যা কেনা যায়"
        },
        "p": [
          {
            "en": "Before any application, a limit. The verse describes people who demanded a date for a punishment they did not believe in, and hands down no verdict about any living person or community. As-Sa'di's line is a warning, not a sentence already passed. For a reader the use is on himself, and it starts with the habit of expecting benefit and harm from a hand that owns neither: the manager, the visa officer, the test result, the relative whose mood decides the week. None of them is denied a role, and none is handed the title.",
            "bn": "কাজে লাগানোর আগে সীমাটা বলে নেওয়া দরকার। আয়াত সেই লোকদের বর্ণনা করছে যারা এমন আযাবের তারিখ চাইছিল যা তারা বিশ্বাসই করত না, আর জীবিত কোনো মানুষ বা জনগোষ্ঠীর ব্যাপারে এটি কোনো রায় দেয় না। সা'দীর কথাটাও সতর্কবাণী, আগেই দিয়ে দেওয়া দণ্ড নয়। পাঠকের জন্য আয়াতের ব্যবহার নিজের উপরেই, আর শুরু সেই অভ্যাস থেকে, যে হাতের মালিকানাই নেই সেখান থেকে লাভ আর ক্ষতি আশা করা: বস, ভিসা অফিসার, রিপোর্টের ফল, কিংবা যে আত্মীয়ের মেজাজের উপর গোটা সপ্তাহ নির্ভর করে। আয়াত এদের কারও ভূমিকা অস্বীকার করে না, কারও হাতে মালিকানাও তুলে দেয় না।"
          },
          {
            "en": "The second half asks for something else. If the term is running and cannot be shifted, a slow season is not a reprieve but working material. Maududi's reading turns the delay into a period of grace, and the practical form of that is small and datable: a debt settled this month instead of next year, a relationship repaired while both sides are alive, a prayer put back inside its time. No plan moves the term; a plan changes what the term finds finished.",
            "bn": "দ্বিতীয় ভাগ চায় অন্য কিছু। মেয়াদ যদি চলতেই থাকে আর নাড়ানো না যায়, তাহলে ঢিমে সময়টা রেহাই নয়, ওটাই কাজের কাঁচামাল। মওদূদীর পড়া অনুযায়ী দেরিটা আসলে অবকাশের সময়, আর তার বাস্তব চেহারা ছোট এবং তারিখ দিয়ে ধরা যায়: আগামী বছর নয়, এই মাসেই ধারটা শোধ করা; দুই পক্ষ বেঁচে থাকতেই সম্পর্কটা জোড়া লাগানো; নামাজটা তার নিজের ওয়াক্তে ফিরিয়ে আনা। কোনো পরিকল্পনা মেয়াদ নড়ায় না। পরিকল্পনা বদলায় শুধু এটুকু, মেয়াদ এসে কতটা শেষ করা অবস্থায় পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer From the Words",
          "bn": "আয়াতের শব্দ থেকে দোয়া"
        },
        "p": [
          {
            "en": "The commentaries attach no narrated supplication to this verse, so what follows is composed from its own vocabulary and offered as that, not as a Sunnah text. O Allah, I own for myself neither harm nor benefit, and I am not asking You for a date. I ask You for the good You have willed, and that You turn from me what I cannot turn. Make the time You have given me enough, and let it find me ready.",
            "bn": "তাফসীরগুলো এই আয়াতের সঙ্গে বর্ণিত কোনো দোয়া জুড়ে দেয় না। তাই নিচেরটা আয়াতের নিজের শব্দ থেকে সাজানো, সুন্নাহর পাঠ হিসেবে নয়, সাজানো দোয়া হিসেবেই পেশ করা হচ্ছে। হে আল্লাহ, নিজের ক্ষতি বা লাভের মালিক আমি নই, আর আমি আপনার কাছে কোনো তারিখ চাইছি না। আমি চাইছি সেই কল্যাণ যা আপনি চেয়েছেন, আর চাইছি আপনি আমার থেকে তা সরিয়ে দিন যা সরানোর ক্ষমতা আমার কখনোই ছিল না। আপনার দেওয়া সময়টুকু যথেষ্ট করে দিন, আর যেন সে আমাকে প্রস্তুত অবস্থায় পায়।"
          },
          {
            "en": "A shorter form stays inside the verse's second half and takes 63:11 with it. My Lord, my term is with You and it does not move; do not let it find my account still open. Plainest of all is to recite the verse and stop at illa ma sha'Allah, the place where the Prophet ﷺ was told to leave the whole matter, letting the sentence say to Allah what it was sent to say to the people who asked.",
            "bn": "আরও ছোট একটা রূপ আয়াতের দ্বিতীয় ভাগের ভেতরেই থাকে, সঙ্গে নেয় ৬৩:১১। হে আমার রব, আমার মেয়াদ আপনার কাছে, সেটা নড়ে না; সে যেন আমার হিসাব খোলা অবস্থায় আমাকে না পায়। সবচেয়ে সহজ পথটাও আছে, আয়াতটাই পড়া আর ইল্লা মা শা-আল্লাহ পর্যন্ত এসে থামা। ওই জায়গাতেই নবী ﷺ-কে গোটা ব্যাপারটা ছেড়ে দিতে বলা হয়েছিল। বাক্যটা যা প্রশ্নকারীদের বলার জন্য এসেছিল, সেটাই আল্লাহকে বলতে দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About My Own Term",
          "bn": "নিজের মেয়াদ নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Five to sit with, and they are about you rather than about Makkah. When something I badly want is delayed, do I conclude it is not coming, or that the time is not up? Which person in my life have I quietly made the owner of my harm and my benefit? What am I waiting for a date on, and what would I do this week if none is given? Where has a long grace made me careless instead of ready?",
            "bn": "পাঁচটি প্রশ্ন নিয়ে বসুন, আর এগুলো মক্কা নিয়ে নয়, আপনাকে নিয়ে। ভীষণভাবে চাওয়া কিছু দেরি হলে আমি কি ধরে নিই জিনিসটা আসছেই না, নাকি বুঝি সময়টা এখনো ফুরায়নি? আমার জীবনের কোন মানুষটাকে আমি চুপচাপ আমার ক্ষতি আর লাভের মালিক বানিয়ে রেখেছি? কোন বিষয়ে আমি তারিখের অপেক্ষায় আছি, আর তারিখ না পেলে এই সপ্তাহে আমি কী করব? লম্বা অবকাশ কোথায় আমাকে প্রস্তুত না করে বেপরোয়া করে তুলেছে?"
          },
          {
            "en": "A last question from the disclaimer's side. The Prophet ﷺ was made to say in public that he held no title to his own good or his own trouble. If that was the standing of the best of creation before his Lord, what am I claiming when I speak of my plans as though the timing belonged to me? Answer it before the next delay arrives, because when the term comes it will not wait an hour.",
            "bn": "শেষ প্রশ্নটা অস্বীকৃতির দিক থেকে। নবী ﷺ-কে প্রকাশ্যে বলতে বলা হয়েছিল, নিজের ভালো বা নিজের বিপদের উপর তাঁর কোনো মালিকানা নেই। সৃষ্টির সেরা মানুষটির অবস্থান যদি তাঁর রবের সামনে এই হয়, তাহলে নিজের পরিকল্পনার কথা এমনভাবে বলার সময় আমি আসলে কী দাবি করছি, যেন সময়টা আমার হাতে? পরের দেরিটা আসার আগেই জবাব দিয়ে রাখুন, কারণ মেয়াদ এসে গেলে সে এক ঘণ্টাও অপেক্ষা করে না।"
          }
        ]
      }
    ]
  },
  "10:54": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Oath",
          "bn": "কসমের ঠিক পরেই"
        },
        "p": [
          {
            "en": "A few verses earlier, in 10:48, the deniers asked mata hadha al-wa'd, when is this promise? The answer runs through 10:49 to 10:52: every nation has its term, the punishment may come by night or by day, and belief offered once it has fallen is met with one word, al-an, now? In 10:53 they ask whether it is true, and the Messenger ﷺ is told to answer on oath: yes, by my Lord, it is the truth. This verse follows straight on, and shows what that truth looks like when it arrives.",
            "bn": "কয়েক আয়াত আগে, ১০:৪৮ আয়াতে, অস্বীকারকারীরা জানতে চেয়েছিল: মাতা হাযাল ওয়া'দ, এই প্রতিশ্রুতি কবে? জবাব চলেছে ১০:৪৯ থেকে ১০:৫২ পর্যন্ত। প্রত্যেক জাতির জন্য নির্দিষ্ট সময় আছে। শাস্তি রাতে আসতে পারে, দিনেও আসতে পারে। আর শাস্তি নেমে আসার পর যে ঈমান আনা হয়, তার জবাব একটি শব্দ: আল-আন, এখন? ১০:৫৩ আয়াতে তারা জিজ্ঞেস করে, এটা কি সত্য? রাসূল ﷺ-কে কসম করে জবাব দিতে বলা হয়: হ্যাঁ, আমার রবের কসম, এটা সত্য। এই আয়াত ঠিক তার পরেই আসে। সেই সত্য যখন সামনে এসে দাঁড়াবে, তখন দৃশ্যটা কেমন হবে, আয়াত তা দেখায়।"
          },
          {
            "en": "The verse has twenty-one words and four movements. First comes a condition that can never be met: wa law anna li-kulli nafsin zalamat ma fi al-ard, if every soul that did wrong owned all that is in the earth, la-iftadat bihi, it would offer it as ransom. Then a scene: wa asarru an-nadama lamma ra'awu al-'adhab, they kept, or showed, their regret when they saw the punishment. Then a verdict: wa qudiya baynahum bi-l-qist, judgement was given between them in justice. Last, a guarantee: wa hum la yuzlamun, and they are not wronged.",
            "bn": "আয়াতে একুশটি শব্দ, আর তার চারটি ধাপ। প্রথমে এমন এক শর্ত, যা কখনো পূরণ হওয়ার নয়: ওয়া লাও আন্না লিকুল্লি নাফসিন যালামাত মা ফিল আরদ, যুলম করেছে এমন প্রত্যেক প্রাণ যদি পৃথিবীর সব কিছুর মালিক হত, লাফতাদাত বিহী, তবে মুক্তিপণ হিসেবে সবটাই দিয়ে দিত। তারপর একটি দৃশ্য: ওয়া আসাররুন নাদামাতা লাম্মা রাআউল আযাব, শাস্তি দেখে তারা অনুশোচনা গোপন করল, অথবা প্রকাশ করল। তারপর রায়: ওয়া কুদিয়া বাইনাহুম বিলকিসত, ন্যায়ের সঙ্গে তাদের মাঝে ফায়সালা হল। শেষে একটি নিশ্চয়তা: ওয়া হুম লা ইউযলামূন, তাদের উপর যুলম করা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Wrong Is Meant",
          "bn": "কোন যুলমের কথা"
        },
        "p": [
          {
            "en": "Nafsin zalamat: a soul that did wrong. The commentators take the wrong here to be the gravest kind, and they name it in slightly different ways. At-Tabari glosses it as a soul that disbelieved in Allah, and then defines its zulm in this place: its worship of one who has no right to be worshipped, and its leaving the obedience of the One whose obedience was due. Al-Qurtubi and al-Baghawi both gloss zalamat as ashrakat, it associated partners with Allah; al-Qurtubi adds wa kafarat, and disbelieved, and the Muyassar says the same.",
            "bn": "নাফসিন যালামাত: যুলম করেছে এমন প্রাণ। তাফসীরকারদের মতে এখানে যুলম মানে সবচেয়ে বড় যুলম, যদিও প্রত্যেকে তা একটু ভিন্নভাবে বলেন। তাবারী বলেন, এ সেই প্রাণ যে আল্লাহকে অস্বীকার করেছে। তারপর তিনি এই জায়গায় যুলমের সংজ্ঞা দেন। যে ইবাদতের হকদার নয় তার ইবাদত করা, আর যাঁর আনুগত্য করা ফরজ ছিল তাঁর আনুগত্য ছেড়ে দেওয়া। কুরতুবী ও বাগাভী দুজনেই যালামাত-এর অর্থ করেন আশরাকাত, অর্থাৎ সে আল্লাহর সঙ্গে শরিক করেছে। কুরতুবী সঙ্গে যোগ করেন ওয়া কাফারাত, আর কুফরি করেছে। মুয়াসসারও একই কথা বলে।"
          },
          {
            "en": "As-Sa'di draws the line a little wider: a soul that wronged bi-l-kufr wa-l-ma'asi, by disbelief and by acts of disobedience. The other texts keep to shirk and disbelief, and the difference is left visible. Notice also a turn in the Arabic grammar. The verse begins with a single soul, kull nafs, and its verb zalamat is singular; with asarru the verb becomes plural. The offer is pictured soul by soul, each alone with what it would hand over. The regret is pictured as a crowd.",
            "bn": "সা'দী সীমাটা একটু বড় করে টানেন: যে প্রাণ যুলম করেছে বিলকুফরি ওয়াল মাআসী, কুফরি দিয়ে এবং নাফরমানি দিয়ে। এই আয়াতের জন্য সংগৃহীত বাকি তাফসীরগুলো শিরক ও কুফরিতেই থেমে থাকে। তাই পার্থক্যটা সত্যিকারের, আর এখানে তা খোলা রাখা হল। আরবি ব্যাকরণের একটা মোড়ও লক্ষ করার মতো। আয়াত শুরু হয় একক প্রাণ দিয়ে, কুল্লু নাফস, আর তার ক্রিয়া যালামাত একবচন। আসাররূ-তে এসে ক্রিয়া হয়ে যায় বহুবচন। মুক্তিপণের প্রস্তাবের ছবি আঁকা হয় প্রাণ ধরে ধরে, প্রত্যেকে একা, নিজের দেওয়ার জিনিস হাতে নিয়ে। আর অনুশোচনার ছবি আঁকা হয় এক ভিড়ের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole Earth, Still Refused",
          "bn": "গোটা পৃথিবী দিয়েও না"
        },
        "p": [
          {
            "en": "Ma fi al-ard: all that is in the earth. At-Tabari adds min qalil aw kathir, whether little or much, and says the soul would ransom itself with all of it from the punishment of Allah once it saw that punishment with its own eyes. As-Sa'di names the contents: gold, silver and everything else. Al-Qurtubi reads it as possession, mulkan, as though the whole earth were the soul's property. Al-Baghawi defines the act itself: al-iftida' here is handing over that by which a person would be saved from the punishment.",
            "bn": "মা ফিল আরদ: পৃথিবীতে যা কিছু আছে। তাবারী যোগ করেন মিন কালীলিন আও কাসীর, অল্প হোক বা বেশি। তিনি বলেন, আল্লাহর শাস্তি নিজের চোখে দেখার পর সেই প্রাণ এর সবটা দিয়েই নিজেকে ছাড়িয়ে নিতে চাইত। সা'দী জিনিসগুলোর নাম বলেন: সোনা, রুপা আর বাকি সব। কুরতুবী একে পড়েন মালিকানা হিসেবে, মুলকান, যেন গোটা পৃথিবী ওই প্রাণের সম্পত্তি। বাগাভী কাজটার সংজ্ঞা দেন। তাঁর মতে এখানে ইফতিদা মানে এমন কিছু দিয়ে দেওয়া, যার বিনিময়ে শাস্তি থেকে রেহাই মেলে।"
          },
          {
            "en": "The verse says the soul would offer. It does not say the offer would be taken, and the commentators fill that silence. Ibn Kathir's Arabic puts it as a wish: when the Resurrection comes, the disbeliever will wish he could ransom himself with the earth's fill of gold. Al-Qurtubi adds wa la yuqbalu minha, and it would not be accepted, and cites 3:91, where the earth's fill of gold is refused from whoever died a disbeliever. As-Sa'di says it would not have helped, for benefit and harm, reward and punishment, rest on deeds, good and bad.",
            "bn": "আয়াত বলে, সেই প্রাণ দিতে চাইত। দান কবুল হবে কি না, সে কথা আয়াত বলে না, আর তাফসীরকারেরা এই নীরবতা পূরণ করেন। ইবন কাসীরের আরবি তাফসীরে এটা এক আকাঙ্ক্ষা। কিয়ামত কায়েম হলে কাফির চাইবে, পৃথিবীভরা সোনা দিয়ে যদি নিজেকে ছাড়িয়ে নিতে পারত! কুরতুবী যোগ করেন ওয়া লা ইউকবালু মিনহা, অর্থাৎ তা কবুল করা হবে না। প্রমাণ হিসেবে তিনি আনেন ৩:৯১, যেখানে কাফির অবস্থায় মৃত ব্যক্তির কাছ থেকে পৃথিবীভরা সোনাও গ্রহণ করা হবে না। সা'দী বলেন, এতে কোনো লাভ হত না। কারণ লাভ-ক্ষতি আর সওয়াব-শাস্তি, সবই নির্ভর করে ভালো আর মন্দ আমলের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ransom Across the Book",
          "bn": "কুরআনের পাতায় পাতায় মুক্তিপণ"
        },
        "p": [
          {
            "en": "The image recurs, and each time something is added. In 5:36 those who disbelieve have all that is in the earth and the like of it with it, to ransom themselves from the punishment of the Day of Resurrection, and it is not accepted. In 13:18 it is those who did not answer their Lord, and in 39:47 those who did wrong, with the same doubled earth; 39:47 adds that there will appear to them from Allah what they had never reckoned with.",
            "bn": "ছবিটা বারবার ফিরে আসে, আর প্রতিবার কিছু না কিছু যোগ হয়। ৫:৩৬ আয়াতে কাফিরদের হাতে পৃথিবীর সব কিছু, সঙ্গে আরও ততখানি, কিয়ামতের শাস্তি থেকে বাঁচার মুক্তিপণ হিসেবে। তবু তা কবুল হয় না। ১৩:১৮ আয়াতে তারা, যারা রবের ডাকে সাড়া দেয়নি। ৩৯:৪৭ আয়াতে তারা, যারা যুলম করেছে, আর সেখানেও পৃথিবী দ্বিগুণ। ৩৯:৪৭ আরও বলে, আল্লাহর কাছ থেকে তাদের সামনে এমন কিছু প্রকাশ পাবে যা তারা কখনো কল্পনাও করেনি।"
          },
          {
            "en": "Surat al-Ma'arij turns the price from property to people. In 70:11 to 70:14 the criminal would ransom himself from that Day's punishment with his children, his wife and his brother, the kin who sheltered him, and everyone on earth, if only it would save him. Read together, these verses close every exit that wealth or family seem to offer, and leave what 3:91 names: the state in which a person dies.",
            "bn": "সূরা মাআরিজ দামের তালিকা সম্পদ থেকে সরিয়ে মানুষে নিয়ে যায়। ৭০:১১ থেকে ৭০:১৪ আয়াতে অপরাধী সেদিনের শাস্তি থেকে বাঁচতে দিয়ে দিতে চাইবে তার সন্তানদের, স্ত্রীকে, ভাইকে, যে আত্মীয়গোষ্ঠী তাকে আশ্রয় দিত তাদের, এমনকি দুনিয়ার সবাইকে, যদি তাতে সে রক্ষা পায়। আয়াতগুলো পাশাপাশি পড়লে দেখা যায়, সম্পদ বা পরিবার যত পথ খোলা রাখে বলে মনে হয়, সবই বন্ধ। বাকি থাকে শুধু সেটা, যার নাম ৩:৯১ আয়াত দিয়েছে: মানুষ কোন অবস্থায় মারা গেল।"
          },
          {
            "en": "A sound narration makes the same point as a conversation, though none of the commentaries fetched for this verse attaches it here. Al-Bukhari records from Anas ibn Malik (RA) that the Prophet ﷺ used to say: \"A disbeliever will be brought on the Day of Resurrection and will be asked, 'Suppose you had as much gold as to fill the earth, would you offer it to ransom yourself?' He will reply, 'Yes.' Then it will be said to him, 'You were asked for something easier than that.'\" It is in his Sahih, number 6538; the translator glosses the easier thing as joining none in worship with Allah.",
            "bn": "একটি সহীহ বর্ণনা একই কথা বলে কথোপকথনের ভঙ্গিতে, যদিও এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর একে এখানে যুক্ত করেনি। বুখারী আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলতেন: \"কিয়ামতের দিন এক কাফিরকে আনা হবে এবং তাকে জিজ্ঞেস করা হবে, 'বল তো, তোমার যদি পৃথিবীভরা সোনা থাকত, তুমি কি তা দিয়ে নিজেকে ছাড়িয়ে নিতে?' সে বলবে, 'হ্যাঁ।' তখন তাকে বলা হবে, 'তোমার কাছে তো এর চেয়ে অনেক সহজ জিনিস চাওয়া হয়েছিল।'\" হাদীসটি তাঁর সহীহ গ্রন্থে আছে, হাদীস নম্বর ৬৫৩৮। অনুবাদক সেই সহজ জিনিসের ব্যাখ্যা দিয়েছেন এভাবে: আল্লাহর ইবাদতে কাউকে শরিক না করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Hidden From Those Who Followed",
          "bn": "অনুসারীদের কাছ থেকে আড়াল"
        },
        "p": [
          {
            "en": "Wa asarru an-nadama. The verb asarra usually means to keep a thing secret, and at-Tabari reads it so, with a particular cast. He says the leaders of these idolaters hid their regret from their weak and lowly followers, when they saw the punishment of Allah surrounding them and were certain it would fall on them. Al-Baghawi gives the same reading as one opinion and supplies its motive: the leaders hid it from the weak for fear of their blame and their taunts. Al-Qurtubi's first gloss agrees: they hid it, meaning their leaders, from their followers.",
            "bn": "ওয়া আসাররুন নাদামাহ। আসাররা ক্রিয়ার সাধারণ অর্থ কোনো কিছু গোপন রাখা। তাবারী এ অর্থই নেন, তবে একটা বিশেষ রং দিয়ে। তাঁর মতে এই মুশরিকদের নেতারা তাদের দুর্বল ও নিচুতলার অনুসারীদের কাছ থেকে নিজেদের অনুশোচনা লুকিয়ে রেখেছিল। তখন তারা দেখছিল আল্লাহর শাস্তি তাদের ঘিরে ফেলেছে, আর নিশ্চিত হয়ে গিয়েছিল যে তা তাদের উপর পড়বেই। বাগাভী একই পাঠকে একটি মত হিসেবে আনেন, আর কারণটাও বলেন: দুর্বলদের তিরস্কার আর খোঁটার ভয়ে নেতারা তা লুকিয়েছিল। কুরতুবীর প্রথম ব্যাখ্যাও এক: তারা মানে তাদের নেতারা, অনুসারীদের কাছ থেকে তা গোপন করেছিল।"
          },
          {
            "en": "The Muyassar keeps the secrecy but not the leaders: those who did wrong hid their grief, hasratahum, when they saw the punishment falling on all of them. Ibn Kathir's Arabic repeats the clause without a gloss, and the English abridgement renders it, they would feel in their hearts regret. The Qur'an uses the same five Arabic words once more, in 34:33, and there they come inside an exchange between those who were made weak and those who were arrogant, in 34:31 to 34:33. The commentaries fetched here do not draw that link.",
            "bn": "মুয়াসসার গোপন রাখার অর্থটা রাখে, কিন্তু নেতাদের কথা আনে না। তার ভাষায়, যারা যুলম করেছিল তারা নিজেদের আফসোস, হাসরাতাহুম, লুকিয়ে রাখল, যখন দেখল শাস্তি তাদের সবার উপর নেমে আসছে। ইবন কাসীরের আরবি তাফসীর বাক্যটি ব্যাখ্যা ছাড়াই উদ্ধৃত করে। তার ইংরেজি সংক্ষেপে অর্থ করা হয়েছে, তারা মনে মনে অনুশোচনা অনুভব করবে। আরবি এই পাঁচটি শব্দ কুরআনে আরেকবার এসেছে, ৩৪:৩৩ আয়াতে। সেখানে তা আসে দুর্বল করে রাখা লোক আর অহংকারীদের পারস্পরিক কথাকাটাকাটির মাঝে, ৩৪:৩১ থেকে ৩৪:৩৩ পর্যন্ত। এখানে সংগৃহীত তাফসীরগুলো এই যোগসূত্র টানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb With Two Faces",
          "bn": "এক ক্রিয়ার দুই মুখ"
        },
        "p": [
          {
            "en": "Others read the verb the opposite way. Al-Baghawi reports from Abu 'Ubayda that asarru here means azharu, they showed their regret, because that Day is not a day for holding back and keeping up appearances, yawm tasabbur wa tasannu'. Al-Qurtubi records the same view and gives its lexical ground: asarra belongs to the addad, words that carry two opposite meanings. The evidence he gives for it is that the Hereafter is not a place for putting on a brave face, dar tajallud wa tasabbur.",
            "bn": "কেউ কেউ ক্রিয়াটা পড়েন ঠিক উল্টো অর্থে। বাগাভী আবু উবাইদা থেকে বর্ণনা করেন, এখানে আসাররূ মানে আযহারূ, তারা অনুশোচনা প্রকাশ করল। কারণ সেদিন নিজেকে সামলে রাখা আর ভান করে থাকার দিন নয়, ইয়াওমু তাসাব্বুরিন ওয়া তাসান্নু। কুরতুবীও এই মত উল্লেখ করেন এবং তার ভাষাগত ভিত্তি দেখান। আসাররা শব্দটি আযদাদের অন্তর্ভুক্ত, অর্থাৎ এমন শব্দ যার দুটি পরস্পরবিরোধী অর্থ আছে। এর পক্ষে তাঁর দলিল: আখিরাত সাহস দেখানোর বা ধৈর্যের মুখোশ পরার জায়গা নয়, দারু তাজাল্লুদিন ওয়া তাসাব্বুর।"
          },
          {
            "en": "Al-Qurtubi then records two further readings. One says they felt the pain of grief inside their hearts, because regret is not something that can be put on display, and he quotes the poet Kuthayyir using fa-asrartu an-nadama, so I hid my regret, in a line about the day a crier called for Ghadira's camels. The other is from al-Mubarrad: the regret showed in the asirra of their faces, the creases of the forehead, singular sirar. The texts hold both, hidden and shown, and this article leaves the two standing.",
            "bn": "এরপর কুরতুবী আরও দুটি পাঠ উল্লেখ করেন। একটি হল, তারা অন্তরের ভেতরে আফসোসের যন্ত্রণা অনুভব করেছিল, কারণ অনুশোচনা বাইরে দেখানোর জিনিস নয়। এর সমর্থনে তিনি কবি কুসাইয়িরের একটি পঙক্তি আনেন, যেখানে আছে ফা-আসরারতুন নাদামাহ, আমি অনুশোচনা লুকিয়ে রাখলাম। পঙক্তিটি সেই দিনের, যেদিন এক ঘোষক গাদিরার উটের কথা হাঁক দিয়েছিল। অন্যটি মুবাররাদের মত: অনুশোচনা ফুটে উঠেছিল তাদের চেহারার আসিররায়, অর্থাৎ কপালের ভাঁজে, যার একবচন সিরার। তাফসীরে দুটিই আছে, লুকানো আর প্রকাশিত। এই প্রবন্ধ দুটিকেই দাঁড়িয়ে থাকতে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Regret That Clings",
          "bn": "যে অনুশোচনা লেগে থাকে"
        },
        "p": [
          {
            "en": "Al-Qurtubi also stops on the noun. An-nadama, he says, is grief, hasra, at something that happened or something that was missed, and its root sense is luzum, clinging. From it comes nadim, a boon companion, because he keeps to the gatherings. Another view he records takes nadam as a reversal of d-m-n, which also means clinging: the mudmin is the man who cannot leave the wine, and dimna is the rancour that stays lodged in the breast. On this account regret is not a passing pang. It stays.",
            "bn": "কুরতুবী বিশেষ্যটির কাছেও থামেন। তাঁর মতে আন-নাদামাহ হল হাসরাহ, এমন কিছুর জন্য আফসোস যা ঘটে গেছে বা হাতছাড়া হয়ে গেছে। এর মূল অর্থ লুযূম, লেগে থাকা। এখান থেকেই নাদীম শব্দ, অর্থাৎ আসরের সঙ্গী, কারণ সে মজলিস ছেড়ে নড়ে না। তিনি আরেকটি মতও উল্লেখ করেন। সে মতে নাদাম শব্দটি দ-ম-ন ধাতুর উল্টানো রূপ, যার অর্থও লেগে থাকা। মুদমিন সে, যে মদ ছাড়তে পারে না। আর দিমনাহ হল সেই বিদ্বেষ, যা বুকের ভেতর গেঁথে থাকে। এই ব্যাখ্যায় অনুশোচনা ক্ষণিকের খোঁচা নয়। তা থেকে যায়।"
          },
          {
            "en": "As-Sa'di gives the content of the regret and its timing in a few words: nadimu 'ala ma qaddamu, they regretted what they had sent ahead, wa lata hina manas, and it was no time for escape, a phrase the Qur'an uses in 38:3. Ma'arif al-Qur'an, explaining the word now? in 10:51, says that once the punishment has struck, repentance is not accepted, and that believing and repenting at the agony of death is not credible before Allah. Regret felt before that point can still become tawbah. Regret felt after it only clings.",
            "bn": "অনুশোচনার বিষয় আর তার সময়, দুটোই সা'দী অল্প কথায় বলে দেন: নাদিমূ আলা মা কাদ্দামূ, যা আগে পাঠিয়েছিল তার জন্য তারা অনুতপ্ত হল, ওয়া লাতা হীনা মানাস, অথচ তখন আর পালানোর সময় নেই। শেষ কথাটি কুরআনে এসেছে ৩৮:৩ আয়াতে। মাআরিফুল কুরআন ১০:৫১ আয়াতের আল-আন, এখন?, শব্দটির ব্যাখ্যায় বলে, শাস্তি নেমে এলে তওবা আর কবুল হয় না। মৃত্যুযন্ত্রণার সময় ঈমান আনা বা তওবা করাও আল্লাহর কাছে গ্রহণযোগ্য নয়। সেই সীমার আগে যে অনুশোচনা, তা এখনো তওবায় বদলাতে পারে। সীমার পরে অনুশোচনা শুধু লেগেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Judged Between Them in Qist",
          "bn": "কিসতের সঙ্গে ফায়সালা"
        },
        "p": [
          {
            "en": "Wa qudiya baynahum bi-l-qist: and judgement was given between them in justice. Between whom? At-Tabari answers that Allah judged that Day between the followers and the leaders among them, with justice. Al-Qurtubi says the same: between the leaders and the lowly, bi-l-'adl. As-Sa'di does not name the parties and describes the qist instead: complete justice, with no wrong and no injustice in it in any respect.",
            "bn": "ওয়া কুদিয়া বাইনাহুম বিলকিসত: আর ন্যায়ের সঙ্গে তাদের মাঝে ফায়সালা করা হল। কাদের মাঝে? তাবারীর জবাব, সেদিন আল্লাহ তাদের অনুসারী আর নেতাদের মাঝে ন্যায়বিচার করলেন। কুরতুবীও একই কথা বলেন: নেতা আর নিচুতলার লোকদের মাঝে, বিল-আদল। সা'দী পক্ষগুলোর নাম বলেন না। তিনি বরং কিসতের বর্ণনা দেন: পূর্ণ ন্যায়, যাতে কোনো দিক থেকে এতটুকু যুলম বা অবিচার নেই।"
          },
          {
            "en": "Al-Baghawi glosses the clause differently: furigha min 'adhabihim, their punishment was settled and done with. Ibn Kathir's Arabic glosses bi-l-qist as bi-l-haqq, with the truth, and the Muyassar simply says Allah judged between them with justice. Then the last clause, wa hum la yuzlamun, and they are not wronged. At-Tabari explains it in three parts: Allah punishes none of them except for his own offence, takes no one for another's sin, and punishes only one whom He had, in this world, left without excuse, warned, and sent proof after proof.",
            "bn": "বাগাভী বাক্যটির ব্যাখ্যা দেন ভিন্নভাবে: ফুরিগা মিন আযাবিহিম, তাদের শাস্তির বিষয়টি চূড়ান্ত করে শেষ করা হল। ইবন কাসীরের আরবি তাফসীরে বিলকিসত-এর অর্থ বিলহাক্ক, সত্যের সঙ্গে। মুয়াসসার সোজা বলে, আল্লাহ ন্যায়ের সঙ্গে তাদের মাঝে ফায়সালা করলেন। তারপর শেষ বাক্য, ওয়া হুম লা ইউযলামূন, তাদের উপর যুলম করা হবে না। তাবারী এর তিনটি দিক খুলে বলেন। আল্লাহ কাউকে তার নিজের অপরাধ ছাড়া শাস্তি দেন না। একজনের গুনাহে আরেকজনকে ধরেন না। আর শাস্তি দেন কেবল তাকেই, দুনিয়াতে যার সব ওজর তিনি শেষ করে দিয়েছিলেন, যাকে সতর্ক করেছিলেন, যার কাছে একের পর এক প্রমাণ পাঠিয়েছিলেন।"
          },
          {
            "en": "The Muyassar gives the reason in one line: Allah punishes no one except for his sin. Notice how the verse closes on its opening. It began with nafsin zalamat, a soul that did wrong, and it ends with la yuzlamun, they are not wronged, the same Arabic root z-l-m turned from active to passive. Nothing on that Day is laid on them that was not theirs, and nothing they did is laid on anyone else.",
            "bn": "মুয়াসসার কারণটা এক বাক্যে বলে: আল্লাহ কাউকে তার গুনাহ ছাড়া শাস্তি দেন না। লক্ষ করুন, আয়াত যেখানে শুরু, সেখানেই ফিরে এসে শেষ হয়। শুরু হয়েছিল নাফসিন যালামাত দিয়ে, যে প্রাণ যুলম করেছে। শেষ হয় লা ইউযলামূন দিয়ে, তাদের উপর যুলম করা হবে না। আরবি একই ধাতু য-ল-ম, কর্তৃবাচ্য থেকে কর্মবাচ্যে ঘুরে গেছে। সেদিন তাদের ঘাড়ে এমন কিছু চাপানো হবে না যা তাদের নয়, আর তাদের কাজের ভার অন্য কারও উপর পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Paying the Easier Price Now",
          "bn": "সহজ দামটা এখনই দেওয়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes souls that did wrong, and leaders and followers, on the Day of Judgement, as the text describes them. It licenses nothing against any living person or community. It does not tell anyone which of the people around him are those souls, and it gives no warrant to point at a group and say: those are the ones who will offer the earth. The verdict here belongs to Allah alone, given bi-l-qist, and the soul this verse is facing is the reader's own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বিচার দিবসে যুলমকারী প্রাণগুলোর, নেতা আর অনুসারীদের বর্ণনা দেয়, ঠিক যেভাবে কুরআন তাদের বর্ণনা দিয়েছে। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আশপাশের কারা সেই প্রাণ, এ আয়াত কাউকে তা বলে দেয় না। কোনো দলের দিকে আঙুল তুলে বলার অধিকারও দেয় না যে, এরাই পৃথিবী দিয়ে মুক্তি কিনতে চাইবে। এখানে রায় কেবল আল্লাহর, আর তা কিসতের সঙ্গে। আয়াত যে প্রাণের মুখোমুখি দাঁড়িয়ে, সে পাঠকের নিজের প্রাণ।"
          },
          {
            "en": "Turned inward, the verse asks about two things. The first is price. Everything I am working to own would, on that Day, be handed over in a moment and still buy nothing; as-Sa'di's line moves the weight onto deeds. The narration of Anas (RA) names the easier price, asked of me already. The second is regret. If the leaders hid theirs from those who followed them, then anyone whom others follow, a parent, a teacher, an elder, has reason to admit a wrong now, in front of them, while admitting it can still change something.",
            "bn": "নিজের দিকে ফেরালে আয়াত দুটি বিষয়ে প্রশ্ন করে। প্রথমটি দাম। যা কিছুর মালিক হতে আমি খাটছি, সেদিন তা এক মুহূর্তে দিয়ে দিতাম, তবু কিছুই কেনা যেত না। সা'দীর কথা ভারটা সরিয়ে আমলের উপর রাখে। আনাস (রাঃ)-এর বর্ণনা সেই সহজ দামের কথা বলে, যা আমার কাছে আগেই চাওয়া হয়েছে। দ্বিতীয়টি অনুশোচনা। নেতারা যদি অনুসারীদের কাছ থেকে নিজেদের অনুশোচনা লুকিয়ে থাকে, তবে যাকে অন্যরা অনুসরণ করে, বাবা-মা, শিক্ষক বা মুরুব্বি, তার কারণ আছে এখনই তাদের সামনে ভুল স্বীকার করার। যতক্ষণ স্বীকারে কিছু বদলায়, ততক্ষণই।"
          }
        ]
      }
    ]
  },
  "10:57": {
    "sections": [
      {
        "h": {
          "en": "After Ransom, Regret and Return",
          "bn": "মুক্তিপণ, অনুশোচনা আর ফিরে যাওয়ার পর"
        },
        "p": [
          {
            "en": "The verses just before this verse stand at the Day of Judgement. In 10:54 every soul that did wrong would offer the whole earth as ransom if it owned it, and hides its regret on seeing the punishment. Then come 10:55 and 10:56: the promise of Allah is true, and to Him you will be returned. Ma'arif al-Qur'an reads the next two verses as the way out shown after those warnings: the source of deliverance is the Qur'an, and the Messenger ﷺ who brought it.",
            "bn": "এর ঠিক আগের আয়াতগুলো দাঁড়িয়ে আছে বিচার দিবসে। ১০:৫৪ আয়াতে বলা হয়েছে, যে-ই যুলম করেছে, গোটা পৃথিবী তার হলে সে তা মুক্তিপণ হিসেবে দিয়ে দিত। আর শাস্তি দেখে সে মনের অনুশোচনা লুকিয়ে রাখে। তারপর ১০:৫৫ ও ১০:৫৬: আল্লাহর ওয়াদা সত্য, আর তাঁর কাছেই তোমাদের ফিরতে হবে। মাআরিফুল কুরআনের মতে এই সতর্কবাণীগুলোর পর পরের দুই আয়াত বেরোনোর পথ দেখায়। মুক্তির উৎস কুরআন, আর সেই রাসূল ﷺ যিনি তা নিয়ে এসেছেন।"
          },
          {
            "en": "The verse opens ya ayyuha an-nas, O mankind, and the commentators do not draw the circle in the same place. At-Tabari has Allah saying it to His creation, li-khalqihi. Ibn Kathir reads it as Allah reminding His creation of His favour in sending down the Qur'an, and as-Sa'di as Allah encouraging people to turn towards this Book by naming its qualities. Al-Qurtubi is narrower: O mankind, he says, means Quraysh. The texts give both readings, and this article leaves them side by side.",
            "bn": "আয়াতের শুরু ইয়া আইয়ুহান নাস, হে মানুষ। কিন্তু এই ডাকের পরিধি তাফসীরকারেরা এক জায়গায় টানেন না। তাবারীর ভাষায় আল্লাহ কথাটি বলছেন তাঁর সৃষ্টিকে, লিখালকিহী। ইবন কাসীর একে পড়েন সৃষ্টির প্রতি আল্লাহর অনুগ্রহের স্মরণ হিসেবে, কারণ তিনি কুরআন নাজিল করেছেন। সা'দীর মতে আল্লাহ এই কিতাবের গুণগুলো তুলে ধরে মানুষকে এর দিকে ফিরতে উৎসাহ দিচ্ছেন। কুরতুবী পরিধিটা ছোট করেন। তাঁর মতে হে মানুষ মানে কুরাইশ। দুই পাঠই তাফসীরে আছে, এই প্রবন্ধ দুটোকেই পাশাপাশি রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Book, Four Names",
          "bn": "এক কিতাব, চার নাম"
        },
        "p": [
          {
            "en": "Qad ja'atkum, there has come to you, and every commentator fetched for this verse who names what has come names the Qur'an. At-Tabari says Allah means by it the Qur'an, which is the admonition from Allah. Ibn Kathir opens with the mighty Qur'an sent down to His noble Messenger. Al-Qurtubi glosses the phrase as the Qur'an, in which there are admonitions and wisdom, and the Muyassar names the Qur'an and the verses and lessons it contains, given to put right your character and your deeds.",
            "bn": "কাদ জাআতকুম, তোমাদের কাছে এসেছে। এই আয়াতের যত তাফসীর দেখা হয়েছে, তার যেগুলো বলে কী এসেছে, সবগুলোই নাম নেয় কুরআনের। তাবারী বলেন, এর দ্বারা আল্লাহ বোঝাচ্ছেন কুরআন, আর কুরআনই আল্লাহর পক্ষ থেকে আসা উপদেশ। ইবন কাসীর শুরু করেন সেই মহান কুরআনের কথা দিয়ে, যা তিনি তাঁর সম্মানিত রাসূলের উপর নাজিল করেছেন। কুরতুবীর ব্যাখ্যায় এটি কুরআন, যার ভেতরে আছে উপদেশ আর প্রজ্ঞা। মুয়াসসার বলে, এটি কুরআন এবং তার আয়াত ও শিক্ষা, যা এসেছে তোমাদের চরিত্র আর আমল শুধরে দিতে।"
          },
          {
            "en": "Min rabbikum, from your Lord, carries weight. At-Tabari: from your Lord, not invented by Muhammad ﷺ and not made up by anyone, so that you could say you cannot trust it to be sound. Ma'arif: not from a helpless human being who holds no keys to anyone's gain or loss, but from the merciful Lord whose Word admits no error. Then al-Qurtubi adds a point of grammar. All four are qualities of the Qur'an, he says, and the 'and' between them is there to strengthen the praise; he cites a line of poetry in support.",
            "bn": "মির রাব্বিকুম, তোমাদের রবের পক্ষ থেকে। কথাটির ওজন আছে। তাবারী বলেন, এটি তোমাদের রবের কাছ থেকে এসেছে। মুহাম্মাদ ﷺ এটি বানাননি, অন্য কেউও গড়েননি, যাতে তোমরা বলতে পারো, এর সত্যতায় ভরসা নেই। মাআরিফুল কুরআন বলে, এ উপদেশ এমন কোনো অসহায় মানুষের নয়, যার হাতে কারও লাভ-ক্ষতির চাবি নেই। এটি এসেছে দয়াময় রবের কাছ থেকে, যাঁর কথায় কোনো ভুল নেই। এরপর কুরতুবী ব্যাকরণের একটি কথা যোগ করেন। চারটিই কুরআনের গুণ, আর মাঝখানের ‘ও’ এসেছে প্রশংসাকে জোরালো করতে। এর সমর্থনে তিনি একটি কবিতার পঙক্তিও আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Maw'izah, the Warning That Softens",
          "bn": "মাওইযা: যে সতর্কবাণী নরম করে"
        },
        "p": [
          {
            "en": "The first description is maw'izah, an admonition. At-Tabari defines it as a reminder that reminds you of Allah's punishment and makes you fear His threat, and the Muyassar uses nearly the same words. Al-Baghawi gives a single word, tadhkirah, a reminder. Ibn Kathir's gloss is sharper: zajir 'an al-fawahish, something that holds a person back from indecencies. As-Sa'di widens it: it admonishes you and warns you away from the deeds that bring on Allah's displeasure and call for His punishment, and it does this by laying out their effects and the harm they do.",
            "bn": "প্রথম গুণ মাওইযা, উপদেশ। তাবারীর সংজ্ঞায় এটি এমন স্মরণ, যা তোমাদের আল্লাহর শাস্তির কথা মনে করিয়ে দেয় আর তাঁর হুঁশিয়ারির ভয় জাগায়। মুয়াসসারের ভাষাও প্রায় এক। বাগাভী এক শব্দে বলেন, তাযকিরা, স্মরণ। ইবন কাসীরের ব্যাখ্যা আরও ধারালো: যাজির আনিল ফাওয়াহিশ, যা মানুষকে অশ্লীলতা থেকে আটকে রাখে। সা'দী পরিধিটা বাড়ান। তাঁর মতে এটি তোমাদের উপদেশ দেয়, আর যেসব আমল আল্লাহর অসন্তুষ্টি ডেকে আনে ও শাস্তির কারণ হয়, সেগুলো থেকে সাবধান করে। কাজটা সে করে সেসব আমলের পরিণাম আর ক্ষতি খুলে দেখিয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an gives the word's inner sense. Wa'z, it says, means setting out what makes the heart soft and receptive, so that it inclines towards Allah and the barrier of heedlessness, built up by too much absorption in worldly life, is removed. It finds the method everywhere in the Book: promise with warning, reward with punishment, success in this world and the next set beside the fate of those who stray.",
            "bn": "মাআরিফুল কুরআন শব্দটির ভেতরের অর্থ খুলে বলে। ওয়াজ মানে এমন কথা তুলে ধরা, যা অন্তরকে নরম আর গ্রহণে প্রস্তুত করে। তখন অন্তর আল্লাহর দিকে ঝোঁকে। দুনিয়ায় অতিরিক্ত ডুবে থাকার কারণে যে গাফলতির দেয়াল উঠেছিল, তা সরে যায়। এই পদ্ধতি সে কিতাবের সবখানে দেখতে পায়: ওয়াদার পাশে হুঁশিয়ারি, পুরস্কারের পাশে শাস্তি, দুনিয়া ও আখিরাতের সাফল্যের পাশে পথভ্রষ্টদের পরিণাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Ignorance, Doubt and Desire",
          "bn": "অজ্ঞতা, সংশয় আর প্রবৃত্তি"
        },
        "p": [
          {
            "en": "Shifa'un lima fis-sudur, a healing for what is in the chests. Al-Baghawi explains the word sadr: it is the place of the heart, the most precious place in a person because it lies next to the heart. The diseases in question are inward. At-Tabari names the first of them: the Qur'an is a remedy for the ignorance in the chests, by which Allah heals the ignorance of the ignorant, cures their disease, and guides through it whom He wills. Al-Baghawi adds: a healing for the blindness of hearts.",
            "bn": "শিফাউল লিমা ফিস সুদূর, বুকের ভেতরে যা আছে তার আরোগ্য। বাগাভী সদর শব্দটি বুঝিয়ে দেন। এটি অন্তরের জায়গা, আর অন্তরের পাশে বলেই মানুষের দেহে সবচেয়ে মূল্যবান জায়গা। তাই এখানে যে রোগের কথা, তা ভেতরের রোগ। তাবারী প্রথম রোগটির নাম বলেন। কুরআন বুকের ভেতরের অজ্ঞতার ওষুধ। এর দ্বারা আল্লাহ অজ্ঞদের অজ্ঞতা সারান, তাদের রোগ দূর করেন, আর যাকে চান এর মাধ্যমে পথ দেখান। বাগাভী যোগ করেন: অন্তরের অন্ধত্বের আরোগ্য।"
          },
          {
            "en": "The others lengthen the list. Ibn Kathir says it heals the chest of shubah and shukuk, confusions and doubts, and that it removes the filth and defilement lodged there. Al-Qurtubi names doubt, hypocrisy, dissent and discord. The Muyassar names ignorance, shirk and the other diseases of the heart. Read together, the lists run from not knowing, through doubting, to concealed unbelief and to worshipping others beside Allah. None of the six Arabic commentaries fetched on 10:57 mentions the body; every disease they name sits in the heart.",
            "bn": "বাকিরা তালিকাটা আরও লম্বা করেন। ইবন কাসীর বলেন, কুরআন বুককে শুবাহ আর শুকূক থেকে, মানে বিভ্রান্তি আর সংশয় থেকে সারিয়ে তোলে। সেখানে জমে থাকা নোংরা আর কলুষও দূর করে। কুরতুবী নাম নেন সংশয়, নিফাক, মতবিরোধ আর বিভেদের। মুয়াসসার বলে অজ্ঞতা, শিরক আর অন্তরের বাকি সব রোগের কথা। সব তালিকা একসঙ্গে পড়লে দেখা যায়, রোগের ধারা শুরু হয় না-জানা থেকে, তারপর সংশয়, তারপর লুকানো কুফর, শেষে আল্লাহর সঙ্গে অন্যের ইবাদত। ১০:৫৭ আয়াতে যে ছয়টি আরবি তাফসীর দেখা হয়েছে, তার কোনোটিই দেহের কথা বলে না। প্রতিটি রোগই অন্তরের।"
          },
          {
            "en": "As-Sa'di sorts the diseases into two kinds and shows how the cure reaches each. Diseases of desire bar a person from submitting to the Shari'ah; diseases of doubt damage certain knowledge. Against desire the Qur'an sets its admonitions, its encouragement and warning, its promise and threat, which breed longing and fear; as these grow with each return to its meanings, Allah's will comes before the self's, and what pleases Him becomes dearer than desire. Against doubt it sets proofs, turned every way, until the heart reaches the highest certainty. When the heart recovers, he adds, the limbs follow it.",
            "bn": "সা'দী রোগগুলোকে দুই ভাগে ভাগ করেন, আর দেখান আরোগ্য কীভাবে প্রতিটিতে পৌঁছায়। প্রবৃত্তির রোগ মানুষকে শরীয়তের কাছে মাথা নোয়াতে দেয় না। সংশয়ের রোগ নিশ্চিত জ্ঞানে ফাটল ধরায়। প্রবৃত্তির বিরুদ্ধে কুরআন রাখে তার উপদেশ, উৎসাহ ও ভীতি, ওয়াদা ও হুঁশিয়ারি। এগুলো জাগায় আকাঙ্ক্ষা আর ভয়। কুরআনের অর্থের কাছে বারবার ফিরলে এ দুটো বাড়ে। তখন নিজের চাওয়ার আগে আসে আল্লাহর চাওয়া, আর তাঁর সন্তুষ্টি প্রবৃত্তির চেয়ে প্রিয় হয়ে ওঠে। সংশয়ের বিরুদ্ধে কুরআন রাখে নানা দিক থেকে সাজানো প্রমাণ, যতক্ষণ না অন্তর ইয়াকীনের সর্বোচ্চ স্তরে পৌঁছায়। তিনি যোগ করেন, অন্তর সুস্থ হলে অঙ্গপ্রত্যঙ্গ তার পেছনে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Only, or Bodies Too",
          "bn": "শুধু অন্তর, নাকি দেহও"
        },
        "p": [
          {
            "en": "Does the healing reach the body as well? Of the commentaries fetched for this verse, only Ma'arif al-Qur'an raises the question, and it reports two views. From Hasan al-Basri, through the later commentary Ruh al-Ma'ani, it quotes that this description shows the Qur'an to be a cure specifically for the diseases of the heart, and not for physical diseases. Other scholars, whom it does not name, held that the Qur'an is a cure for every disease, spiritual or physical. Ma'arif explains why only the heart is named here: its diseases do far more harm.",
            "bn": "আরোগ্য কি দেহ পর্যন্তও পৌঁছায়? এই আয়াতের যত তাফসীর দেখা হয়েছে, তার মধ্যে প্রশ্নটি তোলে কেবল মাআরিফুল কুরআন, আর সে দুটি মত উল্লেখ করে। পরবর্তী যুগের তাফসীর রূহুল মাআনীর সূত্রে সে হাসান বসরীর কথা আনে: এই গুণ থেকে বোঝা যায়, কুরআন বিশেষভাবে অন্তরের রোগের আরোগ্য, দেহের রোগের নয়। অন্য কিছু আলেম, যাঁদের নাম সে বলে না, মনে করতেন কুরআন আত্মিক বা দৈহিক সব রোগেরই আরোগ্য। এখানে কেন শুধু অন্তরের কথা, মাআরিফুল কুরআন তার কারণও বলে: অন্তরের রোগ অনেক বেশি ক্ষতি করে।"
          },
          {
            "en": "Ma'arif takes the second view, and keeps an order inside it: the real purpose of the revelation is to remove the diseases of the heart and soul, and physical cure follows, in its word, as a corollary. It supports this with two reports, the first credited through Ruh al-Ma'ani to Ibn Marduwayh, and gives no grading for either; neither was confirmed from a hadith collection for this article, so it does not quote them. No sound hadith is attached to 10:57 in the commentaries fetched for it. On the medical question the article makes no claim of its own.",
            "bn": "মাআরিফুল কুরআন দ্বিতীয় মতটি নেয়, তবে তার ভেতরেও একটা ক্রম রাখে। কুরআন নাজিলের আসল উদ্দেশ্য অন্তর ও আত্মার রোগ দূর করা। দেহের আরোগ্য আসে তার ভাষায় আনুষঙ্গিক হিসেবে। এর সমর্থনে সে দুটি বর্ণনা আনে, প্রথমটি রূহুল মাআনীর মাধ্যমে ইবন মারদুয়াহর বরাতে। কিন্তু কোনোটির মান উল্লেখ করে না। এই প্রবন্ধের জন্য কোনো হাদীসগ্রন্থ থেকে বর্ণনা দুটি যাচাই করা হয়নি, তাই সেগুলো এখানে উদ্ধৃত হচ্ছে না। এই আয়াতের যত তাফসীর দেখা হয়েছে, তার কোনোটিতে ১০:৫৭-এর সঙ্গে যুক্ত কোনো সহীহ হাদীস নেই। চিকিৎসার প্রশ্নে এই প্রবন্ধ নিজে থেকে কোনো দাবি করে না।"
          },
          {
            "en": "Ma'arif draws a warning from that order. Those who recite the Qur'an only to treat bodily illness, or to have nothing but worldly needs met, it says, never trouble to correct the diseases of the heart and pay no attention to doing things as the Qur'an instructs. It quotes Iqbal on the reader whose whole gain from Ya Sin is that reciting it makes death easier, when pondering its meaning and message would have given him far more.",
            "bn": "এই ক্রম থেকে মাআরিফুল কুরআন একটি সতর্কবার্তা বের করে। যারা কুরআন পড়ে কেবল দেহের অসুখ সারাতে, বা শুধু দুনিয়ার প্রয়োজন মেটাতে, তারা অন্তরের রোগ শোধরানোর তোয়াক্কা করে না। কুরআনের নির্দেশমতো চলার দিকেও খেয়াল দেয় না। এখানে সে ইকবালের কবিতা উদ্ধৃত করে। সেই পাঠকের কথা, ইয়াসীন থেকে যার পুরো লাভ শুধু এটুকু যে পড়লে মৃত্যু সহজ হয়। অথচ এর অর্থ আর বার্তা নিয়ে ভাবলে সে পেত আরও অনেক বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Guidance First, Then Mercy",
          "bn": "আগে হিদায়াত, তারপর রহমত"
        },
        "p": [
          {
            "en": "Wa-hudan, and guidance. At-Tabari makes it concrete: an explanation of what Allah has made lawful and unlawful, and a pointer to what is obedience to Him and what is disobedience. Al-Baghawi says guidance out of misguidance. Al-Qurtubi and the Muyassar say rushd, right direction, for whoever follows it, and the Muyassar adds that it saves him from ruin. As-Sa'di's definition has two parts: guidance is knowing the truth and acting on it.",
            "bn": "ওয়া হুদান, আর হিদায়াত। তাবারী একে স্পষ্ট করে বলেন: আল্লাহ কী হালাল আর কী হারাম করেছেন তার বিবরণ, আর কোনটা তাঁর আনুগত্য, কোনটা নাফরমানি, তার দিশা। বাগাভী বলেন, গোমরাহি থেকে বের করে আনা পথনির্দেশ। কুরতুবী ও মুয়াসসার বলেন রুশদ, অর্থাৎ যে এর অনুসরণ করে তার জন্য সঠিক দিশা। মুয়াসসার যোগ করে, এটি তাকে ধ্বংস থেকে বাঁচায়। সা'দীর সংজ্ঞায় হিদায়াতের দুই অংশ: সত্যকে জানা আর সে অনুযায়ী আমল করা।"
          },
          {
            "en": "Wa-rahmatun, and mercy. At-Tabari: Allah has mercy by it on whom He wills, rescuing him from misguidance to guidance and saving him from destruction. Al-Qurtubi and the Muyassar gloss it as ni'mah, a blessing. As-Sa'di: it is the good, the kindness and the reward, now and later, that comes to whoever is guided by it. He then ranks the pair. Guidance is the greatest of means, and mercy the most complete of goals. When guidance is reached and the mercy that grows from it settles, he says, happiness, success, joy and delight follow.",
            "bn": "ওয়া রাহমাতুন, আর রহমত। তাবারী বলেন, এর দ্বারা আল্লাহ যাকে চান রহম করেন। তাকে গোমরাহি থেকে হিদায়াতে তুলে আনেন, ধ্বংস থেকে বাঁচান। কুরতুবী ও মুয়াসসার এর অর্থ করেন নিয়ামাহ, অনুগ্রহ। সা'দীর মতে রহমত হলো সেই কল্যাণ, সেই সদাচরণ আর দুনিয়া ও আখিরাতের সেই প্রতিদান, যা এর দ্বারা হিদায়াতপ্রাপ্ত মানুষ পায়। তারপর তিনি দুটির মর্যাদা ঠিক করে দেন। হিদায়াত সবচেয়ে বড় উপায়, আর রহমত সবচেয়ে পূর্ণ লক্ষ্য। তিনি বলেন, হিদায়াত মিললে আর তা থেকে জন্মানো রহমত নেমে এলে আসে সৌভাগ্য, সাফল্য, খুশি আর আনন্দ।"
          },
          {
            "en": "Al-Baghawi adds a definition that changes how the word sits. Mercy, he says, is a blessing given to one in need. If a king sends a gift to another king, no one says he has had mercy on him, even though it is a blessing, because he did not place it with someone in need. On that definition, calling the Qur'an mercy also says something about the people who receive it. They do not come to it as equals trading gifts. They come to it in need.",
            "bn": "বাগাভী এমন একটি সংজ্ঞা দেন, যা শব্দটির অবস্থান বদলে দেয়। তাঁর মতে রহমত হলো অভাবীকে দেওয়া অনুগ্রহ। কোনো রাজা আরেক রাজাকে উপহার পাঠালে কেউ বলে না যে তিনি তাকে রহম করেছেন। উপহারটা অনুগ্রহ ঠিকই, কিন্তু তা কোনো অভাবীর হাতে যায়নি। এই সংজ্ঞা ধরলে কুরআনকে রহমত বলার মধ্যে যারা তা পায় তাদের সম্পর্কেও একটা কথা থাকে। তারা সমানে সমানে উপহার বিনিময় করতে আসে না। তারা আসে অভাবী হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Believers Alone",
          "bn": "কেন কেবল মুমিনদের জন্য"
        },
        "p": [
          {
            "en": "The verse ends lil-mu'minin, for the believers, and the commentators explain the restriction rather than leave it. At-Tabari says Allah made it a mercy for those who believe in it and not for those who disbelieve in it, because for the one who disbelieves in it, it is blindness, and in the Hereafter his recompense is to remain forever in the Fire. Al-Qurtubi and the Muyassar give the reason in one clause: He singled out the believers because they are the ones who benefit by faith. The Muyassar repeats that for the disbelievers it is blindness.",
            "bn": "আয়াত শেষ হয় লিল মুমিনীন দিয়ে, মুমিনদের জন্য। তাফসীরকারেরা এই সীমাটা ব্যাখ্যা না করে ছেড়ে দেন না। তাবারী বলেন, আল্লাহ একে রহমত করেছেন তাদের জন্য যারা এতে ঈমান আনে, যারা কুফরি করে তাদের জন্য নয়। কারণ যে এর সঙ্গে কুফরি করে, তার জন্য এটি অন্ধত্ব, আর আখিরাতে তার প্রতিফল চিরকাল জাহান্নামে থেকে যাওয়া। কুরতুবী ও মুয়াসসার কারণটি বলেন একটি বাক্যে: মুমিনদের আলাদা করে বলা হয়েছে, কারণ ঈমানের বদৌলতে তারাই এর থেকে উপকার পায়। মুয়াসসারও বলে, কাফিরদের জন্য এটি অন্ধত্ব।"
          },
          {
            "en": "Ibn Kathir ties guidance and mercy to those who believe in the Qur'an, affirm it and are certain of what it contains, and he cites two verses. One is 41:44: say, it is guidance and healing for those who believe, and those who do not believe have deafness in their ears and it is blindness for them. The other is 17:82, healing and mercy for the believers, which has its own article here and is not repeated in this one. As-Sa'di puts it most simply: it guides, and it is a mercy, only for the believers.",
            "bn": "ইবন কাসীর হিদায়াত আর রহমতকে যুক্ত করেন তাদের সঙ্গে, যারা কুরআনে ঈমান আনে, তাকে সত্য বলে মানে আর তার ভেতরের সবকিছুতে ইয়াকীন রাখে। এর পক্ষে তিনি দুটি আয়াত আনেন। একটি ৪১:৪৪: বলো, যারা ঈমান আনে তাদের জন্য এটি হিদায়াত ও আরোগ্য। আর যারা ঈমান আনে না, তাদের কানে আছে বধিরতা, আর তাদের জন্য এটি অন্ধত্ব। অন্যটি ১৭:৮২, মুমিনদের জন্য আরোগ্য ও রহমত। ওই আয়াতের আলাদা প্রবন্ধ আছে, তাই এখানে তা আর পুনরাবৃত্তি করা হচ্ছে না। সা'দী কথাটা সবচেয়ে সহজ করে বলেন: এটি পথ দেখায় আর রহমত হয় কেবল মুমিনদের জন্য।"
          },
          {
            "en": "It also needs saying plainly. The verse describes what the Qur'an becomes for those who believe and what it becomes for those who reject it; it does not hand any reader the right to decide which of the two a living person is. The address, after all, began with O mankind, and the admonition was announced to everyone before the verse named who would be guided and shown mercy. The restriction is a reason to look at your own reception of the Book, not at anyone else's.",
            "bn": "আরেকটি কথা সোজাসুজি বলা দরকার। আয়াতটি জানায়, যারা ঈমান আনে তাদের কাছে কুরআন কী হয়ে ওঠে, আর যারা প্রত্যাখ্যান করে তাদের কাছে কী। কিন্তু কোনো জীবিত মানুষ এই দুইয়ের কোন দলে, তা ঠিক করে দেওয়ার অধিকার এটি কোনো পাঠককে দেয় না। ডাকটা তো শুরু হয়েছিল হে মানুষ বলে। কে হিদায়াত আর রহমত পাবে, তা বলার আগেই উপদেশের ঘোষণা সবার কাছে পৌঁছে গিয়েছিল। তাই এই সীমা দেখে অন্যের দিকে নয়, নিজের দিকে তাকানোর কথা। কিতাবটাকে আমি নিজে কীভাবে গ্রহণ করছি, প্রশ্ন সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Rejoicing That Follows",
          "bn": "এরপর যে আনন্দের আদেশ"
        },
        "p": [
          {
            "en": "The next verse turns the description into a command: say, in the bounty of Allah and in His mercy, in that let them rejoice; it is better than what they gather (10:58). Which word names what is a real difference. At-Tabari takes the bounty as Islam and the mercy as the Qur'an, and reports the same from Qatadah. Al-Qurtubi reports the reverse from Abu Sa'id al-Khudri and Ibn 'Abbas, the bounty being the Qur'an and the mercy Islam, and as-Sa'di also takes the bounty as the Qur'an.",
            "bn": "পরের আয়াত এই বর্ণনাকে আদেশে রূপ দেয়: বলো, আল্লাহর অনুগ্রহ আর তাঁর রহমতে, এতেই তারা আনন্দিত হোক। তারা যা জমায়, এটি তার চেয়ে উত্তম (১০:৫৮)। কোন শব্দে কী বোঝানো হয়েছে, তা নিয়ে সত্যিকারের মতভেদ আছে। তাবারী অনুগ্রহ বলতে ইসলাম আর রহমত বলতে কুরআন বোঝেন, আর কাতাদা থেকেও তা-ই বর্ণনা করেন। কুরতুবী আবু সাঈদ খুদরী (রাঃ) ও ইবন আব্বাস (রাঃ) থেকে উল্টোটা বর্ণনা করেন: অনুগ্রহ কুরআন, রহমত ইসলাম। সা'দীও অনুগ্রহ বলতে কুরআনই বোঝেন।"
          },
          {
            "en": "Al-Qurtubi defines farah as delight in the heart at attaining what it loves. The Qur'an blames it when it is left unqualified, as in 28:76, and not when it is tied to something, as here. As-Sa'di says this joy expands the soul and strengthens its gratitude and its desire for more knowledge and faith. What they gather, at-Tabari says, is the debris of this world, its wealth and its treasures. A reader can ask which of the two he has actually rejoiced in this week.",
            "bn": "কুরতুবী ফারাহর সংজ্ঞা দেন এভাবে: প্রিয় জিনিস পেয়ে অন্তরে যে স্বাদ জাগে। শর্তহীন আনন্দকে কুরআন নিন্দা করে, যেমন ২৮:৭৬ আয়াতে। কিন্তু আনন্দ যখন কোনো কিছুর সঙ্গে বাঁধা থাকে, যেমন এখানে, তখন নিন্দা নেই। সা'দী বলেন, এই আনন্দ মনকে প্রশস্ত করে, শুকরিয়া বাড়ায়, আর জ্ঞান ও ঈমান আরও পাওয়ার আগ্রহ জোরালো করে। তাবারী বলেন, তারা যা জমায় তা দুনিয়ার ভাঙাচোরা সামগ্রী, তার ধনসম্পদ আর গচ্ছিত ভাণ্ডার। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, এ দুইয়ের মধ্যে এ সপ্তাহে আসলে কোনটা নিয়ে তিনি খুশি হয়েছেন।"
          }
        ]
      }
    ]
  },
  "10:59": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Call to Rejoice",
          "bn": "আনন্দের ডাকের ঠিক পরে"
        },
        "p": [
          {
            "en": "The preceding verse tells the Prophet ﷺ to say: in the bounty of Allah and in His mercy, in that let them rejoice; it is better than what they gather (10:58). The passage then turns from the gift of guidance to the plainest gift of all, food and the means of life, and asks what people have done with it. Qul a-ra'aytum: say, have you considered. Al-Qurtubi and al-Baghawi name the ones addressed as the disbelievers of Makkah; at-Tabari calls them these idolaters, and al-Muyassar those who rejected the revelation.",
            "bn": "আগের আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে: আল্লাহর অনুগ্রহ আর তাঁর রহমতে, এতেই তারা আনন্দিত হোক, তারা যা জমায় তার চেয়ে এ অনেক ভালো (১০:৫৮)। এরপর কথা হিদায়াতের দান থেকে সরে আসে সবচেয়ে চোখে-পড়া দানের দিকে: খাবার আর বেঁচে থাকার উপকরণ। প্রশ্ন ওঠে, মানুষ এগুলো নিয়ে কী করেছে। কুল আরাআইতুম: বলো, তোমরা কি ভেবে দেখেছ? কুরতুবী ও বাগাভীর মতে এখানে সম্বোধন মক্কার কাফিরদের প্রতি। তাবারী বলেন, এই মুশরিকদের প্রতি। মুয়াসসারের ভাষায়, যারা ওহি অস্বীকার করেছে তাদের প্রতি।"
          },
          {
            "en": "Ibn Kathir lists five early authorities, Ibn 'Abbas, Mujahid, ad-Dahhak, Qatadah and 'Abd ar-Rahman ibn Zayd ibn Aslam, who said the verse came down as a censure of the idolaters for what they used to forbid and permit, the bahirah, the sa'ibah and the like. As-Sa'di frames it the same way: Allah speaks here in rebuke of the idolaters who invented the forbidding of what He made lawful and the permitting of what He made unlawful. The fault runs in both directions, and the verse names the forbidding first.",
            "bn": "ইবন কাসীর পূর্বসূরিদের পাঁচজনের নাম দেন: ইবন আব্বাস, মুজাহিদ, দাহহাক, কাতাদা আর আবদুর রহমান ইবন যায়দ ইবন আসলাম। তাঁদের কথা, আয়াতটি নাযিল হয়েছে মুশরিকদের তিরস্কার করে, তারা যা হারাম আর হালাল বানাত সে কারণে, যেমন বাহীরা, সাইবা ও এ ধরনের পশু। সা'দীও একইভাবে শুরু করেন। তাঁর ভাষায়, আল্লাহ এখানে সেই মুশরিকদের ভর্ৎসনা করছেন, যারা তাঁর হালাল করা জিনিস হারাম করার আর তাঁর হারাম করা জিনিস হালাল করার রীতি নিজেরা বানিয়েছিল। দোষটা তাই দুই দিকেই। তবে আয়াতে আগে এসেছে হারাম বানানোর কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Down, Said of Food",
          "bn": "খাবারের বেলায় নাযিল"
        },
        "p": [
          {
            "en": "Ma anzala Allahu lakum min rizq: what Allah has sent down for you of provision. Food grows from the ground, so why sent down? Al-Qurtubi and al-Baghawi both answer that anzala here carries the sense of khalaqa, created, and that the Qur'an may speak of creating as sending down because whatever provision is on the earth comes by what descends from the sky as rain. Al-Baghawi spells the provision out as crops and udders, zar' and dar'. Al-Qurtubi supports the usage with two verses: He sent down for you eight pairs of cattle (39:6), and We sent down iron (57:25).",
            "bn": "মা আনযালাল্লাহু লাকুম মিন রিযক: আল্লাহ তোমাদের জন্য যে রিযক নাযিল করেছেন। খাবার তো জন্মায় মাটিতে, তাহলে নাযিল কেন? কুরতুবী আর বাগাভী দুজনেরই জবাব, এখানে আনযালা মানে খালাকা, অর্থাৎ সৃষ্টি করেছেন। সৃষ্টিকে নাযিল বলা যায়, কারণ পৃথিবীতে যত রিযক আছে সবই আসে আকাশ থেকে নামা বৃষ্টির ওপর ভর করে। বাগাভী রিযকের নাম দেন যার' আর দার', অর্থাৎ ফসল আর পশুর ওলান। কুরতুবী এ ব্যবহারের পক্ষে দুটি আয়াত আনেন: তিনি তোমাদের জন্য চতুষ্পদ পশুর আটটি জোড়া নাযিল করেছেন (৩৯:৬), আর আমি লোহা নাযিল করেছি (৫৭:২৫)।"
          },
          {
            "en": "At-Tabari reads the phrase as what Allah created for you and then bestowed on you, khawwalakumuhu, and names it as the foods you are nourished by. As-Sa'di narrows it to the kinds of lawful animals that Allah made a provision for them and a mercy towards them. Al-Muyassar widens it to the animals, the plants and the good things Allah created for them. Between them the word covers the field and the flock, and, as a later section shows, some of the earliest readers stretched it to clothing and the household too.",
            "bn": "তাবারী বাক্যাংশটির ব্যাখ্যা দেন এভাবে: আল্লাহ তোমাদের জন্য যা সৃষ্টি করেছেন, তারপর তোমাদের হাতে তুলে দিয়েছেন। তাঁর শব্দ খাওয়ালাকুমূহু। তিনি স্পষ্ট করেন, এ হলো সেই খাবার যা খেয়ে তোমরা বাঁচো। সা'দী পরিধি ছোট করে বলেন, এ হলো হালাল পশুর নানা প্রজাতি, যা আল্লাহ তাদের রিযক বানিয়েছেন, তাদের প্রতি রহমত হিসেবে। মুয়াসসার পরিধি বাড়িয়ে দেয়: আল্লাহর সৃষ্টি করা পশু, উদ্ভিদ আর যত ভালো জিনিস। সব মিলিয়ে শব্দটি মাঠের ফসল আর পালের পশু দুটোই ধরে। আর সামনে দেখা যাবে, প্রথম যুগের কেউ কেউ এর মধ্যে পোশাক আর ঘর-সংসারও টেনে এনেছেন।"
          },
          {
            "en": "One short word carries the argument: lakum, for you. The provision was made for them before they made any rule about it. A gift handed over without conditions cannot be fenced off by the one who received it and then reported as the giver's own wish. The commentators hear the verse as rebuke rather than inquiry. The early authorities Ibn Kathir lists call it inkar, censure, and as-Sa'di says the closing question is put muwabbikhan, in reproach. Nobody asking it expects to learn something new from the answer.",
            "bn": "যুক্তির ভার বহন করছে একটি ছোট শব্দ: লাকুম, তোমাদের জন্য। তারা কোনো নিয়ম বানানোর আগেই রিযক তাদের জন্য তৈরি হয়ে ছিল। যে উপহার শর্ত ছাড়াই হাতে দেওয়া হয়েছে, গ্রহীতা তাতে বেড়া দিয়ে সেটাকে দাতার ইচ্ছা বলে চালাতে পারে না। তাফসীরকারেরা আয়াতটিকে জিজ্ঞাসা হিসেবে নয়, ভর্ৎসনা হিসেবে পড়েন। ইবন কাসীর যে পূর্বসূরিদের কথা আনেন, তাঁদের শব্দ ইনকার, অর্থাৎ নিন্দা। সা'দী বলেন, শেষের প্রশ্নটি করা হয়েছে মুওয়াব্বিখান, তিরস্কারের সুরে। এ প্রশ্ন যে করছে, উত্তর থেকে নতুন কিছু জানার আশায় সে করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "You Made What He Did Not",
          "bn": "তিনি বানাননি, তোমরা বানিয়েছ"
        },
        "p": [
          {
            "en": "Fa-ja'altum minhu haraman wa halalan: and you made some of it unlawful and some lawful. The verb is ja'ala, to make or appoint, and Surat al-Ma'idah uses the same verb, in the negative, about the very animals the commentators name here: Allah has not appointed any bahirah or sa'ibah or wasilah or ham, but those who disbelieve invent falsehood about Allah (5:103). Read side by side, the two verses answer each other. He did not make them; you made them. Both also close on the same root, f-r-y, the inventing of a lie.",
            "bn": "ফাজাআলতুম মিনহু হারামান ওয়া হালালা: আর তোমরা তার কিছুকে হারাম আর কিছুকে হালাল বানিয়েছ। ক্রিয়াটি জাআলা, অর্থ বানানো বা নির্ধারণ করা। সূরা মায়িদা ঠিক এই ক্রিয়াটিই না-বাচক রূপে এনেছে সেই পশুগুলোর বেলায়, তাফসীরকারেরা এখানে যাদের নাম নেন: আল্লাহ বাহীরা, সাইবা, ওয়াসীলা বা হাম কিছুই নির্ধারণ করেননি, বরং কাফিররাই আল্লাহর নামে মিথ্যা রচনা করে (৫:১০৩)। দুটি আয়াত পাশাপাশি পড়লে একটি অন্যটির জবাব হয়ে দাঁড়ায়। তিনি বানাননি, তোমরা বানিয়েছ। দুটিই আবার শেষ হয় একই ধাতুতে, ফ-র-ই, যার অর্থ মিথ্যা বানানো।"
          },
          {
            "en": "Al-Bukhari records an entry that explains the names of 5:103 and is not about this verse. In it Sa'id ibn al-Musayyib gives his own account of the names: the bahirah was the she-camel whose milk was withheld for the idols, so that nobody milked her, and the sa'ibah was the one they set loose for their gods, with nothing carried on her back. Within the same entry (4623) Abu Hurayrah reports that the Messenger of Allah ﷺ said: I saw 'Amr ibn 'Amir al-Khuza'i dragging his entrails in the Fire; he was the first to set loose the sa'ibah camels.",
            "bn": "বুখারী একটি বর্ণনা এনেছেন, যা ৫:১০৩ আয়াতের নামগুলোর ব্যাখ্যা দেয়, এ আয়াত নিয়ে নয়। সেখানে সাঈদ ইবনুল মুসাইয়িব নিজের ভাষায় নামগুলোর অর্থ বলেন। বাহীরা সেই উটনী, যার দুধ মূর্তিদের জন্য আটকে রাখা হতো, কেউ তাকে দোহাতে পারত না। সাইবা সেই উটনী, যাকে তারা তাদের দেবতাদের নামে ছেড়ে দিত, তার পিঠে কোনো বোঝা চাপানো হতো না। একই বর্ণনায় (৪৬২৩) আবু হুরায়রা (রাঃ) জানান, রাসূলুল্লাহ ﷺ বলেছেন: আমি আমর ইবন আমির খুযাঈকে দেখেছি, সে জাহান্নামে নিজের নাড়িভুঁড়ি টেনে বেড়াচ্ছে। সে-ই প্রথম সাইবা উট ছেড়ে দেওয়ার প্রথা চালু করেছিল।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a sound hadith to 10:59 itself. Ibn Kathir relays one from the Musnad of Imam Ahmad, a report from Malik ibn Nadlah touching this same practice of marking camels as forbidden. Ibn Kathir praises its chain, but it reaches this article only through his relay and is not confirmed here in a collection, so it is mentioned and not quoted. As for 'Amr, the narration speaks of one man of the distant past who began a practice. It licenses nothing against any living person or community.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরই ১০:৫৯ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে একটি বর্ণনা আনেন। মালিক ইবন নাদলার এ বর্ণনা উটকে হারাম বলে চিহ্নিত করার এই প্রথাটি নিয়েই। ইবন কাসীর এর সনদের প্রশংসা করেন। তবে বর্ণনাটি এখানে পৌঁছেছে শুধু তাঁর উদ্ধৃতির মাধ্যমে, কোনো হাদীস-সংকলনে মিলিয়ে দেখা হয়নি। তাই এর উল্লেখ করা হলো, উদ্ধৃতি দেওয়া হলো না। আর আমরের কথা: বর্ণনাটি বহু আগের এক ব্যক্তির কথা বলে, যে একটি প্রথা চালু করেছিল। এটি আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Crops, Cattle and Clothing",
          "bn": "ফসল, পশু আর পোশাক"
        },
        "p": [
          {
            "en": "What exactly did they forbid? At-Tabari answers from the Qur'an's own record: the crops they set apart for their idols, and among the cattle whatever they forbade by declaring it a bahirah or a sa'ibah. Mujahid, by two chains in at-Tabari, says it concerns the bahirah and the sa'ibah; al-Qurtubi gives Mujahid's list as four, adding the wasilah and the ham. Ibn 'Abbas, through 'Ata' al-Khurasani, says simply: crops and cattle. Ad-Dahhak, in at-Tabari, al-Qurtubi and al-Baghawi, identifies the verse with the passage of al-An'am on the share of crops and cattle they assigned to Allah.",
            "bn": "ঠিক কী কী তারা হারাম করেছিল? তাবারী জবাব দেন কুরআনের নিজের বর্ণনা থেকে: যে ফসল তারা মূর্তিদের জন্য আলাদা করে রাখত, আর পশুর মধ্যে যেগুলোকে বাহীরা বা সাইবা ঘোষণা করে হারাম বানাত। তাবারীতে দুটি সূত্রে মুজাহিদ বলেন, কথাটা বাহীরা আর সাইবা নিয়ে। কুরতুবী মুজাহিদের তালিকায় চারটি নাম দেন, সঙ্গে যোগ করেন ওয়াসীলা আর হাম। আতা খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ) ছোট করে বলেন: ফসল আর পশু। তাবারী, কুরতুবী আর বাগাভীতে দাহহাক আয়াতটিকে মিলিয়ে দেন সূরা আনআমের সেই অংশের সঙ্গে, যেখানে আছে ফসল আর পশু থেকে আল্লাহর জন্য তাদের বানানো ভাগের কথা।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, recited 6:138 and 6:139 beside this verse: these cattle and crops are forbidden, none may eat of them except whom we will, they claimed; and what is in the bellies of these cattle is for our males alone and forbidden to our wives. His own summary is short: He made provision for them, and they made of it unlawful and lawful. The very next verse of that passage uses both of this verse's key words, rizq and iftira': they forbade what Allah had provided them, inventing a lie against Allah (6:140).",
            "bn": "তাবারীতে ইবন যায়দ এ আয়াতের পাশে পড়েন ৬:১৩৮ ও ৬:১৩৯: তাদের দাবি, এসব পশু আর ফসল নিষিদ্ধ, আমরা যাকে চাই সে ছাড়া কেউ তা খেতে পারবে না; আর এসব পশুর পেটে যা আছে তা কেবল আমাদের পুরুষদের জন্য, আমাদের স্ত্রীদের জন্য হারাম। তাঁর নিজের সারকথা ছোট: তিনি তাদের রিযক দিলেন, আর তারা তা থেকে হারাম-হালাল বানাল। এর পরের আয়াতেই এ আয়াতের মূল দুটি শব্দ একসঙ্গে আসে, রিযক আর ইফতিরা: আল্লাহ তাদের যে রিযক দিয়েছিলেন, তারা আল্লাহর নামে মিথ্যা বানিয়ে তা হারাম করেছিল (৬:১৪০)।"
          },
          {
            "en": "Two early readings widen the field. Ibn 'Abbas, through 'Ali ibn Abi Talhah, says the people of the Jahiliyyah used to forbid things Allah had made lawful, of clothing and other things. Qatadah, in at-Tabari, puts the verse in Allah's own voice: every provision I did not forbid, you forbade yourselves, among your women, your wealth and your children; did Allah give you leave in what you forbade, or do you invent against Allah? On these two readings the verse reaches any ruling made without warrant, wherever in life it falls.",
            "bn": "প্রথম যুগের দুটি ব্যাখ্যা পরিধি আরও বাড়িয়ে দেয়। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, জাহিলিয়াতের লোকেরা আল্লাহর হালাল করা অনেক কিছু হারাম করত, পোশাক থেকে শুরু করে আরও নানা জিনিস। তাবারীতে কাতাদা আয়াতটিকে বলেন আল্লাহর নিজের জবানিতে: যে রিযক আমি হারাম করিনি, তোমরা নিজেরাই তা নিজেদের ওপর হারাম করেছ, তোমাদের স্ত্রী, তোমাদের সম্পদ আর তোমাদের সন্তানদের ব্যাপারে। তোমরা যা হারাম করেছ, আল্লাহ কি তার অনুমতি দিয়েছেন, নাকি তোমরা আল্লাহর নামে বানিয়ে বলছ? এ দুই ব্যাখ্যায় আয়াতটি জীবনের যেকোনো ক্ষেত্রে দলিল ছাড়া দেওয়া যেকোনো বিধানকেই ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave Given, or Invented",
          "bn": "অনুমতি, নাকি বানানো কথা"
        },
        "p": [
          {
            "en": "Qul a-Allahu adhina lakum am 'ala Allahi taftarun: say, has Allah given you leave, or do you invent against Allah? Al-Qurtubi and al-Baghawi read am here as bal, rather, so the second half is less a second option than the real answer. Both explain the invention as their own claim that Allah had commanded it. At-Tabari glosses taftarun as you say what is false and you lie, and al-Muyassar closes its paraphrase with the verdict stated outright: they do say falsehood about Allah, and they lie.",
            "bn": "কুল আল্লাহু আযিনা লাকুম আম আলাল্লাহি তাফতারূন: বলো, আল্লাহ কি তোমাদের অনুমতি দিয়েছেন, নাকি তোমরা আল্লাহর নামে মিথ্যা বানাচ্ছ? কুরতুবী আর বাগাভী এখানে আম শব্দটিকে পড়েন বাল অর্থে, মানে বরং। ফলে দ্বিতীয় অংশটি আসলে দ্বিতীয় বিকল্প নয়, আসল জবাব। দুজনেই বলেন, মিথ্যা বানানোটা হলো তাদের এই দাবি যে আল্লাহই তাদের এমন করতে আদেশ দিয়েছেন। তাবারী তাফতারূনের অর্থ করেন: তোমরা বাতিল কথা বলছ আর মিথ্যা বলছ। মুয়াসসার তার ব্যাখ্যা শেষ করে রায়টি সোজাসুজি জানিয়ে: তারা আল্লাহর নামে বাতিল কথা বলে, আর তারা মিথ্যাবাদী।"
          },
          {
            "en": "As-Sa'di sets out the logic in one line: it is known that Allah gave them no leave, and so it is known that they are inventors. The question leaves no middle ground. A ruling offered as religion either rests on permission from Allah or is spoken in His name without it. There is no third shelf for rulings that belong to nobody in particular. That is why the very next verse can name the same people, without further argument, as those who invent falsehood about Allah (10:60).",
            "bn": "সা'দী যুক্তিটা একটি বাক্যেই সাজিয়ে দেন: জানা কথা, আল্লাহ তাদের অনুমতি দেননি, অতএব জানা গেল তারা মিথ্যা রচনাকারী। প্রশ্নটি মাঝামাঝি কোনো জায়গা রাখে না। দ্বীনের নামে যে বিধান দেওয়া হয়, হয় তার পেছনে আল্লাহর অনুমতি আছে, নয়তো অনুমতি ছাড়াই তা তাঁর নামে বলা হচ্ছে। এমন কোনো তৃতীয় তাক নেই, যেখানে কারও দায় ছাড়া বিধান রেখে দেওয়া যায়। এ কারণেই পরের আয়াত আর কোনো যুক্তি না টেনে সরাসরি এদেরকে বলতে পারে, যারা আল্লাহর নামে মিথ্যা রচনা করে (১০:৬০)।"
          }
        ]
      },
      {
        "h": {
          "en": "Does This Verse Forbid Qiyas?",
          "bn": "আয়াতটি কি কিয়াস নিষেধ করে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises a second question on the verse. Some who reject analogy, qiyas, as a source of rulings cited this verse against it. Al-Qurtubi calls that inference far-fetched. Analogy, he says, is itself an evidence from Allah, so when a ruling is reached through an indication that Allah set up for it, the permitting and the forbidding are still from Allah. Whoever disputes that analogy is such an evidence, he adds, has left the subject of this verse for a different argument altogether.",
            "bn": "কুরতুবী আয়াতটি নিয়ে দ্বিতীয় একটি প্রশ্ন তোলেন। বিধানের উৎস হিসেবে কিয়াস বা উপমান মানেন না এমন কেউ কেউ এ আয়াতকে কিয়াসের বিরুদ্ধে দলিল বানিয়েছিলেন। কুরতুবী এ সিদ্ধান্তকে দূরবর্তী বলেন। তাঁর কথা, কিয়াস নিজেই আল্লাহর একটি দলিল। তাই আল্লাহর রেখে দেওয়া কোনো নির্দেশক ধরে যখন বিধানে পৌঁছানো হয়, তখন হালাল করা আর হারাম করা আল্লাহর পক্ষ থেকেই হয়। তিনি যোগ করেন, কিয়াস যে এমন দলিল, কেউ যদি সেটাই না মানে, তবে সে এ আয়াতের আলোচনা ছেড়ে সম্পূর্ণ আলাদা এক বিতর্কে চলে গেল।"
          },
          {
            "en": "Ma'arif al-Qur'an states the principle for a modern reader: the verse warns those who bring personal opinion into the serious matter of halal and haram, without authority from the Qur'an and Sunnah, since that decision is the right of Allah and His Messenger. Ibn Kathir, in the abridged English, says Allah censured those who make lawful what He made unlawful, or the reverse, because their rulings rested on mere desires and false opinions, without evidence or proof. The line runs between evidence and preference, not between scholars and everyone else.",
            "bn": "মাআরিফুল কুরআন নীতিটি আজকের পাঠকের ভাষায় বলে: হালাল-হারামের মতো গুরুতর বিষয়ে যারা কুরআন ও সুন্নাহর সমর্থন ছাড়া নিজের মত ঢোকায়, আয়াতটি তাদের সতর্ক করছে, কারণ এ সিদ্ধান্ত আল্লাহ ও তাঁর রাসূলের অধিকার। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, আল্লাহর হারাম করা জিনিস যারা হালাল করে, কিংবা উল্টোটা করে, আল্লাহ তাদের নিন্দা করেছেন। কারণ তাদের বিধান দাঁড়িয়ে ছিল কেবল প্রবৃত্তি আর ভুল ধারণার ওপর, কোনো দলিল-প্রমাণ ছাড়া। তাই সীমারেখা আলেম আর সাধারণ মানুষের মাঝে নয়, দলিল আর নিজের পছন্দের মাঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Expect That Day",
          "bn": "সেদিন নিয়ে তাদের ধারণা"
        },
        "p": [
          {
            "en": "The next verse carries the charge forward: and what will those who invent falsehood about Allah suppose, on the Day of Resurrection? (10:60). Its verb is the last word of this verse again, so the two read as an accusation and its sentence. Ma'arif al-Qur'an, reading them together, calls it a severe warning of no less a punishment than that of the Day of Qiyamah. Ibn Kathir paraphrases the question: what do they think will happen to them when they return to Us?",
            "bn": "পরের আয়াত অভিযোগটিকে সামনে নিয়ে যায়: যারা আল্লাহর নামে মিথ্যা রচনা করে, কিয়ামাতের দিন সম্পর্কে তাদের কী ধারণা (১০:৬০)? সেখানকার ক্রিয়াটি এ আয়াতের শেষ শব্দেরই পুনরাবৃত্তি। ফলে দুটি আয়াত পড়া যায় অভিযোগ আর তার রায় হিসেবে। মাআরিফুল কুরআন দুটিকে একসঙ্গে পড়ে বলে, এখানে কঠোর সতর্কবাণী এসেছে, যার শাস্তি কিয়ামাত দিবসের শাস্তির চেয়ে কম নয়। ইবন কাসীর প্রশ্নটিকে নিজের ভাষায় বলেন: আমার কাছে ফিরে এলে তাদের কী হবে বলে তারা মনে করে?"
          },
          {
            "en": "The verse then says that Allah is full of bounty towards people, but most of them do not give thanks. Ibn Kathir cites at-Tabari as taking the bounty to be the delay of their punishment in this world, then offers his own reading: it may be the good things Allah made lawful, since He forbade only what harms them here and hereafter. So, he says, they forbade what Allah had bestowed and made life narrow for themselves, as the idolaters did when they legislated for themselves, and as the People of the Book did with innovations in their religion.",
            "bn": "এরপর আয়াতটি বলে, আল্লাহ মানুষের প্রতি বড়ই অনুগ্রহশীল, কিন্তু তাদের অধিকাংশ শোকর করে না। ইবন কাসীর জানান, তাবারীর মতে এ অনুগ্রহ হলো দুনিয়াতে তাদের শাস্তি পিছিয়ে দেওয়া। তারপর তিনি নিজের ব্যাখ্যা দেন: অনুগ্রহ হতে পারে সেই ভালো জিনিসগুলো, যা আল্লাহ হালাল করেছেন। কারণ দুনিয়া ও আখিরাতে যা ক্ষতিকর, তিনি শুধু সেটুকুই হারাম করেছেন। তাঁর কথায়, তবু তারা আল্লাহর দেওয়া জিনিস হারাম করে নিজেদের জীবন সংকীর্ণ করেছে। মুশরিকরা এমন করেছিল নিজেদের জন্য আইন বানিয়ে, আর আহলে কিতাব করেছিল নিজেদের দ্বীনে নতুন নতুন বিদআত ঢুকিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before I Call It Haram",
          "bn": "হারাম বলার আগে"
        },
        "p": [
          {
            "en": "The verse speaks of what one people did with its provision. It licenses nothing against any living person or community, and this article gives no ruling on any present-day food or practice. When a question of halal and haram is real, the verse points to the evidence and to those who know it. What it hands the reader is one question to carry: has Allah given leave? It cuts both ways. Forbidding wears the look of piety and permitting the look of ease, and either can speak for Allah without His word.",
            "bn": "আয়াতটি এক জনগোষ্ঠী তাদের রিযক নিয়ে কী করেছিল তার বর্ণনা দেয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। এ লেখাও বর্তমান কালের কোনো খাবার বা আচরণ নিয়ে কোনো ফতোয়া দিচ্ছে না। হালাল-হারামের কোনো প্রশ্ন সত্যিই সামনে এলে আয়াতটি পথ দেখায় দলিলের দিকে, আর যারা দলিল জানেন তাদের দিকে। পাঠকের হাতে এটি তুলে দেয় একটিমাত্র প্রশ্ন: আল্লাহ কি অনুমতি দিয়েছেন? প্রশ্নটি দুই দিকেই কাটে। হারাম বলায় থাকে তাকওয়ার চেহারা, হালাল বলায় থাকে সহজের চেহারা। দুটোই তাঁর বাণী ছাড়া তাঁর নামে কথা বলা হয়ে যেতে পারে।"
          },
          {
            "en": "The smaller forms sit closer to home: a dish called forbidden because one's family never ate it, a custom defended as religion because it is old, a convenience excused because everyone does it. Each is a sentence about what Allah wants. The verse began with a gift, lakum, for you, and the next ends on thanks withheld. A supplication in its vocabulary, offered as that and not as a narrated du'a, could run: O Allah, You sent down provision for us; let us take it as You gave it, and keep our tongues from saying about You what You have not said.",
            "bn": "এর ছোট রূপগুলো আমাদের আরও কাছে। পরিবারে কেউ খায়নি বলে কোনো খাবারকে হারাম বলা, পুরনো বলে কোনো রেওয়াজকে দ্বীন বলে আঁকড়ে থাকা, সবাই করে বলে কোনো সুবিধাকে জায়েজ ধরে নেওয়া। প্রতিটিই আল্লাহ কী চান সে বিষয়ে একটি ঘোষণা। আয়াতটি শুরু হয়েছিল এক উপহার দিয়ে, লাকুম, তোমাদের জন্য। আর পরের আয়াত শেষ হয় না-শোকরির অভিযোগে। আয়াতের শব্দ দিয়ে একটি দোয়া হতে পারে এমন, বর্ণিত দোয়া হিসেবে নয়, নিজের দোয়া হিসেবে: হে আল্লাহ, আপনি আমাদের জন্য রিযক নাযিল করেছেন। আপনি যেভাবে দিয়েছেন, সেভাবেই তা গ্রহণ করার তাওফীক দিন। আর আপনি যা বলেননি, আপনার নামে তা বলা থেকে আমাদের জিহ্বাকে হেফাজত করুন।"
          }
        ]
      }
    ]
  },
  "10:62-64": {
    "sections": [
      {
        "h": {
          "en": "Right After the Witness Verse",
          "bn": "সাক্ষী থাকার আয়াতের ঠিক পরে"
        },
        "p": [
          {
            "en": "Surah Yunus has just said that whatever a person is busy with, whatever he recites and whatever he does, Allah is witness over it, and not an atom's weight in the earth or the heaven escapes Him (10:61). A little earlier it called the Qur'an instruction, healing, guidance and mercy (10:57). Then comes ala, unquestionably: inna awliya'a Allahi la khawfun 'alayhim wa la hum yahzanun. The allies of Allah: no fear upon them, nor will they grieve. He who sees everything now says whom He counts as His own.",
            "bn": "সূরা ইউনুস এইমাত্র জানিয়েছে, মানুষ যে কাজেই ব্যস্ত থাকুক, যা-ই তিলাওয়াত করুক, যে আমলই করুক, আল্লাহ তার সাক্ষী। যমীন বা আসমানের অণু পরিমাণ কিছুও তাঁর অগোচরে থাকে না (১০:৬১)। তার একটু আগে কুরআনের পরিচয় এসেছে নসীহত, নিরাময়, হিদায়াত ও রহমত হিসেবে (১০:৫৭)। এবার আসে আলা, মানে জেনে রাখো: ইন্না আওলিয়াআল্লাহি লা খাওফুন আলাইহিম ওয়া লা হুম ইয়াহযানূন। আল্লাহর বন্ধুদের কোনো ভয় নেই, তারা দুঃখও পাবে না। যিনি সবকিছু দেখেন, তিনিই এবার বলছেন কাদের তিনি নিজের বলে ধরেন।"
          },
          {
            "en": "At-Tabari renders the phrase as the helpers of Allah, ansar Allah, and explains that awliya' is the plural of wali, meaning an-nasir, the helper. Ma'arif al-Qur'an says the word carries both nearness and friendship. It separates a general nearness, without which nothing in creation would exist at all, from a nearness of love that belongs to particular servants, and says only the second is meant here. So the verse speaks of a bond some people enter, not a closeness every creature has.",
            "bn": "তাবারী শব্দবন্ধটির অর্থ করেন আনসারুল্লাহ, আল্লাহর সাহায্যকারী। তিনি বলেন, আওলিয়া হলো ওলীর বহুবচন, আর ওলী মানে নাসীর, যে সাহায্য করে। মাআরিফুল কুরআন বলে, শব্দটির ভেতরে নৈকট্য আর বন্ধুত্ব দুটোই আছে। সেখানে দুই রকম নৈকট্য আলাদা করা হয়েছে। একটি সাধারণ নৈকট্য, যা না থাকলে সৃষ্টির কিছুই অস্তিত্বে আসত না। আরেকটি ভালোবাসার নৈকট্য, যা বিশেষ কিছু বান্দার ভাগে পড়ে। আল্লাহর আওলিয়া বলতে বোঝানো হয়েছে দ্বিতীয়টিকে। তাই আয়াত বলছে এমন এক বন্ধনের কথা, যাতে কিছু মানুষ প্রবেশ করে, সেই ঘনিষ্ঠতার কথা নয়, যা প্রতিটি সৃষ্টির আছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Who His Allies Are",
          "bn": "তাঁর বন্ধু কারা"
        },
        "p": [
          {
            "en": "The next verse answers before anyone asks: alladhina amanu wa kanu yattaqun, those who believed and were mindful of Allah. At-Tabari reads believed as affirmed Allah, His Messenger and what he brought from Allah, and mindful as guarding against Allah by carrying out His obligations and avoiding disobedience to Him. Al-Qurtubi names what they guard against: shirk and sins. As-Sa'di spells the faith out as belief in Allah, His angels, books and messengers, the Last Day and the decree, its good and its bad.",
            "bn": "কেউ প্রশ্ন তোলার আগেই পরের আয়াত উত্তর দেয়: আল্লাযীনা আমানূ ওয়া কানূ ইয়াত্তাকূন, যারা ঈমান এনেছে আর তাকওয়া অবলম্বন করত। তাবারীর ব্যাখ্যায় ঈমান মানে আল্লাহ, তাঁর রাসূল এবং রাসূল আল্লাহর কাছ থেকে যা এনেছেন তা সত্য বলে মেনে নেওয়া। আর তাকওয়া মানে আল্লাহর ফরযগুলো আদায় করা ও তাঁর নাফরমানি থেকে দূরে থাকা। কুরতুবী বলে দেন কী থেকে তারা বাঁচে: শিরক আর গুনাহ। সা'দী ঈমানের বিবরণ দেন এভাবে: আল্লাহ, তাঁর ফেরেশতা, কিতাব ও রাসূলগণ, শেষ দিবস আর ভালো-মন্দ তাকদীরের উপর বিশ্বাস।"
          },
          {
            "en": "As-Sa'di adds that they proved their faith true by practising taqwa, and concludes: everyone who is a believer and God-fearing is a wali of Allah. Ibn Kathir says the same: every God-fearing person is Allah's wali. At-Tabari records that the interpreters differed over who deserves the name, gives their reports, and then rules: the wali of Allah is whoever has the description Allah gave, the one who believed and feared. He quotes Ibn Zayd: Allah refused to accept faith except with taqwa.",
            "bn": "সা'দী যোগ করেন, তাকওয়ার চর্চা দিয়ে তারা নিজেদের ঈমানকে সত্য প্রমাণ করেছে। তাঁর উপসংহার: যে-ই মু'মিন ও মুত্তাকী, সে-ই আল্লাহর ওলী। ইবন কাসীরও একই কথা বলেন: প্রত্যেক মুত্তাকীই আল্লাহর ওলী। তাবারী জানান, এ নাম কার প্রাপ্য, তা নিয়ে তাফসীরকারদের মতভেদ আছে। তিনি তাঁদের বর্ণনাগুলো আনেন, তারপর রায় দেন: আল্লাহর ওলী সে-ই, যার মধ্যে আল্লাহর দেওয়া গুণ আছে, অর্থাৎ যে ঈমান এনেছে ও তাকওয়া অবলম্বন করেছে। এরপর তিনি ইবন যায়দের কথা আনেন: তাকওয়া ছাড়া ঈমান কবুল করতে আল্লাহ রাজি হননি।"
          },
          {
            "en": "How 10:63 joins 10:62 is read differently, and the tafsirs keep the difference. At-Tabari takes alladhina as describing the awliya', placed after the predicate and so in the nominative; the Arabs do this with inna, he says, citing 34:48 and 38:64, and all the grammarians agree it is correct Arabic though they differ on why. Al-Qurtubi gives it as a substitute for awliya', or as meaning I intend, or as a new subject whose predicate is lahum al-bushra. On that last reading, 10:63 opens the sentence of 10:64.",
            "bn": "১০:৬৩ আয়াত ১০:৬২ আয়াতের সঙ্গে কীভাবে যুক্ত, তা ভিন্ন ভিন্নভাবে পড়া হয়, আর তাফসীরগুলো মতভেদটা রেখে দিয়েছে। তাবারীর মতে আল্লাযীনা শব্দটি আওলিয়ার বিশেষণ। খবরের পরে এসেছে বলে তা পেশযুক্ত। তিনি বলেন, ইন্না-র বেলায় আরবরা এমনটা করে, আর নজির হিসেবে আনেন ৩৪:৪৮ ও ৩৮:৬৪। ব্যাকরণবিদেরা সবাই একমত যে এটি শুদ্ধ আরবি, মতভেদ শুধু কারণ নিয়ে। কুরতুবী তিনটি সম্ভাবনা দেন: আওলিয়ার বদল, অথবা 'আমি বোঝাচ্ছি' অর্থে, অথবা নতুন বাক্যের উদ্দেশ্য, যার বিধেয় লাহুমুল বুশরা। শেষ পাঠে ১০:৬৩ আয়াত দিয়েই ১০:৬৪ আয়াতের বাক্য শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, and Allah Remembered",
          "bn": "যাদের দেখলে আল্লাহকে মনে পড়ে"
        },
        "p": [
          {
            "en": "At-Tabari first lists other descriptions. One group said the awliya' are people at whose sight Allah is remembered, because of the marks of goodness and humility on them; he relates it from Ibn Abbas, and Abu ad-Duha put it as: among people there are keys, and when they are seen, Allah is remembered. Ibn Kathir gives the same words from Ibn Mas'ud and Ibn Abbas, and a version through al-Bazzar that reaches the Prophet ﷺ; al-Bazzar adds that it was also related from Sa'id ibn Jubayr as mursal.",
            "bn": "রায় দেওয়ার আগে তাবারী অন্য বর্ণনাগুলোও তুলে ধরেন। একদল বলেছেন, আওলিয়া তারাই, যাদের দেখলে আল্লাহকে মনে পড়ে, কারণ তাদের গায়ে কল্যাণ আর বিনয়ের ছাপ থাকে। তিনি কথাটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন। আবুদ দুহা বলেছেন এভাবে: মানুষের মধ্যে কিছু চাবি আছে, তাদের দেখলেই আল্লাহর কথা মনে আসে। ইবন কাসীর একই কথা আনেন ইবন মাসঊদ (রাঃ) ও ইবন আব্বাস (রাঃ) থেকে। সঙ্গে আনেন বাযযারের সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি রূপ। বাযযার নিজেই যোগ করেন, এটি সাঈদ ইবন জুবায়র থেকে মুরসাল হিসেবেও বর্ণিত হয়েছে।"
          },
          {
            "en": "A second group, in at-Tabari and al-Baghawi, said they are those who love each other for Allah. At-Tabari relates from Abu Hurayrah that the Prophet ﷺ said: among the servants of Allah are servants whom the prophets and the martyrs will count fortunate. He was asked: who are they, Messenger of Allah, so that we may love them? He said: a people who loved each other for Allah, without wealth or lineage; their faces are light, upon pulpits of light; they do not fear when people fear, nor grieve when people grieve. Then he recited 10:62.",
            "bn": "দ্বিতীয় দলের কথা আছে তাবারী ও বাগাভীতে: আওলিয়া তারা, যারা আল্লাহর জন্য একে অপরকে ভালোবাসে। তাবারী আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আল্লাহর বান্দাদের মধ্যে এমন কিছু বান্দা আছে, নবী ও শহীদেরাও যাদের সৌভাগ্যে ঈর্ষা করবেন। জিজ্ঞেস করা হলো, হে আল্লাহর রাসূল, তারা কারা, যাতে আমরা তাদের ভালোবাসতে পারি? তিনি বললেন: তারা এমন লোক, যারা সম্পদ বা বংশের টান ছাড়াই আল্লাহর জন্য পরস্পরকে ভালোবেসেছে। তাদের চেহারা নূর, তারা নূরের মিম্বারে বসা। মানুষ যখন ভয় পাবে, তারা ভয় পাবে না, মানুষ যখন দুঃখ পাবে, তারা দুঃখ পাবে না। তারপর তিনি ১০:৬২ আয়াত তিলাওয়াত করলেন।"
          },
          {
            "en": "The gradings are the texts' own. The footnotes of the printed at-Tabari call the Abu Hurayrah chain sound, and likewise the Abu Malik al-Ash'ari version, with pulpits of light for people from scattered tribes. Ibn Kathir, giving Abu Dawud's version from 'Umar, calls its chain good but broken between Abu Zur'ah and 'Umar. Ma'arif al-Qur'an, citing Tafsir Mazhari, adds a caution: wonders and claims to know the hidden are not the sign of a wali, and whoever has the qualities is a wali even if nothing extraordinary ever comes from him.",
            "bn": "মানের বিচারগুলো তাফসীরের পাতাতেই আছে। তাবারীর মুদ্রিত সংস্করণের টীকায় আবূ হুরায়রা (রাঃ)-এর সনদকে সহীহ বলা হয়েছে। আবূ মালিক আশআরী (রাঃ)-এর বর্ণনাটিকেও তা-ই বলা হয়েছে, যেখানে নানা গোত্রের ছড়ানো-ছিটানো মানুষের জন্য নূরের মিম্বারের কথা আছে। ইবন কাসীর উমার (রাঃ) থেকে আবূ দাউদের বর্ণনা এনে বলেন, সনদ ভালো, তবে আবূ যুর'আ ও উমারের মাঝখানে বিচ্ছিন্ন। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে সতর্ক করে: অলৌকিক কাণ্ড বা গায়েব জানার দাবি ওলী হওয়ার আলামত নয়। যার মধ্যে ওই গুণগুলো আছে, তার থেকে অসাধারণ কিছু কখনো প্রকাশ না পেলেও সে আল্লাহর ওলী।"
          }
        ]
      },
      {
        "h": {
          "en": "No Fear, No Grief",
          "bn": "সামনে ভয় নেই, পেছনে দুঃখ নেই"
        },
        "p": [
          {
            "en": "Each commentator places the fear and the grief. Ibn Kathir: no fear of the terrors of the Resurrection ahead of them, no grief over what they leave behind in this world. At-Tabari: no fear in the Hereafter of Allah's punishment, because Allah is pleased with them and has made them safe from it, and no grief over the world that passed them by; the Muyassar keeps the same lines. As-Sa'di turns the grief toward their past: they will not grieve over what they sent ahead, since they sent ahead only righteous deeds.",
            "bn": "ভয় আর দুঃখ কোথায়, প্রত্যেক মুফাসসির তা নির্দিষ্ট করেন। ইবন কাসীর: সামনে কিয়ামাতের যে বিভীষিকা, তার ভয় নেই। দুনিয়ায় যা পেছনে ফেলে যাচ্ছে, তার জন্য দুঃখ নেই। তাবারী: আখিরাতে আল্লাহর শাস্তির ভয় নেই, কারণ আল্লাহ তাদের উপর সন্তুষ্ট এবং শাস্তি থেকে তাদের নিরাপদ করেছেন। আর দুনিয়ার যা হাতছাড়া হয়েছে, তার জন্য দুঃখ নেই। মুয়াসসারও একই রেখায় চলে। সা'দী দুঃখকে ফেরান তাদের অতীতের দিকে: যা আগে পাঠিয়েছে, তার জন্য তারা দুঃখ করবে না, কারণ নেক আমল ছাড়া কিছুই তারা আগে পাঠায়নি।"
          },
          {
            "en": "Al-Qurtubi adds readings introduced with it is said. In one, the verse means whoever Allah has taken into His care and protection and is pleased with, so that he neither fears nor grieves on the Day of Resurrection, and he ties it to the passage ending at 21:103: the greatest terror will not grieve them. In another, they have no fear for their children, because Allah takes charge of them, and no grief over their worldly lot, because Allah makes it up to them in this life and the next.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে আরও কিছু ব্যাখ্যা যোগ করেন। একটিতে অর্থ: আল্লাহ যার দায়িত্ব ও হেফাজত নিজের হাতে নিয়েছেন এবং যার উপর সন্তুষ্ট, কিয়ামাতের দিন সে ভয়ও পাবে না, দুঃখও পাবে না। এর সঙ্গে তিনি জুড়ে দেন সেই অংশ, যা শেষ হয়েছে ২১:১০৩ আয়াতে: মহাভীতি তাদের দুঃখ দেবে না। আরেক ব্যাখ্যায়, সন্তানদের নিয়ে তাদের ভয় নেই, কারণ আল্লাহই তাদের দেখাশোনা করেন। দুনিয়ার ভাগ নিয়েও দুঃখ নেই, কারণ আল্লাহ দুনিয়া ও আখিরাতে তার বদলা দিয়ে দেন।"
          },
          {
            "en": "Ma'arif al-Qur'an raises the obvious difficulty. If the promise is only for life after the reckoning, it marks nothing special, since all the people of Paradise share it; many commentators instead take it for both worlds. Yet the prophets themselves feared Allah, as 35:28 and 70:27 describe. Its answer, from al-Alusi, is that the freedom is from what worldly people usually fear and grieve over: losing comfort, wealth and standing. The awliya' still fear Allah. What no longer rules them is that other fear.",
            "bn": "মাআরিফুল কুরআন স্বাভাবিক প্রশ্নটা তোলে। প্রতিশ্রুতি যদি কেবল হিসাব-নিকাশের পরের জীবনের হয়, তবে তাতে আওলিয়ার আলাদা কোনো বৈশিষ্ট্য থাকে না, কারণ জান্নাতের সব বাসিন্দাই তা পাবে। অনেক মুফাসসির বরং একে দুই জগতের জন্যই ধরেন। অথচ নবীগণ (আঃ) নিজেরাও আল্লাহকে ভয় করতেন, যেমন ৩৫:২৮ ও ৭০:২৭ আয়াতে আছে। মাআরিফ আলূসীর কথা দিয়ে জবাব দেয়: মুক্তিটা সেই সব জিনিস থেকে, যা দুনিয়াদার মানুষ সাধারণত ভয় পায় বা হারিয়ে দুঃখ করে, যেমন আরাম, সম্পদ আর মর্যাদা। আল্লাহর ভয় আওলিয়ার মধ্যে থেকেই যায়। তাদের উপর আর রাজত্ব চলে না ওই অন্য ভয়ের।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dream a Muslim Sees",
          "bn": "মুসলিমের দেখা নেক স্বপ্ন"
        },
        "p": [
          {
            "en": "Lahumu al-bushra fil-hayati ad-dunya wa fil-akhirah: for them is good news in this life and in the Hereafter. Al-Qurtubi cites at-Tirmidhi's Jami' for the worldly part; it is hadith 2273 there: asked about the verse, Abu ad-Darda' said only one other man had asked him since he asked the Prophet ﷺ, who said: 'No one other than you has asked me about it since it was revealed. It is the good dream which a Muslim sees, or which is seen for him.' At-Tirmidhi grades it hasan.",
            "bn": "লাহুমুল বুশরা ফিল হায়াতিদ দুনইয়া ওয়া ফিল আখিরাহ: তাদের জন্য সুসংবাদ দুনিয়ার জীবনে, আখিরাতেও। দুনিয়ার অংশের ব্যাখ্যায় কুরতুবী তিরমিযীর জামি'র বরাত দেন, সেখানে হাদীসটির নম্বর ২২৭৩। এক লোক আয়াতটি সম্পর্কে আবুদ দারদা (রাঃ)-কে জিজ্ঞেস করলে তিনি বলেন, নবী ﷺ-কে তিনি নিজে জিজ্ঞেস করার পর থেকে আর মাত্র একজন তাঁকে এ প্রশ্ন করেছে। নবী ﷺ তাঁকে বলেছিলেন: 'আয়াতটি নাযিল হওয়ার পর থেকে তুমি ছাড়া কেউ আমাকে এ কথা জিজ্ঞেস করেনি। এটি নেক স্বপ্ন, যা মুসলিম নিজে দেখে, অথবা তার জন্য দেখানো হয়।' তিরমিযী একে হাসান বলেছেন।"
          },
          {
            "en": "Al-Baghawi gives the same answer from 'Ubadah ibn as-Samit, and Ibn Majah records it from him (3898) without a grade. Ibn Kathir names others who explained the bushra as the good dream, among them Ibn Mas'ud, Abu Hurayrah, Ibn Abbas and Mujahid. Al-Baghawi then cites, through al-Bukhari's own chain, a hadith al-Bukhari records (6990) from Abu Hurayrah: 'Nothing is left of prophethood except al-mubashshirat.' They asked: 'What are al-mubashshirat?' He said: 'The good dream.'",
            "bn": "বাগাভী একই উত্তর আনেন উবাদা ইবনুস সামিত (রাঃ) থেকে, আর ইবন মাজাহ তাঁর থেকে হাদীসটি বর্ণনা করেছেন (৩৮৯৮), কোনো মান উল্লেখ না করে। ইবন কাসীর আরও কয়েকজনের নাম আনেন, যাঁরা বুশরার ব্যাখ্যা করেছেন নেক স্বপ্ন দিয়ে। তাঁদের মধ্যে আছেন ইবন মাসঊদ (রাঃ), আবূ হুরায়রা (রাঃ), ইবন আব্বাস (রাঃ) ও মুজাহিদ। এরপর বাগাভী খোদ বুখারীর সনদে একটি হাদীস আনেন, যা বুখারী আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন (৬৯৯০): 'নবুওয়াতের আর কিছুই বাকি নেই, কেবল মুবাশশিরাত ছাড়া।' সাহাবীরা জিজ্ঞেস করলেন, মুবাশশিরাত কী? তিনি বললেন: 'নেক স্বপ্ন।'"
          },
          {
            "en": "Some read the worldly good news as people's good word. Al-Baghawi gives it with it is said, and both he and Ibn Kathir point to a hadith Muslim records (2642) from Abu Dharr: it was said to the Messenger of Allah ﷺ, 'What do you think of a man who does a good deed and people praise him for it?' He said: 'That is the believer's good news, brought forward.' As-Sa'di gathers the lot: good praise, affection in believers' hearts, the good dream, and Allah easing a servant toward the best deeds and character.",
            "bn": "কেউ কেউ দুনিয়ার সুসংবাদ বলতে মানুষের মুখের ভালো কথা বোঝেন। বাগাভী এটি আনেন 'বলা হয়' দিয়ে। তিনি ও ইবন কাসীর দুজনেই একটি হাদীসের দিকে ইঙ্গিত করেন, যা মুসলিম আবূ যার (রাঃ) থেকে বর্ণনা করেছেন (২৬৪২): রাসূলুল্লাহ ﷺ-কে বলা হলো, 'সেই লোকের ব্যাপারে আপনার কী মত, যে একটি ভালো কাজ করে আর মানুষ সে জন্য তার প্রশংসা করে?' তিনি বললেন: 'এটি মু'মিনের আগাম সুসংবাদ।' সা'দী সবগুলোকে এক জায়গায় আনেন: সুনাম, মু'মিনদের অন্তরে ভালোবাসা, নেক স্বপ্ন, আর আল্লাহ বান্দার জন্য সবচেয়ে ভালো আমল ও চরিত্রের পথ সহজ করে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News at the Last Breath",
          "bn": "শেষ নিঃশ্বাসের সুসংবাদ"
        },
        "p": [
          {
            "en": "Others place the worldly good news at death. At-Tabari relates from az-Zuhri and Qatadah: it is the good news given at death, while still in this life; al-Qurtubi adds 'Ata'. Ibn Kathir reads it with 41:30, where angels descend on those who stood firm: do not fear and do not grieve. Al-Qurtubi gives Muhammad ibn Ka'b: the angel of death comes and says, peace be upon you, wali of Allah. Ad-Dahhak said: he knows where he stands before he dies. Al-Hasan said: it is what Allah promised in His Book.",
            "bn": "অন্যরা দুনিয়ার সুসংবাদকে রাখেন মৃত্যুর মুহূর্তে। তাবারী যুহরী ও কাতাদা থেকে বর্ণনা করেন: এটি সেই সুসংবাদ, যা মৃত্যুর সময়, দুনিয়ার জীবনেই দেওয়া হয়। কুরতুবী তাঁদের সঙ্গে আতার নামও যোগ করেন। ইবন কাসীর একে পড়েন ৪১:৩০ আয়াতের আলোয়, যেখানে অবিচল বান্দাদের কাছে ফেরেশতারা নেমে এসে বলেন: ভয় পেয়ো না, দুঃখ কোরো না। কুরতুবী মুহাম্মাদ ইবন কা'বের কথা আনেন: মালাকুল মওত এসে বলেন, আসসালামু আলাইকা, হে আল্লাহর ওলী। দাহহাক বলেছেন: মৃত্যুর আগেই সে জেনে যায় তার ঠিকানা কোথায়। হাসান বলেছেন: এটি আল্লাহর কিতাবে দেওয়া প্রতিশ্রুতি।"
          },
          {
            "en": "At-Tabari will not choose among them. The good news in this life includes the good dream, the angels' tidings as the soul leaves, and the reward Allah promised in His Book and on His Messenger's tongue, as in 2:25; Allah did not restrict it to one meaning, so it covers all, and in the Hereafter it is Paradise. As-Sa'di instead counts the tidings at the taking of the soul as the Hereafter's first stage, then the grave, then completion in the Gardens. Ibn Kathir points to 57:12: good news for you today.",
            "bn": "তাবারী এদের কোনো একটিকে বেছে নেন না। তাঁর মতে দুনিয়ার সুসংবাদের মধ্যে আছে নেক স্বপ্ন, রূহ বের হওয়ার সময় ফেরেশতাদের সুসংবাদ, আর আল্লাহর কিতাবে ও রাসূলের মুখে দেওয়া বিরাট প্রতিদানের প্রতিশ্রুতি, যেমন ২:২৫ আয়াতে। আল্লাহ কোনো একটি অর্থে একে সীমিত করেননি, তাই সবগুলোই এর অন্তর্ভুক্ত। আর আখিরাতে সুসংবাদ হলো জান্নাত। সা'দী অবশ্য রূহ কবজের সময়ের সুসংবাদকে ধরেন আখিরাতের প্রথম ধাপ হিসেবে, তারপর কবর, তারপর জান্নাতে প্রবেশ করে পূর্ণতা। ইবন কাসীর দেখান ৫৭:১২ আয়াত: আজ তোমাদের জন্য সুসংবাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Do Not Change",
          "bn": "যে কথার নড়চড় হয় না"
        },
        "p": [
          {
            "en": "La tabdila li-kalimati Allah: no change is there in the words of Allah. At-Tabari: Allah does not break His promise or alter His word from what He said; He carries His promises through for His creatures. Al-Qurtubi gives the reason the clause sits here: His promises are made by His words. He also records a second view, that His reports do not change and He does not abrogate them. As-Sa'di: what Allah promised is true, because He is truthful in what He says and no one can oppose what He has decreed.",
            "bn": "লা তাবদীলা লিকালিমাতিল্লাহ: আল্লাহর কথার কোনো রদবদল নেই। তাবারী বলেন, আল্লাহ ওয়াদা ভাঙেন না, যা বলেছেন তা থেকে নিজের কথা বদলান না, বরং সৃষ্টির জন্য দেওয়া প্রতিশ্রুতি পূরণ করেন। কুরতুবী জানান, বাক্যটি এখানে কেন: তাঁর প্রতিশ্রুতিগুলো দেওয়া হয় তাঁর কথার মাধ্যমেই। তিনি আরেকটি মতও আনেন: আল্লাহর দেওয়া খবর বদলায় না, তিনি তা মানসূখ করেন না। সা'দীর কথা: আল্লাহর প্রতিশ্রুতি সত্য, কারণ তিনি নিজের কথায় সত্যবাদী, আর তাঁর ফায়সালার বিরুদ্ধে যাওয়ার সাধ্য কারও নেই।"
          },
          {
            "en": "At-Tabari attaches a scene. Al-Hajjaj preached at length while Ibn 'Umar rested his head in Nafi''s lap; when al-Hajjaj claimed Ibn az-Zubayr had altered the Book of Allah, Ibn 'Umar sat up: neither you nor Ibn az-Zubayr can do that; there is no changing the words of Allah. Then dhalika huwa al-fawzu al-'azim. At-Tabari glosses it as gaining what one needs and seeks, and rescue from the Fire; for as-Sa'di it is safety from all that is feared, and he adds that success is confined to people of faith and taqwa.",
            "bn": "তাবারী এখানে একটি দৃশ্য আনেন। হাজ্জাজ লম্বা খুতবা দিচ্ছিলেন, আর ইবন উমার (রাঃ) নাফি'র কোলে মাথা রেখে শুয়ে ছিলেন। হাজ্জাজ যখন দাবি করলেন যে ইবনুয যুবায়র আল্লাহর কিতাব বদলে ফেলেছেন, ইবন উমার (রাঃ) উঠে বসলেন: তুমিও তা পারবে না, ইবনুয যুবায়রও পারবে না, আল্লাহর কথার কোনো রদবদল নেই। তারপর যালিকা হুয়াল ফাওযুল আযীম। তাবারীর ব্যাখ্যায় এর মানে প্রয়োজন ও কামনার জিনিস লাভ করা আর জাহান্নাম থেকে মুক্তি। সা'দীর মতে এটি সব ভীতিকর জিনিস থেকে নিরাপত্তা। তিনি যোগ করেন, সাফল্য কেবল ঈমান ও তাকওয়ার লোকদের জন্যই নির্ধারিত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road Into Walaya",
          "bn": "ওলী হওয়ার পথ"
        },
        "p": [
          {
            "en": "Describing the nearness of love that makes a wali, Ma'arif al-Qur'an cites a hadith qudsi, which al-Bukhari records in full (6502) from Abu Hurayrah. The Messenger of Allah ﷺ said: 'Allah said: Whoever shows enmity to a wali of Mine, I have declared war on him. My servant does not draw near to Me with anything more beloved to Me than what I have made obligatory on him, and My servant keeps drawing near to Me with voluntary deeds until I love him.'",
            "bn": "ওলী হওয়ার মূলে যে ভালোবাসার নৈকট্য, তা বোঝাতে মাআরিফুল কুরআন একটি হাদীসে কুদসী আনে। বুখারী আবূ হুরায়রা (রাঃ) থেকে হাদীসটি পুরোটা বর্ণনা করেছেন (৬৫০২)। রাসূলুল্লাহ ﷺ বলেছেন: 'আল্লাহ বলেন, যে আমার কোনো ওলীর সঙ্গে শত্রুতা করে, আমি তার বিরুদ্ধে যুদ্ধ ঘোষণা করি। আমি বান্দার উপর যা ফরয করেছি, তার চেয়ে প্রিয় কিছু দিয়ে সে আমার নৈকট্য লাভ করে না। আর আমার বান্দা নফল আমল দিয়ে আমার আরও কাছে আসতেই থাকে, শেষে আমি তাকে ভালোবাসি।'"
          },
          {
            "en": "'When I love him, I am his hearing with which he hears, his sight with which he sees, his hand with which he grasps and his foot with which he walks. If he asks Me, I will surely give him, and if he seeks My refuge, I will surely shelter him. I have not hesitated over anything I do as I hesitate over the soul of the believer: he dislikes death, and I dislike to hurt him.' The road starts with the obligations, where at-Tabari's taqwa starts. And 10:65 turns to the Prophet ﷺ: let not their speech grieve you.",
            "bn": "'আর যখন আমি তাকে ভালোবাসি, তখন আমিই হয়ে যাই তার কান, যা দিয়ে সে শোনে, তার চোখ, যা দিয়ে সে দেখে, তার হাত, যা দিয়ে সে ধরে, আর তার পা, যা দিয়ে সে হাঁটে। সে আমার কাছে চাইলে আমি অবশ্যই তাকে দিই, আশ্রয় চাইলে অবশ্যই আশ্রয় দিই। আমি যা করি, তার কোনো কিছুতে এতটা দ্বিধা করি না, যতটা করি মু'মিনের প্রাণ নেওয়ার বেলায়। সে মৃত্যুকে অপছন্দ করে, আর আমি তাকে কষ্ট দিতে অপছন্দ করি।' পথটা শুরু হয় ফরয দিয়ে, ঠিক যেখান থেকে তাবারী তাকওয়ার ব্যাখ্যা শুরু করেছিলেন। এরপর ১০:৬৫ আয়াত ফিরে আসে নবী ﷺ-এর দিকে: ওদের কথা যেন তোমাকে দুঃখ না দেয়।"
          }
        ]
      }
    ]
  },
  "10:66": {
    "sections": [
      {
        "h": {
          "en": "After Honour, Before the Night",
          "bn": "সম্মানের পরে, রাতের আগে"
        },
        "p": [
          {
            "en": "This verse sits inside a short run addressed to the Prophet ﷺ. Just before it, 10:65 tells him that honour belongs to Allah entirely; just after it, 10:67 turns to the night made for rest and the day made for seeing. Our verse stands between the two and carries the argument: whoever is in the heavens and whoever is on the earth belongs to Allah, and those who invoke partners besides Him follow nothing but assumption, and do nothing but guess.",
            "bn": "আয়াতটি নবী ﷺ-কে সম্বোধন করা ছোট একটি অংশের ভেতরে। ঠিক আগে ১০:৬৫ তাঁকে জানায়, সব সম্মান পুরোপুরি আল্লাহর। ঠিক পরে ১০:৬৭ নিয়ে যায় রাতের দিকে, যা বিশ্রামের জন্য, আর দিনের দিকে, যা দেখার জন্য। এ দুটির মাঝখানে দাঁড়িয়ে আমাদের আয়াত মূল যুক্তিটা বহন করে। আসমানে যে আছে আর যমীনে যে আছে, সবাই আল্লাহর। আর যারা তাঁকে ছেড়ে শরীকদের ডাকে, তারা আন্দাজ ছাড়া কিছুর পেছনে চলে না, অনুমানে কথা বলা ছাড়া কিছু করে না।"
          },
          {
            "en": "It opens with ala, which the English translation renders unquestionably and the Bengali as know well: a word that asks the listener to stop and attend. The same word opens 10:62 on the allies of Allah, so the passage calls for attention twice within a few verses. Ibn Kathir, in the abridged English, reads 10:65 to 10:67 as a single movement: consolation for the Messenger, then the dominion of the heavens and the earth, then the signs of night and day.",
            "bn": "শুরু হয় আলা শব্দে। ইংরেজি অনুবাদে তা unquestionably, বাংলায় জেনে রেখ। শব্দটি শ্রোতাকে থেমে মন দিতে বলে। আল্লাহর বন্ধুদের কথা বলা ১০:৬২ আয়াতও এই শব্দেই শুরু, ফলে কয়েক আয়াতের ব্যবধানে দুবার মনোযোগের ডাক আসে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১০:৬৫ থেকে ১০:৬৭ পর্যন্ত এক ধারায় পড়ে। প্রথমে রাসূলকে সান্ত্বনা, তারপর আসমান ও যমীনের রাজত্ব, তারপর রাত আর দিনের নিদর্শন।"
          },
          {
            "en": "None of the commentaries consulted reports an occasion of revelation for this verse, and none attaches a hadith to it. The narrations that Ma'arif al-Qur'an gives in its grouped section concern the good news of 10:64, not this verse, so they are left there. What we have is the verse's wording, its placement between honour and the night, and what six Arabic commentaries say about its clauses. That is enough to follow its argument step by step.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল বর্ণনা করে না, কোনোটিই এর সঙ্গে কোনো হাদীস জোড়ে না। মাআরিফুল কুরআন তার একত্র করা অংশে যেসব বর্ণনা আনে, সেগুলো ১০:৬৪ আয়াতের সুসংবাদ নিয়ে, এ আয়াত নিয়ে নয়। তাই সেগুলো সেখানেই থাক। আমাদের হাতে আছে আয়াতের শব্দ, সম্মান আর রাতের মাঝখানে তার জায়গা, আর এর বাক্যাংশগুলো নিয়ে ছয়টি আরবি তাফসীরের ব্যাখ্যা। ধাপে ধাপে এর যুক্তি অনুসরণ করতে এটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, Jinn and People Alike",
          "bn": "ফেরেশতা, জিন, মানুষ সবাই"
        },
        "p": [
          {
            "en": "Ala inna li-llahi man fi s-samawati wa man fi l-ard: unquestionably, to Allah belongs whoever is in the heavens and whoever is on the earth. At-Tabari paraphrases it as addressed to the Prophet ﷺ: to Allah belongs everyone in the heavens and everyone on the earth, mulkan wa 'abidan, as His possession and as His servants, and there is no owner of any of that besides Him. The claim is about ownership before it is about anything else.",
            "bn": "আলা ইন্না লিল্লাহি মান ফিস সামাওয়াতি ওয়া মান ফিল আরদ: জেনে রেখ, আসমানে যে আছে আর যমীনে যে আছে, সবাই আল্লাহর। তাবারী কথাটা নবী ﷺ-কে সম্বোধন হিসেবে খুলে বলেন। আসমানের প্রত্যেকে আর যমীনের প্রত্যেকে আল্লাহর, মুলকান ওয়া আবীদান, তাঁর মালিকানায় আর তাঁর বান্দা হিসেবে। এর কোনো কিছুর মালিক তিনি ছাড়া আর কেউ নেই। আয়াতের দাবি সবার আগে মালিকানা নিয়ে।"
          },
          {
            "en": "Al-Qurtubi draws out what that ownership means in practice: He judges among them as He wills, and does with them what He pleases. As-Sa'di gathers three grounds for it, khalqan wa mulkan wa 'abidan, by creation, by ownership and as servants, and adds that He disposes of them by whatever of His rulings He wills. In each reading the heavens and the earth are not merely places Allah made; their inhabitants are under His hand.",
            "bn": "এ মালিকানার বাস্তব অর্থ কুরতুবী খুলে দেন: তিনি তাদের মধ্যে যেমন চান তেমন ফয়সালা করেন, তাদের নিয়ে যা চান তা-ই করেন। সা'দী এর তিনটি ভিত্তি একসঙ্গে আনেন, খালকান ওয়া মুলকান ওয়া আবীদান: সৃষ্টি হিসেবে, মালিকানা হিসেবে, বান্দা হিসেবে। সঙ্গে যোগ করেন, তিনি তাঁর বিধান থেকে যা চান তা দিয়ে তাদের পরিচালনা করেন। প্রতিটি ব্যাখ্যায় আসমান আর যমীন শুধু আল্লাহর বানানো জায়গা নয়। সেখানে যারা থাকে, তারাও তাঁর হাতের মুঠোয়।"
          },
          {
            "en": "The verse says man, whoever, the word used for beings who have reason, and al-Muyassar names who is meant: the angels, humankind, the jinn and others besides. The list closes a door before the next clause opens it. Whatever angel or human anyone might call upon is already counted among those who belong to Allah. A being that is itself owned and directed cannot stand beside its Owner as a partner, however high its rank.",
            "bn": "আয়াতে শব্দটা মান, অর্থাৎ যে বা যারা। বুদ্ধিসম্পন্ন সত্তার বেলায় এ শব্দ ব্যবহার হয়। মুয়াসসার জানিয়ে দেয় কারা উদ্দেশ্য: ফেরেশতা, মানুষ, জিন, আর আরও যারা আছে। পরের বাক্যাংশ যে দরজা খুলবে, এ তালিকা তার আগেই সেটা বন্ধ করে দেয়। কেউ যে ফেরেশতা বা মানুষকেই ডাকুক, সে আগে থেকেই আল্লাহর মালিকানাধীনদের তালিকায়। যে নিজেই মালিকানাধীন আর পরিচালিত, তার মর্যাদা যত উঁচুই হোক, সে মালিকের পাশে শরীক হয়ে দাঁড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Worship Belongs to the Owner",
          "bn": "ইবাদত মালিকেরই পাওনা"
        },
        "p": [
          {
            "en": "At-Tabari turns the claim into an argument at once. How, he asks, can the idols and statues these idolaters worship be gods to be worshipped, when they are Allah's property? Worship is for the owner, not the owned, and for the Lord, ar-rabb, not for al-marbub, whoever is under His lordship. The whole verse rests on that sentence. If everything in the heavens and the earth is owned, nothing in them can be owed worship.",
            "bn": "তাবারী দাবিটাকে সঙ্গে সঙ্গে যুক্তিতে রূপ দেন। তিনি প্রশ্ন করেন, এই মুশরিকরা যেসব মূর্তি আর প্রতিমার পূজা করে, সেগুলো তো আল্লাহর সম্পত্তি। তাহলে সেগুলো উপাস্য ইলাহ হয় কী করে? ইবাদত মালিকের জন্য, মালিকানাধীনের জন্য নয়। রবের জন্য, যার উপর রবের কর্তৃত্ব, সেই মারবূবের জন্য নয়। পুরো আয়াত এই এক কথার উপর দাঁড়িয়ে। আসমান আর যমীনে যা আছে সবই যদি মালিকানাধীন হয়, তবে সেখানকার কেউ ইবাদতের হকদার হতে পারে না।"
          },
          {
            "en": "Ibn Kathir puts the same point from the side of the idols. Allah informs us that the dominion of the heavens and the earth is His, while the idolaters worship idols that own nothing, neither harm nor benefit, and they have no proof for worshipping them. Ownership is the test he applies. He who owns everything is set beside things that own nothing at all, not even the power to hurt or help the person kneeling to them.",
            "bn": "ইবন কাসীর একই কথা বলেন মূর্তির দিক থেকে। আল্লাহ জানাচ্ছেন, আসমান ও যমীনের রাজত্ব তাঁর। অথচ মুশরিকরা এমন মূর্তির পূজা করে, যারা কিছুরই মালিক নয়, ক্ষতিরও না, উপকারেরও না। আর সেগুলোর পূজার পক্ষে তাদের কাছে কোনো প্রমাণও নেই। তিনিও মালিকানাকেই মাপকাঠি বানান। যিনি সবকিছুর মালিক, তাঁর পাশে রাখা হয়েছে এমন জিনিস, যারা কোনো কিছুরই মালিক নয়। যে তাদের সামনে মাথা নোয়ায়, তার ক্ষতি বা উপকার করার ক্ষমতাও তাদের নেই।"
          },
          {
            "en": "As-Sa'di draws the conclusion in a chain of three words. All of them are mamalik li-llah, owned by Allah; musakhkharun, made to serve; mudabbarun, directed by another. Therefore they deserve nothing at all of worship, and they are not partners of Allah in any respect whatsoever. Then he adds, li-hadha qala: that is why the verse goes on to speak of those who call on partners. In his reading, the second half of the verse follows from the first.",
            "bn": "সা'দী সিদ্ধান্তটা টানেন তিনটি শব্দের এক শিকলে। এরা সবাই আল্লাহর মামালীক, তাঁর মালিকানাধীন। মুসাখখারূন, কাজে নিয়োজিত। মুদাব্বারূন, অন্যের পরিচালনায় চালিত। তাই ইবাদতের কিছুই তাদের প্রাপ্য নয়, আর কোনো দিক থেকেই তারা আল্লাহর শরীক নয়। তারপর তিনি বলেন, লিহাযা কালা: এ কারণেই আয়াত এরপর শরীক ডাকা লোকদের কথা বলে। তাঁর পাঠে আয়াতের দ্বিতীয় অর্ধেক প্রথম অর্ধেক থেকেই বেরিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Negation or a Scornful Question",
          "bn": "নাকচ, নাকি ভর্ৎসনার প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa ma yattabi'u lladhina yad'una min duni llahi shuraka': the small word ma can be read two ways, and the commentators record both. On the first, ma asks a question: what is it that those who call on partners besides Allah are following? At-Tabari paraphrases it with ayyu shay'in, what thing: what does he follow who says that Allah has partners in His authority and dominion, saying it falsely, when Allah alone owns everything in heaven or on earth?",
            "bn": "ওয়া মা ইয়াত্তাবিউল্লাযীনা ইয়াদঊনা মিন দূনিল্লাহি শুরাকা: ছোট্ট শব্দ মা দুই ভাবে পড়া যায়, আর তাফসীরকারেরা দুটোই লিখে রেখেছেন। প্রথম পাঠে মা প্রশ্নবোধক: যারা আল্লাহকে ছেড়ে শরীকদের ডাকে, তারা আসলে কিসের পেছনে চলছে? তাবারী আয়্যু শাইয়িন, কোন জিনিস, দিয়ে তা খুলে বলেন। যে মিথ্যা দাবি করে যে আল্লাহর রাজত্ব আর কর্তৃত্বে শরীক আছে, সে কিসের অনুসরণ করে? অথচ আসমানে হোক বা যমীনে, সবকিছুর একক মালিক আল্লাহ।"
          },
          {
            "en": "Al-Baghawi gives the question reading first and names it as such, and al-Muyassar paraphrases the clause the same way. Al-Qurtubi leads with the other reading: ma is a negation, so they do not truly follow partners at all; they only suppose these will intercede or benefit. Al-Baghawi records that view second, introduced with qila, it is said: they do not follow them in reality, because they worship them supposing them partners who will intercede for them, and it is not as they suppose.",
            "bn": "বাগাভী প্রশ্নের পাঠটি আগে আনেন এবং একে প্রশ্নই বলেন। মুয়াসসারও বাক্যাংশটি একইভাবে ব্যাখ্যা করে। কুরতুবী শুরু করেন অন্য পাঠ দিয়ে: মা এখানে নাকচবোধক। অর্থাৎ তারা আসলে শরীকদের অনুসরণই করে না, শুধু ধারণা করে যে এরা সুপারিশ করবে বা উপকার দেবে। বাগাভী এই মত দ্বিতীয়তে আনেন কীলা, বলা হয়, দিয়ে: বাস্তবে তারা এদের অনুসরণ করে না। তারা এদের পূজা করে এই ধারণায় যে এরা শরীক, এরা সুপারিশ করবে। অথচ ব্যাপারটা তাদের ধারণামতো নয়।"
          },
          {
            "en": "Al-Qurtubi in turn records the question reading with qila, and says what it is for: taqbihan li-fi'lihim, to show their act as ugly. He then notes that the answer follows, in yattabi'una illa z-zann. The two translations used here divide in the same way: the English renders a negation, the Bengali asks a question, what are they following. The commentators keep both readings without ruling between them, and on either reading there is nothing real at the end of the path.",
            "bn": "কুরতুবীও প্রশ্নের পাঠটি কীলা দিয়ে লিখে রাখেন এবং এর উদ্দেশ্যও বলেন: তাকবীহান লিফিলিহিম, তাদের কাজকে কদর্য হিসেবে দেখানো। তারপর বলেন, জবাব আসছে পরের কথায়: ইন ইয়াত্তাবিঊনা ইল্লায যান্ন। এখানে ব্যবহৃত দুটি অনুবাদও একইভাবে ভাগ হয়েছে। ইংরেজি অনুবাদ নাকচ করে, আর বাংলা অনুবাদ জিজ্ঞেস করে, তারা কিসের অনুসরণ করে? তাফসীরকারেরা কোনো পাঠকে রায় দিয়ে বাদ দেননি, দুটোই রেখেছেন। যে পাঠই ধরা হোক, পথের শেষে বাস্তব কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Supposition Was",
          "bn": "ধারণাটা আসলে কী ছিল"
        },
        "p": [
          {
            "en": "In yattabi'una illa z-zann: they follow nothing but zann. At-Tabari explains that in this saying and this claim of theirs they follow only zann, and he glosses the word as doubt, not certainty, ash-shakk la l-yaqin. Al-Muyassar uses the same word: they follow nothing but doubt. The commentators also say what the doubt was about. Al-Qurtubi: they suppose the partners will intercede or benefit. Al-Baghawi: they suppose these bring them near to Allah the Exalted.",
            "bn": "ইন ইয়াত্তাবিঊনা ইল্লায যান্ন: তারা যান্ন ছাড়া কিছুর অনুসরণ করে না। তাবারী ব্যাখ্যা করেন, তাদের এই কথা আর এই দাবিতে তারা কেবল যান্নের পেছনে চলে। শব্দটার অর্থ তিনি দেন সন্দেহ, নিশ্চিত জ্ঞান নয়: আশ-শাক্কু লাল ইয়াকীন। মুয়াসসারও একই শব্দ নেয়, তারা সন্দেহ ছাড়া কিছুর অনুসরণ করে না। সন্দেহটা কী নিয়ে, তাফসীরকারেরা তাও বলেন। কুরতুবীর মতে, তারা ধারণা করে শরীকেরা সুপারিশ করবে বা উপকার দেবে। বাগাভীর মতে, তারা ধারণা করে এরা তাদের মহান আল্লাহর কাছাকাছি পৌঁছে দেবে।"
          },
          {
            "en": "As-Sa'di describes the zann as the kind that avails nothing against the truth, wording that this surah uses at 10:36, where supposition and truth are set against each other directly. Here the order is different. The verse first shows who owns whom, and only then names what is left to those who call on partners. Once everyone in the heavens and the earth is shown to be Allah's, the hope of intercession from any of them has nothing under it but a guess.",
            "bn": "সা'দী এই যান্নের বর্ণনা দেন এমন ধারণা বলে, যা সত্যের বিপরীতে কোনো কাজে আসে না। এ সূরা এই শব্দগুলো ব্যবহার করেছে ১০:৩৬ আয়াতে, যেখানে ধারণা আর সত্যকে সরাসরি মুখোমুখি দাঁড় করানো হয়েছে। এখানে ক্রমটা আলাদা। আয়াত প্রথমে দেখায় কে কার মালিক, তারপর জানায় শরীক ডাকা লোকদের হাতে কী বাকি থাকে। আসমান আর যমীনের সবাই যখন আল্লাহর বলে প্রমাণিত, তখন তাদের কারও সুপারিশের আশার নিচে আন্দাজ ছাড়া আর কিছু থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Guessing That Ends in Falsehood",
          "bn": "যে আন্দাজ মিথ্যায় গিয়ে ঠেকে"
        },
        "p": [
          {
            "en": "Wa in hum illa yakhrusun: and they do nothing but yakhrusun. At-Tabari explains that they only speak falsehood, by way of conjecture that produces fabrication, without any knowledge of what they are saying. Al-Qurtubi pairs two verbs, yahdisuna wa yakdhibun, they guess and they lie, and notes that the word has been explained before. Al-Baghawi gives the single gloss yakdhibun, they lie, and al-Muyassar specifies the lie: they lie in what they attribute to Allah.",
            "bn": "ওয়া ইন হুম ইল্লা ইয়াখরুসূন: আর তারা কেবল ইয়াখরুসূন করে। তাবারী ব্যাখ্যা করেন, তারা শুধু বাতিল কথা বলে, অনুমানের পথে মিথ্যা বানিয়ে, যা বলছে সে বিষয়ে কোনো জ্ঞান ছাড়াই। কুরতুবী দুটি ক্রিয়া পাশাপাশি রাখেন, ইয়াহদিসূনা ওয়া ইয়াকযিবূন: তারা আন্দাজ করে, আর মিথ্যা বলে। তিনি জানান, শব্দটির ব্যাখ্যা আগেই এসেছে। বাগাভী এক শব্দে বলেন ইয়াকযিবূন, তারা মিথ্যা বলে। আর মুয়াসসার মিথ্যাটা চিহ্নিত করে: আল্লাহর প্রতি তারা যা আরোপ করে, তাতেই তারা মিথ্যাবাদী।"
          },
          {
            "en": "Ibn Kathir gathers four words for what they follow: their zunun, suppositions, their takharrus, conjecture, their kadhib, lies, and their ifk, fabrication. As-Sa'di calls it khars of lying, fabrication and buhtan, slander. Read together, the commentators trace a slope. A guess about Allah that is held loosely is zann; the same guess spoken as fact about Him becomes khars, and in their glosses khars is already a lie. The verse places both clauses side by side.",
            "bn": "তারা কিসের অনুসরণ করে, ইবন কাসীর তার জন্য চারটি শব্দ একসঙ্গে আনেন: যুনূন, অর্থাৎ ধারণা; তাখাররুস, অর্থাৎ অনুমান; কাযিব, অর্থাৎ মিথ্যা; আর ইফক, অর্থাৎ বানোয়াট কথা। সা'দী একে বলেন মিথ্যা, বানোয়াট আর বুহতানের, মানে অপবাদের খারস। একসঙ্গে পড়লে তাফসীরকারদের কথায় একটা ঢাল ধরা পড়ে। আল্লাহ সম্পর্কে আলগাভাবে মনে রাখা আন্দাজ হলো যান্ন। সেই আন্দাজই তাঁর ব্যাপারে নিশ্চিত কথা হিসেবে মুখে এলে তা হয় খারস। আর তাঁদের ব্যাখ্যায় খারস তো মিথ্যারই নাম। আয়াত দুটি বাক্যাংশ পাশাপাশি রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Show One Trait That Earns It",
          "bn": "যোগ্যতার একটি গুণ দেখাও"
        },
        "p": [
          {
            "en": "As-Sa'di closes with a challenge. If they are truthful that these are partners of Allah, let them bring out from their attributes something by which they would deserve the weight of a mote of worship, mithqala dharratin. They will not be able to. Is there one of them who creates anything, or provides, or owns anything at all among created things, or directs the night and the day, which Allah has made a support, qiyam, for people?",
            "bn": "সা'দী শেষ করেন একটা চ্যালেঞ্জ দিয়ে। এরা আল্লাহর শরীক, এ দাবিতে তারা যদি সত্যবাদী হয়, তবে এদের গুণাবলি থেকে এমন কিছু বের করে দেখাক, যার জোরে এরা অণু পরিমাণ ইবাদতও পাওয়ার যোগ্য হয়, মিসকালা যাররাতিন। তারা তা পারবে না। এদের মধ্যে একজনও কি আছে, যে কিছু সৃষ্টি করে, বা রিযিক দেয়, বা সৃষ্টির কোনো কিছুর মালিক, বা রাত আর দিন পরিচালনা করে? অথচ রাত আর দিনকে আল্লাহ মানুষের জন্য কিয়াম, অর্থাৎ জীবনের অবলম্বন বানিয়েছেন।"
          },
          {
            "en": "His last item reaches into the next verse, 10:67, where the night is made for rest and the day for seeing. This verse describes those who called on partners in the Prophet's ﷺ time and says what the text says about them. It names no living person or community and licenses no verdict, label or hostility against anyone today. Its use for a reader is as a test turned inward: what do I call on, and what does it own?",
            "bn": "তাঁর শেষ প্রশ্নটি পৌঁছে যায় পরের আয়াতে, ১০:৬৭-এ, যেখানে রাত বিশ্রামের জন্য আর দিন দেখার জন্য। এ আয়াত নবী ﷺ-এর সময়ে যারা শরীকদের ডাকত, তাদের বর্ণনা দেয়, আর তাদের সম্পর্কে পাঠ যা বলে, ততটুকুই বলে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের নাম এতে নেই। কারও বিরুদ্ধে রায়, তকমা বা শত্রুতার অনুমতিও এ আয়াত দেয় না। পাঠকের কাছে এর কাজ নিজের দিকে ফেরানো একটা পরীক্ষা: আমি কাকে ডাকি, আর সে কিসের মালিক?"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on What Is His",
          "bn": "যা তাঁর, তার উপর ভর"
        },
        "p": [
          {
            "en": "The argument reaches further than carved idols. Most of what I lean on is among whoever and whatever belongs to Allah: a patron, a salary, a doctor, my own health and skill. Using them is not what the verse condemns; calling on another besides Allah is. Yet the habit the commentators expose can live quietly in a believer's heart: hoping in the owned as though it owned my harm and benefit, when it owns neither, as Ibn Kathir says of the idols.",
            "bn": "যুক্তিটা খোদাই করা মূর্তির চেয়ে অনেক দূর যায়। আমি যাদের উপর ভর দিই, তাদের প্রায় সবাই আল্লাহর মালিকানাধীন: কোনো পৃষ্ঠপোষক, বেতন, ডাক্তার, আমার নিজের স্বাস্থ্য আর দক্ষতা। এগুলো কাজে লাগানোকে আয়াত নিন্দা করে না। নিন্দা করে আল্লাহকে ছেড়ে অন্যকে ডাকাকে। তবু তাফসীরকারেরা যে অভ্যাস ধরিয়ে দেন, তা মুমিনের মনেও চুপচাপ বাসা বাঁধতে পারে। মালিকানাধীন কিছুর কাছে এমনভাবে আশা করা, যেন আমার লাভ-ক্ষতি তার হাতে। অথচ ইবন কাসীর মূর্তির বেলায় বলেন, ক্ষতি বা উপকার কোনোটারই মালিক এরা নয়।"
          },
          {
            "en": "The second half of the verse gives a second test. At-Tabari's phrase for those who make up claims about partners is 'an ghayri 'ilm, without knowledge. Before I say that Allah wants this, forbids that, or will surely do something for me, I can ask whether I know it or only suppose it. A supposition shared by many, repeated often, or held with feeling is still a supposition. Turned into speech about Allah, the commentators call it by a harder name.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক দ্বিতীয় একটা পরীক্ষা দেয়। শরীকের দাবি যারা বানায়, তাদের বেলায় তাবারীর শব্দ হলো আন গাইরি ইলম, জ্ঞান ছাড়া। আল্লাহ এটা চান, ওটা নিষেধ করেন, বা আমার জন্য অবশ্যই কিছু করবেন, এমন কথা বলার আগে নিজেকে জিজ্ঞেস করা যায়: আমি কি এটা জানি, নাকি শুধু ধারণা করি? ধারণা অনেকে মিলে করলেও, বারবার বললেও, আবেগ দিয়ে আঁকড়ে ধরলেও তা ধারণাই থাকে। সেটা আল্লাহর নামে কথা হয়ে মুখে এলে তাফসীরকারেরা তাকে আরও কঠিন নামে ডাকেন।"
          },
          {
            "en": "So the verse leaves two questions to carry out of it. Before I trust: who owns this person or thing I am trusting, and could it act at all without its Owner? Before I speak about Allah: how do I know? The verse opened with ala, a call to stop and attend. Attending, here, means seeing that every helper I can name belongs to Allah, and that my worship and my hope were always owed to Him alone.",
            "bn": "তাই আয়াতটি সঙ্গে নিয়ে যাওয়ার মতো দুটি প্রশ্ন রেখে যায়। ভরসা করার আগে: যার উপর ভরসা করছি, সে মানুষ হোক বা বস্তু, তার মালিক কে? মালিক ছাড়া সে কি আদৌ কিছু করতে পারে? আল্লাহ সম্পর্কে কিছু বলার আগে: আমি জানলাম কী করে? আয়াত শুরু হয়েছিল আলা দিয়ে, থেমে মন দেওয়ার ডাক দিয়ে। এখানে মন দেওয়া মানে এটা দেখা যে, যে সাহায্যকারীর নামই আমি নিই, সে আল্লাহর। আর আমার ইবাদত আর আশা সবসময় পাওনা ছিল একমাত্র তাঁরই।"
          }
        ]
      }
    ]
  },
  "10:68": {
    "sections": [
      {
        "h": {
          "en": "The Speech Not to Grieve Over",
          "bn": "যে কথায় দুঃখ পেতে মানা"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan. Three verses before ours, 10:65 tells the Prophet ﷺ not to let their speech grieve him, because honour belongs to Allah entirely. 10:66 declares that whoever is in the heavens and whoever is on the earth belongs to Allah, and that those who invoke partners besides Him follow nothing but assumption. 10:67 points to the night made for rest and the day made for seeing. Our verse quotes a specimen of that speech.",
            "bn": "সূরা ইউনুস মাক্কী। আমাদের আয়াতের তিনটি আয়াত আগে, ১০:৬৫ আয়াত নবী ﷺ-কে বলে, ওদের কথায় যেন তিনি দুঃখ না পান, কারণ সমস্ত সম্মান আল্লাহরই। ১০:৬৬ আয়াত ঘোষণা দেয়, আসমান আর যমীনে যারা আছে সবাই আল্লাহর, আর যারা তাঁকে বাদ দিয়ে শরীকদের ডাকে তারা ধারণা ছাড়া কিছুরই পিছনে চলছে না। ১০:৬৭ আয়াত আঙুল তোলে রাতের দিকে, যা বানানো হয়েছে বিশ্রামের জন্য, আর দিনের দিকে, যা বানানো হয়েছে দেখার জন্য। আমাদের আয়াত সেই কথারই একটা নমুনা তুলে ধরে।"
          },
          {
            "en": "What follows keeps the thread. 10:69 commissions a reply: say, those who invent falsehood about Allah will not succeed. 10:70 measures their gain and their end, a brief enjoyment in this world, then to Us is their return, then the severe punishment. With 10:71 the surah leaves the argument for the news of Nuh (AS). None of the six commentaries consulted reports an occasion of revelation, so its placement is the context.",
            "bn": "এরপর যা আসে, তাতে সুতোটা ধরা থাকে। ১০:৬৯ আয়াত জবাবটা বলে দেয়: বলে দাও, যারা আল্লাহর নামে মিথ্যা রচনা করে তারা সফল হবে না। ১০:৭০ আয়াত মেপে দেয় তাদের পাওনা আর তাদের শেষটা, দুনিয়ায় সামান্য ভোগ, তারপর আমার কাছেই তাদের ফেরা, তারপর কঠিন আযাব। ১০:৭১ আয়াতে সূরা তর্ক ছেড়ে নূহ (আ)-এর খবরে যায়। এই আয়াতের জন্য যে ছয়টি তাফসীর দেখা হয়েছে, তার একটিও শানে নুযূল জানায় না। তাই আয়াতের অবস্থানটাই তার প্রেক্ষাপট।"
          },
          {
            "en": "Who is speaking in it? At-Tabari names them as the idolaters of your people, addressing the Prophet ﷺ, and identifies their saying as the claim that the angels are the daughters of Allah. Al-Baghawi reads it the same way. Al-Muyassar widens the reference, glossing the claim as their saying that the angels are Allah's daughters, or that the Messiah is the son of Allah. Al-Qurtubi says only the disbelievers. Ibn Kathir names no group.",
            "bn": "কথাটা বলছে কারা? তাবারী তাদের নাম বলে দেন, আপনার কওমের মুশরিকরা, আর কথাটা নবী ﷺ-কেই বলা হচ্ছে। তাদের বলাটা কী ছিল, সেটাও তিনি ধরিয়ে দেন: ফেরেশতারা আল্লাহর কন্যা। বাগাবীও একই পড়া নেন। মুয়াসসার পরিধিটা বাড়িয়ে দেয়, দাবিটার ব্যাখ্যায় বলে, তারা বলত ফেরেশতারা আল্লাহর কন্যা, কিংবা মাসীহ আল্লাহর পুত্র। কুরতুবী কেবল বলেন কাফিররা। ইবনে কাসীর কোনো দলের নামই নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ittakhadha, Walad, Sultan",
          "bn": "ইত্তাখাজা, ওয়ালাদ, সুলতান"
        },
        "p": [
          {
            "en": "The verse runs to 25 Arabic words, counting the text of surah Yunus and leaving out the 5 pause marks printed in the line. The verb carrying the claim is ittakhadha, the eighth form of the root a-kh-dh, to take a thing for oneself. Its object is waladan, offspring, and it is indefinite. English renders it son here, but at-Tabari and al-Baghawi both take the reported claim to be about daughters, so the Arabic word covers a child of either kind.",
            "bn": "আয়াতটি ২৫টি আরবি শব্দের, সূরা ইউনুসের পাঠ ধরে গোনা, আর লাইনে ছাপা ৫টি ওয়াক্ফ চিহ্ন বাদ দিয়ে। দাবিটা যে ক্রিয়ার কাঁধে চড়ে আসে সেটা ইত্তাখাজা, আখাজা ধাতুর অষ্টম বাব, মানে কোনো জিনিস নিজের জন্য নিয়ে নেওয়া। এর কর্ম ওয়ালাদান, সন্তান, আর শব্দটা অনির্দিষ্ট। ইংরেজিতে এখানে পুত্র লেখা হয়, কিন্তু তাবারী আর বাগাবী দুজনেই যে দাবির কথা বলছেন সেটা কন্যা নিয়ে। তাই আরবি শব্দটার ভেতরে ছেলে মেয়ে দুই রকম সন্তানই পড়ে।"
          },
          {
            "en": "Then the answer begins, and it begins by putting distance between Allah and the sentence. Subhanahu: al-Qurtubi glosses it as Allah declaring Himself free of a consort and of children, and of partners and rivals. Next comes al-Ghaniyy with the definite article, not simply ghaniyy. As-Sa'di reads the article strictly. Self-sufficiency is confined to Him, so He is self-sufficient completely and from every angle. Ibn Kathir states it as a pair: free of need of all besides Him, while everything else needs Him desperately.",
            "bn": "এবার জবাব শুরু হয়, আর শুরু হয় আল্লাহ আর কথাটার মাঝখানে দূরত্ব বসিয়ে। সুবহানাহু। কুরতুবী এর ব্যাখ্যায় বলেন, আল্লাহ নিজেকে পবিত্র ঘোষণা করছেন স্ত্রী থেকে, সন্তান থেকে, আর শরীক ও সমকক্ষ থেকে। এরপর আসে আল-গানী, নির্দিষ্টতাবাচক আলিফ-লাম সহ, শুধু গানী নয়। সা'দী এই আলিফ-লামটা কড়াভাবে পড়েন। অমুখাপেক্ষিতা তাঁরই মধ্যে সীমাবদ্ধ, তাই তিনি পূর্ণভাবে আর সব দিক থেকেই অমুখাপেক্ষী। ইবনে কাসীর কথাটা জোড়া বেঁধে বলেন: তিনি ছাড়া বাকি সবকিছু থেকে তিনি বেনিয়াজ, আর বাকি সবকিছুই তাঁর মুখাপেক্ষী।"
          },
          {
            "en": "Sultan is the word the challenge turns on. Al-Baghawi glosses it as hujjah wa burhan, proof and demonstration, and points out that the min before it is extra, making the denial total. The in that opens the clause is the negating in, and both at-Tabari and al-Baghawi paraphrase in indakum with ma indakum, you have none. The verse then closes on a question not seeking information. Ibn Kathir calls it a denunciation, a firm threat and a severe warning.",
            "bn": "পুরো চ্যালেঞ্জটা ঘোরে সুলতান শব্দটার উপর। বাগাবী এর অর্থ করেন হুজ্জাহ ওয়া বুরহান, দলিল ও প্রমাণ। সঙ্গে ধরিয়ে দেন, আগের মিন হরফটা অতিরিক্ত, আর তাতে অস্বীকারটা পূর্ণ হয়ে যায়। বাক্যের শুরুর ইন হরফটাও নেতিবাচক, আর তাবারী ও বাগাবী দুজনেই ইন ইনদাকুম-এর ব্যাখ্যায় লেখেন মা ইনদাকুম, তোমাদের কাছে কিছুই নেই। এরপর আয়াতটা শেষ হয় এমন প্রশ্নে, যা তথ্য জানতে চায় না। ইবনে কাসীর একে বলেন ধিক্কার, দৃঢ় হুমকি আর কঠিন সতর্কবাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Three Proofs of Sufficiency",
          "bn": "অমুখাপেক্ষিতার তিনটি দলিল"
        },
        "p": [
          {
            "en": "As-Sa'di does not read the answer as a rebuke but as an argument, and he numbers its moves. The first is huwa al-Ghaniyy. If He is self-sufficient from every angle, for what would He take a child? Out of need of one? That contradicts His sufficiency, and nobody takes a child except for a deficiency in his own. The second is lahu ma fis-samawati wa ma fil-ard, which as-Sa'di calls a comprehensive phrase no existing thing in the heavens or the earth escapes.",
            "bn": "সা'দী এই জবাবটাকে ধমক হিসেবে পড়েন না, পড়েন দলিল হিসেবে, আর দলিলের ধাপগুলো তিনি গুনে গুনে সাজান। প্রথমটি হুয়াল-গানী। সব দিক থেকেই যদি তিনি অমুখাপেক্ষী হন, তাহলে কীসের জন্য তিনি সন্তান নেবেন? সন্তানের দরকার আছে বলে? সেটা তো তাঁর অমুখাপেক্ষিতার উল্টো কথা। কেউ সন্তান নেয় না, যদি না তার নিজের স্বয়ংসম্পূর্ণতায় একটা ঘাটতি থাকে। দ্বিতীয়টি লাহু মা ফিস-সামাওয়াতি ওয়া মা ফিল-আরদ। সা'দী একে বলেন সর্বব্যাপী কথা, আসমান আর যমীনের কোনো অস্তিত্বই যার বাইরে যায় না।"
          },
          {
            "en": "All of them are created, owned, servants. A child, he continues, is of the same genus as his father, so cannot be created and cannot be a possession; owning everything and begetting anything cancel each other out. The third proof is the challenge itself. Had they owned one they would have produced it, and when they proved unable, the falsehood was established. That is why the verse ends on speech about Allah without knowledge, which as-Sa'di calls one of the gravest of the forbidden things.",
            "bn": "সবাই সৃষ্ট, সবাই মালিকানাধীন, সবাই বান্দা। সন্তান, তিনি বলে চলেন, বাপের সঙ্গে একই জাতের হয়। তাই সে সৃষ্টও হতে পারে না, মালিকানার মালও হতে পারে না। সবকিছুর মালিক হওয়া আর সন্তান জন্ম দেওয়া, দুটো একসঙ্গে টেকে না। তৃতীয় দলিল হল চ্যালেঞ্জটাই। একটি প্রমাণও যদি তাদের থাকত, তারা সেটা বের করে আনত। তারা যখন অপারগ হল, তখনই তাদের কথার মিথ্যাত্ব সাব্যস্ত হয়ে গেল। এজন্যই আয়াতটা শেষ হয় না জেনে আল্লাহর নামে কথা বলায়, যেটাকে সা'দী বলেন সবচেয়ে বড় হারামগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Anyone Wants a Son",
          "bn": "সন্তান মানুষ কেন চায়"
        },
        "p": [
          {
            "en": "At-Tabari asks the question lying under the first proof. Why does anyone seek a child at all? Because he wants a help to him during his life and a remembrance of him after his death. Allah, at-Tabari says, is free of all of that. He needs no assistant to help Him govern, and He does not pass away, so as to need somebody to come after Him. Both ordinary human reasons are reasons of weakness and of dying.",
            "bn": "প্রথম দলিলের নিচে যে প্রশ্নটা চাপা পড়ে আছে, তাবারী সেটাই তোলেন। মানুষ আদৌ সন্তান চায় কেন? কারণ সে চায় জীবদ্দশায় একটা সহায়, আর মৃত্যুর পরে নিজের একটা স্মৃতি। আল্লাহ, তাবারী বলেন, এসব কিছু থেকেই বেনিয়াজ। তাঁর তদবিরে সাহায্য করার জন্য কোনো সহকারী তাঁর লাগে না, আর তিনি ফুরিয়েও যান না যে তাঁর পরে কাউকে দরকার হবে। মানুষের এই সাধারণ কারণ দুটোই আসলে দুর্বলতার আর মরণশীলতার কারণ।"
          },
          {
            "en": "At-Tabari takes the ownership clause the same way. Whatever is in the heavens and the earth belongs to Allah as property, and the angels are His servants and His possession, so how can a man's slave be his son? He closes by asking whether the people do not use their reason. Al-Qurtubi presses the point through another door: a child entails sharing a genus and a resemblance, and Allah is of the genus of nothing and resembles nothing.",
            "bn": "মালিকানার কথাটাও তাবারী একইভাবে ধরেন। আসমান ও যমীনে যা আছে সবই আল্লাহর সম্পত্তি, আর ফেরেশতারা তাঁর বান্দা ও তাঁর মালিকানার জিনিস। তাহলে কারো গোলাম কী করে তার সন্তান হবে? শেষে তিনি প্রশ্ন রাখেন, লোকেরা কি বুদ্ধি খাটায় না। কুরতুবী একই কথায় পৌঁছান অন্য দরজা দিয়ে: সন্তান মানেই জাতে মেলা আর সাদৃশ্য থাকা, অথচ আল্লাহ কোনো কিছুর জাতেরও নন, কোনো কিছুর মতোও নন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Forbearance Worth Noticing",
          "bn": "যে সহনশীলতা চোখে পড়ে না"
        },
        "p": [
          {
            "en": "None of the six commentaries consulted for this verse attaches a prophetic narration to it. Two sound reports carry its subject, and both are brought here as a general principle, not as narrations the commentators tie to this ayah. Sahih al-Bukhari 4974, from Abu Hurayrah (RA): the Prophet ﷺ said that Allah said, the son of Adam tells a lie against Me though he has not the right to do so, and he abuses Me though he has not the right.",
            "bn": "এই আয়াতের জন্য যে ছয়টি তাফসীর দেখা হয়েছে, তার একটিও এখানে কোনো হাদিস জুড়ে দেয় না। আয়াতের বিষয়টা নিয়ে দুটি সহীহ বর্ণনা আছে, আর দুটিকেই এখানে আনা হচ্ছে সাধারণ নীতি হিসেবে, মুফাসসিরদের এই আয়াতের সঙ্গে জোড়া বর্ণনা হিসেবে নয়। সহীহ বুখারী ৪৯৭৪, আবু হুরায়রা (রাঃ) থেকে: নবী ﷺ বলেছেন, আল্লাহ বলেন, আদম সন্তান আমার নামে মিথ্যা বলে, অথচ তার সে অধিকার নেই; আর সে আমাকে গালি দেয়, অথচ তারও সে অধিকার নেই।"
          },
          {
            "en": "The lie, it continues, is his saying that Allah will not recreate him as He created him the first time; the abuse is his saying that Allah has begotten children, while I am the One, the Self-Sufficient Master whom all creatures need, I beget not, nor was I begotten, and there is none like unto Me. Its Arabic carries this verse's own clause, ittakhadha Allahu waladan, answered with as-Samad, a near neighbour of al-Ghaniyy.",
            "bn": "বর্ণনাটি বলে চলে, মিথ্যাটা হল তার এই কথা যে আল্লাহ তাকে আবার সৃষ্টি করবেন না যেমন প্রথমবার করেছিলেন। আর গালিটা হল তার এই কথা যে আল্লাহ সন্তান গ্রহণ করেছেন, অথচ আমিই আল-আহাদ, একমাত্র সত্তা, আস-সামাদ, সবাই যাঁর মুখাপেক্ষী; আমি জন্ম দিইনি, আমাকে জন্মও দেওয়া হয়নি, আর আমার সমকক্ষ কেউ নেই। এর আরবিতে এই আয়াতেরই বাক্য বসে আছে, ইত্তাখাজাল্লাহু ওয়ালাদা, আর জবাব আসে আস-সামাদ দিয়ে, যা আল-গানীর গা ঘেঁষে দাঁড়ানো নাম।"
          },
          {
            "en": "The other is Sahih al-Bukhari 7378, from Abu Musa al-Ashari (RA): the Prophet ﷺ said, none is more patient than Allah against the harmful and annoying words He hears from the people; they ascribe children to Him, yet He bestows upon them health and provision. Al-Bukhari gives no grading beyond placing both in his Sahih. Set beside 10:65, where the Prophet ﷺ is told not to be grieved by their speech, it fixes the tone this passage keeps.",
            "bn": "অন্যটি সহীহ বুখারী ৭৩৭৮, আবু মূসা আশ'আরী (রাঃ) থেকে: নবী ﷺ বলেছেন, মানুষের মুখ থেকে শোনা কষ্টদায়ক কথার উপর আল্লাহর চেয়ে বেশি ধৈর্যশীল কেউ নেই; তারা তাঁর সঙ্গে সন্তান জুড়ে দেয়, তবু তিনি তাদের সুস্থতা আর রিযিক দিয়ে যান। বুখারী নিজের সহীহতে রাখা ছাড়া আলাদা কোনো মান দেননি। ১০:৬৫ আয়াতের পাশে রাখলে, যেখানে নবী ﷺ-কে বলা হচ্ছে ওদের কথায় দুঃখ না পেতে, এই বর্ণনাই অংশটার সুর বেঁধে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Book Answers It",
          "bn": "কুরআন কোথায় জবাব দেয়"
        },
        "p": [
          {
            "en": "Ibn Kathir compresses the argument into a single question, how can He have a son from among what He has created, and then lets another passage answer at length. He quotes the run beginning at 19:88, where the heavens almost rupture and the earth splits and the mountains collapse at the saying, arriving at the line al-Qurtubi also brings, 19:93: there is no one in the heavens and the earth but that he comes to the Most Merciful as a servant.",
            "bn": "ইবনে কাসীর যুক্তিটাকে একটি প্রশ্নে গুটিয়ে আনেন, তিনি যা সৃষ্টি করেছেন তার ভেতর থেকে তাঁর সন্তান হবে কী করে। তারপর জবাবটা লম্বা করার ভার ছেড়ে দেন আরেকটি অংশের হাতে। তিনি উদ্ধৃত করেন ১৯:৮৮ আয়াত থেকে শুরু হওয়া অংশ, যেখানে এই কথায় আসমান প্রায় ফেটে পড়ে, যমীন চৌচির হয় আর পাহাড় ধসে পড়ে। সেই অংশ গিয়ে পৌঁছায় সেই লাইনে যেটা কুরতুবীও আনেন, ১৯:৯৩ আয়াত: আসমান ও যমীনে এমন একজনও নেই, যে দয়াময়ের কাছে বান্দা হয়ে আসবে না।"
          },
          {
            "en": "2:116 is the near twin. It opens with the same clause and the same subhanahu, then answers with bal, rather, to Him belongs whatever is in the heavens and the earth, all are devoutly obedient to Him. It does not carry huwa al-Ghaniyy and asks for no warrant. 39:4 meets as-Sa'di's second proof head on: had Allah intended a son, He could have chosen from what He creates whatever He willed. And 7:33 forbids both associating with Allah what He has sent down no authority for, and saying about Allah what you do not know, setting this verse's challenge beside its closing question.",
            "bn": "২:১১৬ আয়াত এই আয়াতের প্রায় যমজ। শুরু হয় একই বাক্য দিয়ে, একই সুবহানাহু দিয়ে, তারপর জবাব আসে বাল দিয়ে, মানে বরং: আসমান ও যমীনে যা আছে সবই তাঁর, সবাই তাঁরই অনুগত। যা সেখানে নেই তা হল হুয়াল-গানী, আর সেখানে কোনো প্রমাণও চাওয়া হয় না। ৩৯:৪ আয়াত সা'দীর দ্বিতীয় দলিলের মুখোমুখি দাঁড়ায়: আল্লাহ যদি সন্তান নিতে চাইতেন, তিনি যা সৃষ্টি করেন তার ভেতর থেকে যাকে ইচ্ছা বেছে নিতে পারতেন। আর ৭:৩৩ আয়াত হারামের তালিকায় রাখে দুটোই: আল্লাহর সঙ্গে এমন কিছু শরীক করা যার পক্ষে তিনি কোনো দলিল নামাননি, আর না জেনে আল্লাহর নামে কথা বলা। এই আয়াতের চ্যালেঞ্জ আর তার শেষ প্রশ্ন, এখানে পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sultan Test",
          "bn": "সুলতানের পরীক্ষা"
        },
        "p": [
          {
            "en": "The verse records a claim and answers it. It states that its holders have no warrant, and puts a question to them. It passes sentence on no living person and hands nobody a verdict to carry out. 10:69 gives the only reply the passage commissions, and that reply is a sentence to say, not an action to take. 10:65 had already told the Prophet ﷺ not to be grieved by their speech. The verse asks a reader to state its content and leave the heat out.",
            "bn": "আয়াতটি একটা দাবি লিখে রাখে আর তার জবাব দেয়। বলে দেয়, যারা দাবিটা ধরে আছে তাদের হাতে কোনো প্রমাণ নেই, আর তাদের প্রশ্ন করে। জীবিত কোনো মানুষের উপর এটি রায় দেয় না, কারো হাতে কার্যকর করার মতো কোনো ফয়সালাও তুলে দেয় না। ১০:৬৯ আয়াত এই অংশে একমাত্র যে জবাবের হুকুম দেয়, সেটা মুখে বলার কথা, হাতে করার কাজ নয়। আর ১০:৬৫ আয়াত আগেই নবী ﷺ-কে বলে দিয়েছে, ওদের কথায় যেন তিনি দুঃখ না পান। পাঠকের কাছে আয়াতটি চায় কেবল এটুকু, সে কথাটা বলুক আর উত্তাপটা বাদ দিক।"
          },
          {
            "en": "Its other edge points inward, and it is the sharper one. In indakum min sultanin bihadha can be put to any sentence beginning Allah wants, or Allah has decided, or Allah will never. As-Sa'di calls speech about Allah without knowledge one of the gravest of the forbidden things, and most of us commit a little of it weekly, in consolation, in argument, in explaining somebody else's loss. The practice is small: before a sentence about Allah leaves the mouth, ask its warrant.",
            "bn": "এর অন্য ধারটা ভেতরের দিকে ফেরানো, আর ওটাই বেশি ধারালো। ইন ইনদাকুম মিন সুলতানিন বিহাজা প্রশ্নটা এমন যেকোনো বাক্যের সামনে রাখা যায় যেটা শুরু হয় আল্লাহ চান, কিংবা আল্লাহ ঠিক করে রেখেছেন, কিংবা আল্লাহ কখনোই করবেন না দিয়ে। না জেনে আল্লাহর নামে কথা বলাকে সা'দী বলেন সবচেয়ে বড় হারামগুলোর একটি, আর আমাদের বেশির ভাগই প্রতি সপ্তাহে কিছু না কিছু বলে ফেলি, সান্ত্বনা দিতে গিয়ে, তর্ক করতে গিয়ে, অন্যের ক্ষতির ব্যাখ্যা দিতে গিয়ে। আমলটা ছোট: আল্লাহ নিয়ে কোনো কথা মুখ থেকে বেরোনোর আগে নিজেকে জিজ্ঞেস করুন, এর দলিল কী।"
          },
          {
            "en": "The name al-Ghaniyy has a working edge too. If He needs nothing, then nothing offered to Him is offered because He lacked it; the prayer, the fast and the charity are all for the giver. 35:15 says this to everybody: you are the ones in need of Allah, while Allah is the Free of need, the Praiseworthy. Whoever takes as-Sa'di's first proof seriously stops keeping accounts with his Lord, because a creditor has to be owed something.",
            "bn": "আল-গানী নামটার একটা কাজের দিকও আছে। তাঁর যদি কিছুরই দরকার না থাকে, তাহলে তাঁকে যা দেওয়া হয় তার কিছুই এজন্য দেওয়া হয় না যে তাঁর ঘাটতি ছিল। নামাজ, রোজা, সদকা, সবটাই যে দিচ্ছে তারই লাভের জন্য। ৩৫:১৫ আয়াত কথাটা সবাইকে বলে দেয়: তোমরাই আল্লাহর মুখাপেক্ষী, আর আল্লাহ অমুখাপেক্ষী, প্রশংসিত। সা'দীর প্রথম দলিলটা যে সত্যিই ধরতে পেরেছে, সে আর নিজের রবের সঙ্গে হিসাব খুলে বসে থাকে না। পাওনাদার হতে গেলে কিছু একটা পাওনা থাকতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise for What He Never Took",
          "bn": "যা তিনি নেননি, তার প্রশংসা"
        },
        "p": [
          {
            "en": "The verse's own answer is already a supplication in a single word, and the shortest response a reader can make is to say what the verse says: subhanahu, exalted is He. The Qur'an supplies a longer form and makes it a command to speak, in 17:111: say, praise to Allah, who has not taken a son and has had no partner in His dominion and has no protector out of weakness; and glorify Him with great glorification.",
            "bn": "আয়াতের নিজের জবাবটাই একটি শব্দে দোয়া হয়ে আছে, আর পাঠকের পক্ষে সবচেয়ে ছোট সাড়া হল আয়াতের কথাটাই বলা: সুবহানাহু, তিনি কত পবিত্র। কুরআন লম্বা রূপটাও দিয়ে দেয়, আর সেটাকে বলার হুকুম বানিয়ে দেয়, ১৭:১১১ আয়াতে: বলো, সব প্রশংসা সেই আল্লাহর, যিনি সন্তান নেননি, রাজত্বে যাঁর কোনো শরীক নেই, আর দুর্বলতার কারণে যাঁর কোনো অভিভাবকও নেই; আর তাঁর মহিমা ঘোষণা করো পূর্ণ মহিমায়।"
          },
          {
            "en": "Every clause of it denies one of the needs a child would answer. A supplication composed here in the verse's own vocabulary, offered as that and not as a narrated du'a, could run: O Allah, You are al-Ghaniyy, and whatever is in the heavens and whatever is in the earth is Yours; keep my tongue from saying about You what I do not know, and let me hold no opinion about You that I have no warrant for.",
            "bn": "সন্তান যে দরকারগুলো মেটাত, এর প্রতিটি বাক্যাংশ তার একটি করে নাকচ করে দেয়। এই আয়াতের নিজের শব্দ দিয়ে এখানে একটি দোয়া সাজানো হল, বর্ণিত দোয়া হিসেবে নয়, সাজানো দোয়া হিসেবেই: হে আল্লাহ, আপনি আল-গানী, আসমানে যা আছে আর যমীনে যা আছে সবই আপনার; আপনার সম্পর্কে না জেনে কথা বলা থেকে আমার জিহ্বাকে বাঁচান, আর আপনার সম্পর্কে এমন কোনো ধারণা আমাকে ধরে রাখতে দেবেন না যার পক্ষে আমার কোনো দলিল নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions About What I Assert",
          "bn": "নিজের দাবি নিয়ে প্রশ্ন"
        },
        "p": [
          {
            "en": "Three to sit with. What is the last thing I said about Allah in front of another person, and could I show the warrant for it if somebody asked me now? When I comfort a friend who has lost something, do I tell him what Allah has actually said, or what I suppose He intends? And if this verse's question were put to my religious opinions one at a time, how many would come back holding a sultan, and how many only a habit?",
            "bn": "তিনটি প্রশ্ন নিয়ে বসুন। আল্লাহ সম্পর্কে সবশেষ কোন কথাটা আমি কারো সামনে বলেছি, আর এখন কেউ দলিল চাইলে আমি কি সেটা দেখাতে পারব? কোনো বন্ধু কিছু হারালে তাকে সান্ত্বনা দেওয়ার সময় আমি কি আল্লাহ সত্যিই যা বলেছেন সেটা বলি, নাকি তিনি কী চাইছেন বলে আমার ধারণা সেটা বলি? আর এই আয়াতের প্রশ্নটা যদি আমার দীনি মতামতগুলোর সামনে একটি একটি করে রাখা হয়, কতগুলো সুলতান হাতে নিয়ে ফিরবে, আর কতগুলো ফিরবে শুধু অভ্যাসটুকু নিয়ে?"
          },
          {
            "en": "Two more, from the first half of the verse. If He needs nothing at all, what have I been quietly treating as a debt He owes me, and what would change in the way I pray if I stopped? And when somebody near me says a thing about my Lord that this verse denies, what moves in me first, the wish to correct or the wish to win? The Prophet ﷺ was told in 10:65 not to be grieved by their speech, which is neither indifference nor anger.",
            "bn": "আরও দুটি প্রশ্ন, আয়াতের প্রথম অর্ধেক থেকে। তাঁর যদি কিছুরই দরকার না থাকে, তাহলে কোন জিনিসটাকে আমি চুপচাপ তাঁর কাছে নিজের পাওনা ধরে রেখেছি, আর সেটা ছেড়ে দিলে আমার নামাজে কী বদলাত? আর আমার কাছের কেউ যখন আমার রব সম্পর্কে এমন কিছু বলে যা এই আয়াত নাকচ করে, তখন ভেতরে আগে কোনটা নড়ে ওঠে, ভুলটা শুধরে দেওয়ার ইচ্ছা, নাকি তর্কে জিতে যাওয়ার ইচ্ছা? ১০:৬৫ আয়াতে নবী ﷺ-কে বলা হয়েছিল ওদের কথায় দুঃখ না পেতে, যেটা উদাসীনতাও নয়, রাগও নয়।"
          }
        ]
      }
    ]
  },
  "10:70": {
    "sections": [
      {
        "h": {
          "en": "The Second Half of the Reply",
          "bn": "জবাবের বাকি অর্ধেক"
        },
        "p": [
          {
            "en": "This verse closes a short exchange. 10:68 reports a claim, that Allah has taken a son, and answers it with His self-sufficiency and a demand for proof. 10:69 then gives the Prophet ﷺ a single sentence to say: those who invent falsehood about Allah will not succeed. Our verse does not repeat the refutation. It measures what the inventors actually receive, and what comes after it, in thirteen Arabic words. With 10:71 the surah turns to the news of Nuh (AS). None of the commentaries consulted for 10:70 reports an occasion of revelation, so it is read here by its place in the passage.",
            "bn": "ছোট একটি কথোপকথনের শেষ টানে এ আয়াত। ১০:৬৮ আয়াতে একটি দাবির কথা আছে, আল্লাহ নাকি পুত্র গ্রহণ করেছেন। সেখানেই তাঁর অমুখাপেক্ষিতা আর প্রমাণের দাবি দিয়ে তার জবাব দেওয়া হয়েছে। ১০:৬৯ আয়াতে নবী ﷺ-কে একটিমাত্র বাক্য বলতে বলা হয়: যারা আল্লাহর নামে মিথ্যা রচনা করে, তারা সফল হবে না। আমাদের আয়াতটি খণ্ডনের কথা আর ফিরিয়ে আনে না। তেরোটি আরবি শব্দে এটি মেপে দেখায়, মিথ্যা রচনাকারীরা আসলে কী পায় আর তারপর কী আসে। ১০:৭১ থেকে সূরা চলে যায় নূহ (আঃ)-এর কাহিনিতে। ১০:৭০ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে নাযিলের প্রেক্ষাপট নেই। তাই আয়াতটি এখানে পড়া হচ্ছে আলোচনার ভেতরে এর অবস্থান ধরে।"
          },
          {
            "en": "Who are they? The verse names no one; its pronouns reach back to 10:68. On that verse at-Tabari identifies the speakers as the idolaters of the Prophet's own people, whose claim was that the angels are the daughters of Allah, and al-Baghawi reads it the same way. Al-Muyassar names that claim and a second beside it, that the Messiah is the son of Allah. Al-Qurtubi says only the disbelievers. On 10:70 itself Ibn Kathir speaks of the liars who fabricated the claim of a son, and the others describe them by their disbelief, to which as-Sa'di and al-Muyassar add their lying.",
            "bn": "এরা কারা? আয়াতে কারও নাম নেই, এর সর্বনামগুলো ফিরে যায় ১০:৬৮ আয়াতে। সেই আয়াতের ব্যাখ্যায় তাবারী বলেন, কথাটি নবী ﷺ-এর নিজের কওমের মুশরিকদের। তাদের দাবি ছিল, ফেরেশতারা আল্লাহর কন্যা। বাগাভীও একইভাবে পড়েন। মুয়াসসার এই দাবির পাশে আরেকটি দাবির নাম নেয়: মাসীহ আল্লাহর পুত্র। কুরতুবী শুধু বলেন, এরা কাফিররা। ১০:৭০ আয়াতে এসে ইবন কাসীর বলেন সেই মিথ্যাবাদীদের কথা, যারা পুত্রের দাবি বানিয়েছিল। বাকিরা তাদের চেনান তাদের কুফর দিয়ে, আর সা'দী ও মুয়াসসার তার সঙ্গে যোগ করেন তাদের মিথ্যাচার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Noun Without Its Partner",
          "bn": "যে শব্দের সঙ্গী উহ্য"
        },
        "p": [
          {
            "en": "The verse opens on one noun, mata'un, enjoyment or goods for use, in the nominative, with nothing visible beside it to complete the sentence. The English translation fills the gap with a bracket, [For them is brief] enjoyment, and the Bengali translation with the same words, for them. The commentators fill it too, and not all in the same way. At-Tabari says the word is raised by something implied before it, either dhalika, that, or hadha, this: that is an enjoyment in the world. A footnote in his printed text points to al-Farra', who gives the pair as huwa, it, or dhaka.",
            "bn": "আয়াত শুরু হয় একটিমাত্র বিশেষ্য দিয়ে, মাতাউন, অর্থাৎ ভোগ বা ভোগের সামগ্রী। শব্দটি পেশযুক্ত, অথচ বাক্য পূর্ণ করার মতো আর কোনো শব্দ পাশে চোখে পড়ে না। ইংরেজি অনুবাদ বন্ধনী দিয়ে ফাঁকটা ভরেছে: [তাদের জন্য আছে ক্ষণিকের] ভোগ। বাংলা অনুবাদও লিখেছে \"তাদের জন্য\"। তাফসীরকারেরাও ফাঁকটা ভরেন, তবে সবাই একভাবে নয়। তাবারী বলেন, শব্দটি পেশ পেয়েছে আগে উহ্য থাকা একটি শব্দের কারণে। সেটা হয় যালিকা, অর্থাৎ ওটা, নয়তো হাযা, অর্থাৎ এটা। মানে দাঁড়ায়: ওটা দুনিয়ার একটু ভোগ। তাঁর মুদ্রিত গ্রন্থের এক টীকা ফাররার দিকে ইঙ্গিত করে, যিনি জোড়াটি দেন হুয়া, অর্থাৎ তা, অথবা যাকা।"
          },
          {
            "en": "Al-Qurtubi reports two framings. Al-Kisa'i reads dhalika mata'un or huwa mata'un, that is, or it is, an enjoyment in this world, the same implied word at-Tabari supplies. Al-Akhfash supplies something else: lahum mata'un, for them is an enjoyment in this world, which is the shape the English bracket matches. Al-Qurtubi then adds from Abu Ishaq that outside the Qur'an the accusative would also be allowed, with the sense they enjoy an enjoyment. Al-Baghawi keeps to one reading, that mata' is raised by an implied word, huwa mata'un, it is an enjoyment.",
            "bn": "কুরতুবী দুটি কাঠামো উল্লেখ করেন। কিসাঈর মতে এর রূপ যালিকা মাতাউন বা হুয়া মাতাউন: ওটা, কিংবা তা, দুনিয়ার একটু ভোগ। তাবারীও এই উহ্য শব্দটিই বসান। আখফাশ বসান অন্য কিছু: লাহুম মাতাউন, তাদের জন্য আছে দুনিয়ার একটু ভোগ। ইংরেজি অনুবাদের বন্ধনী এই গড়নের সঙ্গেই মেলে। এরপর কুরতুবী আবু ইসহাক থেকে আনেন, কুরআনের বাইরে হলে শব্দটিকে যবর দিয়ে পড়াও চলত। তখন অর্থ হতো, তারা একটু ভোগ ভোগ করে নেয়। বাগাভী একটিমাত্র পাঠে থাকেন: মাতা পেশ পেয়েছে একটি উহ্য শব্দের কারণে, হুয়া মাতাউন, অর্থাৎ তা একটু ভোগ।"
          },
          {
            "en": "At-Tabari's own paraphrase opens with a link back to 10:69: wa lakin lahum mata'un, but they have an enjoyment in this world. Whichever word the grammarians supply, the sentence does the same thing: it names the gain, and in the same breath it sets the gain in its place. The Qur'an uses the same opening elsewhere. 3:196 tells the Prophet ﷺ not to be deceived by the disbelievers' movement through the land, and 3:197 begins with this raised noun: mata'un qalilun, a small enjoyment, then their refuge is Hell.",
            "bn": "তাবারীর নিজের ব্যাখ্যা শুরু হয় ১০:৬৯ আয়াতের সঙ্গে একটা যোগসূত্র দিয়ে: ওয়া লাকিন লাহুম মাতাউন, তবে দুনিয়ায় তাদের জন্য একটু ভোগ আছে। ব্যাকরণবিদেরা যে শব্দই উহ্য ধরুন, বাক্যটা একই কাজ করে। লাভের নাম নেয়, আর একই নিঃশ্বাসে লাভটাকে তার আসল জায়গায় বসিয়ে দেয়। কুরআনের অন্য জায়গাতেও একই শুরু আছে। ৩:১৯৬ আয়াতে নবী ﷺ-কে বলা হয়, দেশে দেশে কাফিরদের দাপটে চলাফেরা যেন আপনাকে ধোঁকায় না ফেলে। আর ৩:১৯৭ শুরু হয় এই পেশযুক্ত বিশেষ্য দিয়েই: মাতাউন কালীলুন, সামান্য ভোগ, তারপর তাদের ঠিকানা জাহান্নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "How Long the Goods Last",
          "bn": "ভোগের মেয়াদ কতদিন"
        },
        "p": [
          {
            "en": "The Arabic says only mata'un fi d-dunya, an enjoyment in this world. The word brief in the English bracket is not in the verse; it is the commentators' reading carried into the translation, and they agree on it. Ibn Kathir glosses the phrase as mudda qariba, a near span, and the English abridgement of his tafsir renders it only a short period. Al-Muyassar says mata'an qasiran, a short enjoyment. As-Sa'di and al-Baghawi both use qalil, little. The verse gives no figure. The commentators measure it small.",
            "bn": "আরবিতে আছে শুধু মাতাউন ফিদ দুনইয়া, দুনিয়ায় একটু ভোগ। ইংরেজি বন্ধনীর \"ক্ষণিকের\" শব্দটি আয়াতে নেই। তাফসীরকারদের ব্যাখ্যাই অনুবাদে ঢুকে পড়েছে, আর এ ব্যাপারে তাঁরা একমত। ইবন কাসীর এর ব্যাখ্যা দেন মুদ্দাতুন কারীবা, অল্প কিছু সময়। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ লিখেছে, কেবল অল্প কিছুদিন। মুয়াসসার বলে মাতাআন কাসীরা, স্বল্পস্থায়ী ভোগ। সা'দী আর বাগাভী দুজনেই বলেন কালীল, সামান্য। আয়াত নিজে কোনো মাপ দেয় না। তাফসীরকারেরা একে ছোট বলেই মাপেন।"
          },
          {
            "en": "At-Tabari and al-Baghawi pair mata' with a second word, balagh, something that gets a traveller to where he is going. For at-Tabari it is a provision by which they reach the term in which their perishing was written. For al-Baghawi it is a means they benefit from until their terms run out. On this reading the enjoyment is not only short; it is a provision with a destination, and in at-Tabari's words the term at the end of it was written.",
            "bn": "তাবারী আর বাগাভী মাতা শব্দের সঙ্গে আরেকটি শব্দ জুড়ে দেন: বালাগ, যা দিয়ে মুসাফির তার গন্তব্যে পৌঁছায়। তাবারীর কাছে এটা সেই পাথেয়, যা দিয়ে তারা পৌঁছে যায় সেই মেয়াদে, যখন তাদের বিনাশ লেখা আছে। বাগাভীর কাছে এটা এমন উপকরণ, যা থেকে তারা ফায়দা নেয় মেয়াদ ফুরানো পর্যন্ত। এই পাঠে ভোগটা শুধু ক্ষণিকের নয়, এটা এমন পাথেয়, যার একটা গন্তব্য আছে। তাবারীর ভাষায়, এর শেষে যে মেয়াদ, তা লিখে রাখা।"
          },
          {
            "en": "As-Sa'di and al-Muyassar add where the enjoyment happens. As-Sa'di: they only take their enjoyment, in their disbelief and their lying, in this world, a little. Al-Muyassar: they only enjoy themselves in this world with their disbelief and their lying, a short enjoyment. Both begin with innama, only, so that the enjoyment is all there is for them, and both tie it to the state it is enjoyed in. The comfort is not set beside the lie as a separate thing. It is had inside the lie, and it lasts no longer than the life in which the lie is told.",
            "bn": "সা'দী আর মুয়াসসার যোগ করেন, ভোগটা ঘটে কোথায়। সা'দী বলেন: তারা কেবল দুনিয়ায় নিজেদের কুফর আর মিথ্যার ভেতরে থেকে সামান্য ভোগ করে নেয়। মুয়াসসার বলে: তারা কেবল দুনিয়ায় তাদের কুফর আর মিথ্যা নিয়েই ভোগ করে, স্বল্পস্থায়ী ভোগ। দুজনেই শুরু করেন ইন্নামা দিয়ে, অর্থাৎ কেবল। তাদের জন্য ভোগটুকুই সব। আর দুজনেই ভোগকে বেঁধে দেন সেই অবস্থার সঙ্গে, যার ভেতরে তা ভোগ করা হয়। আরামটা মিথ্যার পাশে আলাদা কিছু হয়ে বসে নেই। মিথ্যার ভেতরেই তার ভোগ। আর যে জীবনে মিথ্যাটা বলা হয়, আরামের আয়ুও তার চেয়ে বেশি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Then, and Then Again",
          "bn": "তারপর, আবার তারপর"
        },
        "p": [
          {
            "en": "After the enjoyment the verse moves in two steps, each opened by thumma, then. The first is thumma ilayna marji'uhum, then to Us is their return. At-Tabari explains it as: when the term written for them has run out, to Us is their destination and their turning back, masiruhum wa munqalabuhum. Al-Muyassar says the same, tying the return to the end of the term. Ibn Kathir places it on the Day of Resurrection. Al-Qurtubi gives the plain sense of the word: marji' here means ruju', their returning. The voice has changed as well. 10:69 told the Prophet ﷺ what to say; here the verb is Allah's own We.",
            "bn": "ভোগের পর আয়াত দুই ধাপে এগোয়, প্রতিটির শুরুতে ছুম্মা, তারপর। প্রথম ধাপ: ছুম্মা ইলাইনা মারজিউহুম, তারপর আমার কাছেই তাদের ফেরা। তাবারী ব্যাখ্যা করেন: তাদের জন্য লেখা মেয়াদ যখন ফুরিয়ে যায়, তখন আমার কাছেই তাদের গন্তব্য আর প্রত্যাবর্তন, মাসীরুহুম ওয়া মুনকালাবুহুম। মুয়াসসারও একই কথা বলে, ফেরাকে বাঁধে মেয়াদ শেষ হওয়ার সঙ্গে। ইবন কাসীর এর সময় বলেন কিয়ামতের দিন। কুরতুবী শব্দটির সোজা অর্থ দেন: মারজি মানে এখানে রুজূ, ফিরে আসা। বলার ভঙ্গিও বদলে গেছে। ১০:৬৯ আয়াতে নবী ﷺ-কে বলা হয়েছিল কী বলতে হবে। এখানে ক্রিয়ার কর্তা আল্লাহ নিজে, \"আমি\" বলে।"
          },
          {
            "en": "The second step is thumma nudhiquhumu l-'adhaba sh-shadid, then We will make them taste the severe punishment. The commentators gloss shadid in different words. Al-Qurtubi gives al-ghaliz, heavy or harsh. Ibn Kathir gives al-muji' al-mu'lim, aching and painful. At-Tabari names what it is, their being made to enter and burn in Jahannam, and al-Muyassar likewise calls it the punishment of Jahannam. Ibn Kathir sets beside this verse 31:24, which runs on the same line: We give them enjoyment a little, then We will force them to a ghaliz punishment, the very word al-Qurtubi uses for shadid here.",
            "bn": "দ্বিতীয় ধাপ: ছুম্মা নুযীকুহুমুল আযাবাশ শাদীদ, তারপর আমি তাদের কঠিন শাস্তির স্বাদ নেওয়াব। শাদীদ শব্দের ব্যাখ্যা তাফসীরকারেরা দেন ভিন্ন ভিন্ন শব্দে। কুরতুবী বলেন আল-গালীয, অর্থাৎ ভারী, রূঢ়। ইবন কাসীর বলেন আল-মূজি আল-মুলিম, যন্ত্রণাদায়ক, কষ্টদায়ক। তাবারী বলে দেন শাস্তিটা কী: তাদের জাহান্নামে ঢুকিয়ে দগ্ধ করা। মুয়াসসারও একে বলে জাহান্নামের শাস্তি। ইবন কাসীর এ আয়াতের পাশে রাখেন ৩১:২৪, যার গড়ন একই: আমি তাদের সামান্য ভোগ করতে দিই, তারপর তাদের বাধ্য করব এক গালীয শাস্তির দিকে। কুরতুবী এখানে শাদীদের ব্যাখ্যায় ঠিক এই শব্দটিই ব্যবহার করেছেন।"
          },
          {
            "en": "Set the two words side by side and the verse's own contrast shows. Mata' is something used and enjoyed; nudhiquhum, We make them taste, is also a word of the mouth and the senses. The enjoyment came first and was brief. What is tasted after the return carries the adjective shadid, and where the commentators were quick to call the enjoyment little, they call this painful, harsh and heavy. The verse does not say that the comforts were false. It says they were comforts, and that they were followed, after a return no one avoids, by something else to taste.",
            "bn": "শব্দ দুটি পাশাপাশি রাখলে আয়াতের নিজস্ব বৈপরীত্য চোখে পড়ে। মাতা এমন জিনিস, যা ব্যবহার করা হয়, ভোগ করা হয়। নুযীকুহুম, আমি তাদের স্বাদ নেওয়াব, এটাও মুখ আর ইন্দ্রিয়ের শব্দ। ভোগ এসেছিল আগে, আর তা ছিল ক্ষণিকের। ফেরার পর যার স্বাদ নিতে হবে, তার বিশেষণ শাদীদ। ভোগকে তাফসীরকারেরা এক কথায় সামান্য বলে দিয়েছিলেন, আর একে বলেন যন্ত্রণাদায়ক, রূঢ়, ভারী। আয়াত বলে না যে আরামগুলো ভুয়া ছিল। বলে, সেগুলো আরামই ছিল। তবে তার পরে এসেছে এমন এক ফেরা, যা কেউ এড়াতে পারে না, আর তারপর অন্য কিছুর স্বাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cause Named Last",
          "bn": "কারণের কথা সবার শেষে"
        },
        "p": [
          {
            "en": "The verse keeps its cause for the end: bima kanu yakfurun, because they used to disbelieve. The English renders kanu yakfurun as used to, a practice carried on rather than a single moment. At-Tabari spells out what the practice was: they disbelieved in Allah in the world, denying His messengers and rejecting His signs. Al-Muyassar gives the same three. Ibn Kathir joins the end of the passage to its beginning: because of their disbelief, and their fabrication and lying against Allah in the falsehood and slander they claimed. Al-Qurtubi keeps it to two words, bi-kufrihim, by their disbelief.",
            "bn": "আয়াত কারণটা রেখে দেয় একেবারে শেষে: বিমা কানূ ইয়াকফুরূন, কারণ তারা কুফরি করত। ইংরেজি অনুবাদ কানূ ইয়াকফুরূন-কে লিখেছে \"used to\", অর্থাৎ একবারের ঘটনা নয়, চালিয়ে যাওয়া অভ্যাস। অভ্যাসটা কী ছিল, তাবারী খুলে বলেন: দুনিয়ায় তারা আল্লাহকে অস্বীকার করত, তাঁর রাসূলদের মিথ্যাবাদী বলত, তাঁর আয়াতগুলো প্রত্যাখ্যান করত। মুয়াসসারও এই তিনটিই বলে। ইবন কাসীর আলোচনার শেষকে জুড়ে দেন শুরুর সঙ্গে: তাদের কুফরের কারণে, আর তারা যে মিথ্যা আর অপবাদের দাবি করেছিল, তাতে আল্লাহর বিরুদ্ধে বানোয়াট কথা আর মিথ্যাচারের কারণে। কুরতুবী থামেন দুই শব্দে: বিকুফরিহিম, তাদের কুফরের কারণে।"
          },
          {
            "en": "As-Sa'di ends his comment on these verses with a Qur'anic clause of his own choosing: wa ma zalamahumu llahu wa lakin anfusahum yazlimun, Allah did not wrong them, but they wrong themselves, the wording found in 3:117. The surah has already said it in its own words at 10:44: Allah does not wrong people at all, but it is people who wrong themselves. Ibn Kathir's gloss bi-sabab, by reason of, reads the bi of bima as a cause. What they taste is tied to what they did, and the verse names their own doing as the reason.",
            "bn": "সা'দী এ আয়াতগুলোর ব্যাখ্যা শেষ করেন নিজের বেছে নেওয়া কুরআনের একটি বাক্য দিয়ে: ওয়া মা যালামাহুমুল্লাহু ওয়া লাকিন আনফুসাহুম ইয়াযলিমূন, আল্লাহ তাদের উপর যুলম করেননি, বরং তারা নিজেরাই নিজেদের উপর যুলম করে। ৩:১১৭ আয়াতে ঠিক এই শব্দগুলোই আছে। এই সূরাও ১০:৪৪ আয়াতে নিজের ভাষায় কথাটা বলে এসেছে: আল্লাহ মানুষের উপর একটুও যুলম করেন না, বরং মানুষই নিজেদের উপর যুলম করে। ইবন কাসীর ব্যাখ্যায় লেখেন বিসাবাবি, অর্থাৎ কারণে। এতে বিমা শব্দের বি কারণ বোঝায়। তারা যার স্বাদ নেবে, তা তাদের কাজের সঙ্গে বাঁধা, আর আয়াত কারণ হিসেবে দেখায় তাদের নিজেদের কাজকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Is Not Prospering",
          "bn": "আরাম মানেই কল্যাণ নয়"
        },
        "p": [
          {
            "en": "An objection waits here. 10:69 says they will not succeed, and they plainly seem to. The commentators answer by defining the word. As-Sa'di explains la yuflihun as: they do not obtain what they seek, and their aim is not realised; they only enjoy a little. Al-Muyassar, on 10:69, says they attain their aim neither in this world nor in the Hereafter. Ibn Kathir, in the English abridgement, says Allah leads them step by step to their ruin, gives them respite, puts up with them for a while and allows them a little enjoyment. Respite is not approval.",
            "bn": "এখানে একটা আপত্তি ওঠে। ১০:৬৯ বলে তারা সফল হবে না, অথচ দেখে মনে হয় তারা দিব্যি সফল। তাফসীরকারেরা জবাব দেন শব্দটার মানে ঠিক করে দিয়ে। সা'দী লা ইউফলিহূন-এর ব্যাখ্যা দেন এভাবে: তারা যা চায় তা পায় না, তাদের উদ্দেশ্য পূরণ হয় না, তারা শুধু সামান্য ভোগ করে। মুয়াসসার ১০:৬৯ আয়াতে বলে, দুনিয়াতেও তারা লক্ষ্যে পৌঁছায় না, আখিরাতেও না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহ তাদের ধাপে ধাপে ধ্বংসের দিকে নিয়ে যান, অবকাশ দেন, কিছুকাল সহ্য করেন, সামান্য ভোগ করতে দেন। অবকাশ মানে সম্মতি নয়।"
          },
          {
            "en": "No commentary consulted attaches a narration to this verse. One sound report shares Ibn Kathir's word respite and is brought as a general principle, not as tied to this ayah. Sahih al-Bukhari 4686, narrated Abu Musa: Allah's Messenger ﷺ said, \"Allah gives respite to the oppressor, but when He takes him over, He never releases him.\" Then he recited: \"Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: painful indeed, and severe is His seizure\" (11:102). Al-Bukhari gives no grading beyond placing it in his Sahih. Its last word, shadid, is our verse's word.",
            "bn": "যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো বর্ণনা জুড়ে দেয়নি। একটি সহীহ বর্ণনায় ইবন কাসীরের \"অবকাশ\" কথাটি আছে, তাই সেটি এখানে আনা হলো সাধারণ নীতি হিসেবে, এ আয়াতের সঙ্গে বাঁধা বর্ণনা হিসেবে নয়। সহীহ বুখারী ৪৬৮৬, আবু মূসা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহ যালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন, তখন আর ছাড়েন না।\" তারপর তিনি তিলাওয়াত করলেন: \"তোমার রবের পাকড়াও এমনই, যখন তিনি জনপদগুলোকে পাকড়াও করেন তাদের যুলমে লিপ্ত অবস্থায়। নিশ্চয় তাঁর পাকড়াও যন্ত্রণাদায়ক, কঠিন\" (১১:১০২)। ইমাম বুখারী তাঁর সহীহ গ্রন্থে রাখা ছাড়া আলাদা কোনো মান উল্লেখ করেননি। বর্ণনার শেষ শব্দ শাদীদ, আমাদের আয়াতেরও সেই শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Kept for Allah",
          "bn": "রায় আল্লাহর হাতে"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: the people the commentators identify, their brief enjoyment and their end as Allah announces it. It licenses nothing against any living person or community, Christians today included, though al-Muyassar names the claim about the Messiah among those meant in 10:68. Notice who acts in the sentence. To Us is their return; We will make them taste. No human hand appears in it, and nobody is given a verdict to carry out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত ততটুকুই বলে, যতটুকু বলে: তাফসীরকারেরা যাদের চিহ্নিত করেছেন তাদের কথা, তাদের ক্ষণিকের ভোগ, আর আল্লাহ তাদের যে পরিণতির ঘোষণা দিয়েছেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, আজকের খ্রিস্টানদের বিরুদ্ধেও নয়, যদিও মুয়াসসার ১০:৬৮ আয়াতের উদ্দিষ্ট দাবিগুলোর মধ্যে মাসীহ সম্পর্কিত দাবির নাম নিয়েছে। খেয়াল করুন, বাক্যে কাজটা কে করছেন। আমার কাছেই তাদের ফেরা, আমিই তাদের স্বাদ নেওয়াব। এতে কোনো মানুষের হাত নেই, কাউকে কোনো রায় কার্যকর করার ভারও দেওয়া হয়নি।"
          },
          {
            "en": "The Prophet ﷺ was given a sentence to say in 10:69, and in 10:65 he was told not to let their speech grieve him. The passage asks nothing more of a reader who meets the same claim today. Watching another person's comfort and waiting for it to end is not what the verse teaches; it moves the question of the return away from oneself. The measure the verse applies to their enjoyment fits every enjoyment of this world, and the only one a reader can do anything about is his own.",
            "bn": "১০:৬৯ আয়াতে নবী ﷺ-কে একটি বাক্য বলতে দেওয়া হয়েছিল, আর ১০:৬৫ আয়াতে বলা হয়েছিল, ওদের কথা যেন তাঁকে দুঃখ না দেয়। আজ যে পাঠক একই দাবির মুখোমুখি হন, তাঁর কাছে এ আলোচনা এর বেশি কিছু চায় না। অন্যের আরাম দেখে তা কবে শেষ হবে সেই অপেক্ষায় বসে থাকা আয়াতের শিক্ষা নয়। তাতে ফেরার প্রশ্নটা নিজের কাছ থেকে সরে যায়। তাদের ভোগকে আয়াত যে মাপে মাপে, দুনিয়ার সব ভোগের বেলায় সেই মাপ খাটে। আর পাঠক কিছু করতে পারেন কেবল নিজের ভোগটুকু নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "My Own Short Season",
          "bn": "আমার নিজের ছোট্ট মৌসুম"
        },
        "p": [
          {
            "en": "3:185 calls the whole life of this world mata'u l-ghurur, the enjoyment of delusion, and gives success another address: whoever is drawn away from the Fire and admitted to the Garden has succeeded. Every reader lives inside mata'. At-Tabari's balagh fits us all: provision that carries a person to his written term. The question is what that provision is spent on, and what it is enjoyed inside.",
            "bn": "৩:১৮৫ আয়াত দুনিয়ার গোটা জীবনকে বলে মাতাউল গুরূর, ছলনার ভোগ। আর সাফল্যের ঠিকানা দেয় অন্য জায়গায়: যাকে আগুন থেকে দূরে সরিয়ে জান্নাতে ঢোকানো হলো, সে-ই সফল। প্রত্যেক পাঠকই মাতার ভেতরে বাস করেন। তাবারীর বালাগ কথাটা আমাদের সবার বেলায় খাটে: এমন পাথেয়, যা মানুষকে তার লেখা মেয়াদ পর্যন্ত পৌঁছে দেয়। প্রশ্ন হলো, সে পাথেয় কোথায় খরচ হচ্ছে, আর কোন অবস্থার ভেতরে তা ভোগ করা হচ্ছে।"
          },
          {
            "en": "Three questions to sit with. Which comfort have I begun to read as proof that I am right? What do I enjoy that I could keep only by a lie? And if my term ended tonight, what would I be carrying back? A supplication in the verse's vocabulary, composed here and not narrated: O Allah, make what You give me in this world a provision toward You, and make my return to You a good one.",
            "bn": "তিনটি প্রশ্ন নিয়ে ভাবুন। কোন আরামটাকে আমি নিজের সঠিক থাকার প্রমাণ ভাবতে শুরু করেছি? কী এমন উপভোগ করছি, যা ধরে রাখতে মিথ্যা বলতে হয়? আর আজ রাতেই মেয়াদ ফুরালে কী নিয়ে ফিরব? আয়াতের শব্দ দিয়ে এখানে বানানো একটি দোয়া, কোনো বর্ণিত দোয়া নয়: হে আল্লাহ, দুনিয়ায় আমাকে যা দিয়েছেন, তা আপনার দিকে যাওয়ার পাথেয় করে দিন, আর আপনার কাছে আমার ফেরাকে সুন্দর করুন।"
          }
        ]
      }
    ]
  },
  "10:73": {
    "sections": [
      {
        "h": {
          "en": "The Reply to Nuh's Challenge",
          "bn": "নূহের আহ্বানের জবাব"
        },
        "p": [
          {
            "en": "Surat Yunus tells the story of Nuh (AS) in three verses, and this is the third. 10:71 opens with the command to recite his news: he told his people that if his standing among them and his reminding them of Allah's signs had become too heavy for them, he had put his trust in Allah, so let them gather their plan and their partners and carry it out without delay. 10:72 adds that he had asked them for no wage. 10:73 gives their answer in one word, fa-kadhdhabuhu: and they denied him.",
            "bn": "সূরা ইউনুস নূহ (আঃ)-এর কাহিনি বলেছে তিনটি আয়াতে, আর এটি তার শেষটি। ১০:৭১ আয়াত শুরু হয় তাঁর খবর পড়ে শোনানোর আদেশ দিয়ে। তিনি নিজের কওমকে বলেছিলেন: তোমাদের মাঝে আমার থাকা আর আল্লাহর আয়াত দিয়ে আমার উপদেশ যদি তোমাদের কাছে অসহ্য হয়ে থাকে, তবে আমি আল্লাহর উপর ভরসা করেছি। তোমরা তোমাদের শরীকদের নিয়ে পরিকল্পনা পাকা করো, তারপর দেরি না করে আমার উপর তা চালাও। ১০:৭২ আয়াত যোগ করে, তিনি তাদের কাছে কোনো পারিশ্রমিক চাননি। ১০:৭৩ আয়াতে তাদের জবাব আসে একটিমাত্র শব্দে, ফাকাযযাবূহু: তারা তাঁকে মিথ্যাবাদী বলল।"
          },
          {
            "en": "Ibn Kathir, who comments on the three verses as one group, reads the command to recite as addressed to the Prophet ﷺ about the Quraysh who denied and rejected him: tell them how Allah destroyed Nuh's people and drowned every last one of them, and let it be a lesson for your people lest they be destroyed as they were. The story is told, then, to listeners already standing where Nuh's people stood. After its opening verb the verse moves quickly: a rescue, a succession, a drowning, and an instruction to look.",
            "bn": "ইবন কাসীর তিনটি আয়াতকে একটি গুচ্ছ হিসেবে ব্যাখ্যা করেন। তাঁর মতে পড়ে শোনানোর আদেশটি নবী ﷺ-কে দেওয়া, আর শ্রোতা কুরাইশ, যারা তাঁকে মিথ্যাবাদী বলেছিল আর প্রত্যাখ্যান করেছিল। তাদের বলো, আল্লাহ কীভাবে নূহের কওমকে ধ্বংস করলেন, তাদের প্রত্যেককে ডুবিয়ে দিলেন। এটা তোমার কওমের জন্য শিক্ষা হোক, যেন তারাও ওভাবে ধ্বংস না হয়। অর্থাৎ কাহিনিটা শোনানো হচ্ছে এমন শ্রোতাদের, যারা তখন ঠিক নূহের কওমের জায়গায় দাঁড়িয়ে। প্রথম ক্রিয়ার পর আয়াতটি দ্রুত এগোয়: উদ্ধার, উত্তরাধিকার, ডুবিয়ে দেওয়া, তারপর তাকিয়ে দেখার নির্দেশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying Him, Denying the Signs",
          "bn": "রাসূলকে অস্বীকার, আয়াতকে অস্বীকার"
        },
        "p": [
          {
            "en": "The verb kadhdhaba appears twice in the verse. First the people deny him, fa-kadhdhabuhu; then the drowned are described as alladhina kadhdhabu bi-ayatina, those who denied Our signs. At-Tabari explains the first: Nuh's people denied him in what he told them from Allah of the message and the revelation, and the Muyassar reads it the same way. On the second, at-Tabari says the ayat here are Our proofs and evidences of Our oneness and of the messengership of Our messenger Nuh. The two denials are one act seen from two sides.",
            "bn": "আয়াতে কাযযাবা ক্রিয়াটি দুবার এসেছে। প্রথমে কওম তাঁকে মিথ্যাবাদী বলে, ফাকাযযাবূহু। পরে যারা ডুবল তাদের পরিচয় দেওয়া হয় আল্লাযীনা কাযযাবূ বিআয়াতিনা বলে: যারা আমার আয়াতকে মিথ্যা বলেছিল। প্রথমটির ব্যাখ্যায় তাবারী বলেন, আল্লাহর পক্ষ থেকে রিসালাত আর ওহির যে খবর নূহ তাদের দিয়েছিলেন, সে ব্যাপারেই তারা তাঁকে মিথ্যাবাদী বলেছিল। মুয়াসসারও একই কথা বলে। দ্বিতীয়টির বেলায় তাবারী বলেন, এখানে আয়াত মানে আমার তাওহীদ আর আমার রাসূল নূহের রিসালাতের পক্ষে আমার দলিল-প্রমাণ। তাহলে দুটো অস্বীকার আসলে একই কাজ, দুই দিক থেকে দেখা।"
          },
          {
            "en": "As-Sa'di places the denial at the end of a long effort. They denied him, he writes, after he had called them night and day, secretly and openly, and his calling only added to their flight. Each phrase is the Qur'an's own wording from Surat Nuh: night and day in 71:5, increasing them only in flight in 71:6, openly and in private in 71:8 and 71:9. Of the drowning he says it came after that clear exposition and the establishing of the proof. The Muyassar names the drowned as those who rejected Our proofs.",
            "bn": "সা'দী দেখান, এই অস্বীকার এসেছিল দীর্ঘ চেষ্টার শেষে। তিনি লেখেন, নূহ তাদের ডেকেছিলেন রাতে ও দিনে, গোপনে ও প্রকাশ্যে, আর তাঁর ডাক তাদের পালানোই কেবল বাড়িয়েছিল। তারপরেই তারা তাঁকে মিথ্যাবাদী বলে। প্রতিটি কথা সূরা নূহের নিজস্ব শব্দ: রাতে ও দিনে ৭১:৫ আয়াতে, পালানো ছাড়া আর কিছু না বাড়ার কথা ৭১:৬ আয়াতে, প্রকাশ্যে ও গোপনে ডাকার কথা ৭১:৮ ও ৭১:৯ আয়াতে। ডুবিয়ে দেওয়ার বেলায় সা'দী বলেন, তা এসেছিল স্পষ্ট বর্ণনা আর প্রমাণ কায়েম হওয়ার পরে। মুয়াসসার ডুবে যাওয়াদের বলে, যারা আমার দলিল অস্বীকার করেছিল।"
          },
          {
            "en": "Nothing in the verse suggests a people caught unawares. Nuh's challenge in 10:71 assumes they knew exactly who he was and what he was saying; it was his presence and his reminding that had grown heavy for them. Denial here is a decision taken by people who heard, and that is why the verse closes by naming them al-mundharin, the warned, a word taken up below.",
            "bn": "আয়াতের কোথাও এমন ইঙ্গিত নেই যে লোকগুলো অজান্তে ধরা পড়েছিল। ১০:৭১ আয়াতে নূহের চ্যালেঞ্জ থেকেই বোঝা যায়, তিনি কে আর কী বলছেন, তা তারা ভালো করেই জানত। তাদের কাছে ভারী লাগছিল তাঁর উপস্থিতি আর তাঁর উপদেশ। এখানে অস্বীকার মানে শুনে নেওয়ার পরের সিদ্ধান্ত। এ কারণেই আয়াতের শেষে তাদের নাম দেওয়া হয়েছে আল-মুনযারীন, যাদের সতর্ক করা হয়েছিল। শব্দটি নিয়ে সামনে কথা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Carried in the Fulk",
          "bn": "নৌকায় যাঁরা উঠেছিলেন"
        },
        "p": [
          {
            "en": "Fa-najjaynahu wa man ma'ahu fi l-fulk: so We saved him and whoever was with him in the ship. The commentators fill the phrase man ma'ahu, whoever was with him, in slightly different ways. At-Tabari reads it as those whom he carried with him. Al-Qurtubi says, of the believers. Ibn Kathir says, those who were on his religion. The three readings fit together: the people in the ship were those who shared his faith, and the verse tells us nothing else about them. Al-fulk, in every gloss that explains it, is the ship, as-safina.",
            "bn": "ফানাজ্জাইনাহু ওয়া মান মাআহু ফিল ফুলক: অতঃপর আমি তাঁকে আর নৌকায় তাঁর সঙ্গে যারা ছিল তাদের বাঁচালাম। মান মাআহু, যারা তাঁর সঙ্গে ছিল, এই কথাটির ব্যাখ্যায় তাফসীরকারদের ভাষা একটু আলাদা। তাবারী বলেন, যাদের তিনি নিজের সঙ্গে তুলে নিয়েছিলেন। কুরতুবী বলেন, মুমিনদের মধ্য থেকে। ইবন কাসীর বলেন, যারা তাঁর দীনের উপর ছিল। তিনটি ব্যাখ্যা একে অপরের সঙ্গে মেলে। নৌকায় ছিল তারাই, যারা তাঁর ঈমানে শরিক ছিল। এর বাইরে আয়াত তাদের সম্পর্কে আর কিছু বলে না। আর যাঁরাই আল-ফুলকের ব্যাখ্যা দিয়েছেন, সবার কাছে এর মানে নৌকা, আস-সাফীনা।"
          },
          {
            "en": "Al-Qurtubi stops there and says the ship will be discussed later in his commentary. As-Sa'di instead tells the rescue in the Qur'an's words from other surahs. It is the ship We commanded him to build under Our eyes, the phrase of 11:37 and 23:27. When the oven gushed, he was told to carry in it two of every kind, with his family and those who believed, the command of 11:40. Then Allah ordered the sky to pour down torrential water and split the earth with springs, and the waters met for a matter already decreed, as 54:11 and 54:12 say.",
            "bn": "কুরতুবী এখানে থেমে যান, বলেন নৌকার আলোচনা তাঁর তাফসীরে সামনে আসবে। সা'দী বরং উদ্ধারের কাহিনিটা বলেন অন্য সূরার কুরআনি শব্দে। এটা সেই নৌকা, যা আমার চোখের সামনে বানাতে আমি তাঁকে আদেশ দিয়েছিলাম। কথাটি ১১:৩৭ ও ২৩:২৭ আয়াতের। যখন চুলা উথলে উঠল, তাঁকে বলা হলো প্রত্যেক প্রকারের এক জোড়া, তাঁর পরিবার আর যারা ঈমান এনেছে তাদের তুলে নিতে। এই আদেশ ১১:৪০ আয়াতের। তারপর আল্লাহ আকাশকে মুষলধারে পানি ঢালার আদেশ দিলেন, জমিন ফাটিয়ে ঝরনা বইয়ে দিলেন। আর নির্ধারিত এক বিষয়ের জন্য দুই পানি মিলে গেল, যেমন ৫৪:১১ ও ৫৪:১২ আয়াতে আছে।"
          },
          {
            "en": "He closes with 54:13 and 54:14: wa hamalnahu 'ala dhati alwahin wa dusur, and We carried him on a vessel of planks and nails, running under Our eyes. As-Sa'di adds no number, measurement or name; every detail he gives is already in a verse, and that restraint is worth keeping. Our verse itself says only fi l-fulk, in the ship. Surat Hud supplies one more fact in 11:40, the verse quoted above: wa ma amana ma'ahu illa qalil, and none believed with him except a few.",
            "bn": "সা'দী শেষ করেন ৫৪:১৩ ও ৫৪:১৪ আয়াত দিয়ে: ওয়া হামালনাহু আলা যাতি আলওয়াহিন ওয়া দুসুর, আর আমি তাঁকে তুলে নিলাম তক্তা আর পেরেকের তৈরি এক নৌযানে, যা চলছিল আমার চোখের সামনে। সা'দী কোনো সংখ্যা, মাপ বা নাম যোগ করেন না। তাঁর দেওয়া প্রতিটি খুঁটিনাটি কোনো না কোনো আয়াতে আগে থেকেই আছে। এই সংযম মনে রাখার মতো। আমাদের আয়াত শুধু বলে ফিল ফুলক, নৌকায়। সূরা হূদ উপরে বলা ১১:৪০ আয়াতেই আরও একটি তথ্য যোগ করে: ওয়া মা আমানা মাআহু ইল্লা কালীল, তাঁর সঙ্গে অল্প কয়েকজন ছাড়া কেউ ঈমান আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Successors on an Emptied Earth",
          "bn": "শূন্য জমিনের উত্তরসূরি"
        },
        "p": [
          {
            "en": "Wa ja'alnahum khala'if: and We made them successors. At-Tabari spells out whose place they took: We made those We saved with Nuh in the ship successors in the land to his people who had denied him. The Muyassar says the same in fewer words: We made them succeed the deniers in the land. Al-Qurtubi and al-Baghawi both read khala'if as the inhabitants of the earth, put in the place of those who drowned. Ibn Kathir glosses it with a single phrase, in the land.",
            "bn": "ওয়া জাআলনাহুম খালাইফ: আর আমি তাদের উত্তরসূরি বানালাম। কাদের জায়গা তারা নিল, তাবারী তা খুলে বলেন: নৌকায় নূহের সঙ্গে যাদের আমি বাঁচিয়েছিলাম, তাদেরকে আমি জমিনে তাঁর সেই কওমের উত্তরসূরি বানালাম, যারা তাঁকে মিথ্যাবাদী বলেছিল। মুয়াসসার কম কথায় একই কথা বলে: জমিনে তারা অস্বীকারকারীদের স্থলাভিষিক্ত হলো। কুরতুবী আর বাগাভী দুজনেই খালাইফ বলতে বোঝেন পৃথিবীর বাসিন্দা, যাদের বসানো হয়েছে ডুবে যাওয়া লোকদের জায়গায়। ইবন কাসীর শুধু এক কথায় ব্যাখ্যা করেন: জমিনে।"
          },
          {
            "en": "One detail in at-Tabari's wording deserves notice. The verse mentions the succession before the drowning, yet he explains it as coming after: successors in the land after We had drowned those who denied Our signs. As-Sa'di likewise says, successors in the land after the deniers were destroyed. The verse lists what Allah did, and the commentators supply the order in which it happened. As-Sa'di then goes a step further: Allah blessed Nuh's offspring, made them the ones who remained, and spread them through the regions of the earth.",
            "bn": "তাবারীর শব্দচয়নে একটা খুঁটিনাটি খেয়াল করার মতো। আয়াতে উত্তরাধিকারের কথা এসেছে ডুবিয়ে দেওয়ার আগে। অথচ তিনি ব্যাখ্যা করেন পরের ঘটনা হিসেবে: যারা আমার আয়াতকে মিথ্যা বলেছিল তাদের ডুবিয়ে দেওয়ার পরে জমিনে উত্তরসূরি। সা'দীও বলেন, মিথ্যাবাদীদের ধ্বংসের পরে জমিনে উত্তরসূরি। আয়াত আল্লাহর কাজগুলোর তালিকা দেয়, আর কোনটা কখন ঘটেছে, সেই ক্রম জুড়ে দেন তাফসীরকারেরা। সা'দী আরও এক ধাপ এগোন। আল্লাহ নূহের বংশধরদের মধ্যে বরকত দিলেন, তাদেরকেই টিকে থাকা মানুষ বানালেন আর পৃথিবীর নানা প্রান্তে ছড়িয়ে দিলেন।"
          },
          {
            "en": "That last phrase echoes the wording of another surah, 37:77: wa ja'alna dhurriyyatahu humu l-baqin, and We made his offspring the ones who remained. As-Sa'di lets the successors of this verse widen into that lasting line. The other commentators, keeping closer to the verse's own words, speak of the company of the ship. The two are not in conflict. One describes the first generation after the flood, and the other what grew from it across the earth.",
            "bn": "শেষ কথাটিতে অন্য এক সূরার শব্দের প্রতিধ্বনি আছে, ৩৭:৭৭ আয়াতের: ওয়া জাআলনা যুররিয়্যাতাহু হুমুল বাকীন, আর আমি তাঁর বংশধরদেরকেই টিকে থাকা মানুষ বানালাম। সা'দী এ আয়াতের উত্তরসূরিদের সেই দীর্ঘ বংশধারা পর্যন্ত বিস্তৃত করেন। অন্য তাফসীরকারেরা আয়াতের নিজের শব্দের কাছাকাছি থেকে নৌকার সঙ্গীদের কথাই বলেন। দুই ব্যাখ্যায় কোনো বিরোধ নেই। একটি বলে প্লাবনের পরের প্রথম প্রজন্মের কথা, অন্যটি বলে সেখান থেকে পৃথিবীজুড়ে যা বেড়ে উঠল তার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned by Nuh, or by Messengers",
          "bn": "নূহের সতর্কবাণী, নাকি রাসূলদের"
        },
        "p": [
          {
            "en": "Fa-nzur kayfa kana 'aqibatu l-mundharin: so see how was the end of those who were warned. Al-mundharin is a passive participle. The people are named by what was done to them, the warning they received, and not by anything they claimed about themselves. The commentators differ lightly over who did the warning. At-Tabari says they are those whom Nuh warned of Allah's punishment for denying him and for worshipping idols. The Muyassar speaks of the people whom their messenger warned of Allah's punishment and His might.",
            "bn": "ফানযুর কাইফা কানা আকিবাতুল মুনযারীন: অতএব দেখো, যাদের সতর্ক করা হয়েছিল তাদের পরিণাম কেমন হলো। আল-মুনযারীন কর্মবাচ্য শব্দ। লোকগুলোর পরিচয় দেওয়া হয়েছে তাদের প্রতি যা করা হয়েছিল তা দিয়ে, অর্থাৎ তারা যে সতর্কবাণী পেয়েছিল তা দিয়ে, নিজেদের সম্পর্কে তাদের কোনো দাবি দিয়ে নয়। সতর্ক কে করেছিলেন, এ নিয়ে তাফসীরকারদের মধ্যে হালকা ভিন্নতা আছে। তাবারী বলেন, এরা তারা, যাদের নূহ সতর্ক করেছিলেন আল্লাহর শাস্তির ব্যাপারে, কারণ তারা তাঁকে মিথ্যাবাদী বলেছিল আর মূর্তিপূজা করেছিল। মুয়াসসার বলে সেই কওমের কথা, যাদের রাসূল তাদেরকে আল্লাহর আযাব আর তাঁর পাকড়াও সম্পর্কে সতর্ক করেছিলেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi phrase it more broadly, in almost the same words: the final state of those whom the messengers warned and who did not believe. On their reading the phrase looks past Nuh to every people that was warned and refused, which suits a verse spoken to the Prophet ﷺ about his own deniers. On at-Tabari's reading, it keeps to the story just told. The two readings sit side by side, and the verse's wording carries either of them.",
            "bn": "কুরতুবী আর বাগাভী প্রায় একই শব্দে কথাটিকে আরও বিস্তৃত করেন: রাসূলগণ যাদের সতর্ক করেছিলেন আর যারা ঈমান আনেনি, তাদের শেষ অবস্থা। তাঁদের পাঠে শব্দটি নূহকে ছাড়িয়ে এমন প্রত্যেক জাতির দিকে তাকায়, যাদের সতর্ক করা হয়েছিল আর যারা ফিরিয়ে দিয়েছিল। নবী ﷺ-কে তাঁর নিজের অস্বীকারকারীদের প্রসঙ্গে বলা এক আয়াতের সঙ্গে এ অর্থ বেশ মানায়। তাবারীর পাঠে শব্দটি সদ্য বলা কাহিনির ভেতরেই থাকে। দুটি পাঠ পাশাপাশি থাকে, আর আয়াতের শব্দ দুটোকেই ধারণ করে।"
          },
          {
            "en": "As for 'aqiba, the end, al-Qurtubi and al-Baghawi gloss it as akhir amr, how the affair finally turned out. At-Tabari puts it as what their denial of their messenger brought upon them in its wake. As-Sa'di names it outright: a shameful destruction, and a curse that follows them in every generation that comes after them, so that you hear nothing about them except blame and see nothing except reproach and censure. The end, on his reading, did not stop at the water.",
            "bn": "আর আকিবা, অর্থাৎ পরিণাম। কুরতুবী আর বাগাভী এর ব্যাখ্যা দেন আখিরু আমর বলে: ব্যাপারটা শেষ পর্যন্ত কোথায় গিয়ে দাঁড়াল। তাবারীর ভাষায়, রাসূলকে মিথ্যাবাদী বলার ফলে পেছন পেছন যা তাদের উপর নেমে এল। সা'দী সরাসরি নাম ধরে বলেন: লাঞ্ছনাময় ধ্বংস, আর তাদের পরে আসা প্রতিটি যুগে তাদের পিছু নেওয়া অভিশাপ। তাদের সম্পর্কে নিন্দা ছাড়া কিছু শোনা যায় না, তিরস্কার আর দোষারোপ ছাড়া কিছু চোখে পড়ে না। তাঁর পাঠে পরিণাম পানিতে এসে থেমে যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Fa-nzur, Spoken to the Prophet",
          "bn": "ফানযুর: নবী ﷺ-এর প্রতি"
        },
        "p": [
          {
            "en": "Who is told to look? Ibn Kathir answers in a line: O Muhammad, see how We saved the believers and destroyed the deniers. The Muyassar addresses the same person: reflect, O Messenger. At-Tabari draws out the lesson the Prophet ﷺ is to take: look at what their denial of their messenger brought them, for the end of those of your own people who deny you, if they persist in their disbelief and their transgression against their Lord, will be like the end of Nuh's people when they denied him.",
            "bn": "দেখতে বলা হলো কাকে? ইবন কাসীর এক লাইনে উত্তর দেন: হে মুহাম্মাদ, দেখো, আমি কীভাবে মুমিনদের বাঁচালাম আর মিথ্যাবাদীদের ধ্বংস করলাম। মুয়াসসারও একই জনকে সম্বোধন করে: হে রাসূল, ভেবে দেখো। নবী ﷺ এখান থেকে কী শিক্ষা নেবেন, তাবারী তা খুলে বলেন। দেখো, রাসূলকে মিথ্যাবাদী বলার ফলে তাদের উপর কী এল। তোমার কওমের যারা তোমাকে মিথ্যাবাদী বলে, তারা যদি কুফরিতে আর রবের বিরুদ্ধে সীমালঙ্ঘনে অটল থাকে, তবে তাদের পরিণামও হবে নূহের কওমের পরিণামের মতো, যখন তারা তাঁকে মিথ্যাবাদী বলেছিল।"
          },
          {
            "en": "At-Tabari then adds a sentence about the Prophet's deniers: let them beware lest there come down on them the like of what came down on Nuh's people, if they do not repent. As-Sa'di closes in almost the same way: let these deniers beware of being struck by the destruction, disgrace and exemplary punishment that struck the denying peoples before them. Both warnings carry a condition. The like is threatened for those who persist, and at-Tabari names repentance as the way out of it.",
            "bn": "তারপর তাবারী নবী ﷺ-এর অস্বীকারকারীদের নিয়ে আরেকটি বাক্য যোগ করেন: তারা যেন সাবধান হয়, তওবা না করলে নূহের কওমের উপর যা নেমেছিল, তাদের উপরও তেমন কিছু নেমে আসতে পারে। সা'দীও প্রায় একইভাবে শেষ করেন: এই মিথ্যাবাদীরা সাবধান হোক, আগের মিথ্যাবাদী জাতিগুলোর উপর যে ধ্বংস, লাঞ্ছনা আর দৃষ্টান্তমূলক শাস্তি নেমেছিল, তা যেন তাদের উপরও না নামে। দুটো সতর্কবাণীতেই একটা শর্ত আছে। একই পরিণামের হুমকি তাদের জন্য, যারা অটল থাকে। আর তাবারী বের হওয়ার পথের নামও বলে দেন: তওবা।"
          },
          {
            "en": "Set the verse beside 7:64, which tells the same moment in nearly the same words: fa-kadhdhabuhu fa-anjaynahu wa-lladhina ma'ahu fi l-fulk wa aghraqna lladhina kadhdhabu bi-ayatina. There the account ends by describing the drowned, innahum kanu qawman 'amin, they were a blind people, and says nothing of successors. Yunus adds the succession and ends by turning to the listener. Its closing phrase returns word for word in 37:73, and this surah has already used the pattern in 10:39, with the wrongdoers in place of the warned.",
            "bn": "আয়াতটিকে ৭:৬৪ আয়াতের পাশে রাখুন। সেখানেও প্রায় একই শব্দে একই মুহূর্তের বর্ণনা: ফাকাযযাবূহু ফাআনজাইনাহু ওয়াল্লাযীনা মাআহু ফিল ফুলকি ওয়া আগরাকনাল্লাযীনা কাযযাবূ বিআয়াতিনা। তবে সেখানে বর্ণনা শেষ হয় ডুবে যাওয়া লোকদের পরিচয় দিয়ে, ইন্নাহুম কানূ কাওমান আমীন, তারা ছিল এক অন্ধ সম্প্রদায়। উত্তরসূরিদের কথা সেখানে নেই। সূরা ইউনুস উত্তরাধিকারের কথা যোগ করে, আর শেষে শ্রোতার দিকে ফেরে। এর শেষ বাক্যাংশ হুবহু ফিরে আসে ৩৭:৭৩ আয়াতে। আর এই সূরাই ১০:৩৯ আয়াতে একই ছাঁচ ব্যবহার করেছে, সেখানে সতর্কপ্রাপ্তদের জায়গায় জালিমরা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Flood, Not a Licence",
          "bn": "প্লাবনের কাহিনি, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. Ibn Kathir, writing on the same group of verses, cites a narration on the prophets' shared religion that he calls authentic without naming a collection. He brings it for Nuh's words in 10:72, I have been commanded to be of the Muslims, so it belongs to that verse's point, and it is only mentioned here. The Ma'arif al-Qur'an text filed for this group of verses discusses 10:64 and has nothing on this one.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি, আর কোনোটিই নাযিলের প্রেক্ষাপট বলেনি। ইবন কাসীর এই আয়াতগুচ্ছের আলোচনায় নবীদের অভিন্ন দীন বিষয়ে একটি বর্ণনা আনেন, সেটিকে সহীহ বলেন, তবে কোনো হাদীসগ্রন্থের নাম বলেন না। তিনি তা এনেছেন ১০:৭২ আয়াতে নূহের কথার প্রসঙ্গে: আমাকে মুসলিমদের অন্তর্ভুক্ত হওয়ার আদেশ দেওয়া হয়েছে। তাই বর্ণনাটি ওই আয়াতের বিষয়, এখানে শুধু উল্লেখ করা হলো। এই আয়াতগুচ্ছের জন্য মাআরিফুল কুরআনের যে অংশ রাখা আছে, তার আলোচনা ১০:৬৪ আয়াত নিয়ে, এ আয়াত নিয়ে কিছু নেই।"
          },
          {
            "en": "The drowned in this verse are Nuh's own people, described exactly as the text describes them: they heard, they denied, and they had been warned. The verse tells of them and of no one else. It licenses nothing against any living person or community, and it gives no one the right to name a present-day people as the next to drown. Even the warning that at-Tabari and as-Sa'di draw from it is held open by a condition, persistence without repentance, and the verdict on that belongs to Allah alone.",
            "bn": "এ আয়াতে যারা ডুবেছিল, তারা নূহের নিজের কওম। আয়াত তাদের যেভাবে বর্ণনা করেছে, ঠিক সেভাবেই: তারা শুনেছিল, অস্বীকার করেছিল, আর তাদের সতর্ক করা হয়েছিল। আয়াতটি তাদের কথাই বলে, আর কারও নয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতিকে পরবর্তী ডুবে যাওয়াদের তালিকায় তোলার অধিকারও কাউকে দেয় না। তাবারী আর সা'দী এখান থেকে যে সতর্কবাণী বের করেন, সেটিও একটা শর্তে বাঁধা: তওবা ছাড়া অটল থাকা। আর সে বিষয়ে ফয়সালা একমাত্র আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Successors Who Are Being Watched",
          "bn": "যে উত্তরসূরিদের দেখা হচ্ছে"
        },
        "p": [
          {
            "en": "This surah used the word khala'if once before, in 10:14, speaking to those who came after the destroyed generations of 10:13: thumma ja'alnakum khala'ifa fi l-ardi min ba'dihim li-nanzura kayfa ta'malun, then We made you successors in the land after them, to see how you would act. There Allah looks at the successors. Here, in 10:73, the Prophet ﷺ is told to look, fa-nzur, at those who went before.",
            "bn": "এই সূরা খালাইফ শব্দটি আগেও একবার ব্যবহার করেছে, ১০:১৪ আয়াতে। সেখানে সম্বোধন তাদের প্রতি, যারা ১০:১৩ আয়াতে বলা ধ্বংসপ্রাপ্ত প্রজন্মগুলোর পরে এসেছে: সুম্মা জাআলনাকুম খালাইফা ফিল আরদি মিম বা'দিহিম লিনানযুরা কাইফা তা'মালূন, তারপর আমি তাদের পরে তোমাদের জমিনে উত্তরসূরি বানালাম, যেন দেখি তোমরা কেমন আমল করো। সেখানে আল্লাহ উত্তরসূরিদের দেখছেন। আর এখানে, ১০:৭৩ আয়াতে, নবী ﷺ-কে বলা হচ্ছে আগে যারা গেছে তাদের দিকে তাকাতে, ফানযুর।"
          },
          {
            "en": "Being a successor, then, does not close the account. Everyone who reads this verse lives on ground that others held first, and has received some warning of his own. The verse has already said how the drowned ended. What it leaves open is what whoever outlives them will do with the time given, and it asks that question while there is still time to answer it with deeds.",
            "bn": "তাহলে উত্তরসূরি হওয়া মানে হিসাব মিটে যাওয়া নয়। যে-ই এ আয়াত পড়ে, সে এমন মাটিতে থাকে যা আগে অন্যদের হাতে ছিল। আর কোনো না কোনো সতর্কবাণী তার কাছেও পৌঁছেছে। ডুবে যাওয়াদের পরিণাম কী হয়েছিল, আয়াত তা বলেই দিয়েছে। খোলা রেখেছে শুধু এই প্রশ্ন: যে তাদের পরেও বেঁচে আছে, সে নিজের সময় দিয়ে কী করবে? প্রশ্নটা আসে এমন সময়ে, যখন আমল দিয়ে তার জবাব দেওয়ার সুযোগ এখনো আছে।"
          }
        ]
      }
    ]
  },
  "10:75": {
    "sections": [
      {
        "h": {
          "en": "After Nuh, After the Messengers",
          "bn": "নূহের পর, রসূলদের পর"
        },
        "p": [
          {
            "en": "The verse is fourteen Arabic words, and it only makes sense in its row. 10:71 opens with an order to recite the news of Nuh (AS); 10:73 closes his story with the ship, the drowning, and the call to see how those who were warned ended. 10:74 then folds a whole age into one line: thumma ba'athna min ba'dihi rusulan, then We sent after him messengers to their peoples, who came with clear proofs, and the people would not believe what they had denied before. 10:75 opens with the same words, and one pronoun has changed: ba'dihi, after him, becomes ba'dihim, after them.",
            "bn": "আয়াতটি আরবিতে চৌদ্দ শব্দের, আর আগের আয়াতগুলোর সারিতে রেখে পড়লেই এর অর্থ খোলে। ১০:৭১ শুরু হয় নূহ (আঃ)-এর খবর পড়ে শোনানোর আদেশ দিয়ে। ১০:৭৩ তাঁর কাহিনি শেষ করে নৌকা, ডুবে যাওয়া আর এই ডাকে: দেখো, যাদের সতর্ক করা হয়েছিল তাদের পরিণাম কী হলো। ১০:৭৪ এরপর পুরো এক যুগকে এক লাইনে ভাঁজ করে রাখে। সুমমা বাআসনা মিন বা'দিহী রুসুলান: তাঁর পর আমি রসূলদের তাদের কওমের কাছে পাঠালাম। তাঁরা সুস্পষ্ট প্রমাণ নিয়ে এলেন, কিন্তু আগে যা অস্বীকার করেছিল, লোকেরা তাতে ঈমান আনল না। ১০:৭৫ শুরু হয় একই শব্দে, শুধু একটি সর্বনাম বদলেছে। বা'দিহী, তাঁর পর, হয়ে গেছে বা'দিহিম, তাদের পর।"
          },
          {
            "en": "The commentators agree on who 'them' are. At-Tabari reads it as these messengers whom We sent after Nuh to their peoples; Ibn Kathir, briefly, as those messengers. Al-Qurtubi widens it to the messengers and the nations together. As-Sa'di adds what became of those nations: they were the messengers Allah sent to peoples who denied and were destroyed. Read this way, the verse is the third panel of one picture. First Nuh by name, then messengers with no names, then Musa and Harun by name again, and the same thing happens in each: proof arrives, and a people turns it away.",
            "bn": "'তাদের' বলতে কারা, এ নিয়ে তাফসীরকারেরা একমত। তাবারীর ব্যাখ্যায়, নূহের পর যে রসূলদের আমি তাদের কওমের কাছে পাঠিয়েছিলাম, তাঁরাই। ইবন কাসীর সংক্ষেপে বলেন, ঐ রসূলগণ। কুরতুবী পরিধি বাড়িয়ে রসূল আর উম্মত দুটোকেই ধরেন। সা'দী জানিয়ে দেন ঐ উম্মতদের কী হয়েছিল: আল্লাহ এই রসূলদের পাঠিয়েছিলেন মিথ্যা প্রতিপন্নকারী এমন সব সম্প্রদায়ের কাছে, যাদের ধ্বংস করা হয়েছে। এভাবে পড়লে আয়াতটি একই ছবির তৃতীয় অংশ। প্রথমে নাম ধরে নূহ, তারপর নামহীন রসূলেরা, তারপর আবার নাম ধরে মূসা ও হারূন। প্রতিবারই একই ঘটনা: প্রমাণ আসে, আর এক সম্প্রদায় তা ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names in the Sending",
          "bn": "প্রেরণে দুটি নাম"
        },
        "p": [
          {
            "en": "Musa wa Harun: Musa and Harun (AS). At-Tabari names them together as the two sons of 'Imran, sent to the Pharaoh of Egypt, and the Muyassar adds the blessing on both, 'alayhima as-salam. As-Sa'di gives Musa the longer line: the son of 'Imran, the one to whom the Most Merciful spoke, one of the messengers of firm resolve, one of the great ones whose example is followed, and one of those to whom vast and weighty laws were sent down. Of Harun he says one thing only: and We placed with him his brother Harun as a wazir, a minister and helper.",
            "bn": "মূসা ওয়া হারূন: মূসা ও হারূন (আঃ)। তাবারী দুজনকে একসঙ্গে উল্লেখ করেন ইমরানের দুই ছেলে হিসেবে, যাঁদের পাঠানো হয়েছিল মিসরের ফিরআউনের কাছে। মুয়াসসার দুজনের জন্যই সালাম জুড়ে দেয়, আলাইহিমাস সালাম। মূসার পরিচয় সা'দী দেন বিস্তারিত। তিনি ইমরানের পুত্র, রহমান যাঁর সঙ্গে কথা বলেছেন। দৃঢ়সংকল্প রসূলদের একজন, সেই মহান ব্যক্তিদের একজন যাঁদের অনুসরণ করা হয়, যাঁদের উপর নাজিল হয়েছে বিশাল ও মর্যাদাপূর্ণ শরীয়ত। হারূন সম্পর্কে তিনি বলেন একটি কথাই: আর তাঁর সঙ্গে আমি তাঁর ভাই হারূনকে উযীর, অর্থাৎ সহকারী বানিয়ে দিলাম।"
          },
          {
            "en": "That phrase is close to the wording of 25:35, wa ja'alna ma'ahu akhahu Haruna waziran, and in 20:29 and 20:30 Musa's own request had been for a wazir from his family, Harun my brother. The commentaries fetched for this verse say nothing further about why Harun is named here, and this article will not supply a reason they do not give. The text itself shows only a contrast worth noticing: 7:103, which opens with the same four words, thumma ba'athna min ba'dihim, names Musa alone. Here the sending names two men, and the verbs that follow are about those who received them.",
            "bn": "সা'দীর কথাটি ২৫:৩৫-এর শব্দের খুব কাছাকাছি: ওয়া জাআলনা মাআহূ আখাহু হারূনা ওয়াযীরা। আর ২০:২৯ ও ২০:৩০-এ মূসা (আঃ) নিজেই চেয়েছিলেন নিজের পরিবার থেকে একজন উযীর, আমার ভাই হারূন। এখানে হারূনের নাম কেন এল, এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো তা নিয়ে আর কিছু বলে না। তারা যে কারণ দেয়নি, এ লেখাও তা বানিয়ে দেবে না। পাঠ্য নিজে শুধু একটি পার্থক্য দেখায়। ৭:১০৩ শুরু হয় একই চারটি শব্দে, সুমমা বাআসনা মিন বা'দিহিম, কিন্তু সেখানে নাম কেবল মূসার। এখানে প্রেরণে দুজনের নাম, আর পরের ক্রিয়াগুলো তাদের নিয়ে, যাদের কাছে তাঁদের পাঠানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Chiefs, or a Whole People",
          "bn": "সর্দারেরা, নাকি গোটা কওম"
        },
        "p": [
          {
            "en": "Ila Fir'awna wa mala'ihi: to Pharaoh and his mala'. Here the commentators part slightly. Ibn Kathir glosses mala' with a single word, qawmihi, his people. At-Tabari narrows it to the nobles of his people and their leaders, ashraf qawmihi wa sadatuhum, and al-Qurtubi, al-Baghawi and the Muyassar all give ashraf qawmihi, the nobles of his people. On Ibn Kathir's reading the message went to Pharaoh's nation at large; on the others' it went to the circle that ruled with him. Neither reading is pressed here over the other.",
            "bn": "ইলা ফিরআউনা ওয়া মালায়িহী: ফিরআউন ও তার মালা-র কাছে। এখানে তাফসীরকারদের পথ একটু আলাদা হয়ে যায়। ইবন কাসীর মালা শব্দের ব্যাখ্যা দেন এক শব্দে, কওমিহী, তার কওম। তাবারী অর্থটা সরু করে আনেন: তার কওমের অভিজাত লোক আর নেতারা, আশরাফু কওমিহী ওয়া সাদাতুহুম। কুরতুবী, বাগাভী আর মুয়াসসার সবাই বলেন আশরাফু কওমিহী, তার কওমের অভিজাতেরা। ইবন কাসীরের পাঠে দাওয়াত গিয়েছিল ফিরআউনের গোটা জাতির কাছে। অন্যদের পাঠে গিয়েছিল তার সঙ্গে যারা শাসন চালাত, সেই মহলের কাছে। এখানে কোনো একটি মতকে অন্যটির উপর চাপানো হচ্ছে না।"
          },
          {
            "en": "As-Sa'di takes the narrower reading and gives it a reason. The mala' are the great men of Pharaoh's state and their heads, he says, because the common people follow the heads: li-anna 'ammatahum tabi'un lir-ru'asa'. The verse's grammar keeps ruler and circle together, since the verb fa-stakbaru is plural, and the arrogance it reports is not one man's alone. Later in the same surah, 10:83 brings the pair back, Fir'awna wa mala'ihim, as the source of the fear under which only a dhurriyyah, a few of the young, believed in Musa.",
            "bn": "সা'দী সরু অর্থটাই নেন, আর তার কারণও বলেন। তাঁর ভাষায়, মালা হলো ফিরআউনের রাষ্ট্রের বড় বড় লোক আর তাদের নেতারা, কারণ সাধারণ মানুষ নেতাদেরই অনুসারী: লিআন্না আম্মাতাহুম তাবিউন লির রুআসা। আয়াতের ব্যাকরণও শাসক আর তার মহলকে একসঙ্গে রাখে। ফাস্তাকবারূ ক্রিয়াটি বহুবচন, তাই যে অহংকারের কথা বলা হলো, তা কেবল এক ব্যক্তির নয়। একই সূরায় পরে ১০:৮৩ এই জোড়াটিকে আবার আনে, ফিরআউনা ওয়া মালায়িহিম। সেখানে এরাই সেই ভয়ের উৎস, যার মাঝেও কেবল যুররিয়্যাহ, অল্প কিছু তরুণ, মূসা (আঃ)-এর উপর ঈমান এনেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs, Miracles, or Nine",
          "bn": "প্রমাণ, মুজিযা, না নয় নিদর্শন"
        },
        "p": [
          {
            "en": "Bi-ayatina: with Our signs. Ibn Kathir reads it as Our arguments and proofs, hujajuna wa barahinuna. At-Tabari has Our evidences for the truth of what the two called them to, which he names as yielding to Allah in worship and acknowledging the two as messengers. The Muyassar has the miracles that showed the two were truthful. Al-Qurtubi is the most specific: he means the nine signs, which, he says, have already been mentioned. As-Sa'di ties the signs to the message itself: they showed the truth of what the two brought, the oneness of Allah and the forbidding of worship of anything besides Him.",
            "bn": "বিআয়াতিনা: আমার নিদর্শনসমূহ নিয়ে। ইবন কাসীরের ব্যাখ্যায়, আমার যুক্তি ও প্রমাণ, হুজাজুনা ওয়া বারাহীনুনা। তাবারীর মতে, তাঁরা দুজন যে দিকে ডেকেছিলেন তার সত্যতার পক্ষে আমার দলিল। সেই ডাকের বিষয়ও তিনি বলে দেন: ইবাদতে আল্লাহর কাছে নত হওয়া, আর তাঁদের দুজনকে রসূল বলে মেনে নেওয়া। মুয়াসসার বলে, এমন মুজিযা যা তাঁদের সত্যবাদিতা প্রমাণ করেছিল। কুরতুবী সবচেয়ে নির্দিষ্ট: এখানে উদ্দেশ্য সেই নয়টি নিদর্শন, যেগুলোর কথা তাঁর ভাষায় আগেই এসেছে। সা'দী নিদর্শনকে জুড়ে দেন দাওয়াতের বিষয়ের সঙ্গে। এগুলো প্রমাণ করেছিল তাঁরা যা এনেছিলেন তার সত্যতা: আল্লাহর একত্ব, আর তিনি ছাড়া অন্য কারও ইবাদতের নিষেধ।"
          },
          {
            "en": "These are less rival readings than different weights. Ibn Kathir and at-Tabari speak of proof, the Muyassar of miracle, al-Qurtubi of a counted set, as-Sa'di of the message the signs confirmed. The text fetched for al-Qurtubi does not list the nine at this verse, and this article does not list them from memory; the staff and the contest with the sorcerers belong to other verses. What this verse stresses is ownership. They are ayatina, Our signs, by the verse's own possessive, not the two messengers' signs, and whatever was refused was refused from Him.",
            "bn": "এগুলোকে পরস্পরবিরোধী মত বলার চেয়ে ভিন্ন ভিন্ন জোর বলাই ঠিক। ইবন কাসীর ও তাবারী বলেন প্রমাণের কথা, মুয়াসসার মুজিযার কথা, কুরতুবী গুনে রাখা এক তালিকার কথা, আর সা'দী সেই দাওয়াতের কথা, নিদর্শনগুলো যার সত্যতা দেখিয়েছিল। কুরতুবীর যে লেখা এ আয়াতের জন্য আনা হয়েছে, তাতে নয়টির তালিকা নেই। এ লেখাও স্মৃতি থেকে তালিকা দেবে না। লাঠি আর যাদুকরদের সঙ্গে মোকাবেলার কথা অন্য আয়াতের বিষয়। এ আয়াত জোর দেয় মালিকানায়। আয়াতিনা, আমার নিদর্শন। আয়াতের নিজের শব্দেই এগুলো আল্লাহর, দুই রসূলের নয়। তাই যা ফিরিয়ে দেওয়া হলো, তা ফিরিয়ে দেওয়া হলো তাঁরই কাছ থেকে আসা জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "Arrogance Before the Verdict",
          "bn": "রায়ের আগে অহংকার"
        },
        "p": [
          {
            "en": "Fa-stakbaru: but they behaved arrogantly. The commentators agree on the shape of the act, a refusal of something offered, and differ only in how they name the thing refused. Ibn Kathir: they were too proud to follow the truth and to submit to it, al-inqiyad lahu. At-Tabari: too proud to acknowledge what Musa and Harun called them to. The Muyassar: too proud to accept the truth. Al-Qurtubi: too proud for the truth, 'an al-haqq. In every reading the pride is measured against a particular demand that they yield.",
            "bn": "ফাস্তাকবারূ: কিন্তু তারা অহংকার করল। কাজটার চেহারা নিয়ে তাফসীরকারেরা একমত: সামনে যা রাখা হলো, তা প্রত্যাখ্যান। পার্থক্য শুধু প্রত্যাখ্যাত জিনিসটার নামে। ইবন কাসীর বলেন, সত্যের অনুসরণ আর তার কাছে বশ্যতা, আল-ইনকিয়াদু লাহু, এ দুটো থেকে তারা অহংকারে সরে রইল। তাবারী বলেন, মূসা ও হারূন যে দিকে ডেকেছিলেন, তা মেনে নিতে তারা অহংকার করল। মুয়াসসারের ভাষায়, সত্য কবুল করতে। কুরতুবীর ভাষায়, সত্য থেকে, আনিল হাক্ক। প্রতিটি ব্যাখ্যায় অহংকারটা মাপা হয়েছে একটি নির্দিষ্ট দাবির সামনে: নত হও।"
          },
          {
            "en": "As-Sa'di adds two things the others do not. They were proud toward the signs zulman wa 'uluwwan, wrongfully and in haughtiness, and ba'da ma istayqanuha, after they had become certain of them. His words echo 27:14, where those same people denied the signs though their own souls were convinced of them; Ibn Kathir quotes that verse at 10:76, in the passage grouped with this verse. Read with as-Sa'di, the order matters. Fa- joins the arrogance straight to the signs, and only then comes wa kanu qawman mujrimin. The refusal did not wait on a shortage of evidence.",
            "bn": "সা'দী এমন দুটি কথা যোগ করেন, যা অন্যরা বলেননি। নিদর্শনের সামনে তাদের অহংকার ছিল যুলমান ওয়া উলুওয়্যান, অন্যায়ভাবে ও ঔদ্ধত্যে। আর তা ছিল বা'দা মাস্তাইকানূহা, নিদর্শনগুলোর ব্যাপারে নিশ্চিত হয়ে যাওয়ার পর। এ শব্দগুলোতে ২৭:১৪-এর প্রতিধ্বনি। সেখানে এই লোকেরাই নিদর্শন অস্বীকার করেছিল, অথচ তাদের মন সেগুলোর সত্যতায় নিশ্চিত ছিল। ইবন কাসীর এ আয়াতের সঙ্গে একত্রে রাখা অংশে, ১০:৭৬-এর আলোচনায়, ঐ আয়াতটি উদ্ধৃত করেছেন। সা'দীর সঙ্গে মিলিয়ে পড়লে ক্রমটা গুরুত্বপূর্ণ। ফা অব্যয়টি অহংকারকে সরাসরি নিদর্শনের সঙ্গে জুড়ে দেয়, তারপর আসে ওয়া কানূ কওমান মুজরিমীন। প্রমাণের অভাবে প্রত্যাখ্যান আটকে থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Yunus Keeps Using",
          "bn": "সূরা ইউনুসের চেনা শব্দ"
        },
        "p": [
          {
            "en": "Wa kanu qawman mujrimin: and they were a criminal people. At-Tabari reads it as athimina bi-rabbihim, sinners against their Lord, through their disbelief in Allah. Al-Qurtubi narrows it to a single word, mushrikin, those who associate partners. The Muyassar strings three together, mushrikin, mujrimin, mukadhdhibin: associating, criminal, denying. As-Sa'di makes it a standing description, wasfuhum al-ijram wat-takdhib, their trait was crime and denial. Ibn Kathir's abridged English leaves the word as it is. The readings run from one named sin to a general guilt, and as-Sa'di's turns it into a character.",
            "bn": "ওয়া কানূ কওমান মুজরিমীন: আর তারা ছিল অপরাধী এক সম্প্রদায়। তাবারী একে পড়েন আসিমীনা বিরাব্বিহিম, নিজেদের রবের বিরুদ্ধে গুনাহগার, আল্লাহর সঙ্গে কুফরির কারণে। কুরতুবী অর্থটা এক শব্দে সরু করে আনেন: মুশরিকীন, যারা আল্লাহর সঙ্গে শরিক করে। মুয়াসসার তিনটি শব্দ পাশাপাশি রাখে: মুশরিক, অপরাধী, মিথ্যা প্রতিপন্নকারী। সা'দী একে স্থায়ী বৈশিষ্ট্য বানিয়ে দেন: ওয়াসফুহুমুল ইজরামু ওয়াত তাকযীব, অপরাধ আর অস্বীকারই ছিল তাদের পরিচয়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠ শব্দটি যেমন আছে তেমনই রাখে। ব্যাখ্যাগুলো একটি নির্দিষ্ট গুনাহ থেকে সাধারণ অপরাধ পর্যন্ত ছড়ানো, আর সা'দীর পাঠে তা হয়ে ওঠে চরিত্র।"
          },
          {
            "en": "Surah Yunus has used the word before this verse and uses it again after. 10:13 says Allah destroyed generations before when they did wrong; their messengers had come to them with clear proofs, and they would not believe: kadhalika najzi l-qawma l-mujrimin, thus do We repay the criminal people. That is nearly the line of 10:74 and 10:75, set down some sixty verses earlier. 10:17 says the criminals will not succeed, and 10:82, a few verses on, says Allah establishes the truth by His words, even if the criminals dislike it. The Pharaoh episode opens inside a word the surah has already given weight.",
            "bn": "সূরা ইউনুস এ আয়াতের আগেও শব্দটি ব্যবহার করেছে, পরেও করবে। ১০:১৩ বলে, আগের বহু প্রজন্ম যখন যুলম করল, আল্লাহ তাদের ধ্বংস করলেন। তাদের রসূলেরা সুস্পষ্ট প্রমাণ নিয়ে এসেছিলেন, কিন্তু তারা ঈমান আনার ছিল না। কাযালিকা নাজযিল কওমাল মুজরিমীন: অপরাধী সম্প্রদায়কে আমি এভাবেই প্রতিফল দিই। এ যেন ১০:৭৪ আর ১০:৭৫-এর কথাই, প্রায় ষাট আয়াত আগে লিখে রাখা। ১০:১৭ বলে, অপরাধীরা সফল হয় না। আর কয়েক আয়াত পরে ১০:৮২ বলে, অপরাধীরা অপছন্দ করলেও আল্লাহ নিজের বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করেন। ফিরআউনের কাহিনি তাই শুরু হয় এমন এক শব্দের ভেতরে, যাকে সূরা আগেই ভারী করে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ending Heard Again",
          "bn": "যে সমাপ্তি আবার শোনা যায়"
        },
        "p": [
          {
            "en": "The closing words are not unique to this verse. 7:133 lists the flood, the locusts, the qummal, the frogs and the blood as signs set out in detail, and ends with exactly the same words, fa-stakbaru wa kanu qawman mujrimin. 7:103 opens as this verse does, with Musa sent bi-ayatina to Pharaoh and his mala', but ends otherwise: fa-zalamu biha, and they did wrong by them, then the call to see how the corrupters ended. 23:45 and 23:46 send Musa and his brother Harun with Our signs and a clear authority to Pharaoh and his mala', and close fa-stakbaru wa kanu qawman 'alin.",
            "bn": "শেষের শব্দগুলো শুধু এ আয়াতেরই নয়। ৭:১৩৩ তুফান, পঙ্গপাল, কুম্মাল, ব্যাঙ আর রক্তকে আলাদা আলাদা স্পষ্ট নিদর্শন হিসেবে গুনিয়ে শেষ হয় হুবহু এই কথায়: ফাস্তাকবারূ ওয়া কানূ কওমান মুজরিমীন। ৭:১০৩ শুরু হয় এ আয়াতের মতোই। মূসাকে বিআয়াতিনা পাঠানো হয় ফিরআউন ও তার মালা-র কাছে। কিন্তু শেষটা আলাদা: ফাযালামূ বিহা, তারা সেগুলোর সঙ্গে অন্যায় করল। তারপর ডাক আসে, দেখো ফাসাদকারীদের পরিণাম কী হলো। ২৩:৪৫ ও ২৩:৪৬-এ মূসা আর তাঁর ভাই হারূনকে আমার নিদর্শন ও স্পষ্ট প্রমাণ দিয়ে পাঠানো হয় ফিরআউন ও তার মালা-র কাছে। সেখানে শেষ কথা: ফাস্তাকবারূ ওয়া কানূ কওমান আলীন।"
          },
          {
            "en": "No commentary fetched for this verse explains why the wording repeats, so what follows is only the text laid side by side. The verb stays fixed, fa-stakbaru, while what the people were changes with the passage: mujrimin, criminal, here and in 7:133; 'alin, self-exalting, in 23:46; and in 7:103 their wrong is named instead. In 45:31 the same pair turns into an address to those who disbelieved: were My verses not recited to you? Fa-stakbartum wa kuntum qawman mujrimin, but you were arrogant and were a criminal people. A sentence told about Pharaoh's court becomes a question put to anyone.",
            "bn": "শব্দগুলো কেন বারবার আসে, এ আয়াতের জন্য আনা কোনো তাফসীর তা ব্যাখ্যা করেনি। তাই এখানে শুধু পাঠগুলো পাশাপাশি রাখা হলো। ক্রিয়াটি বদলায় না, ফাস্তাকবারূ। বদলায় তারা কী ছিল সেই বর্ণনা। এখানে আর ৭:১৩৩-এ মুজরিমীন, অপরাধী। ২৩:৪৬-এ আলীন, নিজেকে উঁচু ভাবা লোক। আর ৭:১০৩-এ বলা হয়েছে তাদের অন্যায়ের কথা। ৪৫:৩১-এ এই জোড়াটাই হয়ে যায় কাফিরদের প্রতি সরাসরি সম্বোধন: আমার আয়াত কি তোমাদের পড়ে শোনানো হয়নি? ফাস্তাকবারতুম ওয়া কুনতুম কওমান মুজরিমীন, তবু তোমরা অহংকার করেছিলে, তোমরা ছিলে অপরাধী সম্প্রদায়। ফিরআউনের দরবার নিয়ে বলা বাক্য তখন প্রশ্ন হয়ে দাঁড়ায় যে কারও সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past People, No Licence",
          "bn": "অতীতের এক কওম, কোনো অনুমতি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes Pharaoh, his chiefs and his people, a people of the past, and what it says of them it says of them. It licenses nothing against any living person or community, Egyptians today included, though at-Tabari's phrase for the king is Fir'awn Misr, the Pharaoh of Egypt. Mujrimin is a verdict Allah gave on those who received those signs and turned them away. It is not a label a reader may lift from the page and fix on a neighbour, a rival, a party or a nation.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে ফিরআউন, তার সর্দারদের আর তার কওমকে, যারা অতীতের এক কওম। তাদের সম্পর্কে আয়াত যা বলে, তা তাদের সম্পর্কেই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আজকের মিসরীয়রাও এর বাইরে নয়, এ আয়াত কোনো অনুমতি দেয় না। তাবারী অবশ্য রাজাকে বলেন ফিরআউনু মিসর, মিসরের ফিরআউন, কিন্তু তাতে কিছু বদলায় না। মুজরিমীন হলো আল্লাহর দেওয়া রায়, তাদের উপর যারা সেই নিদর্শন পেয়ে ফিরিয়ে দিয়েছিল। পাতা থেকে তুলে নিয়ে প্রতিবেশী, প্রতিপক্ষ, কোনো দল বা কোনো জাতির গায়ে সেঁটে দেওয়ার তকমা এটা নয়।"
          },
          {
            "en": "None of the seven commentary texts consulted for this verse attaches a saying of the Prophet ﷺ to it, and none reports an occasion of revelation, so the placement after 10:74 is the context. Sound narrations on pride exist, and the article on 10:78 already brings two of them as general principles beside that verse's vocabulary. They are not repeated here, because nothing in the sources fetched ties them to this ayah, and a narration should not be made to look attached where no commentator attached it. The verse is left to speak in its own fourteen words.",
            "bn": "এ আয়াতের জন্য দেখা সাতটি তাফসীরের কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। কোনোটিই নাজিলের প্রেক্ষাপটও বলেনি। তাই ১০:৭৪-এর পরে এর অবস্থানই এর প্রেক্ষাপট। অহংকার নিয়ে সহীহ হাদীস আছে। ১০:৭৮-এর আলোচনায় দুটি হাদীস সাধারণ নীতি হিসেবে সে আয়াতের শব্দের পাশে আনা হয়েছে। এখানে সেগুলো আবার আনা হলো না। কারণ যে উৎসগুলো দেখা হয়েছে, তার কোনোটিই এগুলোকে এ আয়াতের সঙ্গে জোড়েনি। কোনো তাফসীরকার যেখানে হাদীস জোড়েননি, সেখানে জোড়া লাগানো আছে বলে দেখানো ঠিক নয়। আয়াতটি তাই নিজের চৌদ্দ শব্দেই কথা বলুক।"
          }
        ]
      },
      {
        "h": {
          "en": "Bending When the Proof Comes",
          "bn": "প্রমাণ এলে নত হওয়া"
        },
        "p": [
          {
            "en": "The order of the verse is a mirror. The signs came first; what came next was not doubt but pride; and only then the verdict on what kind of people they were. Pride seldom announces itself by name. It sounds like loyalty to how things have always been, like care for one's standing, like the feeling that the one bringing the truth is beneath us. As-Sa'di's phrase, after they had become certain of them, is the uncomfortable part. Refusal can sit right beside knowledge, and the knowing makes it heavier, not lighter.",
            "bn": "আয়াতের ক্রমটা একটা আয়না। আগে এল নিদর্শন। তারপর যা এল, তা সন্দেহ নয়, অহংকার। আর সবশেষে রায়: তারা কেমন লোক ছিল। অহংকার সাধারণত নিজের নাম বলে আসে না। কখনো তা শোনায় পূর্বপুরুষের রীতির প্রতি বিশ্বস্ততার মতো, কখনো নিজের মর্যাদা নিয়ে চিন্তার মতো, কখনো এই অনুভূতির মতো যে সত্য নিয়ে আসা লোকটা আমার চেয়ে ছোট। সা'দীর কথাটা, নিশ্চিত হয়ে যাওয়ার পর, এখানেই অস্বস্তিকর। জেনেশুনেও প্রত্যাখ্যান করা যায়। আর জানা থাকলে দায় হালকা হয় না, বরং ভারী হয়।"
          },
          {
            "en": "As-Sa'di's other phrase, that the common people follow their heads, cuts both ways. Whoever has people who look to him, a parent, a teacher, a manager, an elder, carries his refusals into their lives as well as his own. Whoever follows has not handed over his own judgement by following. The test is small and daily. When a clear truth reaches me, from a verse, from my spouse, from a junior colleague, the first move is to weigh it, and if it holds, to give way to it before pride has time to find its reasons.",
            "bn": "সা'দীর আরেকটি কথা, সাধারণ মানুষ নেতাদের অনুসরণ করে, দুই দিকেই কাটে। যার দিকে অন্যরা তাকিয়ে থাকে, হোক সে বাবা-মা, শিক্ষক, অফিসের কর্তা বা সমাজের মুরুব্বি, তার প্রত্যাখ্যান শুধু তার জীবনে থাকে না, তাদের জীবনেও ঢুকে পড়ে। আর যে অনুসরণ করে, অনুসরণ করেছে বলে নিজের বিচারবুদ্ধি সে কারও হাতে তুলে দেয়নি। পরীক্ষাটা ছোট, আর রোজকার। কোনো স্পষ্ট সত্য যখন আমার কাছে আসে, কোনো আয়াত থেকে, জীবনসঙ্গীর মুখ থেকে, কিংবা অধীনস্থ কোনো সহকর্মীর কাছ থেকে, প্রথম কাজ তা ওজন করা। আর টিকে গেলে, অহংকার অজুহাত খোঁজার আগেই তার কাছে নত হওয়া।"
          }
        ]
      }
    ]
  },
  "10:78": {
    "sections": [
      {
        "h": {
          "en": "Between the Magic and the Magicians",
          "bn": "যাদু আর যাদুকরদের মাঝখানে"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan. 10:74 says that after Nuh (AS) messengers went to their own peoples with clear proofs, and that they would not believe what they had already denied. 10:75 names Musa and Harun (AS), sent to Pharaoh and his chiefs with Our signs, and reports that they behaved arrogantly. 10:76 gives their verdict the moment the truth reached them: this is obvious magic. 10:77 is Musa's reply, that magicians do not succeed. Our verse is what the chiefs said back.",
            "bn": "সূরা ইউনুস মাক্কী। ১০:৭৪ আয়াত বলে, নূহ (আ)-এর পরে রাসূলরা গিয়েছিলেন নিজ নিজ জাতির কাছে, সুস্পষ্ট প্রমাণ নিয়ে; আর আগে যা অস্বীকার করেছিল তাতে ঈমান আনার লোক তারা ছিল না। ১০:৭৫ আয়াত নাম নেয় মূসা আর হারূন (আ)-এর, যাঁদের পাঠানো হল ফেরাউন আর তার প্রধানদের কাছে আমার নিদর্শন দিয়ে, আর জানায়, তারা অহংকার করল। সত্য পৌঁছাতেই তাদের রায়টা আসে ১০:৭৬ আয়াতে: এটা তো স্পষ্ট যাদু। ১০:৭৭ আয়াত মূসার জবাব, যাদুকররা মুক্তি পায় না। আমাদের আয়াতটি তারই উত্তরে প্রধানদের বলা কথা।"
          },
          {
            "en": "The scene keeps moving: 10:79 has Pharaoh send for every learned magician, and by 10:83 only a few young men of Musa's own people have believed. None of the seven commentaries consulted reports an occasion of revelation, so the placement is the context. Who is speaking? At-Tabari writes that Pharaoh and his chiefs said it to Musa, and al-Muyassar names the same pair, filling in what the fathers' way had been: the worship of other than Allah. Al-Baghawi widens it to Pharaoh and his people; as-Sa'di and Ibn Kathir name no group.",
            "bn": "দৃশ্যটা এরপরও থেমে থাকে না। ১০:৭৯ আয়াতে ফেরাউন ডেকে পাঠায় প্রত্যেক পারদর্শী যাদুকরকে, আর ১০:৮৩ আয়াতে দেখা যায় মূসার নিজের জাতির গুটিকয় তরুণ ছাড়া কেউ ঈমান আনেনি। যে সাতটি তাফসীর দেখা হয়েছে তার একটিও কোনো শানে নুযূল জানায় না, তাই আয়াতের অবস্থানটাই তার প্রেক্ষাপট। কথাটা বলছে কারা? তাবারী লেখেন, ফেরাউন আর তার প্রধানরা মূসাকে এ কথা বলেছিল; মুয়াসসারও সেই একই দুই পক্ষের নাম নেয় আর ধরিয়ে দেয় বাপ-দাদার পথ বলতে কী বোঝানো হচ্ছে, আল্লাহ ছাড়া অন্যের ইবাদত। বাগাবী পরিধি বাড়িয়ে বলেন, ফেরাউন আর তার কওম; সা'দী আর ইবনে কাসীর কোনো দলের নামই নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb That Wrenches",
          "bn": "যে ক্রিয়া ঘাড় মুচড়ে দেয়"
        },
        "p": [
          {
            "en": "The verse is 16 Arabic words, counted in the text of surah Yunus, with no pause marks printed in the line. The verb they reach for is talfita, from the root l-f-t. At-Tabari glosses it with two verbs at once, li-tasrifana wa talwiyana, to turn us aside and twist us round, and cites the Arab usage that a man lafata another's neck when he wrenched it. Qatadah, carried by at-Tabari with his chain, gives only li-talwiyana; Ibn Kathir shortens it to tathnina, to bend us back.",
            "bn": "আয়াতটি ১৬টি আরবি শব্দের, সূরা ইউনুসের পাঠ ধরে গোনা, আর লাইনে কোনো ওয়াক্ফ চিহ্নই ছাপা নেই। তারা যে ক্রিয়াটা বেছে নেয় সেটা তালফিতা, ধাতু লাম-ফা-তা। তাবারী এর অর্থে একসঙ্গে দুটি ক্রিয়া বসান, লিতাসরিফানা ওয়া তালবিয়ানা, আমাদের ফিরিয়ে দিতে আর মুচড়ে দিতে। সঙ্গে আরবদের চলতি কথাও টানেন, কেউ আরেকজনের ঘাড় মুচড়ে দিলে বলা হত সে তার ঘাড় লাফত করেছে। কাতাদা, যাঁকে তাবারী সনদসহ আনেন, বলেন শুধু লিতালবিয়ানা; ইবনে কাসীর আরও ছোট করে বলেন তাসনিনা, আমাদের বাঁকিয়ে ফেরানো।"
          },
          {
            "en": "Al-Qurtubi adds where the word travels next: from this comes iltifat, a turning away from the direction that lies in front of you. That is the picture inside the complaint. They do not say Musa argued badly or that his evidence failed; they say he took hold of their heads and turned them. The root's other verbs keep the same movement, since 11:81 and 15:65 both tell the family of Lut (AS) to leave by night and let none of them look back.",
            "bn": "কুরতুবী জানিয়ে দেন শব্দটা এরপর কোথায় যায়: এখান থেকেই আসে ইলতিফাত, মানে সামনের দিক ছেড়ে অন্য দিকে ঘুরে যাওয়া। অভিযোগটার ভেতরের ছবিটা এই। তারা বলছে না যে মূসার যুক্তি দুর্বল কিংবা তাঁর প্রমাণ টেকেনি; তারা বলছে, তিনি তাদের মাথা ধরে ঘুরিয়ে দিচ্ছেন। এই ধাতুর বাকি ক্রিয়াগুলোতেও সেই একই নড়াচড়া, কারণ ১১:৮১ আর ১৫:৬৫ দুই আয়াতেই লূত (আ)-এর পরিবারকে বলা হয় রাতে বেরিয়ে পড়তে আর কেউ যেন পেছনে ফিরে না তাকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Used Twice",
          "bn": "কুরআনে দুবার আসা শব্দ"
        },
        "p": [
          {
            "en": "Then al-kibriya', the word the accusation hangs on. At-Tabari says it means al-'azamah, greatness, built on kibr in the fi'liya' pattern, and gathers the early glosses by chain: Mujahid, through several routes, al-mulk, kingship, and once as-sultan fil-ard; ad-Dahhak, at-ta'ah, being obeyed. He judges these readings to be near each other, since kingship is authority and being obeyed is kingship, and holds that the word means greatness first, which afterwards shows itself through rule or power.",
            "bn": "এবার আল-কিবরিয়া, যে শব্দের উপর পুরো অভিযোগটা ঝুলে আছে। তাবারী বলেন এর অর্থ আল-আজামা, মহত্ত্ব, গঠনটা কিবর থেকে বানানো ফিইলিয়া ছাঁদ। নিচে তিনি সনদসহ পুরনো ব্যাখ্যাগুলো জড়ো করেন: মুজাহিদ, কয়েকটি সূত্রে, আল-মুলক, রাজত্ব, আর একবার আস-সুলতান ফিল-আরদ; দাহহাক, আত-তাআ, মানে লোকে মানবে। তাঁর রায়, পড়াগুলো একে অন্যের কাছাকাছি, কারণ রাজত্বই কর্তৃত্ব আর আনুগত্যই রাজত্ব; শব্দটার মূল অর্থ মহত্ত্ব, সেটাই পরে রাজত্ব বা ক্ষমতা হয়ে ফুটে ওঠে।"
          },
          {
            "en": "Al-Qurtubi gives greatness, kingship and authority together, places the land at the land of Egypt, and says why the senses fuse: kingship is called kibriya' because it is the greatest thing a man seeks in this world. Al-Baghawi and al-Muyassar agree on the authority and on Egypt, and Ibn Kathir reads grandeur and leadership. The word occurs twice in the whole Qur'an: here, offered as the private motive of two men, and in 45:37, where to Allah belongs al-kibriya' in the heavens and the earth.",
            "bn": "কুরতুবী একসঙ্গে বলেন মহত্ত্ব, রাজত্ব আর কর্তৃত্ব, যমীন বলতে বোঝান মিসরের যমীন, আর জানান অর্থ দুটো কেন মিলে যায়: রাজত্বকে কিবরিয়া বলা হয়, কারণ দুনিয়ায় মানুষ যা চায় তার মধ্যে ওটাই সবচেয়ে বড়। বাগাবী আর মুয়াসসারও কর্তৃত্বের কথা আর মিসরের কথা বলেন, ইবনে কাসীর বলেন মহত্ত্ব আর নেতৃত্ব। শব্দটা গোটা কুরআনে এসেছে দুবার। একবার এখানে, দুজন মানুষের গোপন মতলব বলে; আর একবার ৪৫:৩৭ আয়াতে, যেখানে আসমান ও যমীনে আল-কিবরিয়া আল্লাহরই।"
          },
          {
            "en": "The grammar of the accusation is worth watching. Ajitana and litalfitana are singular, addressed to Musa alone, but lakuma and the closing lakuma are dual, so the charge of ambition spreads to Harun (AS) without his having said a word. Ibn Kathir spells the dual out as you and Harun, and at-Tabari reads the last clause as addressed to both by name. Al-Qurtubi records a variant reading, wa yakuna with ya', from Ibn Mas'ud, al-Hasan and others; al-Baghawi attributes the same reading to Abu Bakr.",
            "bn": "অভিযোগটার ব্যাকরণও দেখার মতো। আজিতানা আর লিতালফিতানা একবচন, মূসাকে একা বলা; কিন্তু লাকুমা আর শেষের লাকুমা দ্বিবচন। ফলে ক্ষমতালোভের অপবাদটা হারূন (আ)-এর ঘাড়েও চাপে, অথচ তিনি একটি কথাও বলেননি। ইবনে কাসীর দ্বিবচনটা খুলে বলেন, তুমি আর হারূন; তাবারী শেষ বাক্যটাকে পড়েন দুজনের নাম ধরে বলা কথা হিসেবে। কুরতুবী একটি ভিন্ন কিরাআত লিখে রাখেন, ইয়া দিয়ে ওয়া ইয়াকুনা, ইবনে মাসউদ, হাসান আর অন্যদের সূত্রে; বাগাবী সেই পড়াটাই আবু বকরের বলে জানান।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'di on the Motive Charge",
          "bn": "মতলব ধরার জবাবে সা'দী"
        },
        "p": [
          {
            "en": "As-Sa'di works on the verse itself. They made their misguided fathers' word into a proof, he says, and pushed back with it the truth Musa had brought. For the second clause he supplies the unspoken version: you came so the two of you would be the chiefs, and so you could drive us from our land. He names the move three times: tamwih, a coat of paint over the question; tarwij, talk put about among their ignorant; tahyij, a stirring of their common people against Musa.",
            "bn": "সা'দী কাজ করেন আয়াতটার উপরেই। তিনি বলেন, পথভ্রষ্ট বাপ-দাদার কথাটাকে তারা বানিয়ে ফেলল দলিল, আর তা দিয়েই ঠেলে সরাতে চাইল মূসার আনা সত্যটাকে। দ্বিতীয় বাক্যটার জন্য তিনি মুখে না বলা কথাটা খুলে দেন: তোমরা এসেছ যাতে নেতা হও তোমরা দুজন, আর যাতে আমাদের দেশ থেকে বের করে দিতে পারো। চালটাকে তিনি তিনবার নাম দেন। তামবীহ, আসল প্রশ্নের উপর রঙ চড়ানো; তারবীজ, মূর্খদের মধ্যে ছড়িয়ে দেওয়া কথা; তাহইজ, সাধারণ লোককে মূসার বিরুদ্ধে খেপিয়ে তোলা।"
          },
          {
            "en": "Then comes the rule, and it is the most usable sentence in the commentary. Proofs are repelled only by proofs and demonstrations. A man who brings the truth and is met with talk of this kind has met somebody unable to produce anything that refutes him; had he owned a proof he would have produced it, instead of falling back on your aim is such and your intention is such. As-Sa'di closes the escape route too: this stands whether the guess about the opponent's aim is true or false.",
            "bn": "এরপর আসে নিয়মটা, আর এই বাক্যটাই তাফসীরের সবচেয়ে কাজের কথা। দলিল ঠেকানো যায় কেবল দলিল আর প্রমাণ দিয়ে। যে সত্য নিয়ে আসে আর জবাবে এ ধরনের কথা শোনে, সে এমন লোকের সামনে পড়েছে যার হাতে খণ্ডন করার মতো কিছুই নেই। দলিল থাকলে সে দলিলটাই বের করত, তোমার মতলব এই আর তোমার উদ্দেশ্য ওই বলে সরে যেত না। সা'দী পালানোর পথটাও বন্ধ করেন: প্রতিপক্ষের মতলব নিয়ে আন্দাজটা সত্য হোক বা মিথ্যা, কথাটা একই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised at His Own Table",
          "bn": "নিজের দস্তরখানে বড় করা"
        },
        "p": [
          {
            "en": "As-Sa'di finishes with Musa himself. Anyone who knew his state and what he called to knew that he had no aim of height in the land; his aim was his brother messengers' aim, guidance for people and direction toward what benefits them. The truth of the matter, as-Sa'di says, is what they themselves put into words at the end, and we are not believers in you. That is arrogance and obstinacy, and a desire for the very height they had just charged the two of them with.",
            "bn": "সা'দী শেষ করেন মূসাকে দিয়েই। তাঁর অবস্থা যে জানত আর তিনি কীসের দিকে ডাকছেন যে বুঝত, সে জানত দেশে উঁচু হয়ে বসার কোনো মতলব তাঁর নেই। তাঁর মতলব ছিল তাঁর ভাই রাসূলদেরই মতলব, মানুষকে পথ দেখানো আর যাতে তাদের ভালো হয় সেদিকে চালানো। আসল ব্যাপারটা কী, সা'দী বলেন, তারা নিজেরাই শেষে সেটা মুখে এনে ফেলেছে, আমরা তোমাদের মানব না। এটাই অহংকার, এটাই একগুঁয়েমি, আর এর ভেতরেই সেই উঁচু হওয়ার সাধ, যার অপবাদ তারা এইমাত্র দুজনের গায়ে দিল।"
          },
          {
            "en": "Ibn Kathir steps back to the whole story, which he calls among the most astonishing in the Book. Pharaoh took every precaution against Musa, and destiny compelled him to raise on his own bed and at his own table, in the standing of a son, the one he was guarding against. Allah then took him out from among them, gave him prophethood and direct speech, and sent him back with no minister but his brother Harun. Pharaoh rebelled, until Allah drowned them all in a single morning. He closes on 6:45.",
            "bn": "ইবনে কাসীর এবার পিছিয়ে এসে গোটা কাহিনিটা দেখেন, আর বলেন, এটি কিতাবের সবচেয়ে বিস্ময়কর কাহিনিগুলোর একটি। মূসার ব্যাপারে ফেরাউন সব রকম সাবধানতা নিয়েছিল। অথচ তকদীর তাকে দিয়েই করিয়ে নিল উল্টোটা: যার ভয়ে সে পাহারা বসিয়েছিল, তাকেই সে নিজের বিছানায় আর নিজের দস্তরখানে ছেলের মর্যাদায় বড় করল। তারপর আল্লাহ তাঁকে তাদের মাঝখান থেকে বের করে আনলেন, নবুওয়াত দিলেন, সরাসরি কথা বলার মর্যাদা দিলেন, আর ফেরত পাঠালেন এমনভাবে যে সহকারী বলতে কেবল ভাই হারূন। ফেরাউন বিদ্রোহ করেই চলল, শেষে আল্লাহ এক সকালেই সবাইকে ডুবিয়ে দিলেন। ইবনে কাসীর শেষ করেন ৬:৪৫ আয়াত দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cloak Nobody Shares",
          "bn": "যে চাদরে কারো ভাগ নেই"
        },
        "p": [
          {
            "en": "None of the seven commentaries consulted for this verse attaches a prophetic narration to it. At-Tabari carries a report from Qatadah and several from Mujahid, but those are explanations of a word by men of the generation after the Companions, not sayings of the Prophet ﷺ. Two sound narrations stand beside the verse's own vocabulary, and both are brought here on that footing, as a general principle rather than as reports the commentators tie to this ayah.",
            "bn": "এই আয়াতের জন্য যে সাতটি তাফসীর দেখা হয়েছে, তার একটিও এখানে কোনো হাদিস জুড়ে দেয় না। তাবারী কাতাদা থেকে একটি আর মুজাহিদ থেকে কয়েকটি বর্ণনা আনেন, কিন্তু সেগুলো সাহাবীদের পরের প্রজন্মের লোকদের করা শব্দের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। তবে আয়াতের নিজের শব্দগুলোর পাশে রাখা যায় দুটি সহীহ বর্ণনা। দুটিকেই এখানে আনা হচ্ছে সাধারণ নীতি হিসেবে; মুফাসসিররা এগুলোকে এই আয়াতের সঙ্গে জুড়েছেন, এমন দাবি করে নয়।"
          },
          {
            "en": "Sahih Muslim 2620, from Abu Sa'id al-Khudri and Abu Hurayrah (RA): the Prophet ﷺ said that Allah, the Exalted and Glorious, said, Glory is His lower garment and Majesty is His cloak, and he who contends with Me in regard to them I shall torment him. The word rendered Majesty is al-kibriya', the same word the chiefs place in the hands of two men, and the word rendered cloak is rida', which nobody wears but its owner. Muslim gives no grading beyond putting it in his Sahih.",
            "bn": "সহীহ মুসলিম ২৬২০, আবু সাঈদ খুদরী আর আবু হুরায়রা (রাঃ) থেকে: নবী ﷺ বলেছেন, আল্লাহ তাআলা বলেন, সম্মান আমার লুঙ্গি আর মহত্ত্ব আমার চাদর; যে এ দুটি নিয়ে আমার সঙ্গে টানাটানি করবে, আমি তাকে শাস্তি দেব। মহত্ত্ব বলে যে শব্দটা এসেছে সেটা আল-কিবরিয়া, প্রধানরা যে শব্দটা দুজন মানুষের হাতে তুলে দিচ্ছে; আর চাদর বলে যে শব্দটা এসেছে সেটা রিদা, যে কাপড় মালিক ছাড়া কেউ গায়ে দেয় না। নিজের সহীহ গ্রন্থে রাখা ছাড়া মুসলিম আলাদা করে কোনো মান উল্লেখ করেননি।"
          },
          {
            "en": "The other is Sahih Muslim 91, from Abdullah ibn Mas'ud (RA): he who has in his heart the weight of a mustard seed of pride shall not enter Paradise. A man said, verily a person loves that his dress should be fine and his shoes should be fine. He said, verily Allah is Graceful and He loves Grace; pride is disdaining the truth and contempt for the people. The word rendered pride is kibr, from which at-Tabari derived kibriya', and both halves of that definition sit inside our verse.",
            "bn": "অন্যটি সহীহ মুসলিম ৯১, আবদুল্লাহ ইবনে মাসউদ (রাঃ) থেকে: যার অন্তরে সরিষার দানা পরিমাণ অহংকার আছে সে জান্নাতে ঢুকবে না। একজন বলল, মানুষ তো চায় তার কাপড় সুন্দর হোক, তার জুতা সুন্দর হোক। তিনি বললেন, আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন; অহংকার হল সত্যকে তুচ্ছ করা আর মানুষকে হেয় করা। অহংকার বলে যে শব্দটা এসেছে সেটা কিবর, তাবারী যেটা থেকে কিবরিয়া শব্দটার গঠন বের করেছেন; আর এই সংজ্ঞার দুই ভাগই আমাদের আয়াতের ভেতরে বসে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fathers, and Another Turning",
          "bn": "বাপ-দাদা, আর আরেক ফেরানো"
        },
        "p": [
          {
            "en": "The first defence has its own family of verses. In 2:170, told to follow what Allah has revealed, they answer that they will follow what they found their fathers doing, and the verse replies that their fathers understood nothing. 5:104 has the shorter form, sufficient for us is that upon which we found our fathers. 31:21 adds the sting, even if Satan was inviting them to the punishment of the Blaze. 43:23 shows it is no single nation's habit, and 7:70 puts almost our own sentence to Hud (AS).",
            "bn": "প্রথম ঢালটার নিজস্ব একদল আয়াত আছে। ২:১৭০ আয়াতে আল্লাহ যা নাজিল করেছেন তা মেনে চলতে বলা হলে তারা জবাব দেয়, বাপ-দাদাকে আমরা যা করতে দেখেছি তা-ই মানব; আয়াত পাল্টা বলে, তাদের বাপ-দাদারা তো কিছুই বুঝত না। ৫:১০৪ আয়াতে কথাটা আরও ছোট: বাপ-দাদাকে যে পথে পেয়েছি, সেটাই আমাদের জন্য যথেষ্ট। ৩১:২১ আয়াত খোঁচাটা জুড়ে দেয়: শয়তান যদি তাদের জ্বলন্ত আগুনের শাস্তির দিকে ডাকে, তবুও কি? ৪৩:২৩ আয়াত দেখায়, এটা কোনো একটি জাতির অভ্যাস নয়। আর ৭:৭০ আয়াতে হূদ (আ)-কে প্রায় হুবহু আমাদের আয়াতের কথাটাই শোনানো হয়।"
          },
          {
            "en": "The second defence stays close to Pharaoh. 20:57 has him ask Musa directly whether he has come to drive them from their land by his magic, which is as-Sa'di's reading of our clause spoken plainly. 26:35 repeats the charge to the chiefs, and 7:123 swings it onto the magicians the moment they believe. Ibn Kathir, on their words two verses before ours, says they spoke as though swearing while knowing it was a lie, and cites 27:14. Then 7:146 answers from the other side with both of our roots: Allah turns away from His signs those arrogant in the land without right.",
            "bn": "দ্বিতীয় ঢালটা ফেরাউনের গা ঘেঁষেই থাকে। ২০:৫৭ আয়াতে সে মূসাকে সরাসরি জিজ্ঞেস করে, তুমি কি যাদুর জোরে আমাদের দেশ থেকে আমাদের বের করে দিতে এসেছ; সা'দী আমাদের বাক্যটার যে অর্থ করেন, এ যেন সেটাই খোলাখুলি বলা। ২৬:৩৫ আয়াতে অভিযোগটা প্রধানদের কানে তোলা হয়, আর ৭:১২৩ আয়াতে যাদুকররা ঈমান আনতেই সেটা ঘুরে যায় তাদের দিকে। আমাদের আয়াতের দুই আয়াত আগের কথাটা নিয়ে ইবনে কাসীর বলেন, তারা এমনভাবে বলল যেন কসম খাচ্ছে, অথচ জানত কথাটা মিথ্যা; আর পক্ষে আনেন ২৭:১৪ আয়াত। এরপর ৭:১৪৬ আয়াত উল্টো দিক থেকে জবাব দেয় আমাদের দুই ধাতু দিয়েই: যারা অন্যায়ভাবে যমীনে অহংকার করে, আল্লাহ তাদের নিজের নিদর্শন থেকে ফিরিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Answer the Claim First",
          "bn": "আগে দাবিটার জবাব দিন"
        },
        "p": [
          {
            "en": "Before any use is made of it, a limit. The verse records what one court said to two prophets. It describes the people the text describes, licenses no application to any living community, and hands no reader a verdict to carry out. What it leaves in a reader's hands is the shape of the two defences. The first is the one nobody admits to. Few say aloud that a practice must be right because the family always did it; the reasoning runs silently and surfaces as irritation when somebody asks.",
            "bn": "কাজে লাগানোর আগে একটা সীমা। আয়াতটি লিখে রাখে এক দরবার দুজন নবীকে কী বলেছিল। কুরআন যাদের কথা বলছে আয়াত তাদেরই বর্ণনা দেয়; আজকের কোনো জনগোষ্ঠীর গায়ে এটা বসানোর অনুমতি এখানে নেই, আর কারো হাতে কার্যকর করার মতো ফয়সালাও এটি তুলে দেয় না। পাঠকের হাতে যা থেকে যায় তা হল ওই দুই ঢালের চেহারা। প্রথমটা এমন ঢাল যেটার কথা কেউ স্বীকার করে না। খুব কম মানুষই মুখে বলে যে ঘরে চলে আসছে বলেই কাজটা ঠিক; হিসাবটা চলে মনে মনে, আর কেউ প্রশ্ন করলে সেটা বেরিয়ে আসে বিরক্তি হয়ে।"
          },
          {
            "en": "The test is small. Take one religious habit you are firm about and ask what you would show a sincere questioner besides your upbringing. Where a text turns up, the habit has been strengthened; where none does, nothing must be dropped, but something stops being defended as though it came down from heaven. The second defence comes out faster and feels like cleverness. Someone quotes a verse and the reply names his character. As-Sa'di's sentence is the discipline: even if the guess is right, the claim is still standing. Answer the claim first.",
            "bn": "পরীক্ষাটা ছোট। দীনের এমন একটা অভ্যাস নিন যেটা নিয়ে আপনি শক্ত, আর নিজেকে জিজ্ঞেস করুন, আন্তরিক কোনো প্রশ্নকারীকে বাড়ির চল ছাড়া আর কী দেখাতে পারবেন। দলিল পাওয়া গেলে অভ্যাসটা আরও মজবুত হল; না পাওয়া গেলে কিছু ছাড়তে হবে না, শুধু ওটাকে আর আসমান থেকে নেমে আসা জিনিসের মতো আগলানো বন্ধ হবে। দ্বিতীয় ঢালটা বেরোয় আরও তাড়াতাড়ি, আর শুনতে বুদ্ধিমানের মতো লাগে। কেউ আয়াত তুলে ধরল, জবাবে এল তার চরিত্রের কথা। সা'দীর বাক্যটাই এখানে নিয়ম: আন্দাজটা ঠিক হলেও দাবিটা তো রয়েই গেল। আগে দাবিটার জবাব দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Next Argument",
          "bn": "পরের তর্কটার আগে"
        },
        "p": [
          {
            "en": "None of the commentaries consulted attaches a narrated supplication to this verse, so what follows is composed here from its own words and offered as that, not as a Sunnah text. O Allah, to You belongs al-kibriya' in the heavens and the earth, and no part of it is anyone else's to want. Do not let me answer Your truth with what my fathers did, nor push it away by guessing at whoever carries it, and if I have been turned, turn me back. 45:37 gives the opening clause.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে তার কোনোটিই এই আয়াতের সঙ্গে বর্ণিত কোনো দোয়া জোড়েনি। তাই নিচের দোয়াটি আয়াতের নিজের শব্দ দিয়ে এখানেই সাজানো, আর সেভাবেই পেশ করা হচ্ছে, সুন্নাহর দোয়া হিসেবে নয়। হে আল্লাহ, আসমান ও যমীনে আল-কিবরিয়া আপনারই, এর এক কণাও আর কারো চাওয়ার জিনিস নয়। আপনার সত্যের জবাবে আমাকে বাপ-দাদার আমল তুলে ধরতে দেবেন না, আর যে সেটা বয়ে আনে তার মতলব আন্দাজ করে সত্যটাকে সরিয়ে দিতেও দেবেন না; আমি যদি ফিরে গিয়েই থাকি, আমাকে ফিরিয়ে আনুন। প্রথম কথাটা ৪৫:৩৭ আয়াতের।"
          },
          {
            "en": "Four questions to carry. Which of my settled religious positions could I defend to a sincere questioner with something other than the fact that this is how it has always been done at home? When did somebody last bring me evidence and I answered by talking about them rather than it? Supposing that person really was right about my motive, what still has to be done about the evidence? And Musa (AS) was charged with wanting greatness in the land, so what in my own week would answer that charge about me?",
            "bn": "চারটি প্রশ্ন সঙ্গে নিন। দীনের যেসব মতে আমি থিতু হয়ে আছি, তার কোনটার পক্ষে আন্তরিক কোনো প্রশ্নকারীকে আমি ‘আমাদের ঘরে বরাবর এভাবেই হয়ে আসছে’ ছাড়া অন্য কিছু দেখাতে পারব? শেষ কবে কেউ আমার সামনে দলিল রেখেছিল, আর আমি দলিলটা নিয়ে কথা না বলে মানুষটাকে নিয়ে কথা বলেছিলাম? ধরা যাক, আমার মতলব নিয়ে তার আন্দাজ সত্যিই ঠিক ছিল; তবু দলিলটার ব্যাপারে কী করার বাকি থাকে? আর মূসা (আ)-এর নামে অপবাদ উঠেছিল যে তিনি দেশে বড় হয়ে বসতে চান; আমার নামে একই অপবাদ উঠলে আমার এই সপ্তাহের কোন কাজটা তার জবাব দেবে?"
          }
        ]
      }
    ]
  },
  "10:81": {
    "sections": [
      {
        "h": {
          "en": "The Moment After They Threw",
          "bn": "ছোড়া হয়ে যাওয়ার পরের মুহূর্ত"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan. The Musa (AS) passage opens at 10:75, where he and Harun (AS) are sent to Pharaoh and his establishment with Our signs, and are met with arrogance. 10:76 records the charge everything after it answers: when the truth came to them from Us, they said this is obvious magic. 10:77 has Musa ask whether they say that of the truth once it has reached them, and states that magicians will not succeed. 10:79 is Pharaoh's order to bring every learned magician, and 10:80 is Musa telling them to throw.",
            "bn": "সূরা ইউনুস মাক্কী। মূসা (আঃ)-এর ঘটনা শুরু হয় ১০:৭৫ আয়াতে, যেখানে তাঁকে আর হারূন (আঃ)-কে আমার নিদর্শন দিয়ে ফেরাউন ও তার পারিষদের কাছে পাঠানো হয়, আর সেখানে অহংকারই জোটে। ১০:৭৬ আয়াত সেই অভিযোগটা তুলে ধরে, এরপরের পুরোটা জুড়ে যার জবাব চলে: আমার কাছ থেকে সত্য যখন তাদের কাছে পৌঁছল, তারা বলল, এটা তো সুস্পষ্ট যাদু। ১০:৭৭ আয়াতে মূসা (আঃ) জিজ্ঞেস করেন, সত্য এসে যাওয়ার পরও কি তোমরা তার সম্পর্কে এ কথা বলছ, আর বলেন, যাদুকররা সফল হবে না। ১০:৭৯ আয়াতে ফেরাউনের হুকুম, প্রত্যেক পারদর্শী যাদুকরকে নিয়ে এসো। আর ১০:৮০ আয়াতে মূসা (আঃ) তাদের বলেন, ছোড়ো।"
          },
          {
            "en": "Our verse is what he says once the ropes are down. 10:82 finishes the speech with the other side of the verdict, that Allah will establish the truth by His words even if the criminals dislike it. 10:83 then leaves the contest and counts who believed. None of the six Arabic commentaries consulted for this verse reports an occasion of revelation, and the tafsir page consulted carries nothing from al-Wahidi. Placement is the context: a Makkan surah is showing Makkah an older audience that called revelation magic.",
            "bn": "দড়িগুলো মাটিতে পড়ার পর মূসা যা বলেন, সেটাই আমাদের আয়াত। ১০:৮২ আয়াতে কথাটা শেষ হয় রায়ের অন্য দিকটা দিয়ে: অপরাধীদের যতই খারাপ লাগুক, আল্লাহ তাঁর বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করবেন। ১০:৮৩ আয়াতে সূরা প্রতিযোগিতা ছেড়ে হিসাব নেয়, কারা ঈমান আনল। এই আয়াতের জন্য দেখা ছয়টি আরবি তাফসীরের একটিও শানে নুযূল জানায় না, আর যে তাফসীরপাতা দেখা হয়েছে সেখানেও ওয়াহিদীর কিছু নেই। তাই আয়াতের অবস্থানটাই প্রেক্ষাপট: মক্কী সূরাটি মক্কাকে দেখাচ্ছে আগের কালের এমন এক জনগোষ্ঠীকে, যারাও ওহিকে যাদু বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventeen Words, One Verdict",
          "bn": "সতেরো শব্দ, একটি রায়"
        },
        "p": [
          {
            "en": "The verse runs to 17 Arabic words in the text of surah Yunus, with 2 pause marks printed in the line and not counted among them. Musa's sentence falls into three short parts. First the naming: ma ji'tum bihi as-sihr, what you have brought is the magic. Then the disposal: inna Allaha sayubtiluhu, indeed Allah will nullify it. Then the reason, put not as a forecast about these men but as a standing rule about a class: inna Allaha la yuslihu amala al-mufsidin.",
            "bn": "সূরা ইউনুসের পাঠে আয়াতটি ১৭টি আরবি শব্দের, আর লাইনে ছাপা ২টি ওয়াক্ফ চিহ্ন এই গোনায় ধরা হয়নি। মূসা (আঃ)-এর কথাটা তিনটি ছোট ভাগে পড়ে। প্রথমে নাম ধরিয়ে দেওয়া: মা জি'তুম বিহিস সিহর, তোমরা যা এনেছ সেটাই সেই যাদু। তারপর তার ব্যবস্থা: ইন্নাল্লাহা সাইউবতিলুহু, নিশ্চয় আল্লাহ একে ব্যর্থ করে দেবেন। তারপর কারণ, যা এই লোকগুলোকে নিয়ে ভবিষ্যদ্বাণী নয়, বরং গোটা এক শ্রেণি সম্পর্কে বাঁধা নিয়ম: ইন্নাল্লাহা লা ইউসলিহু আমালাল মুফসিদীন।"
          },
          {
            "en": "Sayubtiluhu carries the root b-t-l, the root of batil, what is void and has no substance in it. at-Tabari glosses the verb with sayudhhibu bihi, He will take it away, and adds that He did, by setting Musa's staff, turned serpent, over it until nothing remained. al-Jalalayn glosses it briefly: He will efface it. The prefix sa- puts the effacing in the future, so Musa announces the outcome while the floor still belongs to the other side.",
            "bn": "সাইউবতিলুহু শব্দের ধাতু বা-তা-লাম, বাতিল শব্দেরও সেই ধাতু, যার মানে যা ফাঁপা, ভেতরে কিছুই নেই। তাবারী ক্রিয়াটির ব্যাখ্যায় বলেন সাইউযহিবু বিহি, তিনি একে সরিয়ে নেবেন, আর বলেন তিনি সরিয়েও নিলেন, মূসা (আঃ)-এর লাঠিকে সাপ বানিয়ে তার উপর চাপিয়ে দিয়ে, যতক্ষণ না কিছুই বাকি থাকল। জালালাইন সংক্ষেপে বলে, তিনি একে মুছে দেবেন। সা উপসর্গটি মোছার কাজ ভবিষ্যতে রাখে, তাই মূসা (আঃ) ফল ঘোষণা করছেন এমন সময়ে যখন মাঠটা তখনো অন্য পক্ষের দখলে।"
          },
          {
            "en": "The last clause sets two words from opposite roots against each other. Yuslihu is from s-l-h, to make sound, to set right, to mend. Al-mufsidin is the participle from f-s-d, those who spoil what was sound. Holding the mending verb and the spoiling participle in one short clause makes the denial exact: what a corrupter most wants, that his work come out sound and hold, is what is withheld. al-Muyassar reads al-mufsidin as whoever strives in Allah's earth with what He hates.",
            "bn": "শেষ বাক্যাংশে উল্টো দুই ধাতুর দুটি শব্দ মুখোমুখি বসে। ইউসলিহু এসেছে সা-লা-হা ধাতু থেকে: ঠিক করা, সুস্থ করা, মেরামত করা। আল-মুফসিদীন এসেছে ফা-সা-দা ধাতু থেকে: যারা ভালো জিনিস নষ্ট করে। মেরামতের ক্রিয়া আর নষ্টকারীদের নাম একই ছোট বাক্যাংশে পাশাপাশি রাখায় আল্লাহর এই ‘না’ একেবারে মাপমতো বসে। ফাসাদকারী সবচেয়ে বেশি যা চায়, তার কাজ যেন ঠিকঠাক দাঁড়ায় আর টিকে থাকে, ঠিক সেটাই তাকে দেওয়া হয় না। মুয়াসসার আল-মুফসিদীন বলতে বোঝায় তাদের, যারা আল্লাহর জমিনে তাঁর অপছন্দের কাজে ছুটে বেড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Statement or a Question",
          "bn": "সংবাদ, নাকি প্রশ্ন"
        },
        "p": [
          {
            "en": "The commentators record a real difference over how the opening clause is read, and it changes Musa's tone. at-Tabari reports that the general body of the reciters of the Hijaz and of Iraq read ma ji'tum bihi as-sihr as a statement: what you magicians have brought is the magic. Mujahid, with some reciters of Madinah and Basra, read it as a question, a-s-sihr, is it magic? al-Baghawi names Abu Amr and Abu Ja'far for the questioning reading, and al-Qurtubi names Abu Amr too.",
            "bn": "আয়াতের শুরুর অংশটা কীভাবে পড়া হবে, তা নিয়ে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে, আর তাতে মূসা (আঃ)-এর গলার সুরই বদলে যায়। তাবারী জানান, হিজায আর ইরাকের অধিকাংশ কারী মা জি'তুম বিহিস সিহর পড়েছেন সংবাদ হিসেবে: হে যাদুকররা, তোমরা যা এনেছ সেটাই সেই যাদু। মুজাহিদ এবং মদীনা ও বসরার কিছু কারী পড়েছেন প্রশ্ন হিসেবে, আস-সিহর, এটা কি যাদু? বাগাবী প্রশ্নবোধক কিরাআতের জন্য আবু আমর আর আবু জাফরের নাম নেন, কুরতুবীও আবু আমরের নাম নেন।"
          },
          {
            "en": "at-Tabari does not leave the two readings level. The statement is the sounder, he holds, because Musa was not in doubt that what the magicians brought was magic, so he had no need to ask what it was; he already knew who they were and why Pharaoh had consulted them. al-Jalalayn sets out both readings without preferring either. at-Tabari then adds what settled it for him: Ubayy ibn Ka'b (RA) read ma ataytum bihi sihrun and Ibn Mas'ud (RA) read ma ji'tum bihi sihrun, both indefinite, which only the statement allows.",
            "bn": "তাবারী দুটি কিরাআতকে সমান ওজনে রাখেন না। তাঁর মতে সংবাদের পড়াটাই বেশি শক্ত। কারণ যাদুকররা যা এনেছিল তা যে যাদু, এ নিয়ে মূসা (আঃ)-এর কোনো সন্দেহ ছিল না, তাই ওটা কী, তা জিজ্ঞেস করার দরকারও তাঁর ছিল না। ওরা কারা আর ফেরাউন কেন ওদের আনিয়েছে, তাও তিনি জানতেন। জালালাইন দুটি কিরাআতই তুলে ধরে, কোনোটির পক্ষ নেয় না। এরপর তাবারী জানান, কোন দলিলে বিষয়টা তাঁর কাছে মীমাংসা হল: উবাই ইবনে কা'ব (রাঃ) পড়তেন মা আতাইতুম বিহি সিহরুন, আর ইবনে মাসউদ (রাঃ) পড়তেন মা জি'তুম বিহি সিহরুন। দুটিতেই শব্দটা অনির্দিষ্ট, আর অনির্দিষ্ট রূপ কেবল সংবাদের পড়াতেই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "Giving Back Their Own Word",
          "bn": "তাদের শব্দ তাদেরই ফেরত"
        },
        "p": [
          {
            "en": "There is a small grammatical question here that at-Tabari turns into the point of the verse. Why is sihr definite, with the alif-lam, when Arabic normally leaves such a predicate indefinite: what Amr brought me is a dirham, rather than the dirham? Because, he answers, the definite article belongs in the predicate of ma and alladhi when the predicate names something already known to speaker and addressee alike. And here it was known to both sides.",
            "bn": "এখানে ব্যাকরণের ছোট এক প্রশ্ন আছে, যাকে তাবারী আয়াতের মূল কথায় পরিণত করেন। সিহর শব্দটি আলিফ-লাম নিয়ে নির্দিষ্ট কেন, অথচ আরবিতে এ ধরনের খবর সাধারণত অনির্দিষ্ট থাকে, আমর আমাকে যা এনে দিয়েছে তা দিরহাম, সেই দিরহাম নয়? তাঁর জবাব, মা আর আল্লাযীর খবরে আলিফ-লাম তখনই বসে, যখন খবরটা এমন জিনিসের নাম নেয় যা বক্তা আর শ্রোতা দুজনেরই আগে থেকে জানা। আর এখানে দুই পক্ষেরই জানা ছিল।"
          },
          {
            "en": "What they already knew was their own word for it. In 10:76 the magicians and their masters had applied sihr to the signs Musa brought, this is obvious magic. So Musa is not introducing a term; he is handing their own term back. at-Tabari spells the sense out: the magic you described my signs with, magicians, is what you yourselves have brought, not what I brought you. al-Qurtubi hears the clause differently, reading ma as a question of reproach and belittlement. Both readings keep the contempt.",
            "bn": "তারা আগে থেকে যা জানত, সেটা তাদের নিজেদের দেওয়া নামই। ১০:৭৬ আয়াতে যাদুকর আর তাদের মনিবরা মূসা (আঃ)-এর আনা নিদর্শনকেই সিহর বলেছিল, এটা তো সুস্পষ্ট যাদু। তাই মূসা (আঃ) নতুন কোনো শব্দ চালু করছেন না, তাদের শব্দটাই তাদের হাতে ফিরিয়ে দিচ্ছেন। তাবারী অর্থটা খুলে বলেন: হে যাদুকররা, আমার নিদর্শনকে তোমরা যে যাদু বলেছিলে, সেই যাদু তোমরা নিজেরাই এনেছ, আমি যা এনেছি তা নয়। কুরতুবী বাক্যাংশটা অন্যভাবে শোনেন, মা-কে তিনি পড়েন তিরস্কার আর ছোট করে দেখানোর প্রশ্ন হিসেবে। দুই পড়াতেই অবজ্ঞাটা থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Corrupters and Those Who Mend",
          "bn": "ফাসাদ আর সংশোধনের দুই দল"
        },
        "p": [
          {
            "en": "as-Sa'di does not minimise what the magicians achieved. They cast their ropes and their staffs, and at once these were as though they were snakes moving; this, he says, is the real and immense magic. And with all its greatness, Allah will nullify it. He gives the reason as a law rather than a remark about that afternoon: what they intended by it was the victory of falsehood over truth, and what corruption, he asks, is greater than that?",
            "bn": "সা'দী যাদুকররা যা করেছিল তাকে ছোট করে দেখান না। তারা তাদের দড়ি আর লাঠি ছুড়ল, আর সঙ্গে সঙ্গে সেগুলো যেন ছুটে চলা সাপ হয়ে গেল। তাঁর ভাষায়, এটাই আসল আর বিরাট যাদু। এত বড় হওয়ার পরও আল্লাহ একে ব্যর্থ করে দেবেন। কারণটা তিনি সেদিনের মন্তব্য হিসেবে নয়, নিয়ম হিসেবে বলেন। ওরা এর দ্বারা চেয়েছিল সত্যের উপর মিথ্যার জয়, আর তিনি প্রশ্ন করেন, এর চেয়ে বড় ফাসাদ আর কী হতে পারে?"
          },
          {
            "en": "He extends it in both directions. Every corrupter's deed, scheme or trick will be nullified and will dissolve, and if it gains currency for a while, its end is still collapse and effacement. Those who mend, whose works aim at the face of Allah and are beneficial and commanded, have their works set right by Allah, raised and made to grow continually. Ibn Kathir describes the same day by its outcome: Pharaoh wanted to dazzle the people against the plain truth, and the result came out the exact opposite.",
            "bn": "তিনি কথাটা দুই দিকেই টেনে নেন। ফাসাদকারীর প্রতিটি কাজ, ফন্দি বা চালাকি ব্যর্থ হবে, গলে মিলিয়ে যাবে। কিছুদিন বাজার পেলেও শেষে তা ভেঙে পড়বে, মুছে যাবে। আর যারা সংশোধন করে, যাদের আমল আল্লাহর সন্তুষ্টির জন্য, উপকারী আর আল্লাহর হুকুম মোতাবেক, আল্লাহ তাদের আমল ঠিকঠাক করে দেন, উঁচু করেন আর অবিরাম বাড়িয়ে দেন। ইবনে কাসীর সেই দিনটাকে বোঝান তার ফল দিয়ে: ফেরাউন চেয়েছিল খোলা সত্যের বিপরীতে লোকের চোখ ধাঁধিয়ে দিতে, আর ফল দাঁড়াল ঠিক উল্টো।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration Attached Here",
          "bn": "এখানে কোনো হাদিস জোড়া নেই"
        },
        "p": [
          {
            "en": "Not a single commentary consulted for this verse brings a narration from the Prophet ﷺ on it. Ibn Kathir builds his treatment out of other verses instead: he places 20:67, where Musa sensed apprehension within himself, just before this moment, and 7:120, where the magicians fell down in prostration, just after it. That is worth saying plainly, because this subject attracts material from every direction. What the verse has is the Quran's own cross-referencing, and that is enough.",
            "bn": "এই আয়াতের জন্য দেখা কোনো তাফসীরই নবী ﷺ থেকে কোনো হাদিস আনে না। ইবনে কাসীর বরং আলোচনা গড়েন অন্য আয়াত দিয়ে। এই মুহূর্তের ঠিক আগে তিনি রাখেন ২০:৬৭ আয়াত, যেখানে মূসা (আঃ) মনের ভেতরে ভয় অনুভব করেন, আর ঠিক পরে ৭:১২০ আয়াত, যেখানে যাদুকররা সিজদায় লুটিয়ে পড়ে। কথাটা খোলাখুলি বলা দরকার, কারণ এই বিষয়টার গায়ে চারদিক থেকে অনেক কিছু এসে জোটে। আয়াতের পক্ষে আছে কুরআনের নিজেরই আয়াতে আয়াতে মিল, আর ততটুকুই যথেষ্ট।"
          },
          {
            "en": "Two things the commentaries do attach here are not prophetic, and naming them for what they are is the honest course. al-Qurtubi reports a saying of Ibn Abbas (RA) about reciting this verse at bedtime. Ibn Kathir, by way of Ibn Abi Hatim, carries a line from Layth ibn Abi Sulaym opening with it reached me, its source unnamed, about these verses being recited over water. Neither is traced to the Prophet ﷺ, the second is a balagh with no named authority, and no practice is recommended here on their strength.",
            "bn": "তাফসীরগুলো এখানে দুটি জিনিস জুড়ে দেয়, কিন্তু কোনোটিই নবী ﷺ-এর কথা নয়। সেগুলোর আসল পরিচয় খুলে বলাই সততা। কুরতুবী ইবনে আব্বাস (রাঃ)-এর একটি কথা আনেন, রাতে শোয়ার সময় এই আয়াত পড়া নিয়ে। ইবনে কাসীর ইবনে আবী হাতিমের সূত্রে লাইস ইবনে আবী সুলাইমের একটি কথা আনেন, যার শুরু ‘আমার কাছে পৌঁছেছে’ দিয়ে, উৎসের নাম নেই; তাতে বলা হয়েছে, এই আয়াতগুলো পানির উপর পড়া হয়। দুটির কোনোটিই নবী ﷺ পর্যন্ত পৌঁছায় না, দ্বিতীয়টি নামহীন সূত্রের বালাগ, আর এগুলোর জোরে এখানে কোনো আমলের পরামর্শ দেওয়া হচ্ছে না।"
          },
          {
            "en": "A sound narration can still be set beside a verse as a general principle, so long as it is marked as not attached to it. Sahih Muslim records from A'isha (RA) that the Messenger of Allah ﷺ said: He who did any act for which there is no sanction from our behalf, that is to be rejected. No commentator quotes it here. It is brought only because it states in worship what Musa states on the day of the contest: work Allah has not sanctioned is not made to stand.",
            "bn": "সহীহ কোনো হাদিস আয়াতের পাশে সাধারণ নীতি হিসেবে রাখা যায়, শর্ত এই যে বলে দিতে হবে সেটা আয়াতের সঙ্গে জোড়া নয়। সহীহ মুসলিমে আয়িশা (রাঃ) থেকে এসেছে, রাসূলুল্লাহ ﷺ বলেছেন: যে এমন কোনো কাজ করল যাতে আমাদের অনুমোদন নেই, তা প্রত্যাখ্যাত। কোনো তাফসীরকার এই আয়াতে এটি আনেননি। আনা হলো কেবল এ কারণে যে ইবাদতের ক্ষেত্রে সেটা সেই কথাই বলে, প্রতিযোগিতার দিনে মূসা (আঃ) যা বললেন: আল্লাহ যে কাজের অনুমোদন দেননি সেটা দাঁড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Foam and What Remains",
          "bn": "ফেনা আর যা টিকে থাকে"
        },
        "p": [
          {
            "en": "10:82 is the other half of Musa's sentence and should be heard with it: Allah will establish the truth by His words, even if the criminals dislike it. 8:8 puts the same pair of verbs into Allah's own arranging of a battle, that He should establish the truth and abolish falsehood even if the criminals disliked it, so the clause is not peculiar to Egypt. And 13:17 draws the picture: the torrent carries a rising foam, and the foam vanishes, cast off, while what benefits people stays in the earth.",
            "bn": "১০:৮২ আয়াত মূসা (আঃ)-এর কথার বাকি অর্ধেক, আর দুটো একসঙ্গেই শোনা উচিত: আল্লাহ তাঁর বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করবেন, অপরাধীদের যতই খারাপ লাগুক। ৮:৮ আয়াত একই জোড়া ক্রিয়াকে বসায় আল্লাহর নিজের যুদ্ধ-পরিকল্পনার ভেতরে, যাতে তিনি সত্যকে সত্য হিসেবে দাঁড় করান আর মিথ্যাকে মিথ্যা প্রমাণ করেন, পাপীদের যতই অপছন্দ হোক। তাই কথাটা মিশরের জন্য বাঁধা নয়। আর ১৩:১৭ আয়াত ছবিটা এঁকে দেয়: বানের পানি উপরে ফেনা তোলে, সেই ফেনা উড়ে চলে যায়, আর যা মানুষের কাজে লাগে তা জমিনে থেকে যায়।"
          },
          {
            "en": "Two more verses fill in the human side. 2:220 says that Allah knows the corrupter from the amender, so these are categories He sorts, not labels people award themselves. And 7:142, still inside the story of Musa (AS), has him leaving Harun (AS) in charge with an instruction using both roots at once: set things right, and do not follow the way of the corrupters. The vocabulary of our verse turns up as a standing order to a prophet's deputy.",
            "bn": "আরও দুটি আয়াত মানুষের দিকটা পূর্ণ করে। ২:২২০ আয়াত বলে, আল্লাহ জানেন কে ফাসাদকারী আর কে সংশোধনকারী। অর্থাৎ এ দুটি শ্রেণি তিনিই আলাদা করেন; মানুষ নিজের গায়ে যে লেবেল সেঁটে নেয়, এগুলো তা নয়। আর ৭:১৪২ আয়াতে, মূসা (আঃ)-এর ঘটনার ভেতরেই, তিনি হারূন (আঃ)-কে দায়িত্বে রেখে যাওয়ার সময় এমন নির্দেশ দেন যাতে দুই ধাতুই একসঙ্গে আছে: সংশোধন কর, আর ফাসাদ সৃষ্টিকারীদের পথ অনুসরণ করো না। আমাদের আয়াতের শব্দগুলোই সেখানে নবীর প্রতিনিধির জন্য স্থায়ী হুকুম হয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where This Verse Is Lived",
          "bn": "এই আয়াত যেখানে কাজে লাগে"
        },
        "p": [
          {
            "en": "The first use of the verse is restraint. Musa names the thing, then names who will deal with it, and those are not the same party. A believer watching something false succeed in public is not obliged to be its undoing. He is obliged to call it by its name and keep doing his own work. Much of the exhaustion in religious argument comes from taking on a task this verse assigns to Allah. Say what is true, and let the collapse arrive on its own schedule.",
            "bn": "আয়াতের প্রথম কাজটা নিজেকে সামলানো। মূসা (আঃ) জিনিসটার নাম বলেন, তারপর বলেন কে এর ব্যবস্থা নেবে, আর এ দুই পক্ষ এক নয়। কোনো মিথ্যাকে লোকের সামনে জিততে দেখলে মুমিনের উপর এই দায় পড়ে না যে তাকেই ওটা ফেলে দিতে হবে। তার দায় নাম ধরে বলে দেওয়া আর নিজের কাজটা চালিয়ে যাওয়া। দীনি তর্কে যে ক্লান্তি জমে, তার অনেকটাই আসে আয়াতটি যে কাজ আল্লাহর উপর রেখেছে সেটা নিজের কাঁধে তুলে নেওয়া থেকে। সত্যটা বলুন, আর ভাঙনটা তার নিজের সময়ে আসতে দিন।"
          },
          {
            "en": "The second use turns the verse inward, and this is where as-Sa'di's reading bites. The clause is not only about other people's projects. Before asking whether a rival enterprise is the work of corrupters, a reader should ask what his own work rests on, because the same rule governs it. A business, a reputation, a marriage or a public role built on something false is not waiting for an enemy; it is waiting for time. The verse offers no technique against this. It offers a side to be on.",
            "bn": "দ্বিতীয় কাজটা আয়াতটাকে ভেতরের দিকে ঘোরায়, আর এখানেই সা'দীর পড়াটা কামড় বসায়। বাক্যাংশটা কেবল অন্যের কারবার নিয়ে নয়। প্রতিদ্বন্দ্বী কোনো উদ্যোগ ফাসাদ সৃষ্টিকারীদের কাজ কিনা তা জিজ্ঞেস করার আগে পাঠকের জিজ্ঞেস করা উচিত, তার নিজের কাজটা কিসের উপর দাঁড়ানো, কারণ সেটার উপরও একই নিয়ম চলে। মিথ্যার উপর গড়া ব্যবসা, সুনাম, সংসার বা সমাজের কোনো পদ শত্রুর অপেক্ষায় থাকে না, সময়ের অপেক্ষায় থাকে। আয়াতটি এর বিরুদ্ধে কোনো কৌশল দেয় না। দেয় কোন পক্ষে দাঁড়াতে হবে সেই কথাটা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Prayer and the Questions",
          "bn": "একটি দোয়া আর কিছু প্রশ্ন"
        },
        "p": [
          {
            "en": "The verse supplies the vocabulary for a supplication, marked as that rather than offered as a Sunnah du'a, since no narration fixes such wording. O Allah, You do not set right the work of corrupters, so do not let my work be of that kind. Make sound what I build, keep my aim on Your face, and when falsehood is loud let me name it plainly, do my own part, and leave its ending with You.",
            "bn": "আয়াতটি দোয়ার শব্দ জুগিয়ে দেয়, তবে সেভাবেই বলা দরকার, সুন্নাহর দোয়া বলে চালানো যাবে না, কারণ এমন শব্দ কোনো হাদিসে বাঁধা নেই। হে আল্লাহ, আপনি ফাসাদ সৃষ্টিকারীদের কাজ সুফলা করেন না, আমার কাজকে সেই দলে ফেলবেন না। আমি যা গড়ি তা মজবুত করে দিন, আমার নিয়ত আপনার সন্তুষ্টির দিকে ধরে রাখুন, আর মিথ্যা যখন হইচই ফেলে দেয় তখন তার নাম ধরে বলার তাওফীক দিন, নিজের ভাগের কাজটুকু করতে দিন, আর তার শেষটা আপনার হাতেই ছেড়ে রাখতে দিন।"
          },
          {
            "en": "Four questions to carry away. What have I been trying to bring down by my own strength that Musa would have named and then handed over? Is there anything in my work I would rather Allah did not examine closely, and how long have I known about it? When falsehood is visibly succeeding, does my confidence in the promise sag, and what does that tell me about where I think outcomes are decided? And which of my present efforts would still stand if everything untrue in it were removed?",
            "bn": "সঙ্গে নিয়ে যাওয়ার মতো চারটি প্রশ্ন। কোন জিনিসটা আমি নিজের জোরে ফেলে দিতে চাইছি, যেটার নাম মূসা (আঃ) বলে দিয়ে বাকিটা ছেড়ে দিতেন? আমার কাজের ভেতরে এমন কিছু কি আছে, যেদিকে আল্লাহ খুঁটিয়ে না তাকালেই আমি স্বস্তি পেতাম, আর কতদিন ধরে আমি তা জানি? মিথ্যা যখন চোখের সামনে জিতে যাচ্ছে, তখন কি ওয়াদার উপর আমার ভরসা নেমে যায়, আর তাতে বোঝা যায় ফলাফল কোথায় ঠিক হয় বলে আমি ভাবি? আর আমার এখনকার কাজগুলোর কোনটা তখনো দাঁড়িয়ে থাকত, যদি তার ভেতরের সব মিথ্যা বের করে নেওয়া হতো?"
          }
        ]
      }
    ]
  },
  "10:83": {
    "sections": [
      {
        "h": {
          "en": "A Short List After Proofs",
          "bn": "এত প্রমাণের পর ছোট্ট তালিকা"
        },
        "p": [
          {
            "en": "The magicians have thrown, and Musa (AS) has told them that Allah will bring their work to nothing and establish the truth by His words, even if the criminals dislike it (10:81 and 10:82). The next verse opens with fa, and so, and gives the outcome as a count: fa-ma amana li-Musa illa dhurriyyatun min qawmihi, none believed Musa except a dhurriyya of his people. At-Tabari, al-Baghawi and the Muyassar add: this despite the proofs and signs he had brought them.",
            "bn": "যাদুকরেরা তাদের জিনিস ছুড়ে দিয়েছে। মূসা (আঃ) তাদের জানিয়ে দিয়েছেন, আল্লাহ তাদের কারসাজি ব্যর্থ করে দেবেন আর নিজের বাণী দিয়ে সত্যকে প্রতিষ্ঠিত করবেন, অপরাধীরা তা যতই অপছন্দ করুক (১০:৮১ ও ১০:৮২)। পরের আয়াত শুরু হয় ‘ফা’ দিয়ে, অর্থাৎ অতঃপর, আর ফলাফলটা জানায় একটা হিসাবের আকারে: ফামা আমানা লিমূসা ইল্লা যুররিয়্যাতুম মিন কাওমিহী, তার সম্প্রদায়ের একটি যুররিয়্যা ছাড়া কেউ মূসার উপর ঈমান আনেনি। তাবারী, বাগাভী ও মুয়াসসার জুড়ে দেন: এত প্রমাণ আর নিদর্শন নিয়ে আসার পরও এই অবস্থা।"
          },
          {
            "en": "Three phrases in it are read in more than one way: what dhurriyya means, whose people his refers to, and whose chiefs their refers to. Behind all three stands a picture every source shares. These believers believed while afraid, ala khawf, afraid of Pharaoh and of the chiefs, that he would put them to trial. It closes on Pharaoh himself: high in the land, and one of the musrifin, those who go past the limit.",
            "bn": "আয়াতের তিনটি শব্দগুচ্ছ একাধিকভাবে পড়া হয়েছে: যুররিয়্যা মানে কী, ‘তার সম্প্রদায়’ বলতে কার সম্প্রদায়, আর ‘তাদের সর্দার’ বলতে কাদের সর্দার। তিনটির পেছনেই একটা ছবি আছে, যা নিয়ে কোনো সূত্রের দ্বিমত নেই। এই মুমিনেরা ঈমান এনেছিলেন ভয়ের মধ্যে, আলা খাওফ। ভয় ছিল ফেরাউনের, সর্দারদের, আর এই আশঙ্কার যে সে তাদের ফিতনায় ফেলবে। শেষটা ফেরাউনকে নিয়েই: সে দেশে উদ্ধত, আর সে মুসরিফীনদের একজন, অর্থাৎ যারা সীমা ছাড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Few, Sons, or Young Ones",
          "bn": "অল্প, সন্তান, না তরুণ"
        },
        "p": [
          {
            "en": "At-Tabari lays out the readings of dhurriyya one by one. A first group took it here to mean the few. He relays it from Qatada, who said that Ibn Abbas used to say: al-dhurriyya, the few; and from ad-Dahhak, who said the same and cited 6:133, just as He produced you from the dhurriyya of another people. On this reading the word measures how many believed, not how old they were.",
            "bn": "যুররিয়্যা শব্দের ব্যাখ্যাগুলো তাবারী একটা একটা করে সাজান। প্রথম দলের মতে এখানে এর মানে অল্প কয়েকজন। তিনি এটি আনেন কাতাদা থেকে, যিনি বলেছেন, ইবন আব্বাস (রাঃ) বলতেন: যুররিয়্যা মানে অল্প। দাহহাকও একই কথা বলেছেন এবং দলিল দিয়েছেন ৬:১৩৩ আয়াত দিয়ে, যেখানে আছে: যেমন তিনি তোমাদের সৃষ্টি করেছেন অন্য এক সম্প্রদায়ের যুররিয়্যা থেকে। এই পাঠে শব্দটা মাপছে কতজন ঈমান এনেছিল, তাদের বয়স কত ছিল তা নয়।"
          },
          {
            "en": "A second group, led by Mujahid, read it as the offspring of those to whom Musa (AS) was sent: over the long stretch of time the fathers died and the sons remained, and it was the sons who believed. At-Tabari carries this from Mujahid through several chains, and from al-A'mash in nearly the same words. Al-Qurtubi gives it from Mujahid as well and notes that it was at-Tabari's choice. Ibn Kathir and as-Sa'di gloss the word as shabab, young people.",
            "bn": "দ্বিতীয় দল, যাদের প্রথম নাম মুজাহিদ, শব্দটাকে পড়েছেন যাদের কাছে মূসা (আঃ) প্রেরিত হয়েছিলেন তাদের সন্তান হিসেবে। দীর্ঘ সময় পেরিয়ে যায়, বাবারা মারা যায়, ছেলেরা থেকে যায়। ঈমান এনেছিল সেই ছেলেরাই। তাবারী এ কথা মুজাহিদ থেকে কয়েকটি সনদে বর্ণনা করেন, আর আ'মাশ থেকেও প্রায় একই ভাষায়। কুরতুবীও মুজাহিদ থেকে এটি আনেন এবং উল্লেখ করেন যে তাবারী এ মতটাই গ্রহণ করেছেন। ইবন কাসীর ও সা'দী শব্দটার অর্থ দেন সোজা কথায়: শাবাব, অর্থাৎ তরুণেরা।"
          },
          {
            "en": "A third explanation is about lineage. Al-Qurtubi and al-Baghawi both quote al-Farra': they were called dhurriyya because their fathers were Copts and their mothers from the Children of Israel, just as the sons of Persians who settled in Yemen were called al-Abna', the Sons, because their mothers were of another stock. At-Tabari, giving it without a name, replies that in Arabic dhurriyya means a person's descendants through men and women alike, citing 17:3 and the list in 6:84 and 6:85, which he counts as the progeny of Ibrahim (AS).",
            "bn": "তৃতীয় ব্যাখ্যাটা বংশধারা নিয়ে। কুরতুবী ও বাগাভী দুজনেই ফাররার কথা উদ্ধৃত করেন। তাঁর মতে, এদের যুররিয়্যা বলা হয়েছে কারণ এদের বাবারা ছিল কিবতী আর মায়েরা বনী ইসরাঈলের। ইয়েমেনে গিয়ে বসতি গড়া পারসিকদের সন্তানদের যেমন ‘আল-আবনা’, মানে ‘ছেলেরা’ বলা হতো, কারণ তাদের মায়েরা ছিল অন্য জাতির। তাবারী কারও নাম না নিয়ে মতটা উল্লেখ করে জবাব দেন: আরবদের ভাষায় যুররিয়্যা মানে পুরুষ ও নারী দুই দিক দিয়েই কারও বংশধর। দলিল হিসেবে তিনি আনেন ১৭:৩ আয়াত, আর ৬:৮৪ ও ৬:৮৫ আয়াতের তালিকা, যাকে তিনি ইবরাহীম (আঃ)-এর বংশধর বলে গণ্য করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "His People, or Pharaoh's",
          "bn": "তাঁর সম্প্রদায়, নাকি ফেরাউনের"
        },
        "p": [
          {
            "en": "The pronoun in qawmihi, his people, divides the commentators, as al-Baghawi notes. Some return it to Musa (AS), so that the believers were from the Children of Israel. This is Mujahid's reading, and at-Tabari also relays it from Ibn Abbas through Ali ibn Abi Talha: of his people, meaning the Children of Israel. Al-Qurtubi opens by saying the pronoun refers to Musa. The Muyassar and as-Sa'di both write of the Children of Israel without further discussion.",
            "bn": "কাওমিহী, অর্থাৎ ‘তার সম্প্রদায়’ শব্দের সর্বনামটা নিয়ে তাফসীরকারেরা দুই ভাগ, বাগাভীও তা উল্লেখ করেন। একপক্ষ সর্বনামটাকে মূসা (আঃ)-এর দিকে ফেরায়। তাহলে ঈমান আনা লোকেরা ছিল বনী ইসরাঈলের। এটা মুজাহিদের পাঠ। তাবারী আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকেও এটি আনেন: তার সম্প্রদায় মানে বনী ইসরাঈল। কুরতুবী শুরুতেই বলে দেন, সর্বনামটা মূসার দিকে ফিরেছে। মুয়াসসার আর সা'দী দুজনেই কোনো আলোচনা ছাড়া লেখেন: বনী ইসরাঈলের মধ্য থেকে।"
          },
          {
            "en": "The other side returns it to Pharaoh. At-Tabari and Ibn Kathir carry, from Ibn Abbas through the line of al-Awfi, that the dhurriyya who believed were a few people other than the Children of Israel, from Pharaoh's people: Pharaoh's wife, the believer of Pharaoh's family, Pharaoh's treasurer and the treasurer's wife. Al-Baghawi's version, through Atiyya, adds Pharaoh's hairdresser; al-Qurtubi's adds the hairdresser of Pharaoh's daughter. Two of those named have verses of their own: the believing man of Pharaoh's family in 40:28, and Pharaoh's wife in 66:11.",
            "bn": "অন্য পক্ষ সর্বনামটাকে ফেরায় ফেরাউনের দিকে। তাবারী ও ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন: যে যুররিয়্যা মূসার উপর ঈমান এনেছিল, তারা বনী ইসরাঈলের বাইরের অল্প কিছু মানুষ, ফেরাউনের সম্প্রদায়ের লোক। তাদের মধ্যে ছিলেন ফেরাউনের স্ত্রী, ফেরাউন-পরিবারের সেই মুমিন, ফেরাউনের কোষাধ্যক্ষ আর কোষাধ্যক্ষের স্ত্রী। আতিয়্যার সূত্রে বাগাভীর বর্ণনায় যোগ হয়েছে ফেরাউনের কেশসজ্জাকারিণী। কুরতুবীর বর্ণনায় আছে ফেরাউনের মেয়ের কেশসজ্জাকারিণী। এই নামগুলোর দুজনের কথা কুরআনে আলাদা আয়াতেই আছে: ফেরাউন-পরিবারের মুমিন লোকটি ৪০:২৮ আয়াতে, আর ফেরাউনের স্ত্রী ৬৬:১১ আয়াতে।"
          },
          {
            "en": "At-Tabari himself notes that another report from Ibn Abbas points the opposite way. Al-Baghawi adds another narration from Ibn Abbas, that they were seventy thousand households of Copts from Pharaoh's family whose mothers were Israelites, so that a man followed his mother and her brothers. He also gives, unattributed, that they were boys whom Israelite mothers had handed to Coptic women to escape Pharaoh's killing, and who submitted on the day the magicians were overcome.",
            "bn": "তাবারী নিজেই উল্লেখ করেন, ইবন আব্বাস (রাঃ) থেকে আসা আরেকটি বর্ণনা উল্টো দিকে ইঙ্গিত করে। বাগাভী ইবন আব্বাস (রাঃ) থেকে আরেকটি বর্ণনা যোগ করেন। তাতে আছে, এরা ছিল ফেরাউন-গোষ্ঠীর কিবতীদের সত্তর হাজার পরিবার, যাদের মায়েরা ছিল ইসরাঈলী, ফলে লোকে মা আর মামাদের পথ ধরেছিল। কারও নাম না নিয়ে তিনি আরেকটি মতও দেন। ফেরাউনের হত্যাযজ্ঞ থেকে বাঁচাতে ইসরাঈলী মায়েরা নিজেদের ছেলেদের কিবতী নারীদের হাতে তুলে দিত। সেই ছেলেরা কিবতীদের মাঝে বড় হয়, আর যেদিন যাদুকরেরা পরাজিত হলো, সেদিন তারা ইসলাম গ্রহণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Nearer Name, the Known Faith",
          "bn": "নিকটের নাম, জানা ঈমান"
        },
        "p": [
          {
            "en": "At-Tabari prefers Mujahid's reading: these were descendants of the people to whom Musa (AS) was sent, whose fathers died before acknowledging his prophethood. His first reason is nearness. No one but Musa has been named in this verse, so the pronoun belongs to the nearer name rather than the distant name, unless a report or an argument shows otherwise. His second reason lies in the wording: had his people meant Pharaoh's, the verse would have said for fear of him, not for fear of Pharaoh.",
            "bn": "তাবারী মুজাহিদের পাঠটাই বেছে নেন: এরা সেই লোকদের বংশধর, যাদের কাছে মূসা (আঃ) প্রেরিত হয়েছিলেন এবং যাদের বাবারা তাঁর নবুওয়াত স্বীকার করার আগেই মারা গিয়েছিল। তাঁর প্রথম যুক্তি নৈকট্য। এ আয়াতে মূসা ছাড়া আর কারও নাম আসেনি। তাই কোনো বর্ণনা বা যুক্তি উল্টো কিছু না দেখালে সর্বনামটা কাছের নামের দিকেই ফিরবে, দূরের নামের দিকে নয়। দ্বিতীয় যুক্তি আয়াতের শব্দেই। ‘তার সম্প্রদায়’ বলতে ফেরাউনের সম্প্রদায় বোঝালে আয়াত বলত ‘তার ভয়ে’, ‘ফেরাউনের ভয়ে’ বলত না।"
          },
          {
            "en": "Ibn Kathir records that choice and answers it: fi hadha nazar, this needs looking into. It is well known, he says, that the Children of Israel all believed in Musa (AS) and were glad of him, since they knew his description from their earlier books, and he cites their complaint in 7:129: we were harmed before you came to us and after. Among them, he adds, no one was feared to be turned from faith except Qarun, who was of Musa's people (28:76) but leaned towards Pharaoh.",
            "bn": "ইবন কাসীর এই বাছাইয়ের কথা উল্লেখ করে তার জবাব দেন: ফী হাযা নাযার, অর্থাৎ এ কথা ভেবে দেখার মতো। তিনি বলেন, সবার জানা যে বনী ইসরাঈলের সবাই মূসা (আঃ)-এর উপর ঈমান এনেছিল এবং তাঁকে পেয়ে খুশি হয়েছিল। আগের কিতাবগুলো থেকে তারা তাঁর বিবরণ জানত। প্রমাণ হিসেবে তিনি আনেন ৭:১২৯ আয়াতে তাদের অভিযোগ: তুমি আসার আগেও আমাদের কষ্ট দেওয়া হয়েছে, আসার পরেও। তিনি আরও বলেন, তাদের মধ্যে ঈমান থেকে ফিরিয়ে নেওয়ার আশঙ্কা ছিল কেবল কারূনকে নিয়ে। সে ছিল মূসার সম্প্রদায়েরই লোক (২৮:৭৬), কিন্তু ঝুঁকে ছিল ফেরাউনের দিকে।"
          },
          {
            "en": "The abridged English edition of Ibn Kathir heads the passage: only a few youth from Pharaoh's people believed in Musa. Al-Qurtubi offers a way to hold both readings together. On al-Farra's explanation, he says, the pronoun goes back to Musa (AS) through kinship on the mothers' side, and to Pharaoh if they are counted as Copts. The question stays open, and this article leaves it open. Either way, both readings keep what the verse wants seen: the believers were few, they were afraid, and the fear came from power.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই অংশের শিরোনাম দিয়েছে: ফেরাউনের সম্প্রদায়ের অল্প কিছু তরুণই কেবল মূসার উপর ঈমান এনেছিল। কুরতুবী দুই পাঠকে একসঙ্গে ধরার একটা পথ দেখান। তিনি বলেন, ফাররার ব্যাখ্যা মানলে মায়ের দিকের আত্মীয়তার সূত্রে সর্বনামটা মূসা (আঃ)-এর দিকে ফেরে, আর তাদের কিবতী ধরলে ফেরে ফেরাউনের দিকে। প্রশ্নটা খোলাই থেকে যায়, এ লেখাও তা খোলা রাখছে। যে পাঠই নিন, আয়াত যা দেখাতে চায় তা দুই পাঠেই থাকে: মুমিনেরা ছিল অল্প, তারা ছিল ভীত, আর ভয়টা আসছিল ক্ষমতার দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Chiefs, Not His",
          "bn": "‘তাদের’ সর্দার, ‘তার’ নয়"
        },
        "p": [
          {
            "en": "The second pronoun is stranger. The verse says Pharaoh wa-mala'ihim, and their chiefs, not wa-mala'ihi, and his chiefs. At-Tabari glosses al-mala' as al-ashraf, the notables. Al-Qurtubi lists six answers to the plural. A tyrant is spoken of as a group; or naming Pharaoh brings to mind those with him, one of al-Farra's two views; or the whole party is called Pharaoh, as a tribe is called Thamud; or the word Al, family, is understood before Pharaoh, as in ask the town in 12:82, al-Farra's second view.",
            "bn": "দ্বিতীয় সর্বনামটা আরও অদ্ভুত। আয়াত বলছে ফেরাউন ওয়া মালাইহিম, ‘এবং তাদের সর্দারেরা’। বলেনি ওয়া মালাইহী, ‘এবং তার সর্দারেরা’। তাবারী মালা শব্দের অর্থ দেন আশরাফ, অর্থাৎ গণ্যমান্য লোকেরা। বহুবচনের এই সর্বনামের ছয়টি ব্যাখ্যা কুরতুবী তালিকা করে দেন। এক, দোর্দণ্ড শাসকের কথা বলা হয় দলের মতো করে। দুই, ফেরাউনের নাম এলেই তার সঙ্গের লোকদের কথা মনে আসে, এটা ফাররার দুই মতের একটি। তিন, গোটা দলটাকেই ফেরাউন বলা হয়েছে, যেমন একটা গোত্রকে বলা হয় সামূদ। চার, ফেরাউনের আগে ‘আল’, অর্থাৎ পরিবার শব্দটা উহ্য, যেমন ১২:৮২ আয়াতে ‘জনপদকে জিজ্ঞেস করুন’। এটা ফাররার দ্বিতীয় মত।"
          },
          {
            "en": "Al-Qurtubi notes that on the view of Sibawayh and al-Khalil this fourth answer is a mistake. The fifth is al-Akhfash's: the pronoun returns to the dhurriyya, meaning the chiefs of the young believers' own people, and al-Qurtubi says this was at-Tabari's choice. The sixth returns it to qawmihi, and he quotes an-Nahhas calling it the most eloquent of them. At-Tabari gives his reason: among the descendants of that generation were some whose fathers were Copts and mothers Israelites, and such men sided with Pharaoh against Musa (AS).",
            "bn": "কুরতুবী জানান, সিবাওয়াইহ ও খলীলের মতে এই চতুর্থ ব্যাখ্যা ভুল। পঞ্চমটি আখফাশের: সর্বনামটা ফিরেছে যুররিয়্যার দিকে, অর্থাৎ ঈমান আনা তরুণদের নিজেদের সম্প্রদায়ের সর্দার। কুরতুবী বলেন, তাবারী এটাই গ্রহণ করেছেন। ষষ্ঠ ব্যাখ্যায় সর্বনাম ফিরেছে কাওমিহী-র দিকে, আর কুরতুবী নাহহাসের কথা উদ্ধৃত করেন যে এটাই সবচেয়ে অলংকারপূর্ণ। তাবারী নিজের কারণটাও বলেন। মূসা (আঃ) যে প্রজন্মের কাছে প্রেরিত হয়েছিলেন, তাদের বংশধরদের মধ্যে কারও কারও বাবা ছিল কিবতী আর মা ইসরাঈলী। এমন লোকেরা মূসার বিরুদ্ধে ফেরাউনের পক্ষে ছিল।"
          },
          {
            "en": "Ibn Kathir reads it the same way, the notables of their people, and calls the view that returns it to Pharaoh far-fetched, though he notes that at-Tabari reports it from some grammarians. Al-Baghawi lists the elided-family reading, the king-and-his-retinue reading and the chiefs of the dhurriyya, adding that those chiefs were of Pharaoh's people. The verb yaftinahum, that he would try them, is singular; at-Tabari and al-Baghawi explain that it speaks of Pharaoh, his people being on his way.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন: তাদের সম্প্রদায়ের গণ্যমান্যরা। সর্বনামটাকে ফেরাউনের দিকে ফেরানোর মতকে তিনি দূরবর্তী বলেন, যদিও স্বীকার করেন যে তাবারী কয়েকজন ব্যাকরণবিদ থেকে তা বর্ণনা করেছেন। বাগাভী তিনটি মত গুনিয়ে দেন: উহ্য ‘আল’, রাজা ও তার সঙ্গীসাথী, আর যুররিয়্যার সর্দার। শেষটার সঙ্গে তিনি যোগ করেন, সেই সর্দারেরা ছিল ফেরাউনের সম্প্রদায়ের। ইয়াফতিনাহুম, ‘সে তাদের ফিতনায় ফেলবে’, ক্রিয়াটি একবচন। তাবারী ও বাগাভী ব্যাখ্যা দেন, এতে ফেরাউনের কথা বলা হয়েছে, কারণ তার সম্প্রদায় তারই পথে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Believing With Shaking Hands",
          "bn": "কাঁপা হাতে ঈমান"
        },
        "p": [
          {
            "en": "Ala khawf: in a state of fear. The fear had a precise object, an yaftinahum, that he would put them to fitna. At-Tabari explains it: that he would try them with punishment so as to bar them from their religion and drive them to abandon their faith and disbelieve in Allah. Al-Qurtubi says to turn them from their religion by punishments; Ibn Kathir, to return them to the unbelief they had been in. The threat was not pain alone. It was pain used to unmake their faith.",
            "bn": "আলা খাওফ: ভীত অবস্থায়। ভয়টার একটা নির্দিষ্ট লক্ষ্য ছিল: আঁই ইয়াফতিনাহুম, পাছে সে তাদের ফিতনায় ফেলে। তাবারী এর ব্যাখ্যা দেন এভাবে: শাস্তি দিয়ে পরীক্ষায় ফেলবে, যাতে তাদের দ্বীন থেকে আটকে দিতে পারে, ঈমান ছেড়ে আল্লাহকে অস্বীকার করতে বাধ্য করতে পারে। কুরতুবী বলেন, শাস্তি দিয়ে দ্বীন থেকে সরিয়ে দেবে। ইবন কাসীর বলেন, আগে যে কুফরে ছিল সেখানে ফিরিয়ে নেবে। হুমকিটা তাই শুধু কষ্টের ছিল না। কষ্টকে কাজে লাগানো হচ্ছিল ঈমান ভেঙে দেওয়ার হাতিয়ার হিসেবে।"
          },
          {
            "en": "As-Sa'di reads the scene from the inside. They were young people of the Children of Israel, he says, who bore the fear with patience, sabaru ala al-khawf, because faith had settled firmly in their hearts. The verse does not praise them for being unafraid. It records that they were afraid and believed regardless. In this account, faith is not the absence of fear. It is the refusal to let fear decide.",
            "bn": "সা'দী দৃশ্যটা দেখেন ভেতর থেকে। তিনি বলেন, এরা ছিল বনী ইসরাঈলের তরুণ, যারা ভয়ের মধ্যে সবর করেছিল, সাবারূ আলাল খাওফ, কারণ তাদের অন্তরে ঈমান শক্ত হয়ে বসে গিয়েছিল। আয়াত তাদের নির্ভীক বলে প্রশংসা করছে না। জানাচ্ছে, তারা ভয় পেয়েছিল, তবু ঈমান এনেছিল। এখানে ঈমান মানে ভয় না থাকা নয়। ঈমান মানে ভয়কে সিদ্ধান্ত নিতে না দেওয়া।"
          },
          {
            "en": "The next two verses show what was done with that fear. Musa (AS) tells them in 10:84: if you have believed in Allah, then rely on Him, if you are Muslims. They answer in 10:85: upon Allah we rely; our Lord, do not make us a fitna for the wrongdoing people. The word they feared in this verse is the word they carry to Allah two verses later. They named it in a prayer and placed it in His hands.",
            "bn": "পরের দুই আয়াতে দেখা যায়, সেই ভয় নিয়ে তারা কী করেছিল। ১০:৮৪ আয়াতে মূসা (আঃ) তাদের বলেন: তোমরা যদি আল্লাহর উপর ঈমান এনে থাকো, তবে তাঁরই উপর ভরসা করো, যদি তোমরা মুসলিম হও। ১০:৮৫ আয়াতে তারা জবাব দেয়: আমরা আল্লাহর উপরই ভরসা করলাম। হে আমাদের রব, আমাদের যালিম সম্প্রদায়ের জন্য ফিতনা বানিয়ো না। এ আয়াতে যে শব্দটা ছিল তাদের ভয়ের নাম, দুই আয়াত পরে সেই শব্দটাই তারা দোয়া হয়ে আল্লাহর কাছে নিয়ে যায়। দোয়ায় বিপদের নাম নিয়েছে, তারপর তাঁর হাতে সঁপে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Young Answered",
          "bn": "তরুণেরাই কেন সাড়া দিল"
        },
        "p": [
          {
            "en": "As-Sa'di asks why it was the young who believed, and answers with his usual caution, wallahu a'lam. The wisdom, he suggests, is that the young are more receptive to the truth and quicker to submit to it, unlike the old and those raised on disbelief, who are further from the truth because of the false beliefs that have settled in their hearts. He says further, not unreachable. It is his reflection, not a narration.",
            "bn": "সা'দী প্রশ্ন তোলেন, ঈমান আনল তরুণেরাই কেন। জবাব দেন তাঁর স্বভাবসুলভ সাবধানতায়, ওয়াল্লাহু আ'লাম বলে। তাঁর ধারণায় এর হিকমত হলো, তরুণেরা সত্যকে সহজে গ্রহণ করে, দ্রুত মেনে নেয়। বৃদ্ধ আর কুফরের মধ্যে বেড়ে ওঠা লোকেরা তেমন নয়। অন্তরে বহুদিন ধরে জমে থাকা ভ্রান্ত বিশ্বাসের কারণে সত্য থেকে তারা বেশি দূরে। তিনি বলেন ‘বেশি দূরে’, নাগালের বাইরে বলেন না। এটা তাঁর নিজের ভাবনা, কোনো বর্ণনা নয়।"
          },
          {
            "en": "The Qur'an says something similar of another group, though no commentator here links them: of the people of the cave it says, they were youths who believed in their Lord, and We increased them in guidance (18:13). None of the tafsirs read for this verse attaches a hadith to it, and none gives an occasion of revelation. What they share is the scene itself: a handful, few or young or both, choosing faith in the shadow of a throne.",
            "bn": "কুরআন আরেক দলের ব্যাপারেও এমন কথা বলে, যদিও এখানকার কোনো তাফসীরকার এ দুটি মেলাননি। গুহাবাসীদের সম্পর্কে বলা হয়েছে: তারা ছিল কয়েকজন যুবক, যারা তাদের রবের উপর ঈমান এনেছিল, আর আমি তাদের হিদায়াত বাড়িয়ে দিয়েছিলাম (১৮:১৩)। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও দেয়নি। দুই জায়গায় মিল দৃশ্যটাতেই: অল্প কয়েকজন, সংখ্যায় কম বা বয়সে তরুণ কিংবা দুটোই, এক সিংহাসনের ছায়ায় দাঁড়িয়ে ঈমান বেছে নিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lofty in the Land",
          "bn": "দেশে উঁচু আসনে"
        },
        "p": [
          {
            "en": "The verse closes by explaining the fear: wa inna Fir'awna la-'alin fi al-ard, Pharaoh was lofty in the land. At-Tabari: a tyrant, arrogant against Allah in His earth. Al-Qurtubi: overbearing and proud. As-Sa'di gives the practical meaning: he held force and domination there, so it was only fitting that they feared his assault. Their fear was not cowardice but an accurate reading of what Pharaoh could do.",
            "bn": "আয়াতের শেষ অংশ ভয়ের কারণটা বুঝিয়ে দেয়: ওয়া ইন্না ফিরআউনা লাআলিন ফিল আরদ, ফেরাউন দেশে ছিল উঁচু আসনে। তাবারী বলেন: আল্লাহর জমিনে আল্লাহর বিরুদ্ধে অহংকারী এক জালিম শাসক। কুরতুবী বলেন: উদ্ধত, অহংকারী। সা'দী বাস্তব অর্থটা ধরিয়ে দেন: সেখানে তার হাতে ছিল দাপট আর আধিপত্য, তাই তার আক্রমণের ভয় পাওয়াই ছিল স্বাভাবিক। তাদের ভয় কাপুরুষতা ছিল না। ফেরাউন কী করতে পারে, সেটাই তারা ঠিকঠাক বুঝেছিল।"
          },
          {
            "en": "Then wa innahu la-mina al-musrifin, and he was of those who go past the limit. At-Tabari spells the limit out: his unbelief in Allah, his denial of Allah's oneness, his claim to divinity for himself and his shedding of blood without right. Al-Qurtubi and al-Baghawi put it in one line: he was a servant who claimed lordship. As-Sa'di says past the limit in oppression and aggression. 28:4 says of the same man, with the same root, that he exalted himself in the land and was of the corrupters.",
            "bn": "তারপর: ওয়া ইন্নাহু লামিনাল মুসরিফীন, আর সে ছিল সীমা ছাড়িয়ে যাওয়া লোকদের একজন। সীমাটা কী, তাবারী খুলে বলেন: আল্লাহকে অস্বীকার, তাঁর একত্ব অস্বীকার, নিজের জন্য উলূহিয়্যাতের দাবি, আর অন্যায়ভাবে রক্তপাত। কুরতুবী ও বাগাভী এক বাক্যে বলেন: সে ছিল এক বান্দা, অথচ রুবূবিয়্যাতের দাবি করেছিল। সা'দী বলেন, জুলুম আর সীমালঙ্ঘনে সে মাত্রা ছাড়িয়েছিল। ২৮:৪ আয়াত একই লোকের ব্যাপারে, একই ধাতুর শব্দে বলে: সে দেশে উদ্ধত হয়ে উঠেছিল, আর সে ছিল বিপর্যয় সৃষ্টিকারীদের একজন।"
          },
          {
            "en": "This verse describes one tyrant, his chiefs and a frightened few in Egypt long ago, exactly as the text describes them. It licenses nothing against any living person or community: not against Copts or Egyptians, not against the Children of Israel, and not the habit of calling whoever one dislikes a Pharaoh. What it leaves the reader is a question about himself. Do I believe while afraid, or wait to feel safe? And where I hold power over others, am I drifting towards lofty in the land?",
            "bn": "এ আয়াত বহুকাল আগের মিসরের এক জালিম শাসক, তার সর্দারদের আর ভয়ে কাঁপা অল্প কয়েকজন মুমিনের কথা বলে, ঠিক যেভাবে কুরআন তাদের বর্ণনা দিয়েছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কিবতী বা মিসরীয়দের বিরুদ্ধে নয়, বনী ইসরাঈলের বিরুদ্ধে নয়। অপছন্দের যে কাউকে ফেরাউন বলে ডাকার অভ্যাসকেও এটা সমর্থন করে না। পাঠকের জন্য আয়াত রেখে যায় নিজেকে নিয়ে একটা প্রশ্ন। ভয় থাকতেই কি আমি ঈমানের পথে পা বাড়াই, নাকি নিরাপদ বোধ করার অপেক্ষায় থাকি? আর যেখানে অন্যের উপর আমার ক্ষমতা আছে, সেখানে কি আমি ধীরে ধীরে দেশে উঁচু হয়ে বসার দিকে এগোচ্ছি?"
          }
        ]
      }
    ]
  },
  "10:87": {
    "sections": [
      {
        "h": {
          "en": "Houses Before the Sea",
          "bn": "সমুদ্রের আগে ঘরের হুকুম"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and its Musa (AS) passage runs from 10:75 to 10:93. By 10:83 the tally is bleak: nobody believed him except a few youths of his own people, and they believed in fear of Pharaoh and his chiefs. In 10:84 Musa tells them to rely on Allah, and in 10:85 they answer with a prayer not to be made a trial for the wrongdoing people. Our verse arrives next, as revelation.",
            "bn": "সূরা ইউনুস মক্কী, আর এর মূসা (আ)-এর অংশটি চলে ১০:৭৫ থেকে ১০:৯৩ পর্যন্ত। ১০:৮৩ আয়াতে হিসাবটা করুণ: নিজের জাতির গুটিকয় তরুণ ছাড়া কেউ তাঁর উপর ঈমান আনেনি, আর তারাও ঈমান এনেছে ফেরাউন ও তার প্রধানদের ভয় বুকে নিয়ে। ১০:৮৪ আয়াতে মূসা তাদের বলেন, আল্লাহর উপরই ভরসা কর। ১০:৮৫ আয়াতে তারা জবাব দেয় দোয়া দিয়ে: আমাদের জালিম জাতির পরীক্ষার পাত্র বানাবেন না। এরপরই আসে আমাদের আয়াত, ওহি হয়ে।"
          },
          {
            "en": "What follows is the rescue. 10:88 is Musa's supplication against the splendour and wealth given to Pharaoh and his establishment, 10:89 tells both brothers their supplication has been answered, and 10:90 opens the sea. So the instruction about houses sits between a hunted community and its deliverance. None of the seven commentaries consulted reports an occasion of revelation, which is usual for a Makkan narrative passage. The placement is the context, and the placement is a siege.",
            "bn": "এরপর আসে উদ্ধার। ১০:৮৮ আয়াতে মূসা দু'আ করেন ফেরাউন আর তার প্রধানদের চাকচিক্য ও সম্পদের বিরুদ্ধে। ১০:৮৯ আয়াতে দুই ভাইকে জানানো হয়, তাঁদের দু'আ কবুল হয়েছে। ১০:৯০ আয়াতে সমুদ্র ফাঁক হয়ে যায়। অর্থাৎ ঘর নিয়ে হুকুমটা বসে আছে শিকার হয়ে পড়া একটা জাতি আর তার মুক্তির ঠিক মাঝখানে। দেখা সাতটি তাফসীরের একটিও কোনো শানে নুযূল জানায় না, মাক্কী কাহিনী অংশে যা সাধারণ। আয়াতের অবস্থানটাই তার প্রেক্ষাপট, আর সেই অবস্থান হল অবরোধ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dual, a Plural, a Single",
          "bn": "দ্বিবচন, বহুবচন, তারপর একবচন"
        },
        "p": [
          {
            "en": "The verse runs to 16 Arabic words in the text of surah Yunus, with one pause mark printed in the line and not counted among them. The verb at its centre is tabawwa'a, and at-Tabari and al-Baghawi both gloss it with the plainest word available, ittakhidha, take or acquire. At-Tabari gives the idiom whole: tabawwa'a fulanun li-nafsihi baytan, so-and-so took a house for himself. The sense is acquiring a place, not raising a wall.",
            "bn": "সূরা ইউনুসের পাঠে আয়াতটি ১৬টি আরবি শব্দের, আর লাইনে ছাপা একটি ওয়াকফ চিহ্ন এই গোনার বাইরে। আয়াতের কেন্দ্রে যে ক্রিয়া, সেটি তাবাওওয়াআ। তাবারী আর বাগাবী দুজনেই এর অর্থ করেন সবচেয়ে সাদামাটা শব্দ দিয়ে, ইত্তাখাযা, অর্থাৎ গ্রহণ করা, নিজের করে নেওয়া। তাবারী গোটা বাগ্‌ধারাটাই তুলে দেন: তাবাওওয়াআ ফুলানুন লিনাফসিহি বায়তান, অমুক নিজের জন্য ঘর নিল। কথাটা জায়গা হাতে নেওয়ার, দেয়াল তোলার নয়।"
          },
          {
            "en": "Al-Qurtubi adds the shade the plain gloss loses. Al-mubawwa', he says, is al-manzil al-malzum, the lodging a person is fixed to. As a witness he cites the warning confirmed at Sahih al-Bukhari 110 from Abu Hurayrah (RA): whoever tells a lie against me intentionally, let him occupy his seat in Hell-fire. The verb is not about shelter for a night but about settling and staying, strange to command a people whose hope was to leave.",
            "bn": "সাদামাটা অর্থে যে সূক্ষ্ম ভাবটুকু হারিয়ে যায়, কুরতুবী সেটা জুড়ে দেন। তিনি বলেন, আল-মুবাওওয়া মানে আল-মানযিলুল মালযূম, যে ঠাঁইয়ে মানুষ বাঁধা পড়ে থাকে। সাক্ষী হিসেবে তিনি আনেন সেই সতর্কবাণী, যা সহীহ বুখারীর ১১০ নম্বর হাদিসে আবূ হুরায়রা (রাঃ) থেকে প্রমাণিত: যে ইচ্ছা করে আমার নামে মিথ্যা বলে, সে যেন জাহান্নামে নিজের ঠিকানা বানিয়ে নেয়। অর্থাৎ ক্রিয়াটা এক রাতের আশ্রয়ের কথা বলে না, বলে থিতু হয়ে থেকে যাওয়ার কথা। যে জাতির আশাই ছিল চলে যাওয়া, তাদের এ হুকুম দেওয়াটা অদ্ভুত।"
          },
          {
            "en": "Then the address shifts three times inside one sentence. Tabawwa'a is dual, spoken to Musa and his brother alone. Waj'alu and aqimu are plural, spoken past the two of them to the whole community. Bashshir at the close is singular. At-Tabari and al-Baghawi read that last imperative as addressed to Muhammad ﷺ; al-Qurtubi records the difference and holds Musa (AS) the more apparent addressee, told to announce to Bani Israil that Allah would show them victory.",
            "bn": "এরপর একটি বাক্যের ভেতরেই সম্বোধন তিনবার বদলায়। তাবাওওয়াআ দ্বিবচন, শুধু মূসা আর তাঁর ভাইকে বলা। ওয়াজআলূ আর আকীমূ বহুবচন, দুজনকে ছাড়িয়ে গোটা জাতিকে বলা। শেষের বাশশির একবচন। তাবারী আর বাগাবী মনে করেন, শেষ হুকুমটি মুহাম্মাদ ﷺ-কে বলা। কুরতুবী মতভেদটা উল্লেখ করেন, তবে তাঁর কাছে বেশি স্পষ্ট হল, এখানে মূসা (আ)-কেই বলা হচ্ছে: বনী ইসরাঈলকে সুসংবাদ শোনাও যে আল্লাহ তাদের বিজয় দেখাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Masjids or the Homes Themselves",
          "bn": "মাসজিদ, নাকি ঘরগুলোই"
        },
        "p": [
          {
            "en": "At-Tabari sets out three readings of waj'alu buyutakum qiblah naming the men behind each. The first is that it means make your houses masajid in which you pray. Ibn Abbas (RA) through Ikrimah says simply masajid, and through another chain that they dreaded Pharaoh over praying, so they were told to make the house a masjid. Ibrahim an-Nakha'i gives the same, and Mujahid adds that they had prayed only in the biya', and in fear.",
            "bn": "ওয়াজআলূ বুয়ূতাকুম কিবলাহ-র তিনটি পাঠ তাবারী সাজিয়ে দেন, আর প্রত্যেকটির পেছনে কারা আছেন তাঁদের নামও বলেন। প্রথম পাঠ: তোমাদের ঘরগুলোকে মাসজিদ বানাও, সেখানে নামাজ পড়বে। ইকরিমার সূত্রে ইবনে আব্বাস (রাঃ) শুধু বলেন, মাসজিদ। অন্য সূত্রে তিনি বলেন, নামাজ পড়তে গেলে তারা ফেরাউনের ভয়ে সিঁটিয়ে থাকত, তাই তাদের বলা হল ঘরটাকেই মাসজিদ বানাতে। ইবরাহীম নাখাঈও একই কথা বলেন, আর মুজাহিদ যোগ করেন, তারা নামাজ পড়ত কেবল বীআ-তে, তাও ভয়ে ভয়ে।"
          },
          {
            "en": "The second reading makes the command about direction: turn your places of prayer toward the Ka'bah. Ibn Abbas (RA) is cited for this too, through Sa'id ibn Jubayr, which is worth noticing, because the same Companion reaches at-Tabari on both sides through different chains. Qatadah says nahwa al-qiblah and dates it to when Pharaoh stopped them praying. The third reading, from Sa'id ibn Jubayr through Ata, is that the houses were to face each other.",
            "bn": "দ্বিতীয় পাঠে হুকুমটা দিক নিয়ে: তোমাদের নামাজের জায়গাগুলো কাবার দিকে ফেরাও। এখানেও দলিল হিসেবে আসেন ইবনে আব্বাস (রাঃ), সাঈদ ইবনে জুবায়রের সূত্রে; আর এটা খেয়াল করার মতো, কারণ একই সাহাবী ভিন্ন সনদে তাবারীর কাছে দুই দিকেই পৌঁছেছেন। কাতাদা বলেন নাহওয়াল কিবলাহ, আর সময়টা ধরিয়ে দেন, ফেরাউন যখন তাদের নামাজ বন্ধ করে দিল তখন। তৃতীয় পাঠটি আতার সূত্রে সাঈদ ইবনে জুবায়র থেকে, যে ঘরগুলো পরস্পরের মুখোমুখি রাখতে হবে।"
          },
          {
            "en": "At-Tabari does not leave the three level. He prefers the first, and his argument is lexical. Buyut said without qualification means inhabited dwellings, because masjids already have a name of their own; and qiblah, in ordinary usage, is what a masjid and a prayer face. The speech of Allah is carried to the commonest usage of the tongue it came down in unless something compels otherwise, and he finds nothing here that compels otherwise.",
            "bn": "তিনটি মতকে তাবারী সমান মর্যাদায় ছেড়ে দেন না। তিনি প্রথমটিকেই বাছেন, আর তাঁর যুক্তি ভাষার। বুয়ূত কথাটা বিশেষণ ছাড়া বললে বোঝায় বসবাসের ঘর, কারণ মাসজিদের তো নিজের আলাদা নামই আছে। আর কিবলাহ শব্দটা চালু ব্যবহারে বোঝায় মাসজিদ আর নামাজ যেদিকে ফেরে সেই দিক। যে ভাষায় কুরআন নেমেছে, আল্লাহর কালামকে সেই ভাষার সবচেয়ে চালু অর্থেই নিতে হবে, যদি না কিছু তাতে বাধা দেয়। তিনি এখানে বাধা দেওয়ার মতো কিছু পান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Qiblah Did They Face",
          "bn": "তারা কোন কিবলার দিকে ফিরত"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the verse the other way, and reports that most of the commentators did. Bani Israil prayed only in their masjids and churches, which stood in the open; when Musa (AS) was sent, Pharaoh had those buildings ruined and the prayer stopped. So Allah revealed to Musa and Harun (AS) to choose buyut for their people in Egypt, meaning masajid, not inhabited dwellings. Al-Qurtubi names Ibrahim, Ibn Zayd, ar-Rabi', Abu Malik and Ibn Abbas (RA) for it.",
            "bn": "কুরতুবী আয়াতটি পড়েন উল্টো দিক থেকে, আর জানান, অধিকাংশ মুফাসসির এভাবেই পড়েছেন। বনী ইসরাঈল নামাজ পড়ত কেবল তাদের মাসজিদ আর গির্জায়, যেগুলো ছিল খোলা জায়গায়। মূসা (আ)-কে পাঠানোর পর ফেরাউন সেই ঘরগুলো গুঁড়িয়ে দেওয়ার হুকুম দিল আর নামাজ বন্ধ করে দিল। তখন আল্লাহ মূসা ও হারূন (আ)-এর কাছে ওহি পাঠালেন, তাঁরা যেন মিসরে নিজেদের জাতির জন্য বুয়ূত বেছে নেন, অর্থাৎ মাসজিদ, বসবাসের ঘর নয়। এই পাঠের পক্ষে কুরতুবী ইবরাহীম, ইবনে যায়েদ, রাবী, আবূ মালিক আর ইবনে আব্বাস (রাঃ)-এর নাম নেন।"
          },
          {
            "en": "Then he chooses: the first view is sounder, make your places of prayer face the qiblah. Against it stands the reading that they were merely permitted to pray at home in secret, and Ibn al-Arabi, whom al-Qurtubi quotes here, dismisses that as a bare claim. Al-Qurtubi agrees, and his reason is that the earth was made a masjid and a purifier for Muhammad ﷺ in particular, so that licence cannot be read back into Musa's law.",
            "bn": "তারপর তিনি নিজের মত বেছে নেন: প্রথম মতটিই বেশি সহীহ, অর্থাৎ তোমাদের নামাজের জায়গাগুলো কিবলামুখী কর। এর বিপরীতে আছে সেই ব্যাখ্যা যে তাদের কেবল ঘরে গোপনে নামাজ পড়ার অনুমতি দেওয়া হয়েছিল। কুরতুবী এখানে ইবনুল আরাবীকে উদ্ধৃত করেন, যিনি এ মতকে নিছক দাবি বলে উড়িয়ে দেন। কুরতুবীও একমত। তাঁর কারণ, জমিনকে মাসজিদ আর পবিত্রতার উপকরণ বানানো হয়েছে বিশেষভাবে মুহাম্মাদ ﷺ-এর জন্য। কাজেই সেই ছাড় পেছনে টেনে নিয়ে মূসা (আ)-এর শরীয়তে বসানো যায় না।"
          },
          {
            "en": "Which qiblah was it? Al-Qurtubi carries both answers, Bayt al-Maqdis from Ibn Bahr and the Ka'bah, and al-Baghawi cites Ibn Jurayj from Ibn Abbas (RA) that the Ka'bah was the qiblah of Musa (AS) and those with him. Ma'arif al-Qur'an follows that and draws the consequence al-Qurtubi draws: facing the qiblah was a condition of prayer before this Ummah, as purity and covering were.",
            "bn": "তাহলে কিবলাটা ছিল কোনটি? কুরতুবী দুটি জবাবই রাখেন: ইবনে বাহরের সূত্রে বায়তুল মাকদিস, আর কাবা। বাগাবী ইবনে জুরায়জের সূত্রে ইবনে আব্বাস (রাঃ) থেকে আনেন, কাবাই ছিল মূসা (আ) ও তাঁর সঙ্গীদের কিবলা। মাআরিফুল কুরআন এই মতই নেয়, আর কুরতুবীর মতো একই সিদ্ধান্তে পৌঁছায়: এই উম্মতের আগেও কিবলামুখী হওয়া নামাজের শর্ত ছিল, যেমন শর্ত ছিল পবিত্রতা আর সতর ঢাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'di on the Narrow Season",
          "bn": "সংকীর্ণ সময়টা নিয়ে সা'দী"
        },
        "p": [
          {
            "en": "As-Sa'di dates the revelation to the worst of it. This came, he writes, when the matter had grown hard on their people from Pharaoh and his people, bent on turning them from their religion. Tabawwa'a he reads as an instruction to pass along: order them to make houses in which they can keep out of sight. He takes the qiblah clause as at-Tabari does, make them a place where you pray, since the public churches are closed.",
            "bn": "সা'দী ওহির সময়টা ধরেন সবচেয়ে কঠিন মুহূর্তে। তিনি লেখেন, এ হুকুম এল তখন, যখন ফেরাউন আর তার লোকদের চাপে তাঁদের জাতির অবস্থা কঠিন হয়ে উঠেছে, আর ওরা উঠেপড়ে লেগেছে তাদের দীন থেকে ফিরিয়ে নিতে। তাবাওওয়াআ-কে তিনি পড়েন অন্যদের কাছে পৌঁছে দেওয়ার হুকুম হিসেবে: তাদের বলে দাও, তারা যেন এমন ঘর বানিয়ে নেয় যেখানে চোখের আড়ালে থাকা যায়। কিবলার বাক্যাংশটি তিনি তাবারীর মতোই বোঝেন: ঘরগুলোকে নামাজের জায়গা বানাও, কারণ খোলা গির্জাগুলো তো বন্ধ।"
          },
          {
            "en": "He will not let the last two clauses pass as ornament. Establish the prayer, he says, because it is a help in every matter; and give the believers glad tidings of victory, of support, and of their religion being made to appear. Then he repeats the promise as the Quran repeats it: with hardship comes ease, with hardship comes ease. When the way narrowed, Allah widened it. Al-Muyassar makes the same point in one word, refuges.",
            "bn": "শেষ দুটি বাক্যাংশকে তিনি নিছক অলংকার বলে পাশ কাটিয়ে যেতে দেন না। তিনি বলেন, নামাজ কায়িম কর, কারণ নামাজ সব কাজে সহায়। আর মু'মিনদের সুসংবাদ দাও জয়ের, সাহায্যের, আর তাদের দীনকে সবার উপরে তুলে ধরার। এরপর কুরআন যেভাবে ওয়াদাটা দুবার বলে, তিনিও সেভাবে বলেন: কষ্টের সঙ্গেই আছে স্বস্তি, কষ্টের সঙ্গেই আছে স্বস্তি। পথ যখন সরু হয়ে এল, আল্লাহ তা প্রশস্ত করে দিলেন। মুয়াসসার পুরো কথাটা এক শব্দে সারেন: আশ্রয়স্থল।"
          },
          {
            "en": "Ibn Kathir heads his treatment They were commanded to pray inside their homes, and builds it from two reports. Al-Awfi from Ibn Abbas (RA): the Children of Israel told Musa (AS) they could not pray in public before Pharaoh's people, so Allah permitted them to pray at home, and they were commanded to build those houses facing the qiblah. Mujahid sharpens the fear, that Pharaoh might kill them where they gathered; Qatadah and ad-Dahhak said the same.",
            "bn": "ইবনে কাসীর আয়াতটির আলোচনার শিরোনাম দেন, তাদের হুকুম দেওয়া হল নিজেদের ঘরের ভেতরে নামাজ পড়তে; আর গড়ে তোলেন দুটি বর্ণনার উপর। আওফীর সূত্রে ইবনে আব্বাস (রাঃ) বলেন, বনী ইসরাঈল মূসা (আ)-কে জানাল, ফেরাউনের লোকদের সামনে প্রকাশ্যে নামাজ পড়া তাদের পক্ষে সম্ভব নয়; তখন আল্লাহ তাদের ঘরে নামাজ পড়ার অনুমতি দিলেন, আর হুকুম দিলেন ঘরগুলো কিবলামুখী করে বানাতে। মুজাহিদ ভয়টাকে আরও ধারালো করেন, ফেরাউন হয়তো জমায়েতের জায়গাতেই তাদের মেরে ফেলবে। কাতাদা আর দাহহাকও একই কথা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Best Prayer at Home",
          "bn": "সবচেয়ে ভালো নামাজ ঘরে"
        },
        "p": [
          {
            "en": "The commentaries do attach a prophetic narration here, and al-Qurtubi is the one who brings it, while asking whether the night standing of Ramadan is better at home or in the masjid. Sahih al-Bukhari 731, from Zayd ibn Thabit (RA): Allah's Messenger ﷺ made a small room in the month of Ramadan, which the narrator thinks Zayd said was made of a mat, and he prayed there for a few nights, and some of his companions prayed behind him.",
            "bn": "এখানে তাফসীরগুলো নবী ﷺ-এর একটি হাদিস ঠিকই জুড়ে দেয়, আর সেটা আনেন কুরতুবী, এই প্রশ্নের আলোচনায়: রমজানের রাতের কিয়াম ঘরে ভালো, নাকি মাসজিদে? সহীহ বুখারীর ৭৩১ নম্বর হাদিস, যায়েদ ইবনে সাবিত (রাঃ) থেকে: আল্লাহর রাসূল ﷺ রমজান মাসে ছোট একটি কামরা বানিয়েছিলেন। বর্ণনাকারীর ধারণা, যায়েদ বলেছিলেন সেটি ছিল চাটাইয়ের। তাতে তিনি কয়েক রাত নামাজ পড়লেন, আর তাঁর কিছু সাহাবী তাঁর পেছনে নামাজ পড়লেন।"
          },
          {
            "en": "When he came to know about it, he kept on sitting. In the morning he went out and said: I have seen and understood what you did. You should pray in your houses, for the best prayer of a person is that which he prays in his house except the compulsory prayers. Al-Qurtubi cites it for Malik's view that qiyam Ramadan at home is better for one strong enough, and reports Ibn Abd al-Hakam and Ahmad holding the congregation better.",
            "bn": "বিষয়টা জানতে পেরে তিনি বসেই রইলেন। সকালে বেরিয়ে এসে বললেন: তোমরা যা করেছ তা আমি দেখেছি আর বুঝেছি। তোমরা নিজেদের ঘরে নামাজ পড়ো, কারণ ফরজ নামাজ ছাড়া মানুষের সবচেয়ে ভালো নামাজ সেটাই, যা সে নিজের ঘরে পড়ে। কুরতুবী হাদিসটি আনেন মালিকের মতের পক্ষে: যার সামর্থ্য আছে, তার জন্য রমজানের কিয়াম ঘরে পড়াই ভালো। সঙ্গে তিনি জানান, ইবনে আবদুল হাকাম আর আহমাদের মতে জামাআতে পড়াই ভালো।"
          },
          {
            "en": "The other narration al-Qurtubi and Ma'arif al-Qur'an both bring here measures the distance between that community and this one. Sahih al-Bukhari 335, from Jabir bin Abdullah (RA): the Prophet ﷺ said he had been given five things not given to anyone before him, among them that the earth had been made for him a place for praying and a thing to perform tayammum, so anyone of his followers can pray wherever the prayer is due.",
            "bn": "আরেকটি বর্ণনা কুরতুবী আর মাআরিফুল কুরআন দুটোই এখানে আনে, যা ওই জাতি আর এই উম্মতের মধ্যেকার দূরত্বটা মেপে দেয়। সহীহ বুখারীর ৩৩৫ নম্বর হাদিস, জাবির ইবনে আবদুল্লাহ (রাঃ) থেকে: নবী ﷺ বলেছেন, তাঁকে পাঁচটি জিনিস দেওয়া হয়েছে যা তাঁর আগে আর কাউকে দেওয়া হয়নি; তার একটি হল, জমিনকে তাঁর জন্য নামাজের জায়গা আর তায়াম্মুমের উপকরণ বানিয়ে দেওয়া হয়েছে, ফলে তাঁর উম্মতের যে কেউ যেখানেই ওয়াক্ত পাবে সেখানেই পড়ে নিতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Verses About Raised Houses",
          "bn": "সমুন্নত ঘর নিয়ে যে আয়াতগুলো"
        },
        "p": [
          {
            "en": "Mujahid, arguing the qiblah reading in at-Tabari, points to 24:36: in houses which Allah has ordered to be raised and His name mentioned in them. It is the closest sister the verse has, naming the institution the command is putting up. 20:14 is the other half of Musa's own commission at the fire, worship Me and establish prayer for My remembrance, so the order to pray under Pharaoh's eye is the old one under pressure.",
            "bn": "তাবারীতে কিবলার পাঠটির পক্ষে যুক্তি দিতে গিয়ে মুজাহিদ ২৪:৩৬ আয়াতের দিকে ইশারা করেন: সে সব ঘরে, যেগুলোকে সমুন্নত রাখতে আর যেখানে তাঁর নাম স্মরণ করতে আল্লাহ নির্দেশ দিয়েছেন। আমাদের আয়াতের সবচেয়ে কাছের আয়াত এটিই; আমাদের হুকুমটা যে প্রতিষ্ঠান গড়ে তুলছে, এখানে তারই নাম আছে। ২০:১৪ আয়াত আগুনের পাশে মূসার নিজের দায়িত্ব পাওয়ার বাকি অর্ধেক: আমার ইবাদত কর, আর আমাকে স্মরণ করার উদ্দেশ্যে নামাজ কায়িম কর। কাজেই ফেরাউনের চোখের সামনে নামাজের হুকুমটা নতুন কিছু নয়, সেই পুরনো হুকুমই, শুধু চাপের মুখে।"
          },
          {
            "en": "Three more belong beside it. 2:144 is where this Ummah received its own turning, turn your face toward al-Masjid al-Haram, and wherever you are turn your faces toward it. 29:56 answers the question the verse raises for anyone barred from worship: My earth is spacious, so worship only Me. And 20:132 keeps the house in view after the danger passes, enjoin prayer upon your family and be steadfast therein, which is what a praying household is for.",
            "bn": "এর পাশে আরও তিনটি আয়াত বসে। ২:১৪৪ আয়াতেই এই উম্মত নিজের ফেরার দিক পেয়েছে: তুমি মাসজিদুল হারামের দিকে মুখ ফিরাও, আর তোমরা যেখানেই থাক ওরই দিকে মুখ ফিরাও। ইবাদত থেকে বাধা পাওয়া কারো মনে আয়াতটি যে প্রশ্ন তোলে, ২৯:৫৬ তার জবাব দেয়: আমার যমীন প্রশস্ত, কাজেই তোমরা একমাত্র আমারই ইবাদত কর। আর বিপদ কেটে যাওয়ার পরও ঘরটাকে চোখের সামনে রাখে ২০:১৩২: তোমার পরিবারকে নামাজের নির্দেশ দাও আর তাতে অবিচল থাক। নামাজ পড়া পরিবার তো এজন্যই।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning a Room Toward Makkah",
          "bn": "ঘরের একটা কোণ মক্কামুখী করা"
        },
        "p": [
          {
            "en": "The first thing the verse asks for is unglamorous. When the place where you normally worship is taken away, the answer it gives is not to wait until it is handed back; it is to make a place. A corner cleared, a mat left there, a direction settled, a time held to: that is the whole of what Bani Israil were told to do while the state hunted them, and it was enough to carry them to the sea.",
            "bn": "আয়াতটি প্রথমে যা চায়, তাতে চমক নেই কোনো। যেখানে আপনি সাধারণত ইবাদত করেন সেই জায়গাটা কেড়ে নেওয়া হলে আয়াতের জবাব এই নয় যে ফেরত পাওয়া পর্যন্ত বসে থাকুন; জবাব হল জায়গা বানিয়ে নিন। একটা কোণ পরিষ্কার করা, সেখানে জায়নামাজ রেখে দেওয়া, দিকটা ঠিক করে নেওয়া, সময়টা ধরে রাখা। রাষ্ট্র যখন তাদের খুঁজে বেড়াচ্ছে, বনী ইসরাঈলকে এটুকুই করতে বলা হয়েছিল, আর এটুকুই তাদের সমুদ্র পর্যন্ত টেনে নিয়ে গেছে।"
          },
          {
            "en": "The second thing is that the concession this Ummah lives under is wider, which makes an excuse about place harder to keep. A believer who may pray in a stairwell, a storeroom or a field has more than was given here. What is left is the part of the command that was never a concession: establish the prayer, within its limits and in its times, as at-Tabari glosses it, and let the house be where the family sees it done.",
            "bn": "দ্বিতীয় কথা, এই উম্মত যে ছাড়ের ভেতরে বাস করে তা তাদের ছাড়ের চেয়ে অনেক চওড়া, আর সেজন্যই জায়গার অজুহাতটা টিকিয়ে রাখা কঠিন। যে মু'মিন সিঁড়িঘরে, গুদামঘরে বা মাঠে নামাজ পড়তে পারে, তাকে এখানে যা দেওয়া হয়েছিল তার চেয়ে বেশিই দেওয়া হয়ে গেছে। বাকি থাকে হুকুমের সেই অংশটা, যা কোনোকালেই ছাড় ছিল না: নামাজ কায়িম কর, তার সীমা মেনে আর তার ওয়াক্তে, তাবারী যেভাবে অর্থ করেন। আর ঘরটাই হোক সেই জায়গা যেখানে পরিবার তা হতে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for a Praying House",
          "bn": "নামাজের ঘর চেয়ে দু'আ"
        },
        "p": [
          {
            "en": "No narrated supplication is attached to this verse in any of the seven commentaries consulted, so what follows is composed here from its own vocabulary, not a Sunnah du'a. O Allah, You taught two of Your prophets to settle a frightened people in houses and to turn those houses into places of prayer. Make my house one of them. Let the prayer be established in it, and grant me the glad tidings You promised the believers.",
            "bn": "যে সাতটি তাফসীর দেখা হয়েছে, তার একটিতেও এ আয়াতের সঙ্গে বর্ণিত কোনো দোয়া জোড়া নেই। তাই নিচের দোয়াটি আয়াতেরই শব্দ দিয়ে এখানে সাজানো, সুন্নাহর দোয়া হিসেবে নয়। হে আল্লাহ, আপনি আপনার দুজন নবীকে শিখিয়েছিলেন, ভয়ে থাকা জাতিকে কীভাবে ঘরে ঠাঁই দিতে হয় আর সেই ঘরগুলোকেই নামাজের জায়গা বানাতে হয়। আমার ঘরটাকেও সেগুলোর একটি বানিয়ে দিন। তাতে নামাজ কায়িম থাকুক, আর মু'মিনদের যে সুসংবাদের ওয়াদা আপনি করেছেন, তা আমাকেও দান করুন।"
          },
          {
            "en": "Four questions to carry. If every masjid near me were closed tomorrow, where in my home would the prayer go, and is that place ready now? What have I been postponing until conditions improve, when this verse says to build inside the conditions there are? Who in my household has watched me pray this week? And which good news am I waiting to see before I trust it, when Musa (AS) was told to announce it with Pharaoh still enthroned?",
            "bn": "সঙ্গে নেওয়ার মতো চারটি প্রশ্ন। আমার আশেপাশের সব মাসজিদ কাল বন্ধ হয়ে গেলে ঘরের কোন জায়গাটায় নামাজ হবে, আর সেই জায়গাটা কি এখনই তৈরি আছে? পরিস্থিতি ভালো হওয়ার অপেক্ষায় আমি কোনটা ফেলে রেখেছি, অথচ আয়াত বলছে যে অবস্থা আছে তার ভেতরেই গড়ে নিতে? এ সপ্তাহে ঘরের কে আমাকে নামাজ পড়তে দেখেছে? আর কোন সুসংবাদটা চোখে না দেখা পর্যন্ত আমি ভরসা করতে রাজি নই, অথচ মূসা (আ)-কে তা শোনাতে বলা হয়েছিল তখন, যখন ফেরাউন গদিতেই বসা?"
          }
        ]
      }
    ]
  },
  "10:90": {
    "sections": [
      {
        "h": {
          "en": "When the Prayer Came Due",
          "bn": "কবুল হওয়া দু‘আর দিন"
        },
        "p": [
          {
            "en": "In 10:88 Musa (AS) prays against Pharaoh and his chiefs: our Lord, obliterate their wealth and harden their hearts, so that they will not believe until they see the painful punishment. In 10:89 Allah tells him and his brother that their supplication has been answered, and orders them to stay upright. This verse is where the answer arrives. The sea is crossed, the army follows, and the one man named believes at the very point that prayer described.",
            "bn": "সূরা ইউনুসের ১০:৮৮ আয়াতে মূসা (আঃ) ফিরআউন ও তার সভাসদদের বিরুদ্ধে দু‘আ করেন: হে আমাদের রব, তাদের সম্পদ নিশ্চিহ্ন করে দিন, তাদের অন্তর কঠিন করে দিন, যাতে যন্ত্রণাদায়ক শাস্তি না দেখা পর্যন্ত তারা ঈমান না আনে। ১০:৮৯ আয়াতে আল্লাহ তাঁকে ও তাঁর ভাইকে জানান, তোমাদের দু‘আ কবুল হয়েছে, আর তোমরা অটল থাকো। সেই কবুলের বাস্তব রূপ দেখা দেয় এই আয়াতে। সাগর পার হওয়া হয়, সৈন্যদল পিছু নেয়, আর আয়াতে যার নাম আছে সেই একজন ঈমান আনে ঠিক সেই মুহূর্তে, দু‘আয় যে মুহূর্তের কথা বলা হয়েছিল।"
          },
          {
            "en": "Ibn Kathir marks the hinge. When Pharaoh reached the water's edge and wanted to turn back, he writes, it was too late: the decree had taken effect and the prayer had been answered. He does not say which prayer, but in this surah the prayer declared answered, in 10:89, is that of 10:88. None of the eight tafsirs consulted reports an occasion of revelation for this verse. 10:91 then replies to what Pharaoh says, and 10:92 turns to his body.",
            "bn": "মোড়টা ইবন কাসীর চিহ্নিত করে দেন। তিনি লেখেন, ফিরআউন যখন পানির কিনারে পৌঁছে ফিরে যেতে চাইল, তখন আর সময় ছিল না। তাকদীর কার্যকর হয়ে গেছে, দু‘আও কবুল হয়ে গেছে। কোন দু‘আ, তা তিনি বলেননি। তবে এ সূরায় যে দু‘আকে কবুল বলে ঘোষণা করা হয়েছে, তা ১০:৮৮ আয়াতের দু‘আ, যার কবুলের খবর আসে ১০:৮৯ আয়াতে। যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল বর্ণনা করে না। এরপর ১০:৯১ আয়াত ফিরআউনের কথার জবাব দেয়, আর ১০:৯২ আয়াত ফেরে তার দেহের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reached, Not Merely Trailed",
          "bn": "শুধু পিছু নয়, একেবারে নাগাল"
        },
        "p": [
          {
            "en": "Wa-jawazna bi-Bani Isra'ila al-bahr: and We took the Children of Israel across the sea. The verb belongs to Allah, and the people are carried across by it. At-Tabari paraphrases it as, We cut through the sea with the Children of Israel until they had passed beyond it. Al-Qurtubi notes that al-Hasan read jawwazna, with a doubled letter, and calls the two forms two dialects of one word.",
            "bn": "ওয়া জাওয়াযনা বি-বানী ইসরাঈলাল বাহর: আর আমি বানী ইসরাঈলকে সাগর পার করিয়ে নিলাম। ক্রিয়াটি আল্লাহর, মানুষগুলো পার হয়েছে তাঁরই করানোতে। তাবারী এর ব্যাখ্যা দেন এভাবে: আমি বানী ইসরাঈলকে নিয়ে সাগর পাড়ি দিলাম, শেষ পর্যন্ত তারা ওপারে পৌঁছে গেল। কুরতুবী জানান, হাসান পড়েছেন জাওওয়াযনা, একটি অক্ষর দ্বিত্ব করে। তাঁর মতে দুটোই একই শব্দের দুই আঞ্চলিক রূপ।"
          },
          {
            "en": "Then fa-atba'ahum Fir'awnu wa-junuduhu: and Pharaoh and his soldiers pursued them. Al-Baghawi and al-Qurtubi both separate atba'a, to catch up with someone and reach him, from ittaba'a, to walk behind someone or follow his lead, while noting that some held the two to mean the same. At-Tabari reports through Abu 'Ubayd that al-Kisa'i used atba'a for following someone up with good or harm. On the first account the verb says Pharaoh did not just trail behind them; he drew level.",
            "bn": "তারপর ফা-আতবাআহুম ফিরআউনু ওয়া জুনূদুহু: আর ফিরআউন ও তার সৈন্যরা তাদের পিছু ধাওয়া করল। বাগাভী ও কুরতুবী দুজনেই আতবাআ আর ইত্তাবাআ আলাদা করেন। প্রথমটির মানে কাউকে ধরে ফেলা, তার নাগাল পাওয়া। দ্বিতীয়টির মানে কারও পেছনে হাঁটা বা তার অনুসরণ করা। তবে কেউ কেউ দুটোকে একই অর্থের বলেছেন, সে কথাও তাঁরা জানান। তাবারী আবূ উবাইদের সূত্রে বলেন, কিসাঈ ভালো বা মন্দ নিয়ে কারও পিছু নেওয়া বোঝাতে আতবাআ ব্যবহার করতেন। প্রথম ব্যাখ্যা ধরলে ক্রিয়াটি বলছে, ফিরআউন শুধু পেছনে পেছনে আসেনি, একেবারে তাদের কাছে পৌঁছে গিয়েছিল।"
          },
          {
            "en": "Baghyan wa-'adwan: in tyranny and aggression. At-Tabari makes the first word transgression against Musa and Harun (AS) and the people with them, and the second an assault on them. Al-Qurtubi reports from the commentators that baghy is seeking to rise above others without right, in speech, and 'adw is the same in deed; al-Baghawi gives that split under the words it is said. As-Sa'di draws a principle from the phrase: when transgression grows severe and sin takes firm hold, expect the punishment.",
            "bn": "বাগইয়ান ওয়া আদওয়া: জুলুম আর সীমালঙ্ঘন করে। তাবারীর মতে প্রথম শব্দটি মূসা ও হারূন (আঃ) এবং তাঁদের সঙ্গের লোকদের উপর জুলুম, আর দ্বিতীয়টি তাদের উপর চড়াও হওয়া। কুরতুবী মুফাসসিরদের থেকে বর্ণনা করেন, বাগি হলো অন্যায়ভাবে অন্যের উপরে ওঠার চেষ্টা, কথায়। আর আদও হলো সেই একই কাজ, তবে আমলে। বাগাভী 'বলা হয়' কথাটি জুড়ে এই ভাগই দেন। সা'দী শব্দ দুটি থেকে একটি নিয়ম বের করেন: জুলুম যখন চরমে ওঠে আর গুনাহ শিকড় গেড়ে বসে, তখন শাস্তির অপেক্ষা করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Twelve Roads Through Water",
          "bn": "পানির ভেতর বারোটি পথ"
        },
        "p": [
          {
            "en": "The verse folds the crossing into a few words, and Ibn Kathir fills it from other surahs. He brings 26:61 to 26:63: when the two hosts saw each other, the companions of Musa said, we are surely overtaken; he said, no, my Lord is with me and will guide me; and the sea parted, each part like a great mountain. He adds the dry path of 20:77, says the sea opened into twelve roads, one for each tribe, and that walls of water between them were pierced like windows so each group could see the others.",
            "bn": "পার হওয়ার পুরো ঘটনা আয়াতটি গুটিয়ে এনেছে কয়েকটি শব্দে। ইবন কাসীর তা ভরিয়ে তোলেন অন্য সূরা থেকে। তিনি আনেন ২৬:৬১ থেকে ২৬:৬৩ আয়াত। দুই দল মুখোমুখি হলে মূসার সঙ্গীরা বলল, আমরা তো ধরা পড়ে গেলাম। তিনি বললেন, কখনো না, আমার রব আমার সঙ্গে আছেন, তিনিই পথ দেখাবেন। তারপর সাগর ভাগ হয়ে গেল, প্রতিটি ভাগ যেন বিশাল পাহাড়। ২০:৭৭ আয়াতের শুকনো পথের কথাও তিনি জোড়েন। তাঁর বর্ণনায় সাগরে বারোটি পথ খুলে যায়, প্রতিটি গোত্রের জন্য একটি করে। মাঝের পানির দেয়ালে জানালার মতো ফাঁক ছিল, যাতে এক দল অন্য দলকে দেখতে পায়।"
          },
          {
            "en": "Then the reports of the entry. At-Tabari relays from Abdullah ibn Shaddad, and al-Baghawi, al-Qurtubi and Ibn Kathir also tell, that Jibril (AS) rode into the water ahead on a mare and Pharaoh's horse plunged after it; the last three say Pharaoh's side first balked at entering. At-Tabari's report, al-Qurtubi and Ibn Kathir add Mika'il (AS) driving them from behind. These come from the early generations, not from the Prophet ﷺ.",
            "bn": "এরপর সাগরে নামার বর্ণনাগুলো। তাবারী আবদুল্লাহ ইবন শাদ্দাদ থেকে বর্ণনা করেন, আর বাগাভী, কুরতুবী ও ইবন কাসীরও লেখেন: জিবরীল (আঃ) একটি ঘোটকীতে চড়ে আগে পানিতে নেমে পড়েন, আর ফিরআউনের ঘোড়া তার পেছনে ঝাঁপিয়ে পড়ে। শেষের তিনজন বলেন, ফিরআউনের পক্ষ প্রথমে পানিতে নামতে ইতস্তত করছিল। তাবারীর বর্ণনা, কুরতুবী আর ইবন কাসীর যোগ করেন, মীকাঈল (আঃ) পেছন থেকে তাদের তাড়িয়ে নিচ্ছিলেন। এসব বর্ণনা পূর্বসূরিদের থেকে আসা, নবী ﷺ থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Overtaken in His Turn",
          "bn": "যে ধরতে এসেছিল, সে-ই ধরা পড়ল"
        },
        "p": [
          {
            "en": "Hatta idha adrakahu al-gharaq: until, when drowning overtook him. Adraka is from the same root as the companions' cry in 26:61, inna la-mudrakun, we are surely overtaken, the verse Ibn Kathir quotes here. The ones who feared being overtaken were carried across; the pursuer was overtaken by the water. At-Tabari glosses the phrase as, until drowning surrounded him; al-Baghawi as, the water covered him and his end drew near. At-Tabari also points out an unstated step: the sentence leaves out and We drowned him, because the rest makes it plain.",
            "bn": "হাত্তা ইযা আদরাকাহুল গারাক: অবশেষে যখন ডুবে যাওয়া তাকে পেয়ে বসল। আদরাকা শব্দটি সেই একই ধাতু থেকে, যা আছে ২৬:৬১ আয়াতে মূসার সঙ্গীদের আর্তনাদে: ইন্না লা-মুদরাকূন, আমরা তো ধরা পড়ে গেলাম। ইবন কাসীর এখানে আয়াতটি উদ্ধৃত করেছেন। যারা ধরা পড়ার ভয় করছিল, তারা নিরাপদে পার হয়ে গেল। আর যে ধরতে এসেছিল, তাকেই ধরে ফেলল পানি। তাবারীর ব্যাখ্যায়, শেষে ডুবে যাওয়া তাকে চারদিক থেকে ঘিরে ফেলল। বাগাভীর ব্যাখ্যায়, পানি তাকে ঢেকে ফেলল আর তার মৃত্যু ঘনিয়ে এল। তাবারী একটি না-বলা কথাও ধরিয়ে দেন: বাক্যে 'আর আমি তাকে ডুবিয়ে দিলাম' কথাটি নেই, কারণ বাকি কথাতেই তা পরিষ্কার।"
          },
          {
            "en": "Then the confession. At-Tabari says Pharaoh spoke when he was on the brink of drowning and certain of destruction, and glosses amantu as aqrartu, I acknowledged; al-Qurtubi glosses the verb as saddaqtu, I held it true. The readers differed over the next word. At-Tabari gives anna as the reading of most of Medina and Basra and inna as that of most of Kufa, and holds both correct and close in meaning. Al-Baghawi names Hamza and al-Kisa'i for inna: I believed, and said that He is.",
            "bn": "তারপর আসে স্বীকারোক্তি। তাবারী বলেন, ফিরআউন কথাটা বলেছিল যখন সে ডুবে যাওয়ার কিনারে, ধ্বংস সম্পর্কে নিশ্চিত। আমানতু শব্দের অর্থ তিনি করেন আকরারতু, অর্থাৎ আমি স্বীকার করলাম। কুরতুবী ক্রিয়াটির অর্থ করেন সাদ্দাকতু, আমি সত্য বলে মেনে নিলাম। পরের শব্দটি নিয়ে কারীদের মধ্যে পার্থক্য আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ পড়েছেন আন্নাহু, আর কূফার অধিকাংশ পড়েছেন ইন্নাহু। তাঁর মতে দুটোই সঠিক, অর্থও কাছাকাছি। বাগাভী ইন্নাহু পাঠের জন্য হামযা ও কিসাঈর নাম বলেন। তখন অর্থ দাঁড়ায়: আমি ঈমান আনলাম, আর বললাম, তিনিই সেই সত্তা।"
          },
          {
            "en": "Look at how the sentence names God. Pharaoh, who had said I am your most exalted lord in 79:24, does not say Allah. He says: the One in whom the Children of Israel believe, reaching for God through the faith of the people he had chased into the sea. Then wa-ana min al-muslimin, which al-Qurtubi and the Muyassar gloss as among those who affirm His oneness and submit in compliance and obedience.",
            "bn": "আল্লাহকে বাক্যটি কীভাবে চিনিয়ে দিচ্ছে, খেয়াল করুন। ৭৯:২৪ আয়াতে যে ফিরআউন বলেছিল, আমিই তোমাদের সর্বশ্রেষ্ঠ রব, সে এখানে আল্লাহর নাম নেয় না। সে বলে, বানী ইসরাঈল যাঁর উপর ঈমান এনেছে। যাদের তাড়িয়ে সাগরে এনেছিল, তাদের ঈমানের ভেতর দিয়েই সে আল্লাহর কাছে হাত বাড়ায়। এরপর ওয়া আনা মিনাল মুসলিমীন। কুরতুবী ও মুয়াসসার এর অর্থ করেন: যারা তাঁর একত্ব মানে আর আনুগত্য ও বশ্যতার সঙ্গে আত্মসমর্পণ করে, আমি তাদের একজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Now, After Refusing Before",
          "bn": "আগে অমান্য করে, এখন?"
        },
        "p": [
          {
            "en": "The verdict is not in this verse. It comes straight after, in 10:91: Now? And you had disobeyed before and were of the corrupters? At-Tabari's reports join the two. In the account from Abdullah ibn Shaddad, Pharaoh called out his confession and was answered with those words. Maymun ibn Mihran relates that ad-Dahhak ibn Qays said in a sermon that Pharaoh was a tyrant who had forgotten the remembrance of Allah, and that when drowning overtook him and he said this, Allah said: Now, when you disobeyed before?",
            "bn": "রায়টা এই আয়াতে নেই। তা আসে ঠিক পরেই, ১০:৯১ আয়াতে: এখন? অথচ আগে তো তুমি অমান্য করেছ, আর ছিলে ফাসাদকারীদের একজন! তাবারীর বর্ণনাগুলো দুই আয়াতকে জুড়ে দেয়। আবদুল্লাহ ইবন শাদ্দাদের বর্ণনায় ফিরআউন চিৎকার করে তার স্বীকারোক্তি দেয়, আর জবাবে তাকে এই কথাগুলোই শোনানো হয়। মাইমূন ইবন মিহরান জানান, দাহহাক ইবন কাইস এক খুতবায় বলেছিলেন: ফিরআউন ছিল এক অবাধ্য জালিম, আল্লাহর জিকির সে ভুলে গিয়েছিল। ডুবে যাওয়া যখন তাকে পেয়ে বসল আর সে এ কথা বলল, তখন আল্লাহ বললেন: এখন? অথচ আগে তো তুমি অমান্য করেছ!"
          },
          {
            "en": "The commentators give the reason the words did not count. Ibn Kathir says he believed at a point where belief brings no benefit, and cites 40:84 and 40:85: when they saw Our punishment they said, we believe in Allah alone; but their faith did not benefit them once they saw it, the way of Allah that has passed among His servants. Al-Qurtubi states the rule: faith does not benefit at that moment; repentance is accepted before the punishment is seen, and not after it is seen and has closed in. He refers the reader to Surah an-Nisa.",
            "bn": "কথাগুলো কেন গ্রাহ্য হলো না, মুফাসসিররা তার কারণ বলেন। ইবন কাসীরের ভাষায়, সে ঈমান এনেছিল এমন সময়ে, যখন ঈমান আর কোনো কাজে আসে না। তিনি উদ্ধৃত করেন ৪০:৮৪ ও ৪০:৮৫ আয়াত: আমার শাস্তি দেখে তারা বলল, আমরা এক আল্লাহর উপর ঈমান আনলাম। কিন্তু শাস্তি দেখার পর তাদের ঈমান তাদের কোনো উপকারে আসেনি। বান্দাদের ব্যাপারে এটাই আল্লাহর চলে আসা নিয়ম। কুরতুবী নিয়মটা সরাসরি বলেন: সেই মুহূর্তে ঈমান কাজে আসে না। শাস্তি চোখে দেখার আগে তওবা কবুল হয়। শাস্তি দেখার পরে, তা ঘিরে ধরার পরে আর কবুল হয় না। এ বিষয়ে তিনি পাঠককে সূরা নিসার আলোচনায় ফেরত পাঠান।"
          },
          {
            "en": "In Surah an-Nisa, 4:18 sets the same limit for an ordinary person: repentance is not for those who keep doing evil until death comes to one of them and he says, I have repented now. At-Tirmidhi also records a general narration from Ibn Umar (RA) on the point at which repentance stops being accepted; he grades it hasan gharib, and it is not attached to this verse. The limit is about a moment, not a formula. Pharaoh's words were the creed itself. What failed was the hour in which he said them.",
            "bn": "সূরা নিসার ৪:১৮ আয়াত সাধারণ মানুষের জন্যও একই সীমা টেনে দেয়: তাদের তওবা কবুল হয় না, যারা গুনাহ করতেই থাকে, শেষে মৃত্যু সামনে এলে বলে, আমি এখন তওবা করলাম। তিরমিযী ইবন উমর (রাঃ) থেকে একটি সাধারণ বর্ণনাও এনেছেন, কোন মুহূর্তে তওবা কবুল হওয়া বন্ধ হয়ে যায় সে বিষয়ে। তিনি একে হাসান গরীব বলেছেন, আর বর্ণনাটি এ আয়াতের সঙ্গে যুক্ত নয়। সীমাটা কোনো বাক্যের নয়, সময়ের। ফিরআউনের মুখের কথাগুলো ছিল খোদ তাওহীদের ঘোষণা। ব্যর্থ হয়েছে সময়টা, যে সময়ে সে কথাগুলো বলল।"
          }
        ]
      },
      {
        "h": {
          "en": "Black Mud From the Seabed",
          "bn": "সাগরতলের কালো কাদা"
        },
        "p": [
          {
            "en": "One narration comes with this verse and a grading. Jami' at-Tirmidhi 3107, from Ibn Abbas (RA), that the Messenger of Allah ﷺ said: \"When Allah drowned Fir'awn he said: 'I believe that there is no god except the One that the children of Isra'il believe in.' So Jibrail said: 'O Muhammad! If you could only have seen me, while I was taking (the mud) from the sea, and filling his mouth out of fear that the mercy would reach him.'\" At-Tirmidhi graded it hasan. Al-Qurtubi, at-Tabari and Ibn Kathir all bring it here.",
            "bn": "এ আয়াতের সঙ্গে একটি বর্ণনা আসে, সংকলকের মান নির্ণয়সহ। জামি' তিরমিযী ৩১০৭, ইবন আব্বাস (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: \"আল্লাহ যখন ফিরআউনকে ডুবিয়ে দিলেন, সে বলল: আমি ঈমান আনলাম যে, বানী ইসরাঈল যাঁর উপর ঈমান এনেছে তিনি ছাড়া কোনো ইলাহ নেই। তখন জিবরীল বললেন: হে মুহাম্মাদ! আপনি যদি আমাকে দেখতেন, আমি সাগরের কাদা তুলে তুলে তার মুখে গুঁজে দিচ্ছিলাম, এই ভয়ে যে রহমত তাকে ছুঁয়ে ফেলবে।\" তিরমিযী একে হাসান বলেছেন। কুরতুবী, তাবারী ও ইবন কাসীর সবাই এখানে বর্ণনাটি এনেছেন।"
          },
          {
            "en": "At-Tirmidhi follows it with a second route, 3108, from Shu'bah, in which only one of two narrators raised the report to the Prophet ﷺ; he grades that route hasan sahih gharib, so it is mentioned here and not quoted. At-Tabari gathers further chains, some stopping at Ibn Abbas (RA) himself, and reports on the same theme from Maymun ibn Mihran and Ibrahim at-Taymi. Al-Qurtubi notes from the linguists that hal al-bahr, the word in the narration, is the black mud of the sea floor.",
            "bn": "এরপর তিরমিযী আরেকটি সূত্র আনেন, ৩১০৮, শু'বা থেকে। সেখানে দুই বর্ণনাকারীর মাত্র একজন কথাটিকে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন। এই সূত্রকে তিনি হাসান সহীহ গরীব বলেছেন, তাই এখানে শুধু এর উল্লেখ থাকল, উদ্ধৃতি নয়। তাবারী আরও কয়েকটি সূত্র একত্র করেন, যার কিছু থেমে গেছে ইবন আব্বাস (রাঃ)-এর নিজের কথায়। একই বিষয়ে তিনি মাইমূন ইবন মিহরান ও ইবরাহীম আত-তাইমীর বর্ণনাও আনেন। বর্ণনার শব্দ হালুল বাহর সম্পর্কে কুরতুবী ভাষাবিদদের থেকে জানান, এর মানে সাগরের তলার কালো কাদা।"
          },
          {
            "en": "The narration adds a picture, not a new rule. The verdict on the confession is the Qur'an's own, in 10:91, and the commentators above give its reason. Al-Qurtubi records one further explanation under the words it was said: that this was done to him as a punishment for the enormity of what he used to commit. What the scene leaves with the reader is simpler than any argument around it: how close the end can stand, and how short the distance between later and too late.",
            "bn": "বর্ণনাটি একটি দৃশ্য যোগ করে, নতুন কোনো বিধান নয়। স্বীকারোক্তির ব্যাপারে রায় কুরআনের নিজের, ১০:৯১ আয়াতে। আর তার কারণ উপরের মুফাসসিররা বলে দিয়েছেন। কুরতুবী 'বলা হয়' কথাটি জুড়ে আরও একটি ব্যাখ্যা আনেন: সে যে ভয়ংকর অপরাধ করে আসছিল, তারই শাস্তি হিসেবে তার সঙ্গে এমন করা হয়েছিল। তবে দৃশ্যটি পাঠকের হাতে যা রেখে যায়, তা যেকোনো তর্কের চেয়ে সহজ। শেষ মুহূর্ত কত কাছে দাঁড়িয়ে থাকতে পারে, আর 'পরে করব' থেকে 'অনেক দেরি' পর্যন্ত দূরত্ব কত ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence Beyond the Shore",
          "bn": "তীর পেরিয়ে কোনো অনুমতি নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: one ruler, condemned by name in the Qur'an, his soldiers, and their end in the sea. It licenses nothing against any living person or community, whether a ruler, a nation or the descendants of anyone in the story. The Children of Israel here are the rescued believers of Musa's (AS) time, and the verse says nothing about any people today. Nor does it give anyone the right to declare another person's late repentance refused. That verdict was Allah's, and He gave it about this one man.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: একজন শাসক, কুরআন নাম ধরে যার নিন্দা করেছে, তার সৈন্যদল, আর সাগরে তাদের পরিণতি। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, সে কোনো শাসক হোক, কোনো জাতি হোক, কিংবা কাহিনির কারও বংশধর। এখানে বানী ইসরাঈল বলতে মূসা (আঃ)-এর যুগের সেই মুমিনদের বোঝানো হয়েছে, যাদের উদ্ধার করা হয়েছিল। আজকের কোনো জনগোষ্ঠী সম্পর্কে আয়াত কিছুই বলে না। অন্য কারও দেরির তওবা ফিরিয়ে দেওয়া হয়েছে, এমন ঘোষণা দেওয়ার অধিকারও এ আয়াত কাউকে দেয় না। সেই রায় ছিল আল্লাহর, আর তিনি তা দিয়েছেন এই একজন মানুষের ব্যাপারে।"
          },
          {
            "en": "Nothing needs adding from outside the texts either. The eight commentaries consulted on this verse do not say where on the map the crossing happened or which ruler in any modern list this was, and this article adds neither. Some tafsirs give head counts for the two hosts, Ibn Kathir under the words it is said; they are left aside here. What the verse supplies is enough: a man who refused while he could choose, and spoke only when the water had chosen for him.",
            "bn": "পাঠের বাইরে থেকে কিছু জোড়ারও দরকার নেই। এ আয়াতে যে আটটি তাফসীর দেখা হয়েছে, তারা বলে না মানচিত্রে সাগর পার হওয়ার জায়গাটা কোথায়, কিংবা আধুনিক কোনো তালিকায় এই শাসক কে। এ লেখাও তার কোনোটা যোগ করছে না। কোনো কোনো তাফসীর দুই বাহিনীর লোকসংখ্যা দিয়েছে, ইবন কাসীর দিয়েছেন 'বলা হয়' কথাটি জুড়ে। এখানে সেগুলো বাদ রাখা হলো। আয়াত যা দেয়, তা-ই যথেষ্ট: একজন মানুষ, বেছে নেওয়ার সুযোগ থাকতে যে অস্বীকার করেছে, আর মুখ খুলেছে কেবল তখন, যখন পানি তার হয়ে সিদ্ধান্ত নিয়ে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Water Decides",
          "bn": "পানি সিদ্ধান্ত নেওয়ার আগে"
        },
        "p": [
          {
            "en": "The passage sets its own contrast. In 10:84 Musa (AS) told his people: if you have believed in Allah, then rely on Him, if you are Muslims; and in 10:85 they answered, upon Allah we rely. They said it while Pharaoh still ruled and the sea was still ahead of them. Pharaoh used the same word, al-muslimin, behind them and under the water. The word was the same in both mouths. What differed was whether anything still hung on it.",
            "bn": "এই অংশের ভেতরেই একটি তুলনা রাখা আছে। ১০:৮৪ আয়াতে মূসা (আঃ) তাঁর জাতিকে বলেছিলেন: তোমরা যদি আল্লাহর উপর ঈমান এনে থাকো, তবে তাঁর উপরই ভরসা করো, যদি তোমরা মুসলিম হও। ১০:৮৫ আয়াতে তারা জবাব দিল: আমরা আল্লাহর উপরই ভরসা করি। কথাটা তারা বলেছিল যখন ফিরআউন তখনো ক্ষমতায়, আর সাগর তখনো সামনে। ফিরআউনও সেই একই শব্দ বলল, আল-মুসলিমীন। তবে বলল তাদের পেছনে, পানির নিচে। দুই মুখে শব্দ একই। পার্থক্য শুধু এখানে: শব্দটার উপর তখনো কিছু নির্ভর করছিল কি না।"
          },
          {
            "en": "So the practical question is about timing in one's own life. Most of us keep a list of things deferred to a calmer season: a prayer we mean to make regular, a wrong we mean to put right, a habit we mean to leave, a relative we mean to call. The verse gives no sign that the calmer season will be announced. It suggests instead that the deferring is itself the danger, because the moment that finally forces the decision may be the moment that no longer accepts it.",
            "bn": "তাই কাজের প্রশ্নটা নিজের জীবনের সময় নিয়ে। আমাদের প্রায় সবার কাছে একটা তালিকা আছে, যার কাজগুলো তুলে রাখা হয়েছে কোনো শান্ত সময়ের জন্য। কোনো নামায নিয়মিত করব ভাবছি, কোনো অন্যায় শুধরে নেব ভাবছি, কোনো অভ্যাস ছাড়ব ভাবছি, কোনো আত্মীয়কে ফোন করব ভাবছি। সেই শান্ত সময় যে ঘোষণা দিয়ে আসবে, আয়াতে তার কোনো ইঙ্গিত নেই। বরং আয়াত বুঝিয়ে দেয়, ফেলে রাখাটাই আসল বিপদ। কারণ যে মুহূর্ত শেষ পর্যন্ত সিদ্ধান্ত নিতে বাধ্য করবে, হতে পারে সেই মুহূর্ত আর সিদ্ধান্তটা গ্রহণই করবে না।"
          },
          {
            "en": "A supplication can be shaped from the passage's own words, offered as such and not as a transmitted du'a: our Lord, upon You we rely; let us submit to You while submission is still ours to give, and do not make us of those who believe only once they see. And a question to carry away from the shore: what am I still waiting for the water to decide for me?",
            "bn": "এই অংশের নিজের শব্দ দিয়েই একটি দু‘আ গড়া যায়। এটা সেভাবেই পেশ করা হলো, বর্ণিত কোনো দু‘আ হিসেবে নয়: হে আমাদের রব, আমরা আপনার উপরই ভরসা করি। আত্মসমর্পণ যতক্ষণ আমাদের দেওয়ার মতো আছে, ততক্ষণেই যেন আপনার কাছে আত্মসমর্পণ করি। আর আমাদের তাদের দলে রাখবেন না, যারা চোখে দেখার পরেই কেবল ঈমান আনে। তীর থেকে সঙ্গে নিয়ে যাওয়ার মতো একটি প্রশ্নও থাকল: কোন সিদ্ধান্তটা আমি এখনো পানির হাতে ছেড়ে রেখেছি?"
          }
        ]
      }
    ]
  },
  "10:92": {
    "sections": [
      {
        "h": {
          "en": "After the Water Closed",
          "bn": "পানি বন্ধ হয়ে যাওয়ার পর"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and it has been arguing about signs and the people who ignore them. 10:88 is the prayer of Musa (AS) against the wealth Pharaoh and his chiefs were given. 10:89 answers it and tells the two brothers to stay straight. 10:90 takes the Children of Israel across the sea and sends Pharaoh and his soldiers after them in tyranny, until the drowning reaches him and he says he believes in the God of the Children of Israel. 10:91 is the reply: now, when you disobeyed before?",
            "bn": "সূরা ইউনুস মাক্কী, আর এ পর্যন্ত সূরাটি নিদর্শন আর নিদর্শন থেকে মুখ ফিরিয়ে থাকা লোকদের নিয়েই কথা বলে এসেছে। ১০:৮৮ আয়াতে মূসা (আ) দোয়া করেন ফেরাউন আর তার প্রধানদের পাওয়া ধনসম্পদের বিরুদ্ধে। ১০:৮৯ আয়াতে সেই দোয়া কবুল হয় আর দুই ভাইকে বলা হয় অটল থাকতে। ১০:৯০ আয়াতে বনী ইসরাঈলকে সাগর পার করানো হয়, ফেরাউন আর তার সৈন্যরা জুলুম আর সীমালঙ্ঘন নিয়ে পেছনে ছোটে, শেষে ডোবা যখন তাকে ধরে ফেলল তখন সে বলে, বনী ইসরাঈল যাঁর প্রতি ঈমান এনেছে আমিও তাঁর প্রতি ঈমান আনলাম। ১০:৯১ আয়াতে জবাব আসে: এখন? আগে তো অমান্য করেছিলে।"
          },
          {
            "en": "Our verse is what follows that refusal, and 10:93 then leaves Pharaoh entirely and settles the Children of Israel in a good place. Eight tafsirs were consulted on this verse and none of them reports an occasion of revelation for it, so the placement is the context: a body is produced at the end of a rescue narrative, and the last clause widens from a single drowned king to most of mankind. The verse addresses Pharaoh directly and then closes by speaking about people in general.",
            "bn": "আমাদের আয়াতটি সেই প্রত্যাখ্যানের পরের কথা, আর ১০:৯৩ আয়াতে ফেরাউনের প্রসঙ্গ একেবারে ছেড়ে দিয়ে বনী ইসরাঈলকে ভালো আবাসে বসানোর কথা আসে। এই আয়াতে ৮টি তাফসীর দেখা হয়েছে, কোনোটিই এর কোনো শানে নুযূল জানায় না, তাই আয়াতের অবস্থানটাই প্রেক্ষাপট। উদ্ধারের বর্ণনার শেষে এসে সামনে রাখা হচ্ছে লাশ, আর শেষ বাক্যটি ডুবে যাওয়া বাদশার কথা থেকে সরে গিয়ে বেশির ভাগ মানুষের কথায় চলে যায়। আয়াতটি ফেরাউনকে সরাসরি সম্বোধন করে শুরু হয়, শেষ হয় সাধারণভাবে মানুষের কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved Onto High Ground",
          "bn": "উঁচু জমিনে তুলে রাখা"
        },
        "p": [
          {
            "en": "The verse is 14 Arabic words, counted in the text of surah Yunus. Its first verb is nunajjika, from the root n-j-w, the ordinary verb of rescue. At-Tabari does not soften the strangeness of it: he glosses it as, today We place you on a najwah of the earth with your body, so that whoever denied your destruction may look at you. A najwah, he explains, is ground raised above what lies around it, and he cites a line of Aws ibn Hajar for the usage.",
            "bn": "আয়াতটি ১৪টি আরবি শব্দের, সূরা ইউনুসের পাঠ ধরে গোনা। প্রথম ক্রিয়াটি নুনাজ্জিকা, ধাতু নূন-জীম-ওয়াও, উদ্ধার বোঝাতে যে ক্রিয়া সচরাচর চলে সেটাই। তাবারী কথাটার অদ্ভুত দিকটা ঢেকে রাখেন না; তিনি ব্যাখ্যা করেন, আজ আমি তোমাকে তোমার দেহসহ জমিনের নাজওয়ার উপর রাখব, যে তোমার ধ্বংস অস্বীকার করেছিল সে তোমাকে দেখে নিক। নাজওয়া মানে আশপাশের চেয়ে উঁচু জায়গা, আর এ অর্থে তিনি আউস ইবনে হাজারের পঙ্‌ক্তি টানেন।"
          },
          {
            "en": "Al-Qurtubi gives the same picture and adds that the readers differed over the word itself. He reports that al-Yazidi and Ibn as-Samayqa' read nunahhika, with ha, from tanhiyah, to set a thing aside, which 'Alqamah also relates from Ibn Mas'ud; on that reading Pharaoh is put aside from the sea rather than raised above it. Al-Baghawi records a third form, that Ya'qub read nunjika without the doubled letter. The difference is small in sound and the outcome is the same corpse on the shore.",
            "bn": "কুরতুবী ছবিটা একই রাখেন, তবে জানিয়ে দেন শব্দটা নিয়ে কারীদের মধ্যে পাঠভেদ আছে। তিনি বলেন, ইয়াযীদী আর ইবনুস সুমাইকা পড়েছেন নুনাহহিকা, হা দিয়ে, তানহিয়া থেকে, মানে সরিয়ে রাখা; আলকামাও এ পাঠ ইবনে মাসউদ থেকে বর্ণনা করেন। সেই পাঠে ফেরাউনকে সাগর থেকে সরিয়ে রাখা হয়, উঁচুতে তোলা হয় না। বাগাবী আরেকটি রূপ লিখে রাখেন, ইয়াকুব পড়েছেন নুনজিকা, তাশদীদ ছাড়া। উচ্চারণের পার্থক্য সামান্য, আর পরিণামে সেই একই লাশ সৈকতে পড়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Body, or Coat of Mail",
          "bn": "দেহ, নাকি বর্ম"
        },
        "p": [
          {
            "en": "Bi-badanika is where the commentators part. Mujahid, quoted by at-Tabari through several chains, says simply bi-jasadika, with your body. Abdullah ibn Shaddad, also in at-Tabari, says his badan was his corpse, which the sea threw out. At-Tabari then raises the objection himself: why say with your body at all, when a man is not saved apart from his body? His answer is that it would have been possible to bring Pharaoh out alive as he went in, so the phrase is there to fix that he comes out as a body without a soul.",
            "bn": "বিবাদানিকা শব্দটাতেই মুফাসসিরদের পথ আলাদা হয়ে যায়। মুজাহিদ, যাঁর কথা তাবারী কয়েকটি সনদে আনেন, সোজা বলেন বিজাসাদিকা, তোমার দেহসহ। আবদুল্লাহ ইবনে শাদ্দাদও তাবারীর কাছে বলেন, তার বাদান মানে তার লাশ, যা সাগর ছুঁড়ে ফেলেছিল। এরপর তাবারী নিজেই প্রশ্নটা তোলেন: দেহ বাদ দিয়ে তো কাউকে বাঁচানোই যায় না, তাহলে তোমার দেহসহ কথাটা বলার দরকার পড়ল কেন? তাঁর জবাব, ফেরাউন যেমন জীবিত অবস্থায় ঢুকেছিল তেমনই জীবিত বের করা সম্ভব ছিল, তাই কথাটা বসানো হয়েছে বুঝিয়ে দিতে যে সে বেরোবে রূহহীন দেহ হয়ে।"
          },
          {
            "en": "Against that stands a second reading, that al-badan means a coat of mail. Al-Qurtubi collects the evidence for it: the old poets use al-abdan of armour, and he cites Abu 'Ubayda's lines from al-A'sha and 'Amr ibn Ma'dikarib, with Ka'b ibn Malik using the plural for coats of mail. He reports from Ibn Abbas (RA) and Muhammad ibn Ka'b al-Qurazi that Pharaoh's coat of mail was of strung pearl; others said gold, others iron, and it was the thing by which he was known.",
            "bn": "এর উল্টো দিকে দাঁড়ায় আরেক পাঠ, যেখানে আল-বাদান মানে বর্ম। কুরতুবী তার পক্ষের প্রমাণ জড়ো করেন: পুরনো কবিরা আল-আবদান বলতে বর্মই বোঝাতেন, আর তিনি আবু উবাইদার আনা আ'শা ও আমর ইবনে মাদীকারিবের পঙ্‌ক্তি টানেন, সঙ্গে কাব ইবনে মালিকের ব্যবহারও, যেখানে বহুবচনটা বর্মের অর্থেই বসেছে। ইবনে আব্বাস (রাঃ) আর মুহাম্মাদ ইবনে কাব আল-কুরাযী থেকে তিনি লেখেন, ফেরাউনের বর্মটা ছিল গাঁথা মুক্তার; কেউ বলেছেন সোনার, কেউ লোহার, আর ওই বর্ম দেখেই তাকে চেনা যেত।"
          },
          {
            "en": "The two readings are not treated the same way. Al-Qurtubi quotes al-Akhfash flatly rejecting the armour sense, that saying with your coat of mail amounts to nothing. Ibn Kathir takes the opposite line: he lists Mujahid's body, al-Hasan's body with no soul in it, Abdullah ibn Shaddad's whole and undamaged, so that they could verify and recognise him, and Abu Sakhr's coat of mail, and holds that there is no contradiction between any of these. Al-Baghawi keeps both, the corpse first and the famous jewelled armour second.",
            "bn": "দুটি পাঠকে অবশ্য এক চোখে দেখা হয়নি। কুরতুবী আখফাশের কথা তুলে ধরেন, যিনি বর্মের অর্থ সোজা নাকচ করে দেন: ‘তোমার বর্মসহ’ বললে কোনো অর্থই দাঁড়ায় না। ইবনে কাসীর ঠিক উল্টো পথে যান। তিনি পাশাপাশি রাখেন মুজাহিদের দেহ, হাসানের রূহহীন দেহ, আবদুল্লাহ ইবনে শাদ্দাদের অক্ষত ও অবিকৃত দেহ, যাতে লোকে যাচাই করে চিনে নিতে পারে, আর আবু সাখরের বর্ম; তারপর বলেন, এসবের মধ্যে কোনো বিরোধ নেই। বাগাবী দুটোই রাখেন, আগে লাশ, পরে সেই বিখ্যাত জহরতখচিত বর্ম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Said Twice",
          "bn": "নিদর্শন শব্দটা দুবার"
        },
        "p": [
          {
            "en": "The word aya lands twice in this short verse, once as a singular and once as a plural. Pharaoh is to become an aya for those who come after him, and then most people are described as heedless of Our ayat. So the same word does the work at both ends: the body on the ridge is a sign, and the signs already scattered through the world are the ones nobody looks at. The closing clause is emphatic in Arabic, with inna and the lam of emphasis sitting on la-ghafilun.",
            "bn": "এই ছোট আয়াতে আয়াত শব্দটা দুবার আসে, একবার একবচনে আর একবার বহুবচনে। ফেরাউনকে হতে হবে পরবর্তীদের জন্য নিদর্শন, তারপরই বলা হচ্ছে, বেশির ভাগ মানুষ আমার নিদর্শনগুলো থেকে উদাসীন। একই শব্দ দুই প্রান্তে কাজ করছে: টিলার উপর পড়ে থাকা দেহটা নিদর্শন, আর দুনিয়াজুড়ে ছড়িয়ে থাকা নিদর্শনগুলোর দিকে কেউ তাকায় না। শেষ বাক্যটা আরবিতে জোর দিয়ে বলা, ইন্না আর তাকিদের লাম দুটোই বসেছে লাগাফিলূন শব্দের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi identifies the audience of li-man khalfaka as the Children of Israel and those of Pharaoh's people who had not drowned and had not yet heard. He notes a reading li-man khalafaka, whoever succeeds you in your land, and reports that Ali ibn Abi Talib (RA) read li-man khalaqaka, a sign for your Creator. Ibn Kathir records the same qaf reading from some of the salaf, and takes the sign as proof to the Children of Israel that Pharaoh was dead and that nothing withstands Allah's anger.",
            "bn": "লিমান খালফাকা বলতে কাদের বোঝানো হচ্ছে, কুরতুবী তা ঠিক করে দেন: বনী ইসরাঈল, আর ফেরাউনের কওমের যারা ডোবেনি এবং খবরটাও পায়নি। তিনি আরেক পাঠ উল্লেখ করেন, লিমান খালাফাকা, অর্থাৎ যে তোমার দেশে তোমার জায়গায় বসবে; আর আলী ইবনে আবী তালিব (রাঃ) পড়তেন লিমান খালাকাকা, তোমার স্রষ্টার জন্য নিদর্শন। ইবনে কাসীরও কাফ দিয়ে এই পাঠ কিছু সালাফ থেকে লেখেন, আর নিদর্শনটাকে ধরেন বনী ইসরাঈলের জন্য প্রমাণ হিসেবে যে ফেরাউন মরেছে আর আল্লাহর ক্রোধের সামনে কিছুই টেকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why They Had to See",
          "bn": "কেন তাদের দেখতেই হত"
        },
        "p": [
          {
            "en": "Every commentator consulted explains the verse by the same problem: some of the Children of Israel would not accept that Pharaoh had died. At-Tabari carries it with chains. Qatadah says groups of them denied it, so Allah cast him on the shore where they could look at him. Ibn Abbas (RA), through Sa'id ibn Jubayr, says the companions of Musa (AS) feared Pharaoh had not drowned and would not believe in his destruction, so Musa prayed and the sea put him out until they were certain.",
            "bn": "যত তাফসীর দেখা হয়েছে সবাই আয়াতটির ব্যাখ্যা দেয় একই সমস্যা দিয়ে: বনী ইসরাঈলের কেউ কেউ মানতে চাইছিল না যে ফেরাউন মারা গেছে। তাবারী কথাটা সনদসহ আনেন। কাতাদা বলেন, তাদের কিছু দল অস্বীকার করেছিল, তাই আল্লাহ তাকে সৈকতে ছুঁড়ে দিলেন যেন তারা দেখে নিতে পারে। ইবনে আব্বাস (রাঃ), সাঈদ ইবনে জুবাইরের সূত্রে, বলেন, মূসা (আ)-এর সঙ্গীদের ভয় ছিল ফেরাউন হয়তো ডোবেনি, তার ধ্বংসের কথা তারা মানতে পারছিল না; তখন মূসা দোয়া করলেন আর সাগর তাকে বের করে দিল, যতক্ষণ না তারা নিশ্চিত হল।"
          },
          {
            "en": "As-Sa'di gives the reason for the doubt rather than just the fact. He says the commentators hold that the Children of Israel carried such great terror of Pharaoh in their hearts that it was as though they could not believe he had been drowned, and doubted it; so Allah ordered the sea to throw him with his body onto a raised place, to be a lesson and a sign for them. Terror is a kind of belief too, and it outlives the man who caused it.",
            "bn": "সা'দী শুধু ঘটনাটা নয়, সন্দেহের কারণটাও বলেন। তিনি লেখেন, মুফাসসিরদের মত এই যে ফেরাউনকে নিয়ে বনী ইসরাঈলের বুকে এত বড় আতঙ্ক জমে ছিল যে তারা যেন বিশ্বাসই করতে পারছিল না সে ডুবে গেছে, সন্দেহে পড়ে গেল; তাই আল্লাহ সাগরকে হুকুম দিলেন তাকে দেহসহ উঁচু জায়গায় ফেলে দিতে, যাতে সেটা তাদের জন্য শিক্ষা আর নিদর্শন হয়। আতঙ্কও এক ধরনের বিশ্বাস, আর যে লোক আতঙ্ক ছড়িয়েছিল তার চেয়ে সেটা বেশি দিন বাঁচে।"
          },
          {
            "en": "Ma'arif al-Qur'an is the only commentary consulted that raises the modern question, and it raises it carefully. It notes newspaper reports of an intact body of a Pharaoh placed in the Cairo museum, and then says plainly that it cannot be said with certainty that this is the Pharaoh of Musa (AS), since every Egyptian ruler of that era carried the title. It adds that what happened to the corpse afterwards is not known. The seven other tafsirs consulted say nothing about any of this.",
            "bn": "যেসব তাফসীর দেখা হয়েছে তার মধ্যে কেবল মাআরিফুল কুরআন আধুনিক প্রশ্নটা তোলে, আর সাবধানেই তোলে। সেখানে লেখা আছে, পত্রিকায় খবর এসেছিল অক্ষত অবস্থায় এক ফেরাউনের দেহ কায়রোর জাদুঘরে রাখা আছে; তারপরই স্পষ্ট করে বলা হয়, এটা যে মূসা (আ)-এর যুগের সেই ফেরাউন তা নিশ্চিত করে বলা যায় না, কারণ ওই সময়ের মিসরের প্রত্যেক শাসকই এই উপাধি বহন করত। সেখানে আরও বলা আছে, লাশটার শেষ পর্যন্ত কী হয়েছিল তা জানা নেই। বাকি সাতটি তাফসীর এ নিয়ে কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Dated by a Fast",
          "bn": "রোজা দিয়ে দিনটা চেনা"
        },
        "p": [
          {
            "en": "Ibn Kathir attaches a narration to this verse, and it is about a date rather than a doctrine. He says Pharaoh and his chiefs were destroyed on the day of Ashura, and cites al-Bukhari. In Sahih al-Bukhari 4680, Ibn Abbas (RA) narrated: when the Prophet ﷺ arrived at Medina, the Jews were observing the fast on Ashura and they said, this is the day when Moses became victorious over Pharaoh; on that the Prophet ﷺ said to his companions, you have more right to celebrate Moses' victory than they have, so observe the fast on this day.",
            "bn": "ইবনে কাসীর এই আয়াতের সঙ্গে একটি বর্ণনা জুড়ে দেন, আর সেটা আকীদার নয়, তারিখের। তিনি বলেন, ফেরাউন আর তার প্রধানদের ধ্বংস হয়েছিল আশুরার দিনে, আর দলিল দেন বুখারীর। সহীহ বুখারী ৪৬৮০ নম্বরে ইবনে আব্বাস (রাঃ) বর্ণনা করেন: নবী ﷺ মদীনায় এসে দেখলেন ইহুদীরা আশুরার রোজা রাখছে, তারা বলল, এই সেই দিন যেদিন মূসা ফেরাউনের উপর বিজয়ী হয়েছিলেন; তখন নবী ﷺ সাহাবীদের বললেন, মূসার বিজয় উদযাপনে তোমাদের হক তাদের চেয়ে বেশি, তাই তোমরা এই দিনে রোজা রাখো।"
          },
          {
            "en": "A second narration in the same passage of Ibn Kathir belongs to the confession in 10:90 rather than to this verse. Jami' at-Tirmidhi 3107 records from Ibn Abbas (RA) that when Allah drowned Pharaoh he declared his belief in the God of the Children of Israel, and that Jibril said: O Muhammad ﷺ, if you could only have seen me, while I was taking the mud from the sea, and filling his mouth out of fear that the mercy would reach him. At-Tirmidhi graded it hasan. Nothing in the commentaries consulted here attaches a hadith to the body itself.",
            "bn": "ইবনে কাসীরের ওই একই আলোচনায় আরেকটি বর্ণনা আছে, তবে সেটা এই আয়াতের নয়, ১০:৯০ আয়াতের স্বীকারোক্তির সঙ্গে জড়ানো। জামে তিরমিযী ৩১০৭ নম্বরে ইবনে আব্বাস (রাঃ) থেকে আছে, আল্লাহ যখন ফেরাউনকে ডুবিয়ে দিলেন তখন সে বনী ইসরাঈলের ইলাহের প্রতি ঈমানের ঘোষণা দিল, আর জিবরীল বললেন: হে মুহাম্মাদ ﷺ, আপনি যদি আমাকে দেখতেন, আমি সাগরের কাদা তুলে তার মুখে ঠেসে দিচ্ছিলাম, এই ভয়ে যে রহমত তার নাগাল পেয়ে না যায়। তিরমিযী একে হাসান বলেছেন। দেহটাকে ঘিরে কোনো হাদিস কোনো তাফসীরেই পাওয়া যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Late Belief Recurs",
          "bn": "দেরির ঈমান আর কোথায় আসে"
        },
        "p": [
          {
            "en": "40:85 states the rule this scene illustrates: their faith did not benefit them once they saw Our punishment, and that is the way of Allah which has already passed among His servants. 4:18 puts the same closing door in front of an ordinary person, saying repentance is not for those who keep sinning until death arrives and then say, I have repented now. 23:99 gives the sentence such a person says at the end, my Lord, send me back, and the reply is a flat refusal.",
            "bn": "৪০:৮৫ আয়াত এই দৃশ্যের পেছনের নিয়মটা বলে দেয়: আমার শাস্তি দেখে ফেলার পর তাদের ঈমান আর কোনো কাজে আসেনি, আর আল্লাহর এই বিধান তাঁর বান্দাদের মধ্যে আগে থেকেই চলে আসছে। ৪:১৮ আয়াতে সেই একই দরজা বন্ধ হতে দেখা যায় সাধারণ মানুষের বেলায়: তওবা তাদের জন্য নয়, যারা গুনাহ করতেই থাকে, তারপর মৃত্যু হাজির হলে বলে, এখন আমি তওবা করছি। ২৩:৯৯ আয়াতে শোনা যায় শেষ মুহূর্তে এমন মানুষের মুখের কথা: হে আমার রব, আমাকে ফিরিয়ে পাঠান। জবাবে আসে সাফ না।"
          },
          {
            "en": "Two more belong here. 79:25 says Allah seized him as an exemplary punishment for the last and the first, which is the same idea of a case made public. 7:136 closes the drowning with the reason: because they denied Our signs and were heedless of them, the very word this verse ends on. Read together they say that the sign was never only for the people on that beach; it was filed for readers who would come long after the water had gone flat again.",
            "bn": "আরও দুটি আয়াত এখানে আসে। ৭৯:২৫ আয়াত বলে, আল্লাহ তাকে পাকড়াও করলেন আখেরাত আর দুনিয়ার শাস্তিতে; অর্থাৎ ঘটনাটাকে সবার সামনে নজির করে রাখা হল। ৭:১৩৬ আয়াত ডুবিয়ে মারার ঘটনা শেষ করে কারণটা জানিয়ে: তারা আমার নিদর্শনগুলো অস্বীকার করেছিল আর সেগুলো নিয়ে উদাসীন ছিল। উদাসীন, ঠিক এই শব্দেই আমাদের আয়াতটি শেষ হয়েছে। দুটো একসঙ্গে পড়লে বোঝা যায়, নিদর্শনটা কেবল ওই সৈকতের লোকদের জন্য ছিল না। পানি আবার শান্ত হয়ে যাওয়ার বহু পরে যারা পড়বে, তাদের জন্যও সেটা তুলে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict Over Anyone",
          "bn": "কারো বিচার আপনার হাতে নয়"
        },
        "p": [
          {
            "en": "The verse names a man the Quran has already judged by name, and it hands no reader the same authority over anyone else. What is on display is a case Allah closed, not a licence to close cases. Nobody alive is in the position the verse describes, because nobody alive has had his file sealed. The practical consequence is the opposite of the satisfaction the story invites: the man who reads this and thinks of an enemy has missed it, and the man who reads it and checks his own delay has not.",
            "bn": "আয়াতটি এমন একজনের নাম ধরে কথা বলছে, যার ফয়সালা কুরআন আগেই দিয়ে দিয়েছে। কিন্তু অন্য কারও ব্যাপারে সেই ফয়সালা দেওয়ার অধিকার কোনো পাঠকের হাতে তুলে দেয় না। সামনে রাখা হয়েছে আল্লাহর মীমাংসা করে দেওয়া একটি মামলা, মামলা মীমাংসা করার অনুমতি নয়। জীবিত কেউ এই আয়াতের মানুষটির জায়গায় নেই, কারণ জীবিত কারও খাতা এখনো বন্ধ হয়নি। তাই ঘটনাটা পড়ে মনে যে তৃপ্তি জাগে, কাজের বেলায় শিক্ষাটা ঠিক তার উল্টো। যে এটা পড়ে শত্রুর কথা ভাবে, সে আসল কথাটাই ধরতে পারেনি। আর যে পড়ে নিজের গড়িমসির হিসাব নেয়, সে ধরতে পেরেছে।"
          },
          {
            "en": "So the verse turns into a habit of not postponing. Take the repentance you have scheduled for a quieter month and make it tonight, in whatever words you have. Pay the debt you were going to settle after the next salary. Say the apology you were saving for a better mood. As-Sa'di ends his comment by contrasting the heedless with the person who has an intellect and a present heart, and a present heart is mostly a matter of acting while the thing is still in your hand.",
            "bn": "তাই আয়াতটা শেষ পর্যন্ত একটাই অভ্যাস শেখায়: কাজ ফেলে না রাখা। যে তওবাটা আপনি কোনো নিরিবিলি মাসের জন্য তুলে রেখেছেন, আজ রাতেই সেরে ফেলুন, মুখে যেমন কথা আসে তেমন কথাতেই। পরের বেতনের পর যে ধারটা শোধ করবেন ভেবেছিলেন, সেটা এখনই শোধ করুন। মন ভালো হলে যে মাফ চাইবেন ভেবেছিলেন, সেটা চেয়ে নিন। সা'দী তাঁর কথা শেষ করেন উদাসীনদের পাশাপাশি সেই মানুষটির কথা বলে, যার আকল আছে আর অন্তর হাজির। আর অন্তর হাজির থাকার বেশির ভাগটাই হল, জিনিসটা হাতে থাকতে থাকতে কাজটা সেরে ফেলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Water Rises",
          "bn": "পানি ওঠার আগেই"
        },
        "p": [
          {
            "en": "A supplication can be built from the verse's own words, and it is offered here as such, not as a transmitted du'a: O Allah, make me a person who sees Your signs while seeing still profits me, and do not leave me among the heedless; let my life be a sign for those who come after me, and not a warning against me. The verse's own vocabulary supplies it, ayat and ghafilun, and the request is to be the reader of the sign rather than the sign.",
            "bn": "আয়াতের নিজের শব্দ দিয়েই একটি দোয়া গড়ে নেওয়া যায়। এটা সেভাবেই দেওয়া হল, বর্ণিত কোনো দোয়া হিসেবে নয়: হে আল্লাহ, আমাকে এমন বান্দা বানান, যে আপনার নিদর্শন দেখে নেয় তখনই, যখন দেখাটা কাজে আসে; উদাসীনদের মধ্যে আমাকে ফেলে রাখবেন না; আমার জীবনটা যেন পরে আসা লোকদের জন্য নিদর্শন হয়, আমার বিরুদ্ধে সতর্কবার্তা না হয়। দুটি শব্দই আয়াতের: আয়াত আর গাফিলূন। আর চাওয়াটা হল, আমি যেন নিদর্শন পড়ে শেখার লোক হই, নিজেই নিদর্শন না হয়ে যাই।"
          },
          {
            "en": "Then the questions to carry. What am I still treating as reversible that may not be? Which warning have I already been shown so often that another would be wasted on me? If someone studied the shape my life leaves behind, what would it teach them, and would I want that taught? Is there anything I am refusing to concede in public that I have already conceded to myself in private? And what would I do tomorrow if I knew the door would close this month?",
            "bn": "এবার সঙ্গে নিয়ে যাওয়ার প্রশ্নগুলো। কোন জিনিসটাকে আমি এখনো ফিরিয়ে আনা যায় বলে ধরে আছি, অথচ হয়তো যায় না? কোন সতর্কবার্তা আমাকে এত বার দেখানো হয়ে গেছে যে আরেকবার দেখানো নিছক অপচয় হবে? আমার জীবন যে ছাপ রেখে যাচ্ছে কেউ যদি সেটা পড়ে, কী শিখবে, আর সেটা কি আমি শেখাতে চাই? এমন কিছু কি আছে যা লোকের সামনে মানতে চাইছি না, অথচ মনে মনে মেনে বসে আছি? আর দরজাটা এ মাসেই বন্ধ হয়ে যাবে জানলে কাল আমি কী করতাম?"
          }
        ]
      }
    ]
  },
  "10:93": {
    "sections": [
      {
        "h": {
          "en": "From the Sea to a Settlement",
          "bn": "সাগর পেরিয়ে স্থায়ী ঠিকানা"
        },
        "p": [
          {
            "en": "The story of Musa (AS) and Pharaoh in Surah Yunus has reached its end. In 10:92 the tyrant's body was made a sign for those after him. Now the verse turns to the people he had pursued. Wa-laqad bawwa'na Bani Isra'ila mubawwa'a sidqin: and We certainly settled the Children of Israel in a settlement of sidq, and provided them with good things. Ibn Kathir opens by reading it as a list of favours: Allah is telling of the blessings He gave them, blessings of religion and of the world.",
            "bn": "সূরা ইউনুসে মূসা (আঃ) আর ফিরআউনের কাহিনি শেষ প্রান্তে এসে গেছে। ১০:৯২ আয়াতে জালিমের দেহকে পরের মানুষদের জন্য নিদর্শন করা হয়েছিল। এবার আয়াতটি ফেরে সেই মানুষদের দিকে, যাদের পেছনে সে ধাওয়া করেছিল। ওয়া লাকাদ বাওওয়া’না বানী ইসরাঈলা মুবাওওয়াআ সিদকিন: আর আমি অবশ্যই বানী ইসরাঈলকে সিদকের এক আবাসে থিতু করেছিলাম, আর তাদের উত্তম জিনিস থেকে রিযক দিয়েছিলাম। ইবন কাসীর শুরুতেই একে নিয়ামতের তালিকা হিসেবে পড়েন। আল্লাহ জানাচ্ছেন, তাদের তিনি কী কী দিয়েছিলেন, দ্বীনের নিয়ামতও, দুনিয়ার নিয়ামতও।"
          },
          {
            "en": "Then the verse turns. After the home and the provision comes a third gift, knowledge, and with it the first mention of division: they did not differ until knowledge came to them. The next verse, 10:94, speaks straight to the Prophet ﷺ: if you are in doubt about what We sent down to you, ask those who have been reading the Book before you. None of the eight tafsirs read for this verse reports an occasion of revelation for it, so its place between those two verses is the context worked from here.",
            "bn": "তারপর আয়াতটি এমন দিকে মোড় নেয়, যা পাঠক হয়তো আশা করেন না। ঘর আর রিযকের পরে আসে তৃতীয় দান, জ্ঞান। আর তার সঙ্গেই প্রথমবার আসে ভাঙনের কথা: জ্ঞান আসার আগ পর্যন্ত তারা মতভেদ করেনি। পরের আয়াত, ১০:৯৪, সরাসরি নবী ﷺ-কে সম্বোধন করে: আমি তোমার প্রতি যা নাযিল করেছি তাতে সন্দেহ থাকলে তোমার আগে থেকে যারা কিতাব পড়ে আসছে তাদের জিজ্ঞেস কর। এ আয়াতের জন্য পড়া আটটি তাফসীরের কোনোটিই এর নাযিলের কোনো উপলক্ষ বর্ণনা করে না। তাই এই দুই আয়াতের মাঝখানে এর অবস্থানই এখানে প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home Called Truthful",
          "bn": "সত্যের নামে এক আবাস"
        },
        "p": [
          {
            "en": "At-Tabari and al-Baghawi both gloss bawwa'na as anzalna, We lodged them, and al-Baghawi adds when: after Pharaoh was destroyed. The same verb, in another form, appeared six verses earlier, in 10:87, when Musa (AS) and his brother were told to take houses for their people in Egypt. There it was an order under pressure; here the settling is done. At-Tabari renders the phrase as dwellings of sidq. Al-Qurtubi calls it a dwelling of sidq that is praised and chosen, and the Muyassar a good, chosen dwelling.",
            "bn": "তাবারী আর বাগাভী দুজনেই বাওওয়া’না শব্দের ব্যাখ্যা দেন আনযালনা দিয়ে, অর্থাৎ আমি তাদের এনে থাকতে দিলাম। বাগাভী সময়টাও জুড়ে দেন: ফিরআউন ধ্বংস হওয়ার পর। একই ক্রিয়া আরেক রূপে এসেছিল ছয়টি আয়াত আগে, ১০:৮৭ আয়াতে। সেখানে মূসা (আঃ) ও তাঁর ভাইকে বলা হয়েছিল মিসরে নিজেদের লোকদের জন্য ঘর বানাতে। সেখানে ছিল চাপের মধ্যে দেওয়া হুকুম, এখানে থিতু হওয়ার কাজটা সম্পন্ন। তাবারী বাক্যাংশটির অর্থ করেন সিদকের আবাসসমূহ। কুরতুবী বলেন, প্রশংসিত ও বাছাই করা সিদকের আবাস। মুয়াসসার বলে, উত্তম ও বাছাই করা এক আবাস।"
          },
          {
            "en": "Why sidq, truthfulness, for a place? Ma'arif al-Qur'an explains that sidq here means good and proper: they were given somewhere to live that suited them in every way. The provision is described just as carefully. At-Tabari reads min at-tayyibat as lawful provision, and al-Baghawi as lawful things. Ibn Kathir widens it to the lawful, good and beneficial provision that is pleasant both by nature and by the Law. Al-Qurtubi names fruits and the like, and as-Sa'di food, drink and the rest. So far the verse is nothing but gift.",
            "bn": "একটা জায়গার সঙ্গে সিদক, অর্থাৎ সত্যতা, কেন? মাআরিফুল কুরআন বুঝিয়ে বলে, এখানে সিদক মানে ভালো ও যথাযথ। তাদের এমন বাসস্থান দেওয়া হয়েছিল, যা সব দিক থেকে তাদের উপযোগী। রিযকের কথাও একই যত্নে বলা। তাবারী মিনাত তাইয়্যিবাত পড়েন হালাল রিযক অর্থে, বাগাভী পড়েন হালাল জিনিস অর্থে। ইবন কাসীর অর্থটা বড় করেন: হালাল, উত্তম, উপকারী রিযক, যা স্বভাবের দিক থেকেও রুচিকর, শরীয়তের দিক থেকেও। কুরতুবী নাম করেন ফলমূল ও এ জাতীয় জিনিসের, সা’দী খাবার, পানীয় ও অন্যান্য জিনিসের। এ পর্যন্ত আয়াতে শুধু দানেরই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Land the Commentators Name",
          "bn": "তাফসীরকারেরা কোন ভূমির নাম নেন"
        },
        "p": [
          {
            "en": "Where was this dwelling? The commentators differ, and at-Tabari sets out the difference with its chains. It was said, he writes, that ash-Sham and Bayt al-Maqdis were meant; and it was said, ash-Sham and Egypt. He reports ad-Dahhak: dwellings of sidq, Egypt and ash-Sham. He reports Qatada: Allah settled them in ash-Sham and Bayt al-Maqdis. And he reports Ibn Zayd: ash-Sham, after which Ibn Zayd recited 21:71, the land which We blessed for all the worlds. At-Tabari gives both readings and does not choose between them.",
            "bn": "এই আবাস কোথায় ছিল? তাফসীরকারদের মধ্যে মতভেদ আছে, আর তাবারী সনদসহ মতভেদটা সাজিয়ে দেন। তিনি লেখেন, কেউ বলেছেন এর দ্বারা শাম ও বাইতুল মাকদিস বোঝানো হয়েছে, কেউ বলেছেন শাম ও মিসর। দাহহাকের কথা তিনি আনেন: সিদকের আবাস মানে মিসর ও শাম। কাতাদার কথা আনেন: আল্লাহ তাদের শাম ও বাইতুল মাকদিসে থিতু করেছিলেন। আর ইবন যায়দের কথা আনেন: শাম। এরপর ইবন যায়দ ২১:৭১ আয়াত তিলাওয়াত করেন, যেখানে বলা হয়েছে সেই ভূমির কথা, যাতে আমি বিশ্ববাসীর জন্য বরকত রেখেছি। তাবারী দুটি মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi put Egypt first. Each then adds, under it was said, al-Urdunn and Filastin, and each closes with ad-Dahhak's Egypt and ash-Sham. Al-Baghawi describes that second land as the holy land which Allah wrote as an inheritance for Ibrahim (AS) and his descendants. As-Sa'di keeps to the first reading in substance: Allah lodged them in the dwellings of Pharaoh's people and made them heirs to their land and homes. The Muyassar joins the two and speaks of a good, chosen dwelling in ash-Sham and Egypt.",
            "bn": "কুরতুবী ও বাগাভী প্রথমে মিসরের কথা বলেন। এরপর দুজনেই 'বলা হয়' বলে যোগ করেন উরদুন ও ফিলাস্তীনের নাম, আর শেষ করেন দাহহাকের মত দিয়ে: মিসর ও শাম। দ্বিতীয় ভূমিটির পরিচয় দিতে বাগাভী বলেন, এ সেই পবিত্র ভূমি, যা আল্লাহ ইবরাহীম (আঃ) ও তাঁর বংশধরদের উত্তরাধিকার হিসেবে লিখে রেখেছিলেন। সা’দী মূলত প্রথম মতের পথেই থাকেন। তাঁর ভাষায়, আল্লাহ তাদের ফিরআউনের লোকদের বাসস্থানে থাকতে দিলেন, তাদের জমি আর ঘরবাড়ির উত্তরাধিকারী করলেন। মুয়াসসার দুটোকে মিলিয়ে বলে শাম ও মিসরে উত্তম, বাছাই করা এক আবাসের কথা।"
          },
          {
            "en": "Ibn Kathir, introducing it with it was said, names the lands of Egypt and ash-Sham around Bayt al-Maqdis, and reads the verse beside 7:137 and 26:57 to 26:59, where the Children of Israel inherit what Pharaoh's people left behind. The disagreement stays a disagreement; this article takes no side. Each of these names describes a gift within the story's own past. Nothing in the verse, and nothing in this article, is a statement about any present-day land, border or state, or a claim made on behalf of anyone living.",
            "bn": "ইবন কাসীর 'বলা হয়' কথাটি দিয়ে শুরু করে বাইতুল মাকদিসের আশপাশের মিসর ও শাম অঞ্চলের নাম নেন। আয়াতটি তিনি পড়েন ৭:১৩৭ এবং ২৬:৫৭ থেকে ২৬:৫৯ আয়াতের পাশে রেখে, যেখানে ফিরআউনের লোকেরা যা ফেলে গেছে তার উত্তরাধিকারী হয় বানী ইসরাঈল। মতভেদটা এখানে মতভেদ হিসেবেই থাকছে। এই লেখা কোনো পক্ষ নিচ্ছে না। এসব নামের প্রতিটিই কাহিনির নিজের অতীতের এক দানের বর্ণনা। আজকের কোনো ভূখণ্ড, সীমানা বা রাষ্ট্র নিয়ে আয়াতটি কিছু বলে না, এই লেখাও বলে না। জীবিত কারও পক্ষে কোনো দাবিও এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Knowledge Was",
          "bn": "কোন জ্ঞানের কথা"
        },
        "p": [
          {
            "en": "Then comes fa-ma khtalafu hatta ja'ahumu al-'ilm: they did not differ until the knowledge came to them. What was that knowledge? At-Tabari's own reading ties it to the Prophet ﷺ. Before Muhammad ﷺ was sent, he says, they were agreed on his prophethood, from the description they found written with them. When what they knew came to them, some disbelieved in him and some believed, and the believers among them were few. So al-'ilm, knowledge, stands in place of al-ma'lum, the person known.",
            "bn": "এরপর আসে ফামাখতালাফূ হাত্তা জাআহুমুল ইলম: জ্ঞান আসার আগ পর্যন্ত তারা মতভেদ করেনি। সেই জ্ঞানটা কী? তাবারী নিজের ব্যাখ্যায় একে যুক্ত করেন নবী ﷺ-এর সঙ্গে। তাঁর কথা হলো, মুহাম্মাদ ﷺ প্রেরিত হওয়ার আগে তারা তাঁর নবুওয়াত মেনে নেওয়ার ব্যাপারে একমত ছিল, এ নিয়ে তাদের মধ্যে কোনো মতভেদ ছিল না। কারণ তাদের কাছে লিখিত আকারে তাঁর বিবরণ তারা পেত। যাঁকে তারা চিনত, তিনি যখন এলেন, তখন তাদের কেউ তাঁকে অস্বীকার করল, কেউ ঈমান আনল। আর ঈমানদারেরা ছিল সংখ্যায় অল্প। তাই এখানে ইলম, অর্থাৎ জ্ঞান, বসেছে মা’লূম, অর্থাৎ জানা ব্যক্তির জায়গায়।"
          },
          {
            "en": "Al-Qurtubi follows the same line through Ibn 'Abbas (RA): it means Qurayza, an-Nadir and the Children of Israel of the Prophet's ﷺ time, who believed in him and awaited his coming, then envied him once he came. For al-Qurtubi the knowledge is the Qur'an, and Muhammad ﷺ, and he credits the reading of al-'ilm as al-ma'lum to at-Tabari. Al-Baghawi gives both forms: the Qur'an with the clear proof that he is a true messenger, or, under it was said, the one they knew, Muhammad ﷺ. He explains the grammar with 31:11, hadha khalqu Allah, where creating means what is created.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে একই পথে চলেন। তাঁর বর্ণনায়, এর দ্বারা বোঝানো হয়েছে কুরাইযা, নাযীর আর নবী ﷺ-এর যুগের বানী ইসরাঈলকে। তারা তাঁর প্রতি বিশ্বাস রাখত, তাঁর আগমনের অপেক্ষায় থাকত, কিন্তু তিনি আসার পর তাঁকে হিংসা করল। কুরতুবীর মতে জ্ঞান মানে কুরআন এবং মুহাম্মাদ ﷺ। ইলমকে মা’লূম অর্থে পড়ার কথাটা তিনি তাবারীর নামে উল্লেখ করেন। বাগাভী দুটো রূপই দেন। হয় কুরআন, সঙ্গে এই স্পষ্ট প্রমাণ যে তিনি সত্য রাসূল। নয়তো, 'বলা হয়' বলে, যাঁকে তারা চিনত সেই মুহাম্মাদ ﷺ। ব্যাকরণটা তিনি বোঝান ৩১:১১ আয়াত দিয়ে: হাযা খালকুল্লাহ। সেখানে খালক, অর্থাৎ সৃষ্টি করা, মানে সৃষ্ট বস্তু।"
          },
          {
            "en": "A second reading makes the knowledge the scripture itself. At-Tabari reports that some took al-'ilm here to be the Book of Allah and His revelation, and gives Ibn Zayd's words: the Book of Allah which He sent down, and the command He gave them. The Muyassar holds the two together: the knowledge that required them to stay united, including what the Torah contained of news of Muhammad's ﷺ prophethood. Ibn Kathir reads it widely: they differed in no matter except after the knowledge came, and had no business differing, since Allah had made it clear to them and removed the confusion.",
            "bn": "আরেকটি ব্যাখ্যায় জ্ঞান মানে খোদ কিতাব। তাবারী জানান, কেউ কেউ এখানে ইলম বলতে বুঝেছেন আল্লাহর কিতাব ও তাঁর ওহী। এ প্রসঙ্গে তিনি ইবন যায়দের কথা আনেন: আল্লাহর নাযিল করা কিতাব, আর তাদের প্রতি তাঁর দেওয়া হুকুম। মুয়াসসার দুটি ব্যাখ্যাকে একসঙ্গে ধরে। তার ভাষায়, সেই জ্ঞান, যা তাদের ঐক্যবদ্ধ থাকা জরুরি করে দিয়েছিল, আর তার মধ্যে আছে তাওরাতে থাকা মুহাম্মাদ ﷺ-এর নবুওয়াতের খবরও। ইবন কাসীর অর্থটা ব্যাপক রাখেন। জ্ঞান আসার পরেই তারা নানা বিষয়ে মতভেদ করেছে, অথচ মতভেদ করার কোনো অধিকার তাদের ছিল না। আল্লাহ তো তাদের কাছে সব স্পষ্ট করে দিয়েছিলেন, সংশয় দূর করে দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivalry Dressed as Being Right",
          "bn": "সঠিক হওয়ার পোশাকে বাড়াবাড়ি"
        },
        "p": [
          {
            "en": "Whichever reading is taken, the sentence has the same shape: the thing that should have ended disagreement became its occasion. As-Sa'di says so outright. They did not differ in the truth until the knowledge came that called for their unity and harmony; but some of them transgressed against others, and many came to have desires and aims contrary to the truth, and so a great deal of difference arose among them. On this reading the fault was never in the knowledge. It lay in what people did with it once they had it.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, বাক্যের গড়ন একই থাকে: যে জিনিসের কাজ ছিল মতভেদ মিটিয়ে দেওয়া, সেটাই হয়ে গেল মতভেদের উপলক্ষ। সা’দী কথাটা খোলাখুলি বলেন। সত্যের ব্যাপারে তারা মতভেদ করেনি, যতক্ষণ না সেই জ্ঞান এল, যা তাদের ঐক্য ও সম্প্রীতির দাবি রাখত। কিন্তু তাদের একদল আরেকদলের উপর বাড়াবাড়ি করল। অনেকের মধ্যে জন্ম নিল এমন খেয়ালখুশি আর স্বার্থ, যা সত্যের বিপরীত। ফলে তাদের মধ্যে মতভেদ হল প্রচুর। এ ব্যাখ্যায় দোষ কখনো জ্ঞানের ছিল না। দোষ ছিল জ্ঞান হাতে পাওয়ার পর মানুষ তা দিয়ে যা করল তাতে।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari's report, asks of the factions of desire whether they ever fought over anything but baghy, transgression, and names its two kinds. One is rivalry over the world, and fighting over it. The other is baghy in knowledge: a man sees the other as ignorant and mistaken, sees himself as right and learned, and then lords it over the mistaken one with his rightness and his learning. At-Tabari's editor notes that the words baghyan baynahum, which stood after the verse in the printed edition and the manuscript, are not part of it but of sister verses, 3:19, 42:14 and 45:17, so he removed them.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ খেয়ালখুশির দলগুলো সম্পর্কে প্রশ্ন তোলেন: বাগয়, অর্থাৎ বাড়াবাড়ি ছাড়া আর কী নিয়ে তারা কখনো লড়েছে? তারপর তিনি এর দুই ধরন বলেন। একটি দুনিয়া নিয়ে রেষারেষি, আর তা নিয়ে লড়াই। অন্যটি জ্ঞানের বাড়াবাড়ি। একজন মানুষ অন্যজনকে মনে করে অজ্ঞ ও ভুল, নিজেকে মনে করে সঠিক ও জ্ঞানী। তারপর নিজের সঠিকতা আর জ্ঞান নিয়ে সে ভুল মানুষটির উপর চড়াও হয়। তাবারীর সম্পাদক জানান, ছাপা সংস্করণ আর পাণ্ডুলিপি দুটোতেই আয়াতের পরে বাগয়ান বাইনাহুম কথাটি ছিল। কিন্তু এটি আসলে এর সমগোত্রীয় আয়াত ৩:১৯, ৪২:১৪ ও ৪৫:১৭-এর অংশ, তাই তিনি তা বাদ দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration of the Splits",
          "bn": "ভাগ হয়ে যাওয়ার হাদীস"
        },
        "p": [
          {
            "en": "Ibn Kathir brings a narration under this verse: the Jews and the Christians divided into sects, and this umma will divide into seventy-three. He gives a fuller wording, which he says al-Hakim recorded in his Mustadrak and which is found in the Sunan and Musnad collections. That wording was not checked against the Mustadrak here, so it is not quoted. At-Tirmidhi's version, from Abu Hurayra (RA), was confirmed, and it reads in full: The Jews split into seventy-one sects, or seventy-two sects, and the Christians similarly, and my Ummah will split into seventy-three sects.",
            "bn": "এ আয়াতের আলোচনায় ইবন কাসীর একটি বর্ণনা আনেন: ইহুদি ও খ্রিস্টানরা নানা দলে ভাগ হয়েছে, আর এই উম্মাহ ভাগ হবে তিয়াত্তর দলে। তিনি এর একটি দীর্ঘতর ভাষ্য দেন, এবং বলেন হাকিম তা তাঁর মুসতাদরাকে বর্ণনা করেছেন, আর তা সুনান ও মুসনাদ গ্রন্থগুলোতেও আছে। সেই ভাষ্য এখানে মুসতাদরাকের সঙ্গে মিলিয়ে দেখা হয়নি, তাই তা উদ্ধৃত করা হচ্ছে না। তিরমিযীর বর্ণনাটি, আবু হুরায়রা (রাঃ) থেকে, যাচাই করা হয়েছে। পুরোটা এরকম: ইহুদিরা একাত্তর দলে, কিংবা বাহাত্তর দলে ভাগ হয়েছে, খ্রিস্টানরাও তেমনই। আর আমার উম্মাহ ভাগ হবে তিয়াত্তর দলে।"
          },
          {
            "en": "At-Tirmidhi records it as Hadith 2640 and grades it himself: the hadith of Abu Hurayra is hasan sahih. It is a general narration. No tafsir read here reports it as the occasion of this verse; joining the two is Ibn Kathir's reading. What the narration does is plain. The Prophet ﷺ sets his own umma in the same line as those before it, in the very thing this verse names: splitting. It names none of the seventy-three, and it gives no reader leave to sort the people around him into them. Its weight falls on the one who hears it.",
            "bn": "তিরমিযী এটি ২৬৪০ নম্বর হাদীস হিসেবে বর্ণনা করেছেন এবং নিজেই মান নির্ধারণ করেছেন: আবু হুরায়রার হাদীসটি হাসান সহীহ। বর্ণনাটি সাধারণ, এ আয়াতের সঙ্গে বাঁধা নয়। এখানে পড়া কোনো তাফসীর একে এ আয়াতের নাযিলের উপলক্ষ বলে না। এ দুটিকে জোড়া লাগানো ইবন কাসীরের নিজের পাঠ। বর্ণনাটির কাজ পরিষ্কার। নবী ﷺ নিজের উম্মাহকে আগের লোকদের সঙ্গে একই সারিতে দাঁড় করান, ঠিক সেই বিষয়ে, যার কথা এ আয়াত বলে: ভাগ হয়ে যাওয়া। তিয়াত্তরটির কোনোটির নাম এতে নেই। চারপাশের মানুষদের সেগুলোর মধ্যে ভাগ করে বসানোর অনুমতিও এটি কোনো পাঠককে দেয় না। এর ভার পড়ে যে শোনে তারই উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Kept for the Day",
          "bn": "রায় তোলা রইল কিয়ামতের জন্য"
        },
        "p": [
          {
            "en": "The verse closes: inna rabbaka yaqdi baynahum yawma al-qiyamati fima kanu fihi yakhtalifun, your Lord will judge between them on the Day of Resurrection in what they used to differ over. At-Tabari reads it as said to the Prophet ﷺ: your Lord will judge between those of the Children of Israel who differed about you. Al-Qurtubi keeps it general: He will rule and decide between them, rewarding the obedient and punishing the disobedient. As-Sa'di says He judges with the wisdom of justice that springs from His complete knowledge and all-embracing power. Ibn Kathir glosses yaqdi simply as He will separate them.",
            "bn": "আয়াতের শেষ কথা: ইন্না রাব্বাকা ইয়াকদী বাইনাহুম ইয়াওমাল কিয়ামাতি ফীমা কানূ ফীহি ইয়াখতালিফূন, যে বিষয়ে তারা মতভেদ করত, কিয়ামতের দিন তোমার রব সে বিষয়ে তাদের মধ্যে ফয়সালা করবেন। তাবারী একে নবী ﷺ-এর প্রতি বলা কথা হিসেবে পড়েন: বানী ইসরাঈলের যারা তোমাকে নিয়ে মতভেদ করেছে, তোমার রব তাদের মধ্যে ফয়সালা করবেন। কুরতুবী অর্থটা সাধারণ রাখেন: তিনি তাদের মধ্যে বিচার ও মীমাংসা করবেন, অনুগতকে প্রতিদান দেবেন, অবাধ্যকে শাস্তি দেবেন। সা’দী বলেন, তিনি ফয়সালা করবেন ন্যায়ের প্রজ্ঞা দিয়ে, যার উৎস তাঁর পূর্ণ জ্ঞান আর সর্বব্যাপী ক্ষমতা। ইবন কাসীর ইয়াকদীর অর্থ করেন সংক্ষেপে: তিনি তাদের আলাদা করে দেবেন।"
          },
          {
            "en": "This must be said plainly. The verse describes the Children of Israel of a past age, and in at-Tabari's and al-Qurtubi's reading those of the Prophet's ﷺ own time, and it reserves the verdict on their difference to Allah. It licenses nothing against any living person or community, Jews today included. No reader may take it as leave to insult, suspect or harm anyone, and no reader inherits the judgment it holds back. The verse names the Judge and names the Day. Whoever passes that sentence now, on someone else, has taken a seat the verse left empty.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীত যুগের বানী ইসরাঈলের বর্ণনা দেয়, আর তাবারী ও কুরতুবীর পাঠে নবী ﷺ-এর নিজের যুগের বানী ইসরাঈলেরও। তাদের মতভেদের রায় আয়াতটি আল্লাহর জন্য তুলে রাখে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, আজকের ইহুদিদের বিরুদ্ধেও, এ আয়াত কোনো অনুমতি দেয় না। কাউকে অপমান করা, সন্দেহ করা বা ক্ষতি করার ছাড়পত্র হিসেবে কোনো পাঠক একে নিতে পারেন না। আয়াত যে রায় তুলে রেখেছে, তার উত্তরাধিকারও কেউ পান না। বিচারক কে আর দিনটা কবে, আয়াত দুটোই বলে দিয়েছে। আজ অন্য কারও উপর সেই রায় যে শোনায়, সে বসে পড়েছে এমন আসনে, যা আয়াত খালি রেখে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Illness of the True Religion",
          "bn": "সঠিক দ্বীনের অনুসারীদের রোগ"
        },
        "p": [
          {
            "en": "As-Sa'di is the commentator who turns the verse round to face its reader. This, he writes, is the disease that befalls the people of the true religion. When Satan cannot get them to obey him in leaving the religion altogether, he works to stir them against one another and to cast enmity and hatred between them. Then comes the difference that follows from that, then their calling one another misguided, then their enmity towards one another, and that, as-Sa'di says, is the delight of the accursed one's eye.",
            "bn": "সা’দীই সেই তাফসীরকার, যিনি আয়াতটিকে ঘুরিয়ে পাঠকের মুখোমুখি দাঁড় করান। তিনি লেখেন, সঠিক দ্বীনের অনুসারীদের যে রোগ ধরে, এ সেটাই। দ্বীন পুরোপুরি ছেড়ে দেওয়ার ব্যাপারে শয়তান যখন তাদের দিয়ে নিজের কথা মানাতে পারে না, তখন সে লেগে যায় তাদের একজনকে আরেকজনের বিরুদ্ধে উসকে দিতে, তাদের মধ্যে শত্রুতা আর বিদ্বেষ ঢুকিয়ে দিতে। তারপর আসে তার অনিবার্য ফল, মতভেদ। এরপর একে অপরকে পথভ্রষ্ট বলা, একে অপরের সঙ্গে শত্রুতা। সা’দী বলেন, ঠিক এটাই অভিশপ্তের চোখ জুড়ানোর জিনিস।"
          },
          {
            "en": "His question is the one the verse leaves behind. If their Lord is one, their Messenger one and their religion one, and their common interests agree, then over what do they differ in a way that scatters them, breaks their bond and undoes their order, costing them what it costs of their religious and worldly interests, and letting what dies of their religion die? As-Sa'di ends by asking Allah for gentleness towards His believing servants: to gather what is scattered among them, mend what is cracked, and bring the far back to the near.",
            "bn": "তাঁর প্রশ্নটাই সেই প্রশ্ন, যা আয়াত রেখে যায়। তাদের রব যখন একজন, রাসূল একজন, দ্বীন একটি, আর তাদের সবার সাধারণ স্বার্থও এক, তখন কী নিয়ে তারা এমন মতভেদ করে, যা তাদের ছত্রভঙ্গ করে দেয়, বন্ধন ছিঁড়ে দেয়, শৃঙ্খলা ভেঙে দেয়? তাতে তাদের দ্বীনি ও দুনিয়াবি স্বার্থের যা হারানোর তা হারায়, দ্বীনের যা মরার তা মরে যায়। সা’দী শেষ করেন আল্লাহর কাছে দু‘আ করে, যেন তিনি তাঁর মু’মিন বান্দাদের প্রতি কোমল হন। যেন তাদের বিচ্ছিন্নতা জোড়া লাগান, ফাটল মেরামত করেন, আর দূরে সরে যাওয়াদের কাছের মানুষদের কাছে ফিরিয়ে আনেন।"
          },
          {
            "en": "So the verse is not read here as a story about other people. Its warning concerns what can happen to any community once knowledge has come: knowledge given to bind people together becomes the ground for contempt between them. In which argument did what I learned make me harder rather than humbler? Whom have I quietly filed among the mistaken, and stopped speaking to as a brother? And which dispute in my own circle am I trying to close now, when the verse says only Allah will close it on the Day?",
            "bn": "তাই এখানে আয়াতটিকে অন্যদের কাহিনি হিসেবে পড়া হচ্ছে না। এর সতর্কবাণী যে কোনো সম্প্রদায়ের জন্য, জ্ঞান আসার পর যাদের মধ্যে এমনটা ঘটতে পারে। যে জ্ঞান এসেছিল মানুষকে বেঁধে রাখতে, সেটাই হয়ে ওঠে পরস্পরকে তুচ্ছ করার কারণ। কোন তর্কে আমার শেখা জিনিস আমাকে বিনয়ী না করে কঠিন করে তুলেছে? কাকে আমি চুপচাপ ভুল লোকদের খাতায় তুলে দিয়েছি, আর তার সঙ্গে ভাইয়ের মতো কথা বলা বন্ধ করেছি? আর নিজের মহলের কোন বিবাদ আমি এখনই মিটিয়ে ফেলতে চাইছি, অথচ আয়াত বলছে কিয়ামতের দিন তা মেটাবেন কেবল আল্লাহ?"
          }
        ]
      }
    ]
  },
  "10:95": {
    "sections": [
      {
        "h": {
          "en": "A Second Never, Heavier Still",
          "bn": "দ্বিতীয় নিষেধ, আরও ভারী"
        },
        "p": [
          {
            "en": "Surah Yunus has just closed the story of Musa (AS) and Pharaoh; in 10:93 the Children of Israel differ only after knowledge has come to them. Then 10:94 turns to the Prophet ﷺ with a condition: if you are in doubt about what We sent down to you, ask those who read the Book before you; the truth has come to you from your Lord, so never be among the doubters. This verse follows at once with a second never.",
            "bn": "সূরা ইউনুস এইমাত্র মূসা (আঃ) ও ফিরআউনের কাহিনি শেষ করেছে। ১০:৯৩ আয়াতে বনী ইসরাঈল মতভেদে জড়ায় জ্ঞান আসার পরেই। এরপর ১০:৯৪ আয়াত নবী ﷺ-এর দিকে ফেরে একটা শর্ত নিয়ে: তোমার প্রতি যা নাযিল করেছি তাতে যদি সন্দেহ থাকে, তোমার আগে থেকে যারা কিতাব পড়ে তাদের জিজ্ঞেস করো। তোমার রবের কাছ থেকে সত্য এসে গেছে, কাজেই কখনো সন্দেহকারীদের দলে যেয়ো না। ঠিক তার পরেই এই আয়াত আরেকটা নিষেধ নিয়ে আসে।"
          },
          {
            "en": "Wa-la takunanna mina lladhina kadhdhabu bi-ayati llah: and never be of those who denied the signs of Allah. The verb carries the doubled nun of emphasis, the same form that closes 10:94, so the two prohibitions stand side by side in one shape. Then comes a short clause joined by fa: fa-takuna mina l-khasirin, and so be among the losers. Ten Arabic words, and the last of them is the verdict.",
            "bn": "ওয়া লা তাকূনান্না মিনাল্লাযীনা কায্যাবূ বিআয়াতিল্লাহ: আর কখনো তাদের দলে যেয়ো না, যারা আল্লাহর আয়াতকে মিথ্যা বলেছে। ক্রিয়াটির শেষে জোর দেওয়ার দ্বিত্ব নূন আছে। ১০:৯৪ আয়াতের শেষ নিষেধেও ঠিক এই রূপ, ফলে দুটি নিষেধ একই চেহারায় পাশাপাশি দাঁড়ায়। তারপর ফা দিয়ে জোড়া ছোট একটা বাক্য: ফাতাকূনা মিনাল খাসিরীন, তাহলে তুমি ক্ষতিগ্রস্তদের একজন হয়ে যাবে। আরবিতে মাত্র দশটি শব্দ, আর শেষ শব্দটাই রায়।"
          },
          {
            "en": "The commentators read the verse in both directions. Al-Qurtubi quotes 10:94 and 10:95 together and speaks of the address in these two verses as one. Ma'arif al-Qur'an groups it forward instead, with 10:96 and 10:97, and says the three support and emphasise one subject while warning those who are heedless. The verse is a hinge: it finishes a warning about doubt and opens a passage about those who will not believe.",
            "bn": "তাফসীরকারেরা আয়াতটিকে দুই দিক থেকেই পড়েন। কুরতুবী ১০:৯৪ ও ১০:৯৫ আয়াত একসঙ্গে উদ্ধৃত করেন, আর এ দুই আয়াতের সম্বোধনকে এক করেই দেখেন। মাআরিফুল কুরআন আবার একে জুড়ে দেয় সামনের দিকে, ১০:৯৬ ও ১০:৯৭ আয়াতের সঙ্গে। তার ভাষায়, তিনটি আয়াত একই বিষয়কে সমর্থন দেয়, জোরালো করে, আর উদাসীনদের সতর্ক করে। আয়াতটি তাই কবজার মতো: সন্দেহ নিয়ে সতর্কবাণী শেষ করে, আর যারা ঈমান আনবে না তাদের আলোচনা খুলে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Wavering, and Then Worse",
          "bn": "দোদুল্যমানতা, তারপর তার চেয়েও মন্দ"
        },
        "p": [
          {
            "en": "As-Sa'di sums up the pair in one sentence. Allah has forbidden two things here. The first is doubt about this Qur'an and wavering over it, which is what 10:94 warns against. The second, more severe than that, is denying it outright, and that is this verse. He identifies the signs of Allah here with the Qur'an itself: Allah's clear signs, which admit no denial in any way. And he notes what the verse attaches to the second: loss.",
            "bn": "সা'দী দুই আয়াতের সারকথা একটিমাত্র বাক্যে বলে দেন। আল্লাহ এখানে দুটি জিনিস নিষেধ করেছেন। প্রথমটি এই কুরআন নিয়ে সন্দেহ আর দোদুল্যমানতা, ১০:৯৪ আয়াত যার বিরুদ্ধে সতর্ক করে। দ্বিতীয়টি তার চেয়েও কঠিন: সরাসরি একে মিথ্যা বলা। এই আয়াতের বিষয় সেটাই। তাঁর মতে এখানে আল্লাহর আয়াত মানে কুরআন নিজেই, আল্লাহর এমন স্পষ্ট আয়াত যা কোনোভাবেই মিথ্যা বলে উড়িয়ে দেওয়ার মতো নয়। তিনি এটাও লক্ষ করেন যে দ্বিতীয়টির সঙ্গে আয়াত জুড়ে দিয়েছে ক্ষতির পরিণাম।"
          },
          {
            "en": "The word that ends 10:94, al-mumtarin, names an inner state. At-Tabari glosses it as those who doubt the soundness and reality of what has come, and al-Baghawi simply as the doubters. Denial, takdhib, is a step outward: no longer a question held in the chest but a verdict pronounced, that the message is false. Doubt left unanswered is not yet denial, but the two verses set them side by side for a reason.",
            "bn": "১০:৯৪ আয়াতের শেষ শব্দ আল মুমতারীন মনের ভেতরের একটা অবস্থার নাম। তাবারী এর ব্যাখ্যা দেন: যারা যা এসেছে তার সঠিকতা ও বাস্তবতা নিয়ে সন্দেহ করে। বাগাভী শুধু বলেন: সন্দেহকারীরা। তাকযীব বা মিথ্যা বলা সেখান থেকে এক ধাপ বাইরে। তখন আর বুকের ভেতর চেপে রাখা প্রশ্ন নয়, মুখে ঘোষিত রায়: এই বার্তা মিথ্যা। জবাব না পাওয়া সন্দেহ এখনো অস্বীকার নয়। তবু দুই আয়াত এ দুটিকে পাশাপাশি রেখেছে, অকারণে নয়।"
          },
          {
            "en": "As-Sa'di then states a principle and applies it here: forbidding a thing is a command to its opposite. So this verse, which only says do not, also commands. What it commands, in his words, is complete assent to the Qur'an, the heart's being at rest with it, and turning towards it in knowledge and in action. By that, he says, a servant becomes one of those who profit, and loss is lifted from them.",
            "bn": "এরপর সা'দী একটা নীতি উল্লেখ করে এখানে প্রয়োগ করেন: কোনো কিছু নিষেধ করা মানে তার বিপরীতটির আদেশ। তাহলে যে আয়াত শুধু 'না' বলছে, সে একটা আদেশও দিচ্ছে। তাঁর ভাষায় সে আদেশ হলো কুরআনকে পরিপূর্ণভাবে সত্য বলে মেনে নেওয়া, অন্তর তাতে নিশ্চিন্ত হওয়া, আর জ্ঞানে ও আমলে কুরআনের দিকে এগিয়ে যাওয়া। তিনি বলেন, এভাবেই বান্দা লাভবানদের একজন হয়, আর ক্ষতি তার থেকে দূর হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed to Him, Meant for Others",
          "bn": "সম্বোধন তাঁকে, লক্ষ্য অন্যরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi give the same short comment on this verse: the address is to the Prophet ﷺ, and someone other than him is meant. Al-Qurtubi says it of these two verses; al-Baghawi says all of this is spoken to the Prophet ﷺ with others intended by it. On 10:94 al-Qurtubi puts the point in a single line: you are not in doubt, but others besides you have doubted.",
            "bn": "কুরতুবী ও বাগাভী এই আয়াতে একই ছোট মন্তব্য করেন: সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য তিনি ছাড়া অন্যরা। কুরতুবী কথাটা বলেন এ দুই আয়াত সম্পর্কে। বাগাভী বলেন, এর পুরোটাই নবী ﷺ-কে উদ্দেশ করে বলা, অথচ লক্ষ্য অন্য মানুষ। ১০:৯৪ আয়াতে কুরতুবী বিষয়টা এক লাইনে বলে দেন: তুমি সন্দেহে নেই, সন্দেহ করেছে তুমি ছাড়া অন্যরা।"
          },
          {
            "en": "Al-Baghawi, on 10:94, explains this as a habit of Arabic speech: a man is addressed and someone else is meant. His evidence comes from the Qur'an. Surah al-Ahzab opens with O Prophet, fear Allah, and the next verse closes with Allah being aware of what you do, in the plural, not what you do in the singular. Surah at-Talaq opens with O Prophet, and continues: when you divorce women, again in the plural. The singular address opens the door, and the plural shows who walks through it.",
            "bn": "১০:৯৪ আয়াতে বাগাভী একে আরবি ভাষার একটা রীতি বলে ব্যাখ্যা করেন: সম্বোধন করা হয় একজনকে, আর বোঝানো হয় অন্য কাউকে। প্রমাণ তিনি আনেন কুরআন থেকেই। সূরা আহযাব শুরু হয় 'হে নবী, আল্লাহকে ভয় করো' দিয়ে। অথচ পরের আয়াতের শেষে আছে, তোমরা যা করো আল্লাহ সে খবর রাখেন। ক্রিয়াটা বহুবচন, একবচন নয়। সূরা তালাক শুরু হয় 'হে নবী' দিয়ে, তারপরই বলে: তোমরা যখন স্ত্রীদের তালাক দাও। এখানেও বহুবচন। একবচনের সম্বোধন দরজা খোলে, আর বহুবচন দেখিয়ে দেয় কারা ভেতরে ঢুকছে।"
          },
          {
            "en": "Other readings on 10:94 aim the condition at a different hearer. Al-Baghawi reports that people in the Prophet's ﷺ time were believers, deniers and doubters, and that the words speak to the doubter: if you, O person, are in doubt. Al-Qurtubi relays from the grammarians Tha'lab and al-Mubarrad that the sense is say, O Muhammad, to the disbeliever, so that the idol-worshipper is sent to ask Jews who had accepted Islam, such as Abdullah ibn Salam (RA).",
            "bn": "১০:৯৪ আয়াতের আরও কিছু পাঠ শর্তটাকে অন্য শ্রোতার দিকে তাক করে। বাগাভী জানান, নবী ﷺ-এর যুগে মানুষ ছিল তিন রকম: বিশ্বাসী, অস্বীকারকারী আর সন্দেহকারী। কথাটা বলা হয়েছে সন্দেহকারীকে: হে মানুষ, তুমি যদি সন্দেহে থাকো। কুরতুবী ব্যাকরণবিদ সা'লাব ও মুবাররাদ থেকে বর্ণনা করেন, অর্থ হলো: হে মুহাম্মাদ, কাফিরকে বলো। ফলে মূর্তিপূজারীকে পাঠানো হচ্ছে ইসলাম গ্রহণকারী ইহুদিদের কাছে জিজ্ঞেস করতে, যেমন আবদুল্লাহ ইবন সালাম (রাঃ)।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Are My Son",
          "bn": "তুমি যদি আমার ছেলে হও"
        },
        "p": [
          {
            "en": "At-Tabari reads this verse as spoken to the Prophet ﷺ directly: do not be, O Muhammad, of those who denied the proofs of Allah and His evidences. On 10:94 he raises the hard question himself. Was the Messenger ﷺ in doubt about Allah's report, that it was certain truth, so that he had to be told this? His answer is a single word, no, and he adds that a group of the people of knowledge said the same.",
            "bn": "তাবারী আয়াতটিকে পড়েন সরাসরি নবী ﷺ-এর প্রতি সম্বোধন হিসেবে: হে মুহাম্মাদ, যারা আল্লাহর দলিল-প্রমাণকে মিথ্যা বলেছে, তুমি তাদের দলে যেয়ো না। ১০:৯৪ আয়াতে কঠিন প্রশ্নটা তিনি নিজেই তোলেন। আল্লাহর দেওয়া খবর যে নিশ্চিত সত্য, তা নিয়ে কি রাসূল ﷺ সন্দেহে ছিলেন, যে কারণে তাঁকে এ কথা বলতে হলো? তাঁর জবাব এক শব্দের: না। সঙ্গে যোগ করেন, আলেমদের একটি দলও একই কথা বলেছেন।"
          },
          {
            "en": "His reason is an Arabic idiom. The Arabs say to a servant, if you are my servant, do as I command, though the master has no doubt whose servant he is; and a man says to his son, if you are my son, be dutiful to me. At-Tabari sets beside this 5:116, where Allah asks Isa (AS) whether he told people to take him and his mother as gods, knowing he had not. The Qur'an came down in their tongue, so Allah addressed him as they address each other.",
            "bn": "তাঁর যুক্তি আরবদের একটা বাকরীতি। আরবরা গোলামকে বলে, তুমি যদি আমার গোলাম হও, আমার হুকুম মানো। অথচ সে কার গোলাম, তা নিয়ে মনিবের কোনো সন্দেহ নেই। বাবা ছেলেকে বলে, তুমি যদি আমার ছেলে হও, আমার সঙ্গে সদাচরণ করো। তাবারী এর পাশে রাখেন ৫:১১৬ আয়াত। সেখানে আল্লাহ ঈসা (আঃ)-কে জিজ্ঞেস করেন, তুমি কি মানুষকে বলেছিলে আমাকে ও আমার মাকে ইলাহ বানাও? অথচ আল্লাহ জানতেন, তিনি তা বলেননি। কুরআন নেমেছে আরবদের ভাষায়, তাই আল্লাহ তাঁকে সেভাবেই সম্বোধন করেছেন, যেভাবে তারা একে অপরকে করে।"
          },
          {
            "en": "Al-Baghawi relays the same reasoning from al-Farra': Allah knew His Messenger was not doubting, and spoke in the manner of the Arabs. At-Tabari still leaves room for the other reading: addressed to the Prophet ﷺ but meant for one who professed faith with his tongue while his insight into the prophethood was not yet sound. That, he says, is a view whose soundness cannot be pushed away. They differ on whom the words aim at; none of them says he was in doubt.",
            "bn": "বাগাভী একই যুক্তি ফাররা থেকে বর্ণনা করেন: আল্লাহ জানতেন তাঁর রাসূল সন্দেহে নেই, তিনি কথা বলেছেন আরবদের রীতিতে। তবু তাবারী অন্য পাঠটির জন্যও জায়গা রাখেন। সম্বোধন নবী ﷺ-কে, কিন্তু উদ্দেশ্য এমন লোক, যে মুখে ঈমানের কথা বলেছে অথচ নবুওয়াত নিয়ে তার অন্তর্দৃষ্টি তখনো পরিষ্কার হয়নি। তাবারীর ভাষায়, এ মতের সঠিকতা ঠেলে সরানো যায় না। সুতরাং কথাটা কাকে লক্ষ্য করে, তা নিয়ে তাফসীরকারদের মতভেদ আছে। কিন্তু তাঁদের কেউই বলেন না যে তিনি সন্দেহে ছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Neither Doubted Nor Asked",
          "bn": "তিনি সন্দেহও করেননি, জিজ্ঞেসও করেননি"
        },
        "p": [
          {
            "en": "At-Tabari backs his no with the early scholars. Sa'id ibn Jubayr, in three chains, says of this passage that the Prophet ﷺ did not doubt and did not ask; one wording reads, he neither doubted nor asked. In the third chain al-Hasan al-Basri is reported saying the same. Ibn Kathir adds that Ibn Abbas (RA), Sa'id ibn Jubayr and al-Hasan al-Basri said likewise, and he calls the passage a firming for the community, telling believers that their Prophet's description is found in the earlier books.",
            "bn": "তাবারী তাঁর 'না'-এর পক্ষে প্রথম যুগের আলেমদের কথা আনেন। সাঈদ ইবন জুবাইর তিনটি সনদে এ আয়াত সম্পর্কে বলেন, নবী ﷺ সন্দেহ করেননি, জিজ্ঞেসও করেননি। এক বর্ণনার শব্দ: তিনি সন্দেহও করেননি, প্রশ্নও করেননি। তৃতীয় সনদে হাসান বসরী থেকেও একই কথা আসে। ইবন কাসীর যোগ করেন, ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর ও হাসান বসরী এমনটাই বলেছেন। তাঁর মতে এ অংশ উম্মাহর জন্য দৃঢ়তার উৎস। এতে মুমিনদের জানানো হচ্ছে, তাদের নবীর বিবরণ আগের কিতাবগুলোতে আছে।"
          },
          {
            "en": "Qatadah also appears in at-Tabari, by two chains, relaying words attributed to the Prophet ﷺ himself on this verse. He says only that they were mentioned to him, or that they reached him, and names no one in between, so the chain stops short. No grading accompanies it, and nothing here is built on it. Al-Qurtubi likewise relays, from al-Husayn ibn al-Fadl, an unchained narration on the same topic, and it too is only mentioned.",
            "bn": "তাবারীর কাছে দুটি সনদে কাতাদাও আছেন। তিনি এ আয়াত প্রসঙ্গে স্বয়ং নবী ﷺ-এর নামে কিছু কথা বর্ণনা করেন। তিনি শুধু বলেন, কথাটা তাঁদের কাছে উল্লেখ করা হয়েছে, কিংবা তাঁদের কাছে পৌঁছেছে। মাঝখানে কারও নাম নেই, তাই সনদ মাঝপথে থেমে গেছে। এর কোনো মান নির্ণয়ও সঙ্গে নেই, আর এখানে এর উপর কিছুই দাঁড় করানো হচ্ছে না। কুরতুবীও হুসাইন ইবনুল ফাদল থেকে একই বিষয়ে সনদবিহীন একটি বর্ণনা আনেন। সেটারও এখানে শুধু উল্লেখই থাকছে।"
          },
          {
            "en": "Al-Husayn ibn al-Fadl's own point, in al-Qurtubi, is about grammar: the fa with conditional particles neither requires the act nor establishes it. If you are in doubt does not say that doubt occurred. No commentary fetched for this verse attaches a sound, graded hadith to it. What remains are the statements of Sa'id ibn Jubayr and al-Hasan, their own understanding of the verse, and they agree with the language.",
            "bn": "কুরতুবীর বর্ণনায় হুসাইন ইবনুল ফাদলের নিজের কথাটা ব্যাকরণ নিয়ে: শর্তবাচক অব্যয়ের সঙ্গে আসা ফা কাজটা ঘটা জরুরি করে না, ঘটেছে বলে প্রমাণও করে না। 'তুমি যদি সন্দেহে থাকো' বললেই বোঝায় না যে সন্দেহ ঘটেছে। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো সহীহ, মান নির্ণীত হাদীস জুড়ে দেয়নি। থাকে সাঈদ ইবন জুবাইর ও হাসানের বক্তব্য। এগুলো আয়াত সম্পর্কে তাঁদের নিজস্ব বোঝাপড়া, আর ভাষার সঙ্গে তা মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs Known, Still Refused",
          "bn": "চেনা প্রমাণ, তবু প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "What are the signs of Allah here? At-Tabari and the Muyassar use the same pair of words: the proofs of Allah and His evidences. As-Sa'di identifies them with the Qur'an, the clear signs that admit no denial. The difference is one of reach. The first casts the word over every proof Allah has set up; the second fixes it on the Book that 10:94 has just named.",
            "bn": "এখানে আল্লাহর আয়াত বলতে কী বোঝায়? তাবারী ও মুয়াসসার একই জোড়া শব্দ ব্যবহার করেন: আল্লাহর দলিল ও তাঁর প্রমাণ। সা'দী একে কুরআন বলেই চিহ্নিত করেন, সেই স্পষ্ট আয়াত যা মিথ্যা বলার সুযোগ রাখে না। পার্থক্যটা পরিধির। প্রথম পাঠ শব্দটাকে ছড়িয়ে দেয় আল্লাহর দাঁড় করানো সব প্রমাণের উপর। দ্বিতীয়টি একে বেঁধে দেয় সেই কিতাবে, যার কথা ১০:৯৪ আয়াত এইমাত্র বলেছে।"
          },
          {
            "en": "Ibn Kathir draws the line from here to those who knew. He cites 7:157, the unlettered Prophet whom they find written with them in the Torah and the Gospel, and says they recognise him from their books as they recognise their own sons, yet they cover it, distort it and alter it, and do not believe though the proof stands against them. The Qur'an makes the same comparison in 2:146 and 6:20, and 6:20 adds: those who have lost themselves will not believe.",
            "bn": "ইবন কাসীর এখান থেকে একটা রেখা টানেন তাদের দিকে, যারা জানত। তিনি ৭:১৫৭ আয়াত উদ্ধৃত করেন: সেই উম্মী নবী, যাঁর কথা তারা তাওরাত ও ইনজীলে নিজেদের কাছে লেখা পায়। তাঁর ভাষায়, তারা কিতাব থেকে তাঁকে এমনভাবে চেনে, যেমন নিজের সন্তানকে চেনে। তবু ব্যাপারটা ঢেকে রাখে, বিকৃত করে, বদলে দেয়। প্রমাণ দাঁড়িয়ে থাকার পরও ঈমান আনে না। সন্তানকে চেনার এই তুলনা কুরআনে আছে ২:১৪৬ ও ৬:২০ আয়াতে। ৬:২০ আয়াত আরও বলে: যারা নিজেদের ক্ষতি করেছে, তারা ঈমান আনবে না।"
          },
          {
            "en": "This needs saying plainly. The verse describes people who knew and denied in that time, and it licenses nothing against any living person or community, whether Jewish, Christian or any other. At-Tabari says the ones to be asked in 10:94 were the truthful and believing among the People of the Book, such as Abdullah ibn Salam (RA), and as-Sa'di that a group's testimony belongs to its upright members. The warning is aimed at the reader's own heart.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করছে সেই যুগের এমন মানুষের কথা, যারা জেনেও অস্বীকার করেছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, ইহুদি, খ্রিস্টান বা অন্য যে-ই হোক, এ আয়াত কোনো কিছুর অনুমতি দেয় না। তাবারী বলেন, ১০:৯৪ আয়াতে যাদের জিজ্ঞেস করতে বলা হয়েছে, তারা আহলে কিতাবের মধ্যে সত্যবাদী ও ঈমানদারেরা, যেমন আবদুল্লাহ ইবন সালাম (রাঃ)। সা'দী বলেন, কোনো দলের সাক্ষ্য মানে তাদের ন্যায়নিষ্ঠ লোকদের সাক্ষ্য। সতর্কবাণীর নিশানা পাঠকের নিজের অন্তর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sale With No Profit",
          "bn": "যে বেচাকেনায় কোনো লাভ নেই"
        },
        "p": [
          {
            "en": "The verse ends on al-khasirin, the losers, and at-Tabari and as-Sa'di both read it in the language of trade. At-Tabari explains the loser as someone whose share has been cheated, who sold the mercy of Allah and His pleasure and took in exchange His displeasure and His punishment. His own verb, sold, makes the picture a bargain gone wrong. The Muyassar is shorter: the losers are those with whom Allah is displeased and who have met His punishment.",
            "bn": "আয়াত শেষ হয় আল খাসিরীন শব্দে, অর্থাৎ ক্ষতিগ্রস্তরা। তাবারী ও সা'দী দুজনেই শব্দটাকে পড়েন ব্যবসার ভাষায়। তাবারীর ব্যাখ্যায় ক্ষতিগ্রস্ত সেই লোক, যার ভাগ ঠকিয়ে নেওয়া হয়েছে। সে আল্লাহর রহমত আর সন্তুষ্টি বেচে দিয়ে বিনিময়ে নিয়েছে তাঁর অসন্তোষ ও শাস্তি। 'বেচে দেওয়া' শব্দটা তাঁর নিজের, তাতেই ছবিটা হয়ে যায় এক লোকসানি সওদা। মুয়াসসার আরও সংক্ষেপে বলে: ক্ষতিগ্রস্ত তারা, যাদের উপর আল্লাহ অসন্তুষ্ট এবং যারা তাঁর শাস্তির মুখোমুখি হয়েছে।"
          },
          {
            "en": "As-Sa'di defines the loss more sharply: it is the absence of any profit at all. It means missing the reward in this world and the next, and meeting punishment in this world and the next. Against it he sets whoever assents fully and so joins the profiting, those who reach the loftiest of aims, the finest of hopes and the most complete of virtues.",
            "bn": "সা'দী ক্ষতির সংজ্ঞা দেন আরও ধারালোভাবে: এ হলো একেবারেই কোনো লাভ না থাকা। মানে দুনিয়া ও আখিরাতে সওয়াব হারানো, আর দুনিয়া ও আখিরাতে শাস্তির মুখে পড়া। এর বিপরীতে তিনি রাখেন সেই মানুষকে, যে পুরোপুরি সত্য বলে মেনে নেয়। সে লাভবানদের দলে যায়, যারা পেয়েছে সবচেয়ে উঁচু লক্ষ্য, সবচেয়ে উত্তম আকাঙ্ক্ষা আর সবচেয়ে পূর্ণ গুণাবলি।"
          },
          {
            "en": "The Qur'an ties this word to the Book elsewhere too. In 2:121, of those who recite the Book as it should be recited, it says they believe in it, and whoever disbelieves in it, those are the losers. In 39:15 the losers are those who lose themselves and their families on the Day of Resurrection, and that is called the clear loss. Beside these, the last word of 10:95 is not a setback but an account closed at a loss.",
            "bn": "কুরআন অন্য জায়গাতেও এই শব্দটাকে কিতাবের সঙ্গে বেঁধে দিয়েছে। ২:১২১ আয়াতে বলা হয়েছে, যারা কিতাব যথাযথভাবে তিলাওয়াত করে, তারাই এর উপর ঈমান রাখে। আর যে একে অস্বীকার করে, তারাই ক্ষতিগ্রস্ত। ৩৯:১৫ আয়াতে ক্ষতিগ্রস্ত তারা, যারা কিয়ামতের দিন নিজেদের এবং নিজেদের পরিবারকে হারিয়ে বসে। সেটাকেই বলা হয়েছে সুস্পষ্ট ক্ষতি। এগুলোর পাশে রাখলে ১০:৯৫ আয়াতের শেষ শব্দটা সাময়িক ধাক্কা নয়, লোকসানে বন্ধ হয়ে যাওয়া গোটা এক হিসাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Assent That Reaches the Hands",
          "bn": "যে বিশ্বাস আমলে গড়ায়"
        },
        "p": [
          {
            "en": "For a reader today, denial rarely sounds like the word false. It is usually quieter: a verse admired and never obeyed, a ruling explained away because it is inconvenient, a doubt kept warm instead of taken to someone who knows. The previous verse sent the doubter to ask those with knowledge. That is still the way off the slope: bring the question into the open, to people of knowledge and to the text itself, before it settles into a verdict.",
            "bn": "আজকের পাঠকের কাছে অস্বীকার কদাচিৎ 'মিথ্যা' শব্দের চেহারায় আসে। সাধারণত সে আসে চুপিসারে। কোনো আয়াতের প্রশংসা করি, অথচ কখনো মানি না। কোনো বিধান অসুবিধাজনক বলে ব্যাখ্যা দিয়ে পাশ কাটাই। কোনো সন্দেহ জানা মানুষের কাছে না নিয়ে মনের ভেতরে লালন করি। আগের আয়াত সন্দেহকারীকে পাঠিয়েছিল জ্ঞানীদের জিজ্ঞেস করতে। ঢাল থেকে নামার পথ আজও সেটাই: প্রশ্নটা রায় হয়ে জমে যাওয়ার আগেই খোলাখুলি নিয়ে আসুন আলেমদের কাছে, আর কুরআনের কাছে।"
          },
          {
            "en": "As-Sa'di's reading of the command hidden in this prohibition gives the rest of the shape: complete assent, a heart at rest with the Qur'an, and turning towards it in knowledge and in action. Assent that stays in the head has not yet reached the hands. If the Prophet ﷺ, who never doubted, was addressed with this warning, the rest of us can hear it without offence, and ask Allah for the profit He describes instead of the loss.",
            "bn": "এই নিষেধের ভেতরে লুকানো আদেশ নিয়ে সা'দীর পাঠ বাকি ছবিটা পূর্ণ করে দেয়: কুরআনকে পুরোপুরি সত্য বলে মেনে নেওয়া, অন্তর তাতে নিশ্চিন্ত থাকা, আর জ্ঞানে ও আমলে তার দিকে এগোনো। যে বিশ্বাস শুধু মাথায় থেকে যায়, তা এখনো হাত-পায়ে পৌঁছায়নি। যে নবী ﷺ কখনো সন্দেহ করেননি, তাঁকেই যদি এ সতর্কবাণী শোনানো হয়, তাহলে আমরা বাকিরা মন খারাপ না করেই তা শুনতে পারি। আর আল্লাহর কাছে চাইতে পারি সেই লাভ, যার কথা তিনি বলেছেন, ক্ষতি নয়।"
          }
        ]
      }
    ]
  },
  "10:99": {
    "sections": [
      {
        "h": {
          "en": "After the One Exception",
          "bn": "সেই ব্যতিক্রমের পরেই"
        },
        "p": [
          {
            "en": "Surah Yunus is Makkan, and this verse lands at the end of a long argument with people who could not be argued into faith. 10:96 says that those against whom the word of your Lord has come into effect will not believe, and 10:97 adds that no sign would move them until they see the painful punishment. 10:98 then asks whether any town ever believed while belief still profited it, and names the exception, the people of Yunus (AS).",
            "bn": "সূরা ইউনুস মক্কী। আয়াতটি আসে এক লম্বা তর্কের শেষে, এমন লোকদের সঙ্গে তর্ক, যুক্তি দিয়ে যাদের ঈমানে আনা যায়নি। ১০:৯৬ বলছে, যাদের ব্যাপারে তোমার রবের কথা সত্য হয়ে গেছে তারা ঈমান আনবে না। ১০:৯৭ যোগ করে, যন্ত্রণাদায়ক শাস্তি চোখে না দেখা পর্যন্ত কোনো নিদর্শনই তাদের নাড়াতে পারবে না। এরপর ১০:৯৮ জিজ্ঞেস করে, এমন কোনো জনপদ কি ছিল, যারা ঈমান এনেছিল তখন, যখন ঈমান আনায় লাভ হত? আর নাম আসে সেই ব্যতিক্রমের, ইউনুস (আ)-এর জাতি।"
          },
          {
            "en": "What follows keeps the same subject. 10:100 says that no soul believes except by the permission of Allah, and 10:101 tells the Prophet ﷺ to say, look at what is in the heavens and the earth, then adds that signs do not benefit a people who will not believe. None of the commentaries consulted reports an occasion of revelation here, as is normal in a Makkan argument. The placement is the context, and it is the close of a case already made.",
            "bn": "এরপরের আয়াতগুলোও একই প্রসঙ্গ ধরে রাখে। ১০:১০০ বলছে, আল্লাহর অনুমতি ছাড়া কেউ ঈমান আনতে পারে না। ১০:১০১ আয়াতে নবী ﷺ-কে বলতে বলা হচ্ছে, আসমান আর যমীনে যা আছে তার দিকে চেয়ে দেখ; তারপর যোগ হয়, যারা ঈমান আনবে না তাদের জন্য নিদর্শন কোনো কাজে আসে না। দেখা তাফসীরগুলোর একটিও এখানে কোনো শানে নুযূল জানায় না, মাক্কী তর্কে যা স্বাভাবিক। আয়াতের অবস্থানটাই তার প্রেক্ষাপট, আর তা হল দলিল পেশ শেষ হয়ে যাওয়ার মুহূর্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Fifteen Words and a Turn",
          "bn": "পনেরো শব্দ, তারপর মোড়"
        },
        "p": [
          {
            "en": "The verse runs to 15 Arabic words in the text of surah Yunus, and one pause mark is printed in the line without being counted among them. It breaks cleanly at that mark. The first half is a condition contrary to fact: wa law sha'a rabbuka la-amana man fi al-ard. The particle law states a condition that did not happen, and the lam on la-amana answers it. Nothing is being predicted here. Something is being denied by the shape of the sentence.",
            "bn": "সূরা ইউনুসের পাঠে আয়াতটি ১৫টি আরবি শব্দের, আর লাইনে ছাপা একটি ওয়াকফ চিহ্ন এ গোনার বাইরে থাকে। ঠিক সেখানেই আয়াতটি দুই ভাগ হয়ে যায়। প্রথম ভাগ এমন শর্ত যা ঘটেনি: ওয়া লাও শাআ রাব্বুকা লাআমানা মান ফিল আরদ। লাও শব্দটি না-ঘটা শর্তই বোঝায়, আর লাআমানা-র লাম সেই শর্তের জবাব দেয়। এখানে ভবিষ্যতের কোনো খবর দেওয়া হচ্ছে না। বাক্যের গড়নেই একটা কথা নাকচ হয়ে যাচ্ছে।"
          },
          {
            "en": "Then the doubling at the end of that clause, kulluhum jami'an, all of them, altogether. At-Tabari raises the objection himself, since kull already carries the sense of the whole and jami' carries it too, so why say both? He reports the Arabic grammarians differing over it. Some of the Basrans made jami'an pure emphasis, comparing 16:51, where the prohibition of taking two deities uses a word for two after a noun that is already dual.",
            "bn": "তারপর সেই ভাগের শেষে শব্দের জোড়া, কুল্লুহুম জামীআন, তাদের সবাই, একসঙ্গে সকলে। আপত্তিটা তাবারী নিজেই তোলেন: কুল্ল শব্দেই তো গোটাটা বোঝায়, জামীতেও তাই, তাহলে দুটোই বলা কেন? তিনি জানান, আরবি ব্যাকরণবিদরা এ নিয়ে একমত নন। বসরার কেউ কেউ জামীআনকে নিছক জোর দেওয়ার শব্দ ধরেছেন, আর তুলনায় এনেছেন ১৬:৫১ আয়াত, যেখানে দুই ইলাহ গ্রহণের নিষেধ এসেছে দ্বিবচন শব্দের পরেও আবার দুই বোঝানো শব্দ বসিয়ে।"
          },
          {
            "en": "Al-Qurtubi names the parties to the same question. Kulluhum, he says, is emphasis for man, while jami'an is accusative as a circumstantial state on Sibawayh's account, and al-Akhfash made it emphasis after kull, citing 16:51 as well. The disagreement is small and worth leaving as a disagreement. Then the sentence turns: afa-anta tukrihu al-nas. The interrogative hamza is prefixed, and the pronoun anta stands ahead of its verb, so the question is built around the person being asked.",
            "bn": "একই প্রশ্নে কুরতুবী নামগুলো ধরিয়ে দেন। তিনি বলেন, কুল্লুহুম হল মান শব্দের তাকীদ; আর জামীআন সীবাওয়াইহির মতে হালের কারণে নাসব, আর আখফাশ একে কুল্ল-এর পরের তাকীদই ধরেছেন এবং ১৬:৫১ আয়াতটিই দলিল হিসেবে এনেছেন। মতভেদটা ছোট, আর মতভেদ হিসেবেই রেখে দেওয়া ভালো। এরপর বাক্যটা মোড় নেয়: আফাআনতা তুকরিহুন নাস। সামনে বসেছে প্রশ্নের হামযা, আর আনতা সর্বনামটি ক্রিয়ার আগে দাঁড়িয়ে আছে, ফলে প্রশ্নটা গড়ে উঠেছে কাকে জিজ্ঞেস করা হচ্ছে তাকে ঘিরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "He Would Have Constrained Them",
          "bn": "বাধ্য করেই ফেলতেন"
        },
        "p": [
          {
            "en": "As-Sa'di fills in what the willing would have involved. Had your Lord willed, he says, it would have been by inspiring them with faith and turning their hearts toward taqwa; His power is adequate to that, but His wisdom required that some be believers and some deniers. Al-Muyassar keeps it plainer, that Allah guides whom He wills and leaves astray whom He wills in accordance with His wisdom, and that compelling people to faith is not within your capacity.",
            "bn": "ইচ্ছাটা করলে তা কীভাবে হত, সেটা সা'দী ধরিয়ে দেন। তিনি বলেন, তোমার রব চাইলে তাদের অন্তরে ঈমান ঢেলে দিতেন আর হৃদয়গুলোকে তাকওয়ার দিকে ফিরিয়ে দিতেন; এ কাজে তাঁর কুদরত পুরোপুরি যথেষ্ট। কিন্তু তাঁর হিকমত চেয়েছে যে কেউ হবে মু'মিন, কেউ হবে অস্বীকারকারী। মুয়াসসার আরও সোজা করে বলে, আল্লাহ যাকে চান হিদায়াত দেন, যাকে চান পথভ্রষ্ট হতে দেন, সবই তাঁর হিকমত অনুযায়ী; আর মানুষকে জোর করে ঈমানে আনা তোমার সাধ্যের বাইরে।"
          },
          {
            "en": "Al-Qurtubi answers with a verb, and it is the sharpest word said on this verse. Law sha'a rabbuka la-amana, he glosses, means la-idtarrahum ilayhi, He would have constrained them to it. Ibn Kathir puts the same point as permission: your Lord would have given leave to all the people of the earth to believe in what you brought, and they would all have believed, but He has wisdom in what He does. Either way, faith everywhere would have been faith imposed, and that is the thing not done.",
            "bn": "কুরতুবী জবাব দেন একটি ক্রিয়া দিয়ে, আর এ আয়াত নিয়ে বলা কথাগুলোর মধ্যে সেটিই সবচেয়ে ধারালো। তাঁর ব্যাখ্যায় লাও শাআ রাব্বুকা লাআমানা মানে লাইদতাররাহুম ইলাইহি: তিনি তাদের এর দিকে বাধ্যই করে ফেলতেন। ইবনে কাসীর একই কথা বলেন অনুমতির ভাষায়: তোমার রব চাইলে দুনিয়ার সব মানুষকে তুমি যা এনেছ তাতে ঈমান আনার অনুমতি দিতেন, তখন সবাই ঈমান আনত; কিন্তু তিনি যা করেন তাতে তাঁর হিকমত থাকে। যেভাবেই পড়ুন, সবার ঈমান আনাটা হত চাপিয়ে দেওয়া ঈমান, আর ঠিক সেটাই করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Written Before the Sending",
          "bn": "পাঠানোর আগেই লেখা"
        },
        "p": [
          {
            "en": "At-Tabari reads the refusal through the decree. Allah says to His prophet: had your Lord willed, all of them would have believed in you and confirmed that what you brought is true. But He does not will it, because the decree had gone out before you were sent, that none believes in you and follows you except whoever had felicity written for him in the first Book, before the heavens and the earth were created.",
            "bn": "আল্লাহ কেন তা চাননি, তাবারী সেটা বোঝেন তাকদীরের আলোয়। আল্লাহ তাঁর নবীকে বলছেন, তোমার রব চাইলে সবাই তোমাকে মেনে নিত আর স্বীকার করত যে তুমি যা এনেছ তা সত্য। কিন্তু তিনি তা চান না, কারণ তোমাকে পাঠানোর আগেই ফয়সালা হয়ে গেছে: তোমাকে সে-ই মানবে আর তোমার পিছনে সে-ই চলবে, যার জন্য প্রথম কিতাবে সৌভাগ্য লেখা হয়ে গিয়েছিল, আসমান আর যমীন সৃষ্টিরও আগে।"
          },
          {
            "en": "He then brings the report he is reading it by. Through his chain to Ibn Abbas (RA), at-Tabari records that the Messenger of Allah ﷺ was eager for all people to believe and to follow him upon guidance, so Allah informed him that none believes except whoever has felicity already preceding from Allah in the first remembrance, and none goes astray except whoever has wretchedness preceding. Al-Qurtubi carries the same words from Ibn Abbas (RA) in his comment on this verse.",
            "bn": "এরপর তিনি সেই বর্ণনাটি আনেন, যার আলোকে তিনি আয়াতটি পড়ছেন। ইবনে আব্বাস (রাঃ) পর্যন্ত নিজের সনদে তাবারী তুলে আনেন, আল্লাহর রাসূল ﷺ চাইতেন সব মানুষ ঈমান আনুক আর হিদায়াতের উপর তাঁর অনুসরণ করুক; তাই আল্লাহ তাঁকে জানিয়ে দিলেন, সে-ই ঈমান আনবে যার জন্য আল্লাহর কাছে প্রথম যিকরে আগেই সৌভাগ্য লেখা আছে, আর সে-ই পথ হারাবে যার জন্য আগেই দুর্ভাগ্য লেখা আছে। কুরতুবীও এ আয়াতের ব্যাখ্যায় ইবনে আব্বাস (রাঃ) থেকে ঠিক এ কথাগুলোই আনেন।"
          },
          {
            "en": "Al-Baghawi says plainly what the others leave implied: this is a consolation for the Prophet ﷺ, because he was eager that all people believe. That changes how the closing question sounds. It is not a charge that he had been reaching for force; it is the lifting of a weight he had picked up. Al-Qurtubi adds a further report, also from Ibn Abbas (RA), that the people meant here is Abu Talib, given as a view that was said, not the settled sense.",
            "bn": "বাকিরা যা ইঙ্গিতে রাখেন, বাগাবী তা সোজা করে বলে দেন: এটি নবী ﷺ-এর জন্য সান্ত্বনা, কারণ তিনি চাইতেন সব মানুষ ঈমান আনুক। এতে শেষের প্রশ্নটার সুর বদলে যায়। প্রশ্নটা তাঁর বিরুদ্ধে অভিযোগ নয় যে তিনি জোর খাটাতে যাচ্ছিলেন। বরং যে বোঝা তিনি নিজে কাঁধে তুলে নিয়েছিলেন, সেটা নামিয়ে দেওয়া। কুরতুবী আরেকটি বর্ণনাও যোগ করেন, সেটিও ইবনে আব্বাস (রাঃ) থেকে: এখানে নাস বলতে আবূ তালিবকে বোঝানো হয়েছে। তবে তিনি এটাকে 'কেউ কেউ বলেছেন' ধরনের মত হিসেবেই আনেন, আয়াতের প্রতিষ্ঠিত অর্থ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Report Stops",
          "bn": "বর্ণনা যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "No commentary consulted for this verse attaches a saying of the Prophet ﷺ to it. What at-Tabari and al-Qurtubi bring is the statement of a Companion, Ibn Abbas (RA), about what the Prophet ﷺ wanted and what Allah then told him. That is valuable, and it is not a narration from the Prophet ﷺ himself. The honest thing is to say so and leave the slot empty rather than borrow from a neighbouring verse.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে নবী ﷺ-এর কোনো বাণী জুড়ে দেয় না। তাবারী আর কুরতুবী যা আনেন, তা একজন সাহাবী, ইবনে আব্বাস (রাঃ)-এর কথা: নবী ﷺ কী চাইতেন আর আল্লাহ তাঁকে কী জানালেন। কথাটা মূল্যবান, তবু তা নবী ﷺ-এর নিজের মুখের বর্ণনা নয়। সততার দাবি হল এ কথা খোলাখুলি বলে দেওয়া আর জায়গাটা খালি রাখা, পাশের আয়াত থেকে কিছু ধার করে না আনা।"
          },
          {
            "en": "There is a narration in this territory and it belongs elsewhere. Al-Qurtubi's note that the people here was said to mean Abu Talib points to the deathbed account recorded in Sahih al-Bukhari 4772, at the end of which al-Bukhari reports that 28:56 was then revealed about him. That verse has its own entry in this module and the account is told there. Here it is enough that the account exists, sits on another verse, and says the same thing about who guides.",
            "bn": "এ প্রসঙ্গে একটি হাদিস আছে, তবে তার জায়গা অন্য আয়াতে। কুরতুবী যে বলেছেন, এখানে নাস বলতে কেউ কেউ আবূ তালিবকে বুঝিয়েছেন, তা মৃত্যুশয্যার সেই ঘটনার দিকে ইঙ্গিত করে, যা সহীহ বুখারীর ৪৭৭২ নম্বর হাদিসে আছে। সে বর্ণনার শেষে বুখারী জানান, এরপর তাঁর ব্যাপারে ২৮:৫৬ নাজিল হয়। এ মডিউলে সে আয়াতের আলাদা আলোচনা আছে, ঘটনাটিও সেখানেই বলা হয়েছে। এখানে এটুকু জানাই যথেষ্ট যে ঘটনাটি আছে, তার জায়গা অন্য আয়াতে, আর হিদায়াত কে দেন সে প্রশ্নে সেটাও একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Same Point Returns",
          "bn": "একই কথা যেখানে ফেরে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads this verse by gathering its sisters, and his list is the best guide to it. 11:118 says that had your Lord willed He would have made mankind one community, but they will not cease to differ, and 11:119 finishes the thought, except whom your Lord has given mercy, and for that He created them. 13:31 puts the same clause as a question to the believers, asking whether they have not realised that had Allah willed He would have guided the people, all of them.",
            "bn": "ইবনে কাসীর এ আয়াতটি বোঝান এর মতো আরও আয়াত এক জায়গায় জড়ো করে, আর আয়াতটি বোঝার জন্য তাঁর এই তালিকাই সবচেয়ে ভালো সহায়। ১১:১১৮ বলছে, তোমার রব চাইলে মানুষকে একই জাতি করে দিতে পারতেন, কিন্তু তারা মতভেদ করতেই থাকবে। ১১:১১৯ কথাটা শেষ করে: তবে তোমার রব যাদের প্রতি রহম করেছেন তারা ছাড়া, আর এ জন্যই তিনি তাদের সৃষ্টি করেছেন। ১৩:৩১ একই কথা মু'মিনদের সামনে প্রশ্ন করে রাখে: তারা কি বোঝেনি যে আল্লাহ চাইলে সব মানুষকেই হিদায়াত দিতে পারতেন?"
          },
          {
            "en": "16:9 says it from the other side, that upon Allah is the direction of the way and had He willed He could have guided you all. 6:107 joins both halves of our verse in a breath: had Allah willed they would not have associated, and We have not appointed you over them as a guardian. 88:22 states the limit flatly, that you are not over them a controller. A reader will also reach for 2:256, which shares the noun ikrah, though none of the commentaries consulted brings 2:256 in here.",
            "bn": "১৬:৯ কথাটা বলে উল্টো দিক থেকে, সোজা পথ দেখানো আল্লাহরই দায়িত্ব, আর তিনি চাইলে তোমাদের সবাইকেই পথ দেখাতে পারতেন। ৬:১০৭ আমাদের আয়াতের দুই ভাগকেই এক নিঃশ্বাসে জুড়ে দেয়: আল্লাহ চাইলে তারা শিরক করত না, আর আমি তোমাকে তাদের উপর পাহারাদার করে পাঠাইনি। ৮৮:২২ সীমাটা একদম সাফ করে বলে, তুমি তাদের উপর জবরদস্তিকারী নও। পাঠকের মনে ২:২৫৬ আয়াতটিও আসবে, যেখানে ইকরাহ শব্দটিই আছে; যদিও দেখা তাফসীরগুলোর কোনোটিই এখানে ২:২৫৬ টেনে আনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Weight It Will Not Carry",
          "bn": "যে বোঝা আয়াত নেয় না"
        },
        "p": [
          {
            "en": "What the commentaries consulted here draw from the closing question is narrow and consistent. Ibn Kathir glosses tukrihu as to oblige them and force them, then says that this is neither upon you nor for you to do, and that you were not commanded to do it. As-Sa'di says you have no power over that, it is not within your ability, and nobody besides Allah has any power over any part of it. Al-Jalalayn reads the question as, would you compel people to what Allah did not will for them, and answers it flatly.",
            "bn": "শেষের প্রশ্নটি থেকে দেখা তাফসীরগুলো যা বের করে, তার পরিসর ছোট, আর সবাই একই কথা বলে। ইবনে কাসীর তুকরিহু-র অর্থ করেন, তাদের বাধ্য করা ও জোর খাটানো; তারপর বলেন, এ কাজ তোমার উপরও বর্তায় না, তোমার হাতেও নেই, আর তোমাকে এর হুকুমও দেওয়া হয়নি। সা'দী বলেন, এ ক্ষমতা তোমার নেই, তোমার সাধ্যেও নেই, আর আল্লাহ ছাড়া এর কোনো অংশে কারও ক্ষমতা নেই। জালালাইন প্রশ্নটিকে পড়েন এভাবে: আল্লাহ যা চাননি সেদিকে কি তুমি মানুষকে জোর করে নেবে? আর জবাবটা সাফ করেই দেন।"
          },
          {
            "en": "At-Tabari ends by turning the Prophet ﷺ back to his own task, closing with the command to proclaim what he is ordered and turn away from the idolaters. Among the commentaries consulted, a modern voice states the guard directly: Mawdudi writes in Tafhim al-Qur'an that the words are addressed in form to the Prophet ﷺ and in substance to the people, and that the verse does not suggest he ever wished to force anybody. None of them turns the verse into a chapter of law, and this article will not either. 2:256 states a rule; this verse states what even a prophet could not do.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন নবী ﷺ-কে নিজের কাজের দিকে ফিরিয়ে এনে। শেষ কথাটা হল, যার হুকুম দেওয়া হয়েছে তা প্রকাশ্যে বলে যাও আর মুশরিকদের থেকে মুখ ফিরিয়ে নাও। দেখা তাফসীরগুলোর মধ্যে একজন আধুনিক মুফাসসির এই সাবধানতার কথাটা সোজাসুজি বলেছেন। মওদূদী তাফহীমুল কুরআনে লেখেন, কথাগুলো বাহ্যত নবী ﷺ-কে বলা হলেও আসলে তা মানুষের উদ্দেশে; আর আয়াত এমন কিছু বোঝায় না যে তিনি কখনো কাউকে জোর করতে চেয়েছিলেন। তাঁদের কেউই আয়াতটিকে ফিকহের অধ্যায় বানান না, এ লেখাও তা বানাবে না। ২:২৫৬ একটি বিধান জানায়; এ আয়াত জানায়, নবীর পক্ষেও যা করা সম্ভব ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling Without Owning the Outcome",
          "bn": "ডাকা আপনার, ফল আপনার নয়"
        },
        "p": [
          {
            "en": "The first place this lands is the household. A parent who has been pressing a grown child about the prayer, a friend who reopens the same argument every time they meet, a caller whose voice has begun to rise because nothing quieter worked: the verse tells all of them that the tool they are reaching for was withheld from the Prophet ﷺ himself. What is left is not nothing. It is clarity, repetition, patience, du'a, and a life the other person is free to watch.",
            "bn": "এ কথা সবার আগে এসে লাগে ঘরের ভেতর। যে মা-বাবা বড় হয়ে যাওয়া সন্তানকে নামাজ নিয়ে চাপ দিয়ে যাচ্ছেন, যে বন্ধু দেখা হলেই একই তর্ক আবার তোলেন, যে দাঈর গলা চড়ে গেছে কারণ নরম কথায় কাজ হয়নি: আয়াতটি তাঁদের সবাইকে বলছে, যে হাতিয়ারের দিকে তাঁরা হাত বাড়াচ্ছেন, সেটা নবী ﷺ-কেও দেওয়া হয়নি। তবু হাত একেবারে খালি নয়। থাকে স্পষ্ট করে বলা, বারবার বলা, সবর, দু'আ, আর এমন একটা জীবন, যা অন্যজন চাইলেই দেখতে পারে।"
          },
          {
            "en": "The second place is inward. As-Sa'di described the willing as an inspiring of faith and a turning of hearts toward taqwa, and that describes something a person can ask for and cannot manufacture. People do try to force faith in their own chests, gritting through a dry season and treating the dryness as a personal failure. The verse suggests a different move. Ask for what only He gives, keep doing the work that is actually yours, and stop demanding of yourself what was never produced by demand.",
            "bn": "দ্বিতীয় জায়গাটা মনের ভেতরে। সা'দী বলেছেন, আল্লাহ চাইলে অন্তরে ঈমান ঢেলে দিতেন আর হৃদয়কে তাকওয়ার দিকে ফিরিয়ে দিতেন। এ জিনিস চেয়ে নেওয়া যায়, নিজে বানানো যায় না। মানুষ নিজের বুকের ভেতরেও ঈমান জোর করে আনতে চায়: শুকনো মৌসুমটা দাঁতে দাঁত চেপে পার করে, আর শুকিয়ে যাওয়াটাকে নিজের ব্যর্থতা ধরে নেয়। আয়াত অন্য পথ দেখায়। যা কেবল তিনিই দেন তা চেয়ে নিন, যে কাজটা সত্যিই আপনার তা করে যান, আর জোর খাটিয়ে যা কোনোদিন আসে না, তা নিজের কাছে দাবি করা ছেড়ে দিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Instead of Forcing",
          "bn": "জোর নয়, চেয়ে নেওয়া"
        },
        "p": [
          {
            "en": "A supplication can be built out of the verse's own vocabulary, and it is offered here as that rather than as a transmitted du'a: O Allah, had You willed, everyone on earth would have believed; make me one of them. Incline my heart to faith instead of leaving me to force it. Make my calling clear and patient and free of coercion, and let the outcome stay with You, because it was never mine to carry.",
            "bn": "আয়াতের নিজের শব্দ দিয়েই একটি দু'আ গড়ে নেওয়া যায়। এটা সেভাবেই দেওয়া হল, বর্ণিত কোনো দু'আ হিসেবে নয়: হে আল্লাহ, আপনি চাইলে দুনিয়ার সবাই ঈমান আনত; আমাকেও তাদের একজন করে নিন। ঈমানের দিকে আমার অন্তরটা ঝুঁকিয়ে দিন, জোর করে আনার ভার আমার উপর ছেড়ে দেবেন না। আমার দাওয়াতকে স্পষ্ট করুন, সবরে ভরে দিন, জবরদস্তি থেকে মুক্ত রাখুন। আর ফলটা আপনার কাছেই থাক, কারণ সে বোঝা কোনোদিনই আমার ছিল না।"
          },
          {
            "en": "Then the questions to carry. Whose belief have I quietly turned into a task I expect to complete, and what has that done to the way I speak to them? When my advice is refused, is my next move a better argument or a harder push? What am I still saying only because it seems to work, rather than because it is true? If nobody ever changed because of me, would I keep calling? And when my own faith goes quiet, do I ask for it or squeeze it out of myself?",
            "bn": "এবার সঙ্গে নিয়ে যাওয়ার প্রশ্নগুলো। কার ঈমান আনাটাকে আমি মনে মনে নিজের একটা কাজ বানিয়ে ফেলেছি, যা আমাকেই শেষ করতে হবে? আর তাতে তার সঙ্গে আমার কথা বলার ধরন কেমন বদলে গেছে? আমার নসীহত কেউ না নিলে আমি কি আরও ভালো যুক্তি খুঁজি, নাকি আরও জোরে ধাক্কা দিই? কোন কথাটা আমি এখনো বলে যাচ্ছি কেবল কাজে লাগে বলে, সত্য বলে নয়? আমার কারণে কেউ কোনোদিন না বদলালেও কি আমি ডেকে যেতাম? আর নিজের ঈমান যখন চুপ হয়ে যায়, তখন কি তা আল্লাহর কাছে চেয়ে নিই, নাকি নিজের ভেতর থেকে চেপে বের করি?"
          }
        ]
      }
    ]
  },
  "10:102": {
    "sections": [
      {
        "h": {
          "en": "When Signs Avail Nothing",
          "bn": "নিদর্শন যখন কাজে আসে না"
        },
        "p": [
          {
            "en": "The verse comes at the close of a long argument in surah Yunus. 10:101 has just told the Prophet ﷺ to say, look at what is in the heavens and the earth, and added that signs and warners avail nothing for a people who do not believe. 10:102 follows with fa, so: if the signs will not move them, what is left? Fa-hal yantazirun illa mithla ayyami lladhina khalaw min qablihim: so do they wait for anything except the like of the days of those who passed on before them?",
            "bn": "সূরা ইউনুসে দীর্ঘ এক তর্কের শেষ প্রান্তে আয়াতটি এসেছে। ঠিক আগে ১০:১০১ নবী ﷺ-কে বলতে বলেছে, আসমান ও যমীনে কী আছে চেয়ে দেখো। তারপর জানিয়ে দিয়েছে, যারা ঈমান আনে না, নিদর্শন আর সতর্ককারী তাদের কোনো কাজে আসে না। ১০:১০২ শুরু হয় 'ফা' দিয়ে, মানে 'তাহলে'। নিদর্শনেও যদি তারা না নড়ে, বাকি থাকে কী? ফাহাল ইয়ানতাযিরূনা ইল্লা মিসলা আইয়ামিল্লাযীনা খালাও মিন কাবলিহিম: তাহলে কি তারা তাদের আগে যারা গত হয়ে গেছে, তাদের দিনগুলোর মতো কিছু ছাড়া আর কিছুর অপেক্ষা করছে?"
          },
          {
            "en": "The verse runs to 15 Arabic words, and a single pause mark divides it cleanly: a question of nine words, then a reply of six. Who is being asked about? Al-Baghawi names them directly: the polytheists of Makkah. At-Tabari frames the whole verse as Allah speaking to His Prophet ﷺ while warning the polytheists of his people against His vengeance coming down swiftly in their own courtyard. Ibn Kathir calls them these who deny you, O Muhammad. As-Sa'di describes them by what they refused: those who do not believe in Allah's signs after these had become clear.",
            "bn": "আয়াতটিতে আরবি শব্দ ১৫টি। মাঝখানে একটিমাত্র বিরতি-চিহ্ন একে পরিষ্কার দুই ভাগে ভাগ করেছে: ৯ শব্দের একটি প্রশ্ন, তারপর ৬ শব্দের জবাব। প্রশ্নটা কাদের নিয়ে? বাগাভী সরাসরি নাম বলেন: মক্কার মুশরিকরা। তাবারীর ব্যাখ্যায় পুরো আয়াতটি নবী ﷺ-এর প্রতি আল্লাহর সম্বোধন। এর ভেতর দিয়ে আল্লাহ তাঁর কওমের মুশরিকদের সাবধান করছেন, তাঁর শাস্তি দ্রুতই তাদের আঙিনায় এসে নামতে পারে। ইবন কাসীরের ভাষায় তারা হলো, হে মুহাম্মাদ, যারা তোমাকে মিথ্যাবাদী বলে। আর সা'দী তাদের চেনান তারা যা ফিরিয়ে দিয়েছে তা দিয়ে: আল্লাহর আয়াত স্পষ্ট হয়ে যাওয়ার পরও যারা ঈমান আনে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Days That Name Events",
          "bn": "দিন মানে ঘটে যাওয়া ঘটনা"
        },
        "p": [
          {
            "en": "The key word is ayyam, days, and the commentators agree it does not mean dates on a calendar. Al-Qurtubi says that the days here carry the sense of al-waqa'i', momentous events, and he supports it with an idiom: fulan 'alim bi-ayyam al-'Arab, so-and-so knows the days of the Arabs, meaning he knows their battles and great happenings. A people's days, in that usage, are the events that marked them. When the verse speaks of the days of those who passed on, it means what happened to them.",
            "bn": "মূল শব্দটি আইয়াম, অর্থাৎ দিনসমূহ। তাফসীরকারেরা একমত যে এখানে ক্যালেন্ডারের তারিখ বোঝানো হয়নি। কুরতুবী বলেন, এখানে দিন মানে আল-ওয়াকাই', অর্থাৎ বড় বড় ঘটনা। প্রমাণ হিসেবে তিনি একটি আরবি প্রবাদ আনেন: অমুক আরবদের দিনগুলো জানে। এর মানে, সে তাদের যুদ্ধবিগ্রহ আর বড় ঘটনাগুলোর খবর রাখে। এই ব্যবহারে কোনো জাতির 'দিন' হলো সেই ঘটনাগুলো, যা তাদের ইতিহাসে দাগ কেটে গেছে। তাই আয়াত যখন গত হয়ে যাওয়া লোকদের দিনের কথা বলে, তখন বোঝায় তাদের ওপর যা ঘটেছিল।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both add a note that keeps the word from being read too narrowly. The Arabs, they say, call punishment days and call blessings days, and whatever has passed over you of good or of ill is days. Both cite 14:5, where Musa (AS) is told, wa dhakkirhum bi-ayyami llah: remind them of the days of Allah. It is the setting, the refusal described in 10:101 and the threat that follows in this verse, that tells the reader which kind is meant here.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই একটি কথা যোগ করেন, যাতে শব্দটাকে সংকীর্ণ অর্থে পড়া না হয়। তাঁরা বলেন, আরবরা শাস্তিকেও 'দিন' বলে, নিয়ামতকেও 'দিন' বলে। ভালো হোক বা মন্দ, যা কিছু আপনার ওপর দিয়ে বয়ে গেছে, সবই 'দিন'। দুজনেই ১৪:৫ আয়াতের উল্লেখ করেন, যেখানে মূসা (আঃ)-কে বলা হয়েছে: ওয়া যাক্কিরহুম বিআইয়ামিল্লাহ, তাদের আল্লাহর দিনগুলোর কথা স্মরণ করিয়ে দাও। কোনটা বোঝানো হচ্ছে, তা বলে দেয় প্রসঙ্গ: ১০:১০১ আয়াতে বর্ণিত প্রত্যাখ্যান, আর এ আয়াতের পরের অংশের হুমকি।"
          },
          {
            "en": "Here the commentators read the hard side of the word. Ibn Kathir glosses the question as: are these who deny you waiting for anything of vengeance and punishment except the like of the days of Allah among the nations before them who denied their messengers? As-Sa'di names the content in two words, al-halak wa-l-'iqab, destruction and penalty. The Muyassar and at-Tabari both render the question as asking whether they await anything but a day on which they would see Allah's punishment with their own eyes, like the days of their forebears.",
            "bn": "এখানে তাফসীরকারেরা শব্দটার কঠিন দিকটাই পড়েন। ইবন কাসীর প্রশ্নটির ব্যাখ্যা দেন এভাবে: যারা তোমাকে মিথ্যা বলে, তারা কি প্রতিশোধ আর শাস্তির ব্যাপারে আগের সেই জাতিগুলোর ওপর নেমে আসা আল্লাহর দিনগুলোর মতো কিছু ছাড়া অন্য কিছুর অপেক্ষা করছে, যারা নিজেদের রসূলদের মিথ্যা বলেছিল? সা'দী বিষয়টা ২টি শব্দে বলে দেন: আল-হালাক ওয়াল-ইকাব, ধ্বংস আর শাস্তি। মুয়াসসার ও তাবারী দুজনেই প্রশ্নটিকে পড়েন এভাবে: তারা কি এমন এক দিনেরই অপেক্ষা করছে, যেদিন পূর্বপুরুষদের দিনগুলোর মতো আল্লাহর শাস্তি তারা নিজের চোখে দেখবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Passed On",
          "bn": "যারা আগেই গত হয়েছে"
        },
        "p": [
          {
            "en": "Who were those who passed on? The verb khalaw says they went by and are gone. Al-Baghawi glosses it as madaw, they passed, and adds min mukadhdhibi al-umam, from among the denying nations. At-Tabari, with his chain, reports Qatada naming them: the waqa'i' of Allah among those who passed before them, the people of Nuh (AS), 'Ad and Thamud. Al-Baghawi relays the same words from Qatada. Al-Qurtubi relays them as well, but his wording ends with wa ghayrihim, and others, so in his version the list stays open.",
            "bn": "যারা গত হয়ে গেছে, তারা কারা? খালাও ক্রিয়াটি বলে, তারা চলে গেছে, আর নেই। বাগাভী এর অর্থ করেন মাদাও, অর্থাৎ বিদায় নিয়েছে, আর যোগ করেন: মিথ্যা প্রতিপন্নকারী জাতিগুলোর মধ্য থেকে। তাবারী নিজের সনদে কাতাদার বক্তব্য আনেন, যেখানে তিনি নাম ধরে বলেন: আগে যারা গত হয়েছে তাদের মধ্যে আল্লাহর ঘটানো ঘটনাগুলো, নূহ (আঃ)-এর কওম, আদ ও সামূদ। বাগাভীও কাতাদা থেকে একই কথা উদ্ধৃত করেন। কুরতুবীও উদ্ধৃত করেন, তবে তাঁর ভাষ্যের শেষে আছে ওয়া গাইরিহিম, অর্থাৎ 'এবং অন্যরা'। ফলে তাঁর বর্ণনায় তালিকাটা খোলা থেকে যায়।"
          },
          {
            "en": "At-Tabari is careful about where the likeness lies. The earlier nations, he says, were on the like of what these people were on, of shirk and denial, and they had walked the same road of belying Allah's messengers and rejecting the oneness of their Lord. As-Sa'di says it more briefly: fa-innahum sana'u ka-sani'ihim, for they did as those did. The comparison in the verse is therefore a comparison of conduct before it is a comparison of fate. On their reading, the days will be alike because the deeds were alike.",
            "bn": "সাদৃশ্যটা ঠিক কোথায়, তাবারী তা খেয়াল করে বলেন। তাঁর কথায়, আগের জাতিগুলো ছিল এদের মতোই শিরক আর মিথ্যা প্রতিপন্ন করার পথে। আল্লাহর রসূলদের অস্বীকার করা আর নিজেদের রবের তাওহীদ অমান্য করার সেই একই পথ ধরে তারা হেঁটেছিল। সা'দী আরও সংক্ষেপে বলেন: কারণ তারাও তাদের মতোই কাজ করেছে। তাই আয়াতের তুলনাটা পরিণামের তুলনা হওয়ার আগে কাজের তুলনা। তাঁদের ব্যাখ্যায় দিনগুলো একরকম হবে, কারণ কাজগুলো একরকম ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way That Keeps Running",
          "bn": "যে রীতি থামে না"
        },
        "p": [
          {
            "en": "As-Sa'di then adds the principle that keeps the question from being a threat to one generation only: wa sunnatu llahi jariyatun fi l-awwalina wa-l-akhirin, and the way of Allah runs on among the earlier and the later alike. What befell the first deniers is not, on this reading, a closed chapter of history but a pattern that holds. That is why a question first put to Makkah can still be read with care today, provided it is read as a question about conduct and where conduct leads, and not as a key for decoding the news.",
            "bn": "এরপর সা'দী একটি মূলনীতি যোগ করেন, যার ফলে প্রশ্নটা কেবল এক প্রজন্মের প্রতি হুমকি হয়ে থাকে না: আল্লাহর রীতি আগের ও পরের সবার মধ্যে একইভাবে চলে আসছে। এই পাঠে প্রথম যুগের অস্বীকারকারীদের যা ঘটেছিল, তা ইতিহাসের বন্ধ কোনো অধ্যায় নয়। এ এক চলমান নিয়ম। এ কারণেই মক্কাকে প্রথম যে প্রশ্ন করা হয়েছিল, আজও তা যত্ন নিয়ে পড়া যায়। শর্ত একটাই: পড়তে হবে মানুষের আচরণ আর সেই আচরণের পরিণতি নিয়ে প্রশ্ন হিসেবে, খবরের ব্যাখ্যা খোঁজার চাবি হিসেবে নয়।"
          },
          {
            "en": "The Qur'an uses close wording elsewhere, a link this article draws itself rather than one taken from the commentators consulted here. 35:43 asks, fa-hal yanzuruna illa sunnata l-awwalin: so do they await anything but the way of the former peoples? It then adds that no change and no alteration will be found in the way of Allah. 40:85 speaks of sunnata llahi llati qad khalat fi 'ibadihi, the way of Allah that has passed among His servants, using the same verb khalat that 10:102 uses for the peoples who passed on.",
            "bn": "কুরআনের অন্য জায়গাতেও কাছাকাছি ভাষা আছে। এ যোগসূত্র এই লেখার নিজের, এখানে দেখা তাফসীরগুলো থেকে নেওয়া নয়। ৩৫:৪৩ আয়াত প্রশ্ন করে: তাহলে কি তারা পূর্ববর্তীদের ক্ষেত্রে প্রযুক্ত রীতি ছাড়া আর কিছুর অপেক্ষা করছে? তারপর বলে, আল্লাহর রীতিতে কোনো পরিবর্তন বা ব্যতিক্রম পাওয়া যাবে না। ৪০:৮৫ আয়াত বলে আল্লাহর সেই রীতির কথা, যা তাঁর বান্দাদের মধ্যে আগেও চলে গেছে। সেখানে 'খালাত' ক্রিয়াটি এসেছে, আর ১০:১০২ আয়াতেও গত হয়ে যাওয়া জাতিগুলোর জন্য একই ক্রিয়া ব্যবহার হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wait, Spoken as Warning",
          "bn": "অপেক্ষার আদেশে হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "The reply is an imperative, qul fa-ntaziru: say, then wait. Read alone it could sound like permission. The commentators do not read it that way. Al-Qurtubi glosses it as tarabbasu, wait and watch, and then names its force: wa hadha tahdidun wa wa'id, this is a threat and a warning. At-Tabari spells out the condition and the object together: say to them, if that is what they are waiting for, then wait for Allah's punishment of you and the descent of His displeasure upon you. The Muyassar shortens it: wait for Allah's punishment.",
            "bn": "জবাবটা আদেশসূচক: কুল ফানতাযিরূ, বলো, তাহলে অপেক্ষা করো। আলাদা করে পড়লে একে অনুমতি মনে হতে পারে। তাফসীরকারেরা কিন্তু এভাবে পড়েন না। কুরতুবী এর অর্থ করেন তারাব্বাসূ, অর্থাৎ অপেক্ষা করো আর লক্ষ রাখো। তারপর এর আসল সুরটা বলে দেন: এ হলো হুমকি ও শাস্তির সতর্কবাণী। তাবারী শর্ত আর অপেক্ষার বিষয় দুটোই খুলে বলেন: তাদের বলো, যদি এরই অপেক্ষায় থাকো, তাহলে তোমাদের ওপর আল্লাহর শাস্তি আর তাঁর ক্রোধ নেমে আসার অপেক্ষা করো। মুয়াসসার আরও ছোট করে বলে: আল্লাহর শাস্তির অপেক্ষা করো।"
          },
          {
            "en": "The same reply, word for word, appears twice more in the Qur'an. Earlier in this surah, 10:20 answers the demand for a sign with: the unseen belongs only to Allah, so wait; I am with you among those who wait. And in 7:71 Hud (AS) says the identical words to his own people, 'Ad, one of the three nations Qatada names here. That repetition is this article's own observation, not a commentator's. The phrase with you is weighed more fully in the article on 52:31, where the verb is tarabbasu.",
            "bn": "হুবহু এই জবাব কুরআনে আরও দুবার এসেছে। এই সূরাতেই আগে ১০:২০ আয়াতে নিদর্শনের দাবির জবাবে বলা হয়েছে: অদৃশ্যের মালিক কেবল আল্লাহ, কাজেই অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষায় আছি। আর ৭:৭১ আয়াতে হূদ (আঃ) নিজের কওম আদকে ঠিক এই কথাগুলোই বলেছিলেন। কাতাদা এখানে যে তিনটি জাতির নাম বলেছেন, আদ তাদের একটি। এই পুনরাবৃত্তি এ লেখার নিজের পর্যবেক্ষণ, কোনো তাফসীরকারের নয়। 'তোমাদের সঙ্গে' কথাটির গভীর আলোচনা আছে ৫২:৩১ আয়াতের লেখায়, যেখানে ক্রিয়াটি তারাব্বাসূ।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Prophet Awaited",
          "bn": "নবী ﷺ কিসের অপেক্ষায় ছিলেন"
        },
        "p": [
          {
            "en": "On the Prophet's side, inni ma'akum mina l-muntazirin, I am with you among those who wait, the commentators name the object of his waiting in different ways. At-Tabari has him say: I am among those awaiting your destruction and your ruin, halakakum wa-bawarakum, by the punishment that comes down on you from Allah. The Muyassar says: among those awaiting your punishment. Al-Qurtubi points the waiting elsewhere: al-mutarabbisin li-maw'id rabbi, those who wait for the appointment of my Lord. The first two name what will fall on the deniers; al-Qurtubi names the promise the Prophet ﷺ was holding.",
            "bn": "নবী ﷺ-এর দিক থেকে কথাটি হলো: ইন্নী মাআকুম মিনাল মুনতাযিরীন, আমিও তোমাদের সঙ্গে অপেক্ষমাণদের একজন। তিনি কিসের অপেক্ষা করছিলেন, তাফসীরকারেরা তা ভিন্ন ভিন্নভাবে বলেন। তাবারীর ভাষ্যে তিনি বলছেন: আমি তোমাদের ধ্বংস আর বিনাশের অপেক্ষায় আছি, যা আল্লাহর পক্ষ থেকে শাস্তি হয়ে তোমাদের ওপর নামবে। মুয়াসসার বলে: তোমাদের শাস্তির অপেক্ষায় যারা আছে, আমি তাদের একজন। কুরতুবী অপেক্ষাটাকে অন্য দিকে ফেরান: যারা আমার রবের প্রতিশ্রুত সময়ের অপেক্ষায় আছে। প্রথম দুজন বলেন অস্বীকারকারীদের ওপর কী নামবে। কুরতুবী বলেন নবী ﷺ কোন প্রতিশ্রুতি আঁকড়ে ছিলেন।"
          },
          {
            "en": "As-Sa'di turns the waiting toward its outcome. Fa-sata'lamuna, he writes: you will come to know who will have the good end, al-'aqiba al-hasana, and rescue in this world and the next, and that these belong only to the messengers and those who follow them. These readings are not set against each other, and none of them is ranked here. Taken together they show that the Prophet ﷺ was not told to wait in suspense. He waited holding a promise, while those he addressed were waiting, in the verse's own question, for days like the days of the nations before them.",
            "bn": "সা'দী অপেক্ষাটাকে তার পরিণামের দিকে ফেরান। তিনি লেখেন: শিগগিরই তোমরা জানবে, উত্তম পরিণাম কার, আর দুনিয়া ও আখিরাতে মুক্তি কার ভাগে। আর তা কেবল রসূলদের ও তাঁদের অনুসারীদেরই প্রাপ্য। এ ব্যাখ্যাগুলো পরস্পরের বিরোধী নয়, আর এখানে কোনোটিকে অন্যটির ওপর প্রাধান্যও দেওয়া হচ্ছে না। সব মিলিয়ে বোঝা যায়, নবী ﷺ-কে অনিশ্চয়তার মধ্যে অপেক্ষা করতে বলা হয়নি। তিনি অপেক্ষা করেছেন হাতে একটি প্রতিশ্রুতি নিয়ে। আর যাদের তিনি সম্বোধন করছিলেন, আয়াতের প্রশ্ন অনুযায়ী তারা অপেক্ষা করছিল আগের জাতিগুলোর দিনের মতো দিনের।"
          }
        ]
      },
      {
        "h": {
          "en": "Rescue in the Next Verse",
          "bn": "পরের আয়াতে উদ্ধারের কথা"
        },
        "p": [
          {
            "en": "At-Tabari closes his comment with a report from ar-Rabi' ibn Anas that ties this verse to the one after it. Allah, he said, made them fear His punishment, His vengeance and His penalty, then told them that when any of that befalls, Allah rescues His messengers and those who believed with them; and he recited 10:103: then We save Our messengers and those who believe; thus it is binding on Us to save the believers. The abridged English Ibn Kathir also takes 10:101 to 10:103 together, and calls the rescue as a right Allah has obligated upon Himself.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন রবী' ইবন আনাসের একটি বক্তব্য দিয়ে, যা এ আয়াতকে পরের আয়াতের সঙ্গে জুড়ে দেয়। তিনি বলেন, আল্লাহ তাদের নিজের শাস্তি, প্রতিশোধ আর সাজার ভয় দেখালেন। তারপর জানালেন, এর কিছু যখন ঘটে, আল্লাহ তাঁর রসূলদের আর তাঁদের সঙ্গে যারা ঈমান এনেছে তাদের রক্ষা করেন। এরপর তিনি ১০:১০৩ আয়াত পাঠ করেন: তারপর আমি আমার রসূলদের আর মুমিনদের রক্ষা করি, এভাবে মুমিনদের রক্ষা করা আমার দায়িত্ব। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও ১০:১০১ থেকে ১০:১০৩ পর্যন্ত আয়াতগুলো একসঙ্গে পড়ে। সেখানে এই উদ্ধারকে বলা হয়েছে এমন এক হক, যা আল্লাহ নিজের ওপর অবধারিত করে নিয়েছেন।"
          },
          {
            "en": "No commentary consulted for this verse attaches a hadith of the Prophet ﷺ to it. What at-Tabari brings are the words of Qatada and of ar-Rabi' ibn Anas explaining the verse; they are interpretation, valuable as such, and they are not prophetic narration. Ma'arif al-Qur'an, whose grouped comment is filed for 10:98 to 10:107, spends it on the people of Yunus (AS) in 10:98 and does not take up this verse, so it is not cited here for it.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। তাবারী যা আনেন, তা কাতাদা ও রবী' ইবন আনাসের নিজেদের কথা, আয়াতের ব্যাখ্যা হিসেবে। ব্যাখ্যা হিসেবে এর মূল্য আছে, কিন্তু এগুলো নবীর বাণী নয়। মাআরিফুল কুরআনের সম্মিলিত আলোচনা ১০:৯৮ থেকে ১০:১০৭ আয়াতের জন্য রাখা। কিন্তু সেটি ১০:৯৮ আয়াতে ইউনুস (আঃ)-এর কওমের কাহিনিতেই ব্যয় হয়েছে, এ আয়াত নিয়ে কিছু বলেনি। তাই এখানে এ আয়াতের জন্য সেটির উদ্ধৃতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on the News",
          "bn": "খবর দেখে রায় নয়"
        },
        "p": [
          {
            "en": "One limit needs saying plainly. The verse speaks of what its text describes: Makkan deniers who had turned away from clear signs, and earlier nations whose end the Qur'an itself reports. It reads no present-day flood, earthquake, epidemic or war as the punishment of any people, and it licenses nothing against any living person or community. To name a stricken town or nation as one of the condemned is to claim a knowledge that this verse does not give. The question it asks points the reader toward his own conduct, not toward a verdict on his neighbours.",
            "bn": "একটি সীমা সোজাসুজি বলে রাখা দরকার। আয়াতটি কেবল সেটুকুই বলে, যা এর ভাষায় আছে: মক্কার সেই অস্বীকারকারীরা, যারা স্পষ্ট নিদর্শন থেকে মুখ ফিরিয়ে নিয়েছিল, আর আগের সেই জাতিগুলো, যাদের পরিণতির খবর কুরআন নিজেই দিয়েছে। আজকের কোনো বন্যা, ভূমিকম্প, মহামারি বা যুদ্ধকে এ আয়াত কোনো জাতির শাস্তি বলে না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও দেয় না। বিপদে পড়া কোনো শহর বা জাতিকে অভিশপ্তদের একজন বলে ঘোষণা করা মানে এমন জ্ঞানের দাবি করা, যা এ আয়াত দেয়নি। এর প্রশ্নটা পাঠককে নিজের আমলের দিকে তাকাতে বলে, প্রতিবেশীর ওপর রায় দিতে নয়।"
          },
          {
            "en": "The note from al-Qurtubi and al-Baghawi that the Arabs call blessings days as well as punishments points the same way. The word alone settles nothing about any event. The Qur'an itself named which past days were punishment, for Nuh's people, for 'Ad and for Thamud; where it has not named them, no reader can do it in its place. A hard day in someone else's life may be a trial, or something else that no onlooker can see, and the verse does not ask anyone to decide which. It asks what the listener is waiting for.",
            "bn": "কুরতুবী ও বাগাভীর সেই কথাও একই দিকে ইঙ্গিত করে যে আরবরা শাস্তির মতো নিয়ামতকেও 'দিন' বলে। শুধু শব্দটা দেখে কোনো ঘটনার ব্যাপারে কিছুই স্থির হয় না। অতীতের কোন দিনগুলো শাস্তি ছিল, কুরআন নিজেই তা বলে দিয়েছে: নূহ (আঃ)-এর কওম, আদ আর সামূদের বেলায়। যেখানে কুরআন নাম বলেনি, সেখানে কোনো পাঠক তার জায়গা নিতে পারে না। অন্যের জীবনের কঠিন দিনটা হতে পারে পরীক্ষা, কিংবা এমন কিছু যা বাইরে থেকে কেউ দেখতে পায় না। কোনটা, সে সিদ্ধান্ত দিতে আয়াত কাউকে বলে না। আয়াত জানতে চায়, শ্রোতা নিজে কিসের অপেক্ষায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking It of Oneself",
          "bn": "প্রশ্নটা নিজেকেই করা"
        },
        "p": [
          {
            "en": "What the verse does give is a way of reading history. As-Sa'di's line, that the way of Allah runs among the earlier and the later, places the reader inside the pattern rather than above it. The question fa-hal yantazirun can be put to oneself: what am I waiting for before I answer what I already know? A prayer postponed until some crisis, a wrong left standing until it is exposed, a return to Allah planned for a later that keeps moving: each is a kind of waiting, and the verse asks what such waiting expects to find at its end.",
            "bn": "আয়াতটি যা দেয়, তা হলো ইতিহাস পড়ার একটি ধরন। সা'দীর কথা, আল্লাহর রীতি আগের ও পরের সবার মধ্যে চলে, পাঠককে এই নিয়মের বাইরে নয়, ভেতরে দাঁড় করায়। ফাহাল ইয়ানতাযিরূন প্রশ্নটা নিজেকেও করা যায়: যা আমি আগেই জানি, তাতে সাড়া দেওয়ার আগে আমি কিসের অপেক্ষা করছি? কোনো বিপদ আসা পর্যন্ত ফেলে রাখা নামাজ, ধরা না পড়া পর্যন্ত চালিয়ে যাওয়া কোনো অন্যায়, 'পরে' করব বলে রেখে দেওয়া তওবা, অথচ সেই 'পরে' কেবল পিছিয়েই যায়। এর প্রতিটিই একরকম অপেক্ষা। আয়াত জানতে চায়, এই অপেক্ষার শেষে আসলে কী পাওয়ার আশা।"
          },
          {
            "en": "The verse also shows how a believer can answer mockery: a reply of six words, without insult, with the end left to Allah. Words built from its vocabulary can serve as a supplication, offered as that and not as a transmitted du'a: O Allah, let me take the lesson of the days of those who passed on before me, and do not make me one of those who wait until the warning arrives. Count me among those You rescue, and let my waiting be for Your promise, held with trust in You.",
            "bn": "ঠাট্টার জবাব কীভাবে দিতে হয়, আয়াতটি তাও দেখায়: ৬ শব্দের একটি জবাব, কোনো গালমন্দ নেই, পরিণাম আল্লাহর হাতে ছেড়ে দেওয়া। আয়াতের শব্দ দিয়ে একটি দোয়া গড়ে নেওয়া যায়। এটি বর্ণিত কোনো দোয়া নয়, কেবল দোয়া হিসেবেই পেশ করা হলো: হে আল্লাহ, আমার আগে যারা গত হয়ে গেছে, তাদের দিনগুলো থেকে আমাকে শিক্ষা নিতে দিন। সতর্কবাণী এসে পড়া পর্যন্ত যারা অপেক্ষা করে, আমাকে তাদের একজন বানাবেন না। যাদের আপনি রক্ষা করেন, আমাকে তাদের মধ্যে গণ্য করুন। আমার অপেক্ষা যেন হয় আপনার প্রতিশ্রুতির জন্য, আপনার ওপর ভরসা রেখে।"
          }
        ]
      }
    ]
  },
  "10:104": {
    "sections": [
      {
        "h": {
          "en": "From Waiting to Declaring",
          "bn": "অপেক্ষা থেকে ঘোষণায়"
        },
        "p": [
          {
            "en": "Two verses earlier the Prophet ﷺ was told to say: then wait, I am waiting with you. 10:103 followed with a promise, that Allah saves His messengers and those who believe. Here the surah turns from waiting to declaring. Qul ya ayyuha an-nas: say, O people. The verse runs to 26 Arabic words and names no tribe and no town. Al-Qurtubi supplies the address in three words, yurid kuffar Makkah: He means the disbelievers of Makkah.",
            "bn": "দুই আয়াত আগে নবী ﷺ-কে বলতে বলা হয়েছিল: তাহলে অপেক্ষা করো, আমিও তোমাদের সঙ্গে অপেক্ষায় আছি। এরপর ১০:১০৩ এক প্রতিশ্রুতি দিল: আল্লাহ তাঁর রাসূলদের আর মুমিনদের রক্ষা করেন। এবার সূরা অপেক্ষা থেকে ঘোষণার দিকে মোড় নেয়। কুল ইয়া আইয়ুহান নাস: বলো, হে মানুষ। আয়াতটিতে আরবি শব্দ ২৬টি, কোনো গোত্র বা জনপদের নাম এতে নেই। কাদের ডাকা হচ্ছে, কুরতুবী তা তিনটি শব্দে বলে দেন: ইউরীদু কুফফারা মাক্কাহ, অর্থাৎ মক্কার কাফিরদের বোঝানো হয়েছে।"
          },
          {
            "en": "At-Tabari fills in who they were. Say, O Muhammad, he paraphrases, to these idolaters of your people who were amazed that revelation came to you. His gloss recalls the surah's own opening, where 10:2 asks whether it was a wonder to people that revelation came to a man from among them. Yunus opens on that astonishment, and by his gloss the same people are being addressed near its close. What they hear this time is not a further argument but a plain statement of where the Messenger stands.",
            "bn": "তারা কারা ছিল, তাবারী তা আরও খুলে বলেন। তাঁর ভাষ্যে কথাটা এমন: হে মুহাম্মাদ, তোমার কওমের এই মুশরিকদের বলো, তোমার কাছে ওহি আসায় যারা অবাক হয়েছিল। তাঁর এ ব্যাখ্যা সূরার শুরুর কথা মনে করিয়ে দেয়। ১০:২ আয়াতে প্রশ্ন ছিল, তাদেরই একজন মানুষের কাছে ওহি এসেছে, এতে কি লোকেরা অবাক হলো? ইউনুস শুরু হয় সেই বিস্ময় দিয়ে, আর তাবারীর ব্যাখ্যা মানলে সূরার শেষ দিকে সেই লোকদেরই ডাকা হচ্ছে। এবার তারা নতুন কোনো যুক্তি শুনছে না। শুনছে রাসূল কোথায় দাঁড়িয়ে আছেন, তার সোজা ঘোষণা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Condition, Three Answers",
          "bn": "এক শর্ত, তিন জবাব"
        },
        "p": [
          {
            "en": "The verse is built on a single condition. In kuntum fi shakkin min dini: if you are in doubt about my religion. What answers it comes in three parts. A refusal: fa-la a'budu alladhina ta'buduna min dunillah, then I do not worship those you worship besides Allah. An affirmation: wa lakin a'budu Allaha alladhi yatawaffakum, but I worship Allah, who takes your souls. And a statement of obedience: wa umirtu an akuna min al-mu'minin, and I have been commanded to be of the believers.",
            "bn": "পুরো আয়াত দাঁড়িয়ে আছে একটিমাত্র শর্তের ওপর। ইন কুনতুম ফী শাক্কিম মিন দীনী: আমার দ্বীন নিয়ে তোমাদের যদি সন্দেহ থাকে। এর জবাব আসে তিনটি ভাগে। প্রথমে অস্বীকার: ফালা আ'বুদুল্লাযীনা তা'বুদূনা মিন দূনিল্লাহ, আল্লাহকে ছেড়ে তোমরা যাদের ইবাদত করো, আমি তাদের ইবাদত করি না। তারপর ঘোষণা: ওয়া লাকিন আ'বুদুল্লাহাল্লাযী ইয়াতাওয়াফফাকুম, বরং আমি ইবাদত করি আল্লাহর, যিনি তোমাদের প্রাণ কবজ করেন। শেষে আনুগত্যের কথা: ওয়া উমিরতু আন আকূনা মিনাল মু'মিনীন, আর আমাকে মুমিনদের একজন হতে আদেশ করা হয়েছে।"
          },
          {
            "en": "Al-Baghawi raises the obvious objection himself. How can it say if you are in doubt, when they believed that what he brought was false? He gives two answers and does not choose between them. There were doubters among them, and they are the ones the verse means. Or, when they saw the signs, they were shaken and fell into doubt about their own affair and the affair of the Prophet ﷺ. Either way, the condition describes something real in the listeners, not a hypothetical.",
            "bn": "সবচেয়ে স্বাভাবিক আপত্তিটা বাগাভী নিজেই তোলেন। যারা বিশ্বাস করত যে তিনি যা এনেছেন তা বাতিল, তাদের বেলায় 'যদি সন্দেহ থাকে' কথাটা কীভাবে খাটে? তিনি দুটি জবাব দেন, কোনোটিকে অন্যটির ওপর প্রাধান্য দেন না। এক, তাদের মধ্যে সন্দেহে থাকা লোকও ছিল, আয়াত তাদেরই উদ্দেশ করছে। দুই, নিদর্শনগুলো দেখার পর তারা টলে গিয়েছিল, নিজেদের ব্যাপারে আর নবী ﷺ-এর ব্যাপারে সন্দেহে পড়ে গিয়েছিল। যেভাবেই ধরা হোক, শর্তটা শ্রোতাদের ভেতরের বাস্তব এক অবস্থার কথা বলছে, নিছক কল্পনার নয়।"
          },
          {
            "en": "Two commentators widen what the doubt covered. The Muyassar makes it doubt about the soundness of his religion, which is Islam, and also about his own firmness and steadiness upon it, and adds that they hoped to turn him away from it. As-Sa'di glosses shakk as uncertainty and confusion, then has the Prophet ﷺ answer for himself: I am in no doubt about it; I have certain knowledge that it is the truth and that what you call on besides Allah is false, and clear proofs for it.",
            "bn": "দুজন তাফসীরকার সন্দেহের পরিধি আরও বড় করে দেখান। মুয়াসসারের ভাষ্যে সন্দেহটা ছিল তাঁর দ্বীন, অর্থাৎ ইসলাম ঠিক কি না তা নিয়ে। আবার সেই দ্বীনে তিনি কতটা অটল ও অবিচল থাকবেন, তা নিয়েও। মুয়াসসার যোগ করে, তারা আশা করত তাঁকে এ পথ থেকে সরিয়ে আনা যাবে। সা'দী শাক্কের অর্থ করেন দ্বিধা আর ধোঁয়াশা। তারপর নবী ﷺ-এর মুখে জবাব বসান: এ নিয়ে আমার কোনো সন্দেহ নেই। আমার নিশ্চিত জ্ঞান আছে যে এটাই সত্য, আর আল্লাহকে ছেড়ে তোমরা যাদের ডাকো তারা বাতিল। এর পক্ষে আমার কাছে স্পষ্ট দলিলও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Doubt Handed Back",
          "bn": "সন্দেহ ফেরত গেল যার কাছে"
        },
        "p": [
          {
            "en": "At-Tabari hears more in the sentence than its surface. He calls it ta'rid and lahn, an indirect and subtle turn of speech. The meaning of the words, he says, is this: if you are in doubt about my religion, you have no business doubting it. What you ought to doubt is the thing you are on, the worship of idols that understand nothing and neither harm nor benefit. As for my religion, there is no room to doubt it, because I worship Allah.",
            "bn": "তাবারী বাক্যটির ওপরের অর্থের চেয়ে বেশি কিছু শোনেন। তিনি একে বলেন তা'রীদ ও লাহন, অর্থাৎ ঘুরিয়ে বলা কথা, আর তা খুব সূক্ষ্ম। তাঁর মতে কথার আসল মানে এই: আমার দ্বীন নিয়ে তোমাদের যদি সন্দেহ থাকে, তবে এতে সন্দেহ করার কিছু নেই। সন্দেহ যদি করতেই হয়, করো নিজেদের অবস্থান নিয়ে। তোমরা যে মূর্তিগুলোর পূজা করো, সেগুলো কিছুই বোঝে না, কোনো ক্ষতিও করতে পারে না, উপকারও না। আর আমার দ্বীনে সন্দেহের অবকাশ নেই, কারণ আমি ইবাদত করি আল্লাহর।"
          },
          {
            "en": "The editor's note in at-Tabari's text defines lahn as allusion and hinting instead of saying a thing outright: you turn the speech away from its direct line, and that makes it finer and more apt to rouse the listener's own understanding. Read this way, the verse does not open by telling the Makkans that they are wrong. It sets two objects of worship side by side and lets the comparison do the work. The doubt has not been answered for them. It has been handed back to them.",
            "bn": "তাবারীর গ্রন্থের সম্পাদকীয় টীকায় লাহনের সংজ্ঞা দেওয়া আছে: সরাসরি না বলে ইঙ্গিতে, আভাসে বলা। কথাকে তার সোজা পথ থেকে একটু ঘুরিয়ে দেওয়া হয়, তাতে কথা হয় আরও সুন্দর, আর শ্রোতার নিজের বোধকে তা আরও বেশি নাড়া দেয়। এভাবে পড়লে আয়াতটি শুরুতেই মক্কাবাসীদের মুখের ওপর বলে না যে তোমরা ভুল। দুই মাবুদকে পাশাপাশি রেখে দেয়, তুলনাটাই বাকি কাজ করে। তাদের সন্দেহের জবাব তাদের হয়ে কেউ দিয়ে দেয়নি। সন্দেহটা ফিরিয়ে দেওয়া হয়েছে তাদেরই হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Takes Your Souls",
          "bn": "যিনি তোমাদের প্রাণ কবজ করেন"
        },
        "p": [
          {
            "en": "Of everything that could have been said about Allah here, the verse chooses one attribute: alladhi yatawaffakum. Al-Qurtubi, al-Baghawi and the Muyassar all gloss it in nearly the same words, He causes you to die and seizes your souls. At-Tabari adds when: He seizes your souls and causes you to die at your appointed terms. Notice also whose death is named. The clause does not say the One who will take my soul. It says yours, and every listener in the gathering is included.",
            "bn": "আল্লাহ সম্পর্কে এখানে অনেক কিছুই বলা যেত। আয়াতটি বেছে নিয়েছে একটিমাত্র গুণ: আল্লাযী ইয়াতাওয়াফফাকুম। কুরতুবী, বাগাভী আর মুয়াসসার প্রায় একই ভাষায় এর ব্যাখ্যা দেন: তিনি তোমাদের মৃত্যু দেন, তোমাদের প্রাণ কবজ করেন। তাবারী সময়টাও জুড়ে দেন: তিনি তোমাদের প্রাণ কবজ করেন, নির্ধারিত মেয়াদ এলে তোমাদের মৃত্যু ঘটান। আরেকটা জিনিস খেয়াল করার মতো: কার মৃত্যুর কথা বলা হচ্ছে। বাক্যটি বলছে না, যিনি আমার প্রাণ নেবেন। বলছে তোমাদের প্রাণ, আর মজলিসের প্রত্যেক শ্রোতা এর ভেতরে পড়ে যায়।"
          },
          {
            "en": "Why this attribute? The commentators give their reasons in different keys. At-Tabari makes it a matter of the sound natural disposition: I worship Allah who seizes creation and causes them to die if He wills, and benefits and harms them if He wills, and the worship of one like that is something no one of sound fitra objects to, while every person of sound mind rejects the worship of idols. Ibn Kathir sets the death inside a sequence: He takes you as He gave you life, and then to Him is your return.",
            "bn": "এই গুণটিই কেন? তাফসীরকারেরা কারণ দেখান ভিন্ন ভিন্ন সুরে। তাবারী বিষয়টাকে সুস্থ ফিতরাতের প্রশ্ন বানান। তাঁর ভাষ্যে: আমি সেই আল্লাহর ইবাদত করি, যিনি চাইলে সৃষ্টিকে কবজ করে মৃত্যু দেন, চাইলে তাদের উপকার করেন, চাইলে ক্ষতি। এমন সত্তার ইবাদতে সুস্থ ফিতরাতের কোনো মানুষ আপত্তি তোলে না। অথচ মূর্তিপূজাকে সুস্থ বুদ্ধির প্রত্যেক মানুষ অস্বীকার করে। ইবন কাসীর মৃত্যুকে একটা ধারাবাহিকতার মধ্যে রাখেন: তিনি যেমন তোমাদের জীবন দিয়েছেন, তেমনি তোমাদের মৃত্যু দেন, তারপর তাঁর কাছেই তোমাদের ফিরে যাওয়া।"
          },
          {
            "en": "As-Sa'di carries the sequence to its end. He is Allah who created you, who causes you to die, then raises you, to repay you for your deeds, so He alone deserves to be worshipped, prayed to, submitted to and bowed down to. The idols, he says, create nothing, provide nothing and govern nothing; they are themselves created and made to serve. None of the commentaries fetched for this verse calls the phrase a threat in so many words. The furthest they go is as-Sa'di's mention of repayment for deeds.",
            "bn": "সা'দী এই ধারাকে শেষ পর্যন্ত নিয়ে যান। তিনি সেই আল্লাহ, যিনি তোমাদের সৃষ্টি করেছেন, তোমাদের মৃত্যু দেন, তারপর আবার জীবিত করে ওঠাবেন, তোমাদের আমলের প্রতিদান দিতে। তাই ইবাদত, নামায, বিনয় আর সিজদা কেবল তাঁরই প্রাপ্য। আর মূর্তিগুলো, তাঁর ভাষায়, কিছু সৃষ্টি করে না, রিজিক দেয় না, কোনো কিছু পরিচালনাও করে না। তারা নিজেরাই সৃষ্ট, অন্যের অধীনে খাটানো। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই কথাকে সরাসরি হুমকি বলে না। সবচেয়ে দূর পর্যন্ত যান সা'দী, আমলের প্রতিদানের কথা তুলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Call Them, Let Them Harm",
          "bn": "ডাকো তাদের, ক্ষতি করুক"
        },
        "p": [
          {
            "en": "Ibn Kathir turns the refusal into a challenge. If these gods you call on besides Allah are real, he has the Prophet ﷺ say, I still do not worship them; so call on them and let them harm me. They neither harm nor benefit. Harm and benefit lie in the hand of Allah alone, with no partner. The challenge draws on the surah's own vocabulary, since harm and benefit are the words it has used for the idols from 10:18 onward.",
            "bn": "ইবন কাসীর অস্বীকারটাকে চ্যালেঞ্জে রূপ দেন। তাঁর ভাষ্যে নবী ﷺ বলছেন: আল্লাহকে ছেড়ে তোমরা যে উপাস্যদের ডাকো, তারা যদি সত্যিই কিছু হয়ে থাকে, তবু আমি তাদের ইবাদত করি না। কাজেই ডাকো তাদের, তারা আমার ক্ষতি করে দেখাক। তারা ক্ষতিও করতে পারে না, উপকারও না। ক্ষতি আর উপকার যাঁর হাতে, তিনি কেবল আল্লাহ, তাঁর কোনো শরীক নেই। চ্যালেঞ্জটা সূরার নিজের ভাষা থেকেই নেওয়া। মূর্তিদের কথা বলতে গিয়ে ১০:১৮ থেকেই সূরাটি ক্ষতি আর উপকারের এই জোড়া শব্দ ব্যবহার করে আসছে।"
          },
          {
            "en": "10:18 describes people who worship besides Allah what neither harms them nor benefits them, and who say these are our intercessors with Allah. The surah also gives the challenge an earlier voice. In 10:71, Nuh (AS) tells his people to gather their plan and their partners, and then carry it out against him and give him no respite. The order that follows this verse returns to the same pair of words: 10:106 forbids calling, besides Allah, on what neither benefits nor harms.",
            "bn": "১০:১৮ আয়াতে এমন লোকদের কথা আছে, যারা আল্লাহকে ছেড়ে এমন কিছুর ইবাদত করে যা তাদের ক্ষতিও করে না, উপকারও না, আর বলে, এরা আল্লাহর কাছে আমাদের সুপারিশকারী। এ চ্যালেঞ্জের আগের একটা কণ্ঠও সূরায় আছে। ১০:৭১ আয়াতে নূহ (আঃ) তাঁর কওমকে বলেন, তোমরা তোমাদের পরিকল্পনা আর শরীকদের এক জায়গায় জড়ো করো, তারপর আমার ওপর তা কার্যকর করো, আমাকে একটুও সময় দিয়ো না। এ আয়াতের পরের হুকুমও সেই দুই শব্দে ফিরে আসে। ১০:১০৬ নিষেধ করে, আল্লাহকে ছেড়ে এমন কিছুকে ডেকো না যা উপকারও করে না, ক্ষতিও না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Messenger Who Was Commanded",
          "bn": "আদেশপ্রাপ্ত এক রাসূল"
        },
        "p": [
          {
            "en": "The last clause moves from what he does to why. Wa umirtu: and I have been commanded. At-Tabari glosses it as, He is the One who commanded me to be of those who affirm as true what came to me from Him. Al-Qurtubi has the believers as those who affirm the signs of their Lord, and the Muyassar as those who affirm Him and act by His law. The Messenger ﷺ does not present his worship as a preference. He presents it as an order he received.",
            "bn": "শেষ বাক্যে কথা সরে যায় তিনি কী করেন থেকে কেন করেন সেদিকে। ওয়া উমিরতু: আর আমাকে আদেশ করা হয়েছে। তাবারী এর ব্যাখ্যা দেন এভাবে: তিনিই আমাকে আদেশ করেছেন, যেন তাঁর কাছ থেকে আমার কাছে যা এসেছে তা সত্য বলে মেনে নেওয়া লোকদের একজন হই। কুরতুবীর ভাষ্যে মুমিন তারা, যারা তাদের রবের আয়াতগুলোকে সত্য বলে মানে। মুয়াসসারের ভাষ্যে, যারা তাঁকে সত্য বলে মানে আর তাঁর শরীয়ত অনুযায়ী আমল করে। রাসূল ﷺ নিজের ইবাদতকে পছন্দের ব্যাপার হিসেবে পেশ করছেন না। পেশ করছেন পাওয়া এক হুকুম হিসেবে।"
          },
          {
            "en": "The same surah has already put these words in another prophet's mouth. In 10:72, after telling his people that he asked them for no payment and that his reward is only from Allah, Nuh (AS) says wa umirtu an akuna min al-muslimin: and I have been commanded to be of those who submit. 6:162 and 6:163 frame it the same way: my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds, no partner has He, and this I have been commanded.",
            "bn": "এই সূরাতেই আরেক নবীর মুখে প্রায় একই কথা আগে এসেছে। ১০:৭২ আয়াতে নূহ (আঃ) কওমকে বলেন, আমি তোমাদের কাছে কোনো পারিশ্রমিক চাইনি, আমার প্রতিদান কেবল আল্লাহর কাছে। তারপর বলেন: ওয়া উমিরতু আন আকূনা মিনাল মুসলিমীন, আর আমাকে আত্মসমর্পণকারীদের একজন হতে আদেশ করা হয়েছে। ৬:১৬২ ও ৬:১৬৩ আয়াতেও কথাটা একই ছাঁচে বলা: আমার নামায, আমার কুরবানি, আমার জীবন, আমার মরণ বিশ্বজগতের রব আল্লাহর জন্য। তাঁর কোনো শরীক নেই, আর আমাকে এরই আদেশ দেওয়া হয়েছে।"
          },
          {
            "en": "What the command contains is spelled out in the next verse, and two commentators read the verses as one. Ibn Kathir, in the abridged English edition, says that 10:105, set your face to the religion, hanif, is directly connected to and I have been commanded to be of the believers, and explains hanif as one who turns away from associating partners with Allah. As-Sa'di, writing on this verse, runs straight into the next: make your deeds, outward and inward, sincerely for Allah, turning to Him and away from everything else.",
            "bn": "আদেশের ভেতরে কী আছে, তা খুলে বলা হয়েছে পরের আয়াতে। দুজন তাফসীরকার আয়াত দুটিকে একসঙ্গে পড়েন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে আছে, ১০:১০৫ আয়াতের কথা, দ্বীনের দিকে নিজের মুখ স্থির করো হানীফ হয়ে, সরাসরি যুক্ত 'আমাকে মুমিনদের একজন হতে আদেশ করা হয়েছে' কথাটির সঙ্গে। হানীফের ব্যাখ্যা দেন এভাবে: যে আল্লাহর সঙ্গে শরীক করা থেকে মুখ ফিরিয়ে নেয়। সা'দী এ আয়াতের ব্যাখ্যা করতে গিয়ে সরাসরি পরের আয়াতে চলে যান। তাঁর ভাষ্যে: প্রকাশ্য আর গোপন সব আমল খাঁটিভাবে আল্লাহর জন্য করো, তাঁর দিকে মুখ ফেরাও, আর সবকিছু থেকে মুখ ঘুরিয়ে নাও।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Al-Kafirun Says It Again",
          "bn": "সূরা কাফিরূনে একই কথা"
        },
        "p": [
          {
            "en": "Readers who know the Qur'an will hear Surat al-Kafirun in this verse. 109:1 and 109:2: say, O disbelievers, I do not worship what you worship. The verb and the refusal are the same, and the word din closes both: here min dini, about my religion, and in 109:6, for you is your religion and for me is mine. The differences are small and visible. This verse calls out O people where al-Kafirun says O disbelievers, and it says alladhina, those whom, where 109:2 says ma, what.",
            "bn": "কুরআন যাঁরা চেনেন, তাঁরা এ আয়াতে সূরা কাফিরূনের সুর শুনতে পাবেন। ১০৯:১ ও ১০৯:২: বলো, হে কাফিররা, তোমরা যার ইবাদত করো, আমি তার ইবাদত করি না। ক্রিয়া একই, অস্বীকারও একই। দুই জায়গাতেই দ্বীন শব্দটা আছে: এখানে মিন দীনী, আমার দ্বীন সম্পর্কে। আর ১০৯:৬ আয়াতে, তোমাদের জন্য তোমাদের দ্বীন, আমার জন্য আমার দ্বীন। পার্থক্যও আছে, ছোট কিন্তু চোখে পড়ার মতো। এ আয়াত ডাকছে হে মানুষ বলে, কাফিরূনে আছে হে কাফিররা। এখানে আল্লাযীনা, অর্থাৎ যাদের, আর ১০৯:২ আয়াতে মা, অর্থাৎ যা।"
          },
          {
            "en": "None of the commentaries fetched for this verse stops on those differences, so they are left here as observations and not explained. Inside Yunus itself the closer echo is 10:41: if they deny you, say, for me are my deeds and for you are your deeds; you are free of what I do and I am free of what you do. And four verses on, 10:108 opens with the same call, O people, and ends with the Messenger's words that he is not set over them as a guardian.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এই পার্থক্যগুলো নিয়ে কথা বলে না। তাই এখানে সেগুলো শুধু চোখে পড়ার বিষয় হিসেবে রাখা হলো, ব্যাখ্যা ছাড়া। ইউনুসের ভেতরে এর কাছাকাছি প্রতিধ্বনি ১০:৪১ আয়াতে: তারা যদি তোমাকে মিথ্যাবাদী বলে, তবে বলো, আমার আমল আমার, তোমাদের আমল তোমাদের। আমি যা করি তার দায় থেকে তোমরা মুক্ত, তোমরা যা করো তার দায় থেকে আমি মুক্ত। আর আরও চারটি আয়াত পরে ১০:১০৮ শুরু হয় সেই একই ডাকে, হে মানুষ। শেষ হয় রাসূলের এই কথায় যে তিনি তাদের ওপর দায়িত্বপ্রাপ্ত তত্ত্বাবধায়ক নন।"
          },
          {
            "en": "Some things are absent from the sources, and their absence is part of the record. None of the commentaries fetched for this verse speaks of abrogation in connection with it, so none is claimed here. None attaches a saying of the Prophet ﷺ to it, and none gives an occasion of revelation beyond al-Qurtubi's naming of the Makkan disbelievers as those addressed. The grouped section of Ma'arif al-Qur'an that covers this verse spends its pages on the people of Yunus (AS) and does not take this verse up.",
            "bn": "সূত্রে কী নেই, সেটাও হিসাবের অংশ। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াত প্রসঙ্গে নাসখ বা রহিত হওয়ার কথা বলে না। তাই এখানেও তেমন কোনো দাবি করা হচ্ছে না। কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করে না। নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করে না, কুরতুবী শুধু বলে দেন যে সম্বোধন মক্কার কাফিরদের প্রতি। মাআরিফুল কুরআনের যে অংশে এ আয়াতটি পড়েছে, তার পুরোটাই ইউনুস (আঃ)-এর কওমের আলোচনা, এ আয়াত নিয়ে সেখানে কিছু বলা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Unmoved, and Pressing No One",
          "bn": "অটল, তবু কারও ওপর চাপ নেই"
        },
        "p": [
          {
            "en": "Look at what the verse contains and what it leaves out. There is a refusal, an affirmation and an order received, and no clause that demands anything of the listeners. The firmness lies in what the Messenger ﷺ will not do, which answers the hope the Muyassar describes, that he could be turned. The restraint lies in what he does not require of them. 2:256 states that principle as law: there is no compulsion in religion; the right way has become distinct from the wrong.",
            "bn": "আয়াতে কী আছে আর কী নেই, খেয়াল করুন। আছে একটি অস্বীকার, একটি ঘোষণা আর পাওয়া একটি হুকুমের কথা। শ্রোতাদের কাছে কিছু দাবি করার মতো একটি বাক্যও নেই। দৃঢ়তা হলো রাসূল ﷺ যা করবেন না তাতে। মুয়াসসার যে আশার কথা বলে, তাঁকে পথ থেকে সরানো যাবে, এ দৃঢ়তা তারই জবাব। আর সংযম হলো তিনি তাদের ওপর যা চাপিয়ে দেন না তাতে। ২:২৫৬ আয়াত এ নীতিকে বিধান আকারে বলে: দ্বীনের ব্যাপারে কোনো জবরদস্তি নেই, সঠিক পথ ভুল পথ থেকে স্পষ্ট হয়ে গেছে।"
          },
          {
            "en": "The people addressed were, by al-Qurtubi and at-Tabari, the idolaters of Makkah in the Prophet's lifetime. The verse describes what it describes and licenses nothing against any living person or community, and it gives no warrant for contempt toward anyone of another faith. When your own belief is doubted at work or at home, it offers a way to answer: say whom you worship and why, say you were commanded, and leave the doubt with its owner. O Allah, keep me among the believers, firm without harshness.",
            "bn": "কুরতুবী ও তাবারীর ভাষ্যে যাদের সম্বোধন করা হয়েছিল, তারা নবী ﷺ-এর জীবদ্দশার মক্কার মুশরিক। আয়াতটি যা বর্ণনা করে তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না, অন্য ধর্মের কাউকে তুচ্ছ করার সনদও দেয় না। কর্মস্থলে বা ঘরে কেউ আপনার বিশ্বাস নিয়ে সন্দেহ তুললে, এ আয়াত জবাবের একটা ধরন শিখিয়ে দেয়। বলুন আপনি কার ইবাদত করেন আর কেন করেন, বলুন যে আপনাকে আদেশ করা হয়েছে, তারপর সন্দেহটা যার, তার কাছেই রেখে দিন। হে আল্লাহ, আমাকে মুমিনদের মধ্যে রাখুন, অটল রাখুন, কিন্তু কঠোর হতে দেবেন না।"
          }
        ]
      }
    ]
  },
  "10:109": {
    "sections": [
      {
        "h": {
          "en": "The Last Order in Yunus",
          "bn": "সূরা ইউনুসের শেষ হুকুম"
        },
        "p": [
          {
            "en": "This is the closing verse of Surah Yunus. Before it runs a sequence of instructions set in the Messenger's mouth. 10:104 has him say he does not worship what they worship besides Allah but worships Allah who causes their death; 10:105 tells him to set his face to the religion as a hanif; 10:106 forbids calling on what can neither benefit nor harm. 10:107 states that nobody lifts an affliction Allah sends. 10:108 announces that guidance and straying are each a person's own account.",
            "bn": "এটি সূরা ইউনুসের শেষ আয়াত। এর আগে পরপর কয়েকটি হুকুম, সবই রাসূলের মুখে বসানো। ১০:১০৪ আয়াতে তাঁকে বলতে বলা হয়, আল্লাহ ছাড়া তোমরা যাদের ইবাদত কর আমি তাদের ইবাদত করি না; আমি ইবাদত করি সেই আল্লাহর, যিনি তোমাদের মৃত্যু ঘটান। ১০:১০৫ আয়াতে হুকুম, একনিষ্ঠ হয়ে দ্বীনের দিকে মুখ ঠিক রাখ। ১০:১০৬ আয়াতে নিষেধ, যা উপকারও করে না ক্ষতিও করে না তাকে ডেকো না। ১০:১০৭ আয়াত বলে, আল্লাহ কষ্ট দিলে তা সরানোর কেউ নেই। আর ১০:১০৮ আয়াত ঘোষণা করে, হিদায়াত আর গোমরাহি যার যার নিজের হিসাবে।"
          },
          {
            "en": "Then our verse. It is the only sentence in that closing run that is not a Say: the Prophet ﷺ is not told to announce it, he is told to do it. The surah opened in 10:1 calling its contents the verses of the wise Book, and in 10:2 reported the people's astonishment that revelation came to a man among them. It ends by telling that man to keep following what comes down. The argument is not concluded. The instruction is.",
            "bn": "তারপর আমাদের আয়াত। শেষের ওই হুকুমগুলোর মধ্যে কেবল এটিই 'বলো' দিয়ে শুরু হয়নি। নবী ﷺ-কে এখানে কথাটা ঘোষণা করতে বলা হচ্ছে না, নিজে করতে বলা হচ্ছে। সূরাটি শুরু হয়েছিল ১০:১ আয়াতে নিজের আয়াতগুলোকে হিকমতে ভরা কিতাবের আয়াত বলে। ১০:২ আয়াতে জানিয়েছিল, তাদেরই মধ্যকার এক মানুষের কাছে ওহি এসেছে বলে লোকেরা অবাক হয়েছে। সেই সূরা শেষ হচ্ছে সেই মানুষটিকেই বলে: যা নাজিল হচ্ছে তার পেছনে চলতে থাকো। সূরা তর্কের উপসংহার টেনে শেষ হয় না, শেষ হয় একটি হুকুম দিয়ে।"
          },
          {
            "en": "None of the seven tafsir commentaries consulted for this verse reports an occasion of revelation, and the tafsir page for 10:109 at quranx carries nothing from al-Wahidi, so the placement is the context. One detail of that placement deserves notice. At-Tabari, al-Qurtubi and as-Sa'di each end their commentary on the whole surah with this sentence. It is where the commentators themselves stop.",
            "bn": "এ আয়াতের জন্য দেখা সাতটি তাফসীরের একটিও কোনো শানে নুযূল জানায় না, আর কুরআনএক্স-এর ১০:১০৯ তাফসীর পাতাতেও ওয়াহিদীর কিছু নেই। কাজেই আয়াতের অবস্থানটাই তার প্রেক্ষাপট। অবস্থান নিয়ে একটি কথা খেয়াল করার মতো। তাবারী, কুরতুবী আর সা'দী গোটা সূরার তাফসীর এই বাক্যেই শেষ করেন। মুফাসসিরগণ নিজেরাই এখানে এসে থামেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Imperatives and a Limit",
          "bn": "দুই হুকুম আর একটা সীমা"
        },
        "p": [
          {
            "en": "In the text of Surah Yunus the verse runs to 11 Arabic words, with one pause mark printed in the line and not counted among them. Two of those words are commands, both joined to what precedes by wa: wa-ittabi', and follow, from the root t-b-', to come behind and go where a thing goes; and wasbir, and be patient, from s-b-r, to hold something in. Neither verb names a feeling. Both name a position kept.",
            "bn": "সূরা ইউনুসের পাঠে আয়াতটি ১১টি আরবি শব্দের, আর লাইনে ছাপা একটি ওয়াকফ চিহ্ন এই গোনার বাইরে। এর দুটি শব্দ হুকুম, দুটিই আগের কথার সঙ্গে জোড়া ওয়াও দিয়ে। ওয়াততাবি', অর্থাৎ অনুসরণ কর, ধাতু তা-বা-আ, পেছনে পেছনে চলা, জিনিসটা যেদিকে যায় সেদিকেই যাওয়া। আর ওয়াসবির, অর্থাৎ সবর কর, ধাতু সা-বা-রা, নিজেকে আটকে রাখা। কোনো ক্রিয়াই অনুভূতির নাম নয়। দুটিই ধরে রাখা অবস্থানের নাম।"
          },
          {
            "en": "The object of the first command is not what was revealed but ma yuha ilayk, what is being revealed to you: imperfect and passive, an arrival still in progress at the moment of the order. The Messenger is not pointed back at a finished deposit to guard. He is told to keep step with something still coming down, which is a harder discipline than looking after an archive.",
            "bn": "প্রথম হুকুমের কর্ম 'যা নাজিল হয়েছে' নয়, মা ইঊহা ইলাইক, অর্থাৎ তোমার কাছে যা নাজিল করা হচ্ছে। ক্রিয়াটি অসম্পূর্ণ কালের আর কর্মবাচ্যে; হুকুম দেওয়ার মুহূর্তে জিনিসটা তখনো নামছে। রাসূল ﷺ-কে শেষ হয়ে যাওয়া কোনো আমানতের দিকে আঙুল তুলে দেখানো হচ্ছে না, যা কেবল পাহারা দিলেই চলে। তাঁকে বলা হচ্ছে, যা এখনো নামছে তার সঙ্গে পা মিলিয়ে চলতে; ভাণ্ডার আগলে রাখার চেয়ে এ কাজ কঠিন।"
          },
          {
            "en": "Then hatta yahkuma Allah, until Allah judges. Hatta fixes an end, and the verb after it stands in the subjunctive because that end has not arrived. The patience is bounded, but the boundary is not disclosed to the person keeping it. Al-Qurtubi adds a grammatical note at the close: wa huwa khayru al-hakimin is a subject and a predicate, a sentence of its own, since Allah judges by nothing but the truth.",
            "bn": "এরপর হাত্তা ইয়াহকুমাল্লাহ, অর্থাৎ যতক্ষণ না আল্লাহ ফায়সালা করেন। হাত্তা শেষ সীমা বেঁধে দেয়, আর তার পরের ক্রিয়াটি নসবের অবস্থায় থাকে, কারণ সেই শেষটা তখনো আসেনি। সবরের সীমা আছে, কিন্তু যে সবর করছে তাকে সীমাটা জানানো হয়নি। কুরতুবী শেষে ব্যাকরণের ছোট্ট একটি কথা যোগ করেন: ওয়া হুওয়া খাইরুল হাকিমীন হল মুবতাদা আর খবর, নিজেই আলাদা বাক্য; কারণ আল্লাহ হক ছাড়া কিছু দিয়ে ফায়সালা করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Against What Exactly",
          "bn": "সবর ঠিক কীসের উপর"
        },
        "p": [
          {
            "en": "At-Tabari reads both halves narrowly. Follow the revelation of Allah that He sends down to you, he writes, and act on it; and be patient over what reaches you in Allah's cause from the idolaters of your people, the harm and the things you hate, until Allah decides His affair concerning them and you with a decisive act. Ibn Kathir compresses it: hold fast to what Allah revealed, and be patient with the opposition you meet.",
            "bn": "তাবারী দুই অংশেরই অর্থ করেন সীমিত পরিসরে। তিনি লেখেন, আল্লাহ তোমার প্রতি যে ওহি নাজিল করেন তার অনুসরণ কর আর সে অনুযায়ী আমল কর। আর আল্লাহর পথে তোমার জাতির মুশরিকদের কাছ থেকে যে কষ্ট আর অপ্রিয় জিনিস তোমার উপর আসে, তাতে সবর কর, যতক্ষণ না আল্লাহ তাদের আর তোমার ব্যাপারে চূড়ান্ত ফয়সালা দিয়ে নিজের হুকুম জারি করেন। ইবনে কাসীর কথাটা ছোট করে আনেন: আল্লাহ যা নাজিল করেছেন তা শক্ত করে ধর, আর যে বিরোধিতা আসে তাতে সবর কর।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar widen it. For those who do not read the verse as abrogated, al-Qurtubi says, its meaning is: be patient upon obedience and away from disobedience. Al-Muyassar keeps all three senses at once, patience upon obeying Allah, patience away from disobeying Him, and patience under the harm of whoever harms you while you deliver His message. On that reading the hardest thing commanded is steadiness in your own worship.",
            "bn": "কুরতুবী আর মুয়াসসার অর্থটা আরও চওড়া করেন। যাঁরা আয়াতটিকে রহিত মানেন না, কুরতুবীর ভাষায় তাঁদের কাছে এর অর্থ, আনুগত্যের উপর সবর কর আর গুনাহ থেকে দূরে থাকার উপর সবর কর। মুয়াসসার তিনটি অর্থই একসঙ্গে ধরে রাখে: আল্লাহর আনুগত্যের উপর সবর, তাঁর নাফরমানি থেকে বাঁচার উপর সবর, আর তাঁর বার্তা পৌঁছে দিতে গিয়ে যে কষ্ট দেয় তার কষ্টের উপর সবর। এ পড়া অনুযায়ী সবচেয়ে কঠিন হুকুমটা নিজের ইবাদতে অটল থাকা।"
          },
          {
            "en": "As-Sa'di takes the first command apart before reaching the second. Follow what is revealed to you, he glosses, in knowledge, in action, in state, and in calling others to it; and be patient upon that, for this is the highest of the kinds of patience and its outcome is praised. Then the warning: do not slacken and do not grow weary, but stay at it and hold firm. He adds that the Prophet ﷺ complied and stood firm on the straight path.",
            "bn": "সা'দী দ্বিতীয় হুকুমে যাওয়ার আগে প্রথম হুকুমটাকে খুলে দেখান। তাঁর ব্যাখ্যা: তোমার প্রতি যা ওহি করা হয় তার অনুসরণ কর ইলমে, আমলে, নিজের হালতে, আর মানুষকে এর দিকে ডাকায়; আর তার উপর সবর কর, কারণ এটাই সবচেয়ে উঁচু স্তরের সবর, আর এর পরিণাম প্রশংসিত। এরপর সাবধান করেন: ঢিলা দিও না, বিরক্তও হয়ো না, লেগে থাক আর অটল থাক। তিনি আরও বলেন, নবী ﷺ এ হুকুম মেনেছেন আর সিরাতে মুস্তাকীমের উপর অটল থেকেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated by the Fighting Verse",
          "bn": "কিতালের আয়াত কি একে রদ করল"
        },
        "p": [
          {
            "en": "The commentators do not agree on whether this patience was later cancelled. At-Tabari transmits, through Yunus from Ibn Wahb, that Ibn Zayd said of and be patient until Allah judges: this is abrogated, Allah's judging was that He decreed fighting them and commanded harshness towards them. At-Tabari's own summing up just before that narration runs the same way. Allah judged between him and them at Badr, and concerning those who remained His Prophet ﷺ was commanded either to take them the road of the destroyed, or that they repent.",
            "bn": "সবর পরে রহিত হয়ে গেছে কিনা, এ নিয়ে মুফাসসিরগণ এক মত নন। তাবারী ইউনুস থেকে ইবনে ওয়াহবের সূত্রে ইবনে যায়েদের কথা তুলে আনেন। 'আর সবর কর যতক্ষণ না আল্লাহ ফায়সালা করেন' প্রসঙ্গে ইবনে যায়েদ বলেছেন, এটি রহিত; আল্লাহর ফায়সালা হল, তিনি তাদের বিরুদ্ধে জিহাদের হুকুম দিয়েছেন আর তাদের প্রতি কঠোর হতে বলেছেন। এ বর্ণনার ঠিক আগে তাবারী নিজে যে সারকথা লেখেন তা-ও একই দিকে যায়। বদরের দিন আল্লাহ তাঁর আর তাদের মধ্যে ফায়সালা করে দিয়েছেন; আর যারা বাকি থাকল তাদের ব্যাপারে নবী ﷺ-কে হুকুম দিয়েছেন, হয় ধ্বংস হয়ে যাওয়াদের পথেই তাদের নেওয়া হবে, নয়তো তারা তওবা করবে।"
          },
          {
            "en": "Al-Qurtubi lays both positions down without naming anyone: it is said it was abrogated by the verse of fighting, and it is said it is not abrogated, its meaning being patience upon obedience and away from disobedience. Al-Baghawi never uses the word naskh, yet he glosses the judging as Allah's help for him and the subduing of his enemy, then says He judged with fighting the idolaters and with jizyah from the People of the Book. As-Sa'di, Ibn Kathir and al-Muyassar raise no abrogation.",
            "bn": "কুরতুবী কারও নাম না করেই দুই মত সাজিয়ে রাখেন: বলা হয়েছে কিতালের আয়াত একে রহিত করেছে, আবার বলা হয়েছে এটি রহিত নয়, আর এর অর্থ আনুগত্যের উপর আর গুনাহ থেকে দূরে থাকার উপর সবর। বাগাবী নাসখ শব্দটাই ব্যবহার করেন না, তবু ফায়সালার অর্থ করেন আল্লাহর সাহায্য আর শত্রুকে দমন; এরপর লেখেন, তিনি মুশরিকদের সঙ্গে লড়াইয়ের আর আহলে কিতাবের কাছ থেকে জিযিয়া নেওয়ার ফায়সালা দিয়েছেন। সা'দী, ইবনে কাসীর আর মুয়াসসার রহিত হওয়ার প্রশ্নই তোলেন না।"
          },
          {
            "en": "Two things are worth keeping straight. The disagreement is real and old, and this article settles nothing in it; both readings stand above with their names. And on either reading, nothing here is an instruction to a private person. The commentators who speak of fighting describe a judgement Allah decreed and a command given to the Prophet ﷺ in his office, leaving the matter of war to the authority they name. What the verse puts into a reader's hands is the patience.",
            "bn": "এখানে দুটি কথা আলাদা করে মনে রাখা দরকার। মতভেদটা সত্যিকারের এবং পুরোনো, আর এ লেখা তার নিষ্পত্তি করছে না; দুই মতই উপরে নাম ধরে তুলে দেওয়া হয়েছে। আর যে মতই নিন, এখানে কোনো সাধারণ ব্যক্তির জন্য কোনো হুকুম নেই। যাঁরা লড়াইয়ের কথা বলেন, তাঁরা বলেন আল্লাহর দেওয়া ফায়সালার কথা, আর নবী ﷺ-কে তাঁর দায়িত্বের জায়গা থেকে দেওয়া হুকুমের কথা। যুদ্ধের বিষয়টা তাঁরা ছেড়ে দেন সেই কর্তৃপক্ষের হাতে, যার কথা তাঁরা উল্লেখ করেন। আয়াত পাঠকের হাতে যা তুলে দেয়, তা হল সবর।"
          }
        ]
      },
      {
        "h": {
          "en": "Be Patient Until the Hawd",
          "bn": "হাওযে দেখা হওয়া পর্যন্ত সবর"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only commentary among those consulted that attaches a narration to this verse. He reports from Ibn Abbas (RA) that when it came down the Prophet ﷺ gathered the Ansar and nobody else with them, and told them they would meet athara after him, others being preferred over them, and should be patient until they met him at the Hawd. The like is narrated from Anas (RA).",
            "bn": "দেখা তাফসীরগুলোর মধ্যে কেবল কুরতুবীই এ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেন। তিনি ইবনে আব্বাস (রাঃ) থেকে বর্ণনা করেন, আয়াতটি যখন নামল তখন নবী ﷺ আনসারদের ডেকে জড়ো করলেন, তাঁদের সঙ্গে আর কাউকে ডাকলেন না, আর বললেন, আমার পরে তোমরা আসারা দেখবে, অর্থাৎ তোমাদের উপর অন্যদের অগ্রাধিকার দেওয়া হবে; কাজেই সবর করো, যতক্ষণ না হাওযের ধারে আমার সঙ্গে দেখা হয়। আনাস (রাঃ) থেকেও এমনটাই বর্ণিত।"
          },
          {
            "en": "The wording is in Sahih al-Bukhari. At 3793, from Anas ibn Malik (RA): the Prophet ﷺ said to the Ansar, After me you will see others given preference to you; so be patient till you meet me, and your promised place of meeting will be the Tank. Al-Qurtubi's phrasing differs a little from al-Bukhari's, so al-Bukhari's alone is quoted here, not a blend. Al-Bukhari 3792 supplies the setting, from Usayd ibn Hudayr (RA): a man of the Ansar had asked to be appointed as somebody else had been.",
            "bn": "শব্দগুলো সহীহ বুখারীতেই আছে। ৩৭৯৩ নম্বরে আনাস ইবনে মালিক (রাঃ) থেকে বর্ণিত, নবী ﷺ আনসারদের বললেন, আমার পরে তোমরা দেখবে তোমাদের উপর অন্যদের অগ্রাধিকার দেওয়া হচ্ছে; কাজেই সবর করো যতক্ষণ না আমার সঙ্গে দেখা হয়, আর তোমাদের সঙ্গে দেখা হওয়ার জায়গা হাওয। কুরতুবীর বর্ণনার শব্দ বুখারীর শব্দ থেকে একটু আলাদা, তাই এখানে কেবল বুখারীর শব্দই তুলে দেওয়া হল, মিশেল নয়। বুখারীর ৩৭৯২ নম্বর ঘটনার পটভূমি দেয়, উসাইদ ইবনে হুযাইর (রাঃ) থেকে: আনসারদের এক ব্যক্তি আবেদন করেছিলেন, অন্য কাউকে যেমন দায়িত্ব দেওয়া হয়েছে তাঁকেও যেন দেওয়া হয়।"
          },
          {
            "en": "The report sits oddly with where the surah is normally placed, since the Ansar are a Madinan audience while Surah Yunus is counted Makkan, and al-Qurtubi records it without taking that up. What it does show is how the command was heard early. The patience ordered here was understood to reach past the lifetime of the man first addressed, and the meeting place named for its end is not a battlefield but a pool.",
            "bn": "বর্ণনাটি সূরার চেনা অবস্থানের সঙ্গে ঠিক খাপ খায় না, কারণ আনসার তো মাদানী শ্রোতা, আর সূরা ইউনুসকে গোনা হয় মক্কী বলে; কুরতুবী বর্ণনাটি আনেন, কিন্তু এ অমিল নিয়ে কিছু বলেন না। তবে এ থেকে বোঝা যায়, শুরুর দিকে হুকুমটা কীভাবে বোঝা হয়েছিল। সবাই বুঝেছিলেন, এখানে যে সবরের হুকুম, তা যাঁকে প্রথম বলা হয়েছিল তাঁর জীবন পেরিয়েও চলবে। আর সেই সবরের শেষে দেখা হওয়ার যে জায়গার নাম বলা হল, তা কোনো রণক্ষেত্র নয়, হাওয।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Sentence in Al-A'raf",
          "bn": "আরাফে হুবহু এই কথাটাই"
        },
        "p": [
          {
            "en": "7:87 carries the closing words almost exactly, but in another mouth. Shu'ayb (AS) tells the divided people of Madyan that if a party among them has believed in what he was sent with and a party has not, then be patient until Allah judges between us, and He is the best of judges. There it is a prophet's answer to a split in his own town; here it is Allah's order to His Messenger. 7:89 turns the idea into a supplication.",
            "bn": "৭:৮৭ আয়াতে শেষ কথাগুলো প্রায় হুবহু আছে, তবে অন্য মুখে। শুআইব (আঃ) মাদয়ানের ভাগ হয়ে যাওয়া লোকদের বলছেন, আমাকে যা দিয়ে পাঠানো হয়েছে তাতে যদি তোমাদের একদল ঈমান আনে আর একদল না আনে, তাহলে সবর কর যতক্ষণ না আল্লাহ আমাদের মধ্যে ফায়সালা করেন; তিনিই সর্বোত্তম ফায়সালাকারী। সেখানে কথাটা নিজের শহরের ভাঙন নিয়ে এক নবীর জবাব; এখানে কথাটা আল্লাহর পক্ষ থেকে তাঁর রাসূলকে দেওয়া হুকুম। ৭:৮৯ আয়াতে একই ভাবনা দোয়ার চেহারা পায়।"
          },
          {
            "en": "68:48 tells the Prophet ﷺ to be patient for the decision of his Lord and not to be like the companion of the fish, Yunus (AS), whose name this surah carries. 33:2 repeats the first command word for word in a Madinan surah years later: follow what is revealed to you from your Lord. And 11:49, closing the account of Nuh (AS) in the next surah, gives the same imperative with its reason attached, so be patient, the outcome belongs to the righteous.",
            "bn": "৬৮:৪৮ আয়াতে নবী ﷺ-কে বলা হচ্ছে, তোমার রবের ফায়সালার জন্য সবর কর, আর মাছওয়ালার মতো হয়ো না; সেই মাছওয়ালা ইউনুস (আঃ), যাঁর নামেই এ সূরা। ৩৩:২ আয়াতে বছর কয়েক পরের মাদানী সূরায় প্রথম হুকুমটাই হুবহু ফিরে আসে: তোমার রবের কাছ থেকে তোমার প্রতি যা ওয়াহী করা হয় তার অনুসরণ কর। আর ১১:৪৯ আয়াত, পরের সূরায় নূহ (আঃ)-এর ঘটনার শেষে, একই হুকুম দেয় কারণসহ, কাজেই সবর কর, শুভ পরিণতি মুত্তাকীদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Between Order and Verdict",
          "bn": "হুকুম আর ফায়সালার মাঝখানে"
        },
        "p": [
          {
            "en": "The verse splits a life into two parts and hands you only the first. What is revealed is yours to follow. When the matter gets settled is not yours at all. Much of the exhaustion that religious effort produces comes from quietly taking the second part as well: measuring a year of work by whether the people around you changed, treating an unresolved conflict as a personal failure, checking the result weekly as though the judging had been delegated.",
            "bn": "আয়াতটি জীবনকে দুটি ভাগে ভাগ করে, আর আপনার হাতে দেয় কেবল প্রথম ভাগটা। যা নাজিল হয়েছে তার পেছনে চলা আপনার কাজ। ব্যাপারটার ফায়সালা কখন হবে, তা মোটেও আপনার কাজ নয়। দ্বীনি মেহনতে যে ক্লান্তি জমে, তার অনেকটাই আসে চুপচাপ দ্বিতীয় ভাগটাও কাঁধে তুলে নেওয়া থেকে। আমরা বছরের মেহনত মাপি আশেপাশের মানুষ বদলাল কিনা দিয়ে, মীমাংসা না হওয়া ঝগড়াকে নিজের ব্যর্থতা ধরে নিই, আর প্রতি সপ্তাহে ফল মেপে দেখি, যেন ফায়সালার ভারটাও আমাদেরই দেওয়া হয়েছে।"
          },
          {
            "en": "Practically, that becomes a question about which commitments survive when nothing visibly improves. As-Sa'di's breakdown of the first command is a usable checklist for a week: knowledge, action, state, and calling. Learn something from the revelation, act on it, let it alter your bearing, and pass it on. Not a single item there requires a result from anybody else, which is why they can be commanded while the verdict cannot.",
            "bn": "কাজের কথায় এটি দাঁড়ায় এক প্রশ্নে: চোখে পড়ার মতো কিছুই যখন বদলাচ্ছে না, তখন আমার কোন কাজগুলো টিকে থাকে? প্রথম হুকুমটাকে সা'দী যেভাবে ভেঙে দেখান, তা এক সপ্তাহের কাজের তালিকা হিসেবে চলে: ইলম, আমল, হালত, আর দাওয়াত। ওহি থেকে কিছু শিখুন, সে অনুযায়ী আমল করুন, তা আপনার চালচলন বদলে দিক, আর কাউকে পৌঁছে দিন। এর একটিতেও অন্য কারও কাছ থেকে ফল আসার দরকার নেই। এ কারণেই এগুলোর হুকুম দেওয়া চলে, অথচ ফায়সালার হুকুম দেওয়া চলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Decision",
          "bn": "ফায়সালা চেয়ে দোয়া"
        },
        "p": [
          {
            "en": "The Quran supplies a supplication in the same vocabulary, spoken in 7:89 by Shu'ayb (AS) and those with him: rabbana-ftah baynana wa bayna qawmina bil-haqqi wa anta khayru al-fatihin, our Lord, decide between us and our people in truth, and You are the best of those who give decision. It is a prophet's prayer preserved in the Book, not a Sunnah formula fixed by a narration.",
            "bn": "এই একই শব্দে গড়া একটি দোয়া কুরআনেই আছে। ৭:৮৯ আয়াতে শুআইব (আঃ) আর তাঁর সঙ্গীরা বলেন: রাব্বানাফতাহ বাইনানা ওয়া বাইনা কাওমিনা বিলহাক্কি ওয়া আনতা খাইরুল ফাতিহীন, অর্থাৎ হে আমাদের রব, আমাদের আর আমাদের জাতির মধ্যে হক দিয়ে ফায়সালা করে দিন, আপনিই তো সবচেয়ে ভালো ফায়সালাকারী। এটি কিতাবে সংরক্ষিত এক নবীর দোয়া, হাদিসে নির্দিষ্ট করা কোনো সুন্নাহর দোয়া নয়।"
          },
          {
            "en": "A shorter supplication can be built from this verse's own words, and it should be called exactly that. O Allah, make me follow what You have sent down, hold me steady until You judge, and let me be content that You are the best of judges. Nothing in the commentaries consulted fixes such a wording, so it is a reader's sentence assembled from the verse, not a narration.",
            "bn": "আয়াতের নিজের শব্দ দিয়েই ছোট একটি দোয়া গড়ে নেওয়া যায়, আর সেটিকে ঠিক সে নামেই ডাকা দরকার। হে আল্লাহ, আপনি যা নাজিল করেছেন তার পেছনে চলার তাওফিক আমাকে দিন, আপনার ফায়সালা না আসা পর্যন্ত আমাকে অটল রাখুন, আর আপনিই যে সর্বোত্তম ফায়সালাকারী, এ কথায় আমার মনকে তৃপ্ত রাখুন। দেখা তাফসীরগুলোর কোথাও এমন শব্দ বাঁধা নেই; কাজেই এটি আয়াত থেকে গড়ে নেওয়া পাঠকের বাক্য, কোনো হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions at the Surah's End",
          "bn": "সূরার শেষে কয়েকটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Four questions to carry out of Surah Yunus. What has already reached me from the Book that I understood and have still not acted on, and how long has it been sitting there? When I describe myself as patient, am I waiting on Allah's decision or on a particular person changing their position? Which of my efforts would I quietly drop if I were told the verdict will not arrive within my lifetime?",
            "bn": "সূরা ইউনুস থেকে সঙ্গে নেওয়ার মতো চারটি প্রশ্ন। কিতাব থেকে কোন কথাটা আমার কাছে পৌঁছে গেছে, বুঝেও গেছি, অথচ আজও কাজে লাগাইনি, আর কতদিন ধরে তা পড়ে আছে? নিজেকে সবরকারী বলার সময় আমি আসলে কার অপেক্ষায় থাকি, আল্লাহর ফায়সালার, নাকি নির্দিষ্ট কোনো মানুষের মত বদলানোর? আর যদি জানিয়ে দেওয়া হয় ফায়সালাটা আমার জীবনকালের ভেতরে আসবে না, তাহলে আমার কোন চেষ্টাগুলো আমি চুপচাপ ছেড়ে দিতাম?"
          },
          {
            "en": "And a question aimed at the last clause rather than the first two. Do I actually want the best of judges to judge this matter, or do I want it settled my way, because those are not the same request, and the difference shows up in what I ask for once the delay gets long. Sitting with that is nearer to tadabbur than deciding the abrogation dispute, which the commentators left open.",
            "bn": "আর একটি প্রশ্ন শেষ বাক্যাংশটাকে ধরে, প্রথম দুটি হুকুমকে নয়। এই ব্যাপারটার ফায়সালা আমি সত্যিই সর্বোত্তম ফায়সালাকারীর হাতে চাই, নাকি নিজের মনমতো চাই? এ দুই চাওয়া এক নয়, আর দেরি লম্বা হলে আমার দোয়ায় কী চাইছি তাতেই তফাতটা ধরা পড়ে। রহিত হওয়ার তর্কটা কোনো এক দিকে মিটিয়ে ফেলার চেয়ে এ প্রশ্নটা নিয়ে বসে থাকাই তাদাব্বুরের বেশি কাছের; মুফাসসিরগণ নিজেরাই তো তর্কটা খোলা রেখে গেছেন।"
          }
        ]
      }
    ]
  }
});
