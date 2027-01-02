/**
 * Tadabbur long-form articles — surah 13.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "13:1": {
    "sections": [
      {
        "h": {
          "en": "Fifteen Words Opening ar-Ra'd",
          "bn": "সূরা রা'দের প্রথম পনেরো শব্দ"
        },
        "p": [
          {
            "en": "Surat ar-Ra'd opens with fifteen Arabic words in four movements. First come four detached letters: alif, lam, mim, ra. Then a pointer, tilka ayatu l-kitab: these are the verses of the Book. Then a claim, wa-lladhi unzila ilayka min rabbika l-haqq: and what has been sent down to you from your Lord is the truth. Last comes a sober observation, wa-lakinna akthara n-nasi la yu'minun: but most people do not believe. Six surahs in a row, 10 to 15, open with alif, lam and ra. This is the only one with a mim added.",
            "bn": "সূরা রা'দ শুরু হয় আরবি পনেরোটি শব্দে, আর তাতে চারটি ধাপ। প্রথমে চারটি আলাদা হরফ: আলিফ, লাম, মীম, রা। তারপর একটি ইশারা, তিলকা আয়াতুল কিতাব: এগুলো কিতাবের আয়াত। তারপর একটি দাবি, ওয়াল্লাযী উনযিলা ইলাইকা মির রাব্বিকাল হাক্ক: আর আপনার রবের কাছ থেকে আপনার প্রতি যা নাযিল হয়েছে, তা সত্য। শেষে এক সংযত পর্যবেক্ষণ, ওয়া লাকিন্না আকসারান নাসি লা ইউ'মিনূন: কিন্তু অধিকাংশ মানুষ ঈমান আনে না। ১০ থেকে ১৫ নম্বর পর্যন্ত পরপর ছয়টি সূরা আলিফ, লাম, রা দিয়ে শুরু। তার মধ্যে শুধু এই সূরাটিতেই বাড়তি একটি মীম আছে।"
          },
          {
            "en": "Even the surah's setting is disputed, and the commentators record the dispute rather than end it. Al-Qurtubi lists al-Hasan, 'Ikrima, 'Ata' and Jabir as calling it Makki, and al-Kalbi and Muqatil as calling it Madani. Ibn 'Abbas and Qatada, he reports, held it Madani except for two verses revealed in Makka, beginning with wa law anna qur'anan suyyirat bihi l-jibal (13:31). Al-Baghawi calls it Makki except for two passages, one in 13:31 and one in 13:43. Ibn Kathir and Ma'arif al-Qur'an call it Makki. The article settles none of this.",
            "bn": "সূরাটি কোথায় নাযিল হয়েছে, তা নিয়েও মতভেদ আছে। তাফসীরকারেরা মতভেদটা লিখে রেখেছেন, মীমাংসা করেননি। কুরতুবী জানান, হাসান, ইকরিমা, আতা ও জাবিরের মতে সূরাটি মাক্কী, আর কালবী ও মুকাতিলের মতে মাদানী। তাঁর বর্ণনায় ইবন আব্বাস (রাঃ) ও কাতাদা একে মাদানী বলতেন, শুধু দুটি আয়াত বাদে, যা মক্কায় নাযিল হয়। সেই দুটির শুরু ওয়া লাও আন্না কুরআনান সুইয়িরাত বিহিল জিবাল (১৩:৩১) থেকে। বাগাভী একে মাক্কী বলেন, তবে দুটি অংশ বাদে: একটি ১৩:৩১ আয়াতে, অন্যটি ১৩:৪৩ আয়াতে। ইবন কাসীর ও মাআরিফুল কুরআন একে মাক্কী বলেন। এ লেখা এর কোনোটিরই মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mim Its Sisters Lack",
          "bn": "যে মীম বোন-সূরাগুলোতে নেই"
        },
        "p": [
          {
            "en": "At-Tabari, having treated the opening letters earlier in his work, gives here only the reports particular to this surah. What sets it apart, he explains, is that the report from Ibn 'Abbas distinguishes the meaning of its opening, with the mim it has over the other alif-lam-ra surahs, from the meaning of its sisters' opening, which lacks it. Sa'id ibn Jubayr and Abu d-Duha both relate that Ibn 'Abbas said of alif lam mim ra: ana llahu ara, I am Allah, I see.",
            "bn": "শুরুর হরফগুলো নিয়ে তাবারী তাঁর গ্রন্থে আগেই আলোচনা করেছেন। এখানে তিনি শুধু এই সূরার নিজস্ব বর্ণনাগুলো আনেন। তাঁর ব্যাখ্যায় এই সূরার বিশেষত্ব হলো, ইবন আব্বাস (রাঃ)-এর বর্ণনা এর শুরুর অর্থকে বোন-সূরাগুলোর শুরুর অর্থ থেকে আলাদা করে। কারণ এখানে একটি মীম বেশি, যা আলিফ লাম রা-ওয়ালা অন্য সূরাগুলোতে নেই। সাঈদ ইবন জুবাইর ও আবুদ দুহা দুজনেই বলেন, আলিফ লাম মীম রা সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন: আনাল্লাহু আরা, আমি আল্লাহ, আমি দেখি।"
          },
          {
            "en": "Al-Baghawi gives Ibn 'Abbas's words in a fuller form: ana llahu a'lamu wa ara, I am Allah, I know and I see. Beside these, at-Tabari places a different kind of answer from Mujahid: fawatihu yaftatihu biha kalamahu, openings with which He opens His speech. Ma'arif al-Qur'an takes a third path. It calls them isolated letters whose meaning is known to Allah alone; the Umma has not been told it, and Ma'arif says it is not fitting for Muslims at large to busy themselves investigating them.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর কথাটি আরেকটু পূর্ণ আকারে আনেন: আনাল্লাহু আ'লামু ওয়া আরা, আমি আল্লাহ, আমি জানি এবং দেখি। এর পাশে তাবারী মুজাহিদের ভিন্ন ধরনের একটি জবাব রাখেন: ফাওয়াতিহু ইয়াফতাতিহু বিহা কালামাহু, এগুলো শুরুর হরফ, যা দিয়ে তিনি তাঁর কালাম শুরু করেন। মাআরিফুল কুরআন তৃতীয় পথ ধরে। তার মতে এগুলো হুরূফে মুকাত্তাআত, যার অর্থ কেবল আল্লাহ জানেন। উম্মাহকে তা জানানো হয়নি। মাআরিফের কথা, সাধারণ মুসলিমদের এর খোঁজে ব্যস্ত হওয়া সমীচীন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir's Map of Answers",
          "bn": "ইবন কাসীরের মতামতের নকশা"
        },
        "p": [
          {
            "en": "Ibn Kathir, at the head of the surah, reproduces his general survey of the opening letters. Some, he says, held that they belong to what Allah kept to Himself, and left their knowledge with Him without explaining them. Al-Qurtubi relates this from Abu Bakr, 'Umar, 'Uthman, 'Ali and Ibn Mas'ud, and it was also said by ash-Sha'bi, Sufyan ath-Thawri and ar-Rabi' ibn Khuthaym. Others explained them and then differed. 'Abd ar-Rahman ibn Zayd ibn Aslam said they are names of the surahs, and Ibn Kathir quotes az-Zamakhshari that most scholars hold this.",
            "bn": "সূরার শুরুতে ইবন কাসীর শুরুর হরফ নিয়ে তাঁর সাধারণ পর্যালোচনাটি আবার আনেন। তিনি বলেন, কেউ কেউ মনে করতেন এগুলো সেই জ্ঞানের অংশ, যা আল্লাহ নিজের কাছে রেখে দিয়েছেন। তাই তাঁরা ব্যাখ্যা না করে এর জ্ঞান আল্লাহর উপর ছেড়ে দিয়েছেন। কুরতুবী এ মত বর্ণনা করেন আবু বকর, উমর, উসমান, আলী ও ইবন মাসউদ (রাঃ) থেকে। শা'বী, সুফইয়ান সাওরী ও রাবী' ইবন খুসাইমও এ কথা বলেছেন। অন্যরা ব্যাখ্যা করেছেন, তারপর নিজেরাই ভিন্ন ভিন্ন মত দিয়েছেন। আবদুর রহমান ইবন যায়দ ইবন আসলাম বলেছেন, এগুলো সূরাগুলোর নাম। ইবন কাসীর যামাখশারীর কথা উদ্ধৃত করেন যে অধিকাংশ আলিম এ মতেই আছেন।"
          },
          {
            "en": "For the names view, Ibn Kathir points to a report in the two Sahihs from Abu Hurayra. Al-Bukhari's wording (891), in the published English, reads: \"Narrated Abu Huraira: The Prophet (ﷺ) used to recite the following in the Fajr prayer of Friday, \"Alif, Lam, Mim, Tanzil\" (Suratas- Sajda #32) and \"Hal-ata-ala-l-Insani\" (i.e. Surah-Ad-Dahr #76).\" It is in al-Bukhari's Sahih. It is a general report, not about 13:1; it shows a surah being called by its opening letters. No commentary read here attaches a sound hadith to this verse itself.",
            "bn": "নামের মতটির সমর্থনে ইবন কাসীর দুই সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে আসা একটি বর্ণনার দিকে ইঙ্গিত করেন। বুখারীর (৮৯১) ভাষ্য: \"আবু হুরায়রা (রাঃ) থেকে বর্ণিত: নবী ﷺ জুমার দিন ফজরের নামাযে পড়তেন 'আলিফ লাম মীম তানযীল' (সূরা সাজদা, ৩২) এবং 'হাল আতা আলাল ইনসান' (সূরা দাহর, ৭৬)।\" হাদীসটি সহীহ বুখারীতে আছে। এটি সাধারণ বর্ণনা, ১৩:১ আয়াত নিয়ে নয়। এতে দেখা যায়, সূরাকে তার শুরুর হরফ দিয়ে ডাকা হচ্ছে। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এই আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি।"
          },
          {
            "en": "Others in the survey took the letters as names of Allah: Salim ibn 'Abdullah and as-Suddi said so, and as-Suddi said it had reached him that Ibn 'Abbas called alif lam mim the greatest name of Allah. 'Ali ibn Abi Talha relates from Ibn 'Abbas that it is an oath Allah swore by, and 'Ikrima called it an oath. Ibn Kathir's own leaning is that the letters show the Qur'an's inimitability. Every surah opened with them, he observes, goes on to defend the Qur'an and set out its greatness; he counts twenty-nine.",
            "bn": "পর্যালোচনায় আরেক দল হরফগুলোকে আল্লাহর নাম ধরেছেন। সালিম ইবন আবদুল্লাহ ও সুদ্দী তা-ই বলেছেন। সুদ্দী এ-ও বলেছেন, তাঁর কাছে খবর পৌঁছেছে যে ইবন আব্বাস (রাঃ) আলিফ লাম মীমকে আল্লাহর সবচেয়ে বড় নাম বলেছেন। আলী ইবন আবী তালহা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এটি এক কসম, যা আল্লাহ করেছেন। ইকরিমাও একে কসম বলেছেন। ইবন কাসীরের নিজের ঝোঁক অন্যদিকে: হরফগুলো কুরআনের অলৌকিকতা দেখায়। তাঁর পর্যবেক্ষণ, যে সূরাই এসব হরফে শুরু, তাতে এরপর কুরআনের পক্ষে কথা আর তার মহত্ত্বের বর্ণনা আসে। এমন সূরা তিনি গোনেন উনত্রিশটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Sent Down in Vain",
          "bn": "অনর্থক নাযিল হয়নি"
        },
        "p": [
          {
            "en": "Between the views, Ibn Kathir relays a summary from a scholar that sets the right posture. Allah did not send these letters down in vain or to no purpose, and whoever claims the Qur'an contains words of pure ritual with no meaning at all has made a great mistake. So they have a meaning in reality. If something about them is sound from him who is protected from error, we say it; if not, we stop where we stopped and say, as in 3:7, we believe in it, all is from our Lord.",
            "bn": "মতগুলোর মাঝখানে ইবন কাসীর এক আলিমের সারকথা তুলে আনেন, যা সঠিক মনোভাবটা ঠিক করে দেয়। আল্লাহ এই হরফগুলো অনর্থক বা উদ্দেশ্যহীনভাবে নাযিল করেননি। যে বলে কুরআনে এমন কথা আছে যা শুধু ইবাদতের জন্য, যার কোনো অর্থই নেই, সে বড় ভুল করেছে। তাই এগুলোর প্রকৃত অর্থ আছে। যিনি ভুল থেকে সুরক্ষিত, তাঁর কাছ থেকে এ বিষয়ে সহীহ কিছু পাওয়া গেলে আমরা তা-ই বলব। না পেলে যেখানে থামার সেখানে থেমে যাব, আর ৩:৭ আয়াতের ভাষায় বলব: আমরা এতে ঈমান আনলাম, সবই আমাদের রবের পক্ষ থেকে।"
          },
          {
            "en": "Ibn Kathir closes one door firmly. Those who claim the letters hold numerical values from which the dates of future events, trials and battles can be extracted have, he says, claimed what is not theirs and flown where they cannot fly. The one report cited for it he calls weak; it rests on Muhammad ibn as-Sa'ib al-Kalbi, whose lone reports are not taken as proof. Whatever alif lam mim ra means, it is no calendar.",
            "bn": "একটি দরজা ইবন কাসীর শক্ত করে বন্ধ করে দেন। কেউ কেউ দাবি করে, হরফগুলোর সংখ্যামান থেকে ভবিষ্যতের ঘটনা, ফিতনা আর যুদ্ধের সময় বের করা যায়। তাঁর ভাষায়, তারা এমন কিছুর দাবি করেছে যা তাদের নয়, আর উড়েছে এমন আকাশে যেখানে তাদের ওড়ার কথা নয়। এর পক্ষে যে একটি বর্ণনা আনা হয়, তিনি তাকে দুর্বল বলেন। সেটি নির্ভর করে মুহাম্মাদ ইবনুস সাইব কালবীর উপর, যার একক বর্ণনা দলিল হিসেবে গ্রহণ করা হয় না। আলিফ লাম মীম রা-এর অর্থ যা-ই হোক, তা কোনো পঞ্জিকা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Book Is Meant Here",
          "bn": "এখানে কোন কিতাবের কথা"
        },
        "p": [
          {
            "en": "Tilka ayatu l-kitab: these are the verses of the Book. Which Book? At-Tabari reads it as earlier scripture: those whose accounts I have narrated to you are verses of the Book I sent down before this, to My messengers before you. He supports it with Qatada, the books that came before the Qur'an, and with Mujahid, the Torah and the Injil. Al-Baghawi gives the same line first: the accounts I narrated to you are verses of the Torah, the Injil and the earlier books.",
            "bn": "তিলকা আয়াতুল কিতাব: এগুলো কিতাবের আয়াত। কোন কিতাব? তাবারী একে আগের কিতাব হিসেবে পড়েন। অর্থ দাঁড়ায়: যেসব ঘটনা আমি আপনাকে শুনিয়েছি, সেগুলো সেই কিতাবের আয়াত যা এই কিতাবের আগে আপনার পূর্ববর্তী রাসূলদের কাছে নাযিল করেছিলাম। সমর্থনে তিনি আনেন কাতাদার কথা, কুরআনের আগের কিতাবগুলো, আর মুজাহিদের কথা, তাওরাত ও ইনজীল। বাগাভীও প্রথমে এ ব্যাখ্যাই দেন: আপনাকে যেসব ঘটনা শুনিয়েছি, সেগুলো তাওরাত, ইনজীল ও আগের কিতাবগুলোর আয়াত।"
          },
          {
            "en": "Al-Baghawi then gives a second report, from Ibn 'Abbas: by the Book He meant the Qur'an, so the sense is, these are the verses of the Book, that is, the Qur'an. Ibn Kathir takes this side firmly. The verses are those of the Qur'an, he says, and the Torah-and-Injil reading of Mujahid and Qatada is open to question, indeed far-fetched. As-Sa'di, al-Muyassar and Ma'arif al-Qur'an also read the Book as the Qur'an, al-Muyassar adding that its verses are lofty in rank. Both sides are on record; the article names them and chooses neither.",
            "bn": "এরপর বাগাভী ইবন আব্বাস (রাঃ) থেকে দ্বিতীয় একটি বর্ণনা আনেন: কিতাব বলতে কুরআন বোঝানো হয়েছে। তখন অর্থ হয়, এগুলো কিতাবের, মানে কুরআনের আয়াত। ইবন কাসীর জোর দিয়ে এ পক্ষে দাঁড়ান। তাঁর মতে আয়াতগুলো কুরআনেরই। মুজাহিদ ও কাতাদার তাওরাত-ইনজীলের ব্যাখ্যা প্রশ্নসাপেক্ষ, বরং দূরবর্তী। সা'দী, মুয়াসসার ও মাআরিফুল কুরআনও কিতাব বলতে কুরআন বোঝেন। মুয়াসসার যোগ করে, এর আয়াতগুলো মর্যাদায় উঁচু। দুই পক্ষের কথাই লেখা আছে। এ লেখা দুটোর নাম নেয়, কোনোটি বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Waw, Three Parsings",
          "bn": "এক ওয়াও, তিন রকম বিশ্লেষণ"
        },
        "p": [
          {
            "en": "The next clause turns on its first letter. At-Tabari sets out two ways of parsing wa-lladhi unzila ilayka. In the first, it begins a fresh sentence and al-haqq is its predicate: what has been sent down to you from your Lord is the truth. This, he says, is how Mujahid and Qatada took it, both glossing what was sent down as the Qur'an. In the second, wa-lladhi is joined to al-kitab, so the verses are those of the Torah, the Injil and the Qur'an, and al-haqq starts afresh with 'that is' understood: that is the truth.",
            "bn": "পরের বাক্যাংশটি ঘুরছে তার প্রথম হরফকে ঘিরে। ওয়াল্লাযী উনযিলা ইলাইকা কীভাবে বাক্যে বসবে, তাবারী তার দুটি পথ দেখান। প্রথম পথে এখান থেকে নতুন বাক্য শুরু, আর আল-হাক্ক তার বিধেয়: আপনার রবের কাছ থেকে আপনার প্রতি যা নাযিল হয়েছে, তা সত্য। তিনি বলেন, মুজাহিদ ও কাতাদা এভাবেই বুঝেছেন, আর দুজনেই নাযিল হওয়া জিনিসটিকে কুরআন বলেছেন। দ্বিতীয় পথে ওয়াল্লাযী জুড়ে যায় আল-কিতাবের সঙ্গে। তখন আয়াতগুলো তাওরাত, ইনজীল ও কুরআনের। আর আল-হাক্ক নতুন করে শুরু হয়, আগে একটি 'তা' উহ্য ধরে: তা-ই সত্য।"
          },
          {
            "en": "A third way, at-Tabari allows, would take what was sent down as a description of the Book itself, with the waw inserted the way a poet strings titles that all belong to one man: to the king, the chief, son of al-Humam, the lion of the squadron in the press. Al-Baghawi records the first two; al-Qurtubi records all three, quoting al-Farra' with a prose example: this book reached us from Abu Hafs and al-Faruq, the point being that both name one man. Ibn Kathir calls the first parsing correct, matching Mujahid and Qatada.",
            "bn": "তাবারী তৃতীয় একটি পথও খোলা রাখেন। নাযিল হওয়া জিনিসটিকে কিতাবেরই বিশেষণ ধরা যায়। তখন মাঝখানের ওয়াও তেমন, যেমন কবি একই মানুষের কয়েকটি উপাধি ওয়াও দিয়ে গেঁথে বলেন: রাজার কাছে, সর্দারের কাছে, হুমামের পুত্রের কাছে, ভিড়ের মাঝে বাহিনীর সিংহের কাছে। বাগাভী প্রথম দুটি লিখে রাখেন। কুরতুবী তিনটিই রাখেন, আর ফাররার একটি গদ্য উদাহরণ আনেন: এই কিতাব আমাদের কাছে এসেছে আবু হাফস ও ফারূকের কাছ থেকে। উদাহরণের মর্ম, দুটো নামই একজন মানুষের। ইবন কাসীর প্রথম বিশ্লেষণকেই সঠিক বলেন, যা মুজাহিদ ও কাতাদার ব্যাখ্যার সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited and Not Recited",
          "bn": "তিলাওয়াতের ওহি, তিলাওয়াতহীন ওহি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a point of its own from that same waw. It grants that what has been sent down to you might mean the Qur'an itself, but says the connective naturally requires the Book and what was sent down to be two things. In that case the Book is the Qur'an, and what was sent down is the revelation given to the Prophet ﷺ beyond the Qur'an, since, Ma'arif says, his revelation was never confined to the Qur'an alone. It cites 53:3: nor does he speak from his own desire.",
            "bn": "ঐ একই ওয়াও থেকে মাআরিফুল কুরআন নিজস্ব একটি কথা বের করে। মাআরিফ মেনে নেয়, আপনার প্রতি যা নাযিল হয়েছে বলতে খোদ কুরআনও বোঝানো হতে পারে। তবে তার মতে সংযোজক ওয়াও স্বাভাবিকভাবে চায় যে কিতাব আর নাযিল হওয়া জিনিস দুটি আলাদা হোক। তাহলে কিতাব হলো কুরআন, আর নাযিল হওয়া জিনিস হলো কুরআনের বাইরে নবী ﷺ-এর প্রতি আসা ওহি। মাআরিফের যুক্তি, নবী ﷺ-এর ওহি কখনো শুধু কুরআনে সীমাবদ্ধ ছিল না। প্রমাণে সে ৫৩:৩ আয়াত আনে: তিনি নিজের খেয়ালখুশি থেকে কথা বলেন না।"
          },
          {
            "en": "On this reading, Ma'arif says, the Prophet's ﷺ orders outside the Qur'an are also from Allah. The difference is that the Qur'an is recited (matluww) and the rest is not (ghayr matluww): the Qur'an's words and meanings are both from Allah, while in the rulings given in hadith the meanings are revealed but the words are not, which is why they are not recited in the prayer. This is Ma'arif's reading of the waw. Ibn Kathir, al-Qurtubi, al-Baghawi and al-Muyassar take what was sent down here to be the Qur'an.",
            "bn": "মাআরিফ বলে, এ পাঠে কুরআনের বাইরে নবী ﷺ-এর দেওয়া আদেশগুলোও আল্লাহর পক্ষ থেকে। পার্থক্য শুধু এক জায়গায়। কুরআন মাতলূ, অর্থাৎ তিলাওয়াত করা হয়, আর বাকিটা গাইরে মাতলূ, তিলাওয়াত করা হয় না। কুরআনের শব্দ আর অর্থ দুটোই আল্লাহর। হাদীসে আসা বিধানগুলোর অর্থ ওহি, কিন্তু শব্দ ওহি নয়। তাই নামাযে সেগুলো তিলাওয়াত করা যায় না। এটি ওয়াও নিয়ে মাআরিফের নিজস্ব পাঠ। ইবন কাসীর, কুরতুবী, বাগাভী ও মুয়াসসার এখানে নাযিল হওয়া জিনিসটিকে কুরআন বলেই ধরেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Answering a Charge",
          "bn": "অভিযোগের জবাবে সত্য"
        },
        "p": [
          {
            "en": "Al-haqq, the truth. As-Sa'di explains why the word fits: its reports are true, its commands and prohibitions are just, and it is backed by decisive proofs. Whoever turns towards it and its knowledge becomes one of those who know the truth, and that knowledge obliges them to act on what Allah loves. At-Tabari and al-Qurtubi draw the same practical line in fewer words: so hold fast to it, and act on what is in it. Al-Baghawi keeps only the first half: hold fast to it.",
            "bn": "আল-হাক্ক, সত্য। শব্দটি কেন খাটে, সা'দী তা বুঝিয়ে দেন: এর সংবাদগুলো সত্য, আদেশ-নিষেধগুলো ন্যায়সংগত, আর অকাট্য দলিল-প্রমাণ একে সমর্থন করে। যে এর দিকে আর এর জ্ঞানের দিকে মুখ ফেরায়, সে সত্য জানা মানুষদের একজন হয়ে যায়। আর সেই জ্ঞান তাকে আল্লাহ যা ভালোবাসেন তার উপর আমল করতে বাধ্য করে। তাবারী ও কুরতুবী একই কাজের কথা আরও অল্প কথায় বলেন: তাই একে আঁকড়ে ধরুন, আর এতে যা আছে তার উপর আমল করুন। বাগাভী শুধু প্রথম অংশটুকু রাখেন: একে আঁকড়ে ধরুন।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar both set the word against a charge: the truth, not as the idolaters say, that you bring it of your own accord. Al-Qurtubi and al-Baghawi also relay from Muqatil that the verse came down when the idolaters of Makka said Muhammad was producing the Qur'an himself. That occasion rests on Muqatil's word, given without a chain, and the article builds nothing on it. What stands without it is the verse's own claim about the source of what reached him: min rabbika, from your Lord.",
            "bn": "কুরতুবী ও মুয়াসসার দুজনেই শব্দটিকে একটি অভিযোগের বিপরীতে দাঁড় করান: এটি সত্য, মুশরিকরা যেমন বলে তেমন নয় যে আপনি এটা নিজের পক্ষ থেকে নিয়ে আসেন। কুরতুবী ও বাগাভী মুকাতিল থেকে এ-ও বর্ণনা করেন যে মক্কার মুশরিকরা যখন বলল মুহাম্মাদ ﷺ কুরআন নিজেই বানাচ্ছেন, তখন আয়াতটি নাযিল হয়। এই প্রেক্ষাপট মুকাতিলের কথার উপর দাঁড়িয়ে, কোনো সনদ ছাড়া। তাই এ লেখা এর উপর কিছু গড়ে না। প্রেক্ষাপট ছাড়াও আয়াতের নিজের দাবিটি টিকে থাকে, যা তাঁর কাছে পৌঁছেছে তার উৎস নিয়ে: মির রাব্বিকা, আপনার রবের পক্ষ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Refuse, Then the Proofs",
          "bn": "অধিকাংশের অস্বীকার, তারপর প্রমাণ"
        },
        "p": [
          {
            "en": "Wa-lakinna akthara n-nasi la yu'minun: but most people do not believe. At-Tabari narrows it to most of the idolaters among the Prophet's people, who would not affirm the truth sent down to him or acknowledge the Qur'an. As-Sa'di names two roads to that refusal: ignorance, turning away and not caring, or else stubbornness and wrongdoing. That, he says, is why most people draw no benefit from the Qur'an: the cause that would bring benefit is missing in them. Ma'arif al-Qur'an points to their lack of concern and reflection.",
            "bn": "ওয়া লাকিন্না আকসারান নাসি লা ইউ'মিনূন: কিন্তু অধিকাংশ মানুষ ঈমান আনে না। তাবারী একে সীমিত করেন নবী ﷺ-এর কওমের অধিকাংশ মুশরিকের মধ্যে, যারা তাঁর প্রতি নাযিল হওয়া সত্যকে সত্য বলে মানত না, কুরআনকেও স্বীকার করত না। সা'দী এই অস্বীকারের দুটি পথের কথা বলেন। একটি অজ্ঞতা, মুখ ফিরিয়ে নেওয়া আর গুরুত্ব না দেওয়া। অন্যটি জেদ আর জুলুম। তাঁর মতে এ কারণেই অধিকাংশ মানুষ কুরআন থেকে উপকৃত হয় না, কারণ উপকার পাওয়ার যে কারণ দরকার, তা তাদের মধ্যে নেই। মাআরিফুল কুরআন দায়ী করে তাদের উদাসীনতা আর চিন্তাভাবনার অভাবকে।"
          },
          {
            "en": "Ibn Kathir sets the clause beside 12:103, and most people will not believe, however eagerly you wish it, and says they do not believe despite all this explanation and clarity, because of the discord, stubbornness and hypocrisy in them. These words describe the people the verse speaks about. They are not a test for any reader to apply to a neighbour, and the verse licenses nothing against any living person or community. Al-Baghawi notes what comes next: having answered their charge, Allah sets out the proofs of His lordship, beginning with the heavens raised without pillars (13:2).",
            "bn": "ইবন কাসীর বাক্যটিকে ১২:১০৩ আয়াতের পাশে রাখেন: আপনি যতই চান, অধিকাংশ মানুষ ঈমান আনবে না। তিনি বলেন, এত ব্যাখ্যা আর এত স্পষ্টতার পরও তারা ঈমান আনে না, কারণ তাদের মধ্যে আছে বিরোধ, জেদ আর মুনাফিকি। এ কথাগুলো আয়াত যাদের কথা বলছে, তাদের বর্ণনা। এগুলো এমন কোনো মাপকাঠি নয়, যা কোনো পাঠক তার প্রতিবেশীর উপর খাটাবে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কোনো কিছুর অনুমতি দেয় না। বাগাভী জানান পরে কী আসে: তাদের অভিযোগের জবাব দেওয়ার পর আল্লাহ তাঁর রবুবিয়্যাতের প্রমাণ তুলে ধরেন, শুরু করেন খুঁটি ছাড়া উঁচু করা আকাশ দিয়ে (১৩:২)।"
          },
          {
            "en": "The spread earth and the neighbouring plots follow in 13:3 and 13:4, and the hurried demand for punishment and the prostration of all in the heavens and earth come later, in 13:6 and 13:15. The order is worth keeping in view: a claim of truth, an honest count of those who refuse it, and only then the evidence, laid out for anyone who reflects. The few who believe have no cause for pride, and the reader troubled by the many has no cause for despair.",
            "bn": "বিছিয়ে দেওয়া জমিন আর পাশাপাশি ভূখণ্ডের নিদর্শন আসে ১৩:৩ ও ১৩:৪ আয়াতে। শাস্তির জন্য তাড়াহুড়ার দাবি আর আকাশ ও জমিনের সবকিছুর সিজদার কথা আসে আরও পরে, ১৩:৬ ও ১৩:১৫ আয়াতে। ক্রমটা মনে রাখার মতো। আগে সত্যের দাবি, তারপর যারা মানে না তাদের সৎ হিসাব, আর তারপরই চিন্তাশীলদের সামনে প্রমাণ। যে অল্প কজন ঈমান আনে, তাদের অহংকারের কারণ নেই। আর বহুজনের অবস্থা দেখে যে পাঠক বিচলিত, তাঁর হতাশ হওয়ারও কারণ নেই।"
          }
        ]
      }
    ]
  },
  "13:2": {
    "sections": [
      {
        "h": {
          "en": "Who Stands Behind the Book",
          "bn": "এই কিতাব যাঁর কাছ থেকে"
        },
        "p": [
          {
            "en": "Surat ar-Ra'd has just said that what was sent down to the Prophet ﷺ is the truth, and that most people do not believe it (13:1). The very next word is the name Allah. Al-Qurtubi explains the join: once He had made clear that the Qur'an is true, He made clear that its Sender has perfect power, so look at what He has made and you will know how complete that power is. The claim was about a Book. The evidence brought for it is the sky.",
            "bn": "সূরা রা'দ এইমাত্র বলেছে, নবী ﷺ-এর কাছে যা নাজিল হয়েছে তা সত্য, অথচ বেশিরভাগ মানুষ তা মানে না (১৩:১)। ঠিক পরের শব্দটিই আল্লাহর নাম। কুরতুবী এই যোগসূত্র বুঝিয়ে দেন। কুরআন যে সত্য, তা স্পষ্ট করার পর আল্লাহ স্পষ্ট করলেন, যিনি তা নাজিল করেছেন তাঁর ক্ষমতা নিখুঁত। তাই তাঁর সৃষ্টির দিকে তাকাও, তাহলেই বুঝবে সে ক্ষমতা কত পূর্ণ। দাবি ছিল কিতাব নিয়ে, আর তার প্রমাণ হিসেবে সামনে আনা হলো আকাশ।"
          },
          {
            "en": "The verse's 26 words fall into two halves. The first says what He did: He raised the heavens, rose over the Throne, and put the sun and the moon to service. The second says what He does, and why: He arranges the matter, He details the signs, so that you may be certain of meeting your Lord. As-Sa'di hears creation and command joined in that second half, and he takes the whole verse as showing that He alone creates and arranges, and so worship belongs to Him alone.",
            "bn": "আয়াতের ২৬টি শব্দ দুই ভাগে পড়া যায়। প্রথম ভাগে আছে তিনি কী করেছেন: আকাশ উঁচু করেছেন, আরশের উপর সমুন্নত হয়েছেন, সূর্য আর চাঁদকে কাজে লাগিয়েছেন। দ্বিতীয় ভাগে আছে তিনি কী করেন, আর কেন করেন: সব বিষয় পরিচালনা করেন, নিদর্শনগুলো খুলে বলেন, যাতে রবের সঙ্গে সাক্ষাতের ব্যাপারে তোমাদের একিন হয়। সা'দী এই দ্বিতীয় ভাগে সৃষ্টি আর হুকুমকে একসঙ্গে পান। তাঁর কাছে গোটা আয়াতের কথা হলো, সৃষ্টি ও পরিচালনা যাঁর একার, ইবাদতও শুধু তাঁরই প্রাপ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "No Further Than the Words",
          "bn": "আয়াত যতটুকু বলেছে, ততটুকুই"
        },
        "p": [
          {
            "en": "Bi-ghayri 'amadin tarawnaha: without pillars that you see. At-Tabari explains 'amad as columns, what a building is propped on. Whether there are no pillars at all, or pillars nobody sees, is a real disagreement, and its grammar and its names are set out in the reflection on 31:10. At this verse Ibn Kathir settles for none at all, as what suits the context. He points to 22:65, where Allah holds back the sky from falling on the earth except by His leave, and calls it the more complete display of power. Al-Baghawi also calls it the sounder view: no prop beneath the heavens, no hanger above them.",
            "bn": "বিগাইরি আমাদিন তারাওনাহা: তোমরা দেখতে পাও এমন খুঁটি ছাড়া। তাবারী বলেন, আমাদ মানে থাম, যার উপর ভর দিয়ে দালান দাঁড়ায়। একেবারেই কোনো খুঁটি নেই, নাকি আছে কিন্তু কেউ দেখে না, এ নিয়ে সত্যিকারের মতভেদ আছে। তার ব্যাকরণ আর দুই পক্ষের নাম ৩১:১০ আয়াতের আলোচনায় দেওয়া আছে। এই আয়াতে এসে ইবন কাসীর রায় দেন, কোনো খুঁটিই নেই। প্রসঙ্গের সঙ্গে এটিই মানায় বলে তিনি মনে করেন। তিনি ২২:৬৫ আয়াত দেখান, যেখানে আল্লাহ আকাশকে ধরে রাখেন, যাতে তাঁর অনুমতি ছাড়া তা জমিনে না পড়ে। তাঁর মতে, এতেই কুদরতের প্রকাশ বেশি পূর্ণ। বাগাভীও এই মতকে বেশি সঠিক বলেন: আকাশের নিচে কোনো ঠেকনা নেই, উপরে কোনো ঝুলনও নেই।"
          },
          {
            "en": "At-Tabari lists both views with their reports, then declines to go past the wording. The soundest thing to say, he writes, is what Allah said: they are raised without pillars that we see. No report says otherwise, and there is no proof for any other statement that we would be bound to accept. Al-Qurtubi relates from az-Zajjaj a way to put the other view: if there are pillars, it can be said that they are His power, by which He holds the heavens and the earth, and which we do not see. Nothing is settled between them here.",
            "bn": "তাবারী দুই মতই বর্ণনাসহ তুলে ধরেন, তারপর আয়াতের শব্দের বাইরে এক পা-ও যেতে রাজি হন না। তাঁর ভাষায়, সবচেয়ে সঠিক হলো আল্লাহ যা বলেছেন তা-ই বলা: আকাশ উঁচু করা হয়েছে এমন খুঁটি ছাড়া, যা আমরা দেখি। এর বাইরে কোনো বর্ণনা নেই, মেনে নিতেই হবে এমন কোনো দলিলও নেই। অন্য মতটি কীভাবে বলা যায়, কুরতুবী তা আনেন যাজ্জাজ থেকে: খুঁটি যদি থাকেই, তবে বলা যায়, সে খুঁটি আল্লাহর কুদরত। তা দিয়েই তিনি আকাশ ও জমিন ধরে রাখেন, আর তা আমাদের চোখে পড়ে না। এখানে কোনো মতের পক্ষে রায় দেওয়া হচ্ছে না।"
          },
          {
            "en": "Thumma stawa 'ala l-'arsh: then He rose over the Throne. At-Tabari says that He rose above it; the Muyassar and as-Sa'di say, in a way that befits His majesty; and Ibn Kathir says the words are passed on as they came. The same clause stands in 7:54 and 10:3, and what the commentators say about it is gathered in the reflections on those two verses. Nothing is added to it here.",
            "bn": "সুম্মাসতাওয়া আলাল আরশ: তারপর তিনি আরশের উপর সমুন্নত হলেন। তাবারী বলেন, তিনি এর উপর সমুন্নত হলেন। মুয়াসসার ও সা'দী বলেন, এমনভাবে, যা তাঁর মহিমার উপযুক্ত। ইবন কাসীর বলেন, কথাটি যেভাবে এসেছে সেভাবেই বর্ণনা করা হয়। একই বাক্য আছে ৭:৫৪ ও ১০:৩ আয়াতে, আর তাফসীরকারেরা এ নিয়ে যা বলেছেন তা ওই দুই আয়াতের আলোচনায় একসঙ্গে রাখা আছে। এখানে নতুন কিছু যোগ করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Harnessed for Our Good",
          "bn": "আমাদের উপকারে নিয়োজিত"
        },
        "p": [
          {
            "en": "Wa sakhkhara sh-shamsa wa-l-qamar: and He subjected the sun and the moon. At-Tabari keeps the purpose in view. He made them run in the sky and put them to service for the good of His creatures, so that by their running people would know the number of the years and the reckoning, and would tell night from day. As-Sa'di widens the circle of those who gain: it is for the good of the servants, and of their livestock and their fruits.",
            "bn": "ওয়া সাখখারাশ শামসা ওয়াল কামার: আর তিনি সূর্য ও চাঁদকে কাজে নিয়োজিত করেছেন। তাবারী উদ্দেশ্যটা সামনে রাখেন। আল্লাহ এ দুটিকে আকাশে চালিয়েছেন, সৃষ্টির কল্যাণে নিয়োজিত করেছেন, যাতে এদের চলা দেখে মানুষ বছরের সংখ্যা আর হিসাব জানতে পারে, রাত থেকে দিনকে আলাদা করতে পারে। উপকার কারা পায়, সা'দী সেই গণ্ডি আরও বড় করেন: বান্দারা তো বটেই, তাদের গবাদি পশু আর ফলফসলও।"
          },
          {
            "en": "Al-Baghawi draws out the other side of the same verb: the two are maqhuran, mastered, and they run as Allah wills. Al-Qurtubi makes it a rule: every created thing is subject to the Creator. Ibn Kathir explains why these two are named. They are the most visible of the moving lights, so if they are in service, the others are all the more so. He cites 41:37, which forbids prostrating to the sun or the moon and commands prostrating to Allah, who created them.",
            "bn": "একই ক্রিয়ার আরেকটা দিক ধরিয়ে দেন বাগাভী: এ দুটি মাকহূর, অর্থাৎ বশীভূত, আল্লাহ যেমন চান তেমনই চলে। কুরতুবী একে সাধারণ নিয়ম বানিয়ে বলেন, প্রতিটি সৃষ্টিই স্রষ্টার অধীন। বিশেষ করে এ দুটির নাম কেন এল, ইবন কাসীর তা বোঝান। চলমান আলোগুলোর মধ্যে এ দুটিই সবচেয়ে বেশি চোখে পড়ে। এরাই যখন কাজে নিয়োজিত, বাকিরা তো আরও বেশি। তিনি ৪১:৩৭ আয়াত আনেন, যেখানে সূর্য বা চাঁদকে সিজদা করতে নিষেধ করা হয়েছে, আর সিজদা করতে বলা হয়েছে আল্লাহকে, যিনি এদের সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Answers to Until When",
          "bn": "কত দিন চলবে: তিন উত্তর"
        },
        "p": [
          {
            "en": "Kullun yajri li-ajalin musamma: each runs to a named term. Most of the commentaries consulted here take the term as the end of this world. At-Tabari says it is a known time, lasting until this world passes away and the Resurrection stands, when the sun is folded up. Mujahid's whole answer is one word, ad-dunya, this world. Al-Baghawi and al-Qurtubi say the same. As-Sa'di describes the run itself, an ordered course with no slackening and no fatigue, until Allah folds up this world and moves its people to the next, the home that lasts.",
            "bn": "কুল্লুই ইয়াজরী লি-আজালিম মুসাম্মা: প্রত্যেকে চলছে এক নির্ধারিত মেয়াদের দিকে। এখানে দেখা বেশিরভাগ তাফসীর এই মেয়াদ বলতে দুনিয়ার শেষ বোঝে। তাবারী বলেন, এ এক জানা সময়। দুনিয়া শেষ হয়ে কিয়ামত কায়েম হওয়া পর্যন্ত তা চলবে, আর তখন সূর্যকে গুটিয়ে নেওয়া হবে। মুজাহিদের পুরো উত্তর এক শব্দের: আদ-দুনিয়া, এই দুনিয়া। বাগাভী আর কুরতুবীও একই কথা বলেন। সা'দী চলাটারও বর্ণনা দেন: সুশৃঙ্খল গতি, তাতে ঢিলেমি নেই, ক্লান্তিও নেই। এভাবেই চলবে, যতক্ষণ না আল্লাহ এই জগৎ গুটিয়ে মানুষকে নিয়ে যান আখিরাতে, যে ঘর স্থায়ী।"
          },
          {
            "en": "A second answer al-Qurtubi gives from Ibn 'Abbas, and al-Baghawi carries it too: the term means their degrees and stations, which they reach and do not pass beyond. A third, which al-Qurtubi gives without a name, is that the moon crosses its course in a month and the sun in a year. Ma'arif al-Qur'an sets this beside the end of the world and allows either. Ibn Kathir also relates a view about their resting place, taken up at 36:38. The running is described there, at 39:5 and at 55:5. No answer is preferred here. The three above agree on this: the limit was named for the runners, not by them.",
            "bn": "দ্বিতীয় উত্তরটি কুরতুবী আনেন ইবন আব্বাস থেকে, বাগাভীর তাফসীরেও তা আছে: মেয়াদ মানে এদের স্তর আর মনজিল, যে পর্যন্ত এরা পৌঁছায় কিন্তু পেরিয়ে যায় না। তৃতীয় উত্তর কুরতুবী আনেন কারও নাম না নিয়ে: চাঁদ তার পথ পাড়ি দেয় এক মাসে, সূর্য এক বছরে। মাআরিফুল কুরআন একে দুনিয়ার শেষ হওয়ার মতটির পাশে রাখে আর দুটোরই অবকাশ দেয়। ইবন কাসীর এদের থামার জায়গা নিয়েও একটি মত উল্লেখ করেন, সে কথা আছে ৩৬:৩৮ আয়াতের আলোচনায়। চলার বর্ণনা আছে সেখানে, আর ৩৯:৫ ও ৫৫:৫ আয়াতের আলোচনায়। এখানে কোনো উত্তরকে এগিয়ে রাখা হচ্ছে না। তবে উপরের তিনটি উত্তরই এক জায়গায় মেলে: সীমাটা এদের জন্য ঠিক করে দেওয়া হয়েছে। এরা নিজেরা তা ঠিক করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifting Stumbles, Easing Distress",
          "bn": "হোঁচট থেকে তোলা, কষ্ট সরানো"
        },
        "p": [
          {
            "en": "Yudabbiru l-amr: He arranges the matter. Mujahid's short gloss on this is set out at 10:3, and the command's descent from heaven to earth at 32:5. At-Tabari dwells on who does the arranging: He who raised the heavens without pillars that you see decides the affairs of this world and the next, all of them, and arranges all of it alone, with no partner, no backer and no helper. Al-Qurtubi puts it briefly: He turns the matter as He wills.",
            "bn": "ইউদাব্বিরুল আমর: তিনি সব বিষয় পরিচালনা করেন। এ নিয়ে মুজাহিদের ছোট্ট ব্যাখ্যাটি আছে ১০:৩ আয়াতের আলোচনায়, আর আসমান থেকে জমিনে হুকুম নেমে আসার কথা ৩২:৫ আয়াতে। কে পরিচালনা করছেন, তাবারী এখানে সেদিকেই তাকান। যিনি দৃশ্যমান খুঁটি ছাড়া আকাশ উঁচু করেছেন, দুনিয়া ও আখিরাতের সব বিষয়ের ফয়সালা তিনিই করেন। পরিচালনাও করেন একা। তাঁর কোনো শরিক নেই, পৃষ্ঠপোষক নেই, সাহায্যকারীও নেই। কুরতুবী অল্প কথায় বলেন: তিনি যেভাবে চান, সেভাবেই তা ঘুরিয়ে চালান।"
          },
          {
            "en": "As-Sa'di fills the word matter with things a person can recognise. He creates and provides, makes rich and makes poor, raises some peoples and lowers others, gives honour and takes it away. He lifts people up from their stumbles and relieves their distress. The list starts with the running of the upper world and the lower, and arrives at one person's fall and one person's grief.",
            "bn": "বিষয় শব্দটিকে সা'দী ভরে দেন এমন সব জিনিস দিয়ে, যা মানুষ নিজের জীবনে চেনে। তিনি সৃষ্টি করেন, রিযিক দেন। কাউকে ধনী করেন, কাউকে অভাবী। কোনো জাতিকে ওঠান, কোনো জাতিকে নামান। সম্মান দেন, আবার কেড়েও নেন। হোঁচট খাওয়া মানুষকে তিনি টেনে তোলেন, বিপদগ্রস্তের কষ্ট দূর করেন। তালিকার শুরু ঊর্ধ্বজগৎ আর নিম্নজগতের পরিচালনা দিয়ে, আর তা এসে পৌঁছায় একজন মানুষের পড়ে যাওয়া আর একজন মানুষের দুঃখ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Else Built Your House",
          "bn": "আপনার ঘর আর কে কে বানাল"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an turns the clause toward the person proud of good planning. You need to build a house. The architect, the builder and the finisher answer your call, hundreds of people offering their trade. The materials already lie stacked in stores and shops. Was it within your power, it asks, by the force of your money or your measures, to gather all these things and to commission all these people into your service? Not even the mightiest government, it adds, could set up such a system by force of law.",
            "bn": "নিজের পরিকল্পনা নিয়ে যে গর্ব করে, মাআরিফুল কুরআন এই বাক্যটি ঘুরিয়ে ধরে তার দিকে। ধরুন, আপনি বাড়ি বানাবেন। স্থপতি, রাজমিস্ত্রি আর শেষ কাজের কারিগর আপনার ডাকে হাজির, শত শত মানুষ নিজের পেশা নিয়ে তৈরি। মালপত্রও আগে থেকেই দোকানে আর গুদামে সাজানো। তাফসীরটি প্রশ্ন করে, টাকার জোরে বা নিজের ব্যবস্থাপনায় এত কিছু এক জায়গায় আনা আর এত মানুষকে নিজের কাজে লাগানো কি আপনার সাধ্যে ছিল? তার কথায়, সবচেয়ে শক্তিশালী সরকারও আইনের জোরে এমন ব্যবস্থা দাঁড় করাতে পারে না।"
          },
          {
            "en": "Its conclusion is measured. Human plans do not create anything in the real sense, it says; what they amount to is learning how to make the best use of what Allah has created. That leaves planning its place and takes away only the boast. The same question can be put to a loaf of bread. It has passed through a field, rain, a mill, a driver and a shopkeeper, and whoever bought it arranged almost none of that. Plan the work well, then say whose arranging carried it.",
            "bn": "তার সিদ্ধান্তটা মাপা। মানুষের পরিকল্পনা প্রকৃত অর্থে কিছুই সৃষ্টি করে না। আল্লাহ যা সৃষ্টি করেছেন, তা সবচেয়ে ভালোভাবে কাজে লাগাতে শেখা, পরিকল্পনার দৌড় এটুকুই। তাতে পরিকল্পনার জায়গা থেকে যায়, যায় শুধু বড়াইটুকু। একটা রুটি নিয়েও একই প্রশ্ন করা যায়। সেটা পেরিয়ে এসেছে খেত, বৃষ্টি, আটার কল, গাড়িচালক আর দোকানদারের হাত। যে কিনেছে, এর প্রায় কিছুই সে জোগাড় করেনি। কাজের পরিকল্পনা ভালো করেই করুন, তারপর মুখে বলুন, কার ব্যবস্থাপনায় তা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Recited, Signs Seen",
          "bn": "পড়ার আয়াত, দেখার আয়াত"
        },
        "p": [
          {
            "en": "Yufassilu l-ayat: He details the signs. Which signs? At-Tabari takes them as the verses of the Book: your Lord sets out the verses of His Book for you and makes them clear, as an argument put before you. Ibn Kathir takes them as the signs and indications which show that there is no god but He, and that He will repeat creation when He wills as He began it. The Muyassar is close to him, the signs that point to His power and His oneness, and al-Baghawi says simply that He makes the proofs plain.",
            "bn": "ইউফাসসিলুল আয়াত: তিনি আয়াতগুলো খুলে খুলে বলেন। কোন আয়াত? তাবারী বোঝেন কিতাবের আয়াত: তোমাদের রব তাঁর কিতাবের আয়াতগুলো তোমাদের জন্য খুলে বলেন, স্পষ্ট করেন, তোমাদের সামনে যুক্তি হিসেবে তুলে ধরেন। ইবন কাসীর বোঝেন সেই নিদর্শন আর প্রমাণ, যা দেখায় তিনি ছাড়া কোনো ইলাহ নেই, আর তিনি চাইলে সৃষ্টিকে আবার ফিরিয়ে আনবেন, যেভাবে শুরু করেছিলেন। মুয়াসসার তাঁর কাছাকাছি: তাঁর কুদরত আর একত্বের দিকে ইশারা করা নিদর্শন। বাগাভী শুধু বলেন, তিনি প্রমাণগুলো স্পষ্ট করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an allows both: the verses sent down in detail and explained through the Prophet ﷺ, and the signs spread through the heavens, the earth and human beings themselves. As-Sa'di holds the two together, naming the signs of the horizons and the verses of the Qur'an side by side. He describes the detailing as well: Books sent down to the messengers, and the laws, commands and prohibitions people need laid out, explained and told apart. A listener who heard 13:1 and then looked up has already met both kinds.",
            "bn": "মাআরিফুল কুরআন দুটোরই অবকাশ রাখে: একদিকে বিস্তারিত নাজিল হওয়া আয়াত, যা নবী ﷺ-এর মাধ্যমে ব্যাখ্যা করা হয়েছে, অন্যদিকে আকাশে, জমিনে আর মানুষের নিজের ভেতরে ছড়িয়ে থাকা নিদর্শন। সা'দী দুটোকে একসঙ্গেই ধরেন, দিগন্তের নিদর্শন আর কুরআনের আয়াতের নাম নেন পাশাপাশি। খুলে বলাটা কেমন, তা-ও তিনি বর্ণনা করেন: রাসূলদের কাছে কিতাব নাজিল করা, আর মানুষের যে বিধান, আদেশ ও নিষেধ দরকার, সেগুলো বুঝিয়ে আলাদা আলাদা করে দেওয়া। যে ১৩:১ শুনে তারপর উপরে তাকিয়েছে, দুই ধরনের আয়াতের সঙ্গেই তার দেখা হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Whole Verse Leads",
          "bn": "গোটা আয়াত যেখানে নিয়ে যায়"
        },
        "p": [
          {
            "en": "La'allakum bi-liqa'i rabbikum tuqinun: so that you may be certain of meeting your Lord. Al-Qurtubi gives the step from sky to meeting in one line: whoever has power over these things has power to bring back, and that is why He said this. Ma'arif al-Qur'an adds a second step. Once a person sees that raising the dead is within His power, and hears of it from one who never in his life said anything but the truth, no room for doubt is left. The people who still object are heard from at 13:5.",
            "bn": "লা'আল্লাকুম বিলিকায়ি রাব্বিকুম তূকিনূন: যাতে তোমাদের রবের সঙ্গে সাক্ষাতের ব্যাপারে তোমরা নিশ্চিত হতে পারো। আকাশ থেকে এই সাক্ষাৎ পর্যন্ত পথটা কুরতুবী এক লাইনে দেখিয়ে দেন: এসবের ক্ষমতা যাঁর আছে, ফিরিয়ে আনার ক্ষমতাও তাঁর আছে, এ কারণেই তিনি কথাটি বলেছেন। মাআরিফুল কুরআন আরেকটা ধাপ যোগ করে। মানুষ যখন বোঝে মৃতকে জীবিত করা আল্লাহর ক্ষমতার ভেতরে, আর সেই খবর পায় এমন একজনের কাছে, যিনি সারা জীবনে সত্য ছাড়া কিছু বলেননি, তখন সন্দেহের আর জায়গা থাকে না। তবু যারা আপত্তি তোলে, তাদের কথা আসবে ১৩:৫ আয়াতে।"
          },
          {
            "en": "As-Sa'di gives two reasons why certainty should follow. Many proofs, clear and plainly set out, are among the causes of certainty in all matters of faith, and above all in the great ones, such as rising from the graves. And Allah is wise. He does not create people for nothing or leave them without purpose. Just as He sent His messengers and His Books to command and forbid, so He must bring people to a home where His recompense is given, the best of rewards for those who did good, and for those who did evil, what their evil earned.",
            "bn": "একিন কেন আসা উচিত, সা'দী তার দুটি কারণ দেন। প্রথমত, প্রমাণ যখন অনেক আর স্পষ্ট, তখন তা ঈমানের সব বিষয়েই একিন জন্মানোর এক কারণ হয়ে দাঁড়ায়। বিশেষ করে বড় বিষয়গুলোতে, যেমন কবর থেকে ওঠা। দ্বিতীয়ত, আল্লাহ হিকমতওয়ালা। তিনি মানুষকে অকারণে সৃষ্টি করেন না, উদ্দেশ্যহীন ছেড়েও দেন না। আদেশ-নিষেধ দিতে তিনি যেমন রাসূল আর কিতাব পাঠিয়েছেন, তেমনি মানুষকে অবশ্যই এমন এক ঘরে নেবেন, যেখানে তাঁর প্রতিদান মিলবে। যারা ভালো করেছে তাদের জন্য সবচেয়ে সুন্দর পুরস্কার, আর যারা মন্দ করেছে তাদের জন্য সেই মন্দেরই ফল।"
          },
          {
            "en": "Qatada, in at-Tabari, joins the Book to the same aim: Allah sent down His Book and sent His messengers only so that we would believe in His promise and be certain of meeting Him. At-Tabari himself says what this certainty does in a person. They accept His promise and His warning as true, they turn away from worshipping idols, and they make their worship purely His. So certainty shows in what a person stops doing, and in whom they do the rest for.",
            "bn": "তাবারীর বর্ণনায় কাতাদা কিতাবকেও এই একই লক্ষ্যের সঙ্গে জুড়ে দেন: আল্লাহ তাঁর কিতাব নাজিল করেছেন আর রাসূলদের পাঠিয়েছেন শুধু এ জন্য যে আমরা তাঁর ওয়াদায় ঈমান আনব আর তাঁর সঙ্গে সাক্ষাতের ব্যাপারে নিশ্চিত হব। এই একিন মানুষের ভেতরে কী করে, তাবারী নিজেই তা বলেন। মানুষ তাঁর ওয়াদা আর সতর্কবাণীকে সত্য বলে মেনে নেয়, মূর্তিপূজা থেকে সরে আসে, আর ইবাদতকে শুধু তাঁর জন্য খাঁটি করে। একিন তাই ধরা পড়ে মানুষ কী ছেড়ে দিল তাতে, আর বাকিটা কার জন্য করে তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward an Appointment",
          "bn": "এক সাক্ষাতের দিকে জীবন"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith with its grading to this verse, so none is quoted. The verse's own order is practice enough for an evening. Look up and say what is there: raised, and no pillar in sight. Notice which light is leaving and which is arriving, and remember that each has a term. Then name one matter of your own that you cannot arrange, and ask the One who arranges the matter for it, in your own words.",
            "bn": "এখানে দেখা কোনো তাফসীরই এই আয়াতের সঙ্গে মান উল্লেখ করে কোনো হাদিস আনেনি, তাই কোনো হাদিস উদ্ধৃত করা হলো না। এক সন্ধ্যার আমলের জন্য আয়াতের নিজের ক্রমটুকুই যথেষ্ট। উপরে তাকিয়ে যা দেখছেন তা বলুন: উঁচু করা আকাশ, খুঁটি চোখে পড়ে না। খেয়াল করুন কোন আলো বিদায় নিচ্ছে, কোনটা আসছে, আর মনে রাখুন, প্রত্যেকেরই মেয়াদ আছে। তারপর নিজের এমন একটা বিষয়ের নাম নিন, যা সামলানো আপনার সাধ্যে নেই। যিনি সব বিষয় পরিচালনা করেন, তাঁর কাছে নিজের ভাষায় তা চান।"
          },
          {
            "en": "Then stay with the last clause. The sun's term is named, and so is a person's, and what waits at the end of a person's is a meeting. The verse says with whom: rabbikum, your Lord, who has been providing for you and relieving you all along. If I were certain of that, which apology would I make today, which debt would I settle, which prayer would I stop delaying? The verse laid out its reasons for certainty before it asked for any.",
            "bn": "এরপর শেষ বাক্যটার সঙ্গে একটু থাকুন। সূর্যের মেয়াদ ঠিক করা, মানুষের মেয়াদও। আর মানুষের মেয়াদের শেষে অপেক্ষা করছে এক সাক্ষাৎ। কার সঙ্গে, আয়াত তা-ও বলে: রাব্বিকুম, তোমাদের রব, যিনি এত দিন ধরে রিযিক দিয়ে আসছেন, কষ্ট দূর করে আসছেন। এ ব্যাপারে নিশ্চিত হলে আজ আমি কার কাছে মাফ চাইতাম, কোন ঋণ শোধ করতাম, কোন নামাজে আর দেরি করতাম না? একিন চাওয়ার আগেই আয়াত তার কারণগুলো সামনে রেখেছে।"
          }
        ]
      }
    ]
  },
  "13:3": {
    "sections": [
      {
        "h": {
          "en": "From the Sky to the Ground",
          "bn": "আকাশ থেকে মাটিতে"
        },
        "p": [
          {
            "en": "Surat ar-Ra'd opens with a claim and then turns to its evidence. 13:1 says that what was sent down to the Prophet ﷺ is the truth, though most people do not believe. 13:2 looks up: heavens raised without pillars that you see, the sun and moon made to run for a named term, and signs set out in detail so that you may be certain of meeting your Lord. 13:3 then comes down to the ground. Ibn Kathir marks the move: having mentioned the upper world, Allah began to set out His power, wisdom and exact making in the lower one.",
            "bn": "সূরা রা'দ শুরু হয় একটা দাবি দিয়ে, তারপর আসে তার প্রমাণ। ১৩:১ বলে, নবী ﷺ-এর কাছে যা নাজিল হয়েছে, তা সত্য, যদিও বেশিরভাগ মানুষ ঈমান আনে না। ১৩:২ চোখ তোলে উপরের দিকে: দৃশ্যমান খুঁটি ছাড়া আকাশ উঁচু করা হয়েছে, সূর্য আর চাঁদ নির্দিষ্ট মেয়াদ পর্যন্ত চলছে, আর নিদর্শনগুলো খুলে খুলে বলা হচ্ছে, যাতে রবের সঙ্গে সাক্ষাতের ব্যাপারে আপনার দৃঢ় বিশ্বাস জন্মায়। ১৩:৩ এরপর নেমে আসে মাটিতে। ইবন কাসীর এই মোড়টা ধরিয়ে দেন: ঊর্ধ্বজগতের কথা বলার পর আল্লাহ নিম্নজগতে নিজের কুদরত, হিকমত আর নিখুঁত গড়নের কথা বলতে শুরু করলেন।"
          },
          {
            "en": "Al-Qurtubi says the same in fewer words: once the signs of the heavens had been made clear, the signs of the earth were. The verse opens wa-huwa alladhi, and it is He who, so the subject of 13:2 simply carries on; the One who raised the sky is the One who spread the ground. Five things follow in a single breath, then a closing condition: all of it is signs, but for a particular people, those who think. Ibn Kathir's English abridgement treats 13:3 and 13:4 as one passage; only what it says on 13:3 is used here.",
            "bn": "কুরতুবী একই কথা আরও সংক্ষেপে বলেন: আকাশের নিদর্শন স্পষ্ট করার পর জমিনের নিদর্শন স্পষ্ট করা হলো। আয়াত শুরু হয়েছে ওয়া হুওয়াল্লাযী দিয়ে, অর্থাৎ \"আর তিনিই সেই সত্তা, যিনি\"। মানে ১৩:২-এর কর্তাই এখানে কথা চালিয়ে যাচ্ছেন। যিনি আকাশ তুলেছেন, তিনিই মাটি বিছিয়েছেন। তারপর এক নিঃশ্বাসে পাঁচটি জিনিস, আর শেষে একটি শর্ত: এসবই নিদর্শন, তবে বিশেষ এক সম্প্রদায়ের জন্য, যারা চিন্তা করে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে ১৩:৩ ও ১৩:৪ একসঙ্গে আলোচিত হয়েছে। এখানে তার শুধু ১৩:৩-এর অংশটুকু নেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stretched in Length and Breadth",
          "bn": "দৈর্ঘ্যে-প্রস্থে বিছানো"
        },
        "p": [
          {
            "en": "Madda al-ard: He spread the earth. At-Tabari glosses it as Allah who stretched the earth out and laid it flat in length and breadth, basataha tulan wa 'ardan, and al-Qurtubi repeats the same phrase. Al-Baghawi needs a single word, basataha, He spread it. Ibn Kathir's wording is that He made it wide and extended in length and breadth. The Muyassar keeps the same description and adds its purpose in a clause: He made it wide and extended and prepared it for your livelihood.",
            "bn": "মাদ্দাল আরদ: তিনি জমিন বিছিয়েছেন। তাবারীর ব্যাখ্যায়, আল্লাহ জমিনকে টেনে প্রসারিত করেছেন এবং দৈর্ঘ্যে-প্রস্থে বিছিয়ে দিয়েছেন: বাসাতাহা তূলান ওয়া আরদান। কুরতুবীও হুবহু এই কথাটি বলেন। বাগাভীর লাগে একটিমাত্র শব্দ, বাসাতাহা, তিনি তা বিছিয়েছেন। ইবন কাসীরের ভাষায়, তিনি তাকে দৈর্ঘ্যে-প্রস্থে চওড়া ও বিস্তৃত করেছেন। মুয়াসসারও একই বর্ণনা রাখে, সঙ্গে জুড়ে দেয় উদ্দেশ্যটা: তিনি জমিনকে প্রশস্ত ও বিস্তৃত করেছেন, আর তোমাদের জীবিকার উপযোগী করে সাজিয়েছেন।"
          },
          {
            "en": "As-Sa'di reads the verb almost entirely as provision. He created it for His servants, he writes, widened it, placed blessing in it, made it a smooth bed for them, mahhadaha, and stored in it whatever serves their needs. In these commentaries the spreading is described first as a place made ready to be lived on, walked over and farmed. Two of the commentaries consulted here go further and say something about the earth's shape; they take opposite positions, and the next section gives both in their own words.",
            "bn": "সা'দী ক্রিয়াটিকে প্রায় পুরোপুরি রিযিকের দিক থেকে পড়েন। তাঁর ভাষায়, আল্লাহ জমিনকে বান্দাদের জন্য সৃষ্টি করেছেন, প্রশস্ত করেছেন, তাতে বরকত রেখেছেন, তাদের জন্য একে বিছানার মতো সমান করেছেন (মাহহাদাহা), আর তাদের যা কিছু প্রয়োজন, তা তার ভেতরে জমা রেখেছেন। এই তাফসীরগুলোতে বিছানোর কথাটা প্রথমে আসে বসবাসের উপযোগী করে সাজানো এক জায়গা হিসেবে, যার উপর হাঁটা যায়, চাষ করা যায়। এখানে দেখা তাফসীরগুলোর দুটি আরও এক ধাপ এগিয়ে জমিনের আকৃতি নিয়েও কথা বলে। দুটির অবস্থান পরস্পরবিরোধী। পরের অংশে দুটো মতই তাদের নিজেদের ভাষায় তুলে ধরা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Commentators on Shape",
          "bn": "আকৃতি নিয়ে দুই মুফাসসির"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches an issue, a mas'ala, to this verse. In it, he writes, is a refutation of whoever claimed that the earth is like a ball, and of other theories he lists, among them one he ascribes to Ibn ar-Rawandi about a rising body beneath the earth that balances it. What the Muslims and the People of the Book hold, he says, is that the earth stands still, at rest and spread out, and that its movement normally comes only through an earthquake that strikes it.",
            "bn": "কুরতুবী এই আয়াতের সঙ্গে একটি মাসআলা জুড়ে দেন। তাঁর মতে, যারা দাবি করে জমিন বলের মতো, এই আয়াতে তাদের খণ্ডন আছে। আরও কয়েকটি মতের কথা তুলে তিনি সেগুলোরও খণ্ডন করেন। তার একটি তিনি ইবনুর রাওয়ান্দীর নামে বলেন: জমিনের নিচে নাকি উপরের দিকে ঠেলে ওঠা এক বস্তু আছে, যা জমিনকে ভারসাম্যে ধরে রাখে। তিনি বলেন, মুসলিম ও আহলে কিতাবের মত হলো, জমিন স্থির, নিশ্চল ও বিছানো। সাধারণত তা নড়ে কেবল তখনই, যখন ভূমিকম্প আঘাত হানে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the same word the other way. Spreading, it says, does not contradict the earth's being round, because each part of something very large and round, looked at on its own, appears to be a spread-out surface, and the Qur'an addresses ordinary people in terms of how they see things. These are two named commentators holding opposite positions on one word. This article reports both and does not choose between them. What the verse asks of the one who hears it does not wait on that question.",
            "bn": "মাআরিফুল কুরআন একই শব্দকে পড়ে উল্টো দিক থেকে। তার বক্তব্য, বিছিয়ে দেওয়ার কথা জমিন গোল হওয়ার বিরোধী নয়। কারণ বিশাল কোনো গোল বস্তুর প্রতিটি অংশ আলাদা করে দেখলে বিছানো সমতলই মনে হয়, আর কুরআন সাধারণ মানুষের সঙ্গে কথা বলে তারা যেভাবে দেখে সেভাবে। তাহলে এখানে দুজন পরিচিত মুফাসসির একই শব্দ নিয়ে দুই বিপরীত অবস্থানে আছেন। এই লেখা দুটো মতই তুলে ধরছে, কোনোটির পক্ষ নিচ্ছে না। আয়াতটি শ্রোতার কাছে যা চায়, তার জন্য এই প্রশ্নের মীমাংসা পর্যন্ত অপেক্ষা করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pegs Driven Home, Water Set Running",
          "bn": "গেঁথে দেওয়া খুঁটি, বইয়ে দেওয়া পানি"
        },
        "p": [
          {
            "en": "Wa ja'ala fiha rawasiya: and He placed firm ones in it. At-Tabari explains rawasi as the plural of rasiya, the thing that stands fixed; Arabs say arsaytu al-watad fil-ard when a tent-peg is fixed in the ground, and he cites a line of verse about a peg a servant girl drove in with a stone. Al-Qurtubi gives the reason for the name: the earth is made steady by them. As-Sa'di adds that without them it would sway with its people, since, he says, it rests on a current of water and is steadied only by the mountains Allah made its pegs.",
            "bn": "ওয়া জা'আলা ফীহা রাওয়াসিয়া: আর তাতে তিনি স্থাপন করেছেন অটল জিনিস। তাবারী বলেন, রাওয়াসী হলো রাসিয়ার বহুবচন, যা নিজের জায়গায় স্থির থাকে। আরবরা মাটিতে তাঁবুর খুঁটি পুঁতে দিলে বলে আরসাইতুল ওয়াতাদা ফিল আরদ। এর সমর্থনে তিনি একটি কবিতার পঙ্‌ক্তি আনেন, যেখানে এক দাসী পাথর দিয়ে ঠুকে খুঁটি গেঁথেছে। কুরতুবী নামের কারণ বলেন: এগুলোর মাধ্যমেই জমিন স্থির থাকে। সা'দী যোগ করেন, পাহাড় না থাকলে জমিন তার বাসিন্দাদের নিয়ে দুলতে থাকত। তাঁর কথায়, জমিন রয়েছে পানির স্রোতের উপর, আর আল্লাহ যে পাহাড়গুলোকে তার খুঁটি বানিয়েছেন, সেগুলো ছাড়া তার কোনো স্থিরতা নেই।"
          },
          {
            "en": "Then wa anharan, and rivers. At-Tabari says only rivers of water; al-Qurtubi, waters running through the earth with benefits for creatures; the Muyassar, rivers for your drinking and your other needs. Ibn Kathir ties them to the next clause: He set rivers, streams and springs running to water the fruits of differing colours, shapes, tastes and scents. As-Sa'di says they water people, their animals and their fields, and that for this reason the verse moves on to fruit. Ma'arif al-Qur'an adds that the mountains hold water as snow on their peaks, which reaches the world as rivers and through wells.",
            "bn": "তারপর ওয়া আনহারান, আর নদী। তাবারী শুধু বলেন, পানির নদী। কুরতুবীর ভাষায়, জমিনের ভেতর দিয়ে বয়ে চলা পানি, যাতে সৃষ্টির উপকার আছে। মুয়াসসার বলে, তোমাদের পান করার ও অন্যান্য প্রয়োজনের নদী। ইবন কাসীর নদীকে পরের বাক্যের সঙ্গে জুড়ে দেন: তিনি নদী, নালা আর ঝরনা বইয়ে দিয়েছেন, যাতে নানা রঙের, নানা গড়নের, নানা স্বাদ ও ঘ্রাণের ফলমূল পানি পায়। সা'দী বলেন, নদী মানুষকে, তাদের পশুকে আর ক্ষেতকে পানি দেয়, আর এ কারণেই আয়াত এরপর ফলের কথায় যায়। মাআরিফুল কুরআন যোগ করে, পাহাড় তার চূড়ায় পানিকে বরফ করে জমিয়ে রাখে, আর সেই পানি নদী হয়ে ও কূপের মাধ্যমে দুনিয়ায় পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two of Every Fruit",
          "bn": "প্রতিটি ফলে দুই রকম"
        },
        "p": [
          {
            "en": "Wa min kulli ath-thamarati ja'ala fiha zawjayni ithnayn. At-Tabari first settles the grammar: min belongs to the second ja'ala, so the sense is that He made in the earth, of all the fruits, two mates. The Arabs, he says, call a pair zawjayn, and each of a male and a female is the zawj of the other, as 53:45 speaks of the two mates, the male and the female. He records that some took the phrase as two of every male and two of every female, four in all. His own reading is two kinds and two sorts.",
            "bn": "ওয়া মিন কুল্লিস সামারাতি জা'আলা ফীহা যাওজাইনিসনাইন। তাবারী প্রথমে ব্যাকরণটা মীমাংসা করেন: এখানকার মিন যুক্ত দ্বিতীয় জা'আলার সঙ্গে। তাই অর্থ দাঁড়ায়, তিনি জমিনে সব ফলের মধ্যে দুটি করে জোড় বানিয়েছেন। তিনি বলেন, আরবরা জোড়াকে যাওজাইন বলে, আর নর ও মাদির প্রত্যেকে অপরটির যাওজ, যেমন ৫৩:৪৫ দুই যাওজের কথা বলে: নর ও নারী। কেউ কেউ এর অর্থ করেছেন প্রতিটি নর থেকে দুটি আর প্রতিটি মাদি থেকে দুটি, মোট চারটি; তাবারী সেই মতও উল্লেখ করেন। তবে তাঁর নিজের ব্যাখ্যা: দুই প্রকার, দুই ধরন।"
          },
          {
            "en": "Most of the commentators consulted here give the two as kinds, and then name them. Al-Qurtubi quotes Abu 'Ubayda that zawj is one and can also be two, and records a view that the pairs are sorts such as sweet and sour, fresh and dry, white and black, small and large. Al-Baghawi has red and yellow, sweet and sour; the Muyassar has white and black, sweet and sour. Ibn Kathir gives two sorts from every form, and as-Sa'di two sorts of what the servants need.",
            "bn": "এখানে দেখা তাফসীরগুলোর বেশিরভাগ এই দুইকে প্রকার হিসেবে পড়ে, তারপর প্রকারগুলোর নাম বলে। কুরতুবী আবু উবায়দার কথা আনেন যে যাওজ একটিও হয়, আবার দুটিও হয়। তিনি একটি মতও উল্লেখ করেন: জোড়া মানে এমন ধরন, যেমন মিষ্টি ও টক, তাজা ও শুকনো, সাদা ও কালো, ছোট ও বড়। বাগাভীর কাছে তা লাল ও হলুদ, মিষ্টি ও টক। মুয়াসসারে সাদা ও কালো, মিষ্টি ও টক। ইবন কাসীর বলেন, প্রতিটি গড়ন থেকে দুই প্রকার। সা'দী বলেন, বান্দাদের যা দরকার, তার দুই প্রকার।"
          },
          {
            "en": "On one reading the commentators part ways. Al-Qurtubi reports al-Farra' as taking zawjayn here to mean male and female, and answers flatly that this is contrary to the text. Ma'arif al-Qur'an allows more room. It says the pairs may mean several kinds, of which two is the least, and that it is not unlikely that they refer to male and female, naming the date palm and the papaya, while adding that this has not been shown for all trees. Both positions stand here as their authors gave them.",
            "bn": "একটি ব্যাখ্যায় এসে মুফাসসিরদের পথ আলাদা হয়ে যায়। কুরতুবী জানান, ফাররা এখানে যাওজাইনের অর্থ করেছেন নর ও মাদি। কুরতুবীর সোজা জবাব: এটা আয়াতের পাঠের বিপরীত। মাআরিফুল কুরআন আরেকটু জায়গা রাখে। তার মতে জোড়া বলতে কয়েক প্রকারও বোঝাতে পারে, যার সর্বনিম্ন সংখ্যা দুই। আর নর ও মাদি বোঝানোও অসম্ভব নয়। উদাহরণ হিসেবে সেখানে খেজুর গাছ আর পেঁপের নাম আসে, তবে সঙ্গে এটাও বলা হয়, সব গাছের বেলায় তা এখনো প্রমাণিত হয়নি। দুটো মতই এখানে রইল, লেখকেরা যেভাবে বলেছেন ঠিক সেভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dark Drawn Over Light",
          "bn": "আলোর উপর আঁধারের চাদর"
        },
        "p": [
          {
            "en": "Yughshi al-layla an-nahar: He makes the night cover the day. At-Tabari explains that the night wraps the day and clothes it in its darkness, and the day the night in its light, and he gives Qatada's short gloss, He clothes the day with the night. Al-Baghawi reads it both ways as well, the Muyassar one way, the night covering the day with its darkness. Ibn Kathir notes that as one goes the other covers it, and draws a conclusion: Allah disposes of time just as He disposes of place and of those who dwell in it.",
            "bn": "ইউগশিল লাইলান নাহার: তিনি রাত দিয়ে দিনকে ঢেকে দেন। তাবারী বলেন, রাত দিনকে জড়িয়ে নিয়ে তাকে অন্ধকারের পোশাক পরায়, আর দিন রাতকে পরায় আলোর পোশাক। কাতাদার সংক্ষিপ্ত ব্যাখ্যাও তিনি আনেন: রাতকে দিনের পোশাক বানান। বাগাভীও দুই দিক থেকেই পড়েন। মুয়াসসার পড়ে এক দিক থেকে: রাত নিজের অন্ধকার দিয়ে দিনকে ঢেকে দেয়। ইবন কাসীর দেখান, একটি চলে গেলে অন্যটি এসে ঢেকে দেয়। তারপর টানেন একটি সিদ্ধান্ত: আল্লাহ স্থান আর তার বাসিন্দাদের যেমন পরিচালনা করেন, সময়কেও তেমনি পরিচালনা করেন।"
          },
          {
            "en": "As-Sa'di follows the covering into the lives it touches. The horizons darken, every living thing goes back to its shelter and rests from the toil of the day; then, once they have had their need of sleep, the day covers the night and they wake to spread out to their work. He cites 28:73: out of His mercy He made for you the night and the day, that you may rest in the one, seek of His bounty in the other, and perhaps be grateful. Of the verse's five items, this is the nearest: it reaches every reader once a day.",
            "bn": "সা'দী দেখান, এই ঢেকে দেওয়া প্রাণীদের জীবনকে কীভাবে ছুঁয়ে যায়। দিগন্ত অন্ধকার হয়ে আসে, প্রতিটি প্রাণী নিজের আশ্রয়ে ফেরে, দিনের খাটুনি থেকে বিশ্রাম নেয়। ঘুমের প্রয়োজন মিটলে দিন এসে রাতকে ঢেকে দেয়, আর তারা জেগে উঠে কাজে ছড়িয়ে পড়ে। তিনি ২৮:৭৩ উদ্ধৃত করেন: তাঁর রহমতেই তিনি তোমাদের জন্য রাত ও দিন বানিয়েছেন, যাতে একটিতে বিশ্রাম নাও, অন্যটিতে তাঁর অনুগ্রহ তালাশ করো, আর হয়তো কৃতজ্ঞ হও। আয়াতের পাঁচটি জিনিসের মধ্যে এটিই সবচেয়ে কাছের, প্রতিদিন একবার তা প্রত্যেক পাঠকের কাছে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Heart at Work",
          "bn": "অন্তরের খাটুনি"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayatin li-qawmin yatafakkarun: in that are signs for a people who think. Al-Baghawi adds two words, fa-yastadillun, so they draw an inference, and then defines the verb: tafakkur is the heart's moving to and fro in search of the meanings of things. On that definition thinking is an activity with a direction. It starts from a thing seen and goes looking for what the thing means. The verb itself is in the imperfect, which fits a people who keep doing this rather than a people who did it once.",
            "bn": "ইন্না ফী যালিকা লাআয়াতিল লিকাওমিঁই ইয়াতাফাক্কারূন: এতে নিদর্শন রয়েছে সেই সম্প্রদায়ের জন্য, যারা চিন্তা করে। বাগাভী দুটি শব্দ যোগ করেন, ফাইয়াসতাদিল্লূন, অর্থাৎ তারা এর থেকে প্রমাণ টানে। তারপর ক্রিয়াটির সংজ্ঞা দেন: তাফাক্কুর হলো জিনিসের অর্থের খোঁজে অন্তরের এদিক-ওদিক ঘোরাফেরা। এই সংজ্ঞায় চিন্তা এক সক্রিয় কাজ, যার একটা গন্তব্য আছে। শুরু হয় চোখে দেখা কোনো জিনিস থেকে, তারপর খোঁজা হয় তার অর্থ। ক্রিয়াটিও চলমান কালের। তাই এটা এমন লোকদের সঙ্গে মেলে, যারা কাজটা করতেই থাকে, একবার করে থেমে যায় না।"
          },
          {
            "en": "At-Tabari traces where the inference ends. In the wonders of creation described, he says, are proofs, arguments and admonitions for people who think about them, draw inference and take lesson. They come to know that worship is fit only for Him who created and arranged these things, not for idols that can neither harm nor benefit. And they come to know that the power which brought all this into being from nothing is a power for which bringing back to life those who have perished, and restoring what has passed away, is no difficulty.",
            "bn": "প্রমাণ টানা শেষে কোথায় গিয়ে থামে, তাবারী তা দেখান। তাঁর কথায়, সৃষ্টির যে বিস্ময়গুলোর বর্ণনা এল, তাতে দলিল, যুক্তি আর উপদেশ আছে তাদের জন্য, যারা এসব নিয়ে ভাবে, প্রমাণ টানে আর শিক্ষা নেয়। তারা বুঝতে পারে, ইবাদত কেবল তাঁরই প্রাপ্য, যিনি এগুলো সৃষ্টি করেছেন ও পরিচালনা করছেন। সেই মূর্তিগুলোর প্রাপ্য নয়, যারা না ক্ষতি করতে পারে, না উপকার। তারা আরও বুঝতে পারে, যে কুদরত শূন্য থেকে এসব অস্তিত্বে এনেছে, মৃতকে আবার জীবিত করা আর বিলীন হয়ে যাওয়া জিনিস ফিরিয়ে আনা সেই কুদরতের কাছে মোটেও কঠিন নয়।"
          },
          {
            "en": "As-Sa'di speaks of looking at these things with the look of someone taking a lesson, nazar i'tibar, and lists what that look finds: that their Creator, Arranger and Director is Allah, besides whom none is worshipped, the Knower of the unseen and the seen, the Most Merciful, able to do all things and wise in all things. Ibn Kathir names the objects of the thinking: Allah's favours, His wisdom and His proofs. None of the commentaries consulted for this verse attaches a hadith to it.",
            "bn": "সা'দী শিক্ষা নেওয়ার দৃষ্টিতে এসবের দিকে তাকানোর কথা বলেন, যাকে বলে নাযারু ই'তিবার। সেই দৃষ্টি কী খুঁজে পায়, তার তালিকাও তিনি দেন: এসবের স্রষ্টা, পরিচালক ও নিয়ন্ত্রক আল্লাহ, তিনি ছাড়া কোনো মাবুদ নেই। তিনি গায়েব ও প্রকাশ্যের জ্ঞাতা, পরম দয়ালু, সবকিছুর উপর ক্ষমতাবান, সবকিছুতে প্রজ্ঞাময়। ইবন কাসীর চিন্তার বিষয়গুলোর নাম বলেন: আল্লাহর নিয়ামত, তাঁর হিকমত আর তাঁর প্রমাণসমূহ। এই আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder That Arrives Somewhere",
          "bn": "যে বিস্ময় কোথাও পৌঁছায়"
        },
        "p": [
          {
            "en": "At-Tabari's last clause explains why the verse stands where it does. 13:2 ended by asking for certainty about meeting your Lord. Two verses later, 13:5 calls one saying truly astonishing: when we have become dust, will we really be in a new creation? Between the request and the objection, 13:3 lays out ground, mountains, rivers, fruit and nightfall, and on at-Tabari's reading the thinking it asks for is meant to arrive at exactly the point the objectors deny: that He who made all this can make it again.",
            "bn": "তাবারীর শেষ বাক্যটি বুঝিয়ে দেয়, আয়াতটি কেন এই জায়গায়। ১৩:২ শেষ হয়েছিল রবের সঙ্গে সাক্ষাতের দৃঢ় বিশ্বাস চেয়ে। দুই আয়াত পরে ১৩:৫ একটি কথাকে বলছে সত্যিই বিস্ময়কর: আমরা মাটি হয়ে গেলে সত্যিই কি নতুন করে সৃষ্টি হব? এই চাওয়া আর আপত্তির মাঝখানে ১৩:৩ সাজিয়ে রাখে মাটি, পাহাড়, নদী, ফল আর রাত নামা। তাবারীর ব্যাখ্যায়, আয়াত যে চিন্তা চায়, তার গন্তব্য ঠিক সেই কথাটি, যা আপত্তিকারীরা মানে না: যিনি এসব বানিয়েছেন, তিনি আবারও বানাতে পারেন।"
          },
          {
            "en": "That is why tafakkur here is a practice and not a mood. A mood of wonder at a sunset is pleasant and leaves nothing behind. The words the commentators use describe work: inference, taking a lesson, the heart searching for meanings. Each moves from a thing seen to a conclusion held, and the conclusion carries consequences for whom one worships and what one expects after death. The verse's own items are the least exotic it could have chosen. It asks for no journey, only attention to what is already underfoot and overhead.",
            "bn": "এ কারণেই এখানে তাফাক্কুর একটি আমল, নিছক মনের অবস্থা নয়। সূর্যাস্ত দেখে মুগ্ধ হওয়া ভালো লাগে, কিন্তু পরে কিছুই রেখে যায় না। মুফাসসিররা যে শব্দগুলো ব্যবহার করেন, সেগুলো পরিশ্রমের কথা বলে: প্রমাণ টানা, শিক্ষা নেওয়া, অর্থের খোঁজে অন্তরের ঘোরাফেরা। প্রতিটিই চোখে দেখা জিনিস থেকে মনে ধরে রাখা এক সিদ্ধান্তে পৌঁছায়। আর সেই সিদ্ধান্তের ফল আছে: কার ইবাদত করব, মৃত্যুর পরে কী আশা করব। আয়াত যে জিনিসগুলো বেছে নিয়েছে, সেগুলো সবচেয়ে সাধারণ। কোনো সফর লাগে না। পায়ের নিচে আর মাথার উপরে যা আছে, শুধু তার দিকে মনোযোগ দিলেই চলে।"
          },
          {
            "en": "The commentators' steps can be walked on an ordinary evening. When the night comes down, name what it is, as at-Tabari does: dark laid over light. Then ask what it does, as as-Sa'di does: it sends every creature home and gives back strength for tomorrow. Then ask whose it is and what else that power can do, as at-Tabari's closing clause asks. The fruit on the table can be taken the same way, sweet beside sour. A sign read through to its end usually leaves something behind: a word of praise, a prayer kept, a firmer expectation of the meeting.",
            "bn": "মুফাসসিরদের এই ধাপগুলো যেকোনো সাধারণ সন্ধ্যায় পার হওয়া যায়। রাত নামলে তাবারীর মতো আগে বলুন জিনিসটা কী: আলোর উপর টেনে দেওয়া আঁধার। তারপর সা'দীর মতো জিজ্ঞেস করুন, এটা কী করে: প্রতিটি প্রাণীকে ঘরে ফেরায়, আগামীকালের জন্য শক্তি ফিরিয়ে দেয়। তারপর তাবারীর শেষ বাক্যের মতো জিজ্ঞেস করুন, এটা কার, আর সেই কুদরত আর কী করতে পারে। টেবিলের ফলও একইভাবে দেখা যায়, মিষ্টির পাশে টক। কোনো নিদর্শনকে শেষ পর্যন্ত পড়লে সাধারণত কিছু একটা থেকে যায়: মুখে প্রশংসার একটি কথা, সময়মতো আদায় করা এক ওয়াক্ত নামাজ, সাক্ষাতের প্রতি আরও দৃঢ় প্রত্যাশা।"
          }
        ]
      }
    ]
  },
  "13:4": {
    "sections": [
      {
        "h": {
          "en": "Neighbours That Do Not Match",
          "bn": "পাশাপাশি, তবু এক নয়"
        },
        "p": [
          {
            "en": "After the earth spread out in 13:3, the view narrows to what lies side by side within it. Wa fi al-ardi qita'un mutajawirat: and in the earth are tracts that neighbour each other. At-Tabari glosses it as pieces of land close together, near each other by adjacency, which still differ in worth despite that nearness. A salt-crusted piece that grows nothing lies beside a good piece that grows and gives benefit.",
            "bn": "১৩:৩ আয়াতে বিছিয়ে দেওয়া জমিন থেকে চোখ এবার সরে আসে তার ভেতরের পাশাপাশি জমিগুলোর দিকে। ওয়া ফিল আরদি কিতাউম মুতাজাওয়িরাত: আর জমিনে আছে পরস্পর সংলগ্ন ভূখণ্ড। তাবারীর ব্যাখ্যায়, এগুলো কাছাকাছি জমির টুকরো, প্রতিবেশী হয়ে গা ঘেঁষে আছে। এত কাছে থেকেও মানে এদের ফারাক থেকে যায়। যে লবণাক্ত টুকরো কিছুই জন্মায় না, তার ঠিক পাশেই থাকে ভালো জমি, যা ফসল দেয়, উপকারে আসে।"
          },
          {
            "en": "At-Tabari then lists those who read it so. Mujahid names the pair: as-sabakha and al-'adhiya, the salty and the sweet-soiled. One report from Ibn 'Abbas says the same and draws the picture: they lie together, this one grows and the one at its side does not. Another, through Sa'id ibn Jubayr, shifts to the harvest: one land grows sweet and one grows sour, neighbours watered by one water. Qatada keeps it to settlement: villages that lie near one another.",
            "bn": "এরপর তাবারী তুলে আনেন কারা এভাবে বুঝেছেন। মুজাহিদ জোড়াটির নাম দেন: সাবাখা আর আযিয়া, অর্থাৎ লোনা মাটি আর উর্বর মাটি। ইবন আব্বাস (রাঃ) থেকে এক বর্ণনাতেও একই কথা, সঙ্গে ছবিটাও আছে: দুটো একসঙ্গে পড়ে আছে, এটায় গাছ গজায়, পাশেরটায় গজায় না। সাঈদ ইবন জুবাইরের সূত্রে আরেক বর্ণনা চলে যায় ফসলের দিকে: এক জমিতে হয় মিষ্টি, আরেকটায় টক। দুটো প্রতিবেশী, পানি পায় একই। কাতাদা কথাটাকে বসতির দিকে নিয়ে যান: কাছাকাছি অবস্থিত জনপদ।"
          },
          {
            "en": "The others add detail of their own. Ibn Kathir gives the fertile-and-saline reading on the authority of Ibn 'Abbas, Mujahid, Sa'id ibn Jubayr, ad-Dahhak and others. Al-Baghawi adds yield: some tracts give little return, some give much. As-Sa'di sorts the ground into kinds. One land grows pasture, trees and crops in plenty; the land touching it grows no pasture and holds no water; another holds water and grows no pasture; another grows crops and trees but no pasture.",
            "bn": "অন্যরাও নিজেদের দিক থেকে কিছু যোগ করেন। ইবন কাসীর উর্বর আর লোনা জমির এই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ), মুজাহিদ, সাঈদ ইবন জুবাইর, দাহহাক প্রমুখের সূত্রে। বাগাভী যোগ করেন ফলনের কথা: কোনো জমি দেয় সামান্য, কোনোটা দেয় প্রচুর। সা'দী জমিকে ভাগ করেন কয়েক রকমে। একটা জমিতে ঘাস, গাছ আর ফসল জন্মায় অঢেল। তার গা ঘেঁষা জমিতে ঘাস হয় না, পানিও ধরে রাখে না। আরেকটা পানি ধরে রাখে, কিন্তু ঘাস জন্মায় না। আরেকটায় ফসল আর গাছ হয়, ঘাস হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Half a Pair Left Unsaid",
          "bn": "জোড়ার অর্ধেক না-বলা"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his five questions on the verse with a point of style. Something has been left out, he says: the meaning is tracts that neighbour and tracts that do not, just as 16:81 speaks of garments that protect you from the heat and leaves the cold unsaid, because the hearer knows it. On this reading the neighbouring tracts are towns and settled land, and those that do not neighbour are the deserts and whatever lies unsettled.",
            "bn": "আয়াতটি নিয়ে কুরতুবী পাঁচটি মাসআলা তোলেন। প্রথমটি বলার ধরন নিয়ে। তাঁর মতে এখানে কিছু কথা উহ্য আছে। আসল অর্থ: সংলগ্ন ভূখণ্ড আছে, অসংলগ্নও আছে। যেমন ১৬:৮১ আয়াতে এমন পোশাকের কথা আছে যা তোমাদের গরম থেকে বাঁচায়, শীতের কথা আর বলা হয়নি, কারণ শ্রোতা তা জানে। এই পাঠে সংলগ্ন ভূখণ্ড হলো শহর আর আবাদি জমি। আর যা সংলগ্ন নয়, তা মরুভূমি আর অনাবাদি এলাকা।"
          },
          {
            "en": "His second question returns to the plain sense: villages close together, one soil, one water, crops and gardens in them, and then the fruit differs, sweet here and sour there. Even one branch of one tree, he notes, may carry fruit that differs in size, colour and taste, though sun and moon spread over all of it alike. Ibn Kathir widens the soil itself: red, white, yellow and black ground, stony and soft, sandy, thick and thin, all of it lying side by side.",
            "bn": "দ্বিতীয় মাসআলায় তিনি ফিরে আসেন সরল অর্থে। কাছাকাছি কয়েকটি জনপদ, মাটি এক, পানি এক, সেখানে ফসল আর বাগান। তারপর ফলে দেখা দেয় তফাত, কোথাও মিষ্টি, কোথাও টক। কুরতুবী আরও লক্ষ করেন, একই গাছের একই ডালের ফলও আকারে, রঙে আর স্বাদে আলাদা হতে পারে, যদিও সূর্য আর চাঁদ সবটার উপর সমানভাবে ছড়িয়ে থাকে। ইবন কাসীর মাটিকেই আরও বিস্তৃত করে দেখান: লাল, সাদা, হলুদ, কালো মাটি, পাথুরে আর নরম, বালুময়, পুরু আর পাতলা। আর সবই পড়ে আছে পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Inside the Garden or Beside It",
          "bn": "শস্য বাগানের ভেতরে, না পাশে"
        },
        "p": [
          {
            "en": "Wa jannatun min a'nabin wa zar'un wa nakhilun: and gardens of grapevines, and crops, and palms. At-Tabari reports a difference in the case of the last two words. The general readers of Madina and Kufa read zar'in wa nakhilin in the genitive, joining them to the grapes, so that the gardens are of vines, crops and palms. Some readers of Basra read zar'un wa nakhilun in the nominative, joining them to the gardens, so that the land holds gardens of vines and, besides them, crops and palms.",
            "bn": "ওয়া জান্নাতুম মিন আ'নাবিও ওয়া যার'উও ওয়া নাখীল: আর আঙ্গুরের বাগান, শস্য আর খেজুরগাছ। শেষ দুটি শব্দের বিভক্তি নিয়ে পাঠের ভিন্নতার কথা জানান তাবারী। মদীনা ও কূফার অধিকাংশ কারী পড়েছেন যার'ইন ওয়া নাখীলিন, যের দিয়ে, আঙ্গুরের সঙ্গে জুড়ে। তাহলে বাগানগুলো আঙ্গুরের, শস্যের আর খেজুরের। বসরার কিছু কারী পড়েছেন যার'উন ওয়া নাখীলুন, পেশ দিয়ে, বাগানের সঙ্গে জুড়ে। তাহলে জমিনে আছে আঙ্গুরের বাগান, আর তার পাশাপাশি শস্য ও খেজুরগাছ।"
          },
          {
            "en": "Al-Qurtubi names the nominative readers as Ibn Kathir (the reader, not the commentator), Abu 'Amr and Hafs, with the rest in the genitive; al-Baghawi adds Ya'qub to the nominative. The Arabic above, in the reading of Hafs, is nominative. At-Tabari will not set one against the other: both are well known and close in meaning, and whoever reads either is right, since crops and palms in a garden are in the land, and land that holds them is a garden.",
            "bn": "কুরতুবী জানান, পেশ দিয়ে পড়েছেন ইবন কাসীর (তাফসীরকার নন, কারী), আবু আমর ও হাফস, বাকিরা যের দিয়ে। বাগাভী পেশের পাঠকদের মধ্যে ইয়াকুবের নামও যোগ করেন। উপরে দেওয়া আরবি পাঠ হাফসের, সেখানে পেশই আছে। তাবারী একটিকে অন্যটির বিপরীতে দাঁড় করান না। দুটিই প্রসিদ্ধ, অর্থও কাছাকাছি, যেটিই পড়া হোক, ঠিক। কারণ বাগানে থাকা শস্য আর খেজুরগাছ জমিনেই থাকে, আর যে জমিনে এগুলো থাকে তা-ই বাগান।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Trunks From a Single Root",
          "bn": "এক শিকড়ে অনেক কাণ্ড"
        },
        "p": [
          {
            "en": "Sinwanun wa ghayru sinwan: palms that grow in clusters and palms that do not. At-Tabari explains sinwan as the plural of sinw, palms that one root gathers together. The plural and the dual share one spelling, he notes, and differ only in the ending of the nun, which in the dual is always kasra and in the plural takes every case; qinwan, from qinw, works the same way. Al-Baghawi and al-Qurtubi give the same rule.",
            "bn": "সিনওয়ানুও ওয়া গাইরু সিনওয়ান: যে খেজুরগাছ গুচ্ছ হয়ে জন্মায়, আর যা তা নয়। তাবারী বলেন, সিনওয়ান হলো সিনও-এর বহুবচন, অর্থাৎ একটি মূল যে খেজুরগাছগুলোকে একসঙ্গে ধরে রাখে। তিনি দেখান, বহুবচন আর দ্বিবচনের বানান একই। তফাত শুধু শেষের নূনে: দ্বিবচনে তা সব অবস্থায় যের পায়, বহুবচনে বাক্যের অবস্থান অনুযায়ী বদলায়। কিনওয়ান, যার একবচন কিনও, ঠিক এভাবেই চলে। বাগাভী আর কুরতুবীও একই নিয়ম দেন।"
          },
          {
            "en": "At-Tabari gathers the early interpreters on the sense. Al-Bara' ibn 'Azib, in several chains: sinwan is the gathered, ghayr sinwan the scattered; in one wording, two, three or four palms whose root is one. Ibn 'Abbas: a palm from whose root other palms come out, some bearing and some not, one root and separate heads. Qatada: two or three palms, roots one, branches many. Ibn Kathir widens it beyond palms: roots gathered in one place of growth, as with pomegranate and fig, while ghayr sinwan stands on its own root, like most trees.",
            "bn": "অর্থ নিয়ে প্রথম যুগের ব্যাখ্যাকারদের বক্তব্য একত্র করেন তাবারী। বারা ইবন আযিব (রাঃ) থেকে কয়েকটি সূত্রে: সিনওয়ান মানে যা একত্রে, গাইরু সিনওয়ান মানে যা আলাদা। এক বর্ণনায় আছে, দুই, তিন বা চারটি খেজুরগাছ, যাদের মূল এক। ইবন আব্বাস (রাঃ) বলেন, এমন খেজুরগাছ যার মূল থেকে আরও গাছ বের হয়। কোনোটায় ফল ধরে, কোনোটায় ধরে না। মূল এক, মাথা আলাদা। কাতাদার কথায়: দুটি বা তিনটি গাছ, মূল একটাই, ডালপালা নানা দিকে। ইবন কাসীর একে খেজুরের বাইরেও নিয়ে যান। এক জায়গা থেকে একসঙ্গে ওঠা মূল, যেমন ডালিম আর ডুমুর। আর গাইরু সিনওয়ান নিজের আলাদা মূলের উপর দাঁড়ায়, বেশির ভাগ গাছের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "An Uncle Grown Beside a Father",
          "bn": "বাবার পাশে বেড়ে ওঠা চাচা"
        },
        "p": [
          {
            "en": "The commentators tie the word to a saying of the Prophet ﷺ. Ibn Kathir writes that from this sense a man's paternal uncle is called the sinw of his father, and cites the sound hadith in which he ﷺ said to 'Umar: did you not realise that a man's uncle is the sinw of his father? Al-Baghawi says it was said about al-'Abbas. Al-Qurtubi, citing an-Nahhas, gives the root sense: the sinw is the like.",
            "bn": "শব্দটিকে তাফসীরকারেরা নবী ﷺ-এর একটি বাণীর সঙ্গে মেলান। ইবন কাসীর লেখেন, এই অর্থ থেকেই মানুষের চাচাকে বলা হয় তার বাবার সিনও। প্রমাণ হিসেবে আনেন সহীহ হাদীস, যেখানে নবী ﷺ উমর (রাঃ)-কে বলেছিলেন: তুমি কি টের পাওনি যে মানুষের চাচা তার বাবার সিনও? বাগাভী জানান, কথাটি আব্বাস (রাঃ)-এর ব্যাপারে বলা। নাহহাসের বরাতে কুরতুবী শব্দের মূল অর্থ দেন: সিনও মানে সমতুল্য।"
          },
          {
            "en": "Muslim records it from Abu Hurayra in his Sahih: the Messenger of Allah ﷺ sent 'Umar to collect the sadaqa, and it was said that Ibn Jamil, Khalid ibn al-Walid and al-'Abbas, the uncle of the Messenger of Allah ﷺ, had refused. He ﷺ said: \"Ibn Jamil resents nothing except that he was poor and Allah made him rich. As for Khalid, you wrong Khalid; he has set aside his armour and equipment in the path of Allah. As for al-'Abbas, it is on me, and as much again with it.\" Then he said: \"'Umar, did you not realise that a man's uncle is the sinw of his father?\"",
            "bn": "মুসলিম তাঁর সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন: রাসূলুল্লাহ ﷺ উমর (রাঃ)-কে সদকা আদায়ে পাঠালেন। তখন বলা হলো, ইবন জামীল, খালিদ ইবন ওয়ালীদ আর রাসূলুল্লাহ ﷺ-এর চাচা আব্বাস (রাঃ) দেননি। তিনি ﷺ বললেন: \"ইবন জামীলের অসন্তোষের কারণ শুধু এটুকু যে সে গরিব ছিল, আল্লাহ তাকে ধনী করেছেন। আর খালিদের ব্যাপারে, তোমরা খালিদের উপর অন্যায় করছ, সে তো তার বর্ম আর যুদ্ধসামগ্রী আল্লাহর পথে আটকে রেখেছে। আর আব্বাসের ব্যাপারে, সেটা আমার দায়িত্ব, সঙ্গে আরও সমপরিমাণ।\" তারপর বললেন: \"উমর, তুমি কি টের পাওনি যে মানুষের চাচা তার বাবার সিনও?\""
          }
        ]
      },
      {
        "h": {
          "en": "Watered Alike, Ranked Apart",
          "bn": "পানি এক, মর্যাদা ভিন্ন"
        },
        "p": [
          {
            "en": "Yusqa bi-ma'in wahid: watered with one water. Mujahid and ad-Dahhak, in at-Tabari, say the water of the sky, the rain. The readers split again on the verb. Al-Qurtubi gives yusqa, masculine, to 'Asim and Ibn 'Amir, with al-Baghawi adding Ya'qub: all of that is watered. The rest read tusqa, feminine, for the gardens. Al-Baghawi notes the clue that follows, ba'daha, \"some of them\", in the feminine, not ba'dahu. At-Tabari prefers tusqa, while saying the other is not ruled out.",
            "bn": "ইউসকা বিমাইও ওয়াহিদ: একই পানিতে সিক্ত। তাবারীর বর্ণনায় মুজাহিদ আর দাহহাক বলেন, এটি আকাশের পানি, বৃষ্টি। ক্রিয়াটি নিয়ে কারীদের মধ্যে আবারও পাঠভেদ আছে। কুরতুবীর বর্ণনায় আসিম ও ইবন আমির পড়েছেন ইউসকা, পুংলিঙ্গে। বাগাভী এই দলে ইয়াকুবকেও যোগ করেন। অর্থ: এর সবটাই সিক্ত হয়। বাকিরা পড়েছেন তুসকা, স্ত্রীলিঙ্গে, বাগানগুলোর কথা ভেবে। বাগাভী দেখান, পরে আসা শব্দটিই এর ইঙ্গিত দেয়: বা'দাহা, স্ত্রীলিঙ্গে, বা'দাহু নয়। তাবারী তুসকা পছন্দ করেন, তবে বলেন অন্য পাঠটিও অচল নয়।"
          },
          {
            "en": "Wa nufaddilu ba'daha 'ala ba'din fi al-ukul: and We make some of them excel others in fruit. This time at-Tabari's choice runs the other way. He says the general readers of Makka, Madina and Basra, with some of Kufa, read nufaddilu, \"We favour\"; the general readers of Kufa read yufaddilu, \"He favours\", and al-Qurtubi and al-Baghawi name Hamza and al-Kisa'i. At-Tabari calls both widespread with a single meaning, yet he prefers yufaddilu, because the passage opened with Allah alladhi rafa'a al-samawat in 13:2. Al-Qurtubi and al-Baghawi tie it back to yudabbiru and yufassilu there.",
            "bn": "ওয়া নুফাদ্দিলু বা'দাহা আলা বা'দিন ফিল উকুল: আর ফলে আমি এদের কতককে কতকের উপর শ্রেষ্ঠত্ব দিই। এবার তাবারীর পছন্দ যায় উল্টো দিকে। তিনি জানান, মক্কা, মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কয়েকজন পড়েছেন নুফাদ্দিলু, \"আমি শ্রেষ্ঠত্ব দিই\"। কূফার অধিকাংশ কারী পড়েছেন ইউফাদ্দিলু, \"তিনি শ্রেষ্ঠত্ব দেন\"। কুরতুবী ও বাগাভী এখানে হামযা ও কিসাঈর নাম বলেন। তাবারীর মতে দুটিই ব্যাপক প্রচলিত, অর্থও এক। তবু তিনি ইউফাদ্দিলু পছন্দ করেন। কারণ ১৩:২ আয়াতে আলোচনা শুরু হয়েছে আল্লাহুল্লাযী রাফা'আস সামাওয়াত দিয়ে। কুরতুবী ও বাগাভী একে মিলিয়ে দেন সেখানকার ইউদাব্বিরু আর ইউফাসসিলু ক্রিয়ার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Best Dates and the Poorest",
          "bn": "সেরা খেজুর, নিকৃষ্ট খেজুর"
        },
        "p": [
          {
            "en": "Al-ukul, al-Qurtubi says, is the fruit. At-Tabari draws the meaning together: gardens of vines, crops and palms, clustered and single, are watered with one sweet water, and Allah makes their tastes differ, so that this is sweet and that is sour. Ibn 'Abbas, in his report, names al-Farisi and ad-daqal, the sweet and the sour. The editor's note in the printed at-Tabari explains ad-daqal as the poorest kind of date.",
            "bn": "কুরতুবী বলেন, উকুল মানে ফল। তাবারী অর্থটাকে এক জায়গায় গুছিয়ে আনেন। আঙ্গুর, শস্য আর খেজুরের বাগান, গুচ্ছ হয়ে ওঠা গাছ আর একা গাছ, সবই একই মিঠা পানিতে সিক্ত হয়। আর আল্লাহ এদের স্বাদে তফাত করে দেন, ফলে এটা মিষ্টি, ওটা টক। ইবন আব্বাস (রাঃ)-এর বর্ণনায় নাম আসে ফারিসি আর দাকাল খেজুরের, সঙ্গে মিষ্টি আর টকের। তাবারীর মুদ্রিত সংস্করণের সম্পাদকের টীকা বলে, দাকাল সবচেয়ে নিম্নমানের খেজুর।"
          },
          {
            "en": "The same four words also come as the Prophet's own comment. At-Tirmidhi records from Abu Hurayra that the Prophet ﷺ said of this phrase: \"The daqal, the Farisi, the sweet and the sour.\" At-Tirmidhi graded it hasan gharib, and Ibn Kathir cites it with that grading. The interpretation does not rest on this report alone, since Ibn 'Abbas's report says the same thing.",
            "bn": "এই চারটি শব্দ নবী ﷺ-এর নিজের ব্যাখ্যা হিসেবেও এসেছে। তিরমিযী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, এই অংশ সম্পর্কে নবী ﷺ বলেছেন: \"দাকাল, ফারিসি, মিষ্টি আর টক।\" তিরমিযী একে হাসান গরীব বলেছেন, আর ইবন কাসীর সেই মান উল্লেখ করেই এটি এনেছেন। ব্যাখ্যা অবশ্য শুধু এ বর্ণনার উপর দাঁড়িয়ে নেই, কারণ ইবন আব্বাস (রাঃ)-এর বর্ণনাতেও একই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clay, Many Hearts",
          "bn": "মাটি এক, অন্তর অনেক"
        },
        "p": [
          {
            "en": "Several early voices read the verse as a likeness for people. Mujahid, in at-Tabari, says of three palms on one root: like three sons of one mother and father who differ in deeds, as the fruit of those three palms differs. In another report he says: like the righteous and the corrupt among the children of Adam, whose father is one. Al-Qurtubi cites an-Nahhas and al-Bukhari for the same comparison, and al-Baghawi carries Mujahid's version.",
            "bn": "প্রথম যুগের কয়েকজন আয়াতটিকে মানুষের উপমা হিসেবে পড়েছেন। তাবারীর বর্ণনায় মুজাহিদ এক মূলের তিনটি খেজুরগাছ সম্পর্কে বলেন: এরা যেন একই মা-বাবার তিন ছেলে, আমলে যারা একে অন্যের চেয়ে আলাদা, ঠিক যেমন ওই তিন গাছের ফল আলাদা। আরেক বর্ণনায় তিনি বলেন: আদম-সন্তানদের মধ্যে নেককার আর বদকারের মতো, যাদের বাবা একজনই। কুরতুবী একই তুলনা আনেন নাহহাস ও বুখারীর বরাতে, আর বাগাভী আনেন মুজাহিদের ভাষ্যটি।"
          },
          {
            "en": "Al-Hasan, as at-Tabari and al-Baghawi give him, makes it a parable for the hearts of the children of Adam. The earth was one clay in the hand of the Most Merciful; He spread it, and it became neighbouring tracts. Rain comes down on them: this one brings out its flowers, trees and fruit, and that one brings out its salt and its waste, though both drink one water. In at-Tabari's wording he adds: had the water been salty, it would be said the salt came from the water.",
            "bn": "তাবারী ও বাগাভীর বর্ণনায় হাসান একে আদম-সন্তানদের অন্তরের উপমা বানান। জমিন ছিল রহমানের হাতে এক টুকরো কাদামাটি। তিনি তা বিছিয়ে দিলেন, তা হয়ে গেল পাশাপাশি অনেক ভূখণ্ড। আকাশ থেকে তার উপর পানি নামে। এক টুকরো বের করে তার ফুল, গাছ আর ফল। আরেক টুকরো বের করে তার লবণ, লোনা আস্তর আর আবর্জনা। অথচ দুটোই পান করে একই পানি। তাবারীর ভাষ্যে হাসান আরও বলেন: পানি যদি লোনা হতো, তবে বলা যেত, লবণ এসেছে পানি থেকেই।"
          },
          {
            "en": "So too people, he goes on: created from Adam (AS), a reminder comes down to them from the sky, and some hearts soften, grow humble and submit, while others harden, and turn to play and heedlessness. Then he swears that no one sits with the Qur'an except that he rises from it with increase or with loss, and recites 17:82: We send down of the Qur'an what is healing and mercy for the believers, and it adds to the wrongdoers nothing but loss.",
            "bn": "মানুষও তেমনই, হাসান বলে চলেন। সবাই আদম (আঃ) থেকে সৃষ্ট। আকাশ থেকে তাদের কাছে উপদেশ নামে। তখন কিছু অন্তর নরম হয়, বিনয়ী হয়, মাথা নত করে। আর কিছু অন্তর শক্ত হয়ে যায়, খেলা আর গাফলতিতে ডুবে থাকে। তারপর তিনি কসম করে বলেন, যে-ই কুরআনের কাছে বসে, সে উঠে আসে হয় কিছু বাড়িয়ে, নয়তো কিছু হারিয়ে। এরপর তিলাওয়াত করেন ১৭:৮২: আমি কুরআনে এমন কিছু নাযিল করি যা মুমিনদের জন্য শিফা ও রহমত, আর তা জালিমদের ক্ষতি ছাড়া আর কিছুই বাড়ায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Difference Comes From",
          "bn": "তফাতটা আসে কোথা থেকে"
        },
        "p": [
          {
            "en": "The commentators press the argument the verse closes on. Ibn Kathir: all this variety, beyond counting, draws on one source, water, and it is among the greatest proofs of the Maker who chooses, who by His power set things apart and created them as He wills. Al-Qurtubi: by saying watered with one water, Allah drew attention to the fact that all of it is by His will alone; were water, soil and nature the cause, no difference would arise. As-Sa'di asks: is this variety in the things themselves, or is it the decree of the Mighty, the Merciful?",
            "bn": "আয়াত যে যুক্তিতে শেষ হয়, তাফসীরকারেরা সেটাকে আরও স্পষ্ট করেন। ইবন কাসীর বলেন, অগণিত এই বৈচিত্র্য একই উৎস থেকে রস টানে, সেটা পানি। আর এটি সেই স্রষ্টার সবচেয়ে বড় প্রমাণগুলোর একটি, যিনি নিজ ইচ্ছায় করেন, নিজ কুদরতে জিনিসে জিনিসে তফাত গড়েন, যেমন চান তেমন সৃষ্টি করেন। কুরতুবী বলেন, একই পানিতে সিক্ত কথাটি দিয়ে আল্লাহ জানিয়ে দিলেন যে এ সবই কেবল তাঁর ইচ্ছায়। পানি, মাটি আর প্রকৃতিই যদি কারণ হতো, তফাত দেখা দিত না। সা'দী প্রশ্ন রাখেন: এই বৈচিত্র্য কি জিনিসগুলোর নিজের ভেতরে, নাকি মহাপরাক্রমশালী, পরম দয়ালুর নির্ধারণ?"
          },
          {
            "en": "At-Tabari carries the lesson from the fields to people. In Allah's making these neighbouring tracts, their gardens and their crops differ, he says, there is a clear proof and a lesson for those who reason: the One who set them apart in this way is the One who sets His creatures apart in what He apportions them of guidance and straying, of being helped and being left to themselves. Had He willed, he adds, He would have made them all equal, as He could have made equal every fruit of a garden that drinks one water.",
            "bn": "তাবারী শিক্ষাটাকে মাঠ থেকে নিয়ে আসেন মানুষের কাছে। তিনি বলেন, পাশাপাশি এসব ভূখণ্ড, তাদের বাগান আর ফসলে আল্লাহ যে তফাত গড়েছেন, তাতে বুদ্ধিমানদের জন্য আছে স্পষ্ট প্রমাণ আর শিক্ষা। যিনি এগুলোকে এভাবে আলাদা করেছেন, তিনিই তাঁর সৃষ্টির মধ্যে তফাত গড়েন হিদায়াত আর পথভ্রষ্টতা বণ্টনে, তাওফীক দেওয়া আর সাহায্য তুলে নেওয়ায়। তাবারী আরও বলেন, তিনি চাইলে সবাইকে সমান করে দিতেন, যেমন চাইলে একই পানি পান করা বাগানের সব ফলকে সমান করে দিতে পারতেন।"
          },
          {
            "en": "And who are the people who reason? Al-Qurtubi and al-Muyassar: whoever has a heart that understands from Allah, and al-Muyassar adds, His command and His prohibition. As-Sa'di: people whose minds guide them to what benefits them, while those who turn away wander in their own darkness. The verse that follows, 13:5, records the people who ask whether, once they are dust, they will be made anew. The argument of one water and many fruits stands directly before their question.",
            "bn": "তাহলে বুদ্ধি খাটানো মানুষ কারা? কুরতুবী ও মুয়াসসার বলেন: যার এমন অন্তর আছে, যা আল্লাহর কাছ থেকে বোঝে। মুয়াসসার যোগ করে, তাঁর আদেশ আর নিষেধ বোঝে। সা'দীর ভাষায়, যাদের বুদ্ধি তাদের উপকারের দিকে পথ দেখায়। আর যারা মুখ ফিরিয়ে নেয়, তারা নিজেদের অন্ধকারেই ঘুরপাক খায়। পরের আয়াত, ১৩:৫, সেই লোকদের কথা জানায় যারা প্রশ্ন তোলে, মাটি হয়ে যাওয়ার পর কি তাদের নতুন করে সৃষ্টি করা হবে? একই পানি আর নানা ফলের যুক্তিটি ঠিক তাদের সেই প্রশ্নের আগেই দাঁড়িয়ে আছে।"
          }
        ]
      }
    ]
  },
  "13:5": {
    "sections": [
      {
        "h": {
          "en": "If Anything Should Surprise You",
          "bn": "অবাক যদি হতেই হয়"
        },
        "p": [
          {
            "en": "The surah has just led its listener past a spread earth, paired fruits and neighbouring plots that drink one water (13:3 and 13:4), and it closed those verses on people who think and people who reason. Then it turns: wa-in ta'jab fa-'ajabun qawluhum, and if you wonder, then wondrous is their saying. Al-Baghawi notes that the address is to the Messenger of Allah ﷺ, and describes wonder as a change in the self at the sight of what custom holds far-fetched.",
            "bn": "সূরাটি এইমাত্র শ্রোতাকে ঘুরিয়ে এনেছে বিছানো জমিন, জোড়ায় জোড়ায় ফল আর পাশাপাশি এমন সব ভূখণ্ডের পাশ দিয়ে, যারা একই পানি পান করে (১৩:৩ ও ১৩:৪)। আয়াত দুটি শেষ হয়েছে চিন্তাশীল আর বিবেকবান মানুষের কথায়। এবার সুর বদলায়: ওয়া ইন তা'জাব ফা'আজাবুন কাওলুহুম, আর যদি তুমি অবাক হও, তবে অবাক করার মতো তাদের এই কথা। বাগাভী জানান, সম্বোধনটি আল্লাহর রাসূল ﷺ-এর প্রতি। তাঁর ভাষায় বিস্ময় হলো মনের সেই পরিবর্তন, যা অভ্যাসের হিসাবে দূরের কোনো জিনিস দেখলে ঘটে।"
          },
          {
            "en": "Ma'arif al-Qur'an remarks that the verse does not spell out why the saying is so strange, and explains the silence by what came before. The earlier verses have already described the works of Allah's perfect power, He who brought all creation from non-being into being, so the listener holds the evidence before the objection is heard. The Muyassar links evidence and objection in the same way: if you wonder, Messenger, that they do not believe after these proofs, the greater wonder is what they say.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে, কথাটা কেন এত অদ্ভুত, আয়াত তা খুলে বলেনি। এই নীরবতার কারণ সে খোঁজে আগের আয়াতগুলোতে। সেখানে আল্লাহর পূর্ণ ক্ষমতার কাজগুলো বলা হয়ে গেছে, যিনি গোটা সৃষ্টিকে অস্তিত্বহীনতা থেকে অস্তিত্বে এনেছেন। তাই আপত্তি শোনার আগেই শ্রোতার হাতে প্রমাণ এসে গেছে। মুয়াসসারও প্রমাণ আর আপত্তিকে একইভাবে বাঁধে: হে রাসূল, এসব প্রমাণের পরও তারা ঈমান আনে না দেখে যদি অবাক হন, তবে তার চেয়ে বড় বিস্ময় তাদের এই কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder at What, Exactly",
          "bn": "কিসে এই বিস্ময়"
        },
        "p": [
          {
            "en": "The commentators do not agree on what the first wonder is. Al-Qurtubi's opening reading is personal: if you wonder, Muhammad, that they deny you after you had been, among them, the truthful and the trustworthy, then more wondrous still is their denial of the raising. At-Tabari looks at their worship: if you wonder at these idolaters, who take as gods things that can neither harm nor benefit. One view in al-Baghawi joins that worship to all they had seen of Allah's power, and Ma'arif brings both strands together, the refused prophet and the lifeless stones.",
            "bn": "প্রথম বিস্ময়টা কী নিয়ে, তাফসীরকারেরা সে ব্যাপারে একমত নন। কুরতুবীর প্রথম ব্যাখ্যাটি নবীজি ﷺ-এর নিজের জীবন ছুঁয়ে যায়: হে মুহাম্মাদ, তাদের কাছে আপনি ছিলেন সত্যবাদী, বিশ্বস্ত। এরপরও তারা আপনাকে অস্বীকার করে, এতে যদি অবাক হন, তবে তার চেয়েও বিস্ময়কর তাদের পুনরুত্থান অস্বীকার করা। তাবারী তাকান তাদের উপাসনার দিকে: এই মুশরিকরা এমন জিনিসকে উপাস্য বানায়, যা ক্ষতিও করতে পারে না, উপকারও না। বাগাভীর আনা একটি মত এর সঙ্গে জুড়ে দেয় আল্লাহর ক্ষমতার সেসব নিদর্শন, যা তারা দেখেছিল। মাআরিফুল কুরআন দুটি সূত্রই একসঙ্গে আনে: প্রত্যাখ্যাত নবী আর প্রাণহীন পাথর।"
          },
          {
            "en": "Others place the wonder inside the denial itself. For Ibn Kathir it is that they reject the return while they see Allah's signs and admit that He began things when they were nothing. Al-Baghawi's first reading is close to this, and al-Qurtubi records it too: they grant the Maker of the heavens, the earth and the many fruits of one earth, and then refuse the repeat. As-Sa'di allows two senses. You may be wondering at Allah's greatness and the many proofs of His oneness, and then their denial is the real marvel. Or you wonder at their words, and those words deserve it.",
            "bn": "অন্যরা বিস্ময়টাকে দেখেন অস্বীকারের ভেতরেই। ইবন কাসীরের কাছে অবাক করার বিষয় হলো, তারা আল্লাহর নিদর্শন দেখছে, এ-ও মানছে যে কিছুই যখন ছিল না তখন তিনিই সৃষ্টির সূচনা করেছেন, অথচ ফিরে আসাকে মানছে না। বাগাভীর প্রথম ব্যাখ্যাও এর কাছাকাছি। কুরতুবীও এটি উল্লেখ করেন: আসমান, জমিন আর একই মাটির নানা ফলের স্রষ্টাকে তারা মানে, তারপর দ্বিতীয়বার সৃষ্টির কথা উঠলেই বেঁকে বসে। সা'দী দুটি অর্থের সুযোগ রাখেন। হয়তো আপনি অবাক হচ্ছেন আল্লাহর মহত্ত্বে আর তাঁর একত্বের বহু প্রমাণে, তখন আসল বিস্ময় তাদের অস্বীকার। অথবা আপনি অবাক হচ্ছেন তাদের কথায়, আর সে কথা সত্যিই অবাক হওয়ার মতো।"
          },
          {
            "en": "Al-Qurtubi passes on one more view, under the words it is said: that the verse is about people who deny a Maker altogether. He answers that its arrangement points to the first and second readings, since it goes on to quote a question about being raised from dust. The sides are set down here as theirs, and none is chosen. They do meet in one place. Whichever reading is taken, the sentence quoted next is itself a thing to wonder at.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরও একটি মত আনেন: আয়াতটি তাদের নিয়ে, যারা কোনো স্রষ্টাকেই মানে না। তবে তাঁর মতে আয়াতের বিন্যাস প্রথম ও দ্বিতীয় ব্যাখ্যার দিকেই ইশারা করে, কারণ এরপরই উদ্ধৃত হয়েছে মাটি থেকে আবার ওঠার প্রশ্ন। মতগুলো এখানে যাঁর যাঁর নামে রাখা হলো, কোনোটিকে বেছে নেওয়া হলো না। একটা জায়গায় অবশ্য সবাই মেলেন। যে ব্যাখ্যাই নেওয়া হোক, এর পরে উদ্ধৃত বাক্যটি নিজেই এক বিস্ময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Dust, With No Bones Named",
          "bn": "শুধু মাটি, হাড়ের কথা নেই"
        },
        "p": [
          {
            "en": "A-idha kunna turaban a-inna la-fi khalqin jadid: when we are dust, shall we really be in a new creation? At-Tabari fills in what they meant: once we are dust, and have decayed and ceased to be, will our making be renewed, and shall we be returned as a new creation, just as we were before we died? He hears in it a denial of Allah's power and a refusal of reward, punishment and the raising after death. As-Sa'di gives its tone: this is far off, utterly impossible, or so they claimed.",
            "bn": "আ-ইযা কুন্না তুরাবান আ-ইন্না লাফী খালকিন জাদীদ: আমরা যখন মাটি হয়ে যাব, তখন কি সত্যিই নতুন সৃষ্টিতে আসব? তারা কী বোঝাতে চেয়েছিল, তাবারী তা খুলে বলেন: আমরা মাটি হয়ে, ক্ষয়ে গিয়ে, নিঃশেষ হয়ে যাওয়ার পর কি আমাদের আবার গড়া হবে, মৃত্যুর আগে যেমন ছিলাম ঠিক তেমন নতুন সৃষ্টি হয়ে ফিরব? তিনি এতে শোনেন আল্লাহর ক্ষমতাকে মিথ্যা বলা, আর পুরস্কার, শাস্তি ও মৃত্যুর পরের পুনরুত্থানকে অস্বীকার করা। সা'দী ধরিয়ে দেন কথার সুরটা: এ তো বহু দূরের কথা, একেবারেই অসম্ভব, অন্তত তাদের দাবি তা-ই।"
          },
          {
            "en": "The objection returns across the Qur'an: bones and crumbled fragments in 17:49, dust and bones in 23:82, 37:16 and 56:47. Here only dust is named. The closing words, a new creation, are heard again in 34:7, which Ma'arif al-Qur'an sets beside this verse. There the deniers point in mockery to a man who tells people that, once torn completely to pieces, they will be created anew. In that scene they hold up the promise as the strange thing. This verse calls their own sentence strange.",
            "bn": "আপত্তিটি কুরআনে বারবার ফিরে আসে: ১৭:৪৯ আয়াতে হাড় আর চূর্ণ টুকরোর কথায়, ২৩:৮২, ৩৭:১৬ ও ৫৬:৪৭ আয়াতে মাটি ও হাড়ের কথায়। এখানে নাম এসেছে শুধু মাটির। শেষের 'নতুন সৃষ্টি' কথাটি আবার শোনা যায় ৩৪:৭ আয়াতে, যেটি মাআরিফুল কুরআন এ আয়াতের পাশে রাখে। সেখানে অস্বীকারকারীরা ঠাট্টা করে এমন এক মানুষের দিকে আঙুল তোলে, যিনি বলেন, পুরোপুরি ছিন্নভিন্ন হয়ে যাওয়ার পরও মানুষকে নতুন করে সৃষ্টি করা হবে। ওই দৃশ্যে তারা ওয়াদাটাকেই আজব বলে তুলে ধরে। আর এখানে আয়াত আজব বলছে তাদের নিজেদের কথাকে।"
          },
          {
            "en": "The question is asked twice, on a-idha and again on a-inna. The grammarians at-Tabari quotes explain this in different ways, but they put the real question on the second: not when we are dust, but shall we be made anew. The reciters differ as well. Al-Baghawi reports that Nafi', al-Kisa'i and Ya'qub ask only at the first word, Abu Ja'far and Ibn 'Amir only at the second, and the rest at both, as the Arabic above has it.",
            "bn": "প্রশ্নটা করা হয়েছে দুবার, একবার আ-ইযা শব্দে, আবার আ-ইন্না শব্দে। তাবারী যে ব্যাকরণবিদদের কথা আনেন, তাঁরা এর ব্যাখ্যা দেন ভিন্ন ভিন্নভাবে, তবে আসল প্রশ্নটা রাখেন দ্বিতীয় জায়গায়: কখন মাটি হব তা নয়, আবার সৃষ্টি হব কি না। কারীদের পাঠেও ভিন্নতা আছে। বাগাভী জানান, নাফি', কিসাঈ ও ইয়াকূব প্রশ্ন রাখেন শুধু প্রথম শব্দে, আবু জা'ফর ও ইবন আমির শুধু দ্বিতীয় শব্দে, আর বাকিরা দুই জায়গাতেই, উপরের আরবিতে যেমন আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Making Is Harder",
          "bn": "কোন সৃষ্টিটা কঠিন"
        },
        "p": [
          {
            "en": "Ibn Kathir turns their own admission into the argument. They accept that Allah began things that were once nothing worth mentioning, so they have already granted, and seen, something more wondrous than what they reject. Everyone with knowledge and reason knows, he says, that creating the heavens and the earth is greater than creating people, and that for Him who began creation, repeating it is easy. He quotes 46:33, where He who created the heavens and the earth, and did not fail in creating them, is able to give life to the dead. The article on 40:57 takes that comparison further.",
            "bn": "ইবন কাসীর তাদের স্বীকারোক্তিকেই যুক্তি বানিয়ে দেন। তারা মানে, যা একসময় উল্লেখ করার মতো কিছুই ছিল না, আল্লাহ তার সূচনা করেছেন। তার মানে যেটা তারা অস্বীকার করছে, তার চেয়েও বিস্ময়কর জিনিস তারা আগেই মেনে নিয়েছে, চোখেও দেখেছে। তিনি বলেন, জ্ঞান ও বিবেক আছে এমন প্রত্যেকেই জানে, আসমান-জমিনের সৃষ্টি মানুষ সৃষ্টির চেয়ে বড়, আর যিনি সৃষ্টির সূচনা করেছেন, আবার সৃষ্টি করা তাঁর জন্য সহজ। তিনি ৪৬:৩৩ আয়াত উদ্ধৃত করেন: যিনি আসমান ও জমিন সৃষ্টি করেছেন আর তা সৃষ্টি করতে অপারগ হননি, তিনি মৃতকে জীবন দিতেও সক্ষম। ৪০:৫৭ আয়াতের আলোচনায় এই তুলনাটি আরও বিস্তারে আছে।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, draws the question from their own bodies. They had seen Allah's power and the likenesses He struck for them, and He had shown them the life of the dead in the dead earth. Do they not see that they were created from a drop? Then which is harder, creation from a drop or creation from dust and bones? Al-Baghawi adds that people's hearts are settled on this: repeating is easier than beginning. What easier means when it is said of Allah is explored under 30:27.",
            "bn": "তাবারীর বর্ণনায় ইবন যায়দ প্রশ্নটা তোলেন তাদের নিজেদের শরীর থেকেই। তারা আল্লাহর ক্ষমতা দেখেছে, তাঁর দেওয়া দৃষ্টান্তও দেখেছে। মৃত জমিনে মৃতের জীবন পাওয়াও আল্লাহ তাদের দেখিয়েছেন। তারা কি দেখে না, তাদের সৃষ্টি করা হয়েছে এক ফোঁটা থেকে? তাহলে কোনটা কঠিন, এক ফোঁটা থেকে সৃষ্টি, নাকি মাটি আর হাড় থেকে? বাগাভী যোগ করেন, মানুষের মনে এ কথা বসে আছে যে শুরু করার চেয়ে আবার করা সহজ। আল্লাহর বেলায় 'সহজ' বলতে কী বোঝায়, সে আলোচনা আছে ৩০:২৭ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Comparison Slipped",
          "bn": "তুলনাটা যেখানে পিছলে গেল"
        },
        "p": [
          {
            "en": "As-Sa'di names the fault in the reasoning. In their ignorance they measured the power of the Creator by the power of the created. They saw that no creature could do such a thing, and supposed that it was closed to the Creator too. And they forgot, he adds, that Allah created them the first time when they were nothing. What they spoke as a hard question about Allah was really a report about themselves, about how far their own hands could reach. The articles on 17:49 and 36:78 follow the same false measure in other sayings.",
            "bn": "যুক্তির ভুলটা সা'দী সোজাসুজি ধরিয়ে দেন। অজ্ঞতার কারণে তারা স্রষ্টার ক্ষমতা মেপেছে সৃষ্টির ক্ষমতা দিয়ে। তারা দেখল, কোনো সৃষ্টিই এমন কাজ করতে পারে না। তাই ধরে নিল, স্রষ্টার পক্ষেও তা অসম্ভব। আর ভুলে গেল, তিনি বলেন, আল্লাহ তাদের প্রথমবার সৃষ্টি করেছিলেন যখন তারা কিছুই ছিল না। কথাটা তারা তুলেছিল আল্লাহ সম্পর্কে কঠিন এক প্রশ্ন হিসেবে। আসলে তা ছিল নিজেদেরই বিবরণ, নিজেদের হাত কতদূর পৌঁছায় তার হিসাব। একই ভুল মাপকাঠি তাদের অন্য কথায় কীভাবে এসেছে, তা আছে ১৭:৪৯ ও ৩৬:৭৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ma'arif al-Qur'an arrives at the same place: they failed to recognise Allah's power and pictured it on the analogy of their own. It adds a detail about effort. When people make something new, the difficulties come the first time, and making it again is easy. By their own experience, then, the second making should have troubled them less than the first. As for dust scattered far and wide, it points to the living body, which Allah has already put together from many places, a reflection set out in the article on 50:4.",
            "bn": "মাআরিফুল কুরআনও একই জায়গায় পৌঁছায়: তারা আল্লাহর ক্ষমতা চিনতে পারেনি, তাকে ভেবেছে নিজেদের ক্ষমতার মতো করে। মানুষের পরিশ্রম নিয়েও সে একটা কথা বলে। মানুষ যখন নতুন কিছু বানায়, কষ্টটা হয় প্রথমবারে, আবার বানানো সহজ হয়ে যায়। তাহলে নিজেদের অভিজ্ঞতা থেকেই তো দ্বিতীয় সৃষ্টিটা তাদের কাছে প্রথমটার চেয়ে কম কঠিন লাগার কথা। আর দূর-দূরান্তে ছড়িয়ে পড়া ধুলোর প্রশ্নে সে দেখায় জীবিত দেহটাকেই, যা আল্লাহ নানা জায়গা থেকে এনে আগেই গড়ে দিয়েছেন; এই ভাবনাটি আছে ৫০:৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those, Three Times Over",
          "bn": "ওরাই, ওরাই, ওরাই"
        },
        "p": [
          {
            "en": "After the quotation the verse says ula'ika, those, three times: those who disbelieved in their Lord, those with collars on their necks, those who are companions of the Fire. Each adds a step: what they have done, what is on them, where they stay. At-Tabari explains the companions as inhabitants who neither die in the Fire nor leave it. Their question was about dust, yet the verse hears it as a matter between them and their Lord, who made people out of dust to begin with.",
            "bn": "উদ্ধৃতির পর আয়াত উলাইকা, অর্থাৎ 'ওরাই' কথাটি বলে তিনবার: ওরাই তাদের রবকে অস্বীকার করেছে, ওদেরই গলায় বেড়ি, ওরাই আগুনের অধিবাসী। প্রতিবার কথা এক ধাপ এগোয়: তারা কী করেছে, তাদের উপর কী আছে, তারা কোথায় থাকবে। তাবারী অধিবাসী কথাটির ব্যাখ্যা দেন: তারা আগুনের বাসিন্দা, সেখানে মরবেও না, সেখান থেকে বেরও হবে না। তারা প্রশ্ন করেছিল মাটি নিয়ে, কিন্তু আয়াত সেটিকে দেখছে তাদের আর তাদের রবের মধ্যকার ব্যাপার হিসেবে, যিনি মানুষকে শুরুতে মাটি থেকেই বানিয়েছেন।"
          },
          {
            "en": "What exactly did they deny of their Lord? The commentaries word it differently. At-Tabari: they rejected their Lord's power and called His Messenger a liar. As-Sa'di: they rejected His oneness, the plainest and clearest of things, and so such words from them are no surprise. The Muyassar: they denied the Lord who brought them into being from nothing. Ma'arif goes furthest and says that in reality they deny the very existence of their Lord. Each hears more in the sentence than a puzzle about dust.",
            "bn": "রবের ঠিক কী তারা অস্বীকার করেছিল? তাফসীরগুলোর ভাষা এখানে আলাদা। তাবারী: তারা রবের ক্ষমতা অস্বীকার করেছে আর তাঁর রাসূলকে মিথ্যা বলেছে। সা'দী: তারা অস্বীকার করেছে তাঁর একত্ব, যা সবচেয়ে প্রকাশ্য ও স্পষ্ট সত্য, তাই এমন কথা তাদের মুখে অপ্রত্যাশিত নয়। মুয়াসসার: তারা অস্বীকার করেছে সেই রবকে, যিনি তাদের অস্তিত্বহীনতা থেকে অস্তিত্বে এনেছেন। মাআরিফুল কুরআন সবচেয়ে দূর পর্যন্ত যায়, বলে, আসলে তারা রবের অস্তিত্বই অস্বীকার করে। প্রত্যেকেই এ বাক্যে মাটি নিয়ে একটা ধাঁধার চেয়ে বেশি কিছু শোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Collar Then, or Now",
          "bn": "বেড়ি সেদিনের, নাকি এখনকার"
        },
        "p": [
          {
            "en": "Al-aghlal is the plural of ghull, which al-Qurtubi defines as a band that ties the hand to the neck. At-Tabari, al-Baghawi and the Muyassar place it on the Day of Resurrection. So does al-Qurtubi, who proves it from 40:71 and 40:72, where the collars are on their necks as they are dragged through scalding water and then burned in the Fire. Ibn Kathir's gloss is close to that: they will be dragged by them in the Fire.",
            "bn": "আল-আগলাল শব্দটি গুল্ল-এর বহুবচন। কুরতুবী এর সংজ্ঞা দেন: এমন বেড়ি, যা দিয়ে হাতকে গলার সঙ্গে বাঁধা হয়। তাবারী, বাগাভী আর মুয়াসসার একে রাখেন কিয়ামতের দিনে। কুরতুবীও তা-ই বলেন, আর দলিল আনেন ৪০:৭১ ও ৪০:৭২ থেকে, যেখানে গলায় বেড়ি নিয়ে তাদের টেনে নেওয়া হয় ফুটন্ত পানিতে, তারপর পোড়ানো হয় আগুনে। ইবন কাসীরের ব্যাখ্যাও এর কাছাকাছি: এই বেড়ি ধরেই তাদের আগুনে টেনে নেওয়া হবে।"
          },
          {
            "en": "Two other readings bring the collar nearer. Al-Qurtubi passes on, without a name, that the collars are their evil deeds, which cling to them. As-Sa'di reads them as what holds them back from guidance: they were called to faith and did not believe, guidance was offered and they did not take it, and their hearts were turned as a penalty for refusing it the first time. The readings are left side by side. Necks that carry a collar or a record are also the subject of the articles on 36:9 and 17:13.",
            "bn": "আরও দুটি ব্যাখ্যা বেড়িটাকে কাছে নিয়ে আসে। কুরতুবী কারও নাম না নিয়ে উল্লেখ করেন, বেড়ি হলো তাদের মন্দ আমল, যা তাদের সঙ্গে লেগে থাকে। সা'দী বলেন, এ হলো সেই বাধা যা তাদের হেদায়েত থেকে আটকে রাখে। তাদের ঈমানের দিকে ডাকা হয়েছিল, তারা ঈমান আনেনি। হেদায়েত সামনে রাখা হয়েছিল, তারা নেয়নি। প্রথমবার না মানার শাস্তি হিসেবে তাদের অন্তর উল্টে দেওয়া হয়েছে। ব্যাখ্যাগুলো পাশাপাশিই রাখা হলো। গলায় বেড়ি বা আমলনামার কথা আরও আছে ৩৬:৯ ও ১৭:১৩ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Any Doubter",
          "bn": "সংশয়ী কারও উপর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: deniers in the Prophet's ﷺ time, the words they said about the raising, and what Allah says of them. It licenses nothing against any living person or community. A relative who is unsure about life after death, a student who asks how the dead can be raised, a neighbour of another belief: none of them is handed to us here to be judged. The collar and the Fire are in Allah's sentence, not in ours.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতে যাদের কথা আছে, আয়াত শুধু তাদেরই কথা বলে: নবী ﷺ-এর সময়ের অস্বীকারকারীরা, পুনরুত্থান নিয়ে তাদের কথা, আর তাদের সম্পর্কে আল্লাহর কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। যে আত্মীয় মৃত্যুর পরের জীবন নিয়ে নিশ্চিত নন, যে ছাত্র জানতে চায় মৃতকে কীভাবে ওঠানো হবে, যে প্রতিবেশীর বিশ্বাস আলাদা, তাঁদের কাউকেই বিচারের জন্য আমাদের হাতে তুলে দেওয়া হয়নি। বেড়ি আর আগুনের কথা আল্লাহর, আমাদের রায় নয়।"
          },
          {
            "en": "The commentaries read here attach no hadith to this verse, so none is quoted. The article on 16:38 carries a narration from al-Bukhari's Sahih on the claim that Allah cannot create a person again. The surah moves on to the punishment they want hurried in 13:6, and then to Allah's knowledge, of every womb in 13:8 and of all that is unseen in 13:9.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। আল্লাহ মানুষকে আবার সৃষ্টি করতে পারবেন না, এই দাবি নিয়ে বুখারীর সহীহ গ্রন্থের একটি বর্ণনা আছে ১৬:৩৮ আয়াতের আলোচনায়। সূরা এরপর যায় ১৩:৬ আয়াতে, যেখানে তারা শাস্তি তাড়াতাড়ি চায়। তারপর আসে আল্লাহর জ্ঞানের কথা, ১৩:৮ আয়াতে প্রতিটি গর্ভ নিয়ে, আর ১৩:৯ আয়াতে সব অদেখা নিয়ে।"
          },
          {
            "en": "For a believer the mirror is the measuring. I may never say their sentence, and still look at a hardened heart, a broken family or a long-unanswered prayer and decide that nothing new can come of it, because I could not bring it about. The next time the words it cannot happen rise in you, ask whose hands you are picturing. Then look at your own: a drop once, fed from places you cannot name, and alive today by the One who has promised to raise you.",
            "bn": "মুমিনের জন্য আয়নাটা আছে ওই মাপার জায়গায়। তাদের কথা আমি হয়তো কখনো মুখে আনব না। তবু একটা শক্ত হয়ে যাওয়া অন্তর, একটা ভাঙা পরিবার বা বহুদিন ধরে করা কোনো দোয়ার দিকে তাকিয়ে ধরে নিতে পারি, এখান থেকে নতুন কিছু আর হবে না, কারণ আমি তো পারতাম না। এরপর যখন মনে 'এ হতেই পারে না' কথাটা জাগবে, নিজেকে জিজ্ঞেস করুন, কার হাতের কথা ভাবছি? তারপর নিজের হাত দুটির দিকে তাকান। একদিন এক ফোঁটা ছিল, বেড়ে উঠেছে এমন সব জায়গার খাবারে, যার নামও আপনি জানেন না। আজ তা সচল একমাত্র তাঁরই দেওয়া জীবনে, যিনি আপনাকে আবার ওঠানোর ওয়াদা করেছেন।"
          }
        ]
      }
    ]
  },
  "13:6": {
    "sections": [
      {
        "h": {
          "en": "Asking for the Blow First",
          "bn": "আগে আঘাতটাই চাওয়া"
        },
        "p": [
          {
            "en": "The preceding verse, 13:5, reported the deniers' scoffing question: once we are dust, will we really be a new creation? This verse adds a second thing they said and did: wa-yasta'jilunaka bi-s-sayyi'ati qabla l-hasana, they urge you to hasten the evil before the good. Al-Baghawi defines isti'jal as seeking to bring a matter forward before its time has come. The verb carries the whole posture: not asking whether a warning is true, but demanding that it arrive now, as if its arrival were in their gift.",
            "bn": "আগের আয়াত ১৩:৫ জানিয়েছিল, অস্বীকারকারীরা ঠাট্টার সুরে প্রশ্ন করত: মাটি হয়ে যাওয়ার পর আমরা কি সত্যিই নতুন সৃষ্টি হব? এ আয়াত তাদের আরেকটি কথা ও আচরণ যোগ করে: ওয়া ইয়াসতা'জিলূনাকা বিস-সাইয়্যিআতি কাবলাল হাসানাহ, তারা কল্যাণের আগে অকল্যাণ নিয়ে আসার জন্য তোমাকে তাড়া দেয়। বাগাভী ইসতি'জালের সংজ্ঞা দেন এভাবে: কোনো বিষয়ের সময় আসার আগেই তাকে এগিয়ে আনতে চাওয়া। পুরো মনোভাবটা এই ক্রিয়ার ভেতরেই আছে। সতর্কবাণী সত্য কি না, তারা সে প্রশ্ন করছে না। তারা দাবি করছে, ওটা এখনই আসুক, যেন আসা না-আসা তাদের হাতে।"
          },
          {
            "en": "What are the evil and the good? At-Tabari answers that the idolaters of the Prophet's own people sought affliction and punishment before ease and well-being. Qatada, in a report at-Tabari gives, puts it more briefly: punishment before well-being. Al-Baghawi says the same plainly: the sayyi'a here is punishment and the hasana is well-being. Ibn Kathir glosses the evil simply as the punishment. The sayyi'a here is not a sin they committed but a calamity they requested.",
            "bn": "অকল্যাণ আর কল্যাণ বলতে কী বোঝানো হয়েছে? তাবারীর জবাব: নবী ﷺ-এর নিজ কওমের মুশরিকরা স্বস্তি ও নিরাপত্তার আগে বিপদ আর শাস্তি চাইত। তাবারী কাতাদার যে বর্ণনা আনেন, তাতে কথাটা আরও ছোট: নিরাপত্তার আগে শাস্তি। বাগাভীও সোজাসুজি বলেন, এখানে সাইয়্যিআ মানে শাস্তি, আর হাসানা মানে নিরাপদ সুস্থ অবস্থা। ইবন কাসীর অকল্যাণের ব্যাখ্যা দেন শুধু শাস্তি বলে। তাহলে সাইয়্যিআ এখানে তাদের করা কোনো গুনাহ নয়, বরং তাদের নিজেদের চেয়ে নেওয়া বিপদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain Stones Down on Us",
          "bn": "আমাদের উপর পাথর বর্ষাও"
        },
        "p": [
          {
            "en": "Several commentators give the request its words from another surah. At-Tabari says they would say: O Allah, if this is the truth from You, rain stones down on us from the sky or bring us a painful punishment, the prayer recorded in 8:32. Qatada's report in at-Tabari names them as the idolaters of the Arabs and quotes the same verse. Al-Baghawi and as-Sa'di cite it too. Al-Qurtubi gives it more cautiously, under qila, it is said.",
            "bn": "বেশ কয়েকজন তাফসীরকার এই দাবির ভাষা আনেন আরেক সূরা থেকে। তাবারী বলেন, তারা বলত: হে আল্লাহ, এটা যদি তোমার পক্ষ থেকে সত্য হয়, তবে আমাদের উপর আকাশ থেকে পাথর বর্ষণ করো, অথবা আমাদের উপর যন্ত্রণাদায়ক শাস্তি নিয়ে এসো। এই দোআ আছে ৮:৩২ আয়াতে। তাবারীর আনা কাতাদার বর্ণনায় তাদের পরিচয় আরবের মুশরিকরা, আর সেখানেও একই আয়াত উদ্ধৃত। বাগাভী আর সা'দীও এটি উল্লেখ করেন। কুরতুবী এটা আনেন আরও সাবধানে, 'কীলা', অর্থাৎ 'বলা হয়' দিয়ে।"
          },
          {
            "en": "Why would anyone pray for their own ruin? The commentators read different motives into it. Al-Baghawi says the idolaters of Makka asked for punishment in place of well-being out of mockery. Ibn Kathir traces it to the depth of their denial, disbelief and stubbornness. As-Sa'di sees a reasoning error underneath: they had been warned and shown proofs, and they took Allah's forbearance with them, His not seizing them at once for their sins, as evidence that they were in the right.",
            "bn": "নিজের সর্বনাশের জন্য কেউ দোআ করে কেন? তাফসীরকারেরা এর পেছনে ভিন্ন ভিন্ন কারণ দেখেন। বাগাভী বলেন, মক্কার মুশরিকরা ঠাট্টা করেই নিরাপত্তার বদলে শাস্তি চাইত। ইবন কাসীর এর মূল খোঁজেন তাদের অস্বীকার, কুফর আর একগুঁয়েমির তীব্রতায়। সা'দী এর নিচে একটা ভুল যুক্তি দেখতে পান। তাদের উপদেশ দেওয়া হয়েছিল, প্রমাণও দেখানো হয়েছিল। কিন্তু আল্লাহ তাদের প্রতি সহনশীল ছিলেন, গুনাহের জন্য সঙ্গে সঙ্গে পাকড়াও করেননি। এই সহনশীলতাকেই তারা ধরে নিল নিজেদের সত্যে থাকার প্রমাণ বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the dare as a sign that they took divine punishment to be very far off, or practically impossible, and answers from the verse itself: punishments have already struck peoples before them, so why treat this one as remote? Mockery, stubbornness, false inference, disbelief in the threat: the motives differ, but they meet in a single behaviour, treating a warning as a bluff to be called.",
            "bn": "মাআরিফুল কুরআন এই স্পর্ধায় দেখে, আল্লাহর শাস্তিকে তারা ভাবত অনেক দূরের, কার্যত অসম্ভব ব্যাপার। জবাবও সে দেয় আয়াত থেকেই: তাদের আগের জাতিগুলোর উপর শাস্তি তো সত্যিই এসেছে, তাহলে এটাকে দূরের ভাবা কেন? ঠাট্টা, একগুঁয়েমি, ভুল সিদ্ধান্ত, হুমকিতে অবিশ্বাস: কারণগুলো ভিন্ন, কিন্তু সব মিলে যায় একই আচরণে। সতর্কবাণীকে ফাঁকা হুমকি ধরে নিয়ে তাকে পরীক্ষা করতে চাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahead of Which Good",
          "bn": "কোন কল্যাণের আগে"
        },
        "p": [
          {
            "en": "The commentators part ways on what the hasana is that the evil was asked to come ahead of. For at-Tabari, Qatada and al-Baghawi it is well-being, 'afiya: they wanted the blow before the safety. Al-Muyassar reads it differently: the deniers hasten the punishment that Allah has not hurried upon them, before the faith by which safety and good deeds are hoped for. Al-Qurtubi records this second reading too, with qila. On it, the good they skipped past was their own believing, which would have made the punishment unnecessary.",
            "bn": "কোন হাসানার আগে অকল্যাণ চাওয়া হয়েছিল, এ নিয়ে তাফসীরকারদের পথ আলাদা হয়ে যায়। তাবারী, কাতাদা আর বাগাভীর মতে এটা 'আফিয়া, নিরাপদ সুস্থ অবস্থা। তারা নিরাপত্তার আগে আঘাত চেয়েছিল। মুয়াসসার পড়ে অন্যভাবে। অস্বীকারকারীরা সেই শাস্তির জন্য তাড়াহুড়া করে, যা আল্লাহ তাদের উপর তাড়াতাড়ি নামাননি, আর তা চায় ঈমানের আগে, যে ঈমানের মাধ্যমে নিরাপত্তা আর নেক আমলের আশা করা যায়। কুরতুবীও 'কীলা' দিয়ে এই দ্বিতীয় ব্যাখ্যাটি রাখেন। এ পাঠে তারা যে কল্যাণ ডিঙিয়ে গেল, তা ছিল তাদের নিজেদের ঈমান আনা, যা শাস্তিকেই অপ্রয়োজনীয় করে দিত।"
          },
          {
            "en": "Both readings keep the contrast between what they demanded and what was on offer, and the verse does not force a choice. Al-Qurtubi's report from Qatada adds a remark: they sought punishment before well-being, and Allah has ruled that punishment for this community is deferred to the Day of Resurrection. On that view the dare asked for something already set at another time, much as al-Muyassar speaks of a punishment Allah has not hurried upon them.",
            "bn": "দুই ব্যাখ্যাতেই বৈপরীত্যটা থেকে যায়: তারা যা দাবি করছিল, আর তাদের সামনে যা রাখা ছিল। আয়াত কোনো একটিকে বেছে নিতে বাধ্য করে না। কুরতুবীর আনা কাতাদার বর্ণনায় আরেকটি মন্তব্যও আছে: তারা নিরাপত্তার আগে শাস্তি চেয়েছিল, আর আল্লাহ ফায়সালা করে রেখেছেন যে এই উম্মতের শাস্তি কিয়ামত দিবস পর্যন্ত পিছিয়ে থাকবে। এ দৃষ্টিতে তাদের চ্যালেঞ্জ এমন জিনিস চাইছিল, যার সময় আগেই অন্যত্র ঠিক করা। মুয়াসসারও তো বলে, এ শাস্তি আল্লাহ তাদের উপর তাড়াতাড়ি নামাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Dare, Elsewhere",
          "bn": "একই স্পর্ধা, অন্য সূরায়"
        },
        "p": [
          {
            "en": "Ibn Kathir does not treat the demand as a lone outburst; he gathers verses where the same people make it in other words. In 15:6 to 15:8 they call the Prophet ﷺ mad and ask why he brings no angels, and hear that angels descend only with the truth, and then there is no respite. In 29:53 and 29:54 they ask him to hasten the punishment; but for a term already named, it would have come. In 70:1 a questioner asks about a punishment bound to fall.",
            "bn": "ইবন কাসীর এই দাবিকে একবারের উত্তেজনা হিসেবে দেখেন না। তিনি এমন কয়েকটি আয়াত একত্র করেন, যেখানে একই লোকেরা অন্য ভাষায় একই দাবি তোলে। ১৫:৬ থেকে ১৫:৮ আয়াতে তারা নবী ﷺ-কে পাগল বলে, জানতে চায় তিনি ফেরেশতা নিয়ে আসেন না কেন। জবাব আসে: ফেরেশতা নামে কেবল সত্যসহ, আর তখন আর অবকাশ থাকে না। ২৯:৫৩ ও ২৯:৫৪ আয়াতে তারা শাস্তি তাড়াতাড়ি আনতে বলে, আর তাদের জানানো হয়, আগে থেকে নির্ধারিত মেয়াদ না থাকলে তা এসেই যেত। ৭০:১ আয়াতে এক প্রশ্নকারী এমন শাস্তির কথা জিজ্ঞেস করে, যা আসবেই।"
          },
          {
            "en": "Two more complete the list. In 38:16 they say: our Lord, hasten our share to us before the Day of Reckoning, which Ibn Kathir glosses as our reckoning and our punishment. And 42:18 sets the two kinds of people side by side: those who do not believe in the Hour seek to hasten it, while the believers fear it and know it is the truth. The same coming event breeds impatience in the denier and a sober fear in the believer.",
            "bn": "তাঁর তালিকা পূর্ণ হয় আরও দুটি আয়াতে। ৩৮:১৬ আয়াতে তারা বলে: হে আমাদের রব, হিসাবের দিনের আগেই আমাদের প্রাপ্য আমাদের দিয়ে দাও। ইবন কাসীর এর ব্যাখ্যা দেন: আমাদের হিসাব আর আমাদের শাস্তি। আর ৪২:১৮ আয়াত দুই ধরনের মানুষকে পাশাপাশি দাঁড় করায়। যারা কিয়ামতে বিশ্বাস করে না, তারা তা তাড়াতাড়ি চায়। আর মুমিনরা তাকে ভয় করে এবং জানে তা সত্য। একই আসন্ন ঘটনা অস্বীকারকারীর মনে জাগায় অধৈর্য, আর বিশ্বাসীর মনে জাগায় সংযত ভয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Punishments That Became Lessons",
          "bn": "শাস্তি যখন শিক্ষা হয়ে থাকে"
        },
        "p": [
          {
            "en": "The verse's first answer is wa-qad khalat min qablihimu l-mathulat: and exemplary punishments have already passed before them. At-Tabari defines al-mathulat as punishments that make an example of those they strike, and says the deniers knew what had befallen earlier nations that disobeyed their Lord and called their messengers liars. He lists them: a nation transformed into apes and another into swine, a nation destroyed by the quake, and another by the swallowing of the earth. These, he says, are the mathulat Allah meant.",
            "bn": "আয়াতের প্রথম জবাব: ওয়া কাদ খালাত মিন কাবলিহিমুল মাসুলাত, তাদের আগে দৃষ্টান্তমূলক শাস্তিগুলো তো ঘটে গেছে। তাবারী আল-মাসুলাতের সংজ্ঞা দেন এমন শাস্তি হিসেবে, যা যাদের উপর আসে তাদের দৃষ্টান্ত বানিয়ে দেয়। তিনি বলেন, যে জাতিগুলো রবের নাফরমানি করেছিল আর রাসূলদের মিথ্যা বলেছিল, তাদের কী পরিণতি হয়েছিল, অস্বীকারকারীরা তা জানত। তিনি গুনে দেখান: এক জাতিকে বানর আর আরেক জাতিকে শূকরে রূপান্তরিত করা হয়েছিল, এক জাতি ধ্বংস হয়েছিল ভূমিকম্পে, আরেক জাতি মাটিতে ধসে গিয়ে। তাঁর মতে আল্লাহ মাসুলাত বলতে এগুলোকেই বুঝিয়েছেন।"
          },
          {
            "en": "The early authorities at-Tabari cites do not all say the same thing. Qatada calls the mathulat Allah's blows among the nations, and in another report simply the punishments. Ibn Zayd says they are the torment by which Allah made examples of nations when they disobeyed Him and His messengers, and that its news had reached the deniers. Mujahid glosses the word as al-amthal, likenesses or examples, a wider sense. Ash-Sha'bi narrows it sharply: the apes and the swine, he says, are the mathulat.",
            "bn": "তাবারী যে পূর্বসূরিদের কথা আনেন, তাঁরা সবাই এক কথা বলেন না। কাতাদা মাসুলাতকে বলেন জাতিগুলোর উপর আল্লাহর আঘাত, আরেক বর্ণনায় শুধু শাস্তিগুলো। ইবন যায়দ বলেন, এটা সেই আযাব, যা দিয়ে আল্লাহ জাতিগুলোকে দৃষ্টান্ত বানিয়েছেন, যখন তারা তাঁর ও তাঁর রাসূলদের নাফরমানি করেছিল, আর সে খবর অস্বীকারকারীদের কাছে পৌঁছেও গিয়েছিল। মুজাহিদ শব্দটির ব্যাখ্যা দেন আল-আমসাল, অর্থাৎ উপমা বা দৃষ্টান্ত, যা আরও প্রশস্ত অর্থ। শা'বী অর্থটাকে একেবারে সরু করে আনেন: তাঁর মতে বানর আর শূকরই হল মাসুলাত।"
          },
          {
            "en": "The later commentators keep the sense of a lesson. Ibn Kathir has Allah say, in effect, that He brought His vengeance on past nations and made them a mathula, a warning and an admonition for anyone who would take heed. As-Sa'di calls them Allah's dealings and days among the nations that denied, and asks: will these people not reflect on what happened to them and leave their ignorance? Ma'arif al-Qur'an defines the word as a punishment that disgraces its object before everyone and becomes a lesson for all others.",
            "bn": "পরের তাফসীরকারেরা শিক্ষার অর্থটা ধরে রাখেন। ইবন কাসীরের ব্যাখ্যায় আল্লাহ যেন বলছেন: আগের জাতিগুলোর উপর আমি আমার প্রতিশোধ নামিয়েছি, আর তাদের বানিয়েছি মাসুলা, যে উপদেশ নিতে চায় তার জন্য সতর্কবাণী আর নসিহত। সা'দী এগুলোকে বলেন অস্বীকারকারী জাতিগুলোর উপর আল্লাহর ঘটনাবলি ও দিনগুলো। তারপর প্রশ্ন করেন: এরা কি তাদের অবস্থা নিয়ে ভাববে না, নিজেদের অজ্ঞতা ছাড়বে না? মাআরিফুল কুরআন শব্দটির সংজ্ঞা দেয় এমন শাস্তি হিসেবে, যা শাস্তিপ্রাপ্তকে সবার সামনে লাঞ্ছিত করে আর বাকি সবার জন্য শিক্ষা হয়ে থাকে।"
          },
          {
            "en": "A note on the word's form. The singular of the common reading is mathula, like saduqa with its plural saduqat; at-Tabari, al-Baghawi and al-Qurtubi all give this. At-Tabari and al-Qurtubi report that the tribe of Tamim say muthulat, with the singular muthla, as ghurfa becomes ghurufat. Al-Qurtubi, quoting an-Nahhas, adds that al-A'mash is reported to have read muthlat and also mathlat. The variants touch the vowels only; the meaning, punishments that make an example, is not changed by any of them.",
            "bn": "শব্দটির গঠন নিয়ে ছোট্ট একটা কথা। প্রচলিত পাঠে একবচন মাসুলা, যেমন সাদুকা থেকে বহুবচন সাদুকাত। তাবারী, বাগাভী আর কুরতুবী সবাই এটা বলেন। তাবারী আর কুরতুবী জানান, তামীম গোত্র বলে মুসুলাত, যার একবচন মুসলা, যেমন গুরফা থেকে গুরুফাত। কুরতুবী নাহহাসের বরাতে যোগ করেন, আ'মাশ মুসলাত এবং মাসলাত, এই দুভাবেও পড়েছেন বলে বর্ণিত। এসব ভিন্নতা কেবল স্বরচিহ্নের। দৃষ্টান্তমূলক শাস্তি, এই অর্থ কোনোটিতেই বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiving Despite Their Wrong",
          "bn": "জুলুম সত্ত্বেও মাগফিরাত"
        },
        "p": [
          {
            "en": "Then comes the second answer, and it surprises: wa-inna rabbaka la-dhu maghfiratin li-n-nasi 'ala zulmihim, and indeed your Lord is the possessor of forgiveness for people despite their wrongdoing. At-Tabari carries a report from Ibn Abbas that reads the opening wa-inna here as but: but your Lord. The deniers had demanded the blow; the reply first speaks of covering. Al-Qurtubi relays from Ibn Abbas that this is the most hope-giving verse in the Book of Allah. The commentators then divide over how that forgiveness reaches people who are still doing wrong.",
            "bn": "তারপর আসে দ্বিতীয় জবাব, আর তা চমকে দেয়: ওয়া ইন্না রাব্বাকা লাযূ মাগফিরাতিন লিন-নাসি 'আলা যুলমিহিম, নিশ্চয়ই তোমার রব মানুষের জুলুম সত্ত্বেও তাদের প্রতি মাগফিরাতের মালিক। তাবারী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন, যাতে এখানকার শুরুর 'ওয়া ইন্না' পড়া হয়েছে 'কিন্তু' অর্থে: কিন্তু তোমার রব। অস্বীকারকারীরা আঘাত চেয়েছিল, অথচ জবাব প্রথমে ঢেকে রাখার কথা বলে। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এটি আল্লাহর কিতাবে সবচেয়ে বেশি আশা জাগানো আয়াত। তবে যারা এখনো জুলুম করে যাচ্ছে, তাদের কাছে এই মাগফিরাত কীভাবে পৌঁছায়, সে প্রশ্নে তাফসীরকারেরা ভাগ হয়ে যান।"
          },
          {
            "en": "Some tie the forgiveness to turning back. At-Tabari says your Lord covers the sins of whoever repents of them, leaving him unexposed on the Day of Resurrection and pardoning their punishment now and later; 'ala zulmihim means despite their having done what they did without His permission. Al-Muyassar likewise speaks of forgiving whoever repents: Allah opens the door of forgiveness and invites people in while they wrong themselves. Al-Qurtubi names two groups: the idolaters when they believe, and sinners when they repent.",
            "bn": "কেউ কেউ মাগফিরাতকে বাঁধেন ফিরে আসার সঙ্গে। তাবারী বলেন, মানুষের মধ্যে যে তার গুনাহ থেকে তওবা করে, তোমার রব তার গুনাহ ঢেকে রাখেন। কিয়ামতের দিন তাকে লাঞ্ছিত করেন না, আর দুনিয়ায় ও আখিরাতে সে গুনাহের শাস্তি মাফ করে দেন। তাঁর ব্যাখ্যায় 'আলা যুলমিহিম মানে, অনুমতি ছাড়াই তারা যা করেছে, তা সত্ত্বেও। মুয়াসসারও বলে, যে তওবা করে তার গুনাহ মাফের কথা। সে যোগ করে, মানুষ যখন নিজের উপর জুলুম করছে, তখনো আল্লাহ তাদের জন্য মাগফিরাতের দরজা খুলে দেন আর তাদের ডাকেন। কুরতুবী দুটি দলের নাম নেন: মুশরিকরা, যখন ঈমান আনে, আর গুনাহগাররা, যখন তওবা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beloved, or Physician",
          "bn": "প্রিয়জন, নয়তো চিকিৎসক"
        },
        "p": [
          {
            "en": "Others stress a forbearance that holds back punishment while the wrong goes on. Ibn Kathir says that but for His forbearance and pardon Allah would have hastened their punishment, citing 35:45: were Allah to take people to task for what they earned, He would not leave a creature on the earth's surface. He is pardoning and covering for people though they wrong and err by night and by day. This article takes no position on the theological question of forgiveness without repentance; the commentators' own words are reported as they stand.",
            "bn": "অন্যরা জোর দেন সেই সহনশীলতায়, যা জুলুম চলতে থাকার মধ্যেও শাস্তি আটকে রাখে। ইবন কাসীর বলেন, আল্লাহর সহনশীলতা আর ক্ষমা না থাকলে তিনি তাদের শাস্তি তাড়াতাড়িই দিতেন। এখানে তিনি ৩৫:৪৫ আয়াত আনেন: আল্লাহ যদি মানুষকে তাদের কৃতকর্মের জন্য পাকড়াও করতেন, তবে পৃথিবীর বুকে কোনো প্রাণীকেই ছাড়তেন না। তাঁর ভাষায় আল্লাহ মানুষকে ক্ষমা করেন, তাদের দোষ ঢেকে রাখেন, যদিও তারা দিনরাত জুলুম আর ভুল করে চলে। তওবা ছাড়া মাগফিরাত হয় কি না, এই আকীদাগত প্রশ্নে এ লেখা কোনো পক্ষ নেয় না। তাফসীরকারদের নিজেদের কথা যেমন আছে, তেমনই তুলে ধরা হল।"
          },
          {
            "en": "As-Sa'di holds both sides together in one picture. His good, kindness and pardon never stop descending to His servants, while their evil and disobedience never stop rising to Him. They disobey Him and He calls them to His door; they commit crimes and He does not cut off His goodness. If they repent, he says, He is their beloved, since He loves those who repent; if they do not, He is their physician, testing them with hardships to cleanse them of their faults. He then quotes 39:53: do not despair of the mercy of Allah.",
            "bn": "সা'দী দুই দিককে একই ছবিতে ধরে রাখেন। তাঁর কল্যাণ, অনুগ্রহ আর ক্ষমা বান্দাদের দিকে নামতেই থাকে, আর তাদের মন্দ আর নাফরমানি তাঁর দিকে উঠতেই থাকে। তারা তাঁর নাফরমানি করে, তিনি তাদের ডাকেন নিজের দরজায়। তারা অপরাধ করে, তিনি তাঁর কল্যাণ বন্ধ করেন না। সা'দী বলেন, তারা তওবা করলে তিনি তাদের প্রিয়জন, কারণ তিনি তওবাকারীদের ভালোবাসেন। আর তওবা না করলে তিনি তাদের চিকিৎসক। বিপদ দিয়ে তিনি তাদের পরীক্ষা করেন, যাতে তাদের দোষ থেকে পবিত্র করেন। এরপর তিনি ৩৯:৫৩ আয়াত উদ্ধৃত করেন: আল্লাহর রহমত থেকে নিরাশ হয়ো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Severe, Set Beside Forgiving",
          "bn": "ক্ষমার পাশেই কঠোরতা"
        },
        "p": [
          {
            "en": "The verse closes on wa-inna rabbaka la-shadidu l-'iqab: and indeed your Lord is severe in penalty. At-Tabari applies it to whoever perishes persisting in his sins, at the Resurrection if it is not hastened in this world, or in both. Though the sentence is shaped as information, he says, it is a threat to the idolaters of the Prophet's people, if they do not turn and repent before His vengeance falls. Al-Qurtubi, al-Muyassar and as-Sa'di likewise aim the severity at those who persist.",
            "bn": "আয়াত শেষ হয় এ কথায়: ওয়া ইন্না রাব্বাকা লাশাদীদুল 'ইকাব, আর নিশ্চয়ই তোমার রব শাস্তিদানে কঠোর। তাবারী এটি প্রয়োগ করেন তার উপর, যে গুনাহে অটল থেকে মারা যায়। দুনিয়ায় শাস্তি তাড়াতাড়ি না এলে কিয়ামতে আসবে, নয়তো দুই জায়গাতেই। তিনি বলেন, বাক্যটি খবরের আকারে এলেও আসলে এটা নবী ﷺ-এর কওমের মুশরিকদের প্রতি হুমকি, যদি তারা আল্লাহর প্রতিশোধ নেমে আসার আগে ফিরে না আসে আর তওবা না করে। কুরতুবী, মুয়াসসার আর সা'দীও কঠোরতার লক্ষ্য বানান তাদের, যারা জিদ ধরে থাকে।"
          },
          {
            "en": "Ibn Kathir explains why the two sentences sit together: so that hope and fear stay in balance. He points to verses built the same way, 6:147, 7:167, and 15:49 and 15:50, and says there are many more. Ma'arif al-Qur'an draws the warning out: people should not misread Allah's forgiveness and mercy and conclude that punishment cannot reach them. That is the deniers' own mistake in a gentler form, since they too had read His delay as safety.",
            "bn": "ইবন কাসীর বুঝিয়ে দেন, বাক্য দুটি কেন পাশাপাশি: যাতে আশা আর ভয়ের ভারসাম্য থাকে। তিনি একই গড়নের আয়াত দেখান, ৬:১৪৭, ৭:১৬৭, আর ১৫:৪৯ ও ১৫:৫০, এবং বলেন এমন আয়াত আরও অনেক। মাআরিফুল কুরআন সতর্কবাণীটা খুলে বলে: আল্লাহর মাগফিরাত আর রহমতকে ভুল বুঝে কেউ যেন ধরে না নেয় যে শাস্তি তার কাছে পৌঁছাতেই পারে না। এটা অস্বীকারকারীদের ভুলেরই নরম চেহারা। তারাও তো তাঁর বিলম্বকে নিরাপত্তা ধরে নিয়েছিল।"
          },
          {
            "en": "No commentator fetched here attaches a sound hadith to this verse. Ibn Kathir, via Ibn Abi Hatim, and al-Qurtubi relay a report from Sa'id ibn al-Musayyab setting words of the Prophet ﷺ on pardon and threat; neither grades it, so it is only mentioned. A general narration, not tied to the verse, keeps that balance. Muslim records in his Sahih (2755), from Abu Hurayra, that the Prophet ﷺ said: \"If the believer knew the punishment that is with Allah, no one would hope for His Garden; and if the disbeliever knew the mercy that is with Allah, no one would despair of His Garden\" (our translation).",
            "bn": "এখানে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর ইবন আবী হাতিমের সূত্রে, আর কুরতুবীও, সাঈদ ইবনুল মুসাইয়্যিবের একটি বর্ণনা আনেন, যাতে ক্ষমা ও হুমকির এই জোড়া নিয়ে নবী ﷺ-এর কথা বলে উল্লেখ আছে। তাঁরা কেউ এর মান নির্ধারণ করেননি, তাই এখানে শুধু উল্লেখ করা হল। এ আয়াতের সঙ্গে যুক্ত নয়, এমন একটি সাধারণ হাদীস একই ভারসাম্য ধরে রাখে। মুসলিম তাঁর সহীহ গ্রন্থে (২৭৫৫) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"আল্লাহর কাছে কী শাস্তি আছে তা যদি মুমিন জানত, তবে কেউ তাঁর জান্নাতের আশা করত না। আর আল্লাহর কাছে কী রহমত আছে তা যদি কাফির জানত, তবে কেউ তাঁর জান্নাত থেকে নিরাশ হত না\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "This needs saying plainly. The verse describes what particular deniers demanded and the answer they received; it licenses nothing against any living person or community, and no one may point at people today as those the mathulat await. Its demand falls on the reader instead. Where I have taken His patience with me for approval, the delay is room to return, a theme 12:110 and 13:11 take up from other sides. The verse asks me to turn back while forgiveness is still on offer.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু অস্বীকারকারীর দাবি আর তাদের পাওয়া জবাবের বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজকের কোনো মানুষকে দেখিয়ে কেউ বলতে পারে না যে মাসুলাত এদের জন্য অপেক্ষা করছে। আয়াতের দাবিটা বরং পাঠকের উপর। আমার প্রতি তাঁর ধৈর্যকে যদি আমি সম্মতি ভেবে থাকি, তবে এই বিলম্ব আসলে ফিরে আসার সুযোগ। ১২:১১০ আর ১৩:১১ আয়াত ভিন্ন দিক থেকে এ প্রসঙ্গ ছুঁয়ে যায়। মাগফিরাত এখনো যখন সামনে রাখা, তখনই ফিরে আসতে আয়াতটি আমাকে ডাকে।"
          }
        ]
      }
    ]
  },
  "13:7": {
    "sections": [
      {
        "h": {
          "en": "The Word They Had Just Heard",
          "bn": "যে শব্দ কানে বাজছিল"
        },
        "p": [
          {
            "en": "In each of its first four verses the surah has already used the word aya, sign. 13:1 speaks of the ayat of the Book. 13:2 says that Allah details the signs. 13:3 closes on signs for people who reflect, and 13:4 on signs for people who reason. The sky, the rivers, the fruit and the nightfall have all been named. Then comes wa-yaqulu lladhina kafaru: and those who disbelieve say, why has a sign not been sent down to him from his Lord? That count is this reflection's own.",
            "bn": "সূরার প্রথম চারটি আয়াতের প্রতিটিতেই আয়াত, অর্থাৎ নিদর্শন, শব্দটি এসে গেছে। ১৩:১-এ কিতাবের আয়াতের কথা। ১৩:২-এ আছে, আল্লাহ নিদর্শনগুলো খুলে খুলে বলেন। ১৩:৩ শেষ হয় চিন্তাশীলদের জন্য নিদর্শনের কথায়, আর ১৩:৪ বুদ্ধি খাটানো মানুষের জন্য নিদর্শনের কথায়। আকাশ, নদী, ফল, রাতের নেমে আসা, সবই বলা হয়ে গেছে। তারপর আসে ওয়া ইয়াকূলুল্লাযীনা কাফারূ: আর কাফিররা বলে, তার রবের কাছ থেকে তার উপর একটা নিদর্শন নামল না কেন? গোনাটা এ লেখার নিজের।"
          },
          {
            "en": "It is also the third saying or demand of the deniers in a row. In 13:5 they asked whether dust could become a new creation. In 13:6 they wanted the punishment hurried. Now they want a wonder. Ma'arif al-Qur'an takes these three verses together as the answer to the doubts of those who denied prophethood, and says that 13:8 then returns to the surah's main theme, the oneness of Allah. In Arabic the verse is fifteen words long. The demand takes nine of them, and the reply needs only six.",
            "bn": "অস্বীকারকারীদের কথা বা দাবি হিসেবে এটি পরপর তৃতীয়। ১৩:৫-এ তাদের প্রশ্ন ছিল, মাটি হয়ে যাওয়ার পর আবার কি নতুন সৃষ্টি হবে? ১৩:৬-এ তারা চেয়েছিল শাস্তি তাড়াতাড়ি আসুক। এবার চায় অলৌকিক কিছু। মাআরিফুল কুরআন এই তিনটি আয়াতকে একসঙ্গে ধরে নবুওয়াত অস্বীকারকারীদের সন্দেহের জবাব হিসেবে। তার কথায়, ১৩:৮ থেকে আলোচনা আবার ফেরে সূরার মূল বিষয়ে, আল্লাহর একত্বে। আরবিতে আয়াতটি পনেরো শব্দের। দাবিতেই গেছে নয়টি, জবাবে লেগেছে মাত্র ছয়টি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Treasure, a Staff, Green Meadows",
          "bn": "ধনভাণ্ডার, লাঠি, সবুজ প্রান্তর"
        },
        "p": [
          {
            "en": "Lawla here means halla, why not, say at-Tabari, al-Qurtubi and the Muyassar. At-Tabari and al-Baghawi explain the sign they wanted in almost the same words: a mark and a proof of his prophethood. The speakers, for at-Tabari, are disbelievers from the Prophet's own people. Qatada, in his report, calls them the idolaters of the Arabs, and the Muyassar names the disbelievers of Makka.",
            "bn": "তাবারী, কুরতুবী ও মুয়াসসারের মতে এখানে লাওলা মানে হাল্লা, অর্থাৎ কেন নয়। কেমন নিদর্শন তারা চেয়েছিল, তা বোঝাতে তাবারী ও বাগাভীর ভাষা প্রায় এক: তাঁর নবুওয়াতের পক্ষে চিহ্ন আর প্রমাণ। কথাটা কাদের? তাবারী বলেন, নবী ﷺ-এর নিজের কওমের কাফিরদের। তাঁর আনা বর্ণনায় কাতাদা বলেন আরবের মুশরিকদের কথা, আর মুয়াসসার নাম নেয় মক্কার কাফিরদের।"
          },
          {
            "en": "What kind of sign did they have in mind? At-Tabari quotes 11:12, where they ask for a treasure sent down to him or an angel to come with him. Ibn Kathir says they wanted what the earlier messengers had been sent with, and recalls their demand that as-Safa be turned to gold and the mountains cleared away for meadows and rivers. The Muyassar names the staff of Musa (AS) and the she-camel of Salih (AS). Ibn Kathir then cites 17:59, that earlier peoples had denied the signs they were given. The reflection on that verse tells that story.",
            "bn": "ঠিক কী ধরনের নিদর্শন তাদের মাথায় ছিল? তাবারী ১১:১২ আয়াত আনেন, যেখানে তারা চায় তাঁর উপর ধনভাণ্ডার নামুক, কিংবা সঙ্গে একজন ফেরেশতা আসুক। ইবন কাসীর বলেন, আগের রাসূলদের সঙ্গে যা পাঠানো হয়েছিল, তারা তেমন কিছু চাইছিল। তিনি মনে করিয়ে দেন তাদের আরেক দাবি: সাফা পাহাড় সোনা হয়ে যাক, আর পাহাড় সরে গিয়ে সেখানে হোক সবুজ প্রান্তর আর নদী। মুয়াসসার নাম নেয় মূসা (আঃ)-এর লাঠি আর সালিহ (আঃ)-এর উটনীর। এরপর ইবন কাসীর ১৭:৫৯ আয়াত উদ্ধৃত করেন: আগের লোকেরা পাওয়া নিদর্শনকেও অস্বীকার করেছিল। সে ঘটনা আছে ওই আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked So as Not to Answer",
          "bn": "সাড়া না দেওয়ার ওজর"
        },
        "p": [
          {
            "en": "As-Sa'di looks at what the demand was for. They made this saying, he writes, an excuse for not responding to the Messenger ﷺ. Yet Allah had already supported him with clear proofs, not hidden from people of understanding, and through them whoever seeks the truth is guided. His judgement is severe, and he gives the reason. Had any sign at all come, whoever made it would not have believed or submitted, because what held him back was never a lack of evidence. It was the wish of his own self and the following of his desires.",
            "bn": "সা'দী দেখেন, দাবিটা আসলে কোন কাজে লাগছিল। তিনি লেখেন, রাসূল ﷺ-এর ডাকে সাড়া না দেওয়ার ওজর হিসেবেই তারা কথাটা দাঁড় করিয়েছিল। অথচ আল্লাহ তাঁকে আগেই স্পষ্ট প্রমাণ দিয়ে শক্তিশালী করেছেন। বুদ্ধিমান কারও কাছে তা গোপন নয়, আর সত্য যে চায়, সে এসব প্রমাণেই পথ পায়। তাঁর রায় কঠোর, কারণটাও তিনি বলে দেন। যেকোনো নিদর্শন এলেও এ দাবিদার ঈমান আনত না, মেনেও নিত না। প্রমাণের অভাব তাকে আটকে রাখেনি। আটকে রেখেছিল নিজের খেয়াল আর প্রবৃত্তির পেছনে ছোটা।"
          },
          {
            "en": "Ibn Kathir likewise says they spoke out of disbelief and obstinacy. These are judgements on particular people, the idolaters who made this demand, and Allah knew what was in them. The verse licenses nothing against any living person or community. A neighbour who doubts, a student who asks for proof, someone in grief who asks where Allah is: none of them should have this verse thrown at them. As-Sa'di's own sentence leaves room for them, since the proofs guide whoever seeks the truth. The same demand returns in 13:27, and the reply there speaks of Allah guiding whoever turns back to Him.",
            "bn": "ইবন কাসীরও বলেন, কথাটা তারা বলেছিল কুফর আর জেদ থেকে। এ রায় নির্দিষ্ট কিছু মানুষের ব্যাপারে, যে মুশরিকরা এ দাবি তুলেছিল, আর তাদের ভেতরে কী ছিল তা আল্লাহ জানতেন। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে প্রতিবেশীর মনে সন্দেহ, যে ছাত্র প্রমাণ চায়, শোকের মধ্যে যে জিজ্ঞেস করে আল্লাহ কোথায়, তাদের কারও মুখের উপর এ আয়াত ছুড়ে দেওয়া চলে না। সা'দীর নিজের কথাতেই তাদের জন্য জায়গা আছে: সত্য যে চায়, প্রমাণ তাকে পথ দেখায়। একই দাবি ফিরে আসে ১৩:২৭ আয়াতে। সেখানকার জবাবে আছে, যে আল্লাহর দিকে ফেরে, তিনি তাকে নিজের দিকে পথ দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Task With an Edge",
          "bn": "যে কাজের সীমানা আছে"
        },
        "p": [
          {
            "en": "Innama anta mundhir: you are only a warner. At-Tabari fills in the warning: you warn them of Allah's might, that it may come down on them for their shirk. Al-Baghawi glosses the word as making afraid; the Muyassar, as conveying to them and making them fear Allah's might. Ibn Kathir: all that is upon you is to convey Allah's message as He commanded you. He adds 2:272, their guidance is not upon you, but Allah guides whom He wills. As-Sa'di puts it shortest: nothing of the matter is his, and it is Allah who sends down the signs.",
            "bn": "ইন্নামা আনতা মুনযির: আপনি তো কেবল সতর্ককারী। কীসের সতর্কতা, তাবারী তা খুলে বলেন: শিরকের কারণে তাদের উপর আল্লাহর শাস্তি নেমে আসতে পারে, আপনি তাদের সে কথা জানিয়ে সতর্ক করেন। বাগাভীর কথায়, যিনি ভয় দেখান। মুয়াসসার বলে, যিনি তাদের কাছে পৌঁছে দেন আর আল্লাহর শাস্তির ভয় দেখান। ইবন কাসীর বলেন, আল্লাহ যে বার্তা পৌঁছাতে বলেছেন, তা পৌঁছে দেওয়াটুকুই আপনার কাজ। সঙ্গে আনেন ২:২৭২: তাদের হেদায়াতের দায় আপনার নয়, আল্লাহ যাকে চান হেদায়াত দেন। সবচেয়ে ছোট করে বলেন সা'দী: এ ব্যাপারের কিছুই তাঁর হাতে নেই, নিদর্শন নামান আল্লাহই।"
          },
          {
            "en": "Ma'arif al-Qur'an draws out why that answers the demand. A miracle is directly an act of Allah, shown in the kind and at the time He chooses; no messenger controls it, and showing miracles is not his mission. Al-Qurtubi's gloss on warner is a single word, printed without vowels, which can be read as one who makes known or as one who teaches. Under 2:6 he defines warning as conveying and making known, hardly used except for a fear that still leaves time to take care. A warning, in that sense, is news given while something can yet be done.",
            "bn": "দাবির জবাব এতে কীভাবে হয়, মাআরিফুল কুরআন তা বুঝিয়ে দেয়। মুজিযা সরাসরি আল্লাহর কাজ। কোন মুজিযা, কখন, তা তিনিই ঠিক করেন। কোনো রাসূলের হাতে এর নিয়ন্ত্রণ নেই, আর মুজিযা দেখানো তাঁর দায়িত্বও নয়। সতর্ককারীর অর্থ কুরতুবী দেন একটিমাত্র শব্দে। হরকত ছাড়া ছাপা সেই শব্দ দুভাবে পড়া যায়: যিনি জানিয়ে দেন, অথবা যিনি শেখান। ২:৬ আয়াতের আলোচনায় তিনি সতর্ক করার সংজ্ঞা দেন পৌঁছে দেওয়া আর জানিয়ে দেওয়া বলে। তাঁর মতে শব্দটি সাধারণত এমন ভয়ের বেলাতেই খাটে, যেখানে সাবধান হওয়ার সময় হাতে থাকে। সে অর্থে সতর্কবাণী হল এমন খবর, যা কিছু করার সময় থাকতেই দেওয়া হয়।"
          },
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse. A general narration in Sahih Muslim (1478) still shows how the Prophet ﷺ understood his task. At the end of a long report from Jabir ibn 'Abdullah (RA), about a hard moment in his own home, he tells 'A'isha (RA): \"God did not send me to be harsh, or cause harm, but He has sent me to teach and make things easy.\" The Arabic behind harsh and cause harm, mu'annitan wa-la muta'annitan, shares its root with the verb Ibn Kathir uses for the demand about as-Safa, ta'annatu.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। তবে নিজের কাজটাকে নবী ﷺ কীভাবে দেখতেন, সহীহ মুসলিমের (১৪৭৮) একটি সাধারণ হাদীসে তা ধরা পড়ে। জাবির ইবন আব্দুল্লাহ (রাঃ)-এর লম্বা বর্ণনাটি তাঁর নিজের ঘরের এক কঠিন সময় নিয়ে। শেষে তিনি আয়েশা (রাঃ)-কে বলেন: \"আল্লাহ আমাকে কঠোর করে বা কষ্ট দেওয়ার জন্য পাঠাননি। তিনি আমাকে পাঠিয়েছেন শিক্ষা দিতে আর সহজ করে দিতে।\" কঠোর আর কষ্ট দেওয়ার জায়গায় আরবিতে আছে মু'আন্নিতান ওয়ালা মুতা'আন্নিতান। সাফা নিয়ে দাবির বেলায় ইবন কাসীর যে ক্রিয়াটি ব্যবহার করেন, তা'আন্নাতূ, তার ধাতুও একই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Neck of the Horse",
          "bn": "ঘোড়ার ঘাড় যেদিকে ফেরে"
        },
        "p": [
          {
            "en": "Wa-li-kulli qawmin hadin: and for every people there is a guide. Before he comes to who that is, at-Tabari says what the word pictures. Its origin, he writes, is hadi al-faras, the neck of the horse, the part that leads the rest of its body. A guide, then, is what goes in front so that the rest follows. So he explains the clause: every people has an imam whom they follow, and a guide who goes ahead of them and leads them, either to good or to evil.",
            "bn": "ওয়া লিকুল্লি কাওমিন হাদ: আর প্রত্যেক কওমেরই আছে একজন পথ দেখানো মানুষ। তিনি কে, সে কথায় যাওয়ার আগে তাবারী শব্দটার ছবি এঁকে দেন। তিনি লেখেন, এর মূল হল হাদিল ফারাস, ঘোড়ার ঘাড়, যা তার বাকি শরীরকে টেনে নিয়ে চলে। হাদী তাহলে সে-ই, যে সামনে থাকে আর বাকিরা পেছনে আসে। আয়াতাংশের ব্যাখ্যাও তিনি এভাবেই দেন: প্রত্যেক কওমের একজন ইমাম আছে যাকে তারা মেনে চলে, আর আছে একজন হাদী যে তাদের আগে আগে যায় এবং তাদের নিয়ে যায়, হয় ভালোর দিকে, নয়তো মন্দের দিকে।"
          },
          {
            "en": "He is not alone in that last phrase. Al-Baghawi reports from al-Kalbi: a caller who calls them to the truth or to misguidance. Read this way, the word does not praise the one in front; it only says that someone is there. Others hear nothing but good in it. As-Sa'di says a caller to guidance, from the messengers and their followers, who carries proofs that what he brings is right. Malik, in Ibn Kathir, says one who calls them to Allah. The picture fits both, for a body goes where its neck turns.",
            "bn": "শেষ কথাটা তিনি একা বলেননি। বাগাভী কালবী থেকে আনেন: এমন এক আহ্বানকারী, যে তাদের ডাকে হকের দিকে অথবা গোমরাহির দিকে। এভাবে পড়লে শব্দটা সামনের জনের প্রশংসা করে না, শুধু জানায় যে সামনে কেউ একজন আছে। অন্যরা এতে কেবল ভালোটাই শোনেন। সা'দীর কথায়, তিনি হেদায়াতের দিকে ডাকেন, তিনি রাসূলদের একজন বা তাঁদের অনুসারীদের একজন, আর তাঁর আনা পথ যে সঠিক তার প্রমাণ তাঁর সঙ্গেই থাকে। ইবন কাসীরের আনা বর্ণনায় মালিক বলেন, যিনি তাদের আল্লাহর দিকে ডাকেন। ছবিটা দুই অর্থেই মেলে, কারণ ঘাড় যেদিকে ফেরে শরীরও সেদিকেই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Goes Ahead of Them",
          "bn": "কে চলেন আগে আগে"
        },
        "p": [
          {
            "en": "So who is the guide here? The early authorities answered differently. One answer is Allah. Ibn Kathir relays from Ibn 'Abbas (RA), by way of al-'Awfi, that Allah is saying: you, Muhammad, are a warner, and I am the guide of every people. Sa'id ibn Jubayr, ad-Dahhak and, in one report, Mujahid say the same. Al-Qurtubi records this reading second, after the words it is said: the warning is upon you, and Allah is the guide of every people, if He wills their guidance.",
            "bn": "তাহলে এখানে হাদী কে? আগের যুগের মনীষীরা ভিন্ন ভিন্ন উত্তর দিয়েছেন। একটি উত্তর: আল্লাহ। ইবন কাসীর আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে আনেন, আল্লাহ বলছেন: মুহাম্মাদ, আপনি সতর্ককারী, আর প্রত্যেক কওমের হাদী আমি। সাঈদ ইবন জুবাইর আর দাহহাকও তা-ই বলেন, এক বর্ণনায় মুজাহিদও। কুরতুবী এ মতটি আনেন দ্বিতীয় স্থানে, 'বলা হয়' কথাটি জুড়ে: সতর্ক করা আপনার কাজ, আর আল্লাহ প্রত্যেক কওমের হাদী, যদি তিনি তাদের হেদায়াত চান।"
          },
          {
            "en": "A second answer is the Prophet ﷺ himself. 'Ikrima and Abu ad-Duha say that Muhammad ﷺ is both the warner and the guide. A third answer is that each people has a prophet of its own. It too is reported from Mujahid, from Qatada, and from Ibn Zayd, who recited 35:24, that no nation was without a warner. Al-Qurtubi and al-Baghawi place this one first, and the Muyassar says every nation has a messenger who guides it to Allah.",
            "bn": "দ্বিতীয় উত্তর: নবী ﷺ নিজে। ইকরিমা ও আবুদ দুহা বলেন, মুহাম্মাদ ﷺ-ই সতর্ককারী, আবার তিনিই হাদী। তৃতীয় উত্তর: প্রত্যেক কওমের নিজের একজন নবী আছেন। এ মতও বর্ণিত হয়েছে মুজাহিদ থেকে, আর কাতাদা ও ইবন যায়দ থেকে। ইবন যায়দ সঙ্গে তিলাওয়াত করেন ৩৫:২৪, সতর্ককারী আসেননি এমন কোনো উম্মত নেই। কুরতুবী ও বাগাভী এ মতটিকেই আগে রাখেন। মুয়াসসার বলে, প্রত্যেক উম্মতের একজন রাসূল আছেন, যিনি তাদের আল্লাহর দিকে পথ দেখান।"
          },
          {
            "en": "Others leave the word general. Abu Salih and Yahya ibn Rafi' say a leader. Abu al-'Aliya says the guide is the leader, the leader is the imam, and the imam is the deed. Ibn 'Abbas (RA), by way of 'Ali ibn Abi Talha, says a caller. At-Tabari, after the reports he has gathered, does not choose one person. It may be Allah, or a prophet whom his community follows, or an imam, or a caller, to good or to evil. The soundest course, he says, is to say what Allah said: Muhammad ﷺ is the warner, and every people has a guide whom they follow.",
            "bn": "অন্যরা শব্দটাকে ব্যাপক রাখেন। আবু সালিহ ও ইয়াহইয়া ইবন রাফি বলেন, নেতা। আবুল আলিয়া বলেন, হাদী হল নেতা, নেতা হল ইমাম, আর ইমাম হল আমল। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, আহ্বানকারী। নিজের জড়ো করা বর্ণনাগুলোর পর তাবারী নির্দিষ্ট কাউকে বেছে নেন না। হতে পারেন আল্লাহ, হতে পারেন কোনো নবী যাঁকে তাঁর উম্মত মেনে চলে, হতে পারে কোনো ইমাম, কিংবা ভালো বা মন্দের দিকে কোনো আহ্বানকারী। তাঁর মতে সবচেয়ে সঠিক হল আল্লাহ যা বলেছেন তা-ই বলা: মুহাম্মাদ ﷺ সতর্ককারী, আর প্রত্যেক কওমের একজন হাদী আছে যাকে তারা মেনে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guiding of Two Kinds",
          "bn": "হেদায়াত দুই রকমের"
        },
        "p": [
          {
            "en": "Must these answers compete? Al-Qurtubi offers a way of holding some of them together, though he writes it under 2:2. Guidance, he says there, is of two kinds. One is pointing the way, calling and alerting, and it is what the messengers and their followers are able to do. His first proof for it is this very clause, for every people there is a guide. The other is support and the granting of success, and that belongs to Allah alone, who told His Prophet ﷺ in 28:56 that he does not guide whomever he loves.",
            "bn": "উত্তরগুলোকে কি একে অন্যের বিরুদ্ধে দাঁড়াতেই হবে? কয়েকটিকে একসঙ্গে ধরে রাখার একটা পথ কুরতুবী দেখান, যদিও কথাটা তিনি লেখেন ২:২ আয়াতের আলোচনায়। সেখানে তিনি বলেন, হেদায়াত দুই রকমের। একটি হল পথ চিনিয়ে দেওয়া, ডাকা, সজাগ করা। রাসূলগণ ও তাঁদের অনুসারীরা এটুকু পারেন। এর পক্ষে তাঁর প্রথম দলিল ঠিক এই আয়াতাংশ: প্রত্যেক কওমেরই আছে একজন হাদী। অন্যটি হল সাহায্য করা আর তাওফীক দেওয়া। সেটা কেবল আল্লাহর। ২৮:৫৬ আয়াতে তিনি তাঁর নবী ﷺ-কে বলেছেন, আপনি যাকে ভালোবাসেন তাকেই হেদায়াত দিতে পারেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an stays with the first kind and asks how far it reaches. The clause proves, it says, that no people and no region can be left without those who call to Allah. The one who calls may be a prophet, or someone who carries a prophet's call as his deputy, so the verse does not require that a prophet himself appeared in every land. The reflection on 35:24 takes up the wider question of warners among the nations.",
            "bn": "মাআরিফুল কুরআন প্রথম রকমটি নিয়েই থাকে, আর দেখে তা কত দূর পৌঁছায়। তার কথায়, আয়াতাংশটি প্রমাণ করে, আল্লাহর দিকে ডাকার মানুষ ছাড়া কোনো জাতি বা কোনো অঞ্চল থাকতে পারে না। যিনি ডাকেন তিনি নবী হতে পারেন, আবার নবীর প্রতিনিধি হয়ে তাঁর ডাক পৌঁছে দেওয়া কেউও হতে পারেন। তাই প্রত্যেক দেশে স্বয়ং একজন নবী এসেছিলেন, এ আয়াত থেকে তা জরুরি হয় না। উম্মতে উম্মতে সতর্ককারী আসার বড় প্রশ্নটি আছে ৩৫:২৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "He Knew Who Had a Camel",
          "bn": "বাহন কার কাছে, তিনি জানতেন"
        },
        "p": [
          {
            "en": "If guiding can mean pointing, it is open to ordinary people. Muslim records in his Sahih (1893), in a narration not tied to this verse, that Abu Mas'ud al-Ansari (RA) said: \"A man came to the Messenger of Allah (ﷺ) and said: My riding beast has been killed, so give me some animal to ride upon. He (the Holy Prophet) said: I have none with me. A man said: Messenger of Allah, I can guide him to one who will provide him with a riding beast. The Messenger of Allah (ﷺ) said: One who guides to something good has a reward similar to that of its doer.\"",
            "bn": "পথ দেখানো মানে যদি চিনিয়ে দেওয়াও হয়, তবে সাধারণ মানুষের জন্যও এ কাজ খোলা। মুসলিম তাঁর সহীহ গ্রন্থে (১৮৯৩) একটি হাদীস এনেছেন, যা এ আয়াতের সঙ্গে যুক্ত নয়। আবু মাসউদ আনসারী (রাঃ) বলেন: \"এক লোক আল্লাহর রাসূল ﷺ-এর কাছে এসে বলল, আমার বাহনটি মারা গেছে, আমাকে চড়ার মতো একটা বাহন দিন। তিনি বললেন, আমার কাছে তো নেই। তখন একজন বলল, আল্লাহর রাসূল, আমি তাকে এমন একজনের সন্ধান দিতে পারি যে তাকে বাহন দেবে। আল্লাহর রাসূল ﷺ বললেন, যে ভালো কিছুর পথ দেখায়, তার সওয়াব সেই কাজ যে করে তার সওয়াবের মতোই।\""
          },
          {
            "en": "The second man had no mount to give. He knew who had one, and he said so. The Arabic verb is dalla, to point out, and al-Qurtubi's name for the first kind of guidance, huda dalala, comes from the same root. Much of what we can do for another person's faith is of that size: the name of a good teacher, a verse sent on a hard night, the way to the mosque on a first visit. What the other heart does with it lies outside the task, as it did for the one who was told: you are only a warner.",
            "bn": "দ্বিতীয় লোকটির নিজের দেওয়ার মতো বাহন ছিল না। কার কাছে আছে তা জানতেন, আর সেটুকুই বলে দিলেন। আরবি ক্রিয়াটি হল দাল্লা, সন্ধান দেওয়া। প্রথম রকমের হেদায়াতকে কুরতুবী যে নাম দেন, হুদা দালালা, তা একই ধাতুর। অন্যের দ্বীনের জন্য আমরা যা পারি, তার অনেকটাই এই মাপের। ভালো একজন শিক্ষকের নাম বলে দেওয়া, কষ্টের রাতে একটা আয়াত পাঠানো, প্রথমবার যে আসছে তাকে মসজিদের পথটা চিনিয়ে দেওয়া। ওই অন্তর তা নিয়ে কী করবে, সেটা কাজের বাইরে। যাঁকে বলা হয়েছিল 'আপনি তো কেবল সতর্ককারী', তাঁর বেলায়ও তা-ই ছিল।"
          },
          {
            "en": "Then at-Tabari's picture turns and looks at me. Someone is always in front, and his reading gives no promise that the one in front is leading well. I may never have chosen mine. It could be the voice I hear most on my phone, the friend whose opinion settles things, or a habit my whole day is arranged around. As-Sa'di's description gives me something to check by: the callers he means carry proof that what they bring is right. Where is mine taking me, and what shows that it is true? Behind me too there may be a child, or a younger friend, turning wherever I turn.",
            "bn": "এরপর তাবারীর আঁকা ছবিটা ঘুরে আমার দিকেই তাকায়। সামনে কেউ না কেউ থাকেই, আর সে যে ভালো দিকে নিয়ে যাচ্ছে, তাবারীর ব্যাখ্যায় এমন কোনো নিশ্চয়তা নেই। আমার সামনের জনকে হয়তো আমি কোনোদিন বেছেই নিইনি। হতে পারে ফোনে সবচেয়ে বেশি শোনা কণ্ঠটা, হতে পারে সেই বন্ধু যার মতই শেষ কথা, কিংবা এমন এক অভ্যাস যাকে ঘিরে আমার সারা দিন সাজানো। যাচাই করার একটা উপায় মেলে সা'দীর বর্ণনায়: তিনি যাঁদের কথা বলেন, তাঁদের আনা পথ যে সঠিক তার প্রমাণ তাঁদের সঙ্গেই থাকে। আমারটা আমাকে কোথায় নিচ্ছে, আর তা যে সত্য তার প্রমাণ কী? আমার পেছনেও হয়তো আছে কোনো শিশু বা ছোট কোনো বন্ধু, আমি যেদিকে ফিরি সেও সেদিকে ফেরে।"
          }
        ]
      }
    ]
  },
  "13:8": {
    "sections": [
      {
        "h": {
          "en": "Shaped Before They Doubted",
          "bn": "সন্দেহের আগেই গড়া হয়েছিল"
        },
        "p": [
          {
            "en": "Earlier in the surah, the deniers asked in disbelief whether, once they had become dust, they would really be brought into a new creation (13:5). At-Tabari reads this verse against that disbelief. They denied, he says, that Allah could bring them back as a new creation after they had perished and decayed, yet they did not deny His power to begin them, to shape them in the wombs, and to manage and turn them there from state to state. So the speech begins afresh with that knowledge.",
            "bn": "সূরার আগের দিকে অস্বীকারকারীরা অবিশ্বাস নিয়ে প্রশ্ন তুলেছিল: মাটি হয়ে যাওয়ার পর সত্যিই কি আমাদের নতুন করে সৃষ্টি করা হবে (১৩:৫)? তাবারী এ আয়াতকে পড়েন ওই অবিশ্বাসের পাশে রেখে। তাঁর ব্যাখ্যায়, মরে পচে যাওয়ার পর আল্লাহ তাদের আবার নতুন সৃষ্টিতে ফিরিয়ে আনতে পারেন, এ কথা তারা মানত না। অথচ শুরুতে তাদের সৃষ্টি করা, গর্ভে তাদের আকৃতি দেওয়া, সেখানে এক অবস্থা থেকে আরেক অবস্থায় তাদের পরিচালনা করা, আল্লাহর এই ক্ষমতা তারা অস্বীকার করত না। তাই কথাটা নতুন করে শুরু হয় ঠিক সেই জ্ঞান দিয়ে।"
          },
          {
            "en": "The verse also follows 13:7, where those who disbelieved asked why no sign had been sent down to him from his Lord, and the Prophet ﷺ was told that he was only a warner. Then 13:9 names Him Knower of the unseen and the witnessed. As-Sa'di frames the verse as Allah telling of the reach of His knowledge, the breadth of His awareness and His encompassing of all things. Ibn Kathir opens in the same way: His knowledge is complete, and nothing is hidden from it.",
            "bn": "আয়াতটি আসে ১৩:৭-এর পরে। সেখানে কাফিররা প্রশ্ন তুলেছিল, তার রবের পক্ষ থেকে তার কাছে কোনো নিদর্শন নামানো হয় না কেন? আর নবী ﷺ-কে বলা হয়েছিল, আপনি তো শুধু একজন সতর্ককারী। এরপর ১৩:৯ আয়াত তাঁকে বলে গায়েব ও প্রকাশ্যের জ্ঞানী। সা'দীর মতে, আল্লাহ এখানে জানাচ্ছেন তাঁর জ্ঞান কত ব্যাপক, তাঁর অবগতি কত বিস্তৃত, আর সবকিছু কীভাবে তাঁর বেষ্টনীর ভেতরে। ইবন কাসীরও শুরু করেন একইভাবে: তাঁর জ্ঞান পূর্ণ, কোনো কিছুই তাঁর কাছে গোপন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whatever Each Female Bears",
          "bn": "প্রতিটি গর্ভ যা বহন করে"
        },
        "p": [
          {
            "en": "Kullu untha, every female, is not confined to women. As-Sa'di says: of the children of Adam and others. Ibn Kathir speaks of what the pregnant ones carry among all female creatures, and at-Tabari relays ad-Dahhak: every female of Allah's creation. What is carried has its hidden sides. Al-Baghawi: male or female, sound in form or lacking, one, two or more. Ibn Kathir: male or female, fair or ugly, wretched or happy, long of life or short. Al-Qurtubi: righteous or corrupt. The Muyassar asks the two questions plainly: is it male or female, wretched or happy?",
            "bn": "কুল্লু উনসা, প্রতিটি স্ত্রীজাতি। কথাটা শুধু মানুষের মধ্যে সীমাবদ্ধ নয়। সা'দী বলেন, আদমসন্তান ও অন্যরাও এর ভেতরে। ইবন কাসীর বলেন সব স্ত্রীজাতীয় প্রাণীর গর্ভে যা থাকে তার কথা। তাবারী দাহহাকের উক্তি আনেন: আল্লাহর সৃষ্টির প্রতিটি স্ত্রীজাতি। গর্ভে যা থাকে, তারও আছে নানা গোপন দিক। বাগাভী বলেন: ছেলে না মেয়ে, গঠন পূর্ণ না অপূর্ণ, একটি, দুটি না আরও বেশি। ইবন কাসীর বলেন: ছেলে না মেয়ে, সুন্দর না কুৎসিত, হতভাগা না সৌভাগ্যবান, দীর্ঘায়ু না স্বল্পায়ু। কুরতুবী যোগ করেন: সৎ না অসৎ। মুয়াসসার সোজাসুজি দুটি প্রশ্ন রাখে: সে ছেলে না মেয়ে, হতভাগা না সৌভাগ্যবান?"
          },
          {
            "en": "Ibn Kathir then lets other verses speak. Luqman 31:34 says that He knows what is in the wombs. 53:32 says He knew people when they were still hidden in their mothers' bellies, so they should not claim purity for themselves. 39:6 speaks of creation after creation within three darknesses, which Ibn Kathir explains as stage after stage, and 23:12 to 23:14 trace those stages from an extract of clay to another creation. This verse gathers all of that under one verb: He knows.",
            "bn": "এরপর ইবন কাসীর অন্য আয়াতগুলোকে কথা বলতে দেন। সূরা লুকমানের ৩১:৩৪ বলে, গর্ভে যা আছে তিনি তা জানেন। ৫৩:৩২ বলে, তোমরা যখন মায়ের পেটে লুকানো ভ্রূণ ছিলে, তখনও তিনি তোমাদের জানতেন। তাই নিজেদের পবিত্র বলে দাবি কোরো না। ৩৯:৬ বলে তিনটি অন্ধকারের ভেতরে সৃষ্টির পর সৃষ্টির কথা, ইবন কাসীর যার ব্যাখ্যা দেন ধাপের পর ধাপ বলে। ২৩:১২ থেকে ২৩:১৪ সেই ধাপগুলো দেখায়, মাটির নির্যাস থেকে শুরু করে এক ভিন্ন সৃষ্টি পর্যন্ত। আর এ আয়াত সবকিছু একটি ক্রিয়ার নিচে জড়ো করে: তিনি জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Things Written in the Womb",
          "bn": "গর্ভেই লেখা চারটি কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir cites Ibn Mas'ud's narration from both Sahihs. In al-Bukhari's wording (3208), Allah's Messenger ﷺ said: \"(The matter of the Creation of) a human being is put together in the womb of the mother in forty days, and then he becomes a clot of thick blood for a similar period, and then a piece of flesh for a similar period. Then Allah sends an angel who is ordered to write four things. He is ordered to write down his (i.e. the new creature's) deeds, his livelihood, his (date of) death, and whether he will be blessed or wretched (in religion).\" It is general, not tied to this verse.",
            "bn": "ইবন কাসীর এখানে দুই সহীহ গ্রন্থ থেকে ইবন মাসউদ (রাঃ)-এর বর্ণনা আনেন। বুখারীর ভাষ্যে (৩২০৮), রাসূলুল্লাহ ﷺ বলেছেন: \"তোমাদের প্রত্যেকের সৃষ্টি মায়ের পেটে চল্লিশ দিন ধরে জমা করা হয়। তারপর একই সময় ধরে সে হয় জমাট রক্ত, তারপর একই সময় ধরে হয় এক টুকরো মাংস। তারপর আল্লাহ একজন ফেরেশতা পাঠান, তাঁকে চারটি কথা লেখার হুকুম দেওয়া হয়। তাঁকে বলা হয়: লেখো তার আমল, তার রিজিক, তার আয়ু, আর সে হতভাগা না সৌভাগ্যবান।\" (আমাদের অনুবাদ) এটি সাধারণ হাদীস, এ আয়াতের সঙ্গে নির্দিষ্টভাবে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Term or Beyond",
          "bn": "মেয়াদের আগে, না মেয়াদ পেরিয়ে"
        },
        "p": [
          {
            "en": "Wa-ma taghidu al-arhamu wa-ma tazdad: and what the wombs fall short of, and what they exceed. Ma'arif al-Qur'an notes that the verb taghidu is used for becoming less or drying up, and that set against tazdad, increase, it clearly means decrease here. What lessens and what grows is where the commentators part. The first group reads it as the term. Al-'Awfi reports from Ibn 'Abbas, in at-Tabari and Ibn Kathir, that the falling short is miscarriage, and the exceeding is the womb carrying on until it delivers the child complete.",
            "bn": "ওয়া মা তাগীদুল আরহামু ওয়া মা তাযদাদ: আর গর্ভ যা কমায় এবং যা বাড়ায়। মাআরিফুল কুরআন বলে, তাগীদু ক্রিয়াটি কমে যাওয়া বা শুকিয়ে যাওয়ার অর্থে আসে। তাযদাদ, অর্থাৎ বাড়া, তার বিপরীতে বসায় এখানে এর অর্থ স্পষ্টতই কমা। কী কমে আর কী বাড়ে, এ প্রশ্নেই তাফসীরকারদের পথ আলাদা হয়ে যায়। প্রথম দল একে মেয়াদের কথা বলে পড়েন। তাবারী ও ইবন কাসীরে আওফী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: কমে যাওয়া মানে গর্ভপাত, আর বেড়ে যাওয়া মানে গর্ভ সন্তানকে পূর্ণ অবস্থায় প্রসব করা পর্যন্ত বহন করে যাওয়া।"
          },
          {
            "en": "He adds the reason: some women carry ten months, some nine, some longer and some shorter, and that is the lessening and the increase Allah mentioned, all of it within His knowledge. Ad-Dahhak's report from Ibn 'Abbas in Ibn Kathir is shorter: what falls short of nine months and what goes beyond them. Qatada, in at-Tabari, has miscarriage for the first and beyond nine months for the second. Al-Hasan al-Basri, as Qatada relays him, called the lessening a woman delivering at six or seven months, or below the usual limit.",
            "bn": "কারণটাও তিনি বলে দেন: কোনো নারী গর্ভ বহন করেন ১০ মাস, কেউ ৯ মাস, কেউ তার বেশি, কেউ কম। আল্লাহ যে কমা ও বাড়ার কথা বলেছেন, তা এটাই, আর এর সবই তাঁর জ্ঞানের ভেতরে। ইবন কাসীরে দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা আরও সংক্ষিপ্ত: ৯ মাসের চেয়ে যা কম আর ৯ মাস ছাড়িয়ে যা বেশি। তাবারীতে কাতাদার মতে প্রথমটি গর্ভপাত, দ্বিতীয়টি ৯ মাসের বেশি। কাতাদা হাসান বসরীর মত উদ্ধৃত করেন: কমে যাওয়া মানে ৬ বা ৭ মাসে প্রসব, কিংবা স্বাভাবিক সীমার আগেই।"
          },
          {
            "en": "Ad-Dahhak gives the widest frame, in at-Tabari: women do not all deliver after one count, for a child may be born at six months and live, or at two years and live, or anywhere between. He said of himself, in the same report, that he was born after two years with his front teeth already grown. The verse itself names no number of months; its point is the knowledge, not the count.",
            "bn": "সবচেয়ে বড় পরিসর টানেন দাহহাক, তাবারীর বর্ণনায়। নারীরা সবাই একই হিসাবে প্রসব করেন না। কোনো শিশু ৬ মাসে জন্মে বেঁচে থাকে, কেউ দুই বছরে জন্মে বেঁচে থাকে, আবার কেউ এর মাঝামাঝি কোনো সময়ে। একই বর্ণনায় তিনি নিজের সম্পর্কে বলেন, তিনি জন্মেছিলেন দুই বছর পরে, তখনই তাঁর সামনের দাঁত উঠে গিয়েছিল। আয়াত নিজে কোনো মাসের সংখ্যা বলে না। তার জোর জ্ঞানের উপর, গণনার উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bleeding in the Months of Carrying",
          "bn": "গর্ভের মাসগুলোতে রক্ত দেখা"
        },
        "p": [
          {
            "en": "A second group reads the verse as speaking of bleeding during pregnancy. Mujahid, through several chains in at-Tabari, says the ghayd is the blood a pregnant woman sees, a lessening for the child, and the increase is whatever goes past nine months, which completes what was lost. 'Ikrima says that for every day the womb lessens with blood, a day is added to the carrying, until she completes it pure. Sa'id bin Jubayr says the same, and in one report calls it a lessening in the child's nourishment and an increase in the length of the carrying.",
            "bn": "আরেক দল আয়াতটিকে পড়েন গর্ভাবস্থায় রক্তস্রাবের কথা হিসেবে। তাবারীতে কয়েকটি সূত্রে মুজাহিদ বলেন, গাইদ হলো গর্ভবতী নারী যে রক্ত দেখেন তা, এতে সন্তানের ঘাটতি হয়। আর বৃদ্ধি হলো ৯ মাস ছাড়িয়ে যাওয়া সময়টুকু, যা ওই ঘাটতি পূরণ করে। ইকরিমা বলেন, রক্তের কারণে গর্ভ যতদিন কমে, ততদিন বহনের মেয়াদে যোগ হয়, যতক্ষণ না পবিত্র অবস্থায় তিনি পুরো মেয়াদ শেষ করেন। সাঈদ ইবন জুবাইরও একই কথা বলেন। এক বর্ণনায় তিনি একে বলেছেন সন্তানের খাদ্যে ঘাটতি আর বহনের মেয়াদে বৃদ্ধি।"
          },
          {
            "en": "This is the reading at-Tabari himself gives first: what the wombs reduce of their carrying within the nine months by releasing the blood of menstruation, and what they add beyond the nine months to make up what was reduced. Ibn Zayd describes how it was reckoned: while the bleeding continues it is not counted towards the term, and once it stops she begins a fresh count of nine months. Al-Baghawi reports the same as the view of the people of tafsir, with a variant in which the lessening is in nourishment and the increase is in duration.",
            "bn": "তাবারী নিজে প্রথমে এই অর্থটাই দেন: হায়েযের রক্ত বের করে দিয়ে ৯ মাসের ভেতরে গর্ভ তার বহন থেকে যা কমিয়ে ফেলে, আর সেই ঘাটতি পূরণ করতে ৯ মাসের পরে যা বাড়িয়ে নেয়। হিসাবটা কীভাবে হতো, ইবন যায়দ তা খুলে বলেন। রক্ত যতদিন চলে, ততদিন মেয়াদে গোনা হয় না। রক্ত বন্ধ হলে নতুন করে ৯ মাসের গণনা শুরু হয়। বাগাভী একে তাফসীরবিদদের মত হিসেবে উল্লেখ করেন। সঙ্গে আরেকটি মতও আনেন, যেখানে কমতি খাদ্যে আর বাড়তি মেয়াদে।"
          },
          {
            "en": "Al-Qurtubi records a reading in which the lessening and the increase concern the child's own body, a finger missing or a finger extra, and another in which the lessening is the stopping of menstrual blood and the increase is the bleeding after birth. As-Sa'di reads it as the pregnancy perishing, shrinking or fading, against the wombs growing and the fetuses in them growing larger. Ma'arif al-Qur'an adds the number of children, one or more, and the timing of delivery, and concludes that the words cover every kind of decrease, so the readings do not contradict one another.",
            "bn": "কুরতুবী একটি মত উল্লেখ করেন, যেখানে কমা ও বাড়া সন্তানের নিজের দেহের ব্যাপার, যেমন একটা আঙুল কম বা একটা আঙুল বেশি। আরেকটি মতে কমা মানে হায়েযের রক্ত বন্ধ হওয়া, আর বাড়া মানে প্রসবের পরের রক্তস্রাব। সা'দীর ব্যাখ্যায় কমা মানে গর্ভ নষ্ট হয়ে যাওয়া, ছোট হয়ে আসা বা মিলিয়ে যাওয়া। আর বাড়া মানে গর্ভ বড় হওয়া, ভেতরের ভ্রূণ বেড়ে ওঠা। মাআরিফুল কুরআন যোগ করে সন্তানের সংখ্যা, একটি না একাধিক, আর প্রসবের সময়। তার উপসংহার: শব্দগুলো সব রকমের কমতিকেই ধরে, তাই এসব ব্যাখ্যায় কোনো বিরোধ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Jurists Parted Ways",
          "bn": "ফকীহদের মতের ভিন্নতা"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws rulings from the verse and keeps the disagreement open. He says it shows that a pregnant woman can menstruate, which is the position of Malik and one of ash-Shafi'i's two views, and reports that 'A'isha (RA) used to tell pregnant women who bled to leave the prayer. 'Ata', ash-Sha'bi and others said that she does not menstruate, and Abu Hanifa held the same. That side argued that if a pregnant woman could menstruate, a period could not serve as proof that a womb is empty, which they took to be agreed.",
            "bn": "কুরতুবী আয়াত থেকে কিছু বিধান বের করেন, আর মতভেদটা খোলাই রাখেন। তাঁর মতে আয়াত দেখায়, গর্ভবতী নারীরও হায়েয হতে পারে। এটি ইমাম মালিকের মত, আর শাফিঈর দুই মতের একটি। তিনি জানান, আয়েশা (রাঃ) রক্ত দেখা গর্ভবতী নারীদের নামাজ ছেড়ে দিতে বলতেন। অন্যদিকে আতা, শা'বী ও আরও কেউ কেউ বলেছেন, গর্ভবতীর হায়েয হয় না। আবু হানীফারও একই মত। তাঁদের যুক্তি: গর্ভবতীর যদি হায়েয হতে পারত, তবে একবারের হায়েয দিয়ে প্রমাণ হতো না যে গর্ভ খালি। আর এ বিষয়টিকে তাঁরা সর্বসম্মত বলে ধরেছেন।"
          },
          {
            "en": "On the shortest term, al-Qurtubi reports that the scholars agreed it is six months, and al-Baghawi gives six months as the least after which a child may be born and live. On the longest, at-Tabari relays from 'A'isha (RA) that a pregnancy does not go beyond two years, not even by the moment it takes a spindle's shadow to shift. Al-Baghawi says Abu Hanifa took that view and ash-Shafi'i held four years. Al-Qurtubi adds five years as Malik's best-known position, with reports from him of four and of no limit, nine months from Dawud, and a single year from Muhammad bin 'Abd al-Hakam.",
            "bn": "সবচেয়ে কম মেয়াদ নিয়ে কুরতুবী জানান, আলিমরা একমত যে তা ৬ মাস। বাগাভীও বলেন, ৬ মাসে জন্মানো শিশু বেঁচে থাকতে পারে, এটাই সর্বনিম্ন সীমা। সবচেয়ে বেশি মেয়াদ নিয়ে তাবারী আয়েশা (রাঃ) থেকে বর্ণনা করেন, গর্ভ দুই বছরের বেশি হয় না, চরকার ছায়া ঘুরে যেতে যতটুকু সময় লাগে ততটুকুও না। বাগাভী বলেন, আবু হানীফা এই মত নিয়েছেন, আর শাফিঈর মত ৪ বছর। কুরতুবী যোগ করেন, ইমাম মালিকের প্রসিদ্ধ মত পাঁচ বছর, তাঁর কাছ থেকে ৪ বছর ও কোনো সীমা না থাকার বর্ণনাও আছে। দাউদের মতে ৯ মাস, আর মুহাম্মাদ ইবন আবদুল হাকামের মতে মাত্র এক বছর।"
          },
          {
            "en": "Abu 'Umar, as al-Qurtubi quotes him, called this a question with no root except ijtihad and a return to what is known of women's affairs. Ibn Khuwayz Mandad says the least and the most of menstruation, of bleeding after birth and of pregnancy are all taken by ijtihad, because Allah has kept that knowledge for Himself, so a ruling may follow only what He has made apparent in women, whether rare or usual. This article takes no side among these figures and makes no medical claim; it reports what the jurists said and why.",
            "bn": "কুরতুবী আবু উমারের কথা উদ্ধৃত করেন: এ মাসআলার ইজতিহাদ ছাড়া কোনো মূল ভিত্তি নেই, আছে শুধু নারীদের বিষয়ে যা জানা গেছে তার দিকে ফিরে যাওয়া। ইবন খুওয়াইয মিনদাদ বলেন, হায়েয, নিফাস আর গর্ভের সর্বনিম্ন ও সর্বোচ্চ মেয়াদ সবই ইজতিহাদ থেকে নেওয়া। কারণ এর জ্ঞান আল্লাহ নিজের কাছেই রেখেছেন। তাই কোনো রায় দেওয়া যায় কেবল ততটুকু পর্যন্ত, যতটুকু তিনি নারীদের মধ্যে প্রকাশ করেছেন, তা বিরল হোক বা স্বাভাবিক। এই প্রবন্ধ এসব সংখ্যার কোনোটির পক্ষ নেয় না, কোনো চিকিৎসাবিষয়ক দাবিও করে না। ফকীহরা কী বলেছেন আর কেন বলেছেন, শুধু তা-ই জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Key That Only He Holds",
          "bn": "যে চাবি শুধু তাঁরই হাতে"
        },
        "p": [
          {
            "en": "Ibn Kathir quotes, under this very clause, a narration al-Bukhari records (4697) from Ibn 'Umar. Allah's Messenger ﷺ said: \"The keys of the unseen are five, which none knows but Allah: none knows what will be tomorrow but Allah; none knows what the wombs fall short of but Allah; none knows when the rain will come but Allah; no soul knows in which land it will die; and none knows when the Hour will be established but Allah.\" The Arabic of the second key is this verse's own phrase, ma taghidu al-arham. It is in al-Bukhari's Sahih.",
            "bn": "ঠিক এই অংশের ব্যাখ্যায় ইবন কাসীর ইবন উমার (রাঃ) থেকে বুখারীর একটি বর্ণনা (৪৬৯৭) উদ্ধৃত করেন। রাসূলুল্লাহ ﷺ বলেছেন: \"গায়েবের চাবি পাঁচটি, আল্লাহ ছাড়া কেউ তা জানে না। আগামীকাল কী হবে, আল্লাহ ছাড়া কেউ জানে না। গর্ভ কী কমায়, আল্লাহ ছাড়া কেউ জানে না। বৃষ্টি কখন আসবে, আল্লাহ ছাড়া কেউ জানে না। কোন ভূমিতে সে মারা যাবে, কোনো প্রাণ তা জানে না। আর কিয়ামত কখন হবে, আল্লাহ ছাড়া কেউ জানে না।\" দ্বিতীয় চাবির আরবি শব্দগুলো হুবহু এ আয়াতের: মা তাগীদুল আরহাম। হাদীসটি সহীহ বুখারীতে আছে।"
          },
          {
            "en": "Al-Qurtubi also relays Ibn al-'Arabi's rebuke of a group who claimed that the seven planets manage the fetus month by month, and that it stirs in the fourth month because that month belongs to the sun. Ibn al-'Arabi puts the question to them, \"Did Allah tell you this, or do you invent lies against Allah?\", and calls it a ruling by false conjecture over hidden things. Al-Qurtubi sets it under a verse whose claim is that the womb's hidden course is known to Allah.",
            "bn": "কুরতুবী ইবনুল আরাবীর একটি কড়া জবাবও উল্লেখ করেন। একদল লোক দাবি করত, সাতটি গ্রহ মাসে মাসে ভ্রূণকে পরিচালনা করে, আর চতুর্থ মাসটি সূর্যের বলে ভ্রূণ সে মাসে নড়েচড়ে ওঠে। ইবনুল আরাবী তাদের সামনে প্রশ্ন রাখেন: \"আল্লাহ কি তোমাদের এ খবর দিয়েছেন, নাকি তোমরা আল্লাহর নামে মিথ্যা রটাচ্ছ?\" তাঁর মতে এটা গোপন বিষয়ে ভিত্তিহীন অনুমান দিয়ে রায় দেওয়া। কুরতুবী কথাটা রেখেছেন এমন এক আয়াতের অধীনে, যার দাবিই হলো গর্ভের গোপন গতিপথ আল্লাহর জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Past Its Measure",
          "bn": "মাপের বাইরে কিছু নেই"
        },
        "p": [
          {
            "en": "Wa-kullu shay'in 'indahu bi-miqdar: and everything with Him is by measure. At-Tabari notes that miqdar is a mif'al form from qadr, and explains: nothing of what He has measured passes beyond His measuring, and nothing He willed and arranged falls short of His arranging, just as a woman's pregnancy does not run past what was measured for it nor stop short of the limit set for it. As-Sa'di: it comes neither earlier nor later, neither more nor less, except as His wisdom and knowledge require.",
            "bn": "ওয়া কুল্লু শাইয়িন ইনদাহু বিমিকদার: আর তাঁর কাছে প্রতিটি জিনিস নির্দিষ্ট মাপে। তাবারী বলেন, মিকদার শব্দটি কদর থেকে মিফআল ওজনে গঠিত। তাঁর ব্যাখ্যা: আল্লাহ যা মেপে দিয়েছেন, তার কিছুই সেই মাপ ছাড়িয়ে যায় না। আর তিনি যা চেয়েছেন ও সাজিয়েছেন, তার কিছুই তাঁর ব্যবস্থার চেয়ে কম পড়ে না। ঠিক যেমন কোনো নারীর গর্ভ তার জন্য মাপা মেয়াদ ছাড়িয়ে যায় না, বেঁধে দেওয়া সীমার আগেও থামে না। সা'দী বলেন: তাঁর হিকমত ও জ্ঞান যা দাবি করে, তার বাইরে কিছুই আগে বা পরে হয় না, বাড়েও না, কমেও না।"
          },
          {
            "en": "Qatada widens it: by a term, for Allah has kept safe the provision and the terms of His creatures and set for them an appointed term. Al-Qurtubi notes the narrower sense too, the measure of the child's stay in the womb and of its leaving, and says the verse's generality covers all of it. Ibn Kathir then cites a sound narration that shares the verse's words, though it is not about this verse. Al-Bukhari records it from Usama bin Zayd (1284): a daughter of the Prophet ﷺ sent for him because her child was dying.",
            "bn": "কাতাদা অর্থটা আরও বড় করে দেখেন: নির্দিষ্ট মেয়াদে। কারণ আল্লাহ তাঁর সৃষ্টির রিজিক আর আয়ু হেফাজত করে রেখেছেন, আর সেগুলোর জন্য বেঁধে দিয়েছেন এক নির্ধারিত সময়। কুরতুবী সংকীর্ণ অর্থটাও উল্লেখ করেন: গর্ভে সন্তানের থাকার আর বেরিয়ে আসার মাপ। তারপর বলেন, আয়াতের ব্যাপকতা এর সবকিছুকেই ধরে। এরপর ইবন কাসীর একটি সহীহ বর্ণনা আনেন, যার শব্দ এ আয়াতের মতো, যদিও বর্ণনাটি এ আয়াত নিয়ে নয়। বুখারী তা উসামা ইবন যায়দ (রাঃ) থেকে বর্ণনা করেছেন (১২৮৪): নবী ﷺ-এর এক কন্যা তাঁকে খবর পাঠালেন, কারণ তাঁর শিশুটি মৃত্যুশয্যায় ছিল।"
          },
          {
            "en": "He sent back his greeting and said: \"Whatever Allah takes is for Him and whatever He gives, is for Him, and everything with Him has a limited fixed term (in this world) and so she should be patient and hope for Allah's reward.\" Ibn Kathir also relays a reflection from Makhul. The child in its mother's womb does not search, grieve or fret; its provision simply comes to it. Grown, it says: it is death or killing, so where will my provision come from? Makhul answers: woe to you, He fed you in the womb and as a small child. Then he recited this verse.",
            "bn": "তিনি সালাম পাঠিয়ে বলে দিলেন: \"আল্লাহ যা নেন তা তাঁরই, আর যা দেন তাও তাঁরই। তাঁর কাছে প্রত্যেক জিনিসের এক নির্ধারিত মেয়াদ আছে। তাই সে যেন ধৈর্য ধরে আর আল্লাহর কাছে সওয়াবের আশা রাখে।\" ইবন কাসীর মাকহূলের একটি চিন্তাও উদ্ধৃত করেন। মায়ের পেটের শিশু কিছু খোঁজে না, দুঃখ করে না, দুশ্চিন্তাও করে না। তার রিজিক আপনা থেকেই তার কাছে চলে আসে। বড় হয়ে সে বলে: মৃত্যু হবে নয়তো খুন, আমার রিজিক আসবে কোথা থেকে? মাকহূল জবাব দেন: আফসোস তোমার জন্য! তিনিই তো তোমাকে মায়ের পেটে আর ছোট্ট শিশু অবস্থায় খাইয়েছেন। তারপর তিনি এ আয়াত পাঠ করেন।"
          }
        ]
      }
    ]
  },
  "13:10": {
    "sections": [
      {
        "h": {
          "en": "Four People in One Line",
          "bn": "এক বাক্যে চারজন মানুষ"
        },
        "p": [
          {
            "en": "After 13:8 and 13:9 have spoken of what every womb carries and of all that is unseen and witnessed, the next verse turns to its listeners with one small word, minkum, of you. Sawa'un minkum: alike, of you, are the one who keeps his words secret and the one who says them aloud, the one who hides by night and the one who goes about by day. Four people fit into fourteen Arabic words. Two are known by how they speak, two by how they move.",
            "bn": "১৩:৮ বলেছে প্রতিটি গর্ভ কী বহন করে, ১৩:৯ বলেছে সব অদেখা আর দেখা জিনিসের কথা। এবার আয়াত ফিরে তাকায় শ্রোতাদের দিকে, ছোট্ট একটা শব্দে: মিনকুম, তোমাদের মধ্যে। সাওয়াউম মিনকুম: তোমাদের মধ্যে যে কথা গোপন রাখে আর যে জোরে বলে, যে রাতে লুকিয়ে থাকে আর যে দিনে চলাফেরা করে, সবাই সমান। চৌদ্দটি আরবি শব্দে চারজন মানুষ। দুজনকে চেনা যায় কথা বলার ধরনে, দুজনকে চলাফেরায়।"
          },
          {
            "en": "At-Tabari hears everyone addressed. He explains sawa' as mu'tadil, level, and writes: level before Allah, of you, O people, are all four, and nothing of it is hidden from Him. His reason follows in a single clause: nothing can keep itself secret with Him. Ibn Kathir opens in the same way, saying that Allah tells of His knowledge encompassing all His creation. The womb has its own reflection at 13:8. Here the same knowledge reaches our conversations and our comings and goings.",
            "bn": "তাবারীর কানে এ সম্বোধন সবার জন্য। সাওয়া শব্দের অর্থ তিনি করেন মু'তাদিল, অর্থাৎ সমান সমান। তিনি লেখেন: হে মানুষ, তোমাদের মধ্যে এই চারজনই আল্লাহর কাছে সমান, এর কিছুই তাঁর কাছে গোপন নয়। কারণটাও বলেন এক কথায়: তাঁর কাছে কোনো কিছুই নিজেকে লুকিয়ে রাখতে পারে না। ইবন কাসীরও শুরু করেন একইভাবে: আল্লাহ জানাচ্ছেন, তাঁর জ্ঞান গোটা সৃষ্টিকে ঘিরে আছে। গর্ভের কথা ১৩:৮ আয়াতের আলোচনায় আছে। এখানে সেই একই জ্ঞান এসে পৌঁছায় আমাদের কথাবার্তায়, আমাদের আসা-যাওয়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Level in Knowledge, Not Worth",
          "bn": "জ্ঞানে সমান, মর্যাদায় নয়"
        },
        "p": [
          {
            "en": "Equal in what? The commentaries read here answer together. Al-Baghawi says: in Allah's knowledge. As-Sa'di says: in His knowledge, His hearing and His sight. Ma'arif al-Qur'an adds power, since no one stands outside either His knowledge or His control. Al-Muyassar takes the second pair as the one who screens his deeds in the dark of night and the one who does them openly in broad daylight. None of them says that the four are equal in goodness. What is level is how fully each of them is known.",
            "bn": "সমান কোন দিক থেকে? এখানে দেখা তাফসীরগুলোর উত্তর একই দিকে যায়। বাগাভী বলেন, আল্লাহর জ্ঞানে। সা'দী বলেন, তাঁর জ্ঞানে, শোনায় আর দেখায়। মাআরিফুল কুরআন এর সঙ্গে ক্ষমতার কথাও জুড়ে দেয়, কারণ তাঁর জ্ঞান বা নিয়ন্ত্রণ, কোনোটার বাইরেই কেউ নেই। মুয়াসসার দ্বিতীয় জোড়ার অর্থ করে এভাবে: একজন রাতের আঁধারে নিজের কাজ ঢেকে রাখে, আরেকজন দিনের আলোয় প্রকাশ্যে করে। চারজন ভালোত্বে সমান, এ কথা কেউ বলেননি। সমান শুধু এটুকু যে প্রত্যেককেই পুরোপুরি জানা আছে।"
          },
          {
            "en": "Al-Qurtubi makes the point plainly. What is meant, he says, is that Allah knows the good and evil a person keeps secret just as He knows the good and evil he says aloud. Good and evil stay as different as they ever were. He also lists several ways to parse the sentence. Some supply an unspoken word, so that it is the secrecy of one and the openness of the other that are equal; another takes sawa' simply as mustawi, equal, and needs nothing supplied. The sense does not move.",
            "bn": "কুরতুবী কথাটা সোজাসুজি বলেন। এর উদ্দেশ্য হলো, মানুষ ভালো-মন্দ যা গোপন রাখে আল্লাহ তা জানেন, যেমন জানেন সে ভালো-মন্দ যা প্রকাশ করে। ভালো আর মন্দের ফারাক তাতে একটুও কমে না। বাক্যটির গঠন নিয়েও তিনি কয়েকটি ব্যাখ্যা দেন। কোনোটিতে একটা উহ্য শব্দ ধরতে হয়, তখন সমান হয় একজনের গোপন করা আর অন্যজনের প্রকাশ করা। আরেকটিতে সাওয়া মানে সোজাসুজি মুসতাওয়ী, সমান, আলাদা কিছু ধরে নিতে হয় না। তাতে মূল কথা বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Secret Speech Begins",
          "bn": "গোপন কথার শুরু কোথায়"
        },
        "p": [
          {
            "en": "Asarra al-qawl, he kept the word secret; jahara bihi, he said it aloud. Where does the line fall between them? Al-Qurtubi draws it around the person: israr is what someone tells himself, and jahr is what he tells another. Ma'arif al-Qur'an draws it by the ear: jahr is speech meant to be heard by others, and sirr is what is said for the speaker's own hearing. On the first account a secret may never reach the lips. On the second it may be a whisper.",
            "bn": "আসাররাল কাওল মানে কথাটা গোপন রাখল, আর জাহারা বিহী মানে তা জোরে বলল। দুইয়ের মাঝে সীমারেখা কোথায়? কুরতুবী রেখাটা টানেন মানুষটিকে ঘিরে: নিজেকে নিজে যা বলা হয় তা ইসরার, অন্যকে যা বলা হয় তা জাহর। মাআরিফুল কুরআন রেখা টানে কান দিয়ে: অন্যে শুনুক বলে যা বলা হয় তা জাহর, শুধু নিজে শোনার মতো করে যা বলা হয় তা সির্র। প্রথম হিসাবে গোপন কথা হয়তো ঠোঁট পর্যন্তই আসে না। দ্বিতীয় হিসাবে তা ফিসফিসও হতে পারে।"
          },
          {
            "en": "Either way the answer is one. Qatada, in at-Tabari, puts it most sharply: all of that is equal with Him, and the secret, with Him, is open. Mujahid says there that the secret and the loud are the same to Him. Ibn Kathir joins two verses to this one: 20:7, that He knows the secret and what is more hidden, and 27:25, that He knows what you conceal and what you declare. What could be more hidden than a secret is taken up in the reflection on 20:7 and 20:8, and the address of 67:13, keep your speech secret or say it aloud, in the one on 67:14.",
            "bn": "যেভাবেই ধরা হোক, উত্তর একটাই। তাবারীতে কাতাদার কথাটা সবচেয়ে ধারালো: এ সবই তাঁর কাছে সমান, তাঁর কাছে গোপনও প্রকাশ্য। সেখানে মুজাহিদও বলেন, গোপন আর প্রকাশ্য তাঁর কাছে একই। ইবন কাসীর এ আয়াতের সঙ্গে দুটি আয়াত মেলান। ২০:৭ বলে, তিনি গোপন জানেন, আর জানেন যা আরও গোপন। ২৭:২৫ বলে, তোমরা যা লুকাও আর যা প্রকাশ করো, তিনি তা জানেন। গোপনের চেয়েও গোপন কী হতে পারে, তা আছে ২০:৭ ও ২০:৮ আয়াতের আলোচনায়। আর ৬৭:১৩ আয়াতের সম্বোধন, কথা গোপন রাখো বা জোরে বলো, তার কথা আছে ৬৭:১৪ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Words 'A'isha Missed",
          "bn": "যে কথা আয়েশা (রাঃ) শুনতে পাননি"
        },
        "p": [
          {
            "en": "Ibn Kathir then brings in a memory from the Prophet's ﷺ own home. A woman came to him with a complaint about her husband. 'A'isha (RA) was close by, at the side of the house, and she swears that some of the woman's words escaped her. Then Allah revealed the opening of surah 58, saying that He had heard. She begins her account by glorifying the One whose hearing takes in all voices. A fuller narration of it, from Ibn Majah, is given in the reflection on 58:1, so only the outline is here.",
            "bn": "এরপর ইবন কাসীর নবী ﷺ-এর নিজের ঘরের একটি স্মৃতি আনেন। এক নারী স্বামীর ব্যাপারে অভিযোগ নিয়ে তাঁর কাছে এসেছিলেন। আয়েশা (রাঃ) কাছেই ছিলেন, ঘরের এক পাশে। তিনি কসম করে বলেন, সেই নারীর কিছু কথা তাঁর কানে আসেনি। তারপর আল্লাহ নাযিল করলেন সূরা ৫৮-এর শুরুটা, যেখানে বলা হলো, তিনি শুনেছেন। আয়েশা (রাঃ) কথা শুরুই করেন সেই সত্তার পবিত্রতা ঘোষণা করে, যাঁর শোনা সব আওয়াজকে ঘিরে আছে। ইবন মাজাহর আরও বিস্তারিত বর্ণনাটি আছে ৫৮:১ আয়াতের আলোচনায়, তাই এখানে শুধু রূপরেখা।"
          },
          {
            "en": "Her words are not an occasion of revelation for 13:10, and none of the commentaries read here reports one. They show the verse at work in a real room. A few steps were enough to make a voice faint to someone standing near, while nothing of it was faint to Allah. Anyone who has had to lower their voice to say something painful, or who had nobody to say it to, can find comfort in that. A low voice loses nothing on its way to Him.",
            "bn": "তাঁর এ কথা ১৩:১০ আয়াত নাযিলের কারণ নয়, আর এখানে দেখা কোনো তাফসীরে তেমন কারণের উল্লেখও নেই। এটি বরং দেখায়, একটা সত্যিকারের ঘরে আয়াতটি কেমন অর্থ নিয়ে দাঁড়ায়। মাত্র কয়েক কদমের দূরত্বে কাছের মানুষের কানেও আওয়াজ ঝাপসা হয়ে গেছে, অথচ আল্লাহর কাছে তার কিছুই ঝাপসা ছিল না। কষ্টের কথা বলতে গিয়ে যাকে গলা নামাতে হয়েছে, কিংবা যার বলার মতো কেউই ছিল না, সে এখানে সান্ত্বনা পেতে পারে। আস্তে বলা কথা তাঁর কাছে পৌঁছাতে গিয়ে কিছুই হারায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Indoors at Night, Out by Day",
          "bn": "রাতে ঘরে, দিনে পথে"
        },
        "p": [
          {
            "en": "Now the second pair. Mustakhfin bil-layl is one who hides in the night; sarib bin-nahar is one who is out in the day. The early voices at-Tabari gathers take the words this way. From Ibn 'Abbas (RA), and from Qatada, Mujahid and 'Ikrima, comes the gloss zahir, in plain view, for sarib. Mujahid puts the hidden one in his house and the other outdoors by day, wherever he may be. Abu Raja' says that one hides in his house and another goes off on his way, and that Allah's knowledge of them is one.",
            "bn": "এবার দ্বিতীয় জোড়া। মুসতাখফিম বিল্লাইল মানে যে রাতে লুকিয়ে থাকে, সারিবুম বিন্নাহার মানে যে দিনে বাইরে থাকে। তাবারী আগের যুগের যাঁদের কথা জড়ো করেছেন, তাঁরা শব্দ দুটি এভাবেই বোঝেন। সারিব-এর অর্থ যাহির, অর্থাৎ যাকে স্পষ্ট দেখা যায়: এ ব্যাখ্যা এসেছে ইবন আব্বাস (রাঃ) থেকে, আবার কাতাদা, মুজাহিদ ও ইকরিমা থেকেও। মুজাহিদের কথায় লুকানো মানুষটি নিজের ঘরে, অন্যজন দিনের বেলা বাইরে, যেখানেই থাকুক। আবু রাজা বলেন, একজন ঘরে লুকিয়ে আছে, আরেকজন নিজের পথে চলেছে, আর তাদের ব্যাপারে আল্লাহর জ্ঞান একই।"
          },
          {
            "en": "Ibn Kathir paints the scene most fully: one is concealed in the depth of his house in the dark of night, the other walks in view in the white light of day, and both are in Allah's knowledge alike. Darkness and walls are the covers people trust most, and neither makes any difference here. He then quotes 11:5, about people who wrap themselves in their garments, and 10:61, about the speck's weight that does not escape your Lord. Each of those verses has its own reflection.",
            "bn": "দৃশ্যটা সবচেয়ে খুলে আঁকেন ইবন কাসীর। একজন রাতের অন্ধকারে ঘরের একেবারে ভেতরে আড়াল হয়ে আছে, আরেকজন দিনের সাদা আলোয় সবার সামনে হাঁটছে। আল্লাহর জ্ঞানে দুজনই সমান। মানুষ সবচেয়ে বেশি ভরসা করে অন্ধকার আর দেয়ালের আড়ালের উপর, অথচ এখানে কোনোটাই কোনো তফাত গড়ে না। এরপর তিনি আনেন ১১:৫, যেখানে কিছু মানুষ নিজেদের কাপড়ে জড়িয়ে নেয়, আর ১০:৬১, যেখানে অণু পরিমাণ জিনিসও আপনার রবের কাছ থেকে হারায় না। দুটি আয়াতেরই আলাদা আলোচনা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Words Turned Around",
          "bn": "উল্টো দিক থেকে দুটি শব্দ"
        },
        "p": [
          {
            "en": "Some scholars of the language read the pair the other way round. Al-Qurtubi names al-Akhfash and Qutrub: for them mustakhfin by night is the one who is visible, and sarib is the one out of sight, gone into a sarab, a burrow. They lean on Arabic usage, in which khafaytu ash-shay' can mean I brought the thing out, and insaraba al-wahshi is said when a wild animal enters its lair. Al-Baghawi passes on the same view without naming anyone, under the words it is said.",
            "bn": "ভাষাবিদদের কেউ কেউ জোড়াটা পড়েন উল্টো দিক থেকে। কুরতুবী নাম নেন আখফাশ ও কুতরুবের। তাঁদের কাছে রাতের মুসতাখফী হলো যাকে দেখা যায়, আর সারিব হলো যে চোখের আড়ালে, সারাব অর্থাৎ গর্তে ঢুকে গেছে। তাঁদের ভরসা আরবি ভাষার ব্যবহার। সেখানে খাফাইতুশ শাই বলে বোঝানো যায় জিনিসটা বের করে আনলাম, আর বুনো প্রাণী নিজের আস্তানায় ঢুকলে বলা হয় ইনসারাবাল ওয়াহশী। বাগাভী কারও নাম না নিয়ে একই মত আনেন, 'বলা হয়' কথাটি দিয়ে।"
          },
          {
            "en": "As-Sa'di's gloss stands apart from both. For him mustakhfin is someone settled in a hidden place, and sarib is someone inside his sarab by day, which he explains as whatever a person hides in: the inside of a house, a cave, a grotto or the like. On his wording both people are out of sight, one by night and one by day. So there are three pictures, and this reflection chooses none of them. Whoever is hidden, and at whatever hour, the sentence ends in the same place: alike to Him.",
            "bn": "সা'দীর ব্যাখ্যা দুটো থেকেই আলাদা। তাঁর কাছে মুসতাখফী হলো যে কোনো গোপন জায়গায় অবস্থান করছে, আর সারিব হলো যে দিনের বেলা নিজের সারাবে ঢুকে আছে। সারাব মানে মানুষ যেখানে আড়াল নেয়: ঘরের ভেতর, গুহা, গহ্বর বা এ রকম কিছু। তাঁর কথায় দুজনই চোখের আড়ালে, একজন রাতে, আরেকজন দিনে। তাহলে ছবি দাঁড়াল তিনটি, আর এ আলোচনা তার কোনোটিকে বেছে নেয় না। যে-ই লুকিয়ে থাকুক, যখনই থাকুক, বাক্য শেষ হয় একই জায়গায়: তাঁর কাছে সবাই সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Roads, Water, a Beast Untied",
          "bn": "পথ, পানি আর বাঁধনছাড়া পশু"
        },
        "p": [
          {
            "en": "Sarib belongs to a wide family of words, and the commentators draw on different members of it. At-Tabari says that saraba, yasrubu, suruban is used of a person who comes into view. Al-Kisa'i, in al-Qurtubi, says it means he went. Al-Qutabi hears quickness in it, someone going off about his needs by day, as in the phrase for water running away. Al-Asma'i points to sarb as a person's road, and al-Baghawi combines two such senses: going along his road, in view.",
            "bn": "সারিব শব্দটির আত্মীয়স্বজন অনেক, আর তাফসীরকারেরা একেকজন একেক আত্মীয়ের কাছে যান। তাবারী বলেন, সারাবা, ইয়াসরুবু, সুরূবান বলা হয় যে সামনে বেরিয়ে আসে তার বেলায়। কুরতুবীতে কিসাঈ বলেন, এর অর্থ সে চলে গেল। কুতাবী এতে শোনেন দ্রুততা: দিনের বেলা যে তাড়াতাড়ি নিজের কাজে বেরিয়ে পড়ে, যেমন পানি বয়ে যাওয়ার বেলায় বলা হয়। আসমাঈ দেখান, সার্ব মানে মানুষের চলার পথ। বাগাভী দুটি অর্থ মিলিয়ে দেন: নিজের পথে চলেছে, সবার চোখের সামনে।"
          },
          {
            "en": "Poetry carries the same double use. At-Tabari quotes Qays ibn al-Khatim asking a woman how she travelled so far by night, when she was not one to go out and be seen. Al-Qurtubi cites half of that line, without the poet's name, for the sense of going. He adds another line, about people who took the tether off the male of their herd, so that it is sarib, going where it likes. That last picture suits the day well: a creature untied, moving freely, and in the verse's own terms known at every step.",
            "bn": "কবিতাতেও শব্দটির এই দুই ব্যবহার দেখা যায়। তাবারী কায়স ইবনুল খাতীমের একটি পঙ্‌ক্তি আনেন। সেখানে এক নারীকে জিজ্ঞেস করা হচ্ছে, যে বাইরে বেরিয়ে মানুষের সামনে আসত না, সে রাতে এত পথ পাড়ি দিল কী করে। কুরতুবী কবির নাম না নিয়ে ওই পঙ্‌ক্তির অর্ধেক আনেন চলে যাওয়ার অর্থে। তিনি আরেকটি পঙ্‌ক্তি যোগ করেন। সেখানে কিছু লোক তাদের পালের মদ্দা পশুর বাঁধন খুলে দিয়েছে, তাই সে সারিব, যেখানে খুশি যায়। শেষ ছবিটা দিনের সঙ্গে বেশ মানায়: বাঁধন নেই, চলাফেরা অবাধ, অথচ আয়াতের কথায় প্রতিটি কদম জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Innocent by Day, Doubtful by Night",
          "bn": "দিনে নির্দোষ, রাতে সন্দেহজনক"
        },
        "p": [
          {
            "en": "One report from Ibn 'Abbas (RA), in at-Tabari and al-Baghawi, joins the two halves into a single person: a man of doubtful conduct who hides by night, and when he comes out by day shows people that he is innocent of sin. At-Tabari's own wording has the hidden one disobeying Allah in the dark, and Khusayf describes someone riding headlong into sins. Abu Raja' and Ibn Kathir mention no sin; their man is simply at home. So the verse can warn a double life without making a suspect of everyone who stays indoors at night.",
            "bn": "ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আছে তাবারী ও বাগাভীতে। সেখানে দুই অর্ধেক মিলে একজন মানুষ হয়ে যায়: সন্দেহজনক চালচলনের এক লোক, রাতে লুকিয়ে থাকে, আর দিনে বেরিয়ে মানুষকে দেখায় সে গুনাহ থেকে মুক্ত। তাবারীর নিজের ভাষাতেও লুকানো মানুষটি অন্ধকারে আল্লাহর নাফরমানি করছে। খুসাইফ বলেন এমন একজনের কথা, যে গুনাহের দিকে বেপরোয়া ছুটছে। আবু রাজা ও ইবন কাসীর কোনো গুনাহের কথা তোলেন না, তাঁদের মানুষটি কেবল ঘরে আছে। তাই আয়াতটি দ্বিমুখী জীবনকে সতর্ক করতে পারে, কিন্তু রাতে ঘরে থাকা প্রত্যেককে সন্দেহের পাত্র বানায় না।"
          },
          {
            "en": "None of the commentaries read here ties a hadith of the Prophet ﷺ to this verse. A general narration, not attached to it, speaks of what happens when a person is alone. Ibn Majah records it in his Sunan (4245) and gives no grading. It is a hard text to read. What opens it to us is the question in the middle: Thawban (RA) does not ask for anyone's name. He asks how he and his companions can avoid becoming such people without knowing it.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, মানুষ একা থাকলে কী করে তা নিয়ে কথা বলে। ইবন মাজাহ তাঁর সুনানে (৪২৪৫) এটি এনেছেন, কোনো মান উল্লেখ করেননি। বর্ণনাটি পড়া কঠিন। মাঝখানের প্রশ্নটাই আমাদের জন্য দরজা খুলে দেয়। সাওবান (রাঃ) কারও নাম জানতে চান না। তিনি জানতে চান, নিজেদের অজান্তে তাঁরা যেন অমন মানুষ হয়ে না যান, তার উপায় কী।"
          },
          {
            "en": "It was narrated from Thawban that the Prophet (ﷺ) said: \"I certainly know people of my nation who will come on the Day of Resurrection with good deeds like the mountains of Tihamah, but Allah will make them like scattered dust.\" Thawban said: \"O Messenger of Allah, describe them to us and tell us more, so that we will not become of them unknowingly.\" He said: \"They are your brothers and from your race, worshipping at night as you do, but they will be people who, when they are alone, transgress the sacred limits of Allah.\"",
            "bn": "সাওবান (রাঃ) থেকে বর্ণিত, নবী ﷺ বলেছেন: \"আমি আমার উম্মতের এমন কিছু লোককে অবশ্যই জানি, যারা কিয়ামতের দিন তিহামার সাদা পাহাড়ের মতো নেক আমল নিয়ে আসবে, আর আল্লাহ তাআলা সেগুলোকে বিক্ষিপ্ত ধুলা বানিয়ে দেবেন।\" সাওবান বললেন: \"হে আল্লাহর রাসূল, আমাদের কাছে তাদের বর্ণনা দিন, তাদের কথা স্পষ্ট করে বলুন, যাতে অজান্তে আমরা তাদের দলে পড়ে না যাই।\" তিনি বললেন: \"শোনো, তারা তোমাদেরই ভাই, তোমাদেরই জাতের মানুষ। তোমরা যেমন রাত থেকে অংশ নাও, তারাও তেমনি নেয়। কিন্তু তারা এমন লোক, আল্লাহর হারাম করা বিষয়ের সঙ্গে একা হলে তা লঙ্ঘন করে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "That question is for oneself. The verse says what Allah knows; it gives nobody else a right to pry, to guess at what a neighbour does after dark, or to pass judgement on any living person or community. Nor is the cure to announce one's faults. The hadith from Abu Hurayra (RA) quoted at 31:12 warns the person who sinned at night under Allah's screen and then told of it in the morning. What remains is quieter: to stop, and to say so to the One who already knows.",
            "bn": "প্রশ্নটা নিজের জন্য। আয়াত বলছে আল্লাহ কী জানেন। এতে আর কারও উঁকি দেওয়ার অধিকার জন্মায় না, অন্ধকার নামলে প্রতিবেশী কী করে তা আন্দাজ করার অধিকারও না, জীবিত কোনো মানুষ বা সম্প্রদায়ের উপর রায় দেওয়ার অধিকারও না। আবার নিজের দোষ সবাইকে জানিয়ে দেওয়াও এর চিকিৎসা নয়। ৩১:১২ আয়াতের আলোচনায় আবু হুরায়রা (রাঃ)-এর যে হাদীস আছে, তা সেই মানুষকে সতর্ক করে যে রাতে আল্লাহর পর্দার আড়ালে গুনাহ করল, আর সকালে নিজেই তা বলে বেড়াল। বাকি থাকে নীরব একটা পথ: থেমে যাওয়া, আর যিনি আগে থেকেই জানেন তাঁকেই সে কথা বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Either Way, Then Guarded",
          "bn": "দুভাবেই শোনা, তারপর পাহারা"
        },
        "p": [
          {
            "en": "For a believer this levelness is also a relief. A du'a said under the breath is at no disadvantage. In the report from Abu Dawud quoted at 7:205, the Prophet ﷺ asks Abu Bakr (RA) about praying in a low voice, and he answers that the One he was speaking to had heard him. That report is not about this verse, yet one man's night prayer shows what the verse says of everyone. The loud voice is heard, and so is the one that hardly leaves the chest.",
            "bn": "মুমিনের জন্য এই সমান হওয়াটা স্বস্তিরও। নিচু গলার দোয়া কোনো দিক থেকে পিছিয়ে থাকে না। আবু দাউদের একটি বর্ণনা আছে ৭:২০৫ আয়াতের আলোচনায়। সেখানে নবী ﷺ আবু বকর (রাঃ)-কে নিচু গলায় নামাজ পড়ার কথা জিজ্ঞেস করেন। তিনি জবাব দেন, যাঁর সঙ্গে কথা বলছিলেন, তাঁকে তো শুনিয়েছেন। বর্ণনাটি এ আয়াত নিয়ে নয়, তবু আয়াত যা সবার ব্যাপারে বলে, একজন মানুষের রাতের নামাজে তা-ই দেখা যায়। জোরালো গলা শোনা হয়, আর যে আওয়াজ বুক ছেড়ে প্রায় বেরোয়ই না, তা-ও শোনা হয়।"
          },
          {
            "en": "The next verse continues at once: for him are angels who come in turns, before him and behind him. Ma'arif al-Qur'an calls it an elaboration of this point, and the reflection on 13:11 follows the move from being known to being kept. A small practice fits tonight. Do one good deed that nobody will see, and leave one habit that depends on nobody seeing. Then let tomorrow's daylight find the same person the darkness did.",
            "bn": "পরের আয়াত সঙ্গে সঙ্গেই কথাটা এগিয়ে নেয়: তার জন্য আছে পালা করে আসা ফেরেশতা, তার সামনে আর পেছনে। মাআরিফুল কুরআন একে বলে এ কথারই বিস্তার। জানা থেকে পাহারায় যাওয়ার এই পথটুকু ধরে এগোয় ১৩:১১ আয়াতের আলোচনা। আজ রাতের জন্য ছোট একটা আমল হতে পারে। এমন একটা ভালো কাজ করুন যা কেউ দেখবে না। আর এমন একটা অভ্যাস ছাড়ুন, যা টিকে আছে কেউ দেখছে না বলেই। তারপর অন্ধকার যে মানুষটাকে পেয়েছিল, কালকের দিনের আলোও যেন তাকেই পায়।"
          }
        ]
      }
    ]
  },
  "13:11": {
    "sections": [
      {
        "h": {
          "en": "From Being Known to Being Kept",
          "bn": "জানা থেকে আগলে রাখা"
        },
        "p": [
          {
            "en": "The verses before this are about knowledge: of what the wombs carry and lose (13:8), of the unseen and the witnessed (13:9), and then, brought close, of whoever hides his words or says them aloud, hides by night or goes about by day, all alike to Him (13:10). Then 13:11 opens with lahu, for him, and the commentators must first decide who that him is.",
            "bn": "এর আগের আয়াতগুলোর বিষয় আল্লাহর জ্ঞান। ১৩:৮ বলছে, প্রতিটি নারী গর্ভে কী বহন করে, গর্ভ কী কমায় আর কী বাড়ায়, আল্লাহ সব জানেন। ১৩:৯ তাঁকে বলছে গায়েব ও প্রকাশ্য সবকিছুর জ্ঞাতা। ১৩:১০ কথাটা মানুষের একেবারে কাছে নিয়ে আসে। কেউ কথা গোপন রাখুক বা জোরে বলুক, রাতের আঁধারে লুকিয়ে থাকুক বা দিনের আলোয় ঘুরে বেড়াক, তাঁর কাছে সবাই সমান। তারপর ১৩:১১ শুরু হয় 'লাহু' দিয়ে, মানে তার জন্য। তাফসীরকারদের প্রথম কাজ তাই এটা ঠিক করা যে এই 'তার' আসলে কে।"
          },
          {
            "en": "At-Tabari and al-Baghawi both take min bayni yadayhi, before him, as in front of this man who hides by night and goes out by day, and min khalfihi as behind his back. As-Sa'di ties the two verses together: just as Allah's knowledge surrounds a person, Allah has sent these guardians over His servants, so that neither their states nor their deeds stay hidden and none of it is forgotten. The verse moves from being known to being kept.",
            "bn": "তাবারী ও বাগাভী দুজনেই 'মিন বাইনি ইয়াদাইহি' বলতে বোঝেন তার সামনের দিক, মানে রাতে লুকিয়ে থাকা আর দিনে বেরিয়ে পড়া সেই লোকটির সামনে। 'মিন খালফিহি' মানে তার পিঠের পেছনে। দুই আয়াতের বাঁধনটা সা'দী দেখিয়ে দেন। আল্লাহর জ্ঞান যেমন মানুষকে ঘিরে আছে, তেমনি তিনি বান্দাদের উপর এই পাহারাদারদের পাঠিয়েছেন। ফলে তাদের অবস্থা বা আমল কিছুই আড়ালে থাকে না, কিছুই ভুলে যাওয়া হয় না। আয়াতটি তাই জানার কথা থেকে আগলে রাখার কথায় এগিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Come Back in Turns",
          "bn": "পালা করে যারা ফিরে আসে"
        },
        "p": [
          {
            "en": "Mu'aqqibat comes from ta'qib, which at-Tabari, al-Qurtubi and al-Baghawi all define as returning after a beginning. Al-Qurtubi adds Abu l-Haytham's picture from the well: among camels, the mu'aqqibat are those waiting behind the herd that crowds the trough, so that when one she-camel leaves, another takes her place. The form is feminine though malak, angel, is masculine, and the three explain it as a plural of a plural: one mu'aqqib, a company mu'aqqiba, then mu'aqqibat.",
            "bn": "মুআক্কিবাত শব্দের মূল তা'কীব। তাবারী, কুরতুবী ও বাগাভী তিনজনেই এর অর্থ বলেন: শুরু করার পর আবার ফিরে আসা। কুরতুবী আবুল হাইসামের একটা ছবি তুলে আনেন পানির ঘাট থেকে। উটের বেলায় মুআক্কিবাত হলো সেই উটনীরা, যারা হাউজে ভিড় করা পালের পেছনে দাঁড়িয়ে থাকে। একটা সরে গেলেই আরেকটা তার জায়গা নেয়। আরবিতে 'মালাক' বা ফেরেশতা শব্দটি পুংলিঙ্গ, অথচ মুআক্কিবাত স্ত্রীলিঙ্গের রূপ। তিনজনেরই ব্যাখ্যা, এটি বহুবচনের বহুবচন: একজন মুআক্কিব, একদল মুআক্কিবা, তারপর মুআক্কিবাত।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi describe the turn itself: when the night's angels ascend, the day's follow in their wake, and then the reverse. Ibn Kathir counts them. Two, on the right and the left, record deeds, the one on the right writing the good and the one on the left the bad; two more guard, one behind and one in front. A person is thus among four angels by day, and four others take their place by night.",
            "bn": "পালাবদলটা কেমন, বাগাভী ও কুরতুবী তা বর্ণনা করেন। রাতের ফেরেশতারা উপরে উঠে গেলে তাদের পিছু পিছু আসে দিনের ফেরেশতারা। আবার দিনের ফেরেশতারা উঠে গেলে আসে রাতের দল। ইবন কাসীর তাঁদের সংখ্যাও গুনে দেন। ডানে ও বাঁয়ে দুজন আমল লেখেন। ডানেরজন লেখেন নেকি, বাঁয়েরজন গুনাহ। আরও দুজন পাহারা দেন, একজন পেছনে, একজন সামনে। ফলে দিনের বেলা একজন মানুষ থাকে চার ফেরেশতার মাঝে, আর রাতে তাঁদের জায়গায় আসেন আরও চারজন।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, or a Ruler's Guards",
          "bn": "ফেরেশতা, নাকি শাসকের প্রহরী"
        },
        "p": [
          {
            "en": "Who the mu'aqqibat are is a real disagreement, and at-Tabari opens with it. One group says they are angels taking turns over the servant: he gives this from al-Hasan, Mujahid, Ibrahim an-Nakha'i, Qatada and Ibn Jurayj, and from Ibn 'Abbas by more than one route. There is no servant but has an angel assigned to guard him, asleep and awake, from jinn, humans and creeping things; whatever comes at him, the angel says, back! except something Allah permits, which then reaches him.",
            "bn": "মুআক্কিবাত কারা, এ নিয়ে সত্যিকারের মতভেদ আছে, আর তাবারী আলোচনা শুরুই করেন সেখান থেকে। একদল বলেন, এঁরা ফেরেশতা, পালা করে বান্দার উপর আসেন। তাবারী এ মত আনেন হাসান, মুজাহিদ, ইবরাহীম নাখঈ, কাতাদা ও ইবন জুরাইজ থেকে, আর ইবন আব্বাস থেকে একাধিক সূত্রে। মুজাহিদ বলেন, এমন কোনো বান্দা নেই যার জন্য একজন ফেরেশতা নিযুক্ত নেই। ঘুমে ও জাগরণে তিনি তাকে জিন, মানুষ আর বিষাক্ত প্রাণী থেকে রক্ষা করেন। কিছু তার দিকে এগোলেই ফেরেশতা বলেন, পিছু হটো! তবে আল্লাহ যার অনুমতি দেন, সেটা তার কাছে পৌঁছেই যায়।"
          },
          {
            "en": "A second group says they are the guards who relieve each other around an emir. At-Tabari reports from Ibn 'Abbas, through Sa'id ibn Jubayr, that this is a king of this world with guard behind guard; from 'Ikrima, the emirs and their processions; and from ad-Dahhak, the sultan guarding himself against Allah, the people of shirk. At-Tabari prefers this reading. The him of lahu, he argues, is the man hiding by night, nearer in the text than the Knower of the unseen in 13:9, and the verse's close shows whom it means.",
            "bn": "আরেক দল বলেন, এঁরা শাসকের চারপাশে পালা করে দায়িত্ব নেওয়া প্রহরী। তাবারী সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস থেকে আনেন: এ হলো দুনিয়ার কোনো রাজা, যার এক দল প্রহরীর পেছনে আরেক দল। ইকরিমা বলেন, এরা আমীর-উমারা ও তাদের বহর। দাহহাক বলেন, এ সেই সুলতান যে আল্লাহর বিরুদ্ধে নিজেকে পাহারায় ঘিরে রাখে, অর্থাৎ শিরককারীরা। তাবারী নিজে এ ব্যাখ্যাটিই বেছে নেন। তাঁর যুক্তি, 'লাহু'-র 'তার' হলো রাতে লুকিয়ে থাকা সেই লোক। ১৩:৯ আয়াতের 'গায়েবের জ্ঞাতা'-র চেয়ে সে বাক্যে বেশি কাছে। আর আয়াতের শেষ অংশই দেখিয়ে দেয় কাদের কথা হচ্ছে।"
          },
          {
            "en": "On his reading these guards protect such a man thinking they can fend off Allah's command, and the verse answers that when Allah intends ill for a people, their guards avail them nothing. Al-Qurtubi records at-Tabari's choice by name but calls the angels reading correct, held by al-Hasan, Mujahid, Qatada and Ibn Jurayj and chosen by an-Nahhas, who argued from the hadith of angels in turns. Ibn Kathir harmonises: what Ibn 'Abbas, 'Ikrima and ad-Dahhak apparently meant, he says, is that the angels guard servants as guards guard their kings.",
            "bn": "তাবারীর পাঠে প্রহরীরা লোকটিকে পাহারা দেয় এই ভেবে যে আল্লাহর হুকুম তারা ঠেকিয়ে দিতে পারবে। আয়াত তার জবাবে বলে, আল্লাহ কোনো সম্প্রদায়ের অমঙ্গল চাইলে তাদের প্রহরী কোনো কাজে আসে না। কুরতুবী তাবারীর এই পছন্দের কথা নাম ধরে উল্লেখ করেন, তবে নিজে সঠিক বলেন ফেরেশতার ব্যাখ্যাকে। এ মত হাসান, মুজাহিদ, কাতাদা ও ইবন জুরাইজের, আর নাহহাস এটিই বেছে নিয়েছেন পালা করে আসা ফেরেশতাদের হাদীসকে দলিল ধরে। ইবন কাসীর দুই মতকে মিলিয়ে দেন। তাঁর মতে ইবন আব্বাস, ইকরিমা ও দাহহাক সম্ভবত বোঝাতে চেয়েছেন, রাজাদের যেমন প্রহরী পাহারা দেয়, ফেরেশতারাও বান্দাদের তেমনি পাহারা দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Meeting at Fajr and 'Asr",
          "bn": "ফজর ও আসরে দুই দলের দেখা"
        },
        "p": [
          {
            "en": "Three of the commentators cite on this verse the hadith an-Nahhas relied on. Al-Baghawi gives it with his own chain through Malik, from Abu z-Zinad, from al-A'raj, from Abu Hurayrah; Ibn Kathir introduces it with the words \"as came in the Sahih\"; al-Qurtubi says the imams narrated it. Qatada, in at-Tabari, gives the same gathering of the angels at the 'Asr and dawn prayers, introduced only with \"we were told\".",
            "bn": "নাহহাস যে হাদীসকে দলিল ধরেছেন, তিনজন তাফসীরকার এ আয়াতে সেটি এনেছেন। বাগাভী আনেন নিজের সনদে, মালিক থেকে, আবুয যিনাদ থেকে, আ'রাজ থেকে, আবু হুরায়রা (রাঃ) থেকে। ইবন কাসীর হাদীসটির আগে বলেন, 'যেমন সহীহতে এসেছে'। কুরতুবী বলেন, ইমামগণ এটি বর্ণনা করেছেন। তাবারীর বর্ণনায় কাতাদাও আসর ও ফজরের নামাযে ফেরেশতাদের একত্র হওয়ার কথা বলেন, তবে শুধু 'আমাদের জানানো হয়েছে' বলে।"
          },
          {
            "en": "In al-Bukhari's Sahih (no. 555), under that same chain, Abu Hurayrah (RA) narrates that the Messenger of Allah ﷺ said: \"Angels come to you in succession by night and day and all of them get together at the time of the Fajr and 'Asr prayers. Those who have passed the night with you (or stayed with you) ascend (to the Heaven) and Allah asks them, though He knows everything about you, well, 'In what state did you leave my slaves?' The angels reply: 'When we left them they were praying and when we reached them, they were praying.'\"",
            "bn": "সহীহ বুখারীতে (৫৫৫) ঠিক এই সনদেই আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"তোমাদের মাঝে পালাক্রমে আসে রাতের একদল ফেরেশতা আর দিনের একদল ফেরেশতা। ফজরের নামায ও আসরের নামাযে তারা একত্র হয়। তারপর যারা তোমাদের মাঝে রাত কাটিয়েছে তারা উপরে উঠে যায়। তখন তাদের রব তাদের জিজ্ঞেস করেন, অথচ তিনি তাদের চেয়ে ভালো জানেন: আমার বান্দাদের কোন অবস্থায় রেখে এলে? তারা বলে: আমরা যখন তাদের রেখে এলাম তখন তারা নামায পড়ছিল, আর যখন তাদের কাছে গিয়েছিলাম তখনও তারা নামায পড়ছিল।\""
          }
        ]
      },
      {
        "h": {
          "en": "His Command, or His Decree",
          "bn": "তাঁর হুকুম, নাকি তাঁর তাকদীর"
        },
        "p": [
          {
            "en": "Yahfazunahu min amri Allah carries a second disagreement, over the small word min. Qatada reads it as bi-amri Allah, by Allah's command, a wording some readings have; Ibn 'Abbas, through 'Ali ibn Abi Talha, says by Allah's permission, the mu'aqqibat being themselves from His command. Ma'arif al-Qur'an takes min as the ba' of causation. Al-Hasan reads it as 'an, at Allah's command, which al-Qurtubi calls close to the first: their guarding comes from Allah, not from themselves.",
            "bn": "'ইয়াহফাযূনাহু মিন আমরিল্লাহ' অংশে দ্বিতীয় মতভেদ, ছোট্ট শব্দ 'মিন' নিয়ে। কাতাদা এর অর্থ করেন 'বি-আমরিল্লাহ', আল্লাহর হুকুমে। তিনি জানান, কোনো কোনো কিরাআতে হুবহু এ শব্দটিই আছে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস বলেন, আল্লাহর অনুমতিতে, আর মুআক্কিবাতরা নিজেরাই তাঁর হুকুমের অংশ। মাআরিফুল কুরআন 'মিন'-কে কারণবাচক 'বা' অর্থে নেয়। হাসান একে পড়েন 'আন' অর্থে, মানে আল্লাহর হুকুম অনুযায়ী। কুরতুবী বলেন, এটি প্রথম মতের কাছাকাছি। পাহারাটা আসে আল্লাহর কাছ থেকে, ফেরেশতাদের নিজেদের পক্ষ থেকে নয়।"
          },
          {
            "en": "Others read it as guarding him against what Allah decrees, until it comes. Ibn Kathir and at-Tabari report from 'Ikrima, from Ibn 'Abbas: angels guard him before and behind, and when His decree comes they leave him. A man of Murad warned 'Ali (RA), at prayer, that people meant to kill him; 'Ali answered that with every man are two angels guarding him from what has not been decreed, and when the decree comes they leave him to it, for the appointed term is a strong shield. Ibrahim an-Nakha'i, in at-Tabari, says: from the jinn.",
            "bn": "অন্যদের পাঠে অর্থ দাঁড়ায়, আল্লাহ যা নির্ধারণ করেন তা না আসা পর্যন্ত তারা তাকে আগলে রাখে। ইবন কাসীর ও তাবারী ইকরিমার সূত্রে ইবন আব্বাস থেকে আনেন: ফেরেশতারা সামনে-পেছনে তাকে পাহারা দেন, আর তাঁর তাকদীর এসে গেলে তাকে ছেড়ে সরে যান। আলী (রাঃ) নামাযে ছিলেন, মুরাদ গোত্রের এক লোক এসে সাবধান করল, মুরাদের কিছু লোক আপনাকে হত্যা করতে চায়। আলী জবাব দিলেন, প্রত্যেক মানুষের সঙ্গে দুজন ফেরেশতা থাকেন। যা তাকদীরে লেখা হয়নি তা থেকে তাঁরা তাকে রক্ষা করেন। তাকদীর এসে গেলে তাঁরা পথ ছেড়ে দেন, কারণ নির্ধারিত আয়ুই মজবুত ঢাল। তাবারীর বর্ণনায় ইবরাহীম নাখঈ ছোট্ট করে বলেন: জিন থেকে।"
          },
          {
            "en": "Al-Qurtubi gives a distinction in the scholars' name. Allah has made His commands of two kinds. One He has decreed to arrive and befall the person, and nothing repels or changes it. The other He has decreed to come but not to befall: He has decreed instead that it be turned away, by repentance, supplication, charity and guarding. Guarding itself is on his list: one of the means, inside the decree, by which a harm on its way is turned aside.",
            "bn": "এরপর কুরতুবী আলেমদের নামে একটি পার্থক্য তুলে ধরেন। আল্লাহ তাঁর আদেশগুলোকে দুই ধরনের করেছেন। এক ধরনের বেলায় তিনি ঠিক করে রেখেছেন যে তা আসবে এবং মানুষটির উপর পড়বেই। কেউ তা ঠেকাতে বা বদলাতে পারে না। আরেক ধরনের বেলায় তিনি ঠিক করেছেন তা আসবে, কিন্তু পড়বে না। বরং তিনি ঠিক করে রেখেছেন, তওবা, দোয়া, সদকা আর হেফাজতের মাধ্যমে তা সরে যাবে। খেয়াল করুন, হেফাজত নিজেও এই তালিকায় আছে। তাকদীরের ভেতরেই এটি একটি উপায়, যার মাধ্যমে আসতে থাকা বিপদ সরে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is in Themselves",
          "bn": "নিজেদের ভেতরে যা আছে"
        },
        "p": [
          {
            "en": "Inna Allaha la yughayyiru ma bi-qawmin hatta yughayyiru ma bi-anfusihim: Allah does not change what is with a people until they change what is in themselves. At-Tabari glosses the first as wellbeing and blessing, which He would remove before destroying them, and the second as their wronging and assaulting each other, after which His punishment comes. The Muyassar: He does not change a blessing He gave a people unless they change what He commanded them and disobey Him.",
            "bn": "'ইন্নাল্লাহা লা ইউগাইয়িরু মা বিকাওমিন হাত্তা ইউগাইয়িরু মা বিআনফুসিহিম': আল্লাহ কোনো সম্প্রদায়ের অবস্থা বদলান না, যতক্ষণ না তারা নিজেদের ভেতরের অবস্থা বদলায়। তাবারীর ব্যাখ্যায় প্রথম অংশ হলো সুস্থতা ও নিয়ামত, যা তিনি তুলে নিয়ে তাদের ধ্বংস করে দেন। দ্বিতীয় অংশ হলো তাদের পরস্পরের প্রতি জুলুম আর একে অন্যের উপর বাড়াবাড়ি। তখনই নেমে আসে তাঁর শাস্তি। মুয়াসসার বলে, আল্লাহ কোনো সম্প্রদায়কে দেওয়া নিয়ামত বদলান না, যতক্ষণ না তারা তাঁর হুকুম বদলে দিয়ে নাফরমানি করে।"
          },
          {
            "en": "The Qur'an says the same in 8:53: Allah would never change a favour He had bestowed on a people until they change what is in themselves. Ibn Kathir adds a report from Ibrahim: Allah revealed to a prophet of the Children of Israel that no town or household turns from His obedience to disobedience but He turns them from what they love to what they dislike. A raised version, through 'Ali, runs the other way, from punishment to mercy; Ibn Kathir calls it strange, with a narrator he does not know.",
            "bn": "কুরআন ৮:৫৩ আয়াতে একই কথা বলে: আল্লাহ কোনো সম্প্রদায়কে যে নিয়ামত দেন, তারা নিজেদের ভেতরের অবস্থা না বদলানো পর্যন্ত তিনি তা বদলান না। ইবন কাসীর এ অংশের সমর্থনে ইবরাহীমের একটি বর্ণনা আনেন। আল্লাহ বনী ইসরাঈলের এক নবীকে ওহী পাঠালেন: আপনার কওমকে বলুন, কোনো জনপদ বা কোনো ঘরের লোক আল্লাহর আনুগত্যে থেকে যদি নাফরমানির দিকে সরে যায়, তবে তিনি তাদের প্রিয় জিনিস থেকে সরিয়ে অপ্রিয়ের দিকে নিয়ে যান। আলীর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনায় কথাটা চলে উল্টো দিকে: নাফরমানি ছেড়ে আনুগত্যে এলে আযাব বদলে যায় রহমতে। ইবন কাসীর সেটিকে বলেন গরীব, আর জানান, এর সনদে এমন একজন আছেন যাঁকে তিনি চেনেন না।"
          },
          {
            "en": "As-Sa'di gives both directions. What is with a people is blessing, kindness and ease of living, removed when they move from faith to disbelief, from obedience to disobedience, or from gratitude for Allah's favours to arrogance in them. Likewise, when servants change the disobedience in themselves for obedience, Allah changes their misery into good, joy and mercy. Ma'arif al-Qur'an reads the verse in the first direction: a people leave gratitude and obedience, and Allah changes His way of mercy and protection with them.",
            "bn": "সা'দী দুই দিকের কথাই বলেন। সম্প্রদায়ের কাছে যা থাকে তা হলো নিয়ামত, অনুগ্রহ আর স্বচ্ছন্দ জীবন। ঈমান ছেড়ে কুফরে, আনুগত্য ছেড়ে নাফরমানিতে, কিংবা আল্লাহর নিয়ামতের শোকর ছেড়ে তা নিয়ে অহংকারে চলে গেলে এগুলো কেড়ে নেওয়া হয়। আবার বান্দারা যদি নিজেদের নাফরমানি ছেড়ে আনুগত্যে ফেরে, আল্লাহ তাদের দুর্দশা বদলে দেন কল্যাণ, আনন্দ আর রহমতে। মাআরিফুল কুরআন আয়াতের অর্থ হিসেবে প্রথম দিকটাই ধরে রাখে। এখানে যে পরিবর্তনের কথা, তা হলো কোনো সম্প্রদায়ের শোকর ও আনুগত্য ছেড়ে দেওয়া। তখন আল্লাহও তাদের সঙ্গে তাঁর রহমত ও হেফাজতের আচরণ বদলে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Only One's Own Sin",
          "bn": "শুধু নিজের গুনাহেই নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi cautions: Allah does not change a people's condition until a change occurs, from them, or from whoever oversees them, or from someone among them who becomes a cause, as the routed at Uhud were changed because the archers changed. So the verse does not mean that no punishment falls on anyone unless a sin of his own came first; calamities can come through the sins of others. He cites the Prophet's ﷺ answer to a question, a narration not itself about this verse.",
            "bn": "কুরতুবী একটা সতর্কতা যোগ করেন। আল্লাহ কোনো সম্প্রদায়ের অবস্থা বদলান না, যতক্ষণ না কোনো পরিবর্তন ঘটে। সেটা তাদের নিজেদের দিক থেকে হতে পারে, তাদের দেখভাল যে করে তার দিক থেকে হতে পারে, কিংবা তাদেরই কেউ কারণ হয়ে দাঁড়ালে হতে পারে। উহুদে তীরন্দাজরা নিজেরা বদলে গিয়েছিলেন, আর সে কারণে আল্লাহ পরাজিত বাহিনীর অবস্থা বদলে দিয়েছিলেন। তাই আয়াতের অর্থ এই নয় যে আগে নিজের গুনাহ না থাকলে কারও উপর শাস্তি আসে না। অন্যের গুনাহের কারণেও বিপদ নামতে পারে। এর দলিল হিসেবে তিনি একটি প্রশ্নের জবাবে নবী ﷺ-এর কথা আনেন। বর্ণনাটি নিজে এ আয়াত নিয়ে নয়।"
          },
          {
            "en": "In al-Bukhari's Sahih (no. 3346), Zaynab bint Jahsh (RA) narrates that the Prophet ﷺ once came to her in a state of fear and said, \"None has the right to be worshipped but Allah. Woe unto the Arabs from a danger that has come near. An opening has been made in the wall of Gog and Magog like this,\" making a circle with his thumb and index finger. Zaynab bint Jahsh said, \"O Allah's Messenger (ﷺ)! Shall we be destroyed even though there are pious persons among us?\" He said, \"Yes, when the evil person will increase.\"",
            "bn": "সহীহ বুখারীতে (৩৩৪৬) যয়নাব বিনত জাহশ (রাঃ) বর্ণনা করেন, নবী ﷺ একবার ভীত অবস্থায় তাঁর কাছে এলেন। তিনি বলছিলেন: \"লা ইলাহা ইল্লাল্লাহ! আরবদের জন্য দুর্ভোগ, এক অনিষ্ট খুব কাছে এসে গেছে। আজ ইয়াজুজ-মাজুজের প্রাচীরে এতটুকু ফাঁক খুলে গেছে।\" এ কথা বলে তিনি বুড়ো আঙুল ও তার পাশের আঙুল দিয়ে একটা বৃত্ত বানালেন। যয়নাব বিনত জাহশ বলেন, আমি বললাম: \"হে আল্লাহর রাসূল! আমাদের মাঝে নেককার লোক থাকতেও কি আমরা ধ্বংস হয়ে যাব?\" তিনি বললেন: \"হ্যাঁ, যখন পাপাচার বেড়ে যাবে।\""
          },
          {
            "en": "Ma'arif al-Qur'an takes up a popular explanation: that no change for the better comes to a people unless they set about it themselves, put in a well-known Urdu couplet by Hali. It calls this correct to a certain extent, but not the sense of the verse. One with no intention of correcting himself has no promise of help, as 29:69 says, yet blessings are not bound by that condition: our existence, eyes and ears came unasked. The verse describes how Allah deals with a people; it hands no programme to any present nation, party or movement, and this article draws none.",
            "bn": "মাআরিফুল কুরআন একটি প্রচলিত ব্যাখ্যা নিয়ে কথা বলে। ব্যাখ্যাটি হলো, কোনো জাতি নিজে উদ্যোগ না নিলে তার ভাগ্যে ভালো পরিবর্তন আসে না। হালীর একটি বিখ্যাত উর্দু শেরে কথাটা ধরা আছে। মাআরিফের মতে কথাটা একটা পর্যায় পর্যন্ত ঠিক, তবে এটি আয়াতের অর্থ নয়। যে নিজেকে শোধরানোর নিয়তই রাখে না, তার জন্য সাহায্যের কোনো প্রতিশ্রুতি নেই, যেমন ২৯:৬৯ বলে। কিন্তু নিয়ামত এই শর্তে বাঁধা নয়। আমাদের অস্তিত্ব, চোখ, কান কিছুই আমরা চেয়ে নিইনি। আয়াতটি বলে আল্লাহ কোনো সম্প্রদায়ের সঙ্গে কেমন আচরণ করেন। আজকের কোনো জাতি, দল বা আন্দোলনের হাতে এটি কোনো কর্মসূচি তুলে দেয় না, আর এ লেখাও তেমন কিছু দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Visitors, Then the Thunder",
          "bn": "দুই আগন্তুক, তারপর বজ্র"
        },
        "p": [
          {
            "en": "Al-Baghawi reports from 'Abd ar-Rahman ibn Zayd that these verses came down about 'Amir ibn at-Tufayl and Arbad ibn Rabi'a, and tells the story through al-Kalbi, from Abu Salih, from Ibn 'Abbas. 'Amir bargained with the Prophet ﷺ for the succession, having told Arbad to strike from behind while they talked. Arbad drew his sword a hand's span and could draw it no further. The Prophet ﷺ said, O Allah, suffice me against the two of them with what You will. A thunderbolt burned Arbad; a swelling came upon 'Amir, and he died on his horse's back.",
            "bn": "বাগাভী আবদুর রহমান ইবন যায়দ থেকে বর্ণনা করেন, এ আয়াতগুলো নাযিল হয়েছিল আমির ইবনুত তুফাইল ও আরবাদ ইবন রবীআকে কেন্দ্র করে। ঘটনাটি তিনি শোনান কালবী থেকে, আবু সালিহ থেকে, ইবন আব্বাস থেকে। আমির নবী ﷺ-এর সঙ্গে দরকষাকষি করছিল, তাঁর পরে নেতৃত্ব তার হাতে চাই। আগেই সে আরবাদকে বলে রেখেছিল, কথার ফাঁকে পেছন থেকে তলোয়ার চালাতে। আরবাদ এক বিঘত খুলতেই তলোয়ার আটকে গেল, আর বের করতে পারল না। নবী ﷺ দোয়া করলেন, হে আল্লাহ, যেভাবে তুমি চাও, এ দুজনের বিপদ থেকে আমাকে রক্ষা করো। বজ্রপাতে আরবাদ পুড়ে গেল। আমিরের শরীরে বড় ফোঁড়া উঠল, আর ঘোড়ার পিঠেই তার মৃত্যু হলো।"
          },
          {
            "en": "On this reading the him of lahu is the Messenger ﷺ, guarded front and back, and the clause on change was said to these two. At-Tabari carries Ibn Zayd's version and calls the interpretation far from the verse, since the Prophet ﷺ is not mentioned in the verses just before. Like every characterisation in these readings, of the people of shirk or of a people whose blessing is withdrawn, the report describes what the text describes and licenses nothing against any living person or community.",
            "bn": "এ পাঠে 'লাহু'-র 'তার' হলেন রাসূল ﷺ। ফেরেশতারা সামনে-পেছনে তাঁকে পাহারা দেন, আর পরিবর্তনের বাক্যটি বলা হয়েছিল ওই দুজনকে। তাবারী ইবন যায়দের বর্ণনাটি আনেন, তবে এই ব্যাখ্যাকে আয়াত থেকে দূরের বলেন। কারণ ঠিক আগের আয়াতগুলোতে নবী ﷺ-এর উল্লেখ নেই। এসব ব্যাখ্যায় যাদের কথা এসেছে, শিরককারী হোক বা নিয়ামত হারানো কোনো সম্প্রদায়, সবার বেলায় একই কথা। পাঠ যা বর্ণনা করে, এটি কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না।"
          },
          {
            "en": "The verse itself ends: when Allah intends ill for a people there is no repelling it, and they have no wali besides Him. At-Tabari: none but Allah can turn it from them, and they have no wali to take charge of their affair. Al-Qurtubi gives refuge, after as-Suddi; as-Sa'di and the Muyassar, whoever brings them what they love and turns away what they dislike. As-Sa'di draws the warning: let them beware of persisting in what Allah dislikes. The next verses turn to lightning that brings fear and hope, and thunder that glorifies Him with His praise.",
            "bn": "আয়াতটির শেষ কথা: আল্লাহ কোনো সম্প্রদায়ের অমঙ্গল চাইলে তা ফেরানোর কেউ নেই, আর তিনি ছাড়া তাদের কোনো 'ওয়ালী' নেই। তাবারী বলেন, আল্লাহ ছাড়া কেউ তা তাদের উপর থেকে সরাতে পারে না, তাদের দায়িত্ব নেওয়ার মতো কোনো অভিভাবকও নেই। কুরতুবী অর্থ করেন আশ্রয়, আর বলেন এটাই সুদ্দীর কথার মর্ম। সা'দী ও মুয়াসসারের মতে ওয়ালী সে, যে প্রিয় জিনিস এনে দেয় আর অপ্রিয় জিনিস দূর করে। সা'দী এখান থেকে সতর্কবাণী টানেন: আল্লাহ যা অপছন্দ করেন, তাতে লেগে থাকার ব্যাপারে তারা যেন সাবধান হয়। পরের আয়াতগুলো চলে যায় ভয় ও আশা জাগানো বিদ্যুতের দিকে, আর সেই বজ্রধ্বনির দিকে যা তাঁর প্রশংসাসহ তাসবীহ পাঠ করে।"
          }
        ]
      }
    ]
  },
  "13:13": {
    "sections": [
      {
        "h": {
          "en": "A Storm Already Under Way",
          "bn": "চলমান এক ঝড়ের মাঝে"
        },
        "p": [
          {
            "en": "The verse picks up a storm already under way. The verse before it, 13:12, says it is Allah who shows you the lightning, in fear and in hope, and raises the heavy clouds. Now comes the sound: wa-yusabbihu r-ra'du bi-hamdihi wa-l-mala'ikatu min khifatihi, and the thunder glorifies with His praise, and the angels from fear of Him. Then the strike: He sends the thunderbolts and hits with them whom He wills. Then, with no pause, a human scene: wa-hum yujadiluna fi-llah, while they dispute about Allah. The last words describe Him: wa-huwa shadidu l-mihal.",
            "bn": "আয়াতটি শুরু হয় এমন এক ঝড়ের মাঝখান থেকে, যা আগেই শুরু হয়ে গেছে। আগের আয়াত ১৩:১২ বলেছে, তিনিই তোমাদের বিদ্যুৎ দেখান ভয় ও আশা জাগিয়ে, আর ভারী মেঘ তৈরি করেন। এবার আসে শব্দ: ওয়া ইউসাব্বিহুর রা'দু বিহামদিহী ওয়াল মালাইকাতু মিন খীফাতিহী, বজ্রধ্বনি তাঁর প্রশংসাসহ তাসবীহ পাঠ করে, আর ফেরেশতারাও করে তাঁর ভয়ে। তারপর আঘাত: তিনি বজ্রপাত পাঠান, আর তা দিয়ে যাকে চান আঘাত করেন। তারপর কোনো বিরতি ছাড়াই মানুষের দৃশ্য: ওয়া হুম ইউজাদিলূনা ফিল্লাহ, অথচ তারা আল্লাহকে নিয়ে বিতর্ক করে। শেষ কথাগুলো তাঁর পরিচয় দেয়: ওয়া হুয়া শাদীদুল মিহাল।"
          },
          {
            "en": "Al-Qurtubi sends the reader back to his commentary on al-Baqara for thunder, lightning and thunderbolts, and states this verse's purpose: to show the completeness of His power, and that the delay of punishment is not from inability. On the fear and hope of 13:12 he gives the sense from Qatada, Mujahid and others: fear for the traveller, who dreads the rain's harm, and hope for whoever is at home, waiting for rain and plenty.",
            "bn": "বজ্র, বিদ্যুৎ ও বজ্রপাতের বিস্তারিত আলোচনার জন্য কুরতুবী পাঠককে সূরা বাকারার তাফসীরে ফিরিয়ে দেন। এ আয়াতের উদ্দেশ্য তিনি বলেন এভাবে: আল্লাহর পূর্ণ ক্ষমতা দেখানো, আর বুঝিয়ে দেওয়া যে শাস্তি দেরিতে আসে অক্ষমতার কারণে নয়। ১৩:১২-এর ভয় ও আশার ব্যাখ্যায় তিনি কাতাদা, মুজাহিদ ও অন্যদের কথা আনেন। ভয় মুসাফিরের, বৃষ্টি তার পথে কষ্ট বয়ে আনবে বলে। আর আশা ঘরে থাকা মানুষের, যে অপেক্ষা করে বিদ্যুতের পরে বৃষ্টি আর সচ্ছলতা আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Angel, or the Cloud's Voice",
          "bn": "ফেরেশতা, নাকি মেঘের আওয়াজ"
        },
        "p": [
          {
            "en": "What is ar-ra'd? Al-Baghawi states that most commentators hold it to be the name of an angel who drives the clouds, and that the sound heard from it is its glorification. He adds a report through Juwaybar, from ad-Dahhak, from Ibn 'Abbas: an angel charged with the clouds, turning them wherever he is commanded, who glorifies Allah; and when he glorifies, no angel in heaven is left without raising its voice in glorification, and then the rain comes down. Al-Qurtubi carries a similar report from Ibn 'Abbas.",
            "bn": "আর-রা'দ আসলে কী? বাগাভী জানান, অধিকাংশ মুফাসসিরের মতে এটি এক ফেরেশতার নাম, যিনি মেঘ হাঁকিয়ে নিয়ে যান, আর তাঁর কাছ থেকে যে আওয়াজ শোনা যায় সেটাই তাঁর তাসবীহ। এরপর তিনি জুওয়াইবির থেকে, দাহহাকের সূত্রে, ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। এই ফেরেশতা মেঘের দায়িত্বে আছেন, যেখানে হুকুম হয় সেদিকে মেঘ ফিরিয়ে দেন, আর আল্লাহর তাসবীহ করেন। তিনি তাসবীহ করলে আসমানের প্রত্যেক ফেরেশতা উঁচু স্বরে তাসবীহ শুরু করেন, আর তখনই বৃষ্টি নামে। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে প্রায় একই বর্ণনা এনেছেন।"
          },
          {
            "en": "Others take the word as the sound itself. As-Sa'di: it is the sound heard from the clouds, which alarms the servants, and it is submissive to its Lord, glorifying with His praise. Ma'arif al-Qur'an opens with Arabic usage, in which ar-ra'd is the sound of the clouds, and then notes that some narrations name ar-Ra'd as the angel appointed to bring rain; on that sense, it says, the glorification is plain. Al-Qurtubi: whoever holds it to be the cloud's sound may say it glorifies because life is created in it.",
            "bn": "অন্যরা শব্দটিকে আওয়াজ হিসেবেই বোঝেন। সা'দী বলেন, রা'দ হলো মেঘ থেকে আসা সেই শব্দ, যা বান্দাদের ভয়ে কাঁপিয়ে দেয়। সে তার রবের অনুগত, তাঁর প্রশংসাসহ তাসবীহ করে। মাআরিফুল কুরআন শুরু করে আরবি ভাষার ব্যবহার দিয়ে: সেখানে আর-রা'দ মানে মেঘের আওয়াজ। তারপর জানায়, কিছু বর্ণনায় আর-রা'দকে বৃষ্টি আনার দায়িত্বপ্রাপ্ত ফেরেশতার নাম বলা হয়েছে, আর সে অর্থে তাসবীহের কথা একেবারে স্পষ্ট। কুরতুবী বলেন, যাঁরা একে মেঘের আওয়াজ মনে করেন, তাঁদের মতে বজ্র মেঘের শব্দ হলেও তাসবীহ করতে পারে, কারণ তার মধ্যে প্রাণ সৃষ্টি করা হয়।"
          },
          {
            "en": "Al-Qurtubi then gives an argument for that reading from the next words, wa-l-mala'ikatu min khifatihi: had the thunder been an angel, it would already be counted among the angels. Those who hold it an angel read min khifatihi as from fear of Allah, which al-Qurtubi says at-Tabari and others held. Al-Baghawi offers a second answer: these angels may be the thunder's helpers, appointed to it, fearful, humble and obedient. Both readings have names behind them, and this article keeps both.",
            "bn": "এরপর কুরতুবী পরের শব্দগুলো থেকে এ মতের পক্ষে একটি যুক্তি দেন: ওয়াল মালাইকাতু মিন খীফাতিহী। বজ্র যদি ফেরেশতাই হতো, তবে ফেরেশতাদের মধ্যেই সে গণ্য হয়ে যেত। যাঁরা বজ্রকে ফেরেশতা বলেন, তাঁরা মিন খীফাতিহীর অর্থ করেন আল্লাহর ভয়ে। কুরতুবী জানান, তাবারী ও অন্যরা এ কথা বলেছেন। বাগাভী আরেকটি জবাব দেন: এখানে ফেরেশতারা হয়তো বজ্রের সহকারী, আল্লাহ যাঁদের তার সঙ্গে নিযুক্ত করেছেন, তাঁরা ভীত, বিনীত ও অনুগত। দুই মতের পেছনেই নাম আছে, আর এ প্রবন্ধ দুটোই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked What the Thunder Is",
          "bn": "বজ্র কী, এই প্রশ্ন"
        },
        "p": [
          {
            "en": "At-Tirmidhi records a narration on the word itself. Ibn 'Abbas said: Jews came to the Prophet ﷺ and said, Abu l-Qasim, tell us about the thunder, what is it? He said: an angel among the angels, charged with the clouds; with him is fire, makhariq min nar, with which he drives the clouds wherever Allah wills. They said: then what is this sound we hear? He said: his driving of the clouds when he urges them on, until they reach where he has been commanded. They said: you have spoken the truth.",
            "bn": "তিরমিযী এমন একটি বর্ণনা এনেছেন, যা সরাসরি এই শব্দটির কথাই বলে। ইবন আব্বাস (রাঃ) বলেন, কয়েকজন ইহুদি নবী ﷺ-এর কাছে এসে বলল, হে আবুল কাসিম, আমাদের বজ্র সম্পর্কে বলুন, সেটা কী? তিনি বললেন, ফেরেশতাদের মধ্যে একজন ফেরেশতা, মেঘের দায়িত্বে নিযুক্ত। তাঁর সঙ্গে আছে আগুন, মাখারীকু মিন নার, যা দিয়ে তিনি মেঘকে আল্লাহ যেখানে চান সেখানে হাঁকিয়ে নেন। তারা বলল, তাহলে এই যে আওয়াজ আমরা শুনি, সেটা কী? তিনি বললেন, মেঘকে তাড়া দেওয়ার সময় তাঁর হাঁক, যতক্ষণ না মেঘ হুকুম করা জায়গায় পৌঁছে যায়। তারা বলল, আপনি সত্য বলেছেন।"
          },
          {
            "en": "The narration continues in the same sitting with a second question: then tell us what Isra'il (AS) made unlawful for himself. He said: he suffered from sciatica and found nothing that suited him except the meat and milk of camels, so he made them unlawful. They said: you have spoken the truth. At-Tirmidhi grades it hasan sahih gharib (Jami' at-Tirmidhi 3117). It does not quote this verse, and none of the commentaries read for this article cites it here; it speaks to the word ar-ra'd, and it supports the first reading above.",
            "bn": "একই বৈঠকে বর্ণনাটি দ্বিতীয় প্রশ্নে এগোয়: তাহলে বলুন, ইসরাঈল (আঃ) নিজের উপর কী হারাম করেছিলেন? তিনি বললেন, তিনি ইরকুন নাসা, অর্থাৎ সায়াটিকার ব্যথায় ভুগছিলেন। উটের গোশত আর দুধ ছাড়া কিছুই তাঁর সহ্য হতো না, তাই সেগুলো তিনি নিজের উপর হারাম করে নেন। তারা বলল, আপনি সত্য বলেছেন। তিরমিযী একে হাসান সহীহ গারীব বলেছেন (জামি' আত-তিরমিযী ৩১১৭)। বর্ণনাটি এ আয়াত উদ্ধৃত করে না, আর এ প্রবন্ধের জন্য পড়া কোনো তাফসীরও এখানে এটি আনেনি। এর কথা আর-রা'দ শব্দটি নিয়ে, আর তা উপরের প্রথম মতকে সমর্থন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise in a Rolling Sound",
          "bn": "গর্জনের ভেতরে প্রশংসা"
        },
        "p": [
          {
            "en": "Whatever the thunder is, the verse says what it does. At-Tabari: the thunder magnifies Allah and extols Him, praising Him by His attributes, and declares Him free of what the people of shirk attributed to Him, taking a consort and a child. The Muyassar: a glorification that shows its submission to its Lord. Ibn Kathir and Ma'arif al-Qur'an both set the clause beside 17:44: there is not a thing but glorifies His praise, but you do not understand their glorification.",
            "bn": "রা'দ যা-ই হোক, আয়াত বলে দেয় সে কী করে। তাবারী বলেন, বজ্র আল্লাহর মহিমা ঘোষণা করে, তাঁর গুণাবলি দিয়ে তাঁর প্রশংসা করে। আর মুশরিকরা তাঁর উপর যা আরোপ করেছে, স্ত্রী ও সন্তান গ্রহণের কথা, তা থেকে তাঁকে পবিত্র ঘোষণা করে। মুয়াসসার বলে, এ এমন তাসবীহ, যা রবের প্রতি তার আনুগত্য দেখিয়ে দেয়। ইবন কাসীর ও মাআরিফুল কুরআন দুজনেই একে ১৭:৪৪ আয়াতের পাশে রাখেন: এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ করে না, কিন্তু তোমরা তাদের তাসবীহ বোঝো না।"
          },
          {
            "en": "Ibn Kathir adds a report from Imam Ahmad, through an elderly man of Ghifar who had accompanied the Prophet ﷺ: he heard him say that Allah raises the clouds, and they speak the finest speech and laugh the finest laughter. Ibn Kathir explains, and Allah knows best, that their speech is the thunder and their laughter the lightning. He gives it no grading here; it speaks of clouds in general and does not name this verse.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে একটি বর্ণনা যোগ করেন। বর্ণনাকারী গিফার গোত্রের এক বৃদ্ধ, যিনি নবী ﷺ-এর সাহচর্য পেয়েছিলেন। তিনি নবী ﷺ-কে বলতে শুনেছেন, আল্লাহ মেঘ সৃষ্টি করেন, আর মেঘ সবচেয়ে সুন্দর কথা বলে, সবচেয়ে সুন্দর হাসি হাসে। ইবন কাসীর ব্যাখ্যা করেন, আল্লাহই ভালো জানেন, মেঘের কথা হলো বজ্র আর তার হাসি বিদ্যুৎ। এখানে তিনি এর কোনো মান উল্লেখ করেননি। বর্ণনাটি মেঘ নিয়ে সাধারণ কথা, এ আয়াতের নাম এতে নেই।"
          },
          {
            "en": "Then the angels, min khifatihi. At-Tabari: the angels glorify out of fear of Allah and dread of Him. Al-Qurtubi reports from Ibn 'Abbas that the angels fear Allah, though not as the son of Adam fears; none of them knows who stands on his right or his left, and neither food nor drink distracts them from worshipping Allah. As-Sa'di: they glorify humbled before their Lord, fearing His overpowering might. The verse sets the loudest sound in the sky and the unseen angels in the same praise.",
            "bn": "এরপর ফেরেশতারা, মিন খীফাতিহী। তাবারী বলেন, ফেরেশতারা আল্লাহর ভয় ও ভীতিতে তাসবীহ করেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আনেন, ফেরেশতারা আল্লাহকে ভয় করেন, তবে আদম সন্তানের ভয়ের মতো নয়। তাঁদের কেউ জানেন না ডান পাশে কে আছেন, বাঁ পাশে কে। খাবার বা পানীয় কিছুই তাঁদের আল্লাহর ইবাদত থেকে সরিয়ে রাখে না। সা'দী বলেন, তাঁরা রবের সামনে বিনীত হয়ে, তাঁর প্রবল শক্তিকে ভয় করে তাসবীহ করেন। আকাশের সবচেয়ে জোরালো আওয়াজ আর অদৃশ্য ফেরেশতাদের আয়াতটি একই প্রশংসায় একত্র করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Said Under Thunder",
          "bn": "বাজের শব্দে মুখের কথা"
        },
        "p": [
          {
            "en": "Some of the early Muslims answered the sound with words. Ibn Kathir reports that when 'Abd Allah ibn az-Zubayr heard thunder he left off talking and said: subhana alladhi yusabbihu r-ra'du bi-hamdihi wa-l-mala'ikatu min khifatihi, glory to Him whom the thunder glorifies with His praise, and the angels from fear of Him; and he would say, this is a severe warning to the people of the earth. Ibn Kathir names Malik's Muwatta' and al-Bukhari's al-Adab as its sources; al-Qurtubi and al-Baghawi carry it too.",
            "bn": "প্রথম যুগের কোনো কোনো মুসলিম এই শব্দের জবাব দিতেন মুখের কথায়। ইবন কাসীর জানান, আবদুল্লাহ ইবনুয যুবাইর (রাঃ) বজ্রের শব্দ শুনলে কথা বলা থামিয়ে দিতেন আর বলতেন: সুবহানাল্লাযী ইউসাব্বিহুর রা'দু বিহামদিহী ওয়াল মালাইকাতু মিন খীফাতিহী। পবিত্র তিনি, বজ্র যাঁর প্রশংসাসহ তাসবীহ করে, আর ফেরেশতারাও করে তাঁর ভয়ে। তারপর বলতেন, পৃথিবীবাসীর জন্য এ এক কঠিন সতর্কবাণী। ইবন কাসীর এর উৎস হিসেবে মালিকের মুয়াত্তা আর বুখারীর আল-আদাবের নাম বলেন। কুরতুবী ও বাগাভীও কথাটি এনেছেন।"
          },
          {
            "en": "The Muwatta' itself could not be checked here, so the words stand as the commentators carry them: Ibn az-Zubayr's practice, not a saying of the Prophet ﷺ. At-Tirmidhi records a supplication of the Prophet ﷺ on hearing thunder (3450), from Ibn 'Umar (RA) through his son Salim. He calls it gharib, known to him only by this route, so it is only mentioned here and its words are left out. The verse itself already says what the thunder does: it glorifies Him with His praise.",
            "bn": "মুয়াত্তা গ্রন্থটি এ প্রবন্ধের জন্য সরাসরি খুলে দেখা যায়নি। তাই কথাগুলো রাখা হলো মুফাসসিররা যেভাবে এনেছেন সেভাবে, ইবনুয যুবাইর (রাঃ)-এর আমল হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। বজ্রের শব্দ শুনলে নবী ﷺ যে দোয়া করতেন, তিরমিযী তার একটি বর্ণনা এনেছেন (৩৪৫০), ইবন উমার (রাঃ) থেকে তাঁর ছেলে সালিমের সূত্রে। তিনি একে গারীব বলেছেন, এই একটি সূত্র ছাড়া তিনি এটি জানেন না। তাই এখানে শুধু উল্লেখ রইল, দোয়ার শব্দগুলো আনা হলো না। বজ্র কী করে, আয়াত নিজেই তা বলে দিয়েছে: সে তাঁর প্রশংসাসহ তাঁর তাসবীহ পড়ে।"
          },
          {
            "en": "At-Tabari gives that supplication only as something that reached Ja'far, with no chain back to the Prophet ﷺ. He also lists shorter words from 'Ali, Ibn 'Abbas and Tawus: subhana man sabbahta lahu, glory to the One you glorify. Al-Aswad ibn Yazid used either that or the verse's own words. The wordings differ. What they share is a turn from fright back to the verse's own praise.",
            "bn": "তাবারী ঐ দোয়াটি এনেছেন কেবল জা'ফরের কাছে পৌঁছানো একটি খবর হিসেবে, নবী ﷺ পর্যন্ত কোনো সনদ ছাড়া। তিনি আলী (রাঃ), ইবন আব্বাস (রাঃ) ও তাউস থেকে আরও ছোট একটি বাক্যও আনেন: সুবহানা মান সাব্বাহতা লাহু, পবিত্র তিনি, তুমি যাঁর তাসবীহ করো। আসওয়াদ ইবন ইয়াযীদ এটি বলতেন, অথবা আয়াতের নিজের শব্দগুলো। শব্দগুলো আলাদা। তবু সবার মধ্যে মিল একটাই: ভয় থেকে ফিরে আয়াতের নিজের প্রশংসায় চলে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire Sent Where He Wills",
          "bn": "যেখানে চান সেখানে আগুন"
        },
        "p": [
          {
            "en": "Wa-yursilu s-sawa'iqa fa-yusibu biha man yasha'. Ma'arif al-Qur'an: sawa'iq is the plural of sa'iqa, the thunderbolt that strikes the earth. As-Sa'di: this fire that comes out of the clouds, with which He strikes whom He wills, as He has willed and intended. Al-Baghawi: the destroying punishment that comes down from the lightning and burns whoever it hits. Ibn Kathir: He sends them as vengeance on whom He wills.",
            "bn": "ওয়া ইউরসিলুস সাওয়াইকা ফাইউসীবু বিহা মাই ইয়াশা। মাআরিফুল কুরআন বলে, সাওয়াইক হলো সাইকার বহুবচন, যে বজ্র মাটিতে আঘাত হানে। সা'দী বলেন, মেঘ থেকে বেরিয়ে আসা এই আগুন, যা দিয়ে তিনি নিজের ইচ্ছা ও সিদ্ধান্ত অনুযায়ী বান্দাদের মধ্যে যাকে চান আঘাত করেন। বাগাভীর ভাষায়, বিদ্যুৎ থেকে নেমে আসা ধ্বংসকারী শাস্তি, যা যাকে ছোঁয় তাকে পুড়িয়ে দেয়। ইবন কাসীর বলেন, তিনি এগুলো পাঠান যার উপর চান তার থেকে প্রতিশোধ নিতে।"
          },
          {
            "en": "Al-Baghawi then reports from Muhammad ibn 'Ali al-Baqir: the thunderbolt strikes the Muslim and the non-Muslim, and does not strike whoever is remembering Allah. On his first clause, a strike in itself tells no onlooker what the person struck was. The verse speaks of what Allah does, and the reports below name particular men of the Prophet's ﷺ time; it licenses nothing against any living person or community, and no verdict on anyone who dies in a storm.",
            "bn": "এরপর বাগাভী মুহাম্মাদ ইবন আলী আল-বাকির থেকে আনেন: বজ্রপাত মুসলিমের উপরও পড়ে, অমুসলিমের উপরও, তবে আল্লাহর জিকিরকারীর উপর পড়ে না। তাঁর কথার প্রথম অংশ অনুযায়ী, শুধু আঘাতটুকু দেখে কেউ বলতে পারে না, যার উপর পড়েছে সে কেমন মানুষ ছিল। আয়াতটি আল্লাহর কাজের কথা বলে, আর নিচের বর্ণনাগুলো নবী ﷺ-এর যুগের নির্দিষ্ট কয়েকজন লোকের নাম নেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ঝড়ে যে মারা যায়, তার সম্পর্কে কোনো রায় দেওয়ারও অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck in the Middle of Argument",
          "bn": "তর্কের মাঝেই আঘাত"
        },
        "p": [
          {
            "en": "At-Tabari reports a disagreement. Some said it came down about a disbeliever who spoke of Allah as He should not be spoken of. 'Abd ar-Rahman ibn Suhar al-'Abdi heard that the Prophet ﷺ sent to a tyrant to invite him, and the man asked whether their Lord was gold, silver or pearl; as he argued, a cloud thundered and a thunderbolt took off the top of his skull. Mujahid's version makes him a Jew asking whether his Lord was pearl or ruby; a version from Anas has the messenger sent back three times.",
            "bn": "তাবারী এ নিয়ে মতভেদের কথা জানান। কেউ বলেন, আয়াতটি নেমেছিল এক কাফিরকে নিয়ে, যে আল্লাহ সম্পর্কে অশোভন কথা বলেছিল। আবদুর রহমান ইবন সুহার আল-আবদী শুনেছিলেন, নবী ﷺ এক অহংকারী শাসকের কাছে লোক পাঠিয়েছিলেন তাকে দাওয়াত দিতে। সে জিজ্ঞেস করল, তোমাদের রব কি সোনার, রুপার, নাকি মুক্তার? সে যখন তর্ক করছিল, এক মেঘ গর্জে উঠল আর একটি বজ্র এসে তার মাথার খুলির উপরের অংশ উড়িয়ে নিল। মুজাহিদের বর্ণনায় সে ছিল এক ইহুদি, যে জানতে চেয়েছিল তাঁর রব মুক্তার নাকি ইয়াকুতের। আনাস (রাঃ)-এর বর্ণনায় দূতকে তিনবার ফেরত পাঠানো হয়।"
          },
          {
            "en": "Others, after Qatada, said it was a man who denied the Qur'an and called the Prophet ﷺ a liar. Others, after Ibn Jurayj, named Arbad, brother of Labid ibn Rabi'a, who with 'Amir ibn at-Tufayl planned to kill the Prophet ﷺ; Arbad's hand dried on his sword, and a thunderbolt burned him. The article on 13:11 tells that story more fully. Ibn Kathir carries a long version through at-Tabarani from Ibn 'Abbas, in which 13:8 to 13:11 and this verse came down about the two men.",
            "bn": "অন্যরা কাতাদার সূত্রে বলেন, সে ছিল এমন এক লোক, যে কুরআন অস্বীকার করেছিল আর নবী ﷺ-কে মিথ্যাবাদী বলেছিল। আরেক দল ইবন জুরাইজের সূত্রে নাম বলেন আরবাদের, লাবীদ ইবন রাবীআর ভাই। আমির ইবনুত তুফাইলের সঙ্গে মিলে সে নবী ﷺ-কে হত্যার ফন্দি এঁটেছিল। তরবারির উপরেই আরবাদের হাত শুকিয়ে যায়, আর একটি বজ্র তাকে পুড়িয়ে দেয়। ১৩:১১ আয়াতের প্রবন্ধে কাহিনিটি আরও বিস্তারিত আছে। ইবন কাসীর তাবারানীর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি দীর্ঘ বর্ণনা আনেন, যাতে বলা হয়েছে ১৩:৮ থেকে ১৩:১১ আর এই আয়াত ঐ দুজনকে নিয়েই নেমেছিল।"
          },
          {
            "en": "Ibn Suhar's account is something that reached him, and Qatada's begins it was mentioned to us; no commentator read here grades any of them sound. Each describes what its text describes and licenses nothing against any living person or community. On the clause itself, at-Tabari reads it as a circumstance: they were struck while disputing about Allah with His Messenger ﷺ. Al-Qurtubi allows it either as a circumstance or as a fresh sentence. Ibn Kathir: they doubt His greatness and that there is no god but He. The Muyassar: the disbelievers dispute His oneness and His power to raise the dead.",
            "bn": "ইবন সুহারের বর্ণনা তাঁর কাছে পৌঁছানো একটি খবর, আর কাতাদার বর্ণনা শুরু হয় 'আমাদের কাছে উল্লেখ করা হয়েছে' দিয়ে। এখানে পড়া কোনো মুফাসসির এগুলোর কোনোটিকে সহীহ বলেননি। প্রতিটি বর্ণনা কেবল সেটুকুই বলে যা তার পাঠে আছে, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। বাক্যাংশটির ব্যাপারে তাবারী একে অবস্থার বর্ণনা হিসেবে পড়েন: আল্লাহকে নিয়ে তারা যখন তাঁর রাসূল ﷺ-এর সঙ্গে বিতর্ক করছিল, ঠিক তখনই আঘাত এসেছিল। কুরতুবী দুটোই সম্ভব বলেন: অবস্থার বর্ণনা, অথবা নতুন বাক্য। ইবন কাসীর বলেন, তারা তাঁর মহত্ত্বে আর তিনি ছাড়া কোনো ইলাহ নেই এ কথায় সন্দেহ করে। মুয়াসসার বলে, কাফিররা তাঁর একত্ব আর পুনরুত্থান ঘটানোর ক্ষমতা নিয়ে বিতর্ক করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Severe in Al-Mihal",
          "bn": "শাদীদুল মিহালের অর্থ"
        },
        "p": [
          {
            "en": "Wa-huwa shadidu l-mihal. At-Tabari: Allah's mumahala is severe in punishing whoever transgresses against Him, rebels and persists in disbelief. He takes mihal as the verbal noun of mahaltu fulanan, used when a man exposes another to what destroys him, and cites al-A'sha's line shadid al-mihal, which Abu 'Ubayda explained as punishment, plotting and exemplary penalty. His early glosses vary: Mujahid and Ibn Zayd, strength; Qatada, strength and stratagem; al-Hasan, destruction; Ibn 'Abbas, through Ibn Jurayj, might.",
            "bn": "ওয়া হুয়া শাদীদুল মিহাল। তাবারী বলেন, যে তাঁর বিরুদ্ধে সীমা ছাড়ায়, অবাধ্য হয় আর কুফরিতে অটল থাকে, তাকে শাস্তি দেওয়ায় আল্লাহর মুমাহালা বড় কঠিন। তাঁর মতে মিহাল হলো মাহালতু ফুলানান থেকে আসা ক্রিয়াবাচক বিশেষ্য, যখন কেউ অন্যকে ধ্বংসের মুখে ঠেলে দেয় তখন এটি বলা হয়। তিনি আ'শার কবিতার চরণ শাদীদুল মিহাল উদ্ধৃত করেন, আবু উবাইদা যার ব্যাখ্যা করেছেন শাস্তি, কৌশল আর দৃষ্টান্তমূলক সাজা দিয়ে। প্রথম যুগের ব্যাখ্যা তিনি যা আনেন তা ভিন্ন ভিন্ন: মুজাহিদ ও ইবন যায়দ বলেন শক্তি, কাতাদা শক্তি ও কৌশল, হাসান ধ্বংস, আর ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ) বলেন ক্ষমতা।"
          },
          {
            "en": "At-Tabari argues that stratagem and might fit only a reading al-mahal, with fatha, since hila cannot yield mihal with kasra, and says he knows of no one who read it so. Al-Qurtubi reports that al-A'raj did, with Ibn 'Abbas's might given on that reading. Among the linguists, for Ibn al-A'rabi, mihal is makr, and makr from Allah is arranging matters by the truth; for al-Azhari, strength and severity. Ibn Kathir sets the phrase beside 27:50 and 27:51.",
            "bn": "তাবারীর যুক্তি, কৌশল আর ক্ষমতার অর্থ তখনই খাটে যখন শব্দটি যবর দিয়ে আল-মাহাল পড়া হয়, কারণ হীলা থেকে যের দিয়ে মিহাল আসে না। তিনি বলেন, কেউ যবর দিয়ে পড়েছেন বলে তাঁর জানা নেই। কুরতুবী জানান, আ'রাজ ঠিক এভাবেই পড়েছেন, আর সেই পাঠ অনুযায়ী ইবন আব্বাস (রাঃ)-এর ক্ষমতা অর্থটি এসেছে। ভাষাবিদদের মধ্যে ইবনুল আরাবীর মতে মিহাল মানে মাকর, আর আল্লাহর মাকর হলো সত্য দিয়ে বিষয়ের ব্যবস্থা করা। আযহারীর মতে শক্তি ও কঠোরতা। ইবন কাসীর বাক্যটিকে ২৭:৫০ ও ২৭:৫১ আয়াতের পাশে রাখেন।"
          },
          {
            "en": "As-Sa'di: severe in might and power, so that He wills nothing but He does it, nothing resists Him, and no fugitive escapes Him. Then he draws the verse together. Since He alone drives to His servants the rain and the clouds that carry their provision, runs every affair, and is the One to whom the great created things they fear submit, He alone deserves to be worshipped, without partner. The sky's praise is already given; the dispute is the human part.",
            "bn": "সা'দী বলেন, তিনি শক্তি ও ক্ষমতায় প্রবল। তিনি যা চান তা-ই করেন, কিছুই তাঁর অবাধ্য হতে পারে না, কোনো পলাতক তাঁর হাত এড়াতে পারে না। তারপর তিনি পুরো আয়াতকে এক সূত্রে বাঁধেন। বান্দাদের রিযিকের উপকরণ বয়ে আনা বৃষ্টি আর মেঘ তিনি একাই তাদের দিকে চালিয়ে আনেন। সব বিষয়ের ব্যবস্থা তিনিই করেন। মানুষ যেসব বিশাল সৃষ্টিকে ভয় পায়, সেগুলোও তাঁর কাছে নত। তাই ইবাদত পাওয়ার যোগ্য একমাত্র তিনিই, তাঁর কোনো শরিক নেই। আকাশের প্রশংসা তো দেওয়াই হয়ে গেছে। বিতর্কটুকু মানুষের ভাগে।"
          }
        ]
      }
    ]
  },
  "13:14": {
    "sections": [
      {
        "h": {
          "en": "To Him Before Anyone Else",
          "bn": "সবার আগে তাঁর কথা"
        },
        "p": [
          {
            "en": "Lahu da'watu l-haqq: to Him belongs the call of truth. The verse goes on: those they call upon besides Him answer them with nothing, except as one who stretches his two palms toward water for it to reach his mouth, and it will not reach it; and the call of the disbelievers is only astray. Al-Muyassar and as-Sa'di both add the word wahdahu, alone, to the opening: this call is for Allah and for no one else.",
            "bn": "লাহু দা'ওয়াতুল হাক্ক: সত্যের ডাক তাঁরই। আয়াত এরপর বলে, তাঁকে ছাড়া যাদের তারা ডাকে, তারা কোনো কিছু দিয়েই সাড়া দেয় না। ব্যাপারটা কেবল সেই লোকের মতো, যে পানির দিকে দুই হাতের তালু বাড়িয়ে রাখে যেন পানি তার মুখে পৌঁছায়, অথচ তা পৌঁছানোর নয়। আর কাফিরদের ডাক তো কেবল ভ্রষ্টতার মধ্যেই। শুরুর কথাটির ব্যাখ্যায় মুয়াসসার ও সা'দী দুজনেই একটি শব্দ যোগ করেন: ওয়াহদাহু, একমাত্র। এ ডাক শুধু আল্লাহর জন্য, আর কারও জন্য নয়।"
          },
          {
            "en": "Before a word is said about idols, the verse says where calling belongs. At-Tabari paraphrases: to Allah, from His creation, belongs the true call. He also explains the grammar. Da'wat al-haqq looks like a noun owning another noun, yet the call is itself the truth, just as 12:109 joins dar, home, to al-akhira, the Hereafter, though the home is the Hereafter. So the phrase tells us what kind of call this is: a true call.",
            "bn": "মূর্তির কথা ওঠার আগেই তাহলে আয়াত জানিয়ে দেয়, ডাক আসলে কার প্রাপ্য। তাবারী কথাটা এভাবে বুঝিয়ে বলেন: সৃষ্টির কাছ থেকে সত্য ডাক আল্লাহরই পাওনা। শব্দের গাঁথুনিও তিনি খুলে দেন। দা'ওয়াতুল হাক্ক শুনলে মনে হয় এক শব্দ আরেক শব্দের মালিকানায়। আসলে ডাকটাই এখানে সত্য। ১২:১০৯ আয়াতেও তেমনি দার, মানে ঘর, জুড়ে আছে আখিরাতের সঙ্গে, অথচ সেই ঘরটাই আখিরাত। তাই কথাটা বলে দেয় ডাকটা কেমন: সত্য ডাক।"
          }
        ]
      },
      {
        "h": {
          "en": "What Makes a Call True",
          "bn": "কোন ডাক সত্যের ডাক"
        },
        "p": [
          {
            "en": "What is this true call? The oldest answers are short. Ibn 'Abbas (RA) and Qatada said: la ilaha illa-llah, there is no god but Allah, and Ibn Kathir has the same from Muhammad ibn al-Munkadir through Malik. At-Tabari reads it so too: the true call means tawhid, the oneness of Allah, and the testimony that there is no god but Him. He also quotes Ibn Zayd: these words suit no one but Allah, and it may not be said that so-and-so is the god of such-and-such a people. Al-Muyassar likewise has the call of tawhid.",
            "bn": "এই সত্য ডাক কী? সবচেয়ে পুরোনো জবাবগুলো ছোট। ইবন আব্বাস (রাঃ) ও কাতাদা বলেছেন: লা ইলাহা ইল্লাল্লাহ, আল্লাহ ছাড়া কোনো ইলাহ নেই। ইবন কাসীর মালিকের সূত্রে মুহাম্মদ ইবনুল মুনকাদির থেকেও একই কথা এনেছেন। তাবারীও এভাবেই বোঝেন: সত্য ডাক মানে তাওহীদ, আল্লাহর একত্ব, আর এই সাক্ষ্য যে তিনি ছাড়া কোনো ইলাহ নেই। তিনি ইবন যায়দের কথাও উদ্ধৃত করেন: এ বাক্য আল্লাহ ছাড়া আর কারও বেলায় সাজে না, আর অমুক লোক অমুক গোষ্ঠীর ইলাহ, এমন কথা বলা চলে না। মুয়াসসারেও এটি তাওহীদের ডাক।"
          },
          {
            "en": "Others hear the act of calling in it. Al-Hasan reasoned that Allah is the Truth, so calling on Him is the call of truth. Another view, unnamed in al-Baghawi and given by al-Qurtubi to some later scholars, is sincerity in du'a; purely sincere du'a, al-Baghawi adds, is for Allah alone. A third is calling on Him in fear, when none but He is called, as in 17:67, on danger at sea. Al-Mawardi, in al-Qurtubi, finds this closest to the context, since the verse goes on to those who call on others.",
            "bn": "অন্যরা এখানে সরাসরি ডাকার কাজটাই শোনেন। হাসানের যুক্তি: আল্লাহই সত্য, তাই তাঁকে ডাকাই সত্যের ডাক। আরেকটি মত হলো দোয়ায় ইখলাস। বাগাভী এ মতের কারও নাম নেননি, কুরতুবী একে বলেন পরবর্তী যুগের কিছু আলেমের কথা। বাগাভী যোগ করেন, খাঁটি দোয়া কেবল আল্লাহর জন্যই হয়। তৃতীয় মত, ভয়ের সময় তাঁকে ডাকা, কারণ তখন তিনি ছাড়া কাউকে ডাকা হয় না। সাগরের বিপদ নিয়ে ১৭:৬৭ আয়াতে যেমন আছে। কুরতুবীর বর্ণনায় মাওয়ার্দী এ মতকেই প্রসঙ্গের সবচেয়ে কাছের বলেন, কারণ আয়াত এরপরই বলে তাদের কথা, যারা অন্যকে ডাকে।"
          },
          {
            "en": "As-Sa'di holds several of these together. For him the true call is worshipping Allah alone, with both kinds of du'a kept purely for Him, the du'a of worship and the du'a of asking. He lists what should be turned to Him: du'a, fear, hope, love, longing, awe and turning back, because His godhood is true and any other is false. The readings stand side by side here, and no choice is made between them. What they share is the direction of the call.",
            "bn": "সা'দী এর কয়েকটিকে এক জায়গায় ধরেন। তাঁর কাছে সত্য ডাক মানে একমাত্র আল্লাহর ইবাদত, আর দুই রকম দোয়াই তাঁর জন্য খাঁটি রাখা: ইবাদতের দোয়া আর চাওয়ার দোয়া। কী কী তাঁর দিকে ফেরাতে হবে, তার তালিকাও তিনি দেন: দোয়া, ভয়, আশা, ভালোবাসা, আগ্রহ, সমীহ আর তাঁর দিকে ফিরে আসা। কারণ তাঁর ইলাহ হওয়াই সত্য, অন্য কারও ইলাহ হওয়া বাতিল। ব্যাখ্যাগুলো এখানে পাশাপাশি রইল, কোনোটিকে বেছে নেওয়া হলো না। সবগুলোর মিল এক জায়গায়: ডাকটা কোন দিকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands That Fall Short",
          "bn": "যে হাত নাগাল পায় না"
        },
        "p": [
          {
            "en": "Walladhina yad'una min dunihi: and those they call upon besides Him. At-Tabari takes them to be the gods the idolaters called lords; al-Qurtubi and al-Baghawi say idols. Min dunihi, at-Tabari adds, means that these gods fall short of Him, and that none may be god but Allah, the One, the Prevailing. For this sense of dun he quotes a poet answering a threat: your hands will surely fall short of me (our translation). A few words later, the verse itself shows a pair of hands falling short.",
            "bn": "ওয়াল্লাযীনা ইয়াদ'ঊনা মিন দূনিহি: আর তাঁকে ছাড়া যাদের তারা ডাকে। তাবারীর মতে এরা সেই সব উপাস্য, মুশরিকরা যাদের রব বলত। কুরতুবী ও বাগাভী বলেন মূর্তি। তাবারী আরও বলেন, মিন দূনিহি কথাটার মানে, এসব উপাস্য তাঁর তুলনায় খাটো। একমাত্র ও প্রবল আল্লাহ ছাড়া কারও ইলাহ হওয়া চলে না। দূন শব্দের এই অর্থের জন্য তিনি এক কবির কথা আনেন, যিনি হুমকির জবাবে বলেছিলেন: তোমার হাত আমার নাগাল পাবেই না (আমাদের অনুবাদ)। কয়েক শব্দ পরে আয়াত নিজেই দেখায় এমন দুটি হাত, যা নাগাল পায় না।"
          },
          {
            "en": "La yastajibuna lahum bi-shay': they answer them with nothing. At-Tabari fills in the nothing: nothing the callers want, whether a benefit or the pushing away of harm. As-Sa'di: neither little nor much, neither of this world nor of the next. Al-Qurtubi says they neither answer the du'a nor hear the cry. The reflection on 7:194 follows this verb of answering through several surahs. Here the verse does something else with it: it allows one exception, and the exception turns out to be a picture.",
            "bn": "লা ইয়াসতাজীবূনা লাহুম বিশাইয়িন: তারা কোনো কিছু দিয়েই সাড়া দেয় না। এই 'কোনো কিছু' কী, তাবারী তা বলে দেন: যারা ডাকে তারা যা চায়, উপকার হোক বা ক্ষতি ঠেকানো। সা'দী বলেন, অল্পও নয়, বেশিও নয়, দুনিয়ার কিছুও নয়, আখিরাতের কিছুও নয়। কুরতুবীর কথায়, তারা দোয়ার জবাবও দেয় না, ডাক শোনেও না। সাড়া দেওয়ার এই ক্রিয়া কয়েকটি সূরায় কীভাবে এসেছে, ৭:১৯৪ আয়াতের আলোচনায় তা আছে। এখানে আয়াত অন্য কাজ করে। একটা ব্যতিক্রম রাখে, আর সেই ব্যতিক্রমটাই হয়ে ওঠে এক ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Far Water, a Ropeless Well",
          "bn": "দূরের পানি, রশিহীন কুয়া"
        },
        "p": [
          {
            "en": "Illa ka-basiti kaffayhi ila l-ma': except like one who stretches his palms toward the water. Most of the commentators see a thirsty man, and then place him differently. Mujahid has him call the water with his tongue and point to it with his hand, and it never comes. Al-Qurtubi, passing this on, gives the reason: water does not answer. Al-Muyassar, too, has him reach for it from afar, and as-Sa'di says it is the force of his thirst that makes him stretch out hands that cannot reach.",
            "bn": "ইল্লা কাবাসিতি কাফফাইহি ইলাল মা: কেবল সেই লোকের মতো, যে পানির দিকে দুই তালু বাড়িয়ে দেয়। বেশির ভাগ তাফসীরকার এখানে একজন পিপাসার্ত মানুষকে দেখেন, তবে তাকে দাঁড় করান আলাদা আলাদা জায়গায়। মুজাহিদের ছবিতে সে মুখে পানিকে ডাকে, হাতে ইশারা করে, কিন্তু পানি কখনো আসে না। কুরতুবী এ কথা এনে কারণটা বলেন: পানি সাড়া দেয় না। মুয়াসসারেও সে দূর থেকে হাত বাড়ায়। সা'দী বলেন, পিপাসার তীব্রতাই তাকে হাত বাড়াতে বাধ্য করে, যদিও সে হাত পৌঁছানোর নয়।"
          },
          {
            "en": "In another report the water lies down a well. Al-Baghawi gives it from 'Ata': a thirsty man sits at the edge and stretches his hand in. His hand does not get down to the water, and the water does not come up to him, so neither stretching nor calling helps him. Al-Qurtubi relays al-Farra', who held that the water here means the well, the place where water is found, and that the man reaches into it without a rope.",
            "bn": "আরেক বর্ণনায় পানি আছে কুয়ার নিচে। বাগাভী তা আনেন আতা থেকে: পিপাসার্ত এক লোক কুয়ার কিনারায় বসে ভেতরে হাত বাড়ায়। তার হাত নিচের পানি পর্যন্ত যায় না, পানিও উপরে তার কাছে ওঠে না। হাত বাড়ানো বা পানিকে ডাকা, কোনোটাতেই তার লাভ হয় না। কুরতুবী ফাররার মতও তুলে ধরেন। ফাররার কথা, এখানে পানি বলতে কুয়াই বোঝানো হয়েছে, কারণ কুয়াই পানির উৎস। লোকটি রশি ছাড়াই কুয়ায় হাত বাড়াচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Image, and Open Palms",
          "bn": "পানিতে নিজের ছায়া, খোলা তালু"
        },
        "p": [
          {
            "en": "Another picture comes from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha. This, he says, is a likeness of someone who associates others with Allah: a thirsty man who looks from afar at his own image in the water, wants to take hold of it and cannot. At-Tabari reports it as a separate view. In al-Qurtubi's telling the man has stretched his palm into the water, and it does not reach his mouth, because his guess was false and his imagining corrupt.",
            "bn": "আরেকটি ছবি আসে ইবন আব্বাস (রাঃ) থেকে, আলী ইবন আবি তালহার সূত্রে। তিনি বলেন, আল্লাহর সঙ্গে যে অন্যকে শরীক করে, এ তারই দৃষ্টান্ত। সে যেন পিপাসার্ত এক লোক, যে দূর থেকে পানিতে নিজের ছায়া দেখছে। সেটা ধরতে চায়, কিন্তু পারে না। তাবারী একে আলাদা মত হিসেবে এনেছেন। কুরতুবীর বর্ণনায় লোকটি পানিতে হাত মেলে ধরেছে, তবু পানি তার মুখে পৌঁছায় না, কারণ তার ধারণা মিথ্যা আর কল্পনা ভুল।"
          },
          {
            "en": "A second chain gives Ibn 'Abbas a different scene: a man whom thirst has brought close to death, his palms already in the water, and they do not reach his mouth. Al-Baghawi's version gives the reason: they are no use until he scoops with them, and the water will not come to his mouth while he keeps them spread. Qatada, in one report, likewise has palms held open and never closed. In another the man dies of thirst first, and so it is with whoever calls on an idol until death comes.",
            "bn": "অন্য এক সূত্রে ইবন আব্বাস থেকে আসে ভিন্ন দৃশ্য। পিপাসায় লোকটি মরণের কাছাকাছি, দুই তালু পানিতেই রাখা, অথচ তা মুখ পর্যন্ত ওঠে না। বাগাভীর বর্ণনায় কারণটা আছে: আঁজলা ভরে না তুললে ওই হাত কোনো কাজে আসে না, আর তালু মেলে রাখলে পানি মুখে পৌঁছায় না। কাতাদার একটি বর্ণনাতেও তালু খোলাই থাকে, কখনো মুঠো হয় না। আরেক বর্ণনায় পানি পাওয়ার আগেই লোকটি পিপাসায় মারা যায়। যে মৃত্যু আসা পর্যন্ত মূর্তিকে ডেকে যায়, তার অবস্থাও তেমনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fist Closed on Water",
          "bn": "মুঠোয় ধরা পানি"
        },
        "p": [
          {
            "en": "The last picture comes from everyday speech. The Arabs, say at-Tabari and al-Qurtubi, have a likeness for anyone who strives after what he will not catch: he is like a man grasping water. Both quote a line of verse for it: so I came to be, of the love there was between her and me, like one who grasps water in the hand (our translation). At-Tabari explains why the likeness works: whoever closes his hand on water has nothing in his hand.",
            "bn": "শেষ ছবিটি এসেছে মানুষের মুখের কথা থেকে। তাবারী ও কুরতুবী বলেন, নাগালে আসবে না এমন কিছুর পেছনে যে ছোটে, আরবরা তাকে বলে পানি মুঠো করা লোকের মতো। দুজনেই এর জন্য কবিতার একটি চরণ আনেন: তার আর আমার মধ্যে যে ভালোবাসা ছিল, তা থেকে আমার দশা হলো হাতের মুঠোয় পানি ধরা লোকের মতো (আমাদের অনুবাদ)। উপমাটা কেন খাটে, তাবারী তা বুঝিয়ে দেন: পানির উপর যে মুঠো বন্ধ করে, তার হাতে কিছুই থাকে না।"
          },
          {
            "en": "Al-Baghawi opens with this as the meaning of the verse itself: the man stretches out his palms to grasp water, holds nothing, and none of it gets to his mouth. Al-Qurtubi lists it as one of three meanings, and Ibn Kathir passes it on with the words it was said. So one scene has come down in several forms: far-off water, a well, an image, open palms, a closed fist. No choice is made between them here. Ibn Kathir's summary is simple: the man gets no benefit from water that never arrives at his mouth.",
            "bn": "বাগাভী শুরুই করেন এই অর্থ দিয়ে, আয়াতের মূল ব্যাখ্যা হিসেবে। লোকটি পানি মুঠোয় নিতে হাত বাড়ায়, হাতে কিছু থাকে না, মুখেও কিছু পৌঁছায় না। কুরতুবী একে তিনটি অর্থের একটি হিসেবে গোনেন, আর ইবন কাসীর আনেন 'বলা হয়' কথাটি দিয়ে। একই দৃশ্য তাহলে নানা রূপে আমাদের কাছে এসেছে: দূরের পানি, কুয়া, পানিতে নিজের ছায়া, খোলা তালু, বন্ধ মুঠো। কোনটা ঠিক, সে রায় এখানে দেওয়া হলো না। ইবন কাসীর সারকথাটা সহজ করে বলেন: যে পানি মুখে পৌঁছায় না, তা দিয়ে লোকটির কোনো উপকার হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer Hung on the Impossible",
          "bn": "অসম্ভবের সঙ্গে বাঁধা জবাব"
        },
        "p": [
          {
            "en": "Al-Qurtubi notices something left unsaid. The verse denies any answer, then says except like a man who stretches his palms. The full sense, he explains, is: except like the answer such a man is given, and the giver meant, though unnamed, is the water. So the idols are granted exactly as much of a reply as water gives to a pair of hands. Wa-ma huwa bi-balighihi he allows two ways: the water does not reach the mouth, or the mouth does not reach the water.",
            "bn": "কুরতুবী এখানে একটা না-বলা কথা ধরিয়ে দেন। আয়াত প্রথমে সব সাড়া অস্বীকার করে, তারপর বলে, কেবল সেই লোকের মতো, যে হাত বাড়ায়। পুরো অর্থ তাঁর মতে এই: পানির দিকে হাত বাড়ানো লোকটি যেটুকু সাড়া পায়, কেবল সেটুকুর মতো। নাম না নেওয়া হলেও সেখানে সাড়া দেওয়ার কথা পানির। তাই মূর্তির ভাগে জবাব জোটে ঠিক ততটুকু, বাড়ানো হাতকে পানি যতটুকু দেয়। ওয়া মা হুয়া বিবালিগিহি কথাটির তিনি দুটি অর্থ খোলা রাখেন: পানি মুখে পৌঁছায় না, অথবা মুখ পানিতে পৌঁছায় না।"
          },
          {
            "en": "As-Sa'di counts this among the finest of likenesses, because it compares the thing to an impossibility. What the man wants cannot happen, so neither can what is hoped for from those gods, and hanging a thing on the impossible is among the strongest ways to deny it. He cites 7:40, with its camel and its needle's eye, which has its own reflection. The callers are poor, he adds, and those they call on are poor as well, owning, in the words of 34:22, not an atom's weight.",
            "bn": "সা'দীর চোখে এ অতি সুন্দর উপমাগুলোর একটি, কারণ এখানে তুলনা করা হয়েছে অসম্ভব এক ব্যাপারের সঙ্গে। লোকটি যা চায় তা হওয়ার নয়, ওই সব উপাস্যের কাছে যা আশা করা হয় তাও হওয়ার নয়। কোনো কিছু নাকচ করার সবচেয়ে জোরালো উপায়গুলোর একটি হলো তাকে অসম্ভবের সঙ্গে বেঁধে দেওয়া। তিনি ৭:৪০ আয়াতের উট আর সুইয়ের ছিদ্রের কথা আনেন, যার আলোচনা আলাদা করে আছে। তিনি আরও বলেন, যারা ডাকে তারা অভাবী, যাদের ডাকে তারাও অভাবী। ৩৪:২২ আয়াতের ভাষায়, অণু পরিমাণ কিছুরও মালিক তারা নয়।"
          },
          {
            "en": "At-Tabari looks at the means. Calling on these gods helps as much as holding out bare palms helps, when the water is not lifted in a vessel and the man expects it to rise because he calls it and points to it. As-Sa'di looks at the goal. A means fails when its goal is false, so that worship and that calling fail with it. The worship of Allah, the true King, is itself true, and its benefit to the worshipper continues in this world and the next.",
            "bn": "তাবারী দেখেন উপায়ের দিকটা। এসব উপাস্যকে ডেকে ততটুকুই লাভ, যতটুকু লাভ পাত্রে পানি না তুলে শুধু হাত বাড়িয়ে রাখায়। লোকটি ভাবে, ডাকলে আর ইশারা করলেই পানি উঠে আসবে। সা'দী দেখেন লক্ষ্যের দিকটা। লক্ষ্য বাতিল হলে তার উপায়ও বাতিল হয়, তাই সেই ইবাদত আর সেই ডাকও বৃথা যায়। আর আল্লাহ সত্য বাদশাহ, তাঁর ইবাদতও সত্য। তার উপকার ইবাদতকারীর সঙ্গে লেগে থাকে দুনিয়ায়, আখিরাতেও।"
          }
        ]
      },
      {
        "h": {
          "en": "Astray, or Lost When Needed",
          "bn": "বিপথে, নাকি দরকারের সময় উধাও"
        },
        "p": [
          {
            "en": "Wa-ma du'a'u l-kafirina illa fi dalal: and the call of the disbelievers is only in dalal. The commentators hear two things in that last word. At-Tabari hears straying: their calling on idols and gods has no uprightness or guidance in it, because it sets partners beside Allah. Al-Qurtubi begins there too, taking the call to mean their worship of idols. Then he adds a second view, that the call is lost to them and they find no way to it, as in 7:37, where those once called upon are gone.",
            "bn": "ওয়া মা দু'আউল কাফিরীনা ইল্লা ফী দালাল: আর কাফিরদের ডাক কেবল 'দালাল'-এর মধ্যেই। শেষ শব্দটিতে তাফসীরকারেরা দুটি অর্থ শোনেন। তাবারী শোনেন পথ হারানো: মূর্তি ও উপাস্যদের তারা যে ডাকে, তাতে না আছে সোজা পথ, না আছে হেদায়েত, কারণ তা আল্লাহর সঙ্গে শরীক করা। কুরতুবীও সেখান থেকেই শুরু করেন, ডাক বলতে তিনি ধরেন তাদের মূর্তিপূজা। তারপর আনেন দ্বিতীয় মত: সেই ডাক তাদের কাছ থেকে হারিয়ে যায়, তার কোনো পথ তারা খুঁজে পায় না। যেমন ৭:৩৭ আয়াতে, একদিন যাদের ডাকা হতো তারা উধাও হয়ে যায়।"
          },
          {
            "en": "Al-Baghawi takes this second sense: their calling on idols is lost to them when they need it, and he quotes 6:24, that what they used to invent was lost from them. He also relays, through ad-Dahhak from Ibn 'Abbas (RA), that the clause means the disbelievers' call on their Lord, since their voices are veiled from Allah. It stands here as that report, no more; whether a disbeliever's du'a may be answered is taken up in the reflections on 7:15 and 29:64. The same sentence returns at the end of 40:50.",
            "bn": "বাগাভী এই দ্বিতীয় অর্থই নেন: মূর্তিকে তারা যে ডেকেছে, দরকারের সময় তা তাদের কাছ থেকে হারিয়ে যায়। তিনি ৬:২৪ আয়াতের শেষ কথাটি আনেন, তারা যা বানিয়ে বলত তা তাদের থেকে উধাও হয়ে গেল। দাহহাকের সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনি আরেকটি বর্ণনাও দেন: এখানে নিজেদের রবের কাছে কাফিরদের ডাকের কথা বলা হয়েছে, কারণ তাদের আওয়াজ আল্লাহর কাছ থেকে আড়াল করা। কথাটি এখানে শুধু সেই বর্ণনা হিসেবেই রইল। কাফিরের দোয়া কবুল হতে পারে কি না, সে আলোচনা আছে ৭:১৫ ও ২৯:৬৪ আয়াতে। একই বাক্য আবার ফিরে আসে ৪০:৫০ আয়াতের শেষে।"
          }
        ]
      },
      {
        "h": {
          "en": "Calling the One Who Can Answer",
          "bn": "যিনি সাড়া দিতে পারেন, তাঁকে ডাকা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, so none is brought. It does need saying where the verse stops. It describes people who called on idols as gods besides Allah, as the text describes them, and it licenses nothing against any living person or community. It is no measure for judging another Muslim's du'a and no label for any group. Its opening gives the reader enough to do with his own.",
            "bn": "এখানে যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস আনেনি, তাই এখানেও কোনো হাদীস আনা হলো না। আয়াতের সীমাটা কোথায়, তা অবশ্য বলা দরকার। যারা আল্লাহর পাশাপাশি মূর্তিকে ইলাহ বলে ডাকত, আয়াত তাদের কথা বলে, নিজের ভাষায় যেভাবে বলেছে সেভাবেই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। অন্য মুসলিমের দোয়া মাপার দাঁড়িপাল্লা এটি নয়, কোনো দলের গায়ে সাঁটার তকমাও নয়। নিজের দোয়া নিয়ে ভাবার জন্য আয়াতের শুরুটুকুই পাঠকের জন্য যথেষ্ট।"
          },
          {
            "en": "That opening is full of hope. Before the stretched-out hands comes lahu: there is a call that is true, and it is His. In 2:186 He says that He is near, and that He answers the da'wa of the caller when he calls upon Him. It is the word that opens this verse, da'wa, now with its answer promised. The thirsty man was not wrong to be thirsty, or to hold out his hands. He held them out to something that could not hear.",
            "bn": "সেই শুরুটুকু আশায় ভরা। বাড়ানো হাতের ছবির আগে আসে লাহু: একটা ডাক আছে যা সত্য, আর তা তাঁরই। ২:১৮৬ আয়াতে তিনি বলেন, তিনি কাছেই আছেন, আর কেউ তাঁকে ডাকলে তিনি তার দা'ওয়াতের, তার ডাকের, জবাব দেন। এ আয়াতের শুরুতেও সেই দা'ওয়াত শব্দটিই ছিল, ওখানে তার সঙ্গে জবাবের ওয়াদাও আছে। পিপাসার্ত লোকটির পিপাসা লাগা ভুল ছিল না, হাত বাড়ানোও না। সে হাত বাড়িয়েছিল এমন কিছুর দিকে, যা শুনতেই পায় না।"
          },
          {
            "en": "So the task the verse leaves is a small one. When the thirst comes, for safety, for forgiveness, for a way through, notice where the hands go first. Take up the vessel, as at-Tabari's picture suggests, and use the means that Allah has given; then ask Him, for the vessel and the water are both His. O Allah, the true call belongs to You. Keep my heart from waiting on what cannot answer, and let me call on You in ease as I do in fear.",
            "bn": "আয়াত তাই ছোট একটা কাজ রেখে যায়। যখন পিপাসা জাগে, নিরাপত্তার, মাফের, কোনো পথ খুঁজে পাওয়ার, তখন খেয়াল করুন হাত সবার আগে কোথায় যায়। তাবারীর ছবিটা যেমন ইশারা করে, পাত্রটা হাতে নিন, আল্লাহর দেওয়া উপায় কাজে লাগান। তারপর চান তাঁর কাছেই, কারণ পাত্রও তাঁর, পানিও তাঁর। হে আল্লাহ, সত্যের ডাক তোমারই। যা সাড়া দিতে পারে না, তার অপেক্ষায় আমার মনকে বসিয়ে রেখো না। ভয়ের সময় তোমাকে যেভাবে ডাকি, স্বস্তির সময়ও যেন সেভাবেই ডাকতে পারি।"
          }
        ]
      }
    ]
  },
  "13:15": {
    "sections": [
      {
        "h": {
          "en": "After the Call Nobody Answers",
          "bn": "সাড়াহীন ডাকের পরে"
        },
        "p": [
          {
            "en": "Wa-lillahi yasjudu man fi s-samawati wa-l-ardi taw'an wa-karhan wa-zilaluhum bi-l-ghuduwwi wa-l-asal: and to Allah prostrates whoever is in the heavens and the earth, willingly and unwillingly, and their shadows, in the mornings and the late afternoons. It comes straight after 13:14, where those called upon besides Him answer nothing, like a man who stretches his palms toward water so that it may reach his mouth, and it never does. The surah turns from a call that reaches nowhere to a bowing that reaches everywhere.",
            "bn": "ওয়া লিল্লাহি ইয়াসজুদু মান ফিস সামাওয়াতি ওয়াল আরদি তাওআন ওয়া কারহান ওয়া যিলালুহুম বিল গুদুওয়ি ওয়াল আসাল: আসমান ও যমীনে যে আছে, ইচ্ছায় ও অনিচ্ছায় আল্লাহকেই সিজদা করে, আর তাদের ছায়াগুলোও, সকালে ও বিকেলে। আয়াতটি এসেছে ঠিক ১৩:১৪-এর পরে। সেখানে আল্লাহকে ছেড়ে যাদের ডাকা হয়, তারা কোনো সাড়া দেয় না। যেন কেউ মুখে পানি পৌঁছাবে ভেবে পানির দিকে দুহাত বাড়িয়ে রেখেছে, অথচ পানি কখনো পৌঁছায় না। সূরাটি এখানে এমন ডাক থেকে, যা কোথাও পৌঁছায় না, চোখ ফেরায় এমন সিজদার দিকে, যা সবখানে ছড়িয়ে আছে।"
          },
          {
            "en": "At-Tabari reads the verse as an answer to that refusal. If those who call on idols as partners with Allah decline to single Him out with obedience and sincere worship, then to Allah prostrate those in the heavens, the noble angels, and those on earth who believe in Him, willingly. The disbelievers, he says, prostrate to Him unwillingly, when they are compelled to prostrate.",
            "bn": "তাবারী আয়াতটিকে পড়েন ওই অস্বীকারের জবাব হিসেবে। যারা মূর্তিকে আল্লাহর শরীক বানিয়ে ডাকে, তারা যদি আনুগত্য ও খাঁটি ইবাদত কেবল তাঁর জন্য রাখতে রাজি না হয়, তবে জেনে রাখুক: আসমানে সম্মানিত ফেরেশতারা আর যমীনে তাঁর প্রতি ঈমান আনা মুমিনরা স্বেচ্ছায় আল্লাহকে সিজদা করে। আর কাফিররা, তাবারীর ভাষায়, অনিচ্ছায় সিজদা করে, যখন তাদের সিজদায় বাধ্য করা হয়।"
          },
          {
            "en": "Ibn Kathir opens with Allah's greatness and dominion, which has overpowered everything, so that everything submits to Him and prostrates, willingly from the believers and unwillingly from the idolaters. The Muyassar adds one word to the verse's fronted phrase: to Allah alone everyone in the heavens and the earth prostrates, humbled and yielding. As-Sa'di draws the conclusion the surah is building toward: if all creation prostrates to its Lord, He is the true God, and the godhood of anything else is false, which is why the next verse, 13:16, turns to that falsehood.",
            "bn": "ইবন কাসীর শুরু করেন আল্লাহর মহত্ত্ব ও কর্তৃত্বের কথা দিয়ে। সে কর্তৃত্ব সবকিছুকে পরাভূত করেছে, তাই সবকিছু তাঁর কাছে নত হয় এবং সিজদা করে। মুমিনরা করে স্বেচ্ছায়, মুশরিকরা অনিচ্ছায়। মুয়াসসার আয়াতের শুরুতে আগে আনা শব্দটির সঙ্গে একটি শব্দ জুড়ে দেয়: আসমান ও যমীনের সবাই কেবল আল্লাহকেই সিজদা করে, বিনীত ও অনুগত হয়ে। সা'দী সেই সিদ্ধান্তে পৌঁছান, যেদিকে সূরাটি এগোচ্ছে। গোটা সৃষ্টি যদি নিজের রবকে সিজদা করে, তবে তিনিই সত্য ইলাহ, আর অন্য কারও ইলাহ হওয়া বাতিল। এ কারণেই পরের আয়াত, ১৩:১৬, সেই বাতিলের কথায় যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowing Gladly, Bowing Unwilling",
          "bn": "খুশি মনে নত, অনিচ্ছায় নত"
        },
        "p": [
          {
            "en": "The word pair taw'an wa-karhan is where the commentators part ways. The plainest reading comes through Qatada, which at-Tabari gives with its chain: as for the believer, he prostrates obeying; as for the disbeliever, he prostrates unwilling. Al-Qurtubi reports it from al-Hasan, Qatada and others in a sharper form: the believer prostrates willingly, and the disbeliever unwillingly, by the sword. Al-Baghawi has the same picture, naming the hypocrites and disbelievers who were compelled to prostrate by the sword.",
            "bn": "তাওআন ওয়া কারহান, এই শব্দজোড়ায় এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। সবচেয়ে সরল ব্যাখ্যা আসে কাতাদা থেকে। তাবারী সনদসহ তা উল্লেখ করেন: মুমিন সিজদা করে আনুগত্যের সঙ্গে, আর কাফির সিজদা করে অনিচ্ছায়। কুরতুবী একই কথা হাসান, কাতাদা ও অন্যদের থেকে আরও কড়া ভাষায় বর্ণনা করেন: মুমিন সিজদা করে স্বেচ্ছায়, আর কাফির অনিচ্ছায়, তলোয়ারের মুখে। বাগাভীর ছবিও একই। তিনি নাম করেন সেই মুনাফিক ও কাফিরদের, যাদের তলোয়ারের জোরে সিজদায় বাধ্য করা হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi also keeps a second report from Qatada that moves the scene elsewhere: the disbeliever prostrates unwillingly at the point when faith no longer benefits him. Ibn Zayd, in at-Tabari, reads the pair as two ways of entering the faith: willingly is whoever entered obeying, and unwillingly is whoever did not enter except by the sword. Al-Qurtubi gives Ibn Zayd's words a little differently: whoever entered Islam out of desire, and whoever entered it out of fear, by the sword.",
            "bn": "কুরতুবী কাতাদা থেকে আরেকটি বর্ণনাও রেখেছেন, যা দৃশ্যটাকে অন্য জায়গায় নিয়ে যায়: কাফির অনিচ্ছায় সিজদা করে তখন, যখন ঈমান আর তার কোনো কাজে আসে না। তাবারীর কাছে ইবন যায়দ শব্দজোড়াকে দেখেন দ্বীনে প্রবেশের দুই পথ হিসেবে। স্বেচ্ছায় মানে যে আনুগত্য নিয়ে প্রবেশ করেছে। অনিচ্ছায় মানে যে তলোয়ার ছাড়া প্রবেশ করেনি। কুরতুবী ইবন যায়দের কথা একটু ভিন্নভাবে আনেন: কেউ ইসলামে প্রবেশ করেছে আগ্রহ থেকে, কেউ ভয় থেকে, তলোয়ারের কারণে।"
          },
          {
            "en": "These glosses about the sword are recorded here as what particular early commentators said, against the history they knew. None of the commentaries fetched for this verse draws from it an instruction to compel anyone, and this article offers none; the verse speaks of a prostration already taking place. Many of the readings that follow do not hear the sword in karhan at all.",
            "bn": "তলোয়ার নিয়ে এই ব্যাখ্যাগুলো এখানে রাখা হলো কেবল নির্দিষ্ট কয়েকজন প্রথম যুগের তাফসীরকারের কথা হিসেবে, তাঁদের জানা ইতিহাসের প্রেক্ষাপটে। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই এখান থেকে কাউকে বাধ্য করার নির্দেশ বের করেনি। এই লেখাও তেমন কোনো নির্দেশ দিচ্ছে না। আয়াত বলছে এমন সিজদার কথা, যা এখনই ঘটে চলেছে। পরের অনেক ব্যাখ্যা কারহান শব্দে তলোয়ারের কথা শোনেই না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pride the Fitra Contradicts",
          "bn": "যে অহংকারকে ফিতরাত মানে না"
        },
        "p": [
          {
            "en": "A third line of reading does not look for an event at all. Al-Qurtubi reports az-Zajjaj: the disbeliever's unwilling prostration is the humbling that is in him and the trace of his having been made. On this view nothing has to be enforced from outside. The man who will not lower his head is still marked, in his very make-up, as something made, and that mark is already his submission, whether or not he ever consents to it.",
            "bn": "তৃতীয় ধারার ব্যাখ্যা কোনো ঘটনা খোঁজে না। কুরতুবী যাজ্জাজের কথা উদ্ধৃত করেন: কাফিরের অনিচ্ছার সিজদা হলো তার ভেতরের বিনয়, আর তাকে যে বানানো হয়েছে তার চিহ্ন। এ ব্যাখ্যায় বাইরে থেকে কিছু চাপিয়ে দেওয়ার দরকার পড়ে না। যে লোক মাথা নোয়াতে রাজি নয়, তার গড়নের ভেতরেই লেখা আছে যে সে বানানো জিনিস। সেই চিহ্নই তার আত্মসমর্পণ, সে মেনে নিক বা না নিক।"
          },
          {
            "en": "As-Sa'di reads karh in the same direction. Taw' belongs to those who bring prostration and humility by choice, like the believers; karh belongs to the one who is too proud to worship his Lord, while his own state and his fitra, the nature he was created upon, give the lie to that pride. The Muyassar has nearly the same sentence: the disbelievers submit despite themselves, because they are too proud to worship Him, and their state and their fitra belie them in that.",
            "bn": "সা'দীও কারহ শব্দটিকে একই দিকে পড়েন। তাও' তাদের জন্য, যারা নিজের ইচ্ছায় সিজদা ও বিনয় নিয়ে আসে, যেমন মুমিনরা। আর কারহ তার জন্য, যে নিজের রবের ইবাদত করতে অহংকার করে। অথচ তার নিজের অবস্থা আর তার ফিতরাত, যে স্বভাবের উপর তাকে সৃষ্টি করা হয়েছে, সেই অহংকারকে মিথ্যা প্রমাণ করে। মুয়াসসারে প্রায় হুবহু একই বাক্য আছে: কাফিররা নিজেদের অমতেই নত হয়, কারণ তারা তাঁর ইবাদত করতে অহংকার করে, আর তাদের অবস্থা ও ফিতরাত এ ব্যাপারে তাদের মিথ্যাবাদী সাব্যস্ত করে।"
          },
          {
            "en": "As-Sa'di then sets down a principle for the whole verse: the prostration of each thing is according to its state. He cites 17:44, that there is nothing which does not glorify Him with praise, though you do not understand their glorifying. The bowing of an angel, of a believer at prayer and of a shadow on the ground need not look alike to be named by one verb.",
            "bn": "এরপর সা'দী গোটা আয়াতের জন্য একটি নীতি দাঁড় করান: প্রত্যেক জিনিসের সিজদা তার অবস্থা অনুযায়ী। তিনি ১৭:৪৪ উদ্ধৃত করেন, যেখানে বলা হয়েছে, এমন কিছু নেই যা তাঁর প্রশংসাসহ তাসবীহ পাঠ করে না, কিন্তু তোমরা তাদের তাসবীহ বোঝো না। ফেরেশতার সিজদা, নামাযে দাঁড়ানো মুমিনের সিজদা, মাটিতে পড়া ছায়ার সিজদা, এগুলো দেখতে এক রকম হতে হবে না, তবু একই ক্রিয়া দিয়ে এদের নাম নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qushayri's Two Paths",
          "bn": "কুশাইরীর দুই পথ"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays al-Qushayri, who lays the readings out as two paths. The first takes the wording as general but its meaning as particular: the believer prostrates willingly, and some disbelievers prostrate under compulsion and out of fear, like the hypocrites, so the verse is carried over to them; al-Farra' mentioned this. On the same path it was also said that the verse concerns the believers alone. Some prostrate willingly and find it light; for others it is heavy, because taking on obligation is a hardship, yet they bear it out of sincerity and faith until they grow used to the truth.",
            "bn": "কুরতুবী কুশাইরীর বক্তব্য তুলে ধরেন, যিনি ব্যাখ্যাগুলোকে দুই পথে ভাগ করেন। প্রথম পথে শব্দ ব্যাপক, কিন্তু উদ্দেশ্য নির্দিষ্ট। মুমিন সিজদা করে স্বেচ্ছায়, আর কিছু কাফির সিজদা করে চাপে পড়ে ও ভয়ে, যেমন মুনাফিকরা। আয়াতটি তাদের উপরই প্রযোজ্য। ফাররা এ কথা উল্লেখ করেছেন। এই পথেই আরেকটি কথা বলা হয়েছে: আয়াতটি কেবল মুমিনদের নিয়ে। তাদের কেউ স্বেচ্ছায় সিজদা করে, তার কাছে তা হালকা লাগে। কারও কাছে তা ভারী, কারণ দায়িত্বের বোঝা কাঁধে নেওয়া কষ্টের। তবু ইখলাস ও ঈমানের কারণে তারা সেই কষ্ট সয়ে যায়, যতক্ষণ না সত্যের সঙ্গে অভ্যস্ত হয়ে ওঠে।"
          },
          {
            "en": "Al-Qurtubi records a related view under the words it is said: willingly describes a person whose Islam has lasted long, so that prostration has become familiar to him, and unwillingly a person who compels himself for the sake of Allah. On this view, he notes, the verse is about the believers, and the earth in it means some of those on earth.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে কাছাকাছি আরেকটি মত আনেন। স্বেচ্ছায় মানে সেই ব্যক্তি, যার ইসলাম দীর্ঘদিনের, ফলে সিজদা তার কাছে চেনা অভ্যাস হয়ে গেছে। অনিচ্ছায় মানে সেই ব্যক্তি, যে আল্লাহর জন্য নিজেকে জোর করে। কুরতুবী বলেন, এ মত অনুযায়ী আয়াতটি মুমিনদের নিয়ে, আর এখানে যমীন বলতে যমীনের কিছু মানুষকে বোঝায়।"
          },
          {
            "en": "Al-Qushayri calls the second path the correct one: the verse runs on its general sense, and two ways lead on from there. In one, the believer prostrates willingly, while the disbeliever is commanded to prostrate and held to account for it. In the other, which he calls the truth, the believer prostrates with his body willingly, and every created thing, believer and disbeliever alike, prostrates in that it is created: a prostration of indication and of need toward its Maker. He compares 17:44, a glorifying of indication, not of worship. That preference is al-Qushayri's; the other readings stand beside it.",
            "bn": "কুশাইরী দ্বিতীয় পথকে বলেন সঠিক পথ: আয়াতটি তার ব্যাপক অর্থেই চলবে। সেখান থেকে দুটি রাস্তা বেরোয়। একটিতে মুমিন স্বেচ্ছায় সিজদা করে, আর কাফিরকে সিজদার আদেশ দেওয়া হয়েছে এবং সে জন্য তাকে জবাবদিহি করতে হবে। অন্যটিকে তিনি বলেন প্রকৃত সত্য। মুমিন তার দেহ দিয়ে স্বেচ্ছায় সিজদা করে। আর মুমিন হোক বা কাফির, প্রত্যেক সৃষ্টি সিজদা করে এই অর্থে যে সে সৃষ্ট। এ সিজদা হলো স্রষ্টার দিকে ইঙ্গিতের ও তাঁর প্রতি মুখাপেক্ষিতার সিজদা। তিনি ১৭:৪৪-এর সঙ্গে তুলনা করেন, যেখানকার তাসবীহ ইঙ্গিতের তাসবীহ, ইবাদতের নয়। এ পছন্দ কুশাইরীর নিজের। অন্য ব্যাখ্যাগুলোও তার পাশে নিজ জায়গায় রয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Shadows Leaning at Both Ends",
          "bn": "দিনের দুই প্রান্তে হেলে পড়া ছায়া"
        },
        "p": [
          {
            "en": "Wa-zilaluhum: and their shadows. At-Tabari says the shadow of everyone who prostrates, willingly or unwillingly, also prostrates in the mornings and the evenings, because every person's shadow shifts as the day wanes, and he cites 16:48: their shadows incline to the right and to the left, prostrating to Allah, and they are humble. He gives Ibn Abbas: it is when the shadow of one of them shifts from his right or his left. Ibn Kathir cites the same verse of an-Nahl.",
            "bn": "ওয়া যিলালুহুম: আর তাদের ছায়াগুলো। তাবারী বলেন, স্বেচ্ছায় হোক বা অনিচ্ছায়, যে-ই সিজদা করে, তার ছায়াও সকালে ও সন্ধ্যায় সিজদা করে। কারণ দিন ঢলে পড়লে প্রত্যেক মানুষের ছায়া সরে যায়। তিনি ১৬:৪৮ উদ্ধৃত করেন: তাদের ছায়া ডানে ও বামে হেলে পড়ে আল্লাহর প্রতি সিজদাবনত হয়ে, আর তারা বিনীত। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: এটা তখন, যখন তাদের কারও ছায়া তার ডান বা বাম দিক থেকে সরে যায়। ইবন কাসীরও সূরা নাহলের একই আয়াত উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Qurtubi explains why these two times are named: the shadows show clearly then, and lean from side to side, and that is Allah turning them as He wills; he ascribes this to Ibn Abbas and others. The Muyassar says the shadows of created things yield to Allah's greatness and move by His will at the start of the day and its end. Ibn Zayd, in at-Tabari, says it was mentioned that the shadows of all things prostrate to Him, and recites the same line of 16:48.",
            "bn": "এই দুই সময়ের নাম কেন এল, কুরতুবী তা বুঝিয়ে দেন। এ সময়ে ছায়া স্পষ্ট দেখা যায়, আর এক দিক থেকে আরেক দিকে হেলে পড়ে। এ হলো আল্লাহর ইচ্ছামতো ছায়াকে ঘুরিয়ে দেওয়া। কথাটি তিনি ইবন আব্বাস (রাঃ) ও অন্যদের বলে উল্লেখ করেন। মুয়াসসার বলে, সৃষ্টির ছায়াগুলো আল্লাহর মহত্ত্বের কাছে নত হয় এবং দিনের শুরুতে ও শেষে তাঁর ইচ্ছায় নড়াচড়া করে। তাবারীর কাছে ইবন যায়দ জানান, বলা হয়েছে যে সব জিনিসের ছায়া তাঁকে সিজদা করে। তারপর তিনি ১৬:৪৮-এর সেই অংশটি তিলাওয়াত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Minds for Shadows, or Leaning",
          "bn": "ছায়ার বুদ্ধি, নাকি হেলে পড়া"
        },
        "p": [
          {
            "en": "Mujahid ties the shadow to its owner. In at-Tabari, through Sufyan, and in al-Baghawi, his words are: the believer's shadow prostrates willingly while he is willing, and the disbeliever's shadow prostrates willingly while he is unwilling. Al-Qurtubi gives the second half differently: the disbeliever's shadow prostrates unwillingly while he is unwilling. The transmissions differ on whether that shadow bows gladly, and the difference is left where it stands. Al-Baghawi's own gloss matches his wording: the shadows of those who prostrate, willing or unwilling, bow to Allah willingly.",
            "bn": "মুজাহিদ ছায়াকে তার মালিকের সঙ্গে জুড়ে দেন। তাবারীতে সুফিয়ানের সূত্রে, আর বাগাভীতে, তাঁর কথা এরকম: মুমিনের ছায়া স্বেচ্ছায় সিজদা করে, আর সে নিজেও স্বেচ্ছায়। কাফিরের ছায়া স্বেচ্ছায় সিজদা করে, অথচ সে নিজে অনিচ্ছুক। কুরতুবীতে দ্বিতীয় অংশটি ভিন্ন: কাফিরের ছায়া অনিচ্ছায় সিজদা করে, আর সে নিজেও অনিচ্ছুক। ওই ছায়া খুশি মনে নত হয় কি না, এ নিয়ে বর্ণনাগুলো আলাদা, আর পার্থক্যটা যেমন আছে তেমনই রাখা হলো। বাগাভীর নিজের ব্যাখ্যা তাঁর বর্ণনার সঙ্গেই মেলে: স্বেচ্ছায় বা অনিচ্ছায় যারা সিজদা করে, তাদের ছায়া আল্লাহকে স্বেচ্ছায় সিজদা করে।"
          },
          {
            "en": "Then a sharper disagreement. Al-Qurtubi reports Ibn al-Anbari: minds are given to the shadows by which they prostrate and are humble, just as the mountains were given understanding so that they addressed and were addressed. Al-Qushayri replies that this needs a second look. A mountain is a body, so it could have a mind if life is supposed for it; shadows are traces and passing states, and life cannot be supposed for them. Prostration here means leaning, so a shadow's prostration is its leaning from side to side, as the Arabs say sajadati n-nakhla, the palm tree leaned.",
            "bn": "এরপর আরও স্পষ্ট এক মতভেদ। কুরতুবী ইবনুল আনবারীর কথা আনেন: ছায়াগুলোকে বুদ্ধি দেওয়া হয়, যা দিয়ে তারা সিজদা করে ও বিনীত হয়, যেমন পাহাড়কে বোধ দেওয়া হয়েছিল, ফলে তারা কথা বলেছে এবং তাদের সঙ্গে কথা বলা হয়েছে। কুশাইরী জবাবে বলেন, এ কথা ভেবে দেখার মতো। পাহাড় একটা দেহ, তাই তাতে প্রাণ আছে ধরে নিলে তার বুদ্ধি থাকা সম্ভব। কিন্তু ছায়া তো চিহ্ন আর ক্ষণিক অবস্থা মাত্র, তাতে প্রাণ ধরে নেওয়াই যায় না। এখানে সিজদা মানে হেলে পড়া। ছায়ার সিজদা হলো এক পাশ থেকে আরেক পাশে হেলে যাওয়া। আরবরা যেমন বলে, সাজাদাতিন নাখলা, খেজুর গাছটি হেলে পড়ল।"
          },
          {
            "en": "Al-Baghawi adds two further views under the words it is said. In one, zilaluhum means their persons, so the clause speaks of the people themselves, in the early mornings and the evenings. In the other, a shadow's prostration is its being made subservient to what it was meant for. He relays both without choosing between them.",
            "bn": "বাগাভী 'বলা হয়' কথাটি দিয়ে আরও দুটি মত আনেন। একটিতে যিলালুহুম মানে তাদের সত্তা, অর্থাৎ বাক্যটি ভোরে ও সন্ধ্যায় মানুষদের নিজেদের কথাই বলছে। অন্যটিতে ছায়ার সিজদা মানে যে কাজের জন্য তাকে বানানো হয়েছে, সে কাজে তাকে অনুগত করে রাখা। তিনি দুটিই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Between 'Asr and Sunset",
          "bn": "আসর থেকে সূর্যাস্তের মাঝখানে"
        },
        "p": [
          {
            "en": "Bi-l-ghuduwwi wa-l-asal names the two ends of the day. At-Tabari, al-Qurtubi and al-Baghawi explain al-asal the same way: it is the plural of usul, which is itself the plural of asil, and the asil is the time between 'Asr and sunset. Ibn Kathir glosses al-ghuduww as the early mornings and al-asal as the last part of the day. Al-Qurtubi notes that al-ghuduww may be a verbal noun or the plural of ghadat, morning, and that its pairing with the plural al-asal favours reading it as a plural.",
            "bn": "বিল গুদুওয়ি ওয়াল আসাল দিনের দুই প্রান্তের নাম। তাবারী, কুরতুবী ও বাগাভী আল-আসালের ব্যাখ্যা একইভাবে দেন: এটি উসুলের বহুবচন, আর উসুল নিজেই আসীলের বহুবচন। আসীল হলো আসর থেকে সূর্য ডোবা পর্যন্ত সময়। ইবন কাসীর আল-গুদুওকে বলেন ভোরবেলা, আর আল-আসালকে দিনের শেষ ভাগ। কুরতুবী জানান, আল-গুদুও ক্রিয়াবাচক বিশেষ্য হতে পারে, আবার গাদাত অর্থাৎ সকালের বহুবচনও হতে পারে। বহুবচন আল-আসালের পাশে বসায় একে বহুবচন ধরাটাই বেশি জোরালো।"
          },
          {
            "en": "At-Tabari and al-Qurtubi both cite a line of the poet Abu Dhu'ayb for the word: by my life, you are the house whose people I honour, and I sit in its shades in the late afternoons (our translation). Al-Qurtubi also allows two parsings of zilaluhum. It may be joined to whoever, so that the shadows share the verb prostrates; or it may begin a new clause whose predicate is left unsaid, meaning: and their shadows are prostrating, in the mornings and the late afternoons.",
            "bn": "শব্দটির প্রমাণ হিসেবে তাবারী ও কুরতুবী দুজনেই কবি আবু যুআইবের একটি পঙ্‌ক্তি উদ্ধৃত করেন: আমার জীবনের কসম, তুমিই সেই ঘর, যার বাসিন্দাদের আমি সম্মান করি, আর বিকেলবেলা আমি তার ছায়ায় বসে থাকি (আমাদের অনুবাদ)। কুরতুবী যিলালুহুম শব্দের দুই রকম ব্যাকরণগত অবস্থানও মেনে নেন। শব্দটি 'যে আছে' কথাটির সঙ্গে যুক্ত হতে পারে, তখন ছায়াগুলোও সিজদা করে ক্রিয়ার অংশীদার। অথবা এটি নতুন বাক্যের শুরু হতে পারে, যার বিধেয় উহ্য। তখন অর্থ দাঁড়ায়: আর তাদের ছায়াগুলো সকালে ও বিকেলে সিজদারত।"
          },
          {
            "en": "The mushaf marks this verse as a place of prostration. None of the commentaries fetched for it discusses that prostration, so nothing is added here about its rulings. Nor does any of them attach a hadith of the Prophet ﷺ to the verse; the reports they bring are sayings of Ibn Abbas and of later early scholars, and the most personal of them belongs to the next section.",
            "bn": "মুসহাফে এই আয়াতকে সিজদার স্থান হিসেবে চিহ্নিত করা আছে। এ আয়াতের জন্য যে তাফসীরগুলো পড়া হয়েছে, তার কোনোটিই সেই সিজদা নিয়ে আলোচনা করেনি, তাই এর বিধান নিয়ে এখানে কিছু যোগ করা হলো না। তাদের কোনোটি আয়াতটির সঙ্গে নবী ﷺ-এর কোনো হাদীসও যুক্ত করেনি। তারা যা আনে, তা ইবন আব্বাস (রাঃ) ও পরবর্তী প্রথম যুগের আলেমদের কথা। এর মধ্যে সবচেয়ে হৃদয়ছোঁয়া কথাটি আসছে পরের অংশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Yes Indeed, O My Lord",
          "bn": "অবশ্যই, হে আমার রব"
        },
        "p": [
          {
            "en": "At-Tabari, through Ibn al-Mubarak from Sufyan, preserves how one early reader answered this verse. Whenever ar-Rabi' ibn Khuthaym recited it, he would say: bala ya rabbah, yes indeed, O my Lord (our translation). It is a report about ar-Rabi', not a hadith of the Prophet ﷺ. But it turns a statement about the whole of creation into the reply of a single servant who wished to be counted among the willing.",
            "bn": "তাবারী ইবনুল মুবারকের মাধ্যমে সুফিয়ান থেকে বর্ণনা করেন, প্রথম যুগের এক পাঠক এ আয়াতের কী জবাব দিতেন। রাবী ইবন খুসাইম যখনই আয়াতটি তিলাওয়াত করতেন, বলতেন: বালা ইয়া রাব্বাহ, অবশ্যই, হে আমার রব (আমাদের অনুবাদ)। এটি রাবীর সম্পর্কে একটি বর্ণনা, নবী ﷺ-এর হাদীস নয়। তবু এতে গোটা সৃষ্টির সম্পর্কে বলা একটি কথা হয়ে ওঠে একজন বান্দার নিজের জবাব, যে স্বেচ্ছায় সিজদাকারীদের দলে গণ্য হতে চেয়েছিল।"
          },
          {
            "en": "On every reading, the verse also speaks of disbelievers who bow unwillingly. It describes what the text describes and licenses nothing against any living person or community; the commentators' words about the sword are reported history, not a warrant. The question that 13:16 puts next, who is Lord of the heavens and the earth, is left to each reader, and ar-Rabi' has already shown one way to answer it.",
            "bn": "যে ব্যাখ্যাই ধরা হোক, আয়াতটি এমন কাফিরদের কথাও বলে, যারা অনিচ্ছায় নত হয়। আয়াত শুধু সেটুকুই বর্ণনা করে, যা তার শব্দে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ থেকে মেলে না। তলোয়ার নিয়ে তাফসীরকারদের কথাগুলো বর্ণিত ইতিহাস, কোনো ছাড়পত্র নয়। ১৩:১৬ এরপর যে প্রশ্ন তোলে, আসমান ও যমীনের রব কে, তার জবাব প্রত্যেক পাঠকের নিজের। রাবী জবাব দেওয়ার একটি পথ আগেই দেখিয়ে গেছেন।"
          }
        ]
      }
    ]
  },
  "13:16": {
    "sections": [
      {
        "h": {
          "en": "Say, Five Times Over",
          "bn": "পাঁচবার 'বলুন'"
        },
        "p": [
          {
            "en": "Qul, say, comes five times in the forty-five words of this verse. Three times it opens a question, twice it gives an answer, and both answers begin with the same name: Allah. Just before it, 13:14 showed hands stretched toward water that never arrives, and 13:15 showed all who are in the heavens and the earth bowing to Him. Now the Prophet ﷺ is told to turn to the people who make those empty calls and to reason with them, one question after another.",
            "bn": "এ আয়াতে শব্দ পঁয়তাল্লিশটি, তার মধ্যে পাঁচবার এসেছে 'কুল', বলুন। তিনবার তা দিয়ে শুরু হয়েছে প্রশ্ন, দুবার উত্তর, আর দুটি উত্তরেরই প্রথম শব্দ এক: আল্লাহ। ঠিক আগে ১৩:১৪ আয়াতে দেখা গেছে পানির দিকে বাড়ানো হাত, যে পানি কখনো পৌঁছায় না। আর ১৩:১৫ আয়াতে আসমান ও জমিনের সবাই তাঁর সামনে সিজদায় নত। এবার নবী ﷺ-কে বলা হচ্ছে সেই নিষ্ফল ডাকের মানুষদের দিকে ফিরতে এবং একটার পর একটা প্রশ্ন তুলে তাদের সঙ্গে যুক্তি দিয়ে কথা বলতে।"
          },
          {
            "en": "The commentators hear a single argument in the chain. Ibn Kathir says Allah is establishing that there is no god but He, and doing it from what these people themselves acknowledge. Al-Qurtubi calls the move from the first question to the second a sound way of holding someone to his own words, and when he reaches the clause about partners he says that it completes the proof.",
            "bn": "তাফসীরকারেরা এই ধারাবাহিক প্রশ্নে একটাই যুক্তি শোনেন। ইবন কাসীর বলেন, আল্লাহ এখানে সাব্যস্ত করছেন যে তিনি ছাড়া কোনো ইলাহ নেই, আর তা করছেন এদের নিজেদের স্বীকারোক্তি থেকেই। প্রথম প্রশ্ন থেকে দ্বিতীয় প্রশ্নে যাওয়াকে কুরতুবী বলেন মানুষকে তার নিজের কথাতেই আটকে দেওয়ার সঠিক পথ। আর শরিকদের প্রসঙ্গে পৌঁছে বলেন, এখানে এসে প্রমাণ পূর্ণ হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Mouth Gives the Answer",
          "bn": "উত্তরটা কার মুখে"
        },
        "p": [
          {
            "en": "Man rabbu s-samawati wa-l-ard, quli llah: who is Lord of the heavens and the earth? Say: Allah. Why does the asker also answer? At-Tabari says that they will reply Allah, and that Allah commanded His Prophet ﷺ to say it as well: its Lord, who created it and brought it into being, alone is fit to be worshipped, and He is Allah. Al-Baghawi agrees. They acknowledge Him as their Creator, so when they answer you, Muhammad, say it too. Al-Muyassar adds: and you affirm this.",
            "bn": "মান রব্বুস সামাওয়াতি ওয়াল আরদ, কুলিল্লাহ: আসমান ও জমিনের রব কে? বলুন, আল্লাহ। যিনি প্রশ্ন করছেন, উত্তরও তিনিই দিচ্ছেন কেন? তাবারী বলেন, তারা বলবে আল্লাহ, আর আল্লাহ তাঁর নবী ﷺ-কেও তা বলার আদেশ দিয়েছেন: এসবের রব, যিনি এসব সৃষ্টি করে অস্তিত্বে এনেছেন, ইবাদত কেবল তাঁকেই মানায়, আর তিনিই আল্লাহ। বাগাভীও তা-ই বলেন। তারা তাঁকে নিজেদের স্রষ্টা মানে, তাই তারা উত্তর দিলে, হে মুহাম্মদ, আপনিও সেই কথা বলুন। মুয়াসসার যোগ করে: আর তোমরা তো এ কথা স্বীকারই করো।"
          },
          {
            "en": "Two other explanations are given. Al-Baghawi passes on a report, naming no narrator, that the idolaters turned the question back and said: you answer. So he was told to answer. Al-Qurtubi says the command makes the proof binding in case they do not say it and do not know who He is. Yet he finds in the next question a sign that they did admit it, for otherwise arguing from it would have no point, and he cites the verse in which they are asked who created the heavens and the earth and surely say Allah (31:25).",
            "bn": "আরও দুটি ব্যাখ্যা আছে। বাগাভী কোনো বর্ণনাকারীর নাম না নিয়ে একটা বর্ণনা আনেন: মুশরিকেরা প্রশ্নটা ফিরিয়ে দিয়ে বলেছিল, আপনিই উত্তর দিন। তখন তাঁকে উত্তর দিতে বলা হয়। কুরতুবী বলেন, তারা যদি না বলে এবং না জানে তিনি কে, তখনও যেন প্রমাণ তাদের উপর সাব্যস্ত হয়, আদেশটা সেজন্য। তবে পরের প্রশ্নেই তিনি তাদের স্বীকারোক্তির ইঙ্গিত পান, নইলে তা ধরে যুক্তি দেওয়ার কোনো মানে থাকত না। সেখানে তিনি সেই আয়াত আনেন, যেখানে আসমান ও জমিন কে সৃষ্টি করেছে জিজ্ঞেস করলে তারা অবশ্যই বলে আল্লাহ (৩১:২৫)।"
          },
          {
            "en": "Al-Qurtubi also relays Abu Nasr al-Qushayri, who thinks it not far-fetched that the verse speaks to people who do not acknowledge a Maker at all. Ask them too, he says, because the proof is easy to set out: everyone knows that lifeless things, and indeed all creatures, are unable to create the heavens and the earth. Both readings are left standing here. The reflection on 6:12 looks at another question asked and answered in this way.",
            "bn": "কুরতুবী আবূ নাসর কুশাইরীর কথাও আনেন। তাঁর মতে, যারা কোনো স্রষ্টাই মানে না, আয়াতটি তাদের সম্পর্কেও হতে পারে, তা দূরের কথা নয়। তাদেরও জিজ্ঞেস করুন, কারণ প্রমাণটা তুলে ধরা সহজ: প্রাণহীন জিনিস তো বটেই, কোনো সৃষ্টিই যে আসমান ও জমিন বানাতে অক্ষম, তা সবার জানা। দুটি মতই এখানে পাশাপাশি থাকল। ৬:১২ আয়াতেও এভাবে প্রশ্ন আর উত্তর একসঙ্গে এসেছে, সেখানকার আলোচনায় তা দেখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Powerless Even for Themselves",
          "bn": "নিজের বেলাতেও অক্ষম"
        },
        "p": [
          {
            "en": "A-fattakhadhtum min dunihi awliya'a la yamlikuna li-anfusihim naf'an wa-la darra: have you then taken besides Him protectors who hold, even for themselves, neither benefit nor harm? The weight falls on li-anfusihim, for themselves. At-Tabari reasons from it: they can bring themselves no good and push no harm away, and since they do not hold that for themselves, they are further still from holding it for others. Al-Baghawi, who takes them to be the idols, asks: then how could they hold it for you? Ibn Kathir argues likewise.",
            "bn": "আফাত্তাখাযতুম মিন দূনিহী আওলিয়াআ লা ইয়ামলিকূনা লিআনফুসিহিম নাফআও ওয়ালা দাররা: তবু কি তোমরা তাঁকে ছেড়ে এমন অভিভাবক ধরেছ, যারা নিজেদের জন্যও কোনো লাভ বা ক্ষতির মালিক নয়? জোরটা পড়েছে 'লিআনফুসিহিম' শব্দে, নিজেদের জন্য। তাবারী সেখান থেকে যুক্তি টানেন: তারা নিজের জন্য ভালো কিছু আনতে পারে না, ক্ষতিও ঠেকাতে পারে না। নিজের বেলায় যা নেই, অন্যের বেলায় তা আরও দূরের কথা। বাগাভী এদের মূর্তি বলে ধরেন আর জিজ্ঞেস করেন: তাহলে তোমাদের জন্য তারা কীভাবে পারবে? ইবন কাসীরের যুক্তিও এমনই।"
          },
          {
            "en": "As-Sa'di hears a question about the mind: have your minds strayed, so that you gave your worship to allies who do not deserve it? Then he sets out what they walked away from, the care of the One whose names and attributes are perfect, who owns the living and the dead, and in whose hand are creation, command, benefit and harm. At-Tabari closes with a similar list. The reflection on 7:195 follows this pair, benefit and harm, through other verses.",
            "bn": "সা'দী এখানে বিবেকের প্রতি প্রশ্ন শোনেন: তোমাদের বুদ্ধি কি পথ হারাল যে এমন অভিভাবকদের ইবাদত দিলে, যারা তার যোগ্য নয়? তারপর তিনি বলেন তারা কাকে ছেড়ে এসেছে: যাঁর নাম ও গুণ পরিপূর্ণ, জীবিত ও মৃত সবার যিনি মালিক, সৃষ্টি, পরিচালনা, লাভ ও ক্ষতি যাঁর হাতে, তাঁর অভিভাবকত্ব। তাবারীও শেষে প্রায় এমনই একটা তালিকা দেন। লাভ ও ক্ষতির এই জোড়া অন্য আয়াতে কীভাবে এসেছে, ৭:১৯৫ আয়াতের আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Partners They Said He Owned",
          "bn": "যে শরিকের মালিকও তিনি"
        },
        "p": [
          {
            "en": "Ibn Kathir shows how deep the contradiction ran. These people worshipped beside Allah gods that they themselves admitted were created by Him and were His servants. His evidence is their own pilgrim call. Muslim records it in his Sahih (1185) from Ibn 'Abbas (RA), without tying it to this verse: circling the House, they declared that Allah has no partner, and then made an exception for one whom, they said, He owns. The reflection on 30:28 gives the wording. Ibn Kathir adds 39:3, where they say that they worship these only to be brought near to Allah.",
            "bn": "স্ববিরোধটা কত গভীর ছিল, ইবন কাসীর তা দেখান। এরা আল্লাহর পাশে এমন উপাস্যের ইবাদত করত, যাদের তারা নিজেরাই তাঁর সৃষ্টি ও তাঁর বান্দা বলে মানত। প্রমাণ তাদের নিজেদের হজের তালবিয়া। মুসলিম তাঁর সহীহ গ্রন্থে (১১৮৫) ইবন আব্বাস (রাঃ) থেকে তা বর্ণনা করেছেন, এ আয়াতের সঙ্গে না জুড়ে: কাবা ঘর ঘুরতে ঘুরতে তারা বলত আল্লাহর কোনো শরিক নেই, তারপর একজনকে বাদ রাখত, যার মালিকও নাকি তিনিই। কথাগুলো আছে ৩০:২৮ আয়াতের আলোচনায়। ইবন কাসীর ৩৯:৩ আয়াতও আনেন, যেখানে তারা বলে, এদের ইবাদত করে শুধু আল্লাহর কাছে পৌঁছানোর জন্য।"
          },
          {
            "en": "He answers that hope with other verses. No one intercedes with Allah except by His leave (34:23), and the angels' intercession avails nothing until He permits it (53:26). Everyone in the heavens and the earth comes to the Most Merciful as a servant (19:93). If all are servants, Ibn Kathir asks, why should some of them worship others with no evidence, on mere opinion and invention? Allah sent His messengers, from the first to the last, to warn against exactly this.",
            "bn": "সেই আশার জবাব তিনি দেন অন্য আয়াত দিয়ে। আল্লাহর অনুমতি ছাড়া তাঁর কাছে কেউ সুপারিশ করতে পারে না (৩৪:২৩)। তিনি অনুমতি না দিলে ফেরেশতাদের সুপারিশও কোনো কাজে আসে না (৫৩:২৬)। আসমান ও জমিনের প্রত্যেকে দয়াময়ের কাছে আসবে বান্দা হয়ে (১৯:৯৩)। ইবন কাসীরের প্রশ্ন, সবাই যদি বান্দাই হয়, তবে কোনো দলিল ছাড়া, নিছক ধারণা আর মনগড়া কথার উপর একে অন্যের ইবাদত করবে কেন? প্রথম থেকে শেষ পর্যন্ত সব রাসূলকে আল্লাহ পাঠিয়েছেন ঠিক এ থেকেই সাবধান করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Who Must Be Led",
          "bn": "যাকে পথ দেখাতে হয়"
        },
        "p": [
          {
            "en": "Hal yastawi l-a'ma wa-l-basir: are the blind and the seeing equal? At-Tabari puts the two on a road. One sees nothing and cannot find the way he should take unless he is guided; the other is the one who guides him along it. No one doubts that they differ. In the same way, he says, the believer who sees the truth and follows it is not equal to the idolaters addressed here, who do not recognise it. Mujahid, in his report, gives the pair in two words, the disbeliever and the believer. Al-Baghawi and al-Muyassar read it so too.",
            "bn": "হাল ইয়াসতাউইল আ'মা ওয়াল বাসীর: অন্ধ আর চক্ষুষ্মান কি সমান? তাবারী দুজনকে এক পথে দাঁড় করান। একজন কিছুই দেখে না, কেউ পথ না দেখালে কোন দিকে যাবে বুঝতে পারে না। অন্যজন তাকে পথ ধরে নিয়ে চলে। দুজন যে সমান নয়, তাতে কারও সন্দেহ নেই। তিনি বলেন, ঠিক তেমনি যে মুমিন সত্য দেখে তা মেনে চলে, সে আর এখানে যাদের সম্বোধন করা হয়েছে সেই মুশরিকেরা সমান নয়, যারা সত্য চেনে না। তাবারীর আনা বর্ণনায় মুজাহিদ জোড়াটা দুই শব্দে বলেন: কাফির ও মুমিন। বাগাভী ও মুয়াসসারও এভাবেই পড়েন।"
          },
          {
            "en": "Others weigh something else. Al-Qurtubi gives the same reading first, then a second one that he introduces with it is said: the blind is a likeness for what they worshipped besides Allah, and the seeing is a likeness for Allah. As-Sa'di compares two acts, worshipping Allah alone and the worship of those who give Him partners. Ibn Kathir compares two worshippers, one who worships these gods alongside Allah and one who worships Him alone and stands on a light from his Lord. So the scales hold the worshipper, or the worship, or the one who is worshipped.",
            "bn": "অন্যেরা তুলনা করেন অন্য কিছুর। কুরতুবী আগে এই মতটাই দেন, তারপর 'বলা হয়েছে' বলে আরেকটা আনেন: অন্ধ হলো আল্লাহ ছাড়া তারা যাদের ইবাদত করত তাদের উপমা, আর চক্ষুষ্মান আল্লাহর উপমা। সা'দী তুলনা করেন দুটি কাজের, শুধু আল্লাহর ইবাদত আর মুশরিকদের করা ইবাদত। ইবন কাসীর তুলনা করেন দুজন ইবাদতকারীর: একজন আল্লাহর সঙ্গে এসব উপাস্যেরও ইবাদত করে, অন্যজন শুধু তাঁরই ইবাদত করে এবং রবের দেওয়া আলোর উপর থাকে। তাহলে পাল্লায় উঠছে কখনো ইবাদতকারী, কখনো ইবাদত, কখনো যার ইবাদত করা হয় সে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Path Cannot Be Seen",
          "bn": "যেখানে পথ চোখে পড়ে না"
        },
        "p": [
          {
            "en": "Am hal tastawi z-zulumatu wa-n-nur: or are the darknesses and the light equal? At-Tabari stays on the same road. In the darknesses no way can be seen to walk or ride; in the light things become visible and the dark is cleared. Disbelief, he says, keeps its holder bewildered, always striking out into a flood and never coming back to anything real. Faith gives its holder a brightness in which he acts with knowledge of his Lord, knowing that he has One who rewards his good, punishes his wrong, provides for him and benefits him.",
            "bn": "আম হাল তাসতাউইয যুলুমাতু ওয়ান নূর: নাকি অন্ধকাররাশি আর আলো সমান? তাবারী সেই পথের ছবিতেই থাকেন। অন্ধকারে চলার বা সওয়ার হয়ে যাওয়ার কোনো পথ দেখা যায় না। আলোয় সব চোখে পড়ে, আঁধার কেটে যায়। তিনি বলেন, কুফর মানুষকে দিশাহারা রাখে, সে সবসময় অথই পানিতে হাতড়ায়, কোনো সত্যে ফিরে আসে না। আর ঈমান মানুষকে এমন আলোয় রাখে যে সে রবকে জেনে আমল করে। সে জানে, তার একজন আছেন যিনি ভালো কাজের পুরস্কার দেন, মন্দ কাজের শাস্তি দেন, রিজিক দেন, উপকার করেন।"
          },
          {
            "en": "The short glosses nearly match. Mujahid: guidance and misguidance. Al-Baghawi and al-Muyassar: disbelief and faith. Al-Qurtubi: shirk and faith, and he adds a modest line, that we do not get to know how that is. On this pair, unlike the last, no one here reports a second view. Why the darknesses are plural and the light is one is taken up in the reflection on 35:20.",
            "bn": "ছোট ব্যাখ্যাগুলো প্রায় মিলে যায়। মুজাহিদ: হেদায়েত ও গোমরাহি। বাগাভী ও মুয়াসসার: কুফর ও ঈমান। কুরতুবী: শিরক ও ঈমান, আর তিনি বিনয়ের সঙ্গে একটা কথা যোগ করেন, এর ধরন কেমন তা আমরা জানতে পারি না। আগের জোড়ার মতো এখানে কেউ দ্বিতীয় কোনো মত আনেননি। অন্ধকার কেন বহুবচনে আর আলো কেন একবচনে, সে কথা আছে ৩৫:২০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Show the Second Creation",
          "bn": "দ্বিতীয় সৃষ্টিটা কোথায়"
        },
        "p": [
          {
            "en": "Am ja'alu li-llahi shuraka'a khalaqu ka-khalqihi fa-tashabaha l-khalqu 'alayhim: or have they given Allah partners who created as He creates, so that the creation looked alike to them? At-Tabari turns it into words for the Prophet ﷺ to say: did your idols create anything like Allah's creation, so that you could not tell them apart and made them partners for that reason? Or is it only ignorance, and straying from what is right? Ibn Kathir, al-Baghawi and al-Qurtubi describe the confusion alike.",
            "bn": "আম জাআলূ লিল্লাহি শুরাকাআ খালাকূ কাখালকিহী ফাতাশাবাহাল খালকু আলাইহিম: নাকি তারা আল্লাহর এমন শরিক বানিয়েছে, যারা তাঁর সৃষ্টির মতো সৃষ্টি করেছে, ফলে সৃষ্টি তাদের কাছে একাকার হয়ে গেছে? তাবারী একে নবী ﷺ-এর মুখের কথা করে সাজান: তোমাদের মূর্তিরা কি আল্লাহর সৃষ্টির মতো কিছু বানিয়েছে, যে কারণে আলাদা করতে না পেরে তোমরা তাদের শরিক করেছ? নাকি এ শুধু অজ্ঞতা আর সঠিক পথ থেকে সরে যাওয়া? ইবন কাসীর, বাগাভী ও কুরতুবী বিভ্রান্তিটা একইভাবে বোঝান।"
          },
          {
            "en": "The excuse is raised so that it can be seen to be empty. It is not so, Ibn Kathir answers, for nothing resembles Allah or equals Him. In al-Qurtubi, Abu Nasr al-Qushayri draws out the thought: if the world had two makers, creation would be confused and the act of one could not be told from the act of the other, so how would anyone know that there were two? The reflection on 21:22 takes the argument from two wills that would clash. Here it rests on the work itself, and no second maker's work can be pointed out.",
            "bn": "অজুহাতটা তোলা হয়েছে যাতে তার শূন্যতা চোখে পড়ে। ইবন কাসীরের জবাব, ব্যাপারটা এমন নয়, কারণ কোনো কিছুই আল্লাহর মতো নয়, তাঁর সমানও নয়। কুরতুবীর কিতাবে আবূ নাসর কুশাইরী ভাবনাটা এগিয়ে নেন: জগতের যদি দুজন নির্মাতা থাকত, সৃষ্টি একাকার হয়ে যেত, একজনের কাজ অন্যজনের কাজ থেকে আলাদা করা যেত না। তাহলে নির্মাতা যে দুজন, সেটাই বা জানা যেত কীভাবে? ২১:২২ আয়াতের আলোচনায় যুক্তি এসেছে দুই ইচ্ছার সংঘাত থেকে। এখানে যুক্তি দাঁড়িয়ে আছে কাজের উপর, আর দ্বিতীয় কোনো নির্মাতার কাজ দেখানো যায় না।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this clause. A general narration, not connected with the verse, shares its phrase. In Sahih al-Bukhari (7559), Abu Hurayra (RA) relates a divine saying about those who set out to create ka-khalqi, like My creation, and it challenges them to make something very small. Its wording is in the reflection on 33:57, and 22:73 explains that it was recalled over the making of images.",
            "bn": "এখানে পড়া কোনো তাফসীর এ অংশের সঙ্গে নবী ﷺ-এর কোনো হাদিস জোড়েনি। আয়াতের সঙ্গে যুক্ত নয় এমন একটা সাধারণ বর্ণনায় অবশ্য একই শব্দ আছে। সহীহ বুখারীতে (৭৫৫৯) আবূ হুরায়রা (রাঃ) একটি হাদিসে কুদসী বর্ণনা করেন তাদের সম্পর্কে, যারা 'কাখালকী', আমার সৃষ্টির মতো, সৃষ্টি করতে যায়। সেখানে তাদের খুব ছোট কিছু বানিয়ে দেখাতে বলা হয়েছে। কথাগুলো আছে ৩৩:৫৭ আয়াতের আলোচনায়, আর ছবি বানানোর প্রসঙ্গে যে তা বলা হয়েছিল, সেটা আছে ২২:৭৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Made Itself",
          "bn": "নিজেকে কেউ বানায়নি"
        },
        "p": [
          {
            "en": "Quli llahu khaliqu kulli shay': say, Allah is the Creator of everything. At-Tabari joins it to what came before. Once they admit to you that their idols create nothing, then Allah is your Creator, the Creator of your idols and of everything, so what sense is there in giving Him a partner that neither creates nor harms? Al-Muyassar says that He brings every being out of nothing. Al-Qurtubi draws one conclusion: it follows that everything should worship Him.",
            "bn": "কুলিল্লাহু খালিকু কুল্লি শাইয়িন: বলুন, আল্লাহ সবকিছুর স্রষ্টা। তাবারী একে আগের কথার সঙ্গে জোড়েন। তারা যখন আপনার কাছে মেনে নেবে যে তাদের মূর্তি কিছুই সৃষ্টি করে না, তখন আল্লাহই তোমাদের স্রষ্টা, তোমাদের মূর্তিরও স্রষ্টা, সবকিছুর স্রষ্টা। তাহলে যে সৃষ্টিও করে না, ক্ষতিও করতে পারে না, তাকে শরিক করার মানে কী? মুয়াসসার বলে, প্রতিটি সত্তাকে তিনি অস্তিত্বহীনতা থেকে সৃষ্টি করেছেন। কুরতুবী একটাই সিদ্ধান্ত টানেন: তাহলে সবকিছুরই তাঁর ইবাদত করা কর্তব্য।"
          },
          {
            "en": "As-Sa'di reads the clause as a cure. If they are in doubt, and claim that their partners created as Allah creates, then clear the doubt away with proof. It is impossible for a thing to create itself, and impossible too for it to exist without a creator. What remains is that all things have a God who made them, with no partner in His creating. The question in 52:35 works through the same possibilities, and its reflection sets them out.",
            "bn": "সা'দী এ অংশকে পড়েন সন্দেহের চিকিৎসা হিসেবে। তাদের যদি সংশয় থাকে, যদি দাবি করে যে শরিকেরা আল্লাহর মতোই সৃষ্টি করেছে, তবে প্রমাণ দিয়ে তা দূর করুন। কোনো জিনিস নিজেকে নিজে সৃষ্টি করবে, তা অসম্ভব। স্রষ্টা ছাড়া অস্তিত্বে আসবে, তা-ও অসম্ভব। বাকি থাকে একটাই কথা: সবকিছুর একজন ইলাহ আছেন, তিনিই স্রষ্টা, সৃষ্টিতে তাঁর কোনো শরিক নেই। ৫২:৩৫ আয়াতের প্রশ্ন এই সম্ভাবনাগুলোই একে একে যাচাই করে, সেখানকার আলোচনায় তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Until Overpowering Ends With Him",
          "bn": "সব ক্ষমতার উপরে যিনি"
        },
        "p": [
          {
            "en": "Wa-huwa l-wahidu l-qahhar: and He is the One, the Prevailing. At-Tabari explains al-Wahid as the Single One who has no second, and says it is al-Qahhar who deserves worship, not idols that neither harm nor benefit. For al-Qurtubi, He is One before everything, and He overcomes everything, His will prevailing over the will of all who will. As-Sa'di climbs a ladder: above every creature is another that overpowers it, and above that one a stronger, until overpowering ends with the One. So oneness and prevailing belong together, and to Him alone. The reflections on 6:18 and 38:65 stay longer with these names.",
            "bn": "ওয়া হুওয়াল ওয়াহিদুল কাহহার: আর তিনি এক, মহাপরাক্রমশালী। তাবারী 'আল-ওয়াহিদ' বোঝান এভাবে: তিনি একক, যাঁর কোনো দ্বিতীয় নেই। আর 'আল-কাহহার' তিনিই, যিনি ইবাদতের হকদার; যে মূর্তি ক্ষতিও করে না, উপকারও করে না, তা নয়। কুরতুবীর কথায়, তিনি সবকিছুর আগে এক, সবকিছুর উপর জয়ী, সবার ইচ্ছার উপর তাঁর ইচ্ছাই চলে। সা'দী যেন সিঁড়ি বেয়ে ওঠেন: প্রতিটি সৃষ্টির উপরে আছে তাকে কাবু করার মতো আরেক সৃষ্টি, তার উপরে আরও শক্তিশালী কেউ, এভাবে গিয়ে শেষ হয় সেই একজনে। তাই এক হওয়া আর পরাক্রমশালী হওয়া একসঙ্গে চলে, আর তা শুধু তাঁরই। ৬:১৮ ও ৩৮:৬৫ আয়াতের আলোচনায় এই নামগুলো নিয়ে আরও কথা আছে।"
          },
          {
            "en": "One thing must be said plainly. The verse argues with people who worshipped idols beside Allah, as the text describes them, and it licenses nothing against any living person or community. Its blindness is a likeness for missing the truth; it is no slight on anyone whose eyes do not see, as the reflection on 11:24 explains. Nor is it a name to pin on a neighbour. The Prophet ﷺ was told to say, to ask and to reason.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। যারা আল্লাহর পাশে মূর্তির ইবাদত করত, আয়াত তাদের সঙ্গে যুক্তি দিয়ে কথা বলছে, যেমনটা আয়াতের ভাষায় আছে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এখানে অন্ধত্ব হলো সত্য দেখতে না পাওয়ার উপমা। যাঁদের চোখে দৃষ্টি নেই, তাঁদের ছোট করা এর উদ্দেশ্য নয়, ১১:২৪ আয়াতের আলোচনায় তা বলা আছে। প্রতিবেশীর গায়ে সেঁটে দেওয়ার নামও এটা নয়। নবী ﷺ-কে বলা হয়েছে বলতে, জিজ্ঞেস করতে, যুক্তি দিতে।"
          },
          {
            "en": "The questions can also be asked at home. I say Allah when I am asked who is Lord; what do my worries say? If someone I depend on holds no benefit for himself except what Allah gives him, I can thank him, work beside him and love him without handing him my heart's worship. The next verse, 13:17, turns to rain and foam to show what lasts. O Allah, Creator of everything, give us light to see what we have already confessed, and let us live by it.",
            "bn": "প্রশ্নগুলো নিজেকেও করা যায়। রব কে জিজ্ঞেস করলে আমি বলি আল্লাহ; আমার দুশ্চিন্তাগুলো কী বলে? যার উপর আমি নির্ভর করি, আল্লাহ যা দেন তা ছাড়া সে যদি নিজের জন্যও কোনো উপকারের মালিক না হয়, তবে আমি তাকে ধন্যবাদ দিতে পারি, তার পাশে কাজ করতে পারি, তাকে ভালোবাসতে পারি, কিন্তু অন্তরের ইবাদতটুকু তাকে দিতে পারি না। পরের আয়াত ১৩:১৭ বৃষ্টি আর ফেনার উপমায় দেখায় কী টিকে থাকে। হে আল্লাহ, সবকিছুর স্রষ্টা, যা আমরা মুখে মেনেছি তা দেখার মতো আলো আমাদের দিন, আর তা নিয়ে বাঁচার তাওফিক দিন।"
          }
        ]
      }
    ]
  },
  "13:17": {
    "sections": [
      {
        "h": {
          "en": "A Parable Inside an Argument",
          "bn": "যুক্তির ভেতরে এক উপমা"
        },
        "p": [
          {
            "en": "The verse just before, 13:16, asks those who took protectors besides Allah whether the blind and the seeing are equal, or darkness and light. Then 13:17 turns from questions to pictures. The Muyassar opens its gloss with the word thumma, then: after that, Allah struck a parable for truth and falsehood, with water He sent down from the sky. Two verses on, 13:19 comes back to the seeing and the blind.",
            "bn": "এর আগের আয়াত ১৩:১৬ প্রশ্ন রাখে তাদের সামনে, যারা আল্লাহকে ছেড়ে অন্য অভিভাবক ধরেছে: অন্ধ আর চক্ষুষ্মান কি সমান? অন্ধকার আর আলো কি সমান? এরপর ১৩:১৭ প্রশ্ন ছেড়ে ছবি আঁকে। মুয়াসসার তার ব্যাখ্যা শুরু করে 'সুম্মা' শব্দে, মানে তারপর। তারপর আল্লাহ আকাশ থেকে নামানো পানি দিয়ে সত্য ও মিথ্যার দৃষ্টান্ত দিলেন। দুই আয়াত পরে ১৩:১৯ আবার ফিরে আসে চক্ষুষ্মান আর অন্ধের কথায়।"
          },
          {
            "en": "Ibn Kathir: the verse holds two parables, struck for truth in its firmness and its lasting, and for falsehood in its fading and passing away. At-Tabari says the same and widens the pair to belief in Allah and disbelief. Al-Qurtubi likens kufr to the foam that rises over the water and then dwindles. Ma'arif al-Qur'an, quoting Tafsir al-Jalalayn, states where both parables end: the foam looks prominent for a while, and then it is thrown away.",
            "bn": "ইবন কাসীর বলেন, আয়াতে আছে দুটি দৃষ্টান্ত। একটি সত্যের, যা অটল থাকে ও টিকে যায়। অন্যটি মিথ্যার, যা ক্ষয়ে যায় ও মুছে যায়। তাবারীও একই কথা বলেন, তবে জোড়াটা আরেকটু বড় করে দেখেন: আল্লাহর প্রতি ঈমান ও কুফর। কুরতুবী কুফরকে তুলনা করেন সেই ফেনার সঙ্গে, যা পানির ওপরে ওঠে, তারপর মিলিয়ে যায়। মাআরিফুল কুরআন তাফসীরে জালালাইন থেকে দুই দৃষ্টান্তের পরিণতি জানায়: কিছুক্ষণ ফেনাকেই বড় দেখায়, শেষে তা ছুড়ে ফেলা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Valley Takes Its Fill",
          "bn": "যার যতটুকু ধরে"
        },
        "p": [
          {
            "en": "Anzala min as-sama'i ma'an fa-salat awdiyatun bi-qadariha: He sent down water from the sky, and valleys flowed by their measure. At-Tabari glosses the measure as their fill, the large by its largeness and the small by its smallness, and in his reports Qatada and Ibn 'Abbas say the same. Mujahid says: as much as their fill could bear. Al-Qurtubi adds Ibn Jurayj, by their smallness and largeness, and a view he introduces with 'it is said': by what was decreed for them.",
            "bn": "আনযালা মিনাস সামায়ি মাআন ফাসালাত আওদিয়াতুম বিকাদারিহা: তিনি আকাশ থেকে পানি নামালেন, আর উপত্যকাগুলো নিজ নিজ মাপে বয়ে চলল। তাবারী মাপের অর্থ করেন পূর্ণতা দিয়ে: বড়টি তার বড়ত্ব অনুযায়ী, ছোটটি তার ছোটত্ব অনুযায়ী। তাঁর আনা বর্ণনায় কাতাদা ও ইবন আব্বাস (রাঃ)-ও একই কথা বলেন। মুজাহিদ বলেন: যতটুকু ভরে নিতে পারে, ততটুকু। কুরতুবী যোগ করেন ইবন জুরাইজের কথা, ছোট-বড় অনুযায়ী। আর 'বলা হয়' দিয়ে আরেকটি মত আনেন: যতটুকু তার জন্য নির্ধারিত ছিল।"
          },
          {
            "en": "Al-Qurtubi also reports Abu 'Ali: it is the valleys' water that flowed, so the measure is that of their waters. He records that al-Ashhab al-'Uqayli and al-Hasan read bi-qadriha, with the middle letter unvowelled, and says the meaning is one. Then the commentators carry the measure inward. Ibn Kathir: this points to hearts and how they differ, for some hold much knowledge, and some cannot hold much of it but are straitened by it.",
            "bn": "কুরতুবী আবু আলীর মতও আনেন: আসলে বয়েছে উপত্যকার পানি, তাই মাপটা পানির মাপ। তিনি জানান, আশহাব উকাইলী ও হাসান পড়েছেন বিকাদরিহা, মাঝের অক্ষর সাকিন দিয়ে, আর বলেন অর্থ একই। এরপর তাফসীরকারেরা মাপের কথাটা ভেতরের দিকে নিয়ে যান। ইবন কাসীর বলেন, এ ইঙ্গিত অন্তরের দিকে, আর অন্তরে অন্তরে ফারাকের দিকে। কোনো অন্তর অনেক ইলম ধরে রাখে। কোনোটা বেশি ধরতে পারে না, বরং তার সামনে সংকুচিত হয়ে পড়ে।"
          },
          {
            "en": "As-Sa'di draws the likeness in full. The guidance Allah sent down to His Messenger ﷺ is for the life of hearts and spirits, as the rain is for the life of bodies; its benefit is general and great, something the servants cannot do without. A large valley takes much water, as a large heart takes much knowledge, and a small valley little. Al-Qurtubi relays Ibn 'Abbas: the water is Qur'an, and the valleys are the hearts of the servants. Al-Baghawi: hearts carry from it according to certainty and intellect, doubt and ignorance.",
            "bn": "সা'দী তুলনাটা পুরোপুরি খুলে বলেন। আল্লাহ তাঁর রাসূল ﷺ-এর ওপর যে হিদায়াত নাজিল করেছেন, তা অন্তর ও রূহের জীবনের জন্য, যেমন বৃষ্টি দেহের জীবনের জন্য। এর উপকার সবার জন্য, আর অনেক বড়। বান্দারা এ ছাড়া চলতে পারে না। বড় উপত্যকা অনেক পানি নেয়, যেমন বড় অন্তর নেয় অনেক ইলম, আর ছোটটি নেয় অল্প। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: পানি হলো কুরআন, আর উপত্যকা বান্দাদের অন্তর। বাগাভী বলেন, অন্তরগুলো তা থেকে বয়ে নেয় যার যার ইয়াকিন ও বুদ্ধি, সংশয় ও অজ্ঞতা অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "Foam Riding the Torrent",
          "bn": "স্রোতের পিঠে ফেনা"
        },
        "p": [
          {
            "en": "Fa-htamala as-saylu zabadan rabiyan: and the torrent carried a swelling foam. Al-Baghawi defines zabad as the dross that shows on the face of the water, and likewise on the face of a cooking pot. At-Tabari takes rabiyan as high and swollen, from raba, to rise, and notes that a raised patch of ground shaped like a hillock is called a rabiya; the same verb is in ihtazzat wa-rabat, it stirred and swelled (22:5 and 41:39).",
            "bn": "ফাহতামালাস সাইলু যাবাদার রাবিয়া: আর স্রোত বয়ে আনল ফুলে ওঠা ফেনা। বাগাভী যাবাদের সংজ্ঞা দেন: পানির উপরিভাগে যে ময়লা ভেসে ওঠে, রান্নার হাঁড়ির ওপরেও যেমন ওঠে। তাবারী রাবিয়ানের অর্থ করেন উঁচু ও ফোলা। শব্দটি রাবা থেকে, মানে ওপরে ওঠা। তিনি জানান, টিলার মতো উঁচু জমিকে বলে রাবিয়া। একই ক্রিয়া আছে ইহতাযযাত ওয়া রাবাত কথাটিতে, মানে আন্দোলিত হলো ও ফুলে উঠল (২২:৫ ও ৪১:৩৯)।"
          },
          {
            "en": "What is the foam made of? In al-'Awfi's report Ibn 'Abbas says the torrent carried what lay in the valley, sticks and dung. Al-Qurtubi, in his own words, says the water had mixed with the dust of the earth, as the ore heated in the fire has earth mixed in it that the melting removes. Mujahid marks a pause right here: with the swelling foam the first statement is complete, and the verse begins afresh with the fire.",
            "bn": "ফেনাটা কী দিয়ে তৈরি? আওফীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, উপত্যকায় যা পড়ে ছিল, ডালপালা আর গোবর, স্রোত সেগুলোই বয়ে নিয়েছে। কুরতুবী নিজের ভাষায় বলেন, পানির সঙ্গে মাটির ধুলো মিশেছিল। আগুনে উত্তপ্ত আকরিকেও তেমনি মাটি মেশানো থাকে, গলালে তা আলাদা হয়ে যায়। মুজাহিদ ঠিক এখানে একটি বিরতি দেখান: ফুলে ওঠা ফেনায় এসে প্রথম কথাটি শেষ, তারপর আয়াত আগুনের কথা দিয়ে নতুন করে শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ore Laid in the Fire",
          "bn": "আগুনে রাখা ধাতু"
        },
        "p": [
          {
            "en": "Wa-mimma yuqiduna 'alayhi fi an-nari btigha'a hilyatin aw mata'in zabadun mithluhu: and from what they kindle fire over, seeking ornament or goods, is a foam like it. Al-Baghawi defines the kindling as putting fire beneath a thing so that it melts. Ornament is gold and silver, he says, because ornament is sought from those two. Goods, mata', are the rest: iron, copper and lead for Mujahid, brass and iron for al-Hasan, melted, al-Baghawi says, and made into vessels and other things of use.",
            "bn": "ওয়া মিম্মা ইউকিদূনা আলাইহি ফিন নারিবতিগাআ হিলইয়াতিন আও মাতাইন যাবাদুম মিসলুহ: আর অলংকার বা ব্যবহারের জিনিস বানাতে তারা যা আগুনে উত্তপ্ত করে, তাতেও ওঠে এমনই ফেনা। বাগাভী উত্তপ্ত করার সংজ্ঞা দেন: কোনো জিনিসের নিচে আগুন দেওয়া, যাতে তা গলে যায়। অলংকার মানে সোনা-রুপা, কারণ অলংকার এ দুটি থেকেই বানানো হয়। আর মাতা হলো বাকিগুলো। মুজাহিদের মতে লোহা, তামা ও সীসা। হাসানের মতে পিতল ও লোহা। বাগাভী বলেন, এগুলো গলিয়ে পাত্র ও নানা কাজের জিনিস বানানো হয়।"
          },
          {
            "en": "Qatada counts the images: these are three parables Allah struck in a single parable, the water, the gold and silver, and the iron and brass, each with something that stays. In al-'Awfi's report Ibn 'Abbas adds the smith's lesson: iron cannot be made into a knife or a sword until it enters the fire and the fire eats its dross, and its good part comes out to be used.",
            "bn": "কাতাদা ছবিগুলো গুনে দেখান: একটি দৃষ্টান্তের ভেতরে আল্লাহ তিনটি দৃষ্টান্ত দিয়েছেন। পানি, সোনা-রুপা, আর লোহা-পিতল। প্রত্যেকটিতে কিছু একটা থেকে যায়। আওফীর বর্ণনায় ইবন আব্বাস (রাঃ) কামারের শিক্ষাটাও জুড়ে দেন: লোহা দিয়ে ছুরি বা তলোয়ার বানানো যায় না, যতক্ষণ না তা আগুনে ঢোকে আর আগুন তার ময়লা খেয়ে ফেলে। তখনই তার ভালো অংশটা বেরিয়ে আসে, কাজে লাগে।"
          },
          {
            "en": "The verb has two readings, and the two commentators who give them name the readers. Al-Qurtubi: Humayd, Ibn Muhaysin, Yahya, al-A'mash, Hamza, al-Kisa'i and Hafs read yuqiduna, they kindle, and Abu 'Ubayd chose it, since what follows reports about the people and addresses no one; the rest read tuqiduna, you kindle, because of the address at the start of the passage, a-fattakhadhtum, have you taken (13:16). Al-Baghawi names Hamza, al-Kisa'i and Hafs for the first and gives the second to the others.",
            "bn": "এই ক্রিয়ার দুটি কিরাআত আছে। যে দুজন তাফসীরকার তা উল্লেখ করেন, তাঁরা কারীদের নামও বলেন। কুরতুবীর তালিকায় হুমাইদ, ইবন মুহাইসিন, ইয়াহইয়া, আ'মাশ, হামযা, কিসাঈ ও হাফস পড়েছেন ইউকিদূনা, তারা উত্তপ্ত করে। আবু উবাইদ এটিই বেছে নেন। কারণ পরের অংশে মানুষের কথা বলা হয়েছে, কাউকে সম্বোধন করা হয়নি। বাকিরা পড়েছেন তূকিদূনা, তোমরা উত্তপ্ত করো। কারণ আলোচনার শুরুতে সম্বোধন আছে: আফাত্তাখাযতুম, তোমরা কি গ্রহণ করেছ (১৩:১৬)? বাগাভী প্রথমটির জন্য হামযা, কিসাঈ ও হাফসের নাম বলেন, আর দ্বিতীয়টি দেন অন্যদের নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt Carried Off, Certainty Kept",
          "bn": "সংশয় ভেসে যায়, ইয়াকিন থাকে"
        },
        "p": [
          {
            "en": "Ibn 'Abbas, in the report of 'Ali ibn Abi Talha that at-Tabari and Ibn Kathir both carry, reads the verse as hearts: they carried from it according to their certainty and their doubt. No deed benefits along with doubt, and by certainty Allah benefits its people. The foam is doubt, and what benefits people is certainty. And as ornament is put in the fire, its pure part taken and its dross left there, so Allah accepts certainty and leaves doubt.",
            "bn": "আলী ইবন আবী তালহার যে বর্ণনা তাবারী ও ইবন কাসীর দুজনেই এনেছেন, তাতে ইবন আব্বাস (রাঃ) আয়াতটিকে অন্তরের কথা হিসেবে পড়েন। অন্তরগুলো তা থেকে বয়ে নিয়েছে যার যার ইয়াকিন ও সংশয় অনুযায়ী। সংশয় থাকলে কোনো আমল কাজে আসে না। আর ইয়াকিন দিয়ে আল্লাহ তার অধিকারীদের উপকার করেন। ফেনা হলো সংশয়, আর মানুষের উপকারে যা আসে, তা ইয়াকিন। অলংকার আগুনে দিলে খাঁটি অংশটা তুলে নেওয়া হয়, ময়লা আগুনেই পড়ে থাকে। তেমনি আল্লাহ ইয়াকিন কবুল করেন, সংশয় ফেলে রাখেন।"
          },
          {
            "en": "A second report from Ibn 'Abbas, through al-'Awfi, reads the same pictures as deeds. What the ground drank and grew from, and the gold and silver kept, are the likeness of the righteous deed that stays for its doer, while the bad deed fades from him as the foam goes. He places the sorting on the Day of Resurrection: when people are made to stand and deeds are presented, falsehood swerves and perishes, and the people of truth benefit by it.",
            "bn": "আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা একই ছবিগুলোকে আমলের ছবি হিসেবে পড়ে। মাটি যে পানি শুষে নিয়ে ফসল ফলায়, আর যে সোনা-রুপা রেখে দেওয়া হয়, তা নেক আমলের দৃষ্টান্ত, যা আমলকারীর জন্য থেকে যায়। আর মন্দ আমল তার কর্তার কাছ থেকে মিলিয়ে যায়, যেমন ফেনা চলে যায়। বাছাইয়ের সময়টা তিনি রাখেন কিয়ামতের দিনে। মানুষকে যখন দাঁড় করানো হবে, আমলগুলো পেশ করা হবে, তখন মিথ্যা হেলে পড়ে ধ্বংস হবে, আর সত্যপন্থীরা সত্যের ফল পাবে।"
          },
          {
            "en": "As-Sa'di makes the foam what rises in the heart when truth reaches it: shahawat and shubuhat, desires and doubts. They float over the water and muddy it until they go, and so the heart keeps hating them and fighting them with true proofs and firm resolve, until it is left clear, holding only knowledge of the truth and preference for it. He closes with 17:81: falsehood is ever bound to vanish.",
            "bn": "সা'দীর মতে ফেনা হলো সেই জিনিস, যা সত্য পৌঁছানোর মুহূর্তে অন্তরে ভেসে ওঠে: শাহাওয়াত ও শুবুহাত, অর্থাৎ কামনা আর সংশয়। এগুলো পানির ওপরে ভাসে, পানিকে ঘোলা করে, যতক্ষণ না চলে যায়। অন্তরও তেমনি এগুলোকে অপছন্দ করতে থাকে। সত্য দলিল আর দৃঢ় সংকল্প দিয়ে লড়তে থাকে, যতক্ষণ না অন্তর পরিষ্কার হয়। তখন তাতে থাকে শুধু সত্যের জ্ঞান আর সত্যকে সবার আগে রাখার টান। তিনি শেষ করেন ১৭:৮১ দিয়ে: মিথ্যা তো বিলুপ্ত হওয়ারই।"
          }
        ]
      },
      {
        "h": {
          "en": "Thrown to the Banks",
          "bn": "কিনারায় ছুড়ে ফেলা"
        },
        "p": [
          {
            "en": "Fa-amma az-zabadu fa-yadhhabu jufa'an: as for the foam, it goes as jufa'. Mujahid: set hard on the ground. Qatada: jufa' is what clings to the trees. Ibn Kathir joins several pictures: it is of no use; it scatters, goes to the two sides of the valley, catches on the trees, and the winds blow it off. Al-Baghawi: lost and void, jufa' being what the valley throws to its banks; or, in another view he gives, scattered, as the wind scatters cloud.",
            "bn": "ফাআম্মায যাবাদু ফাইয়াযহাবু জুফাআ: আর ফেনা তো চলে যায় জুফা হয়ে। মুজাহিদ বলেন: মাটিতে জমে শক্ত হয়ে যায়। কাতাদা বলেন: জুফা হলো যা গাছে আটকে থাকে। ইবন কাসীর কয়েকটি ছবি একসঙ্গে আনেন: এর কোনো উপকার নেই। এটি ছড়িয়ে যায়, উপত্যকার দুই পাশে গিয়ে পড়ে, গাছে আটকায়, আর বাতাস উড়িয়ে নেয়। বাগাভী বলেন: হারিয়ে যাওয়া, অসার। জুফা হলো উপত্যকা যা তার কিনারায় ছুড়ে ফেলে। তাঁর উল্লেখ করা আরেক মতে অর্থ ছড়িয়ে পড়া, যেমন বাতাস মেঘকে ছড়িয়ে দেয়।"
          },
          {
            "en": "The cooking pot gives the word its picture. Abu 'Ubayda, from Abu 'Amr ibn al-'Ala', says ajfa'at al-qidr is said of a pot when it boils and its foam pours off; at-Tabari and al-Qurtubi both carry this, and at-Tabari's copy adds: or when it settles and nothing of the foam is left. At-Tabari also reports a Basran grammarian for whom jufa' means that the earth soaks it up. Al-Baghawi's summary: falsehood, even if it rises for a time, fades.",
            "bn": "শব্দটির ছবি আসে রান্নার হাঁড়ি থেকে। আবু উবাইদা আবু আমর ইবনুল আলা থেকে বলেন, আজফাআতিল কিদরু বলা হয় যখন হাঁড়ি ফুটে তার ফেনা উপচে পড়ে। তাবারী ও কুরতুবী দুজনেই কথাটি এনেছেন, আর তাবারীর পাঠে আরও আছে: কিংবা যখন থিতিয়ে আসে আর ফেনার কিছুই থাকে না। তাবারী বসরার এক ব্যাকরণবিদের মতও জানান, যাঁর কাছে জুফার অর্থ মাটি তা শুষে নেয়। বাগাভীর সারকথা: মিথ্যা কিছু সময় মাথা তুললেও শেষে মিলিয়ে যায়।"
          },
          {
            "en": "Wa-amma ma yanfa'u an-nasa fa-yamkuthu fil-ard: and what benefits people stays in the earth. Mujahid: it is the pure, clear water. At-Tabari: the water stays in the earth and the earth drinks it, and the gold and silver stay for people. Qatada sees the land grow lush and bring out its plants. 'Awf counts among the things that benefit what is gathered in people's hands, their wealth. Al-Baghawi ends his gloss inside the believer: truth, like the water and the metal, remains in the hearts.",
            "bn": "ওয়া আম্মা মা ইয়ানফাউন নাসা ফাইয়ামকুসু ফিল আরদ: আর যা মানুষের উপকারে আসে, তা যমীনে থেকে যায়। মুজাহিদ বলেন: তা হলো খাঁটি, স্বচ্ছ পানি। তাবারী বলেন: পানি যমীনে থেকে যায়, মাটি তা পান করে। আর সোনা-রুপা মানুষের জন্য রয়ে যায়। কাতাদা দেখেন, জমি সতেজ হয়ে ওঠে, তার ফসল বের করে দেয়। আওফ উপকারী জিনিসের মধ্যে গুনেছেন মানুষের হাতে জমা হওয়া সম্পদও। বাগাভী তাঁর ব্যাখ্যা শেষ করেন মুমিনের ভেতরে এসে: পানি আর ধাতুর মতো সত্য অন্তরে থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Parables Struck to Be Grasped",
          "bn": "বোঝার জন্যই দৃষ্টান্ত"
        },
        "p": [
          {
            "en": "Kadhalika yadribu Allahu al-haqqa wal-batil stands mid-verse, and kadhalika yadribu Allahu al-amthal closes it. At-Tabari on the first: as Allah likened faith and disbelief, the futility of disbelief and its holder's failure at Allah's recompense, by the useful water that stays and the pure gold and silver, so He likens truth and falsehood. Ibn Kathir says what happens when the pair meet: falsehood has no firmness and no lasting, as foam does not stay with the water or with the gold.",
            "bn": "কাযালিকা ইয়াদরিবুল্লাহুল হাক্কা ওয়াল বাতিল আছে আয়াতের মাঝখানে, আর কাযালিকা ইয়াদরিবুল্লাহুল আমসাল দিয়ে আয়াত শেষ। প্রথমটির ব্যাখ্যায় তাবারী বলেন: আল্লাহ যেমন ঈমান ও কুফরের দৃষ্টান্ত দিলেন, কুফরের অসারতা আর আল্লাহর প্রতিদানের দিন তার অনুসারীর ব্যর্থতা দেখালেন টিকে থাকা উপকারী পানি আর খাঁটি সোনা-রুপা দিয়ে, তেমনি তিনি সত্য ও মিথ্যার দৃষ্টান্ত দেন। সত্য-মিথ্যা মুখোমুখি হলে কী ঘটে, ইবন কাসীর তা বলেন: মিথ্যার কোনো স্থিতি নেই, স্থায়িত্বও নেই। যেমন ফেনা পানির সঙ্গে থাকে না, সোনার সঙ্গেও থাকে না।"
          },
          {
            "en": "On the closing clause at-Tabari says: as He struck this parable for faith and disbelief, so He strikes the parables. The Muyassar and as-Sa'di give its purpose, that truth become clear from falsehood and guidance from misguidance; al-Qurtubi says He strikes them as clear signs. Ibn Kathir joins it to 29:43, none grasps them but those who know, and adds that one of the early generations said: when I read a parable in the Qur'an and did not understand it, I wept for myself.",
            "bn": "শেষ বাক্যটির ব্যাখ্যায় তাবারী বলেন: ঈমান ও কুফরের জন্য যেমন এ দৃষ্টান্ত দিলেন, তেমনি তিনি দৃষ্টান্তসমূহ দেন। মুয়াসসার ও সা'দী এর উদ্দেশ্য বলেন: যাতে সত্য মিথ্যা থেকে, হিদায়াত গোমরাহি থেকে আলাদা হয়ে স্পষ্ট হয়। কুরতুবী বলেন, তিনি এগুলো দেন সুস্পষ্ট নিদর্শন হিসেবে। ইবন কাসীর বাক্যটিকে জুড়ে দেন ২৯:৪৩-এর সঙ্গে: জ্ঞানীরাই কেবল এসব দৃষ্টান্ত বোঝে। তিনি আরও জানান, পূর্বসূরিদের একজন বলতেন: কুরআনের কোনো দৃষ্টান্ত পড়ে না বুঝলে আমি নিজের জন্য কাঁদতাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain on Three Kinds of Ground",
          "bn": "তিন রকম জমিতে বৃষ্টি"
        },
        "p": [
          {
            "en": "Among the water parables Ibn Kathir also cites one from the Prophet ﷺ, which he says is in both Sahihs, from Abu Musa al-Ash'ari. In al-Bukhari's wording (Sahih al-Bukhari 79): 'The example of guidance and knowledge with which Allah has sent me is like abundant rain falling on the earth, some of which was fertile soil that absorbed rain water and brought forth vegetation and grass in abundance.",
            "bn": "পানির দৃষ্টান্তগুলোর মধ্যে ইবন কাসীর নবী ﷺ-এর একটি দৃষ্টান্তও আনেন, আবু মূসা আশআরী (রাঃ) থেকে। তাঁর কথায়, হাদীসটি দুই সহীহ গ্রন্থেই আছে। বুখারীর ভাষ্যে (সহীহ বুখারী ৭৯) নবী ﷺ বলেন: 'আল্লাহ আমাকে যে হিদায়াত ও ইলম দিয়ে পাঠিয়েছেন, তার দৃষ্টান্ত সেই প্রচুর বৃষ্টির মতো, যা কোনো জমিতে পড়ল। সে জমির একটা অংশ ছিল উর্বর। তা পানি গ্রহণ করল, আর প্রচুর ঘাস ও সবুজ লতাপাতা জন্মাল।"
          },
          {
            "en": "(And) another portion of it was hard and held the rain water and Allah benefited the people with it and they utilized it for drinking, making their animals drink from it and for irrigation of the land for cultivation. (And) a portion of it was barren which could neither hold the water nor bring forth vegetation (then that land gave no benefits). The first is the example of the person who comprehends Allah's religion and gets benefit (from the knowledge) which Allah has revealed through me, and learns and then teaches others.",
            "bn": "আরেক অংশ ছিল শক্ত মাটি। তা পানি আটকে রাখল, আর আল্লাহ তা দিয়ে মানুষের উপকার করলেন। তারা নিজেরা পান করল, পশুদের পান করাল, চাষাবাদ করল। আর বৃষ্টির কিছু অংশ পড়ল এমন জমিতে, যা কেবলই সমতল কঠিন ভূমি। তা পানিও ধরে রাখে না, ঘাসও জন্মায় না। এই হলো সেই ব্যক্তির দৃষ্টান্ত, যে আল্লাহর দীনের গভীর বুঝ পেয়েছে, আর আল্লাহ আমাকে যা দিয়ে পাঠিয়েছেন তা তার উপকারে এসেছে। ফলে সে নিজে শিখেছে, অন্যকেও শিখিয়েছে।"
          },
          {
            "en": "The last example is that of a person who does not care for it and does not take Allah's guidance revealed through me (He is like that barren land).' Al-Bukhari placed it in his Sahih. Ibn Kathir sets it beside this verse as a water parable; he does not say the Prophet ﷺ spoke it about 13:17, and no other commentary fetched on this verse cites it. It stands here as a parallel, not as the verse's explanation.",
            "bn": "আর সেই ব্যক্তির দৃষ্টান্ত, যে এর দিকে মাথা তুলেও তাকায়নি, আর আল্লাহর যে হিদায়াত নিয়ে আমি প্রেরিত হয়েছি, তা গ্রহণ করেনি।' বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন। ইবন কাসীর একে পানির এক দৃষ্টান্ত হিসেবে এ আয়াতের পাশে রাখেন। নবী ﷺ যে ১৩:১৭ নিয়েই কথাটি বলেছেন, এমন কথা তিনি বলেন না। এ আয়াতের অন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতেই হাদীসটি নেই। তাই এটি এখানে সমান্তরাল দৃষ্টান্ত, আয়াতের ব্যাখ্যা নয়।"
          },
          {
            "en": "Al-Baghawi reads one more thing in the verse, introduced with 'it is said': a consolation for the believers. The affair of the polytheists is like the foam, which looks in form like something and has no reality, and the affair of the believers is like water settled in its place, with lasting and firmness. That is a commentator's reading of a parable, and it licenses nothing against any living person or community. The next verse, 13:18, names the two outcomes, beginning with the best for those who answered their Lord.",
            "bn": "বাগাভী 'বলা হয়' দিয়ে আয়াতে আরেকটি দিক দেখান: এ হলো মুমিনদের জন্য সান্ত্বনা। মুশরিকদের ব্যাপারটা ফেনার মতো, বাইরে থেকে কিছু একটা মনে হয়, ভেতরে কোনো সারবস্তু নেই। আর মুমিনদের ব্যাপারটা নিজ জায়গায় থিতু হওয়া পানির মতো, যার আছে স্থায়িত্ব ও দৃঢ়তা। এটি একটি দৃষ্টান্তের ব্যাপারে এক তাফসীরকারের পাঠ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ থেকে কোনো অনুমতি মেলে না। পরের আয়াত ১৩:১৮ দুই পরিণতির কথা বলে, শুরু করে তাদের দিয়ে, যারা তাদের রবের ডাকে সাড়া দিয়েছে: তাদের জন্য সর্বোত্তম প্রতিদান।"
          }
        ]
      }
    ]
  },
  "13:18": {
    "sections": [
      {
        "h": {
          "en": "Two Groups After the Parables",
          "bn": "দৃষ্টান্তের পর দুই দল"
        },
        "p": [
          {
            "en": "Lil-ladhina stajabu li-rabbihimu l-husna: for those who answered their Lord is the best. The verse comes straight after the two parables of 13:17, the foam on the torrent and the foam on molten ore, and as-Sa'di reads it as their sequel. Once Allah had set the truth apart from falsehood, he says, He mentioned that people are of two kinds: those who answer their Lord, whose reward He then names, and those who do not, whose punishment He then names.",
            "bn": "লিল্লাযীনাসতাজাবূ লিরাব্বিহিমুল হুসনা: যারা তাদের রবের ডাকে সাড়া দিয়েছে, তাদের জন্য সর্বোত্তম প্রতিদান। আয়াতটি এসেছে ১৩:১৭ আয়াতের দুই দৃষ্টান্তের ঠিক পরে, প্লাবনের ফেনা আর গলানো ধাতুর ফেনা। সা'দী একে সেই দৃষ্টান্তেরই পরের ধাপ হিসেবে পড়েন। তাঁর কথায়, আল্লাহ যখন সত্যকে মিথ্যা থেকে আলাদা করে দেখালেন, তখন জানালেন মানুষ দুই ভাগে বিভক্ত। একদল রবের ডাকে সাড়া দেয়, আল্লাহ তাদের প্রতিদানের কথা বললেন। আরেক দল সাড়া দেয় না, তিনি তাদের শাস্তির কথা বললেন।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing Tafsir al-Jalalayn on 13:16 to 13:18 as one passage, states what the parables come to: falsehood may look prominent for a while, like foam, but it is finally thrown away, and what is true remains. The verse's key verb has already appeared in 13:14, where the gods called on besides Allah do not respond to those who call them. Here the same verb, istajaba, is asked of people toward their Lord.",
            "bn": "মাআরিফুল কুরআন ১৩:১৬ থেকে ১৩:১৮ পর্যন্ত অংশকে একটি আলোচনা হিসেবে ধরে, তাফসীরে জালালাইন উদ্ধৃত করে দৃষ্টান্তের সারকথা বলে দেয়। মিথ্যা কিছুক্ষণ ফেনার মতো উপরে ভেসে থাকতে পারে, কিন্তু শেষে তা ছুড়ে ফেলা হয়, আর যা সত্য তা টিকে থাকে। এর মূল ক্রিয়াটি আগেই এসেছে ১৩:১৪ আয়াতে। সেখানে আল্লাহকে ছেড়ে যাদের ডাকা হয়, তারা ডাকনেওয়ালাদের কোনো সাড়া দেয় না। এখানে সেই একই ক্রিয়া, ইসতাজাবা, মানুষের কাছে চাওয়া হচ্ছে তাদের রবের প্রতি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Answering Their Lord Means",
          "bn": "রবের ডাকে সাড়ার অর্থ"
        },
        "p": [
          {
            "en": "At-Tabari spells the answer out as a sequence. They believed in Allah when He called them to faith in Him, obeyed Him, followed His Messenger, and believed the Messenger in what he brought them from Allah. Ibn Kathir's gloss runs close: they obeyed Allah and His Messenger, submitted to His commands, and believed His reports, about the past and about what is still to come. Al-Baghawi puts it in a few words: they answered their Lord and obeyed Him.",
            "bn": "তাবারী সাড়া দেওয়াটা ধাপে ধাপে খুলে বলেন। আল্লাহ যখন তাদের ঈমানের দিকে ডাকলেন, তারা তাঁর উপর ঈমান আনল, তাঁর আনুগত্য করল, তাঁর রাসূলের অনুসরণ করল। রাসূল আল্লাহর কাছ থেকে যা এনেছেন, তাতে তাঁকে সত্য বলে মেনে নিল। ইবন কাসীরের ব্যাখ্যাও কাছাকাছি। তারা আল্লাহ ও তাঁর রাসূলের আনুগত্য করেছে, তাঁর আদেশের কাছে মাথা নত করেছে, আর তাঁর দেওয়া খবর সত্য বলে মেনেছে, অতীতের খবরও, সামনে যা আসছে তার খবরও। বাগাভী বলেন অল্প কথায়: তারা রবের ডাকে সাড়া দিয়েছে আর তাঁর আনুগত্য করেছে।"
          },
          {
            "en": "Al-Qurtubi starts from the word. Istajaba, he says, means ajaba, to answer, and he supports it with a line of poetry in which a caller finds no one to answer him. What they answered, in his reading, is what Allah called them to: His oneness and the prophethoods. As-Sa'di describes the same answer from inside the person. Their hearts yielded to knowledge and faith, their limbs yielded to command and prohibition, and they came into agreement with their Lord in what He wants from them.",
            "bn": "কুরতুবী শুরু করেন শব্দটা থেকে। তাঁর মতে ইসতাজাবা আর আজাবা একই অর্থের, মানে সাড়া দেওয়া। এর সমর্থনে তিনি কবিতার একটি চরণ আনেন, যেখানে ডাকনেওয়ালা কোনো জবাবদাতা খুঁজে পায় না। তাঁর ব্যাখ্যায় তারা সাড়া দিয়েছে আল্লাহর সেই ডাকে, যা ছিল তাওহীদ আর নবুওয়াতের দিকে। সা'দী একই সাড়াকে দেখেন মানুষের ভেতর থেকে। তাদের অন্তর নত হয়েছে জ্ঞান ও ঈমানের কাছে, অঙ্গপ্রত্যঙ্গ নত হয়েছে আদেশ ও নিষেধের কাছে। ফলে রব তাদের কাছে যা চান, তাতে তারা রবের সঙ্গে একমত হয়ে গেছে।"
          },
          {
            "en": "The second group is defined by the same call, refused. At-Tabari: they did not answer Allah when He called them to His oneness and to affirming His lordship, did not obey Him in what He commanded, and did not follow His Messenger. Al-Qurtubi: they did not answer the call to faith in Him. As-Sa'di adds when the refusal came: after He had struck the parables for them and made the truth plain to them. Their state, he says, is the state that is not good.",
            "bn": "দ্বিতীয় দলের পরিচয়ও সেই একই ডাক দিয়ে, তবে প্রত্যাখ্যাত ডাক। তাবারীর ভাষায়, আল্লাহ যখন তাদের তাওহীদের দিকে আর তাঁর রুবূবিয়্যাত মেনে নেওয়ার দিকে ডাকলেন, তারা সাড়া দেয়নি। তাঁর আদেশ মানেনি, তাঁর রাসূলের অনুসরণও করেনি। কুরতুবীর ভাষায়, তারা তাঁর উপর ঈমান আনার ডাকে সাড়া দেয়নি। সা'দী জুড়ে দেন প্রত্যাখ্যানটা কখন ঘটেছে: আল্লাহ তাদের জন্য দৃষ্টান্ত দেওয়ার আর সত্য স্পষ্ট করে দেওয়ার পরে। তাঁর মতে তাদের অবস্থা এমন, যা ভালো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Husna, Read Three Ways",
          "bn": "আল-হুসনার তিন রকম পাঠ"
        },
        "p": [
          {
            "en": "Al-husna, the best, stands without a noun, and several commentators fetched here supply a single word for it. At-Tabari says plainly that al-husna is Paradise, and gives a report from Qatada with the same gloss. Al-Baghawi writes the word and nothing more: Paradise. Al-Muyassar sets the two outcomes side by side: Paradise for the believers who obeyed Allah and His Messenger, and the Fire for those who did not obey Him and disbelieved.",
            "bn": "আল-হুসনা মানে সর্বোত্তম, কিন্তু কিসের সর্বোত্তম, আয়াত তা বলেনি। এখানে দেখা কয়েকজন তাফসীরকার একটিমাত্র শব্দে ফাঁকটা পূরণ করেন। তাবারী সোজাসুজি বলেন, আল-হুসনা হলো জান্নাত, আর কাতাদা থেকে একই ব্যাখ্যার একটি বর্ণনাও আনেন। বাগাভী শুধু শব্দটাই লেখেন: জান্নাত। মুয়াসসার দুটি পরিণতি পাশাপাশি রাখে। যে মুমিনরা আল্লাহ ও তাঁর রাসূলের আনুগত্য করেছে, তাদের জন্য জান্নাত। আর যারা আনুগত্য করেনি, কুফরি করেছে, তাদের জন্য আগুন।"
          },
          {
            "en": "Others keep the word wider. Ibn Kathir takes it as the good reward, and supports this from two places where the same word names a recompense: the words of Dhul-Qarnayn in 18:87 and 18:88, that whoever believes and does good will have al-husna as reward, and 10:26, for those who did good is al-husna and more besides. Al-Qurtubi says it is called al-husna because it is at the very limit of goodness, then records a further view under 'it is said': victory in this world and lasting bliss tomorrow.",
            "bn": "অন্যরা শব্দটাকে আরও প্রশস্ত রাখেন। ইবন কাসীর একে উত্তম প্রতিদান হিসেবে নেন। সমর্থনে আনেন এমন দুটি জায়গা, যেখানে একই শব্দ প্রতিদান বোঝায়। একটি ১৮:৮৭ ও ১৮:৮৮ আয়াতে যুলকারনাইনের কথা: যে ঈমান আনে আর সৎকাজ করে, তার প্রতিদান আল-হুসনা। অন্যটি ১০:২৬ আয়াত: যারা ভালো কাজ করেছে তাদের জন্য আল-হুসনা, তার উপর আরও বেশি। কুরতুবী বলেন, এর নাম আল-হুসনা কারণ তা সৌন্দর্য ও কল্যাণের শেষ সীমায়। এরপর 'বলা হয়' কথাটি দিয়ে আরেকটি মত আনেন: দুনিয়াতে বিজয়, আর আগামীতে স্থায়ী নিয়ামত।"
          },
          {
            "en": "As-Sa'di reads al-husna as the good state and the good reward together. Theirs, he says, are the noblest of qualities and the finest of merits, and of reward, both hastened and deferred, what no eye has seen, no ear has heard, and has never occurred to a human heart. The readings differ in reach, from Paradise alone to a good begun in this life and completed in the next, and none of the texts fetched here rejects the others.",
            "bn": "সা'দী আল-হুসনাকে পড়েন উত্তম অবস্থা আর উত্তম প্রতিদান, দুটো একসঙ্গে। তাঁর ভাষায়, তাদের জন্য আছে সবচেয়ে মহৎ গুণ আর সবচেয়ে উত্তম মর্যাদা। প্রতিদানও আছে, দুনিয়াতে নগদ আর আখিরাতে বাকি: এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের অন্তরে কখনো কল্পনাও আসেনি। পাঠগুলোর পার্থক্য পরিধিতে: শুধু জান্নাত থেকে শুরু করে এমন কল্যাণ পর্যন্ত, যা এ জীবনে শুরু হয়ে পরের জীবনে পূর্ণ হয়। এখানে দেখা কোনো তাফসীর অন্য মতগুলো বাতিল করে না।"
          },
          {
            "en": "As-Sa'di names no source for that phrase. It matches the wording of a hadith that al-Bukhari placed in his Sahih (3244), from Abu Hurayrah (RA), and the reflection on 4:67 quotes it whole. In brief, the Prophet ﷺ relays from Allah that what He has prepared for His righteous servants lies beyond anything people have seen, heard or imagined. Listeners are then invited to recite 32:17, on the joy kept hidden for them. The narration ties itself to 32:17, not to this verse; as-Sa'di borrows its words.",
            "bn": "সা'দী বাক্যটির কোনো সূত্র উল্লেখ করেননি। এটি মেলে একটি হাদীসের ভাষার সঙ্গে, যা বুখারী তাঁর সহীহ গ্রন্থে (৩২৪৪) আবু হুরায়রা (রাঃ) থেকে এনেছেন। ৪:৬৭ আয়াতের আলোচনায় তা পুরোটা উদ্ধৃত হয়েছে। সংক্ষেপে, নবী ﷺ আল্লাহর পক্ষ থেকে জানান, নেক বান্দাদের জন্য তিনি যা প্রস্তুত রেখেছেন, তা মানুষের সব দেখা, শোনা আর কল্পনার বাইরে। এরপর শ্রোতাদের ৩২:১৭ আয়াত পড়তে বলা হয়, যেখানে তাদের জন্য লুকিয়ে রাখা আনন্দের কথা আছে। বর্ণনাটি নিজেকে জুড়েছে ৩২:১৭ আয়াতের সঙ্গে, এ আয়াতের সঙ্গে নয়। সা'দী শুধু এর ভাষাটুকু ধার করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Earth and as Much Again",
          "bn": "পৃথিবী, সঙ্গে আরও ততটা"
        },
        "p": [
          {
            "en": "Law anna lahum ma fi l-ardi jami'an wa-mithlahu ma'ahu la-ftadaw bih: if they had all that is in the earth and its like with it, they would ransom themselves with it. At-Tabari reads the condition at full stretch. Suppose everything in the earth were theirs as property, and as much again, and suppose such a thing were then accepted from them in exchange for the punishment Allah has prepared for them in Hell: they would hand it all over to ransom themselves from it.",
            "bn": "লাও আন্না লাহুম মা ফিল আরদি জামীআন ওয়া মিসলাহু মাআহু লাফতাদাও বিহী: পৃথিবীতে যা কিছু আছে সব যদি তাদের হতো, সঙ্গে আরও ততটা, তবে নিজেদের ছাড়িয়ে নিতে তারা সবই দিয়ে দিত। তাবারী শর্তটাকে টেনে নেন শেষ সীমা পর্যন্ত। ধরা যাক, পৃথিবীর সবকিছু তাদের মালিকানায়, সঙ্গে আরও ততটা। ধরা যাক, জাহান্নামে আল্লাহ তাদের জন্য যে শাস্তি প্রস্তুত রেখেছেন, তার বদলে এসব তাদের কাছ থেকে কবুলও করা হলো। তাহলে সেই শাস্তি থেকে নিজেদের ছাড়াতে তারা সবটাই তুলে দিত।"
          },
          {
            "en": "Ibn Kathir places the offer in the Hereafter and pictures it as the earth's fill of gold and its like with it. It would not be accepted, he says, because on the Day of Resurrection Allah accepts from them neither exchange nor compensation. Al-Muyassar and al-Baghawi also set the offer on that Day, as a ransom from Allah's punishment and from the Fire. As-Sa'di lists gold, silver and the rest, says it would not be accepted, and asks: how could they ever have it?",
            "bn": "ইবন কাসীর প্রস্তাবটিকে রাখেন আখিরাতে, আর তার ছবি আঁকেন এভাবে: পৃথিবী ভরা সোনা, সঙ্গে আরও ততটা। তাঁর কথায়, তা কবুল হতো না, কারণ কিয়ামতের দিন আল্লাহ তাদের কাছ থেকে কোনো বিনিময় বা ক্ষতিপূরণ গ্রহণ করবেন না। মুয়াসসার আর বাগাভীও প্রস্তাবটিকে রাখেন সেই দিনে, আল্লাহর শাস্তি আর আগুন থেকে মুক্তিপণ হিসেবে। সা'দী সোনা, রুপা আর বাকি সবকিছুর কথা বলেন, জানান যে তা কবুল হবে না, তারপর প্রশ্ন করেন: আর এসব তারা পাবেই বা কোথায়?"
          },
          {
            "en": "Al-Qurtubi takes all that is in the earth as wealth, and points to its counterpart in Al 'Imran: 3:91, where the earth's fill of gold will not be accepted from any who disbelieved and died disbelieving, even if offered as ransom. Read together, the two verses close the door from both sides: here the ransom is more than anyone could own, and there it is refused even if offered.",
            "bn": "কুরতুবী 'পৃথিবীতে যা কিছু আছে' বলতে সম্পদ বোঝেন, আর আলে ইমরানে এর সমান্তরাল আয়াত দেখিয়ে দেন: ৩:৯১, যেখানে কুফরি করে কাফির অবস্থায় মারা গেছে এমন কারও কাছ থেকে পৃথিবী ভরা সোনাও কবুল হবে না, মুক্তিপণ হিসেবে দিলেও না। দুটি আয়াত একসঙ্গে পড়লে দরজাটা দুই দিক থেকেই বন্ধ। এখানে মুক্তিপণ এত বড় যে কারও পক্ষে তার মালিক হওয়া সম্ভব নয়। সেখানে দিলেও তা ফিরিয়ে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Forgiven, Nothing Missed",
          "bn": "কিছুই মাফ নয়, কিছুই বাদ নয়"
        },
        "p": [
          {
            "en": "Ula'ika lahum su'u l-hisab: those will have the worst of reckonings. At-Tabari explains it as Allah taking them to account for all their sins, forgiving them none of it and punishing them for all of it. He gives two reports, both through Farqad as-Sabakhi. In the first, Shahr ibn Hawshab told them that the worst reckoning is that nothing of theirs is overlooked. In the second, Ibrahim an-Nakha'i asked Farqad whether he knew what it was, and when he said no, answered: a man is reckoned for the whole of his sin, and none of it is forgiven.",
            "bn": "উলাইকা লাহুম সূউল হিসাব: তাদের জন্য সবচেয়ে মন্দ হিসাব। তাবারী ব্যাখ্যা করেন, আল্লাহ তাদের সব গুনাহর হিসাব নেবেন, তার কোনোটাই মাফ করবেন না, বরং সবগুলোর জন্য শাস্তি দেবেন। এর সমর্থনে তিনি দুটি বর্ণনা আনেন, দুটোই ফারকাদ সাবাখীর সূত্রে। প্রথমটিতে শাহর ইবন হাওশাব তাদের বলেন, মন্দ হিসাব মানে তাদের কোনো কিছুই ছাড় দেওয়া হবে না। দ্বিতীয়টিতে ইবরাহীম নাখঈ ফারকাদকে জিজ্ঞেস করেন, মন্দ হিসাব কী, তা কি তুমি জানো? ফারকাদ বললেন, না। ইবরাহীম বললেন: মানুষের পুরো গুনাহর হিসাব নেওয়া হবে, তার কিছুই মাফ হবে না।"
          },
          {
            "en": "Al-Baghawi relays an-Nakha'i's answer in the same words. Al-Qurtubi relays it too, but his copy ends differently: nothing of it goes missing, rather than nothing of it is forgiven. Before it he gives his own gloss, which looks at both pans of the scale: no good deed of theirs is accepted, and no bad deed of theirs is passed over. Al-Muyassar says they are called to account for every evil deed they sent ahead.",
            "bn": "বাগাভী নাখঈর উত্তরটি একই শব্দে উদ্ধৃত করেন। কুরতুবীও তা আনেন, তবে তাঁর বর্ণনার শেষটা আলাদা: কিছুই মাফ হবে না, এর বদলে আছে কিছুই বাদ পড়বে না। তার আগে তিনি নিজের ব্যাখ্যা দেন, যা দাঁড়িপাল্লার দুই দিকই দেখে। তাদের কোনো নেক আমল কবুল হবে না, আর কোনো মন্দ কাজ ছাড় পাবে না। মুয়াসসার বলে, তারা আগে যত মন্দ কাজ পাঠিয়েছে, প্রতিটির হিসাব তাদের দিতে হবে।"
          },
          {
            "en": "As-Sa'di widens the account to what was left undone. It reaches every evil deed they sent ahead and every right of Allah and of His servants that they let go to waste, all of it written against them, and he cites 18:49, where they cry out at a book that leaves nothing small or great uncounted. Ibn Kathir's gloss is the most minute: they are examined over the naqir and the qitmir, the great and the trivial. He then adds a sentence without naming its source: whoever is closely examined in the reckoning is punished.",
            "bn": "সা'দী হিসাবকে টেনে নেন সেই সব কাজ পর্যন্ত, যা করা হয়নি। তারা আগে যত মন্দ কাজ পাঠিয়েছে, আর আল্লাহর হক ও তাঁর বান্দাদের হক যা নষ্ট করেছে, সবই হিসাবে আসবে। সবকিছু তাদের বিরুদ্ধে লিখে রাখা হয়েছে। তিনি ১৮:৪৯ আয়াত উদ্ধৃত করেন, যেখানে তারা এমন এক কিতাব দেখে আর্তনাদ করে, যা ছোট-বড় কিছুই না গুনে ছাড়েনি। ইবন কাসীরের ব্যাখ্যা সবচেয়ে সূক্ষ্ম: নাকীর আর কিতমীর, বড় আর তুচ্ছ, সবকিছু নিয়ে তাদের খুঁটিয়ে জেরা করা হবে। এরপর তিনি সূত্রের নাম না নিয়ে একটি বাক্য যোগ করেন: যার হিসাব খুঁটিয়ে জেরা করা হয়, তাকে শাস্তি পেতেই হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Presented, or Closely Questioned",
          "bn": "শুধু পেশ, নাকি খুঁটিয়ে জেরা"
        },
        "p": [
          {
            "en": "That added sentence is the wording of a hadith al-Bukhari placed in his Sahih: Narrated Ibn Abi Mulaika: `Aisha said, \"The Prophet (ﷺ) said, 'Anybody whose account (record) is questioned will surely be punished.' I said, 'Doesn't Allah say: 'He surely will receive an easy reckoning?' (84.8) The Prophet (ﷺ) replied. 'This means only the presentation of the account.\"' (Sahih al-Bukhari 6536). Ibn Kathir uses only the Prophet's first sentence, and names no collection for it.",
            "bn": "যোগ করা বাক্যটি একটি হাদীসের ভাষা, যা বুখারী তাঁর সহীহ গ্রন্থে এনেছেন। ইবন আবী মুলাইকা থেকে বর্ণিত, আয়েশা (রাঃ) বলেন, নবী ﷺ বলেছেন: 'যার হিসাব খুঁটিয়ে জেরা করা হবে, তাকে অবশ্যই শাস্তি দেওয়া হবে।' আমি বললাম, 'আল্লাহ কি বলেননি: তার হিসাব নেওয়া হবে সহজ হিসাব (৮৪.৮)?' নবী ﷺ উত্তর দিলেন, 'এর মানে কেবল আমলনামা পেশ করা।' (আমাদের অনুবাদ) (বুখারী ৬৫৩৬)। ইবন কাসীর এর থেকে শুধু নবী ﷺ-এর প্রথম বাক্যটি নিয়েছেন, আর কোনো হাদীসগ্রন্থের নাম বলেননি।"
          },
          {
            "en": "The hadith speaks of the reckoning in general and is not attached to this verse; Ibn Kathir is the one who joins them, and no tafsir fetched for 13:18 attaches a sound hadith to the verse itself. Its distinction still sheds light here. There is a reckoning that is only the presentation of a record, and a reckoning that questions every item, and the second ends in punishment. Three verses later, 13:21 describes the people of understanding as those who fear su'a l-hisab, this same worst reckoning, while fearing it can still change something.",
            "bn": "হাদীসটি সাধারণভাবে হিসাবের কথা বলে, এ আয়াতের সঙ্গে যুক্ত নয়। দুটিকে জুড়েছেন ইবন কাসীর নিজে। ১৩:১৮ আয়াতের জন্য দেখা কোনো তাফসীর আয়াতটির সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করে না। তবু হাদীসের পার্থক্যটা এখানে আলো ফেলে। এক রকম হিসাব কেবল আমলনামা পেশ করা। আরেক রকম হিসাবে প্রতিটি বিষয় ধরে জেরা হয়, আর তার শেষ শাস্তিতে। তিনটি আয়াত পরে ১৩:২১ আয়াত বুদ্ধিমানদের পরিচয় দেয় এভাবে: তারা সূউল হিসাবকে ভয় করে, এই একই মন্দ হিসাবকে, যখন সে ভয় এখনো কিছু বদলাতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bed Spread by Its Sleepers",
          "bn": "নিজের হাতে পাতা বিছানা"
        },
        "p": [
          {
            "en": "Wa-ma'wahum jahannamu wa-bi'sa l-mihad: and their refuge is Hell, and wretched is the resting place. At-Tabari explains ma'wa as the dwelling they will live in on the Day of Resurrection, and mihad as bedding, the spread laid under a sleeper: wretched is that bed, Hell, which is their refuge on that Day. Al-Qurtubi glosses ma'wa as their dwelling and their place of staying. Al-Muyassar joins the two words: their dwelling and abode is Hell, and it will be a bed for them.",
            "bn": "ওয়া মা'ওয়াহুম জাহান্নামু ওয়া বি'সাল মিহাদ: আর তাদের আশ্রয় জাহান্নাম, আর তা কতই না নিকৃষ্ট বিছানা। তাবারী মা'ওয়া বলতে বোঝান সেই নিবাস, যেখানে কিয়ামতের দিন তারা থাকবে। আর মিহাদ মানে শয্যা, ঘুমন্ত মানুষের নিচে পাতা বিছানা। কত নিকৃষ্ট সেই বিছানা, জাহান্নাম, যা সেদিন তাদের আশ্রয়। কুরতুবী মা'ওয়ার অর্থ করেন তাদের নিবাস আর অবস্থানের জায়গা। মুয়াসসার দুটি শব্দকে এক করে বলে: তাদের নিবাস ও ঠিকানা জাহান্নাম, আর সেটাই হবে তাদের বিছানা।"
          },
          {
            "en": "Al-Qurtubi and al-Muyassar add a detail that turns the image back on its owners: it is the bed they spread for themselves. Al-Baghawi words it as wretched is what has been spread for them. As-Sa'di describes Hell as gathering every punishment: severe hunger, aching thirst, scorching fire, zaqqum, zamharir and dari', and every kind Allah has mentioned. Ma'wa and mihad are words of shelter and rest; here they name the opposite.",
            "bn": "কুরতুবী আর মুয়াসসার একটি কথা যোগ করেন, যা ছবিটাকে তার মালিকদের দিকেই ফিরিয়ে দেয়: এটা সেই বিছানা, যা তারা নিজেরাই নিজেদের জন্য পেতেছে। বাগাভীর ভাষায়, কতই না নিকৃষ্ট যা তাদের জন্য পাতা হয়েছে। সা'দী জাহান্নামের বর্ণনা দেন সব শাস্তির সমষ্টি হিসেবে: তীব্র ক্ষুধা, যন্ত্রণাদায়ক তৃষ্ণা, জ্বলন্ত আগুন, যাক্কুম, যামহারীর, দারী, আর আল্লাহ যত রকম শাস্তির কথা বলেছেন সবই। মা'ওয়া আর মিহাদ আসলে আশ্রয় আর বিশ্রামের শব্দ। এখানে তারা বোঝায় ঠিক উল্টোটা।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering While Answering Counts",
          "bn": "মূল্য থাকতেই সাড়া"
        },
        "p": [
          {
            "en": "The verse describes, in Allah's speech, the end of those who did not answer their Lord, and the commentators place the ransom, the reckoning and the refuge on the Day of Resurrection. It describes what the text describes and licenses nothing against any living person or community. It names no individual, and it hands no reader the reckoning to carry out on anyone. The verse after it, 13:19, sets the person who knows against the person who is blind, and 13:20 begins naming those who take heed.",
            "bn": "আয়াতটি আল্লাহর বাণীতে বর্ণনা করে তাদের পরিণতি, যারা রবের ডাকে সাড়া দেয়নি। আর তাফসীরকারেরা মুক্তিপণ, হিসাব আর আশ্রয়, সবই রাখেন কিয়ামতের দিনে। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আয়াত কারও নাম নেয়নি, আর কোনো পাঠকের হাতে কারও হিসাব নেওয়ার ভারও তুলে দেয়নি। এর পরের আয়াত ১৩:১৯ যে জানে আর যে অন্ধ, এ দুজনকে মুখোমুখি দাঁড় করায়। আর ১৩:২০ থেকে শুরু হয় উপদেশ গ্রহণকারীদের পরিচয়।"
          },
          {
            "en": "The verse spends one word on the first group and four clauses on the second: the best, set against a ransom refused, a reckoning that lets nothing slip, a refuge and a bed. What the refusers would pay on that Day is the earth and as much again, and it buys nothing. What the answer asks of a person now is smaller and nearer: in at-Tabari's words, faith, obedience and following the Messenger; in as-Sa'di's, a heart that yields and limbs that follow. The verse leaves that answer to be given while it still counts.",
            "bn": "প্রথম দলের জন্য আয়াত খরচ করেছে একটিমাত্র শব্দ, আর দ্বিতীয় দলের জন্য চারটি বাক্যাংশ। এক দিকে সর্বোত্তম প্রতিদান। অন্য দিকে ফিরিয়ে দেওয়া মুক্তিপণ, এমন হিসাব যাতে কিছুই ছাড় পায় না, এক আশ্রয় আর এক বিছানা। প্রত্যাখ্যানকারীরা সেদিন দিতে চাইবে পৃথিবী আর তার সমান আরও, অথচ তাতে কিছুই কেনা যাবে না। সাড়া আজ মানুষের কাছে যা চায়, তা এর চেয়ে ছোট, আর হাতের কাছেই। তাবারীর ভাষায় ঈমান, আনুগত্য আর রাসূলের অনুসরণ। সা'দীর ভাষায় নত হওয়া অন্তর আর মেনে চলা অঙ্গপ্রত্যঙ্গ। আয়াত সেই সাড়া দেওয়ার কাজটা রেখে দিয়েছে এখনকার জন্য, যতক্ষণ তার মূল্য আছে।"
          }
        ]
      }
    ]
  },
  "13:20": {
    "sections": [
      {
        "h": {
          "en": "Who Takes Heed, Named",
          "bn": "যারা উপদেশ নেয়, তাদের পরিচয়"
        },
        "p": [
          {
            "en": "Verse 13:19 set the one who knows that the revelation is the truth beside one who is blind, and closed: innama yatadhakkaru ulu al-albab, only people of understanding take heed. Verse 13:20 opens with alladhina, those who, and so begins to describe them. Al-Qurtubi states the link directly: this is from the description of the people of understanding, meaning that only those of understanding who fulfil Allah's covenant take heed. At-Tabari reads it the same way, and al-Muyassar runs the two verses together as one sentence.",
            "bn": "১৩:১৯ আয়াত দুজনকে পাশাপাশি দাঁড় করিয়েছিল: একজন জানে নাজিল হওয়া বাণী সত্য, আরেকজন অন্ধ। তারপর আয়াতটি শেষ হয়েছিল এ কথায়: ইন্নামা ইয়াতাযাক্কারু উলুল আলবাব, উপদেশ নেয় কেবল বুদ্ধিমানেরা। ১৩:২০ আয়াত শুরু হয় আল্লাযীনা দিয়ে, অর্থাৎ যারা। এখান থেকেই তাদের বর্ণনা শুরু। কুরতুবী সংযোগটা সরাসরি বলে দেন: এটা বুদ্ধিমানদেরই গুণের বর্ণনা, মানে উপদেশ নেয় সেই বুদ্ধিমানেরা যারা আল্লাহর অঙ্গীকার পূরণ করে। তাবারীও একইভাবে পড়েন, আর মুয়াসসার দুটি আয়াতকে এক বাক্যে গেঁথে দেয়।"
          },
          {
            "en": "Qatada, in the report at-Tabari gives with its chain, puts the connection in a phrase: Allah said that only people of understanding take heed, then He made clear who they are. As-Sa'di frames it as an answer to a reader's question: if you ask what they are like, you will find no better description than Allah's own. Ibn Kathir's abridged commentary reads 13:20 to 13:24 as one passage, the qualities that lead to the good final home. The list continues through 13:21 and 13:22; this page stays with its first two traits.",
            "bn": "তাবারী সনদসহ কাতাদার যে বর্ণনা আনেন, তাতে সংযোগটা এক কথায় ধরা আছে: আল্লাহ বললেন উপদেশ নেয় কেবল বুদ্ধিমানেরা, তারপর স্পষ্ট করে দিলেন তারা কারা। সা'দী বিষয়টা সাজান পাঠকের প্রশ্নের জবাব হিসেবে। আপনি যদি জানতে চান তারা কেমন, তবে আল্লাহর নিজের বর্ণনার চেয়ে সুন্দর বর্ণনা আর পাবেন না। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ১৩:২০ থেকে ১৩:২৪ পর্যন্ত একটি টানা অংশ হিসেবে পড়ে, যেখানে সেসব গুণের কথা আছে যা উত্তম শেষ ঠিকানায় পৌঁছে দেয়। তালিকাটা ১৩:২১ ও ১৩:২২ পর্যন্ত চলে গেছে। এ লেখা থাকবে তার প্রথম দুটি গুণ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Command Counted as Covenant",
          "bn": "প্রতিটি আদেশই অঙ্গীকার"
        },
        "p": [
          {
            "en": "Yufuna bi-'ahdi Allah: they fulfil the covenant of Allah. Al-Qurtubi calls al-'ahd here a generic noun, so it means all of Allah's covenants, and he says what they are: His commands and prohibitions, which He enjoined on His servants. The phrase therefore takes in holding to every obligation and keeping away from every sin. Al-Baghawi reads it as what Allah commanded and made binding on them, which they do not go against. Al-Muyassar has the covenant He commanded them with, and at-Tabari glosses the covenant as Allah's charge, the wasiyya He laid on them.",
            "bn": "ইউফূনা বি-আহদিল্লাহ: তারা আল্লাহর অঙ্গীকার পূরণ করে। কুরতুবীর মতে এখানে আহদ শব্দটি জাতিবাচক, তাই এর অর্থ আল্লাহর সব অঙ্গীকার। সেগুলো কী, তাও তিনি বলে দেন: তাঁর আদেশ ও নিষেধ, যা তিনি বান্দাদের উপর ন্যস্ত করেছেন। তাই কথাটার ভেতরে চলে আসে সব ফরজ আঁকড়ে থাকা আর সব গুনাহ থেকে দূরে থাকা। বাগাভী পড়েন এভাবে: আল্লাহ যা আদেশ করেছেন ও তাদের উপর ফরজ করেছেন, তারা তার বিরোধিতা করে না। মুয়াসসারের ভাষায়, সেই অঙ্গীকার যার আদেশ তিনি তাদের দিয়েছেন। আর তাবারী অঙ্গীকারের ব্যাখ্যা দেন ওসিয়ত শব্দে, অর্থাৎ আল্লাহ তাদের যে দায়িত্ব বুঝিয়ে দিয়েছেন।"
          },
          {
            "en": "As-Sa'di finds two directions in the one phrase: the covenant Allah entrusted to them, and the one He made them pledge, namely to carry out His rights complete and unstinted. Then he defines the verb. To fulfil those rights is to give them their full due, bringing them to completion and putting sincerity, nush, into them. Fulfilment on his reading is not a minimum met but a task finished well. He ends with the stakes: a servant is not counted among the people of understanding, who have the great reward, except by discharging these in full, without breaking them or cutting them short.",
            "bn": "সা'দী একই কথার ভেতরে দুটি দিক দেখেন। এক, আল্লাহ তাদের হাতে যে অঙ্গীকার সঁপে দিয়েছেন। দুই, যে অঙ্গীকার তিনি তাদের কাছ থেকে নিয়েছেন: তাঁর হকগুলো পুরোপুরি, কোনো কমতি ছাড়া আদায় করা। তারপর তিনি ক্রিয়াটির সংজ্ঞা দেন। হক পূরণ করা মানে তার পূর্ণ প্রাপ্য বুঝিয়ে দেওয়া, কাজটা শেষ পর্যন্ত পৌঁছে দেওয়া, আর তাতে আন্তরিকতা বা নুসহ ঢেলে দেওয়া। তাঁর পাঠে পূরণ করা মানে কোনোমতে ন্যূনতম সারা নয়, বরং কাজটা যত্ন করে সম্পন্ন করা। শেষে তিনি ঝুঁকিটাও বলে দেন: এগুলো পুরোপুরি আদায় না করলে, না ভেঙে আর কম না করে, কোনো বান্দা সেই বুদ্ধিমানদের দলে গণ্য হয় না যাদের জন্য আছে মহা প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pledge: Every One, or One",
          "bn": "মীসাক: সব প্রতিশ্রুতি, নাকি একটি"
        },
        "p": [
          {
            "en": "Wa-la yanqudūna al-mithaq: and they do not break the pledge. Al-Qurtubi gives two possibilities. The word may mean pledges as a kind, so that whenever they bind themselves to a covenant in obedience to Allah, they do not undo it. Or it may point to one pledge in particular, the one Allah took from His servants when He brought them out from the loins of their father Adam. Al-Baghawi records that second reading as a further view, introduced with qila, it is said: the covenant He took from the offspring of Adam (AS) when He drew them from his loins.",
            "bn": "ওয়া লা ইয়ানকুদূনাল মীসাক: আর তারা প্রতিশ্রুতি ভঙ্গ করে না। কুরতুবী দুটি সম্ভাবনার কথা বলেন। শব্দটি প্রতিশ্রুতির পুরো জাতকে বোঝাতে পারে। তখন অর্থ হবে, আল্লাহর আনুগত্যে তারা যখনই কোনো অঙ্গীকারে নিজেদের বাঁধে, তা আর খুলে ফেলে না। আবার শব্দটি নির্দিষ্ট একটি প্রতিশ্রুতির দিকেও ইঙ্গিত করতে পারে: যে প্রতিশ্রুতি আল্লাহ বান্দাদের কাছ থেকে নিয়েছিলেন, যখন তাদের পিতা আদম (আঃ)-এর পিঠ থেকে তাদের বের করে এনেছিলেন। বাগাভী দ্বিতীয় পাঠটিকে আরেকটি মত হিসেবে আনেন, 'বলা হয়' শব্দে শুরু করে: আদম (আঃ)-এর বংশধরদের তাঁর পিঠ থেকে বের করার সময় নেওয়া অঙ্গীকার।"
          },
          {
            "en": "Al-Qurtubi also cites al-Qaffal, for whom the pledge is what was set in human minds of the proofs of tawhid and of prophethood. That makes three readings: every pledge a person makes, the pledge of that first gathering, and the evidence built into reason itself. At-Tabari keeps to the plain sense: they do not go against the covenant they made with Allah by acting other than He commanded and turning to what He forbade. Al-Muyassar calls the mithaq al-'ahd al-mu'akkad, the pledge made firm, which they made with Allah and do not break.",
            "bn": "কুরতুবী কাফফালের মতও আনেন। তাঁর কাছে মীসাক হলো তাওহীদ ও নবুওয়তের প্রমাণ, যা মানুষের বুদ্ধির ভেতরে গেঁথে দেওয়া হয়েছে। তাহলে পাঠ দাঁড়াল তিনটি। মানুষের দেওয়া প্রতিটি প্রতিশ্রুতি, সেই প্রথম সমাবেশের প্রতিশ্রুতি, আর বুদ্ধির ভেতরে বসানো প্রমাণ। তাবারী থাকেন সরল অর্থে: আল্লাহর সঙ্গে তারা যে অঙ্গীকার করেছে, তার উল্টো পথে তারা যায় না। মানে আল্লাহ যা আদেশ করেছেন তার বাইরে কিছু করে না, আর যা নিষেধ করেছেন তার দিকে ঝোঁকে না। মুয়াসসার মীসাককে বলে আল-আহদুল মুআক্কাদ, অর্থাৎ পাকা করা অঙ্গীকার, যা তারা আল্লাহর সঙ্গে করেছে এবং ভাঙে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Clause Holds Alast",
          "bn": "আলাসতুর অঙ্গীকার কোন অংশে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an files that first covenant under the other clause. On 'ahd Allah it says the phrase covers all the promises Allah took from His servants, and the very first was the covenant taken before an assembly of all spirits: alastu bi-rabbikum, Am I not your Lord? to which everyone answered bala, yes. The words are in 7:172. It then adds the pledges about obeying Allah's injunctions, doing assigned duties and keeping away from what He forbade, which are mentioned in different verses of the Qur'an.",
            "bn": "মাআরিফুল কুরআন সেই প্রথম অঙ্গীকারকে রাখে অন্য অংশে। আহদুল্লাহর আলোচনায় সে বলে, আল্লাহ বান্দাদের কাছ থেকে যত প্রতিশ্রুতি নিয়েছেন সবই এর মধ্যে পড়ে। আর তার প্রথমটি নেওয়া হয়েছিল সব রূহের এক সমাবেশে: আলাসতু বিরাব্বিকুম, আমি কি তোমাদের রব নই? সবাই জবাব দিয়েছিল বালা, অবশ্যই। কথাগুলো আছে ৭:১৭২ আয়াতে। এরপর সে যোগ করে আরও কিছু অঙ্গীকারের কথা: আল্লাহর বিধান মানা, নির্ধারিত দায়িত্ব পালন করা, আর তিনি যা নিষেধ করেছেন তা থেকে বিরত থাকা। কুরআনের বিভিন্ন আয়াতে এসবের উল্লেখ আছে।"
          },
          {
            "en": "For the second clause Ma'arif widens the circle. It includes all covenants: the pledges between Allah and His servants already named, the pledges a religious community gives its prophet, and the contracts and pacts one person makes with another. As-Sa'di goes the same way, calling not breaking the pledge part of fulfilling the covenant in full: into it enter every pledge, covenant, oath and vow that people contract. So the commentators file 7:172 in different places, al-Qurtubi and al-Baghawi as one possible sense of al-mithaq, Ma'arif as the first item of Allah's covenant. Both keep it within the verse.",
            "bn": "দ্বিতীয় অংশে মাআরিফুল কুরআন পরিধিটা বাড়িয়ে দেয়। এর মধ্যে আসে সব অঙ্গীকার: আল্লাহ ও বান্দার মধ্যকার যে অঙ্গীকারের কথা আগেই এসেছে, কোনো উম্মত তার নবীকে যে প্রতিশ্রুতি দেয়, আর একজন মানুষ আরেকজনের সঙ্গে যে চুক্তি ও সন্ধি করে। সা'দীও একই পথে যান। তাঁর মতে প্রতিশ্রুতি না ভাঙা অঙ্গীকার পুরোপুরি পূরণেরই অংশ, আর এর ভেতরে ঢোকে মানুষের করা সব প্রতিশ্রুতি, চুক্তি, কসম ও মানত। তাহলে ৭:১৭২ আয়াতের অঙ্গীকারকে তাফসীরকারেরা রাখেন ভিন্ন ভিন্ন জায়গায়। কুরতুবী ও বাগাভীর কাছে এটা মীসাকের একটি সম্ভাব্য অর্থ, মাআরিফুল কুরআনের কাছে আল্লাহর অঙ্গীকারের প্রথম দফা। দুই পক্ষই অবশ্য একে এ আয়াতের ভেতরেই রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Warned in Twenty-Odd Places",
          "bn": "বিশের বেশি জায়গায় সতর্কবাণী"
        },
        "p": [
          {
            "en": "Qatada, in at-Tabari's report, draws a charge straight from the verse: keep the covenant and do not break this pledge, for Allah has forbidden it and warned against it in the strongest terms, mentioning it in some twenty-odd places, as counsel to you, a warning given in advance, and a proof against you. Al-Qurtubi relays the same count from Qatada, some twenty-odd verses. Qatada then closes: a matter becomes great through what Allah made great in it, among people of understanding and reason, so treat as great what Allah has made great.",
            "bn": "তাবারীর বর্ণনায় কাতাদা আয়াত থেকে সরাসরি একটি নির্দেশ বের করেন: অঙ্গীকার পূরণ করো, এই প্রতিশ্রুতি ভেঙো না। আল্লাহ এটা নিষেধ করেছেন, কঠোরতম ভাষায় আগেভাগে সাবধান করেছেন, বিশের বেশি জায়গায় এর উল্লেখ করেছেন। এটা তোমাদের জন্য নসিহত, আগাম সতর্কবাণী, আর তোমাদের বিরুদ্ধে দলিল। কুরতুবীও কাতাদা থেকে একই সংখ্যা আনেন: বিশের বেশি আয়াত। তারপর কাতাদা শেষ করেন এভাবে: বোঝার ও বুদ্ধির অধিকারীদের কাছে কোনো বিষয় বড় হয় সেটুকু দিয়েই, যেটুকু দিয়ে আল্লাহ তাকে বড় করেছেন। কাজেই আল্লাহ যাকে বড় করেছেন, তোমরাও তাকে বড় জানো।"
          },
          {
            "en": "At-Tabari's report then adds a saying on trust and covenant that Qatada says the Prophet ﷺ used in his sermons. Qatada introduces it with \"it was mentioned to us\", naming no one, so the report gives it no connected chain, and it is not confirmed here from a collection; it is noted and nothing is built on it. The surah itself supplies the contrast a few verses on. Verse 13:25 describes those who break Allah's covenant after its pledge, sever what He ordered joined and spread corruption, and 2:27 says the same of the fasiqin.",
            "bn": "তাবারীর বর্ণনায় এরপর আমানত ও অঙ্গীকার বিষয়ে একটি বাণী আসে, যা কাতাদার ভাষ্যমতে নবী ﷺ তাঁর খুতবায় বলতেন। কাতাদা কথাটা শুরু করেন 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে, কারও নাম নেন না। ফলে বর্ণনাটির কোনো অবিচ্ছিন্ন সনদ এখানে নেই, আর কোনো হাদীস সংকলন থেকেও এটা যাচাই করা যায়নি। তাই শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। বিপরীত ছবিটা সূরা নিজেই কয়েক আয়াত পরে দেখায়। ১৩:২৫ আয়াত বলে তাদের কথা, যারা পাকা প্রতিশ্রুতির পর আল্লাহর অঙ্গীকার ভাঙে, আল্লাহ যা জুড়ে রাখতে বলেছেন তা ছিন্ন করে, আর পৃথিবীতে বিপর্যয় ছড়ায়। ২:২৭ আয়াত ফাসিকদের সম্পর্কে একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hypocrite's Four Marks",
          "bn": "মুনাফিকের চার চিহ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir defines the people of this verse by their opposite. They are nothing like the hypocrites, he says, one of whom, when he makes a covenant, betrays it; when he disputes, he goes beyond all bounds; when he speaks, he lies; and when he is entrusted, he betrays the trust. He gives no reference there, but his four clauses match a hadith in Sahih al-Bukhari, number 34, narrated by 'Abdullah ibn 'Amr. It is a general narration about character and is not attached to this verse.",
            "bn": "ইবন কাসীর এ আয়াতের মানুষদের চেনান তাদের বিপরীত দিয়ে। তিনি বলেন, তারা মুনাফিকদের মতো নয়। মুনাফিক অঙ্গীকার করলে তা ভাঙে, বিবাদ করলে সীমা ছাড়িয়ে যায়, কথা বললে মিথ্যা বলে, আর আমানত পেলে খেয়ানত করে। সেখানে তিনি কোনো সূত্র দেন না, তবে তাঁর চারটি বাক্য সহীহ বুখারীর ৩৪ নম্বর হাদীসের সঙ্গে মিলে যায়, যা আবদুল্লাহ ইবন আমর (রাঃ) বর্ণনা করেছেন। হাদীসটি চরিত্র নিয়ে একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়।"
          },
          {
            "en": "In al-Bukhari's wording the Prophet ﷺ said: \"Whoever has the following four (characteristics) will be a pure hypocrite and whoever has one of the following four characteristics will have one characteristic of hypocrisy unless and until he gives it up. Whenever he is entrusted, he betrays. Whenever he speaks, he tells a lie. Whenever he makes a covenant, he proves treacherous. Whenever he quarrels, he behaves in a very imprudent, evil and insulting manner.\" It is a mirror to hold up to oneself. Neither it nor 13:25 licenses labelling any living person or community.",
            "bn": "বুখারীর ভাষায় নবী ﷺ বলেছেন: \"চারটি স্বভাব যার মধ্যে থাকে, সে খাঁটি মুনাফিক। আর যার মধ্যে এর একটি থাকে, তার মধ্যে নিফাকের একটি স্বভাব থেকে যায়, যতক্ষণ না সে তা ছেড়ে দেয়। আমানত রাখা হলে খেয়ানত করে, কথা বললে মিথ্যা বলে, অঙ্গীকার করলে ভঙ্গ করে, আর ঝগড়া করলে অশ্লীল আচরণ করে।\" হাদীসটি নিজের সামনে ধরার আয়না। এটা কিংবা ১৩:২৫ আয়াত, কোনোটাই আজকের কোনো জীবিত মানুষ বা সম্প্রদায়কে মুনাফিক তকমা দেওয়ার অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hands Stretched Out Three Times",
          "bn": "তিনবারের ডাকে বাড়ানো হাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi's second issue on this verse is a pledge given in person. He cites it from Abu Dawud and others, and Ma'arif cites it from Abu Dawud; it is also in Sahih Muslim, number 1043, and the wording here is Muslim's. 'Awf ibn Malik al-Ashja'i says a small group of them were with the Prophet ﷺ, who asked three times why they did not pledge allegiance to him, though they had recently done so. They stretched out their hands and asked on what they should pledge. It is a general narration, not attached to this verse.",
            "bn": "এ আয়াতের আলোচনায় কুরতুবীর দ্বিতীয় বিষয়টি সামনাসামনি দেওয়া এক বাইআত। তিনি এটা আনেন আবূ দাউদ ও অন্যদের সূত্রে, মাআরিফুল কুরআনও আনে আবূ দাউদ থেকে। সহীহ মুসলিমেও এটা আছে, ১০৪৩ নম্বরে, আর এখানের ভাষা মুসলিমের। আওফ ইবন মালিক আল-আশজাঈ (রাঃ) বলেন, তাঁদের ছোট একটি দল নবী ﷺ-এর কাছে ছিলেন। তিনি তিনবার জিজ্ঞেস করলেন, তোমরা কি আল্লাহর রাসূলের কাছে বাইআত করবে না? অথচ কিছুদিন আগেই তাঁরা বাইআত করেছিলেন। তাঁরা হাত বাড়িয়ে দিয়ে জানতে চাইলেন, কীসের উপর বাইআত করব? এটা একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়।"
          },
          {
            "en": "He answered, in Muslim's wording: \"that you would worship Allah only and would not associate with Him anything, (and observe) five prayers, and obey- (and he said one thing in an undertone) -that you would not beg people of anything.\" 'Awf adds: \"I saw that some of these people did not ask anyone to pick up the whip for them if it fell down.\" Ma'arif reads the whip as love and eagerness to obey, since, it says, he had plainly never meant to forbid so small a request. Ibn al-'Arabi, quoted by al-Qurtubi, counts not asking anyone but Allah among the greatest pledges.",
            "bn": "মুসলিমের ভাষায় তিনি জবাব দিলেন: \"তোমরা কেবল আল্লাহর ইবাদত করবে, তাঁর সঙ্গে কিছুই শরিক করবে না, পাঁচ ওয়াক্ত নামায পড়বে, আর আনুগত্য করবে।\" তারপর একটি কথা তিনি নিচু স্বরে বললেন: \"আর মানুষের কাছে কিছুই চাইবে না।\" আওফ (রাঃ) যোগ করেন: \"আমি দেখেছি, সেই দলের কারও কারও হাত থেকে চাবুক পড়ে গেলেও তিনি কাউকে তা তুলে দিতে বলতেন না।\" মাআরিফুল কুরআনের মতে এর পেছনে ছিল ভালোবাসা আর আনুগত্যের তীব্র আকাঙ্ক্ষা। কারণ এমন ছোট অনুরোধ নিষেধ করা যে তাঁর উদ্দেশ্য ছিল না, তা স্পষ্ট। কুরতুবী ইবনুল আরাবীর কথা আনেন: আল্লাহ ছাড়া কারও কাছে না চাওয়া শ্রেষ্ঠ অঙ্গীকারগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Vow Kept in a Well",
          "bn": "কুয়ার তলায় রাখা মানত"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays, through Ibn al-'Arabi, the story of Abu Hamza al-Khurasani, a great worshipper. Hearing that some had pledged to the Prophet ﷺ to ask no one for anything, he made the same pledge to Allah. Travelling from Syria to Makkah for Hajj, he fell into a roadside well at night and resolved not to say a word to any human. Passers-by covered its mouth, and he kept silent. Then, the story says, earth fell on him, the timbers were lifted away, a voice said give me your hand, and he was drawn out. Ibn al-'Arabi calls him a man who found fulfilment complete, and says: follow him.",
            "bn": "এরপর কুরতুবী ইবনুল আরাবীর সূত্রে আবূ হামযা আল-খুরাসানীর ঘটনা আনেন, যিনি ছিলেন বড় ইবাদতগুজারদের একজন। তিনি শুনেছিলেন, কিছু লোক নবী ﷺ-এর কাছে বাইআত করেছিল যে কারও কাছে কিছু চাইবে না। তিনিও আল্লাহর কাছে একই অঙ্গীকার করলেন। শাম থেকে হজে মক্কা যাওয়ার পথে রাতে তিনি রাস্তার পাশের এক কুয়ায় পড়ে যান। ঠিক করেন, কোনো মানুষকে একটি শব্দও বলবেন না। পথচারীরা কুয়ার মুখ ঢেকে দিল, তিনি চুপ রইলেন। ঘটনার বর্ণনামতে এরপর তাঁর গায়ে মাটি ঝরে পড়তে লাগল, কাঠগুলো সরে গেল, কেউ বলল হাতটা দাও, আর তাঁকে টেনে তোলা হলো। ইবনুল আরাবী বলেন, এই লোক অঙ্গীকার করে পরিপূর্ণ পূরণ পেয়েছেন, তোমরা তাঁর অনুসরণ করো।"
          },
          {
            "en": "Abu al-Faraj Ibn al-Jawzi, also quoted by al-Qurtubi, judged the silence unlawful: it was helping toward one's own death. Tawakkul, he says, is the heart's reliance on Allah and does not require cutting off means. He points to the Prophet ﷺ concealing his departure from Makkah, hiring a guide and hiding in the cave, and cites Sufyan ath-Thawri and others: whoever starves without asking until he dies enters the Fire. He sets aside a version in which a lion pulled Abu Hamza out; such a rescue, if true, may be Allah's kindness to an ignorant servant. Al-Qurtubi records both views.",
            "bn": "কুরতুবী আবুল ফারাজ ইবনুল জাওযীর মতও আনেন। তাঁর বিচারে এই নীরবতা হালাল ছিল না, কারণ এতে নিজের মৃত্যুতেই সাহায্য করা হয়। তিনি বলেন, তাওয়াক্কুল হলো আল্লাহর উপর অন্তরের ভরসা, এর জন্য উপায়-উপকরণ ছেড়ে দেওয়া জরুরি নয়। তিনি দেখান, নবী ﷺ মক্কা ছাড়ার কথা গোপন রেখেছিলেন, পথ দেখানোর লোক ভাড়া করেছিলেন, গুহায় লুকিয়েছিলেন। সুফিয়ান সাওরী ও অন্যদের কথাও আনেন: ক্ষুধার্ত মানুষ না চেয়ে মারা গেলে জাহান্নামে যাবে। একটি বর্ণনায় আছে, এক সিংহ আবূ হামযাকে তুলে এনেছিল। ইবনুল জাওযী সেটাকে গুরুত্ব দেন না। তাঁর মতে এমন উদ্ধার সত্য হলেও তা হতে পারে এক অজ্ঞ বান্দার প্রতি আল্লাহর দয়া। কুরতুবী দুটি মতই লিপিবদ্ধ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Understanding Measured by Keeping",
          "bn": "বুদ্ধির মাপ রক্ষা করায়"
        },
        "p": [
          {
            "en": "Put together, the commentators give the verse two widening circles. Allah's covenant is every command and prohibition, carried out, in as-Sa'di's words, completely and with sincerity. The pledge reaches, at its widest in Ma'arif and as-Sa'di, every oath, vow and contract between people. And the frame of 13:19 decides what all this proves. Understanding here is not shown in argument or learning alone. Whoever knows that the revelation is the truth shows it by what he keeps, and the first thing the Qur'an names in such a person is a word not broken.",
            "bn": "সব মিলিয়ে তাফসীরকারেরা আয়াতটিকে দুটি ক্রমে বড় হওয়া বৃত্তে পড়েন। আল্লাহর অঙ্গীকার মানে তাঁর প্রতিটি আদেশ ও নিষেধ, যা সা'দীর ভাষায় পুরোপুরি আর আন্তরিকতার সঙ্গে আদায় করতে হয়। আর প্রতিশ্রুতি, মাআরিফুল কুরআন ও সা'দীর সবচেয়ে প্রশস্ত পাঠে, মানুষে মানুষে হওয়া প্রতিটি কসম, মানত ও চুক্তি পর্যন্ত পৌঁছে যায়। এসব কী প্রমাণ করে, তা ঠিক করে দেয় ১৩:১৯ আয়াতের কাঠামো। বুদ্ধির পরিচয় এখানে শুধু তর্কে বা জ্ঞানে নয়। যে জানে নাজিল হওয়া বাণী সত্য, সে তা দেখায় যা রক্ষা করে তা দিয়ে। আর এমন মানুষের প্রথম যে গুণ কুরআন বলে, তা হলো না-ভাঙা কথা।"
          },
          {
            "en": "That gives a reader a way to take stock. First the duties Allah enjoined, kept fully rather than nearly. Then the promises made to people: a date to repay, a confidence held, the terms of a marriage or a job, an hour agreed. Ibn Kathir's four marks of the hypocrite are a list to run on oneself, never on others. Where a promise has already been broken, the hadith's own words, until he gives it up, leave the way open: give the habit up, put right what can be put right, and keep the next promise made.",
            "bn": "এখান থেকে পাঠক নিজের হিসাব নিতে পারেন। প্রথমে আল্লাহর দেওয়া দায়িত্বগুলো, যা রক্ষা করতে হবে পুরোপুরি, প্রায়-পুরোপুরি নয়। তারপর মানুষকে দেওয়া কথা: ধার শোধের তারিখ, কারও গোপন কথা আগলে রাখা, বিয়ে বা চাকরির শর্ত, কথা দেওয়া সময়। ইবন কাসীরের বলা মুনাফিকের চারটি চিহ্ন মিলিয়ে দেখতে হবে নিজের সঙ্গে, অন্যের সঙ্গে কখনো নয়। কোনো কথা যদি আগেই ভেঙে থাকে, হাদীসের নিজের কথা, যতক্ষণ না সে তা ছেড়ে দেয়, পথটা খোলা রাখে। অভ্যাসটা ছেড়ে দিন, যা শোধরানো যায় শুধরে নিন, আর পরের কথাটা রক্ষা করুন।"
          }
        ]
      }
    ]
  },
  "13:22": {
    "sections": [
      {
        "h": {
          "en": "Four More Strokes",
          "bn": "ছবিতে আরও চারটি রেখা"
        },
        "p": [
          {
            "en": "This verse is the third panel of a single portrait. In 13:19 Allah asks whether the one who knows that what was revealed to the Prophet ﷺ is the truth is like one who is blind, and answers that only ulu al-albab, people of understanding, take heed. In 13:20 and 13:21 they keep Allah's covenant, do not break the pledge, join what He ordered joined, fear their Lord and dread an evil reckoning. Here come four more traits, and then the verdict: those will have 'uqba ad-dar.",
            "bn": "এ আয়াত একটি ছবির তৃতীয় অংশ। ১৩:১৯ আয়াতে আল্লাহ প্রশ্ন করেন, নবী ﷺ-এর প্রতি যা নাযিল হয়েছে তা যে সত্য, এ কথা যে জানে, সে কি অন্ধের মতো? তারপর নিজেই বলেন, উপদেশ নেয় কেবল উলুল আলবাব, বোধসম্পন্ন মানুষেরা। ১৩:২০ ও ১৩:২১ আয়াতে তাদের পরিচয় শুরু হয়। তারা আল্লাহর অঙ্গীকার পূরণ করে, প্রতিশ্রুতি ভাঙে না। আল্লাহ যা জুড়ে রাখতে বলেছেন তা জুড়ে রাখে, রবকে ভয় করে, মন্দ হিসাবের আশঙ্কায় থাকে। এখানে যোগ হয় আরও চারটি গুণ, তারপর রায়: উকবাদ দার তাদেরই।"
          },
          {
            "en": "The verbs change tense on the way. The earlier traits are in the present, yufuna and yasiluna; this verse opens in the past, sabaru, aqamu, anfaqu, then returns to the present with yadra'una. Al-Qurtubi records two views. Some take alladhina here as a fresh start, since a past verb cannot be joined to yufuna. Others take it as further description of the same people: a description may come in past or future wording, because alladhina carries the sense of a condition, whoever does this has that, and in a condition the past counts as the future.",
            "bn": "পথে ক্রিয়াপদের কাল বদলে যায়। আগের গুণগুলো বর্তমান কালে, ইউফূনা, ইয়াসিলূনা। এ আয়াত শুরু হয় অতীত কালে, সাবারূ, আকামূ, আনফাকূ। তারপর আবার বর্তমানে ফেরে, ইয়াদরাঊনা। কুরতুবী দুটি মত উল্লেখ করেন। কারও মতে এখানকার আল্লাযীনা নতুন বাক্যের সূচনা, কারণ অতীত কালের ক্রিয়াকে ইউফূনার সঙ্গে জোড়া যায় না। অন্যদের মতে এটি একই মানুষদের আরও বর্ণনা। গুণ বর্ণনা অতীত বা ভবিষ্যৎ দুই রূপেই আসতে পারে, কারণ আল্লাযীনার ভেতরে শর্তের অর্থ আছে: যে এমন করে, সে এমন পায়। আর শর্তের ভেতরে অতীত কাল ভবিষ্যতের মতোই গণ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Turned Toward Him",
          "bn": "যে ধৈর্যের মুখ রবের দিকে"
        },
        "p": [
          {
            "en": "At-Tabari ties the patience to what came before: they were patient in keeping Allah's covenant, in not breaking the pledge and in joining ties of kinship. Ibtigha' wajh rabbihim, seeking the face of their Lord, he explains as seeking to magnify Allah and to keep Him above being opposed in His command, or having something He dislikes done in defiance of Him. Al-Baghawi gives the same gloss more briefly. Ibn Kathir reads the patience as holding back from what is forbidden: they weaned themselves from sin for Allah, seeking His pleasure and His generous reward.",
            "bn": "তাবারী এই ধৈর্যকে আগের আয়াতগুলোর সঙ্গে জুড়ে দেন। তারা ধৈর্য ধরেছে আল্লাহর অঙ্গীকার পূরণে, প্রতিশ্রুতি না ভাঙায় আর আত্মীয়তার বন্ধন রক্ষায়। ইবতিগাআ ওয়াজহি রাব্বিহিম, রবের চেহারা কামনা করে। তাবারীর ব্যাখ্যায় এর মানে আল্লাহর মর্যাদা বড় করে দেখা, আর তাঁকে এ থেকে পবিত্র রাখা যে তাঁর হুকুম অমান্য হবে বা তাঁর অপছন্দের কাজ করে তাঁর নাফরমানি করা হবে। বাগাভী একই কথা আরও সংক্ষেপে বলেন। ইবন কাসীরের পাঠে এ ধৈর্য হারাম থেকে বিরত থাকার ধৈর্য। আল্লাহর জন্য তারা নিজেদের গুনাহ থেকে ছাড়িয়ে এনেছে, তাঁর সন্তুষ্টি আর বিপুল প্রতিদানের আশায়।"
          },
          {
            "en": "At-Tabari also carries Ibn Zayd's definition: patience is staying put. It comes in two forms, patience for Allah in what He loves even when it weighs on souls and bodies, and patience away from what He dislikes even when desires pull toward it; whoever is like this is among the patient. Al-Qurtubi and al-Baghawi widen the field with other early voices. 'Ata' says patience under calamities and misfortunes, and Abu 'Imran al-Jawni says patience on their religion. The fuller debate over which patience is meant belongs to 13:24.",
            "bn": "তাবারী ইবন যায়দের দেওয়া সংজ্ঞাও আনেন: ধৈর্য মানে টিকে থাকা, জায়গা না ছাড়া। এর দুটি রূপ। আল্লাহ যা ভালোবাসেন তার উপর তাঁর জন্য ধৈর্য, মন আর শরীরের উপর তা যত ভারীই হোক। আর তিনি যা অপছন্দ করেন তা থেকে দূরে থাকার ধৈর্য, প্রবৃত্তি সেদিকে যত টানুক। যে এমন, সে-ই ধৈর্যশীলদের একজন। কুরতুবী আর বাগাভী আরও কয়েকজন পূর্বসূরির কথা এনে পরিসর বাড়ান। আতা বলেন, বিপদ-মুসিবতে ধৈর্য। আবূ ইমরান আল-জাওনী বলেন, নিজের দীনের উপর অটল থাকার ধৈর্য। কোন ধৈর্য উদ্দেশ্য, এ নিয়ে বিস্তারিত আলোচনা ১৩:২৪ আয়াতের প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Endurance Alone Earns Nothing",
          "bn": "শুধু সয়ে যাওয়া যথেষ্ট নয়"
        },
        "p": [
          {
            "en": "As-Sa'di makes the phrase a condition. Patience in carrying out commands, in holding back from prohibitions and under Allah's painful decrees, without resentment, counts only if it is for His face and not for some corrupt aim. That patience, by which a servant holds himself back seeking his Lord's pleasure and nearness, belongs to people of faith. There is another, shared patience whose goal is toughness and whose end is pride. It comes from the righteous and the wicked, the believer and the disbeliever, and it is not truly the praised kind.",
            "bn": "সা'দী এই অংশকে শর্ত হিসেবে পড়েন। হুকুম পালনে, নিষেধ থেকে বিরত থাকায়, আর আল্লাহর দেওয়া কষ্টের ফয়সালায় অসন্তোষ না দেখিয়ে ধৈর্য ধরা, এসবের দাম তখনই, যখন তা তাঁর চেহারার জন্য, অন্য কোনো মন্দ উদ্দেশ্যে নয়। যে ধৈর্যে বান্দা রবের সন্তুষ্টি আর নৈকট্যের আশায় নিজেকে আটকে রাখে, তা ঈমানদারদের বৈশিষ্ট্য। আরেক রকম ধৈর্য আছে, যা সবার মধ্যেই মেলে। তার লক্ষ্য শক্ত হয়ে থাকা, শেষ ঠিকানা অহংকার। নেককার-বদকার, মুমিন-কাফির সবার কাছ থেকেই তা আসে, আর প্রকৃত অর্থে তা প্রশংসার যোগ্য নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the same point from another side. Sooner or later even the most impatient person settles into his lot, so patience that is not chosen has no merit. Its example is a man who enters a house to steal, finds no chance, and goes home. His restraint was forced on him and earns no reward. Restraint brings reward, Ma'arif says, only when a person leaves the sin out of fear of Allah and the wish to please Him.",
            "bn": "মাআরিফুল কুরআন একই কথা বলে অন্য দিক থেকে। সবচেয়ে অধৈর্য মানুষটিও আগে বা পরে নিজের অবস্থা মেনে নেয়। তাই যে ধৈর্য নিজে বেছে নেওয়া নয়, তার কোনো মর্যাদা নেই। মাআরিফ উদাহরণ দেয়: কেউ চুরির নিয়তে অন্যের ঘরে ঢুকল, সুযোগ পেল না, ফিরে গেল। তার বিরত থাকাটা বাধ্য হয়ে, এতে কোনো সওয়াব নেই। মাআরিফের কথায়, সওয়াব আসে তখনই, যখন মানুষ আল্লাহর ভয়ে আর তাঁর সন্তুষ্টির আশায় গুনাহ ছেড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Prayer Upright, Provision Shared",
          "bn": "কায়েম নামায, ভাগ করা রিযিক"
        },
        "p": [
          {
            "en": "Wa-aqamu as-salah: and they established the prayer. Ibn Kathir spells out what establishing means: keeping its limits, its times, its bowing and prostration and its humility, in the manner the law has set. At-Tabari says they performed the obligatory prayer with its limits in its times, and reports from Ibn 'Abbas that the five prayers are meant. As-Sa'di adds its pillars, conditions and completing parts, outwardly and inwardly. Ma'arif al-Qur'an notes that the Qur'an's word here is iqama, which asks for more than saying the prayer as a matter of routine.",
            "bn": "ওয়া আকামুস সালাহ: আর তারা নামায কায়েম করেছে। কায়েম করা মানে কী, ইবন কাসীর তা খুলে বলেন: শরীয়তের নির্ধারিত পদ্ধতিতে এর সীমা, সময়, রুকু-সিজদা আর খুশু রক্ষা করা। তাবারী বলেন, তারা ফরয নামায তার সীমা মেনে সময়মতো আদায় করেছে। ইবন আব্বাস (রাঃ) থেকে তিনি বর্ণনা করেন, এখানে পাঁচ ওয়াক্ত নামাযই উদ্দেশ্য। সা'দী যোগ করেন এর রুকন, শর্ত আর পূর্ণতাদানকারী অংশগুলো, বাইরে ও ভেতরে দুই দিকেই। মাআরিফুল কুরআন খেয়াল করায়, কুরআন এখানে ইকামা শব্দ ব্যবহার করেছে, যা অভ্যাসবশে নামায পড়ে যাওয়ার চেয়ে বেশি কিছু দাবি করে।"
          },
          {
            "en": "Wa-anfaqu mimma razaqnahum: and they spent from what We provided them. Ibn 'Abbas, in both at-Tabari and al-Qurtubi, says the zakat. At-Tabari widens it to the obligatory zakat together with spending in every way Allah ordered. Ibn Kathir names the receivers: those they are bound to support, wives and relatives, then strangers, the poor, the needy and the destitute. As-Sa'di includes the obligatory dues, zakat and expiations, and the voluntary, given wherever need calls. Ma'arif reads a hint in the wording: what is asked is only a portion of what He gave.",
            "bn": "ওয়া আনফাকূ মিম্মা রাযাকনাহুম: আর আমি তাদের যে রিযিক দিয়েছি তা থেকে তারা খরচ করেছে। তাবারী ও কুরতুবী দুজনের বর্ণনাতেই ইবন আব্বাস (রাঃ) বলেন, এর মানে যাকাত। তাবারী পরিসর বাড়িয়ে ফরয যাকাতের সঙ্গে আল্লাহর নির্দেশিত সব পথে খরচকেও ধরেন। ইবন কাসীর জানান কারা পাবে: যাদের ভরণপোষণ তাদের দায়িত্ব, অর্থাৎ স্ত্রী ও আত্মীয়স্বজন, তারপর অনাত্মীয়, ফকির, অভাবী আর মিসকিন। সা'দী ধরেন ফরয দায়, যেমন যাকাত ও কাফফারা, আর নফল দানও, যেখানে প্রয়োজন ডাক দেয়। মাআরিফ এই শব্দচয়নে একটা ইঙ্গিত দেখে: চাওয়া হয়েছে তাঁর দেওয়া সম্পদের একটা অংশমাত্র।"
          },
          {
            "en": "Sirran wa-'alaniyatan: secretly and openly. Ibn Kathir reads it as constancy: no state kept them from giving, through the hours of the night and the ends of the day. The Muyassar applies it to both the obligatory zakat and the recommended spending. Ma'arif al-Qur'an draws a ruling, credited to religious scholars: obligatory zakat is better given openly, so that others are encouraged to do the same, while voluntary charity is better given secretly. The narrations that praise hidden giving, it says, concern those voluntary gifts.",
            "bn": "সিররান ওয়া আলানিয়াতান: গোপনে ও প্রকাশ্যে। ইবন কাসীর একে ধারাবাহিকতা হিসেবে পড়েন: কোনো অবস্থাই তাদের দান থেকে আটকাতে পারেনি, রাতের প্রহরে হোক বা দিনের প্রান্তে প্রান্তে। মুয়াসসার কথাটা ফরয যাকাত আর মুস্তাহাব খরচ দুটোর বেলাতেই খাটায়। মাআরিফুল কুরআন আলেমদের বরাতে একটা বিধান টানে। ফরয যাকাত প্রকাশ্যে দেওয়া উত্তম, যাতে অন্যরাও উৎসাহ পায়। আর নফল সদকা গোপনে দেওয়া উত্তম। মাআরিফের কথায়, গোপন দানের প্রশংসায় যেসব বর্ণনা এসেছে, সেগুলো এই নফল দান নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pushing Harm Back With Kindness",
          "bn": "কষ্টের জবাবে সদাচরণ"
        },
        "p": [
          {
            "en": "Wa-yadra'una bi-l-hasanati as-sayyi'a: and they push back the bad with the good. At-Tabari glosses the verb as yadfa'una, they repel, and reads the clause about other people: they push back the wrong done to them by doing good to those who did it. He narrates the same from Ibn Zayd, whose words al-Qurtubi also gives: they push back evil with good, they do not repay evil with evil, but push it back with good.",
            "bn": "ওয়া ইয়াদরাঊনা বিল হাসানাতিস সাইয়্যিআহ: আর তারা ভালো দিয়ে মন্দকে ঠেলে সরায়। তাবারী ক্রিয়াটির অর্থ করেন ইয়াদফাঊনা, অর্থাৎ প্রতিহত করে। তিনি বাক্যটি পড়েন মানুষের সঙ্গে আচরণের প্রসঙ্গে: কেউ তাদের সঙ্গে অন্যায় করলে তারা তার সঙ্গে সদাচরণ করে সেই অন্যায় ফিরিয়ে দেয়। একই কথা তিনি ইবন যায়দ থেকে বর্ণনা করেন, আর কুরতুবীও তাঁর কথা আনেন: তারা মন্দকে ঠেলে সরায় ভালো দিয়ে, মন্দের বদলা মন্দ দিয়ে দেয় না।"
          },
          {
            "en": "Ibn Kathir puts it as pushing back the ugly with the beautiful: when anyone harms them, they meet him with grace, out of patience, forbearance, overlooking and pardon. He cites 41:34 and 41:35, where Allah commands repelling with what is better, so that the one between whom and you was enmity becomes like a devoted friend, and none is granted it but those who are patient. The same command, idfa' bi-llati hiya ahsanu as-sayyi'a, repel the bad with what is better, stands in 23:96. The verse that opened with patience shows here what patience is for.",
            "bn": "ইবন কাসীর বলেন, তারা কুৎসিতকে সুন্দর দিয়ে ঠেকায়। কেউ তাদের কষ্ট দিলে তারা ধৈর্য, সহনশীলতা, উপেক্ষা আর ক্ষমা দিয়ে তার সঙ্গে সুন্দর ব্যবহার করে। তিনি ৪১:৩৪ ও ৪১:৩৫ আয়াত উদ্ধৃত করেন। সেখানে আল্লাহ উত্তম পন্থায় প্রতিহত করার আদেশ দেন, যাতে যার সঙ্গে শত্রুতা ছিল সে অন্তরঙ্গ বন্ধুর মতো হয়ে যায়। আর ধৈর্যশীলরা ছাড়া এ গুণ কেউ পায় না। একই আদেশ আছে ২৩:৯৬ আয়াতে: ইদফা বিল্লাতী হিয়া আহসানুস সাইয়্যিআহ, যা উত্তম তা দিয়ে মন্দকে প্রতিহত করো। যে আয়াত ধৈর্য দিয়ে শুরু হয়েছিল, এখানে এসে দেখা যায় সেই ধৈর্যের কাজটা কী।"
          },
          {
            "en": "As-Sa'di makes it concrete. Whoever wrongs them in word or deed, they do not answer with his own act; they give to whoever withheld from them, pardon whoever wronged them, keep ties with whoever cut them, and do good to whoever did them ill. If this is how they treat the wrongdoer, he asks, what do you suppose of how they treat everyone else? Al-Baghawi has nearly the same three pairs from al-Hasan, and from Qatada that they returned kindness, citing 25:63.",
            "bn": "সা'দী বিষয়টা হাতে-কলমে দেখান। কেউ কথায় বা কাজে তাদের সঙ্গে অন্যায় করলে তারা তার মতো করে জবাব দেয় না। যে তাদের বঞ্চিত করে, তাকে দেয়। যে জুলুম করে, তাকে ক্ষমা করে। যে সম্পর্ক ছিন্ন করে, তার সঙ্গে সম্পর্ক জোড়ে। যে মন্দ করে, তার প্রতি সদয় হয়। তিনি প্রশ্ন রাখেন: অন্যায়কারীর সঙ্গেই যদি এমন আচরণ, তবে বাকিদের সঙ্গে তাদের আচরণ কেমন হবে ভাবুন। বাগাভী হাসান থেকে প্রায় এই তিনটি জোড়াই আনেন। আর কাতাদা থেকে আনেন, তারা উত্তম আচরণ ফিরিয়ে দিত, সঙ্গে ২৫:৬৩ আয়াতের উল্লেখ।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Wrong Is Mine",
          "bn": "মন্দটা যখন নিজের"
        },
        "p": [
          {
            "en": "The same words carry a second reading, deed against deed. Al-Qurtubi and al-Baghawi both report from Ibn 'Abbas: they push back the bad among their deeds with righteous deeds. Al-Baghawi calls this the sense of 11:114, good deeds remove bad deeds, and al-Qurtubi cites the same verse. Ibn Shajara in al-Qurtubi and Ibn Kaysan in al-Baghawi say they push back sin with repentance. Al-Qurtubi adds unnamed views: when they intend a bad deed they turn back and seek forgiveness, and they push back shirk with the testimony that there is no god but Allah.",
            "bn": "একই শব্দে দ্বিতীয় পাঠও আছে: আমলের বদলে আমল। কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তারা নেক আমল দিয়ে নিজেদের মন্দ আমলকে ঠেলে সরায়। বাগাভী বলেন, ১১:১১৪ আয়াতের অর্থও এটাই, নেক আমল মন্দ আমলকে মিটিয়ে দেয়। কুরতুবীও একই আয়াত উল্লেখ করেন। কুরতুবীতে ইবন শাজারা আর বাগাভীতে ইবন কায়সান বলেন, তারা তওবা দিয়ে গুনাহকে ঠেকায়। কুরতুবী নাম ছাড়া আরও দুটি মত আনেন। মন্দ কাজের ইচ্ছা জাগলে তারা ফিরে আসে আর ইস্তিগফার করে। আর লা ইলাহা ইল্লাল্লাহর সাক্ষ্য দিয়ে তারা শিরককে প্রতিহত করে।"
          },
          {
            "en": "Al-Qurtubi gathers nine sayings in all. Besides those already named, Sa'id ibn Jubayr says the wrong with the right, ad-Dahhak says obscenity with a greeting of peace, Juwaybir says injustice with pardon, and al-Qutabi says the folly of the ignorant with forbearance. His verdict: their meanings are close, and the first, Ibn 'Abbas's, takes in all of them by its generality. Ma'arif al-Qur'an gives the interpersonal sense first and the sin-and-repentance sense from some commentators. So on al-Qurtubi's account the two faces of the clause are not rivals.",
            "bn": "সব মিলিয়ে কুরতুবী নয়টি মত জড়ো করেন। ওপরে যাদের নাম এসেছে, তাঁদের বাইরে সাঈদ ইবন জুবায়র বলেন, অন্যায়কে ন্যায় দিয়ে। দাহহাক বলেন, অশ্লীলতাকে সালাম দিয়ে। জুওয়াইবির বলেন, জুলুমকে ক্ষমা দিয়ে। কুতাবী বলেন, অজ্ঞের নির্বুদ্ধিতাকে সহনশীলতা দিয়ে। কুরতুবীর রায়: সবগুলোর অর্থ কাছাকাছি, আর প্রথমটি, অর্থাৎ ইবন আব্বাসের মত, ব্যাপকতার কারণে সবগুলোকেই ধারণ করে। মাআরিফুল কুরআন আগে মানুষের সঙ্গে আচরণের অর্থটি দেয়, তারপর কয়েকজন তাফসীরকারের বরাতে গুনাহ ও তওবার অর্থ। কুরতুবীর হিসাবে তাই বাক্যটির দুই দিক পরস্পরের প্রতিদ্বন্দ্বী নয়।"
          },
          {
            "en": "Al-Qurtubi sets beside the verse the Prophet's ﷺ words to Mu'adh: follow the bad deed with a good one and it will wipe it out. At-Tirmidhi records it, number 1987, from Abu Dharr: \"Have Taqwa of Allah wherever you are, and follow an evil deed with a good one to wipe it out, and treat the people with good behavior.\" He grades it hasan sahih. He also gives a chain through Mu'adh, and reports from Mahmud ibn Ghaylan, who narrated it to him, that the sound version is Abu Dharr's. It is general counsel, not narrated about this verse.",
            "bn": "কুরতুবী আয়াতের পাশে রাখেন মুআয (রাঃ)-কে বলা নবী ﷺ-এর কথা: মন্দ কাজের পর একটা ভালো কাজ করো, তা মন্দটাকে মুছে দেবে। তিরমিযী আবূ যার (রাঃ) থেকে হাদিসটি বর্ণনা করেছেন, নম্বর ১৯৮৭: \"তুমি যেখানেই থাকো আল্লাহকে ভয় করো, মন্দ কাজের পর ভালো কাজ করো, তা মন্দটাকে মুছে দেবে, আর মানুষের সঙ্গে সুন্দর আচরণ করো।\" তিনি একে হাসান সহীহ বলেছেন। মুআযের সূত্রেও তিনি একটি সনদ দেন, আর যিনি তাঁকে হাদিসটি শুনিয়েছেন সেই মাহমূদ ইবন গাইলানের বরাতে জানান, সঠিক বর্ণনা আবূ যারেরটি। এটি সাধারণ উপদেশ, এ আয়াত প্রসঙ্গে বর্ণিত নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing the same counsel to Mu'adh, adds a condition: the good deed washes off the sin when the person reflects, feels ashamed, repents and makes amends. Simply doing something good, without first feeling remorse and repenting, is not enough for that sin to be forgiven. The Muyassar's short gloss uses the hadith's own verb: they push back the bad with the good, and it wipes it out.",
            "bn": "মুআয (রাঃ)-কে দেওয়া একই উপদেশ উল্লেখ করে মাআরিফুল কুরআন একটা শর্ত জুড়ে দেয়। মানুষ যখন ভেবে দেখে, লজ্জিত হয়, তওবা করে আর শুধরে নেয়, তখনই নেক আমল গুনাহকে ধুয়ে দেয়। আগে অনুতপ্ত না হয়ে, তওবা না করে শুধু একটা ভালো কাজ করে ফেললে সেই গুনাহ মাফের জন্য তা যথেষ্ট নয়। মুয়াসসারের সংক্ষিপ্ত ব্যাখ্যায় হাদিসের সেই ক্রিয়াটিই এসেছে: তারা ভালো দিয়ে মন্দকে ঠেলে সরায়, আর তা মন্দটাকে মুছে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Home That Follows",
          "bn": "যে ঘর পরে আসে"
        },
        "p": [
          {
            "en": "Ula'ika lahum 'uqba ad-dar: those will have the sequel of the home. At-Tabari reads 'uqba as an exchange: Allah gave them, in place of the home in the Fire that would have been theirs had they not believed, the home of the Gardens. He adds a second reading, introduced with it has been said: theirs, following their obedience to their Lord in this world, is the home of the Gardens. Al-Qurtubi says the outcome of the Hereafter, the Garden in place of the Fire, since tomorrow there are only two homes, and the obedient have the Garden.",
            "bn": "উলাইকা লাহুম উকবাদ দার: ঘরের শুভ পরিণাম এদেরই জন্য। তাবারী উকবাকে পড়েন বদল হিসেবে। ঈমান না আনলে জাহান্নামে যে ঘর তাদের হতো, তার বদলে আল্লাহ তাদের দিয়েছেন জান্নাতের ঘর। 'বলা হয়েছে' কথাটি দিয়ে তিনি দ্বিতীয় একটি পাঠও আনেন: দুনিয়ায় রবের আনুগত্যের পর তাদের প্রাপ্য জান্নাতের ঘর। কুরতুবী বলেন, এর মানে আখেরাতের পরিণাম, জাহান্নামের বদলে জান্নাত। কারণ আগামীকাল ঘর মাত্র দুটি, অনুগতদের জন্য জান্নাত আর নাফরমানদের জন্য জাহান্নাম। অনুগতদের গুণ যেহেতু বলা হলো, তাদের ঘর নিশ্চয়ই জান্নাত।"
          },
          {
            "en": "Some read ad-dar as this world. Al-Qurtubi reports that they have the reward of their obedience in the home of this world. Ma'arif al-Qur'an gives the Hereafter first, then the view that good people, though they meet hardship here, are in the end the ones who succeed here too; Ibn Kathir's abridged commentary speaks of triumph in this life and the Hereafter. Al-Baghawi says the Garden, then reports 'Abdullah ibn al-Mubarak: these are eight traits pointing to the eight gates of the Garden. The next verse, 13:23, names that Garden, and 13:24 has its own article.",
            "bn": "কেউ কেউ দার বলতে দুনিয়া বোঝেন। কুরতুবী একটি মত আনেন: দুনিয়ার ঘরেই তারা আনুগত্যের প্রতিদান পায়। মাআরিফুল কুরআন আগে আখেরাতের কথা বলে, তারপর এ মত আনে যে নেককাররা দুনিয়ায় কষ্টের মুখোমুখি হলেও শেষ পর্যন্ত এখানেও তারাই সফল। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে আছে দুনিয়া ও আখেরাত দুই জায়গার বিজয়ের কথা। বাগাভী বলেন, এর মানে জান্নাত। তারপর আবদুল্লাহ ইবনুল মুবারকের কথা আনেন: এগুলো আটটি গুণ, যা জান্নাতের আটটি দরজার দিকে ইঙ্গিত করে। পরের আয়াত ১৩:২৩ সেই জান্নাতের নাম বলে, আর ১৩:২৪ নিয়ে আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Good Answer This Week",
          "bn": "এ সপ্তাহের একটি ভালো জবাব"
        },
        "p": [
          {
            "en": "The Qur'an repeats the clause word for word in 28:54, yadra'una bi-l-hasanati as-sayyi'a, again beside patience and spending, and promises its people their reward twice. Take the outward face first. Think of one person whose word or act still sits in your chest. Before the week ends, choose a single good to send back, from as-Sa'di's list: a gift where they withheld, a pardon where they wronged, a call where they cut you off, a kindness where they did ill.",
            "bn": "কুরআন ২৮:৫৪ আয়াতে বাক্যটি হুবহু আবার এনেছে, ইয়াদরাঊনা বিল হাসানাতিস সাইয়্যিআহ। সেখানেও পাশে আছে ধৈর্য আর খরচের কথা, আর সেখানে তাদের দ্বিগুণ প্রতিদানের প্রতিশ্রুতি। আগে বাইরের দিকটা ধরুন। এমন একজন মানুষের কথা ভাবুন, যার কোনো কথা বা কাজ এখনো আপনার বুকে চেপে আছে। সপ্তাহ শেষ হওয়ার আগে সা'দীর তালিকা থেকে একটা ভালো কাজ বেছে নিন। সে বঞ্চিত করেছে, আপনি কিছু দিন। সে জুলুম করেছে, আপনি ক্ষমা করুন। সে সম্পর্ক কেটেছে, আপনি ফোন করুন। সে মন্দ করেছে, আপনি সদয় হোন।"
          },
          {
            "en": "Answering with good does not mean pretending the harm never happened, and where harm is ongoing, seeking help is no failure of this trait. Then the inward face. The next time you slip, do not let the day close on it. Turn back to Allah in repentance, as Ma'arif's condition asks, and set a specific good deed behind the slip: a prayer, a word of remembrance, or a gift given in secret. Patience opens the verse and this trait closes its list, and the two belong together.",
            "bn": "ভালো দিয়ে জবাব দেওয়া মানে এই ভান করা নয় যে কষ্টটা ঘটেনি। আর কষ্ট যদি চলতেই থাকে, তবে সাহায্য চাওয়া এ গুণের খেলাপ নয়। এবার ভেতরের দিকটা। পরের বার ভুল করে ফেললে সেটা নিয়ে দিন শেষ হতে দেবেন না। মাআরিফের শর্ত মেনে তওবা করে আল্লাহর দিকে ফিরুন, তারপর ভুলটার পেছনে নির্দিষ্ট একটা নেক আমল জুড়ে দিন: একটু নামায, কিছু জিকির, কিংবা গোপনে একটা দান। আয়াতের শুরুতে ধৈর্য, তালিকার শেষে এই গুণ, আর দুটি একসঙ্গেই চলে।"
          }
        ]
      }
    ]
  },
  "13:23": {
    "sections": [
      {
        "h": {
          "en": "One Phrase Opened Into Gardens",
          "bn": "শুভ পরিণামের ছবি খোলে"
        },
        "p": [
          {
            "en": "The last words of 13:22 promised the people of understanding 'uqba ad-dar, the good outcome of the home. This verse opens by saying what that outcome is, in two words: jannatu 'adn, gardens of 'Adn. At-Tabari reads them as explaining the phrase before them, and compares an Arabic sentence, how good a man, 'Abdullah, where the name tells you who was praised. Al-Qurtubi allows this, and allows two more: that an entering of gardens is meant, or that a new sentence begins with its first word left unsaid.",
            "bn": "১৩:২২ আয়াতের শেষ কথায় বোধসম্পন্ন মানুষদের জন্য ছিল উকবাদ দারের ওয়াদা, অর্থাৎ ঘরের শুভ পরিণাম। এ আয়াত শুরুই হয় সেই পরিণাম কী, তা জানিয়ে, মাত্র দুটি শব্দে: জান্নাতু আদন, আদনের বাগান। তাবারীর মতে কথাটি আগের কথারই ব্যাখ্যা। উদাহরণ দেন আরবি একটা বাক্য দিয়ে: কত ভালো মানুষ, আবদুল্লাহ! নামটা শুনেই বোঝা যায়, প্রশংসা কার। কুরতুবী এ পাঠ মেনে নেন, সঙ্গে আরও দুটি পথ খোলা রাখেন। অর্থ হতে পারে বাগানে প্রবেশ। আবার হতে পারে এখানে নতুন বাক্য শুরু, যার প্রথম শব্দটি উহ্য।"
          },
          {
            "en": "Who are they? At-Tabari answers from the text itself: the people described in these three verses, who keep Allah's covenant, join what He ordered joined, fear their Lord, stay patient for His face and establish the prayer. The fifteen words of 13:23 then do three things. They name the place, they name the company, and they open the gates. Two matters that touch this verse are told elsewhere: the angels' greeting in the reflection on 13:24, and the angels' own prayer for such a reunion in the reflection on 40:8.",
            "bn": "এই মানুষগুলো কারা? তাবারী উত্তর দেন আয়াত থেকেই: আগের তিন আয়াতে যাদের বর্ণনা এসেছে। তারা আল্লাহর অঙ্গীকার পূরণ করে, তিনি যা জুড়ে রাখতে বলেছেন তা জুড়ে রাখে, রবকে ভয় করে, তাঁর সন্তুষ্টির জন্য ধৈর্য ধরে, নামায কায়েম করে। এরপর ১৩:২৩ আয়াতের পনেরোটি শব্দ তিনটি কাজ করে। জায়গার নাম বলে, সঙ্গীদের পরিচয় দেয়, আর দরজাগুলো খুলে দেয়। এ আয়াতের সঙ্গে জড়িত দুটি বিষয় অন্য জায়গায় বলা আছে। ফেরেশতাদের সালামের কথা আছে ১৩:২৪ আয়াতের আলোচনায়, আর এমন মিলনের জন্য ফেরেশতাদের দোয়ার কথা ৪০:৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Leaving, Never Wanting To",
          "bn": "যাওয়া নেই, যাওয়ার ইচ্ছাও নেই"
        },
        "p": [
          {
            "en": "All the commentators read here give 'adn the sense of staying. Al-Qurtubi derives it from the verb 'adana, to settle in a place. Ibn Kathir says gardens of residence in which they abide for ever, al-Baghawi orchards of residence, and at-Tabari a residence with no departure. As-Sa'di adds what happens inside the person: they do not leave, and they do not want to exchange it for anything, because they see no aim above it. The reflection on 98:8 stays longer with that thought.",
            "bn": "এখানে যে তাফসীরগুলো পড়া হয়েছে, তার সবকটিতেই আদন মানে থেকে যাওয়া। কুরতুবী শব্দটি আনেন আদানা ক্রিয়া থেকে, যার অর্থ কোনো জায়গায় থিতু হওয়া। ইবন কাসীর বলেন থাকার বাগান, যেখানে তারা চিরকাল থাকবে। বাগাভীর কথায় বসবাসের বাগান, আর তাবারীর কথায় এমন থাকা, যার পরে আর রওনা হওয়া নেই। সা'দী মানুষটির মনের খবরও দেন। তারা সেখান থেকে যাবে না, তার বদলে অন্য কিছু চাইবেও না, কারণ তার উপরে আর কোনো লক্ষ্য তাদের চোখে পড়ে না। কথাটি আরও খুলে বলা আছে ৯৮:৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "Some add that the name belongs to a particular place. Al-Qushayri, quoted by al-Qurtubi, calls the gardens of 'Adn the middle of the Garden and its citadel, with the Throne of the Most Merciful as its roof. Ma'arif al-Qur'an says that some commentators make 'Adn the midmost and best of its stations. Ibn Kathir carries ad-Dahhak's picture of a city: in it are the messengers, prophets, martyrs and leaders of guidance, with the people around them and the gardens around it. 'Abdullah ibn 'Amr (RA) spoke of a palace by that name, in his own words; the reflection on 13:24 tells it.",
            "bn": "কেউ কেউ এর সঙ্গে যোগ করেন, নামটি বিশেষ এক জায়গার। কুরতুবী কুশাইরীর কথা আনেন: আদনের বাগান হলো জান্নাতের মাঝখান, তার প্রাণকেন্দ্র, আর তার ছাদ পরম দয়াময়ের আরশ। মাআরিফুল কুরআন জানায়, কোনো কোনো তাফসীরকারের মতে আদন জান্নাতের একেবারে মাঝের ও সবচেয়ে উত্তম স্তরের নাম। ইবন কাসীর আনেন দাহহাকের আঁকা এক শহরের ছবি। সেখানে আছেন রাসূল, নবী, শহীদ আর হিদায়াতের ইমামেরা, তাঁদের চারপাশে মানুষ, আর শহর ঘিরে বাগান। আবদুল্লাহ ইবন আমর (রাঃ) নিজের কথায় এ নামের এক প্রাসাদের বর্ণনা দিয়েছেন। তা আছে ১৩:২৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Beside the reading of a place, al-Qurtubi sets a hadith of Sahih al-Bukhari (2790) in which the Prophet ﷺ tells believers to ask Allah for al-Firdaws, the middle and the highest part of the Garden; the reflection on 23:11 gives the wording. It is a general narration, not one about this verse, and al-Qurtubi says only that the gardens here may be the same. These commentaries do not rule one sense out in favour of the other, and this article does not choose. A place nobody leaves, or the best place there is: the promise loses nothing either way.",
            "bn": "জায়গার এই পাঠের পাশে কুরতুবী সহীহ বুখারীর (২৭৯০) একটি হাদিস রাখেন। সেখানে নবী ﷺ মুমিনদের বলেন আল্লাহর কাছে ফিরদাউস চাইতে, যা জান্নাতের মাঝখান ও সবচেয়ে উঁচু অংশ। হাদিসটির শব্দ আছে ২৩:১১ আয়াতের আলোচনায়। এটি সাধারণ বর্ণনা, এ আয়াত নিয়ে বলা নয়। কুরতুবীও শুধু এটুকু বলেন, এখানকার বাগান হয়তো সেটাই। এসব তাফসীর একটি অর্থ রেখে অন্যটি বাতিল করেনি, এ লেখাও কোনোটি বেছে নিচ্ছে না। এমন জায়গা যা কেউ ছাড়ে না, কিংবা সবচেয়ে সেরা জায়গা, যেভাবেই পড়ুন, ওয়াদা একটুও ছোট হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Ways to Join the Family",
          "bn": "পরিবারকে জুড়ে নেওয়ার চার পাঠ"
        },
        "p": [
          {
            "en": "Then the company: wa-man salaha min aba'ihim wa-azwajihim wa-dhurriyyatihim, and whoever was righteous among their fathers, their spouses and their offspring. How is this clause tied to what comes before? Al-Qurtubi allows four ways. It may join the people of 13:22, so that the righteous relatives share their good outcome. It may join the they inside yadkhulunaha, they will enter it. It may stand as a second entering: whoever was righteous among their fathers enters it too, meaning whoever was himself righteous, since they do not enter it by lineage.",
            "bn": "এবার সঙ্গীদের কথা: ওয়া মান সালাহা মিন আবাইহিম ওয়া আযওয়াজিহিম ওয়া যুররিয়্যাতিহিম, আর তাদের বাপ-দাদা, স্বামী-স্ত্রী ও সন্তানদের মধ্যে যারা নেককার ছিল। আগের কথার সঙ্গে এ অংশ জুড়বে কীভাবে? কুরতুবী চারটি পথ দেখান। অংশটি জুড়তে পারে ১৩:২২ আয়াতের মানুষদের সঙ্গে, তখন নেককার আত্মীয়রাও সেই শুভ পরিণামের ভাগীদার। জুড়তে পারে ইয়াদখুলূনাহা, তারা তাতে ঢুকবে, এ শব্দের ভেতরের 'তারা'র সঙ্গে। আবার হতে পারে আলাদা এক প্রবেশ: তাদের বাপ-দাদার মধ্যে যে নিজে নেককার ছিল, সে-ও ঢুকবে, কারণ বংশের জোরে তারা সেখানে ঢোকে না।"
          },
          {
            "en": "The fourth way reads the clause as with: they enter it with whoever was righteous among their fathers, even if he did not do deeds like theirs. Allah joins him to them, al-Qurtubi says, as an honour to them. So the relatives are sharers in the same outcome, or people walking in, or companions brought alongside. The grammar shifts how they arrive and for whose sake. What it does not shift is the word salaha, was righteous, which stays in place in every one of the four.",
            "bn": "চতুর্থ পথে অংশটির অর্থ দাঁড়ায় 'সঙ্গে': তারা ঢুকবে বাপ-দাদার মধ্যে যারা নেককার ছিল তাদের সঙ্গে নিয়ে, সে তাদের মতো আমল না করে থাকলেও। কুরতুবী বলেন, আল্লাহ তাকে তাদের সঙ্গে মিলিয়ে দেন তাদেরই সম্মানে। তাহলে আত্মীয়রা কোথাও একই পরিণামের ভাগীদার, কোথাও নিজে হেঁটে ঢোকা মানুষ, কোথাও পাশে নিয়ে আসা সঙ্গী। তারা কীভাবে আসে আর কার খাতিরে আসে, ব্যাকরণের ভিন্নতায় তা বদলায়। বদলায় না শুধু সালাহা, অর্থাৎ নেককার ছিল, এই শব্দটি। চারটি পাঠেই সে নিজের জায়গায় থাকে।"
          },
          {
            "en": "The three words for family reach further than they may first sound. As-Sa'di explains aba', fathers, as the male and the female, so mothers are within it, and azwaj as husband or wife. The Muyassar names fathers, wives and offspring and then adds, of the males and the females, so daughters stand beside sons. At-Tabari glosses azwaj as their wives and their households. As-Sa'di then widens the word for spouses to companions and friends; the reflection on 40:8 takes up that reading.",
            "bn": "পরিবারের জন্য বলা তিনটি শব্দ প্রথম শোনায় যতটুকু মনে হয়, তার চেয়ে অনেক দূর যায়। সা'দী আবা, অর্থাৎ পিতাদের ব্যাখ্যায় বলেন পুরুষ ও নারী দুই-ই, তাই মায়েরাও এর ভেতরে। আযওয়াজ তাঁর কাছে স্বামী অথবা স্ত্রী। মুয়াসসার পিতা, স্ত্রী ও সন্তানদের কথা বলে যোগ করে, পুরুষ ও নারী উভয়ের মধ্য থেকে। তাই ছেলেদের পাশে মেয়েরাও আছে। তাবারী আযওয়াজের অর্থ করেন তাদের স্ত্রী ও পরিবার-পরিজন। সা'দী এরপর শব্দটিকে সঙ্গী ও বন্ধু পর্যন্ত টেনে নেন। সে কথা আছে ৪০:৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much Salaha Asks",
          "bn": "সালাহা শব্দের দাবি কতটুকু"
        },
        "p": [
          {
            "en": "What does that word ask for? At-Tabari reports from Mujahid, through several chains, that it means whoever believed in this world. At-Tabari's own gloss has two parts: their righteousness is their faith in Allah, and their following His command and the command of His Messenger ﷺ. Al-Qurtubi reports Ibn 'Abbas (RA) on the side of faith, with a reason. This righteousness, he said, is faith in Allah and the Messenger; had they brought other acts of obedience along with faith, they would have entered by that obedience and not by way of following.",
            "bn": "এ শব্দ আসলে কী চায়? তাবারী কয়েকটি সূত্রে মুজাহিদ থেকে আনেন: যে দুনিয়ায় ঈমান এনেছে। তাবারীর নিজের ব্যাখ্যায় দুটি অংশ আছে। তাদের নেককার হওয়া মানে আল্লাহর উপর ঈমান, আর তাঁর ও তাঁর রাসূল ﷺ-এর আদেশ মেনে চলা। কুরতুবী ইবন আব্বাস (রাঃ)-কে আনেন ঈমানের পক্ষে, যুক্তিসহ। তিনি বলেন, এখানে নেককার হওয়া মানে আল্লাহ ও রাসূলের উপর ঈমান। ঈমানের সঙ্গে তাদের যদি অন্য আনুগত্যের কাজও থাকত, তবে তারা সেই আনুগত্যের গুণেই ঢুকত, কারও অনুগামী হয়ে নয়।"
          },
          {
            "en": "Al-Qushayri, quoted next by al-Qurtubi, finds this open to question. Faith is needed in any case, he answers, so what is said of making good deeds a condition is like what is said of making faith one. To him the clearer view is that deeds as a whole are meant. On his reading the blessing is made complete for these people by gathering them with their relatives in the Garden, although every person enters by his own deed. Then he adds at once: rather, by the mercy of Allah Most High.",
            "bn": "এর পরেই কুরতুবী কুশাইরীর কথা আনেন, যাঁর মতে এ কথায় প্রশ্নের অবকাশ আছে। তাঁর জবাব, ঈমান তো লাগবেই। তাই নেক আমলকে শর্ত করার কথা আর ঈমানকে শর্ত করার কথা একই রকম। তাঁর কাছে বেশি স্পষ্ট মত হলো, এখানে সব আমল মিলিয়েই বলা হয়েছে। তাঁর পাঠে এই মানুষদের নিয়ামত পূর্ণ হয় জান্নাতে আত্মীয়দের সঙ্গে তাদের একত্র করে দেওয়ায়, যদিও প্রত্যেকে ঢোকে নিজের আমলে। সঙ্গে সঙ্গেই তিনি যোগ করেন: বরং আল্লাহ তাআলার রহমতে।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the condition goodness of deeds, and sets its lowest degree at being Muslim. The relatives' own conduct would not have brought them to this level, it says; they are admitted to it through the regard and blessing of Allah's accepted servants. Ibn Kathir speaks of those among the believers who are fit to enter the Garden. So the commentators differ over how much the word takes in, and the difference is left here as a difference. All who explain the word count faith within it.",
            "bn": "মাআরিফুল কুরআন শর্ত হিসেবে ধরে আমলে ভালো হওয়াকে, আর তার সবচেয়ে নিচের ধাপ মুসলিম হওয়া। সেখানে বলা হয়েছে, আত্মীয়দের নিজেদের আমল তাদের এ স্তর পর্যন্ত আনত না। আল্লাহর কবুল বান্দাদের খাতিরে ও বরকতে তারা এখানে জায়গা পায়। ইবন কাসীর বলেন সেই মুমিনদের কথা, যারা জান্নাতে ঢোকার যোগ্য। তাহলে শব্দটির ভেতরে কতটুকু পড়ে, তা নিয়ে তাফসীরকারদের মত এক নয়, আর এখানে সেই ভিন্নতা ভিন্নতাই রইল। তবে যাঁরা শব্দটির ব্যাখ্যা করেছেন, তাঁরা সবাই ঈমানকে এর ভেতরে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not by Lineage, Yet Not Alone",
          "bn": "বংশের জোরে নয়, একাও নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi's short clause, they do not enter it by lineage, deserves a second look. A respected surname opens no gate, and a pious grandfather's record is not his grandchild's. What is given for the sake of family comes after that, as a gift. Ibn Kathir says Allah brings them together with those they love so that their eyes are cooled, and raises the lower in rank to the higher without taking anything from the higher. He quotes 52:21 for this, and the reflection on 40:8 follows it. As-Sa'di counts this company as part of the completeness of their bliss and the delight of their eyes.",
            "bn": "কুরতুবীর ছোট্ট কথাটি, বংশের জোরে তারা সেখানে ঢোকে না, আরেকবার থেমে পড়ার মতো। নামী বংশের পরিচয়ে কোনো দরজা খোলে না, আর দাদার নেক আমল নাতির আমলনামায় উঠে যায় না। পরিবারের খাতিরে যা মেলে, তা আসে এর পরে, উপহার হয়ে। ইবন কাসীর বলেন, আল্লাহ তাদের প্রিয়জনদের সঙ্গে একত্র করেন, যাতে তাদের চোখ জুড়ায়। যার মর্যাদা নিচে, তাকে উপরে তোলেন, আর যে উপরে, তার কিছুই কমান না। এর দলিল হিসেবে তিনি ৫২:২১ আয়াত আনেন। বিস্তারিত আছে ৪০:৮ আয়াতের আলোচনায়। সা'দী এই সঙ্গকে ধরেন তাদের সুখের পূর্ণতা আর চোখের শীতলতার অংশ হিসেবে।"
          },
          {
            "en": "One more thought, and it is this article's own, not a reading any commentator here gives. In 13:21 these same people join what Allah has ordered to be joined, which Ibn Kathir's abridged commentary explains as being good to relatives and not cutting the bond of kinship. Two verses later they are shown with the righteous of their own family around them. The verse does not say that one is payment for the other. Still, those who kept their ties here do not arrive there to solitude.",
            "bn": "আরেকটা ভাবনা, তবে এটি এ লেখার নিজের, এখানকার কোনো তাফসীরকারের ব্যাখ্যা নয়। ১৩:২১ আয়াতে এই মানুষেরাই আল্লাহ যা জুড়ে রাখতে বলেছেন তা জুড়ে রাখে। ইবন কাসীরের সংক্ষিপ্ত তাফসীরে এর অর্থ আত্মীয়দের প্রতি সদয় হওয়া, রক্তের সম্পর্ক না ছেঁড়া। দুই আয়াত পরেই তাদের দেখা যায় নিজের পরিবারের নেককার মানুষদের মাঝে। একটি অন্যটির প্রতিদান, আয়াত এ কথা বলে না। তবু এখানে যারা সম্পর্ক ধরে রেখেছিল, সেখানে গিয়ে তারা একা হয়ে পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Gates the Angels Enter",
          "bn": "ফেরেশতারা আসেন কোন দরজায়"
        },
        "p": [
          {
            "en": "Wa-l-mala'ikatu yadkhuluna 'alayhim min kulli bab: and the angels enter upon them from every gate. The verb of entering returns: first the people enter the gardens, now the angels come in to them. Gates of what? Al-Baghawi records two views, each introduced with it is said: the gates of the Garden, or the gates of the palaces. He does not choose between them. At-Tabari has the angels enter upon them in the gardens of 'Adn, from every gate of those gardens.",
            "bn": "ওয়াল মালাইকাতু ইয়াদখুলূনা আলাইহিম মিন কুল্লি বাব: আর ফেরেশতারা প্রতিটি দরজা দিয়ে তাদের কাছে ঢুকবেন। ঢোকার ক্রিয়াটি আবার ফিরে এল। প্রথমে মানুষেরা বাগানে ঢোকে, এবার ফেরেশতারা ঢোকেন তাদের কাছে। কিন্তু কীসের দরজা? বাগাভী 'বলা হয়' কথা দিয়ে দুটি মত আনেন: জান্নাতের দরজা, অথবা প্রাসাদগুলোর দরজা। কোনোটি তিনি বেছে নেন না। তাবারীর ব্যাখ্যায় ফেরেশতারা তাদের কাছে আসেন আদনের বাগানেই, সেই বাগানের প্রতিটি দরজা দিয়ে।"
          },
          {
            "en": "Why do they come? Al-Qurtubi says with gifts and presents from Allah, to honour them. The Muyassar says to congratulate them on entering the Garden, and as-Sa'di that they congratulate them on their safety and on the honour Allah has shown them. What the angels say is the next verse, 13:24. Beyond the general hadith on al-Firdaws, none of these commentaries brings a narration from the two Sahihs or the four Sunan under this verse.",
            "bn": "তাঁরা আসেন কেন? কুরতুবী বলেন, আল্লাহর কাছ থেকে উপহার আর হাদিয়া নিয়ে, তাদের সম্মান জানাতে। মুয়াসসার বলে, জান্নাতে ঢোকার জন্য অভিনন্দন জানাতে। সা'দীর কথায় তাঁরা অভিনন্দন জানান তাদের নিরাপত্তার জন্য, আর আল্লাহ তাদের যে সম্মান দিয়েছেন তার জন্য। ফেরেশতারা কী বলেন, তা আছে পরের আয়াতে, ১৩:২৪। ফিরদাউসের সাধারণ হাদিসটি ছাড়া এ আয়াতের নিচে এসব তাফসীরের কোনোটি দুই সহীহ বা চারটি সুনান থেকে কোনো বর্ণনা আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Homes Where Faith Is Not Shared",
          "bn": "ঘরে যখন সবার বিশ্বাস এক নয়"
        },
        "p": [
          {
            "en": "Some who read this verse love a parent, a husband or wife, or a child who does not share their faith, and these words can sting. It helps to see what the verse does. It describes who is gathered. It does not name your relative, and it gives nobody the right to pronounce where any particular person, living or dead, will end. It licenses nothing against any living person or community. Nor does it let anyone rest on descent, as though belonging to a good family settled the matter. Each soul's end is Allah's to know.",
            "bn": "এ আয়াত পড়েন এমন কারও কারও মা বা বাবা, স্বামী বা স্ত্রী, কিংবা সন্তান তাঁদের ঈমানের সঙ্গী নন, অথচ তাঁরা সেই মানুষটিকে ভালোবাসেন। কথাগুলো তাঁদের বুকে বিঁধতে পারে। তাই আয়াতটি কী করে, তা দেখে নেওয়া ভালো। কারা একত্র হবে, আয়াত সেটুকুই বলে। আপনার আত্মীয়ের নাম বলে না। জীবিত বা মৃত, নির্দিষ্ট কোনো মানুষের শেষ পরিণাম ঘোষণা করার অধিকারও কাউকে দেয় না। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি এতে নেই। আবার ভালো পরিবারে জন্মেছি বলেই সব মিটে গেছে, এমন ভরসাও আয়াত দেয় না। কার শেষ কেমন, তা আল্লাহই জানেন।"
          },
          {
            "en": "What stays open is wide, though the links drawn here are this article's own. In 31:15 a child whose parents press them towards shirk must not obey that, and must still keep them good company in this world. When Asma' bint Abi Bakr (RA) asked about her mother, who was not then a Muslim, the Prophet ﷺ told her to keep the tie; the report is general, not about this verse, and 9:23 has it from Sahih al-Bukhari (2620). The reflection on 9:113 tells of many scholars who saw no harm in praying for such parents while they live.",
            "bn": "যা খোলা থাকে, তার পরিসর অনেক বড়, যদিও এখানকার যোগসূত্রগুলো এ লেখার নিজের। ৩১:১৫ আয়াতে মা-বাবা সন্তানকে শিরকের দিকে চাপ দিলে সে তা মানবে না, তবু দুনিয়ায় তাঁদের সঙ্গে থাকবে সদ্ভাবে। আসমা বিনতে আবী বকর (রাঃ)-এর মা তখন মুসলিম ছিলেন না। আসমা তাঁর কথা জিজ্ঞেস করলে নবী ﷺ সম্পর্ক রাখতেই বলেছিলেন। বর্ণনাটি সাধারণ, এ আয়াত নিয়ে নয়। সহীহ বুখারী (২৬২০) থেকে তা আছে ৯:২৩ আয়াতের আলোচনায়। আর ৯:১১৩ আয়াতের আলোচনায় আছে বহু আলেমের কথা, যাঁরা এমন মা-বাবার জন্য তাঁদের জীবদ্দশায় দোয়া করায় কোনো দোষ দেখেননি।"
          },
          {
            "en": "The order of the verse is worth carrying home. It says they will enter it, and only then turns to their families. My own walking comes first, and it may be the gentlest invitation I can give. So three small things for this week. Warm one family tie that has gone cold. Ask Allah, by name, for the guidance and good of someone you love. And look honestly at your own prayer and conduct, since nobody else's faith can stand in for yours.",
            "bn": "আয়াতের ক্রমটা মনে নিয়ে ফেরার মতো। আগে বলা হয়েছে তারা ঢুকবে, তারপর এসেছে পরিবারের কথা। তাই আগে আমার নিজের পথ চলা। হয়তো সেটাই আমার দেওয়া সবচেয়ে কোমল দাওয়াত। এ সপ্তাহের জন্য তিনটি ছোট কাজ। ঠান্ডা হয়ে যাওয়া একটা আত্মীয়তায় উষ্ণতা ফেরান। ভালোবাসেন এমন কারও নাম ধরে আল্লাহর কাছে তাঁর হিদায়াত ও কল্যাণ চান। আর নিজের নামায ও আচরণের দিকে সৎভাবে তাকান, কারণ অন্য কারও ঈমান আপনার ঈমানের জায়গা নিতে পারে না।"
          }
        ]
      }
    ]
  },
  "13:24": {
    "sections": [
      {
        "h": {
          "en": "Spoken at Every Gate",
          "bn": "প্রতিটি দরজায় উচ্চারিত সালাম"
        },
        "p": [
          {
            "en": "The seven words of 13:24 are a quotation, and the verse before names the speakers: the angels, who enter upon the people of the Gardens of 'Adn from every gate. At-Tabari notes that the verb yaquluna, they say, has been left out because the sentence makes it plain, as in 32:12, where the guilty say \"Our Lord, we have seen\" with no verb of saying before it. Ibn Kathir gives the purpose: they come from this side and that to congratulate them, greeting them on the nearness and blessing they have from Allah, and on dwelling in the Home of Peace beside the prophets, messengers and truthful.",
            "bn": "১৩:২৪ আয়াতের সাতটি শব্দ আসলে কারও মুখের কথা। কারা বলছেন, তা আগের আয়াতেই আছে: ফেরেশতারা, যাঁরা আদন জান্নাতের বাসিন্দাদের কাছে প্রতিটি দরজা দিয়ে প্রবেশ করেন। তাবারী লক্ষ করেন, 'ইয়াকূলূন' অর্থাৎ 'তাঁরা বলেন' ক্রিয়াটি এখানে উহ্য। বাক্যের ধরনেই তা বোঝা যায়, তাই মুখে আনার দরকার পড়েনি। ৩২:১২ আয়াতেও তাই: অপরাধীরা বলে 'হে আমাদের রব, আমরা দেখলাম', অথচ তার আগে 'বলবে' শব্দটি নেই। ফেরেশতারা কেন আসেন, ইবন কাসীর তা জানান। এদিক-ওদিক থেকে তাঁরা আসেন জান্নাতে প্রবেশের মোবারকবাদ দিতে। আল্লাহর কাছ থেকে পাওয়া নৈকট্য ও নিয়ামতের জন্য, আর নবী, রাসূল ও সিদ্দীকদের প্রতিবেশী হয়ে দারুস সালামে বসবাসের জন্য, তাঁরা সালাম দিয়ে অভিনন্দন জানান।"
          },
          {
            "en": "The Muyassar on 13:23 gives the same reason in one word, tahni'a, congratulation. Al-Baghawi reports from Muqatil that the angels enter upon them three times in the span of a day and night of this world, bringing gifts from Allah and saying this greeting. At-Tabari reports from 'Abdullah ibn 'Amr (RA) that a palace in the Garden called 'Adn, with towers and meadows around it, has five thousand gates. The report stops with 'Abdullah ibn 'Amr; at-Tabari does not trace it to the Prophet ﷺ.",
            "bn": "মুয়াসসার ১৩:২৩ আয়াতের ব্যাখ্যায় একই কারণ বলে এক শব্দে: তাহনিয়া, অভিনন্দন। বাগাভী মুকাতিল থেকে বর্ণনা করেন, দুনিয়ার এক দিন-রাতের সমান সময়ে ফেরেশতারা তাঁদের কাছে তিনবার আসেন। সঙ্গে থাকে আল্লাহর দেওয়া উপহার, মুখে থাকে এই সালাম। তাবারী আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণনা করেন, জান্নাতে আদন নামে একটি প্রাসাদ আছে, চারপাশে মিনার ও সবুজ মাঠ, তার দরজা পাঁচ হাজার। কথাটি আবদুল্লাহ ইবন আমর পর্যন্তই থেমেছে। তাবারী একে নবী ﷺ পর্যন্ত পৌঁছান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Those the Angels Come For",
          "bn": "যাঁদের জন্য ফেরেশতারা আসেন"
        },
        "p": [
          {
            "en": "Who is greeted is set out in 13:20 to 13:22, which Ibn Kathir's abridged commentary takes as a single passage. They fulfil the covenant of Allah and do not break the pledge. They join what Allah ordered joined, which he reads as being good to relatives without cutting the tie, and kind to the poor and needy; the Muyassar names the same two, kin and the needy. They fear their Lord and dread an evil reckoning. They establish the prayer, keeping its limits, times, bowing and prostration, and spend secretly and openly, which he glosses as in every state, by night and by day.",
            "bn": "কাদের সালাম দেওয়া হচ্ছে, তা বলা আছে ১৩:২০ থেকে ১৩:২২ আয়াতে। ইবন কাসীরের সংক্ষিপ্ত তাফসীর তিনটি আয়াতকে এক অংশ হিসেবে পড়ে। তাঁরা আল্লাহর অঙ্গীকার পূর্ণ করেন, প্রতিশ্রুতি ভাঙেন না। আল্লাহ যা জুড়ে রাখতে বলেছেন তা জুড়ে রাখেন। ইবন কাসীরের ব্যাখ্যায় এর মানে আত্মীয়দের সঙ্গে সদ্ব্যবহার, সম্পর্ক ছিন্ন না করা, আর গরিব-অভাবীর প্রতি দয়া। মুয়াসসারও এই দুটির নাম নেয়: আত্মীয়তা আর অভাবী মানুষ। তাঁরা রবকে ভয় করেন, মন্দ হিসাবের আশঙ্কায় থাকেন। নামায কায়েম করেন তার সীমা, সময়, রুকু ও সিজদা ঠিক রেখে। আর গোপনে ও প্রকাশ্যে খরচ করেন। ইবন কাসীর বলেন, এর মানে সব অবস্থায়, রাতে ও দিনে।"
          },
          {
            "en": "And they repel evil with good. Ibn Kathir explains: when people harm them, they meet it with patience, forbearance, forgiveness and pardon, and he cites 41:34 and 41:35, where repelling with what is better is granted only to those who are patient. Their reward in 13:23 is the Gardens of 'Adn, which he reads as continuous residence. Allah gathers them there with the righteous among their fathers, wives and offspring so that their eyes are comforted, raising the lower in rank without lowering the higher, as in 52:21.",
            "bn": "তাঁরা মন্দকে ঠেকান ভালো দিয়ে। ইবন কাসীর বুঝিয়ে বলেন: মানুষ কষ্ট দিলে তাঁরা জবাব দেন ধৈর্য, সহনশীলতা, ক্ষমা আর মাফ করে দিয়ে। তিনি ৪১:৩৪ ও ৪১:৩৫ আয়াত উদ্ধৃত করেন, যেখানে আল্লাহ জানান, উত্তম দিয়ে মন্দ ঠেকানোর তাওফীক কেবল ধৈর্যশীলরাই পায়। ১৩:২৩ আয়াতে তাঁদের প্রতিদান আদন জান্নাত। ইবন কাসীরের মতে আদন মানে স্থায়ী বসবাস। সেখানে আল্লাহ তাঁদের পিতা, স্ত্রী ও সন্তানদের মধ্যে যাঁরা নেককার, তাঁদের সঙ্গে মিলিয়ে দেন, যাতে চোখ জুড়ায়। নিচের স্তরের জনকে উপরে তুলে আনেন, উপরের জনকে না নামিয়েই, যেমন ৫২:২১ আয়াতে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Report or Prayer",
          "bn": "সংবাদ, না দোয়া"
        },
        "p": [
          {
            "en": "Salamun 'alaykum, peace be upon you. Al-Qurtubi reads it two ways. First as a report: you have been made safe from afflictions and trials. Then, introduced with qila, it is said, as a prayer for their safety to last even though they are already safe: may Allah keep you safe. On that reading, he says, it is a statement whose meaning is a supplication, and it contains an acknowledgement of servanthood. Al-Baghawi keeps both as well: the angels say salamun 'alaykum, and it is said they mean may Allah keep you safe from the harms you used to fear.",
            "bn": "সালামুন আলাইকুম: তোমাদের উপর শান্তি। কুরতুবী একে দুইভাবে পড়েন। প্রথমত সংবাদ হিসেবে: বিপদ-আপদ আর পরীক্ষা থেকে তোমরা নিরাপদ হয়ে গেছ। তারপর 'কীলা', অর্থাৎ 'বলা হয়' কথাটি দিয়ে আনেন দ্বিতীয় পাঠ: এটি দোয়া, যাতে নিরাপত্তা চিরকাল থাকে, যদিও তাঁরা এরই মধ্যে নিরাপদ। অর্থাৎ, আল্লাহ তোমাদের নিরাপদ রাখুন। কুরতুবী বলেন, এ পাঠে বাক্যটি দেখতে সংবাদ, কিন্তু অর্থে দোয়া। আর এর ভেতরে আছে বান্দা হওয়ার স্বীকৃতি। বাগাভীও দুটোই রাখেন। ফেরেশতারা বলেন সালামুন আলাইকুম। আবার বলা হয়, তাঁদের কথার মানে: যেসব বিপদের ভয় তোমরা করতে, আল্লাহ তা থেকে তোমাদের নিরাপদ রাখুন।"
          },
          {
            "en": "The Muyassar calls it a greeting special to them, and glosses it: you are safe from every evil because of your patience in obedience to Allah. Ma'arif renders it as eternal security from all hardships. As-Sa'di reads it most fully: safety and greeting from Allah have come down upon you and are yours, and that contains the removal of everything disliked and entails the arrival of everything loved. Between them, his two clauses cover a whole life's wanting: to be spared what hurts and to reach what is loved.",
            "bn": "মুয়াসসার একে বলে তাঁদের জন্য বিশেষ অভিবাদন। ব্যাখ্যা দেয় এভাবে: আল্লাহর আনুগত্যে তোমাদের ধৈর্যের কারণে সব অনিষ্ট থেকে তোমরা নিরাপদ। মাআরিফুল কুরআন এর অর্থ করে সব কষ্ট থেকে চিরস্থায়ী নিরাপত্তা। সবচেয়ে পূর্ণ পাঠ সা'দীর। তাঁর ভাষায়, আল্লাহর পক্ষ থেকে নিরাপত্তা ও অভিবাদন তোমাদের উপর নেমে এসেছে, তোমাদের হয়ে গেছে। এর মধ্যে আছে সব অপছন্দের জিনিস দূর হওয়া, আর এর অনিবার্য ফল সব প্রিয় জিনিস পাওয়া। তাঁর দুটি কথায় ধরা পড়ে মানুষের সারা জীবনের চাওয়া: যা কষ্ট দেয় তা থেকে রেহাই, আর যা ভালোবাসে তার নাগাল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reason Named at the Door",
          "bn": "দরজায় দেওয়া কারণ"
        },
        "p": [
          {
            "en": "Bima sabartum: for what you patiently endured. Al-Qurtubi explains the grammar. Ma with the verb stands for a verbal noun, so the phrase means by your patience. The preposition bi attaches to the sense of salamun 'alaykum, or else to something left unsaid: this honour is by your patience. Either way the greeting carries a reason. As-Sa'di says it outright: your patience is what brought you to these high stations and these precious gardens.",
            "bn": "বিমা সাবারতুম: তোমরা যে ধৈর্য ধরেছিলে, তার বিনিময়ে। কুরতুবী ব্যাকরণটা খুলে বলেন। ক্রিয়ার সঙ্গে 'মা' মিলে মাসদারের অর্থ দেয়, অর্থাৎ কাজটির নাম বোঝায়। ফলে মানে দাঁড়ায়, তোমাদের ধৈর্যের কারণে। 'বি' অব্যয়টি যুক্ত সালামুন আলাইকুমের অর্থের সঙ্গে। নয়তো যুক্ত এমন এক কথার সঙ্গে যা উহ্য: এই সম্মান তোমাদের ধৈর্যের জন্য। যেভাবেই পড়া হোক, সালামের সঙ্গে একটা কারণ জুড়ে আছে। সা'দী সোজাসুজি বলেন: তোমাদের ধৈর্যই তোমাদের এই উঁচু মর্যাদা আর মহামূল্যবান বাগানে পৌঁছে দিয়েছে।"
          },
          {
            "en": "Set beside 13:20 to 13:22, the choice stands out. Those verses list keeping the covenant, joining ties, fear of the Lord, prayer, spending and repelling evil with good, and the greeting names one quality alone. None of the commentaries read here says why. A reader may notice that 41:35, which Ibn Kathir cited on repelling evil, ties that very quality to patience, and wonder whether patience is what holds the rest in place. That is a reflection on the verses, not a reading any commentator here gives.",
            "bn": "১৩:২০ থেকে ১৩:২২ আয়াতের পাশে রাখলে বেছে নেওয়াটা চোখে পড়ে। সেখানে আছে অঙ্গীকার রক্ষা, সম্পর্ক জোড়া, রবের ভয়, নামায, খরচ আর ভালো দিয়ে মন্দ ঠেকানো। অথচ সালামে নাম এসেছে কেবল একটি গুণের। কেন, তা এখানে পড়া কোনো তাফসীর বলে না। পাঠক হয়তো লক্ষ করবেন, মন্দ ঠেকানোর আলোচনায় ইবন কাসীর যে ৪১:৩৫ আয়াত এনেছেন, সেখানে ঠিক ওই গুণটিকেই ধৈর্যের সঙ্গে বেঁধে দেওয়া আছে। তাহলে কি ধৈর্যই বাকিগুলোকে ধরে রাখে? এটা আয়াত নিয়ে ভাবনা মাত্র, এখানকার কোনো মুফাসসিরের ব্যাখ্যা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience, but of Which Kind",
          "bn": "কোন ধৈর্যের কথা"
        },
        "p": [
          {
            "en": "Which patience is meant, the commentators do not settle, and al-Qurtubi lays the options out. Patience on Allah's command and prohibition, from Sa'id ibn Jubayr. On poverty in this world, from Abu 'Imran al-Jawni. On jihad in Allah's path, supported by a report he cites. From the excesses of the world, from al-Hasan al-Basri. In holding to obedience and leaving sin, the sense he gives from al-Fudayl ibn 'Iyad. From what you love when you lose it, from Ibn Zayd. He adds a seventh possibility of his own: patience from following desires.",
            "bn": "কোন ধৈর্যের কথা বলা হচ্ছে, মুফাসসিররা তা এক কথায় মীমাংসা করেননি। কুরতুবী মতগুলো সাজিয়ে দেন। সাঈদ ইবন জুবায়রের মতে আল্লাহর আদেশ ও নিষেধ মানায় ধৈর্য। আবূ ইমরান আল-জাওনীর মতে দুনিয়ার দারিদ্র্যে ধৈর্য। আরেক মতে আল্লাহর পথে জিহাদে ধৈর্য, যার পক্ষে তিনি একটি বর্ণনা আনেন। হাসান বসরীর মতে দুনিয়ার বাড়তি জিনিস থেকে বিরত থাকার ধৈর্য। ফুদাইল ইবন ইয়াদ থেকে তিনি যে অর্থ আনেন, তা হলো আনুগত্য আঁকড়ে থাকা আর গুনাহ ছেড়ে দেওয়া। ইবন যায়দের মতে প্রিয় জিনিস হারালে তাতে ধৈর্য। সপ্তম একটি সম্ভাবনা কুরতুবী নিজে যোগ করেন: প্রবৃত্তির পেছনে না ছোটার ধৈর্য।"
          },
          {
            "en": "At-Tabari, in his own voice, takes it as patience in obedience to your Lord in this world, and says the people of interpretation said much the same. His reports do not always match al-Qurtubi's. In at-Tabari, Abu 'Imran al-Jawni says on your religion, not on poverty. Ibn Zayd there gives a threefold answer: they were patient with what Allah loves and put it first, patient away from what He disliked and forbade, and patient under what weighed on them that He loved. He then recited 76:12 to 76:22, where Allah rewards them for what they patiently endured.",
            "bn": "তাবারী নিজের ভাষায় একে বলেন দুনিয়াতে রবের আনুগত্যে ধৈর্য, আর জানান, তাফসীরবিদরাও প্রায় এমনটিই বলেছেন। তবে তাঁর বর্ণনাগুলো সবসময় কুরতুবীর সঙ্গে মেলে না। তাবারীতে আবূ ইমরান আল-জাওনী বলেন 'তোমাদের দ্বীনের উপর', দারিদ্র্যের কথা সেখানে নেই। আর ইবন যায়দ সেখানে তিন দিক থেকে উত্তর দেন। আল্লাহ যা ভালোবাসেন, তাঁরা ধৈর্য ধরে তা আগে রেখেছেন। আল্লাহ যা অপছন্দ ও হারাম করেছেন, ধৈর্য ধরে তা থেকে দূরে থেকেছেন। আর যা তাঁদের কাছে ভারী লেগেছে অথচ আল্লাহর প্রিয়, তাতেও ধৈর্য ধরেছেন। এরপর তিনি ৭৬:১২ থেকে ৭৬:২২ পর্যন্ত তেলাওয়াত করেন, যেখানে আল্লাহ তাঁদের ধৈর্যের প্রতিদান দেন।"
          },
          {
            "en": "The Muyassar on this verse says patience in obedience to Allah; on 13:22 it widens to patience under harm and in obedience, and away from sin. Al-Qurtubi also reports from 'Abdullah ibn Salam and 'Ali ibn al-Husayn a scene on the Day of Resurrection. A caller summons the people of patience, and they set off for the Garden before the reckoning. Angels meet them and ask what their patience was. They answer: we held ourselves to obedience to Allah, held ourselves back from disobeying Him, and held firm under trial and hardship in the world.",
            "bn": "মুয়াসসার এই আয়াতে বলে আল্লাহর আনুগত্যে ধৈর্য। ১৩:২২ আয়াতে তার পরিসর বড়: কষ্টে ধৈর্য, আনুগত্যে ধৈর্য, আর গুনাহ থেকে বিরত থাকার ধৈর্য। কুরতুবী আবদুল্লাহ ইবন সালাম (রাঃ) ও আলী ইবনুল হুসাইন থেকে কিয়ামতের দিনের একটি দৃশ্যও বর্ণনা করেন। এক ঘোষক ডাক দেয়, ধৈর্যশীলরা উঠে দাঁড়াক। কিছু মানুষ উঠে দাঁড়ায়, আর হিসাবের আগেই জান্নাতের দিকে রওনা হয়। ফেরেশতারা পথে তাদের থামিয়ে জিজ্ঞেস করেন, তোমাদের ধৈর্য কী ছিল? তারা বলে: আমরা নিজেদের আল্লাহর আনুগত্যে ধরে রেখেছি, তাঁর নাফরমানি থেকে ফিরিয়ে রেখেছি, আর দুনিয়ার বিপদ ও পরীক্ষায় অটল রেখেছি।"
          },
          {
            "en": "The two narrators end it differently. In Ibn Salam's version the angels reply with this verse: salamun 'alaykum bima sabartum. In 'Ali ibn al-Husayn's they say: enter the Garden, and excellent is the reward of the workers, words that close 39:74. Al-Qurtubi gives it as the two men's own words, with no chain and no grading. Among the commentaries read here, it is the only place where the three kinds of patience stand side by side.",
            "bn": "দুজন বর্ণনাকারী শেষটা বলেন দুইভাবে। ইবন সালামের বর্ণনায় ফেরেশতারা জবাব দেন এই আয়াত দিয়েই: সালামুন আলাইকুম বিমা সাবারতুম। আলী ইবনুল হুসাইনের বর্ণনায় তাঁরা বলেন: জান্নাতে প্রবেশ করো, আমলকারীদের প্রতিদান কতই না উত্তম। এ কথাগুলো দিয়েই ৩৯:৭৪ আয়াত শেষ হয়। কুরতুবী এটি দুজনের নিজেদের কথা হিসেবে আনেন, কোনো সনদ বা মান উল্লেখ করেন না। এখানে পড়া তাফসীরগুলোর মধ্যে কেবল এই বর্ণনাতেই ধৈর্যের তিনটি ধরন পাশাপাশি দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "First Through the Gates",
          "bn": "দরজা পেরিয়ে প্রথম যাঁরা"
        },
        "p": [
          {
            "en": "Ibn Kathir also brings, from Imam Ahmad, a report through 'Abdullah ibn 'Amr ibn al-'As (RA) about who enters the Garden first. Its subject is the poor emigrants and the angels who are sent to greet them, and it is placed here because it closes with the words of this verse. Ibn Kathir gives no grading for it, so only its topic is named and nothing is built on it. The verse itself already carries the scene: angels coming in on them from every gate, with peace on their lips and the reason for it.",
            "bn": "ইবন কাসীর ইমাম আহমাদ থেকে আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন, জান্নাতে সবার আগে কারা প্রবেশ করবে তা নিয়ে। তার বিষয় গরিব মুহাজিররা, আর তাঁদের সালাম জানাতে পাঠানো ফেরেশতারা। বর্ণনাটি শেষ হয় এ আয়াতের কথা দিয়ে, তাই এখানে আনা হয়েছে। ইবন কাসীর এর কোনো মান উল্লেখ করেননি। তাই শুধু বিষয়টুকু বলা হলো, এর উপর কিছু দাঁড় করানো হলো না। দৃশ্যটি আয়াতেই আছে: প্রতিটি দরজা দিয়ে ফেরেশতারা আসছেন, মুখে সালাম, আর সঙ্গে সালামের কারণ।"
          },
          {
            "en": "Two other forms of it travel in the commentaries. Ibn Kathir adds one through at-Tabarani, and al-Qurtubi gives one from 'Abdullah ibn 'Umar (RA) that speaks of the mujahidun, the strivers, in place of the poor emigrants. Neither commentator grades them, so they too are only mentioned. Al-Qurtubi sets his beside one reading of the patience named in this verse, patience in striving in Allah's path, which is one of several he lists. None of the commentaries read here cites a hadith on this verse from al-Bukhari, Muslim or the four Sunan.",
            "bn": "তাফসীরে এর আরও দুটি রূপ পাওয়া যায়। ইবন কাসীর একটি আনেন তাবারানীর সূত্রে। কুরতুবী একটি আনেন আবদুল্লাহ ইবন উমর (রাঃ) থেকে, যেখানে গরিব মুহাজিরদের জায়গায় মুজাহিদদের কথা। দুজনের কেউই এগুলোর মান উল্লেখ করেননি, তাই এগুলোও শুধু উল্লেখ করা হলো। কুরতুবী তাঁর বর্ণনাটি রাখেন এ আয়াতের ধৈর্যের একটি ব্যাখ্যার পাশে: আল্লাহর পথে সংগ্রামে ধৈর্য। তাঁর তালিকার কয়েকটি ব্যাখ্যার এটি একটি। এখানে পড়া কোনো তাফসীরই এ আয়াতে বুখারী, মুসলিম বা চারটি সুনান গ্রন্থের কোনো হাদীস আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Narrated Scenes",
          "bn": "বর্ণনায় দুটি দৃশ্য"
        },
        "p": [
          {
            "en": "An account from Abu Umamah (RA), carried by at-Tabari, Ibn Kathir and al-Baghawi, pictures the angel's visit. The believer reclines on his couch between two rows of servants, a gated door at their end. An angel comes asking leave; the farthest servant tells the next, and the word passes along to the believer, who says, let him in. The permission passes back to the door, and the angel enters, greets him and leaves. These are Abu Umamah's own words, not a saying of the Prophet ﷺ.",
            "bn": "আবূ উমামা (রাঃ)-এর একটি বর্ণনা তাবারী, ইবন কাসীর ও বাগাভী তিনজনই আনেন, যেখানে ফেরেশতার আগমনের ছবি আছে। মুমিন জান্নাতে নিজের আসনে হেলান দিয়ে বসে আছেন। দুপাশে খাদেমদের দুই সারি, সারির শেষ মাথায় একটি দরজা। একজন ফেরেশতা এসে প্রবেশের অনুমতি চান। সবচেয়ে দূরের খাদেম কথাটা পাশের জনকে বলে, আর এভাবে তা মুখে মুখে মুমিনের কাছে পৌঁছায়। তিনি বলেন, আসতে দাও। অনুমতিও একইভাবে ফিরে যায় দরজা পর্যন্ত। ফেরেশতা ঢুকে সালাম দেন, তারপর চলে যান। কথাগুলো আবূ উমামার নিজের, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "The other scene is in this world. At-Tabari narrates from Muhammad ibn Ibrahim that the Prophet ﷺ used to visit the graves of the martyrs and greet them with the words of this verse. Al-Qurtubi relays it too, and adds a version from al-Bayhaqi through Abu Hurayrah (RA); Ibn Kathir says only that it has come in the hadith. None of the three grades it, and at-Tabari's chain stops at Muhammad ibn Ibrahim without naming a Companion above him, so only its topic is given here. In both scenes the commentators are following the greeting itself, salamun 'alaykum bima sabartum.",
            "bn": "অন্য দৃশ্যটি এই দুনিয়ার। তাবারী মুহাম্মাদ ইবন ইবরাহীম থেকে বর্ণনা করেন, নবী ﷺ শহীদদের কবরে যেতেন আর এ আয়াতের কথাগুলো দিয়ে তাঁদের সালাম দিতেন। কুরতুবীও এটি আনেন, সঙ্গে যোগ করেন বায়হাকী থেকে আবূ হুরায়রা (রাঃ)-এর সূত্রে একটি রূপ। ইবন কাসীর শুধু বলেন, হাদীসে এমন এসেছে। তিনজনের কেউই এর মান উল্লেখ করেন না। তাবারীর সনদ থেমেছে মুহাম্মাদ ইবন ইবরাহীমে, তাঁর উপরে কোনো সাহাবীর নাম নেই। তাই এখানে শুধু বিষয়টুকু বলা হলো। দুটি দৃশ্যেই তাফসীরকারেরা অনুসরণ করছেন সালামটিকেই: সালামুন আলাইকুম বিমা সাবারতুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Excellent Is the Sequel",
          "bn": "শেষ ঘরটি কত উত্তম"
        },
        "p": [
          {
            "en": "Fa-ni'ma 'uqba ad-dar: and excellent is the final outcome of the home. Which home? Al-Qurtubi's first reading: excellent is the outcome of the home you were in, where you did what brought you to this; 'uqba is then a noun, and ad-dar is this world. Abu 'Imran al-Jawni, in both at-Tabari and al-Qurtubi, says: the Garden in place of the Fire, and al-Qurtubi has from him a second wording, the Garden in place of this world. The Muyassar makes the home the reward itself: excellent is the outcome of the home, the Garden.",
            "bn": "ফানি'মা উকবাদ দার: শেষ ঘরটি কতই না উত্তম। কোন ঘর? কুরতুবীর প্রথম পাঠে: যে ঘরে তোমরা ছিলে, তার পরিণাম কত উত্তম। সেখানে তোমরা এমন আমল করেছ, যা তোমাদের এখানে এনেছে। এ পাঠে 'উকবা' শব্দটি ইসম, আর 'দার' মানে দুনিয়া। আবূ ইমরান আল-জাওনী, তাবারী ও কুরতুবী দুজনের বর্ণনাতেই, বলেন: জাহান্নামের বদলে জান্নাত। কুরতুবী তাঁর থেকে দ্বিতীয় একটি ভাষ্যও আনেন: দুনিয়ার বদলে জান্নাত। মুয়াসসার ঘরটিকেই প্রতিদান ধরে: ঘরের পরিণাম কত উত্তম, অর্থাৎ জান্নাত।"
          },
          {
            "en": "The phrase is not new here. It closed 13:22: for those is 'uqba ad-dar, which the Muyassar there glosses as the praised outcome in the Hereafter. What was said about them is now said to them. As-Sa'di turns it toward the reader: whoever is sincere to himself and values himself should strive against his self, hoping it takes a share of the traits of the people of understanding of 13:19, and wins this home. For its like, he says, echoing 37:61 and 83:26, let the workers work and the competitors compete.",
            "bn": "কথাটি এখানে নতুন নয়। ১৩:২২ আয়াত এ কথা দিয়েই শেষ হয়েছিল: তাদের জন্যই উকবাদ দার। মুয়াসসার সেখানে এর অর্থ করে আখেরাতের প্রশংসিত পরিণাম। যা তাঁদের সম্পর্কে বলা হয়েছিল, এখন তা বলা হচ্ছে তাঁদেরকেই। সা'দী কথাটা পাঠকের দিকে ফেরান। যে নিজের মঙ্গল চায়, নিজেকে মূল্যবান মনে করে, তার উচিত নফসের সঙ্গে লড়াই করা। হয়তো তাতে ১৩:১৯ আয়াতের বুদ্ধিমানদের গুণের কিছু ভাগ সে পাবে, আর এই ঘর লাভ করবে। ৩৭:৬১ ও ৮৩:২৬ আয়াতের সুরে তিনি বলেন: এমন ঘরের জন্যই আমলকারীরা আমল করুক, প্রতিযোগীরা প্রতিযোগিতা করুক।"
          },
          {
            "en": "The next verse, 13:25, turns at once to the opposite: those who break Allah's covenant after pledging it, sever what He ordered joined and spread corruption have the curse and su' ad-dar, the evil home. That verse describes what it describes and licenses nothing against any living person or community. Read beside 13:24, it is a measure to hold oneself against, not a label to put on anyone else.",
            "bn": "পরের আয়াত, ১৩:২৫, সঙ্গে সঙ্গে উল্টো দিকে ফেরে। যারা অঙ্গীকারের পর আল্লাহর প্রতিশ্রুতি ভাঙে, আল্লাহ যা জুড়তে বলেছেন তা ছিন্ন করে আর জমিনে অশান্তি ছড়ায়, তাদের জন্য লানত আর মন্দ ঘর, সূউদ দার। আয়াতটি যা বর্ণনা করে কেবল তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। ১৩:২৪ আয়াতের পাশে রেখে পড়লে এটি নিজেকে মাপার মানদণ্ড, অন্য কারও গায়ে লাগানোর তকমা নয়।"
          }
        ]
      }
    ]
  },
  "13:25": {
    "sections": [
      {
        "h": {
          "en": "The Same Words, Turned Over",
          "bn": "একই কথা, উল্টো পিঠে"
        },
        "p": [
          {
            "en": "Wa-alladhina yanqudun 'ahd Allah min ba'di mithaqih: and those who break the covenant of Allah after its firm making. This second portrait borrows its words from the first. In 13:20 they fulfil the covenant of Allah and do not break the pledge; here they break it. In 13:21 they join ma amara Allahu bihi an yusal, what Allah ordered to be joined; here they cut it, in the same phrase word for word. Al-Qurtubi explains the placing: having mentioned those who keep His covenant and what is theirs, He mentioned their opposite.",
            "bn": "ওয়াল্লাযীনা ইয়ানকুদূনা আহদাল্লাহি মিন বা'দি মীসাকিহ: আর যারা আল্লাহর অঙ্গীকার পাকা করার পর তা ভেঙে ফেলে। এখানে শুরু হলো দ্বিতীয় ছবি, আর তার শব্দগুলো ধার নেওয়া প্রথম ছবি থেকে। ১৩:২০ আয়াতে তারা আল্লাহর অঙ্গীকার পূর্ণ করে, প্রতিশ্রুতি ভাঙে না। এখানে তারা তা ভাঙে। ১৩:২১ আয়াতে তারা জুড়ে রাখে মা আমারাল্লাহু বিহী আন ইউসাল, আল্লাহ যা জুড়ে রাখতে বলেছেন। এখানে হুবহু সেই কথাটাই এসেছে, কিন্তু তারা তা কাটে। কুরতুবী এই বিন্যাসের কারণ বলে দেন: যারা অঙ্গীকার রাখে তাদের কথা ও তাদের প্রাপ্য বলার পর তিনি তাদের বিপরীত দলের কথা বললেন।"
          },
          {
            "en": "This, says Ibn Kathir, is the condition of the wretched, with their traits and where they end up in the Hereafter. Their end runs opposite to the believers' end, just as their traits ran opposite in this life. The three acts also stand in 2:27, where the sentence closes with loss rather than a curse. The reflection on 2:27 sets out the wider debate over which covenant is meant; this page keeps to what the commentaries say here.",
            "bn": "ইবন কাসীরের কথায়, এ হলো হতভাগাদের অবস্থা, তাদের স্বভাব আর আখেরাতে তাদের পরিণতি। মুমিনরা যেখানে পৌঁছান, এরা পৌঁছায় তার উল্টো জায়গায়, ঠিক যেমন দুনিয়াতে এদের স্বভাব ছিল তাঁদের স্বভাবের উল্টো। কাজ তিনটি ২:২৭ আয়াতেও আছে, তবে সেখানে বাক্য শেষ হয়েছে ক্ষতির কথায়, লানতে নয়। কোন অঙ্গীকার বোঝানো হয়েছে তা নিয়ে বড় আলোচনাটা আছে ২:২৭ আয়াতের আলোচনায়। এই পাতা থাকছে তাফসীরগুলো এ আয়াতে যা বলেছে তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Tied This Knot",
          "bn": "গিঁটটা বাঁধল কে"
        },
        "p": [
          {
            "en": "At-Tabari explains the breaking by conduct: going against Allah's command and acting in disobedience to Him. Al-Muyassar names the heart of the covenant, singling Allah out in worship. Ma'arif al-Qur'an begins there too, with the pledge all spirits gave about His lordship and oneness, which disbelievers and polytheists broke when they took other objects of worship. Then it widens: the words la ilaha illa Allah are themselves a great pledge, and under them fall all the rules taught by Allah and His Messenger ﷺ. Departing from a binding command is a breach of that trust.",
            "bn": "তাবারী অঙ্গীকার ভাঙাকে বোঝান আচরণ দিয়ে: আল্লাহর আদেশের বিরুদ্ধে যাওয়া আর তাঁর নাফরমানির কাজ করা। মুয়াসসার অঙ্গীকারের মূল কথাটা বলে: ইবাদতে আল্লাহকে এক রাখা। মাআরিফুল কুরআনও সেখান থেকেই শুরু করে। সব রূহ আল্লাহর রব হওয়া ও একত্ব নিয়ে যে কথা দিয়েছিল, কাফির ও মুশরিকরা অন্য কিছুর ইবাদত ধরে তা ভেঙেছে। এরপর পরিধি বাড়ে: লা ইলাহা ইল্লাল্লাহ কথাটাই এক বড় অঙ্গীকার, আর আল্লাহ ও তাঁর রাসূল ﷺ যত বিধান শিখিয়েছেন সবই তার ভেতরে। অবশ্যপালনীয় কোনো আদেশ থেকে সরে যাওয়া তাই সেই আমানতের খেলাফ।"
          },
          {
            "en": "Min ba'di mithaqih, after its firm making, raises a quieter question: who made it firm? At-Tabari says they did. It is after they had bound themselves to Allah to act on what He charged them with, and al-Muyassar agrees that they had confirmed it upon themselves. As-Sa'di looks from the other side: it is after Allah had confirmed it upon them at the hands of His messengers, and pressed it on them strongly. Read together, they describe a knot pulled tight from both ends, by the One who asked and by those who agreed.",
            "bn": "মিন বা'দি মীসাকিহ, পাকা করার পর। এতে একটা নীরব প্রশ্ন আছে: পাকা করল কে? তাবারী বলেন, তারা নিজেরাই। আল্লাহ যে দায়িত্ব দিয়েছেন তা পালন করবে বলে তারা তাঁর কাছে নিজেদের বেঁধে ফেলেছিল, তারপর ভেঙেছে। মুয়াসসারও বলে, তারা নিজেদের উপর তা পাকা করে নিয়েছিল। সা'দী দেখেন অন্য দিক থেকে: আল্লাহ তাঁর রাসূলদের হাতে তাদের উপর তা পাকা করেছিলেন, জোর দিয়ে চাপিয়েছিলেন। একসঙ্গে পড়লে মনে হয়, গিঁটটা টানা হয়েছে দুই দিক থেকে: যিনি চেয়েছেন তাঁর দিক থেকে, আর যারা রাজি হয়েছে তাদের দিক থেকে।"
          },
          {
            "en": "As-Sa'di then describes their answer: not compliance and surrender, but turning away and falling short. Al-Qurtubi says that breaking the pledge is leaving what it commands, and adds a second view, introduced with qila, it is said: it is neglecting their minds, not using them to reflect so as to come to know Allah. That view puts the first break inside a person, before any visible act, and it sits well beside 13:19, where only people of understanding take heed.",
            "bn": "তারা কীভাবে সাড়া দিল, সা'দী তা-ও বলেন। মেনে নেওয়া আর আত্মসমর্পণ দিয়ে নয়, তারা অঙ্গীকারের জবাব দিয়েছে মুখ ফিরিয়ে আর ঘাটতি রেখে। কুরতুবীর কথায়, প্রতিশ্রুতি ভাঙা মানে তার আদেশ ছেড়ে দেওয়া। সঙ্গে 'কীলা', অর্থাৎ 'বলা হয়', বলে তিনি আরেকটি মত আনেন: নিজেদের বুদ্ধিকে অবহেলা করা, আল্লাহকে চেনার জন্য তা দিয়ে চিন্তা না করা। এই মতে প্রথম ভাঙনটা ঘটে মানুষের ভেতরে, চোখে পড়ার মতো কোনো কাজের আগেই। ১৩:১৯ আয়াতের সঙ্গে কথাটা ভালো মেলে, যেখানে উপদেশ নেয় কেবল বুদ্ধিমানরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Kin, Prophets and Every Right",
          "bn": "আত্মীয়, নবীগণ আর সব হক"
        },
        "p": [
          {
            "en": "Wa-yaqta'una ma amara Allahu bihi an yusal: and they cut what Allah ordered to be joined. The verse does not name the thing cut, and the commentators fill it differently. At-Tabari says it is the rahm, the kinship Allah commanded them to join. Al-Baghawi puts another reading first: they believe in some of the prophets and deny others; then, as a second view, they cut kinship. Al-Qurtubi sets the two side by side without choosing, ties of kinship and faith in all the prophets. Al-Muyassar says ties of kinship and other things besides.",
            "bn": "ওয়া ইয়াকতাঊনা মা আমারাল্লাহু বিহী আন ইউসাল: আর আল্লাহ যা জুড়ে রাখতে বলেছেন, তারা তা কাটে। কী কাটা হলো, আয়াত তার নাম নেয়নি, আর তাফসীরকারেরা জায়গাটা ভরেন ভিন্নভাবে। তাবারী বলেন, এ হলো রেহেম, যে আত্মীয়তা জুড়ে রাখার আদেশ আল্লাহ তাদের দিয়েছেন। বাগাভী আগে আনেন অন্য ব্যাখ্যা: তারা কোনো নবীকে মানে, কোনো নবীকে অস্বীকার করে। আত্মীয়তা কাটার কথা আসে তাঁর দ্বিতীয় মত হিসেবে। কুরতুবী বাছাই না করে দুটি পাশাপাশি রাখেন: আত্মীয়তা, আর সব নবীর উপর ঈমান। মুয়াসসার বলে আত্মীয়তার সম্পর্ক এবং আরও অন্য কিছু।"
          },
          {
            "en": "As-Sa'di starts higher. They did not join what lies between them and their Lord by faith and good deeds, nor did they join their kin, nor discharge people's rights. Every item on his list is something left undone. Ma'arif al-Qur'an likewise begins with the bond to Allah and His Messenger ﷺ, which is cut by going against their commands, and then counts the people whose rights are owed: mother, father, brother, sister, neighbour. Cutting, on this account, need not be a quarrel. A right that is never paid and a visit that is never made can do it in silence.",
            "bn": "সা'দী শুরু করেন আরও উপর থেকে। ঈমান আর নেক আমল দিয়ে তারা নিজেদের ও রবের মাঝের সম্পর্ক জোড়েনি, আত্মীয়তাও জোড়েনি, মানুষের হকও আদায় করেনি। তাঁর তালিকার প্রতিটি জিনিসই না-করা কাজ। মাআরিফুল কুরআনও প্রথমে আনে আল্লাহ ও তাঁর রাসূল ﷺ-এর সঙ্গে সম্পর্ক, যা কাটে তাঁদের আদেশের বিরুদ্ধে গেলে। তারপর গোনে যাদের হক পাওনা: মা, বাবা, ভাই, বোন, প্রতিবেশী। এই হিসাবে সম্পর্ক কাটতে ঝগড়া লাগে না। যে হক কোনোদিন দেওয়া হলো না, যে বাড়িতে কোনোদিন যাওয়া হলো না, নিঃশব্দে তাতেই সম্পর্ক কেটে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Two Breaks Let Loose",
          "bn": "দুই ভাঙন থেকে যা ছড়ায়"
        },
        "p": [
          {
            "en": "Wa-yufsiduna fi al-ard: and they spread corruption on earth. At-Tabari explains their corruption as acting in disobedience to Allah, and al-Baghawi and al-Muyassar say the same. Al-Qurtubi has disbelief and the committing of sins. As-Sa'di lists the same pair, then adds barring others from the path of Allah and wanting that path to be crooked. His addition shows the damage reaching others who were trying to walk straight.",
            "bn": "ওয়া ইউফসিদূনা ফিল আরদ: আর তারা যমীনে ফাসাদ ছড়ায়। তাবারীর ব্যাখ্যায় তাদের ফাসাদ হলো আল্লাহর নাফরমানির কাজ করা। বাগাভী ও মুয়াসসারও তা-ই বলেন। কুরতুবী বলেন কুফর ও গুনাহে জড়ানোর কথা। সা'দী এ দুটির সঙ্গে আরও যোগ করেন আল্লাহর পথ থেকে অন্যদের আটকানো আর সেই পথকে বাঁকা দেখতে চাওয়া। তাঁর বাড়তি কথাটা দেখায়, ক্ষতিটা গিয়ে লাগে সেই মানুষদের গায়েও যারা সোজা পথে হাঁটতে চাইছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an asks how the three traits relate, and answers that the third is really the outcome of the first two. People who disregard the pledges they give, whether to Allah or to His servants, and who take no account of anyone's rights or relationships, will plainly cause others pain and loss. It can go as far as mutual fighting and killing, and that, it says, is the worst corruption they inflict on this earth. So the verse can be read as a sequence: a word broken, then a bond, then the peace of everyone living nearby.",
            "bn": "তিনটি স্বভাবের পরস্পর সম্পর্ক কী, মাআরিফুল কুরআন তা নিয়ে কথা বলে। তার উত্তর: তৃতীয়টি আসলে প্রথম দুটির ফল। যারা আল্লাহকে বা তাঁর বান্দাদের দেওয়া কথার তোয়াক্কা করে না, কারও হক বা সম্পর্কের হিসাব রাখে না, তাদের হাতে অন্যেরা কষ্ট পাবে, লোকসান গুনবে, এটা জানা কথা। ব্যাপারটা পরস্পর মারামারি আর খুনোখুনি পর্যন্ত গড়াতে পারে। যমীনে তাদের ছড়ানো সবচেয়ে খারাপ ফাসাদ সেটাই। আয়াতটা তাই ধাপে ধাপেও পড়া যায়: আগে ভাঙে কথা, তারপর সম্পর্ক, তারপর আশপাশের সবার শান্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn 'Abbas Names Three Sins",
          "bn": "ইবন আব্বাসের গোনা তিন গুনাহ"
        },
        "p": [
          {
            "en": "At-Tabari reports with his chain a saying of Ibn 'Abbas (RA) that rests partly on this verse. The gravest of the major sins, he said, is associating partners with Allah, and he recited 22:31, where whoever does so is as though he had fallen from the sky and the birds had snatched him away. To it he joined breaking the covenant and cutting kinship, because Allah says: theirs is the curse, and theirs the evil home. He glossed that last phrase as the evil outcome. At-Tabari gives this as Ibn 'Abbas's own words, not a saying of the Prophet ﷺ, and adds no grading.",
            "bn": "ইবন আব্বাস (রাঃ)-এর একটি কথা তাবারী নিজের সনদে এনেছেন, যার একটা ভিত্তি এই আয়াত। তিনি বলেন, কবীরা গুনাহের মধ্যে সবচেয়ে বড় আল্লাহর সঙ্গে শরিক করা। প্রমাণ হিসেবে তিনি পড়েন ২২:৩১: যে তা করে, সে যেন আসমান থেকে পড়ে গেল আর পাখি তাকে ছোঁ মেরে নিয়ে গেল। এর সঙ্গে তিনি জুড়ে দেন অঙ্গীকার ভাঙা ও আত্মীয়তা কাটাকে, কারণ আল্লাহ বলেন: তাদের জন্য লানত, আর তাদের জন্য মন্দ ঘর। শেষ কথাটির অর্থ তিনি করেন মন্দ পরিণতি। তাবারী এটি এনেছেন ইবন আব্বাসের নিজের কথা হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়। সনদের মান নিয়ে তিনি কিছু বলেননি।"
          },
          {
            "en": "Ma'arif al-Qur'an closes its notes on the passage with a similar inference: breaking pledges and severing the bonds of kinship bring on the divine curse and the evil abode. Two failures that many people would call private are set in one sentence with corruption across the earth, and Ibn 'Abbas (RA) set them in one breath with the sin he called the gravest.",
            "bn": "এ অংশের আলোচনা মাআরিফুল কুরআন শেষ করে কাছাকাছি এক সিদ্ধান্তে: কথা দিয়ে ভাঙা আর আত্মীয়তার বন্ধন কাটা আল্লাহর লানত ও মন্দ আবাস ডেকে আনে। অনেকে যে দুটি ত্রুটিকে একান্ত ব্যক্তিগত ভাবেন, এ আয়াতে তা এক বাক্যে বসেছে যমীনজুড়ে ফাসাদের সঙ্গে। আর ইবন আব্বাস (রাঃ) যে গুনাহকে সবচেয়ে বড় বলেছেন, তার সঙ্গে একই নিঃশ্বাসে এ দুটির নাম নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Described by Acts, Not Names",
          "bn": "নাম নয়, কাজের বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Baghawi says of the covenant-breakers: this is about the disbelievers. Ibn Kathir turns to the hypocrites. Beside the verse he sets the hadith of the hypocrite's three signs, with another narration that adds betraying a covenant and quarrelling without restraint; the first stands in the reflection on 63:1, and a fuller hadith of four traits under 13:20. He closes with Abu al-'Aliyah's six traits of the hypocrites, told in the reflection on 2:27.",
            "bn": "অঙ্গীকার ভঙ্গকারীদের নিয়ে বাগাভী বলেন, কথাটা কাফিরদের সম্পর্কে। ইবন কাসীর তাকান মুনাফিকদের দিকে। আয়াতের পাশে তিনি রাখেন মুনাফিকের তিনটি আলামতের হাদীস, সঙ্গে আরেক বর্ণনা, যেখানে যোগ হয়েছে চুক্তি করে বিশ্বাসঘাতকতা আর ঝগড়ায় সীমা ছাড়ানো। প্রথমটির ভাষ্য আছে ৬৩:১ আয়াতের আলোচনায়, আর চারটি স্বভাবের পূর্ণতর হাদীসটি ১৩:২০ আয়াতের আলোচনায়। শেষে তিনি আনেন আবুল আলিয়ার গোনা মুনাফিকদের ছয়টি স্বভাব, যা বলা হয়েছে ২:২৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "At-Tabari and al-Qurtubi also relay that Sa'd ibn Abi Waqqas (RA) applied these words to a group of his own day. That is a Companion's own judgement, not a saying of the Prophet ﷺ. The verse describes what it describes, and it licenses nothing against any living person or community. Nobody may take its curse and pin it on a relative who has stopped calling, a neighbour, or a group he dislikes. A reader can honestly test only himself against it.",
            "bn": "তাবারী ও কুরতুবী আরও জানান, সা'দ ইবন আবী ওয়াক্কাস (রাঃ) কথাগুলো প্রয়োগ করেছিলেন তাঁর সময়ের এক দলের উপর। সেটা এক সাহাবীর নিজের বিচার, নবী ﷺ-এর বাণী নয়। আয়াত যা বর্ণনা করে তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। যে আত্মীয় খোঁজ নেওয়া ছেড়ে দিয়েছে, যে প্রতিবেশী বা যে দলকে ভালো লাগে না, তাদের কারও গায়ে এর লানত সেঁটে দেওয়া চলে না। পাঠক সততার সঙ্গে এ দিয়ে যাকে মাপতে পারেন, সে তিনি নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent Far From Mercy",
          "bn": "রহমত থেকে দূরে"
        },
        "p": [
          {
            "en": "Ula'ika lahumu al-la'na: for those is the curse. The commentators explain it as a distance. Ibn Kathir: being put far from mercy. Al-Qurtubi: being driven off and removed from mercy. At-Tabari adds a place to it, distance from Allah's mercy and removal from His gardens. As-Sa'di hears other voices in it as well: distance and blame from Allah, from His angels and from His believing servants. Ma'arif al-Qur'an calls being far from His mercy the most punishing of all punishments and the hardest of all hardships.",
            "bn": "উলাইকা লাহুমুল লা'নাহ: তাদের জন্য আছে লানত। তাফসীরকারেরা একে বোঝান দূরত্ব দিয়ে। ইবন কাসীর: রহমত থেকে দূরে সরিয়ে দেওয়া। কুরতুবী: রহমত থেকে তাড়িয়ে দেওয়া ও দূর করে দেওয়া। তাবারী এর সঙ্গে একটি জায়গার কথাও বলেন: আল্লাহর রহমত থেকে দূরত্ব, আর তাঁর জান্নাতগুলো থেকে সরিয়ে রাখা। সা'দী এতে আরও কণ্ঠ শোনেন: আল্লাহর, তাঁর ফেরেশতাদের ও তাঁর মুমিন বান্দাদের পক্ষ থেকে দূরত্ব ও নিন্দা। মাআরিফুল কুরআন বলে, তাঁর রহমত থেকে দূরে থাকার চেয়ে বড় শাস্তি নেই, কঠিনতর কষ্টও নেই।"
          },
          {
            "en": "Wa-lahum su'u ad-dar: and theirs is the evil of the home. At-Tabari keeps close to the word: what will grieve them in the home of the Hereafter. Ibn Kathir says an evil outcome, with Hell as their refuge, and al-Qurtubi an evil return, which is Hell. As-Sa'di names the blazing Fire with its painful punishment. Al-Baghawi gives the Fire first and then a second view, the evil return, with its reason: what people return to is their homes.",
            "bn": "ওয়া লাহুম সূউদ দার: আর তাদের জন্য ঘরের মন্দটা। তাবারী শব্দের কাছাকাছি থাকেন: আখেরাতের ঘরে যা তাদের কষ্ট দেবে। ইবন কাসীর বলেন মন্দ পরিণতি, জাহান্নাম যাদের আশ্রয়। কুরতুবী বলেন মন্দ প্রত্যাবর্তন, আর তা জাহান্নাম। সা'দী নাম নেন জ্বলন্ত আগুনের, তার যন্ত্রণাদায়ক আযাবসহ। বাগাভী প্রথমে বলেন আগুন, তারপর দ্বিতীয় মত হিসেবে মন্দ প্রত্যাবর্তন। কারণও বলে দেন: মানুষ ফিরে যায় নিজের ঘরেই।"
          },
          {
            "en": "The word dar ties the two portraits together. In 13:22 it is said of the keepers: ula'ika lahum 'uqba ad-dar, for those is the outcome of the home, and in 13:24 the angels call that outcome excellent. Here the sentence begins the same way, ula'ika lahum, and ends with the same dar, but what stands between has changed. Ma'arif al-Qur'an sets the scenes side by side: angels greeting one people with salam and telling them their blessings came from patience and obedience, and another people far removed from His mercy, with an evil abode waiting.",
            "bn": "দার শব্দটি দুই ছবিকে এক সুতোয় গাঁথে। ১৩:২২ আয়াতে অঙ্গীকার রক্ষাকারীদের সম্পর্কে বলা হয়েছে: উলাইকা লাহুম উকবাদ দার, তাদের জন্য সেই ঘরের পরিণাম। ১৩:২৪ আয়াতে ফেরেশতারা সেই পরিণামকে বলেন চমৎকার। এখানেও বাক্য শুরু হয় একই উলাইকা লাহুম দিয়ে, শেষ হয় একই দার দিয়ে, কিন্তু মাঝের কথা বদলে গেছে। মাআরিফুল কুরআন দৃশ্য দুটি পাশাপাশি রাখে। একদল মানুষকে ফেরেশতারা সালাম দিচ্ছেন, বলছেন এসব নেয়ামত তাদের সবর ও আনুগত্যের ফল। আরেক দল তাঁর রহমত থেকে বহু দূরে, সামনে মন্দ এক আবাস।"
          }
        ]
      },
      {
        "h": {
          "en": "When Only One Side Holds On",
          "bn": "যখন ধরে রাখে শুধু একজন"
        },
        "p": [
          {
            "en": "In a general narration, not on this verse, a person said (Sahih Muslim 2558, from Abu Hurayrah (RA)): \"Allah's Messenger, I have relatives with whom I try, to have close relationship, but they sever (this relation). I treat them well, but they treat me ill. I am sweet to them but they are harsh towards me.\" The Prophet ﷺ answered: \"If it is so as you say, then you in fact throw hot ashes (upon their faces) and there would always remain with you on behalf of Allah (an Angel to support you) who would keep you dominant over them so long as you adhere to this (path of righteousness).\"",
            "bn": "সহীহ মুসলিমে (২৫৫৮) আবু হুরায়রা (রাঃ) থেকে একটি সাধারণ বর্ণনা আছে, এ আয়াতের সঙ্গে তা যুক্ত নয়। এক ব্যক্তি বলল: \"হে আল্লাহর রাসূল, আমার কিছু আত্মীয় আছে। আমি তাদের সঙ্গে সম্পর্ক জুড়ে রাখি, তারা তা কেটে দেয়। আমি তাদের সঙ্গে ভালো ব্যবহার করি, তারা আমার সঙ্গে মন্দ ব্যবহার করে। আমি তাদের প্রতি সহনশীল থাকি, তারা আমার সঙ্গে রূঢ় আচরণ করে।\" (আমাদের অনুবাদ) নবী ﷺ বললেন: \"তুমি যেমন বললে তেমনই যদি হয়ে থাকো, তবে তুমি যেন তাদের মুখে গরম ছাই দিচ্ছ। আর যতদিন তুমি এর উপর থাকবে, তাদের বিপরীতে আল্লাহর পক্ষ থেকে একজন সাহায্যকারী তোমার সঙ্গে থাকবেই।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The words in brackets are the translator's; the Arabic speaks of a helper from Allah. The man is not told to cut back. Nor is the harm done to him called acceptable, for the burning falls on those who repay him with harshness. This page adds in its own words: a reader who keeps some distance from a relative who harms them is not condemned here. On this passage Ma'arif al-Qur'an cites another report, from Abu Ayyub al-Ansari (RA). In Sahih al-Bukhari's form (5983), a man asked for a deed to bring him into Paradise, and keeping ties of kinship was listed with worshipping Allah alone, prayer and zakah.",
            "bn": "ইংরেজি অনুবাদে বন্ধনীর কথাগুলো অনুবাদকের। আরবিতে আছে আল্লাহর পক্ষ থেকে একজন সাহায্যকারীর কথা। লোকটিকে পাল্টা সম্পর্ক কাটতে বলা হয়নি। তার সঙ্গে করা অন্যায়কেও মেনে নেওয়ার মতো বলা হয়নি, কারণ ভালোর জবাবে যারা রূঢ়তা দেয়, জ্বালাটা তাদেরই। এই পাতা নিজের ভাষায় একটি কথা যোগ করছে: যে আত্মীয় ক্ষতি করে, তার থেকে যে পাঠক কিছুটা দূরত্ব রাখেন, এখানে তাঁকে দোষী করা হচ্ছে না। এ অংশের আলোচনায় মাআরিফুল কুরআন আবু আইয়ুব আনসারী (রাঃ) থেকে আরেকটি বর্ণনা আনে। সহীহ বুখারীতে (৫৯৮৩) তা যেভাবে এসেছে, এক ব্যক্তি এমন আমলের কথা জানতে চেয়েছিল যা তাকে জান্নাতে নেবে। উত্তরে এক আল্লাহর ইবাদত, নামায ও যাকাতের সঙ্গে একই তালিকায় এসেছে আত্মীয়তার সম্পর্ক রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "While It Can Be Retied",
          "bn": "যতক্ষণ আবার বাঁধা যায়"
        },
        "p": [
          {
            "en": "The commentaries read here say nothing about repentance at this verse, but the surah does not leave the reader at a shut door. Two verses on, 13:27 says that Allah leaves astray whom He wills and guides to Himself whoever turns back. Elsewhere, 3:87 pronounces a curse on people who disbelieved after believing, and 3:89 excepts those who repent after that and put things right, as the reflection on 3:89 sets out. And Ma'arif al-Qur'an, on 13:22, draws a habit from repelling evil with good: if you slip into a sin, repent at once and follow it with an act of obedience.",
            "bn": "এ আয়াতে তওবা নিয়ে এখানে পড়া তাফসীরগুলো কিছু বলেনি। তবে সূরাটি পাঠককে বন্ধ দরজার সামনে ফেলে রাখে না। দুই আয়াত পরেই ১৩:২৭ বলে, আল্লাহ যাকে চান পথহারা করেন, আর যে ফিরে আসে তাকে নিজের দিকে পথ দেখান। অন্য জায়গায়, ৩:৮৭ আয়াতে লানতের কথা আসে তাদের উপর, যারা ঈমান আনার পর কুফরী করেছে। আর ৩:৮৯ সেখান থেকে বাদ রাখে তাদের, যারা এরপর তওবা করে ও নিজেদের শুধরে নেয়। সেই খোলা পথের কথা আছে ৩:৮৯ আয়াতের আলোচনায়। ১৩:২২ আয়াতে ভালো দিয়ে মন্দ সরানোর কথা থেকে মাআরিফুল কুরআন একটি অভ্যাসও শেখায়: গুনাহ হয়ে গেলে সঙ্গে সঙ্গে তওবা করুন, তারপর কোনো নেক আমলে লেগে যান।"
          },
          {
            "en": "So the verse can be kept as three questions. On the covenant: which command of Allah have I accepted with my tongue and set aside in practice? On the tie: whose right among my parents, brothers, sisters and neighbours has gone unpaid, perhaps with no quarrel at all? On the harm: who else is carrying the cost of what I let go? Each has an answer small enough for today: one prayer on time, one debt returned, one call made first. The knot was tied from both ends, and my end is still in my hand.",
            "bn": "আয়াতটা তাই তিনটি প্রশ্ন হিসেবে মনে রাখা যায়। অঙ্গীকার নিয়ে: আল্লাহর কোন আদেশ আমি মুখে মেনেছি, কিন্তু কাজে সরিয়ে রেখেছি? সম্পর্ক নিয়ে: মা-বাবা, ভাইবোন আর প্রতিবেশীদের মধ্যে কার হক বাকি পড়ে আছে, হয়তো কোনো ঝগড়া ছাড়াই? ক্ষতি নিয়ে: আমি যা ছেড়ে দিয়েছি, তার দাম আর কে দিচ্ছে? প্রতিটির এমন উত্তর আছে যা আজই দেওয়া যায়: সময়মতো এক ওয়াক্ত নামায, ফেরত দেওয়া একটা ঋণ, নিজে থেকে আগে করা একটা ফোন। গিঁট বাঁধা হয়েছিল দুই দিক থেকে। আমার দিকের মাথাটা এখনো আমার হাতে।"
          }
        ]
      }
    ]
  },
  "13:26": {
    "sections": [
      {
        "h": {
          "en": "Read After the Worst Home",
          "bn": "মন্দ আবাসের ঠিক পরে"
        },
        "p": [
          {
            "en": "The verse comes straight after two portraits. In 13:22 to 13:24 those who keep their covenant are promised the final home and greeted with peace at its gates. In 13:25 those who break it, sever what Allah ordered to be joined and spread corruption on earth are given the curse and the worst home. Al-Qurtubi names the link: having mentioned the end of the believer and the end of the polytheist, He made clear that it is He who widens and restricts provision in this world, because this world is a house of testing.",
            "bn": "আয়াতটি আসে পাশাপাশি দুটি ছবির ঠিক পরে। ১৩:২২ থেকে ১৩:২৪ আয়াতে যারা অঙ্গীকার রক্ষা করে, তাদের জন্য আছে পরকালের উত্তম ঘর, আর তার দরজায় দরজায় সালাম। ১৩:২৫ আয়াতে যারা অঙ্গীকার ভাঙে, আল্লাহ যা জুড়ে রাখতে বলেছেন তা ছিন্ন করে আর যমীনে ফাসাদ ছড়ায়, তাদের জন্য লানত আর নিকৃষ্ট আবাস। দুইয়ের সঙ্গে এ আয়াতের যোগসূত্র কুরতুবী ধরিয়ে দেন। মুমিন আর মুশরিকের পরিণাম বলার পর আল্লাহ জানিয়ে দিলেন, দুনিয়াতে রিযক প্রশস্ত করেন আর সংকুচিত করেন তিনিই। কারণ দুনিয়া পরীক্ষার ঘর।"
          },
          {
            "en": "Al-Qurtubi also makes a grammatical point about the middle clause. Wa-farihu bi-l-hayati d-dunya, and they rejoiced in the worldly life, is in his reading joined to wa-yufsiduna fi l-ard, and they spread corruption on earth, in the verse before. He says the passage holds a placing forward and back, and he sets out the underlying order: those who break the covenant, sever what is to be joined, spread corruption on earth and rejoiced in the worldly life. On this reading wa-lahum su'u d-dar closes their description, and Allahu yabsutu r-rizqa begins a fresh sentence.",
            "bn": "মাঝের বাক্যাংশ নিয়ে কুরতুবী একটি ব্যাকরণের কথাও বলেন। ওয়া ফারিহূ বিল-হায়াতিদ দুনইয়া, অর্থাৎ তারা দুনিয়ার জীবন নিয়ে খুশিতে মেতেছে। তাঁর পাঠে এ অংশ জুড়ে আছে আগের আয়াতের ওয়া ইউফসিদূনা ফিল আরদ, অর্থাৎ তারা যমীনে ফাসাদ ছড়ায়, তার সঙ্গে। তিনি বলেন, এখানে আগের কথা পরে আর পরের কথা আগে এসেছে। আসল বিন্যাসটাও তিনি সাজিয়ে দেখান: যারা অঙ্গীকার ভাঙে, জুড়ে রাখার জিনিস ছিন্ন করে, যমীনে ফাসাদ ছড়ায় আর দুনিয়ার জীবন নিয়ে মেতে ওঠে। এ পাঠে ওয়া লাহুম সূউদ দার দিয়ে তাদের বর্ণনা শেষ। আল্লাহু ইয়াবসুতুর রিযক থেকে শুরু নতুন বাক্য।"
          },
          {
            "en": "Who are the people who rejoiced? Al-Qurtubi and al-Baghawi both name them: the polytheists of Makkah. As-Sa'di and the Muyassar say the disbelievers. At-Tabari describes them as those for whom provision had been spread wide in this world despite their disbelief in Allah and their disobedience to Him. The verse describes what it describes, the attitude of a people the Qur'an condemns in its own setting. It licenses nothing against any living person or community.",
            "bn": "খুশিতে মেতে ছিল কারা? কুরতুবী আর বাগাভী দুজনেই নাম বলেন: মক্কার মুশরিকরা। সা'দী আর মুয়াসসার বলে, কাফিররা। তাবারীর বর্ণনায় তারা সেই লোক, কুফর আর নাফরমানি সত্ত্বেও দুনিয়াতে যাদের রিযক প্রশস্ত করে দেওয়া হয়েছিল। আয়াতটি শুধু সেটুকুই বর্ণনা করে যা সে বর্ণনা করে, অর্থাৎ নিজের প্রেক্ষাপটে কুরআনের নিন্দিত এক দলের মনোভাব। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Widened, Then Measured Out",
          "bn": "কারও প্রশস্ত, কারও মাপা"
        },
        "p": [
          {
            "en": "Allahu yabsutu r-rizqa li-man yasha'u wa-yaqdiru. Yabsutu is to spread out or extend. At-Tabari glosses it as widening a person's provision for him. Al-Baghawi gives the pair plainly, He widens for whom He wills and narrows for whom He wills, and al-Qurtubi glosses them as widening and narrowing. Yaqdiru is the harder word. Al-Qurtubi takes it as restricting, and points to the same usage in another verse, wa-man qudira 'alayhi rizquhu, the one whose provision is straitened, in 65:7. At-Tabari explains it as making a person's provision and living scant, so that it is tight on him.",
            "bn": "আল্লাহু ইয়াবসুতুর রিযকা লিমাঁই ইয়াশাউ ওয়া ইয়াকদির। ইয়াবসুতু মানে বিছিয়ে দেওয়া, ছড়িয়ে দেওয়া। তাবারী এর ব্যাখ্যা করেন কারও রিযক তার জন্য প্রশস্ত করা দিয়ে। বাগাভী জোড়াটা সোজা ভাষায় বলেন: যার জন্য চান প্রশস্ত করেন, যার জন্য চান সংকুচিত করেন। কুরতুবীও এর ব্যাখ্যা দেন প্রশস্ত করা আর সংকুচিত করা দিয়ে। কঠিন শব্দটি ইয়াকদির। কুরতুবী এর অর্থ নেন সংকুচিত করা। একই ব্যবহার তিনি দেখান আরেক আয়াতে, ওয়া মান কুদিরা আলাইহি রিযকুহু, যার রিযক সংকুচিত করা হয়েছে, ৬৫:৭ আয়াতে। তাবারীর ব্যাখ্যায় এর মানে কারও রিযক আর জীবনযাপন কমিয়ে দেওয়া, যাতে তার জন্য তা টানাটানির হয়।"
          },
          {
            "en": "Al-Qurtubi records a second reading, introduced with the words it is said: yaqdiru means He gives in the measure of sufficiency. On that reading the narrower portion is not a shortfall but an amount set to fit the need. As-Sa'di and the Muyassar each add one word to the opening, wahdahu, He alone: it is He alone who widens and He alone who narrows. The clause names one giver for both portions. No other hand enters either the wide share or the measured one.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যাও আনেন 'বলা হয়' কথাটি দিয়ে: ইয়াকদির মানে প্রয়োজন মেটানোর পরিমাণে দেওয়া। এ ব্যাখ্যায় কম ভাগটা ঘাটতি নয়, দরকার মাপে ঠিক করা পরিমাণ। সা'দী আর মুয়াসসার শুরুর কথার সঙ্গে একটি শব্দ জুড়ে দেন, ওয়াহদাহু, অর্থাৎ তিনি একাই। প্রশস্ত করেন তিনি একাই, সংকুচিতও করেন তিনি একাই। দুই ভাগের দাতা হিসেবে বাক্যটি একজনেরই নাম নেয়। বড় ভাগে বা মাপা ভাগে আর কারও হাত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What Sets Each Servant Right",
          "bn": "যাতে যার কল্যাণ"
        },
        "p": [
          {
            "en": "At-Tabari gives a reason for each half of the decree, and states it twice, once for each verb. Allah widens provision for some of His creation because among them is one whom nothing but that will set right. He narrows it for others because nothing but scarcity will set that person right. The portion is fitted to the person. Ibn Kathir puts the same thought more briefly: Allah widens provision for whom He wills and straitens it for whom He wills, for the wisdom and the justice He has in that.",
            "bn": "সিদ্ধান্তের দুই অংশের প্রতিটির কারণ তাবারী আলাদা করে বলেন, প্রতিটি ক্রিয়ার জন্য একবার করে। আল্লাহ তাঁর কিছু সৃষ্টির রিযক প্রশস্ত করেন, কারণ তাদের মধ্যে এমন লোক আছে, প্রাচুর্য ছাড়া আর কিছুতে যার কল্যাণ নেই। আবার কারও রিযক সংকুচিত করেন, কারণ অভাব ছাড়া আর কিছুতে তার কল্যাণ নেই। ভাগটা মানুষের মাপে কাটা। ইবন কাসীর একই কথা আরও ছোট করে বলেন: আল্লাহ যার জন্য চান রিযক প্রশস্ত করেন, যার জন্য চান সংকুচিত করেন। এতে আছে তাঁর হিকমত আর ইনসাফ।"
          },
          {
            "en": "Al-Qurtubi draws the consequence that matters most for anyone looking at the people around them. Because this world is a house of trial, widening provision for a disbeliever does not show that he is honoured, and straitening it for some believers does not show that they are disgraced. The amount in a hand is not a ranking. A full storehouse can belong to someone Allah is testing with fullness, and an empty storehouse to someone He is testing with lack.",
            "bn": "আশপাশের মানুষের দিকে যে তাকায়, তার জন্য সবচেয়ে জরুরি সিদ্ধান্তটা টানেন কুরতুবী। দুনিয়া যেহেতু পরীক্ষার ঘর, তাই কাফিরের রিযক প্রশস্ত হওয়া প্রমাণ করে না যে সে সম্মানিত। কিছু মুমিনের রিযক সংকুচিত হওয়াও প্রমাণ করে না যে তারা লাঞ্ছিত। হাতে কতটা আছে, তা দিয়ে মর্যাদার তালিকা হয় না। ভরা গোলা এমন কারও হতে পারে, যাকে আল্লাহ পরীক্ষা করছেন প্রাচুর্য দিয়ে। খালি গোলা হতে পারে এমন কারও, যাকে তিনি পরীক্ষা করছেন অভাব দিয়ে।"
          },
          {
            "en": "The placement bears this out. The verses just before measured people by their covenant, their ties of kinship, their patience, their prayer and their spending, and they promised a home by those measures. Nowhere did they measure anyone by income. Only after both homes have been named does the surah mention provision, and it mentions it as something Allah hands out by His own will, not as a prize already won. The same opening, that Allah widens provision for whom He wills and measures it, recurs in 17:30 and in 34:36.",
            "bn": "আয়াতের অবস্থানও একই কথা বলে। ঠিক আগের আয়াতগুলো মানুষকে মেপেছে অঙ্গীকার, আত্মীয়তার বন্ধন, সবর, নামায আর দান দিয়ে। ঘরের ওয়াদাও দিয়েছে এসব মাপেই। আয় দিয়ে কাউকে কোথাও মাপেনি। দুই ঘরের কথা বলা শেষ হলে তবেই সূরা রিযকের প্রসঙ্গে আসে। তাও আনে আল্লাহর নিজের ইচ্ছায় বণ্টন করা জিনিস হিসেবে, আগেই জিতে নেওয়া পুরস্কার হিসেবে নয়। আল্লাহ যার জন্য চান রিযক প্রশস্ত করেন আর মেপে দেন, এই একই সূচনা আবার আসে ১৭:৩০ আর ৩৪:৩৬ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Joy That Becomes a Resting Place",
          "bn": "যে খুশিতে মন থিতিয়ে বসে"
        },
        "p": [
          {
            "en": "Al-Baghawi defines the word: farah is a pleasure in the heart at obtaining what it desires. Of the Makkan polytheists he says ashiru wa-batiru, they grew exultant and insolent, and from the verse he draws the conclusion that rejoicing in this world is forbidden. He makes that point in the same breath as his description of the Makkans. Al-Qurtubi's gloss names the kind of rejoicing in view: they rejoiced in this world and knew nothing other than it, and they were ignorant of what is with Allah.",
            "bn": "বাগাভী শব্দটির সংজ্ঞা দেন: ফারাহ মানে কাঙ্ক্ষিত জিনিস পাওয়ায় অন্তরের আনন্দ। মক্কার মুশরিকদের সম্পর্কে তিনি বলেন, আশিরূ ওয়া বাতিরূ, তারা দম্ভে মেতে উঠেছিল আর অহংকারী হয়ে গিয়েছিল। আয়াত থেকে তিনি সিদ্ধান্ত টানেন যে দুনিয়া নিয়ে এমন খুশি হারাম। কথাটা তিনি বলেন মক্কাবাসীদের সেই বর্ণনার সঙ্গে একই নিঃশ্বাসে। কোন খুশির কথা হচ্ছে, কুরতুবীর ব্যাখ্যায় তা পরিষ্কার: তারা দুনিয়া নিয়ে খুশি ছিল, এর বাইরে আর কিছু চিনত না, আর আল্লাহর কাছে যা আছে সে সম্পর্কে ছিল অজ্ঞ।"
          },
          {
            "en": "As-Sa'di describes the rejoicing by what it did to them: it was a rejoicing that made them settle into this world, yatma'innu biha, and grow heedless of the Hereafter, and he puts it down to a deficiency in their understanding. As-Sa'di does not draw the link, but the verb he chooses is the one that 13:28, two verses on, uses for believers whose hearts find rest in the remembrance of Allah. Read together, the passage holds two kinds of settling: hearts at rest in this world, and hearts at rest in remembering Him.",
            "bn": "সা'দী এ খুশির বর্ণনা দেন তার ফল দিয়ে। এ এমন খুশি, যা তাদের দুনিয়াতে থিতু করে দিয়েছিল, ইয়াতমাইন্নূ বিহা, আর আখেরাত সম্পর্কে গাফিল বানিয়েছিল। এর কারণ হিসেবে তিনি বলেন তাদের বুদ্ধির ঘাটতি। সা'দী নিজে যোগসূত্রটি টানেন না। তবে তাঁর বেছে নেওয়া ক্রিয়াটি সেই একই ক্রিয়া, যা দুই আয়াত পরে ১৩:২৮ ব্যবহার করে মুমিনদের জন্য, আল্লাহর জিকিরে যাদের অন্তর প্রশান্তি পায়। পাশাপাশি পড়লে এ অংশে দুই রকম থিতু হওয়া দেখা যায়। কিছু অন্তর থিতু হয় দুনিয়াতে, কিছু অন্তর তাঁর স্মরণে।"
          },
          {
            "en": "At-Tabari adds what the rejoicers did not know. They were glad of what had been spread for them, and they were ignorant of the honour and bliss that are with Allah in the Hereafter for those who obey Him and believe in Him. Ibn Kathir names what was happening to them: istidraj and imhal, a gradual drawing on and a respite. He sets the verse beside 23:55 and 23:56: do they think that in the wealth and sons We extend to them We are hastening good things to them? No, but they do not perceive.",
            "bn": "যারা খুশিতে মেতেছিল, তারা কী জানত না, তাবারী তা জুড়ে দেন। তাদের জন্য যা বিছিয়ে দেওয়া হয়েছিল, তা নিয়ে তারা খুশি ছিল। অথচ আল্লাহর আনুগত্যকারী আর তাঁর প্রতি ঈমানদারদের জন্য আখেরাতে তাঁর কাছে যে সম্মান আর নিয়ামত রাখা, সে সম্পর্কে তারা ছিল অজ্ঞ। তাদের সঙ্গে আসলে কী ঘটছিল, ইবন কাসীর তার নাম দেন: ইসতিদরাজ আর ইমহাল, ধীরে ধীরে টেনে নেওয়া আর অবকাশ দেওয়া। আয়াতটিকে তিনি রাখেন ২৩:৫৫ ও ২৩:৫৬ আয়াতের পাশে: তারা কি ভাবে, যে সম্পদ আর সন্তান দিয়ে আমি তাদের সাহায্য করছি, তাতে আমি তাদের জন্য কল্যাণ ত্বরান্বিত করছি? না, বরং তারা বোঝে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Beside the Hereafter",
          "bn": "আখেরাতের পাশে রাখলে"
        },
        "p": [
          {
            "en": "Wa-ma l-hayatu d-dunya fi l-akhirati illa mata'. The preposition fi does comparative work here, and al-Qurtubi glosses it as fi janbiha, beside it. The worldly life is not weighed on its own; it is weighed against what follows it. At-Tabari spells out what goes on the scale. All the ease given to these people in this world, the provision spread for them and the comfort of their living, set against what is with Allah in the Hereafter for those who obey Him, is only a small enjoyment, a contemptible thing that passes away.",
            "bn": "ওয়া মাল হায়াতুদ দুনইয়া ফিল আখিরাতি ইল্লা মাতা'। এখানে ফী অব্যয়টি তুলনার কাজ করছে। কুরতুবী এর ব্যাখ্যা দেন ফী জামবিহা দিয়ে, অর্থাৎ তার পাশে। দুনিয়ার জীবনকে একা ওজন করা হচ্ছে না, ওজন হচ্ছে তার পরে যা আসবে তার সঙ্গে মিলিয়ে। দাঁড়িপাল্লায় কী কী ওঠে, তাবারী খুলে বলেন। দুনিয়াতে এই লোকদের যত স্বাচ্ছন্দ্য দেওয়া হয়েছে, যত রিযক বিছিয়ে দেওয়া হয়েছে, জীবনের যত আরাম, সব মিলিয়ে আল্লাহর আনুগত্যকারীদের জন্য আখেরাতে তাঁর কাছে যা আছে তার পাশে রাখলে তা সামান্য ভোগ মাত্র। তুচ্ছ এক জিনিস, যা চলে যায়।"
          },
          {
            "en": "Ibn Kathir says that here Allah makes the worldly life small in relation to what He has stored up for His believing servants in the abode of the Hereafter, and he pairs the verse with two others. In 4:77: say, the enjoyment of this world is little, and the Hereafter is better for whoever is mindful of Allah, and you will not be wronged by so much as a thread. In 87:16 and 87:17: but you prefer the worldly life, while the Hereafter is better and more lasting. All three verses make the same comparison and reach the same verdict.",
            "bn": "ইবন কাসীর বলেন, এখানে আল্লাহ দুনিয়ার জীবনকে ছোট করে দেখিয়েছেন, তাঁর মুমিন বান্দাদের জন্য আখেরাতের ঘরে তিনি যা জমা রেখেছেন তার তুলনায়। এর সঙ্গে তিনি আরও দুটি আয়াত জুড়ে দেন। ৪:৭৭ আয়াতে: বলো, দুনিয়ার ভোগ সামান্য, আর যে আল্লাহকে ভয় করে তার জন্য আখেরাতই উত্তম, আর তোমাদের প্রতি সুতা পরিমাণও জুলুম করা হবে না। ৮৭:১৬ ও ৮৭:১৭ আয়াতে: বরং তোমরা দুনিয়ার জীবনকে প্রাধান্য দাও, অথচ আখেরাত উত্তম ও স্থায়ী। তিনটি আয়াতের তুলনা একই, রায়ও একই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bowl, Pot and Shepherd's Bag",
          "bn": "বাটি, হাঁড়ি আর রাখালের থলে"
        },
        "p": [
          {
            "en": "Mata' is where the commentators linger. At-Tabari reports from Mujahid, through several chains, a two-word gloss, qalil dhahib, little and going, and al-Baghawi gives the same pair. Al-Qurtubi carries Mujahid's gloss and ties it to the phrase mata'a n-nahar, said of the day when it has climbed high: such a thing must pass. He also takes mata' as one of the household goods, like the bowl and the small dish, and al-Baghawi relays that picture from al-Kalbi: the small dish, the bowl, the cup and the cooking pot, which are used and then gone.",
            "bn": "মাতা' শব্দটিতে এসে তাফসীরকারেরা থামেন। তাবারী কয়েকটি সনদে মুজাহিদ থেকে দুই শব্দের ব্যাখ্যা আনেন: কালীল যাহিব, সামান্য আর চলে যাওয়ার মতো। বাগাভীও একই জোড়া শব্দ বলেন। কুরতুবী মুজাহিদের ব্যাখ্যাটি এনে তা মিলিয়ে দেন আরবি কথা মাতাআন নাহার-এর সঙ্গে। দিন যখন অনেকটা উপরে উঠে যায়, তখন এ কথা বলা হয়। এমন জিনিসকে ঢলে পড়তেই হয়। কুরতুবী মাতা'কে ঘরের আসবাবের একটি হিসেবেও দেখেন, যেমন বাটি আর ছোট পেয়ালা। বাগাভী কালবী থেকে একই ছবি আনেন: ছোট পেয়ালা, বাটি, গ্লাস আর রান্নার হাঁড়ি। কাজে লাগে, তারপর চলে যায়।"
          },
          {
            "en": "The second picture is the shepherd's provision. At-Tabari reports it from 'Abd ar-Rahman ibn Sabit on this very clause: like the provision a herdsman's family pack for him, a handful of dates, a little flour, or something to drink his milk with. Al-Qurtubi gives the same image under the name of Ibn 'Abbas. As-Sa'di ends on the sharpest note: a contemptible thing, enjoyed for a little while, which parts from its owners and leaves a long woe behind for them. Al-Qurtubi's last reading, under it is said, turns the word round: mata' is what one takes from this world as provision for the Hereafter, of taqwa and righteous deeds.",
            "bn": "দ্বিতীয় ছবিটি রাখালের সম্বলের। তাবারী এ বাক্যাংশের ব্যাখ্যায় আবদুর রহমান ইবন সাবিত থেকে তা আনেন: রাখালকে তার পরিবার যে সম্বল বেঁধে দেয়, এক মুঠো খেজুর, সামান্য আটা, কিংবা দুধের সঙ্গে খাওয়ার মতো কিছু। কুরতুবী একই ছবি আনেন ইবন আব্বাস (রাঃ)-এর নামে। সা'দী শেষ করেন সবচেয়ে কঠিন কথায়: তুচ্ছ এক জিনিস, অল্প কিছুদিন ভোগ করা যায়। তারপর তা মালিকদের ছেড়ে যায়, আর পেছনে রেখে যায় তাদের জন্য দীর্ঘ দুর্ভোগ। কুরতুবীর শেষ ব্যাখ্যা, 'বলা হয়' দিয়ে আনা, শব্দটিকে উল্টো দিক থেকে দেখে। মাতা' হলো দুনিয়া থেকে আখেরাতের জন্য নেওয়া সম্বল, তাকওয়া আর নেক আমল।"
          }
        ]
      },
      {
        "h": {
          "en": "Less Than a Dead Kid",
          "bn": "মরা ছাগলছানার চেয়েও তুচ্ছ"
        },
        "p": [
          {
            "en": "Ibn Kathir brings two narrations under the verse. The first, from Imam Ahmad with Muslim's Sahih named alongside, compares this world to what a finger brings back from the sea; it was taken up at 9:38 and is not repeated here. The second he introduces only as another hadith, naming no collection. Muslim records the event in his Sahih (2957) from Jabir ibn 'Abdullah (RA). Passing through the market, the Prophet ﷺ came upon a dead kid with very short ears, took it by the ear and asked who would like to have it for a dirham.",
            "bn": "ইবন কাসীর এ আয়াতের অধীনে দুটি বর্ণনা আনেন। প্রথমটি আহমাদের সনদে, সঙ্গে সহীহ মুসলিমের নাম। তাতে দুনিয়াকে তুলনা করা হয়েছে সাগরে ডোবানো আঙুল যতটুকু পানি নিয়ে ফেরে তার সঙ্গে। হাদীসটি ৯:৩৮ আয়াতের আলোচনায় এসেছে, এখানে আর আনা হলো না। দ্বিতীয়টিকে তিনি শুধু 'আরেক হাদীস' বলে আনেন, কোনো গ্রন্থের নাম নেন না। ঘটনাটি ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (২৯৫৭) জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণনা করেছেন। বাজারের ভেতর দিয়ে যেতে যেতে নবী ﷺ একটা মরা ছাগলছানা দেখলেন, যার কান খুব ছোট। তিনি তার কান ধরে তুলে জিজ্ঞেস করলেন, এক দিরহামে এটা কে নিতে চাও?"
          },
          {
            "en": "They said they would not want it for anything: even alive, its short ears would have been a defect, so how much less now that it was dead. Then he said: \"By Allah, this world is more insignificant in the eye of Allah than it (this dead lamb) is in your eye.\" Ibn Kathir's closing sentence differs in wording, so Muslim's wording is quoted here. Like the finger in the sea, it is a general narration on the worth of this world, and Ibn Kathir does not present it as the occasion of this verse.",
            "bn": "তাঁরা বললেন, কোনো দামেই আমরা এটা চাই না। জীবিত থাকলেও ছোট কান হওয়ায় এটা খুঁতওয়ালা হতো, আর এখন তো মরা। তখন তিনি বললেন: \"আল্লাহর কসম, তোমাদের চোখে এটা যতটা তুচ্ছ, আল্লাহর কাছে দুনিয়া তার চেয়েও বেশি তুচ্ছ।\" ইবন কাসীর শেষ বাক্যটি ভিন্ন শব্দে এনেছেন, তাই এখানে মুসলিমের শব্দই উদ্ধৃত হলো। সাগরে ডোবানো আঙুলের হাদীসের মতো এটিও দুনিয়ার মূল্য নিয়ে সাধারণ বর্ণনা। ইবন কাসীরও একে এ আয়াত নাযিলের উপলক্ষ হিসেবে আনেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "What My Portion Asks of Me",
          "bn": "আমার ভাগ আমার কাছে যা চায়"
        },
        "p": [
          {
            "en": "Taken together, the commentators give the reader a way to look at a bank balance. If at-Tabari is right that each portion is the one that sets its holder right, the question is not what the amount proves but what it asks: gratitude and spending when it is wide, patience and dignity when it is narrow. Al-Qurtubi's point cuts both ways. It forbids admiring the rich as favoured and looking down on the poor as rejected, and it forbids reading my own portion, large or small, as a verdict on me.",
            "bn": "তাফসীরকারদের কথা মিলিয়ে পড়লে ব্যাংকের হিসাবের দিকে তাকানোর একটা পথ পাওয়া যায়। তাবারীর কথামতো প্রতিটি ভাগ যদি তার মালিকের কল্যাণের মাপে হয়, তবে প্রশ্ন এটা নয় যে পরিমাণটা কী প্রমাণ করে। প্রশ্ন হলো, পরিমাণটা আমার কাছে কী চায়। প্রশস্ত হলে শোকর আর দান, সংকীর্ণ হলে সবর আর আত্মসম্মান। কুরতুবীর কথা দুই দিকেই খাটে। ধনীকে আল্লাহর প্রিয় ভেবে মুগ্ধ হওয়া আর গরিবকে প্রত্যাখ্যাত ভেবে ছোট করা, দুটোই সে নিষেধ করে। নিজের ভাগ বড় হোক বা ছোট, তাকে নিজের সম্পর্কে রায় ভাবতেও নিষেধ করে।"
          },
          {
            "en": "One more narration bears on the opening clause, though no commentator fetched here attaches it to this verse. Al-Bukhari records it in his Sahih (5986) from Anas ibn Malik (RA): Allah's Apostle said, \"Whoever loves that he be granted more wealth and that his lease of life be prolonged then he should keep good relations with his Kith and kin.\" Its Arabic uses the verse's own verb, an yubsata lahu fi rizqihi, and the verse just before ours condemns those who sever what Allah ordered to be joined. The widening remains Allah's to give; the narration names keeping ties as one way to seek it.",
            "bn": "শুরুর বাক্যাংশের সঙ্গে আরেকটি বর্ণনার সম্পর্ক আছে, যদিও এখানে আনা কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। ইমাম বুখারী তাঁর সহীহ গ্রন্থে (৫৯৮৬) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেছেন, রাসূলুল্লাহ ﷺ বলেছেন: \"যে চায় তার রিযক প্রশস্ত হোক আর তার আয়ু বাড়ুক, সে যেন আত্মীয়তার সম্পর্ক বজায় রাখে।\" এর আরবিতে আছে আয়াতের নিজের ক্রিয়াটিই, আন ইউবসাতা লাহু ফী রিযকিহি। আর ঠিক আগের আয়াত নিন্দা করেছে তাদের, যারা আল্লাহর জুড়ে রাখতে বলা জিনিস ছিন্ন করে। প্রশস্ত করার মালিক আল্লাহই। হাদীসটি তা চাওয়ার একটি পথ দেখিয়ে দেয়: আত্মীয়তা রক্ষা।"
          }
        ]
      }
    ]
  },
  "13:27": {
    "sections": [
      {
        "h": {
          "en": "Nine Words, Said Again",
          "bn": "একই নয় শব্দ, আরেকবার"
        },
        "p": [
          {
            "en": "Wa-yaqulu lladhina kafaru lawla unzila 'alayhi ayatun min rabbih: and those who disbelieve say, why has a sign not been sent down to him from his Lord? The listener has heard this already. The same nine words, in the same order, open 13:7. There the reply spoke of the Messenger's task: you are only a warner. Here it speaks of straying and of guidance: say, Allah leaves astray whom He wills, and guides to Him whoever turns back. The count is this reflection's own.",
            "bn": "ওয়া ইয়াকূলুল্লাযীনা কাফারূ লাওলা উনযিলা আলাইহি আয়াতুম মির রাব্বিহ: আর কাফিররা বলে, তাঁর রবের কাছ থেকে তাঁর উপর একটা নিদর্শন নামল না কেন? সূরাটি যিনি শুরু থেকে শুনছেন, কথাটা তাঁর চেনা। ঠিক এই নয়টি শব্দ, এই ক্রমেই, ১৩:৭ আয়াতের শুরুতে আছে। সেখানে জবাব ছিল রাসূলের দায়িত্ব নিয়ে: আপনি তো কেবল সতর্ককারী। এখানে জবাব পথ হারানো আর পথ পাওয়া নিয়ে: বলুন, আল্লাহ যাকে ইচ্ছা পথহারা রাখেন, আর যে ফিরে আসে তাকে তাঁর দিকে পথ দেখান। শব্দ গোনাটা এ লেখার নিজের।"
          },
          {
            "en": "Why say it twice? Ibn 'Ashur compares it to a preacher who takes up a phrase from earlier in his sermon to add what was left to say. What remained, he says, was the main aim: to honour the sign that is the Qur'an, and its proof that the Messenger ﷺ is truthful. He also finds a thread back to 13:26, where these people were glad of their life in this world, deceived by their provision.",
            "bn": "একই কথা দুবার কেন? ইবন আশূর তুলনা দেন একজন বক্তার সঙ্গে। বক্তা খুতবার আগের একটা কথা আবার তোলেন, যাতে সে বিষয়ে যা বাকি ছিল তা বলে নিতে পারেন। তাঁর মতে এখানে বাকি ছিল আসল উদ্দেশ্যটাই: কুরআন নামের নিদর্শনের মর্যাদা তুলে ধরা, আর তা যে রাসূল ﷺ-এর সত্যতার প্রমাণ, সেটা দেখানো। ১৩:২৬-এর সঙ্গেও তিনি একটা যোগ দেখেন। সেখানে এরা দুনিয়ার জীবন নিয়ে খুশি ছিল। হাতের রিযিক তাদের ধোঁকায় ফেলেছিল, বলেন তিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonders Made to Order",
          "bn": "ফরমায়েশি নিদর্শন"
        },
        "p": [
          {
            "en": "What would have satisfied them? At-Tabari has them ask for an angel to stand with him as a warner, or a treasure cast down to him. The Muyassar says a miracle the senses can grasp, like those of Musa (AS) and 'Isa (AS). Ibn 'Atiyya collects the demands of Quraysh: drop the sky on us in pieces, move the mountains away from us, turn the valley floor into fields and orchards like Jordan, bring our forefathers back to life. Several of these belong to 17:90 to 17:93 and 13:31.",
            "bn": "কী পেলে তারা খুশি হতো? তাবারীর বর্ণনায় তারা চায় একজন ফেরেশতা, যিনি তাঁর সঙ্গে থেকে সতর্ক করবেন, কিংবা তাঁর কাছে ফেলে দেওয়া ধনভান্ডার। মুয়াসসার বলে, এমন মুজিযা যা ইন্দ্রিয় দিয়ে ধরা যায়, মূসা (আঃ) আর ঈসা (আঃ)-এর মুজিযার মতো। ইবন আতিয়্যা কুরাইশের দাবিগুলো জড়ো করেন: আকাশটা টুকরো করে আমাদের উপর ফেলুন, পাহাড়গুলো সরিয়ে দিন, উপত্যকার মাটিকে জর্ডানের মতো ক্ষেত আর বাগান বানিয়ে দিন, আমাদের পূর্বপুরুষদের বাঁচিয়ে তুলুন। এর কয়েকটির আলোচনা ১৭:৯০ থেকে ১৭:৯৩ আর ১৩:৩১-এ।"
          },
          {
            "en": "Who was asking? At-Tabari says the idolaters of the Prophet's own people. Al-Qurtubi goes further and names one man, whom we will meet again, and his companions. Tantawi says it is as though they thought the Qur'an, by their own claim, was not enough to be a sign of his truthfulness. Abu as-Su'ud says it is as though the great signs already sent down to him were no signs at all.",
            "bn": "দাবিটা কাদের? তাবারী বলেন, নবী ﷺ-এর নিজের কওমের মুশরিকদের। কুরতুবী আরেক ধাপ এগিয়ে একজন মানুষ আর তাঁর সঙ্গীদের কথা বলেন, নাম ধরে। শেষের দিকে তাঁর কথায় আমরা ফিরব। তানতাবী বলেন, তারা যেন ভাবত, তাঁর সত্যতার নিদর্শন হিসেবে কুরআন যথেষ্ট নয়, অন্তত তাদের দাবি অনুযায়ী। আবুস সুঊদ বলেন, তাঁর উপর যেসব বিরাট নিদর্শন আগেই নেমেছে, সেগুলো যেন নিদর্শনই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Does the Reply Fit?",
          "bn": "জবাবটা মেলে কীভাবে"
        },
        "p": [
          {
            "en": "Read quickly, the answer seems to miss the question. They asked about a sign and were told about straying and guidance. Az-Zamakhshari raises this himself: how does the reply match what they said? He answers that it works as an expression of amazement at their words. The Prophet ﷺ had been given dazzling signs in great number, and the Qur'an alone was enough. When people deny all of that, as if no sign had ever come down to him, amazement is fitting. Ibn 'Ashur also hears amazement, and says it is the Messenger ﷺ who is invited to feel it.",
            "bn": "তাড়াহুড়ো করে পড়লে মনে হয়, জবাবটা প্রশ্নের পাশ দিয়ে চলে গেল। তারা চাইল নিদর্শন, শুনল পথ হারানো আর পথ পাওয়ার কথা। প্রশ্নটা যামাখশারী নিজেই তোলেন: তাদের কথার সঙ্গে এ জবাব মেলে কীভাবে? তাঁর উত্তর, এ আসলে তাদের কথায় বিস্ময় প্রকাশ। নবী ﷺ-কে দেওয়া হয়েছিল বহু উজ্জ্বল নিদর্শন, আর একা কুরআনই যথেষ্ট ছিল। সব অস্বীকার করে কেউ যখন এমন ভাব করে যেন তাঁর উপর কোনোদিন কিছু নামেইনি, তখন অবাক হওয়াই মানায়। ইবন আশূরও এখানে বিস্ময় শোনেন। তাঁর মতে, রাসূল ﷺ-কেই সে বিস্ময়ের দিকে ডাকা হচ্ছে।"
          },
          {
            "en": "Ar-Razi lists four ways in which the answer answers. One is this same amazement. Another is that clear signs had already come; Allah turned these people away from them and guided others by them to recognise that Muhammad ﷺ was truthful, so adding more would bring no benefit. A third is that many signs without guidance help nobody, while a single one does, when Allah gives guidance with it. The fourth belongs to the next section.",
            "bn": "জবাবটা কোন কোন দিক থেকে জবাব হয়, রাযী তার চারটি ব্যাখ্যা দেন। একটি ওই বিস্ময়ই। আরেকটি হলো, স্পষ্ট নিদর্শন তো আগেই এসে গেছে। আল্লাহ এদের সেগুলো থেকে ফিরিয়ে রেখেছেন, আর সেগুলো দিয়েই অন্যদের পথ দেখিয়েছেন, তারা মুহাম্মাদ ﷺ-কে সত্য বলে চিনেছে। কাজেই নিদর্শন বাড়িয়ে লাভ নেই। তৃতীয়টি হলো, হিদায়াত ছাড়া অনেক নিদর্শনেও কারও উপকার হয় না, আবার আল্লাহ হিদায়াত দিলে একটি নিদর্শনেই উপকার হয়। চতুর্থটি পরের অংশের কথা।"
          },
          {
            "en": "At-Tabari words it as what the Prophet ﷺ is told to say: whoever among you strays does not stray because no sign came down to me, and whoever is guided is not guided because one did; that is in Allah's hand. Ibn Kathir says the same of guidance and straying, that neither hangs on a sign being given or withheld, and he cites 10:96, 10:97, 10:101 and 6:111. Allah was able to grant what they asked, he adds. His ungraded report about the demand for gold is told at 17:59.",
            "bn": "তাবারী কথাটা সাজান নবী ﷺ-এর জবানিতে, তাঁকে যা বলতে বলা হয়েছে সেভাবে: তোমাদের যে পথ হারায়, আমার উপর নিদর্শন নামেনি বলে সে পথ হারায় না। যে পথ পায়, নিদর্শন নেমেছে বলে সে পথ পায় না। এ আল্লাহর হাতে। ইবন কাসীরও বলেন, নিদর্শন দেওয়া বা না দেওয়ার উপর হিদায়াত বা গোমরাহি ঝুলে নেই। প্রমাণ হিসেবে আনেন ১০:৯৬, ১০:৯৭, ১০:১০১ আর ৬:১১১। তারা যা চেয়েছিল তা দিতে আল্লাহ সক্ষম, এটাও তিনি বলেন। সোনার দাবি নিয়ে একটি বর্ণনাও আনেন, তবে তার মান বলেন না। সেটা আছে ১৭:৫৯-এর আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Each Explains the Straying",
          "bn": "পথহারা রাখা: কার কী ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Inna llaha yudillu man yasha': Allah leaves astray whom He wills. The commentators do not explain these heavy words alike. Each is given here in his own terms, and no side is taken. At-Tabari says Allah leaves whom He wills without His help, so that person does not come to believe, and He grants success to whom He wills. Al-Qurtubi ties it to what these people had already received: as He led you astray after the signs He sent down, and kept you from drawing their proof, so He will when others come.",
            "bn": "ইন্নাল্লাহা ইউদিল্লু মাই ইয়াশা: আল্লাহ যাকে ইচ্ছা পথহারা রাখেন। কথাটা ভারী, আর তাফসীরকারেরা এর ব্যাখ্যা একভাবে দেন না। এখানে প্রত্যেকের কথা তাঁর নিজের মতো করেই রাখা হলো, কোনো পক্ষ নেওয়া হলো না। তাবারী বলেন, আল্লাহ যাকে ইচ্ছা নিজের সাহায্য ছাড়া ছেড়ে দেন, ফলে সে ঈমান আনে না, আর যাকে ইচ্ছা তাওফীক দেন। কুরতুবী কথাটা জোড়েন এদের আগের পাওনার সঙ্গে: এত নিদর্শন নামানোর পরেও তিনি যেমন তোমাদের পথহারা রেখেছেন, সেগুলো থেকে প্রমাণ নিতে দেননি, নতুন নিদর্শন নামলেও তেমনই রাখবেন।"
          },
          {
            "en": "Others describe the person meant. The Muyassar says: whom He wills among those who obstinately resist guidance, and miracles do not benefit such a person. Tantawi gives a reason: because he loved blindness more than guidance. Abu as-Su'ud says the willing here follows wisdom. Allah creates the straying in someone because that person has bent his own choice towards it, and leaves him absorbed in it, knowing that counsel will not help him.",
            "bn": "অন্যরা বলেন, মানুষটা কেমন। মুয়াসসার বলে: জেদ করে যারা হিদায়াত ঠেলে দেয়, তাদের মধ্যে যাকে তিনি ইচ্ছা করেন। মুজিযা তার কোনো কাজে আসে না। তানতাবী কারণ দেখান: সে হিদায়াতের চেয়ে অন্ধত্বকে বেশি ভালোবেসেছে। আবুস সুঊদ বলেন, এখানে আল্লাহর ইচ্ছা হিকমত মেনে চলে। মানুষটা নিজের পছন্দকে সেদিকেই ঘুরিয়েছে বলে আল্লাহ তার মধ্যে গোমরাহি সৃষ্টি করেন, আর তাতেই তাকে ডুবে থাকতে দেন। কারণ তিনি জানেন, উপদেশ তার কাজে লাগবে না।"
          },
          {
            "en": "Ar-Razi's fourth explanation comes from another scholar. On this reading the straying is away from Allah's mercy and reward, as a penalty for disbelief, and the guiding is to His Garden, for whoever repents and believes; the verse then does not speak of anyone being led away from the religion. Ar-Razi reports this here without a verdict. Al-Alusi is not satisfied with it, and holds that the verse plainly ascribes both good and ill to Allah. How His will and our choosing meet is a long discussion, not closed here. But the second half says whoever turned back, and it leaves out no one who turns.",
            "bn": "রাযীর চতুর্থ ব্যাখ্যাটি আরেকজন আলিমের। এ মতে এখানে পথহারা করা মানে আল্লাহর রহমত আর সওয়াব থেকে দূরে রাখা, কুফরের শাস্তি হিসেবে। আর পথ দেখানো মানে জান্নাতের দিকে নেওয়া, যে তওবা করে ঈমান আনে তাকে। তাহলে কাউকে দ্বীন থেকে সরিয়ে নেওয়ার কথা আয়াতে নেই। রাযী এখানে মতটি শুধু বর্ণনা করেন, রায় দেন না। আলূসী এতে সন্তুষ্ট হন না। তাঁর মতে আয়াতটি ভালো ও মন্দ দুটোকেই স্পষ্টভাবে আল্লাহর দিকে সম্পর্কিত করে। আল্লাহর ইচ্ছা আর আমাদের বেছে নেওয়া কোথায় মেলে, সে আলোচনা দীর্ঘ। এ লেখা তা শেষ করার চেষ্টা করে না। তবে দ্বিতীয় অংশে বলা হয়েছে, যে ফিরে এসেছে। যারা ফেরে, তাদের কেউই এ কথা থেকে বাদ পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Wording Changes Midway",
          "bn": "মাঝপথে বদলে যাওয়া কথা"
        },
        "p": [
          {
            "en": "The two halves are not built alike. In 14:4 and 74:31, a comparison of my own, the pair is even: He leaves astray whom He wills and guides whom He wills. Here the second half says man anab, whoever turned back. For Abu as-Su'ud, naming the turning points to what calls for guidance, and it hints back at what called for the first half, which was their obstinacy. He and Tantawi also hear encouragement in it: the very people who made the demand are being urged to give up their defiance.",
            "bn": "আয়াতের দুই অংশের গড়ন এক নয়। তুলনাটা আমার নিজের: ১৪:৪ আর ৭৪:৩১-এ জোড়াটা সমান, তিনি যাকে ইচ্ছা পথহারা রাখেন, যাকে ইচ্ছা পথ দেখান। এখানে দ্বিতীয় অংশে এসেছে মান আনাব, যে ফিরে এসেছে। আবুস সুঊদের কথায়, ফিরে আসার উল্লেখ ধরিয়ে দেয় হিদায়াত কিসে আসে। আবার প্রথম অংশের পেছনে কী ছিল, তারও ইশারা মেলে: তাদের জেদ। এতে তিনি আর তানতাবী উৎসাহও শোনেন। দাবিটা যারা করেছিল, তাদেরই বলা হচ্ছে অবাধ্যতা ছেড়ে দিতে।"
          },
          {
            "en": "Abu as-Su'ud looks at the tenses as well. Yasha' is in the present, for a willing that goes on as long as their obstinacy goes on; anab is in the past, because the turning comes first and invites the guidance. Ibn 'Ashur says their unbelief had hidden causes that Allah knows, left unstated in the words whom He wills, and that the second half hints at one of them. They were too proud, and turned away when they heard the call. Had they turned back and yielded, he writes, Allah would have guided them.",
            "bn": "ক্রিয়ার কালও আবুস সুঊদ খেয়াল করেন। ইয়াশা বর্তমান কালের, কারণ তাদের জেদ যত দিন চলে, এ ইচ্ছাও তত দিন চলে। আনাব অতীত কালের, কারণ ফিরে আসাটা আগে ঘটে, আর তা হিদায়াতকে ডেকে আনে। ইবন আশূর বলেন, তাদের ঈমান না আনার কিছু গোপন কারণ ছিল, যা আল্লাহ জানেন। 'যাকে ইচ্ছা' কথাটায় সেগুলো খুলে বলা হয়নি, তবে দ্বিতীয় অংশে একটির ইশারা আছে। দাওয়াত শুনে তারা অহংকার করেছিল, মুখ ফিরিয়ে নিয়েছিল। তিনি লেখেন, তারা যদি ফিরে আসত আর মেনে নিত, আল্লাহ অবশ্যই তাদের পথ দেখাতেন।"
          },
          {
            "en": "Ibn al-Jawzi hears the clause from its other end. Only he returns to the truth whose return Allah has willed, he says, so it is as though the verse had said: and He guides whom He wills. He looks at the will behind the turning; Abu as-Su'ud and Ibn 'Ashur look at the turning and what follows it. Neither says that anyone who wants to return is refused.",
            "bn": "ইবনুল জাওযী কথাটা শোনেন উল্টো দিক থেকে। তাঁর মতে, সত্যের দিকে ফেরে কেবল সে-ই, যার ফেরা আল্লাহ চেয়েছেন। কাজেই আয়াতটি যেন বলছে: আর তিনি যাকে ইচ্ছা পথ দেখান। তাঁর নজর ফিরে আসার পেছনে থাকা আল্লাহর ইচ্ছার দিকে। আবুস সুঊদ আর ইবন আশূরের নজর ফিরে আসার দিকে, আর তার পরে যা আসে সেদিকে। ফিরতে চায় এমন কাউকে ফিরিয়ে দেওয়া হয়, এ কথা দুই ব্যাখ্যার কোনোটিই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ilayhi: To Whom, or What",
          "bn": "ইলাইহি: কার দিকে, কিসের দিকে"
        },
        "p": [
          {
            "en": "Wa-yahdi ilayhi: and He guides to Him, or to it. The pronoun can be taken in different ways. Al-Qurtubi lists the truth, Islam, or Allah Himself, in the sense that He guides to His religion and His obedience whoever returns to Him with the heart. After the words it is said, he adds the Prophet ﷺ. Ibn 'Atiyya explains it as obedience to Allah and faith in Him, and allows that the pronoun may go back to the Qur'an or to Muhammad ﷺ.",
            "bn": "ওয়া ইয়াহদী ইলাইহি: আর তিনি পথ দেখান তাঁর দিকে, কিংবা সেটার দিকে। সর্বনামটি নানাভাবে বোঝা যায়। কুরতুবী বলেন: সত্যের দিকে, ইসলামের দিকে, অথবা আল্লাহরই দিকে। শেষটার মানে, যে অন্তর দিয়ে তাঁর কাছে ফেরে, তাকে তিনি নিজের দ্বীন আর আনুগত্যের পথ দেখান। তারপর 'বলা হয়' কথাটি দিয়ে তিনি নবী ﷺ-এর কথাও যোগ করেন। ইবন আতিয়্যার ব্যাখ্যা, আল্লাহর আনুগত্য আর তাঁর উপর ঈমানের দিকে। সর্বনামটি কুরআন বা মুহাম্মাদ ﷺ-এর দিকে ফিরতে পারে, এটাও তিনি মানেন।"
          },
          {
            "en": "Abu Hayyan mentions the Qur'an and the Messenger ﷺ, but says the apparent sense is Allah, with a word left out: to His religion and His law. Abu as-Su'ud stays with Allah Himself, and adds that this is a guidance which brings a person all the way there. Merely pointing out the road is not meant, since that reaches others too.",
            "bn": "কুরআন আর রাসূল ﷺ, এ দুই সম্ভাবনার কথা আবু হাইয়ানও বলেন। তবে তাঁর মতে কথার বাহ্যিক অর্থ আল্লাহর দিকেই যায়, মাঝে একটা শব্দ উহ্য: তাঁর দ্বীন ও শরীয়তের দিকে। আবুস সুঊদ আল্লাহতেই থাকেন। তিনি বলেন, এ হিদায়াত মানুষকে গন্তব্য পর্যন্ত পৌঁছে দেয়। শুধু রাস্তা চিনিয়ে দেওয়া এখানে উদ্দেশ্য নয়, কারণ সেটুকু অন্যরাও পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming Back After Shying Away",
          "bn": "দ্বিধার পর ফিরে আসা"
        },
        "p": [
          {
            "en": "Who, then, has turned back? Qatada, in at-Tabari, says: whoever repented and came forward. As-Sa'di says: whoever sought His pleasure. Ibn Kathir strings several together: whoever turned to Allah, returned to Him, sought His help and pleaded before Him. Az-Zamakhshari explains the verb as facing the truth, and says that at root it means entering the nawba, the turn, of good. The reflection on 30:31 follows that root further, and the next verse, 13:28, describes the hearts of those who turned.",
            "bn": "ফিরে আসে যে, সে তাহলে কে? তাবারীর বর্ণনায় কাতাদা বলেন: যে তওবা করল আর এগিয়ে এল। সা'দী বলেন: যে তাঁর সন্তুষ্টি চাইল। ইবন কাসীর কয়েকটি কথা একসঙ্গে গাঁথেন: যে আল্লাহর দিকে ফিরল, তাঁর কাছে প্রত্যাবর্তন করল, তাঁর সাহায্য চাইল, তাঁর সামনে কাকুতি-মিনতি করল। যামাখশারীর ব্যাখ্যা, যে সত্যের দিকে মুখ করল। তাঁর মতে মূলে এর মানে কল্যাণের নাওবায়, অর্থাৎ পালায়, ঢুকে পড়া। শব্দটির মূল নিয়ে আরও আলোচনা ৩০:৩১-এ। যারা ফিরেছে তাদের অন্তর কেমন, সে কথা পরের আয়াতে, ১৩:২৮-এ।"
          },
          {
            "en": "Two later commentators notice what may come before the turning. Tantawi defines inaba as returning to a thing after hesitation: many souls, when the truth is put to them, hesitate over it at first, then come back and embrace it once its proofs stand. Ibn 'Ashur says the soul shies away from the truth at first and then returns to it, so inaba here is the opposite of bolting, nufur. If so, and this thought is mine, a first recoil ends nobody's story. Someone who once walked out on the truth can still become the person this verb describes.",
            "bn": "ফিরে আসার আগে কী ঘটতে পারে, পরের যুগের দুজন তাফসীরকার তা খেয়াল করেন। তানতাবীর সংজ্ঞায় ইনাবা মানে দ্বিধার পর কোনো কিছুর দিকে ফিরে আসা। সত্য সামনে এলে অনেক মন প্রথমে ইতস্তত করে, পরে দলিল দাঁড়িয়ে গেলে ফিরে এসে তা আঁকড়ে ধরে। ইবন আশূর বলেন, মন শুরুতে সত্য থেকে ছিটকে যায়, তারপর তার কাছে ফেরে। ইনাবা তাই এখানে নুফূর, অর্থাৎ ছুটে পালানোর, উল্টো। তাঁরা ঠিক হলে প্রথমবার পিছিয়ে গেলেই কারও গল্প শেষ হয়ে যায় না। এ ভাবনাটা আমার নিজের। যে একবার সত্যকে ফেলে চলে গিয়েছিল, এ ক্রিয়া একদিন তার কথাই বলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "One of Those Who Asked",
          "bn": "যারা চেয়েছিল, তাদেরই একজন"
        },
        "p": [
          {
            "en": "The man al-Qurtubi names is 'Abdullah ibn Abi Umayya (RA), and the words of this verse are put down to him and his companions. The reflection on 17:90 tells how he is reported to have sworn never to believe until the Prophet ﷺ climbed into the sky. Under 17:92 Ibn Kathir writes how it ended. He entered Islam completely, \"and turned back to Allah\" (our translation): wa-anaba ila llah. It is the verb of our verse.",
            "bn": "কুরতুবী যাঁর নাম বলেন, তিনি আবদুল্লাহ ইবন আবী উমাইয়া (রাঃ)। এ আয়াতের কথাগুলো কুরতুবী তাঁর আর তাঁর সঙ্গীদের বলে জানান। একটি বর্ণনায় তিনি কসম খেয়ে বলেন, নবী ﷺ আকাশে না ওঠা পর্যন্ত কখনো ঈমান আনবেন না। ঘটনাটি আছে ১৭:৯০-এর আলোচনায়। শেষটা কী হলো, ইবন কাসীর লেখেন ১৭:৯২-এ। তিনি পুরোপুরি ইসলাম গ্রহণ করলেন, \"আর আল্লাহর দিকে ফিরে এলেন\" (আমাদের অনুবাদ): ওয়া আনাবা ইলাল্লাহ। আমাদের আয়াতের ক্রিয়াটিই।"
          },
          {
            "en": "Setting those pages side by side is this reflection's own doing, and it proves nothing about whom the verse had in view. But a man said to have made this demand, and to have been given this answer, was not shut out by it. The verse describes the stance of certain people in Makkah, and it licenses nothing against any living person or community. Nobody can point at a neighbour, a son or himself and say: Allah has left this person astray for good. We have been shown no such list.",
            "bn": "পাতাগুলো পাশাপাশি রাখার কাজটা এ লেখার নিজের। আয়াতে ঠিক কাদের কথা বলা হয়েছে, তা এতে প্রমাণ হয় না। তবে যাঁর সম্পর্কে বলা হয়, তিনি এ দাবি করেছিলেন আর এ জবাব পেয়েছিলেন, তাঁর জন্য এ জবাবে দরজা বন্ধ হয়নি। আয়াতটি মক্কার কিছু মানুষের অবস্থান বর্ণনা করে। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। প্রতিবেশী, সন্তান বা নিজের দিকে আঙুল তুলে কেউ বলতে পারে না, আল্লাহ একে চিরকালের জন্য পথহারা রেখেছেন। এমন কোনো তালিকা আমাদের দেখানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Plead for Guidance Instead",
          "bn": "তার চেয়ে হিদায়াত চাই"
        },
        "p": [
          {
            "en": "If signs do not guide by themselves, what is left to do? Ar-Razi draws the advice out of his third explanation: do not busy yourselves with asking for signs, but plead with Allah for guidance. None of the commentaries read here attaches a graded hadith to this verse. Two general narrations in Sahih Muslim, not attached to this verse, agree with him. In one (2577), Allah tells His servants to seek guidance from Him, and He will guide them; the line is given at 10:44. In the other (2721), the Prophet ﷺ himself asks for guidance; its words are at 42:46.",
            "bn": "নিদর্শন যদি নিজে থেকে পথ না দেখায়, তাহলে করার কী থাকে? রাযী তাঁর তৃতীয় ব্যাখ্যা থেকেই পরামর্শটা বের করেন: নিদর্শন চাওয়া নিয়ে ব্যস্ত হবেন না, বরং হিদায়াতের জন্য আল্লাহর কাছে কাকুতি-মিনতি করুন। এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে মান বলা কোনো হাদীস জোড়ে না। সহীহ মুসলিমের দুটি সাধারণ বর্ণনা এ আয়াতের সঙ্গে যুক্ত নয়, তবে তাঁর কথার সঙ্গে মেলে। একটিতে (২৫৭৭) আল্লাহ বান্দাদের বলেন তাঁর কাছে হিদায়াত চাইতে, তিনি পথ দেখাবেন। কথাটি আছে ১০:৪৪-এর আলোচনায়। অন্যটিতে (২৭২১) নবী ﷺ নিজেই হিদায়াত চান। তার শব্দগুলো আছে ৪২:৪৬-এ।"
          },
          {
            "en": "I know this demand from the inside: if only I were shown something, I would start again. As I read it, neither an honest question nor a plea for a sign in need is blamed here. Ibn Kathir says of the gathering in 17:90 that, had they been asking in order to be guided, they would have been answered. So I can ask, and turn while I ask: one prayer made on its time, one habit put down, or one sentence said to Allah in my own language. None of these needs a wonder first.",
            "bn": "এ দাবিটা আমার ভেতর থেকে চেনা: আমাকে যদি কিছু একটা দেখানো হতো, আবার শুরু করতাম। আমি যতটা বুঝি, সৎ মনে করা প্রশ্ন কিংবা বিপদে পড়ে আল্লাহর কাছে নিদর্শন চাওয়া, কোনোটিরই নিন্দা এখানে নেই। ১৭:৯০-এর সেই মজলিস নিয়ে ইবন কাসীর বলেন, তারা যদি পথ পাওয়ার জন্যই চাইত, তাদের চাওয়া পূরণ করা হতো। তাই আমি চাইতে পারি, আর চাইতে চাইতেই ফিরতে পারি। সেটা হতে পারে সময়মতো পড়া এক ওয়াক্ত নামায, ছেড়ে দেওয়া একটা অভ্যাস, কিংবা নিজের ভাষায় আল্লাহকে বলা একটা কথা। এর কোনোটার জন্যই আগে অলৌকিক কিছু দেখা লাগে না।"
          }
        ]
      }
    ]
  },
  "13:28": {
    "sections": [
      {
        "h": {
          "en": "A Description, Then a Rule",
          "bn": "আগে পরিচয়, পরে নিয়ম"
        },
        "p": [
          {
            "en": "The verse is eleven Arabic words in two halves. First comes a description: alladhina amanu wa tatma'innu qulubuhum bi-dhikri-llah, those who have believed and whose hearts are at rest in the remembrance of Allah. Then the particle ala, and nearly the same words in a new order: ala bi-dhikri-llahi tatma'innu al-qulub, unquestionably, by the remembrance of Allah hearts come to rest. As-Sa'di introduces the first half as a mark: Allah, he says, then mentioned the sign by which the believers are known.",
            "bn": "আয়াতটিতে আরবি শব্দ ১১টি, ভাগ দুটি। প্রথম ভাগে একটি পরিচয়: আল্লাযীনা আমানূ ওয়া তাতমাইন্নু কুলূবুহুম বিযিকরিল্লাহ, যারা ঈমান এনেছে এবং আল্লাহর জিকিরে যাদের অন্তর প্রশান্ত হয়। তারপর আসে 'আলা' অব্যয়টি, আর প্রায় একই শব্দ নতুন বিন্যাসে: আলা বিযিকরিল্লাহি তাতমাইন্নুল কুলূব, জেনে রাখো, আল্লাহর জিকিরেই অন্তরগুলো প্রশান্ত হয়। সা'দী প্রথম ভাগটিকে দেখেন একটি চিহ্ন হিসেবে। তাঁর ভাষায়, আল্লাহ এরপর মুমিনদের সেই আলামতের কথা বললেন, যা দিয়ে তাদের চেনা যায়।"
          },
          {
            "en": "The second half drops the word their. It no longer speaks of a named group but of al-qulub, the hearts, and it puts the remembrance of Allah first. Two commentators say what that second clause adds. Ibn Kathir reads it as a statement about Allah: He is worthy of that, haqiq bi-dhalik, worthy that hearts should settle at His mention. As-Sa'di reads it as a statement about the hearts: it is fitting and proper for them that they find rest in nothing other than His remembrance.",
            "bn": "দ্বিতীয় ভাগে 'তাদের' শব্দটি আর নেই। এখানে কোনো নির্দিষ্ট দলের কথা নয়, কথা আল-কুলূব নিয়ে, অর্থাৎ অন্তরগুলো নিয়ে। আর আল্লাহর জিকিরকে আনা হয়েছে বাক্যের শুরুতে। এই দ্বিতীয় বাক্যটি নতুন কী যোগ করে, দুজন মুফাসসির তা বলেছেন। ইবন কাসীর একে পড়েন আল্লাহ সম্পর্কে একটি কথা হিসেবে: তিনি এর যোগ্য, হাকীকুন বিযালিক। অর্থাৎ তাঁর স্মরণে অন্তর স্থির হবে, এটাই তাঁর প্রাপ্য। সা'দী একে পড়েন অন্তর সম্পর্কে কথা হিসেবে: অন্তরের জন্য এটাই সংগত যে তাঁর জিকির ছাড়া আর কিছুতে সে স্থির হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to Whoever Turns",
          "bn": "যে ফিরে আসে, তার সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "The verse begins in the middle of a sentence. The one before it answers the deniers' demand for a sign with this: Allah leaves astray whom He wills and guides to Himself whoever turns back, man anab (13:27). Ibn Kathir explains those who turn as people who repent, turn to Him, beseech Him, seek His help and humble themselves before Him. Then 13:28 opens with alladhina amanu, those who have believed, and three commentators bind it to that last phrase by its grammar.",
            "bn": "আয়াতটি শুরু হয়েছে একটি বাক্যের মাঝখান থেকে। আগের আয়াতে নিদর্শন দাবিকারীদের জবাব ছিল এই: আল্লাহ যাকে চান পথভ্রষ্ট হতে দেন, আর যে তাঁর দিকে ফিরে আসে, মান আনাব, তাকে তিনি নিজের দিকে পথ দেখান (১৩:২৭)। ইবন কাসীর ফিরে আসা মানুষদের ব্যাখ্যা দেন এভাবে: যারা তওবা করে, তাঁর অভিমুখী হয়, তাঁর কাছে মিনতি করে, তাঁর সাহায্য চায় এবং তাঁর সামনে বিনীত হয়। এরপর ১৩:২৮ শুরু হয় আল্লাযীনা আমানূ দিয়ে, যারা ঈমান এনেছে। তিনজন মুফাসসির ব্যাকরণের সূত্রে একে আগের সেই শব্দের সঙ্গে বেঁধে দেন।"
          },
          {
            "en": "At-Tabari puts alladhina amanu in the accusative, referring back to man, because those who believed are the very ones who turned; he reads the turning as turning in repentance: He guides to Himself whoever turns back in repentance, those who believed. Al-Qurtubi gives two analyses: the phrase is the object of an understood verb, Allah guides those who believe, or, as it is said, it stands in place of man anab. Al-Baghawi takes the second. The Muyassar folds it into one line: He guides those whose hearts grow still at His tawhid and His remembrance.",
            "bn": "তাবারী আল্লাযীনা আমানূকে মানসূব ধরেন এবং একে 'মান' শব্দের দিকে ফিরিয়ে দেন। কারণ যারা ঈমান এনেছে, তারাই তো সেই ফিরে আসা মানুষ। ফিরে আসাকে তিনি পড়েন তওবা করে ফিরে আসা হিসেবে। তাহলে অর্থ দাঁড়ায়: যে তওবা করে ফিরে আসে, অর্থাৎ যারা ঈমান এনেছে, আল্লাহ তাদের নিজের দিকে পথ দেখান। কুরতুবী দুটি বিশ্লেষণ দেন। এক, শব্দগুচ্ছটি একটি উহ্য ক্রিয়ার কর্ম: আল্লাহ মুমিনদের পথ দেখান। দুই, বলা হয়েছে, এটি মান আনাবের স্থলাভিষিক্ত। বাগাভী দ্বিতীয়টিই নেন। মুয়াসসার পুরোটা এক বাক্যে বলে: যাদের অন্তর আল্লাহর তাওহীদ ও জিকিরে স্থির হয়, তিনি তাদের পথ দেখান।"
          }
        ]
      },
      {
        "h": {
          "en": "Stillness and Ease",
          "bn": "স্থিরতা আর অন্তরঙ্গতা"
        },
        "p": [
          {
            "en": "What does tatma'innu mean? At-Tabari answers with a pair of verbs: taskunu qulubuhum wa tasta'nisu, their hearts become still and find intimate ease in the remembrance of Allah. He supports it with a report from Qatada, given with its chain: sakanat ila dhikri-llah wa-sta'nasat bihi, they grew still toward the remembrance of Allah and took comfort in it. For the second clause he uses the same pair again: by the remembrance of Allah the hearts of the believers become still and at ease. Al-Qurtubi uses the same two verbs.",
            "bn": "তাতমাইন্নু মানে কী? তাবারী জবাব দেন দুটি ক্রিয়া দিয়ে: তাসকুনু কুলূবুহুম ওয়া তাসতা'নিসু। অর্থাৎ আল্লাহর জিকিরে তাদের অন্তর স্থির হয় এবং অন্তরঙ্গ স্বস্তি পায়। এর সমর্থনে তিনি সনদসহ কাতাদার একটি বর্ণনা আনেন: সাকানাত ইলা যিকরিল্লাহি ওয়াসতা'নাসাত বিহী, আল্লাহর জিকিরের দিকে তারা স্থির হয়েছে এবং তাতে স্বস্তি পেয়েছে। দ্বিতীয় বাক্যের ব্যাখ্যাতেও তিনি একই জোড়া ব্যবহার করেন: আল্লাহর জিকিরেই মুমিনদের অন্তর স্থির হয়, স্বস্তি পায়। কুরতুবীও একই দুটি ক্রিয়া আনেন।"
          },
          {
            "en": "Ibn Kathir's gloss is fuller, four phrases long. The hearts tatibu, become good and glad; tarkanu ila janibi-llah, lean toward the side of Allah; taskunu 'inda dhikrihi, grow still when He is mentioned; and tarda bihi mawlan wa nasiran, are content with Him as Protector and Helper. Al-Baghawi gives one word, taskun, and then a principle: stillness comes with certainty, yaqin, and agitation comes with doubt. On the second clause he says the believers' hearts grow still and certainty settles firmly in them.",
            "bn": "ইবন কাসীরের ব্যাখ্যা আরও বিস্তারিত, চারটি বাক্যাংশে। অন্তর তাতীবু, অর্থাৎ ভালো লাগায় ভরে ওঠে। তারকানু ইলা জানিবিল্লাহ, আল্লাহর দিকে ঝুঁকে ভরসা করে। তাসকুনু ইনদা যিকরিহী, তাঁর নাম উচ্চারিত হলে স্থির হয়। আর তারদা বিহী মাওলান ওয়া নাসীরা, অভিভাবক ও সাহায্যকারী হিসেবে তাঁকে পেয়ে সন্তুষ্ট থাকে। বাগাভী দেন একটিমাত্র শব্দ, তাসকুন। তারপর একটি মূলনীতি বলেন: স্থিরতা আসে ইয়াকীন থেকে, আর অস্থিরতা আসে সন্দেহ থেকে। দ্বিতীয় বাক্যের ব্যাখ্যায় তিনি বলেন, মুমিনদের অন্তর স্থির হয় এবং তাতে ইয়াকীন মজবুত হয়ে বসে।"
          },
          {
            "en": "As-Sa'di describes the change from both sides. Their unease and agitation, qalaquha wa-dtirabuha, pass away, and their joys and delights come to them. The commentators, then, do not stop at the absence of something. At-Tabari and Qatada add uns, the ease of being in company; Ibn Kathir adds contentment with Allah as Protector; al-Baghawi adds certainty; as-Sa'di adds joy; al-Qurtubi names what the ease rests on, the tawhid of Allah. Every gloss describes the heart in relation to Allah, which is what the phrase bi-dhikri-llah has already told the reader.",
            "bn": "সা'দী পরিবর্তনটা বর্ণনা করেন দুই দিক থেকে। অন্তরের উদ্বেগ আর অস্থিরতা, কালাকুহা ওয়াদতিরাবুহা, দূর হয়ে যায়। তার জায়গায় আসে অন্তরের আনন্দ আর তৃপ্তি। মুফাসসিররা তাই কেবল কোনো কিছু না থাকার কথা বলে থামেন না। তাবারী ও কাতাদা যোগ করেন উনস, সঙ্গ পাওয়ার স্বস্তি। ইবন কাসীর যোগ করেন অভিভাবক হিসেবে আল্লাহকে পেয়ে সন্তুষ্টি। বাগাভী যোগ করেন ইয়াকীন, সা'দী আনন্দ। আর কুরতুবী বলে দেন এই স্বস্তি কিসের ওপর দাঁড়িয়ে: আল্লাহর তাওহীদ। প্রতিটি ব্যাখ্যাই অন্তরকে দেখে আল্লাহর সঙ্গে তার সম্পর্কের ভেতরে। বিযিকরিল্লাহ শব্দটি পাঠককে আগেই সে কথা জানিয়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Remembrance Is Meant",
          "bn": "কোন জিকিরের কথা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the widest list of what dhikr Allah means here, most of it with names. Mujahid, Qatada and others: the Qur'an. Sufyan ibn 'Uyayna: His command. Muqatil: His promise. Ibn 'Abbas: swearing by His name. Then, without names: the remembrance of His favour and His blessings; and, as it is said, that they remember Allah and reflect on His signs, and so come to know the perfection of His power with clear sight. For the second clause he adds three more unnamed readings: obedience to Allah, His reward and His promise.",
            "bn": "এখানে যিকরুল্লাহ বলতে কী বোঝায়, তার সবচেয়ে বড় তালিকা দেন কুরতুবী, বেশিরভাগই নামসহ। মুজাহিদ, কাতাদা ও অন্যরা বলেন: কুরআন। সুফিয়ান ইবন উয়াইনা বলেন: তাঁর আদেশ। মুকাতিল বলেন: তাঁর ওয়াদা। ইবন আব্বাস বলেন: তাঁর নামে কসম করা। এরপর নাম ছাড়া আরও দুটি মত: তাঁর অনুগ্রহ ও নিয়ামতের স্মরণ। আর বলা হয়েছে, তারা আল্লাহকে স্মরণ করে, তাঁর নিদর্শন নিয়ে ভাবে, ফলে অন্তর্দৃষ্টি দিয়ে তাঁর পূর্ণ ক্ষমতা চিনতে পারে। দ্বিতীয় বাক্যের জন্য তিনি নাম ছাড়া আরও তিনটি মত যোগ করেন: আল্লাহর আনুগত্য, তাঁর সওয়াব এবং তাঁর ওয়াদা।"
          },
          {
            "en": "The reports do not agree on every name. Al-Baghawi also cites Muqatil, but has him say the Qur'an, where al-Qurtubi has him say His promise. Both books are reporting what reached them, and the difference is kept here as it stands. The Muyassar combines readings instead of choosing: in the first half, His tawhid and His remembrance; in the second, obedience to Him, His remembrance and His reward. Al-Qurtubi also gives a reading that their hearts are at rest continually through remembering Allah with their tongues.",
            "bn": "কোন মত কার, এ নিয়ে বর্ণনাগুলো সব জায়গায় এক নয়। বাগাভীও মুকাতিলের নাম আনেন, তবে তাঁর বর্ণনায় মুকাতিলের মত: কুরআন। কুরতুবীর বর্ণনায় সেই মুকাতিলেরই মত: তাঁর ওয়াদা। দুই গ্রন্থই নিজের কাছে যা পৌঁছেছে তা বর্ণনা করছে, তাই পার্থক্যটা এখানে যেমন আছে তেমনই রাখা হলো। মুয়াসসার একটি বেছে না নিয়ে মতগুলো একসঙ্গে আনে। প্রথম ভাগে তাঁর তাওহীদ ও জিকির, দ্বিতীয় ভাগে তাঁর আনুগত্য, জিকির ও সওয়াব। কুরতুবী আরেকটি মতও আনেন: মুখে আল্লাহর জিকির করার ফলে তাদের অন্তর সবসময় প্রশান্ত থাকে।"
          },
          {
            "en": "The reading of Ibn 'Abbas is the most particular, and both al-Qurtubi and al-Baghawi carry it in slightly different words. Al-Qurtubi: this is about oaths; when a man's opponent in a dispute swears by Allah, his heart settles. Al-Baghawi: when a Muslim swears by Allah on something, the hearts of the believers settle on it. On this reading the dhikr is the mention of His name in an oath, and that name alone is enough for a believing heart to rest on what was sworn.",
            "bn": "ইবন আব্বাসের মতটি সবচেয়ে নির্দিষ্ট। কুরতুবী ও বাগাভী দুজনেই তা এনেছেন, সামান্য ভিন্ন শব্দে। কুরতুবীর ভাষায়: এটি কসমের ব্যাপারে। বিবাদে প্রতিপক্ষ যখন আল্লাহর নামে কসম করে, তখন তার অন্তর শান্ত হয়ে যায়। বাগাভীর ভাষায়: কোনো মুসলিম যখন কোনো বিষয়ে আল্লাহর নামে কসম করে, মুমিনদের অন্তর তাতে আশ্বস্ত হয়। এই ব্যাখ্যায় জিকির মানে কসমে তাঁর নাম উচ্চারণ। আর মুমিনের অন্তর যে কথার ওপর কসম করা হলো তাতে ভরসা রাখতে ওই নামটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tongue's Words or the Book",
          "bn": "মুখের তাসবীহ, নাকি কিতাব"
        },
        "p": [
          {
            "en": "As-Sa'di sets out two readings and follows each to its end. On the first, dhikr Allah is the servant's remembrance of his Lord: tasbih, tahlil, takbir and the like. He then gives the reason hearts should rest in nothing else: nothing is more delightful to hearts, more longed for or sweeter, than love of their Creator, intimacy with Him and knowing Him. And he adds a measure: in proportion to a heart's knowledge of Allah and its love for Him will be its remembrance of Him.",
            "bn": "সা'দী দুটি মত সাজিয়ে দেন, আর প্রতিটিকে শেষ পর্যন্ত টেনে নেন। প্রথম মতে, যিকরুল্লাহ মানে বান্দার নিজের রবকে স্মরণ: তাসবীহ, তাহলীল, তাকবীর ইত্যাদি। অন্তর কেন আর কিছুতে স্থির হবে না, তার কারণও তিনি বলেন। স্রষ্টার ভালোবাসা, তাঁর সঙ্গে অন্তরঙ্গতা আর তাঁকে চেনার চেয়ে মধুর, কাঙ্ক্ষিত বা মিষ্টি আর কিছু অন্তরের কাছে নেই। সঙ্গে তিনি একটি মাপকাঠিও দেন: আল্লাহকে অন্তর যতটা চেনে আর যতটা ভালোবাসে, তাঁর জিকিরও করে ঠিক ততটা।"
          },
          {
            "en": "The second reading he introduces with it is said: dhikr Allah is His Book, which He sent down as a reminder, dhikra, for the believers. The hearts' rest then means this: when they come to know the meanings and rulings of the Qur'an, they settle on them, because these point to the clear truth, backed by proofs and demonstrations. Hearts, he says, settle only through certainty and knowledge, and in the Book of Allah these are secured in the fullest and most complete way.",
            "bn": "দ্বিতীয় মতটি তিনি আনেন 'বলা হয়েছে' দিয়ে। এ মতে যিকরুল্লাহ মানে তাঁর কিতাব, যা তিনি মুমিনদের জন্য যিকরা, উপদেশ হিসেবে নাযিল করেছেন। তখন অন্তরের প্রশান্তির অর্থ দাঁড়ায় এই: কুরআনের অর্থ আর বিধান যখন অন্তর বুঝতে পারে, তখন তাতে সে স্থির হয়। কারণ এগুলো সুস্পষ্ট সত্যের দিকে নিয়ে যায়, আর সেই সত্যের পেছনে আছে দলিল ও প্রমাণ। তাঁর কথায়, অন্তর স্থির হয় কেবল ইয়াকীন আর ইলমে। আল্লাহর কিতাবে এ দুটি আছে সবচেয়ে পূর্ণ ও নিখুঁতভাবে।"
          },
          {
            "en": "He then draws the contrast. Other books that do not refer back to it give hearts no such rest; they stay uneasy from conflicting evidence and opposing rulings. He cites 4:82: had it been from other than Allah, they would have found in it much contradiction. Only someone who has tested the Book of Allah and reflected on it, and on other branches of knowledge, recognises this, he says, and finds a great difference between them. Al-Baghawi's principle, stillness with certainty and agitation with doubt, sits close to this reading.",
            "bn": "এরপর তিনি পার্থক্যটা দেখান। যেসব গ্রন্থ কুরআনের দিকে ফেরে না, সেগুলো অন্তরকে এমন প্রশান্তি দেয় না। দলিলের পরস্পর বিরোধ আর বিধানের সংঘাতে অন্তর সেখানে অস্থিরই থেকে যায়। তিনি ৪:৮২ উদ্ধৃত করেন: এটি যদি আল্লাহ ছাড়া অন্য কারও কাছ থেকে আসত, তবে তারা এতে অনেক অসংগতি পেত। তাঁর মতে, যে আল্লাহর কিতাব পরখ করেছে, তা নিয়ে ভেবেছে, আর অন্যান্য জ্ঞানশাস্ত্র নিয়েও ভেবেছে, কেবল সে-ই এটা বোঝে এবং দুইয়ের মধ্যে বিরাট পার্থক্য দেখতে পায়। বাগাভীর মূলনীতি, ইয়াকীনে স্থিরতা আর সন্দেহে অস্থিরতা, এই মতেরই কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts That Also Tremble",
          "bn": "যে অন্তর কেঁপেও ওঠে"
        },
        "p": [
          {
            "en": "Another verse seems to say the opposite. In 8:2 the believers are those whose hearts tremble, wajilat qulubuhum, when Allah is mentioned. Al-Baghawi puts the question himself: how can rest and trembling be in one state? His answer divides what is remembered. Trembling comes at the mention of the threat and the punishment; rest comes at the mention of the promise and the reward. Hearts tremble when they recall the justice of Allah and the severity of His reckoning, and settle when they recall His favour, His reward and His generosity.",
            "bn": "আরেকটি আয়াত শুনলে মনে হয় উল্টো কথা বলছে। ৮:২ আয়াতে মুমিন তারাই, আল্লাহর নাম উচ্চারিত হলে যাদের অন্তর কেঁপে ওঠে, ওয়াজিলাত কুলূবুহুম। প্রশ্নটা বাগাভী নিজেই তোলেন: প্রশান্তি আর কম্পন একই অবস্থায় থাকে কী করে? তাঁর জবাব ভাগ করে দেয় কী স্মরণ করা হচ্ছে তা। কম্পন আসে শাস্তি ও সতর্কবাণীর উল্লেখে, প্রশান্তি আসে ওয়াদা ও সওয়াবের উল্লেখে। আল্লাহর ইনসাফ আর তাঁর হিসাবের কঠোরতা মনে পড়লে অন্তর কাঁপে। আর তাঁর অনুগ্রহ, সওয়াব ও দয়া মনে পড়লে অন্তর স্থির হয়।"
          },
          {
            "en": "Al-Qurtubi has the same pairing inside his list of readings, without naming 8:2: hearts settle at the remembrance of His favour and blessings, as they tremble at the remembrance of His justice, His retribution and His decree. Both commentators use the verb tawjal, from the same root as wajilat in 8:2. In both commentators the two verses describe the same believing hearts, answering two different things remembered about one Lord. The passage 8:2 to 8:4 has its own article, with the narration attached to it there, and that material is not repeated here.",
            "bn": "কুরতুবীর মতের তালিকাতেও একই জোড়া আছে, যদিও তিনি ৮:২ আয়াতের নাম নেন না। তাঁর ভাষায়, আল্লাহর অনুগ্রহ ও নিয়ামতের স্মরণে অন্তর প্রশান্ত হয়, যেমন তাঁর ইনসাফ, প্রতিশোধ আর ফয়সালার স্মরণে অন্তর কাঁপে। কাঁপার জন্য দুজনেই তাওজালু ক্রিয়াটি ব্যবহার করেন, যার ধাতু ৮:২ আয়াতের ওয়াজিলাত শব্দেরই ধাতু। দুই মুফাসসিরের কাছেই আয়াত দুটি একই মুমিন অন্তরের কথা বলে। সেই অন্তর একই রবের দুই ভিন্ন দিকের স্মরণে দুইভাবে সাড়া দেয়। ৮:২ থেকে ৮:৪ আয়াতের জন্য আলাদা প্রবন্ধ আছে, সেখানকার হাদীসসহ। সে আলোচনা এখানে আর ফিরিয়ে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Hearts Are Meant",
          "bn": "কাদের অন্তরের কথা"
        },
        "p": [
          {
            "en": "At-Tabari glosses the second clause in his own words as the hearts of the believers, then records a narrower view with the words it was said: that it meant the hearts of the believers among the Companions of the Messenger of Allah ﷺ. He gives it from Mujahid by more than one chain: for Muhammad and his Companions. He also reports Sufyan ibn 'Uyayna on the first half: they are the Companions of Muhammad ﷺ. Al-Qurtubi likewise reports from Mujahid that they are the Companions of the Prophet ﷺ.",
            "bn": "দ্বিতীয় বাক্যের ব্যাখ্যায় তাবারী নিজের ভাষায় বলেন: মুমিনদের অন্তর। তারপর 'বলা হয়েছে' দিয়ে একটি সংকীর্ণ মত লিপিবদ্ধ করেন: এর দ্বারা রাসূলুল্লাহ ﷺ-এর সাহাবিদের মধ্যে যারা মুমিন, তাদের অন্তর বোঝানো হয়েছে। মতটি তিনি মুজাহিদ থেকে একাধিক সনদে আনেন: মুহাম্মাদ ও তাঁর সাহাবিদের জন্য। প্রথম ভাগ সম্পর্কে সুফিয়ান ইবন উয়াইনার কথাও তিনি বর্ণনা করেন: তারা মুহাম্মাদ ﷺ-এর সাহাবিগণ। কুরতুবীও মুজাহিদ থেকে বর্ণনা করেন যে তারা নবী ﷺ-এর সাহাবি।"
          },
          {
            "en": "Al-Qurtubi, as noted above, reports a different comment from Sufyan, on what the remembrance is rather than on who remembers. Neither commentator sets the two views against each other: the narrower one names the Companions, and the general one, which at-Tabari gives as his own, speaks of believers as such. None of the commentaries fetched for this verse attaches a hadith to it. Narrations on dhikr itself are given with 2:152 and 7:205 and are not repeated here.",
            "bn": "আগেই বলা হয়েছে, কুরতুবী সুফিয়ানের ভিন্ন একটি মন্তব্য আনেন। সেটি কে স্মরণ করে তা নিয়ে নয়, কী স্মরণ করা হয় তা নিয়ে। কোনো মুফাসসিরই মত দুটিকে পরস্পরের বিপক্ষে দাঁড় করান না। সংকীর্ণ মতটি সাহাবিদের নাম বলে দেয়। আর সাধারণ মতটি, যা তাবারী নিজের কথা হিসেবে দেন, সব মুমিনের কথা বলে। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। জিকির বিষয়ক হাদীস ২:১৫২ ও ৭:২০৫ আয়াতের প্রবন্ধে আছে, এখানে আর পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Settled Heart to Tuba",
          "bn": "প্রশান্ত অন্তর থেকে তূবা"
        },
        "p": [
          {
            "en": "The next verse adds deeds to faith and names what is theirs: those who have believed and done righteous deeds, tuba lahum wa husnu ma'ab, a good state is theirs and a good return (13:29). Ibn Kathir reports from Ibn 'Abbas, through 'Ali ibn Abi Talha, that tuba means happiness and comfort of the eye, and from Qatada that it is an Arabic word meaning you have attained something good; he calls the glosses synonymous. One verse describes the believers' hearts; the next names what awaits them.",
            "bn": "পরের আয়াত ঈমানের সঙ্গে আমল যোগ করে এবং তাদের প্রাপ্যের নাম বলে: যারা ঈমান এনেছে ও সৎকাজ করেছে, তূবা লাহুম ওয়া হুসনু মাআব, তাদের জন্য সুখময় অবস্থা আর উত্তম প্রত্যাবর্তন (১৩:২৯)। ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস থেকে বর্ণনা করেন যে তূবা মানে আনন্দ আর চোখ জুড়ানো প্রশান্তি। কাতাদা থেকে বর্ণনা করেন, এটি একটি আরবি শব্দ, যার অর্থ: তুমি ভালো কিছু পেয়েছ। ইবন কাসীরের মতে এসব ব্যাখ্যা সমার্থক। এক আয়াত মুমিনদের অন্তরের বর্ণনা দেয়, পরের আয়াত বলে তাদের জন্য কী অপেক্ষা করছে।"
          },
          {
            "en": "Taken together, the commentators give the reader several things that the remembrance of Allah may be: the Qur'an, His command, His promise, His name in an oath, His favour, His signs, the servant's tasbih and tahlil. Most are tied by name to whoever said them, and each ties the heart's rest to Allah. As-Sa'di's measure turns the verse back on its reader: remembrance follows knowledge of Allah and love for Him. The second clause puts bi-dhikri-llah first, and he read it to mean nothing other than His remembrance.",
            "bn": "সব মিলিয়ে, আল্লাহর জিকির বলতে কী হতে পারে, মুফাসসিররা পাঠকের সামনে কয়েকটি উত্তর রাখেন: কুরআন, তাঁর আদেশ, তাঁর ওয়াদা, কসমে তাঁর নাম, তাঁর অনুগ্রহ, তাঁর নিদর্শন, আর বান্দার তাসবীহ ও তাহলীল। বেশিরভাগ মতের সঙ্গে আছে যিনি বলেছেন তাঁর নাম, আর প্রতিটিই অন্তরের প্রশান্তিকে বাঁধে আল্লাহর সঙ্গে। সা'দীর মাপকাঠি আয়াতটিকে পাঠকের দিকেই ফিরিয়ে দেয়: জিকির চলে আল্লাহকে চেনা আর ভালোবাসার পেছনে পেছনে। দ্বিতীয় বাক্যে বিযিকরিল্লাহ এসেছে সবার আগে, আর সা'দী এর অর্থ নিয়েছেন: তাঁর জিকির ছাড়া আর কিছুতে নয়।"
          }
        ]
      }
    ]
  },
  "13:29": {
    "sections": [
      {
        "h": {
          "en": "A Sentence With Its Answer",
          "bn": "বাক্যের শুরু আর তার উত্তর"
        },
        "p": [
          {
            "en": "The verse is eight Arabic words, and it is a whole sentence. Alladhina amanu wa 'amilu s-salihat, those who have believed and done righteous deeds, is its subject; tuba lahum wa husnu ma'ab, tuba is theirs and a good place of return, is what it says about them. Al-Baghawi and al-Qurtubi both divide it that way. The verse before opens with the same two words, alladhina amanu, and describes hearts at rest in the remembrance of Allah (13:28). This one adds deeds to faith and then says what belongs to such people.",
            "bn": "আয়াতটিতে আরবি শব্দ মাত্র আটটি, আর এতেই একটি বাক্য পূর্ণ হয়ে গেছে। আল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত, যারা ঈমান এনেছে ও সৎকাজ করেছে: কথা শুরু হয়েছে তাদের নিয়ে। তূবা লাহুম ওয়া হুসনু মাআব, তাদের জন্য তূবা আর ফেরার উত্তম ঠিকানা: এ হলো তাদের সম্পর্কে বলা কথা। বাগাভী ও কুরতুবী দুজনেই বাক্যটিকে এভাবে ভাগ করেন। আগের আয়াতের শুরুতেও একই দুটি শব্দ, আল্লাযীনা আমানূ। সেখানে ছিল আল্লাহর জিকিরে প্রশান্ত অন্তরের বর্ণনা (১৩:২৮)। এ আয়াত ঈমানের পাশে আমলকে রাখে, তারপর জানায় এমন মানুষের পাওনা কী।"
          },
          {
            "en": "Al-Qurtubi ends his comment with another reading, given without a name. On it the sense is: those who believed, and whose hearts are at rest in the remembrance of Allah, and who did righteous deeds, tuba is theirs. The resting heart of 13:28 is carried into this verse and stands between faith and deeds. The reflection on 13:28 closes with two early glosses of tuba, from Ibn 'Abbas and Qatada. Here the word is followed through its wider range, and then the second gift, husnu ma'ab.",
            "bn": "কুরতুবী তাঁর আলোচনার শেষে আরেকটি পাঠ আনেন, কারও নাম না নিয়ে। সে পাঠে কথাটা দাঁড়ায় এমন: যারা ঈমান এনেছে, আল্লাহর জিকিরে যাদের অন্তর প্রশান্ত, আর যারা সৎকাজ করেছে, তূবা তাদের জন্য। ১৩:২৮ আয়াতের সেই শান্ত অন্তর এভাবে এ আয়াতেও চলে আসে, জায়গা নেয় ঈমান আর আমলের মাঝখানে। ১৩:২৮ নিয়ে লেখাটি শেষ হয়েছে তূবার দুটি প্রাচীন ব্যাখ্যা দিয়ে, ইবন আব্বাস ও কাতাদার। এখানে শব্দটি নিয়ে বাকি মতগুলোও দেখা হবে। তারপর আসবে দ্বিতীয় উপহার, হুসনু মাআব।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds the Eye Cannot See",
          "bn": "যে আমল চোখে ধরা পড়ে না"
        },
        "p": [
          {
            "en": "What counts as as-salihat? At-Tabari answers briefly: the righteous among deeds, and that means acting on what their Lord commanded them. The Muyassar keeps the two parts side by side: they believed in Allah and His Messenger, and they did righteous deeds. As-Sa'di says more. They believed with their hearts in Allah, His angels, His Books, His messengers and the Last Day, and they proved this faith true with righteous deeds. In his wording the deed confirms the faith; it is where a person's belief shows that it was meant.",
            "bn": "আস-সালিহাত বলতে কোন কাজ বোঝায়? তাবারী অল্প কথায় উত্তর দেন: আমলের মধ্যে যা সৎ, অর্থাৎ তাদের রব যা আদেশ করেছেন তা পালন করা। মুয়াসসার দুটি অংশকে পাশাপাশি রাখে: তারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে, আর সৎকাজ করেছে। সা'দী আরেকটু খুলে বলেন। তারা অন্তর দিয়ে ঈমান এনেছে আল্লাহর উপর, তাঁর ফেরেশতা, কিতাব ও রাসূলগণের উপর, আর শেষ দিনের উপর। তারপর নেক আমল দিয়ে সেই ঈমানকে সত্য প্রমাণ করেছে। তাঁর কথায় আমলই ঈমানের সাক্ষী। বিশ্বাসটা যে মন থেকে ছিল, আমলেই তা বোঝা যায়।"
          },
          {
            "en": "Then he divides the deeds into two. There are deeds of the heart, such as love of Allah, fear of Him and hope in Him, and there are deeds of the limbs, such as prayer and the like. The heart's deeds come first in his list. It follows from his division that the verse is not asking only for what other people can watch. Someone whose body can do little today may still be doing much, and someone whose hands are never idle may find, on looking inward, that a whole kind of deed has been left undone.",
            "bn": "এরপর তিনি আমলকে দুই ভাগ করেন। এক ভাগ অন্তরের আমল, যেমন আল্লাহকে ভালোবাসা, তাঁকে ভয় করা, তাঁর কাছে আশা রাখা। আরেক ভাগ অঙ্গপ্রত্যঙ্গের আমল, যেমন সালাত ও এ রকম অন্য কাজ। তাঁর তালিকায় অন্তরের আমলই আগে এসেছে। এ ভাগ থেকে বোঝা যায়, আয়াতটি শুধু লোকে দেখতে পায় এমন কাজ চাইছে না। শরীর যার আজ প্রায় অচল, সেও হয়তো অনেক আমল করে চলেছে। আর যার হাত কখনো থামে না, সে নিজের ভেতরে তাকিয়ে হয়তো দেখবে, এক ধরনের আমল পুরোটাই বাকি পড়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Used Only This Once",
          "bn": "শুধু এখানেই যে শব্দ এসেছে"
        },
        "p": [
          {
            "en": "Tuba occurs in the Qur'an only here, but its family is found all through the Book: it comes from t-y-b, the root of tayyib, good and wholesome. Az-Zajjaj, quoted by al-Qurtubi, explains the form. It is fu'la from tib, and it means the state they find pleasant. It was originally tuyba; the ya carried no vowel and came after a u, so it turned into waw, as it did in musir and muqin. An-Nahhas, also in al-Qurtubi, gives the same root and puts the sense simply: the good life is theirs.",
            "bn": "তূবা শব্দটি কুরআনে শুধু এখানেই এসেছে। তবে এর আত্মীয় শব্দ ছড়িয়ে আছে পুরো কিতাবে, কারণ এর মূল ত-ই-ব, যা থেকে আসে তাইয়িব: ভালো, পবিত্র। কুরতুবীর উদ্ধৃতিতে যাজ্জাজ শব্দটির গড়ন বুঝিয়ে দেন। তীব থেকে ফু'লা ওজনে এটি তৈরি, আর মানে এমন অবস্থা যা তাদের কাছে মনোরম। আদতে ছিল তুইবা। ইয়া হরফে হরকত ছিল না, তার আগে ছিল পেশ, তাই ইয়া বদলে ওয়াও হয়ে গেছে, যেমন হয়েছে মূসির ও মূকিন শব্দে। কুরতুবীর কাছেই নাহহাস একই মূলের কথা বলেন, আর অর্থটা বলেন সহজ করে: উত্তম জীবন তাদেরই।"
          },
          {
            "en": "Al-Bukhari says the same in his Sahih. At the end of hadith 2887, in which the word occurs, stands a note that tuba is fu'la from everything tayyib, and that its waw was once a ya. People also said it to one another. Qatada, in al-Baghawi, gives the phrase as one man says it to another, tuba laka, meaning that good has come to him. At-Tabari has a shorter form, tubaka, and sets it beside waylaka, woe to you, to explain the grammar. The comparison is only grammatical, yet it is worth noticing: wayl opens 83:1 and 104:1 as a warning, and tuba stands here as good news.",
            "bn": "বুখারীর সহীহ গ্রন্থেও একই কথা আছে। ২৮৮৭ নম্বর হাদীসে শব্দটি এসেছে, আর তার শেষে টীকা আছে: তূবা হলো যা কিছু তাইয়িব তা থেকে ফু'লা, এর ওয়াও আগে ছিল ইয়া। মানুষ একে অন্যকেও কথাটি বলত। বাগাভীর উদ্ধৃতিতে কাতাদা দেখান, একজন আরেকজনকে বলে তূবা লাকা, মানে তুমি ভালো কিছু পেয়েছ। তাবারী আনেন আরও ছোট একটি রূপ, তূবাকা। ব্যাকরণ বোঝাতে তিনি তার পাশে রাখেন ওয়াইলাকা, তোমার দুর্ভোগ। তুলনাটা কেবল ব্যাকরণের, তবু খেয়াল করার মতো। ৮৩:১ ও ১০৪:১ শুরু হয় সতর্কবাণীর শব্দ ওয়াইল দিয়ে, আর এখানে তূবা দাঁড়িয়ে আছে সুখবর হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "How Good Is What Is Theirs",
          "bn": "কত উত্তম তাদের পাওনা"
        },
        "p": [
          {
            "en": "At-Tabari sets out the early explanations one after another: some said this, others said that. 'Ikrima: ni'ma ma lahum, how good is what they have. Ad-Dahhak: ghibta, an enviable happiness. Ibn 'Abbas: joy and comfort of the eye. Qatada: husna, the best is theirs. Ibrahim an-Nakha'i: good is theirs, and in a second report from him, the good and the honour that Allah has given them. Each of these answers describes how things will be for these people. None of them, so far, names a place.",
            "bn": "তাবারী প্রাচীন ব্যাখ্যাগুলো একটির পর একটি সাজান: কেউ বলেছেন এই, অন্যেরা বলেছেন ওই। ইকরিমা: নি'মা মা লাহুম, তাদের যা আছে তা কতই না উত্তম। দাহহাক: গিবতা, এমন সুখ যা দেখে অন্যেরও পেতে ইচ্ছে করে। ইবন আব্বাস: আনন্দ আর চোখের শীতলতা। কাতাদা: হুসনা, সবচেয়ে ভালোটা তাদের। ইবরাহীম নাখঈ: তাদের জন্য কল্যাণ। তাঁর আরেক বর্ণনায় আছে, আল্লাহ তাদের যে কল্যাণ ও সম্মান দিয়েছেন। প্রতিটি উত্তরই বলছে এই মানুষগুলোর অবস্থা কেমন হবে। কোনো জায়গার নাম এখনো কেউ বলেননি।"
          },
          {
            "en": "Are these rival views? Ibn Kathir says no: these sayings are one thing, and there is no contradiction between them. An-Nahhas, in al-Qurtubi, explains why they sit so near each other: the word is from tib, and all of these things go back to what is tayyib. At-Tabari keeps them under separate headings. The Muyassar, which gives the whole verse a single line, simply joins them: joy, comfort of the eye and a good state.",
            "bn": "এগুলো কি পরস্পরবিরোধী মত? ইবন কাসীর বলেন, না। তাঁর কাছে সব কথা আসলে একই, এদের মধ্যে কোনো বিরোধ নেই। এগুলো এত কাছাকাছি কেন, কুরতুবীর উদ্ধৃতিতে নাহহাস তা বুঝিয়ে দেন: শব্দটি এসেছে তীব থেকে, আর এই সবকিছু শেষ পর্যন্ত তাইয়িব জিনিসের কাছেই ফিরে যায়। তাবারী এগুলোকে আলাদা আলাদা শিরোনামে রাখেন। মুয়াসসার গোটা আয়াতের জন্য লেখে একটি মাত্র লাইন, আর সেখানে সব মিলিয়ে দেয়: আনন্দ, চোখের শীতলতা, ভালো অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word From Another Shore",
          "bn": "শব্দটি কি ভিন দেশের"
        },
        "p": [
          {
            "en": "Another group says that tuba is the Garden itself. At-Tabari reports this from Mujahid and from 'Ikrima, and gives the sense of the sentence on this reading: the Garden is theirs. Some early reports add that the word came from elsewhere. Sa'id ibn Jubayr transmits from Ibn 'Abbas that it is the name of the Garden, or of the land of the Garden, in the language of Abyssinia. Sa'id ibn Masjuh calls it the name of the Garden in the language of India, and ar-Rabi' ibn Anas says that it means an orchard, bustan, in that language.",
            "bn": "আরেক দলের মতে তূবা মানে জান্নাতই। তাবারী এ মত বর্ণনা করেন মুজাহিদ ও ইকরিমা থেকে, আর এ পাঠে বাক্যের অর্থও বলে দেন: জান্নাত তাদের। কিছু প্রাচীন বর্ণনা বলে, শব্দটি এসেছে বাইরে থেকে। সাঈদ ইবন জুবাইর ইবন আব্বাস থেকে বর্ণনা করেন, হাবশার ভাষায় এটি জান্নাতের নাম, কিংবা জান্নাতের ভূমির নাম। সাঈদ ইবন মাসজূহ বলেন, হিন্দের ভাষায় এটি জান্নাতের নাম। আর রাবী ইবন আনাসের মতে সে ভাষায় এর মানে বুস্তান, অর্থাৎ বাগান।"
          },
          {
            "en": "Qatada, on the other hand, calls it an Arabic word, and the scholars of language quoted above derive it from an Arabic root. Al-Qushayri, in al-Qurtubi, offers a way for both to be right, and he puts it with an if. Speaking just after the report about India, he says that if this is sound, it is a case of two languages agreeing. The question is left there. Wherever the word was first spoken, this second group hears a place in it, where the first group heard a state.",
            "bn": "অন্যদিকে কাতাদা একে বলেন আরবি শব্দ। উপরে যে ভাষাবিদদের কথা এসেছে, তাঁরাও শব্দটির মূল খুঁজে পান আরবিতেই। কুরতুবীর উদ্ধৃতিতে কুশাইরী এমন একটি পথ দেখান, যাতে দুই পক্ষই ঠিক থাকে। তবে কথাটা তিনি বলেন 'যদি' দিয়ে। হিন্দের ভাষার বর্ণনাটির ঠিক পরেই তাঁর মন্তব্য: এটি যদি সহীহ হয়, তবে এ হলো দুই ভাষার মিলে যাওয়া। প্রশ্নটা এখানেই থাক। শব্দটি প্রথম যেখানেই উচ্চারিত হোক, প্রথম দল এতে শুনেছেন অবস্থার কথা, আর এই দ্বিতীয় দল শুনেছেন জায়গার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Tree Called Tuba",
          "bn": "তূবা নামের গাছ"
        },
        "p": [
          {
            "en": "A third group says that tuba is a tree in the Garden. At-Tabari reports it from Ibn 'Abbas, Abu Hurayra, Shahr ibn Hawshab, Mughith ibn Sumayy and others. Ibn Kathir relates it from a number of the early Muslims, with the detail that every home of the Garden has a branch of that tree. At-Tabari notes what this does to the sentence. Tuba is then a proper name, like Zayd or 'Amr, and wa husnu can only be joined to it in the nominative.",
            "bn": "তৃতীয় দলের মতে তূবা জান্নাতের একটি গাছ। তাবারী এ মত বর্ণনা করেন ইবন আব্বাস, আবূ হুরায়রা, শাহর ইবন হাওশাব, মুগীস ইবন সুমাই ও আরও কয়েকজন থেকে। ইবন কাসীর সালাফের অনেকের কাছ থেকে কথাটি বর্ণনা করেন, সঙ্গে এই বিবরণ যে জান্নাতের প্রতিটি ঘরে সে গাছের একটি ডাল আছে। এতে বাক্যের গড়নে কী বদলায়, তাবারী তা দেখিয়ে দেন। তূবা তখন যায়দ বা আমরের মতো একটি নাম, আর ওয়া হুসনু শব্দটিকে তার সঙ্গে পেশ দিয়েই জুড়তে হয়।"
          },
          {
            "en": "Al-Qurtubi calls this the sound view, and rests it on a report raised to the Prophet ﷺ through 'Utba ibn 'Abd as-Sulami, which at-Tabari also relays. A second report, from Abu Sa'id al-Khudri, is in at-Tabari and, as Ibn Kathir shows, in Ahmad. Both name the tree Tuba. They are only mentioned here: their wording is not given, and no grading is claimed for them. The longer descriptions of the tree that come from early narrators are left aside.",
            "bn": "কুরতুবীর মতে এটিই সঠিক মত। এর ভিত্তি হিসেবে তিনি নেন উতবা ইবন আবদ আস-সুলামীর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা, যা তাবারীও এনেছেন। আবূ সাঈদ খুদরী থেকে আরেকটি বর্ণনা আছে তাবারীর কাছে, আর ইবন কাসীর দেখান, সেটি আহমাদেও আছে। দুটি বর্ণনাতেই গাছটির নাম তূবা। এখানে এগুলোর শুধু উল্লেখ করা হলো। ভাষা দেওয়া হয়নি, কোনো মানও দাবি করা হচ্ছে না। প্রাচীন বর্ণনাকারীদের কাছ থেকে গাছটির আরও লম্বা যেসব বিবরণ এসেছে, সেগুলো এখানে আনা হলো না।"
          },
          {
            "en": "The two Sahihs do have a tree. Al-Bukhari (6552) and Muslim (2827) record from Sahl ibn Sa'd that there is a tree in the Garden whose shade a rider would travel for a hundred years without crossing. Ibn Kathir cites it under this verse, but in neither wording is the tree called Tuba. The same shade, as Abu Hurayra and Anas narrated it, is quoted with 56:27 and 36:56. As-Sa'di brings the views together: he explains tuba as a good state, and counts the tree of Tuba, with that shade, among the things the good state includes.",
            "bn": "দুই সহীহ গ্রন্থে অবশ্য একটি গাছের কথা আছে। বুখারী (৬৫৫২) ও মুসলিম (২৮২৭) সাহল ইবন সা'দ থেকে বর্ণনা করেন, জান্নাতে এমন এক গাছ আছে যার ছায়ায় আরোহী একশো বছর চলেও তা পার হতে পারবে না। ইবন কাসীর এ আয়াতের আলোচনায় হাদীসটি আনেন, তবে দুই গ্রন্থের কোনোটির ভাষাতেই গাছটির নাম তূবা বলা হয়নি। আবূ হুরায়রা ও আনাসের বর্ণনায় সেই ছায়ার কথা উদ্ধৃত আছে ৫৬:২৭ ও ৩৬:৫৬ আয়াতের লেখায়। সা'দী মতগুলোকে এক জায়গায় আনেন। তাঁর ব্যাখ্যায় তূবা মানে ভালো অবস্থা, আর সেই ছায়াসহ তূবা গাছটি এ ভালো অবস্থারই একটি অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Tuba in the Prophet's Speech",
          "bn": "নবীজি ﷺ যখন তূবা বলেছেন"
        },
        "p": [
          {
            "en": "The same word is heard in other narrations. One is enough here; it is general, and the commentaries read here do not attach it to this verse. Ibn Majah (3818) has it from 'Abdullah ibn Busr (RA), and gives no grading there. The Prophet ﷺ said: \"Glad tidings to those who find a lot of seeking forgiveness in the record of their deeds.\" The published English says glad tidings; the Arabic says tuba. There the word is tied to something a person does. The verse does the same on a wider scale: it puts faith and righteous deeds first, and only then says tuba.",
            "bn": "একই শব্দ আরও কিছু হাদীসে শোনা যায়। এখানে একটিই আনা হলো। এটি সাধারণ বর্ণনা, এখানে পড়া তাফসীরগুলো একে এ আয়াতের সঙ্গে জোড়েনি। ইবন মাজাহ (৩৮১৮) আবদুল্লাহ ইবন বুসর (রাঃ) থেকে হাদীসটি বর্ণনা করেন, তবে সেখানে কোনো মান উল্লেখ করেননি। নবী ﷺ বলেছেন: \"সুসংবাদ তার জন্য, যে নিজের আমলনামায় অনেক ইস্তিগফার পেয়েছে।\" (আমাদের অনুবাদ) বাংলায় যা সুসংবাদ, আরবিতে সেটিই তূবা। শব্দটি এখানে জুড়ে আছে মানুষ যা করে তার সঙ্গে। আয়াতটিও তা-ই করে, আরও বড় পরিসরে: আগে আসে ঈমান ও নেক আমল, তূবা আসে তার পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Somewhere Good to Return",
          "bn": "ফেরার মতো সুন্দর ঠিকানা"
        },
        "p": [
          {
            "en": "The second gift is husnu ma'ab. At-Tabari glosses it as husnu munqalab, a good place to turn back to, with a report from ad-Dahhak in the same words, and al-Baghawi explains it in the same way. Al-Qurtubi gives only the verb behind it: aba, said of someone who returns. The Muyassar names the destination: a good return to Allah's Garden and His pleasure. The noun itself is taken apart in the reflection on 78:22, where it is the transgressors' place of return, and 38:50 names the good return as Gardens of 'Adn.",
            "bn": "দ্বিতীয় উপহার হুসনু মাআব। তাবারী এর অর্থ করেন হুসনু মুনকালাব, ফিরে যাওয়ার উত্তম জায়গা। দাহহাক থেকেও তিনি হুবহু এই কথা বর্ণনা করেন, আর বাগাভীর ব্যাখ্যাও একই। কুরতুবী শুধু পেছনের ক্রিয়াটি বলে দেন: আবা, কেউ ফিরে এলে যা বলা হয়। মুয়াসসার গন্তব্যের নামটাও বলে: আল্লাহর জান্নাত ও তাঁর সন্তুষ্টির দিকে সুন্দর ফেরা। মাআব শব্দটির খুঁটিনাটি আছে ৭৮:২২ আয়াতের লেখায়, সেখানে এটি সীমালঙ্ঘনকারীদের ফেরার জায়গা। আর ৩৮:৫০ উত্তম প্রত্যাবর্তনের নাম বলে দেয়: আদনের জান্নাত।"
          },
          {
            "en": "The Qur'an joins these two words in only a few places; the comparison is this article's own. In 3:14 the best return is with Allah. Of Dawud (AS) it says that he has nearness with Allah and husna ma'ab, a good place of return (38:25), and it says the same, word for word, of Sulayman (AS) (38:40). In 38:49 the pair is for the mindful. In 13:29 no prophet is named and no rank mentioned, only faith and righteous deeds. The likeness is in wording and does not make their ranks equal. Still, words spoken about two prophets are spoken here about believers whose names we are not given.",
            "bn": "কুরআন এ দুটি শব্দকে একসঙ্গে এনেছে অল্প কয়েক জায়গায়। তুলনাটা এ লেখার নিজের। ৩:১৪ আয়াতে উত্তম প্রত্যাবর্তন আল্লাহর কাছে। দাউদ (আঃ) সম্পর্কে বলা হয়েছে, আল্লাহর কাছে তাঁর জন্য আছে নৈকট্য আর হুসনা মাআব, ফেরার উত্তম জায়গা (৩৮:২৫)। সুলাইমান (আঃ) সম্পর্কেও হুবহু একই কথা (৩৮:৪০)। ৩৮:৪৯ আয়াতে কথাটি মুত্তাকীদের জন্য। আর ১৩:২৯ আয়াতে কোনো নবীর নাম নেই, কোনো পদমর্যাদার কথাও নেই, আছে শুধু ঈমান আর নেক আমল। মিলটা শব্দের, এতে মর্যাদা সমান হয়ে যায় না। তবু যে কথা দুজন নবীকে নিয়ে বলা হয়েছে, এখানে তা বলা হয়েছে এমন মুমিনদের নিয়ে, যাদের নাম আমাদের জানানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Toward a Good Return",
          "bn": "ফেরার পথে আজকের দিনটি"
        },
        "p": [
          {
            "en": "As-Sa'di says how the good state and the good return come about: through what these people attain of Allah's pleasure and His honour, in this world and in the Hereafter. He adds that theirs is complete ease and full tranquillity, tamam at-tuma'nina, a noun from the same family as the verb in 13:28, where hearts come to rest. On his reading, then, the gift is not kept entirely for later. Something of it may reach a person now, in a heart that has grown still in Allah's remembrance, while its fullness waits at the place of return.",
            "bn": "এই ভালো অবস্থা আর সুন্দর ফেরা কীভাবে আসে, সা'দী তা বলে দেন: আল্লাহর সন্তুষ্টি ও তাঁর দেওয়া সম্মান থেকে তারা যা পায় তার মাধ্যমে, দুনিয়াতেও, আখিরাতেও। তিনি আরও বলেন, তাদের জন্য আছে পরিপূর্ণ আরাম আর পূর্ণ প্রশান্তি, তামামুত তুমা'নীনা। ১৩:২৮ আয়াতে অন্তর শান্ত হওয়ার যে ক্রিয়া, এ শব্দ সেই একই পরিবারের। তাহলে তাঁর ব্যাখ্যায় উপহারটা পুরোপুরি পরের জন্য তুলে রাখা নয়। আল্লাহর জিকিরে যে অন্তর শান্ত হয়েছে, এর কিছুটা হয়তো সে এখনই পায়। পুরোটা অপেক্ষা করছে ফেরার সেই ঠিকানায়।"
          },
          {
            "en": "The verse names no one, and no one can be told from it that tuba is theirs, or that it is not. It gives two things to live by. A reader can take one from each side of as-Sa'di's list today: a deed of the limbs, such as a prayer that keeps being delayed, and a deed of the heart, such as hope in Allah where there has only been worry. Then some istighfar before sleep, with Ibn Majah's narration in mind. And a simple request in one's own words: O Allah, make my return to You a good one.",
            "bn": "আয়াতটি কারও নাম নেয়নি। তাই তূবা কার প্রাপ্য আর কার নয়, এ আয়াত দেখিয়ে কাউকে তা বলা যায় না। আয়াত দিয়েছে জীবনে ধরে রাখার দুটি জিনিস। সা'দীর তালিকার দুই পাশ থেকে আজ একটি করে বেছে নেওয়া যায়। অঙ্গপ্রত্যঙ্গের আমল থেকে হয়তো সেই সালাত, যা বারবার দেরি হয়ে যাচ্ছে। অন্তরের আমল থেকে হয়তো আল্লাহর কাছে আশা, যেখানে এতদিন ছিল শুধু দুশ্চিন্তা। তারপর ইবন মাজাহর হাদীসটি মনে রেখে ঘুমানোর আগে কিছু ইস্তিগফার। আর নিজের ভাষায় ছোট একটি চাওয়া: হে আল্লাহ, আপনার কাছে আমার ফেরাটা সুন্দর করে দিন।"
          }
        ]
      }
    ]
  },
  "13:30": {
    "sections": [
      {
        "h": {
          "en": "Thus, as Others Were Sent",
          "bn": "আগে যেমন পাঠানো হয়েছিল"
        },
        "p": [
          {
            "en": "Kadhalika arsalnaka: thus have We sent you. The verse opens with a comparison and leaves one side of it unspoken. Al-Hasan, quoted by al-Qurtubi, supplies it: We sent you as We sent the prophets before you. Al-Baghawi fills it out in the same way: as We sent the prophets to the nations, so We sent you to this nation. The Muyassar reads it along this line too. The sending of Muhammad ﷺ is placed inside a long history from the first word.",
            "bn": "কাযালিকা আরসালনাকা: এভাবেই আমি আপনাকে পাঠিয়েছি। আয়াতের শুরুতেই একটা তুলনা, কিন্তু তার এক পাশ মুখে বলা হয়নি। কুরতুবী হাসানের কথা এনে সেই পাশটা পূরণ করেন: আপনার আগে নবীদের যেমন পাঠিয়েছি, আপনাকেও তেমনি পাঠিয়েছি। বাগাভীও একইভাবে বলেন, নবীদের যেমন নানা জাতির কাছে পাঠিয়েছি, আপনাকে তেমনি পাঠিয়েছি এই জাতির কাছে। মুয়াসসারও এ পথেই হাঁটে। মুহাম্মাদ ﷺ-কে পাঠানোর কথাটা তাই প্রথম শব্দ থেকেই এক দীর্ঘ ইতিহাসের ভেতরে বসানো।"
          },
          {
            "en": "Al-Qurtubi records a second way to hear the comparison, under the words it is said. On it, what is likened is the favour: the gift to those to whom Muhammad ﷺ was sent is compared with the gift to those to whom the earlier prophets were sent. The first reading looks at the messengers, the second at the people who received them. Al-Qurtubi sets both down without choosing.",
            "bn": "তুলনাটা শোনার আরেকটা উপায় কুরতুবী লেখেন 'বলা হয়েছে' বলে। তাতে তুলনা হচ্ছে নেয়ামতের সঙ্গে নেয়ামতের। আগের নবীরা যাদের কাছে এসেছিলেন, তাদের উপর যে অনুগ্রহ হয়েছিল, মুহাম্মাদ ﷺ যাদের কাছে এলেন তাদের উপরও তেমনি অনুগ্রহ হলো। প্রথম অর্থে চোখ থাকে রাসূলদের দিকে, দ্বিতীয় অর্থে তাঁদের পাওয়া মানুষগুলোর দিকে। কুরতুবী দুটোই লেখেন, কোনোটা বেছে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nations That Came and Went",
          "bn": "কত জাতি এল আর গেল"
        },
        "p": [
          {
            "en": "Fi ummatin qad khalat min qabliha umam: to a nation before which nations have passed. At-Tabari explains umma here as a group of people, and the earlier nations as groups who were upon the like of what these are upon, and then passed away. As-Sa'di draws out what this means for the Prophet ﷺ. We sent Our messengers among those nations, he writes, so you are no novelty among the messengers, that they should find your message strange.",
            "bn": "ফী উম্মাতিন কাদ খালাত মিন কাবলিহা উমাম: এমন এক জাতির কাছে, যার আগে আরও বহু জাতি গত হয়েছে। তাবারী বলেন, এখানে উম্মত মানে একদল মানুষ। আগের জাতিগুলোও ছিল এমন নানা দল। এরা যার উপর আছে, তারাও ছিল তেমনি কিছুর উপর, তারপর তারা চলে গেছে। যাঁকে পাঠানো হলো তাঁর জন্য এর মানে কী, সা'দী তা খুলে বলেন। ওই জাতিগুলোর কাছেও আমি আমার রাসূলদের পাঠিয়েছি। তাই রাসূলদের মধ্যে আপনি নতুন কিছু নন যে আপনার রিসালাত তাদের কাছে অচেনা ঠেকবে।"
          },
          {
            "en": "Ibn Kathir hears comfort and warning together. The messengers before you were called liars, he says, so in them you have an example; and as punishment fell on those nations, let these people beware of the same. He cites 16:63, on messengers sent to earlier nations, and 6:34, on messengers who bore denial with patience until Allah's help reached them. As-Sa'di turns the thought into a question: will they not take a lesson from the generations that denied before them? The reflections on 6:34 and 16:63 stay longer with those verses.",
            "bn": "ইবন কাসীর এখানে সান্ত্বনা আর সতর্কতা দুটোই শোনেন। আপনার আগের রাসূলদেরও মিথ্যাবাদী বলা হয়েছে, তাই তাঁদের মধ্যে আপনার জন্য আদর্শ আছে। আর ওই জাতিগুলোর উপর যেমন শাস্তি নেমেছিল, এরাও যেন তেমন কিছু থেকে সাবধান হয়। তিনি আনেন ১৬:৬৩, যেখানে আগের জাতিগুলোর কাছে রাসূল পাঠানোর কথা। আনেন ৬:৩৪, যেখানে রাসূলেরা মিথ্যারোপ সয়ে সবর করেছেন, যতক্ষণ না আল্লাহর সাহায্য এসেছে। সা'দী কথাটা প্রশ্ন করে বলেন: আগে যারা অস্বীকার করেছিল, তাদের দেখে কি এরা শিক্ষা নেবে না? ওই দুই আয়াতের কথা বিস্তারিত আছে ৬:৩৪ ও ১৬:৬৩ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sent in Order to Recite",
          "bn": "পাঠানো হলো তিলাওয়াতের জন্য"
        },
        "p": [
          {
            "en": "Li-tatluwa 'alayhimu lladhi awhayna ilayk: so that you may recite to them what We revealed to you. The purpose of the sending is given in one verb. Al-Baghawi explains it simply as to read to them, and al-Qurtubi says that what is recited is the Qur'an. At-Tabari and Ibn Kathir widen the word to its aim: to convey to them the message Allah sent him with. So the task has two sides in these comments, words read aloud and a message delivered.",
            "bn": "লিতাতলুওয়া আলাইহিমুল্লাযী আওহাইনা ইলাইক: যাতে আপনি তাদের তিলাওয়াত করে শোনান, যা আমি আপনার কাছে ওহী করেছি। কেন পাঠানো হলো, একটি ক্রিয়াতেই তা বলা হয়ে গেল। বাগাভী সহজ করে বলেন, তাদের পড়ে শোনানোর জন্য। কুরতুবী বলেন, যা পড়া হবে তা কুরআন। তাবারী ও ইবন কাসীর শব্দটিকে তার উদ্দেশ্য পর্যন্ত নিয়ে যান: আল্লাহ যে বার্তা দিয়ে পাঠিয়েছেন, তা তাদের কাছে পৌঁছে দেওয়া। এ ব্যাখ্যাগুলোতে কাজটার তাই দুটি দিক, মুখে পড়ে শোনানো আর বার্তাটা পৌঁছে দেওয়া।"
          },
          {
            "en": "As-Sa'di adds what the reciting does. You do not speak from yourself, he writes; you recite to them the verses Allah revealed to you, which purify hearts and cleanse souls. In 13:27 the people had asked why no sign was sent down to him. This verse, and the link is this article's own, names what was in fact sent: words to be recited. The wonders they wanted, mountains moved and the dead made to speak, belong to 13:31, which has its own reflection.",
            "bn": "এই তিলাওয়াতে কী হয়, সা'দী তা বলে দেন। আপনি নিজের থেকে কিছু বলেন না। আপনি তাদের শোনান আল্লাহর ওহী করা আয়াত, যা অন্তরকে পবিত্র করে, নফসকে পরিশুদ্ধ করে। ১৩:২৭ আয়াতে লোকেরা জিজ্ঞেস করেছিল, তাঁর কাছে কোনো নিদর্শন নামে না কেন। এ আয়াত জানিয়ে দেয় আসলে কী নেমেছে: তিলাওয়াত করার মতো বাণী। এই যোগসূত্রটা এ লেখার নিজের। তারা যেসব বিস্ময় চেয়েছিল, পাহাড় সরে যাবে, মৃতেরা কথা বলবে, সেসব ১৩:৩১ আয়াতের বিষয়, তার আলাদা লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Exactly They Refused",
          "bn": "ঠিক কী মানতে চায়নি তারা"
        },
        "p": [
          {
            "en": "Wa hum yakfuruna bi-r-rahman: while they disbelieve in the Most Merciful. The Muyassar and as-Sa'di both read the clause as the state his people were in: he recites, and this is how they are. But what did they reject? For at-Tabari it is Allah's oneness; they deny it and call it a lie. The Muyassar too says that they rejected the oneness of ar-Rahman, and words the reply to match: ar-Rahman, whom you did not take as one God, is my Lord alone.",
            "bn": "ওয়া হুম ইয়াকফুরূনা বির-রহমান: অথচ তারা পরম দয়াময়কে অস্বীকার করে। মুয়াসসার ও সা'দী দুজনের কাছেই এ হলো তাঁর কওমের তখনকার অবস্থা। তিনি শোনাচ্ছেন, আর তারা আছে এই হালে। কিন্তু তারা ঠিক কী অস্বীকার করছিল? তাবারীর মতে আল্লাহর একত্ব। তারা তা মানত না, মিথ্যা বলত। মুয়াসসারও বলে, তারা রহমানের একত্ব অস্বীকার করেছিল। জবাবটাও সে সেভাবেই সাজায়: যে রহমানকে তোমরা এক ইলাহ বলে মানোনি, একমাত্র তিনিই আমার রব।"
          },
          {
            "en": "Ibn Kathir's answer turns on the name. They did not acknowledge ar-Rahman, he says, because they disdained to have Allah described as ar-Rahman ar-Rahim, the Most Merciful, the Ever-Merciful. Beside this he places 17:110, call upon Allah or call upon ar-Rahman, and a hadith of Sahih Muslim (2132) in which 'Abd ar-Rahman, servant of the Most Merciful, is one of the two names dearest to Allah; its wording is given with 7:190.",
            "bn": "ইবন কাসীরের উত্তর ঘোরে নামটিকে ঘিরে। তিনি বলেন, তারা রহমানকে স্বীকার করত না, কারণ আল্লাহকে আর-রহমান আর-রহীম, পরম দয়াময় পরম দয়ালু বলে ডাকা তাদের আত্মসম্মানে লাগত। এর পাশে তিনি রাখেন ১৭:১১০, আল্লাহ বলে ডাকো বা রহমান বলে ডাকো। আরও রাখেন সহীহ মুসলিমের একটি হাদীস (২১৩২), যেখানে আল্লাহর সবচেয়ে প্রিয় দুটি নামের একটি আবদুর রহমান, পরম দয়াময়ের বান্দা। হাদীসটির ভাষ্য আছে ৭:১৯০ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Met With Refusal",
          "bn": "রহমতের জবাবে প্রত্যাখ্যান"
        },
        "p": [
          {
            "en": "As-Sa'di looks at how they answered a kindness. They did not meet His mercy and His goodness with acceptance and thanks, he writes; they met them with denial and rejection. And he says what the greatest part of that goodness was: that We sent you to them as a messenger and sent down to you a Book. On his reading the two halves of the verse belong together. The sending was itself the mercy, and it came from Him whose name they refused.",
            "bn": "সা'দী দেখেন, অনুগ্রহের জবাবে তারা কী দিল। তিনি লেখেন, আল্লাহর রহমত ও ইহসান তারা কবুল করে শোকর আদায় করেনি, বরং অস্বীকার করে ফিরিয়ে দিয়েছে। সেই অনুগ্রহের সবচেয়ে বড় অংশ কোনটা, তা-ও তিনি বলেন: আমি আপনাকে তাদের কাছে রাসূল করে পাঠিয়েছি, আর আপনার উপর কিতাব নাযিল করেছি। তাঁর এ ব্যাখ্যায় আয়াতের দুই অর্ধেক জোড়া লেগে যায়। রাসূল পাঠানোটাই ছিল রহমত। আর তা এসেছিল তাঁরই কাছ থেকে, যাঁর নাম তারা মানতে চায়নি।"
          },
          {
            "en": "Why is Allah called ar-Rahman at this point, and not by another of His names? The reports in the next two sections point to events in which this very name was refused. As-Sa'di's comment hints at something more. What follows is this article's own thought, not a view from the commentaries: the name also says what was being turned away. What stood before them was mercy, and in 13:27 they had asked for something else.",
            "bn": "এ জায়গায় আল্লাহকে অন্য কোনো নামে না ডেকে আর-রহমান বলা হলো কেন? পরের দুই অংশের বর্ণনাগুলো এমন ঘটনার কথা বলে, যেখানে লোকেরা ঠিক এ নামটিই মানতে চায়নি। সা'দীর কথায় আরও একটা ইশারা মেলে। এরপর যা বলা হচ্ছে তা এ লেখার নিজের ভাবনা, তাফসীরগুলোর মত নয়: তারা কী ফিরিয়ে দিচ্ছিল, নামটা তা-ও বলে দেয়। সামনে ছিল রহমত, আর ১৩:২৭ আয়াতে তারা চেয়েছিল অন্য কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Treaty Was Written",
          "bn": "সন্ধিপত্র লেখার সেই মুহূর্ত"
        },
        "p": [
          {
            "en": "When was this? Several early authorities connect the words with al-Hudaybiyah. At-Tabari reports it from Qatada and, through Ibn Jurayj, from Mujahid: when the treaty with Quraysh was being written, they would not have ar-Rahman in it and said they did not know it. Al-Qurtubi names Muqatil and Ibn Jurayj for the view that the verse came down there. Al-Baghawi names Qatada with those two, and says that on their view the verse is Madinan. Ibn Kathir mentions that day as a case of the disdain he describes.",
            "bn": "ঘটনাটা কখনকার? প্রথম যুগের কয়েকজন কথাটা জুড়েছেন হুদায়বিয়ার সঙ্গে। তাবারী এটি বর্ণনা করেন কাতাদা থেকে, আর ইবন জুরাইজের সূত্রে মুজাহিদ থেকে। কুরাইশের সঙ্গে সন্ধিপত্র লেখার সময় তারা তাতে আর-রহমান রাখতে দেয়নি, বলেছিল এ নাম তারা চেনে না। আয়াতটি সেখানেই নাযিল হয়েছে, এ মত কুরতুবী আনেন মুকাতিল ও ইবন জুরাইজের নামে। বাগাভী এ দুজনের সঙ্গে কাতাদার নামও নেন, আর বলেন, তাঁদের মতে আয়াতটি মাদানী। ইবন কাসীর যে আত্মাভিমানের কথা বলেন, তারই নমুনা হিসেবে সেদিনের কথা আনেন।"
          },
          {
            "en": "The scene is in Sahih al-Bukhari (2731), within a long narration from al-Miswar ibn Makhrama and Marwan: \"Suhail said, \"As for 'Beneficent,' by Allah, I do not know what it means. So write: By Your Name O Allah, as you used to write previously.\" The Muslims said, \"By Allah, we will not write except: By the Name of Allah, the most Beneficent, the most Merciful.\" The Prophet (ﷺ) said, \"Write: By Your Name O Allah.\"\" Beneficent is the published English for ar-Rahman.",
            "bn": "দৃশ্যটা আছে সহীহ বুখারীতে (২৭৩১), মিসওয়ার ইবন মাখরামা ও মারওয়ানের এক দীর্ঘ বর্ণনার ভেতরে: \"সুহাইল বলল, 'আর-রহমানের কথা যদি বলেন, আল্লাহর কসম, তা কী আমি জানি না। আপনি বরং লিখুন: হে আল্লাহ, আপনার নামে, আগে যেমন লিখতেন।' মুসলিমরা বললেন, 'আল্লাহর কসম, আমরা বিসমিল্লাহির রহমানির রহীম ছাড়া অন্য কিছু লিখব না।' নবী ﷺ বললেন, 'লেখো: হে আল্লাহ, আপনার নামে।'\" (আমাদের অনুবাদ) প্রকাশিত ইংরেজি অনুবাদে আর-রহমান শব্দের জায়গায় আছে Beneficent।"
          },
          {
            "en": "The narration does not mention this verse. When it comes, near its close, to their refusal to write those words, it does so beside verses of another surah, 48:24 to 48:26. The tie to 13:30 rests on the authorities named above. Muslim's account of the same treaty, and the remark about a man of al-Yamama that some versions add, are given in the reflection on 13:36.",
            "bn": "বর্ণনাটিতে এ আয়াতের উল্লেখ নেই। শেষের দিকে যখন ওই কথাগুলো লিখতে না দেওয়ার প্রসঙ্গ আসে, তখন পাশে থাকে অন্য এক সূরার আয়াত, ৪৮:২৪ থেকে ৪৮:২৬। ১৩:৩০-এর সঙ্গে যোগটা দাঁড়িয়ে আছে উপরে যাঁদের নাম এল তাঁদের কথার উপর। একই সন্ধি নিয়ে মুসলিমের বর্ণনা, আর কোনো কোনো বর্ণনায় ইয়ামামার এক লোককে নিয়ে যে মন্তব্য আছে, দুটোই পাবেন ১৩:৩৬ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two More Occasions Reported",
          "bn": "আরও দুটি উপলক্ষের বর্ণনা"
        },
        "p": [
          {
            "en": "Two other settings are reported. One is from Ibn 'Abbas (RA), in al-Qurtubi, and in al-Baghawi through ad-Dahhak: the verse came down about the disbelievers of Quraysh, who, when told to prostrate to ar-Rahman, asked what ar-Rahman was. Their question stands in the Qur'an at 25:60, and the reflection on 25:59 sets it beside the command there to ask about Him. Neither commentary gives a fuller chain or a grading.",
            "bn": "আরও দুটি প্রেক্ষাপটের বর্ণনা আছে। একটি ইবন আব্বাস (রাঃ) থেকে, কুরতুবী তা আনেন, আর বাগাভী আনেন দাহহাকের সূত্রে। এতে আয়াতটি নাযিল হয়েছে কুরাইশের কাফিরদের নিয়ে। তাদের যখন আর-রহমানকে সিজদা করতে বলা হলো, তারা জিজ্ঞেস করল, আর-রহমান আবার কী? তাদের এ প্রশ্ন কুরআনে আছে ২৫:৬০ আয়াতে। তাঁর সম্পর্কে জিজ্ঞেস করার যে নির্দেশ ঠিক তার আগে, তার পাশে প্রশ্নটা রেখে দেখা হয়েছে ২৫:৫৯ আয়াতের লেখায়। দুই তাফসীরের কোনোটিতেই এর চেয়ে পূর্ণ সনদ নেই, মানও বলা নেই।"
          },
          {
            "en": "The other concerns Abu Jahl. He heard the Prophet ﷺ in the Hijr calling on Allah and on ar-Rahman, and said that Muhammad was calling on two gods. Al-Qurtubi gives this under the words it is said. Al-Baghawi gives it as the occasion, after remarking that the verse is known to be Makkan. Both add that 17:110 came down with it, and the reflection on 17:110 gives the reports told with that verse. This article sets the three occasions side by side, each with the names that carry it. It ranks none and treats none as established.",
            "bn": "অন্যটি আবু জাহলকে নিয়ে। সে শুনল, নবী ﷺ হিজরে আল্লাহকে ডাকছেন, আর-রহমানকেও ডাকছেন। শুনে বলল, মুহাম্মাদ তো দুই ইলাহকে ডাকছে। কুরতুবী এটি আনেন 'বলা হয়েছে' বলে। বাগাভী প্রথমে বলেন, আয়াতটি মাক্কী বলেই পরিচিত, তারপর এ ঘটনাকে নাযিলের কারণ হিসেবে আনেন। দুজনই যোগ করেন, এর সঙ্গে ১৭:১১০ আয়াতও নাযিল হয়েছিল। ওই আয়াতের সঙ্গে যেসব বর্ণনা আসে, সেগুলো আছে ১৭:১১০ আয়াতের লেখায়। এ লেখা তিনটি উপলক্ষ যার যার নামসহ পাশাপাশি রাখছে। কোনোটাকে উপরে-নিচে সাজাচ্ছে না, কোনোটাকে প্রমাণিত বলেও ধরছে না।"
          },
          {
            "en": "In all of these reports the people meant are Quraysh of Makkah, in the Prophet's ﷺ own lifetime. The verse describes what they did when a name of Allah was put before them. It licenses nothing against any living person or community, and no one may point to a neighbour today and say that this verse is about him.",
            "bn": "এ সব বর্ণনায় যাদের কথা, তারা মক্কার কুরাইশ, নবী ﷺ-এর নিজের জীবনকালের মানুষ। আল্লাহর একটি নাম সামনে এলে তারা কী করেছিল, আয়াত তারই বর্ণনা দেয়। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না। পাশের কাউকে দেখিয়ে কেউ বলতে পারে না, এ আয়াত তাকে নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Whom You Deny Is Mine",
          "bn": "যাঁকে মানো না, তিনিই আমার"
        },
        "p": [
          {
            "en": "Qul huwa rabbi la ilaha illa huwa: say, He is my Lord; there is no god but Him. At-Tabari shows the turn: if these people to whom I sent you disbelieve in ar-Rahman, then you say, Allah is my Lord. Ibn Kathir puts it in the first person: I believe in Him in whom you disbelieve, and I acknowledge His lordship and His godhood. Al-Baghawi has: ar-Rahman, whom you have refused to know, He is my Lord.",
            "bn": "কুল হুওয়া রব্বী লা ইলাহা ইল্লা হুওয়া: বলুন, তিনিই আমার রব, তিনি ছাড়া কোনো ইলাহ নেই। কথার মোড়টা তাবারী দেখিয়ে দেন: যাদের কাছে আপনাকে পাঠিয়েছি তারা যদি রহমানকে অস্বীকার করে, তাহলে আপনি বলুন, আল্লাহই আমার রব। ইবন কাসীর কথাটা বলেন নবীজির মুখের ভাষায়: তোমরা যাঁকে অস্বীকার করছ, আমি তাঁর উপর ঈমান রাখি, তাঁকে রব ও ইলাহ বলে স্বীকার করি। বাগাভীর ভাষ্য: যে রহমানকে তোমরা চিনতে অস্বীকার করেছ, তিনিই আমার রব।"
          },
          {
            "en": "Al-Qurtubi adds a line that meets the charge of two gods: He is one in Himself, even though the names of His attributes differ. As-Sa'di finds both sides of tawhid in the sentence, that He alone is Lord and that He alone is worshipped. He is my Lord, he writes, who has raised me with His favours ever since He brought me into being. So the reply does not stay with the quarrel over a word. It says who He is to the one speaking: rabbi, my Lord.",
            "bn": "দুই ইলাহের অভিযোগের জবাব মেলে কুরতুবীর এক কথায়: তিনি সত্তায় এক, যদিও তাঁর গুণের নাম আলাদা আলাদা। সা'দী এ বাক্যে তাওহীদের দুটি দিকই পান, রব একমাত্র তিনি, ইবাদতও একমাত্র তাঁর। তিনি লেখেন, তিনিই আমার রব, যিনি আমাকে অস্তিত্ব দেওয়ার পর থেকে নিজের নেয়ামত দিয়ে লালন করছেন। জবাবটা তাই একটা শব্দ নিয়ে ঝগড়ায় আটকে থাকে না। যিনি বলছেন, তাঁর কাছে আল্লাহ কে, সেটাই সে জানিয়ে দেয়: রব্বী, আমার রব।"
          }
        ]
      },
      {
        "h": {
          "en": "Relied Upon, Returned To",
          "bn": "তাঁতেই ভরসা, তাঁর কাছেই ফেরা"
        },
        "p": [
          {
            "en": "'Alayhi tawakkaltu: upon Him I rely. Ibn Kathir and as-Sa'di both add, in all my affairs. Al-Qurtubi joins the words to those that follow: my return is to Him tomorrow, and today too I have relied on Him, content with His decree and surrendering to His command. The two halves meet elsewhere, and the comparison is this article's own. Shu'ayb (AS) says in 11:88, upon Him I rely and to Him I turn, and 42:10 has the same words.",
            "bn": "আলাইহি তাওয়াক্কালতু: তাঁর উপরই আমার ভরসা। ইবন কাসীর ও সা'দী দুজনেই যোগ করেন, আমার সব কাজে। কুরতুবী কথাটা জুড়ে দেন পরের কথার সঙ্গে: কাল আমার ফেরা তাঁর কাছে, আর আজও আমি তাঁর উপর ভরসা করেছি, তাঁর ফয়সালায় সন্তুষ্ট থেকে, তাঁর হুকুমের কাছে নিজেকে সঁপে দিয়ে। ভরসা আর ফেরা কুরআনের অন্য জায়গাতেও একসঙ্গে আসে, এ তুলনাটা এ লেখার নিজের। ১১:৮৮ আয়াতে শুআইব (আঃ) বলেন, তাঁর উপরই ভরসা করেছি আর তাঁর দিকেই ফিরি। ৪২:১০ আয়াতেও আছে একই কথা।"
          },
          {
            "en": "Wa ilayhi matab: and to Him is my return. At-Tabari derives matab from the verb taba, to turn back in repentance, and explains it as my going back to Him. Al-Baghawi keeps both senses: my repentance and my return. Ibn Kathir adds that no one but He deserves this. As-Sa'di brings it into daily life: I return to Him in all my worship and in my needs. In 13:27 Allah guides to Himself whoever turns back; here, this article notes, the Prophet ﷺ is told to say it of himself.",
            "bn": "ওয়া ইলাইহি মাতাব: আর তাঁর কাছেই আমার ফেরা। তাবারীর মতে মাতাব এসেছে তাবা ক্রিয়া থেকে, যার অর্থ তওবা করে ফেরা। তিনি এর ব্যাখ্যা করেন, তাঁর কাছেই আমার ফিরে যাওয়া। বাগাভী দুটি অর্থই রাখেন: আমার তওবা ও আমার ফেরা। ইবন কাসীর যোগ করেন, তিনি ছাড়া আর কেউ এর হকদার নয়। সা'দী কথাটাকে রোজকার জীবনে নিয়ে আসেন: আমার সব ইবাদতে, আমার সব প্রয়োজনে আমি তাঁর কাছেই ফিরি। ১৩:২৭ আয়াতে আছে, যে ফিরে আসে আল্লাহ তাকে নিজের পথ দেখান। এ লেখার চোখে পড়ে, এখানে নবী ﷺ-কে সেই ফেরার কথা নিজের সম্পর্কেই বলতে শেখানো হলো।"
          },
          {
            "en": "These lines are for anyone who has seen something dear to them waved away. The verse does not ask the Prophet ﷺ to win the argument first. He recites, he meets refusal, and he says where he stands. The same can be done this week in a small way. Say bismillah ar-Rahman ar-Rahim slowly once a day and think about the name. Hand one worry to Him, calling Him by it. Then end the day with a short repentance, so that turning back to Him becomes a habit.",
            "bn": "প্রিয় কোনো কিছুকে যিনি অন্যের হাতে উড়ে যেতে দেখেছেন, এ কথাগুলো তাঁর জন্য। আয়াত নবী ﷺ-কে আগে তর্কে জিততে বলেনি। তিনি তিলাওয়াত করেন, প্রত্যাখ্যানের মুখে পড়েন, তারপর বলে দেন নিজে কোথায় দাঁড়িয়ে আছেন। এ সপ্তাহে ছোট করে আমরাও তা করতে পারি। দিনে একবার ধীরে ধীরে বিসমিল্লাহির রহমানির রহীম পড়ুন, নামটা নিয়ে একটু ভাবুন। এ নামে ডেকে একটা দুশ্চিন্তা তাঁর হাতে তুলে দিন। আর দিন শেষ করুন ছোট একটা তওবা দিয়ে, যেন তাঁর কাছে ফেরাটা অভ্যাস হয়ে যায়।"
          }
        ]
      }
    ]
  },
  "13:31": {
    "sections": [
      {
        "h": {
          "en": "Terms Set Behind the Ka'ba",
          "bn": "কাবার পেছনে বসে দেওয়া শর্ত"
        },
        "p": [
          {
            "en": "In 13:27 those who disbelieved asked why no sign had been sent down to him from his Lord, and 13:30 has just described a messenger sent to recite to a people who disbelieve in the Most Merciful. Al-Qurtubi ties this verse directly to the demand of 13:27. The reply is one long sentence of fifty-one Arabic words: mountains, earth and the dead, then the whole affair, then the believers' hope, then the blows that keep falling until Allah's promise comes.",
            "bn": "১৩:২৭ আয়াতে কাফিররা প্রশ্ন তুলেছিল, তাঁর রবের পক্ষ থেকে তাঁর কাছে কোনো নিদর্শন নামে না কেন? আর ১৩:৩০ আয়াত সবে বলেছে, এমন এক কওমের কাছে রাসূল পাঠানো হয়েছে যারা দয়াময়কে অস্বীকার করে, যাতে তিনি তাদের তিলাওয়াত করে শোনান। কুরতুবী এ আয়াতকে সরাসরি ১৩:২৭-এর সেই দাবির সঙ্গে জুড়ে দেন। জবাবটা একটিমাত্র লম্বা বাক্য, আরবিতে একান্নটি শব্দ। প্রথমে পাহাড়, মাটি আর মৃতেরা। তারপর সব বিষয়ের মালিকানা, তারপর মুমিনদের আশা, আর শেষে সেই আঘাতগুলো, যা আল্লাহর ওয়াদা আসা পর্যন্ত থামে না।"
          },
          {
            "en": "Al-Baghawi says the verse was revealed about a group of Makkan idolaters, among them Abu Jahl ibn Hisham and Abdullah ibn Abi Umayya, who sat behind the Ka'ba and sent for the Prophet ﷺ. Abdullah set the terms: if you want us to follow you, move Makka's mountains with the Qur'an, since our land is too narrow to farm; give us springs and rivers; let us ride the wind to Syria and back in a day, as Sulayman (AS) did; and bring your ancestor Qusayy back to life so we can ask him whether you speak the truth, since Isa (AS) raised the dead.",
            "bn": "বাগাভী বলেন, আয়াতটি নাজিল হয়েছিল মক্কার একদল মুশরিককে নিয়ে। তাদের মধ্যে ছিল আবু জাহল ইবন হিশাম আর আবদুল্লাহ ইবন আবী উমাইয়া। তারা কাবার পেছনে বসে নবী ﷺ-কে ডেকে পাঠায়। শর্ত দেয় আবদুল্লাহ। আমরা তোমার অনুসরণ করি, এটা চাইলে কুরআন দিয়ে মক্কার পাহাড়গুলো সরিয়ে দাও, আমাদের জমি চাষের পক্ষে বড় সংকীর্ণ। এখানে ঝর্ণা আর নদী বইয়ে দাও। বাতাসকে আমাদের বশ করে দাও, যাতে তাতে চড়ে শামে গিয়ে দিনে দিনে ফিরতে পারি, যেমন সুলাইমান (আঃ)-এর জন্য হয়েছিল। আর তোমার পূর্বপুরুষ কুসাইকে জীবিত করে দাও, তাকে জিজ্ঞেস করব তুমি সত্য বলছ কি না। ঈসা (আঃ) তো মৃতকে জীবিত করতেন।"
          },
          {
            "en": "Al-Qurtubi gives the same account and names az-Zubayr ibn al-Awwam, Mujahid, Qatada and ad-Dahhak as having said this in meaning. Ibn Kathir reaches it by another route: Ibn Abi Hatim's chain to Atiyya al-Awfi, who, asked whether he had it from a Companion, said yes, from Abu Sa'id, from the Prophet ﷺ. Ibn Kathir adds that the same is reported from Ibn Abbas, ash-Sha'bi, Qatada, ath-Thawri and others, and he closes the report with the words: and Allah knows best.",
            "bn": "কুরতুবীও একই ঘটনা বলেন এবং জানান, যুবাইর ইবনুল আওয়াম (রাঃ), মুজাহিদ, কাতাদা ও যাহহাক এ অর্থের কথা বলেছেন। ইবন কাসীর ঘটনাটি আনেন ভিন্ন পথে। ইবন আবী হাতিমের সনদ গিয়ে ঠেকেছে আতিয়্যা আওফীতে। তাঁকে জিজ্ঞেস করা হয়েছিল, কোনো সাহাবী থেকে কি এটা বর্ণনা করেন? তিনি বলেন, হ্যাঁ, আবু সাঈদ (রাঃ) থেকে, তিনি নবী ﷺ থেকে। ইবন কাসীর আরও বলেন, ইবন আব্বাস (রাঃ), শা'বী, কাতাদা, সাওরীসহ অনেকের কাছ থেকেও এমন বর্ণনা এসেছে। বর্ণনাটি তিনি শেষ করেন এই কথায়: আর আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains, Earth and the Dead",
          "bn": "পাহাড়, মাটি আর মৃতেরা"
        },
        "p": [
          {
            "en": "Each wonder comes in a passive verb. Suyyirat bihi al-jibal: mountains made to move from their places, as Ibn Kathir, as-Sa'di and the Muyassar put it. Qutti'at bihi al-ard: the earth cut through. Ibn Kathir reads it as the earth split open; al-Baghawi as land split into rivers and springs; as-Sa'di as land cut into gardens and streams; Ma'arif al-Qur'an as long distances crossed in a short time, matching the demand for Sulayman's wind. Kullima bihi al-mawta: the dead made to speak, in Ibn Kathir's words, in their graves.",
            "bn": "তিনটি বিস্ময়ই এসেছে কর্মবাচ্য ক্রিয়ায়। সুয়্যিরাত বিহিল জিবাল: পাহাড়কে তার জায়গা থেকে সরিয়ে দেওয়া। ইবন কাসীর, সা'দী ও মুয়াসসার এভাবেই বলেন। কুত্তিআত বিহিল আরদ: মাটিকে চিরে ফেলা। ইবন কাসীরের কাছে এর মানে জমিন ফেটে যাওয়া। বাগাভীর কাছে জমিন চিরে নদী আর ঝর্ণা বের হওয়া, সা'দীর কাছে বাগান আর নহর। মাআরিফুল কুরআন বলে, এর মানে অল্প সময়ে দীর্ঘ পথ পাড়ি দেওয়া, যা সুলাইমান (আঃ)-এর বাতাসের দাবির সঙ্গে মেলে। কুল্লিমা বিহিল মাওতা: মৃতদের দিয়ে কথা বলানো। ইবন কাসীর যোগ করেন, কবরের ভেতর থেকে।"
          },
          {
            "en": "Why does the verse say a qur'an rather than this Qur'an? Ibn Kathir and as-Sa'di both read it as a comparison with the earlier revealed books: had any previous scripture done such things, this Book would have done them first. Ibn Kathir notes that the name qur'an, which comes from a root meaning to gather, can be used for earlier books as well. So the sentence opens as praise, and the Book it praises is exactly what the Makkans were refusing while they asked for mountains.",
            "bn": "আয়াতে 'এই কুরআন' না বলে 'কোনো কুরআন' বলা হলো কেন? ইবন কাসীর ও সা'দী দুজনেই একে আগের আসমানি কিতাবগুলোর সঙ্গে তুলনা হিসেবে পড়েন। আগের কোনো কিতাব দিয়ে যদি এসব ঘটত, তবে এ কিতাব দিয়েই তা ঘটত সবার আগে। ইবন কাসীর জানান, কুরআন নামটি এসেছে একত্র করার অর্থের ধাতু থেকে, তাই আগের কিতাবগুলোকেও এ নামে ডাকা যায়। তাহলে বাক্যটা শুরুই হচ্ছে প্রশংসা দিয়ে। আর যে কিতাবের প্রশংসা, মক্কার লোকেরা পাহাড় সরানোর দাবি তুলতে তুলতে ঠিক সেটাকেই ফিরিয়ে দিচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Stops",
          "bn": "যেখানে বাক্যটা থেমে যায়"
        },
        "p": [
          {
            "en": "The sentence opens with law, if, and never states what follows. The commentators supply the missing answer in two ways. The first completes it: it would have been this Qur'an. Al-Baghawi reports that one group held the answer to be left out because listeners already knew what was meant, and gives this as the sense of Qatada's words: had this been done by a Qur'an before yours, it would have been done by yours. Al-Qurtubi says the same and calls the omission a matter of concision, since the wording itself points to it.",
            "bn": "বাক্যটা শুরু হয় লাও দিয়ে, মানে যদি। কিন্তু যদির পর কী হতো, তা আর বলা হয় না। না-বলা অংশটা তাফসীরকারেরা পূরণ করেন দুইভাবে। প্রথম মতে পূর্ণ বাক্যটা দাঁড়ায়: তবে তা হতো এই কুরআনই। বাগাভী জানান, একদল আলেমের মতে উত্তরটা বাদ রাখা হয়েছে, কারণ শ্রোতারা এমনিতেই বুঝে নেয়। কাতাদার কথার অর্থও তিনি এটাই বলেন: তোমাদের কুরআনের আগের কোনো কুরআন দিয়ে এমন হলে তোমাদের কুরআন দিয়েও হতো। কুরতুবীও একই কথা বলেন। তাঁর মতে এ বাদ দেওয়া সংক্ষেপের খাতিরে, কারণ শব্দগুলোই সেদিকে ইঙ্গিত করছে।"
          },
          {
            "en": "The second completes it the other way: they still would not have believed. Al-Baghawi reports that others took the answer to be the phrase just before it, they disbelieve in the Most Merciful. Al-Qurtubi cites al-Farra' for this, and az-Zajjaj for an implied they would not have believed, matched to 6:111, where even angels sent down and the dead speaking would not have brought them to faith. Ma'arif al-Qur'an adopts this completion. The Muyassar holds both together: it would have been this Qur'an, and still they would not have believed in it.",
            "bn": "দ্বিতীয় মতে বাক্যটা পূর্ণ হয় উল্টো দিক থেকে: তবুও তারা ঈমান আনত না। বাগাভী জানান, কেউ কেউ উত্তর ধরেছেন ঠিক আগের কথাটিকে, অর্থাৎ তারা দয়াময়কে অস্বীকার করে। কুরতুবী এ মত আনেন ফাররা থেকে। আর যাজ্জাজ থেকে আনেন উহ্য একটি কথা: তারা ঈমান আনত না। যাজ্জাজ একে মেলান ৬:১১১ আয়াতের সঙ্গে, যেখানে ফেরেশতা নামানো আর মৃতদের কথা বলার পরও তারা ঈমান আনত না। মাআরিফুল কুরআন এই পূরণটাই গ্রহণ করে। আর মুয়াসসার দুটোকে একসঙ্গে রাখে: তা হতো এই কুরআনই, তবু তারা এতে ঈমান আনত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Affair, All of It",
          "bn": "সব বিষয়, পুরোটাই তাঁর"
        },
        "p": [
          {
            "en": "Bal lillahi al-amru jami'an: rather, to Allah belongs the affair, all of it. Ibn Kathir explains that every matter returns to Allah: what He wills happens, and what He does not will does not. He reports Ibn Abbas, through a chain given by Ibn Ishaq, as saying that Allah does none of that except what He wills, and He was not going to do it, and notes that Ibn Jarir said the same. Al-Qurtubi puts it as ownership: what they wanted done by the Qur'an happens only by Allah's command.",
            "bn": "বাল লিল্লাহিল আমরু জামীআ: বরং সব বিষয়, পুরোটাই আল্লাহর। ইবন কাসীর বলেন, প্রতিটি বিষয়ের শেষ ঠিকানা আল্লাহ। তিনি যা চান তা হয়, যা চান না তা হয় না। ইবন ইসহাকের সনদে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ যা চান তা ছাড়া এর কিছুই করেন না, আর এটা করার ইচ্ছা তাঁর ছিল না। ইবন কাসীর জানান, ইবন জারীরও একই কথা বলেছেন। কুরতুবী বিষয়টা দেখেন মালিকানার চোখে। তারা কুরআন দিয়ে যা ঘটাতে চাইছিল, তা ঘটে কেবল আল্লাহর হুকুমে।"
          },
          {
            "en": "As-Sa'di turns the clause back on those making demands. Allah brings the signs His wisdom calls for; so why do the deniers propose signs of their own choosing, and do they, or anyone else, have any share of the affair? Ma'arif al-Qur'an adds that the refusal was never a matter of power. Allah knew the demands were a way of buying time, and that if they were met the demanders would still not believe, so in His wisdom He did not grant them.",
            "bn": "সা'দী কথাটা ঘুরিয়ে দেন দাবিদারদের দিকেই। আল্লাহ সেই নিদর্শনই আনেন, যা তাঁর হিকমত চায়। তাহলে অস্বীকারকারীরা নিজেদের পছন্দমতো নিদর্শনের ফরমায়েশ দেয় কেন? এ বিষয়ে তাদের বা অন্য কারও কি কোনো ভাগ আছে? মাআরিফুল কুরআন যোগ করে, দাবি পূরণ না হওয়ার কারণ ক্ষমতার অভাব ছিল না। আল্লাহ জানতেন, এসব দাবি আসলে টালবাহানা, সময় পার করার ছুতো। দাবি মেনে নিলেও তারা ঈমান আনত না। তাই নিজ হিকমতে তিনি তা পূরণ করেননি।"
          },
          {
            "en": "Ibn Kathir supports the point with a narration he says is established in the Sahih. Al-Bukhari records it from Abu Hurayrah (4981): \"Every Prophet was given miracles because of which people believed, but what I have been given, is Divine Inspiration which Allah has revealed to me. So I hope that my followers will outnumber the followers of the other Prophets on the Day of Resurrection.\" The hadith is general and not attached to this verse's occasion. Ibn Kathir reads it to mean that each prophet's miracle ended with him, while the Qur'an remains a proof for all time.",
            "bn": "ইবন কাসীর কথাটার পক্ষে একটি হাদিস আনেন এবং বলেন, এটি সহীহ গ্রন্থে প্রমাণিত। বুখারী (৪৯৮১) আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"প্রত্যেক নবীকে এমন মুজিযা দেওয়া হয়েছে, যা দেখে মানুষ ঈমান এনেছে। আর আমাকে যা দেওয়া হয়েছে তা হলো ওহি, যা আল্লাহ আমার প্রতি নাজিল করেছেন। তাই আমি আশা করি, কিয়ামতের দিন অন্য নবীদের অনুসারীদের চেয়ে আমার অনুসারী বেশি হবে।\" হাদিসটি সাধারণ, এ আয়াত নাজিলের উপলক্ষের সঙ্গে যুক্ত নয়। ইবন কাসীর এর অর্থ করেন এভাবে: প্রত্যেক নবীর মুজিযা তাঁর সঙ্গেই শেষ হয়ে গেছে, আর কুরআন সব কালের জন্য প্রমাণ হয়ে টিকে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Despair That Means Knowing",
          "bn": "যে 'হতাশা' আসলে 'জানা'"
        },
        "p": [
          {
            "en": "Then: afalam yay'asi alladhina amanu. Ya'isa ordinarily means to despair, yet most commentators, al-Baghawi reports, take it here as have they not known. Al-Baghawi and al-Qurtubi relate from al-Kalbi that this is the usage of the Nakha' tribe; others call it the dialect of Hawazin, and al-Qurtubi gives the meaning have they not known from Ibn Abbas, Mujahid and al-Hasan. Abu Ubayda, in al-Qurtubi's report, glossed it as have they not known and seen clearly, citing verse in which the word carries that sense. Ibn Kathir says a number of the early generation explained it that way.",
            "bn": "এরপর: আফালাম ইয়াইআসিল্লাযীনা আমানূ। ইয়াইসা শব্দের সাধারণ অর্থ হতাশ হওয়া। অথচ বাগাভী জানান, অধিকাংশ মুফাসসির এখানে এর অর্থ করেছেন: তারা কি জানে না? বাগাভী ও কুরতুবী কালবী থেকে বর্ণনা করেন, এটি নাখা গোত্রের ভাষারীতি। কেউ বলেন, এটি হাওয়াযিন গোত্রের ভাষা। 'তারা কি জানে না' অর্থটি কুরতুবী ইবন আব্বাস (রাঃ), মুজাহিদ ও হাসান থেকে উল্লেখ করেন। কুরতুবীর বর্ণনায় আবু উবাইদা এর অর্থ করেছেন: তারা কি জানে না, স্পষ্ট দেখে না? প্রমাণ হিসেবে তিনি এমন কবিতা আনেন, যেখানে শব্দটি এ অর্থেই এসেছে। ইবন কাসীর বলেন, সালাফের বেশ কয়েকজন এর অর্থ করেছেন: তারা কি জানে না?"
          },
          {
            "en": "There is also a reading difference. Al-Qurtubi reports that Ali and Ibn Abbas read afalam yatabayyan, have they not come to see clearly, and al-Baghawi cites Ibn Abbas's reading as support for the meaning of knowing; Ibn Kathir says only that others read it so. Al-Qurtubi then records Abu Bakr al-Anbari's firm reply to anyone who would make that the correct text: Mujahid and Sa'id ibn Jubayr transmitted the word from Ibn Abbas as it stands in the mushaf, and the written word already carries the meaning of seeing clearly.",
            "bn": "এখানে কিরাআতেরও একটা ভিন্নতা আছে। কুরতুবী জানান, আলী (রাঃ) ও ইবন আব্বাস (রাঃ) পড়েছেন আফালাম ইয়াতাবাইয়্যান, অর্থাৎ তাদের কাছে কি স্পষ্ট হয়নি? বাগাভী 'জানা' অর্থের পক্ষে দলিল হিসেবে ইবন আব্বাস (রাঃ)-এর এই কিরাআত আনেন। ইবন কাসীর শুধু এটুকু বলেন যে, অন্যরা এভাবে পড়েছেন। এরপর কুরতুবী আবু বকর আম্বারীর কড়া জবাব তুলে ধরেন। কেউ যদি এ পাঠকেই আসল পাঠ বানাতে চায়, আম্বারী তাকে বলেন: মুজাহিদ ও সাঈদ ইবন জুবাইর ইবন আব্বাস (রাঃ) থেকে শব্দটি সেভাবেই বর্ণনা করেছেন, যেভাবে মুসহাফে লেখা আছে। আর লেখা শব্দটির মধ্যেই স্পষ্ট দেখার অর্থ রয়ে গেছে।"
          },
          {
            "en": "Al-Farra', as al-Baghawi reports, denied that the Arabs used ya'isa for knowing. For him the knowing is implied. When the Companions heard the idolaters' demands, they hoped Allah would grant them so that those people would believe, and the verse asks whether they have not given up that hope, knowing that had Allah willed He would have guided all people. Al-Qurtubi lists this plain sense of despair too, and Ibn Kathir reports Abu al-Aliya: the believers had despaired of guiding them. On the clause itself, see the articles on 10:99 and 11:118.",
            "bn": "বাগাভী জানান, ফাররা মানতেন না যে আরবরা ইয়াইসা শব্দটি জানার অর্থে বলে। তাঁর মতে জানার অর্থটা উহ্য। সাহাবীরা মুশরিকদের দাবিগুলো শুনে আশা করেছিলেন, আল্লাহ দাবিগুলো পূরণ করে দিলে ওরা ঈমান আনবে। আয়াত তখন জিজ্ঞেস করছে: তারা কি সে আশা ছেড়ে দেয়নি, এ কথা জেনে যে আল্লাহ চাইলে সব মানুষকেই হিদায়াত দিতেন? কুরতুবীও হতাশার এ সাধারণ অর্থ উল্লেখ করেন। আর ইবন কাসীর আবুল আলিয়ার কথা আনেন: মুমিনরা তাদের হিদায়াতের ব্যাপারে হতাশ হয়ে পড়েছিল। আল্লাহ চাইলে সবাইকে হিদায়াত দিতেন, এ কথাটি নিয়ে দেখুন ১০:৯৯ ও ১১:১১৮ আয়াতের আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Blows Near Their Homes",
          "bn": "ঘরের কাছে নেমে আসা আঘাত"
        },
        "p": [
          {
            "en": "The last part turns to those who disbelieved: a qari'a keeps striking them for what they have done, or it settles near their home. Al-Qurtubi traces the word to qar', a striking. At-Tabari defines it as the trial and punishment that strike them, by killing, by war or by drought. For tahullu he makes the Prophet ﷺ the subject: or you, Muhammad, encamp near their home with your army. He reports this from Ibn Abbas through Sa'id ibn Jubayr, with qari'a as a raiding party, and similar words from Ikrima, Mujahid and Qatada.",
            "bn": "আয়াতের শেষ অংশ ফিরেছে কাফিরদের দিকে: তাদের কৃতকর্মের কারণে কোনো না কোনো কারিআ তাদের উপর আসতেই থাকবে, কিংবা তা নামবে তাদের ঘরের কাছে। কুরতুবী শব্দটির মূল খুঁজে পান কার' শব্দে, যার অর্থ আঘাত করা। তাবারীর সংজ্ঞায় কারিআ হলো সেই পরীক্ষা ও শাস্তি যা তাদের উপর আছড়ে পড়ে, কখনো হত্যায়, কখনো যুদ্ধে, কখনো দুর্ভিক্ষে। তাহুল্লু ক্রিয়ার কর্তা তিনি ধরেন নবী ﷺ-কে: কিংবা হে মুহাম্মাদ, আপনি আপনার বাহিনী নিয়ে তাদের ঘরের কাছে শিবির ফেলবেন। এ ব্যাখ্যা তিনি আনেন সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে, যেখানে কারিআ মানে ছোট সেনাদল। ইকরিমা, মুজাহিদ ও কাতাদা থেকেও তিনি একই রকম কথা আনেন।"
          },
          {
            "en": "The other reading makes the calamity the subject: it settles near their home. At-Tabari reports this from al-Hasan through Qatada, and Ibn Kathir calls it the apparent meaning of the context: the blows strike them, or those around them, so that they take heed. The promise that ends it is also disputed. Ibn Kathir says Ibn Abbas, Mujahid, Qatada and others took it as the conquest of Makka; al-Hasan al-Basri said the Day of Resurrection. Al-Baghawi gives both with it is said, and as-Sa'di reads it as a lasting punishment that cannot be lifted.",
            "bn": "অন্য মতে কর্তা বিপদটাই: বিপদ এসে নামবে তাদের ঘরের কাছে। তাবারী এটি আনেন কাতাদার সূত্রে হাসান থেকে। ইবন কাসীর বলেন, প্রসঙ্গ থেকে বাহ্যত এটাই বোঝা যায়। আঘাত আসবে তাদের উপর, কিংবা তাদের আশপাশের লোকদের উপর, যাতে তারা শিক্ষা নেয়। যে ওয়াদা এসে এ ধারা শেষ করবে, তা নিয়েও মতভেদ আছে। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদাসহ অন্যরা একে মক্কা বিজয় বলেছেন। হাসান বসরী বলেছেন, কিয়ামতের দিন। বাগাভী দুটো মতই আনেন 'বলা হয়' দিয়ে। আর সা'দীর মতে এ হলো এমন স্থায়ী শাস্তি, যা আর তুলে নেওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict Bound to Its Setting",
          "bn": "নিজ প্রেক্ষাপটে বাঁধা এক রায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a particular people in a particular setting: the Makkan leaders who, al-Baghawi says, asked for these things in mockery, and on whom, in these readings, raids, drought and finally a conquest fell within the Prophet's own lifetime. It licenses nothing against any living person or community. It does not let anyone name a people today as the ones those blows were meant for, and it gives no warrant to treat any nation, sect or neighbour as their target.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে নির্দিষ্ট প্রেক্ষাপটের নির্দিষ্ট এক দলের কথা। তারা মক্কার সেই নেতারা, বাগাভীর ভাষায় যারা এসব দাবি করেছিল ঠাট্টা করে। এসব ব্যাখ্যা অনুযায়ী নবী ﷺ-এর জীবদ্দশাতেই তাদের উপর নেমেছিল অভিযান, দুর্ভিক্ষ আর শেষে বিজয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজকের কোনো জাতিকে দেখিয়ে কেউ বলতে পারে না যে ওই আঘাত এদের জন্যই। কোনো দেশ, দল বা প্রতিবেশীকে সে আঘাতের লক্ষ্য বানানোর কোনো ছাড়পত্রও এখানে নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a lesson from near their home that points the other way. When a flood, cyclone or earthquake strikes somewhere near us, it says, those around should take it as a warning to themselves, turn to Allah, repent, seek His forgiveness and give in charity, rather than fix their eyes on material means alone. Read that way, the clause sends the onlooker to his own repentance, not to a judgement on those who suffered. The verse then closes: Allah does not break His promise, which Ibn Kathir reads as His promise of help to His messengers, citing 14:47.",
            "bn": "'তাদের ঘরের কাছে' কথাটি থেকে মাআরিফুল কুরআন যে শিক্ষা নেয়, তা উল্টো দিকে ইঙ্গিত করে। আমাদের কাছাকাছি কোথাও বন্যা, ঘূর্ণিঝড় বা ভূমিকম্প হলে আশপাশের মানুষের উচিত একে নিজেদের জন্য সতর্কবার্তা ধরা। শুধু বস্তুগত উপায়ের দিকে চোখ না রেখে তারা আল্লাহর দিকে ফিরবে, তওবা করবে, মাগফিরাত চাইবে, সদকা দেবে। এভাবে পড়লে, যে পাশে দাঁড়িয়ে দেখছে, আয়াতটি তাকে পাঠায় নিজের তওবার দিকে, বিপদে পড়া মানুষদের বিচার করতে নয়। আয়াত শেষ হয় এ কথায়: আল্লাহ ওয়াদার খেলাফ করেন না। ইবন কাসীর ১৪:৪৭ আয়াত টেনে বলেন, এ হলো রাসূলদের সাহায্য করার ব্যাপারে তাঁর ওয়াদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Waiting for a Spectacle",
          "bn": "চমকের অপেক্ষায় বসে থাকা"
        },
        "p": [
          {
            "en": "The Makkans wanted mountains moved before they would listen. The same wish survives in quieter forms. A person can know what is right and still wait for something to settle it: a dream, a coincidence, a stranger's remark, a small wonder that will make the decision for him. The verse answers that the recitation already in his hands is worth more than a moving mountain. If it has not moved him, a spectacle is unlikely to do better, and the waiting may itself be a way of putting off what he already knows.",
            "bn": "মক্কার লোকেরা কথা শোনার আগে পাহাড় সরতে দেখতে চেয়েছিল। একই ইচ্ছা আজও টিকে আছে, একটু চুপচাপ চেহারায়। মানুষ ঠিকটা জানে, তবু বসে থাকে এমন কিছুর আশায়, যা তার হয়ে সিদ্ধান্তটা দিয়ে দেবে: কোনো স্বপ্ন, কোনো কাকতালীয় ঘটনা, অচেনা কারও একটা কথা, কিংবা ছোট্ট কোনো অলৌকিক ইশারা। আয়াতের জবাব হলো, তার হাতে যে তিলাওয়াত আছে, তার মূল্য সরে যাওয়া পাহাড়ের চেয়েও বেশি। তিলাওয়াতই যদি তাকে নাড়া না দেয়, কোনো চমক দিয়ে বেশি কিছু হওয়ার নয়। আর এই অপেক্ষাটাই হয়তো জানা কাজটা পিছিয়ে রাখার একটা ছুতো।"
          },
          {
            "en": "The verse also speaks to the believer who longs for others to believe. The Companions, in al-Baghawi's account, hoped the demands would be granted so that the Makkans would come to faith. The reply was not to stop caring but to know where the affair lies. You recite, explain and pray for them, and you leave the heart with Him to whom the whole affair belongs. That frees whoever calls from bitterness when people refuse, and from pride when they respond, since in neither case was the outcome his.",
            "bn": "যে মুমিন চান অন্যরাও ঈমান আনুক, আয়াতটি তাঁর সঙ্গেও কথা বলে। বাগাভীর বর্ণনায় সাহাবীরা আশা করেছিলেন, দাবিগুলো পূরণ হলে মক্কার লোকেরা ঈমান আনবে। জবাবটা এ নয় যে মানুষের জন্য দরদ ছেড়ে দিতে হবে। জবাব হলো, জেনে রাখা বিষয়টা কার হাতে। আপনি তিলাওয়াত করবেন, বুঝিয়ে বলবেন, তাদের জন্য দোয়া করবেন। তারপর দিলের ব্যাপারটা ছেড়ে দেবেন তাঁর হাতে, সব বিষয় যাঁর। এতে দাওয়াতদাতা দুই বোঝা থেকে মুক্ত থাকেন: মানুষ ফিরিয়ে দিলে তিক্ততা থেকে, আর সাড়া দিলে অহংকার থেকে। কারণ কোনো বেলাতেই ফলাফল তাঁর নিজের হাতে ছিল না।"
          }
        ]
      }
    ]
  },
  "13:33": {
    "sections": [
      {
        "h": {
          "en": "A Question After the Seizure",
          "bn": "পাকড়াওয়ের পরে প্রশ্ন"
        },
        "p": [
          {
            "en": "The passage has been answering the demand for a sign made in 13:27. Verse 13:31 has said that the affair belongs to Allah entirely, and 13:32 has just reminded the Prophet ﷺ that messengers before him were mocked: Allah gave those who disbelieved respite, then seized them, and how severe His punishment was. Verse 13:33 now turns from what befell the mockers to the One who seized them. It opens with a question that stops halfway and closes with a sentence about guidance.",
            "bn": "১৩:২৭ আয়াতে নিদর্শনের যে দাবি উঠেছিল, এই অংশটা তারই জবাব দিয়ে চলেছে। ১৩:৩১ বলেছে, সব বিষয় পুরোপুরি আল্লাহর হাতে। ১৩:৩২ এইমাত্র নবী ﷺ-কে মনে করিয়ে দিয়েছে, তাঁর আগের রাসূলদেরও ঠাট্টা করা হয়েছিল। আল্লাহ কাফিরদের ঢিল দিয়েছিলেন, তারপর পাকড়াও করেছিলেন, আর কত কঠিন ছিল সেই শাস্তি। ১৩:৩৩ আয়াত এবার বিদ্রূপকারীদের পরিণতি থেকে চোখ ফেরায় সেই সত্তার দিকে, যিনি তাদের পাকড়াও করেছিলেন। শুরুতে এক প্রশ্ন, যা মাঝপথে থেমে যায়, আর শেষে হিদায়াত নিয়ে একটি বাক্য।"
          },
          {
            "en": "Al-Qurtubi finds the link to the previous verse in the grammar. The clause wa-ja'alu lillahi shuraka', and they have assigned partners to Allah, can be circumstantial, meaning: when they have already assigned them. Or it is joined to ustuhzi'a in 13:32: they mocked, and they assigned. After the verse, 13:34 promises them punishment in this life and a harder punishment in the Hereafter, with no protector from Allah, and 13:35 describes the Garden promised to the God-fearing. Ma'arif al-Qur'an reads the verse as exposing a failure of sense: putting inert idols on a level with the Being who watches everyone and reckons every deed.",
            "bn": "আগের আয়াতের সঙ্গে যোগসূত্রটা কুরতুবী খুঁজে পান ব্যাকরণে। ওয়া জাআলূ লিল্লাহি শুরাকা, আর তারা আল্লাহর জন্য শরীক বানিয়েছে, এই অংশটা অবস্থাবাচক হতে পারে। তখন অর্থ দাঁড়ায়: অথচ তারা আগেই শরীক বানিয়ে বসে আছে। আবার এটা ১৩:৩২ আয়াতের উসতুহযিআ শব্দের সঙ্গেও যুক্ত হতে পারে: তারা ঠাট্টা করেছে, আর শরীকও বানিয়েছে। এ আয়াতের পরে ১৩:৩৪ তাদের জন্য দুনিয়ার শাস্তি আর আখিরাতের আরও কঠিন শাস্তির কথা বলে, আল্লাহর হাত থেকে বাঁচানোর কেউ নেই। আর ১৩:৩৫ মুত্তাকীদের প্রতিশ্রুত জান্নাতের বর্ণনা দেয়। মাআরিফুল কুরআনের চোখে আয়াতটি এক বুদ্ধিহীনতার মুখোশ খুলে দেয়: যিনি সবার উপর নজর রাখেন আর প্রতিটি আমলের হিসাব নেন, তাঁর সমান করে ফেলা হয়েছে নিষ্প্রাণ মূর্তিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taking Charge, Not Standing Up",
          "bn": "দাঁড়ানো নয়, দায়িত্ব নেওয়া"
        },
        "p": [
          {
            "en": "Afa-man huwa qa'imun 'ala kulli nafsin bi-ma kasabat: is then He who stands over every soul with what it has earned...? Al-Qurtubi warns against the obvious picture. This standing is not the opposite of sitting; it means taking charge of the affairs of creatures, as one says a man stands to a task. He stands over every soul with what it earns: He gives it the power to earn, creates it, provides for it, guards it and repays it for its work. The sense, he concludes, is a Guardian who is never heedless. Al-Baghawi lists the same: its guardian, provider, knower and repayer.",
            "bn": "আফামান হুয়া কাইমুন আলা কুল্লি নাফসিম বিমা কাসাবাত: যিনি প্রতিটি প্রাণের উপর তার উপার্জনসহ দাঁড়িয়ে আছেন, তিনি কি...? কুরতুবী সাবধান করেন, চোখের সামনে যে ছবি ভেসে ওঠে সেটা নয়। এখানে দাঁড়ানো বসার বিপরীত কিছু নয়। এর মানে সৃষ্টির সব কাজের দায়িত্ব নেওয়া, যেমন বলা হয়, অমুক লোক অমুক কাজে দাঁড়িয়ে গেছে। প্রতিটি প্রাণ যা উপার্জন করে, তার উপর তিনি দাঁড়িয়ে: তাকে উপার্জনের সামর্থ্য দেন, সৃষ্টি করেন, রিযিক দেন, হেফাজত করেন, আর তার আমলের প্রতিদান দেন। কুরতুবীর সারকথা: তিনি এমন রক্ষক, যিনি কখনো গাফিল হন না। বাগাভীও একই কথা জড়ো করেন: তিনি প্রাণটির রক্ষক, রিযিকদাতা, তাকে জানেন, আর তার কাজের প্রতিদান দেন।"
          },
          {
            "en": "At-Tabari's paraphrase is fullest: the Lord who endures and does not perish, who undertakes the provision of all creation, knows them and what they earn, watches over them, and from whom nothing is hidden wherever they are. Qatada: your Lord stands over the children of Adam with their provision and their appointed terms, and keeps their deeds against them. Ad-Dahhak: He stands over every soul, righteous and wicked, providing for them and protecting them, and then some of them associate others with Him.",
            "bn": "সবচেয়ে বিস্তারিত ব্যাখ্যা দেন তাবারী। তিনি সেই রব, যিনি চিরস্থায়ী, যাঁর বিনাশ নেই। সমস্ত সৃষ্টির রিযিকের দায়িত্ব তাঁর। তিনি তাদের চেনেন, তারা কী আমল কামাই করে তাও জানেন, তাদের উপর নজর রাখেন, আর তারা যেখানেই থাকুক, তাঁর কাছে কিছুই গোপন থাকে না। কাতাদা বলেন, তোমাদের রব আদমসন্তানদের উপর দাঁড়িয়ে আছেন তাদের রিযিক আর নির্ধারিত আয়ুসহ, আর তাদের আমল সংরক্ষণ করে রাখছেন। দাহহাক বলেন, তিনি নেককার ও পাপী সব প্রাণের উপর দাঁড়িয়ে, সবাইকে রিযিক দেন, হেফাজত করেন, তারপরও তাদের কেউ কেউ তাঁর সঙ্গে শরীক করে।"
          },
          {
            "en": "Al-Qurtubi reports from al-A'mash that qa'im here means knowing, and cites a line of poetry in which Allah is qa'im in that sense: Allah knows what every soul earns. He also reports from ad-Dahhak that the angels assigned to the children of Adam are meant. At-Tabari carries a report from Ibn Abbas, through the chain of Muhammad ibn Sa'd, that Allah means Himself: He is with you wherever you are, and no one does a deed but Allah is present with him.",
            "bn": "কুরতুবী আ'মাশ থেকে বর্ণনা করেন, এখানে কাইম মানে জ্ঞাত। এর পক্ষে তিনি একটি কবিতার চরণ আনেন, যেখানে আল্লাহকে এই অর্থেই কাইম বলা হয়েছে। তাহলে অর্থ: প্রতিটি প্রাণ যা কামাই করে, আল্লাহ তা জানেন। দাহহাক থেকে তিনি আরও বর্ণনা করেন, এখানে উদ্দেশ্য আদমসন্তানদের দায়িত্বে নিয়োজিত ফেরেশতারা। তাবারী মুহাম্মাদ ইবন সা'দের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন: আল্লাহ এখানে নিজের কথাই বলছেন। তিনি তোমাদের সঙ্গে আছেন, তোমরা যেখানেই থাকো, আর কেউ এমন কোনো কাজ করে না যেখানে আল্লাহ উপস্থিত নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Comparison Left Unfinished",
          "bn": "যে তুলনা শেষ করা হয়নি"
        },
        "p": [
          {
            "en": "The question never states its second half. Ibn Kathir completes it: is He who is like this like the idols they worship, which neither hear nor see nor understand, and own no benefit for themselves or for those who worship them, and cannot lift harm from either? The answer, he says, was left out because the context points to it, namely the words that follow: and they have assigned partners to Allah. At-Tabari supplies the same missing term, like their partners whom they took as gods, and says it was dropped because the listener knows from what was said what was left unsaid.",
            "bn": "প্রশ্নের দ্বিতীয় অর্ধেক কখনো উচ্চারিত হয় না। ইবন কাসীর সেটা পূর্ণ করেন: যিনি এমন, তিনি কি সেই মূর্তিগুলোর মতো, যাদের ওরা পূজা করে? যারা শোনে না, দেখে না, বোঝে না। নিজের বা পূজারির কোনো উপকার করার ক্ষমতা যাদের নেই, কারও উপর থেকে বিপদ সরানোরও না। তাঁর মতে উত্তরটা বাদ দেওয়া হয়েছে, কারণ প্রসঙ্গই তা বলে দেয়, অর্থাৎ ঠিক পরের কথাটি: আর তারা আল্লাহর জন্য শরীক বানিয়েছে। তাবারীও একই বাদ পড়া অংশ বসান: তাদের সেই শরীকদের মতো, যাদের তারা উপাস্য বানিয়েছে। তিনি বলেন, যা বলা হয়েছে তা থেকেই শ্রোতা বুঝে নেয় কী বলা হয়নি, তাই অংশটা ফেলে রাখা হয়েছে।"
          },
          {
            "en": "At-Tabari backs this habit of speech with a piece of rajaz verse in which the poet sets out a choice between two men but leaves part of the choice unspoken, letting the next line carry it. The others phrase the missing half each in his own way. Al-Qurtubi: is He who guards and is never heedless like one who is heedless? Al-Baghawi: like one who does not stand over anything, but is helpless even over himself. As-Sa'di: like one who is not so. The Muyassar turns it into a choice: is He more deserving of worship, or these helpless created things?",
            "bn": "কথার এই রীতির পক্ষে তাবারী রাজায ছন্দের কয়েকটি চরণ আনেন। সেখানে কবি দুই পুরুষের মধ্যে বেছে নিতে বলেন, কিন্তু বাছাইয়ের একটা অংশ মুখে আনেন না, পরের চরণ সেটা বয়ে নেয়। অন্য তাফসীরকারেরা বাদ পড়া অর্ধেকটা যে যার ভাষায় বলেন। কুরতুবী: যিনি রক্ষা করেন আর কখনো গাফিল হন না, তিনি কি গাফিলের মতো? বাগাভী: তার মতো, যে কিছুর উপরই দাঁড়িয়ে নেই, বরং নিজের ব্যাপারেও অক্ষম? সা'দী: যে এমন নয়, তার মতো? মুয়াসসার প্রশ্নটাকে বাছাইয়ে পরিণত করে: ইবাদতের বেশি হকদার কি তিনি, নাকি এই অসহায় সৃষ্টিগুলো?"
          }
        ]
      },
      {
        "h": {
          "en": "Names With Nothing Named",
          "bn": "নাম আছে, নামধারী নেই"
        },
        "p": [
          {
            "en": "Qul sammuhum: say, name them. Al-Qurtubi hears a threat in it: say to them, Muhammad, make their names plain, for all they could name are al-Lat, al-'Uzza, Manat and Hubal. Al-Baghawi gives clarify their names, and a second view: describe them, then look whether they are fit to be worshipped. The Muyassar combines them: mention their names and attributes, and they will find nothing in those attributes that makes them worthy of worship. As-Sa'di puts a condition into the command: say it to them, if they are truthful, so that their state becomes known.",
            "bn": "কুল সাম্মূহুম: বলো, ওদের নাম বলো। কুরতুবী এতে হুমকির সুর শোনেন: হে মুহাম্মাদ, ওদের বলো, নামগুলো খোলাসা করো। কেননা নাম বলতে গেলে ওরা বলতে পারবে শুধু লাত, উযযা, মানাত আর হুবাল। বাগাভী অর্থ দেন, ওদের নাম স্পষ্ট করো। আরেকটি মতও আনেন: ওদের গুণাবলি বর্ণনা করো, তারপর দেখো, ওরা ইবাদতের যোগ্য কি না। মুয়াসসার দুই অর্থ মিলিয়ে বলে: ওদের নাম আর গুণ উল্লেখ করো, সেসব গুণে এমন কিছুই ওরা পাবে না যা ওদের ইবাদতের যোগ্য করে। সা'দী আদেশের ভেতরে একটা শর্ত জুড়ে দেন: ওরা সত্যবাদী হলে ওদের বলো, যাতে ওদের আসল অবস্থা জানা যায়।"
          },
          {
            "en": "Ibn Kathir explains it as: make them known to us, uncover them so that they are known, for they have no reality. He then cites 53:23: they are nothing but names you have named, you and your fathers, for which Allah has sent down no authority. The same words stand in Yusuf's (AS) speech to his fellow prisoners in 12:40, and in Hud's (AS) reply to his people in 7:71. At-Tabari reports ad-Dahhak: had they named them gods, they would have lied, since Allah has no partner. In another report he carries, Ibn Abbas adds a short phrase: and Allah created them.",
            "bn": "ইবন কাসীর ব্যাখ্যা করেন: ওদের আমাদের চিনিয়ে দাও, পর্দা সরিয়ে দেখাও যাতে সবাই চেনে, কারণ ওদের কোনো বাস্তবতাই নেই। তারপর তিনি ৫৩:২৩ আয়াত আনেন: এগুলো কেবল কিছু নাম, যা তোমরা আর তোমাদের বাপদাদারা রেখেছ, আল্লাহ এর পক্ষে কোনো দলিল নাযিল করেননি। হুবহু এই কথা আছে ১২:৪০ আয়াতে, কারাগারের সঙ্গীদের উদ্দেশে ইউসুফ (আঃ)-এর বক্তব্যে, আর ৭:৭১ আয়াতে, নিজের কওমকে দেওয়া হূদ (আঃ)-এর জবাবে। তাবারী দাহহাকের কথা আনেন: ওরা যদি এদের উপাস্য বলে নাম দিত, তবে মিথ্যা বলত, কারণ আল্লাহর কোনো শরীক নেই। তাবারীর আনা আরেক বর্ণনায় ইবন আব্বাস (রাঃ) ছোট্ট একটি কথা যোগ করেন: অথচ আল্লাহই এদের সৃষ্টি করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Informing the One Who Knows",
          "bn": "সর্বজ্ঞকে খবর দেওয়া?"
        },
        "p": [
          {
            "en": "Am tunabbi'unahu bi-ma la ya'lamu fi al-ard: or do you inform Him of something in the earth that He does not know? Ibn Kathir: such a thing does not exist, for if it existed on earth He would know it, since nothing is hidden from Him. As-Sa'di: He knows the unseen and the seen, and knows of no partner for Himself, so the claim is void, and its makers are like someone presuming to teach Allah of a partner He does not know. At-Tabari: do you tell Him there is a god in the earth, when there is none but Him in earth or heaven?",
            "bn": "আম তুনাব্বিঊনাহূ বিমা লা ইয়া'লামু ফিল আরদ: নাকি তোমরা তাঁকে পৃথিবীর এমন কিছুর খবর দিচ্ছ, যা তিনি জানেন না? ইবন কাসীর বলেন: এমন কিছুর অস্তিত্বই নেই। পৃথিবীতে থাকলে তিনি অবশ্যই জানতেন, কারণ তাঁর কাছে কিছুই গোপন নয়। সা'দী বলেন, তিনি দৃশ্য-অদৃশ্য সব জানেন, অথচ নিজের কোনো শরীক জানেন না। তাহলে দাবিটাই বাতিল। যারা এ দাবি করে, তারা যেন আল্লাহকে এমন শরীকের কথা শেখাতে বসেছে, যা তিনি জানেন না। তাবারী বলেন: তোমরা কি তাঁকে জানাচ্ছ যে পৃথিবীতে কোনো ইলাহ আছে, অথচ আসমান বা যমীনে তিনি ছাড়া কোনো ইলাহ নেই?"
          },
          {
            "en": "Am bi-zahirin min al-qawl: or is it by an outward kind of speech? At-Tabari defines it as speech that is heard, but in reality is falsehood with no truth in it. He notes that the early authorities gave the meaning the word points to rather than its exact sense: Mujahid said by conjecture, Qatada said falsehood, ad-Dahhak falsehood and lies. As-Sa'di: the most a claim of partnership can ever be is the outward show of your words; in reality there is no god but Allah. The Muyassar: you call them partners by the surface of a word, with no reality behind it.",
            "bn": "আম বিযাহিরিম মিনাল কাওল: নাকি শুধু বাইরের কথা? তাবারীর সংজ্ঞায় এ এমন কথা যা কানে শোনা যায়, কিন্তু আসলে বাতিল, তাতে সত্যের কিছু নেই। তিনি খেয়াল করিয়ে দেন, পূর্বসূরিরা শব্দটার ঠিক অর্থ খুলে না বলে, শব্দটা যেদিকে ইঙ্গিত করে সেই অর্থ দিয়েছেন। মুজাহিদ বলেছেন, অনুমানের ভিত্তিতে। কাতাদা বলেছেন, বাতিল কথা। দাহহাক বলেছেন, বাতিল আর মিথ্যা। সা'দী বলেন, শরীকের দাবি বড়জোর তোমাদের মুখের বাইরের কথা পর্যন্ত যায়। আসলে আল্লাহ ছাড়া কোনো ইলাহ নেই। মুয়াসসার বলে: শব্দের বাইরের খোলস দিয়ে তোমরা ওদের শরীক বলো, ভেতরে কোনো বাস্তবতা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scheme Dressed as Success",
          "bn": "সাফল্যের সাজে ফন্দি"
        },
        "p": [
          {
            "en": "Bal zuyyina li-lladhina kafaru makruhum: rather, their scheming has been made fair-seeming to those who disbelieve. At-Tabari paraphrases: Allah has no partner in the heavens or the earth, but their makr has been adorned for them, and that makr is their fabrication and lying against Allah. Mujahid, in the reports of at-Tabari and Ibn Kathir, took makr here as their speech, their talk of partners. Al-Baghawi gives their plotting and, from Mujahid, their shirk and lie against Allah; as-Sa'di, their disbelief, shirk and denial of His signs.",
            "bn": "বাল যুইয়িনা লিল্লাযীনা কাফারূ মাকরুহুম: বরং কাফিরদের চোখে তাদের ফন্দিকে সুন্দর করে দেখানো হয়েছে। তাবারীর ব্যাখ্যা: আসমান-যমীনে আল্লাহর কোনো শরীক নেই, কিন্তু ওদের চোখে ওদের মাকর সাজিয়ে দেওয়া হয়েছে। আর সেই মাকর হলো আল্লাহর নামে ওদের বানানো কথা আর মিথ্যা। তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ এখানে মাকর মানে নিয়েছেন ওদের কথা, অর্থাৎ শরীক নিয়ে ওদের বুলি। বাগাভী অর্থ দেন ওদের চক্রান্ত, আর মুজাহিদ থেকে আনেন: ওদের শিরক আর আল্লাহর নামে মিথ্যা। সা'দীর কাছে এ হলো ওদের কুফর, শিরক আর আল্লাহর আয়াতকে মিথ্যা বলা।"
          },
          {
            "en": "Who did the adorning? The verb is passive and names no one. Al-Qurtubi gives two answers on the majority reading: Allah, and, it is said, Shaytan. He also reports that Ibn Abbas and Mujahid read the verb in the active voice, with its doer named. The Muyassar names Shaytan, who made their false speech fair to them. Ibn Kathir cites 41:25, on companions assigned to them who made fair what lay before them and behind them. Ma'arif al-Qur'an says Shaytan made their very ignorance look good, so that they took it for achievement and success.",
            "bn": "সাজিয়ে দিল কে? ক্রিয়াটি কর্মবাচ্যে, কর্তার নাম নেই। অধিকাংশের পাঠ ধরে কুরতুবী দুটি উত্তর দেন: আল্লাহ, আর কারও কারও মতে শয়তান। তিনি আরও জানান, ইবন আব্বাস (রাঃ) ও মুজাহিদ ক্রিয়াটি কর্তৃবাচ্যে পড়তেন, কর্তার উল্লেখসহ। মুয়াসসার শয়তানের নাম নেয়: সে-ই ওদের বাতিল কথাকে ওদের কাছে সুন্দর করে তুলেছে। ইবন কাসীর ৪১:২৫ আয়াত আনেন, যেখানে ওদের জন্য সঙ্গী জুটিয়ে দেওয়ার কথা আছে, যারা ওদের সামনে-পেছনের সবকিছু ওদের চোখে সুন্দর করে দেখিয়েছে। মাআরিফুল কুরআন বলে, শয়তান ওদের মূর্খতাকেই ওদের চোখে ভালো করে দেখিয়েছে, ফলে ওরা সেটাকেই কৃতিত্ব আর সাফল্য বলে ধরে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turned Away, or Turning Others",
          "bn": "ফেরানো হলো, নাকি ফেরাল"
        },
        "p": [
          {
            "en": "Wa suddu 'an as-sabil: and they have been turned away from the path. The reciters differ here, and the commentators name them. At-Tabari reports the Kufan reciters generally reading suddu, Allah turned them from His path for their disbelief, and those of the Hijaz and Basra reading saddu: the idolaters turned people away. Al-Qurtubi names Hamza and al-Kisa'i for suddu; al-Baghawi names the Kufans and Ya'qub. Abu Hatim, in al-Qurtubi's report, preferred saddu, and Abu 'Ubayd chose suddu. At-Tabari's verdict is that both are well-known readings, each read by leading reciters, close in meaning, and he cites 8:36.",
            "bn": "ওয়া সুদ্দূ আনিস সাবীল: আর তাদের পথ থেকে ফিরিয়ে রাখা হয়েছে। এখানে কারীদের পাঠে ভিন্নতা আছে, আর তাফসীরকারেরা তাঁদের নামও বলেন। তাবারী জানান, কূফার কারীরা সাধারণত পড়েছেন সুদ্দূ: আল্লাহ তাদের কুফরের কারণে তাদের নিজের পথ থেকে ফিরিয়ে রেখেছেন। আর হিজায ও বসরার কারীরা পড়েছেন সাদ্দূ: মুশরিকরাই মানুষকে ফিরিয়ে রেখেছে। কুরতুবী সুদ্দূ পাঠের জন্য হামযা ও কিসাঈর নাম বলেন, বাগাভী বলেন কূফাবাসী ও ইয়াকূবের নাম। কুরতুবীর বর্ণনায় আবূ হাতিম সাদ্দূ পছন্দ করেছেন, আর আবূ উবাইদ বেছে নিয়েছেন সুদ্দূ। তাবারীর রায়: দুটিই প্রসিদ্ধ পাঠ, প্রত্যেকটি বড় বড় কারীরা পড়েছেন, অর্থও কাছাকাছি। সঙ্গে তিনি ৮:৩৬ আয়াত উল্লেখ করেন।"
          },
          {
            "en": "Wa man yudlili-llahu fa-ma lahu min had: and whomever Allah sends astray has no guide. At-Tabari explains it as one whom Allah leaves astray from reaching the truth by forsaking him: no one can guide him to it, because it is reached only through Allah's granting of success and His help. As-Sa'di gives the reason that no one has any share in the affair; Ibn Kathir sets beside it 5:41 and 16:37. Al-Qurtubi finds in the clause support for the reading suddu, the same doer standing behind both, and says that reading affirms decree. The article does not settle that question.",
            "bn": "ওয়া মাই ইউদলিলিল্লাহু ফামা লাহূ মিন হাদ: আর আল্লাহ যাকে পথভ্রষ্ট করেন, তার কোনো পথপ্রদর্শক নেই। তাবারী ব্যাখ্যা করেন: যাকে আল্লাহ সাহায্য তুলে নিয়ে সত্যে পৌঁছানো থেকে বিপথে রাখেন, কেউ তাকে সেখানে পৌঁছে দিতে পারে না। কারণ সেখানে পৌঁছানো যায় কেবল আল্লাহর তাওফীক আর সাহায্যে। সা'দী কারণ দেন: সিদ্ধান্তে আর কারও কোনো অংশ নেই। ইবন কাসীর পাশে রাখেন ৫:৪১ আর ১৬:৩৭ আয়াত। কুরতুবী এই অংশে সুদ্দূ পাঠের সমর্থন পান, কারণ দুই জায়গাতেই কর্তা একই। তিনি বলেন, এই পাঠ তাকদীর প্রমাণ করে। এটা তাঁর নিজস্ব কাঠামো, এ লেখা প্রশ্নটার মীমাংসা করে না।"
          },
          {
            "en": "This needs saying plainly. The verse describes particular people: the idolaters the Prophet ﷺ was sent to, who in al-Qurtubi's gloss could name only al-Lat, al-'Uzza, Manat and Hubal. It licenses nothing against any living person or community. Its closing sentence about whom Allah sends astray is a statement about Allah, not a tool for sorting one's neighbours, and no reader is given the knowledge of who falls under it. Even the command name them is an argument put to people, not a verdict pronounced on them.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়: সেই মুশরিকরা, যাদের কাছে নবী ﷺ প্রেরিত হয়েছিলেন, কুরতুবীর ব্যাখ্যায় যারা নাম বলতে পারত শুধু লাত, উযযা, মানাত আর হুবালের। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আল্লাহ কাকে পথভ্রষ্ট করেন, শেষ বাক্যের এই কথা আল্লাহ সম্পর্কে একটি সংবাদ। প্রতিবেশীদের ভাগ করে চিহ্নিত করার হাতিয়ার এটা নয়, আর কে এর আওতায় পড়ে, সে জ্ঞান কোনো পাঠককে দেওয়া হয়নি। এমনকি ওদের নাম বলো আদেশটাও মানুষের সামনে রাখা যুক্তি, তাদের উপর ঘোষিত রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living as One Watched Over",
          "bn": "নজরের নিচে বেঁচে থাকা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. A general narration, not reported about this verse, speaks to the same awareness. It is in Sahih al-Bukhari (50), from Abu Hurayra (RA), inside the longer hadith in which Jibril came to the Prophet ﷺ and asked about faith, Islam, ihsan and the Hour. Its exchange on ihsan, in the Dar-us-Salam translation, reads: 'Then he further asked, What is Ihsan (perfection)? Allah's Messenger (ﷺ) replied, To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.'",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াত প্রসঙ্গে আসেনি, একই সচেতনতার কথা বলে। হাদীসটি সহীহ বুখারীতে (৫০) আবূ হুরায়রা (রাঃ) থেকে বর্ণিত। দীর্ঘ এক হাদীসের ভেতরে এর অবস্থান, যেখানে জিবরীল (আঃ) নবী ﷺ-এর কাছে এসে ঈমান, ইসলাম, ইহসান আর কিয়ামত সম্পর্কে প্রশ্ন করেন। ইহসান নিয়ে কথোপকথনটুকু এমন: তিনি জিজ্ঞেস করলেন, ইহসান কী? তিনি বললেন, তুমি আল্লাহর ইবাদত করবে যেন তুমি তাঁকে দেখছ। আর যদি তুমি তাঁকে না দেখো, তবে তিনি তো তোমাকে দেখছেন।"
          },
          {
            "en": "Turned inward, the verse asks less about idols than about attention. Ibn Kathir's word for Him who stands over every soul is raqib, watcher, and from that root comes muraqaba, the habit of keeping His watch in view. He stands over my provision, my term and every deed I do, hidden or open. Before I lean on a person, a plan or a fear, muraqaba asks the verse's own question: name it. Said plainly, much of what I lean on turns out to be a name with little behind it, and a scheme that looked fair because it was mine.",
            "bn": "ভেতরের দিকে ফেরালে আয়াতটির প্রশ্ন মূর্তি নিয়ে যতটা, তার চেয়ে বেশি মনোযোগ নিয়ে। প্রতিটি প্রাণের উপর যিনি দাঁড়িয়ে, তাঁর জন্য ইবন কাসীরের শব্দ রাকীব, অর্থাৎ নজরদার। এই ধাতু থেকেই মুরাকাবা: তাঁর নজরকে সবসময় চোখের সামনে রাখার অভ্যাস। তিনি দাঁড়িয়ে আছেন আমার রিযিক, আমার আয়ু আর আমার প্রতিটি গোপন ও প্রকাশ্য আমলের উপর। কোনো মানুষ, পরিকল্পনা বা ভয়ের উপর ভর দেওয়ার আগে মুরাকাবা আয়াতেরই প্রশ্ন তোলে: নাম বলো। সোজাসুজি নাম বললে দেখা যায়, যার উপর ভর দিই তার অনেকটাই ফাঁপা নাম। আর যে ফন্দি সুন্দর লাগছিল, তা লাগছিল কারণ সেটা আমার।"
          }
        ]
      }
    ]
  },
  "13:35": {
    "sections": [
      {
        "h": {
          "en": "Set Beside the Harder Punishment",
          "bn": "কঠিনতর শাস্তির ঠিক পাশেই"
        },
        "p": [
          {
            "en": "The previous verse closes on a warning: punishment for the deniers in this world, a harder punishment in the Hereafter, and none to shield them from Allah (13:34). Then, without a pause, a different picture opens. Ibn Kathir explains the order briefly: for this reason He joined this to that. Allah, he adds, often sets the Garden's description beside the Fire's, to draw people to the first and warn them from the second, and he cites 59:20: the companions of the Fire and of the Garden are not equal.",
            "bn": "আগের আয়াতটি (১৩:৩৪) শেষ হয়েছে এক সতর্কবাণীতে। অস্বীকারকারীদের জন্য দুনিয়াতেও শাস্তি, আখিরাতে তার চেয়ে কঠিন শাস্তি, আর আল্লাহর পাকড়াও থেকে তাদের বাঁচানোর কেউ নেই। তারপর কোনো বিরতি ছাড়াই খুলে যায় সম্পূর্ণ আরেক ছবি। ইবন কাসীর এই ক্রমের কারণ বলেন অল্প কথায়: এ জন্যই তিনি এটিকে ওটির সঙ্গে জুড়ে দিয়েছেন। তাঁর মতে আল্লাহ প্রায়ই জান্নাতের বর্ণনার পাশে জাহান্নামের বর্ণনা রাখেন, যাতে জান্নাতের প্রতি আগ্রহ জাগে আর জাহান্নাম সম্পর্কে মানুষ সাবধান হয়। সঙ্গে তিনি উল্লেখ করেন ৫৯:২০: আগুনের অধিবাসী আর জান্নাতের অধিবাসী সমান নয়।"
          },
          {
            "en": "So the verse is meant to be read against its neighbour. It names the Garden promised to al-muttaqun, gives it three features, rivers beneath it, lasting food and lasting shade, and then states two outcomes together. Who are the muttaqun? As-Sa'di defines them as those who left what Allah forbade them and did not fall short in what He commanded them. At-Tabari, at the verse's close, describes them as those who were mindful of Allah, so avoided disobeying Him and performed what He made obligatory. The Muyassar says simply: those who fear Him.",
            "bn": "তাই আয়াতটি পড়তে হয় পাশের আয়াতের সঙ্গে মিলিয়ে। প্রথমে মুত্তাকীদের জন্য ওয়াদা করা জান্নাতের কথা, তারপর তার তিনটি বৈশিষ্ট্য: তলদেশে নদী, চিরস্থায়ী খাবার আর চিরস্থায়ী ছায়া। শেষে এক নিঃশ্বাসে দুটি পরিণাম। মুত্তাকী কারা? সা'দী বলেন, যারা আল্লাহর নিষেধ করা জিনিস ছেড়ে দিয়েছে, আর তাঁর আদেশ পালনে কোনো কমতি রাখেনি। তাবারী আয়াতের শেষাংশে তাদের পরিচয় দেন এভাবে: যারা আল্লাহকে ভয় করেছে, তাই তাঁর নাফরমানি থেকে দূরে থেকেছে আর তাঁর ফরজগুলো আদায় করেছে। মুয়াসসার সংক্ষেপে বলে: যারা তাঁকে ভয় করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Likeness, Description or Emphasis",
          "bn": "উপমা, বর্ণনা, নাকি জোর দেওয়া"
        },
        "p": [
          {
            "en": "Mathal usually means a likeness, and grammarians differed over the sentence built on it. A Basran grammarian in at-Tabari takes it as sifa, description, citing 30:27, to Him belongs the highest mathal, meaning the highest description; al-Khalil, in al-Qurtubi, says the same, and al-Baghawi, Ibn Kathir and as-Sa'di gloss it as description too. Sibawayh, also in al-Qurtubi, holds that its predicate is left unsaid: among what is recited to you is the description of the Garden. Al-Farra' treats mathal as an added word for emphasis, as in 42:11, and al-Baghawi reports a view that it is a connective.",
            "bn": "আয়াতের প্রথম শব্দ মাসাল, যার সাধারণ অর্থ উপমা বা সদৃশ। এ শব্দ ঘিরে বাক্যটির গঠন নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ আছে। তাবারী এক বসরী ব্যাকরণবিদের মত আনেন: মাসাল এখানে সিফা, অর্থাৎ বর্ণনা। তাঁর দলিল ৩০:২৭, ওয়া লাহুল মাসালুল আ'লা, যার অর্থ সর্বোচ্চ গুণ-বর্ণনা তাঁরই। কুরতুবীর বর্ণনায় খলীলও একই কথা বলেন, আর বাগাভী, ইবন কাসীর ও সা'দী শব্দটির ব্যাখ্যা দেন বর্ণনা হিসেবেই। কুরতুবীতেই সীবাওয়াইহের মত: বাক্যের বিধেয় উহ্য, অর্থাৎ তোমাদের কাছে যা পাঠ করা হয় তার মধ্যে আছে জান্নাতের বর্ণনা। ফাররার মতে মাসাল শব্দটি বাড়তি, জোর দেওয়ার জন্য, যেমন ৪২:১১-এ। বাগাভী একটি মত উল্লেখ করেন যে শব্দটি সংযোগসূচক মাত্র।"
          },
          {
            "en": "Az-Zajjaj, in al-Qurtubi, says Allah likened for us what is hidden from us to what we can see: the likeness of the Garden is a garden beneath which rivers flow. Abu 'Ali rejects both that reading and mathal as description, arguing that the rivers are in the Garden itself, not in its description. Muqatil reads a comparison: the Garden in its beauty, bliss and permanence is like the Fire in its torment, severity and permanence. At-Tabari's own choice is that mathal is named while the Garden itself is meant, because its description is nothing other than the Garden.",
            "bn": "কুরতুবী যাজ্জাজের মতও আনেন। তাঁর মতে আমাদের কাছে যা অদৃশ্য, আল্লাহ তা বুঝিয়েছেন আমাদের দেখা জিনিসের উপমায়: জান্নাতের উপমা এমন এক বাগান, যার তলদেশে নদী বয়ে চলে। আবূ আলী এ ব্যাখ্যা যেমন মানেননি, তেমনি মাসালকে বর্ণনা অর্থে নেওয়াও মানেননি। তাঁর যুক্তি, নদী তো জান্নাতের ভেতরেই, জান্নাতের বর্ণনার ভেতরে নয়। মুকাতিল এখানে তুলনা দেখেন: সৌন্দর্য, নিয়ামত ও স্থায়িত্বে জান্নাতের অবস্থা যেমন, শাস্তি, কঠোরতা ও স্থায়িত্বে জাহান্নামের অবস্থাও তেমন। তাবারী নিজে যে মত বেছে নেন তা হলো, শব্দে মাসাল বলা হয়েছে, কিন্তু উদ্দেশ্য জান্নাত নিজেই, কারণ তার বর্ণনা তার থেকে আলাদা কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers Turned Wherever Wished",
          "bn": "ইচ্ছেমতো বইয়ে নেওয়া নদী"
        },
        "p": [
          {
            "en": "Tajri min tahtiha al-anhar: rivers flow beneath it. The Muyassar places them beneath its trees and its palaces. Ibn Kathir pictures them running freely through its regions and sides, wherever its people wish; they make them gush forth and turn them however and wherever they like. He sets beside it 47:15, which opens with the same words and names rivers of water that does not go stale, of milk whose taste does not change, of wine delicious to those who drink, and of purified honey.",
            "bn": "তাজরী মিন তাহতিহাল আনহার: তার তলদেশে নদী বয়ে চলে। মুয়াসসার বলে, নদীগুলো বয়ে যায় জান্নাতের গাছপালা আর প্রাসাদের নিচ দিয়ে। ইবন কাসীরের ছবিতে নদীগুলো ছড়িয়ে আছে জান্নাতের সব প্রান্তে, আর জান্নাতবাসীরা যেখানে চায় সেখানেই তা বয়ে যায়। তারা ইচ্ছেমতো সেগুলো উৎসারিত করে, যেভাবে খুশি যেদিকে খুশি ঘুরিয়ে নেয়। এরপর তিনি পাশে রাখেন ৪৭:১৫, যা শুরু হয় হুবহু এই শব্দে: মুত্তাকীদের যে জান্নাতের ওয়াদা দেওয়া হয়েছে তার বর্ণনা। সেখানে নাম এসেছে এমন পানির নদীর, যা কখনো দূষিত হয় না; এমন দুধের, যার স্বাদ বদলায় না; পানকারীদের জন্য সুস্বাদু শরাবের; আর পরিশোধিত মধুর।"
          },
          {
            "en": "As-Sa'di names the same four rivers, of honey, wine, milk and water, and adds a detail of his own: they run without channels, watering the gardens and trees so that these bear every kind of fruit. A river here is not something one walks down to; it goes where it is wanted. Read beside the warning of the previous verse, the contrast is pointed. The deniers there had no one to shield them from Allah; here, even the water is at the service of the Garden's people.",
            "bn": "সা'দীও এই চারটি নদীর নাম করেন: মধু, শরাব, দুধ আর পানির নদী। সঙ্গে নিজের থেকে একটি কথা যোগ করেন: এ নদীগুলো বয়ে চলে কোনো খাদ বা নালা ছাড়াই, আর বাগান ও গাছপালায় পানি দেয়, ফলে সেগুলোতে সব রকমের ফল ধরে। এখানে নদী এমন কিছু নয়, যার কাছে হেঁটে যেতে হয়। যেখানে মন চায়, নদী নিজেই সেখানে যায়। আগের আয়াতের সতর্কবাণীর পাশে রাখলে পার্থক্যটা চোখে পড়ে। সেখানে অস্বীকারকারীদের আল্লাহর পাকড়াও থেকে বাঁচানোর কেউ ছিল না। আর এখানে পানিও জান্নাতবাসীদের সেবায় নিয়োজিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision That Never Runs Out",
          "bn": "যে খাবার কখনো ফুরায় না"
        },
        "p": [
          {
            "en": "Ukuluha da'im: its food is lasting. At-Tabari explains ukul as what is eaten there, and says it lasts for its people: it is not cut off from them, does not cease and does not perish, but stays fixed without end. Ibn Kathir widens the word to the Garden's foods, fruits and drinks, none of which is interrupted or used up. Al-Baghawi says its fruit and its bliss are never cut off. The Muyassar keeps it shortest of all: its fruit does not stop.",
            "bn": "উকুলুহা দাইম: তার খাবার চিরস্থায়ী। তাবারী বলেন, উকুল মানে সেখানে যা খাওয়া হয়। জান্নাতবাসীদের জন্য তা স্থায়ী। কখনো তাদের থেকে বিচ্ছিন্ন হয় না, থেমে যায় না, নিঃশেষ হয় না, বরং শেষহীনভাবে টিকে থাকে। ইবন কাসীর শব্দটির পরিসর বাড়িয়ে তাতে আনেন জান্নাতের সব খাবার, ফলমূল আর পানীয়, যার কোনোটাই থামে না, ফুরিয়েও যায় না। বাগাভী বলেন, এর ফল ও নিয়ামত কখনো বিচ্ছিন্ন হয় না। মুয়াসসার সবচেয়ে সংক্ষেপে বলে: এর ফল কখনো বন্ধ হয় না।"
          },
          {
            "en": "Ibn Kathir also supports the clause from the Qur'an. He cites 56:32 and 56:33, fruit in plenty, neither cut off nor forbidden, and 76:14, where the Garden's shade comes close over its people and its clusters are brought low within reach. Al-Qurtubi mentions, as something found in a report, what happens to a fruit once it is picked, and refers the reader to his book at-Tadhkira; Ibn Kathir relays a report on the same subject through at-Tabarani from Thawban. Neither grades it in the text fetched here, so nothing is built on it.",
            "bn": "ইবন কাসীর এ অংশের সমর্থনে কুরআন থেকেও আয়াত আনেন। ৫৬:৩২ ও ৫৬:৩৩: প্রচুর ফলমূল, যা কখনো শেষ হয় না, নিষিদ্ধও হয় না। আর ৭৬:১৪: জান্নাতের ছায়া তাদের উপর ঝুঁকে থাকে, ফলের থোকা নামিয়ে আনা হয় হাতের নাগালে। কুরতুবী একটি বর্ণনার বরাতে উল্লেখ করেন, জান্নাতের ফল ছিঁড়ে নেওয়ার পর কী ঘটে, আর পাঠককে পাঠান নিজের বই আত-তাযকিরায়। ইবন কাসীরও তাবারানীর সূত্রে সাওবান (রাঃ) থেকে একই বিষয়ে একটি বর্ণনা আনেন। এখানে সংগৃহীত পাঠে তাঁদের কেউই এর মান উল্লেখ করেননি, তাই এর উপর কিছু দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cluster Reached For",
          "bn": "নামাজে হাত বাড়ানো ফলের থোকা"
        },
        "p": [
          {
            "en": "Ibn Kathir brings one narration from the Two Sahihs on this clause. It is not a report about why the verse was revealed; he uses it to show what lasting food means. During the eclipse prayer, the Companions saw the Prophet ﷺ reach for something where he stood and then draw back. In al-Bukhari's wording from Ibn 'Abbas (no. 1052), he answered: \"I saw Paradise and stretched my hands towards a bunch (of its fruits) and had I taken it, you would have eaten from it as long as the world remains.\"",
            "bn": "এ অংশে ইবন কাসীর দুই সহীহ থেকে একটি হাদীস আনেন। এটি আয়াত নাযিলের প্রেক্ষাপট নয়। চিরস্থায়ী খাবার বলতে কী বোঝায়, তা দেখাতেই তিনি এটি এনেছেন। সূর্যগ্রহণের নামাজে সাহাবীরা দেখলেন, নবী ﷺ দাঁড়ানো অবস্থায় কিছু একটা ধরতে হাত বাড়ালেন, তারপর পিছিয়ে এলেন। বুখারীর বর্ণনায় (নং ১০৫২) ইবন আব্বাস (রাঃ) থেকে, তিনি জবাব দেন: \"আমি জান্নাত দেখেছি। তারপর একটি থোকা ধরতে হাত বাড়িয়েছিলাম। যদি সেটা নিয়ে নিতাম, তাহলে দুনিয়া যতদিন থাকত, তোমরা তা থেকে খেয়ে যেতে পারতে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The point Ibn Kathir draws sits in the final clause: a single cluster, had it been brought into this world, would have fed people for as long as the world lasts. That is the measure of da'im when it is said of the Garden's food. He also relays from Abu Ya'la a report through Jabir on the same theme, noting that Muslim has a narration from Jabir attesting part of it, and from Ahmad a report through 'Utba ibn 'Abd about the size of a grape cluster there. These are mentioned only.",
            "bn": "ইবন কাসীর যে শিক্ষা টানেন, তা হাদীসের শেষ বাক্যে। জান্নাতের একটিমাত্র থোকা দুনিয়ায় আনা হলে দুনিয়া যতদিন টিকে থাকত, ততদিন তা মানুষের খাবার জোগাত। জান্নাতের খাবারের বেলায় দাইম শব্দের মাপ এটাই। তিনি আবূ ইয়া'লা থেকে জাবির (রাঃ)-এর সূত্রে একই বিষয়ে আরেকটি বর্ণনা আনেন, আর বলেন যে মুসলিমে জাবির (রাঃ) থেকে একটি বর্ণনা আছে, যা এর আংশিক সমর্থন দেয়। আহমাদ থেকে উতবা ইবন আবদ (রাঃ)-এর সূত্রে জান্নাতের আঙুরের থোকার আকার নিয়েও একটি বর্ণনা আনেন। এগুলো শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Eating Without Its Burdens",
          "bn": "ভারহীন খাওয়াদাওয়া"
        },
        "p": [
          {
            "en": "Food that never ends raises a question people asked even then: what becomes of it? Ibn Kathir answers with a narration of Jabir in Muslim. In Muslim's wording (no. 2835), the Prophet ﷺ said that the people of Paradise would eat and drink, but would not spit, pass water, void excrement or suffer catarrh. Asked what then becomes of the food, he said: \"They would belch and sweat (and it would be over with their food), and their sweat would be that of musk and they would glorify and praise Allah as easily as you breathe.\"",
            "bn": "যে খাবার কখনো শেষ হয় না, তা নিয়ে সেকালেও মানুষ প্রশ্ন করেছে: খাওয়ার পর সে খাবারের কী হয়? ইবন কাসীর এর জবাবে আনেন মুসলিমে বর্ণিত জাবির (রাঃ)-এর হাদীস। মুসলিমের বর্ণনায় (নং ২৮৩৫) নবী ﷺ বলেন, জান্নাতবাসীরা খাবে, পান করবে, কিন্তু থুতু ফেলবে না, প্রস্রাব-পায়খানা করবে না, নাকও ঝাড়বে না। জিজ্ঞেস করা হলো, তাহলে খাবারের কী হবে? তিনি বলেন: \"ঢেকুর আর ঘাম, মেশকের মতো সুগন্ধি ঘাম। আর তাসবীহ ও হামদ তাদের অন্তরে এমনভাবে জাগিয়ে দেওয়া হবে, যেমন জাগিয়ে দেওয়া হয় শ্বাস-প্রশ্বাস।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Food in this world comes with weight, waste and the need to eat again; food in the Garden is pleasure without any of its burdens. The last clause then turns from the body to worship: glorifying Allah comes to them the way breathing does, not as a task. Ibn Kathir also relays, from Ahmad and an-Nasa'i, a report through Zayd ibn Arqam about a question put by a man from the People of the Book, and from al-Hasan ibn 'Arafa a report through Ibn Mas'ud about the birds of the Garden. Both are mentioned only.",
            "bn": "দুনিয়ার খাবার সঙ্গে আনে ভার, বর্জ্য, আর আবার খাওয়ার তাগিদ। জান্নাতের খাবার শুধুই আনন্দ, তার কোনো বোঝা নেই। শেষ বাক্যটি শরীর থেকে মনোযোগ ফেরায় ইবাদতের দিকে। আল্লাহর তাসবীহ সেখানে কোনো দায়িত্ব নয়, শ্বাস নেওয়ার মতোই স্বাভাবিক। ইবন কাসীর আহমাদ ও নাসাঈ থেকে যায়দ ইবন আরকাম (রাঃ)-এর সূত্রে আহলে কিতাবের এক ব্যক্তির করা প্রশ্ন বিষয়ে একটি বর্ণনা আনেন। আল-হাসান ইবন আরাফা থেকে ইবন মাসঊদ (রাঃ)-এর সূত্রে জান্নাতের পাখি বিষয়েও একটি বর্ণনা আনেন। দুটোই শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Shade With No Sun Behind It",
          "bn": "সূর্যহীন দেশের ছায়া"
        },
        "p": [
          {
            "en": "Wa-zilluha: and its shade. The verse names the shade and lets the word lasting carry over to it. Al-Qurtubi spells out the omission: its shade is likewise, meaning its fruit is never cut off and its shade never passes. At-Tabari gives the reason the shade lasts: there is no sun in the Garden. Al-Baghawi calls it a deep shade that does not pass; the Muyassar says it neither passes nor shrinks. Ibn Kathir says it neither passes nor contracts, and cites 4:57, where the believers are admitted into deep shade, zillan zalila.",
            "bn": "ওয়া যিল্লুহা: আর তার ছায়া। আয়াত ছায়ার নাম নেয়, আর স্থায়ী শব্দটা নিজে থেকেই তার উপরও খাটে। কুরতুবী উহ্য অংশটা খুলে বলেন: তার ছায়াও তেমনই। অর্থাৎ তার ফল কখনো বিচ্ছিন্ন হয় না, তার ছায়াও কখনো সরে যায় না। ছায়া কেন স্থায়ী, তাবারী তার কারণ বলেন: জান্নাতে কোনো সূর্য নেই। বাগাভীর ভাষায় এ ছায়া গভীর, কখনো সরে না। মুয়াসসার বলে, তা সরেও না, কমেও না। ইবন কাসীর বলেন, তা সরে না, সংকুচিতও হয় না। এর সমর্থনে আনেন ৪:৫৭, যেখানে মুমিনদের প্রবেশ করানো হবে গভীর ছায়ায়, যিল্লান যালীলা।"
          },
          {
            "en": "Ibn Kathir then cites from the Two Sahihs the tree whose shade a rider cannot cross. Al-Bukhari (4881) records it from Abu Hurayra: the Prophet ﷺ spoke of a tree in the Garden so large that a hundred years of riding would not bring a traveller out of its shade. The narration then points the listener to the words of 56:30, shade extended. It is quoted in full in the reflection on 56:27. Shade here slides with the sun and is gone by evening; this is a shade a lifetime of riding would not exhaust.",
            "bn": "এরপর ইবন কাসীর দুই সহীহ থেকে সেই গাছের কথা আনেন, যার ছায়া কোনো আরোহী পার হতে পারে না। বুখারী (৪৮৮১) এটি আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন। নবী ﷺ জান্নাতের এমন এক বিশাল গাছের কথা বলেছেন, একশো বছর সওয়ার হয়ে চললেও যার ছায়া শেষ হয় না। বর্ণনাটি এরপর শ্রোতাকে নিয়ে যায় ৫৬:৩০ আয়াতের শব্দে, বিস্তৃত ছায়া। পুরো বর্ণনাটি উদ্ধৃত আছে ৫৬:২৭ আয়াতের আলোচনায়। দুনিয়ার ছায়া সূর্যের সঙ্গে সরে যায়, সন্ধ্যা নামতেই হারিয়ে যায়। আর এ এমন ছায়া, যা সারাজীবন ঘোড়া ছুটিয়েও শেষ করা যায় না।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both read this clause as a reply to a group who claimed that the bliss of the Garden would cease and pass away. The verse answers them in its own terms, with food that lasts and shade that lasts. In a world where every shade moves with the sun and every harvest has its season, these are the two comforts the verse chooses to name, and the one quality it gives to both of them is the quality nothing in this world has: it does not end.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই এ অংশকে দেখেন এক দলের দাবির জবাব হিসেবে, যারা বলেছিল জান্নাতের নিয়ামত একসময় থেমে যাবে, নিঃশেষ হয়ে যাবে। আয়াত তাদের জবাব দেয় নিজের ভাষাতেই: খাবার স্থায়ী, ছায়াও স্থায়ী। দুনিয়ায় প্রতিটি ছায়া সূর্যের সঙ্গে সরে যায়, প্রতিটি ফসলের একটা মৌসুম থাকে। এমন জগতে আয়াত বেছে নিয়েছে এই দুটি আরাম। আর দুটিকেই দিয়েছে এমন এক গুণ, যা দুনিয়ার কোনো কিছুর নেই: এর কোনো শেষ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ends in One Sentence",
          "bn": "এক বাক্যে দুই পরিণাম"
        },
        "p": [
          {
            "en": "Tilka 'uqba alladhina ttaqaw: that is the outcome of those who were mindful. At-Tabari explains: this Garden that Allah has described is the end of those who feared Allah, avoided disobeying Him and performed His obligations, and the end of those who disbelieve in Allah is the Fire. Al-Qurtubi reads the second half as the end of the deniers' affair, their Hereafter, the Fire which they enter. As-Sa'di closes with a question: how wide, then, is the clear gap between the two parties? The surah used 'uqba before, of the home that greets the patient in 13:24.",
            "bn": "তিলকা উকবাল্লাযীনাত তাকাও: এটাই মুত্তাকীদের পরিণাম। তাবারী ব্যাখ্যা করেন, আল্লাহ যে জান্নাতের বর্ণনা দিলেন, তা তাদের শেষ ঠিকানা, যারা আল্লাহকে ভয় করেছে, তাঁর নাফরমানি থেকে দূরে থেকেছে আর তাঁর ফরজগুলো আদায় করেছে। আর আল্লাহকে অস্বীকারকারীদের শেষ ঠিকানা আগুন। কুরতুবী দ্বিতীয় অংশের অর্থ করেন এভাবে: মিথ্যা প্রতিপন্নকারীদের ব্যাপারের শেষ, তাদের আখিরাত, সেই আগুন যাতে তারা প্রবেশ করবে। সা'দী শেষ করেন একটি প্রশ্ন দিয়ে: দুই দলের মধ্যে তাহলে কত স্পষ্ট, কত বিশাল ব্যবধান! উকবা শব্দটি সূরায় আগেও এসেছে, ১৩:২৪-এ ধৈর্যশীলদের স্বাগত জানানো আবাসের প্রসঙ্গে।"
          },
          {
            "en": "This needs saying plainly. The verse states two outcomes in the Hereafter and names them by what people were: those who were mindful, and those who disbelieved. It describes what the text describes. It licenses nothing against any living person or community, gives no one the right to pronounce who among the living is headed where, and hands no believer a reason for contempt. Its address turns inward. The same line that holds out the Garden holds out the Fire, and the reader is meant to look to his own end before anyone else's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আখিরাতের দুটি পরিণামের কথা বলে, আর মানুষকে চিহ্নিত করে তাদের জীবনের পরিচয় দিয়ে: যারা মুত্তাকী ছিল, আর যারা কুফরি করেছিল। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। জীবিতদের মধ্যে কে কোথায় যাচ্ছে, সে রায় দেওয়ার অধিকারও কাউকে দেয় না। কোনো মুমিনের হাতে কাউকে তুচ্ছ করার অজুহাতও তুলে দেয় না। এর আহ্বান ভেতরের দিকে। যে লাইন জান্নাতের আশা দেখায়, সেই লাইনেই আগুনের কথা। পাঠকের কাজ অন্যের আগে নিজের পরিণামের দিকে তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Competing for a Lasting Garden",
          "bn": "স্থায়ী জান্নাতের জন্য প্রতিযোগিতা"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his comment with a sermon by Bilal ibn Sa'd, the preacher of Damascus, which he relays through Ibn Abi Hatim. Servants of Allah, Bilal asked, has anyone come to tell you that any of your worship has been accepted, or any of your sins forgiven? He recited 23:115: did you think We created you in vain, and that you would not be returned to Us? Then he swore by Allah that if the reward were paid to them in this world at once, every one of them would think little of what had been made obligatory on them.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন দামেস্কের খতীব বিলাল ইবন সা'দের একটি খুতবা দিয়ে, যা তিনি এনেছেন ইবন আবী হাতিমের সূত্রে। বিলাল জিজ্ঞেস করেছিলেন: আল্লাহর বান্দারা, কেউ কি এসে তোমাদের খবর দিয়েছে যে তোমাদের কোনো ইবাদত কবুল হয়েছে, কিংবা কোনো গুনাহ মাফ হয়েছে? তারপর তিলাওয়াত করেন ২৩:১১৫: তোমরা কি ভেবেছিলে, আমি তোমাদের অনর্থক সৃষ্টি করেছি, আর তোমাদের আমার কাছে ফিরিয়ে আনা হবে না? এরপর আল্লাহর কসম করে বলেন, প্রতিদান যদি দুনিয়াতেই নগদ দিয়ে দেওয়া হতো, তাহলে তোমাদের প্রত্যেকেই নিজের উপর ফরজ করা দায়িত্বকে সামান্য মনে করত।"
          },
          {
            "en": "Then he turned the question on his hearers: do you want obedience to Allah for the sake of hastening your share of this world, and not compete for a Garden whose food is lasting, and its shade? He finished with the rest of this verse, the outcome of the mindful and the outcome of the disbelievers. His point lands on the word da'im. People will labour hard for what pays at once and ends soon. The verse offers what does not end, and Bilal's question still stands: what am I competing for, and does its food last, and its shade?",
            "bn": "তারপর প্রশ্নটা তিনি ঘুরিয়ে দেন শ্রোতাদের দিকে: তোমরা কি আল্লাহর আনুগত্য চাও দুনিয়ার ভাগ তাড়াতাড়ি পাওয়ার জন্য? আর এমন জান্নাতের জন্য প্রতিযোগিতা করো না, যার খাবার চিরস্থায়ী, ছায়াও? খুতবা শেষ করেন এ আয়াতের বাকি অংশ দিয়ে: মুত্তাকীদের পরিণাম, আর কাফিরদের পরিণাম। তাঁর কথার ভার গিয়ে পড়ে দাইম শব্দের উপর। যা সঙ্গে সঙ্গে ফল দেয় আর দ্রুত ফুরিয়ে যায়, তার পেছনে মানুষ প্রাণপণ খাটে। আয়াত দেয় এমন কিছু, যার শেষ নেই। বিলালের প্রশ্ন আজও প্রতিটি পাঠকের সামনে: আমি কিসের জন্য প্রতিযোগিতা করছি? তার খাবার কি স্থায়ী, তার ছায়া কি স্থায়ী?"
          }
        ]
      }
    ]
  },
  "13:36": {
    "sections": [
      {
        "h": {
          "en": "After the Garden and the Fire",
          "bn": "জান্নাত ও আগুনের কথার পরে"
        },
        "p": [
          {
            "en": "The previous verse closes on two outcomes: a Garden with rivers flowing beneath it, its fruit and its shade lasting, for those who were mindful of Allah, and the Fire for those who disbelieved (13:35). Verse 36 turns from the end of the road to its start, the moment a revelation is heard. It names two responses to what was sent down to the Prophet ﷺ. Some of those given the Book rejoice at it. Among the factions are some who deny part of it.",
            "bn": "আগের আয়াত শেষ হয়েছে দুই পরিণামের কথায়। যারা আল্লাহকে ভয় করে চলেছে, তাদের জন্য জান্নাত, যার তলদেশ দিয়ে নদী বয়ে যায়, যার ফল আর ছায়া চিরস্থায়ী। আর কাফিরদের জন্য আগুন (১৩:৩৫)। ৩৬ নম্বর আয়াত পথের শেষ থেকে ফিরে আসে পথের শুরুতে, যখন ওহি প্রথম কানে পৌঁছায়। নবী ﷺ-এর প্রতি যা নাযিল হয়েছে, তার প্রতি দুই রকম সাড়ার কথা এখানে। কিতাবপ্রাপ্তদের কেউ কেউ তাতে আনন্দিত। আর দলগুলোর মধ্যে কেউ কেউ তার কিছু অংশ অস্বীকার করে।"
          },
          {
            "en": "Then the verse gives him words to say, and they rebut neither group. Qul innama umirtu an a'buda Allaha wa la ushrika bih: say, I have only been commanded to worship Allah and not to associate anything with Him. Ilayhi ad'u wa ilayhi ma'ab: to Him I call, and to Him is my return. Neither response alters the message, which is restated as an order received.",
            "bn": "তারপর আয়াতটি তাঁর মুখে কিছু কথা তুলে দেয়, আর সে কথা কোনো দলের জবাব নয়। কুল ইন্নামা উমিরতু আন আ'বুদাল্লাহা ওয়া লা উশরিকা বিহ: বলুন, আমাকে তো শুধু আদেশ করা হয়েছে আল্লাহর ইবাদত করতে আর তাঁর সঙ্গে কোনো কিছু শরিক না করতে। ইলাইহি আদউ ওয়া ইলাইহি মাআব: তাঁর দিকেই আমি ডাকি, আর তাঁর কাছেই আমার ফেরা। কেউ খুশি হোক বা না মানুক, বার্তা বদলায় না। তা আবার বলা হয় পাওয়া আদেশ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glad at What Came Down",
          "bn": "নাযিল হওয়া বাণীতে যারা খুশি"
        },
        "p": [
          {
            "en": "The commentators disagree over who is meant by alladhina ataynahumu l-kitab, those to whom We gave the Book. At-Tabari reports from Qatada that they are the Companions of Muhammad ﷺ, who rejoiced in the Book of Allah and in His Messenger and believed in them. Al-Baghawi takes the same line, explaining the Book here as the Qur'an. Al-Qurtubi relays Qatada's view, that they rejoice in the Qur'an's light, from Mujahid and Ibn Zayd as well.",
            "bn": "আল্লাযীনা আতাইনাহুমুল কিতাব, যাদের আমি কিতাব দিয়েছি: এরা কারা, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তাবারী কাতাদা থেকে বর্ণনা করেন, এরা মুহাম্মাদ ﷺ-এর সাহাবিরা। তাঁরা আল্লাহর কিতাব আর তাঁর রাসূলকে পেয়ে খুশি হয়েছিলেন, আর দুটিকেই সত্য বলে মেনেছিলেন। বাগাভীও এই পথে যান, তাঁর মতে এখানে কিতাব মানে কুরআন। কুরতুবী কাতাদার মতটি আনেন, তারা খুশি কুরআনের আলো পেয়ে, আর মুজাহিদ ও ইবন যায়দ থেকেও একই কথা আনেন।"
          },
          {
            "en": "Others read the phrase as the believers among the earlier communities of scripture. At-Tabari gives this from Ibn Zayd: these are the People of the Book who believed in the Messenger of Allah ﷺ, and they rejoice at that. Ibn Zayd then recited 10:40, and of them are some who believe in it and some who do not. Al-Qurtubi records a second statement from Mujahid to the same effect, and the Muyassar names two such believers: 'Abd Allah ibn Salam and the Negus.",
            "bn": "অন্যদের মতে এখানে বোঝানো হয়েছে আগের আসমানি কিতাবের অনুসারীদের মধ্যে যারা ঈমান এনেছিল তাদের। তাবারী এ মত আনেন ইবন যায়দ থেকে: আহলে কিতাবের যারা আল্লাহর রাসূল ﷺ-এর প্রতি ঈমান এনেছে, তারাই এতে খুশি। তারপর ইবন যায়দ পড়েন ১০:৪০: তাদের কেউ এতে ঈমান আনে, কেউ আনে না। কুরতুবী মুজাহিদ থেকেও একই অর্থের আরেকটি বক্তব্য আনেন। আর মুয়াসসার এমন দুজন মুমিনের নাম বলে দেয়: আবদুল্লাহ ইবন সালাম (রাঃ) ও নাজাশী।"
          },
          {
            "en": "Al-Qurtubi's own opening gloss takes this second line and shows how it fits the wording. Only some of those given the Book rejoice in the Qur'an, he says, such as Ibn Salam, Salman and those who came from Abyssinia: the wording is general and the meaning is particular. He also records, with the words it is said, a wider reading, that the whole body of the People of the Book rejoiced at its coming down because it confirmed their books. The sources leave both main answers standing.",
            "bn": "কুরতুবীর নিজের প্রথম ব্যাখ্যা এই দ্বিতীয় মতের দিকে, আর শব্দের সঙ্গে তা কীভাবে মেলে তাও তিনি দেখান। তাঁর কথায়, কিতাবপ্রাপ্তদের সবাই নয়, কেউ কেউ কুরআনে খুশি হয়, যেমন ইবন সালাম, সালমান আর হাবশা থেকে আসা লোকেরা। শব্দটা ব্যাপক, কিন্তু উদ্দেশ্য নির্দিষ্ট কিছু মানুষ। 'বলা হয়' কথাটি জুড়ে তিনি আরও বড় এক ব্যাখ্যাও রাখেন: ইহুদি ও খ্রিস্টান মিলে গোটা আহলে কিতাবই কুরআন নাযিল হওয়ায় খুশি হয়েছিল, কারণ তা তাদের কিতাবকে সত্যায়ন করে। মূল দুই উত্তরই উৎসগুলোতে পাশাপাশি টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Witnesses Already in Their Books",
          "bn": "সাক্ষ্য ছিল তাদের কিতাবেই"
        },
        "p": [
          {
            "en": "Why would they rejoice? Ibn Kathir describes them as people who stand by what their Book requires, and gives the reason: their books held witnesses to the Qur'an's truth and good news of its coming. Beside the verse he sets 2:121, those to whom We gave the Book recite it as it should be recited; they are the ones who believe in it. He adds 17:107 to 17:109, where those given knowledge before it fall down weeping when it is recited and say that their Lord's promise has been fulfilled.",
            "bn": "তারা খুশি হবে কেন? ইবন কাসীর তাদের বর্ণনা দেন এমন মানুষ হিসেবে, যারা নিজেদের কিতাবের দাবি মেনে চলে। কারণটাও তিনি বলেন: তাদের কিতাবে কুরআনের সত্যতার সাক্ষ্য ছিল, ছিল এর আগমনের সুসংবাদ। আয়াতটির পাশে তিনি রাখেন ২:১২১: যাদের আমি কিতাব দিয়েছি, তারা তা যথাযথভাবে তিলাওয়াত করে, তারাই এতে ঈমান আনে। আরও আনেন ১৭:১০৭ থেকে ১৭:১০৯। সেখানে আগে জ্ঞান পাওয়া লোকেরা কুরআন তিলাওয়াত শুনে কাঁদতে কাঁদতে লুটিয়ে পড়ে আর বলে, তাদের রবের ওয়াদা পূর্ণ হয়েছে।"
          },
          {
            "en": "Ibn Kathir reads that promise as the one their books had made, the sending of Muhammad ﷺ, now come true. As-Sa'di places the gladness in the fit between the scriptures. They believe in it and affirm it, he says, and they rejoice that the books agree with one another and confirm one another; this is the state of those who believed from the two communities of scripture. The Muyassar says it in one phrase: they welcome the Qur'an for its agreement with what they already have.",
            "bn": "ইবন কাসীরের মতে সেই ওয়াদা হলো তাদের কিতাবে দেওয়া ওয়াদা, মুহাম্মাদ ﷺ-কে পাঠানোর ওয়াদা, যা এখন বাস্তব হয়েছে। সা'দী আনন্দের উৎস খোঁজেন কিতাবগুলোর পারস্পরিক মিলে। তাঁর কথায়, তারা এতে ঈমান আনে, একে সত্য বলে মানে, আর খুশি হয় এই দেখে যে কিতাবগুলো একটা আরেকটার সঙ্গে মেলে, একটা আরেকটাকে সত্যায়ন করে। দুই কিতাবের অনুসারীদের মধ্যে যারা ঈমান এনেছে, তাদের অবস্থা এটাই। মুয়াসসার কথাটা বলে এক বাক্যে: তাদের কাছে যা আছে তার সঙ্গে মিলে যাওয়ায় তারা কুরআনকে সাদরে বরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Factions Ranged Against Him",
          "bn": "তাঁর বিরুদ্ধে জোট বাঁধা দল"
        },
        "p": [
          {
            "en": "Wa mina l-ahzab man yunkiru ba'dah: and among the factions are some who deny part of it. At-Tabari explains al-ahzab as the people of the religions who formed parties against the Prophet ﷺ, followers of many faiths. From Mujahid, by two chains, he reports only: of the People of the Book. Through Ibn Jurayj, Mujahid adds that they are called ahzab for their banding together, and links the word to 33:20, if the confederates should come, where it means those who massed against the Prophet ﷺ.",
            "bn": "ওয়া মিনাল আহযাবি মান ইউনকিরু বা'দাহ: আর দলগুলোর মধ্যে কেউ কেউ এর কিছু অংশ অস্বীকার করে। তাবারী আহযাবের ব্যাখ্যা দেন এভাবে: নানা ধর্মের সেই লোকেরা, যারা নবী ﷺ-এর বিরুদ্ধে দল বেঁধেছিল। মুজাহিদ থেকে দুই সূত্রে তিনি শুধু এটুকু আনেন: আহলে কিতাবের মধ্য থেকে। ইবন জুরাইজের সূত্রে মুজাহিদ আরও বলেন, জোট বাঁধার কারণেই তাদের আহযাব বলা হয়। শব্দটিকে তিনি মেলান ৩৩:২০-এর সঙ্গে, যদি আহযাব আবার আসে। সেখানে এর মানে নবী ﷺ-এর বিরুদ্ধে জড়ো হওয়া বাহিনী।"
          },
          {
            "en": "Qatada, in at-Tabari, names them as the Jews and the Christians, and Ibn Kathir reports the same from Mujahid, Qatada and 'Abd ar-Rahman ibn Zayd ibn Aslam. Yet Ibn Zayd's own report in at-Tabari widens the list to nations: Jews, Christians and Magians, some of whom believed in it and some of whom denied it. Al-Qurtubi gives three readings: the polytheists of Makka together with those Jews, Christians and Magians who did not believe; the Arabs who formed parties against the Prophet ﷺ; or the enemies of the Muslims in general.",
            "bn": "তাবারীর বর্ণনায় কাতাদা বলেন, এরা ইহুদি ও খ্রিস্টান। ইবন কাসীরও মুজাহিদ, কাতাদা ও আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে একই কথা আনেন। তবে তাবারীতে ইবন যায়দের নিজের বর্ণনায় তালিকাটা বড় হয়ে জাতিসমূহে গিয়ে ঠেকে: ইহুদি, খ্রিস্টান ও অগ্নিপূজক। তাদের কেউ ঈমান এনেছে, কেউ অস্বীকার করেছে। কুরতুবী তিনটি ব্যাখ্যা দেন। এক, মক্কার মুশরিকরা, সঙ্গে ইহুদি, খ্রিস্টান ও অগ্নিপূজকদের মধ্যে যারা ঈমান আনেনি। দুই, নবী ﷺ-এর বিরুদ্ধে জোট বাঁধা আরবরা। তিন, আরও ব্যাপক অর্থে মুসলিমদের শত্রুরা।"
          },
          {
            "en": "The Muyassar puts names to them: as-Sayyid and al-'Aqib, the two bishops of Najran, and Ka'b ibn al-Ashraf. Ibn Kathir closes the clause with 3:199, among the People of the Book are those who believe in Allah and in what was sent down to you, so the Qur'an itself refuses to treat any community as a single block. The verse describes those who stood against the Prophet ﷺ in his own time and what they did. It licenses nothing against any living person or community, Jewish, Christian or any other.",
            "bn": "মুয়াসসার কয়েকজনের নামও বলে: নাজরানের দুই বিশপ সাইয়িদ ও আকিব, আর কা'ব ইবন আশরাফ। ইবন কাসীর এই অংশ শেষ করেন ৩:১৯৯ দিয়ে: আহলে কিতাবের মধ্যে এমন লোকও আছে, যারা আল্লাহর প্রতি ঈমান আনে, আর তোমাদের প্রতি যা নাযিল হয়েছে তার প্রতিও। ফলে কুরআন নিজেই কোনো সম্প্রদায়কে এক পাল্লায় মাপতে দেয় না। আয়াতটি বর্ণনা দেয় নবী ﷺ-এর নিজের সময়ে যারা তাঁর বিরুদ্ধে দাঁড়িয়েছিল তাদের, আর তারা যা করেছিল তার। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Denying Only a Portion",
          "bn": "অস্বীকার শুধু এক অংশের"
        },
        "p": [
          {
            "en": "The verse does not say that they deny it. It says they deny part of it, ba'dah. Through Ibn Jurayj, Mujahid glosses the word plainly: part of the Qur'an. Ibn Kathir renders the clause as those groups who give the lie to some of what was sent down to you, and as-Sa'di as factions of the disbelievers, turned aside from the truth, who deny part of this Qur'an and do not affirm it.",
            "bn": "আয়াতটি বলে না যে তারা কুরআন অস্বীকার করে। বলে, তারা এর কিছু অংশ অস্বীকার করে: বা'দাহ। ইবন জুরাইজের সূত্রে মুজাহিদ শব্দটির সোজা অর্থ দেন: কুরআনের কিছু অংশ। ইবন কাসীরের ভাষায়, এরা সেই দলগুলো, যারা আপনার প্রতি নাযিল হওয়া বাণীর কিছু অংশকে মিথ্যা বলে। সা'দীর ভাষায়, এরা কাফিরদের সেই দলগুলো, যারা সত্য থেকে সরে গেছে, এই কুরআনের কিছু অংশ অস্বীকার করে আর তাকে সত্য বলে মানে না।"
          },
          {
            "en": "Two commentators explain why only a part. Al-Qurtubi, on his broadest reading, notes that among the enemies of the Muslims were some who acknowledged certain prophets, and some who acknowledged that Allah created the heavens and the earth, so their denial fell on the rest. Al-Baghawi ties the word to the report taken up next. They did not deny the mention of Allah, he says, but they denied the mention of ar-Rahman, and that is why the verse says part.",
            "bn": "শুধু এক অংশ কেন, দুজন তাফসীরকার তার ব্যাখ্যা দেন। কুরতুবী তাঁর সবচেয়ে ব্যাপক ব্যাখ্যায় বলেন, মুসলিমদের শত্রুদের মধ্যে কেউ কেউ কয়েকজন নবীকে মানত। কেউ মানত যে আসমান ও যমীনের স্রষ্টা আল্লাহ। ফলে তাদের অস্বীকার গিয়ে পড়ত বাকি অংশের উপর। বাগাভী শব্দটিকে জুড়ে দেন সেই বর্ণনার সঙ্গে, যার কথা সামনে আসছে। তাঁর মতে, তারা আল্লাহর নাম নেওয়াকে অস্বীকার করত না, অস্বীকার করত আর-রহমান নামের উল্লেখকে। এ কারণেই আয়াতে বলা হয়েছে, কিছু অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name They Would Not Accept",
          "bn": "যে নাম তারা মানতে চায়নি"
        },
        "p": [
          {
            "en": "Al-Qurtubi attributes to most scholars, and al-Baghawi to others, a report that gives the verse a setting. In the earliest revelation, it says, the name ar-Rahman, the Most Merciful, appeared only a little. When 'Abd Allah ibn Salam and his companions accepted Islam, it troubled them that the Qur'an mentioned ar-Rahman so seldom while the Torah mentioned it often. In al-Qurtubi's version they asked the Prophet ﷺ about it, and Allah revealed 17:110: say, call upon Allah or call upon ar-Rahman; whichever you call, to Him belong the best names.",
            "bn": "কুরতুবী একটি বর্ণনাকে অধিকাংশ আলেমের মত বলে উল্লেখ করেন, বাগাভী বলেন 'অন্যরা বলেছেন'। এ বর্ণনা আয়াতটিকে একটা প্রেক্ষাপট দেয়। এতে বলা হয়, একেবারে শুরুর দিকের ওহিতে আর-রহমান, পরম দয়াময়, নামটি এসেছিল অল্পই। আবদুল্লাহ ইবন সালাম (রাঃ) ও তাঁর সঙ্গীরা ইসলাম গ্রহণ করার পর তাঁদের খারাপ লাগল যে তাওরাতে এ নাম বারবার আছে, অথচ কুরআনে এত কম। কুরতুবীর বর্ণনায় তাঁরা নবী ﷺ-কে এ বিষয়ে জিজ্ঞেস করলেন, আর আল্লাহ নাযিল করলেন ১৭:১১০: বলুন, আল্লাহ বলে ডাকো বা রহমান বলে ডাকো, যে নামেই ডাকো, সব সুন্দর নাম তো তাঁরই।"
          },
          {
            "en": "Then, in al-Qurtubi's account, Quraysh said: what is wrong with Muhammad? He used to call to a single god, and today he calls to two, Allah and ar-Rahman. By Allah, we know no Rahman except the Rahman of al-Yamama, meaning Musaylima the Liar. So there came down 21:36, and they, at the mention of ar-Rahman, are disbelievers, and the words they disbelieve in ar-Rahman, which stand in 13:30. The believers of the People of the Book rejoiced at the mention of ar-Rahman, and Allah revealed this verse.",
            "bn": "কুরতুবীর বর্ণনা এরপর এগোয়। কুরাইশরা বলল, মুহাম্মাদের হলো কী? সে তো একটাই ইলাহের দিকে ডাকত, আজ ডাকছে দুই ইলাহের দিকে, আল্লাহ আর রহমান! আল্লাহর কসম, আমরা ইয়ামামার রহমান ছাড়া আর কোনো রহমানকে চিনি না। এ কথায় তারা বোঝাত মিথ্যাবাদী মুসাইলামাকে। তখন নাযিল হলো ২১:৩৬: আর তারা রহমানের উল্লেখকেই অস্বীকার করে। আরও নাযিল হলো সেই কথা, তারা রহমানকে অস্বীকার করে, যা আছে ১৩:৩০-এ। আর আহলে কিতাবের মুমিনরা রহমানের উল্লেখে খুশি হলেন, তখন আল্লাহ এই আয়াত নাযিল করলেন।"
          },
          {
            "en": "Al-Baghawi's version differs in two details. The believers' gladness comes when Allah repeats the name in the Qur'an, and the remark about the Rahman of al-Yamama is made at the writing of a peace document, taken up next. Neither gives it a chain or a grading, and the other fetched commentaries on 13:36 omit it. Whether a verse of this surah can concern Ibn Salam, who by Ibn Kathir's account at 13:43 accepted Islam in Madina, is debated there; no fetched commentary on this verse raises it.",
            "bn": "বাগাভীর বর্ণনায় দুটি জায়গায় পার্থক্য আছে। মুমিনদের আনন্দ আসে তখন, যখন আল্লাহ কুরআনে নামটি বারবার আনেন। আর ইয়ামামার রহমান নিয়ে মন্তব্যটা হয় একটা সন্ধিপত্র লেখার সময়, যার কথা সামনে আসছে। দুই তাফসীরকারের কেউই বর্ণনাটির সনদ বা মান উল্লেখ করেননি, আর ১৩:৩৬-এর অন্য যেসব তাফসীর আনা হয়েছে, সেগুলোতে এর উল্লেখ নেই। ১৩:৪৩-এর আলোচনায় ইবন কাসীর জানান, ইবন সালাম ইসলাম গ্রহণ করেছিলেন মদিনায়। তাহলে এ সূরার কোনো আয়াত তাঁকে নিয়ে হতে পারে কি না, সে বিতর্ক সেখানেই। এ আয়াতের আনা তাফসীরগুলোর কোনোটিতে প্রশ্নটি ওঠেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Treaty's Opening Words",
          "bn": "সন্ধিপত্রের শুরুর কথা"
        },
        "p": [
          {
            "en": "Al-Baghawi makes the factions here the polytheists of Makka, at the moment the Prophet ﷺ wrote bismillah ar-Rahman ar-Rahim in the peace document and they said they knew no Rahman but al-Yamama's. Such a treaty scene is in Sahih Muslim (1784), given here whole. Anas reports that Quraysh made peace with the Prophet ﷺ, and among them was Suhayl ibn 'Amr. The Prophet ﷺ said to 'Ali: write, In the name of Allah, the Most Merciful, the Ever-Merciful.",
            "bn": "বাগাভীর মতে এখানে দলগুলো মানে মক্কার মুশরিকরা, সেই মুহূর্তে যখন নবী ﷺ সন্ধিপত্রে বিসমিল্লাহির রহমানির রহীম লেখালেন, আর তারা বলল, ইয়ামামার রহমান ছাড়া আর কোনো রহমানকে তারা চেনে না। এমন এক সন্ধির দৃশ্য আছে সহীহ মুসলিমে (১৭৮৪), এখানে তা পুরোটা দেওয়া হলো। আনাস (রাঃ) বর্ণনা করেন, কুরাইশরা নবী ﷺ-এর সঙ্গে সন্ধি করল, তাদের মধ্যে ছিল সুহাইল ইবন আমর। নবী ﷺ আলী (রাঃ)-কে বললেন: লেখো, বিসমিল্লাহির রহমানির রহীম, পরম দয়াময়, পরম দয়ালু আল্লাহর নামে।"
          },
          {
            "en": "Suhayl said: as for bismillah, we do not know what bismillah ar-Rahman ar-Rahim is; write what we know, bismika Allahumma, in Your name, O Allah. He said: write, from Muhammad, the Messenger of Allah. They said: had we known that you were the Messenger of Allah, we would have followed you; write your name and your father's name. The Prophet ﷺ said: write, from Muhammad ibn 'Abd Allah. They made it a condition on the Prophet ﷺ that whoever of you comes to us, we will not return him to you, and whoever of us comes to you, you will return him to us.",
            "bn": "সুহাইল বলল: বিসমিল্লাহর কথা যদি বলো, বিসমিল্লাহির রহমানির রহীম কী, আমরা জানি না। আমরা যা জানি তা-ই লেখো: বিসমিকা আল্লাহুম্মা, হে আল্লাহ, তোমার নামে। তিনি বললেন: লেখো, আল্লাহর রাসূল মুহাম্মাদের পক্ষ থেকে। তারা বলল: আমরা যদি জানতাম তুমি আল্লাহর রাসূল, তাহলে তো তোমার অনুসরণই করতাম। তোমার নাম আর তোমার বাবার নাম লেখো। নবী ﷺ বললেন: লেখো, মুহাম্মাদ ইবন আবদুল্লাহর পক্ষ থেকে। তারা নবী ﷺ-এর উপর শর্ত দিল: তোমাদের কেউ আমাদের কাছে এলে আমরা তাকে ফেরত দেব না, আর আমাদের কেউ তোমাদের কাছে গেলে তোমরা তাকে আমাদের কাছে ফেরত দেবে।"
          },
          {
            "en": "They said: Messenger of Allah, shall we write this? He said: yes; whoever of us goes to them, Allah has sent him far away, and whoever of them comes to us, Allah will make for him a relief and a way out. The narration is in Muslim's Sahih. It concerns the treaty, not this verse, and its wording has no remark about al-Yamama; that remark and the tie to 13:36 rest on al-Baghawi's report alone. None of the fetched commentaries attaches a hadith to this verse itself.",
            "bn": "তাঁরা বললেন: হে আল্লাহর রাসূল, আমরা কি এটা লিখব? তিনি বললেন: হ্যাঁ। আমাদের মধ্য থেকে যে তাদের কাছে চলে যায়, আল্লাহ তাকে দূরে সরিয়ে দিয়েছেন। আর তাদের মধ্য থেকে যে আমাদের কাছে আসে, আল্লাহ তার জন্য স্বস্তি ও বেরোনোর পথ করে দেবেন। বর্ণনাটি সহীহ মুসলিমে আছে। এর বিষয় সন্ধি, এই আয়াত নয়। এর ভাষ্যে ইয়ামামা নিয়ে কোনো মন্তব্যও নেই। সেই মন্তব্য আর ১৩:৩৬-এর সঙ্গে এর যোগ, দুটোই শুধু বাগাভীর বর্ণনার উপর দাঁড়িয়ে। আনা তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Commanded, Calling, Coming Back",
          "bn": "আদেশ, আহ্বান, ফিরে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari spells out the reply: say to them, O people, I have been commanded to worship Allah alone, not anything besides Him, and not to give Him a partner in my worship by serving gods and idols with Him; rather, I make the religion sincerely His, inclining to the truth and submitting. Ibn Kathir adds: I was sent with the worship of Allah alone, with no partner, just as the prophets before me were sent.",
            "bn": "তাবারী জবাবটি খুলে বলেন: তাদের বলুন, হে লোকসকল, আমাকে আদেশ করা হয়েছে শুধু আল্লাহর ইবাদত করতে, তিনি ছাড়া আর কারও নয়। ইবাদতে তাঁর সঙ্গে কাউকে শরিক না করতে, তাঁর পাশাপাশি দেব-দেবী আর মূর্তির পূজা না করতে। বরং দ্বীনকে খাঁটিভাবে তাঁর জন্য রাখতে, সত্যের দিকে একনিষ্ঠ আর অনুগত হয়ে। ইবন কাসীর যোগ করেন: আমাকে পাঠানো হয়েছে শরিকহীন এক আল্লাহর ইবাদত নিয়ে, ঠিক যেমন আমার আগের নবীদের পাঠানো হয়েছিল।"
          },
          {
            "en": "Al-Qurtubi notes the reading. The body of reciters read wa la ushrika in the subjunctive, joined to a'buda; Abu Khalid read it in the indicative, as a fresh statement. He glosses the meaning as singling Him out for worship and disowning those who associate partners with Him, and those who say that al-Masih or 'Uzayr is the son of Allah. Ilayhi ad'u: to His path I call people, says Ibn Kathir; to obeying Him and worshipping Him sincerely, says at-Tabari.",
            "bn": "কুরতুবী কিরাআতের কথা বলেন। অধিকাংশ কারী ওয়া লা উশরিকা পড়েন যবর দিয়ে, আগের আ'বুদা শব্দের সঙ্গে যুক্ত করে। আবু খালিদ পড়েন পেশ দিয়ে, নতুন এক বক্তব্য হিসেবে। অর্থ হিসেবে তিনি বলেন, ইবাদতে শুধু তাঁকেই একক রাখা, আর যারা তাঁর সঙ্গে শরিক করে, যারা বলে মাসীহ বা উযাইর আল্লাহর পুত্র, তাদের থেকে নিজেকে মুক্ত ঘোষণা করা। ইলাইহি আদউ: ইবন কাসীরের মতে, আমি মানুষকে তাঁর পথের দিকে ডাকি। তাবারীর মতে, তাঁর আনুগত্য আর খাঁটি ইবাদতের দিকে ডাকি।"
          },
          {
            "en": "Wa ilayhi ma'ab. At-Tabari explains ma'ab as a noun on the pattern maf'al from aba, ya'ubu, to come back: to Him is my destination. Qatada widens it: to Him is the return of every servant. Al-Qurtubi reads it as I turn back to Him in all my affairs, and as-Sa'di as the return at which He will reward me for my call to His religion and for doing what I was commanded. The surah has heard this cadence before: 13:30 ends, upon Him I rely, and to Him is my turning.",
            "bn": "ওয়া ইলাইহি মাআব। তাবারী বলেন, মাআব শব্দটি মাফআল ওজনে গঠিত, আ-বা ইয়াউবু থেকে, যার অর্থ ফিরে আসা: আমার গন্তব্য তাঁরই কাছে। কাতাদা তাঁর বর্ণনায় একে আরও ব্যাপক করেন: প্রত্যেক বান্দার ফেরা তাঁরই কাছে। কুরতুবীর ব্যাখ্যায়, আমার সব ব্যাপারে আমি তাঁরই দিকে ফিরি। সা'দীর ব্যাখ্যায়, এমন ফেরা, যেখানে তাঁর দ্বীনের দিকে আমার দাওয়াত আর আদেশ পালনের প্রতিদান তিনি আমাকে দেবেন। এ সুর সূরাটিতে আগেও শোনা গেছে। ১৩:৩০ শেষ হয়েছে এ কথায়: তাঁরই উপর আমি ভরসা করি, তাঁরই কাছে আমার প্রত্যাবর্তন।"
          }
        ]
      }
    ]
  },
  "13:38": {
    "sections": [
      {
        "h": {
          "en": "Two Complaints, One Reply",
          "bn": "দুই অভিযোগ, এক জবাব"
        },
        "p": [
          {
            "en": "The surah is answering a run of objections. In 13:27 the deniers asked why no sign had been sent down to him from his Lord; 13:31 answered their demand for moving mountains; 13:36 and 13:37 told the Prophet ﷺ to hold to the knowledge that had come to him and not follow their inclinations. Now 21 Arabic words take up two more complaints. One concerns his household, the other his signs, and the verse closes with a principle that covers both: li-kulli ajalin kitab.",
            "bn": "সূরাটি এখানে একের পর এক আপত্তির জবাব দিচ্ছে। ১৩:২৭ আয়াতে অস্বীকারকারীরা প্রশ্ন তুলেছিল, তাঁর রবের কাছ থেকে তাঁর উপর কোনো নিদর্শন কেন নাজিল হয়নি। ১৩:৩১ আয়াত জবাব দিয়েছে পাহাড় সরানোর দাবির। ১৩:৩৬ ও ১৩:৩৭ আয়াত নবী ﷺ-কে বলেছে, যে জ্ঞান তাঁর কাছে এসেছে তা আঁকড়ে থাকতে, ওদের খেয়ালখুশির পেছনে না চলতে। এবার আরবি ২১টি শব্দে আরও দুটি অভিযোগের জবাব। একটি তাঁর সংসার নিয়ে, অন্যটি নিদর্শন নিয়ে। আর আয়াতের শেষে এমন এক মূলনীতি, যা দুটোর বেলাতেই খাটে: লিকুল্লি আজালিন কিতাব।"
          },
          {
            "en": "As-Sa'di reads the opening as reassurance: you are not the first messenger sent to people, that they should find your message strange. The Muyassar lays the verse out as two replies to two sayings. If they ask what is the matter with you, Messenger, that you marry women, then We sent messengers before you from among humankind and gave them wives and offspring. If they say that were he a messenger he would bring the miracles they asked for, then no messenger has it in his power to bring what his people want except by Allah's permission.",
            "bn": "সা'দী শুরুর কথাটিকে সান্ত্বনা হিসেবে পড়েন। আপনি মানুষের কাছে পাঠানো প্রথম রাসূল নন যে আপনার রিসালাত তাদের কাছে অদ্ভুত ঠেকবে। মুয়াসসার আয়াতটিকে সাজায় দুটি কথার দুটি জবাব হিসেবে। তারা যদি বলে, হে রাসূল, আপনার কী হলো যে নারীদের বিয়ে করেন? তবে জবাব: আপনার আগেও আমি মানুষের মধ্য থেকে রাসূল পাঠিয়েছি, তাদের স্ত্রী ও সন্তান দিয়েছি। আর তারা যদি বলে, সে রাসূল হলে আমাদের চাওয়া মুজিযা নিয়ে আসত, তবে জবাব: আল্লাহর অনুমতি ছাড়া কওমের চাওয়া জিনিস এনে দেওয়ার সাধ্য কোনো রাসূলের নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Talk About His Marriages",
          "bn": "তাঁর বিয়ে নিয়ে কানাকানি"
        },
        "p": [
          {
            "en": "Who raised the first complaint? The commentators who give an occasion do not agree. Al-Baghawi says it is reported that the Jews, and it is also said the idolaters, remarked that this man had no concern except women, and that Allah then revealed the verse. Al-Qurtubi gives the report with it is said and names only the Jews: they faulted the Prophet ﷺ over his wives, saying that were he a prophet, prophethood would have kept him too busy for women. In his account the verse reminded them of Dawud and Sulayman (AS).",
            "bn": "প্রথম অভিযোগটা কারা তুলেছিল? যে তাফসীরকারেরা শানে নুযূল দেন, তাঁরা এ নিয়ে একমত নন। বাগাভী বলেন, বর্ণিত আছে যে ইহুদিরা, আবার বলা হয় মুশরিকরা, মন্তব্য করেছিল: এই লোকের নারী ছাড়া আর কোনো চিন্তা নেই। তখন আল্লাহ আয়াতটি নাজিল করেন। কুরতুবী বর্ণনাটি আনেন 'বলা হয়' কথাটি দিয়ে, আর নাম নেন শুধু ইহুদিদের। তাঁর বর্ণনায় তারা নবী ﷺ-এর স্ত্রীদের নিয়ে খোঁটা দিয়ে বলেছিল, সে নবী হলে নবুওয়াতের কাজ তাকে নারীদের থেকে দূরে রাখত। কুরতুবীর মতে আয়াতটি তাদের দাউদ (আঃ) ও সুলাইমান (আঃ)-এর কথা মনে করিয়ে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an places the objection with the idolaters, as one more case of their old assumption that a messenger should be of some kind other than human. At-Tabari and Ibn Kathir give no occasion at all and simply explain the words. The reports are left as the texts word them. Whoever voiced it, the verse answers one objection made in the Prophet's time. It licenses nothing against any community living today, and gives no one a warrant to use it that way.",
            "bn": "মাআরিফুল কুরআন আপত্তিটি মুশরিকদের বলে ধরে। তাদের পুরোনো ধারণা ছিল, রাসূল হবেন মানুষ ছাড়া অন্য কোনো জাতের, আর এ আপত্তি সেই ধারণারই আরেক রূপ। তাবারী ও ইবন কাসীর কোনো শানে নুযূলই আনেন না, শুধু শব্দগুলোর ব্যাখ্যা দেন। বর্ণনাগুলো এখানে মূল গ্রন্থের ভাষাতেই রাখা হলো। কথাটা যে-ই বলে থাকুক, আয়াতটি নবী ﷺ-এর যুগের একটি আপত্তির জবাব। আজকের কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এভাবে একে ব্যবহার করার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Humans Who Walked the Markets",
          "bn": "বাজারে হাঁটা মানুষ"
        },
        "p": [
          {
            "en": "At-Tabari reads the first clause as a statement about kind. We sent messengers before you to nations that have passed, and made them human like you, with wives they married and offspring descended from them. We did not make them angels who neither eat nor drink nor marry, so that the messenger to your people would also have to be an angel. We sent to each people humans like themselves. So the answer is no special pleading for one man; it is the pattern of every messenger.",
            "bn": "তাবারীর কাছে প্রথম বাক্যটি রাসূলদের প্রকৃতি নিয়ে ঘোষণা। আপনার আগে যেসব জাতি গত হয়েছে, তাদের কাছে আমি রাসূল পাঠিয়েছি, আর তাদের বানিয়েছি আপনার মতোই মানুষ। তারা বিয়ে করেছে, তাদের স্ত্রী ছিল, সন্তান ও বংশধর ছিল। তাদের এমন ফেরেশতা বানাইনি, যারা খায় না, পান করে না, বিয়ে করে না। তা হলে তো আপনার কওমের রাসূলকেও ফেরেশতা হতে হতো। প্রত্যেক জাতির কাছে পাঠিয়েছি তাদেরই মতো মানুষ। কাজেই এ জবাব একজনকে বাঁচাতে আলাদা কোনো যুক্তি নয়। প্রত্যেক রাসূলের বেলায় এটাই ছিল নিয়ম।"
          },
          {
            "en": "Ibn Kathir frames it the same way: just as We sent you, Muhammad, as a human messenger, We sent the messengers before you as humans who ate food, walked in the markets, went in to their wives and had children born to them. He cites 18:110, where the last of the messengers is told to say: I am only a human like you, to whom revelation comes. As-Sa'di adds an edge. The enemies fault you for what they know was true of your brothers, the messengers before you, and they do it only out of corrupt aims and desires.",
            "bn": "ইবন কাসীরও একই কাঠামোয় বলেন। হে মুহাম্মাদ, যেমন আপনাকে মানুষ রাসূল করে পাঠিয়েছি, তেমনি আপনার আগের রাসূলদেরও পাঠিয়েছি মানুষ করে। তারা খাবার খেত, বাজারে চলাফেরা করত, স্ত্রীদের কাছে যেত, তাদের সন্তান জন্ম নিত। এরপর তিনি ১৮:১১০ আয়াত আনেন, যেখানে শেষ রাসূলকে বলতে বলা হয়েছে: আমি তো তোমাদের মতোই একজন মানুষ, আমার কাছে ওহি আসে। সা'দী কথাটায় আরেকটু ধার যোগ করেন। শত্রুরা আপনাকে যে বিষয়ে খোঁটা দেয়, তারা ভালো করেই জানে, আপনার ভাইয়েরা, আগের রাসূলরাও ঠিক তেমনই ছিলেন। খোঁটার পেছনে আছে কেবল তাদের অসৎ উদ্দেশ্য আর খেয়ালখুশি।"
          }
        ]
      },
      {
        "h": {
          "en": "Set Apart Only by Revelation",
          "bn": "পার্থক্য শুধু ওহিতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi puts the point in a single clause. We made them humans who take their share of the worldly desires Allah has made lawful; the distinction lies only in revelation. A messenger is not marked out by freedom from appetite, but by what is revealed to him. He then draws a legal lesson. The verse, he says, encourages marriage, urges it, and forbids tabattul, which he defines as abandoning marriage. This is the sunna of the messengers, as the verse states, and the Sunna of the Prophet ﷺ carries the same meaning.",
            "bn": "কুরতুবী কথাটা বলেন এক বাক্যে। আমি তাদের এমন মানুষ বানিয়েছি, যারা দুনিয়ার হালাল চাহিদা থেকে নিজেদের ভাগ নেয়; পার্থক্য কেবল ওহিতে। রাসূলকে আলাদা করে চাহিদাশূন্যতা নয়, আলাদা করে তাঁর কাছে আসা ওহি। এরপর তিনি এখান থেকে একটি বিধান বের করেন। তাঁর মতে আয়াতটি বিয়ের প্রতি উৎসাহ দেয়, তাগিদ দেয়, আর তাবাত্তুল থেকে নিষেধ করে। তাবাত্তুল মানে বিয়ে ছেড়ে দেওয়া। আয়াতই বলছে, এটা রাসূলদের সুন্নাত, আর নবী ﷺ-এর সুন্নাতও একই কথা বলে।"
          },
          {
            "en": "Ma'arif al-Qur'an explains why it had to be so. A messenger is sent as a model for people to follow in deeds and character, and a human can follow only a fellow human. An angel feels no hunger, thirst or desire, and neither sleeps nor tires; told to follow such a model, people would carry more than they could bear. It calls the idea that family life is contrary to prophethood, piety or sainthood plain ignorance, and notes that Allah's way has always been to make His prophets heads of households.",
            "bn": "মাআরিফুল কুরআন ব্যাখ্যা করে, কেন এমনটাই হওয়ার কথা। রাসূলকে পাঠানো হয় আদর্শ হিসেবে, যাতে মানুষ আমল ও আখলাকে তাঁকে অনুসরণ করে। আর মানুষ অনুসরণ করতে পারে কেবল মানুষকেই। ফেরেশতার ক্ষুধা নেই, তৃষ্ণা নেই, কামনা নেই; সে ঘুমায় না, ক্লান্তও হয় না। এমন আদর্শ মানতে বললে মানুষের উপর সাধ্যের বেশি বোঝা চাপত। সংসারী জীবন নবুওয়াত, তাকওয়া বা বুযুর্গির বিরোধী, এ ধারণাকে মাআরিফুল কুরআন সোজা মূর্খতা বলে। সঙ্গে মনে করিয়ে দেয়, আল্লাহর চিরাচরিত রীতিই হলো তাঁর নবীদের সংসারের কর্তা বানানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Men and Their Vows",
          "bn": "তিন ব্যক্তি ও তাদের পণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi attaches a narration to this verse and cites it from Sahih al-Bukhari through Anas. Al-Bukhari records it (5063). Three men came to the houses of the Prophet's wives asking how he worshipped. When they were told, they seemed to think it little, and said that his past and future sins had been forgiven. One resolved to pray through the night forever, another to fast all year without breaking his fast, and the third to keep away from women and never marry. Then the Messenger of Allah ﷺ came to them.",
            "bn": "কুরতুবী এ আয়াতের সঙ্গে আনাস (রাঃ)-এর একটি বর্ণনা জুড়ে দেন, সূত্র হিসেবে দেন সহীহ বুখারী। বুখারী এটি এনেছেন (৫০৬৩)। তিনজন লোক নবী ﷺ-এর স্ত্রীদের ঘরে এসে জানতে চাইল, তিনি কীভাবে ইবাদত করেন। শুনে তাদের কাছে সেটা যেন কম মনে হলো। তারা বলল, তাঁর তো আগের-পরের সব গুনাহ মাফ হয়ে গেছে। একজন পণ করল, সে চিরকাল সারা রাত নামাজ পড়বে। আরেকজন পণ করল, সারা বছর রোজা রাখবে, কখনো ভাঙবে না। তৃতীয়জন পণ করল, নারীদের থেকে দূরে থাকবে, কখনো বিয়ে করবে না। তখন আল্লাহর রাসূল ﷺ তাদের কাছে এলেন।"
          },
          {
            "en": "His words, in al-Bukhari's wording: \"Are you the same people who said so-and-so? By Allah, I am more submissive to Allah and more afraid of Him than you; yet I fast and break my fast, I pray and I sleep, and I also marry women. So he who does not follow my tradition in religion, is not from me (not one of my followers).\" Al-Qurtubi notes that Muslim records it in meaning and calls this wording the clearer. Ibn Kathir, on the same verse, gives a shorter form of the saying and places it in both Sahihs.",
            "bn": "বুখারীর ভাষায় তাঁর কথা: \"তোমরাই কি সেই লোক, যারা এমন এমন কথা বলেছ? আল্লাহর কসম, আমি তোমাদের চেয়ে আল্লাহকে বেশি ভয় করি, তাঁর প্রতি বেশি তাকওয়া রাখি। তবু আমি রোজা রাখি, আবার রোজা ছাড়িও; নামাজ পড়ি, আবার ঘুমাইও; আর নারীদের বিয়েও করি। কাজেই যে আমার সুন্নাত থেকে মুখ ফিরিয়ে নেয়, সে আমার দলভুক্ত নয়।\" কুরতুবী জানান, মুসলিম হাদিসটি এনেছেন অর্থগতভাবে, আর তাঁর মতে বুখারীর এই ভাষ্য বেশি স্পষ্ট। ইবন কাসীরও এ আয়াতের আলোচনায় কথাটির একটি সংক্ষিপ্ত রূপ আনেন এবং বলেন, এটি বুখারী ও মুসলিম দুটোতেই আছে।"
          },
          {
            "en": "The three men were not after anything wrong. They wanted more worship, and they measured it by what they would give up. The reply places devotion somewhere else: the one who fears Allah most among them fasts and eats, prays and sleeps, and marries. Read beside the verse, the hadith makes the same point from inside the Prophet's own house. The ordinary life of a household is not a lesser track running alongside religion, and turning away from it as a principle is turning away from his way.",
            "bn": "তিনজনের কেউ খারাপ কিছু চায়নি। তারা আরও বেশি ইবাদত চেয়েছিল, আর তা মেপেছিল কী কী ছেড়ে দেবে তা দিয়ে। জবাবটি দ্বীনদারির জায়গা দেখিয়ে দেয় অন্যখানে। তাদের মধ্যে যিনি আল্লাহকে সবচেয়ে বেশি ভয় করেন, তিনিই রোজা রাখেন আবার খান, নামাজ পড়েন আবার ঘুমান, বিয়েও করেন। আয়াতের পাশে রেখে পড়লে হাদিসটি একই কথা বলে, তবে নবী ﷺ-এর নিজের ঘরের ভেতর থেকে। সংসারের সাধারণ জীবন দ্বীনের পাশাপাশি চলা কোনো নিচু স্তরের পথ নয়। নীতি হিসেবে তা থেকে মুখ ফিরিয়ে নেওয়া মানে তাঁর পথ থেকেই মুখ ফিরিয়ে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Not His to Summon",
          "bn": "ডাকলেই আসে না"
        },
        "p": [
          {
            "en": "The second clause turns to the other complaint. At-Tabari reads it as a matter of power: no messenger Allah sent could bring his nation a sign, such as mountains set moving, a land carried from its place to another or the dead brought back to life, except by Allah commanding the mountains to move, the land to shift and the dead to live. These are the very demands 13:31 answered. Al-Baghawi says the clause was the reply to Abdullah ibn Abi Umayya, whose terms appear under that verse.",
            "bn": "দ্বিতীয় বাক্যটি অন্য অভিযোগের দিকে ফেরে। তাবারী একে পড়েন সাধ্যের প্রশ্ন হিসেবে। আল্লাহর পাঠানো কোনো রাসূল তাঁর উম্মতের কাছে নিদর্শন আনতে পারেন না, যেমন পাহাড় চালিয়ে দেওয়া, এক জনপদকে এক জায়গা থেকে আরেক জায়গায় সরিয়ে নেওয়া, মৃতকে জীবিত করা। তা হয় কেবল তখনই, যখন আল্লাহ পাহাড়কে চলতে, জমিনকে সরতে আর মৃতকে বেঁচে উঠতে হুকুম দেন। ঠিক এই দাবিগুলোরই জবাব দিয়েছিল ১৩:৩১ আয়াত। বাগাভী বলেন, এ বাক্যটি আব্দুল্লাহ ইবন আবী উমাইয়ার জবাব। তার শর্তগুলো আছে ওই আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Kathir reads it the same way: no messenger brought his people a wonder unless he was given leave for it, because the matter was never his but Allah's, who does what He wills and decides what He wants. Al-Qurtubi notes the grammar. The wording has the form of a prohibition, it was not for a messenger, yet its meaning is a plain negation, since no one is forbidden what he has no power to do. As-Sa'di adds the question of timing: Allah permits a sign only at the time He has measured and decreed for it.",
            "bn": "ইবন কাসীরও একইভাবে পড়েন। অনুমতি না পেলে কোনো রাসূল তাঁর কওমের কাছে অলৌকিক কিছু আনেননি। কারণ বিষয়টা কখনো তাঁর হাতে ছিল না, ছিল আল্লাহর হাতে। তিনি যা ইচ্ছা করেন, যা চান ফয়সালা দেন। কুরতুবী ব্যাকরণের দিকটা দেখান। 'রাসূলের জন্য এমন ছিল না' কথাটা দেখতে নিষেধের মতো, কিন্তু আসল অর্থ সোজা: রাসূল তা পারেন না। কারণ যে কাজের সাধ্যই কারও নেই, তা থেকে তাকে নিষেধ করার প্রশ্ন ওঠে না। সা'দী যোগ করেন সময়ের প্রসঙ্গ। আল্লাহ কোনো নিদর্শনের অনুমতি দেন কেবল সেই সময়ে, যা তিনি তার জন্য মেপে ঠিক করে রেখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an points out that aya means both a verse of scripture and a miracle, and reports commentators on each side without naming them. On the first reading, no prophet may place a verse in his Book on his own, which answers the demand of 10:15 to bring a different Qur'an or change it. On the second, no prophet may show a miracle when and as he chooses. Citing Ruh al-Ma'ani, it says both meanings can be held at once.",
            "bn": "মাআরিফুল কুরআন মনে করিয়ে দেয়, আয়াত শব্দের অর্থ কিতাবের আয়াতও, মুজিযাও। দুই অর্থেই তাফসীরকারদের ব্যাখ্যা আছে, তবে মাআরিফুল কুরআন তাঁদের নাম উল্লেখ করে না। প্রথম অর্থে, কোনো নবী নিজের ইচ্ছায় তাঁর কিতাবে একটি আয়াতও ঢোকাতে পারেন না। এতে ১০:১৫ আয়াতের দাবির জবাব মেলে, যেখানে তারা অন্য কুরআন আনতে বা এটাকে বদলে দিতে বলেছিল। দ্বিতীয় অর্থে, কোনো নবী নিজের পছন্দমতো সময়ে, পছন্দমতো মুজিযা দেখাতে পারেন না। শেষে রূহুল মাআনীর বরাত দিয়ে বলে, দুটো অর্থই একসঙ্গে নেওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Term and Its Writing",
          "bn": "মেয়াদ ও তার লিখন"
        },
        "p": [
          {
            "en": "The verse ends with three words: li-kulli ajalin kitab. The first reading takes them in their order: for every term there is a writing. At-Tabari explains it as every term of a matter Allah has decreed having a writing He has written, which is with Him. Al-Qurtubi gives the same sense from al-Hasan: for every matter Allah has decreed there is a book with Allah. Ibn Kathir reads it as a written record for every appointed span, since everything with Him is by measure, and cites 22:70: that is in a Book; that is easy for Allah.",
            "bn": "আয়াত শেষ হয় তিনটি শব্দে: লিকুল্লি আজালিন কিতাব। প্রথম ব্যাখ্যা শব্দগুলোকে তাদের ক্রমেই নেয়: প্রতিটি মেয়াদের জন্য আছে একটি লিখন। তাবারীর ব্যাখ্যায়, আল্লাহ যে বিষয়ের ফয়সালা করেছেন তার প্রতিটি মেয়াদের জন্য তাঁর লেখা একটি লিপি আছে, আর তা তাঁর কাছেই। কুরতুবী একই অর্থ আনেন হাসান বসরীর সূত্রে: আল্লাহ যে বিষয়েরই ফয়সালা করেছেন, তার একটি লিপি আল্লাহর কাছে আছে। ইবন কাসীর পড়েন এভাবে: প্রতিটি নির্ধারিত সময়ের জন্য লিখিত দলিল আছে, কারণ তাঁর কাছে সবকিছুই পরিমাপমতো। প্রমাণে তিনি ২২:৭০ আয়াত আনেন: এসবই একটি কিতাবে আছে, আর তা আল্লাহর জন্য সহজ।"
          },
          {
            "en": "The second reading turns the words around: for every writing there is a term. At-Tabari reports it, through Juwaybir, from ad-Dahhak: every book that comes down from heaven has a term. Ibn Kathir gives ad-Dahhak's view in the same sense. Al-Qurtubi calls it a case of reversed word order and attributes it to al-Farra' and ad-Dahhak, comparing 6:67: for every tidings there is a set time. Al-Baghawi lists it with it is said, as each revealed book having its own time to come down. On ad-Dahhak's view the words lead straight into 13:39, where Allah erases what He wills and confirms.",
            "bn": "দ্বিতীয় ব্যাখ্যা শব্দ দুটোর জায়গা উল্টে দেয়: প্রতিটি লিখনের জন্য আছে একটি মেয়াদ। তাবারী এটি জুওয়াইবিরের সূত্রে দাহহাক থেকে বর্ণনা করেন: আসমান থেকে নাজিল হওয়া প্রতিটি কিতাবের একটি মেয়াদ আছে। ইবন কাসীরও দাহহাকের মত একই অর্থে আনেন। কুরতুবী একে শব্দের আগে-পরে হওয়ার দৃষ্টান্ত বলেন, আর মতটি ফাররা ও দাহহাকের বলে উল্লেখ করেন। তুলনায় আনেন ৬:৬৭ আয়াত: প্রতিটি সংবাদের একটি নির্দিষ্ট সময় আছে। বাগাভী 'বলা হয়' দিয়ে মতটি উল্লেখ করেন: নাজিল হওয়া প্রতিটি কিতাবের নাজিলের নিজস্ব সময় আছে। দাহহাকের মত ধরলে কথাটা সরাসরি ১৩:৩৯ আয়াতে গিয়ে মেলে, যেখানে আল্লাহ যা চান মুছে দেন, যা চান বহাল রাখেন।"
          },
          {
            "en": "At-Tabari gives the first reading as his own explanation, then shows how the second can stand. On ad-Dahhak's view, he says, the phrase is like 50:19, the stupor of death came with the truth, which Abu Bakr, in his report, read as the stupor of the truth came with death, since each brings the other: so the term has a writing and the writing has a term. As-Sa'di and the Muyassar draw the practical end: nothing comes before its time or after it. Their hurrying for signs or punishment, as-Sa'di says, does not make Allah bring forward what He has written to defer.",
            "bn": "তাবারী প্রথম ব্যাখ্যাটিকেই নিজের মত হিসেবে দেন, তারপর দেখান দ্বিতীয়টিও কীভাবে দাঁড়াতে পারে। তাঁর মতে দাহহাকের ব্যাখ্যায় বাক্যটি ৫০:১৯ আয়াতের মতো: মৃত্যুযন্ত্রণা সত্য নিয়ে এল। তাবারীর বর্ণনায় আবু বকর এটি পড়তেন এভাবে: সত্যের যন্ত্রণা মৃত্যু নিয়ে এল। কারণ একটি অন্যটিকে নিয়ে আসে। তেমনি মেয়াদের জন্য লিখন আছে, লিখনের জন্যও মেয়াদ আছে। সা'দী ও মুয়াসসার এ থেকে বাস্তব শিক্ষাটা বের করেন: কিছুই তার সময়ের আগে আসে না, পরেও না। সা'দী বলেন, নিদর্শন বা আযাব চেয়ে তারা যতই তাড়াহুড়া করুক, আল্লাহ যা পরে ঘটবে বলে লিখে রেখেছেন, তা এগিয়ে আনবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Homes, Hours and Patience",
          "bn": "সংসার, সময় আর সবর"
        },
        "p": [
          {
            "en": "The verse leaves the reader with two corrections. The first concerns where nearness to Allah is found. Guidance reached people through men who married, raised children, ate and slept, and the man who feared Allah most said so plainly to three men who hoped to outdo him by giving those things up. Whoever treats home and family as a distraction from religion holds the very picture the objectors held. The kitchen, the sickbed and the walk to a child's school are places where the Sunna is lived, not breaks from it.",
            "bn": "আয়াতটি পাঠকের দুটি ভুল শুধরে দেয়। প্রথমটি আল্লাহর নৈকট্য কোথায় পাওয়া যায় তা নিয়ে। হিদায়াত মানুষের কাছে এসেছে এমন মানুষদের হাত ধরে, যাঁরা বিয়ে করেছেন, সন্তান মানুষ করেছেন, খেয়েছেন, ঘুমিয়েছেন। আর যিনি আল্লাহকে সবচেয়ে বেশি ভয় করতেন, তিনি সে কথা স্পষ্ট বলে দিয়েছিলেন সেই তিনজনকে, যারা এসব ছেড়ে তাঁকে ছাড়িয়ে যেতে চেয়েছিল। যে ঘর-সংসারকে দ্বীনের পথে বাধা ভাবে, তার মনের ছবিটা আসলে আপত্তিকারীদের ছবিই। রান্নাঘর, রোগীর শিয়র, সন্তানকে স্কুলে পৌঁছে দেওয়ার পথ: এগুলো সুন্নাত থেকে ছুটি নয়, এখানেই সুন্নাত মেনে জীবন চলে।"
          },
          {
            "en": "The second concerns time. No messenger could produce a sign when his people demanded it, and every term has its writing. Few of us demand mountains, but we set our own deadlines: this prayer answered by this month, this hardship lifted by that date, or else we decide that nothing is coming. The verse asks for a humbler stance. Keep doing what you have been told, ask Allah as He taught you to ask, and leave the hour of the answer where it is written, with the One who neither hurries it nor holds it back.",
            "bn": "দ্বিতীয়টি সময় নিয়ে। কওম দাবি করলেই কোনো রাসূল নিদর্শন হাজির করতে পারেননি, আর প্রতিটি মেয়াদের একটা লিখন আছে। আমাদের মধ্যে খুব কম মানুষই পাহাড় সরানোর দাবি তোলে। কিন্তু আমরা নিজেদের মতো সময় বেঁধে দিই। এই মাসের মধ্যে দোয়া কবুল হতে হবে, অমুক তারিখের মধ্যে বিপদ কাটতে হবে, নইলে ধরে নিই কিছুই আসবে না। আয়াত আমাদের কাছে আরেকটু বিনয় চায়। যা করতে বলা হয়েছে তা করে যান, আল্লাহ যেভাবে চাইতে শিখিয়েছেন সেভাবে চান। আর জবাব কখন আসবে, সেটা রেখে দিন যেখানে লেখা আছে: তাঁর কাছে, যিনি তা সময়ের আগে আনেন না, পিছিয়েও রাখেন না।"
          }
        ]
      }
    ]
  },
  "13:39": {
    "sections": [
      {
        "h": {
          "en": "An Answer About Who Decides",
          "bn": "ফয়সালা কার, সেই জবাব"
        },
        "p": [
          {
            "en": "Yamhu Allahu ma yasha'u wa yuthbit, wa 'indahu umm al-kitab: Allah erases what He wills and confirms, and with Him is the Mother of the Book. The verse has eight Arabic words, and it follows directly on a line about time. 13:38 told those who wanted signs on demand that no messenger could bring one except by Allah's permission, and that every term has its writing. Now the subject is the writing itself: what is wiped out, what stands, and where its source lies.",
            "bn": "ইয়ামহুল্লাহু মা ইয়াশাউ ওয়া ইউসবিত, ওয়া ইনদাহু উম্মুল কিতাব: আল্লাহ যা চান মুছে দেন, যা চান বহাল রাখেন, আর উম্মুল কিতাব তাঁরই কাছে। আরবিতে শব্দ মাত্র আটটি। ঠিক আগের কথাটা ছিল সময় নিয়ে। যারা ইচ্ছেমতো নিদর্শন চাইত, ১৩:৩৮ আয়াত তাদের বলেছিল, আল্লাহর অনুমতি ছাড়া কোনো রাসূল নিদর্শন আনতে পারেন না, আর প্রতিটি মেয়াদের একটা লিখন আছে। এবার কথা সেই লিখন নিয়েই: তাতে কী মুছে যায়, কী থেকে যায়, আর তার উৎস কোথায়।"
          },
          {
            "en": "At-Tabari and Ibn Kathir both record from Mujahid how the words were first heard. When the line about signs and permission came down, Quraysh said: we do not see, Muhammad, that you have power over anything, and the matter is already finished. This verse then came as a warning to them: if We will, We bring about for him what We will of Our command, and every Ramadan We erase and confirm what We will of people's provisions and misfortunes. It is given as Mujahid's own word, with no chain going back to the Prophet ﷺ.",
            "bn": "কথাটা প্রথমে কোন পরিবেশে এসেছিল, মুজাহিদের সূত্রে তাবারী ও ইবন কাসীর দুজনেই তা লিখেছেন। নিদর্শন আর অনুমতির কথাটা নাযিল হলে কুরাইশ বলল: মুহাম্মদ, আমরা তো দেখছি তোমার হাতে কিছুই নেই, সব ফয়সালা আগেই হয়ে গেছে। তখন তাদের সতর্ক করতে এ আয়াত এল: আমরা চাইলে তার জন্য আমাদের হুকুম থেকে যা চাই ঘটাই। আর প্রতি রমজানে মানুষের রিযিক ও বিপদ থেকে যা চাই মুছি, যা চাই বহাল রাখি। কথাটা মুজাহিদের নিজের বলেই বর্ণিত, নবী ﷺ পর্যন্ত এর কোনো সনদ দেওয়া হয়নি।"
          },
          {
            "en": "The first verb belongs to writing. Al-Qurtubi explains mahawtu al-kitab as: I removed its trace. He takes the verse to mean that Allah erases from that book what He wills by bringing it upon its people, and confirms what He wills by deferring it to its time. The second verb is recited two ways, light yuthbitu and doubled yuthabbitu, as al-Baghawi notes, and at-Tabari says the two are close in meaning. Where the commentators part is over what is being erased.",
            "bn": "প্রথম ক্রিয়াটি লেখালেখির জগতের। কুরতুবী মাহাওতুল কিতাব কথাটার অর্থ করেন: লেখার চিহ্ন তুলে ফেললাম। তাঁর ব্যাখ্যায়, আল্লাহ সেই লিখন থেকে যা চান তা মানুষের উপর ঘটিয়ে দিয়ে মুছে ফেলেন, আর যা চান তা তার সময় পর্যন্ত পিছিয়ে বহাল রাখেন। দ্বিতীয় ক্রিয়াটির দুই কিরাআত আছে, হালকা ইউসবিতু আর জোর দিয়ে ইউসাব্বিতু। বাগাভী তা জানান, আর তাবারী বলেন দুটোর অর্থ কাছাকাছি। তাফসীরকারদের মতভেদ অন্য জায়গায়: মুছে দেওয়া হয় কী?"
          }
        ]
      },
      {
        "h": {
          "en": "Four Matters Held Back",
          "bn": "চারটি বিষয় বাদে"
        },
        "p": [
          {
            "en": "The first view sets limits. At-Tabari reports from Ibn 'Abbas (RA), through Sa'id ibn Jubayr, that Allah erases what He wills and confirms, except misery and happiness, life and death. Another wording says everything except happiness and misery, for those two are finished. Mujahid names the same four and says they do not change. The lists vary even under one name: al-Baghawi has Ibn 'Abbas leave out provision, lifespan, happiness and misery, and al-Qurtubi's version adds a person's creation and character.",
            "bn": "প্রথম মত একটা সীমা টেনে দেয়। সাঈদ ইবন জুবাইরের সূত্রে তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আল্লাহ যা চান মুছে দেন আর বহাল রাখেন, শুধু দুর্ভাগ্য ও সৌভাগ্য, জীবন ও মৃত্যু বাদে। আরেক বর্ণনায় আছে, সৌভাগ্য আর দুর্ভাগ্য বাদে সবকিছু, কারণ এ দুটির ফয়সালা হয়ে গেছে। মুজাহিদও এই চারটির নাম নেন, বলেন এগুলো বদলায় না। একই নামের অধীনেও তালিকা কিন্তু এক থাকে না। বাগাভীর বর্ণনায় ইবন আব্বাস বাদ রাখেন রিযিক, আয়ু, সৌভাগ্য আর দুর্ভাগ্য। কুরতুবীর বর্ণনায় তার সঙ্গে যোগ হয় মানুষের গড়ন আর স্বভাব।"
          },
          {
            "en": "Al-Qurtubi also relays a short report raised to the Prophet ﷺ, from Ibn 'Umar, on this same question, with no grading and one condition: such a matter is not reached by opinion, so if the report is sound it must be held to, and if not, the verse stays general. Al-Baghawi places beside this view the hadith of Hudhayfa ibn Asid on what an angel writes for a child in the womb, which Muslim records (2644). Both are only mentioned here.",
            "bn": "এ প্রশ্নেই কুরতুবী ইবন উমারের সূত্রে নবী ﷺ-এর দিকে সম্পৃক্ত একটি ছোট বর্ণনাও আনেন। তার কোনো মান তিনি জানান না, বরং একটা শর্ত জুড়ে দেন: এমন বিষয় নিজের মতামত দিয়ে জানা যায় না। বর্ণনাটি সহীহ হলে তা মানতেই হবে, আর না হলে আয়াতের অর্থ সাধারণই থাকবে। বাগাভী এ মতের পাশে রাখেন হুযায়ফা ইবন আসীদের হাদীস, মায়ের পেটে শিশুর জন্য ফেরেশতা কী লেখেন তা নিয়ে, যা মুসলিম বর্ণনা করেছেন (২৬৪৪)। এখানে দুটিরই শুধু উল্লেখ রইল।"
          },
          {
            "en": "A second view, which 'Ikrima relays from Ibn 'Abbas, draws the line between two records rather than two lists of things. There is one book from which Allah erases what He wills and confirms, and there is the Mother of the Book, from which, in al-Baghawi's wording, nothing is changed. So two different answers reach us under the name of one Companion, and at-Tabari records both.",
            "bn": "দ্বিতীয় মতটি ইকরিমা বর্ণনা করেন ইবন আব্বাস থেকেই। এখানে সীমারেখা দুই তালিকার মধ্যে নয়, দুই লিখনের মধ্যে। এক কিতাব থেকে আল্লাহ যা চান মুছে দেন, যা চান বহাল রাখেন। আর আছে উম্মুল কিতাব, বাগাভীর ভাষায় যার কিছুই বদলানো হয় না। অর্থাৎ একজন সাহাবীর নামেই দুটি আলাদা উত্তর আমাদের কাছে পৌঁছেছে, আর তাবারী দুটোই লিখে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "In Tears Around the House",
          "bn": "কাবার চারপাশে কান্নাভেজা দোয়া"
        },
        "p": [
          {
            "en": "Others left nothing out. At-Tabari heads their view plainly: He erases all that He wills and confirms all that He wants. Much of what he brings for it is prayer. Abu 'Uthman an-Nahdi reports that 'Umar ibn al-Khattab (RA) said, while circling the House and weeping: \"O Allah, if You have written against me misery or a sin, then erase it, for You erase what You will and confirm, and with You is the Mother of the Book, so make it happiness and forgiveness\" (our translation).",
            "bn": "অন্যরা কিছুই বাদ রাখেননি। তাবারী তাঁদের মতের শিরোনাম দেন সোজা কথায়: তিনি যা চান সবই মুছে দেন, যা ইচ্ছা করেন সবই বহাল রাখেন। এর পক্ষে তিনি যা আনেন, তার অনেকটাই দোয়া। আবু উসমান নাহদী বর্ণনা করেন, উমার ইবনুল খাত্তাব (রাঃ) কাঁদতে কাঁদতে বাইতুল্লাহ তাওয়াফ করছিলেন আর বলছিলেন: \"হে আল্লাহ, আপনি যদি আমার উপর কোনো দুর্ভাগ্য বা গুনাহ লিখে থাকেন, তবে তা মুছে দিন। আপনি তো যা চান মুছে দেন আর বহাল রাখেন, আর উম্মুল কিতাব আপনারই কাছে। তাই একে সৌভাগ্য আর মাগফিরাত করে দিন\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "He hands the verse's own words back to Allah as the ground of his request. Al-Qurtubi gives a version with both halves: if You wrote me among the people of happiness, confirm me there, and if among the people of misery and sin, erase me and confirm me among the people of happiness and forgiveness. He relates a like prayer from Ibn Mas'ud (RA), and says Abu Wa'il used to pray in these terms often. Al-Baghawi reports from 'Umar and Ibn Mas'ud that He erases happiness and misery as well, and provision and lifespan.",
            "bn": "আয়াতের কথাগুলোই তিনি আল্লাহর সামনে তুলে ধরেন, আর তার ভরসায় নিজের চাওয়াটা চান। কুরতুবীর বর্ণনায় দোয়াটির দুটি দিকই আছে: আমাকে সৌভাগ্যবানদের মধ্যে লিখে থাকলে সেখানেই বহাল রাখুন, আর দুর্ভাগা ও গুনাহগারদের মধ্যে লিখে থাকলে সেখান থেকে মুছে সৌভাগ্য ও মাগফিরাতের অধিকারীদের মধ্যে বহাল করুন। ইবন মাসউদ (রাঃ) থেকেও তিনি এমন দোয়া আনেন, আর বলেন আবু ওয়াইল প্রায়ই এভাবে দোয়া করতেন। বাগাভী উমার ও ইবন মাসউদ থেকে বর্ণনা করেন, আল্লাহ সৌভাগ্য-দুর্ভাগ্যও মুছে দেন, রিযিক আর আয়ুও।"
          },
          {
            "en": "Al-Qurtubi calls this general sense the more apparent one, while at-Tabari goes on to prefer another reading. The reflection on 44:4 tells how Mujahid, asked twice about such a prayer, first called it good and later said that the book of misery and happiness is fixed. 'Umar's words are a Companion's supplication, not a saying of the Prophet ﷺ. What the scene shows is how 'Umar used the verse. He did not treat it as a riddle about himself to be solved. He read it as a reason to ask, and he asked in tears, on his feet, at the House.",
            "bn": "কুরতুবীর মতে এই সাধারণ অর্থটাই বেশি স্পষ্ট। তাবারী অবশ্য পরে অন্য এক ব্যাখ্যাকে এগিয়ে রাখেন। ৪৪:৪ আয়াতের আলোচনায় আছে, এমন এক দোয়া নিয়ে মুজাহিদকে দুবার জিজ্ঞেস করা হলে তিনি প্রথমে একে ভালো বলেন, আর পরে বলেন দুর্ভাগ্য ও সৌভাগ্যের লিখন স্থির। উমারের কথাগুলো একজন সাহাবীর দোয়া, নবী ﷺ-এর বাণী নয়। দৃশ্যটা দেখায়, উমার আয়াতটিকে কীভাবে কাজে লাগিয়েছিলেন। নিজেকে নিয়ে কোনো ধাঁধা মেলাতে তিনি বসেননি। আয়াতটি তাঁর কাছে ছিল চাওয়ার কারণ। আর তিনি চেয়েছেন চোখভরা পানি নিয়ে, হাঁটতে হাঁটতে, বাইতুল্লাহর পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rulings, Lifespans and Sins",
          "bn": "বিধান, আয়ু আর গুনাহ"
        },
        "p": [
          {
            "en": "Other readings look elsewhere. For Ibn 'Abbas, as 'Ali ibn Abi Talha relays him, the subject is the Qur'an's rulings: Allah replaces what He wills and abrogates it, and confirms what He wills and does not replace it. Qatada and Ibn Zayd read it the same way, and Qatada compares 2:106, whose own reflection takes up abrogation. Ma'arif al-Qur'an, setting out this view, compares a physician who prescribes for today's condition and already knows the medicine will later be changed.",
            "bn": "অন্য ব্যাখ্যাগুলো তাকায় ভিন্ন দিকে। আলী ইবন আবি তালহার বর্ণনায় ইবন আব্বাস বলেন, এখানে কথা কুরআনের বিধান নিয়ে: আল্লাহ যা চান বদলে দিয়ে রহিত করেন, আর যা চান বহাল রাখেন, বদলান না। কাতাদা ও ইবন যায়দের ব্যাখ্যাও একই, আর কাতাদা একে মেলান ২:১০৬ আয়াতের সঙ্গে। বিধান রহিত হওয়ার আলোচনা আছে সে আয়াতের লেখায়। এ মত বোঝাতে মাআরিফুল কুরআন এক চিকিৎসকের উদাহরণ দেয়। তিনি রোগীর আজকের অবস্থা দেখে ওষুধ দেন, আর আগে থেকেই জানেন পরে ওষুধ বদলাতে হবে।"
          },
          {
            "en": "Al-Hasan reads it of lives: Allah erases the one whose term has come, and confirms the one still alive, running on to his term. At-Tabari prefers this, together with Mujahid's report about Quraysh, because of the setting. The idolaters had asked for signs, and 13:38 told them that what is decreed for them has a term fixed in a book. When it comes, he says, Allah brings what He wills on those whose time is near: provision cut off, ruin, a fall from high standing, wealth lost. That is His erasing. Those with term and provision left He leaves as they are.",
            "bn": "হাসান আয়াতটি পড়েন মানুষের জীবন নিয়ে: যার মেয়াদ এসে গেছে, আল্লাহ তাকে মুছে দেন। আর বহাল রাখেন তাকে, যে এখনো বেঁচে আছে, নিজের মেয়াদের দিকে এগোচ্ছে। কুরাইশ নিয়ে মুজাহিদের বর্ণনার সঙ্গে মিলিয়ে তাবারী এ ব্যাখ্যাই বেছে নেন, কারণ আগের কথার সঙ্গে এটি মেলে। মুশরিকরা নিদর্শন চেয়েছিল, আর ১৩:৩৮ আয়াত তাদের জানিয়েছিল, তাদের ব্যাপারে ফয়সালার একটা মেয়াদ কিতাবে স্থির আছে। তিনি বলেন, সে সময় এলে যাদের মেয়াদ ফুরিয়ে এসেছে, আল্লাহ তাদের উপর যা চান তা-ই আনেন: রিযিক বন্ধ হওয়া, ধ্বংস, উঁচু মর্যাদা থেকে পতন, সম্পদ হারানো। এটাই তাঁর মুছে দেওয়া। আর যার মেয়াদ ও রিযিক বাকি, তাকে তিনি যেমন আছে তেমনই রাখেন।"
          },
          {
            "en": "Others hear forgiveness in it. Sa'id ibn Jubayr says Allah forgives what He wills of His servants' sins and leaves what He wills unforgiven, and Ibn Kathir relates from him that the verse has the sense of 2:284: He forgives whom He wills and punishes whom He wills. 'Ikrima says He erases sins through repentance and confirms good deeds in their place, and al-Baghawi and al-Qurtubi cite 25:70 with his words.",
            "bn": "অন্যরা এখানে শোনেন মাগফিরাতের কথা। সাঈদ ইবন জুবাইর বলেন, আল্লাহ বান্দাদের গুনাহ থেকে যা চান মাফ করেন, আর যা চান মাফ না করে রেখে দেন। ইবন কাসীর তাঁর থেকে বর্ণনা করেন, এ আয়াতের অর্থ ২:২৮৪ আয়াতের মতো: তিনি যাকে চান মাফ করেন, যাকে চান শাস্তি দেন। ইকরিমা বলেন, তওবার মাধ্যমে তিনি গুনাহ মুছে দেন আর তার জায়গায় নেকি বসান। তাঁর এ কথার সঙ্গে বাগাভী ও কুরতুবী ২৫:৭০ আয়াত আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Readings That Bring a Verse",
          "bn": "যেসব ব্যাখ্যা আয়াত সঙ্গে আনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi gather smaller readings as well, and some come with a verse of their own. As-Suddi says that what is erased is the moon and what is confirmed is the sun, and he points to 17:12, where the same verb is used: the sign of the night is erased, and the sign of the day made to give sight. Ar-Rabi' ibn Anas reads it of souls taken in sleep. Allah holds back the one whose death He wills and returns the one He wills to remain, and for this he cites 39:42.",
            "bn": "কুরতুবী ও বাগাভী আরও কিছু ছোট ব্যাখ্যা জড়ো করেন, তার কয়েকটি নিজের একটি আয়াত সঙ্গে নিয়ে আসে। সুদ্দী বলেন, যা মুছে দেওয়া হয় তা চাঁদ, আর যা বহাল থাকে তা সূর্য। তিনি দেখান ১৭:১২ আয়াত, যেখানে একই ক্রিয়া এসেছে: রাতের নিদর্শন মুছে দেওয়া হলো, আর দিনের নিদর্শনকে করা হলো আলোকময়। রাবী ইবন আনাস কথাটি পড়েন ঘুমের মধ্যে তুলে নেওয়া রূহ নিয়ে। আল্লাহ যার মৃত্যু চান তার রূহ রেখে দেন, আর যাকে বাঁচিয়ে রাখতে চান তার রূহ ফিরিয়ে দেন। এর জন্য রাবী আনেন ৩৯:৪২ আয়াত।"
          },
          {
            "en": "Al-Qurtubi gives another, with no chain, from 'Ali ibn Abi Talib (RA): Allah erases what He wills of the generations, as in 36:31, how many generations We destroyed before them, and confirms what He wills of them, as in 23:31, then We brought forth after them another generation. Ad-Dahhak thinks of the recorders' book, from which whatever carries neither reward nor punishment is dropped; the reflection on 50:18 describes that sifting. These are the words of those named, not sayings of the Prophet ﷺ.",
            "bn": "কুরতুবী সনদ ছাড়াই আরেকটি ব্যাখ্যা আনেন আলী ইবন আবী তালিব (রাঃ) থেকে: আল্লাহ প্রজন্মগুলোর মধ্যে যা চান মুছে দেন, যেমন ৩৬:৩১ আয়াতে আছে, তাদের আগে কত প্রজন্মকে আমরা ধ্বংস করেছি। আর যা চান বহাল রাখেন, যেমন ২৩:৩১ আয়াতে আছে, তারপর তাদের পরে আমরা অন্য এক প্রজন্ম সৃষ্টি করলাম। দাহহাকের কাছে কথাটা লেখক ফেরেশতাদের খাতা নিয়ে, যেখান থেকে সওয়াব বা শাস্তি কিছুই নেই এমন সব বাদ পড়ে। এই বাছাইয়ের বর্ণনা আছে ৫০:১৮ আয়াতের আলোচনায়। এগুলো যাঁদের নাম বলা হলো তাঁদেরই কথা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Behind the Books",
          "bn": "সব লিখনের মূল যেখানে"
        },
        "p": [
          {
            "en": "The verse closes with wa 'indahu umm al-kitab, and here too the early voices differ. Malik ibn Dinar asked al-Hasan what the Mother of the Book was. The lawful and the unlawful, he said. Then what is al-hamdu lillahi rabb al-'alamin? That, he answered, is the Mother of the Qur'an. Ibn 'Abbas is reported to have said that it is the Reminder. When Ibn 'Abbas himself asked Ka'b, the reply was that it is Allah's knowledge of what He would create and of what His creation would do.",
            "bn": "আয়াত শেষ হয় ওয়া ইনদাহু উম্মুল কিতাব দিয়ে, আর এখানেও পূর্বসূরিরা একমত নন। মালিক ইবন দীনার হাসানকে জিজ্ঞেস করলেন, উম্মুল কিতাব কী? তিনি বললেন, হালাল আর হারাম। তাহলে আলহামদু লিল্লাহি রাব্বিল আলামীন? তিনি জবাব দিলেন, ওটা উম্মুল কুরআন। ইবন আব্বাস থেকে বর্ণিত আছে, এটি হলো যিকর। আবার ইবন আব্বাস নিজে যখন কা'বকে জিজ্ঞেস করেন, জবাব আসে: এটি আল্লাহর ইলম, তিনি কী সৃষ্টি করবেন আর তাঁর সৃষ্টি কী করবে, সেই জ্ঞান।"
          },
          {
            "en": "Qatada explains it as the whole of the Book and its origin. At-Tabari chooses this, because the words come straight after erasing and confirming: with Him is the origin of what is confirmed and what is erased, all of it gathered in a book that is with Him. Al-Baghawi, al-Muyassar, as-Sa'di and Ma'arif al-Qur'an identify it as the Preserved Tablet, and al-Baghawi adds that it is neither replaced nor altered. Mother, on this reading, means source: al-Baghawi glosses the phrase as asl al-kitab, the root of the Book.",
            "bn": "কাতাদার ব্যাখ্যায় এটি পুরো কিতাব আর তার মূল। তাবারী এটাই বেছে নেন, কারণ কথাটা এসেছে মুছে দেওয়া আর বহাল রাখার ঠিক পরে। তাই অর্থ দাঁড়ায়: যা বহাল থাকে আর যা মুছে যায়, সবকিছুর মূল তাঁর কাছে, পুরোটাই তাঁর কাছে থাকা এক কিতাবে। বাগাভী, মুয়াসসার, সা'দী আর মাআরিফুল কুরআন একে বলেন লাওহে মাহফুজ। বাগাভী যোগ করেন, তা বদলানো হয় না, পাল্টানোও হয় না। এ ব্যাখ্যায় উম্ম মানে উৎস। বাগাভী কথাটার অর্থ করেন আসলুল কিতাব, অর্থাৎ কিতাবের মূল।"
          }
        ]
      },
      {
        "h": {
          "en": "Branches, and What Holds Them",
          "bn": "ডালপালা আর তার শিকড়"
        },
        "p": [
          {
            "en": "As-Sa'di carries that image on. The Tablet is the root to which all things go back, and they are its branches. Change, he says, happens in the branches, such as the deeds of day and night that the angels write, and Allah has set causes for their being confirmed and causes for their being erased. Those causes never go beyond what is inscribed in the Tablet, and nothing changes in what Allah already knew and His Pen wrote. Ma'arif al-Qur'an says much the same: the record in the angels' hands shifts, the original Book does not.",
            "bn": "সা'দী এই ছবিটাকেই এগিয়ে নেন। লাওহে মাহফুজ হলো শিকড়, সবকিছু তার দিকেই ফেরে, আর সবকিছু তারই ডালপালা। তিনি বলেন, বদল ঘটে ডালপালায়, যেমন ফেরেশতারা দিন-রাতের যে আমল লেখেন তাতে। সেগুলো বহাল থাকার কারণ আল্লাহ ঠিক করে দিয়েছেন, মুছে যাওয়ার কারণও। সেসব কারণ লাওহে মাহফুজে যা লেখা আছে তার বাইরে যায় না। আল্লাহ আগে থেকে যা জানেন আর তাঁর কলম যা লিখেছে, তাতে কোনো বদল নেই। মাআরিফুল কুরআনের কথাও প্রায় একই: বদলায় ফেরেশতাদের হাতে থাকা লিখন, মূল কিতাব বদলায় না।"
          },
          {
            "en": "This reflection goes no further than that. It has set the views side by side under their names and ranked none of them, because the verse does not list what is erased; it says only what He wills. The reflection on 71:4 leaves a neighbouring question open in the same way. What the verse does state is plain enough to live by. The erasing is His, the confirming is His, and the Mother of the Book is with Him.",
            "bn": "এ লেখা এর বেশি এগোয় না। মতগুলো যাঁর যাঁর নামে পাশাপাশি রাখা হলো, কোনোটিকে উপরে-নিচে বসানো হলো না। কারণ কী মুছে যায়, আয়াত তার তালিকা দেয় না, শুধু বলে: যা তিনি চান। ৭১:৪ আয়াতের আলোচনাও কাছাকাছি একটি প্রশ্ন এভাবেই খোলা রেখেছে। তবে আয়াত যা স্পষ্ট বলে, তা দিয়েই পথ চলা যায়। মুছে দেন তিনি, বহাল রাখেন তিনি, আর উম্মুল কিতাব তাঁরই কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Causes We Are Told to Take",
          "bn": "যে কাজ আমাদের হাতে"
        },
        "p": [
          {
            "en": "As-Sa'di's examples of causes are things people actually do. Allah has made goodness, keeping family ties and kindness causes of long life and wide provision, he says, and sins a cause of the blessing being wiped from both. Al-Qurtubi brings to this verse the hadith that al-Bukhari (5986) and Muslim (2557) record from Anas ibn Malik (RA), where the Prophet ﷺ ties wider provision and longer life to the bonds of kin. The reflection on 17:26 quotes it.",
            "bn": "সা'দী কারণের যে উদাহরণগুলো দেন, সেগুলো মানুষ সত্যিই করে এমন কাজ। তিনি বলেন, সদাচরণ, আত্মীয়তা রক্ষা আর ভালো ব্যবহারকে আল্লাহ দীর্ঘ আয়ু ও প্রশস্ত রিযিকের কারণ করেছেন, আর গুনাহকে করেছেন এ দুইয়ের বরকত মুছে যাওয়ার কারণ। কুরতুবী এ আয়াতে সেই হাদীস আনেন, যা বুখারী (৫৯৮৬) ও মুসলিম (২৫৫৭) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেছেন। তাতে নবী ﷺ প্রশস্ত রিযিক আর দীর্ঘ আয়ুকে জুড়ে দেন আত্মীয়তার বন্ধনের সঙ্গে। ১৭:২৬ আয়াতের আলোচনায় হাদীসটি উদ্ধৃত আছে।"
          },
          {
            "en": "Ibn Kathir brings another narration, from Thawban, which Ibn Majah records (4022). It speaks of supplication and the decree, of goodness and lifespan, and of sin and lost provision. The reflection on 14:7 gives its wording and notes that no grading is shown with it. Ibn Kathir says only that it may lend some support to the view that Allah cancels what He wills of what is decreed.",
            "bn": "ইবন কাসীর আরেকটি বর্ণনা আনেন, সাওবান (রাঃ) থেকে, যা ইবন মাজাহ লিপিবদ্ধ করেছেন (৪০২২)। তাতে আছে দোয়া আর তাকদীরের কথা, নেক আচরণ আর আয়ুর কথা, গুনাহ আর রিযিক হারানোর কথা। ১৪:৭ আয়াতের আলোচনায় এর ভাষা আছে, আর সেখানে বলা আছে যে এর সঙ্গে কোনো মান দেখানো হয়নি। ইবন কাসীর শুধু এটুকু বলেন যে এতে এ মতের কিছুটা সমর্থন মিলতে পারে: নির্ধারিত বিষয় থেকে আল্লাহ যা চান রহিত করেন।"
          },
          {
            "en": "No one learns from this verse who is written as what. It gives nobody the right to call another person doomed, and its warning to those who once demanded signs licenses nothing against any living person or community. Nor does it let me settle the matter against myself and stop asking; 'Umar did not. What it asks for is small and daily: a call to the relative I have let drift, a sin left and repented of, a du'a made again for something I had filed as finished, and the rest left with the One who has the Book.",
            "bn": "কার নামে কী লেখা আছে, এ আয়াত থেকে কেউ তা জানতে পারে না। কাউকে ধ্বংসপ্রাপ্ত বলে দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। একসময় যারা নিদর্শন দাবি করেছিল, সতর্কবাণী ছিল তাদের জন্য। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে তা কোনো কিছুর অনুমতি দেয় না। আবার নিজের বিরুদ্ধে নিজেই ফয়সালা দিয়ে চাওয়া বন্ধ করার সুযোগও এতে নেই। উমার তা করেননি। আয়াত যা চায় তা ছোট, রোজকার: দূরে সরে যাওয়া আত্মীয়কে একটা ফোন, একটা গুনাহ ছেড়ে তওবা, শেষ হয়ে গেছে ভেবে রাখা কোনো চাওয়া নিয়ে আবার দোয়া। আর বাকিটা তাঁর হাতে, কিতাব যাঁর কাছে।"
          }
        ]
      }
    ]
  },
  "13:41": {
    "sections": [
      {
        "h": {
          "en": "Signs Asked, Signs Ignored",
          "bn": "নিদর্শন চাওয়া, নিদর্শন উপেক্ষা"
        },
        "p": [
          {
            "en": "A-wa-lam yaraw: have they not seen? Al-Qurtubi and al-Baghawi both name the people addressed as the people of Makka, and al-Baghawi narrows it further: those who kept asking Muhammad ﷺ for signs. As-Sa'di reads the whole verse as a warning to those who denied. The question form matters. It announces nothing new; it points at something they could already see and faults them for not drawing the conclusion. The sign they demanded, the verse implies, was already in front of them.",
            "bn": "আওয়া লাম ইয়ারাও: তারা কি দেখেনি? কুরতুবী ও বাগাভী দুজনেই বলেন, এখানে কথা মক্কাবাসীদের নিয়ে। বাগাভী আরও নির্দিষ্ট করে বলেন, এরা তারাই, যারা বারবার মুহাম্মাদ ﷺ-এর কাছে নিদর্শন চাইত। সা'দী পুরো আয়াতটাকে পড়েন অস্বীকারকারীদের প্রতি হুঁশিয়ারি হিসেবে। প্রশ্নের ভঙ্গিটাই এখানে আসল। নতুন কোনো খবর দেওয়া হচ্ছে না। যা তারা আগে থেকেই দেখতে পাচ্ছিল, সেদিকে আঙুল তোলা হচ্ছে, আর দোষ ধরা হচ্ছে যে দেখেও তারা সিদ্ধান্তে পৌঁছায়নি। যে নিদর্শন তারা চাইছিল, আয়াতের ইঙ্গিত অনুযায়ী তা তাদের চোখের সামনেই ছিল।"
          },
          {
            "en": "At-Tabari explains why the verse stands here. Allah had just warned those of the Prophet's people who demanded signs, in 13:40: whether We show you some of what We promise them or take you first, yours is only to convey and Ours is the reckoning. Then, he says, Allah rebuked them for how poorly they took lesson from what they watched Him do to disbelievers like them, while they went on asking for signs. Ibn Kathir's abridged English, on 13:40, sets 88:21 to 88:26 beside that promise: you are only a reminder, and their reckoning is Ours.",
            "bn": "আয়াতটি এখানে কেন, তাবারী তা খুলে বলেন। ঠিক আগে ১৩:৪০ আয়াতে আল্লাহ নিদর্শন-প্রার্থী লোকদের সতর্ক করেছেন: তাদের যে প্রতিশ্রুতি দিই তার কিছু তোমাকে দেখাই বা তার আগেই তোমাকে তুলে নিই, তোমার দায়িত্ব কেবল পৌঁছে দেওয়া, হিসাব আমার। তাবারীর ভাষায়, এরপর আল্লাহ তাদের ভর্ৎসনা করলেন। তাদের মতো কাফিরদের সঙ্গে আল্লাহ যা করছিলেন, তা তারা নিজের চোখে দেখত, তবু শিক্ষা নিত না, উল্টো নিদর্শন চেয়েই যেত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৩:৪০-এর পাশে রাখে ৮৮:২১ থেকে ৮৮:২৬: তুমি কেবল উপদেশদাতা, আর তাদের হিসাব আমার দায়িত্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Edges Are",
          "bn": "কিনারা বলতে কী"
        },
        "p": [
          {
            "en": "Na'ti al-arda: We come to the land. Al-Qurtubi glosses the verb as 'We aim at it', setting Our purpose upon it. Nanqusuha min atrafiha: reducing it from its atraf, its edges or sides. At-Tabari and al-Qurtubi open their discussion with the same admission: the people of interpretation differed over this phrase. At-Tabari sorts the early reports into five groups and gives the chains for each. The other commentators carry most of the same names, sometimes arranged differently.",
            "bn": "না'তিল আরদা: আমি জমিনের দিকে আসি। কুরতুবী ক্রিয়াটির অর্থ করেন 'আমি তার দিকে মনোযোগ দিই', মানে তাকে লক্ষ্য বানাই। নানকুসুহা মিন আতরাফিহা: তার আতরাফ, অর্থাৎ কিনারা বা পাশগুলো থেকে তাকে কমিয়ে আনি। তাবারী ও কুরতুবী দুজনেই আলোচনা শুরু করেন একই স্বীকারোক্তি দিয়ে: এ বাক্যের ব্যাখ্যায় মুফাসসিরদের মধ্যে মতভেদ আছে। তাবারী প্রথম যুগের বর্ণনাগুলোকে পাঁচ দলে ভাগ করেন, প্রতিটির সনদও দেন। অন্য মুফাসসিরদের কাছেও প্রায় একই নামগুলো আছে, কোথাও ভিন্নভাবে সাজানো।"
          },
          {
            "en": "The word atraf carries the whole difference. In its plain sense it means the outer parts of a thing, and most of the reports read it so: outlying lands, or the margins of a settlement. Al-Qurtubi also records a second sense. Ibn al-A'rabi said a tarf is a noble, generous man, and al-Qurtubi adds that the tarf is known in the language as the best of anything. On that sense the edges become a land's finest people. As-Sa'di lists two views, says there are others, then gives what seems apparent to him, adding 'and Allah knows best'.",
            "bn": "পুরো মতভেদটা ঘুরছে আতরাফ শব্দটাকে ঘিরে। সাধারণ অর্থে এর মানে কোনো কিছুর বাইরের অংশ। বেশিরভাগ বর্ণনা এ অর্থই নিয়েছে: দূরের ভূখণ্ড, কিংবা বসতির প্রান্ত। তবে কুরতুবী আরেকটি অর্থও উল্লেখ করেন। ইবনুল আ'রাবী বলেছেন, তারফ মানে অভিজাত, উদার মানুষ। কুরতুবী যোগ করেন, ভাষায় এটা জানা কথা যে তারফ হল যে কোনো জিনিসের সেরা অংশ। এ অর্থ ধরলে কিনারা হয়ে যায় কোনো দেশের শ্রেষ্ঠ মানুষেরা। সা'দী দুটি মত উল্লেখ করে বলেন, আরও মত আছে। তারপর 'আল্লাহই ভালো জানেন' বলে জানান, তাঁর কাছে কোনটা স্পষ্ট মনে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Land Opened After Land",
          "bn": "একের পর এক ভূখণ্ড"
        },
        "p": [
          {
            "en": "The first reading is the view at-Tabari judges most correct. Ibn Abbas, in a report through 'Ikrima, put it as a question: do they not see that We open for Muhammad land after land? A second chain from him says the reducing is what Allah opened for Muhammad. Al-Hasan called it the Muslims prevailing over the idolaters, and ad-Dahhak called it whatever you overcome of the enemy's land. Al-Qurtubi adds Mujahid and Qatada to al-Hasan here, and al-Baghawi names Ibn Abbas, Qatada and a group.",
            "bn": "প্রথম ব্যাখ্যাটিকেই তাবারী সবচেয়ে সঠিক বলে রায় দেন। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) প্রশ্নের আকারেই বলেছেন: তারা কি দেখে না, আমি মুহাম্মাদের জন্য একের পর এক ভূখণ্ড খুলে দিচ্ছি? তাঁর থেকে আরেক সনদে এসেছে, আল্লাহ মুহাম্মাদের জন্য যা জয় করিয়ে দিয়েছেন, সেটাই এই কমে আসা। হাসান বলেছেন, এর মানে মুশরিকদের উপর মুসলমানদের বিজয়। দাহহাক বলেছেন, শত্রুর ভূমির যতটুকু তুমি দখলে আনো। কুরতুবী এ মতে হাসানের সঙ্গে মুজাহিদ ও কাতাদাকেও যুক্ত করেন। বাগাভী নাম নেন ইবন আব্বাস (রাঃ), কাতাদা ও আরও একদলের।"
          },
          {
            "en": "Ad-Dahhak adds a picture: the lands around the Prophet ﷺ were being reduced in his favour, and his opponents watched it happen and took no lesson. He links it to 21:44, where the same words are followed by 'is it they who will prevail?', and answers: no, the Prophet and his companions are the ones who prevail. At-Tabari's own choice reads the verse as Muhammad's companions prevailing over the land and subduing its people. Will they not take the lesson, he asks, and fear the same for their own land?",
            "bn": "দাহহাক একটা ছবিও যোগ করেন। নবী ﷺ-এর চারপাশের ভূখণ্ডগুলো একে একে তাঁর হাতে আসছিল, বিরোধীরা তা চেয়ে চেয়ে দেখত, অথচ শিক্ষা নিত না। তিনি এটাকে মেলান ২১:৪৪ আয়াতের সঙ্গে। সেখানে একই কথাগুলোর পরে প্রশ্ন আসে, তবে কি তারাই বিজয়ী? দাহহাকের জবাব: না, বিজয়ী নবী ﷺ ও তাঁর সাহাবিরাই। তাবারী নিজে যে মত বেছে নেন, তাতে আয়াতের অর্থ দাঁড়ায়: মুহাম্মাদের সাহাবিরা ভূমির উপর প্রবল হচ্ছেন, তার অধিবাসীদের পরাভূত করছেন। তাবারীর প্রশ্ন, তবু কি তারা শিক্ষা নেবে না, নিজেদের ভূমির জন্যও একই আশঙ্কা করবে না?"
          },
          {
            "en": "Ibn Kathir agrees that the first view is more fitting, Islam appearing over shirk town after town, sets 46:27 beside it, 'We destroyed the towns around you', and notes that this is at-Tabari's choice. Al-Baghawi says most commentators hold it, and al-Muyassar and Ma'arif al-Qur'an paraphrase with it. As-Sa'di's apparent sense joins it to warning: Allah opening the deniers' lands and striking their edges before the loss sweeps them. This reading describes Makka's deniers in the Prophet's own time. It licenses nothing against any living person, people or state today.",
            "bn": "ইবন কাসীরও মানেন যে প্রথম মতটিই বেশি যুক্তিযুক্ত: জনপদের পর জনপদে শিরকের উপর ইসলামের প্রাধান্য। তিনি পাশে রাখেন ৪৬:২৭ আয়াত, তোমাদের চারপাশের জনপদগুলো আমি ধ্বংস করেছি, আর জানান, এটাই তাবারীর পছন্দ। বাগাভী বলেন, বেশিরভাগ মুফাসসির এ মতের। মুয়াসসার ও মাআরিফুল কুরআনও এ অর্থেই ব্যাখ্যা করে। সা'দীর কাছে যা স্পষ্ট মনে হয়, তাতে এর সঙ্গে হুঁশিয়ারি জড়িয়ে আছে: পুরো ক্ষয় এসে ভাসিয়ে নেওয়ার আগে আল্লাহ অস্বীকারকারীদের ভূমি খুলে দিচ্ছেন, প্রান্তে আঘাত হানছেন। এ ব্যাখ্যা নবী ﷺ-এর যুগের মক্কার অস্বীকারকারীদের কথা বলে। আজকের কোনো জীবিত মানুষ, জাতি বা রাষ্ট্রের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruin, Thinning and Death",
          "bn": "উজাড়, ঘাটতি আর মৃত্যু"
        },
        "p": [
          {
            "en": "A second group read the reducing as ruin. Ibn Abbas, again through 'Ikrima, asked: have they not seen the town falling into ruin until its habitation is left in one corner? Mujahid said simply: its ruin. Ibn Jurayj said its ruin and the perishing of people, and 'Ikrima said: We ruin it from its sides. At-Tabari draws the warning out: will they not fear that We do the same to them and their land? Al-Qurtubi, under 'it was said', points it at the nations destroyed before Quraysh and their lands left empty after them.",
            "bn": "দ্বিতীয় একদল এই কমে আসাকে বুঝেছেন উজাড় হয়ে যাওয়া অর্থে। ইকরিমার সূত্রেই ইবন আব্বাস (রাঃ) জিজ্ঞেস করেছেন: তারা কি দেখেনি, জনপদ উজাড় হতে হতে বসতি গিয়ে ঠেকে এক কোণে? মুজাহিদ সংক্ষেপে বলেছেন: তার উজাড় হওয়া। ইবন জুরাইজ বলেছেন: উজাড় হওয়া আর মানুষের ধ্বংস। ইকরিমা বলেছেন: আমি তার পাশ থেকে উজাড় করি। তাবারী এখান থেকে সতর্কবার্তাটা বের করে আনেন: তারা কি ভয় করে না যে তাদের ও তাদের ভূমির সঙ্গেও আমি একই কাজ করব? কুরতুবী 'বলা হয়' বলে এটাকে কুরাইশের আগের ধ্বংসপ্রাপ্ত জাতিগুলোর দিকে ফেরান, যাদের পরে তাদের ভূমি খালি পড়ে ছিল।"
          },
          {
            "en": "A third group widened it to every kind of shrinking. Ibn Abbas, in another report, said: loss of its people and its blessing. Mujahid said: in souls, in fruits, and in the ruin of land. A fourth group made it death alone. Mujahid, in two more reports, said: the death of its people, and simply, death. 'Ikrima, asked about the verse more than once, kept answering: the taking of people, or death. At-Tabari phrases this view as Allah reducing the land of its people, taking them from its margins through death.",
            "bn": "তৃতীয় একদল একে সব ধরনের ঘাটতিতে বিস্তৃত করেছেন। ইবন আব্বাস (রাঃ) আরেক বর্ণনায় বলেছেন: তার অধিবাসী আর বরকতের ঘাটতি। মুজাহিদ বলেছেন: প্রাণে, ফলে, আর ভূমির উজাড় হওয়ায়। চতুর্থ দল একে শুধু মৃত্যু বলেই বুঝেছেন। আরও দুটি বর্ণনায় মুজাহিদ বলেছেন: অধিবাসীদের মৃত্যু, আরেকটিতে শুধু, মৃত্যু। ইকরিমাকে আয়াতটি নিয়ে একাধিকবার জিজ্ঞেস করা হয়েছিল। প্রতিবারই তাঁর জবাব: মানুষকে তুলে নেওয়া, কিংবা মৃত্যু। তাবারী এ মতটি গুছিয়ে বলেন এভাবে: আল্লাহ জমিন থেকে তার অধিবাসীদের কমিয়ে আনেন, মৃত্যু দিয়ে তাদের প্রান্ত থেকে তুলে নেন।"
          },
          {
            "en": "'Ikrima and ash-Sha'bi both met the literal reading with a dry retort. 'Ikrima said: if the land itself were shrinking, we would find no place left to sit. Ash-Sha'bi made the same point with a coarser image and concluded: it is souls and fruits that shrink. Al-Qurtubi also records, under 'it was said', that the land is reduced by the injustice of its rulers, and calls this sound in meaning: injustice ruins lands by killing and scattering their people, and lifts blessing from the earth.",
            "bn": "আক্ষরিক অর্থ যাঁরা ধরতে চেয়েছেন, ইকরিমা ও শা'বী দুজনেই তাঁদের শুকনো জবাব দিয়েছেন। ইকরিমা বলেছেন: জমিন নিজেই যদি ছোট হয়ে আসত, তবে বসার মতো জায়গাও আমরা খুঁজে পেতাম না। শা'বী একই কথা বলেছেন আরও রূঢ় এক উপমায়। তাঁর উপসংহার: কমে আসে প্রাণ আর ফল। কুরতুবী 'বলা হয়' বলে আরেকটি মতও আনেন: শাসকদের জুলুমে জমিন কমে আসে। তিনি একে অর্থের দিক থেকে সঠিক বলেন। কারণ জুলুম মানুষকে হত্যা করে, ঘরছাড়া করে দেশ উজাড় করে দেয়, আর জমিন থেকে বরকত উঠিয়ে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Learned Depart",
          "bn": "আলেমরা যখন চলে যান"
        },
        "p": [
          {
            "en": "The fifth reading takes the edges as a land's best people. At-Tabari gives it from Ibn Abbas through 'Ata': the going of its scholars, its jurists and the best of its people. Mujahid said: the death of the scholars. Al-Qurtubi has the same from 'Ata' through Waki', the going of its jurists and the best of its people, and quotes Ibn 'Abd al-Barr: 'Ata's interpretation of the verse is very good, and the people of knowledge received it with acceptance. Ibn Kathir carries Ibn Abbas's version as the land's ruin through the death of its scholars.",
            "bn": "পঞ্চম ব্যাখ্যায় কিনারা মানে কোনো দেশের শ্রেষ্ঠ মানুষেরা। তাবারী এটা এনেছেন আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে: তার আলেম, ফকীহ আর উত্তম মানুষদের চলে যাওয়া। মুজাহিদ বলেছেন: আলেমদের মৃত্যু। কুরতুবীর কাছেও ওয়াকীর সূত্রে আতা থেকে একই কথা আছে: ফকীহদের আর উত্তম মানুষদের বিদায়। সেখানে তিনি ইবন আবদিল বার-এর মন্তব্যও উদ্ধৃত করেন: আয়াতের ব্যাখ্যায় আতার কথাটি খুবই সুন্দর, আলেমরা একে সাদরে গ্রহণ করেছেন। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর বর্ণনাটি আনেন এভাবে: আলেমদের মৃত্যুতে জমিনের উজাড় হওয়া।"
          },
          {
            "en": "Not everyone accepted it. Al-Qurtubi quotes al-Qushayri: on this view the edges would be the nobles, but the view is far from the verse, whose aim is that We showed them loss in their own affairs, so they would know the delay of punishment was not from inability. He allowed it only if Ibn Abbas meant the death of the Jewish and Christian scholars. Al-Qurtubi answers that al-Mahdawi reported the view from Mujahid and Ibn 'Umar, and that in the language the tarf is the best of anything. Both positions stand in his text.",
            "bn": "সবাই অবশ্য এ ব্যাখ্যা মানেননি। কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন। এ মত ধরলে কিনারা মানে হয় অভিজাত লোকেরা, কিন্তু কুশাইরীর মতে তা আয়াতের লক্ষ্য থেকে দূরে। আয়াতের লক্ষ্য হল, আমি তাদের নিজেদের ব্যাপারেই ক্ষয় দেখিয়েছি, যাতে তারা বোঝে, শাস্তি দেরিতে আসছে অক্ষমতার কারণে নয়। তবে ইবন আব্বাস (রাঃ)-এর কথাকে ইহুদি ও খ্রিস্টান পণ্ডিতদের মৃত্যু অর্থে নিলে তিনি তা মেনে নেন। কুরতুবীর জবাব: মাহদাবী এ মত মুজাহিদ ও ইবন উমার (রাঃ) থেকেও বর্ণনা করেছেন, আর ভাষায় তারফ মানে যে কোনো জিনিসের সেরা অংশ। দুটি অবস্থানই তাঁর লেখায় পাশাপাশি রয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir, under this meaning, relays through Ibn 'Asakir some lines by Ahmad ibn Ghazal: 'The earth lives as long as its scholar lives; when a scholar of it dies, an edge of it dies, like the earth that lives when rain settles on it, and if the rain holds back, ruin returns to its sides' (our translation). The lines turn the verse's image into a lament. They are a poet's reflection, not an explanation from the Prophet ﷺ, and they rest on one reading among five.",
            "bn": "এ অর্থের আলোচনায় ইবন কাসীর ইবন আসাকিরের সূত্রে আহমাদ ইবন গাযালের কয়েকটি পঙক্তি আনেন: 'জমিন বেঁচে থাকে যতদিন তার আলেম বেঁচে থাকেন; তার কোনো আলেম মারা গেলে মারা যায় তার একটি প্রান্ত। যেমন বৃষ্টি নামলে জমিন বেঁচে ওঠে, আর বৃষ্টি না এলে তার আনাচে-কানাচে ফিরে আসে ধ্বংস' (আমাদের অনুবাদ)। পঙক্তিগুলো আয়াতের ছবিটাকে শোকগাথায় বদলে দেয়। এগুলো এক কবির ভাবনা, নবী ﷺ-এর দেওয়া ব্যাখ্যা নয়। আর এগুলো দাঁড়িয়ে আছে পাঁচ ব্যাখ্যার মাত্র একটির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Lifted With Its Bearers",
          "bn": "বাহকদের সঙ্গে ইলমের বিদায়"
        },
        "p": [
          {
            "en": "Al-Baghawi, after naming 'Ata' and a group for this reading, brings a hadith through his own chain, which runs into al-Bukhari's. In Sahih al-Bukhari (100), 'Abdullah ibn 'Amr ibn al-'As heard the Prophet ﷺ say: \"Allah does not take away the knowledge, by taking it away from (the hearts of) the people, but takes it away by the death of the religious learned men till when none of the (religious learned men) remains, people will take as their leaders ignorant persons who when consulted will give their verdict without knowledge. So they will go astray and will lead the people astray.\"",
            "bn": "এ ব্যাখ্যার পক্ষে আতা ও আরও একদলের নাম নেওয়ার পর বাগাভী নিজের সনদে একটি হাদীস আনেন, যে সনদ গিয়ে মিশেছে বুখারীর সনদে। সহীহ বুখারীতে (১০০) আবদুল্লাহ ইবন আমর ইবনুল আস (রাঃ) বর্ণনা করেন, তিনি নবী ﷺ-কে বলতে শুনেছেন: \"আল্লাহ বান্দাদের ভেতর থেকে ইলম টেনে ছিনিয়ে নেন না। বরং আলেমদের তুলে নেওয়ার মাধ্যমে তিনি ইলম তুলে নেন। শেষে যখন কোনো আলেম আর অবশিষ্ট রাখেন না, মানুষ মূর্খদের নেতা বানিয়ে নেয়। তাদের কাছে প্রশ্ন করা হয়, আর তারা ইলম ছাড়াই ফতোয়া দেয়। ফলে তারা নিজেরাও পথ হারায়, অন্যদেরও পথহারা করে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The hadith speaks of knowledge in general and is not reported as an explanation of this verse; al-Baghawi places it here because it matches the scholars reading. No tafsir fetched for this verse attaches a sound hadith to the verse itself. Al-Baghawi also relays, without chains, sayings from Ibn Mas'ud, 'Ali, one he names Sulayman, and Sa'id ibn Jubayr on the passing of scholars and the loss of knowledge with them. They are mentioned here only as he relays them, and nothing in this article is built on them.",
            "bn": "হাদীসটি সাধারণভাবে ইলম নিয়ে কথা বলে। এটি এ আয়াতের ব্যাখ্যা হিসেবে বর্ণিত হয়নি। আলেমদের বিদায়ের ব্যাখ্যার সঙ্গে মিলে যায় বলেই বাগাভী এটি এখানে এনেছেন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদীস জুড়ে দেয়নি। বাগাভী সনদ ছাড়া আরও কিছু উক্তি আনেন, ইবন মাসউদ (রাঃ), আলী (রাঃ), সুলাইমান নামে একজন এবং সাঈদ ইবন জুবাইরের। বিষয় একই: আলেমদের বিদায় আর তাঁদের সঙ্গে ইলমের হারিয়ে যাওয়া। এখানে কেবল উল্লেখ করা হল যে তিনি এগুলো এনেছেন। এ লেখার কোনো কথা এগুলোর উপর দাঁড়ানো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "None Comes Back Upon It",
          "bn": "যে ফয়সালা কেউ ফেরায় না"
        },
        "p": [
          {
            "en": "Wa-llahu yahkumu la mu'aqqiba li-hukmih: and Allah judges; there is no mu'aqqib to His judgment. At-Tabari explains the word from Arabic usage: the mu'aqqib is whoever comes back at a thing, returning upon it. No one returns upon His ruling to undo it. He judges and His judgment takes effect; He decrees and His decree goes through; and when it comes to the idolaters of Makka, they cannot turn it back. Al-Baghawi: there is no rejecter of His decree and no undoer of His judgment.",
            "bn": "ওয়াল্লাহু ইয়াহকুমু লা মু'আক্কিবা লিহুকমিহ: আল্লাহ ফয়সালা করেন, তাঁর ফয়সালার কোনো মু'আক্কিব নেই। তাবারী শব্দটি ব্যাখ্যা করেন আরবদের ভাষারীতি থেকে। মু'আক্কিব সে, যে কোনো কিছুর উপর ফিরে এসে আবার চড়াও হয়। মানে তাঁর ফয়সালা উল্টে দিতে কেউ তার উপর ফিরে আসতে পারে না। তিনি ফয়সালা দেন, তা কার্যকর হয়। তিনি নির্ধারণ করেন, তা ঘটে যায়। মক্কার মুশরিকদের উপর যখন তা আসবে, তারা তা ঠেকাতে পারবে না। বাগাভীর ভাষায়: তাঁর নির্ধারণ ফেরানোর কেউ নেই, তাঁর ফয়সালা ভাঙারও কেউ নেই।"
          },
          {
            "en": "Al-Qurtubi: no one follows up His judgment with reduction or change. Al-Muyassar joins judgment and decree: no one adjusts either. As-Sa'di widens the phrase: it covers His legal rulings, His rulings of decree, and His rulings of requital. All three, he says, come in utmost wisdom and precision, built on fairness, justice and praise, with no flaw or lack in them, so no one can come after them or find a way to fault them. The judgment of anyone else, he adds, may meet what is right, and may not.",
            "bn": "কুরতুবী বলেন: কেউ তাঁর ফয়সালার পেছনে এসে তাতে কমতি বা বদল ঘটাতে পারে না। মুয়াসসার ফয়সালা ও নির্ধারণ দুটোকে একসঙ্গে রাখে: কোনোটাই কেউ পাল্টাতে পারে না। সা'দী বাক্যটাকে আরও প্রশস্ত করেন। তাঁর মতে এর ভেতরে আছে আল্লাহর শরয়ী বিধান, তাকদীরের ফয়সালা আর প্রতিদানের ফয়সালা। তিনটিই আসে পূর্ণ হিকমত ও নিখুঁততার সঙ্গে, ইনসাফ, ন্যায় আর প্রশংসার ভিতের উপর। তাতে কোনো খুঁত নেই, কমতিও নেই। তাই কেউ সেগুলোর পেছনে এসে আপত্তি তোলার পথ পায় না। অন্য কারও ফয়সালা, সা'দী বলেন, কখনো ঠিক হয়, কখনো হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Swift to Count and Repay",
          "bn": "গণনায় ও প্রতিদানে দ্রুত"
        },
        "p": [
          {
            "en": "Wa-huwa sari'u l-hisab: and He is swift in reckoning. The commentators fill the phrase differently. At-Tabari reads it as counting: Allah tallies the deeds of these idolaters, nothing of them is hidden from Him, and their requital awaits them from Him. Al-Qurtubi reads it as speed of outcome: swift in vengeance on the disbelievers, swift in reward for the believer. He adds, under 'it was said', that His reckoning needs no deliberation of the heart and no counting on the fingers.",
            "bn": "ওয়া হুয়া সারী'উল হিসাব: আর তিনি হিসাবে দ্রুত। মুফাসসিররা বাক্যটি ভরেছেন ভিন্ন ভিন্ন অর্থে। তাবারী একে পড়েন গণনা হিসেবে: আল্লাহ এই মুশরিকদের আমল গুনে রাখেন, তার কিছুই তাঁর কাছে গোপন নয়, আর এর প্রতিদান তাঁর কাছ থেকে তাদের অপেক্ষায় আছে। কুরতুবী একে পড়েন ফলাফলের দ্রুততা হিসেবে: কাফিরদের শাস্তিতে দ্রুত, মুমিনের পুরস্কারে দ্রুত। 'বলা হয়' বলে তিনি যোগ করেন, তাঁর হিসাবে অন্তরের ভাবনাচিন্তা লাগে না, আঙুলে গোনারও দরকার পড়ে না।"
          },
          {
            "en": "As-Sa'di and al-Muyassar read the phrase as an answer to impatience. Both say: so let them not hasten the punishment, for all that is coming is near. That ties the verse's end to its opening. People who asked for signs are told that the land is already being reduced before their eyes, that no one can undo what Allah has ruled, and that what feels slow to them is, with Him, close at hand.",
            "bn": "সা'দী ও মুয়াসসার বাক্যটিকে পড়েন অধৈর্যের জবাব হিসেবে। দুজনেরই কথা: তারা যেন শাস্তির জন্য তাড়াহুড়ো না করে, কারণ যা আসার তা কাছেই। এতে আয়াতের শেষটা গিয়ে মেলে শুরুর সঙ্গে। যারা নিদর্শন চাইছিল, তাদের জানানো হচ্ছে তিনটি কথা। জমিন তাদের চোখের সামনেই কমে আসছে। আল্লাহর ফয়সালা কেউ উল্টাতে পারে না। আর তাদের কাছে যা ধীর মনে হচ্ছে, তাঁর কাছে তা একেবারে কাছে।"
          },
          {
            "en": "Whichever reading is held, the verse trains the eye on gradual change. Towns opened or emptied, harvests thinned, people buried, scholars gone: none of these arrives as a single thunderclap, and each can be watched. The verse faulted people who saw and drew no conclusion. Its plain request of a reader now is to notice what is shrinking at the edges of their own life, to learn from the learned while they remain, and to stop waiting for a louder sign than the ones already given.",
            "bn": "যে ব্যাখ্যাই ধরা হোক, আয়াতটি চোখকে অভ্যস্ত করে ধীর পরিবর্তন দেখতে। জনপদ খুলে যাওয়া বা উজাড় হওয়া, ফসল কমে আসা, মানুষ কবরে যাওয়া, আলেমদের বিদায়। এর কোনোটাই এক বজ্রপাতে আসে না, আর প্রতিটিই চোখে দেখা যায়। আয়াত দোষ ধরেছে তাদের, যারা দেখেও কোনো সিদ্ধান্তে পৌঁছায়নি। আজকের পাঠকের কাছে তার চাওয়া সোজা। নিজের জীবনের কিনারায় কী কমে আসছে, খেয়াল করুন। আলেমরা থাকতে থাকতে তাঁদের কাছ থেকে শিখে নিন। আর যে নিদর্শনগুলো আগেই এসেছে, তার চেয়ে বড় কোনো আওয়াজের অপেক্ষায় বসে থাকবেন না।"
          }
        ]
      }
    ]
  },
  "13:42": {
    "sections": [
      {
        "h": {
          "en": "Comfort Set After a Warning",
          "bn": "হুঁশিয়ারির পরেই সান্ত্বনা"
        },
        "p": [
          {
            "en": "Wa-qad makara lladhina min qablihim: and those before them had schemed. The verse just before, 13:41, asked whether the deniers did not see the land being reduced from its edges. Now the speech turns to older peoples, and several commentators say whom it is meant to steady. At-Tabari has it tell the Prophet ﷺ that Allah will save him from Quraysh's scheming and make its harm fall on them, not on him. Ibn al-Jawzi calls it a comfort and a calming for him. Abu as-Su'ud and Tantawi call it comfort too.",
            "bn": "ওয়া কাদ মাকারাল্লাযীনা মিন কাবলিহিম: আর তাদের আগে যারা ছিল, তারাও চক্রান্ত করেছিল। ঠিক আগের আয়াত ১৩:৪১ প্রশ্ন তুলেছিল, অস্বীকারকারীরা কি দেখে না যে চারপাশ থেকে জমিন কমিয়ে আনা হচ্ছে? এবার কথা ফিরল পুরোনো জাতিগুলোর দিকে। কার মনকে স্থির করতে এ কথা, কয়েকজন তাফসীরকার তা বলে দেন। তাবারীর ব্যাখ্যায় নবী ﷺ-কে জানানো হচ্ছে: কুরাইশের চক্রান্ত থেকে আল্লাহই আপনাকে বাঁচাবেন, আর তার ক্ষতি আপনার উপর নয়, তাদের উপরেই ফেলবেন। ইবনুল জাওযী বলেন, এতে তাঁর জন্য সান্ত্বনা ও প্রশান্তি আছে। আবুস সুঊদ ও তানতাবীও একে সান্ত্বনা বলেন।"
          },
          {
            "en": "What were the people of Makkah scheming here? Ibn 'Ashur answers from the surah itself. They made a show of asking for signs, he says, while hiding a firm resolve to go on denying. The verse likens that conduct to a plot, and to the work of earlier deniers, which hints that the two endings are alike. He joins the shrinking land of 13:41 to it as well: that was part of Allah's answer to their scheming. On his reading, as this article hears it, a question can itself be a scheme, when the asker has already decided to refuse the answer. An honest question is another matter.",
            "bn": "মক্কার লোকেরা এখানে কী চক্রান্ত করছিল? ইবন আশূর জবাব খোঁজেন সূরার ভেতরেই। তিনি বলেন, তারা বাইরে নিদর্শন চাওয়ার ভান করত, অথচ ভেতরে লুকিয়ে রাখত অস্বীকার করে যাওয়ার পাকা সিদ্ধান্ত। আয়াত তাদের এ আচরণকে তুলনা করেছে চক্রান্তের সঙ্গে, আর আগের অস্বীকারকারীদের কাজের সঙ্গে। ইঙ্গিতটা হলো, দুই দলের পরিণামও একই রকম। ১৩:৪১ আয়াতের কমে আসা জমিনকেও তিনি এর সঙ্গে জোড়েন: তাদের চক্রান্তের জবাবে আল্লাহ যা করেছেন, ওটা তারই অংশ। তাঁর ব্যাখ্যা থেকে এ লেখার নিজের উপলব্ধি হলো, প্রশ্নও চক্রান্ত হতে পারে, যদি জবাব না মানার সিদ্ধান্ত আগেই নেওয়া থাকে। সৎ মনে কেউ প্রশ্ন করলে সে আলাদা কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Older Hands, the Same Work",
          "bn": "হাত পুরোনো, কাজ একই"
        },
        "p": [
          {
            "en": "Who were those before them? At-Tabari says: the nations that passed away before the idolaters of Quraysh, who schemed against Allah's prophets and messengers. What they wanted is told differently. Ibn Kathir says they meant to drive the messengers out of their lands, and he cites 8:30 and 27:50 beside this verse. Ibn al-Jawzi says they aimed to kill them. As-Sa'di widens the target: they schemed against their messengers and against the truth the messengers brought. Ar-Razi gives examples, among them Nimrud against Ibrahim (AS) and Pharaoh against Musa (AS). The verse itself names no people, describes no single plot, and licenses nothing against any living person or community.",
            "bn": "তাদের আগের লোকেরা কারা? তাবারী বলেন, কুরাইশের মুশরিকদের আগে গত হয়ে যাওয়া সেসব জাতি, যারা আল্লাহর নবী-রাসূলদের বিরুদ্ধে চক্রান্ত করেছিল। তারা কী চেয়েছিল, তা নিয়ে বর্ণনা এক নয়। ইবন কাসীর বলেন, তারা রাসূলদের নিজ দেশ থেকে বের করে দিতে চেয়েছিল। এ আয়াতের পাশে তিনি আনেন ৮:৩০ ও ২৭:৫০। ইবনুল জাওযী বলেন, তাদের লক্ষ্য ছিল হত্যা। সা'দী নিশানাটা আরও বড় করে দেখেন: চক্রান্ত ছিল রাসূলদের বিরুদ্ধে, আবার তাঁদের আনা সত্যের বিরুদ্ধেও। রাযী উদাহরণ দেন, তার মধ্যে আছে ইবরাহীম (আঃ)-এর বিরুদ্ধে নমরূদ আর মূসা (আঃ)-এর বিরুদ্ধে ফেরাউন। আয়াত নিজে কোনো জাতির নাম নেয়নি, কোনো একটা চক্রান্তের বিবরণও দেয়নি। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "The word itself is makr. Al-Baghawi defines it as bringing something hateful to a person from where he does not notice. Tantawi gives that sense beside another, turning someone away from what he wants by means of a ruse. Ibn 'Atiyya's definition is wider: whatever sets upon a person and works against him, whether he comes to know of it or not. Al-Biqa'i stops at the small word min, from. The schemers meant here were only some of the people, in some of the time, he says, and that is why the verse says min qablihim, from before them.",
            "bn": "মূল শব্দটি মাকর। বাগাভীর সংজ্ঞায় এর মানে কাউকে এমন দিক থেকে অপ্রিয় কিছুর মুখে ফেলা, যা সে টের পায় না। তানতাবী এই অর্থের পাশে আরেকটি দেন: কৌশল খাটিয়ে কাউকে তার চাওয়া থেকে সরিয়ে দেওয়া। ইবন আতিয়্যার সংজ্ঞা আরও ছড়ানো: যা কিছু মানুষের পেছনে লাগে আর তার ক্ষতির চেষ্টা করে, সে তা জানুক বা না জানুক। বিকাঈ থামেন ছোট্ট মিন শব্দে, যার অর্থ 'থেকে'। তিনি বলেন, এখানে যে চক্রান্তকারীদের কথা, তারা ছিল সব মানুষ নয়, কিছু মানুষ, আর তা-ও সব সময়ে নয়, কিছু সময়ে। সে জন্যই আয়াত বলেছে মিন কাবলিহিম।"
          }
        ]
      },
      {
        "h": {
          "en": "All of It Belongs to Him",
          "bn": "সবটুকুই তাঁর"
        },
        "p": [
          {
            "en": "Fa-lillahi l-makru jami'an: so all planning belongs to Allah. The Arabic word is still makr. The commentators explain this in several ways. Al-Baghawi puts first that the recompense of their scheming is with Allah, and adds, as a second view, that Allah is the creator of it all. Al-Qurtubi puts creation first, then adds under it was said: to Allah belongs the best of planning, meaning that He repays them by it. Ibn 'Atiyya takes it as the punishments He sent down on them, called makr as a penalty is called by the name of the offence. His example is 2:15.",
            "bn": "ফালিল্লাহিল মাকরু জামীআ: অতএব সব কৌশল আল্লাহরই। আরবি শব্দটি এখানেও মাকর। তাফসীরকারেরা কথাটি একাধিকভাবে ব্যাখ্যা করেন। বাগাভী প্রথমে বলেন, তাদের চক্রান্তের প্রতিফল আল্লাহর কাছে। দ্বিতীয় মত হিসেবে যোগ করেন, এ সবকিছুর স্রষ্টা আল্লাহ। কুরতুবী সৃষ্টির অর্থটি আগে রাখেন, তারপর 'বলা হয়েছে' বলে আনেন: সর্বোত্তম কৌশল আল্লাহরই, মানে তা দিয়ে তিনি তাদের প্রতিফল দেন। ইবন আতিয়্যার মতে এখানে সেই শাস্তিগুলোর কথা, যা তিনি তাদের উপর নামিয়েছেন। অপরাধের নামেই শাস্তিকে ডাকা হয়েছে, যেমন ২:১৫ আয়াতে।"
          },
          {
            "en": "Ar-Razi reports that al-Wahidi found the creation view the more apparent. Abu as-Su'ud offers a possible sense: the very plot they carried out against the prophets was Allah's plan against them, and they did not notice, since an evil plot closes only on its own people, in the words of 35:43. For Tantawi, it means that Allah knew what they hatched, undid it and rescued His messengers. We leave these readings side by side. In none of them, as we read them, does the word carry the deceit it has among people. How it is said of Allah at all is discussed at 3:54 and 8:30.",
            "bn": "রাযী জানান, দুই মতের মধ্যে ওয়াহিদীর কাছে সৃষ্টির অর্থটিই বেশি স্পষ্ট। আবুস সুঊদ একটি সম্ভাব্য অর্থ দেন এভাবে: নবীদের বিরুদ্ধে তারা যে চক্রান্ত চালিয়েছিল, ঠিক সেটাই ছিল তাদের বিরুদ্ধে আল্লাহর কৌশল, অথচ তারা টেরও পায়নি। কারণ ৩৫:৪৩ আয়াতের ভাষায়, মন্দ চক্রান্ত ঘিরে ধরে কেবল চক্রান্তকারীদেরই। তানতাবীর মতে এখানে বোঝানো হয়েছে, তারা যা আঁটছিল আল্লাহ তা জানতেন, তা ভেস্তে দিয়েছেন আর তাঁর রাসূলদের উদ্ধার করেছেন। ব্যাখ্যাগুলো আমরা পাশাপাশি রেখে দিলাম। আমাদের পড়ায় এর কোনোটিতেই শব্দটি মানুষের ছলচাতুরির অর্থ বহন করে না। আল্লাহর বেলায় শব্দটি কীভাবে আসে, সে আলোচনা আছে ৩:৫৪ ও ৮:৩০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Plot Counted as Nothing",
          "bn": "যে চক্রান্ত হিসাবেই আসে না"
        },
        "p": [
          {
            "en": "The order of the words matters here. Lillahi, to Allah, is placed first, and Ibn 'Ashur says this restricts all planning to Him and no one else. But the verse has just said that others schemed. He resolves it this way: no one can push back what Allah plans, so the scheming of others is treated as if it were not there, and jami'an, all of it, confirms this. Az-Zamakhshari says much the same: Allah describes them as scheming, then makes their scheming as good as none beside His. For Abu as-Su'ud, that is the comfort: their plot has no weight and no effect.",
            "bn": "এখানে শব্দের সাজানোটা খেয়াল করার মতো। 'আল্লাহরই' কথাটি আগে এসেছে। ইবন আশূর বলেন, এতে বোঝায় কৌশল কেবল তাঁরই, আর কারও নয়। কিন্তু আয়াত তো এইমাত্র বলল, অন্যরাও চক্রান্ত করেছে! তিনি এর মীমাংসা করেন এভাবে: আল্লাহর পরিকল্পনা কেউ ঠেকাতে পারে না, তাই অন্যের চক্রান্তকে ধরা হয়েছে যেন তা নেই। জামীআ, অর্থাৎ 'সবটুকু', এ কথাকেই পাকা করে। যামাখশারীর কথাও কাছাকাছি: আল্লাহ তাদের চক্রান্তকারী বলেছেন, তারপর নিজের কৌশলের পাশে তাদের চক্রান্তকে না থাকার মতোই করে দিয়েছেন। আবুস সুঊদের কাছে সান্ত্বনাটা এখানেই: তাদের চক্রান্তের না আছে ওজন, না আছে প্রভাব।"
          },
          {
            "en": "What of the harm a plot does? At-Tabari says the causes of scheming are all in Allah's hand, and no schemer's plot harms anyone except those He wills it to harm. Those earlier peoples hurt only themselves by it, he goes on, for they angered their Lord until He destroyed them and saved His messengers. Al-Qurtubi and al-Baghawi put it briefly: it does no harm except by His leave. As-Sa'di says that no one can even scheme except by His leave and under His decree, and that those who plot against His religion get back disappointment and regret.",
            "bn": "তাহলে চক্রান্তে যে ক্ষতি হয়, তার কী হবে? তাবারী বলেন, চক্রান্তের সব উপায়-উপকরণ আল্লাহর হাতে। তিনি যার ক্ষতি হতে দিতে চান, সে ছাড়া আর কারও ক্ষতি কোনো চক্রান্তকারী করতে পারে না। তিনি আরও বলেন, আগের সেই জাতিগুলো এতে নিজেদেরই ক্ষতি করেছে। তারা রবকে নারাজ করেছিল, শেষে তিনি তাদের ধ্বংস করলেন আর তাঁর রাসূলদের বাঁচালেন। কুরতুবী ও বাগাভী সংক্ষেপে বলেন, তাঁর অনুমতি ছাড়া এতে কোনো ক্ষতি হয় না। সা'দী বলেন, তাঁর অনুমতি ও ফয়সালার বাইরে কেউ চক্রান্ত করতেই পারে না। যারা তাঁর দ্বীনের বিরুদ্ধে চক্রান্ত করে, তাদের কপালে জোটে ব্যর্থতা আর আফসোস।"
          },
          {
            "en": "At-Tabari's exception deserves care, and what follows is this article's own reading. He does not say that no one is ever hurt. If someone's scheme has cost you work, name or safety, the verse does not call your pain nothing, and the harm is no proof that Allah sided with the schemer or turned away from you. Ar-Razi draws out where the heart should stand: fear only Allah, and hope only in Him. That leaves every sound step open, from telling the truth to seeking help, safety and justice. The Prophet's ﷺ counsel to young Ibn 'Abbas (RA) on harm and benefit is in the reflection on 7:192.",
            "bn": "তাবারীর কথার ভেতরের ওই ব্যতিক্রমটুকু যত্ন করে পড়া দরকার। এরপরের কথাগুলো এ লেখার নিজের। তাবারী বলেননি যে কেউ কখনো কষ্ট পায় না। কারও ফন্দিতে আপনি যদি কাজ, সম্মান বা নিরাপত্তা হারিয়ে থাকেন, আয়াত আপনার কষ্টকে তুচ্ছ বলে না। সে ক্ষতি এর প্রমাণও নয় যে আল্লাহ চক্রান্তকারীর পক্ষে ছিলেন বা আপনার দিক থেকে মুখ ফিরিয়ে নিয়েছেন। মন কোথায় দাঁড়াবে, রাযী তা দেখিয়ে দেন: ভয় শুধু আল্লাহকে, আশাও শুধু তাঁর কাছে। সত্য বলা থেকে শুরু করে সাহায্য, নিরাপত্তা ও সুবিচার চাওয়া পর্যন্ত প্রতিটি সঠিক পদক্ষেপের পথ এতে খোলাই থাকে। ক্ষতি আর উপকার নিয়ে কিশোর ইবন আব্বাস (রাঃ)-কে নবী ﷺ যে উপদেশ দিয়েছিলেন, তা আছে ৭:১৯২ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why No Ruse Gets Past",
          "bn": "কোনো ফন্দি ফাঁক গলে না কেন"
        },
        "p": [
          {
            "en": "Ya'lamu ma taksibu kullu nafs: He knows what every soul earns. Ibn 'Ashur and Tantawi read this as the reason for the words before it. Ibn 'Ashur explains with a picture from human life. A strong and severe man who does not know hidden things may punish harder than others, and still a weaker man can outdo him with a ruse. Allah knows what every soul earns, the open part and the inner part. So nothing that souls conceal of their scheming escapes Him, and no part of it is left without an answer.",
            "bn": "ইয়া'লামু মা তাকসিবু কুল্লু নাফস: প্রতিটি প্রাণ কী কামাই করে, তিনি তা জানেন। ইবন আশূর ও তানতাবী একে পড়েন আগের কথার কারণ হিসেবে। ইবন আশূর মানুষের জীবন থেকে একটা ছবি এনে বুঝিয়ে দেন। শক্তিশালী ও কঠোর একজন মানুষ, কিন্তু গোপন খবর সে জানে না। সে হয়তো অন্যের চেয়ে কঠিন শাস্তি দিতে পারে, তবু দুর্বল কেউ কৌশলে তাকে ছাড়িয়ে যেতে পারে। আল্লাহ তো প্রতিটি প্রাণের কামাই জানেন, বাইরেরটাও, ভেতরেরটাও। তাই মনের ভেতরে লুকানো কোনো চক্রান্ত তাঁর অজানা থাকে না, কোনো অংশ জবাব ছাড়াও পড়ে থাকে না।"
          },
          {
            "en": "How far does this knowledge reach? At-Tabari begins with the plotting of Quraysh against the Prophet ﷺ and widens to all the deeds of all creatures. Ibn Kathir names secrets and inner thoughts, and says each will be repaid for his work. As-Sa'di lists a soul's concerns, its intentions and its deeds, outward and inward. Ibn 'Atiyya hears an alert and a warning folded inside a plain statement. Al-Qurtubi and Ibn al-Jawzi add that the earning is of good and of evil. So, as this article hears it, the good that nobody noticed is known to Him too. In 13:33 the surah spoke of this earning before.",
            "bn": "এ জানার সীমা কত দূর? তাবারী শুরু করেন নবী ﷺ-এর বিরুদ্ধে কুরাইশের চক্রান্ত দিয়ে, তারপর ছড়িয়ে দেন সব সৃষ্টির সব কাজে। ইবন কাসীর বলেন গোপন কথা আর মনের ভেতরের ভাবনার কথা, আর জানান, প্রত্যেকে নিজের কাজের প্রতিফল পাবে। সা'দীর তালিকায় আছে মনের ভাবনা, ইচ্ছা, আর প্রকাশ্য ও গোপন আমল। ইবন আতিয়্যা সাদামাটা একটা খবরের ভাঁজে শোনেন সতর্ক করার সুর। কুরতুবী ও ইবনুল জাওযী যোগ করেন, এ কামাই ভালোরও, মন্দেরও। তাই এ লেখার নিজের উপলব্ধি, যে ভালো কাজ কারও চোখে পড়েনি, তা-ও তাঁর জানা। এ কামাইয়ের কথা সূরাটি আগেও বলেছে, ১৩:৩৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Denier, or All",
          "bn": "একজন কাফির, নাকি সবাই"
        },
        "p": [
          {
            "en": "Wa-sa-ya'lamu l-kuffar: and the disbelievers will know. Two readings are reported. Nafi', Ibn Kathir the reciter and Abu 'Amr read al-kafir, the disbeliever, in the singular. Ibn 'Atiyya names 'Asim, Ibn 'Amir, Hamza and al-Kisa'i for the plural, al-kuffar. At-Tabari prefers the plural, because the verses on either side speak of a group: what We promise them in 13:40, and those who disbelieve say in 13:43. For Ibn 'Ashur the two come to the same thing, since a singular with al- can name the whole kind.",
            "bn": "ওয়া সাইয়া'লামুল কুফফার: আর কাফিররা শিগগিরই জানবে। এখানে দুটি কিরাআত বর্ণিত আছে। নাফি', কারী ইবন কাসীর ও আবু আমর পড়েছেন একবচনে, আল-কাফির। বহুবচনে আল-কুফফার যাঁরা পড়েছেন, ইবন আতিয়্যা তাঁদের নাম দেন: আসিম, ইবন আমির, হামযা ও কিসাঈ। তাবারী বহুবচনকে এগিয়ে রাখেন, কারণ দুই পাশের আয়াতে কথা চলছে একটা দলকে নিয়ে: ১৩:৪০ আয়াতে 'তাদের যে ওয়াদা দিই', আর ১৩:৪৩ আয়াতে 'যারা কুফরি করেছে তারা বলে'। ইবন আশূরের কাছে দুটির ফল একই, কারণ আলিফ-লাম যুক্ত একবচন দিয়ে গোটা শ্রেণিকেও বোঝানো যায়।"
          },
          {
            "en": "On the singular reading, who is meant? Az-Zajjaj, in Ibn al-Jawzi, says it names the kind. Ibn al-Jawzi and ar-Razi also relay from Ibn 'Abbas (RA), without giving a chain, that it is Abu Jahl; al-Qurtubi has this only under it was said. 'Ata', as ar-Razi reports, pointed to two groups, the mockers and the muqtasimun (on that name, see the reflection on 15:90). Ar-Razi judges the first view, the kind, to be correct. Abu Hayyan would take the answer of 'Ata' as giving examples, because learning whose the final home is will come to all who disbelieve.",
            "bn": "একবচনে পড়লে কাকে বোঝায়? ইবনুল জাওযীর বর্ণনায় যাজ্জাজ বলেন, এতে গোটা শ্রেণির কথা। ইবনুল জাওযী ও রাযী কোনো সনদ না দিয়ে ইবন আব্বাস (রাঃ) থেকে আরেকটি মত আনেন: লোকটি আবু জাহল। কুরতুবীতে এটি আছে শুধু 'বলা হয়েছে' বলে। রাযীর বর্ণনায় আতা' ইঙ্গিত করেন দুটি দলের দিকে: বিদ্রূপকারীরা আর মুকতাসিমরা (নামটি নিয়ে আলোচনা আছে ১৫:৯০ আয়াতে)। রাযী প্রথম মতটিকেই, অর্থাৎ গোটা শ্রেণির অর্থকে, সঠিক বলেন। আবু হাইয়ান আতা'র কথাকে নেন উদাহরণ হিসেবে, কারণ শেষ ঠিকানা কার, তা জানবে সব কাফিরই।"
          }
        ]
      },
      {
        "h": {
          "en": "An Ending Ar-Ra'd Keeps Naming",
          "bn": "সূরা রা'দের বারবার বলা পরিণাম"
        },
        "p": [
          {
            "en": "Li-man 'uqba d-dar: for whom is the final outcome of the home. The word 'uqba, outcome, comes five times in this surah, and this is the last. In 13:22 the outcome of the home is promised to the people of understanding. In 13:24 the angels praise it at the gates. In 13:35 the word comes twice, once for those who were mindful of Allah and once for the disbelievers. Here it returns as something still to be found out. This article notices the change: what the surah had already told its listeners, those who refused it will learn by arriving.",
            "bn": "লিমান উকবাদ দার: শেষ ঠিকানার শুভ পরিণাম কার। উকবা, অর্থাৎ পরিণাম, শব্দটি এ সূরায় এসেছে পাঁচবার, আর এটিই শেষবার। ১৩:২২ আয়াতে এ পরিণামের ওয়াদা বোধসম্পন্ন মানুষদের জন্য। ১৩:২৪ আয়াতে জান্নাতের দরজায় ফেরেশতারা এর প্রশংসা করেন। ১৩:৩৫ আয়াতে শব্দটি এসেছে দুবার, একবার মুত্তাকিদের বেলায়, একবার কাফিরদের বেলায়। এখানে তা ফিরে এল এমন কিছু হয়ে, যা জানা এখনো বাকি। বদলটা এ লেখার নিজের চোখে পড়েছে: সূরা যা শ্রোতাদের আগেই বলে দিয়েছে, যারা মানেনি তারা তা জানবে সেখানে পৌঁছে।"
          },
          {
            "en": "Which home, and when will they know? At-Tabari says: when they come before their Lord on the Day of Resurrection, they will know whose is the outcome of the Hereafter, as they enter the Fire and the believers enter the Garden. Al-Baghawi reads it the same way, and Ibn al-Jawzi says the Garden. Al-Qurtubi allows two senses: the outcome of the home of this world, in reward and punishment, or reward and punishment in the home of the Hereafter. Ibn Kathir holds both together. The good end, he says, belongs to the followers of the messengers in this world and the next.",
            "bn": "কোন ঠিকানা, আর কখন তারা জানবে? তাবারী বলেন, কিয়ামতের দিন রবের সামনে হাজির হয়ে তারা জানবে আখিরাতের পরিণাম কার, যখন তারা ঢুকবে আগুনে আর মুমিনরা জান্নাতে। বাগাভীও এভাবেই পড়েন, আর ইবনুল জাওযী বলেন, এর মানে জান্নাত। কুরতুবী দুটি অর্থের জায়গা রাখেন: দুনিয়ার ঘরের পরিণাম, পুরস্কারে ও শাস্তিতে, অথবা আখিরাতের ঘরের পুরস্কার ও শাস্তি। ইবন কাসীর দুটিকে একসঙ্গে ধরেন। তিনি বলেন, ভালো পরিণাম রাসূলদের অনুসারীদেরই, দুনিয়াতেও, আখিরাতেও।"
          },
          {
            "en": "Al-Qurtubi calls the closing words a threat and a warning. Tantawi hears two voices in them: they caution the deniers against going on in their denial, and they give the believers good news that the outcome is theirs. This article would add one thing from where the words stand. They were recited to people who were still alive and could still change their minds. A warning given before the ending leaves a door open, and whoever hears it in time does not have to be the one it describes.",
            "bn": "শেষের কথাটিকে কুরতুবী বলেন হুমকি ও হুঁশিয়ারি। তানতাবী এতে শোনেন দুটি সুর: অস্বীকারকারীদের সাবধান করা হচ্ছে তারা যেন কুফরিতে আর না এগোয়, আর মুমিনদের সুখবর দেওয়া হচ্ছে যে পরিণাম তাদেরই। কথাটা কোথায় দাঁড়িয়ে আছে, তা দেখে এ লেখা নিজের পক্ষ থেকে একটা কথা যোগ করতে চায়। এ আয়াত তিলাওয়াত করা হয়েছিল জীবিত মানুষের সামনে, যারা তখনো মত বদলাতে পারত। শেষ আসার আগে যে হুঁশিয়ারি আসে, তা একটা দরজা খোলা রেখে যায়। সময় থাকতে যে শোনে, তাকে ওই বর্ণনার মানুষ হতেই হবে এমন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "My Plans Are in the Count",
          "bn": "আমার পরিকল্পনাও হিসাবে আছে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse, and none reports an occasion for its coming down. Its limits need saying plainly. It speaks of people who schemed against Allah's messengers and of those in Makkah who did the same. Nobody today may be branded a schemer with it, and it does not ask us to suspect a plot behind every closed door. Knowing what each soul earns is said of Allah; it was never handed to us.",
            "bn": "এখানে পড়া কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও জানায়নি। আয়াতটির সীমা সোজাসুজি বলে রাখা দরকার। এতে তাদের কথা, যারা আল্লাহর রাসূলদের বিরুদ্ধে চক্রান্ত করেছিল, আর মক্কার সেই লোকদের কথা, যারা একই কাজ করেছে। এটি দেখিয়ে আজ কাউকে চক্রান্তকারী বলে দাগানো যাবে না। প্রতিটি বন্ধ দরজার পেছনে ষড়যন্ত্র সন্দেহ করতেও এ আয়াত বলে না। কে কী কামাই করছে, সে জ্ঞান আল্লাহর, আমাদের হাতে তা কখনো দেওয়া হয়নি।"
          },
          {
            "en": "The last thought is this article's own. The verse says every soul, so the reader is inside it too. I may never plot against a prophet, yet I can arrange for a colleague to be left out, pass on half a story, or ask a question whose answer I have already decided to reject. Each of these is earned, and each is known. I mean what I choose to do, not a thought that crosses my mind unasked. Would I bring this plan to Allah in du'a tonight? If not, I can drop it now. If it is already done, I can repent and mend what I can.",
            "bn": "শেষ ভাবনাটা এ লেখার নিজের। আয়াত বলেছে প্রতিটি প্রাণ, কাজেই পাঠকও এর ভেতরে। কোনো নবীর বিরুদ্ধে চক্রান্ত আমি হয়তো কখনো করব না। কিন্তু একজন সহকর্মীকে বাদ ফেলার ব্যবস্থা আমি করতে পারি, অর্ধেক কথা ছড়াতে পারি, এমন প্রশ্নও করতে পারি যার জবাব না মানার সিদ্ধান্ত আগেই নিয়ে রেখেছি। এর প্রতিটিই আমার কামাই, প্রতিটিই তাঁর জানা। বলছি সেই কাজের কথা, যা আমি নিজে বেছে নিই, না চাইতেই মনে এসে পড়া ভাবনার কথা নয়। আজ রাতে দোয়ায় এ পরিকল্পনা কি আল্লাহর সামনে তুলতে পারব? না পারলে এখনই তা বাদ দিতে পারি। আর কাজটা হয়ে গিয়ে থাকলে তওবা করতে পারি, যতটা পারি শুধরেও নিতে পারি।"
          }
        ]
      }
    ]
  },
  "13:43": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Closing Charge",
          "bn": "সূরার শেষ অভিযোগ"
        },
        "p": [
          {
            "en": "Ar-Ra'd closes on a sentence of denial: wa yaqulu alladhina kafaru lasta mursalan, and those who disbelieve say, you are not sent as a messenger. The surah has already recorded their demand twice, in 13:7 and again in 13:27: why has no sign been sent down to him from his Lord? Now the demand hardens into a verdict. At-Tabari reads the words as their calling him a liar and rejecting his prophethood, and through Qatada he names the speakers as the polytheists of Quraysh.",
            "bn": "সূরা রা'দ শেষ হচ্ছে অস্বীকারের এক বাক্য দিয়ে: ওয়া ইয়াকূলুল্লাযীনা কাফারূ লাসতা মুরসালা, আর কাফিররা বলে, তুমি প্রেরিত নও। তাদের দাবি সূরাটি আগেই দুবার তুলে ধরেছে, ১৩:৭ আয়াতে, আবার ১৩:২৭ আয়াতে: তাঁর রবের কাছ থেকে তাঁর উপর কোনো নিদর্শন নাযিল হয় না কেন? এবার সেই দাবি জমে গিয়ে রায় হয়ে দাঁড়াল। তাবারীর ব্যাখ্যায় কথাটা ছিল তাঁকে মিথ্যাবাদী বলা আর তাঁর নবুওয়াত অস্বীকার করা। কাতাদার সূত্রে তিনি বক্তাদের পরিচয়ও দেন: কুরাইশের মুশরিকরা।"
          },
          {
            "en": "Al-Qurtubi fills in what the charge meant: you are neither a prophet nor a messenger, you are only making it up. He also gives the reason they said it: he had not brought them what they had proposed. Then the answer is placed in the mouth of the Prophet ﷺ with qul, say. It offers no new sign and no debate about the old ones. It names a witness, and with that the surah ends. Ibn Kathir and as-Sa'di both mark this verse as the end of their commentary on ar-Ra'd.",
            "bn": "অভিযোগের অর্থ কুরতুবী খুলে বলেন। তাদের কথা ছিল: তুমি নবীও নও, রাসূলও নও, তুমি কেবল নিজে বানিয়ে বলছ। কেন বলল, সেটাও তিনি জানান: তারা যা যা দাবি করেছিল, তিনি তা এনে দেননি। এরপর জবাবটা তুলে দেওয়া হলো নবী ﷺ-এর মুখে, কুল শব্দ দিয়ে: বলো। নতুন কোনো নিদর্শন নেই, পুরোনোগুলো নিয়ে তর্কও নেই। জবাবে শুধু একজন সাক্ষীর নাম, আর সেখানেই সূরার সমাপ্তি। ইবন কাসীর ও সা'দী দুজনেই এ আয়াতে এসে সূরা রা'দের তাফসীর শেষ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Witness Over Both Parties",
          "bn": "দুই পক্ষের উপরই সাক্ষী"
        },
        "p": [
          {
            "en": "Qul kafa bi-llahi shahidan bayni wa baynakum: say, Allah is enough as a witness between me and you. At-Tabari glosses kafa bi-llahi as hasbiya Allah, Allah is sufficient for me, and shahidan as a witness, and he spells out between me and you as over me and over you: to my truthfulness and to your lying. Al-Qurtubi gives the same pair in the same words. The Muyassar's paraphrase keeps it too: say to them, Allah is enough as witness to my truth and your falsehood.",
            "bn": "কুল কাফা বিল্লাহি শাহীদাম বাইনী ওয়া বাইনাকুম: বলো, আমার আর তোমাদের মাঝে সাক্ষী হিসেবে আল্লাহই যথেষ্ট। তাবারী কাফা বিল্লাহ-র অর্থ করেন হাসবিয়াল্লাহ, আমার জন্য আল্লাহই যথেষ্ট। শাহীদ মানে সাক্ষী। আর 'আমার ও তোমাদের মাঝে' কথাটা তিনি ভেঙে বলেন: আমার উপরও, তোমাদের উপরও। আমি যে সত্য বলছি, আর তোমরা যে মিথ্যা বলছ, দুটোরই সাক্ষী তিনি। কুরতুবী হুবহু এই জোড়াটাই দেন। মুয়াসসারের সরল ভাষ্যেও একই কথা: তাদের বলো, আমার সত্যতা আর তোমাদের মিথ্যার সাক্ষী হিসেবে আল্লাহই যথেষ্ট।"
          },
          {
            "en": "Ibn Kathir divides the testimony in two. Allah is witness over me, he has the Prophet ﷺ say, in the message I conveyed from Him, and witness over you who deny, in the slander you invent. Al-Baghawi names what is being witnessed: that I am His messenger to you. Read this way, the sentence is not a plea for the listeners' agreement. It takes the case out of their hands and places it before a Judge who already holds the evidence on both sides.",
            "bn": "ইবন কাসীর সাক্ষ্যটাকে দুই ভাগে ভাগ করেন। তাঁর ব্যাখ্যায় নবী ﷺ বলছেন: আল্লাহ আমার উপর সাক্ষী, তাঁর কাছ থেকে যে বার্তা আমি পৌঁছে দিয়েছি সে ব্যাপারে। আর হে অস্বীকারকারীরা, তোমাদের উপরও তিনি সাক্ষী, তোমরা যে অপবাদ রটাচ্ছ সে ব্যাপারে। বাগাভী বলে দেন সাক্ষ্যের বিষয়টা কী: আমি তোমাদের কাছে তাঁর রাসূল। এভাবে পড়লে বাক্যটা শ্রোতাদের সম্মতি চাওয়ার আবেদন থাকে না। মামলাটা তাদের হাত থেকে তুলে নিয়ে এমন এক বিচারকের সামনে রাখা হলো, দুই পক্ষের সব প্রমাণ যাঁর কাছে আগে থেকেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Word, Deed and Leaving It Stand",
          "bn": "কথা, কাজ আর মেনে নেওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di reads the command as an answer to a challenge: say this to them if they ask for a witness to your claim. Then he explains how Allah bears that witness, in three ways: by His word, by His act, and by His iqrar, His letting the claim stand. His word is what He revealed to the most truthful of His creation, by which the message is established. His act is the support and victory He gave His Messenger, beyond the power of the Messenger, his companions and his followers; as-Sa'di calls this testimony by deed.",
            "bn": "সা'দী আদেশটাকে দেখেন এক চ্যালেঞ্জের জবাব হিসেবে: তারা যদি তোমার দাবির পক্ষে সাক্ষী চায়, তাদের এ কথা বলো। তারপর তিনি দেখান, আল্লাহ এ সাক্ষ্য দেন তিনটি উপায়ে: কথায়, কাজে আর ইকরারে, অর্থাৎ দাবিটাকে টিকে থাকতে দিয়ে। কথার সাক্ষ্য হলো সেই ওহি, যা তিনি তাঁর সৃষ্টির সবচেয়ে সত্যবাদী মানুষটির কাছে পাঠিয়েছেন, আর যা দিয়ে রিসালাত প্রমাণিত হয়। কাজের সাক্ষ্য হলো রাসূলকে দেওয়া তাঁর সাহায্য ও বিজয়। সে বিজয় রাসূল, তাঁর সাহাবি ও অনুসারীদের সাধ্যের বাইরে ছিল। সা'দী একে বলেন কাজের মাধ্যমে দেওয়া সাক্ষ্য।"
          },
          {
            "en": "The third way is the subtlest. The Messenger told people, as from Allah, that he was His messenger and that they were commanded to follow him, with Allah's pleasure and honour for whoever did and His anger and the Fire for whoever did not, and Allah let that stand. Had he fabricated some sayings against Him, as-Sa'di reasons, Allah would have hastened punishment upon him. On this reading, Allah's leaving a claim of that size unpunished is itself part of the testimony the verse invokes.",
            "bn": "তৃতীয় পথটা সবচেয়ে সূক্ষ্ম। রাসূল আল্লাহর পক্ষ থেকে মানুষকে জানিয়েছেন যে তিনি তাঁর রাসূল, মানুষকে তাঁর অনুসরণের আদেশ দেওয়া হয়েছে। যে অনুসরণ করবে তার জন্য আল্লাহর সন্তুষ্টি ও সম্মান, যে করবে না তার জন্য তাঁর ক্রোধ ও জাহান্নাম। আর আল্লাহ সে কথা টিকে থাকতে দিয়েছেন। সা'দীর যুক্তি: তিনি যদি আল্লাহর নামে কিছু কথা বানিয়ে বলতেন, আল্লাহ দ্রুত তাঁকে শাস্তি দিতেন। এ ব্যাখ্যায় এত বড় একটা দাবিকে শাস্তি ছাড়া টিকে থাকতে দেওয়াটাই আয়াতে উল্লিখিত সাক্ষ্যের একটা অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Holders of the Earlier Books",
          "bn": "আগের কিতাবের ধারকেরা"
        },
        "p": [
          {
            "en": "Then wa man 'indahu 'ilmu l-kitab: and whoever has knowledge of the Book. At-Tabari explains the grammar of this reading, the reading of the great cities. Man, whoever, stands in the genitive, joined to the name of Allah, so the sentence runs: Allah is enough as witness, and so are those who have knowledge of the Book. The Book here, he says, means the scriptures revealed before the Qur'an, such as the Torah and the Injil, and it was on this reading that the commentators explained the verse.",
            "bn": "এরপর ওয়া মান ইন্দাহূ ইলমুল কিতাব: আর যার কাছে কিতাবের জ্ঞান আছে। এটি বড় বড় শহরের কারীদের কিরাআত, আর তাবারী এর ব্যাকরণ বুঝিয়ে দেন। মান, অর্থাৎ যে, শব্দটি এখানে যেরযুক্ত অবস্থায়, আল্লাহর নামের সঙ্গে যুক্ত। ফলে বাক্যটা দাঁড়ায়: সাক্ষী হিসেবে আল্লাহ যথেষ্ট, আর যাদের কাছে কিতাবের জ্ঞান আছে তারাও। তাবারী বলেন, কিতাব এখানে কুরআনের আগে নাযিল হওয়া কিতাবগুলো, যেমন তাওরাত ও ইঞ্জীল। মুফাসসিররা আয়াতের ব্যাখ্যা করেছেন এই কিরাআত ধরেই।"
          },
          {
            "en": "Within that reading the names differ. From Ibn 'Abbas, through al-'Awfi's chain, at-Tabari gives: they are the People of the Book, from the Jews and the Christians. From Qatada he gives two forms. In one, they are people of the Book who bore witness to the truth, affirmed it and knew that Muhammad ﷺ was Allah's messenger, among them, it is reported, 'Abd Allah ibn Salam. In the other, they included 'Abd Allah ibn Salam, Salman al-Farisi and Tamim ad-Dari. Abu Salih, he adds, said a man of humankind, without naming him.",
            "bn": "এই কিরাআতের ভেতরেও নাম নিয়ে ভিন্নতা আছে। আওফীর সনদে ইবন আব্বাস (রাঃ) থেকে তাবারী আনেন: তারা আহলে কিতাব, ইহুদি ও খ্রিস্টানদের মধ্য থেকে। কাতাদা থেকে তিনি দুই রকম বর্ণনা দেন। এক বর্ণনায় তারা আহলে কিতাবের সেই লোকেরা, যারা সত্যের পক্ষে সাক্ষ্য দিত, তা স্বীকার করত, আর জানত যে মুহাম্মাদ ﷺ আল্লাহর রাসূল। বলা হয়, তাদের মধ্যে ছিলেন আবদুল্লাহ ইবন সালাম (রাঃ)। অন্য বর্ণনায় তাদের মধ্যে ছিলেন আবদুল্লাহ ইবন সালাম, সালমান ফারসী ও তামীম দারী (রাঃ)। তাবারী আরও জানান, আবু সালিহ শুধু বলেছেন: মানুষের মধ্যে একজন, নাম বলেননি।"
          },
          {
            "en": "Al-Qurtubi adds the Negus and his companions to that list, from Qatada and Sa'id ibn Jubayr, and states the reason for the appeal: the polytheists of the Arabs used to turn to the People of the Book, those of them who had believed, for explanations, so their witness cut off the opponents' claim. As-Sa'di widens it into a rule. Every matter takes its witnesses from the people who know it best, and the People of the Book were the people of this matter, unlike the unlettered polytheists, whose testimony on it would be worth nothing.",
            "bn": "কুরতুবী কাতাদা ও সাঈদ ইবন জুবাইরের সূত্রে এ তালিকায় যোগ করেন নাজাশী ও তাঁর সঙ্গীদের। এই সাক্ষী ডাকার কারণও তিনি বলেন। আরবের মুশরিকরা ব্যাখ্যার জন্য আহলে কিতাবের কাছে, তাদের মধ্যে যারা ঈমান এনেছিল তাদের কাছে, যেত। তাই তাদের সাক্ষ্য প্রতিপক্ষের কথার মুখ বন্ধ করে দিত। সা'দী একে একটা সাধারণ নিয়মে পরিণত করেন। প্রতিটি বিষয়ের সাক্ষী নিতে হয় সে বিষয় যারা সবচেয়ে ভালো জানে তাদের থেকে। এ বিষয়ের লোক ছিল আহলে কিতাব। আরবের নিরক্ষর মুশরিকরা নয়, এ বিষয়ে তাদের সাক্ষ্যের কোনো মূল্য নেই, কারণ তাদের সে জ্ঞানই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Salam's Own Account",
          "bn": "ইবন সালামের নিজের বয়ান"
        },
        "p": [
          {
            "en": "At-Tabari opens his reports on this verse with 'Abd Allah ibn Salam himself saying, it was revealed about me, and al-Qurtubi cites the fuller account from at-Tirmidhi. Jami' at-Tirmidhi 3256 gives it, in its translator's English, from the nephew of 'Abd Allah ibn Salam: \"When they were after 'Uthman, 'Abdullah bin Salam came, and 'Uthman said to him: 'What did you come for?' He said: 'I came to assist you.' He said: 'Go to the people to repel their advances against me. For verily your going is better to me than your entering here.'\"",
            "bn": "এ আয়াতে তাবারীর প্রথম বর্ণনাটাই আবদুল্লাহ ইবন সালাম (রাঃ)-এর নিজের কথা: এটি আমার ব্যাপারে নাযিল হয়েছে। কুরতুবী পুরো ঘটনাটা আনেন তিরমিযী থেকে। জামে তিরমিযী ৩২৫৬-এ আবদুল্লাহ ইবন সালামের ভাতিজা থেকে বর্ণিত: \"উসমান (রাঃ)-কে যখন হত্যার চেষ্টা চলছিল, আবদুল্লাহ ইবন সালাম এলেন। উসমান তাঁকে বললেন, কেন এসেছেন? তিনি বললেন, আপনাকে সাহায্য করতে এসেছি। উসমান বললেন, লোকদের কাছে বেরিয়ে যান, ওদের আমার কাছ থেকে হটিয়ে দিন। আপনি ভেতরে থাকার চেয়ে বাইরে থাকাই আমার জন্য বেশি ভালো।\""
          },
          {
            "en": "He said: \"So 'Abdullah bin Salam went to the people and said: 'O you people! During Jahiliyyah I was named so-and-so, then the Messenger of Allah (ﷺ) named me 'Abdullah, and some Ayat from the Book of Allah were revealed about me. (The following) was revealed about me: 'A witness from among the Children of Isra'il has testified to something similar, and believed while you rejected. Verily, Allah does not guide the wrongdoing people. (46:10)' And (the following) was revealed about me: 'Sufficient as a witness between me and you is Allah, and those too who have knowledge of the Scripture. (13:43)'",
            "bn": "বর্ণনাকারী বলেন: \"আবদুল্লাহ লোকদের কাছে বেরিয়ে এসে বললেন: হে লোকসকল, জাহিলিয়াতে আমার নাম ছিল অমুক। রাসূলুল্লাহ ﷺ আমার নাম রাখলেন আবদুল্লাহ। আল্লাহর কিতাবের কয়েকটি আয়াত আমার ব্যাপারে নাযিল হয়েছে। আমার ব্যাপারে নাযিল হয়েছে: 'বনী ইসরাঈলের একজন সাক্ষী এর অনুরূপ বিষয়ে সাক্ষ্য দিয়ে ঈমান এনেছে, আর তোমরা অহংকার করেছ। নিশ্চয়ই আল্লাহ জালিম সম্প্রদায়কে হিদায়াত দেন না।' (৪৬:১০) আর আমার ব্যাপারে নাযিল হয়েছে: 'বলো, আমার ও তোমাদের মাঝে সাক্ষী হিসেবে আল্লাহই যথেষ্ট, আর যার কাছে কিতাবের জ্ঞান আছে সে-ও।' (১৩:৪৩)"
          },
          {
            "en": "\"Allah has sheathed the sword from you and the angels are your neighbors in this city of yours, the one in which the Revelation came to your Prophet. But by Allah! (Fear) Allah regarding this man; if you kill him, then by Allah! If you kill him, then you will cause the angels to remove your goodness from you, and to raise Allah's sheathed sword against you, such that it will never be sheathed again until the Day of Resurrection.'\" He said: \"They said: 'Kill the Jew and kill 'Uthman.'\" At-Tirmidhi grades it hasan gharib.",
            "bn": "\"আল্লাহর একটি তলোয়ার তোমাদের থেকে খাপে ঢাকা আছে। আর তোমাদের এই শহরে, যেখানে তোমাদের নবী এসে থেকেছেন, ফেরেশতারা তোমাদের প্রতিবেশী হয়ে আছেন। আল্লাহকে ভয় করো, আল্লাহকে ভয় করো এই মানুষটির ব্যাপারে, তাঁকে হত্যা কোরো না। আল্লাহর কসম, যদি তাঁকে হত্যা করো, তবে নিজেদের প্রতিবেশী ফেরেশতাদের তাড়িয়ে দেবে, আর আল্লাহর খাপে ঢাকা তলোয়ার নিজেদের উপর টেনে বের করবে, যা কিয়ামত পর্যন্ত আর খাপে ঢুকবে না।\" বর্ণনাকারী বলেন: \"তখন তারা বলল, ইহুদিকে হত্যা করো, উসমানকে হত্যা করো।\" তিরমিযী একে হাসান গরীব বলেছেন।"
          },
          {
            "en": "That opening report of at-Tabari runs through the same chain, from 'Abd al-Malik ibn 'Umayr through Ibn Salam's nephew. It did not settle the question for the commentators, who still record the objection taken up next. Its last words belong to the men besieging 'Uthman, and they describe those men alone: the abuse they shouted at Ibn Salam licenses nothing against any people, and the narration sets him on 'Uthman's side.",
            "bn": "এ আয়াতে তাবারীর প্রথম বর্ণনাটিও একই সনদে এসেছে: আবদুল মালিক ইবন উমাইর থেকে, ইবন সালামের ভাতিজার মাধ্যমে। মুফাসসিরদের কাছে এতেই প্রশ্নের মীমাংসা হয়ে যায়নি। তাই পরের অংশের আপত্তিটা তাঁরা লিখে রেখেছেন। বর্ণনার শেষ কথাগুলো উসমান (রাঃ)-কে ঘেরাও করে রাখা লোকদের। সে কথা শুধু তাদেরই চেহারা দেখায়। ইবন সালামের উদ্দেশে তাদের ছোড়া গালি কোনো জাতির বিরুদ্ধে কিছুরই অনুমতি দেয় না। আর বর্ণনাটি তাঁকে দাঁড় করায় উসমানের পাশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkan Verse, Later Convert",
          "bn": "মক্কী আয়াত, পরে ইসলাম গ্রহণ"
        },
        "p": [
          {
            "en": "At-Tabari reports, by two chains from Abu Bishr, that he asked Sa'id ibn Jubayr whether whoever has knowledge of the Book was 'Abd Allah ibn Salam, and Sa'id replied: how, when this surah is Makkan? Al-Baghawi adds that ash-Sha'bi rejected it on the same ground. Ibn Kathir reports the Ibn Salam view from Mujahid and calls it gharib, strange, because the verse is Makkan and Ibn Salam accepted Islam on the Prophet's ﷺ arrival in Madina. Al-Qurtubi, through ath-Tha'labi, transmits the Abu Bishr exchange with the roles reversed.",
            "bn": "তাবারী আবু বিশরের দুটি সনদে জানান, তিনি সাঈদ ইবন জুবাইরকে জিজ্ঞেস করেছিলেন, যার কাছে কিতাবের জ্ঞান আছে, সে কি আবদুল্লাহ ইবন সালাম? সাঈদ বললেন: তা কী করে হয়, এ সূরা তো মক্কী! বাগাভী জানান, শা'বীও একই কারণে কথাটা মানেননি। ইবন কাসীর মুজাহিদ থেকে ইবন সালামের মতটি এনে একে গরীব, অর্থাৎ অদ্ভুত বলেন। কারণ আয়াতটি মক্কী, আর ইবন সালাম ইসলাম গ্রহণ করেন নবী ﷺ মদীনায় আসার একেবারে শুরুতে। কুরতুবী সা'লাবীর সূত্রে আবু বিশরের এই কথোপকথন আনেন উল্টো চেহারায়: সেখানে প্রশ্নকারী আপত্তি তোলেন, আর সাঈদ নাম বলেন ইবন সালামের।"
          },
          {
            "en": "Others do not treat the objection as decisive. Al-Qurtubi answers that nothing prevents something being revealed about Ibn Salam while its wording takes in all the believers. He finds support in the passage's order: those who disbelieve are Quraysh, so those with knowledge of the Book are the believers among the Jews and Christians, nearer to knowing prophethood and scripture than idol-worshippers. Ibn Kathir takes another route. Man 'indahu, he says, is a generic noun covering the scholars of the People of the Book who find the description of Muhammad ﷺ in their earlier books, and he cites 7:157 and 26:197.",
            "bn": "সবাই অবশ্য আপত্তিটাকে চূড়ান্ত মনে করেননি। কুরতুবীর জবাব: কোনো আয়াত ইবন সালামের ব্যাপারে নাযিল হলো, আর তার শব্দ সব মুমিনকে শামিল করল, এতে বাধা নেই। আয়াতের বিন্যাসেও তিনি সমর্থন পান। কাফির বলতে এখানে কুরাইশ। তাহলে কিতাবের জ্ঞানওয়ালারা হলেন ইহুদি ও খ্রিস্টানদের মধ্যে যারা ঈমান এনেছেন, মূর্তিপূজারীদের চেয়ে নবুওয়াত ও কিতাব চেনায় যারা বেশি কাছের। ইবন কাসীর ভিন্ন পথ ধরেন। তাঁর মতে মান ইন্দাহূ একটি জাতিবাচক শব্দ। এর মধ্যে পড়েন আহলে কিতাবের সেই আলিমরা, যারা নিজেদের আগের কিতাবে মুহাম্মাদ ﷺ-এর বর্ণনা পান। প্রমাণ হিসেবে তিনি ৭:১৫৭ ও ২৬:১৯৭ আয়াত আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Min in Place of Man",
          "bn": "মান-এর জায়গায় মিন"
        },
        "p": [
          {
            "en": "A second dispute concerns the reading itself. At-Tabari reports that a group of early authorities read wa min 'indihi 'ulima l-kitab, from Him the Book was made known, and gives it from Ibn 'Abbas through Sa'id ibn Jubayr, from Mujahid, from al-Hasan and from ad-Dahhak; Sa'id, in the report that carries his objection, read it so. Al-Baghawi gives Ibn 'Abbas's reading as min 'indihi, from Him, and al-Hasan's and Sa'id's with the passive 'ulima, citing 18:65 and 55:2. Al-Qurtubi reports al-Hasan, Mujahid and ad-Dahhak saying the one meant is Allah Himself.",
            "bn": "দ্বিতীয় মতভেদটা কিরাআত নিয়েই। তাবারী জানান, পূর্বসূরিদের একটি দল পড়তেন ওয়া মিন ইন্দিহী উলিমাল কিতাব, অর্থাৎ তাঁর কাছ থেকেই কিতাবের জ্ঞান দেওয়া হয়েছে। এই পাঠ তিনি আনেন সাঈদ ইবন জুবাইরের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে, আর মুজাহিদ, হাসান বসরী ও দাহহাক থেকে। যে বর্ণনায় সাঈদের আপত্তি আছে, সেখানেই আছে যে তিনি এভাবে পড়তেন। বাগাভী ইবন আব্বাসের পাঠ দেন মিন ইন্দিহী, তাঁর কাছ থেকে। আর হাসান ও সাঈদের পাঠ দেন কর্মবাচ্য উলিমা দিয়ে, সমর্থনে আনেন ১৮:৬৫ ও ৫৫:২ আয়াত। কুরতুবী জানান, হাসান, মুজাহিদ ও দাহহাকের মতে এখানে উদ্দেশ্য স্বয়ং আল্লাহ।"
          },
          {
            "en": "Al-Qurtubi records two more views. Through al-Qushayri he reports one from Ibn 'Abbas, that the one with knowledge of the Book is Jibril (AS). Another holds that it means all the believers. Ibn al-'Arabi accepts this, since every believer knows the Book, perceives its inimitability and bears witness to the truthfulness of the Prophet ﷺ, and al-Qurtubi adds that the Book is then the Qur'an. Mujahid himself appears on more than one side: at-Tabari has him naming Ibn Salam by some chains and saying it is Allah by others.",
            "bn": "কুরতুবী আরও দুটি মত লিখে রাখেন। কুশাইরীর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি মত: কিতাবের জ্ঞান যাঁর কাছে, তিনি জিবরীল (আঃ)। আরেক মতে এর অর্থ সব মুমিন। ইবনুল আরাবী এ মতটি মেনে নেন। কারণ প্রত্যেক মুমিন কিতাব জানে, এর অলৌকিকতা বোঝে, আর নবী ﷺ-এর সত্যতার সাক্ষ্য দেয়। কুরতুবী যোগ করেন, তাহলে কিতাব মানে কুরআন। মুজাহিদকে অবশ্য একাধিক পক্ষে পাওয়া যায়। তাবারীর কয়েকটি সনদে তিনি ইবন সালামের নাম বলেন, অন্য কয়েকটিতে বলেন, তিনি আল্লাহ।"
          },
          {
            "en": "At-Tabari mentions a report tracing the min reading to the Prophet ﷺ and judges it without basis among al-Zuhri's reliable students; Ibn Kathir names a weak narrator in it and says it is not established. At-Tabari then prefers the reading of the readers of the Hijaz, Sham and Iraq, wa man 'indahu 'ilmu l-kitab, and the interpretation built on it, since a reading they agree on has the better claim. The preference is his; the views are set out here side by side.",
            "bn": "তাবারী এমন একটি বর্ণনার কথা বলেন, যা মিন পাঠটিকে নবী ﷺ পর্যন্ত পৌঁছায়। তাঁর রায়: যুহরীর নির্ভরযোগ্য শিষ্যদের কাছে এর কোনো ভিত্তি নেই। ইবন কাসীর এর সনদে একজন দুর্বল বর্ণনাকারীর নাম বলেন, আর বলেন, বর্ণনাটি প্রমাণিত নয়। এরপর তাবারী হিজায, শাম ও ইরাকের কারীদের পাঠ ওয়া মান ইন্দাহূ ইলমুল কিতাব এবং তার ভিত্তিতে দাঁড়ানো ব্যাখ্যাকেই অগ্রাধিকার দেন। কারণ যে পাঠে তাঁরা একমত, সেটাই সঠিক হওয়ার বেশি হকদার। এ পছন্দ তাঁর নিজের। এখানে মতগুলো পাশাপাশি রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Enough, Whoever Else Refuses",
          "bn": "আর কেউ না মানলেও যথেষ্ট"
        },
        "p": [
          {
            "en": "The verse calls on People of the Book as witnesses for the Prophet ﷺ; it does not set them up as opponents. Its reproach falls on those who said you are not sent, whom the commentators fetched here identify as the polytheists of Quraysh or of the Arabs. It describes what it describes, in its own setting, and it licenses nothing against any living person or community, Jews and Christians today included.",
            "bn": "আয়াতটি আহলে কিতাবকে ডাকে নবী ﷺ-এর পক্ষে সাক্ষী হিসেবে, প্রতিপক্ষ হিসেবে দাঁড় করায় না। এর তিরস্কার তাদের উপর, যারা বলেছিল তুমি প্রেরিত নও। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলোর ভাষায় তারা কুরাইশ বা আরবের মুশরিক। আয়াত যা বর্ণনা করে, নিজের প্রেক্ষাপটে তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আজকের ইহুদি ও খ্রিস্টানদের বিরুদ্ধেও, এটি কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "Placed at the end of ar-Ra'd, the sentence completes the instruction of 13:40: upon you is only the conveying, and upon Us is the reckoning. The Prophet ﷺ is not told to win the argument. He is told to name his witness and leave the case with Him. For a reader whose word is doubted, the verse sets out a posture: say what is true, rely on Him who sees it, ask those who actually know, and do not make the listener's verdict the measure of whether the work was worth doing.",
            "bn": "সূরা রা'দের শেষে বসানো এই বাক্য ১৩:৪০ আয়াতের নির্দেশটাকে পূর্ণ করে: তোমার দায়িত্ব শুধু পৌঁছে দেওয়া, হিসাব নেওয়া আমার কাজ। নবী ﷺ-কে তর্কে জিততে বলা হয়নি। বলা হয়েছে সাক্ষীর নাম বলতে, তারপর মামলা তাঁর হাতে ছেড়ে দিতে। যার কথায় মানুষ সন্দেহ করে, তার জন্য আয়াতটি এক অবস্থান দেখিয়ে দেয়। সত্যটা বলুন। যিনি সব দেখেন, তাঁর উপর ভরসা রাখুন। যারা সত্যিই জানে, তাদের জিজ্ঞেস করুন। আর কাজটা করার মতো ছিল কি না, তা মাপার মানদণ্ড শ্রোতার রায়কে বানাবেন না।"
          }
        ]
      }
    ]
  }
});
