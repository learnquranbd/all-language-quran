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
  }
});
