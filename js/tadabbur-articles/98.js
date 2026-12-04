/**
 * Tadabbur long-form articles — surah 98.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "98:1": {
    "sections": [
      {
        "h": {
          "en": "Two Groups, One Awaited Proof",
          "bn": "দুই দল, এক প্রতীক্ষিত প্রমাণ"
        },
        "p": [
          {
            "en": "Lam yakuni alladhina kafaru min ahli al-kitabi wa-al-mushrikina munfakkina hatta ta'tiyahumu al-bayyinah: those who disbelieved among the People of the Scripture and the polytheists were not going to let go until the clear proof came to them. Al-Baghawi identifies the People of the Book as the Jews and the Christians, and the polytheists as the worshippers of idols. Ibn Kathir widens the second group to worshippers of idols and of fire, Arab and non-Arab, and as-Sa'di to the polytheists of every kind of nation.",
            "bn": "লাম ইয়াকুনিল্লাযীনা কাফারূ মিন আহলিল কিতাবি ওয়াল মুশরিকীনা মুনফাক্কীনা হাত্তা তা'তিয়াহুমুল বাইয়্যিনাহ: কিতাবধারীদের মধ্যে যারা কুফরি করেছিল তারা আর মুশরিকরা নিজেদের অবস্থান ছাড়ার লোক ছিল না, যতক্ষণ না তাদের কাছে সুস্পষ্ট প্রমাণ আসে। বাগাভী বলেন, আহলে কিতাব মানে ইহুদি ও খ্রিস্টান, আর মুশরিক মানে মূর্তিপূজারি। ইবন কাসীর দ্বিতীয় দলটিকে আরও বড় করে দেখান: আরব ও অনারব, মূর্তি ও আগুনের পূজারি সবাই। সা'দীর ভাষায়, সব জাতির সব ধরনের মুশরিক।"
          },
          {
            "en": "Al-Qurtubi reports Ibn 'Abbas (RA) placing both groups in the setting of the revelation: the People of the Book were the Jews of Yathrib, Qurayzah, an-Nadir and Banu Qaynuqa', and the polytheists were those in and around Mecca and Medina, the polytheists of Quraysh. Where the surah itself came down is disputed. Al-Qurtubi gives it as Meccan in the view of Yahya ibn Sallam and Medinan in the view of Ibn 'Abbas and the majority. Ibn Kathir heads it Medinan; al-Baghawi heads it Meccan.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন, যেখানে দুই দলকেই নাজিলের প্রেক্ষাপটে বসানো হয়েছে। আহলে কিতাব হলো ইয়াসরিবের ইহুদিরা: কুরাইযা, নাদীর আর বনু কায়নুকা। আর মুশরিক হলো মক্কা ও মদীনা এবং তার আশপাশের লোকেরা, অর্থাৎ কুরাইশের মুশরিকরা। সূরাটি কোথায় নাজিল হয়েছে, তা নিয়েও মতভেদ আছে। কুরতুবী জানান, ইয়াহইয়া ইবন সাল্লামের মতে সূরাটি মাক্কী, আর ইবন আব্বাস ও অধিকাংশের মতে মাদানী। ইবন কাসীর শিরোনামে লেখেন মাদানী, বাগাভী লেখেন মাক্কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Going to Let Go",
          "bn": "যারা ছাড়ার লোক ছিল না"
        },
        "p": [
          {
            "en": "Everything turns on munfakkin. At-Tabari opens by saying the people of interpretation differed over it. The first group read it as muntahin, desisting: the disbelievers among the people of the Torah and the Injil, and the idol-worshipping polytheists, were not going to desist until this Qur'an came to them. He gives it with chains from Mujahid, they were not going to desist until the truth became clear to them; from Qatadah, desisting from what they were in; and from Ibn Zayd. Ibn Kathir quotes Mujahid and Qatadah to the same effect.",
            "bn": "সব কিছু ঘোরে মুনফাক্কীন শব্দটিকে ঘিরে। তাবারী শুরুতেই বলেন, এর ব্যাখ্যায় মুফাসসিরদের মতভেদ আছে। প্রথম দল এর অর্থ করেছেন মুনতাহীন, অর্থাৎ বিরত হওয়া। তাওরাত ও ইনজীলের অনুসারীদের মধ্যে যারা কাফির, আর মূর্তিপূজারি মুশরিকরা, এই কুরআন না আসা পর্যন্ত বিরত হওয়ার লোক ছিল না। তাবারী সনদসহ মুজাহিদের কথা আনেন: সত্য স্পষ্ট না হওয়া পর্যন্ত তারা বিরত হতো না। কাতাদার কথা: যাতে তারা ছিল, তা থেকে বিরত হওয়া। ইবন যায়দের কথাও আনেন। ইবন কাসীরও মুজাহিদ ও কাতাদার একই কথা উদ্ধৃত করেন।"
          },
          {
            "en": "Al-Baghawi gives the same gloss, desisting from their disbelief and shirk, and adds the linguists' sense, moving away and coming apart, as one says fakaktu ash-shay'a fa-nfakka: I unfastened the thing and it came loose. As-Sa'di fills in the picture. They would remain in their error and straying, and the passing of years would add nothing to them but disbelief, until the clear proof came. The Muyassar: they were not going to leave their disbelief until the sign came that they had been promised in the earlier books.",
            "bn": "বাগাভীও একই অর্থ দেন: কুফর ও শিরক থেকে বিরত হওয়া। সঙ্গে ভাষাবিদদের অর্থটাও যোগ করেন: সরে যাওয়া, আলাদা হয়ে যাওয়া। আরবিতে বলা হয়, ফাকাকতুশ শাইআ ফানফাক্কা, আমি জিনিসটার বাঁধন খুললাম, আর তা খুলে গেল। সা'দী ছবিটা পূর্ণ করেন। তারা নিজেদের গোমরাহি আর ভ্রান্তিতেই থেকে যেত। বছরের পর বছর গেলেও তাদের কুফর শুধু বাড়ত, যতক্ষণ না স্পষ্ট প্রমাণ আসে। মুয়াসসারের ভাষায়: আগের কিতাবগুলোতে যে নিদর্শনের ওয়াদা তাদের দেওয়া হয়েছিল, তা না আসা পর্যন্ত তারা কুফর ছাড়ত না।"
          },
          {
            "en": "A second group, in at-Tabari's account, read the word another way: the People of the Book were not going to give up the description of Muhammad ﷺ in their book until he was sent, and once he was sent they divided over him. Al-Qurtubi gives this in the name of Ibn Kaysan, adding that once he was sent they envied and denied him. He extends it to the polytheists: they spoke no ill of him and called him al-Amin until the proof came on his tongue and he was sent to them, and then they turned hostile.",
            "bn": "তাবারীর বর্ণনায় দ্বিতীয় একটি দল শব্দটিকে অন্যভাবে পড়েছেন। তাঁদের মতে, মুহাম্মাদ ﷺ প্রেরিত না হওয়া পর্যন্ত আহলে কিতাব নিজেদের কিতাবে থাকা তাঁর গুণাবলির কথা ছাড়েনি। তিনি প্রেরিত হলে তারা তাঁকে নিয়ে বিভক্ত হয়ে পড়ে। কুরতুবী এই মতটি ইবন কাইসানের নামে আনেন, আর যোগ করেন যে প্রেরিত হওয়ার পর তারা তাঁকে হিংসা করল, অস্বীকার করল। মুশরিকদের ক্ষেত্রেও তিনি একই কথা টানেন। তারা তাঁর সম্পর্কে মন্দ কিছু বলত না, তাঁকে ডাকত আল-আমীন। তারপর তাঁর মুখে প্রমাণ এল, তিনি তাদের কাছে প্রেরিত হলেন, আর তখনই তারা শত্রু হয়ে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Chooses Apart",
          "bn": "তাবারীর বাছাই: আলাদা হওয়া"
        },
        "p": [
          {
            "en": "At-Tabari then gives the reading he judges most correct, and it is neither of the two. The meaning, he says, is that the disbelievers among the People of the Book and the polytheists were not muftariqin, divided, over the matter of Muhammad until the clear proof came, which is Allah's sending him as messenger to His creation. His reason lies in the word. Munfakkin here is from the infikak of two things one from the other, which is why it stands without a predicate; had it meant ma zala, 'still went on', it would have needed one to complete it.",
            "bn": "এরপর তাবারী নিজের বিচারে সবচেয়ে সঠিক মতটি দেন, আর সেটি আগের দুটির কোনোটিই নয়। তাঁর মতে অর্থ হলো: আহলে কিতাবের কাফিররা আর মুশরিকরা মুহাম্মাদের বিষয়ে মুফতারিকীন, অর্থাৎ বিভক্ত ছিল না, যতক্ষণ না সুস্পষ্ট প্রমাণ এল। সেই প্রমাণ হলো আল্লাহর পক্ষ থেকে তাঁকে সৃষ্টির কাছে রসূল করে পাঠানো। কারণটা তিনি খোঁজেন শব্দের ভেতরেই। এখানে মুনফাক্কীন এসেছে ইনফিকাক থেকে, দুটি জিনিস একটি থেকে অন্যটি আলাদা হওয়া। তাই শব্দটি খবর ছাড়াই দাঁড়াতে পারে। এর অর্থ যদি মা যালা, অর্থাৎ 'থেকেই গেল' হতো, তবে বাক্য পূর্ণ করতে একটি খবর লাগত।"
          },
          {
            "en": "Al-Qurtubi notes the other sense of the word, as in ma nfakaktu af'alu kadha, I never stopped doing it, and lists further readings with 'it is said': they would not die, or their term would not pass, until the proof came. Some linguists, in al-Qurtubi, read munfakkin as halikin, perishing: they would not be punished or destroyed until the proof was established against them by messengers and books. Al-Baghawi gives that reading from some authorities on the language, then his verdict: the first, desisting from disbelief, is the sounder. The difference is kept here as they leave it.",
            "bn": "কুরতুবী শব্দটির অন্য অর্থটিও লিখে রাখেন। আরবরা বলে, মানফাকাকতু আফআলু কাযা, অর্থাৎ আমি এ কাজ করা থামাইনি। এরপর 'বলা হয়' দিয়ে আরও ব্যাখ্যা দেন: প্রমাণ না আসা পর্যন্ত তারা মারা যেত না, কিংবা তাদের মেয়াদ ফুরাত না। কুরতুবী কিছু ভাষাবিদের মতও আনেন, যাঁরা মুনফাক্কীনের অর্থ করেছেন হালিকীন, অর্থাৎ ধ্বংস হওয়া। তখন অর্থ দাঁড়ায়: রসূল ও কিতাব দিয়ে তাদের বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত না হওয়া পর্যন্ত তাদের শাস্তি দেওয়া হতো না, ধ্বংস করা হতো না। বাগাভীও কয়েকজন ভাষাবিদ থেকে এই ব্যাখ্যা আনেন, তারপর রায় দেন: প্রথম ব্যাখ্যাটি, অর্থাৎ কুফর থেকে বিরত হওয়া, বেশি সঠিক। মতভেদটা তাঁরা যেভাবে রেখেছেন, এখানেও সেভাবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Proof Is a Messenger",
          "bn": "প্রমাণটি একজন রসূল"
        },
        "p": [
          {
            "en": "Hatta ta'tiyahumu al-bayyinah: until the clear proof came to them. Al-Baghawi notes that the verb is future in form and past in meaning: until it came. What is the bayyinah? For al-Baghawi it is the clear argument, meaning Muhammad ﷺ, who brought them the Qur'an, laid bare their errors and called them to faith. Al-Qurtubi says plainly that the bayyinah is Muhammad ﷺ. Qatadah, in at-Tabari, and Ibn Kathir say: this Qur'an. Ma'arif al-Qur'an gives al-Bayyinah, the Clear Proof, as a description of the Final Messenger ﷺ.",
            "bn": "হাত্তা তা'তিয়াহুমুল বাইয়্যিনাহ: যতক্ষণ না তাদের কাছে সুস্পষ্ট প্রমাণ আসে। বাগাভী খেয়াল করান, ক্রিয়াটি রূপে ভবিষ্যৎ, অর্থে অতীত: যতক্ষণ না তা এল। বাইয়্যিনাহ কী? বাগাভীর কাছে এটি স্পষ্ট দলিল, অর্থাৎ মুহাম্মাদ ﷺ। তিনি তাদের কাছে কুরআন নিয়ে এলেন, তাদের ভুলগুলো খুলে দেখালেন, তাদের ঈমানের দিকে ডাকলেন। কুরতুবী সোজাসুজি বলেন, বাইয়্যিনাহ হলেন মুহাম্মাদ ﷺ। তাবারীর বর্ণনায় কাতাদা, আর ইবন কাসীর বলেন: এই কুরআন। মাআরিফুল কুরআন বলে, শেষ রসূল ﷺ-ই সেই সত্তা, যাঁকে আল-বাইয়্যিনাহ বলা হয়েছে।"
          },
          {
            "en": "The next verse, 98:2, settles it: rasulun mina Allah, a Messenger from Allah. As-Sa'di, Ibn Kathir and al-Baghawi each say Allah there explains the bayyinah, and the Muyassar names him: the Messenger of Allah, Muhammad ﷺ. Az-Zajjaj, in al-Qurtubi, parses rasul as standing in place of al-bayyinah; al-Farra' supplies 'it is a messenger', since a person can be called someone's proof. At-Tabari notes an indefinite noun following a definite one, as in 85:15 and 85:16, and al-Qurtubi that the reading of Ubayy (RA) and Ibn Mas'ud (RA) has rasulan, in the accusative.",
            "bn": "পরের আয়াত ৯৮:২ বিষয়টা মীমাংসা করে দেয়: রাসূলুম মিনাল্লাহ, আল্লাহর পক্ষ থেকে একজন রসূল। সা'দী, ইবন কাসীর ও বাগাভী প্রত্যেকেই বলেন, এখানে আল্লাহ বাইয়্যিনাহর ব্যাখ্যা দিচ্ছেন। মুয়াসসার নাম ধরেই বলে: আল্লাহর রসূল মুহাম্মাদ ﷺ। কুরতুবী যাজ্জাজের বিশ্লেষণ আনেন: রাসূল শব্দটি আল-বাইয়্যিনাহর স্থলাভিষিক্ত। ফাররা উহ্য শব্দ ধরে পড়েন, 'তা একজন রসূল', কারণ কোনো মানুষকেও কারও প্রমাণ বলা যায়। তাবারী দেখান, নির্দিষ্ট শব্দের পরে এসেছে অনির্দিষ্ট শব্দ, যেমন ৮৫:১৫ ও ৮৫:১৬ আয়াতে। কুরতুবী জানান, উবাই (রাঃ) ও ইবন মাসঊদ (রাঃ)-এর কিরাআতে আছে রাসূলান, যবর দিয়ে।"
          },
          {
            "en": "Whom does the verse finally concern? Al-Baghawi answers: those of both groups who believed. They did not desist from disbelief until the Messenger came and called them to faith; they believed, and Allah rescued them from ignorance and error. Al-Qurtubi reports from the scholars a division of the passage: from the opening to the word qayyimah in 98:3, its ruling concerns those of the People of the Book and the polytheists who believed; from 98:4, those who did not believe after the proofs were established. On this reading the surah's first verse is about a rescue.",
            "bn": "শেষ পর্যন্ত আয়াতটি কাদের নিয়ে? বাগাভীর উত্তর: দুই দলের মধ্যে যারা ঈমান এনেছিল। রসূল এসে তাদের ঈমানের দিকে না ডাকা পর্যন্ত তারা কুফর থেকে বিরত হয়নি। তারপর তারা ঈমান আনল, আর আল্লাহ তাদের অজ্ঞতা ও গোমরাহি থেকে উদ্ধার করলেন। কুরতুবী আলেমদের কাছ থেকে অংশটির একটি ভাগ বর্ণনা করেন। শুরু থেকে ৯৮:৩ আয়াতের কাইয়্যিমাহ শব্দ পর্যন্ত বিধানটি আহলে কিতাব ও মুশরিকদের মধ্যে যারা ঈমান এনেছে তাদের নিয়ে। আর ৯৮:৪ থেকে কথা তাদের নিয়ে, যারা প্রমাণ প্রতিষ্ঠার পরও ঈমান আনেনি। এই পাঠে সূরার প্রথম আয়াতটি এক উদ্ধারের গল্প।"
          }
        ]
      },
      {
        "h": {
          "en": "Pages Kept Clean, Writings Upright",
          "bn": "পবিত্র পাতা, সোজা লেখা"
        },
        "p": [
          {
            "en": "Yatlu suhufan mutahharah: reciting purified pages. Al-Qurtubi and al-Baghawi both note that he ﷺ recited from memory, not from a written page, since he neither read nor wrote; the pages are what the recitation contains. Purified from what? At-Tabari: from falsehood. Al-Qurtubi reports Ibn 'Abbas, from forgery, doubt, hypocrisy and misguidance, and Qatadah, from falsehood. As-Sa'di reads it as guarded from the approach of devils, touched only by the purified, because they hold the highest of speech.",
            "bn": "ইয়াতলূ সুহুফাম মুতাহহারাহ: যিনি পাঠ করেন পবিত্র সহীফা। কুরতুবী ও বাগাভী দুজনেই বলেন, তিনি ﷺ পাঠ করতেন মুখস্থ থেকে, লেখা পাতা দেখে নয়, কারণ তিনি লিখতে-পড়তে জানতেন না। সহীফা বলতে বোঝানো হয়েছে পাঠের ভেতরের লেখাটুকু। কিসের থেকে পবিত্র? তাবারী বলেন: বাতিল থেকে। কুরতুবী ইবন আব্বাসের কথা আনেন: মিথ্যা রচনা, সন্দেহ, নিফাক আর গোমরাহি থেকে। আর কাতাদার কথা: বাতিল থেকে। সা'দী অর্থ করেন, শয়তানের নাগাল থেকে সুরক্ষিত, পবিত্ররা ছাড়া কেউ তা ছোঁয় না, কারণ এতে আছে সর্বোচ্চ স্তরের কালাম।"
          },
          {
            "en": "Others look upward. Ibn Kathir says the Qur'an he recites is written in purified pages in the highest assembly, and cites 80:13 to 80:16: pages honoured, raised, purified, in the hands of noble, righteous scribes. Al-Qurtubi reports a view that they are the pages with Allah in the Mother of the Book, and al-Hasan's: pages in heaven. Qatadah, in at-Tabari: the verse mentions the Qur'an with the finest mention and praises it with the finest praise.",
            "bn": "কেউ কেউ দৃষ্টি তোলেন উপরের দিকে। ইবন কাসীর বলেন, তিনি যে কুরআন পাঠ করেন, তা ঊর্ধ্বজগতের মহাসভায় পবিত্র সহীফায় লেখা আছে। প্রমাণ হিসেবে তিনি আনেন ৮০:১৩ থেকে ৮০:১৬ আয়াত: সম্মানিত, উচ্চ, পবিত্র সহীফা, সম্মানিত সৎ লেখকদের হাতে। কুরতুবী একটি মত আনেন যে এগুলো আল্লাহর কাছে উম্মুল কিতাবে থাকা সহীফা। হাসানের মতে, আসমানের সহীফা। তাবারীর বর্ণনায় কাতাদা বলেন: এখানে কুরআনকে উল্লেখ করা হয়েছে সবচেয়ে সুন্দরভাবে, প্রশংসা করা হয়েছে সবচেয়ে সুন্দর প্রশংসায়।"
          },
          {
            "en": "Fiha kutubun qayyimah: in them are upright writings. At-Tabari: writings from Allah, just and straight, with no error in them because they are from Allah; Ibn Zayd: straight and balanced. Al-Qurtubi raises the obvious puzzle. Pages are books, so how do pages hold books? His answer: kutub here means rulings, as kataba Allah in 58:21 means Allah has decreed. Or the Qur'an is called books because it gathers many kinds of exposition. As-Sa'di: truthful reports and just commands that guide to the truth. Al-Baghawi: the verses and rulings written in them, without any crookedness.",
            "bn": "ফীহা কুতুবুন কাইয়্যিমাহ: তাতে আছে সঠিক লেখা। তাবারীর ব্যাখ্যা: আল্লাহর পক্ষ থেকে ন্যায়নিষ্ঠ, সোজা লেখা, যাতে কোনো ভুল নেই, কারণ তা আল্লাহর কাছ থেকে এসেছে। ইবন যায়দ বলেন: সোজা ও ভারসাম্যপূর্ণ। কুরতুবী একটা স্বাভাবিক প্রশ্ন তোলেন। সহীফা তো কিতাবই, তাহলে সহীফার ভেতরে কিতাব থাকে কীভাবে? তাঁর উত্তর: এখানে কুতুব মানে বিধান, যেমন ৫৮:২১ আয়াতে কাতাবাল্লাহ মানে আল্লাহ ফয়সালা করে দিয়েছেন। অথবা কুরআনকেই কিতাবসমূহ বলা হয়েছে, কারণ তাতে নানা ধরনের বর্ণনা একত্র হয়েছে। সা'দী বলেন: সত্য সংবাদ আর ন্যায়সংগত আদেশ, যা সত্যের দিকে পথ দেখায়। বাগাভী বলেন: তাতে লেখা আয়াত ও বিধান, যাতে কোনো বক্রতা নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "They Split Once It Came",
          "bn": "প্রমাণ আসার পরই ভাঙন"
        },
        "p": [
          {
            "en": "Then 98:4: wa ma tafarraqa alladhina utu al-kitaba illa min ba'di ma ja'athumu al-bayyinah, and those given the Scripture did not divide until after the clear proof came to them. At-Tabari names who is meant: the Jews and the Christians, who divided over Muhammad ﷺ only after the proof came. Before he was sent they were not divided over his being a prophet; once he was sent, some denied him and some believed. Al-Baghawi gives this as what the commentators said, and the Muyassar gives the reason for the earlier agreement: they found his description in their books.",
            "bn": "এরপর ৯৮:৪: ওয়ামা তাফাররাকাল্লাযীনা ঊতুল কিতাবা ইল্লা মিম বা'দি মা জাআতহুমুল বাইয়্যিনাহ। যাদের কিতাব দেওয়া হয়েছিল, তারা বিভক্ত হলো তাদের কাছে সুস্পষ্ট প্রমাণ আসার পরেই। কারা এরা, তাবারী নাম ধরে বলেন: ইহুদি ও খ্রিস্টানরা, যারা প্রমাণ আসার পরই মুহাম্মাদ ﷺ-কে নিয়ে বিভক্ত হলো। তাঁর আগমনের আগে তিনি যে নবী, এ নিয়ে তাদের মধ্যে বিভেদ ছিল না। তিনি প্রেরিত হলে কেউ অস্বীকার করল, কেউ ঈমান আনল। বাগাভী এটাকে মুফাসসিরদের কথা হিসেবে আনেন। আগের সেই ঐকমত্যের কারণও মুয়াসসার বলে দেয়: নিজেদের কিতাবে তারা তাঁর গুণাবলি পেয়েছিল।"
          },
          {
            "en": "Al-Qurtubi asks why only the People of the Book are named here, when the polytheists stood beside them in 98:1. Knowledge was presumed of them, he answers, so if they divided, those with no book fit the description all the more. The bayyinah here, he says, is Muhammad ﷺ, or else the statement in their own books that he is a sent prophet; al-Baghawi takes the second. Ibn Kathir reads more widely, beside 3:105: the people of the earlier scriptures differed over what Allah intended in their books.",
            "bn": "কুরতুবী প্রশ্ন তোলেন, ৯৮:১ আয়াতে মুশরিকরা পাশে থাকলেও এখানে শুধু আহলে কিতাবের নাম কেন? তাঁর উত্তর: তাদের কাছ থেকে জ্ঞান আশা করা হতো। তারাই যদি বিভক্ত হয়, তবে যাদের কোনো কিতাব নেই, তারা এই বর্ণনার আরও বেশি উপযুক্ত। তিনি বলেন, এখানে বাইয়্যিনাহ হলেন মুহাম্মাদ ﷺ, অথবা তাদের নিজেদের কিতাবে থাকা এই বক্তব্য যে তিনি প্রেরিত নবী। বাগাভী দ্বিতীয়টি নেন। ইবন কাসীর আয়াতটিকে আরও বড় পরিসরে পড়েন, ৩:১০৫ আয়াতের পাশে রেখে: আগের কিতাবধারীরা মতভেদ করেছিল, আল্লাহ তাদের কিতাবে কী চেয়েছেন তা নিয়ে।"
          },
          {
            "en": "As-Sa'di draws the sharpest line. The proof that came was the very thing that obliges those who receive it to come together and agree, he says, and all the books had come with one root and one religion; yet for those who refused it, guidance only deepened their straying and insight only their blindness. At-Tabari's reading of 98:1 now makes sense of the pairing: the people who were not divided before the proof are the people who divided after it. The division came after knowledge, not for want of it.",
            "bn": "সবচেয়ে স্পষ্ট রেখাটি টানেন সা'দী। তিনি বলেন, যে প্রমাণ এসেছিল, তা-ই তো গ্রহণকারীদের এক হতে আর একমত হতে বাধ্য করে। সব কিতাব এসেছিল একই মূল আর একই দ্বীন নিয়ে। তবু যারা তা প্রত্যাখ্যান করল, হেদায়াত তাদের গোমরাহিই বাড়াল, অন্তর্দৃষ্টি বাড়াল অন্ধত্ব। এখানে এসে ৯৮:১ আয়াতের তাবারীর ব্যাখ্যা জোড়াটার অর্থ বুঝিয়ে দেয়। প্রমাণের আগে যারা বিভক্ত ছিল না, প্রমাণের পরে তারাই বিভক্ত হলো। বিভেদ এসেছে জ্ঞান আসার পরে, জ্ঞানের অভাবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ubayy Wept at His Name",
          "bn": "নিজের নাম শুনে উবাইয়ের কান্না"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays a report on the merit of this surah and says it is not sound; Ibn al-'Arabi, in al-Qurtubi, calls it false. The sound report, Ibn al-'Arabi says, is the one from Anas (RA). Al-Bukhari gives it in his Sahih (4959): The Prophet ﷺ said to Ubayy, 'Allah has commanded me to recite to you: Lam yakuni alladhina kafaru.' He said, 'And He named me?' He said, 'Yes.' And he wept. It concerns the surah as a whole, whose opening words are this verse's.",
            "bn": "কুরতুবী এই সূরার ফজিলত নিয়ে একটি বর্ণনা আনেন, তারপর বলেন তা সহীহ নয়। তাঁর উদ্ধৃতিতে ইবনুল আরাবী সেটিকে বাতিল বলেন। ইবনুল আরাবীর মতে সহীহ বর্ণনা হলো আনাস (রাঃ)-এর বর্ণনাটি। ইমাম বুখারী তা তাঁর সহীহ গ্রন্থে (৪৯৫৯) এনেছেন: নবী ﷺ উবাইকে বললেন, 'আল্লাহ আমাকে আদেশ করেছেন তোমাকে পড়ে শোনাতে: লাম ইয়াকুনিল্লাযীনা কাফারূ।' তিনি বললেন, 'তিনি আমার নাম নিয়েছেন?' নবী ﷺ বললেন, 'হ্যাঁ।' তখন তিনি কেঁদে ফেললেন। বর্ণনাটি পুরো সূরা নিয়ে, আর সূরার প্রথম শব্দগুলো এই আয়াতেরই।"
          },
          {
            "en": "Why recite it to Ubayy? Al-Qurtubi draws from it the scholar's reciting to the learner, and reports two reasons given. One: to teach humility, so that no one disdains learning from, or reciting to, someone of lower rank. Two: Ubayy was quickest to take the Prophet's ﷺ wording, so he would recite as he heard and teach others. Ibn Kathir calls it a recitation of conveying, confirming and warning, not of learning or recollection, given to strengthen Ubayy's faith. The surah that opens on people who would not let go was received by one man with tears.",
            "bn": "উবাইকেই কেন পড়ে শোনানো হলো? কুরতুবী এখান থেকে আলেমের পক্ষ থেকে ছাত্রকে পড়ে শোনানোর বিধান বের করেন, আর দুটি কারণ বর্ণনা করেন। এক, বিনয় শেখানো, যাতে মর্যাদায় নিচের কারও কাছে শিখতে বা তাকে পড়ে শোনাতে কেউ নাক না সিঁটকায়। দুই, নবী ﷺ-এর শব্দ সবচেয়ে দ্রুত আয়ত্ত করতেন উবাই। তাই তিনি যেমন শুনবেন তেমন পড়বেন, অন্যকেও শেখাবেন। ইবন কাসীর বলেন, এ ছিল পৌঁছে দেওয়া, দৃঢ় করা আর সতর্ক করার তিলাওয়াত, শেখা বা স্মরণ করার নয়, উবাইয়ের ঈমান মজবুত করার জন্য। যে সূরা শুরু হয় নিজের অবস্থান ছাড়তে নারাজ মানুষদের কথা দিয়ে, একজন মানুষ তা গ্রহণ করলেন চোখের পানিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Description, Not Accusation",
          "bn": "বিবরণ আছে, অভিযোগ নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. These verses name the People of the Scripture and the polytheists, and the commentators name the Jews of Yathrib, the Christians and the polytheists of Quraysh. The verses describe what the text describes, about the people they addressed when the proof came. They license nothing against any living person or community, and this article applies them to no group today. Al-Baghawi, and the scholars in al-Qurtubi, read the opening as a verse about those who believed: what it records first is a rescue.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এই আয়াতগুলো আহলে কিতাব ও মুশরিকদের নাম নেয়, আর মুফাসসিররা নাম নেন ইয়াসরিবের ইহুদি, খ্রিস্টান আর কুরাইশের মুশরিকদের। আয়াতগুলো তা-ই বর্ণনা করে, যা পাঠে আছে, প্রমাণ আসার সময় যাদের সম্বোধন করা হয়েছিল তাদের নিয়ে। জীবিত কোনো মানুষ বা কোনো জাতির বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। এই লেখাও আজকের কোনো দলের উপর এগুলো খাটায় না। বাগাভী এবং কুরতুবীর উদ্ধৃত আলেমরা সূরার শুরুকে পড়েছেন ঈমান আনা মানুষদের আয়াত হিসেবে। এখানে প্রথমে যা লেখা আছে, তা এক উদ্ধারের কথা।"
          },
          {
            "en": "So the verses turn back on the reader. Everyone holds something until a proof moves them, and any community that receives knowledge can divide over it. At-Tabari's reading and as-Sa'di's warning meet here: the proof that should gather people can become the line along which they split. When a clear proof reaches me, do I let go of what it corrects? And do I draw closer to those who received it with me, or further away?",
            "bn": "তাই আয়াতগুলো ফিরে আসে পাঠকের দিকে। প্রমাণ নাড়া না দেওয়া পর্যন্ত প্রত্যেকেই কিছু না কিছু আঁকড়ে থাকে। আর যে জাতির কাছেই জ্ঞান আসে, তারা সেটা নিয়ে বিভক্ত হতে পারে। তাবারীর ব্যাখ্যা আর সা'দীর সতর্কবাণী এখানে এসে মেলে। যে প্রমাণ মানুষকে কাছে টানার কথা, সেটাই হয়ে যেতে পারে তাদের ভাগ হওয়ার রেখা। সুস্পষ্ট প্রমাণ যখন আমার কাছে পৌঁছায়, তা যা শুধরে দেয় আমি কি তা ছাড়ি? যারা আমার সঙ্গে তা পেয়েছে, আমি কি তাদের কাছে আসি, নাকি আরও দূরে সরে যাই?"
          }
        ]
      }
    ]
  },
  "98:5": {
    "sections": [
      {
        "h": {
          "en": "What the Verse Answers",
          "bn": "আয়াতটি কিসের জবাব"
        },
        "p": [
          {
            "en": "Wa ma umiru illa li-ya'budu Allah: and they were not commanded except to worship Allah. The verse is a reply, and the four verses before it set up what it replies to. 98:1 says that those who disbelieved among the People of the Scripture and the polytheists would not leave off until the clear proof, al-bayyinah, came to them. Ibn Kathir, in the English abridgement, explains that proof from 98:2 as Muhammad ﷺ and the Qur'an he recites, written in purified pages.",
            "bn": "ওয়া মা উমিরূ ইল্লা লিয়া'বুদুল্লাহ: তাদের আল্লাহর ইবাদত ছাড়া আর কোনো হুকুম দেওয়া হয়নি। আয়াতটি একটি জবাব। প্রশ্নটা তৈরি হয়েছে আগের চারটি আয়াতে। ৯৮:১ বলছে, কিতাবধারীদের মধ্যে যারা কুফরি করেছিল তারা আর মুশরিকরা নিজেদের অবস্থান ছাড়ত না, যতক্ষণ না তাদের কাছে আসে সুস্পষ্ট প্রমাণ, আল-বাইয়্যিনাহ। সেই প্রমাণ কী, তা ইবন কাসীর ইংরেজি সংক্ষিপ্ত সংস্করণে ৯৮:২ থেকে খুলে বলেন: মুহাম্মাদ ﷺ এবং তাঁর তিলাওয়াত করা কুরআন, যা লেখা আছে পবিত্র সহীফায়।"
          },
          {
            "en": "98:4 then records the turn: those given the Scripture did not divide until after the clear proof had come to them. Ibn Kathir sets this beside 3:105, do not be like those who divided and differed after the clear proofs came to them, and says the people of the earlier scriptures differed over what Allah intended in their books after the proofs had been established against them. Against that division, 98:5 states what the command had been all along, and the list is short.",
            "bn": "তারপর ৯৮:৪ মোড় ঘোরার কথা জানায়: যাদের কিতাব দেওয়া হয়েছিল, তারা বিভক্ত হয়েছে সুস্পষ্ট প্রমাণ আসার পরেই। ইবন কাসীর এর পাশে রাখেন ৩:১০৫, তোমরা তাদের মতো হয়ো না যারা সুস্পষ্ট প্রমাণ আসার পরও বিভক্ত হয়েছে ও মতভেদ করেছে। তিনি বলেন, আগের কিতাবধারীদের বিরুদ্ধে দলিল-প্রমাণ প্রতিষ্ঠিত হওয়ার পর তারা নিজেদের কিতাবে আল্লাহর উদ্দেশ্য নিয়ে মতভেদে জড়িয়েছে। সেই বিভক্তির সামনে ৯৮:৫ জানিয়ে দেয়, হুকুমটা আসলে বরাবর কী ছিল। তালিকাটা ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "Commanded in Their Own Books",
          "bn": "নিজেদের কিতাবেই এই হুকুম"
        },
        "p": [
          {
            "en": "Who was commanded, and where? Al-Qurtubi says these disbelievers were commanded in the Torah and the Injil. Al-Baghawi opens with 'then He mentioned what they were commanded in their books', and reports Ibn 'Abbas as saying they were commanded in the Torah and the Injil only to worship Allah sincerely, as people of tawhid. At-Tabari names the Jews and the Christians, the People of the Book. Al-Muyassar and as-Sa'di widen the frame: this was the command in all the revealed laws, fi sa'ir ash-shara'i'.",
            "bn": "হুকুমটা কাদের দেওয়া হয়েছিল, কোথায়? কুরতুবী বলেন, এই কাফিরদের হুকুম দেওয়া হয়েছিল তাওরাত ও ইঞ্জিলে। বাগাভী শুরু করেন এভাবে: তারপর আল্লাহ উল্লেখ করলেন তাদের কিতাবে তাদের কী হুকুম দেওয়া হয়েছিল। তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাওরাত ও ইঞ্জিলে তাদের শুধু এটুকুই বলা হয়েছিল যে তাওহীদের ওপর থেকে খাঁটি মনে আল্লাহর ইবাদত করবে। তাবারী সরাসরি নাম নেন ইহুদি ও খ্রিস্টানদের, যারা আহলে কিতাব। মুয়াসসার ও সা'দী পরিধিটা বড় করেন: সব শরীয়তেই হুকুম ছিল এটাই।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the consequence: sincere worship of Allah alone, prayer and the obligatory alms were no feature peculiar to the earlier scriptures but the religion of all the prophets. Reading the upright writings of 98:3 as the Qur'an's ordinances, Ma'arif says these matched what they had been given in their own scriptures, leaving no divergence to serve as a pretext for opposing. Ibn Kathir makes the point with 21:25, every messenger was told there is no god but I, so worship Me, and 16:36, worship Allah and avoid the taghut.",
            "bn": "মাআরিফুল কুরআন এখান থেকে ফল টানে। একমাত্র আল্লাহর খাঁটি ইবাদত, নামায আর ফরয যাকাত আগের কিতাবধারীদের কোনো আলাদা বৈশিষ্ট্য ছিল না, সব নবীর দ্বীনই এই। ৯৮:৩ আয়াতের সঠিক বিধানকে মাআরিফ কুরআনের হুকুম-আহকাম হিসেবে পড়ে। তার মতে এই বিধান তাদের নিজেদের কিতাবের বিধানের সঙ্গে মিলে যায়। অমিল নেই, তাই বিরোধিতার অজুহাতও নেই। ইবন কাসীরও একই কথা বলেন। ২১:২৫: প্রত্যেক রসূলকে জানানো হয়েছে, আমি ছাড়া কোনো ইলাহ নেই, তাই আমার ইবাদত করো। ১৬:৩৬: আল্লাহর ইবাদত করো আর তাগূত থেকে দূরে থাকো।"
          },
          {
            "en": "Al-Qurtubi pauses on the small word li. The lam in li-ya'budu, he says, carries the sense of an, 'that': they were commanded only that they worship. He lines up three parallels, Allah wants to make clear to you (4:26), they want to extinguish Allah's light (61:8), and we have been commanded to submit to the Lord of the worlds (6:71), and adds that the reading ascribed to 'Abdullah has illa an ya'budu Allah outright. And for al-Qurtubi, to worship here means to single Him out: li-yuwahhiduhu.",
            "bn": "কুরতুবী ছোট্ট 'লি' শব্দটির কাছে একটু থামেন। তাঁর মতে লিয়া'বুদূ-র লাম এখানে 'আন' অর্থে, মানে 'যে'। অর্থাৎ তাদের হুকুম দেওয়া হয়েছিল কেবল এ কথার যে তারা ইবাদত করবে। এর নজির হিসেবে তিনি তিনটি আয়াত পাশাপাশি রাখেন: আল্লাহ তোমাদের কাছে স্পষ্ট করতে চান (৪:২৬), তারা আল্লাহর নূর নিভিয়ে দিতে চায় (৬১:৮), আর আমাদের হুকুম দেওয়া হয়েছে বিশ্বজগতের রবের কাছে আত্মসমর্পণ করতে (৬:৭১)। তিনি আরও জানান, আবদুল্লাহর পাঠে সরাসরি আছে ইল্লা আন ইয়া'বুদুল্লাহ। কুরতুবীর কাছে এখানে ইবাদত মানে তাঁকে একক বলে মেনে নেওয়া: লিয়ুওয়াহহিদূহু।"
          }
        ]
      },
      {
        "h": {
          "en": "Sincerity, a Deed of the Heart",
          "bn": "ইখলাস অন্তরের আমল"
        },
        "p": [
          {
            "en": "Mukhlisina lahu ad-din: making the religion sincerely His. At-Tabari glosses it as mufridina lahu at-ta'ah, giving obedience to Him alone, not mixing obedience to their Lord with shirk, and he names the mixing he means: the Jews' saying that 'Uzayr is the son of Allah, the Christians' saying the like of the Messiah, and their denial of the prophethood of Muhammad ﷺ. Al-Qurtubi takes ad-din here to mean worship, al-'ibadah, and cites 39:11: say, I have been commanded to worship Allah, making the religion sincerely His.",
            "bn": "মুখলিসীনা লাহুদ দীন: দ্বীনকে খাঁটিভাবে তাঁর জন্য করে। তাবারীর ব্যাখ্যা: মুফরিদীনা লাহুত তা'আহ, আনুগত্য কেবল তাঁরই, রবের আনুগত্যে কোনো শিরক মেশানো নয়। কোন মিশ্রণের কথা বলছেন, তাও তিনি জানান। ইহুদিরা বলেছিল উযাইর আল্লাহর পুত্র, খ্রিস্টানরা মসীহ সম্পর্কে একই কথা বলেছিল, আর তারা মুহাম্মাদ ﷺ-এর নবুওয়াত অস্বীকার করেছিল। কুরতুবী এখানে দীন শব্দের অর্থ নেন ইবাদত। প্রমাণ হিসেবে আনেন ৩৯:১১: বলুন, আমাকে হুকুম দেওয়া হয়েছে দ্বীনকে খাঁটিভাবে আল্লাহর জন্য করে তাঁর ইবাদত করতে।"
          },
          {
            "en": "The Muyassar renders the phrase as intending His face by their worship; as-Sa'di as intending Allah's face, and nearness to Him, in all their worship, outward and inward. Al-Qurtubi draws a ruling: the verse is evidence that intention, niyyah, is obligatory in acts of worship, because ikhlas is a deed of the heart by which Allah's face alone is sought. Prayer and zakah can be seen and counted; sincerity cannot. The verse puts the unseen thing first, so that the visible acts are done inside it.",
            "bn": "মুয়াসসারের ভাষায়, ইবাদতে তাঁর সন্তুষ্টিই লক্ষ্য রাখা। সা'দী বলেন, বাইরের ও ভেতরের সব ইবাদতে আল্লাহর সন্তুষ্টি আর তাঁর নৈকট্যই উদ্দেশ্য রাখা। কুরতুবী এখান থেকে একটি বিধান বের করেন। তাঁর মতে আয়াতটি প্রমাণ করে, ইবাদতে নিয়ত করা ওয়াজিব। কারণ ইখলাস অন্তরের আমল, যা দিয়ে চাওয়া হয় শুধু আল্লাহর সন্তুষ্টি, আর কিছু নয়। নামায আর যাকাত চোখে দেখা যায়, গোনাও যায়। ইখলাস দেখা যায় না। আয়াতটি অদেখা জিনিসটাকে রেখেছে সবার আগে, যাতে দৃশ্যমান আমলগুলো হয় তারই ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hunafa': Turned Away and Toward",
          "bn": "হুনাফা: মুখ ফিরিয়ে একদিকে"
        },
        "p": [
          {
            "en": "Hunafa', plural of hanif, follows. Ibn Kathir explains it as mutahannifina 'an ash-shirk ila at-tawhid, turning from shirk to tawhid, cites 16:36 again, and says he settled the meaning of hanif in his commentary on al-An'am. Al-Qurtubi and al-Baghawi gloss it as inclining away from all religions to the religion of Islam; as-Sa'di as turning from every religion contrary to the religion of tawhid; the Muyassar as inclining from shirk to faith. Al-Qurtubi adds the linguists' account of the root: to tahannafa is to incline, here toward Islam.",
            "bn": "এরপর হুনাফা, হানীফ শব্দের বহুবচন। ইবন কাসীরের ব্যাখ্যা: মুতাহান্নিফীনা আনিশ শিরকি ইলাত তাওহীদ, শিরক থেকে মুখ ফিরিয়ে তাওহীদের দিকে। তিনি আবার ১৬:৩৬ আনেন এবং জানান, হানীফের অর্থ তিনি সূরা আনআমের তাফসীরে বিস্তারিত বলে এসেছেন। কুরতুবী ও বাগাভী বলেন, সব ধর্ম থেকে সরে ইসলামের দিকে ঝুঁকে পড়া। সা'দীর ভাষায়, তাওহীদের বিপরীত সব ধর্ম থেকে মুখ ফেরানো। মুয়াসসার বলে, শিরক ছেড়ে ঈমানের দিকে ঝোঁকা। কুরতুবী ভাষাবিদদের মতও জানান: মূলে শব্দটির মানে ইসলামের দিকে তাহান্নুফ করা, অর্থাৎ ঝুঁকে পড়া।"
          },
          {
            "en": "Narrated glosses go further. Al-Qurtubi reports Ibn 'Abbas as saying hunafa' means upon the religion of Ibrahim (AS), and Sa'id ibn Jubayr as saying the hanif is whoever has been circumcised and has performed the hajj. At-Tabari, who says he explained hanifiyyah earlier, adds reports he had not given before. Through a chain to Ibn 'Abbas: pilgrims, Muslims, not polytheists, with the hajj added to prayer and zakah. From Qatadah: the hanifiyyah is circumcision, the prohibition of marrying mothers, daughters, sisters and paternal and maternal aunts, and the rites of pilgrimage.",
            "bn": "বর্ণনাভিত্তিক ব্যাখ্যাগুলো আরও এগিয়ে যায়। কুরতুবী ইবন আব্বাস (রাঃ)-এর মত আনেন: হুনাফা মানে ইবরাহীম (আঃ)-এর দ্বীনের ওপর থাকা। সাঈদ ইবন জুবাইরের মতও আনেন: হানীফ সেই, যার খতনা হয়েছে আর যে হজ করেছে। তাবারী জানান, হানীফিয়্যাহর অর্থ তিনি আগেই বলেছেন, তবে আগে আনেননি এমন কিছু বর্ণনা এখানে যোগ করেন। এক সনদে ইবন আব্বাস (রাঃ) থেকে: হজকারী, মুসলিম, মুশরিক নয়। এতে নামায ও যাকাতের সঙ্গে হজও যুক্ত হয়। কাতাদা থেকে: হানীফিয়্যাহ হলো খতনা, মা, মেয়ে, বোন, ফুফু ও খালাকে বিয়ে করা হারাম হওয়া, আর হজের বিধিবিধান।"
          },
          {
            "en": "These are reports from Ibn 'Abbas, Sa'id ibn Jubayr and Qatadah, carried by the commentators, not words of the Prophet ﷺ, and none of the fetched commentators sets them against the plain gloss. The plain gloss names the direction, away from shirk and toward tawhid; the narrated ones name practices in which that turning became visible, in the body, in the family and in the pilgrimage.",
            "bn": "এগুলো ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর ও কাতাদার কথা, তাফসীরকারেরা বয়ে এনেছেন। নবী ﷺ-এর বাণী নয়। আর এখানে পড়া তাফসীরগুলোর কেউ এগুলোকে সাধারণ ব্যাখ্যার বিপক্ষে দাঁড় করান না। সাধারণ ব্যাখ্যা দিক বলে দেয়: শিরক থেকে সরে তাওহীদের দিকে। বর্ণনাগুলো বলে দেয়, সেই মুখ ফেরানো কোথায় চোখে পড়ত: শরীরে, পরিবারে, হজে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Acts Named by Name",
          "bn": "নাম ধরে বলা দুই আমল"
        },
        "p": [
          {
            "en": "Wa yuqimu as-salah wa yu'tu az-zakah: and establish the prayer and give the zakah. Ibn Kathir calls the prayer the noblest of the acts of worship done with the body, ashraf 'ibadat al-badan, and zakah ihsan, doing good, to the poor and the needy. Al-Qurtubi adds the manner: the prayer with its limits and in its times, the zakah given when it falls due. Al-Baghawi specifies the obligatory prayer, al-maktubah, in its times.",
            "bn": "ওয়া ইউকীমুস সালাতা ওয়া ইউ'তুয যাকাহ: আর নামায কায়েম করবে, যাকাত দেবে। ইবন কাসীর নামাযকে বলেন শরীর দিয়ে করা ইবাদতের মধ্যে সবচেয়ে মর্যাদাপূর্ণ, আশরাফু ইবাদাতিল বাদান। আর যাকাত তাঁর ভাষায় গরিব ও অভাবীর প্রতি ইহসান, মানে সদাচরণ। কুরতুবী পদ্ধতিটাও জুড়ে দেন: নামায তার সীমারেখা মেনে, নির্ধারিত সময়ে। যাকাত দেওয়া হবে যখন তা প্রাপ্য হয়। বাগাভী নির্দিষ্ট করে বলেন ফরয নামায, আল-মাকতূবাহ, তার সময়মতো।"
          },
          {
            "en": "As-Sa'di asks why the two are named at all, since both are already contained in 'worship Allah sincerely'. His answer: for their merit and rank, and because they are the two acts of worship whose upholder upholds all the laws of the religion. It is worship, with its two most visible pillars named. Read beside al-Qurtubi's ruling on intention, the verse closes both doors at once: deeds without sincerity, and a sincerity that claims to need no deeds.",
            "bn": "সা'দী প্রশ্ন তোলেন, 'খাঁটি মনে আল্লাহর ইবাদত করবে' কথাটার ভেতরেই তো নামায-যাকাত আছে, তবে আলাদা করে নাম কেন? তাঁর জবাব: এ দুটির ফযিলত ও মর্যাদার জন্য। আর এ দুটি এমন ইবাদত, যে এগুলো ঠিকমতো পালন করে সে দ্বীনের সব বিধানই পালন করে। এ হলো ইবাদত, সঙ্গে তার সবচেয়ে চোখে পড়া দুই খুঁটির নাম। নিয়ত নিয়ে কুরতুবীর বিধানের পাশে রাখলে দেখা যায়, আয়াতটি দুটো দরজাই বন্ধ করে। ইখলাস ছাড়া আমল নয়, আবার আমলের দরকার নেই বলে দাবি করা ইখলাসও নয়।"
          },
          {
            "en": "Ibn Kathir closes his comment with an inference the verse has carried. Many of the imams, he says, among them az-Zuhri and ash-Shafi'i, took this verse as evidence that deeds, al-a'mal, enter into faith, al-iman, since it calls worship, prayer and zakah together the upright religion. 'Many' is his word, not 'all', and none of the other commentators fetched for this verse takes the question up. The inference is reported here as Ibn Kathir reports it, and this article decides nothing on it.",
            "bn": "ইবন কাসীর তাঁর আলোচনা শেষ করেন এ আয়াত থেকে টানা একটি সিদ্ধান্ত দিয়ে। তিনি বলেন, যুহরী ও শাফিঈসহ অনেক ইমাম এ আয়াতকে দলিল হিসেবে নিয়েছেন যে আমল ঈমানের অন্তর্ভুক্ত। কারণ আয়াতটি ইবাদত, নামায ও যাকাত মিলিয়েই বলেছে, এটাই সঠিক দ্বীন। 'অনেক' শব্দটা তাঁর নিজের, 'সবাই' নয়। আর এ আয়াতে পড়া অন্য কোনো তাফসীর প্রশ্নটা তোলেনি। এখানে সিদ্ধান্তটি জানানো হলো ঠিক যেভাবে ইবন কাসীর জানিয়েছেন। এ লেখা এ বিষয়ে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright Creed, Upright Community",
          "bn": "সঠিক মিল্লাত, সঠিক উম্মাহ"
        },
        "p": [
          {
            "en": "Wa dhalika dinu al-qayyimah: and that is the religion of the upright. What does dhalika, that, point to? For as-Sa'di, the tawhid and sincerity in religion; for al-Baghawi, what they were commanded; for at-Tabari, all that the verse says they were commanded. The Muyassar names it: the religion of uprightness, which is Islam. Qatadah, in at-Tabari, calls it the religion with which Allah sent His Messenger, which He legislated for Himself and with which He was pleased.",
            "bn": "ওয়া যালিকা দীনুল কাইয়্যিমাহ: আর এটাই সঠিক দ্বীন। 'যালিকা', মানে 'এটা', কোন দিকে ইঙ্গিত করছে? সা'দীর মতে, তাওহীদ আর দ্বীনে ইখলাস। বাগাভীর মতে, তাদের যা হুকুম দেওয়া হয়েছিল। তাবারীর মতে, আয়াতে যা যা হুকুম হিসেবে এসেছে তার সবটা। মুয়াসসার নাম ধরেই বলে: সরলতার দ্বীন, আর তা হলো ইসলাম। তাবারী কাতাদার কথা আনেন: এটা সেই দ্বীন, যা দিয়ে আল্লাহ তাঁর রসূলকে পাঠিয়েছেন, যা তিনি নিজের জন্য বিধিবদ্ধ করেছেন এবং যাতে তিনি সন্তুষ্ট।"
          },
          {
            "en": "The grammar is where the commentators part ways. Qayyimah is feminine and stands as the second term of an idafa, a possessive construction, though in sense it describes the religion. At-Tabari and al-Baghawi say din is joined to its own qualifier because the two words differ, an explanation al-Qurtubi gives in al-Farra''s name, and that the feminine refers the adjective to the millah, the creed: that is the upright creed, at-Tabari adds, rather than Judaism and Christianity. Al-Qurtubi also reports from al-Farra' that the feminine ending is for praise and intensification, a view al-Baghawi gives with 'it is said'.",
            "bn": "ব্যাকরণে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়। কাইয়্যিমাহ শব্দটি স্ত্রীলিঙ্গ। ইযাফাহ, মানে সম্বন্ধবাচক গঠনে, এটি বসেছে দ্বিতীয় পদে, যদিও অর্থে এটি দ্বীনেরই বিশেষণ। তাবারী ও বাগাভী বলেন, দুটি শব্দ আলাদা বলেই দ্বীনকে তার নিজের বিশেষণের সঙ্গে জোড়া হয়েছে। কুরতুবী এই ব্যাখ্যা দেন ফাররার নামে। আর স্ত্রীলিঙ্গ এসেছে বিশেষণটি মিল্লাতের দিকে ফেরানোর জন্য, অর্থাৎ এটাই সঠিক মিল্লাত। তাবারী যোগ করেন: ইহুদি ও খ্রিস্টান ধর্ম নয়। কুরতুবী ফাররা থেকে আরও জানান, স্ত্রীলিঙ্গের চিহ্নটি এসেছে প্রশংসা ও জোর বোঝাতে। বাগাভী এ মতটি আনেন 'বলা হয়' দিয়ে।"
          },
          {
            "en": "Others supply an unspoken noun. Al-Qurtubi reports az-Zajjaj's reading, the religion of the upright creed, and then a further option: the religion of the community that stands upright by the truth. Ibn Kathir gives both: the established, just creed, or the straight, balanced community. Al-Khalil, in al-Qurtubi and al-Baghawi, makes qayyimah the plural of qayyim, so the phrase means the religion of those who stand for Allah with tawhid. A third reading ties the word back to 98:3: at-Taliqani in al-Qurtubi, a view al-Baghawi gives with 'it is said', and Ma'arif al-Qur'an, which calls it apparently a qualifier of the kutub, the books.",
            "bn": "কেউ কেউ একটি অনুচ্চারিত বিশেষ্য ধরে নেন। কুরতুবী যাজ্জাজের মত জানান: সঠিক মিল্লাতের দ্বীন। তারপর আরেকটি সম্ভাবনাও আনেন: সেই উম্মাহর দ্বীন, যারা হকের ওপর সোজা দাঁড়িয়ে আছে। ইবন কাসীর দুটোই রাখেন: প্রতিষ্ঠিত ন্যায়ের মিল্লাত, অথবা সরল ও ভারসাম্যপূর্ণ উম্মাহ। কুরতুবী ও বাগাভী খলীলের মত আনেন: কাইয়্যিমাহ হলো কাইয়্যিম শব্দের বহুবচন। তাহলে অর্থ দাঁড়ায়, তাওহীদ নিয়ে আল্লাহর জন্য দাঁড়ানো মানুষদের দ্বীন। তৃতীয় এক পাঠ শব্দটিকে ৯৮:৩ আয়াতের সঙ্গে জোড়ে। কুরতুবীতে তালিকানী এ মত দেন, বাগাভী এটি আনেন 'বলা হয়' দিয়ে। মাআরিফুল কুরআনের মতে বাহ্যত এটি কুতুব, মানে কিতাবগুলোর বিশেষণ।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, says the qayyimah of 98:3 and of 98:5 are one, both meaning straight and balanced, and al-Qurtubi notes that the reading ascribed to 'Abdullah has wa dhalika ad-dinu al-qayyim, the upright religion, with no possessive construction at all. The readings differ over what the word describes: the creed, the community or the books. What is called upright is the same in all of them: the short list the verse has just given.",
            "bn": "তাবারীতে ইবন যায়দ বলেন, ৯৮:৩ আর ৯৮:৫ আয়াতের কাইয়্যিমাহ একই শব্দ, দুই জায়গাতেই অর্থ সরল ও ভারসাম্যপূর্ণ। কুরতুবী জানান, আবদুল্লাহর পাঠে আছে ওয়া যালিকাদ দীনুল কাইয়্যিম, সঠিক দ্বীন, সেখানে সম্বন্ধবাচক গঠনই নেই। তাহলে মতভেদটা শুধু এই নিয়ে যে শব্দটি কার বিশেষণ: মিল্লাত, উম্মাহ, নাকি কিতাব। কোনটিকে সঠিক বলা হচ্ছে, তা সব পাঠেই এক: আয়াতের এইমাত্র দেওয়া ছোট তালিকাটা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Surah Recited to Ubayy",
          "bn": "উবাই (রাঃ)-কে শোনানো সূরা"
        },
        "p": [
          {
            "en": "No fetched commentator attaches a hadith to the wording of 98:5. Ibn Kathir, in the English abridgement, opens the surah with one that concerns the surah as a whole, and names al-Bukhari, Muslim, at-Tirmidhi and an-Nasa'i among those who recorded it. Al-Bukhari places it in his Sahih (4959), from Anas ibn Malik (RA): The Prophet ﷺ said to Ubayy, 'Allah has commanded me to recite to you: Lam yakuni alladhina kafaru.' Ubayy said, 'And He named me?' He said, 'Yes.' And Ubayy wept.",
            "bn": "এখানে পড়া কোনো তাফসীর ৯৮:৫ আয়াতের শব্দের সঙ্গে কোনো হাদীস জোড়েনি। ইবন কাসীর ইংরেজি সংক্ষিপ্ত সংস্করণে সূরার শুরুতে একটি হাদীস আনেন, যা গোটা সূরা নিয়ে। তিনি জানান, বুখারী, মুসলিম, তিরমিযী ও নাসাঈ তা বর্ণনা করেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৪৯৫৯) আনাস ইবন মালিক (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ উবাই (রাঃ)-কে বললেন, 'আল্লাহ আমাকে হুকুম দিয়েছেন তোমাকে লাম ইয়াকুনিল্লাযীনা কাফারূ পড়ে শোনাতে।' উবাই বললেন, 'তিনি আমার নাম নিয়েছেন?' নবী ﷺ বললেন, 'হ্যাঁ।' তখন উবাই কেঁদে ফেললেন।"
          },
          {
            "en": "The report attaches to the surah, not to this verse, and the commentators draw no ruling from it here. Read beside 98:5, though, it sits well: the surah that names sincere worship as the core of every revealed law was delivered, by command, to one man called by name, and what followed was tears. The verse asks for worship meant for Allah alone; the report shows one Companion receiving that message as meant for him.",
            "bn": "বর্ণনাটি গোটা সূরার সঙ্গে যুক্ত, এই আয়াতের সঙ্গে নয়। তাফসীরকারেরা এখানে এ থেকে কোনো বিধানও বের করেননি। তবু ৯৮:৫ আয়াতের পাশে রাখলে এটি মানিয়ে যায়। যে সূরা বলে, প্রতিটি আসমানি শরীয়তের মূল হলো খাঁটি ইবাদত, সেই সূরাই হুকুম মেনে নাম ধরে একজন মানুষকে শোনানো হলো। জবাবে এল চোখের পানি। আয়াত চায় এমন ইবাদত, যা কেবল আল্লাহর জন্য। আর বর্ণনাটি দেখায়, একজন সাহাবি সেই বার্তাকে নিলেন নিজের জন্য পাঠানো কথা হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mirror, Not a Weapon",
          "bn": "আয়না, অস্ত্র নয়"
        },
        "p": [
          {
            "en": "The surah moves on at once. 98:6 places those who disbelieved among the People of the Scripture and the polytheists in the fire of Jahannam, the worst of creatures; 98:7 and 98:8 call those who believe and do righteous deeds the best of creatures, with Gardens of 'Adn, Allah pleased with them and they with Him. Said plainly: these verses, and at-Tabari's remarks on the Jews and the Christians in his gloss, describe what the text describes. They license nothing against any living person or community.",
            "bn": "সূরা সঙ্গে সঙ্গেই সামনে এগোয়। ৯৮:৬ বলে, কিতাবধারীদের মধ্যে যারা কুফরি করেছে তারা আর মুশরিকরা জাহান্নামের আগুনে থাকবে, তারাই সৃষ্টির অধম। ৯৮:৭ ও ৯৮:৮ বলে, যারা ঈমান আনে ও নেক আমল করে তারাই সৃষ্টির সেরা, তাদের জন্য আদন নামের জান্নাত, আল্লাহ তাদের প্রতি সন্তুষ্ট, তারাও তাঁর প্রতি সন্তুষ্ট। কথাটা সোজাসুজি বলা দরকার। এই আয়াতগুলো, আর ইহুদি ও খ্রিস্টানদের নিয়ে তাবারীর ব্যাখ্যার কথাগুলো, কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "The verse is a measure first for the one reciting it. The commentators agree on its spine: worship Allah alone, intending His face, turned from every rival, with the prayer kept in its times and the zakah given when due. Al-Qurtubi's ruling makes the inward part binding; as-Sa'di makes the two outward acts the hinge of the rest. Whatever else a person adds to his religion, the verse asks first whether these are in place, and whether the heart is in them.",
            "bn": "আয়াতটি সবার আগে মাপকাঠি তার জন্য, যে এটি পড়ছে। এর মূল কাঠামো নিয়ে তাফসীরকারেরা একমত: একমাত্র আল্লাহর ইবাদত, তাঁর সন্তুষ্টির নিয়তে, সব প্রতিদ্বন্দ্বী থেকে মুখ ফিরিয়ে। সঙ্গে নামায তার সময়ে, যাকাত তার প্রাপ্য সময়ে। কুরতুবীর বিধান ভেতরের দিকটাকে বাধ্যতামূলক করে। সা'দী বাইরের দুই আমলকে বাকি সবকিছুর কেন্দ্র বলেন। নিজের দ্বীনে মানুষ আর যা-ই যোগ করুক, আয়াত আগে জানতে চায়: এগুলো ঠিক আছে তো? আর এগুলোতে মনটা আছে তো?"
          }
        ]
      }
    ]
  },
  "98:8": {
    "sections": [
      {
        "h": {
          "en": "The Surah's Final Promise",
          "bn": "সূরার শেষ প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Jaza'uhum 'inda rabbihim: their reward is with their Lord. The pronoun reaches back to the verse before. 98:6 placed those who disbelieved among the People of the Book and the idolaters in the fire of Hell, abiding there, and called them the worst of creatures; 98:7 answered with those who believed and did righteous deeds, the best of creatures. At-Tabari reads the 'their' of this verse exactly so: the reward of these who believed and did righteous deeds. This is the last verse of al-Bayyina, and at-Tabari and Ibn Kathir both end their commentary on the surah here.",
            "bn": "জাযাউহুম ইনদা রাব্বিহিম: তাদের প্রতিদান তাদের রবের কাছে। 'তাদের' শব্দটি এক আয়াত পেছনে ফিরে যায়। ৯৮:৬ আয়াতে কিতাবধারীদের মধ্যে যারা কুফরি করেছে তারা আর মুশরিকরা জাহান্নামের আগুনে চিরকাল থাকবে, আর তাদের বলা হয়েছে সৃষ্টির অধম। ৯৮:৭ আয়াত এর জবাবে আনে তাদের কথা, যারা ঈমান এনেছে আর নেক আমল করেছে: তারাই সৃষ্টির সেরা। তাবারী এ আয়াতের 'তাদের' ঠিক এভাবেই পড়েন: এরা সেই লোক, যারা ঈমান এনেছে আর নেক আমল করেছে, প্রতিদান তাদেরই। আল-বাইয়্যিনার এটাই শেষ আয়াত। তাবারী ও ইবন কাসীর দুজনেই এখানে এসে সূরার তাফসীর শেষ করেন।"
          },
          {
            "en": "Al-Qurtubi glosses the opening words one at a time. Jaza'uhum is thawabuhum, their reward; 'inda rabbihim means with their Creator and their Owner. At-Tabari and Ibn Kathir both add a time to the place: the reward is with their Lord on the Day of Resurrection, and the Muyassar says the same. So the verse is not describing a wage paid out in this world. It names a reward kept safe with the One who created the doer and owns him, to be handed over on the day of return.",
            "bn": "কুরতুবী শুরুর শব্দগুলো একটা একটা করে খোলেন। জাযাউহুম মানে সাওয়াবুহুম, তাদের প্রতিদান। ইনদা রাব্বিহিম মানে তাদের স্রষ্টা ও মালিকের কাছে। তাবারী ও ইবন কাসীর জায়গার সঙ্গে সময়ও জুড়ে দেন: এ প্রতিদান তাদের রবের কাছে, কিয়ামতের দিন। মুয়াসসারও একই কথা বলে। তাই আয়াতটি দুনিয়ায় চুকিয়ে দেওয়া কোনো মজুরির কথা বলছে না। এ এমন প্রতিদান, যা জমা আছে সেই সত্তার কাছে, যিনি আমলকারীকে সৃষ্টি করেছেন এবং তার মালিক। ফিরে যাওয়ার দিন তা হাতে তুলে দেওয়া হবে।"
          },
          {
            "en": "Ibn Kathir, on 98:7, reports that Abu Hurayra (RA) and a group of scholars took 'the best of creatures' as proof that the believers hold a rank among creatures above the angels. That ranking is a question of creed, and it is reported here as Ibn Kathir reports it, without settling it either way. What 98:8 adds is not a ranking at all. It turns from who these people are to what awaits them: gardens, a forever without end, and a pleasure that passes between the servants and their Lord in both directions.",
            "bn": "ইবন কাসীর ৯৮:৭ আয়াতের আলোচনায় জানান, আবু হুরায়রা (রাঃ) ও আলেমদের একটি দল 'সৃষ্টির সেরা' কথাটিকে প্রমাণ হিসেবে নিয়েছেন যে মুমিনদের মর্যাদা ফেরেশতাদের চেয়েও উপরে। এ তুলনা আকীদার প্রশ্ন। ইবন কাসীর যেভাবে বর্ণনা করেছেন, এখানে সেভাবেই রাখা হলো, কোনো পক্ষে রায় না দিয়ে। ৯৮:৮ আয়াত অবশ্য কোনো মর্যাদার তালিকা দেয় না। এরা কারা, সে কথা থেকে আয়াত চলে যায় এদের জন্য কী অপেক্ষা করছে সেদিকে: বাগান, শেষ না হওয়া চিরকাল, আর বান্দা ও রবের মধ্যে দুদিক থেকে বয়ে চলা সন্তুষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens Nobody Leaves",
          "bn": "যে বাগান কেউ ছাড়ে না"
        },
        "p": [
          {
            "en": "Jannatu 'adn. Al-Qurtubi defines jannat as basatin, orchards, and 'adn as iqama, residence. At-Tabari puts the two together: orchards of residence la za'na fiha, with no setting out from them on a journey. As-Sa'di keeps at-Tabari's phrase and adds two more negations: gardens of residence with no departure, no journeying, and no seeking of any aim above them. The Muyassar's paraphrase is gardens of residence and of settledness, at the utmost of beauty. All four agree on the core: this is a place a person comes to stay.",
            "bn": "জান্নাতু আদন। কুরতুবী জান্নাত শব্দের অর্থ বলেন বাসাতীন, বাগান। আর আদন মানে ইকামা, বসবাস। তাবারী দুটো মিলিয়ে বলেন: বসবাসের বাগান, যেখান থেকে কাউকে আর সফরে বের হতে হয় না। সা'দী তাবারীর কথাটি রেখে আরও দুটি 'না' যোগ করেন: এমন বসবাসের বাগান, যেখানে চলে যাওয়া নেই, যাত্রা নেই, আর এর চেয়ে উঁচু কোনো লক্ষ্যের খোঁজও নেই। মুয়াসসারের ব্যাখ্যায় এ হলো বসবাস ও স্থিতির বাগান, সৌন্দর্যের শেষ সীমায়। চারজনই মূল কথায় একমত: এখানে মানুষ আসে থেকে যাওয়ার জন্য।"
          },
          {
            "en": "As-Sa'di's last phrase reaches past the place to the heart of whoever lives there. People leave a home either because they are made to or because somewhere else looks better. No departure answers the first; no aim above it answers the second, the restlessness that always wants more. In this world even a beloved house is left, for work, for a bigger house, or at death. The gardens of 'adn, as as-Sa'di reads them, are a dwelling from which neither the outside nor the inside pushes anyone to go.",
            "bn": "সা'দীর শেষ কথাটি জায়গা পেরিয়ে পৌঁছে যায় সেখানে বসবাসকারীর মনে। মানুষ ঘর ছাড়ে দুই কারণে। হয় তাকে বের করে দেওয়া হয়, নয়তো অন্য কোথাও আরও ভালো মনে হয়। 'চলে যাওয়া নেই' কথাটি প্রথম কারণের জবাব। 'এর উপরে কোনো লক্ষ্য নেই' জবাব দেয় দ্বিতীয়টির, মানে সেই অস্থিরতার, যা সবসময় আরেকটু বেশি চায়। দুনিয়ায় প্রিয় ঘরও একদিন ছাড়তে হয়, কাজের জন্য, বড় বাড়ির জন্য, কিংবা মৃত্যুতে। সা'দীর পাঠে আদনের বাগান এমন ঠিকানা, যেখান থেকে বাইরের কোনো চাপ বা ভেতরের কোনো টান কাউকে সরিয়ে নেয় না।"
          },
          {
            "en": "Al-Qurtubi adds the root and a second reading. He gives 'adana bi-l-makan, he stayed in a place and settled there, and ma'din al-shay', a thing's centre and its settled place, and cites a line of the poet al-A'sha that uses the verb 'adana. Then he reports that the commentators say jannat 'adn is butnan al-janna, the middle of Paradise. The two readings do not compete. The root gives a residence that does not end; the commentators he cites give it a location, at the very heart of the gardens.",
            "bn": "কুরতুবী শব্দের মূল আর আরেকটি ব্যাখ্যাও আনেন। তিনি বলেন, আদানা বিল-মাকান মানে কোনো জায়গায় থেকে গেল, স্থির হলো। আর মা'দিনুশ শাই মানে কোনো জিনিসের কেন্দ্র ও স্থিতির জায়গা। প্রমাণ হিসেবে তিনি কবি আ'শার একটি পঙ্‌ক্তি আনেন, যেখানে আদানা ক্রিয়াটি এসেছে। তারপর তিনি জানান, মুফাসসিরগণ বলেন, জান্নাতু আদন হলো জান্নাতের মাঝখান। দুই ব্যাখ্যার মধ্যে কোনো বিরোধ নেই। ধাতুটি বলে এমন বসবাসের কথা, যা শেষ হয় না। আর তিনি যে মুফাসসিরদের কথা আনেন, তাঁরা এর জায়গাও দেখিয়ে দেন: বাগানগুলোর একেবারে কেন্দ্রে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rivers Below, No End Ahead",
          "bn": "নিচে নদী, সামনে শেষ নেই"
        },
        "p": [
          {
            "en": "Tajri min tahtiha al-anhar: rivers flow beneath it. The commentators place the 'beneath' a little differently. At-Tabari says the rivers run from beneath its trees; the Muyassar says from beneath its palaces. Neither excludes the other, and the verse leaves the picture open: water moving below shade and below dwellings. Then khalidina fiha abadan, abiding in it forever. At-Tabari explains: remaining in it forever, they will not be brought out of it and they will not die in it. Al-Qurtubi gives the same pair in fewer words: they will not depart and they will not die.",
            "bn": "তাজরী মিন তাহতিহাল আনহার: এর নিচ দিয়ে নদী বয়ে যায়। 'নিচ' কোথায়, তা মুফাসসিরগণ একটু ভিন্নভাবে দেখান। তাবারী বলেন, নদী বয়ে যায় এর গাছপালার নিচ দিয়ে। মুয়াসসার বলে, এর প্রাসাদগুলোর নিচ দিয়ে। একটি অন্যটিকে বাদ দেয় না, আর আয়াতও ছবিটা খোলা রাখে: ছায়ার নিচে, ঘরের নিচে বয়ে চলা পানি। তারপর খালিদীনা ফীহা আবাদা: তাতে চিরকাল থাকবে। তাবারীর ব্যাখ্যা: সেখানে চিরদিন থাকবে, সেখান থেকে তাদের বের করা হবে না, সেখানে তারা মরবেও না। কুরতুবী একই দুটি কথা আরও সংক্ষেপে বলেন: তারা চলে যাবে না, মরবেও না।"
          },
          {
            "en": "Ibn Kathir explains the forever with three negations: without separation, without ending, and without running out. Each closes a different door by which loss enters a joy in this world. A person is parted from what he loves; or the thing itself comes to an end; or it is slowly used up until the last of it is gone. The verse does not leave khalidin, abiding, on its own; it adds abadan, forever. Even a lasting gift is spoiled if its owner knows it must end, and this gift is told, inside its own description, that it will not.",
            "bn": "ইবন কাসীর এই চিরকালকে বোঝান তিনটি 'না' দিয়ে: বিচ্ছেদ নেই, সমাপ্তি নেই, ফুরিয়ে যাওয়া নেই। দুনিয়ার আনন্দে ক্ষতি ঢোকে তিনটি দরজা দিয়ে, আর প্রতিটি 'না' একেকটি দরজা বন্ধ করে। কখনো মানুষ প্রিয় জিনিস থেকে আলাদা হয়ে যায়। কখনো জিনিসটাই শেষ হয়ে যায়। কখনো তা একটু একটু করে খরচ হতে হতে একদিন ফুরিয়ে যায়। আয়াত খালিদীন, মানে থাকবে, শব্দটিকে একা রাখেনি। সঙ্গে জুড়েছে আবাদা, চিরকাল। টেকসই উপহারও নষ্ট হয়ে যায়, যদি জানা থাকে একদিন তা শেষ হবে। আর এ উপহারের বর্ণনার ভেতরেই বলে দেওয়া হয়েছে, তা শেষ হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pleasure Running Both Ways",
          "bn": "দুদিক থেকে সন্তুষ্টি"
        },
        "p": [
          {
            "en": "Radiya Allahu 'anhum wa radu 'anhu: Allah is pleased with them, and they are pleased with Him. The commentators explain each half in turn. Of the first, at-Tabari says Allah is pleased with them for the obedience they gave Him in the world, and for the work they did there to save themselves from His punishment. Al-Qurtubi reports from Ibn 'Abbas (RA) that He is pleased with their deeds. The Muyassar renders it as He accepted their righteous deeds, and as-Sa'di says He is pleased with them for what they carried out of the things that please Him.",
            "bn": "রাদিয়াল্লাহু আনহুম ওয়া রাদূ আনহু: আল্লাহ তাদের উপর সন্তুষ্ট, তারাও তাঁর উপর সন্তুষ্ট। মুফাসসিরগণ দুই অংশ আলাদা করে ব্যাখ্যা করেন। প্রথম অংশ সম্পর্কে তাবারী বলেন, দুনিয়ায় তারা তাঁর আনুগত্য করেছে আর তাঁর শাস্তি থেকে বাঁচার জন্য আমল করেছে, তাই আল্লাহ তাদের উপর সন্তুষ্ট। কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: তিনি তাদের আমলের উপর সন্তুষ্ট। মুয়াসসারের ভাষায়, তিনি তাদের নেক আমল কবুল করেছেন। সা'দী বলেন, যেসব কাজে তিনি খুশি হন, তারা তা পালন করেছে বলে তিনি তাদের উপর সন্তুষ্ট।"
          },
          {
            "en": "Of the second half, at-Tabari says they are pleased with Him for the reward He gives them on that day for their obedience in the world, and for the honour with which He repays them. Al-Qurtubi: they are pleased with the reward of Allah, Mighty and Majestic. As-Sa'di and the Muyassar use nearly the same words: pleased with Him for the kinds of honour He has prepared for them. Read together, the commentators join the two halves into one exchange. Their deeds in the world drew His pleasure, and His gift in the next world draws theirs.",
            "bn": "দ্বিতীয় অংশ সম্পর্কে তাবারী বলেন, দুনিয়ার আনুগত্যের বিনিময়ে সেদিন তিনি তাদের যে প্রতিদান দেবেন আর যে সম্মান দিয়ে পুরস্কৃত করবেন, তাতে তারা তাঁর উপর সন্তুষ্ট। কুরতুবীর কথা: তারা মহিমান্বিত আল্লাহর প্রতিদানে সন্তুষ্ট। সা'দী ও মুয়াসসার প্রায় একই শব্দে বলেন: তাদের জন্য তিনি নানা রকম সম্মান প্রস্তুত রেখেছেন, তাই তারা তাঁর উপর সন্তুষ্ট। একসঙ্গে পড়লে মুফাসসিরদের ব্যাখ্যায় দুই অংশ মিলে একটি লেনদেন হয়ে যায়। দুনিয়ায় তাদের আমল তাঁর সন্তুষ্টি এনেছে, আর আখিরাতে তাঁর দান এনেছে তাদের সন্তুষ্টি।"
          }
        ]
      },
      {
        "h": {
          "en": "Higher Than the Lasting Bliss",
          "bn": "স্থায়ী নিয়ামতের চেয়েও উঁচু"
        },
        "p": [
          {
            "en": "Ibn Kathir goes a step further and weighs the gifts against each other. After the gardens, the rivers and the forever, he says that the station of His being pleased with them is higher than the lasting bliss they are given, and that they are pleased with Him for the all-embracing favour He has granted them. In his reading the verse climbs as it goes: the gardens are great, but the clause that follows them names something greater.",
            "bn": "ইবন কাসীর আরও এক ধাপ এগিয়ে দানগুলোকে একটির সঙ্গে অন্যটি মেপে দেখেন। বাগান, নদী আর চিরকালের পর তিনি বলেন, তাদের উপর আল্লাহর সন্তুষ্টির মর্যাদা তাদের দেওয়া স্থায়ী নিয়ামতের চেয়েও উঁচু। আর তারা তাঁর উপর সন্তুষ্ট, কারণ তিনি তাদের ব্যাপক অনুগ্রহ দান করেছেন। তাঁর পাঠে আয়াতটি যত এগোয় তত উপরে ওঠে। বাগান বিশাল ব্যাপার, কিন্তু তার পরের বাক্যটি আরও বড় কিছুর নাম নেয়।"
          },
          {
            "en": "The same paired phrase, radiya Allahu 'anhum wa radu 'anhu, appears in 9:100 as well, and in both places the order is the same: His pleasure with them comes first, theirs with Him follows. Before anything is said of what the servants feel, the verse says how their Lord regards them. If the crown of the garden is His pleasure, then work done now to seek it is not a lesser kind of work; it aims at the very thing the garden is crowned with.",
            "bn": "রাদিয়াল্লাহু আনহুম ওয়া রাদূ আনহু, এই জোড়া কথাটি ৯:১০০ আয়াতেও এসেছে। দুই জায়গাতেই ক্রম একই: আগে তাদের উপর তাঁর সন্তুষ্টি, পরে তাঁর উপর তাদের সন্তুষ্টি। বান্দারা কী অনুভব করে, সে কথা বলার আগেই আয়াত জানিয়ে দেয়, তাদের রব তাদের কোন চোখে দেখেন। বাগানের মুকুট যদি হয় তাঁর সন্তুষ্টি, তাহলে আজ সেই সন্তুষ্টি খুঁজে যে আমল করা হয়, তা ছোট কোনো আমল নয়। তার লক্ষ্য ঠিক সেই জিনিস, যা দিয়ে বাগানের মুকুট গড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Content With Him and His Decree",
          "bn": "তাঁকে নিয়ে খুশি, তাঁর ফয়সালাতেও"
        },
        "p": [
          {
            "en": "Al-Baghawi adds a distinction, introduced with qila, it is said, so as a reported view rather than his own verdict. Rida, contentment, divides into two kinds: rida bihi, contentment with Him, and rida 'anhu, contentment regarding Him. To be content with Him is to accept Him as Lord and as the One who directs all affairs. To be content regarding Him is to accept what He decrees and determines. The verse uses the second form, radu 'anhu, and in the reading al-Baghawi reports, that means being content with what He decrees.",
            "bn": "বাগাভী একটি পার্থক্য তুলে ধরেন, তবে 'কীলা', মানে 'বলা হয়', কথাটি দিয়ে। অর্থাৎ এটা তাঁর নিজের রায় নয়, একটি বর্ণিত মত। রিদা বা সন্তুষ্টি দুই রকম: রিদা বিহী, তাঁকে নিয়ে সন্তুষ্টি, আর রিদা আনহু, তাঁর ব্যাপারে সন্তুষ্টি। তাঁকে নিয়ে সন্তুষ্ট থাকা মানে তাঁকে রব হিসেবে মেনে নেওয়া, সব কাজের পরিচালক হিসেবে মেনে নেওয়া। তাঁর ব্যাপারে সন্তুষ্ট থাকা মানে তিনি যা ফয়সালা করেন ও নির্ধারণ করেন, তা মেনে নেওয়া। আয়াতে এসেছে দ্বিতীয় রূপটি, রাদূ আনহু। বাগাভীর উদ্ধৃত মতে এর অর্থ তাঁর ফয়সালায় সন্তুষ্ট থাকা।"
          },
          {
            "en": "Then al-Baghawi quotes as-Suddi, may Allah have mercy on him: if you are not pleased with Allah, how do you ask Him to be pleased with you? The saying turns the verse into a question for the living. The verse describes a contentment that runs both ways in the Hereafter. As-Suddi asks whether the reader, still in this world, will give his own half now: accept his Lord, and accept what his Lord has decreed for him, rather than waiting for the garden to make him content.",
            "bn": "তারপর বাগাভী সুদ্দীর (রহঃ) একটি কথা আনেন: তুমি যদি আল্লাহর উপর সন্তুষ্ট না থাকো, তাহলে কীভাবে তাঁর কাছে চাও যে তিনি তোমার উপর সন্তুষ্ট হোন? কথাটি আয়াতকে জীবিত মানুষের সামনে প্রশ্ন বানিয়ে দাঁড় করায়। আয়াত বলছে আখিরাতের এমন সন্তুষ্টির কথা, যা দুদিক থেকে আসে। সুদ্দী জানতে চান, পাঠক কি এই দুনিয়াতেই নিজের অংশটা দিতে রাজি? রবকে রব হিসেবে মেনে নিতে, আর রব তার জন্য যা ঠিক করেছেন তা মেনে নিতে? নাকি সে অপেক্ষা করবে, কবে বাগান এসে তাকে খুশি করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Awe, Not Alarm",
          "bn": "আতঙ্ক নয়, সম্ভ্রম"
        },
        "p": [
          {
            "en": "Dhalika li-man khashiya rabbah: that is for whoever fears his Lord. Al-Qurtubi takes 'that' as Paradise; at-Tabari as all the good just described and promised; as-Sa'di and the Muyassar as the fine reward. Then they say who it is that fears. At-Tabari: whoever feared Allah in the world, in his secret and his open life, and so guarded himself by performing His obligations and avoiding disobedience to Him. Al-Qurtubi and al-Baghawi: he held back from sins. As-Sa'di: he held back from sins and carried out what was required of him.",
            "bn": "যালিকা লিমান খাশিয়া রাব্বাহ: এ তার জন্য, যে তার রবকে ভয় করে। কুরতুবী 'এ' বলতে বোঝেন জান্নাত। তাবারী বোঝেন এইমাত্র বর্ণিত ও প্রতিশ্রুত সব কল্যাণ। সা'দী ও মুয়াসসার বোঝেন উত্তম প্রতিদান। তারপর তাঁরা বলেন, ভয়কারী কে। তাবারী বলেন: যে দুনিয়ায় আল্লাহকে ভয় করেছে গোপনে ও প্রকাশ্যে, আর তাই তাঁর ফরজগুলো আদায় করে ও তাঁর নাফরমানি এড়িয়ে নিজেকে রক্ষা করেছে। কুরতুবী ও বাগাভীর কথা: সে গুনাহ থেকে বিরত থেকেছে। সা'দী বলেন: সে গুনাহ থেকে বিরত থেকেছে আর তার উপর যা ফরজ ছিল তা পালন করেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an presses on the word itself. Khashya here, it says, is not the agitated, disturbed feeling a person has toward an enemy, a wild beast or something that might harm him. It is a deep, reverential awe of Allah's majesty and His incomparability, which leads a person to obey Him, to do every work to reach His pleasure and to avoid whatever would displease Him. Ma'arif calls it the axis on which religious perfection and all the bounties of the Hereafter turn. Fear of a beast sends a person running away; this awe leads him to obedience.",
            "bn": "মাআরিফুল কুরআন শব্দটির উপরই জোর দেয়। এখানে খাশইয়া মানে সেই অস্থির, বিচলিত অনুভূতি নয়, যা মানুষের হয় শত্রু, হিংস্র জন্তু বা ক্ষতিকর কিছুর সামনে। এ হলো আল্লাহর মহিমা ও তাঁর অতুলনীয়তার প্রতি গভীর সম্ভ্রম, যা মানুষকে তাঁর আনুগত্যে নিয়ে যায়। এ সম্ভ্রমেই বান্দা সব কাজ করে তাঁর সন্তুষ্টির জন্য, আর তাঁর অসন্তুষ্টির সব উপলক্ষ এড়িয়ে চলে। মাআরিফের ভাষায়, দ্বীনের পূর্ণতা আর আখিরাতের সব নিয়ামত এই অক্ষের উপরই ঘোরে। জন্তুর ভয় মানুষকে দূরে পালাতে বাধ্য করে। এই সম্ভ্রম তাকে নিয়ে যায় আনুগত্যের দিকে।"
          },
          {
            "en": "Ibn Kathir describes the same person from the inside: one who fears Allah and guards himself as truly as He deserves, who worships Him as though he sees Him, knowing that even if he does not see Him, He sees him. Ibn Kathir names no hadith here, but his words echo a report in Sahih al-Bukhari (50), from Abu Hurayra (RA), which is not attached to this verse. Asked what ihsan is, the Prophet ﷺ answered: 'To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.'",
            "bn": "ইবন কাসীর একই মানুষকে দেখান ভেতর থেকে: সে আল্লাহকে ভয় করে এবং যেমন ভয় করা তাঁর হক, তেমনি সাবধান থাকে। সে তাঁর ইবাদত করে যেন তাঁকে দেখছে, আর জানে, সে তাঁকে না দেখলেও তিনি তাকে দেখছেন। ইবন কাসীর এখানে কোনো হাদীসের নাম নেননি। তবে তাঁর কথায় সহীহ বুখারীর (৫০) একটি বর্ণনার প্রতিধ্বনি আছে, যা আবু হুরায়রা (রাঃ) থেকে বর্ণিত এবং এ আয়াতের সঙ্গে যুক্ত নয়। ইহসান কী, জানতে চাওয়া হলে নবী ﷺ বলেন: 'আল্লাহর ইবাদত করা এমনভাবে, যেন তুমি তাঁকে দেখছ। আর যদি সে অবস্থায় পৌঁছাতে না পারো, তবে মনে রাখবে, তিনি তোমাকে দেখছেন।'"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise, Not a Verdict",
          "bn": "প্রতিশ্রুতি, রায় নয়"
        },
        "p": [
          {
            "en": "None of the tafsirs fetched for this verse attaches a sound hadith to it. Ibn Kathir closes with a report he relays from Imam Ahmad, from Abu Hurayra (RA), on who are the best and the worst of creation; it comes with no grading in his text, and so it is only mentioned here. Al-Baghawi's report of the Prophet ﷺ reciting this surah to Ubayy (RA) belongs to the surah as a whole and is told in the articles on 98:1 and 98:5.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। ইবন কাসীর শেষে ইমাম আহমদের সূত্রে আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আনেন, বিষয় সৃষ্টির সেরা ও সৃষ্টির অধম কারা। তাঁর লেখায় এর কোনো মান নির্ণয় করা নেই, তাই এখানে শুধু উল্লেখ করা হলো। উবাই (রাঃ)-কে নবী ﷺ এ সূরা পড়ে শোনানোর যে বর্ণনা বাগাভী আনেন, তা গোটা সূরার সঙ্গে যুক্ত। সে কথা আছে ৯৮:১ ও ৯৮:৫ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "Because this verse completes the contrast begun in 98:6, one thing must be said plainly. The surah names the disbelievers among the People of the Book and the idolaters, and it describes what the text describes: two outcomes, and the faith and deeds that lead to each. It licenses nothing against any living person or community, and it gives no reader the right to place anyone he knows in either group. Its last four words point the other way, back at the reader: the reward is for whoever fears his Lord, and at-Tabari spells that fear out as fear in secret as in the open.",
            "bn": "এ আয়াত ৯৮:৬ আয়াতে শুরু হওয়া তুলনাটি পূর্ণ করে, তাই একটা কথা সোজাসুজি বলা দরকার। সূরাটি কিতাবধারীদের মধ্যে যারা কুফরি করেছে তাদের আর মুশরিকদের কথা বলে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: দুটি পরিণতি, আর প্রতিটির দিকে নিয়ে যাওয়া ঈমান ও আমল। কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোনো পাঠককে এ অধিকারও দেয় না যে, পরিচিত কাউকে সে এক দলে বা অন্য দলে বসিয়ে দেবে। আয়াতের শেষ চারটি শব্দ বরং আঙুল ফেরায় পাঠকের দিকেই: প্রতিদান তার জন্য, যে তার রবকে ভয় করে। আর তাবারী সেই ভয়ের ব্যাখ্যা দেন: গোপনে যেমন, প্রকাশ্যেও তেমন।"
          }
        ]
      }
    ]
  }
});
