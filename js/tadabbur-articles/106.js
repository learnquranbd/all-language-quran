/**
 * Tadabbur long-form articles — surah 106.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "106:1": {
    "sections": [
      {
        "h": {
          "en": "Opening Mid-Sentence",
          "bn": "অর্ধেক বাক্যে সূরার শুরু"
        },
        "p": [
          {
            "en": "Li-ilafi Quraysh: for the ilaf of Quraysh. The verse is two Arabic words, a preposition joined to a noun, then a name, with no verb to complete them. The sentence runs on into 106:2, which repeats the word and names what it was attached to, the journey of winter and summer. Al-Qurtubi says the surah is Makkan in the view of the majority and Madinan in the view of ad-Dahhak and al-Kalbi.",
            "bn": "লি-ঈলাফি কুরাইশ: কুরাইশের ঈলাফের জন্য। আয়াতটি আরবিতে মাত্র দুটি শব্দ। প্রথমটিতে একটি অব্যয় একটি বিশেষ্যের সঙ্গে জোড়া, তারপর একটি নাম। বাক্য পূর্ণ করার মতো কোনো ক্রিয়া এখানে নেই। বাক্যটি গড়িয়ে যায় ১০৬:২ আয়াতে। সেখানে শব্দটি আবার আসে, আর জানা যায় অভ্যাসটা কিসের: শীত ও গ্রীষ্মের সফর। কুরতুবী জানান, অধিকাংশের মতে সূরাটি মাক্কী, আর দাহহাক ও কালবীর মতে মাদানী।"
          },
          {
            "en": "What the opening lam hangs on, whether this surah completes the surah before it, Ubayy's copy with no division between them and Umar's recitation at maghrib are set out in the article on 106:3 and are not repeated here. This article stays with what that leaves aside: the word ilaf, how it was read, what the early authorities said it meant, and the name Quraysh. The journeys of 106:2 are only framed.",
            "bn": "শুরুর লাম কিসের সঙ্গে বাঁধা, এ সূরা আগের সূরাকে পূর্ণ করে কি না, উবাই (রাঃ)-এর মুসহাফে দুটির মাঝে বিভাজন না থাকা, মাগরিবে উমর (রাঃ)-এর তিলাওয়াত, এসব ১০৬:৩ আয়াতের লেখায় বলা হয়েছে, এখানে আর ফিরছি না। এ লেখা থাকবে সেখানে বাদ পড়া বিষয়গুলো নিয়ে: ঈলাফ শব্দটি, তা কীভাবে পড়া হয়েছে, প্রথম যুগের আলেমরা এর কী অর্থ করেছেন, আর কুরাইশ নামটি। ১০৬:২ আয়াতের সফরের কথা এখানে শুধু প্রসঙ্গ হিসেবে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shape of Ilaf",
          "bn": "ঈলাফ শব্দের গড়ন"
        },
        "p": [
          {
            "en": "At-Tabari derives ilaf from alaftu, with a long first alif: alaftu the thing, I grew used to it, and its verbal noun is ilaf. The Arabs, he says, have two forms here. Whoever says alaftu with the long alif says ilaf; whoever says aliftu with the short alif says ilf. The same root gives ulfa, attachment, which Ibn Zayd reads into this verse, and a gloss al-Qurtubi relays, li-ta'talif, so that Quraysh might be joined together.",
            "bn": "তাবারী ঈলাফকে আনেন আলাফতু থেকে, যার প্রথম আলিফ দীর্ঘ। আলাফতুশ-শাই অর্থ, আমি জিনিসটিতে অভ্যস্ত হয়েছি, আর এর ক্রিয়াবাচক বিশেষ্য ঈলাফ। তিনি বলেন, আরবদের মধ্যে এখানে দুটি রূপ চালু আছে। যিনি দীর্ঘ আলিফে আলাফতু বলেন, তিনি বলেন ঈলাফ। যিনি হ্রস্ব আলিফে আলিফতু বলেন, তিনি বলেন ইলফ। একই ধাতু থেকে আসে উলফা, অর্থাৎ পরস্পরের টান, যা ইবন যায়দ এ আয়াতে পড়েন। কুরতুবীর আনা একটি ব্যাখ্যা, লি-তা'তালিফ, এখান থেকেই: যাতে কুরাইশ পরস্পর জোড়া লেগে থাকে।"
          },
          {
            "en": "Al-Qurtubi gives the same derivation, with a poet's line on men who set out on the journey of ilaf, and quotes al-Jawhari: a man alifa this place, he grew used to it, and another made him used to it. One also says alaftu the place, with the same sense, so that two verb patterns share a single form in the past tense. The lexicon thus allows ilaf to name both a habit one has and a habit someone else has given.",
            "bn": "কুরতুবীও একই উৎস দেখান, সঙ্গে আনেন এক কবির পঙক্তি, যেখানে কিছু লোক ঈলাফের সফরে বেরিয়ে পড়ে। তারপর জাওহারীর কথা উদ্ধৃত করেন: অমুক এই জায়গার সঙ্গে আলিফা হয়েছে, মানে অভ্যস্ত হয়েছে, আর অন্য কেউ তাকে এতে অভ্যস্ত করেছে। একই অর্থে আলাফতুল মাওদি'আও বলা হয়। ফলে অতীতকালে দুটি ক্রিয়ার ছাঁচ একই রূপ নেয়। অভিধান তাই ঈলাফ শব্দে দুটোকেই জায়গা দেয়: নিজের গড়া অভ্যাস, আর অন্যের দেওয়া অভ্যাস।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Readers Said It",
          "bn": "কারীরা কীভাবে পড়েছেন"
        },
        "p": [
          {
            "en": "At-Tabari opens with the readings. The general body of readers in the cities read both li-ilafi and ilafihim with a ya' after the hamza. Abu Ja'far, he says, agreed with them on li-ilafi but was reported differently on ilafihim: in a report he read ilfihim, a verbal noun with no ya', and some related from him ilafihim, again without the ya'. At-Tabari's own choice is the ya' in both words, because the authoritative readers agree on it.",
            "bn": "তাবারী শুরু করেন কিরাআত দিয়ে। বিভিন্ন শহরের কারীদের বড় অংশ লি-ঈলাফি ও ঈলাফিহিম, দুটি শব্দেই হামযার পরে ইয়া রেখে পড়েছেন। তাবারীর বর্ণনায় আবু জা'ফর লি-ঈলাফিতে তাঁদের সঙ্গে একমত ছিলেন। তবে ঈলাফিহিম নিয়ে তাঁর থেকে বর্ণনা ভিন্ন ভিন্ন। এক বর্ণনায় তিনি পড়েছেন ইলফিহিম, ইয়া ছাড়া ক্রিয়াবাচক বিশেষ্য হিসেবে। কেউ কেউ তাঁর থেকে বর্ণনা করেছেন ইলাফিহিম, সেটিও ইয়া ছাড়া। তাবারীর নিজের পছন্দ দুই শব্দেই ইয়া রাখা, কারণ নির্ভরযোগ্য কারীরা এতে একমত।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi report Abu Ja'far otherwise on the first word. In al-Baghawi, Abu Ja'far read lilafi without a hamza, and ilafihim without the ya', seeking lightness; Ibn 'Amir read li-'ilafi with a clipped hamza and no ya' after it; the rest read a full hamza followed by a ya'. All except Abu Ja'far kept the ya' in ilafihim, he adds, but 'Abd al-Wahhab ibn Fulayh related ilfihim from the reader Ibn Kathir. Al-Qurtubi gives lilafi without a hamza from Abu Ja'far and al-A'raj, and also li-ilfi from Abu Ja'far.",
            "bn": "বাগাভী ও কুরতুবী প্রথম শব্দে আবু জা'ফরের পাঠ ভিন্নভাবে জানান। বাগাভীর বর্ণনায় আবু জা'ফর হালকা করার জন্য হামযা ছাড়া পড়েছেন লীলাফি, আর ইয়া ছাড়া ইলাফিহিম। ইবন আমির পড়েছেন লি-ই'লাফি, হামযা ছোট করে, পরে ইয়া ছাড়া। বাকিরা পূর্ণ হামযা, তার পরে ইয়া। বাগাভী আরও বলেন, আবু জা'ফর ছাড়া সবাই ঈলাফিহিমে ইয়া রেখেছেন। ব্যতিক্রম শুধু আবদুল ওয়াহহাব ইবন ফুলাইহ, যিনি কারী ইবন কাসীর থেকে ইলফিহিম বর্ণনা করেছেন। কুরতুবী আবু জা'ফর ও আ'রাজ থেকে হামযা ছাড়া লীলাফি আনেন, আর আবু জা'ফর থেকে লি-ইলফিও।"
          },
          {
            "en": "One reading changes the grammar. Al-Qurtubi reports that 'Ikrima read li-ya'laf, with the lam opened as a command, let Quraysh grow used to, and that so it stands in the copy of Ibn Mas'ud. At-Tabari, with his chain through Waki', gives 'Ikrima's reading as lita'laf Quraysh ilfahum. At-Tabari also relays, through Shahr ibn Hawshab from Asma' bint Yazid, a report about how the Prophet ﷺ recited the next verse; he gives it no grading, and it is not relied on here.",
            "bn": "একটি কিরাআত পুরো ব্যাকরণটাই বদলে দেয়। কুরতুবী জানান, ইকরিমা পড়তেন লি-ইয়া'লাফ, লামে যবর দিয়ে আদেশ হিসেবে: কুরাইশ যেন অভ্যস্ত হয়। ইবন মাসঊদ (রাঃ)-এর মুসহাফেও এভাবেই আছে। তাবারী ওয়াকী'র মাধ্যমে নিজের সনদে ইকরিমার পাঠটি আনেন এভাবে: লিতা'লাফ কুরাইশু ইলফাহুম। তাবারী আরও একটি বর্ণনা আনেন, শাহর ইবন হাওশাবের সূত্রে আসমা বিনত ইয়াযীদ (রাঃ) থেকে, নবী ﷺ পরের আয়াতটি কীভাবে পড়েছিলেন সে বিষয়ে। তিনি এর কোনো মান উল্লেখ করেননি, আর এ লেখা এর উপর নির্ভর করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Habit, Ease or Favour",
          "bn": "অভ্যাস, স্বস্তি, নাকি অনুগ্রহ"
        },
        "p": [
          {
            "en": "On what ilaf means, the early authorities in at-Tabari give short answers. Ibn 'Abbas, through 'Ali ibn Abi Talha, glosses it as luzumuhum, their keeping to it. Qatada says: the custom of Quraysh, their custom of the journey of winter and summer. Ad-Dahhak says they had grown used to travelling in the heat of summer and in winter. Mujahid gives the fruit of the habit: their ilaf of that, so that no journey of winter or of summer was hard on them. Al-Baghawi carries Mujahid's words in nearly the same form.",
            "bn": "ঈলাফের অর্থ কী, তাবারী এ নিয়ে প্রথম যুগের আলেমদের ছোট ছোট উত্তর আনেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) এর ব্যাখ্যা দেন লুযূমুহুম, অর্থাৎ তাদের লেগে থাকা। কাতাদা বলেন: কুরাইশের অভ্যাস, শীত ও গ্রীষ্মের সফরের অভ্যাস। দাহহাক বলেন, গ্রীষ্মের তাপে আর শীতে সফর করতে তারা অভ্যস্ত হয়ে গিয়েছিল। মুজাহিদ অভ্যাসের ফলটা বলে দেন: সে কাজে তাদের ঈলাফ, ফলে শীতের সফর হোক বা গ্রীষ্মের, কোনোটাই তাদের কাছে কষ্টের ছিল না। বাগাভীও মুজাহিদের কথা প্রায় একই রূপে আনেন।"
          },
          {
            "en": "A second answer reads the word as a gift. At-Tabari reports from Mujahid, and from Ibn 'Abbas through Sa'id ibn Jubayr, that li-ilafi Quraysh means My favour upon Quraysh. Al-Baghawi gives the same gloss under the name of Ibn 'Uyayna. A third answer reads it as togetherness. Ibn Zayd, in at-Tabari, has Allah say: I did this for the ulfa of Quraysh, so as not to break up their attachment and their gathering. Ibn Kathir glosses it as their coming together and gathering in their town in safety.",
            "bn": "দ্বিতীয় উত্তরে শব্দটি একটি দান। তাবারী মুজাহিদ থেকে, আর সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: লি-ঈলাফি কুরাইশ মানে কুরাইশের উপর আমার অনুগ্রহ। বাগাভী একই ব্যাখ্যা আনেন ইবন উয়াইনার নামে। তৃতীয় উত্তরে শব্দটি একতার। তাবারীর বর্ণনায় ইবন যায়দ আল্লাহর কথা এভাবে বলেন: কুরাইশের উলফার জন্য আমি এটা করেছি, যাতে তাদের টান আর তাদের দল ভেঙে না দিই। ইবন কাসীরের ব্যাখ্যায় এর অর্থ, নিজেদের শহরে তাদের নিরাপদে একত্র হওয়া ও মিলে থাকা।"
          },
          {
            "en": "One longer report of Ibn 'Abbas, in at-Tabari through the chain of Muhammad ibn Sa'd, tells it as a story. Their journeys ran winter and summer and gave them no rest in either; He forbade them the journey, commanded them to worship the Lord of this House, and spared them the burden. Then He fed them and made them safe, they grew used to the road, and they travelled when they wished and stayed when they wished.",
            "bn": "তাবারী মুহাম্মাদ ইবন সা'দের সনদে ইবন আব্বাস (রাঃ)-এর একটি লম্বা বর্ণনা আনেন, যেখানে কথাটা আসে গল্পের মতো। শীতে আর গ্রীষ্মে তাদের সফর চলত, কোনো ঋতুতেই বিশ্রাম ছিল না। আল্লাহ তাদের সফর থেকে বারণ করলেন, এই ঘরের রবের ইবাদতের আদেশ দিলেন, আর তাদের বোঝা হালকা করে দিলেন। তারপর খাওয়ালেন, নিরাপদ করলেন। পথ তাদের চেনা হয়ে গেল, ইচ্ছা হলে বের হতো, ইচ্ছা হলে থেকে যেত।"
          }
        ]
      },
      {
        "h": {
          "en": "Makkah, at-Ta'if, Yemen, Sham",
          "bn": "মক্কা, তায়েফ, ইয়েমেন, শাম"
        },
        "p": [
          {
            "en": "Where the two journeys went belongs to 106:2, yet the commentators differ over it here. Al-Qurtubi, through an-Nahhas, gives Ibn 'Abbas through Sa'id ibn Jubayr: My favour on Quraysh, their ilaf of the journey of winter and summer; they used to spend the winter in Makkah and the summer at at-Ta'if. 'Ikrima, in at-Tabari, names other ends: Quraysh had grown used to Busra and Yemen, going to one in winter and to the other in summer.",
            "bn": "দুটি সফর কোথায় যেত, সে আলোচনা ১০৬:২ আয়াতের। তবু এ আয়াতের তাফসীরেই এ নিয়ে মতভেদ দেখা দেয়। কুরতুবী নাহহাসের মাধ্যমে সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: কুরাইশের উপর আমার অনুগ্রহ, শীত ও গ্রীষ্মের সফরে তাদের ঈলাফ। তারা শীত কাটাত মক্কায়, আর গ্রীষ্ম কাটাত তায়েফে। তাবারীর বর্ণনায় ইকরিমা অন্য গন্তব্যের নাম বলেন: কুরাইশ বুসরা আর ইয়েমেনে অভ্যস্ত ছিল, শীতে একটিতে যেত, গ্রীষ্মে অন্যটিতে।"
          },
          {
            "en": "As-Sa'di and the Muyassar send the winter journey to Yemen and the summer journey to Sham, as does Ma'arif al-Qur'an. Al-Farra', in al-Qurtubi, explains why the roads were open: Quraysh went out with their trade and in the Jahiliyya were neither raided nor approached, because people said they were the people of Allah's House. The Muyassar turns the opening into a call to wonder at the ilf of Quraysh, their safety, the soundness of their affairs and the order of their two journeys.",
            "bn": "সা'দী আর মুয়াসসার শীতের সফর পাঠান ইয়েমেনে, গ্রীষ্মেরটা শামে। মাআরিফুল কুরআনও তাই বলে। পথ কেন খোলা থাকত, কুরতুবীর বর্ণনায় ফাররা তা বুঝিয়ে দেন। কুরাইশ ব্যবসা নিয়ে বের হতো, জাহিলিয়াতের যুগেও কেউ তাদের উপর হামলা করত না, কাছেও ঘেঁষত না। লোকে বলত, এরা আল্লাহর ঘরের লোক। মুয়াসসার সূরার শুরুটাকে বিস্ময়ের আহ্বান হিসেবে পড়ে: কুরাইশের অভ্যাস, তাদের নিরাপত্তা, তাদের কাজকর্মের সুস্থিতি আর দুটি সফরের নিয়মিত ছন্দ দেখে বিস্মিত হও।"
          }
        ]
      },
      {
        "h": {
          "en": "Sons of an-Nadr",
          "bn": "নাদরের বংশধরেরা"
        },
        "p": [
          {
            "en": "The second word is a name. Al-Qurtubi gives the lineage: Quraysh are the descendants of an-Nadr ibn Kinana ibn Khuzayma ibn Mudrika ibn Ilyas ibn Mudar. Whoever descends from an-Nadr is Qurashi; the rest of Banu Kinana, and those above them in the line, are not. Al-Baghawi says it in fewer words: whoever an-Nadr fathered is Qurashi, and whoever he did not father is not.",
            "bn": "দ্বিতীয় শব্দটি একটি নাম। কুরতুবী বংশধারা দেন: কুরাইশ হলো নাদর ইবন কিনানা ইবন খুযাইমা ইবন মুদরিকা ইবন ইলইয়াস ইবন মুদারের বংশধর। নাদরের বংশের যে কেউ কুরাশী। বনু কিনানার বাকিরা, আর বংশধারায় তাদের উপরের লোকেরা কুরাশী নয়। বাগাভী কথাটা আরও ছোট করে বলেন: নাদর যার পূর্বপুরুষ সে কুরাশী, যার নয় সে কুরাশী নয়।"
          },
          {
            "en": "There was a second view. It was said, al-Qurtubi reports, that Quraysh are the descendants of Fihr ibn Malik ibn an-Nadr, so that whoever Fihr did not father is not Qurashi. He judges the first view sounder and better established. He also relays, with it is narrated and no source, a saying ascribed to the Prophet ﷺ about descent from an-Nadr; it was not confirmed in a collection here, and nothing in this article rests on it.",
            "bn": "আরেকটি মতও ছিল। কুরতুবী জানান, বলা হয়েছে, কুরাইশ হলো ফিহর ইবন মালিক ইবন নাদরের বংশধর। সে হিসেবে ফিহর যার পূর্বপুরুষ নন, সে কুরাশী নয়। কুরতুবীর বিচারে প্রথম মতটি বেশি সঠিক ও বেশি প্রতিষ্ঠিত। তিনি 'বর্ণিত আছে' বলে, কোনো উৎসের নাম না দিয়ে, নবী ﷺ-এর নামে একটি কথাও আনেন, নাদর ইবন কিনানা থেকে তাঁর বংশধারা নিয়ে। কোনো হাদীসগ্রন্থে এখানে তা নিশ্চিত করা যায়নি, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Accounts of a Name",
          "bn": "এক নামের চার ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Why they were called Quraysh is disputed, al-Qurtubi says, and he lists four views. The first: because they gathered after being scattered, taqarrush meaning gathering and coming together. They had lived dispersed outside the Haram, he says, until Qusayy ibn Kilab gathered them into it, and he cites a poet: our father Qusayy was called the gatherer; through him Allah gathered the tribes of Fihr. The second: because they were traders who lived from their earnings, taqarrush meaning earning; al-Farra' says this is why they were named.",
            "bn": "কুরাইশ নাম কেন হলো, এ নিয়ে মতভেদ আছে, কুরতুবী বলেন। তিনি চারটি মত গুনে দেন। প্রথম মত: ছড়িয়ে-ছিটিয়ে থাকার পর তারা একত্র হয়েছিল, আর তাকাররুশ মানে জড়ো হওয়া, মিলে যাওয়া। কুরতুবী বলেন, তারা হারামের বাইরে বিচ্ছিন্নভাবে থাকত। কুসাই ইবন কিলাব তাদের হারামের ভেতরে জড়ো করেন। সঙ্গে এক কবির পঙক্তি আনেন: আমাদের পূর্বপুরুষ কুসাইকে ডাকা হতো একত্রকারী নামে, তাঁর মাধ্যমে আল্লাহ ফিহরের গোত্রগুলোকে এক করেছেন। দ্বিতীয় মত: তারা ছিল ব্যবসায়ী, নিজেদের উপার্জনে চলত, আর তাকাররুশ মানে উপার্জন। ফাররার মতে এ কারণেই এই নাম।"
          },
          {
            "en": "Al-Baghawi joins the first and second: the name comes from qarsh and taqarrush, earning and gathering, as it is said that a man yaqrishu for his family, meaning he earns for them; they were merchants, he says, eager to gather wealth and to be generous with it. Al-Qurtubi's third view is that they used to search out the pilgrims who were in need and meet that need, qarsh meaning searching out. On that view the name itself recalls a service done for the guests of the House.",
            "bn": "বাগাভী প্রথম ও দ্বিতীয় মতকে একসঙ্গে জোড়েন। তাঁর মতে নামটি এসেছে কারশ ও তাকাররুশ থেকে, যার অর্থ উপার্জন আর সঞ্চয়। যেমন বলা হয়, অমুক তার পরিবারের জন্য ইয়াকরিশু, মানে তাদের জন্য রোজগার করে। বাগাভী বলেন, তারা ছিল ব্যবসায়ী, সম্পদ জমাতে আগ্রহী, আবার তা দিয়ে দানেও আগ্রহী। কুরতুবীর তৃতীয় মত: হাজিদের মধ্যে যাদের অভাব থাকত, তারা খুঁজে খুঁজে তাদের বের করত আর অভাব মিটিয়ে দিত। কারশ শব্দের অর্থ তল্লাশি করা। এই মতে নামটাই মনে করিয়ে দেয় আল্লাহর ঘরের মেহমানদের জন্য করা এক খেদমতের কথা।"
          },
          {
            "en": "The fourth is a report that Mu'awiya asked Ibn 'Abbas why Quraysh were so called. He answered: after a creature of the sea, among the strongest of its creatures, called al-qirsh, which eats and is not eaten, and rises over others and is not risen over. Al-Baghawi has the same exchange from Abu Rayhana, adding that it passes nothing lean or fat without eating it. Both add verses on the theme, which al-Qurtubi ascribes to Tubba' and al-Baghawi to al-Jumahi; they are not reproduced here.",
            "bn": "চতুর্থ মতটি একটি বর্ণনা। মুআবিয়া (রাঃ) ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করেছিলেন, কুরাইশকে কুরাইশ বলা হয় কেন। তিনি বললেন, সমুদ্রের এক প্রাণীর নামে, যা সমুদ্রের সবচেয়ে শক্তিশালী প্রাণীগুলোর একটি, নাম কিরশ। সে খায়, কিন্তু কেউ তাকে খায় না। সে অন্যদের উপর চড়াও হয়, কেউ তার উপর চড়াও হতে পারে না। বাগাভী একই কথোপকথন আনেন আবু রাইহানার সূত্রে। তিনি আরও বলেন, রোগা-মোটা যা-ই তার সামনে পড়ে, সে খেয়ে ফেলে। দুজনই এ বিষয়ে কিছু কবিতা আনেন, কুরতুবী তা তুব্বার নামে, বাগাভী জুমাহীর নামে। সে কবিতা এখানে উদ্ধৃত করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Chosen, and Followed in Both",
          "bn": "মনোনীত, আর দুই পথেই অনুসৃত"
        },
        "p": [
          {
            "en": "No tafsir read for this verse attaches a sound hadith to the verse itself. Ibn Kathir opens the surah with a report that al-Bayhaqi gives in al-Khilafiyyat, through Umm Hani bint Abi Talib, on virtues of Quraysh and of this surah. Ibn Kathir himself introduces it as a gharib hadith, so it is mentioned here and not quoted. What the tafsirs do carry are two narrations about Quraysh in general, neither of them attached to this verse.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর আয়াতটির সঙ্গে সরাসরি কোনো সহীহ হাদীস যুক্ত করে না। ইবন কাসীর সূরার শুরুতে বায়হাকীর আল-খিলাফিয়্যাত থেকে উম্মে হানী বিনত আবী তালিব (রাঃ)-এর সূত্রে একটি বর্ণনা আনেন, কুরাইশ ও এই সূরার ফজিলত নিয়ে। ইবন কাসীর নিজেই একে গরীব হাদীস বলে পরিচয় দেন। তাই এখানে শুধু উল্লেখ করা হলো, উদ্ধৃত করা হলো না। তাফসীরগুলোতে যা আছে, তা কুরাইশ নিয়ে সাধারণ দুটি বর্ণনা। কোনোটিই এ আয়াতের সঙ্গে যুক্ত নয়।"
          },
          {
            "en": "Al-Baghawi gives with his own chain, and al-Qurtubi calls sound and established, the hadith of Wathila ibn al-Asqa' on Allah's choosing of Kinana from the descendants of Isma'il (AS), of Quraysh from Kinana, of Banu Hashim from Quraysh, and of the Prophet ﷺ from Banu Hashim. Al-Qurtubi says al-Bukhari and Muslim both recorded it. It is confirmed here in Sahih Muslim (2276); an entry in al-Bukhari was not located. Its wording is quoted in the article on 6:124. It speaks of the Prophet's descent, not of this verse.",
            "bn": "বাগাভী নিজের সনদে, আর কুরতুবী একে সহীহ ও প্রতিষ্ঠিত বলে, ওয়াসিলা ইবনুল আসকা (রাঃ)-এর হাদীসটি আনেন। তাতে আছে, আল্লাহ ইসমাঈল (আঃ)-এর বংশধরদের মধ্য থেকে কিনানাকে বেছে নিয়েছেন, কিনানা থেকে কুরাইশকে, কুরাইশ থেকে বনু হাশিমকে, আর বনু হাশিম থেকে নবী ﷺ-কে। কুরতুবী বলেন, বুখারী ও মুসলিম দুজনেই এটি বর্ণনা করেছেন। এখানে সহীহ মুসলিমে (২২৭৬) তা নিশ্চিত হয়েছে, তবে বুখারীতে এর কোনো বর্ণনা খুঁজে পাওয়া যায়নি। এর পূর্ণ ভাষ্য ৬:১২৪ আয়াতের লেখায় উদ্ধৃত আছে। হাদীসটি নবী ﷺ-এর বংশধারার কথা বলে, এ আয়াতের নয়।"
          },
          {
            "en": "The second comes through Ma'arif al-Qur'an, which cites al-Mazhari for a narration of Jabir in Muslim. In Sahih Muslim (1819), from Jabir ibn 'Abdullah, the Messenger of Allah ﷺ said: \"People are the followers of Quraish in good as well as evil.\" It is a general narration, not attached to this verse. Its last words cut both ways: to be followed is a trust before it is a praise.",
            "bn": "দ্বিতীয়টি আসে মাআরিফুল কুরআনের মাধ্যমে, যা মাযহারীর বরাতে মুসলিমে জাবির (রাঃ)-এর একটি বর্ণনা আনে। সহীহ মুসলিমে (১৮১৯) জাবির ইবন আবদুল্লাহ (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: \"মানুষ ভালো ও মন্দ উভয় ক্ষেত্রে কুরাইশের অনুসারী।\" (আমাদের অনুবাদ) এটি সাধারণ একটি বর্ণনা, এ আয়াতের সঙ্গে যুক্ত নয়। কথাটির শেষ অংশ দুই দিকেই কাটে। অন্যের অনুসরণ পাওয়া প্রশংসার আগে একটি আমানত।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Named, Not Ranked",
          "bn": "নাম নেওয়া, মর্যাদা বাঁটা নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an goes further than the narrations. It says the surah indicates that Quraysh was, of all the tribes of Arabia, the most acceptable in the sight of Allah. Citing al-Mazhari, it says the choosing in Wathila's hadith was presumably on account of their innate capacities, which is why most of the Companions were of Quraysh. That reasoning is Ma'arif's, hedged by its own presumably. The verse names a people and a favour; it does not rank bloodlines, and this article makes no claim of superiority for any lineage.",
            "bn": "মাআরিফুল কুরআন বর্ণনাগুলোর চেয়ে আরও এক ধাপ এগিয়ে যায়। সে বলে, এ সূরা ইঙ্গিত দেয় যে আরবের সব গোত্রের মধ্যে কুরাইশই আল্লাহর কাছে সবচেয়ে গ্রহণযোগ্য ছিল। মাযহারীর বরাতে সে আরও বলে, ওয়াসিলা (রাঃ)-এর হাদীসে যে বেছে নেওয়ার কথা, তার কারণ সম্ভবত তাদের জন্মগত সামর্থ্য। এ কারণেই অধিকাংশ সাহাবি ছিলেন কুরাইশ। এটা মাআরিফের নিজের যুক্তি, আর সে নিজেই 'সম্ভবত' শব্দ দিয়ে তা চিহ্নিত করেছে। আয়াতটি একটি জাতি আর একটি অনুগ্রহের নাম নেয়, বংশের মর্যাদা মাপে না। কোনো বংশের শ্রেষ্ঠত্বের দাবি এ লেখা করে না।"
          },
          {
            "en": "The verse speaks of Quraysh, a named tribe of a particular time, and of what Allah gave them. It describes what the text describes. It licenses nothing for or against any living person or community, and gives no one a rank or a grudge by descent. What it holds out to every reader is the shape of a gift: a hard road made familiar, a scattered people gathered in safety, and, in 106:3, a call to worship the One who did it.",
            "bn": "আয়াতটি কুরাইশের কথা বলে, এক নির্দিষ্ট সময়ের একটি নির্দিষ্ট গোত্র, আর আল্লাহ তাদের কী দিয়েছিলেন সে কথা। পাঠ যা বর্ণনা করে, আয়াত শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের পক্ষে বা বিপক্ষে এটি কিছুরই অনুমতি দেয় না। বংশের জোরে কাউকে কোনো মর্যাদা বা আক্রোশও তুলে দেয় না। প্রত্যেক পাঠকের সামনে এটি রাখে একটি দানের চেহারা: কঠিন পথ চেনা হয়ে যাওয়া, ছড়িয়ে থাকা মানুষ নিরাপদে এক হওয়া, আর ১০৬:৩ আয়াতে, যিনি এসব করেছেন, তাঁর ইবাদতের ডাক।"
          }
        ]
      }
    ]
  },
  "106:2": {
    "sections": [
      {
        "h": {
          "en": "The Same Word, Now Explained",
          "bn": "একই শব্দ, এবার ব্যাখ্যাসহ"
        },
        "p": [
          {
            "en": "Ilafihim rihlata sh-shita'i wa-s-sayf: their ilaf, the journey of winter and summer. The verse is four Arabic words. The first is the word that opened the surah, back again with a pronoun, their; after it come the journey and the names of two seasons. At-Tabari, al-Baghawi, al-Qurtubi and Ibn Kathir all say that this ilaf stands in place of the first one, and the last two add the reason: to make it clear. In 106:1 the listener hears of a habit without hearing what the habit was. Here is the answer.",
            "bn": "ঈলাফিহিম রিহলাতাশ শিতাই ওয়াস সাইফ: তাদের ঈলাফ, অর্থাৎ শীত ও গ্রীষ্মের সফর। আরবিতে আয়াতটি চার শব্দের। সূরার শুরুর শব্দটিই এখানে ফিরে আসে, এবার সঙ্গে একটি সর্বনাম: তাদের। তারপর আসে সফরের কথা, আর দুটি ঋতুর নাম। তাবারী, বাগাভী, কুরতুবী ও ইবন কাসীর চারজনই বলেন, এই ঈলাফ প্রথম ঈলাফের জায়গায় বসেছে। শেষের দুজন কারণটাও বলে দেন: কথাটা খুলে বলার জন্য। ১০৬:১ আয়াতে শ্রোতা এক অভ্যাসের কথা শোনেন, কিন্তু অভ্যাসটা কিসের তা শোনেন না। উত্তরটা এখানে।"
          },
          {
            "en": "Rihla means a setting out, a journey, and the commentators explain why it stands in the accusative. At-Tabari says ilafihim acts upon it: the journey is the thing they had grown used to. Al-Baghawi understands an unspoken phrase, their setting out on the journey of winter and summer, and al-Qurtubi allows either. The word ilaf, its readings and the name Quraysh are treated in the article on 106:1; the opening lam, the link with the Elephant and the command to worship, in the article on 106:3. What remains for this verse is the journeys themselves.",
            "bn": "রিহলা মানে বেরিয়ে পড়া, সফর। শব্দটির শেষে যবর কেন, তাফসীরকারেরা তা বুঝিয়ে বলেন। তাবারীর মতে ঈলাফিহিম শব্দটিই এর উপর কাজ করছে, মানে সফরটাই তাদের অভ্যাসের বিষয়। বাগাভী এখানে একটি উহ্য কথা ধরেন: শীত ও গ্রীষ্মের সফরে তাদের বেরিয়ে পড়া। কুরতুবীর কাছে দুটি ব্যাখ্যাই চলে। ঈলাফ শব্দ, তার নানা পাঠ আর কুরাইশ নামের আলোচনা আছে ১০৬:১ আয়াতের লেখায়। শুরুর লাম, হাতির ঘটনার সঙ্গে যোগ আর ইবাদতের আদেশের কথা আছে ১০৬:৩ আয়াতের লেখায়। এ আয়াতের জন্য রইল সফর দুটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Yemen in Winter, Sham in Summer",
          "bn": "শীতে ইয়েমেন, গ্রীষ্মে শাম"
        },
        "p": [
          {
            "en": "Which journeys were they? Most of the commentaries read here name two trading roads. At-Tabari says so in his own words: one journey to Sham in the summer, the other to Yemen in the winter. He gives the same from al-Kalbi, and from Ibn Zayd with a reason attached: when winter came, the cold closed Sham to them, so their winter journey was to Yemen. From Sufyan he gives the shortest comment of all: they were traders. The verse has the word journey once, and at-Tabari's gloss opens it into two.",
            "bn": "সফর দুটি কোথায়? এখানে পড়া বেশির ভাগ তাফসীর দুটি বাণিজ্যপথের নাম বলে। তাবারী নিজের ভাষাতেই বলেন: একটি সফর গ্রীষ্মে শামের দিকে, অন্যটি শীতে ইয়েমেনের দিকে। একই কথা তিনি আনেন কালবী থেকে। ইবন যায়দ থেকেও আনেন, সেখানে কারণটা জোড়া আছে: শীত এলে ঠান্ডার জন্য শামের পথ তাদের কাছে বন্ধ হয়ে যেত, তাই শীতের সফর হতো ইয়েমেনে। সবচেয়ে ছোট মন্তব্যটা সুফিয়ানের: তারা ছিল ব্যবসায়ী। আয়াতে সফর শব্দটি এসেছে একবার, তাবারীর ব্যাখ্যায় তা খুলে গিয়ে হয় দুটি।"
          },
          {
            "en": "On this reading the weather sets the calendar. Al-Baghawi reports it as the view of others, after giving the reading of Ibn 'Abbas: two journeys every year for trade, in winter to Yemen because it is warmer, in summer to Sham. Al-Qurtubi supplies both halves, that Yemen is hot and Sham is cold, and Ma'arif al-Qur'an agrees. Ibn Kathir introduces the reading with the words it was said, and has them travel for trade and for other things. As-Sa'di, passing on the view of many commentators, gives the purpose as trade and earnings; the Muyassar, as bringing home what they needed.",
            "bn": "এই মতে বছরের হিসাব ঠিক করে দেয় আবহাওয়া। বাগাভী প্রথমে ইবন আব্বাস (রাঃ)-এর মত আনেন, তারপর অন্যদের মত হিসেবে এটি বলেন: বছরে দুটি ব্যবসার সফর, শীতে ইয়েমেনে, কারণ জায়গাটা বেশি উষ্ণ, আর গ্রীষ্মে শামে। কুরতুবী দুই দিকই বলে দেন: ইয়েমেন গরম দেশ, শাম ঠান্ডা দেশ। মাআরিফুল কুরআনও তাই বলে। ইবন কাসীর মতটি আনেন 'বলা হয়েছে' কথাটি দিয়ে, আর তাঁর বর্ণনায় তারা যেত ব্যবসার কাজে, আরও নানা কাজে। সা'দী অনেক তাফসীরকারের মত তুলে ধরে উদ্দেশ্য বলেন ব্যবসা ও উপার্জন। মুয়াসসারের ভাষায়, যা তাদের দরকার তা ঘরে আনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Warm Makkah, Cool at-Ta'if",
          "bn": "মক্কার উষ্ণতা, তায়েফের হাওয়া"
        },
        "p": [
          {
            "en": "The other reading keeps them near home. At-Tabari, with his chain through Sa'id ibn Jubayr, gives Ibn 'Abbas (RA) on this verse: they used to spend the winter in Makkah and the summer at at-Ta'if. Al-Baghawi has it from Ibn 'Abbas through both 'Ikrima and Sa'id ibn Jubayr, and he puts it first, before the trading roads. Al-Qurtubi gives it with its reasons, Makkah for its warmth and at-Ta'if for its air. Read this way, the journey is no merchant's road. It is a people moving with the season.",
            "bn": "অন্য মতটি তাদের ঘরের কাছেই রাখে। তাবারী সাঈদ ইবন জুবাইরের সূত্রে নিজের সনদে এ আয়াত নিয়ে ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা শীত কাটাত মক্কায়, আর গ্রীষ্ম কাটাত তায়েফে। বাগাভী ইবন আব্বাস (রাঃ)-এর এ কথা আনেন ইকরিমা ও সাঈদ ইবন জুবাইর দুজনের সূত্রেই, আর রাখেন সবার আগে, বাণিজ্যপথের কথারও আগে। কুরতুবী সঙ্গে কারণও দেন: মক্কা তার উষ্ণতার জন্য, তায়েফ তার হাওয়ার জন্য। এভাবে পড়লে সফরটা আর ব্যবসায়ীর পথ থাকে না। হয়ে যায় ঋতুর সঙ্গে সঙ্গে মানুষের জায়গা বদল।"
          },
          {
            "en": "Al-Qurtubi stops to weigh what that means. It is among the greatest of favours, he says, that a people should have a warm side to keep off the cold of winter and a cool side to keep off the heat of summer, and Allah reminded them of this favour. At-Tabari states the trading roads in his own voice, then reports Ibn 'Abbas last and does not answer him. The two readings name different places, and this article does not choose between them.",
            "bn": "কথাটার ওজন কতখানি, কুরতুবী তা থেমে দেখান। তিনি বলেন, কোনো জাতির এক দিকে উষ্ণ এলাকা, যা শীতের ঠান্ডা ঠেকায়, আর আরেক দিকে শীতল এলাকা, যা গ্রীষ্মের তাপ ঠেকায়, এ তো সবচেয়ে বড় নিয়ামতগুলোর একটি। আল্লাহ তাদের সেই নিয়ামতই মনে করিয়ে দিয়েছেন। তাবারী বাণিজ্যপথের কথা বলেন নিজের ভাষায়, তারপর সবার শেষে আনেন ইবন আব্বাস (রাঃ)-এর বর্ণনা, আর তার কোনো জবাব দেন না। দুই মতে জায়গার নাম আলাদা। এ লেখা কোনো একটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Field, No Flock",
          "bn": "ফসল নেই, পশুপালও নেই"
        },
        "p": [
          {
            "en": "Why travel at all? Al-Baghawi answers that the Haram was a barren valley, with no crops in it and no milk herds, and that Quraysh lived by their trade and their journeys. A gloss that al-Qurtubi passes on says the same: they were the residents of the Haram, they had neither crop nor herd, and they brought in their food in winter and in summer. Ma'arif al-Qur'an describes Makkah as lying in a bleak and arid valley where nothing is grown and no orchard stands.",
            "bn": "সফরের দরকারটাই বা কী ছিল? বাগাভী জবাব দেন: হারাম এলাকা ছিল এক অনুর্বর উপত্যকা, সেখানে না ছিল ফসল, না দুধের পশু। কুরাইশ বাঁচত ব্যবসা আর সফরের উপর ভর করে। কুরতুবীর আনা একটি ব্যাখ্যাও একই কথা বলে: তারা হারামের বাসিন্দা, তাদের ফসলও নেই, পশুপালও নেই, শীতে-গ্রীষ্মে বাইরে থেকে খাবার আনতে হতো। মাআরিফুল কুরআনের বর্ণনায় মক্কা এক রুক্ষ শুকনো উপত্যকায়, যেখানে কিছু ফলে না, কোনো বাগানও নেই।"
          },
          {
            "en": "Ma'arif al-Qur'an sets beside this the prayer of Ibrahim (AS) in 2:126, that the town be made safe and its people provided with fruits, and 28:57, on the fruits of every thing being drawn to it. The article on 14:37 tells of the valley and that prayer. Al-Baghawi then ties the journeys to the House with two conditions. Had it not been for the two journeys, he says, they could not have stayed in Makkah; and had it not been for the safety of living beside the House, they could not have moved about at all.",
            "bn": "এর পাশে মাআরিফুল কুরআন রাখে ২:১২৬ আয়াতে ইবরাহীম (আঃ)-এর দোয়া, শহরটি যেন নিরাপদ হয় আর তার বাসিন্দারা যেন ফলের রিযিক পায়। সঙ্গে রাখে ২৮:৫৭, যেখানে সব কিছুর ফল এ শহরে টেনে আনার কথা আছে। সেই উপত্যকা আর সেই দোয়ার কথা বলা হয়েছে ১৪:৩৭ আয়াতের লেখায়। এরপর বাগাভী দুটি শর্তে সফরকে বাঁধেন কা'বা ঘরের সঙ্গে। তিনি বলেন, দুই সফর না থাকলে মক্কায় তাদের থাকাই হতো না। আর আল্লাহর ঘরের পাশে থাকার নিরাপত্তা না থাকলে তারা কোথাও চলাফেরাই করতে পারত না।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe, and Whoever Went Along",
          "bn": "নিরাপদ তারা, নিরাপদ সঙ্গীরাও"
        },
        "p": [
          {
            "en": "The journeys ended with a return, and Ibn Kathir dwells on it. They came back to their town safe from their travels, he says, because people held them in great regard as residents of Allah's sanctuary. Whoever knew them respected them; more than that, whoever came to them in friendship and travelled with them was safe because of them. That last clause widens the favour to people who did not live beside the House. For their life at home he cites 29:67, and its own article tells of the secure sanctuary and the people snatched away around it.",
            "bn": "সফর শেষ হতো ঘরে ফেরায়, আর ইবন কাসীর সেখানেই জোর দেন। তিনি বলেন, তারা সফর থেকে নিরাপদে নিজেদের শহরে ফিরত, কারণ আল্লাহর হারামের বাসিন্দা বলে মানুষের চোখে তাদের মর্যাদা ছিল বড়। যে তাদের চিনত, সে সম্মান করত। শুধু তা-ই নয়, যে বন্ধু হয়ে তাদের কাছে আসত আর তাদের সঙ্গে পথ চলত, সেও তাদের কারণে নিরাপদ থাকত। এই শেষ কথাটুকু নিয়ামতকে পৌঁছে দেয় এমন মানুষের কাছেও, যারা কা'বার পাশে থাকত না। শহরে তাদের অবস্থার জন্য তিনি আনেন ২৯:৬৭। নিরাপদ হারাম আর চারপাশে ছিনিয়ে নেওয়া মানুষের কথা সেই আয়াতের লেখায় আছে।"
          },
          {
            "en": "Others record what was said on the road. In al-Baghawi nobody troubled them with any harm, and the saying went: Quraysh are the residents of Allah's sanctuary and the keepers of His House. In the gloss al-Qurtubi passes on, they said it for themselves. When something confronted them on the way they would answer, we are the people of Allah's sanctuary, and people let them be. By either account the safety was not of their own making. It came from the House, and the next verse, 106:3, turns from the House to its Lord.",
            "bn": "পথে কী বলা হতো, অন্যরা তা লিখে রেখেছেন। বাগাভীর বর্ণনায় কেউ তাদের কোনো ক্ষতি করতে আসত না। কথাটা চালু ছিল: কুরাইশ আল্লাহর হারামের বাসিন্দা, তাঁর ঘরের দেখাশোনাকারী। কুরতুবীর আনা ব্যাখ্যায় কথাটা তারা নিজেরাই বলত। পথে কোনো বাধা এলে জবাব দিত, আমরা আল্লাহর হারামের লোক। মানুষ তখন তাদের ছেড়ে দিত। দুই বর্ণনার যেটিই ধরা হোক, নিরাপত্তাটা তাদের নিজেদের গড়া নয়। তা এসেছিল আল্লাহর ঘর থেকে। আর পরের আয়াত, ১০৬:৩, ঘর থেকে মুখ ফেরায় ঘরের রবের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Brothers and Their Pacts",
          "bn": "চার ভাই ও তাঁদের চুক্তি"
        },
        "p": [
          {
            "en": "Al-Qurtubi also reports, from al-Harawi and others, that the roads were opened by agreement. The people of the ilaf were four brothers, the sons of 'Abd Manaf: Hashim, 'Abd Shams, al-Muttalib and Nawfal. Hashim dealt with the king of Sham, taking from him a bond and a covenant that made him safe in his trade there. 'Abd Shams did so with Abyssinia, al-Muttalib with Yemen, Nawfal with Persia. The merchants of Quraysh went back and forth to these lands under the brothers' bond, and nobody stood in their way.",
            "bn": "কুরতুবী হারাভী ও অন্যদের থেকে আরও জানান, পথগুলো খুলেছিল চুক্তির মাধ্যমে। ঈলাফের লোক ছিলেন চারজন ভাই, আবদে মানাফের ছেলেরা: হাশিম, আবদে শামস, মুত্তালিব ও নাওফাল। হাশিম শামের রাজার কাছ থেকে নিয়েছিলেন একটি অঙ্গীকার ও চুক্তি, যাতে সেখানে তাঁর ব্যবসার পথ নিরাপদ থাকে। আবদে শামস একই কাজ করেন হাবশার সঙ্গে, মুত্তালিব ইয়েমেনের সঙ্গে, নাওফাল পারস্যের সঙ্গে। এই ভাইদের অঙ্গীকারের জোরে কুরাইশের ব্যবসায়ীরা সেসব দেশে আসা-যাওয়া করত, কেউ তাদের পথ আটকাত না।"
          },
          {
            "en": "In this account ilaf carries a sense the article on 106:1 did not reach: a guarantee of safe passage. The verb used of the brothers, al-Qurtubi explains, means to grant protection, and so they were called al-mujirin, the protectors. He adds from az-Zuhri that ilaf is like giving protection by way of escort, as when someone sees loaded pack animals safely through. The map is also wider here, four lands and not two. Al-Qurtubi relates it beside the winter and summer roads and does not say how the two pictures fit together.",
            "bn": "এ বর্ণনায় ঈলাফ শব্দটি এমন এক অর্থ পায়, ১০৬:১ আয়াতের লেখায় যা আসেনি: নিরাপদে পথ পার করে দেওয়ার নিশ্চয়তা। কুরতুবী বুঝিয়ে দেন, ভাইদের বেলায় ব্যবহৃত ক্রিয়াটির অর্থ আশ্রয় দেওয়া। তাই তাঁদের ডাকা হতো মুজীরীন, অর্থাৎ আশ্রয়দাতা। যুহরী থেকে তিনি যোগ করেন, ঈলাফ অনেকটা পাহারা দিয়ে আশ্রয় দেওয়ার মতো, যেমন কেউ মালবোঝাই পশুর দলকে নিরাপদে পার করে দেয়। এখানে মানচিত্রটাও বড়: দুটি নয়, চারটি দেশ। কুরতুবী শীত-গ্রীষ্মের পথের পাশেই এটি বর্ণনা করেন, তবে দুই ছবি কীভাবে মেলে তা বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Shared Between Rich and Poor",
          "bn": "লাভের ভাগ গরিবের ঘরেও"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes a longer report from the tafsir of Ibn Faris, whose chain goes back to Ibn 'Abbas; he gives it no grading. It begins as a report of hunger among Quraysh. 'Amr, the son of 'Abd Manaf, spoke to his people, and they said they would follow him. He slaughtered camels, rams and goats, broke bread into broth for them, and was named Hashim, the one who breaks. The article on 18:45 has another account of how he came by that name. Ma'arif al-Qur'an, also from Ibn 'Abbas, is briefer: the people of Makkah were very poor, and Hashim urged Quraysh to go out and trade.",
            "bn": "কুরতুবী ইবন ফারিসের তাফসীর থেকে একটি লম্বা বর্ণনা আনেন, যার সনদ পৌঁছায় ইবন আব্বাস (রাঃ) পর্যন্ত। তিনি এর কোনো মান উল্লেখ করেননি। বর্ণনাটির শুরু কুরাইশের ক্ষুধার কথা দিয়ে। আবদে মানাফের ছেলে আমর নিজের লোকদের সামনে কথা বললেন, আর তারা বলল, আমরা আপনার কথা মানব। তিনি উট, ভেড়া আর ছাগল জবাই করলেন, ঝোলে রুটি ভেঙে তাদের খাওয়ালেন। সেই থেকে তাঁর নাম হলো হাশিম, যিনি ভাঙেন। নামটি কীভাবে এল, তার আরেকটি বর্ণনা আছে ১৮:৪৫ আয়াতের লেখায়। মাআরিফুল কুরআনও ইবন আব্বাস (রাঃ) থেকে কথাটা আনে, আরও সংক্ষেপে: মক্কার মানুষ ছিল খুব গরিব, আর হাশিম কুরাইশকে বাইরে গিয়ে ব্যবসা করতে উৎসাহ দিলেন।"
          },
          {
            "en": "Then, the longer report says, he brought every clan together on two journeys, to Yemen in winter and to Sham in summer. Whatever the rich man gained he divided between himself and the poor man, until their poor were like their rich, and Islam came while they were living so. Ma'arif al-Qur'an too says that the profits were shared out among rich and poor. The longer report closes by reading 106:4 as Allah feeding them through what Hashim did. The surah itself names no man. It names the Lord of the House, and gives the feeding to Him.",
            "bn": "লম্বা বর্ণনাটি বলে, এরপর তিনি প্রতিটি গোষ্ঠীকে দুটি সফরে একজোট করলেন, শীতে ইয়েমেনে আর গ্রীষ্মে শামে। ধনী যা লাভ করত, তা নিজের আর গরিবের মধ্যে ভাগ করে নিত। শেষে তাদের গরিবেরাও ধনীদের মতো হয়ে গেল। ইসলাম যখন এল, তারা এভাবেই চলছিল। মাআরিফুল কুরআনও বলে, লাভ ভাগ করে দেওয়া হতো ধনী-গরিব সবার মধ্যে। লম্বা বর্ণনাটির শেষে ১০৬:৪ আয়াতকে পড়া হয় এভাবে: হাশিমের কাজের মাধ্যমে আল্লাহ তাদের খাইয়েছেন। সূরাটি নিজে কোনো মানুষের নাম নেয় না। নেয় এই ঘরের রবের পরিচয়, আর খাওয়ানোর কাজটা তাঁরই বলে জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Food Came to Them",
          "bn": "খাবার যখন নিজেই এল"
        },
        "p": [
          {
            "en": "Al-Baghawi ends with a turn in the story. Going back and forth to Yemen and Sham became hard on them. Then Tabala and Jurash, in the land of Yemen, grew fertile, and their people carried food towards Makkah, those of the coast by ship and those of the land on camels and donkeys. The first unloaded at Jeddah, the second at al-Muhassab. Sham grew fertile as well, and its people set their loads down at al-Abtah. Quraysh now collected their provisions from close by, and Allah spared them the burden of the two journeys.",
            "bn": "বাগাভী শেষ করেন গল্পের এক মোড় দিয়ে। ইয়েমেন আর শামে বারবার আসা-যাওয়া তাদের জন্য কষ্টের হয়ে উঠল। তখন ইয়েমেনের তাবালা ও জুরাশ এলাকা ফসলে ভরে গেল। সেখানকার লোকেরাই খাবার নিয়ে চলল মক্কার দিকে, উপকূলের লোকেরা জাহাজে, ডাঙার লোকেরা উট আর গাধার পিঠে। প্রথম দল মাল নামাত জেদ্দায়, দ্বিতীয় দল মুহাসসাবে। শামেও ফসল হলো ভালো, সেখানকার লোকেরা বোঝা নামাত আবতাহে। কুরাইশ এখন কাছ থেকেই রসদ তুলে আনত। দুই সফরের বোঝা থেকে আল্লাহ তাদের রেহাই দিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an tells it much the same way and calls it an additional favour: the people of Makkah went only to Jeddah, two stations away, for what they needed. The article on 9:28 has a similar report from a later moment. One word here does not sit easily with another. In al-Baghawi the travelling had grown hard; Mujahid, in al-Qurtubi, says that no journey of winter or summer was hard on them, a favour from Allah upon Quraysh. These are separate reports, and this article leaves them separate. Both count the ease as something given.",
            "bn": "মাআরিফুল কুরআনও প্রায় একই কথা বলে, আর একে বলে বাড়তি এক অনুগ্রহ: দরকারি জিনিসের জন্য মক্কার লোকদের যেতে হতো শুধু জেদ্দা পর্যন্ত, দুই মনজিল দূরে। পরের এক সময় নিয়ে এমনই একটি বর্ণনা আছে ৯:২৮ আয়াতের লেখায়। এখানে একটি কথা আরেকটির সঙ্গে সহজে মেলে না। বাগাভীর বর্ণনায় সফর কষ্টের হয়ে উঠেছিল। অথচ কুরতুবীর আনা মুজাহিদের কথায়, শীত বা গ্রীষ্মের কোনো সফরই তাদের কাছে কষ্টের ছিল না, আর তা ছিল কুরাইশের উপর আল্লাহর অনুগ্রহ। বর্ণনা দুটি আলাদা, এ লেখাও তাদের আলাদাই রাখে। তবে স্বস্তিটা যে পাওয়া জিনিস, দুটিই তা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Year in Two Halves",
          "bn": "দুই ভাগে একটি বছর"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws practical points from the verse. One concerns the calendar: Malik held that winter is half the year and summer the other half, while others counted four seasons. Al-Qurtubi finds Malik's view sounder, because Allah divided time here into two and made no third part. Another concerns how to live. Since a winter journey and a summer journey were counted to Quraysh as a favour, a person may move between two places, each pleasanter in its season, and may use what cools in the heat and what warms in the cold.",
            "bn": "কুরতুবী আয়াতটি থেকে কিছু কাজের কথা বের করেন। একটি বছরের হিসাব নিয়ে। ইমাম মালিকের মতে শীত বছরের অর্ধেক, গ্রীষ্ম বাকি অর্ধেক। অন্যরা গুনেছেন চারটি ঋতু। কুরতুবীর কাছে ইমাম মালিকের মতটিই বেশি সঠিক, কারণ আল্লাহ এখানে সময়কে দুই ভাগ করেছেন, তৃতীয় কোনো ভাগ রাখেননি। আরেকটি কথা জীবনযাপন নিয়ে। শীতের এক সফর আর গ্রীষ্মের এক সফর যখন কুরাইশের জন্য নিয়ামত বলে গোনা হলো, তখন মানুষ দুই জায়গায় ভাগ করে থাকতে পারে, যে ঋতুতে যেটি বেশি আরামের। গরমে ঠান্ডা রাখে আর শীতে গরম রাখে, এমন জিনিসও ব্যবহার করতে পারে।"
          },
          {
            "en": "None of the commentaries read here attaches a sound hadith to this verse. Al-Qurtubi mentions a report from Asma' (RA) on how its first word was recited, without a grading, and the article on 106:1 set it aside. The verse speaks of Quraysh, a people of that time, and of what they were given. It praises no one and blames no one by descent, and it licenses nothing for or against any living person or community. What it leaves with a reader is an ordinary year, out in one season and out in the other, counted as a gift.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না। আয়াতের প্রথম শব্দটি কীভাবে পড়া হয়েছিল, সে বিষয়ে কুরতুবী আসমা (রাঃ)-এর একটি বর্ণনার কথা বলেন, কোনো মান উল্লেখ না করে। ১০৬:১ আয়াতের লেখাতেও সেটি সরিয়ে রাখা হয়েছে। আয়াতটি সে যুগের একটি জাতি কুরাইশের কথা বলে, আর তারা কী পেয়েছিল তা বলে। বংশের কারণে এটি কারও প্রশংসাও করে না, নিন্দাও করে না। জীবিত কোনো মানুষ বা সম্প্রদায়ের পক্ষে বা বিপক্ষে কোনো কিছুর অনুমতিও দেয় না। পাঠকের হাতে এটি রেখে যায় সাদামাটা একটা বছর, এক ঋতুতে এক পথে, আরেক ঋতুতে আরেক পথে, আর সেই বছরটাই দান বলে গোনা।"
          }
        ]
      }
    ]
  },
  "106:3": {
    "sections": [
      {
        "h": {
          "en": "From Favour to Command",
          "bn": "নিয়ামত থেকে আদেশে"
        },
        "p": [
          {
            "en": "Fa-l-ya'budu rabba hadha al-bayt: so let them worship the Lord of this House. The Arabic has four words. Fa-l-ya'budu joins the particle fa, so, to a command spoken about them rather than to them, let them worship; rabba, the Lord; hadha, this; al-bayt, the House. The verse is the third of the surah's four. Before it, 106:1 and 106:2 speak of the ilaf of Quraysh, their accustomed journeys of winter and summer. After it, 106:4 names the Lord of the House as He who fed them against hunger and secured them against fear.",
            "bn": "ফালইয়া'বুদূ রাব্বা হাযাল বাইত: সুতরাং তারা যেন এই ঘরের রবের ইবাদত করে। আরবিতে শব্দ মোট চারটি। ফালইয়া'বুদূ শব্দের শুরুতে ফা অক্ষর, মানে সুতরাং। তার সঙ্গে জুড়ে আছে আদেশ: তারা যেন ইবাদত করে। আদেশটি তাদের সরাসরি বলা নয়, তাদের সম্পর্কে বলা। রাব্বা মানে রবকে, হাযা মানে এই, আল-বাইত মানে ঘর। সূরার চারটি আয়াতের মধ্যে এটি তৃতীয়। এর আগে ১০৬:১ ও ১০৬:২ আয়াতে আছে কুরাইশের ঈলাফের কথা, শীত ও গ্রীষ্মের যে সফরে তারা অভ্যস্ত ছিল। পরে ১০৬:৪ আয়াত ঘরের রবের পরিচয় দেয়: তিনিই ক্ষুধায় তাদের আহার দিয়েছেন, ভয় থেকে নিরাপদ রেখেছেন।"
          },
          {
            "en": "This article stays with the third verse. Ilaf and the journeys belong to 106:1 and 106:2, the feeding and the safety to 106:4; they appear here only where a commentator on this verse reaches back or forward to them. The commentary on this verse gathers around three things: the small fa at its start, the name Lord of this House, and what the command actually asks.",
            "bn": "এ লেখা তৃতীয় আয়াতটিকে ঘিরেই। ঈলাফ আর সফরের কথা ১০৬:১ ও ১০৬:২ আয়াতের, আহার আর নিরাপত্তার কথা ১০৬:৪ আয়াতের। এ আয়াতের কোনো তাফসীরকার যেখানে পেছনে বা সামনে হাত বাড়িয়েছেন, শুধু সেখানেই সেগুলো এখানে আসবে। এ আয়াতের তাফসীর ঘুরেছে মূলত তিনটি বিষয় ঘিরে: শুরুর ছোট্ট ফা অক্ষর, এই ঘরের রব নামটি, আর আদেশটি আসলে কী চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "If Nothing Else, This",
          "bn": "আর কিছুর জন্য না হলেও"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains why the fa is there at all. It entered, he says, because the speech carries the sense of a condition, and he paraphrases it: if nothing else, then let them worship Him for their ilaf. Allah's favours upon them cannot be counted; so if they will not worship Him for the rest of His favours, let them worship Him for the sake of this particular favour, which is plain to see. On his reading the so sets a floor beneath them: at the very least, this.",
            "bn": "ফা অক্ষরটি এখানে কেন এল, কুরতুবী তা ব্যাখ্যা করেন। তাঁর মতে কথার ভেতরে শর্তের ভাব আছে, সে কারণেই ফা এসেছে। তিনি অর্থটা এভাবে খুলে বলেন: আর কিছুর জন্য না হলেও অন্তত তাদের ঈলাফের জন্য তারা তাঁর ইবাদত করুক। তাদের উপর আল্লাহর নিয়ামত গুনে শেষ করা যায় না। বাকি সব নিয়ামতের জন্য যদি তারা তাঁর ইবাদত না-ও করে, তবে এই বিশেষ নিয়ামতটির খাতিরে করুক, যা চোখের সামনেই স্পষ্ট। তাঁর ব্যাখ্যায় এই সুতরাং শব্দটি তাদের জন্য একটা ন্যূনতম সীমা বেঁধে দেয়: অন্তত এটুকু।"
          },
          {
            "en": "The others read the fa as thanks following a favour. Ibn Kathir opens the verse with a turn: then He guided them to gratitude for this immense favour. As-Sa'di states the favour first, in his own words: Allah destroyed whoever intended them harm, and made the sanctuary and its people great in the hearts of the Arabs, so that they respected them and did not obstruct them on any journey they wished to make. For this, he says, Allah commanded them to give thanks. The Muyassar begins its gloss with the same verb: so let them give thanks, and let them worship.",
            "bn": "অন্যরা ফা-কে পড়েন নিয়ামতের পরে শুকরিয়ার দাবি হিসেবে। ইবন কাসীর আয়াতটি শুরু করেন এক মোড় দিয়ে: তারপর আল্লাহ এই মহান নিয়ামতের শুকরিয়ার দিকে তাদের পথ দেখালেন। সা'দী আগে নিজের ভাষায় নিয়ামতটির বর্ণনা দেন। যারা তাদের ক্ষতি করতে চেয়েছিল, আল্লাহ তাদের ধ্বংস করেছেন। আরবদের অন্তরে হারাম আর তার বাসিন্দাদের মর্যাদা বাড়িয়ে দিয়েছেন। ফলে আরবরা তাদের সম্মান করত, তারা যে সফরেই যেতে চাইত, কেউ পথ আটকাত না। এ কারণেই, সা'দী বলেন, আল্লাহ তাদের শুকরিয়ার আদেশ দিলেন। মুয়াসসারের ব্যাখ্যাও শুরু হয় সেই ক্রিয়া দিয়ে: সুতরাং তারা শুকরিয়া আদায় করুক, আর ইবাদত করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Opening Lam Hangs On",
          "bn": "শুরুর লাম কিসের সঙ্গে বাঁধা"
        },
        "p": [
          {
            "en": "The fa cannot be read apart from the lam that opens the surah, li-ilafi, for the ilaf, and the commentators on 106:1 disagree over what that lam hangs on. Al-Qurtubi, there, reports a view that it is attached to this verse: let these people worship the Lord of this House for their ilaf of the winter and summer journey. He adds al-Khalil's paraphrase, as if Allah had said: Allah made Quraysh accustomed, so let them worship the Lord of this House.",
            "bn": "ফা-কে বুঝতে হলে সূরার শুরুর লামকেও সঙ্গে নিতে হয়: লি-ঈলাফি, অর্থাৎ ঈলাফের জন্য। এই লাম কিসের সঙ্গে বাঁধা, তা নিয়ে ১০৬:১ আয়াতের তাফসীরকারদের মধ্যে মতভেদ আছে। কুরতুবী সেখানে একটি মত উল্লেখ করেন: লামটি এই আয়াতের সঙ্গে যুক্ত। অর্থ দাঁড়ায়, শীত ও গ্রীষ্মের সফরে তাদের ঈলাফের জন্য এরা যেন এই ঘরের রবের ইবাদত করে। সঙ্গে খলীলের ব্যাখ্যাও দেন, যেন আল্লাহ বলছেন: আল্লাহ কুরাইশকে অভ্যস্ত করেছেন, সুতরাং তারা এই ঘরের রবের ইবাদত করুক।"
          },
          {
            "en": "Al-Qurtubi meets the obvious objection. What comes after a fa does not usually govern what comes before it; here, he says, it does, because this fa is extra and not a conjunction, as in zaydan fa-drib, strike Zayd. He then lists two further views without settling between them: that the lam is a lam of wonder, which he gives from al-Kisa'i and al-Akhfash, and that it carries the sense of ila, towards.",
            "bn": "এখানে স্বাভাবিকভাবেই যে আপত্তি ওঠে, কুরতুবী তার জবাব দেন। ফা-এর পরের অংশ সাধারণত তার আগের অংশের উপর কাজ করে না। এখানে করে, তিনি বলেন, কারণ এই ফা অতিরিক্ত, সংযোজক নয়। যেমন আরবরা বলে, যায়দান ফাদরিব, যায়দকে মারো। এরপর তিনি আরও দুটি মত উল্লেখ করেন, কোনোটিকে চূড়ান্ত না করে। এক মতে এটি বিস্ময়ের লাম। এ মতটি তিনি কিসাঈ ও আখফাশ থেকে আনেন। অন্য মতে লামটি ইলা, অর্থাৎ দিকে, অর্থে এসেছে।"
          },
          {
            "en": "At-Tabari, on 106:1, sets out the same disagreement and takes a side. He reports a Basran grammarian who attached the lam to the last verse of the preceding surah, and a Kufan grammarian who read it as Allah bidding His Prophet ﷺ to wonder at His favours on Quraysh, then saying, with this verse as the evidence: let them not be distracted by that from faith and from following you. At-Tabari's own preference is the lam of wonder: wonder at the ilaf of Quraysh, and at their leaving the worship of the Lord of this House; so let them worship the Lord of this House.",
            "bn": "তাবারী ১০৬:১ আয়াতের আলোচনায় একই মতভেদ তুলে ধরেন এবং একটি পক্ষ নেন। তিনি বসরার এক ব্যাকরণবিদের কথা আনেন, যিনি লামটিকে আগের সূরার শেষ আয়াতের সঙ্গে জুড়েছেন। কুফার এক ব্যাকরণবিদের কথাও আনেন। তাঁর পাঠে আল্লাহ নবী ﷺ-কে কুরাইশের উপর তাঁর নিয়ামত দেখে বিস্মিত হতে বলছেন, তারপর বলছেন: তারা যেন এসবে ব্যস্ত হয়ে ঈমান আর আপনার অনুসরণ ভুলে না যায়। প্রমাণ হিসেবে তিনি এই আয়াতটিই দেখান। তাবারীর নিজের পছন্দ বিস্ময়ের লাম: কুরাইশের ঈলাফ দেখে বিস্মিত হও, আর দেখো, এই ঘরের রবের ইবাদত তারা ছেড়ে দিয়েছে। সুতরাং তারা এই ঘরের রবের ইবাদত করুক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Elephant Before the Journeys",
          "bn": "সফরের আগে হাতির ঘটনা"
        },
        "p": [
          {
            "en": "Ibn Kathir's abridged English opens this surah by noting that the Companions wrote the basmala on the line between it and the surah before it, even though it is directly related to that surah, as Muhammad ibn Ishaq and Abd ar-Rahman ibn Zayd ibn Aslam both clarified. Their sense, as he gives it: We prevented the Elephant from entering Makkah and destroyed its people in order to gather the Quraysh, to unite them and bring them together safely in their city. Read that way, the favour this verse answers begins with the Elephant at 105:1.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এ সূরার শুরুতে জানায়, সাহাবিরা এ সূরা আর আগের সূরার মাঝখানের লাইনে বিসমিল্লাহ লিখেছিলেন, যদিও দুটির মধ্যে সরাসরি যোগ আছে। মুহাম্মাদ ইবন ইসহাক ও আবদুর রহমান ইবন যায়দ ইবন আসলাম দুজনেই সে যোগের কথা স্পষ্ট করেছেন। তাঁর বর্ণনায় তাঁদের অর্থটা এই: আমি হাতিকে মক্কায় ঢুকতে দিইনি, তার লোকজনকে ধ্বংস করেছি, যাতে কুরাইশকে একত্র রাখি, নিজেদের শহরে নিরাপদে মিলিয়ে রাখি। এভাবে পড়লে এ আয়াত যে নিয়ামতের জবাব, তার শুরু ১০৫:১ আয়াতের হাতির ঘটনায়।"
          },
          {
            "en": "Al-Qurtubi, on 106:1, reports the connected reading with names. Al-Farra' held that this surah is joined to the previous: Allah reminded the people of Makkah of His great favour, then said for the ilaf of Quraysh, meaning, We did that as a favour from Us to Quraysh. Ubayy ibn Ka'b counted the two surahs as a single surah, with no separation in his copy. Amr ibn Maymun al-Awdi reported praying maghrib behind Umar ibn al-Khattab, who recited both in the second rak'a.",
            "bn": "১০৬:১ আয়াতের আলোচনায় কুরতুবী দুই সূরাকে জুড়ে পড়ার মতটি আনেন, কারা এ মত দিয়েছেন তাঁদের নামসহ। ফাররার মতে এ সূরা আগের সূরার সঙ্গে জোড়া। আল্লাহ মক্কাবাসীকে তাঁর বড় নিয়ামতের কথা মনে করিয়ে দিয়ে বললেন, কুরাইশের ঈলাফের জন্য, অর্থাৎ কুরাইশের প্রতি অনুগ্রহ করেই আমি তা করেছি। উবাই ইবন কা'ব (রাঃ) দুটি সূরাকে একটিই গণ্য করতেন, তাঁর মুসহাফে দুটির মাঝে কোনো বিভাজন ছিল না। আমর ইবন মাইমূন আল-আওদী জানান, তিনি উমর ইবনুল খাত্তাব (রাঃ)-এর পেছনে মাগরিবের নামাজ পড়েছিলেন, আর দ্বিতীয় রাকাতে উমর (রাঃ) দুটিই পড়েছিলেন।"
          },
          {
            "en": "Against this stands the reading of separation. Al-Qurtubi gives it too: the basmala between the surahs marks where a surah ends and the next begins. At-Tabari presses it hardest. If li-ilafi completed 105:5, he argues, the earlier surah would not be complete without it, and the consensus of all Muslims that the two are complete surahs, each separate from the other, shows that view to be unsound. Both sides still tie this verse's command to a favour. Where they part is over the place in the text at which that favour is first stated.",
            "bn": "এর বিপরীতে আছে দুই সূরাকে আলাদা ধরার মত। কুরতুবী সেটিও উল্লেখ করেন: দুই সূরার মাঝে বিসমিল্লাহ বলে দেয়, এক সূরা এখানে শেষ, পরেরটি শুরু। তাবারী এ মতের পক্ষে সবচেয়ে জোরালো। তাঁর যুক্তি, লি-ঈলাফি যদি ১০৫:৫ আয়াতের বাক্য পূর্ণ করত, তবে আগের সূরাটি এ ছাড়া পূর্ণ হতো না। অথচ সব মুসলমান একমত যে দুটি আলাদা ও পূর্ণাঙ্গ সূরা। এই ঐকমত্যই দেখিয়ে দেয়, ওই মত টেকে না। তবু দুই পক্ষই এ আয়াতের আদেশকে কোনো নিয়ামতের সঙ্গে বাঁধে। তাদের মতভেদ শুধু এখানে: নিয়ামতটির কথা পাঠের কোন জায়গায় প্রথম এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A House Pointed To",
          "bn": "যে ঘরের দিকে ইশারা"
        },
        "p": [
          {
            "en": "Rabba hadha al-bayt: the Lord of this House. On which house is meant, the texts read for this verse do not differ. At-Tabari says that by the House is meant the Ka'ba, and gives the same gloss from Ibn Abbas through Sa'id ibn Jubayr: the Ka'ba. Al-Baghawi's whole comment on the verse is a short sentence that ends with the Ka'ba. Al-Qurtubi says simply that the House is the Ka'ba, and the Muyassar names it the same way, as a gloss set between dashes inside its paraphrase.",
            "bn": "রাব্বা হাযাল বাইত: এই ঘরের রব। কোন ঘরের কথা, তা নিয়ে এ আয়াতের জন্য পড়া তাফসীরগুলোতে কোনো ভিন্নমত নেই। তাবারী বলেন, ঘর মানে কাবা। ইবন আব্বাস (রাঃ) থেকে সাঈদ ইবন জুবাইরের সূত্রে একই ব্যাখ্যা আনেন: কাবা। আয়াতটি নিয়ে বাগাভীর পুরো মন্তব্য একটিমাত্র ছোট বাক্য, আর সে বাক্য শেষ হয় কাবা শব্দে। কুরতুবী সোজা বলেন, ঘর হলো কাবা। মুয়াসসারও ব্যাখ্যার ভেতরে বন্ধনীর মতো করে একই নাম বসিয়ে দেয়।"
          },
          {
            "en": "Hadha, this, is a pointing word, and at-Tabari records a report in which the pointing is literal. With his chain from Ya'qub ibn Ibrahim through Hushaym and Mughira to Ibrahim, he relates that Umar ibn al-Khattab prayed maghrib in Makkah and recited li-ilafi Quraysh, and when he reached so let them worship the Lord of this House, he pointed with his hand to the House. At-Tabari gives it as a report about Umar's recitation, and attaches no grading to it. It is not a hadith of the Prophet ﷺ.",
            "bn": "হাযা, অর্থাৎ এই, ইশারার শব্দ। তাবারী এমন এক বর্ণনা উল্লেখ করেন, যেখানে ইশারাটা হাত দিয়েই করা। ইয়াকুব ইবন ইবরাহীম থেকে হুশাইম ও মুগীরা হয়ে ইবরাহীম পর্যন্ত নিজের সনদে তিনি বর্ণনা করেন: উমর ইবনুল খাত্তাব (রাঃ) মক্কায় মাগরিবের নামাজে লি-ঈলাফি কুরাইশ পড়লেন। যখন সুতরাং তারা এই ঘরের রবের ইবাদত করুক পর্যন্ত পৌঁছালেন, হাত দিয়ে ঘরের দিকে ইশারা করলেন। তাবারী একে উমর (রাঃ)-এর তিলাওয়াত সম্পর্কে একটি বর্ণনা হিসেবেই এনেছেন, কোনো মান নির্ণয় করেননি। এটি নবী ﷺ-এর হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Named as Lord of the House",
          "bn": "ঘরের নামে রবের পরিচয়"
        },
        "p": [
          {
            "en": "Why does Allah make Himself known to them here as Lord of this House, rather than by another of His names? Al-Qurtubi gives two aspects. The first: they had idols, so He distinguishes Himself from them. The second: through the House they were honoured above the rest of the Arabs, so He mentioned it to them as a reminder of His favour. The first draws a line between the Lord and their idols; the second recalls where their standing came from.",
            "bn": "আল্লাহ এখানে নিজের পরিচয় দিলেন এই ঘরের রব বলে, অন্য কোনো নামে নয়। কেন? কুরতুবী দুটি দিক দেখান। প্রথমত, তাদের মূর্তি ছিল, তাই আল্লাহ সেগুলো থেকে নিজেকে আলাদা করে চেনালেন। দ্বিতীয়ত, এই ঘরের কারণেই বাকি আরবদের উপর তারা মর্যাদা পেয়েছিল, তাই নিজের নিয়ামত মনে করিয়ে দিতে আল্লাহ ঘরের কথা তুললেন। প্রথম ব্যাখ্যা রব আর তাদের মূর্তির মাঝে রেখা টেনে দেয়। দ্বিতীয়টি মনে করিয়ে দেয়, তাদের মর্যাদা এসেছিল কোথা থেকে।"
          },
          {
            "en": "The Muyassar and Ma'arif al-Qur'an lean towards the second aspect. The Muyassar calls the House the Ka'ba in which they took pride, and through which they gained honour and elevation. Ma'arif al-Qur'an says that out of many attributes of Allah, the Lord of this House is singled out, because it was this House that became the source and fountain of all blessings for them. On both readings the name does the work of an argument: the Lord who gave them the House is the Lord they owe.",
            "bn": "মুয়াসসার আর মাআরিফুল কুরআন দ্বিতীয় ব্যাখ্যার দিকে ঝোঁকে। মুয়াসসার বলে, এ সেই কাবা, যা নিয়ে তারা গর্ব করত, যার কারণে তারা সম্মান আর উচ্চ মর্যাদা পেয়েছিল। মাআরিফুল কুরআন বলে, আল্লাহর বহু গুণের মধ্যে এখানে বিশেষ করে এই ঘরের রব পরিচয়টি এসেছে, কারণ এই ঘরই ছিল তাদের সব নিয়ামতের উৎস ও ঝরনাধারা। দুই ব্যাখ্যাতেই নামটি নিজেই এক যুক্তি হয়ে দাঁড়ায়। যে রব তাদের এই ঘর দিয়েছেন, ইবাদত পাওনা তাঁরই।"
          },
          {
            "en": "Ibn Kathir joins the name to what the House gave them: let them single Him out in worship, as He made for them a safe sanctuary and a sacred House. He then cites 27:91: I have been commanded only to worship the Lord of this city, Who has sanctified it and to Whom belongs everything. The two phrases share a shape: Lord, then this, then a place. In his abridged English, on their life in the city, he also cites 29:67: We have made it a secure sanctuary, while men are being snatched away from all around them.",
            "bn": "ইবন কাসীর নামটিকে জুড়ে দেন ঘর থেকে তারা যা পেয়েছে, তার সঙ্গে। তারা যেন ইবাদতে তাঁকেই একক করে, যেমন তিনি তাদের জন্য নিরাপদ হারাম আর সম্মানিত ঘর বানিয়েছেন। তারপর তিনি ২৭:৯১ আয়াত উদ্ধৃত করেন: আমাকে তো শুধু এই নগরীর রবের ইবাদত করার আদেশ দেওয়া হয়েছে, যিনি একে সম্মানিত করেছেন, আর সব কিছু তাঁরই। দুই বাক্যের গড়ন একই: রব, তারপর এই, তারপর একটি জায়গা। সংক্ষিপ্ত ইংরেজি তাফসীরে শহরে তাদের নিরাপদ বসবাসের প্রসঙ্গে তিনি ২৯:৬৭ আয়াতও আনেন: আমি একে নিরাপদ হারাম বানিয়েছি, অথচ তাদের চারপাশ থেকে মানুষকে ছিনিয়ে নেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Alone, at Home, by Habit",
          "bn": "একমাত্র তাঁরই, ঘরে থেকে, অভ্যাসে"
        },
        "p": [
          {
            "en": "Most of the commentators read the command as worship offered to Him alone. Ibn Kathir: let them single Him out in worship. As-Sa'di: let them affirm His oneness and make their worship sincerely His. The Muyassar joins both: let them single Him out and make worship purely His. Al-Qurtubi says Allah commanded them to worship Him and affirm His oneness, for the sake of their ilaf of the two journeys. Ibn Kathir's abridged English, closing the surah, states the other side of it: they should not worship any idol, rival or statue besides Him.",
            "bn": "বেশির ভাগ তাফসীরকারের মতে আদেশটি হলো একমাত্র তাঁরই ইবাদত করা। ইবন কাসীর বলেন: তারা যেন ইবাদতে তাঁকেই একক করে। সা'দী বলেন: তারা যেন তাঁর তাওহিদ মেনে নেয়, ইবাদত খাঁটিভাবে তাঁর জন্যই করে। মুয়াসসার দুটোকে একসঙ্গে আনে: তাঁকেই একক করুক, ইবাদত তাঁর জন্যই খাঁটি করুক। কুরতুবী বলেন, দুই সফরে তাদের ঈলাফের খাতিরে আল্লাহ তাদের তাঁর ইবাদত আর তাওহিদের আদেশ দিয়েছেন। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর সূরার শেষে উল্টো দিকটাও বলে দেয়: তাঁকে ছাড়া তারা কোনো মূর্তি, শরিক বা প্রতিমার পূজা করবে না।"
          },
          {
            "en": "At-Tabari's own gloss puts a place into the command. He paraphrases: let them remain in their place and their homeland of Makkah, and let them worship the Lord of this House. Al-Qurtubi reports the same sense from Ikrimah: Quraysh had grown accustomed to a journey to Busra and a journey to Yemen, so it was said to them, let them worship the Lord of this House, meaning, let them stay in Makkah. On this reading the command turns them from the road back to the House.",
            "bn": "তাবারীর নিজের ব্যাখ্যায় আদেশের ভেতরে একটি জায়গাও আছে। তাঁর ভাষায়: তারা যেন নিজেদের জায়গায়, নিজেদের ভূমি মক্কায় থেকে যায়, আর এই ঘরের রবের ইবাদত করে। কুরতুবী ইকরিমা থেকে একই অর্থ আনেন। কুরাইশ বুসরার দিকে এক সফরে আর ইয়েমেনের দিকে আরেক সফরে অভ্যস্ত হয়ে পড়েছিল। তখন তাদের বলা হলো, তারা এই ঘরের রবের ইবাদত করুক, অর্থাৎ মক্কায় থেকে যাক। এ পাঠে আদেশটি তাদের পথ থেকে ঘরের দিকে ফিরিয়ে আনে।"
          },
          {
            "en": "A further reading carries the word ilaf itself into the command. At-Tabari introduces it as the view of some, and gives it from Ibn Abbas through Ikrimah: they were commanded to become accustomed to the worship of the Lord of this House, as they were accustomed to the journey of winter and summer. Al-Qurtubi reports the same, introduced with it was said. Here worship is to become what the journeys already were, a settled habit. The texts set these three readings side by side, and this article does not choose between them.",
            "bn": "আরেকটি পাঠ ঈলাফ শব্দটিকেই আদেশের ভেতরে নিয়ে আসে। তাবারী একে কারও কারও মত হিসেবে উল্লেখ করেন এবং ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: শীত ও গ্রীষ্মের সফরে যেমন তারা অভ্যস্ত ছিল, তেমনি এই ঘরের রবের ইবাদতে অভ্যস্ত হতে তাদের আদেশ দেওয়া হয়েছে। কুরতুবীও একই কথা আনেন, বলা হয়েছে কথাটি দিয়ে শুরু করে। এ পাঠে সফর যেমন তাদের পাকা অভ্যাস হয়ে গিয়েছিল, ইবাদতকেও তেমনি পাকা অভ্যাস হয়ে উঠতে হবে। তাফসীরগুলো এই তিনটি পাঠ পাশাপাশি রেখেছে, আর এ লেখা তাদের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety Given, Safety Withdrawn",
          "bn": "নিরাপত্তা দেওয়া, ফিরিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir's abridged English draws a consequence from the command. Whoever accepts it, Allah will give him safety in both this life and the Hereafter; whoever disobeys Him, He will remove both from him. He cites 16:112 and 16:113: a township that dwelt secure and well-content, its provision coming to it in abundance from every place, which denied the favours of Allah and was made to taste hunger and fear; a Messenger had come to them from among themselves, and they denied him. He leaves the township unnamed, and so does this article.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর আদেশটি থেকে একটি পরিণতির কথা টানে। যে এ আদেশ মেনে নেয়, আল্লাহ তাকে দুনিয়া ও আখিরাত দুই জায়গাতেই নিরাপত্তা দেবেন। আর যে তাঁর নাফরমানি করে, দুটোই তার কাছ থেকে তুলে নেবেন। তিনি ১৬:১১২ ও ১৬:১১৩ আয়াত উদ্ধৃত করেন। এক জনপদ নিরাপদে, নিশ্চিন্তে ছিল, চারদিক থেকে প্রচুর রিজিক আসত। তারপর তারা আল্লাহর নিয়ামতের নাশোকরি করল, আর আল্লাহ তাদের ক্ষুধা ও ভয়ের স্বাদ চাখালেন। তাদের মধ্য থেকেই এক রাসূল তাদের কাছে এসেছিলেন, তারা তাঁকে মিথ্যাবাদী বলেছিল। জনপদটির নাম তিনি বলেননি, এ লেখাও বলছে না।"
          },
          {
            "en": "This verse addresses Quraysh, a people named in the text, and the verses Ibn Kathir cites speak only of what they name. They license nothing against any living person or community, and they hand no one a verdict to pass on a tribe, a city or a people today. The texts read for this verse attach no Prophetic hadith to it and give no occasion of revelation for it. The only report on the verse itself is the account of Umar pointing to the House, which at-Tabari gives without a grading.",
            "bn": "এ আয়াত কুরাইশকে সম্বোধন করে, যাদের নাম কুরআনেই এসেছে। ইবন কাসীরের উদ্ধৃত আয়াতগুলোও শুধু সেটুকুই বলে, যা সেগুলোতে বলা আছে। এগুলো কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আজকের কোনো গোত্র, শহর বা জাতির উপর রায় দেওয়ার অধিকারও কাউকে দেয় না। এ আয়াতের জন্য পড়া তাফসীরগুলোতে নবী ﷺ-এর কোনো হাদিস এর সঙ্গে যুক্ত নেই, নাজিলের কোনো প্রেক্ষাপটও নেই। আয়াতটি নিয়ে একমাত্র বর্ণনা হলো উমর (রাঃ)-এর ঘরের দিকে ইশারার ঘটনা, যা তাবারী কোনো মান উল্লেখ না করেই এনেছেন।"
          }
        ]
      }
    ]
  },
  "106:4": {
    "sections": [
      {
        "h": {
          "en": "Bread and a Quiet Night",
          "bn": "রুটি আর নিশ্চিন্ত রাত"
        },
        "p": [
          {
            "en": "Alladhi at'amahum min ju'in wa-amanahum min khawf: who fed them after hunger and made them safe after fear. Seven Arabic words end the surah, and they do not begin a new sentence. Alladhi, who, leans back on the Lord of this House in 106:3. Ibn Kathir reads the two verses as one description: He is the Lord of the House, and He is the One who fed them and made them safe. The command to worship was given there. Here the listener hears who is to be worshipped, told through what He has already done.",
            "bn": "আল্লাযী আত'আমাহুম মিন জূ'ইন ওয়া আমানাহুম মিন খাওফ: যিনি ক্ষুধার পর তাদের খাইয়েছেন, আর ভয়ের পর তাদের নিরাপদ করেছেন। সাতটি আরবি শব্দে সূরাটি শেষ হয়, তবে এখানে নতুন কোনো বাক্য শুরু হয় না। 'আল্লাযী', অর্থাৎ যিনি, ফিরে তাকায় ১০৬:৩ আয়াতের 'এই ঘরের রব' কথাটির দিকে। ইবন কাসীর দুই আয়াতকে একই পরিচয় হিসেবে পড়েন: তিনিই ঘরের রব, আর তিনিই তাদের খাইয়েছেন ও নিরাপদ করেছেন। ইবাদতের আদেশ আগের আয়াতেই এসেছে। কার ইবাদত, এখানে তা চেনানো হচ্ছে তাঁর করা কাজ দিয়ে।"
          },
          {
            "en": "The two halves are built alike. Each has something He did, the people He did it for, and the trouble they had known: fed them, hunger; made them safe, fear. Neither half says how. The ilaf and the roads are told in the reflections on 106:1 and 106:2, the House and the command in the one on 106:3. What is left for this verse is what the commentators asked of it. Which hunger was this, which fear, and by what means did food and safety come?",
            "bn": "আয়াতের দুই অংশের গড়ন একই রকম। দুটিতেই আছে তিনি কী করলেন, কাদের জন্য করলেন, আর তারা কোন কষ্ট চিনত। খাওয়ালেন, সামনে ছিল ক্ষুধা। নিরাপদ করলেন, সামনে ছিল ভয়। কীভাবে, তা কোনো অংশই বলে না। ঈলাফ আর সফরের পথের কথা আছে ১০৬:১ ও ১০৬:২ আয়াতের লেখায়, ঘর আর আদেশের কথা ১০৬:৩ আয়াতের লেখায়। এ আয়াতের জন্য থাকে তাফসীরকারদের প্রশ্নগুলো। এ কোন ক্ষুধা, কোন ভয়? খাবার আর নিরাপত্তা এলই বা কোন পথে?"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Word for After",
          "bn": "ছোট্ট শব্দে 'পরে'"
        },
        "p": [
          {
            "en": "The word between each gift and each trouble is min. Al-Qurtubi opens it with a short phrase: min ju', that is, after hunger. Al-Baghawi says the same and adds the means, by the carrying of provisions to Makkah. Ma'arif al-Qur'an, in its English, puts against: food against hunger, security against fear. The first wording remembers a time when they had gone hungry. The second sets the food in front of the hunger, as something that holds it off. Both keep the trouble in view beside the gift.",
            "bn": "প্রতিটি দান আর প্রতিটি কষ্টের মাঝখানে বসে আছে 'মিন'। কুরতুবী অল্প কথায় এর অর্থ খোলেন: মিন জূ', অর্থাৎ ক্ষুধার পরে। বাগাভীও তা-ই বলেন, সঙ্গে জানান কীভাবে: মক্কায় রসদ বয়ে আনার মাধ্যমে। মাআরিফুল কুরআনের ইংরেজিতে কথাটা দাঁড়ায় ক্ষুধার বিপরীতে খাবার, ভয়ের বিপরীতে নিরাপত্তা। প্রথম অর্থে মনে পড়ে সেই দিনের কথা, যখন তারা না খেয়ে থেকেছে। দ্বিতীয় অর্থে খাবার দাঁড়ায় ক্ষুধার সামনে, তাকে ঠেকিয়ে রাখে। দুই অর্থেই দানের পাশে কষ্টটা চোখে থাকে।"
          },
          {
            "en": "The Muyassar measures the trouble: He fed them from a severe hunger, it says, and made them safe from a great terror and fear. The verse itself says only hunger and fear, and leaves their size unstated. On the Muyassar's reading this was no second helping for people already full. Al-Baghawi passes on, through 'Ata' from Ibn 'Abbas (RA), that they had been in hardship and famine until Hashim brought them together on the two journeys. That story, and how the gains were shared out, is in the reflection on 106:2.",
            "bn": "মুয়াসসার কষ্টের মাপটাও বলে দেয়: তিনি তাদের খাইয়েছেন কঠিন ক্ষুধা থেকে, আর নিরাপদ করেছেন বিরাট আতঙ্ক ও ভয় থেকে। আয়াতে আছে শুধু ক্ষুধা আর ভয়, কত বড় তা বলা নেই। মুয়াসসারের অর্থে এ কোনো ভরা পেটের উপর বাড়তি খাবার নয়। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ) থেকে জানান, তারা কষ্ট আর অনাহারে ছিল, যতদিন না হাশিম তাদের দুই সফরে একজোট করলেন। সেই কাহিনি, আর লাভ কীভাবে ভাগ হতো, তা আছে ১০৬:২ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked For Before They Were Born",
          "bn": "জন্মের আগেই চাওয়া"
        },
        "p": [
          {
            "en": "Which act of feeding is meant? The first answer at-Tabari gives goes back to a prayer. With his chain to Ibn 'Abbas (RA), he explains that the ones fed are Quraysh, the people of Makkah, and that it came by the supplication of Ibrahim (AS), where he said: and provide them with fruits. For the safety he gives the same source, where Ibrahim (AS) said: my Lord, make this city secure. Those are words of 14:37 and 14:35. Al-Qurtubi has the same answer from Ibn 'Abbas, and there the wording is that of 2:126, which asks for safety and fruits together.",
            "bn": "কোন খাওয়ানোর কথা বলা হচ্ছে? তাবারীর আনা প্রথম উত্তরটি পৌঁছায় এক দোয়ায়। ইবন আব্বাস (রাঃ) পর্যন্ত নিজের সনদে তিনি জানান, যাদের খাওয়ানো হয়েছে তারা কুরাইশ, মক্কার লোক। আর তা এসেছে ইবরাহীম (আঃ)-এর দোয়ায়, যেখানে তিনি বলেছিলেন: আর তাদের ফলমূল থেকে রিজিক দিন। নিরাপত্তার উৎসও একই, যেখানে ইবরাহীম (আঃ) বলেছিলেন: হে আমার রব, এই শহরকে নিরাপদ করুন। কথাগুলো ১৪:৩৭ ও ১৪:৩৫ আয়াতের। কুরতুবীও ইবন আব্বাস থেকে একই উত্তর আনেন, তবে সেখানে দোয়ার শব্দ ২:১২৬ আয়াতের, যেখানে নিরাপত্তা আর ফলমূল একসঙ্গে চাওয়া হয়েছে।"
          },
          {
            "en": "In 2:126 safety is asked for first and fruits second. In 106:4 the answer is told the other way round, food and then safety. The commentaries read here do not remark on the order, so it is only noted. What the reading of Ibn 'Abbas (RA) does say is that a meal in Makkah had a history. Someone had asked for it long before, for descendants he would never meet. The reflections on 14:35 and 14:37 tell of him and of the valley without crops. Here his prayer is seen from its far end, by the people eating from it.",
            "bn": "২:১২৬ আয়াতে আগে চাওয়া হয়েছে নিরাপত্তা, পরে ফলমূল। ১০৬:৪ আয়াতে জবাবটা আসে উল্টো ক্রমে, আগে খাবার, পরে নিরাপত্তা। এখানে পড়া তাফসীরগুলো এই ক্রম নিয়ে কিছু বলে না, তাই কথাটা শুধু জানিয়ে রাখা হলো। তবে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা থেকে বোঝা যায়, মক্কার এক বেলা খাবারেরও একটা ইতিহাস আছে। বহু আগে একজন তা চেয়ে রেখেছিলেন এমন বংশধরদের জন্য, যাদের সঙ্গে তাঁর কোনোদিন দেখা হবে না। তাঁর কথা আর ফসলহীন উপত্যকার কথা আছে ১৪:৩৫ ও ১৪:৩৭ আয়াতের লেখায়। এখানে সেই দোয়াকে দেখা যায় অন্য প্রান্ত থেকে, যারা তার ফল খাচ্ছে তাদের দিক থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ships Mistaken for War",
          "bn": "জাহাজ দেখে যুদ্ধের ভয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a story under the words it was said, with no name attached. Travelling in winter and summer became hard on Quraysh. So Allah put it into the hearts of the Abyssinians to carry food to them in ships. Quraysh were afraid of them, thinking they had come to fight, and went out to them on their guard. What they found was food: the Abyssinians had brought it and came to their relief with provisions. After that the people of Makkah would go out to Jeddah with camels and donkeys, two nights' distance, and buy food.",
            "bn": "কুরতুবী 'বলা হয়েছে' কথাটি দিয়ে একটি কাহিনি আনেন, কারও নাম দেন না। শীত আর গ্রীষ্মের সফর কুরাইশের জন্য কষ্টের হয়ে উঠেছিল। আল্লাহ তখন হাবশার লোকদের মনে জাগিয়ে দিলেন, তারা যেন জাহাজে করে ওদের কাছে খাবার নিয়ে যায়। কুরাইশ তাদের ভয় পেল, ভাবল ওরা যুদ্ধ করতে এসেছে। তাই সাবধান হয়ে এগিয়ে গেল। গিয়ে দেখে, ওরা এনেছে খাবার, রসদ দিয়ে তাদের কষ্ট দূর করতে এসেছে। এরপর মক্কার লোকেরা উট আর গাধা নিয়ে জেদ্দায় যেত, দুই রাতের পথ, আর সেখান থেকে খাবার কিনত।"
          },
          {
            "en": "Al-Qurtubi does not choose this account. Yet it holds both halves of the verse in one scene: people in need, people in fear, and one discovery that eases both. Al-A'mash, whom al-Qurtubi cites further on, took the fear of this verse to be fear of the Abyssinians with the elephant; the reflection on 105:5 tells how that ended. In this story bread comes from the same people. No nation is fixed for ever in the part that some of its men once played.",
            "bn": "কুরতুবী এ বর্ণনাকে বেছে নেন না। তবু আয়াতের দুই অংশই এখানে এক দৃশ্যে ধরা পড়ে: অভাবী মানুষ, ভীত মানুষ, আর এমন এক আবিষ্কার যা দুটোকেই হালকা করে দেয়। কুরতুবী একটু পরে আমাশের কথা আনেন, যাঁর মতে এ আয়াতের ভয় হলো হাতি নিয়ে আসা হাবশার বাহিনীর ভয়। তার পরিণতি আছে ১০৫:৫ আয়াতের লেখায়। আর এ কাহিনিতে সেই একই জাতির হাত থেকে আসে খাবার। কোনো জাতির কিছু লোক একদিন যা করেছে, গোটা জাতি চিরকাল তাতেই আটকে থাকে না।"
          },
          {
            "en": "Another account, also under it was said, belongs to the Prophet's ﷺ own time: a drought struck Quraysh after they denied him, they asked him to pray for them, and when he did, Tabala and Jurash in Yemen grew green and food was carried to Makkah. Al-Qurtubi names no collector for this telling. The famine itself is in al-Bukhari, and the reflections on 16:112 and 44:13 give it from there.",
            "bn": "আরেকটি বর্ণনাও আসে 'বলা হয়েছে' দিয়ে, আর তা নবী ﷺ-এর নিজের সময়ের। কুরাইশ তাঁকে অস্বীকার করার পর তাদের উপর খরা নেমে আসে। তারা তাঁর কাছে দোয়া চায়। তিনি দোয়া করলে ইয়েমেনের তাবালা ও জুরাশ সবুজ হয়ে ওঠে, আর মক্কায় খাবার আসে। এ বর্ণনা কোন হাদীসগ্রন্থের, কুরতুবী তা বলেন না। দুর্ভিক্ষের কথাটি বুখারীতে আছে, ১৬:১১২ ও ৪৪:১৩ আয়াতের লেখায় তা সেখান থেকেই দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word Set Him Free",
          "bn": "এক শব্দে ছাড়া পাওয়া"
        },
        "p": [
          {
            "en": "On the fear, at-Tabari says, the interpreters differed. Some took it as what anyone outside the sanctuary had to fear: raids, wars, fighting, and the things the Arabs feared from each other. Mujahid says He made them safe from every enemy in their sanctuary. Ibn Zayd says the Arabs used to raid each other and take captives, and Quraysh were safe from that because of the Haram. He then recited 28:57, where a secure sanctuary and the fruits of every thing stand side by side.",
            "bn": "ভয়টা কিসের, তা নিয়ে তাবারীর কথায় মুফাসসিরদের মতভেদ আছে। কারও কারও মতে, হারামের বাইরের মানুষকে যা কিছুর ভয়ে থাকতে হতো, এ সেই ভয়: হামলা, যুদ্ধ, লড়াই, আর আরবরা একে অন্যের কাছ থেকে যা যা আশঙ্কা করত। মুজাহিদ বলেন, নিজেদের হারামে তিনি তাদের সব শত্রু থেকে নিরাপদ করেছেন। ইবন যায়দ বলেন, আরবরা একে অন্যের উপর হামলা করত, বন্দী করে নিয়ে যেত, আর হারামের কারণে কুরাইশ তা থেকে নিরাপদ ছিল। এরপর তিনি পড়েন ২৮:৫৭। সেখানে নিরাপদ হারাম আর সব কিছুর ফলমূল পাশাপাশি আছে।"
          },
          {
            "en": "Qatada follows the safety out onto the road. The people of Makkah traded in winter and summer, safe among the Arabs, while others could not do so for fear. If any of their men was caught among some Arab tribe and it was said that he was hirmi, a man of the Haram, he and his property were let go, out of reverence for the place. The reflection on 29:67 tells of those who had no such word to say.",
            "bn": "কাতাদা এই নিরাপত্তাকে দেখেন পথের উপরেও। মক্কার লোকেরা শীতে আর গ্রীষ্মে ব্যবসা করত, আরবদের মধ্যে নিরাপদে চলত। অন্যরা ভয়ে তা পারত না। তাদের কেউ কোনো আরব গোত্রের হাতে পড়লে যদি বলা হতো, লোকটি 'হিরমী', অর্থাৎ হারামের মানুষ, তবে সেই জায়গার সম্মানে তাকে আর তার মাল ছেড়ে দেওয়া হতো। বলার মতো এমন কোনো শব্দ যাদের ছিল না, তাদের কথা আছে ২৯:৬৭ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Fear Is Illness",
          "bn": "ভয় যখন রোগের"
        },
        "p": [
          {
            "en": "Others gave the fear a different name: judham, the disease usually rendered as leprosy. At-Tabari has this from ad-Dahhak, from Waki', and through another chain from Ibn 'Abbas (RA), whose name therefore stands beside both answers. From Sufyan he has a wider form, leprosy and other things. Al-Baghawi names ad-Dahhak, ar-Rabi' and Sufyan for it, and al-Qurtubi adds Sharik. In both of them the sense is that this disease would not strike Quraysh in their own town.",
            "bn": "অন্যরা ভয়টির আরেক নাম দিয়েছেন: জুযাম, সাধারণত যার অনুবাদ করা হয় কুষ্ঠরোগ। তাবারী এ কথা আনেন দাহহাক থেকে, ওয়াকী থেকে, আর ভিন্ন এক সনদে ইবন আব্বাস (রাঃ) থেকে। তাই দুই উত্তরের পাশেই ইবন আব্বাসের নাম আছে। সুফিয়ান থেকে তিনি আনেন আরও খোলা একটি কথা: কুষ্ঠরোগ এবং অন্য কিছুও। বাগাভী এ মতের জন্য নাম নেন দাহহাক, রাবী ও সুফিয়ানের, কুরতুবী যোগ করেন শারীকের নাম। দুজনের কাছেই অর্থটা এই: নিজেদের শহরে কুরাইশকে এ রোগ ধরত না।"
          },
          {
            "en": "This is a report about what one people were spared in one time. It is no medical statement about any city, and it says nothing against a person who is ill. Nobody should read a disease as proof that Allah is displeased with the one who carries it. What these early voices do show is that the dread of illness was counted among the real fears. Someone waiting for a test result, or worn down by a long sickness, is not far from this verse, and is owed company rather than distance.",
            "bn": "একটি জাতি এক সময়ে কী থেকে রেহাই পেয়েছিল, এ তারই বর্ণনা। কোনো শহর সম্পর্কে এ কোনো চিকিৎসার কথা নয়, আর অসুস্থ মানুষের বিরুদ্ধেও এতে কিছু নেই। কারও রোগ দেখে আল্লাহ তার উপর নারাজ, এমন সিদ্ধান্তে যাওয়া কারও উচিত নয়। তবে প্রথম যুগের এই কথাগুলো একটা জিনিস দেখায়: রোগের ভয়কেও তাঁরা সত্যিকারের ভয় বলে গুনেছেন। যে মানুষ পরীক্ষার রিপোর্টের অপেক্ষায় আছে, কিংবা দীর্ঘ অসুখে ক্লান্ত, সে এ আয়াত থেকে দূরে নয়। তার প্রাপ্য সঙ্গ, দূরত্ব নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe From Both Fears",
          "bn": "দুই ভয় থেকেই নিরাপদ"
        },
        "p": [
          {
            "en": "At-Tabari settles the matter by refusing to narrow the word. Allah has told us that He made them safe from fear. An enemy is feared, and leprosy is feared. He did not single out safety from the enemy without the disease, nor from the disease without the enemy; He made the statement general. So the right course, at-Tabari says, is to leave it general as He did, and to say that He made them safe from both. Al-Qurtubi lists further views, one of them that they were spared having to take pacts from kings, and ends in the same place: Allah knows best, and the wording is general.",
            "bn": "তাবারী বিষয়টির মীমাংসা করেন শব্দটিকে ছোট করতে রাজি না হয়ে। আল্লাহ জানিয়েছেন, তিনি তাদের ভয় থেকে নিরাপদ করেছেন। শত্রুকে মানুষ ভয় পায়, কুষ্ঠরোগকেও ভয় পায়। তিনি রোগ বাদ দিয়ে শুধু শত্রুর কথা বলেননি, শত্রু বাদ দিয়ে শুধু রোগের কথাও বলেননি। কথাটা রেখেছেন ব্যাপক। তাবারীর মতে তাই সঠিক হলো একে তেমনই ব্যাপক রাখা, আর বলা যে তিনি দুটো থেকেই তাদের নিরাপদ করেছেন। কুরতুবী আরও কয়েকটি মত আনেন। তার একটি হলো, রাজাদের কাছ থেকে চুক্তি নেওয়ার ঝামেলা থেকে তারা রেহাই পেয়েছিল। শেষে তিনিও একই জায়গায় থামেন: আল্লাহই ভালো জানেন, আর শব্দটি ব্যাপক।"
          },
          {
            "en": "Ma'arif al-Qur'an hears the same breadth. The verse, it says, gathers all that Quraysh needed to live happily and at peace: fruit and food of every kind through the year, and security from enemies and robbers. It then carries the second gift further, to security from punishment in the Hereafter, for those who met the conditions of faith. It also relates that some later scholars recited this surah in times of fear and found it of help. It gives this as their experience, cites no hadith for it, and so it is no promise.",
            "bn": "মাআরিফুল কুরআনও আয়াতে এই ব্যাপকতা দেখে। তার কথায়, সুখে-শান্তিতে বাঁচতে কুরাইশের যা যা দরকার ছিল, আয়াতটি তার সবই এক জায়গায় এনেছে: সারা বছর সব রকম ফল আর খাবার, সঙ্গে শত্রু আর ডাকাতের হাত থেকে নিরাপত্তা। দ্বিতীয় দানটিকে সে আরও দূরে নিয়ে যায়, আখিরাতের শাস্তি থেকে নিরাপত্তা পর্যন্ত, যারা ঈমানের শর্ত পূরণ করেছে তাদের জন্য। পরের যুগের কয়েকজন আলেম ভয়ের সময় এ সূরা পড়ে উপকার পেয়েছেন, এ কথাও সেখানে আছে। কথাটা এসেছে তাঁদের অভিজ্ঞতা হিসেবে, কোনো হাদীস দেওয়া হয়নি। তাই একে প্রতিশ্রুতি বলে ধরা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lord of Every Other House",
          "bn": "বাকি সব ঘরেরও রব"
        },
        "p": [
          {
            "en": "What do the two gifts ask for? As-Sa'di answers simply. Plentiful provision and safety from what is feared are among the greatest of worldly favours, and they call for thanks to Allah. Then his commentary itself turns into thanks: to You, O Allah, belong praise and gratitude for Your favours, the outward and the inward. His last remark looks back to 106:3. Allah tied His lordship to the House because of its merit and honour, he says; otherwise He is the Lord of every thing. A reader far from Makkah, at another table and behind another door, has the same Lord to thank.",
            "bn": "এ দুটি দান কী চায়? সা'দীর উত্তর সহজ। প্রচুর রিজিক আর ভয়ের জিনিস থেকে নিরাপত্তা দুনিয়ার সবচেয়ে বড় নিয়ামতগুলোর মধ্যে পড়ে, আর তার জন্য আল্লাহর শোকর করতে হয়। এরপর তাঁর তাফসীর নিজেই শোকর হয়ে ওঠে: হে আল্লাহ, আপনার প্রকাশ্য ও গোপন সব নিয়ামতের জন্য প্রশংসা আর শোকর আপনারই। শেষ কথায় তিনি ফিরে তাকান ১০৬:৩ আয়াতের দিকে। আল্লাহ বিশেষ করে এই ঘরের রব বলে নিজের পরিচয় দিয়েছেন ঘরটির মর্যাদা আর সম্মানের কারণে। নইলে তিনি তো সব কিছুরই রব। মক্কা থেকে বহু দূরে, অন্য এক থালার সামনে, অন্য এক দরজার ভেতরে যে পাঠক বসে আছেন, শোকর করার জন্য তাঁরও সেই একই রব।"
          },
          {
            "en": "Ibn Kathir reads the gifts as the reason behind the command. He favoured them with safety and with ease of living, so let them give their worship to Him alone, with no partner, and worship no idol or rival besides Him. Ibn Kathir then cites 16:112 on a town that lost both gifts; the reflections on 106:3 and 16:112 treat that passage.",
            "bn": "ইবন কাসীর দান দুটিকে পড়েন আদেশের কারণ হিসেবে। তিনি তাদের নিরাপত্তা দিয়েছেন, জীবিকা সহজ করেছেন। তাই তারা যেন শুধু তাঁরই ইবাদত করে, কাউকে শরীক না করে, তাঁকে ছেড়ে কোনো মূর্তি বা প্রতিপক্ষের পূজা না করে। এরপর ইবন কাসীর আনেন ১৬:১১২, এমন এক জনপদের কথা যা দুটি দানই হারিয়েছিল। সেই আয়াতের কথা আছে ১০৬:৩ ও ১৬:১১২ আয়াতের লেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whoever Has Neither Tonight",
          "bn": "আজ রাতে যার দুটোই নেই"
        },
        "p": [
          {
            "en": "Many people tonight have no food, or no safe place to sleep. This verse passes no sentence on them. It tells what Allah gave one people, and it licenses nothing against any living person or community and calls no one's hunger a punishment. In 2:155 Allah tells the believers that He will test them with something of fear and hunger, the two words of this verse, and then gives good news to the patient. Whoever is hungry or afraid can turn this verse into a prayer: You fed them and made them safe; feed us, and make us safe.",
            "bn": "আজ রাতে বহু মানুষের খাবার নেই, কিংবা নিরাপদে ঘুমানোর জায়গা নেই। এ আয়াত তাদের বিরুদ্ধে কোনো রায় দেয় না। আল্লাহ একটি জাতিকে কী দিয়েছিলেন, আয়াতটি তা-ই জানায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর জোরে কারও ক্ষুধাকে শাস্তি বলা যায় না। ২:১৫৫ আয়াতে আল্লাহ মুমিনদেরই বলেন, তিনি তাদের কিছুটা ভয় আর ক্ষুধা দিয়ে পরীক্ষা করবেন। এ আয়াতের সেই দুটি শব্দই সেখানে আছে। তারপর আসে ধৈর্যশীলদের জন্য সুসংবাদ। যে ক্ষুধার্ত বা ভীত, সে এ আয়াতকেই দোয়া বানিয়ে নিতে পারে: আপনি তাদের খাইয়েছেন, নিরাপদ করেছেন; আমাদেরও খাওয়ান, আমাদেরও নিরাপদ করুন।"
          },
          {
            "en": "Whoever has both has something to pass on. The next surah speaks of one who does not urge the feeding of the poor (107:3). Two reports on the surah in Ibn Kathir carry no grading, so they are only mentioned here. Two general narrations, not tied to it, sit close to its gifts. On food, al-Bukhari (5392) has from Abu Hurayra (RA): \"The food for two persons is sufficient for three, and the food of three persons is sufficient for four persons.\"",
            "bn": "যার দুটোই আছে, তার কাছে অন্যকে দেওয়ার মতো কিছু আছে। পরের সূরা এমন একজনের কথা বলে, যে মিসকীনকে খাওয়াতে উৎসাহ দেয় না (১০৭:৩)। ইবন কাসীর সূরাটি নিয়ে দুটি বর্ণনা আনেন, তবে সেগুলোর মান বলেন না, তাই এখানে শুধু উল্লেখ করা হলো। আয়াতের সঙ্গে জোড়া নয় এমন দুটি সাধারণ বর্ণনা এর দুই দানের খুব কাছের। খাবার নিয়ে বুখারীতে (৫৩৯২) আবু হুরায়রা (রাঃ) থেকে আছে: \"দুজনের খাবার তিনজনের জন্য যথেষ্ট, আর তিনজনের খাবার চারজনের জন্য যথেষ্ট।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "On fear, Abu Dawud (5004) records, without giving a grading: \"The Companions of the Prophet ﷺ told us that they were travelling with the Prophet ﷺ. A man of them slept, and one of them went to the rope which he had with him. He took it, by which he was frightened. The Prophet ﷺ said: It is not lawful for a Muslim that he frightens a Muslim.\" The narration names a Muslim. The verse speaks of people who were fed and kept safe and then called to worship. To leave any neighbour fed and unafraid is one way of thanking Him.",
            "bn": "ভয় নিয়ে আবু দাউদ (৫০০৪) একটি বর্ণনা এনেছেন, কোনো মান উল্লেখ করেননি: \"নবী ﷺ-এর সাহাবীরা আমাদের জানিয়েছেন, তাঁরা নবী ﷺ-এর সঙ্গে সফরে ছিলেন। তাঁদের একজন ঘুমিয়ে পড়লেন। আরেকজন গিয়ে তাঁর সঙ্গে থাকা একটি দড়ি নিলেন, এতে তিনি চমকে ভয় পেলেন। তখন নবী ﷺ বললেন: কোনো মুসলিমের জন্য অন্য মুসলিমকে ভয় দেখানো বৈধ নয়।\" (আমাদের অনুবাদ) বর্ণনায় মুসলিমের কথা আছে। আর আয়াতটি বলে এমন মানুষের কথা, যাদের খাওয়ানো হয়েছে, নিরাপদ রাখা হয়েছে, তারপর ইবাদতের দিকে ডাকা হয়েছে। যেকোনো প্রতিবেশীর পেটে খাবার আর মনে স্বস্তি পৌঁছে দেওয়াও তাঁর শোকর করার এক পথ।"
          }
        ]
      }
    ]
  }
});
