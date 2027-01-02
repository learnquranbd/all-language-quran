/**
 * Tadabbur long-form articles — surah 32.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "32:3": {
    "sections": [
      {
        "h": {
          "en": "A Charge Breaks In",
          "bn": "মাঝপথে ঢুকে পড়া অভিযোগ"
        },
        "p": [
          {
            "en": "The surah opens with Alif Lam Mim and a plain statement in 32:2: the revelation of the Book, in which there is no doubt, from the Lord of the worlds. The next verse does not carry that statement forward. It turns: am yaquluna iftarahu, or do they say he invented it? Al-Qurtubi calls this the detached am, read as bal together with the question's alif: rather, do they say? It marks, he says, a move from one subject to another. Allah affirmed that the Book is sent down beyond doubt, then turned from that to their saying.",
            "bn": "সূরার শুরু আলিফ-লাম-মীম দিয়ে, তারপর ৩২:২ আয়াতে একটি সোজা ঘোষণা: এ কিতাব বিশ্বজগতের রবের কাছ থেকে নাযিল, এতে কোনো সন্দেহ নেই। পরের আয়াত সেই ঘোষণাকে সামনে টেনে নিয়ে যায় না, বরং মোড় নেয়: আম ইয়াকূলূনাফতারাহ, নাকি তারা বলে, সে এটা বানিয়েছে? কুরতুবী এই 'আম'-কে বলেন বিচ্ছিন্ন 'আম', যার অর্থ দাঁড়ায় 'বাল' আর প্রশ্নের আলিফ একসঙ্গে: বরং তারা কি বলে? তাঁর মতে এটি এক প্রসঙ্গ থেকে আরেক প্রসঙ্গে যাওয়ার চিহ্ন। আল্লাহ আগে প্রতিষ্ঠা করলেন যে কিতাবটি নিঃসন্দেহে তাঁর নাযিল করা। তারপর সেখান থেকে ফিরলেন তাদের কথার দিকে।"
          },
          {
            "en": "At-Tabari reads the same am as a question that holds them to what they say, and explains the usage: when the Arabs break into a speech, part of which has already gone before, with a question, they ask it with am. He also records that some took am here in the sense of wa, and they say, carrying the force of bal. Al-Baghawi gathers further options. The mim may be a connective, giving a-yaquluna, a question of rebuke; am may stand for wa; or something is left unsaid, as if the full sentence ran: so will they believe, or do they say he invented it?",
            "bn": "তাবারী একই 'আম'-কে পড়েন এমন প্রশ্ন হিসেবে, যা তাদের নিজেদের কথার মুখোমুখি দাঁড় করায়। ব্যবহারটাও তিনি বুঝিয়ে দেন। আরবরা কোনো কথার মাঝখানে, যার কিছু অংশ আগেই বলা হয়ে গেছে, প্রশ্ন ঢুকিয়ে দিলে সেটা 'আম' দিয়েই করে। তিনি এ-ও উল্লেখ করেন যে কেউ কেউ এখানে 'আম'-কে 'ওয়া' অর্থে নিয়েছেন, অর্থাৎ 'আর তারা বলে', যাতে 'বাল'-এর জোরও আছে। বাগাভী আরও কয়েকটি সম্ভাবনা জড়ো করেন। হয়তো 'মীম' এখানে সংযোজক মাত্র, তখন দাঁড়ায় 'আ-ইয়াকূলূন', ভর্ৎসনার প্রশ্ন। হয়তো 'আম' মানে 'ওয়া'। আবার হয়তো কিছু কথা উহ্য, পুরো বাক্যটা যেন এমন: তারা কি ঈমান আনবে, নাকি বলবে যে সে বানিয়েছে?"
          },
          {
            "en": "For the reader the grammar carries a mood. The charge is not given a verse of its own. It arrives as a question inside a passage about certainty, as though it had cut into a claim it could not answer. The opening letters and the statement of 32:2 are the setting here, not the subject. The subject of this verse is the accusation and, much more, what Allah says in reply to it.",
            "bn": "পাঠকের জন্য এই ব্যাকরণের ভেতরে একটা সুরও আছে। অভিযোগটি নিজের জন্য আলাদা আয়াত পায়নি। নিশ্চয়তার কথা চলার মাঝখানে সে আসে একটা প্রশ্ন হয়ে, যেন এমন এক দাবির ভেতরে ঢুকে পড়েছে, যার জবাব তার কাছে নেই। শুরুর হরফগুলো আর ৩২:২ আয়াতের ঘোষণা এখানে পটভূমি, মূল বিষয় নয়। এ আয়াতের বিষয় অভিযোগটি, আর তার চেয়েও বেশি, সেই অভিযোগের জবাবে আল্লাহ যা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Of His Own Making",
          "bn": "নিজের মন থেকে বানানো"
        },
        "p": [
          {
            "en": "Iftarahu: he invented it. Ibn Kathir glosses the word as ikhtalaqahu min tilqa'i nafsih, he fabricated it of his own accord. Al-Qurtubi gives two verbs, he contrived it and he fabricated it. At-Tabari puts the charge in the mouths of those who associate partners with Allah: Muhammad fabricated this Book from himself, and they deny him. Tanwir al-Miqbas, the commentary attributed to Ibn 'Abbas, names the speakers as the disbelievers of Makkah. The charge is about where the words came from: a man, they say, and not his Lord.",
            "bn": "ইফতারাহু: সে এটা বানিয়েছে। ইবন কাসীর শব্দটির ব্যাখ্যা দেন 'ইখতালাকাহু মিন তিলকায়ি নাফসিহ', অর্থাৎ নিজের পক্ষ থেকে গড়ে নিয়েছে। কুরতুবী দুটি ক্রিয়া ব্যবহার করেন: সে এটা ফেঁদেছে, সে এটা গড়েছে। তাবারী অভিযোগটি তুলে দেন আল্লাহর সঙ্গে শরিককারীদের মুখে: মুহাম্মাদ এই কিতাব নিজের কাছ থেকে বানিয়েছে। এভাবে তারা তাঁকে মিথ্যাবাদী বলে। ইবন আব্বাসের নামে প্রচলিত তাফসীর তানবীরুল মিকবাস বক্তাদের চিহ্নিত করে মক্কার কাফির হিসেবে। তাই অভিযোগের আসল কথা হলো উৎস: তাদের দাবি, এ কথা এসেছে এক মানুষের কাছ থেকে, তাঁর রবের কাছ থেকে নয়।"
          },
          {
            "en": "As-Sa'di weighs what that one word contains. He calls it among the greatest acts of daring, and counts three things inside it: it denies that the speech is Allah's, it throws at Muhammad ﷺ the gravest kind of lie, and it claims that created beings could produce speech like the speech of the Creator. Each of these, he says, is an enormity in itself. Read this way, the accusation is a bundle of claims, and the rest of the verse answers it at the root.",
            "bn": "সা'দী মেপে দেখেন, এই একটা শব্দের ভেতরে কী কী আছে। তাঁর মতে এটা সবচেয়ে বড় দুঃসাহসগুলোর একটি, আর এর ভেতরে তিনি তিনটি জিনিস গোনেন। এক, আল্লাহর কালামকে অস্বীকার করা। দুই, মুহাম্মাদ ﷺ-এর উপর সবচেয়ে জঘন্য মিথ্যার অপবাদ দেওয়া। তিন, এই দাবি করা যে সৃষ্টি স্রষ্টার কালামের মতো কালাম বানাতে পারে। তিনি বলেন, এর প্রতিটি আলাদাভাবেই গুরুতর ব্যাপার। এভাবে দেখলে অভিযোগটা কয়েকটা দাবির এক পুঁটলি। আয়াতের বাকি অংশ সেই পুঁটলির জবাব দেয় একেবারে গোড়া থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rather, It Is the Truth",
          "bn": "বরং এটাই সত্য"
        },
        "p": [
          {
            "en": "Bal huwa al-haqqu min rabbik: rather, it is the truth from your Lord. Al-Qurtubi says only that here Allah gave them the lie in their claim of fabrication. At-Tabari spells it out in Allah's voice: it is not as you claim, that Muhammad fabricated it; rather it is the truth and the true word from your Lord, O Muhammad, which He sent down to you. The Muyassar adds an adjective, al-haqq al-thabit, the truth that stands firm, sent down to you, O Messenger. Tanwir al-Miqbas adds that Jibril brought it down to him.",
            "bn": "বাল হুওয়াল হাক্কু মির রাব্বিক: বরং এটা তোমার রবের পক্ষ থেকে সত্য। কুরতুবী শুধু এটুকু বলেন যে এখানে আল্লাহ বানানোর দাবিতে তাদের মিথ্যাবাদী সাব্যস্ত করেছেন। তাবারী কথাটা খুলে বলেন আল্লাহর ভাষায়: তোমরা যেমন দাবি করছ যে মুহাম্মাদ এটা বানিয়েছে, ব্যাপারটা তেমন নয়। বরং হে মুহাম্মাদ, এ তোমার রবের কাছ থেকে আসা সত্য ও সত্যবাণী, যা তিনি তোমার কাছে নাযিল করেছেন। মুয়াসসার একটি বিশেষণ যোগ করে: আল-হাক্কুস সাবিত, এমন সত্য যা অটল, হে রাসূল, তোমার কাছে নাযিল করা। তানবীরুল মিকবাস যোগ করে, জিবরীল তা তাঁর কাছে নিয়ে এসেছেন।"
          },
          {
            "en": "As-Sa'di ties the word al-haqq to the description in 41:42: the truth that falsehood cannot approach from before it or from behind it, a revelation from One Wise and Praiseworthy. On min rabbik he adds that Allah sent it down as a mercy to His servants. Later he gathers the threads of the opening verses into one argument. It is from the Lord of the worlds; it is the truth, and the truth is to be accepted in every case; and there is no ground for doubt in it at all, neither a report that fails to match reality nor a meaning left obscure.",
            "bn": "সা'দী 'আল-হাক্ক' শব্দটিকে মিলিয়ে দেন ৪১:৪২ আয়াতের বর্ণনার সঙ্গে: এমন সত্য, যার কাছে মিথ্যা আসতে পারে না সামনে থেকেও না, পেছন থেকেও না, প্রজ্ঞাময় ও প্রশংসিত সত্তার কাছ থেকে নাযিল। 'মির রাব্বিক' প্রসঙ্গে তিনি যোগ করেন, আল্লাহ এটা নাযিল করেছেন বান্দাদের প্রতি রহমত হিসেবে। পরে তিনি শুরুর আয়াতগুলোর সুতো একসঙ্গে বেঁধে একটি যুক্তি দাঁড় করান। এ কিতাব বিশ্বজগতের রবের কাছ থেকে। এটা সত্য, আর সত্য সব অবস্থাতেই গ্রহণযোগ্য। এতে সন্দেহের কোনো জায়গা নেই: এমন কোনো খবর নেই যা বাস্তবের সঙ্গে মেলে না, এমন কোনো অর্থও নেই যা অস্পষ্ট থেকে গেছে।"
          },
          {
            "en": "Abul A'la Maududi, in Tafhim al-Qur'an, asks why the reply is so brief. In his reading the listeners knew the man who brought the Qur'an, the setting he brought it in and the effect it was having in Makkah, so to state its truth plainly was enough. Argument, he says, would have weakened the reply rather than strengthened it. His comparison is a bright day: if a stubborn person calls it night, you answer by pointing at the daylight, and any proof added after that weakens the answer.",
            "bn": "আবুল আ'লা মওদূদী তাঁর তাফহীমুল কুরআনে প্রশ্ন তোলেন, জবাবটা এত ছোট কেন? তাঁর পাঠে, শ্রোতারা জানত কুরআন কে নিয়ে এসেছেন, কোন পরিবেশে এনেছেন, আর মক্কার সমাজে এর কী প্রভাব পড়ছে। তাই এর সত্যতা সোজাসুজি বলে দেওয়াই যথেষ্ট ছিল। তাঁর মতে এখানে যুক্তির পর যুক্তি সাজালে জবাব শক্ত না হয়ে বরং দুর্বল হতো। তিনি তুলনা দেন ঝলমলে দিনের সঙ্গে। কোনো একগুঁয়ে লোক সেটাকে রাত বললে আপনি শুধু রোদের দিকে আঙুল তোলেন। এরপর যত প্রমাণ জুড়বেন, জবাব ততই দুর্বল দেখাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Pause Falls",
          "bn": "থামার জায়গা কোথায়"
        },
        "p": [
          {
            "en": "Li-tundhira: so that you may warn. Al-Qurtubi notes two ways to hang this clause. If it attaches directly to the words before it, the reciter does not pause at min rabbik. If it attaches to a verb left unsaid, anzalahu li-tundhira, He sent it down so that you may warn, then a pause there is allowed. At-Tabari's paraphrase already supplies that verb: He sent it down to you so that you may warn. The Jalalayn adds a single word, warn thereby, which makes the Qur'an itself the means of the warning.",
            "bn": "লিতুনযিরা: যাতে তুমি সতর্ক করো। কুরতুবী দেখান, এই অংশটিকে আগের কথার সঙ্গে দুইভাবে জোড়া যায়। যদি এটা সরাসরি আগের শব্দগুলোর সঙ্গে যুক্ত হয়, তবে তিলাওয়াতকারী 'মির রাব্বিক'-এ থামবেন না। আর যদি এটা যুক্ত হয় এক উহ্য ক্রিয়ার সঙ্গে, 'আনযালাহু লিতুনযিরা', অর্থাৎ তিনি এটা নাযিল করেছেন যাতে তুমি সতর্ক করো, তবে সেখানে থামা চলে। তাবারীর ব্যাখ্যায় সেই ক্রিয়াটি আগে থেকেই আছে: তিনি এটা তোমার কাছে নাযিল করেছেন, যাতে তুমি সতর্ক করো। জালালাইন শুধু একটি শব্দ যোগ করে, 'এর দ্বারা' সতর্ক করো। এতে কুরআন নিজেই হয়ে ওঠে সতর্ক করার মাধ্যম।"
          },
          {
            "en": "At-Tabari also names the content of the warning: to warn a people of Allah's might and His assault, lest it come down on them for their disbelief in Him. Al-Qurtubi defines the nadhir as al-mu'allim al-mukhawwif, the one who makes known and makes afraid. He parses the clause closely too: ma is a negation, the min before nadhir is a connective particle, and nadhir stands as the subject. A warner in this sense brings knowledge as well as alarm, and the verse sets the Prophet ﷺ in that role towards a particular people.",
            "bn": "সতর্কবাণীর বিষয়বস্তুও তাবারী বলে দেন: এক জাতিকে আল্লাহর শাস্তি ও তাঁর পাকড়াও সম্পর্কে সতর্ক করা, যাতে কুফরির কারণে তা তাদের উপর নেমে না আসে। কুরতুবী 'নাযীর'-এর সংজ্ঞা দেন 'আল-মু'আল্লিমুল মুখাওয়িফ', অর্থাৎ যে জানিয়ে দেয় এবং ভয় দেখায়। বাক্যটির খুঁটিনাটিও তিনি বিশ্লেষণ করেন: 'মা' এখানে না-বাচক, 'নাযীর'-এর আগের 'মিন' একটি সংযোজক অব্যয়, আর 'নাযীর' বাক্যের কর্তা। এই অর্থে সতর্ককারী শুধু ভয় দেখান না, জ্ঞানও পৌঁছে দেন। আয়াতটি নবী ﷺ-কে একটি নির্দিষ্ট জাতির প্রতি ঠিক এই ভূমিকায় দাঁড় করায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Nation, or an Interval",
          "bn": "এক জাতি, নাকি এক বিরতিকাল"
        },
        "p": [
          {
            "en": "Who is the people in question? At-Tabari answers directly: those to whom your Lord sent you, O Muhammad, and they are his own people, Quraysh; no warner had come to them before you. Tanwir al-Miqbas also names Quraysh. At-Tabari then cites Qatada through his chain: they were an unlettered nation, umma ummiyya, and no warner came to them before Muhammad ﷺ. Al-Qurtubi and al-Baghawi both relay the same words from Qatada, and al-Qurtubi adds that he means Quraysh. At-Tabari closes by saying that the people of interpretation held the same view.",
            "bn": "কোন জাতির কথা বলা হচ্ছে? তাবারীর জবাব সরাসরি: হে মুহাম্মাদ, যাদের কাছে তোমার রব তোমাকে পাঠিয়েছেন। তারা তাঁর নিজের জাতি, কুরাইশ। তোমার আগে তাদের কাছে কোনো সতর্ককারী আসেনি। তানবীরুল মিকবাসও কুরাইশের নাম নেয়। এরপর তাবারী নিজের সনদে কাতাদা থেকে বর্ণনা আনেন: তারা ছিল এক নিরক্ষর জাতি, উম্মাহ উম্মিয়্যাহ। মুহাম্মাদ ﷺ-এর আগে তাদের কাছে কোনো সতর্ককারী আসেনি। কুরতুবী ও বাগাভী দুজনেই কাতাদার এই কথা উদ্ধৃত করেন, আর কুরতুবী যোগ করেন, তিনি কুরাইশকেই বুঝিয়েছেন। তাবারী শেষে বলেন, তাফসীরবিদরাও এই মতই দিয়েছেন।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi also report a second identification, from Ibn 'Abbas and Muqatil: the verse concerns the fatra, the interval between 'Isa and Muhammad, peace be upon them both, and the people who lived in it. Al-Qurtubi then adds a third view: Allah's proof was already established against them through the warning of the messengers who came earlier, even though they had not seen a messenger themselves. He notes that he has discussed this meaning before, and he sets the three views side by side without ranking them.",
            "bn": "কুরতুবী ও বাগাভী আরেকটি ব্যাখ্যাও উল্লেখ করেন, ইবন আব্বাস ও মুকাতিল থেকে: আয়াতটি ফাতরা নিয়ে, অর্থাৎ ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর মধ্যবর্তী বিরতিকাল, আর সে সময়ের মানুষদের নিয়ে। কুরতুবী এরপর তৃতীয় একটি মত আনেন। আগের রাসূলদের সতর্কবাণীর মাধ্যমেই তাদের বিরুদ্ধে আল্লাহর প্রমাণ প্রতিষ্ঠিত হয়ে গিয়েছিল, যদিও তারা নিজের চোখে কোনো রাসূল দেখেনি। তিনি জানান, এই অর্থ নিয়ে আগেও আলোচনা করেছেন। তিনটি মত তিনি পাশাপাশি রাখেন, কোনোটিকে অন্যটির উপরে তোলেন না।"
          },
          {
            "en": "The views are not quite the same claim. Qatada's frames the matter by the people: an unlettered nation to whom no warner had come. Ibn 'Abbas's and Muqatil's frames it by time: the interval after 'Isa, before the last Messenger was sent. The third view speaks to a different question, whether such a people stood under any proof at all, and answers that they did. Each raises the question the next section takes up.",
            "bn": "মতগুলো হুবহু এক দাবি নয়। কাতাদা বিষয়টা দেখেন জাতির দিক থেকে: এক নিরক্ষর জাতি, যাদের কাছে কোনো সতর্ককারী আসেনি। ইবন আব্বাস ও মুকাতিল দেখেন সময়ের দিক থেকে: ঈসা (আঃ)-এর পরের সেই বিরতিকাল, শেষ রাসূল আসার আগ পর্যন্ত। তৃতীয় মতটি আসলে ভিন্ন এক প্রশ্নের জবাব দেয়: এমন জাতির উপর আদৌ কোনো প্রমাণ ছিল কি না। এর উত্তর, ছিল। প্রতিটি মতই এমন এক প্রশ্ন তোলে, যা পরের অংশের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Then What of Hud and Salih?",
          "bn": "তবে হূদ ও সালিহের কী হবে?"
        },
        "p": [
          {
            "en": "The Qur'an itself tells of messengers sent long before: to 'Ad their brother Hud (7:65), to Thamud their brother Salih (7:73), to Madyan Shu'ayb (7:85). It shows Ibrahim raising the foundations of the House with Isma'il (2:127). And 35:24 says there was no nation but that a warner had passed among it. How, then, can this verse say that no warner came to them before you? The commentaries read here give two answers.",
            "bn": "কুরআন নিজেই জানায়, বহু আগে বিভিন্ন জাতির কাছে রাসূল এসেছিলেন। আদ জাতির কাছে তাদের ভাই হূদ (আঃ) (৭:৬৫), সামূদের কাছে তাদের ভাই সালিহ (আঃ) (৭:৭৩), মাদইয়ানের কাছে শু'আইব (আঃ) (৭:৮৫)। কুরআন দেখায়, ইবরাহীম (আঃ) ইসমাঈল (আঃ)-কে সঙ্গে নিয়ে কা'বার ভিত তুলছেন (২:১২৭)। আবার ৩৫:২৪ আয়াত বলে, এমন কোনো জাতি নেই যাদের মধ্যে কোনো সতর্ককারী আসেননি। তাহলে এ আয়াত কীভাবে বলে, তোমার আগে তাদের কাছে কোনো সতর্ককারী আসেনি? এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো দুইভাবে এর জবাব দেয়।"
          },
          {
            "en": "Maududi answers by time. In his account the light of faith in Arabia was first spread by Hud and Salih, then by Ibrahim and Isma'il, and the last prophet raised in Arabia before the Prophet ﷺ was Shu'ayb, a very long time earlier. So no warner had come does not mean that none had ever come; it means the people had long stood in need of one. As-Sa'di's gloss runs close: they were in a state of urgent need for a messenger and a Book, because the warner was absent.",
            "bn": "মওদূদী জবাব দেন সময় দিয়ে। তাঁর বর্ণনায় আরবে ঈমানের আলো প্রথম ছড়ান হূদ ও সালিহ (আঃ), তারপর ইবরাহীম ও ইসমাঈল (আঃ)। আর নবী ﷺ-এর আগে আরবে সর্বশেষ যে নবী এসেছিলেন, তিনি শু'আইব (আঃ), সে-ও বহু বহু আগের কথা। তাই 'কোনো সতর্ককারী আসেনি' মানে কখনো কেউ আসেনি, তা নয়। এর মানে, দীর্ঘকাল ধরে এ জাতির একজন সতর্ককারীর প্রয়োজন ছিল। সা'দীর ব্যাখ্যাও এর কাছাকাছি। তাঁর মতে তারা ছিল রাসূল পাঠানো ও কিতাব নাযিলের তীব্র প্রয়োজনের অবস্থায়, কারণ তাদের মধ্যে কোনো সতর্ককারী ছিলেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an answers by the word. Here nadhir means a messenger in the technical sense: no messenger had appeared among Quraysh before the Prophet ﷺ. In 35:24 the word carries its general sense, anyone who calls people to Allah, a prophet, a deputy, or a scholar of the religion. It cites Abu Hayyan that the call to tawhid never ceased anywhere, so it could have reached the Arabs through the learned, without a prophet in person. Maududi measures the silence in centuries; Ma'arif narrows the word.",
            "bn": "মাআরিফুল কুরআন জবাব দেয় শব্দ দিয়ে। এখানে 'নাযীর' মানে পারিভাষিক অর্থে রাসূল। অর্থাৎ নবী ﷺ-এর আগে কুরাইশের মধ্যে কোনো রাসূল আবির্ভূত হননি। ৩৫:২৪ আয়াতে শব্দটি তার সাধারণ আভিধানিক অর্থে এসেছে: যে-ই মানুষকে আল্লাহর দিকে ডাকে, নবী হোন, তাঁদের প্রতিনিধি হোন, বা দ্বীনের আলেম। মাআরিফ আবূ হাইয়ানের উদ্ধৃতি দেয় যে তাওহীদের দাওয়াত কোনো কালে, কোনো জায়গায় থেমে থাকেনি। তাই নবী নিজে না এলেও আলেমদের মাধ্যমে সে ডাক আরবদের কাছে পৌঁছে থাকতে পারে। মওদূদী নীরবতাকে মাপেন শতাব্দী দিয়ে, মাআরিফ শব্দটির পরিধি ছোট করে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers of Ibrahim's Way",
          "bn": "ইবরাহীমের পথ যাঁরা আঁকড়ে ছিলেন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an brings evidence for its reading. Before the mission, it says, some people held firmly to the religion of Ibrahim and Isma'il, believed in Allah's oneness and shunned the worship of idols. It names Zayd ibn 'Amr ibn Nufayl, who died before the Prophet ﷺ was sent, and Waraqa ibn Nawfal, who lived into its first days. Its conclusion: the people of Arabia were not wholly cut off from the call to faith, yet no prophet as such had appeared among them.",
            "bn": "মাআরিফুল কুরআন নিজের পাঠের পক্ষে প্রমাণ আনে। তার ভাষ্যে, নবুওয়াতের আগেও কিছু মানুষ ইবরাহীম ও ইসমাঈল (আঃ)-এর দ্বীন শক্ত করে ধরে রেখেছিলেন। তাঁরা আল্লাহর একত্বে বিশ্বাস করতেন, মূর্তিপূজা থেকে দূরে থাকতেন। মাআরিফ নাম নেয় যায়দ ইবন আমর ইবন নুফাইলের, যিনি নবী ﷺ প্রেরিত হওয়ার আগেই মারা যান। আরও নাম নেয় ওয়ারাকা ইবন নাওফালের, যিনি নবুওয়াতের একেবারে প্রথম দিনগুলো পর্যন্ত বেঁচে ছিলেন। তার সিদ্ধান্ত: আরবের মানুষ ঈমানের ডাক থেকে পুরোপুরি বিচ্ছিন্ন ছিল না, তবে নবী বলতে যা বোঝায়, তেমন কেউ তাদের মধ্যে আসেননি।"
          },
          {
            "en": "Al-Bukhari's Sahih carries a report from 'Abdullah ibn 'Umar (RA) about Zayd, though it is not attached to this verse. Zayd used to fault Quraysh for their slaughtering and would say: \"Allah has created the sheep and He has sent the water for it from the sky, and He has grown the grass for it from the earth; yet you slaughter it in other than the Name of Allah.\" None of the tafsirs fetched for 32:3 attaches a sound hadith to the verse itself.",
            "bn": "সহীহ বুখারীতে আবদুল্লাহ ইবন উমর (রাঃ) থেকে যায়দ সম্পর্কে একটি বর্ণনা আছে, যদিও তা এ আয়াতের সঙ্গে যুক্ত নয়। যায়দ কুরাইশের পশু যবেহের রীতির নিন্দা করতেন আর বলতেন: \"ছাগল আল্লাহ সৃষ্টি করেছেন, আকাশ থেকে তার জন্য পানি নামিয়েছেন, মাটি থেকে তার জন্য ঘাস জন্মিয়েছেন। তারপর তোমরা আল্লাহর নাম ছাড়া অন্য কিছুর নামে তাকে যবেহ করো।\" ৩২:৩ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Open With Perhaps",
          "bn": "'হয়তো' দিয়ে খোলা দরজা"
        },
        "p": [
          {
            "en": "La'allahum yahtadun: perhaps they will be guided. Ibn Kathir glosses it as: that they may follow the truth. At-Tabari: that the path of truth may become clear to them, so that they know it and believe in it. As-Sa'di: guided out of their straying, so that they know the truth and prefer it. The Muyassar adds the last step: and believe in you. At-Tabari has already named the people to be warned as Quraysh, the same people who were saying he invented it. The verse that opened on their charge closes on hope for them.",
            "bn": "লা'আল্লাহুম ইয়াহতাদূন: হয়তো তারা পথ পাবে। ইবন কাসীর এর ব্যাখ্যা দেন: যাতে তারা সত্যের অনুসরণ করে। তাবারীর ব্যাখ্যা: যাতে সত্যের পথ তাদের কাছে স্পষ্ট হয়, তারা তা চিনে নেয় এবং তাতে ঈমান আনে। সা'দীর ব্যাখ্যা: পথভ্রষ্টতা থেকে বেরিয়ে আসে, সত্যকে চেনে এবং তাকেই বেছে নেয়। মুয়াসসার শেষ ধাপটা যোগ করে: আর তোমার উপর ঈমান আনে। তাবারী আগেই বলে দিয়েছেন, যাদের সতর্ক করার কথা তারা কুরাইশ, অর্থাৎ ঠিক তারাই, যারা বলছিল সে এটা বানিয়েছে। যে আয়াত শুরু হয়েছিল তাদের অভিযোগ দিয়ে, তা শেষ হয় তাদেরই জন্য আশার কথায়।"
          },
          {
            "en": "This needs saying plainly. The verse reports what the idolaters of Makkah said in their day, and answers them. It licenses nothing against any living person or community: not contempt for someone who doubts the Qur'an today, and not the name of these accusers for anyone. What it hands the reader is the shape of an answer. State the truth plainly, name the purpose it came for, and leave the door open with perhaps, as the verse itself does for the very people who made the charge.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি মক্কার মুশরিকরা তাদের সময়ে যা বলেছিল, তা উল্লেখ করে তার জবাব দেয়। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটা কোনো অনুমতি দেয় না। আজ কেউ কুরআন নিয়ে সন্দেহ করলে তাকে তুচ্ছ করার অনুমতিও নেই, কাউকে এই অভিযোগকারীদের নামে ডাকার অনুমতিও নেই। পাঠকের হাতে আয়াতটি তুলে দেয় জবাবের একটা ধরন। সত্যটা সোজা ভাষায় বলুন, সেটা কেন এসেছে তা বলুন, আর 'হয়তো' বলে দরজা খোলা রাখুন। আয়াত নিজেও ঠিক এটাই করেছে, সেই মানুষদের জন্যই, যারা অভিযোগটা তুলেছিল।"
          }
        ]
      }
    ]
  },
  "32:4": {
    "sections": [
      {
        "h": {
          "en": "The Charge and Its Answer",
          "bn": "অভিযোগ আর তার জবাব"
        },
        "p": [
          {
            "en": "Just before this verse, the Makkans sneer that Muhammad ﷺ invented the Qur'an, and 32:3 answers that it is rather the truth from your Lord. The next line does not argue in the abstract; it points at the sky: it is Allah who created the heavens and the earth. Ma'arif al-Qur'an reads the run of verses together and says all three carry a single affirmation of the truthfulness of the Qur'an and its Prophet. The proof of the message is the majesty of the One who sent it.",
            "bn": "এ আয়াতের ঠিক আগে মক্কার লোকেরা বিদ্রূপ করে বলছিল, মুহাম্মদ ﷺ কুরআন নিজেই বানিয়েছেন। ৩২:৩ আয়াত জবাব দেয়: বরং তা তোমার রবের পক্ষ থেকে আসা সত্য। পরের কথাটি কোনো তাত্ত্বিক তর্কে যায় না, সোজা আকাশের দিকে আঙুল তোলে: আল্লাহই আকাশ ও পৃথিবী সৃষ্টি করেছেন। মাআরিফুল কুরআন আয়াতগুলো একসঙ্গে পড়ে বলে, তিনটি আয়াত মিলে একটাই কথা ঘোষণা করে: কুরআন সত্য, তার নবীও সত্য। বার্তা যে সত্য, তার প্রমাণ যিনি পাঠিয়েছেন তাঁর মহিমা।"
          },
          {
            "en": "Al-Qurtubi catches why the proof is framed as creation. Allah made them know the perfection of His power, he says, so that they would listen to the Qur'an and ponder it. A people who will not credit a book can still look up at a built sky, and the verse walks them from the thing they cannot deny to the Author they keep denying. To create, al-Qurtubi adds, is to originate and bring into being after sheer nothingness, when the thing was not a thing at all.",
            "bn": "প্রমাণটা কেন সৃষ্টির কথা দিয়ে দেওয়া হলো, কুরতুবী তা ধরিয়ে দেন। তাঁর ভাষায়, আল্লাহ তাদের নিজের কুদরতের পূর্ণতা চিনিয়ে দিয়েছেন, যাতে তারা কুরআন শোনে আর তা নিয়ে ভাবে। যে জাতি কিতাব মানতে রাজি নয়, তারাও মাথা তুলে এই গড়া আকাশটা দেখতে পারে। যা অস্বীকার করার উপায় নেই, আয়াত সেখান থেকে তাদের হাত ধরে নিয়ে যায় সেই স্রষ্টার কাছে, যাঁকে তারা বারবার অস্বীকার করে। কুরতুবী আরও বলেন, সৃষ্টি করা মানে একেবারে শূন্য থেকে অস্তিত্বে আনা, যখন জিনিসটা কোনো জিনিসই ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Six Days at All",
          "bn": "ছয় দিন কেন"
        },
        "p": [
          {
            "en": "Then comes a measure that has long occupied the commentators: in six days. Al-Qurtubi lays the readings side by side. These run from Sunday through Friday, he reports, and al-Hasan took them as ordinary days of this world. Ibn Abbas, however, held that each of the six days was itself a span of a thousand years as this world counts years, while ad-Dahhak read the whole as six thousand years, days measured by the reckoning of the Hereafter. The verse fixes the number and leaves the length an open question.",
            "bn": "এরপর আসে একটা মাপ, যা নিয়ে তাফসীরকারেরা দীর্ঘ আলোচনা করেছেন: ছয় দিনে। কুরতুবী বিভিন্ন মত পাশাপাশি রাখেন। তিনি জানান, দিনগুলো রোববার থেকে শুক্রবার পর্যন্ত, আর হাসান এগুলোকে দুনিয়ার সাধারণ দিন ধরেছেন। তবে ইবন আব্বাসের মতে, ছয় দিনের প্রতিটি দিন দুনিয়ার হিসাবে হাজার বছরের সমান। দাহহাক পুরোটাকে ধরেছেন ছয় হাজার বছর, অর্থাৎ আখিরাতের হিসাবে দিন। আয়াত সংখ্যাটা ঠিক করে দেয়, কিন্তু দিনগুলো কত লম্বা, সে প্রশ্ন খোলা রাখে।"
          },
          {
            "en": "Ibn Kathir relays here a narration, recorded by an-Nasai and present in Muslim's collection, that assigns a work of creation to each day, the soil and the mountains and the trees and the rest, and places the rising over the Throne on the seventh day. He does not leave it unexamined. Al-Bukhari, he notes, judged the report defective in his great book of history, holding it more likely to trace back to Kab al-Ahbar than to the Prophet ﷺ, and other masters of hadith agreed. So the article does not rest the meaning of the days upon it, and the dispute over their length stays open.",
            "bn": "এখানে ইবন কাসীর একটি বর্ণনা আনেন, যা নাসাঈ লিপিবদ্ধ করেছেন, মুসলিমের সংকলনেও আছে। বর্ণনাটিতে প্রতিটি দিনের জন্য একেকটি সৃষ্টিকর্ম ঠিক করা আছে: মাটি, পাহাড়, গাছপালা আর বাকি সব। আর আরশে সমুন্নত হওয়াকে রাখা হয়েছে সপ্তম দিনে। তবে ইবন কাসীর বর্ণনাটি যাচাই না করে ছেড়ে দেন না। তিনি জানান, বুখারী তাঁর বড় ইতিহাসগ্রন্থে একে ত্রুটিপূর্ণ বলেছেন। তাঁর মতে এটি নবী ﷺ-এর কথা হওয়ার চেয়ে কাব আল-আহবারের কথা হওয়ার সম্ভাবনাই বেশি, আর হাদিসের অন্য ইমামরাও তাঁর সঙ্গে একমত। তাই এ লেখা দিনগুলোর অর্থ এই বর্ণনার উপর দাঁড় করায় না, আর দিনগুলোর দৈর্ঘ্য নিয়ে মতভেদ খোলাই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Slow, Though He Says Be",
          "bn": "ধীরে, অথচ কুন বললেই হতো"
        },
        "p": [
          {
            "en": "Why unfold creation across days at all, when a word would do? The Muyassar answers that the six days carry a wisdom Allah knows, while He remains able to bring the whole of it into being with the single word Be, and it is. As-Sa'di draws the same contrast: He could have created it in a single instant, yet He is Gentle and Wise, and He chose the measured way instead. A power that can act at once and still declines to is teaching something to everyone who watches.",
            "bn": "একটা কথাতেই যখন হয়ে যেত, তখন সৃষ্টিকে ছয় দিনে ভাগ করে মেলে ধরা কেন? মুয়াসসার জবাব দেয়, এই ছয় দিনে এমন হিকমত আছে যা আল্লাহ জানেন, অথচ তিনি শুধু 'কুন' (হও) বললেই গোটা সৃষ্টি অস্তিত্বে আনতে পারেন, আর তা হয়ে যায়। সা'দীও একই তুলনা টানেন: তিনি চাইলে এক নিমেষেই সৃষ্টি করতে পারতেন, কিন্তু তিনি কোমল ও প্রজ্ঞাময়, তাই ধাপে ধাপে করার পথ বেছে নিয়েছেন। যে শক্তি এক পলকে সব করতে পারে, তবু তা করে না, সে আসলে চেয়ে থাকা প্রত্যেককে কিছু শেখাচ্ছে।"
          },
          {
            "en": "There is mercy in a God who does not rush, and a pattern for the servant who is forever rushing. The same hand that could finish in an instant lets a seed take its season and a child take its years. What the commentators point to is not that Allah is slow but that He is deliberate, and that the very slowness we chafe against in our own lives may be the gentleness this verse is naming. Haste belongs to us; wisdom in timing belongs to Him.",
            "bn": "যে রব তাড়াহুড়ো করেন না, তাঁর মধ্যে আছে রহমত, আর সারাক্ষণ তাড়াহুড়োয় থাকা বান্দার জন্য আছে শিক্ষা। যে হাত এক নিমেষে সব শেষ করতে পারত, সেই হাতই বীজকে তার মৌসুম দেয়, শিশুকে তার বছরগুলো দেয়। তাফসীরকারেরা বোঝাতে চান না যে আল্লাহ ধীর। তাঁরা বোঝান, তিনি প্রতিটি কাজ মেপে মেপে, ভেবেচিন্তে করেন। নিজের জীবনে যে ধীরগতিতে আমরা অস্থির হয়ে উঠি, হয়তো সেটাই সেই কোমলতা, যার কথা এ আয়াত বলছে। তাড়াহুড়ো আমাদের স্বভাব, ঠিক সময়ের হিকমত তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Known, but Not Its How",
          "bn": "জানা, তবু ধরন অজানা"
        },
        "p": [
          {
            "en": "Then He rose over the Throne. Here the believer treads carefully, the way the first generations trod. The Muyassar renders istawa as He ascended and rose high over His Throne, a rising that befits His majesty, given no how and likened to nothing among created things. As-Sa'di says the same in fewer words: a rising that befits His majesty, over the Throne that is the roof of all created things. The attribute is affirmed exactly as Allah affirmed it, and not a step beyond.",
            "bn": "এরপর তিনি আরশে সমুন্নত হলেন। এখানে মুমিন সাবধানে পা ফেলে, যেমন পা ফেলতেন প্রথম যুগের মানুষেরা। মুয়াসসার 'ইসতাওয়া'-র অর্থ করেছে: তিনি তাঁর আরশের উপরে উঠলেন ও সমুন্নত হলেন। এ সমুন্নত হওয়া তাঁর মহিমার উপযোগী। এর ধরন বলা হয় না, সৃষ্টির কোনো কিছুর সঙ্গে এর তুলনাও চলে না। সা'দী অল্প কথায় একই কথা বলেন: তাঁর মহিমার উপযোগী সমুন্নত হওয়া, সেই আরশের উপরে, যা সমস্ত সৃষ্টির ছাদ। আল্লাহ গুণটি যেভাবে জানিয়েছেন, মুমিন ঠিক সেভাবেই মানে, এর বাইরে এক কদমও নয়।"
          },
          {
            "en": "This is the path of Ahl as-Sunnah and the early imams: to affirm the attribute without draining it of meaning and without likening it to creation. Their well-known words, carried down from Imam Malik and his teacher before him, put it precisely: the rising is known in the language, its how is unknown, belief in it is obligatory, and asking how is an innovation. To strip the word of meaning is a mistake, and to picture Allah seated or settled as a body settles is the opposite mistake. The believer keeps the word and refuses both errors.",
            "bn": "আহলুস সুন্নাহ ও প্রথম যুগের ইমামদের পথ এটাই: গুণটিকে অর্থশূন্য না করে, সৃষ্টির সঙ্গে তুলনাও না করে মেনে নেওয়া। ইমাম মালিক ও তাঁর আগে তাঁর উস্তাদ থেকে চলে আসা প্রসিদ্ধ কথাটি বিষয়টা নিখুঁতভাবে বলে দেয়: সমুন্নত হওয়ার অর্থ ভাষায় জানা, এর ধরন অজানা, এতে বিশ্বাস রাখা ফরজ, আর 'কীভাবে' প্রশ্ন করা বিদআত। শব্দটিকে অর্থহীন করে দেওয়া এক ভুল। আল্লাহকে কোনো দেহের মতো বসে থাকা বা থিতু হওয়া কল্পনা করা তার উল্টো ভুল। মুমিন শব্দটি আঁকড়ে ধরে, আর দুটো ভুলই এড়িয়ে চলে।"
          },
          {
            "en": "Later theological schools read the word another way, taking istawa to mean that He prevailed and rose in sovereignty over the Throne. Al-Qurtubi, passing this verse, directs the reader to the long discussion the scholars held over these words, which he set out in full elsewhere. That this interpretation exists among sincere Muslims is simply a fact, and it is held in good faith as a way of guarding Allah above any resemblance to His creation. This article leads with the way of the salaf and names the other reading with respect, without sitting in judgement over a dispute the great scholars themselves carried.",
            "bn": "পরবর্তী কালের কালামশাস্ত্রের ধারাগুলো শব্দটিকে অন্যভাবে বুঝেছে। তাদের মতে 'ইসতাওয়া' মানে তিনি আরশের উপর কর্তৃত্বে প্রবল ও সমুন্নত হলেন। কুরতুবী এ আয়াতে এসে পাঠককে পাঠিয়ে দেন এই শব্দ নিয়ে আলিমদের দীর্ঘ আলোচনার দিকে, যা তিনি অন্য জায়গায় বিস্তারিত লিখেছেন। আন্তরিক মুসলিমদের মধ্যে এই ব্যাখ্যা আছে, এটা সোজা বাস্তবতা। তাঁরা এটা ধরেন সরল নিয়তে, আল্লাহকে সৃষ্টির সব সাদৃশ্য থেকে ঊর্ধ্বে রাখার জন্য। এ লেখা সালাফের পথকে আগে রাখে, আর অন্য ব্যাখ্যাটির কথা বলে সম্মানের সঙ্গে। বড় বড় আলিমরা নিজেরাই যে মতভেদ বহন করে গেছেন, এ লেখা তার বিচারক সাজে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Protector Beside Him",
          "bn": "তিনি ছাড়া কোনো অভিভাবক নেই"
        },
        "p": [
          {
            "en": "From the Throne the verse turns to us: you have, besides Him, no protector. At-Tabari unfolds the word. You have no guardian apart from Him to manage your affair and to defend you against Him, should He intend some harm for you. So take Him, and Him alone, as your protector, at-Tabari urges, and seek His aid in all your affairs; for when He moves to shield you from whoever means you ill, none can overpower Him, and none can turn back what He has willed.",
            "bn": "আরশের কথা থেকে আয়াত আমাদের দিকে ফেরে: তিনি ছাড়া তোমাদের কোনো অভিভাবক নেই। তাবারী শব্দটি খুলে বলেন: তিনি ছাড়া তোমাদের এমন কোনো অভিভাবক নেই, যে তোমাদের কাজ সামলাবে, আর তিনি তোমাদের কোনো ক্ষতি চাইলে তাঁর হাত থেকে বাঁচাবে। তাই তাবারীর তাগিদ: তাঁকে, কেবল তাঁকেই অভিভাবক বানাও, আর সব কাজে তাঁরই সাহায্য চাও। কারণ যে তোমার অনিষ্ট চায়, তিনি যখন তার থেকে তোমাকে আড়াল করতে চান, কেউ তাঁকে হারাতে পারে না, আর তিনি যা চেয়েছেন তা কেউ ফেরাতে পারে না।"
          },
          {
            "en": "Ibn Kathir widens it to the whole of existence: Allah owns the reins of every affair, the Creator and Controller of all things, so His creation has no protector but Him. Al-Qurtubi reads the words against the disbelievers in particular, who will find no protector to fend their punishment off. Set together, the sentence empties every rival throne at once. Whatever you have been counting on to stand between you and the consequence of your deeds, if it is not Allah, it cannot stand there at all.",
            "bn": "ইবন কাসীর কথাটিকে গোটা অস্তিত্বে ছড়িয়ে দেন: প্রতিটি বিষয়ের লাগাম আল্লাহর হাতে, তিনিই সবকিছুর স্রষ্টা ও পরিচালক, তাই তাঁর সৃষ্টির তিনি ছাড়া কোনো অভিভাবক নেই। কুরতুবী কথাটি বিশেষ করে কাফিরদের প্রসঙ্গে পড়েন: তাদের শাস্তি ঠেকানোর মতো কোনো অভিভাবক তারা পাবে না। দুটো মিলিয়ে পড়লে বাক্যটি একসঙ্গে সব প্রতিদ্বন্দ্বী সিংহাসন খালি করে দেয়। নিজের আমলের পরিণতি আর আপনার মাঝখানে দাঁড়াবে ভেবে আপনি যার উপরেই ভরসা করে এসেছেন, সে যদি আল্লাহ না হয়, সেখানে দাঁড়ানোর সাধ্যই তার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Intercession Only by Leave",
          "bn": "সুপারিশ কেবল অনুমতিতে"
        },
        "p": [
          {
            "en": "And no intercessor. This asks for care, because the Qur'an elsewhere affirms that intercession does take place. Ibn Kathir supplies the key in a single clause: there is no intercessor except after His permission. As-Sa'di states the positive side, that to Allah belongs the whole of intercession; it is entirely His to grant. So the verse does not deny that anyone will ever intercede. It denies that anyone intercedes on their own authority, like a patron you could hire against the Judge. The same truth stands in Ayat al-Kursi, 2:255: who can intercede with Him except by His leave?",
            "bn": "আর কোনো সুপারিশকারী নেই। এখানে সতর্কতা দরকার, কারণ কুরআন অন্যত্র জানায় যে সুপারিশ ঘটে বটে। ইবন কাসীর মূল কথাটা এক বাক্যে দিয়ে দেন: তাঁর অনুমতির পরেই কেবল সুপারিশকারী থাকে, এর আগে নয়। সা'দী ইতিবাচক দিকটা বলেন, গোটা সুপারিশ আল্লাহরই, তা দেওয়া পুরোপুরি তাঁর হাতে। তাই আয়াত এটা অস্বীকার করে না যে কেউ কখনো সুপারিশ করবে। এটা অস্বীকার করে যে কেউ নিজের ক্ষমতাবলে সুপারিশ করবে, যেন বিচারকের বিরুদ্ধে ভাড়া করা কোনো উকিল। একই সত্য আছে আয়াতুল কুরসিতে, ২:২৫৫: তাঁর অনুমতি ছাড়া কে তাঁর কাছে সুপারিশ করতে পারে?"
          },
          {
            "en": "The Prophet ﷺ showed how that leave works. He said that every prophet has a supplication that is granted, and that he had chosen to store his own away as intercession for his community on the Day of Resurrection, as al-Bukhari records. Notice the shape of it: the intercession is real and precious, and yet it is a gift the Prophet ﷺ receives and reserves, not a lever he works upon his Lord. Even he whose intercession we long for approaches as a servant who was granted leave, never as a protector set beside God.",
            "bn": "এই অনুমতি কীভাবে কাজ করে, নবী ﷺ নিজেই দেখিয়ে দিয়েছেন। বুখারীর বর্ণনায় তিনি বলেছেন, প্রত্যেক নবীর একটি দোয়া আছে যা কবুল হয়। আর তিনি নিজের দোয়াটি তুলে রেখেছেন কিয়ামতের দিন তাঁর উম্মতের জন্য সুপারিশ হিসেবে। ব্যাপারটা খেয়াল করুন: সুপারিশ সত্যি, আর অনেক দামি। তবু তা এমন এক দান, যা নবী ﷺ পেয়েছেন আর তুলে রেখেছেন। রবের উপর খাটানোর মতো কোনো জোর এটা নয়। যাঁর সুপারিশের জন্য আমরা ব্যাকুল, তিনিও এগিয়ে আসেন অনুমতি পাওয়া বান্দা হিসেবে, আল্লাহর পাশে বসানো কোনো অভিভাবক হিসেবে কখনো নয়।"
          },
          {
            "en": "This keeps both truths intact at once. The door of intercession is not slammed shut, so the believer's hope in the Prophet's ﷺ intercession, and in the mercy of Allah, stands on solid ground. And the seat of ultimate authority stays uncrowded: no saint, no angel, no idol holds a lever over God that He did not hand them. Fear and hope run to the very same address. You do not bribe a broker to reach Him; you ask Him directly, who needs no permission from any to give.",
            "bn": "এভাবে দুটো সত্যই একসঙ্গে অটুট থাকে। সুপারিশের দরজা বন্ধ করে দেওয়া হয়নি, তাই নবী ﷺ-এর সুপারিশ আর আল্লাহর রহমতের উপর মুমিনের আশা শক্ত মাটিতে দাঁড়িয়ে আছে। আবার চূড়ান্ত ক্ষমতার আসনে আর কারও জায়গা নেই: কোনো অলি, কোনো ফেরেশতা, কোনো মূর্তির হাতে আল্লাহর উপর এমন কোনো জোর নেই, যা তিনি নিজে তাদের দেননি। ভয় আর আশা দুটোই ছুটে যায় একই ঠিকানায়। তাঁর কাছে পৌঁছাতে কোনো দালালকে ঘুষ দিতে হয় না। সরাসরি তাঁর কাছেই চান, যিনি দিতে কারও অনুমতির মুখাপেক্ষী নন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question at the Close",
          "bn": "শেষের সেই প্রশ্ন"
        },
        "p": [
          {
            "en": "So will you not take heed? At-Tabari hears in the closing question a command dressed as an appeal: reflect, O people, until you know that besides Him you have no protector and no intercessor, and then give Him alone your worship and cast away the rivals you have set beside Him. Al-Qurtubi points the reflection toward His power and the things He has made. The verse has walked from the widest sky down to the quietest corner of the heart, and it ends by asking that heart to draw the only honest conclusion.",
            "bn": "তবে কি তোমরা উপদেশ নেবে না? তাবারী শেষের এই প্রশ্নে শুনতে পান অনুরোধের মোড়কে একটা আদেশ: হে মানুষ, ভেবে দেখো, যতক্ষণ না বুঝতে পারো যে তিনি ছাড়া তোমাদের কোনো অভিভাবক নেই, কোনো সুপারিশকারীও নেই। তারপর শুধু তাঁরই ইবাদত করো, আর তাঁর পাশে যাদের দাঁড় করিয়েছ তাদের ছুড়ে ফেলো। কুরতুবী এই ভাবনাকে নিয়ে যান তাঁর কুদরত আর তাঁর সৃষ্টির দিকে। আয়াতটি সবচেয়ে বিশাল আকাশ থেকে নেমে এসেছে হৃদয়ের সবচেয়ে নিরিবিলি কোণে, আর শেষে সেই হৃদয়কে বলছে একমাত্র সৎ সিদ্ধান্তটায় পৌঁছাতে।"
          },
          {
            "en": "As-Sa'di gathers the whole verse into a single argument. The Maker of the heavens and the earth, risen over the mighty Throne, who alone arranges your affairs and takes you into His care, is the One who deserves every kind of worship. The shape of it is a proof, not a mood: because He created, because He is above all, because He alone protects and alone permits intercession, therefore worship belongs to Him by right. To grasp the first half of the verse and still divide your worship is to have read it and not taken heed.",
            "bn": "সা'দী গোটা আয়াতকে এক যুক্তিতে জড়ো করেন। আকাশ ও পৃথিবীর স্রষ্টা, মহান আরশের উপরে সমুন্নত, যিনি একাই তোমাদের কাজকর্ম সাজান আর তোমাদের নিজ তত্ত্বাবধানে নেন, তিনিই একমাত্র সত্তা যিনি সব ধরনের ইবাদতের যোগ্য। এর গড়নটা একটা প্রমাণ, কোনো মেজাজ নয়: যেহেতু তিনি সৃষ্টি করেছেন, যেহেতু তিনি সবকিছুর ঊর্ধ্বে, যেহেতু তিনিই একা রক্ষা করেন আর একাই সুপারিশের অনুমতি দেন, সেহেতু ইবাদত তাঁরই প্রাপ্য। আয়াতের প্রথমার্ধ বুঝেও যদি কেউ নিজের ইবাদত ভাগ করে, তবে সে পড়েছে কিন্তু উপদেশ নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Under His Throne",
          "bn": "তাঁর আরশের নিচে জীবন"
        },
        "p": [
          {
            "en": "What does this change on an ordinary Tuesday? A heart that truly settles this verse stops shopping for protectors. It carries its fear, its debt, its illness, its unspoken dread straight to the One above the Throne, having understood that every lesser door opens only onto His. It stops arranging intercessors and leverage, and begins to ask, plainly and directly, of the Lord who needs no middleman. The majesty at the start of the verse is not cold. It is the very thing that makes the invitation at its end safe to accept.",
            "bn": "রোজকার সাধারণ একটা দিনে এ আয়াত কী বদলায়? যে হৃদয় সত্যিই এ আয়াত মেনে নেয়, সে আর অভিভাবক খুঁজে বেড়ায় না। নিজের ভয়, ঋণ, অসুখ, মুখে না আনা আতঙ্ক সে সোজা নিয়ে যায় আরশের উপরে যিনি আছেন তাঁর কাছে। কারণ সে বুঝে গেছে, ছোট ছোট সব দরজা শেষ পর্যন্ত তাঁর দরজাতেই গিয়ে খোলে। সে সুপারিশকারী আর তদবির জোগাড় করা ছেড়ে দেয়, আর সরাসরি, সহজ ভাষায় চাইতে শুরু করে সেই রবের কাছে, যাঁর কাছে যেতে কোনো দালাল লাগে না। আয়াতের শুরুর মহিমা শীতল কিছু নয়। ওই মহিমার কারণেই শেষের আহ্বানে নিশ্চিন্তে সাড়া দেওয়া যায়।"
          },
          {
            "en": "A final word on how this verse was handled above. The rising of Allah over His Throne is a matter of creed, and creed is held here as the scholars of the ummah have held it: the attribute affirmed, its how left to Allah, and the interpretive reading noted with respect. None of this is a charge against any Muslim who holds that reading in good faith. On this, as on the Throne itself, the safest place for the heart is to affirm what Allah has said and to leave the how to Him.",
            "bn": "উপরে এ আয়াত নিয়ে যেভাবে আলোচনা হলো, সে বিষয়ে শেষ একটা কথা। আল্লাহর আরশে সমুন্নত হওয়া আকিদার বিষয়। এখানে আকিদা সেভাবেই ধরা হয়েছে, যেভাবে উম্মাহর আলিমরা ধরে এসেছেন: গুণটি মেনে নেওয়া, এর ধরন আল্লাহর উপর ছেড়ে দেওয়া, আর ব্যাখ্যাভিত্তিক মতটির কথা সম্মানের সঙ্গে বলা। যে মুসলিম সরল নিয়তে সেই মত ধরেন, এর কোনো কথাই তাঁর বিরুদ্ধে অভিযোগ নয়। আরশের বিষয়ে যেমন, এ বিষয়েও হৃদয়ের সবচেয়ে নিরাপদ জায়গা হলো: আল্লাহ যা বলেছেন তা মেনে নেওয়া, আর ধরনটা তাঁর উপর ছেড়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "32:5": {
    "sections": [
      {
        "h": {
          "en": "After the Throne, the Arranging",
          "bn": "আরশের পরে পরিচালনা"
        },
        "p": [
          {
            "en": "Yudabbiru al-amra mina s-sama'i ila l-ard: He arranges the affair from the heaven to the earth. The sentence runs on from 32:4, where Allah created the heavens and the earth, rose over the Throne, and left the listener no protector or intercessor besides Him. Now the passage shows Him governing what He made, and 32:6 seals it: that is the Knower of the unseen and the witnessed, the Mighty, the Merciful. At-Tabari's paraphrase: it is Allah who arranges the affair of His creation.",
            "bn": "ইউদাব্বিরুল আমরা মিনাস সামা-ই ইলাল আরদ: তিনি আকাশ থেকে পৃথিবী পর্যন্ত সব বিষয় পরিচালনা করেন। বাক্যটি এসেছে ৩২:৪ থেকে। সেখানে আল্লাহ আকাশমণ্ডলী ও পৃথিবী সৃষ্টি করে আরশে সমুন্নত হয়েছেন, আর বলে দিয়েছেন, তিনি ছাড়া শ্রোতার কোনো অভিভাবক নেই, সুপারিশকারীও নেই। এবার দেখানো হচ্ছে, নিজের সৃষ্টিকে তিনি কীভাবে চালান। ৩২:৬ কথাটা পূর্ণ করে: তিনিই অদৃশ্য ও দৃশ্যমানের জ্ঞাতা, মহাপরাক্রমশালী, পরম দয়ালু। তাবারীর ব্যাখ্যায়: আল্লাহই তাঁর সৃষ্টির সব বিষয় পরিচালনা করেন।"
          },
          {
            "en": "The commentators gloss the verb briefly. Al-Baghawi says He makes the affair firm and sends down al-qada' wa-l-qadar, the decree and its measure; al-Qurtubi gives that sending down as the saying of Ibn Abbas. Both add, under it is said, that what descends is the revelation, coming down with Jibril (AS). The Muyassar widens it to the affair of all created things. Tadbir's root in dubur, and al-Qurtubi's angel list on 10:3, are left to that verse's article.",
            "bn": "তাফসীরকারেরা ক্রিয়াটির অর্থ বলেন অল্প কথায়। বাগাভী বলেন, তিনি বিষয়টিকে সুদৃঢ় করেন এবং কাযা ও কদর, অর্থাৎ ফয়সালা ও তার পরিমাপ, নাযিল করেন। কুরতুবী এই কথাটি ইবন আব্বাস (রাঃ)-এর বক্তব্য হিসেবে আনেন। দুজনেই 'বলা হয়' বলে আরেকটি মত যোগ করেন: যা নেমে আসে তা ওহী, যা নামে জিবরীল (আঃ)-এর সঙ্গে। মুয়াসসার পরিসরটা বড় করে দেখে: সমস্ত সৃষ্টির বিষয়। দুবুর থেকে তাদবীর শব্দের উৎপত্তি আর ১০:৩ আয়াতে কুরতুবীর ফেরেশতা-তালিকা রইল সেই আয়াতের প্রবন্ধের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Raising Some, Lowering Others",
          "bn": "কাউকে ওঠান, কাউকে নামান"
        },
        "p": [
          {
            "en": "As-Sa'di will not narrow al-amr. It is the command of qadar and the command of shar', of decree and of law, and He alone arranges all of it. Through these arrangements, he writes, He makes happy and makes wretched, enriches and impoverishes, gives might and abases, honours and disgraces, raises some peoples and lowers others, and sends down provision. The list repays a slow reading: wealth and want, standing and humiliation, the rise of one people and the fall of another, all inside a single verb whose subject is Allah.",
            "bn": "সা'দী আল-আমরকে সংকীর্ণ করেন না। তাঁর মতে এতে আছে কদরের আদেশ আর শরীয়তের আদেশ, অর্থাৎ তাকদীর ও বিধান, আর এর সবকিছুর পরিচালনা একা তাঁরই হাতে। সা'দী লেখেন, এসব ব্যবস্থা দিয়েই তিনি কাউকে সৌভাগ্যবান করেন, কাউকে হতভাগা; কাউকে ধনী করেন, কাউকে অভাবী; কাউকে ইজ্জত দেন, কাউকে লাঞ্ছিত করেন; কাউকে সম্মান দেন, কাউকে হেয় করেন; কোনো কোনো জাতিকে উপরে তোলেন, অন্যদের নামিয়ে দেন; আর রিজিক নাযিল করেন। তালিকাটা ধীরে পড়ার মতো। সচ্ছলতা আর অভাব, মর্যাদা আর অপমান, একটি জাতির উত্থান আর আরেকটির পতন, সবই একটিমাত্র ক্রিয়ার ভেতরে, যার কর্তা আল্লাহ।"
          },
          {
            "en": "Ibn Kathir follows the descent to its full depth: His command comes down from the highest heavens to the furthest bounds of the seventh earth, as in 65:12, where the command descends among the heavens and the earths. Then the return: deeds are raised to their register above the lowest heaven. As-Sa'di has the same two movements, the affair coming down from Him and ascending to Him. The law-and-decree pairing is drawn out in the article on 65:12.",
            "bn": "ইবন কাসীর নেমে আসার পথটা শেষ পর্যন্ত অনুসরণ করেন: তাঁর আদেশ সর্বোচ্চ আসমান থেকে নেমে আসে সপ্তম জমিনের শেষ সীমা পর্যন্ত, যেমন ৬৫:১২ আয়াতে আদেশ আসমানগুলো আর জমিনগুলোর মাঝে নেমে আসে। তারপর ফেরার পালা: আমলগুলো তুলে নেওয়া হয় নিকটতম আসমানের উপরে তাদের দফতরে। সা'দীর কথাতেও একই দুটি গতি: বিষয়টি তাঁর কাছ থেকে নামে, আবার তাঁরই দিকে ওঠে। শরীয়ত আর তাকদীরের এই জোড়ার বিস্তারিত আলোচনা আছে ৬৫:১২ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Four Charged With the World",
          "bn": "দুনিয়ার দায়িত্বে চারজন"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays, through 'Amr ibn Murra, a saying of 'Abd ar-Rahman ibn Sabit: four arrange the affair of this world. Jibril is entrusted with the winds and the armies, Mika'il with the rain and the water, and the angel of death with taking the souls, while Israfil comes down to them with the command. Al-Qurtubi gives it as Ibn Sabit's own words, not as a hadith, and it differs from his list on 10:3, where Jibril carries revelation and Israfil the Trumpet; each is kept as given.",
            "bn": "কুরতুবী আমর ইবন মুররার সূত্রে আবদুর রহমান ইবন সাবিতের একটি কথা উদ্ধৃত করেন: দুনিয়ার বিষয় পরিচালনা করেন চারজন। জিবরীলের দায়িত্বে বাতাস ও বাহিনী, মীকাঈলের দায়িত্বে বৃষ্টি ও পানি, মৃত্যুর ফেরেশতার দায়িত্বে রূহ কবজ করা। আর ইসরাফীল আদেশ নিয়ে তাঁদের কাছে নেমে আসেন। কুরতুবী এটি এনেছেন ইবন সাবিতের নিজের কথা হিসেবে, হাদীস হিসেবে নয়। ১০:৩ আয়াতে তাঁর দেওয়া তালিকা থেকে এটি আলাদা, সেখানে জিবরীল ওহী বহন করেন আর ইসরাফীল শিঙার দায়িত্বে। দুটি তালিকাই রাখা হলো যেভাবে তিনি দিয়েছেন।"
          },
          {
            "en": "He then records, under it is said, a layered picture. The Throne is the place of arranging, tadbir; below the Throne is the place of detailing, tafsil; and below the heavens is the place of turning about, tasrif. For the first two he cites 13:2, where Allah rises over the Throne, arranges the affair and details the signs; for the third, 25:50: We have turned it about among them that they might remember. He reports the picture without arguing for it.",
            "bn": "এরপর তিনি 'বলা হয়' বলে একটি স্তরে স্তরে সাজানো ছবি তুলে ধরেন। আরশ হলো পরিচালনার স্থান, তাদবীর। আরশের নিচে বিশদ বিবরণের স্থান, তাফসীল। আর আসমানগুলোর নিচে ঘুরিয়ে ফিরিয়ে বণ্টনের স্থান, তাসরীফ। প্রথম দুটির জন্য তিনি ১৩:২ উদ্ধৃত করেন, যেখানে আল্লাহ আরশে সমুন্নত হন, বিষয় পরিচালনা করেন এবং নিদর্শনগুলো বিশদ করেন। তৃতীয়টির জন্য আনেন ২৫:৫০: আমি তা তাদের মাঝে ঘুরিয়ে ফিরিয়ে দিয়েছি, যাতে তারা উপদেশ নেয়। ছবিটি তিনি বর্ণনা করেন, এর পক্ষে যুক্তি দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Climbs, and Toward Where",
          "bn": "কে ওঠে, কোন দিকে ওঠে"
        },
        "p": [
          {
            "en": "Thumma ya'ruju ilayh: then it ascends to Him. Who or what climbs? Al-Qurtubi gathers the answers. For Yahya ibn Sallam it is Jibril, rising to the heaven after bringing down the revelation; for an-Naqqash, the angel who arranges the affair; for Ibn Shajara, the news of the people of the earth, carried up by angels. Al-Baghawi has Jibril ascend with the command. On these readings, al-Qurtubi notes, the verb's subject is an angel left unnamed because the sense supplies him; 70:4 names the angels outright.",
            "bn": "সুম্মা ইয়া'রুজু ইলাইহি: তারপর তা তাঁর দিকে উঠে যায়। কে বা কী ওঠে? কুরতুবী উত্তরগুলো এক জায়গায় আনেন। ইয়াহইয়া ইবন সাল্লামের মতে তিনি জিবরীল, যিনি ওহী নিয়ে নামার পর আবার আসমানে ওঠেন। নাক্কাশের মতে সেই ফেরেশতা, যিনি বিষয় পরিচালনা করেন। ইবন শাজারার মতে পৃথিবীবাসীর খবরাখবর, যা ফেরেশতারা বহন করে নিয়ে যান। বাগাভীর বর্ণনায় জিবরীল আদেশ নিয়ে ওপরে যান। কুরতুবী লক্ষ করেন, এসব মতে ক্রিয়ার কর্তা একজন ফেরেশতা, যাঁর নাম নেওয়া হয়নি, কারণ অর্থ থেকেই তা বোঝা যায়। ৭০:৪ আয়াতে ফেরেশতাদের কথা সরাসরিই এসেছে।"
          },
          {
            "en": "Ilayhi, to Him, has its own range. Al-Qurtubi lets the pronoun return to the heaven, in the dialect that treats that word as masculine; or to the angel's own station; or to the name of Allah, meaning the place in which He has settled it. On that last reading, returning to Allah is returning to the heaven, to Sidrat al-Muntaha, to which rises what is taken up from the earth and from which descends what comes down. The sense, he says, is established in Sahih Muslim; the lote tree is treated under 53:14.",
            "bn": "ইলাইহি, তাঁর দিকে: এ শব্দ নিয়েও একাধিক মত। কুরতুবীর মতে সর্বনামটি ফিরতে পারে আসমানের দিকে, সেই উপভাষা অনুযায়ী যেখানে শব্দটি পুংলিঙ্গ; কিংবা ফেরেশতার নিজের অবস্থানের দিকে; কিংবা আল্লাহর নামের দিকে, অর্থাৎ সেই স্থান যেখানে তিনি তাকে স্থির করেছেন। শেষ মতটি ধরলে আল্লাহর দিকে ফেরা মানে আসমানের দিকে ফেরা, সিদরাতুল মুনতাহার দিকে। পৃথিবী থেকে যা তুলে নেওয়া হয় তা সেখানেই ওঠে, আর যা নিচে নামে তা সেখান থেকেই নামে। তিনি বলেন, এর মর্ম সহীহ মুসলিমে প্রমাণিত। সিদরাতুল মুনতাহার আলোচনা আছে ৫৩:১৪ আয়াতের প্রবন্ধে।"
          },
          {
            "en": "Al-Baghawi glosses ilayhi simply as to Allah, adding under it is said the place of the angel whom Allah commanded to ascend there. Al-Qurtubi records two variant readings without comment: Ibn Abi 'Abla's yu'raju, in the passive, it is made to ascend; and ya'uddun, with ya', so that the verse speaks of what they count rather than what you count.",
            "bn": "বাগাভী ইলাইহির অর্থ সোজাসুজি বলেন, আল্লাহর দিকে। আর 'বলা হয়' বলে যোগ করেন: সেই ফেরেশতার স্থানের দিকে, যাঁকে আল্লাহ সেখানে উঠতে আদেশ করেছেন। কুরতুবী কোনো মন্তব্য ছাড়াই দুটি কিরাআত উল্লেখ করেন। ইবন আবী আবলা পড়েছেন ইউ'রাজু, কর্মবাচ্যে: তাকে উঠিয়ে নেওয়া হয়। আর ইয়া অক্ষর দিয়ে ইয়াউদ্দূন পড়াও হয়েছে, তখন অর্থ দাঁড়ায় 'তোমরা যা গোনো'র বদলে 'তারা যা গোনে'।"
          }
        ]
      },
      {
        "h": {
          "en": "Five Readings of One Day",
          "bn": "এক দিনের পাঁচ ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Fi yawmin kana miqdaruhu alfa sanatin mimma ta'uddun: in a day whose measure is a thousand years of what you count. At-Tabari says the interpreters differed over what is meant, and sets out five views. In the first, the affair comes down and goes back up within a single day of ours, and that day's journey measures a thousand years: 500 from heaven to earth and 500 back. He gives it from Mujahid through Layth, and from Qatada through Sa'id.",
            "bn": "ফী ইয়াওমিন কানা মিকদারুহু আলফা সানাতিম মিম্মা তাউদ্দূন: এমন এক দিনে, যার পরিমাপ তোমাদের গণনার হাজার বছর। তাবারী বলেন, এর অর্থ নিয়ে তাফসীরবিদদের মধ্যে মতভেদ হয়েছে, আর তিনি পাঁচটি মত সাজিয়ে দেন। প্রথম মতে বিষয়টি আমাদের একটি দিনের মধ্যেই নামে এবং আবার উপরে ফিরে যায়। সেই দিনের যাত্রার পরিমাপ হাজার বছর: আকাশ থেকে পৃথিবী ৫০০, আর ফেরার পথে ৫০০। তিনি এ মত এনেছেন লাইসের সূত্রে মুজাহিদ থেকে, আর সাঈদের সূত্রে কাতাদা থেকে।"
          },
          {
            "en": "Qatada's wording through Ma'mar is the most vivid: the affairs come down and go up in a single day whose measure is a thousand years, 500 until it descends and 500 until it ascends. Ibn Abbas, through 'Ikrima, says in one of these days of yours, the road between heaven and earth being 500 years. Ad-Dahhak, through Juwaybir, has the angels go up and come down in one of our days, a journey of a thousand years. All keep the day ours and give the thousand years to the road.",
            "bn": "মা'মারের সূত্রে কাতাদার ভাষ্য সবচেয়ে জীবন্ত: বিষয়গুলো একটি দিনেই নামে আর ওঠে, যার পরিমাপ হাজার বছর, নামতে ৫০০, উঠতে ৫০০। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেন, তোমাদের এই দিনগুলোর একটিতে, আর আকাশ ও পৃথিবীর মাঝের পথ ৫০০ বছরের। জুওয়াইবিরের সূত্রে দাহহাকের বর্ণনায় ফেরেশতারা আমাদের একটি দিনেই ওঠেন আর নামেন, আর সে পথ হাজার বছরের। সবার কথাতেই দিনটা আমাদের দিন, আর হাজার বছর হলো পথের দৈর্ঘ্য।"
          },
          {
            "en": "The second view takes the day as one of the six in which Allah created the heavens and the earth, each like a thousand years of your counting; at-Tabari gives it from Ibn Abbas through Simak and 'Ikrima, and from ad-Dahhak, and those days are discussed under 32:4. The third keeps the day in this world: the angels ascend to Him in a day of a thousand years. Ibn Abbas says, through 'Ali ibn Abi Talha, this is in this world; 'Ikrima, through Simak, that between heaven and earth is a thousand years' journey.",
            "bn": "দ্বিতীয় মতে দিনটি সেই ছয়টি দিনের একটি, যেগুলোতে আল্লাহ আকাশমণ্ডলী ও পৃথিবী সৃষ্টি করেছেন, আর প্রতিটি দিন তোমাদের গণনার হাজার বছরের মতো। তাবারী এ মত এনেছেন সিমাক ও ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে, আর দাহহাক থেকে। ওই দিনগুলোর আলোচনা আছে ৩২:৪ আয়াতের প্রবন্ধে। তৃতীয় মত দিনটিকে দুনিয়াতেই রাখে: ফেরেশতারা হাজার বছর পরিমাপের এক দিনে তাঁর দিকে ওঠেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, এটা দুনিয়ার কথা। সিমাকের সূত্রে ইকরিমা বলেন, আকাশ ও পৃথিবীর মাঝে হাজার বছরের পথ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand Years Decreed at Once",
          "bn": "এক দফায় হাজার বছরের ফয়সালা"
        },
        "p": [
          {
            "en": "The same names, Ibn Abbas, 'Ikrima and ad-Dahhak, thus stand behind more than one view, each through a different chain. The fourth view moves the thousand years from the road to the decree. Through Ibn Jurayj, Mujahid says: He decrees the affair of everything for a thousand years and hands it to the angels, then, when those years have passed, for another thousand, and so on forever. The day, he says, is that Be is said to what is handed over, and it is; but He called it a day.",
            "bn": "এভাবে একই নামগুলো, ইবন আব্বাস (রাঃ), ইকরিমা আর দাহহাক, একটির বেশি মতের পেছনে আছেন, প্রতিবার ভিন্ন সনদে। চতুর্থ মত হাজার বছরকে পথ থেকে সরিয়ে ফয়সালার মধ্যে নিয়ে যায়। ইবন জুরাইজের সূত্রে মুজাহিদ বলেন: তিনি হাজার বছরের জন্য সবকিছুর বিষয় ফয়সালা করে ফেরেশতাদের হাতে তুলে দেন। সেই বছরগুলো পেরিয়ে গেলে আরও হাজার বছরের ফয়সালা, আর এভাবেই চিরকাল। তিনি বলেন, দিন মানে হলো, যা তুলে দেওয়া হয় তাকে বলা হয় 'হও', আর তা হয়ে যায়। কিন্তু তিনি একে দিন নাম দিয়েছেন।"
          },
          {
            "en": "Of 22:47, a day with your Lord is like a thousand years of what you count, Mujahid said: it is the very same. Al-Qurtubi gives Mujahid's picture too and ties it to grammar: on this view the pronoun of miqdaruhu, its measure, returns to the arranging; others return it to the ascent. The fifth view, from Ibn Zayd citing some of the people of knowledge, makes the thousand years the length of the climb alone, from the earth until the ascent reaches its end.",
            "bn": "২২:৪৭ আয়াতে আছে, তোমার রবের কাছে এক দিন তোমাদের গণনার হাজার বছরের মতো। এ আয়াত সম্পর্কে মুজাহিদ বলেন: দুটো হুবহু একই। কুরতুবীও মুজাহিদের এই ছবি এনেছেন এবং একে ব্যাকরণের সঙ্গে জুড়েছেন: এ মতে মিকদারুহু, অর্থাৎ তার পরিমাপ, শব্দের সর্বনাম ফেরে পরিচালনার দিকে। কেউ কেউ তা ফেরান ওঠার দিকে। পঞ্চম মত ইবন যায়দের, যিনি কয়েকজন আলিমের কথা উদ্ধৃত করেন: হাজার বছর শুধু ওঠার দৈর্ঘ্য, পৃথিবী থেকে শুরু করে আরোহণ শেষ সীমায় পৌঁছা পর্যন্ত।"
          },
          {
            "en": "Having laid out the five, at-Tabari gives his preference: the first. The day's measure, in the affair's descent to the earth and its ascent to Him, is a thousand years of your days, 500 down and 500 up. His reason is brief: it is the most apparent of the verse's meanings and the closest to the plain wording of the revelation. Al-Qurtubi, through al-Mahdawi, records the same as at-Tabari's choice.",
            "bn": "পাঁচটি মত সাজানোর পর তাবারী নিজের পছন্দ জানান: প্রথমটি। বিষয়টির পৃথিবীতে নামা আর তাঁর দিকে ওঠা মিলিয়ে সেই দিনের পরিমাপ তোমাদের দিনের হিসাবে হাজার বছর, নামতে ৫০০, উঠতে ৫০০। কারণটা তিনি বলেন সংক্ষেপে: এটাই আয়াতের সবচেয়ে স্পষ্ট অর্থ, আর অবতীর্ণ বাণীর বাহ্যিক শব্দের সবচেয়ে কাছাকাছি। কুরতুবী মাহদাভীর সূত্রে জানান, এটাই তাবারীর গৃহীত মত।"
          }
        ]
      },
      {
        "h": {
          "en": "Crossed in an Eye's Blink",
          "bn": "চোখের পলকে পার"
        },
        "p": [
          {
            "en": "Al-Qurtubi reports from Ibn Abbas that the road would take a thousand years if anyone but the angel travelled it, and adds from az-Zamakhshari that Jibril, by the speed of his going, crosses it in one of our days. Al-Baghawi agrees: a son of Adam would need a thousand years, while the angels cross it in a single day. Ibn Kathir reports from Mujahid, Qatada and ad-Dahhak that the angel's descent is a 500-year journey and his ascent the same, but he crosses it in the blink of an eye.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, ফেরেশতা ছাড়া অন্য কেউ এ পথে চললে লাগত হাজার বছর। সঙ্গে যামাখশারী থেকে যোগ করেন, জিবরীল তাঁর চলার গতির কারণে তা আমাদের একটি দিনেই পার হয়ে যান। বাগাভীও একমত: আদমসন্তানের লাগত হাজার বছর, অথচ ফেরেশতারা তা পার হন এক দিনে। ইবন কাসীর মুজাহিদ, কাতাদা ও দাহহাক থেকে বর্ণনা করেন, ফেরেশতার নামা ৫০০ বছরের পথ, ওঠাও তত, কিন্তু তিনি তা পার হন চোখের পলকে।"
          },
          {
            "en": "As-Sa'di closes the gap further: the affair ascends to Him and reaches Him in an instant. The figures themselves vary. Al-Qurtubi notes, through al-Mawardi, that by Qatada and as-Suddi the descent is 500 years and the ascent 500, while by Ibn Abbas and ad-Dahhak each is a thousand. So Ibn Abbas, given 500 each way through 'Ikrima, is given a thousand each way here. Ibn Kathir puts the lowest heaven 500 years' journey from the earth, and its thickness at 500 more.",
            "bn": "সা'দী দূরত্বটা আরও ছোট করে আনেন: বিষয়টি তাঁর দিকে ওঠে এবং মুহূর্তের মধ্যে তাঁর কাছে পৌঁছে যায়। সংখ্যাগুলো অবশ্য সব বর্ণনায় এক নয়। কুরতুবী মাওয়ারদীর সূত্রে জানান, কাতাদা ও সুদ্দীর মতে নামা ৫০০ বছর, ওঠা ৫০০। আর ইবন আব্বাস (রাঃ) ও দাহহাকের মতে দুটোই হাজার বছর করে। অর্থাৎ ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর নামে প্রতি দিকে ৫০০, আর এখানে প্রতি দিকে হাজার। ইবন কাসীর বলেন, নিকটতম আসমান পৃথিবী থেকে ৫০০ বছরের পথ দূরে, আর তার পুরুত্ব আরও ৫০০ বছর।"
          },
          {
            "en": "Then the word day itself. Al-Qurtubi says it names a span measured at a thousand of the world's years, not a daytime held between two nights, for that is not how things are with Allah. The Arabs call an era a day, he notes, citing a poet: two days, a day of assemblies and councils, and a day of journeying against the enemy. The poet did not mean two particular days, he explains, but that his people's time fell into two halves, each called a day.",
            "bn": "এবার 'দিন' শব্দটি নিজেই। কুরতুবী বলেন, এখানে দিন মানে দুনিয়ার হাজার বছরে মাপা একটি কাল, দুই রাতের মাঝখানের দিনের আলোটুকু নয়, কারণ আল্লাহর কাছে ব্যাপারটা তেমন নয়। তিনি জানান, আরবরা যুগকেও দিন বলে, আর একজন কবির পঙক্তি আনেন: দুটি দিন, একটি দিন সভা আর মজলিসের, আরেকটি দিন শত্রুর দিকে যাত্রার। তিনি ব্যাখ্যা করেন, কবি নির্দিষ্ট দুটি দিন বোঝাননি। বোঝাতে চেয়েছেন, তাঁদের সময় দুই ভাগে বিভক্ত, আর প্রতিটি ভাগকে তিনি দিন বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Stopping Where Knowledge Stops",
          "bn": "জ্ঞান যেখানে থামে"
        },
        "p": [
          {
            "en": "A further reading sets the verse at the end of time. Al-Baghawi reports from some that He arranges the affair for the length of the world's days; then, once the world has passed away and the rule of rulers has ceased, the affair returns to Him on a day whose measure is a thousand years, the Day of Resurrection. Al-Qurtubi gives the same under it is said, and another view besides: He arranges this world until the Hour, then the affair rises to Him and He judges it.",
            "bn": "আরেকটি ব্যাখ্যা আয়াতটিকে সময়ের শেষ প্রান্তে নিয়ে যায়। বাগাভী কারও কারও থেকে বর্ণনা করেন: দুনিয়া যতদিন আছে, তিনি বিষয় পরিচালনা করেন। তারপর দুনিয়া ধ্বংস হলে, শাসকদের শাসন থেমে গেলে, বিষয়টি তাঁর কাছে ফিরে যায় এমন এক দিনে, যার পরিমাপ হাজার বছর। সেটি কিয়ামতের দিন। কুরতুবীও 'বলা হয়' বলে একই কথা আনেন, সঙ্গে আরেকটি মতও: তিনি কিয়ামত পর্যন্ত দুনিয়া পরিচালনা করেন, তারপর বিষয়টি তাঁর দিকে ওঠে, আর তিনি তার ফয়সালা করেন।"
          },
          {
            "en": "Set beside 70:4, where the angels' day of ascent measures fifty thousand years, the verse raises an obvious question, and al-Qurtubi calls the pairing a difficulty. 'Abdullah ibn Fayruz ad-Daylami asked Ibn Abbas about both verses, and he declined to explain them; that answer, and others' reconciliations, are in the article on 70:4. Al-Qurtubi adds the sequel. Sa'id ibn al-Musayyib, asked the same, said: I do not know. Told of Ibn Abbas's reply, he said: this is Ibn Abbas; he guarded against speaking on it, and he knows more than me.",
            "bn": "৭০:৪ আয়াতে ফেরেশতাদের ওঠার দিনের পরিমাপ পঞ্চাশ হাজার বছর। দুটো আয়াত পাশাপাশি রাখলে প্রশ্নটা আপনিই ওঠে, আর কুরতুবী এ জোড়াকে কঠিন জট বলেন। আবদুল্লাহ ইবন ফাইরুয দাইলামী দুটো আয়াত সম্পর্কেই ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করেছিলেন, আর তিনি এর ব্যাখ্যা দিতে রাজি হননি। সেই জবাব আর অন্যদের সমন্বয়ের চেষ্টা আছে ৭০:৪ আয়াতের প্রবন্ধে। কুরতুবী এখানে পরের ঘটনাটি যোগ করেন। সাঈদ ইবনুল মুসাইয়িবকে একই প্রশ্ন করা হলে তিনি বলেন: আমি জানি না। ইবন আব্বাস (রাঃ)-এর জবাব শুনে তিনি বলেন: ইনি ইবন আব্বাস, এ বিষয়ে কথা বলা থেকে তিনি বিরত থেকেছেন, অথচ তিনি আমার চেয়ে বেশি জানেন।"
          },
          {
            "en": "No tafsir fetched for this verse attaches a sound hadith to it. Al-Qurtubi ends with a report from Abu Hurayra, raised to the Prophet ﷺ, on the vast stature of an angel sent to him, but names no collection and gives no grading, so it is only mentioned here. Ibn Kathir, reading the verse with 32:6, says the One who arranges all this sees what His servants do, and all their deeds, great and small, ascend to Him. The arranging comes down; the record goes up. Between the two runs a life.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। কুরতুবী শেষে আবূ হুরায়রা (রাঃ) থেকে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, তাঁর কাছে পাঠানো এক ফেরেশতার বিশাল আকৃতি নিয়ে। কিন্তু তিনি কোনো হাদীসগ্রন্থের নাম বা মান উল্লেখ করেননি, তাই এখানে শুধু উল্লেখটুকুই রইল। ইবন কাসীর আয়াতটি ৩২:৬-এর সঙ্গে মিলিয়ে পড়ে বলেন, যিনি এসব পরিচালনা করেন, তিনি বান্দাদের সব কাজ দেখেন, আর তাদের ছোট-বড় সব আমল তাঁর দিকে ওঠে। ব্যবস্থা নেমে আসে, হিসাব উঠে যায়। এ দুইয়ের মাঝখান দিয়ে বয়ে চলে একটি জীবন।"
          }
        ]
      }
    ]
  },
  "32:7": {
    "sections": [
      {
        "h": {
          "en": "A Sentence Already Running",
          "bn": "আগে থেকে চলা এক বাক্য"
        },
        "p": [
          {
            "en": "Alladhi ahsana kulla shay'in khalaqahu: who made well everything He created. The verse opens with a relative pronoun, so it carries on a sentence already under way. 32:4 began with Allah, who created the heavens and the earth and what lies between them in six days, then rose over the Throne; 32:5 has Him directing the affair from the heaven to the earth; 32:6 names Him the Knower of the unseen and the witnessed, the Mighty, the Merciful. The Muyassar makes the link plain by opening its gloss with the name itself: Allah, who made firm the creation of everything.",
            "bn": "আল্লাযী আহসানা কুল্লা শাইয়িন খালাকাহু: যিনি যা কিছু সৃষ্টি করেছেন, সবই উত্তম করে গড়েছেন। আয়াতের শুরু ‘যিনি’ দিয়ে। অর্থাৎ নতুন বাক্য এখানে শুরু হয়নি, আগের বাক্যটাই চলছে। ৩২:৪ শুরু হয়েছিল আল্লাহর নামে: তিনি আকাশমণ্ডলী, পৃথিবী আর এ দুয়ের মাঝের সবকিছু ছয়টি দিনে সৃষ্টি করেছেন, তারপর আরশের উপর সমুন্নত হয়েছেন। ৩২:৫ বলে, আকাশ থেকে পৃথিবী পর্যন্ত সব বিষয় তিনিই পরিচালনা করেন। ৩২:৬ তাঁকে চেনায় দৃশ্য ও অদৃশ্যের জ্ঞানী, মহাপরাক্রমশালী, পরম দয়ালু বলে। মুয়াসসার ব্যাখ্যার শুরুতেই নামটা বসিয়ে যোগসূত্রটা পরিষ্কার করে দেয়: আল্লাহ, যিনি প্রতিটি জিনিসের সৃষ্টি মজবুত করেছেন।"
          },
          {
            "en": "As-Sa'di, on 32:4, says the heavens and the earth took six days although He was able to create them in an instant, because He is gentle and wise, and he calls the rising over the Throne a rising befitting His majesty. On this verse he reaches for the same word: everything Allah made, He made in a way that befits it and suits it. Ibn Kathir describes the turn the passage takes next. Having mentioned the creation of the heavens and the earth, He begins to mention the creation of man.",
            "bn": "সা'দী ৩২:৪-এর আলোচনায় বলেন, আল্লাহ এক মুহূর্তেই আকাশ ও পৃথিবী সৃষ্টি করতে সক্ষম ছিলেন, তবু ছয়টি দিন লাগিয়েছেন, কারণ তিনি কোমল ও প্রজ্ঞাময়। আরশের উপর সমুন্নত হওয়াকে তিনি বলেন এমন সমুন্নতি, যা তাঁর মহিমার উপযুক্ত। এ আয়াতে এসে সা'দী একই শব্দ ব্যবহার করেন: আল্লাহ যা কিছু বানিয়েছেন, এমনভাবে বানিয়েছেন যা সেটার উপযুক্ত, সেটার সঙ্গে মানানসই। এরপর আলোচনা কোন দিকে মোড় নেয়, ইবন কাসীর তা বলে দেন। আকাশ ও পৃথিবীর সৃষ্টির কথা বলার পর আল্লাহ মানুষের সৃষ্টির কথা শুরু করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Khalaqahu or Khalqahu",
          "bn": "খালাকাহু, নাকি খালকাহু"
        },
        "p": [
          {
            "en": "The last word of the clause is read two ways. At-Tabari reports that some readers of Makkah, Madinah and Basra read khalqahu, with the lam unvowelled, while some Madinans and most Kufans read khalaqahu, with a vowel on it. Al-Qurtubi names names: the Makkan reciter Ibn Kathir, Abu 'Amr and Ibn 'Amir read khalqahu, and the rest khalaqahu, which Abu 'Ubayd and Abu Hatim preferred for its ease. Al-Baghawi states it from the other side: Nafi' and the people of Kufa read khalaqahu, as a verb, and the others khalqahu.",
            "bn": "বাক্যাংশের শেষ শব্দটা দুইভাবে পড়া হয়। তাবারী জানান, মক্কা, মদীনা ও বসরার কিছু কারী পড়েছেন খালকাহু, লামে সাকিন দিয়ে। আর মদীনার কিছু কারী ও কুফার অধিকাংশ পড়েছেন খালাকাহু, লামে যবর দিয়ে। কুরতুবী নাম ধরে বলেন: মক্কার কারী ইবন কাসীর, আবু আমর ও ইবন আমির পড়েছেন খালকাহু, বাকিরা খালাকাহু। আবু উবায়দ ও আবু হাতিম সহজ বলে খালাকাহু বেছে নিয়েছিলেন। বাগাভী কথাটা বলেন উল্টো দিক থেকে: নাফি' ও কুফাবাসী পড়েছেন খালাকাহু, ক্রিয়া হিসেবে, আর অন্যরা খালকাহু।"
          },
          {
            "en": "The difference changes what the clause is about. Read khalaqahu, a past-tense verb, and al-Qurtubi parses it as describing shay': He made well every thing that He created. Read khalqahu, and the creating itself becomes the object: He made well the creation of everything, as al-Baghawi glosses it. At-Tabari declines to rank them. Both are well-known readings, he says, each recited by scholars among the reciters and each sound in meaning, since Allah made firm His creation and made firm every thing He created. Whichever the reciter follows, he is right.",
            "bn": "পার্থক্যটা বাক্যাংশের বিষয়ই বদলে দেয়। খালাকাহু পড়লে শব্দটা অতীতকালের ক্রিয়া, আর কুরতুবী একে ধরেন ‘শাই’ শব্দের বিশেষণ হিসেবে: তিনি যে জিনিসই সৃষ্টি করেছেন, তাকে উত্তম করেছেন। খালকাহু পড়লে সৃষ্টি করার কাজটাই হয়ে যায় কর্ম: তিনি প্রতিটি জিনিসের সৃষ্টিকে উত্তম করেছেন। বাগাভী অর্থটা এভাবেই করেন। তাবারী দুটির মধ্যে কোনোটাকে এগিয়ে রাখেন না। তাঁর কথায়, দুটিই প্রসিদ্ধ কিরাআত, দুটিই কারী আলেমরা পড়েছেন, আর দুটির অর্থই সঠিক। কারণ আল্লাহ তাঁর সৃষ্টিকে মজবুত করেছেন, আবার যা কিছু সৃষ্টি করেছেন তাকেও মজবুত করেছেন। কারী যেটাই পড়ুন, ঠিকই পড়লেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Parsing the Verbal Noun",
          "bn": "ক্রিয়াবিশেষ্যের ব্যাকরণ"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out how the grammarians account for khalqahu. For Sibawayh it is a verbal noun, because saying He made well every thing already implies that He created every thing a creating, as with sun'a Allah, the work of Allah, in 27:88, and kitaba Allahi 'alaykum, Allah's decree upon you, in 4:24. Others take it as a substitute for kulla, giving: who made well the creation of everything. Some read it as a specifying accusative, made every thing well in creation, and some as the remnant of a dropped preposition: made every thing well in its creation.",
            "bn": "খালকাহু শব্দের ব্যাকরণ নিয়ে নাহুবিদদের মতগুলো কুরতুবী সাজিয়ে দেন। সিবাওয়াইহের মতে এটি মাসদার, অর্থাৎ ক্রিয়াবিশেষ্য। কারণ ‘তিনি প্রতিটি জিনিসকে উত্তম করেছেন’ কথাটার ভেতরেই আছে যে তিনি প্রতিটি জিনিস সৃষ্টি করেছেন। একই গঠন দেখা যায় ২৭:৮৮-এ সুন‘আল্লাহ, আল্লাহর কারিগরি, আর ৪:২৪-এ কিতাবাল্লাহি আলাইকুম, তোমাদের উপর আল্লাহর বিধান। অন্যদের মতে শব্দটি ‘কুল্লা’ থেকে বদল, তখন অর্থ দাঁড়ায়: যিনি প্রতিটি জিনিসের সৃষ্টিকে উত্তম করেছেন। কেউ একে তাময়ীয ধরেন: সৃষ্টির দিক থেকে প্রতিটি জিনিসকে উত্তম করেছেন। কেউ বলেন, এখানে একটি অব্যয় উহ্য: প্রতিটি জিনিসকে তার সৃষ্টিতে উত্তম করেছেন।"
          },
          {
            "en": "Ibn Kathir, through Malik from Zayd ibn Aslam, glosses the clause as: He made well the creation of every thing, and remarks that Zayd seems to treat it as words placed forward and back. At-Tabari reports the same view, that the word set first is meant to come after, and supports it with two lines of poetry in which a noun is set before the one it belongs to. Al-Qurtubi notes one further possibility that grammar allows, khalquhu in the nominative, as if to say: that is His creation. Al-Qurtubi lists these analyses one after another and ranks none of them.",
            "bn": "ইবন কাসীর মালিকের সূত্রে যায়দ ইবন আসলাম থেকে অর্থটা আনেন এভাবে: তিনি প্রতিটি জিনিসের সৃষ্টিকে উত্তম করেছেন। সঙ্গে মন্তব্য করেন, যায়দ যেন একে আগে-পিছে বসানো শব্দের দৃষ্টান্ত হিসেবে দেখেছেন। তাবারীও এ মতটা উল্লেখ করেন: যে শব্দ আগে এসেছে, অর্থে তার জায়গা পরে। এর সমর্থনে তিনি দুটি কবিতার পঙক্তি আনেন, যেখানে একটি বিশেষ্য তার মালিকের আগে বসেছে। কুরতুবী আরও একটি সম্ভাবনার কথা বলেন, যা ব্যাকরণে বৈধ: পেশ দিয়ে খালকুহু, যেন বলা হচ্ছে, এ তাঁরই সৃষ্টি। কুরতুবী বিশ্লেষণগুলো একটার পর একটা উল্লেখ করেন, কোনোটাকে এগিয়ে রাখেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ahsana as Made Firm",
          "bn": "আহসানা মানে মজবুত গড়া"
        },
        "p": [
          {
            "en": "The first gloss of ahsana is to make firm and exact, atqana and ahkama. At-Tabari gives it with chains. Through 'Ikrima, Ibn 'Abbas said of this verse: the monkey's rear is not beautiful, but He made its creation firm; a second chain has him reciting the verse with the vowelled khalaqahu and saying the same. Through Ibn Abi Najih, Mujahid said: He made firm every thing He created. Through another chain at-Tabari has Mujahid say ahsa, He counted every thing. Ibn Kathir's own paraphrase gathers the gloss: He made well the creation of things, made it exact and firm.",
            "bn": "আহসানা শব্দের প্রথম ব্যাখ্যা: মজবুত ও নিখুঁত করা, আরবিতে আতকানা ও আহকামা। তাবারী এটি সনদসহ আনেন। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) এ আয়াত সম্পর্কে বলেছেন: বানরের পশ্চাদ্দেশ সুন্দর নয়, তবে আল্লাহ তার গঠন মজবুত করেছেন। আরেক সনদে আছে, তিনি আয়াতটি খালাকাহু পড়তেন আর একই কথা বলতেন। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন: তিনি যা কিছু সৃষ্টি করেছেন, সবই মজবুত করেছেন। আরেক সনদে তাবারী মুজাহিদ থেকে আনেন ‘আহসা’, অর্থাৎ তিনি প্রতিটি জিনিস গুনে রেখেছেন। ইবন কাসীর নিজের ভাষায় ব্যাখ্যাটা গুছিয়ে বলেন: তিনি সব জিনিসের সৃষ্টি উত্তম করেছেন, নিখুঁত ও মজবুত করেছেন।"
          },
          {
            "en": "Al-Qurtubi gives the same sense from Ibn 'Abbas with an explanation attached: He made firm every thing He created, meaning He brought it as He willed, and it did not depart from His will. A thing is ahsan, on this view, with respect to the purposes for which it was intended. He repeats the monkey report from Ibn 'Abbas and 'Ikrima: the monkey's rear is not beautiful, but it is exact and firmly made. Al-Baghawi has Ibn 'Abbas say simply: He made it exact and firm. The Muyassar, as noted, uses the single verb ahkama.",
            "bn": "কুরতুবীও ইবন আব্বাস (রাঃ) থেকে একই অর্থ আনেন, সঙ্গে একটা ব্যাখ্যা জুড়ে দেন: তিনি যা সৃষ্টি করেছেন সবই মজবুত করেছেন, মানে যেমন চেয়েছেন তেমনই এনেছেন, তাঁর ইচ্ছা থেকে কিছুই সরে যায়নি। এ মতে কোনো জিনিস ‘উত্তম’, কারণ যে উদ্দেশ্যে তাকে বানানো হয়েছে, সে কাজের জন্য সে ঠিকঠাক। কুরতুবী ইবন আব্বাস (রাঃ) ও ইকরিমা থেকে বানরের কথাটাও আবার আনেন: বানরের পশ্চাদ্দেশ সুন্দর নয়, কিন্তু তা নিখুঁত ও মজবুত। বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন সংক্ষেপে: তিনি একে নিখুঁত ও মজবুত করেছেন। মুয়াসসার, আগেই দেখা গেছে, শুধু আহকামা ক্রিয়াটি ব্যবহার করে।"
          },
          {
            "en": "At-Tabari prefers this gloss on the reading khalaqahu, and gives his reason. Read that way, he argues, the verb can carry only one of two senses: making firm and exact, or making beautiful in the sense of comeliness. Since among the things He created there are some whose ugliness and unsightliness no one doubts, the verse cannot mean that He made beautiful all that He created. It means that He made each thing firm and perfected its making. That is his judgement on one of the two readings, and he gives a different preference for the other.",
            "bn": "খালাকাহু কিরাআতে তাবারী এই ব্যাখ্যাকেই অগ্রাধিকার দেন, আর কারণও বলেন। তাঁর যুক্তি, এভাবে পড়লে ক্রিয়াটির দুটি অর্থের একটিই হতে পারে: মজবুত ও নিখুঁত করা, অথবা রূপ ও সৌন্দর্যের অর্থে সুন্দর করা। আল্লাহর সৃষ্টির মধ্যে এমন জিনিসও আছে, যার কদর্যতা ও শ্রীহীনতা নিয়ে কারও সন্দেহ নেই। তাই আয়াতের অর্থ হতে পারে না যে তিনি যা সৃষ্টি করেছেন সবই সুন্দর করেছেন। অর্থ হলো, তিনি প্রতিটি জিনিস মজবুত করেছেন, তার কারিগরি নিখুঁত করেছেন। এ রায় দুই কিরাআতের একটির ব্যাপারে। অন্যটির বেলায় তিনি আলাদা ব্যাখ্যা বেছে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Case for Beauty",
          "bn": "সৌন্দর্যের পক্ষের মত"
        },
        "p": [
          {
            "en": "The second gloss keeps the plain sense of husn, goodness and beauty. At-Tabari's report from Qatada reads: He made it good after the manner in which He created it. Al-Baghawi's from Qatada is a single word, hassanahu, He made it good. Al-Qurtubi records a further argument: every thing He created is good, because no one could produce its like, and it points to its Maker. He then notes a division over the reach of kulla shay'. Some say the phrase is general in wording but particular in meaning: He made good the creation of every good thing.",
            "bn": "দ্বিতীয় ব্যাখ্যা হুসন শব্দের সরল অর্থটাই ধরে রাখে: ভালো ও সুন্দর। কাতাদা থেকে তাবারীর বর্ণনা: তিনি যেভাবে সৃষ্টি করেছেন, সেভাবেই তাকে সুন্দর করেছেন। বাগাভীর বর্ণনায় কাতাদার কথা এক শব্দে: হাসসানাহু, তিনি তাকে সুন্দর করেছেন। কুরতুবী আরেকটি যুক্তি উল্লেখ করেন: তাঁর সৃষ্ট প্রতিটি জিনিসই সুন্দর, কারণ এর মতো কিছু বানানোর সাধ্য কারও নেই, আর প্রতিটি জিনিস তার স্রষ্টার দিকে ইশারা করে। এরপর তিনি দেখান, ‘কুল্লা শাই’ কতদূর পর্যন্ত বিস্তৃত, তা নিয়ে মতভেদ আছে। কারও মতে শব্দে ব্যাপক হলেও অর্থে সীমিত: তিনি প্রত্যেক সুন্দর জিনিসের সৃষ্টিকে সুন্দর করেছেন।"
          },
          {
            "en": "Others, al-Qurtubi continues, take it as general in wording and meaning alike: He made every thing He created good, so that even the dog is good in its make, and he attributes this to Ibn 'Abbas. He then closes with Qatada: in the monkey's rear there is beauty. So one animal serves both sides. In Ibn 'Abbas's report through 'Ikrima it is the example of a thing firmly made but not beautiful; in Qatada's saying it is the example of beauty where none is expected. Al-Qurtubi's text carries Ibn 'Abbas on both sides and leaves the two reports unreconciled.",
            "bn": "কুরতুবী আরও বলেন, অন্যদের মতে কথাটা শব্দে ও অর্থে দুই দিকেই ব্যাপক: তিনি যা কিছু সৃষ্টি করেছেন সবই সুন্দর করেছেন, এমনকি কুকুরকেও তার গড়নে সুন্দর করেছেন। এ মত তিনি ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন। শেষে আনেন কাতাদার কথা: বানরের পশ্চাদ্দেশেও সৌন্দর্য আছে। ফলে একই প্রাণী দুই পক্ষেরই উদাহরণ। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনায় সে এমন জিনিসের নমুনা, যা মজবুত কিন্তু সুন্দর নয়। কাতাদার কথায় সে সৌন্দর্যের নমুনা, যেখানে কেউ সৌন্দর্য আশা করে না। কুরতুবীর লেখায় ইবন আব্বাস (রাঃ) দুই পক্ষেই আছেন, আর দুই বর্ণনার মিল তিনি দেখাননি।"
          },
          {
            "en": "Ma'arif al-Qur'an takes the wide view. Allah made all He created under the dictate of His wisdom and with regard to what benefits the whole system, so each thing has a beauty of its own; dogs, pigs, snakes, scorpions and wolves, commonly thought bad, are not really bad in terms of the world's overall good. Quoting the author of Bayan ul-Qur'an, it adds that even anger and greed are bad only when used out of place, while in human acts whatever Allah has not allowed is not good. As-Sa'di's line is briefer: each thing made to befit and suit it, and this, he says, is general.",
            "bn": "মাআরিফুল কুরআন ব্যাপক মতটাই নেয়। আল্লাহ যা কিছু সৃষ্টি করেছেন, নিজের প্রজ্ঞা অনুযায়ী আর গোটা ব্যবস্থার কল্যাণের দিকে খেয়াল রেখে করেছেন। তাই প্রতিটি জিনিসের নিজস্ব সৌন্দর্য আছে। কুকুর, শূকর, সাপ, বিছা, নেকড়েকে সাধারণত খারাপ ভাবা হয়, কিন্তু দুনিয়ার সামগ্রিক কল্যাণের হিসাবে এরা আসলে খারাপ নয়। বায়ানুল কুরআনের লেখকের কথা উদ্ধৃত করে মাআরিফ আরও বলে, রাগ বা লোভও খারাপ হয় কেবল অস্থানে ব্যবহারে। তবে মানুষের কাজের বেলায় আল্লাহ যা অনুমতি দেননি, তা ভালো নয়। সা'দীর কথা আরও সংক্ষিপ্ত: প্রতিটি জিনিস তার উপযুক্ত ও মানানসই করে বানানো, আর তাঁর ভাষায় এ কথা সবার জন্য প্রযোজ্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Taught What Each Needs",
          "bn": "প্রত্যেককে প্রয়োজনটুকু শেখানো"
        },
        "p": [
          {
            "en": "A third group, at-Tabari reports, read ahsana as a'lama: He made known to every thing He created. They took the verse to mean that He inspired His creatures with what they need, deriving ahsana from the idiom fulan yuhsinu kadha, so-and-so is good at a thing, meaning he knows it. Through Khasif, Mujahid glossed the clause: He gave every thing its creation, the human to the human, the horse to the horse, the donkey to the donkey. Al-Baghawi gives Muqatil's version from the same idiom: He knew how to create every thing.",
            "bn": "তাবারী জানান, তৃতীয় একদল আহসানা শব্দকে পড়েছেন আ‘লামা অর্থে: তিনি যা কিছু সৃষ্টি করেছেন, প্রত্যেককে জানিয়ে দিয়েছেন। তাঁদের মতে আয়াতের অর্থ, আল্লাহ তাঁর সৃষ্টিকে তাদের প্রয়োজনের জ্ঞান ইলহাম করেছেন। শব্দটা তাঁরা নিয়েছেন আরবি বাগধারা থেকে: ‘ফুলান ইউহসিনু কাযা’, অমুক এ কাজটা ভালো পারে, মানে সে তা জানে। খুসাইফের সূত্রে মুজাহিদ বাক্যাংশটির ব্যাখ্যা করেছেন: তিনি প্রতিটি জিনিসকে তার সৃষ্টি দিয়েছেন, মানুষকে মানুষের জন্য, ঘোড়াকে ঘোড়ার জন্য, গাধাকে গাধার জন্য। বাগাভী একই বাগধারা থেকে মুকাতিলের ব্যাখ্যা আনেন: তিনি জানেন প্রতিটি জিনিস কীভাবে সৃষ্টি করতে হয়।"
          },
          {
            "en": "Al-Qurtubi registers the grammar this gloss requires: if ahsana means afhama and a'lama, made to understand and made to know, the verb takes two objects and khalqahu becomes the second. At-Tabari prefers this sense on the reading khalqahu, because there it is the most evident of the word's meanings, and he cites 20:50, where Musa (AS) says: our Lord is He who gave every thing its form, then guided it. So at-Tabari's own preference follows the reading: firmness and exactness for khalaqahu, knowledge and inspiration for khalqahu.",
            "bn": "এ ব্যাখ্যার জন্য যে ব্যাকরণ লাগে, কুরতুবী তা উল্লেখ করেন। আহসানা যদি আফহামা ও আ‘লামা অর্থে হয়, অর্থাৎ বুঝিয়ে দেওয়া ও জানিয়ে দেওয়া, তবে ক্রিয়াটির দুটি কর্ম লাগবে, আর খালকাহু হবে দ্বিতীয় কর্ম। খালকাহু কিরাআতে তাবারী এই অর্থকেই অগ্রাধিকার দেন, কারণ সেখানে শব্দটির অর্থগুলোর মধ্যে এটিই সবচেয়ে স্পষ্ট। সঙ্গে তিনি আনেন ২০:৫০, যেখানে মূসা (আঃ) বলেন: আমাদের রব তিনি, যিনি প্রতিটি জিনিসকে তার আকৃতি দিয়েছেন, তারপর পথ দেখিয়েছেন। ফলে তাবারীর নিজের পছন্দ কিরাআতের সঙ্গে বদলায়। খালাকাহু হলে মজবুত ও নিখুঁত করা, খালকাহু হলে জ্ঞান ও ইলহাম দেওয়া।"
          },
          {
            "en": "The same verse, 20:50, also carries a related reading that does not turn on knowledge. At-Tabari reports from Mujahid, through Ibn Jurayj and al-A'raj, that this verse is like 20:50: He did not put the make of beasts into the make of people, nor the make of people into beasts, but created each thing and measured it exactly. Al-Qurtubi gives the same comparison. Al-Baghawi reports, under it is said, that each animal was created in its own form, complete and good, every limb measured to what its life needs. Mujahid's name thus stands behind four different glosses in at-Tabari's text alone.",
            "bn": "২০:৫০ আয়াতকে ঘিরে আরেকটি কাছাকাছি ব্যাখ্যাও আছে, যা জ্ঞানের অর্থের উপর নির্ভর করে না। তাবারী ইবন জুরাইজ ও আ'রাজের সূত্রে মুজাহিদ থেকে আনেন, এ আয়াত ২০:৫০-এর মতো: তিনি পশুর গড়ন মানুষের গড়নে রাখেননি, মানুষের গড়নও পশুর গড়নে রাখেননি, বরং প্রতিটি জিনিস সৃষ্টি করে তাকে মাপমতো নির্ধারণ করেছেন। কুরতুবীও একই তুলনা টানেন। বাগাভী ‘বলা হয়’ বলে আনেন: প্রত্যেক প্রাণীকে তার নিজস্ব আকৃতিতে সৃষ্টি করা হয়েছে, সে তার গড়নে পূর্ণ ও সুন্দর, আর তার প্রতিটি অঙ্গ জীবনধারণের প্রয়োজন মাফিক মাপা। এভাবে শুধু তাবারীর লেখাতেই মুজাহিদের নামে চারটি আলাদা ব্যাখ্যা পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "From Clay, Then a Drop",
          "bn": "মাটি থেকে, তারপর এক ফোঁটা"
        },
        "p": [
          {
            "en": "Wa bada'a khalqa al-insani min tin: and He began the creation of man from clay. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar all say the man meant here is Adam (AS); Ibn Kathir calls him the father of mankind, created from clay. As-Sa'di reads the clause as a narrowing: the first sentence was general, then He singled out the human being for his honour and rank. Ibn Kathir carries the line into 32:8: Adam's offspring reproduce from a nutfah, the despised fluid of the next verse, which comes from the loins of men.",
            "bn": "ওয়া বাদাআ খালকাল ইনসানি মিন তীন: আর তিনি মানুষ সৃষ্টির সূচনা করেছেন মাটি থেকে। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার সবাই বলেন, এখানে মানুষ বলতে আদম (আঃ)। ইবন কাসীর তাঁকে বলেন মানবজাতির পিতা, যাঁকে মাটি থেকে সৃষ্টি করা হয়েছে। সা'দী বাক্যাংশটিকে দেখেন পরিসর ছোট করে আনা হিসেবে। প্রথম বাক্য ছিল সবার জন্য, তারপর আল্লাহ মানুষকে আলাদা করে উল্লেখ করেছেন তার মর্যাদা ও শ্রেষ্ঠত্বের কারণে। ইংরেজি সংক্ষিপ্ত ইবন কাসীর কথাটা ৩২:৮ পর্যন্ত টেনে নেন: আদমের বংশধরেরা জন্মায় নুতফা থেকে, পরের আয়াতের সেই তুচ্ছ পানি, যা আসে পুরুষের পৃষ্ঠদেশ থেকে।"
          },
          {
            "en": "On 32:9, Ibn Kathir explains then He fashioned him as His shaping Adam and making him upright once He had created him from clay, takes the hearts as reason, and says the truly blessed one uses these faculties to worship and obey his Lord. Ma'arif al-Qur'an draws the contrast: man is the most beautiful of creation, citing 95:4, in the best of stature, yet the essential ingredient of his making was as lowly as semen, and the rest was the masterpiece of perfect power and profound wisdom.",
            "bn": "৩২:৯-এর ‘তারপর তিনি তাকে সুঠাম করেছেন’ অংশের ব্যাখ্যায় ইংরেজি ইবন কাসীর বলেন, আদমকে মাটি থেকে সৃষ্টি করার পর আল্লাহ তাঁকে আকৃতি দিয়েছেন, সোজা করে দাঁড় করিয়েছেন। অন্তর বলতে তিনি বোঝেন বিবেক-বুদ্ধি। আর বলেন, সত্যিকারের সৌভাগ্যবান সে, যে এই শক্তিগুলো রবের ইবাদত ও আনুগত্যে লাগায়। মাআরিফুল কুরআন একটা বৈপরীত্য দেখায়। মানুষ সৃষ্টির মধ্যে সবচেয়ে সুন্দর, এর প্রমাণে আনে ৯৫:৪, সর্বোত্তম গড়নে। অথচ তার সৃষ্টির মূল উপাদান বীর্যের মতো তুচ্ছ জিনিস। বাকিটা আল্লাহর পূর্ণ কুদরত ও গভীর প্রজ্ঞার কারিগরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Glosses, One Object",
          "bn": "তিন ব্যাখ্যা, এক বস্তু"
        },
        "p": [
          {
            "en": "None of the eight tafsir texts fetched for this verse attaches a hadith to it, so none is quoted here. What they leave instead is a verse that holds its readings open. At-Tabari accepts both vowellings as correct, and the glosses of ahsana stand side by side in his pages and al-Qurtubi's: made firm, made beautiful, taught what it needs. This article chooses none of them. A reader can turn all three on the same object, a body, an animal, a single day, and find each one asking something different of him.",
            "bn": "এ আয়াতের জন্য যে আটটি তাফসীর সংগ্রহ করা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। তার বদলে তাফসীরগুলো আয়াতের পাঠ খোলা রেখে দেয়। তাবারী দুই কিরাআতকেই সঠিক মানেন। আর আহসানার তিন ব্যাখ্যা তাঁর ও কুরতুবীর লেখায় পাশাপাশি আছে: মজবুত করা, সুন্দর করা, প্রয়োজন শিখিয়ে দেওয়া। এ লেখা কোনোটিকেই বেছে নেয় না। পাঠক তিনটি ব্যাখ্যাই একই জিনিসের উপর রেখে দেখতে পারেন, নিজের শরীর, একটা প্রাণী বা একটা দিন, আর দেখবেন প্রত্যেকটি তাঁর কাছে আলাদা কিছু চায়।"
          },
          {
            "en": "Ma'arif al-Qur'an's opening rule gives the practical edge: everything in this world is good, and evil comes through its wrong use. Ibn Kathir's closing line on 32:9 points the same way, toward faculties spent in obedience. The surah turns next to those who doubt a new creation, and later to the believers whose sides forsake their beds at night in 32:16, for whom 32:17 promises a hidden comfort.",
            "bn": "মাআরিফুল কুরআনের শুরুর কথাটা ব্যবহারিক দিকটা ধরিয়ে দেয়: এ দুনিয়ার সবকিছুই ভালো, মন্দ আসে ভুল ব্যবহার থেকে। ৩২:৯ নিয়ে ইবন কাসীরের শেষ কথাও একই দিকে ইশারা করে: আল্লাহর দেওয়া শক্তিগুলো আনুগত্যে খরচ করা। এরপর সূরা ফেরে তাদের দিকে, যারা নতুন সৃষ্টিতে সন্দেহ করে। আরও পরে ৩২:১৬-এ আসে সেই মুমিনদের কথা, রাতে যাদের পার্শ্বদেশ বিছানা থেকে আলাদা থাকে, আর ৩২:১৭ তাদের জন্য লুকানো চোখজুড়ানো প্রতিদানের প্রতিশ্রুতি দেয়।"
          }
        ]
      }
    ]
  },
  "32:9": {
    "sections": [
      {
        "h": {
          "en": "The Second Then",
          "bn": "দ্বিতীয় 'তারপর'"
        },
        "p": [
          {
            "en": "The verse opens on thumma, then, and it is the second in a row. 32:7 named Him who made well everything He created and began the creation of man from clay; 32:8 went on, thumma, to his progeny, made from an extract of a despised fluid. Now a third step: thumma sawwahu, then He proportioned him. In fourteen Arabic words the human being is shaped, given life, given hearing, sight and hearts, and then rebuked for how little he thanks.",
            "bn": "আয়াতের শুরু সুম্মা দিয়ে, অর্থাৎ তারপর। পরপর এটা দ্বিতীয়বার। ৩২:৭ আয়াত বলেছে সেই সত্তার কথা, যিনি যা সৃষ্টি করেছেন সবই উত্তম করে বানিয়েছেন আর মানুষের সৃষ্টি শুরু করেছেন মাটি থেকে। ৩২:৮ আয়াত সুম্মা বলে এগিয়ে গেছে তার বংশধরের দিকে, যাদের বানানো হয়েছে তুচ্ছ পানির নির্যাস থেকে। এবার তৃতীয় ধাপ: সুম্মা সাওয়াহু, তারপর তিনি তাকে সুঠাম করলেন। আরবিতে মাত্র চৌদ্দটি শব্দ। এর ভেতরেই মানুষকে গড়া হয়, প্রাণ দেওয়া হয়, কান, চোখ আর অন্তর দেওয়া হয়। আর শেষে ভর্ৎসনা: তোমরা কত কম শোকর করো।"
          },
          {
            "en": "Ibn Kathir, in the abridged English commentary that treats 32:7 to 32:9 together, notes the pattern: when Allah mentions the creation of the heavens and the earth, He follows it by mentioning the creation of man. Here 32:4 has just spoken of the heavens, the earth and the six days. Right after this verse, 32:10 gives the deniers' question, whether they will be made anew once lost in the earth. This article keeps to 32:9 itself; its neighbours, and 23:14 with its stages, have their own pages.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ৩২:৭ থেকে ৩২:৯ একসঙ্গে আলোচনা করে। সেখানে তিনি একটা ধারা লক্ষ করেন: আল্লাহ যখন আসমান ও জমিনের সৃষ্টির কথা বলেন, তার পরপরই বলেন মানুষের সৃষ্টির কথা। এখানেও ৩২:৪ আয়াত সবে আসমান, জমিন আর ছয়টি দিনের কথা বলেছে। আবার এ আয়াতের ঠিক পরে ৩২:১০ আয়াতে আসে অস্বীকারকারীদের প্রশ্ন: মাটিতে মিশে গেলেও কি আমাদের নতুন করে গড়া হবে? এ লেখা শুধু ৩২:৯ নিয়েই থাকবে। পাশের আয়াতগুলো আর ধাপে ধাপে সৃষ্টির বিবরণসহ ২৩:১৪ আয়াতের আলাদা পাতা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Adam, or Every Child",
          "bn": "আদম (আঃ), নাকি প্রতিটি শিশু"
        },
        "p": [
          {
            "en": "Whom does the him of sawwahu mean? Most of the commentators fetched say Adam (AS). Ibn Kathir writes that when He created him from dust, He made him even and upright. At-Tabari has Him proportion the human being whose creation He began from clay, which points back to 32:7. Al-Jalalayn says outright that He created Adam. Al-Qurtubi opens by saying the verse returns to Adam, and al-Baghawi implies the same: after sawwa khalqahu, He made his frame even, he adds that the verse then turns back to his offspring.",
            "bn": "সাওয়াহু শব্দের 'তাকে' বলতে কাকে বোঝানো হয়েছে? সংগৃহীত তাফসীরের বেশিরভাগ বলেন, আদম (আঃ)-কে। ইবন কাসীর লেখেন, তাঁকে মাটি থেকে সৃষ্টি করার পর আল্লাহ তাঁকে সুঠাম ও সোজা করে গড়লেন। তাবারীর ভাষায়, যে মানুষের সৃষ্টি তিনি মাটি থেকে শুরু করেছিলেন, তাকেই তিনি সুঠাম করলেন। কথাটা ফিরে যায় ৩২:৭ আয়াতে। জালালাইন সরাসরি বলে, তিনি আদমকে সৃষ্টি করলেন। কুরতুবী শুরুতেই বলেন, আয়াত এখানে আদমের কথায় ফিরে গেছে। বাগাভীর কথাতেও তা-ই বোঝা যায়। 'সাওয়া খালকাহু', অর্থাৎ তাঁর গড়ন সুষম করলেন, বলার পর তিনি যোগ করেন যে আয়াত এরপর তাঁর বংশধরের দিকে ফিরেছে।"
          },
          {
            "en": "A second line reads the verse of every child. Al-Qurtubi records it under qila, it is said: He made that despised fluid of 32:8 into a balanced creation and set the spirit in it. Tanwir al-Miqbas, the commentary carried under Ibn 'Abbas's name, glosses sawwahu as gathering his creation in his mother's womb. Al-Muyassar and as-Sa'di name neither Adam nor the child, but both describe the breathing as done by an angel sent for it: bi-irsal al-malak lahu, in al-Muyassar's words.",
            "bn": "আরেকটি ধারায় আয়াতটিকে পড়া হয় প্রতিটি মানবশিশুর কথা হিসেবে। কুরতুবী এ মত আনেন 'বলা হয়' বলে: ৩২:৮ আয়াতের সেই তুচ্ছ পানিকেই আল্লাহ সুষম সৃষ্টিতে পরিণত করলেন, তারপর তাতে রূহ স্থাপন করলেন। ইবন আব্বাস (রাঃ)-এর নামে প্রচলিত তাফসীর তানবীরুল মিকবাস সাওয়াহুর ব্যাখ্যা দেয় এভাবে: মায়ের গর্ভে তার গড়নকে তিনি একত্র করলেন। মুয়াসসার আর সা'দী আদম বা শিশু, কারও নাম নেন না। তবে দুজনেই বলেন, ফুঁক দেওয়ার কাজটি হয় একজন ফেরেশতা পাঠিয়ে। মুয়াসসারের ভাষায়, 'বি-ইরসালিল মালাকি লাহু', তার কাছে ফেরেশতা পাঠিয়ে।"
          },
          {
            "en": "The commentators leave both readings standing, and so does this article. On the first, the verse moves from the father to his children at the words for you. On the second, him and you are the same people seen from two sides: each of us, shaped and given life, and then addressed. Either way the reader is inside the verse by its middle, and the rebuke at its close is meant for whoever is reading.",
            "bn": "তাফসীরকারেরা দুটি পাঠই রেখে দিয়েছেন, এ লেখাও কোনোটিকে বাদ দেয় না। প্রথম পাঠে আয়াত 'তোমাদের জন্য' কথাটিতে এসে পিতা থেকে সন্তানদের দিকে সরে যায়। দ্বিতীয় পাঠে 'তাকে' আর 'তোমাদের' একই মানুষ, শুধু দুই দিক থেকে দেখা: আমাদের প্রত্যেককে গড়া হয়েছে, প্রাণ দেওয়া হয়েছে, তারপর সম্বোধন করা হয়েছে। যেভাবেই পড়ুন, আয়াতের মাঝামাঝি পৌঁছে পাঠক নিজেই এর ভেতরে ঢুকে পড়েন। আর শেষের ভর্ৎসনা তাঁর জন্যই, যিনি এখন পড়ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Even, Upright, Well Placed",
          "bn": "সোজা, সুষম, যথাস্থানে"
        },
        "p": [
          {
            "en": "What is taswiya, the proportioning itself? Ibn Kathir's word is sawiyyan mustaqiman, even and upright; his English abridgement adds that He gave him shape. At-Tabari says khalqan sawiyyan mu'tadilan, a creation even and balanced. Al-Muyassar strings three verbs together: He completed the human being's creation, originated it, and made its form beautiful, ahsana khilqatahu. That last verb is the ahsana of 32:7, where everything He created is made well, so the earlier verse's word returns in the gloss on this verse.",
            "bn": "তাসওয়িয়া, অর্থাৎ সুঠাম করা, আসলে কী? ইবন কাসীরের শব্দ 'সাবিয়্যান মুস্তাকীমান', সমান ও সোজা। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, তিনি তাকে আকৃতি দিলেন। তাবারী বলেন 'খালকান সাবিয়্যান মু'তাদিলান', সমান ও ভারসাম্যপূর্ণ এক সৃষ্টি। মুয়াসসার তিনটি ক্রিয়া পরপর সাজায়: মানুষের সৃষ্টি তিনি পূর্ণ করলেন, নতুনভাবে উদ্ভাবন করলেন, আর তার গড়ন সুন্দর করলেন, 'আহসানা খিলকাতাহু'। শেষ ক্রিয়াটি ৩২:৭ আয়াতের সেই 'আহসানা', যেখানে বলা হয়েছে তিনি যা বানিয়েছেন সবই উত্তম করে বানিয়েছেন। ফলে আগের আয়াতের শব্দটিই এ আয়াতের ব্যাখ্যায় ফিরে আসে।"
          },
          {
            "en": "As-Sa'di goes into the body. He proportioned him with his flesh, his limbs, his nerves and his veins, made his form beautiful, and set every limb in the place where nothing else would suit it. The phrase is worth slowing down for. Nothing in the frame, on his account, is out of place; each part has the place that fits it. Read that way, the body every person carries is a small, close instance of what 32:7 says of all creation, and it is carried without a thought.",
            "bn": "সা'দী দেহের ভেতরে ঢোকেন। তাঁর ভাষায়, আল্লাহ তাকে সুঠাম করলেন তার গোশত, অঙ্গপ্রত্যঙ্গ, স্নায়ু আর শিরা-উপশিরা দিয়ে, গড়ন সুন্দর করলেন, আর প্রতিটি অঙ্গ রাখলেন এমন জায়গায়, যেখানে অন্য কিছু মানাত না। কথাটা একটু থেমে ভাবার মতো। তাঁর বর্ণনায় দেহের কোনো অংশই বেমানান জায়গায় নেই, প্রতিটি অংশ পেয়েছে তার উপযুক্ত স্থান। এভাবে পড়লে প্রত্যেক মানুষ যে দেহ বয়ে বেড়ায়, তা ৩২:৭ আয়াতে গোটা সৃষ্টি সম্পর্কে বলা কথারই এক ছোট, কাছের নমুনা। অথচ সেটা আমরা বয়ে বেড়াই কোনো ভাবনা ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Spirit Named as His",
          "bn": "যে রূহকে তিনি নিজের বলেন"
        },
        "p": [
          {
            "en": "Wa-nafakha fihi min ruhihi: and He breathed into him of His spirit. The spirit is ascribed to Allah, and al-Qurtubi explains the ascription directly. He set the spirit in him and ascribed it to Himself tashrifan, as an honour. And also, he says, because it is His doing and His creation, min fi'lihi wa khalqihi, just as He ascribes the servant to Himself when He says 'abdi, My servant. The English translation printed with this verse makes the same point with a bracket: from His [created] soul.",
            "bn": "ওয়া নাফাখা ফীহি মিন রূহিহী: আর তিনি তাতে ফুঁকে দিলেন তাঁর রূহ থেকে। এখানে রূহকে আল্লাহর দিকে সম্পর্কিত করা হয়েছে। কেন, তা কুরতুবী সরাসরি বলে দেন। আল্লাহ তার মধ্যে রূহ স্থাপন করলেন এবং সম্মান দেওয়ার জন্য, 'তাশরীফান', সেটিকে নিজের দিকে সম্পর্কিত করলেন। কুরতুবী আরেকটি কারণও বলেন: রূহ তাঁরই কাজ, তাঁরই সৃষ্টি, 'মিন ফি'লিহী ওয়া খালকিহী'। যেমন বান্দাকেও তিনি নিজের দিকে সম্পর্কিত করে বলেন 'আবদী', আমার বান্দা। এ আয়াতের সঙ্গে দেওয়া ইংরেজি অনুবাদও বন্ধনী দিয়ে একই কথা বলে: তাঁর [সৃষ্ট] রূহ থেকে।"
          },
          {
            "en": "This is the possessive of honour, and it should be read the way it is meant. A servant called My servant is honoured by the name and remains a servant. The spirit called His spirit is honoured by the name and remains a created thing, as al-Qurtubi's own words, His doing and His creation, make plain; it is no portion of Allah. Maududi, in Tafhim al-Qur'an, likens the ascription to a thing's being attributed to its owner. The commentators fetched say no more about what the spirit is, and this article goes no further.",
            "bn": "এ হলো সম্মানের সম্বন্ধ, আর একে সেভাবেই পড়তে হবে যেভাবে বলা হয়েছে। যে বান্দাকে 'আমার বান্দা' বলা হয়, নামটা তাকে সম্মান দেয়, কিন্তু সে বান্দাই থাকে। যে রূহকে 'তাঁর রূহ' বলা হয়েছে, নামটা তাকে সম্মান দেয়, কিন্তু সে সৃষ্ট বস্তুই থাকে। কুরতুবীর নিজের কথাই তা স্পষ্ট করে: তাঁর কাজ, তাঁর সৃষ্টি। রূহ আল্লাহর কোনো অংশ নয়। মওদূদী তাফহীমুল কুরআনে এ সম্বন্ধকে তুলনা করেন মালিকের দিকে কোনো জিনিসকে সম্পর্কিত করার সঙ্গে। রূহ আসলে কী, সে সম্পর্কে সংগৃহীত তাফসীরগুলো এর বেশি কিছু বলেনি, এ লেখাও এর বেশি যাবে না।"
          },
          {
            "en": "Why breathing? Al-Qurtubi answers in a clause: it is put as breathing because the ruh is of the same kind as the rih, the wind, and he notes that he has set this out more fully under an-Nisa. What the breath did, the others state. At-Tabari: fa-sara hayyan natiqan, he became living and speaking. Al-Jalalayn: a living, sensing being after having been an inanimate thing. As-Sa'di: by Allah's leave he becomes a living creature after he had been jamad, lifeless matter.",
            "bn": "ফুঁক দেওয়ার কথা কেন? কুরতুবী এক বাক্যে উত্তর দেন: রূহ বাতাস, অর্থাৎ 'রীহ'-এর জাতের জিনিস, তাই একে ফুঁক বলা হয়েছে। তিনি জানান, সূরা নিসার আলোচনায় এ বিষয়ে আরও বিস্তারিত বলেছেন। ফুঁক কী করল, তা অন্যরা বলেন। তাবারী: 'ফাসারা হাইয়ান নাতিকান', সে হয়ে গেল জীবন্ত, কথা বলতে পারা মানুষ। জালালাইন: আগে ছিল প্রাণহীন জিনিস, এখন হলো অনুভূতিসম্পন্ন জীবন্ত সত্তা। সা'দী: আল্লাহর অনুমতিতে সে প্রাণী হয়ে ওঠে, অথচ আগে ছিল 'জামাদ', নিষ্প্রাণ বস্তু।"
          }
        ]
      },
      {
        "h": {
          "en": "Forty Days, Then the Breath",
          "bn": "চল্লিশ দিন, তারপর রূহ"
        },
        "p": [
          {
            "en": "None of the commentaries read here for this verse quotes a hadith on it. One sound narration, which none of them links to the verse, speaks of the same breathing, so it is given here as a general report, not attached to 32:9. Al-Bukhari records it in his Sahih (3208) from 'Abdullah ibn Mas'ud (RA). Its gist is that our making is gathered in the mother's womb over forty days; for as long again we are an 'alaqa, a clot, and for as long again a mudgha, a lump of flesh. The published wording of that opening is quoted in the reflection on 13:8.",
            "bn": "এ আয়াতের জন্য এখানে পড়া কোনো তাফসীর এর সঙ্গে কোনো হাদীস উদ্ধৃত করেনি। একটি সহীহ বর্ণনা আছে, যা তাঁদের কেউ এ আয়াতের সঙ্গে জোড়েননি, তবে তাতে একই ফুঁক দেওয়ার কথা আছে। তাই এখানে বর্ণনাটি আনা হলো একটি সাধারণ বর্ণনা হিসেবে, ৩২:৯ আয়াতের সঙ্গে যুক্ত করে নয়। বুখারী তাঁর সহীহ গ্রন্থে (৩২০৮) আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে এটি বর্ণনা করেছেন। সারকথা এই: মায়ের পেটে চল্লিশ দিন ধরে আমাদের সৃষ্টি জমা হয়। তারপর সমান সময় আমরা থাকি আলাকা, অর্থাৎ জমাট রক্ত, আর আরও সমান সময় মুদগা, অর্থাৎ এক টুকরো মাংস। শুরুর এ অংশের ভাষ্য উদ্ধৃত আছে ১৩:৮ আয়াতের আলোচনায়।"
          },
          {
            "en": "The narration goes on, in gist: Allah then sends an angel, who is ordered to write four things, the person's deeds, his provision, his term, and whether he will be wretched or blessed. The reflection on 13:8 quotes the wording up to that point. After that the spirit is breathed into him. In the Arabic that last sentence is thumma yunfakhu fihi ar-ruh, with the same verb and the same fihi as wa-nafakha fihi in this verse. It speaks of each child, the subject of the second reading above; no commentator read here uses it to decide between the readings.",
            "bn": "বর্ণনাটি এগিয়ে চলে। সারকথা এই: তারপর আল্লাহ একজন ফেরেশতা পাঠান, আর তাঁকে চারটি বিষয় লেখার আদেশ দেওয়া হয়: মানুষটির আমল, রিযিক, আজাল, আর সে হতভাগা না সৌভাগ্যবান। এ পর্যন্ত ভাষ্য উদ্ধৃত আছে ১৩:৮ আয়াতের আলোচনায়। এরপর তার মধ্যে রূহ ফুঁকে দেওয়া হয়। শেষ বাক্যটি আরবিতে 'সুম্মা ইউনফাখু ফীহির রূহ'। এ আয়াতের 'ওয়া নাফাখা ফীহি'-র মতোই এখানে একই ক্রিয়া, একই 'ফীহি'। বর্ণনাটি প্রতিটি শিশুর কথা বলে, যা ওপরে বলা দ্বিতীয় পাঠের বিষয়। তবে এখানে পড়া কোনো তাফসীর এটি দিয়ে দুই পাঠের মীমাংসা করেনি।"
          },
          {
            "en": "The narration closes with a warning that a person's deeds can turn near the very end, when what was written overtakes him; the reflection on 23:14 quotes those words. Al-Bukhari gives it no grading beyond placing it in his Sahih. Two of the commentaries come close to its picture without citing it. Al-Muyassar says that the breathing was by His sending the angel to him, to breathe the spirit into him. As-Sa'di says that He sent the angel to him, who breathes the spirit into him. Neither names a source for this, so the likeness is only noted here.",
            "bn": "বর্ণনাটি শেষ হয় এক সতর্কবাণী দিয়ে: একেবারে শেষের দিকে এসেও মানুষের আমল ঘুরে যেতে পারে, যখন তার জন্য যা লেখা ছিল তা তাকে ধরে ফেলে। কথাগুলো উদ্ধৃত আছে ২৩:১৪ আয়াতের আলোচনায়। বুখারী বর্ণনাটিকে তাঁর সহীহ গ্রন্থে রেখেছেন, এর বাইরে আলাদা কোনো মান উল্লেখ করেননি। দুটি তাফসীর এর উদ্ধৃতি না দিয়েও কাছাকাছি ছবি আঁকে। মুয়াসসার বলে, এই ফুঁক দেওয়া হয়েছে তার কাছে ফেরেশতা পাঠিয়ে, যাতে তিনি তার মধ্যে রূহ ফুঁকে দেন। সা'দী বলেন, আল্লাহ তার কাছে ফেরেশতা পাঠান, আর তিনি তার মধ্যে রূহ ফুঁকে দেন। কেউ এ কথার উৎস বলেননি, তাই মিলটুকু এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "From Him to You",
          "bn": "'তাকে' থেকে 'তোমাদের'"
        },
        "p": [
          {
            "en": "Then the pronouns change. Up to here the verse speaks of him; now it says wa-ja'ala lakum, and He made for you. Al-Qurtubi marks the turn: then He returned to his descendants and said, and He made for you hearing, sight and hearts. Al-Baghawi says the same and adds a phrase of his own: for you, after you had been drops of fluid, ba'da an kuntum nutafan. Al-Jalalayn glosses for you as for you, his descendants, so on their reading the father is shaped and the children are addressed.",
            "bn": "এরপর সর্বনাম বদলে যায়। এতক্ষণ আয়াত বলছিল 'তাকে', 'তার মধ্যে'। এবার বলে 'ওয়া জাআলা লাকুম', আর তিনি তোমাদের জন্য বানালেন। কুরতুবী এই মোড়টা চিহ্নিত করেন: এরপর তিনি তার বংশধরের দিকে ফিরলেন এবং বললেন, তিনি তোমাদের জন্য বানালেন কান, চোখ আর অন্তর। বাগাভীও একই কথা বলেন, সঙ্গে নিজের একটা কথা যোগ করেন: তোমাদের জন্য, 'বা'দা আন কুনতুম নুতাফান', তোমরা যখন ছিলে কয়েক ফোঁটা পানি, তার পরে। জালালাইন 'তোমাদের' বলতে বোঝায় তার বংশধরদের। তাঁদের পাঠে গড়া হলো পিতাকে, আর সম্বোধন করা হলো সন্তানদের।"
          },
          {
            "en": "Maududi, in Tafhim al-Qur'an, reads a meaning into the turn. Before the breathing, he says, man is spoken of in the third person, as one not yet worthy of being addressed; once the spirit had been breathed into him he became worthy of that honour, and so the verse speaks to him directly: He gave you the ears, the eyes and the hearts. That is Maududi's reading of the shift. The older commentators fetched here record the turn from him to you without giving it a reason.",
            "bn": "মওদূদী তাফহীমুল কুরআনে এই মোড়ের মধ্যে একটা অর্থ খুঁজে পান। তাঁর কথা হলো, রূহ ফুঁকে দেওয়ার আগে মানুষকে সরাসরি না ডেকে তার কথা বলা হয়েছে 'সে' বলে, কারণ তখনো সে সম্বোধনের যোগ্য হয়নি। রূহ পাওয়ার পর সে সেই সম্মানের যোগ্য হলো, তাই আয়াত তাকে সরাসরি বলে: তিনি তোমাদের দিয়েছেন কান, চোখ আর অন্তর। এটা মওদূদীর নিজস্ব পাঠ। এখানে সংগৃহীত প্রাচীন তাফসীরকারেরা 'তাকে' থেকে 'তোমাদের'-এ সরে যাওয়ার কথা উল্লেখ করেছেন, কিন্তু এর কোনো কারণ বলেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered, Then Weighed",
          "bn": "আগে সংগ্রহ, পরে বিচার"
        },
        "p": [
          {
            "en": "What the three gifts are for, the commentators say plainly. At-Tabari: hearing with which you hear voices, sight with which you see persons, and hearts with which you understand good from evil, so that you would thank Him for what He gave. Al-Muyassar speaks of the blessing of hearing and sight, by which sounds, colours, things and persons are told apart, and the blessing of reason, by which good is told from evil and benefit from harm. Ibn Kathir glosses al-af'ida in a single word: al-'uqul, minds.",
            "bn": "তিনটি নিয়ামত কীসের জন্য, তাফসীরকারেরা তা সোজা ভাষায় বলেন। তাবারী: কান, যা দিয়ে তোমরা আওয়াজ শোনো; চোখ, যা দিয়ে মানুষজন দেখো; আর অন্তর, যা দিয়ে ভালো আর মন্দ বুঝে আলাদা করো, যাতে যা দেওয়া হয়েছে তার জন্য তোমরা তাঁর শোকর করো। মুয়াসসার বলে শোনা আর দেখার নিয়ামতের কথা, যা দিয়ে আওয়াজ, রং, বস্তু আর মানুষ চেনা যায়। আর বলে আকলের নিয়ামতের কথা, যা দিয়ে ভালো-মন্দ আর উপকার-ক্ষতি আলাদা করা যায়। ইবন কাসীর 'আল-আফইদা'র ব্যাখ্যা দেন এক শব্দে: 'আল-উকূল', বুদ্ধি।"
          },
          {
            "en": "On the order, Maududi says that hearing and sight are the chief instruments by which man gains knowledge, and the heart is the mind that arranges what the senses bring, draws inferences and chooses a way to act. As-Sa'di sees a gift given in stages: He kept giving you benefits little by little, shay'an fa-shay'an, until He gave you hearing and sight. Tanwir al-Miqbas gives all three one purpose, to hear, see and perceive the truth and guidance. The article's own reading follows from these: the senses gather, the heart weighs, and both were given for the same end.",
            "bn": "ক্রম নিয়ে মওদূদী বলেন, শোনা আর দেখা হলো জ্ঞান অর্জনের প্রধান মাধ্যম। আর অন্তর হলো সেই বুদ্ধি, যা ইন্দ্রিয়ের আনা খবর সাজায়, তা থেকে সিদ্ধান্ত টানে, আর কাজের একটা পথ বেছে নেয়। সা'দী দেখেন ধাপে ধাপে দেওয়া এক দান: তিনি তোমাদের একটু একটু করে, 'শাইআন ফা-শাইআন', উপকার দিয়ে গেছেন, শেষে দিয়েছেন কান আর চোখ। তানবীরুল মিকবাস তিনটিরই এক উদ্দেশ্য বলে: হক ও হেদায়েত শোনা, দেখা আর উপলব্ধি করা। এসব থেকে এ লেখার নিজের পাঠ দাঁড়ায় এমন: ইন্দ্রিয় সংগ্রহ করে, অন্তর বিচার করে, আর দুটোই দেওয়া হয়েছে একই লক্ষ্যে।"
          }
        ]
      },
      {
        "h": {
          "en": "Little Thanks, or None",
          "bn": "সামান্য শোকর, নাকি শোকরই নেই"
        },
        "p": [
          {
            "en": "The verse ends qalilan ma tashkurun, and the commentators read it in two ways. At-Tabari takes it at its word: you thank your Lord with little thanks for the blessings He gave you. Al-Muyassar says the same. Al-Jalalayn adds a note on the grammar: the ma is extra, and it emphasises the littleness of the thanks. On this reading some thanks is given; it is simply small beside what was received.",
            "bn": "আয়াতের শেষ 'কালীলান মা তাশকুরূন'। তাফসীরকারেরা একে দুইভাবে পড়েন। তাবারী কথাটা আক্ষরিক অর্থে নেন: তোমাদের রব যে নিয়ামত দিয়েছেন, তার জন্য তোমরা সামান্যই শোকর করো। মুয়াসসারও একই কথা বলে। জালালাইন ব্যাকরণের একটা কথা যোগ করে: এখানে 'মা' অতিরিক্ত, আর তা শোকরের স্বল্পতাকে আরও জোরালো করে। এ পাঠে কিছু শোকর আদায় হয়, তবে যা পাওয়া হয়েছে তার তুলনায় তা খুবই সামান্য।"
          },
          {
            "en": "Al-Qurtubi reads it more sharply: you do not give thanks at all; bal takfurun, rather you deny. Al-Baghawi likewise: you do not thank the Lord of these blessings, fa-tuwahhidunahu, by affirming His oneness. On this reading little is a way of saying none, and the thanks in question is measured by tawhid. The two readings stand side by side in the sources, and the article leaves them that way, with neither preferred.",
            "bn": "কুরতুবী আরও কঠিনভাবে পড়েন: তোমরা মোটেই শোকর করো না, 'বাল তাকফুরূন', বরং অস্বীকার করো। বাগাভীও তেমনি বলেন: এই নিয়ামতগুলোর রবের শোকর তোমরা করো না, 'ফা-তুওয়াহহিদূনাহু', অর্থাৎ তাঁকে এক বলে মেনে নিয়ে শোকর করো না। এ পাঠে 'সামান্য' কথাটা আসলে 'একেবারেই না' বলার একটা ধরন। আর এখানে শোকরের মাপকাঠি তাওহীদ। দুটি পাঠই সূত্রগুলোতে পাশাপাশি আছে। এ লেখাও কোনোটিকে প্রাধান্য না দিয়ে দুটোকে সেভাবেই রেখে দেয়।"
          },
          {
            "en": "Ibn Kathir closes on what to do with the gifts. Little thanks, he says, for these faculties Allah has given you, and then: the truly blessed is whoever uses them in obedience to his Lord. As-Sa'di names whom the thanks is owed to: Him who created you and gave you your form. Read beside at-Tabari's so that you would thank Him, thanks here is less a word than a use: the ear, the eye and the heart, turned toward Him who made them.",
            "bn": "ইবন কাসীর শেষ করেন নিয়ামতগুলো দিয়ে কী করতে হবে সে কথায়। তিনি বলেন, আল্লাহ তোমাদের যে শক্তিগুলো দিয়েছেন, তার জন্য তোমাদের শোকর সামান্য। তারপর বলেন: সত্যিকার সৌভাগ্যবান সে, যে এগুলো তার রবের আনুগত্যে কাজে লাগায়। সা'দী বলে দেন শোকর কার পাওনা: যিনি তোমাদের সৃষ্টি করেছেন আর তোমাদের আকৃতি দিয়েছেন। তাবারীর 'যাতে তোমরা তাঁর শোকর করো' কথাটার পাশে রেখে পড়লে বোঝা যায়, শোকর এখানে মুখের কথার চেয়ে বেশি ব্যবহারের ব্যাপার: কান, চোখ আর অন্তরকে তাঁর দিকে ফিরিয়ে রাখা, যিনি এগুলো বানিয়েছেন।"
          }
        ]
      }
    ]
  },
  "32:10": {
    "sections": [
      {
        "h": {
          "en": "After the Gifts, a Doubt",
          "bn": "নিয়ামতের পরেই সন্দেহ"
        },
        "p": [
          {
            "en": "Wa-qalu a-idha dalalna fi l-ardi a-inna la-fi khalqin jadid, bal hum bi-liqa'i rabbihim kafirun: and they say, when we are lost in the earth, shall we really be in a new creation? Rather, they are disbelievers in the meeting with their Lord. The verse is 14 Arabic words. One introduces the speech, eight are the question, and the last five are what Allah says of those who asked it. Those five do not take up the puzzle. They show us the people behind it.",
            "bn": "ওয়া ক্বালূ আ-ইযা দ্বালালনা ফিল আরদ্বি আ-ইন্না লাফী খালক্বিন জাদীদ, বাল হুম বিলিক্বা-ই রাব্বিহিম কাফিরূন: তারা বলে, আমরা মাটিতে হারিয়ে গেলে কি সত্যিই আমাদের নতুন করে সৃষ্টি করা হবে? বরং তারা তাদের রবের সাক্ষাৎকেই অস্বীকার করে। আরবিতে আয়াতটি ১৪ শব্দের। একটি শব্দে কথার শুরু, আটটি শব্দে প্রশ্ন, আর শেষ পাঁচটি শব্দে প্রশ্নকারীদের সম্পর্কে আল্লাহর কথা। ওই পাঁচ শব্দ ধাঁধার জট খুলতে বসে না। ধাঁধার পেছনের মানুষগুলোকে দেখিয়ে দেয়।"
          },
          {
            "en": "At-Tabari names the speakers: those who associate partners with Allah and deny the raising. Al-Baghawi says simply, the deniers of the raising. The verse before, 32:9, spoke to people directly, reminding them of the hearing, sight and hearts they were given, and ended on how little they give thanks. Now the address turns to they. Read in order, the gifts are named, the thanks is found small, and the next thing reported is a doubt about ever standing before the Giver. That link is our own reading of the order.",
            "bn": "বক্তাদের পরিচয় দেন তাবারী: এরা আল্লাহর সঙ্গে শরিক করে, পুনরুত্থানকে মিথ্যা বলে। বাগাভী শুধু বলেন, পুনরুত্থানের অস্বীকারকারীরা। আগের আয়াত ৩২:৯ মানুষের সঙ্গে সরাসরি কথা বলেছিল। মনে করিয়ে দিয়েছিল তাদের দেওয়া কান, চোখ আর অন্তরের কথা, আর শেষে বলেছিল, তারা শোকর করে কত কম। এবার কথা ঘুরে যায় 'তারা'র দিকে। পরপর পড়লে দেখা যায়, নিয়ামতের কথা এল, শোকরের ঘাটতি ধরা পড়ল, আর তারপরই শোনা গেল নিয়ামতদাতার সামনে আদৌ দাঁড়াতে হবে কি না, তা নিয়ে সন্দেহ। এই যোগসূত্রটি আয়াতের ক্রম দেখে আমাদের নিজেদের পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Water Gone Into Milk",
          "bn": "দুধে মিলিয়ে যাওয়া পানি"
        },
        "p": [
          {
            "en": "The question rests on one verb, dalalna. Its root is well known for losing the right way, but here it is said of bodies. At-Tabari explains it by a rule: whatever is overcome by something else, until it is hidden in the thing that overcame it, has been lost in it. The Arabs say qad dalla l-ma'u fi l-laban, the water is lost in the milk, when the milk has so prevailed that the water can no longer be made out. Al-Baghawi and al-Qurtubi explain the word by the same saying.",
            "bn": "প্রশ্নটা দাঁড়িয়ে আছে একটি ক্রিয়ার উপর: দ্বালালনা। এর ধাতুটি পথ হারানোর অর্থেই বেশি পরিচিত, কিন্তু এখানে কথাটা বলা হচ্ছে শরীর নিয়ে। তাবারী একটা নিয়ম দিয়ে বোঝান: কোনো জিনিসের উপর অন্য কিছু যখন এমনভাবে ছেয়ে যায় যে সেটা তার ভেতরে ঢাকা পড়ে, তখন বলা হয় জিনিসটা ওর মধ্যে হারিয়ে গেছে। আরবরা বলে, ক্বাদ দ্বাল্লাল মা-উ ফিল লাবান, পানি দুধে হারিয়ে গেছে। দুধ এতটাই ছেয়ে গেছে যে পানিকে আর আলাদা করে চেনা যায় না। বাগাভী আর কুরতুবীও এই কথাটি দিয়েই শব্দটি বোঝান।"
          },
          {
            "en": "At-Tabari and al-Qurtubi add a line of al-Akhtal: you were the speck in a murky, foaming wave that the flood cast up, and it was utterly lost (our translation). In both pictures something small goes into something larger and cannot be picked out again. That is how the deniers see a body in the ground, so mingled with the soil that no one could tell the two apart. The same idiom is one of the readings gathered under 93:7, and the verb's two vowellings are set out under 6:56.",
            "bn": "তাবারী আর কুরতুবী আখতালের একটি পঙ্‌ক্তিও আনেন: তুমি ছিলে ঘোলা, ফেনিল ঢেউয়ের সেই কুটো, বান যাকে ছুড়ে ফেলল, আর সে একেবারে হারিয়ে গেল (আমাদের অনুবাদ)। দুটি ছবিতেই ছোট একটা জিনিস বড় কিছুর ভেতরে চলে যায়, তারপর তাকে আর বেছে তোলা যায় না। মাটির নিচের শরীরকে অস্বীকারকারীরা এভাবেই দেখে: মাটির সঙ্গে এমন মিশে গেছে যে কেউ আর আলাদা করতে পারবে না। এই বাগধারাটি ৯৩:৭ আয়াতে জড়ো করা অর্থগুলোরও একটি। আর ক্রিয়াটির দুই রকম স্বরচিহ্নের কথা আছে ৬:৫৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Perished, Scattered, Out of Sight",
          "bn": "ধ্বংস, ছড়িয়ে যাওয়া, চোখের আড়াল"
        },
        "p": [
          {
            "en": "What does being lost amount to? Mujahid, by two chains in at-Tabari, says: when we have perished. At-Tabari also words it as our flesh and bones becoming dust in the earth, and al-Muyassar says the same. For Ibn Kathir, our bodies were torn apart, scattered among the parts of the earth, and gone. For as-Sa'di, we decayed, were torn apart, and were scattered in places that are not known. Al-Qurtubi carries another sense from Qutrub: ghibna, we have gone out of sight in the earth.",
            "bn": "হারিয়ে যাওয়া মানে ঠিক কী? তাবারীর আনা দুই সনদে মুজাহিদ বলেন: যখন আমরা ধ্বংস হয়ে যাব। তাবারী কথাটা এভাবেও বলেন, আমাদের গোশত আর হাড় মাটিতে মিশে মাটি হয়ে গেছে। মুয়াসসারও তা-ই বলে। ইবন কাসীরের কথায়, আমাদের শরীর ছিন্নভিন্ন হয়ে জমিনের নানা অংশে ছড়িয়ে গেছে, শেষ হয়ে গেছে। সা'দীর কথায়, আমরা জীর্ণ হয়ে গেছি, ছিন্নভিন্ন হয়েছি, ছড়িয়ে পড়েছি এমন সব জায়গায় যা কারও জানা নেই। কুরতুবী কুতরুব থেকে আরেকটি অর্থ আনেন: গিবনা, আমরা মাটির ভেতরে চোখের আড়াল হয়ে গেছি।"
          },
          {
            "en": "Two early voices in at-Tabari explain this saying by another. Ad-Dahhak puts it as: when we are bones and crumbled fragments, shall we be raised as a new creation? Qatada simply recites the matching words of 17:49, where the stages of bone and crumb have their own article. Set side by side, the two sayings differ in one thing, as we read them. There the deniers describe what the body has turned into. Here they describe it as missing. The glosses above, from perishing to vanishing, are set down as each commentator gave them, and none of them argues against another.",
            "bn": "তাবারীর বর্ণনায় প্রথম যুগের দুজন এই কথাকে আরেকটি কথা দিয়ে বোঝান। দাহহাক বলেন: যখন আমরা হাড় আর চূর্ণবিচূর্ণ হয়ে যাব, তখন কি নতুন সৃষ্টি হয়ে আবার উঠব? কাতাদা সোজা ১৭:৪৯ আয়াতের মিলে যাওয়া কথাগুলোই পড়ে শোনান। হাড় থেকে গুঁড়ো হওয়ার ধাপগুলোর আলোচনা সেখানেই আছে। পাশাপাশি রাখলে আমাদের চোখে দুই কথায় একটা তফাত ধরা পড়ে। সেখানে তারা বলে শরীরটা কী হয়ে গেছে। এখানে বলে শরীরটাই নিখোঁজ। ধ্বংস হওয়া থেকে আড়াল হওয়া পর্যন্ত উপরের অর্থগুলো যাঁর যাঁর কথা হিসেবেই রাখা হলো। কেউ কারও কথা খণ্ডন করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lost, but to Whom?",
          "bn": "হারাল, কিন্তু কার কাছে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi follows the word into everyday speech. From Ibn as-Sikkit he has: adlaltu ba'iri, I lost my camel, when it has gone from you; and dalaltu l-masjida wa-d-dar, I lost the mosque or the house, when you do not know where it is. So too with anything that stays in its place while you cannot find the way to it. And of the dead people say udilla l-mayyit, he has been lost, when he has been buried, for which he cites a line of an-Nabigha.",
            "bn": "কুরতুবী শব্দটার পিছু নিয়ে চলে যান রোজকার কথাবার্তায়। ইবনুস সিক্কীত থেকে তিনি আনেন: আদ্বলালতু বা'ঈরী, আমার উট হারিয়েছি, যখন উটটা আপনার কাছ থেকে চলে গেছে। আর দ্বালালতুল মাসজিদা ওয়াদ দার, মসজিদ বা বাড়িটা হারিয়ে ফেলেছি, যখন আপনি জানেন না সেটা কোথায়। নিজের জায়গায় স্থির থাকা যে কোনো জিনিসের পথ খুঁজে না পেলে এভাবেই বলা হয়। আর মানুষকে দাফন করা হলে বলা হয় উদ্বিল্লাল মাইয়িত, মৃত মানুষটি হারিয়ে গেছে। এর পক্ষে তিনি নাবিগার একটি পঙ্‌ক্তি আনেন।"
          },
          {
            "en": "Look at these uses together. The mosque has not moved. The buried man lies where he was laid. In each case a thing is lost to someone, and the loss measures how far the searcher can reach. This is our reflection and not a saying of the commentators, but it opens the deniers' sentence. They say, when we are lost in the earth, and never say to whom. To their families, perhaps, and to those who come after. Whether such a loss could ever reach as far as their Lord is the step the sentence passes over in silence.",
            "bn": "ব্যবহারগুলো একসঙ্গে দেখুন। মসজিদ তো জায়গা ছেড়ে নড়েনি। দাফন করা মানুষটিও সেখানেই আছে, যেখানে তাকে শোয়ানো হয়েছিল। প্রতিবার একটা জিনিস হারাচ্ছে কারও না কারও কাছে। যে খুঁজছে তার নাগাল কতদূর, হারানো কথাটা সেটাই মেপে দেয়। এটা আমাদের নিজেদের ভাবনা, তাফসীরকারদের কথা নয়। তবু অস্বীকারকারীদের বাক্যটা এতে খুলে যায়। তারা বলে, মাটিতে হারিয়ে গেলে। কার কাছে হারাবে, তা আর বলে না। হয়তো পরিবারের কাছে, পরে যারা আসবে তাদের কাছে। সেই হারানো রবের কাছ পর্যন্তও পৌঁছাতে পারে কি না, বাক্যটা সে কথায় চুপ থেকে যায়।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse as its explanation. Al-Qurtubi only mentions a phrase from one, with no collection named, to show the verb used in the sense of being hidden. A report in al-Bukhari's Sahih, number 3481, which none of them brings here, tells of a scattered body. A man who feared his Lord had his sons burn him and scatter what was left; the earth was commanded to collect it, and he stood again and was forgiven. Its wording is given under 79:10.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের ব্যাখ্যা হিসেবে কোনো হাদীস আনে না। কুরতুবী কেবল একটি হাদীসের এক টুকরো কথা উল্লেখ করেন, কোন কিতাবের তা বলেন না। উদ্দেশ্য এটুকু দেখানো যে ক্রিয়াটি আড়াল হওয়ার অর্থেও আসে। ছড়িয়ে দেওয়া শরীর নিয়ে একটি বর্ণনা আছে সহীহ বুখারীর ৩৪৮১ নম্বরে, তবে তাঁদের কেউ সেটা এখানে আনেননি। এক ব্যক্তি রবের ভয়ে ছেলেদের দিয়ে নিজের দেহ পুড়িয়ে ছড়িয়ে দেওয়ার ব্যবস্থা করেছিল। জমিনকে হুকুম দেওয়া হলো সব জড়ো করতে। সে আবার উঠে দাঁড়াল, আর তাকে মাফ করা হলো। হাদীসটির ভাষ্য আছে ৭৯:১০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Soil They Began From",
          "bn": "যে মাটি থেকে শুরু"
        },
        "p": [
          {
            "en": "The second half of the question is a-inna la-fi khalqin jadid: shall we really be in a new creation? Al-Baghawi calls it istifham inkar, a question that means denial, and Ibn Kathir fills it out as: shall we come back after that state? Yet the surah spoke of that soil three verses earlier. In 32:7 Allah began the creation of man from clay. They point to the soil as the place where a human being ends, and the surah has just called it the place where the first human being began.",
            "bn": "প্রশ্নের দ্বিতীয় অংশ আ-ইন্না লাফী খালক্বিন জাদীদ: আমাদের কি সত্যিই নতুন করে সৃষ্টি করা হবে? বাগাভী একে বলেন ইসতিফহামু ইনকার, মানে যে প্রশ্ন আসলে অস্বীকার। ইবন কাসীর কথাটা পুরো করে দেন: ওই অবস্থার পরও কি আমরা ফিরে আসব? অথচ যে মাটির কথা তারা বলছে, তিনটি আয়াত আগেই তার কথা এসেছে। ৩২:৭ আয়াতে আল্লাহ মানুষের সৃষ্টি শুরু করেছেন কাদামাটি থেকে। তারা মাটিকে দেখায় মানুষের শেষ ঠিকানা হিসেবে। আর সূরাটি একটু আগেই বলে এসেছে, প্রথম মানুষের শুরুটাই সেখান থেকে।"
          },
          {
            "en": "The commentaries do not spell out that echo, but Ibn Kathir answers from the same direction. The return is far-fetched, he says, only in relation to their own feeble ability, not in relation to the power of the One who began them and created them from nothing, whose command, when He wills a thing, is to say to it, Be, and it is. As-Sa'di finds the same slip: they measured the Creator's power by their own. That false measure is worked through under 13:5 and 17:49. This verse adds the word that comes next.",
            "bn": "এই মিলটার কথা তাফসীরগুলো খুলে বলে না, তবে ইবন কাসীরের জবাব আসে একই দিক থেকে। তিনি বলেন, ফিরে আসাটা বহু দূরের ব্যাপার ঠেকে শুধু তাদের নিজেদের দুর্বল ক্ষমতার হিসাবে। যিনি তাদের শুরু করেছেন, শূন্য থেকে সৃষ্টি করেছেন, তাঁর ক্ষমতার হিসাবে নয়। তিনি কিছু চাইলে শুধু বলেন, হও, আর তা হয়ে যায়। সা'দীও একই ভুল ধরেন: তারা স্রষ্টার ক্ষমতা মেপেছে নিজেদের ক্ষমতা দিয়ে। এই ভুল মাপের আলোচনা আছে ১৩:৫ ও ১৭:৪৯ আয়াতে। এ আয়াতের নিজের কথাটা আসে ঠিক পরের শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rather: Fear Behind the Argument",
          "bn": "বরং: যুক্তির আড়ালে ভয়"
        },
        "p": [
          {
            "en": "Bal, rather. Allah does not say here how the raising will be done. He says that they are disbelievers in the meeting with their Lord. Al-Baghawi explains the meeting as the raising after death, and al-Muyassar places it on the Day of Resurrection. They had asked about bodies; the reply speaks of Someone to be met, and calls Him their Lord. The word returns in 32:14, said to those who forgot the meeting of that Day, and a closely matching phrase is studied under 30:8.",
            "bn": "বাল, অর্থাৎ বরং। মৃতদের কীভাবে ওঠানো হবে, আল্লাহ এখানে তা বলেন না। বলেন, এরা নিজেদের রবের সাক্ষাৎকেই অস্বীকার করে। বাগাভীর ব্যাখ্যায় এই সাক্ষাৎ মানে মৃত্যুর পর আবার ওঠা। মুয়াসসার একে রাখে ক্বিয়ামাতের দিনে। তারা প্রশ্ন করেছিল শরীর নিয়ে। জবাবে এল এমন একজনের কথা, যাঁর সামনে হাজির হতে হবে, আর তাঁকে বলা হলো তাদেরই রব। সাক্ষাৎ শব্দটি আবার আসে ৩২:১৪ আয়াতে, সেই দিনের সাক্ষাৎ যারা ভুলে ছিল তাদের উদ্দেশে। এর খুব কাছাকাছি একটি বাক্যের আলোচনা আছে ৩০:৮ আয়াতে।"
          },
          {
            "en": "What, then, does rather set aside? At-Tabari's answer is about motive. These people, he says, are not denying Allah's power to do what He wills. Rather, they disbelieve in the meeting with their Lord hadharan li-'iqabihi, wary of His punishment and afraid of being repaid for disobeying Him, and that is why they deny it. On this reading the talk of lost bodies stands in front of something else. The objection sounds like a matter of dust; the weight behind it is a life that does not want to be examined.",
            "bn": "তাহলে 'বরং' বলে সরিয়ে দেওয়া হলো কোন কথাটা? তাবারীর জবাব মনের কারণ নিয়ে। তিনি বলেন, আল্লাহ যা চান তা করতে পারেন, এই ক্ষমতা এরা অস্বীকার করছে না। এরা রবের সাক্ষাৎ অস্বীকার করে হাযারান লি-ইক্বাবিহী, তাঁর শাস্তির ভয়ে। নাফরমানির বদলা পেতে হবে, এই আশঙ্কাতেই তাদের অস্বীকার। এভাবে পড়লে হারানো শরীরের কথাটা দাঁড়িয়ে আছে অন্য একটা কিছুকে আড়াল করে। আপত্তিটা শুনতে মাটি নিয়ে। তার পেছনের আসল ভার এমন এক জীবন, যে জীবন হিসাবের মুখোমুখি হতে চায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Power Granted, Reckoning Refused",
          "bn": "ক্ষমতা মানে, হিসাব মানে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi agrees that power is not the issue, but explains the refusal differently. They do not deny that Allah is able to bring back, he writes, because they acknowledge His power; but they came to believe that there is no reckoning against them and that they will not meet Allah. At-Tabari describes people who dread the account. Al-Qurtubi describes people who have settled it in their minds that no account will be opened. The one is a fear, the other a conviction, and the same words could come out of either.",
            "bn": "প্রশ্নটা যে ক্ষমতা নিয়ে নয়, কুরতুবীও তা মানেন। তবে অস্বীকারের কারণ তিনি বলেন অন্যভাবে। তাঁর কথায়, আল্লাহ যে আবার ফিরিয়ে আনতে পারেন, এটা তারা অস্বীকার করে না, কারণ তাঁর ক্ষমতা তারা স্বীকার করে। কিন্তু তারা ধরে নিয়েছে, তাদের কোনো হিসাব হবে না, আল্লাহর সঙ্গে দেখাও হবে না। তাবারী এঁকেছেন এমন লোকের ছবি, যারা হিসাবকে ভয় পায়। কুরতুবীর ছবিতে লোকগুলো মনে মনে ঠিক করে ফেলেছে, হিসাবের খাতা খোলাই হবে না। একটা ভয়, অন্যটা বদ্ধমূল ধারণা। মুখের কথাটা কিন্তু দুই জায়গা থেকেই আসতে পারে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di take the question closer to how it was asked. For both, the deniers really did hold the return to be remote, and the cause was a mistake about power. Ibn Kathir then brings in the closing clause with wa li-hadha qala, and for this reason He said, so that the misjudged power and the denied meeting belong together. Three accounts stand here, then: they feared the meeting, they had ruled out the reckoning, they had measured Allah's power by their own. This article leaves them side by side.",
            "bn": "ইবন কাসীর আর সা'দী প্রশ্নটাকে নেন অনেকটা যেভাবে করা হয়েছিল সেভাবেই। দুজনের কাছেই অস্বীকারকারীরা সত্যি সত্যি ফিরে আসাকে বহু দূরের ব্যাপার ভাবত, আর তার গোড়ায় ছিল ক্ষমতা নিয়ে ভুল ধারণা। এরপর আয়াতের শেষ অংশ আনতে গিয়ে ইবন কাসীর বলেন ওয়া লিহাযা ক্বালা, এ কারণেই তিনি বলেছেন। ফলে ক্ষমতা নিয়ে ভুল আর সাক্ষাৎ অস্বীকার এক সুতোয় গাঁথা পড়ে। তাহলে ব্যাখ্যা দাঁড়াল তিনটি: তারা সাক্ষাৎকে ভয় পেত, তারা হিসাবের কথা বাদ দিয়ে রেখেছিল, তারা আল্লাহর ক্ষমতা মেপেছিল নিজেদের ক্ষমতা দিয়ে। এ লেখা তিনটিকেই পাশাপাশি রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer They Never Wanted",
          "bn": "যে জবাব তারা চায়নি"
        },
        "p": [
          {
            "en": "As-Sa'di draws a conclusion about the question itself. These words of theirs, he says, are not a search for the truth; they are wrongdoing, stubbornness and disbelief in the meeting with their Lord. Al-Muyassar says nearly the same: they hold it remote without seeking to arrive at the truth. Had their aim been to have the truth made clear, as-Sa'di adds, He would have made clear to them decisive proofs that set it before the mind's insight as plainly as the sun stands before the eye.",
            "bn": "সা'দী সিদ্ধান্ত টানেন খোদ প্রশ্নটা নিয়ে। তিনি বলেন, তাদের এই কথা সত্য খোঁজার জন্য নয়। এটা জুলুম, জেদ আর রবের সাক্ষাৎ অস্বীকার। মুয়াসসারও প্রায় একই কথা বলে: তারা একে বহু দূরের ব্যাপার ভাবে, অথচ সত্যে পৌঁছানোর কোনো চেষ্টা তাদের নেই। সা'দী আরও বলেন, সত্যটা স্পষ্ট হোক, এটাই যদি তাদের উদ্দেশ্য হতো, তাহলে তিনি তাদের এমন অকাট্য দলিল দেখিয়ে দিতেন, যাতে অন্তরের চোখে সত্যটা ধরা পড়ত ঠিক যেমন চোখের সামনে সূর্য।"
          },
          {
            "en": "This needs saying plainly. The verse describes particular deniers and what Allah, who knows hearts, says of them. It licenses nothing against any living person or community, and nobody may hear another's doubt and announce that fear or stubbornness is speaking. An honest question about the raising is not what is blamed here. What these two commentaries fault is asking with no wish for an answer. A child who asks how the dead can live again, a grieving friend, a student who is unsure: each deserves patience and the evidence the Qur'an itself offers.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নির্দিষ্ট কিছু অস্বীকারকারীর কথা বলে, আর তাদের সম্পর্কে বলছেন আল্লাহ, যিনি অন্তরের খবর রাখেন। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কারও সংশয় শুনে কেউ বলে দিতে পারে না, এ তো ভয়ের কথা, এ তো জেদের কথা। পুনরুত্থান নিয়ে সৎ প্রশ্নকে এখানে দোষ দেওয়া হয়নি। এই দুই তাফসীর দোষ ধরে সেই প্রশ্নের, যার জবাব পাওয়ার ইচ্ছাই নেই। যে শিশু জানতে চায় মৃতরা কীভাবে আবার বাঁচবে, যে বন্ধু শোকে ভেঙে পড়েছে, যে ছাত্র নিশ্চিত হতে পারছে না, তাদের পাওনা ধৈর্য, আর কুরআনের নিজের দেওয়া দলিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattered Seeds After Rain",
          "bn": "বৃষ্টির পরে ছড়ানো বীজ"
        },
        "p": [
          {
            "en": "That evidence, for as-Sa'di, starts with what the deniers already know: they were begun from nothing, and repeating is easier than beginning, a word whose sense is discussed under 30:27. Then he turns to dead earth. Allah sends rain down on it, it lives after its death, and its scattered seeds sprout. He had explained lost in the earth as tafarraqna, we were scattered, in places not known; now he speaks of mutafarriq budhuriha, its scattered seeds. The two words share one root, and, as we read it, the same ground holds both.",
            "bn": "সা'দীর কাছে সেই দলিলের শুরু এমন কথা দিয়ে, যা অস্বীকারকারীরা নিজেরাই জানে: তাদের শুরু হয়েছিল শূন্য থেকে, আর আবার করা প্রথমবার করার চেয়ে সহজ। এই 'সহজ' কথাটার মানে কী, সে আলোচনা আছে ৩০:২৭ আয়াতে। এরপর তিনি যান মরা জমিনের দিকে। আল্লাহ তাতে বৃষ্টি নামান, মরার পর জমিন বেঁচে ওঠে, তার ছড়ানো বীজগুলো গজায়। মাটিতে হারিয়ে যাওয়ার অর্থ তিনি করেছিলেন তাফাররাক্বনা, অজানা সব জায়গায় আমরা ছড়িয়ে গেছি। এবার বলছেন মুতাফাররিক্ব বুযূরিহা, জমিনের ছড়ানো বীজ। দুটি শব্দ একই ধাতুর। আমরা এভাবে পড়ি: দুটোকেই ধরে রেখেছে একই মাটি।"
          },
          {
            "en": "He offers it as proof of power, not as a description of how the raising takes place, and 32:27 returns to the dead field. The spoken reply to the deniers comes in 32:11, which has its own article. What stays from this verse is a change of subject. They wanted to talk about what becomes of a body, and Allah named a meeting. Many of us love someone whose grave we cannot visit, or cannot even place. They are lost to us, and nothing here says they are lost to Him. Our own meeting is still ahead, and there is time to prepare.",
            "bn": "এটা তিনি আনেন ক্ষমতার প্রমাণ হিসেবে, মৃতদের ঠিক কীভাবে ওঠানো হবে তার বর্ণনা হিসেবে নয়। মরা জমিনের কথা আবার আসে ৩২:২৭ আয়াতে। অস্বীকারকারীদের যে জবাব দিতে বলা হয়েছে, তা আসে ৩২:১১ আয়াতে, তার আলোচনা সেখানেই। এ আয়াত থেকে মনে থেকে যায় প্রসঙ্গ বদলের ব্যাপারটা। তারা কথা বলতে চেয়েছিল শরীরের কী দশা হয় তা নিয়ে, আর আল্লাহ বললেন এক সাক্ষাতের কথা। আমাদের অনেকেরই এমন প্রিয়জন আছে, যার কবরে যাওয়া হয় না, কবরটা কোথায় তা-ও হয়তো জানা নেই। আমাদের কাছে তারা হারিয়ে গেছে। তাঁর কাছেও হারিয়ে গেছে, এমন কথা এখানে কোথাও নেই। আর আমাদের নিজেদের সাক্ষাৎ এখনো সামনে, প্রস্তুতির সময় এখনো আছে।"
          }
        ]
      }
    ]
  },
  "32:11": {
    "sections": [
      {
        "h": {
          "en": "The Reply to Lost in Earth",
          "bn": "মাটিতে হারানোর জবাব"
        },
        "p": [
          {
            "en": "Qul yatawaffakum malaku al-mawti alladhi wukkila bikum, thumma ila rabbikum turja'un: say, the angel of death who has been put in charge of you will take you; then to your Lord you will be returned. The verse answers a question. In 32:10 the deniers asked: when we are lost in the earth, shall we really be in a new creation? The Qur'an added that, rather, they disbelieve in the meeting with their Lord. This verse is the reply the Prophet ﷺ is told to give them.",
            "bn": "কুল ইয়াতাওয়াফ্ফাকুম মালাকুল মাওতিল্লাযী উক্কিলা বিকুম, সুম্মা ইলা রাব্বিকুম তুরজাঊন: বলুন, তোমাদের দায়িত্বে নিযুক্ত মৃত্যুর ফেরেশতা তোমাদের প্রাণ নিয়ে যাবেন, তারপর তোমাদের রবের কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। আয়াতটি একটি প্রশ্নের জবাব। ৩২:১০ আয়াতে অস্বীকারকারীরা জিজ্ঞেস করেছিল: আমরা মাটিতে মিশে হারিয়ে গেলেও কি সত্যিই নতুন করে সৃষ্টি হব? কুরআন সঙ্গে সঙ্গে জানিয়ে দিয়েছে, আসলে তারা রবের সাক্ষাৎকেই অস্বীকার করে। নবী ﷺ-কে তাদের যে উত্তর দিতে বলা হলো, এই আয়াত সেটিই।"
          },
          {
            "en": "Al-Qurtubi names the link in one sentence: when Allah mentioned their finding the resurrection far-fetched, He mentioned their being taken in death, and that He brings them back. At-Tabari reads the command as: say, O Muhammad, to these who associate partners with Allah. Al-Muyassar addresses it the same way, to the Messenger, for these idolaters. Ma'arif al-Qur'an draws out the turn of the argument: the deniers are told to think of their own death, which is itself a great display of Allah's perfect power, and not something that simply happens on its own.",
            "bn": "যোগসূত্রটা কুরতুবী এক বাক্যে বলে দেন: পুনরুত্থানকে তারা অসম্ভব ভাবছিল, সে কথা উল্লেখ করার পর আল্লাহ উল্লেখ করলেন তাদের মৃত্যুর কথা, আর এ কথাও যে তিনিই তাদের আবার ফিরিয়ে আনবেন। তাবারী আদেশটির অর্থ করেন এভাবে: হে মুহাম্মাদ, আল্লাহর সঙ্গে যারা শরীক করে, তাদের বলুন। মুয়াসসারও একইভাবে রাসূলকে সম্বোধন করে, এই মুশরিকদের উদ্দেশে। মাআরিফুল কুরআন যুক্তির মোড়টা খুলে দেখায়। অস্বীকারকারীদের বলা হচ্ছে নিজেদের মৃত্যুর কথা ভাবতে। সেই মৃত্যু নিজেই আল্লাহর পূর্ণ ক্ষমতার এক বড় প্রকাশ, আপনা আপনি ঘটে যাওয়া কোনো ব্যাপার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Received to the Last Count",
          "bn": "শেষ সংখ্যাটি পর্যন্ত"
        },
        "p": [
          {
            "en": "At-Tabari explains yatawaffakum as yastawfi 'adadakum: he takes your number in full by seizing your souls. To show that sense of the verb he cites a line of rajaz verse about a clan whom Quraysh do not count in full among their number. He then glosses the relative clause plainly: the angel of death who has been put in charge of seizing your souls. The word for dying, on this reading, is a word from counting, the completion of a tally.",
            "bn": "তাবারী ইয়াতাওয়াফ্ফাকুম-এর ব্যাখ্যা দেন ইয়াসতাওফী আদাদাকুম দিয়ে: তোমাদের রূহ কবজ করে তিনি তোমাদের সংখ্যা পুরোপুরি বুঝে নেবেন। ক্রিয়াটির এই অর্থ বোঝাতে তিনি রাজায ছন্দের একটি পঙক্তি আনেন। তাতে এক গোত্রের কথা আছে, কুরাইশ যাদের নিজেদের সংখ্যার মধ্যে পুরো গোনে না। এরপর তিনি পরের অংশটি সহজ কথায় খুলে বলেন: মৃত্যুর ফেরেশতা, তোমাদের রূহ কবজের দায়িত্ব যাঁকে দেওয়া হয়েছে। এই পাঠে মৃত্যুর শব্দটা আসলে গণনার শব্দ, একটা হিসাব পূর্ণ হওয়া।"
          },
          {
            "en": "Al-Qurtubi traces the same root. Yatawaffa, he says, comes from tawaffa al-'adad, to take a number or a thing in full and gather all of it. One says tawaffahu Allah, Allah took his soul in full and then seized it; and one says tawaffaytu mali min fulan, I received my money from so-and-so in full. Al-Baghawi spells out what this means for the dying: he seizes their souls until not one is left of the number on whom death has been written.",
            "bn": "কুরতুবীও একই ধাতুর দিকে যান। তাঁর ব্যাখ্যায় ইয়াতাওয়াফ্ফা এসেছে তাওয়াফ্ফাল আদাদ থেকে, অর্থাৎ কোনো সংখ্যা বা জিনিস পুরোটা বুঝে নেওয়া, সবটা একত্র করা। আরবিতে বলা হয় তাওয়াফ্ফাহুল্লাহ: আল্লাহ তার রূহ পূর্ণভাবে বুঝে নিয়ে কবজ করলেন। আবার বলা হয় তাওয়াফ্ফাইতু মালী মিন ফুলান: অমুকের কাছ থেকে আমার পাওনা টাকা পুরোটা বুঝে পেয়েছি। মৃত্যুপথযাত্রীর বেলায় এর মানে কী, বাগাভী তা স্পষ্ট করেন। ফেরেশতা রূহ কবজ করতে থাকবেন, যতক্ষণ না মৃত্যু যাদের জন্য লেখা, সেই সংখ্যার একজনও বাকি থাকে।"
          },
          {
            "en": "Read this way, the verb carries a quiet reply to 32:10. The deniers pictured themselves scattered and lost in the soil, beyond anyone's tracking. The word chosen for their death is a word of exact accounting. Nothing about them is lost to Him who counts. Each of them is received in full, by number, at the appointed moment, and what has been received in full and kept is not beyond being returned.",
            "bn": "এভাবে পড়লে ক্রিয়াটির মধ্যেই ৩২:১০ আয়াতের এক নীরব জবাব পাওয়া যায়। অস্বীকারকারীরা ভেবেছিল, তারা মাটিতে ছড়িয়ে হারিয়ে যাবে, কেউ তাদের খোঁজ রাখতে পারবে না। অথচ তাদের মৃত্যুর জন্য বেছে নেওয়া শব্দটাই নিখুঁত হিসাবের শব্দ। যিনি গোনেন, তাঁর কাছ থেকে তাদের কিছুই হারায় না। নির্ধারিত মুহূর্তে প্রত্যেককে পুরোপুরি বুঝে নেওয়া হয়, সংখ্যা ধরে ধরে। আর যা পুরোপুরি বুঝে নিয়ে রেখে দেওয়া হয়েছে, তা ফিরিয়ে দেওয়া অসম্ভব কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Angel With Many Hands",
          "bn": "এক ফেরেশতা, বহু সহকারী"
        },
        "p": [
          {
            "en": "Who is the angel of death? Ibn Kathir says the apparent meaning of the verse is that he is one particular individual among the angels, as also appears from the hadith of al-Bara' which he quoted under Surah Ibrahim. He adds that the angel has helpers. He then says a hadith describes how those helpers and the angel share the work of drawing out the soul, but he names no collection for it, so this article leaves its detail aside.",
            "bn": "মৃত্যুর ফেরেশতা কে? ইবন কাসীর বলেন, আয়াতের বাহ্যিক অর্থ থেকে বোঝা যায়, তিনি ফেরেশতাদের মধ্যে নির্দিষ্ট একজন। সূরা ইবরাহীমের তাফসীরে তিনি বারা (রাঃ)-এর যে হাদীস এনেছেন, তা থেকেও এমনটাই বোঝা যায় বলে তিনি উল্লেখ করেন। সঙ্গে যোগ করেন, এই ফেরেশতার সহকারী আছেন। এরপর তিনি বলেন, এক হাদীসে আছে সহকারীরা আর ফেরেশতা কীভাবে রূহ বের করার কাজ ভাগ করে নেন। কিন্তু হাদীসটি কোন সংকলনের, তা তিনি জানান না। তাই এই লেখা তার খুঁটিনাটিতে যায় না।"
          },
          {
            "en": "The helpers are named in the other commentaries too. At-Tabari reports from Qatada: the angel of death takes you, and with him are helpers from among the angels. As-Sa'di glosses wukkila bikum as: Allah made him an agent over the seizing of souls, and he has helpers. Al-Baghawi says the same and specifies them: he has helpers from the angels of mercy and the angels of punishment. The one entrusted is a single angel; the work is carried out by many.",
            "bn": "সহকারীদের কথা অন্য তাফসীরেও আছে। তাবারী কাতাদা থেকে বর্ণনা করেন: মৃত্যুর ফেরেশতা তোমাদের প্রাণ নেবেন, আর তাঁর সঙ্গে থাকবেন ফেরেশতাদের মধ্য থেকে কিছু সহকারী। সা'দী উক্কিলা বিকুম-এর ব্যাখ্যায় বলেন, আল্লাহ তাঁকে রূহ কবজের দায়িত্বপ্রাপ্ত বানিয়েছেন, আর তাঁর সহকারী আছেন। বাগাভীও একই কথা বলেন এবং সহকারীদের পরিচয়ও দেন: রহমতের ফেরেশতা ও আযাবের ফেরেশতা। দায়িত্ব একজন ফেরেশতার, কিন্তু কাজটা সম্পন্ন হয় অনেকের হাতে।"
          },
          {
            "en": "Ma'arif al-Qur'an notices the grammar. Malak al-mawt is singular here, while 16:28 speaks in the plural of those whom the angels take in death. The commentary reads this as a hint that he does not work alone, and that many angels under him take part. It adds that death has a time fixed with Allah and a standing order carried out through angels; nobody dies merely because death happens by itself.",
            "bn": "মাআরিফুল কুরআন ব্যাকরণের দিকে নজর দেয়। এখানে মালাকুল মাওত, মৃত্যুর ফেরেশতা, একবচনে এসেছে। অথচ ১৬:২৮ আয়াতে বলা হয়েছে, ফেরেশতারা যাদের মৃত্যু ঘটায়, সেখানে শব্দটি বহুবচন। মাআরিফের মতে এতে ইঙ্গিত আছে যে তিনি একা এ কাজ করেন না, তাঁর অধীনে বহু ফেরেশতা এতে অংশ নেন। সেখানে আরও বলা হয়েছে, আল্লাহর কাছে প্রত্যেকের মৃত্যুর সময় নির্ধারিত, আর ফেরেশতাদের মাধ্যমে চলে এক স্থায়ী ব্যবস্থা। কেউ এমনি এমনি মারা যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Verses, One Taking",
          "bn": "তিন আয়াত, এক প্রাণহরণ"
        },
        "p": [
          {
            "en": "The Qur'an speaks of the taking of the soul in several ways. Here it is the angel of death who takes. In 6:61 it is Our messengers who take him. In 8:50 the angels take those who disbelieved. And in 39:42 Allah takes the souls at the time of their death. Al-Qurtubi gathers these verses in this very place, together with 67:2, about Him who created death and life, and asks how they fit together.",
            "bn": "রূহ নিয়ে যাওয়ার কথা কুরআন বলেছে কয়েকভাবে। এখানে প্রাণ নেন মৃত্যুর ফেরেশতা। ৬:৬১ আয়াতে বলা হয়েছে, আমার প্রেরিত ফেরেশতারা তার প্রাণ নিয়ে নেয়। ৮:৫০ আয়াতে ফেরেশতারা কাফিরদের প্রাণ নেয়। আর ৩৯:৪২ আয়াতে আল্লাহ নিজেই মৃত্যুর সময় প্রাণগুলো নিয়ে নেন। কুরতুবী ঠিক এই জায়গায় আয়াতগুলো এক করেন, সঙ্গে আনেন ৬৭:২ আয়াতও, যেখানে বলা হয়েছে তিনিই মৃত্যু ও জীবন সৃষ্টি করেছেন। তারপর প্রশ্ন তোলেন, এগুলো একসঙ্গে মেলে কীভাবে।"
          },
          {
            "en": "His answer comes in a passage that follows a remark of Ibn 'Atiyya. Allah created the angel of death and created at his hands the seizing of souls, drawing them out of the bodies; and He created troops who are with him and do his work by His command. The Creator of all is the real doer of every act. Then the formula: the angel of death seizes, the helpers do the labour, and Allah takes the soul out. This, al-Qurtubi says, is how the verses and the hadiths are reconciled.",
            "bn": "তাঁর উত্তর আসে ইবন আতিয়্যার এক মন্তব্যের পরের অংশে। আল্লাহ মৃত্যুর ফেরেশতাকে সৃষ্টি করেছেন, আর তাঁর হাতেই সৃষ্টি করেছেন রূহ কবজ করা, দেহ থেকে টেনে বের করা। তাঁর সঙ্গে আরও এক বাহিনী সৃষ্টি করেছেন, যারা আল্লাহর আদেশে তাঁর কাজই করে। সব কিছুর স্রষ্টাই প্রতিটি কাজের প্রকৃত কর্তা। এরপর আসে মূল সূত্রটি: মৃত্যুর ফেরেশতা কবজ করেন, সহকারীরা কাজে হাত লাগান, আর রূহ বের করে নেন আল্লাহ। কুরতুবী বলেন, আয়াত আর হাদীসগুলোর মধ্যে সমন্বয় এভাবেই।"
          },
          {
            "en": "Why, then, is the taking credited to the angel here? Because, al-Qurtubi answers, he is charged with it, by mediation and by direct handling, just as creating is elsewhere attributed to an angel, a point he made under Surat al-Hajj. Earlier in this commentary he states the principle outright: everything the angel does is by Allah's command and by His creating. A single act is described from three heights, and none of the descriptions cancels the others.",
            "bn": "তাহলে এখানে প্রাণহরণকে ফেরেশতার কাজ বলা হলো কেন? কুরতুবীর উত্তর: এ দায়িত্ব মৃত্যুর ফেরেশতার হাতে, মাধ্যম হিসেবেও, সরাসরি সম্পাদনকারী হিসেবেও, তাই কাজটি তাঁর নামে বলা হয়েছে। যেমন অন্য জায়গায় সৃষ্টির কাজকেও এক ফেরেশতার নামে বলা হয়েছে, সূরা হজ্জের আলোচনায় তিনি তা দেখিয়েছেন। এই তাফসীরের শুরুর দিকে তিনি মূলনীতিটাও সোজাসুজি বলে দেন: ফেরেশতা যা কিছু করেন, সবই আল্লাহর আদেশে এবং তাঁরই সৃষ্টিতে। একই কাজের বর্ণনা এসেছে তিনটি স্তর থেকে, আর কোনো বর্ণনাই অন্যটিকে বাতিল করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Title Given, Name Supplied",
          "bn": "যে নাম আয়াতে নেই"
        },
        "p": [
          {
            "en": "The verse gives the angel a title, not a name. The commentators supply it. Al-Baghawi writes simply that he is 'Izra'il. Al-Qurtubi says his name is 'Izra'il and that it means 'Abd Allah, the servant of Allah, referring back to what he wrote under al-Baqara. Ma'arif al-Qur'an uses the name throughout its discussion. Ibn Kathir is more careful about where the name comes from: he has been named 'Izra'il in some athar, reports from early authorities, and that is the well-known name, as Qatada and others said.",
            "bn": "আয়াতে ফেরেশতার পদবি আছে, নাম নেই। নামটা আসে তাফসীরকারদের কাছ থেকে। বাগাভী সরাসরি লেখেন, তিনি আযরাঈল। কুরতুবী বলেন, তাঁর নাম আযরাঈল, যার অর্থ আবদুল্লাহ, অর্থাৎ আল্লাহর বান্দা। এ কথা তিনি সূরা বাকারার আলোচনায় আগেই বলেছেন বলে উল্লেখ করেন। মাআরিফুল কুরআন পুরো আলোচনায় এই নামই ব্যবহার করে। ইবন কাসীর নামটির উৎস নিয়ে বেশি সাবধান। তাঁর ভাষায়, কিছু আসারে, অর্থাৎ পূর্বসূরিদের বর্ণনায়, তাঁকে আযরাঈল বলা হয়েছে। এটিই প্রসিদ্ধ নাম, কাতাদা ও আরও অনেকে তা বলেছেন।"
          },
          {
            "en": "None of the commentaries fetched for this verse cites a hadith that gives the name. Ibn Kathir's word athar marks its level: the name comes down from early authorities, it is widely known and used, and it is not the point of the verse. The verse's own word for him describes his work rather than who he is: who has been put in charge of you. What it asks the listener to hold on to is the appointment, and the return that follows it.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিতেই নামটি কোনো হাদীস থেকে আনা হয়নি। ইবন কাসীরের আসার শব্দটিই নামটির স্তর জানিয়ে দেয়। নামটি এসেছে পূর্বসূরিদের কাছ থেকে, বহুল পরিচিত, বহুল ব্যবহৃত, তবে আয়াতের মূল কথা এটা নয়। আয়াত তাঁকে যে শব্দে চিনিয়েছে, তা তাঁর পরিচয় নয়, তাঁর কাজ: তোমাদের দায়িত্বে যাঁকে নিযুক্ত করা হয়েছে। শ্রোতাকে আয়াত যা আঁকড়ে ধরতে বলে, তা এই নিয়োগ আর তার পরের প্রত্যাবর্তন।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Around the Angel",
          "bn": "ফেরেশতাকে ঘিরে বর্ণনা"
        },
        "p": [
          {
            "en": "The most widely carried report here is Mujahid's saying, which at-Tabari gives through several chains: the earth was gathered up for him and made like a basin, from which he takes wherever he wishes. Ibn Kathir, al-Baghawi and al-Qurtubi relay it as Mujahid's. Ibn Kathir notes that Zuhayr ibn Muhammad relayed something similar from the Prophet ﷺ as a mursal report, with a link missing, and al-Qurtubi that the meaning was narrated as the Prophet's words; neither grades it, so it stays here as Mujahid's saying.",
            "bn": "এখানে সবচেয়ে বেশি বর্ণিত কথাটি মুজাহিদের। তাবারী তা আনেন একাধিক সনদে: পৃথিবীকে তাঁর জন্য গুটিয়ে আনা হয়েছে, বানানো হয়েছে একটি থালার মতো, যেখান থেকে ইচ্ছামতো তিনি তুলে নেন। ইবন কাসীর, বাগাভী ও কুরতুবী সবাই এটিকে মুজাহিদের কথা হিসেবেই উদ্ধৃত করেন। ইবন কাসীর যোগ করেন, যুহাইর ইবন মুহাম্মাদ এর কাছাকাছি কথা নবী ﷺ থেকে মুরসাল সূত্রে বর্ণনা করেছেন, অর্থাৎ সনদের একটি কড়ি অনুপস্থিত। কুরতুবীও বলেন, এই অর্থ নবী ﷺ-এর বাণী হিসেবেও বর্ণিত হয়েছে। কেউই কোনো মান উল্লেখ করেননি। তাই এখানে এটি মুজাহিদের কথা হিসেবেই থাকছে।"
          },
          {
            "en": "On hadith, the result is short. Ibn Kathir points to the hadith of al-Bara' ibn 'Azib, quoted in his commentary on Surah Ibrahim. Abu Dawud's narration of it (4753) was checked: it describes a burial and the questioning in the grave, does not contain the passage on the angel of death, and carries no grading from Abu Dawud. Ibn Kathir and al-Qurtubi also relay a report through Ja'far ibn Muhammad from his father, about the Prophet ﷺ at a dying Ansari man's bedside; it names no Companion and is not graded. No tafsir here attaches a sound hadith to this verse.",
            "bn": "হাদীসের দিক থেকে ফলাফল সংক্ষিপ্ত। ইবন কাসীর বারা ইবন আযিব (রাঃ)-এর হাদীসের দিকে ইঙ্গিত করেন, যা তিনি সূরা ইবরাহীমের তাফসীরে এনেছেন। আবু দাউদের বর্ণনাটি (৪৭৫৩) মিলিয়ে দেখা হয়েছে। তাতে এক জানাযা আর কবরের প্রশ্নোত্তরের বিবরণ আছে, কিন্তু মৃত্যুর ফেরেশতার অংশটুকু নেই, আর আবু দাউদ এর কোনো মানও উল্লেখ করেননি। ইবন কাসীর ও কুরতুবী জাফর ইবন মুহাম্মাদ থেকে তাঁর পিতার সূত্রে আরেকটি বর্ণনা আনেন, এক আনসারী মুমূর্ষুর শিয়রে নবী ﷺ-এর উপস্থিতি নিয়ে। তাতে কোনো সাহাবীর নাম নেই, কোনো মানও দেওয়া হয়নি। এখানকার কোনো তাফসীর এই আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          },
          {
            "en": "The commentators leave one question divided: does the angel of death take the souls of animals? Ibn 'Atiyya, leaning on a narration none of these texts grades, held that animals die without his agency, humans being honoured by an angel's handling. Al-Qurtubi answers that the opposite has been narrated, and relays Malik's reply to a man asking about fleas: after lowering his head a long while, Malik asked whether they had souls, then said the angel of death takes them, citing 39:42. Ma'arif al-Qur'an sets out both sides without settling them.",
            "bn": "একটি প্রশ্নে তাফসীরকারেরা বিভক্ত: পশুপাখির রূহও কি মৃত্যুর ফেরেশতা কবজ করেন? ইবন আতিয়্যা এমন এক বর্ণনার উপর ভর করেছেন, যার মান এই তাফসীরগুলোর কোনোটিতে নেই। তাঁর মতে পশুপাখির মৃত্যু ফেরেশতার হাত ছাড়াই ঘটে, আর মানুষের সম্মান এই যে তার রূহ কবজ করেন একজন ফেরেশতা। কুরতুবী জবাবে বলেন, এর উল্টোটাও বর্ণিত হয়েছে। তিনি ইমাম মালিকের একটি উত্তর উদ্ধৃত করেন। এক ব্যক্তি জানতে চেয়েছিল, পিসুর মতো পোকার রূহও কি মৃত্যুর ফেরেশতা কবজ করেন? মালিক অনেকক্ষণ মাথা নিচু করে রইলেন, তারপর জিজ্ঞেস করলেন, ওদের কি প্রাণ আছে? উত্তর এল, হ্যাঁ। তখন তিনি বললেন, মৃত্যুর ফেরেশতাই ওদের রূহ কবজ করেন, আর প্রমাণ হিসেবে পড়লেন ৩৯:৪২ আয়াত। মাআরিফুল কুরআন দুই মতই তুলে ধরে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word the Jurists Weighed",
          "bn": "ফকীহদের তুলাদণ্ডে একটি শব্দ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the verse a second issue, about one word. Some scholars took wukkila bikum, put in charge of you, as evidence that wakala, appointing an agent to act for another, is permitted. He quotes Ibn al-'Arabi's objection: this is drawn from the verse's wording, not from its meaning. If that method were applied consistently, one would have to call 7:158, say, O mankind, I am the Messenger of Allah to you all, a deputyship for Allah and an agency in conveying His message.",
            "bn": "কুরতুবী আয়াতটির দ্বিতীয় একটি মাসআলা আনেন, একটিমাত্র শব্দ নিয়ে। কিছু আলেম উক্কিলা বিকুম, অর্থাৎ তোমাদের দায়িত্বে নিযুক্ত, কথাটিকে ওয়াকালার বৈধতার দলিল হিসেবে নিয়েছেন। ওয়াকালা মানে নিজের হয়ে কাজ করার জন্য অন্য কাউকে প্রতিনিধি বানানো। কুরতুবী এখানে ইবনুল আরাবীর আপত্তি উদ্ধৃত করেন: এ দলিল নেওয়া হয়েছে আয়াতের শব্দ থেকে, অর্থ থেকে নয়। এই পদ্ধতি সব জায়গায় চালালে ৭:১৫৮ আয়াতকেও, যেখানে বলা হয়েছে, হে মানুষ, আমি তোমাদের সবার প্রতি আল্লাহর রাসূল, বলতে হতো আল্লাহর পক্ষ থেকে প্রতিনিধিত্ব, তাঁর বার্তা পৌঁছানোর ওয়াকালা।"
          },
          {
            "en": "The same would follow, he says, for the command to give zakat, since Allah guaranteed every creature its provision and placed the provision of the poor with the rich. Rulings attach to words only when the words serve their original purpose. The verse in 9:111, Allah has purchased from the believers their selves and their wealth, uses the language of sale, yet no one reads it as a ruling on trade. If a meaning must be drawn here, Ibn al-'Arabi allows this much: a judge may appoint someone to take a due right by force from the debtor, without his consent.",
            "bn": "তাঁর মতে যাকাত দেওয়ার আদেশ সম্পর্কেও একই কথা বলতে হতো। কেননা আল্লাহ প্রতিটি প্রাণীর রিযকের দায়িত্ব নিয়েছেন, আর গরিবের রিযক রেখেছেন ধনীদের কাছে। শব্দের উপর বিধান তখনই বর্তায়, যখন শব্দটি তার আসল উদ্দেশ্যে ব্যবহৃত হয়। ৯:১১১ আয়াতে আছে, আল্লাহ মুমিনদের কাছ থেকে তাদের জান ও মাল কিনে নিয়েছেন। ভাষাটা বেচাকেনার, তবু কেউ একে কেনাবেচার বিধান হিসেবে পড়ে না। আয়াত থেকে কোনো অর্থ নিতেই হলে ইবনুল আরাবী এটুকু মানেন: বিচারক কাউকে নিযুক্ত করতে পারেন, যে দেনাদারের সম্মতি ছাড়াই তার কাছ থেকে প্রাপ্য হক জোর করে আদায় করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Returned, Not Simply Ended",
          "bn": "শেষ নয়, প্রত্যাবর্তন"
        },
        "p": [
          {
            "en": "Then to your Lord you will be returned. Ibn Kathir explains it as the day of your return and your rising from your graves for your recompense. Al-Baghawi: you come back to Him alive, and He repays you for your deeds. Al-Muyassar joins both halves of the verse: the angel seizes your souls when your terms end, and you will not be delayed by a single moment; then you are brought back to your Lord, who repays all your deeds, good with good and evil with evil.",
            "bn": "তারপর তোমাদের রবের কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। ইবন কাসীরের ব্যাখ্যায় এ হলো সেই দিন, যেদিন তোমরা ফিরবে, প্রতিদান পেতে কবর থেকে উঠে দাঁড়াবে। বাগাভী বলেন, তোমরা জীবিত অবস্থায় তাঁর কাছে পৌঁছাবে, আর তিনি তোমাদের আমলের প্রতিদান দেবেন। মুয়াসসার আয়াতের দুই অংশ একসঙ্গে বেঁধে দেয়। মেয়াদ ফুরোলে ফেরেশতা তোমাদের রূহ কবজ করবেন, এক মুহূর্তও দেরি হবে না। তারপর তোমাদের রবের কাছে ফিরিয়ে নেওয়া হবে, আর তিনি সব আমলের প্রতিদান দেবেন: ভালোর বদলে ভালো, মন্দের বদলে মন্দ।"
          },
          {
            "en": "As-Sa'di turns the clause back on its first hearers: He will repay you for your deeds, and you have denied the resurrection, so look at what Allah will do with you. The next verses show it. In 32:12 the criminals hang their heads before their Lord and ask to be sent back to do good, and in 32:14 they are told to taste the punishment for having forgotten the meeting of this Day. The return named in our verse is where those scenes begin.",
            "bn": "সা'দী বাক্যটিকে প্রথম শ্রোতাদের দিকেই ঘুরিয়ে দেন: তিনি তোমাদের আমলের প্রতিদান দেবেন, অথচ তোমরা পুনরুত্থান অস্বীকার করেছ, এবার দেখো আল্লাহ তোমাদের সঙ্গে কী করেন। পরের আয়াতগুলো তা-ই দেখায়। ৩২:১২ আয়াতে অপরাধীরা রবের সামনে মাথা নিচু করে দাঁড়িয়ে আবার পাঠিয়ে দেওয়ার মিনতি করে, যাতে ভালো কাজ করতে পারে। আর ৩২:১৪ আয়াতে তাদের বলা হয়, এই দিনের সাক্ষাৎ ভুলে থাকার শাস্তি এবার আস্বাদন করো। আমাদের আয়াতে যে প্রত্যাবর্তনের কথা, সেই দৃশ্যগুলোর শুরু সেখান থেকেই।"
          },
          {
            "en": "Those verses describe what they describe, about people who denied the meeting with their Lord; they license no verdict against any living person or community. The verse addresses its reader. It began from a death nobody disputes and ended at a return many would rather not think about, with nothing in between but an angel already appointed and a Lord to whom all go back. What it leaves open is only the state in which each of us is returned.",
            "bn": "ওই আয়াতগুলো যা বর্ণনা করে, তা-ই বর্ণনা করে, রবের সাক্ষাৎ অস্বীকারকারীদের সম্পর্কে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে রায় দেওয়ার অনুমতি এগুলো দেয় না। আয়াত সম্বোধন করে তার পাঠককেই। শুরু হয়েছিল এমন মৃত্যু দিয়ে, যা নিয়ে কারও বিতর্ক নেই। শেষ হলো এমন প্রত্যাবর্তনে, যার কথা অনেকে ভাবতেই চায় না। মাঝখানে আছেন শুধু আগে থেকে নিযুক্ত এক ফেরেশতা, আর সেই রব, যাঁর কাছে সবাই ফেরে। খোলা থাকে কেবল একটি প্রশ্ন: আমাদের প্রত্যেককে কোন অবস্থায় ফিরিয়ে নেওয়া হবে?"
          }
        ]
      }
    ]
  },
  "32:12": {
    "sections": [
      {
        "h": {
          "en": "The Question Gets Its Scene",
          "bn": "প্রশ্নের জবাব এবার দৃশ্যে"
        },
        "p": [
          {
            "en": "Wa-law tara idhi l-mujrimuna nakisu ru'usihim 'inda rabbihim: and if you could see when the criminals hang their heads before their Lord. In 32:10 a question was asked: once we are lost in the earth, shall we really be in a new creation? 32:11 replied that the angel of death would take them and that they would be returned to their Lord. As-Sa'di marks the next step: having mentioned their return to Him, Allah mentions their state as they stand before Him.",
            "bn": "ওয়া লাও তারা ইযিল মুজরিমূনা নাকিসূ রুঊসিহিম ইনদা রাব্বিহিম: আর আপনি যদি দেখতেন, অপরাধীরা যখন তাদের রবের সামনে মাথা নিচু করে থাকবে। ৩২:১০ আয়াতে একটা প্রশ্ন উঠেছিল: মাটিতে হারিয়ে গেলে আমরা কি সত্যিই আবার নতুন করে সৃষ্টি হব? ৩২:১১ জবাব দিয়েছে, মৃত্যুর ফেরেশতা তাদের প্রাণ নেবেন, তারপর রবের কাছেই তাদের ফেরানো হবে। এর পরের ধাপটা সা'দী ধরিয়ে দেন: তাঁর কাছে তাদের ফেরার কথা বলে আল্লাহ এবার বলছেন, তাঁর সামনে দাঁড়িয়ে তাদের অবস্থা কী হবে।"
          },
          {
            "en": "Who are the criminals? At-Tabari names them: the very people who said, when we are lost in the earth. Ibn 'Ashur agrees, and notices the word. The verse could have gone on saying they; it says al-mujrimun instead, to put on record that in saying what they said they committed a crime, that of belying the Messenger ﷺ and setting the proof aside. Abu as-Su'ud allows a second reading, the whole class of the guilty, with those speakers among them. As-Sa'di describes people who persisted in great sins.",
            "bn": "এই অপরাধীরা কারা? তাবারী সোজা বলে দেন: যারা বলেছিল 'মাটিতে হারিয়ে গেলে', তারাই। ইবন আশূর একমত, তবে তাঁর নজর পড়ে শব্দটির ওপর। আয়াত আগের মতো 'তারা' বলেই যেতে পারত, কিন্তু বলেছে আল-মুজরিমূন। এতে লিখিত হয়ে রইল যে ওই কথা বলে তারা অপরাধই করেছে: রাসূল ﷺ-কে মিথ্যা বলা আর প্রমাণকে অকেজো করে রাখার অপরাধ। আবুস সুঊদ আরেকটি অর্থের জায়গা রাখেন: অপরাধীদের গোটা শ্রেণি, ওই বক্তারাও যার মধ্যে পড়ে। সা'দীর বর্ণনায় এরা সেই মানুষ যারা বড় বড় গুনাহে অটল ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Eyes Are Called",
          "bn": "দেখার কথা বলা হচ্ছে কাকে"
        },
        "p": [
          {
            "en": "At-Tabari takes the you as the Prophet ﷺ: if you could see, O Muhammad, these people. Az-Zajjaj, quoted by al-Qurtubi, agrees and widens it: to address the Prophet ﷺ is to address his community. Al-Qurtubi then records a different view, from Abu al-'Abbas: the sense is, O Muhammad, say to the criminal, if you could see the criminals hanging their heads before their Lord, you would regret what you have done.",
            "bn": "তাবারীর মতে কথাটা বলা হচ্ছে নবী ﷺ-কে: হে মুহাম্মাদ, আপনি যদি এদের দেখতেন। কুরতুবী যাজ্জাজের কথা আনেন, তিনিও তা-ই বলেন, তবে পরিধি বাড়িয়ে দেন: নবী ﷺ-কে সম্বোধন মানে তাঁর উম্মতকেও সম্বোধন। এরপর কুরতুবী আবুল আব্বাস থেকে ভিন্ন একটি মত লেখেন। তাতে অর্থ দাঁড়ায়: হে মুহাম্মাদ, অপরাধীকে বলে দিন, রবের সামনে অপরাধীদের নিচু মাথা যদি সে দেখত, তাহলে নিজে যা করেছে তার জন্য অনুতপ্ত হতো।"
          },
          {
            "en": "Others hear no single addressee. Al-Muyassar writes: O you who are addressed. Ibn 'Ashur says the speech is turned to no one in particular, because their state is so plain to see that no one viewer is singled out for it. Abu as-Su'ud also includes everyone who is able to see, but he turns that reason down: what is being shown, he says, is how dreadful their state is, not how visible. Az-Zamakhshari, ar-Razi and Tantawi allow either, the Prophet ﷺ or anyone at all. The views are left side by side here. On several of them, the reader is among those told to look.",
            "bn": "অন্যরা এখানে নির্দিষ্ট কোনো শ্রোতা দেখেন না। মুয়াসসার লেখে: হে সম্বোধিত ব্যক্তি। ইবন আশূর বলেন, কথাটা বিশেষ কারও দিকে ফেরানো নয়, কারণ তাদের অবস্থা এতই প্রকাশ্য যে তা দেখার জন্য আলাদা করে কাউকে বেছে নিতে হয় না। আবুস সুঊদও দেখতে সক্ষম প্রত্যেককে এর মধ্যে ধরেন, কিন্তু ওই কারণটা তিনি মানেন না। তাঁর কথা, এখানে দেখানো হচ্ছে তাদের অবস্থা কত ভয়াবহ, কত প্রকাশ্য তা নয়। যামাখশারী, রাযী ও তানতাবী দুটোই সম্ভব মনে করেন: নবী ﷺ, অথবা যে কেউ। মতগুলো এখানে পাশাপাশিই থাকল। এর কয়েকটি ধরলে পাঠকও তাদের একজন, যাদের দেখতে বলা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "If, and Then Silence",
          "bn": "'যদি' বলে থেমে যাওয়া"
        },
        "p": [
          {
            "en": "The words wa-law tara idh open six other scenes too, in 6:27, 6:30, 6:93, 8:50, 34:31 and 34:51. The reflection on 6:27 explains what the missing then does to a listener, so only what is supplied for this verse is listed here. Al-Baghawi: you would see a wonder. Tantawi: something at which bodies shiver and hearts shake. Ibn al-Jawzi: something to take a lesson from. Ibn 'Atiyya gives the reason in a line: leaving it out is more frightening, since it leaves a person alone with the furthest reach of his own imagining.",
            "bn": "'ওয়া লাও তারা ইয' কথাটি দিয়ে আরও ছয়টি দৃশ্য শুরু হয়েছে: ৬:২৭, ৬:৩০, ৬:৯৩, ৮:৫০, ৩৪:৩১ ও ৩৪:৫১ আয়াতে। 'তাহলে' কথাটা না থাকলে শ্রোতার মনে কী ঘটে, তা ৬:২৭ আয়াতের আলোচনায় আছে। তাই এ আয়াতের ফাঁকা জায়গায় কে কী বসিয়েছেন, এখানে শুধু সেটুকু। বাগাভী: আপনি দেখতেন এক আশ্চর্য ব্যাপার। তানতাবী: এমন কিছু, যাতে শরীর শিউরে ওঠে আর অন্তর কেঁপে যায়। ইবনুল জাওযী: এমন কিছু, যা থেকে শিক্ষা নিতে হয়। ইবন আতিয়্যা কারণটা বলেন এক কথায়: না বলাটাই বেশি ভয়ের, কারণ মানুষ তখন নিজের কল্পনার শেষ সীমা পর্যন্ত একা একা চলে যায়।"
          },
          {
            "en": "As-Sa'di's completion is the longest, and it nearly sums up the verse: you would see an appalling matter, a distressing state, people who have lost, and a request that is not answered, because the time of respite has passed. The scene is still to come, yet az-Zamakhshari points out that law and idh both belong to the past. They fit, he says, because what is awaited from Allah is as sure as a thing already there.",
            "bn": "সবচেয়ে লম্বা করে ফাঁকটা পূরণ করেন সা'দী, আর তাতে আয়াতটির সারকথাই প্রায় এসে যায়: আপনি দেখতেন ভয়াবহ এক ব্যাপার, অস্থির করে তোলা এক অবস্থা, সব হারানো একদল মানুষ, আর এমন এক আবেদন যা কবুল হয় না, কারণ অবকাশের সময় পেরিয়ে গেছে। বলার ধরনেও একটা ব্যাপার খেয়াল করার মতো। দৃশ্যটি এখনো আসেনি, অথচ যামাখশারী দেখান, 'লাও' আর 'ইয' দুটোই অতীতের জন্য ব্যবহার হয়। তবু এখানে মানিয়ে যায়, কারণ আল্লাহর কাছ থেকে যা আসার কথা, তা এসে যাওয়া জিনিসের মতোই নিশ্চিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Heads Hang",
          "bn": "মাথা কেন নিচু"
        },
        "p": [
          {
            "en": "Nakisu ru'usihim. Tantawi explains naks as turning a thing over onto its head. Ibn 'Ashur says the nakis is someone who puts the top of a thing at the bottom, and that a person is said to do this to his head when he lowers it. Al-Baghawi: lowering their heads. The root is rare in the Qur'an, and the reflection on 21:65 names the other places.",
            "bn": "নাকিসূ রুঊসিহিম। তানতাবীর ব্যাখ্যায় নাকস মানে কোনো জিনিসকে তার মাথার ওপর উল্টে দেওয়া। ইবন আশূর বলেন, নাকিস হলো সে, যে কোনো জিনিসের ওপরের দিকটা নিচে নামিয়ে দেয়, আর মাথা নোয়ালে মানুষের বেলায়ও এ কথা বলা হয়। বাগাভী সহজ অর্থটাই দেন: তারা মাথা নিচু করে আছে। এ ধাতু কুরআনে খুব কমই এসেছে, বাকি জায়গাগুলোর কথা আছে ২১:৬৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "Why are they low? Al-Mawardi lists four answers, each with an earlier scholar's name: grief, abasement, shame, regret. At-Tabari's own gloss is shame before their Lord for the disobedience they had sent ahead in the world, and he cites Ibn Zayd, who joins two: they had grieved, and were ashamed. Ibn 'Atiyya names terror, abasement, despair and worry, as the punishment comes down and their souls still cling to going back. No answer is chosen here. We would only add that one lowered head may carry several of these at once.",
            "bn": "মাথা নিচু কেন? মাওয়ার্দী চারটি উত্তর দেন, প্রতিটির সঙ্গে আগের যুগের একজন আলিমের নাম: দুশ্চিন্তা, লাঞ্ছনা, লজ্জা, অনুতাপ। তাবারীর নিজের ব্যাখ্যা লজ্জা: দুনিয়ায় যে নাফরমানি তারা করে এসেছে, তার জন্য রবের সামনে লজ্জা। সঙ্গে তিনি আনেন ইবন যায়দের কথা, যেখানে দুটি একসঙ্গে: তারা দুঃখ পেয়েছে আর লজ্জিত হয়েছে। ইবন আতিয়্যা বলেন আতঙ্ক, লাঞ্ছনা, হতাশা আর দুশ্চিন্তার কথা: শাস্তি নেমে আসছে, অথচ মন তখনো ফিরে যাওয়ার আশা আঁকড়ে আছে। এখানে কোনো একটি উত্তর বেছে নেওয়া হচ্ছে না। আমরা শুধু এটুকু যোগ করি, একটি নিচু মাথা একসঙ্গে এর কয়েকটিই বইতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before Him, Calling Him Lord",
          "bn": "রবের সামনে, 'রব' বলেই ডাকা"
        },
        "p": [
          {
            "en": "'Inda rabbihim: before their Lord. Al-Qurtubi and al-Mawardi explain it as the time when their Lord calls them to account. Ibn 'Ashur reads it as a phrase of authority: they are under their Lord's judgement, as though held in a place from which nobody slips away. Ar-Razi weighs the word Lord. It shows how extreme the shame is, he says: a servant who has wronged his lord and then stands in front of him is as ashamed as a person can be.",
            "bn": "ইনদা রাব্বিহিম: তাদের রবের সামনে। কুরতুবী ও মাওয়ার্দীর ব্যাখ্যা, রব যখন তাদের হিসাব নেবেন, তখন। ইবন আশূর এর মধ্যে দেখেন কর্তৃত্বের কথা: তারা তাদের রবের হুকুমের অধীন, পাশ কাটানোর কোনো পথ নেই, যেন এমন জায়গায় আছে যেখান থেকে কেউ ছুটে যেতে পারে না। রাযী ভাবেন 'রব' শব্দটি নিয়ে। তাঁর মতে শব্দটি এসেছে লজ্জা কত তীব্র তা বোঝাতে। যিনি কারও রব, তাঁর সঙ্গে অন্যায় করে মানুষ যখন তাঁরই সামনে এসে দাঁড়ায়, তখন তার লজ্জার আর সীমা থাকে না।"
          },
          {
            "en": "Then, with no they say, comes their voice: Rabbana, our Lord. The reflections on 8:50 and 13:24 show the same pattern. Ar-Razi hears a reason in the gap. Someone overwhelmed by shame does not speak, so the word for speaking is dropped as a sign of how deep their shame goes. Ibn 'Ashur says they speak out of regret, admitting that what the Qur'an warned them of is true. We may add what the surah itself shows: 32:10 ended by saying that they disbelieve in the meeting with their Lord. The first word this verse lets us hear from them at that meeting is our Lord.",
            "bn": "তারপর 'তারা বলে' কথাটা ছাড়াই শোনা যায় তাদের গলা: রাব্বানা, হে আমাদের রব। একই ধরন দেখা যায় ৮:৫০ ও ১৩:২৪ আয়াতের আলোচনায়। এই ফাঁকের মধ্যে রাযী একটা কারণ শুনতে পান। লজ্জায় যে একেবারে নুয়ে পড়েছে, সে কথা বলে না। তাই বলার শব্দটাই বাদ গেছে, তাদের লজ্জা কত গভীর তার ইশারা হিসেবে। ইবন আশূর বলেন, তারা কথাটা বলছে অনুতাপে, আর মেনে নিচ্ছে যে কুরআনের সতর্কবাণী সত্য। সূরাটির ভেতর থেকেই আমরা এখানে একটা কথা যোগ করতে পারি। ৩২:১০ শেষ হয়েছিল এই বলে যে তারা তাদের রবের সাক্ষাৎ মানে না। সেই সাক্ষাতে এ আয়াত তাদের মুখের যে শব্দটি প্রথম শোনায়, তা 'আমাদের রব'।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen What, Heard What",
          "bn": "কী দেখল, কী শুনল"
        },
        "p": [
          {
            "en": "Absarna wa-sami'na: we have seen and we have heard. Neither verb is given an object, so the commentators say what was seen and heard. At-Tabari: we have seen the punishment we used to deny, and heard from You the confirmation of what Your messengers commanded us. Al-Baghawi adds a second view that turns the eyes inward: we have seen our own sins, and heard what was said about us. Ibn Kathir takes the hearing as obedience: now we hear what You say and obey Your command.",
            "bn": "আবসারনা ওয়া সামি'না: আমরা দেখেছি, আমরা শুনেছি। কী দেখেছে, কী শুনেছে, আয়াতে বলা নেই। তাই তাফসীরকারেরা তা বলে দেন। তাবারী: যে শাস্তিকে আমরা মিথ্যা বলতাম তা দেখেছি, আর আপনার রাসূলরা আমাদের যা আদেশ করতেন, তা যে সত্য, আপনার কাছ থেকেই শুনেছি। বাগাভী দ্বিতীয় একটি মত যোগ করেন, যেখানে চোখ ফেরে নিজের দিকে: আমরা নিজেদের গুনাহ দেখেছি, আর আমাদের সম্পর্কে যা বলা হয়েছে তা শুনেছি। ইবন কাসীরের কাছে এ শোনা মানে মেনে নেওয়া: এখন আমরা আপনার কথা শুনছি আর আপনার আদেশ মানছি।"
          },
          {
            "en": "Abu as-Su'ud offers a reading that needs no object: we have become people who see and hear, after being blind and deaf. On it, he says, their closing words, we are certain, lay claim to a sound heart as well, as if to say that before this they had understood nothing. Three verses earlier, 32:9 listed hearing, sight and hearts among Allah's gifts and added: little do you thank. The link to 32:9 is ours, not his. What they announce as new had been in their hands from the beginning.",
            "bn": "আবুস সুঊদ এমন একটি অর্থ দেন, যাতে 'কী' প্রশ্নটাই ওঠে না: আমরা ছিলাম অন্ধ আর বধির, এখন হয়েছি এমন মানুষ যারা দেখে ও শোনে। তাঁর মতে এ অর্থে শেষের 'আমরা নিশ্চিত' কথাটা সুস্থ অন্তরেরও দাবি, যেন বলছে, এর আগে আমরা কিছুই বুঝতাম না। এর তিনটি আয়াত আগে, ৩২:৯ আয়াতে, আল্লাহ তাঁর দানের মধ্যে গুনেছিলেন কান, চোখ আর অন্তর, তারপর বলেছিলেন: তোমরা সামান্যই শোকর করো। ৩২:৯ আয়াতের সঙ্গে এই মিলটা আমাদের ধরা, তাঁর নয়। যাকে তারা নতুন পাওয়া বলে জানাচ্ছে, তা শুরু থেকেই তাদের হাতে ছিল।"
          },
          {
            "en": "A further view in al-Qurtubi moves the seeing back into this life: our Lord, the argument is Yours; in the world we saw Your messengers and the wonders of Your creation, and heard their words, so we have no argument. He calls it an admission from them, followed by the request. Al-Alusi reports a similar view and leaves it with a remark that sounds like doubt: the state of this saying, he writes, is not hidden.",
            "bn": "কুরতুবীর আরেকটি মতে এই দেখা-শোনা দুনিয়ার জীবনের: হে আমাদের রব, প্রমাণ আপনার পক্ষেই। দুনিয়ায় আমরা আপনার রাসূলদের দেখেছি, আপনার সৃষ্টির বিস্ময় দেখেছি, তাঁদের কথাও শুনেছি। তাই আমাদের বলার কিছু নেই। তিনি একে বলেন তাদের স্বীকারোক্তি, যার পরে এসেছে আবেদন। আলূসীও কাছাকাছি একটি মত আনেন, তবে সঙ্গে যে মন্তব্য করেন তা সংশয়ের মতোই শোনায়: এ কথার অবস্থা গোপন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain, With No Tomorrow",
          "bn": "নিশ্চিত, কিন্তু আগামীকাল নেই"
        },
        "p": [
          {
            "en": "Inna muqinun: we are certain. Of what? At-Tabari: of Your oneness, that none but You should be worshipped, that You give life and death and raise those in the graves. An-Naqqash: of the resurrection. Yahya ibn Sallam: that what Muhammad ﷺ brought is true. Al-Qurtubi, who gives both names, adds another view: our doubts have left us now. As-Sa'di describes the kind of certainty it is. They have seen the matter with their own eyes, so it has become 'ayn yaqin, the certainty of sight. Ibn 'Atiyya reasons back from the word: in the world, then, they were not certain.",
            "bn": "ইন্না মূকিনূন: আমরা নিশ্চিত। কী নিয়ে নিশ্চিত? তাবারী: আপনার একত্ব নিয়ে, আপনি ছাড়া আর কেউ ইবাদতের যোগ্য নয়, আপনিই জীবন দেন, মৃত্যু দেন, কবরের মানুষকে আবার ওঠান। নাক্কাশ: পুনরুত্থান নিয়ে। ইয়াহইয়া ইবন সাল্লাম: মুহাম্মাদ ﷺ যা এনেছেন তা যে সত্য, তা নিয়ে। দুজনের নামই কুরতুবী দেন, তারপর আরেকটি মত যোগ করেন: আমাদের সন্দেহ এখন কেটে গেছে। এ নিশ্চয়তা কোন ধরনের, তা বলেন সা'দী। ব্যাপারটা তারা নিজের চোখে দেখে ফেলেছে, তাই তা হয়েছে আইনু ইয়াকীন, চোখে দেখা নিশ্চয়তা। ইবন আতিয়্যা শব্দটি থেকে পেছনের দিকে যুক্তি টানেন: তার মানে দুনিয়ায় তারা নিশ্চিত ছিল না।"
          },
          {
            "en": "Ibn 'Ashur reads the sentence as the ground of their promise: no doubt and no denial would now keep us from fulfilling it. Why does it not help? Qatada, in al-Mawardi, says they saw when seeing was of no use to them, and heard when hearing was of no use. Ar-Razi's first explanation is that they think belief is now in hand and only deeds are missing, yet faith is not accepted in the Hereafter, just as deeds are not. We may set beside this 32:24, which speaks of leaders who were certain of Allah's signs while there was still a life to be patient in.",
            "bn": "ইবন আশূরের মতে এ বাক্য তাদের প্রতিশ্রুতির ভিত্তি: এখন আর কোনো সন্দেহ বা অস্বীকার আমাদের কথা রাখতে বাধা দেবে না। তাহলে তা কাজে আসে না কেন? মাওয়ার্দীর উদ্ধৃতিতে কাতাদা বলেন, তারা দেখল যখন দেখে আর লাভ নেই, শুনল যখন শুনে আর লাভ নেই। রাযীর প্রথম ব্যাখ্যা, তারা ভাবছে ঈমান তো এখন হয়েই গেছে, বাকি শুধু আমল। অথচ আখিরাতে আমল যেমন কবুল হয় না, ঈমানও তেমনি হয় না। এর পাশে আমরা এই সূরারই ৩২:২৪ রাখতে পারি। সেখানে এমন ইমামদের কথা আছে, যাঁরা আল্লাহর নিদর্শনে নিশ্চিত ছিলেন তখনই, যখন সবর করার মতো জীবন হাতে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Nobody Takes Up",
          "bn": "যে প্রতিশ্রুতি নেওয়ার কেউ নেই"
        },
        "p": [
          {
            "en": "Fa-rji'na na'mal salihan: so return us, and we will do good. At-Tabari: send us back to the world, and we will work there in obedience to You. Al-Muyassar has them say that they have now repented. Ibn 'Ashur sets beside it the plea of 14:44, where people ask for a short delay so that they may answer the call, and the reflection on 23:100 gathers the other verses in which someone asks to go back.",
            "bn": "ফারজি'না না'মাল সালিহা: তাই আমাদের ফিরিয়ে দিন, আমরা নেক আমল করব। তাবারী: আমাদের দুনিয়ায় ফেরত পাঠান, সেখানে আমরা আপনার আনুগত্যে কাজ করব। মুয়াসসারের ব্যাখ্যায় তারা এ-ও বলে যে এখন তারা তওবা করেছে। ইবন আশূর এর পাশে রাখেন ১৪:৪৪ আয়াতের আবেদন, যেখানে মানুষ ডাকে সাড়া দেওয়ার জন্য অল্প একটু সময় চায়। ফিরে যেতে চাওয়ার অন্য আয়াতগুলো একসঙ্গে আছে ২৩:১০০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The verse ends with no reply in it. Ibn Kathir brings a reply from 6:27 to 6:29: their Lord knows that, returned to the world, they would be as they had been. Sufyan ath-Thawri, in al-Qurtubi, says that Allah declared them untruthful with the words of 6:28: were they returned, they would go back to what they were forbidden. How this can be known of a life never given is weighed in the reflection on 6:28. The next verse opens with another if, had We willed, and the reflection on 32:13 takes up that answer.",
            "bn": "আয়াতটি শেষ হয়, ভেতরে কোনো জবাব থাকে না। ইবন কাসীর জবাব আনেন ৬:২৭ থেকে ৬:২৯ আয়াত দিয়ে: তাদের রব জানেন, দুনিয়ায় ফেরত পাঠালে তারা আগের মতোই হবে। কুরতুবীর উদ্ধৃতিতে সুফিয়ান সাওরী বলেন, আল্লাহ তাদের কথা মিথ্যা বলে দিয়েছেন ৬:২৮ আয়াতে: ফেরত পাঠানো হলেও তারা নিষিদ্ধ কাজেই ফিরে যেত। যে জীবন দেওয়াই হবে না, তার কথা কীভাবে জানা যায়, সে আলোচনা আছে ৬:২৮ আয়াতে। এখানে এর পরেই ৩২:১৩ শুরু হয় আরেকটি 'যদি' দিয়ে, 'আমি যদি চাইতাম'। সেই জবাবের কথা আছে তার নিজের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Said While It Can Be Done",
          "bn": "করার সময় থাকতেই বলা"
        },
        "p": [
          {
            "en": "The verse describes people whom Allah Himself calls criminals, on a Day whose judgement is His. It licenses nothing against any living person or community, and it lets no one place a neighbour, or someone who has died, in that row. Nor is their shame a sight to enjoy; Ibn al-Jawzi's word for it was a lesson, and a lesson is for whoever is looking. Whoever is already bent with regret over the past can notice where they stand: still on this side of the scene, where 39:53 forbids despairing of Allah's mercy.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই মানুষদের কথা বলছে, যাদের আল্লাহ নিজে অপরাধী বলেছেন, এমন এক দিনে যেদিনের বিচার শুধু তাঁর। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। পাশের মানুষটিকে, কিংবা যিনি মারা গেছেন তাঁকে, ওই সারিতে দাঁড় করানোর অধিকারও কাউকে দেয় না। তাদের লজ্জা দেখে আনন্দ পাওয়ারও কিছু নেই। ইবনুল জাওযী একে বলেছেন শিক্ষা নেওয়ার জিনিস, আর শিক্ষা তো যে দেখছে তার জন্যই। অতীতের অনুতাপে যাঁর মাথা আগেই নুয়ে আছে, তিনি খেয়াল করুন কোথায় দাঁড়িয়ে আছেন: এখনো এই দৃশ্যের এপারে, যেখানে ৩৯:৫৩ আল্লাহর রহমত থেকে নিরাশ হতে নিষেধ করে।"
          },
          {
            "en": "The commentaries read here bring no hadith on this verse. A general narration, not attached to it, is in al-Bukhari's Sahih (7235): from Abu Hurayra (RA), the Prophet ﷺ asks people not to long for death: someone doing good may yet do more, and someone doing wrong may yet turn back. Its wording is in the reflection on 2:95. If you are in such pain that you have thought of ending your life, neither that hadith nor this scene rebukes you. We read the hadith as saying that your days still hold good. Please stay, tell someone you trust today, and reach a doctor, a helpline or emergency help.",
            "bn": "এখানে যেসব তাফসীর পড়া হয়েছে, সেগুলো এ আয়াতে কোনো হাদীস আনে না। আয়াতটির সঙ্গে যুক্ত নয়, এমন সাধারণ একটি হাদীস আছে সহীহ বুখারীতে (৭২৩৫)। আবু হুরায়রা (রাঃ) থেকে বর্ণিত, নবী ﷺ মৃত্যু কামনা না করতে বলেছেন: যে ভালো কাজ করছে সে হয়তো আরও করবে, আর যে মন্দ করছে সে হয়তো ফিরে আসবে। এর শব্দগুলো আছে ২:৯৫ আয়াতের আলোচনায়। আপনি যদি এত কষ্টে থাকেন যে নিজের জীবন শেষ করে দেওয়ার কথা মনে এসেছে, তাহলে ওই হাদীস বা এই দৃশ্য, কোনোটিই আপনাকে তিরস্কার করছে না। আমরা হাদীসটি এভাবে বুঝি: আপনার সামনের দিনগুলোতে এখনো কল্যাণ আছে। দয়া করে থেকে যান। আজই বিশ্বস্ত কাউকে কথাটা বলুন, আর চিকিৎসক, হেল্পলাইন বা জরুরি সেবার সাহায্য নিন।"
          },
          {
            "en": "The time those people ask for is still in your hands. The reflections on 32:13 and 32:15 turn their plea towards a living reader, and the second sets beside this scene the people who go down in prostration when they are reminded. A suggestion of our own: think of the one deed you would beg to be sent back for, and do a part of it before you sleep. And if regret has already lowered your head, let it go down in prostration too. Their first word, our Lord, is one you can say tonight, with time still to live by it.",
            "bn": "ওই মানুষগুলো যে সময় চায়, তা এখনো আপনার হাতে আছে। তাদের আবেদন থেকে জীবিত পাঠকের কী নেওয়ার আছে, সে কথা আছে ৩২:১৩ ও ৩২:১৫ আয়াতের আলোচনায়। দ্বিতীয়টি এই দৃশ্যের পাশে রাখে সেই মানুষদের, মনে করিয়ে দিলে যাঁরা সিজদায় লুটিয়ে পড়েন। আমাদের নিজেদের একটা পরামর্শ: ভাবুন, কোন একটি কাজের জন্য আপনি ফিরে আসার মিনতি করতেন, আর ঘুমানোর আগেই তার একটা অংশ করে ফেলুন। অনুতাপে যদি মাথা আগেই নুয়ে থাকে, তাকে সিজদাতেও নামতে দিন। তাদের মুখের প্রথম শব্দ, 'আমাদের রব', আপনি আজ রাতেই বলতে পারেন, আর সে কথা মেনে বাঁচার সময়ও এখনো আছে।"
          }
        ]
      }
    ]
  },
  "32:13": {
    "sections": [
      {
        "h": {
          "en": "The Plea and Its Answer",
          "bn": "আকুতি ও তার জবাব"
        },
        "p": [
          {
            "en": "Wa-law shi'na la-atayna kulla nafsin hudaha: and had We willed, We would have given every soul its guidance. The verse does not open a new subject; it answers a scene. In 32:12 the criminals stand before their Lord with heads bowed and say, Our Lord, we have seen and heard, so return us and we will do righteous work; we are certain now. In 32:14 they are told to taste the punishment for having forgotten the meeting of this Day. Between the plea and that sentence stand these sixteen Arabic words, built on an if and a but.",
            "bn": "ওয়া লাও শি'না লাআতাইনা কুল্লা নাফসিন হুদাহা: আর আমি চাইলে প্রত্যেক প্রাণকে তার হিদায়াত দিয়ে দিতাম। আয়াতটি নতুন কোনো প্রসঙ্গ খোলে না, একটা দৃশ্যের জবাব দেয়। ৩২:১২ আয়াতে অপরাধীরা রবের সামনে মাথা নিচু করে দাঁড়িয়ে বলছে: হে আমাদের রব, আমরা দেখলাম ও শুনলাম, আমাদের ফিরিয়ে দিন, আমরা নেক আমল করব, এখন আমরা নিশ্চিত বিশ্বাসী। ৩২:১৪ আয়াতে তাদের বলা হচ্ছে, এ দিনের সাক্ষাৎ ভুলে থাকার শাস্তি এবার আস্বাদন কর। আকুতি আর রায়ের মাঝখানে এই ষোলোটি আরবি শব্দ, যার ভিত একটা 'যদি' আর একটা 'কিন্তু'।"
          },
          {
            "en": "Ibn Kathir reads the three verses as one passage. He glosses the plea as their saying that now they hear what He says and will obey, and their certainty as being sure, at last, that His promise is true and the meeting with Him is true. But the Lord, he adds, knows that if He sent them back to this world they would behave as they did before, denying His signs and opposing His messengers, and he cites 6:27. That last remark matters, because one reading of our verse takes it as the very answer to their request to be returned.",
            "bn": "ইবন কাসীর তিনটি আয়াতকে একটানা একটি অংশ হিসেবে পড়েন। তাঁর ব্যাখ্যায় আকুতির মানে: এখন আমরা আপনার কথা শুনছি, আনুগত্য করব। আর 'নিশ্চিত' মানে, শেষ পর্যন্ত তারা বুঝেছে যে তাঁর ওয়াদা সত্য, তাঁর সাক্ষাৎও সত্য। তবে তিনি যোগ করেন, রব জানেন, তাদের দুনিয়ায় ফেরত পাঠালে তারা আগের মতোই চলবে: তাঁর নিদর্শন অস্বীকার করবে, রাসূলদের বিরোধিতা করবে। এখানে তিনি ৬:২৭ আয়াতের উল্লেখ করেন। শেষ কথাটা গুরুত্বপূর্ণ, কারণ একটি ব্যাখ্যায় এই আয়াতকেই ফিরে যাওয়ার আবদারের সরাসরি জবাব ধরা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Here, or After the Return",
          "bn": "দুনিয়ায়, নাকি আখিরাতে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records from an-Nahhas two sayings on what the condition refers to. The first: it concerns this world. The second: the run of the speech shows that it concerns the Hereafter, so the sense is, had We willed, We would have returned them to the world and to the trial, as they asked. And Allah knew, the account continues, that had He returned them they would have gone back to the same, as He says in 6:28: and were they returned, they would return to what they were forbidden. That verse has its own article and is only cited here.",
            "bn": "কুরতুবী নাহহাস থেকে উল্লেখ করেন, শর্তটি কোন জগতের কথা বলছে, তা নিয়ে দুটি মত আছে। প্রথম মত: এটা দুনিয়ার কথা। দ্বিতীয় মত: বক্তব্যের ধারা দেখায়, এটা আখিরাতের কথা। তখন অর্থ দাঁড়ায়, আমি চাইলে তাদের আবদার অনুযায়ী দুনিয়ায় আর পরীক্ষার জীবনে ফিরিয়ে দিতাম। বর্ণনাটি আরও বলে, আল্লাহ জানতেন, ফিরিয়ে দিলে তারা আবার আগের পথেই যেত। যেমন ৬:২৮ আয়াতে তিনি বলেছেন: তাদের ফিরিয়ে দেওয়া হলেও যা থেকে নিষেধ করা হয়েছিল, তারা আবার তা-ই করত। সে আয়াতের আলাদা প্রবন্ধ আছে, এখানে শুধু উল্লেখ।"
          },
          {
            "en": "Al-Qurtubi also brings Muhammad ibn Ka'b al-Qurazi for this setting: in his report the verse is the reply given when they said, Our Lord, we have seen and heard, so return us. Al-Qurtubi takes it from Ibn al-Mubarak's Raqa'iq, where it sits inside a long hadith, and gives no grading, so it is noted here only as a report. At-Tabari, al-Baghawi and al-Muyassar read the condition as guidance to faith in this life. An-Nahhas sets the two sayings side by side without choosing, and so does this page. No fetched commentary attaches a hadith graded sound to this verse.",
            "bn": "এই প্রেক্ষাপটের পক্ষে কুরতুবী মুহাম্মাদ ইবন কা'ব আল-কুরাযীর কথাও আনেন। তাঁর বর্ণনায়, অপরাধীরা যখন বলল, হে আমাদের রব, আমরা দেখলাম ও শুনলাম, আমাদের ফিরিয়ে দিন, তখন এই আয়াত দিয়েই তাদের জবাব দেওয়া হয়। কুরতুবী এটি নিয়েছেন ইবনুল মুবারকের 'রাকাইক' থেকে, যেখানে এটি একটি দীর্ঘ হাদীসের ভেতরে আছে। তিনি এর কোনো মান উল্লেখ করেননি, তাই এখানে শুধু বর্ণনা হিসেবেই রাখা হলো। অন্যদিকে তাবারী, বাগাভী ও মুয়াসসার শর্তটিকে পড়েন এ জীবনে ঈমানের হিদায়াত হিসেবে। নাহহাস দুটি মত পাশাপাশি রেখেছেন, কোনোটিকে বেছে নেননি, এ লেখাও তা-ই করছে। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে সহীহ মানের কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rushd and Tawfiq",
          "bn": "রুশদ আর তাওফীক"
        },
        "p": [
          {
            "en": "What would the gift have been? At-Tabari answers in a sentence turned to the Prophet ﷺ: had We willed, O Muhammad, We would have given these who associate partners with Allah, from your people and from others among the people of disbelief, their guidance, meaning their rushd, sound direction, and their tawfiq, being enabled, to faith in Allah. Al-Baghawi glosses hudaha with the same two words, and al-Muyassar names the same people and the same pair. On this gloss, what is meant is more than a message delivered: it is being turned towards faith and enabled to reach it.",
            "bn": "দান হলে সেটা কী হতো? তাবারীর জবাব নবী ﷺ-কে সম্বোধন করে: হে মুহাম্মাদ, আমি চাইলে আপনার কওমের মুশরিকদের আর অন্যান্য কাফিরদেরও তাদের হিদায়াত দিয়ে দিতাম। হিদায়াত মানে এখানে তাদের রুশদ, অর্থাৎ সঠিক দিশা, আর আল্লাহর প্রতি ঈমানের তাওফীক, অর্থাৎ সে পথে পৌঁছানোর সামর্থ্য। বাগাভী হুদাহা শব্দের ব্যাখ্যায় ঠিক এই দুটি শব্দই ব্যবহার করেন, আর মুয়াসসার একই লোকদের কথা বলে একই জোড়া শব্দে। এ ব্যাখ্যায় উদ্দেশ্য কেবল বার্তা পৌঁছে দেওয়া নয়। উদ্দেশ্য হলো মানুষকে ঈমানের দিকে ফিরিয়ে দেওয়া, আর সেখানে পৌঁছানোর সামর্থ্য দেওয়া।"
          },
          {
            "en": "At-Tabari closes with Qatada, through Bishr, Yazid and Sa'id: had Allah willed, He would have guided all people; had Allah willed, He would have sent down on them a sign from the sky, and their necks would have stayed bowed to it. The second clause is the wording of 26:4, which has its own article. Ibn Kathir, for his part, sets our verse beside 10:99: and had your Lord willed, those on earth would have believed, all of them together. That verse too is treated elsewhere in this module, so it is only named here, not retold.",
            "bn": "তাবারী শেষ করেন কাতাদার কথা দিয়ে, বিশর, ইয়াযীদ ও সাঈদের সূত্রে: আল্লাহ চাইলে সব মানুষকে হিদায়াত দিতেন। আল্লাহ চাইলে আকাশ থেকে তাদের উপর এমন নিদর্শন নামাতেন, যার সামনে তাদের ঘাড় নত হয়েই থাকত। দ্বিতীয় বাক্যটি হুবহু ২৬:৪ আয়াতের ভাষা, যার আলাদা প্রবন্ধ আছে। ইবন কাসীর এ আয়াতকে রাখেন ১০:৯৯ আয়াতের পাশে: তোমার রব চাইলে পৃথিবীতে যারা আছে, তারা সবাই মিলে ঈমান আনত। সে আয়াতেরও আলোচনা এ মডিউলের অন্য জায়গায় আছে, তাই এখানে শুধু নাম নেওয়া হলো, পুনরাবৃত্তি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Wisdom Declines",
          "bn": "যেখানে প্রজ্ঞা সায় দেয় না"
        },
        "p": [
          {
            "en": "As-Sa'di opens with a sentence about all that has just been described: all of this is by Allah's decree and measure, in that He did not come between them and disbelief and sins. That is why, he says, the verse follows: had We willed, We would have guided all people and gathered them upon guidance, for Our will is fit for that. But wisdom refuses that they should all be upon guidance. In his reading the limit lies not in the power of the will, which could do it, but in what wisdom chooses.",
            "bn": "সা'দী শুরু করেন সদ্য বর্ণিত সবকিছু নিয়ে একটি বাক্য দিয়ে: এ সবই আল্লাহর ফয়সালা ও তাকদীর অনুযায়ী, কারণ তিনি তাদের আর কুফর ও গুনাহের মাঝখানে বাধা হয়ে দাঁড়াননি। এ কারণেই, তিনি বলেন, আয়াতটি আসে: আমি চাইলে সব মানুষকে হিদায়াত দিতাম, সবাইকে হিদায়াতের উপর একত্র করতাম, কেননা আমার ইচ্ছা সে কাজে সক্ষম। কিন্তু প্রজ্ঞা চায় না যে সবাই হিদায়াতের উপর থাকুক। তাঁর পাঠে সীমাটা ইচ্ছার ক্ষমতায় নয়, ইচ্ছা তো পারত। সীমা টানে প্রজ্ঞা, সে যা বেছে নেয় তাতে।"
          },
          {
            "en": "He then joins the two halves of the verse. Haqqa l-qawl, he says, means it became binding and was fixed with a fixity in which there is no change. This promise has to come about and there is no turning away from it, so its causes, disbelief and sins, have to be established. The promise, in his account, arrives through causes, and he names them. Al-Muyassar says it in fewer words: Hell will be filled from them because they chose misguidance over guidance. Both name the cause as what the people themselves did.",
            "bn": "এরপর তিনি আয়াতের দুই অংশকে জুড়ে দেন। তাঁর ভাষায়, হাক্কাল কাওল মানে কথাটি অবধারিত হয়ে গেছে, এমনভাবে স্থির হয়েছে যে তাতে আর কোনো বদল নেই। এ ওয়াদা পূর্ণ হবেই, এ থেকে সরে যাওয়ার পথ নেই। তাই এর কারণগুলোও প্রতিষ্ঠিত হতে হবে, আর সে কারণ হলো কুফর ও গুনাহ। অর্থাৎ তাঁর ব্যাখ্যায় ওয়াদা আসে কারণের পথ ধরে, আর কারণগুলোর নামও তিনি বলে দেন। মুয়াসসার কথাটা আরও সংক্ষেপে বলে: জাহান্নাম তাদের দিয়ে পূর্ণ হবে, কারণ তারা হিদায়াতের বদলে গোমরাহি বেছে নিয়েছিল। দুজনেই কারণ হিসেবে মানুষের নিজের কাজের নাম নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Become Binding",
          "bn": "যে কথা অবধারিত হয়ে গেছে"
        },
        "p": [
          {
            "en": "Wa-lakin haqqa l-qawlu minni: but the word from Me has fallen due. At-Tabari glosses it as, the punishment became binding from Me upon them. Al-Baghawi and al-Muyassar gloss haqqa with that same verb, wajaba, it became due. In an-Nahhas's second reading, as al-Qurtubi gives it, the word is: I will punish with the Fire of Jahannam whoever disobeyed Me. Qatada, in at-Tabari's chain, repeats the phrase and adds a single word, 'alayhim: the word fell due against them.",
            "bn": "ওয়া লাকিন হাক্কাল কাওলু মিন্নী: কিন্তু আমার কথা অবধারিত হয়ে গেছে। তাবারী ব্যাখ্যা করেন: আমার পক্ষ থেকে তাদের উপর শাস্তি অবধারিত হয়ে গেছে। বাগাভী ও মুয়াসসার হাক্কা শব্দের অর্থ করেন সেই একই ক্রিয়া দিয়ে: ওয়াজাবা, অর্থাৎ অবধারিত হলো। কুরতুবী নাহহাসের যে দ্বিতীয় মত উল্লেখ করেন, তাতে কথাটি হলো: যে আমার নাফরমানি করেছে, তাকে আমি জাহান্নামের আগুনে শাস্তি দেব। আর তাবারীর সূত্রে কাতাদা বাক্যটি আবার বলে তাতে একটিমাত্র শব্দ যোগ করেন, আলাইহিম: কথাটি তাদের বিরুদ্ধে অবধারিত হয়েছে।"
          },
          {
            "en": "Which word? Al-Baghawi names it: His saying to Iblis in 38:85, I will surely fill Hell with you and with those of them who follow you, all together. The article on 38:85 already sets this verse beside that verse, and beside 17:63, and draws out what the shared wording shows about following, so the link is only pointed to here. What al-Baghawi's gloss adds for a reader of this verse is that the word was spoken long before the plea of 32:12, in the exchange with Iblis.",
            "bn": "কোন কথা? বাগাভী তা চিহ্নিত করেন: ইবলীসকে বলা আল্লাহর সেই কথা, যা ৩৮:৮৫ আয়াতে আছে, তোমাকে দিয়ে আর তাদের মধ্যে যারা তোমার অনুসরণ করবে তাদের সবাইকে দিয়ে আমি অবশ্যই জাহান্নাম পূর্ণ করব। ৩৮:৮৫ আয়াতের প্রবন্ধে এ আয়াতকে সে আয়াতের পাশে, আর ১৭:৬৩ আয়াতের পাশেও রাখা হয়েছে, আর অভিন্ন শব্দগুলো অনুসরণ সম্পর্কে কী দেখায়, তাও সেখানে খুলে বলা হয়েছে। তাই এখানে শুধু ইঙ্গিত দেওয়া হলো। বাগাভীর ব্যাখ্যা এ আয়াতের পাঠকের জন্য যা যোগ করে তা হলো, ৩২:১২ আয়াতের আকুতির বহু আগেই, ইবলীসের সঙ্গে কথোপকথনে, এ কথা বলা হয়ে গিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Two Kinds",
          "bn": "দুই শ্রেণি থেকে"
        },
        "p": [
          {
            "en": "Mina l-jinnati wa-n-nasi ajma'in: from jinn and people, all together. Read carelessly, the last word sounds as though every jinn and every human being were meant. The commentators read it otherwise. Ibn Kathir: from the two classes, so their abode is the Fire, with no turning aside from it and no escape out of it. At-Tabari: from the people of sins and of disbelief in Allah among them. Al-Muyassar joins the two glosses: from the people of disbelief and sins, of the two kinds, jinn and humans, all of them.",
            "bn": "মিনাল জিন্নাতি ওয়ান্নাসি আজমাঈন: জিন ও মানুষ দিয়ে, সবাইকে নিয়ে। অসতর্কভাবে পড়লে শেষ শব্দটি শুনে মনে হতে পারে, প্রত্যেক জিন আর প্রত্যেক মানুষই উদ্দেশ্য। তাফসীরকারেরা তা পড়েন না। ইবন কাসীর বলেন: দুই শ্রেণি থেকে। তাই তাদের ঠিকানা আগুন, সেখান থেকে সরে যাওয়ার উপায় নেই, বেরোনোর পথও নেই। তাবারী বলেন: তাদের মধ্যে যারা গুনাহগার আর আল্লাহর প্রতি কুফরকারী, তাদের থেকে। মুয়াসসার দুটি ব্যাখ্যা মিলিয়ে বলে: কুফর ও গুনাহের লোকদের থেকে, জিন ও মানুষ দুই শ্রেণি থেকে, তাদের সবাইকে।"
          },
          {
            "en": "So ajma'in gathers the whole of a group, not the whole of creation: all of those who earned it, from both kinds, as the commentators' glosses make plain. Ibn Kathir ends his note with a plea of his own: we seek refuge in Allah and in His perfect Words from that. It is the fitting answer for a reader. A verse that names the people of the Fire becomes, on the reader's lips, a prayer to be kept from it, and a reason to look at one's own road rather than anyone else's.",
            "bn": "তাহলে আজমাঈন গোটা সৃষ্টিকে নয়, একটা দলকে পুরোপুরি ধরে: যারা এর যোগ্য হয়েছে, দুই শ্রেণি থেকেই তাদের সবাইকে। তাফসীরকারদের ব্যাখ্যা এ কথা পরিষ্কার করে দেয়। ইবন কাসীর তাঁর ব্যাখ্যা শেষ করেন নিজের একটি দোয়া দিয়ে: আমরা আল্লাহর কাছে এবং তাঁর পরিপূর্ণ কালিমাগুলোর কাছে এ থেকে আশ্রয় চাই। পাঠকের জন্য এটাই যথার্থ জবাব। জাহান্নামবাসীদের কথা বলা আয়াত পাঠকের মুখে হয়ে ওঠে তা থেকে বাঁচার দোয়া, আর অন্যের নয়, নিজের পথের দিকে তাকানোর কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Trembling Hand",
          "bn": "কাঁপা হাতের উপমা"
        },
        "p": [
          {
            "en": "A verse that sets guidance under Allah's will raises the question of human choice, and al-Qurtubi takes it up at length. First he says what this guidance means: the creation of knowledge in the heart. Then, after answering readings that other theologians gave the verse, he reaches the point he builds on. Guidance by constraint and coercion is ruled out, so the believers who were guided were guided to faith and obedience by way of choice, so that the charge laid on them holds. Whoever wills, believes and obeys by choice, he says, and not by compulsion.",
            "bn": "যে আয়াত হিদায়াতকে আল্লাহর ইচ্ছার অধীনে রাখে, তা মানুষের ইচ্ছার প্রশ্ন তুলে আনে। কুরতুবী প্রশ্নটি নিয়ে বিস্তারিত আলোচনা করেন। প্রথমে তিনি বলেন, এখানে হিদায়াত মানে অন্তরে জ্ঞান সৃষ্টি করা। তারপর কিছু কালামশাস্ত্রবিদের দেওয়া ব্যাখ্যার জবাব দিয়ে তিনি আসেন তাঁর মূল কথায়। চাপ দিয়ে, জোর করে হিদায়াত দেওয়ার কথা বাতিল। তাহলে বাকি থাকে এটাই: মুমিনদের মধ্যে যারা হিদায়াত পেয়েছে, আল্লাহ তাদের ঈমান ও আনুগত্যে এনেছেন পছন্দের পথ ধরে, যাতে তাদের উপর অর্পিত দায়িত্ব অর্থবহ থাকে। যে চায়, সে নিজের পছন্দে ঈমান আনে ও আনুগত্য করে, জোরের বশে নয়।"
          },
          {
            "en": "He then quotes the verses that set the two wills side by side: for whoever of you wills to go straight, in 81:28; so whoever wills takes a way to his Lord, in 76:29; and after both, and you do not will unless Allah wills, in 76:30 and 81:29. Some, he says, looked only at that last clause and called creatures compelled in all their obedience; others looked only at the first and made creatures the makers of their own deeds. He calls his own way a middle between the two, adding that the best of affairs is the middle of them.",
            "bn": "এরপর তিনি সেসব আয়াত উদ্ধৃত করেন, যেগুলো দুই ইচ্ছাকে পাশাপাশি রাখে: তোমাদের মধ্যে যে সোজা পথে চলতে চায় তার জন্য (৮১:২৮); কাজেই যে চায়, সে তার রবের দিকে পথ ধরে (৭৬:২৯); আর দুটির পরেই: আল্লাহ না চাইলে তোমরা চাইতে পার না (৭৬:৩০ ও ৮১:২৯)। তাঁর কথায়, একদল শুধু শেষ বাক্যটি দেখে বলেছে, সৃষ্টি তার সব আনুগত্যে বাধ্য। আরেক দল শুধু প্রথমটি দেখে সৃষ্টিকে নিজের কাজের স্রষ্টা বানিয়েছে। নিজের পথকে তিনি বলেন এ দুইয়ের মাঝামাঝি, আর যোগ করেন: সব বিষয়ের উত্তম হলো তার মধ্যপন্থা।"
          },
          {
            "en": "His proof is an image anyone can test. A person feels the difference between the shaking of a hand that trembles without his wanting it and the same movement made by choice. Whoever cannot tell the two apart, al-Qurtubi says, has left the company of the sensible. On that difference, he reports, the scholars of reasoning named the station between the two kasb, acquisition, taking the word from 2:286: for it is what it earned, and against it what it acquired. That verse has its own article and is cited here only.",
            "bn": "তাঁর প্রমাণ এমন এক উপমা, যা যে কেউ নিজের উপর যাচাই করে দেখতে পারে। অনিচ্ছায় কাঁপতে থাকা হাতের নড়াচড়া, আর মানুষ নিজে ইচ্ছা করে হাত ঠিক সেভাবে নাড়লে যে নড়াচড়া, এ দুইয়ের পার্থক্য সে নিজেই টের পায়। কুরতুবী বলেন, যে এ দুটিকে আলাদা করতে পারে না, সে বুদ্ধিমানদের দল থেকে বেরিয়ে গেছে। তিনি জানান, এ পার্থক্যের ভিত্তিতেই চিন্তাশীল আলিমরা দুই অবস্থানের মাঝখানের জায়গাটির নাম দিয়েছেন কাসব, অর্থাৎ অর্জন। শব্দটি তাঁরা নিয়েছেন ২:২৮৬ আয়াত থেকে: সে যা উপার্জন করেছে তা তার পক্ষে, আর যা অর্জন করেছে তা তার বিপক্ষে। সে আয়াতের আলাদা প্রবন্ধ আছে, এখানে শুধু উল্লেখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Time to See",
          "bn": "দেখার সময় এখনো আছে"
        },
        "p": [
          {
            "en": "The next verse gives the sentence its voice: so taste, because you forgot the meeting of this Day of yours; We have forgotten you. Al-Baghawi bridges into it with a note from Muqatil: when they enter the Fire, its keepers say this to them. Ibn Kathir reads We have forgotten you as, We will deal with you as if We had forgotten you, though nothing escapes Allah's attention, and the punishment is made to fit the deed; he cites 45:34. The verse after that, 32:15, turns to those who fall down in prostration when reminded.",
            "bn": "পরের আয়াত রায়টিকে কণ্ঠ দেয়: কাজেই আস্বাদন কর, কারণ তোমরা এ দিনের সাক্ষাৎ ভুলে গিয়েছিলে, আমিও তোমাদের ভুলে গেছি। বাগাভী সেখানে পৌঁছান মুকাতিলের একটি কথা দিয়ে: তারা যখন আগুনে প্রবেশ করবে, তখন এর রক্ষীরা তাদের এ কথা বলবে। ইবন কাসীর 'আমিও তোমাদের ভুলে গেছি' কথাটির অর্থ করেন: তোমাদের সঙ্গে এমন আচরণ করা হবে যেন তোমাদের ভুলে যাওয়া হয়েছে, যদিও আল্লাহর নজর থেকে কিছুই এড়ায় না, আর শাস্তি হয় কাজের মাপে। এখানে তিনি ৪৫:৩৪ আয়াতের উল্লেখ করেন। তার পরের আয়াত, ৩২:১৫, ফিরে যায় তাদের দিকে, যারা উপদেশ পেলে সিজদায় লুটিয়ে পড়ে।"
          },
          {
            "en": "This needs saying plainly. The verse describes what it describes: a condition that at-Tabari reads as addressed to the Prophet ﷺ about those who associated partners with Allah, and a word about the people of the Fire on the Day of Judgement. It licenses nothing against any living person or community, and gives no reader the right to say who among the living belongs to that company. Al-Muyassar places the cause in a choice, and that choice is still open to everyone who reads the verse while alive.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: একটি শর্ত, যাকে তাবারী পড়েন মুশরিকদের সম্পর্কে নবী ﷺ-কে করা সম্বোধন হিসেবে, আর কিয়ামতের দিনের জাহান্নামবাসীদের সম্পর্কে একটি কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। জীবিতদের মধ্যে কে সেই দলে, তা বলার অধিকারও কোনো পাঠককে দেয় না। মুয়াসসার কারণটি রাখেন একটি বাছাইয়ের মধ্যে, আর যে জীবিত অবস্থায় আয়াতটি পড়ছে, তার সামনে সে বাছাইয়ের সুযোগ এখনো খোলা।"
          },
          {
            "en": "What the verse asks of a living reader is the reverse of the plea in 32:12. The criminals say we have seen and heard only when seeing and hearing can no longer become deeds, and their request to go back meets a word that fell due long before. The time to say we have seen and heard is now, while there is still a world to act in. And since every soul's guidance lies in Allah's will, the verse is also a reason to keep asking Him for it, as Ibn Kathir asked Him for refuge.",
            "bn": "জীবিত পাঠকের কাছে আয়াতটির দাবি ৩২:১২ আয়াতের আকুতির ঠিক উল্টো। অপরাধীরা 'আমরা দেখলাম ও শুনলাম' বলে তখন, যখন দেখা-শোনাকে আর আমলে রূপ দেওয়া যায় না। ফিরে যাওয়ার আবদার গিয়ে ঠেকে এমন এক কথায়, যা বহু আগেই অবধারিত। 'দেখলাম ও শুনলাম' বলার সময় এখনই, যখন কাজ করার মতো দুনিয়া হাতে আছে। আর প্রত্যেক প্রাণের হিদায়াত যেহেতু আল্লাহর ইচ্ছায়, তাই এ আয়াত তাঁর কাছে বারবার হিদায়াত চাওয়ারও কারণ, যেমন ইবন কাসীর তাঁর কাছে আশ্রয় চেয়েছেন।"
          }
        ]
      }
    ]
  },
  "32:15": {
    "sections": [
      {
        "h": {
          "en": "Hearing While It Still Counts",
          "bn": "শোনার সময় থাকতেই শোনা"
        },
        "p": [
          {
            "en": "In 32:12 the guilty hang their heads before their Lord: our Lord, we have seen and we have heard, so send us back and we will do good. In 32:14 they are told to taste the punishment because they forgot the meeting of this Day. Then the surah turns. As-Sa'di marks the turn: having mentioned those who disbelieve in His verses and what He prepared for them, Allah mentions the believers in them, describes them, and names their reward.",
            "bn": "৩২:১২ আয়াতে অপরাধীরা রবের সামনে মাথা নিচু করে বলে: হে আমাদের রব, আমরা দেখলাম, শুনলাম। এবার ফেরত পাঠান, আমরা ভালো কাজ করব। ৩২:১৪ আয়াতে তাদের বলা হয়, শাস্তির স্বাদ নাও, কারণ এ দিনের সাক্ষাতের কথা তোমরা ভুলে গিয়েছিলে। এরপর সূরা মোড় নেয়। সা'দী এই মোড়টা চিহ্নিত করেন। যারা আল্লাহর আয়াত অস্বীকার করে আর তাদের জন্য যা প্রস্তুত, সে কথা বলার পর আল্লাহ আয়াতে বিশ্বাসীদের কথা আনেন। তাদের গুণ বলেন, আর তাদের প্রতিদানের কথা জানান।"
          },
          {
            "en": "Ma'arif al-Qur'an, opening its discussion of 32:16, says the same in other words: starting from Only those believe in Our verses, the passage sets out the special attributes of sincere believers and the high ranks kept for them. Al-Qurtubi reads the verse first as a consolation for the Prophet ﷺ. Those who have grown used to disbelief, he says, will not believe in you; the ones who believe in you and in the Qur'an are those who reflect on it and take its admonition to heart.",
            "bn": "মাআরিফুল কুরআন ৩২:১৬ আয়াতের আলোচনা শুরু করতে গিয়ে একই কথা অন্যভাবে বলে। 'কেবল তারাই আমার আয়াতে বিশ্বাস করে' থেকে খাঁটি মু'মিনদের বিশেষ গুণ আর তাদের জন্য রাখা উঁচু মর্যাদার বর্ণনা শুরু হয়েছে। কুরতুবী আয়াতটিকে প্রথমে নবী ﷺ-এর জন্য সান্ত্বনা হিসেবে পড়েন। তাঁর ব্যাখ্যায়, কুফরিতে যারা অভ্যস্ত হয়ে গেছে, তারা আপনার উপর ঈমান আনবে না। আপনার উপর আর কুরআনের উপর ঈমান আনে তারাই, যারা কুরআন নিয়ে চিন্তা করে আর তার উপদেশ গ্রহণ করে।"
          },
          {
            "en": "Set the two scenes side by side and a contrast appears in the wording itself. The guilty of 32:12 also say we have heard, but they say it when the hearing can no longer change what they did. The people of 32:15 hear while there is still a life to shape with it. The verses after it describe their nights and their hidden reward; they are not retold here.",
            "bn": "দুটি দৃশ্য পাশাপাশি রাখলে শব্দের ভেতরেই একটা বৈপরীত্য চোখে পড়ে। ৩২:১২ আয়াতের অপরাধীরাও বলে, আমরা শুনলাম। কিন্তু তারা বলে এমন সময়ে, যখন শুনেও আর নিজের করা কাজ বদলানো যায় না। ৩২:১৫ আয়াতের মানুষগুলো শোনে এমন সময়ে, যখন শোনা কথা দিয়ে জীবন গড়ার সুযোগ এখনো হাতে আছে। পরের আয়াতগুলো তাদের রাত আর লুকিয়ে রাখা প্রতিদানের কথা বলে। সেগুলো এখানে আবার বলা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Shows Its Witnesses",
          "bn": "যে ঈমান সাক্ষী রেখে যায়"
        },
        "p": [
          {
            "en": "Innama yu'minu bi-ayatina: only those believe in Our verses. The particle innama restricts, and at-Tabari spells the restriction out as a negation and an exception: none affirms Our proofs and the verses of Our Book except the people who, when reminded by them, fall down. Ibn Kathir glosses yu'minu the same way, as affirming them as true. The Muyassar adds the second half that belief carries with it: they affirm the verses of the Qur'an and act on them.",
            "bn": "ইন্নামা ইউ'মিনু বিআয়াতিনা: কেবল তারাই আমার আয়াতে বিশ্বাস করে। ইন্নামা শব্দটি সীমা টানে। তাবারী সেই সীমাকে খুলে বলেন না-বাচক বাক্য আর ব্যতিক্রম দিয়ে: আমার প্রমাণ আর আমার কিতাবের আয়াতকে কেউ সত্য বলে মানে না, শুধু তারা ছাড়া, যাদের আয়াত দিয়ে উপদেশ দিলে লুটিয়ে পড়ে। ইবন কাসীরও ইউ'মিনু শব্দের অর্থ করেন সত্য বলে মেনে নেওয়া। মুয়াসসার ঈমানের সঙ্গে জড়ানো দ্বিতীয় অংশটুকু যোগ করে: তারা কুরআনের আয়াতকে সত্য বলে মানে, আর সে অনুযায়ী আমল করে।"
          },
          {
            "en": "As-Sa'di narrows the word further. The faith meant here, he says, is faith in reality, iman haqiqi, belonging to the one in whom the witnesses of faith are found. Ibn Kathir's reading points the same way when he explains the prostration as listening to the verses and obeying them in word and deed. On these readings the restriction is not a census of who calls himself a believer. It says where real believing becomes visible: in what a person does at the moment he is reminded.",
            "bn": "সা'দী শব্দটিকে আরও সরু করে আনেন। তাঁর মতে এখানে যে ঈমানের কথা, তা বাস্তব ঈমান, ঈমানে হাকীকী। তা সেই মানুষের, যার মধ্যে ঈমানের সাক্ষ্য খুঁজে পাওয়া যায়। ইবন কাসীরের ব্যাখ্যাও একই দিকে যায়। তিনি সিজদার অর্থ করেন আয়াত মন দিয়ে শোনা আর কথায় ও কাজে তা মেনে চলা। এসব ব্যাখ্যায় সীমাটা কে নিজেকে মু'মিন বলে তার কোনো গণনা নয়। এটা দেখিয়ে দেয়, খাঁটি ঈমান কোথায় চোখে পড়ে: উপদেশ পাওয়ার মুহূর্তে মানুষ কী করে, সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reminder in Another's Voice",
          "bn": "অন্যের মুখে আসা উপদেশ"
        },
        "p": [
          {
            "en": "Idha dhukkiru biha: when they are reminded by them. The verb is passive. Someone reminds them, and the verses are the means. At-Tabari pairs the word with wu'izu, they are admonished, and al-Baghawi gives the same gloss in a single word. The Muyassar names two ways it happens: when they are admonished by the verses, or when the verses are recited to them. Al-Qurtubi has the second in view: these are the ones who, when the Qur'an is read to them, fall down.",
            "bn": "ইযা যুক্কিরু বিহা: যখন আয়াত দিয়ে তাদের উপদেশ দেওয়া হয়। ক্রিয়াটি কর্মবাচ্যে। অর্থাৎ কেউ একজন তাদের মনে করিয়ে দেয়, আর মাধ্যম হয় আয়াত। তাবারী শব্দটির পাশে রাখেন উইযু, অর্থাৎ তাদের নসিহত করা হয়। বাগাভীও এক শব্দে একই অর্থ দেন। মুয়াসসার দুটি পথের কথা বলে: আয়াত দিয়ে তাদের নসিহত করা হলে, অথবা তাদের সামনে আয়াত তিলাওয়াত করা হলে। কুরতুবীর নজর দ্বিতীয়টির দিকে। তাঁর ভাষায়, এরা সেই লোক, যাদের সামনে কুরআন পড়া হলে তারা লুটিয়ে পড়ে।"
          },
          {
            "en": "As-Sa'di widens the circle of what counts as a reminder. It is the verses of the Qur'an recited to them, the counsel that reached them at the hands of Allah's messengers, and the call to remember. Then he names three steps in their response: they heard it, they accepted it, and they yielded. Hearing alone is what the guilty of 32:12 also claimed. What marks these people is that acceptance and yielding follow the hearing while the reminder is still in front of them.",
            "bn": "উপদেশ বলতে কী কী বোঝায়, সা'দী তার পরিধি বাড়িয়ে দেন। তাদের সামনে তিলাওয়াত করা কুরআনের আয়াত, আল্লাহর রাসূলদের হাত ধরে তাদের কাছে পৌঁছানো নসিহত, আর স্মরণের দিকে ডাক, সবই এর মধ্যে পড়ে। এরপর তিনি তাদের সাড়ার তিনটি ধাপ বলেন: তারা শুনেছে, কবুল করেছে, আর মাথা পেতে নিয়েছে। শুধু শোনার দাবি তো ৩২:১২ আয়াতের অপরাধীরাও করেছিল। এদের আলাদা করে এই যে, উপদেশ সামনে থাকতে থাকতেই শোনার পর কবুল আর আনুগত্য চলে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Down Upon Their Faces",
          "bn": "মুখ মাটিতে রেখে"
        },
        "p": [
          {
            "en": "Kharru sujjadan: they fall down in prostration. The verb kharra is to fall, and al-Baghawi glosses it with saqatu, they dropped. At-Tabari says they fall to Allah prostrate upon their faces, and he gives three reasons that sit inside the act: abasing themselves before Him, humbling themselves before His greatness, and acknowledging that they are His servants. Al-Baghawi's full gloss keeps to the image: they dropped upon their faces, prostrating. Al-Qurtubi adds that they do it in veneration of His verses and in fear of His might and His punishment.",
            "bn": "খাররু সুজ্জাদা: তারা সিজদায় লুটিয়ে পড়ে। খাররা মানে পড়ে যাওয়া। বাগাভী এর অর্থ করেন সাকাতু, অর্থাৎ তারা পড়ে গেল। তাবারী বলেন, তারা আল্লাহর উদ্দেশে মুখের উপর সিজদায় লুটিয়ে পড়ে। এই কাজের ভেতরে তিনি তিনটি কারণ দেখান। তাঁর সামনে নিজেকে ছোট করা, তাঁর মহত্ত্বের সামনে বিনীত হওয়া, আর স্বীকার করা যে তারা তাঁর বান্দা। বাগাভীর পুরো ব্যাখ্যা ছবিটাই ধরে রাখে: তারা সিজদারত অবস্থায় মুখের উপর পড়ে গেল। কুরতুবী যোগ করেন, তারা এটা করে তাঁর আয়াতের প্রতি সম্মান থেকে, আর তাঁর প্রতাপ ও শাস্তির ভয়ে।"
          },
          {
            "en": "Al-Qurtubi also records a difference over the posture. Ibn 'Abbas said sujjadan here means ruka'an, bowing. Al-Mahdawi explains that this follows the view of those who hold that one bows at the recitation of a verse of prostration, and that it takes as its evidence the words wa kharra raki'an wa anab, and he fell down bowing and turned in repentance, in 38:24. Others said that prostration itself is meant, and al-Qurtubi notes that most scholars hold this. He reports both and does not set the first aside.",
            "bn": "ভঙ্গি নিয়ে একটা মতভেদও কুরতুবী উল্লেখ করেন। ইবন আব্বাস (রাঃ) বলেছেন, এখানে সুজ্জাদা মানে রুক্কা'আ, অর্থাৎ রুকুতে ঝুঁকে পড়া। মাহদাভী ব্যাখ্যা করেন, এটা তাদের মত, যারা সিজদার আয়াত তিলাওয়াতের সময় রুকুর মত পোষণ করেন। তাদের দলিল ৩৮:২৪ আয়াতের কথা: ওয়া খাররা রাকি'আন ওয়া আনাব, তিনি রুকুতে লুটিয়ে পড়লেন আর আল্লাহর দিকে ফিরলেন। অন্যরা বলেছেন, এখানে সিজদাই উদ্দেশ্য। কুরতুবী জানান, অধিকাংশ আলিম এই মতের। তিনি দুটো মতই উল্লেখ করেন, প্রথমটিকে বাতিল করেন না।"
          },
          {
            "en": "Two commentators look past the body to what it shows. Ibn Kathir, as noted, reads the falling as listening and obeying in word and deed. As-Sa'di says they fall down humbled before the verses, with the humility of remembering Allah and of joy in knowing Him. In his reading the prostration is not only dread. It is also gladness, the gladness of someone who has recognised his Lord in what was recited.",
            "bn": "দুজন তাফসীরকার শরীরের ভঙ্গি পেরিয়ে দেখেন, ভঙ্গিটা কী প্রকাশ করে। আগেই বলা হয়েছে, ইবন কাসীর লুটিয়ে পড়াকে কথায় ও কাজে শোনা আর মানা হিসেবে পড়েন। সা'দী বলেন, তারা আয়াতের সামনে বিনীত হয়ে লুটিয়ে পড়ে। সে বিনয় আল্লাহর জিকিরের বিনয়, আর তাঁকে চেনার আনন্দের বিনয়। তাঁর ব্যাখ্যায় সিজদা শুধু ভয়ের ব্যাপার নয়। এতে আনন্দও আছে, সেই মানুষের আনন্দ, যে তিলাওয়াত শুনে নিজের রবকে চিনে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Marked for Prostration",
          "bn": "সিজদার চিহ্ন যে আয়াতে"
        },
        "p": [
          {
            "en": "In the mushaf this verse ends with the sign ۩, which marks a place of prostration in recitation, and the Bengali translation printed with it adds the word sajdah at its close. The same sign stands at the end of 38:24, the verse al-Mahdawi's reading appealed to. Whether that prostration is required or recommended, and how it is performed, are questions for fiqh. None of the commentaries fetched for this verse rules on them, and this article does not either.",
            "bn": "মুসহাফে এ আয়াতের শেষে আছে ۩ চিহ্ন। এটি তিলাওয়াতের সময় সিজদার স্থান বোঝায়। এর সঙ্গে ছাপা বাংলা অনুবাদেও আয়াতের শেষে [সাজদাহ] শব্দটি যোগ করা আছে। একই চিহ্ন আছে ৩৮:২৪ আয়াতের শেষে, যে আয়াতকে মাহদাভীর বর্ণিত মতটি দলিল হিসেবে টেনেছে। এ সিজদা ওয়াজিব না মুস্তাহাব, আর কীভাবে আদায় করতে হয়, এসব ফিকহের প্রশ্ন। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটি এখানে সে বিষয়ে ফয়সালা দেয় না, এ লেখাও দেবে না।"
          },
          {
            "en": "One narration speaks of what happens when such a verse is answered. Muslim records in his Sahih (81), from Abu Hurayrah (RA), that when a son of Adam recites a verse of prostration and prostrates, Satan withdraws weeping. Both were given the command to prostrate, and only one of them obeyed. The reflection on 7:11 gives the full wording, with what Satan says as he leaves.",
            "bn": "এমন আয়াতে সাড়া দিলে কী ঘটে, তা নিয়ে একটি বর্ণনা আছে। মুসলিম তাঁর সহীহ গ্রন্থে (৮১) আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন, আদম সন্তান সিজদার আয়াত তিলাওয়াত করে সিজদা করলে শয়তান কাঁদতে কাঁদতে সরে যায়। সিজদার হুকুম দুজনকেই দেওয়া হয়েছিল, মেনেছে কেবল একজন। যেতে যেতে শয়তান যা বলে, তা-সহ পুরো কথাটি আছে ৭:১১ আয়াতের আলোচনায়।"
          },
          {
            "en": "This narration is general. It speaks of the son of Adam reciting a verse of prostration, any such verse, and none of the commentaries fetched for 32:15 attaches it to this verse, and those files tie no other sound hadith to it either. It is placed here only because it answers the verse's last clause. Iblis, in 2:34, aba wa-stakbara: he refused and was arrogant. Our verse closes with the same verb from the same root, wa hum la yastakbirun. That link is drawn from the wording of the two verses, not from a commentator.",
            "bn": "বর্ণনাটি সাধারণ। এতে আদম সন্তানের যেকোনো সিজদার আয়াত তিলাওয়াতের কথা বলা হয়েছে। ৩২:১৫ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটি একে এ আয়াতের সঙ্গে যুক্ত করেনি, আর সেসব তাফসীরে এ আয়াতের সঙ্গে জড়ানো অন্য কোনো সহীহ হাদিসও নেই। এখানে আনা হয়েছে শুধু এজন্য যে, আয়াতের শেষ অংশের সঙ্গে এর মিল আছে। ২:৩৪ আয়াতে ইবলীস সম্পর্কে বলা হয়েছে: আবা ওয়াসতাকবারা, সে অস্বীকার করল আর অহংকার করল। আমাদের আয়াতও শেষ হয় একই ধাতুর একই ক্রিয়া দিয়ে: ওয়া হুম লা ইয়াসতাকবিরূন। এই যোগসূত্র দুই আয়াতের শব্দ থেকে টানা, কোনো তাফসীরকারের কাছ থেকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Glory Spoken With Praise",
          "bn": "প্রশংসায় মেশানো পবিত্রতা"
        },
        "p": [
          {
            "en": "Wa sabbahu bi-hamdi rabbihim: and they glorify their Lord with His praise. At-Tabari places the words inside the prostration itself: they glorify Allah in their prostration with His praise. Then he says what the glorifying does. They declare Him free of what the people of disbelief ascribe to Him and attach to Him: a consort, children, partners and rivals. Tasbih in this reading is a refusal spoken on the ground, a clearing away of every false claim made about the Lord before whom they kneel.",
            "bn": "ওয়া সাব্বাহু বিহামদি রাব্বিহিম: আর তারা রবের প্রশংসার সঙ্গে তাঁর পবিত্রতা ঘোষণা করে। তাবারী কথাগুলোকে সিজদার ভেতরেই রাখেন: তারা সিজদায় আল্লাহর প্রশংসার সঙ্গে তাঁর তাসবীহ পাঠ করে। তারপর তিনি বলেন, এই তাসবীহ কী কাজ করে। কুফরির লোকেরা তাঁর প্রতি যা আরোপ করে, তাঁর সঙ্গে যা জুড়ে দেয়, সেসব থেকে তারা তাঁকে মুক্ত ঘোষণা করে: স্ত্রী, সন্তান, শরিক আর প্রতিদ্বন্দ্বী। এই ব্যাখ্যায় তাসবীহ মানে মাটিতে কপাল রেখে এক প্রত্যাখ্যান। যাঁর সামনে তারা নত, তাঁর সম্পর্কে করা প্রতিটি মিথ্যা দাবি তারা সরিয়ে দেয়।"
          },
          {
            "en": "Al-Qurtubi says they mixed glorifying with praise, declaring Him free of fault and praising Him, and gives the words they said in prostration: subhan Allah wa bi-hamdihi, subhana rabbiya al-a'la wa bi-hamdihi. He also reports from Sufyan another reading: they prayed, in praise of their Lord. Al-Baghawi gives both kinds, each introduced only with it was said: they prayed by their Lord's command, or they said subhan Allah wa bi-hamdihi. He does not choose between them. The Muyassar keeps the glorifying inside the prostration.",
            "bn": "কুরতুবী বলেন, তারা তাসবীহের সঙ্গে হামদ মিশিয়েছে: তাঁকে সব দোষ থেকে মুক্ত ঘোষণা করেছে, আবার তাঁর প্রশংসাও করেছে। সিজদায় তারা যে কথাগুলো বলত, তিনি তাও উল্লেখ করেন: সুবহানাল্লাহি ওয়া বিহামদিহী, সুবহানা রাব্বিয়াল আ'লা ওয়া বিহামদিহী। সুফিয়ান থেকে তিনি আরেকটি ব্যাখ্যা বর্ণনা করেন: তারা রবের প্রশংসায় নামাজ পড়েছে। বাগাভী দুই ধরনের ব্যাখ্যাই আনেন, দুটোই শুধু 'বলা হয়েছে' দিয়ে শুরু: তারা রবের হুকুমে নামাজ পড়েছে, অথবা তারা বলেছে সুবহানাল্লাহি ওয়া বিহামদিহী। কোনোটিকে তিনি বেছে নেন না। মুয়াসসারও তাসবীহকে সিজদার ভেতরেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Pride Holding the Head Up",
          "bn": "অহংকার যখন মাথা তুলে রাখে না"
        },
        "p": [
          {
            "en": "Wa hum la yastakbirun: and they are not arrogant. At-Tabari says they do all of this without being too proud to prostrate to Him and glorify Him, and without disdaining to abase themselves and humble themselves before Him. Al-Baghawi names two things they are not too proud for, faith and prostration to Him. Al-Qurtubi reports from Yahya ibn Sallam that they are not too proud for His worship.",
            "bn": "ওয়া হুম লা ইয়াসতাকবিরূন: আর তারা অহংকার করে না। তাবারী বলেন, তারা এসব করে, অথচ তাঁকে সিজদা করতে আর তাঁর তাসবীহ পড়তে অহংকার করে না। তাঁর সামনে নিজেকে ছোট আর বিনীত করতে তারা নাক সিটকায় না। বাগাভী দুটি জিনিসের নাম বলেন, যার ব্যাপারে তারা অহংকার করে না: ঈমান, আর তাঁর উদ্দেশে সিজদা। কুরতুবী ইয়াহইয়া ইবন সাল্লাম থেকে বর্ণনা করেন: তাঁর ইবাদতে তারা অহংকার করে না।"
          },
          {
            "en": "Ibn Kathir reads the pride as pride against the verses themselves: they are not too proud to follow them and submit to them, as the ignorant among the wicked disbelievers do. He then quotes 40:60, where those too proud for His worship will enter Hell in humiliation. Al-Qurtubi records an-Naqqash: they are not proud as the people of Makkah were too proud to prostrate. Both comments describe the deniers the text describes. Neither licenses anything against any living person or community, and the reader's task is to search his own pride, not his neighbour's.",
            "bn": "ইবন কাসীর অহংকারকে দেখেন আয়াতের বিরুদ্ধেই অহংকার হিসেবে। তাঁর ভাষায়, তারা আয়াত মেনে চলতে আর তার কাছে নিজেকে সঁপে দিতে অহংকার করে না, যেমনটা পাপিষ্ঠ কাফিরদের মধ্যে অজ্ঞ লোকেরা করে। এরপর তিনি ৪০:৬০ আয়াত উদ্ধৃত করেন: যারা তাঁর ইবাদতে অহংকার করে, তারা লাঞ্ছিত হয়ে জাহান্নামে ঢুকবে। কুরতুবী নাক্কাশের কথা উল্লেখ করেন: মক্কাবাসীরা যেমন সিজদা করতে অহংকার করেছিল, এরা তেমন অহংকার করে না। দুটো ব্যাখ্যাই সেই অস্বীকারকারীদের কথা বলে, যাদের কথা আয়াত বলে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এর কোনোটিই কিছুর অনুমতি দেয় না। পাঠকের কাজ নিজের অহংকার খোঁজা, প্রতিবেশীর নয়।"
          },
          {
            "en": "As-Sa'di carries the denial into two places at once: they are not proud in their hearts, and not in their bodies, in a way that would make them refuse to yield. Rather they are humble before the verses. They received them with acceptance and surrender, met them with an open breast, reached through them the pleasure of the Merciful Lord, and were guided by them to the straight path. A body can go down while the heart stays standing, and the verse asks for both.",
            "bn": "সা'দী অস্বীকৃতিটা একসঙ্গে দুই জায়গায় নিয়ে যান। তারা অন্তরেও অহংকার করে না, শরীরেও না, যাতে আনুগত্য থেকে সরে থাকতে হয়। বরং আয়াতের সামনে তারা বিনয়ী। তারা আয়াতকে গ্রহণ করেছে কবুল আর আত্মসমর্পণ নিয়ে, খোলা মনে তাকে বরণ করেছে। এর মাধ্যমে তারা দয়াময় রবের সন্তুষ্টি পর্যন্ত পৌঁছেছে, আর এর দ্বারাই সরল পথের দিশা পেয়েছে। শরীর নত হলেও হৃদয় সোজা দাঁড়িয়ে থাকতে পারে। আয়াত দুটোই চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Verse Finds in Me",
          "bn": "আয়াত আমার মধ্যে কী পায়"
        },
        "p": [
          {
            "en": "The verse describes believers in the third person, and it would be easy to read it as a test to set over other people. Nothing in the commentaries points that way. As-Sa'di's witnesses of faith are found in the person who has them, and the only person whose response to a reminder anyone can truly watch is himself. The question is not whether others fall down when the verses are recited. It is what happens in me when they are recited to me.",
            "bn": "আয়াতটি মু'মিনদের কথা বলে নাম পুরুষে। তাই একে অন্যদের মাপার পরীক্ষা হিসেবে পড়ে ফেলা সহজ। তাফসীরগুলোর কোথাও এমন ইঙ্গিত নেই। সা'দী যে ঈমানের সাক্ষ্যের কথা বলেন, তা খুঁজে পাওয়া যায় যার মধ্যে আছে তার মধ্যেই। উপদেশ পেলে মানুষ কীভাবে সাড়া দেয়, সত্যিকার অর্থে তা দেখা যায় শুধু নিজের বেলায়। তাই প্রশ্নটা এই নয় যে আয়াত পড়া হলে অন্যরা লুটিয়ে পড়ে কি না। প্রশ্ন হলো, আমার সামনে আয়াত পড়া হলে আমার ভেতরে কী ঘটে।"
          },
          {
            "en": "The verse also gives the shape of a good answer, in the order the commentators drew from it. First the hearing, while it still counts. Then the going down, as at-Tabari says, in lowliness before Him and in acknowledgement of servanthood, and, as as-Sa'di adds, in the gladness of knowing Him. Then the words of glory and praise. And under all of it, no pride: not the open refusal of 2:34, nor the quieter kind that explains why a clear reminder does not apply to me.",
            "bn": "ভালো সাড়া দেখতে কেমন, আয়াতটি তার একটা ছবিও দেয়, তাফসীরকারেরা যে ক্রমে তা সাজিয়েছেন সে ক্রমে। প্রথমে শোনা, সময় থাকতেই। তারপর নত হওয়া। তাবারীর ভাষায়, তাঁর সামনে নিজেকে ছোট করে আর বান্দা হওয়ার স্বীকৃতি দিয়ে। আর সা'দীর যোগ করা কথায়, তাঁকে চেনার আনন্দ নিয়ে। তারপর পবিত্রতা আর প্রশংসার কথা। আর এসবের নিচে কোনো অহংকার নেই। ২:৩৪ আয়াতের খোলাখুলি অস্বীকার নেই, আবার সেই চাপা অহংকারও নেই, যা ব্যাখ্যা দিতে থাকে কেন স্পষ্ট একটা উপদেশ আমার বেলায় খাটে না।"
          },
          {
            "en": "The guilty of 32:12 will yet say, we have seen and we have heard, and ask to be sent back to do good. This verse is the sending back, offered now, before that Day. Every recitation in prayer, every reminder from a friend, every verse that stops a reader on the page is a moment of being reminded by Allah's verses. The verse asks only that, when such a moment comes, the head goes down and the heart goes with it.",
            "bn": "৩২:১২ আয়াতের অপরাধীরা একদিন বলবে, আমরা দেখলাম, শুনলাম, আর ফেরত পাঠানোর আবদার করবে, যাতে ভালো কাজ করতে পারে। এ আয়াত সেই ফেরত পাঠানোর সুযোগটাই, যা দেওয়া হচ্ছে এখন, সেদিন আসার আগে। নামাজে প্রতিটি তিলাওয়াত, বন্ধুর মুখে প্রতিটি উপদেশ, পড়তে পড়তে থামিয়ে দেওয়া প্রতিটি আয়াত, সবই আল্লাহর আয়াত দিয়ে মনে করিয়ে দেওয়ার মুহূর্ত। আয়াত শুধু এটুকুই চায়: এমন মুহূর্ত এলে মাথা নত হোক, আর হৃদয়ও তার সঙ্গে নামুক।"
          }
        ]
      }
    ]
  },
  "32:16": {
    "sections": [
      {
        "h": {
          "en": "Sides Drawn From the Bed",
          "bn": "বিছানা ছেড়ে সরে যাওয়া পার্শ্ব"
        },
        "p": [
          {
            "en": "Tatajafa junubuhum 'ani-l-madaji': their sides draw away from their beds. At-Tabari explains the verb as built on jafa', which he defines as nubuw, a springing away from something, and quotes a line of rajaz verse that uses the same word. Al-Qurtubi glosses it as their sides rise and spring away from the places of lying down, and reports from az-Zajjaj and ar-Rummani that tajafi is moving aside in an upward direction, the same word used for passing over someone who has wronged you with abuse.",
            "bn": "তাতাজাফা জুনূবুহুম আনিল মাদাজি: তাদের পার্শ্ব বিছানা থেকে সরে যায়। তাবারী বলেন, ক্রিয়াটির মূল জাফা, আর জাফা মানে নুবূ, কোনো কিছু থেকে ছিটকে দূরে থাকা। একই শব্দওয়ালা এক রাজায কবিতার চরণও তিনি সাক্ষী হিসেবে আনেন। কুরতুবীর ব্যাখ্যায় তাদের পার্শ্ব শোয়ার জায়গা থেকে উঠে যায়, আলগা হয়ে যায়। যাজ্জাজ ও রুম্মানী থেকে তিনি আনেন, তাজাফী মানে উপরের দিকে সরে যাওয়া। কেউ গালমন্দ করলে তাকে পাশ কাটিয়ে মাফ করে দেওয়ার বেলাতেও এই শব্দই চলে।"
          },
          {
            "en": "Junub is the plural of janb, the side, and madaji' the plural of madja', which al-Qurtubi defines as the places of sleep. The word could be taken as the time of lying down, he notes, but that is a figurative sense and the literal sense has the better claim. He reads the clause as a hal, a description of their state: their sides held away. At-Tabari states why the Qur'an pictures them this way: because they left lying down to sleep, busy with prayer.",
            "bn": "জুনূব শব্দটি জানবের বহুবচন, মানে পাশ বা পাঁজর। মাদাজি হলো মাদজার বহুবচন, কুরতুবীর সংজ্ঞায় ঘুমানোর জায়গা। তিনি মানেন, শব্দটিকে শোয়ার সময় অর্থেও নেওয়া যায়। তবে সেটা রূপক অর্থ, আর আক্ষরিক অর্থটাই বেশি হকদার। পুরো বাক্যাংশকে তিনি হাল হিসেবে পড়েন, মানে তাদের অবস্থার বর্ণনা: পার্শ্ব বিছানা থেকে আলাদা। কুরআন কেন তাদের এভাবে আঁকল, তাবারী তা খোলাখুলি বলেন: নামাযে ব্যস্ত হয়ে তারা ঘুমের জন্য শোয়া ছেড়ে দিয়েছিল।"
          },
          {
            "en": "The verse names no subject of its own. It continues 32:15: only those believe in Our verses who, when reminded of them, fall down prostrate, glorify their Lord with praise, and are not arrogant. At-Tabari and the Muyassar both identify the people of 32:16 as these believers in Allah's signs. Ma'arif al-Qur'an marks the turn in the passage: the verses before it warned the deniers of the Day of Judgement, and from 32:15 onward it sets out the qualities of sincere believers.",
            "bn": "আয়াতে আলাদা করে কারও নাম নেই। কথাটা চলছে ৩২:১৫ থেকে: আমার আয়াতে কেবল তারাই ঈমান আনে, যাদের সেগুলো দিয়ে উপদেশ দিলে সিজদায় লুটিয়ে পড়ে, প্রশংসার সঙ্গে রবের পবিত্রতা ঘোষণা করে, আর অহংকার করে না। তাবারী ও মুয়াসসার দুজনেই বলেন, ৩২:১৬-এর মানুষগুলো আল্লাহর আয়াতে বিশ্বাসী এরাই। মাআরিফুল কুরআন মোড়টা দেখিয়ে দেয়। আগের আয়াতগুলোতে কিয়ামত অস্বীকারকারীদের সতর্ক করা হয়েছিল, আর ৩২:১৫ থেকে শুরু হয় খাঁটি মুমিনদের গুণের বিবরণ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night Is in the Word",
          "bn": "শব্দের ভেতরেই রাত"
        },
        "p": [
          {
            "en": "Before weighing any report, at-Tabari settles something from the language. When the Arabs describe a man by saying his side sprang away from his bed, he says, they mean he forsook sleep at the time people are known to sleep, and that is the night, not the day. So on his reading the verse is a night verse before anyone asks which prayer it means. His witness is a line by 'Abdullah ibn Rawaha al-Ansari (RA) describing the Prophet ﷺ: he passes the night keeping his side from his bed, when the beds weigh heavy upon the idolaters.",
            "bn": "কোনো বর্ণনা যাচাইয়ের আগে তাবারী ভাষা থেকেই একটা বিষয় মীমাংসা করে নেন। তিনি বলেন, আরবরা যখন কারও সম্পর্কে বলে তার পাঁজর বিছানা থেকে ছিটকে গেছে, তখন বোঝায় মানুষ যে সময় সাধারণত ঘুমায়, সে তখন ঘুম ছেড়েছে। সে সময়টা রাত, দিন নয়। তাই তাঁর পাঠে কোন নামায, সে প্রশ্ন ওঠার আগেই আয়াতটি রাতের আয়াত। সাক্ষী হিসেবে তিনি আনেন আব্দুল্লাহ ইবন রাওয়াহা আল-আনসারী (রাঃ)-এর একটি চরণ, যা নবী ﷺ-এর বর্ণনায় রচিত: মুশরিকদের বিছানা যখন ঘুমে ভারী, তিনি তখন রাত কাটান বিছানা থেকে পাঁজর আলগা রেখে।"
          },
          {
            "en": "The line is more than a grammarian's proof. Al-Bukhari records it (Bukhari 1155) in a report from Abu Hurayrah (RA) recalling the Prophet ﷺ: a brother of yours does not speak obscenity, meaning Ibn Rawaha. Among us is the Messenger of Allah, reciting His Book when the known light of dawn breaks; he showed us guidance after blindness, so our hearts are certain that what he said will come to pass; he passes the night keeping his side from his bed, when the beds weigh heavy upon the idolaters. Al-Baghawi brings it under this verse with a chain that runs through al-Bukhari.",
            "bn": "চরণটি শুধু ব্যাকরণবিদের দলিল নয়। বুখারী এটি বর্ণনা করেছেন (বুখারী ১১৫৫) আবু হুরায়রা (রাঃ)-এর এমন এক বর্ণনায়, যেখানে নবী ﷺ-এর প্রসঙ্গ আছে: তোমাদের এক ভাই অশ্লীল কথা বলে না, অর্থাৎ ইবন রাওয়াহা। তারপর সেই কবিতা: আমাদের মাঝে আছেন আল্লাহর রাসূল, ভোরের চেনা আলো ফুটলে তিনি তাঁর কিতাব তিলাওয়াত করেন। অন্ধত্বের পর তিনি আমাদের হিদায়াত দেখিয়েছেন, তাই আমাদের হৃদয় নিশ্চিত, তিনি যা বলেছেন তা ঘটবেই। মুশরিকদের বিছানা যখন ঘুমে ভারী, তিনি তখন রাত কাটান বিছানা থেকে পাঁজর আলগা রেখে। বাগাভী এ আয়াতের অধীনে এটি এনেছেন এমন সনদে, যা বুখারীর মধ্য দিয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six Answers, Many Names",
          "bn": "ছয় উত্তর, অনেক নাম"
        },
        "p": [
          {
            "en": "What pulls them from the bed? Al-Qurtubi first splits the answers in two. Some say it is the remembrance of Allah, in prayer or outside it, a view he gives to Ibn 'Abbas and ad-Dahhak; at-Tabari reports it in their words: whenever they wake they remember Allah, in prayer, standing, sitting or on their sides, and they never stop. Others say it is prayer, and then disagree about which prayer. Al-Qurtubi counts four views, and at-Tabari, Ibn Kathir and al-Baghawi fill in the names.",
            "bn": "তাদের বিছানা থেকে টেনে তোলে কী? কুরতুবী প্রথমে উত্তরগুলোকে দুই ভাগ করেন। এক দলের মতে সেটা আল্লাহর জিকির, নামাযের ভেতরে হোক বা বাইরে। এ মত তিনি ইবন আব্বাস ও দাহহাকের বলে উল্লেখ করেন। তাবারী তাঁদেরই ভাষায় আনেন: যখনই তারা জেগে ওঠে, আল্লাহকে স্মরণ করে, নামাযে, দাঁড়িয়ে, বসে কিংবা কাত হয়ে, আর এ স্মরণ কখনো থামে না। অন্য দলের মতে সেটা নামায, তবে কোন নামায, তা নিয়ে তাঁরা একমত নন। কুরতুবী চারটি মত গোনেন, আর তাবারী, ইবন কাসীর ও বাগাভী নামগুলো পূরণ করেন।"
          },
          {
            "en": "The first is voluntary prayer at night. Al-Qurtubi calls it the view of the majority of commentators, the reading that carries the praise, and names Mujahid, al-Awza'i, Malik ibn Anas, al-Hasan al-Basri and Abu al-'Aliyah. Al-Baghawi calls it the best known of the sayings, and at-Tabari adds Ibn Zayd: these are the ones who keep vigil for the night prayer. The second is voluntary prayer between maghrib and 'isha. Ibn Kathir names Anas, 'Ikrimah, Muhammad ibn al-Munkadir, Abu Hazim and Qatadah, and al-Baghawi says the last two called it salat al-awwabin.",
            "bn": "প্রথম মত রাতের নফল নামায। কুরতুবী একে বলেন অধিকাংশ মুফাসসিরের মত, যে পাঠে প্রশংসাটা সবচেয়ে স্পষ্ট। তিনি নাম নেন মুজাহিদ, আওযায়ী, মালিক ইবন আনাস, হাসান বসরী ও আবুল আলিয়ার। বাগাভী একে বলেন সবচেয়ে প্রসিদ্ধ মত। তাবারী যোগ করেন ইবন যায়দের কথা: এরা রাতের নামাযের জন্য তাহাজ্জুদগুজার। দ্বিতীয় মত মাগরিব ও ইশার মাঝের নফল। ইবন কাসীর নাম নেন আনাস, ইকরিমা, মুহাম্মাদ ইবনুল মুনকাদির, আবু হাযিম ও কাতাদার। বাগাভী জানান, শেষোক্ত দুজন একে বলতেন সালাতুল আওয়াবীন।"
          },
          {
            "en": "The third is 'isha itself, the prayer called al-'atamah: al-Qurtubi gives it to al-Hasan and 'Ata', at-Tabari to 'Ata' and Abu Salamah. Beside it stands waiting for 'isha, reported from Anas, and in al-Baghawi from 'Ata': those who do not sleep until they have prayed the later 'isha. The fourth is 'isha and fajr in congregation: Ibn Kathir has it from ad-Dahhak, al-Qurtubi adds Abu ad-Darda' and 'Ubadah, al-Baghawi adds Abu Dharr. Al-Hasan, ad-Dahhak and Anas each appear under different views, because each tafsir carries different reports from them.",
            "bn": "তৃতীয় মত স্বয়ং ইশা, যে নামাযকে আতামা বলা হতো। কুরতুবী এ মত দেন হাসান ও আতাকে, তাবারী দেন আতা ও আবু সালামাকে। এর পাশেই আছে ইশার অপেক্ষার মত, যা আনাস থেকে বর্ণিত, আর বাগাভীতে আতা থেকেও: এরা শেষ ইশা না পড়া পর্যন্ত ঘুমায় না। চতুর্থ মত জামাআতে ইশা ও ফজর। ইবন কাসীর এটি আনেন দাহহাক থেকে, কুরতুবী যোগ করেন আবুদ দারদা ও উবাদার নাম, বাগাভী যোগ করেন আবু যারের নাম। হাসান, দাহহাক ও আনাসের নাম একাধিক মতের নিচে আসে, কারণ একেক তাফসীর তাঁদের থেকে একেক বর্ণনা বহন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Reports Carried From Anas",
          "bn": "আনাস (রাঃ)-এর নামে বর্ণনাগুলো"
        },
        "p": [
          {
            "en": "Several of these views lean on reports about the verse's descent. Al-Baghawi relates from Anas (RA): it was revealed about us, the company of the Ansar; we would pray maghrib and not go back to our homes until we had prayed 'isha with the Prophet ﷺ. At-Tabari carries, through Malik ibn Dinar, that Anas said it was revealed about men among the Companions who prayed between maghrib and 'isha. Ibn Kathir adds al-Bazzar's report in which Bilal (RA) says the same, and al-Bazzar notes it has no other route.",
            "bn": "এসব মতের কয়েকটি আয়াত নাযিলের প্রেক্ষাপট নিয়ে বর্ণনার উপর ভর করে। বাগাভী আনাস (রাঃ) থেকে আনেন: আয়াতটি নাযিল হয়েছে আমাদের, আনসারদের ব্যাপারে। আমরা মাগরিব পড়তাম, তারপর নবী ﷺ-এর সঙ্গে ইশা না পড়া পর্যন্ত ঘরে ফিরতাম না। তাবারী মালিক ইবন দীনারের সূত্রে আনেন, আনাস বলেছেন, আয়াতটি নাযিল হয়েছে নবীর এমন কিছু সাহাবীর ব্যাপারে, যাঁরা মাগরিব ও ইশার মাঝে নামায পড়তেন। ইবন কাসীর বাযযারের এক বর্ণনা যোগ করেন, যেখানে বিলাল (রাঃ) একই কথা বলেন। বাযযার নিজেই জানান, এর আর কোনো সূত্র নেই।"
          },
          {
            "en": "Abu Dawud records the route through Qatadah (Abu Dawud 1321). His wording from Anas on this verse is: they used to stay awake between maghrib and 'isha, praying; and al-Hasan used to say: standing in prayer at night. No grading of his own accompanies it. At-Tirmidhi records another report (Tirmidhi 3196): Anas said this verse was revealed about waiting for this prayer that is called al-'atamah. In the text fetched, at-Tirmidhi calls it hasan sahih gharib and says he knows it only through this one chain; al-Qurtubi quotes his verdict as hasan gharib.",
            "bn": "কাতাদার সূত্রটি আবু দাউদ বর্ণনা করেছেন (আবু দাউদ ১৩২১)। এ আয়াত প্রসঙ্গে আনাস থেকে তাঁর শব্দ: তারা মাগরিব ও ইশার মাঝে জেগে থেকে নামায পড়ত। আর হাসান বলতেন: এর মানে রাতে নামাযে দাঁড়ানো। আবু দাউদ নিজে এর কোনো মান উল্লেখ করেননি। তিরমিযী ভিন্ন একটি বর্ণনা এনেছেন (তিরমিযী ৩১৯৬): আনাস বলেন, এ আয়াত নাযিল হয়েছে আতামা নামে পরিচিত এই নামাযের অপেক্ষা নিয়ে। যে পাঠ সংগ্রহ করা হয়েছে, তাতে তিরমিযী একে হাসান সহীহ গরীব বলেছেন এবং জানিয়েছেন, এই একটি সূত্র ছাড়া তিনি এটি চেনেন না। কুরতুবী অবশ্য তাঁর রায় উদ্ধৃত করেন হাসান গরীব বলে।"
          },
          {
            "en": "Why single out waiting? Al-Qurtubi reports from Anas that the Prophet ﷺ used to delay 'isha until about a third of the night, and from Ibn 'Atiyyah that in the Jahiliyyah people slept from sunset or whenever they liked, so staying up for 'isha came as something strange and hard. Ibn Kathir adds that Ibn Jarir transmits the waiting report with a good chain. The reports do not name one occasion. They describe different evenings in the early community, so none of them settles the question alone.",
            "bn": "অপেক্ষাকেই বা আলাদা করে ধরা কেন? কুরতুবী আনাস থেকে জানান, নবী ﷺ ইশা প্রায় রাতের এক-তৃতীয়াংশ পর্যন্ত দেরিতে পড়তেন। ইবন আতিয়্যা থেকে তিনি আনেন, জাহিলিয়াতে লোকেরা সূর্য ডোবার পর থেকেই, কিংবা যখন খুশি, ঘুমিয়ে পড়ত। তাই ইশার জন্য জেগে থাকা তাদের কাছে ছিল অচেনা ও কষ্টের। ইবন কাসীর যোগ করেন, অপেক্ষার বর্ণনাটি ইবন জারীর উত্তম সনদে এনেছেন। বর্ণনাগুলো কোনো একটি ঘটনার নাম দেয় না। প্রথম যুগের ভিন্ন ভিন্ন সন্ধ্যার ছবি দেয়, তাই এককভাবে কোনোটিই প্রশ্নের মীমাংসা করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Ways of Weighing",
          "bn": "মেলানোর তিন পথ"
        },
        "p": [
          {
            "en": "At-Tabari reasons from the wording. Allah described these people by their sides springing from their beds without tying it to any particular state or hour of the night, so the description covers the whole night. Whoever prays between maghrib and 'isha, waits for the later 'isha, stands the night or part of it, remembers Allah in its hours, or prays al-'atamah falls under the verse's outward sense. Still, he says, reading it as night prayer pleases him most, because that is its most evident meaning and the report from the Prophet ﷺ came with it.",
            "bn": "তাবারী যুক্তি টানেন আয়াতের শব্দ থেকে। আল্লাহ এ মানুষগুলোর বর্ণনা দিয়েছেন বিছানা থেকে পাঁজর সরে যাওয়া দিয়ে, রাতের কোনো বিশেষ অবস্থা বা প্রহরের সঙ্গে বেঁধে দেননি। কাজেই বর্ণনাটি গোটা রাতকেই ধরে। যে মাগরিব ও ইশার মাঝে নামায পড়ে, শেষ ইশার অপেক্ষায় থাকে, পুরো রাত বা রাতের কিছু অংশ দাঁড়িয়ে কাটায়, রাতের প্রহরে আল্লাহর জিকির করে, কিংবা আতামা পড়ে, সে আয়াতের বাহ্যিক অর্থের ভেতরেই পড়ে। তবু তিনি বলেন, একে কিয়ামুল লাইল, অর্থাৎ রাতের নামায অর্থে নেওয়াই তাঁর কাছে বেশি পছন্দের। কারণ এটাই এর সবচেয়ে স্পষ্ট অর্থ, আর নবী ﷺ থেকে আসা বর্ণনাও এ অর্থেই এসেছে।"
          },
          {
            "en": "Al-Qurtubi calls ad-Dahhak's view, 'isha and fajr in congregation, a good view that gathers the others in meaning. Whoever waits for 'isha is in prayer while he waits, and whoever keeps fajr early in its time usually rises before dawn to wash, pray and remember Allah, so the drawing away happens at both ends of the night. He supports it with Muslim's report from 'Uthman ibn 'Affan (RA) (Muslim 656): whoever prays 'isha in congregation, it is as if he stood half the night; and whoever prays the dawn prayer in congregation, it is as if he prayed the whole night.",
            "bn": "কুরতুবী দাহহাকের মত, অর্থাৎ জামাআতে ইশা ও ফজরকে, বলেন উত্তম মত, যা অর্থের দিক থেকে বাকি সব মতকে এক করে। যে ইশার অপেক্ষায় থাকে, অপেক্ষার পুরো সময়টা সে নামাযের মধ্যেই আছে। আর যে ফজর প্রথম ওয়াক্তে পড়ার অভ্যাস রাখে, সে সাধারণত ভোরের আগেই উঠে অযু করে, নামায পড়ে, জিকির করে। এভাবে রাতের শুরু আর শেষ, দুই প্রান্তেই বিছানা ছাড়া হয়ে যায়। সমর্থনে তিনি আনেন উসমান ইবন আফফান (রাঃ) থেকে মুসলিমের বর্ণনা (মুসলিম ৬৫৬): যে জামাআতে ইশা পড়ে, সে যেন অর্ধেক রাত নামাযে দাঁড়াল। আর যে জামাআতে ফজর পড়ে, সে যেন সারা রাত নামায পড়ল।"
          },
          {
            "en": "Ma'arif al-Qur'an takes a third road. It reports that Ibn Kathir and other authorities saw no contradiction among these sayings: the verse includes them all, while prayer late in the night stays the highest, and the Bayan ul-Qur'an chose the same. Each of the three verdicts is its commentator's own, and this article does not choose between them.",
            "bn": "মাআরিফুল কুরআন ধরে তৃতীয় পথ। তার বর্ণনায় ইবন কাসীর ও অন্য তাফসীরবিদেরা এসব মতের মধ্যে কোনো বিরোধ দেখেননি। আয়াতটি সবগুলোকেই শামিল করে, তবে শেষ রাতের নামাযই সবার উপরে থাকে। বয়ানুল কুরআনও এই পথই বেছে নিয়েছে। তিনটি রায়ের প্রতিটি তার নিজ নিজ মুফাসসিরের, আর এ লেখা তাদের কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Dread and Longing",
          "bn": "ভয় আর আশার মাঝখানে"
        },
        "p": [
          {
            "en": "Yad'una rabbahum khawfan wa tama'an: they call on their Lord in fear and hope. The glosses differ over what is feared and what is hoped for. Ibn Kathir: fear of the ruin of His punishment, hope in His abundant reward. Ibn 'Abbas, in al-Baghawi: fear of the Fire, hope of Paradise. Qatadah, in at-Tabari: fear of Allah's punishment, hope in His mercy. As-Sa'di adds a pair that turns the fear inward: fear that their deeds will be rejected, and hope that they will be accepted.",
            "bn": "ইয়াদঊনা রব্বাহুম খাওফাওঁ ওয়া তামাআ: তারা ভয় ও আশা নিয়ে তাদের রবকে ডাকে। কিসের ভয়, কিসের আশা, তা নিয়ে ব্যাখ্যাগুলো ভিন্ন। ইবন কাসীর বলেন, তাঁর শাস্তির পরিণামের ভয়, আর তাঁর বিপুল প্রতিদানের আশা। বাগাভীতে ইবন আব্বাস বলেন, জাহান্নামের ভয়, জান্নাতের আশা। তাবারীতে কাতাদা বলেন, আল্লাহর আযাবের ভয়, তাঁর রহমতের আশা। সা'দী এমন এক জোড়া যোগ করেন যা ভয়কে ভেতরের দিকে ফেরায়: আমল ফিরিয়ে দেওয়া হবে, সেই ভয়, আর কবুল হবে, সেই আশা।"
          },
          {
            "en": "As-Sa'di reads the two as held together at once, and he widens the calling itself: they ask for what serves their religion and their worldly life, and for harm to both to be turned away. Al-Qurtubi parses khawfan as the purpose for which they call, while allowing it to be a verbal noun, and lets yad'una describe either their state as their sides draw away or a fresh trait: they call on their Lord in every state, night and day. Ma'arif al-Qur'an says it is the pairing itself that keeps them returning, anxious and eager at once.",
            "bn": "সা'দীর পাঠে দুটি গুণ একসঙ্গে ধরা থাকে, একটি আরেকটিকে বাদ দেয় না। ডাকার পরিধিও তিনি বাড়িয়ে দেন: দীন ও দুনিয়ার যা কল্যাণ, তারা তা চায়, আর দুটোরই ক্ষতি দূর হোক, সেই দুআ করে। কুরতুবী ব্যাকরণে খাওফান শব্দকে ধরেন ডাকার উদ্দেশ্য হিসেবে, তবে একে মাসদার পড়ারও সুযোগ রাখেন। ইয়াদঊনা তাঁর মতে হয় পাঁজর সরে যাওয়ার সময়ের অবস্থা, নয়তো নতুন এক গুণ: দিনে রাতে সব অবস্থায় তারা রবকে ডাকে। মাআরিফুল কুরআনের মতে এই জোড়াটাই তাদের বারবার ফিরিয়ে আনে, একই সঙ্গে উদ্বিগ্ন আর উদ্দীপ্ত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of What We Gave Them",
          "bn": "আমার দেওয়া রিযিক থেকে"
        },
        "p": [
          {
            "en": "Wa mimma razaqnahum yunfiqun: and from what We have provided them, they spend. At-Tabari says they spend in the way of Allah and pay from it the dues He made binding on them; Qatadah, in his report, says in obedience to Allah and in His path. Al-Qurtubi records two views on what is meant: the obligatory zakat, or voluntary giving, which he calls the more praiseworthy reading. Al-Baghawi likewise gives obligatory charity and, as the other view, a sense covering both the binding and the voluntary.",
            "bn": "ওয়া মিম্মা রাযাকনাহুম ইউনফিকূন: আর আমি তাদের যে রিযিক দিয়েছি, তা থেকে তারা খরচ করে। তাবারী বলেন, তারা আল্লাহর পথে খরচ করে, আর এ থেকেই আদায় করে আল্লাহ তাদের উপর যে হক ফরয করেছেন। কাতাদার বর্ণনায় আছে, আল্লাহর আনুগত্যে ও তাঁর পথে। কুরতুবী দুটি মত আনেন: ফরয যাকাত, অথবা নফল দান। দ্বিতীয়টিকে তিনি বেশি প্রশংসার পাঠ বলেন। বাগাভীও এক মতে ফরয সদকা আর অন্য মতে ফরয ও নফল দুটোকেই ধরার কথা বলেন।"
          },
          {
            "en": "As-Sa'di makes the openness the point. The verse names no limit and no recipient, he says, so that it covers everything: binding spending such as zakat, expiations and maintenance of wives and relatives, and recommended spending in good causes, from provision little or much. Giving is good wherever it lands, rich or poor, near or far, though its reward rises with the benefit it brings. Ibn Kathir notes what the clause adds to the portrait: these people join acts of nearness that stay with the doer to acts whose good reaches others.",
            "bn": "সা'দী এই খোলা রাখাটাকেই মূল কথা বানান। তিনি বলেন, আয়াতে খরচের কোনো সীমা বা কার জন্য খরচ, তা বলা নেই, যাতে সবকিছু এর ভেতরে আসে। ফরয খরচ, যেমন যাকাত, কাফফারা, স্ত্রী ও আত্মীয়দের ভরণপোষণ, আর ভালো কাজে মুস্তাহাব খরচ, রিযিক অল্প হোক বা বেশি। দান যেখানেই পৌঁছাক, ভালো, ধনীর হাতে হোক বা গরিবের, কাছের লোকের হোক বা দূরের। তবে উপকার যত বেশি, সওয়াবও তত বেশি। ইবন কাসীর দেখান, এ অংশ ছবিটায় কী যোগ করে: যে আমলের ফল আমলকারীর নিজের কাছে থাকে, তার সঙ্গে তারা জুড়ে দেয় এমন আমল, যার কল্যাণ অন্যের কাছেও পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Doors of Good in the Dark",
          "bn": "অন্ধকারে কল্যাণের দরজা"
        },
        "p": [
          {
            "en": "The report at-Tabari leans on comes through Mu'adh ibn Jabal (RA), and Ibn Kathir, al-Qurtubi and al-Baghawi bring it here too. At-Tirmidhi records it (Tirmidhi 2616): on a journey Mu'adh asked for a deed to admit him to Paradise and keep him from the Fire. After naming the pillars, the Prophet ﷺ said: Shall I not guide you to the doors of good? Fasting is a shield, and charity extinguishes sin as water extinguishes fire, and a man's prayer in the depth of the night.",
            "bn": "তাবারী যে বর্ণনার উপর ভর করেন, তা এসেছে মুআয ইবন জাবাল (রাঃ)-এর সূত্রে। ইবন কাসীর, কুরতুবী ও বাগাভীও এটি এ আয়াতের অধীনে এনেছেন। তিরমিযী বর্ণনা করেছেন (তিরমিযী ২৬১৬): এক সফরে মুআয এমন আমলের কথা জানতে চাইলেন, যা তাঁকে জান্নাতে নেবে আর জাহান্নাম থেকে দূরে রাখবে। নবী ﷺ ইসলামের স্তম্ভগুলোর কথা বলার পর বললেন: আমি কি তোমাকে কল্যাণের দরজাগুলোর সন্ধান দেব না? রোযা ঢাল। সদকা গুনাহ নিভিয়ে দেয়, যেমন পানি আগুন নেভায়। আর গভীর রাতে মানুষের নামায।"
          },
          {
            "en": "Then he recited this verse up to ya'malun, the last word of 32:17, and went on to the head of the matter, its pillar and its peak, ending with a warning about what tongues reap. At-Tirmidhi says: this hadith is hasan sahih. Al-Qurtubi finds the night-prayer reading confirmed by that next verse too: no soul knows what comfort of the eyes is hidden for them, and he explains that they were repaid for what they hid with what is hidden.",
            "bn": "তারপর তিনি এ আয়াত থেকে তিলাওয়াত করে গেলেন ইয়ামালূন পর্যন্ত, যা ৩২:১৭-এর শেষ শব্দ। এরপর তিনি বললেন দীনের মাথা, তার খুঁটি আর তার চূড়ার কথা, আর শেষ করলেন জিহ্বার ফসল নিয়ে সতর্কবাণী দিয়ে। তিরমিযী বলেন, হাদীসটি হাসান সহীহ। কুরতুবী রাতের নামাযের পাঠের সমর্থন পান পরের আয়াতেও: কেউ জানে না, তাদের জন্য কোন চোখজুড়ানো প্রতিদান লুকিয়ে রাখা আছে। তাঁর ব্যাখ্যায়, তারা যা গোপনে করেছিল, তার প্রতিদানও এল গোপন রাখা জিনিস দিয়ে।"
          }
        ]
      }
    ]
  },
  "32:17": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Night Verse",
          "bn": "রাতের আয়াতের ঠিক পরে"
        },
        "p": [
          {
            "en": "The verse opens with fa, and the fa points backwards. At 32:15 the surah described those who, reminded by the verses of their Lord, fall down in prostration and are not arrogant; at 32:16, those whose sides leave their beds as they call on their Lord in fear and hope, and who spend from what they were given. At-Tabari reads the them of our verse as exactly these people: no soul knows what Allah has hidden for those He described in these two verses, of what will cool their eyes in His gardens on the Day of Resurrection.",
            "bn": "আয়াতের শুরুতে 'ফা', আর এই 'ফা' ইশারা করে পেছনের দিকে। ৩২:১৫ আয়াতে সূরাটি বলেছে সেই লোকদের কথা, যাদের রবের আয়াত দিয়ে উপদেশ দেওয়া হলে তারা সিজদায় লুটিয়ে পড়ে, অহংকার করে না। ৩২:১৬ আয়াতে বলেছে তাদের কথা, যাদের পার্শ্বদেশ বিছানা ছেড়ে ওঠে, যারা ভয় ও আশা নিয়ে রবকে ডাকে আর দেওয়া রিযিক থেকে খরচ করে। তাবারীর মতে আমাদের আয়াতের 'তাদের' মানে ঠিক এরাই। তাঁর ব্যাখ্যা: এই দুই আয়াতে আল্লাহ যাদের গুণ বর্ণনা করেছেন, কিয়ামতের দিন তাঁর জান্নাতে তাদের চোখ জুড়াবে এমন যা কিছু তিনি লুকিয়ে রেখেছেন, কোনো প্রাণ তা জানে না।"
          },
          {
            "en": "As-Sa'di marks the turn with a short phrase of his own: as for their reward, He said. Until here the passage had dwelt on what these people do; from here it speaks of what they are given, and the first thing it says about that is that no one knows it. Of the night rising in 32:16, one fact is enough here: it happens while others sleep, and the verse that answers it opens with something kept out of sight.",
            "bn": "সা'দী এই মোড়টা চিহ্নিত করেন নিজের ছোট্ট একটি কথায়: আর তাদের প্রতিদান সম্পর্কে তিনি বললেন। এ পর্যন্ত আলোচনা ছিল এই মানুষগুলো কী করে তা নিয়ে। এখান থেকে কথা শুরু হলো তারা কী পাবে তা নিয়ে, আর সে বিষয়ে প্রথম কথাটাই হলো, কেউ তা জানে না। ৩২:১৬ আয়াতের রাত জেগে ওঠার একটা দিকই এখানে যথেষ্ট: কাজটা হয় যখন অন্যরা ঘুমিয়ে থাকে, আর তার জবাবে যে আয়াত আসে, তা শুরু হয় চোখের আড়ালে রাখা কিছু দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Angel Knows Either",
          "bn": "ফেরেশতাও তা জানে না"
        },
        "p": [
          {
            "en": "Fa-la ta'lamu nafsun: and no soul knows. As-Sa'di draws the scope from the grammar. Nafs is indefinite and stands inside a negation, so every soul of creation is included: no one at all knows what has been hidden for them. Al-Qurtubi states the reach in his own summary of the meaning. Allah has told of the bliss that is theirs, he says, which no soul, no human being and no angel has known. Even the angels are named and placed outside the knowing.",
            "bn": "'ফালা তা'লামু নাফসুন': কোনো প্রাণই জানে না। সা'দী পরিধিটা বের করেন ব্যাকরণ থেকে। 'নাফস' শব্দটি অনির্দিষ্ট, আর বসেছে না-বাচক বাক্যের ভেতরে, তাই সৃষ্টির সব প্রাণই এর আওতায় পড়ে। অর্থাৎ তাদের জন্য কী লুকানো আছে, কেউই জানে না। কুরতুবী আয়াতের অর্থ গুছিয়ে বলতে গিয়ে সীমাটা আরও স্পষ্ট করেন। তাঁর কথায়, আল্লাহ তাদের জন্য রাখা এমন নিয়ামতের খবর দিয়েছেন, যা কোনো প্রাণ, কোনো মানুষ, কোনো ফেরেশতা জানেনি। ফেরেশতাদের নাম ধরে উল্লেখ করে তাদেরও এই জানার বাইরে রাখা হলো।"
          },
          {
            "en": "Then the commentators do something unusual. They quote Ibn Abbas, whose explanations fill their pages, declining to explain. Al-Baghawi reports him saying of this verse: this is among the things that have no tafsir. Al-Qurtubi gives his words as: the matter here is too great and too majestic for its interpretation to be known. A commentary is a book of explanations, and here two of them stop to record that explanation ends, because of the greatness of what is described.",
            "bn": "এরপর তাফসীরকারেরা একটু অস্বাভাবিক কাজ করেন। তাঁরা ইবন আব্বাসের কথা আনেন, যাঁর ব্যাখ্যায় তাঁদের পাতা ভরা, অথচ এখানে তিনি ব্যাখ্যা দিতে রাজি নন। বাগাভী তাঁর উক্তি আনেন: এটি এমন বিষয়, যার কোনো তাফসীর নেই। কুরতুবীর বর্ণনায় কথাটি এরকম: এখানকার ব্যাপারটা এত বড়, এত মহান যে এর ব্যাখ্যা জানা সম্ভব নয়। তাফসীরের কিতাব তো ব্যাখ্যারই কিতাব। সেখানে দুজন মুফাসসির থেমে লিখে রাখেন যে ব্যাখ্যা এখানে শেষ। আর শেষ হয় বর্ণিত বিষয়ের মহত্ত্বের কারণে।"
          },
          {
            "en": "Yet they do not leave the verse empty. They describe its frame while the contents stay sealed. The Muyassar says no soul knows what Allah has stored up for these believers, of what the eye rests content with and the breast opens to. Ibn Kathir says no one knows the greatness of what Allah has hidden for them in the gardens, of lasting bliss and of delights the like of which no one has ever looked upon. Both name the kind of thing kept and where it is kept. Neither names the thing.",
            "bn": "তবু আয়াতটিকে তাঁরা ফাঁকা রেখে যান না। ভেতরের জিনিস মোহর করাই থাকে, কিন্তু চারপাশের কাঠামোটা তাঁরা বলে দেন। মুয়াসসার বলে, এই মুমিনদের জন্য আল্লাহ যা জমা করে রেখেছেন, যাতে চোখ জুড়ায় আর বুক প্রশস্ত হয়, কোনো প্রাণ তা জানে না। ইবন কাসীর বলেন, জান্নাতে আল্লাহ তাদের জন্য স্থায়ী নিয়ামত আর এমন আনন্দ লুকিয়ে রেখেছেন, যার মতো কিছু কেউ কখনো দেখেনি, আর তার বিশালতা কেউ জানে না। দুজনেই বলেন জিনিসটা কোন জাতের, আর কোথায় রাখা আছে। জিনিসটা কী, তা কেউ বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ukhfiya or Ukhfi",
          "bn": "উখফিয়া, নাকি উখফী"
        },
        "p": [
          {
            "en": "The readers differed over one vowel in ma ukhfiya lahum. At-Tabari reports that some readers of Madinah and Basrah, and some of Kufah, read ukhfiya, with the final ya voweled: what has been hidden for them, a passive with no agent named. Other Kufans read ukhfi, with the ya left unvoweled, which makes the speaker the one acting: what I hide for them. Al-Baghawi names Hamzah and Ya'qub for this second reading, and al-Qurtubi names Hamzah. On that reading, Allah Himself is speaking.",
            "bn": "'মা উখফিয়া লাহুম' কথাটির একটি স্বরচিহ্ন নিয়ে কারীদের মধ্যে ভিন্নতা আছে। তাবারী জানান, মদীনা ও বসরার কিছু কারী এবং কূফার কয়েকজন পড়েছেন 'উখফিয়া', শেষের ইয়া-তে যবর দিয়ে। অর্থ: তাদের জন্য যা লুকিয়ে রাখা হয়েছে। এখানে কর্মবাচ্য, কর্তার নাম নেই। কূফার আরও কিছু কারী পড়েছেন 'উখফী', ইয়া সাকিন রেখে। তাতে বক্তা নিজেই কর্তা হয়ে যান: আমি তাদের জন্য যা লুকিয়ে রাখি। বাগাভী এই দ্বিতীয় পাঠের কারী হিসেবে হামযা ও ইয়া'কূবের নাম বলেন, কুরতুবী বলেন হামযার নাম। এই পাঠে আল্লাহ নিজেই কথা বলছেন।"
          },
          {
            "en": "At-Tabari does not choose between them. His judgement is that both are well-known readings, close in meaning, and he gives the reason in a line: if Allah hid it, then it is hidden, and if it is hidden, there is no one who hid it other than Him. The two readings end by naming the same act. The passive leaves the one who hides unspoken, since there could be no other; the first reading says aloud who He is. Neither leaves the listener wondering who arranged the concealment.",
            "bn": "তাবারী দুটির মধ্যে একটিকে বেছে নেন না। তাঁর রায়: দুটিই প্রসিদ্ধ পাঠ, অর্থও কাছাকাছি। কারণটা তিনি এক লাইনে বলেন: আল্লাহ যদি লুকিয়ে থাকেন, তবে তা লুকানো; আর যদি তা লুকানো হয়ে থাকে, তবে তিনি ছাড়া আর কেউ তা লুকায়নি। অর্থাৎ দুই পাঠ শেষ পর্যন্ত একই কাজের কথা বলে। কর্মবাচ্যে যিনি লুকিয়েছেন তাঁর নাম আসে না, কারণ তিনি ছাড়া আর কেউ হতেই পারেন না। অন্য পাঠে তিনি নিজেই জানিয়ে দেন কে লুকাচ্ছেন। কোনো পাঠেই শ্রোতার মনে প্রশ্ন থাকে না, এই গোপন রাখার ব্যবস্থা কে করলেন।"
          },
          {
            "en": "Al-Qurtubi records further readings. In Abdullah ibn Mas'ud's reading the word is nukhfi, with a nun: what We hide; al-Baghawi cites that reading as support for Hamzah's. Al-Mufaddal reported yukhfa from al-A'mash, what is hidden, and al-Qurtubi quotes al-Zajjaj for akhfa, meaning what Allah hid, as the reading of Muhammad ibn Ka'b. Whatever the vowel or the prefix, the variants move between it was hidden, it is hidden, I hide, He hid and We hide. In none of them is the concealment an accident.",
            "bn": "কুরতুবী আরও কয়েকটি পাঠ উল্লেখ করেন। আবদুল্লাহ ইবন মাসউদের পাঠে শব্দটি 'নুখফী', নূন দিয়ে: আমরা যা লুকিয়ে রাখি। বাগাভী এই পাঠটিকে হামযার পাঠের পক্ষে প্রমাণ হিসেবে আনেন। মুফাদ্দাল আ'মাশ থেকে বর্ণনা করেছেন 'ইউখফা', অর্থাৎ যা লুকানো হয়। আর কুরতুবী যাজ্জাজের উদ্ধৃতি দেন যে 'আখফা' পাঠও আছে, মানে আল্লাহ যা লুকিয়েছেন। এটি মুহাম্মাদ ইবন কা'বের পাঠ। স্বরচিহ্ন বা শুরুর অক্ষর যা-ই হোক, পাঠগুলো ঘোরে লুকানো হয়েছে, লুকানো হয়, আমি লুকাই, তিনি লুকালেন আর আমরা লুকাই, এগুলোর মধ্যে। কোনোটিতেই এই গোপন রাখা আকস্মিক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Coolness in the Plural",
          "bn": "বহুবচনে চোখের শীতলতা"
        },
        "p": [
          {
            "en": "Min qurrati a'yun: of the coolness of eyes. Al-Baghawi glosses it as that by which their eyes are cooled, and the Muyassar as what the eye rests content with. Abu Hurayrah (RA) read the word in the plural, qurrat a'yun. In al-Bukhari's report on this verse, Abu Mu'awiyah relates that Abu Hurayrah recited it so, and at-Tabari carries his own words: we read it qurrat a'yun. Al-Qurtubi attributes the plural reading to Ibn Mas'ud as well as Abu Hurayrah.",
            "bn": "'মিন কুররাতি আ'ইউন': চোখের শীতলতা থেকে। বাগাভী এর ব্যাখ্যা দেন, যা দিয়ে তাদের চোখ জুড়ায়। মুয়াসসার বলে, যাতে চোখ তৃপ্ত হয়ে থিতু হয়। আবু হুরাইরা (রাঃ) শব্দটি পড়তেন বহুবচনে: 'কুররাতি'-র বদলে 'কুররাআতি আ'ইউন'। এই আয়াত প্রসঙ্গে বুখারীর বর্ণনায় আবু মুআবিয়া জানান যে আবু হুরাইরা এভাবেই পড়েছেন। তাবারী আবু হুরাইরার নিজের কথাও এনেছেন: আমরা এটা পড়ি 'কুররাআতি আ'ইউন'। কুরতুবী বহুবচনের পাঠটি আবু হুরাইরার পাশাপাশি ইবন মাসউদের নামেও উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi gives the grammarians' account of the two forms. Al-Mahdawi says that whoever reads the plural takes it as the plural of qurra, and the plural sits well because the word is joined to a plural, a'yun; the singular stands because qurra is a verbal noun, a name for a whole kind. Abu Bakr al-Anbari adds that the plural does not contradict the written Mushaf, since the ta of qurra can be written open, as in rahmat Allah, and an alif dropped from the script while still pronounced is familiar, as in al-samawat.",
            "bn": "দুই রূপের ব্যাকরণগত ব্যাখ্যা কুরতুবী তুলে ধরেন। মাহদাভী বলেন, যিনি বহুবচন পড়েন, তিনি একে 'কুররা'-র বহুবচন ধরেন। বহুবচনটা মানানসই, কারণ শব্দটি যুক্ত হয়েছে আরেকটি বহুবচন 'আ'ইউন'-এর সঙ্গে। আর একবচন আসে এ কারণে যে 'কুররা' মাসদার, পুরো একটি জাতের নাম। আবু বকর আনবারী যোগ করেন, বহুবচনের পাঠ মুসহাফের লেখার বিরোধী নয়। কারণ 'কুররা'-র তা খোলা তা হিসেবে লেখা যায়, যেমন লেখা হয় 'রাহমাতাল্লাহ'। আর উচ্চারণে থাকা আলিফ লেখায় বাদ পড়া অপরিচিত কিছু নয়, যেমন 'আস-সামাওয়াত' শব্দে।"
          }
        ]
      },
      {
        "h": {
          "en": "What No Eye Has Seen",
          "bn": "যা কোনো চোখ দেখেনি"
        },
        "p": [
          {
            "en": "Five of the commentaries fetched for this verse bring the same hadith qudsi, and al-Bukhari places it in his chapter on the verse. In his wording: Narrated Abu Huraira: Allah's Messenger ﷺ said, “Allah said, ‘I have prepared for my pious worshipers such things as no eye has ever seen, no ear has ever heard of, and nobody has ever thought of.’” Abu Huraira added: If you wish you can read: ‘No soul knows what is kept hidden (in reserve) for them of joy as reward for what they used to do.’ (Sahih al-Bukhari 4779)",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার পাঁচটিতেই একই হাদিসে কুদসী এসেছে, আর বুখারী এটি এনেছেন এই আয়াতের অধ্যায়েই। তাঁর বর্ণনা: আবু হুরাইরা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন: “আল্লাহ বলেন, আমি আমার নেক বান্দাদের জন্য এমন জিনিস প্রস্তুত করে রেখেছি, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, আর কোনো মানুষের মনে যার কল্পনাও আসেনি।” আবু হুরাইরা বলেন: চাইলে তোমরা পড়ো: ‘কোনো প্রাণ জানে না তাদের জন্য চোখ জুড়ানো কী লুকিয়ে রাখা হয়েছে।’ (সহীহ বুখারী ৪৭৭৯)"
          },
          {
            "en": "Two details in al-Bukhari's chapter matter. In this route the joining of the hadith to the verse is Abu Hurayrah's own: recite if you wish. In the next report, 4780, the verse is recited in full straight after the Prophet's words, and the wording adds that it is stored up, leaving aside what you have been told of. Ibn Kathir records that Muslim and at-Tirmidhi also narrated the hadith through Sufyan, and that at-Tirmidhi graded it hasan sahih.",
            "bn": "বুখারীর অধ্যায়ে দুটি খুঁটিনাটি লক্ষ করার মতো। এই সূত্রে হাদিসটিকে আয়াতের সঙ্গে জুড়েছেন আবু হুরাইরা নিজে: চাইলে পড়ো। পরের বর্ণনায়, ৪৭৮০ নম্বরে, নবী ﷺ-এর কথার পরপরই পুরো আয়াতটি পড়া হয়। সেখানে আরও আছে, এসব জমা করে রাখা, আর তোমাদের যা জানানো হয়েছে তা তো এর বাইরে। ইবন কাসীর জানান, মুসলিম ও তিরমিযীও সুফইয়ানের সূত্রে হাদিসটি বর্ণনা করেছেন, আর তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "A third report ties the hidden reward to the night verse in the Prophet's own recitation. Sahl ibn Sa'd as-Sa'idi said he was present at a gathering in which the Messenger ﷺ described Paradise, and at the end of his account said that in it is what no eye has seen, no ear has heard, and has never occurred to a human heart. Then he recited 32:16 and 32:17 together. Muslim records it (Sahih Muslim 2825), Ibn Kathir carries it from Ahmad and Muslim, and al-Qurtubi cites it as in the Sahih.",
            "bn": "তৃতীয় একটি বর্ণনা নবী ﷺ-এর নিজের তিলাওয়াতের মধ্য দিয়েই লুকানো প্রতিদানকে রাতের আয়াতের সঙ্গে বেঁধে দেয়। সাহল ইবন সা'দ সাঈদী (রাঃ) বলেন, তিনি এক মজলিসে উপস্থিত ছিলেন, যেখানে রাসূলুল্লাহ ﷺ জান্নাতের বর্ণনা দিলেন। কথার শেষে বললেন, সেখানে আছে এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে যার ভাবনাও আসেনি। তারপর তিনি ৩২:১৬ ও ৩২:১৭ একসঙ্গে পাঠ করলেন। মুসলিম এটি বর্ণনা করেছেন (সহীহ মুসলিম ২৮২৫)। ইবন কাসীর এটি আনেন আহমাদ ও মুসলিম থেকে, আর কুরতুবী একে সহীহ গ্রন্থের বর্ণনা হিসেবে উল্লেখ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "They Hid, So He Hid",
          "bn": "তারা লুকাল, তিনিও লুকালেন"
        },
        "p": [
          {
            "en": "Why concealment, of all things? Ibn Kathir answers from the verse's own pairing: because they hid their deeds, Allah hid the reward for them, a fitting requital, for requital is of the same kind as the deed. He supports it with al-Hasan al-Basri, through Ibn Abi Hatim: a people hid their deed, so Allah hid for them what no eye has seen and has never crossed a human heart. Al-Qurtubi quotes al-Hasan in nearly the same words, and al-Baghawi gives the thought without a name: they hid their deeds, so Allah hid their reward.",
            "bn": "এত কিছু থাকতে গোপন রাখা কেন? ইবন কাসীর এর জবাব দেন আয়াতের নিজের জোড় থেকেই। তারা তাদের আমল লুকিয়েছিল, তাই আল্লাহ তাদের জন্য প্রতিদান লুকিয়ে রেখেছেন। এটি মানানসই প্রতিদান, কারণ প্রতিদান হয় আমলের জাত অনুযায়ী। এর সমর্থনে তিনি ইবন আবী হাতিমের সূত্রে হাসান বসরীর কথা আনেন: একদল মানুষ তাদের আমল লুকিয়েছিল, তাই আল্লাহ তাদের জন্য লুকিয়ে রেখেছেন এমন কিছু, যা কোনো চোখ দেখেনি, কোনো মানুষের মনে যার ভাবনা আসেনি। কুরতুবী হাসানের কথা প্রায় একই ভাষায় আনেন। বাগাভী কারও নাম ছাড়াই ভাবটা বলেন: তারা আমল লুকিয়েছিল, তাই আল্লাহ তাদের সওয়াব লুকিয়েছেন।"
          },
          {
            "en": "As-Sa'di draws the line straight back to the night. As they prayed at night, supplicated and hid the deed, he says, Allah requited them with the kind of their deed and hid their reward, and that is why the verse closes jaza'an bima kanu ya'malun, a recompense for what they used to do. At-Tabari glosses those closing words more plainly, as a reward for the deeds they used to do in the world. In as-Sa'di's reading, though, the closing words are the hinge that joins the two halves of the passage.",
            "bn": "সা'দী সুতোটা সরাসরি টেনে নিয়ে যান রাতের দিকে। তাঁর কথায়, তারা যেমন রাতে নামায পড়েছে, দোয়া করেছে আর আমল গোপন রেখেছে, আল্লাহও তেমনি তাদের আমলের জাত অনুযায়ী প্রতিদান দিয়েছেন, তাদের সওয়াব লুকিয়ে রেখেছেন। আর এ কারণেই, তিনি বলেন, আয়াতটি শেষ হয়েছে 'জাযাআন বিমা কানূ ইয়া'মালূন' দিয়ে: তারা যা করত তার প্রতিদান হিসেবে। তাবারী এই শেষ কথাগুলোর ব্যাখ্যা দেন আরও সাদামাটাভাবে: দুনিয়াতে তারা যেসব আমল করত, তার সওয়াব। তবে সা'দীর পাঠে এই শেষ কথাগুলোই সেই কবজা, যা অংশটির দুই অর্ধেককে জুড়ে রাখে।"
          },
          {
            "en": "At-Tabari, through several chains, carries a statement of Abdullah ibn Mas'ud that joins the two verses from another side. Written in the Torah, he said, is that Allah has prepared for those whose sides forsake their beds what no eye has seen, no ear has heard and has never crossed a human heart; and in the Qur'an, he added, it is: no soul knows what has been hidden for them of coolness of eyes. These are Ibn Mas'ud's own words, not a report from the Prophet ﷺ, and al-Qurtubi gives them as his saying.",
            "bn": "তাবারী কয়েকটি সূত্রে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর একটি উক্তি আনেন, যা দুই আয়াতকে আরেক দিক থেকে জুড়ে দেয়। তিনি বলেন, তাওরাতে লেখা আছে: যাদের পার্শ্বদেশ বিছানা থেকে আলাদা থাকে, আল্লাহ তাদের জন্য প্রস্তুত রেখেছেন এমন কিছু, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে যার ভাবনা আসেনি। আর কুরআনে, তিনি যোগ করেন, তা হলো: কোনো প্রাণ জানে না তাদের জন্য চোখ জুড়ানো কী লুকিয়ে রাখা হয়েছে। এগুলো ইবন মাসউদের নিজের কথা, নবী ﷺ থেকে বর্ণিত হাদিস নয়। কুরতুবীও এটিকে তাঁর উক্তি হিসেবেই আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Planted by His Hand, Sealed",
          "bn": "নিজ হাতে রোপণ, তারপর মোহর"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a judgement of his own: this honour, he says, belongs to the highest of the people of Paradise in rank, and he rests it on a hadith in Sahih Muslim from al-Mughirah ibn Shu'bah. In summary: Musa (AS) asked his Lord about the lowest in rank in Paradise, and was told of a man who comes after its people have entered and is given a worldly king's dominion and ten times as much. Then he asked about the highest, and was told that their honour was planted by Allah's own hand and sealed, beyond every eye, ear and heart.",
            "bn": "কুরতুবী এখানে নিজের একটি মত যোগ করেন। তাঁর মতে এই সম্মান জান্নাতবাসীদের মধ্যে যারা সবচেয়ে উঁচু মর্যাদার, তাদের জন্য। এর ভিত্তি হিসেবে তিনি সহীহ মুসলিমে মুগীরা ইবন শু'বা (রাঃ) থেকে বর্ণিত একটি হাদিস আনেন। সংক্ষেপে: মূসা (আঃ) তাঁর রবের কাছে জানতে চাইলেন, জান্নাতে সবচেয়ে নিচের মর্যাদার কে। জবাব এল, এমন এক ব্যক্তি, যে জান্নাতবাসীরা ঢুকে যাওয়ার পর আসবে, আর তাকে দেওয়া হবে দুনিয়ার এক রাজার রাজত্ব, তার সঙ্গে আরও ১০ গুণ। তারপর তিনি জানতে চাইলেন সবচেয়ে উঁচু মর্যাদার কথা। জবাব এল, তাদের সম্মান আল্লাহ নিজ হাতে রোপণ করে মোহর করে দিয়েছেন, কোনো চোখ, কান বা হৃদয়ের নাগালের বাইরে।"
          },
          {
            "en": "The report closes by naming this verse as its confirmation in the Book of Allah. Ibn Kathir records that at-Tirmidhi graded it hasan sahih, and noted that some narrated it from al-Mughirah without raising it to the Prophet ﷺ, the raised form being sounder; at-Tabari carries both forms. Al-Qurtubi also cites Ibn Sirin, who said the hidden thing is the looking upon Allah. At-Tabari and as-Sa'di, for their part, take them to be those described in the verses before. Each states his own reading, and they stand here side by side.",
            "bn": "বর্ণনাটি শেষ হয় এই আয়াতকে আল্লাহর কিতাবে এর সমর্থন হিসেবে উল্লেখ করে। ইবন কাসীর জানান, তিরমিযী একে হাসান সহীহ বলেছেন। তিরমিযী এ কথাও বলেছেন যে কেউ কেউ এটি মুগীরা থেকে নবী ﷺ পর্যন্ত না পৌঁছিয়ে বর্ণনা করেছেন, তবে নবী ﷺ পর্যন্ত পৌঁছানো রূপটিই বেশি সহীহ। তাবারী দুই রূপই এনেছেন। কুরতুবী ইবন সীরীনের মতও উল্লেখ করেন: লুকানো জিনিসটি হলো আল্লাহর দর্শন। অন্যদিকে তাবারী ও সা'দী 'তাদের' বলতে বোঝেন আগের আয়াতগুলোতে যাদের বর্ণনা এসেছে, তাদের। প্রত্যেকে নিজের পাঠ বলেছেন, আর এখানে সেগুলো পাশাপাশিই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "They Are Not Equal",
          "bn": "তারা সমান নয়"
        },
        "p": [
          {
            "en": "The passage then states the comparison outright. 32:18 asks: is one who was a believer like one who was defiantly disobedient? They are not equal. 32:19 gives those who believed and did righteous deeds the Gardens of Refuge as a lodging for what they used to do, the same closing words as our verse, and 32:20 gives the disobedient the Fire. These verses describe what they describe and license nothing against any living person or community; no one is handed the right to name another the fasiq of 32:18.",
            "bn": "এরপর অংশটি তুলনাটা সরাসরি বলে দেয়। ৩২:১৮ প্রশ্ন করে: যে একজন মুমিন ছিল, সে কি তার মতো, যে ফাসিক ছিল? তারা সমান নয়। ৩২:১৯ বলে, যারা ঈমান এনেছে ও নেক আমল করেছে, তাদের জন্য জান্নাতুল মাওয়া, তারা যা করত তার আপ্যায়ন হিসেবে। শেষের কথাগুলো আমাদের আয়াতের মতোই। আর ৩২:২০ বলে, ফাসিকদের ঠিকানা জাহান্নাম। এই আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না। ৩২:১৮-এর ফাসিক বলে অন্য কাউকে চিহ্নিত করার অধিকার কারও হাতে তুলে দেওয়া হয়নি।"
          },
          {
            "en": "Set beside our verse, they make a narrower point. The inequality is announced while the believers' reward is still hidden, so it is not settled by comparing what can be seen. What can be seen is only the deed, and in the reading of Ibn Kathir and as-Sa'di, the deed rewarded here was itself kept out of view. The reward stays with Allah, sealed; the servant is left with the other half, a deed that needs no audience.",
            "bn": "আমাদের আয়াতের পাশে রাখলে এগুলো আরও সূক্ষ্ম একটা কথা বলে। দুই দল সমান নয়, এ ঘোষণা আসে মুমিনদের প্রতিদান তখনো লুকানো অবস্থায়। ফলে চোখে দেখা জিনিস মিলিয়ে এই মীমাংসা হয়নি। চোখে দেখা যায় শুধু আমল। আর ইবন কাসীর ও সা'দীর ব্যাখ্যায়, এখানে যে আমলের প্রতিদান, সেটাও ছিল মানুষের চোখের আড়ালে। প্রতিদান রইল আল্লাহর কাছে, মোহর করা। বান্দার হাতে রইল বাকি অর্ধেক: এমন আমল, যার কোনো দর্শক লাগে না।"
          }
        ]
      }
    ]
  },
  "32:18": {
    "sections": [
      {
        "h": {
          "en": "An Easy Question, Still Answered",
          "bn": "সহজ প্রশ্ন, তবু জবাব এল"
        },
        "p": [
          {
            "en": "A-fa-man kana mu'minan ka-man kana fasiqan, la yastawun: is someone who was a believer like someone who was defiantly disobedient? They are not equal. Six of the eight Arabic words ask, and the last two settle it. The question comes straight after 32:17 has said that no soul knows what is hidden for the worshippers of 32:16. The two verses that follow show where each side ends, and the reflection on 32:19 follows them there. This reflection stays with the comparison itself.",
            "bn": "আফামান কানা মু'মিনান কামান কানা ফাসিকান, লা ইয়াসতাউন: যে মুমিন ছিল, সে কি তার মতো, যে ছিল ফাসিক, অর্থাৎ অবাধ্য? তারা সমান নয়। আরবি ৮টি শব্দের ৬টিতে প্রশ্ন, শেষ ২টিতে মীমাংসা। এর ঠিক আগে ৩২:১৭ আয়াত বলেছে, ৩২:১৬ আয়াতের ইবাদতকারীদের জন্য কী লুকিয়ে রাখা আছে তা কেউ জানে না। পরের দুটি আয়াত দেখায় কোন পক্ষ কোথায় গিয়ে পৌঁছায়, আর ৩২:১৯ আয়াতের আলোচনা সেদিকেই এগিয়েছে। এ লেখা থাকছে শুধু তুলনাটুকু নিয়ে।"
          },
          {
            "en": "Why ask something so plain? As-Sa'di says Allah is alerting minds to what is already settled in them: two things that differ and stand far apart are not equal, and His wisdom requires that they not be. At-Tabari voices the reply as kalla, no, they are not equal before Allah. In 38:28 a close question is left for the listener to answer. Here the answer is spoken, so nobody who hears the verse is left to guess at it.",
            "bn": "এত সোজা কথা জিজ্ঞেস করা কেন? সা'দী বলেন, মানুষের বুদ্ধিতে যা আগে থেকেই গাঁথা আছে, আল্লাহ সেটাই জাগিয়ে দিচ্ছেন। যে দুটি জিনিস আলাদা আর পরস্পর থেকে অনেক দূরে, তারা সমান হয় না, আর সমান না হওয়াটাই তাঁর হিকমতের দাবি। তাবারী জবাবটা শোনান 'কাল্লা' বলে: কখনো না, আল্লাহর কাছে তারা সমান নয়। ৩৮:২৮ আয়াতে প্রায় এমনই এক প্রশ্নের উত্তর শ্রোতার উপর ছেড়ে দেওয়া হয়েছে। এখানে উত্তরটা মুখেই বলে দেওয়া, কাউকে আন্দাজ করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Promise, Warning, Command, Prohibition",
          "bn": "ওয়াদা, হুঁশিয়ারি, আদেশ, নিষেধ"
        },
        "p": [
          {
            "en": "At-Tabari measures the two people against the same four things. On one side he puts the disbeliever who denies Allah's promise and His warning and goes against His command and His prohibition. On the other is the believer in Allah, who affirms that promise and that warning and obeys Him in what He commands and what He forbids. In this telling both have been promised, warned, commanded and forbidden. What separates them is what each one did with it.",
            "bn": "তাবারী দুজনকে মাপেন একই চারটি জিনিস দিয়ে। এক পাশে সেই কাফির, যে আল্লাহর ওয়াদা আর হুঁশিয়ারিকে মিথ্যা বলে, তাঁর আদেশ আর নিষেধের উল্টো পথে চলে। অন্য পাশে আল্লাহতে বিশ্বাসী মুমিন। সে ওই ওয়াদা আর হুঁশিয়ারিকে সত্য বলে মানে, আদেশেও তাঁর কথা শোনে, নিষেধেও শোনে। এই বর্ণনায় ওয়াদা, হুঁশিয়ারি, আদেশ, নিষেধ দুজনের সামনেই এসেছে। তফাত হয়েছে এগুলো পেয়ে কে কী করল, সেখানে।"
          },
          {
            "en": "The others draw the believer in similar lines. Ibn Kathir: he believed in Allah's signs and followed His messengers. The Muyassar: he obeyed Allah and His Messenger and affirmed His promise and His warning. Each pairs something held true with something done. As-Sa'di adds what is left undone. Among the effects of this man's faith he counts giving up the things that anger Allah, things whose presence, he says, does harm to faith. Obedience here includes the word or the deal a person walked away from.",
            "bn": "অন্যরাও মুমিনের ছবি আঁকেন কাছাকাছি রেখায়। ইবন কাসীর: সে আল্লাহর নিদর্শনে ঈমান এনেছে আর তাঁর রাসূলদের অনুসরণ করেছে। মুয়াসসার: সে আল্লাহ ও তাঁর রাসূলের অনুগত, তাঁর ওয়াদা আর হুঁশিয়ারিকে সত্য বলে মানে। প্রত্যেকেই মনে মানার সঙ্গে কাজে করাকে জুড়েছেন। সা'দী যোগ করেন ছেড়ে দেওয়ার কথা। যা আল্লাহকে অসন্তুষ্ট করে তা ছেড়ে দেওয়াকে তিনি এই মানুষটির ঈমানের ফল হিসেবে ধরেন, কারণ তাঁর কথায় ওসব থাকলে ঈমানের ক্ষতি হয়। যে কথাটা বলতে গিয়ে কেউ থেমে গেল, যে লেনদেন থেকে সরে এল, সেটাও তাই আনুগত্য।"
          }
        ]
      },
      {
        "h": {
          "en": "How Far Does Fasiq Reach?",
          "bn": "ফাসিক শব্দের সীমা কতদূর?"
        },
        "p": [
          {
            "en": "Ibn Kathir explains fasiq here as someone who has gone out of obedience to his Lord and denies the messengers sent to him. The idea of going out belongs to the root, and the reflection on 2:26 tells its story. The word can cover more than a single degree: 49:7 names disbelief, fusuq and disobedience in a row, and the commentators there differ over what the middle word means. So it is fair to ask which fasiq is meant in this verse.",
            "bn": "ইবন কাসীর এখানে ফাসিকের অর্থ করেন: যে তার রবের আনুগত্য থেকে বেরিয়ে গেছে, আর তার কাছে পাঠানো রাসূলদের মিথ্যা বলে। বেরিয়ে যাওয়ার অর্থটা শব্দের মূলেই আছে, সে কথা ২:২৬ আয়াতের আলোচনায় এসেছে। শব্দটির ভেতরে একাধিক স্তর থাকতে পারে। ৪৯:৭ আয়াত কুফর, ফুসূক আর অবাধ্যতার নাম পরপর নিয়েছে, আর মাঝেরটির অর্থ নিয়ে সেখানে মুফাসসিরদের মতভেদ আছে। তাই প্রশ্ন ওঠা স্বাভাবিক, এ আয়াতে কোন ফাসিকের কথা?"
          },
          {
            "en": "Several answer: a person whose defiance is disbelief. Al-Qurtubi argues from the passage itself. Their fisq was by kufr, he says, because the denial mentioned at its end, in 32:20, requires that. At-Tabari's word is the disbeliever, and on 32:20 he explains those who did fisq as people who disbelieved in Allah and parted from obedience to Him, adding Qatada's gloss that they associated partners with Him. The Muyassar describes someone who disbelieved in Allah and His messengers and denied the Last Day.",
            "bn": "কয়েকজনের উত্তর: যার অবাধ্যতা আসলে কুফর। কুরতুবী যুক্তি নেন আয়াতগুলোর ভেতর থেকেই। তাঁর মতে তাদের ফিসক ছিল কুফরের কারণে, কেননা শেষে ৩২:২০ আয়াতে যে মিথ্যা বলার কথা আছে, তা এটাই দাবি করে। তাবারী সরাসরি কাফির শব্দটিই ব্যবহার করেন। ৩২:২০ আয়াতে এসে তিনি বলেন, ফিসক করেছে তারা, যারা আল্লাহকে অস্বীকার করেছে আর তাঁর আনুগত্য থেকে আলাদা হয়ে গেছে। সঙ্গে আনেন কাতাদার ব্যাখ্যা: তারা শিরক করেছে। মুয়াসসারের বর্ণনায় সে আল্লাহ ও তাঁর রাসূলদের অস্বীকার করেছে, শেষ দিনকে মিথ্যা বলেছে।"
          },
          {
            "en": "As-Sa'di does not use the word disbeliever here. He describes a heart emptied of faith, with limbs that hurry into every sin, and says that by his fisq the man went out of obedience to Allah. In their glosses of the word, none of these commentators describes a believer who slipped and is sorry. That is worth knowing for anyone who hears this verse on a bad day and fears it has shut a door. Three verses later even the nearer punishment comes with a hope attached: perhaps they will return (32:21).",
            "bn": "সা'দী এখানে কাফির শব্দটি বলেন না। তিনি বলেন এমন এক অন্তরের কথা, যা ঈমানশূন্য, আর এমন হাত-পায়ের কথা, যা সব রকম গুনাহের দিকে ছোটে। নিজের ফিসকের কারণেই সে আল্লাহর আনুগত্য থেকে বেরিয়ে গেছে। শব্দটির ব্যাখ্যায় এঁদের কেউই এমন মুমিনের বর্ণনা দেন না, যে পা পিছলে পড়েছে আর তাতে অনুতপ্ত। মন খারাপের দিনে এ আয়াত শুনে যার ভয় হয় যে দরজা বুঝি বন্ধ হয়ে গেল, কথাটা তার জানা থাকা ভালো। তিনটি আয়াত পরে কাছের শাস্তির কথাটিও আসে একটা আশা নিয়ে: হয়তো তারা ফিরে আসবে (৩২:২১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Singulars and a Plural",
          "bn": "দুটি একবচন, একটি বহুবচন"
        },
        "p": [
          {
            "en": "The verse speaks of one believer and one fasiq, then says they are not equal with a plural verb. The reflection on 32:19 gives the reason at-Tabari and al-Baghawi share: all believers and all the defiant are meant, not two individuals. At-Tabari also appeals to how Arabs talk. When two are mentioned and no particular two are being aimed at, he says, the Arabs treat them the way they treat a plural. On this explanation the grammar itself keeps the verse from closing around two names.",
            "bn": "আয়াত বলছে একজন মুমিন আর একজন ফাসিকের কথা, অথচ 'তারা সমান নয়' বলার ক্রিয়াটি বহুবচন। তাবারী ও বাগাভী যে কারণে একমত, ৩২:১৯ আয়াতের আলোচনায় তা আছে: উদ্দেশ্য দুজন ব্যক্তি নয়, সব মুমিন আর সব ফাসিক। তাবারী আরবদের কথা বলার রীতিও টেনে আনেন। তিনি বলেন, দুজনের কথা এলে যদি নির্দিষ্ট কোনো দুজন লক্ষ্য না হয়, আরবরা তাদের সঙ্গে বহুবচনের মতোই আচরণ করে। এই ব্যাখ্যায় আয়াতের ভাষাই অর্থকে দুটি নামের মধ্যে আটকে যেতে দেয় না।"
          },
          {
            "en": "Al-Qurtubi collects two accounts from the grammarians. Az-Zajjaj and others say the word man (whoever) suits one person and many; an-Nahhas says its wording stands for a group, which is why the verb is plural, and calls this the view of many grammarians. Others say the plural is for two, because one joined to another is already a plural, and az-Zajjaj said this as well. Al-Qurtubi thinks the report about two men points to the second account.",
            "bn": "কুরতুবী ব্যাকরণবিদদের কাছ থেকে দুটি ব্যাখ্যা জড়ো করেন। যাজ্জাজ ও অন্যরা বলেন, 'মান' অর্থাৎ 'যে' শব্দটি একজনের বেলায়ও চলে, অনেকের বেলায়ও। নাহহাস বলেন, শব্দটি একটি দলের অর্থ দেয়, ক্রিয়া বহুবচন সেজন্যই, আর অনেক ব্যাকরণবিদের মত এটাই। অন্যরা বলেন, বহুবচনটি দুজনের জন্যই, কারণ একের সঙ্গে আরেকজন যোগ হলেই তো বহু হয়ে গেল। যাজ্জাজ এ কথাও বলেছেন। দুজন মানুষকে নিয়ে যে বর্ণনা আছে, কুরতুবীর মতে তা দ্বিতীয় ব্যাখ্যার দিকেই ইঙ্গিত করে।"
          },
          {
            "en": "As his example of two people followed by plural verbs he quotes an unnamed poet: \"Is death not equal between the two of them, once they have died and come to be in the graves?\" (our translation). He cites it for its grammar. Its subject, though, is the very thing that makes this verse hard to feel. At a graveside two lives do look level. The poet tells us what the eye sees there, and the verse speaks of what Allah knows.",
            "bn": "দুজনের পরে বহুবচন ক্রিয়ার উদাহরণ দিতে তিনি এক কবির পঙক্তি আনেন, কবির নাম বলেন না: \"মৃত্যু কি তাদের দুজনের মাঝে সমান নয়, যখন তারা মারা গেছে আর কবরে গিয়ে পৌঁছেছে?\" (আমাদের অনুবাদ)। তিনি পঙক্তিটি এনেছেন ব্যাকরণের খাতিরে। কিন্তু এর বিষয়টাই এমন, যার কারণে এ আয়াত মন দিয়ে টের পাওয়া কঠিন হয়। কবরের পাশে দাঁড়ালে দুটি জীবনকে সত্যিই সমান মনে হয়। কবি বলছেন চোখ সেখানে যা দেখে তার কথা, আর আয়াত বলছে আল্লাহ যা জানেন তার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Report Reached Us",
          "bn": "বর্ণনাটি যে পথে এসেছে"
        },
        "p": [
          {
            "en": "Some commentators tie the verse to a quarrel between 'Ali ibn Abi Talib (RA) and another man. The reflection on 32:19 tells it, so only its route is described here. At-Tabari begins with 'it has been mentioned', and his chain runs through Ibn Ishaq from some of his companions, who are not named, from 'Ata' ibn Yasar. Al-Wahidi brings it by another chain, through Sa'id ibn Jubayr from Ibn 'Abbas (RA). Al-Baghawi tells it with no chain. No commentary read here grades it.",
            "bn": "কয়েকজন মুফাসসির আয়াতটিকে আলী ইবন আবী তালিব (রাঃ) ও আরেকজনের এক কথা কাটাকাটির সঙ্গে জোড়েন। ঘটনাটি আছে ৩২:১৯ আয়াতের আলোচনায়, এখানে শুধু বর্ণনার পথটা দেখা যাক। তাবারী শুরু করেন 'উল্লেখ করা হয়েছে' বলে। তাঁর সনদ গেছে ইবন ইসহাক হয়ে তাঁর কয়েকজন সঙ্গীর মাধ্যমে আতা ইবন ইয়াসার পর্যন্ত, আর ওই সঙ্গীদের নাম বলা নেই। ওয়াহিদী আনেন আরেক সনদে, সাঈদ ইবন জুবাইর হয়ে ইবন আব্বাস (রাঃ) থেকে। বাগাভী বলেন সনদ ছাড়াই। এখানে পড়া কোনো তাফসীরই বর্ণনাটির মান বলেনি।"
          },
          {
            "en": "Nor do they agree on the second man. At-Tabari, al-Wahidi and al-Baghawi name al-Walid ibn 'Uqbah (RA), and al-Qurtubi gives that name first, from Ibn 'Abbas (RA) and 'Ata' ibn Yasar. Ibn Kathir names 'Uqbah ibn Abi Mu'ayt, citing the same 'Ata', as-Suddi and others, and al-Qurtubi records that view from az-Zajjaj and an-Nahhas. As-Sa'di and the Muyassar mention no occasion. Al-Qurtubi notes an objection to the first account: it puts the word fasiq on al-Walid. He was a Companion, and no verdict on him is offered here. The reflection on 49:6 sets out what was said about that word and his name.",
            "bn": "দ্বিতীয় মানুষটি কে, তা নিয়েও তাঁরা একমত নন। তাবারী, ওয়াহিদী ও বাগাভী নাম নেন ওয়ালীদ ইবন উকবা (রাঃ)-এর। কুরতুবীও ইবন আব্বাস (রাঃ) ও আতা ইবন ইয়াসারের বরাতে প্রথমে এ নামটিই আনেন। ইবন কাসীর বলেন উকবা ইবন আবী মুয়াইতের কথা, সেই আতা, সুদ্দী ও অন্যদের বরাতে। কুরতুবী যাজ্জাজ ও নাহহাস থেকে এ মতও লিখেছেন। সা'দী আর মুয়াসসার কোনো প্রেক্ষাপটের কথা তোলেন না। কুরতুবী প্রথম বর্ণনাটির উপর একটি আপত্তির কথা জানান: তাতে ফাসিক শব্দটি ওয়ালীদের উপর এসে পড়ে। তিনি একজন সাহাবী, তাঁর ব্যাপারে এখানে কোনো রায় দেওয়া হচ্ছে না। ওই শব্দ আর তাঁর নাম নিয়ে কে কী বলেছেন, তা ৪৯:৬ আয়াতের আলোচনায় আছে।"
          },
          {
            "en": "One thing can be noticed without judging anybody. The claims made in that exchange, as the reflection on 32:19 gives them, are about speech and strength in battle. The verse that is said to have followed takes up neither. It asks about faith and about leaving obedience, and about nothing else. Whichever account is right, the listener can carry that away: the things people usually compare when they want to win an argument are not in the question Allah asks.",
            "bn": "কাউকে বিচার না করেও একটা জিনিস চোখে পড়ে। ৩২:১৯ আয়াতের আলোচনায় ওই কথা কাটাকাটির যে দাবিগুলো আছে, সেগুলো কথার জোর আর যুদ্ধের শক্তি নিয়ে। এর পরে যে আয়াত নাযিল হয়েছে বলা হয়, তা এ দুটির কোনোটিই তোলে না। আয়াতের প্রশ্ন শুধু ঈমান নিয়ে, আর আনুগত্য ছেড়ে বেরিয়ে যাওয়া নিয়ে। যে বর্ণনাই ঠিক হোক, শ্রোতা এটুকু সঙ্গে নিয়ে যেতে পারেন: তর্কে জিততে মানুষ সাধারণত যা যা মেলায়, আল্লাহর প্রশ্নে সেগুলোর নামগন্ধও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Here, at Death, and Hereafter",
          "bn": "দুনিয়ায়, মৃত্যুতে, আখিরাতে"
        },
        "p": [
          {
            "en": "Not equal in what, and when? At-Tabari looks ahead: those who disbelieve and those who believe are not level before Allah in what He will do with them on the Day of Resurrection. Ibn Kathir says the same, before Allah on that Day, and calls it His justice. Qatada, whom at-Tabari quotes through his chain, speaks of more than that Day: \"No, by Allah, they were not equal in this world, nor at death, nor in the Hereafter\" (our translation).",
            "bn": "কীসে সমান নয়, আর কখন? তাবারী তাকান সামনের দিকে: যারা কুফর করে আর যারা ঈমান আনে, কিয়ামতের দিন আল্লাহ তাদের সঙ্গে যা করবেন তাতে তারা তাঁর কাছে এক কাতারে থাকবে না। ইবন কাসীরও তা-ই বলেন: সেদিন আল্লাহর কাছে। আর একে তিনি বলেন আল্লাহর ইনসাফ। তাবারী নিজের সনদে কাতাদার যে কথা আনেন, তাতে শুধু সেই দিনের কথা নয়: \"না, আল্লাহর কসম, তারা দুনিয়াতে সমান ছিল না, মৃত্যুর সময়েও না, আখিরাতেও না\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "One phrase keeps coming back in these comments: before Allah. At-Tabari has it, Ibn Kathir has it, and so does the Muyassar. As-Sa'di says the two are unequal by reason and by revelation, and that their reward in the Hereafter is unequal too. The difference they describe is one that Allah knows and Allah repays. Nothing written here should be taken to mean that one person's life, safety or rights are worth less than another's. Fairness is owed to both, as the next section says.",
            "bn": "এসব ব্যাখ্যায় একটি কথা বারবার ফিরে আসে: আল্লাহর কাছে। তাবারী কথাটা বলেছেন, ইবন কাসীর বলেছেন, মুয়াসসারেও আছে। সা'দী বলেন, বুদ্ধির বিচারেও দুজন সমান নয়, শরীয়তের বিচারেও নয়, আখিরাতে তাদের প্রতিদানও সমান নয়। তাঁরা যে তফাতের কথা বলছেন, তা আল্লাহ জানেন, তার প্রতিদানও আল্লাহই দেন। এ লেখার কোনো কথা থেকে যেন কেউ না ভাবেন যে একজনের জীবন, নিরাপত্তা বা অধিকারের দাম আরেকজনের চেয়ে কম। ইনসাফ দুজনেরই পাওনা, পরের অংশে সে কথাই আসছে।"
          },
          {
            "en": "Ibn Kathir sets three other verses beside ours: 45:21, 38:28 and 59:20. The first two have their own reflections. The third reads: not equal are the companions of the Fire and the companions of the Garden; the companions of the Garden are those who succeed. Al-Qurtubi explains unequal there as in merit and in rank, and sends his reader back to what he wrote on our verse, among others. At-Tabari explains success: they reached what they sought and were saved from what they feared.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও তিনটি আয়াত রাখেন: ৪৫:২১, ৩৮:২৮ আর ৫৯:২০। প্রথম দুটির আলাদা আলোচনা আছে। তৃতীয়টির অর্থ: জাহান্নামের অধিবাসী আর জান্নাতের অধিবাসী সমান নয়, জান্নাতের অধিবাসীরাই সফল। সেখানে সমান নয় কথাটার ব্যাখ্যায় কুরতুবী বলেন, ফযীলতে আর মর্যাদায়। বাকিটার জন্য তিনি পাঠককে ফেরত পাঠান আমাদের আয়াতসহ কয়েকটি আয়াতে তাঁর আগের লেখার কাছে। সফল হওয়ার মানে তাবারী বলেন এভাবে: তারা যা চেয়েছিল তা পেয়েছে, আর যা ভয় করত তা থেকে বেঁচে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name That Can Come Back",
          "bn": "যে অভিযোগ নিজের দিকেই ফেরে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a saying of the Prophet ﷺ to this verse. A general narration, which is not about the verse or the quarrel above, does concern its word. In Sahih al-Bukhari (6045), Abu Dharr (RA) heard the Prophet ﷺ say: \"No man accuses another man of fusuq, nor accuses him of kufr, but it comes back upon him, if his companion is not like that\" (our translation). The accusation does not disappear when it is false. It returns to the one who made it.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয় না। তবে একটি সাধারণ হাদীস আছে, যা এ আয়াত বা উপরের কথা কাটাকাটি নিয়ে নয়, কিন্তু আয়াতের শব্দটি নিয়ে। সহীহ বুখারীতে (৬০৪৫) আবূ যর (রাঃ) নবী ﷺ-কে বলতে শুনেছেন: \"কোনো ব্যক্তি আরেক ব্যক্তির বিরুদ্ধে ফুসূকের অভিযোগ তুললে, কিংবা তার বিরুদ্ধে কুফরের অভিযোগ তুললে, তা তার নিজের উপরই ফিরে আসে, যদি তার সঙ্গী তেমন না হয়\" (আমাদের অনুবাদ)। অভিযোগ মিথ্যা হলে হাওয়ায় মিলিয়ে যায় না। যে দিয়েছিল, তার কাছেই ফেরত আসে।"
          },
          {
            "en": "So the limit of this verse needs saying plainly. It describes two ways of standing before Allah, and it licenses nothing against any living person or community. It gives no one the right to point across a room and say, that is the fasiq of 32:18. Nor does 'not equal' mean that fairness may be dropped. The Qur'an orders justice even towards people we dislike, in 5:8. How Allah will judge between two people is His to settle; being fair to both of them is ours.",
            "bn": "তাই এ আয়াতের সীমাটা সোজাসুজি বলা দরকার। আয়াতটি আল্লাহর সামনে দাঁড়ানোর দুটি অবস্থার বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি দেয় না। ঘরের ওপাশে কাউকে দেখিয়ে 'ওই যে ৩২:১৮ আয়াতের ফাসিক' বলার অধিকারও কাউকে দেয় না। আবার 'সমান নয়' মানে এ-ও নয় যে ইনসাফ ছেড়ে দেওয়া যাবে। যাদের অপছন্দ করি, তাদের সঙ্গেও ইনসাফের হুকুম কুরআনেই আছে, ৫:৮ আয়াতে। দুজনের মধ্যে আল্লাহ কী ফয়সালা করবেন তা তাঁর ব্যাপার, দুজনের সঙ্গেই ইনসাফ করা আমাদের দায়িত্ব।"
          }
        ]
      },
      {
        "h": {
          "en": "Lived In, or Left to Fall",
          "bn": "আবাদ ঘর, নাকি পোড়ো বাড়ি"
        },
        "p": [
          {
            "en": "As-Sa'di's two portraits, which the reflection on 32:19 sets out, rest on two verbs that would suit a house as well. Faith has made the believer's heart inhabited; the other heart has gone to ruin. The picture can be taken a step further, though the step is ours and not his. A house is seldom ruined in one night. Usually a small leak is left, then a room is shut, and at last nobody lives there. A heart may also be lost by repairs put off.",
            "bn": "৩২:১৯ আয়াতের আলোচনায় সা'দীর আঁকা যে দুটি ছবি আছে, তার ভিত্তি দুটি ক্রিয়া, যা একটা বাড়ির বেলায়ও মানিয়ে যায়। ঈমান মুমিনের অন্তরকে আবাদ করেছে, আর অন্য অন্তরটি হয়ে গেছে বিরান। ছবিটাকে আরেক ধাপ এগিয়ে নেওয়া যায়, তবে সেই ধাপ আমাদের, তাঁর নয়। বাড়ি এক রাতে ভেঙে পড়ে কমই। প্রথমে ছাদের একটা ফুটো পড়ে থাকে, তারপর একটা ঘরে তালা পড়ে, শেষে আর কেউ থাকে না। মেরামত কাল-পরশু করতে করতে অন্তরও এভাবে হাতছাড়া হতে পারে।"
          },
          {
            "en": "In his account the limbs follow the heart, in both people. That gives a reader something to check that is close at hand. Where did my hands, my eyes and my words go today, and how quickly? Then choose one repair before sleeping. Leave one thing because it displeases Allah, and let no one know you left it. Carry out one command you have been postponing. The question of 32:18 is easy to answer with the tongue, and a day lived in obedience answers it better.",
            "bn": "তাঁর বর্ণনায় দুজনের বেলাতেই হাত-পা চলে অন্তরের পিছু পিছু। এতে পাঠক হাতের কাছেই যাচাই করার মতো একটা জিনিস পান। আজ আমার হাত, চোখ আর মুখের কথা কোন দিকে গেছে, আর কত তাড়াতাড়ি? তারপর ঘুমানোর আগে একটা মেরামত বেছে নিন। আল্লাহ অপছন্দ করেন বলে একটা জিনিস ছেড়ে দিন, আর ছেড়েছেন যে তা কাউকে জানাবেন না। যে হুকুমটা পিছিয়ে দিচ্ছিলেন, তার একটা আজ পালন করুন। ৩২:১৮ আয়াতের প্রশ্নের উত্তর মুখে দেওয়া সহজ। তার চেয়ে ভালো উত্তর আনুগত্যে কাটানো একটা দিন।"
          }
        ]
      }
    ]
  },
  "32:19": {
    "sections": [
      {
        "h": {
          "en": "Two Parties, Two Abodes",
          "bn": "দুই দল, দুই ঠিকানা"
        },
        "p": [
          {
            "en": "32:18 asks its question in eight Arabic words: is one who was a believer like one who was defiantly disobedient? They are not equal. Our verse opens the answer with amma, as for, and 32:20 completes it with wa-amma, and as for. The two particles divide one reply into two destinations. Al-Qurtubi names what the passage is doing: Allah informs us of where each of the two parties will settle tomorrow. Ibn Kathir: because the two were set side by side, Allah then spelled out the ruling for each.",
            "bn": "৩২:১৮ আয়াত প্রশ্নটা করে আরবি ৮টি শব্দে: যে মুমিন ছিল, সে কি তার মতো, যে ছিল ফাসিক, অর্থাৎ নাফরমান? তারা সমান নয়। আমাদের আয়াত উত্তর শুরু করে আম্মা দিয়ে, যার মানে 'আর যারা', আর ৩২:২০ আয়াত তা শেষ করে ওয়া আম্মা দিয়ে। এই দুটি শব্দ একটি জবাবকে ভাগ করে দেয় দুই ঠিকানায়। আয়াতগুলো কী করছে, কুরতুবী তা নাম ধরে বলেন: আগামীকাল দুই দল কোথায় গিয়ে থিতু হবে, আল্লাহ সেই খবর দিচ্ছেন। ইবন কাসীরের মতে, দুজনকে পাশাপাশি দাঁড় করানো হয়েছিল বলেই আল্লাহ এরপর প্রত্যেকের হুকুম আলাদা করে খুলে বলেছেন।"
          },
          {
            "en": "At-Tabari explains the denial in 32:18 by what Allah will do with each on the Day of Resurrection: those who disbelieve in Allah and those who believe in Him are not made level in His sight. Ibn Kathir puts the same denial under two names, Allah's justice and His generosity. He will not judge alike the one who believed in His signs and followed His messengers and the one who left the obedience of his Lord. Our verse is where that justice takes the form of a place.",
            "bn": "৩২:১৮ আয়াতের 'সমান নয়' কথাটা তাবারী ব্যাখ্যা করেন কিয়ামতের দিন আল্লাহ প্রত্যেকের সঙ্গে কী আচরণ করবেন তা দিয়ে। যারা আল্লাহকে অস্বীকার করে আর যারা তাঁর উপর ঈমান আনে, তাঁর কাছে তারা এক পাল্লায় ওঠে না। ইবন কাসীর একই কথা রাখেন দুটি নামের নিচে: আল্লাহর ইনসাফ আর তাঁর দয়া। যে তাঁর নিদর্শনে ঈমান এনেছে আর রাসূলদের অনুসরণ করেছে, আর যে রবের আনুগত্য ছেড়ে বেরিয়ে গেছে, তিনি দুজনের বিচার এক রকম করবেন না। সেই ইনসাফ আমাদের আয়াতে এসে একটা জায়গার চেহারা নেয়।"
          },
          {
            "en": "At-Tabari also relays from Qatadah an oath: no, by Allah, they were not equal in this world, nor at death, nor in the Hereafter. As-Sa'di says they are not equal by reason or by revelation, just as night and day are not equal, nor light and darkness, and so their rewards in the Hereafter are not equal either. Qatadah's third stage, the Hereafter, is the one our verse now describes for the believers, and it describes it in a host's vocabulary, not a judge's.",
            "bn": "তাবারী কাতাদা থেকে একটি কসম বর্ণনা করেন: না, আল্লাহর কসম, তারা দুনিয়াতেও সমান ছিল না, মৃত্যুর সময়েও না, আখিরাতেও না। সা'দী বলেন, বুদ্ধির বিচারেও তারা সমান নয়, শরীয়তের বিচারেও নয়। যেমন রাত আর দিন সমান নয়, আলো আর অন্ধকার সমান নয়। তাই আখিরাতে তাদের প্রতিদানও সমান হবে না। কাতাদার তৃতীয় ধাপ, আখিরাত, মুমিনদের জন্য সেটাই আমাদের আয়াত এখন বর্ণনা করে। আর বর্ণনা করে বিচারকের ভাষায় নয়, মেজবানের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words Exchanged at Medina",
          "bn": "মদীনায় এক কথা কাটাকাটি"
        },
        "p": [
          {
            "en": "At-Tabari reports, through Ibn Ishaq from some of his companions from 'Ata' ibn Yasar, that the passage came down at Medina about Ali ibn Abi Talib (RA) and al-Walid ibn 'Uqbah ibn Abi Mu'ayt. Words passed between them, and al-Walid said: my tongue is sharper than yours, my spearpoint keener, and I am better at driving back a battalion. Ali replied: be quiet, for you are a fasiq. In this report Allah then revealed the passage from the question of 32:18 down to 'which you used to deny' in 32:20, our verse included.",
            "bn": "তাবারী ইবন ইসহাকের সূত্রে, তাঁর কয়েকজন সঙ্গী থেকে, আতা ইবন ইয়াসার থেকে বর্ণনা করেন: এ আয়াতগুলো মদীনায় নাযিল হয়েছিল আলী ইবন আবী তালিব (রাঃ) আর ওয়ালীদ ইবন উকবা ইবন আবী মুয়াইতকে কেন্দ্র করে। দুজনের মধ্যে কথা কাটাকাটি হয়। ওয়ালীদ বলে বসেন, আমার জিভ তোমার চেয়ে ধারালো, আমার বর্শার ফলা তোমার চেয়ে তীক্ষ্ণ, আর শত্রুবাহিনী ঠেকাতে আমি তোমার চেয়ে পটু। আলী জবাব দেন, চুপ করো, তুমি তো ফাসিক। এই বর্ণনা অনুযায়ী আল্লাহ তখন নাযিল করেন ৩২:১৮ আয়াতের প্রশ্ন থেকে ৩২:২০ আয়াতের 'যা তোমরা অস্বীকার করতে' পর্যন্ত, আমাদের আয়াতসহ।"
          },
          {
            "en": "Al-Baghawi gives the same two names and the same exchange, adding that al-Walid told Ali he was only a boy. Al-Qurtubi attributes this account to Ibn 'Abbas and 'Ata' ibn Yasar, then records a different pair from az-Zajjaj and an-Nahhas: Ali and 'Uqbah ibn Abi Mu'ayt. Ibn Kathir names 'Uqbah as well, from 'Ata' ibn Yasar, as-Suddi and others. Al-Qurtubi relays Ibn 'Atiyyah's point that this second account would make the verse Meccan, since 'Uqbah was not at Medina and was killed on the road back from Badr. Both accounts stand as recorded.",
            "bn": "বাগাভীও একই দুটি নাম আর একই কথোপকথন আনেন, সঙ্গে যোগ করেন যে ওয়ালীদ আলীকে বলেছিলেন, তুমি তো একটা বাচ্চা ছেলে। কুরতুবী এই বর্ণনাকে ইবন আব্বাস (রাঃ) ও আতা ইবন ইয়াসারের দিকে সম্পৃক্ত করেন। তারপর যাজ্জাজ ও নাহহাস থেকে ভিন্ন এক জোড়ার কথা লেখেন: আলী আর উকবা ইবন আবী মুয়াইত। ইবন কাসীরও উকবার নাম নেন, আতা ইবন ইয়াসার, সুদ্দী ও অন্যদের সূত্রে। কুরতুবী ইবন আতিয়্যার একটি পর্যবেক্ষণ উদ্ধৃত করেন: দ্বিতীয় বর্ণনা মানলে আয়াতটিকে মক্কী বলতে হয়, কারণ উকবা মদীনায় ছিলেন না, আর বদর থেকে ফেরার পথে তিনি নিহত হন। দুটি বর্ণনাই যেভাবে লেখা আছে, সেভাবেই রইল।"
          },
          {
            "en": "At-Tabari and al-Baghawi explain why 32:18 says la yastawun, they are not equal, in the plural, when only two were named: what is meant is not one believer and one defiant man but all believers and all the defiantly disobedient. An occasion tells when a verse came, not whom it is limited to. These verses describe what they describe and license nothing against any living person or community, and the reports are kept to place the verse, not to invite a verdict on the men they name.",
            "bn": "নাম এসেছে মাত্র দুজনের, অথচ ৩২:১৮ আয়াত বলছে লা ইয়াসতাউন, তারা সমান নয়, বহুবচনে। তাবারী ও বাগাভী এর কারণ বলেন: উদ্দেশ্য একজন মুমিন আর একজন ফাসিক নয়, বরং সব মুমিন আর সব ফাসিক। শানে নুযুল জানায় আয়াত কখন এসেছিল, আয়াত কার মধ্যে সীমাবদ্ধ তা নয়। এ আয়াতগুলো যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এগুলো দেয় না। আর বর্ণনাগুলো রাখা হয়েছে আয়াতের প্রেক্ষাপট বোঝাতে, যাদের নাম এসেছে তাদের উপর রায় দেওয়ার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith Given Hands",
          "bn": "ঈমান যখন হাতে-কলমে"
        },
        "p": [
          {
            "en": "Alladhina amanu wa-'amilu as-salihat: those who believed and did righteous deeds. The glosses tie the second verb to the first. Ibn Kathir: their hearts affirmed the signs of Allah and they acted as those signs require, and that action is what the righteous deeds are. At-Tabari: they affirmed Allah and His Messenger, and acted on what Allah and His Messenger commanded them. The Muyassar keeps it to the same pair: they believed in Allah and did what they were commanded.",
            "bn": "আল্লাযীনা আমানূ ওয়া আমিলুস সালিহাত: যারা ঈমান এনেছে আর নেক আমল করেছে। তাফসীরগুলোতে দ্বিতীয় ক্রিয়াটি প্রথমটির সঙ্গেই বাঁধা। ইবন কাসীর বলেন, তাদের অন্তর আল্লাহর নিদর্শনকে সত্য বলে মেনেছে, আর সেই নিদর্শন যা দাবি করে তারা সে অনুযায়ী কাজ করেছে। এই কাজটাই নেক আমল। তাবারীর ভাষায়, তারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে, আর আল্লাহ ও রাসূল যা হুকুম করেছেন তা পালন করেছে। মুয়াসসারও একই জোড়ায় থাকে: আল্লাহর উপর ঈমান এনেছে, আর যা আদেশ করা হয়েছে তা করেছে।"
          },
          {
            "en": "As-Sa'di adds a single phrase that widens the second verb: righteous deeds both obligatory and voluntary, min furud wa-nawafil. On 32:18 he draws the two figures. The believer is one whose heart is built up with faith, whose limbs have yielded to its laws, and whose faith has produced its effects. The fasiq is one whose heart has fallen into ruin, emptied of faith, with no religious restraint left in it, so that his limbs hurry into every sin. In the two portraits faith shows on the body, and so does its loss.",
            "bn": "সা'দী একটি ছোট কথা যোগ করে দ্বিতীয় ক্রিয়াটিকে প্রশস্ত করেন: নেক আমল মানে ফরজও, নফলও, মিন ফুরূদিন ওয়া নাওয়াফিল। ৩২:১৮ আয়াতের ব্যাখ্যায় তিনি দুটি ছবি আঁকেন। মুমিন সেই ব্যক্তি, যার অন্তর ঈমানে আবাদ, যার অঙ্গপ্রত্যঙ্গ ঈমানের বিধানের কাছে নত, আর যার ঈমান নিজের ফল ফলিয়েছে। আর ফাসিক সেই ব্যক্তি, যার অন্তর বিরান, ঈমানশূন্য, দ্বীনের কোনো লাগাম যার ভেতরে আর অবশিষ্ট নেই। ফলে তার অঙ্গপ্রত্যঙ্গ দৌড়ে যায় সব রকম গুনাহের দিকে। দুই ছবিতেই ঈমান ধরা পড়ে শরীরে, আর ঈমান হারানোও।"
          }
        ]
      },
      {
        "h": {
          "en": "Gardens One Comes Home To",
          "bn": "যে বাগানে ফেরা যায়"
        },
        "p": [
          {
            "en": "Fa-lahum jannatu al-ma'wa: for them are the gardens of refuge. At-Tabari, al-Baghawi, al-Qurtubi and the Muyassar all gloss al-ma'wa with the same verb, awa, to take shelter in a place. At-Tabari: the gardens of the dwellings they will live in in the Hereafter and take shelter in. Al-Baghawi: the gardens in which the believers take shelter. A ma'wa, in these glosses, is not a place one passes through; it is where one lives and stays.",
            "bn": "ফালাহুম জান্নাতুল মা'ওয়া: তাদের জন্য রয়েছে আশ্রয়ের বাগানসমূহ। তাবারী, বাগাভী, কুরতুবী ও মুয়াসসার সবাই আল-মা'ওয়ার ব্যাখ্যা দেন একই ক্রিয়া দিয়ে: আওয়া, কোনো জায়গায় আশ্রয় নেওয়া। তাবারী বলেন, এ হলো সেই আবাসের বাগান, যেখানে তারা আখিরাতে বসবাস করবে আর আশ্রয় নেবে। বাগাভী বলেন, যে বাগানে মুমিনরা আশ্রয় নেয়। এই ব্যাখ্যাগুলোতে মা'ওয়া পথে থামার জায়গা নয়। সেখানে মানুষ বসবাস করে, আর থেকে যায়।"
          },
          {
            "en": "Al-Qurtubi notices the grammar. Gardens is plural and refuge is one, so why are the gardens annexed to the refuge? Because, he says, that one place contains gardens: the believers take shelter in the gardens, and the whole of it is their ma'wa. Ibn Kathir fills the place with buildings. They are the gardens in which there are dwellings, houses and lofty upper rooms, al-ghuraf al-'aliya.",
            "bn": "কুরতুবী নজর দেন ব্যাকরণে। বাগান বহুবচন, আশ্রয় একবচন। তাহলে বাগানগুলোকে আশ্রয়ের সঙ্গে জুড়ে দেওয়া হলো কেন? তাঁর জবাব, ঐ একটি জায়গার ভেতরেই অনেক বাগান। মুমিনরা সেই বাগানগুলোতে আশ্রয় নেয়, আর পুরোটাই তাদের মা'ওয়া। ইবন কাসীর জায়গাটা ভরে দেন ঘরবাড়িতে: এ সেই বাগান, যেখানে আছে বাসস্থান, ঘর আর উঁচু উঁচু কামরা, আল-গুরাফুল আলিয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Near the Furthest Lote Tree",
          "bn": "সিদরাতুল মুনতাহার পাশে"
        },
        "p": [
          {
            "en": "The name returns, in the singular, at 53:15: 'indaha jannatu al-ma'wa, near it is the Garden of Refuge, beside the Lote Tree of the Utmost Boundary. At-Tabari, on that verse, calls it the garden of refuge of the martyrs and relays Qatadah: the dwellings of the martyrs. He also relays, through Abu al-'Aliyah, a remark of Ibn 'Abbas (RA) that ties that verse to ours: it is like His saying, fa-lahum jannatu al-ma'wa nuzulan bima kanu ya'malun. In his remark, the one verse is set beside the other as its like.",
            "bn": "নামটি আবার আসে ৫৩:১৫ আয়াতে, একবচনে: ইনদাহা জান্নাতুল মা'ওয়া, তার কাছেই জান্নাতুল মা'ওয়া, অর্থাৎ শেষ সীমার কুলগাছ সিদরাতুল মুনতাহার পাশে। সেই আয়াতের তাফসীরে তাবারী একে বলেন শহীদদের আশ্রয়ের বাগান, আর কাতাদা থেকে আনেন: শহীদদের বাসস্থান। আবুল আলিয়ার সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর একটি কথাও আনেন, যা ঐ আয়াতকে আমাদের আয়াতের সঙ্গে বেঁধে দেয়। তিনি বলেন, এটা তাঁর এই বাণীর মতো: ফালাহুম জান্নাতুল মা'ওয়া নুযুলান বিমা কানূ ইয়া'মালূন। তাঁর এই কথায় এক আয়াতকে অন্য আয়াতের পাশে রাখা হয়েছে তার সদৃশ হিসেবে।"
          },
          {
            "en": "Al-Qurtubi, on 53:15, gathers the reasons given for the name. Al-Hasan: it is the garden to which the God-fearing come. Ibn 'Abbas: the garden to which the souls of the martyrs go, on the right of the Throne. Others say: the garden in which Adam (AS) lived until he was sent out; the garden where the souls of all the believers rest; the garden in which Jibril and Mika'il (AS) take shelter. These readings belong to that verse. On ours, with its plural gardens, al-Qurtubi gives only the general sense: the gardens in which the believers take shelter.",
            "bn": "৫৩:১৫ আয়াতের আলোচনায় কুরতুবী নামটির পেছনে বলা কারণগুলো একত্র করেন। হাসান বলেন, এটা সেই বাগান, যেখানে মুত্তাকীরা গিয়ে পৌঁছাবে। ইবন আব্বাস (রাঃ) বলেন, যেখানে শহীদদের রূহ যায়, আরশের ডান দিকে। অন্যদের মতে, এটা সেই বাগান যেখানে আদম (আঃ) ছিলেন বের করে দেওয়ার আগ পর্যন্ত। কেউ বলেন, সব মুমিনের রূহ সেখানে থাকে। আবার কেউ বলেন, জিবরীল ও মীকাঈল (আঃ) সেখানে আশ্রয় নেন। এই মতগুলো ঐ আয়াতের। আমাদের আয়াতে বাগান বহুবচনে, আর এখানে কুরতুবী দেন কেবল সাধারণ অর্থ: যে বাগানগুলোতে মুমিনরা আশ্রয় নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Laid for a Guest",
          "bn": "মেহমানের জন্য যা সাজানো"
        },
        "p": [
          {
            "en": "Then nuzulan, and here the commentators turn to the language of guests. Al-Qurtubi: nuzulan means hospitality, diyafa, and the nuzul is what is made ready for whoever alights and for the guest. He refers back to the end of Al 'Imran, where on 3:198 he adds that the nazil is the guest, and cites a poet: the guest of a people has the greatest claim among them, and the right of Allah lies within the right of the guest.",
            "bn": "তারপর নুযুলান। এখানে এসে তাফসীরকারেরা মেহমানদারির ভাষায় কথা বলেন। কুরতুবী বলেন, নুযুলান মানে দিয়াফা, অর্থাৎ আপ্যায়ন। আর নুযুল হলো সেই আয়োজন, যা এসে নামা লোক আর মেহমানের জন্য প্রস্তুত রাখা হয়। তিনি পাঠককে সূরা আলে ইমরানের শেষ অংশে ফিরিয়ে নেন। সেখানে ৩:১৯৮ আয়াতের আলোচনায় তিনি যোগ করেন, নাযীল মানে মেহমান, আর এক কবির পঙক্তি উদ্ধৃত করেন: কোনো কওমের মেহমানের হক তাদের মধ্যে সবচেয়ে বড়, আর আল্লাহর হক রয়েছে মেহমানের হকের ভেতরেই।"
          },
          {
            "en": "The others say the same in fewer words. Ibn Kathir: hospitality and honour, diyafa wa-karama. As-Sa'di: hospitality and qira, the food a host puts before the one who arrives. The Muyassar: they stay in the gardens' bliss as hospitality for them. In each gloss the believers enter the gardens as guests, and the reward comes with the courtesy that belongs to receiving a guest, not only with the bare fact of a place to live.",
            "bn": "অন্যরা একই কথা বলেন আরও কম শব্দে। ইবন কাসীর বলেন, দিয়াফা ওয়া কারামা, আপ্যায়ন আর সম্মান। সা'দী বলেন, আপ্যায়ন আর কিরা, অর্থাৎ যে এসে পৌঁছায় তার সামনে মেজবান যে খাবার রাখেন। মুয়াসসার বলে, তারা বাগানের নিয়ামতের মধ্যে থাকবে তাদের জন্য আপ্যায়ন হিসেবে। প্রতিটি ব্যাখ্যায় মুমিনরা বাগানে ঢোকে মেহমান হয়ে। ফলে প্রতিদান আসে শুধু থাকার একটা জায়গা হিসেবে নয়, মেহমানকে বরণ করার আদব আর যত্ন সঙ্গে নিয়ে।"
          },
          {
            "en": "At-Tabari puts the weight elsewhere. On our verse he reads nuzulan as the lodging itself: Allah lodges them in the gardens, anzalahumuha, as His recompense for what they did in the world in obedience to Him. On 3:198 he glosses the same word as inzal, Allah's settling them there. Al-Qurtubi notes the grammar: nuzulan is either a circumstantial word, meaning the gardens are theirs already prepared, or it states the purpose. On the first reading, the place is ready before the guest arrives.",
            "bn": "তাবারী জোর দেন অন্য জায়গায়। আমাদের আয়াতে তিনি নুযুলানকে পড়েন খোদ থাকার ব্যবস্থা হিসেবে: আল্লাহ তাদের বাগানে নামিয়ে দেন, আনযালাহুমূহা, দুনিয়াতে তাঁর আনুগত্যে তারা যে আমল করেছে তার প্রতিদান হিসেবে। ৩:১৯৮ আয়াতে একই শব্দের অর্থ তিনি বলেন ইনযাল, আল্লাহ তাদের সেখানে থিতু করে দেন। কুরতুবী ব্যাকরণের দিকটা দেখান। নুযুলান হয় অবস্থা বোঝায়, মানে বাগানগুলো তাদের জন্য আগে থেকেই প্রস্তুত, নয়তো উদ্দেশ্য বোঝায়। প্রথম পাঠ অনুযায়ী মেহমান পৌঁছানোর আগেই জায়গাটা তৈরি।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond the First Welcome",
          "bn": "প্রথম আপ্যায়নের ওপারে"
        },
        "p": [
          {
            "en": "As-Sa'di does not let the word stay small. The gardens of refuge, he writes, are the refuge of every delight, the home of joys and the bliss of hearts, selves and spirits. They are the abode of permanence and the neighbourhood of the King who is worshipped, where the believers enjoy His nearness, look upon His Face and hear Him speak to them. In his reading the gardens hold all of this, and all of it is given as nuzul. The guest is received into a home, and near the King.",
            "bn": "সা'দী শব্দটাকে ছোট হয়ে থাকতে দেন না। তিনি লেখেন, আশ্রয়ের বাগানগুলো সব আনন্দের আশ্রয়, খুশির ঠিকানা, অন্তর, মন আর রূহের নিয়ামত। এ চিরস্থায়ী থাকার জায়গা, সেই বাদশাহর প্রতিবেশ যাঁর ইবাদত করা হয়। সেখানে মুমিনরা তাঁর নৈকট্য উপভোগ করবে, তাঁর চেহারা দেখবে, তাঁর কথা শুনবে। তাঁর পাঠে বাগানগুলোতে এর সবই আছে, আর সবটাই দেওয়া হয় নুযুল হিসেবে। মেহমানকে বরণ করা হয় এক ঘরে, সেই বাদশাহর কাছে।"
          },
          {
            "en": "Al-Qurtubi, on 3:198, offers a guess about what the nuzul might be, and marks it as a guess: perhaps, and Allah knows best. He points to Thawban's report in Sahih Muslim (315), in which a Jewish rabbi asked the Prophet ﷺ what the gift of the people of Paradise would be when they enter it. The answer was the extra lobe of the fish's liver; after it a bull of Paradise, which used to feed in its outskirts, is slaughtered for them; and they drink from a spring there called Salsabil. Al-Qurtubi says this matches what he said of nuzul.",
            "bn": "৩:১৯৮ আয়াতের আলোচনায় কুরতুবী নুযুল আসলে কী হতে পারে, সে বিষয়ে একটি অনুমান দেন, আর অনুমান বলেই চিহ্নিত করেন: সম্ভবত, আর আল্লাহই ভালো জানেন। তিনি ইঙ্গিত করেন সহীহ মুসলিমে (৩১৫) সাওবান (রাঃ)-এর বর্ণনার দিকে। সেখানে এক ইহুদি আলেম নবী ﷺ-কে জিজ্ঞেস করেছিলেন, জান্নাতবাসীরা জান্নাতে ঢোকার সময় তাদের উপহার কী হবে। উত্তর ছিল মাছের কলিজার বাড়তি অংশ। এরপর তাদের জন্য জবাই করা হবে জান্নাতের সেই ষাঁড়, যা জান্নাতের আনাচে-কানাচে চরে খেত। আর তারা পান করবে সেখানকার সালসাবীল নামের এক ঝরনা থেকে। কুরতুবী বলেন, নুযুল নিয়ে তিনি যা বলেছেন, এটা তার সঙ্গে মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Prepared With Every Going",
          "bn": "প্রতিবার যাওয়ায় নতুন আয়োজন"
        },
        "p": [
          {
            "en": "Bima kanu ya'malun: for what they used to do. At-Tabari and the Muyassar specify the deeds as what they did in the world in obedience to Him. As-Sa'di turns the phrase toward grace. Their deeds, which Allah gave them as a favour, are what brought them to those precious, lofty stations. Those stations cannot be reached by spending wealth, nor by armies and servants, nor by children, nor even by giving up life itself; nothing at all brings a person near to them except faith and righteous deeds.",
            "bn": "বিমা কানূ ইয়া'মালূন: তারা যা করত তার বিনিময়ে। তাবারী ও মুয়াসসার আমলগুলো চিহ্নিত করেন এভাবে: দুনিয়াতে আল্লাহর আনুগত্যে তারা যা করেছে। সা'দী কথাটাকে ঘুরিয়ে দেন অনুগ্রহের দিকে। তাদের আমল, যা আল্লাহ নিজের দয়ায় তাদের দিয়েছেন, সেটাই তাদের পৌঁছে দিয়েছে ঐ দামি আর উঁচু মর্যাদায়। সেখানে সম্পদ খরচ করে পৌঁছানো যায় না, সৈন্যসামন্ত বা চাকর-বাকর দিয়ে নয়, সন্তান দিয়ে নয়, এমনকি জান দিয়েও নয়। ঈমান আর নেক আমল ছাড়া আর কোনো কিছুই মানুষকে সেখানে কাছে টানে না।"
          },
          {
            "en": "None of the tafsirs fetched here attaches a hadith to this verse. A general narration, not attached to the verse, uses its word. In Sahih al-Bukhari (662), Abu Hurayrah (RA) reports that the Prophet ﷺ said: \"Whoever goes to the mosque in the morning and in the evening, Allah prepares for him his nuzul in Paradise every time he goes, morning or evening.\" The hospitality is counted out going by going. What is laid for the guest is assembled from the small, repeated walks of a life.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয়নি। আয়াতের সঙ্গে সম্পৃক্ত নয়, এমন এক সাধারণ বর্ণনায় আয়াতের শব্দটি এসেছে। সহীহ বুখারীতে (৬৬২) আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"যে সকালে ও সন্ধ্যায় মসজিদে যায়, সে যতবার সকালে বা সন্ধ্যায় যায়, আল্লাহ ততবার জান্নাতে তার জন্য নুযুল প্রস্তুত করেন।\" আপ্যায়নের হিসাব হয় প্রতিটি যাওয়া ধরে। মেহমানের জন্য যা সাজানো হয়, তা গড়ে ওঠে এক জীবনের ছোট ছোট, বারবার হাঁটা পথ দিয়ে।"
          },
          {
            "en": "Two verses earlier, 32:17 closed on jaza'an bima kanu ya'malun, as recompense for what they used to do. Our verse ends on the same words but calls the reward nuzul. The deeds are the same, and the reward is now named as a welcome. Kanu ya'malun is a habit, not a single act: what they kept doing. The question of 32:18 is then answered at a door. One party is shown to the refuge of 32:20, a Fire it will want to leave, and the other is received as a guest who was expected.",
            "bn": "দুই আয়াত আগে ৩২:১৭ শেষ হয়েছিল জাযাআম বিমা কানূ ইয়া'মালূন দিয়ে, তারা যা করত তার প্রতিদান হিসেবে। আমাদের আয়াত শেষ হয় একই শব্দে, কিন্তু প্রতিদানকে এখানে বলা হয় নুযুল। আমল একই, শুধু প্রতিদানের নাম এবার আপ্যায়ন। কানূ ইয়া'মালূন একবারের কাজ নয়, অভ্যাস: যা তারা করেই যেত। এভাবে ৩২:১৮ আয়াতের প্রশ্নের জবাব মেলে এক দরজার সামনে। এক দলকে নেওয়া হয় ৩২:২০ আয়াতের আশ্রয়ে, সেই আগুনে, যা ছেড়ে তারা পালাতে চাইবে। অন্য দলকে বরণ করা হয় এমন মেহমান হিসেবে, যার জন্য অপেক্ষা চলছিল।"
          }
        ]
      }
    ]
  },
  "32:21": {
    "sections": [
      {
        "h": {
          "en": "A Taste Comes First",
          "bn": "আগে আসে একটু স্বাদ"
        },
        "p": [
          {
            "en": "Wa-la-nudhiqannahum mina l-'adhabi l-adna duna l-'adhabi l-akbari la'allahum yarji'un: and We will surely let them taste the nearer punishment, short of the greater punishment, that perhaps they will return. In 32:20 the defiantly disobedient were in the Fire, sent back each time they wished to leave it, and told to taste the punishment they used to deny. This verse keeps the word taste and carries it back to an earlier time. Before that Day there is another tasting, and it comes with a hope attached.",
            "bn": "ওয়া লানুযীকান্নাহুম মিনাল আযাবিল আদনা দূনাল আযাবিল আকবারি লাআল্লাহুম ইয়ারজিঊন: বড় শাস্তির আগে আমি অবশ্যই তাদের কাছের শাস্তির স্বাদ দেব, যাতে তারা ফিরে আসে। ৩২:২০ আয়াতে অবাধ্যরা ছিল আগুনের ভেতর। যতবার বের হতে চাইছিল, ততবার ফেরত যাচ্ছিল। তাদের বলা হচ্ছিল, যে শাস্তিকে মিথ্যা বলতে, এখন তার স্বাদ নাও। এ আয়াতেও সেই স্বাদের কথা, তবে সময়টা আরও আগের। ওই দিনের আগে আরেক রকম স্বাদ আছে, আর তার সঙ্গে জুড়ে আছে এক আশা।"
          },
          {
            "en": "Who are they? At-Tabari calls them these defiantly disobedient people who denied Allah's threat, and al-Muyassar and as-Sa'di describe them in almost the same words. The pronoun reaches back to the people of 32:20, so the verse is not addressed to everyone who has ever been ill or poor. Some of the early explanations speak more widely, of how Allah tries His servants, and that difference will matter further on. The reflection on 32:22 picks up the passage from there; this one stays with the nearer punishment and with what it is for.",
            "bn": "এই 'তারা' কারা? তাবারীর কথায়, এরা সেই অবাধ্য লোক, যারা আল্লাহর সতর্কবাণীকে মিথ্যা বলেছিল। মুয়াসসার আর সা'দীর বর্ণনাও প্রায় একই। সর্বনামটা ফিরে যায় ৩২:২০ আয়াতের মানুষগুলোর দিকে। তাই জীবনে যে-ই কখনো অসুস্থ হয়েছে বা অভাবে পড়েছে, আয়াতটি তাকে নিয়ে নয়। প্রথম যুগের কিছু ব্যাখ্যা অবশ্য আরও ছড়ানো; সেখানে আছে আল্লাহ তাঁর বান্দাদের কীভাবে পরীক্ষা করেন। এই তফাত সামনে কাজে লাগবে। ৩২:২২ আয়াতের আলোচনা এর পরের অংশ নিয়ে। এখানে কথা হবে কাছের শাস্তি আর তার উদ্দেশ্য নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Measured Against Great",
          "bn": "একটি কাছের, অন্যটি বড়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an takes adna here in the sense of nearer. On that reading the two adjectives do not mirror each other: one says how close a thing is, the other how large. At-Tabari reports from 'Abdullah (RA), Mujahid, Qatada and Ibn Zayd that the greater punishment belongs to the Day of Resurrection and the Hereafter. Al-Qurtubi says there is no disagreement that it is the punishment of Hell, and then notes one exception, a report from Ja'far ibn Muhammad that explains both terms through events of this world.",
            "bn": "মাআরিফুল কুরআন এখানে আদনা শব্দের অর্থ নিয়েছে 'অধিক কাছের'। তাহলে দুটি বিশেষণ ঠিক পরস্পরের উল্টো নয়। একটি বলে জিনিসটা কত কাছে, অন্যটি বলে কত বড়। আবদুল্লাহ (রাঃ), মুজাহিদ, কাতাদা ও ইবন যায়দ থেকে তাবারী বর্ণনা করেন, বড় শাস্তি হলো কিয়ামতের দিনের, আখিরাতের। কুরতুবী বলেন, বড় শাস্তি যে জাহান্নামের শাস্তি, তাতে কোনো মতভেদ নেই। তারপর একটি ব্যতিক্রমও জানান: জাফর ইবন মুহাম্মাদ থেকে আসা এক বর্ণনা, যা দুটোকেই দুনিয়ার ঘটনা দিয়ে ব্যাখ্যা করে।"
          },
          {
            "en": "Between the two stands duna. Al-Muyassar explains it as before, and so does the sense at-Tabari gives; al-Baghawi has siwa, other than. The first puts the punishments in order of time, the second marks them as separate things. The reflection on 52:47 weighs the same word at greater length. As-Sa'di draws attention to a smaller one, min, which he explains as some of it, a part of it. So what is promised here is a taste, and a taste of only a portion of the nearer punishment.",
            "bn": "দুইয়ের মাঝখানে আছে দূনা শব্দটি। মুয়াসসার এর অর্থ করেছে 'আগে', তাবারীর ব্যাখ্যার মর্মও তা-ই। বাগাভী বলেন সিওয়া, অর্থাৎ 'ছাড়া অন্য'। প্রথম অর্থে শাস্তি দুটি সময়ের ক্রমে সাজানো, দ্বিতীয় অর্থে দুটি আলাদা জিনিস। ৫২:৪৭ আয়াতের আলোচনায় এই শব্দ নিয়ে আরও বিস্তারিত কথা আছে। সা'দী চোখ ফেরান আরও ছোট একটি শব্দে: মিন। তাঁর ব্যাখ্যায় এর অর্থ তার কিছুটা, তার একটা অংশ। অর্থাৎ এখানে যার কথা বলা হলো তা কেবল স্বাদ, আর সে স্বাদও কাছের শাস্তির এক অংশের মাত্র।"
          }
        ]
      },
      {
        "h": {
          "en": "Ubayy's Answer in Sahih Muslim",
          "bn": "সহীহ মুসলিমে উবাইয়ের উত্তর"
        },
        "p": [
          {
            "en": "One explanation of this verse stands in a canonical collection. Sahih Muslim (2799) has: “Ubayy b. Ka'b reported that the words of Allah, the Exalted and Glorious: \" We will, surely, make them taste the lesser punishment before the severer punishment (that haply they may return)\" (xxxii. 21) imply the torments of the world. (victory of) Rome, seizing (of the Meccans), or smoke.” The entry ends by noting that one of its narrators, Shu'ba, was unsure whether the word was seizing or smoke.",
            "bn": "এ আয়াতের একটি ব্যাখ্যা হাদীসের মূল সংকলনেই আছে। সহীহ মুসলিমে (২৭৯৯) উবাই ইবন কা'ব (রাঃ) থেকে বর্ণিত, এ সূরার ২১ নম্বর আয়াতে মহান আল্লাহর বাণী 'বড় শাস্তির আগে আমি অবশ্যই তাদের কাছের শাস্তির স্বাদ দেব' সম্পর্কে তিনি বলেন: “দুনিয়ার বিপদ-আপদ, রোম, পাকড়াও অথবা ধোঁয়া।” (আমাদের অনুবাদ) বর্ণনার শেষে জানানো হয়েছে, শব্দটি পাকড়াও ছিল নাকি ধোঁয়া, তা নিয়ে এর এক বর্ণনাকারী শু'বার সন্দেহ ছিল।"
          },
          {
            "en": "These are the words of a Companion, Ubayy (RA), and Ibn Kathir notes that the report stops with him. None of the commentaries read here attaches to this verse an explanation from the Prophet ﷺ himself. What is striking is the mixture. Ubayy sets the ordinary calamities of life beside great public events that the people of Makkah lived through. In one of at-Tabari's versions he adds that the smoke has already passed. Those events have their own pages, in the reflections on 44:10, 44:16 and 25:77.",
            "bn": "কথাটি একজন সাহাবীর, উবাই (রাঃ)-এর। ইবন কাসীরও জানান, বর্ণনাটি তাঁর পর্যন্ত গিয়েই থেমেছে। এ আয়াতের ব্যাখ্যায় স্বয়ং নবী ﷺ-এর কোনো কথা এখানে পড়া তাফসীরগুলোর কোনোটিই আনেনি। চোখে পড়ে মিশ্রণটা। জীবনের সাধারণ বিপদ-আপদের পাশেই উবাই রেখেছেন বড় বড় ঘটনা, যা মক্কার মানুষ নিজেরা পার করেছে। তাবারীর এক বর্ণনায় তিনি আরও বলেন, ধোঁয়ার ঘটনা ঘটে গেছে। সেসব ঘটনার কথা আছে ৪৪:১০, ৪৪:১৬ ও ২৫:৭৭ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Illness, Penalties, Swords, Hunger",
          "bn": "রোগ, দণ্ড, তলোয়ার, ক্ষুধা"
        },
        "p": [
          {
            "en": "The widest answer is the calamities of this world. At-Tabari carries it from Ibn 'Abbas (RA): its misfortunes, illnesses and trials, by which Allah tries His servants until they repent. He has it too from Abu al-'Aliya, ad-Dahhak and al-Hasan, and from Ibrahim, who says simply: things that strike them in this world. Through 'Ikrima, however, Ibn 'Abbas gives a different answer in one word, al-hudud, the legal penalties. Al-Qurtubi and al-Baghawi both record the two explanations from him, and neither says which should be preferred.",
            "bn": "সবচেয়ে ছড়ানো উত্তর হলো দুনিয়ার বিপদ-আপদ। তাবারী তা আনেন ইবন আব্বাস (রাঃ) থেকে: দুনিয়ার মুসিবত, রোগ আর পরীক্ষা, যা দিয়ে আল্লাহ বান্দাদের যাচাই করেন, যতক্ষণ না তারা তওবা করে। আবুল আলিয়া, দাহহাক ও হাসান থেকেও তিনি একই কথা আনেন। ইবরাহীমের কথাটা আরও সাদামাটা: দুনিয়ায় তাদের উপর যা কিছু এসে পড়ে। তবে ইকরিমার সূত্রে ইবন আব্বাসের উত্তর ভিন্ন, আর তা এক শব্দের: হুদুদ, অর্থাৎ শরীয়তের নির্ধারিত দণ্ড। কুরতুবী ও বাগাভী তাঁর দুটি ব্যাখ্যাই রেখেছেন। কোনটি এগিয়ে, তা কেউ বলেননি।"
          },
          {
            "en": "Others point to particular events. 'Abdullah, whom al-Qurtubi and al-Baghawi name as Ibn Mas'ud (RA), says the day of Badr. Ibn Kathir adds from as-Suddi that no house in Makkah was left without grief for someone killed or captured. Mujahid says killing and hunger for Quraysh. Muqatil, in al-Baghawi and al-Qurtubi, says seven years of hunger in Makkah, until people ate carrion. At-Tabari gives years of want as a separate answer, from Ibrahim. A last answer, the punishment of the grave, is taken up below.",
            "bn": "অন্যরা আঙুল তোলেন নির্দিষ্ট ঘটনার দিকে। আবদুল্লাহর উত্তর, বদরের দিন। কুরতুবী ও বাগাভী তাঁর পরিচয় দেন ইবন মাসঊদ (রাঃ) বলে। সুদ্দী থেকে ইবন কাসীর যোগ করেন, মক্কার এমন কোনো ঘর বাকি ছিল না যেখানে নিহত বা বন্দী কারও জন্য শোক ঢোকেনি। মুজাহিদ বলেন, কুরাইশের উপর নেমে আসা হত্যা আর ক্ষুধা। বাগাভী ও কুরতুবীতে মুকাতিলের কথা: মক্কায় সাতটি বছর ধরে ক্ষুধা, মানুষ শেষে মরা পশুও খেয়েছে। অভাবের বছরগুলোকে তাবারী আলাদা মত হিসেবে আনেন ইবরাহীম থেকে। শেষ উত্তরটি কবরের আযাব, তার কথা একটু পরে।"
          },
          {
            "en": "Look at the names and a pattern appears. Ibn 'Abbas (RA) stands under calamities and under penalties. Ibrahim stands under calamities and under years of want. Mujahid stands under hunger and killing, and under the grave. It may be, and this is our own observation, that they were often giving examples of the nearer punishment rather than shutting out every other answer. The commentators do not say so in those words. At-Tabari's conclusion, though, leaves room for it, because he declines to single out one kind.",
            "bn": "নামগুলো পাশাপাশি রাখলে একটা ব্যাপার চোখে পড়ে। ইবন আব্বাস (রাঃ)-এর নাম আছে বিপদ-আপদের মতে, আবার দণ্ডের মতেও। ইবরাহীম আছেন বিপদ-আপদে, আবার অভাবের বছরেও। মুজাহিদ আছেন ক্ষুধা ও হত্যায়, আবার কবরেও। হতে পারে তাঁরা অনেক সময় কাছের শাস্তির উদাহরণ দিচ্ছিলেন, বাকি সব উত্তর নাকচ করছিলেন না। এ আমাদের নিজেদের পর্যবেক্ষণ, তাফসীরকারেরা কথাটা এভাবে বলেননি। তবে তাবারীর সিদ্ধান্তে এর জায়গা আছে। কোনো একটি ধরনকে আলাদা করে বেছে নিতে তিনি রাজি হননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Promise Left Broad",
          "bn": "ওয়াদাটি খোলাই রইল"
        },
        "p": [
          {
            "en": "After the reports he gives what he holds to be the best of the views. Allah promised these people, who denied His threat, that they would taste the nearer punishment before the greater. That punishment is whatever affliction struck them in this world: the severity of famine, or killing, or calamities that befell them. All of it belongs to the nearer punishment, he says, because when Allah made the promise He did not single out one kind and leave another.",
            "bn": "বর্ণনাগুলোর পর তাবারী জানান, কোন কথাটি তাঁর কাছে সবচেয়ে উপযুক্ত। আল্লাহর সতর্কবাণী যারা মিথ্যা বলেছিল, তাদের তিনি ওয়াদা দিয়েছিলেন যে বড় শাস্তির আগে তারা কাছের শাস্তির স্বাদ পাবে। সে শাস্তি হলো দুনিয়ায় তাদের উপর আসা যেকোনো দুর্ভোগ: দুর্ভিক্ষের কষ্ট, হত্যা, কিংবা নেমে আসা অন্য বিপদ। তাঁর মতে এর সবই কাছের শাস্তির মধ্যে পড়ে। কারণ ওয়াদা দেওয়ার সময় আল্লাহ কোনো একটি ধরনকে আলাদা করে অন্যটিকে বাদ দেননি।"
          },
          {
            "en": "Then he speaks of it as something already done. Allah did punish them with all of that in this world, he writes, with killing, hunger, hardships and losses of wealth, and so fulfilled to them what He had promised. Two limits are worth noticing. His conclusion speaks of this world and names neither the penalties nor the grave, though he has just recorded both views; on 52:47 he does count the grave. And it concerns particular people whose denial the Qur'an itself reports. He is explaining what happened to them, not giving a rule for reading every famine since.",
            "bn": "এরপর তিনি কথা বলেন ঘটে যাওয়া বিষয় হিসেবে। তিনি লেখেন, হত্যা, ক্ষুধা, দুঃখকষ্ট আর সম্পদের ক্ষতি, এ সব দিয়েই আল্লাহ দুনিয়ায় তাদের শাস্তি দিয়েছেন, আর এভাবে তাদের দেওয়া ওয়াদা পূর্ণ করেছেন। দুটি সীমা এখানে খেয়াল করার মতো। তাঁর সিদ্ধান্ত দুনিয়া নিয়ে। সেখানে দণ্ডের নামও নেই, কবরের নামও নেই, যদিও একটু আগেই তিনি দুটি মতই এনেছেন। ৫২:৪৭ আয়াতে অবশ্য কবরকে তিনি গোনায় ধরেন। আর কথাটা নির্দিষ্ট কিছু মানুষকে নিয়ে, যাদের অস্বীকারের খবর কুরআনই দিয়েছে। তাদের কী হয়েছিল, তিনি সেটাই বোঝাচ্ছেন। পরের যুগের প্রতিটি দুর্ভিক্ষ পড়ার নিয়ম তিনি দিচ্ছেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Can the Grave Send Anyone Back?",
          "bn": "কবর থেকে কি কেউ ফেরে?"
        },
        "p": [
          {
            "en": "The grave is the answer of al-Bara' ibn 'Azib (RA) and, in one report, of Mujahid. Al-Qurtubi passes on al-Qushayri's objection: this needs a second look, because the verse says perhaps they will return. He also records a reply, that on this view the words mean perhaps they will wish to return and ask for it, as the guilty do in 32:12: return us, we will work righteousness. Wanting an act can be called by the name of the act, just as 5:6 says when you rise to prayer and means when you intend to.",
            "bn": "কবরের আযাব, এ উত্তর বারা ইবন আযিব (রাঃ)-এর, আর এক বর্ণনায় মুজাহিদেরও। কুরতুবী এখানে কুশাইরীর আপত্তি তুলে ধরেন: মতটি ভেবে দেখার মতো, কারণ আয়াতে আছে 'যাতে তারা ফিরে আসে'। একটি জবাবও তিনি এনেছেন। এ মত অনুযায়ী অর্থ হবে, হয়তো তারা ফিরতে চাইবে, ফেরার আবেদন করবে। ৩২:১২ আয়াতে অপরাধীরা যেমন বলে, আমাদের ফেরত পাঠান, আমরা নেক আমল করব। কোনো কাজ করতে চাওয়াকে সেই কাজের নামেই ডাকা যায়। ৫:৬ আয়াতে যেমন আছে 'যখন তোমরা নামাজে দাঁড়াও', অর্থাৎ যখন দাঁড়াতে চাও।"
          },
          {
            "en": "As-Sa'di reaches the grave by another road. For him the nearer punishment is that of the barzakh, the state between death and resurrection, and he counts this verse among the proofs of it. But he leans on min, a part of it. A portion reaches such people before they die, by killing and the like, as happened to the idolaters at Badr, or at the moment of death, as in 6:93; the rest is completed in the barzakh. And since a taste in this life may not end in death, there is still time to return and repent.",
            "bn": "সা'দী কবরের কথায় পৌঁছান অন্য পথে। তাঁর কাছে কাছের শাস্তি হলো বারযাখের শাস্তি, অর্থাৎ মৃত্যু আর পুনরুত্থানের মাঝের অবস্থার। এ আয়াতকে তিনি তার দলিলের মধ্যে গোনেন। তবে তাঁর ভর ওই মিন শব্দে: তার একটা অংশ। সে অংশ এমন লোকদের কাছে পৌঁছায় মৃত্যুর আগেই, হত্যা বা তেমন কিছুর মাধ্যমে, বদরে মুশরিকদের যা হয়েছিল। অথবা পৌঁছায় মৃত্যুর মুহূর্তে, ৬:৯৩ আয়াতে যেমন আছে। বাকিটা পূর্ণ হয় বারযাখে। আর দুনিয়ার এই স্বাদের সঙ্গে সব সময় মৃত্যু আসে না। তাই ফিরে আসার, তওবা করার সময় থেকে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Still Here to Return",
          "bn": "ফেরার জন্য যারা বেঁচে রইল"
        },
        "p": [
          {
            "en": "La'allahum yarji'un. At-Tabari reads it as purpose: so that they return and repent through being punished with the nearer punishment. From 'Abdullah (RA), Abu al-'Aliya and Qatada he gives a single word for the return, repentance. But how does a man killed at Badr repent? Al-Baghawi answers that it means those who remained after Badr and after the famine, and that what they return to is faith. Al-Qurtubi has the same from al-Qushayri: whoever explains the punishment as killing takes the return to be that of the ones left behind.",
            "bn": "লাআল্লাহুম ইয়ারজিঊন। তাবারী একে উদ্দেশ্য হিসেবে পড়েন: কাছের শাস্তি পেয়ে তারা যেন ফিরে আসে, তওবা করে। আবদুল্লাহ (রাঃ), আবুল আলিয়া ও কাতাদা থেকে এই ফেরার অর্থ তিনি আনেন এক কথায়: তওবা। কিন্তু বদরে যে নিহত হলো, সে তওবা করবে কীভাবে? বাগাভীর উত্তর, এখানে উদ্দেশ্য তারা, যারা বদরের পরে আর দুর্ভিক্ষের পরে বেঁচে ছিল। আর তাদের ফেরা মানে ঈমানের দিকে ফেরা। কুশাইরী থেকে কুরতুবীও একই কথা আনেন: শাস্তি বলতে যিনি হত্যা বোঝেন, তাঁর কাছে ফিরবে তারা, যারা পেছনে রয়ে গেছে।"
          },
          {
            "en": "As-Sa'di sets 30:41 beside this verse, where people are made to taste some of what they did, with the same closing words. The phrase returns in 7:168 and 43:48 as well. Ma'arif al-Qur'an draws out what the purpose implies: for those who sin, such troubles are really a sort of mercy, since they shake a person out of heedlessness before something far worse. But whoever takes no lesson from them, it adds, meets both punishments, the near and the great. The next verse, 32:22, speaks of someone who was reminded and turned away.",
            "bn": "সা'দী এর পাশে রাখেন ৩০:৪১ আয়াত। সেখানেও মানুষকে তাদের কিছু কাজের স্বাদ দেওয়ার কথা, আর শেষটা একই শব্দে। ৭:১৬৮ ও ৪৩:৪৮ আয়াতেও কথাটি ফিরে এসেছে। এ উদ্দেশ্য থেকে মাআরিফুল কুরআন একটা কথা বের করে আনে: যারা গুনাহ করে, তাদের জন্য এসব কষ্ট আসলে এক রকম রহমত। এর চেয়ে বহু গুণ কঠিন কিছু আসার আগেই তা গাফলতের ঘুম ভাঙিয়ে দেয়। উল্টো দিকটাও সেখানে আছে। যে এ থেকে কোনো শিক্ষা নেয় না, সে কাছের আর বড় দুই শাস্তিই পায়। পরের আয়াত ৩২:২২ এমন একজনের কথা বলে, যাকে মনে করিয়ে দেওয়ার পরও সে মুখ ফিরিয়ে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Never Say It at a Bedside",
          "bn": "রোগীর পাশে বসে এ কথা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what Allah promised to people who defied Him and denied His warning. It licenses nothing against any living person or community. No one may tell the sick, the bereaved, the hungry or the survivors of a war or a flood that their pain is this nearer punishment, and no one should hold back help because he suspects it. Allah knows why each hardship came. We have been told about the people in the verse, and nothing of the kind about the person in front of us.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। যারা আল্লাহর অবাধ্য হয়েছিল, তাঁর সতর্কবাণীকে মিথ্যা বলেছিল, তাদের জন্য তাঁর যে ওয়াদা, আয়াতটি তারই বর্ণনা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অসুস্থ, শোকার্ত, ক্ষুধার্ত, যুদ্ধ বা বন্যা থেকে বেঁচে ফেরা মানুষকে কেউ বলতে পারে না যে তার কষ্টই সেই কাছের শাস্তি। এমন সন্দেহে কারও সাহায্য আটকে রাখাও চলে না। কোন কষ্ট কেন এল, তা আল্লাহ জানেন। আয়াতের মানুষগুলোর কথা আমাদের জানানো হয়েছে। সামনের মানুষটির ব্যাপারে তেমন কিছুই জানানো হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an makes the separation itself. The many hardships that come upon prophets and people close to Allah are, it says, another matter: a trial for them, through which their ranks are raised. It adds that a kind of peace can be seen in such people, from their trust in Allah. That is a description, not a test to apply to someone in pain. Grief is no sign of failure. Ya'qub (AS) grieved until his eyes turned white, as 12:84 tells us, and he was a prophet.",
            "bn": "মাআরিফুল কুরআন নিজেই এই পার্থক্য করে দেয়। নবীদের আর আল্লাহর নেক বান্দাদের উপর যে নানা রকম কষ্ট আসে, তা আলাদা বিষয়। তাঁদের জন্য তা পরীক্ষা, যা দিয়ে তাঁদের মর্যাদা বাড়ে। সেখানে আরও আছে, আল্লাহর উপর ভরসার কারণে এমন মানুষের মধ্যে এক রকম প্রশান্তি দেখা যায়। এ কেবল বর্ণনা, কষ্টে থাকা কাউকে মেপে দেখার মাপকাঠি নয়। দুঃখ পাওয়া ব্যর্থতার চিহ্ন নয়। শোকে ইয়াকূব (আঃ)-এর চোখ সাদা হয়ে গিয়েছিল, ১২:৮৪ আয়াতেই তা আছে। অথচ তিনি ছিলেন নবী।"
          },
          {
            "en": "A general narration, which no commentary read here attaches to this verse, belongs at the bedside instead. In Sahih al-Bukhari (5645), Abu Hurayra (RA) reports that the Messenger of Allah ﷺ said: \"If Allah wants to do good to somebody, He afflicts him with trials.\" The same collection has the promise that a Muslim's tiredness, illness and sorrow wipe away some of his sins; the reflection on 42:30 gives its wording. Someone in pain who hears these is given hope, not a charge to answer.",
            "bn": "রোগীর পাশে বসে বলার মতো কথা বরং আরেকটি। হাদীসটি সাধারণ, এখানে পড়া কোনো তাফসীর একে এ আয়াতের সঙ্গে জোড়েনি। সহীহ বুখারীতে (৫৬৪৫) আবু হুরায়রা (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: \"আল্লাহ যার কল্যাণ চান, তাকে তিনি বিপদে ফেলে পরীক্ষা করেন।\" (আমাদের অনুবাদ) একই সংকলনে এই সুসংবাদও আছে যে মুসলিমের ক্লান্তি, রোগ আর দুঃখ তার কিছু গুনাহ মুছে দেয়। তার ভাষ্য আছে ৪২:৩০ আয়াতের আলোচনায়। কষ্টে থাকা মানুষ এসব শুনে আশা পায়। তার কাঁধে কোনো অভিযোগ চাপে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Coming Home Without Being Driven",
          "bn": "ধাক্কা ছাড়াই ঘরে ফেরা"
        },
        "p": [
          {
            "en": "What may I do with this verse, then? I may turn it on myself, and gently. When something bitter comes, I need not decide what it is. I can see a doctor, look for work, ask a friend for help, and alongside all of that ask whether there is something I have been meaning to come back from: a prayer I let slip, money I owe, a person I wronged. The verse names a direction, return. It does not ask me to solve the riddle of why before I take a step.",
            "bn": "তাহলে এ আয়াত নিয়ে আমি কী করতে পারি? নিজের দিকে ফেরাতে পারি, নরম হাতে। তেতো কিছু এলে সেটা আসলে কী, তা আমাকে ঠিক করতে হবে না। ডাক্তার দেখাব, কাজ খুঁজব, বন্ধুর সাহায্য চাইব। আর তার পাশাপাশি নিজেকে জিজ্ঞেস করব, এমন কিছু কি আছে যেখান থেকে ফিরব ফিরব করেও ফেরা হয়নি? ছেড়ে দেওয়া কোনো নামাজ, বাকি পড়ে থাকা কোনো ঋণ, কষ্ট দেওয়া কোনো মানুষ? আয়াত একটা দিক দেখায়: ফেরা। পা বাড়ানোর আগে 'কেন এমন হলো' সেই ধাঁধার জবাব সে চায় না।"
          },
          {
            "en": "And there is no need to wait for the bitter taste. In 32:12 the guilty ask to be sent back when it is too late, and in 32:20 they try to leave and cannot. We are still on this side of both scenes, where the same wish is worth something. A quiet evening with nothing wrong in it is a good time. Two rak'as, an honest apology, a habit put down tonight: each is a small return, made by someone who was not driven to it.",
            "bn": "তেতো স্বাদের জন্য বসে থাকারও দরকার নেই। ৩২:১২ আয়াতে অপরাধীরা ফেরত যেতে চায়, কিন্তু তখন দেরি হয়ে গেছে। ৩২:২০ আয়াতে তারা বের হতে চায়, পারে না। আমরা এখনো ওই দুই দৃশ্যের এপারে, এই জীবনে। এখানে একই ইচ্ছার দাম আছে। কোনো ঝামেলা নেই এমন এক শান্ত সন্ধ্যাও ফেরার জন্য ভালো সময়। দুই রাকাত নামাজ, মন থেকে চাওয়া একটা ক্ষমা, আজ রাতেই ছেড়ে দেওয়া কোনো অভ্যাস। প্রতিটিই ছোট একেকটা ফেরা, আর সে ফেরায় কেউ ধাক্কা দেয়নি।"
          }
        ]
      }
    ]
  },
  "32:22": {
    "sections": [
      {
        "h": {
          "en": "Straight After the Nearer Punishment",
          "bn": "কাছের শাস্তির ঠিক পরে"
        },
        "p": [
          {
            "en": "Wa-man azlamu mimman dhukkira bi-ayati rabbihi thumma a'rada 'anha: and who is more unjust than one who is reminded of the verses of his Lord, then turns away from them? Inna min al-mujrimina muntaqimun: indeed, from the criminals We will take retribution. The verse closes a passage that set the believer against the defiantly disobedient in 32:18, gave each an abode in 32:19 and 32:20, and in 32:21 promised the disobedient a nearer punishment short of the greater one, la'allahum yarji'un, so that perhaps they would return.",
            "bn": "ওয়া মান আযলামু মিম্মান যুক্কিরা বিআয়াতি রাব্বিহী সুম্মা আ'রাদা আনহা: তার চেয়ে বড় যালিম আর কে, যাকে তার রবের আয়াত দিয়ে উপদেশ দেওয়া হলো, তারপর সে তা থেকে মুখ ফিরিয়ে নিল? ইন্না মিনাল মুজরিমীনা মুনতাকিমূন: নিশ্চয়ই আমি অপরাধীদের থেকে প্রতিশোধ নেব। একটা ধারাবাহিক আলোচনা এখানে এসে শেষ হচ্ছে। ৩২:১৮ আয়াতে মু'মিন আর নাফরমানকে মুখোমুখি দাঁড় করানো হয়েছে, ৩২:১৯ ও ৩২:২০ আয়াতে দুজনের ঠিকানা বলে দেওয়া হয়েছে। আর ৩২:২১ আয়াতে নাফরমানদের জন্য বড় শাস্তির আগে কাছের একটা শাস্তির ঘোষণা এসেছে: লাআল্লাহুম ইয়ারজি'ঊন, যাতে তারা হয়তো ফিরে আসে।"
          },
          {
            "en": "Ibn Kathir's English abridgement explains 32:18 to 32:22 as one group, and there it gives Ibn 'Abbas on that nearer punishment: 'The near torment means diseases and problems in this world, and the things that happen to its people as a test from Allah to His servants so that they will repent to Him.' Placed in that order, the question follows straight on from a door held open. Almost the same sentence stands at 18:57, with a different ending, and the opening question has its own page at 6:21. This page stays with what the commentators say here.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ৩২:১৮ থেকে ৩২:২২ পর্যন্ত আয়াতগুলো একসঙ্গে ব্যাখ্যা করেছে। সেখানে কাছের শাস্তি নিয়ে ইবন আব্বাস (রাঃ)-এর কথা এসেছে: কাছের শাস্তি মানে দুনিয়ার রোগব্যাধি ও নানা বিপদ, মানুষের উপর যা কিছু ঘটে, যা আল্লাহ তাঁর বান্দাদের পরীক্ষা হিসেবে পাঠান, যাতে তারা তওবা করে তাঁর দিকে ফেরে। এ ক্রমে পড়লে প্রশ্নটা আসে খোলা রাখা দরজার ঠিক পরেই। প্রায় একই বাক্য আছে ১৮:৫৭ আয়াতে, শুধু শেষটা আলাদা। আর শুরুর প্রশ্নটার আলোচনা আছে ৬:২১ আয়াতের পাতায়। এ পাতা থাকবে এখানে তাফসীরকারেরা যা বলেছেন, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wrong That Lands at Home",
          "bn": "যে জুলুম ফেরে নিজের দিকে"
        },
        "p": [
          {
            "en": "Three of the commentators add a phrase that the verse leaves unsaid. At-Tabari opens the question as: which of people is more unjust to himself, azlamu li-nafsihi, than one whom Allah admonished? Al-Muyassar writes that no one is more severe in wronging himself. Al-Qurtubi glosses wa-man azlamu in the same terms: no one is more unjust to himself. On their reading, the one most harmed by this turning away is the one who turns. Whatever else his refusal touches, its heaviest weight comes back upon his own soul.",
            "bn": "তিনজন তাফসীরকার প্রশ্নটার সঙ্গে এমন একটা কথা জুড়ে দেন, যা আয়াতে উহ্য। তাবারী প্রশ্নটা খোলেন এভাবে: মানুষের মধ্যে নিজের উপর বেশি জুলুমকারী কে, আযলামু লিনাফসিহী, তার চেয়ে, যাকে আল্লাহ উপদেশ দিয়েছেন? মুয়াসসার লেখে, নিজের উপর এর চেয়ে কঠিন জুলুম আর কেউ করে না। কুরতুবীও ওয়া মান আযলামু-র ব্যাখ্যা দেন একই কথায়: নিজের উপর এর চেয়ে বড় যালিম আর কেউ নেই। তাঁদের পড়ায় এ মুখ ফেরানোর সবচেয়ে বড় ক্ষতি হয় যে মুখ ফেরায় তারই। তার প্রত্যাখ্যান আর যা-ই ছুঁয়ে যাক, সবচেয়ে ভারী বোঝাটা ফিরে আসে তার নিজের ঘাড়ে।"
          },
          {
            "en": "As-Sa'di phrases it differently. No one is more unjust, he says, and no one greater in transgression, azyadu ta'addiyan, than the person reminded of his Lord's signs. The two descriptions sit side by side rather than against each other: the first says where the harm lands, the second how far the act goes. A person who turns from a reminder may feel he has only kept his own counsel and harmed nobody. These glosses name it otherwise. He has crossed a line, and he has crossed it against himself.",
            "bn": "সা'দী কথাটা বলেন অন্যভাবে। তাঁর মতে, এর চেয়ে বড় যালিম কেউ নেই, সীমালঙ্ঘনেও এর চেয়ে এগিয়ে কেউ নেই, আযইয়াদু তা'আদ্দিয়ান। দুই বর্ণনা একে অন্যের বিরোধী নয়, পাশাপাশি চলে। প্রথমটা বলে ক্ষতিটা কোথায় গিয়ে পড়ে, দ্বিতীয়টা বলে কাজটা কতদূর গড়ায়। উপদেশ থেকে মুখ ফেরানো মানুষ হয়তো ভাবে, সে শুধু নিজের মতো থেকেছে, কারও তো ক্ষতি করেনি। এ ব্যাখ্যাগুলো ব্যাপারটার অন্য নাম দেয়। সে সীমা পার হয়েছে, আর পার হয়েছে নিজেরই বিরুদ্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Proofs, a Book and Messengers",
          "bn": "প্রমাণ, কিতাব আর রাসূল"
        },
        "p": [
          {
            "en": "What was he reminded with? The verse says bi-ayati rabbihi, with the signs or verses of his Lord, and the commentators widen the word. At-Tabari names three things through which Allah admonished him: His proofs, hujajihi, the verses of His Book, and His messengers. Then, he says, the man turned away from all of that together. Al-Qurtubi glosses the ayat as His proofs and His signs, 'alamatihi. Al-Muyassar speaks of being admonished with the indications of Allah, dala'il Allah, and of turning away from all of it.",
            "bn": "তাকে কী দিয়ে উপদেশ দেওয়া হয়েছিল? আয়াত বলে বিআয়াতি রাব্বিহী, তার রবের আয়াত বা নিদর্শন দিয়ে। তাফসীরকারেরা শব্দটার পরিধি বাড়িয়ে দেন। তাবারী তিনটি জিনিসের নাম করেন, যা দিয়ে আল্লাহ তাকে উপদেশ দিয়েছেন: তাঁর প্রমাণ (হুজাজ), তাঁর কিতাবের আয়াত, আর তাঁর রাসূলগণ। তারপর, তাবারী বলেন, লোকটি এর সবকিছু থেকেই একসঙ্গে মুখ ফিরিয়ে নিল। কুরতুবী আয়াত শব্দের অর্থ করেন তাঁর প্রমাণ ও তাঁর আলামত। মুয়াসসার বলে আল্লাহর দলিল দিয়ে উপদেশ দেওয়ার কথা, আর সে সবকিছু থেকে মুখ ফেরানোর কথা।"
          },
          {
            "en": "Ibn Kathir's Arabic puts the reminding in Allah's own hand: no one is more unjust than the one whom Allah reminded with His signs, explained them to him and made them clear, and who after that left them and denied them, jahadaha. The verb dhukkira names no one who reminds; these glosses supply both the One who reminds and what He reminds with. The reminder, then, is more than a single verse heard once. It is argument, scripture and messengers sent in person, and the turning away is from all three.",
            "bn": "ইবন কাসীরের আরবি তাফসীর উপদেশ দেওয়ার কাজটা রাখে আল্লাহর নিজের হাতে: এর চেয়ে বড় যালিম কেউ নেই, যাকে আল্লাহ তাঁর আয়াত দিয়ে স্মরণ করিয়েছেন, তার কাছে তা খুলে বলেছেন, স্পষ্ট করে দিয়েছেন, আর এরপরও সে তা ছেড়ে দিয়েছে, অস্বীকার করেছে (জাহাদাহা)। যুক্কিরা শব্দে বলা নেই, কে উপদেশ দিলেন। এ ব্যাখ্যাগুলো দুটোই জানিয়ে দেয়: কে উপদেশ দেন, আর কী দিয়ে দেন। উপদেশ তাই একবার শোনা একটা আয়াতের চেয়ে বেশি কিছু। এতে আছে যুক্তি-প্রমাণ, কিতাব, আর সশরীরে পাঠানো রাসূল। মুখ ফেরানোও এই তিনটি থেকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Lord Who Nurtures",
          "bn": "যে রব লালন করেন"
        },
        "p": [
          {
            "en": "As-Sa'di dwells on the word rabbihi, his Lord. These are signs, he says, that his Lord conveyed to him, the Lord who wants his tarbiya, to nurture and raise him, and to complete His blessing on him at the hands of His messengers. The signs command him, remind him of what is good for him in his religion and in his worldly life, and forbid him what harms him in both. Read this way, the reminder is not an outside demand laid on a stranger. It is care, from the Lord whose aim is to raise him.",
            "bn": "সা'দী থামেন রাব্বিহী শব্দটার কাছে, তার রব। তিনি বলেন, এ আয়াতগুলো তার কাছে পৌঁছে দিয়েছেন তার রব, যিনি তার তারবিয়াত চান, মানে তাকে লালন করে গড়ে তুলতে চান, আর নিজের রাসূলদের হাত দিয়ে তার উপর নিয়ামত পূর্ণ করতে চান। আয়াতগুলো তাকে আদেশ দেয়। দ্বীনে ও দুনিয়ায় কীসে তার কল্যাণ, তা মনে করিয়ে দেয়, আর দুই জায়গাতেই যা তার ক্ষতি করে, তা থেকে নিষেধ করে। এভাবে পড়লে উপদেশটা অচেনা কারও উপর চাপানো বাইরের দাবি নয়। এ হলো যত্ন, পাঠিয়েছেন সেই রব, যিনি তাকে গড়ে তুলতে চান।"
          },
          {
            "en": "Such signs, as-Sa'di goes on, call for a particular answer: iman, taslim, inqiyad and shukr, which is faith, submission, compliance and thanks. This wrongdoer met them with the opposite of what was fitting. He did not believe in them and did not follow them; he turned away and left them behind his back. The phrase is concrete. A man faces what he wants and puts behind him what he has decided not to see. As-Sa'di's verdict follows: this one is among the greatest of the criminals, akbar al-mujrimin.",
            "bn": "সা'দী আরও বলেন, এমন আয়াতের জবাব হওয়া উচিত নির্দিষ্ট: ঈমান, তাসলীম বা আত্মসমর্পণ, ইনকিয়াদ বা আনুগত্য, আর শোকর। এই যালিম তার জবাব দিয়েছে যা উচিত ছিল, ঠিক তার উল্টো দিয়ে। সে আয়াতগুলোতে ঈমান আনেনি, সেগুলো মেনে চলেনি। বরং মুখ ফিরিয়ে সেগুলো পিঠের পেছনে ফেলে রেখেছে। ছবিটা খুব বাস্তব। মানুষ যা চায় তার দিকে মুখ করে থাকে, আর যা দেখবে না বলে ঠিক করেছে, তা রাখে পেছনে। এরপর সা'দীর রায়: এ লোক সবচেয়ে বড় অপরাধীদের একজন, আকবারুল মুজরিমীন।"
          },
          {
            "en": "The thanks in that list is worth noticing. As-Sa'di does not only say the signs called for belief and obedience; they called for thanks, and he has just described them as the means by which his Lord was completing a blessing on him. Turning away is then the refusal of a gift as well as of a command. The one who walks off from a reminder may think he is guarding his freedom. On this reading he is pushing away the hand that held out his own good, in his religion and in his worldly life.",
            "bn": "তালিকার শোকর শব্দটা খেয়াল করার মতো। সা'দী শুধু বলেন না যে আয়াতগুলো ঈমান আর আনুগত্য দাবি করে। সেগুলো শোকরও দাবি করে। আর একটু আগেই তিনি বলেছেন, এ আয়াতগুলো দিয়েই রব তার উপর নিজের নিয়ামত পূর্ণ করছিলেন। তাহলে মুখ ফেরানো মানে শুধু একটা আদেশ অমান্য করা নয়, একটা উপহারও ফিরিয়ে দেওয়া। উপদেশ থেকে সরে যাওয়া মানুষ ভাবতে পারে, সে নিজের স্বাধীনতা রক্ষা করছে। এ ব্যাখ্যায় সে আসলে ঠেলে সরিয়ে দিচ্ছে সেই হাত, যা দ্বীনে ও দুনিয়ায় তারই কল্যাণ নিয়ে বাড়ানো ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Too Proud to Take the Lesson",
          "bn": "শিক্ষা নিতে অহংকারের বাধা"
        },
        "p": [
          {
            "en": "What does the turning consist of? At-Tabari answers in two steps: he took no admonition from Allah's admonitions, fa-lam yatta'iz bi-mawa'izihi, but he was too proud for them, wa-lakinnahu istakbara 'anha. Al-Muyassar keeps the same pair, word for word. Al-Qurtubi names it by what was withheld: he turned away bi-tarki al-qabul, by not accepting. On these glosses the turning is not distraction or a slip of memory. It is a refusal to accept, and at-Tabari and al-Muyassar place the root of that refusal in pride.",
            "bn": "মুখ ফেরানোটা আসলে কী? তাবারী উত্তর দেন দুই ধাপে: সে আল্লাহর উপদেশ থেকে শিক্ষা নেয়নি, ফালাম ইয়াত্তাইয বিমাওয়াইযিহী, বরং সেগুলোর সামনে অহংকার দেখিয়েছে, ওয়ালাকিন্নাহু ইসতাকবারা আনহা। মুয়াসসারেও হুবহু এই দুটি কথা। কুরতুবী নাম দেন যা আটকে রাখা হয়েছে তা দিয়ে: সে মুখ ফিরিয়েছে কবুল না করে, বিতারকিল কাবূল। এসব ব্যাখ্যায় মুখ ফেরানো অন্যমনস্কতা বা ভুলে যাওয়া নয়। এ হলো কবুল করতে অস্বীকার, আর তাবারী ও মুয়াসসার সে অস্বীকারের শিকড় খুঁজে পান অহংকারে।"
          },
          {
            "en": "The word lands close to home in this surah. Seven verses earlier, 32:15 describes those who believe in Allah's verses: when they are reminded of them, idha dhukkiru biha, they fall down in prostration and glorify their Lord with praise, wa-hum la yastakbirun, and they are not proud. The same verb of being reminded returns in this verse, and at-Tabari's gloss on the turning uses the very word that 32:15 denies of the believers. The surah sets the two before the reader, the head that goes down and the back that turns; 32:15 has its own page.",
            "bn": "এ সূরায় শব্দটা খুব চেনা জায়গায় এসে পড়ে। সাতটি আয়াত আগে ৩২:১৫ আয়াতে আল্লাহর আয়াতে ঈমান আনা লোকদের কথা আছে: তাদের যখন আয়াত দিয়ে উপদেশ দেওয়া হয়, ইযা যুক্কিরূ বিহা, তারা সিজদায় লুটিয়ে পড়ে, প্রশংসার সঙ্গে রবের তাসবীহ পড়ে, ওয়াহুম লা ইয়াসতাকবিরূন, আর তারা অহংকার করে না। উপদেশ দেওয়ার সেই একই ক্রিয়া এ আয়াতে ফিরে এসেছে। আর মুখ ফেরানোর ব্যাখ্যায় তাবারী ঠিক সেই শব্দটাই এনেছেন, যা ৩২:১৫ আয়াত মু'মিনদের বেলায় নাকচ করে। সূরাটি দুটি ছবি পাঠকের সামনে রাখে: নত হওয়া মাথা আর ঘুরে যাওয়া পিঠ। ৩২:১৫ আয়াতের আলাদা পাতা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Word Mujrimun Covers",
          "bn": "মুজরিম বলতে কারা"
        },
        "p": [
          {
            "en": "The verse ends on a plural, al-mujrimin, and the commentators fill it in differently. At-Tabari's own gloss is broad: those who earned sins and committed evil deeds, alladhina iktasabu al-athama wa-ijtarahu al-sayyi'at. Al-Baghawi gives a single word, the mushrikun, those who associate partners with Allah. Al-Muyassar ties the word to this verse itself: the criminals who turned away from Allah's signs and proofs and drew no benefit from them. Ma'arif al-Qur'an reads it as including all kinds of criminals.",
            "bn": "আয়াত শেষ হয় একটি বহুবচন দিয়ে, আল-মুজরিমীন, আর তাফসীরকারেরা এর অর্থ পূরণ করেন ভিন্ন ভিন্নভাবে। তাবারীর নিজের ব্যাখ্যা ব্যাপক: যারা গুনাহ কামিয়েছে আর মন্দ কাজ করেছে। বাগাভী বলেন এক শব্দে: মুশরিকরা, যারা আল্লাহর সঙ্গে শরিক করে। মুয়াসসার শব্দটাকে বেঁধে দেয় এ আয়াতের সঙ্গেই: সেই অপরাধীরা, যারা আল্লাহর আয়াত ও প্রমাণ থেকে মুখ ফিরিয়েছে, সেগুলো থেকে কোনো উপকার নেয়নি। মাআরিফুল কুরআনের মতে শব্দটা সব ধরনের অপরাধীকেই শামিল করে।"
          },
          {
            "en": "None of these settles the others. At-Tabari's general reading and al-Baghawi's naming of the mushrikun differ in reach; al-Muyassar binds the word to this verse's turning away. Whichever reading a reader finds stronger, the word describes the people Allah describes and will judge. It licenses nothing against any living person, community or school of thought, and it hands no one a list of whom to call a criminal.",
            "bn": "এর কোনোটিই অন্যগুলোর মীমাংসা করে না। তাবারীর ব্যাপক অর্থ আর বাগাভীর মুশরিকদের নাম নেওয়া, দুটোর পরিধি আলাদা। মুয়াসসারের ব্যাখ্যা শব্দটাকে এ আয়াতের মুখ ফেরানোর সঙ্গে বাঁধে। পাঠক যে ব্যাখ্যাকেই জোরালো মনে করুন, শব্দটা বর্ণনা করে সেই লোকদের, যাদের আল্লাহ বর্ণনা করেছেন এবং যাদের বিচার তিনিই করবেন। আজকের কোনো জীবিত মানুষ, সম্প্রদায় বা মতাদর্শের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাকে অপরাধী বলা যাবে, তার কোনো তালিকাও কারও হাতে তুলে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Retribution, Here or Hereafter",
          "bn": "প্রতিশোধ, দুনিয়ায় না আখিরাতে"
        },
        "p": [
          {
            "en": "Muntaqimun, We will take retribution. Ibn Kathir reads it as a threat to whoever does what the verse describes: I will take retribution from whoever does that, with the severest retribution, ashadd al-intiqam. As-Sa'di calls such criminals those who deserve severe retribution, shadid al-naqma. Al-Qurtubi names the cause: retribution for their denial and their turning away, li-takdhibihim wa-i'radihim. That pairing recalls 32:20, where the disobedient are told to taste the punishment of the Fire which they used to deny.",
            "bn": "মুনতাকিমূন, আমি প্রতিশোধ নেব। ইবন কাসীর একে পড়েন, যে এ কাজ করে তার প্রতি হুমকি হিসেবে: যে এমন করবে, আমি তার থেকে প্রতিশোধ নেব, সবচেয়ে কঠিন প্রতিশোধ, আশাদ্দাল ইনতিকাম। সা'দী এমন অপরাধীদের বলেন, যারা কঠিন শাস্তির যোগ্য, শাদীদুন নাকমা। কুরতুবী কারণটা বলে দেন: প্রতিশোধ তাদের মিথ্যা বলে অস্বীকার করা আর মুখ ফেরানোর জন্য, লিতাকযীবিহিম ওয়া ই'রাদিহিম। এ জোড়া মনে করিয়ে দেয় ৩২:২০ আয়াতের কথা, যেখানে নাফরমানদের বলা হবে: আগুনের যে শাস্তিকে তোমরা মিথ্যা বলতে, এবার তার স্বাদ নাও।"
          },
          {
            "en": "Where does the retribution fall? Ma'arif al-Qur'an notes that the word intiqam is general: it may come in this world, in the Hereafter, or in both. That sits easily with the verse's neighbour, since 32:21 has already spoken of a nearer punishment before the greater punishment. Ma'arif then goes a step further and says that, from some hadith accounts, it appears certain sins are punished in this world before the Hereafter. The account it means is a report that at-Tabari records under this verse as another view.",
            "bn": "প্রতিশোধ আসবে কোথায়? মাআরিফুল কুরআন বলে, ইনতিকাম শব্দটা সাধারণ। তা দুনিয়ায় হতে পারে, আখিরাতে হতে পারে, আবার দুই জায়গাতেই হতে পারে। পাশের আয়াতের সঙ্গে কথাটা সহজেই মেলে, কারণ ৩২:২১ আয়াত আগেই বড় শাস্তির আগে কাছের শাস্তির কথা বলেছে। মাআরিফ এরপর আরেক ধাপ এগোয়। বলে, কিছু হাদীসের বর্ণনা থেকে মনে হয়, কিছু গুনাহের শাস্তি আখিরাতের আগে দুনিয়াতেই আসে। যে বর্ণনার কথা বলা হচ্ছে, তাবারী সেটি এ আয়াতের আলোচনায় আরেকটি মত হিসেবে এনেছেন।"
          },
          {
            "en": "That account is a report through Mu'adh ibn Jabal, raised to the Prophet ﷺ, about deeds that make a person a mujrim, and it closes with this verse. At-Tabari carries it through Isma'il ibn 'Ayyash, and Ibn Abi Hatim by the same route. Ibn Kathir, after citing it, calls it a very gharib hadith, hadith gharib jiddan. Ma'arif's point about punishment in this world is therefore its own inference from that report, and nothing on this page rests on it. None of the commentaries fetched here attaches a sound hadith to this verse.",
            "bn": "বর্ণনাটি মুআয ইবন জাবাল (রাঃ) থেকে, নবী ﷺ পর্যন্ত পৌঁছানো, বিষয় এমন কিছু কাজ যা মানুষকে মুজরিম বানায়, আর এর শেষে আছে এ আয়াত। তাবারী এটি এনেছেন ইসমাঈল ইবন আইয়াশের সূত্রে, ইবন আবী হাতিমও একই সূত্রে। ইবন কাসীর এটি উল্লেখ করে বলেন, এটি খুবই গরীব হাদীস, হাদীসুন গরীবুন জিদ্দান। তাই দুনিয়ার শাস্তি নিয়ে মাআরিফের কথাটা সেই বর্ণনা থেকে টানা তার নিজের অনুমান, আর এ পাতার কোনো কথাই তার উপর দাঁড়িয়ে নেই। এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada's Three Losses",
          "bn": "কাতাদার তিন ক্ষতি"
        },
        "p": [
          {
            "en": "Between the verse's two halves Ibn Kathir places a warning from Qatada, which his Arabic gives as: 'Beware of turning away from the remembrance of Allah, for whoever turns away from His remembrance has been deceived with the greatest deception, has fallen into the direst need, and has committed one of the gravest sins' (our translation). His English abridgement renders it more loosely. Qatada's three losses, a deception, a need and a sin, all fall on the one who turns, which is the commentators' 'unjust to himself' in another form.",
            "bn": "আয়াতের দুই অংশের মাঝখানে ইবন কাসীর কাতাদার একটি সতর্কবাণী রেখেছেন। তাঁর আরবি পাঠে কথাটা এমন: 'আল্লাহর জিকির থেকে মুখ ফেরানো থেকে সাবধান থেকো। কেননা যে তাঁর জিকির থেকে মুখ ফেরায়, সে সবচেয়ে বড় ধোঁকায় পড়েছে, সবচেয়ে কঠিন অভাবে পড়েছে, আর সবচেয়ে বড় গুনাহগুলোর একটি করেছে' (আমাদের অনুবাদ)। ইংরেজি সংক্ষিপ্ত সংস্করণে কথাটার অনুবাদ কিছুটা ঢিলেঢালা। কাতাদার তিন ক্ষতি, ধোঁকা, অভাব আর গুনাহ, তিনটিই পড়ে যে মুখ ফেরায় তার উপর। তাফসীরকারদের 'নিজের উপর জুলুম' কথাটাই এখানে অন্য চেহারায় এসেছে।"
          },
          {
            "en": "That makes the verse a mirror. It describes a kind of person, not a population, and the first reader it can describe is the reader himself. Every recitation of the Qur'an, every sound proof, every correction that carries a messenger's teaching is a reminder from the reader's Lord. The question is not whether others have turned away, but whether I have set any of it behind my back. The verse describes what Allah describes and licenses nothing against any living person or community. Retribution on the criminals is His to carry out, not ours to assign.",
            "bn": "এ আয়াত তাই এক আয়না। এটি এক ধরনের মানুষের বর্ণনা দেয়, কোনো জনগোষ্ঠীর নয়, আর প্রথম যাকে এ বর্ণনা ধরতে পারে, সে পাঠক নিজেই। কুরআনের প্রতিটি তিলাওয়াত, প্রতিটি সঠিক প্রমাণ, রাসূলের শিক্ষা বয়ে আনা প্রতিটি সংশোধন, সবই রবের পক্ষ থেকে উপদেশ। প্রশ্ন এটা নয় যে অন্যরা মুখ ফিরিয়েছে কি না। প্রশ্ন হলো, এর কোনোটা কি আমি পিঠের পেছনে ফেলে রেখেছি? আল্লাহ যা বর্ণনা করেছেন, আয়াত তা-ই বর্ণনা করে, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। অপরাধীদের থেকে প্রতিশোধ নেওয়া তাঁর কাজ, কারও উপর তা চাপিয়ে দেওয়ার দায়িত্ব আমাদের নয়।"
          }
        ]
      }
    ]
  },
  "32:23": {
    "sections": [
      {
        "h": {
          "en": "The Comfort After the Warning",
          "bn": "ধমকের পরেই সান্ত্বনা"
        },
        "p": [
          {
            "en": "The verse just before is severe: who is more unjust than whoever is reminded of his Lord's signs, then turns away? From the criminals Allah will take retribution. Then, without pause, comes a different register. Wa-laqad ātaynā Mūsā al-Kitāb — and We certainly gave Mūsā the Book. The oath-particle la and the past tense qad together close the matter: this already happened, it is beyond dispute, and the Prophet ﷺ is being steadied against the rejection the earlier verse described.",
            "bn": "এর আগের আয়াতটা কঠোর: যাকে তার রবের নিদর্শন দিয়ে উপদেশ দেওয়া হয় অথচ সে মুখ ফিরিয়ে নেয়, তার চেয়ে বড় জালিম আর কে? অপরাধীদের কাছ থেকে আল্লাহ প্রতিশোধ নেবেন। এরপরই কোনো বিরতি ছাড়া আসে অন্য এক সুর। ওয়ালাক্বাদ আতাইনা মূসাল কিতাব — আমি তো মূসাকে কিতাব দিয়েছিলাম। কসমের লা আর অতীতকালের ক্বাদ মিলে কথাটা চূড়ান্ত করে দেয়: এটা ঘটে গেছে, এতে তর্কের অবকাশ নেই। আগের আয়াত যে প্রত্যাখ্যানের ছবি আঁকল, তার মুখে নবী ﷺ-কে এখানে স্থির করা হচ্ছে।"
          },
          {
            "en": "At-Tabari reads the link plainly: We gave Mūsā the Torah, O Muḥammad, just as We gave you the Furqān. Al-Muyassar keeps the very same line — as We gave you the Qur'an, O Messenger, so We gave him the Scripture. The sentence is built as a comparison before it says anything about doubt. The Prophet ﷺ is not the first to carry a Book to a resisting people; one came before him, to a messenger before him, and that is the ground on which the next clause rests.",
            "bn": "তাবারী সংযোগটা সোজাসুজি পড়েন: হে মুহাম্মদ, যেমন তোমাকে ফুরকান দিয়েছি, তেমনি মূসাকে তাওরাত দিয়েছি। মুয়াসসারও ঠিক একই কথা বলে: হে রাসূল, যেমন তোমাকে কুরআন দিয়েছি, তেমনি তাঁকে দিয়েছি কিতাব। সন্দেহের কথা তোলার আগেই বাক্যটা দাঁড়িয়ে আছে একটা তুলনার উপর। অবাধ্য জাতির কাছে কিতাব নিয়ে যাওয়া প্রথম মানুষ নবী ﷺ নন। তাঁর আগেও একটি কিতাব এসেছিল, তাঁর আগের এক রাসূলের কাছে। পরের বাক্যটা এই ভিত্তির উপরই দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Strange New Thing",
          "bn": "নতুন বা অচেনা কিছু নয়"
        },
        "p": [
          {
            "en": "As-Saʿdī makes the consolation explicit. When Allah had mentioned the signs by which He reminds His servants — the Qur'an sent down on Muḥammad ﷺ — He then noted that this Book is no novelty among the scriptures, and the one who came with it is no oddity among the prophets. Allah had already given Mūsā the Book, the Torah that confirms the Qur'an, so that the truth of the two matches and their evidence is established. The point is directed at a rejected messenger: you are walking a road already walked.",
            "bn": "সাদী সান্ত্বনাটা স্পষ্ট করে বলেন। আল্লাহ যখন সেই নিদর্শনগুলোর কথা বললেন যা দিয়ে তিনি বান্দাদের উপদেশ দেন, অর্থাৎ মুহাম্মদ ﷺ-এর উপর নাজিল হওয়া কুরআন, তখন তিনি জানালেন যে এই কিতাব আসমানি কিতাবগুলোর মধ্যে নতুন কিছু নয়, আর যিনি তা নিয়ে এসেছেন তিনিও নবীদের মধ্যে অচেনা কেউ নন। আল্লাহ আগেই মূসাকে কিতাব দিয়েছিলেন, সেই তাওরাত যা কুরআনকে সত্যায়ন করে। তাই দুই কিতাবের সত্য মিলে যায়, দুইয়ের প্রমাণ প্রতিষ্ঠিত হয়। একজন প্রত্যাখ্যাত রাসূলের উদ্দেশে কথাটা: তিনি এমন পথেই হাঁটছেন যে পথ আগেও মাড়ানো হয়েছে।"
          },
          {
            "en": "As-Saʿdī adds a note of proportion. Because the proofs of the truth have come one after another — a Book then a Book, a prophet then a prophet — no room is left for doubt or wavering. He then draws a line the earlier verses had set up: the Torah was made guidance for the Children of Israel in their time, while this Qur'an Allah made a guidance for all people, in their religion and their worldly life, until the Day of Resurrection. The old Book steadies faith; the final Book widens its reach.",
            "bn": "সাদী একটা মাত্রার কথা যোগ করেন। সত্যের প্রমাণ একের পর এক এসেছে, একটা কিতাবের পর আরেকটা কিতাব, একজন নবীর পর আরেকজন নবী, তাই সন্দেহ বা দ্বিধার কোনো জায়গা আর থাকে না। এরপর তিনি আগের আয়াতগুলোর তৈরি করা একটা পার্থক্য টানেন: তাওরাত বানী ইসরাঈলের জন্য তাদের সময়ে পথপ্রদর্শক করা হয়েছিল, আর এই কুরআনকে আল্লাহ করেছেন সব মানুষের জন্য পথপ্রদর্শক, তাদের দ্বীন ও দুনিয়ার ব্যাপারে, ক্বিয়ামত পর্যন্ত। পুরনো কিতাব ঈমানকে স্থির করে, শেষ কিতাব তার পরিধি বাড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Meeting Is Meant",
          "bn": "কার সঙ্গে সাক্ষাৎ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an states the question the clause forces: fa-lā takun fī miryatin min liqāʾih — so be not in doubt of the meeting. Meeting of whom, with whom? The commentators differ, and the differences are worth keeping apart. On the first and most reported reading, the pronoun in liqāʾih returns to Mūsā, and the meaning is that the Prophet ﷺ will meet Mūsā. Al-Qurtubī attributes this to Ibn ʿAbbās: do not be in doubt, O Muḥammad, of meeting Mūsā, for he met him on the Night of the Ascent.",
            "bn": "মাআরিফুল কুরআন বাক্যটা যে প্রশ্ন সামনে আনে তা বলে দেয়: ফালা তাকুন ফী মিরইয়াতিম মিন লিক্বাইহি — সেই সাক্ষাৎ নিয়ে সন্দেহে পড়ো না। কার সাক্ষাৎ, কার সঙ্গে? তাফসীরকারেরা এখানে ভিন্নমত পোষণ করেন, আর এই পার্থক্যগুলো আলাদা করে রাখা দরকার। প্রথম এবং সবচেয়ে বেশি বর্ণিত পাঠে লিক্বাইহি-র সর্বনাম ফিরে যায় মূসার দিকে, আর অর্থ দাঁড়ায় নবী ﷺ মূসার সঙ্গে সাক্ষাৎ করবেন। কুরতুবী এটি ইবন আব্বাসের দিকে সম্বন্ধ করেন: হে মুহাম্মদ, মূসার সঙ্গে সাক্ষাৎ নিয়ে সন্দেহে থেকো না, কেননা মিরাজের রাতে তিনি তাঁর সাক্ষাৎ পেয়েছেন।"
          },
          {
            "en": "Qatādah shades it slightly, as at-Tabarī records him: do not be in doubt that you met him, or will meet him, on the night you were taken by night. At-Tabarī, Ibn Kathīr, al-Baghawī and al-Muyassar all carry this reading, tying the meeting to the Isrāʾ. The difference between Ibn ʿAbbās and Qatādah is small — whether the stress falls on the future certainty of the meeting or on the fact of it having happened — and al-Qurtubī notes that the meaning comes to one thing.",
            "bn": "তাবারীর বর্ণনায় কাতাদা কথাটায় সামান্য ভিন্ন রং দেন: সন্দেহে থেকো না যে তুমি তাঁর সাক্ষাৎ পেয়েছ, কিংবা পাবে, সেই রাতে, যে রাতে তোমাকে রাতের ভ্রমণে নিয়ে যাওয়া হয়েছিল। তাবারী, ইবন কাসীর, বাগাভী আর মুয়াসসার সবাই এই ব্যাখ্যা এনেছেন, আর সাক্ষাৎটাকে ইসরার সঙ্গে জুড়ে দিয়েছেন। ইবন আব্বাস আর কাতাদার পার্থক্য সামান্য: জোর পড়ছে সাক্ষাৎ যে ভবিষ্যতে নিশ্চিত হবে তার উপর, নাকি তা যে ঘটে গেছে তার উপর। কুরতুবী বলেন, শেষ পর্যন্ত অর্থ একটাই।"
          },
          {
            "en": "A second family of readings turns the pronoun away from Mūsā and toward a Book. Al-Qurtubī reports from Mujāhid and az-Zajjāj: do not be in doubt of Mūsā's meeting the Book, that is, of his receiving it with acceptance; al-Baghawī gives the same from as-Suddī — of Mūsā's receiving the Scripture of Allah with contentment. Ma'arif al-Qur'an records a related reading in which the pronoun returns to the Book itself, meaning the Qur'an: as Mūsā was given his Book, the Prophet ﷺ too should have no doubt about receiving his, a sense it supports with 27:6.",
            "bn": "দ্বিতীয় এক দল ব্যাখ্যা সর্বনামটাকে মূসার দিক থেকে ঘুরিয়ে নেয় কিতাবের দিকে। কুরতুবী মুজাহিদ ও যাজ্জাজ থেকে বর্ণনা করেন: মূসা যে কিতাবের সাক্ষাৎ পেয়েছেন, অর্থাৎ তা মেনে নিয়ে গ্রহণ করেছেন, তা নিয়ে সন্দেহে থেকো না। বাগাভী সুদ্দী থেকে একই কথা আনেন: মূসা সন্তুষ্ট মনে আল্লাহর কিতাব গ্রহণ করেছেন, তা নিয়ে সন্দেহ নয়। মাআরিফুল কুরআন এর কাছাকাছি আরেকটি ব্যাখ্যা উল্লেখ করে। সেখানে সর্বনাম ফিরে যায় কিতাবের দিকেই, অর্থাৎ কুরআনের দিকে: মূসাকে যেমন তাঁর কিতাব দেওয়া হয়েছিল, তেমনি নিজের কিতাব পাওয়া নিয়ে নবী ﷺ-এরও কোনো সন্দেহ থাকার কথা নয়। এই অর্থের পক্ষে গ্রন্থটি ২৭:৬ আয়াত দেখায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lord, and the Day",
          "bn": "রব, আর সেই দিন"
        },
        "p": [
          {
            "en": "A third direction reads the meeting as an encounter not between two prophets but with the Lord. Ibn Kathīr records, through at-Tabarānī from Ibn ʿAbbās, a reading of min liqāʾih as from Mūsā's meeting his Lord, mighty and majestic. Al-Qurtubī preserves yet another: do not be in doubt of meeting Mūsā on the Day of Resurrection, and you will indeed meet him there. Here the pronoun and the horizon shift together — from a night already passed to a Day still to come, or from a man to his Maker.",
            "bn": "তৃতীয় এক ধারার ব্যাখ্যায় সাক্ষাৎটা দুই নবীর মধ্যে নয়, রবের সঙ্গে। ইবন কাসীর তাবারানীর সূত্রে ইবন আব্বাস থেকে একটি ব্যাখ্যা আনেন: মিন লিক্বাইহি মানে মূসার তাঁর মহাপরাক্রমশালী ও মহিমান্বিত রবের সঙ্গে সাক্ষাৎ। কুরতুবী আরও একটি ব্যাখ্যা ধরে রেখেছেন: কিয়ামতের দিন মূসার সঙ্গে সাক্ষাৎ নিয়ে সন্দেহে থেকো না, সেখানে তুমি অবশ্যই তাঁর দেখা পাবে। এখানে সর্বনাম আর দিগন্ত দুটোই একসঙ্গে সরে যায়: পেরিয়ে যাওয়া এক রাত থেকে সামনে আসা এক দিনের দিকে, কিংবা এক মানুষ থেকে তাঁর স্রষ্টার দিকে।"
          },
          {
            "en": "Al-Qurtubī records one more, grammatically bolder. Some read a transposition in the passage, so that the clause belongs with the earlier words of the sūrah about the angel of death — say, the angel of death who is charged with you will take you — and the meeting is then the meeting with Allah after death, the clause sitting as a parenthesis between the giving of the Book and its being made a guide. On this view the doubt forbidden is doubt about the final return, not about any single encounter.",
            "bn": "কুরতুবী আরও একটি ব্যাখ্যা আনেন, ব্যাকরণের দিক থেকে যা আরও সাহসী। কেউ কেউ এখানে কথার আগে-পরে উল্টানো ধরেন। তাতে বাক্যাংশটি জুড়ে যায় সূরার আগের দিকে মৃত্যুর ফেরেশতা নিয়ে বলা কথার সঙ্গে: বলুন, তোমাদের দায়িত্বে নিযুক্ত মৃত্যুর ফেরেশতা তোমাদের জান কবজ করবেন। তখন সাক্ষাৎ মানে মৃত্যুর পর আল্লাহর সঙ্গে সাক্ষাৎ, আর বাক্যাংশটি কিতাব দেওয়া আর তাকে পথনির্দেশ বানানোর মাঝখানে বন্ধনীর মতো বসে থাকে। এই ব্যাখ্যায় যে সন্দেহ নিষেধ করা হয়েছে, তা শেষ প্রত্যাবর্তন নিয়ে, কোনো একটি নির্দিষ্ট সাক্ষাৎ নিয়ে নয়।"
          },
          {
            "en": "Four horizons, then, for one pronoun: the Prophet's meeting with Mūsā on the Isrāʾ, Mūsā's meeting with the Book, Mūsā's meeting with his Lord, and the believer's meeting with Allah at the end. The commentators record them side by side and do not force a single verdict, and this reflection follows them in that. What every reading shares is a command against doubt — whatever the meeting is, the verse was sent to still a wavering heart, not to feed its questions.",
            "bn": "তাহলে এক সর্বনামের চার দিগন্ত: ইসরার রাতে মূসার সঙ্গে নবী ﷺ-এর সাক্ষাৎ, কিতাবের সঙ্গে মূসার সাক্ষাৎ, রবের সঙ্গে মূসার সাক্ষাৎ, আর শেষে আল্লাহর সঙ্গে মুমিনের সাক্ষাৎ। তাফসীরকারেরা এগুলো পাশাপাশি রেখে দেন, কোনো একটি রায় চাপিয়ে দেন না। এই আলোচনাও সে পথেই চলে। সব ব্যাখ্যায় যা একই থাকে, তা হলো সন্দেহ না করার আদেশ। সাক্ষাৎ যা-ই হোক, আয়াতটি নাজিল হয়েছে টলমল হৃদয়কে স্থির করতে, তার প্রশ্নের খোরাক জোগাতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Harder, Rarer Reading",
          "bn": "কঠিন ও বিরল পাঠ"
        },
        "p": [
          {
            "en": "Al-Hasan al-Baṣrī read the clause in a way that turns it into open consolation. On his reading the pronoun hangs on an unspoken antecedent, and the meaning is: just as Mūsā was given the Book and was then harmed and belied, do not be in doubt that what met him will meet you. The pain inflicted on Mūsā is the thing not to be doubted. Ma'arif al-Qur'an carries the same from al-Hasan: let the Prophet ﷺ expect the treatment his predecessors met, count it the way of the prophets, and endure.",
            "bn": "হাসান বসরি বাক্যটা এমনভাবে পড়েন যা একে খোলাখুলি সান্ত্বনায় বদলে দেয়। তাঁর পাঠে সর্বনামটা একটা উহ্য পূর্বপদের উপর ঝুলে থাকে, আর অর্থ দাঁড়ায়: মূসাকে যেমন কিতাব দেওয়া হয়েছিল, এরপর তাঁকে কষ্ট দেওয়া হয়েছিল ও মিথ্যুক বলা হয়েছিল, তেমনি সন্দেহে থেকো না যে তাঁর যা হয়েছিল তা তোমারও হবে। মূসার উপর চাপানো সেই যন্ত্রণাই হলো সেই জিনিস, যা নিয়ে সন্দেহ করা যাবে না। মাআরিফুল কুরআন হাসান থেকে একই কথা আনে: নবী ﷺ যেন তাঁর পূর্বসূরিদের পাওয়া আচরণেরই প্রত্যাশা রাখেন, একে নবীদের রীতি হিসেবে গণ্য করেন, আর ধৈর্য ধরেন।"
          },
          {
            "en": "Al-Qurtubī does not let this reading pass unmarked. He reports an-Naḥḥās judging it gharīb — odd, out of the ordinary — and noting that it comes by way of ʿAmr ibn ʿUbayd. The caution matters: a meaning can be spiritually rich and still stand on a thin chain, and a careful reader keeps the two apart. Its comfort, though, lies close to the sūrah's drift. The verses around it answer men who turn from the signs; a messenger who meets the same turning is told that he walks a long and honored road.",
            "bn": "কুরতুবী এই ব্যাখ্যাটি মন্তব্য ছাড়া ছেড়ে দেন না। তিনি নাহহাসের কথা আনেন, যিনি একে গারীব বলেছেন, অর্থাৎ অদ্ভুত, প্রচলিত ধারার বাইরে। নাহহাস আরও বলেছেন, এটি এসেছে আমর ইবন উবাইদের সূত্রে। এই সতর্কতা জরুরি। কোনো অর্থ আধ্যাত্মিকভাবে সমৃদ্ধ হয়েও দুর্বল সূত্রের উপর দাঁড়িয়ে থাকতে পারে, আর সতর্ক পাঠক দুটোকে আলাদা রাখেন। তবু এর সান্ত্বনা সূরার মূল সুরের খুব কাছাকাছি। আশপাশের আয়াতগুলো তাদের জবাব দেয়, যারা নিদর্শন থেকে মুখ ফিরিয়ে নেয়। যে রাসূলকে একই রকম মুখ ফেরানোর মুখোমুখি হতে হয়, তাঁকে বলা হচ্ছে: তিনি এক দীর্ঘ ও সম্মানিত পথে হাঁটছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen on the Night Journey",
          "bn": "মিরাজের রাতে দেখা"
        },
        "p": [
          {
            "en": "The Isrāʾ reading rests on a sound narration. Al-Bukhārī records in his Ṣaḥīḥ, from Ibn ʿAbbās, that the Prophet ﷺ said: On the night of my ascent I saw Mūsā, a tall brown-skinned man with curly hair, as if from the men of Shanūʾah; and I saw ʿĪsā, of medium build, between red and white, with lank hair; and I saw Mālik the keeper of the Fire, and the Dajjāl — among the signs Allah showed him. The report then recites our verse: so be not in doubt of meeting him.",
            "bn": "ইসরার পাঠটা একটি সহীহ বর্ণনার উপর দাঁড়ানো। বুখারী তাঁর সহীহ-তে ইবন আব্বাস থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: আমার মিরাজের রাতে আমি মূসাকে দেখলাম, দীর্ঘদেহী বাদামি রঙের কোঁকড়া চুলের একজন মানুষ, যেন শানূআ গোত্রের লোকদের মতো; আর ঈসাকে দেখলাম মাঝারি গড়নের, লাল আর সাদার মাঝামাঝি রঙের, সোজা চুলের; আর দেখলাম জাহান্নামের রক্ষক মালিককে, আর দাজ্জালকে — এসব নিদর্শনের মধ্যে যা আল্লাহ তাঁকে দেখিয়েছিলেন। এরপর বর্ণনায় আমাদের এই আয়াত পড়া হয়: কাজেই তাঁর সাক্ষাৎ নিয়ে সন্দেহে থেকো না।"
          },
          {
            "en": "Because the Companion who transmits the verse's meaning is the same who transmits the vision, the two lock together: Ibn ʿAbbās reads min liqāʾih as the meeting with Mūsā, and al-Bukhārī's ḥadīth shows that meeting taking place. Al-Baghawī also reports, from Anas, that on the Night Journey the Prophet ﷺ saw Mūsā praying in his grave, and the known account of the Ascent has them meet in the heavens over the matter of the prayers. The sound narration of al-Bukhārī is the backing the first reading has; the other readings rest on grammar and sense rather than on a report like it.",
            "bn": "আয়াতের অর্থ যে সাহাবী বর্ণনা করেন, দৃশ্যটিও তিনিই বর্ণনা করেন। তাই দুটি একসঙ্গে মিলে যায়: ইবন আব্বাস মিন লিক্বাইহি পড়েন মূসার সঙ্গে সাক্ষাৎ অর্থে, আর বুখারীর হাদিস দেখায় সেই সাক্ষাৎ সত্যিই ঘটেছে। বাগাভী আনাস থেকেও বর্ণনা করেন যে, ইসরার রাতে নবী ﷺ মূসাকে তাঁর কবরে নামাজ পড়তে দেখেছেন। আর মিরাজের প্রসিদ্ধ বিবরণে আসমানে নামাজের বিষয় নিয়ে তাঁদের দেখা হয়। প্রথম ব্যাখ্যার পেছনে আছে বুখারীর এই সহীহ বর্ণনা। বাকি ব্যাখ্যাগুলো এমন কোনো বর্ণনার উপর নয়, দাঁড়িয়ে আছে ব্যাকরণ আর অর্থের যুক্তির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Guide for His People",
          "bn": "তাঁর জাতির পথপ্রদর্শক"
        },
        "p": [
          {
            "en": "The verse ends: wa-jaʿalnāhu hudan li-banī Isrāʾīl — and We made it a guidance for the Children of Israel. The pronoun hu carries two readings. Al-Qurtubī gives both: on Qatādah's, We made Mūsā a guidance, a right-guide his people reach the truth by following; on al-Ḥasan's, We made the Book a guidance. Ibn Kathīr takes it as the Book We gave him, and as-Saʿdī the same — the Scripture given to Mūsā, by which they are guided in the roots of their religion, its branches and its laws suited to that age.",
            "bn": "আয়াত শেষ হয়: ওয়া জাআলনাহু হুদাল লিবানী ইসরাঈল — আর আমি তা বানী ইসরাঈলের জন্য পথপ্রদর্শক করেছিলাম। হু সর্বনামটি দুটি পাঠ বহন করে। কুরতুবী দুটোই দেন: কাতাদার পাঠে আমি মূসাকে পথপ্রদর্শক করেছি, এমন এক দিশারি যাঁকে অনুসরণ করে তাঁর জাতি সত্যে পৌঁছায়; হাসানের পাঠে আমি কিতাবকে পথপ্রদর্শক করেছি। ইবন কাসীর একে নেন আমি তাঁকে যে কিতাব দিয়েছি সেই অর্থে, আর সাদীও তাই। মূসাকে দেওয়া কিতাব, যা দিয়ে তারা তাদের দ্বীনের মূল, শাখা আর সেই যুগের উপযোগী বিধানে পথ পায়।"
          },
          {
            "en": "Ibn Kathīr links the clause to its twin in Sūrat al-Isrāʾ: And We gave Mūsā the Scripture and made it a guidance for the Children of Israel — take none but Me as trustee (17:2). The Torah, in its time and for its people, was real guidance from Allah, and the verse honors it as such. It is said with care here: this is not a verse about a people's failing but about a Book's mercy. It licenses nothing against any living community, and it is no ground to disparage the Jews or the Scripture given through Mūsā.",
            "bn": "ইবন কাসীর বাক্যটিকে সূরা ইসরার যমজ আয়াতের সঙ্গে মেলান: আর আমি মূসাকে কিতাব দিয়েছি এবং তা বানী ইসরাঈলের জন্য পথপ্রদর্শক করেছি, আমাকে ছাড়া আর কাউকে কর্মবিধায়ক গ্রহণ কোরো না (১৭:২)। তাওরাত, তার সময়ে আর তার জাতির জন্য, আল্লাহর পক্ষ থেকে প্রকৃত পথপ্রদর্শন ছিল, আর আয়াত সেটাকে সেভাবেই সম্মান দেয়। এখানে কথাটা সাবধানে বলা দরকার: এটি কোনো জাতির ব্যর্থতার আয়াত নয়, এক কিতাবের রহমতের আয়াত। এটি কোনো জীবিত সম্প্রদায়ের বিরুদ্ধে কিছুর অনুমতি দেয় না, আর ইহুদি জাতি কিংবা মূসার মাধ্যমে দেওয়া কিতাবকে হেয় করার কোনো ভিত্তিও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Doubt It Removes",
          "bn": "যে সন্দেহ দূর হয়"
        },
        "p": [
          {
            "en": "Set side by side, the readings point one way. A Book was given, a prophet was met or will be met, a Lord will be encountered, a people were guided — and across all of it the single imperative is: do not doubt. The verse does not argue the doubter out of his questions. It reminds him that the ground under his feet is old. What Allah has settled in the past He does not reopen for the mood of a present hour, and a believer's certainty is meant to rest on that settled past.",
            "bn": "পাশাপাশি রাখলে সব ব্যাখ্যা একই দিকে ইশারা করে। একটি কিতাব দেওয়া হলো, এক নবীর সঙ্গে সাক্ষাৎ হলো বা হবে, রবের সঙ্গে সাক্ষাৎ হবে, এক জাতি পথ পেল। আর এ সবকিছুর ভেতর দিয়ে একটাই আদেশ: সন্দেহ কোরো না। আয়াতটি তর্ক করে সন্দেহকারীর প্রশ্ন মেটাতে বসে না। বরং মনে করিয়ে দেয়, তার পায়ের নিচের মাটি অনেক পুরনো। আল্লাহ অতীতে যা মীমাংসা করে দিয়েছেন, এই মুহূর্তের মেজাজের জন্য তিনি তা আবার খোলেন না। মুমিনের নিশ্চয়তা দাঁড়ানোর কথা সেই মীমাংসিত অতীতের উপরেই।"
          },
          {
            "en": "That is the reflection the verse presses. When conviction thins — not because the evidence changed but because the day was heavy — the cure is not to re-litigate what was long ago decided, but to stand where the prophets stood. Mūsā was given a Book and was belied; so was the one who came after him; so may anyone be who carries the truth into a resisting room. The pattern is honored and the outcome is sure. Do not be in doubt is, in the end, a mercy: a hand laid on a wavering heart.",
            "bn": "এই ভাবনার দিকেই আয়াতটি ঠেলে দেয়। কখনো বিশ্বাস পাতলা হয়ে আসে, প্রমাণ বদলেছে বলে নয়, দিনটা ভারী গেছে বলে। তখন ওষুধ হলো অনেক আগে মীমাংসা হয়ে যাওয়া বিষয়ে নতুন করে মামলা না তোলা, বরং নবীরা যেখানে দাঁড়িয়েছিলেন সেখানে গিয়ে দাঁড়ানো। মূসাকে কিতাব দেওয়া হয়েছিল, আর তাঁকে মিথ্যুক বলা হয়েছিল। তাঁর পরে যিনি এলেন, তাঁর বেলায়ও তাই হলো। যে কেউ সত্য নিয়ে বিরোধী লোকদের সামনে দাঁড়ায়, তার বেলায়ও তা-ই হতে পারে। এই ধারা সম্মানের, আর পরিণতি নিশ্চিত। 'সন্দেহে থেকো না' কথাটি শেষ পর্যন্ত এক রহমত: টলমল হৃদয়ের উপর রাখা একটি হাত।"
          }
        ]
      }
    ]
  },
  "32:24": {
    "sections": [
      {
        "h": {
          "en": "From Among Them, Leaders",
          "bn": "তাদের ভেতর থেকেই নেতা"
        },
        "p": [
          {
            "en": "Wa-ja'alna minhum a'immatan yahduna bi-amrina: and We made from among them leaders who guide by Our command. Then comes their patience, and then wa-kanu bi-ayatina yuqinun, and they were certain of Our signs. The verse just before, 32:23, spoke of the Book given to Musa (AS) and of guidance for the Children of Israel. At-Tabari, al-Baghawi and al-Muyassar explain from among them as from the Children of Israel.",
            "bn": "ওয়া জাআলনা মিনহুম আইম্মাতাই ইয়াহদূনা বিআমরিনা: আর আমি তাদের মধ্য থেকে এমন নেতা বানিয়েছিলাম, যারা আমার নির্দেশে পথ দেখাত। এরপর আসে তাদের সবরের কথা। তারপর ওয়া কানূ বিআয়াতিনা ইউকিনূন: আর আমার আয়াতসমূহে তাদের ইয়াকীন ছিল। ঠিক আগের আয়াত ৩২:২৩-এ ছিল মূসা (আঃ)-কে দেওয়া কিতাব আর বনী ইসরাঈলের হেদায়েতের কথা। তাবারী, বাগাভী ও মুয়াসসার তিনটিতেই 'তাদের মধ্য থেকে' মানে বনী ইসরাঈলের মধ্য থেকে।"
          },
          {
            "en": "As-Sa'di reads the two verses as one picture. The Book sent down to them was guidance, he says, and those of them who believed in it were of two kinds: leaders who guide by Allah's command, and followers who are guided through them. The first kind he places in the rank of the siddiqin, the highest after prophethood and messengership. The second kind he calls muhtadun, guided. Someone who leads nobody and follows good guidance faithfully is already inside this picture.",
            "bn": "সা'দী দুই আয়াতকে একটি ছবি হিসেবে পড়েন। তিনি বলেন, তাদের কাছে নাযিল হওয়া কিতাবটি ছিল হেদায়েত, আর তাদের মধ্যে যারা তাতে ঈমান এনেছিল তারা দুই দলের। একদল নেতা, যারা আল্লাহর নির্দেশে পথ দেখায়। আরেক দল অনুসারী, যারা তাদের মাধ্যমে পথ পায়। প্রথম দলকে তিনি রাখেন সিদ্দীকদের মর্যাদায়, নবুওয়াত ও রিসালাতের পরেই যার স্থান। দ্বিতীয় দলকে তিনি বলেন মুহতাদূন, হেদায়েতপ্রাপ্ত। যে কাউকে নেতৃত্ব দেয় না, শুধু ভালো পথনির্দেশ মন দিয়ে মেনে চলে, সেও এই ছবির ভেতরেই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Followed in Good or Ill",
          "bn": "ভালোতেও ইমাম, মন্দেও ইমাম"
        },
        "p": [
          {
            "en": "A'immah is the plural of imam, and at-Tabari begins with the plain sense: an imam is whoever is followed, in good or in evil. Here, he explains, it means that Allah made from among them leaders in good, who are followed and by whose guidance people are guided. He supports this with Qatada's gloss, heads in good. Al-Qurtubi says leaders and models whom people follow in their religion.",
            "bn": "আইম্মাহ শব্দটি ইমামের বহুবচন। তাবারী শুরু করেন সোজা অর্থ দিয়ে: ইমাম সে-ই, যার অনুসরণ করা হয়, ভালো কাজে হোক বা মন্দ কাজে। তাঁর ব্যাখ্যায় এখানে উদ্দেশ্য হলো, আল্লাহ তাদের মধ্য থেকে কল্যাণের নেতা বানিয়েছিলেন, যাদের অনুসরণ করা হয় এবং যাদের দেখানো পথে মানুষ চলে। এর সমর্থনে তিনি কাতাদার ব্যাখ্যা আনেন: কল্যাণের কাজে প্রধান। কুরতুবী বলেন, এমন নেতা ও আদর্শ, দ্বীনের ব্যাপারে মানুষ যাদের অনুসরণ করে।"
          },
          {
            "en": "The Qur'an uses the word both ways. In 28:41 there are imams who call to the Fire, and the reflection on 28:41 and 28:42 sets the two kinds side by side. In 21:73 the same three words as here, a'immatan yahduna bi-amrina, describe Ibrahim, Ishaq and Ya'qub (AS), and there the verse goes on to the good deeds revealed to them. Here it goes on to patience and certainty.",
            "bn": "কুরআনে শব্দটি দুভাবেই এসেছে। ২৮:৪১ আয়াতে আছে এমন ইমাম, যারা আগুনের দিকে ডাকে। ২৮:৪১ ও ২৮:৪২ আয়াতের আলোচনায় দুই রকম ইমামকে পাশাপাশি রাখা হয়েছে। আবার ২১:৭৩ আয়াতে হুবহু এখানকার তিনটি শব্দ, আইম্মাতাই ইয়াহদূনা বিআমরিনা, এসেছে ইবরাহীম, ইসহাক ও ইয়াকূব (আঃ)-এর বেলায়। সেখানে এর পরে আছে তাঁদের কাছে ওহী করা নেক আমলের কথা, আর এখানে আছে সবর ও ইয়াকীন।"
          }
        ]
      },
      {
        "h": {
          "en": "Prophets, or Those Who Followed",
          "bn": "নবীগণ, নাকি তাঁদের অনুসারী"
        },
        "p": [
          {
            "en": "Who were they? Al-Baghawi says the prophets who were among them, and then reports that Qatada said the followers of the prophets. Al-Qurtubi reports it the other way round: it was said that the prophets are meant, and Qatada said so; and it was said that the jurists and scholars are meant. So the reports about Qatada differ, and he is named on both sides. The report at-Tabari gives from Qatada through his own chain says only heads in good, and does not say which. The question stays open here.",
            "bn": "কারা ছিলেন তাঁরা? বাগাভী বলেন, তাদের মধ্যে যে নবীগণ ছিলেন তাঁরা। এরপর জানান, কাতাদা বলেছেন নবীদের অনুসারীরা। কুরতুবীর বর্ণনা উল্টো: বলা হয়েছে, উদ্দেশ্য নবীগণ, আর কাতাদা এ কথাই বলেছেন। আবার বলা হয়েছে, উদ্দেশ্য ফকীহ ও আলেমগণ। অর্থাৎ কাতাদার মত নিয়ে বর্ণনা দুই রকম, তাঁর নাম দুই পক্ষেই পাওয়া যাচ্ছে। তাবারী নিজের সনদে কাতাদা থেকে যা এনেছেন তাতে আছে শুধু 'কল্যাণের কাজে প্রধান', কারা তা বলা নেই। প্রশ্নটি তাই এখানে খোলাই রইল।"
          },
          {
            "en": "As-Sa'di says scholars of the revealed law and of the ways of guidance, guided in themselves, who guide others with that same guidance. Ma'arif al-Qur'an, whose comment covers 32:24 to 32:26, speaks of religious leadership given to some of the sages of the Children of Israel. Al-Muyassar says guides and callers to good. Ibn Kathir says they guided to the truth, called to good, enjoined right and forbade wrong.",
            "bn": "সা'দী বলেন, তাঁরা শরীয়ত ও হেদায়েতের পথ জানা আলেম। তাঁরা নিজেরা হেদায়েতপ্রাপ্ত, আর সেই হেদায়েত দিয়েই অন্যকে পথ দেখান। মাআরিফুল কুরআনের আলোচনাটি ৩২:২৪ থেকে ৩২:২৬ পর্যন্ত একসঙ্গে। সেখানে আছে, বনী ইসরাঈলের কিছু মনীষীকে দ্বীনি নেতৃত্ব দেওয়া হয়েছিল। মুয়াসসার বলে, তাঁরা পথপ্রদর্শক ও কল্যাণের দিকে আহ্বানকারী। ইবন কাসীর বলেন, তাঁরা সত্যের পথ দেখাতেন, ভালোর দিকে ডাকতেন, সৎ কাজের আদেশ দিতেন আর অসৎ কাজে নিষেধ করতেন।"
          },
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to this verse itself. A general narration in Sahih al-Bukhari (3455), from Abu Hurayra (RA), says that prophets led the Children of Israel one after another, and that there is none after him ﷺ; its wording is in the reflection on 2:40. It does not tell us whom this verse means, so both views stand.",
            "bn": "এখানে পড়া কোনো তাফসীরে এই আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেওয়া হয়নি। সহীহ বুখারীতে (৩৪৫৫) আবু হুরায়রা (রাঃ) থেকে একটি সাধারণ বর্ণনা আছে: বনী ইসরাঈলকে একের পর এক নবী নেতৃত্ব দিয়েছেন, আর নবী ﷺ-এর পরে কোনো নবী নেই। তার শব্দগুলো আছে ২:৪০ আয়াতের আলোচনায়। তবে এই আয়াতে কারা উদ্দেশ্য, তা এ থেকে জানা যায় না। তাই দুটি মতই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission and Support to Guide",
          "bn": "পথ দেখানোর অনুমতি ও শক্তি"
        },
        "p": [
          {
            "en": "Yahduna bi-amrina, they guide by Our command. At-Tabari explains it as guiding their followers, and those who accept from them, by Our leave to them for that and by Our strengthening them for it. Al-Qurtubi explains guiding as calling people to Our obedience, and by Our command as meaning that We commanded them to do so. Then he adds a second reading under it was said: they guide people to Our religion.",
            "bn": "ইয়াহদূনা বিআমরিনা: তারা আমার নির্দেশে পথ দেখায়। তাবারীর ব্যাখ্যায়, তারা পথ দেখায় নিজেদের অনুসারীদের আর যারা তাদের কথা গ্রহণ করে তাদের। সেটা করে আল্লাহর দেওয়া অনুমতিতে এবং এ কাজে তাঁর জোগানো শক্তিতে। কুরতুবীর মতে পথ দেখানো মানে মানুষকে আল্লাহর আনুগত্যের দিকে ডাকা, আর 'আমার নির্দেশে' মানে আমি তাদের এ কাজের হুকুম দিয়েছি। এরপর 'বলা হয়েছে' বলে তিনি আরেকটি অর্থ আনেন: তারা মানুষকে আমার দ্বীনের পথ দেখায়।"
          },
          {
            "en": "The reflection on 21:73 shows at-Tabari reading the same phrase there as Allah's commanding them to guide. Here he dwells on the help that comes with the task, leave to begin it and strength to carry it. His words those who accept from them hold a quiet limit too, as we read them: whether another heart accepts is not in the guide's hands.",
            "bn": "২১:৭৩ আয়াতের আলোচনায় দেখা যায়, একই কথাকে তাবারী সেখানে পড়েছেন পথ দেখানোর জন্য আল্লাহর হুকুম হিসেবে। এখানে তিনি জোর দেন কাজের সঙ্গে আসা সাহায্যের ওপর: শুরু করার অনুমতি, আর চালিয়ে যাওয়ার শক্তি। আর তাঁর 'যারা তাদের কথা গ্রহণ করে' কথাটিতে আমরা একটা নীরব সীমারেখাও দেখি। আরেকজনের মন তা নেবে কি না, সেটা পথপ্রদর্শকের হাতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamma Sabaru, Lima Sabaru",
          "bn": "লাম্মা সাবারূ, লিমা সাবারূ"
        },
        "p": [
          {
            "en": "The clause on patience has two recitations. At-Tabari gives lamma sabaru, with a doubled mim, to the reciters of Madinah and Basra in general and some of Kufa; it means when they were patient. He gives lima sabaru to the reciters of Kufa in general; it means for their patience, because of it. Al-Baghawi names Hamza and al-Kisa'i for lima and says the rest read lamma. Al-Qurtubi, for lima, names Yahya, Hamza, al-Kisa'i, Khalaf, and Ruways from Ya'qub, and says Abu 'Ubayd chose it. Both explain the two forms as at-Tabari does.",
            "bn": "সবরের অংশটির দুটি কিরাআত আছে। তাবারী জানান, মদীনা ও বসরার সাধারণ কারীগণ আর কুফার কেউ কেউ পড়েছেন লাম্মা সাবারূ, মীমে তাশদীদ দিয়ে। অর্থ: যখন তারা সবর করেছিল। আর কুফার সাধারণ কারীগণ পড়েছেন লিমা সাবারূ। অর্থ: তাদের সবরের জন্য, সবরের কারণে। বাগাভী লিমা পাঠে নাম নেন হামযা ও কিসাঈর, আর বলেন বাকিরা পড়েছেন লাম্মা। কুরতুবী লিমা পাঠে নাম নেন ইয়াহইয়া, হামযা, কিসাঈ, খালাফ আর ইয়াকূব থেকে রুওয়াইসের, এবং জানান যে আবু উবাইদ এটি বেছে নিয়েছেন। দুই পাঠের অর্থ দুজনই তাবারীর মতোই বলেন।"
          },
          {
            "en": "At-Tabari does not choose. They are two well-known recitations, he says, close in meaning, and whoever recites either one is correct. One points to a time and the other to a cause. Heard together they answer when these people were raised, and why; that is our own reflection, not a commentator's. Whoever hears the less familiar form in prayer has heard the Qur'an, not a mistake.",
            "bn": "তাবারী দুটির একটিকে বেছে নেন না। তিনি বলেন, দুটিই সুপরিচিত কিরাআত, অর্থে কাছাকাছি, আর যে যেটিই পড়ুক সে ঠিক পড়েছে। একটি বোঝায় সময়, অন্যটি কারণ। পাশাপাশি শুনলে দুটি পাঠ একই মানুষদের নিয়ে দুটি প্রশ্নের জবাব দেয়: কখন তাঁদের ওপরে তোলা হলো, আর কেন। এটা অবশ্য আমাদের ভাবনা, কোনো তাফসীরকারের সিদ্ধান্ত নয়। কারও নামাযে কম চেনা পাঠটি কানে এলে বুঝবেন, কুরআনই শুনছেন, ভুল কিছু নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Held to Duty, Held From Dunya",
          "bn": "হুকুমে অটল, দুনিয়ার টানে সংযত"
        },
        "p": [
          {
            "en": "Patient with what? The verse leaves it unsaid, and the commentators fill it in. Ibn Kathir: with Allah's commands, with leaving what He forbade, and with believing His messengers and following what they brought. Al-Muyassar adds calling to Allah and bearing harm in His path. Al-Baghawi says patient upon their religion and upon the affliction from their enemy in Egypt; al-Qurtubi, upon religion and affliction. As-Sa'di's list begins somewhere quieter: patience with learning and with teaching, then with calling to Allah and the harm met there.",
            "bn": "সবর কিসের ওপর? আয়াত তা বলে দেয়নি, তাফসীরকারেরা বলেছেন। ইবন কাসীর: আল্লাহর হুকুম মানায়, তাঁর নিষেধ করা কাজ ছাড়ায়, আর রাসূলদের বিশ্বাস করে তাঁদের আনা বিষয় মেনে চলায়। মুয়াসসার যোগ করে আল্লাহর দিকে ডাকা আর তাঁর পথে কষ্ট সওয়ার কথা। বাগাভী বলেন, নিজেদের দ্বীনের ওপর এবং মিসরে শত্রুর দেওয়া বিপদের ওপর সবর। কুরতুবী বলেন, দ্বীন ও বিপদের ওপর। সা'দীর তালিকা শুরু হয় আরও নিরিবিলি জায়গা থেকে: শেখা ও শেখানোয় সবর, তারপর আল্লাহর দিকে ডাকা আর সে পথে পাওয়া কষ্টে সবর।"
          },
          {
            "en": "A second line of readings looks at what they held back from. Ibn Kathir reports from Qatada and Sufyan, and likewise from al-Hasan ibn Salih, that they were patient in keeping away from the world. Al-Qurtubi carries that meaning as a second view. At-Tabari joins the two in his paraphrase: they were patient in Our obedience and turned themselves away from the pleasures and desires of the world. Sufyan drew the lesson: that is how these people were, and a man should not be an imam who is followed until he guards himself from the world.",
            "bn": "আরেক ধারার ব্যাখ্যা দেখে, তারা কী থেকে নিজেদের সামলে রেখেছিল। ইবন কাসীর কাতাদা ও সুফিয়ান থেকে, আর একইভাবে হাসান ইবন সালিহ থেকে বর্ণনা করেন: তারা দুনিয়া থেকে দূরে থাকায় সবর করেছিল। কুরতুবী এ অর্থটি দ্বিতীয় মত হিসেবে আনেন। তাবারী নিজের ভাষ্যে দুটিকে মেলান: তারা আল্লাহর আনুগত্যে সবর করেছিল এবং দুনিয়ার ভোগ আর কামনা থেকে মন ফিরিয়ে নিয়েছিল। সুফিয়ান এখান থেকে শিক্ষাটা টানেন: এই মানুষগুলো এমনই ছিলেন, আর কোনো লোক নিজেকে দুনিয়া থেকে বাঁচিয়ে না চলা পর্যন্ত অনুসরণীয় ইমাম হওয়ার যোগ্য নয়।"
          },
          {
            "en": "Ibn Kathir also relates that Sufyan was asked about a saying of 'Ali (RA), that patience stands to faith as the head stands to the body. This verse is quoted there, and his answer plays on the word: since they took hold of the head of the matter, they became heads. Ma'arif al-Qur'an explains patience here as staying firm on Allah's injunctions and holding the desiring self in check.",
            "bn": "ইবন কাসীর আরও বর্ণনা করেন, সুফিয়ানকে জিজ্ঞেস করা হলো আলী (রাঃ)-এর একটি কথা নিয়ে: দেহের জন্য মাথা যেমন, ঈমানের জন্য সবর তেমন। সেখানে এই আয়াতটি পড়া হয়, আর তাঁর জবাবে আছে 'মাথা' শব্দের খেলা: তারা যখন আসল বিষয়ের মাথাটা ধরল, তখন নিজেরাই হয়ে গেল মাথা। মাআরিফুল কুরআনের ব্যাখ্যায় এখানে সবর মানে আল্লাহর বিধানে অটল থাকা আর নফসের চাওয়াকে লাগাম দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Sure Because They Had Learned",
          "bn": "শিখেছিল বলেই এত নিশ্চিত"
        },
        "p": [
          {
            "en": "Wa-kanu bi-ayatina yuqinun. At-Tabari: they were people of certainty in what Our proofs had pointed them to, people who affirmed the truth that had become clear to them, and who believed in Our messengers and the verses of Our Book. As-Sa'di defines the certainty itself as complete knowledge that makes action necessary. They learned soundly, took each question from its evidence, and kept learning and weighing many proofs until they reached it. On his account, the road to certainty is study.",
            "bn": "ওয়া কানূ বিআয়াতিনা ইউকিনূন। তাবারী বলেন, আল্লাহর প্রমাণগুলো যেদিকে পথ দেখিয়েছিল তাতে তাদের ইয়াকীন ছিল, যে সত্য তাদের কাছে স্পষ্ট হয়েছিল তা তারা মেনে নিয়েছিল, আর ঈমান রেখেছিল তাঁর রাসূলদের ওপর ও তাঁর কিতাবের আয়াতের ওপর। সা'দী ইয়াকীনের সংজ্ঞা দেন: পূর্ণ জ্ঞান, যা আমল করতে বাধ্য করে। তারা সঠিকভাবে শিখেছে, প্রতিটি বিষয় নিয়েছে তার দলীল থেকে, আর শিখতে শিখতে, একের পর এক দলীল যাচাই করতে করতে সেখানে পৌঁছেছে। তাঁর কথায় ইয়াকীনের রাস্তা হলো শেখা।"
          },
          {
            "en": "He closes with a line that Ibn Kathir also carries, from some of the scholars: through patience and certainty, leadership in the religion is reached. Ibn Kathir passes on another saying, from Sufyan through Waki': the religion cannot do without knowledge, as the body cannot do without bread. Bread is a daily need, so to us the image suggests small portions taken regularly: a verse understood today, a doubt taken to someone who knows. Having doubts, or losing patience, shuts nobody out; as-Sa'di's leaders arrived by learning.",
            "bn": "শেষে তিনি এমন একটি কথা বলেন, যা ইবন কাসীরও কিছু আলেমের বরাতে এনেছেন: সবর ও ইয়াকীন দিয়েই দ্বীনের নেতৃত্বে পৌঁছা যায়। এর পাশে ইবন কাসীর ওয়াকী'র সূত্রে সুফিয়ানের আরেকটি কথা আনেন: দেহের যেমন রুটি ছাড়া চলে না, দ্বীনের তেমনি জ্ঞান ছাড়া চলে না। রুটি রোজকার দরকার। ছবিটা তাই আমাদের মনে করিয়ে দেয় নিয়মিত অল্প অল্প নেওয়ার কথা: আজ একটি আয়াত বোঝা, মনের খটকাটা জানেন এমন কারও কাছে নিয়ে যাওয়া। মনে সন্দেহ এলে বা সবর হারালে কারও জন্য দরজা বন্ধ হয়ে যায় না। সা'দীর বর্ণনার নেতারাও শিখতে শিখতেই পৌঁছেছিলেন।"
          },
          {
            "en": "Ma'arif al-Qur'an pairs the two qualities with practice and knowledge: patience is perfection in deeds, certainty is perfection in knowing. It then notices the order: patience is named first, though knowledge usually comes before practice. It takes a strong hint from that: knowledge with no matching practice carries no weight with Allah. As-Sa'di's definition of certainty, knowledge that makes action necessary, points the same way.",
            "bn": "মাআরিফুল কুরআন গুণ দুটিকে মেলায় আমল আর ইলমের সঙ্গে: সবর হলো আমলের পূর্ণতা, ইয়াকীন ইলমের পূর্ণতা। তারপর নজর দেয় ক্রমের দিকে। সাধারণত আগে আসে ইলম, পরে আমল, অথচ এখানে সবরের নামই আগে। এতে মাআরিফুল কুরআন জোরালো ইঙ্গিত দেখে: যে ইলমের সঙ্গে আমল নেই, আল্লাহর কাছে তার কোনো মূল্য নেই। সা'দীর সংজ্ঞাও সেদিকেই যায়: ইয়াকীন এমন জ্ঞান, যা আমল করতে বাধ্য করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Station Kept by Keeping On",
          "bn": "যে মর্যাদা ধরে রাখতে হয়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads a warning in the same clause. When they were patient there were leaders among them; then, when they altered and twisted the words, that station was taken from them and their hearts became hard. He then recalls 45:16 and 45:17, the favours given to the Children of Israel and the differing that came only after knowledge. The reflection on 45:17 follows that story. On his reading the rank rested on qualities, and did not outlast them.",
            "bn": "ইবন কাসীর একই অংশে একটি সতর্কবার্তাও পড়েন। যখন তারা সবর করেছিল, তখন তাদের মধ্যে নেতা ছিলেন। পরে যখন তারা কালামকে বদলাল ও বিকৃত করল, তখন সেই মর্যাদা তাদের কাছ থেকে নিয়ে নেওয়া হলো, আর তাদের অন্তর শক্ত হয়ে গেল। এরপর তিনি মনে করান ৪৫:১৬ ও ৪৫:১৭: বনী ইসরাঈলকে দেওয়া নেয়ামত, আর জ্ঞান আসার পরেই তাদের মতভেদ। সেই কাহিনি আছে ৪৫:১৭ আয়াতের আলোচনায়। তাঁর ব্যাখ্যায় মর্যাদা দাঁড়িয়ে ছিল কিছু গুণের ওপর, গুণ চলে যাওয়ার পর তা আর থাকেনি।"
          },
          {
            "en": "The verse itself is praise: it honours people from the Children of Israel. What Ibn Kathir adds describes some people of a past age. Neither licenses insult, suspicion or harm against any living person or community, Jews today included, and the verse names no living person or group as leaders. The warning is for whoever holds a Book now: having once been worth following does not keep anyone so for ever.",
            "bn": "আয়াতটি নিজে প্রশংসা। এটি বনী ইসরাঈলেরই কিছু মানুষকে সম্মান দেয়। ইবন কাসীর যা যোগ করেন, তা অতীত যুগের কিছু মানুষের বর্ণনা। এর কোনোটিই আজকের কোনো মানুষ বা সম্প্রদায়কে অপমান, সন্দেহ বা ক্ষতি করার অনুমতি দেয় না, আজকের ইহুদিদেরও নয়। আর আজকের কোনো ব্যক্তি বা দলকে আয়াতটি নেতা বলে ঘোষণাও করে না। সতর্কবার্তাটা তার জন্য, যার হাতে এখন কিতাব আছে। একসময় অনুসরণের যোগ্য ছিলেন বলেই কেউ চিরকাল যোগ্য থাকেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient, and Free to Leave",
          "bn": "সবর মানে পড়ে থাকা নয়"
        },
        "p": [
          {
            "en": "Nothing here tells anyone to stay where they are being harmed. This is our own reflection, drawn from two other verses. Al-Baghawi's reading places the patience in Egypt, under an enemy's affliction. Yet Musa and Harun (AS) were sent to ask that the Children of Israel be let go and not tormented (20:47), and Musa (AS) was told to travel with them by night (20:77). They were patient, and they left. So this verse must not be used to hold a person in a violent home or a cruel job. Seeking help, safety and a lawful remedy can itself be done patiently.",
            "bn": "যেখানে ক্ষতি হচ্ছে সেখানেই থেকে যেতে এ আয়াত কাউকে বলে না। এটি আমাদের নিজেদের ভাবনা, অন্য দুটি আয়াত থেকে নেওয়া। বাগাভীর ব্যাখ্যায় এই সবর ছিল মিসরে, শত্রুর দেওয়া বিপদের মধ্যে। অথচ মূসা ও হারূন (আঃ)-কে পাঠানো হয়েছিল এই দাবি নিয়ে যে বনী ইসরাঈলকে যেতে দেওয়া হোক, তাদের যেন কষ্ট দেওয়া না হয় (২০:৪৭)। আর মূসা (আঃ)-কে বলা হয়েছিল তাদের নিয়ে রাতে বেরিয়ে পড়তে (২০:৭৭)। তারা সবরও করেছে, চলেও গেছে। তাই মারধরের সংসারে বা নিষ্ঠুর কাজের জায়গায় কাউকে আটকে রাখতে এ আয়াত ব্যবহার করা চলবে না। সাহায্য চাওয়া, নিরাপদ জায়গায় যাওয়া, বৈধ প্রতিকার খোঁজা, এসবও সবরের সঙ্গেই করা যায়।"
          },
          {
            "en": "Two general narrations, not attached to this verse, touch its two qualities. Al-Bukhari (1469) has patience called the best and widest of gifts; the wording is in the reflection on 11:115. Ibn Majah (3849), who gives no grading there, records from Awsat al-Bajali that Abu Bakr (RA), after the Prophet ﷺ had passed away, recalled him standing in that same place a year before. Abu Bakr wept, and then came the counsel quoted next.",
            "bn": "দুটি সাধারণ বর্ণনা এ আয়াতের দুই গুণের কথা বলে, যদিও কোনোটিই এ আয়াতের সঙ্গে জোড়া নয়। বুখারীতে (১৪৬৯) সবরকে বলা হয়েছে সবচেয়ে ভালো ও প্রশস্ত দান। তার শব্দগুলো আছে ১১:১১৫ আয়াতের আলোচনায়। আরেকটি আছে ইবন মাজাহতে (৩৮৪৯), আওসাত আল-বাজালী থেকে। ইবন মাজাহ সেখানে হাদীসটির কোনো মান উল্লেখ করেননি। নবী ﷺ-এর ইন্তেকালের পর আবু বকর (রাঃ) স্মরণ করলেন, এক বছর আগে নবী ﷺ ঠিক এই জায়গাতেই দাঁড়িয়েছিলেন। আবু বকর (রাঃ) কাঁদলেন, তারপর এল নিচের উপদেশ।"
          },
          {
            "en": "\"You must adhere to the truth, for with it comes righteousness and they both lead to Paradise. And you must beware of lying for with it comes immorality, and they both lead to Hell. Ask Allah for Al-Mu'afah, for no one is given anything after certainty that is better than Mu'afah. Do not envy one another, do not hate one another, do not sever ties with one another, do not turn your backs on one another and be, O slaves of Allah, brothers.\" Mu'afah is being kept safe and well.",
            "bn": "\"তোমরা সত্যকে আঁকড়ে ধরো, কারণ সত্য থাকে নেকির সঙ্গে, আর দুটোই জান্নাতে। মিথ্যা থেকে দূরে থাকো, কারণ মিথ্যা থাকে পাপাচারের সঙ্গে, আর দুটোই জাহান্নামে। আল্লাহর কাছে মুআফাত চাও, কারণ ইয়াকীনের পরে মুআফাতের চেয়ে ভালো একটি জিনিসও কাউকে দেওয়া হয়নি। তোমরা একে অন্যকে হিংসা কোরো না, ঘৃণা কোরো না, সম্পর্ক ছিন্ন কোরো না, একে অন্যের দিক থেকে মুখ ফিরিয়ে নিয়ো না। আল্লাহর বান্দারা, ভাই ভাই হয়ে থাকো।\" (আমাদের অনুবাদ) মুআফাত মানে বিপদ থেকে নিরাপদ ও সুস্থ থাকা।"
          },
          {
            "en": "So certainty and safety can be asked for in one breath, and wanting to be safe is no crack in anyone's patience. Most of us will lead only a few people: a child, a colleague, a friend who asks. Before the next piece of advice: am I holding to this myself, and am I sure of it? A supplication composed here from the verse: O Allah, make us patient upon Your command, certain of Your signs, and a means of guidance for those near us.",
            "bn": "তাহলে ইয়াকীন আর নিরাপত্তা একই সঙ্গে চাওয়া যায়, আর নিরাপদ থাকতে চাওয়া কারও সবরে ফাটল নয়। আমাদের বেশির ভাগের নেতৃত্ব অল্প কজনের ওপর: একটি সন্তান, কোনো সহকর্মী, পরামর্শ চাইতে আসা বন্ধু। পরের পরামর্শটা দেওয়ার আগে নিজেকে জিজ্ঞেস করি: আমি নিজে কি এটা ধরে আছি? এ নিয়ে আমি কি সত্যিই নিশ্চিত? আয়াতের শব্দ ধরে এখানে সাজানো একটি দোয়া: হে আল্লাহ, আমাদের আপনার হুকুমের ওপর ধৈর্যশীল করুন, আপনার আয়াতসমূহে ইয়াকীন দিন, আর কাছের মানুষদের জন্য আমাদের হেদায়েতের মাধ্যম বানান।"
          }
        ]
      }
    ]
  },
  "32:26": {
    "sections": [
      {
        "h": {
          "en": "Two Denials, Two Questions",
          "bn": "দুই অস্বীকার, দুই প্রশ্ন"
        },
        "p": [
          {
            "en": "A-wa-lam yahdi lahum: has it not been made clear to them? The passage has just spoken of Musa (AS) and his Book, of leaders who were patient, and of the Day when Allah will judge between people (32:23 to 32:25). Now it returns to those who were refusing the message. Al-Biqa'i looks back over the surah. Two sayings of the deniers were reported in it, one rejecting the Qur'an and one rejecting resurrection; the reader can find them in 32:3 and 32:10. Two questions now answer them, he says, and our verse is the first.",
            "bn": "আওয়ালাম ইয়াহদি লাহুম: তাদের কাছে কি স্পষ্ট হয়নি? একটু আগেই কথা হচ্ছিল মূসা (আঃ) ও তাঁর কিতাব নিয়ে, সবরকারী নেতাদের নিয়ে, আর সেই দিন নিয়ে যেদিন আল্লাহ মানুষের মধ্যে ফয়সালা করবেন (৩২:২৩ থেকে ৩২:২৫)। এবার কথা ফিরে এল তাদের দিকে, যারা বার্তাটি মানছিল না। বিকাঈ গোটা সূরার দিকে ফিরে তাকান। অস্বীকারকারীদের দুটি কথা এ সূরায় এসেছে। একটিতে তারা কুরআনকে মানেনি, অন্যটিতে মানেনি পুনরুত্থানকে। পাঠক কথা দুটি পাবেন ৩২:৩ ও ৩২:১০ আয়াতে। বিকাঈ বলেন, এবার দুটি প্রশ্ন এসেছে তার জবাবে। আমাদের আয়াতটি তার প্রথমটি।"
          },
          {
            "en": "Ibn 'Ashur ties the verse to 32:22, where someone is reminded of his Lord's verses and then turns away. So the guidance asked about here, he says, covers two things: the evidence that the dead will be raised, and the evidence that turning away from a reminder is punished. \"Them\" are those same guilty people, or those who were reminded. At-Tabari identifies the deniers as Quraysh, and az-Zamakhshari as the people of Makkah. None of the commentaries read here reports an occasion on which the verse came down.",
            "bn": "ইবন আশূর আয়াতটিকে জুড়ে দেন ৩২:২২ আয়াতের সঙ্গে, যেখানে একজনকে তার রবের আয়াত দিয়ে উপদেশ দেওয়া হয়, আর সে মুখ ফিরিয়ে নেয়। তাই তাঁর মতে এখানে যে হেদায়াতের কথা জিজ্ঞেস করা হচ্ছে, তার ভেতরে দুটি জিনিস আছে: মৃতদের আবার ওঠানো হবে তার প্রমাণ, আর উপদেশ থেকে মুখ ফেরালে শাস্তি আছে তার প্রমাণ। 'তাদের' বলতে সেই অপরাধীরাই, অথবা যাদের উপদেশ দেওয়া হয়েছিল তারা। তাবারী এই অস্বীকারকারীদের কুরাইশ বলে চিহ্নিত করেন, যামাখশারী বলেন মক্কাবাসী। এখানে পড়া কোনো তাফসীরেই আয়াতটি নাযিলের আলাদা কোনো উপলক্ষের কথা নেই।"
          },
          {
            "en": "Before the ruins come into view, one thing has to be said. The verse describes peoples of the past who rejected their messengers, and listeners in Makkah who were rejecting theirs. It licenses nothing against any living person or community. Nobody may use it, or this article, to call a flood, an earthquake, an illness or a war of our own time a punishment of the people it struck. If you have lived through such a day, you are not the one being accused here.",
            "bn": "ধ্বংসস্তূপের কথায় যাওয়ার আগে একটি কথা বলে নেওয়া দরকার। আয়াতটি বলছে অতীতের সেসব জাতির কথা, যারা তাদের রাসূলদের মানেনি, আর মক্কার সেই শ্রোতাদের কথা, যারা নিজেদের রাসূলকে মানছিল না। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আমাদের সময়ের কোনো বন্যা, ভূমিকম্প, রোগ বা যুদ্ধকে আক্রান্ত মানুষের শাস্তি বলার জন্য কেউ এ আয়াত বা এ লেখা ব্যবহার করতে পারেন না। এমন কোনো দিন যদি আপনার জীবনে এসে থাকে, এখানে অভিযোগটা আপনার বিরুদ্ধে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Small Word Brings Them Near",
          "bn": "ছোট্ট একটি শব্দে কাছে আনা"
        },
        "p": [
          {
            "en": "Abu Hayyan sends his reader back to Ta Ha for most of what could be said here, and the reflection on 20:128 covers that ground. He stops only for what is different. There the words were qablahum, before them; here they are min qablihim, with the small word min added. There the verse closed with people of understanding; here it closes with hearing. Both closing words, he notes, are verse-endings.",
            "bn": "এ আয়াত নিয়ে যা বলার, তার বেশির ভাগের জন্য আবু হাইয়ান পাঠককে সূরা ত্ব-হায় ফিরে যেতে বলেন। ২০:১২৮ আয়াতের আলোচনায় সে কথাগুলো আছে। তিনি থামেন কেবল অমিলের জায়গায়। সেখানে ছিল কাবলাহুম, তাদের আগে। এখানে মিন কাবলিহিম, ছোট্ট মিন শব্দটি বাড়তি। সেখানে আয়াত শেষ হয়েছিল বিবেকবানদের কথা দিয়ে, এখানে শেষ হয়েছে শোনার কথা দিয়ে। তিনি জানান, শেষের শব্দ দুটিই আয়াতের অন্ত্যমিলের অংশ।"
          },
          {
            "en": "Al-Biqa'i gives min a job to do. The nearer a thing is in time or in place, he says, the more clearly it points, so the preposition is there to show how near those generations were. Nearness in place, he adds, can stand in for nearness in time, because the traces kept reminding these people and they kept going to and fro among the homes. As we understand him, a ruin beside your own road does not let its people become ancient history.",
            "bn": "বিকাঈর চোখে মিন শব্দটির একটা কাজ আছে। তিনি বলেন, সময়ে বা জায়গায় কোনো জিনিস যত কাছের, তার ইশারা তত স্পষ্ট। সেই প্রজন্মগুলো কত কাছের, তা বোঝাতেই শব্দটি এসেছে। তিনি আরও বলেন, জায়গার নৈকট্য সময়ের নৈকট্যের কাজ করতে পারে। কারণ চিহ্নগুলো তাদের বারবার মনে করিয়ে দিত, আর তারা সেসব ঘরবাড়ির মাঝখান দিয়ে বারবার যাতায়াত করত। আমরা তাঁর কথা যেভাবে বুঝি: নিজের পথের ধারে ধ্বংসস্তূপ থাকলে তার মানুষগুলো আর দূর অতীতের কেউ থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Plain Enough to Follow",
          "bn": "পথ চেনার মতো স্পষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari relays from Ibn 'Abbas (RA) that yahdi here means to make clear. Ibn 'Ashur keeps both senses. The verb comes from guidance, he says, which is showing someone the way, and the sense of making clear has been folded into it; that is why it is followed by the letter lam in lahum. The result is a guidance that is clear and plain. In at-Tabari's words, what should have become clear is Allah's way with those who took the road of rejecting His signs, so that these people would take heed and hold back.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, এখানে ইয়াহদি মানে স্পষ্ট করে দেওয়া। ইবন আশূর দুটি অর্থই রাখেন। তিনি বলেন, ক্রিয়াটি হেদায়াত থেকে, অর্থাৎ পথ দেখানো। তার ভেতরেই স্পষ্ট করে দেওয়ার অর্থটি মিশে আছে, আর সে জন্যই এর পরে লাহুম শব্দে লাম অক্ষরটি এসেছে। ফলে অর্থ দাঁড়ায় এমন হেদায়াত, যা পরিষ্কার ও খোলাসা। কোন কথাটা স্পষ্ট হওয়ার ছিল? তাবারীর ভাষায়, যারা আল্লাহর নিদর্শন অস্বীকারের পথ ধরেছিল, তাদের সঙ্গে আল্লাহর যে নিয়ম চলে এসেছে সেটাই। তা জেনে এরা যেন উপদেশ নেয় আর নিজেদের সামলায়।"
          },
          {
            "en": "Who does the showing? Ibn 'Atiyya reports three answers from three groups: Allah, the Messenger ﷺ, or guidance itself. As-Sam'ani has Muhammad ﷺ or the Book. Ibn 'Ashur finds it in the great number the verse mentions, and allows that it may be Allah, who made this clear to them and reminded them how earlier deniers had ended. We leave these answers side by side. What the grammarians argued over the sentence is told in the reflection on 20:128.",
            "bn": "স্পষ্ট করে দিচ্ছেন কে? ইবন আতিয়্যা তিন দলের তিনটি উত্তর জানান: আল্লাহ, রাসূল ﷺ, অথবা হেদায়াত নিজেই। সামআনী বলেন মুহাম্মাদ ﷺ, অথবা কিতাব। ইবন আশূর উত্তর পান আয়াতে বলা সেই বিপুল সংখ্যার মধ্যে, তবে আল্লাহ হওয়ার সম্ভাবনাও রাখেন, কারণ তিনিই তাদের কাছে এটি স্পষ্ট করেছেন আর আগের অস্বীকারকারীদের পরিণতি মনে করিয়ে দিয়েছেন। উত্তরগুলো আমরা পাশাপাশি রেখে দিলাম। বাক্যটির গঠন নিয়ে ব্যাকরণবিদদের তর্ক আছে ২০:১২৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Not Just One Ruin?",
          "bn": "একটি ধ্বংসস্তূপ কেন যথেষ্ট নয়?"
        },
        "p": [
          {
            "en": "Kam ahlakna: how many We destroyed. At-Tantawi explains that kam here means many; it is not asking for a figure. Ibn 'Ashur asks why the argument rests on the many. Generations arising and passing away, over and over, he answers, are stronger evidence than the sight of what one nation left behind. And a number like that is not grasped all at once, as a sight is. It is gathered in order, as report follows report. This is part of why, he says, the verb of guidance was chosen; it also takes in both what is seen and what is heard.",
            "bn": "কাম আহলাকনা: কত যে ধ্বংস করেছি। তানতাবী বুঝিয়ে বলেন, কাম এখানে 'অনেক' অর্থে। সংখ্যা জানতে চাওয়া হচ্ছে না। যুক্তিটা এত 'অনেক'-এর ওপর দাঁড়াল কেন? ইবন আশূরের উত্তর: একের পর এক প্রজন্ম আসছে আর মিলিয়ে যাচ্ছে, একটিমাত্র জাতির ফেলে যাওয়া চিহ্ন দেখার চেয়ে এ অনেক জোরালো প্রমাণ। আর এমন সংখ্যা চোখের দেখার মতো এক পলকে ধরা দেয় না। খবরের পর খবর মিলিয়ে তা একটু একটু করে জমে। তাঁর মতে এখানে হেদায়াতের ক্রিয়াটি বেছে নেওয়ার এটিও এক কারণ। তা ছাড়া যা দেখা যায় আর যা শোনা যায়, দুটোই এ ক্রিয়ার ভেতরে পড়ে।"
          },
          {
            "en": "He also hears two messages in this destruction. One is a warning: nations who denied their messengers met their end, and those who copy them may meet something like it. The other is less expected. Peoples perished, and these people came after them. That, he says, is a likeness of resurrection, and it brings the possibility nearer to the mind. He cites 56:60 and 56:61, where Allah is not prevented from replacing people and making them anew. We may add that those who asked in 32:10 how they could be created again were themselves newcomers on an old earth.",
            "bn": "এই ধ্বংসের ভেতরে তিনি দুটি বার্তা পান। একটি সতর্কবাণী: যেসব জাতি রাসূলদের অস্বীকার করেছিল তাদের শেষ হয়েছে, যারা তাদের পথ ধরবে তাদেরও তেমন কিছু হতে পারে। অন্যটি সহজে মাথায় আসে না। অনেক জাতি বিলীন হলো, তারপর এরা এল। তাঁর মতে এটি পুনরুত্থানেরই এক নমুনা, যা সেই সম্ভাবনাকে মনের কাছে আনে। তিনি ৫৬:৬০ ও ৫৬:৬১ আয়াত টানেন, যেখানে মানুষকে বদলে দিতে আর নতুন করে সৃষ্টি করতে আল্লাহ অক্ষম নন। আমরা এর সঙ্গে যোগ করতে পারি: ৩২:১০ আয়াতে যারা জিজ্ঞেস করেছিল আবার কীভাবে সৃষ্টি হবে, পুরোনো এই পৃথিবীতে তারা নিজেরাও তো নবাগত।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Footsteps Are These?",
          "bn": "এই পায়ের শব্দ কাদের?"
        },
        "p": [
          {
            "en": "Yamshuna fi masakinihim: they walk in their dwellings. Who is walking? Al-Qurtubi sets out two possibilities and prefers neither; Ibn 'Atiyya does the same. In the first, the walkers are the living, who pass through the homes of the destroyed and take no lesson. Most of the commentaries read here understand it so. Az-Zamakhshari has the people of Makkah passing those homes and lands on their trading journeys, and at-Tantawi has them pass morning and evening; the reflection on 20:128 follows their route. At-Tabari names 'Ad and Thamud; al-Muyassar names the peoples of Hud, Salih and Lut (AS).",
            "bn": "ইয়ামশূনা ফী মাসাকিনিহিম: তারা হাঁটে তাদের ঘরবাড়িতে। হাঁটছে কারা? কুরতুবী দুটি সম্ভাবনা সামনে রাখেন, কোনোটিকে এগিয়ে দেন না। ইবন আতিয়্যাও তা-ই করেন। প্রথমটিতে হাঁটছে জীবিতরা। ধ্বংস হয়ে যাওয়া মানুষের ঘরবাড়ির ভেতর দিয়ে তারা যায়, অথচ শিক্ষা নেয় না। এখানে পড়া বেশির ভাগ তাফসীর এভাবেই বোঝে। যামাখশারী বলেন, মক্কার লোকেরা ব্যবসার সফরে সেসব ঘর আর এলাকা পার হতো। তানতাবীর কথায়, পার হতো সকালে ও সন্ধ্যায়। সে পথের কথা আছে ২০:১২৮ আয়াতের আলোচনায়। তাবারী আদ ও সামূদের নাম নেন। মুয়াসসার নাম নেয় হূদ, সালিহ ও লূত (আঃ)-এর জাতির।"
          },
          {
            "en": "In the second, the walkers are the destroyed themselves: We destroyed them while they were walking in their dwellings. Al-Alusi passes this on as something that has been said, and explains it as their being overtaken in heedlessness. Ash-Shawkani records both and calls the first better; that preference is his. On the second reading, as we picture it, the verse shows an ordinary day, people in their own lanes with no thought that it was the last. One reading makes the place a road for strangers. The other remembers that it was somebody's home.",
            "bn": "দ্বিতীয়টিতে হাঁটছে ধ্বংস হয়ে যাওয়া মানুষগুলো নিজেরাই: তারা নিজেদের ঘরবাড়িতে হাঁটছিল, এমন সময় আমি তাদের ধ্বংস করেছি। আলূসী কথাটি আনেন 'বলা হয়েছে' বলে, আর এর ব্যাখ্যা দেন: গাফেল অবস্থায় তারা ধরা পড়েছিল। শাওকানী দুটিই উল্লেখ করে প্রথমটিকে বেশি ভালো বলেন। এ পছন্দ তাঁর নিজের। দ্বিতীয় অর্থ ধরলে আমাদের চোখে ভাসে সাধারণ একটা দিন। মানুষ নিজের গলিতে হাঁটছে, এটাই যে শেষ দিন, কারও মাথায় নেই। এক অর্থে জায়গাটা অচেনা পথিকের রাস্তা। অন্য অর্থে মনে পড়ে, এটা একদিন কারও ঘর ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Passing Through, Bringing Nothing Back",
          "bn": "গেল, কিন্তু কিছু নিয়ে ফিরল না"
        },
        "p": [
          {
            "en": "Ar-Razi calls the walking an added clarification: the homes themselves tell what became of their owners, and you walk in them and see them. Al-Biqa'i hears a reproach in it. Absorption in a passing world, he says, had kept these people from thinking about what would benefit them. So they are pictured as people who reflect only while they are walking, so tightly were they bound to what the senses can touch. As we read him, the fault is not in the journey. It is in coming home with the goods and without the lesson.",
            "bn": "রাযীর মতে হাঁটার কথাটি এসেছে বিষয়টি আরও খুলে বলতে। ঘরগুলো নিজেরাই মালিকদের পরিণতি জানিয়ে দেয়, আর তোমরা তার ভেতরে হাঁটো, চোখে দেখো। বিকাঈ এতে তিরস্কারের সুর শোনেন। তিনি বলেন, ফুরিয়ে যাওয়া দুনিয়ায় ডুবে থাকায় এরা নিজেদের উপকারের কথা ভাবার ফুরসত পায়নি। তাই ছবিটা এমন মানুষের, যারা হাঁটার সময়টুকু ছাড়া ভাবেই না। ইন্দ্রিয়ে যা ধরা যায়, তার সঙ্গেই তারা এত শক্ত করে বাঁধা। তাঁর কথা আমরা যেভাবে বুঝি, দোষটা সফরের নয়। দোষ হলো মালপত্র নিয়ে ঘরে ফেরা, আর শিক্ষাটা পথেই ফেলে আসা।"
          },
          {
            "en": "Ibn Kathir describes what met them there. They walk through the homes of earlier deniers and see no one of those who used to live in them and fill them with life. He sets other verses beside this one: 7:92, as though they had never lived there; 27:52, those houses of theirs, empty; 22:45 and 22:46, with a well left unused. And he quotes 19:98, which asks whether you perceive a single one of them, or hear from them a whisper. Yet our verse is about to ask the visitors whether they hear.",
            "bn": "সেখানে তারা কী দেখত, ইবন কাসীর তার ছবি আঁকেন। আগের অস্বীকারকারীদের ঘরের ভেতর দিয়ে তারা হাঁটে, অথচ যারা সেখানে থাকত, ঘরগুলো আবাদ রাখত, তাদের একজনকেও দেখে না। পাশে তিনি আরও কয়েকটি আয়াত রাখেন। ৭:৯২, যেন তারা সেখানে কখনো থাকেইনি। ২৭:৫২, ওই তো তাদের খালি ঘরবাড়ি। ২২:৪৫ ও ২২:৪৬, যেখানে আছে এক পরিত্যক্ত কুয়া। আর আনেন ১৯:৯৮, যা জিজ্ঞেস করে: তাদের একজনকেও কি টের পান, কিংবা শোনেন তাদের ক্ষীণ কোনো শব্দ? অথচ আমাদের আয়াত এখনই পথিকদের জিজ্ঞেস করবে, তারা শোনে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why It Ends With Hearing",
          "bn": "শেষে শোনার কথা কেন"
        },
        "p": [
          {
            "en": "After so much walking and looking, a reader might expect: do they not see? The verse says a-fa-la yasma'un, do they not hear? Abu Hayyan gives a reason: this verse points to things heard, the next to things seen. Ibn Kathir supplies what there is to hear: news of those who went before, and how things ended for them. Ibn 'Ashur says that what is handed down about those nations, their changes of fortune and the loss of their strength and comfort, is the stronger evidence and admonition for them. The present tense, he adds, shows they were hearing such reports again and again, so the rebuke lands harder.",
            "bn": "এত হাঁটা, এত দেখার পর পাঠক হয়তো ভাববেন প্রশ্নটা হবে: তারা কি দেখে না? আয়াত বলছে আফালা ইয়াসমাঊন, তারা কি শোনে না? আবু হাইয়ান কারণ জানান: এ আয়াত যা সামনে আনে তা শোনার জিনিস, আর পরের আয়াত যা সামনে আনে তা দেখার। শোনার জিনিসটা কী, ইবন কাসীর তা বলে দেন: আগে যারা চলে গেছে তাদের খবর, আর তাদের পরিণতি। ইবন আশূর বলেন, সেসব জাতির যে কথা মুখে মুখে চলে এসেছে, তাদের অবস্থার ওঠানামা, শক্তি ও আরাম হারানো, এদের জন্য সেটাই বেশি জোরালো প্রমাণ ও উপদেশ। তিনি আরও বলেন, ক্রিয়াটি বর্তমান কালের। তার মানে এসব খবর তারা শুনেই চলেছে, বারবার। তিরস্কারটা তাই আরও জোরে বাজে।"
          },
          {
            "en": "Al-Biqa'i calls hearing the greatest pillar, and finds signs of both kinds here: seen in the homes and the traces, heard in the reports. Ar-Razi says hearing is named because these people could not work the matter out for themselves, and did not reach even the rank of a learner who hears a thing and understands it. What hearing is meant? As-Sam'ani says acceptance. Abu as-Su'ud says reflecting and taking warning. As-Sa'di says taking the verses in and benefiting from them. None of this, as we read it, depends on the ear or on quickness of mind. A deaf reader can have all of it.",
            "bn": "বিকাঈ শোনাকে বলেন সবচেয়ে বড় স্তম্ভ। দুই রকম নিদর্শনই তিনি এখানে পান: ঘরবাড়ি আর চিহ্নে যা দেখা যায়, আর খবরে যা শোনা যায়। রাযী বলেন, শোনার কথা এসেছে কারণ এরা নিজের বুদ্ধিতে ব্যাপারটা বের করতে পারেনি। এমনকি যে ছাত্র শুনে বুঝে নেয়, তার স্তরেও তারা পৌঁছায়নি। এ কেমন শোনা? সামআনী বলেন, মেনে নেওয়ার শোনা। আবুস সুঊদ বলেন, ভেবে দেখা ও উপদেশ নেওয়ার শোনা। সা'দী বলেন, আয়াতগুলো মনে ধারণ করা আর তা থেকে উপকার নেওয়া। আমরা যেভাবে বুঝি, এর কোনোটাই কানের ওপর বা বুদ্ধির ধারের ওপর নির্ভর করে না। যিনি কানে শোনেন না, তিনিও এর পুরোটা পেতে পারেন।"
          },
          {
            "en": "There is an echo inside the surah; the commentaries read here do not point it out, so take it as our own observation. In 32:12 the guilty hang their heads before their Lord, say that they have seen and heard, and ask to be sent back. Here the living are asked, do they not hear, and in 32:27, do they not see; the reflection on 32:27 sets those two questions side by side. What is confessed too late in that scene can still be done in this one. At-Tantawi reads our closing question as an urging to listen and to turn from falsehood to truth in time.",
            "bn": "সূরার ভেতরেই একটা প্রতিধ্বনি আছে। এখানে পড়া তাফসীরগুলো সেটি ধরিয়ে দেয় না, তাই একে আমাদের নিজেদের পর্যবেক্ষণ হিসেবে নিন। ৩২:১২ আয়াতে অপরাধীরা রবের সামনে মাথা নিচু করে বলে, তারা দেখেছে ও শুনেছে, এবার তাদের ফেরত পাঠানো হোক। এখানে জীবিতদের জিজ্ঞেস করা হচ্ছে, তারা কি শোনে না; আর ৩২:২৭ আয়াতে, তারা কি দেখে না। ৩২:২৭ আয়াতের আলোচনায় এ দুটি প্রশ্ন পাশাপাশি রাখা আছে। ওই দৃশ্যে যে স্বীকারোক্তি আসে সময় ফুরানোর পর, এখানে সে কাজ এখনো করা যায়। তানতাবী শেষের প্রশ্নটিকে পড়েন তাগিদ হিসেবে: শোনো, আর সময় থাকতে বাতিল ছেড়ে হকের দিকে ফেরো।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Empty Homes Establish",
          "bn": "খালি ঘরগুলো যা প্রমাণ করে"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-ayat: in that are signs. In what? Abu as-Su'ud allows two answers, the many destructions or the dwellings, and calls the signs great in themselves and many in number. As-Sa'di lists what they prove: that the messengers told the truth, that associating others with Allah is false, that whoever does as those people did is dealt with as they were, and that Allah repays His servants and will raise them. Ibn Kathir counts among the signs the rescue of those who believed. None of these commentaries attaches a hadith to the verse.",
            "bn": "ইন্না ফী যালিকা লাআয়াত: নিশ্চয়ই তাতে নিদর্শন আছে। কিসে? আবুস সুঊদ দুটি উত্তরের সুযোগ রাখেন, এত জাতির ধ্বংস, অথবা তাদের ঘরবাড়ি। নিদর্শনগুলোকে তিনি বলেন নিজ গুণে বিরাট, সংখ্যায়ও অনেক। এগুলো কী প্রমাণ করে, সা'দী তার তালিকা দেন: রাসূলরা সত্য বলেছেন, আল্লাহর সঙ্গে শরীক করা বাতিল, যে তাদের মতো কাজ করে তার সঙ্গেও তেমনই করা হয়, আর আল্লাহ বান্দাদের প্রতিদান দেবেন ও আবার ওঠাবেন। যারা ঈমান এনেছিল তাদের বেঁচে যাওয়াকেও ইবন কাসীর এসব নিদর্শনের মধ্যে গোনেন। এসব তাফসীরের কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question, Not a Stone",
          "bn": "এ প্রশ্ন, ছোড়ার পাথর নয়"
        },
        "p": [
          {
            "en": "What was said at the beginning belongs here too. When a disaster empties a street, we have no knowledge that lets us call its people one of these generations or explain their loss as a punishment. If it is your own home that is gone, or the people who filled it, this verse is not a verdict on you, and your grief is not the heedlessness it speaks of. What people in ruins are owed is help and prayer. The question at the end is for each listener to answer about himself or herself.",
            "bn": "শুরুতে যে কথাটি বলা হয়েছে, এখানেও তা মনে রাখতে হবে। কোনো দুর্যোগে একটা পাড়া খালি হয়ে গেলে সেখানকার মানুষকে এসব প্রজন্মের একটি বলার, বা তাদের ক্ষতিকে শাস্তি বলে ব্যাখ্যা করার মতো জ্ঞান আমাদের নেই। হারানো ঘরটা যদি আপনার নিজের হয়, কিংবা হারিয়ে থাকেন সে ঘরের মানুষগুলোকে, তবে এ আয়াত আপনার বিরুদ্ধে কোনো রায় নয়। এ আয়াত যে গাফলতির কথা বলে, আপনার শোক তা নয়। বিপন্ন মানুষের পাওনা হলো সাহায্য আর দোয়া। শেষের প্রশ্নটির জবাব প্রত্যেক শ্রোতা দেবেন নিজের ব্যাপারে।"
          },
          {
            "en": "What follows is our own application of Ibn 'Ashur's remark about repeated hearing. A reminder given often enough becomes one we can finish for the speaker, and then we may stop receiving it. This week, choose one: a verse you have long known by heart, or a kind word of advice from someone who wishes you well. Read it slowly, or listen to it, or have it signed to you, as though it had come for the first time and come to you. Then do one small thing it asks. The question in this verse was put to people who still had time to answer. So do you.",
            "bn": "বারবার শোনা নিয়ে ইবন আশূরের কথাটি নিজেদের জীবনে মিলিয়ে দেখা যায়। এ প্রয়োগ আমাদের, তাঁর নয়। একই উপদেশ বহুবার পেলে বক্তার বাকি কথাটুকু আমরাই বলে দিতে পারি, আর তখন থেকে হয়তো তা আর মনে নিই না। এ সপ্তাহে তেমন একটি উপদেশ বেছে নিন: বহুদিনের মুখস্থ কোনো আয়াত, কিংবা আপনার ভালো চান এমন কারও মমতার একটি কথা। ধীরে পড়ুন, বা শুনুন, বা কাউকে ইশারা ভাষায় বুঝিয়ে দিতে বলুন, যেন তা প্রথমবার এসেছে, আর এসেছে আপনারই কাছে। তারপর তা যা চায়, তার ছোট একটি কাজ করুন। এ আয়াতের প্রশ্নটি করা হয়েছিল এমন মানুষদের, যাদের তখনো জবাব দেওয়ার সময় ছিল। সে সময় আপনারও আছে।"
          }
        ]
      }
    ]
  },
  "32:27": {
    "sections": [
      {
        "h": {
          "en": "Water Steered, Not Fallen",
          "bn": "ঝরে পড়া নয়, চালিয়ে আনা পানি"
        },
        "p": [
          {
            "en": "The verse opens on a motion, not a downpour. Nasuqu al-ma: We drive the water. The verb sawq is what a herdsman does to a flock, a steady urging of something from behind until it reaches where it must go. Ibn Kathir reads the water as reaching the land either from the sky or from the sayh, the flow that rivers carry and that comes down from the mountains to the lands that need it, each at its appointed time. The water does not merely fall; it is sent, aimed, delivered.",
            "bn": "আয়াতের শুরুতে বৃষ্টির ঝমঝম নয়, আছে চলার ছবি। নাসূকুল মা: আমি পানিকে হাঁকিয়ে নিয়ে যাই। সাওক হলো রাখালের কাজ: পেছন থেকে একটানা তাড়া দিয়ে পালকে এগিয়ে নেওয়া, যতক্ষণ না সেটা ঠিক জায়গায় পৌঁছায়। ইবন কাসীর বলেন, এই পানি জমিতে আসে হয় আকাশ থেকে, নয়তো সায়হ থেকে। সায়হ হলো সেই স্রোত, যা নদী বয়ে আনে আর পাহাড় থেকে নেমে যায় যেসব জমির পানি দরকার সেদিকে, প্রত্যেকটি তার নির্ধারিত সময়ে। পানি শুধু ঝরে পড়ে না; তাকে পাঠানো হয়, নিশানা করে চালানো হয়, ঠিক জায়গায় পৌঁছে দেওয়া হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an notices how unusual this phrasing is. Normally the Qur'an describes dry ground being revived by rain that falls upon it directly. Here there is no mention of rain landing on the field at all. Instead the water is made to travel overland to the barren place. Rain is dropped where the soil can hold it, and from there the water is channelled, sometimes for a great distance, to ground that never felt a cloud. The provision is routed deliberately to where it is lacking.",
            "bn": "মাআরিফুল কুরআন লক্ষ করেছে, এখানে বলার ধরনটা কতটা ব্যতিক্রমী। সাধারণত কুরআন বলে, বৃষ্টি সরাসরি শুকনো জমির উপর পড়ে আর তাতেই জমি জেগে ওঠে। এখানে মাঠের উপর বৃষ্টি পড়ার কোনো কথাই নেই। বরং পানিকে ডাঙা পেরিয়ে চালিয়ে আনা হয় ঊষর জায়গা পর্যন্ত। বৃষ্টি পড়ে এমন জায়গায়, যেখানকার মাটি তা ধরে রাখতে পারে। সেখান থেকে পানিকে বইয়ে নেওয়া হয়, কখনো বহু দূর, এমন জমিতে যার উপর কোনোদিন মেঘের ছায়াও পড়েনি। রিজিক ইচ্ছে করেই পৌঁছে দেওয়া হয় ঠিক সেখানে, যেখানে তার অভাব।"
          },
          {
            "en": "That steering carries a quiet lesson about how Allah gives. The rain that becomes your harvest may have fallen on a land you will never visit, drawn across hills and down rivers to arrive at your door. What looks like a local blessing is the end of a long errand you did not arrange and cannot see. Before a single blade of green appears, a whole hidden economy of cloud, slope and current has already been set to work on your behalf.",
            "bn": "আল্লাহ কীভাবে দেন, এই চালিয়ে নেওয়ার মধ্যে তার একটা নীরব শিক্ষা আছে। যে বৃষ্টি আপনার ফসল হয়ে ওঠে, তা হয়তো পড়েছে এমন কোনো জমিতে যেখানে আপনি কোনোদিন যাবেন না। পাহাড় পেরিয়ে নদী বেয়ে তা এসে পৌঁছেছে আপনার দুয়ারে। যাকে মনে হয় ঘরের কাছের নিয়ামত, তা আসলে এক লম্বা সফরের শেষ ধাপ; সে সফর আপনি সাজাননি, চোখেও দেখেন না। একটা সবুজ পাতা মাথা তোলার আগেই মেঘ, ঢাল আর স্রোতের গোটা এক লুকানো কারবার আপনার জন্য কাজে লেগে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ground That Devours",
          "bn": "যে মাটি সব খায়"
        },
        "p": [
          {
            "en": "Why call barren ground al-juruz? At-Tabari traces the word to a vivid root. A naqa jaruz is a she-camel that eats everything in reach and leaves nothing behind; a sword called juraz cuts clean through whatever it meets. So al-ard al-juruz is land that, like that devouring camel, swallows up whatever grows on it until its surface is left bare. At-Tabari also notes that the Arabs voiced the word in several forms, with the people of Banu Tamim opening it to jarz.",
            "bn": "ঊষর জমিকে 'জুরুয' বলা হলো কেন? তাবারী শব্দটির মূল খুঁজে পান এক জীবন্ত ছবিতে। 'নাকা জারূয' হলো এমন উটনী, যে নাগালের সব খেয়ে ফেলে, কিছুই বাকি রাখে না। 'জুরায' নামের তলোয়ার যা সামনে পায় তা-ই এক কোপে কেটে ফেলে। তাই 'আল-আরদুল জুরুয' সেই জমি, যে ওই রাক্ষুসে উটনীর মতো নিজের বুকে যা গজায় সব গিলে খায়, শেষে পড়ে থাকে ন্যাড়া মাটি। তাবারী আরও বলেন, আরবরা শব্দটি কয়েকভাবে উচ্চারণ করত; বনু তামীম গোত্রের লোকেরা প্রথম অক্ষরে যবর দিয়ে বলত 'জারয'।"
          },
          {
            "en": "Al-Qurtubi carries the picture further and records a careful distinction from az-Zamakhshari. Al-juruz, on this reading, is land whose vegetation has been jaraza, cut off, whether for want of water or because grazing stripped it away. It is not the same as permanently sterile ground such as salt flats, which never grow anything at all. The proof, al-Qurtubi says, is the next clause itself: fa-nukhriju bihi zar'an, We bring forth crops with it. A field that yields a crop was never truly dead soil; it was only waiting.",
            "bn": "কুরতুবী ছবিটা আরও এগিয়ে নেন এবং যামাখশারীর একটি সূক্ষ্ম পার্থক্য উল্লেখ করেন। এই ব্যাখ্যায় 'জুরুয' সেই জমি, যার গাছপালা 'জারায' হয়েছে, মানে কেটে সাফ হয়ে গেছে, হয় পানির অভাবে, নয়তো পশু চরে খেয়ে ফেলায়। লোনা প্রান্তরের মতো চিরবন্ধ্যা মাটি এটা নয়; সেখানে তো কখনো কিছুই জন্মায় না। কুরতুবী বলেন, এর প্রমাণ পরের অংশেই: ফানুখরিজু বিহি যারআ, আমি তা দিয়ে ফসল ফলাই। যে মাঠে ফসল হয়, সেটা কখনো সত্যিকারের মরা মাটি ছিল না, শুধু অপেক্ষায় ছিল।"
          },
          {
            "en": "The name, then, is doing double work. It marks the land as hopeless to the eye, ground that has consumed its own green and shows only dust, which Qatada glosses simply as the dusty earth. Yet the same word hints that what was cut off can be given back. The Qur'an chooses a term for emptiness exactly where it is about to display fullness, so that the reader feels the gap between how the ground looks and what its Lord is about to do with it.",
            "bn": "তাহলে নামটা একসঙ্গে দুটো কাজ করছে। চোখের সামনে সে জমিটাকে দেখায় আশাহীন: যে মাটি নিজের সবুজ নিজেই খেয়ে ফেলেছে, এখন শুধু ধুলো দেখায়। কাতাদা একে সোজা কথায় বলেন ধুলোমাখা জমি। অথচ এই শব্দই ইঙ্গিত দেয়, যা কেটে গেছে তা আবার ফিরিয়ে দেওয়া যায়। কুরআন শূন্যতার শব্দটা বেছে নেয় ঠিক সেখানে, যেখানে সে পূর্ণতা দেখাতে যাচ্ছে। ফলে পাঠক টের পান, জমিটা দেখতে কেমন আর তার রব এর সঙ্গে কী করতে যাচ্ছেন, এ দুয়ের মাঝে কত বড় ফারাক।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Barren Land",
          "bn": "কোন সেই ঊষর ভূমি"
        },
        "p": [
          {
            "en": "Where is this juruz land? Here the commentators frankly disagree, and the Qur'an does not settle it. Ibn Abbas said it was a land in Yemen; Mujahid named Abyan near Aden; Ikrimah called it simply the thirsty land, and ad-Dahhak the dead and thirsty earth. Mujahid is also reported as pointing to the land of the Nile, and al-Qurtubi records that this ground has no rivers of its own and lies far from the sea, so water reaches it afresh each year and its people sow three times annually.",
            "bn": "এই 'জুরুয' জমি কোথায়? এখানে তাফসীরকারেরা খোলাখুলি দ্বিমত করেছেন, আর কুরআনও বিষয়টি নির্দিষ্ট করে দেয়নি। ইবন আব্বাস বলেছেন, এটি ইয়েমেনের একটি জমি। মুজাহিদ বলেছেন আদেনের কাছের আবইয়ানের কথা। ইকরিমা একে বলেছেন শুধু তৃষ্ণার্ত জমি, আর দাহহাক বলেছেন মরা ও তৃষ্ণার্ত মাটি। মুজাহিদ থেকে এ-ও বর্ণিত আছে যে তিনি নীল নদের দেশের দিকে ইঙ্গিত করেছেন। কুরতুবী লেখেন, সেই জমির নিজের কোনো নদী নেই, সমুদ্র থেকেও দূরে, তাই প্রতি বছর নতুন করে পানি এসে পৌঁছায় আর সেখানকার মানুষ বছরে তিনবার ফসল বোনে।"
          },
          {
            "en": "Against pinning it to one place, Muhammad ibn Yazid argued that the definite article in al-ard makes the phrase general rather than a single named valley. Ibn Kathir takes the same view: Egypt, watered by the Nile that swells with the rains of Abyssinia and carries red silt over its sandy soil, is certainly meant, he says, but it is not meant alone. Every ground that lives only because water is driven to it falls under the verse. The disagreement over the map leaves the lesson untouched, and perhaps sharpens it: this sign is not somewhere else.",
            "bn": "মুহাম্মাদ ইবন ইয়াযীদ একে এক জায়গায় বেঁধে ফেলার বিপক্ষে। তাঁর যুক্তি, 'আল-আরদ' শব্দের 'আল' কথাটাকে সাধারণ করে দেয়; এটা নাম ধরে বলা কোনো এক উপত্যকা নয়। ইবন কাসীরও একই মত দেন। তাঁর কথায়, মিসর অবশ্যই এর মধ্যে পড়ে। আবিসিনিয়ার বৃষ্টিতে নীল নদ ফুলে ওঠে আর মিসরের বালুময় মাটিতে লাল পলি বয়ে আনে। তবে আয়াতের লক্ষ্য শুধু মিসর নয়। যে জমি কেবল চালিয়ে আনা পানির জোরে বাঁচে, তার সবই এ আয়াতের আওতায়। মানচিত্র নিয়ে মতভেদ শিক্ষাটির কোনো ক্ষতি করে না, বরং হয়তো তাকে আরও ধারালো করে: এই নিদর্শন অন্য কোথাও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fodder and Daily Bread",
          "bn": "পশুর ঘাস, মানুষের দানা"
        },
        "p": [
          {
            "en": "With that water God brings forth zar', growing things, and names two tables it serves. Al-Qurtubi divides them: the livestock eat of the grass and herbage, while the people eat of the grain, greens and fruits. Al-Baghawi draws the same line, grass and straw for the animals, grain and staples for their owners. As-Sa'di adds that the growth comes up in many kinds at once, and al-Muyassar that it rises in varied colours. One rain, and the whole range of food for beast and man is laid out together.",
            "bn": "সেই পানি দিয়ে আল্লাহ বের করেন 'যারআ', মানে গজিয়ে ওঠা ফসল, আর বলে দেন এ ফসল দুই পাত ভরায়। কুরতুবী ভাগ করে দেখান: গবাদি পশু খায় ঘাস ও লতাপাতা, আর মানুষ খায় দানা, শাকসবজি ও ফল। বাগভীও একই ভাগ করেন: পশুর জন্য ঘাস ও খড়, তাদের মালিকদের জন্য দানা ও প্রধান খাদ্যশস্য। সাদী যোগ করেন, ফসল একসঙ্গে নানা জাতের হয়ে ওঠে; মুয়াসসার বলেন, ওঠে হরেক রঙে। একটিই বৃষ্টি, আর পশু ও মানুষের খাবারের পুরো পসরা একসঙ্গে সাজানো হয়ে যায়।"
          },
          {
            "en": "Notice the order the verse keeps: their livestock eat of it, and themselves. The animals are named first, the people second. The green that feeds a household feeds its herds on the way, and the two are set on one ledger of provision. Nothing in the chain is beneath God's arranging, down to the fodder of a grazing animal. The same driven water that will become a family's bread first becomes the grass beneath its cattle's mouths.",
            "bn": "আয়াতের ক্রমটা খেয়াল করুন: তাদের গবাদি পশু তা খায়, আর তারা নিজেরাও। পশুর নাম আগে, মানুষের নাম পরে। যে সবুজ একটা সংসারকে খাওয়ায়, পথে সে তার পশুপালকেও খাওয়ায়; রিজিকের একই খাতায় দুটোরই হিসাব। এই ধারার কোনো কিছুই আল্লাহর ব্যবস্থার বাইরে নয়, চরে খাওয়া পশুর ঘাসটুকু পর্যন্ত না। যে পানি চালিয়ে আনা হলো, তা-ই একদিন পরিবারের রুটি হবে; কিন্তু তার আগে সেটা হয় তাদের গবাদি পশুর মুখের সামনের ঘাস।"
          },
          {
            "en": "Ibn Kathir reads the whole picture as an unfolding of God's gentleness and kindness towards His creatures, that He should route water to a lifeless place for their sake. He sets beside it the command, let man look at his food (80:24), for We poured the water down in abundance. The verse is not displaying an abstract power; it is pointing at the loaf and the meal. The food before you is the argument, and your own need of it is part of the proof.",
            "bn": "ইবন কাসীরের চোখে গোটা ছবিটা সৃষ্টির প্রতি আল্লাহর কোমলতা ও দয়ার প্রকাশ: তাদেরই জন্য তিনি প্রাণহীন জায়গায় পানি পৌঁছে দেন। এর পাশে তিনি রাখেন এই আদেশ: মানুষ যেন তার খাবারের দিকে তাকায় (৮০:২৪), আমি তো প্রচুর পানি বর্ষণ করেছি। আয়াতটি কোনো বিমূর্ত ক্ষমতা দেখাচ্ছে না; সে আঙুল তুলছে রুটি আর খাবারের দিকে। আপনার সামনের খাবারই দলিল, আর সেই খাবারের প্রতি আপনার নিজের প্রয়োজনও প্রমাণের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain on Three Soils",
          "bn": "তিন মাটিতে এক বৃষ্টি"
        },
        "p": [
          {
            "en": "The Qur'an's image of water meeting different ground has a famous echo in the Sunnah, though it is not a commentary on this verse and is not reported in connection with it. In Sahih al-Bukhari, Abu Musa relates that the Prophet (peace be upon him) said the guidance and knowledge God sent him with are like abundant rain falling on land. Part of that land was fertile, drank the water in, and brought forth grass and herbage in plenty.",
            "bn": "পানি যখন নানা রকম মাটিতে পড়ে, কুরআনের এই ছবির একটা বিখ্যাত প্রতিধ্বনি পাওয়া যায় সুন্নাহয়। তবে সেটি এই আয়াতের ব্যাখ্যা নয়, এ আয়াতের প্রসঙ্গে বর্ণিতও হয়নি। সহীহ বুখারীতে আবূ মূসা বর্ণনা করেন, নবী ﷺ বলেছেন, আল্লাহ তাঁকে যে হেদায়েত ও ইলম দিয়ে পাঠিয়েছেন, তা যেন জমিতে পড়া প্রচুর বৃষ্টি। সেই জমির এক অংশ ছিল উর্বর; সে পানি শুষে নিল আর প্রচুর ঘাস ও লতাপাতা গজাল।"
          },
          {
            "en": "A second part of the land, he said, was hard; it held the water so that God gave people benefit through it, and they drank and gave drink and watered their crops. Another part was barren level ground that neither held water nor grew anything. These are three responses to one rain: soil that drinks and gives, ground that stores for others, and hard flats that take nothing in at all. The water was equal; the earth was not.",
            "bn": "তিনি বললেন, জমির আরেক অংশ ছিল শক্ত। সে পানি আটকে রাখল, আর আল্লাহ তা দিয়ে মানুষের উপকার করলেন: তারা নিজেরা পান করল, অন্যদের পান করাল, ফসলে সেচ দিল। আরেক অংশ ছিল ন্যাড়া সমতল, যা না পানি ধরে রাখে, না কিছু জন্মায়। একই বৃষ্টিতে তিন রকম সাড়া: যে মাটি পান করে আর বিলিয়ে দেয়, যে মাটি অন্যের জন্য জমিয়ে রাখে, আর যে শক্ত সমতল কিছুই ভেতরে নেয় না। পানি ছিল সবার জন্য সমান, মাটি সমান ছিল না।"
          },
          {
            "en": "The Prophet (peace be upon him) read the three soils as three hearts meeting revelation: one that learns and teaches, one that preserves and passes on, and one that lifts not its head to it at all. Laid against our verse, the warning turns inward. The ground outside is not the only juruz that water can be driven toward. A heart can sit under the same guidance as everyone else and still stay the hard flat that simply lets it run off.",
            "bn": "নবী ﷺ এই তিন মাটিকে মিলিয়েছেন ওহির সামনে দাঁড়ানো তিন রকম হৃদয়ের সঙ্গে: একটি শেখে ও শেখায়, একটি সংরক্ষণ করে ও অন্যের কাছে পৌঁছে দেয়, আর একটি এর দিকে মাথা তুলেও তাকায় না। আমাদের আয়াতের পাশে রাখলে সতর্কবাণীটা ফেরে নিজের দিকে। বাইরের মাটিই একমাত্র 'জুরুয' নয়, যার দিকে পানি চালিয়ে আনা যায়। একটি হৃদয় সবার মতো একই হেদায়েতের নিচে বসে থেকেও রয়ে যেতে পারে সেই শক্ত সমতল, যার গা বেয়ে পানি কেবল গড়িয়ে চলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Without Seeing",
          "bn": "দেখেও না দেখা"
        },
        "p": [
          {
            "en": "The verse ends where it began its challenge, on the eye: afala yubsirun, then will they not see? As-Sa'di draws out the sting. By this favour God revives the land and its people, and the sight of it should carry a watcher on to insight and so to the straight path. But blindness overcame them and heedlessness took hold. They did look, he says, yet not with the seeing of men of understanding; they looked with the glance of habit and mere routine, and so were granted no good by it.",
            "bn": "আয়াতের চ্যালেঞ্জ যেখান থেকে শুরু, শেষও সেখানে, চোখে: 'আফালা ইউবসিরূন', তবুও কি তারা দেখবে না? সাদী এর হুলটা ধরিয়ে দেন। এই নিয়ামত দিয়ে আল্লাহ জমি ও তার মানুষকে জীবন্ত করেন। এ দৃশ্য যে দেখে, তার তো এখান থেকে অন্তর্দৃষ্টিতে পৌঁছানোর কথা, আর সেখান থেকে সরল পথে। কিন্তু তাদের পেয়ে বসেছে অন্ধত্ব, জেঁকে বসেছে উদাসীনতা। সাদী বলেন, তারা তাকিয়েছিল ঠিকই, তবে বুঝদার মানুষের মতো দেখে নয়; তারা তাকিয়েছিল অভ্যাসের চোখে, নিছক রুটিনমাফিক। তাই এ থেকে তাদের ভাগ্যে কোনো কল্যাণ জোটেনি।"
          },
          {
            "en": "That is the gap the verse presses: between looking and seeing. Eyes report that a field is green; sight asks who turned it green and what that fact tells me. The disbelievers in the passage are not blind men; they are men with working eyes who have decided, by sheer repetition, that nothing here needs explaining. Familiarity is the quiet thief of wonder. What we see daily we stop examining, and the most constant signs become the easiest to walk straight past.",
            "bn": "আয়াত এই ফারাকটাই চেপে ধরে: তাকানো আর দেখার মাঝের ফারাক। চোখ জানায়, মাঠটা সবুজ; দেখার চোখ জিজ্ঞেস করে, কে একে সবুজ করল, আর এ থেকে আমি কী বুঝব। এই অংশের কাফিররা অন্ধ নয়। তাদের চোখ ঠিকই কাজ করে, তবু একই জিনিস বারবার দেখতে দেখতে তারা ধরে নিয়েছে, এখানে বোঝার কিছু নেই। চেনা জিনিস চুপিসারে বিস্ময় চুরি করে নেয়। যা রোজ দেখি, তা আর খুঁটিয়ে দেখি না; আর যে নিদর্শন সবসময় চোখের সামনে, সেটাকেই সবচেয়ে সহজে পাশ কাটিয়ে চলে যাই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Ear, Then the Eye",
          "bn": "আগে কান, পরে চোখ"
        },
        "p": [
          {
            "en": "This closing question answers one asked a verse earlier. In 32:26 the heedless walk among the ruins of nations God destroyed, and that verse ends, then will they not hear? Here, over living fields, it ends, then will they not see? Two senses, two kinds of sign. The ear is summoned by the silence of the dead past; the eye, by the green of the present. The ruins witness against them, and the harvest witnesses for them, and both are met with the same inattention.",
            "bn": "এই শেষ প্রশ্নটা এক আয়াত আগের আরেকটি প্রশ্নের জবাব। ৩২:২৬ আয়াতে উদাসীনেরা হেঁটে বেড়ায় আল্লাহর ধ্বংস করা জাতিগুলোর ধ্বংসাবশেষের মাঝে, আর আয়াতটি শেষ হয় এই প্রশ্নে: তবুও কি তারা শুনবে না? এখানে, জীবন্ত মাঠের দৃশ্যে, শেষ হয়: তবুও কি তারা দেখবে না? দুই ইন্দ্রিয়, দুই রকম নিদর্শন। কানকে ডাকে মৃত অতীতের নীরবতা, চোখকে ডাকে বর্তমানের সবুজ। ধ্বংসাবশেষ তাদের বিরুদ্ধে সাক্ষ্য দেয়, ফসল তাদের পক্ষে সাক্ষ্য দেয়, আর দুটোর জবাবেই তারা দেয় একই অমনোযোগ।"
          },
          {
            "en": "The commentators are near unanimous that the reviving of dead ground is set here as a proof of the reviving of the dead. Al-Muyassar and at-Tabari both read it so: the Power that greens a barren field can raise bodies from their graves. The mockers who follow, in 32:28, ask when this decision will come, as if it were far off. The answer is under their feet each spring. He who settles seed into dust and lifts it living has already shown, in miniature, the very day they doubt.",
            "bn": "তাফসীরকারেরা প্রায় সবাই একমত: মরা জমিকে জীবিত করার কথা এখানে এসেছে মৃতকে জীবিত করার প্রমাণ হিসেবে। মুয়াসসার আর তাবারী দুজনেই এভাবে পড়েন: যে কুদরত ঊষর মাঠকে সবুজ করে, সেই কুদরতই কবর থেকে দেহগুলো তুলে আনতে পারে। পরের আয়াতে (৩২:২৮) বিদ্রূপকারীরা জিজ্ঞেস করে, এই ফয়সালা কবে আসবে, যেন তা বহু দূরের ব্যাপার। জবাবটা প্রতি বসন্তে তাদের পায়ের নিচেই। যিনি বীজকে ধুলোয় শুইয়ে আবার জীবন্ত করে তোলেন, তিনি ছোট্ট পরিসরে আগেই দেখিয়ে দিয়েছেন সেই দিনটি, যা নিয়ে তারা সন্দেহ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "At Your Own Table",
          "bn": "আপনার পাতেই নিদর্শন"
        },
        "p": [
          {
            "en": "So the verse hands you a practice, not only a doctrine. The sign it names is no rare eclipse or distant mountain; it is the food on your plate, arriving three times a day from ground that water was driven to reach. Ibn Kathir frames the whole act as God's kindness to His creatures, and the Qur'an turns the same scene toward gratitude elsewhere: We revived the dead earth and brought grain from it, so that they eat of it (36:33); will they not then give thanks (36:35)?",
            "bn": "তাই আয়াত আপনার হাতে শুধু একটা আকিদা নয়, একটা আমলও তুলে দেয়। যে নিদর্শনের কথা আয়াত বলছে, তা কোনো বিরল গ্রহণ বা দূরের পাহাড় নয়; তা আপনার পাতের খাবার। দিনে তিনবার তা আসে এমন মাটি থেকে, যেখানে পৌঁছাতে পানিকে চালিয়ে আনতে হয়েছে। ইবন কাসীর গোটা ব্যাপারটিকে দেখেন সৃষ্টির প্রতি আল্লাহর দয়া হিসেবে, আর কুরআন অন্য জায়গায় একই দৃশ্যকে শুকরিয়ার দিকে ঘুরিয়ে দেয়: আমি মরা জমিকে জীবিত করেছি আর তা থেকে দানা বের করেছি, যা থেকে তারা খায় (৩৬:৩৩); তবুও কি তারা শুকরিয়া আদায় করবে না (৩৬:৩৫)?"
          },
          {
            "en": "The move the verse asks is tiny and within reach. Before the next meal, follow the bread back: to the mill, the field, the rain that fell on a hill you have never climbed, the water steered over dry miles to one green patch. Do that once with full attention and the plate stops being ordinary. To see, in this verse, is to let a daily mercy register as mercy, and to answer it, as the earth answers water, by bringing something good forth.",
            "bn": "আয়াত যা চায়, তা ছোট্ট একটা কাজ, আর আপনার নাগালেই। পরের বার খেতে বসার আগে রুটির পথ ধরে পেছনে হাঁটুন: আটার কল পর্যন্ত, মাঠ পর্যন্ত, সেই বৃষ্টি পর্যন্ত যা পড়েছিল এমন এক পাহাড়ে যেখানে আপনি কখনো ওঠেননি, সেই পানি পর্যন্ত যাকে শুকনো মাইলের পর মাইল পার করে এক টুকরো সবুজে পৌঁছে দেওয়া হয়েছে। একবার পুরো মন দিয়ে এটা করে দেখুন, পাতের খাবার আর সাধারণ মনে হবে না। এই আয়াতের ভাষায় দেখা মানে রোজকার রহমতকে রহমত বলে টের পাওয়া, আর মাটি যেমন পানির জবাব দেয়, তেমনি ভালো কিছু ফলিয়ে তার জবাব দেওয়া।"
          }
        ]
      }
    ]
  },
  "32:29": {
    "sections": [
      {
        "h": {
          "en": "A Date Asked in Scorn",
          "bn": "বিদ্রূপের সুরে তারিখ চাওয়া"
        },
        "p": [
          {
            "en": "This verse is an answer, and its question stands one verse earlier. In 32:28 the deniers say: when is this opening, if you are truthful? At-Tabari and al-Baghawi both carry Qatada's account of what provoked it. The Companions of the Prophet ﷺ had told the idolaters that a day was coming for them in which they would find rest and ease. Al-Baghawi's wording adds that on that day judgement would be given between the two sides, and that the idolaters asked their question in mockery.",
            "bn": "এই আয়াত একটি জবাব, আর প্রশ্নটা রয়েছে ঠিক আগের আয়াতে। ৩২:২৮ আয়াতে অস্বীকারকারীরা বলে: তোমরা সত্যবাদী হলে বলো, এই ফয়সালা কবে? প্রশ্নটা কেন উঠেছিল, তাবারী ও বাগাভী দুজনেই কাতাদার বর্ণনায় তা জানান। নবী ﷺ-এর সাহাবিরা মুশরিকদের বলেছিলেন, তাঁদের জন্য এমন একটা দিন আসছে, যেদিন তাঁরা স্বস্তি পাবেন, আরাম পাবেন। বাগাভীর ভাষ্যে আরও আছে: সেদিন দুই পক্ষের মধ্যে ফয়সালা হবে। আর মুশরিকরা প্রশ্নটা করেছিল ঠাট্টা করে।"
          },
          {
            "en": "Ibn Kathir hears in the question an attempt to hurry Allah's punishment, born of disbelief, stubbornness and the conviction that it would never come. He gives the taunt its full voice: when will you prevail over us, Muhammad, as you claim you will, and be avenged on us? All we see of you and your companions is hiding, fear and humiliation. As-Sa'di and al-Muyassar read it the same way: they were hurrying on the punishment promised them, the opening that would decide between the two sides by punishing the deniers, as the believers claimed it would.",
            "bn": "ইবন কাসীর এ প্রশ্নের ভেতরে শোনেন আল্লাহর আযাবকে তাড়াতাড়ি ডেকে আনার চেষ্টা। এর পেছনে ছিল কুফর, জেদ, আর এই বিশ্বাস যে আযাব কখনো আসবেই না। তিনি খোঁটাটা পুরো গলায় তুলে ধরেন: হে মুহাম্মাদ, তুমি তো দাবি করো একদিন আমাদের উপর জয়ী হবে আর তোমার হয়ে আমাদের থেকে প্রতিশোধ নেওয়া হবে, সেটা কবে? আমরা তো তোমাকে আর তোমার সঙ্গীদের দেখি শুধু লুকিয়ে থাকতে, ভয়ে আর অপমানে। সা'দী ও মুয়াসসারও একই কথা বলেন। প্রতিশ্রুত আযাবকে তারা তাড়াতাড়ি চাইছিল। তারা চাইছিল সেই ফয়সালা, যা মুমিনদের দাবি অনুযায়ী অস্বীকারকারীদের শাস্তি দিয়ে দুই পক্ষকে আলাদা করে দেবে।"
          },
          {
            "en": "Then comes the reply, and its grammar is part of its point. At-Tabari explains that yawm, day, stands in the accusative as an answer to when, since when itself occupies the place of an accusative: they asked at what time this opening would be, and were told, on such a day. That, he notes, is how the readers recited it. Al-Qurtubi likewise takes the word as an adverb of time, and records that al-Farra allowed the nominative. The deniers asked for a date. They were given a day named by what happens on it.",
            "bn": "এরপর আসে জবাব, আর তার ব্যাকরণও বক্তব্যের অংশ। তাবারী ব্যাখ্যা করেন, ইয়াওম অর্থাৎ দিন শব্দটি যবরযুক্ত হয়েছে 'কবে' প্রশ্নের জবাব হিসেবে, কারণ 'কবে' শব্দটি নিজেই যবরের স্থানে বসে আছে। তারা জানতে চেয়েছিল, এই ফয়সালার সময় কখন? উত্তর এল: অমুক দিনে। তাবারী জানান, কারীরা এভাবেই পড়েছেন। কুরতুবীও শব্দটিকে সময়বাচক ক্রিয়াবিশেষণ ধরেন। আর তিনি উল্লেখ করেন, ফাররা পেশ দিয়ে পড়াও জায়েজ মনে করতেন। অস্বীকারকারীরা তারিখ চেয়েছিল। তাদের দেওয়া হলো একটা দিন, যার পরিচয় সেদিন যা ঘটবে তা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening That Means Deciding",
          "bn": "খুলে দেওয়া মানে মীমাংসা"
        },
        "p": [
          {
            "en": "Al-fath is usually rendered conquest or victory, but the commentators hear an older sense in it. Ibn Kathir states that the opening meant here is the one that is judgement and separation, and he lines up the Qur'an's own uses: Nuh (AS) asking, so open between me and them an opening (26:118); our Lord will gather us and then open between us with the truth (34:26); and they sought an opening, and every obstinate tyrant failed (14:15). He adds 2:89 and 8:19, where seeking the fath means asking Allah to rule between two parties.",
            "bn": "আল-ফাতহ শব্দের সাধারণ অনুবাদ বিজয়, কিন্তু তাফসীরকারেরা এর ভেতরে আরও পুরোনো একটা অর্থ শোনেন। ইবন কাসীর বলেন, এখানে সেই ফাতহ উদ্দেশ্য, যার অর্থ ফয়সালা ও দুই পক্ষকে আলাদা করে দেওয়া। তারপর তিনি কুরআনেরই কয়েকটি ব্যবহার সাজিয়ে দেন। নূহ (আঃ) দোয়া করেন, আমার ও তাদের মাঝে তুমি স্পষ্ট ফয়সালা করে দাও (২৬:১১৮)। আমাদের রব আমাদের একত্র করবেন, তারপর সত্যের সঙ্গে আমাদের মাঝে ফয়সালা করবেন (৩৪:২৬)। তারা ফয়সালা চাইল, আর প্রত্যেক উদ্ধত জালিম ব্যর্থ হলো (১৪:১৫)। তিনি ২:৮৯ ও ৮:১৯ আয়াতও যোগ করেন, যেখানে ফাতহ চাওয়া মানে দুই পক্ষের মাঝে আল্লাহর রায় চাওয়া।"
          },
          {
            "en": "Al-Qurtubi gives the same sense. Qatada, he reports, said: the fath is the judgement. A judge, al-Qurtubi explains, is called fatih and fattah because matters open out at his hands and are set apart, and he points to the prayer, our Lord, open between us and our people with the truth (7:89). Ma'arif al-Qur'an renders the word decision and remarks that this translation leaves room for both readings, a day in this world or the Day of Resurrection. A deciding is an opening: what was shut between two parties is laid open.",
            "bn": "কুরতুবীও একই অর্থ আনেন। তিনি জানান, কাতাদা বলেছেন: ফাতহ মানে ফয়সালা। কুরতুবী ব্যাখ্যা করেন, বিচারককে ফাতিহ ও ফাত্তাহ বলা হয়, কারণ তাঁর হাতে বিষয়গুলো খুলে যায়, একটা থেকে আরেকটা আলাদা হয়ে যায়। তিনি দেখান সেই দোয়া: হে আমাদের রব, আমাদের ও আমাদের কওমের মাঝে সত্যের সঙ্গে ফয়সালা করে দিন (৭:৮৯)। মাআরিফুল কুরআন শব্দটির অনুবাদ করে 'মীমাংসা', আর বলে, এ অনুবাদে দুটো পাঠই জায়গা পায়: দুনিয়ার কোনো দিন, অথবা কিয়ামতের দিন। মীমাংসা আসলে এক রকম খুলে দেওয়া: দুই পক্ষের মাঝে যা বন্ধ ছিল, তা খুলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Resurrection, Badr or Makkah",
          "bn": "কিয়ামত, বদর না মক্কা"
        },
        "p": [
          {
            "en": "Which day, then, is the Day of the Opening? At-Tabari reports from Mujahid, through Ibn Abi Najih, that it is the Day of Resurrection, and from Ibn Zayd that it is the day when the punishment comes. His own conclusion on 32:28 is that the deniers were asking when the judgement between the two sides would arrive, meaning the punishment. Al-Baghawi glosses the phrase in 32:29 directly as the Day of Resurrection, and al-Qurtubi, after setting out the alternatives, calls Mujahid's reading more fitting than the reading of the conquest.",
            "bn": "তাহলে ফয়সালার দিন কোনটি? তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদ থেকে বর্ণনা করেন, এটি কিয়ামতের দিন। আর ইবন যায়দ থেকে বর্ণনা করেন, এটি সেই দিন, যেদিন আযাব আসবে। ৩২:২৮ আয়াতে তাবারীর নিজের সিদ্ধান্ত হলো, অস্বীকারকারীরা জানতে চাইছিল দুই পক্ষের মাঝে ফয়সালা কবে আসবে, আর তা দিয়ে তারা আযাবকেই বোঝাচ্ছিল। বাগাভী ৩২:২৯ আয়াতে শব্দবন্ধটির সরাসরি ব্যাখ্যা দেন কিয়ামতের দিন বলে। আর কুরতুবী বিভিন্ন মত সাজানোর পর বলেন, মক্কা বিজয়ের মতের চেয়ে মুজাহিদের মতটিই বেশি যুক্তিযুক্ত।"
          },
          {
            "en": "Two worldly days were also proposed. At-Tabari records that others said the conquest of Makkah was meant, without naming them; al-Qurtubi names al-Farra and al-Qutabi for this view, and al-Baghawi names al-Kalbi. Al-Baghawi then reports from as-Suddi that it was the day of Badr, and gives the reason: the Companions used to tell the idolaters that Allah would help them and make them prevail, and the idolaters answered, when is this opening? On this reading the taunt was about victory in battle, and the answer pointed to the field where it came.",
            "bn": "দুনিয়ার দুটি দিনের কথাও বলা হয়েছে। তাবারী জানান, অন্য কেউ কেউ বলেছেন এখানে মক্কা বিজয় উদ্দেশ্য, তবে তিনি তাঁদের নাম বলেননি। কুরতুবী এ মতের জন্য ফাররা ও কুতাবীর নাম নেন, আর বাগাভী নাম নেন কালবীর। এরপর বাগাভী সুদ্দী থেকে বর্ণনা করেন, এটি বদরের দিন। কারণটাও তিনি জানান। সাহাবিরা মুশরিকদের বলতেন, আল্লাহ আমাদের সাহায্য করবেন আর তোমাদের উপর আমাদের জয়ী করবেন। জবাবে মুশরিকরা বলত, এই ফয়সালা কবে? এ পাঠ অনুযায়ী খোঁটাটা ছিল যুদ্ধে জয় নিয়ে, আর জবাব ইঙ্গিত করছিল সেই ময়দানের দিকে, যেখানে জয় এসেছিল।"
          },
          {
            "en": "Some commentators refuse to choose between this world and the next. Ibn Kathir explains the day as the time when Allah's wrath and punishment befall the deniers, in this world and in the Hereafter. Ma'arif al-Qur'an, following him, says the punishment may come right here in this world, as it did at Badr, or in the Hereafter, and notes that others took the day as the Day of Resurrection. Al-Muyassar describes it as the day of decision on which their punishment falls and they see death with their own eyes.",
            "bn": "কোনো কোনো তাফসীরকার দুনিয়া আর আখিরাতের মধ্যে একটাকে বেছে নেননি। ইবন কাসীর দিনটির ব্যাখ্যা দেন এভাবে: যখন অস্বীকারকারীদের উপর আল্লাহর ক্রোধ ও আযাব নেমে আসবে, দুনিয়াতে এবং আখিরাতে। মাআরিফুল কুরআন তাঁকে অনুসরণ করে বলে, আযাব এই দুনিয়াতেই আসতে পারে, যেমন বদরে এসেছিল, অথবা আখিরাতে। সঙ্গে জানায়, অন্যরা দিনটিকে কিয়ামতের দিন ধরেছেন। মুয়াসসার একে বলে সেই মীমাংসার দিন, যেদিন তাদের উপর শাস্তি নেমে আসবে, আর তারা নিজের চোখে মৃত্যু দেখবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Conquest Reading Strains",
          "bn": "বিজয়ের পাঠে যেখানে টান পড়ে"
        },
        "p": [
          {
            "en": "At-Tabari argues against the conquest reading from this very verse. The verse says that on the Day of the Opening the disbelievers' faith will not benefit them. Yet Allah had given the disbelievers repentance both before the conquest of Makkah and after it. Were the conquest meant, he reasons, there would have been no repentance for any idolater who accepted Islam after it, and there is no doubt that Allah turned in forgiveness to a great many of them after the conquest and let their faith benefit them. That, he concludes, proves his reading and the weakness of its rival.",
            "bn": "তাবারী মক্কা বিজয়ের পাঠের বিরুদ্ধে যুক্তি দেন এই আয়াত থেকেই। আয়াত বলছে, ফয়সালার দিনে কাফিরদের ঈমান তাদের কোনো উপকারে আসবে না। অথচ আল্লাহ কাফিরদের জন্য তওবার দরজা খোলা রেখেছিলেন মক্কা বিজয়ের আগেও, পরেও। তাঁর যুক্তি: যদি এখানে মক্কা বিজয় বোঝানো হতো, তাহলে বিজয়ের পর যে মুশরিকই ইসলাম গ্রহণ করত, তার তওবা কবুল হতো না। অথচ নিঃসন্দেহে বিজয়ের পর বহু মুশরিকের তওবা আল্লাহ কবুল করেছেন, আর তাদের ঈমান তাদের কাজে এসেছে। তাবারী বলেন, এ থেকেই তাঁর ব্যাখ্যার সঠিকতা আর বিপরীত মতের দুর্বলতা স্পষ্ট।"
          },
          {
            "en": "Ibn Kathir is sharper. Whoever claims this opening is the conquest of Makkah, he writes, has wandered far and erred badly. On the day of the conquest the Messenger of Allah ﷺ accepted the Islam of the tulaqa, the Makkans who were set free that day, and they numbered close to two thousand. Had the conquest been meant, he would not have accepted their Islam, because the verse says that on that day the disbelievers' faith will not benefit them. The opening, Ibn Kathir concludes, is judgement and decision, as in the verses he cites.",
            "bn": "ইবন কাসীর আরও কড়া। তিনি লেখেন, যে দাবি করে এই ফাতহ মক্কা বিজয়, সে অনেক দূরে সরে গেছে আর মারাত্মক ভুল করেছে। বিজয়ের দিন রাসূলুল্লাহ ﷺ তুলাকাদের ইসলাম কবুল করেছিলেন। তুলাকা মানে মক্কার সেই লোকেরা, যাদের সেদিন মুক্ত করে দেওয়া হয়েছিল। তাদের সংখ্যা ছিল প্রায় দুই হাজার। যদি মক্কা বিজয়ই উদ্দেশ্য হতো, তাহলে তিনি তাদের ইসলাম কবুল করতেন না, কারণ আয়াত বলছে, সেদিন কাফিরদের ঈমান তাদের কাজে আসবে না। ইবন কাসীরের সিদ্ধান্ত: ফাতহ মানে ফয়সালা ও মীমাংসা, তাঁর উদ্ধৃত আয়াতগুলোর মতোই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi still show how the worldly readings work, so the disagreement stays open. Al-Baghawi says those who took the opening as the conquest or the killing at Badr understood the verse to mean that their faith would not help them once the punishment had reached them and they were killed. Al-Qurtubi applies the denial of respite the same way: at Badr they were killed, and on the day of the conquest they fled, and Khalid ibn al-Walid overtook and killed them. On these readings the verse speaks of those struck before they believed.",
            "bn": "তবু কুরতুবী ও বাগাভী দেখান, দুনিয়ার দিন ধরে পড়লে ব্যাখ্যাটা কীভাবে খাটে। তাই মতভেদটা খোলাই থাকে। বাগাভী বলেন, যাঁরা ফাতহকে মক্কা বিজয় বা বদরের দিনের হত্যা ধরেছেন, তাঁদের মতে আয়াতের অর্থ: আযাব যখন তাদের কাছে পৌঁছে যাবে আর তারা নিহত হবে, তখন তাদের ঈমান কাজে আসবে না। কুরতুবী অবকাশ না পাওয়ার কথাটিও একইভাবে খাটান। বদরে তারা নিহত হয়েছিল, আর বিজয়ের দিন তারা পালিয়েছিল, আর খালিদ ইবনুল ওয়ালীদ তাদের ধরে ফেলে হত্যা করেছিলেন। এ পাঠে আয়াতটি তাদের কথা বলে, ঈমান আনার আগেই যারা আঘাতে পড়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Belief That Comes Compelled",
          "bn": "বাধ্য হয়ে আনা ঈমান"
        },
        "p": [
          {
            "en": "Why would faith not help on that day? As-Sa'di gives the reason in a few lines. Had the arrival of the opening brought a respite, so that the deniers could make up what they had missed now that the matter was certain to them, that would have had some sense. But when the Day of the Opening comes, the matter is finished and no room is left for the trial. Their faith does not benefit them, he says, because it has become a faith of compulsion, the belief of someone who no longer has a choice.",
            "bn": "সেদিন ঈমান কেন কাজে আসবে না? সা'দী কয়েক লাইনে কারণটা বলে দেন। ফয়সালা আসার সঙ্গে যদি অবকাশও আসত, যাতে ব্যাপারটা নিশ্চিত হয়ে যাওয়ার পর অস্বীকারকারীরা হারানো সময় পুষিয়ে নিতে পারে, তাহলে কথাটার একটা মানে থাকত। কিন্তু ফয়সালার দিন এলে বিষয়টা শেষ হয়ে যায়, পরীক্ষার আর কোনো জায়গা থাকে না। তিনি বলেন, তাদের ঈমান কাজে আসে না, কারণ তা হয়ে গেছে বাধ্য হয়ে আনা ঈমান। সেটা এমন মানুষের বিশ্বাস, যার হাতে আর বেছে নেওয়ার কিছু নেই।"
          },
          {
            "en": "Ibn Kathir binds the verse to 40:83 to 40:85. Messengers came with clear proofs and their people rejoiced in the knowledge they already had, until what they mocked closed in on them. When they saw Our might, they said: we believe in Allah alone and reject what we used to join with Him. But their faith did not benefit them once they had seen Our might, the way of Allah that has passed among His servants. At-Tabari puts it briefly: what will not benefit them is the faith they bring into being at that moment.",
            "bn": "ইবন কাসীর আয়াতটিকে ৪০:৮৩ থেকে ৪০:৮৫ আয়াতের সঙ্গে জুড়ে দেন। রাসূলগণ স্পষ্ট প্রমাণ নিয়ে এসেছিলেন, আর তাঁদের কওম নিজেদের কাছে থাকা জ্ঞান নিয়েই খুশি ছিল, যতক্ষণ না যা নিয়ে তারা ঠাট্টা করত, তা-ই তাদের ঘিরে ফেলল। আমার শাস্তি দেখে তারা বলল: আমরা এক আল্লাহর উপর ঈমান আনলাম, আর যাদের তাঁর শরিক করতাম, তাদের অস্বীকার করলাম। কিন্তু আমার শাস্তি দেখে ফেলার পর তাদের ঈমান কোনো কাজে আসেনি। এটাই আল্লাহর নিয়ম, যা তাঁর বান্দাদের মধ্যে চলে আসছে। তাবারী সংক্ষেপে বলেন: যে ঈমান তাদের কাজে আসবে না, তা হলো সেই মুহূর্তে তারা নতুন করে যে ঈমান আনবে।"
          },
          {
            "en": "The verse closes with a second denial: wa la hum yunzarun, nor will they be given respite. The commentators gloss it almost in one voice. At-Tabari and al-Muyassar say they will not be deferred for repentance and for coming back. Al-Qurtubi says they will not be delayed or granted time to repent. Al-Baghawi says they will not be given respite to repent and to offer excuses. As-Sa'di says the punishment will not be held back from them so that they might put their affairs right. Every gloss names the same lost thing: time to turn around.",
            "bn": "আয়াত শেষ হয় দ্বিতীয় একটি নাকচ দিয়ে: ওয়া লা হুম য়ুনযারূন, আর তাদের অবকাশও দেওয়া হবে না। তাফসীরকারেরা প্রায় একই সুরে এর ব্যাখ্যা দেন। তাবারী ও মুয়াসসার বলেন, তওবা করার আর ফিরে আসার জন্য তাদের সময় পিছিয়ে দেওয়া হবে না। কুরতুবী বলেন, তওবার জন্য তাদের দেরি করতে দেওয়া হবে না, সময়ও দেওয়া হবে না। বাগাভী বলেন, তওবা করার আর ওজর পেশ করার অবকাশ তাদের দেওয়া হবে না। সা'দী বলেন, তাদের উপর থেকে আযাব সরিয়ে রাখা হবে না, যাতে তারা নিজেদের অবস্থা শুধরে নিতে পারে। প্রতিটি ব্যাখ্যায় হারানো জিনিস একটাই: ফিরে দাঁড়ানোর সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Sides Are Waiting",
          "bn": "অপেক্ষায় আছে দুই পক্ষই"
        },
        "p": [
          {
            "en": "The surah's last verse, 32:30, follows: so turn away from them and wait; they too are waiting. Ibn Kathir reads it as: turn away from these idolaters and convey what your Lord has sent down to you, as in 6:106, and wait, for Allah will fulfil His promise and help you against those who oppose you. They meanwhile wait for misfortune to strike you, as in 52:30. At-Tabari: wait for what Allah will do with them, while they wait for the promised punishment and the Hour; Qatada, he reports, said the Day of Resurrection.",
            "bn": "সূরার শেষ আয়াত ৩২:৩০ এর পরেই আসে: কাজেই তাদের থেকে মুখ ফিরিয়ে নাও আর অপেক্ষা করো, তারাও অপেক্ষা করছে। ইবন কাসীরের ব্যাখ্যা: এই মুশরিকদের থেকে মুখ ফিরিয়ে নাও, আর তোমার রবের কাছ থেকে যা নাযিল হয়েছে তা পৌঁছে দাও, যেমন ৬:১০৬ আয়াতে আছে। অপেক্ষা করো, আল্লাহ তোমাকে দেওয়া ওয়াদা পূরণ করবেন আর বিরোধীদের বিরুদ্ধে তোমাকে সাহায্য করবেন। ওদিকে তারা অপেক্ষা করছে তোমার উপর বিপদ নেমে আসার, যেমন ৫২:৩০ আয়াতে আছে। তাবারীর ব্যাখ্যায়: আল্লাহ তাদের সঙ্গে কী করেন, তার অপেক্ষা করো, আর তারা অপেক্ষা করছে প্রতিশ্রুত আযাব আর কিয়ামতের। তিনি জানান, কাতাদা বলেছেন: কিয়ামতের দিন।"
          },
          {
            "en": "Whether the command to turn away still stands is disputed. Al-Baghawi and al-Qurtubi both relay from Ibn Abbas that it was abrogated by the verse of the sword in Bara'a, which al-Qurtubi quotes as kill the idolaters wherever you find them (9:5). Al-Qurtubi then records the opposite view, that the verse is not abrogated, since turning away can go together with the command to fight, as in a truce and similar cases. As-Sa'di reads the turning away as a response to talk that had sunk into ignorance and demands for punishment.",
            "bn": "মুখ ফিরিয়ে নেওয়ার নির্দেশটি এখনো বহাল আছে কি না, তা নিয়ে মতভেদ আছে। বাগাভী ও কুরতুবী দুজনেই ইবন আব্বাস থেকে বর্ণনা করেন, সূরা বারাআর তরবারির আয়াত দিয়ে এটি মানসুখ হয়ে গেছে। কুরতুবী সেই আয়াত উদ্ধৃত করেন: মুশরিকদের যেখানে পাও হত্যা করো (৯:৫)। এরপর কুরতুবী বিপরীত মতটিও উল্লেখ করেন। সে মতে আয়াতটি মানসুখ নয়, কারণ যুদ্ধের নির্দেশের সঙ্গেও মুখ ফিরিয়ে নেওয়া চলতে পারে, যেমন সন্ধি ও এ ধরনের অবস্থায়। সা'দী মুখ ফিরিয়ে নেওয়াকে দেখেন তাদের সেই কথাবার্তার জবাব হিসেবে, যা মূর্খতা আর আযাব তাড়াতাড়ি চাওয়ায় গিয়ে ঠেকেছিল।"
          },
          {
            "en": "This must be said plainly. The verse describes what it describes: Makkan idolaters who mocked the promise of judgement and demanded the punishment, and what Allah told His Prophet ﷺ about them. It licenses nothing against any living person or community. It gives no one the right to declare that another person's faith has come too late, or to treat anyone alive as already past the door. At-Tabari's own argument rests on the door having stayed open after the conquest. The Day of the Opening belongs to Allah, and so do its hour and its verdict.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে: মক্কার সেই মুশরিকরা, যারা হিসাবের প্রতিশ্রুতি নিয়ে ঠাট্টা করত আর আযাব দাবি করত, আর তাদের ব্যাপারে আল্লাহ তাঁর নবী ﷺ-কে যা বলেছেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। অন্যের ঈমান দেরিতে এসেছে, এমন ঘোষণা দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। কোনো জীবিত মানুষকে দরজার ওপারে চলে যাওয়া লোক ভাবারও অধিকার দেয় না। তাবারীর নিজের যুক্তিই দাঁড়িয়ে আছে এই কথার উপর যে বিজয়ের পরও দরজা খোলা ছিল। ফয়সালার দিন আল্লাহর, তার সময় আর তার রায়ও তাঁরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard at Friday's Dawn",
          "bn": "জুমার ফজরে শোনা সূরা"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a sound hadith to it. A narration about the whole surah, not this verse, does stand at the end of al-Baghawi's commentary, through al-Bukhari's chain. Al-Bukhari records it in his Sahih (891) from Abu Hurayra (RA): \"The Prophet ﷺ used to recite on Friday, in the Fajr prayer, Alif Lam Mim Tanzil, as-Sajda, and Hal ata 'ala al-insan.\" So the surah that closes on this question and its answer was one the Prophet ﷺ used to recite at the start of the week's gathering day.",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তবে পুরো সূরা নিয়ে একটি বর্ণনা আছে, এই আয়াত নিয়ে নয়। বাগাভী সূরার তাফসীরের শেষে বুখারীর সনদে সেটি এনেছেন। বুখারী তাঁর সহীহ গ্রন্থে (৮৯১) আবূ হুরায়রা (রাঃ) থেকে বর্ণনা করেন: \"নবী ﷺ জুমার দিন ফজরের নামাজে পড়তেন আলিফ লাম মীম তানযীল, আস-সাজদা, আর হাল আতা আলাল ইনসান।\" অর্থাৎ যে সূরা এই প্রশ্ন আর তার জবাব দিয়ে শেষ হয়, নবী ﷺ সপ্তাহের সমাবেশের দিনের শুরুতে তা পড়তেন।"
          },
          {
            "en": "Read that way, the verse is less a threat than a correction of the question. The deniers asked when. The answer told them what the day would be worth to anyone who waited for it to arrive before believing: nothing, and no more time. The useful question was never the date. It was what a person does with the days before it, while belief is still a choice and turning back is still accepted. The surah ends by sending the Prophet ﷺ back to his work and his patience, and leaves the hour with Allah.",
            "bn": "এভাবে পড়লে আয়াতটি যতটা হুমকি, তার চেয়ে বেশি প্রশ্নটাকে শুধরে দেওয়া। অস্বীকারকারীরা জিজ্ঞেস করেছিল, কবে? জবাব তাদের জানাল, ঈমান আনার আগে যে লোক দিনটা আসার অপেক্ষায় বসে থাকে, তার কাছে সেদিনের মূল্য কী: কিছুই না, আর বাড়তি সময়ও না। কাজের প্রশ্নটা কখনোই তারিখ ছিল না। প্রশ্ন ছিল, তার আগের দিনগুলো দিয়ে মানুষ কী করে, যখন ঈমান তখনো বেছে নেওয়ার বিষয় আর তওবা তখনো কবুল হয়। সূরাটি শেষ হয় নবী ﷺ-কে তাঁর কাজ আর ধৈর্যের দিকে ফিরিয়ে দিয়ে, আর সময়টা রেখে দেয় আল্লাহর হাতে।"
          }
        ]
      }
    ]
  }
});
