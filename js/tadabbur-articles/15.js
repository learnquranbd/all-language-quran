/**
 * Tadabbur long-form articles — surah 15.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "15:1": {
    "sections": [
      {
        "h": {
          "en": "Six Words at the Threshold",
          "bn": "দোরগোড়ায় ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Surat al-Hijr opens with six words. The first is three letters read out by their names, Alif, Lam, Ra. Then comes tilka ayatu al-kitabi wa-qur'anin mubin: these are the verses of the Book and of a clear Qur'an. Al-Baghawi heads the surah as Meccan, and the abridged Ibn Kathir says it was revealed in Makkah. The same three letters open Yunus, Hud, Yusuf and Ibrahim as well, and in 10:1 and 12:1 they are followed, as here, by tilka ayatu al-kitab.",
            "bn": "সূরা হিজরের শুরু ছয়টি শব্দে। প্রথমটি তিনটি হরফ, যা পড়া হয় নাম ধরে: আলিফ, লাম, রা। তারপর আসে তিলকা আয়াতুল কিতাবি ওয়া কুরআনিম মুবীন: এগুলো কিতাবের আয়াত, আর এক সুস্পষ্ট কুরআনের। বাগাভী সূরাটিকে মাক্কী বলে শুরু করেন, আর ইবন কাসীরের সংক্ষিপ্ত সংস্করণ বলে, এটি মক্কায় নাজিল হয়েছে। এই তিন হরফ দিয়েই শুরু হয়েছে সূরা ইউনুস, হুদ, ইউসুফ ও ইবরাহীম। ১০:১ ও ১২:১ আয়াতেও হরফগুলোর ঠিক পরে এখানকার মতো আসে তিলকা আয়াতুল কিতাব।"
          },
          {
            "en": "One small difference is visible on the page. In 12:1 the word mubin, clear, describes the Book; here it describes the Qur'an, and the Book stands alone. What follows the verse is how this Book was received: a wish that comes too late in 15:2, a command in 15:3 to leave the mockers to their eating and enjoyment, and the taunt of 15:6 that the one receiving the Reminder is mad. This article stays at the doorway: the letters, the pairing of Book and Qur'an, and the word mubin.",
            "bn": "পাতার উপরেই একটা ছোট পার্থক্য চোখে পড়ে। ১২:১ আয়াতে মুবীন, মানে সুস্পষ্ট, শব্দটি কিতাবের বিশেষণ। এখানে তা কুরআনের বিশেষণ, আর কিতাব শব্দটি একা দাঁড়িয়ে। আয়াতের পরে আসে এই কিতাবকে মানুষ কীভাবে নিয়েছিল তার কথা। ১৫:২ আয়াতে এক আকাঙ্ক্ষা, যা আসবে বড় দেরিতে। ১৫:৩ আয়াতে আদেশ, বিদ্রূপকারীদের খাওয়া আর ভোগে মত্ত থাকতে ছেড়ে দাও। আর ১৫:৬ আয়াতে সেই খোঁচা, যার উপর যিকর নাজিল হয়েছে সে পাগল। এই লেখা দোরগোড়াতেই থাকবে: হরফগুলো, কিতাব ও কুরআনের জোড়, আর মুবীন শব্দটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge Returned to Its Owner",
          "bn": "যাঁর জ্ঞান, তাঁর কাছেই ফেরত"
        },
        "p": [
          {
            "en": "At-Tabari and the Muyassar do not explain the letters here; both say they already discussed them earlier, the Muyassar pointing back to the opening of al-Baqara. Ibn Kathir's text on this verse is a long survey, and it opens with a plain statement: the commentators differed. Some said these letters are among what Allah kept to Himself in His knowledge, so they returned their knowledge to Allah and did not explain them. Ibn Kathir notes that al-Qurtubi reports this from Abu Bakr, 'Umar, 'Uthman, 'Ali and Ibn Mas'ud, that ash-Sha'bi, Sufyan ath-Thawri and ar-Rabi' ibn Khuthaym said it, and that Ibn Hibban chose it.",
            "bn": "তাবারী ও মুয়াসসার এখানে হরফগুলোর ব্যাখ্যায় যান না। দুজনেই বলেন, আগেই এ নিয়ে কথা হয়ে গেছে, আর মুয়াসসার পাঠককে ফেরত পাঠায় সূরা বাকারার শুরুতে। ইবন কাসীরের লেখা এ আয়াতে দীর্ঘ এক পর্যালোচনা, আর শুরুতেই তিনি সোজা বলে দেন: তাফসীরকারেরা এ বিষয়ে একমত নন। একদল বলেছেন, এই হরফগুলো সেই জ্ঞানের অংশ, যা আল্লাহ নিজের কাছে রেখে দিয়েছেন। তাই তাঁরা এর জ্ঞান আল্লাহর কাছে সোপর্দ করেছেন, ব্যাখ্যা করেননি। ইবন কাসীর জানান, কুরতুবী এ মত বর্ণনা করেছেন আবু বকর, উমর, উসমান, আলী ও ইবন মাসউদ (রাঃ) থেকে। শা'বী, সুফিয়ান সাওরী ও রাবী ইবন খুসাইমও এ কথা বলেছেন, আর ইবন হিব্বান এটিই গ্রহণ করেছেন।"
          },
          {
            "en": "Ibn Kathir then quotes a summary by a scholar he leaves unnamed. These letters, it says, were not sent down in vain or to no purpose, and whoever claims the Qur'an holds something recited as worship with no meaning at all has made a grave mistake. They have a meaning in reality. If something sound reaches us about them from the Prophet, protected from error, we say it; if not, we stop where we stopped and say, we believe in it, all is from our Lord, the words of 3:7. The scholars never agreed on a single meaning; whoever sees a view proved follows it, and the rest wait.",
            "bn": "এরপর ইবন কাসীর এক আলিমের সারকথা উদ্ধৃত করেন, যাঁর নাম তিনি বলেননি। সেই সারকথা বলছে, এই হরফগুলো আল্লাহ অনর্থক বা উদ্দেশ্যহীনভাবে নাজিল করেননি। যে দাবি করে, কুরআনে এমন কিছু আছে যা শুধু ইবাদত হিসেবে পড়া হয় অথচ তার কোনো অর্থই নেই, সে মারাত্মক ভুল করেছে। বাস্তবে এগুলোর অর্থ আছে। নিষ্পাপ নবী ﷺ থেকে এ বিষয়ে সহীহ কিছু পৌঁছালে আমরা তা-ই বলব। না পৌঁছালে যেখানে থামার সেখানেই থামব, আর বলব: আমরা এতে ঈমান এনেছি, সবই আমাদের রবের পক্ষ থেকে। এ কথাটি ৩:৭ আয়াতের। আলিমেরা নির্দিষ্ট এক অর্থে একমত হননি। যার কাছে কোনো মত দলিলে প্রমাণিত মনে হয়, সে তা মানবে, বাকিরা অপেক্ষা করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Called Out",
          "bn": "নাম ধরে ডাকা সূরা"
        },
        "p": [
          {
            "en": "Among those who did explain the letters, a frequent answer is that they are names. In al-Qurtubi, Qatada says Alif Lam Ra is the name of the surah, and so is every spelled-out letter group in the Qur'an. Ibn Kathir gives the same view from 'Abd ar-Rahman ibn Zayd ibn Aslam and reports az-Zamakhshari's remark that most scholars hold it. Mujahid's answer is close: in al-Qurtubi the letters are the openings of the surahs, and in at-Tabari's chain from him, Alif Lam Ra is among the openings with which Allah begins His speech.",
            "bn": "যাঁরা হরফগুলোর ব্যাখ্যা দিয়েছেন, তাঁদের মধ্যে প্রচলিত এক উত্তর হলো, এগুলো নাম। কুরতুবীর বর্ণনায় কাতাদা বলেন, আলিফ লাম রা এই সূরার নাম। কুরআনে বানান করে পড়া প্রতিটি হরফগুচ্ছই তেমন নাম। ইবন কাসীর একই মত আনেন আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে, আর যামাখশারীর মন্তব্যও জানান যে অধিকাংশ আলিম এ মতেই আছেন। মুজাহিদের উত্তর এর কাছাকাছি। কুরতুবীতে তিনি বলেন, এগুলো সূরাগুলোর সূচনা। আর তাবারী তাঁর থেকে যে সনদে বর্ণনা করেন, তাতে আলিফ লাম রা হলো সেই সূচনাগুলোর একটি, যা দিয়ে আল্লাহ তাঁর কালাম শুরু করেন।"
          },
          {
            "en": "Ibn Kathir supports the naming view with a report found in the two Sahihs from Abu Hurayra (RA). Translated from al-Bukhari's Arabic, in his Sahih, number 891, it reads: The Prophet (ﷺ) used to recite on Friday, in the Fajr prayer, Alif Lam Mim Tanzil, as-Sajda, and Hal ata 'ala al-insan. The narrator names a surah by its opening letters and words. The narration is general and is not attached to 15:1, and none of the tafsirs read for this verse attaches a hadith to the verse itself.",
            "bn": "নামের মতটির পক্ষে ইবন কাসীর দুই সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে আসা একটি বর্ণনা আনেন। বুখারী তাঁর সহীহ গ্রন্থে ৮৯১ নম্বরে তা এনেছেন। বুখারীর আরবি থেকে অনুবাদ: নবী ﷺ জুমার দিন ফজরের নামাজে পড়তেন আলিফ লাম মীম তানযীল, আস-সাজদা, আর হাল আতা আলাল ইনসান। বর্ণনাকারী এখানে সূরার নাম বলছেন তার শুরুর হরফ ও শব্দ দিয়ে। হাদীসটি সাধারণ, ১৫:১ আয়াতের সঙ্গে যুক্ত নয়। আর এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতটির সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি।"
          },
          {
            "en": "Shorter answers sit beside these in al-Qurtubi. Al-Hasan and 'Ikrima said Alif Lam Ra is an oath. Muhammad ibn Yazid said it is a call to attention, as the letters of spelling are. Ibn Kathir, discussing Alif Lam Mim, adds a report through 'Ali ibn Abi Talha from Ibn 'Abbas that it is an oath Allah swore and one of His names. Al-Qurtubi also records that Alif Lam Ra was read both without imala and with it, the vowel leaning towards i, so that it would not resemble the particles ma and la.",
            "bn": "কুরতুবীতে এগুলোর পাশে আরও কিছু ছোট উত্তর আছে। হাসান ও ইকরিমা বলেছেন, আলিফ লাম রা একটি শপথ। মুহাম্মাদ ইবন ইয়াযীদ বলেছেন, এটি মনোযোগ আকর্ষণের ডাক, বানানের হরফগুলো যেমন হয়ে থাকে। আলিফ লাম মীম প্রসঙ্গে ইবন কাসীর আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা যোগ করেন: এটি আল্লাহর করা এক শপথ, আর তাঁর নামগুলোর একটি। কুরতুবী আরও জানান, আলিফ লাম রা পড়া হয়েছে ইমালা ছাড়াও, ইমালা দিয়েও। ইমালায় স্বরটা ই-এর দিকে হেলে পড়ে, যাতে এটি মা ও লা অব্যয়ের মতো না শোনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Letters Standing for Names",
          "bn": "হরফে লুকানো নামের মত"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens his list with two reports from Ibn 'Abbas. In the first, through 'Ikrima, Alif Lam Ra, Ha Mim and Nun are the letters of ar-Rahman, scattered across surahs; when a narrator passed this on to al-A'mash, he asked, you have things like this and do not tell me? In the other, Alif Lam Ra stands for ana Allahu ara, I am Allah, I see. Al-Baghawi gives only this second reading, and introduces it with qila, it is said, the formula for a reported view.",
            "bn": "কুরতুবী তাঁর তালিকা শুরু করেন ইবন আব্বাস (রাঃ)-এর দুটি বর্ণনা দিয়ে। ইকরিমার সূত্রে আসা প্রথমটিতে আছে, আলিফ লাম রা, হা মীম আর নূন মিলে আর-রাহমান নামের হরফ, যা ছড়িয়ে আছে বিভিন্ন সূরায়। এক বর্ণনাকারী কথাটা আ'মাশকে শোনালে তিনি বলেন, তোমার কাছে এমন জিনিস আছে, অথচ আমাকে বলো না? দ্বিতীয় বর্ণনায় আলিফ লাম রা মানে আনাল্লাহু আরা: আমি আল্লাহ, আমি দেখি। বাগাভী শুধু এই দ্বিতীয় অর্থটিই আনেন, আর শুরু করেন কীলা শব্দ দিয়ে, মানে বলা হয়েছে। বর্ণিত মত জানাতে এটাই প্রচলিত রীতি।"
          },
          {
            "en": "An-Nahhas, quoted by al-Qurtubi, says he saw Abu Ishaq leaning towards the I am Allah, I see reading, because Sibawayh had reported the like from the Arabs: a word cut down to a single letter. The line of verse cited ends its two halves on a bare fa and a bare ta. Ibn Kathir, quoting the same line, explains it as and if evil, then evil, and I want no evil unless you wish: the poet let the fa and the ta stand for the rest of the two words.",
            "bn": "কুরতুবী নাহহাসের কথা উদ্ধৃত করেন। নাহহাস বলেন, তিনি আবু ইসহাককে 'আমি আল্লাহ, আমি দেখি' অর্থের দিকে ঝুঁকতে দেখেছেন। কারণ সীবাওয়াইহ আরবদের কাছ থেকে এমন নজির বর্ণনা করেছেন, যেখানে একটা শব্দ ছেঁটে একটিমাত্র হরফে নামিয়ে আনা হয়। যে কবিতার চরণ এখানে আনা হয়, তার দুই অংশ শেষ হয় শুধু একটা ফা আর একটা তা দিয়ে। ইবন কাসীরও একই চরণ উদ্ধৃত করে তার ব্যাখ্যা দেন: মন্দ হলে মন্দই, আর তুমি না চাইলে আমি কোনো মন্দ চাই না। কবি দুটি শব্দের বাকি অংশের বদলে শুধু ফা আর তা রেখে দিয়েছেন।"
          },
          {
            "en": "Here Ibn Kathir parts from at-Tabari. Ibn Kathir reports that Ibn Jarir at-Tabari, in his longer discussion, saw no contradiction among these views: the letters are names of surahs and also among Allah's names, each pointing to a name and an attribute of His. Ibn Kathir does not accept this. In the poetry, he says, the context shows what was dropped. A single letter that could point to one name as easily as another, with nothing to prefer either, can only be known by instruction from revelation, and the question has no consensus to settle it.",
            "bn": "এখানে ইবন কাসীরের পথ তাবারী থেকে আলাদা হয়ে যায়। ইবন কাসীর জানান, ইবন জারীর তাবারী তাঁর দীর্ঘ আলোচনায় এই মতগুলোর মধ্যে কোনো বিরোধ দেখেননি। তাঁর মতে হরফগুলো সূরার নামও, আবার আল্লাহর নামগুলোরও অংশ, প্রতিটি হরফ তাঁর কোনো নাম ও গুণের দিকে ইঙ্গিত করে। ইবন কাসীর এ কথা মানেন না। তিনি বলেন, কবিতায় প্রসঙ্গই দেখিয়ে দেয় কোন অংশ বাদ পড়েছে। কিন্তু যে একটি হরফ এক নামের দিকেও ইঙ্গিত করতে পারে, অন্য নামের দিকেও, আর কোনোটিকে প্রাধান্য দেওয়ার কিছু নেই, তার অর্থ ওহীর শিক্ষা ছাড়া জানা যায় না। এ প্রশ্নে এমন কোনো ইজমাও নেই, যা দিয়ে ফয়সালা করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Built From Their Own Alphabet",
          "bn": "তাদেরই বর্ণমালায় গড়া"
        },
        "p": [
          {
            "en": "Another family of answers asks less what each letter means and more why the letters are there at all. Ibn Kathir reports two such explanations and calls both weak. One says they mark where surahs begin, though the basmala already does that in recitation and in writing. The other says they were meant to open the ears of the polytheists, who had agreed among themselves to turn away from the Qur'an; if so, he replies, they would head every surah, and most surahs do not begin with them.",
            "bn": "আরেক ধরনের উত্তর প্রতিটি হরফের অর্থ নিয়ে ততটা ভাবে না, বরং প্রশ্ন তোলে, হরফগুলো আদৌ সেখানে কেন। ইবন কাসীর এমন দুটি ব্যাখ্যা বর্ণনা করেন, আর দুটিকেই দুর্বল বলেন। একটির দাবি, এগুলো সূরার শুরু চিনিয়ে দেয়। অথচ তিলাওয়াতে আর লেখায় বিসমিল্লাহই সে কাজ করে দেয়। অন্যটির দাবি, মুশরিকরা নিজেদের মধ্যে কুরআন থেকে মুখ ফিরিয়ে রাখার পরামর্শ করেছিল, তাই তাদের কান খোলানোর জন্য এগুলো আনা হয়েছে। তিনি জবাব দেন, তা-ই যদি হতো, প্রতিটি সূরাই এভাবে শুরু হতো। অথচ বেশির ভাগ সূরা এই হরফ দিয়ে শুরু হয় না।"
          },
          {
            "en": "The explanation Ibn Kathir sets out at length is the challenge. Others said the letters were placed there to show that the Qur'an cannot be matched: people are unable to produce its like, though it is composed of the very letters they speak with. He says ar-Razi reports this from al-Mubarrad and a group of careful scholars, al-Qurtubi gives something close from al-Farra' and Qutrub, az-Zamakhshari argued for it in full, and Ibn Taymiyya and al-Mizzi held it. The Muyassar, in the note on 2:1 to which it sends the reader, says the same.",
            "bn": "যে ব্যাখ্যা ইবন কাসীর বিস্তারিত তুলে ধরেন, তা হলো চ্যালেঞ্জের ব্যাখ্যা। অন্যরা বলেছেন, কুরআনের সমকক্ষ যে কিছু আনা যায় না, তা দেখাতেই হরফগুলো রাখা হয়েছে। মানুষ এর মতো কিছু আনতে অক্ষম, অথচ এটি গড়া সেই হরফগুলো দিয়েই, যা দিয়ে তারা নিজেরা কথা বলে। ইবন কাসীর জানান, রাযী এ মত বর্ণনা করেছেন মুবাররাদ ও একদল গবেষক আলিম থেকে। কুরতুবী কাছাকাছি কথা এনেছেন ফাররা ও কুতরুব থেকে। যামাখশারী পুরো জোর দিয়ে এর পক্ষে দাঁড়িয়েছেন, আর ইবন তাইমিয়া ও মিযযী এ মত পোষণ করতেন। মুয়াসসারও ২:১ আয়াতের যে টীকায় পাঠককে পাঠায়, সেখানে একই কথা বলে।"
          },
          {
            "en": "That note puts it simply: the polytheists were challenged with the Qur'an and could not answer, though it is made of the letters from which the Arabs' language is formed, and their failure, the most eloquent of people as they were, showed it to be revelation from Allah. Ibn Kathir adds that every surah opening with such letters goes on to speak up for the Qur'an and its greatness, citing al-Baqara, al-A'raf, Ibrahim and as-Sajda. He also rejects reading the dates of future events out of the letters, and calls the report used for it weak.",
            "bn": "সেই টীকা কথাটা সহজ করে বলে। মুশরিকদের কুরআন দিয়ে চ্যালেঞ্জ করা হয়েছিল, তারা জবাব দিতে পারেনি, অথচ কুরআন গড়া সেই হরফ দিয়েই, যা দিয়ে আরবদের ভাষা তৈরি। আর তারা ছিল মানুষের মধ্যে সবচেয়ে বাগ্মী। তাদের এই অক্ষমতাই প্রমাণ করেছে, কুরআন আল্লাহর ওহী। ইবন কাসীর যোগ করেন, যত সূরা এমন হরফ দিয়ে শুরু, প্রত্যেকটিতেই এরপর কুরআনের পক্ষে কথা আর তার মহত্ত্বের বর্ণনা আসে। নজির হিসেবে তিনি আনেন বাকারা, আ'রাফ, ইবরাহীম ও সাজদার শুরু। হরফগুলো থেকে ভবিষ্যৎ ঘটনার সময় বের করার চেষ্টাও তিনি প্রত্যাখ্যান করেন, আর এর পক্ষে আনা বর্ণনাকে দুর্বল বলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Earlier Scriptures or This Qur'an",
          "bn": "আগের কিতাব, নাকি এই কুরআন"
        },
        "p": [
          {
            "en": "Then tilka ayatu al-kitab. At-Tabari reads al-kitab as the scriptures before the Qur'an: these verses are the verses of the books that came before it, such as the Torah and the Injil, and wa-qur'anin means and the verses of a Qur'an. He gives Mujahid saying the Book here is the Torah and the Injil, and Qatada saying it is the books that were before the Qur'an. Al-Qurtubi records this as one view: the Book names the whole class of earlier scriptures, the Torah and the Injil, which are then paired with what he calls the clear Book.",
            "bn": "এরপর তিলকা আয়াতুল কিতাব। তাবারী এখানে কিতাব বলতে কুরআনের আগের কিতাবগুলো বোঝেন। তাঁর ব্যাখ্যায়, এই আয়াতগুলো সেই কিতাবগুলোর আয়াত, যা কুরআনের আগে এসেছিল, যেমন তাওরাত ও ইনজীল। আর ওয়া কুরআনিন মানে, এবং এক কুরআনের আয়াত। তিনি মুজাহিদের কথা আনেন, এখানে কিতাব মানে তাওরাত ও ইনজীল। কাতাদার কথাও আনেন, এ হলো কুরআনের আগের কিতাবগুলো। কুরতুবী এটিকে একটি মত হিসেবে উল্লেখ করেন: কিতাব শব্দটি আগের সব আসমানি কিতাবের সাধারণ নাম, অর্থাৎ তাওরাত ও ইনজীলের। তারপর এ দুটির সঙ্গে জুড়ে দেওয়া হয়েছে সেই কিতাবকে, যাকে তিনি বলেন সুস্পষ্ট কিতাব।"
          },
          {
            "en": "The other view in al-Qurtubi is that the Book is the Qur'an itself, given both names together, and the Muyassar holds it: the Book is the Qur'an, and Allah joined the two names for it. Al-Baghawi poses the question outright: why name the Book and then add a clear Qur'an, when both are one? His answer, itself given as a reported view, is that each carries its own sense: kitab is what is written, and qur'an is what is gathered, part joined to part. He then reports, with it is said, the Torah and Injil reading as well. The sources keep both readings, and so does this article.",
            "bn": "কুরতুবীর উল্লেখ করা অন্য মতটি হলো, কিতাব মানে কুরআন নিজেই, এখানে তার দুটি নাম একসঙ্গে এসেছে। মুয়াসসার এই মতের: কিতাব হলো কুরআন, আল্লাহ তার জন্য দুটি নাম একত্র করেছেন। বাগাভী প্রশ্নটা সরাসরি তোলেন: দুটোই যখন এক, তখন কিতাবের কথা বলে আবার সুস্পষ্ট কুরআন যোগ করা কেন? উত্তরটাও তিনি দেন একটি বর্ণিত মত হিসেবে: প্রতিটি নাম আলাদা একটা অর্থ দেয়। কিতাব মানে যা লেখা হয়, আর কুরআন মানে যা জমা করা হয়, এক অংশ আরেক অংশের সঙ্গে জুড়ে। এরপর তিনি 'বলা হয়েছে' দিয়ে তাওরাত ও ইনজীলের মতটিও আনেন। উৎসগুলোতে দুটি মতই আছে, এই লেখাও দুটিকেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Mubin Brings to Light",
          "bn": "মুবীন যা আলোয় আনে"
        },
        "p": [
          {
            "en": "At-Tabari and al-Baghawi both gloss tilka, literally those, as hadhihi, these. Mubin then names what the Qur'an does. At-Tabari says it makes plain, to whoever contemplates it and ponders it, his right course and his guidance, and he gives Qatada's words: it makes clear, by Allah, its guidance, its right course and its good. Al-Baghawi names a different thing made plain: it sets the lawful apart from the forbidden, and the truth apart from falsehood.",
            "bn": "তাবারী ও বাগাভী দুজনেই তিলকা শব্দের ব্যাখ্যা দেন হাযিহী দিয়ে। শব্দে তিলকা মানে ওইগুলো, তাঁদের ব্যাখ্যায় অর্থ এগুলো। এরপর মুবীন শব্দটি জানায় কুরআন কী করে। তাবারী বলেন, যে এ নিয়ে চিন্তা করে আর তাদাব্বুর করে, তার সামনে কুরআন তার সঠিক পথ ও হিদায়াত স্পষ্ট করে দেয়। তিনি কাতাদার কথাও আনেন: আল্লাহর কসম, এটি তার হিদায়াত, তার সঠিক পথ আর তার কল্যাণ স্পষ্ট করে দেয়। বাগাভী অন্য একটি দিক বলেন: কুরআন হালালকে হারাম থেকে আলাদা করে দেখায়, সত্যকে মিথ্যা থেকে।"
          },
          {
            "en": "The Muyassar and as-Sa'di use nearly the same words: a Qur'an that makes the realities clear in the best and clearest wording, the most telling of what is meant. As-Sa'di reads the whole verse as Allah honouring and praising His Book, its verses pointing to the finest meanings and the highest aims. Then he draws the consequence for the hearer: this obliges people to yield to it, to submit to its ruling, and to receive it with acceptance, with joy and with gladness.",
            "bn": "মুয়াসসার আর সা'দী প্রায় একই ভাষায় বলেন: এ এমন কুরআন, যা সত্যগুলোকে স্পষ্ট করে সবচেয়ে সুন্দর ও সবচেয়ে পরিষ্কার শব্দে, যে শব্দ উদ্দেশ্যটা সবচেয়ে ভালোভাবে বুঝিয়ে দেয়। সা'দীর চোখে পুরো আয়াতটাই আল্লাহর পক্ষ থেকে তাঁর কিতাবের মর্যাদা ঘোষণা ও প্রশংসা। এর আয়াতগুলো দেখিয়ে দেয় শ্রেষ্ঠ অর্থ আর সর্বোচ্চ লক্ষ্যের দিকে। তারপর তিনি শ্রোতার জন্য ফলাফলটা টেনে আনেন: এ কারণেই মানুষের কর্তব্য এর কাছে নত হওয়া, এর ফয়সালা মেনে নেওয়া, আর একে কবুল করে নেওয়া আনন্দ ও খুশির সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Wish Comes Late",
          "bn": "আকাঙ্ক্ষা দেরিতে আসার আগে"
        },
        "p": [
          {
            "en": "The next verse turns from the Book to those who refused it: perhaps those who disbelieve will wish they had been Muslims. The abridged Ibn Kathir reads it as regret for a life lived in disbelief, and gives reports from 'Abdullah, and through Ibn Jarir from Ibn 'Abbas and Anas, that the wish comes when believers who sinned are brought out of the Fire. The verse describes what it describes. It licenses nothing against any living person or community, and gives no one the right to say who will be found wishing.",
            "bn": "পরের আয়াত কিতাব থেকে ফিরে তাকায় তাদের দিকে, যারা তা প্রত্যাখ্যান করেছিল: হয়তো কাফিররা কামনা করবে, হায়, যদি তারা মুসলিম হতো। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ একে দেখে কুফরিতে কাটানো জীবনের আক্ষেপ হিসেবে। সেখানে আবদুল্লাহ থেকে, আর ইবন জারীরের সূত্রে ইবন আব্বাস ও আনাস (রাঃ) থেকে বর্ণনা আছে যে, গুনাহগার মুমিনদের যখন আগুন থেকে বের করে আনা হবে, তখনই আসবে সেই কামনা। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কে সেদিন এমন কামনা করবে, তা বলার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "For the reader, the opening verse sets two attitudes side by side. Of the letters, the sources record honest disagreement and a line of Companions and later scholars who left the meaning with Allah. Of the verses that follow, at-Tabari says they make guidance plain to whoever contemplates and ponders them. The door that stays shut asks for the words we believe in it, all is from our Lord. The door that stands open asks, in as-Sa'di's terms, to be walked through with acceptance and with joy, now, before any wish like that of 15:2 comes too late.",
            "bn": "পাঠকের সামনে শুরুর আয়াতটি দুটি মনোভাব পাশাপাশি রাখে। হরফগুলোর ব্যাপারে উৎসগুলো সৎ মতভেদ লিখে রেখেছে। আর লিখে রেখেছে সাহাবি ও পরবর্তী আলিমদের এমন এক ধারা, যাঁরা এর অর্থ আল্লাহর কাছে ছেড়ে দিয়েছেন। পরের আয়াতগুলোর ব্যাপারে তাবারী বলেন, যে চিন্তা করে আর তাদাব্বুর করে, তার সামনে এগুলো হিদায়াত স্পষ্ট করে দেয়। যে দরজা বন্ধ থাকে, তার সামনে বলতে হয়: আমরা এতে ঈমান এনেছি, সবই আমাদের রবের পক্ষ থেকে। আর যে দরজা খোলা, সা'দীর ভাষায় তাতে ঢুকতে হয় কবুল আর আনন্দ নিয়ে। ঢুকতে হয় এখনই, ১৫:২ আয়াতের মতো কোনো কামনা দেরিতে আসার আগেই।"
          }
        ]
      }
    ]
  },
  "15:3": {
    "sections": [
      {
        "h": {
          "en": "Five Verbs, One Warning",
          "bn": "পাঁচ ক্রিয়া, এক সতর্কবাণী"
        },
        "p": [
          {
            "en": "Dharhum ya'kulu wa-yatamatta'u wa-yulhihimu al-amalu fa-sawfa ya'lamun: leave them to eat and enjoy themselves and be diverted by hope, for they are going to know. The Arabic has seven words, five of them verbs. The first is a command, dhar, leave. Three describe what the deniers are left to do: eat, take their enjoyment, be kept busy by hope. The last looks ahead to what they will come to know. All they do sits between a command and a warning.",
            "bn": "যারহুম ইয়া'কুলু ওয়া ইয়াতামাত্তাউ ওয়া ইউলহিহিমুল আমালু ফাসাওফা ইয়া'লামূন: ওদের ছেড়ে দাও, ওরা খেতে থাকুক, ভোগ করতে থাকুক, আর আশা ওদের ভুলিয়ে রাখুক; শীঘ্রই ওরা জানতে পারবে। আরবিতে আয়াতটি সাতটি শব্দের, তার পাঁচটিই ক্রিয়া। প্রথমটি আদেশ: যার, ছেড়ে দাও। পরের তিনটি বলে ওদের কী করতে ছেড়ে দেওয়া হলো: খাওয়া, ভোগ করা, আশায় ব্যস্ত থাকা। শেষটি তাকায় সামনের দিকে, ওরা কী জানতে পারবে তার দিকে। ওদের সব কাজ তাই আটকে আছে একটি আদেশ আর একটি সতর্কবাণীর মাঝখানে।"
          },
          {
            "en": "At-Tabari names the one addressed: Allah tells His Prophet Muhammad ﷺ, leave, O Muhammad, these idolaters to eat in this world what they eat. Al-Baghawi reads dharhum the same way, and the Muyassar opens with leave, O Messenger, the disbelievers. The verse follows 15:2, where those who disbelieve will wish they had been Muslims; the reports Ibn Kathir gives on that wish belong to that verse. 15:3 turns from the later wish to the life being lived now.",
            "bn": "কাকে বলা হচ্ছে, তাবারী তা স্পষ্ট করে দেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, এই মুশরিকদের ছেড়ে দিন, দুনিয়ায় তারা যা খায় খেতে থাকুক। বাগাভীও যারহুম পড়েন একইভাবে, আর মুয়াসসার শুরু করে এভাবে: হে রাসূল, কাফিরদের ছেড়ে দিন। আয়াতটি আসে ১৫:২-এর পরে, যেখানে কাফিররা আফসোস করবে, হায়, যদি মুসলিম হতাম! সেই আফসোস নিয়ে ইবন কাসীর যেসব বর্ণনা আনেন, সেগুলো ওই আয়াতেরই বিষয়। ১৫:৩ পরের সেই আফসোস থেকে চোখ ফেরায় এখনকার জীবনের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Leave Hemmed by Threats",
          "bn": "দুই হুমকির মাঝে ছাড়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the opening words as a stern threat to them and a certain warning, tahdidun lahum shadidun wa-wa'idun akid. He sets two verses beside it that speak in the same pattern. 14:30: say, enjoy yourselves, for your destination is the Fire. 77:46: eat and enjoy yourselves a little; indeed you are criminals. In both, the command to enjoy is no gift. It is said to people whose end has already been named, and the enjoyment becomes the short space left before it.",
            "bn": "ইবন কাসীর শুরুর কথাগুলোকে পড়েন ওদের প্রতি কঠিন হুমকি আর নিশ্চিত সতর্কবাণী হিসেবে: তাহদীদুন লাহুম শাদীদ, ওয়া ওয়াঈদুন আকীদ। পাশে তিনি রাখেন একই ধাঁচের দুটি আয়াত। ১৪:৩০: বলুন, ভোগ করে নাও, তোমাদের শেষ ঠিকানা তো আগুন। ৭৭:৪৬: খাও আর অল্প কিছুদিন ভোগ করে নাও, তোমরা তো অপরাধী। দুই জায়গাতেই ভোগের আদেশ কোনো উপহার নয়। যাদের পরিণাম আগেই জানিয়ে দেওয়া হয়েছে, কথাটা বলা হচ্ছে তাদের, আর ভোগ হয়ে দাঁড়ায় সেই পরিণামের আগের সামান্য সময়টুকু।"
          },
          {
            "en": "Al-Qurtubi gives the same reading in two words, tahdidun lahum, a threat to them, and al-Baghawi closes his gloss with: this is a threat and a warning. Al-Baghawi then reports from some of the people of knowledge a sharper reading. Dharhum is a threat, and fa-sawfa ya'lamun is another threat; so when can life be pleasant between two threats? fa-mata yahna'u al-'ayshu bayna tahdidayn. On that reading the verse opens and closes on a warning, and the eating and enjoyment sit pressed between the two.",
            "bn": "কুরতুবী একই কথা বলেন দুই শব্দে: তাহদীদুন লাহুম, ওদের প্রতি হুমকি। বাগাভীও তাঁর ব্যাখ্যা শেষ করেন এই বলে: এটা হুমকি ও সতর্কবাণী। এরপর বাগাভী কয়েকজন আলিমের আরও তীক্ষ্ণ এক পাঠ উদ্ধৃত করেন। যারহুম এক হুমকি, ফাসাওফা ইয়া'লামূন আরেক হুমকি। দুই হুমকির মাঝখানে জীবন সুখের হয় কবে? ফা-মাতা ইয়াহনাউল আইশু বাইনা তাহদীদাইন। এ পাঠ অনুযায়ী আয়াতের শুরুও সতর্কবাণী, শেষও সতর্কবাণী। খাওয়া আর ভোগ চাপা পড়ে আছে দুটোর মাঝখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Busy Away From What",
          "bn": "কী থেকে ভুলিয়ে রাখে"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts with the word. One says alhahu 'an kadha, meaning it kept him busy away from a thing, shaghalahu. Al-Baghawi glosses yulhihim with the same verb, yashghaluhum, it occupies them. The verb carries its own preposition, 'an, away from. Hope in this verse is not described as a pleasure in itself. It is named by what it pulls people away from, and the commentators each say what that is.",
            "bn": "কুরতুবী শুরু করেন শব্দটি দিয়ে। আরবিতে বলা হয় আলহাহু আন কাযা, অর্থাৎ অমুক জিনিস তাকে ওই কাজ থেকে ব্যস্ত করে রাখল, শাগালাহু। বাগাভীও ইউলহিহিম-এর অর্থ দেন একই ক্রিয়া দিয়ে: ইয়াশগালুহুম, ওদের ব্যস্ত রাখে। ক্রিয়াটির সঙ্গেই আছে 'আন', মানে কোনো কিছু থেকে দূরে। এখানে আশাকে নিছক এক আনন্দ হিসেবে দেখানো হয়নি। তার পরিচয় সে মানুষকে কী থেকে টেনে সরায়। আর সেটা কী, তাফসীরকারেরা প্রত্যেকে নিজের ভাষায় বলেছেন।"
          },
          {
            "en": "Ibn Kathir: from repentance and turning back, 'an al-tawbati wal-inaba. At-Tabari: from taking their share of obedience to Allah in this world, and from provisioning themselves out of it for their return with what brings them near their Lord. Al-Baghawi: from taking their share of faith and obedience. Al-Qurtubi and the Muyassar: from obedience to Allah. As-Sa'di: from the Hereafter. The words differ, but all of them point the same way: towards Allah and the life to come.",
            "bn": "ইবন কাসীরের মতে, তওবা আর আল্লাহর দিকে ফেরা থেকে: আনিত তাওবাতি ওয়াল ইনাবা। তাবারীর মতে, দুনিয়াতে আল্লাহর আনুগত্যে নিজেদের ভাগ নেওয়া থেকে, আর এখান থেকে আখিরাতের পাথেয় জোগাড় করা থেকে, যা তাদের রবের কাছে নিয়ে যেত। বাগাভীর মতে, ঈমান ও আনুগত্যে নিজেদের ভাগ নেওয়া থেকে। কুরতুবী আর মুয়াসসারের মতে, আল্লাহর আনুগত্য থেকে। সা'দীর মতে, আখিরাত থেকে। ভাষা আলাদা, কিন্তু সবাই একই দিকে ইশারা করেন: আল্লাহ আর পরকালের জীবনের দিকে।"
          },
          {
            "en": "Two of them also say what the hope itself is. The Muyassar renders al-amal as greed for this world, al-tama'u fiha, which keeps them from obeying Allah. As-Sa'di explains it as the hope of staying on: yu'ammiluna al-baqa'a fi al-dunya, they hope to remain in the world, and that keeps them from the Hereafter. Both place the hope on this side of death. It looks only at more time here, which leaves it no room for the return.",
            "bn": "দুজন আবার আশাটা আসলে কী, তাও বলেন। মুয়াসসার আল-আমাল-এর অর্থ করে দুনিয়ার লোভ, আত-তামাউ ফীহা, যা ওদের আল্লাহর আনুগত্য থেকে সরিয়ে রাখে। সা'দী ব্যাখ্যা করেন টিকে থাকার আশা হিসেবে: ইউআম্মিলূনাল বাকাআ ফিদ দুনইয়া, ওরা দুনিয়ায় থেকে যাওয়ার আশা করে, আর সেই আশা ওদের আখিরাত ভুলিয়ে রাখে। দুজনের কাছেই এ আশা মৃত্যুর এপারের জিনিস। তার চোখ শুধু এখানে আরও সময়ের দিকে, তাই ফেরার কথা ভাবার জায়গা তাতে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Knowing Arrives",
          "bn": "জানার দিন যখন আসে"
        },
        "p": [
          {
            "en": "Fa-sawfa ya'lamun, they are going to know, leaves its object unsaid, and the commentators supply it. Ibn Kathir: they will know the outcome of their affair, 'aqibata amrihim. At-Tabari draws the scene in full. Tomorrow, when they come to Him, having perished in their disbelief and their shirk, and when they see Allah's punishment with their own eyes, they will know that in all the pleasures and appetites they enjoyed they had been in loss and ruin, fi khasarin wa-tabab.",
            "bn": "ফাসাওফা ইয়া'লামূন, শীঘ্রই ওরা জানতে পারবে। কী জানবে, আয়াত তা বলে না, তাফসীরকারেরা বলে দেন। ইবন কাসীর বলেন, ওরা জানবে নিজেদের ব্যাপারের পরিণাম, আকিবাতা আমরিহিম। তাবারী পুরো দৃশ্যটা আঁকেন। আগামীকাল যখন ওরা তাঁর কাছে পৌঁছবে, কুফর আর শিরকের উপর মারা যাওয়ার পর, যখন নিজের চোখে আল্লাহর আযাব দেখবে, তখন জানবে, যত স্বাদ আর কামনা ওরা ভোগ করেছিল, তার পুরোটা জুড়েই ওরা ছিল ক্ষতি আর ধ্বংসের মধ্যে: ফী খাসারিন ওয়া তাবাব।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi put it in nearly the same words: when they come to the Resurrection, al-Qurtubi says when they see it, and taste the evil result of what they did, wa-dhaqu wabala ma sana'u. The Muyassar widens the horizon: they will know the losing outcome of their affair in this world and the Hereafter, fi al-dunya wal-akhira. So at-Tabari, al-Baghawi and al-Qurtubi place the knowing at the Resurrection and the punishment, while the Muyassar has it reach into this life as well.",
            "bn": "বাগাভী আর কুরতুবী প্রায় একই ভাষায় বলেন: যখন ওরা কিয়ামতে পৌঁছবে, কুরতুবীর ভাষায় যখন কিয়ামত দেখবে, আর নিজেদের কাজের মন্দ ফল চেখে দেখবে, ওয়া যাকূ ওয়াবালা মা সানাউ। মুয়াসসার দিগন্তটা আরও বড় করে: ওরা জানবে নিজেদের ব্যাপারের ক্ষতিকর পরিণাম, দুনিয়াতে ও আখিরাতে, ফিদ দুনইয়া ওয়াল আখিরা। তাহলে তাবারী, বাগাভী ও কুরতুবীর কাছে এই জানা আসে কিয়ামতে, আযাবের মুখোমুখি হয়ে। আর মুয়াসসারের কাছে তা এ জীবনেও পৌঁছে যায়।"
          },
          {
            "en": "As-Sa'di names what they will know rather than when: that what they were upon was false, and that their deeds went for nothing, a loss against them. He adds a caution of his own. Let them not be deceived by Allah's respite, wa-la yaghtarru bi-imhali Allah, for this is His way among the nations, fa-inna hadhihi sunnatuhu fi al-umam. The next verse, 15:4, takes up the towns and their term, and that point belongs to its own page.",
            "bn": "সা'দী বলেন কখন নয়, বরং ওরা কী জানবে: যে পথে ওরা ছিল তা বাতিল, আর ওদের আমল বৃথা গেছে, উল্টো ওদেরই ক্ষতির কারণ হয়েছে। সঙ্গে তিনি নিজের একটি সাবধানবাণী জুড়ে দেন। আল্লাহর দেওয়া অবকাশ দেখে ওরা যেন ধোঁকা না খায়, ওয়া লা ইয়াগতাররূ বি-ইমহালিল্লাহ। কারণ জাতিগুলোর ব্যাপারে এটাই তাঁর নিয়ম, ফা-ইন্না হাযিহি সুন্নাতুহু ফিল উমাম। পরের আয়াত ১৫:৪ জনপদগুলো আর তাদের নির্ধারিত সময়ের কথা বলে। সে আলোচনা ওই আয়াতের পাতাতেই থাক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Chronic Ailment of Hearts",
          "bn": "হৃদয়ের পুরোনো এক রোগ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives his second issue wholly to long hope, tul al-amal. He opens it with a narration relayed from the Musnad of al-Bazzar, through Anas, on long hope, which he leaves ungraded, and with a saying on the first and last of this Umma that he introduces only with it is narrated. Both are only mentioned here; no tafsir consulted attaches a sound hadith to this verse. His own words carry the weight. Long hope, he writes, is a stubborn ailment and a chronic sickness, da'un 'udalun wa-maradun muzmin: once it takes hold of the heart, no remedy succeeds and the physicians despair of its cure.",
            "bn": "কুরতুবী তাঁর আলোচনার দ্বিতীয় ভাগটা পুরোপুরি দেন দীর্ঘ আশাকে, তূলুল আমাল। শুরুতে তিনি মুসনাদে বাযযার থেকে আনাস (রাঃ)-এর সূত্রে দীর্ঘ আশা বিষয়ে একটি বর্ণনা আনেন, কোনো মান উল্লেখ না করে। আরেকটি কথা আনেন এই উম্মতের প্রথম ও শেষ প্রজন্ম সম্পর্কে, শুধু 'বর্ণিত আছে' বলে। এখানে দুটোর কেবল উল্লেখই থাকল। এ আয়াতের জন্য দেখা কোনো তাফসীর আয়াতের সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। আসল ভার বহন করে কুরতুবীর নিজের কথা। দীর্ঘ আশা, তিনি লেখেন, এক কঠিন ব্যাধি, পুরোনো রোগ: দাউন উদাল, ওয়া মারাদুন মুযমিন। একবার হৃদয়ে জেঁকে বসলে কোনো ওষুধ কাজে আসে না, চিকিৎসকেরা তার সেরে ওঠার আশা ছেড়ে দেন।"
          },
          {
            "en": "Then he defines it. The reality of hope, haqiqat al-amal, is greed for the world and being bent over it, love of it, and turning away from the Hereafter, al-i'radu 'an al-akhira. The definition matters. It does not make every wish for tomorrow a fault. It names a posture: a person bent over the world, holding it close, with his back to what comes after. That is the hope the verse says will divert the deniers, and the same posture can settle on anyone.",
            "bn": "এরপর তিনি সংজ্ঞা দেন। আশার আসল রূপ, হাকীকাতুল আমাল, হলো দুনিয়ার লোভ, তার উপর ঝুঁকে পড়া, তাকে ভালোবাসা, আর আখিরাত থেকে মুখ ফিরিয়ে নেওয়া: আল-ই'রাদু আনিল আখিরা। সংজ্ঞাটা গুরুত্বপূর্ণ। আগামীকাল নিয়ে প্রতিটি ইচ্ছাকে এটি দোষী বানায় না। এটি একটি ভঙ্গির নাম দেয়। মানুষটি দুনিয়ার উপর ঝুঁকে আছে, তাকে আঁকড়ে ধরে আছে, আর পরে যা আসবে তার দিকে পিঠ ফিরিয়ে রেখেছে। আয়াত বলছে, এই আশাই কাফিরদের ভুলিয়ে রাখবে। আর এই ভঙ্গি যে কারও উপর চেপে বসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Legacy for Two Dirhams",
          "bn": "দুই দিরহামে উত্তরাধিকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi then brings a report, introduced with it is reported, about Abu d-Darda', and Ma'arif al-Qur'an repeats it. He stood on the steps of the mosque of Damascus and said: people of Damascus, will you not listen to a brother of yours who wishes you well? Those before you used to gather much, build high and hope far, yajma'una kathiran wa-yabnuna mashidan wa-ya'muluna ba'ida. Then their gathering became waste, their building became graves, and their hope became a delusion, wa-amaluhum ghurura.",
            "bn": "এরপর কুরতুবী 'বর্ণিত আছে' বলে আবুদ দারদা (রাঃ) সম্পর্কে একটি বর্ণনা আনেন, মাআরিফুল কুরআনও তা উল্লেখ করেছে। দামেস্কের মসজিদের সিঁড়িতে দাঁড়িয়ে তিনি বলেছিলেন: হে দামেস্কবাসী, তোমাদের এক হিতাকাঙ্ক্ষী ভাইয়ের কথা কি শুনবে না? তোমাদের আগের লোকেরা প্রচুর জমাত, উঁচু দালান বানাত, আর বহু দূরের আশা করত। তারপর তাদের জমানো সম্পদ বরবাদ হলো, দালান হলো কবর, আর আশা হলো ধোঁকা: ওয়া আমালুহুম গুরূরা।"
          },
          {
            "en": "Then he named a people. Here are 'Ad, who filled the land with people and wealth, with horses and men. So who will buy their legacy from me today for two dirhams? All that the hope rested on, the numbers, the riches, the cavalry, is now worth less than a small coin. As reported, his words do not condemn wealth as such. They point at where wealth held with far hope ended, and leave the hearers to draw the lesson.",
            "bn": "তারপর তিনি একটি জাতির নাম নেন। এই যে আদ জাতি, যারা দেশ ভরে ফেলেছিল লোকজন আর ধনসম্পদে, ঘোড়া আর যোদ্ধায়। আজ দুই দিরহামে তাদের রেখে যাওয়া সম্পত্তি আমার কাছ থেকে কে কিনবে? যে জনবল, যে সম্পদ, যে ঘোড়সওয়ার বাহিনীর উপর সেই আশা দাঁড়িয়ে ছিল, আজ তার দাম সামান্য মুদ্রার চেয়েও কম। বর্ণনা অনুযায়ী তাঁর কথায় সম্পদের ঢালাও নিন্দা নেই। দূরের আশা নিয়ে আঁকড়ে রাখা সম্পদ শেষে কোথায় গিয়ে ঠেকে, তিনি শুধু সেটা দেখিয়ে দেন। শিক্ষাটা শ্রোতারা নিজেরাই নিয়ে নেয়।"
          },
          {
            "en": "Al-Qurtubi also records a line from al-Hasan: ma atala 'abdun al-amala illa asa'a al-'amal, no servant ever lengthened his hope without worsening his deeds. In Arabic, amal and 'amal, hope and deed, differ by a single letter. Al-Qurtubi agrees and explains why. Hope makes a person lazy about deeds, breeds slackness and delay, and leads to distraction and holding back; it clings to the earth and leans towards desire. Short hope, by contrast, spurs a person to act, to be prompt and to race ahead.",
            "bn": "কুরতুবী হাসানের একটি কথাও উল্লেখ করেন: মা আতালা আবদুনিল আমালা ইল্লা আসাআল আমাল। কোনো বান্দা তার আশা লম্বা করেনি, যার আমল তাতে খারাপ হয়নি। আরবিতে আমাল (আশা) আর 'আমাল (কাজ), দুই শব্দের তফাত মাত্র একটি বর্ণের। কুরতুবী কথাটা সমর্থন করে কারণও বলেন। আশা মানুষকে আমলে অলস করে, ঢিলেমি আর গড়িমসি এনে দেয়, অন্য কাজে ব্যস্ততা আর পিছিয়ে থাকার দিকে ঠেলে দেয়। সে মাটি আঁকড়ে ধরে, ঝোঁকে প্রবৃত্তির দিকে। উল্টো দিকে ছোট আশা মানুষকে আমলের দিকে তাড়া দেয়, দ্রুত করতে আর আগে পৌঁছতে উৎসাহ দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Plans That Remember Death",
          "bn": "মৃত্যু মনে রেখে পরিকল্পনা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws the line that keeps this verse from being misread. What it describes, it says, is making eating and drinking the real aim of life, staying glued to long-drawn material plans, and becoming wholly heedless of death. A believer eats and drinks too, sees to his livelihood as far as he needs, and makes plans for his work and business. What he does not do is make them while forgetting death and ignoring the Hereafter; so he checks whether each thing is lawful or forbidden.",
            "bn": "মাআরিফুল কুরআন এমন একটি সীমারেখা টানে, যা এ আয়াতকে ভুল বোঝা থেকে বাঁচায়। আয়াত যা বর্ণনা করছে, তার ভাষায়, তা হলো খাওয়াদাওয়াকেই জীবনের আসল লক্ষ্য বানানো, দুনিয়াবি লম্বা পরিকল্পনায় ডুবে থাকা, আর মৃত্যুকে পুরোপুরি ভুলে যাওয়া। মুমিনও খায়, পান করে, প্রয়োজন মতো রুজির ব্যবস্থা করে, কাজকর্ম আর ব্যবসার পরিকল্পনাও করে। পার্থক্য হলো, সে এসব করে মৃত্যুকে ভুলে বা আখিরাতকে অবহেলা করে নয়। তাই প্রতিটি কাজে সে দেখে নেয়, কোনটা হালাল আর কোনটা হারাম।"
          },
          {
            "en": "Ma'arif adds that plans made for religious aims, or to guard the future interests of a people or a country, are not meant here, because that is itself a form of concern for the Hereafter. The commentators fault the hope for what it pulls people away from. A plan made with death in view is not the hope the verse describes; a plan that quietly assumes there will always be more time is. Sahih al-Bukhari (6417, Dar-us-Salam numbering) draws that hope, as a general teaching no tafsir here ties to this verse:",
            "bn": "মাআরিফ আরও বলে, দ্বীনি উদ্দেশ্যে করা পরিকল্পনা, কিংবা কোনো জাতি বা দেশের ভবিষ্যৎ স্বার্থ রক্ষার পরিকল্পনা এখানে উদ্দেশ্য নয়। কারণ সেটাও আখিরাতের চিন্তারই একটি রূপ। তাফসীরকারেরা আশার দোষ ধরেন সে মানুষকে কী থেকে সরিয়ে নেয় তা দিয়ে। মৃত্যুর কথা মাথায় রেখে করা পরিকল্পনা আয়াতের সেই আশা নয়। যে পরিকল্পনা চুপচাপ ধরে নেয় যে সময় সবসময়ই আরও থাকবে, সেটাই সেই আশা। সহীহ বুখারীতে (৬৪১৭, দারুস সালাম ক্রম) এই আশার একটি ছবি আছে। এটি সাধারণ শিক্ষা হিসেবে আনা হলো, এখানকার কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি:"
          },
          {
            "en": "\"Narrated `Abdullah: The Prophet (ﷺ) drew a square and then drew a line in the middle of it and let it extend outside the square and then drew several small lines attached to that central line, and said, \"This is the human being, and this, (the square) in his lease of life, encircles him from all sides (or has encircled him), and this (line), which is outside (the square), is his hope, and these small lines are the calamities and troubles (which may befall him), and if one misses him, an-other will snap (i.e. overtake) him, and if the other misses him, a third will snap (i.e. overtake) him.\"\"",
            "bn": "আবদুল্লাহ (রাঃ) বলেন, নবী ﷺ একটি চতুর্ভুজ আঁকলেন। তার মাঝখান দিয়ে একটি রেখা টানলেন, যা চতুর্ভুজের বাইরে বেরিয়ে গেল। মাঝের রেখাটির গায়ে ছোট ছোট কয়েকটি রেখাও আঁকলেন। তারপর বললেন: 'এই হলো মানুষ, আর এই তার আয়ু, যা তাকে ঘিরে আছে, কিংবা ঘিরে ফেলেছে। বাইরে বেরিয়ে যাওয়া এই রেখাটি তার আশা। আর এই ছোট রেখাগুলো বিপদাপদ। এটা ফসকালে ওটা তাকে কামড়ে ধরে, ওটা ফসকালে এটা তাকে কামড়ে ধরে।' (আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Said of Deniers, Not Neighbours",
          "bn": "সেকালের অস্বীকারকারীদের কথা"
        },
        "p": [
          {
            "en": "The verse describes what its words describe: the disbelievers the Prophet ﷺ was told to leave, at-Tabari's these idolaters, al-Baghawi's those who disbelieved. Al-Qurtubi adds that it is abrogated by the sword, and al-Baghawi that the verse of fighting abrogated it, each in a single sentence; that is their remark on the verse's ruling and nothing more. The verse licenses nothing against any living person or community and gives no warrant for a present-day or political reading. Nobody may point at a neighbour who eats well and plans far and file him among them.",
            "bn": "আয়াতের শব্দ যা বর্ণনা করে, আয়াত ঠিক তা-ই বর্ণনা করে: সেই কাফিরদের কথা, যাদের ছেড়ে দিতে নবী ﷺ-কে বলা হয়েছিল। তাবারীর ভাষায় এই মুশরিকরা, বাগাভীর ভাষায় যারা কুফরি করেছে। কুরতুবী যোগ করেন, আয়াতটি তরবারির আয়াত দিয়ে মানসূখ, আর বাগাভী বলেন, কিতালের আয়াত একে মানসূখ করেছে। দুজনেই কথাটা বলেন এক বাক্যে। এ কেবল আয়াতের হুকুম নিয়ে তাঁদের মন্তব্য, এর বেশি কিছু নয়। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না, আজকের রাজনৈতিক কোনো পাঠেরও সুযোগ দেয় না। ভালো খায় আর দূরের পরিকল্পনা করে, এমন প্রতিবেশীর দিকে আঙুল তুলে তাকে ওদের দলে ফেলার অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Line Beyond My Square",
          "bn": "চতুর্ভুজের বাইরের রেখা"
        },
        "p": [
          {
            "en": "The verse speaks of deniers, but its three middle verbs describe my days too. I eat, I enjoy what is lawful, and I hope; none of the commentators makes these the fault. The question the verse leaves with me is what Ibn Kathir's gloss puts into words: what is my hope keeping me from? If the answer is repentance, the tawbah I keep promising for after this project, this season, this stage of life, then my hope has begun to do to me what the verse says it does to them.",
            "bn": "আয়াত কথা বলছে অস্বীকারকারীদের নিয়ে, কিন্তু মাঝের তিনটি ক্রিয়া আমার দিনগুলোরও বর্ণনা। আমি খাই, হালাল জিনিস উপভোগ করি, আশাও করি। তাফসীরকারদের কেউই এগুলোকে দোষ বলেননি। আয়াত আমার কাছে যে প্রশ্ন রেখে যায়, ইবন কাসীরের ব্যাখ্যা সেটাকে ভাষা দেয়: আমার আশা আমাকে কী থেকে দূরে রাখছে? উত্তর যদি হয় তওবা, যে তওবা আমি এই কাজটা শেষ হলে, এই মৌসুমটা গেলে, জীবনের এই পর্বটা পার হলে করব বলে কথা দিয়ে রাখি, তবে ওদের সঙ্গে আশা যা করে বলে আয়াত জানাচ্ছে, আমার সঙ্গেও তা শুরু হয়ে গেছে।"
          },
          {
            "en": "In the drawing al-Bukhari preserved, the line of hope runs out past the square of a life. Al-Qurtubi's closing words point the same way: short hope spurs a person to act, to be prompt, to race ahead. That does not mean ceasing to plan. It means letting each plan carry the thought that I may not finish it, and never scheduling the turning back for later. The verse ends on they are going to know. Heard now, that knowing can still come early, while it can be acted on.",
            "bn": "বুখারীর সংরক্ষিত সেই ছবিতে আশার রেখা জীবনের চতুর্ভুজ পেরিয়ে বাইরে চলে গেছে। কুরতুবীর শেষ কথাও একই দিকে ইশারা করে: ছোট আশা মানুষকে আমলে তাড়া দেয়, দ্রুত করতে আর আগে পৌঁছতে উৎসাহ দেয়। এর মানে পরিকল্পনা ছেড়ে দেওয়া নয়। এর মানে প্রতিটি পরিকল্পনার সঙ্গে এই ভাবনাটুকু রাখা যে হয়তো আমি এটা শেষ করে যেতে পারব না, আর আল্লাহর দিকে ফেরাকে কখনো 'পরে'র তালিকায় না রাখা। আয়াত শেষ হয় এই কথায়: শীঘ্রই ওরা জানতে পারবে। আজ শুনে নিলে সেই জানা এখনো আগেভাগে আসতে পারে, যখন সে অনুযায়ী কাজ করার সময় থাকে।"
          }
        ]
      }
    ]
  },
  "15:4": {
    "sections": [
      {
        "h": {
          "en": "Right After Leave Them",
          "bn": "‘ছেড়ে দাও’ বলার ঠিক পরে"
        },
        "p": [
          {
            "en": "Wa-ma ahlakna min qaryatin illa wa-laha kitabun ma'lum: and We did not destroy any town but that it had a known decree. The verse follows straight on from 15:3, where the Prophet ﷺ is told to leave the deniers to eat, enjoy themselves and be diverted by hope, for they are going to know. A listener who has just heard that command might wonder why such people are left alone at all. Read in sequence, this verse answers before the question is asked: the leaving has an end, and the end is written.",
            "bn": "ওয়ামা আহলাকনা মিন কারইয়াতিন ইল্লা ওয়ালাহা কিতাবুম মা'লূম: আমি যে জনপদই ধ্বংস করেছি, তার জন্য ছিল এক জানা লিখন। আয়াতটি এসেছে ১৫:৩ আয়াতের ঠিক পরে। সেখানে নবী ﷺ-কে বলা হয়েছে অস্বীকারকারীদের ছেড়ে দিতে, তারা খাক, ভোগ করুক, আশা তাদের ভুলিয়ে রাখুক, শীঘ্রই তারা জানতে পারবে। এ নির্দেশ শুনে কারও মনে প্রশ্ন জাগতে পারে, এমন লোকদের ছেড়ে রাখা হচ্ছে কেন? পরপর পড়লে দেখা যায়, প্রশ্নটা ওঠার আগেই এ আয়াত জবাব দিয়ে দেয়। এই ছেড়ে রাখার একটা শেষ আছে, আর সেই শেষটা লেখা।"
          },
          {
            "en": "The Muyassar reads the link the same way, from the side of the deniers' demand. When they ask for the punishment to come down on them, in denial of you, O Messenger, then We do not destroy a town except that its destruction has a decreed term; We do not destroy them until they reach it, like those who went before them. The sentence is built as a denial with an exception, ma and then illa, so it leaves no destroyed town outside the rule it states.",
            "bn": "মুয়াসসারও সংযোগটা এভাবেই পড়ে, তবে অস্বীকারকারীদের দাবির দিক থেকে। হে রাসূল, আপনাকে মিথ্যা প্রতিপন্ন করে তারা যখন তাদের উপর শাস্তি নামিয়ে আনার দাবি করে, তখন আমি কোনো জনপদ ধ্বংস করি না, যদি না তার ধ্বংসের জন্য এক নির্ধারিত মেয়াদ থাকে। সেই মেয়াদে না পৌঁছানো পর্যন্ত আমি তাদের ধ্বংস করি না, যেমনটা করেছি তাদের আগের লোকদের বেলায়। বাক্যটি গড়া হয়েছে না-বাচক কথা আর তার ব্যতিক্রম দিয়ে, প্রথমে মা, তারপর ইল্লা। ফলে ধ্বংস হওয়া কোনো জনপদই এ নিয়মের বাইরে থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Townsfolk Behind the Word",
          "bn": "জনপদ মানে তার মানুষ"
        },
        "p": [
          {
            "en": "At-Tabari and al-Baghawi both read qarya with a word understood before it: min ahli qaryatin, of the people of a town. What is destroyed in the verse is its inhabitants, not its stones. At-Tabari also fixes the time. He speaks of the towns whose people We destroyed in what has passed, fima mada. The verb ahlakna is past, and the commentators keep it there. The verse surveys towns already gone; it does not draw up a list of towns still to come.",
            "bn": "তাবারী ও বাগাভী দুজনেই কারইয়া শব্দের আগে একটা শব্দ উহ্য ধরে পড়েন: মিন আহলি কারইয়াতিন, অর্থাৎ কোনো জনপদের অধিবাসীদের মধ্য থেকে। আয়াতে যা ধ্বংস হয়, তা জনপদের মানুষ, তার ইট-পাথর নয়। সময়টাও তাবারী বেঁধে দেন। তিনি বলেন সেই জনপদগুলোর কথা, যাদের অধিবাসীদের আমি অতীতে ধ্বংস করেছি, ফীমা মাদা। আহলাকনা ক্রিয়াটি অতীতকালের, আর তাফসীরকারেরা তাকে অতীতেই রাখেন। আয়াতটি বিগত জনপদগুলোর দিকে তাকায়। ভবিষ্যতের কোনো জনপদের তালিকা সে বানায় না।"
          },
          {
            "en": "As-Sa'di attaches a description to the town before the exception arrives: it was a town deserving of the punishment, kanat mustahiqqatan lil-'adhab. His gloss does not let a reader picture a town seized at random and then given a date to explain it. The deserving comes first, the written term after. The Qur'an says the same in its own words at 28:59: your Lord would not destroy the towns until He had sent to their mother town a messenger reciting Our verses, and would not destroy them except while their people were wrongdoers.",
            "bn": "ব্যতিক্রমের কথা আসার আগেই সা'দী জনপদটির একটা পরিচয় জুড়ে দেন: সেটি ছিল শাস্তির যোগ্য জনপদ, কানাত মুস্তাহিক্কাতান লিল আযাব। তাঁর ব্যাখ্যায় এমন ছবি আঁকার সুযোগ থাকে না যে কোনো জনপদকে এলোমেলোভাবে ধরা হলো, তারপর ব্যাখ্যা হিসেবে একটা তারিখ বসিয়ে দেওয়া হলো। আগে যোগ্যতা, পরে লেখা মেয়াদ। কুরআন নিজেও ২৮:৫৯ আয়াতে একই কথা বলে: আপনার রব জনপদগুলোকে ধ্বংস করেন না, যতক্ষণ না তাদের কেন্দ্রীয় জনপদে এমন রাসূল পাঠান, যিনি তাদের কাছে আমার আয়াত তিলাওয়াত করেন। আর তিনি জনপদ ধ্বংস করেন কেবল তখনই, যখন তার অধিবাসীরা জালিম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Writing Read as a Term",
          "bn": "লিখন, অর্থাৎ মেয়াদ"
        },
        "p": [
          {
            "en": "Kitabun ma'lum, a known writing. Every commentator consulted for this verse glosses the word the same way, as ajal, a term. At-Tabari: an appointed term and a known period, ajalun mu'aqqatun wa muddatun ma'rufa. Al-Baghawi: a term struck in advance, ajalun madrub, which does not come early; the punishment does not reach them until they reach it, and it is not put back from them. Al-Qurtubi adds where the writing is kept: an appointed term written for them in al-Lawh al-Mahfuz, the Preserved Tablet.",
            "bn": "কিতাবুম মা'লূম, এক জানা লিখন। এ আয়াতের জন্য যত তাফসীর দেখা হয়েছে, সবগুলোই শব্দটির অর্থ করে একইভাবে: আজাল, অর্থাৎ মেয়াদ। তাবারী বলেন, নির্ধারিত মেয়াদ আর জানা এক সময়কাল, আজালুন মুআক্কাতুন ওয়া মুদ্দাতুন মা'রূফা। বাগাভী বলেন, আগে থেকে বেঁধে দেওয়া মেয়াদ, আজালুন মাদরূব, যা এগিয়ে আসে না। সেখানে না পৌঁছানো পর্যন্ত শাস্তি তাদের নাগাল পায় না, আবার তা পিছিয়েও যায় না। লিখনটা কোথায় রাখা, কুরতুবী সেটাও জানান: তাদের জন্য লাওহে মাহফূযে লেখা এক নির্ধারিত মেয়াদ।"
          },
          {
            "en": "The emphases differ slightly, without amounting to a dispute. At-Tabari's word mudda, a period, looks at the length of a town's time, the stretch it is given. As-Sa'di and the Muyassar look at its end: a term decreed for its destruction, muqaddarun li-ihlakiha in as-Sa'di's words. At-Tabari joins the two in his next clause: We do not destroy them until they reach it, and when they reach it We destroy them then. The span and its end turn out to be the same writing, read from its two sides.",
            "bn": "জোরের জায়গায় সামান্য পার্থক্য আছে, তবে তা মতভেদ পর্যন্ত যায় না। তাবারীর শব্দ মুদ্দা, অর্থাৎ সময়কাল। তাঁর নজর জনপদকে দেওয়া সময়ের দৈর্ঘ্যের দিকে। সা'দী ও মুয়াসসারের নজর সেই সময়ের শেষ বিন্দুতে: ধ্বংসের জন্য নির্ধারিত মেয়াদ, সা'দীর ভাষায় মুকাদ্দারুন লি-ইহলাকিহা। তাবারী পরের বাক্যেই দুটিকে এক করে দেন: সেখানে না পৌঁছানো পর্যন্ত আমি তাদের ধ্বংস করি না, আর পৌঁছালে তখনই ধ্বংস করি। সময়ের বিস্তার আর তার শেষ তাই একই লিখন, দুই দিক থেকে পড়া।"
          },
          {
            "en": "The word kitab has already appeared in this surah. 15:1 opens: these are the verses of the Book and a clear Qur'an. A few verses later the same word names the writing of a town's term. The surah does not comment on the echo, and no commentator consulted here draws it out, so it is worth noting only as it stands. Those addressed had a Book they could read aloud, and there was also a writing about them that none of them could read.",
            "bn": "কিতাব শব্দটি এ সূরায় আগেই এসেছে। ১৫:১ আয়াত শুরু হয় এভাবে: এগুলো কিতাবের আয়াত এবং সুস্পষ্ট কুরআন। কয়েক আয়াত পরে সেই একই শব্দ একটা জনপদের মেয়াদের লিখনকে বোঝায়। সূরা এ মিলের দিকে ইঙ্গিত করে না, আর এখানে দেখা কোনো তাফসীরও তা আলাদা করে তোলে না। তাই মিলটা শুধু যেমন আছে তেমনই খেয়াল করে রাখার মতো। যাদের সম্বোধন করা হচ্ছিল, তাদের সামনে ছিল পড়ে শোনানোর মতো এক কিতাব। আর তাদের নিয়েই ছিল আরেক লিখন, যা তাদের কেউ পড়তে পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Comes First",
          "bn": "আগে প্রমাণ, পরে মেয়াদ"
        },
        "p": [
          {
            "en": "Ibn Kathir names a condition the others leave unstated. Allah informs us, he says, that He never destroyed a town except after the proof had been established against it and its term had come to an end: ba'da qiyami al-hujjati 'alayha wa-intiha'i ajaliha. The abridged English of his tafsir renders the same pair: He never destroys a township until He has established evidences for it and its allotted time has ended. Two things are waited for, not a single thing: the argument delivered, and the time run out.",
            "bn": "অন্যরা যে শর্তটা মুখে আনেন না, ইবন কাসীর তা স্পষ্ট করে বলেন। তাঁর ভাষায়, আল্লাহ জানাচ্ছেন যে তিনি কোনো জনপদ ধ্বংস করেননি, যতক্ষণ না তার বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়েছে আর তার মেয়াদ ফুরিয়েছে: বা'দা কিয়ামিল হুজ্জাতি আলাইহা ওয়া ইনতিহাই আজালিহা। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও এই জোড়াটাই বহন করে: তিনি কোনো জনপদ ধ্বংস করেন না, যতক্ষণ না তার জন্য প্রমাণ প্রতিষ্ঠা করেন আর তার নির্ধারিত সময় শেষ হয়। অপেক্ষা একটি জিনিসের নয়, দুটি জিনিসের। যুক্তি পৌঁছে দেওয়া, আর সময় ফুরিয়ে যাওয়া।"
          },
          {
            "en": "The Qur'an states the first condition in its own words. 17:15 says: never would We punish until We sent a messenger. 28:59, quoted above, ties the destruction of towns to a messenger reciting the verses to them. Ibn Kathir's gloss therefore adds no new teaching; it reads 15:4 alongside the verses that already say this. The written term was never a trap laid for people who had not been told. By the time the term arrived, the message had arrived before it and had been answered with denial.",
            "bn": "প্রথম শর্তটা কুরআন নিজের ভাষাতেই বলে দিয়েছে। ১৭:১৫ আয়াতে আছে: রাসূল না পাঠানো পর্যন্ত আমি শাস্তি দিই না। ওপরে উদ্ধৃত ২৮:৫৯ আয়াত জনপদের ধ্বংসকে বেঁধে দেয় এমন রাসূলের সঙ্গে, যিনি তাদের কাছে আয়াত তিলাওয়াত করেন। কাজেই ইবন কাসীরের ব্যাখ্যা নতুন কোনো শিক্ষা যোগ করে না। তিনি ১৫:৪ আয়াতকে পড়েন সেই আয়াতগুলোর পাশে রেখে, যেগুলো কথাটা আগেই বলেছে। লেখা মেয়াদ কখনো অজানা মানুষের জন্য পাতা ফাঁদ ছিল না। মেয়াদ যখন এসেছে, বার্তা এসেছে তার আগেই, আর জবাবে পেয়েছে অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Turns to Makkah",
          "bn": "তাবারীর দৃষ্টি মক্কার দিকে"
        },
        "p": [
          {
            "en": "At-Tabari reads the verse as spoken to the Prophet ﷺ about his own city, and says so plainly. Likewise the people of your town from which you come, Makkah: We will not destroy its idolaters except after their writing has reached its term, because it is of My decree that I do not destroy the people of a town except after their writing reaches its term. In his reading the past towns are the precedent, and the address is to a particular city at the moment of revelation.",
            "bn": "তাবারী আয়াতটিকে পড়েন নবী ﷺ-এর প্রতি তাঁর নিজের শহর সম্পর্কে বলা কথা হিসেবে, আর তা খোলাখুলিই বলেন। আপনি যে জনপদের মানুষ, সেই মক্কার অধিবাসীদের বেলাতেও তাই। তাদের লিখন তার মেয়াদে না পৌঁছানো পর্যন্ত আমি সেখানকার মুশরিকদের ধ্বংস করব না। কারণ আমার ফয়সালা হলো, কোনো জনপদের লোকদের আমি ধ্বংস করি না, যতক্ষণ না তাদের লিখন তার মেয়াদে পৌঁছায়। তাঁর পাঠে বিগত জনপদগুলো নজির, আর সম্বোধন নাজিলের সময়ের একটি নির্দিষ্ট শহরের প্রতি।"
          },
          {
            "en": "The abridged Ibn Kathir calls the passage a message and a warning to the people of Makkah, telling them to give up their shirk, their stubbornness and their disbelief. The Muyassar, as seen above, frames it as a reply to their demand that the punishment be brought on. In every text consulted for this verse, the application stops at the Makkah of the revelation. None of them carries it forward to later cities, and none offers a way of working out when any town's writing will fall due.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত সংস্করণ অংশটিকে বলে মক্কাবাসীদের প্রতি বার্তা ও সতর্কবাণী, যাতে তারা শিরক, হঠকারিতা আর কুফরি ছেড়ে দেয়। মুয়াসসার, যেমনটা আগে দেখা গেছে, একে দেখে শাস্তি ডেকে আনার দাবির জবাব হিসেবে। এ আয়াতের জন্য দেখা প্রতিটি তাফসীরে প্রয়োগ থেমে যায় নাজিলের সময়ের মক্কায়। কেউ তা পরবর্তী কোনো শহরে টেনে নেন না। কোনো জনপদের লিখন কবে পূর্ণ হবে, তা হিসাব করে বের করার কোনো পথও কেউ দেখান না।"
          },
          {
            "en": "The abridged Ibn Kathir covers 15:4 and 15:5 together, and goes on to say that when a nation's time has come He never delays it and never moves it forward. That is the ground of 15:5, and it is left to that verse's own page. Ma'arif al-Qur'an comments on 15:3 to 15:7 as a group, but its comment dwells on the long hope of 15:3 and says nothing particular to this verse, so it is not used here. No text consulted attaches a hadith to 15:4.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত সংস্করণ ১৫:৪ ও ১৫:৫ আয়াত একসঙ্গে আলোচনা করে। সেখানে আরও বলা হয়, কোনো জাতির সময় এসে গেলে তিনি তা পিছিয়েও দেন না, এগিয়েও আনেন না। এটা ১৫:৫ আয়াতের বিষয়, তাই সেটা রইল ওই আয়াতের নিজস্ব পাতার জন্য। মাআরিফুল কুরআন ১৫:৩ থেকে ১৫:৭ আয়াত একসঙ্গে আলোচনা করে। তবে তার আলোচনা ১৫:৩ আয়াতের দীর্ঘ আশা নিয়েই, এ আয়াতের নিজস্ব কোনো কথা তাতে নেই। তাই এখানে তা নেওয়া হয়নি। ১৫:৪ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেওয়া হয়েছে, এমন কিছু দেখা তাফসীরগুলোতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "No Date Written for Us",
          "bn": "কারও তারিখ আমাদের হাতে নেই"
        },
        "p": [
          {
            "en": "A limit has to be stated plainly here. This verse describes Allah's decree over towns already destroyed, as the text and its commentators describe it. It licenses nothing against any living person or community. It gives nobody the right to call an earthquake, a flood, a war or a ruined city a punishment, or to name the people caught in it as those whose term had come. The writing, in al-Qurtubi's gloss, is kept in the Preserved Tablet, and no living person has read it.",
            "bn": "এখানে একটা সীমা স্পষ্ট করে বলা দরকার। আয়াতটি বিগত ধ্বংসপ্রাপ্ত জনপদগুলোর উপর আল্লাহর ফয়সালার বর্ণনা দেয়, ঠিক যেভাবে কুরআনের ভাষা আর তার তাফসীরকারেরা তা বর্ণনা করেন। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। ভূমিকম্প, বন্যা, যুদ্ধ বা বিধ্বস্ত কোনো শহরকে শাস্তি বলার অধিকার সে কাউকে দেয় না। সেখানে আটকে পড়া মানুষদের মেয়াদ পূর্ণ হয়েছে, এ কথা বলার অধিকারও দেয় না। কুরতুবীর ব্যাখ্যায় লিখনটা রাখা আছে লাওহে মাহফূযে, আর কোনো জীবিত মানুষ তা পড়েনি।"
          },
          {
            "en": "Even at-Tabari's application stays inside what was revealed. He speaks of the idolaters of Makkah in the Prophet's own lifetime, and he makes the timing Allah's decree, not a forecast anybody could make. As-Sa'di's description, a town deserving of the punishment, is a judgment the verse leaves with Allah; a person watching suffering from the outside has no access to it. When others are struck by calamity, what is asked of a believer is help and du'a for them, and a look at his own state.",
            "bn": "তাবারীর প্রয়োগও নাজিল হওয়া কথার সীমার ভেতরেই থাকে। তিনি বলেন নবী ﷺ-এর জীবদ্দশায় মক্কার মুশরিকদের কথা। আর সময়টাকে তিনি রাখেন আল্লাহর ফয়সালা হিসেবে, এমন কোনো ভবিষ্যদ্বাণী হিসেবে নয় যা কেউ করতে পারে। সা'দী যে বলেছেন জনপদটি শাস্তির যোগ্য ছিল, সে বিচার আয়াতটি আল্লাহর হাতেই রেখে দেয়। বাইরে দাঁড়িয়ে যে মানুষ কারও কষ্ট দেখছে, সে বিচার জানার কোনো উপায় তার নেই। অন্যরা বিপদে পড়লে মুমিনের কাজ হলো তাদের সাহায্য করা, তাদের জন্য দোয়া করা, আর নিজের অবস্থার দিকে একবার তাকানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Quiet Is Not Safety",
          "bn": "নীরবতা মানেই নিরাপত্তা নয়"
        },
        "p": [
          {
            "en": "Read with 15:3, the verse also exposes a common mistake. The deniers ate, enjoyed themselves and were diverted by hope, and nothing fell on them. The quiet looked like evidence that nothing ever would. The verse says the quiet was the term still running. Al-Baghawi's wording is exact: the punishment does not come to them until they reach it. The delay was neither forgetfulness nor approval. It was a written span with a known end, and those living inside it took its length for permanence.",
            "bn": "১৫:৩ আয়াতের সঙ্গে মিলিয়ে পড়লে এ আয়াত একটা চেনা ভুলও ধরিয়ে দেয়। অস্বীকারকারীরা খেয়েছে, ভোগ করেছে, আশায় ভুলে থেকেছে, অথচ তাদের উপর কিছু নেমে আসেনি। এ নীরবতাকে মনে হয়েছে প্রমাণ, যেন কখনো কিছুই আসবে না। আয়াতটি বলছে, নীরবতা মানে মেয়াদ তখনো চলছিল। বাগাভীর কথা একেবারে মাপা: সেখানে না পৌঁছানো পর্যন্ত শাস্তি তাদের কাছে আসে না। এ দেরি ভুলে যাওয়াও ছিল না, সম্মতিও ছিল না। এ ছিল লিখে রাখা এক সময়কাল, যার শেষটা জানা। যারা তার ভেতরে বাস করছিল, তারা সময়টা লম্বা দেখে ভেবে বসেছিল, এ চিরকাল চলবে।"
          },
          {
            "en": "A few verses on, 15:8 gives the other edge of the same span: We do not send down the angels except with the truth, and they would not then be reprieved. The respite and its closing both sit inside this short passage. Between them lies the only time in which anything can still change. The passage opens, in 15:1, with a clear Qur'an placed in that time, not after it, which is itself a statement about what the time was for.",
            "bn": "কয়েক আয়াত পরে ১৫:৮ একই সময়কালের অন্য প্রান্তটা দেখায়: আমি ফেরেশতা নাজিল করি কেবল সত্যসহ, আর তখন তাদের আর অবকাশ দেওয়া হবে না। অবকাশ আর তার সমাপ্তি, দুটোই এই ছোট অংশটুকুর ভেতরে। এ দুয়ের মাঝখানেই সেই সময়, যখন এখনো কিছু বদলানো যায়। অংশটির শুরুতে, ১৫:১ আয়াতে, সুস্পষ্ট কুরআন রাখা হয়েছে সেই সময়ের ভেতরেই, তার পরে নয়। সময়টা কীসের জন্য ছিল, সে কথাও এতে বলা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "My Own Unread Date",
          "bn": "আমার না-পড়া তারিখ"
        },
        "p": [
          {
            "en": "The verse speaks of towns, but the rule behind it reaches every life. Every respite has a written term, mine included, and like the towns I cannot read it in advance. What I can read is the order Ibn Kathir set out: the proof first, the term after. For a reader holding this surah, the first has already happened. The verses of the Book and a clear Qur'an are in his hands. Whatever time remains to him is lived after the proof, not before it.",
            "bn": "আয়াতটি জনপদের কথা বলে, কিন্তু তার পেছনের নিয়ম প্রতিটি জীবন পর্যন্ত পৌঁছায়। প্রতিটি অবকাশের একটা লেখা মেয়াদ আছে, আমারটাও। আর জনপদগুলোর মতো আমিও তা আগে থেকে পড়তে পারি না। যা পড়তে পারি, তা হলো ইবন কাসীরের বলা ক্রম: আগে প্রমাণ, পরে মেয়াদ। এ সূরা যার হাতে, তার জন্য প্রথমটা ঘটে গেছে। কিতাবের আয়াত আর সুস্পষ্ট কুরআন তার সামনেই। তার হাতে যতটুকু সময় বাকি, তা কাটছে প্রমাণ আসার পরে, আগে নয়।"
          },
          {
            "en": "Ma'lum, known, is the verse's last word, and it cuts in a direction worth feeling. The term is known, and at-Tabari's gloss keeps that sense with its known period; yet the towns living inside it did not know it. Al-Qurtubi's answer to where it is known is the Preserved Tablet. The same holds for a single life. My end is fixed and known, and the knowing is not mine. That is no reason for dread. It is a reason to keep my accounts short, and to put my hope in Him who holds the writing.",
            "bn": "মা'লূম, অর্থাৎ জানা, আয়াতের শেষ শব্দ। শব্দটার ভেতরে এমন একটা কথা আছে, যা মন দিয়ে অনুভব করার মতো। মেয়াদটা জানা, তাবারীর ব্যাখ্যাও জানা সময়কালের কথা বলে। অথচ যে জনপদগুলো তার ভেতরে বাস করছিল, তারা তা জানত না। কোথায় তা জানা, কুরতুবীর জবাব: লাওহে মাহফূযে। একটা জীবনের বেলাতেও কথাটা একই। আমার শেষ নির্ধারিত এবং জানা, তবে সে জ্ঞান আমার নয়। এতে আতঙ্কিত হওয়ার কিছু নেই। বরং এ কারণেই নিজের হিসাব সব সময় মিটিয়ে রাখা দরকার, আর আশা রাখা দরকার তাঁর উপর, লিখনটা যাঁর কাছে।"
          },
          {
            "en": "What is the respite for, then? Not for calculating how much of it is left, which cannot be done, and not for the long hope of 15:3, the plan that quietly assumes the end is far away. It is for answering while an answer still counts: a tawbah made today rather than filed under later, a habit dropped rather than scheduled for dropping, a person I wronged told so and asked to forgive. The deniers were told they would come to know. The believer's opening is to know now, while knowing can still change something.",
            "bn": "তাহলে অবকাশটা কীসের জন্য? কতটুকু বাকি আছে তা হিসাব করার জন্য নয়, কারণ সে হিসাব করা যায় না। ১৫:৩ আয়াতের সেই দীর্ঘ আশার জন্যও নয়, যে পরিকল্পনা চুপচাপ ধরে নেয় শেষটা অনেক দূরে। অবকাশ হলো জবাব দেওয়ার সময়, যতক্ষণ জবাবের দাম আছে। যে তওবা আজই করা যায়, তা পরের জন্য তুলে রাখা নয়। যে অভ্যাস ছাড়া দরকার, তা ছাড়ার দিন ঠিক করে রাখা নয়, এখনই ছেড়ে দেওয়া। যার উপর অন্যায় করেছি, তাকে তা স্বীকার করে মাফ চাওয়া। অস্বীকারকারীদের বলা হয়েছিল, শীঘ্রই তারা জানতে পারবে। মুমিনের সুযোগ হলো এখনই জানা, যখন জানা দিয়ে এখনো কিছু বদলানো যায়।"
          }
        ]
      }
    ]
  },
  "15:6": {
    "sections": [
      {
        "h": {
          "en": "Right After the Fixed Terms",
          "bn": "নির্ধারিত মেয়াদের ঠিক পরে"
        },
        "p": [
          {
            "en": "The passage turns here from a warning to a scene. Verses 15:3 to 15:5 tell the Prophet ﷺ to leave the deniers to their eating and their distracting hopes, and say that every town that was destroyed had a known term, which no nation can bring forward or put back. Then 15:6 reports what those deniers were saying in the meantime: wa-qalu ya ayyuha lladhi nuzzila 'alayhi dh-dhikru innaka la-majnun, and they said, O you upon whom the Reminder has been sent down, you are surely mad. The charge is theirs, and the surah goes on to answer it.",
            "bn": "এখানে এসে সতর্কবাণী থেকে কথা মোড় নেয় একটা দৃশ্যের দিকে। ১৫:৩ থেকে ১৫:৫ আয়াত নবী ﷺ-কে বলে, অস্বীকারকারীদের খাওয়াদাওয়া আর উদাসীন করে রাখা আশার মধ্যে ছেড়ে দিতে। সেখানে এ কথাও আছে যে, ধ্বংস হওয়া প্রতিটি জনপদের জন্য নির্দিষ্ট মেয়াদ লেখা ছিল, কোনো জাতি তা এগিয়ে আনতে বা পিছিয়ে দিতে পারে না। এরপর ১৫:৬ আয়াত জানায়, এর মধ্যে ওই অস্বীকারকারীরা কী বলছিল: ওয়া কালূ ইয়া আইয়ুহাল্লাযী নুযযিলা আলাইহিয যিকরু ইন্নাকা লামাজনূন। তারা বলল, ওহে, যার উপর উপদেশবাণী নাযিল হয়েছে, তুমি তো নিশ্চয়ই পাগল। অভিযোগটা তাদের, আর সূরা সামনে গিয়ে এর জবাব দেয়।"
          },
          {
            "en": "The commentators name the speakers in slightly different ways. At-Tabari writes the verse as words spoken to the Prophet ﷺ himself: these idolaters of your people said to you, O Muhammad. Al-Qurtubi says it was said by the disbelievers of Quraysh, and al-Baghawi glosses wa-qalu, and they said, as the idolaters of Makkah. The Muyassar and as-Sa'di both call them al-mukadhdhibun, those who denied him. Ibn Kathir opens with what the words show about the speakers: Allah is telling us of their disbelief, their insolence and their stubbornness, kufrihim wa-'utuwwihim wa-'inadihim, in saying this.",
            "bn": "কারা বলেছিল, তাফসীরকারেরা তা একটু ভিন্ন ভিন্ন ভাষায় জানান। তাবারী আয়াতটিকে লেখেন সরাসরি নবী ﷺ-কে শোনানো কথা হিসেবে: হে মুহাম্মাদ, তোমার কওমের এই মুশরিকরা তোমাকে বলল। কুরতুবী বলেন, কথাটা বলেছিল কুরাইশের কাফিররা। বাগাভী ওয়া কালূ, অর্থাৎ 'তারা বলল'-এর ব্যাখ্যায় লেখেন: মক্কার মুশরিকরা। মুয়াসসার ও সা'দী দুজনেই তাদের বলেন আল-মুকাযযিবূন, যারা তাঁকে মিথ্যা বলেছিল। ইবন কাসীর শুরু করেন কথাটা বক্তাদের সম্পর্কে কী জানিয়ে দেয় তা দিয়ে। তাঁর ভাষায়, এ কথা বলার মধ্য দিয়ে আল্লাহ আমাদের জানাচ্ছেন তাদের কুফর, ঔদ্ধত্য আর হঠকারিতার খবর: কুফরিহিম ওয়া উতুওয়্যিহিম ওয়া ইনাদিহিম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Title Said as a Jeer",
          "bn": "ঠাট্টার সুরে দেওয়া উপাধি"
        },
        "p": [
          {
            "en": "The address is the strange part of the sentence. Ya ayyuha lladhi nuzzila 'alayhi dh-dhikr names the Prophet ﷺ by exactly what Muslims affirm of him: the one to whom the Reminder came down. Four of the fetched commentators say it was spoken in mockery. Al-Qurtubi says the Quraysh said it 'ala jihat al-istihza', by way of ridicule. The Muyassar sets the same word, istihza'an, in front of the whole sentence. As-Sa'di doubles it: istihza'an wa-sukhriyyatan, in mockery and derision. The words of the title were true; the voice that said them was sneering.",
            "bn": "বাক্যের অদ্ভুত অংশটা হলো সম্বোধন। ইয়া আইয়ুহাল্লাযী নুযযিলা আলাইহিয যিকর বলে তারা নবী ﷺ-কে ডাকল ঠিক সেই পরিচয়ে, যা মুসলিমরা তাঁর ব্যাপারে বিশ্বাস করে: যাঁর উপর উপদেশবাণী নেমে এসেছে। এখানে যেসব তাফসীর দেখা হয়েছে, তার চারটি বলে, কথাটা ছিল ঠাট্টা। কুরতুবী বলেন, কুরাইশরা এটা বলেছিল আলা জিহাতিল ইসতিহযা, বিদ্রূপের ছলে। মুয়াসসার পুরো বাক্যের আগে বসিয়ে দেয় একই শব্দ: ইসতিহযাআন। সা'দী শব্দটা দ্বিগুণ করেন: ইসতিহযাআন ওয়া সুখরিয়্যাতান, উপহাস আর তামাশা করে। উপাধির শব্দগুলো ছিল সত্য। যে গলায় তা উচ্চারিত হলো, তাতে ছিল তাচ্ছিল্য।"
          },
          {
            "en": "Al-Baghawi is the most exact about where the mockery lay. They meant Muhammad ﷺ by the address, he writes, and they mentioned the sending down of the Reminder by way of mockery: wa-dhakaru tanzil adh-dhikr 'ala sabil al-istihza'. Ibn Kathir and as-Sa'di frame the same phrase as a claim they rejected. Ibn Kathir glosses it as alladhi yadda'i dhalika, the one who claims that, and as-Sa'di adds 'ala za'mika, on your claim. One reading, two emphases: the first group stresses the scorn in the voice, the second the denial behind it.",
            "bn": "ঠাট্টাটা ঠিক কোথায়, সে ব্যাপারে বাগাভী সবচেয়ে সুনির্দিষ্ট। তিনি লেখেন, এ সম্বোধনে তারা মুহাম্মাদ ﷺ-কেই বুঝিয়েছিল, আর উপদেশবাণী নাযিলের কথাটা তুলেছিল বিদ্রূপের পথ ধরে: ওয়া যাকারূ তানযীলায যিকরি আলা সাবীলিল ইসতিহযা। ইবন কাসীর ও সা'দী একই কথাকে দেখেন এমন এক দাবি হিসেবে, যা তারা মানত না। ইবন কাসীরের ব্যাখ্যা: আল্লাযী ইয়াদ্দাঈ যালিক, যে এমন দাবি করে। সা'দী যোগ করেন আলা যা'মিক, তোমার দাবি অনুযায়ী। পাঠ একটাই, জোর দুই জায়গায়। প্রথম দল জোর দেন গলার তাচ্ছিল্যে, দ্বিতীয় দল তার পেছনের অস্বীকারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reminder in Their Mouths",
          "bn": "তাদের মুখে উপদেশবাণী"
        },
        "p": [
          {
            "en": "What is the Dhikr they named? The commentators answer briefly. Al-Baghawi glosses it as al-Qur'an, and the Muyassar writes al-Qur'an straight into its paraphrase in place of adh-dhikr. At-Tabari gives the word a little more room: it is the Qur'an, alladhi dhakara Allahu fihi mawa'iza khalqihi, in which Allah set down admonitions for His creation. On his gloss the name points to what the Book holds. It is called a Reminder because it carries admonitions, words addressed to people so that they take heed, and that is the Book the mockers were naming.",
            "bn": "তারা যে যিকরের নাম নিল, সেটা কী? তাফসীরকারেরা সংক্ষেপে উত্তর দেন। বাগাভী এর ব্যাখ্যা করেন আল-কুরআন বলে। মুয়াসসার আয-যিকরের জায়গায় সরাসরি আল-কুরআন বসিয়েই ভাবার্থ লেখে। তাবারী শব্দটাকে আরেকটু জায়গা দেন। তাঁর ভাষায়, এ সেই কুরআন, আল্লাযী যাকারাল্লাহু ফীহি মাওয়াইযা খালকিহী, যার মধ্যে আল্লাহ তাঁর সৃষ্টির জন্য উপদেশগুলো লিখে রেখেছেন। তাঁর ব্যাখ্যায় নামটাই বলে দেয় কিতাবের ভেতরে কী আছে। একে উপদেশবাণী বলা হয়, কারণ এতে আছে নসীহত, মানুষকে সজাগ করার জন্য বলা কথা। ঠাট্টাকারীরা নাম নিচ্ছিল এই কিতাবেরই।"
          },
          {
            "en": "The verb in their sentence is passive, nuzzila, has been sent down, and in their mouths it names no one as the sender. The surah does not leave that gap open for long. A few verses later, in 15:9, Allah uses the same verb with Himself as its subject; the article on that verse follows the echo, so it is only pointed to here. For this verse the point is smaller and sharper. Even while ridiculing him, the deniers identified the Prophet ﷺ by the Book he brought, and the Book is what the surah goes on to defend.",
            "bn": "তাদের বাক্যের ক্রিয়াটি কর্মবাচ্যে: নুযযিলা, নাযিল করা হয়েছে। তাদের মুখে কে নাযিল করল, তার কোনো নাম নেই। সূরা এই ফাঁক বেশিক্ষণ খোলা রাখে না। কয়েক আয়াত পরে ১৫:৯ আয়াতে আল্লাহ একই ক্রিয়া ব্যবহার করেন, আর কর্তা হিসেবে নিজেকেই বলেন। সেই প্রতিধ্বনির আলোচনা ওই আয়াতের প্রবন্ধে আছে, তাই এখানে শুধু ইঙ্গিত রইল। এ আয়াতের কথাটা ছোট, কিন্তু ধারালো। নবী ﷺ-কে বিদ্রূপ করার সময়ও অস্বীকারকারীরা তাঁকে চিনিয়েছে তাঁর আনা কিতাব দিয়ে। আর সূরা সামনে গিয়ে সেই কিতাবেরই পক্ষে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Gods, Fathers, and One Man's Word",
          "bn": "উপাস্য, বাপদাদা আর একজনের কথা"
        },
        "p": [
          {
            "en": "The Muyassar paraphrases their la-majnun as la-dhahibu l-'aql, one whose reason has gone. That was what they meant, and it is recorded here only as their claim. The commentators turn at once to a different question: on what ground did the deniers say it? All three who answer name the same ground, his call. At-Tabari puts it in their voice: you are mad fi du'a'ika iyyana ila an nattabi'aka wa-nadhara alihatana, in your calling us to follow you and to leave our gods. On his reading the offence was the call to give up their gods.",
            "bn": "মুয়াসসার তাদের লামাজনূন কথাটির ভাবার্থ করে লাযাহিবুল আকল দিয়ে, অর্থাৎ যার বুদ্ধি লোপ পেয়েছে। তারা এটাই বোঝাতে চেয়েছিল, আর এখানে কথাটা রাখা হলো কেবল তাদের দাবি হিসেবে। তাফসীরকারেরা সঙ্গে সঙ্গে অন্য একটা প্রশ্নে চলে যান: কিসের ভিত্তিতে অস্বীকারকারীরা এ কথা বলল? যে তিনজন উত্তর দেন, তাঁরা সবাই একই ভিত্তির কথা বলেন: তাঁর দাওয়াত। তাবারী কথাটা বসান তাদেরই মুখে। তুমি পাগল, ফী দুআইকা ইয়্যানা ইলা আন নাত্তাবিআকা ওয়া নাযারা আলিহাতানা। অর্থাৎ, তুমি যে আমাদের ডাকছ তোমার অনুসরণ করতে আর আমাদের উপাস্যদের ছেড়ে দিতে। তাবারীর পাঠে আপত্তির জায়গা ছিল উপাস্যদের ছেড়ে দেওয়ার ডাক।"
          },
          {
            "en": "Ibn Kathir keeps the same call and names a different thing to be left: wa-tarki ma wajadna 'alayhi aba'ana, and leaving what we found our fathers upon. The abridged English renders it as by your invitation to us to follow you and leave the way of our forefathers. As-Sa'di keeps the fathers and adds a reason of his own. They called him mad, he writes, idh tazunnu anna sanattabi'uka wa-natruku ma wajadna 'alayhi aba'ana li-mujarradi qawlika: since you suppose that we will follow you and abandon what we found our fathers upon, merely on your word.",
            "bn": "ইবন কাসীর দাওয়াতের কথাটা ঠিক রাখেন, কিন্তু ছেড়ে দেওয়ার বিষয় হিসেবে বলেন অন্য জিনিস: ওয়া তারকি মা ওয়াজাদনা আলাইহি আবাআনা, আর বাপদাদাকে যে পথে পেয়েছি তা ছেড়ে দেওয়া। সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: তোমার অনুসরণ করতে আর পূর্বপুরুষদের পথ ছাড়তে আমাদের প্রতি তোমার আহ্বানের কারণে। সা'দী বাপদাদার কথা রাখেন, সঙ্গে নিজের একটা কারণও জোড়েন। তিনি লেখেন, তারা তাঁকে পাগল বলেছিল, ইয তাযুন্নু আন্না সানাত্তাবিউকা ওয়া নাতরুকু মা ওয়াজাদনা আলাইহি আবাআনা লিমুজাররাদি কাওলিক। অর্থাৎ, কারণ তুমি ভাবছ, শুধু তোমার মুখের কথায় আমরা তোমার পেছনে চলব আর বাপদাদার পথ ছেড়ে দেব।"
          },
          {
            "en": "The three accounts differ in emphasis, not in substance. At-Tabari places the offence in their gods, Ibn Kathir in inherited custom, and as-Sa'di in the expectation of being followed on his word alone. This article keeps all three and settles none. The Qur'an itself reports the same pairing elsewhere, in 37:36, where deniers ask, are we to leave our gods for a mad poet? That is the Qur'an's own record of what deniers said, not a gloss any commentator gives on this verse. As-Sa'di's phrase, on your word alone, also leads straight into the next verse.",
            "bn": "তিনটি ব্যাখ্যার পার্থক্য জোরের জায়গায়, মূল কথায় নয়। তাবারী আপত্তির কেন্দ্র রাখেন তাদের উপাস্যে। ইবন কাসীর রাখেন উত্তরাধিকারে পাওয়া রীতিতে। আর সা'দী রাখেন এই প্রত্যাশায় যে শুধু তাঁর কথাতেই লোকে তাঁর অনুসরণ করবে। এ প্রবন্ধ তিনটিই রাখছে, কোনোটির পক্ষে রায় দিচ্ছে না। কুরআন নিজেও অন্য জায়গায় এই জোড়া কথা তুলে এনেছে। ৩৭:৩৬ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করে, এক পাগল কবির কথায় কি আমরা আমাদের উপাস্যদের ছেড়ে দেব? এটা অস্বীকারকারীদের কথার কুরআনি বিবরণ, এ আয়াতের কোনো তাফসীরকারের ব্যাখ্যা নয়। সা'দীর কথাটা, শুধু তোমার মুখের কথায়, আমাদের সোজা নিয়ে যায় পরের আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Answered in the Same Frame",
          "bn": "একই গড়নে দেওয়া জবাব"
        },
        "p": [
          {
            "en": "Their sentence is built for emphasis: inna, surely, joined to ka, you, and then the lam of emphasis on majnun. It is the language of people announcing a settled verdict. This article repeats that verdict only as their words, made by men who, on the commentators' account, were mocking. Notice too what the reason they gave was about. Every ground the commentators record concerns what he was calling them to: their gods, their fathers' way, his word. None of it concerns the soundness of the man himself, whose honour the Qur'an defends in plain terms.",
            "bn": "তাদের বাক্যটা বানানো হয়েছে জোর দেওয়ার জন্য: ইন্না, নিশ্চয়ই, তার সঙ্গে কা, তুমি, তারপর মাজনূন শব্দের আগে জোর দেওয়ার লাম। ভাষাটা এমন লোকের, যারা পাকা রায় ঘোষণা করছে। এ প্রবন্ধ সেই রায় উদ্ধৃত করছে শুধু তাদের কথা হিসেবে। তাফসীরকারদের বিবরণে এ কথা যারা বলেছিল, তারা ঠাট্টা করছিল। আরেকটা জিনিস খেয়াল করার মতো। তাফসীরকারেরা যত কারণ উল্লেখ করেছেন, সবই তাঁর দাওয়াতের বিষয় নিয়ে: তাদের উপাস্য, বাপদাদার পথ, তাঁর মুখের কথা। মানুষটির নিজের সুস্থতা নিয়ে এর কোনোটিই নয়। আর তাঁর মর্যাদার পক্ষে কুরআন দাঁড়িয়েছে স্পষ্ট ভাষায়।"
          },
          {
            "en": "The Qur'an answers the charge in its own words, in several surahs. In 68:2 Allah says, ma anta bi-ni'mati rabbika bi-majnun: you are not, by the favour of your Lord, mad. In 52:29 the Prophet ﷺ is told to go on reminding, for by the favour of his Lord he is neither a soothsayer nor mad. In 81:22, wa-ma sahibukum bi-majnun, its hearers are told that their companion is not mad. In 7:184 and 34:46 the Qur'an says the same of their companion and adds that he is a warner.",
            "bn": "কুরআন নিজের ভাষায় একাধিক সূরায় এ অভিযোগের জবাব দিয়েছে। ৬৮:২ আয়াতে আল্লাহ বলেন, মা আনতা বিনি'মাতি রাব্বিকা বিমাজনূন: তোমার রবের অনুগ্রহে তুমি পাগল নও। ৫২:২৯ আয়াতে নবী ﷺ-কে বলা হয় উপদেশ দিয়ে যেতে, কারণ রবের অনুগ্রহে তিনি গণকও নন, পাগলও নন। ৮১:২২ আয়াতে, ওয়া মা সাহিবুকুম বিমাজনূন, যারা তাঁকে চিনত তাদের জানানো হয়, তোমাদের সঙ্গী পাগল নন। ৭:১৮৪ ও ৩৪:৪৬ আয়াতেও কুরআন তাদের সঙ্গী সম্পর্কে একই কথা বলে, আর যোগ করে যে তিনি একজন সতর্ককারী।"
          },
          {
            "en": "Set side by side, two sentences share a frame. They said innaka la-majnun, surely you are mad. Two verses after 68:2, in 68:4, Allah says wa-innaka la-'ala khuluqin 'azim, and surely you are of a mighty character. Both join inna to you and add the lam of emphasis. None of the commentaries fetched for 15:6 makes this comparison; it is a reader's observation from the wording of the two verses. What it shows is simple: the emphasis the mockers spent on an insult, the Qur'an spends on praise of the same man.",
            "bn": "দুটি বাক্য পাশাপাশি রাখলে দেখা যায়, গড়ন একই। তারা বলেছিল, ইন্নাকা লামাজনূন, তুমি তো নিশ্চয়ই পাগল। ৬৮:২ আয়াতের দুই আয়াত পরে, ৬৮:৪ আয়াতে আল্লাহ বলেন, ওয়া ইন্নাকা লাআলা খুলুকিন আযীম, আর নিশ্চয়ই তুমি মহান চরিত্রের অধিকারী। দুটিতেই ইন্না যুক্ত হয়েছে 'তুমি'-র সঙ্গে, আর আছে জোর দেওয়ার লাম। ১৫:৬ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এই তুলনা করেনি। এটা দুই আয়াতের শব্দ দেখে একজন পাঠকের পর্যবেক্ষণ। কথাটা সহজ: ঠাট্টাকারীরা যে জোর খরচ করেছিল গালিতে, কুরআন সেই জোর খরচ করে একই মানুষের প্রশংসায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Jeer to Demand",
          "bn": "বিদ্রূপ থেকে দাবিতে"
        },
        "p": [
          {
            "en": "The Muyassar does not stop at the end of 15:6. It runs the next verse into the same speech: after the insult comes, why do you not bring us the angels, if you are truthful, to bear witness that Allah sent you? Ibn Kathir, in the abridged English, glosses 15:7 the same way: angels to bear witness that what he brought is true. Read like this, the jeer and the demand belong together. Having refused to take his word, as as-Sa'di frames their complaint, they ask for a witness from heaven to settle the matter.",
            "bn": "মুয়াসসার ১৫:৬ আয়াতের শেষে থেমে যায় না। পরের আয়াতকেও সে একই কথার ভেতরে টেনে আনে। গালির পরেই আসে: তুমি সত্যবাদী হলে আমাদের কাছে ফেরেশতা আনছ না কেন, যারা সাক্ষ্য দেবে যে আল্লাহ তোমাকে পাঠিয়েছেন? সংক্ষিপ্ত ইংরেজি সংস্করণে ইবন কাসীরও ১৫:৭ আয়াতের একই ব্যাখ্যা দেন: এমন ফেরেশতা, যারা সাক্ষ্য দেবে যে তিনি যা এনেছেন তা সত্য। এভাবে পড়লে বিদ্রূপ আর দাবি একসঙ্গে বাঁধা। সা'দী তাদের আপত্তিকে যেভাবে সাজান, সে অনুযায়ী তারা তাঁর মুখের কথা মানেনি। তাই ব্যাপারটা মীমাংসা করতে তারা চাইল আসমান থেকে কোনো সাক্ষী।"
          },
          {
            "en": "Ibn Kathir sets this demand beside two others that the Qur'an records. Pharaoh asked why bracelets of gold had not been placed on Musa (AS), or angels come with him in company (43:53). And those who do not expect to meet Allah asked why angels were not sent down to them, or why they did not see their Lord; on the day they do see the angels there will be no good news for the criminals (25:21 and 25:22). The reply to the demand comes in 15:8, that the angels are sent down only with the truth, and it belongs to that verse.",
            "bn": "ইবন কাসীর এ দাবির পাশে রাখেন কুরআনে উল্লেখ করা আরও দুটি দাবি। ফিরআউন জানতে চেয়েছিল, মূসা (আঃ)-কে কেন সোনার কাঁকন পরানো হলো না, কিংবা তাঁর সঙ্গে সারি বেঁধে ফেরেশতারা কেন এল না (৪৩:৫৩)। আর যারা আল্লাহর সাক্ষাতের আশা রাখে না, তারা বলেছিল, আমাদের কাছে ফেরেশতা নামানো হয় না কেন, কিংবা আমরা আমাদের রবকে দেখি না কেন। যেদিন তারা সত্যিই ফেরেশতাদের দেখবে, সেদিন অপরাধীদের জন্য কোনো সুসংবাদ থাকবে না (২৫:২১ ও ২৫:২২)। দাবির জবাব আসে ১৫:৮ আয়াতে: ফেরেশতা নামানো হয় কেবল সত্য নিয়ে। সে আলোচনা ওই আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Words, Reported as Theirs",
          "bn": "যার কথা, তার নামেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what one group said to the Prophet ﷺ in Makkah: the disbelievers of Quraysh in al-Qurtubi, the idolaters of Makkah in al-Baghawi. It describes what the text describes. It licenses nothing against any living person or community, and it gives no one the right to brand a critic, a neighbour of another faith or anyone else as one of these mockers on the strength of this verse. The charge of madness belongs to those who made it, and it is repeated here only as theirs, never as a description of him ﷺ.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। মক্কায় একটি দল নবী ﷺ-কে যা বলেছিল, আয়াতটি তা-ই জানায়। কুরতুবীর মতে তারা কুরাইশের কাফির, বাগাভীর মতে মক্কার মুশরিক। আয়াতের ভাষা যা বর্ণনা করে, আয়াত তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। এর জোরে কোনো সমালোচক, ভিন্ন ধর্মের প্রতিবেশী বা অন্য কাউকে সেই ঠাট্টাকারীদের একজন বলে দাগিয়ে দেওয়ার অধিকার কারও নেই। পাগল বলার অভিযোগটা যারা তুলেছিল, তাদেরই। এখানে তা উদ্ধৃত হয়েছে কেবল তাদের কথা হিসেবে, কখনোই তাঁর ﷺ বর্ণনা হিসেবে নয়।"
          },
          {
            "en": "The sources fetched for this verse are short, and this article does not stretch them. None of them attaches a hadith to 15:6, so this article quotes none, and none reports a particular occasion for its revelation; its setting is its place in the passage. Ma'arif al-Qur'an files one comment under 15:3 to 15:7, but that comment discusses only 15:3 and the hopes that distract, so it adds nothing here. The comfort that messengers before him were mocked too comes in 15:10 and 15:11, and is read in its own place.",
            "bn": "এ আয়াতের জন্য যেসব উৎস দেখা হয়েছে, সেগুলো ছোট, আর এ প্রবন্ধ সেগুলোকে টেনে লম্বা করেনি। কোনোটিই ১৫:৬ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস উদ্ধৃত হয়নি। কোনোটিতে আয়াতটি নাযিলের নির্দিষ্ট কোনো উপলক্ষের বিবরণও নেই। এর প্রেক্ষাপট হলো অংশটির ভেতরে এর অবস্থান। মাআরিফুল কুরআন ১৫:৩ থেকে ১৫:৭ আয়াতের অধীনে একটিমাত্র আলোচনা রাখে, কিন্তু সেখানে কথা শুধু ১৫:৩ আয়াত আর উদাসীন করে রাখা আশা নিয়ে। তাই এখানে তা থেকে নেওয়ার কিছু নেই। তাঁর আগের রসূলদের নিয়েও ঠাট্টা হয়েছিল, এই সান্ত্বনা আসে ১৫:১০ ও ১৫:১১ আয়াতে, আর সেখানেই তার আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Label Instead of an Answer",
          "bn": "জবাবের বদলে একটা তকমা"
        },
        "p": [
          {
            "en": "The verse turns towards the reader once one notices what the charge did for those who made it. In the commentators' accounts, the Prophet ﷺ had asked them to follow him and to leave their gods and their fathers' way. That was a claim to be weighed. They did not weigh it. They gave it a name, and the name made weighing unnecessary. The pattern did not end in Makkah. When a sincere word asks me to change something I inherited, it is easier to call the speaker extreme or naive than to ask whether he is right.",
            "bn": "অভিযোগটা যারা তুলেছিল, তাদের জন্য সেটা কী কাজ করল, তা খেয়াল করলে আয়াত পাঠকের দিকে ফিরে আসে। তাফসীরকারদের বিবরণে নবী ﷺ তাদের ডেকেছিলেন তাঁর অনুসরণ করতে, উপাস্য আর বাপদাদার পথ ছেড়ে দিতে। এ এমন এক দাবি, যা ওজন করে দেখার কথা। তারা ওজন করেনি। তারা এর একটা নাম দিয়ে দিল, আর নামটাই ওজন করার দরকার ফুরিয়ে দিল। এ ধারা মক্কায় শেষ হয়নি। উত্তরাধিকারে পাওয়া কোনো কিছু বদলাতে যখন কোনো আন্তরিক কথা আমাকে ডাকে, তখন বক্তাকে কট্টর বা সরল বলে দেওয়া সহজ। সে ঠিক বলছে কি না, সেই প্রশ্ন করা কঠিন।"
          },
          {
            "en": "As-Sa'di's gloss sharpens the question. In his reading they found it absurd to be asked to follow on his word alone, yet the custom they were defending is named, in the words he gives them, only as what they found their fathers upon. A reader can ask which of his own habits would survive the demand for proof he makes of others. And whoever is mocked for holding to the Qur'an can remember that the Book named in this taunt is the same Book that answers it: by the favour of your Lord, you are not mad.",
            "bn": "সা'দীর ব্যাখ্যা প্রশ্নটাকে আরও ধারালো করে। তাঁর পাঠে, শুধু তাঁর মুখের কথায় অনুসরণ করতে বলাটাই তাদের কাছে অযৌক্তিক ঠেকেছিল। অথচ যে রীতি তারা আঁকড়ে ছিল, সা'দী তাদের মুখে যে কথা বসান, তাতে সেই রীতির পরিচয় কেবল এটুকুই: বাপদাদাকে এ পথে পেয়েছি। অন্যের কাছে আমি যে প্রমাণ চাই, আমার নিজের কোন অভ্যাস সেই প্রমাণের দাবিতে টিকবে, পাঠক নিজেকে এ প্রশ্ন করতে পারেন। আর কুরআন আঁকড়ে থাকার জন্য যাকে নিয়ে লোকে হাসে, তিনি মনে রাখতে পারেন: এই বিদ্রূপে যে কিতাবের নাম এসেছে, জবাবও দিয়েছে সেই কিতাবই। তোমার রবের অনুগ্রহে তুমি পাগল নও।"
          }
        ]
      }
    ]
  },
  "15:9": {
    "sections": [
      {
        "h": {
          "en": "After They Called Him Mad",
          "bn": "পাগল বলার পরের জবাব"
        },
        "p": [
          {
            "en": "The verse answers a scene. In 15:6 the deniers address the Prophet ﷺ as the one upon whom adh-dhikr has been sent down, and then call him mad. Ibn Kathir, in the abridged English, reads the address as scorn: the one who claims to receive it. They called him mad, he explains, for inviting them to follow him and leave the way of their forefathers. In 15:7 they ask why he does not bring the angels, which Ibn Kathir glosses as angels to bear witness that what he brought is true.",
            "bn": "আয়াতটি একটা দৃশ্যের জবাব। ১৫:৬ আয়াতে অস্বীকারকারীরা নবী ﷺ-কে ডাকে 'যার ওপর যিকর নাযিল হয়েছে' বলে, তারপর তাঁকে পাগল বলে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এই সম্বোধনকে ঠাট্টা হিসেবে পড়ে: মানে, যে লোক দাবি করে তার কাছে তা আসে। তিনি বলেন, তাঁকে পাগল বলা হয়েছিল কারণ তিনি তাদের ডাকছিলেন তাঁর অনুসরণ করতে আর বাপদাদার পথ ছেড়ে দিতে। ১৫:৭ আয়াতে তারা জানতে চায়, তিনি ফেরেশতা আনেন না কেন। ইবন কাসীরের ব্যাখ্যায়, এমন ফেরেশতা যারা সাক্ষ্য দেবে যে তাঁর আনা বাণী সত্য।"
          },
          {
            "en": "Then 15:8 replies that the angels are sent down only with the truth, and that the deniers would then have no respite. Ibn Kathir cites Mujahid that the truth here means the Message and the punishment. As-Sa'di opens his comment on 15:9 from that demand: sufficient for them as a sign, if they are truthful, is this mighty Qur'an, and that, he says, is why Allah said here, Indeed it is We who sent down the Reminder. On his reading the verse sets the Book itself against the request for angels.",
            "bn": "এরপর ১৫:৮ আয়াত জবাব দেয়: ফেরেশতা নামে কেবল হক নিয়ে, আর তখন অস্বীকারকারীরা কোনো অবকাশ পাবে না। ইবন কাসীর মুজাহিদের কথা আনেন যে এখানে হক মানে রিসালাত আর আযাব। সা'দী ১৫:৯ আয়াতের আলোচনা শুরু করেন ওই দাবি থেকেই। তাঁর কথা, তারা যদি সত্যবাদী হয়, তবে নিদর্শন হিসেবে এই মহান কুরআনই তাদের জন্য যথেষ্ট। আর সে কারণেই আল্লাহ এখানে বলেছেন: নিশ্চয় আমিই যিকর নাযিল করেছি। সা'দীর পাঠে ফেরেশতা দেখার দাবির সামনে আয়াতটি দাঁড় করায় কিতাবকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Two Speakers",
          "bn": "এক শব্দ, দুই বক্তা"
        },
        "p": [
          {
            "en": "The mockers used the word themselves: nuzzila 'alayhi adh-dhikr, the one upon whom the Reminder was sent down. The reply takes up the same word: inna nahnu nazzalna adh-dhikra, indeed it is We who sent down the Reminder. What they said in scorn comes back as a statement, with the One who sent it down named. The commentators agree on what the word denotes here. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi each gloss adh-dhikr as the Qur'an, and the Muyassar writes it out: We sent down the Qur'an upon the Prophet Muhammad ﷺ.",
            "bn": "শব্দটা ঠাট্টাকারীরা নিজেরাই ব্যবহার করেছিল: নুযযিলা আলাইহিয যিকর, যার ওপর যিকর নাযিল হয়েছে। জবাবেও ফিরে আসে সেই একই শব্দ: ইন্না নাহনু নাযযালনায যিকরা, নিশ্চয় আমিই যিকর নাযিল করেছি। তারা যে কথা বলেছিল বিদ্রূপ করে, সেটাই ফিরে এল ঘোষণা হয়ে, আর এবার নাযিলকারীর নাম স্পষ্ট। এখানে শব্দটি কী বোঝায়, তা নিয়ে তাফসীরকারেরা একমত। তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী সবাই বলেন, যিকর মানে কুরআন। মুয়াসসার পুরো কথাটা খুলে লেখে: আমি নবী মুহাম্মাদ ﷺ-এর ওপর কুরআন নাযিল করেছি।"
          },
          {
            "en": "Al-Qurtubi pauses on the word nahnu, We, and allows two analyses. Nahnu may be the subject of its own clause, with nazzalna as its predicate and that whole clause as the predicate of inna. Or nahnu may be an emphasis of the pronoun attached to inna. He rules out a third possibility, that nahnu is a separating pronoun, because what follows it is a verbal clause rather than a definite noun. None of the other fetched commentators discusses the grammar of the verse, so this article adds nothing further on its wording.",
            "bn": "কুরতুবী নাহনু (আমি) শব্দটিতে এসে থামেন এবং দুটি বিশ্লেষণের সুযোগ রাখেন। এক, নাহনু নিজেই একটি বাক্যের মুবতাদা, নাযযালনা তার খবর, আর পুরো বাক্যটি আবার ইন্না-র খবর। দুই, নাহনু হলো ইন্না-র সঙ্গে যুক্ত সর্বনামের তাকিদ বা জোর। তৃতীয় একটি সম্ভাবনা তিনি নাকচ করেন, অর্থাৎ নাহনু পৃথককারী সর্বনাম হওয়া। কারণ এর পরে আছে একটি ক্রিয়াবাক্য, নির্দিষ্ট কোনো বিশেষ্য নয়। যেসব তাফসীর দেখা হয়েছে, তার আর কোনোটি আয়াতের ব্যাকরণ নিয়ে কথা বলেনি। তাই এর শব্দগঠন নিয়ে এ লেখা আর কিছু যোগ করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Added, Nothing Lost",
          "bn": "বাড়েও না, হারায়ও না"
        },
        "p": [
          {
            "en": "At-Tabari gives the guarding its content. Wa inna lahu la-hafizun means: We guard the Qur'an from any falsehood being added to it that is not of it, and from anything being taken from it that is of it, of its rulings, its limits and its obligations. He states that the pronoun in lahu refers back to adh-dhikr, and that the people of interpretation said the like. From Mujahid, through several chains, he records a single word on la-hafizun: 'indana, with Us.",
            "bn": "হেফাজতের ভেতরে কী আছে, তাবারী তা খুলে বলেন। ওয়া ইন্না লাহু লাহাফিযূন মানে: আমি কুরআনকে রক্ষা করি, যাতে এর অংশ নয় এমন কোনো বাতিল এতে ঢুকে না পড়ে, আর এর অংশ এমন কিছু, এর বিধান, সীমারেখা ও ফরয থেকে কিছুই বাদ না পড়ে। তিনি বলেন, লাহু-র সর্বনামটি ফিরে গেছে যিকরের দিকে, আর তাফসীরবিদেরাও এমনই বলেছেন। মুজাহিদ থেকে কয়েকটি সনদে তিনি লাহাফিযূন সম্পর্কে একটিমাত্র শব্দ বর্ণনা করেন: ইনদানা, আমার কাছে।"
          },
          {
            "en": "At-Tabari also brings Qatadah, who joined this verse to 41:42: falsehood does not come to it from before it or from behind it. Qatadah took al-batil, falsehood, there to mean Iblis. Allah sent the Qur'an down and then guarded it, so that Iblis cannot add a falsehood to it or take a truth away from it. In a second report, through Ma'mar, Qatadah names the Shaytan in the same words. Al-Qurtubi cites Qatadah together with Thabit al-Bunani to the same effect, with the devils in the plural.",
            "bn": "তাবারী কাতাদার কথাও আনেন। কাতাদা এ আয়াতকে মিলিয়েছেন ৪১:৪২ আয়াতের সঙ্গে: বাতিল এর কাছে আসতে পারে না, সামনে থেকেও না, পেছন থেকেও না। সেখানে বাতিল বলতে কাতাদা বুঝেছেন ইবলীসকে। আল্লাহ কুরআন নাযিল করেছেন, তারপর নিজেই তা রক্ষা করেছেন। ফলে ইবলীস এতে কোনো বাতিল যোগ করতে পারে না, কোনো হকও কমাতে পারে না। মা'মারের সূত্রে আরেক বর্ণনায় কাতাদা একই কথায় শয়তানের নাম নেন। কুরতুবী কাতাদা ও সাবিত বুনানী দুজনের কথা একসঙ্গে উদ্ধৃত করেন, সেখানে শয়তান বহুবচনে।"
          },
          {
            "en": "Al-Baghawi lists three things the devils are kept from: adding to it, taking from it, or altering it. He too cites 41:42 and reads al-batil as Iblis, who has no power to add what is not of it or remove what is of it. Ibn Kathir names change and substitution, at-taghyir wa-t-tabdil. The Muyassar adds a third kind of harm beside addition and subtraction: that any part of it should be lost. Between them the commentators name the ways a text can fail, and in their readings the guarding covers them all.",
            "bn": "বাগাভী তিনটি বিষয়ের কথা বলেন, যা থেকে শয়তানদের ঠেকিয়ে রাখা হয়েছে: এতে কিছু বাড়ানো, এ থেকে কিছু কমানো, কিংবা এর কিছু বদলে দেওয়া। তিনিও ৪১:৪২ আয়াত উদ্ধৃত করেন এবং বাতিল বলতে ইবলীসকেই বোঝেন। যা এর অংশ নয় তা যোগ করার শক্তি তার নেই, যা এর অংশ তা সরানোর শক্তিও নেই। ইবন কাসীর বলেন পরিবর্তন ও বদলের কথা, আত-তাগয়ীর ওয়াত-তাবদীল। মুয়াসসার বাড়ানো ও কমানোর পাশে তৃতীয় এক ক্ষতির কথা যোগ করে: এর কোনো অংশ হারিয়ে যাওয়া। একটা লেখা যেসব পথে নষ্ট হতে পারে, তাফসীরকারেরা মিলে সেগুলোর নাম নেন। আর তাঁদের ব্যাখ্যায় হেফাজত সবগুলোকেই ঘিরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Before and After",
          "bn": "নাযিলের সময়ে, নাযিলের পরে"
        },
        "p": [
          {
            "en": "As-Sa'di divides the guarding by time. While it was being sent down, Allah guarded it from the eavesdropping of every accursed devil. After it was sent down, Allah placed it in the heart of His Messenger ﷺ and entrusted it there, and then in the hearts of his community. He guarded its wording from change, from addition and from loss, and its meanings from alteration. No one twists any of its meanings, as-Sa'di writes, without Allah raising up someone who makes the clear truth plain.",
            "bn": "সা'দী হেফাজতকে ভাগ করেন সময় ধরে। নাযিল হওয়ার সময় আল্লাহ একে রক্ষা করেছেন প্রত্যেক বিতাড়িত শয়তানের আড়ি পাতা থেকে। নাযিলের পরে আল্লাহ একে রেখেছেন তাঁর রাসূল ﷺ-এর অন্তরে, সেখানে আমানত করে দিয়েছেন, তারপর তাঁর উম্মতের অন্তরে। এর শব্দকে তিনি রক্ষা করেছেন পরিবর্তন, সংযোজন আর বিয়োজন থেকে, আর এর অর্থকে রক্ষা করেছেন বিকৃতি থেকে। সা'দী লেখেন, কেউ এর কোনো অর্থ বিকৃত করলেই আল্লাহ এমন কাউকে দাঁড় করিয়ে দেন, যিনি স্পষ্ট হকটা খুলে বলে দেন।"
          },
          {
            "en": "As-Sa'di counts this among the greatest of Allah's signs and of His favours to His believing servants. He then widens it: part of the Book's guarding is that Allah protects its people from their enemies and does not give an enemy power over them to sweep them away. That is his own extension of the verse, and none of the other fetched commentators makes it. It sits close to, though it is not the same as, the reading that takes lahu to mean the Prophet ﷺ himself, set out below.",
            "bn": "সা'দীর মতে এটি আল্লাহর সবচেয়ে বড় নিদর্শনগুলোর একটি, আর মুমিন বান্দাদের ওপর তাঁর অন্যতম বড় নিয়ামত। তারপর তিনি কথাটা আরও প্রসারিত করেন। কিতাবের হেফাজতের একটা অংশ হলো, আল্লাহ এর ধারকদের শত্রুর হাত থেকে রক্ষা করেন, এমন কোনো শত্রুকে তাদের ওপর চাপিয়ে দেন না যে তাদের নিশ্চিহ্ন করে দেবে। আয়াতের এই সম্প্রসারণ সা'দীর নিজের। যেসব তাফসীর দেখা হয়েছে, তার আর কেউ এ কথা বলেননি। কথাটা সেই পাঠের কাছাকাছি, যেখানে লাহু বলতে স্বয়ং নবী ﷺ-কে বোঝানো হয়েছে, তবে দুটো এক নয়। সে পাঠ আসছে নিচে।"
          },
          {
            "en": "Ma'arif al-Qur'an presses the point about meanings further. It argues that the Qur'an is the name neither of its words alone nor of its meanings alone, but of both together, so the promise covers both. The meanings, it continues, are what the Prophet ﷺ was sent to explain, citing 16:44, that you may make clear to people what was sent down to them, and 3:164, he teaches them the Book and the Wisdom. From this Ma'arif concludes that the promise also takes in the Hadith, his words and deeds that explain the Qur'an.",
            "bn": "অর্থের প্রসঙ্গটা মাআরিফুল কুরআন আরও এগিয়ে নেয়। তার যুক্তি, কুরআন শুধু শব্দের নাম নয়, শুধু অর্থেরও নাম নয়, দুটো মিলিয়েই কুরআন। তাই প্রতিশ্রুতি দুটোকেই ঘিরে আছে। মাআরিফ আরও বলে, এই অর্থ বুঝিয়ে দিতেই নবী ﷺ প্রেরিত হয়েছিলেন। প্রমাণ হিসেবে আনে ১৬:৪৪ আয়াত, যাতে আপনি মানুষকে স্পষ্ট করে বোঝান তাদের প্রতি কী নাযিল হয়েছে, আর ৩:১৬৪ আয়াত, তিনি তাদের কিতাব ও হিকমত শিক্ষা দেন। এখান থেকে মাআরিফ সিদ্ধান্তে আসে যে প্রতিশ্রুতির মধ্যে হাদীসও পড়ে, অর্থাৎ কুরআনের ব্যাখ্যা হিসেবে আসা তাঁর কথা ও কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Guardian, or His",
          "bn": "কিতাবের রক্ষক, না নবীর"
        },
        "p": [
          {
            "en": "The pronoun in lahu can point to different things, and the commentators record two readings. The first takes it as adh-dhikr, the Qur'an. At-Tabari states this as his own explanation and adds that the people of interpretation said the like. Al-Qurtubi, al-Baghawi, the Muyassar and as-Sa'di all explain the guarding as a guarding of the Qur'an. Ibn Kathir does the same and then weighs the alternative: he calls this first meaning more fitting, awla, since it is what the context plainly shows.",
            "bn": "লাহু শব্দের সর্বনামটি একাধিক দিকে ইঙ্গিত করতে পারে, আর তাফসীরকারেরা দুটি পাঠ উল্লেখ করেছেন। প্রথম পাঠে এর অর্থ যিকর, মানে কুরআন। তাবারী এটাকে নিজের ব্যাখ্যা হিসেবেই বলেন এবং যোগ করেন যে তাফসীরবিদেরাও এমন বলেছেন। কুরতুবী, বাগাভী, মুয়াসসার ও সা'দী সবাই হেফাজতকে বুঝিয়েছেন কুরআনের হেফাজত হিসেবে। ইবন কাসীরও তা-ই করেন, তারপর অন্য মতটির সঙ্গে তুলনা করেন। তাঁর বিচারে প্রথম অর্থটিই বেশি সংগত, আওলা, কারণ প্রসঙ্গ থেকে সেটাই স্পষ্ট হয়।"
          },
          {
            "en": "The second reading takes lahu as the Prophet ﷺ. None of the fetched commentators names who held it: at-Tabari, al-Baghawi and al-Qurtubi introduce it with qila, it has been said, and Ibn Kathir with among them are some. At-Tabari and al-Baghawi give its sense: We are guarding Muhammad from whoever of his enemies intends him harm. Al-Qurtubi gives it as guarding him from being plotted against or killed. Ibn Kathir, al-Baghawi and al-Qurtubi each set it beside 5:67: and Allah will protect you from the people. Both readings stand in the books, and this article does not choose between them.",
            "bn": "দ্বিতীয় পাঠে লাহু বলতে নবী ﷺ-কে বোঝানো হয়েছে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই বলেনি এ মত কার। তাবারী, বাগাভী ও কুরতুবী একে আনেন কীলা দিয়ে, অর্থাৎ বলা হয়েছে। ইবন কাসীর বলেন, তাঁদের কেউ কেউ এমন বলেছেন। তাবারী ও বাগাভী এর অর্থ দেন এভাবে: শত্রুদের মধ্যে যে-ই মুহাম্মাদের ক্ষতি করতে চায়, তার হাত থেকে আমি তাঁকে রক্ষা করছি। কুরতুবীর ভাষায়, ষড়যন্ত্র বা হত্যা থেকে তাঁকে রক্ষা করা। ইবন কাসীর, বাগাভী ও কুরতুবী প্রত্যেকে এর পাশে রাখেন ৫:৬৭ আয়াত: আর আল্লাহ আপনাকে মানুষ থেকে রক্ষা করবেন। দুটি পাঠই তাফসীরের গ্রন্থে আছে, আর এ লেখা কোনোটির পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways of Guarding",
          "bn": "হেফাজতের দুই ধরন"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets this verse beside another. After the words of Qatadah and Thabit, his passage continues: Allah took the guarding of the Qur'an upon Himself, and so it has remained guarded; of other scripture He said bima istuhfizu, and so He left its guarding to them, and they altered and changed. The phrase comes from 5:44, which speaks of the Torah: the prophets who submitted judged by it, and so did the rabbis and the scholars, bima istuhfizu min kitab Allah, by what they were entrusted to guard of the Book of Allah, and they were witnesses over it.",
            "bn": "কুরতুবী এ আয়াতকে আরেকটি আয়াতের পাশে রাখেন। কাতাদা ও সাবিতের কথার পর তাঁর আলোচনা এগোয় এভাবে: কুরআনের হেফাজতের ভার আল্লাহ নিজে নিয়েছেন, তাই তা বরাবর সুরক্ষিত থেকেছে। অন্য কিতাব সম্পর্কে তিনি বলেছেন বিমাসতুহফিযূ, অর্থাৎ তার হেফাজতের ভার দিয়েছেন তাদের হাতে, আর তারা বদলেছে, পাল্টেছে। কথাটা এসেছে ৫:৪৪ আয়াত থেকে, যেখানে তাওরাতের কথা। আত্মসমর্পণকারী নবীরা তা দিয়ে ফয়সালা করতেন, রাব্বানী ও আহবার তথা আলেমরাও করতেন, বিমাসতুহফিযূ মিন কিতাবিল্লাহ: আল্লাহর কিতাবের যে অংশ রক্ষার দায়িত্ব তাঁদের দেওয়া হয়েছিল, তার ভিত্তিতে। আর তাঁরা ছিলেন এর সাক্ষী।"
          },
          {
            "en": "The contrast is the commentators' reading of two verses side by side: in one the guarding is placed upon those entrusted with a Book, in the other Allah names Himself as the guardian. Ma'arif al-Qur'an draws the same contrast through the report in the next section. It is a reading of what two verses say, and it licenses nothing against any living person or community. No one alive today is the subject of either verse, and neither verse gives anyone warrant to treat a person of another faith with less than justice.",
            "bn": "তুলনাটা তাফসীরকারদের, দুটি আয়াত পাশাপাশি রেখে পড়া। এক আয়াতে হেফাজতের দায় রাখা হয়েছে যাদের হাতে কিতাব সঁপে দেওয়া হয়েছিল তাদের ওপর, অন্য আয়াতে আল্লাহ নিজেকেই রক্ষক বলে ঘোষণা করেছেন। পরের অংশের ঘটনাটি দিয়ে মাআরিফুল কুরআনও একই তুলনা টানে। এটা দুটি আয়াতের বক্তব্যের পাঠ মাত্র। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আজ যারা বেঁচে আছে তারা কেউ এ দুই আয়াতের বিষয় নয়। অন্য ধর্মের কারও সঙ্গে ইনসাফের কম আচরণ করার অধিকারও এ দুই আয়াতের কোনোটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Scribe at al-Ma'mun's Gathering",
          "bn": "মামুনের মজলিসের লিপিকার"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a report with its chain, through al-Husayn ibn Fahm, from Yahya ibn Aktham. Al-Ma'mun, then still an amir, held a gathering for debate. A well-dressed Jewish man spoke in it with fine eloquence. Afterwards al-Ma'mun called him, asked whether he was an Israelite, and invited him to Islam with promises of favour. The man answered, my religion and the religion of my fathers, and left. A year later he came back as a Muslim and spoke on fiqh, again very well.",
            "bn": "কুরতুবী সনদসহ একটি ঘটনা বর্ণনা করেন, হুসাইন ইবন ফাহমের সূত্রে, ইয়াহইয়া ইবন আকসাম থেকে। মামুন তখনো আমীর, তাঁর একটি বিতর্কের মজলিস বসত। সেখানে সুন্দর পোশাকের এক ইহুদি লোক এসে খুব চমৎকার কথা বলল। মজলিস শেষে মামুন তাকে ডেকে জিজ্ঞেস করলেন, সে ইসরাঈলী কি না, তারপর নানা অনুগ্রহের প্রতিশ্রুতি দিয়ে ইসলামের দাওয়াত দিলেন। লোকটি বলল, আমার দীন আর আমার বাপদাদার দীন। তারপর চলে গেল। এক বছর পর সে মুসলিম হয়ে ফিরে এল, এবার ফিকহ নিয়ে কথা বলল, আবারও খুব ভালো বলল।"
          },
          {
            "en": "Asked what had brought him to Islam, he said he had wanted to test the religions, and he wrote a fine hand. He made three copies of the Torah, adding and omitting, and took them to the synagogue, where they were bought from him. He did the same with three copies of the Gospel at the church, and they too were bought. He made three copies of the Qur'an with additions and omissions and took them to the copyists. They leafed through them, found the additions and omissions, threw them aside and would not buy. So I knew, he said, that this is a guarded Book.",
            "bn": "ইসলাম গ্রহণের কারণ জানতে চাইলে সে বলল, সে ধর্মগুলোকে পরীক্ষা করে দেখতে চেয়েছিল, আর তার হাতের লেখা ছিল সুন্দর। তাওরাতের তিনটি কপি সে লিখল, কিছু বাড়িয়ে আর কিছু কমিয়ে, তারপর নিয়ে গেল ইহুদিদের উপাসনালয়ে। সেখানে কপিগুলো বিক্রি হয়ে গেল। ইনজীলের তিনটি কপি নিয়েও একই কাজ করল গির্জায়, সেগুলোও বিক্রি হলো। এরপর কুরআনের তিনটি কপি বানাল, তাতেও কিছু যোগ আর কিছু বাদ দিয়ে, নিয়ে গেল লিপিকার ও বই-বিক্রেতাদের কাছে। তারা পাতা উল্টে দেখল, বাড়তি আর ঘাটতি ধরে ফেলল, ছুড়ে ফেলে দিল, কিনল না। সে বলল, তখনই বুঝলাম, এ এক সুরক্ষিত কিতাব।"
          },
          {
            "en": "Yahya ibn Aktham says he went on Hajj that year, met Sufyan ibn 'Uyaynah and told him the story. Sufyan said its confirmation is in the Book of Allah: of the Torah and the Gospel Allah said bima istuhfizu, so He placed their guarding with them and it was lost, and He said, indeed it is We who sent down the Reminder, so Allah guarded it for us and it was not lost. Ma'arif al-Qur'an retells the report. It describes what one man said he did, and licenses nothing against any living person or community.",
            "bn": "ইয়াহইয়া ইবন আকসাম বলেন, সে বছর তিনি হজে গেলেন, সুফিয়ান ইবন উয়াইনার সঙ্গে দেখা হলো, আর ঘটনাটা তাঁকে শোনালেন। সুফিয়ান বললেন, এর সত্যতার প্রমাণ আল্লাহর কিতাবেই আছে। তাওরাত ও ইনজীল সম্পর্কে আল্লাহ বলেছেন বিমাসতুহফিযূ, অর্থাৎ সেগুলোর হেফাজতের ভার তাদের হাতে দিয়েছিলেন, ফলে তা হারিয়ে গেল। আর কুরআন সম্পর্কে বলেছেন, নিশ্চয় আমিই যিকর নাযিল করেছি, তাই আল্লাহ আমাদের জন্য তা রক্ষা করেছেন, তা হারায়নি। মাআরিফুল কুরআনও ঘটনাটি নতুন করে বলেছে। এটি একজন মানুষের নিজের মুখে বলা কাজের বিবরণ। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Carried in Living Memory",
          "bn": "জীবন্ত স্মৃতিতে বহন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an points to how the guarding shows itself now. More than fourteen centuries after the blessed age of the Prophet ﷺ, and though Muslims have fallen short in many parts of their religion, the memorising of the Qur'an continues across the world as it was. In every period, it says, millions of Muslims, old and young, men and women, carry it in their hearts, and not even the most senior scholar could misread a single letter before them without someone, an elder or a child, catching the slip at once.",
            "bn": "হেফাজত আজ কীভাবে চোখে পড়ে, মাআরিফুল কুরআন সেদিকে ইঙ্গিত করে। নবী ﷺ-এর বরকতময় যুগের পর চৌদ্দশো বছরের বেশি কেটে গেছে। দীনের বহু ক্ষেত্রে মুসলমানদের ত্রুটি আর অবহেলা ঘটেছে, তবু কুরআন মুখস্থ করার ধারা পৃথিবী জুড়ে আগের মতোই চলছে। মাআরিফ বলে, প্রতিটি যুগে লাখ লাখ মুসলমান, বুড়ো ও শিশু, পুরুষ ও নারী, একে অন্তরে ধারণ করে রাখে। তাদের সামনে সবচেয়ে বড় আলেমও একটি হরফ ভুল পড়লে কেউ না কেউ, কোনো মুরুব্বি বা কোনো শিশু, সঙ্গে সঙ্গে ভুলটা ধরে ফেলবে।"
          },
          {
            "en": "None of the fetched commentators on this verse attaches a hadith to it, so this article quotes none. The surah moves on at once: in 15:10 and 15:11 Allah tells the Prophet ﷺ that messengers were sent before him among the earlier peoples, and that none came to them without being mocked. For the reader, the promise answers a quiet doubt. What is recited in prayer is what was sent down, and as-Sa'di names what is left to each of us: in it, whoever wishes to take heed takes heed.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। সূরাটি সঙ্গে সঙ্গেই সামনে এগোয়। ১৫:১০ ও ১৫:১১ আয়াতে আল্লাহ নবী ﷺ-কে জানান, তাঁর আগেও পূর্ববর্তী জাতিগুলোর মধ্যে রাসূল পাঠানো হয়েছিল, আর এমন কোনো রাসূল আসেননি যাঁকে তারা ঠাট্টা করেনি। পাঠকের মনে যে চাপা সংশয় থাকতে পারে, এই প্রতিশ্রুতি তার জবাব দেয়। নামাযে যা তিলাওয়াত হয়, তা-ই নাযিল হয়েছিল। আর আমাদের প্রত্যেকের কাজ কী, সা'দী তা বলে দেন: যে উপদেশ নিতে চায়, সে এতেই উপদেশ নেয়।"
          }
        ]
      }
    ]
  },
  "15:11": {
    "sections": [
      {
        "h": {
          "en": "From One Insult to Many",
          "bn": "এক গালি থেকে বহু যুগ"
        },
        "p": [
          {
            "en": "The passage opens with an insult. In 15:6 the deniers address the Prophet ﷺ with a sneer: O you upon whom the reminder has been sent down, you are surely mad. In 15:7 they ask why he does not bring them the angels. Allah answers in 15:8 that the angels come down only with the truth, and in 15:9 that He sent down the reminder and will guard it. Then the address turns to the Prophet ﷺ himself. Verse 15:10 says that messengers were sent before him among the shiya' of the earlier peoples, and 15:11 completes the thought.",
            "bn": "অংশটি শুরু হয় একটা গালি দিয়ে। ১৫:৬ আয়াতে অস্বীকারকারীরা নবী ﷺ-কে বিদ্রূপ করে ডাকে: ওহে, যার উপর উপদেশবাণী নাযিল হয়েছে, তুমি তো নিশ্চয়ই পাগল। ১৫:৭ আয়াতে তারা জানতে চায়, তিনি ফেরেশতাদের এনে দেখাচ্ছেন না কেন। আল্লাহ ১৫:৮ আয়াতে জবাব দেন, ফেরেশতা নামে কেবল সত্য নিয়ে। ১৫:৯ আয়াতে বলেন, উপদেশবাণী তিনিই নাযিল করেছেন এবং তিনিই তার হেফাজত করবেন। এরপর কথা ঘুরে যায় সরাসরি নবী ﷺ-এর দিকে। ১৫:১০ আয়াত বলে, তাঁর আগেও পূর্ববর্তী লোকদের শিয়া', অর্থাৎ দলগুলোর মধ্যে রসূল পাঠানো হয়েছিল। ১৫:১১ আয়াত সেই কথাটাই শেষ করে।"
          },
          {
            "en": "Wa-ma ya'tihim min rasulin illa kanu bihi yastahzi'un: and no messenger came to them but they mocked him. Ibn Kathir's comment, which the quran.com edition files under 15:10, says Allah is consoling His Messenger over the denial by those of the disbelievers of Quraysh who denied him: He had sent messengers before him among the past nations, and no messenger came to a nation but they denied him and mocked him. As-Sa'di frames 15:10 the same way. When the idolaters denied the Prophet ﷺ, Allah told him this had always been the way of the nations long gone.",
            "bn": "ওয়া মা ইয়া'তীহিম মিন রসূলিন ইল্লা কানূ বিহী ইয়াসতাহযিঊন: তাদের কাছে যে রসূলই এসেছেন, তাঁকে নিয়েই তারা ঠাট্টা করেছে। ইবন কাসীরের এই ব্যাখ্যা quran.com-এর সংস্করণে রাখা হয়েছে ১৫:১০ আয়াতের ঘরে। তিনি বলেন, কুরাইশের কাফিরদের মধ্যে যারা রসূলকে মিথ্যা বলেছিল, তাদের সেই অস্বীকারের মুখে আল্লাহ এখানে তাঁকে সান্ত্বনা দিচ্ছেন। তাঁর আগেও অতীতের জাতিগুলোর কাছে রসূল পাঠানো হয়েছিল, আর যে জাতির কাছেই রসূল গেছেন, তারা তাঁকে মিথ্যা বলেছে, তাঁকে নিয়ে উপহাস করেছে। সা'দী ১৫:১০ আয়াতকেও একইভাবে দেখেন। মুশরিকরা যখন নবী ﷺ-কে অস্বীকার করল, আল্লাহ তাঁকে জানালেন, বিগত জাতিগুলোর চিরকালের ধারা এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Bands Agreed in Their Word",
          "bn": "এক কথায় একজোট দলগুলো"
        },
        "p": [
          {
            "en": "Who are the shiya'? At-Tabari answers with one word, nations, and explains that its singular is shi'a, a word also used for a man's supporters. He relays the same gloss from Ibn 'Abbas and from Qatada: among the nations of the earlier peoples. Al-Qurtubi records that reading from the same two and sets two others beside it. Al-Hasan said among their sects, and al-Kalbi said the shiya' here are the towns. At-Tabari's gloss on 15:11 then names the them of our verse: the shiya' of the earlier peoples.",
            "bn": "শিয়া' কারা? তাবারী এক শব্দে উত্তর দেন: জাতিসমূহ। তিনি জানান, এর একবচন শী'আ, আর কোনো মানুষের সমর্থকদেরও তার শী'আ বলা হয়। একই ব্যাখ্যা তিনি ইবন আব্বাস ও কাতাদা থেকে বর্ণনা করেন: পূর্ববর্তী লোকদের জাতিগুলোর মধ্যে। কুরতুবীও এই দুজন থেকে এ মত উল্লেখ করেন, তারপর পাশে রাখেন আরও দুটি মত। হাসান বলেছেন, তাদের দল-উপদলের মধ্যে। কালবী বলেছেন, এখানে শিয়া' মানে জনপদ। এরপর ১৫:১১ আয়াতের ব্যাখ্যায় তাবারী বলে দেন, আমাদের আয়াতের 'তাদের' বলতে কারা: পূর্ববর্তী লোকদের দলগুলো।"
          },
          {
            "en": "The word itself carries a picture. Al-Qurtubi defines a shi'a as a party or band of people who are bound together and agreed in their word, and he traces it to shiya', the small kindling with which larger logs are set alight. Al-Baghawi gives the short form: a people gathered together whose word is agreed. Read that way, the verse is not describing scattered individuals who happened to sneer. It describes communities with a shared outlook, each of which met its own messenger with the same laughter.",
            "bn": "শব্দটার ভেতরেই একটা ছবি আছে। কুরতুবীর সংজ্ঞায় শী'আ হলো মানুষের এমন দল, যারা পরস্পর জুড়ে আছে আর যাদের কথা এক। শব্দটির মূল তিনি খুঁজে পান শিয়া'-তে, অর্থাৎ ছোট ছোট খড়কুটো, যা দিয়ে বড় কাঠে আগুন ধরানো হয়। বাগাভী সংক্ষেপে বলেন: এমন লোকজন, যারা একত্র হয়েছে আর যাদের কথা এক। এভাবে পড়লে আয়াতটি বিচ্ছিন্ন কিছু মানুষের কথা বলছে না, যারা হঠাৎ বিদ্রূপ করে বসেছিল। বলছে এমন সব সমাজের কথা, যাদের দৃষ্টিভঙ্গি এক, আর যারা প্রত্যেকে নিজের রসূলকে একই হাসি দিয়ে বরণ করেছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an, in its lexical note on 15:10, adds a point about one small word. The verse says fi shiya', among the groups, rather than ila, to them. Its author takes this as a hint that the messenger to each group was raised from within that group, so that people would find it easy to trust him, and so that he, knowing their taste and temperament, could plan well for their reform. On that reading, the mockery in 15:11 was aimed at one of their own, a man whose life they knew, and not at a stranger.",
            "bn": "মাআরিফুল কুরআন ১৫:১০ আয়াতের শব্দ-আলোচনায় ছোট্ট একটি অব্যয়ের দিকে নজর দেয়। আয়াতে বলা হয়েছে ফী শিয়া', অর্থাৎ দলগুলোর মধ্যে। ইলা, অর্থাৎ তাদের প্রতি, বলা হয়নি। লেখকের মতে এতে ইঙ্গিত আছে যে প্রত্যেক দলের রসূলকে সেই দলের ভেতর থেকেই পাঠানো হয়েছিল। এতে মানুষ সহজে তাঁর উপর ভরসা করতে পারত, আর তিনিও তাদের রুচি ও মেজাজ জেনে তাদের সংশোধনের জন্য ঠিকঠাক পরিকল্পনা করতে পারতেন। এভাবে পড়লে ১৫:১১ আয়াতের ঠাট্টা কোনো অচেনা মানুষের দিকে ছোড়া হয়নি। ছোড়া হয়েছিল নিজেদেরই একজনের দিকে, যাঁর জীবন তাদের চোখের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not One Messenger Left Out",
          "bn": "একজন রসূলও বাদ পড়েননি"
        },
        "p": [
          {
            "en": "At-Tabari spells out what kind of messenger is meant and why he was mocked. No messenger from Allah came to those groups, sent to call them to His tawhid and to submission in obedience to Him, but they mocked him. Yastahzi'un, he explains, means they ridiculed the messenger Allah sent them. Then he names the motive in two words: 'utuwwan wa-tamarrudan, out of insolence and rebellion against their Lord. As-Sa'di puts the content of the call into his short gloss: a messenger who calls them to the truth and to guidance.",
            "bn": "কেমন রসূলের কথা বলা হচ্ছে আর কেন তাঁকে নিয়ে ঠাট্টা হলো, তাবারী তা খুলে বলেন। আল্লাহর পক্ষ থেকে যে রসূলই সেই দলগুলোর কাছে এসেছেন, তাঁকে পাঠানো হয়েছিল তাওহীদের দিকে আর আল্লাহর আনুগত্যে মাথা নোয়ানোর দিকে ডাকতে। তবু তারা তাঁকে নিয়ে ঠাট্টা করেছে। তাবারী বলেন, ইয়াসতাহযিঊন মানে আল্লাহর পাঠানো রসূলকে নিয়ে তারা উপহাস করত। তারপর দুই শব্দে কারণটাও বলে দেন: উতুওয়্যান ওয়া তামাররুদান, রবের বিরুদ্ধে ঔদ্ধত্য আর বিদ্রোহের কারণে। সা'দী তাঁর ছোট ব্যাখ্যায় দাওয়াতের বিষয়টা জুড়ে দেন: এমন রসূল, যিনি তাদের সত্য ও হেদায়াতের দিকে ডাকেন।"
          },
          {
            "en": "The sentence is built as a denial followed by an exception: wa-ma ya'tihim min rasulin, and there does not come to them any messenger, then illa, except. Nothing is left outside it. The Qur'an uses the same sentence in two other places. In 36:30, after the cry alas for the servants, it says no messenger comes to them but they mock him. In 43:7 the word is nabiyy, prophet, and the rest is identical. Here in al-Hijr it comes only a few verses after the jeer of 15:6, so the general rule arrives while the particular insult is still fresh.",
            "bn": "বাক্যটি গড়া হয়েছে আগে না-বোধক কথা, তারপর ব্যতিক্রম দিয়ে: ওয়া মা ইয়া'তীহিম মিন রসূলিন, তাদের কাছে কোনো রসূল আসেন না, তারপর ইল্লা, তবে। ফলে কেউ এর বাইরে থাকেন না। কুরআনে হুবহু এই বাক্য আরও দুই জায়গায় আছে। ৩৬:৩০ আয়াতে 'হায় আফসোস বান্দাদের জন্য' বলার পর বলা হয়েছে, তাদের কাছে যে রসূলই আসেন, তাঁকে নিয়ে তারা ঠাট্টা করে। ৪৩:৭ আয়াতে রসূলের জায়গায় শব্দটি নবী, বাকিটা একই। আর আল-হিজরে বাক্যটি আসে ১৫:৬ আয়াতের বিদ্রূপের মাত্র কয়েক আয়াত পরে। তাই নির্দিষ্ট গালিটা তখনো টাটকা, এর মধ্যেই সাধারণ নিয়মটা সামনে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Comfort Said Outright",
          "bn": "সান্ত্বনা, সোজাসুজি বলা"
        },
        "p": [
          {
            "en": "On the purpose of the verse, the commentators fetched here speak with one voice, and several use the same term, tasliya, consolation. Al-Qurtubi opens his comment with it: a consolation for the Prophet ﷺ, meaning that just as these idolaters have done to you, so it was done to the messengers before you. Al-Baghawi glosses the verse with as they did to you, and says it was mentioned to console the Prophet ﷺ. The Muyassar gives al-Qurtubi's sentence almost word for word. Al-Jalalayn says they mocked in the same way your people have mocked you, and that the verse is meant to comfort.",
            "bn": "আয়াতের উদ্দেশ্য নিয়ে এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো এক সুরে কথা বলে। কয়েকটিতে একই শব্দও আছে: তাসলিয়া, অর্থাৎ সান্ত্বনা। কুরতুবী ব্যাখ্যা শুরুই করেন এ দিয়ে: নবী ﷺ-এর জন্য সান্ত্বনা। অর্থাৎ এই মুশরিকরা তোমার সঙ্গে যা করছে, তোমার আগের রসূলদের সঙ্গেও তা-ই করা হয়েছে। বাগাভী আয়াতের পাশে লেখেন, যেমন তারা তোমার সঙ্গে করেছে, আর বলেন, নবী ﷺ-কে সান্ত্বনা দিতেই এ কথা বলা হয়েছে। মুয়াসসার প্রায় হুবহু কুরতুবীর বাক্যটিই দেয়। জালালাইন বলে, তোমার কওম যেভাবে তোমাকে নিয়ে ঠাট্টা করেছে, তারাও সেভাবেই করেছিল, আর আয়াতের উদ্দেশ্য সান্ত্বনা দেওয়া।"
          },
          {
            "en": "None of them reads the verse as a threat to the mockers or as a lesson in debate. It is spoken to the man being mocked. The comfort does not promise that the laughter will stop, and the verses that follow suggest it will not. It places him. Being called mad in Makkah was the old reaction to every messenger, not a sign that something was wrong with him or with his message. The Qur'an says something close in 6:10 and 21:41: messengers before you were ridiculed, and those who mocked them were enveloped by what they used to ridicule.",
            "bn": "তাঁদের কেউই আয়াতটিকে ঠাট্টাকারীদের প্রতি হুমকি হিসেবে পড়েন না, তর্ক শেখানোর পাঠ হিসেবেও না। কথাটা বলা হচ্ছে যাঁকে নিয়ে ঠাট্টা হচ্ছে, তাঁকে। এ সান্ত্বনা কথা দেয় না যে হাসাহাসি থেমে যাবে। পরের আয়াতগুলো বরং বলে, থামবে না। সান্ত্বনাটা তাঁকে ঠিক জায়গায় দাঁড় করায়। মক্কায় তাঁকে পাগল বলা ছিল প্রত্যেক রসূলের প্রতি সেই পুরোনো প্রতিক্রিয়া। তাঁর মধ্যে বা তাঁর বার্তায় কোনো গলদ আছে, এটা তার প্রমাণ নয়। ৬:১০ ও ২১:৪১ আয়াতে কুরআন কাছাকাছি কথা বলে: তোমার আগেও রসূলদের নিয়ে উপহাস করা হয়েছে, আর যা নিয়ে তারা উপহাস করত, শেষে তা-ই তাদের ঘিরে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Thread Through a Needle",
          "bn": "সুইয়ের ফোঁড়ে সুতোর মতো"
        },
        "p": [
          {
            "en": "The next verse turns from the mockers' behaviour to what lies under it: kadhalika naslukuhu fi qulubi l-mujrimin, thus do We make it enter the hearts of the criminals. Al-Qurtubi explains salk as inserting one thing into another, like passing a thread through the eye of a needle. At-Tabari reads 15:12 as a comparison with 15:11: as We made disbelief enter the hearts of the earlier groups through their mockery of the messengers, so We do in the hearts of the idolaters of your people, who committed the crime of disbelief. The pronoun, he says, refers to the mockery of the messengers and the denial of them.",
            "bn": "পরের আয়াত ঠাট্টাকারীদের আচরণ থেকে চোখ ফেরায় তার নিচে কী আছে, সেদিকে: কাযালিকা নাসলুকুহূ ফী কুলূবিল মুজরিমীন, এভাবেই আমি তা অপরাধীদের অন্তরে ঢুকিয়ে দিই। কুরতুবী বলেন, সালক মানে একটা জিনিসের ভেতর আরেকটা জিনিস ঢোকানো, যেমন সুইয়ের ফোঁড়ে সুতো পরানো। তাবারী ১৫:১২ আয়াতকে পড়েন ১৫:১১ আয়াতের সঙ্গে তুলনা হিসেবে। পূর্ববর্তী দলগুলো রসূলদের নিয়ে উপহাস করেছিল, আর সেই পথে আমি তাদের অন্তরে কুফর ঢুকিয়েছিলাম। তোমার কওমের যে মুশরিকরা কুফরির অপরাধ করেছে, তাদের অন্তরেও আমি তা-ই করি। তাবারীর মতে সর্বনামটি ফিরেছে রসূলদের নিয়ে উপহাস আর তাঁদের মিথ্যা বলার দিকে।"
          },
          {
            "en": "Others name the it differently. At-Tabari relays from Ibn Jurayj that it is the denial, and from al-Hasan that it is shirk; Ibn Kathir gives shirk from Anas and al-Hasan al-Basri. Al-Qurtubi lists misguidance, disbelief, mockery and shirk, then adds a reading introduced with it is said: We make the Qur'an enter their hearts, and they deny it. Maududi's Tafhim al-Qur'an takes up that second line. He grants that most commentators refer the pronoun to the mockery, and that the grammar allows it, but prefers the Admonition of 15:9, which gives believing hearts peace and burns in the hearts of the criminals.",
            "bn": "'তা' বলতে কী, সে ব্যাপারে অন্যরা ভিন্ন নাম দেন। তাবারী ইবন জুরাইজ থেকে বর্ণনা করেন, তা হলো মিথ্যা বলা, আর হাসান থেকে বর্ণনা করেন, তা হলো শিরক। ইবন কাসীর আনাস (রাঃ) ও হাসান বসরী থেকে শিরকের কথাই আনেন। কুরতুবী গুনে দেন গোমরাহি, কুফর, উপহাস ও শিরক। তারপর 'বলা হয়' বলে আরেকটি মত জোড়েন: আমি কুরআনকে তাদের অন্তরে প্রবেশ করাই, আর তারা তা মিথ্যা বলে। মওদূদীর তাফহীমুল কুরআন এই দ্বিতীয় পথটাই ধরে। তিনি মেনে নেন, বেশির ভাগ তাফসীরকার সর্বনামটিকে উপহাসের দিকে ফেরান, আর ব্যাকরণে তাতে দোষ নেই। তবু তিনি বেছে নেন ১৫:৯ আয়াতের উপদেশবাণীকে, যা মুমিনের অন্তরে শান্তি আনে, আর অপরাধীর অন্তরে জ্বালা ধরায়।"
          },
          {
            "en": "The commentators also set the verse in order with what the people themselves did. Qatada, in at-Tabari, says: when they denied, Allah made it enter their hearts that they would not believe. As-Sa'di also speaks of a consequence: We punished them, since their hearts had grown alike in disbelief and denial, and so their treatment of their prophets grew alike in mockery, ridicule and refusing faith. Ibn Zayd, in at-Tabari, says He led them astray and kept faith from them. Al-Qurtubi and al-Baghawi each note that the verse answers a group of theologians, a debate this article does not enter.",
            "bn": "তাফসীরকারেরা আয়াতটিকে মানুষের নিজের কাজের সঙ্গে ক্রম মিলিয়েও দেখেন। তাবারীর বর্ণনায় কাতাদা বলেন: যখন তারা মিথ্যা বলল, আল্লাহ তাদের অন্তরে ঢুকিয়ে দিলেন যে তারা ঈমান আনবে না। সা'দীও পরিণামের কথা বলেন: আমি তাদের শাস্তি দিয়েছি, কারণ কুফর ও মিথ্যা বলায় তাদের অন্তর একরকম হয়ে গিয়েছিল। ফলে নবী-রসূলদের সঙ্গে তাদের আচরণও একরকম হয়ে গেল: উপহাস, বিদ্রূপ আর ঈমান না আনা। তাবারীর বর্ণনায় ইবন যায়দ বলেন, তিনিই তাদের পথভ্রষ্ট করেছেন এবং ঈমান থেকে তাদের ফিরিয়ে রেখেছেন। কুরতুবী ও বাগাভী দুজনেই বলেন, আয়াতটি একদল কালামশাস্ত্রবিদের জবাব। সেই বিতর্কে এ লেখা ঢুকছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way That Has Passed",
          "bn": "যে রীতি আগেই গত হয়েছে"
        },
        "p": [
          {
            "en": "Verse 15:13 closes the thought: la yu'minuna bihi wa-qad khalat sunnatu l-awwalin, they will not believe in it, and the way of the earlier peoples has already passed. At-Tabari reads it as a forecast about the Prophet's own people, into whose hearts denial had entered. They would not believe in this Qur'an until they saw the painful punishment, taking up the way of their idolatrous forebears, 'Ad, Thamud and nations like them, who did not believe in what came from Allah until His displeasure fell on them and they perished. Qatada, in at-Tabari, calls the sunna Allah's dealings with the nations who went before.",
            "bn": "১৫:১৩ আয়াত কথাটা শেষ করে: লা ইউ'মিনূনা বিহী ওয়া কাদ খালাত সুন্নাতুল আওয়ালীন, তারা এতে ঈমান আনবে না, আর পূর্ববর্তীদের রীতি তো আগেই গত হয়েছে। তাবারী একে পড়েন নবী ﷺ-এর নিজের কওম সম্পর্কে আগাম খবর হিসেবে, যাদের অন্তরে মিথ্যা বলার প্রবণতা ঢুকে গিয়েছিল। যন্ত্রণাদায়ক শাস্তি চোখে না দেখা পর্যন্ত তারা এই কুরআনে ঈমান আনবে না। তারা চলবে তাদের মুশরিক পূর্বপুরুষদের পথে, আদ, সামূদ ও তাদের মতো জাতিগুলোর পথে। আল্লাহর কাছ থেকে যা এসেছিল, তারা তাতে ঈমান আনেনি, শেষে আল্লাহর অসন্তোষ নেমে এল আর তারা ধ্বংস হলো। তাবারীর বর্ণনায় কাতাদা সুন্নাহ বলতে বোঝান আগের জাতিগুলোর সঙ্গে আল্লাহর আচরণ।"
          },
          {
            "en": "Two readings of sunna stand side by side. Al-Qurtubi's first is that Allah's way of destroying the disbelievers has passed, so how near these are to destruction. As-Sa'di and al-Baghawi agree, al-Baghawi adding that it is meant to frighten the people of Makkah. Al-Qurtubi's second, introduced with it is said, makes the sunna the earlier peoples' own habit of denial and disbelief, which these now imitate. Ibn Kathir widens the first reading: what is known is both what Allah did to those who denied His messengers, the destruction, and how He saved the prophets and their followers in this world and the next.",
            "bn": "সুন্নাহ শব্দের দুটি ব্যাখ্যা পাশাপাশি দাঁড়িয়ে আছে। কুরতুবীর প্রথম ব্যাখ্যা: কাফিরদের ধ্বংস করার ব্যাপারে আল্লাহর রীতি আগেই কার্যকর হয়ে গেছে, তাহলে এরা ধ্বংসের কত কাছে! সা'দী ও বাগাভীও এভাবেই পড়েন। বাগাভী যোগ করেন, এর উদ্দেশ্য মক্কাবাসীকে ভয় দেখানো। কুরতুবীর দ্বিতীয় ব্যাখ্যা আসে 'বলা হয়' দিয়ে। সেখানে সুন্নাহ মানে পূর্ববর্তীদের নিজেদের অভ্যাস, মিথ্যা বলা ও কুফরি, যা এরা এখন অনুকরণ করছে। ইবন কাসীর প্রথম ব্যাখ্যাটাকে আরও প্রশস্ত করেন। সবার জানা আছে দুটোই: রসূলদের যারা মিথ্যা বলেছিল, তাদের আল্লাহ কীভাবে ধ্বংস করেছেন, আর নবীদের ও তাঁদের অনুসারীদের দুনিয়া ও আখিরাতে কীভাবে রক্ষা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming No One Today",
          "bn": "আজকের কারও নাম নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: earlier groups who mocked the messengers sent to them, and, in at-Tabari and al-Baghawi, the idolaters of Makkah who mocked the Prophet ﷺ. It licenses nothing against any living person or community. It does not entitle anyone to call a critic a criminal, to treat a neighbour of another faith as someone whose heart is closed for good, or to read 15:13 as a ruling on who will never believe. Who comes to faith is with Allah.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি তা-ই বর্ণনা করে, যা এর ভাষা বর্ণনা করে: আগের দলগুলো, যারা তাদের কাছে পাঠানো রসূলদের নিয়ে উপহাস করেছিল। আর তাবারী ও বাগাভীর ব্যাখ্যায়, মক্কার সেই মুশরিকরা, যারা নবী ﷺ-কে নিয়ে উপহাস করেছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো সমালোচককে অপরাধী বলার অধিকার এতে নেই। ভিন্ন ধর্মের প্রতিবেশীকে এমন কেউ ভাবার অধিকারও নেই, যার অন্তর চিরতরে বন্ধ। ১৫:১৩ আয়াতকে কে কখনো ঈমান আনবে না তার রায় হিসেবে পড়ারও সুযোগ নেই। কে ঈমান আনবে, তা আল্লাহর হাতে।"
          },
          {
            "en": "Nor do the sources hang more on the verse than it carries. None of the commentaries fetched for 15:11 attaches a hadith to it, so this article quotes none, and the fetched pages give no report of a particular occasion for its revelation. Its setting is its placement: the answer to 15:6 to 15:9 and the lead-in to 15:12 and 15:13. One more caution follows from that setting. The comfort is given to the one who was mocked. It is not a permission to mock back, and it is no shield for someone who was laughed at because he was in fact wrong.",
            "bn": "উৎসগুলোও আয়াতের উপর তার ধারণক্ষমতার বেশি কিছু চাপায় না। ১৫:১১ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখাতেও কোনো হাদীস উদ্ধৃত হয়নি। নাযিলের কোনো নির্দিষ্ট উপলক্ষের বর্ণনাও দেখা পাতাগুলোতে নেই। আয়াতের প্রেক্ষাপট তাই তার অবস্থান: ১৫:৬ থেকে ১৫:৯ আয়াতের জবাব, আর ১৫:১২ ও ১৫:১৩ আয়াতের ভূমিকা। এই প্রেক্ষাপট থেকে আরও একটা সতর্কতা আসে। সান্ত্বনাটা দেওয়া হয়েছে যাঁকে নিয়ে ঠাট্টা হয়েছে, তাঁকে। পাল্টা ঠাট্টা করার অনুমতি এতে নেই। আর যে আসলেই ভুল করেছিল বলে লোকে তাকে নিয়ে হেসেছে, তার জন্য এ আয়াত কোনো ঢাল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Laughter Is Mine",
          "bn": "হাসিটা যখন আমার"
        },
        "p": [
          {
            "en": "There are two places to stand in this verse. The first is beside the one who is mocked. A believer is laughed at for a prayer kept at work, for a debt honestly repaid, for refusing a deal everyone else takes. The verse does not tell him the laughter will end. It tells him he is in old company. If not one messenger escaped the jeer, then the jeer cannot be the measure of what is true. Being mocked does not make a person right, but it does not make him wrong either.",
            "bn": "এ আয়াতে দাঁড়ানোর দুটি জায়গা আছে। প্রথমটা, যাকে নিয়ে ঠাট্টা হচ্ছে তার পাশে। কর্মস্থলে নামাজ আদায়ের জন্য, ঋণ সততার সঙ্গে শোধ করার জন্য, সবাই যে লেনদেন নেয় তা ফিরিয়ে দেওয়ার জন্য কোনো মুমিনকে নিয়ে লোকে হাসে। আয়াত তাকে বলে না যে হাসি থেমে যাবে। বলে, সে পুরোনো এক কাফেলার সঙ্গী। একজন রসূলও যখন বিদ্রূপ থেকে রেহাই পাননি, তখন বিদ্রূপ সত্য মাপার দাঁড়িপাল্লা হতে পারে না। ঠাট্টার শিকার হলেই কেউ সঠিক হয়ে যায় না, আবার ভুলও হয়ে যায় না।"
          },
          {
            "en": "The second place is harder to look at: among those laughing. At-Tabari names what drove the mockery, insolence and rebellion against their Lord, and as-Sa'di describes hearts grown alike until conduct grew alike. Mockery spreads that way, by shared habit, and it lets a group dismiss a call without ever answering it. So the verse turns on me. When something true reaches me through a person I find easy to laugh at, do I answer the message, or the messenger's accent, age or clothes? A joke can shut a door that an honest argument would have left open.",
            "bn": "দ্বিতীয় জায়গাটার দিকে তাকানো কঠিন: যারা হাসছে, তাদের ভিড়ে। তাবারী ঠাট্টার পেছনের চালিকাশক্তির নাম বলেছেন: রবের বিরুদ্ধে ঔদ্ধত্য আর বিদ্রোহ। আর সা'দী বলেছেন এমন অন্তরের কথা, যেগুলো একরকম হতে হতে আচরণও একরকম হয়ে গেছে। ঠাট্টা এভাবেই ছড়ায়, দল বেঁধে অভ্যাসে। এতে একটা দল কোনো ডাকের জবাব না দিয়েই তাকে উড়িয়ে দিতে পারে। তাই আয়াতটা ঘুরে আমার দিকেই তাকায়। সহজে হাসা যায় এমন কারও মুখে কোনো সত্য আমার কাছে এলে আমি কি বার্তার জবাব দিই, নাকি বার্তাবাহকের উচ্চারণ, বয়স বা পোশাকের? খোলা মনের তর্ক যে দরজা খোলা রাখত, একটা রসিকতা তা বন্ধ করে দিতে পারে।"
          }
        ]
      }
    ]
  },
  "15:13": {
    "sections": [
      {
        "h": {
          "en": "Seven Words, Two Clauses",
          "bn": "সাত শব্দে দুই বাক্যাংশ"
        },
        "p": [
          {
            "en": "La yu'minuna bihi wa-qad khalat sunnatu l-awwalin: they will not believe in it, and the way of the earlier peoples has already passed. The verse is seven words long and falls into two parts. The first, three words, says what these people will not do. The second, four words, opens with wa-qad, and already, and points to something finished in the past. The verse does not stand alone. At-Tabari's paraphrase and the Muyassar's grouped comment both read it as the completion of 15:12, so its they are the criminals named there.",
            "bn": "লা ইউ'মিনূনা বিহী ওয়া কাদ খালাত সুন্নাতুল আওয়ালীন: তারা এর প্রতি ঈমান আনবে না, আর পূর্ববর্তীদের নিয়ম তো আগেই পার হয়ে গেছে। আয়াতটি সাতটি শব্দের, ভাগ দুটি। প্রথম তিনটি শব্দ জানায়, এরা কী করবে না। পরের চারটি শব্দ শুরু হয় ওয়া কাদ দিয়ে, মানে 'আর তো আগেই', আর ইশারা করে অতীতে শেষ হয়ে যাওয়া কোনো কিছুর দিকে। আয়াতটি একা দাঁড়িয়ে নেই। তাবারীর ব্যাখ্যা আর মুয়াসসারের যৌথ আলোচনা, দুটোই একে ১৫:১২-এর পূর্ণতা হিসেবে পড়ে। তাই এখানে 'তারা' মানে সেখানে উল্লিখিত অপরাধীরা।"
          },
          {
            "en": "The passage around it moves in a clear order. In 15:6 the deniers call the Prophet ﷺ mad, and in 15:7 they demand angels. Verses 15:8 and 15:9 answer them. Verses 15:10 and 15:11 tell him that messengers were sent before him among earlier groups and were mocked, and 15:12 says what was made to enter the hearts of the criminals. This verse then draws the conclusion about belief. After it, 15:14 and 15:15 press the point further still. This article stays with the seven words in between.",
            "bn": "চারপাশের আয়াতগুলো একটা স্পষ্ট ধারা মেনে এগোয়। ১৫:৬-এ অস্বীকারকারীরা নবী ﷺ-কে পাগল বলে, ১৫:৭-এ ফেরেশতা হাজির করার দাবি তোলে। ১৫:৮ ও ১৫:৯ তাদের জবাব দেয়। ১৫:১০ ও ১৫:১১ তাঁকে জানায়, তাঁর আগেও পূর্বের দলগুলোর কাছে রসূল এসেছিলেন, আর তাঁদের নিয়েও ঠাট্টা হয়েছিল। ১৫:১২ বলে অপরাধীদের অন্তরে কী ঢুকিয়ে দেওয়া হয়। এরপর এই আয়াত ঈমানের প্রশ্নে সিদ্ধান্ত টানে। পরে ১৫:১৪ ও ১৫:১৫ কথাটাকে আরও এগিয়ে নেয়। এ লেখা থাকবে মাঝখানের এই সাতটি শব্দের সঙ্গেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Object of Their Refusal",
          "bn": "প্রত্যাখ্যানটা কীসের"
        },
        "p": [
          {
            "en": "Bihi, in it: the pronoun needs a referent, and the commentators fetched here do not all supply the same one. At-Tabari's paraphrase makes it the Qur'an: your people, he writes, will not believe in this Qur'an. The Muyassar calls it the Dhikr sent down to you, the word the surrounding passage itself uses. In 15:6 the deniers mock the one on whom the dhikr was sent down, and in 15:9 Allah says that He sent down the dhikr and will guard it. Al-Baghawi widens the object: they will not believe in Muhammad ﷺ and in the Qur'an.",
            "bn": "বিহী, অর্থাৎ 'এর প্রতি'। সর্বনামটা কাকে বোঝায়, এখানকার সব তাফসীর একই উত্তর দেয় না। তাবারী একে কুরআন ধরেন। তাঁর ভাষায়: তোমার কওম এই কুরআনের প্রতি ঈমান আনবে না। মুয়াসসার বলে, তোমার প্রতি নাযিল হওয়া যিকর। শব্দটা আশপাশের আয়াতেরই। ১৫:৬-এ অস্বীকারকারীরা বিদ্রূপ করে সেই ব্যক্তিকে, যার উপর যিকর নাযিল হয়েছে। ১৫:৯-এ আল্লাহ বলেন, তিনিই যিকর নাযিল করেছেন এবং তিনিই তার হেফাজতকারী। বাগাভী পরিধিটা আরও বড় করেন: তারা ঈমান আনবে না মুহাম্মাদ ﷺ-এর প্রতি, কুরআনের প্রতিও না।"
          },
          {
            "en": "The answers are close but not the same. In the first, the refusal is aimed at a text: the reminder whose bearer they had called mad. In the second, it is aimed at the messenger and the message together. The sources fetched for this verse do not argue the point against each other, and this article does not decide it. Both readings agree on what matters most for a reader: what was refused had already been sent down and had already been heard. The refusal in this verse is a refusal of something already within reach.",
            "bn": "দুটি উত্তর কাছাকাছি, তবে এক নয়। প্রথমটায় প্রত্যাখ্যান একটি কিতাবের বিরুদ্ধে: সেই উপদেশবাণী, যার বাহককে তারা পাগল বলেছিল। দ্বিতীয়টায় প্রত্যাখ্যান রসূল আর বাণী দুটোরই বিরুদ্ধে। এ আয়াতের জন্য আনা তাফসীরগুলো এ নিয়ে পরস্পরের সঙ্গে তর্কে যায় না, এ লেখাও কোনো পক্ষ বেছে নেয় না। পাঠকের জন্য যা সবচেয়ে জরুরি, তাতে দুই ব্যাখ্যাই একমত। যা প্রত্যাখ্যাত হয়েছে, তা আগেই নাযিল হয়েছিল, আগেই তাদের কানে পৌঁছেছিল। এখানে প্রত্যাখ্যান এমন কিছুর, যা হাতের নাগালেই ছিল।"
          },
          {
            "en": "The verse before it leaves a related question open: what is the it that Allah makes enter the hearts of the criminals in 15:12? The fetched commentaries answer differently. Ibn Kathir, in the abridged English edition, reports from Anas and al-Hasan al-Basri that it is shirk. The Muyassar speaks of disbelief, made to enter the hearts of earlier nations through their mocking and denial of the messengers. At-Tabari, commenting on this verse, calls it denial. Since 15:12 is not the verse of this article, the difference is only noted here and left where the commentators left it.",
            "bn": "আগের আয়াত একটা সম্পর্কিত প্রশ্ন খোলা রাখে। ১৫:১২-এ আল্লাহ অপরাধীদের অন্তরে যা ঢুকিয়ে দেন, সেটা আসলে কী? তাফসীরগুলোর উত্তর ভিন্ন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আনাস (রাঃ) ও হাসান বসরীর বরাতে বলে, সেটা শিরক। মুয়াসসার বলে কুফরের কথা: আগের জাতিগুলোর অন্তরে তা ঢুকেছিল রসূলদের নিয়ে ঠাট্টা আর তাঁদের মিথ্যাবাদী বলার পথ ধরে। তাবারী এ আয়াতের আলোচনায় একে বলেন তাকযীব, মানে মিথ্যা বলে উড়িয়ে দেওয়া। ১৫:১২ এ লেখার আয়াত নয়, তাই মতভেদটা শুধু উল্লেখ করে রাখা হলো। তাফসীরকারেরা যেখানে রেখেছেন, সেখানেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Heard Twice",
          "bn": "একই কথা দুই সূরায়"
        },
        "p": [
          {
            "en": "The same three opening words occur again in Surat ash-Shu'ara'. There 26:200 says kadhalika salaknahu fi qulubi l-mujrimin, thus have We made it enter the hearts of the criminals, and 26:201 continues la yu'minuna bihi hatta yarawu l-'adhaba l-alim, they will not believe in it until they see the painful punishment. The pairing is almost exact: the same verb salaka, in the past there and the present here, the same criminals, the same refusal. What differs is the ending. Ash-Shu'ara' sets a limit, until they see. Al-Hijr closes with a precedent, the way of the earlier peoples.",
            "bn": "শুরুর এই তিনটি শব্দ সূরা শুআরায় আবার আসে। সেখানে ২৬:২০০ বলে, কাযালিকা সালাকনাহু ফী কুলূবিল মুজরিমীন: এভাবেই আমি তা অপরাধীদের অন্তরে ঢুকিয়ে দিয়েছি। তারপর ২৬:২০১: লা ইউ'মিনূনা বিহী হাত্তা ইয়ারাউল আযাবাল আলীম, তারা এর প্রতি ঈমান আনবে না, যতক্ষণ না যন্ত্রণাদায়ক শাস্তি দেখে। জোড়াটা প্রায় হুবহু মেলে। একই ক্রিয়া সালাকা, সেখানে অতীত কালে, এখানে বর্তমানে। একই অপরাধী, একই প্রত্যাখ্যান। তফাত শুধু শেষ অংশে। শুআরা একটা সীমা টেনে দেয়: যতক্ষণ না দেখে। হিজর শেষ করে একটা নজির দিয়ে: পূর্ববর্তীদের নিয়ম।"
          },
          {
            "en": "At-Tabari carries the one into the other. His paraphrase of 15:13 says that the Prophet's people, into whose hearts denial was made to enter, would not believe in this Qur'an hatta yarawu l-'adhaba l-alim, until they see the painful punishment. Those are the words of 26:201, set inside a comment on al-Hijr. Read that way, the limit in ash-Shu'ara' and the precedent in al-Hijr meet, since his next clause says the earlier peoples too did not believe until Allah's displeasure fell on them. Neither verse gives a date, and neither names a person.",
            "bn": "তাবারী একটিকে অন্যটির ভেতরে বসিয়ে দেন। ১৫:১৩-এর ব্যাখ্যায় তিনি লেখেন, নবী ﷺ-এর কওম, যাদের অন্তরে তাকযীব ঢুকিয়ে দেওয়া হয়েছে, এই কুরআনের প্রতি ঈমান আনবে না 'হাত্তা ইয়ারাউল আযাবাল আলীম', যতক্ষণ না যন্ত্রণাদায়ক শাস্তি দেখে। শব্দগুলো ২৬:২০১-এর, অথচ বসেছে হিজরের ব্যাখ্যায়। এভাবে পড়লে শুআরার সীমা আর হিজরের নজির এক জায়গায় এসে মেলে, কারণ তাঁর পরের বাক্যই বলে, আগের জাতিগুলোও আল্লাহর অসন্তোষ নেমে আসার আগ পর্যন্ত ঈমান আনেনি। দুই আয়াতের কোনোটিতেই কোনো তারিখ নেই, কোনো ব্যক্তির নামও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Done to Them, or by Them",
          "bn": "তাদের উপর, নাকি তাদের হাতে"
        },
        "p": [
          {
            "en": "Khalat means passed, gone by. Al-Qurtubi and al-Baghawi gloss it with madat, and the Muyassar uses that verb too. The harder word is sunna, a way or a precedent. The commentators read the phrase sunnatu l-awwalin, the sunna of the earlier peoples, in two directions. In the first, the earlier peoples are the ones the sunna was applied to: it is Allah's way with them. In the second, they are the ones who set it: it is their own way, which later deniers copy. The whole difference turns on a small link, and the fetched sources keep both readings alive.",
            "bn": "খালাত মানে অতিক্রান্ত হয়েছে, পার হয়ে গেছে। কুরতুবী ও বাগাভী এর অর্থ দেন মাদাত দিয়ে, মুয়াসসারও সেই ক্রিয়াই ব্যবহার করে। কঠিন শব্দটা হলো সুন্নাহ: পথ, রীতি বা নজির। সুন্নাতুল আওয়ালীন, পূর্ববর্তীদের সুন্নাহ, কথাটিকে তাফসীরকারেরা দুই দিক থেকে পড়েন। প্রথম পাঠে পূর্ববর্তীরা সেই লোক, যাদের উপর নিয়মটা কার্যকর হয়েছে। মানে তাদের ব্যাপারে আল্লাহর রীতি। দ্বিতীয় পাঠে তারাই নিয়মটা চালু করেছে। মানে তাদের নিজেদের রীতি, যা পরের অস্বীকারকারীরা নকল করে। পুরো মতভেদটা এই একটুখানি সম্পর্ক নিয়েই: নিয়মটা কার, আর কার উপর। তাফসীরগুলো দুটো পাঠই বাঁচিয়ে রাখে।"
          },
          {
            "en": "Al-Qurtubi gives the first reading first: Allah's sunna of destroying the disbelievers has passed, so how near these people are to destruction. As-Sa'di calls it Allah's custom among them, of destroying whoever did not believe in His signs. The Muyassar says that the sunna of the earlier peoples has passed with the destruction of the disbelievers, that these are like them, and that those of them who persist in disbelief and denial will be destroyed. Qatada, in at-Tabari, calls it Allah's waqa'i', His decisive dealings, with the nations before. Al-Baghawi uses the same word and adds that the verse warns the people of Makkah.",
            "bn": "কুরতুবী প্রথম পাঠটাই আগে আনেন: কাফিরদের ধ্বংস করার ব্যাপারে আল্লাহর সুন্নাহ আগেই চলে গেছে, কাজেই এরা ধ্বংসের কত কাছে! সা'দী একে বলেন তাদের ব্যাপারে আল্লাহর আদত, অর্থাৎ যারা তাঁর আয়াতে ঈমান আনেনি তাদের ধ্বংস করা। মুয়াসসার বলে, কাফিরদের ধ্বংসের মধ্য দিয়ে পূর্ববর্তীদের নিয়ম পার হয়ে গেছে। এরাও তাদেরই মতো, আর এদের মধ্যে যারা কুফর ও তাকযীবে লেগে থাকবে, তারা ধ্বংস হবে। তাবারীর বর্ণনায় কাতাদা একে বলেন আগের জাতিগুলোর সঙ্গে আল্লাহর ওয়াকায়ে', মানে তাঁর চূড়ান্ত আচরণ। বাগাভীও একই শব্দ ব্যবহার করেন, আর যোগ করেন যে এ কথা মক্কাবাসীকে সতর্ক করছে।"
          },
          {
            "en": "The second reading comes in al-Qurtubi under the words it is said: the sunna of the earlier peoples passed in the same denial and disbelief these people now show, so they are following those before them. At-Tabari's own paraphrase gives the forebears' conduct a central place. The Prophet's people, he says, would not believe, taking up the way of their idolatrous forebears, 'Ad, Thamud and nations like them, who did not believe in what came from Allah until His displeasure fell on them and they perished. On this reading the verse names an inheritance before an outcome. This article leaves the two readings side by side.",
            "bn": "দ্বিতীয় পাঠ কুরতুবী আনেন 'বলা হয়' কথাটি দিয়ে: এরা এখন যে তাকযীব আর কুফর করছে, পূর্ববর্তীদের মধ্যেও ঠিক তেমনটাই চলে এসেছে। কাজেই এরা আগের লোকদেরই অনুসরণ করছে। তাবারীর নিজের ব্যাখ্যাতেও পূর্বপুরুষদের আচরণ বড় জায়গা পায়। তিনি বলেন, নবী ﷺ-এর কওম ঈমান আনবে না, তারা তো নিজেদের মুশরিক পূর্বপুরুষদের পথ ধরেই চলছে। সেই আদ, সামূদ ও তাদের মতো জাতি, যারা আল্লাহর কাছ থেকে আসা বাণীতে ঈমান আনেনি, যতক্ষণ না তাঁর অসন্তোষ নেমে এসে তাদের ধ্বংস করে দেয়। এ পাঠে আয়াত পরিণামের আগে একটা উত্তরাধিকারের কথা বলে। এ লেখা দুই পাঠই পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ruin and Rescue Together",
          "bn": "ধ্বংস আর মুক্তি একসঙ্গে"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the precedent as something already known, and he gives it two halves. What is known, he writes, is what Allah did to those who denied His messengers, the ruin and destruction, and how Allah rescued the prophets and their followers in this world and the next. The abridged English edition keeps both halves. Most of the other fetched comments stop at the first, the fate of the deniers. Ibn Kathir's addition means that the sunna is not only a record of how things ended for the people who refused. It also records who came through.",
            "bn": "ইবন কাসীর এই নজিরকে জানা কথা হিসেবে পড়েন, আর তার দুটি দিক দেখান। তাঁর ভাষায়, জানা আছে, যারা আল্লাহর রসূলদের মিথ্যাবাদী বলেছিল তাদের সঙ্গে তিনি কী করেছেন: সেই বিনাশ আর ধ্বংস। আর এটাও জানা, দুনিয়া ও আখিরাতে তিনি নবীদের ও তাঁদের অনুসারীদের কীভাবে রক্ষা করেছেন। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও দুটো দিকই আছে। অন্য তাফসীরগুলো বেশির ভাগই প্রথম দিকে থেমে যায়, অস্বীকারকারীদের পরিণামে। ইবন কাসীরের সংযোজনে সুন্নাহ আর শুধু প্রত্যাখ্যানকারীদের শেষ পরিণতির খতিয়ান থাকে না। কারা রক্ষা পেল, সে হিসাবও তাতে থাকে।"
          },
          {
            "en": "That second half changes how the verse sounds. A sentence about people who will not believe could be heard as nothing but loss. Al-Baghawi hears in it a warning to the people of Makkah, and al-Qurtubi exclaims how near they are to ruin. Ibn Kathir's reading lets the same four words carry a second message for the other side: the messengers before were saved, and so were those who followed them. The past that warns the one who refuses also keeps a place for the one who follows. The precedent is a record of two roads, not one.",
            "bn": "দ্বিতীয় দিকটা আয়াতের সুরই বদলে দেয়। যারা ঈমান আনবে না তাদের নিয়ে একটা বাক্য কেবল ক্ষতির খবর হিসেবেও শোনা যেতে পারত। বাগাভী এতে মক্কাবাসীর জন্য সতর্কবাণী শোনেন, কুরতুবী বিস্ময়ে বলেন, এরা ধ্বংসের কত কাছে! ইবন কাসীরের পাঠে সেই চারটি শব্দই অন্য পক্ষের জন্য আরেকটা বার্তা বয়ে আনে: আগের রসূলরা রক্ষা পেয়েছিলেন, তাঁদের অনুসারীরাও। যে অতীত প্রত্যাখ্যানকারীকে সতর্ক করে, সেই অতীতই অনুসারীর জন্য জায়গা রেখে দেয়। নজিরটা একটা পথের নয়, দুটি পথের খতিয়ান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Phrase, an Open Door",
          "bn": "একই কথা, খোলা দরজা"
        },
        "p": [
          {
            "en": "The phrase recurs. In 8:38 the Prophet ﷺ is told to say to those who disbelieved that if they stop, what has passed will be forgiven them, and if they return, fa-qad madat sunnatu l-awwalin, the precedent of the earlier peoples has already passed. The wording is close to this verse, and madat is the verb the commentators use to explain khalat. Yet in 8:38 the precedent comes after an offer of forgiveness. 35:43 says the sunna of Allah does not change; 40:85 speaks of His sunna that has passed among His servants. Neither is commentary on 15:13, and neither settles its reading here.",
            "bn": "কথাটা কুরআনের অন্য জায়গায়ও আসে। ৮:৩৮-এ নবী ﷺ-কে বলা হয়েছে কাফিরদের জানিয়ে দিতে: তারা যদি বিরত হয়, আগে যা করেছে তা মাফ করা হবে। আর যদি আবার ফিরে যায়, 'ফাকাদ মাদাত সুন্নাতুল আওয়ালীন', তবে পূর্ববর্তীদের নজির তো আগেই পার হয়ে গেছে। শব্দগুলো এ আয়াতের খুব কাছাকাছি, আর মাদাত সেই ক্রিয়া, যা দিয়ে তাফসীরকারেরা খালাত বুঝিয়েছেন। তবু ৮:৩৮-এ নজিরের কথা আসে মাফের প্রস্তাবের পরে। ৩৫:৪৩ বলে, আল্লাহর সুন্নাহয় কোনো বদল পাওয়া যাবে না। ৪০:৮৫ বলে আল্লাহর সেই সুন্নাহর কথা, যা তাঁর বান্দাদের মধ্যে চলে এসেছে। এ দুটি আয়াতের কোনোটিই ১৫:১৩-এর ব্যাখ্যা নয়, এখানকার মতভেদের মীমাংসাও এরা করে না।"
          },
          {
            "en": "That offer matters for how 15:12 and 15:13 are heard. The verses say that Allah makes something enter the hearts of the criminals and that they will not believe. The commentators fetched here do not leave that bare. Ibn Kathir's abridged edition describes these as sinners too stubborn and too arrogant to follow His guidance. The Muyassar names them as those of the Prophet's people who committed the crime of disbelief in Allah and denial of His Messenger, and its warning of ruin falls on those of them who persist. This article takes no side in the wider theological questions of decree and choice that such verses raise.",
            "bn": "১৫:১২ ও ১৫:১৩ কীভাবে শোনা হবে, তাতে এই প্রস্তাবের গুরুত্ব আছে। আয়াতে আছে, আল্লাহ অপরাধীদের অন্তরে কিছু একটা ঢুকিয়ে দেন, আর তারা ঈমান আনবে না। এখানকার তাফসীরগুলো কথাটাকে খালি রেখে দেয় না। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ বলে, এরা সেই পাপী, যারা এতটা জেদি আর অহংকারী যে তাঁর হিদায়াত মানতে রাজি নয়। মুয়াসসার এদের চিহ্নিত করে নবী ﷺ-এর কওমের সেই লোক হিসেবে, যারা আল্লাহর প্রতি কুফর আর তাঁর রসূলকে মিথ্যাবাদী বলার অপরাধ করেছে। আর তার ধ্বংসের সতর্কবাণী এদের মধ্যে কেবল তাদের জন্য, যারা তাতে অটল থাকে। তাকদীর আর মানুষের ইচ্ছা নিয়ে এমন আয়াত যে বড় প্রশ্নগুলো তোলে, এ লেখা তাতে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Register of Names",
          "bn": "কারও নামের তালিকা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the criminals of 15:12, read by the commentators as the idolaters among the Prophet's people who denied him, and the earlier peoples, 'Ad, Thamud and others, whose denial ended in destruction. It licenses nothing against any living person or community. It gives no one the right to call a neighbour, a critic or a relative a criminal, to declare that someone will never believe, or to announce that a particular people's ruin is due. Who comes to faith, and when, is with Allah alone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। একদিকে ১৫:১২-এর অপরাধীরা, তাফসীরকারদের পাঠে যারা নবী ﷺ-এর কওমের সেই মুশরিক, যারা তাঁকে অস্বীকার করেছিল। অন্যদিকে পূর্ববর্তী জাতিগুলো, আদ, সামূদ ও অন্যরা, যাদের অস্বীকার শেষ হয়েছিল ধ্বংসে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশী, সমালোচক বা আত্মীয়কে অপরাধী বলার, কেউ কখনো ঈমান আনবে না বলে ঘোষণা দেওয়ার, কিংবা কোনো জাতির ধ্বংস আসন্ন বলে রায় দেওয়ার অধিকার এটি কাউকে দেয় না। কে কখন ঈমান আনবে, তা কেবল আল্লাহর হাতে।"
          },
          {
            "en": "Nor do the sources hang more on the verse than it carries. None of the commentaries fetched for 15:13 attaches a hadith to it, so this article quotes none. The fetched pages give no report of a particular occasion for its revelation either, so its setting is its place in the reply to the deniers that runs from 15:6 onwards. Ma'arif al-Qur'an, whose comment covers this whole group of verses, gives only a note on the word shiya' in 15:10 and says nothing particular about this verse.",
            "bn": "তাফসীরগুলোও আয়াতের উপর তার বহনক্ষমতার বেশি কিছু চাপায় না। ১৫:১৩-এর জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখাতেও কোনো হাদীস উদ্ধৃত হয়নি। আয়াতটি নাযিলের কোনো নির্দিষ্ট উপলক্ষের বর্ণনাও সেখানে নেই। কাজেই এর প্রেক্ষাপট এর অবস্থান: ১৫:৬ থেকে শুরু হওয়া অস্বীকারকারীদের জবাবের ধারা। মাআরিফুল কুরআনের আলোচনা পুরো আয়াতগুচ্ছ জুড়ে, তবে সেখানে আছে শুধু ১৫:১০-এর শিয়া' শব্দ নিয়ে একটি টীকা। এ আয়াত নিয়ে আলাদা কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Precedent I Walk In",
          "bn": "আমি কার নজির ধরে হাঁটি"
        },
        "p": [
          {
            "en": "The verse can be read from a safe distance, as a sentence about people long gone. It reads differently from inside. Every refusal has a history. Few people meet a truth for the first time with no habit already shaping their answer. We inherit ways of hearing: a family's contempt for religion, a circle's easy mockery, or a pious-sounding dismissal of anything that would ask us to change. On al-Qurtubi's second reading, and in at-Tabari's account of the forebears, the deniers did not invent their refusal. They took it up from those before them.",
            "bn": "আয়াতটা নিরাপদ দূরত্ব থেকেও পড়া যায়, বহু আগে চলে যাওয়া মানুষদের নিয়ে একটা বাক্য হিসেবে। ভেতর থেকে পড়লে অন্যরকম লাগে। প্রতিটি প্রত্যাখ্যানের পেছনে একটা ইতিহাস থাকে। খুব কম মানুষই কোনো সত্যের মুখোমুখি হয় এমন অবস্থায়, যখন কোনো অভ্যাস আগে থেকে তার উত্তর গড়ে দেয়নি। শোনার ধরনও আমরা উত্তরাধিকারে পাই। কোনো পরিবারের দ্বীনের প্রতি তাচ্ছিল্য, কোনো আড্ডার সহজ ঠাট্টা, কিংবা দ্বীনদারির সুরে এমন সবকিছু উড়িয়ে দেওয়া, যা আমাদের বদলাতে বলে। কুরতুবীর দ্বিতীয় পাঠে আর তাবারীর পূর্বপুরুষদের বর্ণনায়, অস্বীকারকারীরা প্রত্যাখ্যান নিজেরা আবিষ্কার করেনি। আগের লোকদের কাছ থেকে তুলে নিয়েছিল।"
          },
          {
            "en": "On the first reading, the end of that inherited road is already on record among the nations. Both readings press the same question on the reader. Which precedent am I walking in? When a verse corrects me, do I answer the way the deniers answered, with a dismissal ready before the reminder finishes, or the way those who were saved answered, by following? The verse writes no verdict on the one reading it, and 8:38 keeps forgiveness on offer to whoever stops. What it removes is the excuse that I did not know where the road leads. That precedent has passed, and it is set before me.",
            "bn": "প্রথম পাঠ অনুযায়ী উত্তরাধিকারে পাওয়া সেই পথের শেষটা জাতিগুলোর ইতিহাসে আগেই লেখা আছে। দুই পাঠই পাঠকের সামনে একই প্রশ্ন রাখে: আমি কার নজির ধরে হাঁটছি? কোনো আয়াত যখন আমার ভুল ধরিয়ে দেয়, আমি কি অস্বীকারকারীদের মতো জবাব দিই, উপদেশ শেষ হওয়ার আগেই প্রত্যাখ্যান তৈরি রেখে? নাকি যারা রক্ষা পেয়েছিল তাদের মতো, মেনে নিয়ে পিছু পিছু চলি? যে পড়ছে, তার উপর আয়াত কোনো রায় লিখে দেয় না, আর ৮:৩৮ বিরত হওয়া যে-কারও জন্য মাফের প্রস্তাব খোলা রাখে। আয়াত যা কেড়ে নেয়, তা হলো এই অজুহাত যে পথটা কোথায় গিয়ে শেষ হয় আমি জানতাম না। সে নজির পার হয়ে গেছে, আর আমার সামনেই রাখা আছে।"
          }
        ]
      }
    ]
  },
  "15:15": {
    "sections": [
      {
        "h": {
          "en": "A Whole Day Climbing",
          "bn": "সারা দিনের আরোহণ"
        },
        "p": [
          {
            "en": "La-qalu innama sukkirat absaruna, bal nahnu qawmun mashurun: they would say, our eyes have only been sukkirat; rather, we are a people bewitched. It completes a sentence begun in 15:14: and even if We opened to them a gate from the heaven and they went on ascending through it. Al-Qurtubi notes that zalla, the verb behind went on, is said of doing a thing by daylight. The picture is a whole day spent in open sight of the sky, and at its end, an excuse.",
            "bn": "লাকালূ ইন্নামা সুক্কিরাত আবসারুনা বাল নাহনু কাওমুম মাসহূরূন: তারা বলত, আমাদের চোখকে কেবল সুক্কিরাত করা হয়েছে, বরং আমরা জাদুগ্রস্ত এক সম্প্রদায়। আয়াতটি সেই বাক্যটি শেষ করে, যার শুরু ১৫:১৪ আয়াতে: আর যদি আমি তাদের জন্য আকাশের একটি দরজা খুলে দিতাম, আর তারা তাতে উঠতেই থাকত। কুরতুবী লক্ষ করেন, এখানে 'থাকত' বোঝাতে যে ক্রিয়া, সেই যাল্লা বলা হয় দিনের আলোয় কোনো কাজ করে যাওয়া বোঝাতে। ছবিটা তাই আকাশকে চোখের সামনে রেখে কাটানো পুরো একটা দিনের। আর দিনশেষে হাতে থাকে শুধু একটা অজুহাত।"
          },
          {
            "en": "The sentence answers a demand. In 15:6 and 15:7 the deniers called the Prophet ﷺ mad and asked why he did not bring them the angels, and 15:8 replied that the angels are sent down only with truth. On 15:14 Ibn Kathir says Allah is telling of the strength of their disbelief, their obstinacy and their resistance to the truth: were a gate opened and they climbed through it, they would still not believe. As-Sa'di goes wider: had every great sign come to them, they would not have believed, and would have held out in arrogance.",
            "bn": "বাক্যটি একটি দাবির জবাব। ১৫:৬ ও ১৫:৭ আয়াতে অস্বীকারকারীরা নবী ﷺ-কে পাগল বলেছিল, আর জানতে চেয়েছিল তিনি কেন তাদের সামনে ফেরেশতাদের হাজির করেন না। ১৫:৮ আয়াত জবাব দিয়েছে, ফেরেশতা নাযিল হয় কেবল যথাযথ কারণেই। ইবন কাসীর ১৫:১৪ আয়াতের আলোচনা শুরু করেন এ কথা দিয়ে যে আল্লাহ এখানে তাদের কুফরের জোর, তাদের জেদ আর সত্যের বিরুদ্ধে তাদের অহংকারী প্রতিরোধের খবর দিচ্ছেন। দরজা খুলে দেওয়া হলে আর তারা তা দিয়ে উঠতে থাকলেও তারা বিশ্বাস করত না। সা'দী কথাটা আরও বড় করে দেখেন। তাঁর মতে প্রতিটি বড় নিদর্শনও যদি তাদের কাছে আসত, তবুও তারা ঈমান আনত না, বরং অহংকারে অটল থাকত।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels on the Stair, or Them",
          "bn": "সিঁড়িতে ফেরেশতা, নাকি তারাই"
        },
        "p": [
          {
            "en": "Who does the climbing? On 15:14 at-Tabari reports that the interpreters differed. One group says the angels. Ibn Abbas (RA), through several chains, says: had a gate been opened and the angels kept ascending through it, the people of shirk would say our sight has been seized, we have been confused, we have only been bewitched. Through Qatada he adds that the angels would come and go, the children of Adam watching them with their own eyes. Ad-Dahhak says the same, and points back to their demand: why do you not bring us the angels?",
            "bn": "উঠছে কে? তাবারী ১৫:১৪ আয়াতের আলোচনা শুরু করেন এ কথা বলে যে তাফসীরবিদেরা এখানে কাদের কথা বলা হয়েছে তা নিয়ে ভিন্নমত করেছেন। এক দলের মতে, ফেরেশতারা। ইবন আব্বাস (রাঃ) একাধিক সূত্রে বলেন: দরজা খুলে দেওয়া হলে আর ফেরেশতারা তা দিয়ে উঠতে থাকলে মুশরিকরা বলত, আমাদের দৃষ্টি কেড়ে নেওয়া হয়েছে, আমাদের সব গুলিয়ে দেওয়া হয়েছে, আমাদের উপর জাদু করা হয়েছে মাত্র। কাতাদার সূত্রে তিনি আরও বলেন, ফেরেশতারা আসা-যাওয়া করত, আর আদমসন্তানেরা নিজের চোখে তাদের দেখত। দাহহাকও একই কথা বলেন, আর মনে করিয়ে দেন তাদের আগের দাবি: তুমি আমাদের কাছে ফেরেশতা আনো না কেন?"
          },
          {
            "en": "Ibn Jurayj, on the same reading, says the passage returns to that demand, and his report, carrying Ibn Abbas (RA), ends: it is Quraysh who say it. The other view is al-Hasan's. Qatada reports him saying that if this were done for the children of Adam, and they themselves went on climbing up and down through it, they would still say their eyes had been sukkirat. On this reading the deniers make the ascent in person. At-Tabari sets out both, with their chains.",
            "bn": "একই মতের পক্ষে ইবন জুরাইজ বলেন, এখানে কথা ফিরে গেছে সেই দাবির দিকেই। ইবন আব্বাস (রাঃ)-এর সূত্রে আসা তাঁর বর্ণনাটি শেষ হয় এ কথায়: কথাটা বলে কুরাইশ। অন্য মতটি হাসানের। কাতাদা তাঁর এ কথা বর্ণনা করেন: আদমসন্তানদের জন্যই যদি এমন করা হতো, আর তারা নিজেরাই তা দিয়ে ওঠানামা করতে থাকত, তবুও তারা বলত, আমাদের চোখ সুক্কিরাত হয়ে গেছে। এ ব্যাখ্যায় অস্বীকারকারীরা নিজেরাই আকাশে ওঠে। তাবারী দুটি মতই তুলে ধরেন, প্রতিটির সঙ্গে তার বর্ণনাসূত্র দিয়ে।"
          },
          {
            "en": "The later commentators divide along the same line. Al-Baghawi calls the angels reading the view of the majority, gives al-Hasan's as the other, and says the first is sounder. Al-Qurtubi gives al-Hasan's view first: had they climbed to the heaven and seen the dominion and the angels, they would still persist in disbelief. He then brings the angels reading from Ibn Abbas (RA) and Qatada, introduced with it is said. Ibn Kathir, as-Sa'di and the Muyassar all picture the deniers climbing themselves. Whoever climbs, the sight leaves them unmoved.",
            "bn": "পরবর্তী তাফসীরকারেরাও একই রেখায় ভাগ হয়ে যান। বাগাভী ফেরেশতাদের মতটিকে অধিকাংশের মত বলেন, হাসানের মতটি অন্য মত হিসেবে আনেন, আর বলেন প্রথমটিই বেশি সঠিক। কুরতুবী আগে আনেন হাসানের মত: তারা আকাশে উঠে আল্লাহর রাজত্ব আর ফেরেশতাদের দেখলেও কুফরেই অটল থাকত। এরপর 'বলা হয়' কথাটি দিয়ে তিনি ইবন আব্বাস (রাঃ) ও কাতাদা থেকে ফেরেশতাদের মতটি আনেন। ইবন কাসীর, সা'দী ও মুয়াসসার তিনজনই ছবি আঁকেন অস্বীকারকারীদের নিজেদের ওঠার। যে-ই উঠুক, দৃশ্যটা তাদের একটুও নাড়া দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Dammed Like a River",
          "bn": "বাঁধ দেওয়া নদীর মতো চোখ"
        },
        "p": [
          {
            "en": "Sukkirat is passive: something has been done to our eyes. Mujahid, ad-Dahhak and Ibn Kathir all gloss it suddat, blocked. The Ibn Kathir in these chains is an early authority whom Ibn Jurayj heard in person, not the later commentator who quotes him. Ibn Abbas (RA), through Qatada, says ukhidhat, taken: our sight has been seized. Al-Awfi's chain from him has: we were confused, and we have only been bewitched. Al-Kalbi says umiyat, blinded. Ibn Zayd reaches for the drunk: the sakran is the one who cannot reason.",
            "bn": "সুক্কিরাত কর্মবাচ্য: আমাদের চোখের উপর কিছু একটা করা হয়েছে। মুজাহিদ, দাহহাক ও ইবন কাসীর তিনজনই এর অর্থ করেন সুদ্দাত, আটকে দেওয়া হয়েছে। এই সূত্রগুলোর ইবন কাসীর একজন প্রাচীন বর্ণনাকারী, যাঁর কাছ থেকে ইবন জুরাইজ সরাসরি শুনেছেন। যে পরবর্তী তাফসীরকার তাঁর কথা উদ্ধৃত করেন, তিনি ভিন্ন মানুষ। কাতাদার সূত্রে ইবন আব্বাস (রাঃ) বলেন উখিযাত, অর্থাৎ আমাদের দৃষ্টি কেড়ে নেওয়া হয়েছে। আওফীর সূত্রে তাঁর কথা: আমাদের সব গুলিয়ে দেওয়া হয়েছে, আমাদের উপর জাদু করা হয়েছে মাত্র। কালবী বলেন উমিয়াত, অন্ধ করে দেওয়া হয়েছে। ইবন যাইদ মাতালের উপমা টানেন: সাকরান সে-ই, যার বোধ কাজ করে না।"
          },
          {
            "en": "At-Tabari explains what Mujahid meant by blocked: the sight was kept from looking, as water is kept from flowing when it is held back by the sukr, the dam built to stop it. Al-Baghawi uses the same picture for the lighter reading discussed below: held back and kept from seeing, as a river is dammed to hold its water. A dammed river is still water; the eyes in the excuse still work. Something has simply been set across them.",
            "bn": "মুজাহিদ 'আটকে দেওয়া' বলতে কী বুঝিয়েছেন, তাবারী তা খুলে বলেন। পানির পথে সুকর, অর্থাৎ বাঁধ দিলে পানি যেমন আর বইতে পারে না, তেমনি দৃষ্টিকেও দেখা থেকে আটকে রাখা হয়েছে। সামনে যে হালকা কিরাআতের কথা আসছে, বাগাভী সেটার ব্যাখ্যায় একই ছবি ব্যবহার করেন: দৃষ্টিকে আটকে দেওয়া হয়েছে, দেখতে দেওয়া হচ্ছে না, যেমন পানি ধরে রাখতে নদীতে বাঁধ দেওয়া হয়। বাঁধ দেওয়া নদীতেও পানি পানিই থাকে। অজুহাতের ভেতরেও চোখ দুটো ঠিকই কাজ করছে। শুধু তাদের সামনে কিছু একটা আড়াল করে দাঁড় করানো হয়েছে।"
          },
          {
            "en": "Al-Qurtubi gathers more glosses: al-Hasan, bewitched; al-Kalbi, overlaid, and in another report, blinded; Qatada, taken; Mu'arrij, made to spin, so that our eyes became drunken; Juwaybir, deceived. Then he says these sayings are close to one another, and one word gathers them all: prevented. He quotes Ibn Aziz tying it to sakartu n-nahr, I dammed the river, and adds that it is also said to come from the drunkenness of drink, as if the eye were struck by what strikes a drinker.",
            "bn": "কুরতুবী আরও কয়েকটি অর্থ জড়ো করেন। হাসান বলেন, জাদু করা হয়েছে। কালবী বলেন, ঢেকে দেওয়া হয়েছে, আর তাঁর আরেক বর্ণনায়, অন্ধ করে দেওয়া হয়েছে। কাতাদা বলেন, কেড়ে নেওয়া হয়েছে। মুআররিজ বলেন, আমাদের ঘুরপাক খাওয়ানো হয়েছে, ফলে চোখ মাতালের মতো হয়ে গেছে। জুওয়াইবির বলেন, ধোঁকা দেওয়া হয়েছে। এরপর কুরতুবী বলেন, এসব কথা কাছাকাছি, আর একটি শব্দেই সবগুলো ধরা যায়: বাধা দেওয়া হয়েছে। তিনি ইবন আযীযের কথা আনেন, যিনি একে যুক্ত করেন সাকারতুন নাহর কথাটির সঙ্গে, অর্থাৎ আমি নদীতে বাঁধ দিলাম। সঙ্গে এটাও বলেন যে কারও মতে শব্দটি এসেছে মদের নেশা থেকে, যেন মদ্যপের যা হয়, চোখেরও তা-ই হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drunk Eyes or Dimmed Light",
          "bn": "নেশাগ্রস্ত চোখ, নাকি নিভে আসা আলো"
        },
        "p": [
          {
            "en": "Abu Amr ibn al-Ala, as at-Tabari was told, took sukkirat to mean covered and veiled, and he is also reported to derive it from the drunkenness of drink: intoxication has overlaid our eyes. Al-Qurtubi quotes an-Nahhas finding all these sayings close and their root to be what Abu Amr said, and the passage calls that a good saying: something covered their sight as something covers the drunkard's mind. At-Tabari records an Arab idiom on the same line, said of a man whose judgment is jumbled until he cannot tell the right course from the wrong: his opinion has been sukkira.",
            "bn": "তাবারীকে যেমন জানানো হয়েছে, আবূ আমর ইবনুল আলা সুক্কিরাতের অর্থ করতেন ঢেকে দেওয়া ও আড়াল করা। তাঁর কাছ থেকে এ কথাও বর্ণিত যে শব্দটি মদের নেশা থেকে নেওয়া: নেশা আমাদের চোখ ছেয়ে ফেলেছে। কুরতুবী নাহহাসের কথা উদ্ধৃত করেন। তাঁর মতে এসব কথা কাছাকাছি, আর সবগুলোর মূল আবূ আমরের কথাটিই। উদ্ধৃতিতে একে ভালো মত বলা হয়েছে: মাতালের বুদ্ধিকে যেমন কিছু একটা ঢেকে দেয়, তেমনি তাদের দৃষ্টিকেও ঢেকে দিয়েছে। তাবারী একই ধারার একটি আরবি বাগধারাও আনেন। কারও বিচারবুদ্ধি এমন গুলিয়ে গেলে, যে সে আর ঠিক পথ আর ভুল পথ আলাদা করতে পারে না, আরবরা বলে: তার মত সুক্কিরা হয়ে গেছে।"
          },
          {
            "en": "At-Tabari then gives his own preference. The soundest of these sayings, he says, is that their sight was taken and bewitched, so that it does not see a thing as it is; its sharpness has gone and its light has been put out, as is said of something hot whose heat has subsided: it has sakara. He cites a line of old verse on winter, when the eye of the heat goes still, and one of Dhu r-Rumma on the night when its surge subsides. In his reading the eyes are not broken. Their light has been dimmed.",
            "bn": "এরপর তাবারী নিজের পছন্দের মত জানান। তাঁর মতে সবচেয়ে সঠিক কথা হলো, তাদের দৃষ্টি কেড়ে নেওয়া হয়েছে, তার উপর জাদু করা হয়েছে। ফলে কোনো জিনিস যেমন, দৃষ্টি তাকে তেমন দেখে না। তার ধার চলে গেছে, আলো নিভে গেছে। গরম কোনো জিনিসের তাপ থিতিয়ে এলে আরবরা যেমন বলে, সাকারা। প্রমাণ হিসেবে তিনি শীত নিয়ে প্রাচীন একটি কবিতার চরণ আনেন, যখন গ্রীষ্মের তাপের চোখ স্থির হয়ে আসে। যুর রুম্মার একটি চরণও আনেন রাত নিয়ে, যখন তার জোয়ার থেমে আসে। তাঁর ব্যাখ্যায় চোখ ভেঙে যায়নি। তার আলোটা ম্লান করে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Kaf Instead of Two",
          "bn": "দুই কাফের জায়গায় এক কাফ"
        },
        "p": [
          {
            "en": "There is also a reading with a single kaf, sukirat. At-Tabari says the people of Madinah and Iraq read sukkirat with the doubled kaf, and reports, through al-Kisa'i from Hamza from Shibl, that Mujahid read it light. Mujahid took that form from the sukur of the wind, its falling still: our sight has been held back from seeing and looking. Qatada draws the line between the two forms: whoever reads it doubled means blocked, and whoever reads it light means bewitched.",
            "bn": "এক কাফ দিয়ে সুকিরাত পড়ার একটি কিরাআতও আছে। তাবারী বলেন, মদীনা ও ইরাকের লোকেরা দুই কাফ দিয়ে সুক্কিরাত পড়েন। আর কিসাঈ থেকে, তিনি হামযা থেকে, তিনি শিবল থেকে বর্ণনা করেন যে মুজাহিদ শব্দটি হালকা করে পড়তেন। মুজাহিদ এ রূপটি নিয়েছেন বাতাসের সুকূর থেকে, মানে বাতাস থেমে স্থির হয়ে যাওয়া। অর্থ দাঁড়ায়, আমাদের দৃষ্টিকে দেখা ও তাকানো থেকে আটকে রাখা হয়েছে। কাতাদা দুটি রূপের পার্থক্য টেনে দেন: যে দুই কাফ দিয়ে পড়ে, তার কাছে অর্থ আটকে দেওয়া। আর যে হালকা করে পড়ে, তার কাছে অর্থ জাদু করা।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both name Ibn Kathir as the reader of the light form, and al-Qurtubi adds that the rest read it doubled. He quotes al-Mahdawi, that both forms are clear, the doubling for intensity and the light form carrying the same sense, and an-Nahhas, that the known reading of Mujahid and al-Hasan is the light one. At-Tabari judges the two meanings close, yet says he permits only the doubled form in the Qur'an, because the authoritative body of readers agreed on it. The difference is left as they give it.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই হালকা রূপটির কারী হিসেবে ইবন কাসীরের নাম বলেন। কুরতুবী আরও বলেন, বাকিরা দুই কাফ দিয়ে পড়েছেন। তিনি মাহদাভীর কথা আনেন: দুটি রূপই স্পষ্ট, দুই কাফে আছে আধিক্যের ভাব, আর হালকা রূপও একই অর্থ বহন করে। নাহহাসের কথাও আনেন: মুজাহিদ ও হাসানের পরিচিত কিরাআত হালকা রূপটিই। তাবারী দুটি অর্থকে কাছাকাছি মনে করেন। তবু তিনি বলেন, কুরআনে তিনি কেবল দুই কাফের রূপটিই অনুমোদন করেন, কারণ নির্ভরযোগ্য কারীদের সমষ্টি এর উপর একমত। উৎসগুলোর এ পার্থক্য এখানে যেমন আছে তেমনই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "From Our Eyes to Ourselves",
          "bn": "চোখ থেকে গোটা মানুষ"
        },
        "p": [
          {
            "en": "The excuse corrects itself in one breath. Innama, only, first confines the matter to the eyes: nothing really happened, our sight was tampered with. At-Tabari gives the sense as: this is not true; our eyes have only been sukkirat. Then bal, rather, reaches further: we are a people bewitched. As-Sa'di reads that second clause as: this is no reality, it is magic. The excuse grows from one faculty to the whole person, and the one thing it never allows is that the sign might be real.",
            "bn": "অজুহাতটা এক নিঃশ্বাসেই নিজেকে শুধরে নেয়। প্রথমে ইন্নামা, অর্থাৎ 'কেবল', বিষয়টাকে চোখের মধ্যে আটকে রাখে: আসলে কিছুই ঘটেনি, আমাদের দৃষ্টির সঙ্গে কারসাজি হয়েছে। তাবারী এর অর্থ করেন এভাবে: এটা সত্য নয়, আমাদের চোখকে কেবল সুক্কিরাত করা হয়েছে। তারপর বাল, অর্থাৎ 'বরং', আরও এগিয়ে যায়: আমরা জাদুগ্রস্ত এক সম্প্রদায়। সা'দী এই দ্বিতীয় অংশের অর্থ করেন: এটা বাস্তব নয়, এ তো জাদু। অজুহাতটা একটি ইন্দ্রিয় থেকে বেড়ে গোটা মানুষকে ঢেকে ফেলে। শুধু একটি সম্ভাবনাকে সে কখনো জায়গা দেয় না: নিদর্শনটা হয়তো সত্যি।"
          },
          {
            "en": "The commentators name the bewitcher. Al-Baghawi: magic has worked on us; Muhammad ﷺ has bewitched us. The Muyassar: our sight has been bewitched so that we saw what we did not see, and we are nothing but people bewitched in our minds by Muhammad. As-Sa'di says they would say it out of their wrongdoing and obstinacy, denying the sign, and that a people whose state has reached this denial leave no ground for hope or expectation.",
            "bn": "জাদুকর কে, তাফসীরকারেরা তার নামও বলেন। বাগাভী বলেন, তাদের কথা হতো: আমাদের উপর জাদু কাজ করেছে, মুহাম্মাদ ﷺ আমাদের জাদু করেছেন। মুয়াসসারের ভাষায় তারা বলত: আমাদের দৃষ্টিতে জাদু করা হয়েছে, তাই আমরা এমন কিছু দেখেছি যা আসলে দেখিনি। আমরা আর কিছু নই, মুহাম্মাদ আমাদের বুদ্ধিতে জাদু করেছেন। সা'দী বলেন, তারা এ কথা বলত নিজেদের যুলম আর জেদের কারণে, নিদর্শনটিকে অস্বীকার করে। আর যে সম্প্রদায়ের অবস্থা এ রকম অস্বীকার পর্যন্ত গড়িয়েছে, তাদের নিয়ে কোনো আশা বা প্রত্যাশার জায়গা থাকে না।"
          },
          {
            "en": "The Qur'an gives the same answer to other imagined proofs. In 6:7, had a written scripture come down on a page and they touched it with their hands, the disbelievers would say this is nothing but obvious magic. In 6:111, had angels been sent down, the dead spoken to them and everything gathered before them, they would not believe unless Allah should will. Al-Qurtubi on 15:14 draws the link to the Qur'an itself: granted the signs they asked for, they would cling to disbelief and plead illusions, just as they called the miraculous Qur'an magic.",
            "bn": "কল্পিত অন্য প্রমাণগুলোর বেলাতেও কুরআন একই উত্তর দেয়। ৬:৭ আয়াতে বলা হয়েছে, কাগজে লেখা কিতাব নাযিল হলে আর তারা নিজের হাতে তা ছুঁয়ে দেখলেও কাফিররা বলত, এ তো স্পষ্ট জাদু ছাড়া কিছু নয়। ৬:১১১ আয়াতে বলা হয়েছে, ফেরেশতা নাযিল হলে, মৃতরা তাদের সঙ্গে কথা বললে, আর সব কিছু তাদের সামনে জড়ো করে দিলেও আল্লাহ না চাইলে তারা ঈমান আনত না। কুরতুবী ১৫:১৪ আয়াতের আলোচনায় কুরআনের সঙ্গেই যোগসূত্রটা টানেন। চাওয়া নিদর্শনগুলো দেওয়া হলেও তারা কুফর আঁকড়ে থাকত আর কল্পনার অজুহাত দিত, ঠিক যেমন অলৌকিক কুরআনকে তারা জাদু বলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Label for Anyone",
          "bn": "কারও গায়ে লাগানোর তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: the deniers who demanded angels of the Prophet ﷺ, whom the Muyassar names as the disbelievers of Makkah, and whom Ibn Jurayj's report from Ibn Abbas (RA) names as Quraysh. It licenses nothing against any living person or community. No living person or community may be called bewitched or sign-proof on the strength of this verse. As-Sa'di's no hope describes the people of the hypothetical, and 6:111 itself leaves the matter with Allah: unless Allah should will.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল তা-ই বর্ণনা করে, যা পাঠ বর্ণনা করে: সেই অস্বীকারকারীরা, যারা নবী ﷺ-এর কাছে ফেরেশতা দাবি করেছিল। মুয়াসসার তাদের বলেছে মক্কার কাফির, আর ইবন আব্বাস (রাঃ) থেকে ইবন জুরাইজের বর্ণনায় তাদের বলা হয়েছে কুরাইশ। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এ আয়াতের জোরে কোনো জীবিত মানুষ বা সম্প্রদায়কে জাদুগ্রস্ত বলা যাবে না, এমনও বলা যাবে না যে কোনো নিদর্শন তার উপর কাজ করবে না। সা'দীর 'কোনো আশা নেই' কথাটি ওই কল্পিত দৃশ্যের লোকদের নিয়ে। আর ৬:১১১ আয়াত নিজেই বিষয়টি আল্লাহর হাতে রেখে দেয়: আল্লাহ না চাইলে।"
          },
          {
            "en": "Nor does the verse fault the search for evidence. The very next verse, 15:16, turns to the sky as something adorned for those who look. What this passage exposes is a refusal settled before the proof arrives, one that will rename any sign to keep its place. A person who honestly asks, doubts or struggles is not its subject. And the question it leaves a believer is not about other people at all.",
            "bn": "প্রমাণ খোঁজাকেও আয়াতটি দোষ দেয় না। ঠিক পরের আয়াত, ১৫:১৬, আকাশের দিকেই দৃষ্টি ফেরায়, যা দর্শকদের জন্য সাজানো। এ অংশটি যা উন্মোচন করে, তা হলো প্রমাণ আসার আগেই পাকা হয়ে যাওয়া অস্বীকার। নিজের জায়গা ধরে রাখতে সে যেকোনো নিদর্শনকে অন্য নাম দিয়ে দেবে। যে সৎভাবে প্রশ্ন করে, সন্দেহে ভোগে বা ভেতরে লড়াই করে, এ আয়াত তার কথা বলছে না। আর একজন মুমিনের জন্য এ আয়াত যে প্রশ্ন রেখে যায়, তা অন্য মানুষদের নিয়ে মোটেই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Filing Away My Own Signs",
          "bn": "নিজের নিদর্শন চাপা দেওয়া"
        },
        "p": [
          {
            "en": "Turned inward, the verse asks what I do with the signs I am given. Few are offered a gate in the sky. We are offered smaller things: a warning in an illness, an answered prayer, an ayah that lands on the very matter I was hiding, a death in the family. Each can be filed away with a ready word: coincidence, nerves, a mood. The deniers' words deserve hearing because they sound so reasonable. They never said, we refuse. They said, our eyes were tricked.",
            "bn": "নিজের দিকে ফেরালে আয়াতটি জানতে চায়, যে নিদর্শনগুলো আমাকে দেওয়া হয়, সেগুলো নিয়ে আমি কী করি। আকাশের দরজা খুব কম মানুষের সামনেই খোলে। আমাদের সামনে আসে ছোট ছোট জিনিস। অসুখের ভেতরে একটা সতর্কবার্তা, কবুল হয়ে যাওয়া কোনো দোয়া, এমন কোনো আয়াত যা ঠিক সেই বিষয়ে গিয়ে লাগে যা আমি লুকিয়ে রাখছিলাম, পরিবারে কারও মৃত্যু। প্রতিটিকেই একটা তৈরি কথায় সরিয়ে রাখা যায়: কাকতালীয়, মনের ভুল, মেজাজ। অস্বীকারকারীদের কথাগুলো শোনার মতো, কারণ শুনতে এত যুক্তিসংগত লাগে। তারা কখনো বলেনি, আমরা মানব না। তারা বলেছে, আমাদের চোখকে ধোঁকা দেওয়া হয়েছে।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. A general narration, not tied to it, fits the turn inward. At-Tirmidhi (2140) gives it from Anas (RA): \"The Messenger of Allah ﷺ would often say: Ya Muqallibal-qulub, thabbit qalbi 'ala dinik ('O Changer of the Hearts! Strengthen my heart upon Your Religion.') So I said: 'O Prophet of Allah! We believe in you and what you have come with, but do you fear for us?' He said: 'Yes. Indeed the hearts are between two Fingers of Allah's Fingers, He changes them as He wills.'\" At-Tirmidhi grades it hasan.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, নিজের দিকে ফেরার সঙ্গে মিলে যায়। তিরমিযী (২১৪০) আনাস (রাঃ) থেকে বর্ণনা করেন: \"রাসূলুল্লাহ ﷺ প্রায়ই বলতেন: ইয়া মুকাল্লিবাল কুলূব, সাব্বিত কালবী আলা দীনিক (হে অন্তরসমূহের পরিবর্তনকারী, আমার অন্তরকে তোমার দীনের উপর দৃঢ় রাখো)। আমি বললাম: হে আল্লাহর রাসূল, আমরা আপনার উপর ও আপনি যা নিয়ে এসেছেন তার উপর ঈমান এনেছি, তবুও কি আপনি আমাদের নিয়ে ভয় করেন? তিনি বললেন: হ্যাঁ। নিশ্চয় অন্তরগুলো আল্লাহর আঙুলসমূহের দুই আঙুলের মাঝে, তিনি যেভাবে চান সেগুলোকে ঘুরিয়ে দেন।\" তিরমিযী হাদীসটিকে হাসান বলেছেন।"
          },
          {
            "en": "The Prophet ﷺ said this often, and when Anas (RA) asked whether he feared for those who already believed, he said yes. If the heart is where a sign is received or refused, guarding it is daily work. When the next reminder comes, the practice is simple and hard: do not reach for the excuse first. Let the sign in, ask what it asks of me, and ask Allah to keep my heart from becoming a gate that will not open.",
            "bn": "নবী ﷺ প্রায়ই এ দোয়া করতেন। আর যারা আগেই ঈমান এনেছে তাদের নিয়েও তিনি ভয় করেন কি না, আনাস (রাঃ) জানতে চাইলে তিনি বলেছেন, হ্যাঁ। নিদর্শন গ্রহণ বা প্রত্যাখ্যান যদি অন্তরেই হয়, তবে অন্তর পাহারা দেওয়া প্রতিদিনের কাজ। পরের উপদেশটা যখন আসবে, কাজটা সহজও, কঠিনও: আগেভাগে অজুহাতের দিকে হাত বাড়াবেন না। নিদর্শনটাকে ভেতরে আসতে দিন, ভাবুন সে আপনার কাছে কী চায়। আর আল্লাহর কাছে চান, আপনার অন্তর যেন এমন দরজা না হয়ে যায়, যা আর কখনো খোলে না।"
          }
        ]
      }
    ]
  },
  "15:16": {
    "sections": [
      {
        "h": {
          "en": "After the Dazzled Eyes",
          "bn": "ধাঁধানো চোখের পরে"
        },
        "p": [
          {
            "en": "Wa-laqad ja'alna fi s-sama'i burujan wa-zayyannaha li-n-nazirin: and We have placed in the heaven buruj and adorned it for the beholders. The verse arrives straight after a hypothetical. In 15:14 and 15:15, even if a gate were opened in the sky and the deniers kept climbing through it, they would say only that their eyes had been dazzled and that they were a people bewitched. The sky has just been imagined as a door that would persuade nobody. Now it is shown as it already stands, over everyone.",
            "bn": "ওয়া লাকাদ জাআলনা ফিস সামাই বুরূজান ওয়া যাইয়্যান্নাহা লিন নাযিরীন: আর আমি আকাশে বুরূজ স্থাপন করেছি এবং দর্শকদের জন্য একে সাজিয়েছি। আয়াতটি আসে একটি কল্পিত দৃশ্যের ঠিক পরে। ১৫:১৪ ও ১৫:১৫ আয়াতে বলা হয়েছে, আকাশে কোনো দরজা খুলে দিলে আর অস্বীকারকারীরা তা দিয়ে উঠতে থাকলেও তারা শুধু বলত, আমাদের চোখ ধাঁধিয়ে দেওয়া হয়েছে, আমরা জাদুগ্রস্ত এক সম্প্রদায়। একটু আগেই আকাশকে কল্পনা করা হলো এমন দরজা হিসেবে, যা কাউকে বোঝাতে পারত না। এবার আকাশকে দেখানো হচ্ছে সে যেমন আছে তেমনভাবে, সবার মাথার উপর।"
          },
          {
            "en": "Al-Qurtubi names the turn. Having mentioned the disbelief of the disbelievers and the helplessness of their idols, he says, Allah now mentions the perfection of His power, so that it may serve as evidence of His oneness. Ma'arif al-Qur'an, which comments on 15:16 and 15:17 together, reads the passage the same way: the verses before it described the obstinacy of the deniers, and these begin a run of proofs of Allah's oneness, knowledge and power. Al-Muyassar opens its comment with the words, among the proofs of Our power.",
            "bn": "মোড়টা কুরতুবী স্পষ্ট করে দেন। তাঁর ভাষায়, কাফিরদের কুফর আর তাদের মূর্তিগুলোর অক্ষমতার কথা বলার পর আল্লাহ এবার নিজের পূর্ণ কুদরতের কথা বলছেন, যাতে তা তাঁর একত্বের প্রমাণ হয়। মাআরিফুল কুরআন ১৫:১৬ ও ১৫:১৭ আয়াতের আলোচনা একসঙ্গে করেছে, আর সেখানেও একই পাঠ। আগের আয়াতগুলোতে ছিল অস্বীকারকারীদের একগুঁয়েমি। এখান থেকে শুরু হচ্ছে আল্লাহর একত্ব, জ্ঞান ও কুদরতের প্রমাণের ধারা। মুয়াসসার তার ব্যাখ্যা শুরুই করে এই কথা দিয়ে: আমার কুদরতের প্রমাণগুলোর একটি হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars, Stations or Palaces",
          "bn": "নক্ষত্র, মনযিল, নাকি প্রাসাদ"
        },
        "p": [
          {
            "en": "What are the buruj? The commentators consulted here give several answers, and they name who held each. At-Tabari reports from Mujahid, through several chains, that buruj here are stars (kawakib), and from Qatada that they are the sky's stars (nujum). Ibn Kathir reports the same from Mujahid and Qatada. Al-Qurtubi names al-Hasan with Qatada for the reading stars, and reports from Abu Salih that they are the great stars, which he explains as the seven moving ones. Ma'arif al-Qur'an names Mujahid, Qatadah and Abu Salih for big stars.",
            "bn": "বুরূজ আসলে কী? তাফসীরকারেরা কয়েকটি উত্তর দেন, আর কোন মত কার, তাও জানিয়ে দেন। তাবারী কয়েকটি সনদে মুজাহিদ থেকে বর্ণনা করেন, এখানে বুরূজ মানে নক্ষত্র (কাওয়াকিব)। কাতাদা থেকে বর্ণনা করেন, বুরূজ হলো আকাশের তারকারাজি (নুজূম)। ইবন কাসীরও মুজাহিদ ও কাতাদা থেকে একই কথা আনেন। কুরতুবী নক্ষত্র অর্থের পক্ষে কাতাদার সঙ্গে হাসানের নাম যোগ করেন। আবু সালিহ থেকে তিনি আনেন, বুরূজ হলো বড় বড় নক্ষত্র, আর ব্যাখ্যা দেন: অর্থাৎ চলমান সাতটি। মাআরিফুল কুরআনও বড় নক্ষত্র অর্থের জন্য মুজাহিদ, কাতাদা ও আবু সালিহের নাম নেয়।"
          },
          {
            "en": "Another reading makes the buruj stations. Al-Qurtubi reports from Ibn 'Abbas that they are the buruj of the sun and the moon, meaning their stations, and Ibn Kathir notes that some held this. At-Tabari's own gloss joins the two readings: stations for the sun and the moon in the lowest heaven, which are stars in which the sun and the moon alight. Al-Baghawi joins them from the other side. He first calls buruj the great stars, then says what is meant is the stations through which the sun, the moon and the moving stars pass, twelve in number.",
            "bn": "আরেক পাঠে বুরূজ মানে মনযিল, অর্থাৎ অবস্থানস্থল। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এগুলো সূর্য ও চাঁদের বুরূজ, মানে তাদের মনযিল। ইবন কাসীর জানান, কেউ কেউ এ মত পোষণ করতেন। তাবারীর নিজের ব্যাখ্যা দুটি পাঠকে এক করে দেয়। তিনি বলেন, দুনিয়ার আকাশে সূর্য ও চাঁদের জন্য মনযিল, আর সেগুলো এমন নক্ষত্র যেখানে সূর্য ও চাঁদ অবতরণ করে। বাগাভী অন্য দিক থেকে একই কাজ করেন। প্রথমে তিনি বুরূজকে বলেন বড় বড় নক্ষত্র। তারপর বলেন, উদ্দেশ্য হলো সেই মনযিলগুলো, যার মধ্য দিয়ে সূর্য, চাঁদ আর চলমান নক্ষত্রগুলো যায়। সংখ্যায় সেগুলো বারোটি।"
          },
          {
            "en": "A third reading is architectural. Al-Qurtubi's own definition is palaces and stations, and Ma'arif notes that burj is used for large palaces, castles and similar structures. Ibn Kathir and al-Baghawi report from 'Atiyya al-'Awfi that buruj here are palaces in the sky on which guards stand, and al-Qurtubi gives the same view from 'a group' and closes his list with, Allah knows best. As-Sa'di holds stars and towers together: stars like towers and great landmarks. This article takes no side among the readings.",
            "bn": "তৃতীয় পাঠটি স্থাপত্যের ভাষায়। কুরতুবীর নিজের সংজ্ঞা: প্রাসাদ ও মনযিল। মাআরিফুল কুরআন জানায়, বুরজ শব্দটি বড় প্রাসাদ, দুর্গ ও এ ধরনের স্থাপনার জন্য ব্যবহৃত হয়। ইবন কাসীর ও বাগাভী আতিয়্যা আল-আওফী থেকে বর্ণনা করেন, এখানে বুরূজ হলো আকাশের এমন প্রাসাদ, যার উপর প্রহরী আছে। কুরতুবী একই মত ‘একদল’-এর নামে আনেন, আর তালিকা শেষ করেন এই বলে: আল্লাহই ভালো জানেন। সা'দী নক্ষত্র আর মিনার দুটোকেই একসঙ্গে রাখেন: মিনার ও বড় বড় নিশানার মতো নক্ষত্র। এই লেখা কোনো পাঠের পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for What Shows",
          "bn": "যা প্রকাশ পায় তার নাম"
        },
        "p": [
          {
            "en": "Two of the commentators go behind the word. Al-Qurtubi says the root meaning of buruj is appearing, becoming manifest, and that from it comes tabarruj, a woman's display of her adornment. Al-Baghawi gives the same derivation: tabarrajat al-mar'a, the woman appeared. Al-Qurtubi also reports that al-Hasan and Qatada, reading buruj as stars, said they were so named for their visibility and their height. On this account the word already leans towards the end of the verse: the buruj are things that stand out to be seen.",
            "bn": "দুজন তাফসীরকার শব্দটির মূলে যান। কুরতুবী বলেন, বুরূজের মূল অর্থ প্রকাশ পাওয়া, স্পষ্ট হয়ে ওঠা। এখান থেকেই তাবাররুজ, মানে নারীর নিজের সাজসজ্জা প্রকাশ করা। বাগাভীও একই উৎসের কথা বলেন: তাবাররাজাতিল মারআ, অর্থাৎ নারীটি প্রকাশ্যে এল। কুরতুবী আরও জানান, হাসান ও কাতাদা বুরূজকে নক্ষত্র অর্থে নিয়ে বলেছেন, সেগুলো স্পষ্ট দেখা যায় আর অনেক উঁচুতে থাকে বলেই এই নাম। এ হিসেবে শব্দটি নিজেই আয়াতের শেষ অংশের দিকে ঝুঁকে আছে। বুরূজ এমন জিনিস, যা চোখে পড়ার জন্যই মাথা তুলে দাঁড়িয়ে।"
          },
          {
            "en": "Ibn Kathir, after reporting that Mujahid and Qatada took buruj here as the stars, sets the verse beside 25:61: blessed is He who placed buruj in the sky and placed in it a lamp and a shining moon. Ma'arif al-Qur'an also points to 25:61 and says it will give its fuller discussion of the word as-sama', and of where the stars are placed, under that verse. This article leaves that discussion where Ma'arif places it, and makes no astronomical claim of its own about the verse.",
            "bn": "মুজাহিদ ও কাতাদা এখানে বুরূজকে নক্ষত্র বলেছেন, এ কথা জানানোর পর ইবন কাসীর আয়াতটিকে রাখেন ২৫:৬১ আয়াতের পাশে: বরকতময় তিনি, যিনি আকাশে বুরূজ স্থাপন করেছেন, আর তাতে রেখেছেন এক প্রদীপ ও আলো ছড়ানো চাঁদ। মাআরিফুল কুরআনও ২৫:৬১ আয়াতের দিকে ইশারা করে। সামা শব্দের অর্থ আর নক্ষত্রগুলোর অবস্থান নিয়ে বিস্তারিত আলোচনা সে ওই আয়াতের অধীনে করবে বলে জানায়। সে আলোচনা মাআরিফ যেখানে রেখেছে, এই লেখা সেখানেই রেখে দিচ্ছে। আয়াত নিয়ে জ্যোতির্বিজ্ঞানের কোনো দাবি এখানে নিজের পক্ষ থেকে করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Signposts in the Dark",
          "bn": "অন্ধকারে পথের নিশানা"
        },
        "p": [
          {
            "en": "Several of the texts consulted here say what the stars were for in the lives of those who first heard the verse. Al-Muyassar says Allah placed stations in the lowest heaven in which the stars alight, and that by them people find their way to roads and to times, and to plenty and drought. Al-Qurtubi reports that the Arabs counted knowledge of the positions of the stars and their gateways among the most important of sciences, and took them as indications of roads, times, plenty and drought. He then lists the twelve buruj by name, from al-Hamal to al-Hut.",
            "bn": "আয়াতটি প্রথম যারা শুনেছিল, তাদের জীবনে নক্ষত্রের কাজ কী ছিল, কয়েকটি তাফসীরে তার উল্লেখ আছে। মুয়াসসার বলে, আল্লাহ দুনিয়ার আকাশে মনযিল বানিয়েছেন, যেখানে নক্ষত্রগুলো অবতরণ করে। এগুলো দেখে মানুষ পথ চেনে, সময় চেনে, প্রাচুর্য ও খরার আভাস পায়। কুরতুবী জানান, নক্ষত্রের অবস্থান আর তাদের দরজাগুলো চেনাকে আরবরা সবচেয়ে গুরুত্বপূর্ণ বিদ্যার মধ্যে গণ্য করত। পথ, সময়, প্রাচুর্য ও খরার জন্য তারা এগুলোকে আলামত হিসেবে ধরত। এরপর তিনি হামাল থেকে হূত পর্যন্ত বারোটি বুরূজের নাম একে একে উল্লেখ করেন।"
          },
          {
            "en": "As-Sa'di reads the verse as a sign of Allah's mercy to His creation as well as His power. The buruj, he says, are like towers and great landmarks by which people are guided through the darkness of land and sea. Al-Baghawi likewise names the twelve and ties them to the paths of the sun, the moon and the moving stars. In the texts that speak of use, the stars guide the traveller and mark the time. They serve people who need to know where they are and when they are.",
            "bn": "সা'দী আয়াতটিকে পড়েন আল্লাহর কুদরতের পাশাপাশি সৃষ্টির প্রতি তাঁর রহমতের নিদর্শন হিসেবে। তিনি বলেন, বুরূজ হলো মিনার ও বড় বড় নিশানার মতো নক্ষত্র, যা দেখে মানুষ স্থল ও সমুদ্রের অন্ধকারে পথ খুঁজে পায়। বাগাভীও বারোটির নাম নেন আর সেগুলোকে সূর্য, চাঁদ ও চলমান নক্ষত্রের পথের সঙ্গে জুড়ে দেন। যেসব তাফসীর নক্ষত্রের ব্যবহারের কথা বলে, সেখানে নক্ষত্র মুসাফিরকে পথ দেখায় আর সময়ের হিসাব রাখে। কোথায় আছি আর কখন আছি, যার এটা জানা দরকার, নক্ষত্র তার কাজে লাগে।"
          },
          {
            "en": "None of the texts consulted on this verse takes up astrology, the claim to read people's fortunes in the stars, and none sets it here against the knowledge of direction and season it describes. That question is therefore not decided in this article, in either direction. What the sources on 15:16 do describe is a sky used for finding the way and keeping time, and, as the next section shows, a sky adorned and offered as evidence of its Maker.",
            "bn": "এ আয়াতের যেসব তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই জ্যোতিষ নিয়ে কথা বলেনি, মানে নক্ষত্র দেখে মানুষের ভাগ্য পড়ার দাবি নিয়ে। দিক ও মৌসুম চেনার যে জ্ঞানের কথা তারা বলে, তার সঙ্গে জ্যোতিষের তুলনাও এখানে কেউ করেনি। তাই এই লেখা প্রশ্নটির কোনো দিকেই রায় দিচ্ছে না। ১৫:১৬ আয়াতের তাফসীরগুলো যা বলে তা হলো, আকাশ পথ চেনার আর সময় রাখার কাজে লাগে। আর পরের অংশে যেমন দেখা যাবে, এই আকাশ সাজানো হয়েছে, আর তার স্রষ্টার প্রমাণ হিসেবে সামনে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adorned, Not Merely Lit",
          "bn": "শুধু আলো নয়, সাজ"
        },
        "p": [
          {
            "en": "Wa-zayyannaha: and We adorned it. Al-Qurtubi and al-Baghawi both make the pronoun refer to the sky. At-Tabari says Allah adorned the sky with the stars, and al-Muyassar says the same. Al-Baghawi widens the adornment to the sun, the moon and the stars together. Ibn Kathir speaks of the piercing stars, al-kawakib ath-thawaqib, with which Allah adorned the sky in its height. Al-Qurtubi joins the clause to 67:5: and We have certainly adorned the nearest heaven with lamps.",
            "bn": "ওয়া যাইয়্যান্নাহা: আর আমি একে সাজিয়েছি। কুরতুবী ও বাগাভী দুজনেই সর্বনামটিকে আকাশের দিকে ফেরান। তাবারী বলেন, আল্লাহ আকাশকে নক্ষত্র দিয়ে সাজিয়েছেন। মুয়াসসারও তাই বলে। বাগাভী সাজের পরিধি বাড়িয়ে সূর্য, চাঁদ ও নক্ষত্র সবগুলোকেই এর মধ্যে ধরেন। ইবন কাসীর বলেন উজ্জ্বল ভেদকারী নক্ষত্রের কথা, আল-কাওয়াকিবুস সাওয়াকিব, যা দিয়ে আল্লাহ সুউচ্চ আকাশকে সাজিয়েছেন। কুরতুবী অংশটিকে জুড়ে দেন ৬৭:৫ আয়াতের সঙ্গে: আর আমি নিকটবর্তী আকাশকে প্রদীপমালা দিয়ে সাজিয়েছি।"
          },
          {
            "en": "As-Sa'di draws out what follows. Were it not for the stars, he says, the sky would not have this splendid view and this wondrous form, and this is among what calls the beholders to contemplate it. The verb the verse chooses is adorning, not lighting and not usefulness. The sky's service to travellers, which the texts consulted here report, is real, but in this clause the verse names beauty, and names it as something done for the ones who look.",
            "bn": "সা'দী এর ফলটা বের করে আনেন। তিনি বলেন, নক্ষত্র না থাকলে আকাশের এই ঝলমলে দৃশ্য আর এই বিস্ময়কর রূপ থাকত না। আর এটাই দর্শকদের তা নিয়ে ভাবতে ডাকে। আয়াত এখানে যে ক্রিয়া বেছে নিয়েছে, তা সাজানোর ক্রিয়া। আলো দেওয়া বা কাজে লাগানোর ক্রিয়া নয়। মুসাফিরের কাজে আকাশ লাগে, তাফসীরে তার কথা আছে, আর তা সত্যও। কিন্তু এই অংশে আয়াত নাম নিচ্ছে সৌন্দর্যের, আর বলছে এ সৌন্দর্য তাদের জন্য, যারা তাকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Counts as a Beholder",
          "bn": "দর্শক কারা"
        },
        "p": [
          {
            "en": "Li-n-nazirin: for the beholders, literally those who look. The commentators read the word with different emphases. At-Tabari keeps it wide: for whoever looks at the sky and sees it. Al-Baghawi repeats the verse's own word without narrowing it. Al-Qurtubi narrows it: for those who take lesson and those who reflect. Al-Muyassar joins the two: for those who look at the sky, and contemplate, and so take lesson. The difference is of emphasis more than a dispute, but it is a real difference and worth keeping.",
            "bn": "লিন নাযিরীন: দর্শকদের জন্য, শাব্দিক অর্থে যারা তাকায় তাদের জন্য। শব্দটির ব্যাখ্যায় তাফসীরকারদের জোর ভিন্ন ভিন্ন জায়গায়। তাবারী অর্থটা খোলা রাখেন: যে-ই আকাশের দিকে তাকায় আর তা দেখে। বাগাভী আয়াতের শব্দটিই আবার বলেন, সীমা টানেন না। কুরতুবী সীমা টানেন: যারা শিক্ষা নেয় আর যারা চিন্তা করে। মুয়াসসার দুটি অর্থকে মিলিয়ে দেয়: যারা আকাশের দিকে তাকায়, ভাবে, আর তা থেকে শিক্ষা নেয়। এটা বিরোধের চেয়ে জোরের পার্থক্যই বেশি। তবু পার্থক্যটা সত্যিকারের, আর তা মনে রাখার মতো।"
          },
          {
            "en": "Ibn Kathir describes the beholder at length: whoever contemplates the sky and repeats the look into it sees wonders and dazzling signs at which his sight is left bewildered. The English abridgment of Ibn Kathir, which treats 15:16 to 15:20 together, puts it as those who ponder and look repeatedly. As-Sa'di ends where the looking is meant to end: the adornment calls the beholders to contemplate the sky, to look into its meanings, and to take it as evidence of its Maker.",
            "bn": "ইবন কাসীর দর্শকের বিস্তারিত ছবি আঁকেন। যে আকাশ নিয়ে ভাবে আর বারবার তার দিকে তাকায়, সে এমন সব বিস্ময় আর চোখধাঁধানো নিদর্শন দেখে, যার সামনে তার দৃষ্টি হতবাক হয়ে যায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৫:১৬ থেকে ১৫:২০ পর্যন্ত একসঙ্গে আলোচনা করে। সেখানে কথাটা এসেছে এভাবে: যারা ভাবে আর বারবার তাকায়। তাকানোর যেখানে পৌঁছানোর কথা, সা'দী সেখানেই শেষ করেন। তাঁর মতে এই সাজ দর্শকদের ডাকে আকাশ নিয়ে ভাবতে, তার অর্থের ভেতরে তাকাতে, আর তাকে তার স্রষ্টার প্রমাণ হিসেবে নিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guards on the Towers",
          "bn": "মিনারের প্রহরী"
        },
        "p": [
          {
            "en": "'Atiyya al-'Awfi's reading, palaces of guards, looks ahead. Ibn Kathir reports it together with the shooting flames made to guard the sky against rebellious devils, which is the subject of 15:17 and 15:18, where the guarding of the heaven and the pursuing flame are named. That ground belongs to those verses and is left for them. The grouped commentaries used above, the Ibn Kathir abridgment and Ma'arif al-Qur'an, are drawn on here only for what they say about 15:16.",
            "bn": "আতিয়্যা আল-আওফীর পাঠ, প্রহরীদের প্রাসাদ, সামনের দিকে তাকিয়ে আছে। ইবন কাসীর এ মতের সঙ্গেই আনেন সেই উল্কাশিখার কথা, যা অবাধ্য শয়তানদের থেকে আকাশ পাহারা দেওয়ার জন্য বানানো হয়েছে। এটাই ১৫:১৭ ও ১৫:১৮ আয়াতের বিষয়, যেখানে আকাশের সুরক্ষা আর পিছু ধাওয়া করা শিখার কথা সরাসরি এসেছে। সে আলোচনা ওই আয়াতগুলোর, তাই সেখানেই থাক। উপরে যে দুটি তাফসীর কয়েকটি আয়াত একসঙ্গে আলোচনা করেছে, ইবন কাসীরের সংক্ষিপ্ত সংস্করণ আর মাআরিফুল কুরআন, সেগুলো থেকে এখানে শুধু ১৫:১৬ সম্পর্কিত কথাই নেওয়া হয়েছে।"
          },
          {
            "en": "Ibn Kathir also quotes a report from al-Bukhari at this point, but it concerns the eavesdropping named in 15:18, not the stars or the adornment of 15:16, and it is left for that verse. No tafsir consulted here attaches a hadith to the words of 15:16 itself. What remains in this verse is what any eye can check on a clear night: the sky has lights set in it, and they are beautiful.",
            "bn": "ইবন কাসীর এখানে বুখারী থেকে একটি বর্ণনাও উদ্ধৃত করেন। কিন্তু তা ১৫:১৮ আয়াতে বলা আড়ি পেতে শোনার বিষয়ে, ১৫:১৬ আয়াতের নক্ষত্র বা সাজ নিয়ে নয়। তাই সেটা ওই আয়াতের জন্যই রাখা হলো। সংগৃহীত কোনো তাফসীর ১৫:১৬ আয়াতের শব্দগুলোর সঙ্গে কোনো হাদিস যুক্ত করেনি। এ আয়াতে যা থাকে, তা যে-কোনো চোখ পরিষ্কার রাতে নিজেই যাচাই করতে পারে: আকাশে আলো বসানো আছে, আর সেগুলো সুন্দর।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up on Purpose",
          "bn": "ইচ্ছা করে উপরে তাকানো"
        },
        "p": [
          {
            "en": "Something is visible in the text itself, though none of the commentators consulted draws it out. 15:15 ends with people who would call their own eyes dazzled even if they rose through a gate in the sky. 15:16 ends with the beholders. The first group is offered an extraordinary sight and explains it away. The second is offered an ordinary sight, the night sky, and is invited to look. The verse does not wait for a door to open. It points at what is already overhead.",
            "bn": "আয়াতের ভাষাতেই একটা জিনিস চোখে পড়ে, যদিও সংগৃহীত তাফসীরকারদের কেউ তা আলাদা করে বলেননি। ১৫:১৫ আয়াত শেষ হয় এমন লোকদের কথায়, যারা আকাশের দরজা দিয়ে উঠে গেলেও বলত, আমাদের চোখ ধাঁধিয়ে দেওয়া হয়েছে। ১৫:১৬ আয়াত শেষ হয় দর্শকদের কথায়। প্রথম দলের সামনে অসাধারণ দৃশ্য, আর তারা তা ব্যাখ্যা করে উড়িয়ে দেয়। দ্বিতীয় দলের সামনে সাধারণ দৃশ্য, রাতের আকাশ, আর তাদের ডাকা হয় তাকাতে। আয়াত কোনো দরজা খোলার অপেক্ষায় থাকে না। যা আগে থেকেই মাথার উপর, সেদিকেই আঙুল তোলে।"
          },
          {
            "en": "For the reader, this turns looking up into an act. Most of us see the sky many times a day without beholding it. The beholder in al-Qurtubi's and al-Muyassar's words is the person who reflects and takes lesson, and in Ibn Kathir's words the person who looks again. That is a choice anyone can make on any clear evening, in a city or a village, with no instrument and no special learning. The sign asks only for attention, given on purpose.",
            "bn": "পাঠকের জন্য এতে উপরের দিকে তাকানোটা হয়ে ওঠে একটা আমল। আমরা দিনে বহুবার আকাশ দেখি, কিন্তু তাকিয়ে দেখি না। কুরতুবী ও মুয়াসসারের ভাষায় দর্শক সে, যে ভাবে আর শিক্ষা নেয়। ইবন কাসীরের ভাষায় সে, যে আবার তাকায়। শহরে হোক বা গ্রামে, যে-কোনো পরিষ্কার সন্ধ্যায় যে-কেউ এ কাজটা বেছে নিতে পারে। কোনো যন্ত্র লাগে না, বিশেষ কোনো বিদ্যাও না। নিদর্শনটা শুধু মনোযোগ চায়, আর সে মনোযোগ ইচ্ছা করে দেওয়া।"
          },
          {
            "en": "The verse also asks what beauty is for. It is easy to treat the stars as a sight, something to photograph and walk past. As-Sa'di's reading makes the adornment a call: the splendour is there so that the person who looks will think about it and reach its Maker. Beauty on this reading is a sign, not an ornament that ends in itself. Whoever looks up tonight and says only how pretty has seen the sky. Whoever lets it lead further has beheld it.",
            "bn": "আয়াতটি আরও জিজ্ঞেস করে, সৌন্দর্য কীসের জন্য। নক্ষত্রকে শুধু দৃশ্য ভাবা সহজ, ছবি তুলে পাশ কাটিয়ে যাওয়ার মতো কিছু। সা'দীর পাঠে এই সাজ একটা ডাক। ঝলমলে রূপটা আছে যাতে দর্শক তা নিয়ে ভাবে আর তার স্রষ্টা পর্যন্ত পৌঁছায়। এ পাঠে সৌন্দর্য এক নিদর্শন, নিজের মধ্যেই শেষ হয়ে যাওয়া অলংকার নয়। আজ রাতে যে উপরে তাকিয়ে শুধু বলল ‘কী সুন্দর’, সে আকাশ দেখেছে। আর যে সৌন্দর্যকে তাকে আরও দূরে নিয়ে যেতে দিল, সে সত্যিই তাকিয়ে দেখেছে।"
          }
        ]
      }
    ]
  },
  "15:19": {
    "sections": [
      {
        "h": {
          "en": "Down From the Adorned Sky",
          "bn": "সাজানো আকাশ থেকে নিচে"
        },
        "p": [
          {
            "en": "The passage opened on people who would not believe even if a gate were opened in the sky for them (15:14 and 15:15). It then turned to the sky they already see: great stars set in it, beauty for those who look, and a guard against every outcast devil (15:16 to 15:18). This verse brings the eye down. Wal-arda madadnaha, wa-alqayna fiha rawasiya, wa-anbatna fiha min kulli shay'in mawzun: and the earth, We spread it out, cast into it firm mountains, and made grow in it of every thing well weighed.",
            "bn": "অংশটি শুরু হয়েছিল এমন লোকদের কথা দিয়ে, যাদের জন্য আকাশে দরজা খুলে দিলেও তারা ঈমান আনবে না (১৫:১৪ ও ১৫:১৫)। তারপর কথা ঘুরে যায় সেই আকাশের দিকে, যা তারা রোজ দেখে। সেখানে গ্রহ-নক্ষত্র বসানো হয়েছে, দর্শকের জন্য সাজানো হয়েছে, আর প্রত্যেক বিতাড়িত শয়তান থেকে তাকে পাহারা দেওয়া হয়েছে (১৫:১৬ থেকে ১৫:১৮)। এ আয়াত চোখ নামিয়ে আনে নিচে। ওয়াল আরদা মাদাদনাহা, ওয়া আলকাইনা ফীহা রাওয়াসিয়া, ওয়া আমবাতনা ফীহা মিন কুল্লি শাইয়িম মাওযূন: আর পৃথিবী, আমি তাকে বিছিয়ে দিয়েছি, তাতে অটল পাহাড় ফেলে দিয়েছি, আর তাতে উদগত করেছি সব রকম সুপরিমিত জিনিস।"
          },
          {
            "en": "Ibn Kathir marks the turn in a single sentence. Allah now mentions His creation of the earth: how He stretched it out, widened it and spread it, what He set in it of firm mountains, valleys, lands and sands, and what He made grow in it of crops and fruits suited to each other. Al-Qurtubi files the verse under favour and under power: this too is among His blessings, and among what shows the perfection of His power.",
            "bn": "ইবন কাসীর এক বাক্যেই মোড়টা ধরিয়ে দেন। এবার আল্লাহ পৃথিবী সৃষ্টির কথা বলছেন। তিনি কীভাবে তাকে প্রসারিত করেছেন, চওড়া করেছেন, বিছিয়ে দিয়েছেন। তাতে কী কী রেখেছেন: অটল পাহাড়, উপত্যকা, জমি আর বালুরাশি। আর তাতে কী উদগত করেছেন: পরস্পরের সঙ্গে মানানসই ফসল আর ফলমূল। কুরতুবী আয়াতটিকে রাখেন নিয়ামত আর কুদরত, দুই শিরোনামেই। তাঁর ভাষায়, এটিও আল্লাহর নিয়ামতের একটি, আর তাঁর পূর্ণ কুদরতের প্রমাণগুলোর একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Made for Every Creature",
          "bn": "সব প্রাণীর জন্য জায়গা"
        },
        "p": [
          {
            "en": "Madadnaha comes from the root m-d-d, to stretch or extend. At-Tabari glosses it with two verbs, dahawnaha fa-basatnaha: We spread it and laid it open. He cites Qatadah, who set the phrase beside another verse: wal-arda ba'da dhalika dahaha, and the earth, after that He spread it (79:30). Qatadah then adds something introduced only as \"it was mentioned to us\": that Umm al-Qura is Makkah, and that from it the earth was spread. He does not say who; nothing here rests on it.",
            "bn": "মাদাদনাহা এসেছে ম-দ-দ ধাতু থেকে, যার অর্থ টেনে লম্বা করা, প্রসারিত করা। তাবারী দুটি ক্রিয়া দিয়ে এর ব্যাখ্যা দেন: দাহাওনাহা ফাবাসাতনাহা, আমি তাকে বিস্তৃত করেছি, তারপর খুলে বিছিয়ে দিয়েছি। তিনি কাতাদার কথা আনেন, যিনি শব্দটিকে আরেক আয়াতের পাশে রেখেছেন: ওয়াল আরদা বা'দা যালিকা দাহাহা, আর এরপর তিনি পৃথিবীকে বিস্তৃত করেছেন (৭৯:৩০)। এরপর কাতাদা একটা কথা যোগ করেন, শুধু 'আমাদের কাছে উল্লেখ করা হয়েছে' বলে। কথাটা হলো, উম্মুল কুরা মানে মক্কা, আর সেখান থেকেই পৃথিবী বিছানো হয়েছে। কে উল্লেখ করেছিলেন, কাতাদা তা বলেন না। এ লেখার কোনো কথা তার উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "Al-Qurtubi relays from Ibn Abbas (RA): We spread it over the face of the water. He too brings 79:30, explaining dahaha as basataha, He spread it, and adds 51:48: and the earth, We laid it out as a bed, and how excellent are those who spread. Al-Baghawi gives the same gloss without a name, then adds, under the words \"it is said\", a figure for the earth's breadth and that it was spread from beneath the Ka'bah. The Muyassar keeps it plain: We spread the earth out wide.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: আমি তাকে পানির উপর বিছিয়ে দিয়েছি। তিনিও ৭৯:৩০ আয়াত আনেন, দাহাহার অর্থ করেন বাসাতাহা, অর্থাৎ বিছিয়ে দিয়েছেন। সঙ্গে জুড়ে দেন ৫১:৪৮ আয়াত: আর পৃথিবী, আমি তাকে বিছানার মতো বিছিয়েছি, আর আমি কত উত্তম বিস্তারকারী। বাগাভী কারও নাম ছাড়াই একই ব্যাখ্যা দেন। তারপর 'বলা হয়' কথাটি জুড়ে পৃথিবীর বিস্তারের একটা মাপ আনেন, আর বলেন যে কাবার নিচ থেকে তা বিছানো হয়েছিল। মুয়াসসার সোজা কথায় বলে: আমি পৃথিবীকে প্রশস্ত করে বিছিয়ে দিয়েছি।"
          },
          {
            "en": "As-Sa'di reads a purpose into the spreading. Allah widened the earth, he says, so that human beings and every kind of animal could stretch out across its regions, reach for its provisions and settle in its corners. The ground was not stretched for its own sake; it was stretched so that there would be room, for us to walk, farm and build, and for creatures we never see and never feed. The next verse, 15:20, takes that second group up by name.",
            "bn": "সা'দী এই বিছিয়ে দেওয়ার মধ্যে একটা উদ্দেশ্য দেখেন। তাঁর ব্যাখ্যায় আল্লাহ পৃথিবীকে এত প্রশস্ত করেছেন, যাতে মানুষ আর সব ধরনের প্রাণী এর আনাচে-কানাচে ছড়িয়ে পড়তে পারে, এর রিযিক হাতের নাগালে পায়, আর এর কোণে কোণে থিতু হতে পারে। মাটিকে বিছানো হয়নি তার নিজের জন্য। বিছানো হয়েছে যাতে জায়গা থাকে। আমাদের হাঁটার, চাষ করার, ঘর তোলার জায়গা। আর সেই প্রাণীদের জায়গাও, যাদের আমরা দেখি না, খাওয়াইও না। পরের আয়াত, ১৫:২০, ঠিক এই দ্বিতীয় দলের কথা তোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Peaks Thrown Down and Held",
          "bn": "ফেলে দেওয়া অটল চূড়া"
        },
        "p": [
          {
            "en": "Wa-alqayna fiha rawasiya: and We cast into it firm ones. The verb alqa is to throw or cast, and the noun rawasi names the mountains by a single quality, that they stand firm. At-Tabari glosses it so: We cast on its back rawasi, meaning mountains that are fixed and firm. Qatadah, in at-Tabari's chain, is briefer still: its rawasi are its mountains. The Muyassar says: mountains that make it firm.",
            "bn": "ওয়া আলকাইনা ফীহা রাওয়াসিয়া: আর আমি তাতে ফেলে দিয়েছি অটল জিনিস। আলকা ক্রিয়ার অর্থ ছুড়ে ফেলা, নিক্ষেপ করা। আর রাওয়াসি শব্দটা পাহাড়কে ডাকে তার একটিমাত্র গুণ দিয়ে: সে অটল, নড়ে না। তাবারী এভাবে ব্যাখ্যা করেন: আমি এর পিঠের উপর রাওয়াসি ফেলে দিয়েছি, অর্থাৎ স্থির, মজবুত পাহাড়। তাঁর সূত্রে কাতাদার কথা আরও সংক্ষিপ্ত: এর রাওয়াসি মানে এর পাহাড়গুলো। মুয়াসসারের ভাষায়: এমন পাহাড়, যা পৃথিবীকে স্থির রাখে।"
          },
          {
            "en": "Why cast them there? Al-Qurtubi answers in one clause: firm mountains, so that it does not move with its people. As-Sa'di: great mountains that guard the earth, by Allah's leave, from swaying, and hold it fast lest it give way. Al-Baghawi puts it as a narrative: the earth was swaying until Allah anchored it with the mountains. The Qur'an names the same purpose at 16:15: and He cast into the earth firm mountains lest it sway with you. And 13:3 joins the two acts of this verse: He spread the earth and set in it firm mountains.",
            "bn": "পাহাড়গুলো সেখানে ফেলা হলো কেন? কুরতুবী এক কথায় জবাব দেন: অটল পাহাড়, যাতে পৃথিবী তার বাসিন্দাদের নিয়ে নড়ে না ওঠে। সা'দী বলেন, বিশাল পাহাড়, যা আল্লাহর হুকুমে পৃথিবীকে দুলে ওঠা থেকে রক্ষা করে আর সরে যাওয়া থেকে আঁকড়ে রাখে। বাগাভী কথাটা বলেন ঘটনার ভঙ্গিতে: পৃথিবী দুলছিল, শেষে আল্লাহ পাহাড় দিয়ে তাকে স্থির করে দিলেন। একই উদ্দেশ্য কুরআন নিজের ভাষায় বলেছে ১৬:১৫ আয়াতে: আর তিনি পৃথিবীতে অটল পাহাড় ফেলে দিয়েছেন, যাতে তা তোমাদের নিয়ে দুলে না ওঠে। আর ১৩:৩ আয়াত এ আয়াতের দুই কাজকে একসঙ্গে বলে: তিনিই পৃথিবীকে বিস্তৃত করেছেন আর তাতে অটল পাহাড় রেখেছেন।"
          },
          {
            "en": "These are the words of the commentators and of the Qur'an, and this article leaves them there. It does not set them against a textbook of geology in either direction, to prove them or to stretch them. The verse offers the mountains as a mercy to people who live on the ground. What feels most fixed to us was put in place, and its steadiness is held, as as-Sa'di says, by Allah's leave.",
            "bn": "এগুলো তাফসীরকারদের কথা আর কুরআনের কথা, এ লেখা এখানেই থামছে। ভূতত্ত্বের কোনো বইয়ের সঙ্গে এগুলো মিলিয়ে প্রমাণ করার চেষ্টা এখানে নেই, টেনে লম্বা করার চেষ্টাও নেই। আয়াতটি পাহাড়কে তুলে ধরে মাটিতে বাস করা মানুষের প্রতি রহমত হিসেবে। আমাদের চোখে যা সবচেয়ে স্থির, তাকেও জায়গামতো বসানো হয়েছে। সা'দীর কথায়, তার স্থিরতা টিকে আছে আল্লাহর হুকুমে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighed Meaning Measured Out",
          "bn": "ওজন মানে মেপে দেওয়া"
        },
        "p": [
          {
            "en": "The verse ends on mawzun, the passive participle of w-z-n, to weigh. At-Tabari's own gloss: of every thing determined, and with a known limit. He adds that the people of interpretation said the same, and lists them. Ibn Abbas (RA), by two separate chains, says: ma'lum, known. Sa'id ibn Jubayr says: known. Qatadah, by two chains, says: known. Ad-Dahhak says: known. The word that weighs, in their hands, becomes the word that knows: every growing thing has an amount, and that amount is known.",
            "bn": "আয়াতটি শেষ হয় মাওযূন শব্দে। এটি ও-য-ন ধাতুর কর্মবাচক রূপ, ধাতুর অর্থ ওজন করা। তাবারীর নিজের ব্যাখ্যা: সব জিনিস থেকে, যা নির্ধারিত আর যার সীমা জানা। তিনি বলেন, তাফসীরকারেরাও একই কথা বলেছেন, তারপর তাঁদের নাম একে একে আনেন। ইবন আব্বাস (রাঃ) দুটি আলাদা সূত্রে বলেন: মা'লূম, অর্থাৎ জানা। সাঈদ ইবন জুবাইর বলেন: জানা। কাতাদা দুই সূত্রে বলেন: জানা। দাহহাক বলেন: জানা। তাঁদের হাতে ওজনের শব্দটা হয়ে ওঠে জানার শব্দ। প্রতিটি উদগত জিনিসের একটা পরিমাণ আছে, আর সে পরিমাণ জানা।"
          },
          {
            "en": "Others say bi-qadar, by measure. Ikrimah says it in three chains. Reports through Isma'il ibn Abi Khalid give it from Abu Salih or Abu Malik, unsure which, and one from Abu Salih alone. Al-Hakam ibn Utaybah, asked about the phrase, answered: of every thing measured out. Mujahid, through Ibn Abi Najih and through Ibn Jurayj, says: measured by a measure. Ibn Kathir condenses the same list and adds al-Hasan ibn Muhammad to it.",
            "bn": "অন্যেরা বলেন বিকাদার, অর্থাৎ পরিমাপ অনুযায়ী। ইকরিমা তিনটি সূত্রে এ কথা বলেন। ইসমাঈল ইবন আবী খালিদের সূত্রে কথাটা এসেছে আবু সালিহ অথবা আবু মালিক থেকে, দুজনের কে, তা নিশ্চিত নয়। আর এক বর্ণনায় এসেছে শুধু আবু সালিহ থেকে। হাকাম ইবন উতাইবাকে শব্দটি নিয়ে জিজ্ঞেস করা হলে তিনি বলেন: সব জিনিস থেকে, যা মেপে ঠিক করা। মুজাহিদ ইবন আবী নাজীহ আর ইবন জুরাইজ, দুই সূত্রেই বলেন: পরিমাপ দিয়ে মাপা। ইবন কাসীর একই তালিকা সংক্ষেপে দেন, আর তাতে হাসান ইবন মুহাম্মাদের নাম যোগ করেন।"
          },
          {
            "en": "Why say weighed when the meaning is measured? Al-Qurtubi gives the reason: because weighing is how the measure of a thing is known. He cites a line of poetry that uses mizan, a scale, in that sense. The word sets every growing thing on a scale held by its Maker. The same thought returns two verses on, in plain words, at 15:21: We send it down only bi qadar ma'lum, in a known measure. The gloss the early commentators gave this word is the word the Qur'an uses there.",
            "bn": "অর্থ যদি পরিমাপ হয়, তবে 'ওজন করা' বলা হলো কেন? কুরতুবী কারণটা বলেন: কারণ ওজন দিয়েই কোনো জিনিসের পরিমাণ জানা যায়। সমর্থনে তিনি কবিতার একটি চরণ আনেন, যেখানে মীযান, অর্থাৎ পাল্লা, এ অর্থেই এসেছে। শব্দটা প্রতিটি উদগত জিনিসকে তুলে দেয় তার স্রষ্টার হাতের পাল্লায়। দুই আয়াত পরে, ১৫:২১ আয়াতে, একই ভাবনা ফিরে আসে সোজা ভাষায়: আমি তা নাযিল করি কেবল বিকাদার মা'লূম, জানা পরিমাপে। আগের যুগের তাফসীরকারেরা এ শব্দের যে ব্যাখ্যা দিয়েছিলেন, কুরআন সেখানে ঠিক সে শব্দটিই ব্যবহার করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gold and Lead in the Hills",
          "bn": "পাহাড়ের বুকে সোনা আর সীসা"
        },
        "p": [
          {
            "en": "At-Tabari records a second reading, introduced as what some used to say. On it, the verse means: We made grow in the mountains of every thing that is weighed, gold, silver, copper, lead and the like. His named source is Ibn Zayd: the things that are weighed. Ibn Kathir relays Ibn Zayd in a homelier form: what the people of the markets weigh. Al-Qurtubi gives the mountain reading, adds tin and even arsenic and kohl, and says its sense is reported from al-Hasan and Ibn Zayd. Al-Baghawi has it too, under the word qila, it is said too.",
            "bn": "তাবারী দ্বিতীয় একটি ব্যাখ্যা আনেন, 'কেউ কেউ বলতেন' বলে। সে অনুযায়ী আয়াতের অর্থ: আমি পাহাড়ে উদগত করেছি এমন সব জিনিস, যা ওজন করা হয়, যেমন সোনা, রুপা, তামা, সীসা ইত্যাদি। তাঁর উল্লেখ করা নামটি ইবন যায়দের: যেসব জিনিস ওজন করা হয়। ইবন কাসীর ইবন যায়দের কথাটা আনেন আরও ঘরোয়া রূপে: বাজারের লোকেরা যা ওজন করে। কুরতুবী পাহাড়ের ব্যাখ্যাটা দেন, তালিকায় যোগ করেন রাং, এমনকি সেঁকোবিষ আর সুরমাও। তিনি বলেন, এ অর্থ হাসান আর ইবন যায়দ থেকে বর্ণিত। বাগাভীও এটা আনেন 'কীলা', অর্থাৎ 'বলা হয়' বলে।"
          },
          {
            "en": "The two readings differ on more than a word. Al-Baghawi notes that on the first, fiha means in the earth; on the second, in the mountains just named before it. At-Tabari settles it for himself: the first of the two sayings is the more correct, because the authoritative body of the people of interpretation agree on it. Al-Qurtubi and al-Baghawi keep both readings on the page, and as-Sa'di, as a later section shows, lists minerals among what the verse means.",
            "bn": "দুই ব্যাখ্যার পার্থক্য শুধু একটা শব্দে নয়। বাগাভী দেখান, প্রথম ব্যাখ্যায় ফীহা মানে পৃথিবীতে। দ্বিতীয় ব্যাখ্যায় এর মানে পাহাড়ে, যার কথা ঠিক আগেই এসেছে। তাবারী নিজের জন্য ফয়সালা করে নেন: দুই মতের মধ্যে প্রথমটিই বেশি সঠিক, কারণ তাফসীরের নির্ভরযোগ্য আলেমরা এর উপর একমত। কুরতুবী আর বাগাভী দুটি ব্যাখ্যাই পাতায় রেখে দেন। আর সা'দী, সামনে যেমন দেখা যাবে, আয়াতের অর্থের মধ্যে খনিজকেও গোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted, Shared Out, Well Ordered",
          "bn": "গোনা, ভাগ করা, গোছানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers further glosses without chains. Qatadah, he reports, said mawzun means maqsum, shared out. Mujahid said ma'dud, counted. These differ from what at-Tabari's chains give for the same two men, known for Qatadah and measured by a measure for Mujahid, and the article reports both without choosing. Al-Qurtubi then cites a usage: kalamun mawzun, weighed speech, meaning speech that is ordered and not scattered. On that sense, he says, the verse means what is weighed of gems, of living creatures and of minerals.",
            "bn": "কুরতুবী সূত্র ছাড়াই আরও কয়েকটি ব্যাখ্যা জড়ো করেন। তাঁর বর্ণনায় কাতাদা বলেছেন, মাওযূন মানে মাকসূম, অর্থাৎ ভাগ করে দেওয়া। মুজাহিদ বলেছেন মা'দূদ, অর্থাৎ গোনা। তাবারীর সূত্রে এই দুজনের কথা ভিন্ন এসেছে: কাতাদার কথা 'জানা', আর মুজাহিদের কথা 'পরিমাপ দিয়ে মাপা'। এ লেখা দুটোই জানিয়ে রাখছে, কোনোটিকে বেছে নিচ্ছে না। এরপর কুরতুবী আরবদের একটি বাকরীতির কথা বলেন: কালামুন মাওযূন, ওজন করা কথা। এর মানে গোছানো কথা, যা ছড়ানো-ছিটানো নয়। তাঁর মতে এ অর্থে আয়াতের উদ্দেশ্য মণিরত্ন, জীবজন্তু আর খনিজের মধ্যে যা ওজন করা হয়।"
          },
          {
            "en": "That raises a question: how can creatures and minerals be said to grow? Al-Qurtubi answers from 3:37, where Allah says of Maryam, wa-anbataha nabatan hasana, He made her grow a good growth. Inbat, he concludes, means bringing into being and producing. He then records two more opinions with qila: that the verse means fruits, which are measured by volume and by weight, and that it means the things for which prices are weighed, because they are of greater worth and wider use than what has no price.",
            "bn": "প্রশ্ন জাগে: জীবজন্তু আর খনিজকে 'উদগত' বলা যায় কীভাবে? কুরতুবী জবাব দেন ৩:৩৭ আয়াত থেকে। সেখানে আল্লাহ মারইয়াম সম্পর্কে বলেছেন, ওয়া আমবাতাহা নাবাতান হাসানা, তিনি তাকে উত্তমভাবে বেড়ে তুললেন। তাই কুরতুবীর সিদ্ধান্ত, ইমবাত মানে অস্তিত্বে আনা, সৃষ্টি করা। এরপর তিনি 'কীলা' বলে আরও দুটি মত আনেন। একটি হলো, আয়াতের উদ্দেশ্য ফলমূল, যা পাত্রে মাপা হয় আর পাল্লায় ওজন করা হয়। অন্যটি হলো, যেসব জিনিসের দাম ওজন করে দেওয়া হয়, কারণ যার দাম নেই তার চেয়ে এগুলোর মর্যাদা বড় আর উপকার ব্যাপক।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Glut Nor Want",
          "bn": "অঢেলও নয়, অভাবও নয়"
        },
        "p": [
          {
            "en": "As-Sa'di reads mawzun through value. The weighed thing is the useful thing, of real worth, which people and lands cannot do without: date palms and vines, every kind of tree and plant, and minerals. The Muyassar ties it to need as well: all kinds of plants, measured and known, of what the servants require. On these readings the weight in the word is also a weight of meaning: what grows is not only counted, it matters.",
            "bn": "সা'দী মাওযূনকে পড়েন মূল্যের দিক থেকে। তাঁর মতে ওজন করা জিনিস মানে উপকারী জিনিস, যার সত্যিকারের মূল্য আছে, যা ছাড়া মানুষ আর জনপদ চলতে পারে না: খেজুরগাছ, আঙুর, নানা জাতের গাছ, নানা রকম উদ্ভিদ, আর খনিজ। মুয়াসসারও একে প্রয়োজনের সঙ্গে জুড়ে দেয়: সব ধরনের উদ্ভিদ, মাপা আর জানা, বান্দাদের যা দরকার। এই ব্যাখ্যাগুলোয় শব্দটার ওজন অর্থেরও ওজন। যা জন্মায়, তা শুধু গোনা নয়, তার দামও আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an develops two senses. In the first, Allah made what grows grow in a set measure: not so little that life would be hard, and not so much that it would bring hardship of another kind. If grain and fruit came in endless excess, the surplus would spoil and pile up. Allah could have given such plenty, the commentary says, but it could have turned into a punishment, so He gave them in measure, that their worth stays recognised and they are not left to waste.",
            "bn": "মাআরিফুল কুরআন দুটি অর্থ খুলে বলে। প্রথম অর্থে আল্লাহ যা কিছু জন্মান, নির্দিষ্ট পরিমাপে জন্মান। এত কম নয় যে জীবন কঠিন হয়ে পড়ে, আবার এত বেশিও নয় যে অন্য রকমের কষ্ট নেমে আসে। শস্য আর ফল যদি সীমাহীন বাড়তি হয়ে আসত, বাড়তিটা পচে যেত, আর স্তূপ হয়ে জমে উঠত। ভাষ্যটি বলে, এমন প্রাচুর্য দেওয়া আল্লাহর ক্ষমতার বাইরে ছিল না। কিন্তু তা মানুষের জন্য শাস্তি হয়ে উঠতে পারত। তাই তিনি মেপে দিয়েছেন, যাতে এগুলোর কদর মানুষের মনে জেগে থাকে, আর কিছুই অপচয়ে নষ্ট না হয়।"
          },
          {
            "en": "In the second sense, everything that grows was made in proportion, suited to itself, and that proportion gives it its beauty. Trees differ in trunk, branch, leaf, flower and fruit, in size, shape, colour and taste, and yet what the eye meets is a happy balance that everyone enjoys. A full grasp of the wisdom behind it, Ma'arif adds, is beyond any human being. No tafsir fetched for this verse attaches a hadith to it; the report from al-Bukhari in Ibn Kathir's passage belongs to the guarded sky of 15:17 and 15:18.",
            "bn": "দ্বিতীয় অর্থে, যা কিছু জন্মায় তার প্রতিটিকে বানানো হয়েছে মাপমতো, নিজের সঙ্গে মানানসই করে, আর সেই মাপই তাকে সৌন্দর্য দেয়। গাছে গাছে কাণ্ড, ডাল, পাতা, ফুল আর ফল আলাদা। আকার, গড়ন, রং আর স্বাদও আলাদা। তবু চোখে যা ধরা পড়ে তা এক মনোরম ভারসাম্য, যা সবাই উপভোগ করে। মাআরিফ যোগ করে, এর পেছনের পুরো প্রজ্ঞা বোঝা কোনো মানুষের সাধ্য নয়। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের এ অংশে বুখারীর যে বর্ণনা আছে, তা ১৫:১৭ ও ১৫:১৮ আয়াতের পাহারা দেওয়া আকাশ প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living on a Weighed Portion",
          "bn": "মেপে দেওয়া ভাগে জীবন"
        },
        "p": [
          {
            "en": "The verse was spoken into a passage about people who demanded a sign from the sky. It answers by pointing at the ground under their feet. The two verses that follow carry the thought on: means of living placed in the earth for us and for those we do not provide for (15:20), and treasuries of every thing kept with Allah, sent down only in a known measure (15:21). The measure is not only in the field. It reaches the table.",
            "bn": "আয়াতটি এসেছে এমন এক প্রসঙ্গে, যেখানে লোকেরা আকাশ থেকে নিদর্শন দাবি করছিল। জবাবে আয়াতটি আঙুল তোলে তাদের পায়ের নিচের মাটির দিকে। পরের দুই আয়াত ভাবনাটাকে আরও এগিয়ে নেয়। পৃথিবীতে জীবনের উপকরণ রাখা হয়েছে আমাদের জন্য, আর তাদের জন্যও যাদের রিযিক আমরা দিই না (১৫:২০)। আর সব জিনিসের ভান্ডার আল্লাহর কাছে, তিনি তা নাযিল করেন কেবল জানা পরিমাপে (১৫:২১)। মাপটা শুধু খেতের মধ্যে আটকে নেই। তা পৌঁছে যায় খাবারের থালা পর্যন্ত।"
          },
          {
            "en": "If every thing that grows was weighed, then my portion was weighed too. That can cure two opposite faults. One is grasping, which treats the earth as a store without a floor and takes from it as if nothing were counted. The other is resentment, which reads a smaller share as neglect. Ma'arif's warning about waste belongs here as well: what was given in measure is meant to be valued, not left to rot.",
            "bn": "যা কিছু জন্মায় তার সবই যদি মেপে দেওয়া হয়ে থাকে, তবে আমার ভাগটাও মেপেই দেওয়া হয়েছে। এ উপলব্ধি পরস্পরবিরোধী দুটি রোগ সারাতে পারে। একটি লোভ। সে পৃথিবীকে ভাবে তলাহীন গুদাম, আর এমনভাবে নেয় যেন কোনো কিছুরই হিসাব নেই। অন্যটি অভিমান। সে কম ভাগ পেলে ধরে নেয়, তাকে অবহেলা করা হয়েছে। অপচয় নিয়ে মাআরিফের সতর্কবাণীও এখানেই খাটে। যা মেপে দেওয়া হয়েছে, তার কদর করাই উদ্দেশ্য, পচতে ফেলে রাখা নয়।"
          },
          {
            "en": "There is also a quieter lesson in the order of the verse: spread, then steadied, then made to grow. Room comes first, then stability, then provision, each prepared before anyone arrived to need it. The ground, its steadiness and the food on a plain plate were all measured for someone. The fitting reply to a measured gift is thanks in measure too: taking one's share, sharing the rest, and wasting none of it.",
            "bn": "আয়াতের ক্রমের মধ্যেও একটা নীরব শিক্ষা আছে: প্রথমে বিছানো, তারপর স্থির করা, তারপর উদগত করা। আগে জায়গা, তারপর স্থিরতা, তারপর রিযিক। প্রয়োজন নিয়ে কেউ আসার আগেই প্রতিটি প্রস্তুত করে রাখা হয়েছিল। মাটি, তার স্থিরতা, আর সাদামাটা থালার খাবারটুকু, সবই কারও জন্য মেপে রাখা হয়েছিল। মেপে দেওয়া উপহারের যোগ্য জবাব শুকরিয়া, আর সেটাও মাপমতো: নিজের ভাগটুকু নেওয়া, বাকিটা ভাগ করে দেওয়া, আর কিছুই নষ্ট না করা।"
          }
        ]
      }
    ]
  },
  "15:20": {
    "sections": [
      {
        "h": {
          "en": "From Measured Growth to You",
          "bn": "মাপা ফসল থেকে মানুষের দিকে"
        },
        "p": [
          {
            "en": "Wa-ja'alna lakum fiha ma'ayisha wa-man lastum lahu bi-raziqin: and We have made for you therein means of living, and those for whom you are not providers. In Arabic it is eight words. It sits in a run of verses in Surat al-Hijr that answer people who wanted a sign from the sky. The passage first points upward, to the great stars of the sky and its guarding, then down to the earth, spread out, steadied with mountains and grown with every weighed thing (15:19).",
            "bn": "ওয়া জাআলনা লাকুম ফীহা মাআয়িশা ওয়া মান লাসতুম লাহু বিরাযিকীন: আর তাতে তোমাদের জন্য জীবন ধারণের উপকরণ রেখেছি, আর তাদেরও, যাদের রিযিকদাতা তোমরা নও। আরবিতে মোট আটটি শব্দ। সূরা হিজরের এই অংশের আয়াতগুলো জবাব দিচ্ছে সেই লোকদের, যারা আকাশ থেকে নিদর্শন চেয়েছিল। আলোচনা প্রথমে চোখ তোলে উপরের দিকে, আকাশের বড় বড় নক্ষত্র আর তার পাহারার দিকে। তারপর নামে জমিনে: বিছিয়ে দেওয়া পৃথিবী, পাহাড় দিয়ে স্থির করা, আর তাতে মাপমতো উদগত সবকিছু (১৫:১৯)।"
          },
          {
            "en": "This verse takes the next step. Having described the earth itself, it turns to who lives from it, and it names two groups. The first is the people addressed, you, given ma'ayish in the earth. The second is described only by what the addressees are not: those you do not provide for. The verse after it widens the frame again: there is nothing whose treasuries are not with Allah, and He sends it down only in a known measure (15:21). The earth is the place; the stores are His.",
            "bn": "এ আয়াত আরেক ধাপ এগোয়। পৃথিবীর বর্ণনা শেষ, এবার কথা তাদের নিয়ে যারা পৃথিবী থেকে জীবন পায়। আয়াত দুটি দলের কথা বলে। প্রথম দল সম্বোধিত মানুষেরা, যাদের জন্য জমিনে মাআয়িশ রাখা হয়েছে। দ্বিতীয় দলের পরিচয় শুধু এতটুকু যে সম্বোধিতরা তাদের রিযিকদাতা নয়। পরের আয়াত আবার দৃষ্টি প্রসারিত করে: এমন কিছু নেই যার ভান্ডার আল্লাহর কাছে নেই, আর তিনি তা নামান কেবল নির্দিষ্ট পরিমাণে (১৫:২১)। জমিন হলো জায়গা, ভান্ডার তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Food, Drink or Clothing",
          "bn": "খাবার, পানীয় না পোশাক"
        },
        "p": [
          {
            "en": "Ma'ayish is the plural of ma'isha, that by which one lives; at-Tabari and al-Baghawi both open with that plain note. Al-Qurtubi gives the first content: al-mata'im wal-masharib allati ya'ishuna biha, the foods and drinks by which they live. He adds that the singular is ma'isha with a quiescent ya, that its underlying pattern is maf'ila, refers the reader back to his discussion in al-A'raf, and quotes a line by the poet Jarir in which the word appears.",
            "bn": "মাআয়িশ হলো মাঈশার বহুবচন, অর্থাৎ যা দিয়ে মানুষ বাঁচে। তাবারী ও বাগাভী দুজনেই এই সাদামাটা কথা দিয়ে শুরু করেন। কুরতুবী প্রথম যে অর্থ দেন তা হলো আল-মাতাইম ওয়াল-মাশারিব, অর্থাৎ যে খাবার ও পানীয় দিয়ে মানুষ জীবন ধারণ করে। তিনি আরও বলেন, একবচন মাঈশা, ইয়া সাকিন সহ, আর মূল গঠন মাফআলা। এ নিয়ে সূরা আরাফে আগেই আলোচনা হয়েছে বলে পাঠককে সেখানে ফেরান, আর কবি জারীরের একটি পঙক্তি উদ্ধৃত করেন, যেখানে শব্দটি এসেছে।"
          },
          {
            "en": "Al-Qurtubi then records a second view, introduced with 'it is said': that ma'ayish means clothing, and he names al-Hasan as its source. Al-Baghawi joins the two, again under 'it is said': foods, drinks and clothing, which is what a human being lives by in this world. So the list in these readings is the immediate means of survival, what goes into the mouth and what goes onto the body. The word itself does not confine it to these, and the next readings push it wider.",
            "bn": "এরপর কুরতুবী 'বলা হয়' বলে দ্বিতীয় একটি মত আনেন: মাআয়িশ মানে পোশাক। এ মতের উৎস হিসেবে তিনি হাসানের নাম বলেন। বাগাভী দুটিকে এক করেন, তিনিও 'বলা হয়' বলে: খাবার, পানীয় আর পোশাক, দুনিয়াতে মানুষ যা দিয়ে বেঁচে থাকে। এসব ব্যাখ্যায় তালিকাটা তাই বেঁচে থাকার একেবারে প্রথম প্রয়োজন: যা মুখে যায় আর যা গায়ে ওঠে। তবে শব্দটি নিজে এর মধ্যে আটকে থাকে না। পরের ব্যাখ্যাগুলো একে আরও ছড়িয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Living Worked Out Over Years",
          "bn": "সারা জীবনের উপার্জন"
        },
        "p": [
          {
            "en": "A third reading in al-Qurtubi moves from things to activity. Ma'ayish, on this view, is at-tasarruf fi asbab ar-rizq muddat al-hayat: going about in the means of provision for the length of a lifetime. Al-Qurtubi cites al-Mawardi's judgement that this is the apparent meaning, az-zahir. The livelihood is then not only the bread but the work that brings it: the trade, the craft, the field, the herd, and the whole span of years in which a person earns.",
            "bn": "কুরতুবীর কাছে তৃতীয় আরেকটি ব্যাখ্যা আছে, যা জিনিস থেকে সরে কাজের দিকে যায়। এই মতে মাআয়িশ হলো সারা জীবন ধরে রিযিকের উপায়-উপকরণে চলাফেরা ও লেনদেন করা। কুরতুবী মাওয়ারদীর মত উদ্ধৃত করেন যে এটাই আয়াতের বাহ্যিক অর্থ, আয-যাহির। তাহলে জীবিকা শুধু রুটি নয়, রুটি যে কাজে আসে সেটাও: ব্যবসা, হাতের কাজ, খেত, পশুর পাল, আর উপার্জনে কাটানো জীবনের পুরো সময়টা।"
          },
          {
            "en": "Ibn Kathir reads it the same way in his own words: Allah mentions that He set them about in the earth in kinds of means and livelihoods. He then names the purpose as a reminder of favour: Allah is reminding them of the ways of earning He made easy for them. As-Sa'di lists the content plainly as tillage, livestock, and kinds of earnings and trades. The Muyassar gives nearly the same list, the crops, the herds and kinds of earnings, and adds 'and other things'.",
            "bn": "ইবন কাসীরও নিজের ভাষায় একই কথা বলেন: আল্লাহ জানাচ্ছেন, তিনি মানুষকে পৃথিবীতে নানা উপায় ও জীবিকার পথে চালিত করেছেন। এর উদ্দেশ্যও তিনি বলে দেন: আল্লাহ তাদের সেই উপার্জনের পথগুলোর কথা মনে করিয়ে দিয়ে অনুগ্রহের কথা জানাচ্ছেন, যা তিনি সহজ করে দিয়েছেন। সা'দী সোজাসুজি তালিকা দেন: চাষাবাদ, গবাদি পশু, আর নানা রকম উপার্জন ও পেশা। মুয়াসসারের তালিকাও প্রায় একই, ফসল, পশুপাল আর নানা রকম উপার্জন, সঙ্গে যোগ করে 'ও অন্যান্য'।"
          },
          {
            "en": "These are differences of emphasis, and nothing in the fetched texts sets one against another. Al-Qurtubi and al-Baghawi keep food, drink and clothing before the eye. Al-Mawardi, as al-Qurtubi relays him, together with Ibn Kathir, as-Sa'di and the Muyassar, keep the work of a lifetime. The verse uses one plural and lets it hold all of these, and the article leaves them side by side. A reader can give thanks for the bread and for the work that earned it.",
            "bn": "এগুলো জোর দেওয়ার পার্থক্য। হাতের তাফসীরগুলোর কোনোটি অন্যটির বিরুদ্ধে দাঁড়ায় না। কুরতুবী ও বাগাভী খাবার, পানীয় আর পোশাককে সামনে রাখেন। কুরতুবীর বর্ণনায় মাওয়ারদী, আর সঙ্গে ইবন কাসীর, সা'দী ও মুয়াসসার, সামনে রাখেন জীবনভর উপার্জনের কাজকে। আয়াত একটিমাত্র বহুবচন ব্যবহার করে আর তাতে সবকটিকেই ধরে রাখে। আমরাও মতগুলো পাশাপাশি রেখে দিচ্ছি। পাঠক রুটির জন্যও শোকর করতে পারেন, যে কাজে রুটি এল তার জন্যও।"
          }
        ]
      },
      {
        "h": {
          "en": "Those You Do Not Feed",
          "bn": "যাদের খাবার আপনি জোগান না"
        },
        "p": [
          {
            "en": "The second half is where the commentators genuinely differ. Wa-man lastum lahu bi-raziqin: and those for whom you are not providers. Who are they? At-Tabari opens by saying that the people of interpretation differed over it. The first view he records, through several chains, is Mujahid's: ad-dawabb wal-an'am, the riding beasts and the cattle. Ibn Kathir quotes the same words from Mujahid, and al-Qurtubi relays them too, naming Mujahid as their source.",
            "bn": "আয়াতের দ্বিতীয় অংশে এসে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ দেখা দেয়। ওয়া মান লাসতুম লাহু বিরাযিকীন: আর তাদেরও, যাদের রিযিকদাতা তোমরা নও। এরা কারা? তাবারী শুরুতেই জানান, ব্যাখ্যাকারেরা এ নিয়ে ভিন্নমত পোষণ করেছেন। প্রথম যে মত তিনি কয়েকটি সনদে আনেন তা মুজাহিদের: আদ-দাওয়াব্ব ওয়াল-আনআম, বাহনের পশু আর গবাদি পশু। ইবন কাসীর মুজাহিদ থেকে হুবহু এই কথাই উদ্ধৃত করেন, আর কুরতুবীও মুজাহিদের নাম নিয়ে তা বর্ণনা করেন।"
          },
          {
            "en": "A second view narrows the group. At-Tabari records from Mansur, through Shu'ba, a one-word answer, al-wahsh, the wild animals, and files it under those who said the wild animals specifically. Al-Qurtubi relays the same word from Mansur. These are the creatures nobody pens, herds or feeds at all, and yet they live on the same earth and find their food in it. On this view the verse points past the farm to the open country.",
            "bn": "দ্বিতীয় মত দলটিকে ছোট করে আনে। তাবারী শু'বার সূত্রে মানসূর থেকে এক শব্দের একটি জবাব বর্ণনা করেন: আল-ওয়াহশ, অর্থাৎ বন্য প্রাণী। এ মতকে তিনি রাখেন তাদের দলে, যারা বলেছেন, এখানে বিশেষভাবে বন্য প্রাণীই উদ্দেশ্য। কুরতুবীও মানসূর থেকে একই শব্দ বর্ণনা করেন। এরা এমন প্রাণী, যাদের কেউ খোঁয়াড়ে রাখে না, চরায় না, খাওয়ায়ও না। তবু এরা একই পৃথিবীতে বাঁচে, সেখান থেকেই খাবার খুঁজে নেয়। এই মতে আয়াত খামার পেরিয়ে খোলা প্রান্তরের দিকে ইশারা করে।"
          },
          {
            "en": "Al-Qurtubi also records from Mujahid a different list: slaves and children, those of whom Allah said, We provide for them and for you, the words of 17:31. On this reading the verse reaches into the household, the people who depend on a man for their food, and tells him that he is not their real provider. The Muyassar's paraphrase combines the human and the animal: offspring, servants and beasts that you benefit from, whose provision is not on you.",
            "bn": "কুরতুবী মুজাহিদ থেকে আরেকটি তালিকাও বর্ণনা করেন: দাস ও সন্তান, যাদের সম্পর্কে আল্লাহ বলেছেন, আমিই তাদের রিযিক দিই এবং তোমাদেরও, এ হলো ১৭:৩১ আয়াতের কথা। এই ব্যাখ্যায় আয়াত পৌঁছে যায় ঘরের ভেতরে, সেই মানুষগুলোর কাছে যারা খাবারের জন্য গৃহকর্তার উপর নির্ভর করে। আয়াত তাকে জানিয়ে দেয়, আসল রিযিকদাতা সে নয়। মুয়াসসার তার ব্যাখ্যায় মানুষ ও পশু দুটোকেই একসঙ্গে আনে: সন্তান, খাদেম আর পশু, যাদের থেকে তোমরা উপকার পাও, অথচ তাদের রিযিকের দায় তোমাদের উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Pronoun for a Mixed Household",
          "bn": "মিশ্র ঘরের জন্য এক সর্বনাম"
        },
        "p": [
          {
            "en": "At-Tabari states his own preference: the most correct and best reading is slaves, bondwomen, beasts and cattle together. His reason lies in the Arabic. Man is normally used for beings who reason; ma is the usual word for animals and things. The Arabs, he says, use man when they speak of animals together with human beings, so one man can cover both. Ibn Kathir quotes Ibn Jarir's list and builds on it, and as-Sa'di's gloss names the same kinds: slaves, bondwomen and cattle.",
            "bn": "তাবারী নিজের পছন্দও জানান: সবচেয়ে সঠিক ও উত্তম ব্যাখ্যা হলো দাস, দাসী, বাহনের পশু ও গবাদি পশু, সবাই একসঙ্গে। এর কারণ আরবি ভাষার রীতি। 'মান' সাধারণত বুদ্ধিসম্পন্ন সত্তার জন্য বসে, আর পশু বা বস্তুর জন্য সাধারণ শব্দ 'মা'। তাবারী বলেন, আরবরা যখন মানুষের সঙ্গে মিলিয়ে পশুর কথা বলে, তখন 'মান' ব্যবহার করে, ফলে এক 'মান'-এর ভেতরে দুটোই আসে। ইবন কাসীর ইবন জারীরের (তাবারী) এই তালিকা উদ্ধৃত করে তার উপরই ব্যাখ্যা দাঁড় করান। সা'দীর ব্যাখ্যাতেও একই শ্রেণিগুলো: দাস, দাসী আর গবাদি পশু।"
          },
          {
            "en": "Al-Qurtubi states the principle behind this in general form: when those who reason and those who do not are gathered together, the ones who reason prevail in the wording. So man can take in slaves and beasts when they come together. Where these commentators list slaves and bondwomen, they are describing the households of their own age, in which such people ate from the master's provision. It is their gloss for their time, and it is reported here as theirs.",
            "bn": "কুরতুবী এর পেছনের নিয়মটি সাধারণভাবে বলে দেন: বুদ্ধিসম্পন্ন আর বুদ্ধিহীন একসঙ্গে এলে শব্দ বাছাইয়ে বুদ্ধিসম্পন্নরাই প্রাধান্য পায়। তাই দাস আর পশু একসঙ্গে থাকলে 'মান' দুটোকেই ধরতে পারে। এই তাফসীরকারেরা যেখানে দাস-দাসীর কথা বলেন, সেখানে তাঁরা নিজেদের যুগের ঘরসংসারের ছবি আঁকছেন, যেখানে এমন মানুষেরা গৃহকর্তার রিযিক থেকে খেত। এটা তাঁদের যুগের জন্য তাঁদের ব্যাখ্যা, আর এখানে তা তাঁদের কথা হিসেবেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Joined to Which Word?",
          "bn": "কোন শব্দের সঙ্গে জোড়া"
        },
        "p": [
          {
            "en": "A small grammatical question sits under these readings: what is man attached to? On at-Tabari's reading it is accusative, joined to ma'ayish: We made for you in it livelihoods, and We made for you in it those you do not provide for. Al-Qurtubi says that Mujahid and others gave this sense. On another reading man is genitive, joined to the 'you' in lakum: We made livelihoods in it for you and for those you do not provide for.",
            "bn": "এসব ব্যাখ্যার নিচে ব্যাকরণের ছোট একটি প্রশ্ন আছে: 'মান' কোন শব্দের সঙ্গে যুক্ত? তাবারীর ব্যাখ্যায় এটি যবরযুক্ত, মাআয়িশের সঙ্গে জোড়া। তখন অর্থ দাঁড়ায়: তাতে তোমাদের জন্য জীবিকা রেখেছি, আর তাতে তোমাদের জন্য তাদেরও রেখেছি যাদের রিযিকদাতা তোমরা নও। কুরতুবী বলেন, মুজাহিদ ও অন্যরা এই অর্থই দিয়েছেন। আরেক ব্যাখ্যায় 'মান' যেরযুক্ত, লাকুম শব্দের 'তোমাদের'-এর সঙ্গে জোড়া। তখন অর্থ: তাতে জীবিকা রেখেছি তোমাদের জন্য, আর তাদের জন্যও যাদের রিযিকদাতা তোমরা নও।"
          },
          {
            "en": "At-Tabari thinks Mansur's 'wild animals' was meant in this second way, and on that view man stands for ma, which he says is rare in Arab speech. He calls the construction possible but far-fetched: the Arabs hardly join a noun to a pronoun in the genitive without repeating the preposition, except when a poet is forced to. Al-Qurtubi says the Basran grammarians find it ugly for the same reason and allow it only in poetry.",
            "bn": "তাবারীর ধারণা, মানসূর 'বন্য প্রাণী' বলে এই দ্বিতীয় অর্থই বুঝিয়েছেন। সে ক্ষেত্রে 'মান' দাঁড়ায় 'মা'-এর জায়গায়, আর তাবারী বলেন, আরবদের কথায় এমনটা কম। গঠনটি সম্ভব, তবে তাঁর মতে দূরবর্তী। কারণ যেরযুক্ত সর্বনামের সঙ্গে কোনো বিশেষ্য জুড়তে আরবরা সাধারণত অব্যয়টি আবার বসায়। না বসালে তা প্রায় দেখা যায় না, কেবল কবিতায় ছন্দের দায়ে আসে। কুরতুবী বলেন, একই কারণে বসরার ব্যাকরণবিদেরা এ গঠনকে অসুন্দর মনে করেন এবং কেবল কবিতায় তা অনুমোদন করেন।"
          },
          {
            "en": "Al-Baghawi lists the options without ranking them: man meaning ma, as in 24:45, 'and of them are some that crawl on their bellies'; man kept in its usual sense, because owned people are meant along with the beasts; or the genitive, joined to lakum. For the reader the meaning shifts little. Either these creatures were placed in the earth for you, or the livelihoods were placed for them as well. On every option their provision is not yours.",
            "bn": "বাগাভী বিকল্পগুলো ক্রম না করে পাশাপাশি রাখেন। এক, 'মান' এখানে 'মা'-এর অর্থে, যেমন ২৪:৪৫ আয়াতে: তাদের কেউ পেটে ভর দিয়ে চলে। দুই, 'মান' তার স্বাভাবিক অর্থেই আছে, কারণ পশুর সঙ্গে মালিকানাধীন মানুষও উদ্দেশ্য। তিন, যেরযুক্ত, লাকুমের সঙ্গে জোড়া। পাঠকের জন্য অর্থে তেমন ফারাক হয় না। হয় এই প্রাণীগুলোকে পৃথিবীতে রাখা হয়েছে আপনার জন্য, নয়তো জীবিকা রাখা হয়েছে তাদের জন্যও। যে বিকল্পই নিন, তাদের রিযিক আপনার দায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Provision Kept by Its Giver",
          "bn": "রিযিকের দায় দাতার হাতে"
        },
        "p": [
          {
            "en": "Under all these readings the commentators agree on one point, and they put it in nearly the same words. Ibn Kathir: their provision is on their Creator, not on them, so to them belongs the benefit and the provision is on Allah. As-Sa'di: Allah granted them to you and took upon Himself their provision. Al-Baghawi: We made them for you and spared you their provision. The Muyassar: it is on Allah, Lord of the worlds, out of His favour and generosity.",
            "bn": "এত মতের ভেতরেও একটি জায়গায় তাফসীরকারেরা একমত, আর প্রায় একই ভাষায় তা বলেন। ইবন কাসীর: তাদের রিযিক তাদের স্রষ্টার দায়িত্বে, মানুষের উপর নয়, ফলে উপকার মানুষের আর রিযিকের দায় আল্লাহর। সা'দী: আল্লাহ এদের তোমাদের হাতে দিয়েছেন, আর তাদের রিযিকের ভার নিজে নিয়েছেন। বাগাভী: এদের তোমাদের জন্য বানিয়েছি, আর তাদের রিযিকের ঝামেলা থেকে তোমাদের মুক্ত রেখেছি। মুয়াসসার: তা আল্লাহর দায়িত্বে, যিনি জগৎসমূহের রব, তাঁর অনুগ্রহ ও বদান্যতা থেকে।"
          },
          {
            "en": "That is the verse's quiet correction. A herder feeds his flock, a father feeds his children, an employer pays a wage, and each can come to think that the lives in his care stand on him. The verse does not deny the work. It denies that the provision belongs to whoever hands it over. The beast you ride was given to you, and its fodder was given to it. The next verse names the source outright: the treasuries of every thing are with Allah (15:21).",
            "bn": "এখানেই আয়াতের নীরব সংশোধন। রাখাল তার পাল চরায়, বাবা সন্তানকে খাওয়ান, মালিক মজুরি দেন। প্রত্যেকেই ভাবতে শুরু করতে পারেন, তাঁর তত্ত্বাবধানে থাকা জীবনগুলো তাঁর উপরই দাঁড়িয়ে আছে। আয়াত পরিশ্রমকে অস্বীকার করে না। অস্বীকার করে এই ধারণাকে যে, রিযিক তার, যার হাত দিয়ে তা পৌঁছায়। যে পশুতে আপনি চড়েন, তাকে আপনাকে দেওয়া হয়েছে, আর তার ঘাস তাকে দেওয়া হয়েছে। পরের আয়াত উৎসটা সরাসরি বলে দেয়: সবকিছুর ভান্ডার আল্লাহর কাছে (১৫:২১)।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, and none of them gives an occasion of revelation. What carries the meaning is the verse's own wording, set between the weighed growth of 15:19 and the treasuries of 15:21, and read through the commentators named above. That placing matters: the verse is not a stray remark about animals but one link in an argument from the earth to the One who stocks it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। অর্থ বহন করে আয়াতের নিজের শব্দ, যা বসেছে ১৫:১৯ আয়াতের মাপা ফসল আর ১৫:২১ আয়াতের ভান্ডারের মাঝখানে, আর ওপরে যাঁদের নাম এল সেই তাফসীরকারদের ব্যাখ্যা। এই অবস্থানটা গুরুত্বপূর্ণ। আয়াতটি পশুপাখি নিয়ে বিচ্ছিন্ন কোনো মন্তব্য নয়। এটি এক যুক্তির একটি কড়া, যা পৃথিবী থেকে শুরু হয়ে পৌঁছায় সেই সত্তার কাছে, যিনি পৃথিবী ভরে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand It Passes Through",
          "bn": "যে হাত দিয়ে রিযিক পৌঁছায়"
        },
        "p": [
          {
            "en": "Ja'alna, We made, governs both halves of the verse. My livelihood was placed in the earth before I reached for it, and on al-Mawardi's reading the work I do to earn it is itself among the ma'ayish. That takes some of the pride out of earning. It also takes some of the fear out of it: if the means were placed, they were placed by Him who knows the measure, and my part is to go out and work in them honestly.",
            "bn": "জাআলনা, আমি রেখেছি, এই ক্রিয়াই আয়াতের দুই অংশকে ধরে রেখেছে। আমি হাত বাড়ানোর আগেই আমার জীবিকা পৃথিবীতে রাখা ছিল। আর মাওয়ারদীর ব্যাখ্যা ধরলে উপার্জনের জন্য যে কাজ করি, সেটাও মাআয়িশেরই অংশ। এতে উপার্জনের অহংকার কিছুটা কমে। ভয়ও কিছুটা কমে। উপকরণগুলো যদি রাখা হয়ে থাকে, তবে রেখেছেন এমন এক সত্তা যিনি পরিমাণ জানেন। আমার কাজ শুধু বেরিয়ে পড়া আর সততার সঙ্গে সেখানে খেটে যাওয়া।"
          },
          {
            "en": "The second half speaks to anyone who feeds others. The child at my table, the worker on my wage, the animal in my yard: in some reading or other the commentators count each of them among those I do not provide for. I am the hand their provision passes through, not its source. That should make me gentler with them, since I am passing on what was given for them, and less anxious, since their lives do not rest on my strength.",
            "bn": "আয়াতের দ্বিতীয় অংশ কথা বলে তাদের সঙ্গে, যারা অন্যকে খাওয়ায়। আমার দস্তরখানের সন্তান, আমার মজুরিতে চলা কর্মচারী, আমার উঠোনের পশু: কোনো না কোনো ব্যাখ্যায় তাফসীরকারেরা এদের প্রত্যেককে গণ্য করেছেন তাদের মধ্যে, যাদের রিযিকদাতা আমি নই। আমি সেই হাত, যার ভেতর দিয়ে তাদের রিযিক যায়, রিযিকের উৎস নই। এ কথা আমাকে তাদের প্রতি নরম করা উচিত, কারণ তাদের জন্য যা দেওয়া হয়েছে আমি শুধু তা পৌঁছে দিচ্ছি। দুশ্চিন্তাও কমা উচিত, কারণ তাদের জীবন আমার শক্তির উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "It should also make me thankful for the creatures I barely notice. The wild animals of Mansur's reading live on the same earth, fed without any of us. The verse asks the reader to look at the whole table: what feeds me, whom I feed, and who feeds us all. The fitting reply is the one these verses keep pointing to: to see the earth as laid out by Allah, and to take one's living from it with thanks.",
            "bn": "যেসব প্রাণীকে আমি প্রায় খেয়ালই করি না, তাদের জন্যও শোকর জাগা উচিত। মানসূরের ব্যাখ্যার বন্য প্রাণীরা এই একই পৃথিবীতে বাঁচে, আমাদের কারও হাত ছাড়াই তারা খাবার পায়। আয়াত পাঠককে পুরো দস্তরখানের দিকে তাকাতে বলে: কী আমাকে খাওয়ায়, আমি কাকে খাওয়াই, আর আমাদের সবাইকে খাওয়ান কে। এ আয়াতগুলো বারবার যে জবাবের দিকে ইশারা করে, সেটাই যথাযথ জবাব: পৃথিবীকে আল্লাহর বিছিয়ে দেওয়া হিসেবে দেখা, আর শোকরের সঙ্গে সেখান থেকে নিজের রুজি নেওয়া।"
          }
        ]
      }
    ]
  },
  "15:22": {
    "sections": [
      {
        "h": {
          "en": "The Rule Shown in Water",
          "bn": "পানির ভেতরে দেখানো নিয়ম"
        },
        "p": [
          {
            "en": "Wa-arsalna al-riyaha lawaqiha: and We sent the winds lawaqih. The verse sits inside a run of signs that begins with the sky of 15:16 and comes down to the earth of 15:19 and 15:20, spread out, pinned with mountains and made to hold a living for people and for creatures they do not feed. Then 15:21 states the rule behind all of it: there is nothing whose treasuries are not with Allah, and He sends it down only in a known measure. This verse shows that rule at work in one substance, water.",
            "bn": "ওয়া আরসালনার রিয়াহা লাওয়াকিহা: আর আমি লাওয়াকিহ বাতাস পাঠিয়েছি। আয়াতটি নিদর্শনের একটি ধারার ভেতরে বসানো। ধারাটা শুরু হয় ১৫:১৬ আয়াতের আকাশ দিয়ে, তারপর নেমে আসে ১৫:১৯ ও ১৫:২০ আয়াতের পৃথিবীতে। সে পৃথিবী বিছানো, পাহাড় দিয়ে গাঁথা, আর তাতে মানুষের জীবিকা আছে, আছে এমন প্রাণীরও যাদের রিযিক মানুষ দেয় না। এরপর ১৫:২১ আয়াত সবকিছুর পেছনের নিয়মটা বলে দেয়: এমন কিছু নেই যার ভান্ডার আল্লাহর কাছে নেই, আর তিনি তা নামান নির্দিষ্ট পরিমাণে। এ আয়াত সেই নিয়মটাই দেখায় একটিমাত্র জিনিসে, পানিতে।"
          },
          {
            "en": "The commentaries group this passage in different ways. The abridged English Ibn Kathir treats 15:21 to 15:25 as one block, and Ma'arif al-Qur'an takes 15:22 and 15:23 together; this article uses only what they say about 15:22. For 15:21, the same block records Abdullah ibn Mas'ud saying that no year has more rain than another, but Allah divides it among places as He wills. And 15:23 turns straight from water to life itself: it is We who give life and cause death, and We are the inheritors.",
            "bn": "তাফসীরগুলো এ অংশকে ভিন্ন ভিন্নভাবে একসঙ্গে ধরেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৫:২১ থেকে ১৫:২৫ পর্যন্ত এক খণ্ডে আলোচনা করে, আর মাআরিফুল কুরআন ১৫:২২ ও ১৫:২৩ একসঙ্গে নেয়। এ লেখায় তাদের কেবল সেই কথাগুলোই এসেছে যা ১৫:২২ নিয়ে। ১৫:২১ প্রসঙ্গে একই খণ্ডে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কথা আছে: কোনো বছরে অন্য বছরের চেয়ে বেশি বৃষ্টি হয় না, আল্লাহ যেভাবে চান জায়গায় জায়গায় ভাগ করে দেন। আর ১৫:২৩ আয়াত পানি থেকে সোজা চলে যায় জীবনের কথায়: আমিই জীবন দিই, মৃত্যু ঘটাই, আর আমিই শেষ উত্তরাধিকারী।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrier or Fertiliser",
          "bn": "বাহক, নাকি উর্বরকারী"
        },
        "p": [
          {
            "en": "Lawaqih is the plural of laqih, and the puzzle lies in the form. A she-camel is called laqih when she has conceived and carries her young; that is how al-Baghawi and al-Qurtubi explain the word. But the wind does the fertilising, so you might expect mulqih, the word for what makes something conceive. At-Tabari records that the grammarians argued over why the Qur'an chose the word for carrying to describe something that also makes other things carry.",
            "bn": "লাওয়াকিহ শব্দটি লাকিহ-এর বহুবচন। জটিলতা শব্দের গড়নে। উটনী গর্ভ ধারণ করলে, বাচ্চা পেটে বহন করলে তাকে বলা হয় লাকিহ। বাগাভী ও কুরতুবী শব্দটিকে এভাবেই ব্যাখ্যা করেন। অথচ গর্ভসঞ্চার তো করে বাতাস নিজে। তাহলে প্রত্যাশিত শব্দ ছিল মুলকিহ, যে গর্ভসঞ্চার করায়। তাবারী জানান, ব্যাকরণবিদেরা এ নিয়ে তর্ক করেছেন। যে জিনিস অন্যকে বহন করায়, কুরআন তাকে বহনকারীর শব্দে কেন বর্ণনা করল?"
          },
          {
            "en": "Then at-Tabari gives his own view: the winds are lawaqih as Allah described them, and they carry and fertilise at once. Their carrying is that they bear the water; their fertilising is their work on the clouds and the trees, and he says this is what Ibn Mas'ud meant. Al-Qurtubi reaches a similar place by another road. After listing carrying, fertilising and possessing fertility, he says that all of it is sound.",
            "bn": "এরপর তাবারী নিজের মত দেন। আল্লাহ বাতাসকে যেমন বর্ণনা করেছেন, সে তেমনই লাওয়াকিহ। সে একসঙ্গে বহনও করে, উর্বরও করে। তার বহন করা মানে পানি ধারণ করা। আর তার উর্বর করা মানে মেঘ ও গাছের উপর তার কাজ। তাঁর মতে ইবন মাসউদ (রাঃ) এ কথাই বুঝিয়েছেন। কুরতুবী অন্য পথে প্রায় একই জায়গায় পৌঁছান। বহন, উর্বরকরণ আর উর্বরতার অধিকারী হওয়া, তিনটি অর্থ তুলে ধরে তিনি বলেন, সবগুলোই সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Clouds, Trees or Both",
          "bn": "মেঘ, গাছ, নাকি দুটোই"
        },
        "p": [
          {
            "en": "The early reports split over what the winds fertilise. For the clouds, at-Tabari carries Ibn Mas'ud: Allah sends the winds, they bear the water and work the clouds, and the clouds flow as a milking camel flows, and then it rains. Ibrahim an-Nakha'i says only that they fertilise the clouds; Qatadah, that they fertilise the water in the clouds; ad-Dahhak, that Allah sends them onto the clouds, fertilises them and they fill with water.",
            "bn": "বাতাস কাকে উর্বর করে, এ প্রশ্নে প্রথম যুগের বর্ণনাগুলো ভাগ হয়ে যায়। মেঘের পক্ষে তাবারী আনেন ইবন মাসউদ (রাঃ)-এর কথা: আল্লাহ বাতাস পাঠান, বাতাস পানি বয়ে আনে আর মেঘকে দোহন করে। তখন মেঘ ঝরতে থাকে, যেভাবে দুধেল উটনীর দুধ ঝরে, তারপর বৃষ্টি নামে। ইবরাহীম নাখাঈ শুধু বলেন, বাতাস মেঘকে উর্বর করে। কাতাদাহর মতে সে মেঘের ভেতরের পানিকে উর্বর করে। দাহহাক বলেন, আল্লাহ বাতাসকে মেঘের উপর পাঠান, সে মেঘকে উর্বর করে, আর মেঘ পানিতে ভরে যায়।"
          },
          {
            "en": "For the trees, Ubayd ibn Umayr describes four winds in turn. Allah sends the bringer of good news, which sweeps the ground; then the raiser, which stirs up clouds; then the joiner, which gathers them together; then the lawaqih, which fertilise the trees. Then he recited this verse. Al-Baghawi reports Abu Ubayda reading lawaqih as malaqih because they fertilise trees. At-Tabari has al-Hasan saying the winds are lawaqih for the trees, and, when asked about the clouds, adding that they are for the clouds too, working them until it rains.",
            "bn": "গাছের পক্ষে উবাইদ ইবন উমাইর পরপর চারটি বাতাসের কথা বলেন। আল্লাহ প্রথমে পাঠান সুসংবাদবাহী বাতাস, যা মাটি ঝাড়ু দিয়ে যায়। তারপর উত্তোলক বাতাস, যা মেঘ জাগিয়ে তোলে। তারপর মিলনকারী বাতাস, যা মেঘগুলোকে জোড়া লাগায়। শেষে লাওয়াকিহ, যা গাছকে উর্বর করে। এরপর তিনি এ আয়াত তেলাওয়াত করেন। বাগাভী জানান, আবু উবাইদা লাওয়াকিহ-কে মালাকিহ অর্থে পড়েছেন, কারণ বাতাস গাছকে উর্বর করে। তাবারীর বর্ণনায় হাসান বলেন, বাতাস গাছের জন্য লাওয়াকিহ। মেঘের কথা জিজ্ঞেস করা হলে তিনি যোগ করেন, মেঘের জন্যও, বাতাস মেঘকে দোহন করে যতক্ষণ না বৃষ্টি নামে।"
          },
          {
            "en": "Several later voices hold both sides together. At-Tabari reports Ibn Abbas, through Ibn Jurayj, saying the winds fertilise the trees and work the clouds. Ibn Kathir opens his comment the same way: they fertilise the clouds so that they yield water, and the trees so that they open into leaves and blossoms. Al-Muyassar says so as well and adds that the winds carry rain, good and benefit. As-Sa'di keeps to the clouds, calling them winds of mercy that fertilise the clouds as the male fertilises the female.",
            "bn": "পরের অনেকে দুটো দিককে একসঙ্গে ধরেন। তাবারী ইবন জুরাইজের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: বাতাস গাছকে উর্বর করে, আর মেঘকে দোহন করে। ইবন কাসীরও তাঁর আলোচনা এভাবেই শুরু করেন: বাতাস মেঘকে উর্বর করে, তাই মেঘ পানি ঝরায়; আর গাছকে উর্বর করে, তাই গাছে পাতা আর কলি ফোটে। মুয়াসসারও তা-ই বলে, সঙ্গে যোগ করে যে বাতাস বৃষ্টি, কল্যাণ আর উপকার বয়ে আনে। সা'দী মেঘের কথাতেই থাকেন। তাঁর ভাষায় এগুলো রহমতের বাতাস, যা মেঘকে উর্বর করে যেভাবে পুরুষ স্ত্রীকে করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Winds, One Barren Wind",
          "bn": "অনেক বাতাস, একটি বন্ধ্যা বাতাস"
        },
        "p": [
          {
            "en": "Ibn Kathir notices the number of the noun. These winds come in the plural so that something may be produced from them, whereas the barren wind of 51:41 is singular and called barren, since producing needs two or more. Al-Baghawi says the barren wind brings punishment and fertilises nothing. Qatadah, in at-Tabari, puts it briefly: among the winds are punishment and mercy. On the reading, al-Qurtubi notes that most readers say al-riyah while Hamza reads al-rih, and both he and at-Tabari explain that a singular wind can carry a plural sense.",
            "bn": "ইবন কাসীর বিশেষ্যের বচনের দিকে নজর দেন। এখানে বাতাস এসেছে বহুবচনে, যাতে তা থেকে কিছু জন্মাতে পারে। অথচ ৫১:৪১ আয়াতের বন্ধ্যা বাতাস একবচনে, আর তাকে বন্ধ্যা বলা হয়েছে, কারণ কিছু জন্মাতে দুই বা তার বেশি লাগে। বাগাভী বলেন, বন্ধ্যা বাতাস আযাব নিয়ে আসে, কিছুই উর্বর করে না। তাবারীর বর্ণনায় কাতাদাহ এক বাক্যে বলেন: বাতাসের কিছু আযাব, কিছু রহমত। কিরাআত প্রসঙ্গে কুরতুবী জানান, বেশিরভাগ কারী পড়েন আর-রিয়াহ, আর হামযাহ পড়েন আর-রীহ। তিনি ও তাবারী দুজনেই বুঝিয়ে দেন, একবচনের বাতাসও বহুবচনের অর্থ বহন করতে পারে।"
          },
          {
            "en": "No sound hadith in the commentaries consulted here is attached to this verse. At-Tabari narrates from Abu Hurayra that the south wind is from Paradise and is the fertilising wind Allah mentions in His Book, but Ibn Kathir, quoting the same report, calls its chain weak, and this article does not build on it. What can be offered is a general narration, not tied to this verse, about how the Prophet ﷺ met the wind.",
            "bn": "যে তাফসীরগুলো দেখা হয়েছে, তাতে এ আয়াতের সঙ্গে যুক্ত কোনো সহীহ হাদিস নেই। তাবারী আবু হুরাইরা (রাঃ) থেকে বর্ণনা করেন যে দক্ষিণা বাতাস জান্নাত থেকে আসে, আর এটিই সেই উর্বরকারী বাতাস যার কথা আল্লাহ তাঁর কিতাবে বলেছেন। কিন্তু একই বর্ণনা উদ্ধৃত করে ইবন কাসীর বলেন, এর সনদ দুর্বল। তাই এ লেখা এর উপর দাঁড়ায় না। যা দেওয়া যায় তা একটি সাধারণ বর্ণনা, এ আয়াতের সঙ্গে সরাসরি যুক্ত নয়। বাতাস এলে নবী ﷺ কীভাবে তার মুখোমুখি হতেন, সে কথা।"
          },
          {
            "en": "Muslim records from A'isha: \"Whenever the wind was stormy, the Messenger of Allah (ﷺ) used to say: O Allah! I ask Thee for what is good in it, and the good which it contains, and the good of that which it was sent for. I seek refuge with Thee from what is evil in it, what evil it contains, and the evil of that which it was sent for.\" The same report goes on to describe his relief when the rain actually came.",
            "bn": "মুসলিম আয়িশা (রাঃ) থেকে বর্ণনা করেন: “যখনই ঝড়ো বাতাস বইত, রাসূলুল্লাহ ﷺ বলতেন: হে আল্লাহ! আমি আপনার কাছে চাই এর কল্যাণ, এর ভেতরে যে কল্যাণ আছে তা, আর যে কল্যাণ নিয়ে একে পাঠানো হয়েছে তা। আর আপনার কাছে আশ্রয় চাই এর অকল্যাণ থেকে, এর ভেতরের অকল্যাণ থেকে, আর যে অকল্যাণ নিয়ে একে পাঠানো হয়েছে তা থেকে।” একই বর্ণনায় এরপর আছে, বৃষ্টি সত্যিই নামলে তাঁর মুখে স্বস্তি ফিরে আসত।"
          }
        ]
      },
      {
        "h": {
          "en": "More Than a Cup",
          "bn": "এক গ্লাসের চেয়ে বেশি"
        },
        "p": [
          {
            "en": "Fa-anzalna mina al-sama'i ma'an: so We sent down water from the sky. Al-Qurtubi says the sky here means the clouds, since whatever is above you and shades you is called sama', or else the direction of the sky. Then fa-asqaynakumuhu, and We gave it to you to drink. At-Tabari reads the verb closely. He glosses it as rain given for your land and your livestock to drink, and argues that had the meaning been only for you to drink it yourselves, the verse would have said saqaynakumuhu.",
            "bn": "ফা আনযালনা মিনাস সামায়ি মাআন: অতঃপর আমি আকাশ থেকে পানি নামিয়েছি। কুরতুবী বলেন, এখানে আকাশ মানে মেঘ, কারণ যা কিছু মাথার উপরে থেকে ছায়া দেয় তাকেই সামা বলা হয়। অথবা এর মানে আকাশের দিক থেকে। তারপর ফা আসকাইনাকুমূহু: আর তা তোমাদের পান করিয়েছি। তাবারী ক্রিয়াটি খুঁটিয়ে পড়েন। তাঁর ব্যাখ্যায় এর অর্থ, সে বৃষ্টি দিয়েছি তোমাদের জমি আর পশুকে পান করানোর জন্য। তাঁর যুক্তি হলো, অর্থ যদি কেবল নিজে পান করা হতো, তবে আয়াতে আসত সাকাইনাকুমূহু।"
          },
          {
            "en": "The reason, at-Tabari explains, is Arab usage: saqa is used when you hand a man water or milk to drink, and asqa when you provide water for his land or his animals. Al-Baghawi draws the same line and glosses the verb as making the rain a supply for you. Al-Qurtubi records both positions, that the two verbs mean the same and that they differ. Al-Muyassar speaks of water prepared for your drinking, your land and your herds. On this reading the gift is not a cup but a whole year of fields and flocks.",
            "bn": "কারণটা তাবারী ব্যাখ্যা করেন আরবদের ব্যবহার দিয়ে। কাউকে পানি বা দুধ হাতে তুলে পান করালে বলা হয় সাকা। আর কারও জমি বা পশুর জন্য পানির ব্যবস্থা করে দিলে বলা হয় আসকা। বাগাভীও একই পার্থক্য টানেন। তাঁর ব্যাখ্যায় ক্রিয়াটির মানে, বৃষ্টিকে তোমাদের জন্য পানির জোগান বানিয়ে দেওয়া। কুরতুবী দুটি মতই উল্লেখ করেন: দুই ক্রিয়ার অর্থ এক, আবার দুটো আলাদা। মুয়াসসার বলে, এ পানি প্রস্তুত রাখা হয়েছে তোমাদের পান করার জন্য, তোমাদের জমি আর গবাদি পশুর জন্য। এ পাঠে দানটা এক গ্লাস পানি নয়, সারা বছরের খেত আর পশুপাল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Storehouse Holds It",
          "bn": "কার ভান্ডারে জমা থাকে"
        },
        "p": [
          {
            "en": "Wa ma antum lahu bi-khazinin: and you are not its keepers. The commentators take khazin in two directions. The first is withholding. Sufyan, named by Ibn Kathir as ath-Thawri, glosses it as not able to withhold it. At-Tabari builds his reading on that: you are not the keepers of the water We sent down, able to keep it from those I choose to give it to, because that is in My hand; I give it to whom I will and withhold it from whom I will.",
            "bn": "ওয়ামা আনতুম লাহু বিখাযিনীন: আর তোমরা এর ভান্ডাররক্ষী নও। খাযিন শব্দটিকে মুফাসসিররা দুই দিকে নেন। প্রথম দিক আটকে রাখা। সুফইয়ান, ইবন কাসীর যাঁর পরিচয় দেন সাওরী বলে, এর ব্যাখ্যা করেন: তোমরা তা আটকাতে পারো না। তাবারী এর উপরেই নিজের পাঠ দাঁড় করান। যে পানি আমি নামিয়েছি, তোমরা তার রক্ষক নও যে যাকে আমি দিতে চাই তার কাছ থেকে তা আটকে দেবে। কারণ এ বিষয় আমার হাতে। আমি যাকে চাই দিই, যার থেকে চাই ফিরিয়ে রাখি।"
          },
          {
            "en": "The second direction is storing. Al-Qurtubi says its treasuries are not with you: We are the keepers of this water, sending it down when We will and holding it when We will. Al-Baghawi says the rain is in Our treasuries, not in yours. As-Sa'di says you have no power to store it or save it up, but Allah stores it for you and runs it as springs in the earth, out of mercy and kindness to you.",
            "bn": "দ্বিতীয় দিক জমিয়ে রাখা। কুরতুবী বলেন, এর ভান্ডার তোমাদের কাছে নেই। এ পানির রক্ষক আমরা, যখন চাই নামাই, যখন চাই ধরে রাখি। বাগাভী বলেন, বৃষ্টি আমার ভান্ডারে, তোমাদের ভান্ডারে নয়। সা'দী বলেন, তা জমা করে রাখার বা সঞ্চয় করার ক্ষমতা তোমাদের নেই। আল্লাহই তোমাদের জন্য তা জমা রাখেন আর মাটির ভেতরে ঝরনা হিসেবে বইয়ে দেন, তোমাদের প্রতি রহমত আর অনুগ্রহ হিসেবে।"
          },
          {
            "en": "Ibn Kathir gives the storing sense as a possibility, introduced with the words it may mean: you are not its guardians; rather We send it down and keep it for you, and make it flow in springs on the earth. Had Allah willed, he says, He could have made it sink away; but out of His mercy He made it sweet and kept it in springs, wells and rivers, so that it lasts through the year for drinking and for watering herds, crops and fruit. The two directions differ in emphasis, and each has its own names behind it.",
            "bn": "ইবন কাসীর জমিয়ে রাখার অর্থটি আনেন একটি সম্ভাবনা হিসেবে, 'এর অর্থ এমনও হতে পারে' বলে: তোমরা এর হেফাজতকারী নও। বরং আমিই তা নামাই, তোমাদের জন্য সংরক্ষণ করি, আর মাটিতে ঝরনা করে বইয়ে দিই। তিনি বলেন, আল্লাহ চাইলে তা মাটির গভীরে নামিয়ে হারিয়ে দিতে পারতেন। কিন্তু রহমত করে তিনি তা মিঠা করেছেন, আর ঝরনা, কূপ ও নদীতে জমা রেখেছেন, যাতে সারা বছর মানুষ পান করতে পারে, পশু, ফসল আর ফলের বাগানে পানি দিতে পারে। দুই দিকের জোর আলাদা জায়গায়, আর প্রতিটির পেছনে আছে নিজস্ব নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Nobody Can Buy",
          "bn": "যে পানি কেনা যায় না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, which comments on 15:22 and 15:23 together, reads this verse as a hint at an arrangement that brings water to every human being, animal and bird, wherever and whenever they need it. Its sharpest point concerns price. The water itself costs nothing. Those who dig a well or lay a pipe pay only for the means of reaching it; nobody can pay for a single drop, and nobody has ever been asked to.",
            "bn": "মাআরিফুল কুরআন ১৫:২২ ও ১৫:২৩ একসঙ্গে আলোচনা করে। তার পাঠে এ আয়াত এমন এক ব্যবস্থার দিকে ইশারা, যা প্রতিটি মানুষ, পশু আর পাখির কাছে পানি পৌঁছে দেয়, যেখানে যখন দরকার। তার সবচেয়ে তীক্ষ্ণ কথাটা দাম নিয়ে। পানির নিজের কোনো দাম নেই। যে কূপ খোঁড়ে বা পাইপ বসায়, সে দাম দেয় কেবল পানি পর্যন্ত পৌঁছানোর উপকরণের। এক ফোঁটা পানির দামও কেউ দিতে পারে না, কাউকে দিতে বলাও হয়নি।"
          },
          {
            "en": "On the words you are not its keepers, Ma'arif imagines the alternative: rain only in certain months, with each person keeping a yearly share in his own custody. Who could gather containers for months on end, and how long would stored water stay fit to drink? So, it says, the water is kept another way: some used at once by fields and people, some resting in ponds and lakes, some held as ice on mountain peaks, and some running beneath the ground, where a dug well reaches it.",
            "bn": "তোমরা এর ভান্ডাররক্ষী নও, এ কথার ব্যাখ্যায় মাআরিফ উল্টো ছবিটা কল্পনা করে। ধরুন বৃষ্টি হতো শুধু কয়েক মাস, আর প্রত্যেককে সারা বছরের ভাগ বুঝিয়ে দিয়ে বলা হতো নিজের জিম্মায় রাখতে। মাসের পর মাসের পানি ধরার মতো পাত্র কে জোগাড় করত? আর জমানো পানি কত দিন পানের যোগ্য থাকত? তাই তার ভাষায়, আল্লাহর কুদরত সংরক্ষণের আরেক ব্যবস্থা করেছে। কিছু পানি সঙ্গে সঙ্গে খেত আর মানুষের কাজে লাগে। কিছু জমে পুকুর আর হ্রদে। কিছু বরফ হয়ে থাকে পাহাড়ের চূড়ায়। আর কিছু বয়ে চলে মাটির নিচে, কূপ খুঁড়লে যেখানে পৌঁছানো যায়।"
          },
          {
            "en": "Ma'arif also explains, in the terms of its own time, how the water is carried and made sweet; that explanation is Ma'arif's view, reported as such, not the verse's own claim. It ends by counting six blessings: water created, carried to every region, made drinkable, offered to drink, gathered and kept, and the ability to benefit from it, which hardship can take away even when water is near.",
            "bn": "পানি কীভাবে বয়ে আনা হয় আর মিঠা করা হয়, মাআরিফ তা নিজের সময়ের ভাষায়ও ব্যাখ্যা করে। সে ব্যাখ্যা মাআরিফের মত, এখানে সেভাবেই উল্লেখ করা হলো, আয়াতের নিজের দাবি হিসেবে নয়। শেষে সে ছয়টি নেয়ামত গোনে। পানির সৃষ্টি, প্রতিটি অঞ্চলে তা পৌঁছানো, পানের উপযোগী করা, পান করার সুযোগ, জমা ও সংরক্ষণের ব্যবস্থা, আর তা থেকে উপকার নেওয়ার সামর্থ্য। কারণ পানি হাতের কাছে থাকলেও বিপদ সে সামর্থ্য কেড়ে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drinking What I Do Not Own",
          "bn": "যে পানির মালিক আমি নই"
        },
        "p": [
          {
            "en": "Look at who acts in this verse. We sent the winds, We sent down water, We gave it to you to drink. Only one clause describes the listener, and it describes him by denial: you are not its keepers. Whichever reading one follows, that we cannot withhold it or that we cannot store it, the conclusion for the reader is the same. I may manage a tank, a pipe or a tap, but I do not hold the source, and I could not bring a single spring back if Allah let it sink away.",
            "bn": "খেয়াল করুন, এ আয়াতে কাজ করছেন কে। আমি বাতাস পাঠিয়েছি, আমি পানি নামিয়েছি, আমি তা তোমাদের পান করিয়েছি। শ্রোতার বর্ণনা আছে একটিমাত্র বাক্যে, তাও না-বাচক: তোমরা এর ভান্ডাররক্ষী নও। আটকাতে না পারার পাঠই ধরুন আর জমাতে না পারার পাঠই ধরুন, পাঠকের জন্য উপসংহার একই। ট্যাংক, পাইপ বা কল আমি সামলাতে পারি। কিন্তু উৎস আমার হাতে নেই। আল্লাহ যদি একটা ঝরনাও মাটির গভীরে হারিয়ে দেন, তা ফিরিয়ে আনার সাধ্য আমার নেই।"
          },
          {
            "en": "The fitting answer to a gift is thanks. Al-Muyassar and as-Sa'di both close their comment by calling the keeping of water a mercy and a kindness to us, and Ibn Kathir cites 56:68 to 56:70 beside this verse, a passage that ends by asking why people do not give thanks. Gratitude here can be small and concrete: remembering the Giver before the first sip, noticing rain as something sent rather than something that merely happens, and asking, as the Prophet ﷺ did, for the good that the wind was sent with.",
            "bn": "দানের যোগ্য জবাব শুকরিয়া। মুয়াসসার ও সা'দী দুজনেই আলোচনা শেষ করেন এই বলে যে পানি সংরক্ষণ আমাদের প্রতি রহমত আর অনুগ্রহ। আর এ আয়াতের পাশে ইবন কাসীর ৫৬:৬৮ থেকে ৫৬:৭০ আয়াত উদ্ধৃত করেন, যার শেষ প্রশ্নই হলো, কেন তোমরা শুকরিয়া আদায় করো না। এখানে শুকরিয়া ছোট আর বাস্তব হতে পারে। প্রথম চুমুকের আগে দাতাকে মনে করা। বৃষ্টিকে এমনি ঘটে যাওয়া ঘটনা না ভেবে পাঠানো দান হিসেবে দেখা। আর নবী ﷺ যেমন চাইতেন, তেমনি বাতাস যে কল্যাণ নিয়ে এসেছে তা আল্লাহর কাছে চাওয়া।"
          },
          {
            "en": "Then there is waste. Ma'arif's remark that nobody pays for a drop cuts both ways, because what costs nothing can start to feel worth nothing. A trustee who does not own what passes through his hands has no right to squander it. So the verse leaves the reader with plain habits: turn the tap off, use no more than the task needs, and remember those whose water is scarce or unsafe. Water I did not make, cannot keep and could lose is water to be used with care and shared.",
            "bn": "এরপর অপচয়ের প্রশ্ন। কেউ এক ফোঁটার দামও দেয় না, মাআরিফের এ কথার দুটো দিক আছে। যা বিনা মূল্যে আসে, ধীরে ধীরে তা মূল্যহীন মনে হতে থাকে। যে আমানতদার হাত দিয়ে যাওয়া জিনিসের মালিক নয়, তা নষ্ট করার অধিকারও তার নেই। তাই আয়াতটি পাঠকের হাতে কয়েকটি সহজ অভ্যাস তুলে দেয়। কল বন্ধ করুন। কাজে যতটুকু লাগে তার বেশি খরচ করবেন না। আর মনে রাখুন তাদের কথা, যাদের পানি কম বা নিরাপদ নয়। যে পানি আমি বানাইনি, জমাতে পারি না, আর হারাতেও পারি, তা যত্নে ব্যবহার করতে হয় আর ভাগ করে নিতে হয়।"
          }
        ]
      }
    ]
  },
  "15:25": {
    "sections": [
      {
        "h": {
          "en": "Where the Run of Signs Ends",
          "bn": "নিদর্শনের সারি যেখানে থামে"
        },
        "p": [
          {
            "en": "Wa-inna rabbaka huwa yahshuruhum, innahu hakimun 'alim: and indeed your Lord, it is He who will gather them; indeed He is Wise, Knowing. Seven Arabic words close a run of signs that opens with the adorned sky of 15:16 and moves down to the spread earth, the means of living in 15:20, the storehouses of 15:21 and the sent winds and water. Then 15:23 turns from things to people, with life, death and inheritance, and 15:24 to Allah's knowledge of those who went ahead and those who stayed behind.",
            "bn": "ওয়া ইন্না রাব্বাকা হুয়া ইয়াহশুরুহুম, ইন্নাহু হাকীমুন আলীম: আর নিশ্চয় তোমার রব, তিনিই তাদের একত্র করবেন; নিশ্চয় তিনি প্রজ্ঞাময়, সর্বজ্ঞ। আরবিতে মাত্র সাতটি শব্দ। এগুলো দিয়ে শেষ হয় নিদর্শনের এক লম্বা সারি। সারিটা শুরু হয়েছিল ১৫:১৬ আয়াতের সাজানো আকাশ দিয়ে। তারপর নেমে এসেছে বিছানো পৃথিবীতে, ১৫:২০ আয়াতের জীবিকার ব্যবস্থায়, ১৫:২১ আয়াতের ভাণ্ডারে, পাঠানো বাতাস আর পানিতে। এরপর ১৫:২৩ আয়াত জিনিস ছেড়ে মানুষের দিকে ফেরে: জীবন, মৃত্যু আর উত্তরাধিকার। আর ১৫:২৪ আয়াত বলে আল্লাহর জ্ঞানের কথা, কারা আগে গেছে আর কারা পেছনে রয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement that treats 15:21 to 15:25 together, sets a heading over 15:23 to 15:25: the power of Allah to initiate and renew creation. He explains that Allah brings creatures to life out of nothingness, then causes them to die, then will resurrect all of them on the Day He gathers them together; that He inherits the earth and everyone on it, and to Him they return; and that He then tells of His perfect knowledge of them, the first and the last.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৫:২১ থেকে ১৫:২৫ পর্যন্ত আয়াতগুলোকে একসঙ্গে আলোচনা করে। ১৫:২৩ থেকে ১৫:২৫ আয়াতের উপর সেখানে শিরোনাম বসানো আছে: সৃষ্টি শুরু করা আর নতুন করে গড়ার ব্যাপারে আল্লাহর ক্ষমতা। ইবন কাসীর ব্যাখ্যা করেন, আল্লাহ শূন্য থেকে প্রাণীদের জীবন দেন, তারপর তাদের মৃত্যু ঘটান, তারপর যেদিন সবাইকে একত্র করবেন সেদিন সবাইকে আবার ওঠাবেন। পৃথিবী আর তার উপর যারা আছে, সবার উত্তরাধিকারী তিনিই, আর তাঁর কাছেই সবাই ফিরে যাবে। এরপর আল্লাহ জানিয়ে দেন, প্রথম থেকে শেষ পর্যন্ত সবার ব্যাপারে তাঁর জ্ঞান পরিপূর্ণ।"
          },
          {
            "en": "Read in that order, the gathering is not a new subject dropped in at the end; the argument has been heading here all along. He who spread the earth and sends down its rain also gives life and takes it, and has counted every generation. The verse draws the conclusion a listener could almost reach unaided: such a Lord will bring them all back. The verses that follow then turn to the making of the first human from clay.",
            "bn": "এই ক্রমে পড়লে বোঝা যায়, একত্র করার কথাটা শেষে এসে হঠাৎ জুড়ে দেওয়া কোনো নতুন প্রসঙ্গ নয়। পুরো যুক্তিটা এদিকেই এগোচ্ছিল। যিনি পৃথিবী বিছিয়েছেন আর বৃষ্টি নামান, তিনিই জীবন দেন আর জীবন নিয়ে নেন। প্রতিটি প্রজন্মকে তিনি গুনে রেখেছেন। আয়াতটি সেই সিদ্ধান্ত টানে, যেখানে শ্রোতা নিজেই প্রায় পৌঁছে যেতে পারত: এমন রব সবাইকে আবার ফিরিয়ে আনবেন। এর পরের আয়াতগুলো চলে যায় কাদামাটি থেকে প্রথম মানুষ সৃষ্টির প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "From We to Your Lord",
          "bn": "‘আমরা’ থেকে ‘তোমার রব’"
        },
        "p": [
          {
            "en": "The two verses before it speak in Allah's first person plural: We give life and cause death, We have known those who went ahead. Here the voice changes to your Lord and He, and the address is to the Prophet ﷺ. At-Tabari makes the address explicit in his gloss: and your Lord, O Muhammad, is He who gathers all the first and the last to Himself on the Day of Resurrection. The first to hear the verse is the Messenger.",
            "bn": "এর আগের দুটি আয়াতে আল্লাহ কথা বলেছেন বহুবচনের প্রথম পুরুষে: আমরা জীবন দিই আর মৃত্যু ঘটাই, আমরা জানি কারা আগে গেছে। এখানে এসে বলার ধরন বদলে যায়। এখন বলা হচ্ছে ‘তোমার রব’ আর ‘তিনি’, আর সম্বোধন নবী ﷺ-এর প্রতি। তাবারী নিজের ব্যাখ্যায় সম্বোধনটা খুলে বলেন: হে মুহাম্মাদ, তোমার রবই কিয়ামতের দিন আগের ও পরের সবাইকে নিজের কাছে একত্র করবেন। আয়াতটি সবার আগে শুনছেন রাসূল নিজে।"
          },
          {
            "en": "The wording leaves no room for another agent. The sentence opens with inna, indeed; it names your Lord; and before the verb it sets huwa, He, so that the sense is: it is He, and none besides Him, who gathers them. The second half opens with a second inna and names two attributes, Wise and Knowing. At-Tabari reads yahshuruhum as yajma'u, He brings together, and the narrators he quotes keep to that plain sense.",
            "bn": "শব্দগুলো অন্য কারও জন্য কোনো ফাঁক রাখে না। বাক্য শুরু হয় ‘ইন্না’ দিয়ে, অর্থাৎ নিশ্চয়ই। তারপর আসে ‘তোমার রব’। ক্রিয়ার আগে বসানো হয়েছে ‘হুয়া’, তিনি। ফলে অর্থ দাঁড়ায়: তিনিই, আর কেউ নয়, তাদের একত্র করবেন। দ্বিতীয় অংশ শুরু হয় আরেকটি ‘ইন্না’ দিয়ে, আর সেখানে দুটি গুণের নাম আসে: প্রজ্ঞাময় ও সর্বজ্ঞ। তাবারী ‘ইয়াহশুরুহুম’-এর অর্থ করেন ‘ইয়াজমাউ’, তিনি জড়ো করেন। তিনি যাদের কথা উদ্ধৃত করেন, তারাও এই সোজা অর্থেই থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "This One From Here",
          "bn": "এ এখান থেকে, ও ওখান থেকে"
        },
        "p": [
          {
            "en": "At-Tabari spells out who them includes, and he leaves nobody outside it. Your Lord gathers all the first and the last, he says, the people of obedience among them and the people of disobedience, and every single one of His creation, those who went ahead and those who stayed behind. Then he adds that the people of interpretation said the same, and he lists the reports. The pronoun reaches back to 15:24, but at-Tabari widens it to every creature Allah made.",
            "bn": "‘তাদের’ বলতে কারা, তাবারী তা খুলে বলেন, আর কাউকে বাইরে রাখেন না। তাঁর ভাষায়, তোমার রব আগের ও পরের সবাইকে একত্র করবেন। তাদের মধ্যে যারা আনুগত্য করেছে তাদেরও, যারা নাফরমানি করেছে তাদেরও। তাঁর সৃষ্টির প্রত্যেককে, যারা আগে গেছে আর যারা পেছনে রয়ে গেছে, সবাইকে। তারপর তিনি জানান, তাফসীরের আলেমরাও একই কথা বলেছেন, আর বর্ণনাগুলো একে একে উল্লেখ করেন। সর্বনামটা ফিরে যায় ১৫:২৪ আয়াতের দিকে, কিন্তু তাবারী তাকে ছড়িয়ে দেন আল্লাহর প্রতিটি সৃষ্টির উপর।"
          },
          {
            "en": "The reports are short. From Qatada: that is, the first and the last. From 'Ikrima, a picture rather than a definition: this one from here, and this one from there, as if pointing in two directions at once. From 'Amir ash-Sha'bi: Allah will gather them on the Day of Resurrection, all together. None of the three adds a condition or an exception. Each takes the gathering to be total, and 'Ikrima's words suggest people brought in from wherever they lie.",
            "bn": "বর্ণনাগুলো ছোট ছোট। কাতাদা বলেন: অর্থাৎ প্রথম জন আর শেষ জন। ইকরিমা সংজ্ঞা দেন না, একটা ছবি আঁকেন: এ এখান থেকে, আর ও ওখান থেকে। যেন একসঙ্গে দুই দিকে আঙুল তুলে দেখাচ্ছেন। আমির আশ-শা'বী বলেন: আল্লাহ কিয়ামতের দিন তাদের সবাইকে একসঙ্গে জড়ো করবেন। তিনজনের কেউই কোনো শর্ত বা ব্যতিক্রম জোড়েন না। প্রত্যেকে একত্র করাকে পূর্ণাঙ্গ বলেই বুঝেছেন। আর ইকরিমার কথায় ইঙ্গিত মেলে, মানুষ যে যেখানে পড়ে আছে, সেখান থেকেই তাকে আনা হবে।"
          },
          {
            "en": "Set beside the verses before it, this matters. The generations of 15:24 are separated by centuries and by every distance on the earth. Some were buried by their families, some were lost at sea, some left no trace at all. The verse does not ask where they are. It says only that their Lord gathers them, and the commentators read that as covering all of them, with none too early or too late to be counted in.",
            "bn": "আগের আয়াতগুলোর পাশে রাখলে কথাটার ওজন বোঝা যায়। ১৫:২৪ আয়াতের প্রজন্মগুলোর মাঝে শত শত বছরের ফারাক, পৃথিবীর সব দূরত্বের ফারাক। কাউকে পরিবার দাফন করেছে, কেউ সাগরে হারিয়ে গেছে, কারও কোনো চিহ্নই নেই। আয়াত জিজ্ঞেস করে না তারা কোথায়। শুধু বলে, তাদের রব তাদের একত্র করবেন। আর তাফসীরকারেরা কথাটা বুঝেছেন সবার বেলায়। কেউ এত আগে আসেনি বা এত দেরিতে আসবে না যে হিসাবের বাইরে থেকে যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "All of Them Dead, Then Raised",
          "bn": "সবাই মৃত, তারপর ওঠানো"
        },
        "p": [
          {
            "en": "Some early readers stopped on the order of events. At-Tabari carries a report from Ibn 'Abbas, through 'Ata' al-Khurasani, on this very verse: and all of them are dead, then their Lord gathers them. Al-Baghawi records the same sequence as one opinion, introduced with it is said: He causes all of them to die, then gathers them, the first and the last. In both, the gathering waits until there is no one left alive, so that the last generation does not stand apart from the first.",
            "bn": "প্রথম যুগের কেউ কেউ ঘটনার ক্রমের দিকে নজর দিয়েছেন। তাবারী এই আয়াতের উপরেই আতা আল-খুরাসানীর সূত্রে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন: তারা সবাই মৃত, তারপর তাদের রব তাদের একত্র করবেন। বাগাভী একই ক্রম একটি মত হিসেবে উল্লেখ করেন, শুরুতে ‘বলা হয়’ কথাটা জুড়ে: তিনি সবার মৃত্যু ঘটাবেন, তারপর আগের ও পরের সবাইকে একত্র করবেন। দুই বর্ণনাতেই একত্র করা অপেক্ষা করে, যতক্ষণ না কেউ জীবিত থাকে। ফলে শেষ প্রজন্মও প্রথম প্রজন্ম থেকে আলাদা হয়ে দাঁড়িয়ে থাকে না।"
          },
          {
            "en": "This fits the verse just before. In 15:23 Allah says that He gives life and causes death, and that He is the inheritor. Ibn Kathir, explaining that line, says that Allah will inherit the earth and everyone on it, and that to Him they will return. When every heir has died, the inheritance is His alone. The gathering in 15:25 then follows as the next step: those whom He caused to die are the very ones He brings back and assembles.",
            "bn": "এটা ঠিক আগের আয়াতের সঙ্গে মিলে যায়। ১৫:২৩ আয়াতে আল্লাহ বলেন, তিনিই জীবন দেন, মৃত্যু ঘটান, আর তিনিই উত্তরাধিকারী। ইবন কাসীর সেই কথার ব্যাখ্যায় বলেন, পৃথিবী আর তার উপর যারা আছে সবার উত্তরাধিকারী হবেন আল্লাহ, আর তাঁর কাছেই সবাই ফিরে যাবে। প্রত্যেক উত্তরাধিকারী যখন মারা যায়, মালিকানা তখন শুধু তাঁর। ১৫:২৫ আয়াতের একত্র করা আসে এর পরের ধাপ হিসেবে। যাদের তিনি মৃত্যু দিয়েছিলেন, তাদেরই তিনি ফিরিয়ে এনে জড়ো করবেন।"
          },
          {
            "en": "As-Sa'di answers the question a listener might raise about bodies long gone. Allah, he writes, knows what the earth diminishes of them and where their parts have been scattered, a phrase that matches the wording of 50:4. His power is not defeated by anything that might seem to defeat it, so He brings His servants back as a new creation and gathers them to Himself. The knowledge of 15:24 and the power of 15:23 meet in the gathering of 15:25.",
            "bn": "যে দেহ বহু আগে মাটিতে মিশে গেছে, তার ব্যাপারে শ্রোতার মনে প্রশ্ন জাগতে পারে। সা'দী তার জবাব দেন। তিনি লেখেন, মাটি তাদের কতটুকু ক্ষয় করেছে আর তাদের দেহের অংশ কোথায় কোথায় ছড়িয়ে গেছে, আল্লাহ তা জানেন। কথাটা ৫০:৪ আয়াতের শব্দের সঙ্গে মিলে যায়। যা কিছু তাঁর ক্ষমতাকে অক্ষম করে দিতে পারে বলে মনে হয়, তার কোনোটিই তা পারে না। তাই তিনি তাঁর বান্দাদের নতুন করে সৃষ্টি করবেন আর নিজের কাছে একত্র করবেন। ১৫:২৪ আয়াতের জ্ঞান আর ১৫:২৩ আয়াতের ক্ষমতা মিলিত হয় ১৫:২৫ আয়াতের একত্র করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Together for a Reckoning",
          "bn": "হিসাবের জন্যই একত্র"
        },
        "p": [
          {
            "en": "The verse names the gathering but not its purpose. Two commentators supply it in identical words. The Muyassar reads: and your Lord will gather them for the reckoning and the recompense. Al-Qurtubi, in a note of a single line, says the same: He gathers them, that is, for the reckoning and the recompense. The gathering is not a crowd assembled for its own sake. People are brought together so that what they did can be weighed and repaid.",
            "bn": "আয়াতটি একত্র করার কথা বলে, কিন্তু কেন, তা বলে না। দুজন তাফসীরকার হুবহু একই শব্দে সেটা জুড়ে দেন। মুয়াসসারে আছে: তোমার রব তাদের একত্র করবেন হিসাব আর প্রতিদানের জন্য। কুরতুবীর এক লাইনের টীকাতেও একই কথা: তিনি তাদের একত্র করবেন, অর্থাৎ হিসাব আর প্রতিদানের জন্য। এ একত্র করা নিছক ভিড় জমানো নয়। মানুষকে জড়ো করা হবে, যাতে তাদের আমল ওজন করে তার প্রতিদান দেওয়া যায়।"
          },
          {
            "en": "As-Sa'di draws the recompense out of the name Wise itself. Under that name he writes that Allah repays every doer by his deed: if good, then good, and if evil, then evil. Read with at-Tabari's people of obedience and people of disobedience, the picture is complete. Both groups stand in the same gathering, under the same Lord, and neither is overlooked. What separates them on that Day is not where they stood in this world but what they brought with them.",
            "bn": "সা'দী প্রতিদানের কথাটা বের করে আনেন ‘প্রজ্ঞাময়’ নাম থেকেই। এ নামের ব্যাখ্যায় তিনি লেখেন, আল্লাহ প্রত্যেক আমলকারীকে তার আমল অনুযায়ী প্রতিদান দেন: ভালো হলে ভালো, মন্দ হলে মন্দ। তাবারী যে আনুগত্যকারী আর নাফরমানদের কথা বলেছিলেন, তার পাশে রাখলে ছবিটা পূর্ণ হয়। দুই দলই একই সমাবেশে দাঁড়াবে, একই রবের সামনে। কাউকেই উপেক্ষা করা হবে না। সেদিন তাদের মধ্যে পার্থক্য গড়বে দুনিয়ায় কে কোথায় দাঁড়িয়ে ছিল তা নয়, বরং সঙ্গে কী নিয়ে এসেছে তা।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised as One Died",
          "bn": "যে অবস্থায় মৃত্যু, সে অবস্থায় ওঠা"
        },
        "p": [
          {
            "en": "Al-Baghawi closes his note on this verse with a narration from Jabir (RA), which he relates through his own chain via al-A'mash and Abu Sufyan. The same report, by the same route, is in Sahih Muslim (2878), where Jabir says: \"I heard Allah's Apostle (ﷺ) as saying. Every servant would be raised (in the same very state) in which he dies.\" Muslim includes it in his Sahih. He does not connect it to this verse; the link is al-Baghawi's choice to set it here.",
            "bn": "বাগাভী এই আয়াতের টীকা শেষ করেন জাবির (রাঃ)-এর একটি বর্ণনা দিয়ে, যা তিনি নিজের সনদে আ'মাশ ও আবু সুফিয়ানের মাধ্যমে বর্ণনা করেন। একই বর্ণনা একই সূত্রে সহীহ মুসলিমে (২৮৭৮) আছে। সেখানে জাবির (রাঃ) বলেন: আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি, প্রত্যেক বান্দাকে সেই অবস্থায় ওঠানো হবে, যে অবস্থায় সে মারা যায় (আমাদের অনুবাদ)। ইমাম মুসলিম হাদীসটি তাঁর সহীহ গ্রন্থে এনেছেন। তবে তিনি একে এই আয়াতের সঙ্গে যুক্ত করেননি। এখানে তা রাখার সিদ্ধান্ত বাগাভীর।"
          },
          {
            "en": "Placed beside the verse, the hadith fills in what the gathering looks like for one person. The Lord who knows those who went ahead and those who stayed behind brings each back as he was at the end. That is a reason to look at one's own state now, not at anyone else's. The hadith gives no one a way to know how another person died inwardly, and it licenses no verdict on the dead. Their end, like their count, is with the One who knows it.",
            "bn": "আয়াতের পাশে রাখলে হাদীসটি দেখায়, একজন মানুষের জন্য একত্র হওয়াটা কেমন হবে। যে রব জানেন কারা আগে গেছে আর কারা পেছনে রয়ে গেছে, তিনি প্রত্যেককে ফিরিয়ে আনবেন জীবনের শেষে সে যেমন ছিল তেমন অবস্থায়। এ কথা নিজের এখনকার অবস্থার দিকে তাকানোর কারণ, অন্য কারও দিকে নয়। অন্য কেউ ভেতরে ভেতরে কোন অবস্থায় মারা গেছে, তা জানার কোনো উপায় হাদীসটি দেয় না। মৃতদের ব্যাপারে কোনো রায় দেওয়ার অনুমতিও দেয় না। তাদের শেষ পরিণতি, তাদের সংখ্যার মতোই, তাঁর কাছে, যিনি তা জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wise in Every Life and Death",
          "bn": "প্রতিটি জন্ম-মৃত্যুতে প্রজ্ঞা"
        },
        "p": [
          {
            "en": "The verse ends with two names, and at-Tabari preserves an early explanation of both. Dawud ibn Abi Hind said he heard 'Amir ash-Sha'bi explain innahu hakimun 'alim this way: your Lord is wise in His ordering of His creation, in giving them life when He gives them life and in making them die when He makes them die. Wisdom here is not abstract. It is tied to the two events the passage has just named in 15:23, the giving of life and the taking of it.",
            "bn": "আয়াতটি শেষ হয় দুটি নামে, আর তাবারী দুটিরই একটি প্রাচীন ব্যাখ্যা সংরক্ষণ করেছেন। দাউদ ইবন আবী হিন্দ বলেন, তিনি আমির আশ-শা'বীকে ‘ইন্নাহু হাকীমুন আলীম’-এর ব্যাখ্যা এভাবে করতে শুনেছেন: তোমার রব তাঁর সৃষ্টির ব্যবস্থাপনায় প্রজ্ঞাময়। যখন তাদের জীবন দেন, তখন জীবন দেওয়ায়, আর যখন মৃত্যু দেন, তখন মৃত্যু দেওয়ায়। এখানে প্রজ্ঞা কোনো বিমূর্ত ধারণা নয়। তা বাঁধা আছে সেই দুটি ঘটনার সঙ্গে, যা ঠিক আগে ১৫:২৩ আয়াতে এসেছে: জীবন দেওয়া আর জীবন ফিরিয়ে নেওয়া।"
          },
          {
            "en": "The other commentators give the name its general sense. The Muyassar says simply: wise in His ordering. Al-Qurtubi and as-Sa'di both say that the Wise puts every thing in its place, and as-Sa'di adds that He gives each thing its proper station. Taken together, these explain why a gathering follows a death. A life is given at its time, ended at its time, and then brought to where its deeds are set right.",
            "bn": "অন্য তাফসীরকারেরা নামটির সাধারণ অর্থ ধরেন। মুয়াসসার শুধু বলে: তাঁর ব্যবস্থাপনায় প্রজ্ঞাময়। কুরতুবী আর সা'দী দুজনেই বলেন, প্রজ্ঞাময় তিনি, যিনি প্রতিটি জিনিসকে তার জায়গায় রাখেন। সা'দী আরও যোগ করেন, তিনি প্রতিটি জিনিসকে তার উপযুক্ত অবস্থানে বসান। সব মিলিয়ে বোঝা যায়, মৃত্যুর পরে কেন একত্র করা আসে। একটা জীবন দেওয়া হয় তার সময়ে, শেষ হয় তার সময়ে। তারপর তাকে আনা হয় সেই জায়গায়, যেখানে তার আমলের হিসাব ঠিক করা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Number and the Deeds",
          "bn": "সংখ্যা আর আমল দুটোই জানা"
        },
        "p": [
          {
            "en": "On the second name ash-Sha'bi continues: knowing their number and their deeds, the living among them and the dead, the one who went ahead and the one who stayed behind. The Muyassar says: knowing, nothing is hidden from Him. Al-Baghawi adds a short clause after the verse, according to what He knows of them, so that the gathering proceeds on His knowledge. At-Tabari closes with Qatada: all of those Allah has known, meaning those who went ahead and those who stayed behind.",
            "bn": "দ্বিতীয় নামের ব্যাখ্যায় শা'বী বলে চলেন: তিনি তাদের সংখ্যা আর আমল জানেন। তাদের মধ্যে কে জীবিত, কে মৃত, কে আগে গেছে আর কে পেছনে রয়ে গেছে, সব জানেন। মুয়াসসার বলে: তিনি সর্বজ্ঞ, তাঁর কাছে কিছুই গোপন নয়। বাগাভী আয়াতের পরে ছোট্ট একটি কথা জুড়ে দেন: তাদের ব্যাপারে তিনি যা জানেন, সে অনুযায়ী। অর্থাৎ একত্র করা চলবে তাঁর জ্ঞানের ভিত্তিতে। তাবারী শেষ করেন কাতাদার কথা দিয়ে: এদের সবাইকে আল্লাহ জানেন, মানে যারা আগে গেছে আর যারা পেছনে রয়ে গেছে।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement, relays from Ibn Jarir a conversation on the verse before. 'Awn ibn 'Abdullah was discussing 15:24 with Muhammad ibn Ka'b, and it was said that it refers to the rows of prayer. Muhammad ibn Ka'b said it was not so: those who went ahead are the dead and the slain, those who stay behind are those yet to be created. His answer ends with this verse, and 'Awn said: may Allah help you and reward you with good.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইবন জারীর থেকে আগের আয়াত নিয়ে একটি আলাপ উদ্ধৃত করে। আওন ইবন আবদুল্লাহ ১৫:২৪ আয়াত নিয়ে মুহাম্মাদ ইবন কা'বের সঙ্গে কথা বলছিলেন। বলা হলো, আয়াতটি নামাজের কাতার প্রসঙ্গে। মুহাম্মাদ ইবন কা'ব বললেন, ব্যাপারটা তা নয়। যারা আগে গেছে তারা মৃত ও নিহত, আর যারা পেছনে আছে তারা এখনো সৃষ্টি হয়নি। তাঁর জবাব শেষ হয় এই আয়াত দিয়ে। আওন বললেন: আল্লাহ আপনাকে তাওফীক দিন আর উত্তম প্রতিদান দিন।"
          },
          {
            "en": "For Muhammad ibn Ka'b, then, 15:25 shows what 15:24 means: the generations Allah knows are the generations He will gather. The Arabic Ibn Kathir under this verse keeps only 'Awn's closing words of approval. The rows reading and the other views on al-mustaqdimin, of which Ma'arif al-Qur'an lists five from the early authorities, belong to 15:24 and are not argued here. This verse is about the gathering itself.",
            "bn": "মুহাম্মাদ ইবন কা'বের কাছে তাই ১৫:২৫ আয়াতই দেখিয়ে দেয় ১৫:২৪ আয়াতের অর্থ। যে প্রজন্মগুলোকে আল্লাহ জানেন, সেই প্রজন্মগুলোকেই তিনি একত্র করবেন। এই আয়াতের নিচে আরবি ইবন কাসীরে শুধু আওনের শেষ সমর্থনের কথাটুকু রয়ে গেছে। কাতারের ব্যাখ্যা আর ‘আল-মুসতাকদিমীন’ নিয়ে অন্য মতগুলো, যার পাঁচটি মাআরিফুল কুরআন প্রথম যুগের আলেমদের থেকে উল্লেখ করেছে, সেগুলো ১৫:২৪ আয়াতের আলোচনা। এখানে সে বিতর্ক তোলা হচ্ছে না। এ আয়াতের বিষয় একত্র করা নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Living as One Who Is Counted",
          "bn": "গোনা মানুষের মতো বাঁচা"
        },
        "p": [
          {
            "en": "The verse is addressed first to the Prophet ﷺ, and through him to everyone who recites it. Its comfort and its warning are the same sentence. Nobody who has died is lost, not even a grandparent in an unmarked grave. Each is counted, and each will be brought back. And nobody alive is overlooked either. The one who reads this verse today is among those who stayed behind, and will one day be among those who went ahead.",
            "bn": "আয়াতটি প্রথমে নবী ﷺ-কে সম্বোধন করে, আর তাঁর মাধ্যমে প্রত্যেক তিলাওয়াতকারীকে। এর সান্ত্বনা আর সতর্কবাণী একই বাক্যে। যে মারা গেছে, সে হারিয়ে যায়নি, নামহীন কবরে শুয়ে থাকা দাদা-নানাও নয়। প্রত্যেককে গোনা হয়েছে, প্রত্যেককে ফিরিয়ে আনা হবে। আর জীবিতদের কেউও উপেক্ষিত নয়। আজ যিনি এ আয়াত পড়ছেন, তিনি পেছনে রয়ে যাওয়াদের একজন। একদিন তিনিও হবেন আগে চলে যাওয়াদের একজন।"
          },
          {
            "en": "If the gathering is for a reckoning, and if each person is raised in the state in which he died, then the question the verse leaves is practical. What state am I keeping myself in now? The Wise puts every thing in its place, and the Knowing has every deed. A believer does not answer that with fear that changes nothing, but by mending what can still be mended, today, while he is still among those who stayed behind.",
            "bn": "একত্র করা যদি হিসাবের জন্য হয়, আর প্রত্যেককে যদি সেই অবস্থায় ওঠানো হয় যে অবস্থায় সে মারা গেছে, তাহলে আয়াতটি যে প্রশ্ন রেখে যায় তা খুব বাস্তব। আমি এখন নিজেকে কোন অবস্থায় রাখছি? প্রজ্ঞাময় প্রতিটি জিনিসকে তার জায়গায় রাখেন, আর সর্বজ্ঞের কাছে প্রতিটি আমলের খবর আছে। মুমিন এর জবাব দেয় না এমন ভয় দিয়ে, যা কিছুই বদলায় না। জবাব দেয় যা এখনো শোধরানো যায় তা শুধরে নিয়ে, আজই, যতক্ষণ সে পেছনে রয়ে যাওয়াদের দলে আছে।"
          }
        ]
      }
    ]
  },
  "15:26": {
    "sections": [
      {
        "h": {
          "en": "From the Gathering to Origins",
          "bn": "হাশরের কথা থেকে শুরুর কথায়"
        },
        "p": [
          {
            "en": "Wa-laqad khalaqna al-insana min salsalin min hama'in masnun: and We certainly created man from salsal, from hama' masnun. The verses before it have been counting what Allah holds in His hand: the winds and the rain in 15:22, life, death and the final inheritance in 15:23, knowledge of those who went before and those still to come in 15:24, and the gathering of them all in 15:25. Having said where people end, the surah turns to where the first of them began, and opens the story of Adam (AS) and Iblis that runs on through the passage.",
            "bn": "ওয়া লাকাদ খালাকনাল ইনসানা মিন সালসালিন মিন হামাইম মাসনূন: আর আমি অবশ্যই মানুষকে সৃষ্টি করেছি সালসাল থেকে, হামা মাসনূন থেকে। আগের আয়াতগুলো গুনে গুনে দেখাচ্ছিল, কী কী আল্লাহর হাতে। ১৫:২২ আয়াতে বাতাস আর বৃষ্টি, ১৫:২৩ আয়াতে জীবন, মৃত্যু আর শেষ উত্তরাধিকার, ১৫:২৪ আয়াতে আগে যারা চলে গেছে আর পরে যারা আসবে তাদের সবার খবর, ১৫:২৫ আয়াতে সবাইকে একত্র করা। মানুষের শেষ ঠিকানা কোথায়, তা বলার পর সূরা ফিরে যায় প্রথম মানুষের শুরুর কথায়। এখান থেকেই শুরু হয় আদম (আঃ) আর ইবলীসের কাহিনি, যা গোটা অংশজুড়ে চলতে থাকে।"
          },
          {
            "en": "Every commentator consulted for this verse takes al-insan here to mean Adam (AS). At-Tabari, al-Qurtubi, al-Baghawi and as-Sa'di say so in words, and the Muyassar writes his name straight into its paraphrase. As-Sa'di reads the whole passage as Allah recalling His favour and kindness to our father Adam, and what befell him from his enemy Iblis. Folded inside the story, he says, is a warning to us against that enemy's evil and the trials he brings.",
            "bn": "এ আয়াতের যে কটি তাফসীর হাতে আছে, সবকটিই বলছে, এখানে আল-ইনসান মানে আদম (আঃ)। তাবারী, কুরতুবী, বাগাভী আর সা'দী কথাটা সরাসরি বলেছেন, আর মুয়াসসার তো ব্যাখ্যার ভেতরে তাঁর নামই বসিয়ে দিয়েছে। সা'দীর চোখে পুরো অংশে আল্লাহ আমাদের পিতা আদমের প্রতি তাঁর নিয়ামত ও অনুগ্রহের কথা মনে করিয়ে দিচ্ছেন, আর জানাচ্ছেন তাঁর শত্রু ইবলীসের হাতে তাঁর উপর কী ঘটেছিল। তিনি বলেন, এ কাহিনির ভেতরেই আমাদের জন্য সতর্কবাণী গাঁথা আছে: সেই শত্রুর অনিষ্ট আর তার ফিতনা থেকে সাবধান থাকতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clay That Rings When Tapped",
          "bn": "টোকা দিলে যে মাটি বাজে"
        },
        "p": [
          {
            "en": "Salsal first. At-Tabari opens by saying that the people of interpretation differed over it. Some said it is dry clay that no fire has touched: tap it and it sounds, and you hear its salsala, its ringing. He brings this from Qatadah, and from Mujahid as simply dry earth. From Ibn Abbas he brings pictures of how such clay comes about: water falls on good earth and then draws back from it, the ground cracks, and it turns into something like thin potsherds. In another report Ibn Abbas calls it dry earth that is wetted after it has dried.",
            "bn": "প্রথমে সালসাল। তাবারী শুরুতেই জানান, তাফসীরবিদেরা এর অর্থ নিয়ে একমত হননি। কারও কারও মতে এ হলো শুকনো মাটি, যাকে আগুন ছোঁয়নি। টোকা দিলে শব্দ করে, তার সালসালা বা ঠনঠন আওয়াজ কানে আসে। এ কথা তিনি আনেন কাতাদা থেকে, আর মুজাহিদ থেকে আনেন কেবল শুকনো মাটি অর্থটি। ইবন আব্বাস থেকে তিনি আনেন এমন মাটি কীভাবে তৈরি হয় তার ছবি: ভালো মাটির উপর পানি পড়ে, তারপর সরে যায়, মাটি ফেটে যায়, আর হয়ে ওঠে পাতলা খোলামকুচির মতো। আরেক বর্ণনায় ইবন আব্বাস বলেন, এ হলো এমন মাটি, যা শুকিয়ে যাওয়ার পর আবার ভেজানো হয়েছে।"
          },
          {
            "en": "The others agree in substance. Ad-Dahhak, in at-Tabari, calls it hard clay with sand mixed in. Al-Qurtubi gives the definition of Abu Ubayda: pure clay mixed with sand, so that it rings when it dries, and once it is baked in fire it becomes fakhkhar, pottery. He calls this the view of most of the commentators. Al-Baghawi reports Ibn Abbas describing clay from which the water has drained away, so that it cracked and rattles when it is moved. The Muyassar and as-Sa'di both write the sound into their paraphrase, and as-Sa'di says it rang like pottery.",
            "bn": "বাকিরাও মূল কথায় একমত। তাবারীর বর্ণনায় দাহহাক একে বলেন বালি মেশানো শক্ত মাটি। কুরতুবী আনেন আবু উবাইদার সংজ্ঞা: বালি মেশানো খাঁটি মাটি, যা শুকালে ঠনঠন করে বাজে, আর আগুনে পোড়ালে হয় ফাখখার, মানে পোড়ামাটির পাত্র। কুরতুবীর মতে অধিকাংশ তাফসীরকারের কথা এটাই। বাগাভী ইবন আব্বাসের বর্ণনা আনেন: এমন মাটি, যার পানি শুকিয়ে সরে গেছে, ফলে তা ফেটে গেছে, আর নাড়া দিলে খটখট করে। মুয়াসসার আর সা'দী দুজনেই ব্যাখ্যায় শব্দের কথাটা রেখেছেন। সা'দী বলেন, সে মাটি বাজত পোড়ামাটির পাত্রের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Clay Gone Off",
          "bn": "নাকি পচে যাওয়া মাটি"
        },
        "p": [
          {
            "en": "Against this stands a second reading. Mujahid, by a chain at-Tabari gives through Ibn Abi Najih, said salsal is al-muntin, what stinks, though the same Mujahid is also reported as saying dry earth. At-Tabari explains how those who held it took the word: from the Arab saying salla al-lahmu and asalla, when meat goes off, both forms being in use. Al-Baghawi and al-Qurtubi add that the grammarian al-Kisa'i chose this reading. Al-Qurtubi notes that on this account salsal is salal at root, with a lam changed into a sad.",
            "bn": "এর বিপরীতে আছে দ্বিতীয় একটি পাঠ। ইবন আবী নাজীহের মাধ্যমে তাবারী যে সূত্র দেন, তাতে মুজাহিদ বলেন, সালসাল মানে আল-মুনতিন, যা দুর্গন্ধ ছড়ায়। অবশ্য এই মুজাহিদ থেকেই শুকনো মাটির অর্থও বর্ণিত আছে। যারা এ মত নিয়েছেন তারা শব্দটা কোথা থেকে ধরেছেন, তাবারী তা বুঝিয়ে দেন। আরবরা মাংস পচে গেলে বলে সাল্লাল লাহমু, আবার আসাল্লা, দুটো রূপই চলে। বাগাভী আর কুরতুবী যোগ করেন, ব্যাকরণবিদ কিসাঈ এই পাঠটিই বেছে নিয়েছিলেন। কুরতুবী বলেন, এ মত অনুযায়ী সালসালের মূল রূপ সালাল, যার একটি লাম বদলে সাদ হয়ে গেছে।"
          },
          {
            "en": "At-Tabari then decides. The more fitting reading, he says, is the one with sound, because Allah described the same material elsewhere: He created man from salsal like fakhkhar (55:14), likening it to pottery in its dryness. Had the meaning been putrid, He would not have likened it to pottery, since pottery does not stink and so cannot be the likeness for something that does. Ibn Kathir reaches the same side more briefly: the apparent sense matches 55:14, and explaining a verse by a verse is more fitting. Yet both record Mujahid's view by name, and al-Kisa'i's choice still stands in al-Baghawi and al-Qurtubi.",
            "bn": "এরপর তাবারী নিজের রায় দেন। তাঁর মতে আওয়াজের অর্থটাই বেশি মানানসই। কারণ আল্লাহ অন্য জায়গায় একই উপাদানের বর্ণনা দিয়েছেন: তিনি মানুষকে সৃষ্টি করেছেন ফাখখারের মতো সালসাল থেকে (৫৫:১৪)। শুকনো হওয়ার দিক থেকেই আল্লাহ একে পোড়ামাটির পাত্রের সঙ্গে তুলনা করেছেন। অর্থ যদি পচা দুর্গন্ধ হতো, তবে পোড়ামাটির সঙ্গে তুলনা আসত না। পোড়ামাটিতে তো দুর্গন্ধ নেই, তাই দুর্গন্ধের উপমা হিসেবে তাকে টানা যায় না। ইবন কাসীরও আরও সংক্ষেপে একই দিকে যান: বাহ্যিক অর্থ ৫৫:১৪ আয়াতের সঙ্গে মেলে, আর আয়াত দিয়ে আয়াতের ব্যাখ্যাই বেশি উপযুক্ত। তবু দুজনেই মুজাহিদের মত তাঁর নাম ধরে উল্লেখ করেছেন, আর কিসাঈর পছন্দ বাগাভী ও কুরতুবীর কিতাবে আজও লেখা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dark Mud, Many Readings",
          "bn": "কালো কাদার নানা পাঠ"
        },
        "p": [
          {
            "en": "Then min hama'in masnun. Al-Qurtubi reads this min as naming the kind of salsal it was, the way one says I took this from a man of the Arabs, and Ibn Kathir glosses it the same way: the salsal came from hama'. Hama', at-Tabari says, is the plural of ham'a, clay that has changed towards black. Al-Baghawi and al-Qurtubi both call it black clay, and al-Qurtubi lists the words that grow from it, as when a well fills with this black silt or is cleared of it. Ibn Kathir glosses it simply as clay. The real dispute lies in masnun.",
            "bn": "এরপর মিন হামাইম মাসনূন। কুরতুবী বলেন, এই মিন বলে দিচ্ছে সালসাল কোন জাতের ছিল, যেমন কেউ বলে, এটা আমি আরবদের একজনের কাছ থেকে নিয়েছি। ইবন কাসীরের ব্যাখ্যাও তাই: সালসাল এসেছে হামা থেকে। তাবারী বলেন, হামা শব্দটি হামআর বহুবচন, মানে যে মাটি বদলে কালচে হয়ে গেছে। বাগাভী আর কুরতুবী দুজনেই একে বলেন কালো মাটি। কুরতুবী এ শব্দ থেকে তৈরি আরও কিছু শব্দ দেখান, যেমন কুয়ায় এই কালো পলি জমে যাওয়া বা তা তুলে ফেলার শব্দ। ইবন কাসীর একে শুধু মাটি বলেই ব্যাখ্যা করেন। আসল মতভেদ মাসনূন শব্দে।"
          },
          {
            "en": "Most reports make it altered. At-Tabari glosses masnun as al-mutaghayyir, the changed, and brings from Ibn Abbas, Mujahid, Qatadah and ad-Dahhak that it is what has gone putrid. Elsewhere Ibn Abbas calls it wetted earth gone foul that was then made salsal like pottery. Al-Qurtubi traces the sense to asana al-ma', said of water that has turned, and also gives al-Farra's root: sanantu al-hajara, I rubbed stone on stone, whose scrapings are foul, the root that gives misann, a whetstone. At-Tabari reports that same explanation from an unnamed Kufan scholar.",
            "bn": "বেশির ভাগ বর্ণনায় এর অর্থ বদলে যাওয়া। তাবারী মাসনূনের ব্যাখ্যা দেন আল-মুতাগাইয়ির, মানে যা বদলে গেছে। ইবন আব্বাস, মুজাহিদ, কাতাদা আর দাহহাক থেকে তিনি আনেন, এর মানে পচে যাওয়া। আরেক জায়গায় ইবন আব্বাস বলেন, ভেজা মাটি পচে গন্ধ হয়ে গিয়েছিল, পরে তাকে পোড়ামাটির মতো সালসাল বানানো হয়। কুরতুবী অর্থটা খুঁজে পান আসানাল মা কথায়, অর্থাৎ পানি নষ্ট হয়ে যাওয়া। তিনি ফাররার দেওয়া মূলও আনেন: সানানতুল হাজারা, পাথরে পাথর ঘষলাম। সেই ঘষা থেকে যা বেরোয় তা দুর্গন্ধময়, আর এ মূল থেকেই মিসান্ন, মানে শান দেওয়ার পাথর। তাবারী এই ব্যাখ্যাই আনেন কূফার এক নাম-না-বলা আলিম থেকে।"
          },
          {
            "en": "Others read it differently. Ibn Kathir takes masnun as smooth, citing a poet who walked with his beloved over marble that was masnun, polished and sleek, and al-Qurtubi quotes the same line as rubbed smooth. Abu Ubayda, in al-Baghawi and al-Qurtubi, took it as poured, from sanantu al-ma', I poured the water, and at-Tabari reports that reading from a Basran grammarian. Ibn Abbas, in the report of Ali ibn Abi Talha, called it moist clay. Al-Qurtubi says this comes to the same thing, since only what is moist can be poured, and he quotes an-Nahhas calling it a good view.",
            "bn": "অন্যরা ভিন্নভাবে পড়েছেন। ইবন কাসীর মাসনূন মানে নেন মসৃণ। তিনি এক কবির চরণ আনেন, যিনি প্রিয়জনকে নিয়ে হেঁটেছিলেন মাসনূন মার্বেলের উপর দিয়ে, মানে ঘষে চকচকে করা পাথর। কুরতুবীও একই চরণ এনে বলেন, ঘষে মসৃণ করা। বাগাভী আর কুরতুবীর বর্ণনায় আবু উবাইদা একে নিয়েছেন ঢালা অর্থে, সানানতুল মা থেকে, মানে আমি পানি ঢাললাম। তাবারী এ পাঠ বসরার এক ব্যাকরণবিদ থেকে আনেন। আলী ইবন আবী তালহার বর্ণনায় ইবন আব্বাস একে বলেছেন ভেজা মাটি। কুরতুবী বলেন, কথা একই দাঁড়ায়, কারণ ভেজা না হলে কিছু ঢালা যায় না। নাহহাস একে ভালো মত বলেছেন, সেটাও তিনি উল্লেখ করেন।"
          },
          {
            "en": "Two more readings complete the list. Sibawayh, in al-Qurtubi, took masnun as formed, from sunnat al-wajh, the shape of a face, and at-Tabari reports a Basran grammarian who said the same: mud given a complete form, its pattern set. Al-Akhfash, in al-Qurtubi, took it as set upright. At-Tabari himself inclines to altered and says the people of interpretation said much the same. These are the readings in the texts consulted for this verse, with their names attached. This article adds none of its own and settles none of them.",
            "bn": "তালিকা পূর্ণ করে আরও দুটি পাঠ। কুরতুবীর বর্ণনায় সিবাওয়াইহ মাসনূন মানে নিয়েছেন আকার দেওয়া, সুন্নাতুল ওয়াজহ থেকে, অর্থাৎ মুখের গড়ন। তাবারীও বসরার এক ব্যাকরণবিদের কথা আনেন, যিনি একই কথা বলেছেন: পূর্ণ আকার পাওয়া কাদা, যার ছাঁচ স্থির হয়ে গেছে। কুরতুবীর বর্ণনায় আখফাশ একে নিয়েছেন খাড়া করে দাঁড় করানো অর্থে। তাবারী নিজে ঝুঁকেছেন বদলে যাওয়া অর্থের দিকে, আর বলেছেন তাফসীরবিদেরাও প্রায় এ কথাই বলেছেন। এ আয়াতের জন্য সংগ্রহ করা লেখাগুলোতে এই পাঠগুলোই আছে, প্রতিটির সঙ্গে নাম জোড়া। এ লেখা নিজের কোনো পাঠ যোগ করে না, কোনোটির পক্ষে রায়ও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Earth, Mud, Then Ringing Clay",
          "bn": "মাটি, কাদা, তারপর ঠনঠনে মাটি"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets the words in an order. First it was turab, earth, its particles scattered. Then it was wetted and became tin, clay. Then it was left until it went foul and became hama' masnun, altered. Then it dried and became salsal. He gives this as the view of the majority and refers the reader back to his fuller discussion under al-Baqara. Al-Baghawi brings something close from what he calls some of the reports, without naming who narrated them: that Allah left the clay of Adam to ferment until it changed and turned black, and then created Adam from it.",
            "bn": "কুরতুবী শব্দগুলোকে একটা ক্রমে সাজান। প্রথমে ছিল তুরাব, মানে ধুলামাটি, যার কণাগুলো ছড়ানো ছিটানো। তারপর ভিজিয়ে তা হলো তীন, কাদামাটি। তারপর রেখে দেওয়া হলো, পচে গিয়ে তা হলো হামা মাসনূন, বদলে যাওয়া কাদা। তারপর শুকিয়ে হলো সালসাল। কুরতুবী একে জুমহুর বা অধিকাংশের মত বলেছেন, আর বিস্তারিত আলোচনার জন্য পাঠককে সূরা বাকারায় তাঁর লেখার দিকে ফিরিয়ে দিয়েছেন। বাগাভীও কাছাকাছি একটা কথা আনেন। তিনি শুধু বলেন, কোনো কোনো বর্ণনায় আছে, কে বর্ণনা করেছেন তা জানান না: আল্লাহ আদমের মাটিকে খামির হতে রেখে দিয়েছিলেন, যতক্ষণ না তা বদলে কালো হয়ে যায়, তারপর তা থেকে আদমকে সৃষ্টি করেন।"
          },
          {
            "en": "Ibn Abbas, in at-Tabari, gathers words from different verses together: man was created from tin lazib, salsal and hama' masnun. Tin lazib, he says, is sticky, good clay; salsal is the fine clay from which pottery is made; masnun is clay with black silt in it. Tin lazib is the wording of 37:11, and salsal like fakhkhar is the wording of 55:14, which at-Tabari and Ibn Kathir both use to fix the sense here. The Qur'an names turab as well, in 3:59, though the commentators consulted for this verse do not cite that verse here.",
            "bn": "তাবারীর বর্ণনায় ইবন আব্বাস ভিন্ন ভিন্ন আয়াতের শব্দ একসঙ্গে জড়ো করেন: মানুষকে সৃষ্টি করা হয়েছে তীন লাযিব, সালসাল আর হামা মাসনূন থেকে। তাঁর ব্যাখ্যায় তীন লাযিব হলো আঠালো ভালো মাটি, সালসাল হলো সেই মিহি মাটি যা দিয়ে পোড়ামাটির পাত্র বানানো হয়, আর মাসনূন হলো কালো পলি মেশানো মাটি। তীন লাযিব কথাটি ৩৭:১১ আয়াতের, আর ফাখখারের মতো সালসাল কথাটি ৫৫:১৪ আয়াতের। এখানকার অর্থ ঠিক করতে তাবারী ও ইবন কাসীর দুজনেই ৫৫:১৪ ব্যবহার করেছেন। কুরআন ৩:৫৯ আয়াতে তুরাবের কথাও বলে, তবে এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো এখানে সে আয়াত উল্লেখ করেনি।"
          },
          {
            "en": "A word of caution keeps this in proportion. The verse itself names only salsal and hama' masnun. The sequence of steps is al-Qurtubi's reading of how the Qur'an's words fit together, credited by him to the majority; it is not a line of the verse, and the other commentators consulted here do not all spell it out. And none of these texts speaks in the language of modern science, so this article does not either. What the commentators draw from the materials points somewhere else: towards the man made from them, and what was given to him.",
            "bn": "তবে একটু সাবধান থাকা দরকার, যাতে কথাটা মাত্রা না ছাড়ায়। আয়াত নিজে শুধু সালসাল আর হামা মাসনূনের নাম বলে। ধাপের এই ক্রম কুরতুবীর নিজের বোঝা: কুরআনের শব্দগুলো কীভাবে একটার সঙ্গে আরেকটা মেলে, এ তাঁর সেই পাঠ, আর তিনি একে অধিকাংশের মত বলেছেন। এটা আয়াতের কোনো বাক্য নয়। এখানে সংগ্রহ করা অন্য তাফসীরকারেরাও সবাই এ ক্রম খুলে বলেননি। তাছাড়া এসব লেখার কোনোটিই আধুনিক বিজ্ঞানের ভাষায় কথা বলে না, তাই এ লেখাও বলে না। উপাদান থেকে তাফসীরকারেরা যে শিক্ষা টানেন, তা অন্য দিকে নিয়ে যায়: যাকে এসব দিয়ে বানানো হয়েছে তাঁর দিকে, আর তাঁকে যা দেওয়া হয়েছে তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "As It Was Described to You",
          "bn": "যেমন তোমাদের বলে দেওয়া হয়েছে"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English tafsir that groups 15:26 with 15:27, attaches a narration he says is found in the Sahih. Sahih Muslim (2996) records from A'isha (RA) that the Messenger of Allah ﷺ said: The angels were created from light, the jinn were created from a smokeless flame of fire, and Adam was created from what has been described to you. The last clause does not name the material again; it points to a description the listeners already had. The half about the jinn belongs with 15:27 and is left for that verse.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:২৬ আর ১৫:২৭ একসঙ্গে আলোচনা করে। সেখানে তিনি একটি হাদিস আনেন এবং বলেন, এটি সহীহ গ্রন্থে আছে। সহীহ মুসলিম (২৯৯৬) আয়িশা (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বলেছেন: ফেরেশতাদের সৃষ্টি করা হয়েছে নূর থেকে, জিনকে সৃষ্টি করা হয়েছে ধোঁয়াহীন আগুনের শিখা থেকে, আর আদমকে সৃষ্টি করা হয়েছে সেই জিনিস থেকে, যার বর্ণনা তোমাদের দেওয়া হয়েছে। শেষ বাক্যে উপাদানের নাম আবার বলা হয়নি। শ্রোতাদের কাছে যে বর্ণনা আগে থেকেই ছিল, বাক্যটি সেদিকে ইশারা করে। জিনের অংশটুকু ১৫:২৭ আয়াতের বিষয়, তাই সেটা সে আয়াতের জন্য রেখে দেওয়া হলো।"
          },
          {
            "en": "Ibn Kathir closes his comment with the point of it all: the verse is meant to show the noble nature, good essence and pure origin of Adam. That is worth sitting with. The same verse that names ringing clay and altered mud is read by him as a statement of honour, not of lowness. As-Sa'di likewise frames the passage as a favour to our father. Ma'arif al-Qur'an, grouping 15:24 to 15:28, spends its consulted comment on 15:24 and is not used here.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন মূল কথাটি বলে: আয়াতের উদ্দেশ্য আদমের মহৎ স্বভাব, উত্তম সত্তা আর পবিত্র মূলের দিকে ইঙ্গিত করা। কথাটা নিয়ে একটু থামা দরকার। যে আয়াত ঠনঠনে মাটি আর বদলে যাওয়া কাদার নাম নেয়, তিনি সেটাকেই পড়েন সম্মানের ঘোষণা হিসেবে, হীনতার নয়। সা'দীও অংশটিকে আমাদের পিতার প্রতি অনুগ্রহ হিসেবেই সাজান। মাআরিফুল কুরআন ১৫:২৪ থেকে ১৫:২৮ একসঙ্গে আলোচনা করে, কিন্তু সংগ্রহ করা অংশে তার কথা ১৫:২৪ নিয়েই। তাই এখানে তা ব্যবহার করা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Honour That Was Not Mined",
          "bn": "যে সম্মান মাটি খুঁড়ে মেলে না"
        },
        "p": [
          {
            "en": "Put the readings side by side and something plain comes through, whichever of them one follows. Ringing clay or clay gone off, black mud altered or smoothed or poured into a shape: none of it is precious. There is nothing here a person could point to and say, this is why I matter. That is exactly where the verse leaves us. The verses after it go on to what Allah did with this material and how He honoured it, and they have their own place. Here the material is named first, and named plainly, before a word is said about honour.",
            "bn": "পাঠগুলো পাশাপাশি রাখলে, যেটাই মানা হোক, একটা সহজ কথা বেরিয়ে আসে। ঠনঠনে মাটি হোক বা পচে যাওয়া মাটি, কালো কাদা বদলে যাওয়া হোক, মসৃণ হোক বা ছাঁচে ঢালা, এর কোনোটিই দামি নয়। এখানে এমন কিছু নেই যা দেখিয়ে কেউ বলতে পারে, এই কারণেই আমার দাম। আয়াত আমাদের ঠিক এখানেই দাঁড় করিয়ে রাখে। পরের আয়াতগুলো বলবে এই উপাদান দিয়ে আল্লাহ কী করলেন, কীভাবে তাকে সম্মান দিলেন। সেগুলোর আলোচনা তাদের নিজ জায়গায়। এখানে আগে উপাদানের নাম আসে, সোজাসাপ্টা ভাষায়, সম্মানের কথা ওঠার আগেই।"
          },
          {
            "en": "So the honour cannot have come from the clay. Ibn Kathir calls the origin noble and pure while the verse names dry earth and dark mud, and these sit together without strain once the nobility is seen to lie in the Maker and in what He chose to give. For the reader this lowers and lifts at once. It lowers pride, because nobody's material is better than anybody else's. And it lifts, because the dignity a person carries is Allah's gift, and so it is not mine to take away from anyone.",
            "bn": "তাহলে সম্মানটা মাটি থেকে আসতে পারে না। আয়াত বলছে শুকনো মাটি আর কালো কাদার কথা, আর ইবন কাসীর সেই মূলকেই বলছেন মহৎ ও পবিত্র। কথাগুলো পাশাপাশি থাকতে কোনো অসুবিধা হয় না, যদি বোঝা যায় মহত্ত্বটা আছে যিনি বানিয়েছেন তাঁর মধ্যে, আর তিনি যা দিতে চেয়েছেন তার মধ্যে। পাঠকের জন্য এ কথা একসঙ্গে নামিয়েও আনে, তুলেও ধরে। অহংকার নামিয়ে আনে, কারণ কারও উপাদান অন্য কারও চেয়ে ভালো নয়। আবার তুলে ধরে, কারণ মানুষ যে মর্যাদা বহন করে তা আল্লাহর দান। তাই কারও কাছ থেকে তা কেড়ে নেওয়ার অধিকার আমার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Living as Honoured Clay",
          "bn": "সম্মান পাওয়া মাটির জীবন"
        },
        "p": [
          {
            "en": "Some practical turns follow. When I catch myself feeling above someone, for their family, their work, their accent or their income, I can name the verse's materials to myself and ask which of them I think I was spared. When I feel like nothing, after a failure or a sin, I can remember that the honour never rested on the material, so the weakness of the material does not cancel it. And when I speak about other people, including the ones I dislike, I can let the dignity Allah placed in them govern my tongue.",
            "bn": "এ থেকে কিছু কাজের কথা বেরিয়ে আসে। কারও বংশ, পেশা, কথার টান বা আয় দেখে যখন নিজেকে তার চেয়ে উঁচু মনে হয়, তখন আয়াতের উপাদানগুলোর নাম মনে মনে বলে নিজেকে জিজ্ঞেস করতে পারি: এর কোনটা থেকে আমি রেহাই পেয়েছি বলে ভাবছি? কোনো ব্যর্থতা বা গুনাহের পর যখন নিজেকে একেবারে কিছুই না মনে হয়, তখন মনে রাখতে পারি, সম্মান কখনো উপাদানের উপর দাঁড়িয়ে ছিল না। তাই উপাদানের দুর্বলতা সে সম্মান মুছে দেয় না। আর অন্যদের নিয়ে কথা বলার সময়, যাদের পছন্দ করি না তাদের বেলাতেও, আল্লাহ তাদের ভেতরে যে মর্যাদা রেখেছেন তা যেন আমার জিভকে সংযত রাখে।"
          },
          {
            "en": "The verse is not a supplication, but a composed du'a in its spirit, not a transmitted one, might run: O Allah, You created me from clay that rings and mud that changed, and every good in me is from You. Keep me from pride over what I did not make, and from despising what You have honoured. Let me see Your gift in every person I meet, and let my end, like my beginning, be in Your hands. Then the passage moves on, and the reader with it, carrying a clay origin and a given honour.",
            "bn": "আয়াতটি নিজে কোনো দোয়া নয়। তবে এর ভাব থেকে নিজের বানানো একটি দোয়া এমন হতে পারে, যা কোনো হাদিসে বর্ণিত নয়: হে আল্লাহ, আপনি আমাকে সৃষ্টি করেছেন ঠনঠনে মাটি আর বদলে যাওয়া কাদা থেকে, আমার ভেতরের সব ভালো আপনারই দেওয়া। যা আমি নিজে বানাইনি তা নিয়ে অহংকার থেকে আমাকে বাঁচান, আর আপনি যাকে সম্মান দিয়েছেন তাকে তুচ্ছ করা থেকেও। যার সঙ্গেই দেখা হোক, তার মধ্যে আপনার দান দেখার চোখ দিন। আমার শুরুর মতো আমার শেষটাও আপনার হাতেই থাকুক। এরপর অংশটি সামনে এগোয়, পাঠকও এগোয়, সঙ্গে নিয়ে মাটির শুরু আর পাওয়া সম্মান।"
          }
        ]
      }
    ]
  },
  "15:28": {
    "sections": [
      {
        "h": {
          "en": "From Material to Scene",
          "bn": "উপাদান থেকে দৃশ্যে"
        },
        "p": [
          {
            "en": "Wa-idh qala rabbuka lil-mala'ikati inni khaliqun basharan min salsalin min hama'in masnun: and when your Lord said to the angels, I am creating a human being from salsal, from hama' masnun. Two verses earlier, in 15:26, Allah stated the fact: We created man from this clay. 15:27 set the jinn beside him, made before from scorching fire. Now the surah stops stating and starts telling. It opens a scene, with a speaker, a hearer and words spoken, and that scene runs on through the passage that follows.",
            "bn": "ওয়া ইয কালা রাব্বুকা লিল-মালাইকাতি ইন্নী খালিকুম বাশারাম মিন সালসালিম মিন হামাইম মাসনূন: আর যখন তোমার রব ফেরেশতাদের বললেন, আমি সালসাল থেকে, হামা মাসনূন থেকে এক মানুষ সৃষ্টি করছি। দুই আয়াত আগে, ১৫:২৬-এ, আল্লাহ কথাটা জানিয়ে দিয়েছিলেন: আমি মানুষকে এই মাটি থেকে বানিয়েছি। ১৫:২৭ তার পাশে রেখেছে জিনকে, যাকে আগেই লু-হাওয়ার আগুন থেকে বানানো হয়েছিল। এবার সূরা শুধু তথ্য দেওয়া থামিয়ে ঘটনা বলতে শুরু করে। একটা দৃশ্য খোলে, যেখানে একজন বলছেন, অন্যরা শুনছেন, আর কথাগুলো উচ্চারিত হচ্ছে। এই দৃশ্য চলতে থাকে পরের আয়াতগুলো জুড়ে।"
          },
          {
            "en": "Why tell the story here at all? Maududi's Tafhim al-Qur'an, which treats 15:26 to 15:43 together, reads it against the verses before. Those verses described people following ways that would ruin them, and the story is told to warn them that these are the ways of Satan, their lasting enemy. That is his reading of the passage as a whole. This article keeps to the one verse in front of it: the moment before Adam (AS) existed, when his coming was announced, and what that announcement says.",
            "bn": "এখানে কাহিনিটা বলা হলো কেন? মওদূদীর তাফহীমুল কুরআন ১৫:২৬ থেকে ১৫:৪৩ একসঙ্গে আলোচনা করে, আর আগের আয়াতগুলোর আলোয় একে পড়ে। সেসব আয়াতে এমন লোকদের কথা ছিল, যারা ধ্বংসের পথে চলছিল। তাঁর মতে কাহিনিটা তাদের সতর্ক করতে বলা হয়েছে যে এগুলো শয়তানের পথ, যে তাদের চিরকালের শত্রু। এটা পুরো অংশ নিয়ে তাঁর পাঠ। এই লেখা থাকবে সামনের একটি আয়াতেই: আদম (আঃ) অস্তিত্বে আসার আগের সেই মুহূর্ত, যখন তাঁর আগমনের ঘোষণা হলো, আর সেই ঘোষণা আমাদের কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remember It, Messenger",
          "bn": "হে রাসূল, স্মরণ করুন"
        },
        "p": [
          {
            "en": "The verse opens with wa-idh, and when, without saying what comes before the when. At-Tabari supplies it in his first line: Allah is saying to His Prophet Muhammad ﷺ, and remember, O Muhammad, when your Lord said to the angels. The Muyassar writes the same verb into its paraphrase, and remember, O Messenger, and Tafsir al-Jalalayn has and mention when your Lord said. The word rabbuka, your Lord, keeps that address in the verse itself. The scene is being placed before one listener first, to hold in mind and to tell.",
            "bn": "আয়াত শুরু হয় ওয়া ইয দিয়ে, মানে আর যখন। কিন্তু 'যখন'-এর আগে কী, তা বলা নেই। তাবারী প্রথম লাইনেই সেটা পূরণ করেন: আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন, হে মুহাম্মাদ, স্মরণ করুন, যখন আপনার রব ফেরেশতাদের বললেন। মুয়াসসারও তার ব্যাখ্যায় একই ক্রিয়া বসায়: হে রাসূল, স্মরণ করুন। তাফসীরে জালালাইনেও আছে: উল্লেখ করুন, যখন আপনার রব বললেন। রাব্বুকা, তোমার রব, শব্দটাই আয়াতের ভেতরে এই সম্বোধন ধরে রাখে। দৃশ্যটা প্রথমে রাখা হচ্ছে একজন শ্রোতার সামনে, যিনি তা মনে রাখবেন আর অন্যদের শোনাবেন।"
          },
          {
            "en": "Al-Qurtubi says nothing of his own on these words here. He writes that wa-idh qala rabbuka lil-mala'ika has already been treated in al-Baqara, and at 2:30 he does treat it. Idh, he says there, is a particle of time pointing to the past. Abu Ubayda held that it was redundant, meaning simply and your Lord said, and az-Zajjaj, an-Nahhas and, in al-Qurtubi's words, all the commentators rejected that. An-Nahhas gives the reason: idh is a noun, an adverb of time, not a word that gets added for nothing. Al-Qurtubi lists remember when as one way of attaching it.",
            "bn": "কুরতুবী এখানে এই শব্দগুলো নিয়ে নিজে কিছু বলেন না। তিনি লেখেন, ওয়া ইয কালা রাব্বুকা লিল-মালাইকা নিয়ে আলোচনা আগেই সূরা বাকারায় হয়ে গেছে। ২:৩০-এ গিয়ে দেখা যায়, সত্যিই তিনি সেখানে বিস্তারিত বলেছেন। তাঁর কথায়, ইয হলো সময় বোঝানোর শব্দ, যা অতীতের দিকে ইশারা করে। আবু উবায়দা মনে করতেন শব্দটা অতিরিক্ত, অর্থ শুধু 'আর তোমার রব বললেন'। যাজ্জাজ, নাহহাস আর কুরতুবীর ভাষায় সব মুফাসসির এ মত প্রত্যাখ্যান করেছেন। নাহহাস কারণও বলেন: ইয একটি ইসম, সময়বাচক শব্দ, এমনি এমনি জুড়ে দেওয়ার শব্দ নয়। একে যুক্ত করার একটি উপায় হিসেবে কুরতুবী 'স্মরণ কর, যখন' অর্থটি উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Of Before Made",
          "bn": "বানানোর আগেই যাঁর কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a statement of honour, and he places the honour in its timing. Allah, he says, is telling of His tanwih, His raising of Adam's name, by mentioning him among His angels before He created him, and of His honouring him by commanding the angels to prostrate to him. Two honours, then, in his reading: being spoken of in that company before existing at all, and the prostration that follows. The second belongs to the next verse. The first belongs to this verse, and it is easy to read past.",
            "bn": "ইবন কাসীর আয়াতটিকে সম্মানের ঘোষণা হিসেবে পড়েন, আর সম্মানটা দেখেন এর সময়ের মধ্যে। তাঁর কথায়, আল্লাহ এখানে জানাচ্ছেন তাঁর তানবীহের কথা, মানে আদমের নাম উঁচু করার কথা: সৃষ্টি করার আগেই তিনি ফেরেশতাদের মাঝে তাঁর উল্লেখ করেছেন। আর জানাচ্ছেন ফেরেশতাদের সাজদার আদেশ দিয়ে তাঁকে সম্মানিত করার কথা। তাহলে তাঁর পাঠে সম্মান দুটি। অস্তিত্বে আসার আগেই ওই মজলিসে তাঁর কথা ওঠা, আর তার পরের সাজদা। দ্বিতীয়টি পরের আয়াতের বিষয়। প্রথমটি এই আয়াতের, আর সেটা চোখ এড়িয়ে যাওয়া খুব সহজ।"
          },
          {
            "en": "As-Sa'di frames the verse by intent: when Allah willed to create Adam, He said to the angels what the verse says. The announcement comes first and the making after it. Al-Baghawi makes the timing plain in a gloss of two words, inni khaliqun meaning I will create, and the Jalalayn has I am going to create. Khaliq is shaped like a title, a creator, yet these two read it here as something about to happen. The angels are hearing of a creature who does not yet exist.",
            "bn": "সা'দী আয়াতটিকে দেখেন ইচ্ছার দিক থেকে: আল্লাহ যখন আদমকে সৃষ্টি করতে চাইলেন, তখন ফেরেশতাদের সেই কথা বললেন, যা আয়াতে আছে। আগে ঘোষণা, পরে সৃষ্টি। বাগাভী দুই শব্দের ব্যাখ্যায় সময়টা পরিষ্কার করে দেন: ইন্নী খালিকুন মানে আমি সৃষ্টি করব। জালালাইনেও আছে, আমি সৃষ্টি করতে যাচ্ছি। খালিক শব্দের গড়ন যেন কারও পরিচয়, যিনি সৃষ্টি করেন। তবু এই দুজন এখানে একে পড়েন সামনে ঘটতে যাওয়া কাজ হিসেবে। ফেরেশতারা শুনছেন এমন এক সৃষ্টির কথা, যে এখনো অস্তিত্বে আসেনি।"
          },
          {
            "en": "Nothing in the verse asks the angels for anything; it tells them. What the telling does, on Ibn Kathir's reading, is set the human being's arrival inside an honour already given. Before the clay was gathered, before any shape or spirit, the angels had heard that a bashar was coming. As-Sa'di closes his short note by saying the angels then obeyed their Lord's command. The obedience lies ahead, in 15:29 and 15:30; the announcement it answered is here.",
            "bn": "আয়াতে ফেরেশতাদের কাছে কিছু চাওয়া হয়নি, শুধু জানানো হয়েছে। ইবন কাসীরের পাঠে এই জানানোর কাজ হলো মানুষের আগমনকে আগে থেকে দেওয়া এক সম্মানের ভেতরে বসিয়ে দেওয়া। মাটি জড়ো করার আগে, কোনো আকৃতি বা রূহের আগে, ফেরেশতারা শুনে ফেলেছিলেন যে একজন বাশার আসছেন। সা'দী তাঁর ছোট্ট ব্যাখ্যা শেষ করেন এই কথায়: তারপর ফেরেশতারা তাঁদের রবের আদেশ মেনে নিলেন। সেই আনুগত্য সামনে, ১৫:২৯ ও ১৫:৩০-এ। যে ঘোষণার জবাবে তা এসেছিল, সেটা এখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ja'il There, Khaliq Here",
          "bn": "সেখানে জাইল, এখানে খালিক"
        },
        "p": [
          {
            "en": "The Qur'an tells this moment more than once, and the opening words recur. At 2:30 they run wa-idh qala rabbuka lil-mala'ikati inni ja'ilun fi al-ardi khalifa: and when your Lord said to the angels, I am placing on the earth a khalifa. At 38:71 they run idh qala rabbuka lil-mala'ikati inni khaliqun basharan min tin: I am creating a human being from clay. Here the same opening carries salsal and hama' masnun instead. Maududi asks the reader of this passage to compare it with 2:30 to 2:39 and 7:11 to 7:25.",
            "bn": "এই মুহূর্তের কথা কুরআন একাধিকবার বলেছে, আর শুরুর শব্দগুলো ফিরে ফিরে আসে। ২:৩০-এ আছে ওয়া ইয কালা রাব্বুকা লিল-মালাইকাতি ইন্নী জাইলুন ফিল আরদি খালীফা: আর যখন তোমার রব ফেরেশতাদের বললেন, আমি জমিনে এক খলীফা বানাতে যাচ্ছি। ৩৮:৭১-এ আছে ইয কালা রাব্বুকা লিল-মালাইকাতি ইন্নী খালিকুম বাশারাম মিন তীন: আমি মাটি থেকে এক মানুষ সৃষ্টি করছি। এখানে একই শুরুর সঙ্গে এসেছে সালসাল আর হামা মাসনূন। মওদূদী এই অংশের পাঠককে বলেন, ২:৩০ থেকে ২:৩৯ এবং ৭:১১ থেকে ৭:২৫-এর সঙ্গে মিলিয়ে পড়তে।"
          },
          {
            "en": "Al-Qurtubi links the two words. At 2:30 he writes that ja'il there has the sense of khaliq, creating, which at-Tabari reports from Abu Rawq, and he adds a grammatical reason: the word takes a single object here, and that requires the sense of creating. On that reading the announcement in al-Baqara and the announcement here say one thing from two sides. There it is named by role, a khalifa on the earth. Here it is named by kind and by material, a bashar from ringing clay of altered mud.",
            "bn": "কুরতুবী দুটি শব্দকে এক সুতোয় বাঁধেন। ২:৩০-এ তিনি লেখেন, সেখানে জাইল শব্দের অর্থ খালিক, মানে সৃষ্টিকারী। এ কথা তাবারী বর্ণনা করেছেন আবু রাওক থেকে। কুরতুবী ভাষার দিক থেকে একটা কারণও দেন: বাক্যে শব্দটি এখানে কেবল একটি জিনিসের সঙ্গে জুড়েছে, আর তাতে সৃষ্টি করার অর্থই দাঁড়ায়। এই পাঠে বাকারার ঘোষণা আর এখানকার ঘোষণা একই কথা বলে দুই দিক থেকে। সেখানে পরিচয় দেওয়া হয়েছে দায়িত্ব দিয়ে, জমিনে এক খলীফা। এখানে পরিচয় দেওয়া হয়েছে জাত আর উপাদান দিয়ে: বদলে যাওয়া কাদার ঠনঠনে মাটি থেকে এক বাশার।"
          },
          {
            "en": "The tellings also differ in what follows. In al-Baqara the angels answer with a question, and Allah replies that He knows what they do not. Here nothing comes between the announcement and the instruction: 15:29 goes straight on to the proportioning, the breathing of the spirit and the command to fall in prostration, and 38:72 repeats that verse word for word. Each surah takes from the one moment what its own passage needs. Al-Hijr, which began this story by naming the material, keeps the material in the announcement too.",
            "bn": "পরে কী আসে, সেখানেও বর্ণনাগুলো আলাদা। বাকারায় ফেরেশতারা একটা প্রশ্ন নিয়ে জবাব দেন, আর আল্লাহ বলেন, তিনি জানেন যা তারা জানে না। এখানে ঘোষণা আর নির্দেশের মাঝে কিছু নেই। ১৫:২৯ সোজা চলে যায় পূর্ণ গঠন, রূহ ফুঁকে দেওয়া আর সাজদায় পড়ে যাওয়ার আদেশে। ৩৮:৭২ হুবহু সেই আয়াতটিই আবার বলে। একই মুহূর্ত থেকে প্রতিটি সূরা নেয় নিজের আলোচনার যতটুকু দরকার। সূরা হিজর এ কাহিনি শুরু করেছিল উপাদানের নাম দিয়ে, তাই ঘোষণার ভেতরেও উপাদানের কথা ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Being Told",
          "bn": "কাদের শোনানো হলো"
        },
        "p": [
          {
            "en": "The hearers are al-mala'ika, the angels. At 2:30 al-Qurtubi sets out what the word was taken to mean. Ibn Kaysan and others derived malak from mulk, dominion. Abu Ubayda derived it from la'aka, to send; aluka and ma'laka mean a message, and al-Qurtubi quotes Labid on a boy whose mother sent him with an alūk. On that account an angel is, by its very name, one who carries a message. An-Nadr ibn Shumayl, in the same passage, said the Arabs gave the word no derivation at all. Al-Qurtubi records all three and does not choose.",
            "bn": "শ্রোতারা হলেন আল-মালাইকা, ফেরেশতারা। শব্দটির অর্থ নিয়ে কী কী বলা হয়েছে, কুরতুবী তা ২:৩০-এ তুলে ধরেছেন। ইবন কাইসান ও অন্যরা মালাক শব্দটি এনেছেন মুলক থেকে, যার অর্থ রাজত্ব। আবু উবায়দা এনেছেন লাআকা থেকে, যার অর্থ পাঠানো। আলূকা ও মা'লাকা মানে বার্তা। প্রমাণ হিসেবে কুরতুবী লাবীদের কবিতা আনেন, যেখানে এক ছেলেকে তার মা একটা আলূক দিয়ে পাঠিয়েছিল। এই ব্যাখ্যায় ফেরেশতা নামের ভেতরেই আছে বার্তা বহনের অর্থ। একই জায়গায় নাদর ইবন শুমাইলের মত হলো, আরবরা এ শব্দের কোনো মূল ধাতু ধরেনি। কুরতুবী তিনটি মতই উল্লেখ করেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "Al-Qurtubi also reports, from those he calls the people of meanings, why the angels were addressed at all. Allah spoke to them, they said, not for consultation, but to bring out what was in them, their sight of their own worship, glorification and sanctifying, and then He returned them to their proper measure by saying, prostrate to Adam. That is one reading, reported by al-Qurtubi on 2:30, not a ruling on the matter. Still, it fits the verse here: nothing is asked of the angels, and the instruction that follows is to bow.",
            "bn": "কেন ফেরেশতাদের সম্বোধন করা হলো, সে বিষয়ে কুরতুবী একদল আলেমের কথা বর্ণনা করেন, যাদের তিনি বলেন অর্থের বিশেষজ্ঞ। তাঁদের মতে আল্লাহ পরামর্শ চাওয়ার জন্য ফেরেশতাদের সঙ্গে কথা বলেননি। বরং তাঁদের ভেতরে যা ছিল তা বের করে আনার জন্য: নিজেদের ইবাদত, তাসবীহ আর তাকদীসের দিকে তাঁদের নিজস্ব দৃষ্টি। তারপর 'আদমকে সাজদা কর' বলে তিনি তাঁদের ফিরিয়ে দিলেন তাঁদের যথাযথ মাপে। এটি একটি পাঠ, যা কুরতুবী ২:৩০-এর আলোচনায় বর্ণনা করেছেন, চূড়ান্ত মীমাংসা নয়। তবু এখানকার আয়াতের সঙ্গে এটা মেলে: ফেরেশতাদের কাছে কিছু চাওয়া হয়নি, আর পরের নির্দেশ হলো সাজদায় পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "The Material Said Aloud",
          "bn": "উপাদানের কথা প্রকাশ্যে"
        },
        "p": [
          {
            "en": "Min salsalin min hama'in masnun appears three times in this passage: in 15:26, where Allah states what man was made from, here in the words spoken to the angels, and in 15:33, in another mouth. The readings of each word, ringing clay or clay gone off, mud altered or smoothed or poured, were set out under 15:26 and are not repeated here. What is new in this verse is who hears them. The material is not whispered or left for later. It is named in the announcement itself, before the honour is spoken.",
            "bn": "মিন সালসালিম মিন হামাইম মাসনূন কথাটি এই অংশে তিনবার এসেছে। ১৫:২৬-এ, যেখানে আল্লাহ জানান মানুষকে কী দিয়ে বানানো হয়েছে। এখানে, ফেরেশতাদের শোনানো কথায়। আর ১৫:৩৩-এ, অন্য একজনের মুখে। প্রতিটি শব্দের নানা ব্যাখ্যা, ঠনঠনে মাটি না পচে যাওয়া মাটি, বদলে যাওয়া কাদা না মসৃণ বা ছাঁচে ঢালা কাদা, ১৫:২৬-এর আলোচনায় এসে গেছে। এখানে সেগুলো আর বলা হবে না। এ আয়াতে নতুন হলো, কথাগুলো কারা শুনছেন। উপাদানের কথা ফিসফিস করে বলা হয়নি, পরের জন্যও রেখে দেওয়া হয়নি। সম্মানের কথা আসার আগেই ঘোষণার ভেতরে তার নাম নেওয়া হয়েছে।"
          },
          {
            "en": "The short commentaries keep the wording plain. The Muyassar paraphrases: I am creating an insan, a human being, from dry clay, and this dry clay is from black clay changed in colour. The Jalalayn has a mortal out of dry clay drawn from a malleable mud. The Muyassar's choice of insan for bashar ties this verse back to al-insan in 15:26: the creature announced is the creature already named. This article draws no claim of modern science from the verse, for or against any theory; the reflection it offers lies elsewhere.",
            "bn": "ছোট তাফসীরগুলো কথাটা সাদামাটা রাখে। মুয়াসসারের ব্যাখ্যা: আমি শুকনো মাটি থেকে এক ইনসান, মানে মানুষ, সৃষ্টি করছি, আর এই শুকনো মাটি এসেছে কালো মাটি থেকে, যার রং বদলে গেছে। জালালাইনে আছে, নরম কাদা থেকে নেওয়া শুকনো মাটি দিয়ে এক মরণশীল সত্তা। বাশার শব্দের জায়গায় মুয়াসসার যে ইনসান বসিয়েছে, তাতে এ আয়াত ফিরে যায় ১৫:২৬-এর আল-ইনসানের কাছে। যার ঘোষণা দেওয়া হচ্ছে, তার নাম আগেই নেওয়া হয়ে গেছে। এই লেখা আয়াত থেকে আধুনিক বিজ্ঞানের কোনো দাবি টানবে না, কোনো তত্ত্বের পক্ষেও না, বিপক্ষেও না। এর ভাবনার জায়গা অন্যখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Handful From All Ground",
          "bn": "সারা জমিনের এক মুঠো"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it. One narration speaks of the same beginning, though it is not tied to this verse. At-Tirmidhi (2955) records from Abu Musa al-Ash'ari (RA) that the Messenger of Allah ﷺ said: Indeed Allah Most High created Adam from a handful that He took from all of the earth, so the children of Adam came according to the earth: among them came the red, the white and the black, and what is between that, the easy and the rough, the bad and the good. At-Tirmidhi grades it hasan sahih.",
            "bn": "এই আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। তবে একটি বর্ণনা একই শুরুর কথা বলে, যদিও তা এই আয়াতের সঙ্গে যুক্ত নয়। তিরমিযী (২৯৫৫) আবু মূসা আশআরী (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: নিশ্চয়ই মহান আল্লাহ আদমকে সৃষ্টি করেছেন এক মুঠো মাটি থেকে, যা তিনি নিয়েছিলেন সারা জমিন থেকে। তাই আদমের সন্তানেরা এসেছে জমিনের মাপ অনুযায়ী: তাদের মধ্যে এসেছে লাল, সাদা, কালো আর এর মাঝামাঝি, কোমল আর রুক্ষ, মন্দ আর ভালো। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "The narration does not explain salsal or hama', and it should not be made to. What it adds sits beside the verse: Adam, whose making was announced to the angels, was created from a handful gathered from the whole earth, and the differences among Adam's children, in colour and in temper, go back to that one handful. Read with this verse, it leaves no room for one colour or one people to boast over another. Everyone came from the same handful and from the same announcement, and the good and the bad among them are not sorted by their colour.",
            "bn": "এই বর্ণনা সালসাল বা হামার ব্যাখ্যা দেয় না, আর তাকে দিয়ে সে ব্যাখ্যা করানোও ঠিক হবে না। এটা যা যোগ করে, তা আয়াতের পাশে থাকে। যে আদমের সৃষ্টির কথা ফেরেশতাদের জানানো হয়েছিল, তাঁকে বানানো হয়েছিল পুরো জমিন থেকে নেওয়া এক মুঠো মাটি দিয়ে। আর আদমের সন্তানদের রং ও স্বভাবের পার্থক্য ফিরে যায় সেই এক মুঠোয়। এ আয়াতের সঙ্গে মিলিয়ে পড়লে কোনো রং বা কোনো জাতির অন্যদের উপর গর্ব করার জায়গা থাকে না। সবাই এসেছে একই মুঠো থেকে, একই ঘোষণার ভেতর দিয়ে। আর তাদের মধ্যে ভালো-মন্দের ভাগ রং দিয়ে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Early, Made Humble",
          "bn": "আগে নাম, পরে মাটি"
        },
        "p": [
          {
            "en": "Set the two halves of the verse beside each other and they pull in opposite directions, which is the point. Inni khaliqun basharan: I am creating a human being, announced by the Lord of the worlds to the angels, before the human existed. Min salsalin min hama'in masnun: from dry clay, from dark mud that had changed. The first half lifts, the second lowers, and the verse does not let either cancel the other. Ibn Kathir found honour in the first, and the commentators named the material of the second without softening it.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখলে দেখা যায়, তারা দুই দিকে টানে, আর এটাই আসল কথা। ইন্নী খালিকুম বাশারা: আমি এক মানুষ সৃষ্টি করছি। জগতসমূহের রব ফেরেশতাদের এ ঘোষণা দিলেন মানুষ অস্তিত্বে আসার আগেই। মিন সালসালিম মিন হামাইম মাসনূন: শুকনো মাটি থেকে, বদলে যাওয়া কালো কাদা থেকে। প্রথম অংশ উঁচু করে, দ্বিতীয় অংশ নিচু করে, আর আয়াত কোনোটিকে অন্যটি মুছে ফেলতে দেয় না। ইবন কাসীর প্রথম অংশে সম্মান খুঁজে পেয়েছেন। আর মুফাসসিরগণ দ্বিতীয় অংশের উপাদানের নাম নিয়েছেন কোনো রাখঢাক ছাড়াই।"
          },
          {
            "en": "That gives the reader something to hold on both kinds of day. On the day I feel above someone, for my family, my degree, my looks or my income, the verse names my material in front of the angels: dry clay, dark mud. Which part of that was I spared? And on the day I feel like nothing, after a failure, a loss or a sin, the same verse reminds me that my making was spoken of in that company before I had done anything at all, good or bad. Neither feeling gets the last word.",
            "bn": "এতে পাঠকের হাতে দুই রকম দিনের জন্যই কিছু থাকে। যেদিন বংশ, ডিগ্রি, চেহারা বা আয়ের কারণে নিজেকে কারও চেয়ে বড় মনে হয়, সেদিন আয়াতটি ফেরেশতাদের সামনেই আমার উপাদানের নাম বলে দেয়: শুকনো মাটি, কালো কাদা। এর কোন অংশ থেকে আমি রেহাই পেয়েছি? আর যেদিন ব্যর্থতা, ক্ষতি বা কোনো গুনাহর পর নিজেকে কিছুই না মনে হয়, সেদিন এই আয়াতই মনে করিয়ে দেয়: ভালো-মন্দ কিছু করার আগেই ওই মজলিসে আমার সৃষ্টির কথা উঠেছিল। কোনো অনুভূতিই শেষ কথা বলতে পারে না।"
          },
          {
            "en": "The verse is not a supplication, but a composed du'a in its spirit, not a transmitted one, might run: O Allah, You spoke of us before You made us, and You made us from humble clay. Keep me from pride over a material I did not choose, and from despair of an honour I did not earn. Let me see in every person I meet a creature You announced to Your angels. Then the passage moves on to 15:29, to the shaping, the spirit and the prostration, and the reader goes with it.",
            "bn": "আয়াতটি কোনো দোয়া নয়। তবে এর ভাব নিয়ে বানানো একটি দোয়া, যা কোনো বর্ণিত দোয়া নয়, এমন হতে পারে: হে আল্লাহ, আমাদের বানানোর আগেই আপনি আমাদের কথা বলেছেন, আর বানিয়েছেন সামান্য মাটি থেকে। যে উপাদান আমি বেছে নিইনি, তা নিয়ে অহংকার থেকে আমাকে বাঁচান। আর যে সম্মান আমি অর্জন করিনি, তা থেকে নিরাশ হওয়া থেকেও বাঁচান। যার সঙ্গেই দেখা হোক, তার মধ্যে যেন দেখি এমন এক সৃষ্টি, যার ঘোষণা আপনি ফেরেশতাদের দিয়েছিলেন। এরপর আলোচনা এগিয়ে যায় ১৫:২৯-এর দিকে, গঠন, রূহ আর সাজদার দিকে, আর পাঠকও সঙ্গে চলে।"
          }
        ]
      }
    ]
  },
  "15:31": {
    "sections": [
      {
        "h": {
          "en": "Two Words After All of Them",
          "bn": "সবার পরে দুটি শব্দ"
        },
        "p": [
          {
            "en": "The passage has been building towards one scene. In 15:28 and 15:29 Allah tells the angels that He will create a human being from clay, and that once He has proportioned him and breathed into him of His spirit, they are to fall down before him in prostration. Verse 15:30 reports that they did, and it stacks up the words of totality: fa-sajada al-mala'ikatu kulluhum ajma'un, so the angels prostrated, all of them, together. Nothing in that line leaves room for anyone missing.",
            "bn": "অংশটা ধাপে ধাপে একটা দৃশ্যের দিকে এগোচ্ছিল। ১৫:২৮ ও ১৫:২৯ আয়াতে আল্লাহ ফেরেশতাদের জানান, তিনি কাদামাটি থেকে মানুষ সৃষ্টি করবেন। তাকে পূর্ণ রূপ দিয়ে তাতে নিজের রূহ ফুঁকে দেওয়ার পর তারা যেন তার সামনে সাজদায় পড়ে যায়। ১৫:৩০ আয়াত জানায়, তারা তা-ই করেছে। সেখানে সম্পূর্ণতার শব্দ একটার পর একটা সাজানো: ফাসাজাদাল মালাইকাতু কুল্লুহুম আজমাউন, ফেরেশতারা সাজদা করল, তাদের সবাই, একসঙ্গে। এ বাক্যে কারও বাদ পড়ার জায়গা নেই।"
          },
          {
            "en": "Then 15:31 opens with illa, except, and the whole picture turns on a single name: illa Iblis, aba an yakuna ma'a s-sajidin, except Iblis; he refused to be with those who prostrated. Seven Arabic words carry the one refusal in the scene. The verse gives no reason and records no speech. It reports only that he refused, and it names what he refused in a particular way, which the commentators noticed. The question put to him and his answer come next, in 15:32 and 15:33.",
            "bn": "তারপর ১৫:৩১ শুরু হয় ইল্লা দিয়ে, মানে ছাড়া। আর পুরো ছবিটা ঘুরে যায় একটা নামে: ইল্লা ইবলীস, আবা আন ইয়াকূনা মাআস সাজিদীন, ইবলীস ছাড়া; সে সাজদাকারীদের সঙ্গে থাকতে অস্বীকার করল। আরবিতে সাতটি শব্দ, আর তাতেই দৃশ্যের একমাত্র অস্বীকার। আয়াত কোনো কারণ বলে না, কারও কথাও তুলে ধরে না। শুধু জানায় যে সে অস্বীকার করেছে। তবে কী অস্বীকার করেছে, সেটা বলে একটু বিশেষ ভঙ্গিতে, আর তাফসীরকারেরা তা লক্ষ করেছেন। তাকে করা প্রশ্ন আর তার জবাব আসে পরে, ১৫:৩২ ও ১৫:৩৩ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "None Held Back but One",
          "bn": "একজন ছাড়া কেউ পিছিয়ে থাকেনি"
        },
        "p": [
          {
            "en": "Al-Muyassar, glossing 15:30 and 15:31 together, makes the contrast explicit. The angels all prostrated as their Lord had commanded them, lam yamtani' minhum ahad, not one of them held back; lakin Iblis imtana'a, but Iblis held back from prostrating to Adam (AS) along with the angels who prostrated. It uses one verb, imtana'a, for what none of the angels did and for what Iblis did. The sentence is built so that a single exception stands against a total that is otherwise complete.",
            "bn": "মুয়াসসার ১৫:৩০ ও ১৫:৩১ একসঙ্গে ব্যাখ্যা করেছে, আর বৈপরীত্যটা খুলে বলেছে। রব যেমন হুকুম দিয়েছিলেন, ফেরেশতারা সবাই তেমনই সাজদা করল। লাম ইয়ামতানি মিনহুম আহাদ, তাদের একজনও পিছিয়ে থাকেনি। লাকিন ইবলীস ইমতানাআ, কিন্তু ইবলীস সাজদাকারী ফেরেশতাদের সঙ্গে আদম (আঃ)-কে সাজদা করা থেকে বিরত থাকল। ফেরেশতাদের কেউ যা করেনি আর ইবলীস যা করল, দুটোর জন্যই মুয়াসসার একই ক্রিয়া ব্যবহার করেছে: ইমতানাআ, বিরত থাকা। বাক্যটা এমনভাবে গড়া যে বাকি সবটা পূর্ণ, আর তার বিপরীতে দাঁড়িয়ে আছে একটিমাত্র ব্যতিক্রম।"
          },
          {
            "en": "At-Tabari's gloss fixes the refusal in time and place. Iblis, he says, refused to be with those who prostrated, in their prostration to Adam when they prostrated, and so he did not prostrate to him with them. Each phrase ties the refusal to the very moment the others obeyed: the same command, the same occasion, the same one to be honoured. Ibn Kathir, in the abridged English tafsir on 15:28 to 15:33, draws the same picture in a phrase: Iblis, amidst all the angels, refused to prostrate. Al-Baghawi simply repeats the verse's wording and adds nothing.",
            "bn": "তাবারীর ব্যাখ্যা অস্বীকারটাকে সময় আর জায়গার সঙ্গে বেঁধে দেয়। তিনি বলেন, ফেরেশতারা যখন আদমকে সাজদা করছিল, ইবলীস তখন তাদের সেই সাজদায় শামিল হতে অস্বীকার করল। ফলে তাদের সঙ্গে সে তাঁকে সাজদা করল না। প্রতিটি অংশ অস্বীকারটাকে ঠিক সেই মুহূর্তে আটকে রাখে, যখন বাকিরা হুকুম মানছিল। হুকুম একই, উপলক্ষ একই, যাঁকে সম্মান জানানোর কথা তিনিও একই। ইবন কাসীর সংক্ষিপ্ত ইংরেজি তাফসীরে ১৫:২৮ থেকে ১৫:৩৩ প্রসঙ্গে একই ছবি আঁকেন এক কথায়: সব ফেরেশতার মাঝখানে থেকেও ইবলীস সাজদা করতে অস্বীকার করল। বাগাভী শুধু আয়াতের শব্দগুলো আবার উল্লেখ করেন, কিছু যোগ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusing to Be Among Them",
          "bn": "তাদের দলে থাকতে অস্বীকার"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, which treats 15:31 to 15:40 together, stops at the wording. The verse could have said aba an yasjud, he refused to prostrate. It says instead aba an yakuna ma'a s-sajidin, he refused to be among those who prostrated. Ma'arif reads this as a hint: the main prostrators were the angels, and Iblis, being present with them, was bound by reason to join them. His fault, as it puts it, was his failure to join, and it was against that failure that the divine wrath was directed.",
            "bn": "মাআরিফুল কুরআন ১৫:৩১ থেকে ১৫:৪০ একসঙ্গে আলোচনা করে, আর এখানে শব্দচয়নের উপর থামে। আয়াত বলতে পারত আবা আন ইয়াসজুদ, সে সাজদা করতে অস্বীকার করল। কিন্তু বলেছে আবা আন ইয়াকূনা মাআস সাজিদীন, সে সাজদাকারীদের দলভুক্ত হতে অস্বীকার করল। মাআরিফের মতে এতে একটা ইঙ্গিত আছে। মূল সাজদাকারী ছিল ফেরেশতারা। ইবলীস তাদের মাঝে উপস্থিত ছিল, তাই যুক্তির দাবিতেই তার উচিত ছিল তাদের সঙ্গে শামিল হওয়া। মাআরিফের ভাষায়, তার অপরাধ ছিল এই শামিল না হওয়া, আর আল্লাহর ক্রোধ নেমেছিল ঠিক সেই ব্যর্থতার উপর।"
          },
          {
            "en": "The reading answers a question Ma'arif raises: the command in this surah is addressed to the angels, so how was Iblis bound by it? It points to 7:12, What prevented you from prostrating when I commanded you, as showing that he too was commanded, and the article on 15:33 sets that argument out. What this verse adds is the phrasing. The refusal is described not only as an act withheld but as a company declined, a place in the ranks that was his to take and that he would not take.",
            "bn": "এ পাঠ মাআরিফের তোলা একটা প্রশ্নের জবাব দেয়। এ সূরায় হুকুমটা দেওয়া হয়েছে ফেরেশতাদের, তাহলে ইবলীস তাতে বাঁধা পড়ল কীভাবে? মাআরিফ ৭:১২ আয়াতের দিকে ইঙ্গিত করে: আমি যখন তোমাকে হুকুম দিলাম, তখন সাজদা করতে কিসে তোমাকে বাধা দিল? এ থেকে বোঝা যায়, হুকুম তার উপরও ছিল। ১৫:৩৩ আয়াতের প্রবন্ধে সেই যুক্তি বিস্তারিত আছে। এ আয়াত যোগ করে শুধু শব্দের ভঙ্গিটা। এখানে অস্বীকারকে দেখানো হয়েছে কেবল একটা কাজ ফেলে রাখা হিসেবে নয়, একটা দল প্রত্যাখ্যান করা হিসেবেও। কাতারে তার জন্য জায়গা ছিল, অথচ সে সেখানে দাঁড়াতে রাজি হয়নি।"
          },
          {
            "en": "The next verse keeps the same words. In 15:32 Allah asks, ma laka alla takuna ma'a s-sajidin, what is the matter with you that you are not with those who prostrate? The question repeats the phrase of 15:31 almost exactly, so the narration and the address to Iblis use one measure. He is asked about where he is standing, among the bowing or apart from them. The answer he gives in 15:33 is about what he and Adam were made of, and it belongs to its own verse.",
            "bn": "পরের আয়াতেও একই শব্দ ফিরে আসে। ১৫:৩২ আয়াতে আল্লাহ জিজ্ঞেস করেন, মা লাকা আল্লা তাকূনা মাআস সাজিদীন, তোমার কী হলো যে তুমি সাজদাকারীদের সঙ্গে নেই? প্রশ্নটা ১৫:৩১ আয়াতের কথাটাই প্রায় হুবহু ফিরিয়ে আনে। ফলে ঘটনার বর্ণনা আর ইবলীসকে করা প্রশ্ন, দুটোই একই মাপকাঠিতে মাপা। তাকে জিজ্ঞেস করা হচ্ছে সে কোথায় দাঁড়িয়ে আছে, সাজদাকারীদের মাঝে, নাকি তাদের থেকে আলাদা হয়ে। ১৫:৩৩ আয়াতে সে যে জবাব দেয়, তা তার আর আদমের সৃষ্টির উপাদান নিয়ে, আর সেটা সেই আয়াতেরই আলোচনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride, Envy and Overreach",
          "bn": "অহংকার, হিংসা আর বাড়াবাড়ি"
        },
        "p": [
          {
            "en": "The verse gives no motive; it reports the refusal and moves on. At-Tabari supplies the motive in three words. Iblis did not prostrate with them, he says, takabburan wa hasadan wa baghyan: out of arrogance, envy and transgression. He does not explain the three or rank them. He sets them side by side, as if each were one face of the same refusal. None of them is a reason that could be offered to Allah as an excuse. Each describes what was happening inside the one who refused.",
            "bn": "আয়াত কোনো উদ্দেশ্যের কথা বলে না। অস্বীকারের খবর দিয়েই এগিয়ে যায়। তাবারী তিনটি শব্দে উদ্দেশ্যটা জানিয়ে দেন। তিনি বলেন, ইবলীস তাদের সঙ্গে সাজদা করেনি তাকাব্বুরান ওয়া হাসাদান ওয়া বাগইয়ান, মানে অহংকার, হিংসা আর সীমালঙ্ঘনের কারণে। তিনটির কোনোটার ব্যাখ্যা তিনি দেন না, কোনোটাকে আগে-পরেও রাখেন না। পাশাপাশি বসিয়ে দেন, যেন একই অস্বীকারের তিনটি চেহারা। এর কোনোটাই এমন কারণ নয় যা আল্লাহর সামনে অজুহাত হিসেবে পেশ করা যায়। প্রতিটিই বলে, যে অস্বীকার করছিল, তার ভেতরে তখন কী চলছিল।"
          },
          {
            "en": "Ibn Kathir, in the abridged English tafsir, gives a longer list: Iblis refused out of envy, disbelief, stubbornness, arrogance and false pride. He opens the passage by saying that Allah honoured Adam (AS) by commanding the angels to prostrate to him, and among the parallels he cites is 17:62, Do you see this one whom You have honoured above me? Read together, the envy has an object, the honour given to another. The two lists meet in arrogance and envy. That is detail, not disagreement: none of the commentaries fetched for this verse disputes its meaning.",
            "bn": "ইবন কাসীর সংক্ষিপ্ত ইংরেজি তাফসীরে আরও লম্বা তালিকা দেন: হিংসা, কুফর, একগুঁয়েমি, অহংকার আর মিথ্যা দম্ভ থেকে ইবলীস অস্বীকার করেছিল। অংশটার শুরুতেই তিনি বলেন, ফেরেশতাদের সাজদার হুকুম দিয়ে আল্লাহ আদম (আঃ)-কে সম্মানিত করেছিলেন। যে সমান্তরাল আয়াতগুলো তিনি উল্লেখ করেন, তার একটি ১৭:৬২: বলুন তো, এই যাকে আপনি আমার উপর সম্মান দিলেন? দুটো একসঙ্গে পড়লে হিংসার লক্ষ্যটা স্পষ্ট হয়: অন্যকে দেওয়া সম্মান। দুই তালিকা মিলেছে অহংকার আর হিংসায়। পার্থক্য শুধু বিস্তারে, মতভেদে নয়। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর অর্থ নিয়ে দ্বিমত করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Enmity Started",
          "bn": "শত্রুতার শুরু যেখানে"
        },
        "p": [
          {
            "en": "As-Sa'di's whole comment on the verse is one sentence, and it looks forward rather than back: wa hadhihi awwalu 'adawatihi li-Adama wa dhurriyyatihi, and this is the first of his enmity to Adam and his offspring. On his reading the refusal is not a single bad moment that ended where it happened. It is a beginning. And the word dhurriyya, offspring, carries the enmity past Adam (AS) himself to everyone descended from him, which includes every person who has ever read or heard this verse.",
            "bn": "এ আয়াতে সা'দীর পুরো মন্তব্য একটিমাত্র বাক্য, আর তা পেছনে নয়, সামনে তাকায়: ওয়া হাযিহী আওয়ালু আদাওয়াতিহী লি-আদামা ওয়া যুররিয়্যাতিহী, এটাই আদম ও তাঁর বংশধরদের প্রতি তার শত্রুতার শুরু। তাঁর পাঠে অস্বীকারটা কোনো এক মুহূর্তের ভুল নয়, যা সেখানেই শেষ হয়ে গেছে। এ একটা সূচনা। যুররিয়্যা শব্দের অর্থ বংশধর। এ শব্দ শত্রুতাটাকে আদম (আঃ)-এর গণ্ডি পেরিয়ে তাঁর প্রত্যেক সন্তানের কাছে পৌঁছে দেয়। যে মানুষ কখনো এ আয়াত পড়েছে বা শুনেছে, সে-ও তার মধ্যে পড়ে।"
          },
          {
            "en": "The surah shows where that beginning leads, and the later verses are only pointed to here. Iblis asks for respite in 15:36, and in 15:39 and 15:40 he declares his aim against Adam's descendants, excepting only Allah's sincere servants. Taken with Ibn Kathir's remark that the prostration was an honour given to Adam, as-Sa'di's sentence suggests an order worth noticing. The first act of enmity towards humankind was not an attack on anyone. It was a refusal to honour one of them when Allah had honoured him.",
            "bn": "সেই সূচনা কোথায় গিয়ে পৌঁছায়, সূরাটা তা দেখায়। পরের আয়াতগুলোর দিকে এখানে শুধু ইশারা করা হলো। ১৫:৩৬ আয়াতে ইবলীস অবকাশ চায়। ১৫:৩৯ ও ১৫:৪০ আয়াতে আদমের বংশধরদের বিরুদ্ধে নিজের লক্ষ্য ঘোষণা করে, শুধু আল্লাহর একনিষ্ঠ বান্দাদের বাদ রেখে। ইবন কাসীর বলেছেন, সাজদাটা ছিল আদমকে দেওয়া সম্মান। সেই কথার পাশে সা'দীর বাক্যটা রাখলে একটা ক্রম চোখে পড়ে। মানুষের প্রতি প্রথম শত্রুতা কারও উপর হামলা ছিল না। আল্লাহ যাকে সম্মান দিলেন, তাকে সম্মান জানাতে অস্বীকার করাই ছিল সেই প্রথম শত্রুতা।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception From Another Kind",
          "bn": "ভিন্ন জাত থেকে ব্যতিক্রম"
        },
        "p": [
          {
            "en": "Al-Qurtubi's note on this verse is about its first word, illa, and it is a jurist's note. The question is whether an exception may take out something of a different kind from what it is excepted from, as when a man acknowledges that he owes a dinar except a garment, or ten garments except a measure of wheat. Ash-Shafi'i, he reports, holds such an exception valid, and holds it so alike for goods that are measured, goods that are weighed and goods otherwise quantified.",
            "bn": "এ আয়াতে কুরতুবীর আলোচনা প্রথম শব্দ ইল্লা নিয়ে, আর সেটা একজন ফকীহের আলোচনা। প্রশ্ন হলো, ব্যতিক্রম দিয়ে কি এমন জিনিস বাদ দেওয়া যায়, যা মূল জিনিসের জাতের নয়? যেমন কেউ স্বীকার করল, আমার কাছে অমুকের এক দীনার পাওনা, একটা কাপড় ছাড়া। কিংবা ১০টি কাপড়, এক মাপ গম ছাড়া। কুরতুবী জানান, শাফিঈর মতে এমন ব্যতিক্রম বৈধ। মাপের জিনিস, ওজনের জিনিস কিংবা অন্যভাবে পরিমাণ ঠিক করা জিনিস, সবখানেই তাঁর কাছে নিয়মটা এক।"
          },
          {
            "en": "Malik and Abu Hanifa, al-Qurtubi goes on, allow an exception of something measured from something weighed, or the reverse, so that dirhams may be excepted from wheat. But an exception of valued goods from measured or weighed ones, ten dinars except a garment, is not valid, and the one who acknowledged the debt owes the full sum. Muhammad ibn al-Hasan rejects an exception from another kind altogether. Al-Qurtubi names the sides; for ash-Shafi'i he argues that the word of exception is used both within a kind and outside it.",
            "bn": "কুরতুবী আরও বলেন, মালিক ও আবু হানীফা মাপের জিনিস থেকে ওজনের জিনিস, কিংবা ওজনের জিনিস থেকে মাপের জিনিস বাদ দেওয়া বৈধ মনে করেন। তাই গম থেকে দিরহাম বাদ দেওয়া চলে। কিন্তু মাপ বা ওজনের জিনিস থেকে দাম-ধরা জিনিস বাদ দেওয়া, যেমন ১০ দীনার, একটা কাপড় ছাড়া, তাঁদের মতে বৈধ নয়। তখন স্বীকারকারীকে পুরো অঙ্কই দিতে হবে। মুহাম্মাদ ইবনুল হাসান ভিন্ন জাত থেকে ব্যতিক্রম একেবারেই মানেন না। কুরতুবী সব পক্ষের নাম বলেন, আর শাফিঈর পক্ষে যুক্তি দেন যে ব্যতিক্রমের শব্দ একই জাতের ভেতরেও চলে, বাইরেও।"
          },
          {
            "en": "His evidence is the Qur'an and poetry. In 19:62 the people of the Garden hear no idle talk there, illa salaman, only peace: peace excepted from idle talk. Likewise, he says, the angels prostrated, illa Iblis, and he cites 18:50, except Iblis; he was of the jinn. Then a line of verse: a land with no companion in it except male gazelles and white camels, animals excepted from human company, and a second line from an-Nabigha. The genus of Iblis enters only here, inside a legal argument; Ma'arif and Ibn Kathir describe him simply as present among the angels, and this article settles nothing on it.",
            "bn": "তাঁর প্রমাণ কুরআন আর কবিতা। ১৯:৬২ আয়াতে জান্নাতবাসীরা সেখানে কোনো অনর্থক কথা শুনবে না, ইল্লা সালামা, কেবল সালাম ছাড়া। অর্থাৎ অনর্থক কথা থেকে সালামকে বাদ দেওয়া হয়েছে। তিনি বলেন, এখানেও তেমনই: ফেরেশতারা সাজদা করল, ইল্লা ইবলীস। সঙ্গে উল্লেখ করেন ১৮:৫০, ইবলীস ছাড়া; সে ছিল জ্বিনদের একজন। তারপর একটা কবিতার পঙ্‌ক্তি: এমন এক জনপদ, যেখানে কোনো সঙ্গী নেই, পুরুষ হরিণ আর সাদা উট ছাড়া। মানুষের সঙ্গ থেকে এখানে পশুকে বাদ দেওয়া হয়েছে। আরেকটি পঙ্‌ক্তি নাবিগার। ইবলীসের জাতের প্রশ্ন এখানে আসে কেবল একটা ফিকহি যুক্তির ভেতরে। মাআরিফ ও ইবন কাসীর তাকে শুধু ফেরেশতাদের মাঝে উপস্থিত বলে বর্ণনা করেন। এ প্রবন্ধ এ প্রশ্নের কোনো মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sources Do Not Add",
          "bn": "তাফসীরে যা পাওয়া যায় না"
        },
        "p": [
          {
            "en": "Ibn Kathir's Arabic tafsir on this verse contains one item only, and it comes with his own verdict. He notes that at-Tabari transmitted here a report through Shabib ibn Bishr from 'Ikrima from Ibn 'Abbas, about angels who were given the same command before Adam's creation. Ibn Kathir calls it gharib 'ajib, strange and astonishing, says that its being established from Ibn 'Abbas is doubtful, and judges that it appears to be from the Isra'iliyyat, and Allah knows best. It is mentioned here with that verdict, and nothing is built on it.",
            "bn": "এ আয়াতে ইবন কাসীরের আরবি তাফসীরে একটিমাত্র বিষয় আছে, আর সঙ্গে আছে তাঁর নিজের রায়। তিনি জানান, তাবারী এখানে শাবীব ইবন বিশর থেকে, তিনি ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা এনেছেন। বিষয়: আদমের সৃষ্টির আগে কিছু ফেরেশতাকে একই হুকুম দেওয়ার কথা। ইবন কাসীর একে বলেন গারীব আজীব, অদ্ভুত ও বিস্ময়কর। ইবন আব্বাস থেকে এর প্রমাণ নিয়ে তিনি সন্দেহ প্রকাশ করেন, আর বলেন, বাহ্যত এটা ইসরাঈলি বর্ণনা, আল্লাহই ভালো জানেন। তাঁর এ রায়সহ বর্ণনাটির কথা শুধু উল্লেখ করা হলো। এর উপর কিছুই দাঁড় করানো হয়নি।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith of the Prophet ﷺ to it, and none is supplied here. Nor do they give it an occasion of revelation; it sits inside the surah's telling of Adam's creation and Iblis's refusal. The same refusal is told elsewhere, at 2:34, 7:12, 17:62, 18:50 and 38:74 to 38:76, each passage with its own wording and its own verse to explain it. The words to be weighed here are only these seven.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হয়নি। আয়াতটি নাযিলের কোনো উপলক্ষও তারা উল্লেখ করেনি। আদমের সৃষ্টি আর ইবলীসের অস্বীকারের যে কাহিনি সূরাটি বলছে, আয়াতটি তার ভেতরেই বসানো। একই অস্বীকারের কথা কুরআনের অন্য জায়গাতেও আছে: ২:৩৪, ৭:১২, ১৭:৬২, ১৮:৫০, আর ৩৮:৭৪ থেকে ৩৮:৭৬। প্রতিটি অংশের নিজস্ব শব্দ আছে, আর প্রতিটির ব্যাখ্যা তার নিজের আয়াতে। এখানে ভেবে দেখার জন্য শব্দ কেবল এই সাতটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Iblis Is No One's Label",
          "bn": "ইবলীস কারও উপাধি নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Iblis did, and it licenses nothing against any living person or community. Nobody may use it to call a rival Iblis, or to brand a people, a family or a group as sharing his refusal. Where a commentator touches on what Iblis was, as al-Qurtubi does in passing, the question concerns him alone and is not a category for sorting human beings. The verse turns the reader's eyes inward, towards the reader's own refusals, and not outward towards anyone else.",
            "bn": "কথাটা খোলাখুলি বলা দরকার। আয়াতটি ইবলীসের কাজের বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিপক্ষকে ইবলীস ডাকা, কিংবা কোনো জাতি, পরিবার বা গোষ্ঠীর গায়ে তার অস্বীকারের ছাপ লাগানো, এ আয়াত দিয়ে কারও জন্য বৈধ হয় না। কুরতুবী যেমন প্রসঙ্গক্রমে ইবলীসের জাত নিয়ে কথা তুলেছেন, সে প্রশ্ন শুধু তাকে নিয়েই। মানুষকে ভাগ করার কোনো মাপকাঠি তা নয়। আয়াতটি পাঠকের চোখ ফেরায় নিজের দিকে, নিজের অস্বীকারগুলোর দিকে। অন্য কারও দিকে আঙুল তোলার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Joining the Rows That Bow",
          "bn": "সাজদার কাতারে শামিল হওয়া"
        },
        "p": [
          {
            "en": "Read with Ma'arif's hint, the verse names a temptation that is easy to miss: not refusing a command outright, but declining to be counted with those who obey it. A person can stand at the edge of every good gathering with a reason ready, too busy, too tired, too different from the people in it. The commentaries name what lay beneath that stance in Iblis: arrogance, envy and transgression. The honest question is whether any of the three is quietly holding me upright while others bow.",
            "bn": "মাআরিফের ইঙ্গিত মাথায় রেখে পড়লে আয়াতটি এমন এক প্রলোভনের নাম বলে, যা সহজে চোখ এড়িয়ে যায়। সরাসরি হুকুম অমান্য করা নয়, বরং যারা হুকুম মানছে তাদের দলে নিজেকে গুনতে না দেওয়া। মানুষ প্রতিটি ভালো জমায়েতের কিনারে দাঁড়িয়ে থাকতে পারে, হাতে তৈরি অজুহাত নিয়ে: ব্যস্ত, ক্লান্ত, ওদের মতো নই। ইবলীসের সেই অবস্থানের তলায় কী ছিল, তাফসীরগুলো তার নাম বলে দিয়েছে: অহংকার, হিংসা আর সীমালঙ্ঘন। সৎ প্রশ্নটা তাই এই: অন্যরা যখন সাজদায় যায়, এই তিনটির কোনোটা কি চুপচাপ আমাকে খাড়া করে রেখেছে?"
          },
          {
            "en": "The verse also offers the remedy by its shape. Every angel bowed, and the line was whole except at one place. To join is to close that gap. Joining asks for no special standing, only a willingness to be one among many in obeying Allah, to let an honour given to someone else pass without resentment, and to take the place in the ranks that was always open. As-Sa'di saw an enmity begin at this refusal; the reader can begin something else at the opposite choice.",
            "bn": "আয়াতটির গড়নেই প্রতিকারের ইশারা আছে। সব ফেরেশতা সাজদা করেছিল। সারিটা পূর্ণ ছিল, শুধু এক জায়গায় ফাঁক। শামিল হওয়া মানে সেই ফাঁকটা বন্ধ করা। এর জন্য বিশেষ কোনো মর্যাদা লাগে না। লাগে শুধু আল্লাহর হুকুম মানার বেলায় অনেকের মধ্যে একজন হতে রাজি থাকা। অন্য কাউকে দেওয়া সম্মান মনে ক্ষোভ না রেখে মেনে নেওয়া। আর কাতারে যে জায়গাটা বরাবর খালি ছিল, সেখানে গিয়ে দাঁড়ানো। সা'দী এই অস্বীকারে একটা শত্রুতার শুরু দেখেছিলেন। পাঠক উল্টো পথটা বেছে নিয়ে শুরু করতে পারেন অন্য কিছু।"
          }
        ]
      }
    ]
  },
  "15:33": {
    "sections": [
      {
        "h": {
          "en": "An Answer to a Question",
          "bn": "এক প্রশ্নের জবাব"
        },
        "p": [
          {
            "en": "This verse is a reply, and it only makes sense after the question. In 15:28 Allah tells the angels that He is creating a human from ringing clay, from altered black mud. In 15:29 He tells them to fall down in prostration once He has proportioned him and breathed into him. In 15:30 the angels prostrate, all of them together. In 15:31 comes the exception: Iblis refused to be with those who prostrate. Then 15:32 asks him directly: O Iblis, what is the matter with you, that you are not with those who prostrate? This is his answer.",
            "bn": "আয়াতটি একটি জবাব। প্রশ্নটা আগে না জানলে জবাবের মানে ধরা যায় না। ১৫:২৮ আয়াতে আল্লাহ ফেরেশতাদের জানালেন, তিনি ঠনঠনে মাটি থেকে, বদলে যাওয়া কালো কাদা থেকে মানুষ সৃষ্টি করছেন। ১৫:২৯ আয়াতে বললেন, তাকে পূর্ণ গড়ন দিয়ে তার মধ্যে রূহ ফুঁকে দিলে তোমরা সাজদায় পড়ে যেও। ১৫:৩০ আয়াতে ফেরেশতারা সবাই একসঙ্গে সাজদা করল। ১৫:৩১ আয়াতে এল ব্যতিক্রম: ইবলীস সাজদাকারীদের সঙ্গী হতে অস্বীকার করল। তারপর ১৫:৩২ আয়াতে সরাসরি প্রশ্ন: হে ইবলীস, তোমার কী হলো যে তুমি সাজদাকারীদের সঙ্গে নেই? এ আয়াত সেই প্রশ্নেরই উত্তর।"
          },
          {
            "en": "The materials named in the answer, salsal, hama' and masnun, were read closely at 15:26, where the commentators' accounts of ringing clay and of mud gone dark and altered are laid out; they are not repeated here. What is new in 15:33 is the speaker. In 15:28 those very words are Allah's, announcing a creation He is about to honour. Here the same words come back in Iblis's mouth, and he turns them into an objection. What is said to him in return, in 15:34 and 15:35, belongs to those verses.",
            "bn": "উত্তরে যে উপাদানগুলোর নাম এসেছে, সালসাল, হামা আর মাসনূন, সেগুলো নিয়ে বিস্তারিত আলোচনা হয়েছে ১৫:২৬ আয়াতে। ঠনঠনে মাটি আর কালো হয়ে বদলে যাওয়া কাদা নিয়ে তাফসীরকারদের ব্যাখ্যা সেখানে সাজানো আছে, এখানে আর তা দোহরানো হলো না। ১৫:৩৩ আয়াতে নতুন হলো বক্তা। ১৫:২৮ আয়াতে ঠিক এই শব্দগুলো ছিল আল্লাহর কথা। তিনি এমন এক সৃষ্টির ঘোষণা দিচ্ছিলেন, যাকে তিনি সম্মান দিতে যাচ্ছেন। এখানে একই শব্দ ফিরে এসেছে ইবলীসের মুখে, আর সে সেগুলোকে বানিয়েছে আপত্তি। জবাবে তাকে যা বলা হলো, তা আছে ১৫:৩৪ ও ১৫:৩৫ আয়াতে, আর সে আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Not the Sort to Bow",
          "bn": "সাজদা করা আমার কাজ নয়"
        },
        "p": [
          {
            "en": "Lam akun li-asjuda: I am not one to prostrate. The question in 15:32 asked why he is not, alla takuna, with those who prostrate, and his answer picks up the same verb of being. He does not say I will not, or I did not. He describes himself. The Muyassar puts the sense into plain words: it does not befit me to prostrate to a human You brought into being from dry clay that had been black, altered mud. Ibn Kathir's abridged English tafsir, which groups 15:28 to 15:33, renders the opening as: I am not one to prostrate myself.",
            "bn": "লাম আকুন লি-আসজুদা: আমি সাজদা করার লোক নই। ১৫:৩২ আয়াতের প্রশ্ন ছিল, তুমি কেন সাজদাকারীদের সঙ্গে নেই, আল্লা তাকূনা। উত্তরেও সে 'হওয়া' অর্থের সেই একই ক্রিয়া ধরে রাখল। সে বলেনি, আমি করব না, বা আমি করিনি। সে নিজের পরিচয় দিল। মুয়াসসার সহজ কথায় অর্থটা খুলে বলে: এমন মানুষকে সাজদা করা আমার শোভা পায় না, যাকে তুমি বানিয়েছ শুকনো মাটি থেকে, যা আগে ছিল বদলে যাওয়া কালো কাদা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:২৮ থেকে ১৫:৩৩ আয়াত একসঙ্গে ধরে আলোচনা করে। সেখানে শুরুর কথাটার অনুবাদ: আমি নিজেকে সাজদায় নত করার মতো কেউ নই।"
          },
          {
            "en": "Look too at where the answer points. He was asked about himself, and he answers about someone else: li-basharin khalaqtahu, to a human whom You created. The reason he gives is not a fault in the command or a fault in Adam's conduct. It is the stuff Adam was made from. And the verb is in the second person, You created, so the objection is lodged against a work while its Maker is named in the same breath. The refusal has been turned into a statement of rank, and a statement of rank sounds, to whoever makes it, like a reason.",
            "bn": "উত্তরটা কোন দিকে আঙুল তুলছে, সেটাও দেখুন। প্রশ্ন ছিল তার নিজের সম্পর্কে, আর সে জবাব দিল অন্যজনকে নিয়ে: লি-বাশারিন খালাকতাহু, এমন মানুষকে যাকে তুমি সৃষ্টি করেছ। হুকুমে কোনো দোষ সে দেখায়নি, আদম (আঃ)-এর কোনো আচরণেও না। কারণ হিসেবে সে দাঁড় করাল আদম (আঃ) যে উপাদানে তৈরি, সেটাকে। ক্রিয়াটাও সরাসরি সম্বোধনে: তুমি সৃষ্টি করেছ। অর্থাৎ যিনি বানিয়েছেন তাঁর নাম মুখে নিয়েই সে তাঁর সৃষ্টির বিরুদ্ধে আপত্তি তুলল। অস্বীকারটা এভাবে হয়ে গেল পদমর্যাদার ঘোষণা। আর যে এমন ঘোষণা দেয়, তার কানে সেটা যুক্তির মতোই শোনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fire That Eats Clay",
          "bn": "আগুন মাটিকে খেয়ে ফেলে"
        },
        "p": [
          {
            "en": "The verse names only one material, Adam's. The commentators on this verse supply the other half of the comparison. At-Tabari glosses Iblis's words: and he is of clay and I am of fire, and fire consumes clay. Al-Baghawi says what he meant was: I am better than him, because he is of clay and I am of fire, and fire consumes clay. Al-Qurtubi says the verse makes plain his pride and his envy, and his claim to be better than Adam, since he is of fire and fire eats clay, and he refers the reader to his fuller discussion in al-A'raf.",
            "bn": "আয়াতে উপাদানের নাম এসেছে একটাই, আদম (আঃ)-এর। তুলনার বাকি অর্ধেক জুড়ে দেন এ আয়াতের তাফসীরকারেরা। তাবারী ইবলীসের কথার ব্যাখ্যা দেন এভাবে: সে তো মাটির, আর আমি আগুনের, আর আগুন মাটিকে খেয়ে ফেলে। বাগাভী বলেন, তার আসল কথা ছিল: আমি তার চেয়ে উত্তম, কারণ সে মাটির আর আমি আগুনের, আর আগুন মাটিকে খেয়ে ফেলে। কুরতুবী বলেন, আয়াতটি তার অহংকার আর হিংসা খুলে দেখায়, আর আদম (আঃ)-এর চেয়ে নিজেকে উত্তম বলে তার দাবিও। কারণ সে আগুনের তৈরি, আর আগুন মাটিকে খেয়ে ফেলে। বিস্তারিত আলোচনার জন্য তিনি পাঠককে সূরা আ'রাফে পাঠান।"
          },
          {
            "en": "Three commentators, then, read the same unspoken argument into the reply, and in almost the same words: fire overpowers clay, so what is made of fire outranks what is made of clay. It is worth seeing how the argument is built. It starts from something true within its own terms, since fire does burn and harden earth. It then treats a fact about material as a fact about worth, and a fact about worth as grounds for setting aside a command. Each step feels small. Taken together they carry a creature from comparing to refusing.",
            "bn": "দেখা যাচ্ছে, তিনজন তাফসীরকারই জবাবের ভেতরে একই না-বলা যুক্তি দেখেছেন, প্রায় একই ভাষায়: আগুন মাটিকে কাবু করে, তাই আগুনে গড়া জিনিস মাটিতে গড়া জিনিসের চেয়ে উঁচু। যুক্তিটা কীভাবে সাজানো, সেটা লক্ষ করার মতো। শুরু হয় এমন কথা দিয়ে, যা নিজের গণ্ডিতে সত্য। আগুন সত্যিই মাটিকে পোড়ায়, শক্ত করে। তারপর উপাদানের একটা তথ্যকে ধরে নেওয়া হয় মর্যাদার তথ্য বলে। আর মর্যাদার সেই দাবিকে বানানো হয় হুকুম এড়িয়ে যাওয়ার ভিত্তি। প্রতিটা ধাপ ছোট মনে হয়। কিন্তু সব মিলিয়ে এই ধাপগুলোই এক সৃষ্টিকে তুলনা থেকে অস্বীকারে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Claim He Makes Elsewhere",
          "bn": "অন্য আয়াতে তার দাবি"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the abridged English tafsir on 15:28 to 15:33, says Iblis refused out of envy, disbelief, stubbornness, arrogance and false pride, and that this is why he spoke as he did here. He sets the verse beside two others: 7:12, I am better than him; You created me from fire and him You created from clay; and 17:62, Do you see this one whom You have honoured above me? As-Sa'di reads the same claim into this reply: he was arrogant towards Allah's command, showed enmity to Adam and his offspring, was pleased with his own element, and said: I am better than Adam.",
            "bn": "ইবন কাসীর তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরে ১৫:২৮ থেকে ১৫:৩৩ আয়াত প্রসঙ্গে বলেন, ইবলীস সাজদা করেনি হিংসা, কুফর, একগুঁয়েমি, অহংকার আর মিথ্যা গর্ব থেকে। এ কারণেই সে এখানে এমন কথা বলেছে। আয়াতটিকে তিনি পাশে রাখেন আরও দুটি আয়াতের সঙ্গে। ৭:১২ আয়াতে: আমি তার চেয়ে উত্তম, আমাকে তুমি আগুন থেকে বানিয়েছ আর তাকে মাটি থেকে। আর ১৭:৬২ আয়াতে: দেখো তো, এই কি সে, যাকে তুমি আমার উপর সম্মান দিলে? সা'দীও এ জবাবের ভেতরে একই দাবি পড়েন। তাঁর কথায়, সে আল্লাহর হুকুমের সামনে অহংকার করল, আদম (আঃ) ও তাঁর বংশধরদের প্রতি শত্রুতা প্রকাশ করল, নিজের উপাদান নিয়ে মুগ্ধ হলো, আর বলল: আমি আদমের চেয়ে উত্তম।"
          },
          {
            "en": "How the scholars answer the fire-over-clay reasoning itself is a question for another verse. Al-Qurtubi, on this verse, points back to al-A'raf for his explanation, and none of the commentaries consulted here on 15:33 sets out a rebuttal. So this article does not supply an answer from memory; that discussion belongs with 7:12 and its own commentary. What the texts on this verse do give, and give together, is a verdict on the motive behind the words. They name it as pride and envy, and that is where the next section goes.",
            "bn": "আগুন-মাটির এই যুক্তির জবাব আলেমরা কীভাবে দিয়েছেন, সে প্রশ্ন অন্য আয়াতের। এ আয়াতে কুরতুবী ব্যাখ্যার জন্য সূরা আ'রাফের দিকে ইঙ্গিত করেন। ১৫:৩৩ আয়াতের যে তাফসীরগুলো এখানে পড়া হয়েছে, তার কোনোটিতেই পাল্টা যুক্তি সাজানো নেই। তাই স্মৃতি থেকে কোনো জবাব এখানে জুড়ে দেওয়া হলো না। সে আলোচনার জায়গা ৭:১২ আয়াত আর তার তাফসীর। এ আয়াতের তাফসীরগুলো একসঙ্গে যা দেয়, তা হলো কথাগুলোর পেছনের মনোভাব সম্পর্কে রায়। তাঁরা সেটার নাম দেন অহংকার আর হিংসা। পরের অংশ সেদিকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Up, Looking Down",
          "bn": "উপরের দিকে, নিচের দিকে"
        },
        "p": [
          {
            "en": "The Muyassar introduces the words as spoken by Iblis while displaying his pride and his envy, kibrahu wa hasadahu, and al-Qurtubi names the same pair. As-Sa'di separates two directions in which the pride runs. It rose against the command: istakbara 'ala amri-llah, he was arrogant towards the command of Allah. And it turned against the one he was told to honour: he showed enmity to Adam and to his offspring. One is a refusal of what came from above. The other is contempt for what stood beside him. The reply in 15:33 carries both at once.",
            "bn": "মুয়াসসার জানায়, ইবলীস এ কথা বলেছিল নিজের অহংকার আর হিংসা প্রকাশ করতে গিয়ে, কিবরাহু ওয়া হাসাদাহু। কুরতুবীও একই দুটি নাম নেন। সা'দী অহংকারের দুটি দিক আলাদা করে দেখান। একটা উঠেছিল হুকুমের বিরুদ্ধে: ইসতাকবারা আলা আমরিল্লাহ, সে আল্লাহর হুকুমের সামনে অহংকার দেখাল। আরেকটা ঘুরে গেল তার দিকে, যাকে সম্মান করতে বলা হয়েছিল: সে আদম (আঃ) আর তাঁর সন্তানদের প্রতি শত্রুতা দেখাল। প্রথমটা উপর থেকে আসা আদেশ মানতে অস্বীকার। দ্বিতীয়টা পাশে দাঁড়ানো জনের প্রতি তাচ্ছিল্য। ১৫:৩৩ আয়াতের জবাবে দুটোই একসঙ্গে আছে।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it. A general narration, not tied to this verse, names the same two faces of pride. Sahih Muslim (91) records from Abdullah b. Mas'ud that the Messenger of Allah ﷺ said: He who has in his heart the weight of a speck (dharra) of pride shall not enter Paradise. A person (amongst his hearers) said: Verily a person loves that his dress should be fine, and his shoes should be fine. He remarked: Verily, Allah is Graceful and He loves Grace. Pride is disdaining the truth (out of self-conceit) and contempt for the people.",
            "bn": "এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই আয়াতটির সঙ্গে কোনো হাদিস যুক্ত করেনি। তবে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে বাঁধা নয়, অহংকারের ঠিক এই দুই চেহারার নাম নেয়। সহীহ মুসলিম (৯১) আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বলেছেন: যার অন্তরে কণা (যাররা) পরিমাণ অহংকার আছে, সে জান্নাতে প্রবেশ করবে না। শ্রোতাদের একজন বলল, মানুষ তো চায় তার পোশাক সুন্দর হোক, তার জুতা সুন্দর হোক। তিনি বললেন: নিশ্চয় আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। অহংকার হলো আত্মম্ভরিতায় সত্যকে অগ্রাহ্য করা আর মানুষকে তুচ্ছ জ্ঞান করা।"
          },
          {
            "en": "Disdaining the truth and holding people in contempt: the two halves of the definition line up with the two directions as-Sa'di draws, though the narration itself speaks of pride in general and not of this scene. The questioner's worry is answered too. Wanting good clothes and good shoes is not what is meant. Pride is not in having something fine. It is in what a person does with a comparison: whether it turns into a reason to wave the truth away, or to look down on someone Allah has placed beside him.",
            "bn": "সত্যকে অগ্রাহ্য করা আর মানুষকে তুচ্ছ ভাবা: সংজ্ঞার এই দুই অংশ সা'দীর দেখানো দুই দিকের সঙ্গে মিলে যায়। তবে বর্ণনাটি সাধারণভাবে অহংকারের কথা বলে, এই দৃশ্যের কথা নয়। প্রশ্নকারীর দুশ্চিন্তারও জবাব আছে এতে। ভালো পোশাক, ভালো জুতা চাওয়া অহংকার নয়। ভালো কিছু থাকার মধ্যে অহংকার নেই। অহংকার লুকিয়ে থাকে তুলনাটা নিয়ে মানুষ কী করে, তার মধ্যে। সেই তুলনা কি সত্যকে ঠেলে সরানোর অজুহাত হয়ে উঠছে? নাকি আল্লাহ যাকে পাশে দাঁড় করিয়েছেন, তাকে ছোট করে দেখার কারণ হয়ে উঠছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Present, and So Addressed",
          "bn": "উপস্থিত ছিল, তাই আদেশও তার"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, which groups 15:31 to 15:40, takes up a question the passage raises: the command in 15:28 and 15:29 is addressed to the angels, so was Iblis bound by it? It answers from 7:12, What prevented you from prostrating when I commanded you, which shows the command reached him too. He was present among the angels, and when the most honoured of creation were told to pay homage to Adam, any other creature there was bound to follow. That, it says, is why Iblis never pleaded that he had not been asked.",
            "bn": "মাআরিফুল কুরআন ১৫:৩১ থেকে ১৫:৪০ আয়াত একসঙ্গে আলোচনা করে। মাআরিফ সেখানে এ অংশ থেকে ওঠা একটি প্রশ্ন ধরে: ১৫:২৮ ও ১৫:২৯ আয়াতের হুকুম তো ফেরেশতাদের উদ্দেশে, তাহলে ইবলীস কি তার আওতায় ছিল? জবাব দেয় ৭:১২ আয়াত থেকে: আমি যখন তোমাকে আদেশ দিলাম, তখন সাজদা করতে তোমাকে কিসে বাধা দিল? এ থেকে বোঝা যায়, হুকুম তার কাছেও পৌঁছেছিল। সে ফেরেশতাদের মাঝে উপস্থিত ছিল। সৃষ্টির সবচেয়ে সম্মানিতদের যখন আদম (আঃ)-কে সম্মান জানাতে বলা হলো, সেখানে থাকা অন্য যে-কারও জন্য তা মানা ছিল অনিবার্য। মাআরিফের মতে, এ কারণেই ইবলীস কখনো এ অজুহাত দেয়নি যে তাকে বলাই হয়নি।"
          },
          {
            "en": "His reply here bears that out. It argues from worth, not from exemption: not I was never told, but I am not one to. One more text should be noted with its author's verdict. Ibn Kathir, in his Arabic tafsir on this verse, mentions a report that at-Tabari transmitted from Ibn Abbas about earlier groups of angels who refused the same command. He calls it strange, says its being established from Ibn Abbas is doubtful, and judges that it is apparently from the Isra'iliyyat. Nothing is built on it here.",
            "bn": "এখানে তার জবাবও সে কথাই সমর্থন করে। সে ছাড় পাওয়ার যুক্তি দেয়নি, দিয়েছে মর্যাদার যুক্তি। বলেনি, আমাকে তো বলা হয়নি। বলেছে, আমি এ কাজের লোক নই। আরেকটি বর্ণনার কথাও বলা দরকার, সঙ্গে তার সম্পর্কে লেখকের রায়। ইবন কাসীর এ আয়াতের আরবি তাফসীরে একটি বর্ণনা আনেন, যা তাবারী ইবন আব্বাস (রাঃ) থেকে উদ্ধৃত করেছেন। তাতে আছে আগের কিছু ফেরেশতাদলের কথা, যারা একই হুকুম মানতে অস্বীকার করেছিল। ইবন কাসীর একে অদ্ভুত বলেন। ইবন আব্বাস (রাঃ) থেকে এটি আদৌ প্রমাণিত কি না, তাতে সন্দেহ প্রকাশ করেন, আর তাঁর বিচারে বাহ্যত এটি ইসরাঈলী বর্ণনা। এর উপর এখানে কিছুই দাঁড় করানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Refusal Left in Its Words",
          "bn": "নিজের ভাষাতেই রাখা এক অস্বীকার"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what Iblis said, and the passage condemns it. It describes Iblis and licenses nothing against any living person or community. It gives nobody the right to call an opponent Iblis, or to treat a people, a family or a class as carrying his nature. It would be a strange reading, too, that ranked human beings by origin on the strength of this verse, since ranking by origin is precisely the move the commentators condemn in it. The verse is a warning to look inward, not a label to hand out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ইবলীসের কথা উদ্ধৃত করে, আর গোটা অংশটি সে কথার নিন্দা করে। এখানে বর্ণনা ইবলীসের, আর কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিপক্ষকে ইবলীস ডাকার অধিকার এ আয়াত কাউকে দেয় না। কোনো জাতি, পরিবার বা শ্রেণিকে তার স্বভাবের বাহক ভাবারও না। আর এ আয়াতের জোরে মানুষকে উৎস দেখে উঁচু-নিচু ভাগ করা হবে অদ্ভুত পাঠ। কারণ উৎস দেখে মর্যাদা মাপার এই চালটাকেই তো তাফসীরকারেরা এখানে নিন্দা করেছেন। আয়াতটি নিজের ভেতরে তাকানোর সতর্কবার্তা, অন্যের গায়ে লাগানোর তকমা নয়।"
          },
          {
            "en": "The Qur'an lets the refusal stand in its own words, with its own logic intact, and does not argue with it inside the verse. The answer comes in what follows: in 15:34 Iblis is told to go out, for he is outcast, and in 15:35 that the curse is on him until the Day of Recompense. Those verses have their own place and are left for them. Here the reader is simply shown what the refusal sounds like from the inside, so that the same tone can be recognised when it rises in one's own voice.",
            "bn": "কুরআন অস্বীকারটাকে তার নিজের ভাষায়, নিজের যুক্তিসহ রেখে দিয়েছে। আয়াতের ভেতরে তার সঙ্গে তর্কে যায়নি। জবাব এসেছে পরের আয়াতগুলোতে। ১৫:৩৪ আয়াতে ইবলীসকে বলা হলো, বেরিয়ে যাও, তুমি বিতাড়িত। ১৫:৩৫ আয়াতে বলা হলো, বিচার দিবস পর্যন্ত তোমার উপর লা'নত। সে আয়াতগুলোর নিজস্ব জায়গা আছে, আলোচনা সেখানেই হবে। এখানে পাঠককে শুধু দেখানো হচ্ছে, ভেতর থেকে এমন অস্বীকার কেমন শোনায়। যাতে একই সুর নিজের গলায় উঠলে তা চিনে ফেলা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Comparing to Refusing",
          "bn": "তুলনা থেকে অস্বীকারের পথে"
        },
        "p": [
          {
            "en": "The steps are easy to trace in daily life. A right thing is asked of me. Before answering the request, I measure the one who asks, or the one who would benefit. I find something in my origin that seems to outrank theirs: family, schooling, money, the city I grew up in. Then I describe myself: I am not someone who apologises first, I do not take advice from people younger than me, that work is beneath my degree. By the time the refusal arrives, it no longer feels like disobedience. It feels like self-respect.",
            "bn": "দৈনন্দিন জীবনে ধাপগুলো সহজেই চোখে পড়ে। আমাকে একটা ভালো কাজ করতে বলা হলো। অনুরোধের জবাব দেওয়ার আগে আমি মেপে নিই, কে বলছে, বা কার উপকার হবে। নিজের উৎসে এমন কিছু খুঁজে পাই যা তার চেয়ে উঁচু মনে হয়: বংশ, পড়াশোনা, টাকা, কোন শহরে বড় হয়েছি। তারপর নিজের পরিচয় দিই। আমি আগে মাফ চাওয়ার লোক নই। বয়সে ছোটদের পরামর্শ আমি নিই না। ও কাজ আমার ডিগ্রির সঙ্গে যায় না। অস্বীকারটা যখন আসে, ততক্ষণে তাকে আর নাফরমানি মনে হয় না। মনে হয় আত্মসম্মান।"
          },
          {
            "en": "The shape of the sentence is the warning sign: I am not one to. When I hear it in my own mouth, it is worth pausing to ask what it is about. Is it a real limit, something I should not do? Or is it the old argument from material, dressed in newer clothes? At 15:26 the point was made that the honour given to Adam's children never rested in the clay. This verse shows the other side of that lesson: the creature who made his own material the measure of worth ended by setting it against the command of Allah.",
            "bn": "বাক্যের গড়নটাই সতর্কসংকেত: আমি এ কাজের লোক নই। নিজের মুখে কথাটা শুনলে একটু থেমে ভাবা ভালো, আসলে কী নিয়ে বলছি। এটা কি সত্যিকারের সীমা, এমন কিছু যা আমার করা উচিত নয়? নাকি উপাদান নিয়ে সেই একই পুরোনো যুক্তি, শুধু নতুন পোশাকে? ১৫:২৬ আয়াতে দেখা গেছে, আদমসন্তানের সম্মান কখনো মাটির মধ্যে ছিল না। এ আয়াত সেই শিক্ষার উল্টো পিঠ দেখায়। যে নিজের উপাদানকে মর্যাদার মাপকাঠি বানাল, শেষে সে সেটাকেই দাঁড় করাল আল্লাহর হুকুমের বিপরীতে।"
          },
          {
            "en": "A few turns follow. When I am asked to do something right, I can answer the request before I look at who made it. When I catch myself ranking someone by where they come from, I can remember whose argument that was. When the truth reaches me through a person I thought beneath me, I can take it as the truth and not as an insult. And when I feel the pull to say I am not one to, I can do the small, plain thing asked of me, and let obedience come before the question of who I am.",
            "bn": "কয়েকটা কাজের কথা এখান থেকে আসে। ভালো কিছু করতে বলা হলে, কে বলছে তা দেখার আগে অনুরোধটার জবাব দিতে পারি। কাউকে তার উৎস দেখে ছোট-বড় মাপছি টের পেলে মনে করতে পারি, যুক্তিটা আসলে কার ছিল। যাকে নিজের চেয়ে নিচে ভেবেছি, তার মুখ দিয়ে সত্য এলে সেটাকে অপমান হিসেবে না নিয়ে সত্য হিসেবেই নিতে পারি। আর যখন মুখে আসতে চায়, আমি এ কাজের লোক নই, তখন আমাকে করতে বলা ছোট, সাধারণ একটা কাজ চুপচাপ সেরে ফেলতে পারি। আমি কে, সে প্রশ্নের আগে থাকুক আনুগত্য।"
          }
        ]
      }
    ]
  },
  "15:35": {
    "sections": [
      {
        "h": {
          "en": "Six Words After Rajim",
          "bn": "রাজীমের পরে ছয়টি শব্দ"
        },
        "p": [
          {
            "en": "Wa-inna 'alayka l-la'nata ila yawmi d-din: and indeed, upon you is the curse until the Day of Recompense. Six words in Arabic, and they finish a sentence that began in the verse before. In 15:34 Allah says to Iblis, depart from it, for you are rajim, driven out. This verse joins that order with wa, and, so the expulsion and the curse are spoken as one decree. Ibn Kathir reads the pair that way, moving in a single sentence from the command to leave to the curse that follows him.",
            "bn": "ওয়া ইন্না আলাইকাল লা‘নাতা ইলা ইয়াওমিদ দীন: আর নিশ্চয় বিচার দিবস পর্যন্ত তোমার উপর লা‘নত। আরবিতে ছয়টি শব্দ, আর এগুলো আগের আয়াতে শুরু হওয়া কথাটাকে শেষ করে। ১৫:৩৪ আয়াতে আল্লাহ ইবলীসকে বলেন, এখান থেকে বেরিয়ে যাও, কারণ তুমি রাজীম, বিতাড়িত। এ আয়াত ‘ওয়া’, অর্থাৎ ‘আর’ দিয়ে সেই আদেশের সঙ্গে জুড়ে যায়। ফলে বের করে দেওয়া আর লা‘নত এক সিদ্ধান্ত হিসেবেই উচ্চারিত হয়। ইবন কাসীরও জোড়াটা এভাবেই পড়েন। একটিমাত্র বাক্যে তিনি বেরিয়ে যাওয়ার আদেশ থেকে সরাসরি চলে যান সেই লা‘নতে, যা তার পিছু নেয়।"
          },
          {
            "en": "What came before is pointed to and not retold. In 15:31 Iblis refused to be with those who prostrated, and the reply he gave when asked, in 15:33, has its own article; so does his plea for respite in 15:36, which comes next. Ma'arif al-Qur'an, in a passage grouped over 15:31 to 15:40, closes its discussion of the command to prostrate with a line that bears on this verse: the divine wrath, it says, was against his failure to join the angels who prostrated.",
            "bn": "আগে যা ঘটেছে, এখানে শুধু তার দিকে ইশারা করা হলো, নতুন করে বলা হলো না। ১৫:৩১ আয়াতে ইবলীস সাজদাকারীদের সঙ্গে থাকতে অস্বীকার করে। জিজ্ঞেস করার পর সে যে জবাব দেয়, ১৫:৩৩ আয়াতে, তার আলাদা প্রবন্ধ আছে। পরের আয়াতে তার অবকাশ চাওয়া, ১৫:৩৬, সেটারও আছে। মা‘আরিফুল কুরআন ১৫:৩১ থেকে ১৫:৪০ পর্যন্ত আয়াত একসঙ্গে আলোচনা করেছে। সাজদার আদেশ নিয়ে কথা শেষ করতে গিয়ে সেখানে একটি বাক্য আছে, যা এ আয়াতের সঙ্গে সরাসরি যুক্ত: আল্লাহর ক্রোধ নেমেছিল সাজদাকারী ফেরেশতাদের সঙ্গে শামিল না হওয়ার কারণে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Curse, Glossed as Mine",
          "bn": "লা‘নত মানে আমার লা‘নত"
        },
        "p": [
          {
            "en": "Here the curse carries the definite article: al-la'na, the curse. Where the same scene is told in Surah Sad, the word is la'nati, My curse (38:78). Al-Qurtubi's entire comment on this verse is a short line that joins the two: ay la'nati, ka-ma fi surati Sad, that is, My curse, as in Surah Sad. On his gloss, al-la'na here means what la'nati says there. The curse is Allah's own, not a misfortune of uncertain source.",
            "bn": "এ আয়াতে লা‘নত শব্দটি এসেছে নির্দিষ্টবাচক ‘আল’ নিয়ে: আল-লা‘নাহ, সেই লা‘নত। সূরা সাদে একই দৃশ্যের বর্ণনায় শব্দটি লা‘নাতী, আমার লা‘নত (৩৮:৭৮)। এ আয়াতে কুরতুবীর পুরো মন্তব্য ছোট্ট একটি লাইন, আর তা দুটি শব্দকে মিলিয়ে দেয়: আই লা‘নাতী, কামা ফী সূরাতি সাদ, অর্থাৎ আমার লা‘নত, যেমনটি সূরা সাদে আছে। তাঁর ব্যাখ্যায় এখানকার আল-লা‘নাহ মানে সেখানকার লা‘নাতী। লা‘নতটা আল্লাহর নিজের, অজানা কোনো উৎস থেকে আসা দুর্ভাগ্য নয়।"
          },
          {
            "en": "The article on 38:78 already sets the two wordings side by side and follows what the commentators on Surah Sad say about the curse there, so that comparison is not repeated. What al-Qurtubi adds from this side is useful: he reads this verse by that verse, so a reader of al-Hijr may borrow the plainer word from Surah Sad. Nothing in his line suggests that the two differ in meaning, and nothing further is claimed here about why the wording changes between the surahs.",
            "bn": "৩৮:৭৮ আয়াতের প্রবন্ধে দুটি শব্দরূপ পাশাপাশি রাখা হয়েছে, আর সূরা সাদের তাফসীরকারেরা সেখানে লা‘নত নিয়ে কী বলেন তাও দেখা হয়েছে। তাই সে তুলনা এখানে আবার করা হলো না। এদিক থেকে কুরতুবী যা যোগ করেন, তা কাজের। তিনি এ আয়াতকে পড়েন ওই আয়াতের আলোয়। ফলে সূরা হিজরের পাঠক সূরা সাদের স্পষ্টতর শব্দটি ধার নিতে পারেন। তাঁর লাইনে এমন কোনো ইঙ্গিত নেই যে দুটির অর্থ আলাদা। আর এক সূরা থেকে আরেক সূরায় শব্দ কেন বদলায়, সে ব্যাপারে এখানে আর কোনো দাবি করা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Anger Shown by a Driving Out",
          "bn": "তাড়িয়ে দেওয়ায় প্রকাশিত ক্রোধ"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the verse through what Allah did: wa-inna ghadaba Llahi 'alayka bi-ikhrajihi iyyaka mina s-samawati wa-tardika 'anha, and indeed Allah's anger is upon you, by His putting you out of the heavens and His driving you from them. It is anger, and it takes the form of an exit: Iblis is moved out of a place and driven away from it. The sentence that closes his account is also the sentence that changes where he stands.",
            "bn": "তাবারী আয়াতটির ব্যাখ্যা দেন আল্লাহ যা করেছেন তার মধ্য দিয়ে: ওয়া ইন্না গাদাবাল্লাহি আলাইকা বি-ইখরাজিহী ইয়্যাকা মিনাস সামাওয়াতি ওয়া তারদিকা আনহা। অর্থাৎ তোমার উপর আল্লাহর ক্রোধ, তিনি তোমাকে আসমান থেকে বের করে দিয়েছেন আর সেখান থেকে তাড়িয়ে দিয়েছেন। লা‘নত এখানে ক্রোধ, আর সে ক্রোধ প্রকাশ পেয়েছে বের করে দেওয়ায়। ইবলীসকে একটা জায়গা থেকে সরিয়ে দেওয়া হয়, সেখান থেকে তাড়িয়ে দেওয়া হয়। যে বাক্যে তার হিসাব শেষ হয়, সেই বাক্যই বদলে দেয় সে কোথায় দাঁড়িয়ে আছে।"
          },
          {
            "en": "At-Tabari does not define la'na here. He says he has explained its meaning in other places, fully enough that he need not repeat it, and then he stops. That deferral is worth noticing. His comment on this verse is not a dictionary entry but an application: in this scene, he says, the curse is the anger that shows itself in the expulsion. Those other passages of his were not consulted for this verse, so nothing from them is reported here.",
            "bn": "তাবারী এখানে লা‘নতের সংজ্ঞা দেন না। তিনি বলেন, অন্য জায়গায় তিনি এর অর্থ এমনভাবে বুঝিয়ে দিয়েছেন যে এখানে আবার বলার দরকার নেই। এটুকু বলেই তিনি থামেন। এই পিছিয়ে রাখাটা লক্ষ করার মতো। এ আয়াতে তাঁর মন্তব্য অভিধানের ভুক্তি নয়, বরং প্রয়োগ। তাঁর কথায়, এ দৃশ্যে লা‘নত হলো সেই ক্রোধ, যা বের করে দেওয়ার মধ্যে প্রকাশ পেয়েছে। তাঁর ওই অন্য আলোচনাগুলো এ আয়াতের জন্য দেখা হয়নি। তাই সেখান থেকে কিছু এখানে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Blame, Reproach and Distance",
          "bn": "নিন্দা, দোষ আর দূরত্ব"
        },
        "p": [
          {
            "en": "The Muyassar, which comments on 15:34 and 15:35 together, gives the curse a second content: al-la'na wa-l-bu'd min rahmati, the curse and distance from My mercy. In the same sentence it glosses rajim, the last word of 15:34: fa-innaka matrudun min kulli khayr, for you are driven away from every good. So where at-Tabari speaks of a place left behind, the Muyassar speaks of what is lost with it.",
            "bn": "মুয়াসসার ১৫:৩৪ ও ১৫:৩৫ আয়াত একসঙ্গে ব্যাখ্যা করেছে, আর লা‘নতের আরেকটা অর্থ সামনে আনে: আল-লা‘নাতু ওয়াল বু‘দু মিন রাহমাতী, লা‘নত আর আমার রহমত থেকে দূরত্ব। একই বাক্যে সে ১৫:৩৪ আয়াতের শেষ শব্দ রাজীমেরও ব্যাখ্যা দেয়: ফা-ইন্নাকা মাতরূদুন মিন কুল্লি খাইর, কারণ তুমি সব কল্যাণ থেকে বিতাড়িত। তাবারী যেখানে বলেন ছেড়ে আসা জায়গার কথা, মুয়াসসার সেখানে বলে জায়গার সঙ্গে কী হারিয়ে গেল তার কথা।"
          },
          {
            "en": "As-Sa'di uses a pair of words before he reaches the same distance: adh-dhamm wa-l-'ayb, blame and reproach, wa-l-bu'd 'an rahmati Llah, and distance from Allah's mercy. His first pair adds something the others leave unsaid. The curse is not only a removal; it is also a verdict of blame that attaches to the one who earned it. Read together, the three commentators describe the curse from three sides: what it does to his place, what it does to his share of mercy, and what it says about him.",
            "bn": "সা'দী একই দূরত্বের কথায় পৌঁছানোর আগে আরও দুটি শব্দ ব্যবহার করেন: আয-যাম্মু ওয়াল আইব, নিন্দা আর দোষারোপ, ওয়াল বু‘দু আন রাহমাতিল্লাহ, আর আল্লাহর রহমত থেকে দূরত্ব। প্রথম জোড়াটা এমন কিছু যোগ করে, যা অন্যরা বলেননি। লা‘নত কেবল সরিয়ে দেওয়া নয়। এটা নিন্দার এক রায়ও, যে তা কামাই করেছে তার গায়ে যা লেগে থাকে। তিনজন তাফসীরকারকে একসঙ্গে পড়লে লা‘নতটা তিন দিক থেকে দেখা যায়। তার জায়গার কী হলো, রহমতে তার ভাগের কী হলো, আর তার সম্পর্কে এ লা‘নত কী বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heavens, Garden or High Rank",
          "bn": "আসমান, জান্নাত নাকি উঁচু মর্যাদা"
        },
        "p": [
          {
            "en": "The verse before says: depart from it, minha. It does not name the place, and the commentators consulted fill the pronoun in three ways. At-Tabari, in his comment on this verse, has Iblis put out of the heavens, mina s-samawat. The Muyassar has fa-khruj mina l-janna, depart from the Garden. Ibn Kathir, in the Arabic consulted, speaks of al-manzila allati kana fiha mina l-mala'i l-a'la, the rank he held among the highest assembly; the abridged English renders it as the position he held among the highest of heights.",
            "bn": "আগের আয়াতে আছে: এখান থেকে বেরিয়ে যাও, মিনহা। জায়গাটার নাম সেখানে বলা হয়নি, আর যে তাফসীরগুলো দেখা হয়েছে সেগুলো সর্বনামটি তিনটি ভিন্ন উপায়ে ভরাট করে। তাবারী এ আয়াতের ব্যাখ্যায় বলেন, ইবলীসকে বের করা হয়েছিল আসমান থেকে, মিনাস সামাওয়াত। মুয়াসসার বলে, ফাখরুজ মিনাল জান্নাহ, জান্নাত থেকে বেরিয়ে যাও। ইবন কাসীরের আরবি পাঠে আছে আল-মানযিলাতুল্লাতী কানা ফীহা মিনাল মালায়িল আ‘লা, ঊর্ধ্বজগতের সমাবেশে সে যে মর্যাদায় ছিল। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: সর্বোচ্চ উচ্চতায় সে যে অবস্থানে ছিল।"
          },
          {
            "en": "None of these sources argues against the others here, so the three readings are left side by side, and none is preferred. What they share is plain enough: Iblis had a place, whatever its name, and he was told to leave it. The verse that holds the pronoun, 15:34, has no article of its own yet, so the question is only noted here. The parallels in 7:13, 7:18 and 38:77, which use the same word minha, are pointed to without comment.",
            "bn": "এখানে কোনো উৎসই অন্যটির বিরুদ্ধে যুক্তি দেয় না। তাই তিনটি পাঠ পাশাপাশি রাখা হলো, কোনোটিকে প্রাধান্য দেওয়া হলো না। তাদের মধ্যে যা মিল, তা যথেষ্ট পরিষ্কার। নাম যা-ই হোক, ইবলীসের একটা জায়গা ছিল, আর তাকে সেখান থেকে চলে যেতে বলা হয়েছিল। যে আয়াতে সর্বনামটি আছে, সেই ১৫:৩৪ আয়াতের নিজস্ব প্রবন্ধ এখনো নেই, তাই প্রশ্নটা এখানে শুধু উল্লেখ করা হলো। ৭:১৩, ৭:১৮ ও ৩৮:৭৭ আয়াতেও একই শব্দ মিনহা আছে। সেগুলোর দিকে কেবল ইশারা করা হলো, কোনো মন্তব্য ছাড়া।"
          },
          {
            "en": "Ibn Kathir describes the order itself with a careful word. Allah commanded Iblis to leave amran kawniyyan la yukhalafu wa la yumana', a command of His decree, which is not disobeyed and cannot be resisted. He does not, in this passage, set it against the earlier command to prostrate. Yet the reader of 15:32 and 15:33 already knows that the earlier command was refused. The order to leave was of another kind. Iblis argued with the first; when the second was given, he could not stay.",
            "bn": "আদেশটি কেমন ছিল, ইবন কাসীর তা বলেন একটি সতর্ক শব্দে। আল্লাহ ইবলীসকে বেরিয়ে যেতে বলেছিলেন আমরান কাওনিয়্যান লা ইউখালাফু ওয়া লা ইউমানা‘ হিসেবে। অর্থাৎ এমন আদেশ, যা তাঁর ফয়সালা থেকে আসে, যা অমান্য করা যায় না, যাকে ঠেকানোও যায় না। এ অংশে তিনি একে সাজদার আগের আদেশের সঙ্গে মিলিয়ে দেখান না। তবে ১৫:৩২ ও ১৫:৩৩ আয়াত যিনি পড়েছেন, তিনি জানেন আগের আদেশটি অমান্য করা হয়েছিল। বেরিয়ে যাওয়ার আদেশ ছিল ভিন্ন ধরনের। প্রথম আদেশের সঙ্গে ইবলীস তর্ক করেছিল। দ্বিতীয়টি আসার পর সে আর থাকতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Clinging Until the Requital",
          "bn": "প্রতিফলের দিন পর্যন্ত লেগে থাকা"
        },
        "p": [
          {
            "en": "Ila yawmi d-din, until the Day of Recompense. The commentators consulted who name the day agree on it. At-Tabari calls it yawm al-mujazat, the Day of Requital, and adds wa-dhalika yawm al-qiyama, and that is the Day of Resurrection. The Muyassar spells out what happens on it: the day on which people are raised for reckoning and recompense. Ibn Kathir also names it the Day of Resurrection. Both glosses take din as repayment, the settling of accounts.",
            "bn": "ইলা ইয়াওমিদ দীন, বিচার দিবস পর্যন্ত। যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে যারা দিনটির নাম বলে, তারা এ ব্যাপারে একমত। তাবারী একে বলেন ইয়াওমুল মুজাযাত, প্রতিফলের দিন, তারপর যোগ করেন: ওয়া যালিকা ইয়াওমুল কিয়ামাহ, আর সেটা কিয়ামতের দিন। মুয়াসসার সেদিন কী হবে তা খুলে বলে: যেদিন মানুষকে হিসাব আর প্রতিফলের জন্য ওঠানো হবে। ইবন কাসীরও একে কিয়ামতের দিন বলেন। দুটি ব্যাখ্যাই দীনকে নেয় প্রতিদান অর্থে, অর্থাৎ হিসাব চুকিয়ে দেওয়া।"
          },
          {
            "en": "What does the curse do until then? Ibn Kathir answers with a run of descriptions: a curse la tazalu muttasilatan bihi, lahiqatan lahu, mutawatiratan 'alayhi, that never stops being joined to him, follows close behind him, and comes upon him again and again until the Day of Resurrection. The abridged English puts it as a curse that would hound him. The picture is of something that keeps pace with Iblis wherever he goes.",
            "bn": "সেদিন পর্যন্ত লা‘নত কী করে? ইবন কাসীর এর জবাব দেন পরপর কয়েকটি বিশেষণে: লা তাযালু মুত্তাসিলাতান বিহী, লাহিকাতান লাহু, মুতাওয়াতিরাতান আলাইহি। অর্থাৎ এমন লা‘নত, যা কখনো তার থেকে বিচ্ছিন্ন হয় না, তার ঠিক পেছনে পেছনে চলে, আর কিয়ামতের দিন পর্যন্ত বারবার তার উপর এসে পড়ে। সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এ লা‘নত তাকে তাড়া করে ফিরবে। ছবিটা এমন কিছুর, যা ইবলীস যেখানেই যায় তার সঙ্গে সঙ্গে চলে।"
          },
          {
            "en": "As-Sa'di draws a further conclusion. In this verse and those like it, he says, there is evidence that Iblis will go on in his disbelief and in his distance from good. The until, then, is not read by any commentator consulted here as a release. None of them says the curse lifts when that Day comes, and nothing of the kind is said here. What follows the Day is told in other verses, among them 7:18 and 38:85, and the article on 38:78 takes up the question of until more fully.",
            "bn": "সা'দী আরও একটি সিদ্ধান্ত টানেন। তাঁর মতে এ আয়াত আর এর মতো আয়াতগুলোতে প্রমাণ আছে যে ইবলীস তার কুফরি আর কল্যাণ থেকে দূরত্বে স্থির থাকবে। তাহলে ‘পর্যন্ত’ শব্দটিকে এখানে দেখা কোনো তাফসীরকার মুক্তির সময়সীমা হিসেবে পড়েননি। সেদিন এলে লা‘নত উঠে যাবে, এমন কথা তাঁদের কেউ বলেননি, এখানেও বলা হচ্ছে না। সেদিনের পরে কী হবে, তা অন্য আয়াতে বলা আছে, যেমন ৭:১৮ ও ৩৮:৮৫। আর ‘পর্যন্ত’ শব্দের প্রশ্নটি ৩৮:৭৮ আয়াতের প্রবন্ধে আরও বিস্তারিত আলোচিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Told Alongside",
          "bn": "পাশে বলা দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Baghawi brings an addition, and he introduces it with qila, it is said, without naming who said it: that the people of the heavens curse Iblis as the people of the earth curse him, so that he is cursed in heaven and on earth. Because he gives no source, it is reported here only as a saying he records, and nothing is built on it. The verse itself says only that the curse is upon him; who else joins in it is not part of its wording.",
            "bn": "বাগাভী একটি কথা যোগ করেন, আর শুরু করেন কীলা দিয়ে, অর্থাৎ বলা হয়। কে বলেছেন, তা তিনি জানান না। কথাটি হলো, আসমানের অধিবাসীরা ইবলীসকে লা‘নত করে, যেমন জমিনের অধিবাসীরা করে, ফলে সে আসমানেও লা‘নতপ্রাপ্ত, জমিনেও। তিনি কোনো উৎস দেননি, তাই কথাটা এখানে কেবল তাঁর উল্লেখ করা একটি উক্তি হিসেবেই আনা হলো, এর উপর কিছু দাঁড় করানো হলো না। আয়াত নিজে শুধু বলে, লা‘নত তার উপর। আর কে কে তাতে শরিক হয়, সেটা আয়াতের শব্দে নেই।"
          },
          {
            "en": "The abridged English of Ibn Kathir carries a report from Sa'id ibn Jubayr, a Successor, which it says Ibn Abi Hatim recorded. It concerns a change in Iblis's form when he was cursed, and a sound linked to that moment. It is the word of a Successor, not a hadith of the Prophet ﷺ, and the text consulted gives no grading for it. It is noted only so that the reader knows it exists; its details are not used here.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে তাবিঈ সাঈদ ইবন জুবাইরের একটি বর্ণনা আছে। সেখানে বলা হয়েছে, ইবন আবী হাতিম তা বর্ণনা করেছেন। বর্ণনাটির বিষয়, লা‘নতের সময় ইবলীসের চেহারায় একটা পরিবর্তন, আর সে মুহূর্তের সঙ্গে যুক্ত একটা আওয়াজ। এটা একজন তাবিঈর কথা, নবী ﷺ-এর হাদিস নয়। যে পাঠ দেখা হয়েছে, তাতে এর কোনো মান উল্লেখ নেই। পাঠক যেন জানেন এমন একটি বর্ণনা আছে, শুধু সেজন্য উল্লেখ করা হলো। এর খুঁটিনাটি এখানে কাজে লাগানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Refuge First, Then His Curse",
          "bn": "আগে আশ্রয়, তারপর আল্লাহর লা‘নত"
        },
        "p": [
          {
            "en": "No commentary consulted for this verse attaches a hadith of the Prophet ﷺ to it, and none gives an occasion of revelation. One sound narration, not attached to this verse, shows the Prophet ﷺ facing Iblis himself. Sahih Muslim (542) records from Abu ad-Darda' that the Prophet ﷺ was heard in prayer seeking refuge and then cursing, and was seen stretching out his hand. Afterwards he said: \"Allah's enemy Iblis came with a flame of fire to put it in my face, so I said three times: 'I Seek refuge in Allah from thee.' Then I said three times: 'I curse thee with Allah's full curse.'\"",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি, কোনো শানে নুযূলও দেয়নি। একটি সহীহ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়। সেখানে দেখা যায়, নবী ﷺ খোদ ইবলীসের মুখোমুখি। সহীহ মুসলিম (৫৪২) আবুদ দারদা (রাঃ) থেকে বর্ণনা করে, নামাজের মধ্যে নবী ﷺ-কে আশ্রয় চাইতে আর তারপর লা‘নত করতে শোনা গেল, আর তাঁকে হাত বাড়িয়ে দিতে দেখা গেল। পরে তিনি বললেন: আল্লাহর দুশমন ইবলীস আগুনের একটা শিখা নিয়ে এসেছিল আমার মুখে লাগিয়ে দিতে। তখন আমি তিনবার বললাম, আমি তোমার থেকে আল্লাহর কাছে আশ্রয় চাই। তারপর তিনবার বললাম, আমি তোমাকে আল্লাহর পূর্ণ লা‘নত দিয়ে লা‘নত করি।"
          },
          {
            "en": "The order in that report is worth seeing. Refuge comes first, and then the curse, and the curse is not his own invention but Allah's: bi-la'nati Llahi t-tamma, with Allah's complete curse. He names the being already cursed in this verse, and he names no one else. Muslim records the narration in his Sahih, and it is given here as he records it: a general narration about Iblis, not an explanation of 15:35, and not a model for cursing anyone else.",
            "bn": "বর্ণনাটির ক্রম লক্ষ করার মতো। আগে আশ্রয়, তারপর লা‘নত। আর সে লা‘নত তাঁর নিজের বানানো নয়, আল্লাহর: বি-লা‘নাতিল্লাহিত তাম্মাহ, আল্লাহর পূর্ণ লা‘নত দিয়ে। তিনি নাম ধরেছেন তারই, যে এ আয়াতে আগেই লা‘নতপ্রাপ্ত, আর কারও নয়। মুসলিম তাঁর সহীহ গ্রন্থে বর্ণনাটি এনেছেন, আর এখানে তা আনা হলো তিনি যেভাবে এনেছেন সেভাবেই। এটা ইবলীস সম্পর্কে একটি সাধারণ বর্ণনা, ১৫:৩৫ আয়াতের ব্যাখ্যা নয়, আর অন্য কাউকে লা‘নত করার নমুনাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tongue Kept From Cursing",
          "bn": "অভিশাপ থেকে সংযত জিহ্বা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse records a curse spoken by Allah on a single named being, Iblis, for a refusal the Qur'an itself describes. It licenses nothing against any living person or community, and it hands no one a list of people to curse. This article curses no one in its own voice. The same collection also records the Prophet ﷺ saying: \"It does not seem proper for a Siddiq that he should be an invoker of curse\" (Muslim 2597), and: \"The invoker of curse would neither be intercessor nor witness on the Day of Resurrection\" (Muslim 2598).",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নাম ধরে একজন নির্দিষ্ট সত্তার উপর আল্লাহর উচ্চারিত লা‘নতের কথা বলে। সে ইবলীস, আর কারণ এমন এক অস্বীকার, যার বর্ণনা কুরআন নিজেই দিয়েছে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। লা‘নত করার জন্য কারও হাতে কোনো তালিকাও তুলে দেয় না। এ প্রবন্ধ নিজের ভাষায় কাউকে লা‘নত করে না। একই গ্রন্থে নবী ﷺ-এর এ কথাও আছে: কোনো সিদ্দীকের জন্য অভিশাপদাতা হওয়া শোভা পায় না (মুসলিম ২৫৯৭)। আরও আছে: যারা অভিশাপ দেয়, কিয়ামতের দিন তারা সুপারিশকারীও হবে না, সাক্ষীও হবে না (মুসলিম ২৫৯৮)।"
          },
          {
            "en": "So the verse turns inward. Ma'arif ties the wrath to his failure to join those who prostrated, and when Iblis was asked why, his answer in 15:33 was a reason for refusing, not a return. As-Sa'di reads this verse as evidence that he will go on as he is. The distance from mercy that the commentators describe came at the end of a refusal that was kept. The reader is left with a quieter question: is there a refusal I have held on to, and dressed up as a reason?",
            "bn": "তাই আয়াতটি ভেতরের দিকে ফেরে। মা‘আরিফুল কুরআন ক্রোধকে যুক্ত করেছে সাজদাকারীদের সঙ্গে শামিল না হওয়ার সঙ্গে। আর ইবলীসকে যখন কারণ জিজ্ঞেস করা হলো, ১৫:৩৩ আয়াতে তার জবাব ছিল অস্বীকারের পক্ষে যুক্তি, ফিরে আসা নয়। সা'দী এ আয়াতকে প্রমাণ হিসেবে পড়েন যে সে যেমন আছে তেমনই থেকে যাবে। তাফসীরকারেরা রহমত থেকে যে দূরত্বের কথা বলেন, তা এসেছিল আঁকড়ে রাখা এক অস্বীকারের শেষে। পাঠকের জন্য থেকে যায় একটা নীরব প্রশ্ন: এমন কোনো অস্বীকার কি আমি ধরে রেখেছি, যাকে যুক্তির পোশাক পরিয়ে দিয়েছি?"
          },
          {
            "en": "Two practical things follow. Each recitation of the Qur'an begins by seeking refuge in Allah from Satan, the outcast, and this verse shows whom that refuge is from and why it is needed. And when anger rises, the curse stays off the tongue, whether its target is a person or anything else, because the curse in this verse belongs to Allah, was laid by Him on Iblis by name, and was never handed to anyone to spread.",
            "bn": "এখান থেকে দুটি কাজের কথা আসে। কুরআনের প্রতিটি তিলাওয়াত শুরু হয় বিতাড়িত শয়তান থেকে আল্লাহর কাছে আশ্রয় চেয়ে। এ আয়াত দেখিয়ে দেয়, সে আশ্রয় কার থেকে, আর কেন তা দরকার। আর রাগ যখন চড়ে যায়, তখন অভিশাপ যেন জিহ্বায় না আসে, লক্ষ্য মানুষ হোক বা অন্য কিছু। কারণ এ আয়াতের লা‘নত আল্লাহর। তিনিই তা রেখেছেন নাম ধরে ইবলীসের উপর। ছড়িয়ে দেওয়ার জন্য তা কাউকে দেওয়া হয়নি।"
          }
        ]
      }
    ]
  },
  "15:36": {
    "sections": [
      {
        "h": {
          "en": "Cursed, Then Asking for Time",
          "bn": "লা‘নতের পরেই সময় চাওয়া"
        },
        "p": [
          {
            "en": "This verse comes straight after a sentence has been passed. In 15:34 and 15:35 Allah tells Iblis to leave, calls him rajim, expelled, and declares the curse on him until the Day of Recompense. The refusal that brought this on was the subject of 15:33, where he would not prostrate to a human made from clay; that reply is not reopened here. What follows the curse is the verse in front of us, six words in Arabic: qala rabbi fa-anzirni ila yawmi yub'athun, he said, my Lord, then grant me respite until the Day they are raised.",
            "bn": "রায় ঘোষণার ঠিক পরেই এ আয়াত। ১৫:৩৪ ও ১৫:৩৫ আয়াতে আল্লাহ ইবলীসকে বেরিয়ে যেতে বলেন, তাকে রাজীম অর্থাৎ বিতাড়িত বলেন, আর জানিয়ে দেন, বিচার দিবস পর্যন্ত তার উপর লা‘নত। যে অস্বীকার থেকে এ পরিণতি, তার আলোচনা হয়েছে ১৫:৩৩ আয়াতে, যেখানে সে কাদামাটির তৈরি মানুষকে সাজদা করতে রাজি হয়নি। সে জবাব এখানে আবার খোলা হবে না। লা‘নতের পরে যা আসে, তা-ই আমাদের সামনের আয়াত, আরবিতে মাত্র ৬টি শব্দ: কালা রব্বি ফাআনযিরনী ইলা ইয়াওমি ইউব‘আসূন। সে বলল, হে আমার রব, তাহলে যেদিন তাদের ওঠানো হবে, সেদিন পর্যন্ত আমাকে অবকাশ দিন।"
          },
          {
            "en": "The whole request sits in one verb. Anzirni asks for a delay, and as-Sa'di glosses it with a single word, amhilni: give me time, let me be. What is asked for is not a thing but a length, measured to a day, and the day is named by what happens on it. Yub'athun is passive and names no one who does the raising; the commentators below supply the sense. Notice what the request leaves out. There is no word of regret in it and no plea to have the curse lifted. The one who has just been cursed asks only to go on living.",
            "bn": "গোটা আবেদনটা একটিমাত্র ক্রিয়ায় ধরা। আনযিরনী হলো মেয়াদ পিছিয়ে দেওয়ার আবেদন, আর সা'দী এর ব্যাখ্যা দেন এক শব্দে: আমহিলনী, আমাকে সময় দিন, ছাড় দিন। সে কোনো জিনিস চায়নি, চেয়েছে সময়ের একটা দৈর্ঘ্য, যার শেষ একটা দিনে। আর দিনটার পরিচয় সেদিন যা ঘটবে তা দিয়ে। ইউব‘আসূন কর্মবাচ্য, কে ওঠাবেন তা বলা নেই। অর্থটা খুলে বলেন তাফসীরকারেরা, সামনে তা আসছে। লক্ষ করুন, আবেদনে কী নেই। এতে অনুশোচনার একটি শব্দও নেই, লা‘নত তুলে নেওয়ার কোনো মিনতিও নেই। সদ্য লা‘নতপ্রাপ্ত সে কেবল বেঁচে থাকতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Since You Have Put Me Out",
          "bn": "যেহেতু বের করেই দিলেন"
        },
        "p": [
          {
            "en": "At-Tabari's paraphrase gives the small particle fa, then, its cause. In his wording Iblis says: my Lord, since You have driven me out of the heavens and cursed me, then postpone me until the day You raise Your creation from their graves and gather them for the standing of the Resurrection. The request is built on the sentence just passed. His verb for it is akhkhirni, put me back, and the Qur'an itself uses that root when Iblis makes the same plea in 17:62: if You delay me until the Day of Resurrection.",
            "bn": "ফা, অর্থাৎ তাহলে, এই ছোট অব্যয়টির পেছনের কারণ তাবারী তাঁর ব্যাখ্যায় স্পষ্ট করে দেন। তাঁর ভাষায় ইবলীস বলছে: হে আমার রব, যেহেতু আপনি আমাকে আসমান থেকে বের করে দিয়েছেন আর লা‘নত করেছেন, তাহলে সেদিন পর্যন্ত আমাকে পিছিয়ে দিন, যেদিন আপনি আপনার সৃষ্টিকে কবর থেকে ওঠাবেন আর কিয়ামতের ময়দানে দাঁড় করানোর জন্য জড়ো করবেন। আবেদনটা দাঁড়িয়ে আছে সদ্য ঘোষিত রায়ের উপর। তাবারী এখানে যে ক্রিয়া ব্যবহার করেন, তা হলো আখখিরনী, আমাকে পিছিয়ে দিন। ১৭:৬২ আয়াতে ইবলীস যখন একই আবেদন করে, কুরআন নিজেও সেই ধাতুই ব্যবহার করে: যদি আপনি আমাকে কিয়ামতের দিন পর্যন্ত অবকাশ দেন।"
          },
          {
            "en": "The Muyassar keeps to the plain line and adds two things that matter. Iblis said: my Lord, postpone me in the world until the day on which You raise Your servants, and that is the Day of Resurrection. In the world tells us what kind of respite is meant: more life on earth, not a place anywhere else. And the Muyassar, like at-Tabari, names the requested day as the Resurrection. Ibn Kathir, below, names it the same way, so the commentators who define the term here agree on what was asked. What was given, and for how long, is the next question.",
            "bn": "মুয়াসসার সাদামাটা পথে চলে, তবে দুটি জরুরি কথা জুড়ে দেয়। ইবলীস বলল: হে আমার রব, দুনিয়াতে আমাকে সেদিন পর্যন্ত পিছিয়ে দিন, যেদিন আপনি আপনার বান্দাদের ওঠাবেন, আর সেটাই কিয়ামতের দিন। দুনিয়াতে কথাটা বলে দেয় অবকাশটা কী ধরনের: পৃথিবীর বুকে আরও কিছু জীবন, অন্য কোথাও কোনো জায়গা নয়। আর তাবারীর মতো মুয়াসসারও চাওয়া দিনটিকে কিয়ামতের দিন বলে চিহ্নিত করে। সামনে দেখা যাবে, ইবন কাসীরও দিনটিকে একই নামে চেনান। ফলে যাঁরা এখানে মেয়াদটা ব্যাখ্যা করেন, কী চাওয়া হয়েছিল সে ব্যাপারে তাঁরা একমত। কী দেওয়া হলো, কতদিনের জন্য, সেটা পরের প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Envy Wants More Years",
          "bn": "হিংসা আরও বছর চায়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the request through the state of the one making it. In the Arabic text consulted for this verse he writes that once Iblis was certain of the wrath that cannot be turned back, he asked, out of the fullness of his envy of Adam and his offspring, for respite until the Day of Resurrection, which is the Day of Raising. Two things are packed into that clause. One is timing: the request comes after the verdict is final, not before it. The other is motive, and the motive Ibn Kathir names is neither fear nor grief but envy at its fullest.",
            "bn": "ইবন কাসীর আবেদনটা পড়েন আবেদনকারীর মনের অবস্থা দিয়ে। এ আয়াতের জন্য আনা আরবি পাঠে তিনি লেখেন: যে গজব আর ফেরানো যাবে না, ইবলীস যখন তা নিশ্চিত বুঝে ফেলল, তখন আদম (আঃ) ও তাঁর বংশধরদের প্রতি তার পূর্ণ হিংসা থেকে সে কিয়ামতের দিন পর্যন্ত অবকাশ চাইল, আর সেটাই পুনরুত্থানের দিন। এ এক বাক্যে দুটি কথা আছে। একটি সময়ের: আবেদন এসেছে রায় চূড়ান্ত হওয়ার পরে, আগে নয়। অন্যটি উদ্দেশ্যের। ইবন কাসীর যে উদ্দেশ্যের নাম নেন, তা ভয়ও নয়, দুঃখও নয়। তা হিংসা, আর সে হিংসা তখন কানায় কানায় ভরা।"
          },
          {
            "en": "The Qur'an confirms the reading from Iblis's own mouth. Three verses on, in 15:39, he says he will make wrong look fair to people on the earth and lead them all astray. In 17:62 he ties the delay directly to Adam's children: if You delay me until the Day of Resurrection, I will surely bring his descendants under my control, except for a few. The respite is wanted as working time. The one who would not bow to a single human now asks for the years in which to reach every one of that human's children. What he wants the time for is not left to guesswork.",
            "bn": "ইবলীসের নিজের মুখের কথাই এ ব্যাখ্যার সাক্ষী। ৩ আয়াত পরে, ১৫:৩৯ আয়াতে, সে বলে, পৃথিবীতে সে মানুষের চোখে পাপকে সুন্দর করে দেখাবে আর তাদের সবাইকে বিপথে নেবে। ১৭:৬২ আয়াতে সে অবকাশকে সরাসরি আদম-সন্তানদের সঙ্গে জুড়ে দেয়: আপনি যদি আমাকে কিয়ামতের দিন পর্যন্ত সময় দেন, তাহলে অল্প কজন ছাড়া তার বংশধরদের অবশ্যই আমার কর্তৃত্বে এনে ফেলব। অবকাশটা তার দরকার কাজের সময় হিসেবে। যে একজন মানুষকে সাজদা করতে রাজি হয়নি, সে-ই এখন চাইছে এমন বছর, যাতে ওই মানুষের প্রতিটি সন্তানের কাছে পৌঁছানো যায়। সময়টা সে কী কাজে চায়, তা অনুমানের উপর ছেড়ে রাখা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking Not to Die",
          "bn": "মৃত্যু এড়াতে চাওয়া"
        },
        "p": [
          {
            "en": "Al-Baghawi's comment on the verse is a single line: arada al-khabith an la yamut, the vile creature wanted not to die. He reads the chosen day as the point of the request. The Day of Raising, as at-Tabari described it, is the day the dead come out of their graves, and a creature asking to last until then is, on al-Baghawi's reading, asking to be spared death itself. Al-Baghawi states the aim and nothing more; the line consulted for this verse does not set out his reasoning, and it should be held no more firmly than he holds it.",
            "bn": "এ আয়াতে বাগাভীর মন্তব্য এক লাইনের: আরাদাল খাবীসু আল্লা ইয়ামূত, খবিসটা চেয়েছিল যেন তার মৃত্যু না হয়। তাঁর মতে দিনটা বেছে নেওয়াতেই আবেদনের আসল উদ্দেশ্য। তাবারীর বর্ণনায় পুনরুত্থানের দিন হলো সেদিন, যেদিন মৃতরা কবর থেকে বেরিয়ে আসবে। বাগাভীর পাঠে, সেদিন পর্যন্ত টিকে থাকতে চাওয়া মানে খোদ মৃত্যু থেকেই রেহাই চাওয়া। বাগাভী শুধু উদ্দেশ্যটা বলেন, এর বেশি কিছু নয়। এ আয়াতের জন্য আনা লাইনে তাঁর যুক্তি খুলে বলা নেই। তাই তিনি যতটা জোর দিয়ে বলেছেন, কথাটাকে তার চেয়ে বেশি জোর দিয়ে ধরা ঠিক হবে না।"
          },
          {
            "en": "Did he get what he asked? The answer comes in the next two verses, and it comes in other words. Allah does not repeat until the Day they are raised. He says in 15:37 and 15:38: then you are among those given respite, until the Day of the known time. The request named the Resurrection; the grant names a time that is known. What that time is, and whether the grant reaches as far as the request, is not settled in any text consulted for 15:36. Those questions belong to 15:38, and this article will not answer them from memory.",
            "bn": "সে কি যা চেয়েছিল তা পেল? জবাব আসে পরের দুই আয়াতে, আর আসে ভিন্ন শব্দে। যেদিন তাদের ওঠানো হবে, আল্লাহ কথাটা আর ফিরিয়ে বলেন না। ১৫:৩৭ ও ১৫:৩৮ আয়াতে তিনি বলেন: তুমি অবকাশপ্রাপ্তদের একজন, নির্ধারিত সময়ের দিন পর্যন্ত। আবেদনে ছিল পুনরুত্থানের নাম, মঞ্জুরিতে আছে এমন এক সময়ের কথা, যা জানা। সেই সময়টা কী, আর মঞ্জুরি আবেদনের পুরো মেয়াদ ছুঁয়েছে কি না, ১৫:৩৬ আয়াতের জন্য আনা কোনো পাঠে তার মীমাংসা নেই। প্রশ্ন দুটি ১৫:৩৮ আয়াতের আলোচনার বিষয়। স্মৃতি থেকে এর জবাব এ লেখায় দেওয়া হবে না।"
          },
          {
            "en": "Two of the sources consulted here treat this verse only as part of a block. Ibn Kathir's abridged English commentary groups 15:34 to 15:38 under a heading on Iblis's expulsion and his reprieve, but the consulted portion stops at the curse. Ma'arif al-Qur'an groups 15:31 to 15:40, and what it says there concerns whether the command to prostrate reached Iblis at all. Neither says anything of its own about this request, so neither is drawn on here. The text returned for al-Qurtubi on 15:36 is a stray line about people who doubt a coming punishment, and it is set aside.",
            "bn": "আনা উৎসগুলোর দুটি এ আয়াতকে দেখে কেবল একটি গুচ্ছের অংশ হিসেবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৩৪ থেকে ১৫:৩৮ পর্যন্ত আয়াত এক শিরোনামে রাখে, যার বিষয় ইবলীসের বহিষ্কার ও তার অবকাশ। কিন্তু আনা অংশটুকু লা‘নতের কথায় এসেই থেমে গেছে। মাআরিফুল কুরআন ১৫:৩১ থেকে ১৫:৪০ পর্যন্ত আয়াত একসঙ্গে রাখে, আর সেখানে তার আলোচনা হলো, সাজদার হুকুম আদৌ ইবলীসের উপর বর্তেছিল কি না। এই আবেদন নিয়ে দুটির কোনোটিরই নিজস্ব কোনো কথা নেই, তাই এখানে সেগুলো কাজে লাগানো হয়নি। ১৫:৩৬ আয়াতে কুরতুবীর নামে যে পাঠ এসেছে, তা আসন্ন শাস্তি নিয়ে সন্দিহান লোকদের সম্পর্কে একটি বিচ্ছিন্ন লাইন। সেটাও বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Granted, Yet Not Honoured",
          "bn": "মঞ্জুর, তবু সম্মান নয়"
        },
        "p": [
          {
            "en": "As-Sa'di treats 15:36 to 15:38 together and reaches the point a reader most needs. Allah's answering his supplication, he writes, is no honour in his favour; it is only a trial and a test from Allah, for Iblis and for the servants, so that the truthful who obey their Master rather than their enemy may be made distinct from those who do not. The grant, on this reading, says nothing good about its recipient. It sets up a field on which everyone else will be tested.",
            "bn": "সা'দী ১৫:৩৬ থেকে ১৫:৩৮ আয়াত একসঙ্গে ব্যাখ্যা করেন, আর পাঠকের সবচেয়ে দরকারি কথাটায় পৌঁছে যান। তিনি লেখেন, আল্লাহ যে তার দু‘আ কবুল করলেন, তাতে তার কোনো সম্মান নেই। এ কেবল আল্লাহর পক্ষ থেকে পরীক্ষা, ইবলীসের জন্যও, বান্দাদের জন্যও। এতে আলাদা হয়ে যায়, কারা সত্যবাদী, যারা দুশমনের কথা না মেনে নিজের মালিকের কথা মানে, আর কারা তা নয়। এ পাঠে মঞ্জুরিটা প্রাপকের ভালো কিছুর সাক্ষ্য দেয় না। বরং এমন এক ময়দান তৈরি করে, যেখানে বাকি সবার পরীক্ষা হবে।"
          },
          {
            "en": "He draws the consequence at once: for that reason Allah warned us against him with the utmost warning and explained to us what he wants from us. The respite and the warning come together. Iblis has his time, and the human being has been told plainly who is using it and to what end. That changes how the verse lands on a reader. It is not a story about how Iblis got his way. It is a notice that he who asked for time asked for it against us, and that we were told in advance.",
            "bn": "এর ফল তিনি সঙ্গে সঙ্গেই টানেন: এ কারণেই আল্লাহ তার ব্যাপারে আমাদের সবচেয়ে কড়া সতর্কবাণী দিয়েছেন, আর সে আমাদের কাছে কী চায় তা খুলে বলেছেন। অবকাশ আর সতর্কবাণী এসেছে একসঙ্গে। ইবলীস তার সময় পেয়েছে, আর মানুষকে পরিষ্কার জানিয়ে দেওয়া হয়েছে, কে সে সময় কাজে লাগাচ্ছে, কী উদ্দেশ্যে। এতে পাঠকের কাছে আয়াতটার ওজন বদলে যায়। ইবলীস কীভাবে নিজের ইচ্ছা পূরণ করল, এ তার গল্প নয়। এ এক আগাম খবর: যে সময় চেয়েছিল, সে চেয়েছিল আমাদের বিরুদ্ধে, আর আমাদের তা আগেই জানিয়ে রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Plea, Several Tellings",
          "bn": "এক আবেদন, একাধিক বর্ণনা"
        },
        "p": [
          {
            "en": "The Qur'an records this request in more than one surah, and the wording shifts. In 7:14 it is bare: anzirni ila yawmi yub'athun, grant me respite until the Day they are raised, with neither my Lord nor then. The reply in 7:15 is equally short: you are among those given respite, with no term stated. In 38:79 to 38:81 the exchange runs word for word as it does here, including the Day of the known time. And 17:62 gives the request as a condition, with its purpose attached in the same sentence.",
            "bn": "কুরআন এ আবেদন একাধিক সূরায় উল্লেখ করেছে, আর শব্দ কিছুটা বদলায়। ৭:১৪ আয়াতে তা একেবারে ছোট: আনযিরনী ইলা ইয়াওমি ইউব‘আসূন, যেদিন তাদের ওঠানো হবে সেদিন পর্যন্ত আমাকে অবকাশ দিন। সেখানে হে আমার রব নেই, তাহলেও নেই। ৭:১৫ আয়াতের জবাবও তেমনি ছোট: তুমি অবকাশপ্রাপ্তদের একজন, কোনো মেয়াদের উল্লেখ নেই। ৩৮:৭৯ থেকে ৩৮:৮১ আয়াতে কথোপকথন হুবহু এখানকার মতো, নির্ধারিত সময়ের দিনসহ। আর ১৭:৬২ আয়াতে আবেদনটা এসেছে শর্তের আকারে, একই বাক্যে তার উদ্দেশ্যসহ।"
          },
          {
            "en": "No commentary consulted for 15:36 compares these passages, so nothing is claimed here about why the wording differs. What the comparison shows is limited and plain. In every telling Iblis asks for time and not for pardon, and in 7:15 and 38:80, as here, the request is met. In 17:62 the purpose sits inside the request itself, so the reader of that verse cannot miss what the time was for. Read beside it, the shorter plea in this surah carries the same weight, even though it states no aim of its own.",
            "bn": "১৫:৩৬ আয়াতের জন্য আনা কোনো তাফসীর এ অংশগুলোকে পাশাপাশি রেখে তুলনা করেনি। তাই শব্দ কেন বদলায়, সে ব্যাপারে এখানে কোনো দাবি করা হচ্ছে না। তুলনা থেকে যা বোঝা যায়, তা সীমিত আর সরল। প্রতিটি বর্ণনায় ইবলীস চেয়েছে সময়, ক্ষমা নয়। আর ৭:১৫ ও ৩৮:৮০ আয়াতে, এখানকার মতোই, তার চাওয়া মঞ্জুর হয়েছে। ১৭:৬২ আয়াতে উদ্দেশ্যটা আবেদনের ভেতরেই বসানো, ফলে সময়টা কীসের জন্য, সে আয়াতের পাঠকের চোখ এড়ায় না। সেটার পাশে রেখে পড়লে এ সূরার ছোট আবেদনটাও একই ওজন বহন করে, যদিও এখানে নিজের কোনো উদ্দেশ্য সে মুখে আনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite in the Prophet's Words",
          "bn": "নবীজির ﷺ কথায় অবকাশ"
        },
        "p": [
          {
            "en": "No commentary consulted for this verse attaches a hadith of the Prophet ﷺ to it, and none is attached here. One sound narration speaks of respite in general, and it is marked as such: it concerns the wrongdoer, and the Prophet ﷺ recited 11:102 with it, not this verse. Sahih al-Bukhari (4686) records from Abu Musa that Allah's Messenger ﷺ said: Allah gives respite to the oppressor, but when He takes him over, He never releases him. Then he recited: Such is the seizure of your Lord when He seizes (population of) towns in the midst of their wrong: painful indeed, and severe is His seizure.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে নবী ﷺ-এর কোনো হাদিস জুড়ে দেয়নি, এখানেও জোড়া হচ্ছে না। অবকাশ নিয়ে সাধারণভাবে একটি সহীহ বর্ণনা আছে, আর তা সাধারণ বর্ণনা হিসেবেই চিহ্নিত থাকল। এর বিষয় জালিম, আর নবী ﷺ এর সঙ্গে ১১:১০২ আয়াত পড়েছিলেন, এ আয়াত নয়। সহীহ বুখারী (৪৬৮৬) আবু মূসা (রাঃ) থেকে বর্ণনা করে, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহ জালিমকে অবকাশ দেন, কিন্তু যখন তাকে পাকড়াও করেন, তখন আর ছাড়েন না। তারপর তিনি পড়লেন: তোমার রবের পাকড়াও এমনই, যখন তিনি জনপদগুলোকে পাকড়াও করেন তাদের জুলুমে লিপ্ত অবস্থায়। নিশ্চয় তাঁর পাকড়াও বড় যন্ত্রণাদায়ক, বড় কঠিন।"
          },
          {
            "en": "A second narration, also general, speaks to the other side of the same stretch of time. Jami' at-Tirmidhi (3537) records from Ibn Umar that the Prophet ﷺ said: Indeed Allah accepts the repentance of a slave as long as (his soul does not reach his throat). At-Tirmidhi grades it hasan gharib, and it is given here at that grade. Neither narration is about Iblis. Placed beside the verse, they show respite from both ends: it can be the space before a seizure, and it is also the space in which repentance is still accepted.",
            "bn": "আরেকটি বর্ণনা, এটিও সাধারণ, একই সময়ের অন্য দিকটা দেখায়। জামি‘ তিরমিযী (৩৫৩৭) ইবন উমর (রাঃ) থেকে বর্ণনা করে, নবী ﷺ বলেছেন: নিশ্চয় আল্লাহ বান্দার তওবা কবুল করেন, যতক্ষণ না তার প্রাণ কণ্ঠনালিতে এসে পৌঁছায়। তিরমিযী একে হাসান গরীব বলেছেন, আর এখানে সে মানসহই আনা হলো। কোনো বর্ণনাই ইবলীস সম্পর্কে নয়। আয়াতের পাশে রাখলে বর্ণনা দুটি অবকাশকে দুই দিক থেকে দেখায়। অবকাশ হতে পারে পাকড়াওয়ের আগের সময়, আবার এটাই সেই সময়, যখন তওবা এখনো কবুল হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Time I Am Still Given",
          "bn": "যে সময় এখনো হাতে আছে"
        },
        "p": [
          {
            "en": "The verse describes Iblis and what he asked; it licenses nothing against any living person or community, and no one is to be named as his likeness. Its question turns inward instead. Iblis was given time, and on as-Sa'di's reading the gift was a test. Every reader is also living on time that was given. The day that begins each morning is owed to no one, and the Qur'an has just shown what one creature chose to do with his. The question left for me is what I am doing with mine.",
            "bn": "আয়াতটি ইবলীস আর তার চাওয়ার বর্ণনা দেয়। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না, কাউকে তার সঙ্গে তুলনা করারও নয়। আয়াতের প্রশ্নটা বরং ভেতরের দিকে ফেরে। ইবলীস সময় পেয়েছিল, আর সা'দীর পাঠে সে দান ছিল পরীক্ষা। প্রত্যেক পাঠকও বেঁচে আছেন পাওয়া সময়ের উপর। প্রতি সকালে যে দিন শুরু হয়, তা কারও পাওনা নয়। একজন তার সময় দিয়ে কী করতে চেয়েছিল, কুরআন তা এইমাত্র দেখাল। আমার জন্য প্রশ্ন একটাই: আমার সময় দিয়ে আমি কী করছি?"
          },
          {
            "en": "There is a way of living that copies the request without meaning to. It is the habit of asking for later: later I will pray properly, later I will return what I owe, later I will stop. The words are not Iblis's, but the shape is close, because it asks for more time without asking for pardon. Each delay feels small on the day it is made. The Tirmidhi narration above sets a limit on that feeling: repentance is accepted until the soul reaches the throat, and no one is told in advance when that will be.",
            "bn": "এমন এক জীবনধারা আছে, যা না বুঝেই এ আবেদনের নকল করে। সেটা হলো পরে করার অভ্যাস। পরে ঠিকমতো নামাজ পড়ব, পরে পাওনা ফিরিয়ে দেব, পরে ছেড়ে দেব। কথাগুলো ইবলীসের নয়, কিন্তু ধরনটা কাছাকাছি। এখানেও ক্ষমা না চেয়ে কেবল আরও সময় চাওয়া হচ্ছে। যেদিন পিছিয়ে দেওয়া হয়, সেদিন প্রতিটি দেরিকে ছোটই মনে হয়। উপরের তিরমিযীর বর্ণনা এ অনুভূতির একটা সীমা টেনে দেয়। প্রাণ কণ্ঠনালিতে পৌঁছানো পর্যন্ত তওবা কবুল হয়, আর সেটা কবে, তা কাউকে আগে থেকে বলে দেওয়া হয় না।"
          },
          {
            "en": "Respite can be used the other way. The same stretch of days that Iblis wanted for misleading is, for a believer, the room in which to turn back, make amends and begin again. So the reflection is practical. What have I kept postponing? What would I set right today if I believed my term was nearer than I think? He who asked for time in this verse wanted it in order to go on as he was. The reader is asked to want it in order to come back, and to begin before the day that is known.",
            "bn": "অবকাশ উল্টো পথেও কাজে লাগানো যায়। যে দিনগুলো ইবলীস চেয়েছিল মানুষকে বিপথে নিতে, মুমিনের কাছে সেই দিনগুলোই ফিরে আসার, ক্ষতি পুষিয়ে দেওয়ার, নতুন করে শুরু করার সুযোগ। তাই এ ভাবনা একেবারে কাজের ভাবনা। কোন কাজটা আমি কেবলই পিছিয়ে যাচ্ছি? যদি বিশ্বাস করতাম আমার মেয়াদ আমার ধারণার চেয়ে কাছে, তাহলে আজ কী ঠিক করে নিতাম? এ আয়াতে যে সময় চেয়েছিল, সে চেয়েছিল যেমন ছিল তেমনই চলতে। পাঠকের কাছে চাওয়া হচ্ছে, সময়টাকে যেন সে ফিরে আসার জন্য চায়, আর সেই জানা দিনটি আসার আগেই শুরু করে।"
          }
        ]
      }
    ]
  },
  "15:38": {
    "sections": [
      {
        "h": {
          "en": "Four Words That Close a Grant",
          "bn": "চার শব্দে অবকাশের সীমা"
        },
        "p": [
          {
            "en": "Ila yawmi al-waqti al-ma'lum: until the Day of the known time. The verse is four words in Arabic and cannot stand alone. It finishes the sentence begun in 15:37, where Allah answers Iblis: then you are among those given respite. Both halves reply to 15:36, in which Iblis, cursed and expelled, asked: my Lord, then grant me respite until the Day they are raised. The article on 15:36 left one question open: what the known time is, and whether the grant reached as far as the request. This verse is where the commentators answer it.",
            "bn": "ইলা ইয়াওমিল ওয়াকতিল মা'লূম: নির্দিষ্ট সময়ের দিন পর্যন্ত। আরবিতে মাত্র চারটি শব্দ, একা দাঁড়াতে পারে না। ১৫:৩৭ আয়াতে যে বাক্য শুরু হয়েছিল, এখানে তা শেষ হল। সেখানে আল্লাহ ইবলীসকে জবাব দেন: তাহলে তুমি অবকাশপ্রাপ্তদের একজন। দুটো অংশ মিলে ১৫:৩৬ আয়াতের জবাব। লা'নত পেয়ে, বিতাড়িত হয়ে ইবলীস সেখানে বলেছিল: হে আমার রব, তাহলে যেদিন তাদের ওঠানো হবে, সেদিন পর্যন্ত আমাকে অবকাশ দিন। ১৫:৩৬ আয়াতের প্রবন্ধে একটা প্রশ্ন খোলা রাখা হয়েছিল। নির্দিষ্ট সময়টা কী, আর যা চাওয়া হয়েছিল ততদূর পর্যন্ত কি অবকাশ দেওয়া হল? তাফসীরকারেরা সে প্রশ্নের জবাব দেন এই আয়াতে এসে।"
          },
          {
            "en": "Set the two phrases side by side and a difference shows even before any commentary. The request names its day by an event, yawmi yub'athun, the Day they are raised. The grant names its day by a quality, al-waqt al-ma'lum, a time that is known. Allah does not repeat the words Iblis chose. The same two-line answer returns word for word in 38:80 and 38:81, while 7:15 gives only the first half, you are among those given respite, with no term at all.",
            "bn": "দুটো কথা পাশাপাশি রাখলে কোনো তাফসীর পড়ার আগেই একটা তফাত চোখে পড়ে। চাওয়ার সময় দিনটাকে চেনানো হয়েছে একটা ঘটনা দিয়ে: ইয়াওমি ইউব'আসূন, যেদিন তাদের ওঠানো হবে। আর মঞ্জুর করার সময় দিনটাকে চেনানো হয়েছে একটা গুণ দিয়ে: আল-ওয়াকতুল মা'লূম, জানা বা নির্দিষ্ট সময়। ইবলীস যে শব্দ বেছে নিয়েছিল, আল্লাহ সেটা ফিরিয়ে বলেননি। হুবহু একই দুই লাইনের জবাব আবার এসেছে ৩৮:৮০ ও ৩৮:৮১ আয়াতে। আর ৭:১৫ আয়াতে আছে শুধু প্রথম অংশটুকু, তুমি অবকাশপ্রাপ্তদের একজন, কোনো মেয়াদের উল্লেখ ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day of Perishing, Not Rising",
          "bn": "ওঠার দিন নয়, বিনাশের দিন"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases both days. On 15:36 he has Iblis ask to be postponed until the day You raise Your creation from their graves and gather them for the standing of the Resurrection. On 15:37 the reply runs: you are among those whose destruction has been postponed. On this verse he glosses it as the Day of the time known for the destruction of all My creation, when not a single one of the children of Adam remains on the earth. His word for that is dayyar: an inhabitant, anyone at all.",
            "bn": "তাবারী দুটো দিনেরই ব্যাখ্যা দেন। ১৫:৩৬ আয়াতে তাঁর ভাষায় ইবলীস চায়, যেদিন আপনি আপনার সৃষ্টিকে কবর থেকে ওঠাবেন আর কিয়ামতের ময়দানে জড়ো করবেন, সেদিন পর্যন্ত তাকে যেন পিছিয়ে রাখা হয়। ১৫:৩৭ আয়াতে জবাবটা তাঁর কথায় এমন: তুমি তাদের একজন, যাদের ধ্বংস পিছিয়ে দেওয়া হয়েছে। আর এই আয়াতে তাঁর ব্যাখ্যা: আমার গোটা সৃষ্টির ধ্বংসের জন্য যে সময় জানা, সেই সময়ের দিন পর্যন্ত, যখন পৃথিবীতে আদম-সন্তানদের একজনও বাকি থাকবে না। এখানে তাঁর শব্দটা দাইয়ার, মানে বাসিন্দা, যে কেউ।"
          },
          {
            "en": "At-Tabari never says outright that the request was cut short; his wording does the work. What Iblis asked for was a day of rising; what at-Tabari gives as the grant is a day of perishing, when the earth is empty of people. The respite is measured to the end of human life on the earth, not to its return. A reader who holds his two paraphrases together sees that the two days are not one day under two names.",
            "bn": "যে অংশগুলো দেখা হয়েছে, তার কোথাও তাবারী সরাসরি বলেননি যে চাওয়াটা কেটে ছোট করা হয়েছে। কাজটা করে দেয় তাঁর শব্দচয়ন। ইবলীস চেয়েছিল ওঠার দিন। তাবারী মঞ্জুর হওয়া দিনটাকে বলছেন বিনাশের দিন, যখন পৃথিবী মানুষশূন্য। অর্থাৎ অবকাশ মাপা হয়েছে পৃথিবীতে মানুষের জীবন শেষ হওয়া পর্যন্ত, মানুষের ফিরে আসা পর্যন্ত নয়। তাঁর দুটো ব্যাখ্যা পাশাপাশি রেখে পড়লে বোঝা যায়, এ দুই দিন একই দিনের দুই নাম নয়।"
          },
          {
            "en": "The Muyassar, which treats 15:37 and 15:38 together, says outright what at-Tabari leaves to his wording. Allah said to him: you are among those whose destruction I have postponed until the day on which all creation dies after the first blast, la ila yawmi al-ba'th, not until the Day of Raising. The negation is the Muyassar's own, the plainest line in the sources consulted. Iblis named the Resurrection; the grant, on this reading, stops short of it, at the moment when everything that lives has died.",
            "bn": "তাবারী যা শব্দচয়নে বুঝিয়ে দেন, মুয়াসসার তা খোলাখুলি বলে। ১৫:৩৭ ও ১৫:৩৮ একসঙ্গে ব্যাখ্যা করে সেখানে বলা হয়েছে: আল্লাহ তাকে বললেন, তুমি তাদের একজন, যাদের ধ্বংস আমি পিছিয়ে দিয়েছি সেদিন পর্যন্ত, যেদিন প্রথম ফুঁয়ের পর সব সৃষ্টি মারা যাবে। লা ইলা ইয়াওমিল বা'স, পুনরুত্থানের দিন পর্যন্ত নয়। এই 'নয়' কথাটা মুয়াসসারের নিজের, আর যে উৎসগুলো দেখা হয়েছে তার মধ্যে এটাই সবচেয়ে স্পষ্ট লাইন। ইবলীস নাম নিয়েছিল কিয়ামতের। এ ব্যাখ্যায় অবকাশ সেখানে পৌঁছায় না, থেমে যায় তার আগেই, যখন প্রাণ আছে এমন সবকিছু মারা গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The First Blast of the Horn",
          "bn": "শিঙ্গার প্রথম ফুঁ"
        },
        "p": [
          {
            "en": "Others name the moment the same way. Al-Qurtubi opens his comment with Ibn Abbas (RA): he meant by it the first blast, that is, when the creatures die. Al-Baghawi, quoting 15:37 and 15:38 together, glosses the known time as the time in which the creatures die, and that is the first blast. On the quranx tafsir page for this verse, al-Jalalayn gives the time of the blowing of the first trumpet, and Tanwir al-Miqbas, the commentary attributed to Ibn Abbas, has the first blast of the trumpet. The sources that name the day agree.",
            "bn": "আরও কয়েকজন মুহূর্তটার নাম দেন একইভাবে। কুরতুবী তাঁর ব্যাখ্যা শুরু করেন ইবন আব্বাস (রাঃ)-এর কথা দিয়ে: এর দ্বারা প্রথম ফুঁ বোঝানো হয়েছে, অর্থাৎ যখন সৃষ্টিকুল মারা যাবে। বাগাভী ১৫:৩৭ ও ১৫:৩৮ একসঙ্গে উদ্ধৃত করে বলেন, নির্দিষ্ট সময় হল সেই সময়, যখন সৃষ্টিকুল মারা যাবে, আর সেটাই প্রথম ফুঁ। এই আয়াতের জন্য quranx-এর তাফসীর পাতায় জালালাইন বলে, প্রথম শিঙ্গা ফোঁকার সময়। আর ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাসেও আছে শিঙ্গার প্রথম ফুঁ। যে উৎসগুলো দিনটার নাম বলে, তারা সবাই এক কথায় আছে।"
          },
          {
            "en": "The Qur'an describes two blasts elsewhere, and the reader can see why the first matters. In 39:68 the Horn is blown and whoever is in the heavens and whoever is on the earth falls dead, except whom Allah wills; then it is blown again, and at once they are standing, looking on. Iblis asked to last until the standing. These commentators place his term at the falling. Ibn Kathir, in the Arabic lines consulted on 15:36 and 15:37, says Iblis asked for respite until the Day of Resurrection and was answered; those lines do not take up the two blasts.",
            "bn": "কুরআন অন্য জায়গায় দুই ফুঁয়ের কথা বলে, তাতেই বোঝা যায় প্রথমটা কেন গুরুত্বপূর্ণ। ৩৯:৬৮ আয়াতে শিঙ্গায় ফুঁ দেওয়া হয়, আর আকাশে ও পৃথিবীতে যারা আছে সবাই মরে পড়ে যায়, আল্লাহ যাকে চান সে ছাড়া। তারপর আবার ফুঁ দেওয়া হয়, আর সঙ্গে সঙ্গে তারা উঠে দাঁড়িয়ে তাকিয়ে থাকে। ইবলীস টিকে থাকতে চেয়েছিল সেই উঠে দাঁড়ানো পর্যন্ত। এই তাফসীরকারেরা তার মেয়াদ রাখেন মরে পড়ার মুহূর্তে। ইবন কাসীর ১৫:৩৬ ও ১৫:৩৭ আয়াতের যে আরবি অংশ দেখা হয়েছে, সেখানে বলেন, ইবলীস কিয়ামতের দিন পর্যন্ত অবকাশ চেয়েছিল আর তার ডাকে সাড়া দেওয়া হয়েছিল। দুই ফুঁয়ের প্রশ্ন সে অংশে আসেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, but to Whom?",
          "bn": "জানা, তবে কার কাছে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not leave the phrase with one reading. After Ibn Abbas he adds, under it is said: the known time is the one whose knowledge Allah has kept to Himself, and of which Iblis is ignorant. On this reading ma'lum means known to Allah, not disclosed to the one given it. Iblis is told that his time has an end and is not told when. The two readings in al-Qurtubi answer different questions, which moment it is and who knows it, and he sets them side by side without choosing.",
            "bn": "কুরতুবী শব্দটাকে একটিমাত্র অর্থে বেঁধে রাখেন না। ইবন আব্বাস (রাঃ)-এর কথার পর তিনি 'বলা হয়' বলে আরেকটি মত আনেন: নির্দিষ্ট সময় হল সেই সময়, যার জ্ঞান আল্লাহ নিজের কাছেই রেখেছেন, আর ইবলীস তা জানে না। এ ব্যাখ্যায় মা'লূম, অর্থাৎ জানা, মানে আল্লাহর জানা সময়। যাকে সময় দেওয়া হচ্ছে, তাকে তা জানিয়ে দেওয়া হয়নি। ইবলীসকে বলা হল তার সময়ের শেষ আছে, কবে তা বলা হল না। কুরতুবীর দুই মত আসলে দুই আলাদা প্রশ্নের জবাব: মুহূর্তটা কোনটা, আর তা জানেন কে। তিনি দুটোই পাশাপাশি রেখেছেন, কোনোটাকে বেছে নেননি।"
          },
          {
            "en": "The Bengali translation used in this app happens to show the second reading at work. For 15:38 it renders the phrase as the day whose appointed hour is known to Me, while for the identical Arabic of 38:81 it says a day whose coming is fixed. The English translation keeps one wording, the time well-known, in both places. Neither rendering settles anything. They only show that ma'lum can be heard as fixed or as known, and that on either hearing the One who knows it is Allah.",
            "bn": "এই অ্যাপে ব্যবহৃত বাংলা অনুবাদে দ্বিতীয় মতটার ছাপ দেখা যায়। ১৫:৩৮ আয়াতে অনুবাদটি বলে, সেদিন পর্যন্ত যার নির্দিষ্ট ক্ষণ আমার জানা আছে। অথচ হুবহু একই আরবি ৩৮:৮১ আয়াতে অনুবাদ হয়েছে, সেদিন পর্যন্ত যার আগমনকাল সুনির্ধারিত। ইংরেজি অনুবাদ দুই জায়গাতেই একই শব্দ রেখেছে, the time well-known। কোনো অনুবাদ দিয়েই প্রশ্নের মীমাংসা হয় না,। এগুলো শুধু দেখায়, মা'লূম শব্দকে নির্ধারিত অর্থেও শোনা যায়, জানা অর্থেও। আর দুই অর্থেই যিনি জানেন, তিনি আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "He Too Will Taste Death",
          "bn": "মৃত্যু তারও আসবে"
        },
        "p": [
          {
            "en": "The 15:36 article recorded al-Baghawi's one-line reading of the request: the vile creature wanted not to die. On this verse al-Qurtubi gives the outcome. Fa-yamutu Iblis thumma yub'ath: so Iblis dies and is then raised, and he supports it with 55:26, everyone upon it will perish. The wish that sat inside the request, on al-Baghawi's reading, is not granted. Iblis is given a long life, but no exemption from death. He will reach the Resurrection he asked for only by dying first, like everyone else.",
            "bn": "১৫:৩৬ আয়াতের প্রবন্ধে বাগাভীর এক লাইনের ব্যাখ্যা উল্লেখ করা হয়েছিল: এই নিকৃষ্ট সৃষ্টি চেয়েছিল যেন তাকে মরতে না হয়। এই আয়াতে কুরতুবী জানিয়ে দেন শেষটা কী হল। ফা ইয়ামূতু ইবলীসু সুম্মা ইউব'আস: ইবলীস মারা যাবে, তারপর তাকে ওঠানো হবে। এর সমর্থনে তিনি আনেন ৫৫:২৬ আয়াত, পৃথিবীর উপর যা আছে সবই ধ্বংসশীল। বাগাভীর ব্যাখ্যা মানলে চাওয়ার ভেতরে যে আসল বাসনা লুকিয়ে ছিল, তা পূরণ হয়নি। ইবলীস পেয়েছে লম্বা আয়ু, কিন্তু মৃত্যু থেকে ছাড় পায়নি। যে কিয়ামত সে চেয়েছিল, সেখানে সে পৌঁছাবে সবার মতো আগে মরে তারপর।"
          },
          {
            "en": "Al-Baghawi adds a detail under the words it is said: the span of Iblis's death is forty years, which is what lies between the two blasts. He gives it no source and no chain. A sound narration does speak of forty between the blasts, though no tafsir consulted attaches it to this verse and it does not mention Iblis. It is given as a general report on the blasts, not as an explanation of 15:38, in the wording of Sahih al-Bukhari (4814) from Abu Hurayra (RA):",
            "bn": "বাগাভী 'বলা হয়' বলে আরেকটা খুঁটিনাটি যোগ করেন: ইবলীসের মৃত অবস্থার মেয়াদ চল্লিশ বছর, যা দুই ফুঁয়ের মাঝখানের সময়। এর কোনো উৎস বা সনদ তিনি দেননি। দুই ফুঁয়ের মাঝে চল্লিশের কথা একটি সহীহ বর্ণনায় সত্যিই আছে। তবে যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি একে এই আয়াতের সঙ্গে জোড়েনি, আর এতে ইবলীসের উল্লেখও নেই। তাই এটা এখানে আনা হল দুই ফুঁ নিয়ে একটি সাধারণ বর্ণনা হিসেবে, ১৫:৩৮ আয়াতের ব্যাখ্যা হিসেবে নয়। নিচে তা সহীহ বুখারীর (৪৮১৪) শব্দে, আবু হুরায়রা (রাঃ) থেকে:"
          },
          {
            "en": "Narrated Abu Huraira: The Prophet ﷺ said, 'Between the two blowing of the trumpet there will be forty.' The people said, 'O Abu Huraira! Forty days?' I refused to reply. They said, 'Forty years?' I refused to reply and added: Everything of the human body will decay except the coccyx bone (of the tail) and from that bone Allah will reconstruct the whole body. The Prophet's words, in this wording, stop at forty. The unit is what Abu Hurayra would not supply, so al-Baghawi's forty years stays a report marked it is said.",
            "bn": "আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: দুই শিঙ্গা-ফুঁয়ের মাঝে থাকবে চল্লিশ। লোকেরা বলল, হে আবু হুরায়রা, চল্লিশ দিন? আমি জবাব দিতে অস্বীকার করলাম। তারা বলল, চল্লিশ বছর? আমি জবাব দিতে অস্বীকার করলাম, আর যোগ করলাম: মানুষের দেহের সবকিছু পচে যাবে, শুধু লেজের গোড়ার ছোট হাড়টি ছাড়া। ওই হাড় থেকেই আল্লাহ গোটা দেহ আবার গড়ে তুলবেন। এই শব্দে নবী ﷺ-এর কথা থেমেছে চল্লিশে। চল্লিশ কী, দিন না বছর, সেটাই আবু হুরায়রা (রাঃ) বলতে চাননি। তাই বাগাভীর চল্লিশ বছর 'বলা হয়' চিহ্ন নিয়েই থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Rope Given, Not Honour",
          "bn": "ঢিল দেওয়া, সম্মান নয়"
        },
        "p": [
          {
            "en": "Why grant the request at all? The 15:36 article gave as-Sa'di's answer, that the grant was no honour but a trial for Iblis and for the servants. Other commentators reach the same place in different words. Ibn Kathir, in the line filed under 15:37, says he was answered istidrajan lahu wa-imhalan: as a leading-on and a respite. Istidraj is being drawn step by step towards an end one does not see coming, given more rope rather than less. The respite that looks like a concession is, on this reading, the very means of drawing him on.",
            "bn": "চাওয়াটা মঞ্জুরই বা হল কেন? ১৫:৩৬ আয়াতের প্রবন্ধে সা'দীর জবাব দেওয়া হয়েছিল: এ মঞ্জুরি সম্মান নয়, ইবলীস আর বান্দাদের জন্য পরীক্ষা। অন্য তাফসীরকারেরাও ভিন্ন শব্দে একই জায়গায় পৌঁছান। ইবন কাসীর ১৫:৩৭ আয়াতের অংশে বলেন, তার ডাকে সাড়া দেওয়া হয়েছিল ইসতিদরাজান লাহু ওয়া ইমহালান, তাকে ধাপে ধাপে টেনে নেওয়া আর ঢিল দেওয়ার জন্য। ইসতিদরাজ মানে এমন পরিণতির দিকে একটু একটু করে এগিয়ে নেওয়া, যা মানুষ আসতে দেখে না। দড়ি গুটিয়ে আনা হয় না, আরও ছেড়ে দেওয়া হয়। এ ব্যাখ্যায় যে অবকাশকে ছাড় বলে মনে হয়, সেটাই তাকে টেনে নেওয়ার উপায়।"
          },
          {
            "en": "The Muyassar uses the same two words and adds a third: istidrajan lahu wa-imhalan wa-fitnatan li-th-thaqalayn, a leading-on and a respite for him, and a trial for the two weighty kinds, jinn and humans. Al-Baghawi, again under it is said, puts it the other way round: Allah's granting him the delay was not to honour him; rather, it was an increase in his affliction and wretchedness. On that reading each added year is not a gift to Iblis. It is more of the affliction and wretchedness that al-Baghawi names.",
            "bn": "মুয়াসসার একই দুটি শব্দ ব্যবহার করে, সঙ্গে যোগ করে তৃতীয়টি: ইসতিদরাজান লাহু ওয়া ইমহালান ওয়া ফিতনাতান লিস সাকালাইন। অর্থাৎ তার জন্য ধাপে ধাপে টেনে নেওয়া আর ঢিল দেওয়া, আর জিন ও মানুষ দুই জাতির জন্য পরীক্ষা। বাগাভী আবারও 'বলা হয়' বলে কথাটা উল্টো দিক থেকে বলেন: তাকে সময় দেওয়াটা তাকে সম্মান করার জন্য ছিল না, বরং তার বিপদ আর দুর্ভাগ্য বাড়ানোর জন্য। এ ব্যাখ্যায় বাড়তি প্রতিটি বছর ইবলীসের জন্য উপহার নয়। বাগাভী যে বিপদ আর দুর্ভাগ্যের কথা বলেন, প্রতিটি বছর তারই বাড়তি ভাগ।"
          },
          {
            "en": "Al-Qurtubi takes up a question the verse prompts without stating: how was Iblis addressed at all, once cursed? He gives two views. One is that Allah spoke to him through the tongue of His messenger. The other is that He spoke to him as a hardening of the threat, not by way of honour or bringing near. The second view says outright that being spoken to was no honour. The words of 15:37 and 15:38 are the words of a sentence passed, however they reached him.",
            "bn": "আয়াত যে প্রশ্ন মুখে না এনেও জাগিয়ে তোলে, কুরতুবী তা নিয়ে কথা বলেন। লা'নত পাওয়ার পর ইবলীসের সঙ্গে কথাই বা বলা হল কীভাবে? তিনি দুটি মত দেন। একটি মতে আল্লাহ তার সঙ্গে কথা বলেছেন তাঁর রাসূলের মুখ দিয়ে। অন্য মতে তিনি কথা বলেছেন হুমকিকে আরও কঠিন করার জন্য, সম্মান দেওয়া বা কাছে টানার জন্য নয়। দ্বিতীয় মত সোজাসুজি বলে দেয়, এই কথা বলা কোনো সম্মান ছিল না। ১৫:৩৭ ও ১৫:৩৮ আয়াতের কথাগুলো এক রায় ঘোষণার কথা, তার কাছে যেভাবেই পৌঁছে থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Grant Becomes a Plan",
          "bn": "অবকাশ পেয়েই পরিকল্পনা"
        },
        "p": [
          {
            "en": "Ibn Kathir's comment filed under this verse is a single clause that looks ahead: fa-lamma tahaqqaqa an-nazirah, then, when the respite was made certain, followed by qabbahahu Allah, may Allah make him vile. The line stops there in the text consulted. What follows in the Qur'an is 15:39: because You have put me in error, I will surely make things fair-seeming to them on the earth, and I will mislead them all. The grant is barely spoken before it is turned into a plan.",
            "bn": "এই আয়াতের নিচে ইবন কাসীরের মন্তব্য মাত্র একটি বাক্যাংশ, আর তা সামনের দিকে তাকিয়ে: ফালাম্মা তাহাক্কাকান নাযিরাহ, যখন অবকাশ নিশ্চিত হয়ে গেল। তারপরই তাঁর বদদোয়া, কাব্বাহাহুল্লাহ, আল্লাহ তাকে লাঞ্ছিত করুন। যে অংশ দেখা হয়েছে, সেখানে লাইনটা এখানেই থামে। কুরআনে এর পরেই আসে ১৫:৩৯ আয়াত: যেহেতু আপনি আমাকে বিপথে ঠেলে দিলেন, আমি পৃথিবীতে তাদের চোখে অবশ্যই সবকিছু সুশোভিত করে দেখাব আর তাদের সবাইকে বিপথে নেব। মঞ্জুরির কথা শেষ হতে না হতেই সে তা দিয়ে পরিকল্পনা সাজিয়ে ফেলে।"
          },
          {
            "en": "The exception in 15:40, except Your chosen servants among them, has its own article and is only pointed to here. One thing should be said plainly. These verses describe Iblis, what he asked and what he was given; they license nothing against any living person or community, and no one is to be named as his likeness. Its use is to show the reader where the enemy's time ends, and then to turn the reader towards the time that is the reader's own.",
            "bn": "১৫:৪০ আয়াতের ব্যতিক্রম, তাদের মধ্যে আপনার বাছাই করা বান্দারা ছাড়া, নিয়ে আলাদা প্রবন্ধ আছে। এখানে শুধু সেদিকে ইঙ্গিত করা হল। একটা কথা সোজাসুজি বলা দরকার। এ আয়াতগুলো ইবলীসের বর্ণনা দেয়, সে কী চেয়েছিল আর কী পেয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এগুলো কিছুরই অনুমতি দেয় না। কাউকে তার প্রতিচ্ছবি বলে চিহ্নিত করাও চলে না। এর কাজ পাঠককে দেখানো, শত্রুর সময় কোথায় শেষ হয়। তারপর পাঠকের চোখ ফিরিয়ে দেওয়া তার নিজের সময়ের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Inside a Fixed Term",
          "bn": "বাঁধা মেয়াদের ভেতরে বাঁচা"
        },
        "p": [
          {
            "en": "Read with the commentators, the verse sets a limit on the figure who seems to have none. Iblis asked for life to the Resurrection and, on their reading, was given it only to the first blast, and al-Qurtubi has him die like everyone else. He works on a clock he did not set, and on a second reading in al-Qurtubi he does not know when it stops. Whatever pull he exerts on a person, it runs inside a term that Allah fixed and Allah knows.",
            "bn": "তাফসীরকারদের সঙ্গে মিলিয়ে পড়লে দেখা যায়, যার কোনো সীমা নেই বলে মনে হয়, আয়াতটি তারই সীমা টেনে দেয়। ইবলীস চেয়েছিল কিয়ামত পর্যন্ত আয়ু। তাঁদের ব্যাখ্যায় সে পেয়েছে প্রথম ফুঁ পর্যন্ত, আর কুরতুবী বলেন সে সবার মতোই মরবে। সে কাজ করছে এমন এক ঘড়ি ধরে, যার কাঁটা সে নিজে ঠিক করেনি। কুরতুবীর দ্বিতীয় মতে, ঘড়িটা কখন থামবে তাও সে জানে না। মানুষের উপর তার টান যতই হোক, সবটাই চলে আল্লাহর বেঁধে দেওয়া আর আল্লাহর জানা এক মেয়াদের ভেতরে।"
          },
          {
            "en": "That is a comfort and a warning together. The comfort is that temptation is not endless and its author is not free; the Muyassar calls his respite a trial for jinn and humans. The warning is that the trial is mine. The verse that measures his time reminds me that mine is measured too, by a known time I have not been told. I know only that it is fixed, and that each day of it either serves the test or wastes it.",
            "bn": "এতে সান্ত্বনাও আছে, সতর্কবার্তাও আছে। সান্ত্বনা হল, প্রলোভন অনন্ত নয়, আর প্রলোভনদাতা ছাড়া পাওয়া কেউ নয়। মুয়াসসার তার অবকাশকে বলে জিন ও মানুষের জন্য পরীক্ষা। আর সতর্কবার্তা হল, পরীক্ষাটা আমার। যে আয়াত তার সময় মেপে দেয়, সে আমাকেও মনে করিয়ে দেয় যে আমার সময়ও মাপা। আমারও একটা নির্দিষ্ট সময় আছে, যা আমাকে জানানো হয়নি। শুধু এটুকু জানি, তা বাঁধা। আর তার প্রতিটি দিন হয় পরীক্ষার কাজে লাগে, নয়তো নষ্ট হয়।"
          },
          {
            "en": "So the reflection is practical. Iblis wanted time to keep going the way he was going, and he was given it as istidraj, more rope towards his end. A believer is given days and years too. The question is whether they draw me nearer to Allah or only further along a road I already know is wrong. What would I set right today if I lived as though my own known time were close? And what am I doing, before it arrives, with the days that have already been given to me?",
            "bn": "তাই ভাবনাটা হাতে-কলমে। ইবলীস সময় চেয়েছিল যেভাবে চলছিল সেভাবেই চলতে থাকার জন্য। সে সময় পেয়েছে ইসতিদরাজ হিসেবে, নিজের পরিণতির দিকে আরও ঢিল দেওয়া দড়ি। একজন মুমিনও দিন পায়, বছর পায়। প্রশ্ন হল, সেগুলো আমাকে আল্লাহর আরও কাছে নিচ্ছে, নাকি যে পথকে আমি ভুল বলে জানি, শুধু সেই পথেই আরও দূরে নিচ্ছে? আমার নিজের নির্দিষ্ট সময় কাছে এসে গেছে, এভাবে বাঁচলে আজ কোন জিনিসটা ঠিক করে নিতাম? আর তা আসার আগে, যে দিনগুলো আমাকে এর মধ্যেই দেওয়া হয়েছে, সেগুলো দিয়ে আমি কী করছি?"
          }
        ]
      }
    ]
  },
  "15:40": {
    "sections": [
      {
        "h": {
          "en": "Four Words After an Oath",
          "bn": "কসমের পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "The verse is four words long, and it finishes a sentence that Iblis began in 15:39. There he says: my Lord, because You have put me in error, I will surely make things look attractive to them on the earth, and I will mislead them all. Then, before the sentence closes, comes illa 'ibadaka minhumu al-mukhlasin: except Your servants among them, the mukhlasin. The refusal behind this oath was the subject of 15:33, and the respite that makes room for it the subject of 15:36. Neither is retold here; this page stays with the exception.",
            "bn": "আয়াতটি মাত্র চারটি শব্দের। ১৫:৩৯ আয়াতে ইবলিস যে বাক্য শুরু করেছিল, এ আয়াত সেটাই শেষ করে। সেখানে সে বলে: হে আমার রব, আপনি যেহেতু আমাকে বিপথে ফেলেছেন, আমি অবশ্যই পৃথিবীতে তাদের চোখে সবকিছু সুন্দর করে দেখাব, আর তাদের সবাইকে বিপথে নেব। বাক্য শেষ হওয়ার আগেই আসে: ইল্লা ইবাদাকা মিনহুমুল মুখলাসীন, তবে তাদের মধ্যে আপনার মুখলাস বান্দারা ছাড়া। এই কসমের পেছনে যে অবাধ্যতা, তা ১৫:৩৩ আয়াতের আলোচ্য। আর যে অবকাশ তাকে সুযোগ করে দেয়, তা ১৫:৩৬ আয়াতের। সে দুটো এখানে আবার বলা হবে না। এ লেখা শুধু ব্যতিক্রমটুকু নিয়ে।"
          },
          {
            "en": "The shape of the sentence matters before any commentary. Ajma'in, them all, leaves no one out on its face, and Iblis attaches it to his own vow. The exception therefore cuts into his claim from inside his own speech. Nobody has answered him yet; Allah's reply begins only in 15:41. The Muyassar, which paraphrases 15:39 and 15:40 as one sentence, keeps that shape: he will make Your acts of disobedience look fair to the descendants of Adam on the earth and lead them all away from the path of guidance, except Your servants.",
            "bn": "তাফসীরে যাওয়ার আগে বাক্যের গড়নটা দেখা দরকার। আজমাঈন, অর্থাৎ সবাই, শব্দটা বাহ্যত কাউকে বাদ রাখে না। ইবলিস শব্দটা জুড়ে দেয় নিজের কসমের সঙ্গে। তাই ব্যতিক্রমটা তার দাবিকে কাটে তার নিজের কথার ভেতর থেকেই। তখনো কেউ তাকে জবাব দেননি। আল্লাহর জবাব শুরু হয় ১৫:৪১ আয়াতে গিয়ে। মুয়াসসার ১৫:৩৯ ও ১৫:৪০ আয়াতকে একটি বাক্যে ব্যাখ্যা করে, আর গড়নটা ঠিক রাখে। ইবলিস বলছে, সে আদমের বংশধরদের চোখে পৃথিবীতে আপনার নাফরমানিকে সুন্দর করে দেখাবে, আর তাদের সবাইকে হেদায়াতের পথ থেকে সরিয়ে নেবে, তবে আপনার বান্দারা ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "One Lam, Two Vowels",
          "bn": "এক লামে দুই হরকত"
        },
        "p": [
          {
            "en": "The difference lies in a single vowel on the letter lam, and al-Qurtubi names who read which. The people of Madina and the people of Kufa read it with fatha, al-mukhlasin, and he explains it as those whom You have singled out as pure and made pure: istakhlastahum wa akhlastahum. The rest read it with kasra, al-mukhlisin, and he explains that as those who have made their worship sincere for You, free of corruption or of showing off. So the two readings use two voices: in one the servants are acted upon, in the other they act.",
            "bn": "পার্থক্যটা লাম অক্ষরের উপরের একটিমাত্র হরকতে। কে কোনটা পড়েছেন, কুরতুবী তা নাম ধরে বলেন। মদীনা ও কূফার কারীরা পড়েছেন যবর দিয়ে, আল-মুখলাসীন। তাঁর ব্যাখ্যায় এর অর্থ: যাদের আপনি খাঁটি হিসেবে বেছে নিয়েছেন এবং খাঁটি করেছেন, ইসতাখলাসতাহুম ওয়া আখলাসতাহুম। বাকিরা পড়েছেন যের দিয়ে, আল-মুখলিসীন। এর অর্থ তিনি বলেন: যারা আপনার জন্য ইবাদতকে খাঁটি করেছে, ফাসাদ বা লোক দেখানো থেকে মুক্ত রেখেছে। ফলে দুই পাঠে কর্তা বদলে যায়। এক পাঠে বান্দাদের উপর কাজটা ঘটে, অন্য পাঠে কাজটা বান্দারাই করে।"
          },
          {
            "en": "The Arabic printed in this app carries the fatha, and the English and Bengali translations shown with the verse follow it, rendering the word as Your chosen servants. Al-Baghawi and at-Tabari also report both readings, though neither names the readers. None of the commentators consulted here who mention the two readings rejects either one. Each simply explains both, as two recited readings of one verse. What the vowel changes is the answer to a single question: who is doing the purifying, Allah or the servant?",
            "bn": "এই অ্যাপে ছাপা আরবি পাঠে যবর আছে। আয়াতের সঙ্গে দেখানো ইংরেজি ও বাংলা অনুবাদও সেটাই অনুসরণ করে, অর্থ করে আপনার বাছাই করা বান্দারা। বাগাভী ও তাবারীও দুটো পাঠের কথা আনেন, তবে কারীদের নাম কেউ বলেন না। যাঁরা দুই পাঠের উল্লেখ করেছেন, এখানে দেখা তাফসীরগুলোর কেউই কোনোটিকে বাতিল করেননি। প্রত্যেকে দুটোরই ব্যাখ্যা দেন, একই আয়াতের দুই পঠিত রূপ হিসেবে। হরকতটা আসলে একটি প্রশ্নের উত্তর বদলায়: খাঁটি করার কাজটা কে করছেন, আল্লাহ, নাকি বান্দা?"
          }
        ]
      },
      {
        "h": {
          "en": "Made Pure by His Help",
          "bn": "তাঁর তাওফীকে খাঁটি"
        },
        "p": [
          {
            "en": "At-Tabari leads with the fatha reading and puts his gloss in Iblis's mouth: except whoever You have made pure by Your tawfiq, Your enabling help, and so guided. Then he finishes the thought for him: such a servant is among those over whom I have no authority, and against whom I have no strength. The two halves of that gloss belong together. The servant is made pure and guided first, and only then is Iblis shut out. His failure is the consequence of something Allah has already done for that servant.",
            "bn": "তাবারী যবরের পাঠ দিয়ে শুরু করেন, আর ব্যাখ্যাটা রাখেন ইবলিসের মুখেই: তবে যাকে আপনি আপনার তাওফীক দিয়ে খাঁটি করেছেন, আর এভাবে হেদায়াত দিয়েছেন। তারপর ইবলিসের কথাটা তিনি শেষ করে দেন: এমন মানুষের উপর আমার কোনো আধিপত্য নেই, তার বিরুদ্ধে আমার কোনো শক্তিও নেই। ব্যাখ্যার দুই অংশ একসঙ্গে পড়তে হয়। বান্দাকে আগে খাঁটি করা হয়, হেদায়াত দেওয়া হয়। তারপরই ইবলিসের পথ বন্ধ হয়। তার ব্যর্থতা আসলে আল্লাহর সেই কাজের ফল, যা তিনি ওই বান্দার জন্য আগেই করে রেখেছেন।"
          },
          {
            "en": "Al-Baghawi gives the fatha reading in nearly the same terms: whoever You have made pure by Your tawhid and chosen, istafaytahu. Istafa means to pick out and prefer. On this reading the safety of these servants is not a fortress they built and now defend against Iblis. It is something given to them, and the giver is Allah. Grace is the right name for it. The servant's protection begins with an act that is not his own, and he can only receive it and thank the One who gave it.",
            "bn": "যবরের পাঠ বাগাভীও প্রায় একই ভাষায় দেন: যাকে আপনি আপনার তাওহীদ দিয়ে খাঁটি করেছেন এবং বেছে নিয়েছেন, ইসতাফাইতাহু। ইসতাফা মানে বেছে নিয়ে অগ্রাধিকার দেওয়া। এই পাঠে বান্দাদের নিরাপত্তা এমন কোনো দুর্গ নয়, যা তারা নিজেরা গড়েছে আর এখন ইবলিসের হাত থেকে রক্ষা করছে। নিরাপত্তাটা তাদের দেওয়া হয়েছে, আর দাতা আল্লাহ। এর সঠিক নাম অনুগ্রহ। বান্দার হেফাজত শুরু হয় এমন এক কাজ দিয়ে, যা তার নিজের নয়। সে শুধু তা গ্রহণ করতে পারে, আর দাতার শোকর আদায় করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pure by Their Own Obedience",
          "bn": "নিজের আনুগত্যে খাঁটি"
        },
        "p": [
          {
            "en": "At-Tabari then turns to the other reading with the words wa qad quri'a, and it has been read. Whoever reads it that way, he says, means: except whoever has made his obedience to You sincere, for I have no way to reach him. He adds that the people of interpretation said much the same, and gives two names. Ad-Dahhak said the phrase means the believers. Qatada's remark is shorter still, and it is taken up below. Here, too, Iblis is shut out, but the reason now sits in the servant's own deed.",
            "bn": "এরপর তাবারী অন্য পাঠের দিকে যান, ওয়া কাদ কুরিআ বলে, অর্থাৎ এভাবেও পড়া হয়েছে। তিনি বলেন, যিনি এভাবে পড়েন, তাঁর মতে অর্থ: তবে যে আপনার আনুগত্যকে খাঁটি করেছে, তার কাছে পৌঁছানোর কোনো পথ আমার নেই। তিনি যোগ করেন, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন, আর দুজনের নাম আনেন। দাহহাক বলেছেন, এর অর্থ মুমিনরা। কাতাদার মন্তব্য আরও ছোট, সেটা পরে আসছে। এখানেও ইবলিসের পথ বন্ধ। তবে কারণটা এবার বান্দার নিজের আমলে।"
          },
          {
            "en": "Al-Baghawi reverses at-Tabari's order. His first gloss follows the kasra: the believers who have made their obedience and their tawhid sincere for You. Only then does he add the fatha reading. Al-Qurtubi's account of the kasra, quoted above, names what sincerity keeps out: corruption, and riya', doing a deed to be seen. On this reading the mukhlis is someone at work. Sincerity is an act of the heart that he performs, and has to keep performing, because the showing off it excludes can return at any time.",
            "bn": "বাগাভী তাবারীর ক্রম উল্টে দেন। তাঁর প্রথম ব্যাখ্যা যেরের পাঠ ধরে: সেই মুমিনরা, যারা আপনার জন্য নিজেদের আনুগত্য ও তাওহীদকে খাঁটি করেছে। যবরের পাঠ তিনি আনেন এর পরে। যেরের পাঠ নিয়ে কুরতুবীর যে ব্যাখ্যা আগে এসেছে, তাতে ইখলাস কী কী ঠেকায় তার নাম আছে: ফাসাদ, আর রিয়া, মানে লোককে দেখানোর জন্য আমল। এই পাঠে মুখলিস এক কর্মরত মানুষ। ইখলাস তার অন্তরের এক কাজ, যা সে করে, আর বারবার করে যেতে হয়। কারণ যে লোক দেখানো সে দূরে রাখে, তা যেকোনো সময় ফিরে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guided, Then Sincere",
          "bn": "আগে হেদায়াত, পরে ইখলাস"
        },
        "p": [
          {
            "en": "Two of the commentaries do not choose between grace and effort. They join them in one sentence. The Muyassar, closing its paraphrase of 15:39 and 15:40, reads: except Your servants whom You guided, and so they made their worship sincere for You alone, apart from all the rest of Your creation. The order is plain. Allah's guidance comes first, and the servant's sincerity follows from it as its fruit. Neither half is dropped. The guidance would mean nothing without the worship, and the worship would not exist without the guidance.",
            "bn": "দুটি তাফসীর অনুগ্রহ আর চেষ্টার মধ্যে বাছাই করে না। দুটোকে একটি বাক্যে জুড়ে দেয়। ১৫:৩৯ ও ১৫:৪০ আয়াতের ব্যাখ্যা মুয়াসসার শেষ করে এভাবে: তবে আপনার সেই বান্দারা, যাদের আপনি হেদায়াত দিয়েছেন, ফলে তারা আপনার সমস্ত সৃষ্টিকে বাদ দিয়ে শুধু আপনার জন্যই ইবাদতকে খাঁটি করেছে। ক্রমটা স্পষ্ট। আল্লাহর হেদায়াত আগে আসে, আর বান্দার ইখলাস আসে তার ফল হয়ে। কোনো অংশই বাদ পড়ে না। ইবাদত না থাকলে হেদায়াতের মানে থাকত না, আর হেদায়াত না থাকলে ইবাদতই জন্মাত না।"
          },
          {
            "en": "As-Sa'di joins them the other way round: those whom You have made pure and chosen, ijtabaytahum, for their sincerity, their faith and their reliance on You. Here the choosing is Allah's, and its reason lies in what the servants are. The Qur'an speaks of the same qualities in another surah. In 16:99 Satan has no authority over those who have believed and rely upon their Lord. As-Sa'di does not cite that verse here, but his three words and its two describe the same people from the same side.",
            "bn": "সা'দী দুটোকে জোড়েন উল্টো দিক থেকে: যাদের আপনি খাঁটি করেছেন এবং বেছে নিয়েছেন, ইজতাবাইতাহুম, তাদের ইখলাস, ঈমান আর আপনার উপর তাওয়াক্কুলের কারণে। এখানে বাছাই আল্লাহর, আর তার কারণ বান্দাদের নিজেদের গুণ। অন্য এক সূরায় কুরআন এই গুণগুলোর কথাই বলে। ১৬:৯৯ আয়াতে আছে, যারা ঈমান এনেছে আর নিজেদের রবের উপর ভরসা রাখে, তাদের উপর শয়তানের কোনো আধিপত্য নেই। সা'দী এখানে আয়াতটি উদ্ধৃত করেননি। তবে তাঁর তিনটি শব্দ আর আয়াতের দুটি শব্দ একই মানুষদের কথা বলে, একই দিক থেকে।"
          },
          {
            "en": "Qatada's comment, relayed by at-Tabari, is a single line: hadhihi thaniyyatu Allah, this is Allah's exception. He does not explain it further, and this article does not explain it for him. Read plainly, the words say whose exception it is. Iblis voices it, but he does not grant it, and the line it draws was not his to draw. It sits well with the Muyassar and as-Sa'di, who give the servant's sincerity its full place and still leave the guiding and the choosing to Allah.",
            "bn": "তাবারী কাতাদার যে মন্তব্য আনেন, তা মাত্র এক লাইনের: হাযিহি সানিয়্যাতুল্লাহ, এটা আল্লাহর ব্যতিক্রম। তিনি আর ব্যাখ্যা দেননি, এ লেখাও তাঁর হয়ে কোনো ব্যাখ্যা জুড়ে দেবে না। সোজাসুজি পড়লে কথাটা বলে দেয় ব্যতিক্রমটা কার। ইবলিস তা মুখে বলে, কিন্তু সে তা মঞ্জুর করে না। যে সীমারেখা এখানে টানা হলো, তা টানার এখতিয়ার তার ছিল না। মুয়াসসার আর সা'দীর কথার সঙ্গেও এটা মেলে। বান্দার ইখলাসকে তাঁরা পুরো জায়গা দেন, তবু হেদায়াত দেওয়া আর বেছে নেওয়ার কাজটা রাখেন আল্লাহর হাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Door He Cannot Open",
          "bn": "যে দরজা তার খোলার নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir's note on the verse is a comparison. It is, he says, like Iblis's words in 17:62: do You see this one whom You have honoured above me? If You delay me until the Day of Resurrection, I will surely bring his descendants under my sway, except a few. The Qur'an records the exception a third time in 38:82 and 38:83, where Iblis swears by Allah's might to mislead them all and then repeats these four words exactly. In every telling, his boast carries its own limit inside it.",
            "bn": "এ আয়াত নিয়ে ইবন কাসীরের মন্তব্য একটি তুলনা। তিনি বলেন, এ যেন ১৭:৬২ আয়াতে ইবলিসের কথার মতো: বলুন তো, এই যাকে আপনি আমার উপর মর্যাদা দিলেন? আমাকে যদি কিয়ামতের দিন পর্যন্ত সময় দেন, তবে অল্প কয়েকজন ছাড়া তার বংশধরদের আমি অবশ্যই কবজায় নিয়ে নেব। কুরআন এই ব্যতিক্রমের কথা তৃতীয়বার আনে ৩৮:৮২ ও ৩৮:৮৩ আয়াতে। সেখানে ইবলিস আল্লাহর ইজ্জতের কসম খেয়ে বলে, সে সবাইকে বিপথে নেবে, তারপর হুবহু এই চারটি শব্দই বলে। প্রতিবারই তার অহংকারী দাবির ভেতরে তার নিজের সীমাটাও বলা থাকে।"
          },
          {
            "en": "At-Tabari's gloss, quoted earlier, turns that limit into an admission in Iblis's own voice: over such a servant I have no authority and against him I have no strength. Allah's answer follows in 15:41 and 15:42. This is a straight path to Me, and over My servants you will have no authority, except those who follow you among the deviators. Ibn Kathir notes that the word said in 15:41 introduces Allah speaking to threaten and warn him. The reply in 15:42 is a verse of its own, and its meaning is left to its own page.",
            "bn": "তাবারীর যে ব্যাখ্যা আগে এসেছে, তাতে এই সীমা হয়ে যায় ইবলিসের নিজের মুখের স্বীকারোক্তি: এমন বান্দার উপর আমার কোনো আধিপত্য নেই, তার বিরুদ্ধে আমার কোনো শক্তিও নেই। আল্লাহর জবাব আসে ১৫:৪১ ও ১৫:৪২ আয়াতে। এটাই আমার কাছে পৌঁছানোর সরল পথ। আমার বান্দাদের উপর তোমার কোনো আধিপত্য থাকবে না, তবে বিপথগামীদের মধ্যে যারা তোমাকে অনুসরণ করে, তারা ছাড়া। ইবন কাসীর বলেন, ১৫:৪১ আয়াতের 'তিনি বললেন' কথাটি দিয়ে আল্লাহ তাকে হুমকি ও সতর্কবাণী দিচ্ছেন। ১৫:৪২ আয়াতের জবাব আলাদা একটি আয়াত। তার অর্থের আলোচনা থাকছে তার নিজের জায়গায়।"
          },
          {
            "en": "The word that names the exempt appears elsewhere in the Qur'an, and it is used of prophets. In 12:24 Allah says of Yusuf (AS) that he was of Our mukhlasin servants, and in 19:51 He says of Musa (AS) that he was mukhlas. The Qur'an thus names prophets among the very people Iblis confessed he could not reach. The passage gives no ground for imagining any prophet under his authority. Where the prophets stand in this matter is a wider subject, and this article does not take it up.",
            "bn": "যে শব্দে ব্যতিক্রমী বান্দাদের নাম, কুরআনের অন্যত্রও তা এসেছে, আর এসেছে নবীদের বেলায়। ১২:২৪ আয়াতে আল্লাহ ইউসুফ (আঃ)-এর কথা বলেন, তিনি ছিলেন আমার মুখলাস বান্দাদের একজন। ১৯:৫১ আয়াতে মূসা (আঃ)-কে বলেন মুখলাস। অর্থাৎ ইবলিস নিজে যাদের নাগাল পাবে না বলে স্বীকার করেছে, কুরআন নবীদের তাদের মধ্যেই গণ্য করে। কোনো নবী তার আধিপত্যের অধীন ছিলেন, এমন ভাবনার কোনো ভিত্তি এ অংশে নেই। এ বিষয়ে নবীদের অবস্থান আরও বড় এক আলোচনা। এ লেখা সেদিকে যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Working Without Wanting Praise",
          "bn": "প্রশংসা না চেয়ে আমল"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith of the Prophet ﷺ to it. Al-Qurtubi closes his note with a report that is not a hadith of the Prophet ﷺ, which he relays from Abu Thumama without a chain: the disciples asked 'Isa (AS) about the one who is sincere towards Allah, and he answered, the one who works and does not love that people should praise him. Al-Qurtubi gives it no grading. It is a definition, and it fits the kasra reading closely.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর নবী ﷺ-এর কোনো হাদীস আয়াতটির সঙ্গে যুক্ত করেনি। কুরতুবী তাঁর আলোচনা শেষ করেন এমন এক বর্ণনা দিয়ে, যা নবী ﷺ-এর হাদীস নয়। তিনি তা আবূ সুমামা থেকে উদ্ধৃত করেন, কোনো সনদ ছাড়া। হাওয়ারীরা ঈসা (আঃ)-কে জিজ্ঞেস করেছিলেন, আল্লাহর জন্য মুখলিস কে? তিনি বলেছিলেন: যে আমল করে, কিন্তু মানুষ তার প্রশংসা করুক, তা পছন্দ করে না। কুরতুবী এর কোনো মান উল্লেখ করেননি। কথাটি একটি সংজ্ঞা, আর যেরের পাঠের সঙ্গে খুব মিলে যায়।"
          },
          {
            "en": "One sound narration speaks to the same point in general terms. It is not attached to this verse. Sahih Muslim (2985) records from Abu Hurayra that the Messenger of Allah ﷺ said: Allah, Blessed and Exalted, said: I am the One most free of need of partners, of any partnership. Whoever does a deed in which he associates with Me someone other than Me, I leave him and his partnership. Muslim placed it in his Sahih. It names exactly what al-Qurtubi's gloss says sincerity keeps out of a deed.",
            "bn": "একটি সহীহ বর্ণনা সাধারণভাবে একই কথা বলে। এটি এ আয়াতের সঙ্গে যুক্ত নয়। সহীহ মুসলিমে (২৯৮৫) আবূ হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: আল্লাহ তাবারাকা ওয়া তাআলা বলেন, শরীকদের মধ্যে শরীকের প্রয়োজন থেকে আমিই সবচেয়ে বেশি মুক্ত। কেউ যদি এমন আমল করে, যাতে আমার সঙ্গে অন্য কাউকে শরীক করে, আমি তাকে আর তার শিরককে ছেড়ে দিই। ইমাম মুসলিম একে তাঁর সহীহ গ্রন্থে রেখেছেন। কুরতুবীর ব্যাখ্যায় ইখলাস আমল থেকে যা দূরে রাখে, এ হাদীস ঠিক সেটারই নাম নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description Worth Asking For",
          "bn": "তাদের দলে থাকার দোয়া"
        },
        "p": [
          {
            "en": "The verse reports what Iblis said, and it licenses nothing against any living person or community. It hands no reader a list of who is among the mukhlasin and who is not, and no one is entitled to draw that line about anyone else. Qatada called it Allah's exception, and Allah alone knows whom it covers. What the verse offers instead is a description to aim at. It tells the reader where Iblis's reach ends, and invites him to ask to be found on the far side of that line.",
            "bn": "আয়াতটি ইবলিসের কথা বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। মুখলাসদের মধ্যে কে আছে আর কে নেই, এমন কোনো তালিকা আয়াতটি পাঠকের হাতে দেয় না। অন্য কারও ব্যাপারে এই সীমারেখা টানার অধিকারও কারও নেই। কাতাদা একে বলেছেন আল্লাহর ব্যতিক্রম, আর এর ভেতরে কারা, তা শুধু আল্লাহই জানেন। আয়াতটি বরং সামনে রাখে এক লক্ষ্য। ইবলিসের নাগাল কোথায় শেষ, তা দেখিয়ে দেয়, আর পাঠককে ডাকে যেন সে দোয়া করে, ওই সীমার ওপারে যেন তার জায়গা হয়।"
          },
          {
            "en": "The two readings turn that hope into two habits. The kasra reading asks for work: to look at a deed before doing it and ask whom it is for, and to let some good deeds stay hidden, so that the love of praise in al-Qurtubi's report finds nothing to feed on. The fatha reading asks for humility: sincerity is finally Allah's gift, so it has to be asked for, and whoever has some of it thanks Allah instead of resting on it.",
            "bn": "দুই পাঠ এই আশাকে দুটি অভ্যাসে রূপ দেয়। যেরের পাঠ চায় চেষ্টা। আমল করার আগে থেমে দেখা, এটা কার জন্য করছি। আর কিছু নেক আমল গোপন রাখা, যাতে কুরতুবীর বর্ণনায় যে প্রশংসার লোভের কথা আছে, সে কোনো খোরাক না পায়। যবরের পাঠ চায় বিনয়। ইখলাস শেষ পর্যন্ত আল্লাহর দান, তাই তা চেয়ে নিতে হয়। আর যার মধ্যে কিছুটা ইখলাস আছে, সে তার উপর ভরসা করে বসে থাকে না, বরং আল্লাহর শোকর আদায় করে।"
          },
          {
            "en": "Refuge belongs to the same practice. In 7:200 Allah says: and if a prompting from Satan should reach you, seek refuge in Allah; He is All-Hearing, All-Knowing. A second general narration, also not attached to this verse, shows that word offered at the moment it is needed, and turned down. The servant who hopes to be among the mukhlasin does the opposite. He takes the word each time the whisper comes, and does not wait until he feels he has earned it.",
            "bn": "আশ্রয় চাওয়াও এই চর্চারই অংশ। ৭:২০০ আয়াতে আল্লাহ বলেন: আর যদি শয়তানের পক্ষ থেকে কোনো কুমন্ত্রণা তোমাকে খোঁচা দেয়, তবে আল্লাহর আশ্রয় চাও। নিশ্চয়ই তিনি সব শোনেন, সব জানেন। আরেকটি সাধারণ বর্ণনা আছে, এটিও এ আয়াতের সঙ্গে যুক্ত নয়। তাতে দেখা যায়, ঠিক দরকারের মুহূর্তে কথাটা একজনের সামনে রাখা হলো, আর সে তা ফিরিয়ে দিল। যে বান্দা মুখলাসদের দলে থাকার আশা করে, সে করে উল্টোটা। কুমন্ত্রণা যতবার আসে, সে ততবারই কথাটা আঁকড়ে ধরে। নিজেকে যোগ্য মনে হওয়া পর্যন্ত অপেক্ষা করে না।"
          },
          {
            "en": "Sahih al-Bukhari (3282) records from Sulayman ibn Surad: I was sitting with the Prophet ﷺ while two men were insulting each other. The face of one of them reddened and the veins of his neck swelled. The Prophet ﷺ said: I know a word which, if he said it, what he feels would leave him; if he said, I seek refuge with Allah from Satan, what he feels would leave him. So they told him: the Prophet ﷺ said, seek refuge with Allah from Satan. He said: is there madness in me? Al-Bukhari placed it in his Sahih.",
            "bn": "সহীহ বুখারীতে (৩২৮২) সুলাইমান ইবন সুরাদ (রাঃ) থেকে বর্ণিত: আমি নবী ﷺ-এর সঙ্গে বসে ছিলাম, আর দুজন লোক একে অপরকে গালি দিচ্ছিল। তাদের একজনের মুখ লাল হয়ে গেল, ঘাড়ের রগ ফুলে উঠল। নবী ﷺ বললেন: আমি এমন একটি কথা জানি, সে যদি তা বলত, তার যা হচ্ছে তা চলে যেত। সে যদি বলত, আমি শয়তান থেকে আল্লাহর আশ্রয় চাই, তবে তার যা হচ্ছে তা চলে যেত। লোকেরা তাকে বলল, নবী ﷺ বলেছেন, শয়তান থেকে আল্লাহর আশ্রয় চাও। সে বলল, আমার কি পাগলামি হয়েছে? বুখারী একে তাঁর সহীহ গ্রন্থে রেখেছেন।"
          }
        ]
      }
    ]
  },
  "15:42": {
    "sections": [
      {
        "h": {
          "en": "From Your Servants to Mine",
          "bn": "‘আপনার বান্দা’ থেকে ‘আমার বান্দা’"
        },
        "p": [
          {
            "en": "The verse is part of Allah's reply to a vow. In 15:39 Iblis said he would make things look fair to people on the earth and mislead them all, and in 15:40 he excepted only the chosen servants among them. In 15:41 Allah answered that this is a straight path to Him. Then come 11 Arabic words: inna 'ibadi laysa laka 'alayhim sultanun illa mani ttaba'aka mina l-ghawin. Indeed My servants: you will have no authority over them, except whoever follows you from among the deviators.",
            "bn": "আয়াতটি এক কসমের জবাবে আল্লাহর উত্তরের অংশ। ১৫:৩৯ আয়াতে ইবলীস বলেছিল, পৃথিবীতে সে মানুষের চোখে মন্দকে সুন্দর করে দেখাবে আর সবাইকে পথভ্রষ্ট করবে। ১৫:৪০ আয়াতে সে কেবল তাদের মধ্যকার বাছাই করা বান্দাদের বাদ রেখেছিল। ১৫:৪১ আয়াতে আল্লাহ জানালেন, এটাই তাঁর কাছে পৌঁছানোর সরল পথ। তারপর আসে ১১টি আরবি শব্দ: ইন্না ইবাদী লাইসা লাকা আলাইহিম সুলতানুন ইল্লা মানিত্তাবাআকা মিনাল গাউইন। নিশ্চয়ই আমার বান্দারা, তাদের উপর তোমার কোনো আধিপত্য থাকবে না, তবে বিপথগামীদের মধ্যে যারা তোমার অনুসরণ করে তারা ছাড়া।"
          },
          {
            "en": "The words have shifted between the vow and the reply. Iblis spoke of 'ibadaka, Your servants, and only of the chosen among them. The reply says 'ibadi, My servants, in Allah's own voice. Al-Muyassar paraphrases 15:41 and 15:42 together and begins it with the road: this is a straight, even way that leads to Me and to the abode of My honour. Only then does it turn to Iblis. The verse itself ends on the word that carries its weight: ittaba'aka, follows you.",
            "bn": "কসম আর জবাবের মাঝে শব্দ বদলে গেছে। ইবলীস বলেছিল ইবাদাকা, আপনার বান্দারা, আর তাও কেবল তাদের মধ্যকার বাছাই করা লোকদের কথা। জবাবে আল্লাহ নিজের ভাষায় বলেন ইবাদী, আমার বান্দারা। মুয়াসসার ১৫:৪১ ও ১৫:৪২ একসঙ্গে ব্যাখ্যা করে, আর শুরু করে পথের কথা দিয়ে: এটা সোজা, ভারসাম্যপূর্ণ পথ, যা আমার কাছে আর আমার সম্মানের ঘরে পৌঁছে দেয়। তারপরই কথা ফেরে ইবলীসের দিকে। আয়াত নিজে শেষ হয় সেই শব্দে, যার উপর পুরো কথার ভার: ইত্তাবাআকা, তোমার অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Case, a Force, a Heart",
          "bn": "দলিল, জোর, না অন্তর"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases sultan as hujja, an argument or proof: My servants, you have no proof against them, except whoever follows you in the misguidance you called him to, of those who went astray and perished. On his reading the verse concerns standing. Iblis holds no case against Allah's servants that could bind them. The only people over whom he holds anything are those who followed him in what he invited them to, and at-Tabari puts the invitation into the sentence: ma da'awtahu ilayhi, what you called him to.",
            "bn": "তাবারী সুলতান শব্দের অর্থ করেন হুজ্জাহ, অর্থাৎ দলিল বা প্রমাণ: আমার বান্দাদের বিরুদ্ধে তোমার কোনো দলিল নেই। তবে যে লোক তোমার ডাকা গোমরাহির পথে তোমার পিছু নিয়েছে, যারা বিপথে গিয়ে ধ্বংস হয়েছে তাদের একজন হয়ে, তার কথা আলাদা। তাঁর পাঠে আয়াতটা অবস্থানের কথা বলে। আল্লাহর বান্দাদের বাঁধতে পারে, এমন কোনো দলিল ইবলীসের হাতে নেই। তার যা কিছু দখল, তা কেবল তাদের উপর, যারা তার দাওয়াতে সাড়া দিয়ে তার পিছু নিয়েছে। দাওয়াতের কথাটা তাবারী বাক্যের মধ্যেই এনেছেন: মা দাআওতাহু ইলাইহি, যার দিকে তুমি তাকে ডেকেছ।"
          },
          {
            "en": "Al-Baghawi glosses the same word as quwwa, strength, and then cites the scholars of meanings, ahl al-ma'ani: it means over their hearts. Al-Qurtubi opens his note the same way, saying that the scholars say: meaning, over their hearts. Al-Muyassar builds the heart into its paraphrase: My servants who were sincere to Me, I will not give you authority over their hearts by which you would lead them astray from the straight path; your authority is rather over those who follow you among the misguided who associate partners with Allah.",
            "bn": "বাগাভী একই শব্দের অর্থ করেন কুওয়াহ, অর্থাৎ শক্তি। তারপর তিনি অর্থবিদ আলিমদের, আহলুল মাআনীর কথা আনেন: এর মানে তাদের অন্তরের উপর। কুরতুবীও তাঁর আলোচনা এভাবেই শুরু করেন, বলেন যে আলিমগণ বলেছেন, এর অর্থ তাদের অন্তরের উপর। মুয়াসসার অন্তরের কথাটা তার ব্যাখ্যার ভেতরেই বসিয়ে দেয়। আমার যে বান্দারা আমার জন্য খাঁটি হয়েছে, তাদের অন্তরের উপর আমি তোমাকে এমন আধিপত্য দেব না, যা দিয়ে তুমি তাদের সরল পথ থেকে সরিয়ে দেবে। তোমার আধিপত্য বরং তাদের উপর, যারা পথহারা মুশরিকদের মধ্য থেকে তোমার অনুসরণ করে।"
          },
          {
            "en": "The glosses differ in what they put first: a case against them for at-Tabari, a force over them for al-Baghawi, a reach into the heart for the scholars he and al-Qurtubi cite and for al-Muyassar. None of them sets one gloss against another. Read with the exception, each leaves Iblis a hold only on those who follow him. Yet two of them, al-Qurtubi and Ma'arif al-Qur'an, say outright that the denial does not mean he never comes near the servants at all; the next sections show how.",
            "bn": "ব্যাখ্যাগুলোর পার্থক্য এই যে কে কোনটাকে আগে রাখেন। তাবারীর কাছে তাদের বিরুদ্ধে দলিল, বাগাভীর কাছে তাদের উপর জোর, আর বাগাভী ও কুরতুবী যে আলিমদের কথা আনেন তাঁদের কাছে এবং মুয়াসসারের কাছে অন্তর পর্যন্ত পৌঁছানো। তাঁদের কেউ একটি ব্যাখ্যাকে আরেকটির বিপক্ষে দাঁড় করাননি। ব্যতিক্রমের অংশসহ পড়লে প্রত্যেকেই ইবলীসের দখল রাখেন কেবল তার অনুসারীদের উপর। তবু তাঁদের দুজন, কুরতুবী আর মাআরিফুল কুরআন, স্পষ্ট বলেন যে এ অস্বীকারের মানে এই নয় যে সে বান্দাদের কাছেই ঘেঁষতে পারে না। কীভাবে, পরের অংশগুলোতে তা দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Sin Too Wide for Pardon",
          "bn": "ক্ষমার চেয়ে বড় কোনো গুনাহ নয়"
        },
        "p": [
          {
            "en": "Two commentators relay a reading from Sufyan ibn 'Uyayna. In al-Baghawi he was asked about this verse and said: its meaning is that you have no authority to cast them into a sin too great for My pardon. Al-Qurtubi gives it in his own wording: no authority to cast them into a sin that would keep My pardon from them and make it narrow for them. Both then describe the servants meant: al-Qurtubi says they are those whom Allah guided, chose, selected and picked out.",
            "bn": "দুজন তাফসীরকার সুফইয়ান ইবন উয়াইনার একটি ব্যাখ্যা উদ্ধৃত করেন। বাগাভীর বর্ণনায় তাঁকে এ আয়াত সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন: এর অর্থ, তাদের এমন কোনো গুনাহে ফেলে দেওয়ার ক্ষমতা তোমার নেই, যা আমার ক্ষমার চেয়ে বড়। কুরতুবী একই কথা নিজের শব্দে আনেন: এমন গুনাহে ফেলার ক্ষমতা নেই, যা তাদের থেকে আমার ক্ষমা আটকে দেবে আর তাদের জন্য তা সংকীর্ণ করে দেবে। দুজনেই এরপর বলেন, এখানে কোন বান্দাদের কথা। কুরতুবীর ভাষায়, তারা সেই লোক যাদের আল্লাহ হিদায়াত দিয়েছেন, বেছে নিয়েছেন, পছন্দ করেছেন আর মনোনীত করেছেন।"
          },
          {
            "en": "Sufyan's reading does not promise these servants a life without sin. It promises that no sin of theirs will be of the kind that shuts forgiveness. The limit is placed on the outcome rather than on the approach. That matters for anyone who reads the verse and then remembers his own record. On this reading, a servant who has fallen has not thereby passed into Iblis's authority. What Iblis cannot do is make the fall final, so long as pardon is still sought.",
            "bn": "সুফইয়ানের ব্যাখ্যা এই বান্দাদের গুনাহমুক্ত জীবনের নিশ্চয়তা দেয় না। নিশ্চয়তা দেয় এটুকু যে তাদের কোনো গুনাহ এমন হবে না, যা ক্ষমার দরজা বন্ধ করে দেয়। সীমাটা টানা হয়েছে পরিণতির উপর, কাছে আসার উপর নয়। যে আয়াতটা পড়ে নিজের আমলনামার কথা মনে করে, তার জন্য কথাটা গুরুত্বপূর্ণ। এই পাঠে কোনো বান্দা গুনাহে পড়ে গেলেই ইবলীসের অধীনে চলে যায় না। ইবলীস যা পারে না, তা হলো সেই পতনকে চূড়ান্ত করে দেওয়া, যতক্ষণ বান্দা ক্ষমা চাইতে থাকে।"
          },
          {
            "en": "Two other commentators name what keeps the servants safe, and they put it differently. As-Sa'di: you have no authority by which you could bend them towards whatever kinds of misguidance you wish, because of their servanthood to their Lord and their compliance with His commands; Allah helped them and protected them from Satan. Ibn Kathir: those for whom I have decreed guidance; you have no way to them and no reaching them. One points to the servants' obedience and Allah's help, the other to His decree.",
            "bn": "আরও দুজন তাফসীরকার বলেন, বান্দাদের কী রক্ষা করে, আর দুজনের বলার ধরন আলাদা। সা'দী বলেন, তোমার এমন কোনো ক্ষমতা নেই যা দিয়ে তুমি তাদের যেমন খুশি নানা গোমরাহির দিকে ঝুঁকিয়ে দেবে। কারণ তারা তাদের রবের বান্দা হয়ে থাকে আর তাঁর আদেশ মেনে চলে, আল্লাহ তাদের সাহায্য করেছেন আর শয়তান থেকে রক্ষা করেছেন। ইবন কাসীর বলেন, যাদের জন্য আমি হিদায়াত নির্ধারণ করে রেখেছি, তাদের কাছে তোমার কোনো পথ নেই, তাদের নাগাল তুমি পাবে না। একজন দেখান বান্দার আনুগত্য আর আল্লাহর সাহায্যের দিকে, অন্যজন তাঁর নির্ধারণের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Azallahuma and Istazallahum",
          "bn": "আযাল্লাহুমা আর ইসতাযাল্লাহুম"
        },
        "p": [
          {
            "en": "Al-Qurtubi raises an objection himself. Someone might say: Allah told of Adam and Hawwa' (AS), fa-azallahuma ash-shaytan, then Satan caused the two of them to slip, in 2:36, and of a number of the Prophet's Companions, innama stazallahumu sh-shaytanu bi-ba'di ma kasabu, in 3:155. His answer is the reading already given. Satan has no authority over their hearts, nor over the seat of their faith, and he does not cast them into a sin that ends in its not being accepted. Rather, repentance removes it and returning erases it.",
            "bn": "কুরতুবী নিজেই একটি আপত্তি তোলেন। কেউ বলতে পারে, আল্লাহ তো আদম ও হাওয়া (আঃ) সম্পর্কে বলেছেন, ফা আযাল্লাহুমাশ শাইতান, অতঃপর শয়তান তাদের দুজনের পদস্খলন ঘটাল (২:৩৬)। আর নবীর একদল সাহাবী সম্পর্কে বলেছেন, ইন্নামাসতাযাল্লাহুমুশ শাইতানু বিবা'দি মা কাসাবূ (৩:১৫৫)। তাঁর উত্তর আগের সেই ব্যাখ্যাই। তাদের অন্তরের উপর শয়তানের কোনো আধিপত্য নেই, তাদের ঈমানের জায়গাতেও নেই। এমন গুনাহেও সে তাদের ফেলতে পারে না, যার পরিণাম কবুল না হওয়া। বরং তওবা তা দূর করে দেয়, আর আল্লাহর দিকে ফিরে আসা তা মুছে দেয়।"
          },
          {
            "en": "He adds two pointers. Adam's leaving the Garden, he says, was not a punishment for what he took, as he explained under al-Baqara; and what concerns the Companions has already been said under Al 'Imran. Ma'arif al-Qur'an raises the same two verses and answers alike. The chosen servants' hearts and minds never come under Satan's sway so far that they would not be alerted to their error and so stay without repentance for ever, or fall into a sin whose forgiveness has become impossible.",
            "bn": "এরপর তিনি দুটি ইঙ্গিত যোগ করেন। তিনি বলেন, জান্নাত থেকে আদমের বের হওয়া তাঁর খাওয়ার শাস্তি ছিল না, সূরা বাকারায় তিনি তা ব্যাখ্যা করেছেন। আর সাহাবীদের ব্যাপারে কথা আগেই সূরা আলে ইমরানে বলা হয়েছে। মাআরিফুল কুরআনও এই দুই আয়াতের প্রশ্ন তোলে, আর একইভাবে উত্তর দেয়। আল্লাহর বাছাই করা বান্দাদের অন্তর ও বুদ্ধি কখনো শয়তানের এতটা কবজায় যায় না যে তারা নিজেদের ভুল টেরই পাবে না, ফলে চিরকাল তওবা থেকে বঞ্চিত থাকবে। এমন গুনাহেও তারা পড়ে না, যার ক্ষমা অসম্ভব হয়ে গেছে।"
          },
          {
            "en": "Ma'arif then gives its reason: Adam and Hawwa' (AS) made their repentance and it was accepted, and the Companions concerned made theirs too, so what happened to them was forgiven. On both readings the verse does not describe people whom Satan never approaches; it describes people he cannot keep. Whether the chosen are guarded from every sin is a further question among theologians, and this page does not take it up. It stays with what the two commentators say and uses the Qur'an's own words for the two verses.",
            "bn": "এরপর মাআরিফুল কুরআন কারণ জানায়: আদম ও হাওয়া (আঃ) তওবা করেছিলেন, আর তা কবুল হয়েছিল। সংশ্লিষ্ট সাহাবীরাও তওবা করেছিলেন, তাই তাঁদের যা ঘটেছিল তা ক্ষমা করা হয়েছে। দুই ব্যাখ্যাতেই আয়াতটি এমন লোকদের ছবি আঁকে না, যাদের কাছে শয়তান কখনো আসে না। ছবি আঁকে এমন লোকদের, যাদের সে ধরে রাখতে পারে না। বাছাই করা বান্দারা প্রতিটি গুনাহ থেকেই সুরক্ষিত কিনা, সেটা আকীদাবিদদের মধ্যে আলাদা প্রশ্ন, এ লেখা তাতে যায় না। দুই তাফসীরকার যা বলেন, এ লেখা সেখানেই থাকে, আর দুই আয়াতের বেলায় কুরআনের নিজের শব্দই ব্যবহার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Most Times, and a Night Asleep",
          "bn": "বেশির ভাগ সময়, এক রাতের ঘুম"
        },
        "p": [
          {
            "en": "Al-Qurtubi then leaves two possibilities open. The words you have no authority over them may be specific to those whom Allah guards, or they may hold in most times and states. He adds that Satan's getting hold can even end in relief from distress, and gives the night Bilal slept: the Prophet ﷺ and his Companions did not wake until the sun had risen, they asked in alarm what would expiate their negligence in prayer, and he relieved them by saying that there is no negligence in sleep.",
            "bn": "এরপর কুরতুবী দুটি সম্ভাবনা খোলা রাখেন। ‘তাদের উপর তোমার কোনো আধিপত্য নেই’ কথাটি হতে পারে কেবল তাদের জন্য, যাদের আল্লাহ হেফাজত করেন। আবার হতে পারে বেশির ভাগ সময় ও অবস্থার কথা। তিনি যোগ করেন, শয়তানের এই দখলও কখনো কখনো কষ্ট দূর হওয়ার উপলক্ষ হয়ে যায়। উদাহরণ দেন বিলালের ঘুমের রাতটির। নবী ﷺ ও সাহাবীরা সূর্য ওঠা পর্যন্ত জাগেননি। ঘাবড়ে গিয়ে তাঁরা জানতে চাইলেন, নামাজে তাঁদের এই অবহেলার কাফফারা কী। নবী ﷺ বললেন, ঘুমের মধ্যে কোনো অবহেলা নেই, আর এভাবে তাঁদের দুশ্চিন্তা দূর করলেন।"
          },
          {
            "en": "Al-Qurtubi names no source. One narration in Sahih Muslim (680) reads in full: \"Abu Huraira reported: We stopped for rest along with the Messenger of Allah (ﷺ) and did not awake till the sun rose. The Apostle of Allah (ﷺ) then told us that everybody should take hold of his camel's nosestring (get out of this ground) for it was the place where devil had visited us. We did accordingly. He then called for water and performed ablution and then performed two prostrations. Ya'qub said: Then he prayed (performed) two prostrations. then takbir was pronounced for prayer and then he offered the morning prayer (in congregation).\"",
            "bn": "কুরতুবী কোনো সূত্রের নাম বলেননি। সহীহ মুসলিমের (৬৮০) একটি বর্ণনা পুরোটা এই: আমরা রাসূলুল্লাহ ﷺ-এর সঙ্গে রাতে যাত্রাবিরতি করলাম, আর সূর্য ওঠা পর্যন্ত জাগলাম না। তখন নবী ﷺ বললেন, প্রত্যেকে যেন নিজের উটের মাথার রশি ধরে (এ জায়গা ছেড়ে যায়), কারণ এটা এমন জায়গা যেখানে শয়তান আমাদের কাছে হাজির হয়েছিল। আমরা তাই করলাম। এরপর তিনি পানি আনিয়ে অজু করলেন, তারপর দুটি সিজদা করলেন। ইয়াকুব বলেন: তারপর তিনি দুই সিজদা আদায় করলেন। তারপর নামাজের ইকামত হলো, আর তিনি ফজরের নামাজ পড়ালেন (আমাদের অনুবাদ)।"
          },
          {
            "en": "Muslim's long narration from Abu Qatada (681) confirms the reply al-Qurtubi cites: the Companions whispered about expiation for their negligence, and the Prophet ﷺ told them that there is no negligence in sleep; negligence lies with whoever leaves a prayer until the next prayer's time comes. Neither narration is about this verse; al-Qurtubi brings the night only as an illustration, and none of the commentators read here attaches a sound hadith to 15:42. A further detail he gives about how Bilal fell asleep is not in these narrations, and is left aside.",
            "bn": "আবু কাতাদা (রাঃ) থেকে মুসলিমের দীর্ঘ বর্ণনা (৬৮১) কুরতুবীর উদ্ধৃত উত্তরটির সমর্থন দেয়। সাহাবীরা নিজেদের অবহেলার কাফফারা নিয়ে কানাকানি করছিলেন। নবী ﷺ তাঁদের বললেন, ঘুমের মধ্যে কোনো অবহেলা নেই। অবহেলা তার, যে এক নামাজ ফেলে রাখে পরের নামাজের ওয়াক্ত আসা পর্যন্ত। দুই বর্ণনার কোনোটিই এ আয়াত নিয়ে নয়। কুরতুবী রাতটির কথা আনেন কেবল দৃষ্টান্ত হিসেবে, আর এখানে পড়া কোনো তাফসীর ১৫:৪২ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। বিলাল কীভাবে ঘুমিয়ে পড়লেন, সে বিষয়ে কুরতুবী আরেকটি খুঁটিনাটি দেন। তা এই বর্ণনাগুলোতে নেই, তাই এখানে বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Off, or Carved Out",
          "bn": "বিচ্ছিন্ন, নাকি ভেতর থেকে বাদ"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the closing clause two words: istithna' munqati', a disconnected exception. In Arabic grammar an exception is called disconnected when what is excepted is not of the kind named before it. On that label the followers were never part of My servants to begin with, and illa does the work of but. Al-Muyassar's paraphrase reads the same way, with lakin in place of illa: but your authority is over those who follow you. On this reading the verse sorts people rather than trimming one group.",
            "bn": "শেষ বাক্যাংশটির জন্য ইবন কাসীর দুটি শব্দই যথেষ্ট মনে করেন: ইসতিসনা মুনকাতি, বিচ্ছিন্ন ব্যতিক্রম। আরবি ব্যাকরণে ব্যতিক্রমকে বিচ্ছিন্ন বলা হয়, যখন বাদ দেওয়া অংশটি আগে উল্লেখ করা শ্রেণির অন্তর্ভুক্ত নয়। এই নামে বুঝলে অনুসারীরা শুরু থেকেই ‘আমার বান্দা’দের মধ্যে ছিল না, আর ইল্লা এখানে ‘তবে’ বা ‘কিন্তু’-এর কাজ করে। মুয়াসসারের ব্যাখ্যাও একইভাবে চলে, ইল্লার জায়গায় লাকিন বসিয়ে: কিন্তু তোমার আধিপত্য তাদের উপর, যারা তোমার অনুসরণ করে। এই পাঠে আয়াতটি একটি দল থেকে কিছু ছেঁটে ফেলে না, মানুষকে আলাদা দুই ভাগে ভাগ করে।"
          },
          {
            "en": "Al-Qurtubi draws a point of law. This verse and 15:40, he says, show that one may except a little from much or much from a little: ten except a dirham, or ten except nine. Ahmad ibn Hanbal held that only half or less may be excepted. Al-Qurtubi's proof is the pair itself: here the ghawin are excepted from the servants, in 15:40 the servants from the ghawin. His argument counts the followers as excepted from the servants, which Ibn Kathir's label does not. The page settles neither the grammar nor the law.",
            "bn": "কুরতুবী এখান থেকে একটি ফিকহি মাসআলা বের করেন। তিনি বলেন, এই আয়াত আর ১৫:৪০ প্রমাণ করে যে বেশি থেকে অল্প বাদ দেওয়া যায়, আবার অল্প থেকে বেশিও। যেমন ‘১০, তবে এক দিরহাম বাদে’, কিংবা ‘১০, তবে ৯ বাদে’। আহমাদ ইবন হাম্বলের মত ছিল, অর্ধেক বা তার কম ছাড়া বাদ দেওয়া চলে না। কুরতুবীর দলিল এই আয়াত-জোড়াই: এখানে বান্দাদের থেকে গাউইনদের বাদ দেওয়া হয়েছে, আর ১৫:৪০ আয়াতে গাউইনদের থেকে বান্দাদের। তাঁর যুক্তিতে অনুসারীরা বান্দাদের ভেতর থেকেই বাদ পড়েছে, ইবন কাসীরের নামকরণে তা নয়। ব্যাকরণ কিংবা ফিকহ, কোনো প্রশ্নেরই মীমাংসা এ লেখা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing the Road, Then Leaving",
          "bn": "পথ চিনেও পথ ছেড়ে যাওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di defines the word that names the followers. Al-ghawi is the opposite of ar-rashid, the rightly guided: he is the one who knew the truth and left it, while ad-dall, the one astray, left it without knowing it. Following, for as-Sa'di, means accepting Iblis's patronage and obedience in place of obedience to the Most Merciful, and al-Muyassar says the same of those who follow him. At-Tabari calls them those who went astray and perished; al-Qurtubi and al-Muyassar, the misguided who associate partners with Allah; al-Qurtubi points to 16:100 as his proof.",
            "bn": "অনুসারীদের যে শব্দে ডাকা হয়েছে, সা'দী তার সংজ্ঞা দেন। গাউই হলো রাশিদের, অর্থাৎ সঠিক পথপ্রাপ্তের বিপরীত। সে সত্য চিনেছে, তারপর ছেড়ে দিয়েছে। আর দাল্ল বা পথহারা সে, যে না জেনেই সত্য ছেড়েছে। সা'দীর কাছে অনুসরণের মানে রহমানের আনুগত্যের বদলে ইবলীসের অভিভাবকত্ব আর আনুগত্যে রাজি হয়ে যাওয়া। মুয়াসসারও অনুসারীদের সম্পর্কে একই কথা বলে। তাবারী তাদের বলেন বিপথে গিয়ে ধ্বংস হয়ে যাওয়া লোক। কুরতুবী আর মুয়াসসার বলেন পথহারা মুশরিক, আর কুরতুবী দলিল হিসেবে ১৬:১০০ আয়াতের দিকে ইঙ্গিত করেন।"
          },
          {
            "en": "This needs saying plainly. The verse describes a scene between Allah and Iblis and names a quality: following him, which as-Sa'di reads as knowing the road and leaving it. It is a description, and it licenses nobody to call any living person or community Iblis's followers, or to sort the people around them into servants and ghawin. Who is following and who is not is known to Allah. The verse is useful to a reader in one direction only, as a question put to himself about whose invitation he is answering.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহ ও ইবলীসের মধ্যকার একটি দৃশ্যের বর্ণনা দেয় আর একটি গুণের নাম বলে: তার পিছু নেওয়া, সা'দীর পাঠে যার মানে পথ চিনেও তা ছেড়ে যাওয়া। এটা বর্ণনা মাত্র। কোনো জীবিত মানুষ বা সম্প্রদায়কে ইবলীসের অনুসারী বলার, কিংবা আশপাশের লোকদের বান্দা আর গাউইন এই দুই ভাগে ভাগ করার কোনো অনুমতি এ আয়াত কাউকে দেয় না। কে পিছু নিচ্ছে আর কে নিচ্ছে না, তা আল্লাহ জানেন। পাঠকের কাছে আয়াতটির কাজ একটাই দিকে: নিজেকে প্রশ্ন করা, আমি কার ডাকে সাড়া দিচ্ছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Refusing the Invitation Early",
          "bn": "শুরুতেই দাওয়াত ফিরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari, through 'Abdullah ibn al-Mubarak, relays a report from Yazid ibn Qusayt, one of the Successors, about an unnamed earlier prophet met by Iblis in his place of prayer; in it this verse is recited, and 7:200, the command to seek refuge with Allah from Satan's prompting. Ibn Kathir reproduces it from at-Tabari. It is a Successor's story, not a saying of the Prophet ﷺ, and at-Tabari gives no grading, so the page mentions it and builds nothing on it. The command in 7:200 stands on its own.",
            "bn": "তাবারী আবদুল্লাহ ইবনুল মুবারকের সূত্রে তাবেয়ী ইয়াযীদ ইবন কুসাইত থেকে একটি বর্ণনা আনেন। তাতে আগের যুগের নাম না-জানা এক নবীর কথা আছে, নামাজের জায়গায় যাঁর সামনে ইবলীস এসেছিল। বর্ণনায় এই আয়াত পড়া হয়, আর পড়া হয় ৭:২০০ আয়াত, যেখানে শয়তানের প্ররোচনা এলে আল্লাহর আশ্রয় চাওয়ার আদেশ। ইবন কাসীর বর্ণনাটি তাবারী থেকে হুবহু এনেছেন। এটা এক তাবেয়ীর বর্ণনা, নবী ﷺ-এর বাণী নয়, আর তাবারী কোনো মান উল্লেখ করেননি। তাই এখানে শুধু এর উল্লেখ থাকল, এর উপর কিছু দাঁড় করানো হলো না। ৭:২০০ আয়াতের আদেশ নিজেই যথেষ্ট।"
          },
          {
            "en": "What the verse leaves to the reader is the word it ends on. Iblis's authority, as these commentators read it, reaches those who follow, and following is made of small consents: a glance kept, a word said, a duty put off once more. Each can be refused at the start, and refuge can be sought the moment the pull is felt. When a step has already been taken, al-Qurtubi's answer still holds: repentance removes it and returning erases it. A slip does not make anyone Iblis's; staying on his road does.",
            "bn": "আয়াত পাঠকের হাতে ছেড়ে দেয় তার শেষ শব্দটি। এই তাফসীরকারদের পাঠে ইবলীসের আধিপত্য পৌঁছায় তাদের পর্যন্ত, যারা পিছু নেয়। আর পিছু নেওয়া গড়ে ওঠে ছোট ছোট সম্মতি দিয়ে: একটা দৃষ্টি ধরে রাখা, একটা কথা বলে ফেলা, একটা দায়িত্ব আরেকবার পিছিয়ে দেওয়া। প্রত্যেকটি শুরুতেই ফিরিয়ে দেওয়া যায়, আর টান টের পাওয়ার সঙ্গে সঙ্গে আল্লাহর আশ্রয় চাওয়া যায়। পা যদি এর মধ্যে বেড়েই যায়, কুরতুবীর উত্তর তখনও খাটে: তওবা তা দূর করে, ফিরে আসা তা মুছে দেয়। একবার পিছলে পড়লে কেউ ইবলীসের হয়ে যায় না, তার পথে থেকে গেলেই হয়।"
          }
        ]
      }
    ]
  },
  "15:45": {
    "sections": [
      {
        "h": {
          "en": "Straight After Seven Gates",
          "bn": "সাত দরজার ঠিক পরেই"
        },
        "p": [
          {
            "en": "The verse arrives at the end of a hard passage. In 15:39 Iblis swears to make disobedience look attractive to people on earth and to mislead them all, excepting only the chosen servants of 15:40. Allah answers in 15:42 that he has no authority over His servants except those who follow him, and in 15:43 and 15:44 that Hell is the promised place of those followers, with seven gates and a share of them assigned to each. Then, with no story in between, come five Arabic words: inna al-muttaqina fi jannatin wa-'uyun.",
            "bn": "আয়াতটি আসে এক কঠিন অংশের শেষে। ১৫:৩৯ আয়াতে ইবলীস কসম খায়, পৃথিবীতে মানুষের চোখে নাফরমানিকে সে আকর্ষণীয় করে তুলবে আর সবাইকে পথভ্রষ্ট করবে। বাদ থাকবে কেবল ১৫:৪০ আয়াতের বাছাই করা বান্দারা। আল্লাহ ১৫:৪২ আয়াতে জবাব দেন, তাঁর বান্দাদের উপর তার কোনো ক্ষমতা নেই, যারা তাকে অনুসরণ করে তারা ছাড়া। ১৫:৪৩ ও ১৫:৪৪ আয়াতে বলা হয়, সেই অনুসারীদের ওয়াদাকৃত ঠিকানা জাহান্নাম, তার সাতটি দরজা, প্রতিটি দরজার জন্য তাদের একটি ভাগ নির্দিষ্ট। তারপর মাঝখানে কোনো কাহিনি ছাড়াই আসে আরবির পাঁচটি শব্দ: ইন্নাল মুত্তাকীনা ফী জান্নাতিন ওয়া উয়ূন।"
          },
          {
            "en": "The commentators read the turn as deliberate. Ibn Kathir opens his note on the verse by saying that, having mentioned the state of the people of the Fire, Allah turned to mention Paradise, and that its people are in gardens and springs. As-Sa'di draws the pairing more sharply: once Allah had mentioned the punishment and severe torment He prepared for His enemies, the followers of Iblis, He mentioned what He prepared for His friends, the awliya', of great favour and lasting bliss. One passage, in their reading, holds both outcomes side by side.",
            "bn": "তাফসীরকারেরা এই মোড়টাকে ইচ্ছাকৃত বলেই পড়েন। ইবন কাসীর আয়াতটির আলোচনা শুরু করেন এ কথা দিয়ে: জাহান্নামীদের অবস্থা বলার পর আল্লাহ জান্নাতের কথায় এলেন, আর বললেন তার বাসিন্দারা বাগান ও ঝরনার মাঝে। সা'দী জোড়াটাকে আরও স্পষ্ট করে দেখান। আল্লাহ তাঁর শত্রুদের জন্য, অর্থাৎ ইবলীসের অনুসারীদের জন্য, যে শাস্তি আর কঠিন আযাব প্রস্তুত রেখেছেন তা বলার পর বললেন তাঁর আউলিয়ার জন্য কী রেখেছেন: বিরাট অনুগ্রহ আর চিরস্থায়ী নিয়ামত। তাঁদের পাঠে একই অংশে দুই পরিণাম পাশাপাশি রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarded Against What",
          "bn": "কিসের থেকে বেঁচে চলা"
        },
        "p": [
          {
            "en": "Al-muttaqin are those who have taqwa, and the commentators explain the word by what it guards against. At-Tabari puts it in terms of Allah: those who guarded against Allah by obeying Him and feared Him, and so kept away from disobeying Him. The Muyassar says the same in the language of commands: those who guarded against Allah by carrying out what He ordered and avoiding what He forbade. In both, taqwa is not a mood. It is a way of acting that shows in what a person does and what he leaves.",
            "bn": "মুত্তাকী মানে যার তাকওয়া আছে, আর তাফসীরকারেরা শব্দটা বোঝান সে কিসের থেকে বেঁচে চলে তা দিয়ে। তাবারী কথাটা বলেন আল্লাহকে কেন্দ্র করে: যারা আনুগত্যের মাধ্যমে আল্লাহকে ভয় করে চলেছে, তাঁকে ভয় পেয়েছে, আর তাই তাঁর নাফরমানি থেকে দূরে থেকেছে। মুয়াসসার একই কথা বলে হুকুমের ভাষায়: যারা আল্লাহর আদেশ পালন করে আর নিষেধ থেকে বিরত থেকে তাঁকে ভয় করে চলেছে। দুই ব্যাখ্যাতেই তাকওয়া কোনো মনের অবস্থা নয়। তাকওয়া এক ধরনের চলা, যা দেখা যায় মানুষ কী করে আর কী ছেড়ে দেয় তাতে।"
          },
          {
            "en": "Two others name the thing avoided, and their lists differ in reach. Al-Qurtubi says the muttaqin here are those who guarded against al-fawahish and al-shirk: gross indecencies and associating partners with Allah. As-Sa'di says they are those who guarded against obeying Satan and against what he calls them to of all sins and disobedience. One names the gravest wrongs, the other every wrong Satan invites to. Neither commentator argues with the other, and the article does not choose between them; both readings stand in the texts as given.",
            "bn": "আরও দুজন নাম ধরে বলেন কী থেকে বাঁচা, আর তাঁদের তালিকার পরিধি আলাদা। কুরতুবী বলেন, এখানে মুত্তাকী তারা, যারা আল-ফাওয়াহিশ ও শিরক থেকে বেঁচে থেকেছে, অর্থাৎ জঘন্য অশ্লীলতা আর আল্লাহর সাথে শরীক করা থেকে। সা'দী বলেন, তারা শয়তানের আনুগত্য থেকে বেঁচেছে, আর শয়তান যেসব গুনাহ ও নাফরমানির দিকে ডাকে তার সবগুলো থেকে। একজন বলেন সবচেয়ে বড় অন্যায়গুলোর কথা, অন্যজন শয়তানের ডাকা প্রতিটি অন্যায়ের কথা। কেউ কারও সঙ্গে তর্ক করেননি, আর এ লেখাও কোনো একটিকে বেছে নেয় না। দুটি পাঠই তাদের নিজ নিজ তাফসীরে যেমন আছে তেমনই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whisper Refused",
          "bn": "ফিসফিসানিকে না বলা"
        },
        "p": [
          {
            "en": "As-Sa'di's wording reaches back into the passage. Iblis's vow in 15:39 was la-uzayyinanna lahum: I will surely make things attractive to them. Allah's reply in 15:42 was that his authority extends only to those who follow him. When as-Sa'di defines the muttaqin as those who guarded against obeying Satan and what he calls them to, the verse becomes the other half of that exchange: the people Iblis worked on and failed with. He adorned, and they declined to follow the adornment.",
            "bn": "সা'দীর ভাষা পুরো অংশটার দিকে ফিরে যায়। ১৫:৩৯ আয়াতে ইবলীসের কসম ছিল লা-উযাইয়্যিনান্না লাহুম: আমি অবশ্যই তাদের চোখে সাজিয়ে সুন্দর করে দেখাব। ১৫:৪২ আয়াতে আল্লাহর জবাব ছিল, তার ক্ষমতা কেবল তাদের উপর, যারা তাকে অনুসরণ করে। সা'দী যখন মুত্তাকীদের বলেন শয়তানের আনুগত্য আর তার ডাক থেকে বেঁচে থাকা মানুষ, তখন আয়াতটি হয়ে যায় সেই কথোপকথনের বাকি অর্ধেক। ইবলীস যাদের উপর চেষ্টা চালিয়েছিল আর ব্যর্থ হয়েছিল, এরা তারাই। সে সাজিয়ে দেখিয়েছে, তারা সেই সাজের পিছু নেয়নি।"
          },
          {
            "en": "That reading also keeps the promise from sounding like a reward for people who were never tempted. The passage takes for granted that everyone is approached; Iblis swore to mislead them all. What separates the two groups in 15:42 to 15:45 is not whether the whisper came, but whether it was followed. None of the commentators consulted here equates the muttaqin of this verse with the chosen servants of 15:40, so the article leaves that link unmade, and notes only that the two descriptions stand a few verses apart.",
            "bn": "এই পাঠ আরেকটা কাজ করে। ওয়াদাটাকে এমন লোকদের পুরস্কার মনে হতে দেয় না, যাদের কখনো প্রলোভনই আসেনি। অংশটা ধরে নেয়, প্রত্যেকের কাছেই শয়তান আসে। ইবলীস তো সবাইকে পথভ্রষ্ট করার কসম খেয়েছিল। ১৫:৪২ থেকে ১৫:৪৫ আয়াতে দুই দলের তফাত এ নয় যে কার কাছে ফিসফিসানি এসেছিল। তফাত হলো, কে তার পিছু নিয়েছে। যেসব তাফসীর এখানে পড়া হয়েছে, তার কোনোটিই এ আয়াতের মুত্তাকীদের ১৫:৪০ আয়াতের বাছাই করা বান্দাদের সঙ্গে এক করেনি। তাই এ লেখাও সে সংযোগ টানছে না। শুধু এটুকু বলছে যে দুটি বর্ণনা কয়েক আয়াতের ব্যবধানে দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens Read as Orchards",
          "bn": "জান্নাত মানে বাগিচা"
        },
        "p": [
          {
            "en": "Jannat is plural, and three of the texts consulted here gloss it with the same everyday word: basatin, orchards or planted gardens. Al-Qurtubi says fi jannat means in basatin, al-Baghawi says the same, and the Muyassar opens its paraphrase of the group with fi basatin. None of them adds a list of what grows there. Their restraint is worth copying. The verse gives a plural noun without an article, and the glosses answer it with a plain word any Arab listener knew from the land around him.",
            "bn": "জান্নাত শব্দটি এখানে বহুবচন, আর পড়া তাফসীরগুলোর তিনটি একে একই চেনা শব্দ দিয়ে ব্যাখ্যা করে: বাসাতীন, অর্থাৎ ফলের বাগান বা গাছ লাগানো বাগিচা। কুরতুবী বলেন, ফী জান্নাত মানে বাসাতীনে। বাগাভীও তাই বলেন। মুয়াসসার আয়াতগুচ্ছের ব্যাখ্যা শুরুই করে ফী বাসাতীন দিয়ে। তাঁদের কেউ সেখানে কী কী জন্মায় তার তালিকা জুড়ে দেননি। এই সংযম অনুসরণ করার মতো। আয়াত দিয়েছে আলিফ-লাম ছাড়া একটি বহুবচন শব্দ, আর ব্যাখ্যাকারেরা জবাব দিয়েছেন এমন সাদামাটা শব্দে, যা আশপাশের জমিন দেখে যেকোনো আরব শ্রোতা চিনত।"
          },
          {
            "en": "As-Sa'di alone describes. The gardens, he says, contain every kind of tree, and in them every delicious fruit has ripened, in every season. That is the whole of his description, and the article adds nothing to it. What he stresses is completeness and constancy: all the trees, all the fruits, all the times. Set against the verses just before, where the Fire is divided into portions at seven gates, his gardens are marked by the absence of any lack.",
            "bn": "বর্ণনা দেন কেবল সা'দী। তিনি বলেন, এই বাগানগুলোতে সব ধরনের গাছ আছে, আর সেখানে সব সুস্বাদু ফল পেকে থাকে, সব সময়। তাঁর বর্ণনা এটুকুই, আর এ লেখাও এর সঙ্গে কিছু যোগ করছে না। তাঁর জোর পূর্ণতা আর স্থায়িত্বের উপর: সব গাছ, সব ফল, সব সময়। ঠিক আগের আয়াতগুলোতে জাহান্নামকে সাতটি দরজায় ভাগে ভাগে বণ্টন করা হয়েছে। তার পাশে রাখলে সা'দীর বাগানের পরিচয় হলো, সেখানে কোনো কিছুর কমতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Springs, Rivers and a Vowel",
          "bn": "ঝরনা, নদী আর একটি স্বরচিহ্ন"
        },
        "p": [
          {
            "en": "'Uyun is the plural of 'ayn, a spring. Yet the commentators who gloss it reach for rivers. Al-Baghawi says in orchards and anhar, rivers. The Muyassar says in orchards and anhar jariya, flowing rivers. Al-Qurtubi is the most specific: the 'uyun, he says, are the four rivers, of water, wine, milk and honey. He gives no verse reference, but those are the four kinds of river that 47:15 names in the Garden promised to the muttaqun, a verse this series has already treated on its own page.",
            "bn": "উয়ূন শব্দটি আইন-এর বহুবচন, যার অর্থ ঝরনা। তবু যাঁরা এর ব্যাখ্যা দিয়েছেন, তাঁরা নদীর কথা বলেন। বাগাভী বলেন, বাগিচা আর আনহারে, অর্থাৎ নদীতে। মুয়াসসার বলে, বাগিচা আর আনহার জারিয়ায়, অর্থাৎ বয়ে চলা নদীতে। কুরতুবী সবচেয়ে নির্দিষ্ট করে বলেন: উয়ূন হলো চারটি নদী, পানি, শরাব, দুধ আর মধুর। তিনি কোনো আয়াতের উল্লেখ করেননি। তবে ৪৭:১৫ আয়াত মুত্তাকীদের ওয়াদাকৃত জান্নাতে ঠিক এই চার রকম নদীর কথাই বলে। সে আয়াত নিয়ে এই সিরিজে আলাদা লেখা আগেই আছে।"
          },
          {
            "en": "Al-Qurtubi then separates these from other named springs of Paradise. The springs mentioned in Surat al-Insan, kafur, zanjabil and salsabil, and tasnim in al-Mutaffifin, he says he will discuss with their people when he reaches them. Those names appear at 76:5, 76:17, 76:18 and 83:27. His point for this verse is only that its 'uyun are the four rivers, while those named springs belong to their own passages, so a reader should not import their details here.",
            "bn": "এরপর কুরতুবী জান্নাতের অন্য নামধারী ঝরনাগুলোকে এদের থেকে আলাদা করেন। সূরা আল-ইনসানে যেসব ঝরনার উল্লেখ আছে, কাফূর, যানজাবীল ও সালসাবীল, আর আল-মুতাফফিফীনে যে তাসনীমের কথা আছে, সেগুলো আর সেগুলোর অধিকারীদের কথা তিনি সেসব জায়গায় পৌঁছে বলবেন বলে জানান। নামগুলো আছে ৭৬:৫, ৭৬:১৭, ৭৬:১৮ ও ৮৩:২৭ আয়াতে। এ আয়াতের জন্য তাঁর কথা শুধু এটুকু: এখানকার উয়ূন হলো ওই চারটি নদী। নামধারী ঝরনাগুলো নিজ নিজ অংশের বিষয়, তাই সেগুলোর খুঁটিনাটি এখানে টেনে আনা ঠিক নয়।"
          },
          {
            "en": "He closes with a note on reading. The 'ayn of 'uyun may be read with damma, 'uyun, which is the original form, or with kasra, 'iyun, to suit the ya' that follows; both, he says, have been recited. The word is small, and the difference changes nothing in its meaning. It is a reminder that the text reached us as recitation, with its variations carefully kept, and that the commentators recorded even a vowel when a reading differed.",
            "bn": "শেষে তিনি পাঠ নিয়ে একটি কথা বলেন। উয়ূন শব্দের আইন পেশ দিয়ে পড়া যায়, উয়ূন, যা মূল রূপ। আবার পরের ইয়া-র সঙ্গে মিল রেখে যের দিয়েও পড়া যায়, ইয়ূন। তিনি বলেন, দুইভাবেই তিলাওয়াত হয়েছে। শব্দটি ছোট, আর এই পার্থক্যে অর্থের কিছুই বদলায় না। তবু এটি মনে করিয়ে দেয়, কুরআন আমাদের কাছে পৌঁছেছে তিলাওয়াত হিসেবে, তার ভিন্নতাগুলো যত্ন করে সংরক্ষণ করে। পাঠে একটি স্বরচিহ্নের পার্থক্য হলেও তাফসীরকারেরা তা লিখে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Group Goes Next",
          "bn": "আয়াতগুচ্ছ এরপর যেদিকে যায়"
        },
        "p": [
          {
            "en": "Three of the commentaries consulted here treat this verse as the opening of a group. The Muyassar paraphrases 15:45 to 15:48 together, Ma'arif al-Qur'an comments on 15:45 to 15:47, and the abridged English Ibn Kathir runs from 15:45 to 15:50. Only what they say of this verse is used above. What follows in their groups belongs to the next verses: the greeting to enter in peace and safety in 15:46, the rancour removed from hearts in 15:47, and the absence of fatigue and of any expulsion in 15:48. Each will need its own page.",
            "bn": "পড়া তাফসীরগুলোর তিনটি এ আয়াতকে একটি আয়াতগুচ্ছের শুরু হিসেবে দেখে। মুয়াসসার ১৫:৪৫ থেকে ১৫:৪৮ পর্যন্ত একসঙ্গে ব্যাখ্যা করে। মাআরিফুল কুরআন আলোচনা করে ১৫:৪৫ থেকে ১৫:৪৭ পর্যন্ত। আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ চলে ১৫:৪৫ থেকে ১৫:৫০ পর্যন্ত। ওপরে কেবল এ আয়াত সম্পর্কে তাঁদের কথাই নেওয়া হয়েছে। বাকিটা পরের আয়াতগুলোর বিষয়: ১৫:৪৬ আয়াতে শান্তি ও নিরাপত্তার সঙ্গে প্রবেশের আহ্বান, ১৫:৪৭ আয়াতে অন্তর থেকে বিদ্বেষ দূর করা, আর ১৫:৪৮ আয়াতে ক্লান্তি না থাকা আর কখনো বের করে না দেওয়া। প্রতিটির জন্য আলাদা লেখা দরকার।"
          },
          {
            "en": "The same care applies to hadith. None of the commentaries consulted here attaches a hadith to 15:45 itself. The narrations that Ibn Kathir and Ma'arif al-Qur'an bring in these groups are attached to the verses on rancour and on fatigue, and they will be weighed there. At the group's end Ibn Kathir reaches 15:49 and 15:50, forgiveness and painful punishment announced together, and says they show that a believer must live between hope and fear. That pair already has its own article in this series.",
            "bn": "হাদিসের বেলাতেও একই সতর্কতা। পড়া তাফসীরগুলোর কোনোটিই ১৫:৪৫ আয়াতের সঙ্গে সরাসরি কোনো হাদিস যুক্ত করেনি। ইবন কাসীর আর মাআরিফুল কুরআন এই আয়াতগুচ্ছে যেসব বর্ণনা এনেছেন, সেগুলো বিদ্বেষ আর ক্লান্তির আয়াতের সঙ্গে যুক্ত, আর সেগুলোর বিচার সেখানেই হবে। গুচ্ছের শেষে ইবন কাসীর পৌঁছান ১৫:৪৯ ও ১৫:৫০ আয়াতে, যেখানে ক্ষমা আর যন্ত্রণাদায়ক শাস্তির ঘোষণা একসঙ্গে। তিনি বলেন, এ থেকে বোঝা যায় মুমিনকে আশা আর ভয়ের মাঝখানে থাকতে হবে। সেই জোড়া নিয়ে এই সিরিজে আলাদা লেখা আগেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Quality, Not a Roll Call",
          "bn": "গুণের নাম, দলের তালিকা নয়"
        },
        "p": [
          {
            "en": "The verse does not say that some named people will be in gardens and springs. It says al-muttaqin, those who have a quality, and every commentator above defines that quality by conduct: obeying, avoiding, guarding against shirk and indecency, refusing Satan's call. No one can hold the title by birth or belonging. Taqwa, on these readings, is something done, and so the promise is open to anyone who does it, and cannot be claimed by anyone who merely wears the word.",
            "bn": "আয়াতটি বলে না যে নির্দিষ্ট কিছু লোক বাগান আর ঝরনার মাঝে থাকবে। বলে আল-মুত্তাকীন, অর্থাৎ যাদের একটি গুণ আছে। আর ওপরের প্রত্যেক তাফসীরকার সেই গুণকে সংজ্ঞায়িত করেছেন আচরণ দিয়ে: আনুগত্য, বিরত থাকা, শিরক ও অশ্লীলতা থেকে বেঁচে থাকা, শয়তানের ডাক প্রত্যাখ্যান করা। জন্ম বা দলের সুবাদে কেউ এই পরিচয়ের মালিক হয় না। এসব পাঠ অনুযায়ী তাকওয়া করার জিনিস। তাই যে তা করে, ওয়াদার দরজা তার জন্য খোলা। আর যে কেবল শব্দটা গায়ে জড়িয়ে রাখে, সে এর দাবিদার হতে পারে না।"
          },
          {
            "en": "The same holds, in reverse, for the verses before. 15:43 and 15:44 describe the end of those who follow Iblis, and the verse speaks only of what it names. It licenses nothing against any living person or community: no reader is given the right to assign a neighbour to one of the seven gates, or to count himself among the gardens. The passage is addressed to each listener about himself. The only verdict it invites is the one a person reaches about his own following.",
            "bn": "উল্টো দিক থেকে আগের আয়াতগুলোর বেলাতেও একই কথা। ১৫:৪৩ ও ১৫:৪৪ আয়াত ইবলীসের অনুসারীদের পরিণতির বর্ণনা দেয়, আর আয়াত যা বলে কেবল সেটুকুই বলে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। কোনো পাঠক প্রতিবেশীকে সাতটি দরজার কোনো একটিতে বসিয়ে দেওয়ার অধিকার পান না, নিজেকে বাগানবাসী বলে গুনে নেওয়ার অধিকারও পান না। এই অংশ প্রত্যেক শ্রোতাকে তার নিজের সম্পর্কেই বলছে। একমাত্র যে রায়ের দিকে এটি ডাকে, তা হলো নিজে কার পিছু নিচ্ছি, সে বিষয়ে নিজের রায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing Which Voice to Follow",
          "bn": "কোন ডাকে সাড়া দেব"
        },
        "p": [
          {
            "en": "Read as a whole, the passage lays two roads beside each other and names what puts a person on each. One is following: 15:42 says Iblis's authority reaches those who follow him. The other is taqwa, and the commentators have made it concrete enough to practise. Do what Allah commanded. Leave what He forbade. Keep far from shirk and gross indecency. When something wrong has been made to look lovely, recognise whose work the decoration is, and decline it.",
            "bn": "পুরো অংশটা একসঙ্গে পড়লে দেখা যায়, দুটি পথ পাশাপাশি রাখা, আর কোনটা মানুষকে কোন পথে তোলে তাও বলে দেওয়া। একটি হলো অনুসরণ: ১৫:৪২ আয়াত বলে, ইবলীসের ক্ষমতা পৌঁছায় তার অনুসারীদের পর্যন্ত। অন্যটি তাকওয়া, আর তাফসীরকারেরা একে এতটাই স্পষ্ট করেছেন যে তা আমলে আনা যায়। আল্লাহ যা আদেশ করেছেন তা করুন। যা নিষেধ করেছেন তা ছাড়ুন। শিরক আর জঘন্য অশ্লীলতা থেকে দূরে থাকুন। কোনো অন্যায়কে যখন সুন্দর করে সাজিয়ে দেখানো হয়, চিনে নিন সাজটা কার হাতের, আর তা ফিরিয়ে দিন।"
          },
          {
            "en": "This is why the verse follows the threat so closely. Fear alone would leave the listener at the seven gates with nowhere to turn. The verse turns him at once towards a path with a name, and towards a place the commentators describe only as orchards full of ripe fruit and flowing water. Each day brings small versions of the same choice: an invitation dressed up, and a command that costs something. Taqwa is chosen there, one choice at a time, long before the gardens are reached.",
            "bn": "এ কারণেই আয়াতটি হুমকির এত কাছে এসেছে। শুধু ভয় শ্রোতাকে সাতটি দরজার সামনে দাঁড় করিয়ে রাখত, ফেরার কোনো দিক থাকত না। আয়াতটি তাকে সঙ্গে সঙ্গে ঘুরিয়ে দেয় এমন এক পথের দিকে, যার একটা নাম আছে। আর এমন এক ঠিকানার দিকে, যাকে তাফসীরকারেরা কেবল পাকা ফলে ভরা বাগান আর বয়ে চলা পানি বলেই বর্ণনা করেন। প্রতিদিন এই একই বাছাই ছোট ছোট রূপে সামনে আসে: সাজিয়ে আনা কোনো ডাক, আর এমন কোনো হুকুম যা মানতে কিছু ছাড়তে হয়। তাকওয়া বেছে নিতে হয় সেখানেই, একেকবারে একেকটি সিদ্ধান্তে, বাগানে পৌঁছানোর অনেক আগেই।"
          }
        ]
      }
    ]
  },
  "15:47": {
    "sections": [
      {
        "h": {
          "en": "Between the Greeting and Forever",
          "bn": "সালামের পরে, চিরকালের আগে"
        },
        "p": [
          {
            "en": "Wa-naza'na ma fi sudurihim min ghillin, ikhwanan 'ala sururin mutaqabilin: and We will remove whatever rancour is in their breasts, brothers on couches facing one another. Ten Arabic words, set in the middle of a short run. In 15:45 the muttaqin are in gardens and springs; in 15:46 they are told to enter in peace and safety; after this verse, 15:48 says no fatigue will touch them and they will never be put out.",
            "bn": "ওয়া নাযা'না মা ফী সুদূরিহিম মিন গিল্লিন, ইখওয়ানান আলা সুরুরিম মুতাকাবিলীন: তাদের বুকে যত বিদ্বেষ আছে, আমি তা বের করে দেব। ভাই ভাই হয়ে তারা আসনে বসবে মুখোমুখি। আরবিতে দশটি শব্দ, আর আয়াতটি বসে আছে ছোট একটি ধারার মাঝখানে। ১৫:৪৫ আয়াতে মুত্তাকীরা বাগান আর ঝরনার মাঝে। ১৫:৪৬ আয়াতে তাদের বলা হয় শান্তি ও নিরাপত্তার সঙ্গে প্রবেশ করতে। এ আয়াতের পরে ১৫:৪৮ জানায়, সেখানে কোনো ক্লান্তি তাদের ছোঁবে না, আর সেখান থেকে তাদের কখনো বের করা হবে না।"
          },
          {
            "en": "At-Tabari ties the pronoun to that group. We brought out, he paraphrases, from the breasts of these muttaqin whose quality has been described, the hiqd and daghina, the rancour and malice, that they held against each other. So the people whose hearts are cleaned are the people who were just told to enter in peace. The same opening words, wa-naza'na ma fi sudurihim min ghill, also begin 7:43, which is worth reading alongside it.",
            "bn": "তাবারী সর্বনামটিকে এই দলের সঙ্গেই জুড়ে দেন। তাঁর ব্যাখ্যায়: যে মুত্তাকীদের গুণের বর্ণনা এইমাত্র দেওয়া হলো, তাদের বুক থেকে আমি বের করে দিলাম হিকদ আর দাগীনা, মানে একে অপরের প্রতি পুষে রাখা বিদ্বেষ ও আক্রোশ। তাহলে যাদের অন্তর পরিষ্কার করা হচ্ছে, তারা সেই লোকেরাই, যাদের এইমাত্র শান্তির সঙ্গে প্রবেশ করতে বলা হলো। ঠিক এই শব্দগুলো দিয়েই, ওয়া নাযা'না মা ফী সুদূরিহিম মিন গিল, শুরু হয়েছে ৭:৪৩ আয়াতও। দুটো আয়াত পাশাপাশি রেখে পড়ার মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "Rancour Under Several Names",
          "bn": "বিদ্বেষের কয়েকটি নাম"
        },
        "p": [
          {
            "en": "Ghill is the verse's word, and the commentators gloss it by setting near-synonyms side by side. At-Tabari gives hiqd and daghina, rancour and malice, then relays three short reports that say only al-'adawa, enmity: from Sufyan ibn 'Uyayna, from ad-Dahhak, and from 'Ali through an unnamed man. Al-Baghawi lists four: ash-shahna', al-'adawa, al-hiqd and al-hasad, ill will, enmity, rancour and envy. The Muyassar keeps two, hiqd and 'adawa, and al-Qurtubi gives the same pair.",
            "bn": "আয়াতের শব্দটি গিল। তাফসীরকারেরা এর ব্যাখ্যায় কাছাকাছি অর্থের শব্দ পাশাপাশি সাজান। তাবারী বলেন হিকদ ও দাগীনা, অর্থাৎ বিদ্বেষ ও আক্রোশ। তারপর তিনটি ছোট বর্ণনা আনেন, যেগুলো শুধু বলে আল-আদাওয়া, শত্রুতা: সুফিয়ান ইবন উয়াইনা থেকে, দাহহাক থেকে, আর এক অনামা ব্যক্তির সূত্রে আলী (রাঃ) থেকে। বাগাভী চারটি শব্দ গোনেন: শাহনা, আদাওয়া, হিকদ আর হাসাদ, মানে বৈরিতা, শত্রুতা, বিদ্বেষ আর হিংসা। মুয়াসসার রাখে দুটি, হিকদ ও আদাওয়া। কুরতুবীও এই জোড়াটিই বলেন।"
          },
          {
            "en": "As-Sa'di describes the result rather than the thing removed. Their hearts remain sound, he says, free of every daghal and every envy, clear towards one another and full of love. Al-Qurtubi adds a note on the word's family. From the same letters come the verb for harbouring rancour, the verb for ghulul, which he defines as stealing from the spoils of war, and the form aghalla, to betray a trust.",
            "bn": "সা'দী সরানো জিনিসটার চেয়ে ফলাফলের কথা বেশি বলেন। তাঁর ভাষায়, তাদের অন্তর থেকে যায় নিরাপদ, সব রকম দাগাল আর হিংসা থেকে মুক্ত। একে অপরের প্রতি তারা পরিষ্কার মনের, পরস্পরকে ভালোবাসে। কুরতুবী শব্দটির পরিবার নিয়ে একটি টীকা যোগ করেন। একই অক্ষরগুলো থেকে এসেছে বিদ্বেষ পোষার ক্রিয়া, গুলূলের ক্রিয়া, যার সংজ্ঞা তিনি দেন গনীমতের মাল চুরি, আর আগাল্লা রূপটি, যার অর্থ আমানতের খেয়ানত।"
          },
          {
            "en": "The verb is plain too. At-Tabari and al-Baghawi both gloss naza'na with akhrajna, We brought out. Something is taken out that was really there. The phrase ma fi sudurihim, what is in their breasts, does not pretend that the people of the Garden never felt anything against each other in this world. It says that whatever they felt will not come in with them to stay.",
            "bn": "ক্রিয়াটিও সোজা। তাবারী ও বাগাভী দুজনেই নাযা'নার ব্যাখ্যা দেন আখরাজনা দিয়ে, মানে আমি বের করে আনলাম। যা সত্যিই ভেতরে ছিল, তা-ই বের করা হচ্ছে। মা ফী সুদূরিহিম, তাদের বুকে যা আছে, কথাটা এমন ভান করে না যে জান্নাতবাসীরা দুনিয়ায় কখনো একে অপরের উপর মনে কিছু রাখেনি। কথাটা বলে, মনে যা-ই তারা রেখে থাকুক, তা তাদের সঙ্গে ভেতরে ঢুকে থেকে যাবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Gate or Within",
          "bn": "দরজার আগে, না ভেতরে গিয়ে"
        },
        "p": [
          {
            "en": "When is the rancour taken out? At-Tabari says that the people of interpretation differed over the state in which Allah removes it, and he begins with those who said it happens after they enter the Garden. His report is from Abu Umamah: the people of the Garden enter it with the ill will and grudges they held in this world, and when they have gathered and faced each other, Allah removes the rancour from their breasts. Then Abu Umamah recited the verse.",
            "bn": "বিদ্বেষ বের করা হয় কখন? তাবারী জানান, আল্লাহ কোন অবস্থায় তা সরিয়ে নেন, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। তিনি শুরু করেন তাদের দিয়ে, যারা বলেছেন জান্নাতে প্রবেশের পরে। তাঁর বর্ণনাটি আবু উমামা (রাঃ) থেকে: জান্নাতবাসীরা দুনিয়ার বৈরিতা আর ক্ষোভ বুকে নিয়েই জান্নাতে ঢুকবে। তারপর যখন সবাই একত্র হবে, মুখোমুখি হবে, আল্লাহ তাদের বুক থেকে বিদ্বেষ বের করে দেবেন। এরপর আবু উমামা (রাঃ) আয়াতটি পড়লেন।"
          },
          {
            "en": "Ibn Kathir quotes the same report and then weighs it: al-Qasim ibn 'Abd ar-Rahman, he says, is weak in what he relays from Abu Umamah. He sets beside it a second line from Abu Umamah, through Luqman: no believer enters the Garden until Allah has removed the rancour from their breasts, until something like a ravening beast is pulled out of him. This one, Ibn Kathir says, agrees with what is in the Sahih.",
            "bn": "ইবন কাসীর একই বর্ণনা উদ্ধৃত করে তার মান যাচাই করেন। তিনি বলেন, আবু উমামা (রাঃ) থেকে কাসিম ইবন আবদির রহমান যা বর্ণনা করেন, তাতে তিনি দুর্বল। এর পাশে তিনি রাখেন লুকমানের সূত্রে আবু উমামা (রাঃ)-এর আরেকটি কথা: আল্লাহ বুক থেকে বিদ্বেষ বের করে না দেওয়া পর্যন্ত কোনো মুমিন জান্নাতে ঢুকবে না, এমনকি তার ভেতর থেকে হিংস্র শিকারি পশুর মতো কিছু টেনে বের করা হবে। ইবন কাসীর বলেন, এ কথাটি সহীহতে যা আছে তার সঙ্গে মেলে।"
          },
          {
            "en": "Al-Qurtubi gives a third picture, from Ibn 'Abbas, and says something similar is reported from 'Ali. When the people of the Garden first enter, two springs are set before them. They drink from one, and Allah takes away the rancour in their hearts; they bathe in the other, and their colour brightens and their faces clear. Ma'arif al-Qur'an relays the same from Ibn 'Abbas. Ibn Kathir leans to the line that matches the Sahih; the difference itself is kept here as at-Tabari states it.",
            "bn": "কুরতুবী তৃতীয় একটি ছবি আনেন ইবন আব্বাস (রাঃ) থেকে, আর বলেন আলী (রাঃ) থেকেও এমন কথা বর্ণিত আছে। জান্নাতবাসীরা প্রথম যখন প্রবেশ করবে, তাদের সামনে দুটি ঝরনা আসবে। একটি থেকে তারা পান করবে, আর আল্লাহ তাদের অন্তরের বিদ্বেষ দূর করে দেবেন। অন্যটিতে তারা গোসল করবে, তাতে গায়ের রং উজ্জ্বল হবে, চেহারা হবে নির্মল। মাআরিফুল কুরআনও ইবন আব্বাস (রাঃ) থেকে একই কথা বলে। ইবন কাসীর ঝুঁকেছেন সহীহর সঙ্গে মেলা বর্ণনার দিকে। তবে মতভেদটা এখানে রাখা হলো তাবারী যেভাবে বলেছেন, সেভাবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Back on a Bridge",
          "bn": "পুলের উপর থামিয়ে রাখা"
        },
        "p": [
          {
            "en": "Al-Bukhari records the hadith of Abu Sa'id al-Khudri (RA) at 6535, and in his chain Yazid ibn Zuray' recites this verse before it. The Prophet ﷺ said: The believers, after being saved from the (Hell) Fire, will be stopped at a bridge between Paradise and Hell and mutual retaliation will be established among them regarding wrongs they have committed in the world against one another. After they are cleansed and purified (through the retaliation), they will be admitted into Paradise; and by Him in Whose Hand Muhammad's soul is, everyone of them will know his dwelling in Paradise better than he knew his dwelling in this world.",
            "bn": "বুখারী আবু সাঈদ খুদরি (রাঃ)-এর হাদীসটি এনেছেন ৬৫৩৫ নম্বরে, আর তাঁর সনদে ইয়াযীদ ইবন যুরাই হাদীসের আগে এই আয়াতটি পড়েন। নবী ﷺ বলেছেন: মুমিনরা জাহান্নাম থেকে মুক্তি পাওয়ার পর জান্নাত ও জাহান্নামের মাঝে এক পুলের উপর তাদের আটকে রাখা হবে। দুনিয়ায় তাদের একজন অন্যজনের উপর যেসব জুলুম করেছিল, সেখানে তার বদলা নেওয়া হবে। এভাবে তারা পরিশুদ্ধ ও পরিচ্ছন্ন হয়ে গেলে তাদের জান্নাতে প্রবেশের অনুমতি দেওয়া হবে। যাঁর হাতে মুহাম্মাদের প্রাণ, তাঁর শপথ, দুনিয়াতে নিজের ঘর তারা যতটা চিনত, জান্নাতে নিজের ঘর তার চেয়েও বেশি চিনবে।"
          },
          {
            "en": "This is the Sahih Ibn Kathir means; at-Tabari gives it in full through Qatadah. Al-Bukhari includes it in his Sahih again at 2440, in other words. What it adds to the verse is an order. The wrongs are not waved away. They are settled between the people concerned, and only once they are hudhdhibu wa nuqqu, refined and cleaned, are they let in. The removal of rancour comes after justice, not in its place.",
            "bn": "ইবন কাসীর এই সহীহর কথাই বলছেন। তাবারী কাতাদার সূত্রে পুরোটা এনেছেন। বুখারী তাঁর সহীহতে ২৪৪০ নম্বরেও অন্য শব্দে এটি এনেছেন। আয়াতের সঙ্গে হাদীসটি যোগ করে একটা ক্রম। জুলুমগুলো উড়িয়ে দেওয়া হয় না। যাদের মধ্যে যা ঘটেছে, তাদের মধ্যেই তার মীমাংসা হয়। হুযযিবূ ওয়া নুক্কূ, পরিশুদ্ধ ও পরিচ্ছন্ন হওয়ার পরেই কেবল তাদের ভেতরে ঢুকতে দেওয়া হয়। বিদ্বেষ তুলে নেওয়া আসে ইনসাফের পরে, ইনসাফের বদলে নয়।"
          },
          {
            "en": "At-Tabari has a second chain for it, through Sa'id ibn Abi 'Arubah, which carries the Prophet's words up to the permission to enter and gives the oath that follows as Qatadah's own words. A comparison follows in both of his chains: some said that the only likeness for them is people leaving after the Friday prayer. In the second chain it is Qatadah who relays this from 'some'. At-Tabari gives it as their saying, not as part of the hadith.",
            "bn": "তাবারীর কাছে এর দ্বিতীয় একটি সনদ আছে, সাঈদ ইবন আবী আরূবার সূত্রে। তাতে নবী ﷺ-এর কথা প্রবেশের অনুমতি পর্যন্ত, আর পরের শপথবাক্যটি এসেছে কাতাদার নিজের কথা হিসেবে। দুই সনদেই এরপর একটি তুলনা আছে: কেউ কেউ বলেছেন, তাদের একমাত্র উপমা জুমার নামাজ শেষে ঘরে ফেরা লোকেরা। দ্বিতীয় সনদে কাতাদাই এটি 'কেউ কেউ'-এর কথা হিসেবে জানান। তাবারী একে তাদের উক্তি হিসেবেই এনেছেন, হাদীসের অংশ হিসেবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hope Spoken by 'Ali",
          "bn": "আলী (রাঃ)-এর মুখে এক আশা"
        },
        "p": [
          {
            "en": "The commentators keep one cluster of Companion reports in particular. Al-Qurtubi relays that 'Ali (RA) said: I hope that I, Talhah and az-Zubayr will be among these. At-Tabari and Ibn Kathir give a setting through Ibrahim. Ibn Jurmuz, who killed az-Zubayr, asked to be let in to see 'Ali, who kept him waiting a long time before admitting him. The man then complained that 'Ali was cold to those who had borne the hardship.",
            "bn": "সাহাবিদের নিয়ে একগুচ্ছ বর্ণনা তাফসীরকারেরা বিশেষ যত্নে রেখেছেন। কুরতুবী জানান, আলী (রাঃ) বলেছিলেন: আমি আশা করি, আমি, তালহা আর যুবাইর এদের মধ্যে থাকব। তাবারী ও ইবন কাসীর ইবরাহীমের সূত্রে এর একটি প্রেক্ষাপট দেন। যুবাইর (রাঃ)-এর হত্যাকারী ইবন জুরমূয আলী (রাঃ)-এর কাছে আসার অনুমতি চাইল। আলী (রাঃ) তাকে অনেকক্ষণ অপেক্ষা করিয়ে তারপর ঢুকতে দিলেন। লোকটি তখন অভিযোগ করল, যারা কষ্ট সয়েছে তাদের প্রতি আলী (রাঃ) রূঢ় আচরণ করেন।"
          },
          {
            "en": "'Ali answered him: dust be in your mouth; I hope that I, Talhah and az-Zubayr will be among those of whom Allah said this, and he recited the verse. In another report, carried by both, 'Imran ibn Talhah came to 'Ali after the matter of the people of the Camel was over. 'Ali welcomed him and said he hoped Allah would place him and 'Imran's father among those described here. Two men sitting at the edge of the carpet objected that Allah was more just than that.",
            "bn": "আলী (রাঃ) তাকে বললেন: তোমার মুখে মাটি পড়ুক! আমি আশা করি, আমি, তালহা আর যুবাইর তাদের মধ্যে থাকব, যাদের সম্পর্কে আল্লাহ এ কথা বলেছেন। তারপর তিনি আয়াতটি পড়লেন। দুজনেরই আনা আরেকটি বর্ণনায় আছে, জামালের ঘটনা শেষ হওয়ার পর ইমরান ইবন তালহা আলী (রাঃ)-এর কাছে এলেন। আলী (রাঃ) তাঁকে স্বাগত জানিয়ে বললেন, তিনি আশা করেন আল্লাহ তাঁকে আর ইমরানের বাবাকে এ আয়াতে বর্ণিত লোকদের মধ্যে রাখবেন। ফরাশের এক প্রান্তে বসা দুজন লোক আপত্তি তুলল, আল্লাহ এর চেয়ে বেশি ন্যায়পরায়ণ।"
          },
          {
            "en": "'Ali told them to take themselves off to the farthest land, and asked: who, then, would they be, if not Talhah and I? At-Tabari and Ibn Kathir also have him tell al-Ashtar that he hoped he and 'Uthman would be among them. Ma'arif al-Qur'an says 'Ali's words about Talhah and az-Zubayr refer to the conflict that arose between the three of them. These are a Companion's own words, spoken as hope: arju, I hope. The article reports that hope and takes no position on anything that passed between them.",
            "bn": "আলী (রাঃ) তাদের বললেন, উঠে দূরতম কোনো দেশে চলে যাও। তারপর জিজ্ঞেস করলেন: আমি আর তালহা যদি না হই, তবে তারা আর কারা? তাবারী ও ইবন কাসীর আরও আনেন, তিনি আশতারকে বলেছিলেন, তিনি আশা করেন তিনি ও উসমান (রাঃ) তাদের মধ্যে থাকবেন। মাআরিফুল কুরআন বলে, তালহা ও যুবাইর (রাঃ) সম্পর্কে আলী (রাঃ)-এর এ কথার পেছনে আছে তাঁদের তিনজনের মধ্যে ঘটে যাওয়া বিরোধ। এগুলো একজন সাহাবির নিজের কথা, আর তিনি বলেছেন আশার ভাষায়: আরজু, আমি আশা করি। প্রবন্ধটি সেই আশাটুকুই জানায়। তাঁদের মধ্যে যা ঘটেছিল, সে বিষয়ে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Badr, the Companions, or All",
          "bn": "বদরি সাহাবি, নাকি সব জান্নাতবাসী"
        },
        "p": [
          {
            "en": "Some reports go further and name the people the verse was first about. At-Tabari and Ibn Kathir carry, through al-Hasan al-Basri, words of 'Ali: concerning us, by Allah, the people of Badr, this verse was revealed. Al-Qurtubi relays from 'Ali ibn al-Husayn that it came down about Abu Bakr, 'Umar, 'Ali and the Companions, and that what is meant is the rancour that had been between them in the Jahiliyya.",
            "bn": "কিছু বর্ণনা আরও এগিয়ে গিয়ে বলে, আয়াতটি প্রথমে কাদের নিয়ে। তাবারী ও ইবন কাসীর হাসান বসরীর সূত্রে আলী (রাঃ)-এর কথা আনেন: আল্লাহর কসম, আমাদের নিয়ে, বদরবাসীদের নিয়েই এ আয়াত নাযিল হয়েছে। কুরতুবী আলী ইবনুল হুসাইন থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছে আবু বকর, উমর, আলী (রাঃ) ও অন্য সাহাবিদের সম্পর্কে। এখানে উদ্দেশ্য সেই বিদ্বেষ, যা ইসলামের আগে জাহিলিয়াতের যুগে তাঁদের মধ্যে ছিল।"
          },
          {
            "en": "Al-Qurtubi does not leave the readings level. He says the first view, the one that speaks of the people of the Garden as they enter, is the more apparent, and that the context of the verse points to it. At-Tabari's own gloss opens the same way, with the muttaqin whose quality the passage has described. None of the texts fetched for this verse sets out an established occasion of revelation, so the verse is read here in its place, after the greeting of peace.",
            "bn": "কুরতুবী দুই মতকে সমান রেখে দেন না। তিনি বলেন, প্রথম মতটি, অর্থাৎ যা প্রবেশের মুহূর্তে জান্নাতবাসীদের কথা বলে, সেটিই বেশি স্পষ্ট, আর আয়াতের পূর্বাপর সেদিকেই ইঙ্গিত করে। তাবারীর নিজের ব্যাখ্যাও শুরু হয় একইভাবে, সেই মুত্তাকীদের দিয়ে, যাদের গুণ এ অংশে বর্ণিত হয়েছে। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে প্রতিষ্ঠিত কোনো শানে নুযূল পাওয়া যায় না। তাই আয়াতটি এখানে পড়া হচ্ছে তার নিজের জায়গায়, সালামের পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces, Never the Nape",
          "bn": "মুখোমুখি, কখনো ঘাড়ের দিকে নয়"
        },
        "p": [
          {
            "en": "Mutaqabilin, facing each other, has a settled gloss. Mujahid says that none of them looks at the back of another's neck, and at-Tabari, Ibn Kathir and al-Qurtubi all relay it. At-Tabari puts it fully: brothers, each facing the other's face, none turning his back so that the other sees only his nape; and so, he says, the people of interpretation explained it. Al-Qurtubi adds the reason in two words, tawasulan wa tahabuban: out of closeness and love. The Muyassar uses the same two words for their faces meeting.",
            "bn": "মুতাকাবিলীন, মুখোমুখি, এর ব্যাখ্যায় তাফসীরকারেরা প্রায় একমত। মুজাহিদ বলেন, তাদের কেউ অন্যের ঘাড়ের পেছন দিকে তাকাবে না। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই কথাটি এনেছেন। তাবারী একে পুরো করে বলেন: ভাই ভাই, প্রত্যেকে অন্যের মুখের দিকে মুখ করে আছে। কেউ পিঠ ফিরিয়ে বসে না যে অন্যজন কেবল তার ঘাড় দেখবে। তিনি বলেন, তাফসীরবিদরা এভাবেই ব্যাখ্যা করেছেন। কুরতুবী দুই শব্দে কারণটা জুড়ে দেন, তাওয়াসুলান ওয়া তাহাবুবান: ঘনিষ্ঠতা আর ভালোবাসার টানে। মুখোমুখি চেহারার কথা বলতে মুয়াসসারও এই দুটি শব্দই ব্যবহার করে।"
          },
          {
            "en": "Al-Qurtubi also records two views he introduces with 'it is said': that the couches turn however their owners wish, so no one ever sees another's nape, and that mutaqabilin means their spouses have turned to them, and they to their spouses, with affection. As-Sa'di reads the facing as a sign of their visiting and gathering and of their good manners with each other. Al-Baghawi relays, from 'some reports', that when a believer wishes to meet his brother, the two couches travel towards each other, and they meet and talk.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে আরও দুটি মত আনেন। এক, আসনগুলো মালিকের ইচ্ছামতো ঘোরে, তাই কেউ কখনো কারও ঘাড় দেখে না। দুই, মুতাকাবিলীন মানে তাদের স্ত্রীরা ভালোবাসা নিয়ে তাদের দিকে মুখ ফিরিয়েছে, তারাও স্ত্রীদের দিকে। সা'দী মুখোমুখি বসাকে দেখেন তাদের পরস্পরের দেখা-সাক্ষাৎ, একসঙ্গে বসা আর নিজেদের মধ্যে সুন্দর আদবের চিহ্ন হিসেবে। বাগাভী 'কিছু বর্ণনা' থেকে আনেন, মুমিন যখন তার মুমিন ভাইয়ের সঙ্গে দেখা করতে চাইবে, দুজনের আসন একে অপরের দিকে চলতে থাকবে। তারপর তারা মিলিত হবে, কথা বলবে।"
          },
          {
            "en": "Ibn Kathir notes a report raised to the Prophet ﷺ on this word, which he gives through Ibn Abi Hatim without grading it; it is only mentioned here. Sururin is the plural of sarir, a couch, in the pattern of jadid and judad, say at-Tabari and al-Qurtubi. Al-Qurtubi notes the view that it comes from surur, joy, and calls the first more apparent. Ikhwanan is a hal, describing their state, say al-Baghawi and al-Qurtubi, and al-Qurtubi lists four words it could attach to.",
            "bn": "ইবন কাসীর এ শব্দ নিয়ে নবী ﷺ-এর দিকে সম্বন্ধিত একটি বর্ণনার উল্লেখ করেন। তিনি তা আনেন ইবন আবী হাতিমের সূত্রে, কোনো মান নির্ণয় না করে। এখানে শুধু তার উল্লেখটুকু থাকল। তাবারী ও কুরতুবী বলেন, সুরুর শব্দটি সারীর, অর্থাৎ আসনের বহুবচন, জাদীদ থেকে জুদুদের মতো। কুরতুবী আরেকটি মতও জানান: শব্দটি এসেছে সুরূর, অর্থাৎ আনন্দ থেকে। তবে তাঁর মতে প্রথমটিই বেশি স্পষ্ট। বাগাভী ও কুরতুবী বলেন, ইখওয়ানান শব্দটি হাল, অর্থাৎ তাদের অবস্থার বর্ণনা। এটি কার অবস্থা বর্ণনা করছে, কুরতুবী তার চারটি সম্ভাবনা গোনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Grudges Nursed and Unchosen",
          "bn": "পুষে রাখা ক্ষোভ, অনিচ্ছার অস্বস্তি"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises a hadith about grudges and the Garden without naming a collection; it is not confirmed here and is only mentioned. Its own distinction is worth keeping. The grudge it condemns is rooted in worldly aims, held by choice and on purpose, and keeps watching for a chance to hurt the other person or cause him loss. Being ill at ease with someone by temperament, beyond one's control, is not that, and neither is a dislike resting on a ground the Shari'a recognises.",
            "bn": "মাআরিফুল কুরআন ক্ষোভ ও জান্নাত নিয়ে একটি হাদীসের কথা তোলে, কোনো সংকলনের নাম না বলে। এখানে তা যাচাই করা যায়নি, তাই শুধু উল্লেখ থাকল। তবে এর নিজের করা পার্থক্যটা মনে রাখার মতো। যে ক্ষোভ নিন্দনীয়, তার শিকড় দুনিয়াবি স্বার্থে। মানুষ তা জেনেবুঝে, নিজের ইচ্ছায় পুষে রাখে, আর প্রতিপক্ষকে কষ্ট দেওয়ার বা ক্ষতি করার সুযোগ খুঁজতে থাকে। স্বভাবগত কারণে কারও সঙ্গ অস্বস্তিকর লাগা, যা মানুষের নিয়ন্ত্রণের বাইরে, তা এর মধ্যে পড়ে না। শরীয়তসম্মত কোনো কারণে কারও প্রতি অপছন্দও এর মধ্যে পড়ে না।"
          },
          {
            "en": "Ma'arif then says that it is these latter kinds, the unchosen unease and the dislike with a lawful ground, that the verse describes being removed, and that 'Ali's hope about Talhah and az-Zubayr concerned exactly this. On that reading, even the unease that remains after an honest difference has no place in the Garden. These reports license no verdict on any of the people they name, and nothing against anyone living; they record what a Companion hoped for, and what the verse promises the people it describes.",
            "bn": "মাআরিফুল কুরআন এরপর বলে, আয়াতে যে বিদ্বেষ সরিয়ে নেওয়ার কথা, তা এই পরের দুই ধরনের: অনিচ্ছার অস্বস্তি আর শরীয়তসম্মত কারণে অপছন্দ। আর তালহা ও যুবাইর (রাঃ) নিয়ে আলী (রাঃ)-এর আশাও ছিল ঠিক এ নিয়েই। এ ব্যাখ্যা মানলে, সৎ মতভেদের পরে যে অস্বস্তিটুকু থেকে যায়, জান্নাতে তারও জায়গা নেই। এসব বর্ণনা যাদের নাম নেয়, তাদের কারও ব্যাপারে কোনো রায় দেওয়ার অনুমতি দেয় না। আজকের কোনো মানুষের বিরুদ্ধেও কিছু বলার অনুমতি দেয় না। এগুলো শুধু জানায় একজন সাহাবি কী আশা করেছিলেন, আর আয়াতটি তার বর্ণিত লোকদের কী প্রতিশ্রুতি দেয়।"
          },
          {
            "en": "For the reader, the order in Abu Sa'id's hadith matters most. Wrongs are settled first, then hearts are cleaned, then the door opens. Much of what is settled there could be settled here: a debt repaid, an apology made, a du'a for someone it is hard to pray for. The verse promises that Allah will take out what remains. It gives no reason to carry rancour to the bridge when it could be put down on the road.",
            "bn": "পাঠকের জন্য আবু সাঈদ (রাঃ)-এর হাদীসের ক্রমটাই সবচেয়ে জরুরি। আগে জুলুমের মীমাংসা, তারপর অন্তর পরিষ্কার, তারপর দরজা খোলে। সেখানে যা মেটানো হবে, তার অনেকটাই এখানে মেটানো যায়: একটা ঋণ শোধ করা, একবার ক্ষমা চেয়ে নেওয়া, এমন কারও জন্য দোয়া করা যার জন্য দোয়া করা কঠিন লাগে। আয়াতটি প্রতিশ্রুতি দেয়, যা বাকি থাকবে আল্লাহ তা বের করে নেবেন। তবু পথেই যে বোঝা নামিয়ে রাখা যায়, তা পুল পর্যন্ত বয়ে নেওয়ার কোনো কারণ আয়াতটি দেয় না।"
          }
        ]
      }
    ]
  },
  "15:49": {
    "sections": [
      {
        "h": {
          "en": "After the Gardens, the Names",
          "bn": "জান্নাতের বর্ণনার পর দুটি নাম"
        },
        "p": [
          {
            "en": "15:49 opens a fresh turn in the surah. The verses just before it, 15:45 to 15:48, describe the righteous in gardens and springs, told to enter in peace and safety, their breasts cleared of rancour, brothers on couches facing one another, untouched by fatigue and never to be put out. Ibn Kathir's abridged English gives the order of the passage: since Allah had mentioned the condition of the people of the Fire, He followed it with the people of the Garden. Then come the two verses read here, which form one sentence.",
            "bn": "১৫:৪৯ আয়াতে সূরাটি নতুন দিকে মোড় নেয়। ঠিক আগের আয়াতগুলো, ১৫:৪৫ থেকে ১৫:৪৮, মুত্তাকীদের ছবি আঁকে। তারা থাকবে বাগান আর ঝরনার মাঝে। তাদের বলা হবে শান্তি ও নিরাপত্তার সাথে ঢুকে পড়তে। তাদের বুক থেকে বিদ্বেষ তুলে নেওয়া হবে, ভাই ভাই হয়ে তারা মুখোমুখি আসনে বসবে, কোনো ক্লান্তি তাদের ছোঁবে না, আর সেখান থেকে কখনো বের করা হবে না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এই ক্রমটা ধরিয়ে দেয়: জাহান্নামীদের অবস্থা বলার পর আল্লাহ জান্নাতীদের কথা আনলেন। তারপর আসে এখানে আলোচিত দুটি আয়াত, যা আসলে একটাই বাক্য।"
          },
          {
            "en": "As-Sa'di explains what the turn does. Allah had just mentioned, from among the things He has made, those that stir longing and dread, namely the Garden and the Fire. Now He mentions what stirs the same two from His own attributes. In this reading the surah moves from what He made to the One who made it. The gates of 15:44 and the springs of 15:45 are places. This sentence is built around a speaker instead: My servants, I am, My punishment.",
            "bn": "এই মোড়ের কাজটা কী, সা'দী তা বুঝিয়ে বলেন। আল্লাহ এইমাত্র তাঁর সৃষ্ট জিনিসের মধ্যে সেই দুটির কথা বলেছেন, যা মনে আগ্রহ আর ভয় জাগায়: জান্নাত ও জাহান্নাম। এবার তিনি বলছেন নিজের গুণের কথা, যা ঠিক ওই দুটি অনুভূতিই জাগায়। এভাবে পড়লে সূরা সৃষ্টির বর্ণনা থেকে সরে আসে স্রষ্টার দিকে। ১৫:৪৪ আয়াতের দরজা আর ১৫:৪৫ আয়াতের ঝরনা, এগুলো জায়গার বিবরণ। এই বাক্যের কেন্দ্রে বরং একজন বক্তা: আমার বান্দারা, আমিই, আমার শাস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Inform, Not Say",
          "bn": "শুধু বলা নয়, খবর পৌঁছানো"
        },
        "p": [
          {
            "en": "The sentence begins with a command: nabbi' 'ibadi, inform My servants. At-Tabari names the one addressed. Allah, exalted be His mention, is saying to His Prophet Muhammad ﷺ: tell My servants, O Muhammad. The Muyassar keeps the same address: inform, O Messenger, My servants. The message reaches them through the Messenger ﷺ, and the word that names them, 'ibadi, carries Allah's own possessive before anything at all is said about what they have done.",
            "bn": "বাক্যটি শুরু হয় একটি আদেশ দিয়ে: নাব্বি' ইবাদী, আমার বান্দাদের জানিয়ে দাও। কাকে বলা হচ্ছে, তাবারী তা স্পষ্ট করেন। আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, আমার বান্দাদের জানিয়ে দাও। মুয়াসসারও একই সম্বোধন রাখে: হে রাসূল, আমার বান্দাদের জানিয়ে দিন। কথাটা তাদের কাছে পৌঁছায় রাসূল ﷺ-এর মাধ্যমে। আর যে শব্দে তাদের পরিচয়, সেই ইবাদী শব্দেই লেগে আছে আল্লাহর নিজের 'আমার'। তারা কী করেছে, সে প্রসঙ্গ ওঠার আগেই তারা তাঁর বান্দা।"
          },
          {
            "en": "As-Sa'di dwells on the verb itself. Nabbi'hum, he writes, means inform them with news that is firm and backed by proofs. That gloss shapes how the sentence is meant to land. What follows is not offered as a guess about Allah, or as a mood a servant may hope to find Him in. It is handed over as settled information, to be received and passed on as such.",
            "bn": "সা'দী থামেন ক্রিয়াপদটির উপর। তাঁর ব্যাখ্যায় নাব্বি'হুম মানে তাদের এমন খবর দাও যা পাকা এবং দলিল দিয়ে মজবুত। এই ব্যাখ্যা বুঝিয়ে দেয় বাক্যটা কীভাবে শ্রোতার কাছে পৌঁছানোর কথা। সামনে যা আসছে তা আল্লাহ সম্পর্কে কোনো অনুমান নয়। বান্দা কোনো এক দিন তাঁকে নরম মেজাজে পেয়ে যাবে, এমন আশার কথাও নয়। এ হলো নিশ্চিত খবর, যা সেভাবেই গ্রহণ করতে হবে, সেভাবেই অন্যের কাছে পৌঁছাতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Covering for Those Who Return",
          "bn": "যারা ফেরে, তাদের গুনাহ ঢেকে রাখা"
        },
        "p": [
          {
            "en": "Anni ana al-ghafuru ar-rahim: that it is I who am the Forgiving, the Merciful. At-Tabari explains both names as acts. Al-Ghafur is the One who covers their sins when they repent of them and turn back, by not exposing them for those sins and not punishing them for them. Ar-Rahim is the One merciful to them in not punishing them for those sins after they have repented. In his reading the covering and the mercy belong to a single moment, the servant's return.",
            "bn": "আন্নী আনাল গাফূরুর রাহীম: আমিই সেই ক্ষমাশীল, পরম দয়ালু। তাবারী দুটি নামকেই ব্যাখ্যা করেন কাজ হিসেবে। আল-গাফূর তিনি, যিনি বান্দার গুনাহ ঢেকে রাখেন যখন সে তা থেকে তওবা করে ফিরে আসে। সেই গুনাহর জন্য তিনি তাকে লোকের সামনে লাঞ্ছিত করেন না, শাস্তিও দেন না। আর আর-রাহীম তিনি, যিনি দয়া করে তওবার পর সেই গুনাহর জন্য তাকে আর শাস্তি দেন না। তাবারীর পাঠে ঢেকে রাখা আর দয়া, দুটোই জড়িয়ে আছে একটি মুহূর্তের সাথে: বান্দার ফিরে আসা।"
          },
          {
            "en": "Al-Baghawi brings Ibn 'Abbas (RA) on the same words: meaning, for whoever of them repents. The Muyassar says the same in its own phrasing: the Forgiving to the believers who repent, the Merciful to them. Three readings, then, from three different books, and all of them tie the forgiveness of this verse to turning back. None of them makes the announcement wait on a clean record. The condition they name is return, which is open to every servant the verse addresses.",
            "bn": "বাগাভী একই শব্দের ব্যাখ্যায় ইবন আব্বাস (রাঃ)-এর কথা আনেন: অর্থাৎ তাদের মধ্যে যে তওবা করে, তার জন্য। মুয়াসসার নিজের ভাষায় একই কথা বলে: তওবাকারী মুমিনদের জন্য তিনি ক্ষমাশীল, তাদের প্রতি দয়ালু। তিনটি ভিন্ন গ্রন্থের তিনটি ব্যাখ্যা, আর তিনটিই এ আয়াতের মাগফিরাতকে বেঁধে দেয় ফিরে আসার সাথে। কেউই বলেন না যে এই খবরের জন্য আগে আমলনামা পরিষ্কার হতে হবে। তাঁরা যে শর্তের কথা বলেন, তা হলো ফেরা। আর আয়াত যে বান্দাদের ডাকছে, তাদের প্রত্যেকের জন্য সে পথ খোলা।"
          },
          {
            "en": "As-Sa'di adds what the knowledge is for. When the servants come to know the fullness of His mercy and His forgiveness, he writes, they strive in the means that bring them to His mercy, leave their sins and repent of them, so as to attain His forgiveness. In his reading, learning that Allah is al-Ghafur is a reason to repent now, and the next verse will make sure it is never taken as a reason to wait.",
            "bn": "এই জানার উদ্দেশ্য কী, সা'দী তা যোগ করেন। তাঁর কথায়, বান্দারা যখন তাঁর রহমত ও মাগফিরাতের পূর্ণতা জানতে পারে, তখন তারা সেই উপায়গুলোর পেছনে ছোটে যা তাঁর রহমতের কাছে পৌঁছে দেয়। তারা গুনাহ ছেড়ে দেয়, তা থেকে তওবা করে, যাতে তাঁর মাগফিরাত পায়। সা'দীর পাঠে আল্লাহ গাফূর, এ কথা জানা মানে এখনই তওবা করার কারণ পাওয়া। আর পরের আয়াত নিশ্চিত করে যে কেউ যেন একে অপেক্ষা করার অজুহাত বানিয়ে না ফেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "My Punishment, the Painful One",
          "bn": "আমার শাস্তি, সেই যন্ত্রণাদায়ক শাস্তি"
        },
        "p": [
          {
            "en": "The sentence does not end at 15:49. Wa-anna 'adhabi huwa al-'adhabu al-alim: and that My punishment, it is the painful punishment. At-Tabari reads it as part of the same errand: and tell them also that My punishment, for whoever persists in disobeying Me, stays in it and does not repent of it, is the aching punishment that no other punishment resembles. Then he says what the clause is for. It is a warning from Allah to His creation against pressing on into disobedience, and a command to them to turn back and repent.",
            "bn": "বাক্যটি ১৫:৪৯ আয়াতে শেষ হয় না। ওয়া আন্না আযাবী হুয়াল আযাবুল আলীম: আর আমার শাস্তি, সেটাই যন্ত্রণাদায়ক শাস্তি। তাবারী একে একই দায়িত্বের অংশ হিসেবে পড়েন: তাদের এ কথাও জানিয়ে দাও যে, যে আমার নাফরমানিতে অটল থাকে, তাতেই লেগে থাকে আর তওবা করে না, তার জন্য আমার শাস্তি এমন কষ্টদায়ক যে অন্য কোনো শাস্তি তার মতো নয়। তারপর তিনি বলেন অংশটুকুর উদ্দেশ্য কী। এ হলো সৃষ্টির প্রতি আল্লাহর সতর্কবাণী, যেন তারা নাফরমানির দিকে এগিয়ে না যায়। সাথে আছে ফিরে আসা ও তওবা করার আদেশ।"
          },
          {
            "en": "The Muyassar draws the line in the same place: the painful, aching punishment is for those who do not repent. Set beside their readings of 15:49, the two verses divide along a single question. At-Tabari and the Muyassar both place the forgiveness with those who return and the punishment with those who persist. The warning answers the same question, whether the servant turns back, from the other side.",
            "bn": "মুয়াসসারও সীমারেখা টানে একই জায়গায়: কষ্টদায়ক, যন্ত্রণাময় শাস্তি তাদের জন্য, যারা তওবা করে না। ১৫:৪৯ আয়াতের ব্যাখ্যার পাশে রাখলে দেখা যায়, দুই আয়াত ভাগ হয়েছে একটিমাত্র প্রশ্নে। তাবারী ও মুয়াসসার দুজনেই মাগফিরাত রাখেন যারা ফেরে তাদের জন্য, আর শাস্তি রাখেন যারা অটল থাকে তাদের জন্য। সতর্কবাণীটা সেই একই প্রশ্নের জবাব দেয়, বান্দা ফিরছে কি না, শুধু অন্য দিক থেকে।"
          },
          {
            "en": "As-Sa'di gives the clause its own work. Even with all this, he says, hope must not stretch so far that it reaches a sense of safety and presumption, so inform them that My punishment is the painful punishment. In reality there is no punishment but Allah's, whose measure cannot be estimated and whose depth cannot be reached. He cites 89:25 and 89:26: none punishes as He punishes, and none binds as He binds. Knowing that, he says, they take care and keep away from every cause of punishment.",
            "bn": "সা'দী এই অংশকে আলাদা দায়িত্ব দেন। তিনি বলেন, এত কিছুর পরও আশা যেন এতদূর গড়িয়ে না যায় যে মানুষ নিজেকে নিরাপদ ভাবতে শুরু করে, নিশ্চিন্ত আর আত্মতুষ্ট হয়ে পড়ে। তাই তাদের জানাও, আমার শাস্তিই যন্ত্রণাদায়ক শাস্তি। সত্যিকারের শাস্তি বলতে আল্লাহর শাস্তিই, যার পরিমাণ আন্দাজ করা যায় না, যার গভীরতার তল পাওয়া যায় না। তিনি ৮৯:২৫ ও ৮৯:২৬ আয়াত উদ্ধৃত করেন: তাঁর মতো শাস্তি কেউ দেবে না, তাঁর মতো বাঁধনেও কেউ বাঁধবে না। সা'দী বলেন, এ কথা জানলে বান্দারা সাবধান হয় এবং শাস্তি ডেকে আনে এমন সবকিছু থেকে দূরে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Half Is Spoken First",
          "bn": "কোন অংশ আগে বলা হলো"
        },
        "p": [
          {
            "en": "Forgiveness and mercy come first, the punishment after. None of the commentaries fetched for these two verses stops to explain that order as such. What they give instead is how the pair works. Ibn Kathir paraphrases both verses as a single statement: tell My servants, O Muhammad, that I am the Possessor of mercy and the Possessor of painful punishment. He adds that a parallel verse has already come, and that the pair points to the two stations of hope and fear.",
            "bn": "মাগফিরাত আর রহমত আগে, শাস্তি পরে। এ দুই আয়াতের যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটিই এই ক্রমের কারণ আলাদা করে ব্যাখ্যা করে না। বরং তারা দেখায়, জোড়াটা কাজ করে কীভাবে। ইবন কাসীর দুই আয়াতকে এক কথায় বলেন: হে মুহাম্মাদ, আমার বান্দাদের জানাও যে আমি রহমতের মালিক, আবার যন্ত্রণাদায়ক শাস্তিরও মালিক। তিনি যোগ করেন, এমন আয়াত আগেও এসেছে, আর এই জোড়া ইঙ্গিত দেয় দুটি অবস্থানের দিকে: আশা আর ভয়।"
          },
          {
            "en": "As-Sa'di's two steps run in the same direction as the verses: first the knowledge that sends a servant to repentance, then, with this, the check that keeps hope from becoming safety. 15:49 gives two names of Allah after I am: the Forgiving, the Merciful. 15:50 does not say I am the Punisher. It says My punishment, it is the painful punishment. None of the commentators fetched here builds anything on that difference, and this article draws nothing more from it than the words themselves show.",
            "bn": "সা'দীর দুই ধাপও চলে আয়াতের ক্রম ধরে। আগে সেই জ্ঞান, যা বান্দাকে তওবার দিকে পাঠায়। তারপর, এর সাথে, সেই লাগাম যা আশাকে নিশ্চিন্ততায় গড়াতে দেয় না। ১৫:৪৯ আয়াতে 'আমিই' বলার পর আল্লাহর দুটি নাম আসে: গাফূর, রাহীম। ১৫:৫০ আয়াত কিন্তু বলে না যে আমিই শাস্তিদাতা। বলে, আমার শাস্তি, সেটাই যন্ত্রণাদায়ক শাস্তি। এখানে দেখা কোনো তাফসীরকার এই পার্থক্যের উপর কিছু দাঁড় করাননি। এই লেখাও শব্দগুলো যা দেখায়, তার বেশি কিছু এ থেকে টানছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Laughter Near the Banu Shayba Door",
          "bn": "বনু শাইবার দরজার কাছে হাসি"
        },
        "p": [
          {
            "en": "Ibn Kathir records what has been mentioned as the occasion of revelation. Musa ibn 'Ubayda narrates from Mus'ab ibn Thabit that the Messenger of Allah ﷺ passed by some of his Companions who were laughing, and said: Remember the Garden, and remember the Fire. Then the verse came down. Ibn Kathir adds that Ibn Abi Hatim narrated it and that it is mursal, a report with no Companion named in its chain.",
            "bn": "আয়াত নাযিলের উপলক্ষ হিসেবে যা বলা হয়েছে, ইবন কাসীর তা উল্লেখ করেন। মূসা ইবন উবায়দা বর্ণনা করেন মুসআব ইবন সাবিত থেকে: রাসূলুল্লাহ ﷺ তাঁর কয়েকজন সাহাবীর পাশ দিয়ে যাচ্ছিলেন, তাঁরা তখন হাসছিলেন। তিনি বললেন, জান্নাতকে স্মরণ করো, জাহান্নামকে স্মরণ করো। তখন আয়াতটি নাযিল হয়। ইবন কাসীর জানান, এটি ইবন আবী হাতিম বর্ণনা করেছেন, আর বর্ণনাটি মুরসাল, অর্থাৎ এর সনদে কোনো সাহাবীর নাম নেই।"
          },
          {
            "en": "Ibn Kathir then gives a fuller scene from Ibn Jarir, and at-Tabari's own text under 15:50 carries it, through Ibn al-Mubarak and Mus'ab ibn Thabit, from a man among the Companions. The Messenger ﷺ came upon them from the door through which Banu Shayba enter and said: Do I not see you laughing? He turned away, and after going some way came back to them walking backwards and said: When I went out, Jibril (AS) came and said, O Muhammad, Allah says: why do you make My servants despair? Inform My servants, and the two verses follow.",
            "bn": "এরপর ইবন কাসীর ইবন জারীর থেকে আরও বিস্তারিত একটি দৃশ্য আনেন। তাবারীর নিজের তাফসীরেও ১৫:৫০ আয়াতের নিচে এটি আছে, ইবনুল মুবারক ও মুসআব ইবন সাবিতের সূত্রে, এক সাহাবী থেকে। তিনি বলেন, বনু শাইবা যে দরজা দিয়ে ঢোকে, সেখান দিয়ে রাসূলুল্লাহ ﷺ আমাদের সামনে এলেন এবং বললেন, আমি কি তোমাদের হাসতে দেখছি না? তারপর তিনি ফিরে গেলেন। কিছুদূর গিয়ে পেছন দিকে হেঁটে আবার আমাদের কাছে ফিরে এসে বললেন: আমি বের হতেই জিবরীল (আঃ) এসে বললেন, হে মুহাম্মাদ, আল্লাহ বলছেন, আমার বান্দাদের নিরাশ করছ কেন? তারপর আসে, আমার বান্দাদের জানিয়ে দাও, আর সাথে দুই আয়াত।"
          },
          {
            "en": "Al-Qurtubi has the scene twice. A hadith mentioned by al-Mawardi and al-Mahdawi has the Prophet ﷺ come out to the Companions while they were laughing and say: Do you laugh while the Garden and the Fire are before you? It weighed on them, and the verse came down. Ath-Tha'labi's wording, from Ibn 'Umar (RA), is the Banu Shayba scene, and in it Jibril's question reads: why do you make My servants despair of My mercy? Al-Baghawi introduces the report with it is narrated, and has only the Fire before them.",
            "bn": "কুরতুবী দৃশ্যটি দুবার আনেন। মাওয়ারদী ও মাহদাবীর উল্লেখ করা এক হাদীসে আছে, নবী ﷺ সাহাবীদের কাছে বেরিয়ে এলেন, তাঁরা তখন হাসছিলেন। তিনি বললেন, তোমরা হাসছ, অথচ জান্নাত আর জাহান্নাম তোমাদের সামনে? কথাটা তাঁদের মনে খুব ভারী লাগল, তখন আয়াতটি নাযিল হলো। সা'লাবীর বর্ণনা ইবন উমর (রাঃ) থেকে, সেটি বনু শাইবার দরজার দৃশ্য। সেখানে জিবরীলের প্রশ্ন: আমার বান্দাদের আমার রহমত থেকে নিরাশ করছ কেন? বাগাভী বর্ণনাটি শুরু করেন 'বর্ণিত আছে' বলে, আর তাঁর বর্ণনায় সামনে শুধু জাহান্নামের কথা।"
          },
          {
            "en": "Only one grading appears in these texts: Ibn Kathir's mursal, on the first report. None of these books grades the other reports, and this article adds no grade of its own. Read as they give them, the tellings lean differently. In the first, the verses arrive as a reminder of both the Garden and the Fire. In the second, they arrive as the answer to a question about despair, and they still bring the warning of 15:50 with them in the same breath.",
            "bn": "এসব গ্রন্থে মান নিয়ে মন্তব্য পাওয়া যায় একটিই: প্রথম বর্ণনাটিকে ইবন কাসীর মুরসাল বলেছেন। বাকি বর্ণনাগুলোর মান এই গ্রন্থগুলোর কোনোটিই উল্লেখ করেনি, আর এই লেখাও নিজের পক্ষ থেকে কোনো মান জুড়ছে না। তারা যেভাবে দিয়েছেন সেভাবে পড়লে বর্ণনাগুলোর ঝোঁক আলাদা। প্রথমটিতে আয়াত দুটি আসে জান্নাত ও জাহান্নাম দুটোরই স্মরণ হয়ে। দ্বিতীয়টিতে আসে নিরাশা নিয়ে করা এক প্রশ্নের জবাব হয়ে। তবু সেখানেও ১৫:৫০ আয়াতের সতর্কবাণী একই নিঃশ্বাসে সাথে চলে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sayings That Pair Them",
          "bn": "দুটি হাদীস, একই জোড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets beside the verses a saying of the Prophet ﷺ which, he notes, Muslim narrated from Abu Hurayrah (RA), and calls the verses its counterpart. In Muslim's own wording (2755): If the believer knew what punishment is with Allah, no one would hope for His Garden; and if the disbeliever knew what mercy is with Allah, no one would despair of His Garden. Muslim includes it in his Sahih. Al-Qurtubi gives it as a parallel, not as an occasion, and his quotation ends of His mercy where Muslim's text reads of His Garden.",
            "bn": "কুরতুবী আয়াত দুটির পাশে রাখেন নবী ﷺ-এর একটি বাণী। তিনি জানান, মুসলিম এটি আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন, আর আয়াত দুটিকে বলেন এর সমতুল্য। মুসলিমের নিজের শব্দে (২৭৫৫): মুমিন যদি জানত আল্লাহর কাছে কী শাস্তি আছে, তবে কেউ তাঁর জান্নাতের আশা করত না। আর কাফির যদি জানত আল্লাহর কাছে কী রহমত আছে, তবে কেউ তাঁর জান্নাত থেকে নিরাশ হতো না। মুসলিম এটি তাঁর সহীহ গ্রন্থে এনেছেন। কুরতুবী একে এনেছেন সমান্তরাল কথা হিসেবে, নাযিলের উপলক্ষ হিসেবে নয়। তাঁর উদ্ধৃতির শেষে আছে 'তাঁর রহমত থেকে', আর মুসলিমের পাঠে 'তাঁর জান্নাত থেকে'।"
          },
          {
            "en": "Al-Baghawi, under 15:50, brings through his own chain to al-Bukhari a report of Abu Hurayrah (RA), Bukhari 6469: Allah created mercy, on the day He created it, as a hundred mercies. He kept ninety-nine with Himself and sent one among all His creation. If the disbeliever knew all the mercy that is with Allah, he would not despair of the Garden; and if the believer knew all the punishment that is with Allah, he would not feel safe from the Fire. Al-Bukhari includes it in his Sahih, and it too is not tied to the verse as an occasion.",
            "bn": "বাগাভী ১৫:৫০ আয়াতের নিচে নিজের সনদে বুখারী পর্যন্ত পৌঁছে আবু হুরায়রা (রাঃ)-এর একটি বর্ণনা আনেন, যা বুখারীর ৬৪৬৯ নম্বরে আছে: আল্লাহ যেদিন রহমত সৃষ্টি করলেন, সেদিন তাকে করলেন একশ রহমত। নিরানব্বইটি তিনি নিজের কাছে রেখে দিলেন, আর একটি পাঠালেন তাঁর সমস্ত সৃষ্টির মাঝে। কাফির যদি আল্লাহর কাছে থাকা সব রহমতের কথা জানত, তবে জান্নাত থেকে নিরাশ হতো না। আর মুমিন যদি আল্লাহর কাছে থাকা সব শাস্তির কথা জানত, তবে জাহান্নাম থেকে নিজেকে নিরাপদ ভাবত না। বুখারী এটি তাঁর সহীহ গ্রন্থে এনেছেন। এটিও আয়াতের নাযিলের উপলক্ষ হিসেবে বর্ণিত নয়।"
          },
          {
            "en": "Both sayings end as 15:49 and 15:50 end, with mercy and punishment held together. Two neighbours already carry related reports, which are not repeated here: 7:156 the hundred mercies in Muslim's wording (2753), and 6:54 My mercy prevails over My anger (Bukhari 3194). What the narration under 15:50 adds is its closing pair: knowledge of the mercy keeps the disbeliever from despair, and knowledge of the punishment keeps the believer from feeling safe.",
            "bn": "১৫:৪৯ ও ১৫:৫০ যেভাবে শেষ হয়, দুটি হাদীসও সেভাবে শেষ হয়: রহমত আর শাস্তি পাশাপাশি। কাছাকাছি দুটি আয়াতে সম্পর্কিত বর্ণনা আগেই এসেছে, তাই এখানে আর আনা হলো না। ৭:১৫৬ আয়াতে আছে একশ রহমতের হাদীস, মুসলিমের শব্দে (২৭৫৩)। ৬:৫৪ আয়াতে আছে, আমার রহমত আমার ক্রোধের উপর প্রবল (বুখারী ৩১৯৪)। ১৫:৫০ আয়াতের নিচের বর্ণনাটি নতুন যা দেয়, তা এর শেষের জোড়া কথা: রহমতের জ্ঞান কাফিরকে নিরাশ হতে দেয় না, আর শাস্তির জ্ঞান মুমিনকে নিশ্চিন্ত হতে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Places to Look",
          "bn": "দুই দিকে তাকানো"
        },
        "p": [
          {
            "en": "Ibn Kathir's English states the lesson plainly: a person must always be in a state between hope for Allah's mercy and fear of His punishment. The servant's heart, as-Sa'di says, should always be between fear and hope, longing and dread. When he looks at his Lord's mercy, forgiveness, generosity and kindness, that gives rise to hope and longing. When he looks at his own sins and his shortfall in his Lord's rights, that gives rise to fear, dread, and giving the sins up.",
            "bn": "ইবন কাসীরের ইংরেজি তাফসীর শিক্ষাটা সোজা কথায় বলে: মানুষকে সবসময় থাকতে হবে আল্লাহর রহমতের আশা আর তাঁর শাস্তির ভয়ের মাঝখানে। সা'দী বলেন, বান্দার অন্তর সবসময় থাকা উচিত ভয় আর আশা, আগ্রহ আর আতঙ্কের মাঝে। সে যখন তাকায় তার রবের রহমত, মাগফিরাত, দানশীলতা ও অনুগ্রহের দিকে, তখন তার মনে জন্ম নেয় আশা আর আগ্রহ। আর যখন তাকায় নিজের গুনাহ এবং রবের হক আদায়ে নিজের ঘাটতির দিকে, তখন জন্ম নেয় ভয়, আতঙ্ক, আর গুনাহ ছেড়ে দেওয়ার তাগিদ।"
          },
          {
            "en": "Al-Qurtubi turns it into a practice. This is how a person should remind himself and others, making them fear and making them hope, with fear stronger in health than in sickness. Qunut, despair, he calls giving up; raja', hope, set against it as the other extreme, he calls neglect; and the best of affairs is the middle. The verses tell servants about their own standing before Allah. They license no one to pronounce either half over another person. Then 15:51 repeats the command, inform them, for the guests of Ibrahim (AS).",
            "bn": "কুরতুবী একে বানিয়ে দেন নিয়মিত অভ্যাস। মানুষের উচিত নিজেকে ও অন্যকে এভাবেই মনে করিয়ে দেওয়া: ভয়ও দেখানো, আশাও জাগানো। আর সুস্থ অবস্থায় ভয় থাকবে অসুস্থ অবস্থার চেয়ে বেশি প্রবল। তিনি বলেন, কুনূত বা নিরাশা মানে হাল ছেড়ে দেওয়া। নিরাশার উল্টো প্রান্তে রাখা রাজা বা আশাকে তিনি বলেন অবহেলা। আর সব বিষয়ে উত্তম হলো মাঝামাঝি পথ। আয়াত দুটি বান্দাদের জানায় আল্লাহর সামনে তাদের নিজেদের অবস্থা। অন্য কারও উপর এর কোনো অংশ রায় হিসেবে চাপিয়ে দেওয়ার অনুমতি এরা কাউকে দেয় না। তারপর ১৫:৫১ আয়াত একই আদেশ আবার দেয়, তাদের জানিয়ে দাও, এবার ইবরাহীম (আঃ)-এর মেহমানদের কথা।"
          }
        ]
      }
    ]
  },
  "15:51": {
    "sections": [
      {
        "h": {
          "en": "Inform Them, a Second Time",
          "bn": "দ্বিতীয়বার জানানোর হুকুম"
        },
        "p": [
          {
            "en": "The verse is four Arabic words: wa-nabbi'hum 'an dayfi Ibrahim, and inform them about the guests of Ibrahim. It uses the same verb as 15:49, where Allah said nabbi' 'ibadi, inform My servants that I am the Forgiving, the Merciful, and went on in 15:50 to say that His punishment is the painful punishment. The article on 15:49 reads those two verses closely and is not repeated here. In this verse the waw, and, joins a second command to the first. After the names comes a story.",
            "bn": "আয়াতটি আরবিতে চারটি শব্দের: ওয়া নাব্বি'হুম 'আন দাইফি ইবরাহীম, আর তাদেরকে ইবরাহীমের মেহমানদের কথা জানাও। ক্রিয়াটি ১৫:৪৯ আয়াতেরই। সেখানে আল্লাহ বলেছিলেন নাব্বি' 'ইবাদী, আমার বান্দাদের জানিয়ে দাও যে আমি ক্ষমাশীল, দয়ালু। ১৫:৫০ আয়াতে তার সঙ্গে যোগ হয়েছিল, তাঁর শাস্তিই যন্ত্রণাদায়ক শাস্তি। ওই দুই আয়াতের বিস্তারিত পাঠ ১৫:৪৯-এর প্রবন্ধে আছে, এখানে আর ফিরিয়ে বলা হচ্ছে না। এ আয়াতের শুরুর ওয়াও, অর্থাৎ 'আর', প্রথম হুকুমের সঙ্গে দ্বিতীয় হুকুমটি জুড়ে দেয়। নামগুলোর পরে আসে একটি কাহিনি।"
          },
          {
            "en": "The preposition 'an, about, points at something the verse does not spell out, and the commentators fill it in. Ibn Kathir adds one word: tell them, O Muhammad, about the qissa, the story, of the guests of Ibrahim. Al-Baghawi keeps to the persons: 'an adyafihi, about his guests. As-Sa'di calls it that wondrous story. The verse itself names no event, no visit, no meal and no news. It names only the guests, and everything the following verses tell is gathered under that single word.",
            "bn": "'আন অব্যয়টির অর্থ 'সম্পর্কে'। কোন বিষয়ের দিকে এটি ইশারা করছে, আয়াত তা খুলে বলে না, তাফসীরকারেরা বলে দেন। ইবন কাসীর একটি শব্দ যোগ করেন: হে মুহাম্মাদ, তাদেরকে ইবরাহীমের মেহমানদের কিসসা, অর্থাৎ ঘটনা, জানাও। বাগাভী মানুষগুলোর কথাতেই থাকেন: 'আন আদইয়াফিহী, তাঁর অতিথিদের সম্পর্কে। সা'দী একে বলেন সেই বিস্ময়কর কাহিনি। আয়াত নিজে কোনো ঘটনার নাম নেয় না। আগমন, খাবার, সুসংবাদ, কিছুই না। নাম নেয় শুধু মেহমানদের। পরের আয়াতগুলো যা কিছু বলে, সবই এই এক শব্দের নিচে এসে জড়ো হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Them, or My Servants",
          "bn": "তারা, নাকি আমার বান্দারা"
        },
        "p": [
          {
            "en": "The verb is addressed to one person and its object is a plural pronoun, hum, them. The commentators agree on the one addressed. As-Sa'di opens with the words: Allah says to His Prophet Muhammad ﷺ. Ibn Kathir has inform them, O Muhammad, and the Muyassar inform them, O Messenger. At-Tabari goes a step further and names the hearers. Allah, exalted be His mention, says to His Prophet Muhammad ﷺ: and inform My servants, O Muhammad, about the guests of Ibrahim. In his gloss, them is 'ibadi, the servants of 15:49.",
            "bn": "ক্রিয়াটির সম্বোধন একজনকে, আর তার কর্ম বহুবচনের সর্বনাম হুম, তাদেরকে। কাকে সম্বোধন করা হচ্ছে, এ ব্যাপারে তাফসীরকারেরা একমত। সা'দী শুরুই করেন এ কথায়: আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন। ইবন কাসীরের ভাষায়, হে মুহাম্মাদ, তাদেরকে জানাও। মুয়াসসারে আছে, হে রাসূল, তাদেরকে জানাও। তাবারী আরেক ধাপ এগিয়ে শ্রোতাদের নামও বলে দেন। তাঁর ভাষ্যে আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: হে মুহাম্মাদ, আমার বান্দাদের ইবরাহীমের মেহমানদের কথা জানাও। অর্থাৎ তাঁর ব্যাখ্যায় 'তাদেরকে' মানে ১৫:৪৯ আয়াতের 'ইবাদী, আমার বান্দারা।"
          },
          {
            "en": "This is not a dispute. The others leave the pronoun as it stands, and at-Tabari spells out whom he takes it to mean. His reading has a plain consequence. The people who have just been told that their Lord forgives and that His punishment is painful are the same people who now hear about Ibrahim's guests. The story is not addressed to a new audience. It is handed to the one already listening, through the Prophet ﷺ, who is told first to state the two truths and then to tell the story.",
            "bn": "এখানে কোনো মতভেদ নেই। অন্যরা সর্বনামটি যেমন আছে তেমন রেখে দেন, আর তাবারী খুলে বলেন তিনি এতে কাদের বোঝেন। তাঁর এ পাঠের একটা সোজা ফল আছে। যাদের এইমাত্র শোনানো হলো যে তাদের রব ক্ষমা করেন আর তাঁর শাস্তি যন্ত্রণাদায়ক, ইবরাহীমের মেহমানদের কাহিনিও শুনছে ঠিক তারাই। কাহিনিটি নতুন কোনো শ্রোতার জন্য নয়। যে আগে থেকেই শুনছে, তার হাতেই তুলে দেওয়া হচ্ছে, নবী ﷺ-এর মাধ্যমে। তাঁকে প্রথমে বলা হলো দুটি সত্য জানাতে, তারপর কাহিনিটি শোনাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Singular Noun, Many Visitors",
          "bn": "এক শব্দে বহু অতিথি"
        },
        "p": [
          {
            "en": "Dayf has the shape of a singular noun, yet the visitors are more than one. The very next verse says dakhalu, they entered, and qalu, they said. Ibn Kathir explains that dayf is used for one person and for a group, like zawr, visitors, and safr, travellers. Al-Baghawi widens it: dayf is a noun that falls on one, on two and on many, on male and on female. When the Muyassar and al-Baghawi paraphrase the verse, both reach for a plural form, duyuf or adyaf, so that the reader is in no doubt.",
            "bn": "দাইফ শব্দের গঠন একবচনের, অথচ অতিথি একাধিক। ঠিক পরের আয়াতেই আছে দাখালূ, তারা প্রবেশ করল, আর কালূ, তারা বলল। ইবন কাসীর ব্যাখ্যা দেন, দাইফ শব্দটি একজনের জন্যও বলা হয়, একদলের জন্যও, যেমন যাওর, মানে দর্শনার্থী, আর সাফর, মানে মুসাফির দল। বাগাভী আরও বিস্তৃত করেন। তাঁর মতে দাইফ এমন বিশেষ্য, যা একজন, দুজন, বহুজন, পুরুষ ও নারী, সবার বেলায় খাটে। মুয়াসসার আর বাগাভী আয়াতের ব্যাখ্যা দিতে গিয়ে দুজনেই বহুবচনের রূপ নেন, দুয়ূফ বা আদইয়াফ, যাতে পাঠকের মনে কোনো সংশয় না থাকে।"
          },
          {
            "en": "The same pairing appears in the one other place that calls Ibrahim's visitors by this word. Surat adh-Dhariyat opens the account in 51:24 with hal ataka hadithu dayfi Ibrahima l-mukramin: has the story of the honoured guests of Ibrahim reached you? There the singular dayf carries a plural adjective, al-mukramin. The verse in al-Hijr does not say how many guests there were, and none of the commentators fetched for it gives a number, so this article gives none either. What the word does tell us is that the party is treated as one visit to one house.",
            "bn": "ইবরাহীমের অতিথিদের এই শব্দে ডাকা হয়েছে আর মাত্র এক জায়গায়, আর সেখানেও একই জুটি দেখা যায়। সূরা যারিয়াতে ৫১:২৪ আয়াত কাহিনি শুরু করে এভাবে: হাল আতাকা হাদীসু দাইফি ইবরাহীমাল মুকরামীন, ইবরাহীমের সম্মানিত মেহমানদের খবর কি তোমার কাছে পৌঁছেছে? সেখানে একবচনের দাইফের বিশেষণ বহুবচনের, আল-মুকরামীন। সূরা হিজরের আয়াত বলে না মেহমান কতজন ছিলেন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই সংখ্যা দেয় না, তাই এ প্রবন্ধেও কোনো সংখ্যা নেই। শব্দটি যা জানায় তা হলো, পুরো দলটা এক ঘরে এক সাক্ষাৎ হিসেবেই ধরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Named From the Host's Door",
          "bn": "মেজবানের দরজা থেকে নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains the word itself. A guest is called dayf, he says, because of his idafa to you, his attaching himself to you, and his nuzul 'alayk, his alighting with you. On that account the word does not describe who a visitor is. It describes where he has come to rest: someone who has joined himself to a household for a while and stopped there. To call these visitors dayf Ibrahim is to name them by the house they came to and by the man who took them in.",
            "bn": "কুরতুবী শব্দটির নিজেরই ব্যাখ্যা দেন। তিনি বলেন, অতিথিকে দাইফ বলা হয় দুই কারণে। এক, তার ইদাফা, অর্থাৎ সে নিজেকে আপনার সঙ্গে যুক্ত করে নেয়। দুই, তার নুযূল 'আলাইক, অর্থাৎ সে এসে আপনার কাছে ওঠে। এ ব্যাখ্যায় শব্দটি বলে না আগন্তুক কে। বলে, সে কোথায় এসে থেমেছে: এমন কেউ, যে কিছু সময়ের জন্য একটি পরিবারের সঙ্গে নিজেকে জুড়ে নিয়ে সেখানে উঠেছে। তাই দাইফু ইবরাহীম বলা মানে তাঁদের পরিচয় দেওয়া সেই ঘর দিয়ে, যেখানে তাঁরা এলেন, আর সেই মানুষ দিয়ে, যিনি তাঁদের আশ্রয় দিলেন।"
          },
          {
            "en": "Set the openings of the tellings side by side and two ways of naming appear. Surat Hud in 11:69 and al-'Ankabut in 29:31 begin with ja'at rusuluna Ibrahim, Our messengers came to Ibrahim, naming the visitors from the side of the One who sent them. Al-Hijr and adh-Dhariyat begin with dayf, naming them from the side of the one who received them. Within al-Hijr, Ibrahim (AS) addresses them as al-mursalun only at 15:57, after the news of the son, and in 15:68 Lut (AS) calls the same visitors dayfi, my guests. This comparison is ours, not a commentator's.",
            "bn": "কাহিনির বিভিন্ন বর্ণনার শুরুগুলো পাশাপাশি রাখলে নাম দেওয়ার দুটি ধরন চোখে পড়ে। সূরা হূদের ১১:৬৯ আর সূরা আনকাবূতের ২৯:৩১ আয়াত শুরু হয় জা'আত রুসুলুনা ইবরাহীম দিয়ে: আমার দূতেরা ইবরাহীমের কাছে এল। এখানে পরিচয় যিনি পাঠিয়েছেন তাঁর দিক থেকে। সূরা হিজর আর সূরা যারিয়াত শুরু করে দাইফ দিয়ে, অর্থাৎ যিনি গ্রহণ করলেন তাঁর দিক থেকে। হিজরের ভেতরেই ইবরাহীম (আঃ) তাঁদের আল-মুরসালূন বলে ডাকেন কেবল ১৫:৫৭ আয়াতে, পুত্রের সুসংবাদ পাওয়ার পর। আর ১৫:৬৮ আয়াতে লূত (আঃ) একই অতিথিদের বলেন দাইফী, আমার মেহমান। এই তুলনাটি আমাদের নিজেদের, কোনো তাফসীরকারের নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels Carrying Two Kinds of News",
          "bn": "দুই রকম খবর বয়ে আনা ফেরেশতা"
        },
        "p": [
          {
            "en": "The verse does not say who the guests were. The commentators do, in almost the same words. The Muyassar: the guests of Ibrahim from among the angels, who gave him good news of the child and of the destruction of the people of Lut. Al-Qurtubi says the same and adds that they have been mentioned before, pointing back to his commentary on Surat Hud. Al-Baghawi words the second task differently: the angels whom Allah sent to give Ibrahim good news of the child and to destroy the people of Lut. In his phrasing the destruction is their own errand, not only news they report.",
            "bn": "মেহমানরা কারা ছিলেন, আয়াত তা বলে না। তাফসীরকারেরা বলেন, প্রায় একই ভাষায়। মুয়াসসার: ইবরাহীমের মেহমানরা ছিলেন ফেরেশতা, যাঁরা তাঁকে সন্তানের সুসংবাদ দিলেন, আর জানালেন লূতের সম্প্রদায় ধ্বংস হবে। কুরতুবীও একই কথা বলেন, আর যোগ করেন যে তাঁদের কথা আগেই এসেছে। ইশারাটা সূরা হূদের তাফসীরের দিকে। বাগাভী দ্বিতীয় কাজটি বলেন একটু অন্যভাবে: সেই ফেরেশতারা, যাঁদের আল্লাহ পাঠিয়েছিলেন ইবরাহীম (আঃ)-কে সন্তানের সুসংবাদ দিতে আর লূতের সম্প্রদায়কে ধ্বংস করতে। তাঁর ভাষায় ধ্বংস করাটা তাঁদের নিজেদেরই দায়িত্ব, শুধু জানিয়ে দেওয়ার খবর নয়।"
          },
          {
            "en": "So one visit carries both halves of what 15:49 and 15:50 had just announced, mercy in a son and punishment for a town. The article on 15:53 traces how al-Hijr gives the good news first and the errand only when Ibrahim (AS) asks, and his wonder at the news belongs to 15:54. The people of Lut are described here as the text describes them, in 15:58 a people of criminals. That description belongs to them in this story. It licenses nothing against any living person or community, and no reader is made a judge of anyone by it.",
            "bn": "তাহলে একটিমাত্র সাক্ষাতে এসে গেল ১৫:৪৯ ও ১৫:৫০ আয়াত যে দুই কথা এইমাত্র ঘোষণা করেছিল, তার দুটোই: পুত্রের মধ্যে রহমত, আর এক জনপদের জন্য শাস্তি। হিজর কীভাবে আগে সুসংবাদ দেয় আর কাজের কথা বলে কেবল ইবরাহীম (আঃ) জিজ্ঞেস করার পর, তা ১৫:৫৩-এর প্রবন্ধে আছে। সুসংবাদ শুনে তাঁর বিস্ময়ের আলোচনা ১৫:৫৪ আয়াতের। লূতের সম্প্রদায়ের বর্ণনা এখানে ঠিক ততটুকু, যতটুকু পাঠে আছে: ১৫:৫৮ আয়াতে তারা এক অপরাধী সম্প্রদায়। এ বর্ণনা এই কাহিনির ভেতরে তাদেরই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না, আর এর জোরে কোনো পাঠক কারও বিচারক হয়ে যান না।"
          }
        ]
      },
      {
        "h": {
          "en": "For a Lesson and a Model",
          "bn": "শিক্ষা আর অনুসরণের জন্য বলা"
        },
        "p": [
          {
            "en": "As-Sa'di says why such a story is told at all. In your relating to them the news of the messengers and what happened to them, he writes, there is what calls for them to take 'ibra and iqtida', a lesson drawn and an example followed. He singles out one prophet: especially Ibrahim al-Khalil, whose milla Allah has commanded us to follow. The Qur'an gives that command in 16:123: then We revealed to you to follow the milla of Ibrahim, inclining to the truth. The guests' story is one window onto that milla.",
            "bn": "এমন কাহিনি কেন শোনানো হয়, সা'দী তা বলে দেন। তিনি লেখেন, তুমি যখন তাদের রাসূলদের খবর আর তাঁদের জীবনে যা ঘটেছে তা শোনাও, তাতে এমন কিছু থাকে যা তাদেরকে ইবরা আর ইকতিদা-র দিকে নিয়ে যায়: শিক্ষা নেওয়া, আর আদর্শ মেনে চলা। একজন নবীকে তিনি আলাদা করে উল্লেখ করেন: বিশেষ করে ইবরাহীম খলীল, যাঁর মিল্লাত অনুসরণের হুকুম আল্লাহ আমাদের দিয়েছেন। সেই হুকুম কুরআনে আছে ১৬:১২৩ আয়াতে: তারপর আমি তোমার প্রতি ওহী পাঠালাম যে, একনিষ্ঠ ইবরাহীমের মিল্লাত অনুসরণ করো। মেহমানদের কাহিনি সেই মিল্লাতের দিকে খোলা একটি জানালা।"
          },
          {
            "en": "He then names the guests and turns the honour around. His guests, as-Sa'di says, are the noble angels; Allah honoured Ibrahim by making them his guests. On this reading the honour is first Ibrahim's, in who came to his door. Surat adh-Dhariyat, for its part, calls the guests al-mukramin, the honoured ones, in 51:24. As-Sa'di's line on 15:51 and the adjective in 51:24 sit side by side without strain: honoured guests at the house of an honoured host. Reading the two together is ours; as-Sa'di speaks only of this verse.",
            "bn": "তারপর তিনি মেহমানদের পরিচয় দেন, আর সম্মানের দিকটা ঘুরিয়ে দেখান। সা'দী বলেন, তাঁর মেহমানরা ছিলেন সম্মানিত ফেরেশতা, আর আল্লাহ তাঁদেরকে তাঁর মেহমান বানিয়ে ইবরাহীম (আঃ)-কে সম্মানিত করেছেন। এ পাঠে সম্মান আগে ইবরাহীমের, কারণ কারা তাঁর দরজায় এলেন। অন্যদিকে সূরা যারিয়াত ৫১:২৪ আয়াতে মেহমানদেরই বলে আল-মুকরামীন, সম্মানিতরা। ১৫:৫১ আয়াতে সা'দীর কথা আর ৫১:২৪ আয়াতের বিশেষণ পাশাপাশি বসে কোনো টানাপোড়েন ছাড়াই: সম্মানিত মেজবানের ঘরে সম্মানিত মেহমান। এ দুটি কথা একসঙ্গে পড়াটা আমাদের নিজেদের। সা'দী কথা বলেছেন শুধু এ আয়াত নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Doors So None Is Missed",
          "bn": "চার দরজা, কেউ বাদ নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a short report about the host. Ibrahim (AS), he says, was given the kunya Abu d-Difan, father of guests, and his qasr, his residence, had four doors so that no one would pass him by. He gives no source or chain for it, and the article passes it on as his report and no more. Al-Qurtubi then closes his comment: what is enough on the rulings concerning guests has already been given in Surat Hud. He does not repeat those rulings under this verse, and neither does this article.",
            "bn": "কুরতুবী মেজবান সম্পর্কে ছোট একটি বর্ণনা যোগ করেন। তিনি বলেন, ইবরাহীম (আঃ)-এর কুনিয়া ছিল আবুদ দিফান, অর্থাৎ মেহমানদের পিতা। আর তাঁর কাসর, অর্থাৎ বাসভবনে ছিল চারটি দরজা, যাতে কেউ তাঁর নজর এড়িয়ে চলে না যায়। এর কোনো সূত্র বা সনদ তিনি দেন না। তাই এ প্রবন্ধ কথাটিকে শুধু তাঁর বর্ণনা হিসেবেই উল্লেখ করছে, এর বেশি কিছু নয়। এরপর কুরতুবী আলোচনা শেষ করেন এ কথায়: মেহমান-সংক্রান্ত বিধানের যতটুকু যথেষ্ট, তা সূরা হূদে আগেই বলা হয়েছে। এ আয়াতের নিচে তিনি সেসব বিধান আর ফিরিয়ে আনেন না, এ প্রবন্ধও আনছে না।"
          },
          {
            "en": "What the Qur'an itself shows of his hosting lies in the other tellings. In 51:25 he answers their greeting and calls them qawmun munkarun, a people unknown. In 51:26 and 51:27 he goes to his household, comes back with a fat calf, sets it near them and says, will you not eat? In 11:69 he did not delay in bringing a roasted calf. Al-Hijr leaves the meal out, and the article on 15:53 looks at that silence. Here it is enough to notice the order: unknown strangers first, then a fat calf brought without delay.",
            "bn": "তাঁর আপ্যায়নের যে ছবি কুরআন নিজে দেখায়, তা আছে অন্য বর্ণনাগুলোতে। ৫১:২৫ আয়াতে তিনি তাঁদের সালামের জবাব দেন আর বলেন কাওমুন মুনকারূন, অচেনা লোক। ৫১:২৬ ও ৫১:২৭ আয়াতে তিনি ঘরের লোকদের কাছে যান, একটি মোটাতাজা বাছুর নিয়ে ফেরেন, তাঁদের কাছে রেখে বলেন: আপনারা খাবেন না? ১১:৬৯ আয়াতে আছে, ভুনা বাছুর আনতে তিনি দেরি করেননি। হিজর খাবারের কথা বাদ রেখেছে, আর সেই নীরবতার আলোচনা ১৫:৫৩-এর প্রবন্ধে। এখানে শুধু ক্রমটা খেয়াল করাই যথেষ্ট: আগে অচেনা মানুষ, তারপর দেরি না করে আনা মোটাতাজা বাছুর।"
          }
        ]
      },
      {
        "h": {
          "en": "Honouring the Guest, Off the Verse",
          "bn": "মেহমানের সম্মান, আয়াতের বাইরে"
        },
        "p": [
          {
            "en": "None of the commentators fetched for this verse attaches a hadith to it. One narration on guests is general, and it is given here as general, not as an explanation of the verse. Al-Bukhari records in his Sahih (6018), from Abu Huraira (RA), that Allah's Messenger ﷺ said: \"Anybody who believes in Allah and the Last Day should not harm his neighbor, and anybody who believes in Allah and the Last Day should entertain his guest generously and anybody who believes in Allah and the Last Day should talk what is good or keep quiet. (i.e. abstain from all kinds of evil and dirty talk).\"",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। মেহমান নিয়ে একটি বর্ণনা আছে সাধারণভাবে, আর এখানে সেটি সাধারণ বর্ণনা হিসেবেই আনা হচ্ছে, আয়াতের ব্যাখ্যা হিসেবে নয়। বুখারী তাঁর সহীহ গ্রন্থে (৬০১৮) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন তার প্রতিবেশীকে কষ্ট না দেয়। যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন তার মেহমানকে সম্মান করে। আর যে আল্লাহ ও শেষ দিবসে ঈমান রাখে, সে যেন ভালো কথা বলে, নয়তো চুপ থাকে।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "The Arabic of the middle clause is fal-yukrim dayfahu, let him honour his guest. It uses the same noun as 15:51 and a verb from the same root, k-r-m, as al-mukramin in 51:24. That shared vocabulary is an observation about the words, not a claim that the Prophet ﷺ was explaining this verse. Al-Bukhari's chapter placement and any longer versions of the narration are not taken up here. What the narration does make plain, on its own terms, is that honouring a guest is tied to faith in Allah and the Last Day.",
            "bn": "মাঝের অংশের আরবি হলো ফালইউকরিম দাইফাহু, সে যেন তার মেহমানকে সম্মান করে। এখানে ১৫:৫১ আয়াতের বিশেষ্যটিই এসেছে, আর ক্রিয়াটি এসেছে ক-র-ম ধাতু থেকে, ৫১:২৪ আয়াতের আল-মুকরামীন শব্দের ধাতুও সেটাই। শব্দের এই মিল একটি পর্যবেক্ষণ মাত্র। এর মানে এই নয় যে নবী ﷺ এ আয়াতের ব্যাখ্যা দিচ্ছিলেন। বুখারী বর্ণনাটি কোন অধ্যায়ে এনেছেন, কিংবা এর দীর্ঘতর কোনো রূপ আছে কি না, সে আলোচনা এখানে নেই। বর্ণনাটি নিজের ভাষাতেই যা স্পষ্ট করে, তা হলো মেহমানের সম্মান আল্লাহ ও শেষ দিবসের প্রতি ঈমানের সঙ্গে বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Serving Before Knowing",
          "bn": "চেনার আগেই খেদমত"
        },
        "p": [
          {
            "en": "Read the four words once more with the commentators beside them. The Prophet ﷺ is told to tell. The hearers, on at-Tabari's gloss, are the servants who have just heard of forgiveness and of punishment. The story is named by the guests, and a guest, on al-Qurtubi's account, is someone who has attached himself to a house and alighted there. As-Sa'di says such stories are told so that the hearers take a lesson and follow an example, above all Ibrahim's. The verse therefore asks something of whoever hears it, not only of whoever tells it.",
            "bn": "চারটি শব্দ আরেকবার পড়ুন, তাফসীরকারদের কথা পাশে রেখে। নবী ﷺ-কে বলা হচ্ছে শোনাতে। তাবারীর ব্যাখ্যায় শ্রোতারা সেই বান্দারাই, যারা এইমাত্র ক্ষমা আর শাস্তির কথা শুনেছে। কাহিনির নাম মেহমানদের নামে। আর কুরতুবীর ব্যাখ্যায় মেহমান সে, যে কোনো ঘরের সঙ্গে নিজেকে জুড়ে নিয়ে সেখানে উঠেছে। সা'দী বলেন, এমন কাহিনি শোনানো হয় যাতে শ্রোতারা শিক্ষা নেয় আর আদর্শ মেনে চলে, সবার আগে ইবরাহীম (আঃ)-এর আদর্শ। তাই আয়াতটি শুধু যিনি শোনান তাঁর কাছে নয়, যে শোনে তার কাছেও কিছু চায়।"
          },
          {
            "en": "One thing it asks is easy to state and harder to live. Ibrahim (AS) did not know who his visitors were. He called them a people unknown, and still a fat calf came quickly to their side. No reader should expect angels at the door, and the story does not promise them. What it shows is a host who served before he knew, and who learned the guests' errand only afterwards. The visitor who arrives unannounced, the traveller, the relative who comes at a bad hour: each is, in the word's own sense, someone who has come to rest at our house.",
            "bn": "এর একটি চাওয়া বলা সহজ, পালন করা কঠিন। ইবরাহীম (আঃ) জানতেন না তাঁর অতিথিরা কারা। তিনি তাঁদের বললেন অচেনা লোক, তবু দ্রুতই তাঁদের সামনে এল মোটাতাজা বাছুর। কোনো পাঠক যেন দরজায় ফেরেশতা আশা না করেন, কাহিনিও তার প্রতিশ্রুতি দেয় না। কাহিনি দেখায় এমন এক মেজবানকে, যিনি চেনার আগেই খেদমত করলেন, আর অতিথিদের আসার উদ্দেশ্য জানলেন পরে। না জানিয়ে আসা মেহমান, পথের মুসাফির, অসময়ে আসা আত্মীয়: শব্দটির নিজস্ব অর্থে এঁরা প্রত্যেকেই এমন কেউ, যিনি এসে আমাদের ঘরে উঠেছেন।"
          }
        ]
      }
    ]
  },
  "15:53": {
    "sections": [
      {
        "h": {
          "en": "A Fear Spoken, Then Answered",
          "bn": "মুখে বলা ভয়, তারপর জবাব"
        },
        "p": [
          {
            "en": "Al-Hijr tells the visit briefly. 15:51 bids the Prophet ﷺ to inform them about the guests of Ibrahim (AS). In 15:52 the guests enter and say salaman, peace, and Ibrahim replies, inna minkum wajilun, we are afraid of you. Then our verse, seven Arabic words: qalu la tawjal, inna nubashshiruka bi-ghulamin 'alim. They said, do not be afraid; we give you good tidings of a knowing boy. The first clause answers the fear, and the second delivers the news.",
            "bn": "সূরা হিজর মেহমানদের কাহিনি বলে অল্প কথায়। ১৫:৫১ আয়াতে নবী ﷺ-কে বলা হয়, তাদের ইবরাহীম (আঃ)-এর মেহমানদের খবর জানিয়ে দিন। ১৫:৫২ আয়াতে মেহমানরা ঢুকে বলেন সালামান, শান্তি। ইবরাহীম (আঃ) বলেন, ইন্না মিনকুম ওয়াজিলুন, তোমাদের দেখে আমরা শঙ্কিত। তারপর আমাদের আয়াত, সাতটি আরবি শব্দ: কালু লা তাওজাল, ইন্না নুবাশশিরুকা বিগুলামিন আলীম। তাঁরা বললেন, শঙ্কা করবেন না, আমরা আপনাকে এক জ্ঞানী পুত্রের সুসংবাদ দিচ্ছি। প্রথম অংশ ভয়ের জবাব দেয়, দ্বিতীয় অংশ খবরটা পৌঁছে দেয়।"
          },
          {
            "en": "In this surah the fear is said aloud. At 11:70 and at 51:28 the verb is awjasa: a fear he conceived within himself. Here Ibrahim (AS) puts it into words to the guests themselves, so the verse that follows is a reply to a sentence, not to a look. What comes after it, his question about old age in 15:54, the guests' answer in 15:55 and his words on despair in 15:56, belongs to those verses and is only pointed to here.",
            "bn": "এই সূরায় ভয়টা মুখে উচ্চারিত। ১১:৭০ ও ৫১:২৮ আয়াতে ক্রিয়াটি আওজাসা, অর্থাৎ মনের ভেতরে জেগে ওঠা ভয়। এখানে ইবরাহীম (আঃ) কথাটা মেহমানদের সামনেই বলে দেন। তাই পরের আয়াত কোনো চাহনির জবাব নয়, একটি উচ্চারিত বাক্যের জবাব। এর পরে যা আসে, ১৫:৫৪ আয়াতে বার্ধক্য নিয়ে তাঁর প্রশ্ন, ১৫:৫৫ আয়াতে মেহমানদের উত্তর, আর ১৫:৫৬ আয়াতে নিরাশা নিয়ে তাঁর কথা, সেগুলো ওই আয়াতগুলোরই বিষয়। এখানে শুধু সেদিকে ইশারা করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Wajilun Met With La Tawjal",
          "bn": "ওয়াজিলুনের জবাবে লা তাওজাল"
        },
        "p": [
          {
            "en": "The guests do not reach for a new word. Wajilun in 15:52 and la tawjal in 15:53 come from the same root, w-j-l, so his statement comes back to him as a prohibition: you said you are afraid; do not be. The commentators gloss both with the commoner word for fear. On 15:52, Ibn Kathir, at-Tabari, as-Sa'di and al-Baghawi all give kha'ifun, afraid, while al-Qurtubi doubles it: fazi'un kha'ifun, alarmed and afraid.",
            "bn": "মেহমানরা নতুন কোনো শব্দ খোঁজেননি। ১৫:৫২ আয়াতের ওয়াজিলুন আর ১৫:৫৩ আয়াতের লা তাওজাল একই ধাতু থেকে এসেছে: ও-জ-ল। ফলে তাঁর নিজের কথাটাই নিষেধ হয়ে তাঁর কাছে ফিরে আসে। আপনি বলেছেন আপনি শঙ্কিত, শঙ্কিত হবেন না। তাফসীরকারেরা দুটি শব্দকেই ভয়ের বেশি প্রচলিত শব্দ দিয়ে ব্যাখ্যা করেন। ১৫:৫২ আয়াতে ইবন কাসীর, তাবারী, সা'দী ও বাগাভী সবাই লেখেন খাইফুন, ভীত। কুরতুবী দুটি শব্দ পাশাপাশি রাখেন: ফাযিউন খাইফুন, আতঙ্কিত ও ভীত।"
          },
          {
            "en": "On 15:53 the glosses repeat. At-Tabari, Ibn Kathir, al-Qurtubi and al-Baghawi each explain la tawjal as la takhaf, do not fear, which is the very wording the guests use in the parallel tellings at 11:70 and 51:28. Al-Muyassar reaches for a third verb, la tafza', do not be alarmed, and names the speakers: the angels said to him. At-Tabari keeps the story's own word for them, ad-dayf, the guest: the guest said to Ibrahim, do not be afraid.",
            "bn": "১৫:৫৩ আয়াতেও একই ব্যাখ্যা ফিরে আসে। তাবারী, ইবন কাসীর, কুরতুবী ও বাগাভী প্রত্যেকে লা তাওজালের অর্থ করেন লা তাখাফ, ভয় পাবেন না। ১১:৭০ ও ৫১:২৮ আয়াতে একই কাহিনিতে মেহমানদের মুখে ঠিক এই কথাটাই আছে। মুয়াসসার তৃতীয় একটি ক্রিয়া বেছে নেয়, লা তাফযা, আতঙ্কিত হবেন না। বক্তাদের পরিচয়ও সে জানিয়ে দেয়: ফেরেশতারা তাঁকে বললেন। তাবারী কাহিনির নিজের শব্দটাই রেখে দেন, আদ-দাইফ, মেহমান: মেহমান ইবরাহীমকে বললেন, ভয় পাবেন না।"
          },
          {
            "en": "That singular noun explains a small puzzle in the grammar. At-Tabari notes on 15:52 that ad-dayf serves for one, two or many, like the nouns wazn and 'adl, which is why the verbs reporting the guests are plural. Al-Qurtubi says the same, adding that it behaves like a verbal noun and serves for masculine and feminine alike. So the qalu that opens our verse, they said, is the plural reply of a group the story names with a single word.",
            "bn": "এই একবচন বিশেষ্যটি ব্যাকরণের একটা ছোট্ট প্রশ্নের উত্তর দেয়। তাবারী ১৫:৫২ আয়াতের আলোচনায় বলেন, আদ-দাইফ শব্দটি একজন, দুজন বা অনেকজন, সবার জন্যই চলে, যেমন চলে ওয়াযন বা আদল। এ কারণেই মেহমানদের কথা জানাতে ক্রিয়াগুলো বহুবচনে এসেছে। কুরতুবীও একই কথা বলেন। তিনি যোগ করেন, শব্দটি মাসদারের মতো আচরণ করে, পুরুষ ও নারী উভয়ের জন্যই খাটে। তাই আমাদের আয়াতের শুরুর কালু, তাঁরা বললেন, এমন এক দলের জবাব, কাহিনি যাদের একটি শব্দে নাম দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Meal This Telling Omits",
          "bn": "এই বর্ণনায় খাবারের কথা নেই"
        },
        "p": [
          {
            "en": "Al-Hijr says nothing of food. The guests enter and greet, and at once Ibrahim (AS) says he is afraid. The commentators fill the gap from the other tellings. Ibn Kathir says the cause of his fear has already been given: he saw their hands not reaching the hospitality he had brought near them, a fattened roasted calf. Al-Qurtubi says Ibrahim spoke these words only after he had set the calf before them and seen them not eating, as he had explained under Surah Hud. Al-Baghawi puts it briefly: because they did not eat his food.",
            "bn": "সূরা হিজর খাবারের কথা কিছুই বলে না। মেহমানরা ঢুকলেন, সালাম দিলেন, আর সঙ্গে সঙ্গে ইবরাহীম (আঃ) বললেন তিনি শঙ্কিত। ফাঁকটা তাফসীরকারেরা পূরণ করেন অন্য বর্ণনাগুলো থেকে। ইবন কাসীর বলেন, ভয়ের কারণ আগেই বলা হয়েছে। মেহমানদারির যে খাবার তিনি তাঁদের সামনে এনে রেখেছিলেন, মোটাতাজা ভুনা বাছুর, সেদিকে তাঁদের হাত যাচ্ছিল না। কুরতুবী বলেন, বাছুর সামনে রেখে তাঁদের না খেতে দেখার পরেই ইবরাহীম (আঃ) কথাটা বলেছিলেন, যেমন তিনি সূরা হূদে ব্যাখ্যা করেছেন। বাগাভী বলেন এক কথায়: কারণ তাঁরা তাঁর খাবার খাননি।"
          },
          {
            "en": "As-Sa'di tells the sequence in full. When they came in, Ibrahim (AS) took them for guests, went quickly to his house and brought their hospitality, a roasted calf, and set it before them. When he saw that their hands did not reach it, he feared they might be thieves or the like. In this account the fear follows from what he saw at his own table: strangers who had been served the best of the house, and who left it untouched.",
            "bn": "সা'দী পুরো ঘটনাক্রমটা বলেন। তাঁরা ঢুকলে ইবরাহীম (আঃ) তাঁদের মেহমান ভাবলেন। দ্রুত ঘরে গিয়ে তাঁদের জন্য মেহমানদারির খাবার আনলেন, একটি ভুনা বাছুর, আর তাঁদের সামনে রাখলেন। যখন দেখলেন তাঁদের হাত সেদিকে যাচ্ছে না, তখন ভয় পেলেন যে তাঁরা হয়তো চোর বা এ জাতীয় কেউ। এই বর্ণনায় ভয়ের উৎস তাঁর নিজের দস্তরখানে দেখা একটি দৃশ্য। অচেনা লোকদের সামনে ঘরের সেরা খাবার রাখা হয়েছে, আর তাঁরা তা ছুঁয়েও দেখেননি।"
          },
          {
            "en": "Al-Qurtubi adds a second explanation, marked qila, it is said: Ibrahim found their greeting of peace strange, since salam was not the custom of greeting in their land. At-Tabari, for his part, does not reopen the matter here. He says he has already set out the reason for Ibrahim's fear, the disagreement over it and which view is sound, in an earlier place, and will not repeat it. Every reason the commentators give is something Ibrahim saw or heard. None of them treats the fear as a fault in him.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে দ্বিতীয় একটি ব্যাখ্যা আনেন: তাঁদের সালাম ইবরাহীম (আঃ)-এর কাছে অপরিচিত ঠেকেছিল, কারণ তাঁদের দেশে সালাম দিয়ে অভিবাদনের রেওয়াজ ছিল না। তাবারী এখানে প্রসঙ্গটা আর খোলেন না। তিনি বলেন, ইবরাহীমের ভয়ের কারণ, তা নিয়ে মতভেদ, আর কোন মতটি সঠিক, সবই তিনি আগের এক জায়গায় বলে এসেছেন, তাই আবার বলবেন না। তাফসীরকারেরা যত কারণ দেন, সবই এমন কিছু যা ইবরাহীম (আঃ) দেখেছিলেন বা শুনেছিলেন। তাঁদের কেউই ভয়টাকে তাঁর কোনো দোষ হিসেবে দেখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Before the Errand",
          "bn": "কাজের কথার আগে সুসংবাদ"
        },
        "p": [
          {
            "en": "Set the three tellings side by side and the order of the reply differs. In 11:70 the guests say la takhaf, do not fear, and go straight on: inna ursilna ila qawmi Lut, we have been sent to the people of Lut; the tidings of Ishaq follow in 11:71, given to his wife. In 51:28 the comfort is followed by the narrator's report, wa-bashsharuhu, and they gave him tidings. Here the guests speak the tidings themselves, directly to him: inna nubashshiruka, we give you good news.",
            "bn": "তিনটি বর্ণনা পাশাপাশি রাখলে জবাবের ক্রম আলাদা দেখা যায়। ১১:৭০ আয়াতে মেহমানরা বলেন লা তাখাফ, ভয় পাবেন না, আর সঙ্গে সঙ্গেই বলেন: ইন্না উরসিলনা ইলা কাওমি লূত, আমাদের পাঠানো হয়েছে লূতের সম্প্রদায়ের কাছে। ইসহাকের সুসংবাদ আসে পরে, ১১:৭১ আয়াতে, তাঁর স্ত্রীকে দেওয়া হয়। ৫১:২৮ আয়াতে সান্ত্বনার পরে আসে বর্ণনাকারীর ভাষ্য, ওয়া বাশশারূহু, তাঁরা তাঁকে সুসংবাদ দিলেন। আর এখানে মেহমানরা নিজেরাই সরাসরি তাঁকে সুসংবাদ শোনান: ইন্না নুবাশশিরুকা, আমরা আপনাকে সুসংবাদ দিচ্ছি।"
          },
          {
            "en": "The errand waits. Only at 15:57 does Ibrahim (AS) ask, what is your business, O messengers, and only at 15:58 do they say they have been sent to a criminal people. That description belongs to the people of Lut as the text describes them, and it licenses nothing against any living person or community. In al-Hijr, then, the first answer to his fear is news of a son. The punishment comes later, and only when he asks.",
            "bn": "কাজের কথা অপেক্ষায় থাকে। ১৫:৫৭ আয়াতে গিয়ে ইবরাহীম (আঃ) জিজ্ঞেস করেন, হে প্রেরিতরা, তোমাদের কী কাজ? আর ১৫:৫৮ আয়াতে তাঁরা বলেন, তাঁদের পাঠানো হয়েছে এক অপরাধী সম্প্রদায়ের কাছে। এ বিবরণ লূতের সম্প্রদায়ের, কুরআন তাদের যেমন বর্ণনা করেছে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। তাহলে হিজরে তাঁর ভয়ের প্রথম জবাব হলো এক পুত্রের খবর। শাস্তির কথা আসে পরে, তাও তিনি জিজ্ঞেস করার পর।"
          },
          {
            "en": "The surah had opened the story straight after 15:49 and 15:50: inform My servants that I am the Forgiving, the Merciful, and that My punishment is the painful punishment. The guests bring both, and the good news comes first. The verb nubashshiru, from the root b-sh-r of good tidings, is in the present tense, so the guests' sentence is itself the delivering of the news, addressed to him with ka, you. Ibrahim takes the same verb up in 15:54, abashshartumuni, and the guests again in 15:55.",
            "bn": "১৫:৪৯ ও ১৫:৫০ আয়াতের ঠিক পরেই সূরাটি কাহিনিটা শুরু করেছিল: আমার বান্দাদের জানিয়ে দিন, আমিই ক্ষমাশীল, পরম দয়ালু, আর আমার শাস্তিই যন্ত্রণাদায়ক শাস্তি। মেহমানরা দুটোই নিয়ে আসেন, আর সুসংবাদটা আসে আগে। নুবাশশিরু ক্রিয়াটি সুসংবাদের ধাতু ব-শ-র থেকে, বর্তমান কালে। তাই মেহমানদের বাক্যটিই খবর পৌঁছে দেওয়ার কাজ, আর তা সরাসরি তাঁকে উদ্দেশ করে, কা, আপনাকে। ১৫:৫৪ আয়াতে ইবরাহীম (আঃ) একই ক্রিয়া তুলে নেন, আবাশশারতুমূনী, আর ১৫:৫৫ আয়াতে মেহমানরাও আবার।"
          }
        ]
      },
      {
        "h": {
          "en": "A Boy in Childhood, Knowing Grown",
          "bn": "শৈশবে বালক, বড় হয়ে জ্ঞানী"
        },
        "p": [
          {
            "en": "Ghulam is a boy, and the commentators notice that the one word already carries part of the news. As-Sa'di says the tidings included that the child would be male and not female. Al-Muyassar renders it plainly as walad, a child, and Ibn Kathir's abridged English as a boy. Al-Baghawi joins the noun to its adjective in a neat pair: ghulamun fi sigharihi, 'alimun fi kibarihi, a boy in his childhood, knowing in his maturity.",
            "bn": "গুলাম মানে বালক, আর তাফসীরকারেরা লক্ষ করেন যে এই একটি শব্দেই খবরের একটা অংশ ধরা আছে। সা'দী বলেন, সুসংবাদের মধ্যেই ছিল যে সন্তানটি হবে ছেলে, মেয়ে নয়। মুয়াসসার সোজা ভাষায় বলে ওয়ালাদ, সন্তান, আর ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে বালক। বাগাভী বিশেষ্য আর বিশেষণকে জুড়ে দেন সুন্দর এক জোড়ায়: গুলামুন ফী সিগারিহী, আলীমুন ফী কিবারিহী। শৈশবে সে বালক, বড় হলে জ্ঞানী।"
          },
          {
            "en": "Al-Baghawi's pair answers a question the phrase quietly raises: how can a boy not yet born be called knowing? At-Tabari answers it under 51:28, where the same words appear: 'alim there means knowing once he has grown. He reports the grammarian al-Farra' on the usage, that someone in whom knowledge is awaited may be called knowing in advance. The 51:28 article sets that note out; here it is enough that the adjective is a promise about the man the child will become.",
            "bn": "বাগাভীর জোড়াটা এমন এক প্রশ্নের জবাব দেয়, যা বাক্যাংশটি চুপচাপ তুলে ধরে: যে শিশু এখনো জন্মায়নি, তাকে জ্ঞানী বলা হয় কীভাবে? তাবারী এর জবাব দেন ৫১:২৮ আয়াতে, যেখানে একই শব্দগুলো আছে। সেখানে আলীম মানে বড় হয়ে জ্ঞানী। তিনি এই প্রয়োগ নিয়ে ব্যাকরণবিদ ফাররার মত উদ্ধৃত করেন: যার মধ্যে জ্ঞানের অপেক্ষা আছে, তাকে আগেভাগেই জ্ঞানী বলা যায়। ৫১:২৮ আয়াতের প্রবন্ধে সে আলোচনা আছে। এখানে এটুকুই যথেষ্ট যে বিশেষণটি সেই মানুষটির প্রতিশ্রুতি, শিশুটি বড় হয়ে যা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, or Forbearing",
          "bn": "জ্ঞানী, নাকি সহনশীল"
        },
        "p": [
          {
            "en": "On this verse al-Qurtubi records a difference over the adjective itself. Muqatil read 'alim as halim, forbearing. The majority, al-jumhur, said it means 'alim, one who knows. Al-Qurtubi sets the two side by side and passes no verdict between them on this verse. One reading names knowledge as the promised son's quality, the other forbearance. The article leaves the difference where al-Qurtubi leaves it, with both names attached.",
            "bn": "এ আয়াতের আলোচনায় কুরতুবী বিশেষণটি নিয়েই একটি মতভেদ উল্লেখ করেন। মুকাতিল আলীমের অর্থ করেছেন হালীম, সহনশীল। আর জুমহুর, অর্থাৎ অধিকাংশ আলেম, বলেছেন এর অর্থ আলিম, যিনি জানেন। কুরতুবী দুটি মত পাশাপাশি রাখেন, এ আয়াতে কোনোটির পক্ষে রায় দেন না। এক মতে প্রতিশ্রুত পুত্রের গুণ জ্ঞান, অন্য মতে সহনশীলতা। কুরতুবী মতভেদটা যেখানে রেখেছেন, এই প্রবন্ধও তা সেখানেই রাখছে, দুই পক্ষের নামসহ।"
          },
          {
            "en": "Those who read it as knowing say what the knowledge is. Al-Muyassar calls him a child kathir al-'ilm bi-d-din, of abundant knowledge of the religion. As-Sa'di explains 'alim as kathir al-'ilm, of much knowledge, and then sets another verse beside it: wa-bashsharnahu bi-Ishaqa nabiyyan min as-salihin, and We gave him tidings of Ishaq, a prophet among the righteous (37:112). He spells out no link between the two; he simply places them together and leaves the reader to read one with the other.",
            "bn": "যাঁরা জ্ঞানী অর্থ নেন, তাঁরা সেই জ্ঞানের ধরনও বলে দেন। মুয়াসসার তাকে বলে কাসীরুল ইলমি বিদ্দীন, দীনের গভীর জ্ঞানের অধিকারী সন্তান। সা'দী আলীমের ব্যাখ্যা করেন কাসীরুল ইলম, প্রচুর জ্ঞানের অধিকারী। তারপর পাশে রাখেন আরেকটি আয়াত: ওয়া বাশশারনাহু বিইসহাকা নাবিয়্যাম মিনাস সালিহীন, আর আমি তাঁকে ইসহাকের সুসংবাদ দিলাম, সৎকর্মশীলদের অন্তর্ভুক্ত একজন নবী (৩৭:১১২)। দুটির মধ্যে সম্পর্কটা তিনি খুলে বলেন না। শুধু পাশাপাশি রেখে দেন, একটিকে অন্যটির আলোয় পড়ার ভার পাঠকের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Son the Commentators Name",
          "bn": "তাফসীরকারেরা যে পুত্রের নাম বলেন"
        },
        "p": [
          {
            "en": "The verse gives no name, and five of the six Arabic commentaries fetched for it supply it. Ibn Kathir: that is Ishaq, as came before in Surah Hud. Al-Qurtubi, after his note on the adjective: and he is Ishaq. Al-Muyassar and as-Sa'di both close with Ishaq, as-Sa'di adding the blessing and peace upon him, and al-Baghawi says, meaning Ishaq. At-Tabari's entry on 15:53 paraphrases the verse and does not name the son.",
            "bn": "আয়াতে কোনো নাম নেই। এ আয়াতের জন্য আনা ছয়টি আরবি তাফসীরের পাঁচটি নামটা জানিয়ে দেয়। ইবন কাসীর: তিনি ইসহাক, যেমন সূরা হূদে আগে এসেছে। কুরতুবী বিশেষণ নিয়ে আলোচনার পর বলেন: আর তিনি ইসহাক। মুয়াসসার ও সা'দী দুজনেই শেষ করেন ইসহাকের নামে, সা'দী সঙ্গে তাঁর উপর দরুদ ও সালাম জুড়ে দেন। বাগাভী বলেন, অর্থাৎ ইসহাক। তাবারী ১৫:৫৩ আয়াতে শুধু আয়াতটির অর্থ বলেন, কারও নাম নেন না।"
          },
          {
            "en": "Under 51:28, where the words bi-ghulamin 'alim recur, two of them record a dissent. At-Tabari reports through his chains that Mujahid said: Isma'il. He holds to Ishaq and gives his reason: the tidings were of a child from Sarah, and Isma'il was Hajar's son. Al-Qurtubi records that the majority say Ishaq and that Mujahid alone said Isma'il, and he rejects it, citing wa-bashsharnahu bi-Ishaq as an explicit text. In both places the question is only whom these tidings name.",
            "bn": "৫১:২৮ আয়াতে, যেখানে বিগুলামিন আলীম কথাটি আবার এসেছে, দুজন তাফসীরকার একটি ভিন্নমত উল্লেখ করেন। তাবারী নিজের সনদে বর্ণনা করেন, মুজাহিদ বলেছেন: ইসমাঈল। তাবারী নিজে ইসহাকের মতেই থাকেন, আর কারণও বলেন: সুসংবাদ ছিল সারার গর্ভের সন্তানের, আর ইসমাঈল হাজারের ছেলে। কুরতুবী জানান, অধিকাংশের মতে তিনি ইসহাক, ইসমাঈল বলেছেন একা মুজাহিদ। তিনি সে মত নাকচ করেন, আর দলিল দেন ওয়া বাশশারনাহু বিইসহাক আয়াত দিয়ে, যাকে তিনি স্পষ্ট নস বলেন। দুই জায়গাতেই প্রশ্নটা শুধু এই সুসংবাদ কার নাম বহন করে।"
          },
          {
            "en": "Al-Baghawi then turns the reader to what follows: so Ibrahim (AS) wondered at his own old age and his wife's. Ibn Kathir's abridged English says he spoke with wonder and astonishment, asking for confirmation. That wonder, and the guests' reply that the news is true, belong to 15:54 and 15:55, and the 15:56 article follows them. What this verse sets in place is the news itself, delivered before any question could be asked.",
            "bn": "এরপর বাগাভী পাঠকের দৃষ্টি ফেরান পরের অংশের দিকে: ইবরাহীম (আঃ) নিজের ও স্ত্রীর বার্ধক্যের কথা ভেবে বিস্মিত হলেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, তিনি বিস্ময় নিয়ে কথা বলেছিলেন, নিশ্চিত হতে চেয়েছিলেন। সেই বিস্ময় আর মেহমানদের জবাব যে খবরটা সত্য, তা ১৫:৫৪ ও ১৫:৫৫ আয়াতের বিষয়। ১৫:৫৬ আয়াতের প্রবন্ধে সে আলোচনা আছে। এ আয়াত যা প্রতিষ্ঠা করে তা খবরটা নিজেই, যা পৌঁছে গেছে কোনো প্রশ্ন ওঠার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Calm First, Then the Gift",
          "bn": "আগে প্রশান্তি, তারপর উপহার"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. A general narration, not attached to this verse, sits close to its order. Al-Bukhari records in his Sahih (69) from Anas bin Malik that the Prophet ﷺ said: \"Facilitate things to people (concerning religious matters), and do not make it hard for them and give them good tidings and do not make them run away (from Islam).\"",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীর আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। তবে একটি সাধারণ বর্ণনা আছে, যা এ আয়াতের সঙ্গে যুক্ত নয়, অথচ আয়াতের ক্রমের খুব কাছাকাছি। বুখারী তাঁর সহীহ গ্রন্থে (৬৯) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: \"তোমরা সহজ করো, কঠিন করো না। সুসংবাদ দাও, দূরে সরিয়ে দিয়ো না।\""
          },
          {
            "en": "The guests' reply has a shape any host, parent or friend can learn from. A man said plainly what he felt. They took up his own word and lifted it, then gave him something to hold before telling him anything else they had come to do. The commentators found a reason for the fear, not a flaw to correct. To read the verse well is to notice that a visit which unsettles us may, in Allah's arrangement, be the one carrying the news we were waiting for.",
            "bn": "মেহমানদের জবাবের একটা গড়ন আছে, যা থেকে যেকোনো মেজবান, বাবা-মা বা বন্ধু শিখতে পারেন। একজন মানুষ মনের কথা সোজাসুজি বললেন। তাঁরা তাঁর নিজের শব্দটা তুলে নিয়ে ভয়টা নামিয়ে দিলেন। তারপর আর কোনো কাজের কথা বলার আগেই তাঁর হাতে তুলে দিলেন আঁকড়ে ধরার মতো কিছু। তাফসীরকারেরা ভয়ের পেছনে কারণ খুঁজে পেয়েছেন, শোধরানোর মতো কোনো দোষ নয়। আয়াতটি ভালো করে পড়ার মানে এটা খেয়াল করা যে, যে আগমন আমাদের অস্থির করে, আল্লাহর ব্যবস্থায় হয়তো সেটাই বয়ে আনছে সেই খবর, যার অপেক্ষায় আমরা ছিলাম।"
          }
        ]
      }
    ]
  },
  "15:54": {
    "sections": [
      {
        "h": {
          "en": "A Reply in the Guests' Verb",
          "bn": "অতিথিদের ক্রিয়াতেই জবাব"
        },
        "p": [
          {
            "en": "The visit in al-Hijr moves quickly. In 15:52 the guests enter and greet Ibrahim (AS) with peace, and he tells them he is afraid of them. In 15:53 they answer the fear and give him good news of a knowing boy. Our verse is his reply, eight Arabic words: qala a-bashshartumuni 'ala an massaniya al-kibaru fa-bima tubashshirun. He said: have you given me good news, although old age has touched me? Then of what do you give news? The fear and the boy belong to the two verses before it.",
            "bn": "সূরা হিজরে সাক্ষাতের বর্ণনা দ্রুত এগোয়। ১৫:৫২ আয়াতে অতিথিরা ঢুকে ইবরাহীম (আঃ)-কে সালাম দেন, আর তিনি জানান, তিনি তাঁদের দেখে শঙ্কিত। ১৫:৫৩ আয়াতে তাঁরা সেই শঙ্কার জবাব দেন এবং এক জ্ঞানী পুত্রের সুসংবাদ শোনান। আমাদের আয়াতটি তাঁর উত্তর, আরবিতে আটটি শব্দ: কালা আবাশশারতুমূনী 'আলা আন মাসসানিয়াল কিবারু ফাবিমা তুবাশশিরূন। তিনি বললেন: বার্ধক্য আমাকে ছুঁয়ে গেছে, তবু তোমরা আমাকে সুসংবাদ দিলে? তাহলে কীসের সুসংবাদ দিচ্ছ? শঙ্কা আর পুত্রের কথা আগের দুই আয়াতের বিষয়।"
          },
          {
            "en": "The reply has three parts: a question, a clause about his age, and a second question. The root b-sh-r, of good news, opens it and closes it. The guests had said nubashshiruka, we give you good news, in the present tense. He takes their verb up twice: first in the past, a-bashshartumuni, have you given me good news, and then in the present, tubashshirun, do you give good news. The news he speaks of is theirs. What he sets between the two questions is a fact of his own: massaniya al-kibar.",
            "bn": "উত্তরটির তিনটি অংশ: একটি প্রশ্ন, বয়স নিয়ে একটি বাক্যাংশ, তারপর আরেকটি প্রশ্ন। শুরু আর শেষ দুটোই সুসংবাদের ধাতু ব-শ-র দিয়ে। অতিথিরা বলেছিলেন নুবাশশিরুকা, আমরা তোমাকে সুসংবাদ দিচ্ছি, বর্তমান কালে। তিনি তাঁদের ক্রিয়াটিই দুবার ফিরিয়ে আনেন। প্রথমে অতীত কালে, আবাশশারতুমূনী, তোমরা কি আমাকে সুসংবাদ দিলে। তারপর বর্তমান কালে, তুবাশশিরূন, তোমরা সুসংবাদ দিচ্ছ। যে খবরের কথা তিনি বলছেন, তা অতিথিদেরই আনা। দুই প্রশ্নের মাঝখানে তিনি রাখেন নিজের জীবনের একটি সত্য: মাসসানিয়াল কিবার।"
          },
          {
            "en": "The commentaries fetched for this verse are brief on it, at-Tabari's the longest. He sets the frame: Ibrahim said to the angels who had given him good news of a knowing boy. Where they part is on three smaller things: the little word 'ala that joins his age to the question, the kind of question fa-bima asks, and how the last word was read. Each has a section below, after the clause about his age.",
            "bn": "এ আয়াতে যেসব তাফসীর দেখা হয়েছে, সেগুলোর আলোচনা সংক্ষিপ্ত। সবচেয়ে দীর্ঘ তাবারীরটা। তিনি শুরুতেই মূল কাঠামো ঠিক করে দেন: যে ফেরেশতারা তাঁকে জ্ঞানী পুত্রের সুসংবাদ দিয়েছিলেন, ইবরাহীম তাঁদের বললেন। মতের ভিন্নতা তিনটি ছোট জায়গায়। বয়সকে প্রশ্নের সঙ্গে জুড়ে দেওয়া ছোট্ট শব্দ 'আলা, ফাবিমা দিয়ে শুরু প্রশ্নটি কোন ধরনের, আর আয়াতের শেষ শব্দটি কীভাবে পড়া হয়েছে। বয়সের বাক্যাংশের পর নিচে এগুলোর প্রত্যেকটি নিয়ে আলাদা অংশ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When Old Age Reaches Out",
          "bn": "বার্ধক্য যখন ছুঁয়ে যায়"
        },
        "p": [
          {
            "en": "Massaniya al-kibaru: old age has touched me. The verb is massa, to touch, and al-kibar, old age, is its subject, so in the Arabic it is age that reaches him. The same verb was used six verses earlier, of the Garden: la yamassuhum fiha nasab, no fatigue will touch them therein (15:48). There nothing wearing touches them; here, in this world, the years touch a prophet, and he tells his guests so. Al-Muyassar puts the clause in plain words: and I am old, and my wife likewise.",
            "bn": "মাসসানিয়াল কিবারু: বার্ধক্য আমাকে ছুঁয়েছে। ক্রিয়াটি মাসসা, ছোঁয়া, আর তার কর্তা আল-কিবার, বার্ধক্য। অর্থাৎ আরবি বাক্যে বয়সই এসে তাঁকে ছুঁয়ে যায়। ছয়টি আয়াত আগে জান্নাতের বর্ণনায় এই ক্রিয়াটিই এসেছিল: লা ইয়ামাসসুহুম ফীহা নাসাব, সেখানে কোনো ক্লান্তি তাদের ছোঁবে না (১৫:৪৮)। সেখানে ক্লান্তিকর কিছুই জান্নাতবাসীদের ছোঁয় না। আর এখানে, এই দুনিয়ায়, বছরের পর বছর একজন নবীকে ছুঁয়ে যায়, আর তিনি অতিথিদের কাছে সে কথা খোলাখুলি বলেন। মুয়াসসার বাক্যাংশটিকে সহজ ভাষায় বলেন: আমি বৃদ্ধ, আমার স্ত্রীও তাই।"
          },
          {
            "en": "Another prophet, given news of a son, names the same fact with a different verb. Zakariyya (AS) says in 3:40: anna yakunu li ghulamun wa-qad balaghaniya al-kibar, how will I have a boy when old age has reached me, and my wife is barren? In 19:8 he says he has reached extreme old age, again naming his wife barren. Both times her state comes in the same breath. In 15:54 Ibrahim (AS) speaks only of his own age; the commentators, as the next sections show, supply the rest.",
            "bn": "আরেকজন নবীও পুত্রের সুসংবাদ পেয়ে একই সত্যের কথা বলেন, তবে ভিন্ন ক্রিয়ায়। ৩:৪০ আয়াতে যাকারিয়া (আঃ) বলেন: আন্না ইয়াকূনু লী গুলামুন ওয়া কাদ বালাগানিয়াল কিবার, আমার পুত্র হবে কীভাবে, বার্ধক্য তো আমার কাছে পৌঁছে গেছে, আর আমার স্ত্রী বন্ধ্যা। ১৯:৮ আয়াতে বলেন, তিনি বার্ধক্যের শেষ সীমায় পৌঁছেছেন, আর স্ত্রী বন্ধ্যা। দুবারই স্ত্রীর অবস্থার কথা আসে একই নিঃশ্বাসে। ১৫:৫৪ আয়াতে ইবরাহীম (আঃ) শুধু নিজের বয়সের কথা বলেন। বাকিটা জুড়ে দেন তাফসীরকারেরা, যেমনটা পরের অংশগুলোতে দেখা যাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Little 'Ala Carries",
          "bn": "ছোট্ট 'আলা শব্দের ভার"
        },
        "p": [
          {
            "en": "The clause about his age is joined to the question by 'ala, a word that usually means upon. Taken word for word, a-bashshartumuni 'ala an massaniya al-kibar would be: have you given me good news upon old age having touched me? At-Tabari explains the sense twice over: li-an massaniya al-kibar and bi-an massaniya al-kibar, because old age has touched me, or with old age having touched me. On his reading the clause names the circumstance against which the news arrives.",
            "bn": "বয়সের বাক্যাংশটি প্রশ্নের সঙ্গে যুক্ত হয়েছে 'আলা দিয়ে, যার সাধারণ অর্থ উপরে। শব্দে শব্দে ধরলে আবাশশারতুমূনী 'আলা আন মাসসানিয়াল কিবার দাঁড়ায়: বার্ধক্য আমাকে ছুঁয়ে যাওয়ার উপর তোমরা কি আমাকে সুসংবাদ দিলে? তাবারী অর্থটা দুইভাবে খুলে বলেন: লি-আন মাসসানিয়াল কিবার আর বি-আন মাসসানিয়াল কিবার। মানে, বার্ধক্য আমাকে ছুঁয়েছে বলে, কিংবা বার্ধক্য ছুঁয়ে যাওয়া অবস্থায়। তাঁর ব্যাখ্যায় বাক্যাংশটি জানায়, কোন পরিস্থিতিতে খবরটি এসে পৌঁছাল।"
          },
          {
            "en": "He supports the reading with two parallels. The first is a verse, haqiqun 'ala an la aqula 'ala Allahi illa al-haqq, where, he says, 'ala an la aqula means bi-an la aqula. He gives no verse number; the words are Musa's (AS) to Pharaoh at 7:105: obligated to say nothing about Allah but the truth. The second comes from ordinary speech: ataytuka annaka tu'ti, fa-lam ajidka tu'ti, I came to you because you give, and did not find you giving. In both, the clause after an gives the ground.",
            "bn": "এই ব্যাখ্যার পক্ষে তিনি দুটি দৃষ্টান্ত দেন। প্রথমটি একটি আয়াত: হাকীকুন 'আলা আন লা আকূলা 'আলাল্লাহি ইল্লাল হাক্ক। তাঁর মতে সেখানে 'আলা আন লা আকূলা মানে বি-আন লা আকূলা। আয়াত নম্বর তিনি দেন না। কথাগুলো ৭:১০৫ আয়াতে, ফিরআউনের সামনে মূসা (আঃ)-এর মুখে: আল্লাহর ব্যাপারে সত্য ছাড়া কিছু না বলা আমার কর্তব্য। দ্বিতীয়টি সাধারণ কথাবার্তা থেকে: আতাইতুকা আন্নাকা তু'তী, ফালাম আজিদকা তু'তী। তুমি দান করো বলে তোমার কাছে এলাম, কিন্তু দেখলাম তুমি দাও না। দুই জায়গাতেই আন-এর পরের অংশটি ভিত্তি জানায়।"
          },
          {
            "en": "Al-Qurtubi parses it another way. He calls an here masdariyya, the particle that turns the verb after it into a verbal noun, and rewrites the phrase as 'ala massi al-kibari iyyaya wa-zawjati: upon old age touching me and my wife. Al-Baghawi glosses it as 'ala hal al-kibar, in the state of old age. The three explanations stand close together. At-Tabari names a cause, al-Qurtubi a verbal noun after upon, al-Baghawi a state, and in all three the clause sets his age as the backdrop of the news.",
            "bn": "কুরতুবী ব্যাকরণটা ভিন্নভাবে বিশ্লেষণ করেন। তাঁর মতে এখানে আন হলো মাসদারিয়্যা, অর্থাৎ যে অব্যয় পরের ক্রিয়াকে ক্রিয়াবাচক বিশেষ্যে পরিণত করে। তাই তিনি বাক্যাংশটি লেখেন এভাবে: 'আলা মাসসিল কিবারি ইয়্যায়া ওয়া যাওজাতী, আমাকে ও আমার স্ত্রীকে বার্ধক্য ছুঁয়ে যাওয়ার উপর। বাগাভীর ব্যাখ্যা: 'আলা হালিল কিবার, বার্ধক্যের অবস্থায়। তিনটি ব্যাখ্যা কাছাকাছি। তাবারী বলেন কারণের কথা, কুরতুবী 'আলার পরে ক্রিয়াবাচক বিশেষ্যের কথা, বাগাভী অবস্থার কথা। তিনটিতেই বাক্যাংশটি তাঁর বয়সকে খবরের পটভূমি হিসেবে দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wife This Telling Leaves Out",
          "bn": "এ বর্ণনায় অনুপস্থিত স্ত্রী"
        },
        "p": [
          {
            "en": "Al-Hijr tells this visit without Ibrahim's wife. From 15:51 to 15:60 the only woman mentioned is the wife of Lut, in 15:60, who is decreed to stay behind. The verse itself speaks of one old age: massaniya, it has touched me. Yet the commentators bring his wife in at once. At-Tabari reports from Mujahid, through four chains that meet at Ibn Abi Najih and a fifth, giving the like, through Ibn Jurayj: 'ajiba min kibarihi wa-kibari imra'atihi, he wondered at his own old age and at his wife's.",
            "bn": "সূরা হিজর এই সাক্ষাতের কথা বলে ইবরাহীম (আঃ)-এর স্ত্রীর উল্লেখ ছাড়াই। ১৫:৫১ থেকে ১৫:৬০ পর্যন্ত একজন নারীরই উল্লেখ আছে, তিনি লূত (আঃ)-এর স্ত্রী, ১৫:৬০ আয়াতে, যার পেছনে থেকে যাওয়া নির্ধারিত ছিল। আয়াতটি নিজেও একজনেরই বার্ধক্যের কথা বলে: মাসসানিয়া, আমাকে ছুঁয়েছে। তবু তাফসীরকারেরা সঙ্গে সঙ্গে তাঁর স্ত্রীকে আলোচনায় আনেন। তাবারী মুজাহিদের বক্তব্য আনেন চারটি সনদে, যেগুলো ইবনে আবী নাজীহের কাছে গিয়ে মিলেছে, আর পঞ্চম একটি সনদে ইবনে জুরাইজ হয়ে, একই কথা: 'আজিবা মিন কিবারিহী ওয়া কিবারিমরা'আতিহী। তিনি নিজের বার্ধক্যে আর স্ত্রীর বার্ধক্যে বিস্মিত হয়েছিলেন।"
          },
          {
            "en": "The others follow the same line. Ibn Kathir says he spoke in wonder at his old age and the old age of his wife. Al-Muyassar's paraphrase reads: and I am old, and my wife likewise. Al-Qurtubi folds her into his grammar: upon old age touching me and my wife. Then he adds, wa-qad taqaddama fi Hud wa-Ibrahim, and this has come before, in Hud and Ibrahim. He names the two surahs and no verse, so the verses cited next are the reader's guide to where the theme appears, not his.",
            "bn": "অন্যরাও একই পথে চলেন। ইবনে কাসীর বলেন, তিনি কথাটি বলেছিলেন নিজের ও স্ত্রীর বার্ধক্যে বিস্মিত হয়ে। মুয়াসসারের ভাষ্য: আমি বৃদ্ধ, আমার স্ত্রীও তাই। কুরতুবী স্ত্রীকে তাঁর ব্যাকরণের ব্যাখ্যার ভেতরেই নিয়ে আসেন: আমাকে ও আমার স্ত্রীকে বার্ধক্য ছুঁয়ে যাওয়ার উপর। তারপর যোগ করেন, ওয়া কাদ তাকাদ্দামা ফী হূদ ওয়া ইবরাহীম, এ আলোচনা আগে সূরা হূদ ও সূরা ইবরাহীমে এসেছে। তিনি সূরা দুটির নাম বলেন, কোনো আয়াতের নম্বর দেন না। তাই এরপর যে আয়াতগুলোর উল্লেখ আসছে, সেগুলো পাঠকের সুবিধার জন্য, কুরতুবীর দেওয়া নয়।"
          },
          {
            "en": "In Surah Hud the wonder is voiced by the wife herself, with her husband beside her: a-alidu wa-ana 'ajuzun wa-hadha ba'li shaykha, shall I give birth when I am an old woman, and this husband of mine an old man? (11:72). In 51:29 she says two words, 'ajuzun 'aqim, an old woman, barren. In Surah Ibrahim it is his thanks at 14:39: praise be to Allah, who granted me, 'ala al-kibar, in old age, Isma'il and Ishaq. Al-Hijr gives the reply one speaker; the commentators set her age beside his.",
            "bn": "সূরা হূদে বিস্ময় প্রকাশ করেন স্ত্রী নিজেই, স্বামীকে পাশে রেখে: আআলিদু ওয়া আনা 'আজূযুন ওয়া হাযা বা'লী শাইখা, আমি সন্তান জন্ম দেব, অথচ আমি বৃদ্ধা আর আমার এই স্বামীও বৃদ্ধ? (১১:৭২)। ৫১:২৯ আয়াতে তিনি বলেন মাত্র দুটি শব্দ: 'আজূযুন 'আকীম, বৃদ্ধা, বন্ধ্যা। সূরা ইবরাহীমে আছে ১৪:৩৯ আয়াতে ইবরাহীম (আঃ)-এর কৃতজ্ঞতা: সব প্রশংসা আল্লাহর, যিনি আমাকে 'আলাল কিবার, বার্ধক্যে, ইসমাঈল ও ইসহাককে দান করেছেন। সূরা হিজরে জবাবের বক্তা একজনই। তাফসীরকারেরা তাঁর বয়সের পাশে স্ত্রীর বয়সটাও রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question of Wonder, or Asking",
          "bn": "বিস্ময়ের প্রশ্ন, নাকি জানতে চাওয়া"
        },
        "p": [
          {
            "en": "Fa-bima tubashshirun: then with what do you give good news? Bima is bi, with, joined to ma, what. At-Tabari and al-Baghawi both render it fa-bi-ayyi shay'in tubashshirun, with what thing, then, do you give news? Al-Muyassar sharpens the noun: fa-bi-ayyi u'jubatin tubashshirunani, with what marvel do you give me news? As-Sa'di turns it to the manner of the thing: 'ala ayyi wajhin tubashshirun wa-qad 'udimat al-asbab, in what way do you give news, when the means have ceased to be?",
            "bn": "ফাবিমা তুবাশশিরূন: তাহলে কীসের সুসংবাদ দিচ্ছ? বিমা গঠিত হয়েছে বি, সঙ্গে, আর মা, কী, এই দুইয়ে মিলে। তাবারী ও বাগাভী দুজনেই অর্থ করেন ফাবিআইয়ি শাইয়িন তুবাশশিরূন, তাহলে কোন জিনিসের সুসংবাদ দিচ্ছ? মুয়াসসার শব্দটিকে আরও ধারালো করেন: ফাবিআইয়ি উ'জূবাতিন তুবাশশিরূনানী, কোন আজব ব্যাপারের সুসংবাদ আমাকে দিচ্ছ? সা'দী প্রশ্নটিকে নিয়ে যান ঘটনার ধরনের দিকে: 'আলা আইয়ি ওয়াজহিন তুবাশশিরূন ওয়া কাদ 'উদিমাতিল আসবাব। উপায়-উপকরণ যখন আর নেই, তখন কোন পথে এই সুসংবাদ?"
          },
          {
            "en": "What kind of question is it? Al-Qurtubi records two answers and does not choose between them. First, istifham ta'ajjub, a question of wonder, which voices amazement. Then, introduced with qila, it is said: istifham haqiqi, a real question, which seeks an answer. Three others speak only of wonder. Al-Baghawi says Ibrahim (AS) spoke 'ala tariq at-ta'ajjub, by way of wonder, and al-Muyassar and as-Sa'di both open their paraphrase with muta'ajjiban, in wonder. None of the fetched commentators argues against the second view; it is simply not taken up.",
            "bn": "প্রশ্নটি কোন ধরনের? কুরতুবী দুটি উত্তর উল্লেখ করেন, কোনোটিকে বেছে নেন না। প্রথমটি ইস্তিফহামু তা'আজ্জুব, বিস্ময়ের প্রশ্ন, যা অবাক হওয়াকে প্রকাশ করে। এরপর কীলা, বলা হয়, দিয়ে আনেন দ্বিতীয়টি: ইস্তিফহামুন হাকীকী, সত্যিকারের প্রশ্ন, যা উত্তর জানতে চায়। অন্য তিনজন শুধু বিস্ময়ের কথা বলেন। বাগাভী বলেন, ইবরাহীম (আঃ) কথাটি বলেছিলেন 'আলা তারীকিত তা'আজ্জুব, বিস্ময়ের ভঙ্গিতে। মুয়াসসার ও সা'দী দুজনেই তাঁদের ব্যাখ্যা শুরু করেন মুতা'আজ্জিবান, বিস্মিত হয়ে, এই শব্দে। দেখা তাফসীরগুলোর কেউ দ্বিতীয় মতের বিরুদ্ধে যুক্তি দেন না, শুধু সেটি নিয়ে আলোচনা করেন না।"
          },
          {
            "en": "Ibn Kathir's sentence carries two motives at once. Ibrahim spoke muta'ajjiban min kibarihi wa-kibari zawjatihi wa-mutahaqqiqan li-l-wa'd: in wonder at his old age and his wife's, and seeking to make certain of the promise. The abridged English renders the second part as asking for confirmation. So the commentators are left as they stand: al-Qurtubi with two views of the question, Ibn Kathir with wonder joined to a wish for certainty, the others with wonder alone. This article reports each and does not decide between them.",
            "bn": "ইবনে কাসীরের একটি বাক্যেই দুটি উদ্দেশ্য একসঙ্গে আছে। ইবরাহীম কথাটি বলেছিলেন মুতা'আজ্জিবান মিন কিবারিহী ওয়া কিবারি যাওজাতিহী ওয়া মুতাহাক্কিকান লিল ওয়া'দ: নিজের ও স্ত্রীর বার্ধক্যে বিস্মিত হয়ে, আর প্রতিশ্রুতিটি নিশ্চিত করে নিতে চেয়ে। সংক্ষিপ্ত ইংরেজি তাফসীরে দ্বিতীয় অংশটি এসেছে নিশ্চয়তা চাওয়া হিসেবে। তাফসীরকারেরা তাই যার যার জায়গায় থাকেন। কুরতুবীর কাছে প্রশ্নটির দুটি ব্যাখ্যা, ইবনে কাসীরের কাছে বিস্ময়ের সঙ্গে নিশ্চয়তার আকাঙ্ক্ষা, আর বাকিদের কাছে শুধু বিস্ময়। এই লেখা প্রত্যেকের কথা তুলে ধরে, কারও পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Means Had Run Out",
          "bn": "উপায় যেখানে ফুরিয়ে গিয়েছিল"
        },
        "p": [
          {
            "en": "Between the two halves of the verse, as-Sa'di adds a clause that needs care. After 'ala an massaniya al-kibar he writes: wa-sara naw'u iyasin minhu, and a kind of hopelessness of it had set in. The pronoun minhu, of it, points back to the child he named a moment before, bil-walad. The qualifier naw', a kind of, is his own, and the object is a child in old age.",
            "bn": "সা'দী আয়াতের দুই অংশের মাঝখানে একটি বাক্যাংশ জুড়ে দেন, যা সাবধানে পড়া দরকার। 'আলা আন মাসসানিয়াল কিবার-এর পর তিনি লেখেন: ওয়া সারা নাও'উ ইয়াসিন মিনহু, আর এ ব্যাপারে এক ধরনের নিরাশা এসে গিয়েছিল। মিনহু, এ ব্যাপারে, সর্বনামটি ফিরে যায় একটু আগে তাঁর উল্লেখ করা বিল ওয়ালাদ, সন্তানের দিকে। নাও', এক ধরনের, শব্দটি তাঁর নিজের, আর বিষয় হলো বৃদ্ধ বয়সে সন্তান।"
          },
          {
            "en": "The article reports his words and goes no further. None of the commentators fetched for this verse says that Ibrahim (AS) doubted the power of Allah or the truth of the promise, and at-Tabari, Ibn Kathir, al-Qurtubi, al-Baghawi and al-Muyassar say nothing of hopelessness here at all. The guests' reply in 15:55, that the news is given in truth, and Ibrahim's own words in 15:56 on the mercy of his Lord are set out in the 15:56 article. They are only pointed to here.",
            "bn": "এই লেখা সা'দীর কথাটুকু তুলে ধরে, এর বেশি কিছু বলে না। এ আয়াতে দেখা তাফসীরগুলোর কেউ বলেন না যে ইবরাহীম (আঃ) আল্লাহর কুদরত বা প্রতিশ্রুতির সত্যতা নিয়ে সংশয়ে পড়েছিলেন। তাবারী, ইবনে কাসীর, কুরতুবী, বাগাভী ও মুয়াসসার এখানে নিরাশার কোনো কথাই তোলেন না। ১৫:৫৫ আয়াতে অতিথিদের জবাব, খবরটি সত্যসহ দেওয়া হয়েছে, আর ১৫:৫৬ আয়াতে রবের রহমত নিয়ে ইবরাহীম (আঃ)-এর নিজের কথা, দুটোই ১৫:৫৬ আয়াতের লেখায় আলোচিত হয়েছে। এখানে শুধু সেদিকে ইঙ্গিত করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Tubashshiruna, Tubashshiruni, Tubashshirunni",
          "bn": "তুবাশশিরূনা, তুবাশশিরূনি, তুবাশশিরূন্নি"
        },
        "p": [
          {
            "en": "The verse's last word was read in several ways, and al-Qurtubi and al-Baghawi both record it. The readers not named, al-baqun in al-Qurtubi and al-akharun in al-Baghawi, read tubashshiruna, the final nun with a and nothing joined to it. Nafi' read tubashshiruni, with a light i on the nun, and al-Qurtubi names Shayba with him. Ibn Kathir, and in al-Qurtubi's list Ibn Muhaysin, read tubashshirunni, with the nun doubled and given i. This Ibn Kathir is a Qur'an reader, not the commentator quoted above.",
            "bn": "আয়াতের শেষ শব্দটি একাধিকভাবে পড়া হয়েছে, কুরতুবী ও বাগাভী দুজনেই তা উল্লেখ করেন। যাঁদের নাম আলাদা করে বলা হয়নি, কুরতুবীর ভাষায় আল-বাকূন আর বাগাভীর ভাষায় আল-আখারূন, তাঁরা পড়েছেন তুবাশশিরূনা, শেষ নূনে যবর দিয়ে, সঙ্গে আর কিছু জোড়া ছাড়াই। নাফে' পড়েছেন তুবাশশিরূনি, নূনে হালকা যের দিয়ে। কুরতুবী তাঁর সঙ্গে শাইবার নামও বলেন। ইবনে কাসীর, আর কুরতুবীর তালিকায় ইবনে মুহাইসিনও, পড়েছেন তুবাশশিরূন্নি, নূনে তাশদীদ আর যের দিয়ে। এই ইবনে কাসীর কুরআনের কারী, উপরে উদ্ধৃত তাফসীরকার নন।"
          },
          {
            "en": "Both commentators explain what the i carries. Al-Baghawi says that in the doubled reading the nun of the plural verb was merged into the nun that marks me. Al-Qurtubi writes out the full form, tubashshirunani, and says one nun was assimilated into the other. For the light reading he compares a-tuhajjunni, do you argue with me, the form at 6:80, and says its reasoning was given earlier. So two readings say: of what do you give me news? The rest say: of what do you give news?",
            "bn": "যেরটি কী বহন করে, দুজনেই তা ব্যাখ্যা করেন। বাগাভী বলেন, তাশদীদের পাঠে বহুবচন ক্রিয়ার নূন মিশে গেছে আমাকে বোঝানো নূনের সঙ্গে। কুরতুবী পূর্ণ রূপটি লিখে দেখান, তুবাশশিরূনানী, আর বলেন একটি নূন অন্যটির মধ্যে মিলিয়ে দেওয়া হয়েছে। হালকা পাঠের ক্ষেত্রে তিনি তুলনা করেন আতুহাজ্জুন্নী, তোমরা কি আমার সঙ্গে বিতর্ক করছ, এই শব্দের সঙ্গে, যা আছে ৬:৮০ আয়াতে। সঙ্গে জানান, এর কারণ আগেই বলা হয়েছে। ফলে দুটি পাঠের অর্থ: আমাকে কীসের সুসংবাদ দিচ্ছ? বাকিদের পাঠে: কীসের সুসংবাদ দিচ্ছ?"
          },
          {
            "en": "Al-Qurtubi's list carries two more readings, and both are brief. Al-A'mash read bashshartumuni, without the alif, so the word lacks the opening a- that makes the question. And al-Hasan read tujal, with u on the first letter, which is the guests' word la tawjal in 15:53, noted here in passing. Al-Qurtubi lists these without comment on their standing, and the article builds nothing on them.",
            "bn": "কুরতুবীর তালিকায় আরও দুটি পাঠ আছে, দুটিই সংক্ষেপে। আ'মাশ পড়েছেন বাশশারতুমূনী, আলিফ ছাড়া, ফলে শব্দের শুরুতে প্রশ্নবোধক আ-টি থাকে না। আর হাসান পড়েছেন তূজাল, প্রথম অক্ষরে পেশ দিয়ে। এটি ১৫:৫৩ আয়াতে অতিথিদের শব্দ লা তাওজাল, যার কথা কুরতুবী এখানে প্রসঙ্গক্রমে বলেন। এসব পাঠের মান নিয়ে কুরতুবী কোনো মন্তব্য করেন না, আর এই লেখাও এগুলোর উপর কিছু দাঁড় করায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Years, Then Asking",
          "bn": "বয়সের কথা বলে, তারপর প্রশ্ন"
        },
        "p": [
          {
            "en": "No commentary fetched for this verse attaches a hadith to it or gives an occasion of revelation, so none is quoted here. What the sources give instead is a man in a particular moment. He has received strangers, told them he was afraid of them, and heard from them that a son is coming. He answers with the plainest fact of his life, his age, and with a question.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরে এর সঙ্গে যুক্ত কোনো হাদীস বা নাযিলের প্রেক্ষাপট নেই, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। তার বদলে উৎসগুলো দেখায় এক বিশেষ মুহূর্তের একজন মানুষকে। তিনি অচেনা অতিথিদের ঘরে নিয়েছেন, তাঁদের বলেছেন যে তিনি শঙ্কিত, আর তাঁদের মুখেই শুনেছেন, তাঁর ছেলে আসছে। জবাবে তিনি বলেন নিজের জীবনের সবচেয়ে সাদামাটা সত্য, তাঁর বয়স, আর করেন একটি প্রশ্ন।"
          },
          {
            "en": "That moment is open to any reader. The Qur'an records Ibrahim (AS) and Zakariyya (AS) each naming old age aloud when news of a son arrived, and it keeps their words. A believer may likewise say: this is where my life stands, and I do not see how. The verse shows the question asked, with the facts laid on the table and nothing hidden. The next two verses show the news confirmed and where his heart stood; here it is enough to see that he asked.",
            "bn": "এ মুহূর্ত যেকোনো পাঠকের জন্যই খোলা। পুত্রের সুসংবাদ আসার পর ইবরাহীম (আঃ) ও যাকারিয়া (আঃ) দুজনেই মুখ ফুটে বার্ধক্যের কথা বলেছেন, আর কুরআন তাঁদের সেই কথা সংরক্ষণ করেছে। একজন মুমিনও তেমনি বলতে পারেন: আমার জীবন এখন এই জায়গায়, আর কীভাবে হবে, আমি বুঝতে পারছি না। আয়াতটি দেখায় প্রশ্নটি করা হয়েছে, বাস্তবতা সামনে রেখে, কিছু না লুকিয়ে। খবরটি আবার নিশ্চিত করা আর ইবরাহীম (আঃ)-এর অন্তরের অবস্থান পরের দুই আয়াতের বিষয়। এখানে এটুকু দেখাই যথেষ্ট যে তিনি প্রশ্ন করেছিলেন।"
          }
        ]
      }
    ]
  },
  "15:56": {
    "sections": [
      {
        "h": {
          "en": "Answering With Their Own Word",
          "bn": "ফেরেশতাদের শব্দেই জবাব"
        },
        "p": [
          {
            "en": "15:56 is a reply, and it only makes sense beside what it replies to. In the two verses just before the story, the Prophet ﷺ is told to inform Allah's servants that He is the Forgiving, the Merciful, and that His punishment is the painful punishment. Then 15:51 says: and inform them about the guests of Ibrahim. The guests enter and greet him with peace, and he says, in 15:52, that he is apprehensive of them. Ibn Kathir's abridged English gives the reason he has given before: they did not eat the fattened calf he set before them.",
            "bn": "১৫:৫৬ আয়াতটি একটি জবাব। কীসের জবাব, তা না জানলে এর অর্থ ধরা যায় না। কাহিনী শুরুর ঠিক আগের দুই আয়াতে নবী ﷺ-কে বলা হয়েছে, আল্লাহর বান্দাদের জানিয়ে দিন যে তিনি ক্ষমাশীল, পরম দয়ালু, আর তাঁর শাস্তিই যন্ত্রণাদায়ক শাস্তি। এরপর ১৫:৫১ আয়াত বলে, তাদের ইবরাহীমের মেহমানদের কথা জানিয়ে দিন। মেহমানেরা ঢুকে সালাম দিলেন। ১৫:৫২ আয়াতে ইবরাহীম (আঃ) বললেন, তোমাদের দেখে আমরা শঙ্কিত। ইবনে কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর কারণটি মনে করিয়ে দেয়, যা তিনি আগেও বলেছেন: তাঁদের সামনে রাখা মোটাতাজা বাছুরটি তাঁরা খাননি।"
          },
          {
            "en": "In 15:53 they tell him not to fear and give him good news of a knowing boy, whom Ibn Kathir identifies as Ishaq, as already mentioned in Surah Hud. He answers in 15:54 with a question about his old age, and in 15:55 they reply that the news is given in truth, so do not be of al-qanitin, the despairing. 15:56 is eight words long, and its verb, yaqnatu, comes from the same root as the angels' noun. Ibrahim (AS) takes up their word: and who despairs of the mercy of his Lord except those who are astray?",
            "bn": "১৫:৫৩ আয়াতে তাঁরা বললেন, ভয় পাবেন না, আমরা আপনাকে এক জ্ঞানী পুত্রের সুসংবাদ দিচ্ছি। ইবনে কাসীর জানান, এই পুত্র ইসহাক, যেমনটি সূরা হূদে আগেই এসেছে। ১৫:৫৪ আয়াতে ইবরাহীম (আঃ) নিজের বার্ধক্যের কথা তুলে প্রশ্ন করলেন। ১৫:৫৫ আয়াতে তাঁরা বললেন, এই সুসংবাদ সত্য, তাই আপনি আল-কানিতীন, অর্থাৎ নিরাশদের দলে থাকবেন না। ১৫:৫৬ আয়াতে আরবিতে আটটি শব্দ। এর ক্রিয়া ইয়াকনাতু এসেছে ফেরেশতাদের ব্যবহৃত বিশেষ্যটির ধাতু থেকেই। ইবরাহীম (আঃ) তাঁদের শব্দটিই তুলে নিয়ে বললেন: পথভ্রষ্টরা ছাড়া আর কে তার রবের রহমত থেকে নিরাশ হয়?"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder at Two Old Ages",
          "bn": "দুই বার্ধক্যে বিস্ময়"
        },
        "p": [
          {
            "en": "His question in 15:54 has three parts: have you given me good news, although old age has touched me, then of what do you give me news? At-Tabari paraphrases the last part as: with what thing, then, do you give good news? He then reports Mujahid, through several chains reaching Ibn Abi Najih and another through Ibn Jurayj, saying of this verse: he wondered at his own old age and at the old age of his wife. For Mujahid the wonder sits in the two ages, his and hers.",
            "bn": "১৫:৫৪ আয়াতের প্রশ্নটির তিনটি অংশ: তোমরা কি আমাকে সুসংবাদ দিচ্ছ, অথচ বার্ধক্য আমাকে ছুঁয়েছে, তাহলে কীসের সুসংবাদ দিচ্ছ? শেষ অংশটি তাবারী নিজের ভাষায় বলেন এভাবে: তাহলে কোন জিনিসের সুসংবাদ দিচ্ছ? এরপর তিনি মুজাহিদের বক্তব্য আনেন। কয়েকটি সনদ ইবনে আবী নাজীহ হয়ে, আর আরেকটি ইবনে জুরাইজ হয়ে মুজাহিদ পর্যন্ত পৌঁছেছে। মুজাহিদ এ আয়াত সম্পর্কে বলেন: তিনি নিজের বার্ধক্যে এবং স্ত্রীর বার্ধক্যে বিস্মিত হয়েছিলেন। অর্থাৎ মুজাহিদের মতে বিস্ময়ের জায়গাটা দুজনের বয়স।"
          },
          {
            "en": "At-Tabari's entry also carries a note on the small word 'ala in 'ala an massaniya al-kibar. Its sense here is because old age has touched me, or with old age having touched me, and the note compares a phrase in 7:105, haqiqun 'ala an la aqula 'ala Allahi illa al-haqq, where 'ala an stands for bi-an: that I say nothing about Allah but the truth. Al-Qurtubi takes an as making a verbal noun, so the phrase reads: upon old age touching me and my wife. He adds that the matter was treated before, under Surah Hud and Surah Ibrahim.",
            "bn": "তাবারীর এই অংশে 'আলা শব্দটি নিয়েও একটি টীকা আছে: 'আলা আন মাসসানিয়াল কিবার। এখানে এর মানে, বার্ধক্য আমাকে ছুঁয়েছে বলে, কিংবা বার্ধক্য ছুঁয়ে যাওয়া অবস্থায়। তুলনা হিসেবে আসে ৭:১০৫ আয়াতের একটি বাক্য: হাকীকুন 'আলা আন লা আকূলা 'আলাল্লাহি ইল্লাল হাক্ক। সেখানেও 'আলা আন মানে বি-আন, অর্থাৎ আল্লাহর ব্যাপারে সত্য ছাড়া কিছু না বলা। কুরতুবী বলেন, আন এখানে পরের ক্রিয়াটিকে বিশেষ্যের অর্থে নিয়ে যায়। তাই অর্থ দাঁড়ায়: আমাকে ও আমার স্ত্রীকে বার্ধক্য ছুঁয়ে যাওয়ার এই অবস্থায়। তিনি এ-ও জানান, বিষয়টি আগে সূরা হূদ ও সূরা ইবরাহীমের আলোচনায় এসেছে।"
          },
          {
            "en": "Then fa-bima tubashshirun. Al-Qurtubi records it as a question of wonder and, by a second view he introduces with it is said, as a real question. The Muyassar's paraphrase takes the first: with what marvel do you give me good news, when I am old and my wife too? As-Sa'di hears it as: on what basis do you give good news, when the means have ceased? Ibn Kathir, in his Arabic and in the abridged English, says Ibrahim (AS) spoke in wonder at his own age and his wife's, and seeking confirmation of the promise.",
            "bn": "এরপর ফাবিমা তুবাশশিরূন। কুরতুবী একে বিস্ময়ের প্রশ্ন বলেন। 'বলা হয়' কথাটি দিয়ে আরেকটি মতও আনেন: এটি সত্যিকারের প্রশ্ন। মুয়াসসার প্রথম মতের দিকে: আমি বুড়ো, আমার স্ত্রীও তাই, তবু তোমরা সন্তানের সুসংবাদ দিচ্ছ, তাহলে কোন আজব খবর শোনাচ্ছ? সা'দী প্রশ্নটি বোঝেন এভাবে: উপায়-উপকরণ যখন আর নেই, তখন কীসের ভিত্তিতে এই সুসংবাদ? ইবনে কাসীর আরবি তাফসীরে এবং সংক্ষিপ্ত ইংরেজি তাফসীরে, দুই জায়গাতেই বলেন, ইবরাহীম (আঃ) কথাটি বলেছিলেন নিজের ও স্ত্রীর বার্ধক্যে বিস্মিত হয়ে, আর প্রতিশ্রুতিটি নিশ্চিত করে নিতে চেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Good News Upon Good News",
          "bn": "সুসংবাদের পিঠে সুসংবাদ"
        },
        "p": [
          {
            "en": "The angels answer in 15:55 with bashsharnaka bil-haqq, we have given you good news in truth. Ibn Kathir says they confirmed what they had brought, good news after good news. At-Tabari expands it: we give you news with certain truth, and with knowledge from us that Allah has granted you a knowing boy. Al-Qurtubi reads bil-haqq as news in which there is no failing, the child being certain to come. Al-Baghawi glosses it as with truthfulness, and the Muyassar as the truth that Allah made known to them.",
            "bn": "১৫:৫৫ আয়াতে ফেরেশতারা জবাব দেন: বাশশারনাকা বিল হাক্ক, আমরা আপনাকে সত্য সুসংবাদই দিয়েছি। ইবনে কাসীর বলেন, তাঁরা নিজেদের আনা খবরটি আরও পাকা করে দিলেন, সুসংবাদের পরে আবার সুসংবাদ। তাবারী কথাটি খুলে বলেন: আমরা নিশ্চিত সত্য নিয়ে খবর দিচ্ছি, আর আমাদের জানা আছে যে আল্লাহ আপনাকে এক জ্ঞানী পুত্র দান করেছেন। কুরতুবীর ব্যাখ্যায় বিল হাক্ক মানে এমন খবর যার কোনো নড়চড় নেই, সন্তান আসবেই। বাগাভী বলেন, এর মানে সত্যতার সঙ্গে। মুয়াসসারের ভাষায়, সেই সত্য যা আল্লাহ তাঁদের জানিয়েছেন।"
          },
          {
            "en": "As-Sa'di grounds the phrase in two things. The news is truth beyond doubt because Allah has power over all things, and the household being addressed is a house on which, in his words, are the mercy of Allah and His blessings, so His favour to them should not seem strange. Then the second half, fa-la takun min al-qanitin. At-Tabari: do not be of those who despair of Allah's bounty and give up on it, but rejoice in what we have told you and accept the good news. As-Sa'di: do not be of those who think good unlikely; keep hoping for Allah's favour and kindness.",
            "bn": "সা'দী কথাটির পেছনে দুটি কারণ দেখান। প্রথমত, খবরটি সন্দেহাতীত সত্য, কারণ আল্লাহ সবকিছুর উপর ক্ষমতাবান। দ্বিতীয়ত, যে পরিবারকে বলা হচ্ছে, তাঁর ভাষায় তাদের উপর আল্লাহর রহমত ও বরকত রয়েছে। কাজেই তাদের প্রতি আল্লাহর অনুগ্রহে অবাক হওয়ার কিছু নেই। এরপর আয়াতের দ্বিতীয় অংশ: ফালা তাকুন মিনাল কানিতীন। তাবারীর ব্যাখ্যা: যারা আল্লাহর অনুগ্রহ থেকে নিরাশ হয়ে হাল ছেড়ে দেয়, আপনি তাদের দলে থাকবেন না। বরং আমাদের দেওয়া খবরে খুশি হোন, সুসংবাদটি গ্রহণ করুন। সা'দীর ব্যাখ্যা: যারা কল্যাণকে অসম্ভব ভাবে, তাদের মতো হবেন না। আল্লাহর অনুগ্রহ ও দয়ার আশা ধরে রাখুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder at Means, Not Mercy",
          "bn": "বিস্ময় উপায় নিয়ে, রহমত নিয়ে নয়"
        },
        "p": [
          {
            "en": "What, then, were the angels cautioning against? The commentators answer narrowly. The Muyassar's paraphrase of 15:55 is: do not be of those who despair that a child will be born to you. Al-Qurtubi glosses al-qanitin as those who despair of a child, and adds in his own explanation that he had given up hope of a child because of his great age. As-Sa'di, on 15:54, writes that a kind of despair of it had set in, and the qualifier a kind is his. In all three the object is a child in old age, not Allah's mercy.",
            "bn": "তাহলে ফেরেশতারা কীসের ব্যাপারে সাবধান করছিলেন? তাফসীরকারেরা উত্তরটা দেন সীমিত পরিসরে। ১৫:৫৫ আয়াতের মুয়াসসার-ভাষ্য: আপনার সন্তান জন্মাবে, এ ব্যাপারে নিরাশদের দলে থাকবেন না। কুরতুবী আল-কানিতীন অর্থ করেন সন্তানের ব্যাপারে নিরাশ লোকেরা। নিজের ব্যাখ্যায় তিনি যোগ করেন, অতি বার্ধক্যের কারণে তিনি সন্তানের আশা ছেড়ে দিয়েছিলেন। ১৫:৫৪ আয়াতে সা'দী লেখেন, সন্তানের ব্যাপারে এক ধরনের নিরাশা এসে গিয়েছিল। 'এক ধরনের' শব্দটি তাঁর নিজের। তিনজনের কাছেই নিরাশার বিষয় বৃদ্ধ বয়সে সন্তান, আল্লাহর রহমত নয়।"
          },
          {
            "en": "At 15:56 the commentators draw the line explicitly. Al-Qurtubi: he thought a child unlikely because of his age, not that he despaired of the mercy of Allah. Ibn Kathir, in the Arabic: he answered them that he was not despairing; rather he hoped from Allah for the child, though he had grown old and his wife was advanced in years, for he knew of Allah's power and His mercy what reaches further than that. Both readings make the verse a statement of where Ibrahim (AS) himself stands.",
            "bn": "১৫:৫৬ আয়াতে এসে তাফসীরকারেরা পার্থক্যটা স্পষ্ট করে দেন। কুরতুবী বলেন: বয়সের কারণে তিনি সন্তানকে দূরের ব্যাপার মনে করেছিলেন, আল্লাহর রহমত থেকে নিরাশ হননি। আরবি তাফসীরে ইবনে কাসীর বলেন: তিনি জবাবে জানালেন, তিনি নিরাশ নন। বরং নিজে বৃদ্ধ হলেও, স্ত্রী বয়সের ভারে নুয়ে পড়লেও, তিনি আল্লাহর কাছে সন্তানের আশা রাখেন। কারণ আল্লাহর কুদরত ও রহমত সম্পর্কে তিনি এর চেয়েও বড় কিছু জানেন। দুটি ব্যাখ্যাতেই আয়াতটি হয়ে ওঠে ইবরাহীম (আঃ)-এর নিজের অবস্থানের ঘোষণা।"
          },
          {
            "en": "This article keeps to their words and adds nothing of its own to them. The fetched commentators read his question in 15:54 as wonder at the means together with a wish for certainty, and they read 15:56 as his own account of where he stands. None of them presents the question as doubt in the promise or in his Lord. The verse that answers the angels is about the mercy of his Lord, and he places that mercy beyond the reach of despair.",
            "bn": "এই লেখা তাঁদের কথার মধ্যেই থাকছে, নিজের পক্ষ থেকে কিছু জুড়ছে না। যেসব তাফসীর দেখা হয়েছে, সেগুলো ১৫:৫৪ আয়াতের প্রশ্নকে পড়ে উপায় নিয়ে বিস্ময় আর নিশ্চিত হওয়ার আকাঙ্ক্ষা হিসেবে। আর ১৫:৫৬ আয়াতকে পড়ে তাঁর নিজের অবস্থানের বর্ণনা হিসেবে। তাঁদের কেউই প্রশ্নটিকে প্রতিশ্রুতি বা রবের ব্যাপারে সংশয় বলে দেখান না। ফেরেশতাদের জবাবে যে আয়াত, তার বিষয় তাঁর রবের রহমত, আর সেই রহমতকে তিনি নিরাশার নাগালের বাইরে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Yaqnatu, Yaqnitu, Yaqnutu",
          "bn": "ইয়াকনাতু, ইয়াকনিতু, ইয়াকনুতু"
        },
        "p": [
          {
            "en": "The verb is read more than one way. At-Tabari reports that most readers of Medina and Kufa read yaqnatu, with a on the middle letter, while al-A'mash and al-Kisa'i read yaqnitu, with i, and that Abu Amr ibn al-Ala read both words as al-Kisa'i did. Al-Baghawi names Abu Amr, al-Kisa'i and Ya'qub for the i and the rest for the a, and calls them two dialects of one verb. Al-Qurtubi, also speaking of two dialects that were both read, adds that yaqnutu, with u, is reported. Every form means to despair.",
            "bn": "ক্রিয়াটি একাধিকভাবে পড়া হয়। তাবারী জানান, মদীনা ও কূফার অধিকাংশ কারী পড়েছেন ইয়াকনাতু, মাঝের অক্ষরে যবর দিয়ে। আ'মাশ ও কিসাঈ পড়েছেন ইয়াকনিতু, যের দিয়ে। আবূ আমর ইবনুল আলা দুটি শব্দই কিসাঈর মতো পড়তেন। বাগাভী যেরের পক্ষে নাম নেন আবূ আমর, কিসাঈ ও ইয়াকূবের, বাকিদের পাঠ যবরে। তাঁর মতে এ একই ক্রিয়ার দুই আঞ্চলিক রূপ। কুরতুবীও বলেন, দুটিই প্রচলিত রূপ এবং দুটিতেই পড়া হয়েছে। সঙ্গে জানান, পেশ দিয়ে ইয়াকনুতুও বর্ণিত আছে। সব রূপেরই অর্থ নিরাশ হওয়া।"
          },
          {
            "en": "At-Tabari then argues for one of them. Those who read yaqnatu, he says, also read the past tense with a in min ba'di ma qanatu, the phrase at 42:28, while al-A'mash read it qanitu. Since the authoritative readers agree on qanatu there, he prefers yaqnitu here: a verb on the pattern fa'ala, whose middle letter carries a and is not one of the six throat letters, takes i or u in the present, and a is not known in Arabic speech. He also sets aside as irregular Yahya ibn Waththab's reading of the angels' word without its alif. Al-Baghawi and al-Qurtubi, as noted, accept both forms.",
            "bn": "এরপর তাবারী একটি পাঠের পক্ষে যুক্তি দেন। তিনি বলেন, যাঁরা ইয়াকনাতু পড়েন, তাঁরা ৪২:২৮ আয়াতের মিন বা'দি মা কানাতূ বাক্যাংশে অতীতকালের রূপটিও যবর দিয়ে পড়েন। আ'মাশ সেখানে পড়তেন কানিতূ। নির্ভরযোগ্য কারীরা সেখানে কানাতূ পড়ায় একমত, তাই তাবারী এখানে ইয়াকনিতু পাঠকে অগ্রাধিকার দেন। তাঁর যুক্তি: ফা'আলা ওজনের যে ক্রিয়ার মাঝের অক্ষরে যবর, আর সে অক্ষর কণ্ঠনালীর ছয়টি অক্ষরের কোনোটি নয়, বর্তমানকালে তার মাঝে যের বা পেশ হয়। যবর আরবদের ভাষায় অচেনা। ফেরেশতাদের শব্দটি আলিফ ছাড়া পড়ার যে পাঠ ইয়াহইয়া ইবনে ওয়াসসাবের নামে আসে, তাবারী তা বিচ্ছিন্ন পাঠ বলে বাদ দেন। বাগাভী ও কুরতুবী অবশ্য দুটি রূপই গ্রহণ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who the Dallun Are",
          "bn": "দাল্লূন কারা"
        },
        "p": [
          {
            "en": "Ibrahim (AS) places despair with one group, ad-dallun, those astray. At-Tabari's paraphrase is the fullest: who despairs of Allah's mercy except a people who have missed the path of what is right and left the straight course by abandoning hope in Allah, though whoever hopes in Him is not disappointed, and who have thereby strayed from the religion of Allah. In his reading the despair is itself the wrong turn: to give up hope in the One who does not disappoint is to leave the road.",
            "bn": "নিরাশাকে ইবরাহীম (আঃ) একটিমাত্র দলের সঙ্গে জুড়ে দেন: আদ-দাল্লূন, পথভ্রষ্টরা। তাবারীর ব্যাখ্যা সবচেয়ে বিস্তারিত। তাঁর ভাষায়: আল্লাহর রহমত থেকে কে নিরাশ হয়, সেই লোকেরা ছাড়া, যারা সঠিক পথ হারিয়ে ফেলেছে, আল্লাহর প্রতি আশা ছেড়ে দিয়ে সোজা পথ ত্যাগ করেছে? অথচ যে আল্লাহর আশা রাখে, তিনি তাকে বিফল করেন না। এভাবেই তারা আল্লাহর দ্বীন থেকে বিচ্যুত হয়েছে। তাবারীর পড়ায় নিরাশাটাই আসল ভুল মোড়। যিনি কখনো বিফল করেন না, তাঁর প্রতি আশা ছেড়ে দেওয়া মানেই পথ ছেড়ে দেওয়া।"
          },
          {
            "en": "The others each choose a word. The Muyassar: the wrongdoers who turn away from the path of truth. Al-Qurtubi: the deniers who go away from the path of what is right. Al-Baghawi: the losers, and he adds a ruling of his own, that despairing of Allah's mercy is a major sin, like feeling secure from His plan. As-Sa'di explains the straying as not knowing: those who have no knowledge of their Lord and the completeness of His power. Whoever Allah has favoured with guidance and great knowledge, he says, has no road to despair, for he knows many of the means and ways to Allah's mercy.",
            "bn": "বাকিরা প্রত্যেকে একেকটি শব্দ বেছে নেন। মুয়াসসার: যারা ভুল করে সত্যের পথ থেকে সরে যায়। কুরতুবী: মিথ্যারোপকারীরা, যারা সঠিক পথ ছেড়ে চলে যায়। বাগাভী: ক্ষতিগ্রস্তরা। সঙ্গে তিনি নিজের পক্ষ থেকে একটি বিধানও জুড়ে দেন: আল্লাহর রহমত থেকে নিরাশ হওয়া কবীরা গুনাহ, যেমন আল্লাহর গোপন কৌশল থেকে নিজেকে নিরাপদ ভাবা। সা'দী পথভ্রষ্টতার ব্যাখ্যা দেন না-জানা দিয়ে: যারা নিজেদের রব এবং তাঁর পরিপূর্ণ ক্ষমতা সম্পর্কে জানে না। তিনি বলেন, আল্লাহ যাকে হিদায়াত ও গভীর জ্ঞান দিয়ে ধন্য করেছেন, নিরাশার দিকে তার কোনো রাস্তা নেই। কারণ আল্লাহর রহমতে পৌঁছানোর বহু উপায় ও পথ সে চেনে।"
          },
          {
            "en": "One thing needs saying plainly. The verse describes despair as the way of those astray, and it licenses nothing against any living person or community. It gives no one a warrant to call a grieving or exhausted believer one of the dallun, and none of the commentators fetched here uses it that way. As-Sa'di's remedy for despair is knowledge of the Lord, not a label pinned on the despairing. And Ibrahim (AS) spoke the sentence about himself, not about anyone else in the room.",
            "bn": "একটি কথা সোজাসুজি বলা দরকার। আয়াতটি নিরাশাকে পথভ্রষ্টদের পথ হিসেবে বর্ণনা করে, কিন্তু কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। শোকে ভেঙে পড়া বা ক্লান্ত কোনো মুমিনকে দাল্লূন বলে দাগিয়ে দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটিকে এভাবে ব্যবহার করেনি। নিরাশার প্রতিকার হিসেবে সা'দী দেখান রবকে চেনা, নিরাশ মানুষের গায়ে তকমা লাগানো নয়। আর ইবরাহীম (আঃ) কথাটি বলেছিলেন নিজের সম্পর্কে, উপস্থিত অন্য কারও সম্পর্কে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Whose Answer Is None",
          "bn": "প্রশ্ন, যার উত্তর কেউ না"
        },
        "p": [
          {
            "en": "The verse is shaped as a question, wa-man yaqnatu, and who despairs, with the answer folded into it: none except those astray. The Muyassar turns it straight into a statement: none despairs of the mercy of his Lord except the wrongdoers who turn from the path of truth. At-Tabari keeps the question in his paraphrase and builds the answer inside it. Ibn Kathir's Arabic reports it as a reply about himself: he answered them that he was not one who despairs. The question lets Ibrahim (AS) say that without arguing his own case.",
            "bn": "আয়াতটি প্রশ্নের আকারে: ওয়া মান ইয়াকনাতু, আর কে নিরাশ হয়? উত্তরটা প্রশ্নের ভেতরেই গাঁথা: পথভ্রষ্টরা ছাড়া কেউ নয়। মুয়াসসার প্রশ্নটিকে সরাসরি বিবৃতিতে বদলে নেয়: সত্যের পথ থেকে সরে যাওয়া ভুলকারীরা ছাড়া কেউ তার রবের রহমত থেকে নিরাশ হয় না। তাবারী তাঁর ভাষ্যে প্রশ্নের রূপটি রেখে দেন, উত্তরটা তার ভেতরেই বসিয়ে দেন। ইবনে কাসীরের আরবি তাফসীর একে দেখে নিজের সম্পর্কে জবাব হিসেবে: তিনি জানালেন, তিনি নিরাশদের একজন নন। প্রশ্নের আকারে বলায় ইবরাহীম (আঃ) নিজের পক্ষে যুক্তি না সাজিয়েই কথাটা বলে দিতে পারলেন।"
          },
          {
            "en": "No hadith is attached to this verse in any of the commentaries fetched for it, so none is quoted here. Al-Baghawi's line on despair as a major sin stands in his text as his own ruling, with no narration given for it. What the verse names is rahmati rabbihi, the mercy of his Lord. The passage had opened, at 15:49, with the instruction to tell Allah's servants that He is the Forgiving, the Merciful, and Ibrahim's answer returns to the root of that second name, ar-Rahim, in the word rahma.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত কোনো হাদীস দেখা তাফসীরগুলোর কোনোটিতে নেই, তাই এখানে কোনো হাদীস উদ্ধৃত হলো না। নিরাশাকে কবীরা গুনাহ বলার কথাটি বাগাভীর নিজের বিধান হিসেবেই এসেছে, এর পক্ষে কোনো বর্ণনা তিনি সেখানে দেননি। আয়াতে যে রহমতের কথা, তা রাহমাতি রাব্বিহী, তার রবের রহমত। এই অংশের শুরুতে ১৫:৪৯ আয়াতে নির্দেশ এসেছিল, আল্লাহর বান্দাদের জানিয়ে দিন যে তিনি ক্ষমাশীল, পরম দয়ালু। ইবরাহীম (আঃ)-এর জবাবে রহমত শব্দে ফিরে আসে সেই দ্বিতীয় নাম আর-রাহীমের ধাতুই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope That Knows Its Lord",
          "bn": "রবকে চেনে যে আশা"
        },
        "p": [
          {
            "en": "What the commentators leave the reader is a ground for hope that does not depend on circumstances looking better. Ibn Kathir grounds Ibrahim's hope in what he knew of Allah's power and mercy, which reaches further than old age. As-Sa'di grounds it in knowing the many routes by which that mercy arrives. Neither asks anyone to pretend the years were not there; his question in 15:54 names them openly. The hope rests on Allah, not on a kinder reading of the facts.",
            "bn": "তাফসীরকারেরা পাঠকের হাতে আশার এমন একটা ভিত্তি তুলে দেন, যা পরিস্থিতি ভালো দেখানোর উপর নির্ভর করে না। ইবনে কাসীর ইবরাহীম (আঃ)-এর আশার ভিত্তি দেখান আল্লাহর কুদরত ও রহমত সম্পর্কে তাঁর জ্ঞানে, যা বার্ধক্যের সীমা ছাড়িয়ে যায়। সা'দী এর ভিত্তি দেখান সেই রহমত পৌঁছানোর অসংখ্য পথ চেনায়। বয়সের কথা ভুলে যেতে কেউই বলেন না। ১৫:৫৪ আয়াতের প্রশ্নেই তো বয়সের কথা খোলাখুলি আছে। আশা দাঁড়িয়ে থাকে আল্লাহর উপর, ঘটনাকে একটু সুন্দর করে দেখার উপর নয়।"
          },
          {
            "en": "That offers a test for our own low moments. When a situation adds up against us, the verse does not ask us to dispute the sum; it asks whom we think the outcome belongs to. In at-Tabari's words, despair is leaving the straight course by abandoning hope in Allah, and he adds that whoever hopes in Him is not disappointed. The way back, then, is that same course taken up again: keeping hope, with open eyes, in the mercy of one's Lord, as Ibrahim (AS) did at an age when the means had run out.",
            "bn": "নিজেদের ভেঙে পড়া মুহূর্তের জন্য এখানে একটা পরীক্ষা আছে। হিসাব যখন বিপক্ষে যায়, আয়াতটি হিসাব নিয়ে তর্ক করতে বলে না। জানতে চায়, ফলাফল কার হাতে বলে আপনি মনে করেন। তাবারীর ভাষায় নিরাশা হলো আল্লাহর প্রতি আশা ছেড়ে দিয়ে সোজা পথ থেকে সরে যাওয়া। তিনি এ-ও বলেন, যে আল্লাহর আশা রাখে, তিনি তাকে বিফল করেন না। তাই ফেরার পথ সেই একই সোজা পথ। চোখ খোলা রেখে রবের রহমতের আশা ধরে রাখা, যেমন ইবরাহীম (আঃ) রেখেছিলেন এমন বয়সে, যখন সব উপায়-উপকরণ ফুরিয়ে গিয়েছিল।"
          }
        ]
      }
    ]
  },
  "15:59": {
    "sections": [
      {
        "h": {
          "en": "An Exception Mid-Sentence",
          "bn": "বাক্যের মাঝখানে ব্যতিক্রম"
        },
        "p": [
          {
            "en": "Illa ala Lutin inna la-munajjuhum ajma'in: except the family of Lut; we will surely save them all. Six words, and none of them stands alone. They finish a sentence the angels began in 15:58, in answer to the question Ibrahim (AS) put to them in 15:57 about their errand: we have been sent to a people of criminals. The verdict and the exception come in one breath, and the breath is not yet over, for 15:60 adds a second exception, his wife. Three verses, one speech, two turns.",
            "bn": "ইল্লা আলা লূতিন, ইন্না লামুনাজ্জূহুম আজমাঈন: তবে লূতের পরিবার বাদে, তাদের সবাইকে আমরা অবশ্যই রক্ষা করব। ছয়টি শব্দ, কিন্তু কোনোটিই একা দাঁড়িয়ে নেই। ১৫:৫৭ আয়াতে ইবরাহীম (আঃ) ফেরেশতাদের জিজ্ঞেস করেছিলেন, তোমরা কোন কাজে এসেছ। ১৫:৫৮ আয়াতে তাঁরা উত্তর শুরু করেন: আমরা এক অপরাধী জাতির কাছে প্রেরিত। এ আয়াত সেই বাক্যটাই শেষ করে। রায় আর ব্যতিক্রম আসে একই নিঃশ্বাসে। নিঃশ্বাসটা তখনো ফুরায়নি, কারণ ১৫:৬০ আয়াতে আসে দ্বিতীয় ব্যতিক্রম: তাঁর স্ত্রী। তিনটি আয়াত, একটাই কথা, দুই মোড়।"
          },
          {
            "en": "The commentators fill in what the sentence assumes. At-Tabari on 15:58 explains the criminals as a people who had earned disbelief in Allah. Al-Qurtubi there notes that something is left unsaid: we have been sent to a criminal people in order to destroy them. Ibn Kathir names them as the people of Lut, and the Muyassar, reading 15:58 to 15:60 as one unit, spells out the whole speech: Allah sent us to destroy the people of Lut, except Lut and his family who believed in him.",
            "bn": "বাক্যটা যা ধরে নিয়েছে, তাফসীরকারেরা তা খুলে বলেন। ১৫:৫৮ আয়াতে তাবারী অপরাধীদের ব্যাখ্যা দেন এভাবে: এরা এমন এক জাতি, যারা আল্লাহর সঙ্গে কুফরি কামাই করেছে। কুরতুবী সেখানে দেখান, বাক্যে একটা অংশ উহ্য আছে। অর্থাৎ আমরা এক অপরাধী জাতির কাছে প্রেরিত, তাদের ধ্বংস করার জন্য। ইবন কাসীর জাতিটির নাম বলেন: লূতের কওম। মুয়াসসার ১৫:৫৮ থেকে ১৫:৬০ পর্যন্ত একসঙ্গে পড়ে পুরো কথাটা খুলে দেয়: আল্লাহ আমাদের পাঠিয়েছেন লূতের কওমকে ধ্বংস করতে, তবে লূত আর তাঁর উপর ঈমান আনা পরিবারকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Family, or Followers in Faith",
          "bn": "পরিবার, নাকি দ্বীনের অনুসারী"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi give the same two glosses for ala Lutin: his followers, and the people of his religion. At-Tabari says the same at greater length: except those who follow Lut (AS) in the religion he holds, for we will not destroy them but save them from the punishment we were commanded to bring on his people. On this reading the word is defined by faith. The circle is whoever shares Lut's religion, whether or not they share his blood.",
            "bn": "আলা লূতিন কথাটির জন্য কুরতুবী আর বাগাভী একই দুটি ব্যাখ্যা দেন: তাঁর অনুসারীরা, আর তাঁর দ্বীনের লোকেরা। তাবারী একই কথা আরেকটু বিস্তারে বলেন: লূত (আঃ) যে দ্বীনের উপর আছেন, তাতে যারা তাঁকে অনুসরণ করে, তারা বাদে। তাদের আমরা ধ্বংস করব না, বরং যে আযাব দিয়ে লূতের কওমকে শাস্তি দিতে আমাদের হুকুম করা হয়েছে, তা থেকে তাদের বাঁচিয়ে নেব। এই পাঠে শব্দটির সীমা টানে ঈমান। যে-ই লূতের দ্বীনে শরিক, সে-ই এই বৃত্তের ভেতরে, রক্তের সম্পর্ক থাকুক বা না থাকুক।"
          },
          {
            "en": "As-Sa'di, commenting on 15:59 and 15:60 together, glosses it more narrowly: except Lut and his family. The Muyassar joins the two ideas: Lut and his family who believed in him. Here the circle is the household, and faith is the condition that keeps a member inside it. The two readings differ on what the word names, a following or a family, and none of the commentators fetched argues the point against the other. Each simply gives his gloss and moves on.",
            "bn": "সা'দী ১৫:৫৯ ও ১৫:৬০ আয়াতের একসঙ্গে ব্যাখ্যা দিতে গিয়ে অর্থটা আরও সরু করে আনেন: লূত আর তাঁর পরিবার বাদে। মুয়াসসার দুটো ভাবনা জুড়ে দেয়: লূত আর তাঁর উপর ঈমান আনা পরিবার। এখানে বৃত্তটা ঘরের মানুষদের নিয়ে। ঘরের কেউ সেই বৃত্তে থাকবে কি না, তার শর্ত ঈমান। শব্দটা কাকে বোঝায়, অনুসারীদের দল নাকি পরিবার, এ নিয়ে দুই পাঠে পার্থক্য আছে। যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউ অন্যের মতের বিপক্ষে যুক্তি দেননি। প্রত্যেকে নিজের ব্যাখ্যা দিয়ে সামনে এগিয়েছেন।"
          },
          {
            "en": "In this story the two readings point to the same people, and the Qur'an's own words elsewhere show why. In 51:35 and 51:36: We brought out whoever was in them of the believers, and We found there only a single house of Muslims. Within this surah, the next scene opens with the messengers coming to ala Lut in 15:61, while the command in 15:65 is to set out bi-ahlika, with your family. What the text never does is count anyone in by kinship alone: the very next verse removes a wife.",
            "bn": "এই কাহিনিতে দুই পাঠ একই মানুষদের দিকে ইঙ্গিত করে, আর কেন করে তা কুরআনের অন্য জায়গার কথাই দেখিয়ে দেয়। ৫১:৩৫ ও ৫১:৩৬ আয়াতে আল্লাহ বলছেন, সেখানে যত মুমিন ছিল আমি তাদের বের করে এনেছিলাম, আর সেখানে মুসলিমদের একটিমাত্র ঘর ছাড়া কিছু পাইনি। এই সূরাতেই পরের দৃশ্য শুরু হয় ১৫:৬১ আয়াতে, প্রেরিতরা আলা লূতের কাছে আসেন। আর ১৫:৬৫ আয়াতে হুকুম হয় বিআহলিকা, তোমার পরিবার নিয়ে বেরিয়ে পড়ো। তবে শুধু আত্মীয়তার জোরে কাউকে ভেতরে গোনা হয়নি। ঠিক পরের আয়াতেই একজন স্ত্রীকে বাদ দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Saved With a Doubled Jim",
          "bn": "দ্বিত্ব জীমে রক্ষার প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Inna la-munajjuhum: the promise is pressed hard, with inna at its head and the lam of emphasis on the noun. Al-Qurtubi and al-Baghawi record two readings of that noun. Hamza and al-Kisa'i read la-munjuhum, with a light jim, from the verb anja. The rest read la-munajjuhum, with a doubled jim, from najja. Al-Qurtubi adds that Abu 'Ubayd and Abu Hatim preferred the doubled form, and he gives one meaning for both verbal nouns, tanjiya and inja': takhlis, freeing someone from what holds him.",
            "bn": "ইন্না লামুনাজ্জূহুম: প্রতিশ্রুতিটা খুব জোর দিয়ে বলা। শুরুতে ইন্না, আর বিশেষ্যের গায়ে জোরের লাম। কুরতুবী আর বাগাভী এই বিশেষ্যের দুটি কিরাআত উল্লেখ করেন। হামযা ও কিসাঈ পড়েন লামুনজূহুম, হালকা জীমে, আনজা ক্রিয়া থেকে। বাকিরা পড়েন লামুনাজ্জূহুম, দ্বিত্ব জীমে, নাজ্জা থেকে। কুরতুবী জানান, আবু উবাইদ ও আবু হাতিম দ্বিত্বের পাঠটাই বেছে নিয়েছেন। দুই ক্রিয়ার মূল বিশেষ্য তানজিয়া ও ইনজা, দুটোর অর্থ তিনি একটাই দেন: তাখলীস, অর্থাৎ যা আটকে রেখেছে তা থেকে কাউকে ছাড়িয়ে আনা।"
          },
          {
            "en": "The difference is one of form, then, not of who is saved. Nor is the number left vague: ajma'in, all of them. Ibn Kathir's Arabic puts the promise as a report to Ibrahim (AS) that they would save ala Lut min baynihim, from among them, drawn out of a doomed people. As-Sa'di uses the same picture: as for Lut, we will bring him and his family out and save them from it. Rescue in these glosses means being taken out of the place, not spared while staying in it.",
            "bn": "তাহলে পার্থক্যটা শব্দের গড়নে, কে রক্ষা পাবে তাতে নয়। সংখ্যাটাও অস্পষ্ট রাখা হয়নি: আজমাঈন, তাদের সবাই। ইবন কাসীরের আরবি তাফসীরে কথাটা এসেছে ইবরাহীম (আঃ)-কে দেওয়া খবর হিসেবে: তাঁরা আলা লূতকে বাঁচিয়ে নেবেন মিন বাইনিহিম, তাদের মধ্য থেকে, অর্থাৎ ধ্বংসমুখী এক জাতির ভেতর থেকে বের করে। সা'দীও একই ছবি আঁকেন: আর লূতকে আমরা তাঁর পরিবারসহ বের করে আনব এবং তা থেকে বাঁচাব। এসব ব্যাখ্যায় রক্ষা মানে জায়গাটা থেকে বের করে নেওয়া, সেখানে থেকেই রেহাই পাওয়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Less Four Less One",
          "bn": "দশ থেকে চার, চার থেকে এক"
        },
        "p": [
          {
            "en": "Read 15:58 to 15:60 as one sentence and it holds an exception inside an exception. Al-Qurtubi, at 15:60, stops to explain how that works. He states a rule on which, he says, linguists and others do not differ: an exception from a negation is an affirmation, and an exception from an affirmation is a negation. Then he applies it as a jurist would, to an admission of debt. If a man says, I owe him ten dirhams less four less one, his admission stands at seven.",
            "bn": "১৫:৫৮ থেকে ১৫:৬০ একটানা এক বাক্য হিসেবে পড়লে দেখা যায়, এক ব্যতিক্রমের ভেতরে আরেক ব্যতিক্রম। কুরতুবী ১৫:৬০ আয়াতে থেমে বুঝিয়ে দেন এটা কীভাবে কাজ করে। তিনি একটা নিয়ম বলেন, যা নিয়ে তাঁর ভাষায় ভাষাবিদ ও অন্যদের মধ্যে কোনো মতভেদ নেই: না-বাচক কথা থেকে ব্যতিক্রম মানে হ্যাঁ, আর হ্যাঁ-বাচক কথা থেকে ব্যতিক্রম মানে না। তারপর ফকীহের মতো তিনি এটা খাটান ঋণের স্বীকারোক্তিতে। কেউ যদি বলে, তার কাছে আমার ১০ দিরহাম দেনা, ৪ বাদে, ১ বাদে, তবে তার স্বীকারোক্তি দাঁড়ায় ৭ দিরহামে।"
          },
          {
            "en": "His reasoning runs like this. The one is excepted from the four, and the four from the ten, so the one returns to the six that remained and makes seven. He gives the same rule for divorce: a man who says to his wife, you are divorced three times less two less one, has divorced her twice, because the one returns to what was left of the three. Each new exception reaches back to the one just before it, not to the head of the sentence.",
            "bn": "তাঁর যুক্তিটা এরকম। ১ বাদ গেছে ৪ থেকে, আর ৪ বাদ গেছে ১০ থেকে। তাই ১ ফিরে যায় বাকি ৬-এর কাছে, মিলে হয় ৭। তালাকের বেলায়ও তিনি একই নিয়ম দেখান। কেউ স্ত্রীকে বলল, তোমাকে ৩ তালাক, ২ বাদে, ১ বাদে। তাহলে ২ তালাক হয়ে যায়, কারণ ১ ফিরে যায় ৩-এর যা বাকি ছিল তার কাছে। প্রতিটি নতুন ব্যতিক্রম ঠিক আগেরটার দিকে ফেরে, বাক্যের শুরুর দিকে নয়।"
          },
          {
            "en": "Then the verse. The angels excepted ala Lut from the criminal people, and then excepted his wife from ala Lut, so in the interpretation, al-Qurtubi says, she returns to the criminal people. Al-Baghawi states the same rule in one line and draws the same result: she was excepted from those to be saved, and so she was joined to those to be destroyed. The grammar traces her path through the sentence: counted out of the doomed with her household, then counted back in.",
            "bn": "এবার আয়াতে আসা যাক। ফেরেশতারা অপরাধী কওম থেকে আলা লূতকে বাদ দিলেন, তারপর আলা লূত থেকে বাদ দিলেন তাঁর স্ত্রীকে। কুরতুবী বলেন, ফলে অর্থের দিক থেকে সে ফিরে যায় অপরাধী কওমের দলে। বাগাভীও এক লাইনে একই নিয়ম বলে একই ফল টানেন: যারা রক্ষা পাবে তাদের থেকে তাকে বাদ দেওয়া হয়েছে, তাই সে যুক্ত হয়েছে ধ্বংসপ্রাপ্তদের সঙ্গে। বাক্যের ব্যাকরণই তার পথটা এঁকে দেয়। পরিবারের সঙ্গে প্রথমে সে ধ্বংসের তালিকা থেকে বাদ পড়ে, তারপর আবার সেই তালিকায় ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Decreed to Stay Behind",
          "bn": "পেছনে থাকার ফয়সালা"
        },
        "p": [
          {
            "en": "15:60 completes the speech: qaddarna innaha la-mina al-ghabirin. At-Tabari reads qaddarna as qada: Allah decreed concerning her that she is among those who remain, and then she is destroyed. Al-Qurtubi and al-Baghawi gloss it as qadayna, we decreed, and al-Qurtubi adds wa-katabna, and we wrote. Al-Qurtubi records that Abu Bakr and al-Mufaddal read qadarna, lightened, here and in an-Naml; al-Baghawi names Abu Bakr alone. Al-Qurtubi also cites al-Harawi that the light and doubled forms mean the same.",
            "bn": "১৫:৬০ আয়াত কথাটা শেষ করে: কাদ্দারনা ইন্নাহা লামিনাল গাবিরীন। তাবারী কাদ্দারনার অর্থ করেন কাদা, অর্থাৎ আল্লাহ তার ব্যাপারে ফয়সালা করেছেন যে সে পেছনে থেকে যাওয়াদের একজন, তারপর তাকে ধ্বংস করা হবে। কুরতুবী আর বাগাভী এর ব্যাখ্যা দেন কাদাইনা, আমরা ফয়সালা করেছি। কুরতুবী সঙ্গে যোগ করেন ওয়া কাতাবনা, আর আমরা লিখে রেখেছি। কুরতুবী জানান, আবু বকর ও মুফাদ্দাল এখানে আর সূরা আন-নামলে হালকা করে পড়েন কাদারনা। বাগাভী শুধু আবু বকরের নাম নেন। কুরতুবী হারাবীর কথাও আনেন: হালকা আর দ্বিত্ব, দুই রূপের অর্থ একই।"
          },
          {
            "en": "Who is the we? The English translation used here puts Allah in the bracket. The Muyassar keeps the angels as speakers: we decreed, by Allah's command, her destruction with those who remain in the punishment. The Bengali translation here makes the same move, with Allah's command in brackets. Either way the decree is Allah's. Al-ghabir, al-Qurtubi says, is the one who remains, and he cites a line of verse in which aghbar means the remnants of milk. Ibn Kathir glosses those who remain and are destroyed.",
            "bn": "এই আমরা কারা? এখানে ব্যবহৃত ইংরেজি অনুবাদ বন্ধনীতে আল্লাহর নাম বসিয়েছে। মুয়াসসার বক্তা হিসেবে ফেরেশতাদেরই রাখে: আমরা আল্লাহর হুকুমে ফয়সালা করেছি, আযাবে পেছনে থাকা লোকদের সঙ্গে তাকেও ধ্বংস করা হবে। এখানকার বাংলা অনুবাদও একই পথে গেছে, বন্ধনীতে আল্লাহর নির্দেশের কথা বলে। যেভাবেই পড়া হোক, ফয়সালা আল্লাহর। কুরতুবী বলেন, গাবির মানে যে বাকি থাকে। তিনি একটি কবিতার চরণ আনেন, যেখানে আগবার মানে দুধের অবশিষ্টাংশ। ইবন কাসীরের ব্যাখ্যা: যারা পেছনে থেকে যায় এবং ধ্বংস হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "She Pointed Out the Guests",
          "bn": "অতিথিদের খবর দিত যে"
        },
        "p": [
          {
            "en": "Why she was excepted, these verses do not say in so many words. The commentators fetched for them give one reason. Al-Qurtubi, at 15:60: she was a disbeliever, kafira, and so she joined the criminals in their destruction. The Muyassar calls her his disbelieving wife. Ibn Kathir's abridged English says only that she was one of those who were doomed. None of them, on these verses, tells what she did. For that one has to go where the Qur'an names her again.",
            "bn": "কেন তাকে বাদ দেওয়া হলো, এ আয়াতগুলো তা সরাসরি বলে না। এখানকার যে তাফসীরগুলো দেখা হয়েছে, সেগুলো একটাই কারণ দেয়। ১৫:৬০ আয়াতে কুরতুবী বলেন, সে ছিল কাফির, তাই ধ্বংসে সে অপরাধীদের সঙ্গে যুক্ত হলো। মুয়াসসার তাকে বলে লূতের কাফির স্ত্রী। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর শুধু বলে, সে ছিল ধ্বংস হতে যাওয়াদের একজন। এ আয়াতগুলোর আলোচনায় তাঁদের কেউ বলেন না সে কী করেছিল। তা জানতে যেতে হয় সেই আয়াতে, যেখানে কুরআন আবার তার কথা বলে।"
          },
          {
            "en": "That is 66:10, where the wife of Nuh and the wife of Lut are set out as an example for those who disbelieved: they were under two of Our righteous servants, fa-khanatahuma, and they betrayed them, and the two prophets availed them nothing against Allah. At-Tabari, on 66:10, relays from Ibn 'Abbas by several chains that the betrayal of Lut's wife was that she pointed out his guests. He relays from ad-Dahhak that no prophet's wife ever committed indecency; they betrayed them in religion.",
            "bn": "আয়াতটি ৬৬:১০। সেখানে কুফরির পথ যারা ধরেছে, তাদের দৃষ্টান্ত হিসেবে আল্লাহ পেশ করেন নূহ (আঃ)-এর স্ত্রী আর লূত (আঃ)-এর স্ত্রীকে। তারা ছিল আল্লাহর দুই নেককার বান্দার অধীনে, ফাখানাতাহুমা, তবু তারা তাঁদের সঙ্গে খিয়ানত করল। দুই নবী আল্লাহর কাছে তাদের কোনো কাজে আসেননি। ৬৬:১০ আয়াতের তাফসীরে তাবারী একাধিক সনদে ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন: লূতের স্ত্রীর খিয়ানত ছিল এই যে, সে তাঁর অতিথিদের খবর লোকদের জানিয়ে দিত। দাহহাক থেকে তিনি আনেন, কোনো নবীর স্ত্রী কখনো অশ্লীল কাজ করেনি। তারা খিয়ানত করেছিল দ্বীনের ব্যাপারে।"
          },
          {
            "en": "In another of at-Tabari's reports Sa'id ibn Jubayr, asked the same question, says she used to point out the guests, and that he had no knowledge about the wife of Nuh. Ibn Kathir's abridged English on 66:10 reads the betrayal as one of faith, since they did not accept the message their husbands brought, and adds that she would inform the people of the city whenever her husband had a guest. These explain 66:10 and come from a Companion and Successors, not from the Prophet ﷺ.",
            "bn": "তাবারীর আরেক বর্ণনায় সাঈদ ইবন জুবাইরকে একই প্রশ্ন করা হলে তিনি বলেন, লূতের স্ত্রী অতিথিদের খবর দিয়ে দিত। আর নূহের স্ত্রীর ব্যাপারে তিনি বলেন, এ বিষয়ে আমার জানা নেই। ৬৬:১০ আয়াতে ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর খিয়ানতকে ঈমানের খিয়ানত বলে পড়ে, কারণ স্বামীরা যে বার্তা এনেছিলেন তারা তা কবুল করেনি। সঙ্গে যোগ করে, স্বামীর ঘরে অতিথি এলেই সে শহরের লোকদের জানিয়ে দিত। এসব কথা ৬৬:১০ আয়াতের ব্যাখ্যা। এসেছে একজন সাহাবী ও কয়েকজন তাবেঈ থেকে, নবী ﷺ থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibrahim Pleads for the Town",
          "bn": "জনপদের জন্য ইবরাহীমের মিনতি"
        },
        "p": [
          {
            "en": "As-Sa'di carries the scene a step past the verse. When the angels named the town, Ibrahim (AS) began to argue with the messengers over its destruction and to go back over it with them, until he was told, in the words of 11:76: O Ibrahim, turn away from this; the command of your Lord has come, and there will reach them a punishment that cannot be turned back. Then they left him. The Qur'an itself, in 11:74 and 11:75, calls him forbearing, tender-hearted and ever-turning to Allah.",
            "bn": "সা'দী দৃশ্যটাকে আয়াত পেরিয়ে আরেক ধাপ এগিয়ে নেন। ফেরেশতারা জনপদের নাম বলার পর ইবরাহীম (আঃ) তার ধ্বংস নিয়ে প্রেরিতদের সঙ্গে তর্ক শুরু করলেন, বারবার কথাটা তাঁদের কাছে ফিরিয়ে আনলেন। শেষে তাঁকে বলা হলো, ১১:৭৬ আয়াতের ভাষায়: হে ইবরাহীম, এ থেকে বিরত হও। তোমার রবের হুকুম এসে গেছে, আর তাদের উপর এমন আযাব আসছে যা ফেরানো যাবে না। তারপর তাঁরা তাঁর কাছ থেকে চলে গেলেন। কুরআন নিজেই ১১:৭৪ ও ১১:৭৫ আয়াতে তাঁকে বলেছে সহনশীল, কোমলহৃদয় আর বারবার আল্লাহমুখী।"
          },
          {
            "en": "Surah al-'Ankabut gives his first concern in his own words. In 29:32 he says, within it is Lut, and they answer, we know better who is in it; we will surely save him and his family, except his wife. His worry was for the believer inside the town, and the answer to it is the very exception of 15:59. Ibn Kathir's abridged English places Ibrahim's question about their errand after he had calmed from the excitement of the good news of a son.",
            "bn": "সূরা আল-আনকাবূতে তাঁর প্রথম দুশ্চিন্তাটা আসে তাঁর নিজের মুখে। ২৯:৩২ আয়াতে তিনি বলেন, সেখানে তো লূত আছেন। তাঁরা উত্তর দেন, সেখানে কে আছে আমরা ভালো জানি। আমরা অবশ্যই তাঁকে আর তাঁর পরিবারকে বাঁচাব, তবে তাঁর স্ত্রীকে নয়। তাঁর চিন্তা ছিল জনপদের ভেতরে থাকা মুমিনকে নিয়ে, আর তার জবাব হুবহু ১৫:৫৯ আয়াতের ব্যতিক্রমটাই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বলে, পুত্রের সুসংবাদের উত্তেজনা থিতিয়ে আসার পরই ইবরাহীম (আঃ) তাঁদের আগমনের কারণ জিজ্ঞেস করেছিলেন।"
          },
          {
            "en": "The same shape recurs across the Qur'an's tellings: him and his family, all of them, except an old woman among those who remained, in 26:170 and 26:171 and again in 37:134 and 37:135; him and his family except his wife, in 7:83 and 27:57. No tafsir fetched for 15:59 attaches a hadith of the Prophet ﷺ to it, and none gives an occasion of revelation for it. The verse belongs to the flow of the story, one clause inside the angels' answer.",
            "bn": "কুরআনের বিভিন্ন বর্ণনায় একই গড়ন ফিরে ফিরে আসে। ২৬:১৭০ ও ২৬:১৭১ আয়াতে, আবার ৩৭:১৩৪ ও ৩৭:১৩৫ আয়াতে: তাঁকে আর তাঁর পরিবারের সবাইকে, তবে পেছনে থাকা এক বৃদ্ধাকে বাদে। ৭:৮৩ ও ২৭:৫৭ আয়াতে: তাঁকে আর তাঁর পরিবারকে, তবে তাঁর স্ত্রীকে বাদে। ১৫:৫৯ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করে না, কোনো শানে নুযূলও বলে না। আয়াতটি কাহিনির ধারার অংশ, ফেরেশতাদের জবাবের ভেতরের একটি অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Rescue, Not a Sorting",
          "bn": "নাজাতের কাহিনি, বাছাইয়ের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: a judgement Allah sent on one people of the past, and a rescue He made for those of Lut's house who believed. It licenses nothing against any living person or community. It names no one today as the criminals of 15:58, and it gives no one the right to treat a neighbour, a relative or a spouse as the wife of 15:60. The decree in it was Allah's, carried by angels and announced to a prophet. No reader inherits it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু তাতে আছে: অতীতের একটি জাতির উপর আল্লাহর পাঠানো ফয়সালা, আর লূত (আঃ)-এর ঘরের মুমিনদের জন্য তাঁর দেওয়া নাজাত। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। ১৫:৫৮ আয়াতের অপরাধী বলে আজকের কাউকে সে চিহ্নিত করে না। প্রতিবেশী, আত্মীয় বা জীবনসঙ্গীকে ১৫:৬০ আয়াতের সেই স্ত্রীর জায়গায় বসানোর অধিকারও কাউকে দেয় না। ফয়সালাটা ছিল আল্লাহর, ফেরেশতারা তা বহন করেছেন, জানানো হয়েছে এক নবীকে। কোনো পাঠক তার উত্তরাধিকারী নন।"
          },
          {
            "en": "What the verse does hand the reader is a measure for himself. Lut's wife lived as close to a prophet as anyone could, and closeness did not count. The believers of that town were a single house, and their small number did not count against them. The exception is drawn along the line of faith. A reader who lives in a good house can thank Allah for it and still ask whether the faith in it is his own, and, when hardship is announced, look first, as Ibrahim (AS) did, for the believer inside it.",
            "bn": "আয়াতটি পাঠকের হাতে যা তুলে দেয়, তা নিজেকে মাপার একটা মাপকাঠি। লূতের স্ত্রী একজন নবীর যত কাছে থাকা সম্ভব, তত কাছেই থাকত। তবু সেই নৈকট্য কোনো কাজে আসেনি। আবার সেই জনপদের মুমিনরা ছিলেন মাত্র একটি ঘর, অথচ সংখ্যায় কম হওয়াটা তাঁদের বিপক্ষে যায়নি। ব্যতিক্রমের রেখা টানা হয়েছে ঈমান ধরে। ভালো ঘরে যিনি থাকেন, তিনি এর জন্য আল্লাহর শুকরিয়া আদায় করতে পারেন, আবার নিজেকে জিজ্ঞেসও করতে পারেন: এ ঘরের ঈমানটা কি আমার নিজের? আর বিপদের খবর এলে ইবরাহীম (আঃ)-এর মতো আগে খুঁজতে পারেন, তার ভেতরে কোন মুমিন আছেন।"
          }
        ]
      }
    ]
  },
  "15:61": {
    "sections": [
      {
        "h": {
          "en": "Five Words Turn the Scene",
          "bn": "পাঁচ শব্দে দৃশ্যবদল"
        },
        "p": [
          {
            "en": "Fa-lamma ja'a Ala Lutin al-mursalun: and when the messengers came to the family of Lut. Five Arabic words, and the speech that filled 15:57 to 15:60 is over. There the messengers stood before Ibrahim (AS), answered his question about their errand, and named the people they were sent to and the household that would be spared. Now, with a single fa, the surah carries them from his house to that of Lut (AS). Nothing is said of the road between, how long it took, or the hour of their arrival.",
            "bn": "ফালাম্মা জাআ আলা লূতিনিল মুরসালূন: আর যখন প্রেরিতরা লূতের পরিবারের কাছে এলেন। আরবিতে মাত্র পাঁচটি শব্দ। ১৫:৫৭ থেকে ১৫:৬০ পর্যন্ত যে কথোপকথন চলছিল, তা এখানে শেষ। সেখানে প্রেরিতরা ইবরাহীম (আঃ)-এর সামনে দাঁড়িয়ে তাঁর প্রশ্নের জবাব দিয়েছিলেন, জানিয়েছিলেন কোন জাতির কাছে তাঁদের পাঠানো হয়েছে আর কোন পরিবারকে রক্ষা করা হবে। এবার একটিমাত্র 'ফা' দিয়ে সূরা তাঁদের নিয়ে যায় ইবরাহীমের ঘর থেকে লূত (আঃ)-এর ঘরে। মাঝের পথ কত লম্বা ছিল, কত সময় লেগেছিল, কোন প্রহরে তাঁরা পৌঁছালেন, এর কিছুই বলা হয়নি।"
          },
          {
            "en": "The verse is not a full sentence either. Lamma, when, opens a clause that waits for its answer, and the answer comes only in 15:62: qala, he said. The commentators treat the two verses as one thought. As-Sa'di heads his comment as the explanation of the two verses, 61 and 62, and quotes them as one sentence, and the Muyassar's single gloss covers both. Read this way, 15:61 sets a stage. Someone arrives, and the next thing the Qur'an records is the host's first words.",
            "bn": "আয়াতটি নিজে একটি পূর্ণ বাক্যও নয়। 'লাম্মা' অর্থ যখন। এ শব্দ এমন এক অংশ শুরু করে, যার জবাব আসা বাকি থাকে। জবাব আসে ১৫:৬২ আয়াতে গিয়ে: কালা, সে বলল। তাফসীরকারেরাও দুই আয়াতকে এক ভাবনা হিসেবে পড়েন। সা'দী তাঁর আলোচনার শিরোনাম দেন ৬১ ও ৬২, এই দুই আয়াতের তাফসীর, আর দুটিকে এক বাক্য হিসেবেই উদ্ধৃত করেন। মুয়াসসারের একটিমাত্র ব্যাখ্যাও দুটি আয়াতকে একসঙ্গে ধরে। এভাবে পড়লে ১৫:৬১ শুধু মঞ্চ সাজায়। কেউ এসে পৌঁছান, আর এরপর কুরআন যা লিপিবদ্ধ করে তা গৃহকর্তার প্রথম কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here by Their Errand",
          "bn": "পরিচয় এখানে কাজের নামে"
        },
        "p": [
          {
            "en": "The last word is the subject: al-mursalun, the ones sent. The verse puts the object first, Ala Lutin, and holds back who came until the end. It gives them no new name. Al-mursalun, with the definite article, reads as the visitors already met in this surah. In 15:57 Ibrahim (AS) addressed them as ayyuha al-mursalun, O messengers, and in 15:58 they answered inna ursilna, we have been sent. The title in 15:61 is the title they carried there, so the reader recognises them at once.",
            "bn": "শেষ শব্দটিই কর্তা: আল-মুরসালূন, যাঁদের পাঠানো হয়েছে। আয়াত আগে বলে কার কাছে, আলা লূত, আর কে এলেন তা রেখে দেয় একেবারে শেষে। নতুন কোনো নামও দেয় না। নির্দিষ্টবাচক 'আল' যুক্ত আল-মুরসালূন শব্দে বোঝা যায়, এঁরা সেই অতিথিরাই, যাঁদের সঙ্গে সূরায় আগেই দেখা হয়েছে। ১৫:৫৭ আয়াতে ইবরাহীম (আঃ) তাঁদের ডেকেছিলেন আইয়ুহাল মুরসালূন, হে প্রেরিতরা। ১৫:৫৮ আয়াতে তাঁরা জবাব দিয়েছিলেন ইন্না উরসিলনা, আমাদের পাঠানো হয়েছে। ১৫:৬১ আয়াতে সেই উপাধিই ফিরে এসেছে, তাই পাঠক তাঁদের সঙ্গে সঙ্গে চিনে ফেলেন।"
          },
          {
            "en": "The surah first brought the same visitors in under another name. It opens their story in 15:51 with wa nabbi'hum 'an dayfi Ibrahim, and inform them about the guests of Ibrahim. In that scene they are named by the house that received them. At Lut's door the narration names them by their mission instead. Later in this telling Lut (AS) gives them the first name again: in 15:68 he tells the townsmen, inna ha'ula'i dayfi, these are my guests. Guests to those who host them, messengers of Him who sent them.",
            "bn": "এই অতিথিদের সূরা প্রথম এনেছিল অন্য নামে। ১৫:৫১ আয়াতে তাঁদের কাহিনি শুরু হয় এভাবে: ওয়া নাব্বি'হুম আন দাইফি ইবরাহীম, তাদের ইবরাহীমের মেহমানদের খবর জানিয়ে দাও। সে দৃশ্যে তাঁদের পরিচয় যে ঘর তাঁদের আপ্যায়ন করেছে সেই ঘরের নামে। লূতের দরজায় এসে বর্ণনা তাঁদের পরিচয় দেয় তাঁদের দায়িত্বের নামে। পরে এই বর্ণনাতেই লূত (আঃ) আবার প্রথম নামটি ফিরিয়ে আনেন। ১৫:৬৮ আয়াতে তিনি শহরের লোকদের বলেন, ইন্না হাউলাই দাইফী, এরা আমার মেহমান। যে ঘর তাঁদের আশ্রয় দেয় তার কাছে তাঁরা মেহমান, আর যিনি পাঠিয়েছেন তাঁর কাছে প্রেরিত।"
          },
          {
            "en": "The move itself is the verse's work. One group of messengers carried two pieces of news: a son for Ibrahim, and ruin for a town. The first was delivered in 15:53, the good tidings of a learned boy. The second was only announced to Ibrahim, and now its bearers have reached the place where it will fall. The surah marks the change with no fresh introduction and no new name. It keeps the same word, so the reader watches the same envoys turn from a house of good news to a town under judgement.",
            "bn": "এক জায়গা থেকে আরেক জায়গায় সরে যাওয়াটাই এ আয়াতের আসল কাজ। একই প্রেরিতদের হাতে ছিল দুটি খবর। একটি ইবরাহীমের জন্য পুত্রের সুসংবাদ, অন্যটি এক জনপদের ধ্বংসের ঘোষণা। প্রথমটি দেওয়া হয়ে গেছে ১৫:৫৩ আয়াতে, এক জ্ঞানী পুত্রের সুসংবাদ হিসেবে। দ্বিতীয়টি ইবরাহীমকে কেবল জানানো হয়েছিল। এবার তার বাহকেরা পৌঁছে গেছেন সেখানে, যেখানে তা নেমে আসবে। এই পালাবদলের জন্য সূরা নতুন কোনো ভূমিকা দেয় না, নতুন নামও দেয় না। একই শব্দ ধরে রাখে, যাতে পাঠক দেখতে পান, সেই একই দূতেরা সুসংবাদের ঘর ছেড়ে চলেছেন বিচারের মুখে দাঁড়ানো এক জনপদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses That Pass Quickly",
          "bn": "দ্রুত পেরিয়ে যাওয়া ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The commentators fetched for this verse say little about it, and what they say is plain. At-Tabari writes: when the messengers of Allah came to Ala Lut, Lut did not recognise them, ankarahum Lut fa-lam ya'rifhum. He changes ja'a into ata, both meaning came, and turns al-mursalun into rusulu-llah, the messengers of Allah, naming the One who sent them. Then, in the same breath, he passes to Lut's response, which the Qur'an gives in the next verse.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, সেগুলো এখানে অল্প কথা বলে, আর যা বলে তা সরল। তাবারী লেখেন: আল্লাহর রাসূলেরা যখন লূত পরিবারের কাছে এলেন, লূত তাঁদের চিনতে পারলেন না, আনকারাহুম লূত ফালাম ইয়া'রিফহুম। তিনি জাআ ক্রিয়াটিকে বদলে লেখেন আতা, দুটোরই অর্থ এলেন। আল-মুরসালূনকে লেখেন রুসুলুল্লাহ, আল্লাহর রাসূলেরা, ফলে কে পাঠিয়েছেন তা স্পষ্ট হয়ে যায়। তারপর একই নিঃশ্বাসে তিনি চলে যান লূতের প্রতিক্রিয়ায়, যা কুরআন দিয়েছে পরের আয়াতে।"
          },
          {
            "en": "Ibn Kathir's Arabic is a single line: Allah tells of Lut when the angels came to him in the form of young men with handsome faces, fi surati shababin hisani al-wujuh, and entered upon him in his house, fa-dakhalu 'alayhi darahu. His abridged English says the same and moves straight to Lut's words. The Muyassar writes: when the angels, the ones sent, reached Lut, he said to them, you are a people not known to me. As-Sa'di quotes the verse and comments only on Lut's reply.",
            "bn": "ইবন কাসীরের আরবি তাফসীর একটিমাত্র লাইন। আল্লাহ লূতের কথা জানাচ্ছেন, যখন ফেরেশতারা সুন্দর চেহারার যুবকের রূপ ধরে তাঁর কাছে এলেন, ফী সূরাতি শাবাবিন হিসানিল উজূহ, আর তাঁর বাড়িতে তাঁর কাছে প্রবেশ করলেন, ফাদাখালূ আলাইহি দারাহু। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরও একই কথা বলে সোজা চলে যায় লূতের কথায়। মুয়াসসার লেখে: প্রেরিত ফেরেশতারা যখন লূতের কাছে পৌঁছালেন, তিনি তাঁদের বললেন, আপনারা আমার অচেনা লোক। সা'দী আয়াতটি উদ্ধৃত করেন, আর ব্যাখ্যা দেন কেবল লূতের জবাবের।"
          },
          {
            "en": "Two of the files have nothing of their own. Al-Qurtubi's text for this verse states that there is no commentary on it, and al-Baghawi's simply repeats the verse. A five-word verse that brings visitors to a door raises few questions of wording, and most of what these commentators say about the scene sits on the verses that follow: what Lut said to the strangers, what they told him, and what he was ordered to do. Those belong to 15:62 to 15:66, and this page leaves them there.",
            "bn": "দুটি তাফসীরে এ আয়াতে নিজস্ব কিছু নেই। কুরতুবীর এ আয়াতের পাঠে লেখা আছে, এর কোনো তাফসীর নেই। বাগাভী শুধু আয়াতটিই আবার উল্লেখ করেন। যে পাঁচ শব্দের আয়াত অতিথিদের দরজায় এনে দাঁড় করায়, তার শব্দ নিয়ে প্রশ্ন ওঠে কম। এই তাফসীরকারেরা দৃশ্যটি নিয়ে যা বলেন, তার বেশির ভাগ পরের আয়াতগুলোয়: লূত অচেনা লোকদের কী বললেন, তাঁরা তাঁকে কী জানালেন, আর তাঁকে কী করার নির্দেশ দেওয়া হলো। সেসব ১৫:৬২ থেকে ১৫:৬৬ আয়াতের বিষয়, এই লেখা সেগুলো সেখানেই রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Young Men Inside a House",
          "bn": "ঘরের ভেতরে সুদর্শন যুবকেরা"
        },
        "p": [
          {
            "en": "Of the details the sources add, Ibn Kathir's are the fullest. The verse says only that the sent ones came. Ibn Kathir names them as angels, describes the form they took, young men with handsome faces, and places the meeting inside a building: they entered Lut's dar, his house. The Muyassar also names them angels. At-Tabari keeps to the verse's own word, rusul, messengers, and says nothing of how they looked. Ibn Kathir gives his description without a chain, and no other file fetched here adds to it.",
            "bn": "উৎসগুলো যেসব খুঁটিনাটি যোগ করে, তার মধ্যে ইবন কাসীরের বর্ণনাই সবচেয়ে বিস্তারিত। আয়াত শুধু বলে, প্রেরিতরা এলেন। ইবন কাসীর তাঁদের ফেরেশতা বলে চিহ্নিত করেন, তাঁরা কোন রূপে এসেছিলেন তা বলেন, সুন্দর চেহারার যুবক। আর সাক্ষাতের জায়গা দেখান একটি বাড়ির ভেতরে: তাঁরা লূতের দার, অর্থাৎ বাড়িতে প্রবেশ করলেন। মুয়াসসারও তাঁদের ফেরেশতা বলে। তাবারী থাকেন আয়াতের নিজের শব্দের কাছাকাছি, রুসুল, রাসূলেরা, আর তাঁদের চেহারা নিয়ে কিছুই বলেন না। ইবন কাসীর বর্ণনাটি দেন কোনো সনদ ছাড়া, আর এখানে দেখা অন্য কোনো তাফসীর তাতে কিছু যোগ করে না।"
          },
          {
            "en": "The verse does not say why Lut failed to know them, and the sources fetched here do not join his not knowing them to their human form as cause and effect. A reader may hold the two side by side and see how a prophet could have angels under his roof and not know who stood before him. But al-Hijr's own interest is narrower. It records the arrival and the host's word, and leaves the reader, who knows more than the host, to feel the distance between what was seen and what was there.",
            "bn": "লূত কেন তাঁদের চিনতে পারলেন না, আয়াত তা বলে না। এখানে দেখা উৎসগুলোও তাঁর না চেনা আর অতিথিদের মানুষের রূপকে কারণ ও ফল হিসেবে জোড়া লাগায় না। পাঠক চাইলে দুটি কথা পাশাপাশি রেখে ভাবতে পারেন, একজন নবীর ঘরে ফেরেশতারা আছেন, অথচ সামনে কারা দাঁড়িয়ে তা তিনি জানেন না। তবে সূরা হিজরের নিজের মনোযোগ এর চেয়ে সরু। সে শুধু আগমন আর গৃহকর্তার কথাটুকু লিখে রাখে। আর পাঠককে, যিনি গৃহকর্তার চেয়ে বেশি জানেন, অনুভব করতে দেয় চোখে যা দেখা গেল আর আসলে যা ছিল, তার মাঝের দূরত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "To the Household, Through Lut",
          "bn": "পরিবারের কাছে, লূতের মাধ্যমে"
        },
        "p": [
          {
            "en": "The verse says the messengers came to Ala Lut, the family or people of Lut, not to Lut by name. Who exactly that word covers is a question the commentators answer at 15:59, where they differ over whether it means his household or those who followed his religion. That page sets out their positions, and they are not retold here. At 15:61 the glosses do something simpler. Ibn Kathir and the Muyassar write that the angels came to Lut himself, and at-Tabari keeps Ala Lut but makes Lut the person who did not know them.",
            "bn": "আয়াত বলে, প্রেরিতরা এলেন আলা লূতের কাছে, অর্থাৎ লূতের পরিবার বা লোকজনের কাছে, নাম ধরে শুধু লূতের কাছে নয়। শব্দটি ঠিক কাদের বোঝায়, সে প্রশ্নের জবাব তাফসীরকারেরা দিয়েছেন ১৫:৫৯ আয়াতে। সেখানে তাঁদের মতভেদ আছে: এর অর্থ তাঁর ঘরের লোক, নাকি যাঁরা তাঁর দ্বীন অনুসরণ করত। সে আলোচনা সেই আয়াতের লেখায় আছে, এখানে আবার বলা হচ্ছে না। ১৫:৬১ আয়াতে ব্যাখ্যাগুলো আরও সহজ কাজ করে। ইবন কাসীর ও মুয়াসসার লেখেন, ফেরেশতারা এলেন লূতের নিজের কাছে। তাবারী আলা লূত শব্দটি রাখেন, তবে যিনি তাঁদের চিনলেন না, তিনি লূত।"
          },
          {
            "en": "So in every gloss the household is where the visitors arrive, and Lut is the one who answers for it. The verse shows the same pattern: the arrival is at Ala Lut, but the verb that answers it in 15:62 is singular, qala, he said. The house receives; its head speaks. The small shift fits the rest of the scene. The commands of 15:65 are given to Lut alone: to set out with his family by night, to follow behind them, and to let no one among them look back.",
            "bn": "প্রতিটি ব্যাখ্যায় তাই অতিথিরা পৌঁছান পরিবারের কাছে, আর পরিবারের হয়ে কথা বলেন লূত। আয়াতের গঠনেও একই ছবি। আগমন আলা লূতের কাছে, কিন্তু ১৫:৬২ আয়াতে যে ক্রিয়া তার জবাব দেয় তা একবচন, কালা, সে বলল। ঘর অতিথি গ্রহণ করে, আর ঘরের কর্তা কথা বলেন। ছোট এই বদল দৃশ্যের বাকি অংশের সঙ্গে মিলে যায়। ১৫:৬৫ আয়াতের নির্দেশগুলো দেওয়া হয়েছে একা লূতকে: রাতের একাংশে পরিবার নিয়ে বেরিয়ে পড়তে, তাদের পেছনে পেছনে চলতে, আর তাদের কেউ যেন পেছনে ফিরে না তাকায়, তা দেখতে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Arrival, Three Tellings",
          "bn": "এক আগমন, তিন বর্ণনা"
        },
        "p": [
          {
            "en": "The Qur'an tells this arrival three times. Surah Hud, in 11:77, has wa-lamma ja'at rusuluna Lutan si'a bihim wa daqa bihim dhar'an: and when Our messengers came to Lut, he was anguished for them and felt for them great discomfort. Surah al-'Ankabut repeats almost the same words in 29:33, opening with wa-lamma an ja'at. Al-Hijr's version is the shortest of the three, and it differs from the other two in nearly every part.",
            "bn": "এই আগমনের কথা কুরআন বলেছে তিনবার। সূরা হূদের ১১:৭৭ আয়াতে আছে: ওয়া লাম্মা জাআত রুসুলুনা লূতান সীআ বিহিম ওয়া দাকা বিহিম যারআ। অর্থাৎ আমার প্রেরিতরা যখন লূতের কাছে এলেন, তিনি তাঁদের জন্য বিচলিত হলেন, তাঁদের নিয়ে মন ভীষণ অস্থির হলো। সূরা আনকাবূতের ২৯:৩৩ আয়াত প্রায় একই শব্দ আবার বলে, শুরু হয় ওয়া লাম্মা আন জাআত দিয়ে। তিন বর্ণনার মধ্যে সূরা হিজরেরটি সবচেয়ে ছোট। আর অন্য দুটির সঙ্গে প্রায় প্রতিটি অংশেই তার পার্থক্য আছে।"
          },
          {
            "en": "In Hud and al-'Ankabut the visitors are rusuluna, Our messengers, with Allah speaking of them as His own; here they are al-mursalun, under the title from Ibrahim's scene. There they come to Lutan, to Lut himself; here to Ala Lut, to his household. There the word order puts the messengers first and Lut after; here the household comes first and the messengers last. And there the answer to lamma is Lut's distress, si'a bihim; here the answer is his speech in 15:62.",
            "bn": "হূদ ও আনকাবূতে অতিথিরা রুসুলুনা, আমার প্রেরিতরা। আল্লাহ সেখানে তাঁদের কথা বলছেন নিজের দূত হিসেবে। এখানে তাঁরা আল-মুরসালূন, ইবরাহীমের দৃশ্য থেকে আসা উপাধিতে। সেখানে তাঁরা আসেন লূতান, অর্থাৎ লূতের নিজের কাছে। এখানে আসেন আলা লূতের কাছে, তাঁর পরিবারের কাছে। সেখানে শব্দের ক্রমে প্রেরিতরা আগে, লূত পরে। এখানে পরিবার আগে, প্রেরিতরা একেবারে শেষে। আর সেখানে লাম্মার জবাব লূতের অস্থিরতা, সীআ বিহিম। এখানে জবাব তাঁর মুখের কথা, যা আসে ১৫:৬২ আয়াতে।"
          },
          {
            "en": "None of this means the tellings disagree. Each surah chooses which side of one moment to show. Hud and al-'Ankabut look inside Lut (AS), at the anguish and discomfort he felt on his visitors' account; Hud adds his words, this is a trying day. Al-Hijr keeps his inner state out of view and gives only what he said to them. It also opens with fa, binding the arrival tightly to the speech before it, where the other two open with wa. Read together, the three show one scene from more than one side.",
            "bn": "এর মানে এই নয় যে বর্ণনাগুলো পরস্পরবিরোধী। একই মুহূর্তের কোন দিকটি দেখানো হবে, প্রতিটি সূরা তা বেছে নেয়। হূদ ও আনকাবূত তাকায় লূত (আঃ)-এর ভেতরের দিকে, অতিথিদের কারণে তাঁর মনে যে অস্থিরতা আর অস্বস্তি জেগেছিল সেদিকে। হূদ তাঁর মুখের কথাও যোগ করে: আজ বড় কঠিন দিন। হিজর তাঁর মনের অবস্থা আড়ালে রাখে, দেয় শুধু অতিথিদের উদ্দেশে বলা কথাটুকু। এ সূরা শুরু করে 'ফা' দিয়ে, যা আগমনকে আগের কথোপকথনের সঙ্গে শক্ত করে বেঁধে দেয়। অন্য দুটি শুরু হয় 'ওয়া' দিয়ে। তিনটি একসঙ্গে পড়লে একই দৃশ্য কয়েক দিক থেকে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Step in the Story Only",
          "bn": "কাহিনির একটি ধাপমাত্র"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith of the Prophet ﷺ to it, so none is cited here. None gives an occasion of revelation either; the verse is one step in the story of the guests that begins at 15:51 and reaches the overturning of the town in 15:74. The Ma'arif al-Qur'an file returned for this verse covers 15:48 to 15:57, on other matters, and is set aside. What the townspeople did when they heard of the visitors, and what came at sunrise, belong to 15:67 and 15:73.",
            "bn": "এ আয়াতের যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। কোনো শানে নুযূলও কেউ দেননি। আয়াতটি মেহমানদের কাহিনির একটি ধাপ, যে কাহিনি শুরু হয় ১৫:৫১ আয়াতে আর পৌঁছায় ১৫:৭৪ আয়াতে জনপদ উল্টে দেওয়া পর্যন্ত। এ আয়াতের জন্য মাআরিফুল কুরআনের যে অংশ এসেছে, তা ১৫:৪৮ থেকে ১৫:৫৭ আয়াতের অন্য বিষয় নিয়ে, তাই তা বাদ রাখা হয়েছে। অতিথিদের খবর শুনে শহরের লোকেরা কী করল, আর সূর্যোদয়ে কী এল, তা ১৫:৬৭ ও ১৫:৭৩ আয়াতের বিষয়।"
          },
          {
            "en": "This needs saying plainly. The people these messengers came to judge are described in the following verses as the text describes them, and their end was Allah's judgement, carried by His messengers and reported in His Book. The verse describes what it describes. It licenses nothing against any living person or community, and it makes no reader into an envoy sent against a town. What reaches Lut's household in 15:61 is a decree from Allah, not a task handed to anyone who reads about it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই প্রেরিতরা যে জাতির বিচার নিয়ে এসেছিলেন, পরের আয়াতগুলো তাদের যেভাবে বর্ণনা করেছে, তারা ঠিক সেভাবেই বর্ণিত। তাদের পরিণতি ছিল আল্লাহর ফয়সালা, তাঁর প্রেরিতরা তা বহন করেছেন, আর তাঁর কিতাব তা জানিয়েছে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। কোনো পাঠককে কোনো জনপদের বিরুদ্ধে পাঠানো দূতও বানায় না। ১৫:৬১ আয়াতে লূতের পরিবারের কাছে যা পৌঁছায়, তা আল্লাহর ফয়সালা, পাঠকের হাতে তুলে দেওয়া কোনো দায়িত্ব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Visitors Not Yet Recognised",
          "bn": "যে অতিথিদের এখনো চেনা হয়নি"
        },
        "p": [
          {
            "en": "The verse leaves a reader standing where the host stands. In Ibn Kathir's picture Lut (AS) has in his house people he does not know, and the reader knows what he does not: these are the messengers of Allah, and with them come both his own rescue and the end of a town. The meaning of the visit was complete from the moment they arrived; only its recognition waited. Many arrivals in a life are like that. A meeting, a letter, a hardship comes through an ordinary door, and what it carries is not yet visible.",
            "bn": "আয়াতটি পাঠককে দাঁড় করায় গৃহকর্তার জায়গায়। ইবন কাসীরের ছবিতে লূত (আঃ)-এর ঘরে এমন লোক, যাঁদের তিনি চেনেন না। পাঠক জানেন যা তিনি জানেন না: এঁরা আল্লাহর প্রেরিত, আর এঁদের সঙ্গে এসেছে তাঁর নিজের মুক্তি এবং এক জনপদের সমাপ্তি। অতিথিরা আসামাত্রই আগমনের অর্থ পূর্ণ ছিল, দেরি হচ্ছিল কেবল চিনতে। জীবনের অনেক আগমনই এমন। কোনো সাক্ষাৎ, কোনো চিঠি, কোনো কষ্ট সাধারণ দরজা দিয়ে ঢোকে, আর তার ভেতরে কী আছে তা তখনো চোখে পড়ে না।"
          },
          {
            "en": "What the scene asks is not that a reader guess every visitor's secret. It asks for faith and decent conduct while the meaning is still hidden. Lut's later words in 15:68, these are my guests, so do not shame me, show a host who stands by those under his roof. A believer can carry that habit into an ordinary week: to receive what comes, people and events alike, with trust in the One who sends them, and to wait for Allah to make plain, in His time, what each arrival held.",
            "bn": "দৃশ্যটি পাঠকের কাছে প্রত্যেক অতিথির গোপন কথা আন্দাজ করার দাবি রাখে না। দাবি রাখে, অর্থ আড়ালে থাকতেই ঈমান আর ভদ্র আচরণ ধরে রাখার। ১৫:৬৮ আয়াতে লূতের পরের কথা, এরা আমার মেহমান, কাজেই আমাকে লাঞ্ছিত কোরো না, দেখায় এমন এক গৃহকর্তাকে, যিনি নিজের ছাদের নিচে থাকা মানুষের পাশে দাঁড়ান। একজন মুমিন এই অভ্যাস নিয়ে যেতে পারেন তাঁর সাধারণ দিনগুলোতে। মানুষ হোক বা ঘটনা, যা আসে তা গ্রহণ করবেন যিনি পাঠান তাঁর উপর ভরসা রেখে। আর অপেক্ষা করবেন, প্রতিটি আগমনের ভেতরে কী ছিল, আল্লাহ তা নিজের সময়ে স্পষ্ট করে দেবেন।"
          }
        ]
      }
    ]
  },
  "15:63": {
    "sections": [
      {
        "h": {
          "en": "Guests He Did Not Know",
          "bn": "অচেনা অতিথিদের জবাব"
        },
        "p": [
          {
            "en": "This verse is the angels' first answer to Lut (AS) in al-Hijr. In 15:61 the messengers arrive at the family of Lut, and in 15:62 he says to them, Indeed, you are people unknown. Ibn Kathir's abridged English commentary, which takes 15:61 to 15:64 together as a single passage, says the angels came to Lut in the form of young men with handsome faces, and that he said those words when they entered his home. Their reply is seven Arabic words: qalu bal ji'naka bima kanu fihi yamtarun.",
            "bn": "আল-হিজরে লূত (আঃ)-কে দেওয়া ফেরেশতাদের প্রথম জবাব এই আয়াত। ১৫:৬১ আয়াতে প্রেরিতরা লূতের পরিবারের কাছে আসেন, আর ১৫:৬২ আয়াতে তিনি তাঁদের বলেন, আপনাদের তো অপরিচিত লোক মনে হচ্ছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬১ থেকে ১৫:৬৪ পর্যন্ত এক অংশ হিসেবে পড়ে। সেখানে বলা হয়েছে, ফেরেশতারা সুদর্শন তরুণের রূপে লূতের কাছে এসেছিলেন, আর তাঁরা ঘরে ঢুকলে তিনি ওই কথা বলেন। তাঁদের জবাব আরবিতে সাতটি শব্দ: কালূ বাল জি'নাকা বিমা কানূ ফীহি ইয়ামতারূন।"
          },
          {
            "en": "The reader already knows what Lut does not. A few verses earlier, in 15:58 to 15:60, the same messengers told Ibrahim (AS) that they had been sent to a people of criminals, and that the family of Lut would be saved, except his wife. Lut sees strangers; the reader sees the errand. The night itself, the crowd at the door and the order to leave, is read closely in the article on 11:81 and is not retold here. This page stays with one sentence and the one thing it names.",
            "bn": "লূত (আঃ) যা জানেন না, পাঠক তা আগেই জানেন। কয়েক আয়াত আগে, ১৫:৫৮ থেকে ১৫:৬০ আয়াতে, এই প্রেরিতরাই ইবরাহীম (আঃ)-কে বলেছিলেন, তাঁরা এক অপরাধী জাতির কাছে প্রেরিত। লূতের পরিবার রক্ষা পাবে, তবে তাঁর স্ত্রী নয়। লূত দেখছেন কয়েকজন অচেনা মানুষ, আর পাঠক দেখছেন তাঁদের আসল কাজ। সেই রাত, দরজায় ভিড় আর বেরিয়ে পড়ার আদেশ, এসবের বিস্তারিত পাঠ আছে ১১:৮১ আয়াতের প্রবন্ধে। এখানে তা আর বলা হবে না। এ লেখা থাকবে একটি বাক্য আর তার বলা একটি জিনিসের সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by Its Doubters",
          "bn": "সন্দেহকারীদের দিয়েই পরিচয়"
        },
        "p": [
          {
            "en": "Bal opens the reply, a word of turning that the translations render as But or Nay. Lut (AS) has said that he does not know them. In al-Hijr the answer does not stop to say who they are; it turns at once to what they carry. Ji'naka bi- is to come to someone bringing something, so the English reads we have come to you with. The angels speak of their arrival and of a load that arrives with them, and the rest of the sentence is spent on that load.",
            "bn": "জবাব শুরু হয় 'বাল' দিয়ে। এটি মোড় ঘোরানোর শব্দ, অনুবাদে এসেছে But বা Nay হিসেবে। লূত (আঃ) বলেছেন, তিনি তাঁদের চেনেন না। আল-হিজরের এ আয়াতে জবাবটা নিজেদের পরিচয় দিতে থামে না। সোজা চলে যায় তাঁরা কী সঙ্গে এনেছেন সেদিকে। 'জি'নাকা বি' মানে কারও কাছে কিছু নিয়ে আসা, তাই অনুবাদ বলে, আমরা তোমার কাছে নিয়ে এসেছি। ফেরেশতারা নিজেদের আসার কথা বলেন, সঙ্গে আনা এক বোঝার কথাও। বাক্যের বাকি অংশ খরচ হয় সেই বোঝার বর্ণনায়।"
          },
          {
            "en": "Here the verse does something worth slowing down for. It does not say we have come with the punishment. It says bima kanu fihi yamtarun: with that about which they were doubting. The thing is named by the people's attitude towards it, not by what it is. Kanu joined to a present-tense verb describes something that went on over time, which is why the translations say were disputing and have been doubting. This was not a moment of hesitation. It was a settled habit of mind.",
            "bn": "এখানে আয়াতটি এমন একটা কাজ করে, যেখানে একটু থামা দরকার। আয়াত বলে না, আমরা শাস্তি নিয়ে এসেছি। বলে, বিমা কানূ ফীহি ইয়ামতারূন: যে বিষয়ে তারা সন্দেহ করত, তা-ই নিয়ে এসেছি। জিনিসটার পরিচয় দেওয়া হয়েছে তার প্রতি মানুষগুলোর মনোভাব দিয়ে, জিনিসটা কী তা দিয়ে নয়। 'কানূ'-র সঙ্গে বর্তমান কালের ক্রিয়া বসলে বোঝায় এমন কিছু, যা সময় ধরে চলেছে। তাই অনুবাদে এসেছে were disputing, have been doubting। এটা এক মুহূর্তের দ্বিধা ছিল না। ছিল মনের জমে যাওয়া অভ্যাস।"
          },
          {
            "en": "The verb yamtarun comes from the root m-r-y, and the same root returns when the Qur'an tells this story in another surah. 54:36 says of the people of Lut that he had warned them of Our assault, fa-tamaraw bi-n-nudhur, but they disputed the warning. The Bengali translation of our verse speaks of being fallen into doubt; the English speaks of disputing. Between them the two renderings hold both sides of the word: doubt kept inside, and doubt argued out loud against whoever warns.",
            "bn": "ইয়ামতারূন ক্রিয়াটি এসেছে ম-র-য় ধাতু থেকে। কুরআন অন্য এক সূরায় যখন এই কাহিনি বলে, সেখানেও এই ধাতু ফিরে আসে। ৫৪:৩৬ আয়াতে লূতের জাতি সম্পর্কে বলা হয়েছে, তিনি তাদের আমার কঠোর পাকড়াও সম্পর্কে সতর্ক করেছিলেন, ফাতামারাও বিন-নুযুর, কিন্তু তারা সতর্কবাণী নিয়ে বিতর্ক করেছিল। আমাদের আয়াতের বাংলা অনুবাদ বলে সন্দেহে পতিত থাকার কথা, ইংরেজি বলে বিতর্কের কথা। দুই অনুবাদ মিলে শব্দটার দুই দিকই ধরে রাখে। একদিকে মনের ভেতরে পুষে রাখা সন্দেহ, অন্যদিকে যিনি সতর্ক করেন তাঁর বিরুদ্ধে মুখে তোলা বিতর্ক।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubted That It Would Land",
          "bn": "নেমে আসবে, এ কথাতেই সন্দেহ"
        },
        "p": [
          {
            "en": "What was the unnamed thing? In his Arabic tafsir Ibn Kathir says the angels meant their punishment, their destruction and their ruin, which the people doubted would ever befall them and come down in their open ground, bi-sahatihim. His abridged English commentary says the same in brief: the angels were bringing the punishment and destruction that the people doubted they would ever suffer. The doubt he describes is about arrival. It is not a doubt about what punishment is, but about whether it would reach them, there, where they lived.",
            "bn": "নাম না নেওয়া সেই জিনিসটা কী? ইবন কাসীর তাঁর আরবি তাফসীরে বলেন, ফেরেশতারা বুঝিয়েছেন তাদের শাস্তি, তাদের ধ্বংস ও বিনাশ। জাতিটি সন্দেহ করত, এ জিনিস কখনো তাদের উপর ঘটবে কি না, তাদের আঙিনায়, বিসাহাতিহিম, নেমে আসবে কি না। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরও ছোট করে একই কথা বলে: ফেরেশতারা সেই শাস্তি ও ধ্বংস নিয়ে আসছিলেন, যা কখনো ভোগ করতে হবে কি না, তা নিয়ে লোকেরা সন্দেহ করত। ইবন কাসীরের বর্ণনায় সন্দেহটা পৌঁছানো নিয়ে। শাস্তি জিনিসটা কী, তা নিয়ে নয়। প্রশ্ন ছিল, তা কি সত্যিই তাদের কাছে, তাদের বসতির ভেতরে এসে পৌঁছাবে?"
          },
          {
            "en": "Al-Qurtubi puts it in a single line: they doubted that it would descend upon them, and it is the punishment. Al-Baghawi uses almost the same words, yashukkuna fi annahu nazilun bihim, and then gives a reason that al-Qurtubi's line does not. Lut, he says, used to warn them of the punishment, and they did not believe him. In al-Baghawi's reading the doubt did not arise on its own. It was a response to someone, a warning heard again and again and turned away each time.",
            "bn": "কুরতুবী কথাটা বলেন এক লাইনে: তারা সন্দেহ করত যে তা তাদের উপর নেমে আসবে, আর সেটা হলো শাস্তি। বাগাভী প্রায় একই শব্দ ব্যবহার করেন, ইয়াশুক্কূনা ফী আন্নাহূ নাজিলুন বিহিম। তারপর এমন এক কারণ যোগ করেন, যা কুরতুবীর লাইনে নেই। তিনি বলেন, লূত (আঃ) তাদের শাস্তির ভয় দেখাতেন, আর তারা তাঁকে বিশ্বাস করত না। বাগাভীর পাঠে সন্দেহটা আপনা থেকে জন্মায়নি। তা ছিল একজন মানুষের প্রতি জবাব। বারবার শোনা এক সতর্কবাণী, যাকে প্রতিবারই ফিরিয়ে দেওয়া হয়েছে।"
          },
          {
            "en": "At-Tabari's text, as consulted for this verse, is short. It gives the gloss the punishment of the people of Lut, and then a chain through Ibn Abi Najih to Mujahid, who is reported to have said the same. The opening of the passage, with the first narrator's name, is cut off in the text consulted here, so only Mujahid is named here. On what the thing is, then, every source consulted here agrees: it is the punishment. None of them proposes anything else, and this page does not either.",
            "bn": "এ আয়াতের জন্য আনা তাবারীর পাঠ ছোট। তাতে ব্যাখ্যা হিসেবে আছে, লূতের জাতির শাস্তি। তারপর ইবন আবী নাজীহ হয়ে মুজাহিদ পর্যন্ত এক সনদ, যেখানে বলা হয়েছে মুজাহিদও একই কথা বলেছেন। আনা পাঠে অংশটির শুরু, যেখানে প্রথম বর্ণনাকারীর নাম থাকার কথা, কাটা পড়েছে। তাই এখানে শুধু মুজাহিদের নাম নেওয়া হলো। জিনিসটা কী, এ প্রশ্নে আনা সব উৎস একমত: সেটা শাস্তি। কেউ অন্য কিছু বলেননি, এ লেখাও বলছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubt Spoken as Denial",
          "bn": "সন্দেহ যখন অস্বীকার"
        },
        "p": [
          {
            "en": "As-Sa'di widens the doubt into something said to Lut's face. We have come to you, he glosses, with their punishment, which they doubted and about which they called you a liar when you promised it to them: yukadhdhibunaka hina ta'iduhum bihi. The Muyassar has the punishment that your people doubted and did not believe, wa la yusaddiqun. So as-Sa'di, al-Baghawi and the Muyassar each pair the doubt with a refusal to believe the prophet who warned, while Ibn Kathir and al-Qurtubi speak of the doubt alone.",
            "bn": "সা'দী সন্দেহটাকে টেনে আনেন লূত (আঃ)-এর মুখের উপর বলা কথা পর্যন্ত। তাঁর ব্যাখ্যায়: আমরা তোমার কাছে তাদের শাস্তি নিয়ে এসেছি, যা নিয়ে তারা সন্দেহ করত, আর তুমি যখন এর প্রতিশ্রুতি দিতে তখন তারা তোমাকে মিথ্যাবাদী বলত: ইউকাযযিবূনাকা হীনা তা'ইদুহুম বিহী। মুয়াসসার বলে, সেই শাস্তি যা নিয়ে তোমার জাতি সন্দেহ করত আর বিশ্বাস করত না, ওয়া লা ইউসাদ্দিকূন। অর্থাৎ সা'দী, বাগাভী ও মুয়াসসার, তিনজনই সন্দেহের সঙ্গে জুড়ে দেন সতর্ককারীকে অবিশ্বাস করার কথা। ইবন কাসীর ও কুরতুবী বলেন শুধু সন্দেহের কথা।"
          },
          {
            "en": "This is a difference of emphasis, not a disagreement, and no commentator here denies what another says. One set of wordings looks at the doubt as a state of mind about what was coming; the other looks at it as a stance taken against a messenger. The Muyassar also opens the angels' reply with words the verse does not contain, la takhaf, do not fear, so that the answer reads as reassurance to a host unsettled by strangers. That is the Muyassar's paraphrase, and it is reported here as that.",
            "bn": "এটা জোর দেওয়ার পার্থক্য, মতবিরোধ নয়। এখানে কোনো তাফসীরকার অন্যের কথা অস্বীকার করেননি। এক দলের ভাষায় সন্দেহটা সামনে কী আসছে তা নিয়ে মনের একটা অবস্থা। অন্য দলের ভাষায় তা একজন রাসূলের বিরুদ্ধে নেওয়া অবস্থান। মুয়াসসার আরেকটা কাজ করে। ফেরেশতাদের জবাব শুরু করে এমন কথায় যা আয়াতে নেই: লা তাখাফ, ভয় পেয়ো না। এতে জবাবটা হয়ে যায় অচেনা মেহমান দেখে অস্থির হয়ে পড়া গৃহকর্তার জন্য সান্ত্বনা। এটা মুয়াসসারের নিজস্ব ভাষ্য, আর এখানে তা সেভাবেই উল্লেখ করা হলো।"
          },
          {
            "en": "The Qur'an itself records what that stance sounded like. In 29:29, after Lut (AS) names their deeds, the answer of his people was only that they said, i'tina bi-'adhabi-llah, bring us the punishment of Allah, if you should be of the truthful. That is doubt asking for proof, and asking for it as a dare. Read beside it, 15:63 is the moment the dare is met. What was demanded as a test of his truthfulness is what the messengers now say they have brought.",
            "bn": "সেই অবস্থানের ভাষা কেমন ছিল, কুরআন নিজেই তা লিখে রেখেছে। ২৯:২৯ আয়াতে লূত (আঃ) তাদের কাজগুলোর কথা তুলে ধরার পর তাঁর জাতির একটাই জবাব ছিল: ই'তিনা বি'আযাবিল্লাহ, তুমি সত্যবাদী হলে আমাদের উপর আল্লাহর আযাব নিয়ে এসো। এ হলো প্রমাণ চাওয়া সন্দেহ, আর প্রমাণটা চাওয়া হচ্ছে চ্যালেঞ্জের সুরে। পাশাপাশি রেখে পড়লে ১৫:৬৩ সেই মুহূর্ত, যখন চ্যালেঞ্জের জবাব এসে গেল। নবীর সত্যবাদিতা যাচাইয়ের জন্য যা দাবি করা হয়েছিল, প্রেরিতরা এখন বলছেন ঠিক সেটাই তাঁরা নিয়ে এসেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Angels, as Once Demanded",
          "bn": "একদিন যে ফেরেশতা চাওয়া হয়েছিল"
        },
        "p": [
          {
            "en": "Al-Hijr has heard a demand like this before. In 15:6 and 15:7 those who called the Messenger mad asked, law ma ta'tina bil-mala'ika, why do you not bring us the angels, if you should be among the truthful? 15:8 answered that Allah does not send down the angels except with truth, and that they would not then be reprieved. 55 verses later, angels have come down in the surah's own story, and the first thing they say of their errand is that it is the very thing a people doubted.",
            "bn": "আল-হিজর এমন দাবি আগেও শুনেছে। ১৫:৬ ও ১৫:৭ আয়াতে যারা রাসূলকে পাগল বলেছিল, তারা বলেছিল, লাও মা তা'তীনা বিল-মালাইকা: তুমি সত্যবাদী হলে আমাদের কাছে ফেরেশতা আনছ না কেন? ১৫:৮ আয়াত জবাব দেয়, আল্লাহ ফেরেশতা নাজিল করেন কেবল সত্যসহ, আর তখন তারা আর অবকাশ পাবে না। ৫৫ আয়াত পরে সূরার নিজের কাহিনিতেই ফেরেশতারা নেমে এসেছেন। নিজেদের কাজের কথা বলতে গিয়ে প্রথমেই তাঁরা বলছেন, এ সেই জিনিস যা নিয়ে একটা জাতি সন্দেহ করত।"
          },
          {
            "en": "Ibn Kathir's abridged commentary draws the link openly for the next clause. On wa ataynaka bil-haqq in 15:64, and we have brought you the truth, he cites 15:8, We do not send the angels down except with the truth, and says the angels spoke in affirmation of the news they brought: that Lut (AS) would be saved and his people destroyed. That verse, the order to leave by night in 15:65 and the decree conveyed in 15:66 belong to their own pages, and are only pointed to here.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত তাফসীর পরের বাক্যের বেলায় এই যোগসূত্র খোলাখুলি দেখায়। ১৫:৬৪ আয়াতের ওয়া আতাইনাকা বিল-হাক্ক, আমরা তোমার কাছে সত্য নিয়ে এসেছি, এর আলোচনায় তিনি ১৫:৮ আয়াত উদ্ধৃত করেন: আমি সত্যসহ ছাড়া ফেরেশতা পাঠাই না। তিনি বলেন, ফেরেশতারা তাঁদের আনা খবরকে জোর দিয়ে নিশ্চিত করছিলেন: লূত (আঃ) রক্ষা পাবেন, আর তাঁর জাতি ধ্বংস হবে। সেই আয়াত, ১৫:৬৫ আয়াতে রাতে বেরিয়ে পড়ার আদেশ আর ১৫:৬৬ আয়াতে জানানো সিদ্ধান্ত, এগুলোর আলোচনা নিজ নিজ পাতায়। এখানে শুধু ইশারা রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Grouped, Off-Verse and Absent",
          "bn": "উৎসের সীমা ও বাদ পড়া পাঠ"
        },
        "p": [
          {
            "en": "A word on the sources, since two of them arrive grouped. Ibn Kathir's English abridgement treats 15:61 to 15:64 as one passage, and only what it says on this verse, and its link to 15:8, is used above. The Ma'arif al-Qur'an text returned for this verse covers 15:48 to 15:57 and concerns the lasting bliss of Paradise. It says nothing about Lut (AS) or his guests, so it is off-verse and set aside. Every other consulted file quotes 15:63 itself and speaks to it.",
            "bn": "উৎস নিয়ে একটা কথা বলা দরকার, কারণ দুটি উৎস এসেছে একাধিক আয়াত একসঙ্গে নিয়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬১ থেকে ১৫:৬৪ পর্যন্ত এক অংশ হিসেবে পড়ে। ওপরে তার শুধু সেটুকুই নেওয়া হয়েছে যা এ আয়াত নিয়ে, সঙ্গে ১৫:৮ আয়াতের যোগসূত্র। এ আয়াতের নামে আসা মাআরিফুল কুরআনের পাঠ আসলে ১৫:৪৮ থেকে ১৫:৫৭ পর্যন্ত, আর তার বিষয় জান্নাতের চিরস্থায়ী নিয়ামত। লূত (আঃ) বা তাঁর মেহমানদের নিয়ে তাতে কিছু নেই। তাই পাঠটি এ আয়াতের নয় বলে বাদ রাখা হলো। বাকি প্রতিটি পাঠ ১৫:৬৩ আয়াত নিজেই উদ্ধৃত করে, আর এ নিয়েই কথা বলে।"
          },
          {
            "en": "No commentary consulted here attaches a hadith to this verse, so none is cited here. Nor does this page describe how the punishment fell. The overturning of the towns and the stones of baked clay are the subject of 11:82, which reads them closely. This verse stops a step earlier, at the announcement. It tells Lut what has come and leaves the telling of it for later. Keeping to that limit keeps the page to what the seven words themselves carry, and to what the sources say about them.",
            "bn": "আনা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস জোড়েনি, তাই এখানে কোনো হাদিস উদ্ধৃত হয়নি। শাস্তি কীভাবে নেমেছিল, এ লেখা তা-ও বর্ণনা করে না। জনপদ উল্টে দেওয়া আর পোড়া মাটির পাথরের বিস্তারিত পাঠ আছে ১১:৮২ আয়াতের প্রবন্ধে। এ আয়াত থামে তার এক ধাপ আগে, ঘোষণায়। লূতকে জানানো হয় কী এসে পৌঁছেছে, বাকি বিবরণ রইল পরের জন্য। এই সীমার ভেতরে থাকলে লেখাটা আটকে থাকে সাতটি শব্দ নিজে যা বহন করে আর উৎসগুলো তা নিয়ে যা বলে, তার মধ্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "News, Not a Mandate",
          "bn": "খবর, হুকুমনামা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a particular people as the text describes them: a people warned by their prophet, who doubted the warning, called him a liar and dared him to bring what he warned of. What befell them was Allah's judgement, carried by His messengers and reported in His Book. The verse licenses nothing against any living person or community. No reader is appointed to finish the story, to find its villains among the neighbours, or to treat anyone as the thing the angels carried.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি নির্দিষ্ট জাতির কথা বলে, ঠিক যেভাবে কুরআনের পাঠ তাদের বর্ণনা করেছে। তাদের নবী তাদের সতর্ক করেছিলেন। তারা সেই সতর্কবাণীতে সন্দেহ করেছে, নবীকে মিথ্যাবাদী বলেছে, আর যার ভয় দেখানো হচ্ছিল তা এনে দেখানোর চ্যালেঞ্জ দিয়েছে। তাদের উপর যা এসেছিল তা আল্লাহর ফয়সালা, তাঁর প্রেরিতরা তা বহন করেছেন আর তাঁর কিতাব তা জানিয়েছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কাহিনিটা শেষ করার দায়িত্ব কোনো পাঠককে দেওয়া হয়নি। প্রতিবেশীদের মধ্যে এর খলনায়ক খোঁজার কিংবা কাউকে ফেরেশতাদের বয়ে আনা শাস্তি বানিয়ে ফেলার অধিকারও কারও নেই।"
          },
          {
            "en": "The story is told to the one who hears it, not about someone else. Lut (AS) in this scene is a host uneasy with strangers, and the answer he receives is not an instruction to act against anyone. It is news. What a reader can take from it is a question turned inward: where in me does a warning meet a dare instead of a change? A story about a doubted punishment, read as permission to harm, would be a doubt of its own kind: doubt about whose judgement this is.",
            "bn": "কাহিনিটা শোনানো হয় যে শোনে তাকেই, অন্য কারও সম্পর্কে নয়। এ দৃশ্যে লূত (আঃ) অচেনা মেহমান দেখে অস্বস্তিতে থাকা এক গৃহকর্তা। তিনি যে জবাব পান, তাতে কারও বিরুদ্ধে কিছু করার নির্দেশ নেই। আছে শুধু খবর। পাঠক এখান থেকে নিতে পারেন নিজের দিকে ফেরানো একটা প্রশ্ন: আমার ভেতরে কোথায় সতর্কবাণীর জবাব হয় বদলে যাওয়া নয়, বরং চ্যালেঞ্জ? সন্দেহ করা শাস্তির কাহিনিকে কেউ যদি ক্ষতি করার অনুমতি বলে পড়ে, সেটাও হবে এক রকম সন্দেহ। সন্দেহটা এই নিয়ে যে, ফয়সালা আসলে কার।"
          }
        ]
      },
      {
        "h": {
          "en": "Settling It While It Is Warning",
          "bn": "সতর্কবাণী থাকতেই মীমাংসা"
        },
        "p": [
          {
            "en": "Asking is not always a fault. In 2:260 Ibrahim (AS) asks to be shown how Allah gives life to the dead, and when asked, Have you not believed? he answers, Yes, but that my heart may be at rest. That is a question asked from inside faith, seeking rest. The doubt in 15:63 is different in kind. It was held against a warning, over time, and when it asked for proof it asked in order to be excused from acting. The same words, show me, can come from either place.",
            "bn": "প্রশ্ন করা সবসময় দোষের নয়। ২:২৬০ আয়াতে ইবরাহীম (আঃ) দেখতে চান আল্লাহ কীভাবে মৃতকে জীবিত করেন। আল্লাহ জিজ্ঞেস করেন, তুমি কি বিশ্বাস করো না? তিনি বলেন, অবশ্যই করি, তবে যাতে আমার অন্তর প্রশান্ত হয়। এ প্রশ্ন ঈমানের ভেতর থেকে করা, প্রশান্তির খোঁজে। ১৫:৬৩ আয়াতের সন্দেহ একেবারে অন্য জাতের। তা দীর্ঘ সময় ধরে পুষে রাখা হয়েছিল একটা সতর্কবাণীর বিরুদ্ধে। আর যখন তা প্রমাণ চেয়েছে, চেয়েছে আমল থেকে ছাড় পাওয়ার জন্য। দেখাও, এই একই কথা দুই রকম জায়গা থেকে আসতে পারে।"
          },
          {
            "en": "10:94 uses the root of yamtarun and gives an answer to doubt that lingers. If you are in doubt about what We have sent down to you, it says, ask those who have been reading the Scripture before you; then, the truth has certainly come to you from your Lord, so never be among al-mumtarin, the doubters. The cure it offers is not an endless supply of further proof. It is recognising that the truth has already arrived, and letting that recognition settle into a certainty that acts.",
            "bn": "১০:৯৪ আয়াতে ইয়ামতারূনের সেই ধাতুই এসেছে, আর সেখানে আছে ঝুলে থাকা সন্দেহের জবাব। আয়াত বলে, আমি তোমার প্রতি যা নাজিল করেছি তা নিয়ে যদি সন্দেহ থাকে, তবে তোমার আগে থেকে যারা কিতাব পড়ে আসছে তাদের জিজ্ঞেস করো। তারপর বলে, তোমার রবের পক্ষ থেকে তোমার কাছে সত্য এসে গেছে, কাজেই কখনো আল-মুমতারীন, সন্দেহকারীদের দলে থেকো না। এখানে দাওয়াই হিসেবে অন্তহীন প্রমাণের জোগান দেওয়া হয়নি। দাওয়াই হলো এটা মেনে নেওয়া যে সত্য আগেই এসে গেছে। তারপর সেই মেনে নেওয়াকে এমন ইয়াকীনে পরিণত হতে দেওয়া, যা আমলে রূপ নেয়।"
          },
          {
            "en": "So the verse asks the reader something uncomfortable. Is there a warning I have heard many times and answered, in effect, with bring it then? A habit I know is harmful, a duty I keep postponing, a wrong I have been told of plainly? The people in this story learned the truth of what they doubted only when it stood at the door. The mercy of reading about them now is that a reader can still settle the doubt while it is only a warning.",
            "bn": "তাই আয়াতটি পাঠকের সামনে একটা অস্বস্তিকর প্রশ্ন রাখে। এমন কোনো সতর্কবাণী কি আছে, যা আমি বহুবার শুনেছি আর কার্যত জবাব দিয়েছি, আসুক তবে দেখি? এমন কোনো অভ্যাস, যার ক্ষতি আমি জানি? কোনো দায়িত্ব, যা বারবার পিছিয়ে দিচ্ছি? কোনো অন্যায়, যার কথা আমাকে পরিষ্কার করে বলা হয়েছে? এ কাহিনির মানুষগুলো তাদের সন্দেহের বিষয়ের সত্যতা বুঝেছিল কেবল তখন, যখন তা দরজায় এসে দাঁড়াল। আজ তাদের কথা পড়ার রহমত এই যে, সতর্কবাণী যতক্ষণ সতর্কবাণী আছে, ততক্ষণ পাঠক সন্দেহটার মীমাংসা করে নিতে পারেন।"
          }
        ]
      }
    ]
  },
  "15:65": {
    "sections": [
      {
        "h": {
          "en": "Orders Given in the Dark",
          "bn": "অন্ধকারে দেওয়া চার আদেশ"
        },
        "p": [
          {
            "en": "Fa-asri bi-ahlika bi-qit'in mina l-layl: so set out with your family during a portion of the night. In Surat al-Hijr the verse is fourteen Arabic words, and it carries four commands in a row: set out, follow behind them, let no one look back, continue on. The messengers have just told Lut (AS), in 15:63 and 15:64, what they have brought and that they speak the truth. Ibn Kathir reads the whole verse as their speech: Allah tells of the angels that they ordered him to travel by night with his family.",
            "bn": "ফাআসরি বিআহলিকা বিকিতইম মিনাল লাইল: কাজেই রাতের এক অংশে পরিবার নিয়ে বেরিয়ে পড়ো। সূরা হিজরের এ আয়াত আরবিতে চৌদ্দ শব্দের। এর ভেতরে পরপর চারটি আদেশ: বেরিয়ে পড়ো, তাদের পেছনে চলো, কেউ যেন পেছন ফিরে না তাকায়, সামনে এগিয়ে যাও। ঠিক আগে, ১৫:৬৩ ও ১৫:৬৪ আয়াতে, ফেরেশতারা লূত (আঃ)-কে জানিয়েছেন তাঁরা কী নিয়ে এসেছেন, আর তাঁরা সত্যই বলছেন। ইবন কাসীর পুরো আয়াতটিকে তাঁদেরই কথা হিসেবে পড়েন। আল্লাহ জানাচ্ছেন, ফেরেশতারা লূতকে আদেশ দিলেন পরিবার নিয়ে রাতে বেরিয়ে যেতে।"
          },
          {
            "en": "The Muyassar, which comments on 15:64 and 15:65 together, makes the link plain. It runs the two verses as one speech: do not fear; we have brought the punishment your people doubted and would not believe, and the truth from Allah, so go out from among them, and with you your believing family. On that reading, the order to leave is the practical side of the news. No commentary consulted for this verse records an occasion of revelation, and none is supplied. The decree itself, that the last of them would be cut off by morning, is reported in 15:66 and read on its own page.",
            "bn": "মুয়াসসার ১৫:৬৪ ও ১৫:৬৫ একসঙ্গে ব্যাখ্যা করে, আর তাতে দুই আয়াতের যোগসূত্রটা পরিষ্কার হয়ে যায়। দুটোকে সে একটানা এক বক্তব্য হিসেবে সাজায়: ভয় পেয়ো না। তোমার কওম যে আজাব নিয়ে সন্দেহ করত, যা তারা বিশ্বাস করত না, আমরা তা-ই নিয়ে এসেছি। আল্লাহর কাছ থেকে সত্য নিয়ে এসেছি। কাজেই তাদের মাঝখান থেকে বেরিয়ে যাও, সঙ্গে থাকুক তোমার ঈমানদার পরিবার। এ পাঠে বেরিয়ে যাওয়ার আদেশ খবরটারই হাতে-কলমে দিক। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিতে শানে নুযূল নেই, এখানেও কিছু যোগ করা হয়নি। আর সিদ্ধান্তটি, অর্থাৎ ভোর হতেই তাদের শেষজন পর্যন্ত নির্মূল হবে, তা এসেছে ১৫:৬৬ আয়াতে, তার আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Asra and Sara, Both Read",
          "bn": "আসরা ও সারা, দুই পাঠই শুদ্ধ"
        },
        "p": [
          {
            "en": "The first word can be read two ways. Al-Qurtubi notes that it was recited with the alif joined and with it cut, fa-sri and fa-asri, and calls them two eloquent dialects. He shows both in the Qur'an: wa-l-layli idha yasr, by the night when it passes, in 89:4, from sara; and subhana lladhi asra, exalted is He who took His servant by night, in 17:1, from asra. He adds a line of an-Nabigha that, in his words, joins the two dialects in one verse.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়েছে। কুরতুবী জানান, আলিফ যুক্ত করে আর আলাদা করে, দুইভাবেই তিলাওয়াত হয়েছে: ফাসরি ও ফাআসরি। দুটোকেই তিনি বলেন বিশুদ্ধ দুই আঞ্চলিক রীতি। দুটোরই নজির তিনি কুরআন থেকে দেখান। ৮৯:৪ আয়াতে ওয়াল লাইলি ইযা ইয়াসর, শপথ রাতের যখন তা চলে যায়, এটা সারা থেকে। আর ১৭:১ আয়াতে সুবহানাল্লাযী আসরা, পবিত্র তিনি যিনি তাঁর বান্দাকে রাতে ভ্রমণ করিয়েছেন, এটা আসরা থেকে। সঙ্গে তিনি নাবিগার এক পঙক্তি আনেন। তাঁর ভাষায়, সেখানে কবি দুই রীতিকে একই চরণে মিলিয়েছেন।"
          },
          {
            "en": "He then records, under qila, it is said, a finer distinction: asra is to travel from the start of the night, sara from its end, and for daytime only sara is used. He reports it without ruling on it. Among his witnesses is a line of 'Abdullah ibn Rawaha: at morning the people praise the night journey, and the veils of sleep clear from them. Al-Qurtubi cites it for the word. A reader may still notice how it fits a family who would see at daybreak why they had walked in the dark.",
            "bn": "এরপর তিনি কীলা, অর্থাৎ 'বলা হয়' দিয়ে আরও সূক্ষ্ম এক পার্থক্য উল্লেখ করেন। রাতের শুরু থেকে চলাকে বলে আসরা, শেষভাগ থেকে চলাকে সারা। দিনের বেলার চলাকে শুধু সারাই বলা হয়। কথাটি তিনি বর্ণনা করেন, তবে এর পক্ষে বা বিপক্ষে রায় দেন না। তাঁর সাক্ষ্যগুলোর মধ্যে আছে আবদুল্লাহ ইবন রাওয়াহা (রাঃ)-এর একটি পঙক্তি: ভোরবেলা লোকেরা রাতের সফরের প্রশংসা করে, আর ঘুমের পর্দা তাদের চোখ থেকে সরে যায়। কুরতুবী এটি এনেছেন শব্দের প্রমাণ হিসেবে। তবু পাঠকের চোখে পড়তে পারে, যে পরিবার ভোরের আলোয় বুঝবে কেন তাদের অন্ধকারে হাঁটতে হয়েছিল, তাদের সঙ্গে পঙক্তিটি কতটা মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Slice of the Night",
          "bn": "রাতের ঠিক কোন অংশে"
        },
        "p": [
          {
            "en": "Bi-qit'in mina l-layl, in a portion of the night, is where the commentators spread out. Al-Qurtubi gathers the readings. Ibn 'Abbas: bi-ta'ifatin mina l-layl, with a part of the night. Ad-Dahhak: bi-baqiyyatin mina l-layl, with what remains of it. Then three more, each under qila: in a darkness of the night; after the night has grown still; in a watch of it, a hazi'. All of these, he says, are close to one another. He adds a last qila, that it means half the night, taking qit' from cutting a thing in two.",
            "bn": "বিকিতইম মিনাল লাইল, রাতের এক অংশে, এখানে এসে তাফসীরকারদের ব্যাখ্যা ছড়িয়ে পড়ে। কুরতুবী মতগুলো একসঙ্গে জড়ো করেন। ইবন আব্বাস (রাঃ) বলেন: বিতাইফাতিম মিনাল লাইল, রাতের একটা ভাগে। দাহহাক বলেন: বিবাকিয়্যাতিম মিনাল লাইল, রাতের বাকি অংশে। এরপর কীলা দিয়ে আরও তিনটি: রাতের অন্ধকারে, রাত নিঝুম হয়ে আসার পর, রাতের এক প্রহরে, যাকে বলে হাযী। কুরতুবীর মতে এগুলো সবই কাছাকাছি অর্থ। শেষে আরেকটি কীলা যোগ করেন: এর মানে অর্ধেক রাত। কোনো কিছুকে কেটে দুই ভাগ করা থেকে কিত শব্দটি নেওয়া, এই যুক্তিতে।"
          },
          {
            "en": "He also asks the obvious question. Sura, travel by night, can only be at night, so what does a portion of the night add? His answer: without it, the journey could have been at the night's beginning. On that answer the phrase rules out setting off at nightfall. At-Tabari gives Ibn Zayd's gloss, through Yunus and Ibn Wahb, in two words: ba'd al-layl, some of the night. Ibn Kathir and the Muyassar both put it as after part of the night had passed.",
            "bn": "কুরতুবী স্বাভাবিক প্রশ্নটাও তোলেন। সুরা মানেই তো রাতের সফর, রাত ছাড়া তা হয় না। তাহলে 'রাতের এক অংশে' বলে নতুন কী যোগ হলো? তাঁর জবাব: কথাটা না বললে সফরটা রাতের একেবারে শুরুতেও হতে পারত। এ জবাব অনুযায়ী শব্দগুচ্ছটি সন্ধ্যা নামতেই রওনা দেওয়ার সম্ভাবনা বাদ দেয়। তাবারী ইউনুস ও ইবন ওয়াহবের সূত্রে ইবন যায়দের ব্যাখ্যা আনেন মাত্র দুই শব্দে: বা'দুল লাইল, রাতের কিছু অংশ। ইবন কাসীর ও মুয়াসসার দুজনেই বলেন: রাতের কিছু অংশ পেরিয়ে যাওয়ার পর।"
          },
          {
            "en": "As-Sa'di reads the timing for its purpose: fi athna'ihi, in the course of it, when eyes sleep and no one knows of your going. On his reading the hour was chosen for concealment. Side by side, the glosses do not settle one hour. Ad-Dahhak's remainder leans towards the end of the night, the half-night reading towards its middle, and Ibn Kathir's wording only past its start. Al-Qurtubi calls most of them close and does not choose. Every reading shares one thing: the family left in the dark.",
            "bn": "সা'দী সময়টাকে পড়েন তার উদ্দেশ্য দিয়ে: ফী আসনাইহি, রাতের মাঝে, যখন চোখগুলো ঘুমিয়ে থাকে আর কেউ টের পায় না যে লূত বেরিয়ে গেছেন। তাঁর পাঠে সময়টা বেছে নেওয়া হয়েছিল গোপনীয়তার জন্য। ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, কোনো একটি নির্দিষ্ট প্রহরে সবাই একমত নন। দাহহাকের 'বাকি অংশ' ঝোঁকে রাতের শেষের দিকে, অর্ধেক রাতের মত ঝোঁকে মাঝখানে, আর ইবন কাসীরের কথা শুধু এটুকু বলে যে রাতের শুরুটা পেরিয়ে গেছে। কুরতুবী অধিকাংশ মতকে কাছাকাছি বলেন, কোনোটিকে বেছে নেন না। তবে একটি কথায় সব মত এক: পরিবারটি বেরিয়েছিল অন্ধকারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Behind His Household",
          "bn": "পরিবারের পেছনে পেছনে"
        },
        "p": [
          {
            "en": "Wa-ttabi' adbarahum: and follow behind them. Ibn Zayd's gloss, carried by at-Tabari, says whose backs are meant: adbara ahlihi, the backs of his family. Al-Baghawi turns it into a plain instruction: sir khalfahum, travel behind them. The head of the household, a prophet, is placed not at the front of the line but at its tail. The commentators then give the reason, and they give two that sit well together without being the same.",
            "bn": "ওয়াত্তাবি' আদবারাহুম: আর তাদের পেছনে পেছনে চলো। কার পেছনে, তা বলে দেয় ইবন যায়দের ব্যাখ্যা, যা তাবারী বর্ণনা করেছেন: আদবারা আহলিহি, তাঁর পরিবারের পেছনে। বাগাভী একে সোজা নির্দেশের রূপ দেন: সির খালফাহুম, তাদের পেছনে পেছনে চলো। পরিবারের কর্তা, যিনি নিজে একজন নবী, তাঁকে সারির সামনে রাখা হয়নি, রাখা হয়েছে একেবারে শেষে। কেন, তাফসীরকারেরা তার কারণও বলেন। কারণ দুটি। দুটো একসঙ্গে বেশ মানায়, তবে হুবহু এক নয়।"
          },
          {
            "en": "Ibn Kathir gives the first: li-yakuna ahfaza lahum, so that he would guard them better. Al-Qurtubi and the Muyassar give the second in nearly the same words: so that none of them lags behind and the punishment reaches him. One reason looks at the family as people in his keeping, all within his sight. The other looks at the danger behind, where whoever fell back would be caught by what was coming. Both put the one responsible where a loss would happen first.",
            "bn": "প্রথম কারণটি ইবন কাসীরের: লিইয়াকূনা আহফাযা লাহুম, যাতে তিনি তাদের আরও ভালোভাবে আগলে রাখতে পারেন। দ্বিতীয়টি কুরতুবী ও মুয়াসসারের, প্রায় একই ভাষায়: যাতে তাদের কেউ পিছিয়ে না পড়ে, আর আজাব তাকে ধরে না ফেলে। প্রথম কারণের চোখ পরিবারের দিকে। তারা তাঁর দায়িত্বে, সবাই তাঁর নজরের ভেতরে। দ্বিতীয় কারণের চোখ পেছনের বিপদের দিকে। যে পিছিয়ে পড়বে, আসন্ন আজাব তাকেই ধরবে। দুই কারণই দায়িত্বশীল মানুষটিকে দাঁড় করায় ঠিক সেখানে, যেখানে ক্ষতি ঘটলে সবার আগে ঘটত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Leader at the Rear",
          "bn": "কাফেলার শেষে যিনি থাকতেন"
        },
        "p": [
          {
            "en": "Ibn Kathir then draws a parallel of his own. Just so, he says, the Messenger of Allah ﷺ would walk at the rear on campaigns, urging on the weak and carrying whoever had been left stranded. He names no collection. The closest canonical entry found is in Sunan Abu Dawud, number 2639, from Jabir ibn 'Abdullah: \"The Messenger of Allah (ﷺ) used to keep to the rear when travelling and urge on the weak. He would take someone up behind him and make supplication for them all.\"",
            "bn": "এরপর ইবন কাসীর নিজে থেকে একটি তুলনা টানেন। তিনি বলেন, ঠিক এভাবেই রাসূলুল্লাহ ﷺ যুদ্ধযাত্রায় বাহিনীর একেবারে পেছনে থাকতেন, দুর্বলদের এগিয়ে যেতে তাড়া দিতেন, আর যে পথে আটকে পড়েছে তাকে তুলে নিতেন। কোন হাদীসগ্রন্থ থেকে, তা তিনি বলেন না। প্রামাণ্য সংকলনে সবচেয়ে কাছাকাছি যে বর্ণনা পাওয়া গেছে, তা সুনানে আবু দাউদে, নম্বর ২৬৩৯, জাবির ইবন আবদুল্লাহ (রাঃ) থেকে: \"রাসূলুল্লাহ ﷺ সফরে পেছনে থেকে যেতেন, দুর্বলকে সামনে এগিয়ে দিতেন, কাউকে নিজের বাহনের পেছনে তুলে নিতেন, আর তাদের সবার জন্য দোয়া করতেন।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Three cautions go with it. Abu Dawud himself gives no grading of it. Its wording is not Ibn Kathir's: it speaks of travel, not campaigns, and of taking someone up behind him, not of carrying the stranded, so it is quoted in its own words and Ibn Kathir's phrasing is not treated as a hadith text. And it is a general report of how the Prophet ﷺ travelled, which no commentary consulted attaches to this verse. What it offers is a second picture of the same place in the line.",
            "bn": "এর সঙ্গে তিনটি সতর্কতা রাখা দরকার। আবু দাউদ নিজে এর কোনো মান নির্ধারণ করেননি। এর ভাষাও ইবন কাসীরের ভাষা নয়। এখানে আছে সফরের কথা, যুদ্ধযাত্রার নয়। আছে কাউকে বাহনের পেছনে তুলে নেওয়ার কথা, আটকে পড়াকে বহন করার নয়। তাই বর্ণনাটি উদ্ধৃত হয়েছে তার নিজের ভাষায়, আর ইবন কাসীরের বাক্যকে হাদীসের পাঠ হিসেবে ধরা হয়নি। তৃতীয়ত, এটি নবী ﷺ কীভাবে সফর করতেন তার সাধারণ বিবরণ। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি একে এ আয়াতের সঙ্গে যুক্ত করেনি। এটি যা দেয় তা হলো, সারির সেই একই জায়গার আরেকটি ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Turning of the Head",
          "bn": "ঘাড় ফিরিয়ে তাকানো নয়"
        },
        "p": [
          {
            "en": "Wa-la yaltafit minkum ahad: and let not anyone among you look back. The commentators agree on the words and differ on the reason. Ibn Kathir ties it to a sound: when you hear the cry falling on the people, do not turn towards them; leave them to the punishment and the exemplary penalty that has come down on them. His abridged English puts it as not turning round at the screams of their torment. On this reading the ban concerns the scene behind them, which is not theirs to watch.",
            "bn": "ওয়ালা ইয়ালতাফিত মিনকুম আহাদ: তোমাদের কেউ যেন পেছন ফিরে না তাকায়। শব্দের অর্থে তাফসীরকারেরা একমত, তবে কারণ বলায় তাঁদের পথ আলাদা। ইবন কাসীর একে জুড়ে দেন একটি আওয়াজের সঙ্গে। তাঁর ব্যাখ্যায়: কওমের উপর যখন বিকট আওয়াজ নেমে আসার শব্দ শুনবে, তখন তাদের দিকে ফিরো না। তাদের উপর যে আজাব আর দৃষ্টান্তমূলক শাস্তি নেমেছে, তার মধ্যেই তাদের ছেড়ে দাও। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরেও একই কথা: তাদের আজাবের আর্তনাদ শুনে ঘুরে তাকাবে না। এ পাঠে নিষেধটা পেছনের দৃশ্য নিয়ে। সে দৃশ্য দেখা তাদের কাজ নয়।"
          },
          {
            "en": "Al-Qurtubi reads it for speed: they were forbidden to turn so that they would press on and get far from the town before the morning took them by surprise. He then reports, under qila, another sense altogether: la yaltafit means la yatakhallaf, let no one stay behind. As-Sa'di is close to al-Qurtubi's first reading: badiru wa-asri'u, make haste and be quick. The Muyassar keeps the order as a warning: beware that any of you turns.",
            "bn": "কুরতুবী একে পড়েন গতির দিক থেকে। তাঁদের ফিরে তাকাতে নিষেধ করা হয়েছিল, যাতে তাঁরা জোর কদমে চলেন আর ভোর হঠাৎ এসে পড়ার আগেই জনপদ থেকে অনেক দূরে সরে যান। এরপর তিনি কীলা দিয়ে একেবারে ভিন্ন এক অর্থ উল্লেখ করেন: লা ইয়ালতাফিত মানে লা ইয়াতাখাল্লাফ, কেউ যেন পেছনে থেকে না যায়। সা'দীর ব্যাখ্যা কুরতুবীর প্রথম পাঠের কাছাকাছি: বাদিরূ ওয়া আসরিঊ, তাড়াতাড়ি করো, দ্রুত চলো। মুয়াসসার আদেশটিকে রাখে সাবধানবাণীর রূপে: সাবধান, তোমাদের কেউ যেন ফিরে না তাকায়।"
          },
          {
            "en": "Al-Baghawi gives two more. First, so that they would not be struck with terror by the punishment when it came down on their people. Second, under qila: Allah made it a sign for those of Lut's family who would be saved. These readings are not ranked here. One looks at the travellers' pace, one at the scene they leave, one at their fear, and one at a mark set on them. The verse holds them all in four Arabic words, and the commentators did not narrow it to one.",
            "bn": "বাগাভী আরও দুটি কারণ বলেন। এক, কওমের উপর আজাব নামলে তা দেখে তাঁরা যেন আতঙ্কে দিশেহারা না হন। দুই, কীলা দিয়ে: লূত-পরিবারের যাঁরা রক্ষা পাবেন, আল্লাহ এটাকে তাঁদের আলামত বানিয়েছিলেন। এখানে এই মতগুলোর মধ্যে কোনোটিকে অগ্রাধিকার দেওয়া হচ্ছে না। একটি মত দেখে যাত্রীদের গতি, একটি দেখে পেছনে ফেলে আসা দৃশ্য, একটি দেখে তাঁদের ভয়, আরেকটি দেখে তাঁদের গায়ে লাগানো এক চিহ্ন। আয়াতের আরবি চারটি শব্দ এর সবকটিকে ধরে রাখে, আর তাফসীরকারেরাও একে একটিমাত্র অর্থে বেঁধে দেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Toward Where You Are Sent",
          "bn": "যেদিকে যেতে বলা হয়েছে"
        },
        "p": [
          {
            "en": "Wa-mdu haythu tu'marun: and continue on to where you are commanded. The verb is passive and the verse names no place, but the commentators do. Ibn 'Abbas says ash-Sham, in both al-Qurtubi and al-Baghawi. Muqatil's answer differs between the two books: al-Qurtubi's text gives Safad, a town of the towns of Lut, while al-Baghawi's gives Zughar. Al-Baghawi adds, under qila, al-Urdunn. Al-Qurtubi also relays, under qila and with no source, a story about a place in the land of al-Khalil; it is left aside here.",
            "bn": "ওয়ামদূ হাইসু তু'মারূন: আর যেখানে যেতে আদেশ করা হচ্ছে, সেদিকে চলে যাও। ক্রিয়াটি কর্মবাচ্যে, আয়াত কোনো জায়গার নাম বলে না, তবে তাফসীরকারেরা বলেন। ইবন আব্বাস (রাঃ) বলেন শাম, কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই। মুকাতিলের জবাব দুই কিতাবে দুই রকম। কুরতুবীর পাঠে আছে সাফাদ, লূতের জনপদগুলোর একটি। বাগাভীর পাঠে আছে যুগার। বাগাভী কীলা দিয়ে আরও যোগ করেন উরদুন। কুরতুবী কীলা দিয়ে, কোনো সূত্র ছাড়া, খলীল (ইবরাহীম আঃ)-এর দেশে এক জায়গা নিয়ে একটি কাহিনিও আনেন। সেটি এখানে নেওয়া হয়নি।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di read the clause less for its map than for its manner. Ibn Kathir: it was as if someone were with them guiding them on the way. As-Sa'di: as if they had a guide with them showing them where to turn. The Muyassar names the purpose: hasten to where Allah has commanded you, so that you may be in a safe place. What Lut (AS) and his family receive, then, is not a destination they chose but a direction they were given, the next step clear before the road's end was.",
            "bn": "ইবন কাসীর ও সা'দী এ অংশটি পড়েন মানচিত্রের চেয়ে বেশি চলার ধরন দিয়ে। ইবন কাসীর বলেন: যেন তাদের সঙ্গে কেউ ছিলেন, যিনি তাদের পথ দেখিয়ে নিচ্ছিলেন। সা'দী বলেন: যেন তাদের সঙ্গে একজন পথপ্রদর্শক ছিলেন, যিনি বলে দিচ্ছিলেন কোন দিকে মুখ ফেরাতে হবে। মুয়াসসার উদ্দেশ্যটা বলে দেয়: আল্লাহ যেখানে যেতে আদেশ করেছেন, সেদিকে দ্রুত চলো, যাতে নিরাপদ জায়গায় পৌঁছাতে পারো। অর্থাৎ লূত (আঃ) ও তাঁর পরিবার নিজেরা কোনো গন্তব্য বেছে নেননি। তাঁরা পেয়েছিলেন একটি দিক। পথের শেষ দেখা যাওয়ার আগেই পরের পদক্ষেপটা পরিষ্কার ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Departure, Not a Verdict",
          "bn": "বিদায়ের আদেশ, রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a particular people of the past, the people of Lut (AS), only as the text describes them, and an order given to one family on one night. The punishment it points to is Allah's act, not any person's. It licenses nothing against any living person or community, and hands no reader a verdict to pronounce on anyone or a part to play in anyone's ruin. Even the ban on looking back, as Ibn Kathir reads it, asks the saved to turn away, not to look on.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের একটি নির্দিষ্ট জাতি, লূত (আঃ)-এর কওম সম্পর্কে শুধু ততটুকুই বলে, যতটুকু পাঠে আছে। আর বলে একটি পরিবারকে এক রাতে দেওয়া একটি আদেশের কথা। যে আজাবের দিকে আয়াত ইঙ্গিত করে, তা আল্লাহর কাজ, কোনো মানুষের নয়। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কোনো পাঠকের হাতে কারও বিরুদ্ধে রায় ঘোষণার ভার দেয় না, কারও ধ্বংসে ভূমিকা রাখার সুযোগও দেয় না। ইবন কাসীরের পাঠে এমনকি পেছন ফিরে না তাকানোর নিষেধও রক্ষা পাওয়া মানুষদের বলে মুখ ফিরিয়ে নিতে, তাকিয়ে দেখতে নয়।"
          },
          {
            "en": "A word on the sources. Ibn Kathir's abridged English treats 15:65 and 15:66 together, and only its lines on this verse are used. The Ma'arif al-Qur'an text returned for this verse covers 15:48 to 15:57 and is set aside as off-verse. No commentary consulted attaches a hadith to this verse; the report from Abu Dawud above is general, quoted only beside Ibn Kathir's parallel. The messengers' arrival in 15:61 and their words in 15:64 are pointed to, not retold, and the morning that follows belongs to 15:66.",
            "bn": "সূত্র নিয়ে কয়েকটি কথা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬৫ ও ১৫:৬৬ একসঙ্গে আলোচনা করে। এখানে নেওয়া হয়েছে শুধু এ আয়াত নিয়ে তার কথাগুলো। এ আয়াতের জন্য মাআরিফুল কুরআনের যে অংশ পাওয়া গেছে, তা ১৫:৪৮ থেকে ১৫:৫৭ পর্যন্ত আয়াতের আলোচনা, তাই তা বাদ রাখা হয়েছে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। উপরে আবু দাউদের যে বর্ণনা এসেছে, তা সাধারণ বর্ণনা, এনেছি শুধু ইবন কাসীরের তুলনার পাশে রাখতে। ১৫:৬১ আয়াতে ফেরেশতাদের আগমন আর ১৫:৬৪ আয়াতে তাঁদের কথার দিকে শুধু ইঙ্গিত করা হয়েছে, আর পরের ভোরের আলোচনা ১৫:৬৬ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding the Slow Ones",
          "bn": "পিছিয়ে পড়াদের আগলে রাখা"
        },
        "p": [
          {
            "en": "What does the verse ask of a reader who will never leave a town by night? What follows is reflection, not report, but the commentators' reasons give it shape. Whoever is placed last is placed there to guard: so that he would protect them better, so that none would fall behind. Every household, and every group setting out on something hard, has its slow walkers. A parent, a teacher, an imam or anyone in charge can ask whether they lead from where they are seen, or from where a loss would be noticed first.",
            "bn": "যে পাঠক কোনোদিন রাতের অন্ধকারে জনপদ ছেড়ে পালাবেন না, তাঁর কাছে এ আয়াত কী চায়? এখান থেকে যা বলা হচ্ছে তা চিন্তা, বর্ণনা নয়। তবে তাফসীরকারদের দেওয়া কারণগুলোই এর কাঠামো জোগায়। যাঁকে সবার শেষে রাখা হলো, তাঁকে রাখা হলো পাহারার জন্য: যাতে তিনি সবাইকে আরও ভালোভাবে আগলে রাখেন, যাতে কেউ পিছিয়ে না পড়ে। প্রতিটি পরিবারে, কঠিন কোনো কাজে রওনা দেওয়া প্রতিটি দলে, কিছু ধীর পায়ের মানুষ থাকে। বাবা-মা, শিক্ষক, ইমাম, কিংবা যে-কোনো দায়িত্বশীল নিজেকে জিজ্ঞেস করতে পারেন: আমি কি সেখান থেকে নেতৃত্ব দিই যেখানে সবাই আমাকে দেখে, নাকি সেখান থেকে যেখানে কেউ হারিয়ে গেলে সবার আগে চোখে পড়ে?"
          },
          {
            "en": "The ban on looking back gives a second question. On al-Qurtubi's reading it is about not slowing down; on Ibn Kathir's, about not lingering over what befell others; on al-Baghawi's, about not being undone by fear. Each fits something in ordinary life: a habit already left but still glanced at, someone else's fall watched too closely, a dread that stops the feet. And the last command gathers the rest: continue to where you are commanded, as if a guide walked with you. The next step can be clear before the road's end is.",
            "bn": "পেছন ফিরে না তাকানোর নিষেধ থেকে আসে দ্বিতীয় প্রশ্ন। কুরতুবীর পাঠে এর মানে গতি না কমানো। ইবন কাসীরের পাঠে, অন্যের উপর যা নেমেছে তার দিকে তাকিয়ে না থাকা। বাগাভীর পাঠে, ভয়ে ভেঙে না পড়া। প্রতিটিই রোজকার জীবনের কিছু না কিছুর সঙ্গে মেলে। যে অভ্যাস ছেড়ে এসেছি, তবু আড়চোখে তাকাই। অন্যের পতন, যা দরকারের চেয়ে বেশি মন দিয়ে দেখি। এমন আতঙ্ক, যা পা থামিয়ে দেয়। আর শেষ আদেশটি বাকিগুলোকে একসঙ্গে বেঁধে দেয়: যেখানে যেতে বলা হয়েছে সেদিকে চলো, যেন একজন পথপ্রদর্শক সঙ্গে হাঁটছেন। পথের শেষ দেখা না গেলেও পরের পদক্ষেপটা পরিষ্কার হতে পারে।"
          }
        ]
      }
    ]
  },
  "15:66": {
    "sections": [
      {
        "h": {
          "en": "Between the Order and the Knock",
          "bn": "আদেশ আর দরজায় কড়া নাড়ার মাঝে"
        },
        "p": [
          {
            "en": "Surah al-Hijr tells the night of Lut (AS) in a handful of short verses. In 15:61 and 15:62 the messengers reach his family and he finds them strangers. In 15:63 and 15:64 they say what they have brought, and in 15:65 they order him out with his family in a portion of the night, walking behind them, with no one turning to look back. That order has its own verse, and only its outline is needed here. Then the voice changes. The angels have been speaking; now Allah speaks: wa-qadayna ilayhi, and We conveyed to him.",
            "bn": "সূরা হিজর লূত (আঃ)-এর সেই রাতের কথা বলে অল্প কয়েকটি ছোট আয়াতে। ১৫:৬১ ও ১৫:৬২ আয়াতে ফেরেশতারা তাঁর পরিবারের কাছে আসেন, আর তিনি তাঁদের অচেনা মনে করেন। ১৫:৬৩ ও ১৫:৬৪ আয়াতে তাঁরা জানান কী নিয়ে এসেছেন। ১৫:৬৫ আয়াতে তাঁরা আদেশ দেন, রাতের এক অংশে পরিবার নিয়ে বেরিয়ে পড়ুন, তাদের পেছনে পেছনে চলুন, আর কেউ যেন ফিরে না তাকায়। সে আদেশের আলোচনা তার নিজের আয়াতে, এখানে শুধু তার রূপরেখাটুকু দরকার। এরপরই বক্তা বদলে যান। এতক্ষণ কথা বলছিলেন ফেরেশতারা, এবার কথা বলছেন আল্লাহ নিজে: ওয়া কাদাইনা ইলাইহি, আর আমি তাকে জানিয়ে দিলাম।"
          },
          {
            "en": "The verse is nine Arabic words. Dhalika al-amr, that matter, is named first and then opened out: anna dabira ha'ula'i maqtu'un musbihin, that the last remnant of these would be cut off as morning came. Only after it, in 15:67, does the city arrive at his door, rejoicing, and the page on that verse reads their coming and the question of the order of events. No occasion of revelation is recorded for this verse in the texts consulted for it, and none is supplied. Its context is its place in the story.",
            "bn": "আরবিতে আয়াতটি ৯টি শব্দের। প্রথমে বলা হয় যালিকাল আমর, সেই বিষয়টি। তারপর বিষয়টা খুলে বলা হয়: আন্না দাবিরা হাউলাই মাকতূউম মুসবিহীন, সকাল হতেই এদের শেষ চিহ্নটুকুও কেটে ফেলা হবে। এর পরেই, ১৫:৬৭ আয়াতে, শহরের লোকেরা খুশিতে মেতে তাঁর দরজায় আসে। তাদের আসা আর ঘটনাক্রমের প্রশ্নটি সে আয়াতের পাতায় আলোচিত হয়েছে। যেসব গ্রন্থ দেখা হয়েছে, তার কোনোটিতে এ আয়াতের শানে নুযূল নেই, এখানেও কিছু যোগ করা হয়নি। কাহিনির ভেতরে আয়াতটির অবস্থানই তার প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Points to Lut",
          "bn": "লূতের দিকে মুখ করা এক ক্রিয়া"
        },
        "p": [
          {
            "en": "The commentators agree on the sense of wa-qadayna ilayhi and differ in how they put it. Al-Qurtubi and the Muyassar gloss it with a single verb, awhayna, We revealed, and both name the recipient: We revealed to Lut. At-Tabari carries the same gloss from Ibn Zayd, through Yunus and Ibn Wahb: wa-awhayna ilayhi, and We revealed to him. Something had been decided, and what the verse stresses is that it was passed on to Lut.",
            "bn": "ওয়া কাদাইনা ইলাইহির অর্থে তাফসীরকারেরা একমত, তবে বলার ধরন একেকজনের একেক রকম। কুরতুবী আর মুয়াসসার একটিমাত্র ক্রিয়া দিয়ে ব্যাখ্যা করেন: আওহাইনা, আমি ওহী পাঠালাম। দুজনেই প্রাপকের নাম বলেন: লূতের কাছে ওহী পাঠালাম। তাবারী একই ব্যাখ্যা আনেন ইবন যায়দ থেকে, ইউনুস ও ইবন ওয়াহবের সূত্রে: ওয়া আওহাইনা ইলাইহি, আর আমি তার কাছে ওহী পাঠালাম। কিছু একটা আগেই স্থির হয়ে ছিল। আয়াত জোর দেয় এ কথায় যে, সেটা লূতের কাছে পৌঁছে দেওয়া হলো।"
          },
          {
            "en": "At-Tabari's own wording puts a second image ahead of that gloss: faraghna ila Lut min dhalika al-amr, a verb of completion, as though the matter were concluded and then brought to Lut. Al-Baghawi uses the same verb with one change of recipient, faraghna ila Al Lut, to the family of Lut. He then explains it twice over: ahkamna, We made firm the matter We had commanded concerning the people of Lut, and akhbarnahu, We informed him. In both men's hands the verb holds a decision completed and a decision made known.",
            "bn": "তাবারীর নিজের ভাষায় এর আগে আরেকটি ছবি আসে: ফারাগনা ইলা লূতিন মিন যালিকাল আমর। ফারাগনা শেষ করে ফেলার ক্রিয়া। যেন বিষয়টার নিষ্পত্তি হয়ে গেল, তারপর তা লূতের কাছে পৌঁছানো হলো। বাগাভীও একই ক্রিয়া ব্যবহার করেন, শুধু প্রাপক বদলে: ফারাগনা ইলা আলি লূত, লূতের পরিবারের কাছে। তারপর দুইভাবে খুলে বলেন। আহকামনা: লূতের কওমের ব্যাপারে যে আদেশ দিয়েছিলাম তা পাকা করে ফেললাম। আর আখবারনাহু: তাকে খবর দিলাম। দুজনের ব্যাখ্যাতেই ক্রিয়াটির মধ্যে দুটো জিনিস আছে, সম্পন্ন হওয়া এক সিদ্ধান্ত আর জানিয়ে দেওয়া এক সিদ্ধান্ত।"
          },
          {
            "en": "Ibn Kathir's gloss looks at time: taqaddamna ilayhi fi hadha, We told him of this beforehand. His abridged English commentary, which takes 15:65 and 15:66 together, says the same: We made this decree known to him, meaning We had already told him. As-Sa'di uses the verb of news, akhbarnahu, and qualifies it, as the next section shows. The Qur'an uses qada with ila twice more. In 17:4, We conveyed to the Children of Israel in the Scripture; in 28:44, when We revealed to Musa (AS) the command, al-amr, the very word used here.",
            "bn": "ইবন কাসীরের ব্যাখ্যার নজর সময়ের দিকে: তাকাদ্দামনা ইলাইহি ফী হাযা, এ ব্যাপারে আমি তাকে আগেভাগেই জানিয়ে রেখেছিলাম। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬৫ ও ১৫:৬৬ একসঙ্গে আলোচনা করে, সেখানেও একই কথা: এ ফয়সালা তাকে জানিয়ে দিলাম, অর্থাৎ আগেই বলে রেখেছিলাম। সা'দী খবর দেওয়ার ক্রিয়া আখবারনাহু ব্যবহার করেন, সঙ্গে একটি শর্ত জুড়ে দেন, যা পরের অংশে আসছে। কুরআনে কাদা ক্রিয়া ইলা-র সঙ্গে আরও দুবার এসেছে। ১৭:৪ আয়াতে: আমি কিতাবে বনী ইসরাঈলকে জানিয়ে দিয়েছিলাম। আর ২৮:৪৪ আয়াতে: যখন আমি মূসা (আঃ)-কে আল-আমর, অর্থাৎ নির্দেশ দিয়েছিলাম। এখানেও ঠিক এই শব্দটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "News With No Exception",
          "bn": "যে খবরে কোনো ব্যতিক্রম নেই"
        },
        "p": [
          {
            "en": "As-Sa'di's full gloss is akhbarnahu khabaran la mathnawiyya fihi: We informed him with news in which there is no exception. Of the comments on this verse, his is the one that looks at the kind of news rather than the way it travelled. What Lut (AS) heard, on this reading, was not a possibility, nor a warning that might yet be lifted. It was the outcome. Al-Baghawi's ahkamna, We made the matter firm, points the same way from the side of the decision itself, before any telling.",
            "bn": "সা'দীর পুরো ব্যাখ্যা হলো: আখবারনাহু খাবারান লা মাসনাবিয়্যাতা ফীহি, আমি তাকে এমন খবর দিলাম, যার মধ্যে কোনো ব্যতিক্রম নেই। এ আয়াতের ব্যাখ্যাগুলোর মধ্যে কেবল তাঁরটাই খবরটা কোন পথে গেল তা না দেখে খবরটা কেমন ছিল তা দেখে। এ পাঠ অনুযায়ী লূত (আঃ) যা শুনলেন তা কোনো সম্ভাবনা ছিল না। এমন সতর্কবাণীও ছিল না, যা পরে তুলে নেওয়া হতে পারে। সেটা ছিল চূড়ান্ত পরিণাম। বাগাভীর আহকামনা, অর্থাৎ বিষয়টা আমি পাকা করে ফেললাম, একই দিকে ইঙ্গিত করে। তবে তা খবর দেওয়ার দিক থেকে নয়, সিদ্ধান্তের দিক থেকে, জানানোর আগের ধাপে।"
          },
          {
            "en": "Set beside Ibn Kathir's beforehand, the comments give the decree three marks. It was revealed, it was settled, and it was told ahead of time. The order of the telling is still worth noticing: the reader holds the end of the night before the crowd appears. Whether Lut (AS) himself knew it before the crowd came or only after is a question of sequence, which the page on 15:67 takes up from Ibn Kathir. This verse settles only what he was told.",
            "bn": "ইবন কাসীরের 'আগেভাগে' কথাটির পাশে রাখলে ফয়সালাটির তিনটি বৈশিষ্ট্য দাঁড়ায়। তা ওহীর মাধ্যমে জানানো, তা চূড়ান্ত, আর তা আগেই বলে দেওয়া। তবু বর্ণনার ক্রমটা লক্ষ করার মতো। ভিড় হাজির হওয়ার আগেই পাঠকের হাতে রাতের শেষটা চলে আসে। লূত (আঃ) নিজে ভিড় আসার আগে তা জেনেছিলেন, নাকি পরে, সেটা ঘটনাক্রমের প্রশ্ন। ইবন কাসীরের বরাতে ১৫:৬৭ আয়াতের পাতা সে প্রশ্ন তুলেছে। এ আয়াত শুধু এটুকু নিশ্চিত করে যে তাঁকে কী জানানো হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "We Said, in 'Abdullah's Wording",
          "bn": "আবদুল্লাহর পাঠে: আমি বললাম"
        },
        "p": [
          {
            "en": "At-Tabari and al-Baghawi both report a wording from the reading of 'Abdullah. At-Tabari gives it as wa-qulna inna dabira ha'ula'i maqtu'un musbihin: and We said, the last of these will be cut off at morning. Al-Baghawi has wa-qulna lahu, and We said to him. At-Tabari introduces it with dhukira, it is mentioned. Al-Baghawi brings it as evidence, yadullu 'alayhi, for his gloss that qadayna here means We informed him. In both it serves to explain the received text, not to replace it.",
            "bn": "তাবারী ও বাগাভী দুজনেই আবদুল্লাহর পাঠ থেকে একটি শব্দরূপ উল্লেখ করেন। তাবারীর বর্ণনায় তা হলো: ওয়া কুলনা ইন্না দাবিরা হাউলাই মাকতূউম মুসবিহীন, আর আমি বললাম, সকাল হতেই এদের শেষজন পর্যন্ত কেটে ফেলা হবে। বাগাভীর বর্ণনায়: ওয়া কুলনা লাহু, আর আমি তাকে বললাম। তাবারী কথাটা শুরু করেন যুকিরা দিয়ে, অর্থাৎ বলা হয়ে থাকে। বাগাভী এটাকে প্রমাণ হিসেবে আনেন, ইয়াদুল্লু আলাইহি। তাঁর ব্যাখ্যা হলো, এখানে কাদাইনা মানে আমি তাকে খবর দিলাম, আর এ পাঠ সে ব্যাখ্যার পক্ষে সাক্ষ্য দেয়। দুজনের কাছেই এ পাঠ প্রচলিত পাঠের অর্থ বোঝার সহায়, তার বিকল্প নয়।"
          },
          {
            "en": "The variant shows the shape of the sentence. With wa-qulna, what follows is plainly reported speech, opened by inna. In the received text it is opened by anna, and at-Tabari explains how it fits. Anna dabira, he says, stands in the accusative as a restatement, radd, of al-amr, the thing on which the decree falls: that matter is that the last of them would be cut off. Or it is accusative because a preposition has dropped away, so that the sense is bi-anna: We conveyed to him that matter, with the news that the last of these would be cut off.",
            "bn": "এ ভিন্ন পাঠ বাক্যটির গড়ন বুঝিয়ে দেয়। ওয়া কুলনা থাকলে পরের অংশ সোজাসুজি উদ্ধৃত কথা, শুরু হয় ইন্না দিয়ে। প্রচলিত পাঠে তা শুরু হয় আন্না দিয়ে, আর বাক্যে এটি কীভাবে বসে তা তাবারী খুলে বলেন। তাঁর মতে আন্না দাবিরা যবরযুক্ত, কারণ এটি আল-আমরেরই পুনরুক্তি, যার উপর ফয়সালাটি এসে পড়েছে। অর্থাৎ সেই বিষয়টি হলো এই যে, তাদের শেষজন পর্যন্ত কেটে ফেলা হবে। আরেক সম্ভাবনা হলো, মাঝখান থেকে একটি অব্যয় বাদ পড়েছে, তাই যবর। তখন অর্থ দাঁড়ায় বি-আন্না: আমি তাকে সে বিষয়টি জানালাম এই খবরসহ যে, এদের শেষজন পর্যন্ত কেটে ফেলা হবে।"
          },
          {
            "en": "Either way, dhalika al-amr does not stay vague for long. The verse first points at the matter with a word for something at a distance, that, and only then says what it is. The reader, like Lut (AS), is told that a matter has been decided before being told its content. The English translation used here marks the same movement with a bracket: And We conveyed to him [the decree] of that matter, and then the decree itself.",
            "bn": "যেভাবেই পড়া হোক, যালিকাল আমর বেশিক্ষণ অস্পষ্ট থাকে না। আয়াত প্রথমে দূরের দিক নির্দেশ করার শব্দ যালিকা, অর্থাৎ 'সেই' দিয়ে বিষয়টির দিকে ইশারা করে, তারপর জানায় বিষয়টা কী। লূত (আঃ)-এর মতো পাঠকও আগে জানতে পারেন যে একটা বিষয় স্থির হয়ে গেছে, তারপর জানেন তার ভেতরের কথা। এখানে ব্যবহৃত ইংরেজি অনুবাদও বন্ধনী দিয়ে একই ধাপ দেখায়: আমি তাকে সেই বিষয়ের [ফয়সালা] জানিয়ে দিলাম, তারপর আসে ফয়সালাটি নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Last in Line, the Root",
          "bn": "সারির শেষজন, আর শিকড়"
        },
        "p": [
          {
            "en": "Dabir is the word that carries the verdict. At-Tabari glosses dabira ha'ula'i as akhira qawmika wa-awwalahum, the last of your people and the first of them, and the predicate as majdhudh musta'sal, severed and uprooted. Al-Baghawi reads dabir as asluhum, their root, and maqtu' as musta'sal. The two images face opposite ways, the last one in a line and the root beneath a plant, and they arrive at the same place. Cut off the last and no one is left behind; cut the root and nothing grows again.",
            "bn": "রায়টা বহন করে দাবির শব্দটি। তাবারী দাবিরা হাউলাইয়ের ব্যাখ্যা দেন: আখিরা কওমিকা ওয়া আওওয়ালাহুম, তোমার কওমের শেষজন এবং প্রথমজন। আর বিধেয় অংশের ব্যাখ্যা দেন মাজযূয মুসতা'সাল, কেটে ফেলা, মূলসহ উপড়ে ফেলা। বাগাভী দাবিরের অর্থ করেন আসলুহুম, তাদের মূল বা শিকড়। মাকতূর অর্থও তিনি করেন মুসতা'সাল। দুটো ছবি দুই দিকে তাকায়। একটিতে সারির শেষ মানুষটি, অন্যটিতে গাছের নিচের শিকড়। তবু দুটো গিয়ে থামে একই জায়গায়। শেষজনকেও কেটে ফেললে পেছনে আর কেউ থাকে না। শিকড় কাটলে আর কিছুই গজায় না।"
          },
          {
            "en": "The others say the same in plainer words. At-Tabari carries a report from Ibn 'Abbas, through al-Qasim, al-Husayn, Hajjaj and Ibn Jurayj: the uprooting of their destruction, at morning. He adds that the people of interpretation said the like. The Muyassar says Lut's people would be uprooted by destruction 'an akhirihim, to the last of them, and Ibn Kathir's abridged English has rooted out. Ha'ula'i, these, points at a people the passage has not yet shown on stage. At-Tabari and the Muyassar both make it explicit: your people.",
            "bn": "অন্যরা একই কথা বলেন আরও সহজ ভাষায়। তাবারী ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, কাসিম, হুসাইন, হাজ্জাজ ও ইবন জুরাইজের সূত্রে: সকালবেলা তাদের ধ্বংস করে সমূলে উপড়ে ফেলা। তিনি আরও বলেন, তাফসীরবিদরাও এমনটাই বলেছেন। মুয়াসসার বলে, লূতের কওমকে ধ্বংস করে আন আখিরিহিম, অর্থাৎ শেষজন পর্যন্ত নির্মূল করা হবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরে আছে rooted out, সমূলে উৎখাত। হাউলাই, অর্থাৎ 'এরা', এমন লোকদের দিকে ইশারা করে, যাদের এ অংশ তখনো সামনে আনেনি। তাবারী ও মুয়াসসার দুজনেই কথাটা খোলাসা করে দেন: তোমার কওম।"
          },
          {
            "en": "Al-Qurtubi adds a parallel, nadhiruhu, its counterpart: fa-quti'a dabiru l-qawmi lladhina zalamu, so the last remnant of the people who did wrong was cut off, from 6:45. The phrase comes twice more, in 7:72 of the people of Hud (AS) and in 8:7, where Allah intends to cut off the remnant of the disbelievers. In each the cutting is Allah's act or is left without a named agent. None of them hands the act to any person.",
            "bn": "কুরতুবী একটি সমতুল্য আয়াতের কথা বলেন, নাযীরুহু: ফাকুতিআ দাবিরুল কওমিল্লাযীনা যালামূ, অতঃপর যারা যুলম করেছিল তাদের শিকড় কেটে দেওয়া হলো। আয়াতটি ৬:৪৫। কথাটি আরও দুবার এসেছে। ৭:৭২ আয়াতে হূদ (আঃ)-এর কওমের ব্যাপারে, আর ৮:৭ আয়াতে, যেখানে আল্লাহ কাফিরদের শিকড় কেটে দিতে চান। প্রতিটি জায়গায় কেটে ফেলার কাজটি হয় আল্লাহর, নয়তো কর্তার নামই নেওয়া হয়নি। কোনোটিতেই এ কাজ কোনো মানুষের হাতে তুলে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Cut Off as Day Broke",
          "bn": "ভোর হতেই নির্মূল"
        },
        "p": [
          {
            "en": "Musbihin closes the verse. At-Tabari glosses it idha asbahu, aw hina yusbihun: when they entered the morning, or at the time they would enter it. Earlier in the same passage he puts it as sabaha laylatihim, the morning after that night of theirs. Al-Baghawi has idha dakhalu fi s-subh, when they entered the morning. Al-Qurtubi and the Muyassar say 'inda tulu' as-subh, at the breaking of the dawn. Ibn Kathir says waqt as-sabah, the time of morning, and cites 11:81: their appointment is the morning; is not the morning near?",
            "bn": "আয়াত শেষ হয় মুসবিহীন শব্দে। তাবারী এর ব্যাখ্যা দেন ইযা আসবাহূ, আও হীনা ইউসবিহূন: যখন তারা সকালে প্রবেশ করল, অথবা যে সময়ে তারা সকালে প্রবেশ করবে। একই আলোচনার শুরুতে তিনি বলেন সাবাহা লাইলাতিহিম, তাদের সেই রাতের পরের সকাল। বাগাভীর ভাষায় ইযা দাখালূ ফিস সুবহ, যখন তারা সকালে প্রবেশ করল। কুরতুবী ও মুয়াসসার বলেন ইনদা তুলূইস সুবহ, ভোরের আলো ফোটার সময়। ইবন কাসীর বলেন ওয়াকতাস সাবাহ, সকালবেলা। তিনি ১১:৮১ আয়াতও উদ্ধৃত করেন: সকাল হলো তাদের নির্ধারিত সময়, সকাল কি নিকটে নয়?"
          },
          {
            "en": "As-Sa'di turns the word around: sa-yusbihuhum al-'adhab alladhi yajtahuhum wa-yasta'siluhum, the punishment will come upon them at morning, sweeping them away and uprooting them. In the others the word marks an hour, the people entering the morning; in as-Sa'di the punishment itself is the visitor, arriving with the day. Al-Qurtubi adds only wa-qad taqaddam, it has been discussed already. How this morning fits the sunrise of 15:73, and the same word musbihin in 15:83, is read on the page for 15:74 and is not repeated here.",
            "bn": "সা'দী শব্দটিকে অন্য দিক থেকে পড়েন: সাইউসবিহুহুমুল আযাবুল্লাযী ইয়াজতাহুহুম ওয়া ইয়াসতা'সিলুহুম। অর্থাৎ সকালবেলা আযাব তাদের উপর এসে পড়বে, তাদের ভাসিয়ে নেবে, মূলসহ উপড়ে ফেলবে। অন্যদের ব্যাখ্যায় শব্দটি একটি সময় চিহ্নিত করে, যখন লোকেরা সকালে প্রবেশ করে। সা'দীর ব্যাখ্যায় আযাব নিজেই আগন্তুক, দিনের সঙ্গে সঙ্গে হাজির হয়। কুরতুবী শুধু এটুকু যোগ করেন: ওয়া কাদ তাকাদ্দাম, এ আলোচনা আগে হয়ে গেছে। এই সকাল ১৫:৭৩ আয়াতের সূর্যোদয়ের সঙ্গে কীভাবে মেলে, আর ১৫:৮৩ আয়াতে একই মুসবিহীন শব্দের কথা, ১৫:৭৪ আয়াতের পাতায় আলোচিত হয়েছে। এখানে তার পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Told, Not Handed Over",
          "bn": "জানানো হয়েছে, দায়িত্ব দেওয়া হয়নি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports a decree of Allah about a particular people of the past, conveyed to their prophet on a particular night, and it describes them only as the text describes them. The act it announces is Allah's. It licenses nothing against any living person or community, and no reader inherits from it a verdict to pronounce on anyone or to carry out. Lut (AS) himself is told the outcome and told to leave; nothing in this verse or beside it gives him, or anyone after him, a part in bringing it about.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের একটি নির্দিষ্ট জাতির ব্যাপারে আল্লাহর এক ফয়সালার খবর দেয়, যা এক নির্দিষ্ট রাতে তাদের নবীকে জানানো হয়েছিল। আয়াত তাদের যেভাবে বর্ণনা করে, শুধু সেভাবেই তাদের কথা বলে। যে কাজের ঘোষণা এখানে, তা আল্লাহর কাজ। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও উপর রায় ঘোষণা করার বা তা কার্যকর করার কোনো উত্তরাধিকারও এ থেকে কোনো পাঠক পান না। লূত (আঃ)-কে নিজেই পরিণামটা জানানো হয়েছে আর চলে যেতে বলা হয়েছে। এ আয়াতে বা এর আশপাশে কোথাও তাঁকে, কিংবা তাঁর পরে কাউকে, সে পরিণাম ঘটানোর কোনো ভূমিকা দেওয়া হয়নি।"
          },
          {
            "en": "A word on the sources. Ibn Kathir's abridged English treats 15:65 and 15:66 together, and only its lines on this verse, with one on 15:65 below, are used. The Ma'arif al-Qur'an text returned for this verse covers 15:48 to 15:57, and is set aside as off-verse. No commentary consulted attaches a hadith to this verse, and none is supplied. The report from Ibn 'Abbas carried by at-Tabari explains the verse; it is not a saying of the Prophet ﷺ.",
            "bn": "উৎস নিয়ে দুটো কথা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬৫ ও ১৫:৬৬ একসঙ্গে আলোচনা করে। তার মধ্যে শুধু এ আয়াতের অংশটুকু, আর নিচে ১৫:৬৫ সম্পর্কে একটি লাইন, এখানে নেওয়া হয়েছে। এ আয়াতের জন্য পাওয়া মাআরিফুল কুরআনের অংশটি ১৫:৪৮ থেকে ১৫:৫৭ পর্যন্ত আয়াত নিয়ে, তাই অপ্রাসঙ্গিক বলে বাদ রাখা হয়েছে। দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হয়নি। তাবারীর আনা ইবন আব্বাস (রাঃ)-এর বর্ণনাটি আয়াতের ব্যাখ্যা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Walking Toward a Known Morning",
          "bn": "জানা সকালের দিকে হাঁটা"
        },
        "p": [
          {
            "en": "What does a person do with knowing how something ends? The verse does not say how Lut (AS) received the news, and no commentator consulted here describes it, so what follows is reflection, not report. Being told the end does not cancel the road. 15:65 still sends him out in a portion of the night, behind his family, with no one turning back, to continue on to where they are commanded. The certainty comes together with instructions, not in place of them.",
            "bn": "কোনো কিছুর শেষ কী হবে তা জানা থাকলে মানুষ কী করে? লূত (আঃ) খবরটা কীভাবে গ্রহণ করেছিলেন, আয়াত তা বলে না, আর দেখা কোনো তাফসীরও তার বর্ণনা দেয় না। তাই এখান থেকে যা আসছে তা চিন্তাভাবনা, বর্ণনা নয়। শেষটা জানিয়ে দেওয়ায় পথ বাতিল হয়ে যায় না। ১৫:৬৫ আয়াত তবু তাঁকে রাতের এক অংশে পরিবারের পেছনে পেছনে বের করে নেয়। কেউ ফিরে তাকাবে না, আর যেখানে যেতে বলা হয়েছে সেদিকেই এগিয়ে যাবে। নিশ্চয়তা আসে নির্দেশের সঙ্গে, নির্দেশের বদলে নয়।"
          },
          {
            "en": "That pairing is familiar from ordinary faith. A believer is told how matters end: that Allah's promise is true, that the Hereafter is real, that wrong does not have the last word. None of this releases anyone from the next step. As-Sa'di's phrase, news with no exception in it, describes the kind of certainty that steadies a walker rather than seats him. The certainty lies in the decree; the walking lies with the person. A reader who confuses them may despair of the road, or may stop walking it.",
            "bn": "এ জোড়াটা সাধারণ ঈমানের জীবনেও চেনা। মুমিনকে জানিয়ে দেওয়া হয়েছে বিষয়গুলোর শেষ কোথায়। আল্লাহর ওয়াদা সত্য, আখিরাত বাস্তব, আর অন্যায়ের কথাই শেষ কথা নয়। তবু এর কোনোটিই কাউকে পরের পদক্ষেপ থেকে মুক্তি দেয় না। সা'দীর ভাষায় 'এমন খবর, যার মধ্যে কোনো ব্যতিক্রম নেই'। এ সেই নিশ্চয়তা, যা পথিককে বসিয়ে রাখে না, বরং তার পা শক্ত করে। নিশ্চয়তার জায়গা ফয়সালায়, আর হাঁটার দায় মানুষের নিজের। দুটোকে যে গুলিয়ে ফেলে, সে হয় পথ নিয়েই হতাশ হয়ে পড়ে, নয়তো হাঁটাই থামিয়ে দেয়।"
          },
          {
            "en": "Ibn Kathir's English commentary explains the no looking back of 15:65 as not turning round at the sound of the people's torment, leaving them to what was coming. A reader may hear in that a limit as well as an order. The end of others is not ours to watch, to relish or to hasten. Lut (AS) was told, and then told to go. What have I been told plainly and still treat as uncertain? Which part of the road, known to be mine, am I still waiting to begin?",
            "bn": "ইবন কাসীরের ইংরেজি তাফসীর ১৫:৬৫ আয়াতের 'ফিরে না তাকানো'র ব্যাখ্যা দেয় এভাবে: লোকদের আযাবের চিৎকার শুনে পেছন ফিরে তাকাবে না, যা আসছে তার হাতে তাদের ছেড়ে যাবে। পাঠক এর মধ্যে আদেশের সঙ্গে একটা সীমাও শুনতে পারেন। অন্যদের পরিণাম দাঁড়িয়ে দেখা, তাতে মজা পাওয়া বা তা তাড়াতাড়ি ঘটানো আমাদের কাজ নয়। লূত (আঃ)-কে জানানো হলো, তারপর চলে যেতে বলা হলো। কোন কথা আমাকে স্পষ্ট করে বলা হয়েছে, অথচ আমি এখনো তা অনিশ্চিত ভাবি? পথের কোন অংশটা আমার বলে জানি, অথচ শুরু করার জন্য এখনো অপেক্ষা করছি?"
          }
        ]
      }
    ]
  },
  "15:67": {
    "sections": [
      {
        "h": {
          "en": "Four Words After the Decree",
          "bn": "ফয়সালার পরে চারটি শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Hijr is Makkan, and 15:67 is four Arabic words: wa-ja'a ahlu l-madinati yastabshirun, and the people of the city came, rejoicing. The verses before it have already settled the night. In 15:61 and 15:62 the messengers reach the family of Lut (AS) and he finds them strangers. In 15:63 and 15:64 they tell him what they have brought, a reply read on the page for 15:63. Then 15:65 orders him out by night, and 15:66 reports the decree that these people would be cut off by morning.",
            "bn": "সূরা হিজর মক্কায় নাজিল হয়েছে। ১৫:৬৭ আয়াতে আরবিতে মাত্র চারটি শব্দ: ওয়া জাআ আহলুল মাদীনাতি ইয়াসতাবশিরূন, আর শহরের লোকেরা এল আনন্দ করতে করতে। এর আগের আয়াতগুলোতেই সেই রাতের ফয়সালা হয়ে গেছে। ১৫:৬১ ও ১৫:৬২ আয়াতে প্রেরিত ফেরেশতারা লূত (আঃ)-এর পরিবারের কাছে পৌঁছান, আর তিনি তাঁদের অচেনা মনে করেন। ১৫:৬৩ ও ১৫:৬৪ আয়াতে তাঁরা জানান কী নিয়ে এসেছেন; সে জবাবের আলোচনা আছে ১৫:৬৩ আয়াতের পাতায়। তারপর ১৫:৬৫ আয়াতে রাতেই বেরিয়ে পড়ার আদেশ, আর ১৫:৬৬ আয়াতে সেই সিদ্ধান্ত যে ভোর হতেই এদের মূলসহ কেটে ফেলা হবে।"
          },
          {
            "en": "Only then does the city arrive. What they say to Lut (AS), and what he says to them, begins in 15:68 and runs to 15:72; those verses belong to their own pages and are not read here. This page stays with the four words: who came, and the one word that tells how they came. No occasion of revelation is recorded for the verse in any of the texts consulted for it, and none is supplied here. The verse sits inside a story, and its place in that story is its context.",
            "bn": "এরপরই শহর এসে হাজির হয়। তারা লূত (আঃ)-কে কী বলল আর তিনি তাদের কী বললেন, সে কথা শুরু হয় ১৫:৬৮ আয়াতে এবং চলে ১৫:৭২ পর্যন্ত। ওই আয়াতগুলোর আলোচনা হবে যার যার পাতায়, এখানে নয়। এ পাতা শুধু এই চারটি শব্দ নিয়ে: কারা এল, আর কোন শব্দটি বলে দেয় তারা কীভাবে এল। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিতেই শানে নুযূলের উল্লেখ নেই, তাই এখানেও কিছু যোগ করা হয়নি। আয়াতটি একটি কাহিনির ভেতরে বসানো, আর কাহিনিতে তার অবস্থানই তার প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "Named by Their City",
          "bn": "শহরের নামে যাদের পরিচয়"
        },
        "p": [
          {
            "en": "Ahl al-madina, the people of the city. At-Tabari names it: the people of the city of Sadum, and they are the people of Lut. Al-Baghawi says the same in two words, meaning Sadum. Al-Qurtubi and the Muyassar call it the city of Lut, and as-Sa'di the city in which the people of Lut lived. None of them lingers over the city itself. Each identifies it in a phrase and moves at once to the word that follows, which is where all of their attention goes.",
            "bn": "আহলুল মাদীনা, শহরের লোকেরা। তাবারী শহরটির নাম বলেন: সাদূম নগরীর অধিবাসীরা, আর তারাই লূতের কওম। বাগাভী একই কথা বলেন দুই শব্দে: অর্থাৎ সাদূম। কুরতুবী ও মুয়াসসার একে বলেন লূতের শহর, আর সা'দী বলেন সেই শহর যেখানে লূতের কওম বাস করত। শহর নিয়ে কেউই বেশিক্ষণ থামেন না। প্রত্যেকে এক বাক্যে শহরটা চিনিয়ে দিয়ে সঙ্গে সঙ্গে পরের শব্দে চলে যান। তাঁদের সবার মনোযোগ সেখানেই।"
          },
          {
            "en": "Surah Hud tells the same arrival differently. 11:78 says wa ja'ahu qawmuhu yuhra'una ilayhi: and his people came to him, hurrying toward him. That verse, with its plea over the guests, has been read already in the pages on Hud and is not reopened here. Set side by side, the wording differs in two plain ways. Hud says his people, and al-Hijr says the people of the city. Hud says to him, and al-Hijr names no destination at all. The Muyassar supplies it, to Lut, and as-Sa'di has them come until they reached the house of Lut.",
            "bn": "সূরা হূদ একই আগমনের কথা বলে অন্য ভাষায়। ১১:৭৮ আয়াতে আছে: ওয়া জাআহু কওমুহু ইউহরাঊনা ইলাইহি, তাঁর কওম তাঁর দিকে ছুটে এল। মেহমানদের নিয়ে লূত (আঃ)-এর মিনতিসহ সে আয়াতের আলোচনা সূরা হূদের পাতাগুলোতে আগেই হয়ে গেছে, এখানে তা আর খোলা হচ্ছে না। দুটো আয়াত পাশাপাশি রাখলে শব্দে দুটি সোজা পার্থক্য চোখে পড়ে। হূদে বলা হয়েছে তাঁর কওম, হিজরে শহরের লোকেরা। হূদে আছে তাঁর দিকে, হিজরে কোথায় এল তা বলাই নেই। মুয়াসসার জায়গাটা পূরণ করে দেয়: লূতের কাছে। আর সা'দী বলেন, তারা এসে পৌঁছাল লূতের ঘর পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "News Passed From Mouth to Mouth",
          "bn": "মুখে মুখে ছড়ানো খবর"
        },
        "p": [
          {
            "en": "Yastabshirun is an istif'al form of the root b-sh-r, the root of bushra, good news. The commentators read it from two sides. As-Sa'di and al-Baghawi both gloss it yubashshiru ba'duhum ba'dan: some of them gave the news to others. On that reading the word describes something travelling, a report carried from house to house until the city was on its way. Ibn Kathir reads the same word as a state of the heart: they came mustabshirina bihim farihin, glad about them and rejoicing.",
            "bn": "ইয়াসতাবশিরূন শব্দটি ব-শ-র ধাতুর ইসতিফআল রূপ। এ ধাতু থেকেই এসেছে বুশরা, সুসংবাদ। তাফসীরকারেরা শব্দটিকে দুই দিক থেকে পড়েন। সা'দী ও বাগাভী দুজনেই এর ব্যাখ্যা দেন: ইউবাশশিরু বা'দুহুম বা'দান, তারা একে অন্যকে খবর দিচ্ছিল। এ পাঠে শব্দটি এমন কিছুর ছবি, যা এক ঘর থেকে আরেক ঘরে যায়, যতক্ষণ না গোটা শহর পথে নামে। ইবন কাসীর একই শব্দকে পড়েন মনের অবস্থা হিসেবে: তারা এল মুসতাবশিরীনা বিহিম ফারিহীন, তাদের নিয়ে খুশি হয়ে, উল্লাস করতে করতে।"
          },
          {
            "en": "The Muyassar holds both together: farihun yastabshirun, glad and rejoicing. At-Tabari and al-Qurtubi render it with the participle, mustabshirin, and move straight to its object. These are not rival positions, and nothing in the texts consulted here sets them against each other. They are two faces of one word: the joy, and the telling that spreads the joy. One verb holds both, and that is close to what a crowd is, a feeling passed along until it moves many feet in one direction.",
            "bn": "মুয়াসসার দুটোকে একসঙ্গে রাখে: ফারিহূন ইয়াসতাবশিরূন, খুশি আর উল্লসিত। তাবারী ও কুরতুবী শব্দটিকে কৃদন্ত রূপে বলেন, মুসতাবশিরীন, তারপর সোজা চলে যান কীসে খুশি সেই প্রশ্নে। এগুলো পরস্পরবিরোধী মত নয়। আনা তাফসীরগুলোর কোনোটিতেই এদের একটাকে অন্যটার বিপক্ষে দাঁড় করানো হয়নি। একই শব্দের দুটি দিক: একদিকে আনন্দ, অন্যদিকে সেই আনন্দের খবর ছড়িয়ে দেওয়া। একটা ক্রিয়াই দুটোকে ধরে রেখেছে। ভিড় জিনিসটাও অনেকটা এমন: একটা অনুভূতি হাত থেকে হাতে যায়, আর শেষে অনেকগুলো পা একই দিকে চলতে শুরু করে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Gladdened Them",
          "bn": "তাদের খুশির উৎস"
        },
        "p": [
          {
            "en": "What were they glad about? At-Tabari answers that when they heard a guest had stayed with Lut, they came rejoicing at the guests' arrival in their city, tama'an minhum fi rukub al-fahisha, out of their greed to commit the indecency. He supports it from Qatadah, through Bishr, Yazid and Sa'id: they rejoiced at the guests of the Prophet of Allah, Lut, when they arrived, because of the wrong, al-munkar, that they meant to do to them. Al-Qurtubi and al-Baghawi repeat the phrase of greed almost word for word.",
            "bn": "তারা খুশি হয়েছিল কীসে? তাবারী জবাব দেন: যখন তারা শুনল লূতের ঘরে মেহমান এসেছে, তখন তারা এল তাদের শহরে মেহমানদের আগমনে উল্লসিত হয়ে। কারণ, তামাআন মিনহুম ফী রুকূবিল ফাহিশা, অশ্লীল কাজে লিপ্ত হওয়ার লোভ। নিজের কথার সমর্থনে তিনি বিশর, ইয়াযীদ ও সাঈদের সূত্রে কাতাদাহর উক্তি আনেন: আল্লাহর নবী লূতের মেহমানরা যখন এসে নামল, তারা খুশি হয়ে উঠল। কারণ তাদের সঙ্গে তারা মুনকার, অর্থাৎ গর্হিত কাজ করতে চাইছিল। কুরতুবী ও বাগাভী লোভের সেই কথাটি প্রায় হুবহু দোহরান।"
          },
          {
            "en": "Ibn Kathir adds what had caught the city's attention. They came when they learned of his guests and sabahat wujuhihim, the brightness of their faces. His abridged English commentary, which takes 15:67 to 15:72 together, gives the same: they came when they found out about his handsome guests. As-Sa'di names one more thing in the news that passed between them, iqtidarihim 'alayhim, their power over the guests: they took the strangers to be within their reach. The Muyassar states the aim in a clause: to seize them and commit the indecency with them.",
            "bn": "শহরের নজর কীসে পড়েছিল, ইবন কাসীর তা যোগ করেন। তারা এসেছিল মেহমানদের খবর আর সাবাহাতু উজূহিহিম, তাদের চেহারার উজ্জ্বলতার কথা জেনে। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীর, যা ১৫:৬৭ থেকে ১৫:৭২ একসঙ্গে ধরে, একই কথা বলে: সুদর্শন মেহমানদের খবর পেয়েই তারা এসেছিল। সা'দী তাদের মধ্যে ঘুরতে থাকা খবরে আরেকটি বিষয়ের নাম বলেন: ইকতিদারুহুম আলাইহিম, মেহমানদের উপর তাদের ক্ষমতা। তারা ভেবেছিল অচেনা লোকগুলো তাদের হাতের নাগালে। মুয়াসসার উদ্দেশ্যটা বলে দেয় এক বাক্যে: তাদের ধরে নিয়ে তাদের সঙ্গে অশ্লীল কাজ করা।"
          },
          {
            "en": "That is the whole of what the texts consulted here say, and it is enough. None of the commentators describes more than the intent, and neither does this page. The Qur'an gives the city's purpose in one word and lets the verses after it show where it led. What deserves attention is how the joy is aimed. It is not aimed at good news at all. It is gladness at an opportunity for wrong, shared out among neighbours as though it were a gift.",
            "bn": "আনা তাফসীরগুলো এর বেশি কিছু বলে না, আর এটুকুই যথেষ্ট। তাফসীরকারদের কেউই নিয়তের বাইরে কিছুর বর্ণনা দেননি, এ পাতাও দেবে না। কুরআন শহরের উদ্দেশ্যটা একটি শব্দে জানিয়ে দেয়, আর তা কোথায় গিয়ে ঠেকল তা দেখানোর ভার দেয় পরের আয়াতগুলোকে। খেয়াল করার বিষয় হলো আনন্দটা কোন দিকে তাক করা। কোনো সুসংবাদের দিকে নয়। অন্যায় করার একটা সুযোগ পেয়ে খুশি, আর সেই খুশি প্রতিবেশীদের মধ্যে ভাগ করে দেওয়া হচ্ছে যেন কোনো উপহার।"
          }
        ]
      },
      {
        "h": {
          "en": "Told Out of Order",
          "bn": "ঘটনার ক্রম, বর্ণনার ক্রম"
        },
        "p": [
          {
            "en": "A reader who knows Surah Hud will notice the sequence. There, Lut (AS) is distressed on account of his guests in 11:77, the crowd arrives next, and only in 11:81 do the messengers tell him who they are. Here they declare themselves in 15:63 to 15:66, and the city's arrival comes after. Of the texts consulted, Ibn Kathir alone takes this up. Commenting on 15:68, he notes that Lut said those words to them before he knew they were messengers of Allah, as Surah Hud has it.",
            "bn": "সূরা হূদ যাঁর জানা, তিনি এখানে ক্রমটা খেয়াল করবেন। সেখানে ১১:৭৭ আয়াতে মেহমানদের কারণে লূত (আঃ) দুশ্চিন্তায় পড়েন, তারপর ভিড় এসে পৌঁছায়, আর কেবল ১১:৮১ আয়াতে গিয়ে ফেরেশতারা তাঁকে নিজেদের পরিচয় দেন। এখানে তাঁরা পরিচয় দেন ১৫:৬৩ থেকে ১৫:৬৬ আয়াতে, আর শহরের আগমন আসে তার পরে। আনা তাফসীরগুলোর মধ্যে শুধু ইবন কাসীর এ প্রশ্নটা তোলেন। ১৫:৬৮ আয়াতের ব্যাখ্যায় তিনি বলেন, লূত ওই কথাগুলো বলেছিলেন তাঁরা যে আল্লাহর রাসূল, তা জানার আগেই, যেমনটা সূরা হূদে আছে।"
          },
          {
            "en": "Then he gives the principle. Here, he says, the mention that they were messengers of Allah came first, and the coming of his people and his dispute with them was joined to it; but the wa does not require sequence, especially when there is evidence against it. So on his reading, the and that opens 15:67 does not mean afterwards. None of the other texts consulted here discusses the order. His abridged English commentary adds that all of this happened while they were still unaware of the punishment due to fall on them the following morning.",
            "bn": "তারপর তিনি একটি নীতি বলেন। এখানে, তাঁর ভাষায়, ফেরেশতারা যে আল্লাহর রাসূল সে কথা আগে এসেছে, আর তাঁর কওমের আগমন ও তাদের সঙ্গে তাঁর বাদানুবাদ তার সঙ্গে 'ওয়া' দিয়ে জোড়া হয়েছে। কিন্তু 'ওয়া' ক্রম বোঝানো জরুরি করে না, বিশেষ করে যখন উল্টোটার পক্ষে প্রমাণ থাকে। তাই তাঁর পাঠে ১৫:৬৭ যে 'আর' দিয়ে শুরু, তার মানে 'এরপরে' নয়। আনা বাকি তাফসীরগুলোর কোনোটিই ক্রম নিয়ে কথা বলে না। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীর আরও বলে, এসব যখন ঘটছিল, পরদিন সকালে তাদের উপর যে আযাব নামতে যাচ্ছিল তার কিছুই তারা জানত না।"
          },
          {
            "en": "Whatever the order of events, the order of the telling has an effect worth sitting with. The reader of this surah meets the city's gladness already knowing the decree of 15:66. Their rejoicing is set beside a morning they cannot see. That is no reason to gloat over them, which this page rules out below. It is a reminder that a crowd's certainty about what will please it tonight is no knowledge of what tomorrow holds, and that joy at a wrong is always joy on borrowed time.",
            "bn": "ঘটনা যে ক্রমেই ঘটুক, বর্ণনার এই ক্রমের একটা প্রভাব আছে, যা নিয়ে একটু ভাবা দরকার। এ সূরার পাঠক শহরের উল্লাসের মুখোমুখি হন ১৫:৬৬ আয়াতের ফয়সালা আগে থেকেই জেনে। তাদের আনন্দ পাশাপাশি রাখা হয়েছে এমন এক সকালের সঙ্গে, যা তারা দেখতে পায় না। এতে তাদের নিয়ে উপহাস করার কোনো কারণ নেই, নিচে এ পাতা সে কথা স্পষ্ট করেছে। বরং মনে করিয়ে দেয়, আজ রাতে কীসে মজা মিলবে সে ব্যাপারে ভিড়ের নিশ্চয়তা আগামীকালের কোনো জ্ঞান নয়। আর অন্যায়ে পাওয়া আনন্দের মেয়াদ সবসময়ই ফুরিয়ে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Other Gladnesses",
          "bn": "একই শব্দে ভিন্ন আনন্দ"
        },
        "p": [
          {
            "en": "The same verb appears elsewhere in the Qur'an with very different objects. In 9:124, when a surah is revealed, those who believed find it has increased them in faith, wa hum yastabshirun, and they rejoice. In 39:45, when Allah alone is mentioned, the hearts of those who do not believe in the Hereafter shrink with aversion, and when others besides Him are mentioned, idha hum yastabshirun, at once they rejoice. The word itself is neither praise nor blame. What it takes as its object decides which it is.",
            "bn": "একই ক্রিয়া কুরআনের অন্য জায়গায়ও এসেছে, একেবারে ভিন্ন বিষয় নিয়ে। ৯:১২৪ আয়াতে কোনো সূরা নাজিল হলে যারা ঈমান এনেছে তাদের ঈমান বেড়ে যায়, ওয়া হুম ইয়াসতাবশিরূন, আর তারা আনন্দিত হয়। ৩৯:৪৫ আয়াতে শুধু আল্লাহর কথা বলা হলে আখিরাতে অবিশ্বাসীদের অন্তর বিতৃষ্ণায় সংকুচিত হয়ে যায়। আর তিনি ছাড়া অন্যদের কথা উঠলে, ইযা হুম ইয়াসতাবশিরূন, সঙ্গে সঙ্গে তারা খুশিতে ভরে ওঠে। শব্দটা নিজে প্রশংসাও নয়, নিন্দাও নয়। কীসে খুশি, সেটাই ঠিক করে দেয় কোনটা।"
          },
          {
            "en": "Al-Hijr has already used the root in this very story. In 15:53 to 15:55 the same messengers give Ibrahim (AS) good news, nubashshiruka bi-ghulamin 'alim, of a knowing son, and tell him they have given it in truth; the page for 15:56 reads that exchange. A few verses on, the root returns in a city that has turned it inside out. One household received glad tidings of a child. Another city passed round glad tidings of a wrong. The surah lets the reader hear the difference without comment.",
            "bn": "এই কাহিনিতেই সূরা হিজর ধাতুটি আগে একবার ব্যবহার করেছে। ১৫:৫৩ থেকে ১৫:৫৫ আয়াতে এই ফেরেশতারাই ইবরাহীম (আঃ)-কে সুসংবাদ দেন, নুবাশশিরুকা বিগুলামিন আলীম, এক জ্ঞানী পুত্রের, আর বলেন তাঁরা সত্য নিয়েই সুসংবাদ দিয়েছেন। সে কথোপকথনের আলোচনা আছে ১৫:৫৬ আয়াতের পাতায়। কয়েক আয়াত পরে একই ধাতু ফিরে আসে এমন এক শহরে, যে তাকে উল্টে দিয়েছে। এক ঘরে এসেছিল সন্তানের সুসংবাদ। আরেক শহরে হাতবদল হচ্ছিল অন্যায়ের খুশির খবর। সূরা কোনো মন্তব্য করে না, পার্থক্যটা পাঠক নিজেই শুনতে পান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Licence",
          "bn": "বর্ণনা, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a people as the text describes them, in one story, on one night, in words the Qur'an chose. It licenses nothing against any living person or community, and it gives no one leave for contempt toward anyone. This page stays as restrained as its sources: the commentators name an intent and go no further, and neither does this reading. Whoever takes the verse as a warrant to mock, shame or harm other people has left the verse behind.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একটি জাতির বর্ণনা দেয় ঠিক যেমন কুরআন তাদের বর্ণনা দিয়েছে: একটি কাহিনিতে, একটি রাতে, কুরআনের নিজের বাছাই করা শব্দে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কাউকে কারও প্রতি তাচ্ছিল্য করার ছাড়পত্রও দেয় না। এ পাতা তার উৎসগুলোর মতোই সংযত থাকছে। তাফসীরকারেরা একটা নিয়তের নাম বলে থেমে গেছেন, এ পাঠও এর বেশি এগোবে না। কেউ যদি আয়াতটিকে অন্যকে ঠাট্টা, অপমান বা ক্ষতি করার দলিল বানায়, সে আয়াতকে পেছনে ফেলে চলে গেছে।"
          },
          {
            "en": "A word on the sources. The Ma'arif al-Qur'an text returned for this verse covers 15:48 to 15:57, on the bliss of Paradise, and says nothing about the city, so it is set aside. Ibn Kathir's English abridgement groups 15:67 to 15:72, and only its lines on the arrival, the order and the city's unawareness are used above. No commentary consulted here attaches a hadith to this verse, and none is supplied. Qatadah's words, carried by at-Tabari, are a follower's explanation of the verse, not a saying of the Prophet ﷺ.",
            "bn": "উৎস নিয়ে একটি কথা। এ আয়াতের জন্য যে মাআরিফুল কুরআন পাঠ এসেছে, তা ১৫:৪৮ থেকে ১৫:৫৭ আয়াত নিয়ে, জান্নাতের সুখের আলোচনা। শহর নিয়ে তাতে কিছুই নেই, তাই তা বাদ রাখা হয়েছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬৭ থেকে ১৫:৭২ একসঙ্গে ধরে। তার থেকে শুধু আগমন, ঘটনার ক্রম আর শহরের অজ্ঞতার কথাগুলো ওপরে নেওয়া হয়েছে। আনা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি, এখানেও করা হয়নি। তাবারীর আনা কাতাদাহর কথা একজন তাবিঈর ব্যাখ্যা, নবী ﷺ-এর বাণী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Street Is Glad",
          "bn": "গলি যখন খুশিতে মাতে"
        },
        "p": [
          {
            "en": "The verse is about a crowd, and a crowd is made of people who each decided not to stop. On the reading of as-Sa'di and al-Baghawi, whoever in the city heard the news passed it to someone else. Nothing in the verse records a single voice asking what they were doing. That is the pull of a group: the pleasure of the many makes a wrong feel ordinary, and passing the news along feels like belonging. The question for the reader is not about Sadum. It is where I carry the word.",
            "bn": "আয়াতটি একটি ভিড়ের কথা বলে, আর ভিড় গড়ে ওঠে এমন মানুষদের নিয়ে, যাদের প্রত্যেকে থামবে না বলে ঠিক করেছে। সা'দী ও বাগাভীর পাঠে শহরের যে-ই খবরটা শুনেছে, সে-ই আরেকজনকে জানিয়েছে। আয়াতে এমন একটা কণ্ঠও নেই যে জিজ্ঞেস করে, আমরা কী করছি? দলের টান এমনই। অনেকের আনন্দ দেখে অন্যায়টাকে সাধারণ মনে হয়, আর খবরটা এগিয়ে দিলে মনে হয় আমিও দলের একজন। পাঠকের প্রশ্ন তাই সাদূমকে নিয়ে নয়। প্রশ্ন হলো, কথাটা আমি কোথায় বয়ে নিয়ে যাই।"
          },
          {
            "en": "Much of what spreads today spreads the same way: a rumour about someone's weakness, a clip of someone's shame, a chance to pile on. Each forward is small, and together they make a crowd at a door. The verse invites a simple check. When I feel glad at some news, what exactly am I glad about? If the honest answer is someone else's exposure or harm, then the gladness is the thing to stop, and it can stop with me.",
            "bn": "আজ যা ছড়ায়, তার অনেকটাই ছড়ায় ঠিক এভাবে। কারও দুর্বলতা নিয়ে গুজব, কারও লজ্জার একটা ভিডিও, সবাই মিলে কাউকে চেপে ধরার সুযোগ। প্রতিটা ফরোয়ার্ড ছোট, কিন্তু সব মিলে দরজার সামনে একটা ভিড় তৈরি হয়। আয়াতটি একটা সহজ যাচাইয়ের সুযোগ দেয়। কোনো খবরে খুশি লাগলে নিজেকে জিজ্ঞেস করুন, ঠিক কীসে খুশি হলাম? সৎ উত্তর যদি হয় অন্য কারও গোপন কথা ফাঁস হওয়া বা তার ক্ষতি, তবে থামানোর জিনিস ওই খুশিটাই। আর তা আপনার কাছে এসেই থামতে পারে।"
          },
          {
            "en": "The other half of the night is the house. Guests had come under the roof of Lut (AS), and what he says to protect them belongs to 15:68 and the verses after it. For the reader it is enough to notice who is under their own care: guests, children, workers, the newcomer at work or in the mosque who has nobody to speak for them. Whoever guards them may be standing at the door alone. That is worth being, even when the street is glad.",
            "bn": "সেই রাতের অন্য অর্ধেকটা হলো ঘর। লূত (আঃ)-এর ছাদের নিচে মেহমানরা এসেছিল, আর তাদের রক্ষা করতে তিনি কী বলেন, সে কথা ১৫:৬৮ আয়াত ও তার পরের আয়াতগুলোর। পাঠকের জন্য এটুকু খেয়াল করাই যথেষ্ট যে তাঁর নিজের দায়িত্বে কে আছে। মেহমান, সন্তান, কাজের লোক, কর্মস্থলে বা মসজিদে নতুন আসা সেই মানুষটি, যার পক্ষে কথা বলার কেউ নেই। যে তাদের আগলে রাখে, দরজায় হয়তো সে-ই একা দাঁড়িয়ে। গোটা গলি খুশিতে মাতলেও সেই মানুষটি হওয়া মূল্যবান।"
          }
        ]
      }
    ]
  },
  "15:69": {
    "sections": [
      {
        "h": {
          "en": "Four Words at a Crowded Door",
          "bn": "ভিড় জমা দরজায় চারটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-ttaqu llaha wa la tukhzuni: and fear Allah, and do not disgrace me. These four Arabic words close the speech that begins in 15:68, where Lut (AS) tells the men at his door that the visitors are his guests and asks them not to shame him. Al-Muyassar explains the two verses in a single gloss, and as-Sa'di heads his comment as the explanation of verses 68 and 69 together. So the verse is the second half of a plea, made to men who, as 15:67 has just reported, had come to the house in high spirits.",
            "bn": "ওয়াত্তাকুল্লাহা ওয়া লা তুখযূন: আর আল্লাহকে ভয় করো, আমাকে লাঞ্ছিত করো না। আরবিতে চারটি শব্দ। এগুলো দিয়ে শেষ হচ্ছে সেই কথা, যার শুরু ১৫:৬৮ আয়াতে। সেখানে লূত (আঃ) দরজায় জড়ো হওয়া লোকদের বলেন, আগন্তুকরা তাঁর মেহমান, তাঁকে যেন তারা অপদস্থ না করে। মুয়াসসার দুই আয়াতের ব্যাখ্যা দিয়েছে একটিমাত্র বাক্যে, আর সা'দী তাঁর আলোচনার শিরোনামই দিয়েছেন ৬৮ ও ৬৯ নম্বর আয়াতের তাফসীর। কাজেই এ আয়াত একটি আবেদনের দ্বিতীয় অর্ধেক। আর যাদের উদ্দেশে আবেদন, তারা ১৫:৬৭ অনুযায়ী মহা উৎসাহে ঘরের দিকে ছুটে এসেছিল।"
          },
          {
            "en": "The verse holds one command and one prohibition, and both are addressed to the crowd. The command is plural, ittaqu, fear. The prohibition ends on a short vowel, tukhzuni, where the 'me' is carried by the final kasra alone, just as it is in tafdahuni a verse earlier. Nothing in the verse is said to the guests. No hadith is attached to this verse in the commentaries fetched for it, and none of them gives a cause of revelation, so the verse is read here through its place in the story and what the commentators say of its words.",
            "bn": "আয়াতে একটি আদেশ আর একটি নিষেধ, দুটোই ভিড়ের উদ্দেশে। আদেশটি বহুবচনে: ইত্তাকূ, তোমরা ভয় করো। নিষেধের শব্দ তুখযূন শেষ হয়েছে একটি হ্রস্ব স্বরে। 'আমাকে' অর্থটুকু বহন করছে শুধু শেষের যের, ঠিক যেমন আগের আয়াতের তাফদাহূন শব্দে। মেহমানদের উদ্দেশে আয়াতে কোনো কথা নেই। এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিতে আয়াতের সঙ্গে যুক্ত কোনো হাদীস নেই, শানে নুযূলও নেই। তাই আয়াতটি এখানে পড়া হচ্ছে কাহিনিতে তার অবস্থান আর শব্দগুলো নিয়ে মুফাসসিরদের কথার আলোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Him for Yourselves Too",
          "bn": "নিজেদের জন্যও তাঁকে ভয় করো"
        },
        "p": [
          {
            "en": "At-Tabari glosses the command in a single line: fear Allah concerning me and concerning yourselves, lest His punishment come down upon you (an yahilla bikum 'iqabuhu). The phrase has two objects. 'Concerning me' looks at Lut's own standing as the host of these guests. 'Concerning yourselves' looks at the men, and at what their act would bring down on them. Al-Muyassar keeps the second thread and states it plainly: fear the punishment of Allah, and do not interfere with them. Both commentators, then, tie the command to a consequence, and the consequence they name is His punishment.",
            "bn": "তাবারী আদেশটির ব্যাখ্যা দেন এক লাইনে: আমার ব্যাপারে আর তোমাদের নিজেদের ব্যাপারে আল্লাহকে ভয় করো, পাছে তাঁর শাস্তি তোমাদের উপর নেমে আসে (আন ইয়াহিল্লা বিকুম ইকাবুহু)। এখানে ভয়ের বিষয় দুটি। 'আমার ব্যাপারে' কথাটি লূত (আঃ)-এর নিজের অবস্থানের দিকে ইঙ্গিত করে, তিনি এই মেহমানদের মেজবান। 'তোমাদের নিজেদের ব্যাপারে' কথাটি ইঙ্গিত করে লোকগুলোর দিকে, তাদের কাজ তাদের উপর কী ডেকে আনবে সেদিকে। মুয়াসসার দ্বিতীয় দিকটি ধরে রেখে সোজা কথায় বলে: আল্লাহর শাস্তিকে ভয় করো, মেহমানদের দিকে হাত বাড়িয়ো না। অর্থাৎ দুই মুফাসসিরই আদেশটিকে একটি পরিণামের সঙ্গে জুড়ে দেন, আর সেই পরিণাম হলো আল্লাহর শাস্তি।"
          },
          {
            "en": "That reading turns the appeal outward. In at-Tabari's wording Lut (AS) is not only shielding his guests; he is warning the men for their own sake, and naming what their act would draw down upon them. The command reaches the crowd as counsel before it reaches them as a rebuke. Al-Muyassar's shorter gloss points the same way, since what he asks them to fear is Allah's punishment, not Lut's anger and not the guests' strength. Even at a door under pressure, the plea opens with what is at stake for the very people pressing against it.",
            "bn": "এই ব্যাখ্যায় আবেদনের মুখ ঘুরে যায় বাইরের দিকে। তাবারীর ভাষায় লূত (আঃ) শুধু মেহমানদের আগলাচ্ছেন না, লোকগুলোকেও সাবধান করছেন তাদেরই ভালোর জন্য। তাদের কাজ তাদের উপর কী টেনে আনবে, সেটাও বলে দিচ্ছেন। তাই আদেশটি ভিড়ের কাছে আগে পৌঁছায় উপদেশ হয়ে, ধমক হয়ে পরে। মুয়াসসারের সংক্ষিপ্ত ব্যাখ্যাও সেদিকেই যায়। ভয় করতে বলা হচ্ছে আল্লাহর শাস্তিকে, লূত (আঃ)-এর রাগকে নয়, মেহমানদের শক্তিকেও নয়। চাপের মুখে দাঁড়ানো দরজাতেও আবেদন শুরু হয় তাদের কথা ভেবে, যারা সেই দরজায় চাপ দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Abasement or Embarrassment",
          "bn": "অপমান, নাকি লজ্জা"
        },
        "p": [
          {
            "en": "The prohibition, la tukhzuni, rests on a root that can carry two senses, and al-Qurtubi names both without choosing between them. The word may come from khizy, which he defines as dhull and hawan, abasement and humiliation. Or it may come from khazaya, which he defines as haya' and khajal, shame and embarrassment. He adds that the matter has already been discussed in Surat Hud, where the same words occur at 11:78. In the first sense Lut (AS) asks not to be brought low; in the second, he asks not to be left ashamed.",
            "bn": "নিষেধের শব্দ লা তুখযূন এমন এক ধাতু থেকে, যার দুটি অর্থ হতে পারে। কুরতুবী দুটোই উল্লেখ করেন, কোনোটিকে বেছে নেন না। শব্দটি আসতে পারে খিযয় থেকে, যার মানে তিনি বলেন যুল্ল ও হাওয়ান, অর্থাৎ হীনতা ও অপমান। আবার আসতে পারে খাযায়া থেকে, যার মানে হায়া ও খাজাল, অর্থাৎ লজ্জা ও বিব্রত হওয়া। তিনি জানিয়ে দেন, বিষয়টি সূরা হুদে আগেই আলোচিত হয়েছে, যেখানে ১১:৭৮ আয়াতে এই একই শব্দগুলো আছে। প্রথম অর্থে লূত (আঃ) চাইছেন যেন তাঁকে হেয় করা না হয়। দ্বিতীয় অর্থে চাইছেন যেন তাঁকে লজ্জায় পড়তে না হয়।"
          },
          {
            "en": "The other commentators each lean one way without arguing for it. At-Tabari glosses: do not abase me and do not demean me in them (la tudhilluni wa la tuhinuni fihim), by molesting them with what is hateful. Al-Muyassar likewise speaks of being cast into dhull and hawan, abasement and disgrace, through harm done to his guests. Al-Baghawi gives a single verb, la tukhjiluni: do not embarrass me. So at-Tabari and al-Muyassar sit near al-Qurtubi's first sense, and al-Baghawi near his second. No commentator here argues against the other sense, and the two are left side by side.",
            "bn": "বাকি মুফাসসিররা কোনো যুক্তি না দিয়ে একেকজন একেক দিকে ঝুঁকেছেন। তাবারীর ব্যাখ্যা: মেহমানদের সঙ্গে অপ্রীতিকর আচরণ করে তাদের ব্যাপারে আমাকে হীন কোরো না, আমাকে হেয় কোরো না (লা তুযিল্লূনী ওয়া লা তুহীনূনী ফীহিম)। মুয়াসসারও বলে, মেহমানদের কষ্ট দিয়ে আমাকে যুল্ল ও হাওয়ানে, অর্থাৎ হীনতা ও অপমানে ফেলো না। বাগাভী দেন একটিমাত্র ক্রিয়া, লা তুখজিলূনী: আমাকে লজ্জায় ফেলো না। তাহলে তাবারী আর মুয়াসসার কুরতুবীর প্রথম অর্থের কাছাকাছি, বাগাভী দ্বিতীয়টির। এখানে কেউই অন্য অর্থটির বিরুদ্ধে কথা বলেননি। দুটি অর্থ পাশাপাশিই থাকছে।"
          },
          {
            "en": "The verse before used a different verb, tafdahuni, do not shame me, and 15:68 is not discussed at length here. What can be said is that al-Muyassar, reading the two verses together, keeps both ideas in one sentence: the guests are under my protection, so do not shame me, and do not cast me into abasement and disgrace by harming them. In his gloss the two verbs sit side by side, and the guests' protection is the hinge between them.",
            "bn": "আগের আয়াতে ছিল ভিন্ন এক ক্রিয়া, তাফদাহূন, আমাকে অপদস্থ কোরো না। ১৫:৬৮ আয়াত নিয়ে এখানে বিস্তারিত আলোচনা হচ্ছে না। শুধু এটুকু বলা যায়: মুয়াসসার দুই আয়াত একসঙ্গে পড়ে দুটো ভাবকেই একটি বাক্যে রেখেছে। মেহমানরা আমার আশ্রয়ে আছে, কাজেই আমাকে অপদস্থ কোরো না। আর তাদের কষ্ট দিয়ে আমাকে হীনতা ও অপমানে ফেলো না। তার ব্যাখ্যায় দুটি ক্রিয়া পাশাপাশি বসে আছে, আর দুটোকে জুড়ে রেখেছে মেহমানদের আশ্রয়ের কথাটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah First, Then His Honour",
          "bn": "আগে আল্লাহ, তারপর মেজবানের মান"
        },
        "p": [
          {
            "en": "As-Sa'di reads the two verses as an appeal arranged in steps. His gloss runs: be watchful of Allah first of all (raqibu llaha awwala dhalika); and if there is no fear of Allah in you, then do not shame me in my guests by committing the foul thing against them. The command to fear Allah is the first and highest ground. The request about Lut's own honour comes second, offered for listeners in whom the first ground may find nothing to hold. In 15:69 the words already run taqwa before disgrace, and his reading turns that order into an order of appeal.",
            "bn": "সা'দী দুই আয়াতকে পড়েন ধাপে ধাপে সাজানো এক আবেদন হিসেবে। তাঁর ব্যাখ্যা এরকম: সবার আগে আল্লাহর কথা খেয়াল রাখো (রাকিবুল্লাহা আওয়ালা যালিক)। আর যদি তোমাদের ভেতরে আল্লাহর ভয় একেবারেই না থাকে, তবে অন্তত আমার মেহমানদের সঙ্গে জঘন্য কাজটি করে আমাকে অপদস্থ কোরো না। আল্লাহকে ভয় করার আদেশ এখানে প্রথম আর সবচেয়ে উঁচু ভিত্তি। নিজের মানসম্মানের অনুরোধ আসে দ্বিতীয় স্থানে, সেসব শ্রোতার জন্য যাদের মনে প্রথম কথাটি হয়তো দাগ কাটবে না। ১৫:৬৯ আয়াতে শব্দগুলো এমনিতেই সাজানো: আগে তাকওয়া, পরে অপমানের কথা। সা'দীর পাঠে সেই ক্রমই হয়ে যায় আবেদনের ক্রম।"
          },
          {
            "en": "This order is what sets the verse apart. Lut (AS) does not begin with his reputation, and he does not leave Allah's name out on the guess that it will not move them. He names Allah first, then speaks to the one bond the men might still recognise, between a host and those he shelters. The plea steps down only because the listeners have stepped down, and even then it stays a plea. It offers a pattern for anyone who must speak to people set on a wrong: the highest reason first, then whatever reason they may still hear.",
            "bn": "আয়াতটির বিশেষত্ব এই ক্রমেই। লূত (আঃ) নিজের সুনাম দিয়ে শুরু করেননি। কথাটা হয়তো ওদের মনে লাগবে না, এই আন্দাজে আল্লাহর নামও তিনি বাদ দেননি। আগে আল্লাহর কথা বলেছেন, তারপর এমন একটি সম্পর্কের কথা তুলেছেন যা লোকগুলো হয়তো এখনো মানে: মেজবান আর তার আশ্রিত মেহমানের সম্পর্ক। আবেদন নিচে নেমেছে কেবল এ কারণে যে শ্রোতারা নিচে নেমে গেছে। তবু সেটা আবেদনই থেকেছে। অন্যায়ে অনড় মানুষের সঙ্গে যাকে কথা বলতে হয়, তার জন্য এখানে একটা ধারা আছে: আগে সবচেয়ে বড় কারণ, তারপর যে কারণ তারা হয়তো এখনো শুনবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoken Before He Knew",
          "bn": "পরিচয় জানার আগের কথা"
        },
        "p": [
          {
            "en": "When was this said? Ibn Kathir answers in one line: Lut said this to them before he knew that they were the messengers of Allah. The abridged English of his commentary adds that this is as mentioned in Surat Hud. There the order stands in the text itself. Lut (AS) is distressed on his visitors' account in 11:77, pleads with his people in 11:78, and only in 11:81 do the visitors tell him, 'O Lot, indeed we are messengers of your Lord; they will never reach you.'",
            "bn": "কথাগুলো কখন বলা হয়েছিল? ইবন কাসীর উত্তর দেন একটিমাত্র বাক্যে: লূত (আঃ) এ কথা তাদের বলেছিলেন আগন্তুকরা যে আল্লাহর প্রেরিত দূত, তা জানার আগে। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, সূরা হুদে যেমন বলা হয়েছে। সেখানে ঘটনার ক্রম কুরআনের পাঠেই স্পষ্ট। ১১:৭৭ আয়াতে লূত (আঃ) আগন্তুকদের নিয়ে দুশ্চিন্তায় পড়েন। ১১:৭৮ আয়াতে নিজের কওমের কাছে অনুনয় করেন। আর কেবল ১১:৮১ আয়াতে গিয়ে আগন্তুকরা তাঁকে বলেন: ‘হে লূত! আমরা তোমার প্রতিপালকের প্রেরিত দূত, তারা কিছুতেই তোমার কাছে পৌঁছতে পারবে না।’"
          },
          {
            "en": "In Surat al-Hijr the telling runs differently. The reader has already heard the guests' message to Lut in 15:63 to 15:65, and only after that does the crowd arrive. Ibn Kathir's English notes the difficulty and answers it: the conjunction wa, 'and', does not here imply the sequence of events, especially since something indicates that this is not the case. The 15:67 article, under 'Told Out of Order', has already set this out, and it is not retold here. For this verse the point is narrower: on this reading, these four words come from a host who did not yet know who his guests were.",
            "bn": "সূরা হিজরে বর্ণনার ধারা আলাদা। ১৫:৬৩ থেকে ১৫:৬৫ আয়াতে পাঠক আগেই শুনে ফেলেছেন লূত (আঃ)-এর কাছে মেহমানদের বার্তা, আর ভিড় এসেছে তার পরে। ইবন কাসীরের ইংরেজি সংস্করণ এই খটকাটা তুলে ধরে, জবাবও দেয়: এখানে ওয়া, অর্থাৎ 'এবং', ঘটনার পরম্পরা বোঝায় না, বিশেষ করে যখন এমন ইঙ্গিত আছে যে ব্যাপারটা সে রকম নয়। ১৫:৬৭ আয়াতের প্রবন্ধে 'ঘটনার ক্রম, বর্ণনার ক্রম' অংশে বিষয়টি আগেই খুলে বলা হয়েছে, তাই এখানে আর বলা হচ্ছে না। এ আয়াতের জন্য কথাটা আরও সরু: এই পাঠ অনুযায়ী চারটি শব্দ এসেছে এমন এক মেজবানের মুখ থেকে, যিনি তখনো জানতেন না তাঁর মেহমানরা কারা।"
          }
        ]
      },
      {
        "h": {
          "en": "Hud's Fuller Wording",
          "bn": "সূরা হুদের ভরাট বাক্য"
        },
        "p": [
          {
            "en": "Set the two passages side by side and the words nearly match. Hud 11:78 has fattaqu llaha wa la tukhzuni fi dayfi: so fear Allah and do not disgrace me concerning my guests. Al-Hijr has wa-ttaqu llaha wa la tukhzuni. The Hud verse joins the command with fa, 'so', and names the guests inside the same clause. Al-Hijr joins it with wa, 'and', and the guests were named a verse earlier, in 15:68. Hud then closes the plea with a question of its own: 'Is there not among you a man of reason?'",
            "bn": "দুটি অংশ পাশাপাশি রাখলে শব্দগুলো প্রায় হুবহু মিলে যায়। হুদের ১১:৭৮ আয়াতে আছে ফাত্তাকুল্লাহা ওয়া লা তুখযূনি ফী দাইফী: কাজেই আল্লাহকে ভয় করো, আমার মেহমানদের ব্যাপারে আমাকে লাঞ্ছিত করো না। হিজরে আছে ওয়াত্তাকুল্লাহা ওয়া লা তুখযূন। হুদের আয়াত আদেশটি জুড়েছে ফা দিয়ে, যার মানে 'কাজেই', আর মেহমানদের কথা এনেছে একই বাক্যাংশে। হিজর জুড়েছে ওয়া দিয়ে, যার মানে 'আর', আর মেহমানদের নাম এসেছে এক আয়াত আগে, ১৫:৬৮ আয়াতে। হুদে আবেদনটি শেষ হয় একটি প্রশ্নে: ‘তোমাদের মধ্যে কি একজনও বিবেকবান মানুষ নেই?’"
          },
          {
            "en": "Al-Qurtubi sends the reader back to Hud for his fuller treatment of the word, and Ibn Kathir sends the reader there for the timing; neither discussion is repeated here. What the comparison itself shows is that both tellings carry the same appeal in nearly the same words, and in the same order: fear of Allah first, the speaker's honour second. Al-Hijr's version is the barer of the two. It has four words, no closing question and no guests inside the clause, only Allah and the honour of the man who speaks.",
            "bn": "শব্দটির বিস্তারিত আলোচনার জন্য কুরতুবী পাঠককে হুদ সূরায় ফেরত পাঠান, আর ঘটনার সময় বোঝাতে ইবন কাসীরও সেদিকেই ইশারা করেন। সেসব আলোচনা এখানে আবার আনা হচ্ছে না। তুলনাটা নিজেই যা দেখায় তা হলো, দুই বর্ণনায় একই আবেদন, প্রায় একই শব্দে, একই ক্রমে: আগে আল্লাহর ভয়, পরে বক্তার মানসম্মান। দুটির মধ্যে হিজরের রূপটি বেশি নিরাভরণ। এতে চারটি শব্দ, শেষে কোনো প্রশ্ন নেই, বাক্যের ভেতরে মেহমানদের উল্লেখও নেই। আছেন কেবল আল্লাহ, আর আছে বক্তার নিজের ইজ্জত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guest's Harm, a Host's Shame",
          "bn": "মেহমানের ক্ষতি, মেজবানের লজ্জা"
        },
        "p": [
          {
            "en": "Why 'disgrace me' rather than 'harm them'? The commentators answer through the bond of hospitality. Al-Muyassar has Lut (AS) say that the guests are under his protection (fi himayati), so that harming them would cast him into abasement. At-Tabari places the disgrace 'in them' (fihim): Lut is demeaned through whatever is done to his guests. As-Sa'di's wording, 'in my guests', points the same way. The guests' safety and the host's honour are a single matter seen from two sides, and the plea names the side that Lut himself could speak for.",
            "bn": "'ওদের ক্ষতি কোরো না' না বলে কেন 'আমাকে লাঞ্ছিত কোরো না'? মুফাসসিররা এর উত্তর দেন মেহমানদারির সম্পর্ক দিয়ে। মুয়াসসারে লূত (আঃ) বলছেন, মেহমানরা আমার আশ্রয়ে আছে (ফী হিমায়াতী), তাদের কষ্ট দিলে আমি হীনতায় পড়ব। তাবারী অপমানটিকে রাখেন 'তাদের ব্যাপারে' (ফীহিম), অর্থাৎ মেহমানদের সঙ্গে যা-ই করা হোক, হেয় হবেন লূত (আঃ)। সা'দীর ভাষা 'আমার মেহমানদের ব্যাপারে'ও একই দিকে ইশারা করে। মেহমানের নিরাপত্তা আর মেজবানের সম্মান আসলে একই বিষয়, দুই দিক থেকে দেখা। আবেদনে উঠে এসেছে সেই দিকটা, যার হয়ে লূত (আঃ) নিজে কথা বলতে পারেন।"
          },
          {
            "en": "The threat itself the commentators name only in general terms. At-Tabari speaks of molesting the guests with what is hateful; as-Sa'di of the foul thing (al-amr ash-shani'). This article keeps to that register. It should also be said plainly that the verse describes what the Qur'an describes about a particular people in a particular story. It licenses nothing against any living person or community, and gives no one a warrant to treat others with contempt in its name. What it holds up for the reader is a host's plea, not a verdict for readers to carry out.",
            "bn": "হুমকিটা কী ছিল, মুফাসসিররা তা বলেন কেবল সাধারণ ভাষায়। তাবারী বলেন মেহমানদের সঙ্গে অপ্রীতিকর আচরণের কথা, সা'দী বলেন জঘন্য কাজটির কথা (আল-আমরুশ শানী)। এ প্রবন্ধও সেই সীমার ভেতরেই থাকছে। সঙ্গে এ কথাও সোজাসুজি বলা দরকার: আয়াতটি একটি নির্দিষ্ট কাহিনিতে একটি নির্দিষ্ট জাতি সম্পর্কে কুরআন যা বর্ণনা করেছে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। এর দোহাই দিয়ে কাউকে তুচ্ছতাচ্ছিল্য করার ছাড়পত্রও কারও হাতে তুলে দেয় না। পাঠকের সামনে আয়াতটি রাখে একজন মেজবানের অনুনয়, পাঠকের হাতে কার্যকর করার মতো কোনো রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pleading With What Remains",
          "bn": "যা অবশিষ্ট, তা দিয়েই অনুনয়"
        },
        "p": [
          {
            "en": "Read slowly, the verse asks several things of its reader. First, when you must stand between people and a wrong, begin with Allah, and, as at-Tabari reads it, do so for their sake as well as your own. Second, do not fall silent after the first appeal goes unheard; as-Sa'di's reading lets the speaker reach for whatever ground the listeners still stand on, without abandoning the first. Third, count the harm of anyone in your care as your own concern, the way al-Muyassar's Lut (AS) speaks of guests under his protection.",
            "bn": "ধীরে পড়লে আয়াতটি পাঠকের কাছে কয়েকটি জিনিস চায়। প্রথমত, মানুষ আর অন্যায়ের মাঝে দাঁড়াতে হলে শুরু করুন আল্লাহর কথা দিয়ে। আর তাবারীর পাঠ অনুযায়ী, সেটা করুন নিজের জন্য যেমন, তাদের জন্যও তেমন। দ্বিতীয়ত, প্রথম আবেদন কেউ না শুনলেই চুপ হয়ে যাবেন না। সা'দীর পাঠে বক্তা প্রথম কথাটি না ছেড়েই শ্রোতাদের হাতে যে ভিত্তিটুকু এখনো আছে, সেটা ধরে কথা বলেন। তৃতীয়ত, আপনার দায়িত্বে যে-ই থাকুক, তার ক্ষতিকে নিজের দায় বলে ধরুন, যেমন মুয়াসসারের ব্যাখ্যায় লূত (আঃ) নিজের আশ্রয়ে থাকা মেহমানদের কথা বলেন।"
          },
          {
            "en": "The plea in al-Hijr ends with this verse. The men's reply comes in 15:70, and Lut's next words in 15:71, which has its own article; the punishment that at-Tabari's gloss warns of is reported in 15:73. None of that is retold here. What stays with the reader is the shape of four words spoken at a door: an appeal to fear Allah, then an appeal to a host's honour, offered in that order by a man who, on Ibn Kathir's reading, did not yet know who was standing under his roof.",
            "bn": "সূরা হিজরে আবেদনটি এই আয়াতেই শেষ। লোকগুলোর জবাব আসে ১৫:৭০ আয়াতে, লূত (আঃ)-এর পরের কথা ১৫:৭১ আয়াতে, যার আলাদা প্রবন্ধ আছে। তাবারীর ব্যাখ্যা যে শাস্তির ব্যাপারে সাবধান করে, তার খবর আসে ১৫:৭৩ আয়াতে। এসব এখানে আবার বলা হচ্ছে না। পাঠকের মনে যা থেকে যায় তা হলো দরজায় দাঁড়িয়ে বলা চারটি শব্দের গড়ন। আগে আল্লাহকে ভয় করার ডাক, তারপর মেজবানের ইজ্জতের দোহাই। ইবন কাসীরের পাঠ অনুযায়ী, এ দুটি কথা এই ক্রমে বলছেন এমন একজন মানুষ, যিনি তখনো জানতেন না তাঁর ছাদের নিচে কারা দাঁড়িয়ে আছেন।"
          },
          {
            "en": "For most readers the door will never be under siege. The pattern still holds at a smaller scale: a newcomer mocked at work, a guest talked down at a table, a child in your care treated carelessly by others. The verse does not ask its reader to sit in judgement on the crowd. It asks whether the reader, like the host in it, will speak up when it matters, and with which reason first.",
            "bn": "বেশির ভাগ পাঠকের দরজায় কখনো এমন ভিড় জমবে না। তবু ছোট পরিসরে ছবিটা একই থাকে। কর্মস্থলে নতুন আসা কাউকে নিয়ে ঠাট্টা, খাবারের আসরে মেহমানকে কথায় খাটো করা, আপনার দায়িত্বে থাকা কোনো শিশুর প্রতি অন্যদের অবহেলা। আয়াতটি পাঠককে ভিড়ের বিচারক বানায় না। বরং প্রশ্ন রাখে, এই মেজবানের মতো আপনিও কি দরকারের সময় মুখ খুলবেন? আর খুললে, কোন কারণটি আগে বলবেন?"
          }
        ]
      }
    ]
  },
  "15:71": {
    "sections": [
      {
        "h": {
          "en": "Six Words After a Rebuke",
          "bn": "ধমকের পরে ছয় শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Hijr tells the night at Lut's house in a tight run of short verses. The city arrives rejoicing in 15:67, a verse read on its own page. Lut (AS) speaks in 15:68 and 15:69: these are my guests, so do not shame me; fear Allah and do not disgrace me. The crowd answers in 15:70 with a question that is really a rebuke: awa lam nanhaka 'an al-'alamin, did we not forbid you from people? Ibn Kathir's abridged English commentary glosses it: did we not tell you to take no one as a guest?",
            "bn": "লূত (আঃ)-এর ঘরের সেই রাতের কথা সূরা হিজর বলে একের পর এক ছোট ছোট আয়াতে। ১৫:৬৭ আয়াতে শহরের লোকেরা আনন্দ করতে করতে আসে, সে আয়াত তার নিজের পাতায় পড়া হয়েছে। ১৫:৬৮ ও ১৫:৬৯ আয়াতে লূত (আঃ) বলেন: এরা আমার মেহমান, আমাকে লজ্জায় ফেলো না। আল্লাহকে ভয় করো, আমাকে অপমান করো না। ১৫:৭০ আয়াতে ভিড় জবাব দেয় এক প্রশ্নে, যা আসলে ধমক: আওয়ালাম নানহাকা আনিল আলামীন, দুনিয়ার লোকজনের ব্যাপারে আমরা কি তোমাকে নিষেধ করিনি? ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এর ব্যাখ্যা দেয়: আমরা কি বলিনি, কাউকে মেহমান বানাবে না?"
          },
          {
            "en": "Then comes our verse, six Arabic words: qala ha'ula'i banati in kuntum fa'ilin, he said, these are my daughters, if you would be doers. They are Lut's last recorded words to the crowd in this surah. Surah Hud carries the same opening in a longer verse, and who the daughters are, his own or the women of his nation, is read at length on the page for 11:78 and not repeated here. This page stays with what al-Hijr adds. None of the commentaries consulted gives the verse an occasion of revelation.",
            "bn": "এরপর আমাদের আয়াত, আরবিতে ছয়টি শব্দ: কালা হা-উলাই বানাতী ইন কুনতুম ফা-ইলীন। তিনি বললেন, এরা আমার কন্যা, যদি তোমরা কিছু করতেই চাও। এই সূরায় ভিড়ের উদ্দেশে লূত (আঃ)-এর মুখের শেষ কথা এটাই। সূরা হূদে একই কথা দিয়ে শুরু হয় আরও দীর্ঘ এক আয়াত। কন্যা বলতে কারা, তাঁর নিজের মেয়েরা নাকি তাঁর জাতির নারীরা, সে আলোচনা বিস্তারিত হয়েছে ১১:৭৮ আয়াতের পাতায়, এখানে আর তা ফিরিয়ে আনা হচ্ছে না। এই পাতা থাকবে হিজর যা যোগ করে, তার সঙ্গে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের শানে নুযূল উল্লেখ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Pointing Word, Three Groups",
          "bn": "এক ইশারা, তিন দল"
        },
        "p": [
          {
            "en": "One small word binds this passage together. Ha'ula'i, these, occurs only three times in the whole of Surah al-Hijr, and all three fall within six verses. In 15:66 Allah tells Lut (AS) that the last remnant of ha'ula'i, these people, would be cut off by morning. In 15:68 Lut says inna ha'ula'i dayfi, these are my guests. In 15:71 he says ha'ula'i banati, these are my daughters. The same pointing word is aimed, in quick succession, at three different groups of people.",
            "bn": "ছোট্ট একটি শব্দ এই অংশটাকে এক সুতোয় বেঁধে রেখেছে। হা-উলাই, অর্থাৎ এরা। গোটা সূরা হিজরে শব্দটি এসেছে মাত্র তিনবার, আর তিনবারই ছয়টি আয়াতের ভেতরে। ১৫:৬৬ আয়াতে আল্লাহ লূত (আঃ)-কে জানান, সকাল হতেই হা-উলাই, এই লোকদের শেষ চিহ্নটুকুও কেটে ফেলা হবে। ১৫:৬৮ আয়াতে লূত (আঃ) বলেন, ইন্না হা-উলাই দাইফী, এরা আমার মেহমান। আর ১৫:৭১ আয়াতে বলেন, হা-উলাই বানাতী, এরা আমার কন্যা। একই ইশারার শব্দ পরপর তিনটি ভিন্ন দলের দিকে।"
          },
          {
            "en": "Read together, the three tell the night in miniature. One group is already under a decree, though it does not know it. One is under Lut's protection as his guests. One he holds out as the lawful alternative. A reader who keeps 15:66 in mind hears the crowd's demand differently: those pressing to reach the guests are the very ha'ula'i whose end has been settled. This is an observation drawn from the wording, not a point any of the commentators consulted makes, and it is offered only as that.",
            "bn": "তিনটিকে একসঙ্গে পড়লে পুরো রাতটা ছোট করে দেখা যায়। একটি দলের উপর ফায়সালা হয়ে গেছে, যদিও তারা তা জানে না। আরেক দল মেহমান হয়ে লূত (আঃ)-এর আশ্রয়ে। আর তৃতীয় দলকে তিনি সামনে আনেন হালাল বিকল্প হিসেবে। ১৫:৬৬ মনে রেখে পড়লে ভিড়ের দাবিটা অন্যভাবে কানে বাজে। যারা মেহমানদের কাছে পৌঁছানোর জন্য চাপ দিচ্ছে, তারাই সেই হা-উলাই, যাদের পরিণতি আগেই স্থির হয়ে গেছে। কথাটা শব্দের গঠন থেকে পাঠকের নিজের লক্ষ করা। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি এ কথা বলেনি, তাই এটা কেবল পর্যবেক্ষণ হিসেবেই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Order of Speech Reversed",
          "bn": "কথার ক্রম উল্টো"
        },
        "p": [
          {
            "en": "The order of speech differs between the two surahs, and the difference is plain on the page. In 11:78 Lut (AS) speaks first of his daughters, then tells them to fear Allah, then pleads over his guests, then asks whether there is a man of sound mind among them; their reply about his daughters follows in 11:79. In al-Hijr the guests come first. He names them in 15:68, calls on the fear of Allah in 15:69, and only after the crowd's rebuke in 15:70 does he speak of his daughters.",
            "bn": "দুই সূরায় কথার ক্রম আলাদা, আর পার্থক্যটা চোখের সামনেই। ১১:৭৮ আয়াতে লূত (আঃ) প্রথমে বলেন কন্যাদের কথা। তারপর আল্লাহকে ভয় করতে বলেন, তারপর মেহমানদের ব্যাপারে অনুনয় করেন, শেষে জিজ্ঞেস করেন, তোমাদের মধ্যে কি একজনও সুবুদ্ধিসম্পন্ন লোক নেই? কন্যাদের নিয়ে তাদের জবাব আসে ১১:৭৯ আয়াতে। হিজরে মেহমানদের কথা আগে। ১৫:৬৮ আয়াতে তিনি তাদের কথা বলেন, ১৫:৬৯ আয়াতে আল্লাহর ভয়ের দোহাই দেন। আর ১৫:৭০ আয়াতে ভিড়ের ধমক শোনার পরই কেবল কন্যাদের কথা তোলেন।"
          },
          {
            "en": "The wording differs too. Hud opens his words with ya qawmi, O my people, and gives a reason: hunna atharu lakum, they are purer for you. Al-Hijr has no vocative and no stated reason; in their place stands the condition in kuntum fa'ilin. Hud's verse runs to twenty-six Arabic words, this one to six. Ibn Kathir's abridged English commentary adds, on 15:68, that Lut spoke those words before he knew his guests were messengers, as Hud has it; that question of order is read on the page for 15:67.",
            "bn": "শব্দেও পার্থক্য আছে। হূদে তাঁর কথা শুরু হয় ইয়া কাওমি, হে আমার জাতি, এই সম্বোধনে, আর সঙ্গে আসে একটা কারণ: হুন্না আতহারু লাকুম, এরা তোমাদের জন্য বেশি পবিত্র। হিজরে কোনো সম্বোধন নেই, কোনো কারণও বলা নেই। তার জায়গায় আছে শর্তটি: ইন কুনতুম ফা-ইলীন। হূদের আয়াত আরবিতে ছাব্বিশ শব্দের, এটি মাত্র ছয়টি শব্দের। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৬৮ আয়াতের আলোচনায় যোগ করে, মেহমানরা যে আল্লাহর পাঠানো দূত, তা জানার আগেই লূত (আঃ) ওই কথা বলেছিলেন, যেমন হূদে আছে। ঘটনার ক্রমের সেই প্রশ্ন ১৫:৬৭ আয়াতের পাতায় আলোচিত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses That Point Back",
          "bn": "যে ব্যাখ্যা হূদে ফেরায়"
        },
        "p": [
          {
            "en": "The commentators themselves treat this verse as already explained. Al-Qurtubi gives it a single line: marry them, wa la tarkanu ila al-haram, and do not incline to the unlawful; the explanation of this, he adds, has gone before in Hud. Ibn Kathir says Lut guided them to their women and to what their Lord had created for them of the lawful, and that the discussion has come already, enough to spare repeating it. Both send the reader back to Hud, and this page follows their lead.",
            "bn": "তাফসীরকারেরা নিজেরাই এ আয়াতকে আগে ব্যাখ্যা করা বলে ধরে নেন। কুরতুবী এক লাইনেই শেষ করেন: তাদের বিয়ে করো, ওয়া লা তারকানূ ইলাল হারাম, হারামের দিকে ঝুঁকো না। এর ব্যাখ্যা, তিনি বলেন, হূদে আগেই গেছে। ইবন কাসীর বলেন, লূত (আঃ) তাদের পথ দেখালেন তাদের নিজেদের নারীদের দিকে, তাদের রব তাদের জন্য যে হালাল সম্পর্ক সৃষ্টি করেছেন সেদিকে। সঙ্গে বলেন, আলোচনা আগেই হয়ে গেছে, আবার বলার দরকার নেই। দুজনেই পাঠককে হূদে ফেরত পাঠান, আর এই পাতাও তাঁদের পথ ধরে।"
          },
          {
            "en": "What they keep here is brief. Al-Muyassar paraphrases: these are your women, my daughters, so marry them, and says he called them his daughters because a nation's prophet stands to it as a father. Al-Baghawi has Lut say, I will marry them to you if you accept Islam, so come to the lawful and leave the unlawful, then records, as something said, that the daughters are the women of his nation. At-Tabari carries Qatada: Lut commanded them to marry women, and wished to shield his guests with his daughters.",
            "bn": "এখানে তাঁরা যা রাখেন, তা সংক্ষিপ্ত। মুয়াসসারের ভাষ্য: এরা তোমাদের নারী, আমার কন্যা, তাদের বিয়ে করো। তাদের নিজের কন্যা বলার কারণ, জাতির নবী জাতির কাছে পিতার মতো। বাগাভীর বর্ণনায় লূত (আঃ) বলছেন, তোমরা ইসলাম গ্রহণ করলে আমি তাদের তোমাদের সঙ্গে বিয়ে দেব, কাজেই হালালের কাছে এসো, হারাম ছাড়ো। তারপর তিনি 'বলা হয়' কথাটি জুড়ে আনেন যে কন্যা মানে তাঁর জাতির নারীরা। তাবারী আনেন কাতাদার কথা: আল্লাহর নবী লূত তাদের নারীদের বিয়ে করতে আদেশ দিলেন, আর চাইলেন নিজের কন্যাদের দিয়ে মেহমানদের রক্ষা করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Doers of What, Exactly",
          "bn": "কী করার শর্ত"
        },
        "p": [
          {
            "en": "The verse closes on in kuntum fa'ilin. Fa'ilin is the plural active participle of fa'ala, to do: if you are doers. The condition leaves its object unstated, and the commentators supply it in two ways. At-Tabari reads it as obedience: marry women, approach them, and do not do what Allah has forbidden you, in kuntum fa'ilina ma amurukum bihi, if you will do what I command you and heed my command. Al-Baghawi gives the same object in the same words: if you will do what I command you.",
            "bn": "আয়াতটি শেষ হয় ইন কুনতুম ফা-ইলীন দিয়ে। ফা-ইলীন এসেছে ফা-আলা, অর্থাৎ করা থেকে, বহুবচনের কর্তৃবাচক রূপ: যদি তোমরা কর্তা হও। কী করবে, শর্তটা তা খুলে বলে না। তাফসীরকারেরা তা পূরণ করেন দুইভাবে। তাবারীর পাঠ আনুগত্যের: নারীদের বিয়ে করো, তাদের কাছে যাও, আর আল্লাহ যা হারাম করেছেন তা কোরো না। ইন কুনতুম ফা-ইলীনা মা আমুরুকুম বিহি, যদি তোমরা আমার আদেশ পালন করো আর আমার কথা মেনে চলো। বাগাভীও একই শব্দে একই কথা বলেন: যদি তোমরা আমার আদেশ পালন করো।"
          },
          {
            "en": "Al-Muyassar reads the condition from the other side. Its paraphrase runs: so marry them, in kuntum turiduna qada'a watarikum, if you want to satisfy your need. On this reading the condition takes up the crowd's own intent: if you are set on acting, here is the lawful way to do it. On at-Tabari's and al-Baghawi's reading it points to Lut's command: if you will act as I tell you. No text consulted here weighs one reading against the other, and this page keeps them as two readings without choosing.",
            "bn": "মুয়াসসার শর্তটাকে পড়ে উল্টো দিক থেকে। তার ভাষ্য: তাদের বিয়ে করো, ইন কুনতুম তুরীদূনা কাদাআ ওয়াতারিকুম, যদি তোমরা নিজেদের চাহিদা মেটাতে চাও। এই পাঠে শর্তটা ধরে ভিড়ের নিজের মতলব: কিছু করতেই যদি চাও, তবে করার হালাল পথ এই। তাবারী ও বাগাভীর পাঠে শর্তটা ইঙ্গিত করে লূত (আঃ)-এর আদেশের দিকে: আমি যেভাবে বলছি সেভাবে যদি করো। যেসব তাফসীর দেখা হয়েছে, তার কোনোটি একটি পাঠকে অন্যটির উপর প্রাধান্য দেয়নি। এই পাতাও কোনোটি বেছে না নিয়ে দুটিকেই রাখছে।"
          },
          {
            "en": "Both readings keep the same direction. Neither has Lut (AS) bargaining with the wrong they intended; each has him turning a will to act toward what is lawful. Al-Qurtubi's gloss, do not incline to the unlawful, and al-Baghawi's, come to the lawful and leave the unlawful, sum up the whole verse in that one contrast. The condition is not a concession to what the crowd wanted. It is a redirection: whatever doing you have in you, let it be this doing, the one Allah permits.",
            "bn": "দুই পাঠেরই দিক কিন্তু এক। কোনোটিতেই লূত (আঃ) তাদের মতলবের সঙ্গে দরকষাকষি করছেন না। দুটিতেই তিনি কিছু করার ইচ্ছাকে ঘুরিয়ে দিচ্ছেন হালালের দিকে। কুরতুবীর ব্যাখ্যা, হারামের দিকে ঝুঁকো না, আর বাগাভীর কথা, হালালের কাছে এসো, হারাম ছাড়ো, গোটা আয়াতকে এই একটি বৈপরীত্যে ধরে ফেলে। শর্তটা ভিড়ের চাওয়ার কাছে কোনো ছাড় নয়। এ এক মোড় ফেরানো: তোমাদের ভেতরে করার যে তাগিদ আছে, তা খাটাও এখানে, আল্লাহ যা বৈধ করেছেন সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verses, One Clause",
          "bn": "তিন আয়াতে একই শর্ত"
        },
        "p": [
          {
            "en": "The exact words in kuntum fa'ilin close three verses of the Qur'an. In 12:10 one of Yusuf's brothers says: do not kill Yusuf, but cast him into the bottom of the well, if you would act. In 21:68 the people of Ibrahim (AS) say: burn him and support your gods, if you would act. And here, in 15:71, Lut (AS) says it to a crowd at his door. The page for 12:10 reads that verse's clause with its own commentators, and it is not reopened here.",
            "bn": "হুবহু ইন কুনতুম ফা-ইলীন শব্দগুলো দিয়ে কুরআনের তিনটি আয়াত শেষ হয়েছে। ১২:১০ আয়াতে ইউসুফ (আঃ)-এর এক ভাই বলে: ইউসুফকে মেরো না, বরং তাকে কূপের গভীরে ফেলে দাও, যদি কিছু করতেই চাও। ২১:৬৮ আয়াতে ইবরাহীম (আঃ)-এর জাতি বলে: তাকে পুড়িয়ে দাও, তোমাদের দেবতাদের সাহায্য করো, যদি কিছু করতেই চাও। আর এখানে, ১৫:৭১ আয়াতে, দরজার সামনের ভিড়কে লূত (আঃ) একই কথা বলেন। ১২:১০ আয়াতের শর্তটি তার নিজের তাফসীরকারদের সঙ্গে সে আয়াতের পাতায় পড়া হয়েছে, এখানে আর খোলা হচ্ছে না।"
          },
          {
            "en": "Set side by side, the three show a pattern the reader can see in the text alone. In each, the speaker faces people already resolved to do something. In 21:68 the clause urges them on to the fire. In 12:10 a brother uses it to steer a plot toward a lesser harm. In 15:71 a prophet uses it to turn a crowd away from wrong altogether, toward marriage. The same three words can push, brake or redirect; what they serve depends on who speaks them and on what he points to.",
            "bn": "তিনটিকে পাশাপাশি রাখলে একটা ছক চোখে পড়ে, যা শুধু আয়াতের শব্দ থেকেই দেখা যায়। প্রতিটিতে বক্তার সামনে এমন লোক, যারা কিছু একটা করার জন্য আগেই মন স্থির করে ফেলেছে। ২১:৬৮ আয়াতে শর্তটা তাদের আগুনের দিকে উসকে দেয়। ১২:১০ আয়াতে এক ভাই একে কাজে লাগায় ষড়যন্ত্রটাকে তুলনামূলক কম ক্ষতির দিকে সরাতে। আর ১৫:৭১ আয়াতে একজন নবী একে কাজে লাগান ভিড়কে অন্যায় থেকে পুরোপুরি ফিরিয়ে বিয়ের দিকে নিতে। একই তিনটি শব্দ ঠেলে দিতে পারে, থামাতে পারে, আবার মোড়ও ঘোরাতে পারে। কোন কাজে লাগবে, তা নির্ভর করে কে বলছে আর কোন দিকে দেখাচ্ছে তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "No Reply in al-Hijr",
          "bn": "হিজরে জবাব নেই"
        },
        "p": [
          {
            "en": "In Hud the crowd answers Lut (AS): you know well that we have no claim on your daughters. In al-Hijr no answer is recorded. As-Sa'di explains what happened instead. Lut said this, he writes, min shiddat al-amr alladhi asabahu, from the severity of what had come upon him, fa-lam yubalu bi-qawlihi, and they paid no heed to what he said. The next verse is not theirs. It turns from the house to the Prophet ﷺ himself: la-'amruka, by your life, they were wandering blindly in their intoxication.",
            "bn": "হূদে ভিড় লূত (আঃ)-কে জবাব দেয়: তুমি তো ভালোই জানো, তোমার কন্যাদের ব্যাপারে আমাদের কোনো দাবি নেই। হিজরে কোনো জবাবই নেই। তার বদলে কী ঘটেছিল, সা'দী তা বলেন। তাঁর ভাষায়, লূত (আঃ) কথাটা বলেছিলেন মিন শিদ্দাতিল আমরিল্লাযী আসাবাহু, তাঁর উপর নেমে আসা কঠিন অবস্থার চাপে। ফালাম ইউবালূ বিকাওলিহি, আর তারা তাঁর কথার কোনো পরোয়াই করল না। পরের আয়াত তাদের মুখের কথা নয়। সেখানে কথা ঘর ছেড়ে সরাসরি নবী ﷺ-এর দিকে ফেরে: লা-আমরুকা, তোমার জীবনের শপথ, তারা নিজেদের নেশায় অন্ধের মতো ঘুরপাক খাচ্ছিল।"
          },
          {
            "en": "The oath in 15:72 belongs to its own verse and is touched here only for context. Ibn Kathir calls it an immense honour for the Prophet ﷺ and relays from Ibn Abbas, through Abu al-Jawza', that he never heard of Allah swearing by the life of anyone else; these are a Companion's words, not a saying of the Prophet ﷺ. As-Sa'di names the intoxication: the love of indecency, with which they heeded neither reproach nor blame. Ibn Kathir adds that all this happened while they were heedless of what awaited them by morning.",
            "bn": "১৫:৭২ আয়াতের শপথ সে আয়াতেরই বিষয়, এখানে কেবল প্রসঙ্গ বোঝাতে ছুঁয়ে যাওয়া হলো। ইবন কাসীর একে নবী ﷺ-এর জন্য বিরাট সম্মান বলেন, আর আবুল জাওযার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: আল্লাহ আর কারও জীবনের শপথ করেছেন বলে তিনি শোনেননি। কথাটা একজন সাহাবীর, নবী ﷺ-এর হাদীস নয়। সা'দী নেশাটার নাম বলেন: অশ্লীলতার প্রতি আসক্তি, যার ঘোরে তারা কোনো তিরস্কার বা ভর্ৎসনার পরোয়া করত না। ইবন কাসীর যোগ করেন, এসব ঘটছিল এমন সময়ে, যখন সকালে তাদের জন্য কী অপেক্ষা করছে সে ব্যাপারে তারা পুরোপুরি বেখবর।"
          }
        ]
      },
      {
        "h": {
          "en": "Showing the Lawful Door",
          "bn": "হালাল দরজাটা দেখানো"
        },
        "p": [
          {
            "en": "This needs saying plainly. Lut's people are a past people, and the verse describes what the text describes: one evening, one crowd, one prophet's answer. It licenses nothing against any living person or community, and it must not be used to demean anyone or to justify harm to any person. The commentators speak of it with restraint, naming the lawful and the unlawful and going no further, and this page keeps to that. None of the commentaries consulted attaches a hadith to this verse, and none is supplied here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। লূত (আঃ)-এর জাতি অতীতের এক জাতি। আয়াতটি তা-ই বলে, যা আয়াতের শব্দে আছে: এক সন্ধ্যা, এক ভিড়, আর একজন নবীর জবাব। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে হেয় করতে বা কারও ক্ষতির পক্ষে যুক্তি দাঁড় করাতে একে ব্যবহার করা চলবে না। তাফসীরকারেরা সংযমের সঙ্গে কথা বলেন, হালাল আর হারামের নাম নিয়েই থেমে যান, এই পাতাও সেই সীমায় থাকছে। যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হচ্ছে না।"
          },
          {
            "en": "What remains for the reader is the shape of Lut's answer. Rebuked in 15:70, he does not rebuke back. He has already named Allah, and now he names a lawful way. Few of us will ever stand at such a door, yet the pattern is ordinary: a friend set on a harmful course, a young person set on a forbidden thing, our own heart insisting on what it should not have. Forbidding alone can leave the wanting with nowhere to go. Lut's words join the no to a yes: if you must act, act here.",
            "bn": "পাঠকের জন্য যা থাকে, তা লূত (আঃ)-এর জবাবের ধরন। ১৫:৭০ আয়াতে ধমক খেয়েও তিনি পাল্টা ধমক দেন না। আল্লাহর নাম তিনি আগেই নিয়েছেন, এবার দেখান একটা হালাল পথ। আমাদের খুব কম মানুষকেই এমন দরজায় দাঁড়াতে হবে। তবু ছকটা চেনা। কোনো বন্ধু ক্ষতিকর কোনো পথে যাওয়ার জেদ ধরেছে, কোনো তরুণ হারাম কিছুর জন্য অস্থির, কিংবা আমাদের নিজের মন এমন কিছু চাইছে যা তার পাওয়া উচিত নয়। শুধু নিষেধ করলে চাওয়াটা অনেক সময় যাওয়ার জায়গা পায় না। লূত (আঃ)-এর কথায় না-এর সঙ্গে জুড়ে আছে একটা হ্যাঁ: করতেই যদি চাও, এখানে করো।"
          },
          {
            "en": "The silence after the verse belongs to the lesson too. A lawful door can be shown calmly and still be refused, and whoever showed it has done what was his to do; what follows is in Allah's hands. The verse leaves the reader two questions. When others are set on a wrong, can I offer them the lawful way without contempt? And when a craving has me in its grip, can I still hear the voice pointing me elsewhere, before an intoxication like that of 15:72 closes my ears?",
            "bn": "আয়াতের পরের নীরবতাও এই শিক্ষার অংশ। শান্তভাবে হালাল দরজা দেখানোর পরও কেউ তা ফিরিয়ে দিতে পারে। যিনি দেখিয়েছেন, তিনি নিজের দায়িত্ব পালন করেছেন, এরপর যা ঘটবে তা আল্লাহর হাতে। আয়াতটি পাঠকের সামনে দুটি প্রশ্ন রেখে যায়। অন্যরা যখন অন্যায়ের জেদ ধরে, আমি কি অবজ্ঞা ছাড়া তাদের হালাল পথটা দেখাতে পারি? আর লোভ যখন আমাকেই চেপে ধরে, তখনো কি অন্য দিকে ডাকা কণ্ঠটা শুনতে পাই, ১৫:৭২ আয়াতের মতো কোনো নেশা আমার কান বন্ধ করে দেওয়ার আগেই?"
          }
        ]
      }
    ]
  },
  "15:74": {
    "sections": [
      {
        "h": {
          "en": "The Same Morning, Retold",
          "bn": "একই সকাল, দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "In Surah al-Hijr the account of Lut (AS) begins at 15:61, when the messengers reach his family, and it ends quickly. 15:73 has the cry seize his people at sunrise, and this verse completes the work: fa-ja'alna 'aliyaha safilaha wa-amtarna 'alayhim hijaratan min sijjil, so We made its highest part its lowest and rained upon them stones of sijjil. A reader of the Qur'an has met these words before. With small differences they are 11:82, the same morning as Surah Hud tells it.",
            "bn": "সূরা আল-হিজরে লূত (আঃ)-এর কাহিনি শুরু হয় ১৫:৬১ আয়াতে, যখন প্রেরিত ফেরেশতারা তাঁর পরিবারের কাছে পৌঁছান। শেষটা আসে দ্রুত। ১৫:৭৩ আয়াতে সূর্য ওঠার সময় এক বিকট আওয়াজ তাঁর জাতিকে পাকড়াও করে, আর এই আয়াত কাজটা শেষ করে: ফাজাআলনা আলিয়াহা সাফিলাহা ওয়া আমতারনা আলাইহিম হিজারাতাম মিন সিজ্জীল। অর্থাৎ আমি তার উপরের অংশকে নিচে করে দিলাম, আর তাদের উপর বর্ষণ করলাম সিজ্জীলের পাথর। কুরআনের পাঠক এ কথাগুলো আগেও পড়েছেন। সামান্য কিছু পার্থক্য বাদ দিলে এটাই ১১:৮২, সূরা হূদে বলা সেই একই সকাল।"
          },
          {
            "en": "The commentators treat it as a repetition too. Ibn Kathir, in his Arabic text and in the abridged English, says of sijjil only that the discussion in Surah Hud is sufficient. This article follows his lead. The readings of sijjil, the disagreement over mandud, the narrative of Jibril (AS) raising the towns, and al-Qurtubi's legal note are all set out in the article on 11:82, and they are not repeated here. What follows is what that article had no room for: how the two tellings differ, and what the difference asks of a reader.",
            "bn": "মুফাসসিররাও একে পুনরাবৃত্তি হিসেবেই দেখেছেন। ইবন কাসীর আরবি মূল গ্রন্থে এবং সংক্ষিপ্ত ইংরেজি সংস্করণে, দুই জায়গাতেই সিজ্জীল নিয়ে শুধু এটুকু বলেন যে সূরা হূদের আলোচনাই যথেষ্ট। এই প্রবন্ধও সেই পথে চলবে। সিজ্জীলের নানা ব্যাখ্যা, মানদূদ নিয়ে মতভেদ, জিবরীল (আঃ)-এর জনপদগুলো উপরে তুলে নেওয়ার বিবরণ, আর কুরতুবীর ফিকহি মন্তব্য, সবই ১১:৮২ আয়াতের প্রবন্ধে আলোচিত হয়েছে। এখানে সেগুলো আর আনা হবে না। এখানে থাকবে সেই প্রবন্ধে যার জায়গা হয়নি: দুই বর্ণনার পার্থক্য কোথায়, আর সেই পার্থক্য পাঠকের কাছে কী চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Eight Words Beside Twelve",
          "bn": "বারো শব্দের পাশে আট"
        },
        "p": [
          {
            "en": "Counted in the Arabic text, 11:82 runs to twelve words and this verse to eight. Six are identical in both: 'aliyaha, safilaha, wa-amtarna, hijaratan, min and sijjil. Two more differ by a single element. Ja'alna in Hud becomes fa-ja'alna here, with a prefixed fa, so the overturning follows straight on from the cry of the verse before. And 'alayha, upon it, meaning the town, becomes 'alayhim, upon them, meaning its people. The article on 11:82 notes that last change; the count shows it is only half of what changed inside the shared words.",
            "bn": "আরবি পাঠে গুনলে ১১:৮২ আয়াতে শব্দ বারোটি, আর এই আয়াতে আটটি। এর ছয়টি শব্দ দুই আয়াতে হুবহু এক: আলিয়াহা, সাফিলাহা, ওয়া আমতারনা, হিজারাতান, মিন আর সিজ্জীল। বাকি দুটিতে তফাত একটিমাত্র অংশে। হূদের জাআলনা এখানে হয়েছে ফাজাআলনা, শুরুতে একটি ফা যোগ হয়ে। ফলে উল্টে দেওয়ার ঘটনা আগের আয়াতের আওয়াজের ঠিক পরেই এসে বসে। আর আলাইহা, অর্থাৎ তার উপর, মানে জনপদের উপর, এখানে হয়েছে আলাইহিম, তাদের উপর, মানে তার অধিবাসীদের উপর। ১১:৮২ আয়াতের প্রবন্ধ এই শেষ বদলটির কথা বলেছে। গুনে দেখলে বোঝা যায়, মিলে যাওয়া শব্দগুলোর ভেতরে যা বদলেছে, এটা তার অর্ধেক মাত্র।"
          },
          {
            "en": "Four words of Hud are missing here. The last is mandud, the description of the stones, so in al-Hijr sijjil closes the verse with nothing after it. The first three are fa-lamma ja'a amruna, so when Our command came. The moment is not lost in al-Hijr; it has moved into a verse of its own. 15:73, fa-akhadhat-humu as-sayhatu mushriqin, is also three words long. No commentator consulted here remarks on the matching count, and this article builds nothing on it. It notes only that the verse before has taken over the task of saying when.",
            "bn": "হূদের চারটি শব্দ এখানে নেই। শেষেরটি মানদূদ, পাথরগুলোর বিবরণ। তাই আল-হিজরে আয়াত শেষ হয় সিজ্জীল শব্দে, তার পরে আর কিছু নেই। প্রথম তিনটি ফালাম্মা জাআ আমরুনা, অর্থাৎ যখন আমার হুকুম এল। আল-হিজরে মুহূর্তটা হারিয়ে যায়নি, সরে গিয়ে নিজের একটি আলাদা আয়াত পেয়েছে। ১৫:৭৩ আয়াত, ফাআখাযাতহুমুস সাইহাতু মুশরিকীন, সেটিও তিন শব্দের। এখানে যেসব তাফসীর পড়া হয়েছে, তার কোনোটি এই সংখ্যার মিল নিয়ে কিছু বলেনি, আর এ প্রবন্ধও এর উপর কিছু দাঁড় করাচ্ছে না। শুধু এটুকু লক্ষ করার মতো যে, কখন ঘটল, সে কথা বলার দায়িত্ব এখন আগের আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Land, Towns, a City",
          "bn": "ভূমি, জনপদ, নগরী"
        },
        "p": [
          {
            "en": "On this verse the commentators say little, and what they say is brief. At-Tabari glosses the first clause as We made the high part of their land its low part, where on 11:82 he spoke of the town. Al-Muyassar reads it as We overturned their towns, in the plural, and calls the stones clay hardened and firm. As-Sa'di says We overturned their city upon them. Al-Baghawi's page on this verse carries nothing but the verse itself. Each names the thing overturned a little differently, and none of them stops to argue the point.",
            "bn": "এ আয়াতে মুফাসসিররা কথা বলেছেন কম, আর যা বলেছেন তাও সংক্ষেপে। তাবারী প্রথম বাক্যাংশের ব্যাখ্যা দেন এভাবে: আমি তাদের ভূমির উপরের অংশকে নিচের অংশ করে দিলাম। অথচ ১১:৮২ আয়াতে তিনি বলেছিলেন জনপদের কথা। মুয়াসসারে পাঠটা বহুবচনে: আমি তাদের জনপদগুলো উল্টে দিলাম। সেখানে পাথরগুলোর বর্ণনা, শক্ত হয়ে জমে যাওয়া মজবুত মাটি। সা'দী বলেন, আমি তাদের নগরীকে তাদের উপরেই উল্টে দিলাম। এই আয়াতে বাগাভীর পাতায় আয়াতটি ছাড়া আর কিছু নেই। যা উল্টানো হলো, প্রত্যেকে তার নাম দিয়েছেন খানিকটা আলাদা করে, কিন্তু কেউই তা নিয়ে তর্কে যাননি।"
          },
          {
            "en": "A small shift in as-Sa'di is worth marking. On 11:82, as the article there reports, he read mandud as the stones following whoever had slipped away. Here there is no mandud, and he attaches the same pursuit to the rain itself: the stones tracked down any of them who had strayed from the town. At-Tabari carries Qatadah from 'Ikrimah that min sijjil means of clay. Al-Qurtubi's page repeats his discussion of sijjil and his legal inference, both already treated under 11:82, so his page adds nothing further to this article.",
            "bn": "সা'দীর ব্যাখ্যায় ছোট একটা সরে যাওয়া চোখে পড়ার মতো। ১১:৮২ আয়াতে, সেখানকার প্রবন্ধ যেমন জানিয়েছে, তিনি মানদূদ শব্দ থেকে বুঝেছিলেন যে পাথরগুলো পালিয়ে যাওয়া লোকদের পিছু নিয়েছিল। এখানে মানদূদ নেই। তাই সেই পিছু নেওয়ার কথা তিনি জুড়ে দেন বর্ষণের সঙ্গেই: তাদের যে কেউ জনপদ ছেড়ে সরে গিয়েছিল, পাথর তাকে খুঁজে ধরেছে। তাবারী কাতাদার সূত্রে ইকরিমা থেকে আনেন, মিন সিজ্জীল মানে মাটি থেকে। কুরতুবীর পাতায় সিজ্জীলের আলোচনা আর তাঁর ফিকহি সিদ্ধান্তটি আবার এসেছে। দুটিই ১১:৮২ আয়াতে আলোচিত, তাই তাঁর পাতা থেকে এ প্রবন্ধে নতুন কিছু যোগ হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Morning Named, Sunrise Reported",
          "bn": "কথা ছিল সকালের, এল সূর্যোদয়"
        },
        "p": [
          {
            "en": "The larger difference sits a verse back. In Hud the hour is set in advance: in 11:81 the messengers tell Lut (AS) that his people's appointment is as-subh, the morning, and ask, is not the morning near? Al-Hijr uses the same root for the same decree. In 15:66 Allah says the matter was made known to Lut, that the last of these people would be cut off musbihin, as morning came. Then 15:73 reports the event itself with a different word: the cry seized them mushriqin, as the sun rose.",
            "bn": "বড় পার্থক্যটা এক আয়াত আগে। হূদে সময়টা আগেই বলে দেওয়া হয়েছে। ১১:৮১ আয়াতে ফেরেশতারা লূত (আঃ)-কে জানান, তাঁর জাতির নির্ধারিত সময় আস-সুবহ, সকাল, আর জিজ্ঞেস করেন, সকাল কি কাছে নয়? আল-হিজর একই ফয়সালার কথা বলে একই ধাতু দিয়ে। ১৫:৬৬ আয়াতে আল্লাহ বলেন, লূতকে এ বিষয় জানিয়ে দেওয়া হয়েছিল যে ভোর হতেই এদের শেষ মানুষটিও নির্মূল হবে, মুসবিহীন। তারপর ১৫:৭৩ আয়াত ঘটনাটা জানায় অন্য শব্দে: আওয়াজ তাদের ধরল মুশরিকীন, সূর্য যখন উঠছিল।"
          },
          {
            "en": "The counts sharpen the point. Mushriqin, describing people at a moment of the day, occurs twice in the Qur'an: here and at 26:60, where Pharaoh's people set out after Musa (AS) at sunrise. Musbihin occurs five times, among them 15:66 and 15:83, where the cry takes the people of al-Hijr at morning, the same three-word sentence as 15:73 with only its last word changed. So the surah itself sets morning and sunrise side by side, and the question is how the two fit together on a single day.",
            "bn": "গুনে দেখলে বিষয়টা আরও স্পষ্ট হয়। দিনের একটি মুহূর্তে মানুষের অবস্থা বোঝাতে মুশরিকীন শব্দ কুরআনে এসেছে দুবার: এখানে, আর ২৬:৬০ আয়াতে, যেখানে ফেরাউনের লোকেরা সূর্য ওঠার সময় মূসা (আঃ)-এর পিছু নেয়। মুসবিহীন এসেছে পাঁচবার। তার মধ্যে ১৫:৬৬, আর ১৫:৮৩, যেখানে আল-হিজরের অধিবাসীদের আওয়াজ ধরে ভোরবেলা। সেটিও ১৫:৭৩ আয়াতের মতো তিনটি শব্দের বাক্য, শুধু শেষ শব্দটি আলাদা। অর্থাৎ সূরাটি নিজেই সকাল আর সূর্যোদয়কে পাশাপাশি রেখেছে। প্রশ্ন হলো, একই দিনে দুটি কীভাবে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Dawn Runs Into Sunrise",
          "bn": "ভোর যেখানে সূর্যোদয়ে গিয়ে মেশে"
        },
        "p": [
          {
            "en": "Al-Baghawi answers in a single line. Mushriqin means when the sun shone, and so the punishment began when they entered the morning and was completed when they entered the sunrise. On that reading nothing needs reconciling: morning marks the start of the event and sunrise its end. Al-Qurtubi gives the same account as one of his options, in almost the same words: the first of the punishment came at as-subh and stretched to the rising of the sun, and the destruction was complete then.",
            "bn": "বাগাভী জবাব দেন এক বাক্যে। মুশরিকীন মানে সূর্য যখন আলো ছড়াল। তাই শাস্তির শুরু হয়েছিল তারা যখন ভোরে প্রবেশ করল, আর তা পূর্ণ হয়েছিল যখন তারা সূর্যোদয়ে প্রবেশ করল। এভাবে পড়লে মেলানোর কিছু বাকি থাকে না। সকাল ঘটনার শুরুর সময়, সূর্যোদয় তার শেষের সময়। কুরতুবীও প্রায় একই ভাষায় এ ব্যাখ্যাকে তাঁর সম্ভাব্য মতগুলোর একটি হিসেবে আনেন: শাস্তির প্রথম অংশ এসেছিল আস-সুবহে, তা গড়িয়ে গিয়েছিল সূর্য ওঠা পর্যন্ত, আর তখনই ধ্বংস পূর্ণ হয়।"
          },
          {
            "en": "Al-Qurtubi does not stop there. He first explains mushriqin as a circumstantial accusative, meaning at the time of sunrise, and adds a note on the verb: ashraqat ash-shams is said of the sun giving light, and sharaqat of its rising, though some treat the two as dialect forms with a single meaning. Ashraqa al-qawm, he says, means the people entered the time of sunrise, like asbahu and amsaw, and that is what the verse intends. He then lists two other views, that the rising of the dawn was meant, and the account of a punishment spanning both, and closes with and Allah knows best.",
            "bn": "কুরতুবী এখানেই থামেন না। প্রথমে তিনি ব্যাকরণের দিক থেকে মুশরিকীনকে অবস্থা-বাচক শব্দ ধরেন, যার অর্থ সূর্যোদয়ের সময়। ক্রিয়াটি নিয়েও তাঁর একটি কথা আছে: আশরাকাতিশ শামস বলা হয় সূর্য আলো ছড়ালে, আর শারাকাত বলা হয় সূর্য উঠলে। কারও মতে দুটি একই অর্থের দুই আঞ্চলিক রূপ। তিনি বলেন, আশরাকাল কাওম মানে লোকেরা সূর্যোদয়ের সময়ে প্রবেশ করল, যেমন আসবাহু আর আমসাও, আর আয়াতে এটাই উদ্দেশ্য। এরপর তিনি আরও দুটি মত উল্লেখ করেন। একটি হলো, এখানে ফজরের উদয় বোঝানো হয়েছে। অন্যটি সেই ব্যাখ্যা, যাতে শাস্তি দুই সময় জুড়ে ছড়ানো। শেষে বলেন, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The others keep to sunrise without raising the question. At-Tabari glosses mushriqin as when the sun rose, and cites Ibn Jurayj in the same words. He explains mushriqin and musbihin with the same grammar, both circumstantial, meaning when they entered the sunrise and when they entered the morning, and does not set them against each other. As-Sa'di gives a reason of his own: sunrise was the time when the punishment bore hardest upon them. Ibn Kathir calls the cry a crashing sound that came at the rising of the sun.",
            "bn": "বাকিরা প্রশ্নটা না তুলেই সূর্যোদয়ের কথায় থাকেন। তাবারী মুশরিকীনের ব্যাখ্যা দেন, সূর্য যখন উঠল, আর ইবন জুরাইজ থেকেও একই কথা আনেন। মুশরিকীন আর মুসবিহীন, দুটিকেই তিনি একই ব্যাকরণে ব্যাখ্যা করেন, দুটিই অবস্থা-বাচক: যখন তারা সূর্যোদয়ে প্রবেশ করল, আর যখন তারা ভোরে প্রবেশ করল। দুটিকে তিনি পরস্পরের বিপরীতে দাঁড় করান না। সা'দী নিজের একটি কারণ যোগ করেন: সূর্যোদয়ের সময়ই শাস্তি তাদের উপর সবচেয়ে কঠিন হয়ে নেমেছিল। ইবন কাসীর আওয়াজটিকে বলেন এক প্রচণ্ড গর্জন, যা এসেছিল সূর্য ওঠার মুহূর্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs for Those Who Read Marks",
          "bn": "চিহ্ন পড়তে জানা মানুষের জন্য নিদর্শন"
        },
        "p": [
          {
            "en": "Hud follows the destruction with a note on the stones, in 11:83. Al-Hijr follows it with three verses turned towards the reader. 15:75 says in that are ayat, signs in the plural, lil-mutawassimin; 15:76 says it lies on a sabil muqim, a road still standing; and 15:77 returns to a single ayah, a sign, lil-mu'minin, for the believers. Ibn Kathir's abridged English commentary, which takes 15:73 to 15:77 together, says the traces of the town are visible to anyone who ponders, whether by eyesight or by insight.",
            "bn": "সূরা হূদ ধ্বংসের বর্ণনার পর ১১:৮৩ আয়াতে পাথরগুলোর কথা বলে। সূরা আল-হিজর তার পরে তিনটি আয়াত রাখে, যেগুলো পাঠকের দিকে ফেরানো। ১৫:৭৫ আয়াত বলে, এতে আছে আয়াত, অর্থাৎ বহুবচনে নিদর্শন, লিল-মুতাওয়াসসিমীন, চিহ্ন পড়তে জানা লোকদের জন্য। ১৫:৭৬ বলে, তা আছে সাবীলিম মুকীম, এমন এক পথের ধারে, যা এখনো টিকে আছে। ১৫:৭৭ আবার একবচনে ফেরে: একটি আয়াত, অর্থাৎ একটি নিদর্শন, লিল-মু'মিনীন, মু'মিনদের জন্য। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৭৩ থেকে ১৫:৭৭ একসঙ্গে ধরে। সেখানে আছে, যে চিন্তা করে, জনপদের চিহ্নগুলো তার কাছে স্পষ্ট, চোখ দিয়ে দেখুক বা অন্তর্দৃষ্টি দিয়ে।"
          },
          {
            "en": "He then gathers the early glosses on mutawassimin. Mujahid said those with insight and discernment; Ibn Abbas and ad-Dahhak, those who look; Qatadah, those who learn lessons. On sabil muqim he says the site lies on a route easily reached, and sets it beside 37:137 and 37:138: you pass by them in the morning and at night, will you not then reason? Those verses have their own place, and the detail is left to them. Ma'arif al-Qur'an groups 15:72 to 15:74 and spends that section on the oath by your life in 15:72, so nothing in it speaks to this verse.",
            "bn": "এরপর তিনি মুতাওয়াসসিমীন শব্দের প্রথম যুগের ব্যাখ্যাগুলো জড়ো করেন। মুজাহিদ বলেছেন, অন্তর্দৃষ্টি আর বিচারবুদ্ধির অধিকারীরা। ইবন আব্বাস ও দাহহাক বলেছেন, যারা তাকিয়ে দেখে। কাতাদা বলেছেন, যারা শিক্ষা নেয়। সাবীলিম মুকীম সম্পর্কে তিনি বলেন, জায়গাটা এমন পথের উপর, যেখানে সহজেই পৌঁছানো যায়। পাশে রাখেন ৩৭:১৩৭ ও ৩৭:১৩৮: তোমরা তো সকালে আর রাতে তাদের পাশ দিয়ে যাও, তবু কি বুঝবে না? ওই আয়াতগুলোর আলোচনা তাদের নিজের জায়গায়, বিস্তারিত সেখানেই থাক। মাআরিফুল কুরআন ১৫:৭২ থেকে ১৫:৭৪ একসঙ্গে ধরে, আর সেই অংশের পুরো আলোচনা ১৫:৭২ আয়াতের 'তোমার জীবনের শপথ' নিয়ে। তাই এ আয়াত নিয়ে সেখানে কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Tell It Twice",
          "bn": "কাহিনি কেন ফিরে আসে"
        },
        "p": [
          {
            "en": "The Qur'an does not say in this verse why it tells the morning again, and no commentator consulted here takes up the question, so what follows is reflection, not report. Placed side by side, the two tellings do not face the same way. Hud's builds towards an appointment kept: the morning is named in 11:81 and arrives in 11:82. Al-Hijr's is framed by the reader. Just before it, 15:72 swears that the people were wandering blindly in their intoxication. Just after it, 15:75 speaks of those who read signs.",
            "bn": "সকালের কাহিনি কেন আবার বলা হলো, এ আয়াত তা বলে না। এখানে দেখা কোনো তাফসীরও প্রশ্নটা তোলেনি। তাই সামনে যা আসছে, তা ভাবনা, তাফসীরের বর্ণনা নয়। দুই বর্ণনা পাশাপাশি রাখলে দেখা যায়, দুটির মুখ এক দিকে নয়। সূরা হূদের বর্ণনা এগোয় একটি বেঁধে দেওয়া সময়ের দিকে, আর সেই সময় ঠিকই আসে: ১১:৮১ আয়াতে সকালের নাম আসে, ১১:৮২ আয়াতে সকাল এসে পৌঁছায়। আল-হিজরের বর্ণনার দুই পাশে আছে পাঠকের কথা। ঠিক আগে ১৫:৭২ আয়াত শপথ করে বলে, ওরা নিজেদের মত্ততায় অন্ধের মতো ঘুরছিল। ঠিক পরে ১৫:৭৫ আয়াত বলে চিহ্ন পড়তে জানা মানুষদের কথা।"
          },
          {
            "en": "Between blindness and reading stands the retold story. A reader who meets it a second time is tempted to recognise its shape and stop attending. Familiarity is its own kind of blindness. It denies nothing; it simply assumes it has already understood. The second telling answers that assumption with details that do not match the first: a fa where there was none, them where there was it, sunrise where there was morning, and a verse of its own for the moment the command came.",
            "bn": "অন্ধত্ব আর পড়তে পারার মাঝখানে দাঁড়িয়ে আছে এই ফিরে আসা কাহিনি। দ্বিতীয়বার পড়তে গিয়ে পাঠকের মন চায় চেনা ছাঁচটা দেখে নিয়ে মনোযোগ সরিয়ে নিতে। চেনা জিনিসও এক রকম অন্ধত্ব। সে কিছু অস্বীকার করে না, শুধু ধরে নেয় যে বোঝা হয়ে গেছে। দ্বিতীয় বর্ণনা সেই ধরে নেওয়ার জবাব দেয় এমন খুঁটিনাটি দিয়ে, যা প্রথমটির সঙ্গে মেলে না। যেখানে ফা ছিল না সেখানে ফা, যেখানে জনপদ ছিল সেখানে মানুষ, যেখানে সকাল ছিল সেখানে সূর্যোদয়। আর হুকুম আসার মুহূর্তটার জন্য আলাদা একটি আয়াত।"
          },
          {
            "en": "On the glosses Ibn Kathir collects, the mutawassim is the one who looks, who learns lessons, who has discernment. That describes a way of reading, not only a way of seeing ruins. Repetition asks for exactly that: to read the second account against the first, to notice what has moved, and to ask why it was moved. A reader who counts eight words against twelve has done the smallest version of it. The larger version is to let a familiar story land again, as if it had never been heard.",
            "bn": "ইবন কাসীর যে ব্যাখ্যাগুলো জড়ো করেছেন, সে অনুযায়ী মুতাওয়াসসিম সেই মানুষ, যে তাকিয়ে দেখে, শিক্ষা নেয়, যার বিচারবুদ্ধি আছে। এ শুধু ধ্বংসাবশেষ দেখার ধরন নয়, পড়ারও একটা ধরন। পুনরাবৃত্তি ঠিক এটাই চায়: দ্বিতীয় বর্ণনাকে প্রথমটির পাশে রেখে পড়া, কী সরে গেছে তা খেয়াল করা, আর প্রশ্ন করা, কেন সরানো হলো। যে পাঠক বারোটি শব্দের পাশে আটটি শব্দ গুনে দেখেন, তিনি এর সবচেয়ে ছোট রূপটা করলেন। বড় রূপটা হলো চেনা কাহিনিকে আবার মনের ভেতর নামতে দেওয়া, যেন আগে কখনো শোনা হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reader, Not a Judge",
          "bn": "পাঠক, বিচারক নন"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a sound hadith to it, and none is offered here. A limit also needs stating in plain words. The verse tells what the Qur'an tells about a people of the past and what Allah did to them. It makes no reader a judge over any person or community alive today, and gives no one the right to scorn, threaten or harm anyone on its strength. Whatever warning it carries is addressed inward, to the person holding the page.",
            "bn": "এ আয়াতের আলোচনায় দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদিস জোড়েনি, তাই এখানেও কোনো হাদিস দেওয়া হলো না। একটা সীমারেখাও সোজা ভাষায় বলে রাখা দরকার। অতীতের এক জাতি সম্পর্কে কুরআন যা বলেছে, আর আল্লাহ তাদের সঙ্গে যা করেছেন, আয়াতটি সেটুকুই জানায়। আজ বেঁচে থাকা কোনো মানুষ বা সম্প্রদায়ের উপর এ আয়াত কোনো পাঠককে বিচারক বানায় না। এর জোরে কাউকে অবজ্ঞা করার, ভয় দেখানোর বা ক্ষতি করার অধিকারও কাউকে দেয় না। এতে যে সতর্কবাণী আছে, তা ভেতরের দিকে, যিনি পাতাটা হাতে ধরে আছেন তাঁর জন্য।"
          },
          {
            "en": "The questions begin with the reading itself. Which passage do I skim because I think I know it? When a story returns in another surah, do I look for what has changed, or only for what is the same? What marks in my own life have I walked past without reading them? And when I read of a people destroyed, do I look first for them in it, or for myself? The ruins, the surah says, lay beside a road still in use. The warning is always near the path; the question is whether the traveller slows down.",
            "bn": "প্রশ্নগুলো শুরু হয় পড়া দিয়েই। কোন অংশ আমি চোখ বুলিয়ে পার হয়ে যাই, কারণ ভাবি ওটা আমার জানা? কোনো কাহিনি অন্য সূরায় ফিরে এলে আমি কি খুঁজি কী বদলেছে, নাকি শুধু মিলগুলোই দেখি? আমার নিজের জীবনের কোন চিহ্নগুলোর পাশ দিয়ে আমি না পড়েই চলে গেছি? আর কোনো ধ্বংস হওয়া জাতির কথা পড়লে আমি আগে কাকে খুঁজি, তাদের, নাকি নিজেকে? সূরাটি বলছে, ধ্বংসাবশেষ পড়ে ছিল এমন এক পথের পাশে, যে পথে তখনো মানুষ চলত। সতর্কবাণী সবসময় পথের কাছেই থাকে। আসল প্রশ্ন হলো, পথিক গতি কমায় কি না।"
          }
        ]
      }
    ]
  },
  "15:76": {
    "sections": [
      {
        "h": {
          "en": "Three Words Between Two Signs",
          "bn": "দুই নিদর্শনের মাঝে তিন শব্দ"
        },
        "p": [
          {
            "en": "Wa-innaha la-bi-sabilin muqim: and it lies on a road that stands. The verse is three Arabic words long, and it sits between two verses about signs. 15:75 says that in what befell Lut's people there are signs, in the plural, for those who read marks; 15:77 says that in it there is a sign for the believers. Between the two, the surah pauses to give the ruin an address. The destruction itself is told in 15:73 and 15:74, and the article on 15:74 reads it; this verse turns to where the remains lie.",
            "bn": "ওয়া ইন্নাহা লাবিসাবীলিম মুকীম: আর তা রয়েছে এক টিকে থাকা পথের ধারে। আরবিতে আয়াতটি মাত্র তিনটি শব্দের, আর এর দুই পাশে দুটি আয়াত নিদর্শন নিয়ে। ১৫:৭৫ বলে, লূত (আঃ)-এর কওমের উপর যা ঘটেছে তাতে চিহ্ন পড়তে জানা লোকদের জন্য অনেক নিদর্শন আছে, বহুবচনে। ১৫:৭৭ বলে, এতে মু'মিনদের জন্য একটি নিদর্শন আছে। এ দুয়ের মাঝখানে সূরা একটু থেমে ধ্বংসস্তূপের ঠিকানা জানিয়ে দেয়। ধ্বংসের ঘটনা বলা হয়েছে ১৫:৭৩ ও ১৫:৭৪ আয়াতে, আর ১৫:৭৪-এর প্রবন্ধে তা পড়া হয়েছে। এ আয়াতের নজর ধ্বংসাবশেষ কোথায় আছে, সেদিকে।"
          },
          {
            "en": "The sentence is affirmed twice over, by inna at its head and by the la- on its predicate, and what it affirms is neither a miracle nor a date but a location. Al-Muyassar reads 15:75 to 15:77 in one breath: in what struck them are lessons for those who look and take heed; their towns lie on a fixed road that travellers see as they pass; and in destroying them is a clear proof for those who believe and act by Allah's law. In that reading the road is the hinge between the two signs.",
            "bn": "বাক্যটিতে জোর দেওয়া হয়েছে দুবার: শুরুতে ইন্না, আর বিধেয়ের গায়ে লা। আর যে কথায় এই জোর, তা কোনো অলৌকিক ঘটনা নয়, কোনো তারিখও নয়, একটা অবস্থান। মুয়াসসার ১৫:৭৫ থেকে ১৫:৭৭ এক নিঃশ্বাসে পড়ে। তাদের উপর যা এসেছে তাতে উপদেশ আছে তাদের জন্য, যারা তাকিয়ে দেখে আর শিক্ষা নেয়। তাদের জনপদগুলো এক স্থায়ী পথের উপর, পথিকেরা যাওয়ার সময় সেগুলো দেখতে পায়। আর তাদের ধ্বংস করার মধ্যে স্পষ্ট প্রমাণ আছে তাদের জন্য, যারা বিশ্বাস করে আর আল্লাহর বিধান মেনে চলে। এ পাঠে পথটাই দুই নিদর্শনের মাঝের জোড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sadum, or Lut's Towns",
          "bn": "সাদূম, নাকি লূতের জনপদ"
        },
        "p": [
          {
            "en": "The verse opens on a pronoun, the -ha of innaha, and the commentators first settle what it points back to. At-Tabari says: this city, the city of Sadum. Ibn Kathir names the same place, the town of Sadum, and describes it as the town that suffered what it suffered: overturned in form and in meaning, pelted with stones, until it became a foul and putrid lake. As-Sa'di gives no name and says simply the city of Lut's people.",
            "bn": "আয়াতের শুরুতেই একটি সর্বনাম, ইন্নাহা-র হা। তাফসীরকারেরা প্রথমে ঠিক করে নেন, এটি কোন দিকে ইঙ্গিত করছে। তাবারী বলেন: এই নগরী, অর্থাৎ সাদূম নগরী। ইবন কাসীরও একই জায়গার নাম নেন, সাদূম জনপদ। তিনি বলেন, এ সেই জনপদ যার উপর যা নামার তা নেমেছিল: বাইরের চেহারায় আর ভেতরের অবস্থায় দুইভাবেই তা উল্টে গিয়েছিল, পাথর বর্ষণ হয়েছিল, শেষে তা এক দুর্গন্ধময় নোংরা হ্রদে পরিণত হয়। সা'দী কোনো নাম নেন না, শুধু বলেন লূতের কওমের নগরী।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both say, in the same words, that it means the towns of Lut's people, in the plural, and al-Muyassar says their towns. This is not a dispute. The commentators gloss the one pronoun as one city or as a group of towns, and none of them argues against another. The article on 15:74 noticed the same drift between land, towns and a city in their glosses on the overturning; here it simply continues, and the place they all mean is the same.",
            "bn": "কুরতুবী আর বাগাভী হুবহু একই কথায় বলেন, এর মানে লূতের কওমের জনপদগুলো, বহুবচনে। মুয়াসসারও বলে তাদের জনপদগুলো। এখানে কোনো মতভেদ নেই। একই সর্বনামকে কেউ একটি নগরী ধরেছেন, কেউ কয়েকটি জনপদের সমষ্টি, আর কেউ অন্যের বিরুদ্ধে তর্ক তোলেননি। জনপদ উল্টে দেওয়ার ব্যাখ্যায় ভূমি, জনপদ আর নগরীর মধ্যে এই হালকা দোলাচল ১৫:৭৪-এর প্রবন্ধেও চোখে পড়েছিল। এখানে সেটাই চলতে থাকে। আর সবাই যে জায়গার কথা বলছেন, তা একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen by Whoever Passes",
          "bn": "পথিক মাত্রই যা দেখে"
        },
        "p": [
          {
            "en": "At-Tabari gives the fullest gloss of the verse. This city, he says, lies on a clear road, muqim, which whoever crosses that way can see; there is nothing hidden about it, and it does not leave its place. Then he gives the purpose of that permanence: so that no one with understanding could be ignorant of what happened to it, and of the outcome of disobeying Allah and disbelieving in Him. He adds that the people of interpretation said the like, and then names them with their chains.",
            "bn": "আয়াতের সবচেয়ে পূর্ণ ব্যাখ্যা দেন তাবারী। তিনি বলেন, এই নগরী এক স্পষ্ট পথের ধারে, মুকীম। ওই পথ দিয়ে যে-ই পার হয়, তা দেখতে পায়। এতে লুকানো কিছু নেই, আর তা নিজের জায়গা ছেড়ে কোথাও যায় না। তারপর তিনি এই স্থায়িত্বের উদ্দেশ্যও বলে দেন: যাতে বুদ্ধিমান কেউ জানতে বাকি না থাকে নগরীটির কী হয়েছিল, আর আল্লাহর নাফরমানি ও তাঁকে অস্বীকার করার পরিণাম কী। এরপর তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন, আর সনদসহ তাঁদের নাম উল্লেখ করেন।"
          },
          {
            "en": "His gloss holds two things together in the one word muqim. The road is lasting: it does not shift, wear away or become hidden. And because the road stays, what it shows stays too. On that reading, a sign seen once and then gone could be doubted or forgotten by the next generation, while a sign beside a road that people keep travelling is shown again to every traveller. At-Tabari's concern is not the map for its own sake but the person of understanding who walks past.",
            "bn": "মুকীম, এই একটি শব্দের ভেতরে তাঁর ব্যাখ্যা দুটি কথা একসঙ্গে ধরে রাখে। পথটি স্থায়ী: সরে যায় না, ক্ষয়ে যায় না, ঢাকা পড়ে না। আর পথ টিকে আছে বলে তার পাশে যা দেখা যায়, সেটাও টিকে থাকে। এভাবে পড়লে বোঝা যায়, একবার দেখা দিয়ে মিলিয়ে যাওয়া নিদর্শন নিয়ে পরের প্রজন্ম সন্দেহ করতে পারত, ভুলেও যেতে পারত। কিন্তু মানুষ যে পথে অনবরত যাতায়াত করে, তার ধারের নিদর্শন প্রত্যেক পথিকের সামনে নতুন করে হাজির হয়। তাবারীর মনোযোগ মানচিত্রে নয়, পাশ দিয়ে হেঁটে যাওয়া বুদ্ধিমান মানুষটির দিকে।"
          },
          {
            "en": "As-Sa'di and al-Muyassar keep the traveller in view as well. As-Sa'di says the road is there for those who travel it, and is known to everyone who goes back and forth in those lands. Al-Muyassar says the towns lie on a fixed road, and that travellers passing by see them. Neither adds a place name, and neither needs to: the weight of the verse falls on the passer-by, who has been shown the remains and cannot say that no one showed him.",
            "bn": "সা'দী আর মুয়াসসারও পথিককেই সামনে রাখেন। সা'দী বলেন, পথটি পথচারীদের জন্য, আর ওই অঞ্চলে যারা আসা-যাওয়া করে তারা সবাই একে চেনে। মুয়াসসার বলে, জনপদগুলো এক স্থায়ী পথের উপর, পথিকেরা পাশ দিয়ে যেতে যেতে সেগুলো দেখে। কেউই কোনো জায়গার নাম যোগ করেন না, দরকারও পড়ে না। আয়াতের ভার এসে পড়ে পথচারীর উপর। ধ্বংসাবশেষ তাকে দেখানো হয়েছে, কেউ দেখায়নি বলে অজুহাত দেওয়ার উপায় তার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Marked, Plain, Not Hidden",
          "bn": "চিহ্নিত, স্পষ্ট, অগোপন"
        },
        "p": [
          {
            "en": "The early glosses that at-Tabari lists are short. Mujahid, through Ibn Abi Najih by several routes and again through Ibn Jurayj, said: bi-tariqin mu'lam, on a marked road, a road with signs along it. Ad-Dahhak said the same, a marked road, in a report at-Tabari introduces with the words I was told, without naming who told him. Ibn Kathir reports Mujahid and ad-Dahhak together with the single word mu'lam.",
            "bn": "তাবারী আগের যুগের যে ব্যাখ্যাগুলো তুলে ধরেন, সেগুলো ছোট ছোট। মুজাহিদ, ইবন আবী নাজীহের সূত্রে কয়েকটি পথে এবং আবার ইবন জুরাইজের সূত্রে, বলেছেন: বিতারীকিম মু'লাম, চিহ্নিত পথের ধারে, যে পথের পাশে পাশে চিহ্ন আছে। দাহহাকও একই কথা বলেছেন, চিহ্নিত পথ। এই বর্ণনাটি তাবারী শুরু করেন 'আমাকে জানানো হয়েছে' বলে, কে জানিয়েছে তার নাম না নিয়ে। ইবন কাসীর মুজাহিদ আর দাহহাককে একসঙ্গে উল্লেখ করেন একটিমাত্র শব্দে: মু'লাম।"
          },
          {
            "en": "Qatadah, through Sa'id, said bi-tariqin wadih, on a clear road. Ibn Kathir carries a second gloss from Qatadah as well: bi-suq'in mina l-ardi wahid, in one tract of land, a gloss about the place rather than the path. Ibn Zayd, through Ibn Wahb, kept it plainest of all: a road; as-sabil is the road. Al-Baghawi gives a clear road as his own gloss, and then adds from Mujahid a fuller wording: a marked road, not hidden and not passing away.",
            "bn": "কাতাদা, সাঈদের সূত্রে, বলেছেন বিতারীকিন ওয়াদিহ, স্পষ্ট পথের ধারে। ইবন কাসীর কাতাদা থেকে আরেকটি ব্যাখ্যাও আনেন: বিসুক'ইম মিনাল আরদি ওয়াহিদ, ভূমির একই অঞ্চলে। এ ব্যাখ্যা পথ নিয়ে নয়, জায়গা নিয়ে। ইবন যায়দ, ইবন ওয়াহবের সূত্রে, কথাটা রেখেছেন সবচেয়ে সাদামাটা: পথ; সাবীল মানে পথ। বাগাভী নিজের ব্যাখ্যা হিসেবে বলেন স্পষ্ট পথ। তারপর মুজাহিদ থেকে আরও পূর্ণ এক ভাষ্য যোগ করেন: চিহ্নিত পথ, যা গোপনও নয়, মুছেও যায় না।"
          },
          {
            "en": "Set side by side, the early glosses describe one road from several angles. Marked says it carries signs, clear says it is easy to see, not hidden says it cannot be missed, and not passing away gives muqim its sense of staying put. None is a rival to the others; each picks out one quality of the same road, and Qatadah's second gloss alone moves the eye from the road to the land around it. Two Arabic words, sabil muqim, hold what the commentators needed a list to unpack.",
            "bn": "পাশাপাশি রাখলে দেখা যায়, আগের যুগের ব্যাখ্যাগুলো একই পথকে কয়েক দিক থেকে দেখছে। চিহ্নিত বলছে, পথে নিশানা আছে। স্পষ্ট বলছে, সহজেই চোখে পড়ে। গোপন নয় বলছে, তা এড়িয়ে যাওয়া যায় না। আর মুছে যায় না কথাটি মুকীম শব্দে টিকে থাকার অর্থটা ফুটিয়ে তোলে। কোনোটিই অন্যটির প্রতিদ্বন্দ্বী নয়, প্রতিটি একই পথের একেকটি গুণ তুলে ধরে। শুধু কাতাদার দ্বিতীয় ব্যাখ্যা চোখকে পথ থেকে সরিয়ে আশপাশের ভূমিতে নিয়ে যায়। সাবীল মুকীম, আরবির এই দুই শব্দে যা ধরা আছে, তা খুলে বলতে তাফসীরকারদের একটা তালিকা লেগেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Clear Book, Says as-Suddi",
          "bn": "সুদ্দীর পাঠে স্পষ্ট কিতাব"
        },
        "p": [
          {
            "en": "One early reading goes in another direction. Ibn Kathir reports that as-Suddi said bi-kitabin mubin, in a clear book, meaning it in the sense of 36:12: wa-kulla shay'in ahsaynahu fi imamin mubin, and everything We have counted in a clear register. On that reading the point of the verse would be a record kept rather than a road travelled: the matter of these towns is written and preserved, whether or not anyone passes by them.",
            "bn": "আগের যুগের একটি ব্যাখ্যা অন্য দিকে যায়। ইবন কাসীর জানান, সুদ্দী বলেছেন বিকিতাবিম মুবীন, স্পষ্ট কিতাবে। তিনি কথাটা নিয়েছেন ৩৬:১২ আয়াতের অর্থে: ওয়া কুল্লা শাইয়িন আহসাইনাহু ফী ইমামিম মুবীন, আর সবকিছু আমি গুনে রেখেছি এক স্পষ্ট দফতরে। এই পাঠ মানলে আয়াতের মূল কথা হয়ে দাঁড়ায় সংরক্ষিত এক লিপি, চলার পথ নয়। অর্থাৎ এই জনপদগুলোর ঘটনা লেখা আছে, সংরক্ষিত আছে, কেউ তাদের পাশ দিয়ে যাক বা না যাক।"
          },
          {
            "en": "Ibn Kathir does not let it stand. Having quoted it, he says: but the meaning here is not as he said, and Allah knows best. None of the other commentators fetched for this verse mentions as-Suddi's reading, and at-Tabari's list of the people of interpretation gives only the road. The two positions are set down here as Ibn Kathir sets them down: as-Suddi's gloss, and Ibn Kathir's judgement that it does not fit this place. The phrase imam mubin does occur nearby, in 15:79, which the article on 15:78 reads.",
            "bn": "ইবন কাসীর এ ব্যাখ্যা মেনে নেন না। উদ্ধৃত করার পরই তিনি বলেন: কিন্তু এখানে অর্থ তিনি যেমন বলেছেন তেমন নয়, আর আল্লাহই ভালো জানেন। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার আর কোনোটিতে সুদ্দীর এ পাঠের উল্লেখ নেই। তাবারীর তালিকায়ও তাফসীরের আলেমদের মুখে শুধু পথের কথা। দুটি অবস্থান এখানে রাখা হলো ঠিক যেভাবে ইবন কাসীর রেখেছেন: সুদ্দীর ব্যাখ্যা, আর ইবন কাসীরের রায় যে এ জায়গায় তা খাটে না। ইমামিম মুবীন কথাটি অবশ্য কাছেই আছে, ১৫:৭৯ আয়াতে। সে আয়াত পড়া হয়েছে ১৫:৭৮-এর প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "On Your People's Road",
          "bn": "আপনার কওমের চলার পথে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the road a destination and a set of travellers. Wa-innaha, he says, means the towns of Lut's people, and la-bi-sabilin muqim means on the road of your people, O Muhammad, to ash-Sham. The words are turned to the Prophet ﷺ: on this gloss the ruins are not on some distant road known only from reports, but on a route his own people used. The warning lay within reach of the very audience that first heard the surah.",
            "bn": "কুরতুবী পথটির একটা গন্তব্য আর একদল পথিকও চিনিয়ে দেন। তিনি বলেন, ওয়া ইন্নাহা মানে লূতের কওমের জনপদগুলো, আর লাবিসাবীলিম মুকীম মানে: হে মুহাম্মাদ, শামের দিকে আপনার কওমের যাওয়ার পথে। কথাটা নবী ﷺ-কে সম্বোধন করে বলা। এ ব্যাখ্যায় ধ্বংসাবশেষ দূরের এমন কোনো পথে নয়, যার কথা লোকে শুধু শুনেছে। তা আছে তাঁর নিজের কওমের চলাচলের পথে। যারা প্রথম এ সূরা শুনেছিল, সতর্কবাণী ছিল তাদেরই হাতের নাগালে।"
          },
          {
            "en": "Ibn Kathir, as already quoted, says the town became a foul and putrid lake, and adds that it lies on a broad road whose paths continue to this day. He sets the verse beside 37:137 and 37:138: you pass by them in the morning, and at night; will you not then reason? The abridged English edition of his commentary adds the words the Dead Sea in brackets after the lake. The Arabic text fetched for this verse names no sea; it says only a foul lake, on a road travelled until today.",
            "bn": "আগেই বলা হয়েছে, ইবন কাসীরের মতে জনপদটি এক দুর্গন্ধময় নোংরা হ্রদে পরিণত হয়েছিল। তিনি যোগ করেন, তা এমন এক প্রশস্ত পথের উপর, যার রাস্তাগুলো আজও চালু। আয়াতটিকে তিনি রাখেন ৩৭:১৩৭ ও ৩৭:১৩৮ আয়াতের পাশে: তোমরা সকালে আর রাতে তাদের পাশ দিয়ে যাও, তবুও কি বুঝবে না? তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ হ্রদের পরে বন্ধনীতে 'মৃত সাগর' কথাটি জুড়ে দেয়। কিন্তু এ আয়াতের জন্য আনা আরবি পাঠে কোনো সাগরের নাম নেই। সেখানে আছে শুধু এক দুর্গন্ধময় হ্রদ, যার পাশের পথে আজও লোক চলে।"
          },
          {
            "en": "Ma'arif al-Qur'an, which reads 15:75 and 15:76 together, says the ruined cities fall on the main road from Arabia to Syria, and that the site is still present near Jordan: a wilderness below sea level, over which flows water in which sea life cannot survive, and which is therefore called the Dead Sea or the Sea of Lut. It also cites 28:58: not lived in after them except a little. These are the commentators' identifications, reported as theirs; this article adds no map of its own.",
            "bn": "মাআরিফুল কুরআন ১৫:৭৫ ও ১৫:৭৬ একসঙ্গে পড়ে। সেখানে বলা হয়েছে, ধ্বংস হওয়া নগরীগুলো আরব থেকে সিরিয়া যাওয়ার প্রধান পথের উপর পড়ে। জায়গাটি আজও জর্ডানের কাছে রয়েছে: সমুদ্রপৃষ্ঠের নিচে এক বিরান ভূমি, যার উপর দিয়ে এমন পানি বয়ে যায় যাতে সামুদ্রিক প্রাণী বাঁচতে পারে না। তাই এর নাম মৃত সাগর বা লূত সাগর। মাআরিফুল কুরআন ২৮:৫৮ আয়াতও উল্লেখ করে: তাদের পরে সেখানে সামান্যই বসতি হয়েছে। এগুলো তাফসীরকারদের শনাক্তকরণ, তাঁদের কথা হিসেবেই জানানো হলো। এ প্রবন্ধ নিজের পক্ষ থেকে কোনো মানচিত্র যোগ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Head Covered, Pace Quickened",
          "bn": "মাথা ঢেকে, দ্রুত পার হয়ে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an draws a rule of conduct from these verses. It says that whenever the Prophet ﷺ passed by such sites, he was overcome by awe of Allah, his head lowered, and he made his mount hasten through; it names no collection for this. No tafsir fetched for this verse attaches a sound hadith to 15:76 itself. The conduct Ma'arif describes is, however, recorded by al-Bukhari, at a different ruin and as a general narration not attached to this verse.",
            "bn": "মাআরিফুল কুরআন এ আয়াতগুলো থেকে আচরণের একটি নিয়ম বের করে। সেখানে বলা হয়েছে, এমন জায়গার পাশ দিয়ে যাওয়ার সময় নবী ﷺ আল্লাহর ভয়ে অভিভূত হয়ে পড়তেন, তাঁর মাথা নিচু হয়ে যেত, আর তিনি সওয়ারিকে দ্রুত চালিয়ে জায়গাটি পার হতেন। কোন হাদীসগ্রন্থে এটি আছে, তা মাআরিফুল কুরআন বলে না। এ আয়াতের জন্য দেখা কোনো তাফসীর ১৫:৭৬-এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয় না। তবে মাআরিফুল কুরআন যে আচরণের কথা বলে, বুখারী তা বর্ণনা করেছেন অন্য এক ধ্বংসস্থানের প্রসঙ্গে, সাধারণ বর্ণনা হিসেবে, এ আয়াতের সঙ্গে যুক্ত করে নয়।"
          },
          {
            "en": "Al-Bukhari records at 4419 from Ibn 'Umar: When the Prophet (ﷺ) passed by Al-Hijr, he said, \"Do not enter the dwelling places of those people who were unjust to themselves unless you enter in a weeping state lest the same calamity as of theirs should befall you.\" Then he covered his head and made his speed fast till he crossed the valley. Al-Hijr is the home of Thamud, the people of 15:80, not the towns of Lut; the article on 15:83 quotes a related report at 433.",
            "bn": "বুখারী ৪৪১৯ নম্বরে ইবন উমার (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ যখন হিজর অতিক্রম করছিলেন, তিনি বললেন, \"যারা নিজেদের উপর জুলুম করেছিল, তাদের বাসস্থানে কাঁদতে কাঁদতে ছাড়া প্রবেশ কোরো না, যাতে তাদের উপর যা এসেছিল তা তোমাদের উপরও না আসে।\" তারপর তিনি মাথা ঢেকে নিলেন এবং দ্রুত চলে উপত্যকাটি পার হয়ে গেলেন। (আমাদের অনুবাদ) হিজর হলো সামূদের বাসভূমি, ১৫:৮০ আয়াতের সেই কওম; লূতের জনপদ নয়। ১৫:৮৩-এর প্রবন্ধে এর সঙ্গে সম্পর্কিত ৪৩৩ নম্বরের বর্ণনা উদ্ধৃত হয়েছে।"
          },
          {
            "en": "Ma'arif's corollary is pointed. In its words, this conduct established that making sites hit by Divine punishment a place of picnic and amusement is hard-heartedness at its ugliest, and that the way to learn from them is to feel Allah's power there and tremble at His punishment. Whatever the reach of that rule, its edge points at the visitor. The question it leaves is not what others do at such places, but how I carry myself when I stand where a warning was written.",
            "bn": "মাআরিফুল কুরআনের সিদ্ধান্তটি তীক্ষ্ণ। তার ভাষায়, এ আচরণ থেকে সুন্নাহ দাঁড়িয়েছে যে আল্লাহর আযাবে বিধ্বস্ত জায়গাকে পিকনিক আর আমোদ-ফুর্তির স্থান বানানো চরম কুৎসিত পাষাণহৃদয়তা। সেখান থেকে শিক্ষা নেওয়ার একমাত্র পথ হলো, সেই জায়গায় দাঁড়িয়ে আল্লাহর পরিপূর্ণ কুদরত অনুভব করা আর তাঁর আযাবের ভয়ে কেঁপে ওঠা। এ নিয়মের পরিসর যতদূরই হোক, এর ধার ফেরানো দর্শনার্থীর দিকে। প্রশ্নটা তাই অন্যরা এমন জায়গায় কী করে তা নয়। প্রশ্ন হলো, যেখানে একদিন সতর্কবাণী লেখা হয়েছিল, সেখানে দাঁড়িয়ে আমি নিজে কেমন আচরণ করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Read on the Hundredth Pass",
          "bn": "শততম বার পেরোনোর সময়ও পড়া"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the Qur'an describes: a people of the past, the end that came upon them, and the remains of their town beside a road. It licenses nothing against any living person or community, including whoever lives in or near that land today, and it makes no reader a judge of who resembles Lut's people now. The commentators gloss a road and a ruin; none of them turns the verse into a charge against anyone.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। কুরআন যা বর্ণনা করে, আয়াতটি ঠিক তা-ই বর্ণনা করে: অতীতের একটি কওম, তাদের উপর নেমে আসা পরিণতি, আর পথের ধারে তাদের জনপদের ধ্বংসাবশেষ। আজ বেঁচে থাকা কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না, ওই ভূমিতে বা তার আশপাশে যারা আজ বাস করে তাদের বিরুদ্ধেও না। কে আজ লূতের কওমের মতো, সে বিচার করার অধিকারও কোনো পাঠককে দেয় না। তাফসীরকারেরা একটি পথ আর একটি ধ্বংসস্তূপের ব্যাখ্যা দেন, কেউই আয়াতটিকে কারও বিরুদ্ধে অভিযোগ বানান না।"
          },
          {
            "en": "What the verse does ask is turned towards the traveller. The ruin stayed in its place, marked and plain, and the road stayed open, so the only thing left to change was the one passing by. Every life has roads like that, walked so often that what lies beside them turns into scenery: a grave by the path, a house that was once full, a reminder heard and set aside. 15:77 calls what lies there a sign for the believers. The test is whether the believer, passing for the hundredth time, still reads it.",
            "bn": "আয়াতটি যা চায়, তা পথিকের দিকে ফেরানো। ধ্বংসাবশেষ নিজের জায়গায় থেকে গেছে, চিহ্নিত আর স্পষ্ট হয়ে, আর পথও খোলা থেকেছে। তাহলে বদলানোর মতো বাকি থাকে কেবল যে পাশ দিয়ে যায় সে। প্রত্যেকের জীবনে এমন পথ আছে, এত বার হাঁটা যে তার ধারের জিনিসগুলো নিছক দৃশ্য হয়ে গেছে: পথের পাশে একটা কবর, একসময় মানুষে ভরা একটা বাড়ি, শুনে পাশে সরিয়ে রাখা কোনো উপদেশ। ১৫:৭৭ সেখানে পড়ে থাকা জিনিসকে বলে মু'মিনদের জন্য নিদর্শন। পরীক্ষা হলো, শততম বার পাশ দিয়ে যাওয়ার সময়ও মু'মিন তা পড়ে কি না।"
          }
        ]
      }
    ]
  },
  "15:78": {
    "sections": [
      {
        "h": {
          "en": "Five Words Between Two Ruins",
          "bn": "দুই ধ্বংসের মাঝে পাঁচ শব্দ"
        },
        "p": [
          {
            "en": "Surah al-Hijr has just closed the story of Lut (AS). The cry seized his people at sunrise, their town was overturned, and 15:77 says that in this is a sign for the believers. Then, before the surah turns to al-Hijr itself, it gives another people two verses. This verse has five words: wa-in kana ashabu al-aykati la-zalimin, and the companions of the thicket were indeed wrongdoers. The next, 15:79, adds that Allah took retribution from them, and that the two lie on a clear road.",
            "bn": "সূরা হিজর সবে লূত (আঃ)-এর কাহিনি শেষ করেছে। সূর্যোদয়ের সময় প্রচণ্ড ধ্বনি তাঁর জাতিকে পাকড়াও করেছে, তাদের জনপদ উল্টে দেওয়া হয়েছে, আর ১৫:৭৭ বলছে, এতে মুমিনদের জন্য নিদর্শন আছে। এরপর হিজরের কথায় যাওয়ার আগে সূরাটি আরেক জাতিকে দুটি আয়াত দেয়। এ আয়াত পাঁচ শব্দের: ওয়া ইন কানা আসহাবুল আইকাতি লাযালিমীন, আর আইকাবাসীরা অবশ্যই যালিম ছিল। পরের আয়াত, ১৫:৭৯, যোগ করে যে আল্লাহ তাদের থেকে প্রতিশোধ নিয়েছেন, আর দুটিই রয়েছে স্পষ্ট পথের উপর।"
          },
          {
            "en": "The surah does not stop to tell their story. It names them by a place, calls them wrongdoers, and moves on. The fuller telling is in Surah ash-Shu'ara, from 26:176 to 26:190, where Shu'ayb (AS) is named and his words are given. This article stays with the five words of al-Hijr: the opening particles, the thicket, the shape of their wrong, and a question on which the pages read for this verse divide: were these people Madyan, or another nation?",
            "bn": "তাদের কাহিনি বলতে সূরাটি থামে না। একটি জায়গার নামে তাদের ডাকে, যালিম বলে, তারপর এগিয়ে যায়। পুরো বর্ণনা আছে সূরা শুআরায়, ২৬:১৭৬ থেকে ২৬:১৯০ পর্যন্ত। সেখানে শুআইব (আঃ)-এর নাম আছে, তাঁর কথাগুলোও আছে। এ লেখা হিজরের এই পাঁচ শব্দের মধ্যেই থাকবে: শুরুর অব্যয়, আইকা, তাদের যুলমের ধরন, আর একটি প্রশ্ন, যেখানে এ আয়াতের জন্য পড়া তাফসীরগুলো দুই ভাগ হয়ে যায়। এরা কি মাদইয়ানবাসী, নাকি আলাদা এক জাতি?"
          }
        ]
      },
      {
        "h": {
          "en": "Wa-in Kana, Read as Qad",
          "bn": "ওয়া ইন কানা, অর্থ কাদ"
        },
        "p": [
          {
            "en": "The verse opens with wa-in kana. In another sentence those words could begin a condition: and if the companions of the thicket were. The commentators do not read them that way here. At-Tabari restates the verse as wa-qad kana: the companions of the thicket were indeed wrongdoers. Al-Baghawi does the same in two words, writing wa-qad kana beside wa-in kana, and adds a note on the end of the verse: the lam prefixed to zalimin is for emphasis. Read so, the sentence states a fact and presses it home.",
            "bn": "আয়াতের শুরু ওয়া ইন কানা দিয়ে। অন্য কোনো বাক্যে এ শব্দগুলো শর্তের সূচনা হতে পারত: আর যদি আইকাবাসীরা হতো। এখানে তাফসীরকারেরা সেভাবে পড়েন না। তাবারী আয়াতটিকে নতুন করে বলেন ওয়া কাদ কানা দিয়ে, অর্থাৎ আইকাবাসীরা সত্যিই যালিম ছিল। বাগাভীও দুই শব্দে একই কাজ করেন। ওয়া ইন কানার পাশে লেখেন ওয়া কাদ কানা, আর আয়াতের শেষ নিয়ে একটি টীকা যোগ করেন: যালিমীন শব্দের আগের লাম জোর দেওয়ার জন্য। এভাবে পড়লে বাক্যটি একটি ঘটনা জানায়, আর জোর দিয়েই জানায়।"
          },
          {
            "en": "The same two commentators also narrow the word zalimin. At-Tabari explains it at once: they were disbelievers in Allah. Al-Baghawi writes la-kafirin, disbelievers, against la-zalimin. The Muyassar keeps the word and gives it an object: wrongdoers against themselves. It names the cause as their disbelief in Allah and in their noble messenger. On these readings the core of their wrong was what they refused to believe. Other commentators, as a later section shows, widen the word to take in what these people did to others.",
            "bn": "এই দুজন তাফসীরকার যালিমীন শব্দের অর্থও সংকীর্ণ করে আনেন। তাবারী সঙ্গে সঙ্গে ব্যাখ্যা করেন: তারা আল্লাহকে অস্বীকারকারী ছিল। বাগাভী লাযালিমীনের পাশে লেখেন লাকাফিরীন, অর্থাৎ কাফির। মুয়াসসার শব্দটি রেখে দেয়, তবে তার সঙ্গে জুড়ে দেয় কার উপর যুলম: নিজেদের উপর। কারণও বলে দেয়, আল্লাহ ও তাদের সম্মানিত রাসূলকে অস্বীকার করা। এ ব্যাখ্যাগুলো অনুযায়ী তাদের যুলমের মূল হলো যা তারা বিশ্বাস করতে রাজি হয়নি। অন্য তাফসীরকারেরা, পরের এক অংশে যেমন আসবে, শব্দটিকে আরও প্রশস্ত করেন। মানুষের সঙ্গে তারা যা করেছে, তাও এর মধ্যে আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Grove Thick With Dawm",
          "bn": "দাওম গাছে ঘন এক বন"
        },
        "p": [
          {
            "en": "Al-ayka, the commentators agree, is a mass of trees. At-Tabari defines it as trees intertwined and gathered together, and supports the sense with a line of the poet Umayya about doves weeping on the branches of the ayk. He then lists early glosses through his chains. Sa'id ibn Jubayr said the companions of al-ayka were the people of a ghayda, a thicket, and ad-Dahhak said the same. In a report from Ibn Jurayj, Ibn Abbas says al-ayka had dense growth and trees, and they lived in it. Ibn Kathir carries ad-Dahhak and Qatadah: intertwined trees.",
            "bn": "আইকা মানে গাছের ঘন সমাবেশ, এ ব্যাপারে তাফসীরকারেরা একমত। তাবারী সংজ্ঞা দেন: একে অপরের সঙ্গে জড়ানো, একত্র হয়ে থাকা গাছ। অর্থটির পক্ষে তিনি কবি উমাইয়ার একটি পঙ্‌ক্তি আনেন, যেখানে আইকের ডালে বসে ঘুঘুর কান্নার কথা আছে। এরপর নিজের সনদে আগের যুগের ব্যাখ্যাগুলো সাজান। সাঈদ ইবন জুবাইর বলেছেন, আইকাবাসী মানে এক গাইদা, অর্থাৎ ঝোপঝাড়ে ভরা বনের লোক। দাহহাকও একই কথা বলেছেন। ইবন জুরাইজের এক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, আইকায় ছিল ঘন ঝোপ আর গাছ, আর তারা সেখানেই থাকত। ইবন কাসীর দাহহাক ও কাতাদার কথা আনেন: জড়াজড়ি করা গাছ।"
          },
          {
            "en": "What grew there comes in small details. Qatadah, through at-Tabari, says most of their trees were the dawm, and al-Baghawi agrees, identifying the dawm as the muql; al-Qurtubi, who calls them people of thickets, meadows and fruiting trees, gives it as narrated. Khusayf, also through at-Tabari, says they ate fresh fruit in summer and dried fruit in winter. As-Sa'di draws out the meaning: Allah attached them to al-ayka, a garden of many trees, to recall His favour upon them, and they did not rise to it.",
            "bn": "সেখানে কী জন্মাত, ছোট ছোট কথায় তা আসে। তাবারীর সূত্রে কাতাদা বলেন, তাদের বেশির ভাগ গাছ ছিল দাওম। বাগাভীও তা-ই বলেন, আর জানান দাওম হলো মুকল। কুরতুবী তাদের বলেন ঝোপ, বাগান আর ফলবান গাছের অধিবাসী, আর দাওমের কথাটি আনেন বর্ণিত বিষয় হিসেবে। খুসাইফ, তিনিও তাবারীর সূত্রে, বলেন তারা গ্রীষ্মে খেত তাজা ফল আর শীতে শুকনো ফল। সা'দী এর তাৎপর্য বের করে আনেন। বহু গাছে ভরা বাগান আইকার সঙ্গে আল্লাহ তাদের নাম জুড়ে দিয়েছেন নিজের নিয়ামতের কথা মনে করিয়ে দিতে। আর তারা সে নিয়ামতের হক আদায় করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Against the Creator and Creation",
          "bn": "স্রষ্টার হকে, সৃষ্টির হকে"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the fullest list in a single line. Their wrong, he says, was their shirk with Allah, their cutting of the road, and their shortening of the measure and the scale. His abridged English renders the three as associating partners with Allah, banditry, and cheating in weights and measures. The first is a wrong against the Creator. The other two fall on people: on travellers along the road, and on buyers at the scale. Ibn Kathir does not rank them. He sets all three together under the single word the verse uses.",
            "bn": "সবচেয়ে পূর্ণ তালিকা দেন ইবন কাসীর, এক লাইনে। তাঁর মতে তাদের যুলম ছিল আল্লাহর সঙ্গে শিরক, রাস্তায় ডাকাতি, আর মাপ ও ওজনে কম দেওয়া। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীরেও এই তিনটিই আছে: আল্লাহর সঙ্গে শরীক করা, রাহাজানি, আর ওজন ও মাপে প্রতারণা। প্রথমটি স্রষ্টার হকে যুলম। বাকি দুটির শিকার মানুষ, পথের মুসাফির আর পাল্লার সামনে দাঁড়ানো ক্রেতা। ইবন কাসীর এদের মধ্যে কোনোটিকে আগে-পিছে করেন না। আয়াতের একটিমাত্র শব্দের নিচে তিনটিকেই একসঙ্গে রাখেন।"
          },
          {
            "en": "As-Sa'di explains why the word chosen is zulm. Their prophet Shu'ayb (AS) came to them, he writes, and called them to tawhid, and to giving up their wronging of people in measures and weights. They kept to their wrong, in the right of the Creator and in the right of creation, and for this Allah describes them here as wrongdoers. On his reading the one word covers both halves of the call they refused: what they owed their Lord, and what they owed the people they dealt with every day.",
            "bn": "শব্দটি কেন যুলম, সা'দী তার ব্যাখ্যা দেন। তিনি লেখেন, তাদের নবী শুআইব (আঃ) এসে তাদের তাওহীদের দিকে ডেকেছিলেন, আর ডেকেছিলেন মাপে ও ওজনে মানুষের উপর যুলম ছেড়ে দিতে। কিন্তু তারা যুলমের উপরেই অটল থাকল, স্রষ্টার হকেও, সৃষ্টির হকেও। এ কারণেই আল্লাহ এখানে তাদের যালিম বলেছেন। তাঁর পাঠ অনুযায়ী একটি শব্দই তাদের প্রত্যাখ্যাত দাওয়াতের দুই অংশকে ঢেকে নেয়। একদিকে রবের প্রতি তাদের দায়, অন্যদিকে রোজ যাদের সঙ্গে লেনদেন করত সেই মানুষদের প্রতি দায়।"
          },
          {
            "en": "The words of that call are given in Surah ash-Shu'ara. In 26:181 Shu'ayb (AS) tells them to give full measure and not to be among those who cause loss. 26:182 adds: weigh with the even balance. 26:183 widens it: do not deprive people of their things, and do not go about the earth spreading corruption. The object in that last command is broad, ashya'ahum, their things. On a plain reading the scale is one case of something larger, the quiet taking from other people of a part of what is theirs.",
            "bn": "সেই দাওয়াতের কথাগুলো আছে সূরা শুআরায়। ২৬:১৮১ আয়াতে শুআইব (আঃ) তাদের বলেন, মাপ পুরো দাও, আর যারা মানুষকে ক্ষতিগ্রস্ত করে তাদের দলে থেকো না। ২৬:১৮২ যোগ করে: সঠিক দাঁড়িপাল্লায় ওজন করো। ২৬:১৮৩ কথাটিকে আরও ছড়িয়ে দেয়: মানুষকে তাদের জিনিসপত্রে কম দিয়ো না, আর পৃথিবীতে ফাসাদ করে বেড়িয়ো না। শেষ নির্দেশের বিষয়টি অনেক প্রশস্ত, আশইয়াআহুম, তাদের জিনিসপত্র। সাদামাটা পাঠে পাল্লা তাই বড় একটা জিনিসের একটি উদাহরণমাত্র। সেটা হলো, অন্যের যা প্রাপ্য, তার একটা অংশ চুপিচুপি নিজের দিকে টেনে নেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Madyan, or a Nation Beside It",
          "bn": "মাদইয়ান, নাকি পাশের আরেক জাতি"
        },
        "p": [
          {
            "en": "The commentators read here agree on one thing: these were the people of Shu'ayb. Ibn Kathir, as-Sa'di, al-Baghawi, al-Qurtubi and the Muyassar say so, and at-Tabari reports it from Ibn Jurayj and ad-Dahhak. What the pages read for this verse do not agree on is whether the companions of the thicket are Madyan under another name. Qatadah, through at-Tabari, says they are not. Their messenger, as it reached us, was Shu'ayb, he says, sent to them and to the people of Madyan: sent to two nations, which were punished with two different punishments.",
            "bn": "এখানে পড়া তাফসীরকারেরা একটি বিষয়ে একমত: এরা শুআইবের জাতি। ইবন কাসীর, সা'দী, বাগাভী, কুরতুবী আর মুয়াসসার এ কথা বলেন, আর তাবারী তা বর্ণনা করেন ইবন জুরাইজ ও দাহহাক থেকে। এ আয়াতের জন্য পড়া তাফসীরগুলো যেখানে একমত নয়, তা হলো: আইকাবাসীরা কি অন্য নামে মাদইয়ানবাসীই? তাবারীর সূত্রে কাতাদা বলেন, না। তিনি বলেন, আমাদের কাছে যতটুকু পৌঁছেছে, তাদের রাসূল ছিলেন শুআইব। তাঁকে পাঠানো হয়েছিল তাদের কাছে এবং মাদইয়ানবাসীর কাছে, অর্থাৎ দুটি জাতির কাছে। আর দুই জাতিকে শাস্তি দেওয়া হয়েছিল দুই রকম শাস্তিতে।"
          },
          {
            "en": "He names the two. The people of Madyan were seized by the cry. The companions of the thicket, it was mentioned to us, were given over to heat for seven days, with no shade to shelter them. Then Allah sent a cloud. They gathered beneath it seeking relief, and He made it their punishment, sending fire that blazed over them and consumed them. That, says Qatadah, is the punishment of the day of the canopy, the words of 26:189. He gives it as a report that reached him, not as a saying of the Prophet ﷺ.",
            "bn": "দুটি শাস্তির কথা তিনি আলাদা করে বলেন। মাদইয়ানবাসীকে পাকড়াও করেছিল প্রচণ্ড ধ্বনি। আর আইকাবাসী, তাঁর ভাষায় আমাদের কাছে যেমন বলা হয়েছে, সাতটি দিন প্রচণ্ড গরমের কবলে ছিল, কোনো ছায়া তাদের আড়াল করেনি। তারপর আল্লাহ এক মেঘ পাঠালেন। একটু আরামের খোঁজে তারা তার নিচে জড়ো হলো, আর আল্লাহ সেটাকেই তাদের শাস্তি বানালেন। আগুন পাঠালেন, যা দাউদাউ করে জ্বলে তাদের গ্রাস করল। কাতাদা বলেন, এটাই মেঘাচ্ছন্ন দিনের শাস্তি, ২৬:১৮৯ আয়াতের কথা। তিনি এটি এনেছেন তাঁর কাছে পৌঁছানো এক বর্ণনা হিসেবে, নবী ﷺ-এর বাণী হিসেবে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an sets out both positions without naming their holders. Some commentators say there was a dense forest near Madyan, so that Aikah is a title of the people of Madyan. Others say the two were different peoples, and that Shu'ayb (AS) was sent to one after the other had been destroyed. The abridged Ibn Kathir, without arguing the point, gathers under this one people the cry, the earthquake and the torment of the day of the shadow. The Muyassar, on 15:79, names the quake and the day of the canopy together as their retribution.",
            "bn": "মাআরিফুল কুরআন দুই মতই তুলে ধরে, তবে কারা কোন মতের, নাম বলে না। কিছু তাফসীরকার বলেন, মাদইয়ানের কাছে ছিল এক ঘন বন, তাই আইকা আসলে মাদইয়ানবাসীরই একটি উপাধি। অন্যরা বলেন, এরা দুই আলাদা জাতি, আর একটি ধ্বংস হওয়ার পর শুআইব (আঃ)-কে পাঠানো হয়েছিল অন্যটির কাছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর বিষয়টি নিয়ে কোনো যুক্তি না দিয়েই এই এক জাতির উপর তিনটি শাস্তি জড়ো করে: প্রচণ্ড ধ্বনি, ভূমিকম্প আর ছায়ার দিনের শাস্তি। মুয়াসসার ১৫:৭৯ আয়াতের আলোচনায় তাদের উপর প্রতিশোধ হিসেবে ভূমিকম্প আর মেঘাচ্ছন্ন দিনের শাস্তি, দুটির কথাই একসঙ্গে বলে।"
          },
          {
            "en": "The Qur'an's wording sits alongside the question without closing it. Madyan is introduced in 7:85, 11:84 and 29:36 with akhahum shu'ayba, their brother Shu'ayb, while 26:177 says only, when Shu'ayb said to them. The article on 26:178 sets out what Ibn Kathir makes of that difference there. No page read for this verse raises it. The sides are recorded here as these sources give them, and this article takes neither. Both agree that Shu'ayb (AS) was sent to the companions of the thicket, and that they were wrongdoers.",
            "bn": "কুরআনের শব্দচয়ন প্রশ্নটির পাশে থাকে, তবে তার মীমাংসা করে না। ৭:৮৫, ১১:৮৪ ও ২৯:৩৬ আয়াতে মাদইয়ানের কথা এসেছে আখাহুম শুআইবা, তাদের ভাই শুআইব, এই শব্দে। আর ২৬:১৭৭ বলে শুধু: যখন শুআইব তাদের বললেন। এ পার্থক্য থেকে ইবন কাসীর সেখানে কী বুঝেছেন, ২৬:১৭৮ আয়াতের লেখায় তা আছে। এ আয়াতের জন্য পড়া কোনো তাফসীর বিষয়টি তোলেনি। দুই মতই এখানে রাখা হলো এই সূত্রগুলো যেভাবে দেয় সেভাবে, আর এ লেখা কোনো পক্ষ নেয় না। দুই পক্ষই একমত যে শুআইব (আঃ)-কে আইকাবাসীর কাছে পাঠানো হয়েছিল, আর তারা যালিম ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ruins on a Plain Road",
          "bn": "স্পষ্ট পথের ধারে দুই ধ্বংসাবশেষ"
        },
        "p": [
          {
            "en": "15:79 completes the pair: fa-ntaqamna minhum, so We took retribution from them, wa-innahuma la-bi-imamin mubin, and the two are on a clear road. Al-Qurtubi reads the two as the city of Lut's people and the place of the companions of the thicket, on a road clear in itself, from which passers-by take a lesson. The Muyassar agrees: their dwellings lie on a plain road that travellers use, and they take heed. The abridged Ibn Kathir reports Ibn Abbas, Mujahid and ad-Dahhak: a visible route.",
            "bn": "১৫:৭৯ জোড়াটি পূর্ণ করে: ফানতাকামনা মিনহুম, অতঃপর আমি তাদের থেকে প্রতিশোধ নিলাম, ওয়া ইন্নাহুমা লাবিইমামিম মুবীন, আর দুটিই স্পষ্ট পথের উপর। কুরতুবীর মতে দুটি মানে লূতের জাতির শহর আর আইকাবাসীর এলাকা। দুটিই এমন পথের ধারে, যা নিজেই স্পষ্ট, আর পথচারী সেখান থেকে শিক্ষা নেয়। মুয়াসসারও একমত: তাদের বসতি এমন স্পষ্ট পথের উপর, যে পথে মুসাফিররা চলে আর শিক্ষা নেয়। ইবন কাসীরের সংক্ষিপ্ত তাফসীর ইবন আব্বাস (রাঃ), মুজাহিদ ও দাহহাকের কথা আনে: চোখে পড়ার মতো পথ।"
          },
          {
            "en": "Ibn Kathir also says why the two are paired. The companions of the thicket lived near the people of Lut, though later, and knew of them. He points to 11:89, where Shu'ayb (AS) warns his people that the people of Lut are not far from you. In 15:76 the surah said Lut's towns lie on a road still in use, a verse read in the article on 15:74. Here a second ruin is set beside such a road. The pages give no more geography than this, and none is added.",
            "bn": "দুটিকে কেন একসঙ্গে আনা হলো, ইবন কাসীর তাও বলেন। আইকাবাসীরা লূতের জাতির কাছাকাছি থাকত, তবে পরের যুগে, আর তাদের কথা জানত। তিনি ১১:৮৯ আয়াতের দিকে ইঙ্গিত করেন, যেখানে শুআইব (আঃ) তাঁর জাতিকে সতর্ক করেন: লূতের জাতি তোমাদের থেকে দূরে নয়। ১৫:৭৬ আয়াতে সূরাটি বলেছে, লূতের জনপদ এখনো চালু এক পথের ধারে। সে আয়াত পড়া হয়েছে ১৫:৭৪ আয়াতের লেখায়। এখানে দ্বিতীয় এক ধ্বংসাবশেষকে রাখা হলো তেমনই এক পথের পাশে। তাফসীরগুলো এর বেশি ভূগোল দেয় না, এখানেও যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Past People, Named Only",
          "bn": "অতীতের জাতি, শুধু নামটুকু"
        },
        "p": [
          {
            "en": "No tafsir consulted for this verse attaches a sound hadith to it, and none is offered here; the account of the heat and the cloud is Qatadah's report, and is presented as his. Then the limit, plainly stated. The verse describes a people of the past, as the Qur'an describes them, and what Allah did to them. It licenses nothing against any living person or community, including anyone living today in a land a reader might connect with Madyan or the thicket.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি, এখানেও কোনো হাদীস আনা হলো না। গরম আর মেঘের ঘটনাটি কাতাদার বর্ণনা, আর সেভাবেই রাখা হয়েছে। এবার সীমাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের এক জাতির কথা বলে, কুরআন তাদের যেভাবে বর্ণনা করেছে সেভাবে, আর আল্লাহ তাদের সঙ্গে যা করেছেন তা জানায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ যারা এমন কোনো দেশে থাকে, যাকে কেউ মাদইয়ান বা আইকার সঙ্গে মেলাতে পারে, তাদের বিরুদ্ধেও নয়।"
          },
          {
            "en": "Nor does it make any reader a judge of whose dealings turn them into wrongdoers of this kind. The verse names the companions of the thicket. It does not hand anyone a word to throw at a trader, a neighbour or a rival community. As-Sa'di's reading, that their wrong ran against the Creator and against creation at once, works as a mirror rather than a verdict. What follows turns it on the reader, and it is reflection, not something the commentators themselves said.",
            "bn": "কার লেনদেন তাকে এ ধরনের যালিম বানিয়ে দেয়, সে বিচারের ভারও এ আয়াত কোনো পাঠককে দেয় না। আয়াতটি নাম নিয়েছে আইকাবাসীর। কোনো ব্যবসায়ী, প্রতিবেশী বা প্রতিপক্ষ সম্প্রদায়ের দিকে ছুড়ে মারার মতো কোনো শব্দ সে কারও হাতে তুলে দেয় না। সা'দীর পাঠ, তাদের যুলম একসঙ্গে স্রষ্টার হকে আর সৃষ্টির হকে, রায় হিসেবে নয়, আয়না হিসেবে কাজ করে। এর পরের কথাগুলো সেই আয়না পাঠকের দিকে ঘুরিয়ে দেয়। এগুলো চিন্তার কথা, তাফসীরকারেরা নিজেরা বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Full Measure Where No One Checks",
          "bn": "কেউ না দেখলেও পুরো মাপ"
        },
        "p": [
          {
            "en": "Begin with what they were given. As-Sa'di says the thicket is in their name to recall a favour: dense trees, fresh fruit in summer and dried fruit in winter, as Khusayf described it. The verse that names them by their blessing calls them wrongdoers in the same breath. Plenty did not protect them; it was the thing they were asked to be grateful for. A reader can ask what his own grove is, the income, the skill, the household or the health, and whether the way he uses it looks like thanks.",
            "bn": "শুরু করা যাক তাদের যা দেওয়া হয়েছিল তা দিয়ে। সা'দী বলেন, নিয়ামতের কথা মনে করিয়ে দিতেই আইকা তাদের নামে জুড়ে আছে। ঘন গাছ, গ্রীষ্মে তাজা ফল আর শীতে শুকনো ফল, খুসাইফ যেমন বলেছেন। যে আয়াত নিয়ামতের নামে তাদের ডাকে, সে আয়াতই একই নিঃশ্বাসে তাদের যালিম বলে। প্রাচুর্য তাদের রক্ষা করেনি। প্রাচুর্য ছিল সেই জিনিস, যার জন্য তাদের কাছে শুকরিয়া চাওয়া হয়েছিল। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, আমার আইকা কোনটা? আয়, দক্ষতা, পরিবার, নাকি সুস্থতা? আর যেভাবে তা ব্যবহার করি, তাতে কি শুকরিয়ার ছাপ আছে?"
          },
          {
            "en": "Then the scale. Few readers sell grain by weight, but almost everyone holds a measure that others cannot check. An employee holds the hours he is paid for. A tradesman holds the quality of the part he fits. A writer holds the credit owed to the person whose idea he used. A reviewer holds the honesty of the score. The command in 26:183 is not to deprive people of their things, and none of these is too small to count. The short measure is rarely dramatic. It is a little, kept back, many times.",
            "bn": "তারপর পাল্লা। খুব কম পাঠকই ওজন করে শস্য বেচেন। কিন্তু প্রায় সবার হাতেই এমন কোনো মাপ আছে, যা অন্যরা যাচাই করতে পারে না। কর্মচারীর হাতে সেই ঘণ্টাগুলো, যার বেতন তিনি পান। মিস্ত্রির হাতে যে যন্ত্রাংশ তিনি লাগান, তার মান। লেখকের হাতে সেই মানুষের কৃতিত্ব, যার ভাবনা তিনি কাজে লাগিয়েছেন। মূল্যায়নকারীর হাতে নম্বরের সততা। ২৬:১৮৩ আয়াতের নির্দেশ, মানুষকে তাদের জিনিসপত্রে কম দিয়ো না। এর কোনোটিই গোনার বাইরে থাকার মতো ছোট নয়। কম মাপ সাধারণত চোখে পড়ার মতো কিছু নয়। অল্প একটু করে রেখে দেওয়া, বারবার।"
          },
          {
            "en": "Last, the two rooms. Ibn Kathir set shirk, banditry and short measure under one word, and as-Sa'di joined the right of the Creator to the right of creation. A believer can keep the first room clean, praying and fasting, while the second goes untended: a debt delayed, a wage shaved, a promise treated as open to bargaining. The verse does not allow that separation. Its five words ask the reader to check his own scale before anyone else's, and to give full measure where no one is watching it.",
            "bn": "শেষে দুই ঘরের কথা। ইবন কাসীর শিরক, ডাকাতি আর কম মাপকে এক শব্দের নিচে রেখেছেন, আর সা'দী স্রষ্টার হকের সঙ্গে সৃষ্টির হক জুড়ে দিয়েছেন। একজন মুমিন প্রথম ঘরটি পরিষ্কার রাখতে পারেন, নামায পড়েন, রোযা রাখেন। অথচ দ্বিতীয় ঘরে কেউ হাত দেয় না। ঋণ শোধে দেরি, মজুরি থেকে একটু কেটে রাখা, দেওয়া কথাকে দরকষাকষির বিষয় বানানো। আয়াতটি এই ভাগাভাগি মেনে নেয় না। এর পাঁচটি শব্দ পাঠককে বলে, অন্যের আগে নিজের পাল্লা যাচাই করুন। আর যেখানে কেউ পাল্লার দিকে তাকিয়ে নেই, সেখানেও পুরো মাপ দিন।"
          }
        ]
      }
    ]
  },
  "15:80": {
    "sections": [
      {
        "h": {
          "en": "Third in a Short Line",
          "bn": "ছোট সারির তৃতীয় জন"
        },
        "p": [
          {
            "en": "Surah al-Hijr moves quickly through the peoples who were ruined. The guests of Ibrahim (AS) become the messengers who reach Lut (AS), and his people's end closes at 15:77 with a sign for the believers. Two verses then dispose of the companions of the thicket, who were wrongdoers and from whom retribution was taken. The third account opens here: wa-laqad kadhdhaba ashabu al-hijri al-mursalin, and the companions of al-Hijr certainly denied the messengers. It is five words long.",
            "bn": "সূরা হিজর ধ্বংসপ্রাপ্ত জাতিগুলোর কথা দ্রুত বলে যায়। ইবরাহীম (আঃ)-এর মেহমানরাই লূত (আঃ)-এর কাছে পৌঁছানো ফেরেশতা হয়ে ওঠেন, আর তাঁর কওমের পরিণতির কথা শেষ হয় ১৫:৭৭ আয়াতে, মুমিনদের জন্য নিদর্শনের কথা বলে। এরপর মাত্র দুই আয়াতে আসে আয়কাবাসীদের কথা: তারা ছিল জালিম, আর তাদের থেকে প্রতিশোধ নেওয়া হয়েছিল। তৃতীয় কাহিনির শুরু এখানে: ওয়া লাকাদ কাযযাবা আসহাবুল হিজরিল মুরসালীন, আর হিজরের অধিবাসীরাও রাসূলদের অস্বীকার করেছিল। আয়াতটি মাত্র পাঁচ শব্দের।"
          },
          {
            "en": "It is also the only verse in the surah in which the word al-hijr appears, the word the surah carries as its name. The verses after it, 15:81 to 15:84, go on to the signs Thamud were given, the houses they carved from the mountains, the cry that took them at morning and the earnings that did not help them. Those belong to their own pages. This article stays with the five words: who these people were, why the object is plural, and what that plural asks of a reader.",
            "bn": "গোটা সূরায় আল-হিজর শব্দটি আছে শুধু এই আয়াতেই, অথচ সূরার নামই এই শব্দে। এর পরের আয়াতগুলো, ১৫:৮১ থেকে ১৫:৮৪, বলে সামূদকে দেওয়া নিদর্শনের কথা, পাহাড় কেটে বানানো ঘরের কথা, ভোরবেলা তাদের পাকড়াও করা বিকট শব্দের কথা, আর তাদের উপার্জন যে কোনো কাজে আসেনি, সে কথা। সেগুলোর আলোচনা নিজ নিজ পাতায় হবে। এই লেখা থাকবে পাঁচটি শব্দের ভেতরেই। এরা কারা ছিল, কর্মটি কেন বহুবচনে, আর সেই বহুবচন পাঠকের কাছে কী দাবি করে, এখানে সে প্রশ্নগুলোই দেখা হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named for Where They Lived",
          "bn": "বসতির নামে যাদের পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari reads ashab, companions, as dwellers. The people who lived in al-Hijr are called its companions, he says, because they lived there and stayed there, just as 7:44 has the companions of the Garden call out to the companions of the Fire, naming each group by the place it inhabits. His gloss on the place itself is short: al-Hijr is the city of Thamud. He adds, through his chain, that Qatadah explained ashab al-hijr as the companions of the valley.",
            "bn": "তাবারী আসহাব শব্দটিকে পড়েন বাসিন্দা অর্থে। তিনি বলেন, যারা হিজরে থাকত, তাদের হিজরের আসহাব বলা হয়েছে, কারণ তারা সেখানে বসবাস করত, সেখানেই থিতু ছিল। ৭:৪৪ আয়াতেও জান্নাতবাসীরা জাহান্নামবাসীদের ডাকে, আর দুই দলকেই চেনানো হয় তারা যেখানে থাকে সেই জায়গার নামে। জায়গাটা নিয়ে তাঁর ব্যাখ্যা ছোট: হিজর হলো সামূদের নগরী। নিজের সনদে তিনি আরও আনেন যে কাতাদা আসহাবুল হিজরের অর্থ করেছেন উপত্যকার অধিবাসী।"
          },
          {
            "en": "Al-Qurtubi first sets out how many things the Arabic word hijr can name. It is the Hijr of the Ka'bah. It means forbidden, as in hijran mahjura in 25:22. It means the intellect, as in li-dhi hijr in 89:5. It can name the fold of a shirt, and a mare. And it names the dwellings of Thamud, which, he says, is what is meant here: the city, as al-Azhari put it. The word the surah takes as its title is, in this verse, simply an address.",
            "bn": "কুরতুবী প্রথমে দেখান, আরবি হিজর শব্দ কত কিছুর নাম হতে পারে। কাবার হিজর। নিষিদ্ধ অর্থে, যেমন ২৫:২২ আয়াতে হিজরান মাহজূরা। বুদ্ধি অর্থে, যেমন ৮৯:৫ আয়াতে লিযী হিজর। জামার ভাঁজ, এমনকি ঘোটকীর নামও হিজর। আর হিজর হলো সামূদের বসতি। কুরতুবী বলেন, এখানে সেটাই উদ্দেশ্য, অর্থাৎ নগরী, আযহারীর ভাষায়। যে শব্দ সূরার নাম, এই আয়াতে তা নিছক একটি ঠিকানা।"
          },
          {
            "en": "Where that address lay, the commentators give in broad strokes. Al-Qurtubi reports Qatadah that it is between Makkah and Tabuk, the valley in which Thamud lived, and at-Tabari that it is land between the Hijaz and Sham. Al-Baghawi puts it between Madinah and Sham, and as-Sa'di calls it the well-known al-Hijr in the land of the Hijaz. The Prophet's ﷺ passing through it on the way to Tabuk, and what he told his companions there, has been read at 11:67 and is not repeated here.",
            "bn": "ঠিকানাটা কোথায়, তাফসীরকারেরা তা বলেন মোটা দাগে। কুরতুবী কাতাদার সূত্রে বলেন, জায়গাটা মক্কা আর তাবুকের মাঝে, সেই উপত্যকা যেখানে সামূদ থাকত। তাবারীর সূত্রে বলেন, হিজায আর শামের মধ্যবর্তী ভূমি। বাগাভী বলেন মদীনা আর শামের মাঝে, আর সা'দী বলেন হিজায অঞ্চলের সুপরিচিত হিজর। তাবুকের পথে নবী ﷺ এই জায়গা পেরিয়ে গিয়েছিলেন, আর সাহাবীদের তখন কী বলেছিলেন, তা ১১:৬৭ আয়াতের আলোচনায় পড়া হয়েছে। এখানে আর তার পুনরাবৃত্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, a Plural Object",
          "bn": "একজন মানুষ, বহুবচনের কর্ম"
        },
        "p": [
          {
            "en": "Who was denied? On this the commentators agree, and they name one man. Ibn Kathir: Thamud, who denied Salih, their prophet. The Muyassar: the dwellers of the valley of al-Hijr denied Salih (AS), and they are Thamud. As-Sa'di: the people of Salih, who denied Salih. Al-Baghawi is shortest of all. On the word al-mursalin he writes only that Salih alone was meant. Yet the word the verse uses is plural. It does not say the messenger. It says the messengers.",
            "bn": "কাকে অস্বীকার করা হয়েছিল? এ প্রশ্নে তাফসীরকারেরা একমত, আর তাঁরা একজনেরই নাম বলেন। ইবন কাসীর বলেন, সামূদ, যারা তাদের নবী সালিহ (আঃ)-কে অস্বীকার করেছিল। মুয়াসসার বলে, হিজর উপত্যকার বাসিন্দারা সালিহ (আঃ)-কে অস্বীকার করেছিল, আর তারাই সামূদ। সা'দী বলেন, সালিহ (আঃ)-এর কওম, যারা তাঁকে অস্বীকার করেছিল। বাগাভী সবচেয়ে সংক্ষিপ্ত। আল-মুরসালীন শব্দের উপর তিনি শুধু লেখেন, এখানে উদ্দেশ্য একা সালিহ (আঃ)। অথচ আয়াতের শব্দটি বহুবচন। বলা হয়নি রাসূলকে, বলা হয়েছে রাসূলদের।"
          },
          {
            "en": "This is no stray idiom. Surah ash-Shu'ara opens five of its accounts with the same object. 26:105 says the people of Nuh denied the messengers; 26:123 says it of Aad, 26:141 of Thamud, 26:160 of the people of Lut, and 26:176 of the companions of the thicket. In each, one messenger is then named as the one who spoke to them, and each says the same line; in the Thamud account 26:142 and 26:143 have Salih (AS) say: I am to you a trustworthy messenger. One messenger speaks, and the charge is written in the plural.",
            "bn": "এটা কোনো বিচ্ছিন্ন বাকরীতি নয়। সূরা শুআরার পাঁচটি কাহিনি একই কর্ম দিয়ে শুরু হয়। ২৬:১০৫ বলে, নূহের কওম রাসূলদের অস্বীকার করেছিল। একই কথা ২৬:১২৩ বলে আদের বেলায়, ২৬:১৪১ সামূদের বেলায়, ২৬:১৬০ লূতের কওমের বেলায়, আর ২৬:১৭৬ আয়কাবাসীদের বেলায়। প্রতিটিতে এরপর একজন রাসূলের নাম আসে, যিনি তাদের সঙ্গে কথা বলেছিলেন, আর প্রত্যেকে একই বাক্য বলেন। সামূদের কাহিনিতে ২৬:১৪২ ও ২৬:১৪৩ আয়াতে সালিহ (আঃ) বলেন: আমি তোমাদের জন্য বিশ্বস্ত রাসূল। কথা বলেন একজন রাসূল, অথচ অভিযোগ লেখা হয় বহুবচনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why One Denial Reaches All",
          "bn": "এক অস্বীকারে সবার অস্বীকার"
        },
        "p": [
          {
            "en": "Ibn Kathir answers in one sentence. Whoever denies a messenger has denied all the messengers, and for that reason the denial of the messengers is said of them without qualification. His abridged English commentary, which takes 15:80 to 15:84 together, says the same of this verse: whoever denies even one messenger has disbelieved in all of them, and so they are described as rejecting the messengers. The plural, on this reading, is not a count of heads. It is a statement of what the denial amounted to.",
            "bn": "ইবন কাসীর জবাব দেন এক বাক্যে। যে একজন রাসূলকে অস্বীকার করে, সে সব রাসূলকেই অস্বীকার করে। এ কারণেই তাদের সম্পর্কে কোনো শর্ত ছাড়া বলা হয়েছে, তারা রাসূলদের অস্বীকার করেছিল। তাঁর সংক্ষিপ্ত ইংরেজি তাফসীর ১৫:৮০ থেকে ১৫:৮৪ একসঙ্গে আলোচনা করে, আর এই আয়াত সম্পর্কে একই কথা বলে: কেউ যদি একজন রাসূলকেও অস্বীকার করে, সে সব রাসূলকেই অস্বীকার করল, তাই তাদের বলা হয়েছে রাসূলদের প্রত্যাখ্যানকারী। এই পাঠে বহুবচন মাথা গোনা নয়। অস্বীকারটা আসলে কী ছিল, বহুবচন তারই ঘোষণা।"
          },
          {
            "en": "The Muyassar and al-Qurtubi give the reason. In denying Salih, says the Muyassar, Thamud became deniers of every messenger, because whoever denies one prophet denies the prophets all, since they are upon one religion. Al-Qurtubi puts it almost word for word, and then adds a qualifier that matters: they are upon one religion in the usul, the foundations, and so it is not permitted to separate between them. The unity he claims is in the roots of the call, and he states it as a rule.",
            "bn": "কারণটা বলে দেয় মুয়াসসার আর কুরতুবী। মুয়াসসার বলে, সালিহ (আঃ)-কে অস্বীকার করে সামূদ সব রাসূলের অস্বীকারকারী হয়ে গেল। কারণ যে একজন নবীকে অস্বীকার করে, সে সব নবীকেই অস্বীকার করে, কেননা তাঁরা সবাই এক দ্বীনের উপর। কুরতুবী প্রায় হুবহু একই কথা বলেন, তারপর একটি গুরুত্বপূর্ণ শর্ত জুড়ে দেন: তাঁরা এক দ্বীনের উপর উসূলে, অর্থাৎ মূল বিষয়গুলোতে। তাই তাঁদের মধ্যে পার্থক্য করা জায়েয নয়। তিনি যে ঐক্যের দাবি করেন, তা দাওয়াতের শিকড়ে, আর কথাটা তিনি বলেন নিয়ম হিসেবে।"
          },
          {
            "en": "As-Sa'di goes one step further, and his step is the one this article keeps returning to. Whoever denies one messenger has denied the rest, he writes, because their call is in agreement; and the denial some of them met was not aimed at his person but at the truth he came with, a truth all the messengers shared in bringing. Thamud did not simply dislike Salih (AS). What they turned away from was what he carried, and what he carried was not his alone.",
            "bn": "সা'দী আরও এক ধাপ এগিয়ে যান, আর এই লেখা বারবার সেই ধাপেই ফিরে আসবে। তিনি লেখেন, যে একজন রাসূলকে অস্বীকার করে, সে বাকি সবাইকে অস্বীকার করে, কারণ তাঁদের সবার দাওয়াত এক। তিনি আরও বলেন, তাঁদের কাউকে যে অস্বীকার করা হয়েছে, তা তাঁর ব্যক্তিসত্তার কারণে নয়, বরং তিনি যে সত্য নিয়ে এসেছিলেন তার কারণে, আর সেই সত্য সব রাসূলই নিয়ে এসেছিলেন। সামূদ শুধু সালিহ (আঃ)-কে অপছন্দ করেনি। তারা ফিরিয়ে দিয়েছিল তাঁর বয়ে আনা বার্তাকে, আর সেই বার্তা একা তাঁর ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Second Reading, Kept",
          "bn": "পাশে রাখা দ্বিতীয় পাঠ"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at that explanation. Directly after it he records another, introduced with wa-qila, and it is said: they denied Salih, and those who followed him, and those of the prophets who came before him as well. He closes the point with wa-llahu a'lam, and Allah knows best. On this reading the plural does not rest only on what a denial implies. It rests on whom the denial actually reached: the messenger of their own day, those who followed him, and the prophets before him.",
            "bn": "কুরতুবী ওই ব্যাখ্যায় থেমে যান না। ঠিক তার পরেই তিনি আরেকটি মত আনেন, ওয়া কীলা, অর্থাৎ বলা হয়: তারা সালিহ (আঃ)-কে অস্বীকার করেছিল, তাঁর অনুসারীদেরও, আর তাঁর আগে আসা নবীদেরও। কথাটা তিনি শেষ করেন ওয়াল্লাহু আলাম বলে, আল্লাহই ভালো জানেন। এই পাঠে বহুবচনের ভিত্তি শুধু অস্বীকারের তাৎপর্য নয়। ভিত্তি হলো অস্বীকারটা আসলে কাদের উপর গিয়ে পড়েছিল: তাদের নিজেদের সময়ের রাসূল, তাঁর অনুসারীরা, আর তাঁর আগের নবীরা।"
          },
          {
            "en": "Set beside each other, the two explanations reach the plural by different roads. Ibn Kathir, the Muyassar, as-Sa'di and al-Qurtubi's first statement explain it by what rejecting one messenger means; the reading al-Qurtubi reports with it is said counts more than one rejected. Al-Baghawi says only that Salih alone was meant, and gives no reason. Al-Qurtubi places the first reading in his own voice and the second as a report, and ends with Allah knows best. This article records both and does not choose between them.",
            "bn": "দুটি ব্যাখ্যা পাশাপাশি রাখলে দেখা যায়, দুটিই বহুবচনে পৌঁছায় ভিন্ন পথে। ইবন কাসীর, মুয়াসসার, সা'দী আর কুরতুবীর প্রথম বক্তব্য একে ব্যাখ্যা করে একজন রাসূলকে প্রত্যাখ্যান করার তাৎপর্য দিয়ে। কুরতুবী 'বলা হয়' দিয়ে যে পাঠ আনেন, তা একাধিক প্রত্যাখ্যাত জনকে গোনে। বাগাভী শুধু বলেন, উদ্দেশ্য একা সালিহ (আঃ), কোনো কারণ দেখান না। কুরতুবী প্রথম পাঠটি বলেন নিজের কথায়, দ্বিতীয়টি বর্ণনা হিসেবে, আর শেষ করেন আল্লাহই ভালো জানেন বলে। এই লেখা দুটোই তুলে রাখে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rulings Drawn at the Valley",
          "bn": "উপত্যকা ঘিরে ফিকহের মাসআলা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's page on this verse is mostly law. He counts eight issues that scholars derived from it, some of them disputed among the jurists, and all of them rest on the narrations from the march past al-Hijr already given at 11:67. The first is that entering such places is disliked, and some scholars read entering the graveyards of disbelievers in the same way. Whoever does enter, he says, should do so as the Prophet ﷺ guided: taking the lesson, in fear, and hurrying through.",
            "bn": "এই আয়াতে কুরতুবীর আলোচনার বেশির ভাগই ফিকহ। আলেমরা এ আয়াত থেকে আটটি মাসআলা বের করেছেন, তিনি সেগুলো গুনে দেখান। কয়েকটিতে ফকীহদের মধ্যে মতভেদ আছে। সবগুলোর ভিত্তি হিজর পার হওয়ার সময়কার সেই বর্ণনাগুলো, যা ১১:৬৭ আয়াতের আলোচনায় এসেছে। প্রথম মাসআলা: এমন জায়গায় প্রবেশ করা মাকরূহ। কোনো কোনো আলেম কাফিরদের কবরস্থানে প্রবেশকেও একই রকম ধরেছেন। কুরতুবী বলেন, কেউ প্রবেশ করলে যেন নবী ﷺ-এর দেখানো পথে করে: শিক্ষা নিয়ে, ভয় নিয়ে, আর দ্রুত পার হয়ে।"
          },
          {
            "en": "On prayer in that valley the disagreement is open, and al-Qurtubi keeps it so. Some scholars, he reports, barred prayer there as an abode of displeasure, and he quotes Ibn al-Arabi that the spot became an exception to the narration that the earth was made a place of prayer and of purification: no tayammum with its dust, no wudu from its water, no prayer on it. Al-Qurtubi then gives his own view: the correct position, in sha' Allah, is that prayer in every pure place is permissible and valid.",
            "bn": "ওই উপত্যকায় নামাজ পড়া নিয়ে মতভেদ স্পষ্ট, আর কুরতুবী তা স্পষ্টই রাখেন। তিনি জানান, কিছু আলেম সেখানে নামাজ নিষেধ করেছেন, কারণ জায়গাটা আল্লাহর অসন্তুষ্টির আবাস। এরপর তিনি ইবনুল আরাবীর বক্তব্য আনেন: পুরো জমিনকে নামাজের জায়গা ও পবিত্রকারী করা হয়েছে, এই বর্ণনা থেকে এ জায়গাটা ব্যতিক্রম। তাই এর মাটিতে তায়াম্মুম নেই, এর পানিতে ওযু নেই, এর উপর নামাজ নেই। এরপর কুরতুবী নিজের মত দেন: সঠিক কথা, ইনশাআল্লাহ, এই যে প্রতিটি পবিত্র জায়গায় নামাজ জায়েয ও শুদ্ধ।"
          },
          {
            "en": "He supports it by quoting the hafiz Abu Umar, whose chosen view is that the valley and every other spot on earth may be prayed on unless there is certain impurity there. The narration both sides turn on is recorded by al-Bukhari at 335, from Jabir ibn Abdullah (RA); it is general and not attached to this verse. Beyond the Tabuk narrations already read, no hadith in the commentaries consulted for this verse bears on its wording, and one further report at-Tabari carries is left out unconfirmed.",
            "bn": "নিজের মতের পক্ষে তিনি হাফিয আবু উমারের বক্তব্য আনেন। তাঁর গৃহীত মত হলো, ওই উপত্যকা আর জমিনের অন্য যেকোনো জায়গায় নামাজ পড়া যায়, যদি সেখানে নিশ্চিত নাপাকি না থাকে। দুই পক্ষই যে বর্ণনার উপর দাঁড়িয়ে, তা বুখারী ৩৩৫ নম্বরে জাবির ইবন আবদুল্লাহ (রাঃ) থেকে এনেছেন। বর্ণনাটি সাধারণ, এই আয়াতের সঙ্গে যুক্ত নয়। তাবুকের যে বর্ণনাগুলো আগেই পড়া হয়েছে, সেগুলো ছাড়া এই আয়াতের জন্য আনা তাফসীরগুলোতে এর শব্দের সঙ্গে সম্পর্কিত আর কোনো হাদিস নেই। তাবারীর আনা আরও একটি বর্ণনা যাচাই করা যায়নি বলে বাদ রাখা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Charge to Pass On",
          "bn": "অন্যের ঘাড়ে চাপানোর রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a people of the past, named by the Qur'an, who denied the messenger sent to them. It licenses nothing against any living person or community, including those who live today in the lands the commentators name. The weight of its plural, that denying one messenger is denying all, is the Qur'an's judgement on Thamud, delivered by revelation. No reader is given the authority to pronounce it on a neighbour, a rival, or a people.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে: অতীতের এক জাতি, কুরআন যাদের নাম বলেছে, যারা তাদের কাছে পাঠানো রাসূলকে অস্বীকার করেছিল। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। তাফসীরকারেরা যে অঞ্চলের নাম বলেছেন, আজ সেখানে যারা থাকে, তাদের বিরুদ্ধেও নয়। বহুবচনের ভার, অর্থাৎ একজন রাসূলকে অস্বীকার করা মানে সবাইকে অস্বীকার করা, সামূদের ব্যাপারে কুরআনের রায়। এ রায় এসেছে ওহির মাধ্যমে। প্রতিবেশী, প্রতিদ্বন্দ্বী বা কোনো জাতির উপর এই রায় ঘোষণার অধিকার কোনো পাঠককে দেওয়া হয়নি।"
          },
          {
            "en": "The principle, though, is meant to be held by the believer about himself. 4:150 and 4:151 name those who say we believe in some and disbelieve in others, wanting a way in between, and call them the disbelievers in truth. 2:285 gives the believers' own words: we make no distinction between any of His messengers. Those verses set the test for the reader's creed, not for anyone else's. What follows is therefore turned inward, and it is reflection, not something the commentators themselves said.",
            "bn": "তবে নীতিটা মুমিনের নিজের জন্য, নিজের উপর প্রয়োগ করার জন্য। ৪:১৫০ ও ৪:১৫১ আয়াত তাদের কথা বলে, যারা বলে আমরা কিছু মানি আর কিছু মানি না, আর মাঝামাঝি একটা পথ বের করতে চায়। কুরআন তাদের বলে প্রকৃত কাফির। ২:২৮৫ আয়াতে মুমিনদের নিজেদের কথা: আমরা তাঁর রাসূলদের কারও মধ্যে পার্থক্য করি না। এই আয়াতগুলো পাঠকের নিজের ঈমানের পরীক্ষা নেয়, অন্যের নয়। তাই পরের কথাগুলো নিজের দিকে ফেরানো। এগুলো চিন্তার কথা, তাফসীরকারদের নিজেদের বক্তব্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth From an Unwelcome Mouth",
          "bn": "অপছন্দের মুখে সত্য কথা"
        },
        "p": [
          {
            "en": "As-Sa'di's sentence runs in both directions. If Thamud's rejection of Salih (AS) was aimed past the man at the truth he carried, then a reader who refuses a true word because of who spoke it has also refused the truth, whatever he tells himself about the speaker. It happens in small rooms. A junior colleague points out the error in a plan. A spouse names a habit. A relative whose past we remember reminds us of a prayer we have been missing. The content is right, and we answer the carrier.",
            "bn": "সা'দীর বাক্যটা দুই দিকেই খাটে। সালিহ (আঃ)-কে সামূদের প্রত্যাখ্যান যদি মানুষটিকে ছাড়িয়ে তাঁর বয়ে আনা সত্যকেই লক্ষ্য করে থাকে, তবে যে পাঠক কোনো সত্য কথা শুধু বক্তার কারণে ফিরিয়ে দেয়, সে-ও আসলে সত্যকেই ফিরিয়ে দিল, বক্তাকে নিয়ে নিজেকে সে যা-ই বোঝাক। এমনটা ঘটে ঘরোয়া, ছোটখাটো পরিসরে। অফিসের এক জুনিয়র পরিকল্পনার ভুল ধরিয়ে দেয়। স্ত্রী বা স্বামী কোনো বদভ্যাস ধরিয়ে দেন। এমন এক আত্মীয়, যার অতীত আমাদের মনে আছে, মনে করিয়ে দেন কোন নামাজটা আমরা বাদ দিয়ে যাচ্ছি। কথাটা ঠিক, অথচ আমরা জবাব দিই কথাটা যে বয়ে আনল তাকে।"
          },
          {
            "en": "The other half of the lesson is selection. Al-Qurtubi's word for what is not permitted is tafriq, separating between the messengers. A reader can practise a small version of it without ever denying a prophet: keeping the parts of the truth that cost nothing and leaving the parts that ask for money, time or pride. The Muyassar's reason, that the messengers were upon one religion, suggests that the truth does not come apart so neatly. What is refused in one place is refused.",
            "bn": "শিক্ষার আরেক অর্ধেক হলো বেছে নেওয়া। যা জায়েয নয়, কুরতুবী তার নাম দেন তাফরীক, অর্থাৎ রাসূলদের মধ্যে পার্থক্য করা। কোনো নবীকে অস্বীকার না করেও একজন পাঠক এর ছোট একটা রূপ চর্চা করতে পারেন। সত্যের যে অংশে কোনো খরচ নেই, সেটুকু রেখে দেন, আর যে অংশের জন্য টাকা, সময় বা অহংকার ছাড়তে হয়, সেটা বাদ দেন। মুয়াসসার কারণ দেখিয়েছে, রাসূলরা সবাই এক দ্বীনের উপর ছিলেন। এ থেকে বোঝা যায়, সত্যকে এত সহজে টুকরো টুকরো করা যায় না। এক জায়গায় যা ফিরিয়ে দেওয়া হয়, তা ফিরিয়েই দেওয়া হয়।"
          },
          {
            "en": "Surah al-Hijr knew this pattern from its first pages. 15:6 has the Makkans call the one to whom the reminder was sent down mad, and 15:11 says that no messenger ever came to earlier peoples but they mocked him. The message was refused through the man. A simple check follows for anyone who wants to hear differently: before setting a word aside, ask whether you would accept it from someone you love, and whether you are answering what was said or who said it.",
            "bn": "সূরা হিজর এই ধারা চেনে শুরু থেকেই। ১৫:৬ আয়াতে মক্কার লোকেরা তাঁকে পাগল বলে, যাঁর উপর উপদেশবাণী নাজিল হয়েছে। ১৫:১১ বলে, আগের জাতিগুলোর কাছে এমন কোনো রাসূল আসেননি, যাঁকে নিয়ে তারা ঠাট্টা করেনি। বার্তাকে ফিরিয়ে দেওয়া হয়েছে বাহককে ফিরিয়ে দিয়ে। যিনি অন্যভাবে শুনতে চান, তাঁর জন্য সহজ একটা পরীক্ষা আছে। কোনো কথা সরিয়ে রাখার আগে নিজেকে জিজ্ঞেস করুন, প্রিয় কেউ বললে কি মেনে নিতেন? আর আপনি কি কথাটার জবাব দিচ্ছেন, নাকি যে বলেছে তার?"
          }
        ]
      }
    ]
  },
  "15:83": {
    "sections": [
      {
        "h": {
          "en": "Three Words After the Carving",
          "bn": "খোদাই করা ঘরের পরে তিন শব্দ"
        },
        "p": [
          {
            "en": "Fa-akhadhat-humu as-sayhatu musbihin: so the cry seized them as morning came. The verse is three Arabic words, the shortest in the passage on the companions of al-Hijr, which runs from 15:80 to 15:84. 15:80 says they denied the messengers. 15:81 says they were given Our signs and kept turning away from them. 15:82 says they used to carve houses out of the mountains, aminin, feeling secure. Our verse follows with fa, the particle of sequence, and 15:84 closes the account: what they used to earn availed them nothing.",
            "bn": "ফাআখাযাতহুমুস সাইহাতু মুসবিহীন: অতঃপর ভোর হতেই গর্জন তাদের পাকড়াও করল। আয়াতটিতে আরবি শব্দ মাত্র তিনটি। হিজরবাসীদের যে অংশ ১৫:৮০ থেকে ১৫:৮৪ পর্যন্ত চলে, তার মধ্যে এটিই সবচেয়ে ছোট আয়াত। ১৫:৮০ বলে, তারা রাসূলদের মিথ্যা বলেছিল। ১৫:৮১ বলে, তাদের নিদর্শন দেওয়া হয়েছিল, আর তারা সেগুলো থেকে মুখ ফিরিয়েই রেখেছিল। ১৫:৮২ বলে, তারা পাহাড় কেটে ঘর বানাত, আমিনীন, নিজেদের নিরাপদ ভেবে। আমাদের আয়াত আসে ফা দিয়ে, যা একটার পর আরেকটা ঘটার অর্থ দেয়। আর ১৫:৮৪ হিসাবটা শেষ করে: তারা যা উপার্জন করত, তা তাদের কোনো কাজে আসেনি।"
          },
          {
            "en": "The verse just before ends on a feeling, aminin, and this verse answers that feeling without a word of comment. The same word comes from Salih (AS) himself in 26:146, where he asks his people whether they will be left secure in what they have here. The articles on 15:80 and 26:146 set out who these people were and what that security meant. This article keeps to the three words and the moment they name.",
            "bn": "ঠিক আগের আয়াত শেষ হয় এক অনুভূতিতে, আমিনীন, নিরাপদ বোধ করা। এই আয়াত সেই অনুভূতির জবাব দেয়, কোনো মন্তব্য ছাড়াই। শব্দটা সালিহ (আঃ)-এর নিজের মুখেও এসেছে, ২৬:১৪৬ আয়াতে। সেখানে তিনি তাঁর জাতিকে জিজ্ঞেস করেন, এখানে যা আছে তার মধ্যে কি তোমাদের নিরাপদে ছেড়ে রাখা হবে? এরা কারা ছিল, আর সেই নিরাপত্তার মানে কী ছিল, তা ১৫:৮০ ও ২৬:১৪৬ আয়াতের প্রবন্ধে বলা আছে। এই লেখা থাকবে তিনটি শব্দ আর সেগুলো যে মুহূর্তের নাম নেয়, তার মধ্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Cry Glossed by Its Purpose",
          "bn": "উদ্দেশ্য দিয়ে গর্জনের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Akhadhat-hum: it took them, seized them. Here the verb is feminine, agreeing with as-sayhah; the masculine form in 11:67 and the commentators' explanation of it are discussed in the article on that verse. As-sayhah is a cry, a single shout. The commentators on this verse each gloss it by adding one word. At-Tabari calls it sayhat al-halak, the cry of destruction. Al-Baghawi calls it sayhat al-'adhab, the cry of punishment. Al-Muyassar gives a different noun altogether, sa'iqat al-'adhab, the blast of punishment.",
            "bn": "আখাযাতহুম: তাদের ধরে ফেলল, পাকড়াও করল। এখানে ক্রিয়াটি স্ত্রীলিঙ্গ, আস-সাইহাহ শব্দের সঙ্গে মিল রেখে। ১১:৬৭ আয়াতে একই ক্রিয়া পুংলিঙ্গে এসেছে, আর মুফাসসিরগণ তার যে ব্যাখ্যা দেন, তা সেই আয়াতের প্রবন্ধে আছে। আস-সাইহাহ মানে চিৎকার, একটিমাত্র হাঁক। এই আয়াতে মুফাসসিরগণ প্রত্যেকে শব্দটির সঙ্গে আরেকটি শব্দ জুড়ে অর্থ খুলে দেন। তাবারী বলেন সাইহাতুল হালাক, ধ্বংসের গর্জন। বাগাভী বলেন সাইহাতুল আযাব, শাস্তির গর্জন। মুয়াসসার আনেন একেবারে অন্য একটি বিশেষ্য, সাইকাতুল আযাব, শাস্তির বজ্রাঘাত।"
          },
          {
            "en": "Al-Qurtubi adds no gloss here. He notes only that the cry has already been discussed in Surah Hud and Surah al-A'raf, and refers the reader back. What he says there, on whose voice it was and on the quake that al-A'raf names in its place, is set out in the article on 11:67 and is not repeated. None of the glosses on this verse describes the sound. Each adds a word that says what the cry was for, destruction or punishment, and none says how it was heard.",
            "bn": "কুরতুবী এখানে কোনো ব্যাখ্যা যোগ করেন না। তিনি শুধু জানান, সূরা হুদ আর সূরা আ'রাফে গর্জনের আলোচনা আগেই হয়ে গেছে, আর পাঠককে সেদিকে ফিরিয়ে দেন। সেখানে তিনি যা বলেন, গর্জনটা কার কণ্ঠের ছিল আর আ'রাফ তার জায়গায় যে ভূমিকম্পের নাম নেয়, সে সব ১১:৬৭ আয়াতের প্রবন্ধে আছে, এখানে আবার বলা হবে না। এই আয়াতের ব্যাখ্যাগুলোর কোনোটিই আওয়াজটার বর্ণনা দেয় না। প্রত্যেকে এমন একটি শব্দ জোড়েন, যা বলে গর্জনটা কীসের জন্য ছিল, ধ্বংসের জন্য না শাস্তির জন্য। কানে তা কেমন শোনাল, সে কথা কেউ বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Blast Word in Fussilat",
          "bn": "ফুসসিলাতে বজ্রাঘাতের শব্দ"
        },
        "p": [
          {
            "en": "Al-Muyassar's noun has a home elsewhere in the Qur'an, and it is about the same people. 41:17 reads: as for Thamud, We guided them, but they preferred blindness to guidance, so the sa'iqah of the humiliating punishment seized them for what they used to earn. His phrase sa'iqat al-'adhab is two words of that verse, matched exactly, and it opens with the same verb, fa-akhadhat-hum.",
            "bn": "মুয়াসসারের বিশেষ্যটি কুরআনের অন্য জায়গাতেও আছে, আর সেখানেও কথা একই জাতিকে নিয়ে। ৪১:১৭ আয়াতে আছে: আর সামূদ, তাদের আমি পথ দেখিয়েছিলাম, কিন্তু তারা হিদায়াতের চেয়ে অন্ধত্বকেই বেশি ভালোবাসল। ফলে তাদের উপার্জনের কারণে লাঞ্ছনাকর আযাবের সাইকাহ তাদের পাকড়াও করল। মুয়াসসারের সাইকাতুল আযাব কথাটি হুবহু সেই আয়াতেরই দুটি শব্দ, আর সেখানেও শুরু একই ক্রিয়া দিয়ে, ফাআখাযাতহুম।"
          },
          {
            "en": "The two verses also share an ending. 41:17 closes on bima kanu yaksibun, for what they used to earn, and 15:84, the verse after ours, says that ma kanu yaksibun, what they used to earn, availed them nothing. In Fussilat their earning is the reason the blast came; in al-Hijr it is the thing that could not turn the cry away. No commentator fetched here joins the two; this is a reader's note. The one phrase stands on both sides of the event, once for what brought it and once for what could not stop it.",
            "bn": "দুটি আয়াতের শেষটাও এক। ৪১:১৭ শেষ হয় বিমা কানূ ইয়াকসিবূন দিয়ে, তারা যা উপার্জন করত তার কারণে। আর আমাদের পরের আয়াত ১৫:৮৪ বলে, মা কানূ ইয়াকসিবূন, তারা যা উপার্জন করত, তা তাদের কোনো কাজে আসেনি। ফুসসিলাতে তাদের উপার্জনই বজ্রাঘাত আসার কারণ। হিজরে সেই উপার্জনই গর্জনকে ফেরাতে পারেনি। এখানে দেখা কোনো তাফসীর দুটিকে এক জায়গায় আনে না, তাই এটা পাঠকের নিজের লক্ষ করা কথা। একই কথাটা ঘটনার দুই পাশে দাঁড়িয়ে আছে: একবার যা তা ডেকে এনেছিল তার নাম হয়ে, আরেকবার যা তা ঠেকাতে পারেনি তার নাম হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted to the Fourth Morning",
          "bn": "গুনে গুনে চতুর্থ ভোর"
        },
        "p": [
          {
            "en": "Musbihin is the last word. Al-Qurtubi explains it as at the time of as-subh, the morning, and says it is in the accusative as a hal, a word describing the state of the people at the moment they were seized. Al-Baghawi gives the sense in two words: dakhilin fi waqt as-subh, entering the time of morning. At-Tabari paraphrases with the verb itself, hina asbahu, when they entered the morning. So the word describes the people rather than the clock. They were taken as people who had just stepped into their day.",
            "bn": "শেষ শব্দ মুসবিহীন। কুরতুবী এর অর্থ বলেন আস-সুবহের সময়, অর্থাৎ ভোরবেলা। ব্যাকরণে তিনি একে হাল ধরেন, যে শব্দ পাকড়াও হওয়ার মুহূর্তে মানুষগুলোর অবস্থা জানায়। বাগাভী অর্থটা দেন দুই শব্দে: দাখিলীনা ফী ওয়াকতিস সুবহ, ভোরের সময়ে প্রবেশ করছিল এমন অবস্থায়। তাবারী ক্রিয়াটি দিয়েই ব্যাখ্যা করেন, হীনা আসবাহূ, যখন তারা ভোরে প্রবেশ করল। ফলে শব্দটা ঘড়ির সময়ের চেয়ে বেশি মানুষগুলোর অবস্থার কথা বলে। তাদের ধরা হয়েছিল এমন অবস্থায়, যখন তারা সবে দিনের ভেতরে পা রেখেছে।"
          },
          {
            "en": "Which morning it was, two commentators state outright. Ibn Kathir in his Arabic text says the time of morning on the fourth day. At-Tabari says the same and counts from a fixed point: they were seized when they entered the morning of the fourth day from the day they were promised the punishment and told, enjoy yourselves in your home for three days. Those are the words of 11:65, tamatta'u fi darikum thalathata ayyam, and Ibn Kathir's abridged English quotes that verse in this passage too. Al-Muyassar adds only mubakkirin, early.",
            "bn": "কোন ভোর, তা দুজন মুফাসসির স্পষ্ট বলে দেন। ইবন কাসীর তাঁর আরবি পাঠে বলেন, চতুর্থ দিনের ভোরবেলা। তাবারীও একই কথা বলেন, আর গোনেন একটি নির্দিষ্ট দিন থেকে। যেদিন তাদের আযাবের প্রতিশ্রুতি দেওয়া হয়েছিল আর বলা হয়েছিল, নিজেদের ঘরে তিনটি দিন ভোগ করে নাও, সেদিন থেকে চতুর্থ দিনের ভোরে প্রবেশ করতেই তাদের ধরা হয়। কথাগুলো ১১:৬৫ আয়াতের, তামাত্তাঊ ফী দারিকুম সালাসাতা আইয়াম। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠও এই অংশে আয়াতটি উদ্ধৃত করে। মুয়াসসার শুধু যোগ করেন মুবাক্কিরীন, খুব সকালে।"
          },
          {
            "en": "So in this verse the morning carries a count. The deadline was announced in days, in words that 11:65 calls a promise that will not be denied, and the commentators place the cry on the morning after it ran out. The people knew the length of the delay and spent it. As-Sa'di gives no hour at all and moves straight to what the cry did, which is where the next part of the passage leads as well.",
            "bn": "তাই এই আয়াতে ভোরের সঙ্গে একটা গোনা হিসাব জড়িয়ে আছে। সময়সীমা ঘোষণা করা হয়েছিল দিনের হিসাবে, আর ১১:৬৫ সেই কথাকে বলে এমন প্রতিশ্রুতি, যা মিথ্যা হবে না। মুফাসসিরগণ গর্জনকে রাখেন সময় ফুরোনোর পরের ভোরে। অবকাশ কতদিনের, তারা জানত, আর সেটা খরচ করে ফেলেছিল। সা'দী কোনো সময়ের কথাই বলেন না। তিনি সরাসরি চলে যান গর্জন কী করল সেই কথায়, আর এই অংশের পরের ধাপও সেদিকেই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Frame, Two Peoples",
          "bn": "এক কাঠামো, দুই জাতি"
        },
        "p": [
          {
            "en": "The two words fa-akhadhat-humu as-sayhatu open three verses in the Qur'an. One is 23:41, where they go on with bil-haqq, in truth. The other two are in this surah, ten verses apart: 15:73, on the people of Lut (AS), and 15:83, on the companions of al-Hijr. These two are the same sentence with only the last word changed. Lut's people were seized mushriqin, as the sun rose. Thamud were seized musbihin, as morning came. Two peoples, two endings, and one frame set around both of them.",
            "bn": "ফাআখাযাতহুমুস সাইহাহ, এই দুই শব্দ দিয়ে কুরআনের তিনটি আয়াত শুরু হয়। একটি ২৩:৪১, সেখানে এরপর আসে বিল হাক্ক, যথার্থভাবে। বাকি দুটি এই সূরাতেই, দশটি আয়াতের ব্যবধানে: ১৫:৭৩, লূত (আঃ)-এর জাতিকে নিয়ে, আর ১৫:৮৩, হিজরবাসীদের নিয়ে। এ দুটি আসলে একই বাক্য, শুধু শেষ শব্দটা বদলেছে। লূতের জাতিকে ধরা হয়েছিল মুশরিকীন, সূর্য ওঠার সময়ে। সামূদকে ধরা হয়েছিল মুসবিহীন, ভোর হতেই। জাতি দুটি, পরিণতিও দুটি, কিন্তু দুটিকে ঘিরে কাঠামো একটাই।"
          },
          {
            "en": "For Lut's people the commentators had a question to settle, because 15:66 had decreed that they would be cut off musbihin and 15:73 reports mushriqin. Al-Baghawi, on 15:73, says that the punishment began when they entered the morning and was completed when they entered the sunrise; al-Qurtubi gives the same account as one of his views. At-Tabari, on 15:73, explains mushriqin and musbihin with one grammar, both describing the state of the people.",
            "bn": "লূতের জাতির বেলায় মুফাসসিরগণকে একটা প্রশ্নের মীমাংসা করতে হয়েছিল। কারণ ১৫:৬৬ আয়াতে ফয়সালা ছিল, তাদের মূলোৎপাটন হবে মুসবিহীন, ভোরে, অথচ ১৫:৭৩ জানায় মুশরিকীন। ১৫:৭৩-এর ব্যাখ্যায় বাগাভী বলেন, শাস্তি শুরু হয়েছিল তারা ভোরে প্রবেশ করার সময়, আর পূর্ণ হয়েছিল সূর্যোদয়ে প্রবেশ করার সময়। কুরতুবীও তাঁর মতগুলোর একটি হিসেবে একই কথা আনেন। তাবারী ১৫:৭৩-এ মুশরিকীন আর মুসবিহীনকে একই ব্যাকরণে ব্যাখ্যা করেন, দুটিই মানুষগুলোর অবস্থা জানায়।"
          },
          {
            "en": "For al-Hijr there is nothing to reconcile, and none of the commentators on 15:83 raises the question. No page fetched for this verse mentions sunrise, and the account given for Lut's people is not carried across to Thamud; every gloss here stays with the morning. A reader should not import it either. What the pairing does allow is a plain observation. The frame says that both endings were of one kind. The last word says that each people met its ending at its own hour.",
            "bn": "হিজরের বেলায় মেলানোর কিছু নেই, আর ১৫:৮৩-এর কোনো মুফাসসির প্রশ্নটা তোলেনও না। এই আয়াতের জন্য দেখা কোনো তাফসীরে সূর্যোদয়ের কথা নেই। লূতের জাতির জন্য দেওয়া ব্যাখ্যা সামূদের উপর টেনে আনা হয়নি, এখানকার প্রতিটি ব্যাখ্যা ভোরের কথাতেই থাকে। পাঠকেরও সেটা টেনে আনা উচিত নয়। তবে দুটি আয়াত পাশাপাশি থাকায় একটা সোজা কথা বলা যায়। কাঠামো বলে, দুই জাতির পরিণতি একই ধরনের। শেষ শব্দ বলে, প্রত্যেক জাতি নিজের পরিণতির মুখোমুখি হয়েছে নিজের নির্দিষ্ট সময়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts Inside Carved Rock",
          "bn": "পাথরের ঘরের ভেতরে হৃদয়"
        },
        "p": [
          {
            "en": "As-Sa'di describes what the cry did, and his words point inward. Fa-taqatta'at qulubuhum fi ajwafihim: their hearts were torn apart inside their bodies. Then they became, in their home, jathimin, perished, he says, along with what follows from that of disgrace and a curse that does not lift. He names no posture and no voice. The damage he records is in the place no wall reaches, and the disgrace he adds outlasts the morning itself.",
            "bn": "গর্জন কী করল, সা'দী তা বলেন, আর তাঁর কথা ভেতরের দিকে ইঙ্গিত করে। ফাতাকাত্তাআত কুলূবুহুম ফী আজওয়াফিহিম: তাদের হৃদয় তাদের দেহের ভেতরেই টুকরো টুকরো হয়ে গেল। তারপর তিনি বলেন, তারা নিজেদের ঘরে জাসিমীন হয়ে পড়ে রইল, ধ্বংস হয়ে। সঙ্গে এল তার পিছু পিছু আসা লাঞ্ছনা, আর এমন অভিশাপ যা আর ওঠে না। তিনি কোনো ভঙ্গির কথা বলেন না, কার কণ্ঠ তাও বলেন না। তিনি যে ক্ষতির কথা লেখেন, তা এমন জায়গায়, যেখানে কোনো দেয়াল পৌঁছায় না। আর যে লাঞ্ছনা তিনি যোগ করেন, তা সেই ভোরের চেয়েও দীর্ঘস্থায়ী।"
          },
          {
            "en": "Al-Muyassar reads 15:83 and 15:84 as a single comment. The blast of punishment took them in the morning, early, and then neither their wealth nor their fortresses in the mountains pushed Allah's punishment away from them, nor did the strength and standing they had been given. His word for the houses is husun, fortresses, which is what the carving of 15:82 had made them.",
            "bn": "মুয়াসসার ১৫:৮৩ আর ১৫:৮৪ একসঙ্গে এক ব্যাখ্যায় পড়েন। ভোরবেলা, খুব সকালে, শাস্তির বজ্রাঘাত তাদের ধরল। তারপর তাদের সম্পদ বা পাহাড়ের দুর্গ আল্লাহর আযাব তাদের থেকে ঠেকাতে পারল না, তাদের দেওয়া শক্তি আর মর্যাদাও নয়। ঘরগুলোর জন্য তাঁর শব্দ হুসূন, দুর্গ। ১৫:৮২-এর খোদাই সেগুলোকে তা-ই বানিয়েছিল।"
          },
          {
            "en": "Set the commentators side by side and the passage has a shape, which is offered here as reflection rather than report. 15:82 ends with the people feeling secure behind stone. 15:84 says what they had gathered was of no use. Between the two stands this verse, and in as-Sa'di's reading the cry did its work beneath the stone, inside the chest. The same surah uses aminin once more, in 15:46, where the people of the Garden are told to enter it in peace, secure. One security is given; the other was assumed.",
            "bn": "মুফাসসিরদের কথা পাশাপাশি রাখলে অংশটার একটা গড়ন দেখা যায়। এটা ব্যাখ্যার বিবরণ নয়, পাঠকের ভাবনা। ১৫:৮২ শেষ হয় পাথরের আড়ালে নিরাপদ বোধ করা মানুষ দিয়ে। ১৫:৮৪ বলে, তারা যা জমিয়েছিল তা কোনো কাজে আসেনি। দুটির মাঝখানে এই আয়াত। আর সা'দীর পাঠে গর্জন তার কাজ করেছিল পাথরের নিচে, বুকের ভেতরে। এই সূরা আমিনীন শব্দটা আরেকবার ব্যবহার করে, ১৫:৪৬ আয়াতে। সেখানে জান্নাতবাসীদের বলা হয়, শান্তির সঙ্গে নিরাপদে এতে প্রবেশ করো। একটা নিরাপত্তা দান করা হয়। অন্যটা তারা নিজেরাই ধরে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Enter Only Weeping",
          "bn": "ঢুকলে কাঁদতে কাঁদতে"
        },
        "p": [
          {
            "en": "Ibn Kathir's abridged English, on this passage, recalls that the Prophet ﷺ passed through al-Hijr on the way to Tabuk, and gives a longer wording of what he said there which is not confirmed in a graded collection here, so it is not quoted. Al-Bukhari records the instruction at 433, from Abdullah ibn Umar (RA): the Messenger of Allah ﷺ said, do not enter upon these people who were punished unless you are weeping; if you are not weeping, do not enter upon them, lest what struck them should strike you.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠ এই অংশে স্মরণ করিয়ে দেয়, নবী ﷺ তাবুকের পথে হিজরের ভেতর দিয়ে গিয়েছিলেন। সেখানে তিনি যা বলেছিলেন, তার একটি দীর্ঘতর ভাষ্যও ইবন কাসীর আনেন। কিন্তু সেই ভাষ্য এখানে কোনো মান-নির্ধারিত সংকলনে মিলিয়ে দেখা যায়নি, তাই উদ্ধৃত করা হলো না। নির্দেশটি ইমাম বুখারী এনেছেন ৪৩৩ নম্বরে, আবদুল্লাহ ইবন উমার (রাঃ) থেকে: আল্লাহর রাসূল ﷺ বললেন, শাস্তিপ্রাপ্ত এই লোকদের কাছে ঢুকো না, যদি না তোমরা কাঁদতে থাক। যদি কাঁদতে না পার, তবে তাদের কাছে ঢুকো না, যাতে তাদের উপর যা এসেছিল তা তোমাদের উপর না আসে।"
          },
          {
            "en": "The narration is about the place and its people, not about the wording of this verse, and no commentator fetched here attaches it to 15:83 in particular; it is a general instruction, collected in the Sahih. The article on 11:67 quotes the two related reports at 3379 and 3380. The danger it names is not to the dead, whose account is closed, but to the visitor. The site of an old punishment becomes a place where the living fear for themselves.",
            "bn": "বর্ণনাটি জায়গা আর সেখানকার মানুষদের নিয়ে, এই আয়াতের শব্দ নিয়ে নয়। এখানে দেখা কোনো মুফাসসির একে বিশেষ করে ১৫:৮৩-এর সঙ্গে জোড়েন না। এটি একটি সাধারণ নির্দেশ, যা সহীহ গ্রন্থে সংকলিত। ১১:৬৭ আয়াতের প্রবন্ধে এ বিষয়ের আরও দুটি বর্ণনা উদ্ধৃত আছে, ৩৩৭৯ ও ৩৩৮০ নম্বর। যে বিপদের কথা সেখানে আছে, তা মৃতদের জন্য নয়, তাদের হিসাব তো বন্ধ হয়ে গেছে। বিপদ যে দেখতে আসে তার। পুরোনো শাস্তির জায়গা হয়ে ওঠে এমন এক জায়গা, যেখানে জীবিতরা নিজেদের জন্য ভয় পায়।"
          },
          {
            "en": "That sets the limit for reading this verse. It describes what the text describes: one named people of the past, given signs and a stated delay, seized by a cry on a particular morning. It licenses nothing against any living person or community. It gives no one a key for declaring that an earthquake, a storm or any disaster that strikes people today is this verse repeated. The only direction the Prophet ﷺ allowed the lesson to travel at al-Hijr was inward, towards the one standing there.",
            "bn": "এ থেকেই এই আয়াত পড়ার সীমা ঠিক হয়ে যায়। আয়াতটি তা-ই বর্ণনা করে, যা তার পাঠে আছে: অতীতের নাম-জানা একটি জাতি, যাদের নিদর্শন আর ঘোষিত অবকাশ দেওয়া হয়েছিল, নির্দিষ্ট এক ভোরে এক গর্জন তাদের পাকড়াও করল। আজ বেঁচে থাকা কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। আজ মানুষের উপর যে ভূমিকম্প, ঝড় বা দুর্যোগ নেমে আসে, তাকে এই আয়াতের পুনরাবৃত্তি বলে ঘোষণা করার চাবিও এটি কারও হাতে তুলে দেয় না। হিজরে নবী ﷺ শিক্ষাটাকে চলতে দিয়েছিলেন শুধু এক দিকে, ভেতরের দিকে, যে সেখানে দাঁড়িয়ে আছে তার দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mornings People Plan For",
          "bn": "যে সকালের পরিকল্পনা মানুষ করে"
        },
        "p": [
          {
            "en": "Musbihin occurs five times in the Qur'an, and the other four give the word a range. In 15:66 it is the hour decreed for Lut's people. In 37:137 it is the hour of travellers passing the ruins of those same people, by morning and by night. In 68:17 and 68:21 it belongs to the owners of a garden, who swore they would pick its fruit musbihin and then called to each other musbihin to go out to their harvest. There the morning is a time people set for their own gain. No commentator fetched here joins these; what follows is reflection.",
            "bn": "মুসবিহীন শব্দটি কুরআনে পাঁচবার এসেছে, আর বাকি চারটি জায়গা শব্দটির পরিসর দেখিয়ে দেয়। ১৫:৬৬ আয়াতে এটি লূতের জাতির জন্য নির্ধারিত সময়। ৩৭:১৩৭ আয়াতে এটি পথিকদের সময়, যারা সকালে ও রাতে সেই জাতিরই ধ্বংসাবশেষের পাশ দিয়ে যায়। ৬৮:১৭ ও ৬৮:২১ আয়াতে শব্দটি এক বাগানের মালিকদের। তারা কসম খেয়েছিল, মুসবিহীন অবস্থায় বাগানের ফল কেটে নেবে, তারপর ভোর হতেই ফসল তুলতে বেরোনোর জন্য একে অপরকে ডাকল। সেখানে ভোর এমন এক সময়, যা মানুষ নিজের লাভের জন্য ঠিক করে রাখে। এই আয়াতের জন্য দেখা কোনো মুফাসসির এগুলো এক জায়গায় আনেন না। বাকিটা পাঠকের ভাবনা।"
          },
          {
            "en": "Morning is the hour of plans. It is when a household counts what it has and sets out to add to it. Thamud had been told the number of their days, and the morning that came was not theirs to plan. It came to them. The verse does not ask a reader to fear mornings. It asks something narrower: whether the confidence with which a day is begun rests on anything that could stand against the cry.",
            "bn": "সকাল পরিকল্পনার সময়। এ সময়েই ঘরের মানুষ হিসাব করে কী আছে, আর আরও যোগ করতে বেরিয়ে পড়ে। সামূদকে তাদের দিনের সংখ্যা জানিয়ে দেওয়া হয়েছিল। যে সকাল এল, তার পরিকল্পনা করার অধিকার তাদের ছিল না। সকালটা নিজেই তাদের কাছে এসে হাজির হলো। আয়াতটি পাঠককে সকালকে ভয় পেতে বলে না। এর প্রশ্নটা আরও সরু: যে ভরসা নিয়ে আপনি দিন শুরু করেন, তা কি এমন কিছুর উপর দাঁড়িয়ে, যা সেই গর্জনের সামনে টিকতে পারত?"
          },
          {
            "en": "The questions the verse leaves are small ones, and they belong to an ordinary week. What do I treat as stone, the savings, the position, the health, the people who owe me favours, and what would any of it stop? Which warning have I already accepted as true and then gone on spending the delay as if it were not counting down? And when I read of the companions of al-Hijr, do I come to their story the way the Prophet ﷺ told his companions to come to their dwellings, weeping and afraid for myself?",
            "bn": "আয়াতটি যে প্রশ্নগুলো রেখে যায়, সেগুলো ছোট, আর সাধারণ এক সপ্তাহের ভেতরেই সেগুলোর জায়গা। কোন জিনিসকে আমি পাথরের দেয়াল ভাবি? জমানো টাকা, পদমর্যাদা, শরীরের সুস্থতা, নাকি যারা আমার কাছে ঋণী সেই মানুষগুলো? এর কোনোটা আসলে কী ঠেকাতে পারত? কোন সতর্কবাণী আমি সত্য বলে মেনে নিয়েছি, তারপরও অবকাশটা এমনভাবে খরচ করে চলেছি যেন সময় গোনা চলছে না? আর হিজরবাসীদের কথা পড়ার সময় আমি কি তাদের কাহিনির কাছে সেভাবে যাই, যেভাবে নবী ﷺ তাঁর সাহাবিদের তাদের বসতিতে যেতে বলেছিলেন, কাঁদতে কাঁদতে, নিজের জন্য ভয় নিয়ে?"
          }
        ]
      }
    ]
  },
  "15:85": {
    "sections": [
      {
        "h": {
          "en": "Creation, the Hour, Then Pardon",
          "bn": "সৃষ্টি, কিয়ামত, তারপর ক্ষমা"
        },
        "p": [
          {
            "en": "Wa ma khalaqna as-samawati wal-arda wa ma baynahuma illa bil-haqq: and We did not create the heavens and the earth and what lies between them except with al-haqq. Wa inna as-sa'ata la-atiyah: and the Hour is surely coming. Fasfahi as-safha al-jamil: so overlook with a beautiful overlooking. Fourteen Arabic words carry two statements and a command, and the command opens with fa, so it is drawn out of what came before it. The commentators read the verse as one argument, and they read each of its links in more than one way.",
            "bn": "ওয়া মা খালাকনাস সামাওয়াতি ওয়াল আরদা ওয়া মা বাইনাহুমা ইল্লা বিল হাক্ক: আমি আসমানসমূহ, যমীন আর এ দুয়ের মাঝে যা আছে, হক ছাড়া সৃষ্টি করিনি। ওয়া ইন্নাস সা'আতা লাআতিয়াহ: আর কিয়ামত অবশ্যই আসছে। ফাসফাহিস সাফহাল জামীল: কাজেই সুন্দরভাবে উপেক্ষা করো। আরবিতে মাত্র চৌদ্দটি শব্দ। তাতে দুটি খবর, তারপর একটি হুকুম। হুকুমটি শুরু হয়েছে 'ফা' দিয়ে, অর্থাৎ আগের কথা থেকেই সেটা বেরিয়ে এসেছে। তাফসীরকারেরা পুরো আয়াতকে একটানা যুক্তি হিসেবে পড়েন, আর যুক্তির প্রতিটি ধাপ পড়েন একাধিকভাবে।"
          },
          {
            "en": "The words are spoken to the Prophet ﷺ. At-Tabari opens the middle clause with Allah saying to His Prophet Muhammad ﷺ that the Hour is coming. Ma'arif al-Qur'an sets the whole passage at the close of the surah as words of comfort for him against the grudge and hostility of the disbelievers of Makkah. It runs the chain in order: creation has a wise purpose, that purpose calls for a reckoning, the reckoning does not arrive in full in this world, so its time is fixed at the Hour. This being the arrangement, he is told not to grieve and to overlook graciously.",
            "bn": "কথাগুলো বলা হচ্ছে নবী ﷺ-কে। মাঝের বাক্যটির ব্যাখ্যা তাবারী শুরু করেন এভাবে: আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন যে কিয়ামত আসছে। মাআরিফুল কুরআন পুরো অংশটাকে দেখে সূরার শেষে তাঁর জন্য সান্ত্বনার কথা হিসেবে, মক্কার কাফেরদের আক্রোশ আর শত্রুতার মুখে। যুক্তির শিকলটা সে ধাপে ধাপে সাজায়। সৃষ্টির পেছনে আছে প্রজ্ঞাপূর্ণ উদ্দেশ্য। সেই উদ্দেশ্যের দাবি হিসাব-নিকাশ। এ দুনিয়ায় সে হিসাব পুরোপুরি মেটে না, তাই তার সময় বাঁধা কিয়ামতে। ব্যবস্থাটা যখন এমন, তখন তাঁকে বলা হচ্ছে দুঃখ না করতে আর ভদ্রভাবে উপেক্ষা করে যেতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Right After al-Hijr",
          "bn": "হিজরবাসীদের কাহিনির ঠিক পরে"
        },
        "p": [
          {
            "en": "The verse follows the last of the surah's accounts of past peoples. In 15:80 to 15:84 the companions of al-Hijr deny the messengers, are given signs and turn away from them, carve houses out of the mountains feeling secure, are seized by the shriek in the morning, and find that what they used to earn availed them nothing. Ma'arif al-Qur'an places al-Hijr in a valley between the Hijaz and Syria, the home of Thamud. At-Tabari reads bil-haqq straight out of this sequence: Allah wronged none of the nations whose stories this surah has told, and destroyed none of them without desert.",
            "bn": "অতীত জাতিগুলোর যে কাহিনি সূরাটি শুনিয়েছে, তার শেষটির পরেই এ আয়াত। ১৫:৮০ থেকে ১৫:৮৪ আয়াতে হিজরবাসীরা রাসূলদের অস্বীকার করে। তাদের নিদর্শন দেওয়া হয়, তারা মুখ ফিরিয়ে নেয়। নিশ্চিন্ত মনে পাহাড় কেটে ঘর বানায়। এক সকালে বিকট আওয়াজ তাদের পাকড়াও করে, আর তাদের উপার্জন কোনো কাজে আসে না। মাআরিফুল কুরআন জানায়, হিজর হিজায ও শামের মাঝের এক উপত্যকা, সামূদ জাতির বাসভূমি। তাবারী 'বিল হাক্ক' কথাটি এই ধারাবাহিকতা থেকেই পড়েন: এ সূরায় যেসব জাতির কাহিনি এসেছে, আল্লাহ তাদের কারও উপর জুলুম করেননি, প্রাপ্য ছাড়া কাউকে ধ্বংসও করেননি।"
          },
          {
            "en": "His reason is the verse's own first clause: Allah did not create the heavens and the earth and what lies between them with injustice and oppression, but with truth and justice. The account of Thamud in these verses describes what the text describes, a people of the past, their denial and their end. It licenses nothing against any living person or community, and it gives no one a key for reading a calamity that falls on people today. The commentators use it here for one purpose only, to show that the reckoning the verse goes on to speak of is just.",
            "bn": "তাঁর যুক্তি আয়াতের প্রথম বাক্যটিই। আল্লাহ আসমান, যমীন আর এ দুয়ের মাঝের সবকিছু জুলুম ও অবিচার দিয়ে সৃষ্টি করেননি, সৃষ্টি করেছেন হক ও ইনসাফ দিয়ে। এ আয়াতগুলোতে সামূদের কাহিনি শুধু তা-ই বলে, যা কুরআন বলেছে: অতীতের এক জাতি, তাদের অস্বীকার আর তাদের পরিণতি। এ থেকে আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুই বৈধ হয় না। আজ মানুষের উপর যে বিপদ আসে, তার মানে বোঝার চাবিও এ কাহিনি কারও হাতে তুলে দেয় না। তাফসীরকারেরা এখানে কাহিনিটা টানেন একটি কারণেই: আয়াত সামনে যে হিসাবের কথা বলবে, তা ন্যায়ভিত্তিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Glosses of bil-Haqq",
          "bn": "বিল হাক্কের তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "The first gloss is justice. At-Tabari explains illa bil-haqq as except with justice and fairness, not with injustice and tyranny, and takes ma baynahuma as what lies within the layers of the heavens and the earth. Ibn Kathir gives the same single word, bil-'adl, and supports it with three verses: 53:31, that He may requite those who did evil for what they did and those who did good with the best; 38:27, We did not create the heaven and the earth and what is between them in vain, that being the assumption of those who disbelieve; and 23:115 and 23:116, did you think We created you in play?",
            "bn": "প্রথম ব্যাখ্যা ইনসাফ। তাবারী 'ইল্লা বিল হাক্ক'-এর অর্থ করেন: ন্যায় ও সুবিচার দিয়ে, জুলুম ও অত্যাচার দিয়ে নয়। আর 'মা বাইনাহুমা' বলতে তিনি বোঝেন আসমান-যমীনের স্তরগুলোর ভেতরে যা আছে। ইবন কাসীরও একটি শব্দেই অর্থ দেন: বিল আদল, ইনসাফের সঙ্গে। সমর্থনে আনেন তিনটি জায়গা। ৫৩:৩১ আয়াত: যাতে যারা মন্দ করেছে তাদের তিনি কাজের প্রতিফল দেন, আর যারা ভালো করেছে তাদের দেন উত্তম প্রতিদান। ৩৮:২৭ আয়াত: আসমান-যমীন আর এ দুয়ের মাঝের কিছুই আমি অনর্থক সৃষ্টি করিনি। অনর্থক বলে মনে করে কাফেরেরাই। আর ২৩:১১৫ ও ২৩:১১৬ আয়াত: তোমরা কি ভেবেছিলে, আমি তোমাদের খেলাচ্ছলে সৃষ্টি করেছি?"
          },
          {
            "en": "The second gloss is an end. Al-Qurtubi gives two readings and keeps both. His first is li-z-zawal wal-fana': for passing away and annihilation, which is to say the heavens and the earth were made to come to an end. The second, introduced with qila, it is said, is that they were made so that Allah may requite both whoever does good and whoever does evil, and for it he too cites 53:31. Al-Baghawi does not gloss the word itself, but he ties the coming of the Hour to the same requital, the doer of good repaid for his good and the doer of evil for his evil.",
            "bn": "দ্বিতীয় ব্যাখ্যা হলো সমাপ্তি। কুরতুবী দুটি ব্যাখ্যা দেন, দুটিই রাখেন। প্রথমটি 'লিয যাওয়ালি ওয়াল ফানা': বিলীন হওয়া আর ফানা হয়ে যাওয়ার জন্য। অর্থাৎ আসমান-যমীন সৃষ্টি হয়েছে একদিন শেষ হয়ে যাওয়ার জন্যই। দ্বিতীয়টি তিনি আনেন 'বলা হয়' দিয়ে: সৃষ্টি হয়েছে যাতে আল্লাহ সৎকর্মশীল ও মন্দকর্মী দুজনকেই প্রতিফল দেন। এর পক্ষে তিনিও ৫৩:৩১ আয়াত উদ্ধৃত করেন। বাগাভী শব্দটির আলাদা ব্যাখ্যা দেন না। তবে কিয়ামতের আগমনকে তিনি এই প্রতিফলের সঙ্গেই বাঁধেন: সৎকর্মশীল পাবে তার সৎকাজের বদলা, মন্দকর্মী পাবে তার মন্দের।"
          },
          {
            "en": "The third gloss is signification. As-Sa'di says the heavens and the earth were not made in play and falsehood, as the enemies of Allah suppose. Part of the haqq they were made with is that they and all in them point to the perfection of their Creator, His power, the breadth of His mercy and wisdom, His encompassing knowledge, and that worship befits none but Him alone. The Muyassar says the same in fewer words. Ma'arif al-Qur'an renders bil-haqq as with truth and wisdom: people are to believe in the Maker, affirm His oneness and obey Him, and refusal carries a consequence.",
            "bn": "তৃতীয় ব্যাখ্যা হলো নিদর্শন। সা'দী বলেন, আসমান-যমীন খেলাচ্ছলে বা বাতিলভাবে সৃষ্টি হয়নি, যেমনটা আল্লাহর দুশমনেরা ধারণা করে। যে হকের সঙ্গে এগুলো সৃষ্টি, তার একটি দিক এই: এগুলো আর এর ভেতরের সবকিছু স্রষ্টার পূর্ণতার দিকে ইশারা করে। ইশারা করে তাঁর ক্ষমতা, তাঁর রহমত ও হিকমতের প্রশস্ততা আর সবকিছু ঘিরে থাকা ইলমের দিকে। আর জানিয়ে দেয়, ইবাদত তিনি ছাড়া আর কারও প্রাপ্য নয়। মুয়াসসার একই কথা বলে আরও সংক্ষেপে। মাআরিফুল কুরআন অর্থ করে সত্য ও প্রজ্ঞার সঙ্গে: মানুষ স্রষ্টায় ঈমান আনবে, তাঁর একত্ব মানবে, তাঁর হুকুম মানবে। না মানলে তার পরিণাম আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hour in the Middle",
          "bn": "মাঝখানে কিয়ামতের খবর"
        },
        "p": [
          {
            "en": "Wa inna as-sa'ata la-atiyah. At-Tabari names the Hour as the one in which the Resurrection is established, and he reads the clause as spoken to the Prophet ﷺ with a consequence attached: be content with it for the idolaters of your people who denied you and threw back at you the truth you brought them. Ibn Kathir says Allah informed His Prophet that the Hour will come and is bound to happen without fail. Al-Qurtubi glosses la-atiyah as la-ka'inah, certain to be, so that each person is repaid for his deed.",
            "bn": "ওয়া ইন্নাস সা'আতা লাআতিয়াহ। তাবারী বলেন, এ সেই সময়, যখন কিয়ামত কায়েম হবে। বাক্যটিকে তিনি পড়েন নবী ﷺ-এর প্রতি সম্বোধন হিসেবে, সঙ্গে একটা ফলাফলও জুড়ে দেন: তোমার কওমের যে মুশরিকেরা তোমাকে মিথ্যাবাদী বলেছে, তুমি যে হক এনেছ তা ফিরিয়ে দিয়েছে, তাদের ব্যাপারে কিয়ামতকেই যথেষ্ট মনে করে সন্তুষ্ট থাকো। ইবন কাসীর বলেন, আল্লাহ তাঁর নবীকে জানিয়ে দিলেন, কিয়ামত আসবেই, কোনোভাবেই তা টলবে না। কুরতুবী 'লাআতিয়াহ'-র অর্থ করেন 'লাকাইনাহ': তা ঘটবেই, যাতে প্রত্যেকে নিজ আমলের বদলা পায়।"
          },
          {
            "en": "The Muyassar gives the same reason in other words: the Hour is coming without fail, so that every soul is paid in full for what it did. As-Sa'di adds an argument rather than a gloss. The Hour is beyond doubt, he says, because the creation of the heavens and the earth is greater than the creation of people. The order of the clauses carries his point: the greater creation is named first, and the Hour follows it. Ibn Kathir's abridged English finds the same proof in 15:86, the next verse, which belongs to its own article.",
            "bn": "মুয়াসসারও একই কারণ দেখায়, ভিন্ন শব্দে। কিয়ামত নিশ্চিত আসবে, যাতে প্রত্যেক প্রাণ তার কাজের পুরো বদলা পায়। সা'দী এখানে শুধু অর্থ বলেন না, একটা যুক্তিও দেন। তাঁর কথায়, কিয়ামতে কোনো সন্দেহ নেই, কারণ মানুষ সৃষ্টির চেয়ে আসমান-যমীন সৃষ্টি অনেক বড় ব্যাপার। আয়াতের বাক্যের ক্রমেই তাঁর কথাটা ধরা আছে। আগে আসে বড় সৃষ্টির উল্লেখ, তারপর কিয়ামত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একই প্রমাণ খুঁজে পায় পরের আয়াত ১৫:৮৬-এ। সে আয়াতের আলোচনা তার নিজের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Aside, Pardoning Well",
          "bn": "সরে দাঁড়ানো, সুন্দর মাফ"
        },
        "p": [
          {
            "en": "Then the command, fasfah as-safh al-jamil. At-Tabari glosses it with two verbs: turn away from them with a beautiful turning away, i'radan jamilan, and pardon them with a fine pardon, 'afwan hasanan. Al-Baghawi gives the same pair almost word for word. Al-Qurtubi has the Prophet ﷺ addressed by name, pass over them, O Muhammad, and pardon with a fine pardon. He likens the command to 73:10, wahjurhum hajran jamila, and leave them with a beautiful leaving, and he defines safh itself as i'rad, turning away, a definition he reports from al-Hasan and others.",
            "bn": "তারপর হুকুম: ফাসফাহিস সাফহাল জামীল। তাবারী এর ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে। এক, তাদের থেকে সুন্দরভাবে মুখ ফিরিয়ে নাও, ই'রাদান জামীলা। দুই, তাদের ভালোভাবে মাফ করে দাও, আফওয়ান হাসানা। বাগাভীর ব্যাখ্যাও প্রায় হুবহু এই জোড়া। কুরতুবী নবী ﷺ-কে নাম ধরে সম্বোধনের কথা আনেন: হে মুহাম্মাদ, তাদের ছেড়ে দাও, সুন্দরভাবে মাফ করো। তিনি হুকুমটিকে মেলান ৭৩:১০ আয়াতের সঙ্গে, ওয়াহজুরহুম হাজরান জামীলা: আর ভদ্রভাবে তাদের থেকে আলাদা হয়ে যাও। 'সাফহ' শব্দের সংজ্ঞাও তিনি দেন: ই'রাদ, মানে মুখ ফিরিয়ে নেওয়া। এ সংজ্ঞা তিনি বর্ণনা করেন হাসান ও অন্যদের সূত্রে।"
          },
          {
            "en": "The Muyassar spreads the command over three verbs addressed to the Messenger: pardon the idolaters, overlook them, and pass over what they do. Ibn Kathir names what is being pardoned, the harm the idolaters did him and their denial of what he brought, and he pairs the verse with 43:89, so turn away from them and say, Peace, for they will come to know. Ma'arif al-Qur'an turns the gloss into conduct: he is to overlook their wicked behaviour in a gracious manner, neither paying attention to it nor complaining about it.",
            "bn": "মুয়াসসার হুকুমটিকে ছড়িয়ে দেয় তিনটি ক্রিয়ায়, রাসূলকে সম্বোধন করে: মুশরিকদের মাফ করো, তাদের উপেক্ষা করো, তারা যা করে তা পার হয়ে যাও। কোন জিনিস মাফ করতে বলা হচ্ছে, ইবন কাসীর তা স্পষ্ট করেন। মুশরিকেরা তাঁকে যে কষ্ট দিত আর তিনি যা এনেছিলেন তা যে অস্বীকার করত, সেটাই। সঙ্গে তিনি আনেন ৪৩:৮৯ আয়াত: কাজেই তাদের থেকে মুখ ফিরিয়ে নাও আর বলো, সালাম। শিগগিরই তারা জানতে পারবে। মাআরিফুল কুরআন ব্যাখ্যাটাকে আচরণে নামিয়ে আনে। তাদের মন্দ আচরণ তিনি ভদ্রভাবে উপেক্ষা করবেন। সেদিকে মনোযোগও দেবেন না, তা নিয়ে অভিযোগও করবেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Beauty That Knows Its Place",
          "bn": "জায়গা বুঝে মাফ"
        },
        "p": [
          {
            "en": "As-Sa'di gives two explanations of al-jamil and says plainly which he prefers. The first: it is the pardon in which there is no harm, a pardon that meets the wrongdoer's evil with good and his sin with forgiveness, so that you may receive from your Lord an abundant reward. He adds that whatever is coming is near, which ties the pardon back to the Hour of the clause before it: the reward that answers the pardon is not far off.",
            "bn": "আল জামীল শব্দের দুটি ব্যাখ্যা দেন সা'দী, আর কোনটি তাঁর বেশি পছন্দ, তা খোলাখুলি বলেন। প্রথম ব্যাখ্যা: এমন মাফ, যাতে কোনো কষ্ট দেওয়া নেই। মন্দকারীর মন্দের জবাব আসে ভালো দিয়ে, তার গুনাহর জবাব মাফ দিয়ে, যাতে আপনি আপনার রবের কাছ থেকে বিপুল প্রতিদান পান। সঙ্গে তিনি বলেন, যা আসছে তা কাছেই। এ কথায় মাফের হুকুম আবার আগের বাক্যের কিয়ামতের সঙ্গে বাঁধা পড়ে। মাফের যে প্রতিদান, তা দূরে নয়।"
          },
          {
            "en": "Then he writes that a better meaning has become clear to him. What is commanded is the beautiful pardon, the good one that is free of rancour and of harm in word and deed. It is set against a pardon that is not beautiful, which is pardon in the wrong place. One does not pardon where the situation calls for punishment, as with aggressors and wrongdoers on whom nothing but punishment works. This, he concludes, is the meaning.",
            "bn": "তারপর তিনি লেখেন, এর চেয়ে ভালো একটা অর্থ তাঁর কাছে স্পষ্ট হয়েছে। হুকুম দেওয়া হয়েছে সুন্দর মাফের। সে মাফ ভালো, তাতে মনে বিদ্বেষ থাকে না, কথায় বা কাজে কষ্ট দেওয়াও থাকে না। এর উল্টো দিকে আছে অসুন্দর মাফ, অর্থাৎ ভুল জায়গায় মাফ। যেখানে পরিস্থিতি শাস্তি দাবি করে, সেখানে মাফ নয়। যেমন সীমালঙ্ঘনকারী জালিম, শাস্তি ছাড়া আর কিছুতে যাদের কাজ হয় না। তাঁর শেষ কথা: এটাই আয়াতের অর্থ।"
          },
          {
            "en": "His second reading puts a limit inside the word itself. On it, the beauty of the pardon lies in two things: what it leaves out, which is rancour and harm, and where it is given, which is not where punishment is due. As-Sa'di frames none of this as a reply to anyone, and he says nothing in this passage about abrogation. He reads the command as still in force, with its boundary built into its adjective.",
            "bn": "তাঁর দ্বিতীয় ব্যাখ্যা সীমারেখাটা শব্দের ভেতরেই বসিয়ে দেয়। এ ব্যাখ্যায় মাফের সৌন্দর্য দুই জায়গায়। এক, মাফ কী বাদ দেয়: বিদ্বেষ আর কষ্ট দেওয়া। দুই, মাফ কোথায় দেওয়া হয়: যেখানে শাস্তি প্রাপ্য, সেখানে নয়। সা'দী এসব কারও জবাবে বলছেন বলে উল্লেখ করেন না। মানসূখ হওয়ার কথাও এই অংশে তিনি একবারও তোলেন না। হুকুমটিকে তিনি বহাল হুকুম হিসেবেই পড়েন, আর তার সীমা বাঁধা আছে 'জামীল' বিশেষণের মধ্যেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Still Standing?",
          "bn": "মানসূখ, নাকি এখনো বহাল?"
        },
        "p": [
          {
            "en": "Here the commentators genuinely divide. At-Tabari reports that a group of the people of interpretation called the verse mansukh, abrogated. Through his chain to Qatada: that was abrogated afterwards, and Allah commanded him to fight them until they bear witness that there is no god but Allah and that Muhammad is His servant and messenger. Through his chain to ad-Dahhak: this verse, 43:89, the command to turn away from the idolaters, and 45:14, tell those who believe to forgive, were all commanded to the Prophet ﷺ until fighting was commanded, which abrogated them all, and he cites 9:5.",
            "bn": "এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে। তাবারী জানান, তাফসীরবিদদের একটি দল আয়াতটিকে মানসূখ, অর্থাৎ রহিত বলেছেন। কাতাদা থেকে তাঁর সনদে: পরে এ হুকুম রহিত হয়। আল্লাহ তাঁকে হুকুম দেন তাদের সঙ্গে লড়াই করতে, যতক্ষণ না তারা সাক্ষ্য দেয় যে আল্লাহ ছাড়া কোনো ইলাহ নেই আর মুহাম্মাদ তাঁর বান্দা ও রাসূল। দাহহাক থেকে তাঁর সনদে: এ আয়াত, ৪৩:৮৯, মুশরিকদের থেকে মুখ ফেরানোর হুকুম আর ৪৫:১৪ আয়াতের ঈমানদারদের মাফ করতে বলার হুকুম, সবই নবী ﷺ-কে দেওয়া হয়েছিল লড়াইয়ের হুকুম আসা পর্যন্ত। সে হুকুম এগুলো সব রহিত করে দেয়। প্রমাণ হিসেবে তিনি ৯:৫ আয়াত আনেন।"
          },
          {
            "en": "Others give the same view in fewer words. Mujahid, in at-Tabari: this was before fighting. Sufyan ibn 'Uyaynah, also in at-Tabari: this was before jihad was revealed. Al-Baghawi states it flatly: the verse of fighting abrogated it. Al-Qurtubi writes that it was later abrogated by the sword, and reports Qatada naming the abrogating words, seize them and kill them wherever you come upon them. Ibn Kathir quotes Mujahid, Qatada and others, this was before fighting, and agrees, because the surah is Makkan and fighting was prescribed only after the Hijrah.",
            "bn": "অন্যরা একই মত বলেন আরও সংক্ষেপে। তাবারীর বর্ণনায় মুজাহিদ বলেন: এটা লড়াইয়ের আগের কথা। সুফিয়ান ইবন উয়াইনা, তাও তাবারীর বর্ণনায়: জিহাদের হুকুম নাযিলের আগে এটা ছিল। বাগাভী সোজাসুজি বলেন, লড়াইয়ের আয়াত একে রহিত করেছে। কুরতুবী লেখেন, পরে তরবারির হুকুম একে রহিত করে। কাতাদা থেকে তিনি রহিতকারী শব্দগুলোও উল্লেখ করেন: তাদের ধরো আর যেখানে পাও হত্যা করো। ইবন কাসীর মুজাহিদ, কাতাদা ও অন্যদের কথা আনেন, এটা লড়াইয়ের আগের হুকুম। তিনি তাতে সায় দেন। কারণ সূরাটি মক্কী, আর লড়াইয়ের বিধান এসেছে হিজরতের পরে।"
          },
          {
            "en": "The other view is recorded by al-Qurtubi, introduced with qila: the verse is not abrogated, for it commands pardon in the Prophet's ﷺ own right, in what lay between him and them. As-Sa'di, as above, keeps the command standing with its limit. The sources set the two views down without settling them, and this article does the same. It reports how commentators relate verses to each other, and it licenses nothing against any living person or community.",
            "bn": "উল্টো মতটি কুরতুবী আনেন 'বলা হয়' দিয়ে: আয়াতটি রহিত নয়। কারণ এখানে মাফের হুকুম নবী ﷺ-এর নিজের হকের ব্যাপারে, তাঁর আর তাদের মধ্যকার বিষয়ে। সা'দী, আগেই দেখা গেছে, হুকুমটিকে তার সীমাসহ বহাল রাখেন। উৎসগুলো দুটি মতই পাশাপাশি রেখে দিয়েছে, কোনো মীমাংসা করেনি। এ প্রবন্ধও তা-ই করছে। তাফসীরকারেরা আয়াতের সঙ্গে আয়াতের সম্পর্ক কীভাবে দেখেছেন, এখানে শুধু সেটুকুই বলা হলো। এ থেকে আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুই বৈধ হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon With the Reckoning in View",
          "bn": "হিসাবের দিন চোখে রেখে মাফ"
        },
        "p": [
          {
            "en": "Read back to front, the verse explains its own command. Ma'arif al-Qur'an sets out the reasoning: the reckoning does not come in full in this world, its time is fixed at the Hour, and so the better course is to overlook. At-Tabari's be content with it says the same from the other side, and as-Sa'di's whatever is coming is near shortens the wait. No fetched commentary attaches a sound hadith to this verse; the words at-Tabari and al-Qurtubi ascribe to the Prophet ﷺ here come without a checkable source or grading, so they are not quoted.",
            "bn": "শেষ থেকে শুরুর দিকে পড়লে আয়াত নিজেই নিজের হুকুমের কারণ বলে দেয়। মাআরিফুল কুরআন যুক্তিটা সাজায় এভাবে: দুনিয়ায় হিসাব পুরোপুরি মেটে না, তার সময় বাঁধা কিয়ামতে, তাই উপেক্ষা করাই ভালো পথ। তাবারীর 'কিয়ামতকেই যথেষ্ট মনে করো' কথাটা একই কথা বলে অন্য দিক থেকে। আর সা'দীর 'যা আসছে তা কাছেই' অপেক্ষাটাকে ছোট করে দেয়। এ আয়াতের সঙ্গে কোনো সহীহ হাদীস সংগৃহীত তাফসীরগুলোর কোনোটিতে যুক্ত নেই। তাবারী ও কুরতুবী এখানে নবী ﷺ-এর নামে যে কথা আনেন, তার যাচাইযোগ্য সূত্র বা মান দেওয়া নেই, তাই তা উদ্ধৃত করা হলো না।"
          },
          {
            "en": "For a reader today the verse sets out a sequence rather than a mood. Creation has a purpose, the purpose calls for a reckoning, and the reckoning has a day. Someone who has been wronged can therefore turn aside without pretending nothing happened. As-Sa'di's definition keeps that turning honest, since a beautiful pardon carries no rancour and no harm in word or deed. The next verse, 15:86, names the Lord al-Khallaq al-'Alim, the Creator who knows, and the verses after it carry the consolation further.",
            "bn": "আজকের পাঠকের সামনে আয়াতটি কোনো মনের অবস্থা নয়, একটা ধারাবাহিকতা রাখে। সৃষ্টির উদ্দেশ্য আছে। সে উদ্দেশ্যের দাবি হিসাব। আর হিসাবের একটা দিন ঠিক করা আছে। তাই যার উপর অন্যায় হয়েছে, সে কিছুই ঘটেনি এমন ভান না করেও সরে দাঁড়াতে পারে। সা'দীর সংজ্ঞা এই সরে দাঁড়ানোকে খাঁটি রাখে। সুন্দর মাফে মনে বিদ্বেষ থাকে না, কথায় বা কাজে কষ্ট দেওয়াও থাকে না। পরের আয়াত ১৫:৮৬ রবকে বলে আল খাল্লাকুল আলীম, যিনি সৃষ্টি করেন এবং সব জানেন। তার পরের আয়াতগুলো সান্ত্বনাকে আরও এগিয়ে নেয়।"
          }
        ]
      }
    ]
  },
  "15:88": {
    "sections": [
      {
        "h": {
          "en": "Given First, Then Told",
          "bn": "আগে দান, তারপর নির্দেশ"
        },
        "p": [
          {
            "en": "Once the account of the people of al-Hijr closes at 15:84, the surah turns to the Prophet ﷺ himself. 15:85 tells him to forgive graciously, 15:86 names his Lord the Knowing Creator, and 15:87 reminds him: We have certainly given you seven of the oft-repeated verses and the great Qur'an. This verse follows at once, fifteen Arabic words carrying three commands. Do not stretch your eyes toward what We have given some pairs of them to enjoy. Do not grieve over them. And lower your wing to the believers.",
            "bn": "হিজরবাসীদের কাহিনি ১৫:৮৪ আয়াতে শেষ হওয়ার পর সূরাটি ফিরে আসে নবী ﷺ-এর দিকে। ১৫:৮৫ আয়াত তাঁকে সুন্দরভাবে ক্ষমা করতে বলে, ১৫:৮৬ আয়াত জানায় তাঁর রব মহাস্রষ্টা, সর্বজ্ঞ। ১৫:৮৭ আয়াত মনে করিয়ে দেয়: আমি তোমাকে দিয়েছি বারবার পঠিত সাতটি আয়াত আর মহা কুরআন। তার পরপরই এই আয়াত। আরবিতে পনেরো শব্দ, তাতে তিনটি হুকুম। তাদের কিছু দলকে যা ভোগ করতে দিয়েছি, সেদিকে চোখ বাড়িয়ে দিয়ো না। তাদের জন্য দুঃখ কোরো না। আর মুমিনদের জন্য তোমার ডানা নামিয়ে দাও।"
          },
          {
            "en": "Two of the commentaries consulted for this verse read it together with its neighbour. The abridged English Ibn Kathir takes 15:87 and 15:88 as one passage and reads the second through the first: since We have given you the Grand Qur'an, do not look at this world and its attractions. Ma'arif al-Qur'an groups 15:87 to 15:93, but its discussion goes to al-Fatihah and to the questioning in 15:92, and it says nothing on this verse, so it is not used below. Everything else comes from commentary on 15:88 itself.",
            "bn": "এই আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার দুটি একে পাশের আয়াতের সঙ্গে মিলিয়ে পড়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ১৫:৮৭ ও ১৫:৮৮ আয়াতকে একটি অংশ ধরে, আর দ্বিতীয়টিকে পড়ে প্রথমটির আলোয়: যেহেতু তোমাকে মহা কুরআন দিয়েছি, তাই দুনিয়া আর তার চাকচিক্যের দিকে তাকিয়ো না। মাআরিফুল কুরআন ১৫:৮৭ থেকে ১৫:৯৩ পর্যন্ত একসঙ্গে ধরেছে। কিন্তু তার আলোচনা সূরা ফাতিহা আর ১৫:৯২ আয়াতের জিজ্ঞাসাবাদ নিয়ে, এই আয়াত নিয়ে সেখানে কিছু নেই। তাই নিচে তা ব্যবহার হয়নি। বাকি সব কথা এসেছে সরাসরি ১৫:৮৮ আয়াতের তাফসীর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Stare That Wants",
          "bn": "যে দৃষ্টি পেতে চায়"
        },
        "p": [
          {
            "en": "La tamuddanna 'aynayka: do not extend your two eyes. The verb is emphatic and the eyes are dual. At-Tabari explains the idiom from ordinary Arabic: one says a man stretched his eye toward another's wealth when he desired it, wished for it and wanted it. So he paraphrases the command as: do not wish, O Muhammad, for the finery of this world that We made an enjoyment for the wealthy of your people. The Muyassar joins the two acts into one: do not look with your eyes and wish.",
            "bn": "লা তামুদ্দান্না আইনাইকা: তোমার দুই চোখ বাড়িয়ে দিয়ো না। ক্রিয়াটি জোরালো, আর চোখ দ্বিবচনে। তাবারী আরবদের সাধারণ কথার ধরন থেকে বাগধারাটি বোঝান। কেউ অন্যের সম্পদের দিকে চোখ বাড়াল, এ কথা বলা হয় তখন, যখন সে তা কামনা করে, পাওয়ার আশা করে, মনে মনে চায়। তাই তিনি হুকুমটি এভাবে বলেন: হে মুহাম্মাদ, তোমার জাতির ধনীদের ভোগের জন্য দুনিয়ার যে সাজসজ্জা দিয়েছি, তা পাওয়ার আশা কোরো না। মুয়াসসার দুটি কাজকে একটি হুকুমে মিলিয়ে বলে: চোখ তুলে তাকিয়ে তা কামনা কোরো না।"
          },
          {
            "en": "So the look forbidden here is not a glance. It is the stare that wants. As-Sa'di draws the line at an admiration that carries a person into filling his thoughts with worldly pleasures, the ones the luxurious enjoy and the ignorant are taken in by. At-Tabari and Ibn Kathir both carry a report from Ibn Abbas, through al-Awfi, that widens the address: a man is forbidden to wish for his companion's wealth. The verse speaks to the Prophet ﷺ, and through that reading it reaches every reader who watches a neighbour's plenty.",
            "bn": "তাহলে এখানে যে তাকানো নিষেধ, তা এক পলকের দেখা নয়। তা এমন দৃষ্টি, যা পেতে চায়। সা'দী সীমাটা টানেন সেই মুগ্ধতায়, যা মানুষকে দুনিয়ার ভোগবিলাসের চিন্তায় ডুবিয়ে দেয়। এসব ভোগ করে বিলাসী লোকেরা, আর এতেই ধোঁকা খায় অজ্ঞরা। তাবারী ও ইবন কাসীর দুজনেই আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর একটি কথা এনেছেন, যা সম্বোধনকে প্রশস্ত করে দেয়: মানুষকে নিষেধ করা হয়েছে তার সঙ্গীর সম্পদ কামনা করতে। আয়াতের সম্বোধন নবী ﷺ-কে। কিন্তু এই ব্যাখ্যার পথ ধরে তা পৌঁছে যায় প্রত্যেক পাঠকের কাছে, যে প্রতিবেশীর প্রাচুর্যের দিকে তাকিয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Pairs of Them, the Rich",
          "bn": "তাদের জোড়া, অর্থাৎ ধনীরা"
        },
        "p": [
          {
            "en": "Azwajan minhum is rendered in the translation shown as categories of them, and the commentators split over its reference. Al-Baghawi and the Muyassar gloss it as asnaf, kinds, and name them as kinds of the disbelievers. Mujahid, in at-Tabari's chain, gives three words: the rich, the likes, the similars. Al-Qurtubi explains why wealthy people should be called azwaj at all: they are likes of one another in blessing, each matching the other in riches, so they are pairs. Ibn Kathir keeps Mujahid's first word alone: they are the rich.",
            "bn": "আযওয়াজাম মিনহুম, অনুবাদে যার অর্থ দেওয়া হয়েছে তাদের বিভিন্ন দল। শব্দটি কাদের দিকে ইশারা করে, সে নিয়ে তাফসীরকারদের কথা এক নয়। বাগাভী ও মুয়াসসার এর অর্থ করেন আসনাফ, অর্থাৎ নানা প্রকার, এবং বলেন এরা কাফিরদের নানা শ্রেণি। তাবারীর সনদে মুজাহিদ তিনটি শব্দ বলেন: ধনীরা, সমমানের লোকেরা, একে অপরের মতো লোকেরা। ধনীদের আযওয়াজ কেন বলা হলো, কুরতুবী তার কারণ দেখান। নিয়ামতে তারা একে অপরের মতো, সম্পদে একজন আরেকজনের জোড়া, তাই তারা আযওয়াজ। ইবন কাসীর মুজাহিদের প্রথম শব্দটিই রাখেন: তারা ধনী লোক।"
          },
          {
            "en": "At-Tabari holds both strands together: the wealthy of your people who do not believe in Allah and the Last Day, who take their enjoyment in this world, and behind whom lies a heavy punishment. The enjoyment itself sits in the verb matta'na, We gave them to enjoy. Ibn Kathir calls it the passing bloom, az-zahra al-faniya. The abridged English reads it beside 20:131, the near-parallel in Surah Ta-Ha, which adds that this bloom of worldly life is given to test them. Al-Qurtubi also names 20:131 as the same command.",
            "bn": "তাবারী দুটি ধারাকেই একসঙ্গে ধরেন: তোমার জাতির সেই ধনীরা, যারা আল্লাহ ও আখিরাতে ঈমান আনে না, দুনিয়াতে ভোগে মেতে থাকে, আর যাদের সামনে অপেক্ষা করছে কঠিন আযাব। ভোগের কথাটা আছে মাত্তা'না ক্রিয়ায়, অর্থাৎ আমি তাদের ভোগ করতে দিয়েছি। ইবন কাসীর একে বলেন আয-যাহরাতুল ফানিয়া, ঝরে যাওয়া ফুল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ একে পড়ে সূরা ত্বা-হার ২০:১৩১ আয়াতের পাশে। সেই প্রায়-সমান আয়াতে বাড়তি আছে যে দুনিয়ার জীবনের এই ফুল তাদের দেওয়া হয়েছে পরীক্ষার জন্য। কুরতুবীও ২০:১৩১ আয়াতকে একই হুকুম বলে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Rich by the Book",
          "bn": "কিতাবেই যার প্রাচুর্য"
        },
        "p": [
          {
            "en": "Why should the Prophet ﷺ not look? The commentators answer from the verse before. Ibn Kathir: be content, istaghni, with what Allah has given you of the great Qur'an, in place of the enjoyment and passing bloom they have. As-Sa'di uses the same word, naming the oft-repeated verses too. At-Tabari says that what awaits him in the Hereafter is better, on top of the honour already hastened to him in this world, the seven oft-repeated and the great Qur'an. Al-Baghawi reports, as it is said, that the verse is joined to the one before it.",
            "bn": "নবী ﷺ কেন তাকাবেন না? তাফসীরকারেরা উত্তর খোঁজেন আগের আয়াতে। ইবন কাসীর বলেন: আল্লাহ তোমাকে যে মহা কুরআন দিয়েছেন, তা নিয়েই অভাবমুক্ত থাকো, তাদের ভোগ আর ঝরে যাওয়া ফুলের দরকার নেই। সা'দী একই শব্দ ইস্তাগনি ব্যবহার করেন, সঙ্গে বারবার পঠিত আয়াতগুলোর নামও নেন। তাবারী বলেন, আখিরাতে তাঁর জন্য যা আছে তা এর চেয়ে ভালো। তার ওপর দুনিয়াতেই তাঁকে আগাম সম্মান দেওয়া হয়েছে, বারবার পঠিত সাতটি আয়াত আর মহা কুরআন। বাগাভী 'বলা হয়' বলে উল্লেখ করেন যে আয়াতটি আগের আয়াতের সঙ্গে যুক্ত।"
          },
          {
            "en": "At-Tabari then quotes a saying: whoever is given the Qur'an and thinks that anyone was given something better than what he was given has made great what is small and made small what is great. Al-Qurtubi puts the same thought in his own words. Allah has made the Prophet ﷺ rich through the Qur'an beyond what is in people's hands. The one who does not count himself rich by the Qur'an he holds, until his gaze rises toward the world's ornaments while he has knowledge of his Lord, is the one he means by not of us.",
            "bn": "এরপর তাবারী একটি উক্তি উদ্ধৃত করেন: যাকে কুরআন দেওয়া হয়েছে, সে যদি মনে করে অন্য কাউকে তার চেয়ে ভালো কিছু দেওয়া হয়েছে, তবে সে ছোটকে বড় বানাল আর বড়কে ছোট। কুরতুবী একই কথা বলেন নিজের ভাষায়। আল্লাহ নবী ﷺ-কে কুরআন দিয়ে মানুষের হাতে যা আছে তা থেকে অমুখাপেক্ষী করেছেন। কাছে কুরআন থাকতেও যে নিজেকে তা দিয়ে ধনী মনে করে না, রবের পরিচয় জেনেও যার দৃষ্টি দুনিয়ার চাকচিক্যের দিকে উঠে যায়, কুরতুবীর মতে 'আমাদের দলভুক্ত নয়' কথাটি তার সম্পর্কেই।"
          },
          {
            "en": "That phrase comes from a hadith. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all report that Sufyan ibn Uyaynah read it through this verse, taking yataghanna to mean being made free of need. Sahih al-Bukhari 7527 has it from Abu Hurayrah, in this translation: \"Whoever does not recite Qur'an in a nice voice is not from us,\" and others added, \"to recite it aloud.\" Al-Bukhari placed it in his Sahih. Al-Qurtubi adopts Ibn Uyaynah's reading. Ibn Kathir calls it a sound interpretation in itself, but not what the hadith intends. The two are left as they stand.",
            "bn": "কথাটি একটি হাদিসের। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই জানান, সুফিয়ান ইবন উয়াইনা হাদিসটিকে এই আয়াতের আলোয় পড়তেন। ইয়াতাগান্না শব্দের অর্থ তিনি নিতেন অভাবমুক্ত হওয়া। সহীহ বুখারীর ৭৫২৭ নম্বরে আবু হুরায়রা (রাঃ) থেকে তা আছে, অনুবাদে: \"যে সুন্দর কণ্ঠে কুরআন পড়ে না, সে আমাদের দলভুক্ত নয়,\" আর অন্যরা যোগ করেছেন, \"তা উচ্চস্বরে পড়া।\" বুখারী একে তাঁর সহীহ গ্রন্থে রেখেছেন। কুরতুবী ইবন উয়াইনার ব্যাখ্যাই গ্রহণ করেন। ইবন কাসীর বলেন, ব্যাখ্যাটি নিজে সঠিক, তবে হাদিসের উদ্দেশ্য এটা নয়। দুটি মতই যেমন আছে তেমন রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief Over What, Exactly",
          "bn": "দুঃখটা আসলে কীসের"
        },
        "p": [
          {
            "en": "Wa la tahzan 'alayhim: and do not grieve over them. Over what, the commentators do not agree. One line keeps the grief tied to the wealth. At-Tabari reads it as: do not grieve over what they were given to enjoy and had hastened to them, for yours in the Hereafter is better. Al-Baghawi reads it as: do not be distressed at what you missed of sharing their world with them. Al-Qurtubi lists it as one view, under it is said.",
            "bn": "ওয়া লা তাহযান আলাইহিম: আর তাদের জন্য দুঃখ কোরো না। কীসের দুঃখ, তা নিয়ে তাফসীরকারেরা একমত নন। একটি ধারা দুঃখটাকে সম্পদের সঙ্গেই বেঁধে রাখে। তাবারীর পাঠে এর অর্থ: তাদের যা ভোগ করতে দেওয়া হয়েছে, যা তারা দুনিয়াতেই আগাম পেয়ে গেছে, তার জন্য দুঃখ কোরো না, কারণ আখিরাতে তোমার জন্য যা আছে তা আরও ভালো। বাগাভীর পাঠে: দুনিয়াতে তাদের সঙ্গে ভাগ বসাতে না পারায় যা হাতছাড়া হয়েছে, তার জন্য মন খারাপ কোরো না। কুরতুবী 'বলা হয়' বলে একে কয়েকটি মতের একটি হিসেবে উল্লেখ করেন।"
          },
          {
            "en": "The other line turns the grief toward the people themselves. The Muyassar: do not grieve over their disbelief. Al-Qurtubi's first reading: do not grieve over the idolaters if they do not believe; and a third: do not grieve over them if they end in punishment. The abridged English Ibn Kathir: do not upset yourself with regret for their rejection of you. As-Sa'di reads it this way too, and adds that in the believers the Prophet ﷺ has the best replacement and the finest compensation. One reading forbids the grief of missing out, the other the grief of a caller refused. Both are kept.",
            "bn": "অন্য ধারাটি দুঃখকে ফিরিয়ে দেয় মানুষগুলোর দিকেই। মুয়াসসার বলে: তাদের কুফরির জন্য দুঃখ কোরো না। কুরতুবীর প্রথম ব্যাখ্যা: মুশরিকরা ঈমান না আনলে তাদের জন্য দুঃখ কোরো না। তাঁর তৃতীয় ব্যাখ্যা: তারা আযাবের দিকে গেলে তাদের জন্য দুঃখ কোরো না। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে: তারা তোমাকে প্রত্যাখ্যান করেছে বলে আক্ষেপে নিজেকে কষ্ট দিয়ো না। সা'দীও এভাবেই পড়েন, আর যোগ করেন যে মুমিনদের মধ্যেই নবী ﷺ-এর জন্য আছে সবচেয়ে ভালো বদল, সবচেয়ে উত্তম প্রতিদান। একটি পাঠ নিষেধ করে বঞ্চিত হওয়ার দুঃখ, অন্যটি প্রত্যাখ্যাত দাঈর দুঃখ। দুটিই রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bird Over Its Chick",
          "bn": "ছানার ওপর পাখির ডানা"
        },
        "p": [
          {
            "en": "Wa-khfid janahaka lil-mu'minin: and lower your wing to the believers. At-Tabari gives the plain sense: be soft toward those who believed in you and followed you and your word, bring them near, do not be harsh with them or rough. Allah, he says, is commanding him to gentleness with the believers. Al-Qurtubi gives the image behind it. When a bird gathers its chick to itself, it spreads its wing and then closes it over the chick, and this was made a description of a person drawing his followers close.",
            "bn": "ওয়াখফিদ জানাহাকা লিল মু'মিনীন: আর মুমিনদের জন্য তোমার ডানা নামিয়ে দাও। তাবারী সোজা অর্থটা দেন: যারা তোমার ওপর ঈমান এনেছে, তোমাকে আর তোমার কথাকে মেনে চলেছে, তাদের প্রতি নরম হও। তাদের কাছে টেনে নাও, তাদের সঙ্গে রূঢ় বা কঠোর হয়ো না। তাঁর ভাষায়, আল্লাহ এখানে মুমিনদের প্রতি কোমলতার হুকুম দিচ্ছেন। কুরতুবী শব্দের পেছনের ছবিটা দেখান। পাখি যখন ছানাকে নিজের কাছে টানে, ডানা মেলে দিয়ে তারপর ছানার ওপর গুটিয়ে আনে। মানুষ যখন অনুসারীদের কাছে টেনে নেয়, তার বর্ণনায় এই ছবিটাই ব্যবহার হয়েছে।"
          },
          {
            "en": "At-Tabari, al-Qurtubi and al-Baghawi all add that a person's two wings are his two sides, and at-Tabari and al-Qurtubi point to 20:22, where Musa (AS) is told to press his hand to his side. Al-Qurtubi notes that a man is called lowered of wing when he is calm and dignified, and quotes a line of verse in which a leader stretches his wing over a sick brother, glossing it as humility and softness. As-Sa'di says: soften your side toward them and make your character beautiful for them, out of love, honour and warmth.",
            "bn": "তাবারী, কুরতুবী ও বাগাভী তিনজনেই যোগ করেন, মানুষের দুই ডানা মানে তার দুই পাশ। তাবারী ও কুরতুবী দেখান ২০:২২ আয়াত, যেখানে মূসা (আঃ)-কে বলা হয়েছে হাত পাশে চেপে ধরতে। কুরতুবী বলেন, কাউকে ডানা-নামানো মানুষ বলা হয় যখন সে শান্ত, ধীরস্থির। তিনি একটি কবিতার চরণও আনেন, যেখানে এক নেতা অসুস্থ ভাইয়ের ওপর ডানা মেলে দেয়। তাঁর ব্যাখ্যায় এর অর্থ বিনয় আর কোমলতা। সা'দী বলেন: তাদের প্রতি তোমার পাশ নরম করো, তাদের সঙ্গে আচরণ সুন্দর করো, ভালোবাসা, সম্মান আর আন্তরিকতা নিয়ে।"
          },
          {
            "en": "The Muyassar says simply: be humble toward the believers. The abridged English Ibn Kathir sets 26:215 beside it, lower your wing to the believers who follow you, and 9:128, which describes the Messenger as grieved by what burdens them, eager for them, kind and merciful. Read in its place, the verse moves the Prophet's attention from what others enjoy to the people already at his side. As-Sa'di's best replacement is the hinge between the second command and the third.",
            "bn": "মুয়াসসার সোজাসুজি বলে: মুমিনদের প্রতি বিনয়ী হও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ পাশে রাখে ২৬:২১৫ আয়াত, যেখানে বলা হয়েছে যে মুমিনরা তোমার অনুসরণ করে তাদের জন্য ডানা নামিয়ে দাও। সঙ্গে রাখে ৯:১২৮ আয়াত, যেখানে রাসূলের বর্ণনা: তাদের কষ্ট তাঁর কাছে ভারী, তিনি তাদের কল্যাণের জন্য ব্যাকুল, দয়ালু ও মেহেরবান। নিজের জায়গায় রেখে পড়লে দেখা যায়, আয়াতটি নবী ﷺ-এর মনোযোগ অন্যের ভোগ থেকে সরিয়ে আনে পাশে থাকা মানুষগুলোর দিকে। মুমিনরাই সবচেয়ে ভালো বদল, সা'দীর এই কথাটিই আয়াতের দ্বিতীয় আর তৃতীয় হুকুমের মাঝখানের সেতু।"
          }
        ]
      },
      {
        "h": {
          "en": "Look Toward Those Below",
          "bn": "নিচের দিকে তাকান"
        },
        "p": [
          {
            "en": "Al-Baghawi attaches a hadith to this verse with his own chain, running through Waki' and al-A'mash to Abu Salih and Abu Hurayrah. Sahih Muslim 2963 carries it through the same line, from Waki' and Abu Mu'awiya from al-A'mash, and in this translation reads whole: \"Look at those who stand at a lower level than you but don't look at those who stand at a higher level than you, for that is better-suited that you do not disparage Allah's favors.\" Muslim placed it in his Sahih.",
            "bn": "বাগাভী নিজের সনদে এই আয়াতের সঙ্গে একটি হাদিস জুড়ে দেন। সনদটি ওয়াকী ও আ'মাশ হয়ে পৌঁছেছে আবু সালিহ ও আবু হুরায়রা (রাঃ) পর্যন্ত। সহীহ মুসলিমের ২৯৬৩ নম্বরে হাদিসটি আছে একই ধারায়, ওয়াকী ও আবু মুআবিয়া থেকে, তাঁরা আ'মাশ থেকে। অনুবাদে পুরো হাদিসটি এই: \"তোমাদের চেয়ে যারা নিচে আছে তাদের দিকে তাকাও, আর যারা তোমাদের ওপরে আছে তাদের দিকে তাকিয়ো না। কারণ আল্লাহর নিয়ামতকে তুচ্ছ না ভাবার জন্য এটাই বেশি উপযোগী।\" ইমাম মুসলিম একে তাঁর সহীহ গ্রন্থে রেখেছেন।"
          },
          {
            "en": "Notice what the hadith protects. It does not ask anyone to look down on those with less. It asks the eye to look at them so that the heart stops despising what Allah has already given. That is the same work 15:88 does with 15:87 before it: know the gift, then stop measuring it against someone else's. Al-Baghawi also carries a second report, through Ibn al-Mubarak, against envying a sinner his blessing; unconfirmed in the collections checked, it is not quoted.",
            "bn": "হাদিসটি কী রক্ষা করে, খেয়াল করুন। যাদের কম আছে, তাদের ছোট চোখে দেখতে এখানে বলা হয়নি। বলা হয়েছে তাদের দিকে তাকাতে, যাতে আল্লাহ আগেই যা দিয়েছেন, অন্তর তাকে তুচ্ছ ভাবা বন্ধ করে। ১৫:৮৭ আয়াতের পর ১৫:৮৮ আয়াতও একই কাজ করে: আগে দানটা চেনো, তারপর অন্যের দানের সঙ্গে মাপামাপি থামাও। বাগাভী ইবনুল মুবারকের সূত্রে আরেকটি বর্ণনাও আনেন, যাতে গুনাহগারের নিয়ামত দেখে ঈর্ষা করতে নিষেধ আছে। এখানে যাচাই করা হাদিসগ্রন্থগুলোতে সেটি নিশ্চিত হয়নি, তাই উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gaze, Not a Grudge",
          "bn": "দৃষ্টির কথা, বিদ্বেষের নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi says the verse calls for restraint from constantly craving the world's goods and for turning to worshipping the Lord. Then he stops the reading from going too far. There is no monasticism in the religion of Muhammad ﷺ, he writes; Allah laid down an easy, upright way, free of hardship and light on people, which takes from human nature its appetites and returns to Allah with a sound heart. So the verse does not declare wealth evil, and it does not declare the wealthy contemptible.",
            "bn": "কুরতুবী বলেন, আয়াতটি দুনিয়ার সম্পদের জন্য সারাক্ষণ লালায়িত থাকা থেকে বিরত থাকতে বলে, আর বলে রবের ইবাদতে মন দিতে। তারপর তিনি ব্যাখ্যাটিকে বাড়াবাড়িতে যেতে দেন না। তিনি লেখেন, মুহাম্মাদ ﷺ-এর দ্বীনে বৈরাগ্য নেই। আল্লাহ দিয়েছেন সহজ, সরল পথ, যাতে কষ্টের বোঝা নেই, মানুষের জন্য তা হালকা। মানুষ তার স্বভাবের চাহিদা থেকে নেয়, আবার সুস্থ অন্তর নিয়ে আল্লাহর কাছে ফেরে। তাই এই আয়াত সম্পদকে মন্দ বলে না, ধনীদেরও তুচ্ছ বলে না।"
          },
          {
            "en": "This needs saying plainly. The verse describes particular people of the Prophet's time, the wealthy who did not believe, and commands the Prophet ﷺ about his own eyes and his own grief. It speaks only of what it names and licenses nothing against any living person or community: no contempt for the rich, no suspicion of anyone who has more, no coldness toward those who do not share one's faith. Ibn Abbas's reading makes the same point. What is forbidden is the wish inside the one who watches, not anything in the one who is watched.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর সময়ের নির্দিষ্ট কিছু মানুষের কথা বলে, যারা ধনী ছিল কিন্তু ঈমান আনেনি। আর হুকুম দেয় নবী ﷺ-কে, তাঁর নিজের চোখ ও নিজের দুঃখ নিয়ে। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। ধনীদের তুচ্ছ করার অনুমতি নেই, যার বেশি আছে তাকে সন্দেহ করার অনুমতি নেই, ভিন্ন বিশ্বাসের মানুষের প্রতি রূঢ় হওয়ারও না। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও একই কথা বলে। নিষেধ তার ভেতরের কামনায়, যে তাকিয়ে থাকে। যার দিকে তাকানো হয়, তার কোনো কিছুতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning the Energy Homeward",
          "bn": "শক্তিটা ঘরের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "What follows is reflection, not commentary. The stretched eye is easier than ever to practise. A screen puts other people's homes, holidays and incomes in front of us all day, and comparison rarely feels like a sin while it is happening. It feels like noticing. Yet it quietly spends something. The heart that keeps an account of what others enjoy has less left over for what it was given, and often less patience for the people who share its table.",
            "bn": "এখান থেকে যা বলা হচ্ছে তা ভাবনা, তাফসীর নয়। চোখ বাড়িয়ে দেওয়ার অভ্যাস আজ আগের যেকোনো সময়ের চেয়ে সহজ। মোবাইলের পর্দা সারাদিন অন্যের বাড়ি, ছুটি আর আয় চোখের সামনে এনে রাখে। তুলনা করার সময় সেটাকে গুনাহ মনে হয় না, মনে হয় শুধু দেখছি। তবু চুপিচুপি কিছু একটা খরচ হয়ে যায়। অন্যের ভোগের হিসাব রাখতে রাখতে অন্তরের কাছে নিজের পাওয়া জিনিসের জন্য কম জায়গা থাকে। যারা একই দস্তরখানে বসে, তাদের জন্য সবরও প্রায়ই কমে আসে।"
          },
          {
            "en": "The verse does not only forbid; it redirects. The same attention that was stretching outward is sent back to the believers close by, as a lowered wing: a softer word, a nearer seat, a harshness not spoken. Before the command, it names the gift, so the reader has something to be rich in. The practical test may be simple. When I notice myself measuring, I can name one thing I was given, and then turn to one person near me and be gentle with them.",
            "bn": "আয়াতটি শুধু নিষেধ করে না, পথও ঘুরিয়ে দেয়। যে মনোযোগ বাইরের দিকে ছুটছিল, তাকে ফিরিয়ে আনে কাছের মুমিনদের দিকে, নামানো ডানার রূপে। একটু নরম কথা, একটু কাছে বসা, মুখে আসা কঠিন কথাটা না বলা। হুকুমের আগেই আয়াত দানের কথা মনে করিয়ে দিয়েছে, যাতে পাঠকের কাছে ধনী হওয়ার মতো কিছু থাকে। হয়তো বাস্তব পরীক্ষাটা সহজ। যখন টের পাই আমি মাপামাপি করছি, তখন নিজের পাওয়া একটা জিনিসের নাম নিতে পারি। তারপর কাছের একজন মানুষের দিকে ফিরে তার সঙ্গে নরম হতে পারি।"
          }
        ]
      }
    ]
  },
  "15:91": {
    "sections": [
      {
        "h": {
          "en": "A Warner and Those He Warns",
          "bn": "সতর্ককারী আর যাদের তিনি সতর্ক করেন"
        },
        "p": [
          {
            "en": "Alladhina ja'alu al-Qur'ana 'idin: those who have made the Qur'an into portions. Four words, and none of them stands on its own. In 15:89 the Prophet ﷺ is told to say, I am the clear warner. Then 15:90 opens a comparison, kama anzalna 'ala al-muqtasimin, just as We sent down on the dividers, and this verse says who the dividers are. Two verses later comes an oath: by your Lord, We will surely question them all about what they used to do (15:92 and 15:93).",
            "bn": "আল্লাযীনা জাআলুল কুরআনা ইদীন: যারা কুরআনকে ভাগ ভাগ করে ফেলেছে। মাত্র চারটি শব্দ, তবে কোনোটাই একা দাঁড়িয়ে নেই। ১৫:৮৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, আমি তো স্পষ্ট সতর্ককারী। এরপর ১৫:৯০ আয়াত একটা তুলনা শুরু করে: কামা আনযালনা আলাল মুকতাসিমীন, যেমন আমি নাযিল করেছিলাম বিভক্তকারীদের উপর। এই বিভক্তকারী কারা, আমাদের আয়াতটি সেটাই জানায়। দুই আয়াত পরেই আসে শপথ: তোমার রবের কসম, তারা যা করত সে সম্পর্কে আমি তাদের সবাইকে অবশ্যই জিজ্ঞেস করব (১৫:৯২ ও ১৫:৯৩)।"
          },
          {
            "en": "Al-Qurtubi gives the grammar two ways. His first statement is that the verse is a description of al-muqtasimin, the people named at the end of 15:90. He then adds, under the words it is said, that it may be a subject whose predicate is la-nas'alannahum in 15:92, so that the sense runs: those who made the Qur'an into pieces, We will surely question them. At-Tabari reads the whole run as one instruction: Allah told His Prophet ﷺ to let a people who had done this to the Qur'an know that he was a warner to them of a punishment like the one sent down on the dividers.",
            "bn": "কুরতুবী বাক্যের গঠন দুইভাবে দেখান। তাঁর প্রথম কথা: আয়াতটি মুকতাসিমীনের পরিচয়, যাদের নাম ১৫:৯০ আয়াতের শেষে এসেছে। তারপর 'বলা হয়' কথাটি জুড়ে তিনি আরেকটি সম্ভাবনা আনেন। আয়াতটি হতে পারে উদ্দেশ্য, আর তার বিধেয় ১৫:৯২ আয়াতের লানাসআলান্নাহুম। তখন অর্থ দাঁড়ায়: যারা কুরআনকে টুকরো টুকরো করেছে, তাদের আমি অবশ্যই জিজ্ঞেস করব। তাবারী পুরো অংশটাকে পড়েন একটিমাত্র নির্দেশ হিসেবে। আল্লাহ তাঁর নবী ﷺ-কে বললেন, যে লোকেরা কুরআনের সঙ্গে এমন আচরণ করেছে তাদের জানিয়ে দাও, বিভক্তকারীদের উপর যেমন শাস্তি নেমেছিল, তেমন শাস্তি সম্পর্কে তিনি তাদের সতর্ককারী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Kept in Pieces",
          "bn": "টুকরো করে রাখা কিতাব"
        },
        "p": [
          {
            "en": "The first answer is that the verse means the People of the Book. Ibn Kathir opens with it: they split up the books sent down to them, believing in some and disbelieving in some. He then cites al-Bukhari, and the report is in al-Bukhari's Sahih, number 4705, from Ibn Abbas: \"Those who have made their Scripture into parts are the people of the Scripture who divided it into portions and believed in a part of it and disbelieved the other.\" These are Ibn Abbas's own words of explanation, not words of the Prophet ﷺ.",
            "bn": "প্রথম জবাব হলো, আয়াতে আহলে কিতাবের কথা বলা হয়েছে। ইবন কাসীর এ কথা দিয়েই শুরু করেন। তাঁর ভাষায়, তাদের কাছে যে কিতাবগুলো নাযিল হয়েছিল তারা সেগুলোকে খণ্ড খণ্ড করেছিল, কিছু অংশে ঈমান এনেছিল আর কিছু অংশ অস্বীকার করেছিল। এরপর তিনি বুখারীর বর্ণনা আনেন। সহীহ বুখারীর ৪৭০৫ নম্বরে ইবন আব্বাস (রাঃ) বলেন: \"(আয়াতে যাদের কথা আছে, যারা কুরআনকে ভাগ ভাগ করেছে) তারা আহলে কিতাব। তারা একে খণ্ড খণ্ড করেছে, এর কিছু অংশে ঈমান এনেছে আর কিছু অংশ অস্বীকার করেছে।\" এ ব্যাখ্যা ইবন আব্বাস (রাঃ)-এর নিজের, নবী ﷺ-এর বাণী নয়।"
          },
          {
            "en": "The next report in al-Bukhari, number 4706, is Ibn Abbas on 15:90, and it names the two communities: \"They believed in part of it and disbelieved in the other, (and they) are the Jews and the Christians.\" Al-Bukhari gives both as reports in his Sahih. Ibn Kathir adds that Ibn Abi Hatim relates the same from Mujahid, Ikrima, Sa'id ibn Jubayr, al-Hasan and ad-Dahhak. Al-Baghawi's first gloss follows this line too, and he gives Mujahid's version in his own words: they are the Jews and the Christians, who divided their book, split it and altered it.",
            "bn": "বুখারীর পরের বর্ণনা, ৪৭০৫-এর ঠিক পরে ৪৭০৬ নম্বর, ১৫:৯০ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর কথা। সেখানে দুই সম্প্রদায়ের নাম এসেছে: \"তারা এর কিছু অংশে ঈমান এনেছে আর কিছু অংশ অস্বীকার করেছে, তারা ইহুদি ও খ্রিস্টান।\" বুখারী দুটি বর্ণনাই তাঁর সহীহ গ্রন্থে এনেছেন। ইবন কাসীর জানান, ইবন আবী হাতিম একই কথা বর্ণনা করেছেন মুজাহিদ, ইকরিমা, সাঈদ ইবন জুবাইর, হাসান ও দাহহাক থেকে। বাগাভীর প্রথম ব্যাখ্যাও এই পথেই চলে। মুজাহিদের মত তিনি এভাবে আনেন: তারা ইহুদি ও খ্রিস্টান, যারা নিজেদের কিতাবকে ভাগ করেছে, টুকরো করেছে এবং বদলে দিয়েছে।"
          },
          {
            "en": "Ad-Dahhak, in at-Tabari, gives the picture: they made their book into limbs like the limbs of a slaughtered camel. He joins it to two other passages, the wording of 23:53, that they cut their affair into pieces, each faction rejoicing in what it had, and the phrase divided their religion and became sects, found in 6:159 and 30:32. On this reading, Ibn Kathir's gloss says plainly, the verse speaks of their own revealed books, taken up by the piece rather than believed in as a whole.",
            "bn": "তাবারীর বর্ণনায় দাহহাক ছবিটা স্পষ্ট করেন। জবাই করা উটের অঙ্গপ্রত্যঙ্গের মতো তারা নিজেদের কিতাবকে টুকরো টুকরো করেছিল। এর সঙ্গে তিনি আরও দুটি জায়গা মিলিয়ে দেন। একটি ২৩:৫৩ আয়াতের ভাষা: তারা নিজেদের ব্যাপারটাকে খণ্ড খণ্ড করে ফেলল, প্রত্যেক দল নিজের কাছে যা আছে তা নিয়েই খুশি। অন্যটি সেই কথা, যা ৬:১৫৯ ও ৩০:৩২ আয়াতে আছে: তারা নিজেদের দীনকে ভাগ করে দলে দলে বিভক্ত হয়ে গেল। ইবন কাসীরের ব্যাখ্যা সোজাসুজি বলে, এই পাঠে আয়াতটি তাদের নিজেদের কাছে নাযিল হওয়া কিতাবের কথা বলছে। সেই কিতাব তারা পুরোটা মানেনি, বেছে বেছে টুকরো ধরে রেখেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Labels Thrown at a Message",
          "bn": "এক বাণীর গায়ে নানা তকমা"
        },
        "p": [
          {
            "en": "The second answer is that the verse means the polytheists of Quraysh and the Qur'an itself. At-Tabari relates it from Ata: they cut the Qur'an into parts, and some said a sorcerer, some a poet, some a madman, and that is al-'idun. Ibn Kathir gives Ata too and says the same is related from ad-Dahhak and others. Qatada, in at-Tabari, lists what they said of the Book: magic, poetry, the talk of a soothsayer, legends of the ancients. At-Tabari pauses on one word: Qatada said kahin, a soothsayer, where he means kahana, soothsaying.",
            "bn": "দ্বিতীয় জবাব হলো, আয়াতে কুরাইশের মুশরিকদের কথা বলা হয়েছে, আর কুরআন মানে এই কুরআনই। তাবারী আতা থেকে বর্ণনা করেন: তারা কুরআনকে খণ্ড খণ্ড করেছিল। কেউ বলল জাদুকর, কেউ কবি, কেউ পাগল। এটাই আল-ইদূন। ইবন কাসীরও আতার কথা আনেন এবং জানান, দাহহাক ও অন্যদের থেকেও এমন বর্ণিত আছে। তাবারীতে কাতাদা কিতাব সম্পর্কে তাদের কথাগুলো গুনে দেন: জাদু, কবিতা, গণকের কথা, পূর্ববর্তীদের উপকথা। একটি শব্দে তাবারী থামেন। কাতাদা বলেছেন কাহিন, অর্থাৎ গণক, অথচ তাঁর উদ্দেশ্য কাহানা, মানে গণকের বিদ্যা।"
          },
          {
            "en": "Mujahid, as Ibn Kathir gives him, says they made it into members: they said magic, they said soothsaying, they said legends of the ancients. Ibn Zayd, in at-Tabari, uses a butcher's image, they jointed it as a sheep is jointed, and quotes the words of 25:5, legends of the ancients which he has had written down. As-Sa'di and the Muyassar keep to this second line without naming anyone. As-Sa'di says they turned it about according to what they desired, one saying magic, one soothsaying, one fabricated, and that they aimed their attacks at it to bar people from guidance.",
            "bn": "ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন, তারা একে অঙ্গে অঙ্গে ভাগ করেছিল। বলেছিল জাদু, বলেছিল গণকের বিদ্যা, বলেছিল পূর্ববর্তীদের উপকথা। তাবারীতে ইবন যায়দ কসাইয়ের ছবি টানেন: বকরিকে যেভাবে জোড়ায় জোড়ায় কাটা হয়, তারা কুরআনকে সেভাবে কেটেছিল। সঙ্গে তিনি ২৫:৫ আয়াতের কথাগুলো উদ্ধৃত করেন: এগুলো পূর্ববর্তীদের উপকথা, যা সে লিখিয়ে নিয়েছে। সা'দী ও মুয়াসসার কারও নাম না নিয়ে এই দ্বিতীয় পথেই থাকেন। সা'দীর কথায়, তারা মনের খেয়াল অনুযায়ী একে ঘুরিয়ে দেখাত। একজন বলত জাদু, আরেকজন গণকের বিদ্যা, আরেকজন বানানো কথা। মানুষকে হিদায়াত থেকে ফেরাতেই তারা একে আক্রমণের নিশানা বানিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Roots Under 'Idin",
          "bn": "ইদীন শব্দের দুই শিকড়"
        },
        "p": [
          {
            "en": "The word itself carries the dispute. 'Idin is a plural, and the commentators give it two singulars. At-Tabari says those who read it as parts take the singular to be 'udw, a limb, from 'addaytu al-shay', I divided the thing up, and he cites the poet Ru'ba: wa laysa dinu Allahi bil-mu'adda, the religion of Allah is not a thing cut apart. Al-Baghawi gives the same derivation. Al-Qurtubi gives the singular as 'idah from that verb, each portion being an 'idah, and reports a view that the original was 'idwa, with the waw dropped.",
            "bn": "বিতর্কটা শব্দের ভেতরেই আছে। ইদীন বহুবচন, আর তাফসীরকারেরা এর দুটি একবচন দেখান। তাবারী বলেন, যারা এর অর্থ নেন অংশ, তাঁদের মতে একবচন উদউ, মানে অঙ্গ। এসেছে আদ্দাইতুশ শাই থেকে, অর্থাৎ জিনিসটাকে ভাগ করে ফেললাম। প্রমাণ হিসেবে তিনি কবি রু'বার পঙ্‌ক্তি আনেন: ওয়া লাইসা দীনুল্লাহি বিল মুআদ্দা, আল্লাহর দীন কেটে ভাগ করা কোনো জিনিস নয়। বাগাভীও একই উৎস দেখান। কুরতুবী একবচন ধরেন ইদাহ, ওই একই ক্রিয়া থেকে, প্রত্যেকটি ভাগই একেকটা ইদাহ। সঙ্গে একটি মত জানান যে মূল রূপ ছিল ইদওয়াহ, পরে ওয়াও বাদ পড়েছে।"
          },
          {
            "en": "The second root is 'adh, slander. At-Tabari explains that on this view the original was 'idaha, which lost its root letter ha, as shafa was once shafaha and shah was shahah; the diminutives shufayha and shuwayha bring the ha back. 'Adahtu al-rajul means I threw a falsehood at the man. Al-Baghawi gives the same account and says the 'idah meant is lying and slander, and al-Qurtubi cites al-Kisa'i to the same effect. Al-Qurtubi adds two more derivations: from 'adh as tale-bearing, and al-Farra''s view that it comes from al-'idah, the thorny trees of the valley.",
            "bn": "দ্বিতীয় শিকড় আদহ, মানে অপবাদ। তাবারী বোঝান, এই মতে মূল রূপ ছিল ইদাহাহ। এর মূল অক্ষর হা ঝরে গেছে, যেমন শাফাহ আসলে ছিল শাফাহাহ, আর শাহ ছিল শাহাহ। ক্ষুদ্রতাবাচক রূপ শুফাইহাহ ও শুওয়াইহাহ সেই হা ফিরিয়ে আনে। আদাহতুর রাজুলা মানে লোকটির উপর মিথ্যা অপবাদ চাপালাম। বাগাভীও একই বিবরণ দেন। তাঁর মতে এখানে ইদাহ মানে মিথ্যা ও অপবাদ। কুরতুবী একই কথা কিসাঈ থেকে আনেন। তিনি আরও দুটি উৎসের কথা বলেন। একটি আদহ, যার অর্থ চোগলখুরি। অন্যটি ফাররার মত, শব্দটি এসেছে আল-ইদাহ থেকে, উপত্যকার কাঁটাওয়ালা গাছ।"
          },
          {
            "en": "A narrower sense makes the slander one thing only: sorcery. Ikrima said al-'adh is sorcery in the dialect of Quraysh, and they call a sorceress al-'adiha; both at-Tabari and Ibn Kathir carry the line. At-Tabari says a group of interpreters held that the word here means their calling the Qur'an sorcery in particular, and relates Ikrima's one-word gloss, sihran. Ibn Kathir has the same from Ikrima from Ibn Abbas. Al-Qurtubi also relays a narration raised to the Prophet ﷺ on this sense of the word; he gives no source or grading, and nothing here rests on it.",
            "bn": "আরও সংকীর্ণ এক অর্থে অপবাদটা কেবল একটি: জাদু। ইকরিমা বলেছেন, কুরাইশের ভাষায় আল-আদহ মানে জাদু। জাদুকর নারীকে তারা বলে আল-আদিহা। তাবারী ও ইবন কাসীর দুজনেই কথাটি এনেছেন। তাবারী জানান, তাফসীরকারদের একটি দলের মতে এখানে শব্দটি বোঝায় কুরআনকে বিশেষভাবে জাদু বলা। তিনি ইকরিমার এক শব্দের ব্যাখ্যাও আনেন: সিহরান, অর্থাৎ জাদু। ইবন কাসীর একই কথা আনেন ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। এই অর্থ নিয়ে কুরতুবী নবী ﷺ-এর নামে একটি বর্ণনাও আনেন। তিনি তার সূত্র বা মান উল্লেখ করেননি, তাই এখানে কোনো কথা তার উপর দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why at-Tabari Chose Quraysh",
          "bn": "তাবারী কেন কুরাইশকে বেছে নেন"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the question open. The sounder view, he says, is that Allah commanded His Prophet ﷺ to warn a people who slandered the Qur'an. His reason is the setting. What comes before, from the opening of the surah, and what comes after, inna kafaynaka al-mustahzi'in, We are sufficient for you against the mockers (15:95), both show that the polytheists of the Prophet's ﷺ own people are meant. Among them, he argues, no one believed in part of the Qur'an and denied part; each either believed in all of it or rejected all of it.",
            "bn": "তাবারী প্রশ্নটা খোলা রাখেন না। তাঁর মতে সঠিক কথা হলো, আল্লাহ তাঁর নবী ﷺ-কে এমন এক জাতিকে সতর্ক করতে বলেছিলেন যারা কুরআনের উপর অপবাদ দিয়েছিল। তাঁর যুক্তি প্রসঙ্গ। সূরার শুরু থেকে এর আগে যা এসেছে, আর পরে যা আসছে, ইন্না কাফাইনাকাল মুসতাহযিঈন, ঠাট্টাকারীদের বিরুদ্ধে আমিই তোমার জন্য যথেষ্ট (১৫:৯৫), দুটোই দেখায় যে এখানে নবী ﷺ-এর নিজের কওমের মুশরিকদের কথা হচ্ছে। তাবারী বলেন, তাদের মধ্যে এমন কেউ ছিল না যে কুরআনের কিছু অংশ মানত আর কিছু অংশ অস্বীকার করত। হয় কেউ পুরোটায় ঈমান এনেছিল, নয়তো পুরোটাই প্রত্যাখ্যান করেছিল।"
          },
          {
            "en": "His meaning, then: those who slandered it, some calling it sorcery, some poetry, some soothsaying, or who cut it apart with such talk. He also joins the two roots. 'Idin may be the plural of 'idah or of 'udw, since ta'diya is dividing, as a camel or a sheep is cut into its limbs, and 'adh is slander, and the two are close in meaning. Against his choice stands the report in al-Bukhari, which Ibn Kathir puts first, and al-Baghawi's opening gloss of believing in part. Both readings are kept here as the commentators keep them.",
            "bn": "তাহলে তাঁর অর্থ দাঁড়ায়: যারা কুরআনের উপর অপবাদ দিয়েছিল, কেউ একে জাদু বলেছিল, কেউ কবিতা, কেউ গণকের কথা। অথবা এমন সব কথা দিয়ে যারা একে কেটে টুকরো করেছিল। দুই শিকড়কেও তিনি এক জায়গায় আনেন। ইদীন ইদাহ-এর বহুবচন হতে পারে, উদউ-এরও হতে পারে। কারণ তা'দিয়া মানে ভাগ করা, যেমন উট বা বকরিকে অঙ্গে অঙ্গে কাটা হয়। আর আদহ মানে অপবাদ। দুটোর অর্থ কাছাকাছি। তাঁর এই বাছাইয়ের বিপরীতে আছে বুখারীর বর্ণনা, যা ইবন কাসীর সবার আগে রাখেন, আর বাগাভীর প্রথম ব্যাখ্যা, কিছু অংশ মানা। তাফসীরকারেরা দুটো পাঠই রেখেছেন, এখানেও দুটোই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word for the Season",
          "bn": "হজের মৌসুমের জন্য এক কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir relays a report from Muhammad ibn Ishaq, through a chain that ends from Sa'id or Ikrima, from Ibn Abbas. Al-Walid ibn al-Mughira, a man of standing in Quraysh, gathered a group as the pilgrimage season came near. Arab delegations will arrive, he said, and they have heard of this man, so settle on one opinion and do not differ. They offered soothsayer, madman, poet, sorcerer, and he turned each one down. Then he said that the Prophet's ﷺ speech had a sweetness, that anything they said would be known as false, and that the nearest was to call him a sorcerer.",
            "bn": "ইবন কাসীর মুহাম্মাদ ইবন ইসহাক থেকে একটি বর্ণনা আনেন। তার সনদের শেষে আছে: সাঈদ অথবা ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে। হজের মৌসুম ঘনিয়ে এলে কুরাইশের এক সম্মানিত লোক ওয়ালীদ ইবন মুগীরা একদল লোককে জড়ো করেন। তিনি বললেন, আরবের প্রতিনিধিদল আসবে, এই লোকের কথা তারা শুনেছে। তাই সবাই একটা মতে একমত হও, ভিন্ন ভিন্ন কথা বলো না। তারা একে একে প্রস্তাব দিল গণক, পাগল, কবি, জাদুকর। তিনি প্রত্যেকটাই নাকচ করলেন। তারপর বললেন, নবী ﷺ-এর কথায় এক মিষ্টতা আছে। তোমরা যা-ই বলো, লোকে বুঝে ফেলবে তা মিথ্যা। সবচেয়ে কাছাকাছি কথা হলো তাঁকে জাদুকর বলা।"
          },
          {
            "en": "They parted on that, the report says, and Allah revealed this verse about them; it closes by glossing 'idin as asnaf, kinds. Al-Baghawi relays a fuller scene from Muqatil: sixteen men sent out by al-Walid in the season took the mountain passes and roads of Makkah between them, telling arriving pilgrims not to be taken in by the man claiming prophethood, one party saying madman, one soothsayer, one poet. Neither commentator grades these reports, and this article does not treat them as an established occasion of revelation. A meeting called to agree on one word still ends in a list.",
            "bn": "বর্ণনা বলছে, এই সিদ্ধান্ত নিয়েই তারা ফিরে যায়, আর তাদের সম্পর্কে আল্লাহ এ আয়াত নাযিল করেন। বর্ণনার শেষে ইদীন-এর অর্থ দেওয়া হয়েছে আসনাফ, মানে নানা প্রকার। বাগাভী মুকাতিল থেকে আরও বিস্তারিত এক দৃশ্য আনেন। মৌসুমের সময় ওয়ালীদ ষোলোজন লোক পাঠান। তারা মক্কার গিরিপথ আর রাস্তাগুলো নিজেদের মধ্যে ভাগ করে নেয়। আগত হাজীদের তারা বলত, নবুওয়াতের দাবিদার এই লোকের ধোঁকায় পড়বেন না। একটা দল বলত পাগল, আরেক দল গণক, আরেক দল কবি। দুই তাফসীরকারের কেউই এই বর্ণনাগুলোর মান উল্লেখ করেননি। তাই এখানে এগুলোকে শানে নুযূল হিসেবে প্রতিষ্ঠিত ধরা হয়নি। এক কথায় একমত হতে ডাকা বৈঠকও শেষ হয় নামের এক তালিকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held Up as a Mirror Only",
          "bn": "শুধু আয়না হিসেবে ধরা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes people the commentators name: in one reading, some of the People of the Book in how they treated their scripture; in the other, the polytheists of Quraysh in the Prophet's ﷺ own time. It describes what the text describes. It licenses nothing against any living Jew, Christian or member of any community, and gives no one the right to brand others as those who cut up the Book. That the commentators differ even over whom it names is itself a reason to hold that naming with care.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। তাফসীরকারেরা যাদের নাম নেন, আয়াতটি তাদেরই বর্ণনা দেয়। একটি পাঠে তারা আহলে কিতাবের কিছু লোক, নিজেদের কিতাবের সঙ্গে তাদের আচরণের প্রসঙ্গে। অন্য পাঠে তারা নবী ﷺ-এর নিজের যুগের কুরাইশ মুশরিক। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো ইহুদি, খ্রিস্টান বা কোনো সম্প্রদায়ের কোনো মানুষের বিরুদ্ধে এতে কোনো অনুমতি নেই। কাউকে কিতাব টুকরো করা লোক বলে দাগিয়ে দেওয়ার অধিকারও এ আয়াত কাউকে দেয় না। আয়াতটি কাদের কথা বলছে, তা নিয়েই তাফসীরকারদের মতভেদ আছে। সেটাই সাবধানে কথা বলার যথেষ্ট কারণ।"
          },
          {
            "en": "What the verse can do is hold up a mirror. The Qur'an asks the first reader's question outright in 2:85: do you then believe in part of the Book and disbelieve in part? A believer can keep the verses that comfort and walk past the ones that demand. And a listener can meet an unwelcome truth and, instead of answering it, give it a name. At-Tabari said dividing and slandering are close in meaning. For a reader the closeness is the warning: cutting a message into pieces and calling it names both spare me from hearing it whole.",
            "bn": "আয়াতটি যা পারে, তা হলো আয়না ধরা। প্রথম পাঠের প্রশ্নটা কুরআন সরাসরি করেছে ২:৮৫ আয়াতে: তোমরা কি কিতাবের কিছু অংশে ঈমান আনো আর কিছু অংশ অস্বীকার করো? একজন মু'মিনও সান্ত্বনা দেওয়া আয়াতগুলো আঁকড়ে ধরে দায়িত্ব চাপানো আয়াতগুলো পাশ কাটিয়ে যেতে পারে। আবার কেউ অপছন্দের কোনো সত্যের মুখোমুখি হয়ে জবাব না দিয়ে তার গায়ে একটা নাম সেঁটে দিতে পারে। তাবারী বলেছেন, ভাগ করা আর অপবাদ দেওয়া অর্থে কাছাকাছি। পাঠকের জন্য এই নৈকট্যই সতর্কবার্তা। বাণীকে টুকরো করা আর তাকে নাম দিয়ে উড়িয়ে দেওয়া, দুটোই আমাকে পুরো কথাটা শোনা থেকে রেহাই দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked About All of It",
          "bn": "সব আমলের হিসাব চাওয়া হবে"
        },
        "p": [
          {
            "en": "The oath follows at once: by your Lord, We will surely question them all, about what they used to do. On al-Qurtubi's second parsing this verse is the very subject of that oath. Ibn Kathir, under 15:92 and 15:93, relays Abu al-'Aliya: on the Day of Resurrection everyone will be asked about two things, what they used to worship and how they answered the Messengers. He also relays Ibn Abbas, who pairs the verse with 55:39: they will not be asked whether they did a thing, since Allah knows better, but why they did it.",
            "bn": "শপথ আসে সঙ্গে সঙ্গেই: তোমার রবের কসম, তারা যা করত সে সম্পর্কে আমি তাদের সবাইকে অবশ্যই জিজ্ঞেস করব। কুরতুবীর দ্বিতীয় বিশ্লেষণে আমাদের আয়াতটিই সেই শপথের উদ্দেশ্য। ইবন কাসীর ১৫:৯২ ও ১৫:৯৩ আয়াতের আলোচনায় আবুল আলিয়ার কথা আনেন: কিয়ামতের দিন প্রত্যেককে দুটি বিষয়ে জিজ্ঞেস করা হবে, তারা কীসের ইবাদত করত, আর রাসূলদের ডাকে কী জবাব দিয়েছিল। তিনি ইবন আব্বাস (রাঃ)-এর কথাও আনেন, যিনি আয়াতটিকে ৫৫:৩৯ আয়াতের পাশে রাখেন। তাদের জিজ্ঞেস করা হবে না অমুক কাজ করেছ কি না, কারণ আল্লাহ তা ভালো জানেন। জিজ্ঞেস করা হবে, কেন করেছ।"
          },
          {
            "en": "None of the commentators fetched here attaches a hadith of the Prophet ﷺ to this verse; the reports in al-Bukhari are Ibn Abbas's explanations. After the oath, 15:94 orders the message proclaimed openly and 15:95 promises sufficiency against the mockers. What the verse leaves with a reader is plain. Take the Book whole, the verses that console and the verses that ask, read each by the ones around it, and when a truth unsettles you, answer it rather than naming it, because the question on that Day will be about all of it.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি। বুখারীর বর্ণনাগুলো ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা। শপথের পর ১৫:৯৪ আয়াত প্রকাশ্যে বাণী প্রচারের হুকুম দেয়, আর ১৫:৯৫ আয়াত ঠাট্টাকারীদের বিরুদ্ধে যথেষ্ট হওয়ার প্রতিশ্রুতি দেয়। পাঠকের জন্য আয়াতের শিক্ষা পরিষ্কার। কিতাবকে পুরোটাই গ্রহণ করুন, সান্ত্বনার আয়াতও, দাবির আয়াতও। প্রতিটি আয়াত তার আশপাশের আয়াতের আলোয় পড়ুন। কোনো সত্য অস্বস্তিতে ফেললে তার গায়ে নাম না সেঁটে তার জবাব দিন। কারণ সেদিনের প্রশ্ন হবে সবকিছু নিয়েই।"
          }
        ]
      }
    ]
  },
  "15:94": {
    "sections": [
      {
        "h": {
          "en": "After the Oath, the Order",
          "bn": "শপথের পরে আদেশ"
        },
        "p": [
          {
            "en": "The verse comes at the close of a short run. In 15:89 the Prophet ﷺ was told to say, I am the clear warner. In 15:92 and 15:93 came an oath: by your Lord, We will surely question them all about what they used to do. Then a fa, so, and six Arabic words carrying two commands: fasda' bima tu'mar, proclaim what you are commanded, and wa a'rid 'ani al-mushrikin, and turn away from the idolaters. The next verse, 15:95, adds a promise: We suffice you against the mockers.",
            "bn": "আয়াতটি এসেছে ছোট একটি ধারার শেষে। ১৫:৮৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছিল: আমি তো স্পষ্ট সতর্ককারী। ১৫:৯২ ও ১৫:৯৩ আয়াতে এসেছে শপথ: তোমার রবের কসম, তারা যা করত সে বিষয়ে তাদের সবাইকে আমি অবশ্যই জিজ্ঞেস করব। তারপর একটি ফা, অর্থাৎ কাজেই। আরবিতে মাত্র ছয়টি শব্দ, তাতে দুটি আদেশ। ফাসদা' বিমা তু'মার: তোমাকে যার আদেশ দেওয়া হয়েছে তা প্রকাশ্যে ঘোষণা করো। ওয়া আ'রিদ আনিল মুশরিকীন: আর মুশরিকদের থেকে মুখ ফিরিয়ে নাও। পরের আয়াত ১৫:৯৫ এর সঙ্গে জুড়ে দেয় একটি প্রতিশ্রুতি: বিদ্রূপকারীদের বিরুদ্ধে তোমার জন্য আমিই যথেষ্ট।"
          },
          {
            "en": "The commentators frame the whole verse in a few lines. Ibn Kathir opens with Allah commanding His Messenger to convey what He sent him with, to carry it through and to proclaim it, and he defines that proclaiming as confronting the idolaters with it. At-Tabari calls it a command to convey His message to his people and to everyone to whom he was sent. Al-Qurtubi has him convey Allah's message to all creation, so that the proof stands against them. The Muyassar is shortest: announce openly the call to the truth, and do not mind the idolaters.",
            "bn": "পুরো আয়াতের কাঠামো তাফসীরকারেরা কয়েক লাইনেই দাঁড় করান। ইবন কাসীর শুরু করেন এভাবে: আল্লাহ তাঁর রাসূলকে আদেশ দিচ্ছেন, যা দিয়ে তাঁকে পাঠানো হয়েছে তা পৌঁছে দিতে, তা কার্যকর করতে আর প্রকাশ্যে বলতে। আর এই প্রকাশ্যে বলার অর্থ তিনি করেন মুশরিকদের মুখোমুখি হয়ে তা তাদের সামনে রাখা। তাবারীর ভাষায় এটি আদেশ, নিজের কওম এবং যাদের কাছে তাঁকে পাঠানো হয়েছে তাদের সবার কাছে আল্লাহর বার্তা পৌঁছানোর। কুরতুবী বলেন, সমস্ত সৃষ্টির কাছে আল্লাহর বার্তা পৌঁছে দাও, যাতে তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত হয়। মুয়াসসার সবচেয়ে সংক্ষেপে বলে: সত্যের দাওয়াত প্রকাশ্যে দাও, আর মুশরিকদের পরোয়া কোরো না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word That Splits",
          "bn": "যে শব্দ চিরে দেয়"
        },
        "p": [
          {
            "en": "As-sad' is a split. Al-Qurtubi defines it as ash-shaqq, splitting, and gives the cognates: tasadda'a al-qawm, the people dispersed, and 30:43, yawma'idhin yassadda'un, on that day they will be split apart. The root, he says, is separating and splitting. He and at-Tabari both cite a line of the poet Abu Dhu'ayb on an ass and his mares, likening him to a man dealing out gaming arrows who yasda', and both gloss it as parting the arrows. At-Tabari's own gloss on the verse is two verbs: go forward, and separate.",
            "bn": "আস-সাদ' মানে ফাটল। কুরতুবী এর অর্থ করেন আশ-শাক্ক, অর্থাৎ চিরে ফেলা, আর একই ধাতুর কয়েকটি ব্যবহার দেখান। তাসাদ্দাআল কওম মানে লোকজন ছড়িয়ে পড়ল। ৩০:৪৩ আয়াতে আছে ইয়াওমাইযিন ইয়াস্সাদ্দাঊন: সেদিন তারা বিভক্ত হয়ে পড়বে। তাঁর মতে ধাতুটির মূল অর্থ আলাদা করা ও চিরে ফেলা। তিনি এবং তাবারী দুজনেই কবি আবু যুআইবের একটি পঙক্তি উদ্ধৃত করেন। পঙক্তিটিতে আছে একটি গাধা আর তার মাদিগুলোর বর্ণনা। গাধাটিকে তুলনা করা হয়েছে জুয়ার তীর বণ্টনকারী লোকের সঙ্গে, যে ইয়াসদাউ। দুজনেই এর ব্যাখ্যা দেন: তীরগুলো আলাদা করে দেয়। আয়াতের অর্থ তাবারী নিজে করেন দুটি ক্রিয়ায়: এগিয়ে যাও, আর আলাদা করে দাও।"
          },
          {
            "en": "Al-Baghawi gathers several glosses. From Ibn Abbas: make it manifest, and, reported from him as well, carry it through. Ad-Dahhak: make it known. Al-Akhfash: separate, that is, separate truth from falsehood by the Qur'an. Sibawayh: decide by what you are commanded. He gives the root as al-fasl and al-farq, cutting apart and dividing, and states the upshot: in this verse the Prophet ﷺ was commanded to make the call public. Al-Qurtubi adds a gloss from Ibn al-A'rabi, aim for it, and another from al-Farra', make your religion manifest.",
            "bn": "বাগাভী কয়েকটি ব্যাখ্যা একসঙ্গে আনেন। ইবন আব্বাস (রাঃ) থেকে: এটা প্রকাশ করো। তাঁর থেকে আরেক বর্ণনায়: এটা কার্যকর করো। দাহহাক বলেন: জানিয়ে দাও। আখফাশ বলেন: আলাদা করো, অর্থাৎ কুরআন দিয়ে সত্য আর মিথ্যাকে আলাদা করে দাও। সিবাওয়াইহ বলেন: যার আদেশ পেয়েছ সে অনুযায়ী ফয়সালা করো। ধাতুর মূল তিনি বলেন আল-ফাসল ও আল-ফারক, কেটে আলাদা করা আর ভাগ করা। আর সারকথা দাঁড় করান এভাবে: এ আয়াতে নবী ﷺ-কে দাওয়াত প্রকাশ্যে আনার আদেশ দেওয়া হয়েছে। কুরতুবী আরও আনেন ইবনুল আ'রাবীর ব্যাখ্যা, এর দিকে লক্ষ্য স্থির করো, আর ফাররার ব্যাখ্যা, তোমার দ্বীন প্রকাশ করো।"
          },
          {
            "en": "Al-Qurtubi then records a reading, introduced with qila, it is said, in which the splitting falls on the listeners rather than on the message. Split their gathering and their united word by calling them to tawhid, for they will divide when some of them respond. On this reading, he says, the sad' comes back to the splitting of the disbelievers' assembly. He records it as one gloss beside the others and does not choose between them. What it describes is what a clear call does to a crowd that had spoken with one voice.",
            "bn": "এরপর কুরতুবী কীলা, অর্থাৎ বলা হয়, শব্দ দিয়ে আরেকটি ব্যাখ্যা আনেন। এখানে চিরে ফেলার কাজটা বার্তার উপর নয়, শ্রোতাদের উপর পড়ে। তাদের তাওহীদের দিকে ডেকে তাদের জোট আর তাদের এক সুরের কথা ভেঙে দাও। কেননা কেউ কেউ সাড়া দিলেই তারা ভাগ হয়ে যাবে। তাঁর কথায়, এ ব্যাখ্যায় সাদ' ফিরে যায় কাফিরদের দলের ভেঙে যাওয়ার দিকে। অন্য ব্যাখ্যাগুলোর পাশে তিনি এটিকেও একটি মত হিসেবে রাখেন, কোনোটিকে বেছে নেন না। এ ব্যাখ্যা যা বর্ণনা করে তা হলো, যে জনতা এতদিন এক গলায় কথা বলত, স্পষ্ট দাওয়াত তাদের মধ্যে কী ঘটায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Proclaim What, Exactly?",
          "bn": "ঘোষণাটা ঠিক কীসের"
        },
        "p": [
          {
            "en": "What was he to bring into the open? At-Tabari lists Mujahid through several chains, and the answers narrow step by step: with the Qur'an; it is the Qur'an; and, in other chains, recite the Qur'an aloud in the prayer. Ibn Zayd, also in at-Tabari, says it is the Qur'an revealed to him, which he is to convey to them. Ibn Kathir and al-Qurtubi both carry Mujahid's gloss about reciting aloud in prayer. On this reading the first open act is the recitation itself, heard where it had not been heard before.",
            "bn": "প্রকাশ্যে আনার বিষয়টা কী ছিল? তাবারী কয়েকটি সূত্রে মুজাহিদের বক্তব্য আনেন, আর উত্তরগুলো ধাপে ধাপে নির্দিষ্ট হয়ে আসে। কুরআন দিয়ে। সেটা কুরআনই। আর অন্য কয়েকটি সূত্রে: নামাযে কুরআন জোরে পড়ো। তাবারীতে ইবন যায়দও বলেন, এ হলো তাঁর উপর নাযিল হওয়া কুরআন, যা তাদের কাছে পৌঁছে দেওয়ার দায়িত্ব তাঁর। নামাযে জোরে তিলাওয়াতের এই ব্যাখ্যা ইবন কাসীর ও কুরতুবী দুজনেই মুজাহিদ থেকে উদ্ধৃত করেন। এ ব্যাখ্যা অনুযায়ী প্রকাশ্যে আসার প্রথম কাজটি তিলাওয়াত নিজেই। আগে যেখানে তা শোনা যেত না, এখন সেখানে শোনা যায়।"
          },
          {
            "en": "Ibn Abbas, in at-Tabari's chains, gives the plainest sense: carry it through, or, in another chain, do what you are commanded. At-Tabari then pauses on the grammar. The verse says bima tu'mar, not bima tu'maru bihi, although the verb usually takes the preposition bi. He reads ma as a verbal noun: proclaim Our command, for We have commanded you to call to the religion We sent you with, and We have permitted you to make it manifest. He compares the words of Ibrahim's son in 37:102, if'al ma tu'mar, do what you are commanded, and al-Qurtubi reports the same view of ma from al-Farra'.",
            "bn": "তাবারীর সূত্রে ইবন আব্বাস (রাঃ) সবচেয়ে সরল অর্থটি দেন: এটা কার্যকর করো। আরেক সূত্রে: যার আদেশ পেয়েছ তা করো। এরপর তাবারী একটু ব্যাকরণে থামেন। আয়াতে আছে বিমা তু'মার, বিমা তু'মারু বিহি নয়, যদিও এ ক্রিয়ার সঙ্গে সাধারণত বি অব্যয়টি আসে। তিনি মা-কে ধরেন ক্রিয়াবাচক বিশেষ্য হিসেবে। তখন অর্থ দাঁড়ায়: আমার আদেশ প্রকাশ্যে ঘোষণা করো। তোমাকে যে দ্বীন দিয়ে পাঠিয়েছি তার দিকে ডাকার আদেশ আমি দিয়েছি, আর তা প্রকাশ করার অনুমতিও দিয়েছি। তুলনা হিসেবে তিনি আনেন ৩৭:১০২ আয়াতে ইবরাহীম (আঃ)-এর পুত্রের কথা: ইফআল মা তু'মার, আপনাকে যার আদেশ দেওয়া হয়েছে তা করুন। মা নিয়ে ফাররার একই মত কুরতুবী উদ্ধৃত করেন।"
          },
          {
            "en": "He also relates a Kufan grammarian who held that the preposition was simply dropped, following those Arabs who say amartuka amran, I commanded you a command, beside amartuka bi-amrin. For him the two usages were equal, and he cited a line of Husayn ibn al-Mundhir to support it. The passage sets beside it 11:60, Ad disbelieved their Lord, where the verb again stands without bi. The point is small, but on either account the object of the proclaiming is the command itself: the message as Allah gave it, said as it was given.",
            "bn": "তাবারী কূফার এক ব্যাকরণবিদের মতও আনেন। তাঁর মতে অব্যয়টি এখানে স্রেফ বাদ পড়েছে, সেই আরবদের রীতিতে যারা আমারতুকা বি-আমরিন না বলে বলে আমারতুকা আমরান। তাঁর কাছে দুটো রীতিই সমান, আর নিজের কথার পক্ষে তিনি হুসাইন ইবনুল মুনযিরের একটি পঙক্তি আনেন। এর পাশেই আসে ১১:৬০ আয়াত, আদ জাতি তাদের রবকে অস্বীকার করল। সেখানেও ক্রিয়াটি বি ছাড়াই বসেছে। বিষয়টা ছোট। তবে দুই ব্যাখ্যাতেই যা প্রকাশ্যে বলতে হবে তা হলো আদেশটি নিজেই: আল্লাহ যেভাবে বার্তা দিয়েছেন, ঠিক সেভাবে বলা।"
          }
        ]
      },
      {
        "h": {
          "en": "Concealed Until It Came Down",
          "bn": "নাযিল হওয়া পর্যন্ত আড়ালে"
        },
        "p": [
          {
            "en": "Several commentators tie the verse to a turn in the mission. At-Tabari relates, through Musa ibn Ubayda from his brother Abd Allah ibn Ubayda: the Prophet ﷺ remained concealed until fasda' bima tu'mar wa a'rid 'ani al-mushrikin came down, and then he and his Companions went out. Al-Baghawi gives the same report with ruwiya, it is reported, from Abd Allah ibn Ubayda. Al-Qurtubi gives the same words from Abd Allah ibn Ubayd.",
            "bn": "কয়েকজন তাফসীরকার আয়াতটিকে দাওয়াতের এক মোড় বদলের সঙ্গে যুক্ত করেন। তাবারী বর্ণনা করেন মূসা ইবন উবাইদার সূত্রে, তাঁর ভাই আবদুল্লাহ ইবন উবাইদা থেকে: নবী ﷺ আড়ালেই থাকতেন, যতক্ষণ না ফাসদা' বিমা তু'মার ওয়া আ'রিদ আনিল মুশরিকীন নাযিল হলো। তখন তিনি ও তাঁর সাহাবিরা বেরিয়ে এলেন। বাগাভী একই বর্ণনা আনেন রুউইয়া, অর্থাৎ বর্ণিত আছে, শব্দ দিয়ে, আবদুল্লাহ ইবন উবাইদা থেকে। কুরতুবী একই কথা আনেন আবদুল্লাহ ইবন উবাইদ নামে।"
          },
          {
            "en": "Ibn Kathir's Arabic gives the report through Abu Ubayda from Abd Allah ibn Mas'ud, and the abridged English renders it the same way: the Prophet was still practising and preaching Islam secretly until this verse was revealed, and then he and his Companions came out into the open. None of the fetched tafsirs grades the report in either form, and in three of them it stands on Abd Allah ibn Ubayda's word with no Companion named. No fetched tafsir attaches a sound hadith to this verse.",
            "bn": "ইবন কাসীরের আরবি পাঠে বর্ণনাটি এসেছে আবু উবাইদার সূত্রে আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে, আর সংক্ষিপ্ত ইংরেজি অনুবাদও একই কথা বলে। নবী ﷺ তখনো গোপনে ইসলাম পালন ও প্রচার করছিলেন। এ আয়াত নাযিল হলে তিনি ও তাঁর সাহাবিরা প্রকাশ্যে বেরিয়ে এলেন। সংগৃহীত কোনো তাফসীরই কোনো রূপে বর্ণনাটির মান যাচাই করে বলেনি। আর তিনটি তাফসীরে এটি দাঁড়িয়ে আছে আবদুল্লাহ ইবন উবাইদার কথার উপর, কোনো সাহাবির নাম ছাড়া। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "Ma'arif al-Qur'an fills in what concealment meant. Before this verse, it says, the Prophet ﷺ and his Companions prayed and recited the Qur'an in secret, lest they be seen and harmed, and teaching was kept to a counted few. From that time onwards the mission went on openly in all its parts: recitation, worship, the call and its spread. It heads the passage with the idea of conveying the message stage by stage, as circumstances allowed.",
            "bn": "আড়ালে থাকা মানে কী ছিল, মাআরিফুল কুরআন তা খুলে বলে। এ আয়াতের আগে নবী ﷺ ও তাঁর সাহাবিরা গোপনে নামায পড়তেন আর কুরআন তিলাওয়াত করতেন, যাতে কেউ দেখে ফেলে ক্ষতি করতে না পারে। শিক্ষা দেওয়ার কাজও সীমিত থাকত হাতে গোনা কয়েকজনের মধ্যে। সেই সময় থেকে দাওয়াতের সব দিক চলতে লাগল প্রকাশ্যে: তিলাওয়াত, ইবাদত, আহ্বান আর প্রচার। আলোচনাটির শিরোনামে মাআরিফ একটি ভাবনা রাখে: পরিস্থিতি যেমন অনুমতি দেয়, সে অনুযায়ী ধাপে ধাপে বার্তা পৌঁছানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Turn Aside",
          "bn": "মুখ ফেরানোর দুই অর্থ"
        },
        "p": [
          {
            "en": "The second command divides the commentators over what the turning away was. At-Tabari reads it as: convey to your people what you were sent with, and hold back from war with the idolaters and from fighting them. That, he says, was before fighting them was made obligatory, and it was then abrogated by 9:5, kill the idolaters wherever you find them. Through one chain he gives Ibn Abbas: wa a'rid 'ani al-mushrikin is among the abrogated.",
            "bn": "দ্বিতীয় আদেশে এসে তাফসীরকারেরা মুখ ফেরানোর অর্থ নিয়ে দুই ভাগ হয়ে যান। তাবারীর পাঠে অর্থ হলো: যা দিয়ে তোমাকে পাঠানো হয়েছে তা তোমার কওমের কাছে পৌঁছে দাও, আর মুশরিকদের সঙ্গে যুদ্ধ ও লড়াই থেকে বিরত থাকো। তাঁর কথায়, এটা ছিল তাদের বিরুদ্ধে জিহাদ ফরয হওয়ার আগের কথা। পরে ৯:৫ আয়াত, মুশরিকদের যেখানে পাও হত্যা করো, এ আদেশ রহিত করে দেয়। একটি সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: ওয়া আ'রিদ আনিল মুশরিকীন রহিত আয়াতগুলোর অন্তর্ভুক্ত।"
          },
          {
            "en": "He adds ad-Dahhak, who sets this verse beside 45:14, tell those who believe to forgive, and says that everything of this kind in the Qur'an was commanded first and then fighting was commanded, abrogating it all. Al-Baghawi says the verse of fighting abrogated it. Al-Qurtubi reports Ibn Abbas: it is abrogated by kill the idolaters. Yet al-Qurtubi's own first gloss runs differently: turn away from concerning yourself with their mockery and from caring what they say, for Allah has cleared you of it.",
            "bn": "তিনি দাহহাকের কথাও আনেন। দাহহাক এ আয়াতকে রাখেন ৪৫:১৪ আয়াতের পাশে, মুমিনদের বলো তারা যেন ক্ষমা করে। তাঁর মতে কুরআনে এ ধরনের যত আদেশ আছে, সবই আগে দেওয়া হয়েছিল, তারপর যুদ্ধের আদেশ এসে সেগুলো রহিত করেছে। বাগাভী বলেন, যুদ্ধের আয়াত একে রহিত করেছে। কুরতুবীও ইবন আব্বাস (রাঃ) থেকে আনেন যে মুশরিকদের হত্যা করো আয়াত দিয়ে এটি রহিত। অথচ কুরতুবীর নিজের প্রথম ব্যাখ্যা অন্য দিকে যায়: তাদের বিদ্রূপ নিয়ে মাথা ঘামানো আর তাদের কথার পরোয়া করা থেকে মুখ ফিরিয়ে নাও, কেননা আল্লাহ তোমাকে তাদের কথা থেকে মুক্ত ঘোষণা করেছেন।"
          },
          {
            "en": "As-Sa'di: do not mind them, and leave off trading insults and abuse with them, turning to your own task. The Muyassar says: do not mind the idolaters. Ibn Kathir: do not turn towards the idolaters who want to bar you from Allah's signs, and he cites 68:9, they wish you would compromise so that they could compromise. These glosses never raise abrogation. The fetched texts set the two readings down without one refuting the other, and this article leaves them so. It records how commentators read a Makkan command; it gives no ruling for today and licenses nothing against any living person or community.",
            "bn": "সা'দীর ব্যাখ্যা: তাদের পরোয়া কোরো না, তাদের সঙ্গে গালাগালি আর কটূক্তির লেনদেন ছেড়ে দাও, নিজের কাজে মন দাও। মুয়াসসার বলে: মুশরিকদের পরোয়া কোরো না। ইবন কাসীর বলেন: যে মুশরিকরা তোমাকে আল্লাহর আয়াত থেকে ফিরিয়ে রাখতে চায়, তাদের দিকে ফিরে তাকিয়ো না। সঙ্গে তিনি আনেন ৬৮:৯ আয়াত: তারা চায় তুমি নমনীয় হও, তাহলে তারাও নমনীয় হবে। এই ব্যাখ্যাগুলোতে রহিত হওয়ার প্রসঙ্গই ওঠে না। সংগৃহীত তাফসীরগুলো দুটি পাঠ পাশাপাশি রেখেছে, একটি দিয়ে অন্যটি খণ্ডন করেনি। এ প্রবন্ধও সেভাবেই রেখে দিচ্ছে। মক্কার একটি আদেশ তাফসীরকারেরা কীভাবে পড়েছেন, এখানে কেবল তার বিবরণ। আজকের জন্য এ থেকে কোনো বিধান বের হয় না, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতিও এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sufficed Against the Mockers",
          "bn": "বিদ্রূপকারীদের বেলায় তিনিই যথেষ্ট"
        },
        "p": [
          {
            "en": "The next verse answers the fear that open speech would invite. Ibn Kathir reads 15:94 and 15:95 together: convey what was revealed to you, and do not fear them, for Allah suffices you against them and guards you from them. He pairs it with 5:67, Allah will protect you from the people. Ma'arif al-Qur'an makes 15:95 the hinge of the change: Allah Himself took on the keeping of the believers safe from those who derided their faith, and so the mission went public.",
            "bn": "প্রকাশ্যে বললে যে ভয় ধেয়ে আসে, পরের আয়াত তার জবাব দেয়। ইবন কাসীর ১৫:৯৪ ও ১৫:৯৫ একসঙ্গে পড়েন: তোমার উপর যা নাযিল হয়েছে তা পৌঁছে দাও, তাদের ভয় কোরো না। কেননা তাদের বিরুদ্ধে আল্লাহই তোমার জন্য যথেষ্ট, তিনিই তোমাকে তাদের থেকে রক্ষা করবেন। এর সঙ্গে তিনি মিলিয়ে দেন ৫:৬৭ আয়াত: আল্লাহ তোমাকে মানুষের হাত থেকে রক্ষা করবেন। মাআরিফুল কুরআন ১৫:৯৫ আয়াতকেই এ পরিবর্তনের কেন্দ্র ধরে। যারা মুমিনদের ঈমান নিয়ে ঠাট্টা করত, তাদের থেকে মুমিনদের নিরাপদ রাখার দায়িত্ব আল্লাহ নিজেই নিলেন। তাই দাওয়াত চলে এল প্রকাশ্যে।"
          },
          {
            "en": "Who the mockers were comes from reports, not from the verse. Ibn Kathir carries Muhammad ibn Ishaq, through Yazid ibn Ruman from Urwa ibn az-Zubayr, naming five elders of standing: al-Aswad ibn al-Muttalib, al-Aswad ibn Abd Yaghuth, al-Walid ibn al-Mughira, al-As ibn Wa'il and al-Harith ibn at-Talatila. A second account of how each was struck down comes from Urwa or another of the scholars, as Ibn Ishaq puts it. No fetched text grades either account. These verses describe men who mocked the Prophet ﷺ in Makkah, and license nothing against any living person or community.",
            "bn": "বিদ্রূপকারীরা কারা ছিল, তা আয়াত থেকে নয়, বর্ণনা থেকে জানা যায়। ইবন কাসীর মুহাম্মাদ ইবন ইসহাকের বক্তব্য আনেন, ইয়াযীদ ইবন রূমানের মাধ্যমে উরওয়া ইবনুয যুবাইর থেকে। সেখানে কওমের পাঁচজন প্রবীণ ও সম্ভ্রান্ত লোকের নাম আছে: আসওয়াদ ইবনুল মুত্তালিব, আসওয়াদ ইবন আবদ ইয়াগূস, ওয়ালীদ ইবনুল মুগীরা, আস ইবন ওয়াইল আর হারিস ইবনুত তালাতিলা। তাদের প্রত্যেকে কীভাবে আঘাতপ্রাপ্ত হলো, তার আরেকটি বিবরণ ইবন ইসহাকের ভাষায় এসেছে উরওয়া অথবা অন্য কোনো আলিম থেকে। সংগৃহীত কোনো লেখা এ দুটি বিবরণের মান যাচাই করেনি। এ আয়াতগুলো মক্কায় নবী ﷺ-কে নিয়ে বিদ্রূপকারী লোকদের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Loud Message, Quiet Tongue",
          "bn": "বার্তা উঁচু, জিভ সংযত"
        },
        "p": [
          {
            "en": "As-Sa'di holds the two commands together. Proclaim what Allah commanded and announce it to everyone, he writes; let no obstacle hold you back from it and let no words of the reckless turn you aside. Then: do not mind them, leave off trading insults with them, and turn to your own task. On his reading openness and restraint are not opposites. The voice is raised for the message and kept low before the abuse.",
            "bn": "সা'দী দুটি আদেশকে একসঙ্গে ধরেন। তিনি লেখেন, আল্লাহ যার আদেশ দিয়েছেন তা প্রকাশ্যে বলো, সবার কাছে ঘোষণা করো। কোনো বাধা যেন তোমাকে আটকে না রাখে, বেপরোয়া লোকদের কথা যেন তোমাকে ফিরিয়ে না দেয়। তারপর: তাদের পরোয়া কোরো না, তাদের সঙ্গে গালাগালির লেনদেন ছেড়ে দাও, নিজের কাজে মন দাও। তাঁর পাঠে খোলাখুলি বলা আর সংযম পরস্পরবিরোধী নয়। বার্তার জন্য কণ্ঠ উঁচু হয়, কিন্তু গালির সামনে তা নিচু থাকে।"
          },
          {
            "en": "Al-Qurtubi and the Muyassar give the same reason for not minding the idolaters: Allah has cleared you of what they say. A messenger already cleared has no need to clear himself in a shouting match. Proclaiming is therefore not provoking. The command is to make the message plain, not to wound the listeners, and on as-Sa'di's reading the second half of the verse closes the door on trading insults. What is commanded is the truth said clearly, and what is left alone is the quarrel around it.",
            "bn": "মুশরিকদের পরোয়া না করার একই কারণ দেখায় কুরতুবী ও মুয়াসসার: তারা যা বলে, আল্লাহ তা থেকে তোমাকে মুক্ত ঘোষণা করেছেন। যাঁকে আগেই নির্দোষ বলে দেওয়া হয়েছে, চেঁচামেচির লড়াইয়ে নিজেকে নির্দোষ প্রমাণের দরকার তাঁর নেই। কাজেই প্রকাশ্যে বলা মানে উসকানি নয়। আদেশটা বার্তাকে স্পষ্ট করার, শ্রোতাকে আঘাত করার নয়। আর সা'দীর পাঠে আয়াতের দ্বিতীয় অংশ গালাগালির লেনদেনের পথ বন্ধ করে দেয়। আদেশ আছে স্পষ্ট করে সত্য বলার, আর ছেড়ে দিতে বলা হয়েছে তাকে ঘিরে ওঠা ঝগড়াকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear Words, Level Voice",
          "bn": "স্পষ্ট কথা, শান্ত স্বর"
        },
        "p": [
          {
            "en": "The command was given to the Prophet ﷺ at one moment of his mission, and the commentators keep it there. What a reader can take from it is a manner rather than a ruling. What is true and needs saying can be said plainly, without apology and without heat. Silence that comes from fear is not the same as wisdom, and loudness is not the same as clarity. The verse asks for clarity and leaves the noise to others.",
            "bn": "আদেশটি দেওয়া হয়েছিল নবী ﷺ-কে, তাঁর দাওয়াতের একটি নির্দিষ্ট সময়ে, আর তাফসীরকারেরা একে সেখানেই রাখেন। পাঠক এ থেকে নিতে পারেন একটি আচরণ, কোনো বিধান নয়। যে সত্য বলা দরকার, তা সোজাসুজি বলা যায়, কৈফিয়ত ছাড়া, উত্তেজনা ছাড়া। ভয় থেকে আসা নীরবতা আর প্রজ্ঞা এক জিনিস নয়। তেমনি গলার জোর আর কথার স্পষ্টতাও এক নয়। আয়াতটি চায় স্পষ্টতা, আর হইচই ছেড়ে দেয় অন্যদের হাতে।"
          },
          {
            "en": "The second half carries its own lesson. When someone mocks what you hold true, you are not obliged to answer each jibe, and answering insult with insult is exactly what as-Sa'di's gloss sets aside. You can say what you came to say, let the words thrown back fall where they fall, and keep to your work, trusting, as 15:95 promises the Prophet ﷺ, that Allah is enough against the mockers. The task is to be clear and dignified; the outcome is not in your hands.",
            "bn": "আয়াতের দ্বিতীয় অংশেও আলাদা শিক্ষা আছে। আপনি যাকে সত্য বলে জানেন, কেউ তা নিয়ে ঠাট্টা করলে প্রতিটি খোঁচার জবাব দেওয়া আপনার দায় নয়। অপমানের জবাবে অপমান, সা'দীর ব্যাখ্যা ঠিক এটাকেই সরিয়ে রাখে। যা বলতে এসেছেন তা বলুন। জবাবে ছুড়ে দেওয়া কথা যেখানে পড়ে পড়ুক, আপনি নিজের কাজে থাকুন। ১৫:৯৫ আয়াতে নবী ﷺ-কে যে প্রতিশ্রুতি দেওয়া হয়েছে, বিদ্রূপকারীদের বিরুদ্ধে আল্লাহই যথেষ্ট, তার উপর ভরসা রাখুন। আপনার কাজ স্পষ্ট ও মর্যাদাপূর্ণ থাকা। ফলাফল আপনার হাতে নয়।"
          }
        ]
      }
    ]
  },
  "15:99": {
    "sections": [
      {
        "h": {
          "en": "Where al-Hijr Comes to Rest",
          "bn": "যেখানে সূরা হিজর থামে"
        },
        "p": [
          {
            "en": "Wa'bud rabbaka hatta ya'tiyaka al-yaqin: and worship your Lord until there comes to you the certainty. With these five Arabic words Surah al-Hijr ends. The command follows directly on the two in 15:98, glorify with the praise of your Lord and be among those who prostrate, and it carries them beyond any single hour of strain. The Muyassar reads the verse as: keep on in the worship of your Lord for the length of your life, until al-yaqin comes to you, and that is death.",
            "bn": "ওয়া'বুদ রব্বাকা হাত্তা ইয়া'তিয়াকাল ইয়াকীন: আর তোমার রবের ইবাদত করো, যতক্ষণ না সেই নিশ্চিত জিনিসটি তোমার কাছে আসে। আরবিতে মাত্র পাঁচটি শব্দ, আর এগুলো দিয়েই সূরা হিজর শেষ। ঠিক আগের আয়াতে, ১৫:৯৮-এ, দুটি আদেশ এসেছে: রবের প্রশংসাসহ তাসবীহ পড়ো, আর সিজদাকারীদের দলে থাকো। এ আয়াত সেই দুটিকে কোনো এক কঠিন মুহূর্তে আটকে রাখে না, টেনে নিয়ে যায় সারা জীবনে। মুয়াসসারের ভাষায়: জীবনভর রবের ইবাদতে লেগে থাকো, যতক্ষণ না ইয়াকীন আসে। আর সেই ইয়াকীন হলো মৃত্যু।"
          },
          {
            "en": "Two of the commentators mark the close as a close. As-Sa'di ends his note with the words: the tafsir of Surat al-Hijr is complete. Ibn Kathir ends his with praise for guidance and a prayer that Allah take us in death in the most complete and best of states. As-Sa'di and the Muyassar also add a closing sentence on how the command was received: the Messenger of Allah ﷺ obeyed his Lord, and did not cease to be constant in worship until al-yaqin came to him from his Lord.",
            "bn": "দুজন তাফসীরকার সূরার শেষটাকে শেষ হিসেবেই চিহ্নিত করেছেন। সা'দী তাঁর আলোচনা থামান এই কথায়: সূরা হিজরের তাফসীর সমাপ্ত। ইবন কাসীর থামেন হিদায়াতের জন্য আল্লাহর প্রশংসা করে, আর দোয়া করে যেন আল্লাহ আমাদের মৃত্যু দেন সবচেয়ে পূর্ণ ও সুন্দর অবস্থায়। সা'দী আর মুয়াসসার আরেকটি কথা যোগ করেন, আদেশটা কীভাবে পালিত হয়েছিল তা নিয়ে। রাসূলুল্লাহ ﷺ রবের হুকুম মেনে নিয়েছিলেন। ইবাদতে তিনি অবিরাম লেগে ছিলেন, যতক্ষণ না রবের পক্ষ থেকে তাঁর কাছে ইয়াকীন এসে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tight Chest, Then Three Commands",
          "bn": "সংকুচিত বুক, তারপর তিন আদেশ"
        },
        "p": [
          {
            "en": "The verse does not arrive alone. 15:97 opens with Allah's knowledge of what the Prophet ﷺ felt: We already know that your breast is constrained by what they say. 15:98 answers with two commands, glorify with the praise of your Lord and be among those who prostrate. Ibn Kathir, in the abridged English rendering, paraphrases the address: We know, O Muhammad, that you are distressed by their insults, but do not let that weaken your resolve or make you give up conveying the Message; put your trust in Him, for He will suffice you.",
            "bn": "আয়াতটি একা আসেনি। ১৫:৯৭ শুরু হয় নবী ﷺ-এর মনের অবস্থা নিয়ে আল্লাহর জানার কথা দিয়ে: আমি জানি, তারা যা বলে তাতে তোমার বুক সংকুচিত হয়। ১৫:৯৮ এর জবাব দেয় দুটি আদেশে: রবের প্রশংসাসহ তাসবীহ পড়ো, আর সিজদাকারীদের দলে থাকো। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি রূপে সম্বোধনটা খুলে বলা হয়েছে এভাবে: হে মুহাম্মাদ, আমি জানি তাদের গালমন্দে তুমি কষ্ট পাও। কিন্তু এতে যেন তোমার মনোবল দুর্বল না হয়, আল্লাহর বাণী পৌঁছানো ছেড়ে দিয়ো না। তাঁর উপর ভরসা রাখো, তিনিই তোমার জন্য যথেষ্ট।"
          },
          {
            "en": "He then reads the remedy as a way of keeping busy: occupy yourself with remembering Allah, praising Him, glorifying Him and worshipping Him, and he glosses that last word as Salah, the prayer. Ma'arif al-Qur'an draws a general lesson from the same two verses: whoever is troubled by the hurtful words and deeds of opponents has a spiritual cure, to busy himself with tasbih and 'ibadah, and Allah will Himself remove the pain. Then 15:99 takes that remedy and stretches it to the end of life. What was offered for one distress is now set for a lifetime.",
            "bn": "এরপর তিনি প্রতিকারটাকে পড়েন ব্যস্ত থাকার উপায় হিসেবে: আল্লাহর জিকির, তাঁর প্রশংসা, তাসবীহ আর ইবাদতে নিজেকে ব্যস্ত রাখো। শেষ শব্দটির ব্যাখ্যায় তিনি বলেন, এর মানে সালাত। মাআরিফুল কুরআন একই দুই আয়াত থেকে একটা সাধারণ শিক্ষা টানে। শত্রুদের কষ্টদায়ক কথা আর আচরণে যার মন অস্থির, তার জন্য আছে আত্মিক চিকিৎসা: সে তাসবীহ আর ইবাদতে লেগে যাক, আল্লাহ নিজেই সেই কষ্ট দূর করবেন। তারপর ১৫:৯৯ সেই প্রতিকারকে টেনে নিয়ে যায় জীবনের শেষ পর্যন্ত। যা দেওয়া হয়েছিল একটিমাত্র কষ্টের জন্য, তা এখন সারা জীবনের নিয়ম।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, the Thing Made Certain",
          "bn": "মৃত্যু, যা নিশ্চিত"
        },
        "p": [
          {
            "en": "Ibn Kathir, at-Tabari, al-Qurtubi, al-Baghawi, as-Sa'di and the Muyassar all read al-yaqin here as death, and at-Tabari explains the name. Allah is telling His Prophet ﷺ, he says: worship your Lord until there comes to you death, which is muqan bihi, a thing of which one is certain. The noun yaqin is used for the thing that is certain, he adds, just as a wine is called 'atiq, aged, when what is meant is that it has been aged. Al-Baghawi uses the same phrase: al-mawt al-muqan bihi, the death known for certain.",
            "bn": "ইবন কাসীর, তাবারী, কুরতুবী, বাগাভী, সা'দী আর মুয়াসসার সবাই এখানে ইয়াকীন পড়েছেন মৃত্যু অর্থে। নামটার ব্যাখ্যা দেন তাবারী। তাঁর ভাষায়, আল্লাহ তাঁর নবী ﷺ-কে বলছেন: রবের ইবাদত করো, যতক্ষণ না মৃত্যু আসে, যা মূকান বিহী, অর্থাৎ যার ব্যাপারে মানুষ নিশ্চিত। তিনি আরও বলেন, যে জিনিস নিশ্চিত, তাকেই ইয়াকীন বলা হয়েছে। যেমন পুরোনো করে রাখা মদকে আরবরা বলে খামরুন আতীক। বাগাভীও একই কথা বলেন: আল-মাওতুল মূকানু বিহী, সেই মৃত্যু যা নিশ্চিতভাবে জানা।"
          },
          {
            "en": "At-Tabari then says that the people of interpretation said the same, and gives his chains. Salim ibn 'Abdullah said: death. Mujahid said the same, through several chains. Qatada said: al-yaqin is death. Al-Hasan said: death. Ibn Zayd said: death, and gave a reason for the name: when death comes to a person, there comes to him the confirmation of what Allah told him and related to him about the Hereafter. Ibn Kathir names the same authorities, notes that al-Bukhari also records Salim's gloss, and identifies him as Salim ibn 'Abdullah ibn 'Umar.",
            "bn": "তাবারী এরপর বলেন, তাফসীরের আলিমরাও একই কথা বলেছেন, আর তাঁদের সনদ উল্লেখ করেন। সালিম ইবন আবদুল্লাহ বলেছেন: মৃত্যু। মুজাহিদও তাই বলেছেন, কয়েকটি সনদে। কাতাদা বলেছেন: ইয়াকীন মানে মৃত্যু। হাসান বলেছেন: মৃত্যু। ইবন যায়দও বলেছেন মৃত্যু, সঙ্গে নামটার একটা কারণও দিয়েছেন। মৃত্যু যখন মানুষের কাছে আসে, তখন আল্লাহ তাকে আখিরাত সম্পর্কে যা বলেছিলেন, যা জানিয়েছিলেন, তার সত্যতার প্রমাণও এসে যায়। ইবন কাসীরও এই আলিমদের নাম নেন। তিনি জানান, বুখারীও সালিমের এই ব্যাখ্যা উল্লেখ করেছেন, আর পরিচয় দেন: ইনি সালিম ইবন আবদুল্লাহ ইবন উমর।"
          }
        ]
      },
      {
        "h": {
          "en": "The Same Words in al-Muddaththir",
          "bn": "সূরা মুদ্দাসসিরে একই শব্দ"
        },
        "p": [
          {
            "en": "Ibn Kathir offers a proof from the Qur'an itself. In 74:43 to 74:47 the people of the Fire describe themselves: we were not of those who prayed, nor did we feed the poor, and we used to plunge in with those who plunged, and we used to deny the Day of Recompense, hatta atana al-yaqin, until the certainty came to us. The same noun and the same verb of arrival meet again, and Ibn Kathir calls this the evidence that al-yaqin means death. The passage describes the speech of the people of the Fire and licenses no verdict on any living person.",
            "bn": "ইবন কাসীর কুরআন থেকেই একটা প্রমাণ দেন। ৭৪:৪৩ থেকে ৭৪:৪৭ আয়াতে জাহান্নামবাসীরা নিজেদের কথা বলে: আমরা নামাজিদের দলে ছিলাম না, মিসকিনকে খাওয়াতাম না, বাজে আলোচনায় মত্তদের সঙ্গে আমরাও মেতে থাকতাম, আর প্রতিদান দিবসকে অস্বীকার করতাম, হাত্তা আতানাল ইয়াকীন, যতক্ষণ না সেই নিশ্চিত জিনিস আমাদের কাছে এল। সেই একই বিশেষ্য, আগমনের সেই একই ক্রিয়া। ইবন কাসীর একেই প্রমাণ বলেন যে ইয়াকীন মানে মৃত্যু। আয়াতগুলো জাহান্নামবাসীদের কথার বর্ণনা দেয়। কোনো জীবিত মানুষ সম্পর্কে রায় দেওয়ার অনুমতি এখান থেকে মেলে না।"
          },
          {
            "en": "Al-Qurtubi records one dissenting reading. It has been said, he writes, that al-yaqin here is the truth in which there is no doubt, namely your victory over your enemies; Ibn Shajara said this. Al-Qurtubi answers briefly: the first is sounder, and it is the view of Mujahid, Qatada and al-Hasan. So the reading of death is strong but not unanimous, and an honest report keeps both, with al-Qurtubi's weighing. For his own evidence that al-yaqin is death, al-Qurtubi turns not to a verse but to a deathbed: the narration of Umm al-'Ala.",
            "bn": "কুরতুবী একটি ভিন্ন মতও উল্লেখ করেন। তিনি লেখেন, বলা হয়েছে যে এখানে ইয়াকীন মানে সেই সত্য যাতে কোনো সন্দেহ নেই, অর্থাৎ শত্রুদের বিরুদ্ধে তোমার বিজয়। এ মত ইবন শাজারার। কুরতুবীর জবাব সংক্ষিপ্ত: প্রথম মতটিই বেশি সঠিক, আর সেটাই মুজাহিদ, কাতাদা ও হাসানের মত। তাহলে মৃত্যুর ব্যাখ্যা জোরালো হলেও সর্বসম্মত নয়। সৎ বিবরণ দুটি মতই রাখে, কুরতুবীর বিচারসহ। ইয়াকীন যে মৃত্যু, তার পক্ষে কুরতুবী নিজে প্রমাণ টানেন কোনো আয়াত থেকে নয়, এক মৃত্যুশয্যা থেকে: উম্মুল আলার বর্ণনা।"
          }
        ]
      },
      {
        "h": {
          "en": "At the Bedside of Ibn Maz'un",
          "bn": "ইবন মাযঊনের শয্যাপাশে"
        },
        "p": [
          {
            "en": "At-Tabari, al-Qurtubi and Ibn Kathir all cite it, and al-Qurtubi notes that al-Bukhari alone recorded it. In Sahih al-Bukhari (1243), Kharija ibn Zayd ibn Thabit reports that Umm al-'Ala (RA), an Ansari woman who had pledged allegiance to the Prophet ﷺ, told him: \"The emigrants were distributed amongst us by drawing lots and we got in our share 'Uthman bin Maz'un. We made him stay with us in our house. Then he suffered from a disease which proved fatal when he died and was given a bath and was shrouded in his clothes, Allah's Messenger (ﷺ) came.\"",
            "bn": "তাবারী, কুরতুবী আর ইবন কাসীর তিনজনই বর্ণনাটি এনেছেন। কুরতুবী জানান, এটি একমাত্র বুখারীই সংকলন করেছেন। সহীহ বুখারীতে (১২৪৩) খারিজা ইবন যায়দ ইবন সাবিত বলেন, নবী ﷺ-এর হাতে বাইয়াতকারী আনসারি নারী উম্মুল আলা (রাঃ) তাঁকে জানিয়েছেন: \"লটারি করে মুহাজিরদের আমাদের মধ্যে ভাগ করা হলো। আমাদের ভাগে পড়লেন উসমান ইবন মাযঊন। আমরা তাঁকে আমাদের ঘরে রাখলাম। তারপর তিনি সেই অসুখে পড়লেন, যাতে তাঁর মৃত্যু হয়। তিনি মারা গেলেন, তাঁকে গোসল দেওয়া হলো, তাঁর নিজের কাপড়েই কাফন দেওয়া হলো। তখন রাসূলুল্লাহ ﷺ এলেন।\""
          },
          {
            "en": "She went on: \"I said, 'May Allah be merciful to you, O Abu As-Sa'ib! I testify that Allah has honored you'. The Prophet (ﷺ) said, 'How do you know that Allah has honored him?' I replied, 'O Allah's Messenger (ﷺ)! Let my father be sacrificed for you! On whom else shall Allah bestow His honor?' The Prophet (ﷺ) said, 'No doubt, death came to him. By Allah, I too wish him good, but by Allah, I do not know what Allah will do with me though I am Allah's Messenger (ﷺ).' By Allah, I never attested the piety of anyone after that.\"",
            "bn": "তিনি বলে চলেন: \"আমি বললাম, আবুস সায়িব, আপনার উপর আল্লাহর রহমত হোক। আপনার ব্যাপারে আমার সাক্ষ্য, আল্লাহ আপনাকে সম্মানিত করেছেন। নবী ﷺ বললেন: তুমি কী করে জানলে যে আল্লাহ তাঁকে সম্মানিত করেছেন? আমি বললাম: হে আল্লাহর রাসূল, আমার পিতা আপনার জন্য কুরবান হোক! তাহলে আল্লাহ আর কাকে সম্মান দেবেন? নবী ﷺ বললেন: তাঁর কাছে তো ইয়াকীন, অর্থাৎ মৃত্যু, এসে গেছে। আল্লাহর কসম, আমি তাঁর জন্য কল্যাণের আশা রাখি। কিন্তু আল্লাহর কসম, আমি আল্লাহর রাসূল হয়েও জানি না আমার সঙ্গে কী করা হবে। আল্লাহর কসম, এরপর আমি আর কখনো কারও পবিত্রতার সাক্ষ্য দিইনি।\""
          },
          {
            "en": "Where the translation says death came to him, the Arabic reads amma huwa fa-qad ja'ahu al-yaqin: as for him, al-yaqin has come to him. That is the verse's own noun, spoken by the Prophet ﷺ over a Companion who had just died, which is why at-Tabari, al-Qurtubi and Ibn Kathir bring it here. At-Tabari also gives a chain in which the wording is fa-qad 'ayana al-yaqin: he has seen the certainty with his own eyes. And the narration carries its own caution: hope for the one who has died, and no verdict spoken on Allah's behalf.",
            "bn": "অনুবাদে যেখানে বলা হয়েছে তাঁর মৃত্যু এসে গেছে, আরবিতে সেখানে আছে: আম্মা হুয়া ফাকাদ জাআহুল ইয়াকীন, তাঁর কাছে তো ইয়াকীন এসে গেছে। এ ঠিক আয়াতেরই শব্দ। সদ্য মারা যাওয়া এক সাহাবীর পাশে দাঁড়িয়ে নবী ﷺ নিজে শব্দটি বলেছেন। এ কারণেই তাবারী, কুরতুবী আর ইবন কাসীর এখানে বর্ণনাটি আনেন। তাবারী আরেকটি সনদও দেন, যেখানে শব্দটা ফাকাদ আয়ানাল ইয়াকীন: তিনি নিশ্চিত জিনিসটি নিজের চোখে দেখে ফেলেছেন। বর্ণনাটি নিজেই একটা সাবধানবাণীও বহন করে। মৃত ব্যক্তির জন্য আশা রাখা যায়, কিন্তু আল্লাহর হয়ে কারও ব্যাপারে রায় দেওয়া যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Until, Rather Than Forever",
          "bn": "চিরকাল নয়, যতক্ষণ না"
        },
        "p": [
          {
            "en": "Al-Qurtubi says the verse holds a single question, that al-yaqin is death, and then raises two objections to sharpen it. If wa'bud rabbaka, worship your Lord, was enough to command worship, what does until the certainty comes to you add? His answer: had the command been left unqualified, a person who worshipped once would have obeyed it. With the limit, the meaning becomes: do not part from this until you die. The word until is not a release from the command. It is what makes the command continuous.",
            "bn": "কুরতুবী বলেন, এ আয়াতে একটিই মাসআলা: ইয়াকীন মানে মৃত্যু। তারপর বিষয়টা পরিষ্কার করতে তিনি দুটি আপত্তি তোলেন। ইবাদতের আদেশ দিতে যদি ওয়া'বুদ রব্বাকা, তোমার রবের ইবাদত করো, এটুকুই যথেষ্ট হয়, তাহলে যতক্ষণ না ইয়াকীন আসে কথাটা কী যোগ করে? তাঁর জবাব: আদেশটা শর্তহীন রাখলে কেউ একবার ইবাদত করলেই আদেশ পালন হয়ে যেত। সীমাটা জুড়ে দেওয়ায় অর্থ দাঁড়ায়: মৃত্যু পর্যন্ত এ থেকে আলাদা হয়ো না। তাই যতক্ষণ না শব্দটা আদেশ থেকে ছুটি দেয় না। বরং এটাই আদেশটাকে বিরামহীন করে।"
          },
          {
            "en": "Why then not abadan, forever? Because, al-Qurtubi answers, al-yaqin says more than abadan: the word abad can bear a single moment as well as all of time. The intent, he says, is that worship continue for the length of his life, as the righteous servant, 'Isa (AS), says in 19:31: and He has enjoined on me prayer and zakat as long as I live. Al-Baghawi draws the same line to Surah Maryam. Al-Qurtubi even derives a ruling from the difference: a man who tells his wife she is divorced forever, and says he meant a day or a month, may take her back.",
            "bn": "তাহলে আবাদান, চিরকাল, বলা হলো না কেন? কুরতুবীর জবাব: আবাদানের চেয়ে ইয়াকীন শব্দটি বেশি জোরালো। কারণ আবাদ শব্দে এক মুহূর্তও বোঝানো যায়, আবার গোটা অনন্তকালও। তিনি বলেন, উদ্দেশ্য হলো সারা জীবন ইবাদত চালিয়ে যাওয়া। যেমন নেক বান্দা ঈসা (আঃ) ১৯:৩১ আয়াতে বলেন: তিনি আমাকে নির্দেশ দিয়েছেন, যতদিন বেঁচে থাকি, সালাত ও যাকাত আদায় করতে। বাগাভীও সূরা মারইয়ামের সঙ্গে একই যোগসূত্র টানেন। কুরতুবী এই পার্থক্য থেকে একটা মাসআলাও বের করেন। কেউ স্ত্রীকে বলল, তুমি চিরকালের জন্য তালাক, তারপর বলল সে একদিন বা এক মাস বুঝিয়েছে, তাহলে সে স্ত্রীকে ফিরিয়ে নিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing, Sitting, Then Lying Down",
          "bn": "দাঁড়িয়ে, বসে, তারপর শুয়ে"
        },
        "p": [
          {
            "en": "What does wa'bud rabbaka cover? The commentators frame it differently without contradicting one another. As-Sa'di reads it at its widest: persist at all times in drawing near to Allah through every kind of worship. The Muyassar says: keep on in the worship of your Lord for the length of your life. Ibn Kathir names prayer as the leading case, worship such as prayer and the like. Al-Qurtubi gives a reason for the command itself: Allah commanded His Prophet ﷺ to worship Him because His servants fell short in serving Him.",
            "bn": "ওয়া'বুদ রব্বাকা কতটুকু জুড়ে আছে? তাফসীরকারেরা কথাটা ভিন্ন ভিন্নভাবে বলেন, তবে একে অপরের বিরোধী নন। সা'দী পড়েন সবচেয়ে বিস্তৃত অর্থে: সব সময় সব ধরনের ইবাদতের মাধ্যমে আল্লাহর নৈকট্য খোঁজায় লেগে থাকো। মুয়াসসার বলে: জীবনভর রবের ইবাদতে অটল থাকো। ইবন কাসীর প্রধান দৃষ্টান্ত হিসেবে সালাতের নাম নেন: সালাত ও এ ধরনের ইবাদত। কুরতুবী আদেশটার একটা কারণও দেন। আল্লাহর বান্দারা তাঁর সেবায় ত্রুটি করেছে, তাই তিনি তাঁর নবী ﷺ-কে ইবাদতের আদেশ দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir draws a ruling from the verse: worship such as prayer stays obligatory on a person as long as his reason is intact, and he prays according to his condition. As support he cites a narration from Sahih al-Bukhari, at number 1117 in the saved text. 'Imran bin Husain (RA) said: \"[I] had piles, so I asked the Prophet (ﷺ) about the prayer. He said, 'Pray while standing and if you can't, pray while sitting and if you cannot do even that, then pray lying on your side.'\"",
            "bn": "ইবন কাসীর আয়াত থেকে একটি বিধান বের করেন। মানুষের বিবেকবুদ্ধি যতদিন ঠিক থাকে, ততদিন সালাতের মতো ইবাদত তার উপর ফরজ থাকে। সে নিজের অবস্থা অনুযায়ী সালাত আদায় করবে। এর সমর্থনে তিনি সহীহ বুখারীর একটি বর্ণনা আনেন, সংরক্ষিত পাঠে যার নম্বর ১১১৭। ইমরান ইবন হুসাইন (রাঃ) বলেন: \"আমার অর্শরোগ ছিল। তাই নবী ﷺ-কে সালাত সম্পর্কে জিজ্ঞেস করলাম। তিনি বললেন: দাঁড়িয়ে সালাত পড়ো। না পারলে বসে পড়ো। তাও না পারলে কাত হয়ে শুয়ে পড়ো।\""
          },
          {
            "en": "Read together, the ruling and the narration fit the verse's two parts. Until sets the length: as long as life and a sound mind last. The narration sets the shape: standing, then sitting, then lying on the side. The command bends to the body, and it does not lapse while the body weakens. That is the mercy inside a command that runs to death. In Ibn Kathir's ruling it never asks for more than the present state allows, and it never stops asking for what that state still allows.",
            "bn": "বিধান আর বর্ণনা একসঙ্গে পড়লে আয়াতের দুই অংশের সঙ্গে মিলে যায়। যতক্ষণ না শব্দটা ঠিক করে সময়ের দৈর্ঘ্য: যতদিন জীবন আছে, বিবেকবুদ্ধি ঠিক আছে। বর্ণনাটা ঠিক করে ধরন: দাঁড়িয়ে, না পারলে বসে, তাও না পারলে কাত হয়ে। আদেশটা শরীরের সঙ্গে মানিয়ে নেয়, তবে শরীর দুর্বল হলে বাতিল হয়ে যায় না। মৃত্যু পর্যন্ত চলা এই আদেশের ভেতরে এটাই রহমত। ইবন কাসীরের বিধান অনুযায়ী বর্তমান অবস্থা যতটুকু সয়, তার বেশি এ আদেশ চায় না। আবার সেই অবস্থা যতটুকু সয়, ততটুকু চাওয়াও কখনো থামায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Never Retired",
          "bn": "যে জ্ঞান অবসর নেয়নি"
        },
        "p": [
          {
            "en": "Ibn Kathir also uses the verse against a reading he condemns. Some, whom he calls al-malahida, deviators, held that al-yaqin here means ma'rifa, spiritual knowing, so that once any of them reached that knowing, the duties of the law fell away from him. Ibn Kathir's words for this are severe: it is kufr, misguidance and ignorance. The verdict is his, and this article reports it as his. It passes no judgment on any living person or group, and gives no one licence to pronounce it on others.",
            "bn": "ইবন কাসীর এ আয়াতকে এমন এক ব্যাখ্যার বিরুদ্ধেও দাঁড় করান, যাকে তিনি কঠোরভাবে প্রত্যাখ্যান করেন। কিছু লোক, যাদের তিনি মালাহিদা বা বিপথগামী বলেন, দাবি করত যে এখানে ইয়াকীন মানে মা'রিফা, অর্থাৎ আত্মিক জ্ঞান। তাদের মতে কেউ সেই জ্ঞানে পৌঁছে গেলে শরীয়তের দায়িত্ব তার উপর থেকে উঠে যায়। ইবন কাসীরের ভাষা এখানে কঠিন: এটা কুফর, গোমরাহি আর অজ্ঞতা। রায়টা তাঁর, আর এ লেখা তাঁর রায় হিসেবেই তা উদ্ধৃত করছে। কোনো জীবিত মানুষ বা দল সম্পর্কে এ লেখা কোনো রায় দেয় না, আর অন্যের উপর এ রায় চাপানোর অনুমতিও কাউকে দেয় না।"
          },
          {
            "en": "His argument comes from the lives of those who knew most. The prophets, peace be upon them, and their companions were the most knowledgeable of people about Allah, about His rights, His attributes and the reverence He is owed. With all that, they were the most devoted in worship and the most constant in good deeds until the time of death. If knowing released anyone from worship, the argument runs, it would have released them first, and it did the opposite. So al-yaqin here, he concludes, is death, as he stated at the start.",
            "bn": "তাঁর যুক্তি আসে সবচেয়ে বেশি জানা মানুষদের জীবন থেকে। নবীগণ (আঃ) ও তাঁদের সঙ্গীরা আল্লাহকে, তাঁর হক, তাঁর গুণাবলি আর তাঁর প্রাপ্য সম্মানকে সবার চেয়ে বেশি জানতেন। তবু তাঁরাই ছিলেন সবচেয়ে বেশি ইবাদতগুজার, আর মৃত্যু পর্যন্ত নেক কাজে সবচেয়ে অবিচল। যুক্তিটা দাঁড়ায় এমন: জ্ঞান যদি কাউকে ইবাদত থেকে ছুটি দিত, তাহলে আগে তাঁদেরই দিত। অথচ ঘটেছে উল্টোটা। তাই তাঁর সিদ্ধান্ত, এখানে ইয়াকীন মানে মৃত্যু, যেমনটি তিনি শুরুতেই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi preserves a saying of 'Umar ibn 'Abd al-'Aziz that turns the word back on the reader: I have never seen a certainty more like doubt than people's certainty of death, and then they do not prepare for it. Al-Qurtubi explains: as if they were in doubt about it. The verse names death by its certainty, and 'Umar's remark names the gap between knowing it and living as though one knew. The surah's last command is the way across that gap, one prayer at a time, until the certain thing arrives.",
            "bn": "কুরতুবী উমর ইবন আবদুল আযীযের একটি উক্তি সংরক্ষণ করেছেন, যা শব্দটাকে পাঠকের দিকেই ফিরিয়ে দেয়: মৃত্যুর ব্যাপারে মানুষের নিশ্চিত বিশ্বাসের চেয়ে সন্দেহের মতো দেখতে আর কোনো নিশ্চিত বিশ্বাস আমি দেখিনি, অথচ তারা এর জন্য প্রস্তুতি নেয় না। কুরতুবী ব্যাখ্যা করেন: যেন তারা এ ব্যাপারে সন্দেহে আছে। আয়াত মৃত্যুকে ডেকেছে তার নিশ্চয়তার নামে। উমরের কথা ধরিয়ে দেয় জানা আর সেই জানা অনুযায়ী বাঁচার মাঝের ফাঁকটুকু। সূরার শেষ আদেশই সেই ফাঁক পার হওয়ার পথ: এক এক ওয়াক্ত সালাত করে, যতক্ষণ না নিশ্চিত জিনিসটি এসে পৌঁছায়।"
          }
        ]
      }
    ]
  }
});
