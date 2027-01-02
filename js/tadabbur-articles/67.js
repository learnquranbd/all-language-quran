/**
 * Tadabbur long-form articles — surah 67.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "67:1-2": {
    "sections": [
      {
        "h": {
          "en": "What Tabaraka Carries",
          "bn": "তাবারাকা শব্দে কী আছে"
        },
        "p": [
          {
            "en": "Tabaraka-lladhi bi-yadihi-l-mulk: blessed is He in whose hand is the dominion. Al-Qurtubi records that the surah is Makkan in the view of all, thirty verses long, and has two more names, al-Waqiya and al-Munjiya, the protector and the rescuer. At-Tabari glosses it with two verbs of height, ta'azama wa-ta'ala: He is magnified and exalted. The Muyassar looks instead at what reaches creation: the good of Allah and His kindness abound over all that He made.",
            "bn": "তাবারাকাল্লাযী বিয়াদিহিল মুলক: বরকতময় তিনি, রাজত্ব যাঁর হাতে। কুরতুবী জানান, সবার মতেই সূরাটি মাক্কী, আয়াত ত্রিশটি। এর আরও দুটি নাম আছে: আল-ওয়াকিয়া আর আল-মুনজিয়া, অর্থাৎ যে আগলে রাখে আর যে উদ্ধার করে। তাবারী এর অর্থ দেন উচ্চতার দুটি ক্রিয়ায়: তাআযামা ওয়া তাআলা, তিনি মহীয়ান, তিনি সমুন্নত। মুয়াসসারের নজর সৃষ্টির দিকে, যেখানে এর ফল পৌঁছায়: আল্লাহর কল্যাণ ও অনুগ্রহ তাঁর সব সৃষ্টির উপর অঢেল।"
          },
          {
            "en": "As-Sa'di holds both sides together: He is magnified and exalted, His good is abundant, and His beneficence reaches all. Al-Qurtubi adds two shorter glosses: al-Hasan's taqaddasa, He is holy, and an unnamed view that it means dama, He endures, the Lasting whose being has no first and whose continuance has no last. Ma'arif al-Qur'an starts from the root's sense of growth and increase and says that, of Allah, it means being highest in every respect, close in meaning to Allahu akbar.",
            "bn": "সা'দী দুই দিক একসঙ্গে ধরেন: তিনি মহীয়ান ও সমুন্নত, তাঁর কল্যাণ প্রচুর, তাঁর অনুগ্রহ সবার কাছে পৌঁছায়। কুরতুবী আরও দুটি ছোট ব্যাখ্যা যোগ করেন। হাসানের মতে তাবারাকা মানে তাকাদ্দাসা, তিনি পবিত্র। আরেকটি মত, যার বক্তার নাম তিনি বলেননি, অর্থ করে দামা, তিনি চিরস্থায়ী: এমন স্থায়ী, যাঁর অস্তিত্বের শুরু নেই, স্থায়িত্বের শেষ নেই। মাআরিফুল কুরআন শুরু করে ধাতুর মূল অর্থ থেকে, অর্থাৎ বৃদ্ধি ও বাড়তি। আল্লাহর বেলায় এর মানে সব দিক থেকে সর্বোচ্চ হওয়া, আল্লাহু আকবারের কাছাকাছি অর্থ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand That Holds the Kingdom",
          "bn": "রাজত্ব যাঁর হাতে"
        },
        "p": [
          {
            "en": "Alladhi bi-yadihi-l-mulk. At-Tabari explains: in His hand is the dominion of this world and the next and the authority over both, His command and decree carried out in them. As-Sa'di widens it to the upper and lower worlds: He created them and disposes of them as He wills. Ibn Kathir reads it as His free disposal of all creatures: none can reverse His judgement, and He is not asked about what He does, because of His dominance, His wisdom and His justice.",
            "bn": "আল্লাযী বিয়াদিহিল মুলক। তাবারীর ব্যাখ্যা: দুনিয়া ও আখিরাতের রাজত্ব আর দুয়ের উপর কর্তৃত্ব তাঁর হাতে, দুই জগতেই তাঁর হুকুম ও ফয়সালা কার্যকর। সা'দী পরিসর আরও বাড়ান: ঊর্ধ্বজগৎ ও নিম্নজগৎ দুটোই তাঁর হাতে। তিনিই সেগুলো সৃষ্টি করেছেন, আর যেমন চান তেমন পরিচালনা করেন। ইবন কাসীরের পাঠে এর মানে, সব সৃষ্টিকে তিনি নিজের ইচ্ছামতো পরিচালনা করেন। তাঁর ফয়সালা উল্টে দেওয়ার কেউ নেই। তিনি যা করেন তার জন্য তাঁকে জিজ্ঞেস করা হয় না, কারণ তিনি প্রবল, প্রজ্ঞাময় ও ন্যায়পরায়ণ।"
          },
          {
            "en": "Al-Qurtubi gives the reading of Ibn 'Abbas, which spells the dominion out in pairs: He honours whom He wills and abases whom He wills, gives life and gives death, enriches and impoverishes, gives and withholds. Then wa-huwa 'ala kulli shay'in qadir. At-Tabari explains that He has power over whatever He wills to do, with nothing to prevent Him and no incapacity standing between Him and it. Al-Qurtubi specifies the power as over bestowing favour and taking retribution.",
            "bn": "কুরতুবী আনেন ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা, যেখানে রাজত্বের ছবি জোড়ায় জোড়ায়: যাকে চান সম্মান দেন, যাকে চান লাঞ্ছিত করেন; জীবন দেন, মৃত্যু দেন; ধনী করেন, গরিব করেন; দেন, আবার আটকে রাখেন। তারপর ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর। তাবারী বলেন, তিনি যা করতে চান তার উপর তাঁর পূর্ণ ক্ষমতা। কোনো বাধা তাঁকে ঠেকাতে পারে না, কোনো অক্ষমতা মাঝখানে দাঁড়ায় না। কুরতুবী এই ক্ষমতার কথা বলেন নিয়ামত দান আর শাস্তিদানের প্রসঙ্গে।"
          },
          {
            "en": "On the word yad itself, the two commentaries here that address it are best reported as they stand. The Muyassar says the verse establishes the attribute of the hand for Allah, glorified and exalted, in the manner that befits His majesty. Ma'arif al-Qur'an says that yad is attributed to Allah in many places in the Qur'an while He is beyond body, limbs and organs; it counts the word among the mutashabihat, says its reality must be believed though no one can grasp its exact nature, and calls it improper to pursue the subject.",
            "bn": "ইয়াদ শব্দটি নিয়ে এখানকার যে দুটি তাফসীর কথা বলেছে, তাদের কথা যেমন আছে তেমন তুলে ধরাই ভালো। মুয়াসসার বলে, এ আয়াত থেকে আল্লাহ তাআলার জন্য হাত গুণটি সাব্যস্ত হয়, তাঁর মহিমার উপযোগী পদ্ধতিতে। মাআরিফুল কুরআন বলে, কুরআনের বহু জায়গায় ইয়াদ শব্দটি আল্লাহর দিকে সম্বন্ধিত হয়েছে, অথচ তিনি দেহ ও অঙ্গপ্রত্যঙ্গের ঊর্ধ্বে। তাই শব্দটিকে মুতাশাবিহাতের মধ্যে গণ্য করতে হয়। এর বাস্তবতায় ঈমান রাখতে হবে, তবে এর প্রকৃত ধরন কারও পক্ষে বোঝা সম্ভব নয়, আর এ বিষয়ে খোঁড়াখুঁড়ি করা অনুচিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Death, Which Life",
          "bn": "কোন মৃত্যু, কোন জীবন"
        },
        "p": [
          {
            "en": "Alladhi khalaqa-l-mawta wa-l-hayah: who created death and life. The commentators differ on which death and which life are meant. Al-Baghawi carries, through 'Ata', the reading of Ibn 'Abbas: death in this world and life in the Hereafter. Al-Baghawi also carries Qatada's reading, that it means a person's death and life in this world, and at-Tabari's gloss runs the same way: He caused to die whom He willed, and gave life to whom He willed, until a fixed term.",
            "bn": "আল্লাযী খালাকাল মাওতা ওয়াল হায়াহ: যিনি সৃষ্টি করেছেন মৃত্যু ও জীবন। কোন মৃত্যু আর কোন জীবনের কথা, তা নিয়ে তাফসীরকারদের মত এক নয়। বাগাভী আতার সূত্রে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: দুনিয়ার মৃত্যু আর আখিরাতের জীবন। বাগাভী কাতাদার ব্যাখ্যাও আনেন, যাঁর মতে এখানে মানুষের দুনিয়ার মৃত্যু ও জীবনের কথা। তাবারীর ব্যাখ্যাও সেদিকে যায়: তিনি যাকে চেয়েছেন মৃত্যু দিয়েছেন, যাকে চেয়েছেন জীবন দিয়েছেন, এক নির্দিষ্ট মেয়াদ পর্যন্ত।"
          },
          {
            "en": "Ibn Kathir reads the pair as a sequence: Allah brought creatures out of non-existence in order to test them. He compares 2:28, how can you disbelieve in Allah when you were dead and He gave you life, then He will cause you to die and then give you life; there the first state, non-existence, is named death, and this coming into being is named life. Al-Qurtubi reports a reading from Muqatil close to it: death is the drop, the clot and the lump of flesh, and life is the making of a human being with the spirit breathed in. Al-Qurtubi calls it a good saying.",
            "bn": "ইবন কাসীর জোড়াটিকে পড়েন একটা ধারাবাহিকতা হিসেবে: পরীক্ষা করার জন্যই আল্লাহ সৃষ্টিকে অনস্তিত্ব থেকে অস্তিত্বে এনেছেন। তিনি মিলিয়ে দেখান ২:২৮ আয়াতের সঙ্গে: কীভাবে তোমরা আল্লাহকে অস্বীকার করো, অথচ তোমরা ছিলে মৃত, তিনি তোমাদের জীবন দিলেন, আবার মৃত্যু দেবেন, আবার জীবিত করবেন। সেখানে প্রথম অবস্থা, অর্থাৎ অনস্তিত্বকে বলা হয়েছে মৃত্যু, আর এই অস্তিত্বে আসাকে বলা হয়েছে জীবন। কুরতুবী মুকাতিলের কাছাকাছি এক মত আনেন: মৃত্যু মানে নুতফা, আলাকা ও মুদগা, আর জীবন মানে রূহ ফুঁকে দিয়ে মানুষ বানানো। কুরতুবী একে উত্তম কথা বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Death Is Named First",
          "bn": "মৃত্যুর নাম কেন আগে"
        },
        "p": [
          {
            "en": "Why does death come before life? Al-Baghawi and al-Qurtubi each record two reasons, both introduced with 'it is said'. The first: death is put first because it is nearer to subjugation, al-qahr, and al-Qurtubi compares 42:49, where daughters are named before sons: He grants females to whom He wills. The second: death is put first because it is older, since at the start things were in the condition of death, like the drop of fluid and the dust, and life then came upon them. Ibn Kathir's reading through 2:28 sits with this second reason.",
            "bn": "জীবনের আগে মৃত্যুর উল্লেখ কেন? বাগাভী ও কুরতুবী দুজনেই দুটি কারণ আনেন, দুটোই 'বলা হয়' দিয়ে শুরু। প্রথম কারণ: মৃত্যু কাহরের, অর্থাৎ দমিয়ে দেওয়ার বেশি কাছাকাছি, তাই আগে। কুরতুবী এখানে ৪২:৪৯ আয়াতের তুলনা দেন, যেখানে ছেলের আগে মেয়ের কথা এসেছে: তিনি যাকে ইচ্ছা কন্যা দান করেন। দ্বিতীয় কারণ: মৃত্যু পুরোনো, তাই আগে। শুরুতে সব কিছু মৃত্যুর অবস্থায় ছিল, যেমন বীর্যবিন্দু আর মাটি, তারপর তাতে জীবন এসেছে। ইবন কাসীরের ২:২৮ দিয়ে পড়া এই দ্বিতীয় কারণের সঙ্গেই মেলে।"
          },
          {
            "en": "Al-Qurtubi adds a third as a separate point: the person most strongly moved to work is the one who sets his death before his eyes, so death comes first as the more important to the purpose the verse drives at. Qatada, in at-Tabari, puts the matter in one line: Allah humbled the son of Adam by death. At-Tabari, Ibn Kathir and al-Qurtubi also carry the line as something the Prophet ﷺ used to say, but each time from Qatada with no Companion named, and none of them grades it. The reasons stand side by side, and this article chooses none.",
            "bn": "কুরতুবী আলাদা আলোচনায় তৃতীয় একটি কারণ যোগ করেন। আমলের সবচেয়ে জোরালো তাড়না পায় সেই মানুষ, যে নিজের মৃত্যুকে চোখের সামনে রাখে। আয়াত যে উদ্দেশ্যে কথা বলছে, তার বিচারে মৃত্যুই বেশি গুরুত্বপূর্ণ, তাই আগে। তাবারীতে কাতাদা পুরো কথাটা এক বাক্যে বলেন: আল্লাহ আদমসন্তানকে মৃত্যু দিয়ে নত করেছেন। তাবারী, ইবন কাসীর ও কুরতুবী বাক্যটি নবী ﷺ-এর কথা হিসেবেও আনেন, তবে প্রতিবারই কাতাদা থেকে, মাঝে কোনো সাহাবীর নাম নেই, আর কেউই এর মান উল্লেখ করেননি। কারণগুলো পাশাপাশি থাকুক; এ লেখা কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Death, Brought as a Ram",
          "bn": "দুম্বার রূপে মৃত্যু"
        },
        "p": [
          {
            "en": "If death is created, what is it? Ibn Kathir notes that those who hold death to be an existent thing cite this verse, since death here is something created. Al-Qurtubi gives the scholars' account: death is not sheer non-existence or pure annihilation but the cutting of the spirit's tie to the body, its parting from it, a change of state and a move from abode to abode, and life is the reverse. Al-Baghawi then carries from Ibn 'Abbas that death was created in the form of a ram, and life in the form of a mare.",
            "bn": "মৃত্যু যদি সৃষ্টি হয়, তবে তা কী? ইবন কাসীর জানান, যাঁরা মৃত্যুকে অস্তিত্বশীল কিছু মনে করেন, তাঁরা এ আয়াতকে দলিল হিসেবে আনেন, কারণ এখানে মৃত্যুকে সৃষ্ট বলা হয়েছে। কুরতুবী আলেমদের ব্যাখ্যা দেন: মৃত্যু নিছক অনস্তিত্ব বা পুরোপুরি বিলুপ্তি নয়। এ হলো দেহের সঙ্গে রূহের বন্ধন ছিঁড়ে যাওয়া, দুয়ের বিচ্ছেদ, অবস্থার বদল, এক ঘর থেকে আরেক ঘরে চলে যাওয়া। জীবন এর উল্টো। বাগাভী এরপর ইবন আব্বাস (রাঃ) থেকে আনেন যে মৃত্যুকে সৃষ্টি করা হয়েছে দুম্বার আকৃতিতে, আর জীবনকে ঘোটকীর আকৃতিতে।"
          },
          {
            "en": "Al-Qurtubi relays that report too, through ath-Tha'labi and al-Qushayri, and answers it. It is Allah who truly causes death, he says, with angels as the means. Death is shown as a ram only in the Hereafter, and slaughtered on the Sirat, according to the sound report; what is said from Ibn 'Abbas needs a sound report to settle it. The ram report is in al-Bukhari's Sahih (no. 4730), from Abu Sa'id al-Khudri (RA), and it stands whole in the reflection on 19:39.",
            "bn": "কুরতুবীও সা'লাবী ও কুশাইরীর সূত্রে বর্ণনাটি আনেন, তারপর এর জবাব দেন। তিনি বলেন, প্রকৃতপক্ষে মৃত্যু দেন আল্লাহ, ফেরেশতারা কেবল মাধ্যম। মৃত্যুকে দুম্বার রূপ দেওয়া হবে কেবল আখিরাতে, আর সিরাতের উপর তাকে জবাই করা হবে, সহীহ খবরে যেমন এসেছে। ইবন আব্বাস (রাঃ)-এর নামে যা বলা হয়, তা মানতে হলে সংশয় দূর করার মতো সহীহ বর্ণনা দরকার। দুম্বার বর্ণনাটি আছে সহীহ বুখারীতে (নং ৪৭৩০), আবু সাঈদ খুদরী (রাঃ) থেকে। এর পুরো পাঠ আছে ১৯:৩৯ আয়াতের আলোচনায়।"
          },
          {
            "en": "In that narration the Messenger of Allah ﷺ describes a caller who shows the ram first to the people of Paradise. They crane their necks, look, and know it as death, for every one of them has seen it. The people of the Fire are shown it in the same way and give the same answer. Then it is slaughtered, and each group is told that it will stay for ever and that there is no more death. The thing this verse calls created is itself brought to an end, in front of all who once met it. What follows is a life in which nothing is left to test.",
            "bn": "সেই বর্ণনায় রাসূলুল্লাহ ﷺ এক ঘোষকের কথা বলেন, যে দুম্বাটিকে প্রথমে দেখাবে জান্নাতবাসীদের। তারা ঘাড় উঁচু করে তাকাবে আর চিনবে, এ তো মৃত্যু, কারণ তাদের সবাই তাকে দেখে ফেলেছে। জাহান্নামবাসীদেরও একইভাবে দেখানো হবে, তাদের জবাবও হবে একই। তারপর তাকে জবাই করা হবে, আর দুই দলকেই জানানো হবে, তারা থাকবে চিরকাল, আর মৃত্যু নেই। এ আয়াত যাকে সৃষ্ট বলেছে, তারই শেষ হবে সেখানে, যারা একদিন তার মুখোমুখি হয়েছিল তাদের সবার চোখের সামনে। এরপর যে জীবন, তাতে পরীক্ষার আর কিছু বাকি থাকে না।"
          },
          {
            "en": "The narration ends with the Prophet ﷺ reciting 19:39: and warn them of the Day of regret, when the matter is decided, while they are heedless and do not believe. Muslim has it as well (no. 2849), with a narrator's addition that the ram is made to stand between Paradise and the Fire; neither wording names the Sirat. Both collectors place it in their Sahih. Ma'arif al-Qur'an, following al-Qurtubi, reads it as death taking a concrete form in the Hereafter without implying that death is a body in this world.",
            "bn": "বর্ণনার শেষে নবী ﷺ ১৯:৩৯ আয়াত তিলাওয়াত করেন: আর তাদের সতর্ক করো আক্ষেপের দিন সম্পর্কে, যখন সব ফয়সালা হয়ে যাবে, অথচ তারা গাফিল, তারা ঈমান আনে না। সহীহ মুসলিমেও হাদীসটি আছে (নং ২৮৪৯), সেখানে এক বর্ণনাকারীর সংযোজন: দুম্বাটিকে জান্নাত ও জাহান্নামের মাঝখানে দাঁড় করানো হবে। কুরতুবী যে সিরাতের কথা বলেছেন, কোনো শব্দেই তার নাম নেই। দুই সংকলকই হাদীসটি নিজ নিজ সহীহ গ্রন্থে রেখেছেন। মাআরিফুল কুরআন কুরতুবীকে অনুসরণ করে একে পড়ে আখিরাতে মৃত্যুর মূর্ত রূপ নেওয়া হিসেবে। এর মানে এই নয় যে দুনিয়াতেও মৃত্যু কোনো দেহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Best in Deed, Not Most",
          "bn": "উত্তম আমল, বেশি আমল নয়"
        },
        "p": [
          {
            "en": "Li-yabluwakum ayyukum ahsanu 'amala: to test you, which of you is best in deed. Ibn Kathir glosses ahsan as khayr, best, and cites Muhammad ibn 'Ajlan: He did not say most in deed. Ma'arif al-Qur'an draws the same line: what counts is quality rather than quantity, which is why deeds will be weighed on the Day of Judgement and not counted. At-Tabari names what the test looks for: which of you is more obedient to Allah and quicker to seek His pleasure.",
            "bn": "লিইয়াবলুওয়াকুম আইয়ুকুম আহসানু আমালা: তোমাদের পরীক্ষা করার জন্য, আমলে কে সবচেয়ে উত্তম। ইবন কাসীর আহসানের অর্থ করেন খাইর, অর্থাৎ শ্রেষ্ঠ, আর মুহাম্মাদ ইবন আজলানের কথা আনেন: তিনি বলেননি, আমলে কে বেশি। মাআরিফুল কুরআনও একই রেখা টানে: গুনতি নয়, মানই আসল। সে জন্যই কিয়ামতের দিন আমল গোনা হবে না, ওজন করা হবে। পরীক্ষাটা কী খোঁজে, তাবারী তা বলে দেন: তোমাদের মধ্যে কে আল্লাহর বেশি অনুগত, কে তাঁর সন্তুষ্টির খোঁজে বেশি দ্রুত।"
          },
          {
            "en": "What makes a deed best? Al-Baghawi carries the answer of Fudayl ibn 'Iyad: the most sincere and the most correct. A deed is not accepted, Fudayl said, until it is both: sincere when it is for Allah, correct when it follows the Sunnah. As-Sa'di glosses the phrase with the same pair, akhlasuhu wa-aswabuhu, without naming anyone, and the Muyassar has best and most sincere. Al-Baghawi and al-Qurtubi also carry a report from Ibn 'Umar that the Prophet ﷺ explained it as most scrupulous about what Allah forbade and quickest in obeying Him; neither gives it a chain or a grading.",
            "bn": "আমল উত্তম হয় কিসে? বাগাভী ফুদাইল ইবন ইয়াদের জবাব আনেন: যা সবচেয়ে খাঁটি, আর সবচেয়ে সঠিক। ফুদাইল বলেছেন, খাঁটি ও সঠিক দুটোই না হওয়া পর্যন্ত আমল কবুল হয় না। খাঁটি, যখন তা আল্লাহর জন্য; সঠিক, যখন তা সুন্নাহ মোতাবেক। সা'দীও একই জোড়া দিয়ে অর্থ করেন, আখলাসুহু ওয়া আসওয়াবুহু, কারও নাম না নিয়ে। মুয়াসসারে আছে: শ্রেষ্ঠ ও সবচেয়ে খাঁটি। বাগাভী ও কুরতুবী ইবন উমর (রাঃ) থেকে একটি বর্ণনাও আনেন যে নবী ﷺ এর ব্যাখ্যা দিয়েছেন এভাবে: আল্লাহর নিষেধ থেকে যে সবচেয়ে বেশি বেঁচে চলে, আর তাঁর আনুগত্যে সবচেয়ে দ্রুত। তাঁদের কেউই এর সনদ বা মান উল্লেখ করেননি।"
          },
          {
            "en": "Two early readings narrow the test further. Al-Hasan, in al-Baghawi: which of you is most detached from the world and most ready to leave it. As-Suddi, in al-Qurtubi: which of you remembers death most, prepares for it best, and fears it most. The same phrase closes 18:7, on the adornment placed on the earth, and al-Qurtubi refers the reader back to his discussion in Surah al-Kahf; that verse has its own article here.",
            "bn": "দুটি প্রাচীন ব্যাখ্যা পরীক্ষাটিকে আরও নির্দিষ্ট করে। বাগাভীতে হাসানের কথা: দুনিয়ার প্রতি কে সবচেয়ে নির্লিপ্ত, তা ছেড়ে যেতে কে সবচেয়ে প্রস্তুত। কুরতুবীতে সুদ্দীর কথা: কে মৃত্যুকে সবচেয়ে বেশি স্মরণ করে, তার জন্য সবচেয়ে ভালো প্রস্তুতি নেয়, আর তাকে সবচেয়ে বেশি ভয় করে। একই বাক্যাংশ ১৮:৭ আয়াতের শেষেও আছে, যেখানে জমিনের সাজসজ্জার কথা। কুরতুবী পাঠককে সূরা কাহফে তাঁর আলোচনার দিকে ফিরিয়ে দেন; সে আয়াতের আলাদা প্রবন্ধ এখানে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Might That Forgives",
          "bn": "যে পরাক্রম ক্ষমা করে"
        },
        "p": [
          {
            "en": "Wa-huwa-l-'azizu-l-ghafur: and He is the Mighty, the Forgiving. At-Tabari: al-'Aziz is the strong, severe in His retribution on whoever disobeys Him and opposes His command; al-Ghafur forgives the sins of whoever turns to Him and repents of them. The Muyassar gives al-'Aziz as He whom nothing can defeat, and adds that the verse urges acts of obedience and deters from committing sins.",
            "bn": "ওয়া হুয়াল আযীযুল গাফূর: আর তিনি পরাক্রমশালী, ক্ষমাশীল। তাবারীর ব্যাখ্যায় আল-আযীয মানে শক্তিমান, যে তাঁর নাফরমানি করে ও হুকুম অমান্য করে তাকে শাস্তি দিতে তিনি কঠোর। আর আল-গাফূর মানে, যে তাঁর দিকে ফেরে ও গুনাহ থেকে তওবা করে, তার গুনাহ তিনি মাফ করেন। মুয়াসসারের ব্যাখ্যায় আল-আযীয তিনি, যাঁকে কোনো কিছুই অক্ষম করতে পারে না। সেখানে আরও আছে: আয়াতটি আনুগত্যের কাজে উৎসাহ দেয়, আর গুনাহ করা থেকে সাবধান করে।"
          },
          {
            "en": "Ibn Kathir dwells on how the two names meet. He is the Mighty, the Great, whose side cannot be breached, and with that He forgives whoever turns back to Him after disobeying; though He is mighty, He forgives, shows mercy, pardons and overlooks. As-Sa'di widens al-Ghafur to the wrongdoers, the remiss and the sinners, especially when they repent: He forgives their sins even if they reach the clouds of the sky, and covers their faults even if they fill the world.",
            "bn": "দুই নাম কীভাবে মিলেছে, ইবন কাসীর তা নিয়ে খানিক থামেন। তিনি পরাক্রমশালী, মহান, তাঁর সীমানা অলঙ্ঘ্য। তবু নাফরমানির পর যে তাঁর দিকে ফেরে, তাকে তিনি মাফ করেন। পরাক্রমশালী হয়েও তিনি ক্ষমা করেন, দয়া করেন, মার্জনা করেন, ছাড় দেন। সা'দী আল-গাফূরের পরিসর বাড়ান অন্যায়কারী, ত্রুটিকারী ও গুনাহগারদের পর্যন্ত, বিশেষ করে যখন তারা তওবা করে। তাদের গুনাহ আসমানের মেঘ ছুঁলেও তিনি মাফ করেন, তাদের দোষ দুনিয়া ভরে ফেললেও তিনি ঢেকে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Surah That Intercedes",
          "bn": "যে সূরা সুপারিশ করে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the surah with a hadith he takes from Ahmad and notes in the four Sunan. At-Tirmidhi's wording (no. 2891), from Abu Hurayra, is: 'Indeed a surah of the Qur'an, thirty verses, interceded for a man until he was forgiven, and it is Surah Tabaraka-lladhi bi-yadihi-l-mulk.' At-Tirmidhi grades it hasan, and Ibn Kathir and al-Qurtubi both report that grading. Abu Dawud has it as well (no. 1400), with the verb in the present: it intercedes for its companion until he is forgiven.",
            "bn": "ইবন কাসীর সূরার শুরুতে একটি হাদীস আনেন আহমাদ থেকে, আর জানান যে চারটি সুনান গ্রন্থেও তা আছে। আবু হুরায়রা (রাঃ) থেকে তিরমিযীর শব্দ (নং ২৮৯১): 'কুরআনের ত্রিশ আয়াতের একটি সূরা এক ব্যক্তির জন্য সুপারিশ করেছে, শেষে তাকে মাফ করে দেওয়া হয়েছে। সেটি হলো সূরা তাবারাকাল্লাযী বিয়াদিহিল মুলক।' তিরমিযী একে হাসান বলেছেন, আর ইবন কাসীর ও কুরতুবী দুজনেই সেই মান উল্লেখ করেন। আবু দাউদেও হাদীসটি আছে (নং ১৪০০), সেখানে ক্রিয়াটি বর্তমান কালে: সূরাটি তার সঙ্গীর জন্য সুপারিশ করে, যতক্ষণ না তাকে মাফ করা হয়।"
          },
          {
            "en": "At-Tirmidhi also records (no. 2890), from Ibn 'Abbas, that a Companion pitched his tent over a grave without knowing it was one, and heard a person in it reciting the surah to its end. When he told the Prophet ﷺ, he said: 'It is the defender, it is the deliverer; it delivers him from the punishment of the grave.' At-Tirmidhi calls it hasan gharib from this route. Ibn Kathir, by contrast, rejects a longer tale of the surah pleading in the grave as munkar jiddan, very objectionable, for a weak narrator. The surah itself then turns to the heavens, in 67:3 and 67:4.",
            "bn": "তিরমিযী ইবন আব্বাস (রাঃ) থেকে আরও বর্ণনা করেন (নং ২৮৯০): এক সাহাবী না জেনে একটি কবরের উপর তাঁবু খাটান, আর শুনতে পান ভেতরে কেউ সূরাটি শেষ পর্যন্ত তিলাওয়াত করছে। তিনি নবী ﷺ-কে জানালে নবী ﷺ বলেন: 'এটি রক্ষাকারী, এটি মুক্তিদাতা; এটি তাকে কবরের আজাব থেকে মুক্তি দেয়।' তিরমিযী একে এই সূত্রে হাসান গরীব বলেছেন। অন্যদিকে কবরে সূরাটির সুপারিশ নিয়ে এক দীর্ঘ কাহিনিকে ইবন কাসীর মুনকার জিদ্দান, অর্থাৎ অত্যন্ত আপত্তিকর বলে নাকচ করেন, এক দুর্বল বর্ণনাকারীর কারণে। এরপর সূরাটি নিজেই আসমানের দিকে চোখ ফেরায়, ৬৭:৩ ও ৬৭:৪ আয়াতে।"
          }
        ]
      }
    ]
  },
  "67:3-4": {
    "sections": [
      {
        "h": {
          "en": "A Maker Who Invites Inspection",
          "bn": "যাচাই করার খোলা ডাক"
        },
        "p": [
          {
            "en": "Alladhi khalaqa sab'a samawatin tibaqa: He who created seven heavens in layers. The verse opens with alladhi, the relative word that has carried the surah since its first line, so the portrait of Allah simply continues: blessed is He in whose hand is the dominion, who created death and life, who created the seven heavens. At-Tabari begins his comment by saying that Allah is here informing about His own attribute. Nothing is commanded until the middle of 67:3, and the first command, when it comes, is to look.",
            "bn": "আল্লাযী খালাকা সাব'আ সামাওয়াতিন তিবাকা: যিনি স্তরে স্তরে সাতটি আসমান সৃষ্টি করেছেন। আয়াত শুরু হয়েছে 'আল্লাযী' দিয়ে। সূরার প্রথম লাইন থেকে এই শব্দটিই বর্ণনাকে টেনে নিয়ে চলেছে, তাই আল্লাহর পরিচয় এখানে থামে না, এগিয়ে যায়। বরকতময় তিনি, যাঁর হাতে রাজত্ব; যিনি মৃত্যু ও জীবন সৃষ্টি করেছেন; যিনি সাত আসমান সৃষ্টি করেছেন। তাবারী আলোচনা শুরু করেন এ কথা বলে যে আল্লাহ এখানে নিজের গুণের খবর দিচ্ছেন। ৬৭:৩ আয়াতের মাঝামাঝি পর্যন্ত কোনো আদেশ নেই। প্রথম যে আদেশটি আসে, সেটি দেখার আদেশ।"
          },
          {
            "en": "The placement carries the point. 67:2, which has its own article, names the purpose of death and life: to test which of you is best in deed. The very next verse presents the One who sets that test through a piece of His own work, and offers the work for inspection. At-Tabari, paraphrasing 67:4, addresses the reader as ya ibn Adam, O son of Adam; Qatada's gloss on futur in his report does the same, and al-Baghawi writes the phrase into ma tara. The verse speaks to every human eye.",
            "bn": "আয়াতের অবস্থানেই কথাটা লুকিয়ে আছে। ৬৭:২ আয়াত, যার আলাদা প্রবন্ধ আছে, মৃত্যু ও জীবনের উদ্দেশ্য বলে দেয়: আমলে কে সবচেয়ে উত্তম, তা পরীক্ষা করা। ঠিক পরের আয়াতেই যিনি এ পরীক্ষা নেন, তিনি নিজের সৃষ্টির একটি নমুনা সামনে রেখে পরিচয় দেন, আর সেটি যাচাই করে দেখতে বলেন। তাবারী ৬৭:৪ আয়াতের ব্যাখ্যায় পাঠককে ডাকেন 'ইয়া ইবনা আদম', হে আদমসন্তান বলে। তাঁর উদ্ধৃত বর্ণনায় কাতাদাও ফুতূরের ব্যাখ্যায় একই ডাক দেন, আর বাগাভী কথাটা 'মা তারা'-র ব্যাখ্যার ভেতরেই বসিয়ে দেন। আয়াতের কথা তাই প্রতিটি মানুষের চোখের উদ্দেশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seven, in Layers",
          "bn": "স্তরে স্তরে সাত আসমান"
        },
        "p": [
          {
            "en": "Tibaq is explained the same way by nearly every commentary fetched. At-Tabari: tabaqan fawqa tabaq, layer above layer, some of them above others. Al-Baghawi: layer upon layer. As-Sa'di adds a negative to fix the sense: each one above the other, and not one single layer. The Muyassar chooses mutanasiqa, well ordered and in harmony, some above others. Al-Qurtubi gives the plain meaning, some above others, and then reports from Ibn Abbas that the part of them which is joined is their edges.",
            "bn": "তিবাক শব্দের ব্যাখ্যায় সংগৃহীত প্রায় সব তাফসীর একই কথা বলে। তাবারী: তবাকান ফাওকা তবাক, স্তরের উপর স্তর, একটির উপর আরেকটি। বাগাভীও বলেন স্তরের উপর স্তর। সা'দী অর্থটা পাকা করতে একটি না-বাচক কথা জুড়ে দেন: প্রতিটি অপরটির উপরে, সবগুলো মিলে একটিমাত্র স্তর নয়। মুয়াসসার বেছে নেয় 'মুতানাসিকা' শব্দটি, অর্থাৎ সুবিন্যস্ত ও পরস্পর মানানসই, একটির উপর আরেকটি। কুরতুবী সরল অর্থ দেন, একটির উপর আরেকটি। তারপর ইবন আব্বাস (রাঃ) থেকে বর্ণনা আনেন যে আসমানগুলোর যে অংশ পরস্পর লেগে আছে, তা তাদের কিনারা।"
          },
          {
            "en": "Al-Qurtubi also sets out the grammar. Tibaq may describe the seven, an adjective formed from a verbal noun; or it may be a verbal noun meaning mutabaqa, so that He created seven heavens and fitted them one to another; or, on Sibawayh's view, a second object, which would make khalaqa mean made. It is the plural of tabaq, like jamal and jimal, or of tabaqa. To show the word in living speech he cites Aban ibn Taghlib, who heard a Bedouin disparage a man: his evil comes in layers, and his good does not last.",
            "bn": "কুরতুবী শব্দটির ব্যাকরণও খুলে দেখান। তিবাক হতে পারে সাতটি আসমানের বিশেষণ, যা গড়া হয়েছে ক্রিয়াবাচক বিশেষ্য থেকে। আবার নিজেই ক্রিয়াবাচক বিশেষ্য হতে পারে, অর্থ মুতাবাকা; তখন মানে দাঁড়ায়, তিনি সাত আসমান সৃষ্টি করে একটিকে আরেকটির সঙ্গে মিলিয়ে বসিয়েছেন। সিবাওয়াইহের মতে এটি ক্রিয়ার দ্বিতীয় কর্ম, আর তাহলে খালাকা অর্থ হয় বানানো। শব্দটি তবাকের বহুবচন, যেমন জামাল থেকে জিমাল, কিংবা তবাকার। মুখের ভাষায় শব্দটি কেমন চলে, তা দেখাতে তিনি আবান ইবন তাগলিবের কথা আনেন। তিনি এক বেদুইনকে এক লোকের নিন্দা করতে শুনেছিলেন: তার মন্দ স্তরে স্তরে জমা, আর তার ভালো টেকে না।"
          },
          {
            "en": "Whether the layers touch is a question Ibn Kathir raises himself. Are they continuous, one resting on another, or separate, with empty space between them? He reports two views and calls the second the more correct, pointing to the hadith of the Isra' and other reports, which he names without quoting. The Ibn Abbas report in al-Qurtubi, that the joined part is their edges, sits beside this without settling it. The verse says tibaq and stops there, and the article leaves the question where the commentators left it.",
            "bn": "স্তরগুলো একটি আরেকটির সঙ্গে লেগে আছে কি না, এ প্রশ্ন ইবন কাসীর নিজেই তোলেন। এগুলো কি একটানা, একটির উপর আরেকটি ভর দিয়ে আছে? নাকি আলাদা আলাদা, মাঝে ফাঁকা জায়গা? তিনি দুটি মত উল্লেখ করেন এবং দ্বিতীয়টিকে বেশি সঠিক বলেন। প্রমাণ হিসেবে তিনি ইসরা বা রাত্রিভ্রমণের হাদীস ও অন্যান্য বর্ণনার কথা বলেন, তবে কোনোটির ভাষ্য উদ্ধৃত করেন না। কুরতুবীতে ইবন আব্বাস (রাঃ)-এর যে বর্ণনা, কিনারাগুলো লেগে আছে, সেটি এর পাশে থাকে, প্রশ্নের মীমাংসা করে না। আয়াত নিজে 'তিবাক' বলে থেমে গেছে। তাফসীরকারেরা প্রশ্নটা যেখানে রেখেছেন, এ প্রবন্ধও সেখানেই রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tafawut, Read Two Ways",
          "bn": "তাফাউত, দুই রকম পাঠে"
        },
        "p": [
          {
            "en": "Ma tara fi khalqi r-Rahmani min tafawut: you see no tafawut in the creation of the Most Merciful. Here the reciters divide. At-Tabari reports that most readers of Madinah and Basra, with some Kufans, read tafawut, with an alif, while most readers of Kufa read tafawwut, the waw doubled and no alif. Al-Qurtubi and al-Baghawi name the Kufans as Hamza and al-Kisa'i, and al-Qurtubi adds that it was the reading of Ibn Mas'ud and his companions. At-Tabari's verdict: both are well-known readings with one meaning.",
            "bn": "মা তারা ফী খালকির রাহমানি মিন তাফাউত: দয়াময়ের সৃষ্টিতে তুমি কোনো তাফাউত দেখবে না। এখানে কারীদের পাঠ দুই ভাগ হয়ে যায়। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী এবং কূফার কয়েকজন পড়েছেন 'তাফাউত', আলিফসহ। আর কূফার অধিকাংশ কারী পড়েছেন 'তাফাওউত', ওয়াওয়ে তাশদীদ দিয়ে, আলিফ ছাড়া। কুরতুবী ও বাগাভী কূফার কারীদের নাম বলেন: হামযা ও কিসাঈ। কুরতুবী যোগ করেন, এটি ইবন মাসউদ (রাঃ) ও তাঁর সঙ্গীদেরও পাঠ। তাবারীর সিদ্ধান্ত: দুটিই সুপরিচিত পাঠ, আর দুটির অর্থ একই।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi call them two dialect forms of one word, like tahammul and tahamul, and at-Tabari sets la tusa'ir beside la tusa''ir as a parallel. Al-Qurtubi then records a small dispute. Abu 'Ubayd preferred tafawwut, arguing from a saying of 'Abd ar-Rahman ibn Abi Bakr. An-Nahhas rejected that: the verb in the saying means deciding over someone's head, and tafawut suits the verse better, since it is said of things that differ and stand apart, and the verse before it has just spoken of layers.",
            "bn": "কুরতুবী ও বাগাভী বলেন, এ দুটি একই শব্দের দুই রকম আঞ্চলিক রূপ, যেমন তাহাম্মুল আর তাহামুল। তাবারী উদাহরণ দেন 'লা তুসা'ইর' আর 'লা তুসা''ইর'। তারপর কুরতুবী একটি ছোট বিতর্ক তুলে ধরেন। আবু উবায়দ 'তাফাওউত' পাঠটি পছন্দ করতেন, আর যুক্তি দিতেন আবদুর রহমান ইবন আবী বকরের একটি উক্তি দিয়ে। নাহহাস সে যুক্তি নাকচ করেন। তাঁর কথা, ওই উক্তিতে ক্রিয়াটির অর্থ কাউকে না জিজ্ঞেস করে তার ব্যাপারে নিজে সিদ্ধান্ত নেওয়া। আয়াতে 'তাফাউত'-ই বেশি মানানসই, কারণ শব্দটি বলা হয় এমন জিনিসের বেলায়, যা পরস্পর ভিন্ন ও দূরে দূরে। তা ছাড়া ঠিক আগেই আয়াতে স্তরের কথা এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Tafawut in What ar-Rahman Made",
          "bn": "আর-রাহমানের সৃষ্টিতে কোনো 'তাফাউত' নেই"
        },
        "p": [
          {
            "en": "What would a tafawut be? Al-Qurtubi and al-Baghawi trace it to fawt, one thing outrunning another, so that a flaw appears where the parts fail to stay level. Al-Qurtubi supports this with a gloss from Ibn Abbas, min tafarruq, any coming apart. At-Tabari, and Qatada in his report, say simply ikhtilaf, discrepancy. Ibn Kathir piles up the negations: no discrepancy, no discord, no contradiction, no deficiency, no defect, no gap; rather it is harmonious and level. The Muyassar pairs ikhtilaf with tabayun, divergence.",
            "bn": "তাফাউত আসলে কী? কুরতুবী ও বাগাভী শব্দটির মূল খুঁজে পান 'ফাওত'-এ, অর্থাৎ একটি জিনিস আরেকটিকে ছাড়িয়ে চলে যাওয়া। অংশগুলো সমান তালে না থাকলে সেখানে খুঁত দেখা দেয়। কুরতুবী এর সমর্থনে ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: 'মিন তাফাররুক', কোনো বিচ্ছিন্নতা। তাবারী এবং তাঁর উদ্ধৃত বর্ণনায় কাতাদা সোজা বলেন: ইখতিলাফ, অমিল। ইবন কাসীর একের পর এক 'না' সাজিয়ে দেন: কোনো অমিল নেই, বিরোধ নেই, বৈপরীত্য নেই, ঘাটতি নেই, দোষ নেই, ফাঁক নেই; বরং সবকিছু সুসংগত ও সমান। মুয়াসসার ইখতিলাফের সঙ্গে জুড়ে দেয় 'তাবায়ুন', অর্থাৎ বেমিল।"
          },
          {
            "en": "The commentators differ over how far the sentence reaches. At-Tabari makes it general: you see no discrepancy in what the Merciful created, not in a heaven, not on earth, not in anything else. Al-Qurtubi gives the wide meaning first, with a qualification: it is upright and level, pointing to its Creator, even though its forms and qualities differ. Then he reports a narrower view: the heavens alone are meant, so you see no defect in the creation of the heavens. Both stand in the sources, and either way the next clause turns the eye upward.",
            "bn": "বাক্যটি কতদূর পর্যন্ত বিস্তৃত, তা নিয়ে তাফসীরকারদের মধ্যে ভিন্নতা আছে। তাবারী একে ব্যাপক অর্থে নেন: দয়াময় যা সৃষ্টি করেছেন, আসমানে হোক, জমিনে হোক বা অন্য কিছুতে, কোথাও তুমি কোনো অমিল দেখবে না। কুরতুবীও প্রথমে ব্যাপক অর্থটাই দেন, সঙ্গে একটি শর্ত জুড়ে: সৃষ্টি সোজা ও সুষম, তার স্রষ্টার দিকে পথ দেখায়, যদিও তার আকার ও গুণ ভিন্ন ভিন্ন। তারপর তিনি একটি সংকীর্ণ মত আনেন: এখানে শুধু আসমানই উদ্দেশ্য, অর্থাৎ আসমানের সৃষ্টিতে তুমি কোনো দোষ দেখবে না। দুটি মতই উৎসে আছে। যেটাই ধরা হোক, পরের বাক্য চোখকে উপরের দিকেই ফেরায়।"
          },
          {
            "en": "As-Sa'di draws the positive out of the negative: with deficiency ruled out from every angle, the heavens are beautiful and complete, proportioned in colour, form and height, and in the sun, moon and shining stars set in them, fixed and moving alike. The verse says the creation of ar-Rahman, the Most Merciful, and the same name returns in 67:19 over the birds that none holds aloft but Him. No fetched commentator remarks on this, so the pairing is the reader's own noticing.",
            "bn": "সা'দী না-বাচক কথার ভেতর থেকে হ্যাঁ-বাচক অর্থটা বের করে আনেন। তাঁর কথায়, সব দিক থেকে ঘাটতি নাকচ হয়ে গেলে আসমান হয় সুন্দর ও পূর্ণ, সব দিক থেকে সুষম: রঙে, গড়নে, উচ্চতায়, আর তাতে স্থাপিত সূর্য, চাঁদ ও উজ্জ্বল তারকারাজিতে, স্থির ও চলমান দুই ধরনেরই। আয়াত বলেছে 'আর-রাহমানের সৃষ্টি', পরম দয়াময়ের। এ নামটিই আবার আসে ৬৭:১৯ আয়াতে, সেই পাখিদের প্রসঙ্গে, যাদের তিনি ছাড়া কেউ শূন্যে ধরে রাখে না। সংগৃহীত কোনো তাফসীর এখানে নামটি নিয়ে মন্তব্য করেনি। তাই এই মিলটুকু কেবল পাঠকের নিজের চোখে পড়া একটি বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Send the Gaze Back",
          "bn": "দৃষ্টি আবার ফিরিয়ে আনা"
        },
        "p": [
          {
            "en": "Fa-rji'i l-basara: so return the gaze. Al-Qurtubi notes that the fa follows no stated verb of looking, and explains it from ma tara just before: the sense, as Qatada put it, is look, then return the gaze. He gathers three glosses close in meaning: send your glance back to the sky; turn your sight about in it; strain your sight towards it. He states its purpose: Allah commanded them to look at His creation so that they would take heed and reflect on His power.",
            "bn": "ফারজি'ইল বাসারা: সুতরাং দৃষ্টি ফিরিয়ে আনো। কুরতুবী লক্ষ করেন, এই 'ফা'-র আগে দেখার কোনো ক্রিয়া উল্লেখ নেই। তিনি এর ব্যাখ্যা করেন ঠিক আগের 'মা তারা' দিয়ে। কাতাদার ভাষায় অর্থ দাঁড়ায়: দেখো, তারপর আবার দৃষ্টি ফেরাও। কুরতুবী কাছাকাছি অর্থের তিনটি ব্যাখ্যা একসঙ্গে আনেন: চোখ আবার আসমানের দিকে ফেরাও; আসমানে দৃষ্টি ঘুরিয়ে দেখো; আসমানের দিকে খুব মনোযোগ দিয়ে তাকাও। তিনি উদ্দেশ্যটাও বলে দেন: আল্লাহ তাদের আদেশ দিয়েছেন তাঁর সৃষ্টির দিকে তাকাতে, যাতে তারা শিক্ষা নেয় এবং তাঁর কুদরত নিয়ে ভাবে।"
          },
          {
            "en": "As-Sa'di reads the command as following from what is known: because the heavens' perfection is plain, Allah ordered the looking to be repeated and the gaze to travel over their reaches: return it to them, he says, as one who looks in order to learn. Ibn Kathir's paraphrase is close: look at the sky and contemplate it. Then comes the question, hal tara min futur, do you see any futur? The command is not to find a flaw but to look for one honestly, and then admit what the eye brings back.",
            "bn": "সা'দী আদেশটিকে দেখেন আগে থেকে জানা একটি কথার ফল হিসেবে। আসমানের পূর্ণতা যেহেতু সুস্পষ্ট, আল্লাহ বারবার তাকাতে বলেছেন, এর চারদিকে দৃষ্টি বুলিয়ে নিতে বলেছেন। তাঁর ভাষায়: দৃষ্টি আবার সেদিকে ফেরাও, শিক্ষা নেওয়ার জন্য যে তাকায় তার মতো করে। ইবন কাসীরের ব্যাখ্যাও কাছাকাছি: আসমানের দিকে তাকাও, গভীরভাবে ভেবে দেখো। তারপর আসে প্রশ্ন: হাল তারা মিন ফুতূর, কোনো ফুতূর দেখতে পাও কি? আদেশটা খুঁত বের করার নয়। আদেশটা সৎভাবে খুঁজে দেখার, তারপর চোখ যা নিয়ে ফিরল তা মেনে নেওয়ার।"
          },
          {
            "en": "Futur gathers several glosses. Ibn Kathir reports from Ibn Abbas, Mujahid, ad-Dahhak, ath-Thawri and others: cracks. As-Suddi: holes. Ibn Abbas in another report: weakness, a giving way. Qatada: do you see any gap, O son of Adam? At-Tabari's own word is sudu', fissures, and he roots it in takadu s-samawatu yatafattarna min fawqihinna, the heavens almost split from above them (42:5), where the verb means to crack open. Al-Qurtubi quotes a poet: He built you a sky without pillars, adorned it, and in it is no futur.",
            "bn": "ফুতূর শব্দের কয়েকটি ব্যাখ্যা পাওয়া যায়। ইবন কাসীর ইবন আব্বাস (রাঃ), মুজাহিদ, দাহহাক, সাওরী প্রমুখ থেকে বর্ণনা করেন: ফাটল। সুদ্দী বলেন: ছিদ্র। আরেক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন: দুর্বলতা, ঢিলে হয়ে যাওয়া। কাতাদা বলেন: হে আদমসন্তান, কোনো ফাঁক দেখতে পাও কি? তাবারী নিজে বেছে নেন 'সুদূ'', অর্থাৎ চিড়। শব্দটির শিকড় তিনি দেখান এ আয়াতে: তাকাদুস সামাওয়াতু ইয়াতাফাত্তারনা মিন ফাওকিহিন্না, আসমান উপর থেকে ফেটে পড়ার উপক্রম হয় (৪২:৫)। সেখানে ক্রিয়াটির অর্থ ফেটে যাওয়া, চিড় ধরা। কুরতুবী একটি কবিতার চরণ উদ্ধৃত করেন: তিনি তোমাদের জন্য খুঁটি ছাড়াই আসমান বানিয়েছেন, তাকে সাজিয়েছেন, তাতে কোনো ফুতূর নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Look Again, and Again",
          "bn": "আবার দেখো, আরও একবার"
        },
        "p": [
          {
            "en": "Thumma rji'i l-basara karratayn: then return the gaze twice more. Karratayn is a dual, and the sources read it two ways. Taken at its count it means twice; so Ibn Kathir reports from Qatada. Al-Qurtubi gives the reason two is apt: someone who looks at a thing once does not see its fault until he looks at it again, so Allah informs that even looking twice, a person finds no fault in the sky, only bewilderment. At-Tabari, al-Baghawi from Ibn Abbas, and the Muyassar all say once after another.",
            "bn": "সুম্মারজি'ইল বাসারা কাররাতাইন: তারপর আবার দৃষ্টি ফেরাও, দুবার। কাররাতাইন দ্বিবচন, আর উৎসগুলো একে দুইভাবে পড়ে। সংখ্যা ধরে পড়লে অর্থ দুবার; ইবন কাসীর কাতাদা থেকে এ অর্থই বর্ণনা করেন। দুবারের কথা কেন মানানসই, কুরতুবী তার কারণ বলেন: মানুষ কোনো জিনিস একবার দেখলে তার খুঁত চোখে পড়ে না, যতক্ষণ না আরেকবার দেখে। তাই আল্লাহ জানিয়ে দিলেন, দুবার তাকালেও আসমানে কোনো খুঁত মিলবে না, বরং দেখতে দেখতে মানুষ হতবাক হয়ে যাবে। তাবারী, ইবন আব্বাস (রাঃ) থেকে বাগাভী, আর মুয়াসসার সবাই বলেন: একবারের পর আরেকবার।"
          },
          {
            "en": "The second reading treats the dual as a figure for many. As-Sa'di states it outright: what is meant is much repetition. Al-Qurtubi, having explained the number two, ends his comment by saying that karratayn here means multiplicity, and takes the proof from the verse itself: a gaze that comes back abased and exhausted shows how much looking was done. Ibn Kathir's summary lands in the same place: however often you repeat the look. So al-Qurtubi holds both, the count explained and the count exceeded, and the instruction loses nothing either way.",
            "bn": "দ্বিতীয় পাঠে দ্বিবচনটি অনেকবারের ইঙ্গিত। সা'দী সরাসরি বলেন: উদ্দেশ্য বারবার, বহুবার তাকানো। কুরতুবী দুবারের ব্যাখ্যা দেওয়ার পর আলোচনার শেষে বলেন, এখানে কাররাতাইন মানে আধিক্য। প্রমাণও তিনি আয়াত থেকেই নেন: যে দৃষ্টি লাঞ্ছিত ও ক্লান্ত হয়ে ফেরে, তা থেকেই বোঝা যায় কত বেশি তাকানো হয়েছে। ইবন কাসীরের সারকথাও একই জায়গায় পৌঁছায়: যতবারই দৃষ্টি ফেরানো হোক না কেন। কুরতুবী তাই দুটিকেই ধরে রাখেন। সংখ্যার ব্যাখ্যাও দেন, আবার সংখ্যা ছাড়িয়েও যান। যেভাবেই পড়া হোক, আদেশের কিছু কমে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Khasi'an, and Worn Out",
          "bn": "'খাসিআন', আর ক্লান্ত"
        },
        "p": [
          {
            "en": "Yanqalib ilayka l-basaru khasi'an wa huwa hasir: the gaze will turn back to you khasi', and it hasir. At-Tabari explains khasi' as belittled and driven off, from what the Arabs say to a dog, ikhsa', when they chase it away. Al-Qurtubi draws the same picture, and glosses the gaze as humbled, belittled, kept far from seeing any flaw. Ibn Abbas says humiliated; Mujahid and Qatada, belittled. Al-Qurtubi also reports from Ibn Abbas, and al-Baghawi puts it in his own gloss: it is the one that did not see what it wanted.",
            "bn": "ইয়ানকালিব ইলাইকাল বাসারু খাসিআন ওয়া হুয়া হাসীর: দৃষ্টি তোমার কাছে ফিরে আসবে খাসি' হয়ে, আর তা হবে হাসীর। তাবারী খাসি'-এর ব্যাখ্যা করেন লাঞ্ছিত ও দূরে তাড়ানো। শব্দটি এসেছে কুকুর তাড়ানোর সময় আরবদের বলা কথা থেকে: 'ইখসা', দূর হ। কুরতুবীও একই ছবি আঁকেন। তাঁর ব্যাখ্যায় দৃষ্টি বিনীত, ছোট হয়ে আছে, কোনো খুঁত দেখা থেকে দূরে সরে গেছে। ইবন আব্বাস (রাঃ) বলেন: অপমানিত। মুজাহিদ ও কাতাদা বলেন: নত, হেয়। কুরতুবী ইবন আব্বাস (রাঃ) থেকে আরও বর্ণনা করেন, আর বাগাভী নিজের ব্যাখ্যাতেই কথাটা রাখেন: খাসি' সেই দৃষ্টি, যা নিজের কাঙ্ক্ষিত জিনিস দেখতে পায়নি।"
          },
          {
            "en": "Hasir names a second failure. At-Tabari: tired out and dulled. Ibn Abbas, in Ibn Kathir: dimmed. Mujahid, Qatada and as-Suddi: cut off from exhaustion. Al-Qurtubi says it has reached the limit of weariness, and allows two senses: active, the gaze that has tired, or passive, the gaze worn down by the distance of the thing, which he says is Ibn Abbas's meaning. He cites a poet's line about horses left husra, leaving their foals behind on the road, and reports a further view that hasir means regretful.",
            "bn": "হাসীর দ্বিতীয় আরেক ব্যর্থতার নাম। তাবারী: শ্রান্ত, অবসন্ন। ইবন কাসীরের বর্ণনায় ইবন আব্বাস (রাঃ): নিস্তেজ। মুজাহিদ, কাতাদা ও সুদ্দী: ক্লান্তিতে থেমে যাওয়া। কুরতুবী বলেন, এ দৃষ্টি ক্লান্তির শেষ সীমায় পৌঁছে গেছে। তিনি দুই রকম অর্থের সুযোগ রাখেন। হয় দৃষ্টি নিজেই ক্লান্ত হয়েছে, নয়তো বস্তুর দূরত্ব তাকে ক্লান্ত করে দিয়েছে; তাঁর মতে দ্বিতীয়টিই ইবন আব্বাস (রাঃ)-এর কথার অর্থ। তিনি এক কবির চরণ আনেন, যেখানে ঘোড়াগুলো 'হাসরা', এতটাই শ্রান্ত যে পথে বাচ্চাদের ফেলে রেখে যায়। আরেকটি মতও তিনি উল্লেখ করেন: হাসীর মানে অনুতপ্ত।"
          },
          {
            "en": "Not everyone kept the two words apart. At-Tabari reports that some held khasi' and hasir to be one, and quotes Ibn Zayd: the gaze tires of seeking a crack in the sky, and comes back worn out before it has seen one. Then Ibn Zayd adds what the verse leaves unsaid: when the Day of Resurrection comes, the sky will split, then crack open, and then a matter greater than that will come, and it will be stripped away. In his reading, the sky no eye can fault today will not stay unbroken.",
            "bn": "সবাই অবশ্য দুটি শব্দকে আলাদা করেননি। তাবারী জানান, কারও কারও মতে খাসি' আর হাসীর একই কথা। তিনি ইবন যায়দের বক্তব্য উদ্ধৃত করেন: আসমানে ফাটল খুঁজতে খুঁজতে দৃষ্টি ক্লান্ত হয়ে যায়, আর কোনো ফাটল দেখার আগেই শ্রান্ত হয়ে ফিরে আসে। তারপর ইবন যায়দ এমন কথা যোগ করেন, যা এ আয়াত নিজে বলে না। কিয়ামতের দিন এলে আসমান ফেটে যাবে, তারপর চিরে যাবে, তারপর এর চেয়েও বড় ব্যাপার আসবে, আসমানকে খুলে সরিয়ে নেওয়া হবে। তাঁর পাঠে আজকের যে আসমানে কোনো চোখ খুঁত পায় না, তা চিরকাল অটুট থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lamps After the Looking",
          "bn": "দেখার পরে প্রদীপমালা"
        },
        "p": [
          {
            "en": "After negating any deficiency, Ibn Kathir says, Allah explains the heavens' beauty in 67:5: We adorned the nearest heaven with lamps. As-Sa'di closes his comment on 67:4 the same way. Ma'arif al-Qur'an, citing Bayan al-Qur'an, remarks that if the heaven were ever shown to be invisible, the looking would mean intellectual observation; that is its remark, not the verse's. Beyond Ibn Kathir's passing mention of the Isra' reports, no fetched commentary quotes a hadith on these verses.",
            "bn": "ইবন কাসীর বলেন, সব ঘাটতি নাকচ করার পর আল্লাহ ৬৭:৫ আয়াতে আসমানের সৌন্দর্যের কথা বলেন: আমি নিকটবর্তী আসমানকে প্রদীপমালা দিয়ে সাজিয়েছি। সা'দীও ৬৭:৪ আয়াতের আলোচনা একইভাবে শেষ করেন। মাআরিফুল কুরআন বয়ানুল কুরআনের বরাতে মন্তব্য করে, কোনো প্রমাণে যদি দেখা যায় আসমান চোখে দেখা যায় না, তবে এখানে দৃষ্টি ফেরানো মানে বুদ্ধি দিয়ে ভেবে দেখা। এ মন্তব্য মাআরিফের, আয়াতের নয়। ইসরার বর্ণনার প্রতি ইবন কাসীরের সংক্ষিপ্ত ইঙ্গিত ছাড়া সংগৃহীত কোনো তাফসীর এ দুই আয়াতে কোনো হাদীস উদ্ধৃত করেনি।"
          },
          {
            "en": "The surah ranges on: 67:8 pictures the Fire almost bursting with rage, 67:15 calls the earth broken in for walking, and 67:26 leaves the knowledge of the Hour with Allah alone, while 3:190 and 3:191 praise those who reflect on the creation of the heavens. The instruction in 67:3 and 67:4 can be obeyed tonight, under any clear sky, and the second look and the tenth will bring back the same report. The search that does find something, 67:2 has said, runs through the quality of one's own deeds.",
            "bn": "সূরা এরপর আরও এগিয়ে যায়। ৬৭:৮ আয়াতে জাহান্নাম ক্রোধে ফেটে পড়ার উপক্রম, ৬৭:১৫ আয়াতে জমিনকে চলাফেরার জন্য বশ মানানো বলা হয়েছে, আর ৬৭:২৬ আয়াত কিয়ামতের জ্ঞান শুধু আল্লাহর কাছে রেখে দেয়। ৩:১৯০ ও ৩:১৯১ আয়াত প্রশংসা করে তাদের, যারা আসমানের সৃষ্টি নিয়ে চিন্তা করে। ৬৭:৩ ও ৬৭:৪ আয়াতের আদেশ আজ রাতেই মানা যায়, যেকোনো পরিষ্কার আকাশের নিচে দাঁড়িয়ে। দ্বিতীয়বার তাকান বা দশমবার, খবর একই আসবে। যে খোঁজে সত্যিই কিছু মেলে, ৬৭:২ আয়াত আগেই বলে দিয়েছে, তা চলে নিজের আমলের মানের ভেতর দিয়ে।"
          }
        ]
      }
    ]
  },
  "67:5": {
    "sections": [
      {
        "h": {
          "en": "What the Eye Finds Instead",
          "bn": "খুঁতের বদলে চোখ যা পায়"
        },
        "p": [
          {
            "en": "Wa-laqad zayyanna as-sama'a ad-dunya bi-masabih: and We have certainly adorned the nearest heaven with lamps. The verse has three clauses. The nearest heaven is adorned with lamps; the lamps are made rujum, things thrown, at the devils; and for those devils the punishment of the Blaze is made ready. The first clause speaks of beauty, the second of guarding, the third of an end beyond this world. The commentators take each clause in turn, and so does what follows here.",
            "bn": "ওয়ালাকাদ যাইয়্যান্নাস সামাআদ দুনইয়া বিমাসাবীহ: আর আমি নিকটতম আকাশকে প্রদীপমালায় সাজিয়েছি। আয়াতটির তিনটি অংশ। নিকটতম আকাশ প্রদীপে সাজানো। সেই প্রদীপকে বানানো হয়েছে শয়তানদের দিকে ছোড়ার জিনিস, রুজূম। আর সেই শয়তানদের জন্য তৈরি রাখা হয়েছে জ্বলন্ত আগুনের শাস্তি। প্রথম অংশের কথা সৌন্দর্য, দ্বিতীয়টির পাহারা, তৃতীয়টির এ দুনিয়ার ওপারের পরিণাম। তাফসীরকারেরা একে একে প্রতিটি অংশ নিয়ে কথা বলেছেন, এ লেখাও সেই ধারা ধরে এগোবে।"
          },
          {
            "en": "The verse comes straight after a challenge. Verses 67:3 and 67:4 told the reader to send the gaze back to the sky, twice and more, and it came back worn out, having found no break. Verse 67:5 does not repeat the challenge. It names what the searching eye was resting on all along, and as-Sa'di glosses zayyanna as jammalna, We made beautiful. Which heaven? Al-Baghawi says the one nearest the earth, which people see; as-Sa'di, the one you see and that lies next to you; the Muyassar, the near sky the eyes see.",
            "bn": "আয়াতটি এসেছে একটা চ্যালেঞ্জের ঠিক পরে। ৬৭:৩ ও ৬৭:৪ পাঠককে বলেছিল আকাশের দিকে বারবার দৃষ্টি ফেরাতে, আর দৃষ্টি কোনো ফাটল না পেয়ে ক্লান্ত হয়ে ফিরে এসেছিল। ৬৭:৫ সেই চ্যালেঞ্জ আর দোহরায় না। খুঁজতে থাকা চোখ এতক্ষণ যার উপর পড়ে ছিল, এবার সেটারই নাম বলে দেয়। সা'দী যাইয়্যান্না শব্দের অর্থ করেন জাম্মালনা, অর্থাৎ আমি সুন্দর করেছি। কোন আকাশ? বাগাভী বলেন, পৃথিবীর সবচেয়ে কাছের আকাশ, যা মানুষ দেখে। সা'দীর ভাষায়, যে আকাশ আপনারা দেখেন আর যা আপনাদের পাশেই। মুয়াসসারের ভাষায়, কাছের সেই আকাশ, যা চোখে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Masabih, Named for Their Light",
          "bn": "আলোর গুণেই প্রদীপ নাম"
        },
        "p": [
          {
            "en": "Masabih is the plural of misbah, and al-Qurtubi defines misbah as siraj, a lamp; the stars are called lamps, he says, because they give light. Al-Baghawi says the same in nearly the same words: the stars, one of them a misbah, which is a siraj, a star being so named for its shining. At-Tabari also identifies the masabih as the stars and gives the same reason, then adds a parallel from the language: the morning is called subh only for the light that dawns on people at the start of the day.",
            "bn": "মাসাবীহ শব্দটি মিসবাহ-এর বহুবচন। কুরতুবী বলেন, মিসবাহ মানে সিরাজ, অর্থাৎ প্রদীপ। তারাদের প্রদীপ বলা হয় কারণ তারা আলো দেয়। বাগাভীও প্রায় একই ভাষায় বলেন: এগুলো তারা, এর একবচন মিসবাহ, যার অর্থ সিরাজ। আলো ছড়ায় বলেই তারার এ নাম। তাবারীও মাসাবীহকে তারা বলেই চিহ্নিত করেন এবং একই কারণ দেখান। তারপর ভাষা থেকে একটি তুলনা টানেন। ভোরকে সুবহ বলা হয় কেবল সেই আলোর কারণে, যা দিনের শুরুতে মানুষের জন্য ফুটে ওঠে।"
          },
          {
            "en": "Ibn Kathir is more particular. The lamps, he says, are the stars set in the sky, both the sayyarat and the thawabit, the planets and the fixed stars; the English abridgement renders this as some moving and some stationary. So the word lamp is not a poet's flourish laid over the stars. Each of these commentators reads it as a name taken from what the stars do for the person who looks at them: they shine, and their shining is what the nearest heaven wears.",
            "bn": "ইবন কাসীর একটু খুঁটিয়ে বলেন। তাঁর মতে প্রদীপগুলো হলো আকাশে বসানো তারা, সাইয়ারাত ও সাওয়াবিত দুটোই, অর্থাৎ গ্রহ আর স্থির নক্ষত্র। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে কথাটা এসেছে এভাবে: কিছু চলমান, কিছু স্থির। তাহলে প্রদীপ শব্দটা তারাদের গায়ে কবির বসানো কোনো অলংকার নয়। এই তাফসীরকারদের প্রত্যেকে একে পড়েছেন এমন এক নাম হিসেবে, যা এসেছে তাকিয়ে থাকা মানুষের জন্য তারারা যা করে তা থেকে। তারা আলো দেয়, আর সেই আলোই নিকটতম আকাশের সাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Dark Roof Without Them",
          "bn": "তারা না থাকলে অন্ধকার ছাদ"
        },
        "p": [
          {
            "en": "As-Sa'di draws out what the adornment is worth. The stars, he says, differ from one another in their light and brightness, and were it not for the stars in it, the sky would have been a dark roof, with no beauty and no loveliness in it. Allah made these stars an adornment and a beauty for the sky, he says, and a light, and a guidance by which people find their way in the darkness of land and sea. In his reading the lamps are ornament and use at once.",
            "bn": "এই সাজের মূল্য কতখানি, সা'দী তা খুলে বলেন। তাঁর কথায়, আলো আর ঔজ্জ্বল্যে তারাগুলো একটি আরেকটি থেকে আলাদা। আকাশে তারা না থাকলে সেটা হতো এক অন্ধকার ছাদ, যাতে না থাকত সৌন্দর্য, না কোনো শোভা। আল্লাহ এই তারাগুলোকে আকাশের সাজ ও সৌন্দর্য বানিয়েছেন। বানিয়েছেন আলো আর পথনির্দেশ, যা দিয়ে মানুষ স্থল ও সাগরের অন্ধকারে পথ খুঁজে পায়। তাঁর পাঠে প্রদীপগুলো একই সঙ্গে শোভা এবং কাজের জিনিস।"
          },
          {
            "en": "He then answers a question before anyone asks it. It does not conflict with Allah's statement that He adorned the nearest heaven with lamps, he says, if many of the stars lie above the seven heavens, because the heavens are transparent, and so the nearest heaven is adorned even if the stars are not in it. His point is about the wording: adorned with does not have to mean set inside. He leaves the place of any given star as a possibility, not a ruling.",
            "bn": "এরপর তিনি এমন এক প্রশ্নের জবাব দেন, যা কেউ তোলার আগেই। তিনি বলেন, অনেক তারা যদি সাতটি আসমানের উপরেও থাকে, তাতে আল্লাহর এই কথার সঙ্গে কোনো বিরোধ নেই যে তিনি নিকটতম আকাশকে প্রদীপে সাজিয়েছেন। কারণ আসমানগুলো স্বচ্ছ। ফলে তারা ভেতরে না থাকলেও নিকটতম আকাশ সেজে ওঠে। তাঁর কথাটা শব্দ নিয়ে: কিছু দিয়ে সাজানো মানে তার ভেতরে বসিয়ে রাখা নয়। কোন তারা ঠিক কোথায়, সেটাকে তিনি সম্ভাবনা হিসেবেই রাখেন, রায় হিসেবে নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an makes a similar point. Decorating the sky with stars, it says, does not necessarily mean they are studded inside it or under it. It then adds a remark about modern observation, and says this does not contradict the classical interpretation. That remark is Ma'arif's own, and this article makes no claim about astronomy. What all these commentators share is the starting point the Muyassar names in its first line: the sky that the eyes see.",
            "bn": "মাআরিফুল কুরআনও প্রায় একই কথা বলে। তারা দিয়ে আকাশ সাজানোর মানে এই নয় যে তারাগুলো আকাশের ভেতরে বা নিচে গেঁথে রাখা। এরপর সে আধুনিক পর্যবেক্ষণ নিয়ে একটি মন্তব্য যোগ করে এবং বলে, এতে প্রাচীন ব্যাখ্যার সঙ্গে কোনো বিরোধ নেই। মন্তব্যটি মাআরিফের নিজের। জ্যোতির্বিজ্ঞান নিয়ে এ লেখা কোনো দাবি করে না। এই তাফসীরকারদের সবার শুরুর জায়গা আসলে একটাই, মুয়াসসার যেটা প্রথম লাইনেই বলে দিয়েছে: যে আকাশ চোখে দেখা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Lamps, or Their Sparks?",
          "bn": "প্রদীপ, নাকি তার স্ফুলিঙ্গ?"
        },
        "p": [
          {
            "en": "The second clause is where they divide: wa-ja'alnaha rujuman lish-shayatin, and We made them missiles for the devils. Rujum, al-Qurtubi notes, is the plural of rajm, a verbal noun used as a name for what is thrown; al-Baghawi glosses it as marami, things to shoot. The question is what the pronoun them refers to. Read straight, it points back to the lamps. At-Tabari takes it that way and says no more: the lamps that adorn the nearest heaven are made missiles, thrown at the devils.",
            "bn": "দ্বিতীয় অংশে এসে তাফসীরকারদের পথ আলাদা হয়ে যায়: ওয়া জাআলনাহা রুজূমাল লিশ শায়াতীন, আর আমি সেগুলোকে বানিয়েছি শয়তানদের দিকে ছোড়ার জিনিস। কুরতুবী জানান, রুজূম হলো রাজম-এর বহুবচন। রাজম মূলত ক্রিয়াবাচক বিশেষ্য, পরে যা ছোড়া হয় তারই নাম হয়ে গেছে। বাগাভী এর অর্থ করেন মারামী, অর্থাৎ নিক্ষেপের বস্তু। প্রশ্ন হলো, সেগুলো বলতে কী বোঝানো হয়েছে। সোজাসুজি পড়লে সর্বনামটা প্রদীপের দিকেই ফেরে। তাবারী সেভাবেই পড়েন, এর বেশি কিছু বলেন না: নিকটতম আকাশ যে প্রদীপে সাজানো, সেগুলোকেই বানানো হয়েছে নিক্ষেপের বস্তু, যা শয়তানদের দিকে ছোড়া হয়।"
          },
          {
            "en": "Ibn Kathir reads it otherwise. The pronoun, he says, goes back to the lamps as a kind, not to the very lamps, because the stars in the sky are not what is thrown; meteors below them are, and these may be drawn from the stars, and Allah knows best. Al-Qurtubi gives the same reading a grammatical shape: the meaning is We made their meteors missiles, with the first noun of the phrase dropped. His proof is 37:10, where a piercing flame pursues the one who snatches. On this view, he says, the lamps neither vanish nor are thrown.",
            "bn": "ইবন কাসীর অন্যভাবে পড়েন। তাঁর মতে সর্বনামটা ফিরেছে প্রদীপের জাতের দিকে, ঠিক ওই প্রদীপগুলোর দিকে নয়। কারণ আকাশের তারাগুলো ছোড়া হয় না। ছোড়া হয় তাদের নিচের উল্কা, যা হয়তো তারাগুলো থেকেই আসে। আর আল্লাহই ভালো জানেন। কুরতুবী একই পাঠকে ব্যাকরণের রূপ দেন। তাঁর মতে অর্থ হলো, আমি সেগুলোর উল্কাকে নিক্ষেপের বস্তু বানিয়েছি। শব্দবন্ধের প্রথম বিশেষ্যটি এখানে উহ্য। তাঁর দলিল ৩৭:১০, যেখানে ছোঁ মেরে কথা নিয়ে যাওয়া শয়তানের পিছু নেয় এক জ্বলন্ত শিখা। তিনি বলেন, এ মতে প্রদীপগুলো নিভেও যায় না, ছোড়াও হয় না।"
          },
          {
            "en": "Al-Qurtubi then records the other side. Some said the pronoun does return to the lamps and the stoning comes from the stars themselves: the star does not fall, but a piece separates from it and is thrown, without lessening its light or its form. Abu 'Ali said this, answering one who asked how they can be adornment if they are missiles that do not last. Al-Mahdawi explains that this reading assumes the eavesdropping happens where the stars are, while the first assumes it happens in the air below them. Al-Qushayri preferred a simpler answer: they are adornment before they are used to stone.",
            "bn": "এরপর কুরতুবী অন্য পক্ষের কথাও তুলে ধরেন। কেউ কেউ বলেছেন, সর্বনামটা প্রদীপের দিকেই ফেরে, আর নিক্ষেপ হয় তারাদের নিজেদের থেকেই। তারা নিজে খসে পড়ে না, তার থেকে একটা অংশ আলাদা হয়ে ছোড়া হয়, অথচ তার আলো বা আকৃতিতে কোনো ঘাটতি হয় না। কথাটা আবু আলীর। একজন প্রশ্ন করেছিল, যা ছুড়ে ফেলা হয় আর টেকে না, তা সাজ হয় কী করে? এটা তারই জবাব। মাহদাভী ব্যাখ্যা করেন, এ পাঠ ধরে নেয় যে আড়ি পাতা হয় তারাদের জায়গায়। প্রথম পাঠ ধরে নেয়, আড়ি পাতা হয় তারও নিচের শূন্যে। কুশাইরী আবু আলীর কথার চেয়ে সহজ একটি জবাব পছন্দ করেছেন: ছোড়ার আগে পর্যন্ত সেগুলো সাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "An Adornment That Also Guards",
          "bn": "যে সাজ পাহারাও দেয়"
        },
        "p": [
          {
            "en": "Whichever reading one takes, the commentators agree on whom the missiles are for. Al-Baghawi says they are thrown at the devils when they try to steal a hearing. As-Sa'di says these are the devils who want to steal the news of heaven, and that Allah made the stars a guard over the sky against their snatching. The Muyassar calls them burning meteors for the devils who steal what is heard. Ibn Kathir sets the verse beside the opening of as-Saffat, 37:6 to 37:10, which treats the same subject.",
            "bn": "যে পাঠই নেওয়া হোক, এই নিক্ষেপ কাদের জন্য, তাতে তাফসীরকারেরা একমত। বাগাভী বলেন, শয়তানরা যখন চুরি করে কথা শুনতে যায়, তখন তাদের দিকে এগুলো ছোড়া হয়। সা'দী বলেন, এরা সেই শয়তান, যারা আকাশের খবর চুরি করতে চায়। আল্লাহ তারাগুলোকে বানিয়েছেন আকাশের পাহারা, যাতে তারা খবর ছোঁ মেরে নিতে না পারে। মুয়াসসার এগুলোকে বলে জ্বালিয়ে দেওয়া উল্কা, যা চুরি করে শোনা শয়তানদের জন্য। ইবন কাসীর আয়াতটিকে পাশে রাখেন সূরা সাফফাতের শুরুর আয়াতগুলোর, ৩৭:৬ থেকে ৩৭:১০, যেখানে একই বিষয়ের কথা এসেছে।"
          },
          {
            "en": "As-Sa'di's own wording joins the two pictures: he calls the stars the missiles, then speaks of these meteors that are thrown from the stars. Ma'arif al-Qur'an, citing al-Qurtubi, says the clause probably means that fiery matter coming from the stars is shot at the devils while the stars stay intact in their places, and that the devils are driven off before they can reach the stars. On both readings al-Qurtubi records, the lamps keep their light. They differ on how the throwing works and leave it there; so does this article.",
            "bn": "সা'দীর নিজের ভাষাতেই দুই ছবি মিলে যায়। তিনি তারাগুলোকেই নিক্ষেপের বস্তু বলেন, আবার পরক্ষণে বলেন তারাদের থেকে ছোড়া এই উল্কাগুলোর কথা। মাআরিফুল কুরআন কুরতুবীর বরাতে বলে, অংশটির অর্থ সম্ভবত এই যে তারাদের থেকে বের হওয়া জ্বলন্ত কিছু শয়তানদের দিকে ছোড়া হয়, আর তারাগুলো নিজ নিজ জায়গায় অক্ষত থাকে। শয়তানরা তারাদের কাছে পৌঁছানোর আগেই তাদের তাড়িয়ে দেওয়া হয়। কুরতুবীর উল্লেখ করা দুই পাঠেই প্রদীপের আলো অটুট থাকে। নিক্ষেপটা ঠিক কীভাবে ঘটে, সে নিয়ে তাঁদের মতভেদ আছে, আর তাঁরা সেখানেই থেমেছেন। এ লেখাও সেখানেই থামছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Made for Three Things Only",
          "bn": "শুধু তিন কাজের জন্য সৃষ্ট"
        },
        "p": [
          {
            "en": "At-Tabari, with his chain through Bishr, Yazid and Sa'id, brings a saying of Qatada on this verse. Allah created these stars, Qatada said, for three things: as an adornment for the nearest heaven, as missiles for the devils, and as signs by which people find their way. Whoever reads anything else into them has spoken by his own opinion, missed his share, lost his portion, and burdened himself with what he has no knowledge of. Ibn Kathir quotes the same words and says Ibn Jarir and Ibn Abi Hatim both recorded them.",
            "bn": "তাবারী বিশর, ইয়াযীদ ও সাঈদের সূত্রে এ আয়াত প্রসঙ্গে কাতাদার একটি উক্তি আনেন। কাতাদা বলেছেন, আল্লাহ এই তারাগুলো সৃষ্টি করেছেন তিনটি কাজের জন্য: নিকটতম আকাশের সাজ হিসেবে, শয়তানদের দিকে ছোড়ার বস্তু হিসেবে, আর এমন আলামত হিসেবে যা দেখে মানুষ পথ খুঁজে পায়। এর বাইরে কেউ এগুলোর মধ্যে অন্য কোনো অর্থ খুঁজলে সে নিজের মনগড়া কথা বলল, নিজের প্রাপ্য হারাল, নিজের অংশ নষ্ট করল, আর এমন বোঝা কাঁধে নিল যার কোনো জ্ঞান তার নেই। ইবন কাসীর একই কথা উদ্ধৃত করেন এবং জানান, ইবন জারীর ও ইবন আবী হাতিম দুজনেই এটি বর্ণনা করেছেন।"
          },
          {
            "en": "Al-Qurtubi's version differs in two places. The signs are signs to steer by on land and sea and for knowing the times. And whoever reads anything else into the stars has burdened himself with what he has no knowledge of, overstepped and done wrong. The three purposes sit close to the verse itself: the adornment is its first clause, the missiles its second, and the signs for travellers are the guidance in the darkness of land and sea that as-Sa'di named.",
            "bn": "কুরতুবীর বর্ণনায় দুই জায়গায় পার্থক্য আছে। আলামতগুলো সেখানে স্থল ও সাগরে পথ চেনার জন্য, আর সময় জানার জন্যও। আর যে তারাদের মধ্যে অন্য কিছু খোঁজে, সে এমন বোঝা নিল যার জ্ঞান তার নেই, সে সীমা ছাড়াল এবং জুলুম করল। তিনটি উদ্দেশ্যই আয়াতের খুব কাছাকাছি। সাজের কথা আয়াতের প্রথম অংশে, নিক্ষেপের কথা দ্বিতীয় অংশে। আর পথিকের আলামত হলো সেই পথনির্দেশ, স্থল ও সাগরের অন্ধকারে যার কথা সা'দী বলেছেন।"
          },
          {
            "en": "Al-Qurtubi follows Qatada with a sharper line from Muhammad ibn Ka'b: by Allah, no one on the earth has a star in the sky; but people take soothsaying as a path and use the stars as a pretext. His target is the belief that each person has a star of his own, and the fortune-telling built on it. Neither saying is a hadith of the Prophet ﷺ. Both are the words of early scholars on this verse, carried by the commentators who quote them.",
            "bn": "কাতাদার পরে কুরতুবী মুহাম্মাদ ইবন কা'বের আরও ধারালো একটি কথা আনেন: আল্লাহর কসম, পৃথিবীর কোনো মানুষের আকাশে কোনো তারা নেই। কিন্তু লোকেরা গণকগিরিকে পথ বানায়, আর তারাকে বানায় অজুহাত। তাঁর নিশানা সেই বিশ্বাস, যাতে মনে করা হয় প্রত্যেক মানুষের নিজের একটা তারা আছে, আর সেই বিশ্বাসের উপর দাঁড়ানো ভাগ্য গণনা। এ দুটি উক্তির কোনোটিই নবী ﷺ-এর হাদীস নয়। দুটোই এ আয়াত নিয়ে প্রথম যুগের আলেমদের কথা, যা উদ্ধৃতকারী তাফসীরকারদের মাধ্যমে আমাদের কাছে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sa'ir, the Kindled Fire",
          "bn": "সাঈর, প্রজ্বলিত আগুন"
        },
        "p": [
          {
            "en": "The last clause turns from this world to the next: wa-a'tadna lahum 'adhab as-sa'ir, and We have prepared for them the punishment of the Blaze. Ibn Kathir pairs the two halves: We made this disgrace for the devils in this world, and prepared for them the punishment of the Blaze in the next. At-Tabari says it is prepared for the devils in the Hereafter, a fire kindled over them and stoked. Al-Baghawi and the Muyassar gloss as-sa'ir as the kindled fire, the Muyassar adding that they will suffer its heat.",
            "bn": "শেষ অংশ এ দুনিয়া থেকে পরকালের দিকে ফেরে: ওয়া আ'তাদনা লাহুম আযাবাস সাঈর, আর আমি তাদের জন্য তৈরি রেখেছি জ্বলন্ত আগুনের শাস্তি। ইবন কাসীর দুই অংশকে জোড়া বাঁধেন। দুনিয়াতে শয়তানদের জন্য রাখা হয়েছে এই লাঞ্ছনা, আর আখিরাতে তাদের জন্য তৈরি জ্বলন্ত আগুনের শাস্তি। তাবারী বলেন, আখিরাতে শয়তানদের জন্য এটা তৈরি রাখা হয়েছে, এমন আগুন যা তাদের উপর জ্বালানো হবে আর উসকে দেওয়া হবে। বাগাভী ও মুয়াসসার আস-সাঈরের অর্থ করেন জ্বালানো আগুন। মুয়াসসার যোগ করে, তারা এর তাপ ভোগ করবে।"
          },
          {
            "en": "Al-Qurtubi glosses the punishment of the Blaze as the fiercest burning, prepared for the devils, and then explains the word. It is said sa'artu an-nar, I kindled the fire, and the fire is then mas'ura, and also sa'ir, just as a woman killed is maqtula and also qatil. In other words, sa'ir, like qatil, is built on the pattern fa'il but carries the sense of something done to: a fire that has been kindled. The word returns in 67:10 and 67:11, in the phrase ashab as-sa'ir, the companions of the Blaze.",
            "bn": "কুরতুবী জ্বলন্ত আগুনের শাস্তির অর্থ করেন সবচেয়ে তীব্র দহন, যা শয়তানদের জন্য তৈরি। তারপর শব্দটির ব্যাখ্যা দেন। আরবিতে বলা হয় সাআরতুন নার, আমি আগুন জ্বালালাম। তখন সেই আগুন মাস'ঊরা, আবার সাঈরও, ঠিক যেমন নিহত নারীকে মাকতূলা বলা হয়, কাতীলও বলা হয়। অর্থাৎ সাঈর শব্দের গড়ন কর্তার মতো, কিন্তু অর্থ কর্মের: যে আগুনকে জ্বালানো হয়েছে। শব্দটি আবার এসেছে ৬৭:১০ ও ৬৭:১১ আয়াতে, আসহাবুস সাঈর কথাটির ভেতরে, অর্থাৎ জ্বলন্ত আগুনের বাসিন্দা।"
          },
          {
            "en": "As-Sa'di gives the reason and widens the circle. The devils face the Blaze, he says, because they rebelled against Allah and led His servants astray, and so their followers among the disbelievers are like them: Allah has prepared the punishment of the Blaze for them too. The very next verse, 67:6, turns to those who disbelieved in their Lord. The verse describes the end of the devils and of those who follow them. It licenses nothing against any living person or community, and who will be in the Fire is Allah's alone to judge.",
            "bn": "সা'দী কারণটা বলেন, আর পরিধিটা আরেকটু বড় করেন। তাঁর কথায়, শয়তানদের এই পরিণতি কারণ তারা আল্লাহর অবাধ্য হয়েছে আর তাঁর বান্দাদের পথভ্রষ্ট করেছে। তাই কাফিরদের মধ্যে যারা তাদের অনুসারী, তারাও তাদের মতোই। আল্লাহ তাদের জন্যও জ্বলন্ত আগুনের শাস্তি তৈরি রেখেছেন। ঠিক পরের আয়াত ৬৭:৬ কথা বলে তাদের নিয়ে, যারা নিজেদের রবকে অস্বীকার করেছে। আয়াতটি শয়তান ও তাদের অনুসারীদের পরিণতির বর্ণনা দেয়, এর বেশি কিছু নয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। কে আগুনে যাবে, সে বিচার কেবল আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Sky Rightly",
          "bn": "আকাশ পড়ার সঠিক ধরন"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none is quoted here. What they give instead is a way of looking. The sky the reader was sent to search in 67:3 and 67:4 turns out to be dressed with lamps, and those lamps, or what flies from near them, keep watch. The reader is not asked to settle how a meteor relates to a star; the commentators themselves left that open. The verse puts beauty and guarding in the same sky.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানেও কোনো হাদীস উদ্ধৃত হয়নি। বরং তাফসীরগুলো দেয় দেখার একটা ভঙ্গি। ৬৭:৩ ও ৬৭:৪ পাঠককে যে আকাশে খুঁত খুঁজতে পাঠিয়েছিল, দেখা গেল সেটা প্রদীপে সাজানো। আর সেই প্রদীপ, কিংবা তার কাছ থেকে যা ছিটকে আসে, পাহারা দেয়। উল্কার সঙ্গে তারার সম্পর্ক কী, সেই মীমাংসা পাঠকের কাছে চাওয়া হয়নি। তাফসীরকারেরাও প্রশ্নটা খোলা রেখেছেন। আয়াত এক আকাশেই সৌন্দর্য আর পাহারা দুটোকে রেখেছে।"
          },
          {
            "en": "Qatada's three purposes make a usable rule for anyone who looks up tonight. Take beauty from the stars, and let it turn the heart to the One who adorned them. Take direction from them on land and sea, as travellers always have. Take comfort that the news of heaven is guarded. Then stop, because past those three, in his words, lies only opinion and a lost portion. A night sky can be admired and steered by. It was never given a voice to tell anyone's fortune.",
            "bn": "কাতাদার বলা তিনটি উদ্দেশ্য আজ রাতে যে কেউ উপরে তাকাবে, তার জন্য কাজের একটা নিয়ম হয়ে যায়। তারাদের কাছ থেকে সৌন্দর্য নিন, আর সেই সৌন্দর্য মনকে ফিরিয়ে দিক তাঁর দিকে, যিনি তাদের সাজিয়েছেন। স্থলে ও সাগরে তাদের দেখে পথ চিনুন, যেমন পথিকেরা চিরকাল চিনেছে। ভরসা রাখুন যে আকাশের খবর পাহারায় ঘেরা। তারপর থামুন। কারণ এই তিনটি কাজের বাইরে, তাঁর ভাষায়, আছে কেবল মনগড়া মত আর হারানো অংশ। রাতের আকাশ দেখে মুগ্ধ হওয়া যায়, পথও চেনা যায়। কিন্তু কারও ভাগ্য বলে দেওয়ার কোনো ভাষা তাকে কখনো দেওয়া হয়নি।"
          }
        ]
      }
    ]
  },
  "67:8": {
    "sections": [
      {
        "h": {
          "en": "After the Lamps, the Blaze",
          "bn": "প্রদীপের পরে জ্বলন্ত আগুন"
        },
        "p": [
          {
            "en": "Surat al-Mulk opens by pointing at what can be seen: seven heavens in layers, no flaw in what ar-Rahman made, and in 67:5 the nearest heaven adorned with lamps. Ma'arif al-Qur'an marks the turn that follows. Up to this point, it says, the evidence of Allah's knowledge and power was drawn from the kinds of creation. From 67:6 the subject becomes the punishment of those who disbelieve and the reward of the believers and the obedient. That subject, it adds, runs through seven verses before the surah returns to His knowledge and power.",
            "bn": "সূরা মুলক শুরু হয় চোখে দেখা যায় এমন জিনিসের দিকে ইশারা করে: স্তরে স্তরে সাত আসমান, রহমানের সৃষ্টিতে কোনো খুঁত নেই, আর ৬৭:৫ আয়াতে প্রদীপমালায় সাজানো নিকটতম আকাশ। এর পরের মোড়টা মাআরিফুল কুরআন চিহ্নিত করে দেয়। তার ভাষায়, এ পর্যন্ত আল্লাহর জ্ঞান ও কুদরতের প্রমাণ আনা হয়েছিল নানা রকম সৃষ্টি থেকে। ৬৭:৬ থেকে আলোচনা ঘুরে যায় কাফিরদের শাস্তি আর মুমিন ও অনুগতদের পুরস্কারের দিকে। মাআরিফ আরও বলে, এ আলোচনা চলে সাতটি আয়াত জুড়ে, তারপর সূরা আবার ফিরে যায় তাঁর জ্ঞান ও কুদরতের কথায়।"
          },
          {
            "en": "Our verse sits inside that passage. Verse 67:6 names the destination: for those who disbelieved in their Lord is the punishment of Jahannam, and wretched is the destination. Verse 67:7 describes the arrival: when they are thrown into it, they hear from it a shahiq while it boils up. Ibn Kathir, in the abridged English, quotes Ibn Jarir that shahiq means the sound of shouting, and ath-Thawri that it will boil them as a few seeds are boiled in a great deal of water. Then comes 67:8.",
            "bn": "আমাদের আয়াতটি এই অংশেরই ভেতরে। ৬৭:৬ আয়াত গন্তব্যের নাম বলে দেয়: যারা তাদের রবকে অস্বীকার করেছে, তাদের জন্য জাহান্নামের শাস্তি, আর কতই না মন্দ সে ঠিকানা। ৬৭:৭ আয়াত পৌঁছানোর মুহূর্তটা দেখায়: তাদের যখন তাতে ফেলা হবে, তারা তার শাহীক শুনবে, আর তা টগবগ করে ফুটতে থাকবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ইবনে জারীরের কথা উদ্ধৃত করে যে শাহীক মানে চিৎকারের আওয়াজ। সাওরীর কথাও আনে: অনেক পানিতে অল্প কিছু দানা যেভাবে ফোটে, জাহান্নাম তাদের সেভাবে ফোটাবে। তারপর আসে ৬৭:৮।"
          },
          {
            "en": "Read in order, the verses draw closer with each step: a destination named, a sound heard from it, then the Fire itself almost splitting apart, and finally a question put to those who have just arrived. The passage does not end on flames. Whatever the verse says about rage and bursting, its last clause is a sentence spoken to people, and that sentence is about a warner. Most of what follows is spent on the two halves of the verse, the Fire's state and the keepers' question, and on how the commentators read each.",
            "bn": "আয়াতগুলো পরপর পড়লে দেখা যায়, প্রতিটি ধাপে দৃশ্যটা আরও কাছে চলে আসে। প্রথমে গন্তব্যের নাম, তারপর সেখান থেকে ভেসে আসা আওয়াজ, তারপর জাহান্নাম নিজেই প্রায় ফেটে পড়ছে, আর সবশেষে সদ্য পৌঁছানো লোকদের সামনে একটি প্রশ্ন। অংশটা আগুনের শিখায় গিয়ে থামে না। ক্রোধ আর ফেটে পড়ার কথা যতই থাকুক, আয়াতের শেষ বাক্যটা মানুষের উদ্দেশে বলা একটি কথা, আর সে কথা একজন সতর্ককারীকে নিয়ে। সামনের আলোচনা তাই আয়াতের দুই অংশ ঘিরে: জাহান্নামের অবস্থা আর রক্ষীদের প্রশ্ন, এবং তাফসীরকারেরা প্রতিটি কীভাবে পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Almost Torn Apart",
          "bn": "ছিঁড়ে যাওয়ার উপক্রম"
        },
        "p": [
          {
            "en": "Takadu tamayyazu min al-ghayz. Takadu means it is about to, it very nearly does: the verse shows the Fire at the edge of something, not past it. Al-Qurtubi notes that the original form of tamayyazu is tatamayyazu, which the verse shortens. At-Tabari glosses it with two verbs, tatafarraqu wa-tataqatta'u, it scatters and is cut apart, from rage against its people, and says the people of interpretation said the same. He then gives the reports behind that statement, beginning with Ibn Abbas.",
            "bn": "তাকাদু তামায়্যাযু মিনাল গাইয। তাকাদু মানে প্রায় হয়ে যাচ্ছে, হতে হতে বাকি। আয়াতটি জাহান্নামকে দেখায় একটা কিছুর একেবারে কিনারে, তা পেরিয়ে যাওয়া অবস্থায় নয়। কুরতুবী জানান, তামায়্যাযু শব্দের মূল রূপ তাতামায়্যাযু, আয়াতে তা সংক্ষিপ্ত হয়ে এসেছে। তাবারী শব্দটির ব্যাখ্যা দেন দুটি ক্রিয়া দিয়ে: তাতাফাররাকু ওয়া তাতাকাত্তাউ, অর্থাৎ ছড়িয়ে ছিটিয়ে যায় আর টুকরো টুকরো হয়, তার বাসিন্দাদের উপর ক্রোধে। তিনি বলেন, ব্যাখ্যাকারেরাও এমনটাই বলেছেন। তারপর সে কথার পেছনের বর্ণনাগুলো আনেন, শুরু করেন ইবনে আব্বাস (রাঃ) থেকে।"
          },
          {
            "en": "Ibn Abbas comes through two chains in at-Tabari. In the first he says only tatafarraq, it scatters. In the second he says its parts almost leave one another and it splits open. Ad-Dahhak, in the same list, says tafarraq. Al-Qurtubi gives Sa'id ibn Jubayr's wording: it is cut into pieces and parts of it come away from others, and he names Ibn Abbas, ad-Dahhak and Ibn Zayd for the reading that it scatters. Ibn Kathir gives the same picture: some parts of it almost separate from others.",
            "bn": "তাবারীতে ইবনে আব্বাস (রাঃ)-এর কথা এসেছে দুটি সনদে। প্রথমটিতে তিনি শুধু বলেন তাতাফাররাক, ছড়িয়ে যায়। দ্বিতীয়টিতে বলেন, তার অংশগুলো একটা আরেকটা থেকে আলাদা হয়ে যাওয়ার উপক্রম হয়, আর তা ফেটে চৌচির হয়। একই তালিকায় দাহহাকের কথা: তাফাররাক। কুরতুবী সাঈদ ইবনে জুবাইরের ভাষা আনেন: তা টুকরো টুকরো হয়, আর এক অংশ আরেক অংশ থেকে আলাদা হয়ে যায়। ছড়িয়ে যাওয়ার অর্থের পক্ষে তিনি নাম নেন ইবনে আব্বাস (রাঃ), দাহহাক ও ইবন যায়দের। ইবন কাসীরও একই ছবি দেন: তার কিছু অংশ অন্য অংশ থেকে প্রায় বিচ্ছিন্ন হয়ে যায়।"
          },
          {
            "en": "The others reach for neighbouring words. Al-Baghawi has tanqati', it is severed, and quotes Ibn Qutayba: it almost splits open with rage at the disbelievers. The Muyassar uses tatamazzaq, it is torn to shreds. As-Sa'di adds a phrase the others leave implicit: 'ala ijtima'iha, for all that it is gathered together, its parts almost part from one another and it is cut apart. Every gloss is a word of separation, and every one keeps the takadu: the commentators describe a Fire on the point of bursting, as the verse does.",
            "bn": "অন্যরা কাছাকাছি অর্থের শব্দ বেছে নেন। বাগাভী বলেন তানকাতি, অর্থাৎ ছিন্ন হয়ে যায়, আর ইবনে কুতাইবার কথা আনেন: কাফিরদের উপর ক্রোধে তা প্রায় ফেটে যায়। মুয়াসসার বলে তাতামায্যাক, ছিঁড়ে খণ্ড খণ্ড হয়। সা'দী একটি কথা যোগ করেন, যা অন্যদের কথায় উহ্য থাকে: আলা ইজতিমাইহা। অর্থাৎ এত একত্রে জমাট হয়ে থাকা সত্ত্বেও তার অংশগুলো একটা আরেকটা থেকে আলাদা হয়ে যাওয়ার উপক্রম, আর তা টুকরো হয়ে যায়। প্রতিটি ব্যাখ্যাই বিচ্ছিন্ন হওয়ার শব্দ, আর প্রতিটিতেই তাকাদু অটুট। আয়াতের মতোই তাফসীরকারেরা এমন এক আগুনের কথা বলেন, যা ফেটে পড়ার ঠিক আগমুহূর্তে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rage, or Boiling?",
          "bn": "ক্রোধ, নাকি টগবগে ফোটা?"
        },
        "p": [
          {
            "en": "Min al-ghayz: from rage. Most of the commentators read the word this way and say against whom. Ibn Kathir: from the severity of its rage against them and its fury with them. The Muyassar: from the severity of its anger at the disbelievers. At-Tabari: against its people. Al-Qurtubi: from the severity of rage against the enemies of Allah. As-Sa'di: from the severity of its rage at the disbelievers. In every one of these the rage has an object, the people being thrown in, and none of them makes it a general fury.",
            "bn": "মিনাল গাইয: ক্রোধের কারণে। অধিকাংশ তাফসীরকার শব্দটি এ অর্থেই পড়েন, আর বলে দেন ক্রোধটা কার উপর। ইবন কাসীর বলেন: তাদের উপর তার প্রচণ্ড ক্রোধ ও আক্রোশের কারণে। মুয়াসসার বলে: কাফিরদের উপর তার প্রচণ্ড রাগের কারণে। তাবারীর ভাষায়: তার বাসিন্দাদের উপর। কুরতুবী বলেন: আল্লাহর শত্রুদের উপর প্রচণ্ড ক্রোধের কারণে। সা'দী বলেন: কাফিরদের উপর তার প্রচণ্ড ক্রোধের কারণে। প্রতিটি ব্যাখ্যায় ক্রোধের একটা লক্ষ্য আছে, যাদের তাতে ফেলা হচ্ছে তারা। কেউই একে লক্ষ্যহীন সাধারণ রোষ বানান না।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, says the most about its reason: the splitting is from rage against those who disobey Allah, out of anger for Allah and in vengeance for Him. Al-Qurtubi then records a second reading, introduced only with it was said: min al-ghayz means from boiling, al-ghalayan. On that reading the phrase describes the Fire's seething rather than its anger. Al-Qurtubi names nobody for it and does not choose between the two, so both stand here as he left them, the rage that most report and the boiling he records in a single line.",
            "bn": "কারণটা সবচেয়ে বেশি খুলে বলেন ইবন যায়দ, তাবারীর বর্ণনায়। তাঁর মতে এই ফেটে পড়া আল্লাহর নাফরমানদের উপর ক্রোধে, আল্লাহর জন্য রাগ করে আর তাঁর পক্ষ থেকে প্রতিশোধ নিতে। কুরতুবী এরপর আরেকটি মত আনেন, শুধু 'বলা হয়েছে' কথাটি দিয়ে: মিনাল গাইয মানে ফুটে ওঠার কারণে, আল-গালায়ান। এ মত অনুযায়ী শব্দটি জাহান্নামের রাগ নয়, তার টগবগে ফোটার বর্ণনা। কুরতুবী এ মতের পক্ষে কারও নাম নেন না, আর দুটির কোনোটিকে বেছেও নেন না। তাই দুটোই এখানে থাকছে যেভাবে তিনি রেখে গেছেন: অধিকাংশের বলা ক্রোধ, আর এক লাইনে উল্লেখ করা ফুটে ওঠা।"
          },
          {
            "en": "As-Sa'di turns the description into a question for the reader: if its rage at them is this severe, what do you suppose it will do to them once they are inside it? He leaves the question unanswered, which is its force. This article keeps to the commentators' own words for the Fire's rage. They report it plainly, with an object and, in Ibn Zayd's words, a reason, and they do not go on to explain how a Fire is enraged. Nor will we.",
            "bn": "সা'দী বর্ণনাটিকে পাঠকের সামনে একটি প্রশ্নে পরিণত করেন। তাদের উপর যদি তার ক্রোধ এত প্রচণ্ড হয়, তবে ভেতরে পৌঁছে গেলে তাদের সঙ্গে কী করবে বলে আপনার ধারণা? প্রশ্নের উত্তর তিনি দেন না, আর সেখানেই তার ধার। জাহান্নামের ক্রোধের ব্যাপারে এ লেখা তাফসীরকারদের নিজেদের কথার মধ্যেই থাকছে। তাঁরা তা সোজাসুজি উল্লেখ করেন: ক্রোধের একটি লক্ষ্য আছে, আর ইবন যায়দের ভাষায় একটি কারণও। আগুন কীভাবে ক্রুদ্ধ হয়, তার ব্যাখ্যায় তাঁরা যান না। আমরাও যাব না।"
          }
        ]
      },
      {
        "h": {
          "en": "Group After Group",
          "bn": "দলের পর দল"
        },
        "p": [
          {
            "en": "Kullama ulqiya fiha fawjun: every time a fawj is thrown into it. At-Tabari explains fawj as a jama'a, a group, and al-Baghawi as a group of them; al-Qurtubi specifies a group of the disbelievers, and the Muyassar a group of people. Kullama, every time, makes the scene a repeated one. The question that closes the verse is not asked once to a single crowd: each group, as it arrives, hears it put to them again. The verb ulqiya, is thrown, is the same one 67:7 used of them, ulqu.",
            "bn": "কুল্লামা উলকিয়া ফীহা ফাওজুন: যখনই তাতে কোনো ফাওজ ফেলা হয়। তাবারী ফাওজের ব্যাখ্যা দেন জামাআ, অর্থাৎ দল, আর বাগাভী বলেন তাদের মধ্যকার একটি দল। কুরতুবী নির্দিষ্ট করে বলেন কাফিরদের একটি দল, আর মুয়াসসার বলে মানুষের একটি দল। কুল্লামা, অর্থাৎ যখনই, দৃশ্যটাকে বারবার ঘটে চলা দৃশ্য বানিয়ে দেয়। আয়াতের শেষের প্রশ্নটি একটিমাত্র ভিড়ের সামনে একবার করা হয় না। প্রতিটি দল পৌঁছামাত্র নতুন করে সেই প্রশ্ন শোনে। উলকিয়া, অর্থাৎ ফেলা হয়, এই ক্রিয়াই ৬৭:৭ আয়াতে তাদের বেলায় এসেছে: উলকূ।"
          },
          {
            "en": "Ibn Kathir sets beside this verse another in which the same keepers ask the same thing at greater length. In 39:71, when the disbelievers reach Jahannam and its gates are opened, its keepers say: did there not come to you messengers from among yourselves, reciting to you the verses of your Lord and warning you of the meeting of this Day of yours? Read side by side, the longer verse names what the warner in 67:8 is asked about: messengers who recited their Lord's verses and who warned of this very Day.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরেকটি আয়াত রাখেন, যেখানে একই রক্ষীরা একই কথা আরও বিস্তারিতভাবে জিজ্ঞেস করে। ৩৯:৭১ আয়াতে কাফিররা যখন জাহান্নামে পৌঁছায় আর তার দরজাগুলো খুলে দেওয়া হয়, তখন তার রক্ষীরা বলে: তোমাদের কাছে কি তোমাদের মধ্য থেকেই রাসূলগণ আসেননি, যাঁরা তোমাদের রবের আয়াত পড়ে শোনাতেন আর তোমাদের এই দিনের সাক্ষাৎ সম্পর্কে সতর্ক করতেন? দুটি আয়াত পাশাপাশি পড়লে বোঝা যায়, ৬৭:৮ আয়াতে যে সতর্ককারীর কথা জিজ্ঞেস করা হচ্ছে, দীর্ঘ আয়াতটি তাঁর পরিচয় খুলে বলে: এমন রাসূল, যাঁরা রবের আয়াত শুনিয়েছেন আর ঠিক এই দিনটির ব্যাপারেই সতর্ক করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Entrusted With It",
          "bn": "যাদের হাতে এর দায়িত্ব"
        },
        "p": [
          {
            "en": "Khazanatuha: its keepers. At-Tabari restates the clause with the keepers of Jahannam asking the group, and the Muyassar describes them as al-muwakkaluna bi-amriha, those put in charge of its affairs. That is as far as the commentaries consulted for this verse go. None of them says more here about who the keepers are, how many they are, or by what name they are called, and this article does not add it from elsewhere. What the verse itself tells us is what they do: they ask.",
            "bn": "খাযানাতুহা: তার রক্ষীরা। তাবারী বাক্যটি নতুন করে বলেন এভাবে যে জাহান্নামের রক্ষীরা দলটিকে জিজ্ঞেস করে। মুয়াসসার তাদের পরিচয় দেয় আল-মুওয়াক্কালূনা বি-আমরিহা বলে, অর্থাৎ যাদের উপর এর কাজকর্মের দায়িত্ব দেওয়া হয়েছে। এ আয়াতের জন্য সংগ্রহ করা তাফসীরগুলো এর বেশি যায় না। রক্ষীরা কারা, সংখ্যায় কত, কোন নামে পরিচিত, এ নিয়ে এখানে কেউ আর কিছু বলেন না। এ লেখাও অন্য কোথাও থেকে তা জুড়ে দিচ্ছে না। আয়াত নিজে যা জানায় তা হলো তাদের কাজ: তারা প্রশ্ন করে।"
          },
          {
            "en": "They do not announce a sentence; they put a question. At-Tabari fills it out: did there not come to you, in the world, a warner who warned you of this punishment you are now in? The Muyassar has nearly the same words, with a messenger who cautioned you in place of the warner. In both, the question joins two moments, the warning heard in the world and the punishment now being met, and asks the arriving group to account for the distance between them.",
            "bn": "তারা রায় ঘোষণা করে না, প্রশ্ন রাখে। তাবারী প্রশ্নটা পুরো করে বলেন: দুনিয়াতে কি তোমাদের কাছে এমন কোনো সতর্ককারী আসেনি, যে তোমাদের এই শাস্তি সম্পর্কে সতর্ক করেছিল, যার মধ্যে তোমরা এখন আছ? মুয়াসসারের ভাষাও প্রায় একই, শুধু সতর্ককারীর জায়গায় এমন রাসূলের কথা, যিনি তোমাদের সাবধান করেছিলেন। দুই ব্যাখ্যাতেই প্রশ্নটা দুটি মুহূর্তকে জুড়ে দেয়: দুনিয়াতে শোনা সতর্কবাণী আর এখন মুখোমুখি হওয়া শাস্তি। আর সদ্য পৌঁছানো দলটির কাছে জানতে চায়, এ দুইয়ের মাঝের দূরত্বের হিসাব কী।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked to Rebuke, Not to Learn",
          "bn": "জানতে নয়, ধিক্কার দিতে"
        },
        "p": [
          {
            "en": "What kind of question is it? Al-Qurtubi answers in a phrase: 'ala jihat at-tawbikh wa-t-taqri', by way of rebuke and reproach. Al-Baghawi calls it su'al tawbikh, a question of rebuke, and the Muyassar says it is asked in the manner of rebuke. The keepers are not gathering information. Al-Qurtubi, al-Baghawi and the Muyassar all gloss the nadhir as a messenger, al-Qurtubi adding: a messenger in the world who warned you of this Day, so that you would be on your guard.",
            "bn": "প্রশ্নটা কেমন প্রশ্ন? কুরতুবী এক কথায় উত্তর দেন: আলা জিহাতিত তাওবীখি ওয়াত তাকরী, অর্থাৎ ধিক্কার আর ভর্ৎসনার ভঙ্গিতে। বাগাভী একে বলেন সুআলু তাওবীখ, ধিক্কারের প্রশ্ন। মুয়াসসারও বলে, প্রশ্নটা করা হয় ধিক্কার দেওয়ার জন্য। রক্ষীরা কোনো তথ্য সংগ্রহ করছে না। কুরতুবী, বাগাভী ও মুয়াসসার তিনজনই নাযীর মানে বলেন রাসূল। কুরতুবী যোগ করেন: দুনিয়াতে এমন রাসূল, যিনি তোমাদের এই দিন সম্পর্কে সতর্ক করেছিলেন, যাতে তোমরা সাবধান হও।"
          },
          {
            "en": "As-Sa'di puts the rebuke into words. Your present state, he has the keepers mean, and your having earned the Fire, are as though you were never told of it, as though the warners had never warned you against it. The reproach does not claim that no warning came. It says that the people now look like people who were never warned. His wording leaves the reader with a hard thought: a warning heard and left unheeded can leave a person looking exactly like one who never heard it.",
            "bn": "সা'দী ধিক্কারটাকে ভাষা দেন। রক্ষীদের কথার মর্ম তাঁর মতে এই: তোমাদের এখনকার অবস্থা আর জাহান্নামের যোগ্য হয়ে পড়া দেখে মনে হয়, যেন তোমাদের এর খবরই দেওয়া হয়নি, যেন সতর্ককারীরা কখনো তোমাদের এ থেকে সাবধান করেননি। ধিক্কারটা এ দাবি করে না যে সতর্কবাণী আসেনি। বরং বলে, এই লোকদের এখন দেখাচ্ছে এমন মানুষের মতো, যাদের কখনো সতর্কই করা হয়নি। তাঁর এ কথা পাঠকের মনে একটি কঠিন ভাবনা রেখে যায়: সতর্কবাণী শুনেও অবহেলা করলে মানুষকে ঠিক তার মতোই দেখায়, যে কখনো তা শোনেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Punishment Before a Messenger",
          "bn": "রাসূল পাঠানোর আগে শাস্তি নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir draws the wider point from these verses. In them, he says, Allah reminds of His justice in dealing with His creatures: He does not punish anyone until the proof has been established against them and a messenger has been sent to them. He cites 17:15 for it: and never would We punish until We sent a messenger. On this reading the keepers' question is that principle spoken aloud to each group as it is thrown in.",
            "bn": "ইবন কাসীর এ আয়াতগুলো থেকে বড় একটি কথা বের করে আনেন। তাঁর মতে এখানে আল্লাহ তাঁর সৃষ্টির সঙ্গে নিজের ইনসাফের কথা মনে করিয়ে দিচ্ছেন। কারও বিরুদ্ধে প্রমাণ প্রতিষ্ঠিত না হওয়া পর্যন্ত, আর তার কাছে রাসূল না পাঠানো পর্যন্ত তিনি কাউকে শাস্তি দেন না। এর পক্ষে তিনি ১৭:১৫ আয়াত আনেন: আর রাসূল না পাঠানো পর্যন্ত আমি শাস্তি দিই না। এ পড়ায় রক্ষীদের প্রশ্নটা সেই মূলনীতিরই উচ্চারণ, প্রতিটি দলকে ফেলার মুহূর্তে।"
          },
          {
            "en": "The group's answer comes in 67:9, and it begins with bala, yes. What they go on to say belongs to that verse and is left for it here. No commentary consulted for this verse attaches a hadith to it, so none is offered. For 67:8 the point stands without one: the keepers ask about one thing only, whether a warner came, and Ibn Kathir reads that single question as a reminder of Allah's justice.",
            "bn": "দলটির জবাব আসে ৬৭:৯ আয়াতে, শুরু হয় 'বালা' দিয়ে, অর্থাৎ হ্যাঁ। এরপর তারা যা বলে, তা সেই আয়াতের আলোচনা; এখানে তা ওই আয়াতের জন্যই রেখে দেওয়া হলো। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এখানে কোনো হাদিস আনা হচ্ছে না। হাদিস ছাড়াই ৬৭:৮ আয়াতের কথা পরিষ্কার। রক্ষীরা কেবল একটি বিষয়ই জিজ্ঞেস করে, সতর্ককারী এসেছিলেন কি না। আর ইবন কাসীর এই একটি প্রশ্নকে পড়েন আল্লাহর ইনসাফের স্মরণ হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked While There Is Time",
          "bn": "সময় থাকতেই যে প্রশ্ন"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: the Fire, its keepers and the groups thrown into it, on the Day it speaks of. It licenses nothing against any living person or community, and it gives nobody a test for sorting the people around them into those groups. No reader is told who will be asked this question, and none is put in the keepers' place. The verse's own question points the other way, at whether a warner came, and each reader can answer that only about themselves.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: যে দিনের কথা বলছে সেদিনের জাহান্নাম, তার রক্ষীরা, আর তাতে ফেলা দলগুলো। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আশপাশের মানুষদের ওই দলগুলোতে ভাগ করে ফেলার কোনো মাপকাঠিও কারও হাতে তুলে দেয় না। কাকে এ প্রশ্ন করা হবে, কোনো পাঠককে তা জানানো হয়নি, কাউকে রক্ষীদের জায়গাতেও বসানো হয়নি। আয়াতের নিজের প্রশ্ন বরং উল্টো দিকে ইশারা করে: সতর্ককারী এসেছিলেন কি না। এর উত্তর প্রত্যেক পাঠক কেবল নিজের ব্যাপারেই দিতে পারেন।"
          },
          {
            "en": "For the reader the question arrives early. It is read now, in a passage that a few verses on also says, in 67:12, that those who fear their Lord unseen will have forgiveness and a great reward. The warning and the promise sit side by side. The practical step is small: take one warning you have already met in the Qur'an and let it change one thing this week. And when you speak of the Fire to others, speak as a warner speaks, out of care, never as one who has already passed the verdict.",
            "bn": "পাঠকের কাছে প্রশ্নটা পৌঁছায় আগেভাগেই। তা পড়া হচ্ছে এখন, এমন এক অংশে, যা কয়েক আয়াত পরে ৬৭:১২ আয়াতে এ কথাও বলে: যারা না দেখেই তাদের রবকে ভয় করে, তাদের জন্য আছে মাগফিরাত আর বিরাট পুরস্কার। সতর্কবাণী আর প্রতিশ্রুতি পাশাপাশি দাঁড়িয়ে। করণীয়টা ছোট: কুরআনে ইতিমধ্যে পড়া একটি সতর্কবাণী বেছে নিন, আর এ সপ্তাহে সেটা দিয়ে নিজের একটি জিনিস বদলান। অন্যদের সঙ্গে জাহান্নামের কথা বললে বলুন সতর্ককারীর মতো, তাদের ভালো চেয়ে। এমনভাবে কখনো নয়, যেন রায় আপনি আগেই দিয়ে ফেলেছেন।"
          }
        ]
      }
    ]
  },
  "67:10": {
    "sections": [
      {
        "h": {
          "en": "Wa-Qalu: A Further Admission",
          "bn": "ওয়া কালু: আরও এক স্বীকারোক্তি"
        },
        "p": [
          {
            "en": "Wa-qalu law kunna nasma'u aw na'qilu ma kunna fi ashab as-sa'ir: and they will say, if only we had been listening or reasoning, we would not be among the companions of the Blaze. The keepers' question in 67:8 has already been answered in 67:9, with a yes and an admission that the warner was denied. This verse is a further sentence from the same mouths, and it turns from what the warner did to what the speakers themselves failed to do.",
            "bn": "ওয়া কালু লাও কুন্না নাসমাউ আও না'কিলু মা কুন্না ফী আসহাবিস সাঈর: তারা আরও বলবে, আমরা যদি শুনতাম অথবা বুঝতাম, তাহলে জ্বলন্ত আগুনের বাসিন্দাদের মধ্যে থাকতাম না। রক্ষীদের যে প্রশ্ন ৬৭:৮ আয়াতে এসেছে, তার জবাব ৬৭:৯ আয়াতেই দেওয়া হয়ে গেছে: হ্যাঁ, সতর্ককারী এসেছিলেন, আর আমরা তাঁকে অস্বীকার করেছিলাম। এ আয়াতে একই মুখ থেকে আরেকটা কথা বেরোয়। এবার আলোচনা সতর্ককারী কী করেছিলেন তা নিয়ে নয়, তারা নিজেরা কী করেনি তা নিয়ে।"
          },
          {
            "en": "At-Tabari reads this verse and the next together and names the speakers: the group that was thrown into the Fire, speaking to its keepers. He then supplies the time words the Arabic leaves unsaid. If we had, in the world, been listening to the warners and the counsel they brought us, or understanding from them what they were calling us to, we would not today be among the people of the Fire. His paraphrase stretches the verse between two moments: the world, where listening was possible, and the day on which it is regretted.",
            "bn": "তাবারী এ আয়াত আর পরের আয়াতকে একসঙ্গে পড়েন এবং বক্তাদের পরিচয় দেন: যে দলকে আগুনে ফেলা হয়েছে, তারা কথা বলছে জাহান্নামের রক্ষীদের সঙ্গে। আরবিতে যে সময়ের শব্দগুলো উহ্য, তিনি সেগুলো যোগ করে দেন। দুনিয়ায় যদি আমরা সতর্ককারীদের কথা আর তাঁদের আনা নসীহত শুনতাম, কিংবা তাঁরা আমাদের যেদিকে ডাকতেন তা তাঁদের কাছ থেকে বুঝে নিতাম, তাহলে আজ আমরা আগুনের বাসিন্দাদের মধ্যে থাকতাম না। তাঁর এই ব্যাখ্যায় আয়াতটি দুই মুহূর্তের মাঝে টানা: দুনিয়া, যেখানে শোনা সম্ভব ছিল, আর সেই দিন, যেদিন না শোনার আফসোস।"
          },
          {
            "en": "Two commentators name the tone of the sentence with the same word. The Muyassar opens its gloss with and they said, mu'tarifin, acknowledging. As-Sa'di says they spoke acknowledging that they were not fit for guidance and right direction. The next verse then uses the verb outright, fa-'tarafu bi-dhanbihim, so they confessed their sin, and what follows that confession belongs to 67:11. Here the acknowledgement still takes the form of a wish about the past, and the wish names exactly two things.",
            "bn": "দুজন তাফসীরকার বাক্যটির সুর একই শব্দে ধরেছেন। মুয়াসসার ব্যাখ্যা শুরু করে এভাবে: তারা বলল, মু'তারিফীন, অর্থাৎ স্বীকার করে। সা'দী বলেন, তারা কথাটা বলেছিল এই স্বীকারোক্তি নিয়ে যে হেদায়েত আর সঠিক পথের যোগ্য তারা ছিল না। পরের আয়াত ক্রিয়াটি সরাসরি ব্যবহার করে: ফা'তারাফূ বিযামবিহিম, তারা নিজেদের গুনাহ স্বীকার করল। সেই স্বীকারোক্তির পরে যা আসে, তা ৬৭:১১ আয়াতের আলোচনা। এখানে স্বীকারোক্তি এখনো অতীত নিয়ে এক আক্ষেপের রূপে, আর সেই আক্ষেপে নাম আসে ঠিক দুটি জিনিসের।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard From the Warners",
          "bn": "সতর্ককারীদের মুখে যা শোনার ছিল"
        },
        "p": [
          {
            "en": "Nasma': listening to what? The commentators agree that the object is the message. At-Tabari: from the warners, the counsel they brought us. Al-Baghawi: from the messengers, what they brought us. Al-Qurtubi glosses the nudhur, the warners, as the messengers, and has them heard for what they came with. Ibn Kathir, in Arabic, has the speakers say: or had we heard what Allah sent down of the truth. As-Sa'di names the same object: hearing what Allah sent down and what the messengers brought.",
            "bn": "নাসমাউ: কী শোনা? তাফসীরকারেরা একমত যে শোনার বিষয় বার্তাটি। তাবারী: সতর্ককারীদের কাছ থেকে, তাঁরা আমাদের যে নসীহত এনেছিলেন। বাগাভী: রাসূলদের কাছ থেকে, তাঁরা আমাদের কাছে যা নিয়ে এসেছিলেন। কুরতুবী নুযুর, অর্থাৎ সতর্ককারীদের ব্যাখ্যা করেন রাসূল বলে, আর শোনার বিষয় বলেন তাঁদের আনা বার্তা। ইবন কাসীর আরবি তাফসীরে বক্তাদের মুখে বসান: কিংবা আল্লাহ যে সত্য নাযিল করেছেন তা যদি শুনতাম। সা'দীও একই বিষয়ের নাম নেন: আল্লাহ যা নাযিল করেছেন আর রাসূলগণ যা নিয়ে এসেছেন, তা শোনা।"
          },
          {
            "en": "So the hearing they regret is not hearing in general. Sounds reached them well enough; in 67:9 they report that a warner came and that they denied him. What they missed was the content, heard as words addressed to them. Na'qil gets the same treatment. At-Tabari has or understood from them what they were calling us to; al-Baghawi writes na'qilu minhum and al-Qurtubi na'qilu 'anhum, understand from them. In each case reasoning is given a definite object, the call of the warners, and not cleverness in the abstract.",
            "bn": "অতএব যে শোনার জন্য তাদের আফসোস, তা সাধারণ অর্থে কানে শব্দ যাওয়া নয়। শব্দ তো তাদের কানে ঠিকই পৌঁছেছিল। ৬৭:৯ আয়াতে তারা নিজেরাই বলে, সতর্ককারী এসেছিলেন আর তারা তাঁকে অস্বীকার করেছিল। তারা যা হারিয়েছে, তা হলো বার্তার মর্ম, নিজেদের উদ্দেশে বলা কথা হিসেবে শোনা। না'কিল শব্দটির ব্যাখ্যাও একই ধাঁচের। তাবারী বলেন, কিংবা তাঁরা আমাদের যেদিকে ডাকতেন তা তাঁদের কাছ থেকে বুঝতাম। বাগাভী লেখেন না'কিলু মিনহুম, কুরতুবী না'কিলু আনহুম: তাঁদের কাছ থেকে বুঝতাম। প্রতিটি ব্যাখ্যায় বোঝার একটা নির্দিষ্ট বিষয় আছে, সতর্ককারীদের ডাক। বিমূর্ত চালাকি বা মেধার কথা এখানে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard as One Who Takes In",
          "bn": "মনে গেঁথে নেওয়ার মতো শোনা"
        },
        "p": [
          {
            "en": "Ibn Abbas is quoted on the verse by both al-Qurtubi and al-Baghawi, in nearly the same words: if only we had heard the guidance, or understood it. Al-Baghawi's wording carries a further clause, fa-na'malu bihi, and acted upon it. With that addition the regret reaches past the ear and the mind to what a person does. On this report, listening and understanding were meant to end in action, and the speakers in the Fire are regretting a chain that broke at its very first link.",
            "bn": "ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা কুরতুবী আর বাগাভী দুজনেই এনেছেন, প্রায় একই শব্দে: আমরা যদি হেদায়েতের কথা শুনতাম, কিংবা তা বুঝতাম। বাগাভীর বর্ণনায় আরেকটা অংশ যোগ হয়েছে: ফানা'মালু বিহি, আর সে অনুযায়ী আমল করতাম। এই সংযোজনে আফসোস কান আর বুদ্ধি পেরিয়ে মানুষের কাজ পর্যন্ত গিয়ে পৌঁছায়। এ বর্ণনা অনুযায়ী শোনা আর বোঝার শেষ গন্তব্য ছিল আমল। আগুনের ভেতরের বক্তারা আফসোস করছে এমন এক শিকলের জন্য, যা প্রথম কড়াতেই ছিঁড়ে গিয়েছিল।"
          },
          {
            "en": "A second gloss describes the kind of listening and reasoning meant. Al-Baghawi gives it in the name of az-Zajjaj: if only we had heard as one hears who takes in and reflects, or reasoned as one reasons who distinguishes and looks, we would not be among the people of the Fire. Al-Qurtubi has nearly the same words, following Ibn Abbas's gloss after an or, with no separate name attached. The two commentators thus carry one gloss, named in the first and unnamed in the second.",
            "bn": "দ্বিতীয় এক ব্যাখ্যা বলে, কেমন শোনা আর কেমন বোঝার কথা হচ্ছে। বাগাভী তা এনেছেন যাজ্জাজের নামে: আমরা যদি শুনতাম সেই মানুষের মতো, যে কথা মনে গেঁথে নেয় আর তা নিয়ে ভাবে, কিংবা বুঝতাম সেই মানুষের মতো, যে ভালো-মন্দ আলাদা করে আর খুঁটিয়ে দেখে, তাহলে আগুনের বাসিন্দাদের মধ্যে থাকতাম না। কুরতুবী প্রায় একই কথা এনেছেন ইবন আব্বাস (রাঃ)-এর ব্যাখ্যার পরে 'অথবা' দিয়ে জুড়ে, আলাদা কারও নাম ছাড়া। ফলে দুজন তাফসীরকার একই ব্যাখ্যা বহন করছেন, একজন নামসহ, অন্যজন নাম ছাড়া।"
          },
          {
            "en": "The Muyassar compresses the thought into a sentence: had we listened as a seeker of the truth listens, or thought about what we were being called to, we would not be counted among the people of the Fire. On these glosses, the speakers do not regret a lack of ears or brains. They regret a manner of hearing that takes the message in and looks for the truth in it, and a use of the mind that weighs and discerns. Two other commentators word it more starkly, as a later section shows.",
            "bn": "মুয়াসসার পুরো ভাবটা এক বাক্যে গুটিয়ে আনে: সত্য খোঁজে এমন মানুষ যেভাবে শোনে, আমরা যদি সেভাবে শুনতাম, কিংবা যেদিকে আমাদের ডাকা হচ্ছিল তা নিয়ে ভাবতাম, তাহলে আগুনের বাসিন্দাদের কাতারে গোনা হতাম না। এসব ব্যাখ্যা অনুযায়ী বক্তাদের আফসোস কান বা মগজের অভাব নিয়ে নয়। আফসোস শোনার এক ধরন নিয়ে, যে শোনা বার্তাটাকে ভেতরে নেয় আর তাতে সত্য খোঁজে। আর বুদ্ধির এমন ব্যবহার নিয়ে, যা ওজন করে আর পার্থক্য করে। অন্য দুজন তাফসীরকার কথাটা আরও কঠোর ভাষায় বলেছেন, পরের এক অংশে তা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Roads to Guidance Closed",
          "bn": "হেদায়েতের দুই পথই বন্ধ"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the verse names these two faculties. In saying it, he writes, they denied that they had the roads of guidance at all. The first is hearing what Allah sent down and the messengers brought. The second is the reason that benefits its owner: it brings him to the realities of things, leads him to prefer what is good, and holds him back from everything whose outcome is blameworthy. Then he closes the account in a short line: so they had neither hearing nor reason.",
            "bn": "আয়াতটি কেন এই দুটি শক্তিরই নাম নেয়, সা'দী তা ব্যাখ্যা করেন। তাঁর মতে, এ কথা বলে তারা নিজেরাই স্বীকার করল যে হেদায়েতের পথগুলো তাদের কাছে ছিল না। প্রথম পথ: আল্লাহ যা নাযিল করেছেন আর রাসূলগণ যা এনেছেন, তা শোনা। দ্বিতীয় পথ: এমন বুদ্ধি, যা তার মালিকের উপকারে আসে। সে বুদ্ধি তাকে বিষয়ের আসল রূপ পর্যন্ত পৌঁছে দেয়, ভালোকে বেছে নিতে শেখায়, আর যে কাজের পরিণাম নিন্দনীয় তা থেকে ফিরিয়ে রাখে। তারপর ছোট্ট এক বাক্যে হিসাব শেষ করেন: ফলে তাদের না ছিল শোনা, না ছিল বুদ্ধি।"
          },
          {
            "en": "He then sets them against their opposites, the people of certainty and knowledge, of truthfulness and faith. These, he says, supported their faith with both kinds of proof. With the proofs of hearing, al-adilla as-sam'iyya, they heard what came from Allah and what His Messenger brought, as knowledge, recognition and practice. With the proofs of reason, al-adilla al-'aqliyya, they knew guidance from misguidance, the beautiful from the ugly, and good from evil. Their share of faith, he adds, follows what Allah has granted them of holding to both the reasoned and the transmitted.",
            "bn": "এরপর তিনি তাদের বিপরীত দলটির কথা বলেন: ইয়াকীন আর মারিফাতের মানুষ, সত্যবাদিতা আর ঈমানের মানুষ। তাঁর ভাষায়, এঁরা নিজেদের ঈমানকে দুই ধরনের দলিল দিয়ে মজবুত করেছেন। শ্রুতির দলিল, আল-আদিল্লা আস-সাম'ইয়্যা দিয়ে তাঁরা শুনেছেন আল্লাহর কাছ থেকে যা এসেছে আর তাঁর রাসূল যা এনেছেন, জ্ঞান, উপলব্ধি আর আমল হিসেবে। বুদ্ধির দলিল, আল-আদিল্লা আল-আকলিয়্যা দিয়ে তাঁরা চিনেছেন হেদায়েত আর গোমরাহি, সুন্দর আর কুৎসিত, ভালো আর মন্দ। তিনি যোগ করেন, ঈমানে তাঁদের অংশ ততটুকু, যতটুকু আল্লাহ তাঁদের বুদ্ধির কথা আর বর্ণিত কথা দুটোই মেনে চলার তাওফীক দিয়েছেন।"
          },
          {
            "en": "On his frame, hearing names what reaches a person from outside, the revelation and the messenger who brings it, and reason names what a person can recognise when they weigh it. His last line returns the matter to Allah: glory be to Him who singles out with His favour whom He wills, grants His gift to whom He wills of His servants, and forsakes whoever is not fit for good. The verse leaves the regret with the speakers, and as-Sa'di leaves the outcome with Allah.",
            "bn": "তাঁর এই কাঠামোয় শোনা মানে বাইরে থেকে মানুষের কাছে যা আসে: ওহী, আর তা বয়ে আনা রাসূল। বুদ্ধি মানে মানুষ নিজে ওজন করে যা চিনতে পারে। সা'দীর শেষ বাক্য বিষয়টাকে আল্লাহর কাছে ফিরিয়ে দেয়: পবিত্র তিনি, যিনি যাকে চান নিজের অনুগ্রহে বিশেষ করে নেন, বান্দাদের মধ্যে যাকে চান দান করেন, আর যে কল্যাণের যোগ্য নয় তাকে সাহায্য থেকে বঞ্চিত রাখেন। আয়াত আফসোসটা রেখে দেয় বক্তাদের কাছে, আর সা'দী পরিণতিটা রেখে দেন আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Remorse With No Use Left",
          "bn": "যে অনুশোচনা আর কাজে আসে না"
        },
        "p": [
          {
            "en": "Ibn Kathir has them say: had we had minds that we benefited from, or heard what Allah sent down of the truth, we would not have been in the disbelief in Allah and the self-delusion about Him that we were in. But we had no understanding by which to take in what the messengers brought, and no reason to guide us to following them. In the abridged English he frames the verse by its timing: they have no recourse but to blame themselves, and they feel remorse when remorse will be of no benefit to them.",
            "bn": "ইবন কাসীর তাদের মুখে বসান: আমাদের যদি এমন বুদ্ধি থাকত যা থেকে আমরা উপকার নিতাম, কিংবা আল্লাহ যে সত্য নাযিল করেছেন তা শুনতাম, তাহলে আল্লাহর সঙ্গে কুফরি আর তাঁর ব্যাপারে আত্মপ্রবঞ্চনার যে অবস্থায় ছিলাম, তাতে থাকতাম না। কিন্তু রাসূলগণ যা এনেছিলেন তা ধারণ করার মতো বোধ আমাদের ছিল না, তাঁদের অনুসরণের পথ দেখানোর মতো বুদ্ধিও ছিল না। সংক্ষিপ্ত ইংরেজি সংস্করণে তিনি আয়াতটির সময়টা চিনিয়ে দেন: নিজেদের দোষ দেওয়া ছাড়া তাদের আর কোনো উপায় থাকবে না, আর তারা অনুতপ্ত হবে এমন সময়ে, যখন অনুতাপ তাদের কোনো উপকারে আসবে না।"
          },
          {
            "en": "Al-Qurtubi draws a stronger inference. After the glosses he writes that this shows the disbeliever was given nothing of reason at all, and he sends the reader back to what he set out on the matter under Surat at-Tur. The inference is his, and it stays attached to his name here. The verse itself is worded as a wish in the speakers' own mouths, law kunna, if only we had been, and the Qur'an elsewhere speaks of hearts and ears that people have and do not use, as the next section shows.",
            "bn": "কুরতুবী এখান থেকে আরও কঠোর একটা সিদ্ধান্ত টানেন। ব্যাখ্যাগুলোর পরে তিনি লেখেন, এ থেকে বোঝা যায় কাফিরকে বুদ্ধির কিছুই দেওয়া হয়নি। আর এ বিষয়ে সূরা তূরে তিনি যা বলেছেন, পাঠককে সেখানে ফিরে যেতে বলেন। সিদ্ধান্তটা তাঁর, তাই এখানেও তা তাঁর নামের সঙ্গেই থাকছে। আয়াতটি নিজে বক্তাদের মুখে এক আক্ষেপের রূপে: লাও কুন্না, আমরা যদি হতাম। আর কুরআন অন্য জায়গায় এমন হৃদয় আর কানের কথা বলে, যা মানুষের আছে অথচ সে কাজে লাগায় না। পরের অংশে তা আসছে।"
          },
          {
            "en": "The commentators therefore lean in two directions, and both deserve a hearing. On the glosses of Ibn Abbas, az-Zajjaj and the Muyassar, the speakers regret a way of hearing and a way of reasoning that they did not take. On Ibn Kathir's paraphrase and al-Qurtubi's inference, they confess to having had no understanding that served them at all. This article does not decide between the two. Both share the confession itself, made at the one point where, as Ibn Kathir says, it can no longer bring any benefit.",
            "bn": "ফলে তাফসীরকারদের ঝোঁক দুই দিকে, আর দুটোই শোনার মতো। ইবন আব্বাস (রাঃ), যাজ্জাজ আর মুয়াসসারের ব্যাখ্যায় বক্তারা আফসোস করছে শোনার এক ধরন আর বোঝার এক ধরনের জন্য, যা তারা বেছে নেয়নি। ইবন কাসীরের ব্যাখ্যা আর কুরতুবীর সিদ্ধান্তে তারা স্বীকার করছে, এমন কোনো বোধই তাদের ছিল না যা তাদের কাজে আসে। এই লেখা দুটোর মধ্যে রায় দেয় না। দুটোতেই আছে একই স্বীকারোক্তি, যা আসে ঠিক সেই মুহূর্তে, যখন ইবন কাসীরের ভাষায় তা আর কোনো উপকার বয়ে আনতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hearts to Reason With",
          "bn": "যে হৃদয় দিয়ে বোঝা যায়"
        },
        "p": [
          {
            "en": "The Qur'an joins hearing and reasoning in other places, and reading those verses beside this one sharpens it. In 22:46 the question is put to people still in this world: have they not travelled through the land, so that they would have hearts with which to reason or ears with which to hear? The same two verbs, ya'qilun and yasma'un, are joined by the same aw, or, as in our verse. Then the verse explains: it is not the eyes that are blinded, but the hearts within the breasts.",
            "bn": "কুরআন অন্য জায়গাতেও শোনা আর বোঝাকে পাশাপাশি রাখে। সেই আয়াতগুলো এর পাশে রেখে পড়লে এ আয়াতের অর্থ আরও ধারালো হয়। ২২:৪৬ আয়াতে প্রশ্নটা করা হয় এমন মানুষদের, যারা এখনো দুনিয়ায়: তারা কি যমীনে ভ্রমণ করেনি, যাতে তাদের এমন হৃদয় হয় যা দিয়ে বোঝে, কিংবা এমন কান যা দিয়ে শোনে? আরবিতে সেখানেও এই দুটি ক্রিয়া, ইয়া'কিলূন আর ইয়াসমাঊন, জুড়েছে সেই একই 'আও' বা 'অথবা' দিয়ে, যেমনটা আমাদের আয়াতে। তারপর আয়াতটি বলে: চোখ তো অন্ধ হয় না, অন্ধ হয় বুকের ভেতরের হৃদয়।"
          },
          {
            "en": "Surat Qaf names the opposite case. In 50:37, after recalling the many generations destroyed before, it says that in this there is a reminder for whoever has a heart, or lends his hearing while he is present. Aw again joins the two, and the listening is described with care: alqa as-sam'a wa-huwa shahid, he gives his ear while attending. Read beside 67:10, the verse in Qaf describes what the speakers in the Fire wish they had done: a heart that understood, or an ear given fully while the reminder was still being spoken.",
            "bn": "সূরা কাফ উল্টো দিকটা দেখায়। ৫০:৩৭ আয়াতে, আগের বহু ধ্বংস হওয়া জাতির কথা মনে করিয়ে দেওয়ার পর বলা হয়: এতে উপদেশ আছে তার জন্য, যার হৃদয় আছে, কিংবা যে উপস্থিত মন নিয়ে কান পাতে। এখানেও 'আও' দুটিকে জুড়েছে, আর শোনার বর্ণনা এসেছে যত্নের সঙ্গে: আলকাস সাম'আ ওয়া হুয়া শাহীদ, সে কান পেতে দেয়, মনোযোগ নিয়ে। ৬৭:১০ আয়াতের পাশে রাখলে সূরা কাফের আয়াতটি সেই কাজেরই ছবি আঁকে, যা আগুনের বক্তারা আফসোস করে বলছে করলে ভালো হতো: বোঝার মতো হৃদয়, কিংবা উপদেশ চলাকালেই পুরো মনোযোগে পেতে দেওয়া কান।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gift, Then a Question",
          "bn": "আগে দান, পরে প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Mulk itself returns to these faculties a few verses on. In 67:23 the Prophet ﷺ is told to say: it is He who brought you into being and made for you hearing, sight and hearts; little are you grateful. The hearing the speakers regret in 67:10 is named in 67:23 as a gift, and the af'ida, the hearts, are where reasoning happens, as 22:46 put it. Ingratitude there and regret here sit at the two ends of one line: a gift left unused in the world, then mourned in the Fire.",
            "bn": "সূরা মুলক নিজেই কয়েক আয়াত পরে এই শক্তিগুলোর কাছে ফিরে আসে। ৬৭:২৩ আয়াতে নবী ﷺ-কে বলতে বলা হয়: তিনিই তোমাদের সৃষ্টি করেছেন, আর তোমাদের দিয়েছেন শোনার শক্তি, দেখার শক্তি আর হৃদয়; তোমরা শোকর করো খুব অল্পই। ৬৭:১০ আয়াতে যে শোনার জন্য বক্তাদের আফসোস, ৬৭:২৩ আয়াতে তারই নাম এসেছে দান হিসেবে। আর আফইদা, অর্থাৎ হৃদয়, সেখানেই বোঝার কাজ হয়, ২২:৪৬ আয়াত যেমন বলেছে। ওখানে অকৃতজ্ঞতা, এখানে আফসোস: একই রেখার দুই প্রান্ত। দুনিয়ায় পড়ে থাকা অব্যবহৃত দান, তারপর আগুনে তার জন্য বিলাপ।"
          },
          {
            "en": "In 17:36 the same faculties stand under a question: the hearing, the sight and the heart, each of these will be asked about. No commentary consulted for 67:10 attaches a sound hadith to it. Al-Qurtubi relays a report from Abu Sa'id al-Khudri, raised to the Prophet ﷺ, that cites this verse; he names no collection and gives no grading, so it is only mentioned here and nothing rests on it. A narration that Ibn Kathir relays from Ahmad bears on the confession in 67:11 and is left for that verse.",
            "bn": "১৭:৩৬ আয়াতে এই শক্তিগুলোই এক প্রশ্নের মুখে দাঁড়ায়: কান, চোখ আর হৃদয়, এদের প্রত্যেকটি সম্পর্কে জিজ্ঞাসা করা হবে। ৬৭:১০ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েনি। কুরতুবী আবু সাঈদ খুদরী (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো একটি বর্ণনা আনেন, যাতে এ আয়াতের উল্লেখ আছে। তিনি কোনো হাদীসগ্রন্থের নাম বলেননি, মানও জানাননি। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। ইবন কাসীর আহমাদ থেকে যে বর্ণনা আনেন, তা ৬৭:১১ আয়াতের স্বীকারোক্তির সঙ্গে সম্পর্কিত, তাই সেটি সেই আয়াতের জন্য রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Listening Before Law Kunna",
          "bn": "লাও কুন্না বলার আগেই শোনা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse reports what the people of the Fire will say, on the Day it describes. It licenses nothing against any living person or community, and it gives no reader a way of deciding who will be among them; that belongs to Allah alone, as the lesson drawn from 67:8 already says. The speakers' words are about themselves, and the one use the verse offers a reader is to hear them as words that could be about oneself.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, যে দিনের কথা সে বলছে, সেদিন আগুনের বাসিন্দারা কী বলবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কে তাদের দলে থাকবে, তা ঠিক করার কোনো উপায়ও কোনো পাঠকের হাতে তুলে দেয় না। সে বিচার শুধু আল্লাহর, ৬৭:৮ আয়াতের শিক্ষাতেও সে কথা বলা হয়েছে। বক্তাদের কথা তাদের নিজেদের সম্পর্কে। পাঠকের জন্য আয়াতটির একটাই ব্যবহার: কথাগুলো এমনভাবে শোনা, যেন তা নিজের সম্পর্কেও হতে পারে।"
          },
          {
            "en": "The wish in the verse looks back: if only we had been listening. Read now, it still points forward for the reader. Listen to the Qur'an as a seeker of the truth listens, ready to be addressed by it. Weigh what it says as someone who discerns and looks, and let understanding run on into action, as the report from Ibn Abbas in al-Baghawi has it. And a few verses on, 67:12 promises forgiveness and a great reward to those who fear their Lord unseen.",
            "bn": "আয়াতের আক্ষেপটা পেছনের দিকে তাকায়: আমরা যদি শুনতাম। কিন্তু পাঠক যখন আজ তা পড়েন, তখন সেটা তাঁকে সামনের দিকে দেখায়। সত্য খোঁজে এমন মানুষ যেভাবে শোনে, কুরআন সেভাবে শুনুন, যেন কথাটা আপনাকেই বলা হচ্ছে। যে ভালো-মন্দ আলাদা করে আর খুঁটিয়ে দেখে, তার মতো করে কথাগুলো ওজন করুন। আর বোঝাকে আমল পর্যন্ত গড়াতে দিন, বাগাভীতে ইবন আব্বাস (রাঃ)-এর বর্ণনা যেমন বলে। কয়েক আয়াত পরেই ৬৭:১২ আয়াত ক্ষমা আর মহা পুরস্কারের প্রতিশ্রুতি দেয় তাদের, যারা না দেখেও নিজেদের রবকে ভয় করে।"
          }
        ]
      }
    ]
  },
  "67:12": {
    "sections": [
      {
        "h": {
          "en": "From the Blaze to the Blessed",
          "bn": "আগুনের পর সৌভাগ্যবানদের কথা"
        },
        "p": [
          {
            "en": "Al-Mulk has just spent six verses on the Fire. In 67:6 those who disbelieved in their Lord are promised the punishment of Jahannam. In 67:7 to 67:9 they are thrown in, hear its roar, and are questioned by its keepers. In 67:10 and 67:11 they confess: if only we had listened or reasoned. Then, in nine Arabic words, the scene changes: inna alladhina yakhshawna rabbahum bil-ghaybi lahum maghfiratun wa ajrun kabir. Indeed, those who fear their Lord unseen will have forgiveness and a great reward.",
            "bn": "আল-মুলক এইমাত্র ছয়টি আয়াত জুড়ে জাহান্নামের কথা বলেছে। ৬৭:৬ আয়াতে যারা নিজেদের রবকে অস্বীকার করেছে, তাদের জন্য জাহান্নামের শাস্তির ঘোষণা। ৬৭:৭ থেকে ৬৭:৯ আয়াতে তাদের সেখানে ছুড়ে ফেলা হয়, তারা তার গর্জন শোনে, আর তার রক্ষীরা তাদের প্রশ্ন করে। ৬৭:১০ ও ৬৭:১১ আয়াতে তারা স্বীকার করে: হায়, আমরা যদি শুনতাম বা বুঝতাম! এরপর মাত্র নয়টি আরবি শব্দে দৃশ্য বদলে যায়: ইন্নাল্লাযীনা ইয়াখশাওনা রাব্বাহুম বিল-গায়বি লাহুম মাগফিরাতুঁও ওয়া আজরুন কাবীর। নিশ্চয় যারা না দেখে তাদের রবকে ভয় করে, তাদের জন্য আছে মাগফিরাত আর মহা পুরস্কার।"
          },
          {
            "en": "As-Sa'di names the turn in a single clause: having mentioned the state of the wretched and the wicked, He mentions the state of the happy and the righteous. Ma'arif al-Qur'an, commenting on the whole passage, counts the verses. From 67:6, it says, the subject becomes the punishment of the unbelievers and the reward of the believers and the obedient; that subject runs through seven verses, and after it the theme of Allah's knowledge and power is taken up again. On that count 67:12 is the seventh verse and the last of the unit.",
            "bn": "সা'দী এই মোড় চিনিয়ে দেন এক বাক্যে: হতভাগা পাপীদের অবস্থা বলার পর আল্লাহ বলছেন সৌভাগ্যবান নেককারদের অবস্থা। মাআরিফুল কুরআন পুরো অংশটির আলোচনায় আয়াতগুলো গুনে দেখায়। তার কথায়, ৬৭:৬ থেকে আলোচ্য বিষয় হয়ে যায় কাফিরদের শাস্তি আর মুমিন ও অনুগতদের পুরস্কার। এ বিষয় চলে সাতটি আয়াত জুড়ে, তারপর আবার ফিরে আসে আল্লাহর জ্ঞান ও কুদরতের আলোচনা। এই হিসাবে ৬৭:১২ সেই সাত আয়াতের সপ্তমটি, অংশটির শেষ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Fear Measured in Deeds",
          "bn": "ভয়ের মাপ আমলে"
        },
        "p": [
          {
            "en": "The verb is yakhshawna, they fear. At-Tabari and the Muyassar both restate it with the common verb yakhafuna, they fear, and none of the fetched commentaries weighs it against other words for fear. What they do instead is say what the fear does. Ibn Kathir speaks of a man who fears the standing of his Lord, maqam rabbihi, in what lies between himself and Allah, so that he holds back from acts of disobedience and carries out acts of obedience. The Muyassar: they fear their Lord, so they worship Him and do not disobey Him.",
            "bn": "ক্রিয়াটি ইয়াখশাওনা, তারা ভয় করে। তাবারী আর মুয়াসসার দুজনেই একে বুঝিয়েছেন ভয়ের প্রচলিত ক্রিয়া ইয়াখাফূনা দিয়ে। পড়া তাফসীরগুলোর কোনোটিই ভয়ের অন্য শব্দের সঙ্গে একে মেপে দেখেনি। তারা বরং বলেছেন, এ ভয় মানুষকে দিয়ে কী করায়। ইবন কাসীর এমন মানুষের কথা বলেন, যে তার আর আল্লাহর মাঝের ব্যাপারে রবের সামনে দাঁড়ানোকে, মাকামা রাব্বিহী, ভয় করে। ফলে সে নাফরমানি থেকে বিরত থাকে আর আনুগত্যের কাজগুলো করে যায়। মুয়াসসার বলে: তারা রবকে ভয় করে, তাই তাঁর ইবাদত করে, তাঁর নাফরমানি করে না।"
          },
          {
            "en": "As-Sa'di puts it as two refusals: they do not venture upon His disobedience, and they do not fall short in what He commanded. In none of these glosses is the fear a mood. It is measured by two lists, what a person stops doing and what he keeps doing. The verse itself names only the fear; Ibn Kathir, the Muyassar and as-Sa'di each supply the conduct. That three readers do so suggests, and this is the article's inference rather than any commentator's claim, that a fear which changes nothing is not the fear the verse rewards.",
            "bn": "সা'দী বিষয়টি বলেন দুটি 'না' দিয়ে: তারা তাঁর নাফরমানির দিকে পা বাড়ায় না, আর তাঁর হুকুম পালনে কমতি করে না। এসব ব্যাখ্যার কোনোটিতেই ভয় নিছক মনের অবস্থা নয়। তার মাপ দুটি তালিকায়: মানুষ কী ছেড়ে দেয়, আর কী ধরে রাখে। আয়াত নিজে শুধু ভয়ের কথা বলেছে। ইবন কাসীর, মুয়াসসার আর সা'দী তিনজনেই সঙ্গে আমলের কথা জুড়ে দিয়েছেন। তিনজনের এই মিল থেকে একটা ইঙ্গিত মেলে: যে ভয় কিছুই বদলায় না, আয়াতটি সে ভয়ের পুরস্কারের কথা বলছে না। এটি এই লেখার নিজস্ব অনুমান, কোনো তাফসীরকারের দাবি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of People's Sight",
          "bn": "মানুষের চোখের আড়ালে"
        },
        "p": [
          {
            "en": "What, then, is bil-ghayb? The commentaries fetched for this verse take it in three directions. The first places the unseen in the believer's own situation: he is out of other people's sight. Ibn Kathir says the man fears his Lord when he is absent from people, idha kana gha'iban 'an an-nas, and acts as he does where no one sees him except Allah. The Muyassar says the same in its own words: they worship Him and do not disobey Him while they are absent from the eyes of people.",
            "bn": "তাহলে বিল-গায়ব কী? এ আয়াতের জন্য পড়া তাফসীরগুলো কথাটিকে তিনটি দিকে নিয়ে গেছে। প্রথম দিক অনুযায়ী গায়ব বা অদৃশ্যটা মুমিনের নিজের অবস্থায়: সে তখন অন্য মানুষের চোখের বাইরে। ইবন কাসীর বলেন, লোকটি রবকে ভয় করে যখন সে মানুষ থেকে আড়ালে, ইযা কানা গাইবান আনিন নাস। আর সে এমন জায়গায় এভাবে চলে, যেখানে আল্লাহ ছাড়া কেউ তাকে দেখে না। মুয়াসসার নিজের ভাষায় একই কথা বলে: মানুষের চোখের আড়ালে থেকেও তারা তাঁর ইবাদত করে, তাঁর নাফরমানি করে না।"
          },
          {
            "en": "As-Sa'di widens the frame: in all their states, even in the state in which none but Allah looks upon them. His wording keeps the public hours in view too. The fear is meant to hold everywhere; the hour with no human witness is simply where it is tested hardest. On this reading, the verse is about a change of audience. When the watchers drop to one, and that one is Allah, the question is whether the fear and the conduct it produces are still there.",
            "bn": "সা'দী পরিসরটা আরও বড় করেন: তাদের সব অবস্থায়, এমনকি সেই অবস্থাতেও, যখন আল্লাহ ছাড়া কেউ তাদের দেখে না। তাঁর কথায় প্রকাশ্য সময়গুলোও বাদ পড়ে না। ভয়টা থাকার কথা সবখানে। মানুষের সাক্ষী নেই এমন সময়ে শুধু তার পরীক্ষাটা সবচেয়ে কঠিন হয়। এ পাঠ অনুযায়ী আয়াতটির বিষয় হলো দর্শক বদলে যাওয়া। দেখার লোক কমতে কমতে যখন একজনে নামে, আর সেই একজন আল্লাহ, তখন প্রশ্ন হলো: ভয়টা কি তখনও আছে, আর সে ভয় থেকে জন্মানো আমলগুলোও কি আছে?"
          }
        ]
      },
      {
        "h": {
          "en": "Before Anything Is Seen",
          "bn": "কিছু দেখার আগেই"
        },
        "p": [
          {
            "en": "At-Tabari reads the phrase another way. Those who fear their Lord bil-ghayb, he says, means: while they have not seen Him, wa hum lam yarawhu. Here the unseen is not the absence of a human audience but Allah Himself, whom no one in this world has looked upon. The fear is directed at a Lord the believer knows only through what has reached him. Two verses earlier, in 67:10, the people of the Blaze say that if only they had listened or reasoned they would not be there; the link between the two verses is this article's, not at-Tabari's.",
            "bn": "তাবারী কথাটি পড়েন অন্যভাবে। যারা বিল-গায়ব তাদের রবকে ভয় করে, তাঁর ব্যাখ্যায় এর অর্থ: অথচ তারা তাঁকে দেখেনি, ওয়া হুম লাম ইয়ারাওহু। এখানে অদৃশ্য মানে মানুষের চোখের অনুপস্থিতি নয়, বরং স্বয়ং আল্লাহ, যাঁকে এ দুনিয়ায় কেউ দেখেনি। মুমিন যাঁকে ভয় করে, তাঁকে সে চেনে কেবল তার কাছে যা পৌঁছেছে তার মাধ্যমে। দুই আয়াত আগে, ৬৭:১০ আয়াতে, জ্বলন্ত আগুনের বাসিন্দারা বলে: আমরা যদি শুনতাম বা বুঝতাম, তাহলে এখানে থাকতাম না। দুই আয়াতের এই যোগসূত্র এই লেখার নিজের, তাবারীর নয়।"
          },
          {
            "en": "Al-Qurtubi gives the third reading: they fear Allah and they fear His punishment, which is in the unseen, and that is the punishment of the Day of Resurrection. The Muyassar holds this beside its first reading: they fear the punishment in the Hereafter before seeing it with their eyes, qabla mu'ayanatihi. Al-Qurtubi also points to a parallel, man khashiya ar-Rahmana bil-ghayb in 50:33, whoever feared the Most Merciful unseen, and says that he has already discussed the phrase there.",
            "bn": "তৃতীয় পাঠটি কুরতুবীর: তারা আল্লাহকে ভয় করে, আর ভয় করে তাঁর সেই শাস্তিকে, যা এখনো অদৃশ্যে। সে শাস্তি কিয়ামতের দিনের শাস্তি। মুয়াসসার প্রথম পাঠের পাশাপাশি এটিও রাখে: চোখে দেখার আগেই তারা আখিরাতের শাস্তিকে ভয় করে, কাবলা মুআয়ানাতিহী। কুরতুবী একটি সমান্তরাল আয়াতের দিকেও ইশারা করেন: মান খাশিয়ার রাহমানা বিল-গায়ব, যে না দেখে পরম দয়াময়কে ভয় করে (৫০:৩৩)। তিনি বলেন, কথাটির আলোচনা সেখানে আগেই হয়ে গেছে।"
          },
          {
            "en": "So the ghayb sits, in turn, in the believer's privacy, in Allah unseen, and in the Judgement still to come. The Muyassar holds two of these at once, and nothing in the fetched texts makes them exclude one another. This article settles none of them. Each describes a fear that does not wait for proof before the eyes. The same phrase, alladhina yakhshawna rabbahum bil-ghayb, returns in 21:49, where such people are also anxious about the Hour, and in 35:18, where they are the ones a warning benefits.",
            "bn": "তাহলে গায়ব একেক পাঠে একেক জায়গায়: মুমিনের একান্ত অবস্থায়, অদেখা আল্লাহর মধ্যে, আর সামনে আসা বিচারের দিনে। মুয়াসসার এর দুটিকে একসঙ্গে ধরে রাখে। পড়া তাফসীরগুলোর কিছুই এদের একটিকে দিয়ে আরেকটিকে বাতিল করে না। এ লেখা এগুলোর কোনোটির পক্ষ নেয় না। প্রতিটিই এমন ভয়ের কথা বলে, যা চোখের সামনে প্রমাণের অপেক্ষায় থাকে না। আল্লাযীনা ইয়াখশাওনা রাব্বাহুম বিল-গায়ব কথাটি আবার এসেছে ২১:৪৯ আয়াতে, যেখানে এরা কিয়ামত নিয়েও শঙ্কিত। আর ৩৫:১৮ আয়াতে, যেখানে সতর্কবাণী কাজে আসে এদেরই।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiveness Comes First",
          "bn": "আগে মাগফিরাত"
        },
        "p": [
          {
            "en": "The promise opens with maghfira, forgiveness, and only then turns to reward. At-Tabari: a pardon from Allah for their sins. Ibn Kathir: He expiates his sins for him. Al-Qurtubi and the Muyassar likewise make it forgiveness of their sins. None of them pictures the people of this verse as sinless. The promise assumes they have sins to be forgiven, so the fear it praises is not the same as being faultless. The first thing these people are given is relief from what they did wrong, and only after that the reward.",
            "bn": "প্রতিশ্রুতিটি শুরু হয় মাগফিরাত দিয়ে, পুরস্কারের কথা আসে তার পরে। তাবারী বলেন: তাদের গুনাহের জন্য আল্লাহর পক্ষ থেকে ক্ষমা। ইবন কাসীর বলেন: তিনি তার গুনাহগুলো মুছে দেন। কুরতুবী আর মুয়াসসারও একে তাদের গুনাহের ক্ষমা বলেই ব্যাখ্যা করেন। কেউই এ আয়াতের মানুষদের নিষ্পাপ হিসেবে আঁকেননি। প্রতিশ্রুতিটাই ধরে নিচ্ছে যে তাদের ক্ষমা পাওয়ার মতো গুনাহ আছে। তাই আয়াতের প্রশংসিত ভয় আর নির্ভুল হওয়া এক জিনিস নয়। এ মানুষেরা প্রথমে পায় নিজেদের ভুলের বোঝা থেকে মুক্তি, পুরস্কার আসে তার পরে।"
          },
          {
            "en": "As-Sa'di explains what this forgiveness carries: when Allah forgives their sins, He shields them from the harm of those sins and shields them from the punishment of al-Jahim. The verse before has the people of the Blaze confess their sin, fa'tarafu bi-dhanbihim, at a point where the confession no longer helped them. The people of 67:12 had sins too. What differed was a fear that came while there was still time. That contrast between the two verses is this article's observation; no fetched commentator draws it.",
            "bn": "এ মাগফিরাতের ভেতরে কী আছে, সা'দী তা খুলে বলেন: আল্লাহ যখন তাদের গুনাহ মাফ করেন, তখন সেই গুনাহের অনিষ্ট থেকে তাদের রক্ষা করেন, আর রক্ষা করেন জাহীমের শাস্তি থেকে। আগের আয়াতে জ্বলন্ত আগুনের বাসিন্দারা নিজেদের গুনাহ স্বীকার করে, ফা'তারাফূ বিযাম্বিহিম। কিন্তু তখন সে স্বীকারোক্তি আর কোনো কাজে আসে না। ৬৭:১২ আয়াতের মানুষদেরও গুনাহ ছিল। পার্থক্য ছিল এক ভয়ে, যা সময় থাকতেই এসেছিল। দুই আয়াতের এই তুলনা এই লেখার নিজের, পড়া তাফসীরগুলোর কেউ তা টানেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Ajrun Kabir, Then More",
          "bn": "আজরুন কাবীর, তারও বেশি"
        },
        "p": [
          {
            "en": "Then ajrun kabir, a great reward. At-Tabari ties it to the fear itself: a reward from Allah to them for their fear of Him in the unseen, and an abundant reward. Ibn Kathir says the man is repaid with abundant reward. Al-Qurtubi and the Muyassar give the reward its name: it is Paradise. None of these glosses measures the reward by the number of deeds. At-Tabari's wording makes the fear in the unseen the very thing being rewarded, which suits a verse that has named no other deed.",
            "bn": "তারপর আজরুন কাবীর, মহা পুরস্কার। তাবারী একে ভয়ের সঙ্গেই জুড়ে দেন: বিল-গায়ব আল্লাহকে ভয় করার কারণে তাদের প্রতি আল্লাহর পক্ষ থেকে পুরস্কার, আর তা প্রচুর। ইবন কাসীর বলেন, লোকটিকে বিপুল সওয়াব দিয়ে প্রতিদান দেওয়া হয়। কুরতুবী আর মুয়াসসার পুরস্কারটির নাম বলে দেন: তা জান্নাত। এসব ব্যাখ্যার কোনোটিই পুরস্কারকে আমলের সংখ্যা দিয়ে মাপে না। তাবারীর ভাষায় না দেখে ভয় করাটাই পুরস্কারের কারণ। আয়াতটিও আর কোনো আমলের নাম নেয়নি, তাই এ ব্যাখ্যা তার সঙ্গে মানানসই।"
          },
          {
            "en": "As-Sa'di opens the word out. The great reward, he says, is what Allah has prepared for them in Paradise: lasting bliss, a great kingdom, continuing delights and things desired, lofty palaces and dwellings, the beautiful hur, and servants and youths. Then he adds the line that crowns his gloss: greater than that, and grander, is the good pleasure of ar-Rahman, which Allah causes to settle upon the people of the Gardens. In his reading the reward ends not in any thing given but in His good pleasure.",
            "bn": "সা'দী শব্দটিকে মেলে ধরেন। তাঁর কথায়, মহা পুরস্কার হলো জান্নাতে আল্লাহ তাদের জন্য যা প্রস্তুত রেখেছেন: চিরস্থায়ী নিয়ামত, বিশাল রাজত্ব, অবিরাম আনন্দ আর মনের চাওয়া জিনিস, উঁচু প্রাসাদ আর আবাস, সুন্দরী হুর, খাদেম আর কিশোর সেবক। তারপর তিনি যোগ করেন তাঁর ব্যাখ্যার মুকুট: এ সবকিছুর চেয়ে বড় ও মহান হলো রহমানের সন্তুষ্টি, যা আল্লাহ জান্নাতবাসীদের উপর নাযিল করবেন। তাঁর পাঠে পুরস্কারের শেষ কোনো বস্তুতে নয়, বরং তাঁর সন্তুষ্টি পাওয়ায়।"
          },
          {
            "en": "The closing words, lahum maghfiratun wa ajrun kabir, recur elsewhere. In 11:11 they close a verse about those who were patient and did righteous deeds. In 35:7 they come after the same contrast as here: those who disbelieved will have a severe punishment, and those who believed and did righteous deeds will have forgiveness and a great reward. The likeness in pattern between 35:7 and 67:6 to 67:12 is this article's own observation.",
            "bn": "শেষের কথাগুলো, লাহুম মাগফিরাতুঁও ওয়া আজরুন কাবীর, অন্য জায়গাতেও এসেছে। ১১:১১ আয়াতে এ কথা দিয়ে শেষ হয়েছে ধৈর্যশীল ও নেক আমলকারীদের কথা। ৩৫:৭ আয়াতে এ কথা এসেছে ঠিক এখানকার মতো এক বৈপরীত্যের পরে: যারা কুফরি করেছে তাদের জন্য কঠিন শাস্তি, আর যারা ঈমান এনেছে ও নেক আমল করেছে তাদের জন্য মাগফিরাত ও মহা পুরস্কার। ৩৫:৭ আর ৬৭:৬ থেকে ৬৭:১২ পর্যন্ত অংশের এই কাঠামোগত মিল এই লেখার নিজস্ব পর্যবেক্ষণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Men in the Shade",
          "bn": "ছায়ার নিচে দুজন"
        },
        "p": [
          {
            "en": "Ibn Kathir illustrates the verse with a hadith he says is established in the two Sahihs. In Sahih al-Bukhari, number 660, Abu Hurayrah narrates that the Prophet ﷺ said: \"Allah will give shade, to seven, on the Day when there will be no shade but His.\" The seven are a just ruler, a youth raised in the worship of Allah, a man whose heart is attached to the mosques, two who love each other for Allah, the two men Ibn Kathir quotes, and one who remembers Allah alone until his eyes flood with tears.",
            "bn": "ইবন কাসীর আয়াতটি বোঝাতে একটি হাদীস আনেন, যা তাঁর কথায় দুই সহীহ গ্রন্থে প্রমাণিত। সহীহ বুখারীর ৬৬০ নম্বর হাদীসে আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"সাতজনকে আল্লাহ সেদিন তাঁর ছায়া দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না।\" সেই সাতজন হলেন: ন্যায়পরায়ণ শাসক, আল্লাহর ইবাদতে বেড়ে ওঠা যুবক, মসজিদের সঙ্গে হৃদয় বাঁধা মানুষ, আল্লাহর জন্য পরস্পরকে ভালোবাসা দুজন, ইবন কাসীরের উদ্ধৃত দুই ব্যক্তি, আর সেই মানুষ, যে একান্তে আল্লাহকে স্মরণ করে আর তার চোখ অশ্রুতে ভেসে যায়।"
          },
          {
            "en": "The two Ibn Kathir singles out are, in al-Bukhari's wording: \"a man who refuses the call of a charming woman of noble birth for illicit intercourse with her and says: I am afraid of Allah, a man who gives charitable gifts so secretly that his left hand does not know what his right hand has given.\" Both acts happen where no one else would ever know. Sahih Muslim, number 1031, carries the hadith too, but there the hands are reversed: the right hand does not know what the left has given. Ibn Kathir's quotation follows al-Bukhari's order.",
            "bn": "ইবন কাসীর যে দুজনকে আলাদা করে আনেন, বুখারীর ভাষায় তারা হলেন: \"এমন ব্যক্তি, যাকে অভিজাত বংশের সুন্দরী এক নারী অবৈধ মিলনের জন্য ডাকে, আর সে বলে: আমি আল্লাহকে ভয় করি। আর এমন ব্যক্তি, যে এত গোপনে দান করে যে তার ডান হাত কী দিল, বাঁ হাত তা জানে না।\" দুটি কাজই ঘটে এমন জায়গায়, যার খবর আর কেউ কোনো দিন পাবে না। সহীহ মুসলিমের ১০৩১ নম্বরেও হাদীসটি আছে, তবে সেখানে হাত দুটি উল্টো: ডান হাত জানে না বাঁ হাত কী দিল। ইবন কাসীরের উদ্ধৃতি বুখারীর ক্রম অনুসরণ করে।"
          },
          {
            "en": "Two cautions. The hadith does not mention this verse; the link is Ibn Kathir's comparison, not a report that the Prophet ﷺ explained 67:12 with it. The reflection on 50:33 already draws on the seventh man in the same hadith. Ibn Kathir also relays, from the Musnad of al-Bazzar, a report from Anas (RA) about the Companions' state of heart when away from the Prophet ﷺ. He notes that, as far as he knows, only al-Harith ibn 'Ubayd narrates it from Thabit, and he gives no grading. It is mentioned here, not quoted, and nothing is built on it.",
            "bn": "দুটি সতর্কতা। হাদীসটিতে এ আয়াতের উল্লেখ নেই। যোগসূত্রটা ইবন কাসীরের তুলনা, এমন কোনো বর্ণনা নয় যে নবী ﷺ এ হাদীস দিয়ে ৬৭:১২ ব্যাখ্যা করেছেন। ৫০:৩৩ আয়াতের আলোচনায় এ হাদীসের সপ্তম ব্যক্তির কথা আগেই এসেছে। ইবন কাসীর বাযযারের মুসনাদ থেকে আনাস (রাঃ)-এর একটি বর্ণনাও আনেন, যার বিষয় নবী ﷺ-এর কাছ থেকে দূরে থাকা অবস্থায় সাহাবীদের অন্তরের অবস্থা। তিনি জানান, তাঁর জানামতে সাবিত থেকে এটি একমাত্র হারিস ইবন উবায়দ বর্ণনা করেছেন। কোনো মান তিনি উল্লেখ করেননি। এখানে বর্ণনাটির শুধু উল্লেখ, উদ্ধৃতি নয়, আর এর উপর কিছুই দাঁড় করানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "When Only Allah Sees",
          "bn": "যখন শুধু আল্লাহ দেখেন"
        },
        "p": [
          {
            "en": "A further caution, said plainly. The verse sets two groups side by side and describes what the text describes. The companions of the Blaze in 67:10 and 67:11 are not a list of anyone now living, and the verse licenses nothing against any person or community. Fear bil-ghayb is, on every reading above, a fear that no one else can inspect. So it can never become a measure of who else fears Allah. The verse holds up a mirror to the person reading it, and to no one else.",
            "bn": "আরেকটি সতর্কতা, সোজাসুজি বলা দরকার। আয়াতটি দুটি দলকে পাশাপাশি রেখেছে, আর বর্ণনা দিয়েছে কেবল ততটুকুই, যতটুকু পাঠে আছে। ৬৭:১০ ও ৬৭:১১ আয়াতের জ্বলন্ত আগুনের বাসিন্দারা আজকের কোনো জীবিত মানুষের তালিকা নয়। কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে আয়াতটি কিছুরই অনুমতি দেয় না। উপরের প্রতিটি পাঠেই বিল-গায়ব ভয় এমন ভয়, যা অন্য কেউ যাচাই করতে পারে না। তাই অন্য কে আল্লাহকে ভয় করে, তা মাপার মাপকাঠি এটি কখনো হতে পারে না। আয়াতটি আয়না ধরে আছে শুধু পাঠকের সামনে, আর কারও সামনে নয়।"
          },
          {
            "en": "Held up that way, the verse asks about ordinary hours. The closed door, the screen no one else sees, the sum no one will audit, the kindness no one will hear of. The two men of the hadith were each in such an hour: one refused where no one would have known, and one gave where no one would know. On Ibn Kathir's reading the test is what a person does when the only one who sees him is Allah; on as-Sa'di's, that same fear runs through every state.",
            "bn": "এভাবে ধরলে আয়াতটি প্রশ্ন তোলে খুব সাধারণ মুহূর্তগুলো নিয়ে। বন্ধ দরজা, যে পর্দায় আর কারও চোখ পড়ে না, যে হিসাব কেউ মিলিয়ে দেখবে না, যে উপকারের কথা কেউ শুনবে না। হাদীসের দুই ব্যক্তি ঠিক এমন মুহূর্তেই ছিলেন। একজন ফিরিয়ে দিয়েছিলেন এমন সময়ে, যখন কেউ জানতেই পারত না। আরেকজন দান করেছিলেন এমনভাবে, যে কেউ জানবে না। ইবন কাসীরের পাঠে পরীক্ষা হলো, আল্লাহ ছাড়া যখন কেউ দেখে না তখন মানুষ কী করে। সা'দীর পাঠে সেই একই ভয় চলে প্রতিটি অবস্থায়।"
          },
          {
            "en": "And the verse does not leave its reader in dread. It names the fear in one clause and spends the rest on what the fear receives: forgiveness for sins its people still carry, and a reward that al-Qurtubi and the Muyassar call Paradise and as-Sa'di crowns with the good pleasure of ar-Rahman. So let hope and fear together shape the hours no one else will ever see.",
            "bn": "আর আয়াতটি পাঠককে আতঙ্কে ফেলে রেখে যায় না। ভয়ের কথা সে বলে একটি বাক্যাংশে, বাকিটা খরচ করে সে ভয়ের প্রাপ্তির কথায়। প্রথমে মাগফিরাত, সেই গুনাহগুলোর জন্য যা এ মানুষদেরও আছে। তারপর এমন পুরস্কার, যাকে কুরতুবী আর মুয়াসসার জান্নাত বলেছেন, আর সা'দী যার মুকুট বলেছেন রহমানের সন্তুষ্টিকে। তাই আশা আর ভয় মিলেই গড়ে উঠুক সেই মুহূর্তগুলো, যা আর কেউ কোনো দিন দেখবে না।"
          }
        ]
      }
    ]
  },
  "67:14": {
    "sections": [
      {
        "h": {
          "en": "A Question With One Answer",
          "bn": "যে প্রশ্নের উত্তর একটাই"
        },
        "p": [
          {
            "en": "Ala ya'lamu man khalaqa, wa huwa-l-Latifu-l-Khabir: does He who created not know, while He is the Subtle, the Aware? Seven Arabic words, and they arrive as the answer to the sentence before them. 67:13 has just told its hearers to keep their speech secret or say it aloud, since He knows what is in the breasts. At-Tabari, explaining 67:13, says He has knowledge of the thoughts in the breasts that were never spoken, so how much more of what was uttered, hidden or declared; whoever is not missed by what the heart conceals is all the more not missed by anything else.",
            "bn": "আলা ইয়া'লামু মান খালাকা, ওয়া হুওয়াল লাতীফুল খাবীর: যিনি সৃষ্টি করেছেন তিনিই কি জানেন না? তিনি অতি সূক্ষ্মদর্শী, ওয়াকিফহাল। আরবিতে মাত্র সাতটি শব্দ, আর শব্দগুলো এসেছে ঠিক আগের বাক্যের জবাব হয়ে। ৬৭:১৩ আয়াত বলেছে, তোমরা কথা চুপেচাপে বলো বা জোরে বলো, তিনি অন্তরের গোপন কথা জানেন। তাবারী ৬৭:১৩-এর ব্যাখ্যায় বলেন, বুকের ভেতরে যে ভাবনা কখনো মুখে আসেনি, তিনি তারও খবর রাখেন। তাহলে যা মুখে উচ্চারিত হয়েছে, চুপিসারে হোক বা প্রকাশ্যে, তা তাঁর অজানা থাকবে কী করে? অন্তরের লুকানো ভাবনা যাঁর কাছে গোপন নয়, অন্য কিছু তাঁর কাছে গোপন থাকার প্রশ্নই ওঠে না।"
          },
          {
            "en": "Then comes the question. As-Sa'di introduces it as Allah arguing from a rational proof for His knowledge: whoever created creation, perfected it and made it good, how could he not know it? The sentence has the form of a question, but it asks nothing the hearer could honestly answer the other way. The proof lies in the act of creating itself, and the two names that close the verse then say what kind of knowing is meant. This article follows those three steps in turn: the question, the ways its words are read, and the two names.",
            "bn": "এরপর আসে প্রশ্নটি। সা'দী একে পরিচয় করিয়ে দেন এভাবে: আল্লাহ এখানে নিজের জ্ঞানের পক্ষে বুদ্ধির দলিল পেশ করছেন। যিনি সৃষ্টিজগৎ বানিয়েছেন, নিখুঁত করেছেন, সুন্দর করেছেন, তিনি তা জানবেন না কীভাবে? বাক্যটা দেখতে প্রশ্ন, কিন্তু এর এমন কোনো উত্তর নেই যা সৎভাবে উল্টো দিকে দেওয়া যায়। দলিলটা লুকিয়ে আছে সৃষ্টি করার কাজের ভেতরেই। আর আয়াতের শেষে যে দুটি নাম, সেগুলো বলে দেয় কোন ধরনের জানার কথা হচ্ছে। এই লেখা সেই তিনটি ধাপ ধরে এগোবে: প্রশ্নটি, তার শব্দ পড়ার ধরন, আর নাম দুটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Read Man Khalaqa",
          "bn": "'মান খালাকা' পড়ার দুই উপায়"
        },
        "p": [
          {
            "en": "The three words ala ya'lamu man khalaqa carry two parsings, and the commentators fetched for this verse record both. On the first, man is the subject: does He who created not know? On the second, the subject is Allah and man is the object of the knowing: does He not know whom He created? Al-Qurtubi gives both from the ahl al-ma'ani, the scholars of meanings, leaving the choice open: if you wish, make man a name for the Creator, meaning does the Creator not know His creation; and if you wish, make it a name for the created, meaning does Allah not know whom He created.",
            "bn": "আলা ইয়া'লামু মান খালাকা, এই তিনটি শব্দকে দুইভাবে বিশ্লেষণ করা যায়। এই আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তাতে দুটোই আছে। প্রথম পাঠে 'মান' কর্তা: যিনি সৃষ্টি করেছেন তিনি কি জানেন না? দ্বিতীয় পাঠে কর্তা আল্লাহ, আর 'মান' হলো জানার বিষয়: যাকে তিনি সৃষ্টি করেছেন, তাকে কি তিনি জানেন না? কুরতুবী দুটোই আনেন আহলুল মাআনী, অর্থাৎ অর্থ-বিশ্লেষক আলেমদের কাছ থেকে। বাছাইয়ের ভার তিনি পাঠকের হাতেই রাখেন। চাইলে 'মান'কে স্রষ্টার নাম ধরুন, তখন অর্থ: স্রষ্টা কি তাঁর সৃষ্টিকে জানেন না? আর চাইলে সৃষ্টের নাম ধরুন, তখন অর্থ: আল্লাহ যাকে সৃষ্টি করেছেন, তাকে কি জানেন না?"
          },
          {
            "en": "Others lean one way. Ibn Kathir, in his Arabic tafsir, glosses the verse as does the Creator not know, then gives the second reading under the words it is said, does Allah not know what He created, and calls the first more fitting because of what follows it: wa huwa-l-Latifu-l-Khabir. Al-Baghawi likewise puts the subject reading first and reports the object reading under it is said. The abridged English Ibn Kathir explains the phrase as doesn't the Creator know, and as-Sa'di's paraphrase, whoever created creation, reads man the same way.",
            "bn": "কেউ কেউ একদিকে ঝোঁকেন। ইবন কাসীর তাঁর আরবি তাফসীরে আয়াতের ব্যাখ্যা দেন: স্রষ্টা কি জানেন না? তারপর 'বলা হয়' কথাটি দিয়ে দ্বিতীয় পাঠ আনেন: আল্লাহ কি তাঁর সৃষ্টিকে জানেন না? তবে প্রথমটিকেই তিনি বেশি উপযুক্ত বলেন, আর কারণ দেখান পরের অংশ: ওয়া হুওয়াল লাতীফুল খাবীর। বাগাভীও কর্তার পাঠ আগে রাখেন, আর জানার বিষয়ের পাঠ আনেন 'বলা হয়' বলে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণে বাক্যটির অর্থ করা হয়েছে, স্রষ্টা কি জানেন না? সা'দীর ভাষ্যেও একই পাঠ: যিনি সৃষ্টিজগৎ বানিয়েছেন।"
          },
          {
            "en": "At-Tabari goes the other way. His commentary on this verse reads it as the Lord, exalted be His praise, knowing those of His creation whom He created, and he paraphrases: how could His creation that He created be hidden from Him? The Muyassar stands close to him: does the Lord of the worlds not know His creation and their affairs, when it is He who created them? The English and Bengali renderings used here follow the first reading. Both readings are set down here as the commentators set them down, with no verdict between them.",
            "bn": "তাবারী গেছেন অন্য দিকে। এ আয়াতে তাঁর মতে অর্থ হলো: মহিমান্বিত রব কি তাঁর সৃষ্টির মধ্যে যাদের সৃষ্টি করেছেন তাদের জানেন না? নিজের ভাষায় তিনি বলেন, যে সৃষ্টিকে তিনি নিজে বানিয়েছেন, তা তাঁর কাছে লুকানো থাকবে কী করে? মুয়াসসারও তাঁর কাছাকাছি: জগৎসমূহের রব কি তাঁর সৃষ্টি আর তাদের অবস্থা জানেন না, অথচ তিনিই তো তাদের সৃষ্টি করেছেন? এখানে ব্যবহৃত ইংরেজি ও বাংলা অনুবাদ প্রথম পাঠ অনুসরণ করে। তাফসীরকারেরা দুই পাঠ যেভাবে রেখেছেন, এখানেও সেভাবেই রইল, কোনোটির পক্ষে রায় না দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Made the Secret",
          "bn": "গোপন কথার স্রষ্টা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first gloss narrows the object of the knowing to one thing: does He not know the secret, He who created the secret? He then voices it in the first person: I created the secret in the heart, so shall I not know what is in the hearts of the servants? Al-Baghawi's wording runs the same way: does He not know what is in the breasts, He who created them? In both, what was created is not only the person but the inner life itself, the very place where a secret is kept.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যায় জানার বিষয়টা একটিমাত্র জিনিসে এসে ঠেকে: যিনি গোপন কথা সৃষ্টি করেছেন, তিনি কি গোপন কথা জানেন না? তারপর কথাটা তিনি আল্লাহর মুখে বসিয়ে বলেন: অন্তরে গোপন কথা আমিই সৃষ্টি করেছি, তবে কি বান্দাদের অন্তরে কী আছে তা আমি জানব না? বাগাভীর ভাষাও একই পথে চলে: বুকে যা আছে, তা কি তিনি জানেন না, যিনি সেগুলো সৃষ্টি করেছেন? দুজনের ব্যাখ্যাতেই সৃষ্টি বলতে শুধু মানুষটা নয়, তার ভেতরের জগৎটাও। গোপন কথা যেখানে লুকিয়ে রাখা হয়, সেই জায়গাটাই তাঁর বানানো।"
          },
          {
            "en": "That is why the argument can be so short. A thing that was made has no corner its maker did not make. Al-Qurtubi states the principle in one line: the Creator must be knowing of what He has created and of what He creates. As-Sa'di attaches two verbs to the creating, atqanahu and ahsanahu, He perfected it and made it good, and the Muyassar says the same of people: He created them, perfected their making and made it beautiful. On this argument knowledge is not something added to creation afterwards; creating already assumes it.",
            "bn": "এ কারণেই যুক্তিটা এত ছোট হতে পারে। যা বানানো হয়েছে, তার এমন কোনো কোণ নেই যা নির্মাতা বানাননি। কুরতুবী মূলনীতিটা এক লাইনে বলেন: স্রষ্টা যা সৃষ্টি করেছেন এবং যা সৃষ্টি করেন, সে সম্পর্কে তাঁর জ্ঞান থাকতেই হবে। সা'দী সৃষ্টির সাথে আরও দুটি ক্রিয়া জুড়ে দেন, আতকানাহু ও আহসানাহু: তিনি তা নিখুঁত করেছেন, সুন্দর করেছেন। মুয়াসসারও মানুষের ব্যাপারে একই কথা বলে: তিনি তাদের সৃষ্টি করেছেন, তাদের গড়নকে নিখুঁত ও সুন্দর করেছেন। এই যুক্তিতে জ্ঞান এমন কিছু নয় যা সৃষ্টির পরে এসে যোগ হয়। সৃষ্টি করার মধ্যেই জ্ঞান ধরে নেওয়া আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Voice From the Thicket",
          "bn": "ঝোপের ধার থেকে এক আওয়াজ"
        },
        "p": [
          {
            "en": "Al-Qurtubi follows with a report from Ibn al-Musayyib. A man was standing at night among many trees when the wind blew hard, and it occurred to him: do you suppose Allah knows what falls of these leaves? A great voice called from the side of the thicket: ala ya'lamu man khalaqa wa huwa-l-Latifu-l-Khabir. Al-Qurtubi gives it as Ibn al-Musayyib's report, with no chain and no grading in the text fetched, and it is passed on here in that form: a story told around the verse, not a hadith and not an occasion of its revelation.",
            "bn": "এরপর কুরতুবী ইবনুল মুসাইয়িবের একটি বর্ণনা আনেন। এক লোক রাতে ঘন গাছপালার মাঝে দাঁড়িয়ে ছিল। জোরে বাতাস বইছিল। তার মনে এল: আল্লাহ কি জানেন, এই পাতাগুলোর কোনটা কোনটা ঝরে পড়ছে? তখন ঝোপের এক পাশ থেকে বিরাট এক আওয়াজ ডেকে উঠল: আলা ইয়া'লামু মান খালাকা ওয়া হুওয়াল লাতীফুল খাবীর। কুরতুবী একে ইবনুল মুসাইয়িবের বর্ণনা হিসেবেই দিয়েছেন। যে লেখা দেখা হয়েছে তাতে কোনো সনদ বা মান নির্ণয় নেই। তাই এখানেও সেভাবেই রইল: আয়াত ঘিরে বলা এক ঘটনা, হাদীস নয়, আয়াত নাযিলের উপলক্ষও নয়।"
          },
          {
            "en": "The leaves come back in the next passage he quotes, from al-Ustadh Abu Ishaq al-Isfara'ini, on the name al-Muhsi, the Keeper of Count, whose particular sense is that multitude does not distract Him from knowing. The examples given are the play of light, the rising of the wind and the falling of leaves: at such a moment, al-Isfara'ini says, He knows the parts of the motions in every leaf. And he closes the passage, as al-Qurtubi quotes him, with this very verse: how would He not know, when it is He who creates?",
            "bn": "পরের যে অংশ কুরতুবী উদ্ধৃত করেন, সেখানে পাতাগুলো আবার ফিরে আসে। অংশটি উস্তায আবু ইসহাক ইসফারায়িনীর, আল-মুহসী নাম নিয়ে। এ নামের মানে যিনি গুনে রাখেন, আর এর বিশেষ দিক হলো সংখ্যার আধিক্য তাঁকে জানা থেকে অন্যমনস্ক করে না। উদাহরণগুলো এমন: আলোর ঝলক, বাতাসের তেজ বেড়ে যাওয়া, পাতা ঝরে পড়া। ইসফারায়িনী বলেন, সেই মুহূর্তে তিনি প্রতিটি পাতার নড়াচড়ার প্রতিটি অংশ জানেন। কুরতুবীর উদ্ধৃতি অনুযায়ী তিনি কথাটা শেষ করেন এই আয়াত দিয়েই: যিনি সৃষ্টি করেন, তিনি জানবেন না কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Latif, Read Two Ways",
          "bn": "আল-লাতীফের দুই অর্থ"
        },
        "p": [
          {
            "en": "The verse closes on two names, and for the first, al-Latif, the commentators fetched here give two senses. One concerns knowledge. Al-Baghawi explains it as the One whose knowledge in the hearts is latif, subtle. As-Sa'di says al-Latif is the One whose knowledge and awareness are so fine that they reach the secrets and the inner thoughts, the hidden and concealed things, and he describes Him as the One who ya'lamu al-sirra wa akhfa, knows the secret and what is more hidden still. Those are the words of 20:7, which Tadabbur treats at length together with 20:8.",
            "bn": "আয়াত শেষ হয় দুটি নামে। প্রথম নাম আল-লাতীফ, আর এখানে দেখা তাফসীরগুলো এর দুটি অর্থ দেয়। একটি অর্থ জ্ঞানের সাথে জড়িত। বাগাভী বলেন, অন্তরের ব্যাপারে তাঁর জ্ঞান লাতীফ, অর্থাৎ সূক্ষ্ম। সা'দী বলেন, আল-লাতীফ তিনি, যাঁর জ্ঞান ও খবর এত সূক্ষ্ম যে তা পৌঁছে যায় গোপন কথা, মনের ভাবনা আর লুকানো ও আড়ালের জিনিস পর্যন্ত। তিনি আল্লাহর পরিচয় দেন এভাবে: ইয়া'লামুস সিররা ওয়া আখফা, তিনি গোপন কথা জানেন, আর যা তার চেয়েও গোপন তাও। কথাটি ২০:৭ আয়াতের। তাদাব্বুরে ২০:৭ ও ২০:৮ নিয়ে বিস্তারিত লেখা আছে।"
          },
          {
            "en": "The other sense concerns care. As-Sa'di gives it next: among the meanings of al-Latif is that He is gentle with His servant and His wali. He drives kindness and good to him from where he does not perceive, guards him from evil from where he does not expect, and raises him to the highest ranks by means the servant never had in mind, so much so that He lets him taste hardships in order to bring him through them to great and beloved things and to noble stations.",
            "bn": "অন্য অর্থটি যত্নের। সা'দী সেটি দেন এর পরেই। আল-লাতীফের অর্থের মধ্যে আছে, তিনি তাঁর বান্দা ও ওলির প্রতি কোমল। বান্দা টেরও পায় না, এমন পথে তিনি তার কাছে কল্যাণ আর সদাচরণ পৌঁছে দেন। সে কল্পনাও করে না, এমন পথে তাকে অনিষ্ট থেকে রক্ষা করেন। আর এমন সব উপায়ে তাকে সবচেয়ে উঁচু মর্যাদায় তুলে নেন, যা বান্দার মাথাতেই আসেনি। এমনকি কখনো তাকে কষ্টের স্বাদও নিতে দেন, যাতে সেই পথ ধরে সে পৌঁছায় মহৎ প্রিয় জিনিস আর সম্মানের আসনে।"
          },
          {
            "en": "At-Tabari and the Muyassar read the name in this second, relational sense, each with a short phrase: latif bi-'ibadihi, subtle and gentle with His servants. The same phrase opens 42:19, Allahu latifun bi-'ibadihi, whose article in Tadabbur explores the name more fully. As-Sa'di sets both senses side by side under this one verse, so that the knowledge that reaches what is hidden and the gentleness that reaches the servant unnoticed belong to the same name, spoken directly after a verse about hidden speech.",
            "bn": "তাবারী ও মুয়াসসার নামটিকে এই দ্বিতীয়, সম্পর্কের অর্থে নেন, দুজনেই ছোট্ট একটি কথায়: লাতীফুন বি'ইবাদিহী, তিনি তাঁর বান্দাদের প্রতি সূক্ষ্ম ও কোমল। এই কথাটি দিয়েই ৪২:১৯ আয়াত শুরু হয়, আল্লাহু লাতীফুন বি'ইবাদিহী। তাদাব্বুরে সেই আয়াতের লেখায় নামটি নিয়ে আরও বিস্তারিত আলোচনা আছে। সা'দী এই এক আয়াতের নিচেই দুই অর্থ পাশাপাশি রাখেন। ফলে যে জ্ঞান লুকানো জিনিসে পৌঁছায় আর যে কোমলতা বান্দার অজান্তে তার কাছে পৌঁছায়, দুটোই একই নামের ভেতরে। আর নামটি এসেছে গোপন কথা নিয়ে বলা আয়াতের ঠিক পরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Khabir Among the Names",
          "bn": "নামগুলোর মাঝে আল-খাবীর"
        },
        "p": [
          {
            "en": "The second name, al-Khabir, the Aware, is glossed by naming what it knows. Al-Baghawi says He is khabir of what is in the hearts, of good and evil and of waswasa, the whisperings. At-Tabari and the Muyassar say He is khabir of His servants and of their deeds. Ibn Kathir in the Arabic, as noted above, treats the closing pair as his reason for preferring the subject reading: a verse that ends on these two names is describing a Knower.",
            "bn": "দ্বিতীয় নাম আল-খাবীর, যিনি সব খবর রাখেন। তাফসীরকারেরা এর ব্যাখ্যা দেন তিনি কী কী জানেন তা বলে। বাগাভী বলেন, অন্তরে যা আছে, ভালো-মন্দ আর ওয়াসওয়াসা, সবকিছুর তিনি খবর রাখেন। তাবারী ও মুয়াসসার বলেন, তিনি তাঁর বান্দাদের আর তাদের আমলের খবর রাখেন। আগেই বলা হয়েছে, ইবন কাসীর তাঁর আরবি তাফসীরে শেষের এই নামজোড়াকেই কর্তার পাঠ বেছে নেওয়ার কারণ বানান। যে আয়াত এই দুই নামে শেষ হয়, তা জ্ঞানী সত্তার কথাই বলছে।"
          },
          {
            "en": "Al-Qurtubi also gives al-Isfara'ini's list of the names that belong to knowledge among the attributes of the essence, each with its own particular scope. Al-'Alim means knowledge encompassing everything knowable. Al-Khabir is particular in that He knows what will be before it is. Al-Hakim is particular in knowing the fine points of qualities. Ash-Shahid knows the absent and the present, so that nothing is absent from Him. Al-Hafiz does not forget, and al-Muhsi, as above, is not distracted by multitude.",
            "bn": "কুরতুবী ইসফারায়িনীর আরেকটি তালিকাও দেন। আল্লাহর সত্তাগত গুণবাচক নামের মধ্যে যেগুলো জ্ঞানের সাথে জড়িত, সেগুলোর প্রত্যেকটির আলাদা বিশেষত্ব আছে। আল-আলীম মানে এমন জ্ঞান, যা জানার মতো সবকিছুকে ঘিরে রাখে। আল-খাবীরের বিশেষত্ব, কিছু ঘটার আগেই তিনি জানেন তা ঘটবে। আল-হাকীমের বিশেষত্ব, গুণের সূক্ষ্ম খুঁটিনাটি জানা। আশ-শাহীদ অনুপস্থিত আর উপস্থিত দুটোই জানেন, কিছুই তাঁর থেকে আড়ালে থাকে না। আল-হাফীয ভোলেন না। আর আল-মুহসী, আগেই যেমন বলা হলো, সংখ্যার আধিক্যে অন্যমনস্ক হন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to Knowledge and Power",
          "bn": "আবার জ্ঞান ও কুদরতের কথায়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an maps the passage. After proofs of Allah's knowledge and power drawn from the kinds of creation, it says, the surah takes up the punishment of those who disbelieve and the reward of the believers and the obedient, a subject running through seven verses from 67:6; thereafter the subject of divine knowledge and power is revisited. 67:14 stands at that return. The Blaze and its keepers, treated in Tadabbur's article on 67:8, lie behind it.",
            "bn": "মাআরিফুল কুরআন অংশটির একটা নকশা দেয়। নানা রকম সৃষ্টি থেকে আল্লাহর জ্ঞান ও কুদরতের প্রমাণ দেখানোর পর, তার ভাষায়, সূরাটি কাফেরদের শাস্তি আর মুমিন ও অনুগতদের পুরস্কারের কথায় যায়। এই বিষয় চলে ৬৭:৬ থেকে সাতটি আয়াত জুড়ে। এরপর আবার আল্লাহর জ্ঞান ও কুদরতের প্রসঙ্গ ফিরে আসে। ৬৭:১৪ দাঁড়িয়ে আছে সেই ফিরে আসার জায়গায়। পেছনে রয়ে গেছে জাহান্নাম আর তার রক্ষীদের কথা, যা নিয়ে তাদাব্বুরে ৬৭:৮ আয়াতের লেখা আছে।"
          },
          {
            "en": "The verse just before the pair matters too. 67:12 promises forgiveness and a great reward to those who fear their Lord bil-ghayb, unseen. The abridged English Ibn Kathir explains this as a person who fears Allah in matters between himself and Allah when no other people are present, leaving disobedience and doing acts of obedience where no one sees him except Allah. 67:13 and 67:14 then give that fear its ground: He who is feared unseen knows what is unseen in the breasts.",
            "bn": "এই দুই আয়াতের ঠিক আগের আয়াতটিও গুরুত্বপূর্ণ। ৬৭:১২ আয়াত ক্ষমা ও মহা পুরস্কারের ওয়াদা দেয় তাদের, যারা না দেখেই তাদের রবকে ভয় করে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর ব্যাখ্যা দেয় এভাবে: যে মানুষ আশপাশে কেউ না থাকলেও তার আর আল্লাহর মাঝের ব্যাপারে আল্লাহকে ভয় করে। আল্লাহ ছাড়া কেউ যেখানে দেখছে না, সেখানেও সে নাফরমানি ছাড়ে আর আনুগত্যের কাজ করে। ৬৭:১৩ ও ৬৭:১৪ এরপর সেই ভয়ের ভিত্তি দেখিয়ে দেয়: না দেখে যাঁকে ভয় করা হয়, বুকের ভেতরের অদেখা কথাও তিনি জানেন।"
          },
          {
            "en": "After the question, 67:15 turns from His knowing to what He made: the earth made tame for you, so walk in its regions, a verse Tadabbur treats on its own. None of the commentaries fetched for 67:14 attaches a hadith to it; the abridged English Ibn Kathir places its narrations at 67:12 and 67:15, not here. Nor do they record an occasion of revelation for this verse. What they give is the argument, its two readings and its two names.",
            "bn": "প্রশ্নের পর ৬৭:১৫ আয়াত তাঁর জ্ঞান থেকে ফিরে যায় তাঁর বানানো জিনিসের দিকে: তিনি যমীনকে তোমাদের অধীন করে দিয়েছেন, কাজেই তার বুকের উপর দিয়ে চলাফেরা করো। তাদাব্বুরে সেই আয়াত নিয়ে আলাদা লেখা আছে। ৬৭:১৪ আয়াতের জন্য দেখা কোনো তাফসীর এর সাথে কোনো হাদীস যুক্ত করেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ তার হাদীসগুলো রেখেছে ৬৭:১২ ও ৬৭:১৫ আয়াতে, এখানে নয়। এ আয়াতের কোনো শানে নুযূলও তারা উল্লেখ করেনি। তারা দেয় যুক্তিটি, তার দুই পাঠ আর দুই নাম।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Before the Knower",
          "bn": "যিনি জানেন, তাঁর সামনে জীবন"
        },
        "p": [
          {
            "en": "Before it asks for any deed, the verse asks the hearer to stop living as though there were an unwatched room. The unseen fear of 67:12 is not a mood to be summoned; it follows from taking 67:14 seriously. If the One who made the heart knows what is in it, the gap between the self shown to others and the self kept inside has no audience on its far side. A plain test follows: what would change if the private hour were treated as public, since before Him it already is?",
            "bn": "কোনো আমলের কথা বলার আগেই আয়াতটি শ্রোতাকে বলে, এমনভাবে বাঁচা বন্ধ করুন যেন কোথাও এমন একটা ঘর আছে যেখানে কেউ দেখছে না। ৬৭:১২ আয়াতের না-দেখা ভয় জোর করে মনে আনার মতো কোনো অনুভূতি নয়। ৬৭:১৪ আয়াতকে গুরুত্ব দিলে সেই ভয় আপনা থেকেই আসে। যিনি অন্তর বানিয়েছেন তিনি যদি তার ভেতরের কথা জানেন, তবে লোকের সামনের আপনি আর ভেতরের আপনি, এই দুইয়ের ফারাকটা দেখার মতো আড়াল আর কেউ থাকে না। এখান থেকে একটা সহজ পরীক্ষা বেরিয়ে আসে: একান্ত সময়টাকে প্রকাশ্য সময় ধরে চললে কী কী বদলাত? তাঁর সামনে তো সেটা আগে থেকেই প্রকাশ্য।"
          },
          {
            "en": "The verse also lightens something. As-Sa'di's second sense of al-Latif describes good brought to a servant from where he does not perceive, and harm turned away from where he does not expect, sometimes by way of hardship. A person who cannot find words for what troubles him has not gone unheard; at-Tabari's reading of 67:13 has already said that the unspoken thought is known. So the verse holds both: fully known, and known by One who is al-Khabir and al-Latif, aware and gentle.",
            "bn": "আয়াতটি একটা বোঝাও হালকা করে দেয়। সা'দীর বলা আল-লাতীফের দ্বিতীয় অর্থে আছে, বান্দার অজান্তে তার কাছে কল্যাণ পৌঁছানো আর তার ধারণার বাইরের পথে অনিষ্ট সরিয়ে দেওয়া, কখনো কখনো কষ্টের ভেতর দিয়েও। যে মানুষ তার কষ্টের কথা গুছিয়ে বলতে পারে না, তার কথা না-শোনা পড়ে থাকেনি। ৬৭:১৩ আয়াতের ব্যাখ্যায় তাবারী আগেই বলেছেন, মুখে না আনা ভাবনাও তিনি জানেন। তাই আয়াতটি দুটো কথাই একসাথে ধরে রাখে: আপনাকে পুরোপুরি জানা হচ্ছে, আর জানছেন এমন একজন যিনি আল-খাবীর ও আল-লাতীফ, সব খবর রাখেন এবং কোমল।"
          }
        ]
      }
    ]
  },
  "67:15": {
    "sections": [
      {
        "h": {
          "en": "A Gift Set Beside a Warning",
          "bn": "পাশে সতর্কবাণী রেখে দেওয়া দান"
        },
        "p": [
          {
            "en": "Huwa alladhi ja'ala lakumu al-arda dhalulan, fa-mshu fi manakibiha wa kulu min rizqihi, wa ilayhi an-nushur: it is He who made the earth tame for you, so walk among its slopes and eat of His provision, and to Him is the resurrection. Verse 67:14 has just asked whether He who created does not know. Ibn Kathir opens this verse with the words: then He mentioned His favour to His creation in subjecting the earth to them and making it yield to them.",
            "bn": "হুওয়াল্লাযী জাআলা লাকুমুল আরদা যালূলান, ফামশূ ফী মানাকিবিহা ওয়া কুলূ মির রিযকিহী, ওয়া ইলাইহিন নুশূর: তিনিই তোমাদের জন্য যমীনকে বশীভূত করে দিয়েছেন, তাই তার বুকে চলাফেরা করো, তাঁর দেওয়া রিযক থেকে খাও, আর তাঁরই কাছে পুনরুত্থান। ঠিক আগে ৬৭:১৪ প্রশ্ন রেখেছে, যিনি সৃষ্টি করেছেন তিনিই কি জানবেন না? ইবন কাসীর এ আয়াতের আলোচনা শুরু করেন এই কথায়: এরপর আল্লাহ সৃষ্টির উপর তাঁর অনুগ্রহের কথা বললেন, যমীনকে তাদের অধীন করে দিয়ে আর তাদের জন্য বশ মানিয়ে দিয়ে।"
          },
          {
            "en": "The gift does not stand alone. The verses after it ask: do you feel secure that He who is above would not cause the earth to swallow you, so that suddenly it sways? Or send against you a storm of stones? And those before them denied, and how terrible was My reproach. Ma'arif al-Qur'an reads the sequence this way: having allowed man the earth's benefits, the verse reminds him of his return, and the next verse warns that punishment can overtake him even while he lives on the earth.",
            "bn": "দানটা একা আসেনি। এর পরের আয়াতগুলো জিজ্ঞেস করে: তোমরা কি নিশ্চিন্ত হয়ে গেছ যে, যিনি আকাশে আছেন তিনি যমীনকে দিয়ে তোমাদের গ্রাস করাবেন না, আর হঠাৎ তা থরথর করে কাঁপতে থাকবে না? কিংবা তোমাদের উপর পাথর-বর্ষী ঝড় পাঠাবেন না? তাদের আগের লোকেরাও অস্বীকার করেছিল, তখন কেমন ছিল আমার শাস্তি! মাআরিফুল কুরআন ধারাটা এভাবে পড়ে। যমীন থেকে উপকার নেওয়ার অনুমতি দিয়েই আয়াতটি মানুষকে তার ফিরে যাওয়ার কথা মনে করিয়ে দেয়। আর পরের আয়াত সতর্ক করে, যমীনের উপর বেঁচে থাকা অবস্থাতেই আযাব তাকে ধরে ফেলতে পারে।"
          },
          {
            "en": "This needs saying plainly. Verse 67:18 describes what the text describes, earlier peoples who denied and met His reproach, and it licenses nothing against any living person or community. It names no nation for a reader to point at. The question do you feel secure is addressed to whoever hears it, and the tamed ground of 67:15 lies under the feet of the reader of these lines as much as under anyone else's.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৬৭:১৮ আয়াত শুধু তা-ই বর্ণনা করে যা তার ভাষায় আছে: আগের কিছু জাতি অস্বীকার করেছিল আর আল্লাহর শাস্তির মুখোমুখি হয়েছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আঙুল তুলে দেখানোর মতো কোনো জাতির নামও এতে নেই। তোমরা কি নিশ্চিন্ত, এই প্রশ্ন যে শোনে তাকেই করা। ৬৭:১৫ আয়াতের বশ মানানো যমীন অন্য সবার মতো এ লেখার পাঠকেরও পায়ের নিচে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhalul: A Broken-In Mount",
          "bn": "যালূল: পোষ মানা বাহন"
        },
        "p": [
          {
            "en": "Dhalul is the key word. Al-Qurtubi defines it: the dhalul is the compliant one that yields to you, and its verbal noun means softness and compliance. In his gloss, Allah did not make the earth such that walking on it is blocked by roughness and harshness. Al-Baghawi says nearly the same: easy, with walking not hindered by rough ground. At-Tabari glosses it as easy, He made it easy for you, and the Muyassar as easy and smoothed, a place where you settle. Ma'arif al-Qur'an supplies the animal behind the word: said of a mount, dhalul means one that does not turn unruly under its rider.",
            "bn": "মূল শব্দটি যালূল। কুরতুবী এর সংজ্ঞা দেন: যালূল সেই অনুগত, যে আপনার কাছে বশ মানে। এর ক্রিয়াবিশেষ্যের অর্থ নরম হওয়া ও কথা শোনা। তাঁর ব্যাখ্যায়, আল্লাহ যমীনকে এমন করেননি যে রুক্ষতা আর কাঠিন্যের কারণে তার উপর হাঁটা যায় না। বাগাভীর কথাও প্রায় একই: সহজ, এবড়োখেবড়ো মাটি হাঁটায় বাধা দেয় না। তাবারী লেখেন, সহজ, তিনি তোমাদের জন্য তাকে সহজ করে দিয়েছেন। মুয়াসসারের ভাষায়, সহজ ও সমতল, যার উপর তোমরা স্থির হয়ে থাকো। শব্দের পেছনের পশুটিকে সামনে আনে মাআরিফুল কুরআন। বাহনের বেলায় যালূল বলা হয় তাকে, যে আরোহীর নিচে অবাধ্য হয় না।"
          },
          {
            "en": "Al-Qurtubi adds two readings, each marked it is said. In the first, He fixed the earth with mountains so that it would not slide away with its people, for had it kept tilting and rocking it would not have been compliant to us. In the second, the word points to what the earth allows: sowing and planting, splitting open springs and rivers, and digging wells. Ibn Kathir describes the same yielding: He made it settled and still, neither stretching nor shaking, by the mountains He placed in it; and He made springs flow in it, laid paths through it, and readied in it benefits and places for crops and fruit.",
            "bn": "কুরতুবী আরও দুটি ব্যাখ্যা যোগ করেন, দুটিই 'বলা হয়' দিয়ে। প্রথমটি হলো, আল্লাহ পাহাড় দিয়ে যমীনকে স্থির করে দিয়েছেন, যাতে অধিবাসীদের নিয়ে তা সরে না যায়। যমীন যদি সারাক্ষণ হেলেদুলে টলতে থাকত, তাহলে আমাদের বশে থাকত না। দ্বিতীয়টি হলো, শব্দটি ইঙ্গিত করে যমীন যা করতে দেয় তার দিকে: চাষ ও গাছ লাগানো, ঝরনা আর নদী বইয়ে দেওয়া, কূপ খোঁড়া। ইবন কাসীরও এই বশ মানার বর্ণনা দেন। আল্লাহ যমীনকে স্থির ও শান্ত করেছেন, তা প্রসারিত হয় না, কাঁপেও না। এই স্থিরতা এসেছে তাতে বসানো পাহাড় দিয়ে। আর তিনি তাতে ঝরনা প্রবাহিত করেছেন, পথ তৈরি করেছেন, নানা উপকার আর ফসল ও ফলের জায়গা প্রস্তুত করে রেখেছেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws out the balance. The earth is not liquid like water, which would flow away, nor mud and mire; nor is it hard like rock or iron, which no plough could break and no well or foundation could enter. As-Sa'di lists what the yielding makes possible: planting, building and tilling, and roads that reach distant regions and far-off lands. Read with these commentators, dhalul is not a word about the earth's shape. It describes ground fitted to the people who walk on it.",
            "bn": "মাআরিফুল কুরআন ভারসাম্যটা খুলে দেখায়। যমীন পানির মতো তরল নয় যে গড়িয়ে চলে যাবে, কাদা বা পাঁকও নয়। আবার পাথর বা লোহার মতো শক্তও নয়, যাতে লাঙল চলে না, কূপ খোঁড়া যায় না, দালানের ভিত বসানো যায় না। সা'দী গুনে দেখান, এই বশ মানা কী কী সম্ভব করে: গাছ লাগানো, ঘর তোলা, জমি চাষ, আর এমন পথ যা দূর দূরান্তের অঞ্চল ও দেশে পৌঁছে দেয়। এই তাফসীরকারদের সঙ্গে পড়লে যালূল যমীনের আকৃতির কথা নয়। এ এমন মাটির বর্ণনা, যা তার উপর চলা মানুষের মাপে গড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Manakib: Where the Shoulders Are",
          "bn": "মানাকিব: কাঁধের জায়গা"
        },
        "p": [
          {
            "en": "Fa-mshu fi manakibiha: so walk in its manakib. Ma'arif al-Qur'an explains that manakib is the plural of mankib, the shoulder, which in an animal is the top of the foreleg. A rider normally sits on the back or the neck, not there, so an animal that offers even its shoulders to riders is very docile. Hence, it says, the verse means: He made the earth submissive for you, so walk on its shoulders. On this reading dhalul and manakib belong to a single picture.",
            "bn": "ফামশূ ফী মানাকিবিহা: তাই তার মানাকিবে চলাফেরা করো। মাআরিফুল কুরআন বুঝিয়ে দেয়, মানাকিব শব্দটি মানকিবের বহুবচন, যার অর্থ কাঁধ। পশুর বেলায় তা সামনের পায়ের উপরের অংশ। আরোহী সাধারণত বসে পিঠে বা ঘাড়ে, কাঁধে নয়। তাই যে পশু কাঁধটাও আরোহীকে পেতে দেয়, সে খুবই বাধ্য। এ কারণেই, মাআরিফুলের ভাষায়, আয়াতের অর্থ দাঁড়ায়: তিনি যমীনকে তোমাদের বশ করে দিয়েছেন, অতএব তার কাঁধে চড়ে চলো। এই পাঠে যালূল আর মানাকিব একই ছবির দুই অংশ।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi trace the word to a wider root. Al-Qurtubi writes that the base sense of mankib is side, as in the two mankibs of a man, which are his two sides; from it come an-nakba', a wind that blows aslant, and the verb tanakkaba, to turn aside from someone. Al-Baghawi gives the same in the name of al-Farra': in its sides, the root of the word being side. At-Tabari, as the next section shows, leans on this same link between shoulders and sides when he weighs the early glosses.",
            "bn": "কুরতুবী ও বাগাভী শব্দটিকে আরও বড় এক ধাতুর সঙ্গে যুক্ত করেন। কুরতুবী লেখেন, মানকিবের মূল অর্থ পাশ। যেমন মানুষের দুই মানকিব মানে তার দুই পাশ। এখান থেকেই এসেছে আন-নাকবা, অর্থাৎ যে বাতাস তেরছা হয়ে বয়, আর তানাক্কাবা ক্রিয়া, অর্থাৎ কারও থেকে পাশ কাটিয়ে সরে যাওয়া। বাগাভী একই ব্যাখ্যা দেন ফাররার নামে: তার পাশগুলোতে, কারণ শব্দের মূল অর্থ পাশ। পরের অংশে দেখা যাবে, প্রথম যুগের ব্যাখ্যাগুলো যাচাই করতে গিয়ে তাবারীও কাঁধ আর পাশের এই সম্পর্কের উপরই ভর দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mountains, Roads or Corners",
          "bn": "পাহাড়, পথ, না প্রান্ত"
        },
        "p": [
          {
            "en": "At-Tabari states it outright: the people of knowledge differed over the meaning of manakibiha. Some said its mountains. He gives this from Ibn 'Abbas by one chain, and from Qatada; Ibn Kathir, al-Qurtubi and al-Baghawi also name Ibn 'Abbas and Qatada for mountains, and al-Baghawi adds ad-Dahhak for its hillocks. Others said its edges and regions, and at-Tabari gives that too from Ibn 'Abbas, by another chain, so Ibn 'Abbas is reported on both sides. Mujahid said its roads and mountain passes, and al-Qurtubi notes that as-Suddi and al-Hasan said the same.",
            "bn": "তাবারী সরাসরি বলেন: মানাকিবিহার অর্থ নিয়ে আলেমদের মধ্যে মতভেদ হয়েছে। কেউ বলেছেন, এর পাহাড়গুলো। এ মত তিনি আনেন ইবন আব্বাস (রাঃ) থেকে একটি সূত্রে, আর কাতাদা থেকে। ইবন কাসীর, কুরতুবী ও বাগাভীও পাহাড়ের মতের সঙ্গে ইবন আব্বাস (রাঃ) ও কাতাদার নাম নেন। বাগাভী এর সঙ্গে যোগ করেন দাহহাকের মত: এর টিলাগুলো। অন্যরা বলেছেন, এর প্রান্ত ও অঞ্চলগুলো। তাবারী এ মতও ইবন আব্বাস (রাঃ) থেকে আনেন, ভিন্ন এক সূত্রে। ফলে দুই মতেই ইবন আব্বাসের নাম পাওয়া যায়। মুজাহিদ বলেছেন, এর পথঘাট ও গিরিপথ। কুরতুবী জানান, সুদ্দী ও হাসানও একই কথা বলেছেন।"
          },
          {
            "en": "The names spread further. Al-Baghawi reports al-Hasan as saying its ways, al-Kalbi its edges and Muqatil its regions, while al-Qurtubi gives al-Kalbi as saying its sides. Ibn Kathir gathers Ibn 'Abbas, Mujahid, Qatada and as-Suddi under one line: its edges, its passes and its regions. At-Tabari then gives his own preference: walk in its regions and sides, because the regions of the earth correspond to the shoulders of a person, which are among his extremities. The Muyassar's paraphrase uses the same regions and sides. Al-Qurtubi, al-Baghawi and Ibn Kathir record the readings without choosing, and this article leaves them side by side.",
            "bn": "নামের তালিকা আরও লম্বা। বাগাভীর বর্ণনায় হাসান বলেছেন, এর রাস্তাগুলো; কালবী বলেছেন, এর প্রান্তগুলো; আর মুকাতিল বলেছেন, এর অঞ্চলগুলো। অন্যদিকে কুরতুবীর বর্ণনায় কালবীর মত হলো, এর পাশগুলো। ইবন কাসীর ইবন আব্বাস (রাঃ), মুজাহিদ, কাতাদা ও সুদ্দীকে এক বাক্যে একসঙ্গে আনেন: এর প্রান্ত, গিরিপথ ও অঞ্চল। এরপর তাবারী নিজের পছন্দ জানান: যমীনের অঞ্চল ও পাশগুলোতে চলো। কারণ যমীনের অঞ্চলগুলো মানুষের কাঁধের মতো, আর কাঁধ মানুষের দেহের প্রান্তেরই অংশ। মুয়াসসারের ব্যাখ্যাতেও একই কথা: এর অঞ্চল ও পাশগুলো। কুরতুবী, বাগাভী ও ইবন কাসীর কোনোটিকে বেছে না নিয়ে সব মত লিখে রাখেন। এ লেখাও সেগুলো পাশাপাশি রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Freed for Knowing a Word",
          "bn": "একটি শব্দ জানার দামে মুক্তি"
        },
        "p": [
          {
            "en": "The word once decided a woman's freedom. At-Tabari, Ibn Kathir and al-Qurtubi all relate the episode through Qatada from Bashir ibn Ka'b. He recited fa-mshu fi manakibiha and said to a slave woman of his household: if you can tell me what its manakib are, you are free. In most of the versions she answered: its mountains. In one of at-Tabari's chains she answered: its regions. Al-Qurtubi says simply that she became free. The reports agree on the question, the word of this verse, and differ on her answer.",
            "bn": "এই শব্দটি একবার এক নারীর মুক্তি ঠিক করে দিয়েছিল। তাবারী, ইবন কাসীর ও কুরতুবী তিনজনই ঘটনাটি বর্ণনা করেন কাতাদার সূত্রে, বাশীর ইবন কা'ব থেকে। তিনি ফামশূ ফী মানাকিবিহা তিলাওয়াত করে নিজের ঘরের এক দাসীকে বললেন: এর মানাকিব কী, যদি বলতে পারো, তুমি আযাদ। বেশির ভাগ বর্ণনায় দাসী উত্তর দিল: এর পাহাড়গুলো। তাবারীর একটি সূত্রে তার উত্তর: এর অঞ্চলগুলো। কুরতুবী শুধু জানান, সে আযাদ হয়ে গেল। প্রশ্ন নিয়ে বর্ণনাগুলো একমত, প্রশ্নটা এ আয়াতেরই শব্দ নিয়ে। মতভেদ দাসীর উত্তরে।"
          },
          {
            "en": "What followed differs between the books. In at-Tabari's and al-Qurtubi's accounts, Bashir then wished to marry her. At-Tabari adds that some he asked told him to go ahead and some forbade it, and that he went to Abu ad-Darda' (RA), who said: good lies in tranquillity and evil in doubt, so leave what gives you doubt for what does not. In the version Ibn Kathir cites from Ibn Abi Hatim, Bashir asked Abu ad-Darda' (RA), and the answer was: they are the mountains. Its place in three commentaries shows a single word of this verse being argued over and weighed.",
            "bn": "এরপর কী হলো, সে বিষয়ে বইগুলোর বর্ণনা আলাদা। তাবারী ও কুরতুবীর বর্ণনায়, বাশীর এরপর তাকে বিয়ে করতে চাইলেন। তাবারী যোগ করেন, যাঁদের জিজ্ঞেস করলেন তাঁদের কেউ এগোতে বললেন, কেউ নিষেধ করলেন। শেষে তিনি গেলেন আবুদ দারদা (রাঃ)-এর কাছে। তিনি বললেন, কল্যাণ থাকে প্রশান্তিতে আর অকল্যাণ সংশয়ে, তাই যা সন্দেহে ফেলে তা ছেড়ে যা সন্দেহে ফেলে না তা ধরো। ইবন কাসীর ইবন আবী হাতিম থেকে যে বর্ণনা আনেন, সেখানে বাশীর আবুদ দারদা (রাঃ)-কে জিজ্ঞেস করলে উত্তর আসে: সেগুলো পাহাড়। তিনটি তাফসীরে ঘটনাটির জায়গা পাওয়াই দেখায়, এ আয়াতের একটি শব্দ নিয়ে কেমন তর্ক আর যাচাই হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Walk and Eat, by Permission",
          "bn": "চলা আর খাওয়ার অনুমতি"
        },
        "p": [
          {
            "en": "Both verbs are commands, walk and eat, and al-Qurtubi names their kind: it is a command of permission, amr ibaha, and in it is a display of favour. He records a second view as well, that it is a statement in the form of a command, meaning so that you may walk in its edges, regions, hillocks and mountains. On neither reading does the verse make travel an obligation. It opens a door, and the favour lies in the door being opened.",
            "bn": "দুটি ক্রিয়াই আদেশসূচক, চলো আর খাও। কুরতুবী এদের ধরন চিনিয়ে দেন: এটি অনুমতির আদেশ, আমরে ইবাহা, আর এর মধ্যে আছে অনুগ্রহের প্রকাশ। তিনি দ্বিতীয় একটি মতও লেখেন: এটি আদেশের রূপে আসা সংবাদ, অর্থাৎ যাতে তোমরা যমীনের প্রান্ত, অঞ্চল, টিলা ও পাহাড়ে চলাফেরা করতে পারো। কোনো পাঠেই আয়াতটি সফরকে ফরয বানায় না। আয়াতটি দরজা খুলে দেয়, আর দরজা খুলে দেওয়াটাই অনুগ্রহ।"
          },
          {
            "en": "The tafsirs say what the walking is for. Ibn Kathir: travel wherever you wish through its regions, and go to and fro in its lands and corners in the many kinds of earning and trade. As-Sa'di: walk to seek provision and earnings. The Muyassar finds in the verse a hint toward seeking provision and livelihood. Ma'arif al-Qur'an, more cautiously, says that eat coming after the direction to travel probably indicates that trading journeys are doors to the livelihood that comes from Allah.",
            "bn": "হাঁটাচলা কীসের জন্য, তাফসীরগুলো তা বলে দেয়। ইবন কাসীর লেখেন: যেখানে খুশি এর অঞ্চলগুলোতে সফর করো, নানা রকম উপার্জন ও ব্যবসার জন্য এর দেশ আর কোণে কোণে যাওয়া-আসা করো। সা'দী বলেন: রিযক ও উপার্জনের খোঁজে চলো। মুয়াসসার আয়াতে রিযক ও জীবিকা খোঁজার ইঙ্গিত দেখে। মাআরিফুল কুরআন একটু সাবধানে কথা বলে। সফরের নির্দেশের পরেই খাওয়ার কথা এসেছে, এতে সম্ভবত বোঝায়, ব্যবসার সফরগুলো আল্লাহর কাছ থেকে আসা জীবিকার দরজা।"
          },
          {
            "en": "Then min rizqihi: of His provision, and the pronoun refers to Allah. At-Tabari: eat of the provision of Allah which He brought out for you from the earth's manakib. Al-Baghawi: of what He created as provision for you in the earth. Al-Qurtubi reports al-Hasan: of what He made lawful for you. The earth is where the food comes out, and the verse names its owner. Ibn Kathir draws the lesson from the clause: know that your striving avails you nothing unless Allah makes it easy for you.",
            "bn": "তারপর মির রিযকিহী: তাঁর রিযক থেকে। সর্বনামটি আল্লাহর দিকে ফেরে। তাবারী লেখেন: আল্লাহর সেই রিযক থেকে খাও, যা তিনি যমীনের মানাকিব থেকে তোমাদের জন্য বের করে এনেছেন। বাগাভীর ভাষায়: যমীনে তিনি তোমাদের জন্য যা রিযক হিসেবে সৃষ্টি করেছেন, তা থেকে। কুরতুবী হাসানের কথা আনেন: তিনি তোমাদের জন্য যা হালাল করেছেন, তা থেকে। খাবার বের হয় যমীন থেকে, কিন্তু আয়াত নাম নেয় তার মালিকের। ইবন কাসীর এই অংশ থেকে শিক্ষা টানেন: জেনে রাখো, আল্লাহ সহজ না করলে তোমাদের চেষ্টা তোমাদের কোনো কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Out Hungry, Home Full",
          "bn": "খালি পেটে যায়, ভরা পেটে ফেরে"
        },
        "p": [
          {
            "en": "Ibn Kathir then states the balance: striving through means does not contradict reliance on Allah, tawakkul. As support he cites a hadith from Imam Ahmad, from 'Umar ibn al-Khattab (RA), adding that at-Tirmidhi, an-Nasa'i and Ibn Majah recorded it and that at-Tirmidhi called it hasan sahih. In the English of Jami' at-Tirmidhi 2344, in the text read: \"'Umar bin Al-Khattab narrated that the Messenger of Allah (s.a.w) said: 'If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.'\"",
            "bn": "এরপর ইবন কাসীর ভারসাম্যের কথাটি বলেন: উপায় অবলম্বন করে চেষ্টা করা আল্লাহর উপর তাওয়াক্কুলের বিরোধী নয়। এর সমর্থনে তিনি ইমাম আহমাদের সূত্রে উমর ইবনুল খাত্তাব (রাঃ)-এর একটি হাদীস আনেন। সঙ্গে জানান, তিরমিযী, নাসাঈ ও ইবন মাজাহও এটি বর্ণনা করেছেন, আর তিরমিযী একে হাসান সহীহ বলেছেন। জামি' তিরমিযীর ২৩৪৪ নম্বর হাদীস, যে পাঠটি দেখা হয়েছে তার ভাষ্যে: উমর ইবনুল খাত্তাব (রাঃ) বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তাহলে তিনি তোমাদের রিযক দিতেন যেভাবে পাখিকে রিযক দেওয়া হয়। সকালে সে খালি পেটে বের হয়, আর ভরা পেটে ফেরে।"
          },
          {
            "en": "At-Tirmidhi's own note under it, in the Arabic, reads: this hadith is hasan sahih, and we know it only through this route. Ibn Kathir's comment is the point of the citation: the hadith affirms that the bird sets out in the morning and returns in the evening seeking its provision, while relying on Allah, who is the One who subjects, directs and causes. He brings the hadith under this clause as an illustration; it is not a report about the verse's revelation. Four verses later, 67:19 turns to birds again, held aloft by the Most Merciful.",
            "bn": "আরবিতে হাদীসের নিচে তিরমিযীর নিজের মন্তব্য: এই হাদীসটি হাসান সহীহ, এই একটি সূত্র ছাড়া অন্য কোনো সূত্রে আমরা এটি জানি না। উদ্ধৃতির আসল উদ্দেশ্য ইবন কাসীরের মন্তব্যে। হাদীসটি দেখায়, পাখি সকালে বের হয়, সন্ধ্যায় ফেরে, রিযক খোঁজে, আবার আল্লাহর উপর ভরসাও রাখে। আর আল্লাহই সবকিছুকে অধীন করেন, পরিচালনা করেন, কারণ ঘটান। ইবন কাসীর হাদীসটি এ অংশের দৃষ্টান্ত হিসেবে আনেন। আয়াত নাযিলের প্রেক্ষাপট নিয়ে এটি কোনো বর্ণনা নয়। চারটি আয়াতের পরে ৬৭:১৯ আবার পাখির কথায় ফেরে, যাদের শূন্যে ধরে রাখেন দয়াময়।"
          }
        ]
      },
      {
        "h": {
          "en": "And to Him Is the Nushur",
          "bn": "আর ফেরা তাঁরই কাছে"
        },
        "p": [
          {
            "en": "The verse closes on wa ilayhi an-nushur, and the tafsirs read nushur as the raising. At-Tabari: to Allah is your raising from your graves. Al-Baghawi: to Him you will be raised from your graves. Ibn Kathir: the return on the Day of Resurrection. The Muyassar adds the purpose, for the reckoning and the recompense, and finds in the verse a warning against leaning on the world. Al-Qurtubi glosses it as the return, and records a further reading: He who made the sky without flaw, and the earth tame, is able to raise you.",
            "bn": "আয়াত শেষ হয় ওয়া ইলাইহিন নুশূর দিয়ে, আর তাফসীরগুলো নুশূরের অর্থ করে পুনরুত্থান। তাবারী: কবর থেকে তোমাদের উঠিয়ে আনা আল্লাহরই কাছে। বাগাভী: কবর থেকে উঠিয়ে তোমাদের তাঁরই কাছে নেওয়া হবে। ইবন কাসীর: কিয়ামতের দিনের প্রত্যাবর্তন। মুয়াসসার উদ্দেশ্যটাও বলে দেয়, হিসাব আর প্রতিদানের জন্য। আয়াতে সে দুনিয়ার উপর ভর করে বসে থাকার বিরুদ্ধে সতর্কবাণীও দেখে। কুরতুবী অর্থ করেন প্রত্যাবর্তন, আর আরেকটি ব্যাখ্যা লেখেন: যিনি আকাশকে নিখুঁত বানিয়েছেন আর যমীনকে বশ মানিয়েছেন, তিনি তোমাদের আবার উঠিয়ে আনতে সক্ষম।"
          },
          {
            "en": "As-Sa'di sets the whole verse inside one journey: after you move on from this abode, which Allah made a trial and a provision for reaching the abode of the Hereafter, you will be raised after your death and gathered to Allah, to be repaid for your deeds, good and bad. Ma'arif al-Qur'an draws the practical line: man is permitted to eat, drink and live from the earth, but reminded not to be heedless of death and what follows it, and to prepare for it while he lives on the earth. The verse lets you walk and eat, and does not end at eat.",
            "bn": "সা'দী গোটা আয়াতকে একটি সফরের ভেতরে রাখেন। আল্লাহ এই দুনিয়াকে বানিয়েছেন পরীক্ষার জায়গা, আর আখিরাতে পৌঁছানোর পাথেয়। এখান থেকে বিদায় নেওয়ার পর মৃত্যুর পরে তোমাদের উঠানো হবে, আল্লাহর কাছে জমা করা হবে, ভালো-মন্দ সব আমলের প্রতিদান দিতে। মাআরিফুল কুরআন বাস্তব জীবনের কথাটা টানে। যমীন থেকে খাওয়া, পান করা আর বেঁচে থাকার উপকার নেওয়ার অনুমতি মানুষের আছে। তবে তাকে মনে করিয়ে দেওয়া হয়, মৃত্যু আর তার পরের জীবন নিয়ে যেন গাফেল না থাকে, যমীনে থাকতেই যেন প্রস্তুতি নেয়। আয়াত চলতে আর খেতে দেয়, কিন্তু খাওয়াতে থেমে যায় না।"
          }
        ]
      }
    ]
  },
  "67:17": {
    "sections": [
      {
        "h": {
          "en": "The Sky After the Ground",
          "bn": "মাটির পরে আকাশের প্রশ্ন"
        },
        "p": [
          {
            "en": "Surah al-Mulk has just set the earth before its listeners as a gift: made tame beneath them, walked on, eaten from. The next two verses turn the gift into a question. 67:16 asks: do you feel secure that He who is in the heaven will not make the earth swallow you, and then it sways? 67:17 asks the same question from the other direction. Or do you feel secure that He who is in the heaven will not send against you a hasib? One threat rises from below, one falls from above.",
            "bn": "সূরা মুলক এইমাত্র শ্রোতাদের সামনে জমিনকে তুলে ধরেছে একটা উপহার হিসেবে। জমিন তাদের বশে, তার উপর দিয়ে তারা হাঁটে, তার রিযিক খায়। পরের দুই আয়াত সেই উপহারকেই প্রশ্নে বদলে দেয়। ৬৭:১৬ জিজ্ঞেস করে: যিনি আকাশে আছেন, তিনি তোমাদের নিয়ে জমিন ধসিয়ে দেবেন না, আর তা তখন থরথর করে দুলবে না, এ ব্যাপারে কি তোমরা নিশ্চিন্ত? ৬৭:১৭ একই প্রশ্ন করে উল্টো দিক থেকে। নাকি তোমরা নিশ্চিন্ত যে, যিনি আকাশে আছেন তিনি তোমাদের উপর হাসিব পাঠাবেন না? একটা বিপদ উঠে আসে নিচ থেকে, আরেকটা নেমে আসে উপর থেকে।"
          },
          {
            "en": "Between the two stands one listener, and what the verses press on is his calm. Amintum is from the root of amn, safety: the feeling that nothing will happen. The Muyassar names who is first addressed, the disbelievers of Mecca, and at-Tabari, commenting on the pair, addresses them as you who disbelieve. The verse then closes on a promise of knowledge: fa-sa-ta'lamuna kayfa nadhir, then you will know how My warning was. The sections below take its three parts in turn: who is in the heaven, the hasib, and the knowing.",
            "bn": "দুই আয়াতের মাঝখানে দাঁড়িয়ে আছে একজন শ্রোতা। আয়াত দুটি চাপ দেয় তার নিশ্চিন্ত মনের উপর। আমিনতুম শব্দ এসেছে আমন থেকে, যার মানে নিরাপত্তা, অর্থাৎ কিছুই হবে না এমন একটা অনুভূতি। প্রথমে কাদের উদ্দেশে বলা, মুয়াসসার তা জানিয়ে দেয়: মক্কার কাফিররা। তাবারীও এই দুই আয়াতের ব্যাখ্যায় তাদের সম্বোধন করেন 'হে কাফিররা' বলে। আয়াতের শেষে আছে জানার এক প্রতিশ্রুতি: ফাসাতা'লামূনা কাইফা নাযীর, তখন তোমরা জানবে আমার সতর্কবাণী কেমন ছিল। নিচের অংশগুলো আয়াতের তিনটি অংশ একে একে দেখবে: আকাশে যিনি আছেন, হাসিব, আর সেই জানা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is in the Heaven",
          "bn": "আকাশে যিনি আছেন"
        },
        "p": [
          {
            "en": "Man fi s-sama', literally he who is in the heaven, appears word for word in both verses. The commentators fetched for this verse gloss it briefly. At-Tabari says only: and He is Allah. As-Sa'di, on the same phrase in 67:16, writes: He is Allah the Exalted, al-'ali 'ala khalqihi, high above His creation. The Muyassar renders it in both verses as Allah who is above the heaven, and adds a sentence: in the verse is an affirmation of highness for Allah, as befits His majesty. Ma'arif al-Qur'an has the Supreme Being in the heaven.",
            "bn": "মান ফিস সামা, শব্দে শব্দে অর্থ: যিনি আকাশে আছেন। দুই আয়াতেই কথাটা হুবহু এসেছে। এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, সেগুলো এর ব্যাখ্যা দেয় সংক্ষেপে। তাবারী শুধু বলেন: আর তিনি আল্লাহ। ৬৭:১৬-এর একই শব্দের ব্যাখ্যায় সা'দী লেখেন: তিনি মহান আল্লাহ, আল-আলিয়্যু আলা খালকিহি, অর্থাৎ নিজের সৃষ্টির ঊর্ধ্বে। মুয়াসসার দুই আয়াতেই এর অর্থ করে: আল্লাহ, যিনি আকাশের ঊর্ধ্বে। সঙ্গে একটি বাক্য যোগ করে: এ আয়াতে আল্লাহর জন্য উচ্চতা সাব্যস্ত হয়, যেমনটি তাঁর মহিমার উপযুক্ত। মাআরিফুল কুরআন লেখে: আকাশে যে সর্বোচ্চ সত্তা আছেন।"
          },
          {
            "en": "A second gloss, reported from Ibn 'Abbas by both al-Qurtubi and al-Baghawi at 67:16, reads the question with one word supplied: do you feel secure from the punishment of Him who is in the heaven, if you disobey Him? On that reading the security being questioned is security from punishment, which is exactly what the two verses go on to describe: the ground giving way, the stones arriving. The phrase names the One whose threat it is, and the threat is the point of the sentence.",
            "bn": "আরেকটি ব্যাখ্যা ইবন আব্বাস (রাঃ) থেকে বর্ণিত, যা কুরতুবী ও বাগাভী দুজনেই ৬৭:১৬-এ উল্লেখ করেছেন। তাতে প্রশ্নটার সঙ্গে একটি শব্দ যোগ করে পড়া হয়: যিনি আকাশে আছেন, তাঁর নাফরমানি করলে তাঁর শাস্তি থেকে কি তোমরা নিশ্চিন্ত? এ পাঠে যে নিরাপত্তা নিয়ে প্রশ্ন, তা শাস্তি থেকে নিরাপত্তা। দুই আয়াত ঠিক সেটারই বর্ণনা দেয়: পায়ের নিচে মাটি সরে যাওয়া, উপর থেকে পাথর নেমে আসা। শব্দগুচ্ছটি বলে দেয় হুমকিটা কার, আর বাক্যের আসল কথা সেই হুমকি।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi Lays Out the Readings",
          "bn": "কুরতুবীর সাজানো ব্যাখ্যাগুলো"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the fuller list at 67:16, where the phrase opens the pair. After Ibn 'Abbas, he gives, under it is said: do you feel secure from Him whose power, authority, Throne and kingdom are in the heaven. He explains why the heaven is named although His dominion covers everything: to show that God is He whose power is carried out in the heaven, not those they venerate on earth. Others, he reports, take the phrase to point to the angels, or to Jibril, the angel entrusted with punishment.",
            "bn": "পূর্ণ তালিকাটা কুরতুবী সাজিয়েছেন ৬৭:১৬-এ, যেখানে শব্দগুচ্ছ দিয়ে জোড়ার শুরু। ইবন আব্বাস (রাঃ)-এর কথার পর তিনি 'বলা হয়' দিয়ে আনেন: যাঁর ক্ষমতা, কর্তৃত্ব, আরশ ও রাজত্ব আকাশে, তাঁর থেকে কি তোমরা নিশ্চিন্ত? তাঁর রাজত্ব তো সবকিছু জুড়ে, তবু আকাশের নাম কেন? তিনি কারণ বলেন: যাতে বোঝা যায়, ইলাহ তিনিই যাঁর ক্ষমতা আকাশে কার্যকর। তারা জমিনে যাদের সম্মান করে, তারা নয়। তিনি আরও জানান, কেউ কেউ বলেছেন শব্দগুচ্ছটি ফেরেশতাদের দিকে ইঙ্গিত করে। কারও মতে জিবরীলের দিকে, যিনি শাস্তির দায়িত্বে নিযুক্ত ফেরেশতা।"
          },
          {
            "en": "He then adds a possibility of his own: do you feel secure from the Creator of those in the heaven, that He will make the earth swallow you as He made it swallow Qarun? Next he reports what he calls the verifiers: from Him who is above the heaven, as in fa-sihu fi l-ard, travel in the land, 9:2, meaning upon it; not by contact or occupying a place, but by subduing and governing. Or from Him who is over the heaven, as in fi judhu' an-nakhl, on the trunks of palms, 20:71: its Governor and Owner, as one says a man is over Iraq and the Hijaz.",
            "bn": "এরপর তিনি নিজের পক্ষ থেকে একটা সম্ভাবনা যোগ করেন: যিনি আকাশবাসীদের স্রষ্টা, তিনি কারূনকে যেমন জমিনে ধসিয়ে দিয়েছিলেন, তোমাদেরও তেমন ধসিয়ে দেবেন না, এ ব্যাপারে কি তোমরা নিশ্চিন্ত? তারপর তিনি বর্ণনা করেন তাঁর ভাষায় 'মুহাক্কিক'দের মত। এক মতে অর্থ: যিনি আকাশের উপরে। যেমন ৯:২ আয়াতে ফাসীহূ ফিল আরদ, জমিনে বিচরণ করো, মানে জমিনের উপরে। এ উপরে থাকা স্পর্শ বা স্থান দখল করে নয়, বরং পরাক্রম ও পরিচালনায়। আরেক মতে অর্থ: যিনি আকাশের উপর কর্তৃত্বশীল। যেমন ২০:৭১ আয়াতে ফী জুযূইন নাখল, খেজুর গাছের কাণ্ডের উপর। অর্থাৎ তিনি আকাশের পরিচালক ও মালিক, যেমন বলা হয় অমুক ইরাক ও হিজাযের উপর, মানে সেখানকার শাসক ও আমীর।"
          },
          {
            "en": "Al-Qurtubi goes on: the reports on this subject are many, sound and widespread, pointing to highness, and what is meant by them is to honour Him and declare Him above lowness, describing Him with highness and greatness, not with places, directions and limits. Hands are raised to the heaven in supplication, he says, because the heaven is where revelation descends and rain comes down, as Allah made the Ka'ba the qibla for supplication and prayer. This article sets these wordings side by side as the commentators give them, and weighs none of them against another.",
            "bn": "কুরতুবী আরও বলেন: এ বিষয়ে বর্ণনা অনেক, সহীহ ও ব্যাপকভাবে প্রচলিত, আর সেগুলো উচ্চতার দিকে ইঙ্গিত করে। এর উদ্দেশ্য তাঁর সম্মান প্রকাশ করা আর তাঁকে নিচুতা থেকে পবিত্র ঘোষণা করা। তাঁর গুণ বর্ণনা হয় উচ্চতা ও মহত্ত্ব দিয়ে, স্থান, দিক ও সীমা দিয়ে নয়। দোয়ায় হাত আকাশের দিকে কেন ওঠে, তারও কারণ তিনি বলেন: আকাশ থেকে ওহী নামে, বৃষ্টি নামে। যেমন আল্লাহ কাবাকে দোয়া ও নামাযের কিবলা বানিয়েছেন। এ লেখা তাফসীরকারদের ভাষাগুলো যেভাবে আছে সেভাবেই পাশাপাশি রাখল, একটাকে আরেকটার উপর ভারী করল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hasib: Pebbles in the Wind",
          "bn": "হাসিব: বাতাসে কাঁকর"
        },
        "p": [
          {
            "en": "The second threat is one word, hasib, and the commentators agree on its core: something sent from above that strikes with small stones. Ibn Kathir: a wind carrying gravel that will crush you. At-Tabari: dust with small pebbles in it. The Muyassar: a wind that pelts you with small stones. As-Sa'di keeps the word's verb in view, yahsibukum: a punishment from the sky that pelts you, by which Allah takes retribution on you. The Bengali translation used here has a storm wind that rains stones.",
            "bn": "দ্বিতীয় হুমকিটা একটিমাত্র শব্দ: হাসিব। এর মূল অর্থে তাফসীরকারেরা একমত: উপর থেকে পাঠানো এমন কিছু, যা ছোট ছোট পাথর দিয়ে আঘাত করে। ইবন কাসীর বলেন: কাঁকরভরা বাতাস, যা তোমাদের চূর্ণ করে দেবে। তাবারী বলেন: ধুলা, যার ভেতরে ছোট ছোট নুড়ি। মুয়াসসার বলে: এমন বাতাস, যা তোমাদের উপর ছোট পাথর ছুড়ে মারবে। সা'দী শব্দটার ক্রিয়ারূপ মাথায় রাখেন, ইয়াহসিবুকুম: আকাশ থেকে আসা শাস্তি, যা তোমাদের উপর পাথর ছোড়ে, আর যার মাধ্যমে আল্লাহ তোমাদের থেকে প্রতিশোধ নেন। এখানে ব্যবহৃত বাংলা অনুবাদে আছে: পাথর বর্ষণকারী ঝড়ো হাওয়া।"
          },
          {
            "en": "Al-Qurtubi lists three pictures. First, stones from the sky, as He sent them on the people of Lut (AS) and on the Companions of the Elephant. Then, under it is said, a wind with stones and pebbles in it. Then, again under it is said, a cloud with stones in it. Al-Baghawi has a wind bearing stones, as was done to the people of Lut (AS). The pictures differ in what carries the stones, wind, cloud or nothing at all, and agree that they come from above.",
            "bn": "কুরতুবী তিনটি ছবি দেন। প্রথমটি: আকাশ থেকে পাথর, যেমন তিনি লূত (আঃ)-এর কওম আর হাতিওয়ালাদের উপর পাঠিয়েছিলেন। তারপর 'বলা হয়' দিয়ে: পাথর আর নুড়িভরা বাতাস। আবার 'বলা হয়' দিয়ে: পাথরভরা মেঘ। বাগাভী বলেন: পাথরবাহী বাতাস, যেমনটি করা হয়েছিল লূত (আঃ)-এর কওমের সঙ্গে। ছবিগুলোর তফাত পাথর কে বয়ে আনে তা নিয়ে: বাতাস, মেঘ, নাকি কিছুই না। তবে সব ছবিতেই পাথর আসে উপর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Word Has Fallen Before",
          "bn": "এ শব্দ আগে যেখানে নেমেছে"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside 17:68, which asks the same question with the same pair of threats: do you then feel secure that He will not make a side of the land swallow you, or send against you a hasib? Then you will find no one to protect you. And thus, he says, He threatens them here with then you will know how My warning was. The pairing is not a one-off image in al-Mulk. In al-Isra' it follows 17:67, on people who call on Him alone at sea and turn away once He brings them to land.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ১৭:৬৮-এর পাশে। সেখানেও একই প্রশ্ন, একই জোড়া হুমকি: তোমরা কি নিশ্চিন্ত যে তিনি স্থলভাগের কোনো এক পাশে তোমাদের ধসিয়ে দেবেন না, কিংবা তোমাদের উপর হাসিব পাঠাবেন না? তখন তোমরা নিজেদের জন্য কোনো রক্ষাকারী পাবে না। তিনি বলেন, এখানেও তিনি এভাবেই হুমকি দিচ্ছেন: তখন তোমরা জানবে আমার সতর্কবাণী কেমন ছিল। জোড়াটা তাই সূরা মুলকের একক কোনো ছবি নয়। সূরা ইসরায় এর আগে আছে ১৭:৬৭, এমন মানুষদের কথা, যারা সাগরে বিপদে পড়ে শুধু তাঁকেই ডাকে, আর তিনি ডাঙায় পৌঁছে দিলে মুখ ফিরিয়ে নেয়।"
          },
          {
            "en": "Elsewhere the Qur'an uses the word for what already happened. 54:34: We sent upon them a hasib, except the family of Lut (AS). And 29:40, listing nations seized each for its sin, names both threats of al-Mulk as past events: some upon whom We sent a hasib, some seized by the blast, some whom We made the earth swallow, some whom We drowned. That same verse ends: Allah did not wrong them, but they wronged themselves. The next verse here, 67:18, points the listener to them: those before them denied, and how was My reproach.",
            "bn": "অন্য জায়গায় কুরআন এ শব্দ ব্যবহার করেছে যা আগে ঘটে গেছে তার জন্য। ৫৪:৩৪: আমি তাদের উপর হাসিব পাঠিয়েছিলাম, লূত (আঃ)-এর পরিবার ছাড়া। আর ২৯:৪০ আয়াতে যেসব জাতিকে তাদের গুনাহর কারণে পাকড়াও করা হয়েছিল, তাদের তালিকায় সূরা মুলকের দুটি হুমকিই আছে অতীতের ঘটনা হিসেবে। কারও উপর পাঠানো হয়েছিল হাসিব, কাউকে ধরেছিল বিকট আওয়াজ, কাউকে জমিনে ধসিয়ে দেওয়া হয়েছিল, কাউকে ডুবিয়ে দেওয়া হয়েছিল। সেই আয়াতই শেষ হয় এ কথায়: আল্লাহ তাদের উপর যুলম করেননি, তারা নিজেরাই নিজেদের উপর যুলম করেছিল। এখানে পরের আয়াত ৬৭:১৮ শ্রোতার দৃষ্টি তাদের দিকেই ফেরায়: তাদের আগের লোকেরাও অস্বীকার করেছিল, তখন কেমন ছিল আমার শাস্তি!"
          }
        ]
      },
      {
        "h": {
          "en": "Kayfa Nadhir: Knowing How",
          "bn": "কাইফা নাযীর: কেমন, তা জানা"
        },
        "p": [
          {
            "en": "The verse ends: fa-sa-ta'lamuna kayfa nadhir. The last word ends on a kasra, and al-Qurtubi and al-Baghawi both gloss it inzari, My warning. Ibn Kathir: how My warning is, and what the end is of whoever lags behind it and denies it. At-Tabari: you will know, you who deny, how the outcome of My warning to you is, since you denied it and turned it back on My Messenger. Ma'arif al-Qur'an renders the verb you will soon come to know.",
            "bn": "আয়াতের শেষ কথা: ফাসাতা'লামূনা কাইফা নাযীর। শেষ শব্দটা শেষ হয়েছে যের দিয়ে। কুরতুবী ও বাগাভী দুজনেই এর অর্থ করেন ইনযারী, আমার সতর্কবাণী। ইবন কাসীর বলেন: আমার সতর্কবাণী কেমন, আর যে তা থেকে পিছিয়ে থাকে ও তাকে মিথ্যা বলে, তার পরিণতি কী। তাবারী বলেন: হে অস্বীকারকারীরা, তোমরা জানবে তোমাদের প্রতি আমার সতর্কবাণীর পরিণাম কেমন হয়। কারণ তোমরা তা মিথ্যা বলেছ আর আমার রাসূলের মুখের উপর ফিরিয়ে দিয়েছ। মাআরিফুল কুরআন ক্রিয়াটির অর্থ করে: তোমরা শিগগিরই জানতে পারবে।"
          },
          {
            "en": "Al-Qurtubi records a second reading under it is said: nadhir in the sense of the warner, meaning Muhammad ﷺ, so that you will know his truthfulness and the outcome of your denying him. As-Sa'di widens the word to every warning sent: how what the messengers and the books warned you of comes upon you. On either reading the knowing is certain. The open question is only what kind of knowing it will be, and the commentators answer that in the same breath.",
            "bn": "কুরতুবী 'বলা হয়' দিয়ে দ্বিতীয় একটি পাঠ উল্লেখ করেন: নাযীর মানে সতর্ককারী, অর্থাৎ মুহাম্মাদ ﷺ। তখন অর্থ দাঁড়ায়: তোমরা জানবে তিনি কত সত্যবাদী, আর তাঁকে মিথ্যা বলার পরিণাম কী। সা'দী শব্দটাকে ছড়িয়ে দেন পাঠানো সব সতর্কবাণীর উপর: রাসূলগণ আর কিতাবসমূহ তোমাদের যা থেকে সতর্ক করেছে, তা কীভাবে তোমাদের উপর এসে পড়ে। যে পাঠই ধরা হোক, জানাটা নিশ্চিত। প্রশ্ন শুধু এটুকু: সেই জানা কোন ধরনের জানা হবে। তাফসীরকারেরা একই নিঃশ্বাসে তার জবাবও দেন।"
          },
          {
            "en": "Al-Baghawi says when: in the hereafter and at death, when you see the punishment with your own eyes. The Muyassar adds the cost: you will know how My warning to you was when you see the punishment, and knowledge will not benefit you then. Ma'arif al-Qur'an draws the conclusion for the present: they will realise how true the warning was, but by then it will be too late, and now, while they are safe and sound, is the time to give it thought.",
            "bn": "কখন জানবে, বাগাভী তা বলেন: আখিরাতে আর মৃত্যুর সময়, যখন শাস্তি নিজের চোখে দেখবে। মুয়াসসার যোগ করে এর মূল্য: শাস্তি চোখে দেখার পর তোমরা জানবে তোমাদের প্রতি আমার সতর্কবাণী কেমন ছিল, কিন্তু সে সময় এ জানা তোমাদের কোনো কাজে আসবে না। মাআরিফুল কুরআন এ থেকে বর্তমানের জন্য সিদ্ধান্ত টানে: তারা বুঝবে সতর্কবাণী কত সত্য ছিল, কিন্তু তখন বড্ড দেরি হয়ে যাবে। এখন, যখন তারা নিরাপদ ও সুস্থ, ভেবে দেখার সময় এখনই।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Mistaken for Safety",
          "bn": "অবকাশকে নিরাপত্তা ভাবা"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the passage at 67:16 by reading the threat as mercy. This too, he writes, is from His gentleness and mercy with His creatures: He is able to punish them, because some of them disbelieve in Him and worship others with Him, and yet He is forbearing, He pardons, He defers and does not hasten. He cites 35:45: if Allah were to take people to task for what they earned, He would not leave a creature on its surface, but He defers them to a named term.",
            "bn": "ইবন কাসীর ৬৭:১৬-এ এই অংশ শুরু করেন হুমকিটাকে রহমত হিসেবে পড়ে। তিনি লেখেন, এটাও সৃষ্টির প্রতি তাঁর কোমলতা ও রহমতের অংশ। তিনি তাদের শাস্তি দিতে সক্ষম, কারণ তাদের কেউ কেউ তাঁকে অস্বীকার করে আর তাঁর সঙ্গে অন্যের ইবাদত করে। তবু তিনি সহনশীল, মাফ করে দেন, সময় দেন, তাড়াহুড়ো করেন না। তিনি দলীল আনেন ৩৫:৪৫ থেকে: আল্লাহ যদি মানুষকে তাদের কামাইয়ের জন্য পাকড়াও করতেন, তবে ভূপৃষ্ঠে কোনো প্রাণীকেই ছাড়তেন না। কিন্তু তিনি তাদের একটা নির্ধারিত মেয়াদ পর্যন্ত অবকাশ দেন।"
          },
          {
            "en": "As-Sa'di draws the other side of the same fact. Do not think, he writes, that your feeling secure from Allah's punishing you from the earth and from the sky will benefit you; you will meet the outcome of your affair whether time is long for you or short. Those before you denied as you deny, and Allah destroyed them, hastening a worldly punishment before the punishment of the hereafter, so beware lest what struck them strike you. The delay is real. Taking it for safety is the mistake.",
            "bn": "সা'দী একই সত্যের অন্য দিকটা দেখান। তিনি লেখেন, জমিন আর আকাশ থেকে আল্লাহর শাস্তি আসবে না, এই নিশ্চিন্ত ভাব তোমাদের কোনো কাজে আসবে, এমনটা ভেবো না। সময় লম্বা হোক বা ছোট, নিজেদের কাজের পরিণতি তোমরা পাবেই। তোমাদের আগের লোকেরাও অস্বীকার করেছিল, যেমন তোমরা করছ। আল্লাহ তাদের ধ্বংস করেছেন, আখিরাতের শাস্তির আগে দুনিয়ার শাস্তি তাড়াতাড়ি দিয়েছেন। তাই সাবধান হও, যা তাদের উপর এসেছিল, তা যেন তোমাদের উপরও না আসে। অবকাশটা সত্য। ভুলটা হলো একে নিরাপত্তা ভেবে বসা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Not a Weather Report",
          "bn": "সতর্কবাণী, আবহাওয়ার খবর নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a question put to people who denied the warning, with destroyed nations of the past as its witnesses. It licenses nothing against any living person or community. It does not say that a storm, a hailstorm, an earthquake or any disaster that strikes a people today is this hasib, or a verdict on their guilt. No one has been given that knowledge, and the verse claims none. Its question is addressed to the listener's own sense of being safe.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: সতর্কবাণী অস্বীকারকারীদের প্রতি একটি প্রশ্ন, যার সাক্ষী অতীতের ধ্বংস হওয়া জাতিগুলো। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজ কোনো জনপদে ঝড়, শিলাবৃষ্টি, ভূমিকম্প বা অন্য কোনো দুর্যোগ এলে সেটাই এই হাসিব, কিংবা তা তাদের অপরাধের রায়, এমন কথা আয়াত বলে না। এ জ্ঞান কাউকে দেওয়া হয়নি, আয়াতও এমন দাবি করে না। এর প্রশ্নটা শ্রোতার নিজের নিশ্চিন্ত মনের দিকে।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it or gives an occasion for its revelation, so this article cites neither. What is left is the question itself, put in the second person to whoever hears it. The surah has already named the alternative to false security, five verses back in 67:12: those who fear their Lord unseen will have forgiveness and a great reward. Two verses on, 67:19 turns the listener's eyes upward again, this time to birds held aloft by ar-Rahman.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি, নাযিলের কোনো প্রেক্ষাপটও বলেনি। তাই এ লেখাতেও দুটির কোনোটি নেই। বাকি থাকে প্রশ্নটা নিজেই, যে শোনে তাকেই সরাসরি সম্বোধন করে করা। মিথ্যা নিশ্চিন্ততার বিকল্প সূরাটি পাঁচ আয়াত আগেই বলে দিয়েছে, ৬৭:১২ আয়াতে: যারা না দেখেই তাদের রবকে ভয় করে, তাদের জন্য আছে মাগফিরাত আর মহা পুরস্কার। দুই আয়াত পরে ৬৭:১৯ শ্রোতার চোখ আবার উপরে তোলে, এবার আকাশে পাখিদের দিকে, যাদের ধরে রাখেন আর-রহমান।"
          }
        ]
      }
    ]
  },
  "67:19": {
    "sections": [
      {
        "h": {
          "en": "After the Warning, Look Up",
          "bn": "সতর্কবাণীর পর, এবার উপরে তাকান"
        },
        "p": [
          {
            "en": "Two questions about safety come first. 67:16 asks whether you feel secure that He who is above will not cause the earth to swallow you, and 67:17 whether He will not send against you a storm of stones. 67:18 then recalls that those before them denied, and how severe His reproach was. The English abridgement of Ibn Kathir treats 67:16 to 67:19 as a single passage and opens it by calling the whole of it a sign of His gentleness and mercy towards His creatures: He is able to punish, yet He is forbearing and gives respite, as 35:45 says.",
            "bn": "আগে আসে নিরাপত্তা নিয়ে দুটি প্রশ্ন। ৬৭:১৬ জিজ্ঞেস করে, যিনি উপরে আছেন তিনি তোমাদের মাটিতে ধসিয়ে দেবেন না, এ ব্যাপারে কি তোমরা নিশ্চিন্ত? ৬৭:১৭ জিজ্ঞেস করে, তিনি পাথর-বর্ষী ঝড় পাঠাবেন না, এতেও কি নিশ্চিন্ত? এরপর ৬৭:১৮ মনে করিয়ে দেয়, আগের লোকেরাও অস্বীকার করেছিল, আর তাঁর পাকড়াও কত কঠিন ছিল। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ৬৭:১৬ থেকে ৬৭:১৯ পর্যন্ত এক অংশ ধরে আলোচনা করে। শুরুতেই বলে, পুরো অংশটা সৃষ্টির প্রতি তাঁর কোমলতা ও রহমতের নিদর্শন। শাস্তি দেওয়ার ক্ষমতা তাঁর আছে, তবু তিনি সহনশীল, অবকাশ দেন, যেমনটা ৩৫:৪৫ আয়াতে আছে।"
          },
          {
            "en": "Then the passage turns. A-wa lam yaraw ila at-tayri fawqahum: do they not see the birds above them? The question is put about the deniers rather than to them, and the commentators name its tone. As-Sa'di calls it a reproach together with an urging to look at the state of the birds. The Muyassar paraphrases it as a charge of heedlessness: have these disbelievers been heedless, and not looked at the birds above them? The Ibn Kathir abridgement heads the verse with its own summary: the flight of birds is by the power of Allah, and a proof that He sees everything, small and large.",
            "bn": "এরপর আলোচনা মোড় নেয়। আওয়া লাম ইয়ারাও ইলাত-তাইরি ফাওকাহুম: তারা কি তাদের উপরের পাখিগুলো দেখে না? প্রশ্নটা অস্বীকারকারীদের সরাসরি করা হয়নি, করা হয়েছে তাদের নিয়ে। প্রশ্নের সুর কেমন, তাফসীরকারেরা তা বলে দেন। সা'দী একে বলেন তিরস্কার, সঙ্গে পাখিদের অবস্থার দিকে তাকানোর তাগিদ। মুয়াসসার একে গাফিলতির অভিযোগ হিসেবে খুলে বলে: এই কাফিররা কি উদাসীন হয়ে গেছে, মাথার উপরের পাখিগুলোর দিকে তাকায়নি? ইবন কাসীরের সংক্ষিপ্ত সংস্করণ আয়াতটির আগে নিজের একটা শিরোনাম বসায়: পাখির ওড়া আল্লাহর কুদরতে, আর তা প্রমাণ যে তিনি ছোট-বড় সবকিছু দেখেন।"
          },
          {
            "en": "The 'they' of the verse are the deniers of whom the passage has been speaking, and the verse speaks only of what it names: people who were shown a sign over their heads and did not read it. It licenses nothing against any living person or community. What it asks of anyone who hears it is the same plain act it asked of them. Look up, notice the bird, and ask what is keeping it where it is. The verse itself answers that question before it ends, in two short clauses.",
            "bn": "আয়াতের 'তারা' হলো সেই অস্বীকারকারীরা, যাদের কথা এ অংশে চলছিল। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কিছু মানুষকে মাথার উপরে নিদর্শন দেখানো হয়েছিল, তারা তা পড়েনি। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। যে-ই আয়াতটি শোনে, তার কাছে আয়াতের দাবি সেই একই সহজ কাজ, যা তাদের কাছে ছিল। উপরে তাকান, পাখিটা লক্ষ করুন, আর জিজ্ঞেস করুন কে তাকে ওখানে রেখেছে। শেষ হওয়ার আগেই আয়াতটি দুটি ছোট বাক্যে সেই প্রশ্নের জবাব দিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Saffat: Wings Laid in a Row",
          "bn": "সাফফাত: সারি বেঁধে মেলা ডানা"
        },
        "p": [
          {
            "en": "The birds are first described as saffatin, a plural participle. Al-Baghawi glosses it in a few words: they align their wings in the air. Ibn Kathir says that at times they align their wings in the air, and the Muyassar that they spread their wings as they fly through it. Al-Qurtubi gives the same sense, spreading their wings in the sky while flying, and then explains why spreading is called by this word at all: when birds spread their wings, he says, they lay them out in a row, saffan. The image is of a wing held open and still.",
            "bn": "পাখিদের প্রথম বর্ণনা সাফফাতিন, বহুবচনের কর্তৃবাচক বিশেষ্য। বাগাভী অল্প কথায় এর ব্যাখ্যা দেন: তারা শূন্যে ডানাগুলো সারি করে মেলে রাখে। ইবন কাসীর বলেন, কখনো কখনো তারা বাতাসে ডানা সারিবদ্ধ করে রাখে। মুয়াসসার বলে, উড়ার সময় তারা শূন্যে ডানা ছড়িয়ে দেয়। কুরতুবীও একই অর্থ দেন, উড়তে উড়তে আকাশে ডানা ছড়িয়ে রাখা। তারপর তিনি ব্যাখ্যা করেন, ডানা মেলাকে এই শব্দে বলা হয় কেন। তাঁর কথায়, পাখি যখন ডানা মেলে, তখন তা এক সারিতে বিছিয়ে দেয়, যাকে আরবিতে বলে সাফ্‌ফ। ছবিটা খোলা আর স্থির ডানার।"
          },
          {
            "en": "Al-Qurtubi then quotes Abu Ja'far an-Nahhas on how Arabic speaks of birds: a bird that spreads its wings is called saff, and when it draws them together so that they strike its side, qabid, because it is gathering them in. As a witness he cites a line of the poet Abu Khirash about one that races the fall of night, seeking shelter, and drives its wing on bit-tabassuti wal-qabd, by spreading and by drawing in. In that line the same pair the verse uses describes a creature in flight.",
            "bn": "এরপর কুরতুবী আবু জা'ফর নাহহাসের কথা আনেন, পাখির বেলায় আরবি ভাষা কী বলে। যে পাখি দুই ডানা মেলে দেয়, তাকে বলে সাফ্‌ফ। আর যখন ডানা গুটিয়ে আনে, ফলে তা পাঁজরে গিয়ে লাগে, তখন বলে কাবিদ, কারণ সে ডানা টেনে নিচ্ছে। সাক্ষী হিসেবে তিনি কবি আবু খিরাশের একটি পঙ্‌ক্তি উদ্ধৃত করেন। সেখানে এমন এক উড়ন্তের কথা, যে রাত নামার আগে আশ্রয়ের দিকে ছুটছে, আর বিত-তাবাস্সুতি ওয়াল-কাবদ, অর্থাৎ মেলে আর গুটিয়ে, ডানাকে তাড়া দিচ্ছে। আয়াতের এই জোড়া শব্দই সেই পঙ্‌ক্তিতে উড়ন্ত প্রাণীর বর্ণনা দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wa-Yaqbidna: Two Pictures",
          "bn": "ওয়া ইয়াকবিদনা: দুই রকম ছবি"
        },
        "p": [
          {
            "en": "Wa-yaqbidna: and they draw in. Here the readings separate into two pictures. Ibn Kathir, in the Arabic, reads it as a movement within flight: at times they align their wings in the air, and at times a bird gathers one wing and spreads another. The English abridgement renders the same contrast with its own glosses in brackets, gliding for the wings spread out and flapping for the gathering and spreading. Al-Qurtubi's first reading is close to this: they strike their sides with their wings. The Muyassar says they press them to their sides at times.",
            "bn": "ওয়া ইয়াকবিদনা: আর তারা গুটিয়ে নেয়। এখানে এসে ব্যাখ্যা দুই রকম ছবিতে ভাগ হয়ে যায়। আরবি তাফসীরে ইবন কাসীর একে ওড়ার ভেতরেরই একটা নড়াচড়া ধরেন। কখনো তারা বাতাসে ডানা সারি করে রাখে, কখনো একটা ডানা গুটিয়ে আরেকটা মেলে দেয়। সংক্ষিপ্ত ইংরেজি সংস্করণ একই তফাতটা বোঝাতে বন্ধনীতে নিজের দুটি শব্দ বসিয়েছে: ডানা মেলে থাকা হলো গ্লাইডিং, আর গুটিয়ে-মেলে ডানা নাড়ানো হলো ফ্ল্যাপিং। কুরতুবীর প্রথম ব্যাখ্যাও এর কাছাকাছি: তারা ডানা দিয়ে নিজেদের পাঁজরে আঘাত করে। মুয়াসসার বলে, কখনো কখনো তারা ডানা পাঁজরের সঙ্গে চেপে রাখে।"
          },
          {
            "en": "Al-Qurtubi then records a second view, introduced with qila, it is said: that they fold their wings after spreading them, when they stop flying. As-Sa'di's wording sits nearer this second picture. The birds spread their wings for flight and draw them in to come down, he says, and so stay afloat in the air, moving to and fro in it as their will and their need direct. Al-Baghawi says only that they draw their wings in after spreading. Both pictures stand in the sources, and none of the commentators consulted here argues one against the other.",
            "bn": "এরপর কুরতুবী আরেকটি মত উল্লেখ করেন, 'কীলা' অর্থাৎ 'বলা হয়' কথাটি দিয়ে। সে মতে ওড়া থামানোর সময় তারা মেলে রাখা ডানা গুটিয়ে নেয়। সা'দীর ভাষা এই দ্বিতীয় ছবির কাছাকাছি। তাঁর কথায়, পাখিরা উড়তে ডানা মেলে, নামতে ডানা গুটায়, আর এভাবে শূন্যে ভেসে থাকে, নিজের ইচ্ছা আর প্রয়োজনমতো এদিক-ওদিক যাওয়া-আসা করে। বাগাভী শুধু এটুকু বলেন যে মেলার পর তারা ডানা গুটিয়ে নেয়। দুটো ছবিই তাফসীরে রয়ে গেছে। এখানে যাঁদের তাফসীর দেখা হয়েছে, তাঁদের কেউ একটিকে অন্যটির বিপক্ষে দাঁড় করাননি।"
          },
          {
            "en": "Al-Qurtubi also notes a point of grammar: wa-yaqbidna is a present-tense verb joined to saffatin, a participle, and he cites a line of poetry in which the joining runs the other way, a participle joined to a present-tense verb. He draws no lesson from the shift, and this article will not invent one. What can be said plainly is what the two words show together. The bird is described in both of its states, open and drawn in, and in neither of them does it fall.",
            "bn": "কুরতুবী একটা ব্যাকরণগত দিকও দেখান। ওয়া ইয়াকবিদনা বর্তমান কালের ক্রিয়া, অথচ তাকে জোড়া হয়েছে সাফফাতিনের সঙ্গে, যা কর্তৃবাচক বিশেষ্য। তিনি কবিতার একটি পঙ্‌ক্তিও আনেন, যেখানে জোড়াটা উল্টো দিকে: বর্তমান কালের ক্রিয়ার সঙ্গে কর্তৃবাচক বিশেষ্য। এই বদল থেকে তিনি কোনো শিক্ষা টানেন না, এ লেখাও নতুন করে কিছু বানাবে না। তবে শব্দ দুটি মিলে যা দেখায়, তা সোজাসুজি বলা যায়। পাখিকে দেখানো হয়েছে তার দুই অবস্থাতেই, ডানা খোলা আর ডানা গোটানো। কোনো অবস্থাতেই সে পড়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Keeps Them From Falling",
          "bn": "কে তাদের পড়তে দেয় না"
        },
        "p": [
          {
            "en": "Ma yumsikuhunna illa ar-Rahman: none holds them except the Most Merciful. The commentators agree on what is being held and from what. Al-Qurtubi says none holds the birds in the air while they fly except Allah. Al-Baghawi adds the detail that answers the previous clause: none holds them back from falling, in the state of drawing in and of spreading alike. The Muyassar puts it in its own words: nothing guards them from dropping at that moment except the Most Merciful. The holding covers both states of the wing, the folded as much as the open.",
            "bn": "মা ইউমসিকুহুন্না ইল্লার-রাহমান: দয়াময় ছাড়া কেউ তাদের ধরে রাখে না। কী ধরে রাখা হচ্ছে আর কিসের থেকে, এ নিয়ে তাফসীরকারেরা একমত। কুরতুবী বলেন, উড়ন্ত অবস্থায় শূন্যে পাখিদের আল্লাহ ছাড়া কেউ ধরে রাখে না। বাগাভী আরেকটু খুলে বলেন, আর তাতে আয়াতের আগের অংশের জবাবও মেলে: ডানা গোটানো থাকুক বা মেলা, পড়ে যাওয়া থেকে তিনি ছাড়া কেউ তাদের ঠেকিয়ে রাখে না। মুয়াসসার নিজের ভাষায় বলে: তখন তাদের পড়ে যাওয়া থেকে রক্ষা করেন কেবল দয়াময়। খোলা ডানা যেমন, গোটানো ডানাও তেমনি তাঁর ধরে রাখার ভেতরে।"
          },
          {
            "en": "On how He holds them, the sources speak of what He made subject to them. Ibn Kathir says it is by the air He subjected to them, out of His mercy and His gentleness. As-Sa'di widens the account: it is He who subjected the sky and the air to them, and made their bodies and their form ready for flight. Al-Qurtubi links the verse back to an earlier one. Just as He made the earth docile for the human being, he says, He made the air docile for the birds. The dhalul of 67:15 is here spread across the sky.",
            "bn": "কীভাবে ধরে রাখেন? তাফসীরগুলো এখানে বলে, তিনি কী কী তাদের বশ করে দিয়েছেন। ইবন কাসীর বলেন, নিজের রহমত ও কোমলতায় তিনি বাতাসকে তাদের বশ করে দিয়েছেন, সেই বাতাস দিয়েই ধরে রাখেন। সা'দী কথাটা আরও বিস্তৃত করেন। তিনিই আকাশ আর বাতাস তাদের বশ করে দিয়েছেন, আর তাদের শরীর ও গড়ন ওড়ার উপযোগী করে বানিয়েছেন। কুরতুবী আয়াতটিকে আগের একটি আয়াতের সঙ্গে জুড়ে দেন। তাঁর কথায়, মানুষের জন্য যেমন তিনি মাটিকে বশ করেছেন, পাখির জন্য তেমনি বাতাসকে বশ করেছেন। ৬৭:১৫ আয়াতের যালূল এখানে আকাশজুড়ে ছড়িয়ে পড়েছে।"
          },
          {
            "en": "Ma'arif al-Qur'an is the only consulted source that frames the point in terms of physical law. It says the verse invites attention to the fact that birds have weight, that by the law of gravity weighty bodies should fall to the earth, and that normally the air cannot hold them up. Allah, it says, created the birds so that they can hold themselves up, and taught them, though they apparently have no intellect, the art of making the air carry their burden by spreading and folding their wings. Shaping the wing, enabling the air and teaching the art, it concludes, were possible only by His creative power.",
            "bn": "যেসব তাফসীর এখানে দেখা হয়েছে, তার মধ্যে কেবল মাআরিফুল কুরআন বিষয়টাকে প্রাকৃতিক নিয়মের ভাষায় বলে। তার কথায়, আয়াতটি একটা বিষয় খেয়াল করতে বলে: পাখির ওজন আছে। মাধ্যাকর্ষণের নিয়মে ভারী জিনিসের মাটিতে পড়ে যাওয়ার কথা, আর সাধারণভাবে বাতাস তাকে ধরে রাখতে পারে না। কিন্তু আল্লাহ পাখিদের এমনভাবে বানিয়েছেন যে তারা শূন্যে নিজেদের ধরে রাখতে পারে। বাহ্যত বুদ্ধি না থাকলেও তিনি তাদের শিখিয়েছেন ডানা মেলে আর গুটিয়ে বাতাসকে দিয়ে নিজেদের ভার বহন করানোর কৌশল। মাআরিফের শেষ কথা: ডানার এই গড়ন, বাতাসকে সেই ভার বইতে সক্ষম করা আর কৌশলটা শেখানো, এসব কেবল তাঁর সৃষ্টিশক্তিতেই সম্ভব ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy Under the Wing",
          "bn": "ডানার নিচে রহমত"
        },
        "p": [
          {
            "en": "The clause closes on a Name: ar-Rahman, the Most Merciful. The commentators consulted here do not stop to discuss why this Name is chosen here, and that silence should be reported rather than filled. What they do is tie the holding itself to mercy. Ibn Kathir's gloss, quoted above, says the air was subjected to the birds min rahmatihi wa lutfihi, from His mercy and His gentleness. The English abridgement repeats it: Allah holds them up in the air by subjecting the air to them, out of His mercy and His gentleness.",
            "bn": "বাক্যটি শেষ হয় একটি নামে: আর-রাহমান, পরম দয়াময়। এখানে ঠিক এই নামটাই কেন এল, দেখা তাফসীরগুলো তা নিয়ে থেমে কিছু বলে না। এই নীরবতা নিজের কথা দিয়ে ভরাট না করে জানিয়ে দেওয়াই ঠিক। তবে তাঁরা ধরে রাখাটাকেই রহমতের সঙ্গে জুড়ে দেন। ইবন কাসীরের যে ব্যাখ্যা আগে এসেছে, তাতে আছে, আল্লাহ বাতাসকে পাখিদের বশ করে দিয়েছেন মিন রাহমাতিহী ওয়া লুতফিহী, তাঁর রহমত ও কোমলতা থেকে। সংক্ষিপ্ত ইংরেজি সংস্করণও একই কথা বলে: তাঁর রহমত ও কোমলতা থেকে বাতাসকে বশ করে দিয়ে আল্লাহ তাদের শূন্যে ধরে রাখেন।"
          },
          {
            "en": "The same abridgement had opened the whole passage, from 67:16, on that note: these verses are another indication of His gentleness and His mercy with His creatures, who could be punished and are given respite instead. Read beside that opening, the passage holds together. The One above, who could make the ground swallow and the sky rain stones, is the One whose mercy keeps the bird from dropping. Ar-Rahman stood over the creation of the heavens in 67:3. Here the same Name stands over something small, close and easily missed.",
            "bn": "এই সংক্ষিপ্ত সংস্করণ ৬৭:১৬ থেকে শুরু হওয়া পুরো অংশটাই খুলেছিল একই সুরে। আয়াতগুলো সৃষ্টির প্রতি তাঁর কোমলতা ও রহমতের আরেক নিদর্শন। তাদের শাস্তি দেওয়া যেত, তবু তিনি অবকাশ দেন। সেই শুরুর কথা পাশে রেখে পড়লে পুরো অংশটা এক সুতোয় গাঁথা মনে হয়। উপরে যিনি আছেন, যিনি চাইলে মাটিকে দিয়ে গ্রাস করাতে আর আকাশ থেকে পাথর বর্ষাতে পারেন, তাঁরই রহমত পাখিকে পড়তে দেয় না। ৬৭:৩ আয়াতে আর-রাহমান নামটি এসেছিল আসমানের সৃষ্টির প্রসঙ্গে। এখানে একই নাম এসেছে ছোট, কাছের, সহজে চোখ এড়িয়ে যাওয়া এক জিনিসের প্রসঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Basir: Seeing What Suits Each",
          "bn": "বাসীর: কার কী মানায়, তিনি দেখেন"
        },
        "p": [
          {
            "en": "Innahu bi-kulli shay'in basir: indeed He is, of all things, Seeing. Ibn Kathir does not gloss basir as bare sight. He reads it as sight bound up with care: He sees bima yuslihu kulla shay'in min makhluqatihi, what sets each of His creatures right, which the English abridgement renders as with what is beneficial and suitable for all of His creatures. As-Sa'di is close to this. It is He who directs His servants in the way that befits them, he says, and that His wisdom requires.",
            "bn": "ইন্নাহু বিকুল্লি শাইয়িন বাসীর: নিশ্চয়ই তিনি সবকিছুর সম্যক দ্রষ্টা। ইবন কাসীর বাসীর শব্দকে কেবল দেখা অর্থে ব্যাখ্যা করেন না। তাঁর ব্যাখ্যায় এই দেখার সঙ্গে যত্ন জড়ানো: বিমা ইউসলিহু কুল্লা শাইয়িন মিন মাখলুকাতিহী, অর্থাৎ তাঁর প্রতিটি সৃষ্টির জন্য কী কল্যাণকর, তিনি তা দেখেন। সংক্ষিপ্ত ইংরেজি সংস্করণ এর অনুবাদ করেছে এভাবে: তাঁর সব সৃষ্টির জন্য যা উপকারী ও উপযুক্ত, তা তিনি দেখেন। সা'দীর কথাও কাছাকাছি। তাঁর মতে, তিনিই বান্দাদের পরিচালনা করেন সেভাবে, যেভাবে তাদের মানায় আর যেভাবে তাঁর হিকমত চায়।"
          },
          {
            "en": "The Muyassar takes the Name another way: He sees all things, it says, and no deficiency or disparity is to be seen in His creation. Its word for disparity, tafawut, is the word of 67:3. Ma'arif al-Qur'an's translation renders the clause as watchful of every thing. Between them, the readings make the closing clause more than a statement that nothing escapes His notice. The bird is seen, its need is seen, and what it is given fits it. Whoever is held in this way is also watched over.",
            "bn": "মুয়াসসার নামটিকে আরেক দিক থেকে দেখে। তার কথায়, তিনি সবকিছু দেখেন, আর তাঁর সৃষ্টিতে কোনো ঘাটতি বা অসামঞ্জস্য চোখে পড়ে না। অসামঞ্জস্যের জন্য মুয়াসসার যে শব্দ নেয়, তাফাউত, সেটা ৬৭:৩ আয়াতেরই শব্দ। মাআরিফুল কুরআনের অনুবাদে বাক্যটি দাঁড়ায়: তিনি প্রতিটি জিনিসের উপর সজাগ দৃষ্টি রাখেন। সব ব্যাখ্যা মিলিয়ে শেষ বাক্যটি শুধু এটুকু বলে না যে কিছুই তাঁর নজর এড়ায় না। তিনি পাখিকে দেখেন, তার প্রয়োজনও দেখেন, আর তাকে যা দেন তা তার জন্য মানানসই। যাকে তিনি এভাবে ধরে রাখেন, তার দেখাশোনাও তিনিই করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Near Twin in an-Nahl",
          "bn": "সূরা নাহলে প্রায় একই প্রশ্ন"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the Arabic and the English, sets beside this verse a near twin, 16:79: do they not see the birds controlled in the atmosphere of the sky? None holds them up except Allah; indeed in that are signs for a people who believe. The question, the birds and the clause ma yumsikuhunna illa are shared. The differences are there in the text: an-Nahl calls the birds musakhkharat, made subject, and names Allah, while al-Mulk speaks of wings spread and drawn in and names ar-Rahman. No source consulted here comments on the difference.",
            "bn": "আরবি ও ইংরেজি দুই তাফসীরেই ইবন কাসীর এ আয়াতের পাশে রাখেন প্রায় একই রকম আরেকটি আয়াত, ১৬:৭৯। তারা কি আকাশের শূন্যলোকে নিয়ন্ত্রিত পাখিগুলোকে দেখে না? আল্লাহ ছাড়া কেউ তাদের ধরে রাখে না। নিশ্চয়ই এতে মুমিনদের জন্য নিদর্শন আছে। প্রশ্নটা, পাখি আর মা ইউমসিকুহুন্না ইল্লা বাক্যাংশ, তিনটিই দুই আয়াতে আছে। পার্থক্যও আয়াতেই দেখা যায়। সূরা নাহল পাখিদের বলে মুসাখখারাত, অর্থাৎ বশ করে রাখা, আর নাম নেয় আল্লাহর। সূরা মুলক বলে ডানা মেলা আর গোটানোর কথা, আর নাম নেয় আর-রাহমানের। দেখা তাফসীরগুলোর কোনোটিই এই পার্থক্য নিয়ে কিছু বলেনি।"
          },
          {
            "en": "Musakhkharat is the idea as-Sa'di and Ibn Kathir reach for on this verse too: taskhir, making subject. An-Nahl also says who gains from the sight, a people who believe, and as-Sa'di says much the same here. Whoever looks at the state of the birds and takes heed, he writes, is led by it to the Creator's power and His care, and to His Oneness, He to whom alone worship is due. Ma'arif adds that a fair-minded person who weighed such signs would have no choice but to believe. None of the tafsirs consulted attaches a hadith to this verse.",
            "bn": "মুসাখখারাতের ভাবটা এই আয়াতের ব্যাখ্যাতেও সা'দী আর ইবন কাসীর টেনে আনেন: তাসখীর, বশ করে দেওয়া। দৃশ্যটা থেকে কে উপকার পায়, সূরা নাহল তাও বলে দেয়: মুমিনেরা। সা'দীও এখানে প্রায় সেই কথাই বলেন। যে পাখিদের অবস্থা দেখে শিক্ষা নেয়, এই দেখা তাকে পথ দেখায় স্রষ্টার কুদরত আর তাঁর যত্নের দিকে। আরও দেখায় যে তিনিই একক, ইবাদত কেবল তাঁরই প্রাপ্য। মাআরিফ যোগ করে, ন্যায়নিষ্ঠ কেউ এসব নিদর্শন ভালো করে ভেবে দেখলে ঈমান আনা ছাড়া তার আর উপায় থাকে না। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Learning to Look Up",
          "bn": "উপরে তাকাতে শেখা"
        },
        "p": [
          {
            "en": "The verse is a question that can be answered on any ordinary day. Go outside and find a bird in the air. Watch it spread its wings and hold them still, then draw them in, as the commentators describe, and notice that in neither state does it fall. The verse does not ask for wonder at a rare sight. It asks for attention to a common one, the kind the deniers in this passage had over their heads every day and never read.",
            "bn": "আয়াতটি এমন এক প্রশ্ন, যার জবাব যেকোনো সাধারণ দিনেই দেওয়া যায়। বাইরে গিয়ে আকাশে একটা পাখি খুঁজে নিন। দেখুন, সে ডানা মেলে স্থির রাখে, তারপর গুটিয়ে নেয়, ঠিক যেমনটা তাফসীরকারেরা বলেছেন। আর খেয়াল করুন, কোনো অবস্থাতেই সে পড়ে যায় না। আয়াতটি বিরল কোনো দৃশ্য দেখে অবাক হতে বলে না। বলে রোজকার এক দৃশ্যে মন দিতে। এ অংশের অস্বীকারকারীদের মাথার উপর প্রতিদিন এমন দৃশ্যই থাকত, অথচ তারা কখনো তা পড়ে দেখেনি।"
          },
          {
            "en": "Then carry the question inward. The passage began with security: do you feel safe from the One above? Its answer is not a new fear but a picture of being held. Every moment the bird stays up, it is being kept up, and every moment the ground stays still beneath you, the same is true of you. That holding is mercy, and it is watched over by One who sees what each thing needs. Feeling secure is not the fault. Forgetting who holds you is.",
            "bn": "তারপর প্রশ্নটা নিজের ভেতরে নিয়ে আসুন। এ অংশ শুরু হয়েছিল নিরাপত্তার প্রশ্ন দিয়ে: যিনি উপরে আছেন, তাঁর ব্যাপারে কি তোমরা নিশ্চিন্ত? জবাবে নতুন কোনো ভয় আসে না, আসে ধরে রাখার একটা ছবি। পাখি যতক্ষণ শূন্যে থাকে, প্রতিটি মুহূর্তে কেউ তাকে ধরে রেখেছেন। পায়ের নিচের মাটি যতক্ষণ স্থির থাকে, আপনার বেলাতেও কথা একই। এই ধরে রাখাই রহমত। আর তার দেখাশোনা করেন এমন একজন, যিনি দেখেন কার কী প্রয়োজন। নিরাপদ বোধ করা দোষের নয়। দোষ হলো, কে ধরে রেখেছেন তা ভুলে যাওয়া।"
          }
        ]
      }
    ]
  },
  "67:21": {
    "sections": [
      {
        "h": {
          "en": "Two Questions Side by Side",
          "bn": "পাশাপাশি দুটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Amman hadha alladhi yarzuqukum in amsaka rizqah: or who is this that would provide for you, if He held back His provision? The verse is the second of two questions set side by side. The one before it, 67:20, asked who could be an army for the hearers, helping them apart from ar-Rahman, and it closed by calling the disbelievers' position nothing but delusion. Now the same opening words return, and the subject moves from protection to food.",
            "bn": "আম্মান হাযাল্লাযী ইয়ারযুকুকুম ইন আমসাকা রিযকাহ: অথবা কে সে, যে তোমাদের রিযক দেবে, যদি তিনি তাঁর রিযক আটকে দেন? পাশাপাশি রাখা দুটি প্রশ্নের এটি দ্বিতীয়। আগের আয়াত ৬৭:২০ জিজ্ঞেস করেছিল, দয়াময়কে বাদ দিয়ে কে শ্রোতাদের বাহিনী হয়ে তাদের সাহায্য করবে। সে আয়াত শেষ হয়েছিল এই কথায় যে কাফিররা কেবল ধোঁকায় পড়ে আছে। এবার একই শব্দে প্রশ্ন শুরু হয়, কিন্তু বিষয় বদলে যায় রক্ষা থেকে খাবারে।"
          },
          {
            "en": "At-Tabari says who is being asked. In his reading of 67:20, Allah is speaking to those of the Quraysh who associated partners with Him, and their delusion was the belief that their gods would bring them near to Allah and could benefit or harm. Ibn Kathir's abridged English reads the pair the same way: Allah addresses idolaters who worship others besides Him, seeking help and sustenance from them, and rebukes them, telling them they will not attain what they hope for. Help in 67:20 and sustenance in 67:21 are the two hopes the questions take apart.",
            "bn": "প্রশ্নটা কাদের করা হচ্ছে, তাবারী তা বলে দেন। ৬৭:২০-এর ব্যাখ্যায় তিনি লেখেন, আল্লাহ এখানে কুরাইশের সেই লোকদের সম্বোধন করছেন যারা তাঁর সঙ্গে শরীক করত। তাদের ধোঁকা ছিল এই বিশ্বাস যে তাদের দেবতারা তাদের আল্লাহর নিকটবর্তী করে দেবে, আর তারা উপকার বা ক্ষতি করতে পারে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীরও আয়াত দুটিকে এভাবেই পড়ে। আল্লাহ সেই মূর্তিপূজকদের সম্বোধন করছেন যারা তাঁকে ছেড়ে অন্যের ইবাদত করে আর তাদের কাছে সাহায্য ও রিযক চায়। আল্লাহ তাদের ভর্ৎসনা করেন এবং জানিয়ে দেন, যা তারা আশা করে তা তারা পাবে না। ৬৭:২০-এ সাহায্য, ৬৭:২১-এ রিযক: প্রশ্ন দুটি এই দুই আশাকেই ভেঙে দেয়।"
          },
          {
            "en": "The Muyassar, which explains 67:20 and 67:21 as one passage, slips a single word into its paraphrase of this verse that sets the tone: man hadha ar-raziq al-maz'um, who is this alleged provider who would provide for you if Allah withheld His provision and kept it from you? The provider exists only in the hearers' claim. The question does not ask the listener to go and find one; it asks him to notice that there is none.",
            "bn": "মুয়াসসার ৬৭:২০ ও ৬৭:২১ একসঙ্গে ব্যাখ্যা করে। এ আয়াতের ব্যাখ্যায় সে একটা মাত্র শব্দ জুড়ে দেয়, আর তাতেই সুরটা ধরা পড়ে: মান হাযার রাযিকুল মাযঊম, কে এই কথিত রিযকদাতা, যে তোমাদের রিযক দেবে যদি আল্লাহ তাঁর রিযক আটকে রাখেন আর তোমাদের কাছ থেকে তা ফিরিয়ে নেন? সেই রিযকদাতার অস্তিত্ব কেবল শ্রোতাদের দাবিতে। প্রশ্নটা তাকে খুঁজে আনতে বলে না। বলে, খেয়াল করলেই বোঝা যায়, তেমন কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Food, Benefit or Rain",
          "bn": "খাবার, উপকার, নাকি বৃষ্টি"
        },
        "p": [
          {
            "en": "What is the rizq that could be withheld? The commentators answer at different widths. At-Tabari makes it the daily table: am man hadha alladhi yut'imukum wa-yasqikum wa-ya'ti bi-aqwatikum, or who is this who would feed you, give you drink and bring you your staple foods, if He held back from you the provision He provides. In his paraphrase the verse is about the meal itself, and about who would set it in front of you.",
            "bn": "কোন রিযক আটকে যেতে পারে? তাফসীরকারেরা উত্তর দেন ভিন্ন ভিন্ন পরিসরে। তাবারী একে রোজকার খাবারের সঙ্গে বাঁধেন: আম মান হাযাল্লাযী ইউত্বইমুকুম ওয়া ইয়াসকীকুম ওয়া ইয়া'তী বিআকওয়াতিকুম। অর্থাৎ কে সে, যে তোমাদের খাওয়াবে, পান করাবে, তোমাদের নিত্যদিনের খাদ্য এনে দেবে, যদি তিনি তাঁর দেওয়া রিযক তোমাদের কাছ থেকে আটকে রাখেন? তাবারীর ব্যাখ্যায় আয়াতের কথা খাবারটা নিয়েই, আর সে খাবার আপনার সামনে কে রাখবে তা নিয়ে।"
          },
          {
            "en": "Al-Qurtubi widens it: yu'tikum manafi' ad-dunya, who gives you the benefits of this world. He then records a second view with qila, it has been said: the rain, from your gods. On that reading the question is pointed: if Allah held back the rain, would the gods you worship send it? Al-Baghawi takes the rain line without the qila: who would provide you the rain if Allah withheld it from you?",
            "bn": "কুরতুবী পরিসরটা বড় করেন: ইউ'তীকুম মানাফি'আদ দুনিয়া, যে তোমাদের দুনিয়ার উপকারী জিনিসগুলো দেয়। এরপর তিনি 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে আরেকটি মত উল্লেখ করেন: বৃষ্টি, তোমাদের দেবতাদের পক্ষ থেকে। এ পাঠে প্রশ্নটা আরও ধারালো। আল্লাহ যদি বৃষ্টি থামিয়ে দেন, তোমাদের উপাস্যরা কি তা নামাতে পারবে? বাগাভী 'কীলা' ছাড়াই বৃষ্টির ব্যাখ্যা নেন: আল্লাহ যদি তোমাদের থেকে বৃষ্টি আটকে রাখেন, কে তোমাদের বৃষ্টি দেবে?"
          },
          {
            "en": "As-Sa'di goes widest of all: ar-rizqu kulluhu min Allah, provision, all of it, is from Allah. The rain reading is therefore one named gloss among several, held by al-Baghawi and recorded by al-Qurtubi as a view, and not the verse's only sense. Every gloss keeps the same shape: the thing withheld is something the hearers cannot produce, and the One who withholds it is the only One who gives it.",
            "bn": "সা'দী সবচেয়ে বড় পরিসর নেন: আর-রিযকু কুল্লুহু মিনাল্লাহ, রিযক পুরোটাই আল্লাহর কাছ থেকে। তাই বৃষ্টির ব্যাখ্যা কয়েকটি ব্যাখ্যার একটি মাত্র। বাগাভী তা গ্রহণ করেন, কুরতুবী একটি মত হিসেবে উল্লেখ করেন। আয়াতের একমাত্র অর্থ এটি নয়। তবে সব ব্যাখ্যার কাঠামো একই। যা আটকে যায়, শ্রোতারা নিজেরা তা তৈরি করতে পারে না। আর যিনি আটকান, তিনিই একমাত্র দাতা।"
          }
        ]
      },
      {
        "h": {
          "en": "If He Holds It Back",
          "bn": "তিনি যদি থামিয়ে দেন"
        },
        "p": [
          {
            "en": "In amsaka rizqah: if He held back His provision. Al-Qurtubi pauses on the clause only to name its subject: amsaka, meaning Allah the Exalted. The others fill it with pictures of loss. Ibn Kathir: man hadha alladhi idha qata'a Allahu rizqahu 'ankum yarzuqukum ba'dah, who is this who, if Allah cut off His provision from you, would provide for you after that? The Muyassar pairs two verbs, amsaka and mana'a: if Allah held back His provision and kept it from you.",
            "bn": "ইন আমসাকা রিযকাহ: যদি তিনি তাঁর রিযক আটকে দেন। কুরতুবী এখানে থামেন শুধু কর্তা চিনিয়ে দিতে: আমসাকা, অর্থাৎ মহান আল্লাহ। বাকিরা অংশটিকে হারানোর ছবি দিয়ে ভরে তোলেন। ইবন কাসীর লেখেন: মান হাযাল্লাযী ইযা কাত্বা'আল্লাহু রিযকাহু আনকুম ইয়ারযুকুকুম বা'দাহ, আল্লাহ যদি তোমাদের রিযক কেটে দেন, তারপর কে তোমাদের রিযক দেবে? মুয়াসসার দুটি ক্রিয়া পাশাপাশি রাখে, আমসাকা ও মানা'আ: আল্লাহ যদি তাঁর রিযক আটকে রাখেন আর তোমাদের তা থেকে বঞ্চিত করেন।"
          },
          {
            "en": "As-Sa'di turns the condition into a question about sending: fa-law amsaka 'ankum rizqahu fa-man alladhi yursiluhu lakum, if He held His provision back from you, who would send it to you? He then gives the reason no one could: al-khalqu la yaqdiruna 'ala rizqi anfusihim, fa-kayfa bi-ghayrihim, creatures have no power to provide for themselves, so how could they provide for others? Whatever people hand on to each other, they first received.",
            "bn": "সা'দী শর্তটাকে পাঠানোর প্রশ্নে রূপ দেন: ফালাও আমসাকা আনকুম রিযকাহু ফামানিল্লাযী ইউরসিলুহু লাকুম, তিনি যদি তোমাদের থেকে তাঁর রিযক আটকে রাখেন, তবে কে তা তোমাদের কাছে পাঠাবে? কেউ যে পারবে না, তার কারণও তিনি বলেন: আল-খালকু লা ইয়াকদিরূনা আলা রিযকি আনফুসিহিম, ফাকাইফা বিগাইরিহিম। সৃষ্টিজীব নিজেদের রিযক জোগাতেই অক্ষম, অন্যের রিযক জোগাবে কীভাবে? মানুষ একে অন্যের হাতে যা তুলে দেয়, তা আগে নিজে পেয়েছে।"
          },
          {
            "en": "The surah has already shown this provision from the giving side. 67:15 told the hearers to walk among its slopes and eat of His provision, rizqihi, the same word with the same pronoun. 67:21 imagines that provision held back. The surah closes, in 67:30, on a single sharper case of the same condition, the water of a well sinking out of reach; that verse has its own article, and its image is not retold here.",
            "bn": "এর আগে সূরা এই রিযককে দেখিয়েছে দানের দিক থেকে। ৬৭:১৫ শ্রোতাদের বলেছিল যমীনের বুকে চলাফেরা করতে আর তাঁর রিযক থেকে খেতে। সেখানেও শব্দটা রিযকিহী, একই শব্দ, একই সর্বনাম। ৬৭:২১ কল্পনা করে সেই রিযক আটকে গেছে। সূরার শেষ আয়াত ৬৭:৩০ একই শর্তের আরও তীক্ষ্ণ একটি দৃষ্টান্তে শেষ হয়: কূপের পানি নেমে যায় নাগালের বাইরে। সে আয়াতের নিজস্ব প্রবন্ধ আছে, তার ছবি এখানে আবার বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer They Already Had",
          "bn": "যে উত্তর তাদের জানাই ছিল"
        },
        "p": [
          {
            "en": "The question works only because the hearers did not dispute the answer, and Ibn Kathir says so. After paraphrasing the verse he draws the conclusion: la ahada yu'ti wa-yamna'u wa-yakhluqu wa-yarzuqu wa-yansuru illa Allah, no one gives, withholds, creates, provides and helps except Allah, alone, with no partner. Then he adds: wa-hum ya'lamuna dhalik, wa-ma'a hadha ya'buduna ghayrah, they know that, and yet they worship others than Him. On his reading the verse tells them nothing new. It holds their own knowledge up against their worship.",
            "bn": "প্রশ্নটা কাজ করে কারণ শ্রোতারা উত্তর নিয়ে বিতর্ক করত না, আর ইবন কাসীর ঠিক এ কথাই বলেন। আয়াতের ব্যাখ্যার পর তিনি সিদ্ধান্ত টানেন: লা আহাদা ইউ'তী ওয়া ইয়ামনা'উ ওয়া ইয়াখলুকু ওয়া ইয়ারযুকু ওয়া ইয়ানসুরু ইল্লাল্লাহ। দেওয়া, না দেওয়া, সৃষ্টি করা, রিযক দেওয়া আর সাহায্য করা, এর কোনোটাই আল্লাহ ছাড়া কেউ করে না। তিনি একা, তাঁর কোনো শরীক নেই। তারপর যোগ করেন: ওয়া হুম ইয়া'লামূনা যালিক, ওয়া মা'আ হাযা ইয়া'বুদূনা গাইরাহ। তারা এটা জানে, তবু তাঁকে ছেড়ে অন্যের ইবাদত করে। তাঁর পাঠে আয়াত তাদের নতুন কিছু জানায় না। তাদের নিজেদের জ্ঞানকেই তাদের ইবাদতের সামনে দাঁড় করিয়ে দেয়।"
          },
          {
            "en": "As-Sa'di draws the same line through two names. Ar-Razzaq al-Mun'im, the Provider, the Giver of blessings, from whom alone any blessing reaches His servants, is the one who deserves to be singled out in worship: an yufrada bil-'ibada. The argument runs from provision to worship in a single step. Whoever is the only source of what sustains you is the only one to whom worship is owed. Help in 67:20 and provision in 67:21 were both things the hearers had spread among others.",
            "bn": "সা'দী একই সিদ্ধান্তে পৌঁছান দুটি নামের ভেতর দিয়ে। আর-রাযযাক আল-মুন'ইম, রিযকদাতা, নিয়ামতদাতা, বান্দার কাছে যত নিয়ামত পৌঁছায় সবই একমাত্র যাঁর কাছ থেকে, ইবাদতে এককভাবে তিনিই প্রাপ্য: আন ইউফরাদা বিল ইবাদাহ। যুক্তিটা রিযক থেকে ইবাদতে যায় এক লাফে। যিনি একাই আপনার বেঁচে থাকার উৎস, ইবাদতের হকদারও কেবল তিনি। ৬৭:২০-এর সাহায্য আর ৬৭:২১-এর রিযক, দুটোকেই শ্রোতারা ভাগ করে দিয়েছিল অন্যদের মধ্যে।"
          },
          {
            "en": "Neither commentator treats the question as a request for information. Both read its answer as already in the hearers' hands, which is why the verse does not stop to give it. None of the tafsirs fetched for this verse attaches a hadith to it; the commentators work from its words alone. Here the verse moves straight on to the word bal, rather, and to what the hearers do with an answer they already have.",
            "bn": "দুই তাফসীরকারের কেউই প্রশ্নটাকে তথ্য জানতে চাওয়া হিসেবে পড়েন না। দুজনের পাঠেই উত্তরটা শ্রোতাদের হাতেই আছে, তাই আয়াত থেমে উত্তর দেয় না। এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরে এর সঙ্গে যুক্ত কোনো হাদীস নেই। তাফসীরকারেরা কাজ করেন আয়াতের শব্দ থেকেই। এখানে আয়াত সোজা চলে যায় 'বাল', অর্থাৎ 'বরং' শব্দে, আর জানা উত্তর নিয়ে শ্রোতারা কী করে সেদিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lajju: Pressing On Regardless",
          "bn": "লাজ্জূ: থামতে না জানা"
        },
        "p": [
          {
            "en": "Bal lajju fi 'utuwwin wa-nufur: rather, they have persisted in insolence and aversion. The verb lajju carries the weight. At-Tabari glosses it tamadaw, they went on and on. Al-Qurtubi gives two verbs, tamadaw wa-asarru, they went on and they insisted. Ibn Kathir and as-Sa'di both write istamarru, they continued, and Ibn Kathir names what they continued in: tughyanihim wa-ifkihim wa-dalalihim, their transgression, their lying and their misguidance. The Muyassar uses the same verb: the disbelievers continued in their transgression and their misguidance.",
            "bn": "বাল লাজ্জূ ফী উতুওয়্যিওঁ ওয়া নুফূর: বরং তারা অহমিকা ও অনীহায় গোঁ ধরে আছে। পুরো ভার বহন করে লাজ্জূ ক্রিয়াটি। তাবারী এর অর্থ করেন তামাদাও, তারা চলতেই থাকল। কুরতুবী দুটি ক্রিয়া দেন, তামাদাও ওয়া আসাররূ: তারা চলতেই থাকল, আর জেদ ধরে রইল। ইবন কাসীর ও সা'দী দুজনেই লেখেন ইসতামাররূ, তারা অব্যাহত রাখল। ইবন কাসীর বলেও দেন কীসে: তুগইয়ানিহিম ওয়া ইফকিহিম ওয়া দালালিহিম, তাদের সীমালঙ্ঘন, মিথ্যাচার আর গোমরাহিতে। মুয়াসসারও একই ক্রিয়া ব্যবহার করে: কাফিররা তাদের সীমালঙ্ঘন আর গোমরাহিতে অটল রইল।"
          },
          {
            "en": "None of these glosses describes a single refusal. Each describes a direction kept up over time. Al-Baghawi folds the verb into its object and glosses lajju fi 'utuww as tamadin fi-d-dalal, going on and on in misguidance. The question was asked, the answer was known, and the hearers kept on. The fault the verse names is persistence, not ignorance.",
            "bn": "এসব ব্যাখ্যার কোনোটাই একবারের প্রত্যাখ্যানের কথা বলে না। প্রতিটি বলে সময় ধরে টিকে থাকা একটা দিকের কথা। বাগাভী ক্রিয়া আর তার পরের শব্দকে এক করে লাজ্জূ ফী উতুওয়্যের অর্থ করেন তামাদিন ফিদ দালাল, গোমরাহিতে চলতেই থাকা। প্রশ্ন করা হয়েছে, উত্তরও জানা, তবু শ্রোতারা থামেনি। আয়াত যে দোষের নাম নেয় তা অজ্ঞতা নয়, অটল থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "'Utuww and Nufur, Unpacked",
          "bn": "উতুওয়্য আর নুফূরের ভেতরে"
        },
        "p": [
          {
            "en": "Two nouns describe what they persisted in. At-Tabari keeps them together: tughyan, nufur 'an al-haqq, wa-stikbar, transgression, aversion from the truth, and arrogance. Al-Qurtubi divides them: 'utuww is tughyan, transgression, and nufur is aversion from the truth. Al-Baghawi glosses nufur as taba'ud min al-haqq, keeping far from the truth. Ibn Kathir reads the pair as mu'anada wa-stikbar wa-nufur 'ala adbarihim 'an al-haqq: stubborn opposition, arrogance, and turning tail away from the truth. His closing clause says what that looks like: they do not listen to it and do not follow it.",
            "bn": "কীসে তারা অটল রইল, তা বলে দুটি বিশেষ্য। তাবারী দুটিকে একসঙ্গে রাখেন: তুগইয়ান, নুফূর আনিল হাক্ক, ওয়াসতিকবার, অর্থাৎ সীমালঙ্ঘন, সত্য থেকে বিমুখতা আর অহংকার। কুরতুবী আলাদা করেন: উতুওয়্য মানে তুগইয়ান, সীমালঙ্ঘন, আর নুফূর মানে সত্য থেকে বিমুখতা। বাগাভী নুফূরের অর্থ করেন তাবাউদ মিনাল হাক্ক, সত্য থেকে দূরে সরে থাকা। ইবন কাসীর জোড়াটিকে পড়েন মু'আনাদা, ইসতিকবার আর নুফূর আলা আদবারিহিম আনিল হাক্ক হিসেবে: জেদি বিরোধিতা, অহংকার আর সত্যের দিকে পিঠ ফিরিয়ে পালানো। তাঁর শেষ বাক্য বলে দেয় বাস্তবে এর চেহারা কেমন: তারা সত্যের কথা শোনে না, তা মানেও না।"
          },
          {
            "en": "As-Sa'di's two glosses are the most bodily. 'Utuww is qaswa wa-'adam lin lil-haqq, hardness and no softening towards the truth. Nufur is shurud 'an al-haqq, bolting away from the truth. One is a hardness that stays where it is and will not yield; the other is a flight that will not stay to listen. Between them they cover two ways of meeting the truth without receiving it: standing stiff against it, and running from it.",
            "bn": "সা'দীর দুটি ব্যাখ্যা সবচেয়ে বেশি শরীরী। উতুওয়্য হলো কাসওয়া ওয়া আদামু লীনিন লিল হাক্ক, কঠোরতা আর সত্যের প্রতি নরম না হওয়া। নুফূর হলো শুরূদ আনিল হাক্ক, সত্য থেকে ছুটে পালানো। একটা হলো এমন কাঠিন্য যা জায়গা ছাড়ে না, নতিও স্বীকার করে না। অন্যটা এমন পলায়ন যা শোনার জন্য দাঁড়ায় না। দুটো মিলে সত্যের মুখোমুখি হয়েও তা গ্রহণ না করার দুই পথ: শক্ত হয়ে তার বিরুদ্ধে দাঁড়িয়ে থাকা, অথবা তার কাছ থেকে পালিয়ে যাওয়া।"
          },
          {
            "en": "Two early voices compress the phrase into one word each, and at-Tabari reports both with his chains. From Ibn 'Abbas: fi dalal, in misguidance. From Mujahid: kufur, ungrateful denial; al-Baghawi relays the same word from Mujahid. Read beside the question about provision, the two words fit together: one names where the persistence leads, the other what it amounts to, a refusal to acknowledge the Giver. Ma'arif al-Qur'an puts it plainly: they obstinately persist in insolence and deviation from the Truth.",
            "bn": "প্রথম যুগের দুজন এ অংশকে একটা করে শব্দে গুটিয়ে আনেন, আর তাবারী দুটিই সনদসহ উল্লেখ করেন। ইবন আব্বাস (রাঃ) থেকে: ফী দালাল, গোমরাহিতে। মুজাহিদ থেকে: কুফূর, অকৃতজ্ঞ অস্বীকার। বাগাভীও মুজাহিদ থেকে একই শব্দ বর্ণনা করেন। রিযকের প্রশ্নের পাশে রাখলে শব্দ দুটি একে অন্যের পরিপূরক। একটি বলে এই অটলতা কোথায় নিয়ে যায়, অন্যটি বলে আসলে তা কী: দাতাকে স্বীকার করতে অস্বীকৃতি। মাআরিফুল কুরআন সোজা ভাষায় বলে: তারা জেদ করে ঔদ্ধত্য আর সত্য থেকে বিচ্যুতিতে লেগে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed, Then Described",
          "bn": "সম্বোধন থেকে বর্ণনায়"
        },
        "p": [
          {
            "en": "The verse changes its grammatical person halfway through. The question speaks to the hearers: yarzuqukum, who would provide for you. The close speaks about them: bal lajju, rather they have persisted. Those who were addressed become those described. Ma'arif al-Qur'an reads the last sentence as expressing the unbelievers' sad state of affairs: they neither consider the signs of Allah nor pay heed to other people's good advice.",
            "bn": "আয়াতের মাঝপথে পুরুষ বদলে যায়। প্রশ্নটা শ্রোতাদের সরাসরি বলে: ইয়ারযুকুকুম, কে তোমাদের রিযক দেবে। শেষ অংশ বলে তাদের সম্পর্কে: বাল লাজ্জূ, বরং তারা গোঁ ধরে আছে। যাদের সম্বোধন করা হচ্ছিল, তারাই এখন বর্ণনার বিষয়। মাআরিফুল কুরআনের মতে শেষ বাক্যটি কাফিরদের দুরবস্থার ছবি। তারা আল্লাহর নিদর্শন নিয়ে ভাবে না, অন্যের ভালো উপদেশেও কান দেয় না।"
          },
          {
            "en": "The next verse, 67:22, sets a picture beside this report: one who walks fallen on his face against one who walks upright on a straight path. That verse has its own commentary and is not explained here. It is enough to see that the surah moves from the hearers' persistence straight to two ways of walking, and that 67:23 then turns back to the gifts of hearing, sight and hearts, and to how little thanks is given for them.",
            "bn": "পরের আয়াত ৬৭:২২ এই বিবরণের পাশে একটা ছবি রাখে: যে উপুড় হয়ে মুখের ভরে চলে, আর যে সোজা হয়ে সরল পথে চলে। সে আয়াতের নিজস্ব ব্যাখ্যা আছে, এখানে তা খোলা হচ্ছে না। শুধু এটুকু লক্ষ করার মতো যে সূরা শ্রোতাদের অটলতা থেকে সোজা চলে যায় হাঁটার দুই ধরনে। তারপর ৬৭:২৩ আবার ফিরে আসে শোনা, দেখা আর অন্তঃকরণের দানে, আর সেগুলোর জন্য কত সামান্য শোকর আদায় হয় সেই কথায়।"
          },
          {
            "en": "This needs saying plainly. The verse describes what at-Tabari and Ibn Kathir say it describes: the Quraysh who associated partners with Allah, and idolaters who sought help and provision from others than Him, persisting against a truth they knew. It licenses nothing against any living person or community. It does not tell a reader which of his neighbours is in 'utuww and nufur, and no one is entitled to turn its words into a verdict on someone else.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। তাবারী ও ইবন কাসীর যাদের কথা বলেন, আয়াত তাদেরই বর্ণনা দেয়: কুরাইশের সেই লোকেরা যারা আল্লাহর সঙ্গে শরীক করত, আর সেই মূর্তিপূজকেরা যারা তাঁকে ছেড়ে অন্যের কাছে সাহায্য ও রিযক চাইত, আর জানা সত্যের বিরুদ্ধে অটল ছিল। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীদের কে উতুওয়্য আর নুফূরে আছে, তা আয়াত পাঠককে বলে দেয় না। এর শব্দকে অন্য কারও বিরুদ্ধে রায় বানানোর অধিকার কারও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed Daily, Asked Daily",
          "bn": "রোজ খাওয়া, রোজ প্রশ্ন"
        },
        "p": [
          {
            "en": "For a believer, the first half of the verse is a matter of attention. Every meal, every cup of water, every one of the benefits of this world, in al-Qurtubi's phrase, comes from a source the eater cannot command. Being reminded that it could be held back is less a threat than a correction of how one eats: as one who is fed, not as one who feeds himself. The question once put to the Quraysh can still be asked quietly at any table: who brought this, and who could have stopped it?",
            "bn": "একজন মুমিনের কাছে আয়াতের প্রথম অংশ মনোযোগের ব্যাপার। প্রতিটি খাবার, প্রতি গ্লাস পানি, কুরতুবীর ভাষায় দুনিয়ার প্রতিটি উপকার, আসে এমন উৎস থেকে যার উপর খাওয়ার মানুষটির কোনো হুকুম চলে না। তা আটকে যেতে পারে, এই কথা মনে করিয়ে দেওয়া যতটা হুমকি, তার চেয়ে বেশি খাওয়ার ধরন শুধরে দেওয়া। আপনি খান এমন একজন হিসেবে যাকে খাওয়ানো হচ্ছে, নিজেকে নিজে খাওয়াচ্ছেন এমন কেউ হিসেবে নয়। কুরাইশকে যে প্রশ্ন করা হয়েছিল, আজও যেকোনো দস্তরখানে চুপচাপ তা করা যায়: এটা কে এনে দিল, আর কে চাইলে থামিয়ে দিতে পারতেন?"
          },
          {
            "en": "The second half is the harder mirror. As-Sa'di's two glosses describe responses that no single people owns: a heart that will not soften to the truth, and a mind that bolts before the truth has finished speaking. A reader who knows that Allah alone provides may still meet a reminder with hardness, or turn from good advice before hearing it out. The verse invites the opposite: to let a known truth soften the heart, and to stay and listen while it speaks.",
            "bn": "দ্বিতীয় অংশ আরও কঠিন আয়না। সা'দীর দুটি ব্যাখ্যা এমন আচরণের কথা বলে যা কোনো এক জাতির একার নয়: এমন হৃদয় যা সত্যের সামনে নরম হয় না, আর এমন মন যা সত্যের কথা শেষ হওয়ার আগেই ছুটে পালায়। যে পাঠক জানেন যে কেবল আল্লাহই রিযক দেন, তিনিও উপদেশের জবাব দিতে পারেন কাঠিন্য দিয়ে, কিংবা ভালো পরামর্শ পুরো না শুনেই মুখ ফেরাতে পারেন। আয়াত ডাকে উল্টো পথে: জানা সত্য যেন হৃদয়কে নরম করে, আর সত্য যখন কথা বলে তখন যেন দাঁড়িয়ে শোনা হয়।"
          }
        ]
      }
    ]
  },
  "67:22": {
    "sections": [
      {
        "h": {
          "en": "Two Walkers, One Question",
          "bn": "দুই পথিক, এক প্রশ্ন"
        },
        "p": [
          {
            "en": "A-fa-man yamshi mukibban 'ala wajhihi ahda, am-man yamshi sawiyyan 'ala siratin mustaqim: is one who walks fallen on his face better guided, or one who walks upright on a straight path? 67:20 asked who could be an army for the hearers apart from the Most Merciful, and 67:21 asked who could feed them. 67:21 then closed on people pressing on in insolence and aversion. Now a third question puts a scene in front of them.",
            "bn": "আফামান ইয়ামশী মুকিব্বান আলা ওয়াজহিহী আহদা, আম্মান ইয়ামশী সাওয়িয়্যান আলা সিরাতিম মুসতাকীম: যে উপুড় হয়ে মুখের ভরে চলে সে কি বেশি সঠিক পথে, নাকি যে সোজা হয়ে সরল পথে চলে? ৬৭:২০ জানতে চেয়েছিল, দয়াময় ছাড়া কে শ্রোতাদের সৈন্য হয়ে দাঁড়াবে। ৬৭:২১ জানতে চেয়েছিল, কে তাদের খাওয়াবে। তারপর ৬৭:২১ থেমেছিল এমন লোকদের কথায়, যারা অহমিকা ও অনীহায় গোঁ ধরে আছে। এবার তৃতীয় প্রশ্নটি তাদের চোখের সামনে একটা দৃশ্য রাখে।"
          },
          {
            "en": "Walking has already come up in this surah. 67:15 said that Allah made the earth tame, so walk among its slopes, and 67:19 turned the hearers' eyes up to the birds. Here the verb yamshi, he walks, comes twice in one sentence, and one of the two walkers is not looking anywhere at all. The next verse, 67:23, names hearing, sight and hearts as gifts that receive little thanks. This thread is our own observation.",
            "bn": "হাঁটার কথা এ সূরায় আগেও এসেছে। ৬৭:১৫ বলেছে, আল্লাহ যমীনকে তোমাদের বশে দিয়েছেন, তাই তার বুকে চলাফেরা করো। ৬৭:১৯ শ্রোতাদের চোখ তুলে দিয়েছে পাখিদের দিকে। আর এখানে ইয়ামশী, সে চলে, এক বাক্যে দুইবার এসেছে, অথচ দুই পথিকের একজন কোনো দিকেই তাকাচ্ছে না। পরের আয়াত ৬৭:২৩ শোনা, দেখা আর অন্তরের কথা বলে, যে দানগুলোর শোকর খুব কমই আদায় হয়। সূরাজুড়ে এই সুতোটা আমাদের নিজেদের চোখে পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Head Down, Road Unseen",
          "bn": "মাথা নিচু, পথ অদেখা"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains mukibban as munakkisan ra'sahu, hanging his head, so that he looks neither ahead of him, nor to his right, nor to his left. Such a man, he says, is never safe from stumbling and falling on his face. At-Tabari has the same directions: he does not see what is in front of him, or what is on his right and his left. The man is moving, and everything that could warn him lies outside his view.",
            "bn": "কুরতুবী মুকিব্বান শব্দের অর্থ করেন মুনাক্কিসান রা'সাহু, মাথা ঝুঁকিয়ে রাখা। সে সামনে তাকায় না, ডানে তাকায় না, বাঁয়েও না। এমন মানুষ, কুরতুবী বলেন, হোঁচট খাওয়া আর মুখ থুবড়ে পড়া থেকে কখনো নিরাপদ নয়। তাবারীও একই দিকগুলোর কথা বলেন: তার সামনে কী আছে সে দেখে না, ডানে আর বাঁয়ে কী আছে তা-ও না। মানুষটা চলছে, অথচ যা কিছু তাকে সাবধান করতে পারত, সবই তার নজরের বাইরে।"
          },
          {
            "en": "Ibn Kathir describes a man who walks bent over and not level, who does not know where he is heading or how to go: lost, bewildered, astray. Al-Baghawi calls him headlong in misguidance and ignorance. Set the two halves of the verse side by side, and the first lacks something. The second man walks 'ala sirat, on a path. The first walks 'ala wajhihi, on his face, and no road is mentioned for him. That contrast is our own reading.",
            "bn": "ইবন কাসীরের বর্ণনায় সে চলে কুঁজো হয়ে, সমান হয়ে নয়। কোথায় যাচ্ছে জানে না, কীভাবে যাবে তা-ও জানে না। সে পথহারা, দিশেহারা, বিভ্রান্ত। বাগাভী বলেন, সে গোমরাহি আর অজ্ঞতায় মাথা গুঁজে ছুটছে। আয়াতের দুই অংশ পাশাপাশি রাখলে প্রথমটায় একটা জিনিসের অভাব ধরা পড়ে। দ্বিতীয়জন চলে আলা সিরাত, পথের ওপর। প্রথমজন চলে আলা ওয়াজহিহী, নিজের মুখের ওপর, তার বেলায় কোনো পথের নামই নেই। শব্দের এই তফাতটুকু আমাদের নিজেদের পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Straight Walker, Straight Road",
          "bn": "সোজা মানুষ, সোজা রাস্তা"
        },
        "p": [
          {
            "en": "The other man walks sawiyyan. Ibn Kathir explains it as standing at full height, al-Qurtubi as balanced and looking ahead, to his right and to his left, and the Muyassar adds that he is safe. His road is described too. At-Tabari calls it a road with no crookedness in it, and Ibn Kathir calls it clear and plain. Mujahid, in at-Tabari's chain, explains the words as a truth that is straight, and al-Qurtubi names the straight path outright: it is Islam.",
            "bn": "অন্যজন চলে সাওয়িয়্যান। ইবন কাসীর বলেন, এর মানে পুরো উচ্চতায় সোজা হয়ে। কুরতুবীর কথায় সে ভারসাম্য রেখে চলে, সামনে, ডানে আর বাঁয়ে তাকিয়ে। মুয়াসসার যোগ করে, সে নিরাপদ। তার রাস্তারও বর্ণনা আছে। তাবারীর ভাষায় সে রাস্তায় কোনো বক্রতা নেই, ইবন কাসীরের ভাষায় তা পরিষ্কার ও স্পষ্ট। তাবারীর সনদে মুজাহিদ কথাটির ব্যাখ্যা করেন সোজা সত্য বলে। আর কুরতুবী সরল পথের নামটাই বলে দেন: তা ইসলাম।"
          },
          {
            "en": "Then Ibn Kathir adds a short remark that holds the whole picture: he is straight in himself, and his road is straight. Two things are needed, then, and either can be missing. A sincere person can follow a road that leads elsewhere. Another can stand on the right road and walk it crookedly, with one eye on people's praise. The examples are ours. In 1:6 we ask for the road, guide us to the straight path, and a person can ask in the same breath to be made straight upon it.",
            "bn": "এরপর ইবন কাসীর ছোট্ট একটি কথা যোগ করেন, গোটা ছবিটা তাতে ধরা পড়ে: সে নিজেও সোজা, তার রাস্তাও সোজা। তাহলে দরকার দুটি জিনিস, আর যেকোনোটার অভাব হতে পারে। কেউ আন্তরিক, কিন্তু যে রাস্তা ধরেছে তা অন্য কোথাও যায়। আবার কেউ ঠিক রাস্তাতেই আছে, কিন্তু চলছে বাঁকা হয়ে, এক চোখ মানুষের প্রশংসার দিকে রেখে। উদাহরণগুলো আমাদের। ১:৬ আয়াতে আমরা রাস্তাটা চাই, আমাদের সরল পথ দেখান। সেই সঙ্গেই চাওয়া যায়, সে পথে আমাকেও সোজা রাখুন।"
          },
          {
            "en": "The question itself is which of the two is ahda, better guided. At-Tabari opens the word up as firmer in keeping straight on the road, and better guided to it. A man with his face to the ground may cover a great distance and still be unable to say whether it has brought him any nearer to where he needs to be. That last thought is ours.",
            "bn": "আসল প্রশ্ন হলো, দুজনের মধ্যে কে আহদা, কে বেশি সঠিক পথে। তাবারী শব্দটি খুলে বলেন: কে রাস্তায় বেশি অবিচল, আর কে রাস্তাটা বেশি ভালো করে পেয়েছে। মাটির দিকে মুখ করেও মানুষ অনেক দূর চলে যেতে পারে। কিন্তু যেখানে পৌঁছানো দরকার, এতটা হেঁটে তার একটুও কাছে আসা গেল কি না, সে বলতে পারবে না। শেষের ভাবনাটুকু আমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb That Needs No Object",
          "bn": "যে ক্রিয়ার কর্ম লাগে না"
        },
        "p": [
          {
            "en": "Mukibban comes from akabba, and both at-Tabari and al-Qurtubi stop at its form. Arabic says akabba fulanun 'ala wajhihi, so-and-so went down on his face, with an added letter at the front and no object after it. When the action falls on someone else, the letter drops away: kabbahu llahu li-wajhihi, Allah threw him on his face. At-Tabari supports the first form with a line of the poet al-A'sha.",
            "bn": "মুকিব্বান এসেছে আকাব্বা থেকে। তাবারী আর কুরতুবী দুজনেই এর গঠন নিয়ে কথা বলেন। আরবিতে বলা হয় আকাব্বা ফুলানুন আলা ওয়াজহিহী, অমুক মুখের ওপর উপুড় হলো। শুরুতে একটা বাড়তি হরফ থাকে, আর পরে কোনো কর্ম লাগে না। কাজটা অন্যের ওপর গিয়ে পড়লে হরফটা ঝরে যায়: কাব্বাহুল্লাহু লিওয়াজহিহী, আল্লাহ তাকে মুখের ওপর ফেললেন। প্রথম রূপের পক্ষে তাবারী কবি আল-আ'শার একটি পঙ্‌ক্তি আনেন।"
          },
          {
            "en": "The other form appears in 27:90, where faces are flung into the Fire, and the reflection on that verse looks at the pair. Here the man is bent over, and the verse names nobody who bent him. Qatadah uses this same verb to explain the figure: akabba 'ala ma'asi llah, he bent himself over acts of disobedience to Allah in this world. In that sentence the posture is something the man took up. Grammar alone would not prove it, but Qatadah's explanation says it.",
            "bn": "অন্য রূপটি আছে ২৭:৯০ আয়াতে, যেখানে মুখগুলো আগুনে ছুড়ে ফেলা হয়। সেই আয়াতের আলোচনায় দুই রূপের কথাই আছে। এখানে মানুষটা ঝুঁকে আছে, কিন্তু কে তাকে ঝুঁকিয়ে দিল, আয়াত এমন কারও নাম নেয় না। কাতাদা ছবিটা বোঝাতে এই ক্রিয়াই ব্যবহার করেন: আকাব্বা আলা মাআসিল্লাহ, দুনিয়ায় সে আল্লাহর নাফরমানির ওপর ঝুঁকে পড়েছিল। এ বাক্যে ভঙ্গিটা তার নিজের বেছে নেওয়া। শুধু ব্যাকরণ দিয়ে তা প্রমাণ হয় না, তবে কাতাদার ব্যাখ্যা সে কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "This World, the Next, or Both",
          "bn": "এ দুনিয়ার কথা, না আখিরাতের?"
        },
        "p": [
          {
            "en": "When does this walking happen? At-Tabari records two views. The first, which he gives as agreeing with his own explanation, takes it as a likeness for misguidance and guidance. Ibn 'Abbas (RA) says: is he who walks in misguidance better guided, or he who walks guided? Mujahid reads the face-down walk as being in misguidance, and ad-Dahhak says Allah struck a likeness for the disbeliever and the believer. Al-Qurtubi relays from Ibn 'Abbas (RA) the words: this is in the world. As-Sa'di and the Muyassar explain it along the same line.",
            "bn": "এই চলা কখনকার? তাবারী দুটি মত উল্লেখ করেন। প্রথমটি তিনি আনেন নিজের ব্যাখ্যার সঙ্গে মিল রেখে: এ হলো গোমরাহি আর হেদায়েতের দৃষ্টান্ত। ইবন আব্বাস (রাঃ) বলেন, যে গোমরাহিতে চলে সে বেশি সঠিক পথে, নাকি যে হেদায়েত পেয়ে চলে সে? মুজাহিদের কাছে মুখের ভরে চলা মানে গোমরাহিতে থাকা। দাহহাক বলেন, আল্লাহ কাফির আর মুমিনের দৃষ্টান্ত দিয়েছেন। কুরতুবী ইবন আব্বাস (রাঃ) থেকে এ কথাটুকু আনেন: এটা দুনিয়ার ব্যাপার। সা'দী আর মুয়াসসারের ব্যাখ্যাও এই ধারায়।"
          },
          {
            "en": "Others, at-Tabari says, took it to mean the Day of Resurrection. This is Qatadah's view: the disbeliever bent over acts of disobedience to Allah in this world, so Allah gathers him on his face on that Day, while the believer worked in obedience to Allah and is gathered upon that obedience. Al-Baghawi relays from him that the believer walks upright on the Day of Resurrection. 25:34 also speaks of people gathered on their faces, and 54:48 of people dragged on them. In Qatadah's reading, the walk seen on that Day was first practised here.",
            "bn": "তাবারী বলেন, অন্যরা একে ক্বিয়ামতের দিনের কথা ধরেছেন। এটা কাতাদার মত। কাফির দুনিয়ায় আল্লাহর নাফরমানির ওপর ঝুঁকে ছিল, তাই সেদিন আল্লাহ তাকে মুখের ভরে একত্র করবেন। আর মুমিন আল্লাহর আনুগত্যে কাজ করেছে, তাকে একত্র করা হবে সেই আনুগত্যের ওপরেই। বাগাভী তাঁর থেকেই বর্ণনা করেন, ক্বিয়ামতের দিন মুমিন সোজা হয়ে চলবে। মুখের ভরে একত্র করার কথা কুরআন ২৫:৩৪ আয়াতেও বলেছে, আর মুখের ভরে টেনে নেওয়ার কথা ৫৪:৪৮ আয়াতে। কাতাদার ব্যাখ্যায় সেদিনের চলার অভ্যাসটা গড়ে উঠেছিল এখানেই।"
          },
          {
            "en": "Ibn Kathir joins the two views: this is their likeness in the world, and so they will be in the Hereafter. The believer is gathered walking upright on a straight path that opens onto the wide Garden, the disbeliever walking on his face to the Fire; here he quotes 37:22 and 37:23. He also cites the hadith of Anas (RA), found in al-Bukhari (4760) and Muslim (2806), about Allah's power to make people walk on their faces. The reflection on 17:97 gives it in full. These commentaries attach no other hadith to the verse.",
            "bn": "ইবন কাসীর দুটি মতকে জুড়ে দেন: দুনিয়ায় এ-ই তাদের দৃষ্টান্ত, আখিরাতেও তারা এমনই হবে। মুমিন সোজা হয়ে সরল পথে চলবে, সে পথ গিয়ে মিলবে প্রশস্ত জান্নাতে। আর কাফির মুখের ভরে চলবে আগুনের দিকে। এখানে তিনি ৩৭:২২ ও ৩৭:২৩ উদ্ধৃত করেন। তিনি আনাস (রাঃ)-এর হাদিসও আনেন, যা আছে বুখারী (৪৭৬০) ও মুসলিমে (২৮০৬)। তার বিষয়, মানুষকে মুখের ভরে চালানোর ক্ষমতা আল্লাহর আছে। পুরো হাদিসটি আছে ১৭:৯৭ আয়াতের আলোচনায়। এ তাফসীরগুলো আয়াতটির সঙ্গে আর কোনো হাদিস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Did It Mean Particular Men?",
          "bn": "নির্দিষ্ট কেউ, নাকি সবাই"
        },
        "p": [
          {
            "en": "Al-Qurtubi also passes on names. Ibn 'Abbas (RA) and al-Kalbi are reported to have said that the one on his face is Abu Jahl and the upright one is the Messenger of Allah ﷺ. Others said the upright one is Abu Bakr (RA), or Hamzah (RA), or 'Ammar ibn Yasir (RA), and 'Ikrimah's name stands beside the last. He then records the view that the verse is general, for any disbeliever and any believer. At-Tabari, as-Sa'di and Ibn Kathir name nobody here, and this page does not settle it.",
            "bn": "কুরতুবী কয়েকটি নামও উল্লেখ করেন। ইবন আব্বাস (রাঃ) ও কালবী থেকে বর্ণিত, মুখের ভরে চলা লোকটি আবু জাহল, আর সোজা হয়ে চলা মানুষটি আল্লাহর রাসূল ﷺ। কেউ বলেছেন, সোজা মানুষটি আবু বকর (রাঃ), কেউ বলেছেন হামযা (রাঃ), কেউ বলেছেন আম্মার ইবন ইয়াসির (রাঃ)। শেষ নামটির পাশে আছে ইকরিমার নাম। এরপর তিনি এ মতও আনেন যে আয়াতটি সাধারণ, যেকোনো কাফির আর যেকোনো মুমিনের কথা। তাবারী, সা'দী আর ইবন কাসীর এখানে কারও নাম নেননি। এ আলোচনাও কোনো একটিকে বেছে নেয় না।"
          },
          {
            "en": "The general view and as-Sa'di's comment picture the lost man differently from within. In the first, as al-Qurtubi gives it, he does not know whether he is on truth or on falsehood. In as-Sa'di's, his heart has been turned over, so that truth has become falsehood to him, and falsehood truth. The first man is unsure of his road. The other is sure, and wrong. Walking further will not tell either of them. Setting the two side by side is our own step.",
            "bn": "পথহারা মানুষটার ভেতরের ছবি সাধারণ মতটিতে একরকম, সা'দীর কথায় আরেকরকম। কুরতুবী যেভাবে প্রথমটি আনেন, তাতে সে জানেই না সে হকের ওপর আছে, না বাতিলের ওপর। সা'দীর ব্যাখ্যায় তার অন্তর উল্টে গেছে। হক তার কাছে হয়ে গেছে বাতিল, আর বাতিল হয়ে গেছে হক। একজন নিজের রাস্তা নিয়ে অনিশ্চিত। অন্যজন নিশ্চিত, কিন্তু ভুল। আরও খানিকটা হাঁটলেও দুজনের কেউ তা টের পাবে না। দুটিকে পাশাপাশি রাখার কাজটা আমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "Settled at a Glance",
          "bn": "একবার তাকালেই উত্তর মেলে"
        },
        "p": [
          {
            "en": "As-Sa'di begins from the question itself, which of the two men is better guided, and describes the second in three steps: he knows the truth, he prefers it, and he acts on it, walking the straight path in his words, his deeds and all his states. Knowing comes first, yet it is not the walk. Between knowing and doing stands preferring, which we might put as wanting the truth more than whatever it will cost.",
            "bn": "সা'দী শুরু করেন মূল প্রশ্ন দিয়েই: দুজনের কে বেশি সঠিক পথে? দ্বিতীয়জনের বর্ণনা তিনি দেন তিনটি ধাপে। সে হক জানে, হককে প্রাধান্য দেয়, আর সে অনুযায়ী আমল করে। কথায়, কাজে, সব অবস্থায় সে সরল পথে চলে। জানা আসে সবার আগে, কিন্তু জানা মানেই চলা নয়। জানা আর করার মাঝখানে আছে প্রাধান্য দেওয়া। আমাদের ভাষায় বললে, সত্যের জন্য যা ছাড়তে হবে, তার চেয়ে সত্যকে বেশি চাওয়া।"
          },
          {
            "en": "The verse gives no answer, and as-Sa'di's comment shows why a listener hardly needs one: merely by looking at the state of these two men, the difference between them is known, and who is guided and who astray. Then he adds a sentence that reaches far beyond this verse: states are a greater witness than words. 6:122 puts a like question, about light and darkness, and 39:24 leaves its second half unsaid. Here both halves are spoken, and only the answer is left to us.",
            "bn": "আয়াত নিজে উত্তর দেয় না। সা'দীর কথা থেকে বোঝা যায়, শ্রোতার তা তেমন দরকারও হয় না। এ দুজনের অবস্থার দিকে শুধু তাকালেই তফাত ধরা পড়ে, কে হেদায়েত পেয়েছে আর কে পথ হারিয়েছে তা-ও জানা হয়ে যায়। এরপর তিনি এমন একটি কথা বলেন, যা এ আয়াত ছাড়িয়ে বহুদূর যায়: মুখের কথার চেয়ে অবস্থাই বড় সাক্ষী। ৬:১২২ আয়াতেও এমন প্রশ্ন আছে, আলো আর অন্ধকার নিয়ে। ৩৯:২৪ আয়াতে প্রশ্নের দ্বিতীয় অর্ধেক উহ্য। এখানে দুই অর্ধেকই বলা হয়েছে, শুধু উত্তরটা আমাদের ওপর ছেড়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "No Verdict on Any Body",
          "bn": "কারও শরীর নিয়ে রায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The picture is about the heart, not about legs or eyes. Upright here is not praise for a healthy body, and the man on his face is not a person who is blind or who cannot walk. The explanations quoted above describe someone who does not look at his road and does not know where it goes. As-Sa'di's three steps, knowing the truth, preferring it and acting on it, ask for no particular body. Someone who has never taken a step can be walking upright on this path, and a strong walker can be far from it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ ছবি অন্তরের, পা বা চোখের নয়। এখানে সোজা হয়ে চলা মানে সুস্থ শরীরের প্রশংসা নয়। আর যে মুখের ভরে চলছে, সে এমন কেউ নয় যিনি চোখে দেখেন না বা হাঁটতে পারেন না। উপরের ব্যাখ্যাগুলোতে সে এমন একজন, যে নিজের রাস্তার দিকে তাকায় না, রাস্তা কোথায় যায় তা-ও জানে না। সা'দীর তিনটি ধাপ, হক জানা, তাকে প্রাধান্য দেওয়া আর সে অনুযায়ী আমল করা, এর জন্য বিশেষ কোনো শরীর লাগে না। যিনি জীবনে এক কদমও হাঁটেননি, তিনিও এ পথে সোজা হয়ে চলতে পারেন। আর যার পায়ে খুব জোর, সে থাকতে পারে এ পথ থেকে অনেক দূরে।"
          },
          {
            "en": "3:191 praises those who remember Allah standing, sitting and on their sides. The link to this verse is ours, but it guards the reading: whoever prays from a chair or a bed is not, for that reason, the man on his face. The reflections on 11:24 and 16:76 say the same about sight, hearing and speech. No one may use this verse to pity, mock or measure a person who moves with a wheelchair, a stick or another's arm. What we owe such a person is respect, and a way in that they can use.",
            "bn": "৩:১৯১ তাঁদের প্রশংসা করে, যাঁরা দাঁড়িয়ে, বসে আর শুয়ে আল্লাহকে স্মরণ করেন। এ আয়াতের সঙ্গে এই যোগটা আমাদের, তবে এতে ভুল বোঝার পথ বন্ধ হয়। যিনি চেয়ারে বসে বা বিছানায় শুয়ে নামাজ পড়েন, সে কারণে তিনি মুখের ভরে চলা মানুষটি নন। দেখা, শোনা আর কথা বলা নিয়ে একই কথা আছে ১১:২৪ ও ১৬:৭৬ আয়াতের আলোচনায়। যিনি হুইলচেয়ারে, লাঠিতে বা অন্যের হাত ধরে চলেন, এ আয়াত দিয়ে তাঁকে করুণা করা, বিদ্রূপ করা বা মাপার অধিকার কারও নেই। আমাদের কাছে তাঁর পাওনা সম্মান, আর এমন প্রবেশপথ যা তিনি ব্যবহার করতে পারেন।"
          },
          {
            "en": "Nor does the verse license anything against any living person or community. The commentaries read it as a likeness for the disbeliever and the believer, and it hands the listener no list of living names. Nobody alive has reached the end of his road, and whoever is looking down today may lift his head tomorrow. No one is entitled to point at a neighbour, a relative or another people and say: there goes the man on his face. The question is first of all for the person who hears it.",
            "bn": "জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধেও এ আয়াত কোনো কিছুর অনুমতি দেয় না। তাফসীরগুলো একে কাফির আর মুমিনের দৃষ্টান্ত হিসেবে পড়ে, কিন্তু শ্রোতার হাতে জীবিত মানুষের কোনো তালিকা তুলে দেয় না। যারা বেঁচে আছে, তাদের কারও পথই এখনো শেষ হয়নি। আজ যার মাথা নিচু, কাল সে মাথা তুলতে পারে। কোনো প্রতিবেশী, আত্মীয় বা অন্য জনগোষ্ঠীর দিকে আঙুল তুলে কেউ বলতে পারে না, ওই যাচ্ছে মুখের ভরে চলা লোকটা। প্রশ্নটা সবার আগে তার জন্য, যে তা শোনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lifting My Own Head",
          "bn": "নিজের মাথাটা তোলা"
        },
        "p": [
          {
            "en": "So the use of the verse is to ask about my own walk. A day can be full of movement, work, errands, talk and scrolling, without the head being lifted once to ask where it is all going. The man in the picture is walking too, and walking can feel like proof that all is well. The directions al-Qurtubi and at-Tabari name make a simple check. What lies ahead if I carry on like this? What is on my right and my left that I have stopped noticing?",
            "bn": "তাহলে এ আয়াতের কাজ হলো আমার নিজের চলা নিয়ে প্রশ্ন তোলা। কাজ, দৌড়ঝাঁপ, কথাবার্তা আর মোবাইলে চোখ রেখে গোটা দিন কেটে যেতে পারে, অথচ সব মিলিয়ে কোথায় যাচ্ছি তা দেখতে একবারও মাথা তোলা হয় না। ছবির মানুষটাও কিন্তু চলছে, আর চলতে থাকলেই মনে হয় সব ঠিক আছে। কুরতুবী আর তাবারী যে দিকগুলোর নাম নেন, তা দিয়ে সহজেই নিজেকে যাচাই করা যায়। এভাবে চললে সামনে কী আছে? আমার ডানে আর বাঁয়ে কী আছে, যা আর চোখেই পড়ে না?"
          },
          {
            "en": "Ibn Kathir's remark gives the second check. Is the road straight, meaning is this what Allah has asked for, or only what everyone around me does? And am I straight on it, the same in private as in company? As-Sa'di would look for the answer in my state, not in my claims. Lifting the head can begin with one truth I already know and have not yet preferred, one act this week that follows it, and 1:6 recited slowly, by someone who knows he needs the road.",
            "bn": "দ্বিতীয় যাচাইটা আসে ইবন কাসীরের কথা থেকে। রাস্তাটা কি সোজা? মানে, এটা কি আল্লাহ চেয়েছেন, নাকি আশপাশের সবাই করে বলেই আমিও করি? আর সে রাস্তায় আমি নিজে কি সোজা, একা থাকলে যেমন, মানুষের সামনেও তেমন? সা'দীর কথা মানলে উত্তর খুঁজতে হবে আমার অবস্থায়, মুখের দাবিতে নয়। মাথা তোলার শুরুটা হতে পারে এমন একটি সত্য দিয়ে, যা জানি কিন্তু এখনো প্রাধান্য দিইনি। এ সপ্তাহে সে অনুযায়ী একটি কাজ। আর ১:৬ আয়াতটি ধীরে ধীরে পড়া, এমন মানুষের মতো যে জানে পথটা তার দরকার।"
          }
        ]
      }
    ]
  },
  "67:24": {
    "sections": [
      {
        "h": {
          "en": "Say It a Second Time",
          "bn": "দ্বিতীয়বার 'বলে দাও'"
        },
        "p": [
          {
            "en": "Al-Mulk is drawing its argument to a close. Verse 67:23 has just told the Prophet ﷺ to say: it is He who produced you and made for you hearing, vision and hearts; little are you grateful. Verse 67:24 opens with the very same words, qul huwa alladhi, say, it is He who, and then turns from what a person carries inside him to where people stand on the earth. It is eight words in Arabic, two clauses joined by and: one looks back at something already done, the other forward to something still to come.",
            "bn": "সূরা মুলক তার যুক্তির শেষ প্রান্তে পৌঁছে গেছে। ৬৭:২৩ আয়াতে আল্লাহ নবী ﷺ-কে বলতে বলেছেন: তিনিই তোমাদেরকে সৃষ্টি করেছেন, তোমাদের দিয়েছেন শোনার ও দেখার শক্তি আর অন্তঃকরণ, তোমরা শোকর করো খুব কমই। ৬৭:২৪ শুরু হয় হুবহু সেই শব্দগুলো দিয়ে: কুল হুয়াল্লাযী, বলে দাও, তিনিই সেই সত্তা যিনি। তারপর দৃষ্টি সরে যায় মানুষের ভেতরের ক্ষমতা থেকে পৃথিবীর বুকে মানুষের অবস্থানের দিকে। আরবিতে আয়াতটিতে শব্দ আছে আটটি। 'আর' দিয়ে জোড়া দুটি অংশ। একটি পেছনে তাকায়, যা ঘটে গেছে তার দিকে। অন্যটি সামনে, যা এখনো আসেনি তার দিকে।"
          },
          {
            "en": "At-Tabari reads the opening as a command to the Prophet ﷺ: say, O Muhammad, Allah is the one who did this. Al-Muyassar puts it the same way, say to them, O Messenger, and since its gloss on 67:23 addresses the deniers directly, the you here is first of all those who had turned away. The verse describes the people it was first said to; it licenses no verdict on any living person or community. Every reader is spread on the earth and will be gathered, so each takes it first as a reminder to himself. Verse 67:25 records their reply.",
            "bn": "তাবারী শুরুটাকে পড়েন নবী ﷺ-এর প্রতি আদেশ হিসেবে: হে মুহাম্মাদ, বলে দাও, আল্লাহই সেই সত্তা যিনি এ কাজ করেছেন। মুয়াসসারও একই কথা বলে: হে রাসূল, তাদের বলে দাও। আগের আয়াত, ৬৭:২৩-এর ব্যাখ্যায় মুয়াসসার সরাসরি অবিশ্বাসীদের সম্বোধন করেছে, তাই এখানকার 'তোমরা' প্রথমত তারাই, যারা মুখ ফিরিয়ে নিয়েছিল। আয়াতটি যাদের উদ্দেশে প্রথম বলা হয়েছিল, তাদের কথাই বলে। আজকের কোনো মানুষ বা সম্প্রদায় সম্পর্কে রায় দেওয়ার অনুমতি এ আয়াত দেয় না। প্রত্যেক পাঠককেই পৃথিবীতে ছড়িয়ে রাখা হয়েছে, প্রত্যেককেই সমবেত করা হবে। তাই পাঠক একে আগে নিজের জন্য স্মরণ হিসেবে নেন। তাদের জবাব এসেছে ৬৭:২৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dhara'a: Made, or Spread Out?",
          "bn": "যারাআ: সৃষ্টি, নাকি ছড়িয়ে দেওয়া?"
        },
        "p": [
          {
            "en": "Everything turns on the verb dhara'akum. Al-Qurtubi records two readings and names an authority for each. The first: He created you in the earth, which he attributes to Ibn 'Abbas (RA). The second, introduced with it is said: He spread you out in it and dispersed you over its surface, which he attributes to Ibn Shajara. At-Tabari, without naming a source, gives the first sense: Allah who created you in the earth. Two meanings sit inside one word, and the commentators do not all choose the same one.",
            "bn": "পুরো আয়াত ঘুরছে একটি ক্রিয়াকে ঘিরে: যারাআকুম। কুরতুবী এর দুটি অর্থ উল্লেখ করেন, আর প্রত্যেকটির সঙ্গে একজনের নাম দেন। প্রথম অর্থ: তিনি তোমাদেরকে পৃথিবীতে সৃষ্টি করেছেন। এ কথা তিনি ইবন আব্বাস (রাঃ)-এর বলে উল্লেখ করেন। দ্বিতীয় অর্থটি আনেন 'বলা হয়েছে' দিয়ে: তিনি তোমাদেরকে পৃথিবীতে ছড়িয়ে দিয়েছেন, এর পিঠে বিক্ষিপ্ত করেছেন। এটি ইবন শাজারার কথা। তাবারী কোনো সূত্রের নাম না নিয়ে প্রথম অর্থটিই দেন: আল্লাহ, যিনি তোমাদেরকে পৃথিবীতে সৃষ্টি করেছেন। এক শব্দের ভেতর দুই অর্থ, আর তাফসীরকারেরা সবাই একটাই বেছে নেননি।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di read it the second way. Ibn Kathir: He spread you and dispersed you through the regions of the earth and its far sides. As-Sa'di: He spread you through its regions. Al-Muyassar does not choose; it joins the two: Allah is the one who created you and spread you in the earth. The disagreement is kept here as the sources keep it. Whether the word names the act of bringing into being or the act of dispersal, both are the work of the One the verse points to, and both readings stand in the commentaries.",
            "bn": "ইবন কাসীর ও সা'দী দ্বিতীয় অর্থে পড়েন। ইবন কাসীরের ভাষায়: তিনি তোমাদেরকে পৃথিবীর নানা অঞ্চলে ও প্রান্তে ছড়িয়ে দিয়েছেন, বিস্তৃত করেছেন। সা'দী বলেন: তিনি তোমাদেরকে এর নানা অঞ্চলে ছড়িয়ে দিয়েছেন। মুয়াসসার কোনো একটা বেছে নেয় না, দুটোকে একসঙ্গে রাখে: আল্লাহই তোমাদেরকে সৃষ্টি করেছেন এবং পৃথিবীতে ছড়িয়ে দিয়েছেন। মতভেদটা এখানে তেমনই থাকল, যেমন সূত্রগুলো রেখেছে। শব্দটি অস্তিত্বে আনার কথা বলুক বা ছড়িয়ে দেওয়ার, দুটি কাজই সেই সত্তার, যাঁর দিকে আয়াতটি ইশারা করছে। আর দুটি অর্থই তাফসীরের পাতায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Tongues, One Maker",
          "bn": "ভাষা অনেক, স্রষ্টা এক"
        },
        "p": [
          {
            "en": "Ibn Kathir does not leave the spreading abstract. He fills it with what differs between people: you were spread through the earth with your tongues differing in your languages, and your colours, your features, your shapes and your forms. The list is his, not the verse's, but it is a fair picture of what the eye meets. No two regions speak alike or look alike, and yet the verse gathers all that difference under a single subject: huwa, He. The variety is not presented as an accident of geography. It is something that was done, and done by One.",
            "bn": "ইবন কাসীর ছড়িয়ে দেওয়ার কথাটাকে বিমূর্ত রাখেন না। মানুষে মানুষে যা আলাদা, তা দিয়ে তিনি ছবিটা ভরে দেন: তোমাদের ছড়িয়ে দেওয়া হয়েছে পৃথিবীতে, তোমাদের মুখের ভাষা আলাদা, গায়ের রং আলাদা, চেহারা, গড়ন আর আকৃতিও আলাদা। তালিকাটা তাঁর, আয়াতের নয়। তবে চোখ যা দেখে, তার সঙ্গে মিলে যায়। দুই অঞ্চলের মানুষ একভাবে কথা বলে না, দেখতেও একরকম নয়। তবু আয়াতটি এত বৈচিত্র্যকে রাখে একটিমাত্র কর্তার অধীনে: হুয়া, তিনি। এ বৈচিত্র্য ভূগোলের দুর্ঘটনা হিসেবে আসেনি। কাজটা করা হয়েছে, আর করেছেন একজনই।"
          },
          {
            "en": "That reading carries a quiet discipline. A person meeting a face, a speech or a colour unlike his own is meeting, on this verse's account, another part of the same dispersal that placed him where he is. The verse makes no ranking among the dispersed and says nothing of nations or borders; it speaks only of the Maker and the gathering. What it asks of the reader is the habit of seeing difference as handiwork, and of remembering that every one of these varied people is heading to the same assembly.",
            "bn": "এ পাঠ চুপচাপ একটা শৃঙ্খলা শেখায়। নিজের থেকে আলাদা চেহারা, ভাষা বা রঙের কারও সামনে দাঁড়ালে, এই আয়াতের হিসেবে আপনি সেই একই বিস্তারের আরেকটা অংশের সামনে দাঁড়িয়েছেন, যে বিস্তার আপনাকেও আপনার জায়গায় বসিয়েছে। ছড়িয়ে থাকা মানুষদের মধ্যে আয়াতটি কোনো উঁচু-নিচু সাজায় না, জাতি বা সীমানার কথাও তোলে না। এর কথা শুধু স্রষ্টা আর সমাবেশ নিয়ে। পাঠকের কাছে এর চাওয়া একটা অভ্যাস: ভিন্নতাকে তাঁর হাতের কাজ হিসেবে দেখা, আর মনে রাখা যে এই নানা রকম মানুষের প্রত্যেকে একই সমাবেশের দিকে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Housed, Then Given Orders",
          "bn": "বসতি দিলেন, দিলেন আদেশও"
        },
        "p": [
          {
            "en": "As-Sa'di adds a step the others do not spell out. After spreading you through the earth's regions, he says, He settled you in its corners, and commanded you and forbade you, and bestowed on you blessings from which you benefit; then after that He will gather you for the Day of Resurrection. In his reading the spreading is not a scattering into nothing. People are housed, given a charge, and given what they need, and only then does the verse reach its second clause.",
            "bn": "সা'দী এমন একটা ধাপ যোগ করেন, যা অন্যেরা খুলে বলেননি। পৃথিবীর নানা অঞ্চলে ছড়িয়ে দেওয়ার পর, তিনি বলেন, আল্লাহ তোমাদেরকে এর প্রান্তে প্রান্তে বসতি দিয়েছেন, তোমাদের আদেশ করেছেন, নিষেধ করেছেন, আর এমন সব নিয়ামত দিয়েছেন যা থেকে তোমরা উপকার পাও। এরপর কিয়ামতের দিনের জন্য তিনি তোমাদের সমবেত করবেন। তাঁর পাঠে ছড়িয়ে দেওয়া মানে শূন্যে ছিটিয়ে দেওয়া নয়। মানুষকে ঘর দেওয়া হয়েছে, দায়িত্ব দেওয়া হয়েছে, প্রয়োজনের জিনিসও দেওয়া হয়েছে। তারপরই আয়াত পৌঁছায় তার দ্বিতীয় অংশে।"
          },
          {
            "en": "That sequence turns a fact of geography into a trust. A person did not choose the land of his birth, nor, often, the place his work later took him, but on as-Sa'di's account he was settled there with commands and prohibitions and with blessings to use. The question the verse leaves, read this way, is not why I was placed here but what I am doing with the place. The gathering in the second clause is where that question is finally answered.",
            "bn": "এই ধারাবাহিকতা ভূগোলের একটা তথ্যকে আমানতে বদলে দেয়। কোন দেশে জন্ম হবে, মানুষ তা বেছে নেয়নি। পরে কাজের টানে কোথায় গিয়ে থাকবে, তাও অনেক সময় তার হাতে থাকে না। কিন্তু সা'দীর ব্যাখ্যায়, যেখানেই থাকুক, তাকে সেখানে বসানো হয়েছে আদেশ-নিষেধ আর ভোগ করার মতো নিয়ামতসহ। এভাবে পড়লে আয়াতটি যে প্রশ্ন রেখে যায়, তা এই নয় যে আমাকে এখানে কেন রাখা হলো। প্রশ্নটা হলো, এই জায়গা নিয়ে আমি কী করছি। দ্বিতীয় অংশের সমাবেশেই সে প্রশ্নের শেষ জবাব মিলবে।"
          }
        ]
      },
      {
        "h": {
          "en": "To Him Comes First",
          "bn": "আগে আসে 'তাঁরই কাছে'"
        },
        "p": [
          {
            "en": "The second clause is wa ilayhi tuhsharun. In the Arabic, ilayhi, to Him, stands before the verb, and al-Muyassar renders it with an added word: to Him alone you will be gathered. The verb says you will be gathered, not you will go; people do not walk to this assembly by their own plan, they are brought to it. At-Tabari explains it in two steps: to Allah you will be gathered, and you will be brought together from your graves to the standing-place of the reckoning. On his account the gathering starts from the graves.",
            "bn": "দ্বিতীয় অংশটি হলো ওয়া ইলাইহি তুহশারূন। আরবিতে 'ইলাইহি', তাঁর কাছে, শব্দটি ক্রিয়ার আগে বসেছে। মুয়াসসার অর্থ করতে গিয়ে একটি শব্দ যোগ করে: কেবল তাঁরই কাছে তোমাদের সমবেত করা হবে। ক্রিয়াটি বলে 'তোমাদের জড়ো করা হবে', 'তোমরা যাবে' বলে না। মানুষ নিজের পরিকল্পনায় এই সমাবেশে হেঁটে যায় না, তাদের সেখানে আনা হয়। তাবারী দুই ধাপে ব্যাখ্যা করেন: আল্লাহর কাছেই তোমাদের সমবেত করা হবে, কবর থেকে তোমাদের একত্র করে আনা হবে হিসাবের জন্য দাঁড়ানোর জায়গায়। তাঁর বর্ণনায় সমাবেশ শুরু হয় কবর থেকে।"
          },
          {
            "en": "Earlier in the surah, 67:15 closed on a related phrase, wa ilayhi n-nushur, to Him is the raising, after a verse about walking the earth's shoulders and eating from His provision. Here the word is a different one, a word of gathering, and it follows a word of spreading. The surah has now twice told its listeners that the road out across the earth leads back to Him: once in the language of rising, and once in the language of being brought together from wherever they went.",
            "bn": "সূরার আগের দিকে ৬৭:১৫ আয়াত শেষ হয়েছিল কাছাকাছি একটি বাক্যে: ওয়া ইলাইহিন নুশূর, তাঁর কাছেই পুনরুত্থান। সেখানে আগে ছিল পৃথিবীর কাঁধে চলাফেরা আর তাঁর রিযক খাওয়ার কথা। এখানে শব্দটা ভিন্ন, জড়ো করার শব্দ, আর তা আসে ছড়িয়ে দেওয়ার শব্দের পরে। সূরাটি তার শ্রোতাদের এভাবে দুবার জানিয়ে দিল যে পৃথিবীজুড়ে বেরিয়ে যাওয়া পথ ফিরে আসে তাঁরই কাছে। একবার উঠে দাঁড়ানোর ভাষায়, আরেকবার যে যেখানে গেছে সেখান থেকে একত্র হওয়ার ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "As He Scattered, He Gathers",
          "bn": "যেমন ছড়ালেন, তেমনই জড়ো করবেন"
        },
        "p": [
          {
            "en": "Ibn Kathir sees the hinge of the verse here. Wa ilayhi tuhsharun, he says, means you will be brought together after this separation and dispersal: He gathers you as He scattered you, and He brings you back as He began you. In his reading the two clauses form one argument. The power that sent people out to every region is the same power that will collect them, and the first act is the evidence for the second. Al-Muyassar makes the same link: to Him alone you will be gathered after this scattering, for the reckoning and the recompense.",
            "bn": "ইবন কাসীর আয়াতের কবজাটা দেখেন এখানেই। ওয়া ইলাইহি তুহশারূনের অর্থ, তিনি বলেন, এই বিচ্ছেদ আর বিক্ষিপ্ততার পর তোমাদের একত্র করা হবে। যেভাবে তিনি তোমাদের ছড়িয়ে দিয়েছেন, সেভাবেই জড়ো করবেন। যেভাবে প্রথমবার শুরু করেছেন, সেভাবেই ফিরিয়ে আনবেন। তাঁর পাঠে দুই অংশ মিলে একটাই যুক্তি। যে ক্ষমতা মানুষকে প্রতিটি অঞ্চলে পাঠিয়েছে, সেই ক্ষমতাই তাদের কুড়িয়ে আনবে। প্রথম কাজটিই দ্বিতীয়টির প্রমাণ। মুয়াসসারও একই সুতো ধরে: এই ছড়িয়ে পড়ার পর হিসাব ও প্রতিদানের জন্য কেবল তাঁরই কাছে তোমাদের জড়ো করা হবে।"
          },
          {
            "en": "This is also why the verse sits where it does. Ibn Kathir, moving on to 67:25, takes the deniers' question, when is this promise, to be asking when this gathering after separation will come. The verse has already laid the ground for an answer, even though the timing is withheld; 67:26 says that knowledge is with Allah alone. Whoever accepts that he was spread across the earth by Someone has, in that very admission, already granted that the same Someone can bring him back.",
            "bn": "আয়াতটি ঠিক এই জায়গায় কেন বসেছে, তাও এখান থেকে বোঝা যায়। ইবন কাসীর ৬৭:২৫-এ গিয়ে অবিশ্বাসীদের প্রশ্ন, এই প্রতিশ্রুতি কবে, পড়েন এভাবে: বিচ্ছেদের পর যে সমাবেশের খবর দিচ্ছ, তা কবে ঘটবে? সময়টা গোপন রাখা হলেও জবাবের ভিত্তি আয়াতটি আগেই দিয়ে রেখেছে। ৬৭:২৬ বলে, সে জ্ঞান কেবল আল্লাহর কাছে। যে মানুষ মেনে নেয় যে কেউ একজন তাকে পৃথিবীতে ছড়িয়ে দিয়েছেন, সে এই স্বীকারোক্তির ভেতরেই মেনে নিয়েছে যে সেই একজন তাকে ফিরিয়েও আনতে পারেন।"
          },
          {
            "en": "For the reader, the argument is meant to be felt as well as followed. Scattering looks permanent from inside it: families divided by distance, people buried in places no one now visits, peoples who never met. The verse treats all of that as one half of a single movement. Nothing that was spread is lost to the One who spread it, and no distance between people is a distance from Him. Those who lie far apart on the earth will stand together at the reckoning.",
            "bn": "পাঠকের জন্য যুক্তিটা শুধু বোঝার নয়, অনুভব করারও। ভেতর থেকে দেখলে বিক্ষিপ্ততাকে চিরস্থায়ী মনে হয়: দূরত্বে ভাগ হয়ে যাওয়া পরিবার, এমন জায়গায় দাফন হওয়া মানুষ যেখানে আর কেউ যায় না, কখনো দেখা না হওয়া নানা জাতি। আয়াতটি এ সবকিছুকে একটিমাত্র চলার অর্ধেক হিসেবে দেখে। যিনি ছড়িয়েছেন, তাঁর কাছ থেকে ছড়ানো কিছুই হারিয়ে যায় না। মানুষে মানুষে যত দূরত্বই থাকুক, তাঁর থেকে কেউ দূরে নয়। পৃথিবীতে যারা বহু দূরে দূরে শুয়ে আছে, হিসাবের দিন তারা একসঙ্গে দাঁড়াবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Gathering With a Purpose",
          "bn": "উদ্দেশ্য নিয়ে সমাবেশ"
        },
        "p": [
          {
            "en": "The commentators also say why people are gathered. Al-Qurtubi glosses the clause with a purpose: you are gathered so that He may repay each one for his deed. Al-Muyassar names the same two ends, the reckoning and the recompense, and at-Tabari names the place, the standing for the reckoning. As-Sa'di simply names the day: the Day of Resurrection. The gathering is not a reunion for its own sake. It is the occasion on which what was done in the places people were spread to is weighed.",
            "bn": "কেন জড়ো করা হবে, সে কথাও তাফসীরকারেরা বলেন। কুরতুবী অংশটির ব্যাখ্যায় উদ্দেশ্য জুড়ে দেন: তোমাদের সমবেত করা হবে, যাতে তিনি প্রত্যেককে তার আমলের প্রতিদান দেন। মুয়াসসার একই দুই লক্ষ্যের নাম নেয়, হিসাব আর প্রতিদান। তাবারী নাম নেন জায়গার, হিসাবের জন্য দাঁড়ানোর স্থান। সা'দী সোজা দিনটির নাম বলেন: কিয়ামতের দিন। এ সমাবেশ নিছক মিলনের জন্য নয়। যেসব জায়গায় মানুষকে ছড়িয়ে দেওয়া হয়েছিল, সেখানে তারা যা করেছে, তা মাপা হবে এই দিনে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none gives an occasion of revelation for it. The verse stands on its own words and its place in the surah. Its near twin is 23:79, which reads wa huwa alladhi dhara'akum fi l-ardi wa ilayhi tuhsharun, with and in place of say. The two verses keep the same pairing of spreading and gathering in two surahs, and in both it comes straight after a verse on hearing, sight and hearts.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, কোনো শানে নুযূলও দেয়নি। আয়াতটি দাঁড়িয়ে আছে নিজের শব্দ আর সূরার ভেতরে নিজের অবস্থানের উপর। এর প্রায় যমজ আয়াত ২৩:৭৯: ওয়া হুয়াল্লাযী যারাআকুম ফিল আরদি ওয়া ইলাইহি তুহশারূন। পার্থক্য শুধু এটুকু যে সেখানে 'বলে দাও'-এর জায়গায় আছে 'আর'। দুই সূরায় ছড়ানো আর জড়ো করার জোড়াটি একই রকম, আর দুই জায়গাতেই ঠিক আগের আয়াতে আছে শোনা, দেখা ও অন্তরের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Between Two Verbs",
          "bn": "দুই কাজের মাঝখানে বসবাস"
        },
        "p": [
          {
            "en": "The verse gives a life two fixed points and leaves the middle to the one living it. Behind him is a placing he did not choose: a land, a language, a face, a family. Ahead of him is a gathering he cannot avoid. As-Sa'di fills the middle with commands, prohibitions and blessings, and al-Qurtubi names what happens at the end: each is repaid for his deed. Between the two, the reader is asked to make of his place something he would be glad to bring to the assembly.",
            "bn": "আয়াতটি একটি জীবনকে দুটি স্থির বিন্দু দেয়, আর মাঝখানটা ছেড়ে দেয় যে বাঁচছে তার হাতে। পেছনে আছে এমন জায়গা, যা সে বেছে নেয়নি: দেশ, ভাষা, চেহারা, পরিবার। সামনে আছে এমন সমাবেশ, যা সে এড়াতে পারবে না। সা'দী মাঝখানটা ভরে দেন আদেশ, নিষেধ আর নিয়ামত দিয়ে। কুরতুবী বলে দেন শেষে কী হবে: প্রত্যেককে তার আমলের প্রতিদান দেওয়া হবে। এই দুইয়ের মাঝে পাঠকের কাছে চাওয়া হলো, নিজের জায়গাটাকে এমন কিছুতে পরিণত করা, যা নিয়ে সমাবেশে যেতে সে খুশি হবে।"
          },
          {
            "en": "Read that way, the verse speaks gently as well as sternly. No corner of the earth is too remote to lie within the reach of the One who placed a person there, and no exile, move or loss takes anyone outside His gathering. The same verse that warned its first hearers also steadies anyone who feels scattered: he was put where he is by Someone, and he is on his way back to Him. The fitting response is to live in one's place with thanks, obedience and readiness.",
            "bn": "এভাবে পড়লে আয়াতে সতর্কতার পাশাপাশি সান্ত্বনাও আছে। পৃথিবীর কোনো কোণ এত দূরে নয় যে, যিনি মানুষকে সেখানে রেখেছেন, তাঁর নাগালের বাইরে পড়ে। কোনো নির্বাসন, স্থানান্তর বা হারানো কাউকে তাঁর সমাবেশের বাইরে নিয়ে যায় না। যে আয়াত প্রথম শ্রোতাদের সতর্ক করেছিল, সেই আয়াতই নিজেকে ছিন্নভিন্ন মনে করা মানুষকে স্থির করে দেয়। কেউ একজন তাকে এখানে রেখেছেন, আর সে তাঁরই কাছে ফিরে চলেছে। তাই উপযুক্ত জবাব হলো, নিজের জায়গায় শোকর, আনুগত্য আর প্রস্তুতি নিয়ে বাঁচা।"
          }
        ]
      }
    ]
  },
  "67:26": {
    "sections": [
      {
        "h": {
          "en": "A Date Demanded as Proof",
          "bn": "প্রমাণ হিসেবে তারিখের দাবি"
        },
        "p": [
          {
            "en": "Verse 67:26 is a reply, and it cannot be read without the question it answers. In 67:25 they say: when is this promise, if you are truthful? Ibn Kathir places the speakers directly after the verse on the gathering. They are the disbelievers who reject the final return and doubt that it will really happen, and their question means: when will this gathering after separation, which you tell us about, take place? The surah has just said, in 67:24, that He spread them across the earth and that to Him they will be gathered.",
            "bn": "৬৭:২৬ আয়াতটি একটি জবাব। যে প্রশ্নের জবাব, সেটা না জেনে একে পড়া যায় না। ৬৭:২৫ আয়াতে তারা বলে: তোমরা সত্যবাদী হলে বল, এ ওয়াদা কবে? ইবন কাসীর প্রশ্নকারীদের চিনিয়ে দেন ঠিক সমবেত হওয়ার আয়াতের পরেই। এরা সেই কাফির, যারা শেষ প্রত্যাবর্তন অস্বীকার করে, আর তা আদৌ ঘটবে কি না তাতে সন্দেহ করে। তাদের প্রশ্নের মানে: ছড়িয়ে পড়ার পর আবার একত্র হওয়ার যে খবর তুমি দিচ্ছ, তা কবে ঘটবে? এর ঠিক আগে ৬৭:২৪ আয়াতে সূরা বলেছে, তিনিই তাদের যমীনে ছড়িয়ে দিয়েছেন, আর তাঁর কাছেই তাদের সমবেত করা হবে।"
          },
          {
            "en": "The commentators name the promise from slightly different angles. The Muyassar makes it the promise of the gathering, the Hashr, and hears the plural you of in kuntum as aimed at the believers: tell us its time, O believers, if you are truthful in what you claim. At-Tabari describes the askers as people urging the Prophet ﷺ to hasten the punishment and the coming of the Hour. As-Sa'di calls it the promise of recompense, al-jaza', which these stubborn opponents deny. Each reading points to the same Day from a different side.",
            "bn": "ওয়াদাটা কী, তাফসীরকারেরা তা বলেন একটু ভিন্ন ভিন্ন দিক থেকে। মুয়াসসারের মতে এটি হাশরের ওয়াদা। আর ইন কুনতুম, অর্থাৎ ‘তোমরা যদি’, এই বহুবচন সম্বোধন তার মতে মুমিনদের দিকে: হে মুমিনগণ, তোমাদের দাবিতে সত্যবাদী হলে এর সময়টা আমাদের জানাও। তাবারীর বর্ণনায় প্রশ্নকারীরা নবী ﷺ-কে তাগাদা দিচ্ছিল, শাস্তি আর কিয়ামত তাড়াতাড়ি এনে দেখাতে। সা'দী একে বলেন প্রতিদানের ওয়াদা, আল-জাযা, যা এই একগুঁয়ে বিরোধীরা অস্বীকার করে। প্রতিটি ব্যাখ্যা একই দিনটিকেই দেখায়, শুধু ভিন্ন ভিন্ন পাশ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Clauses, Both Narrowed",
          "bn": "দুই বাক্যে দুই সীমারেখা"
        },
        "p": [
          {
            "en": "The answer is nine Arabic words, opened by qul, say. The Prophet ﷺ is not left to compose a reply under pressure; the words are handed to him. Each of its two clauses opens with innama, the particle that narrows a statement to what follows it: the knowledge is with Allah, and with nobody else; I am a clear warner, and nothing beyond that. At-Tabari's paraphrase of the second clause shows the narrowing at work, since he renders it wa ma ana illa nadhir: I am nothing but a warner to you.",
            "bn": "জবাবটি আরবিতে নয়টি শব্দ, শুরু কুল দিয়ে, অর্থাৎ ‘বল’। চাপের মুখে নবী ﷺ-কে নিজে জবাব বানাতে হয়নি, কথাগুলো তাঁর হাতে তুলে দেওয়া হয়েছে। দুটি বাক্যের প্রতিটি শুরু হয়েছে ইন্নামা দিয়ে। এই অব্যয় কথাকে তার পরের অংশে সীমাবদ্ধ করে দেয়। জ্ঞান আল্লাহর কাছে, আর কারও কাছে নয়। আমি স্পষ্ট সতর্ককারী, এর বেশি কিছু নই। দ্বিতীয় বাক্যের ব্যাখ্যায় তাবারী লেখেন ওয়া মা আনা ইল্লা নাযীর: আমি তোমাদের জন্য সতর্ককারী ছাড়া আর কিছু নই। সীমাবদ্ধ করার অর্থটা তাঁর ব্যাখ্যাতেই স্পষ্ট হয়ে ওঠে।"
          },
          {
            "en": "The two clauses face each other. The first states what the Prophet ﷺ does not hold, and the second states what he does. One is a limit, the other a task, and the verse sets them side by side without apology. The question of 67:25 assumed that a messenger who could not name the day had no claim on anyone. The reply refuses that assumption. His claim never rested on naming the day; it rested on delivering the warning he had been given, and delivering it clearly.",
            "bn": "বাক্য দুটি যেন মুখোমুখি দাঁড়ানো। প্রথমটি বলে নবী ﷺ-এর কাছে কী নেই, দ্বিতীয়টি বলে কী আছে। একটি সীমা, অন্যটি দায়িত্ব। আয়াত দুটোকে পাশাপাশি রাখে, কোনো কৈফিয়ত ছাড়াই। ৬৭:২৫ আয়াতের প্রশ্নের পেছনে ধারণা ছিল, যে রাসূল দিনটির তারিখ বলতে পারেন না, তাঁর কথা মানার দায় কারও নেই। জবাব এই ধারণাটাই নাকচ করে দেয়। তাঁর দাবি কখনো তারিখ বলে দেওয়ার উপর দাঁড়িয়ে ছিল না। দাঁড়িয়ে ছিল তাঁকে দেওয়া সতর্কবাণী পৌঁছে দেওয়ার উপর, আর তা পরিষ্কার করে পৌঁছে দেওয়ার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-'Ilm: The Knowledge of When",
          "bn": "আল-ইলম: কবে, সেই জ্ঞান"
        },
        "p": [
          {
            "en": "The verse says al-'ilm, the knowledge, with the definite article and without naming its object. The commentators consulted here agree on what it refers to. At-Tabari: the knowledge of the Hour, and of when the Resurrection will take place, is with Allah, and none other than Him knows it. Al-Qurtubi: say to them, O Muhammad, the knowledge of the time of the Hour's coming is with Allah, and nobody else knows it. The Muyassar: knowledge of the time of the Hour is something Allah has reserved for Himself alone.",
            "bn": "আয়াতে আছে আল-ইলম, অর্থাৎ ‘সেই জ্ঞান’। নির্দিষ্টবাচক আল আছে, কিন্তু কিসের জ্ঞান তা বলা নেই। এখানে যেসব তাফসীর দেখা হয়েছে, সেগুলো এর অর্থে একমত। তাবারী বলেন, কিয়ামতের জ্ঞান, আর পুনরুত্থান কবে ঘটবে সে জ্ঞান আল্লাহর কাছে, তিনি ছাড়া কেউ তা জানে না। কুরতুবী বলেন, হে মুহাম্মাদ, তাদের বলে দাও, কিয়ামত সংঘটিত হওয়ার সময়ের জ্ঞান আল্লাহর কাছে, আর কেউ তা জানে না। মুয়াসসার বলে, কিয়ামতের সময়ের জ্ঞান আল্লাহ কেবল নিজের জন্যই রেখে দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir's wording adds a qualifier worth noticing. No one knows the time of it 'ala at-ta'yin, specifically and exactly, except Allah. The English abridgement renders this as: no one knows the time of the Day of Judgement exactly except Allah. What is withheld is the fixed moment. What is not withheld, as the next clause of his comment shows, is the fact of the Day itself, and that fact is exactly what the Prophet ﷺ was commanded to announce to the people asking.",
            "bn": "ইবন কাসীরের কথায় একটা ছোট শর্ত আছে, খেয়াল করার মতো। তিনি বলেন, আলাত তা'য়ীন, অর্থাৎ সুনির্দিষ্টভাবে এর সময় আল্লাহ ছাড়া কেউ জানে না। ইংরেজি সংক্ষেপেও একই কথা: বিচার দিবসের সময় ঠিক ঠিক আল্লাহ ছাড়া কেউ জানে না। গোপন রাখা হয়েছে নির্দিষ্ট মুহূর্তটি। কিন্তু দিনটি যে আসবে, সেই সত্য গোপন নয়। তাঁর মন্তব্যের পরের অংশেই তা দেখা যায়। আর এই সত্যটিই প্রশ্নকারীদের কাছে ঘোষণা করার আদেশ নবী ﷺ পেয়েছিলেন।"
          },
          {
            "en": "At-Tabari's framing is worth keeping in view as well. The askers in his reading were hastening two things, al-'adhab and qiyam as-sa'ah, the punishment and the rising of the Hour, and the answer covers both. Their haste, as the commentators describe it, came from denial and not from longing; as-Sa'di says they put the question takdhiban, to give the lie to the promise. The verse does not argue with the haste. It moves the question from the Messenger to Allah, who holds the answer.",
            "bn": "তাবারী প্রশ্নটাকে যেভাবে দেখেন, সেটাও মনে রাখার মতো। তাঁর পাঠে প্রশ্নকারীরা দুটি জিনিস তাড়াতাড়ি চাইছিল: আল-আযাব আর কিয়ামুস সা'আহ, অর্থাৎ শাস্তি আর কিয়ামতের আগমন। জবাবে দুটোরই উত্তর আছে। তাফসীরকারদের বর্ণনায় এই তাড়ার উৎস ছিল অস্বীকার, আকাঙ্ক্ষা নয়। সা'দী বলেন, তারা প্রশ্নটা করেছিল তাকযীবান, অর্থাৎ ওয়াদাটাকে মিথ্যা প্রতিপন্ন করতে। আয়াত এই তাড়াহুড়ার সঙ্গে তর্কে যায় না। প্রশ্নটাকে রাসূলের কাছ থেকে সরিয়ে আল্লাহর দিকে ফিরিয়ে দেয়, যাঁর কাছে এর উত্তর আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Counterpart in al-A'raf",
          "bn": "আল-আ'রাফে এর জোড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi links the verse to one other place, with the single word naziruhu, its counterpart: qul innama 'ilmuha 'inda rabbi, say, its knowledge is only with my Lord. Those words are in 7:187, where people ask the Prophet ﷺ about the Hour: when is its arrival? There the knowledge is named outright, 'ilmuha, its knowledge, the pronoun pointing back to the Hour. Here it is simply al-'ilm, the knowledge, and the question of 67:25 supplies what it means.",
            "bn": "কুরতুবী আয়াতটিকে আরেকটি জায়গার সঙ্গে জুড়ে দেন একটিমাত্র শব্দে: নাযীরুহু, এর জোড়া। সেখানে আছে কুল ইন্নামা ইলমুহা ইনদা রব্বী, বল, এর জ্ঞান তো কেবল আমার রবের কাছে। কথাগুলো ৭:১৮৭ আয়াতের, যেখানে লোকেরা নবী ﷺ-কে কিয়ামত সম্পর্কে জিজ্ঞেস করে, তা কখন ঘটবে। সেখানে জ্ঞানের বিষয় সরাসরি বলা আছে: ইলমুহা, এর জ্ঞান, সর্বনামটি কিয়ামতের দিকে ফেরে। এখানে শুধু আল-ইলম, সেই জ্ঞান। কিসের জ্ঞান, তা বুঝিয়ে দেয় ৬৭:২৫ আয়াতের প্রশ্ন।"
          },
          {
            "en": "Read beside its counterpart, 7:187 says more on the same theme: none will reveal its time except Him; it will not come upon you except unexpectedly; they ask you as if you are familiar with it. The verse of al-Mulk keeps only the core. No hadith is attached to 67:26 in any of the commentaries consulted for it, so this article quotes none. The weight of the passage rests on the two Qur'anic replies, given in two surahs to the same question, standing side by side.",
            "bn": "জোড়া আয়াতটি পাশে রেখে পড়লে দেখা যায়, ৭:১৮৭ একই বিষয়ে আরও কিছু বলে। তিনি ছাড়া কেউ এর সময় প্রকাশ করবে না। তা তোমাদের উপর আসবে আকস্মিকভাবে। তারা তোমাকে এমনভাবে জিজ্ঞেস করে যেন তুমি এ বিষয়ে ভালো জানো। সূরা মুলকের আয়াত রাখে শুধু মূল কথাটুকু। এ আয়াতের জন্য দেখা কোনো তাফসীরেই ৬৭:২৬-এর সঙ্গে কোনো হাদিস যুক্ত নেই, তাই এ লেখাতেও কোনো হাদিস আনা হয়নি। এ অংশের ভার দুটি কুরআনী জবাবের উপর: একই প্রশ্নের জবাব, দুই সূরায়, পাশাপাশি দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth Without a Timetable",
          "bn": "সময়সূচি ছাড়াই সত্য"
        },
        "p": [
          {
            "en": "As-Sa'di names what was wrong with the question itself. The deniers made their test of truthfulness that they be told the time of its coming, and he calls this zulm and 'inad, wrongdoing and stubborn resistance. Then he gives the reason in one line: there is no necessary link between the truth of this report and the reporting of its time. A report can be wholly true while its date stays unknown even to the one who conveys it.",
            "bn": "প্রশ্নটার গলদ কোথায়, সা'দী তা ধরিয়ে দেন। অস্বীকারকারীরা সত্যবাদিতার মাপকাঠি বানিয়েছিল এই শর্ত: আগমনের সময়টা তাদের জানাতে হবে। সা'দী একে বলেন যুলম ও ইনাদ, অন্যায় আর একগুঁয়েমি। তারপর একটিমাত্র বাক্যে কারণটা দেন: এই খবর সত্য হওয়া আর তার সময় জানিয়ে দেওয়ার মধ্যে কোনো আবশ্যিক সম্পর্ক নেই। কোনো খবর পুরোপুরি সত্য হতে পারে, অথচ তার তারিখ অজানা থাকতে পারে, এমনকি যিনি খবরটি পৌঁছে দেন তাঁর কাছেও।"
          },
          {
            "en": "Truth, as-Sa'di continues, is known by its proofs, and Allah has set up proofs and evidences for this report that leave not the least doubt for whoever lends an ear and is present in mind, words that match the wording of 50:37 (the verse number is this article's own pointer, not as-Sa'di's). The surah has just laid out such proofs. In 67:23 He produced them and gave them hearing, sight and hearts; in 67:24 He spread them across the earth, and to Him they will be gathered. The question of 67:25 stepped past all of it to ask for a date.",
            "bn": "সা'দী আরও বলেন, সত্য চেনা যায় তার প্রমাণ দিয়ে। আর এ খবরের পক্ষে আল্লাহ এমন সব দলিল-প্রমাণ দাঁড় করিয়েছেন যে, যে মন দিয়ে কান পেতে শোনে, তার মনে সামান্য সন্দেহও থাকে না। তাঁর এ কথার শব্দ ৫০:৩৭ আয়াতের শব্দের সঙ্গে মেলে (আয়াত নম্বরটি এই লেখার নিজের ইঙ্গিত, সা'দীর নয়)। সূরাটি ঠিক এমন প্রমাণই এইমাত্র সাজিয়েছে। ৬৭:২৩ আয়াতে তিনি তাদের সৃষ্টি করেছেন, দিয়েছেন শোনার ও দেখার শক্তি আর অন্তর। ৬৭:২৪ আয়াতে তিনি তাদের যমীনে ছড়িয়ে দিয়েছেন, আর তাঁর কাছেই তারা সমবেত হবে। ৬৭:২৫ আয়াতের প্রশ্ন এর সবকিছু পাশ কাটিয়ে শুধু তারিখ চেয়েছে।"
          },
          {
            "en": "The principle reaches past this one exchange. People still treat a missing date as a weakness in any claim about the unseen, as though what cannot be scheduled cannot be real. As-Sa'di's line answers that too. The certainty of a thing and the knowledge of its timing are two different kinds of knowledge, and a person may hold the first firmly while the second remains with Allah. Every believer already lives this way with his own death, sure of it and unaware of its day.",
            "bn": "এই নীতি শুধু এই একটি কথোপকথনে আটকে নেই। অদৃশ্যের কোনো খবরে তারিখ না থাকলে মানুষ আজও সেটাকে দুর্বলতা ভাবে, যেন যার সময়সূচি বানানো যায় না তা বাস্তব হতে পারে না। সা'দীর কথাটি এরও জবাব। এখানে দুই ভিন্ন রকমের জ্ঞান: কোনো কিছু ঘটবে, এ নিশ্চয়তা এক জিনিস, আর কবে ঘটবে সে জ্ঞান আরেক জিনিস। প্রথমটি কেউ দৃঢ়ভাবে ধরে রাখতে পারে, আর দ্বিতীয়টি থাকে আল্লাহর কাছে। প্রত্যেক মুমিন নিজের মৃত্যুর বেলায় তো এভাবেই বাঁচে: মৃত্যু নিশ্চিত, দিনটি অজানা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warner Whose Warning Is Plain",
          "bn": "যাঁর সতর্কবাণী সুস্পষ্ট"
        },
        "p": [
          {
            "en": "Wa innama ana nadhirun mubin. At-Tabari explains the warner as one who warns them of Allah's punishment for their disbelief in Him, and mubin as one who has made his warning plain to them. The Muyassar gives the two words their two jobs: I am a warner to you, making you fear the outcome of your disbelief, and I make clear to you what Allah commanded me to make clear, with the utmost clarity. In both readings the warning is already complete before anyone asks when.",
            "bn": "ওয়া ইন্নামা আনা নাযীরুম মুবীন। তাবারীর ব্যাখ্যায় নাযীর হলেন সেই জন, যিনি তাদের সতর্ক করেন: আল্লাহকে অস্বীকার করলে তাঁর শাস্তি আসবে। আর মুবীন মানে, তিনি নিজের সতর্কবাণী তাদের কাছে স্পষ্ট করে দিয়েছেন। মুয়াসসার দুই শব্দকে দুই দায়িত্ব দেয়। আমি তোমাদের সতর্ককারী, তোমাদের কুফরির পরিণাম সম্পর্কে তোমাদের ভয় দেখাই। আর আল্লাহ যা স্পষ্ট করতে বলেছেন, তা আমি তোমাদের কাছে সবচেয়ে পরিষ্কারভাবে খুলে বলি। দুই ব্যাখ্যাতেই কেউ ‘কবে’ জিজ্ঞেস করার আগেই সতর্কবাণী পূর্ণ হয়ে আছে।"
          },
          {
            "en": "Al-Qurtubi compresses the phrase into two words: mukhawwif wa mu'allim, one who makes you fear and who teaches you. The pairing is worth dwelling on. A warning with no teaching only frightens, and teaching with no warning can leave a listener at ease when he should not be. In al-Qurtubi's gloss the Prophet ﷺ is both at once. He ranks neither above the other, and the verse lets the warner's role stand complete in itself, without a date attached to it.",
            "bn": "কুরতুবী পুরো কথাটা দুই শব্দে গুটিয়ে আনেন: মুখাওয়িফ ওয়া মু'আল্লিম, অর্থাৎ যিনি ভয় দেখান এবং শেখানও। জোড়াটা নিয়ে একটু ভাবা যায়। শিক্ষা ছাড়া সতর্কবাণী কেবল ভয় ধরায়। আবার সতর্কতা ছাড়া শিক্ষা শ্রোতাকে এমন সময় নিশ্চিন্ত রেখে দিতে পারে, যখন নিশ্চিন্ত থাকার কথা নয়। কুরতুবীর ব্যাখ্যায় নবী ﷺ একসঙ্গে দুটোই। কোনোটিকে তিনি অন্যটির উপরে রাখেন না। আর আয়াতও সতর্ককারীর দায়িত্বকে নিজের জায়গায় পূর্ণ রেখে দেয়, তার সঙ্গে কোনো তারিখ জুড়ে দেয় না।"
          },
          {
            "en": "Ibn Kathir reads the clause as a statement of duty: upon me is only the conveying, and I have conveyed it to you. The English abridgement has: I am only obligated to convey, and verily I have performed my duty towards you. The past tense matters. The answer to when is it coming ends with something that has already happened, which is that the message has been delivered. Whatever the timing of the Day, the listeners' position is settled in one respect, since the warning has reached them.",
            "bn": "ইবন কাসীর বাক্যটিকে পড়েন দায়িত্বের ঘোষণা হিসেবে: আমার উপর কেবল পৌঁছে দেওয়ার দায়, আর তা আমি তোমাদের কাছে পৌঁছে দিয়েছি। ইংরেজি সংক্ষেপেও একই কথা: আমার দায়িত্ব শুধু পৌঁছে দেওয়া, আর তোমাদের প্রতি সে দায়িত্ব আমি অবশ্যই পালন করেছি। অতীত কালটা লক্ষ করার মতো। ‘কবে আসবে’ প্রশ্নের জবাব শেষ হয় এমন এক কথায়, যা ইতিমধ্যে ঘটে গেছে: বার্তা পৌঁছে গেছে। দিনটির সময় যখনই হোক, শ্রোতাদের অবস্থা এক দিক থেকে স্থির হয়ে গেছে, কারণ সতর্কবাণী তাদের কাছে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Unknown When, Certain That",
          "bn": "কবে অজানা, আসবে নিশ্চিত"
        },
        "p": [
          {
            "en": "Between the two clauses, Ibn Kathir places a sentence that holds the verse together. He gives it in the Prophet's ﷺ own voice: no one knows its time exactly except Allah, but He commanded me to tell you that it is coming and will happen without doubt, so beware of it. Fa-hdharuhu, so beware of it, is where the comment lands. The not-knowing is not offered as a reason to relax. It is placed beside a certainty and a command, and the command is to stay on guard.",
            "bn": "দুই বাক্যের মাঝখানে ইবন কাসীর এমন একটি কথা বসান, যা পুরো আয়াতকে এক সুতোয় বাঁধে। কথাটা তিনি বলেন নবী ﷺ-এর নিজের মুখে: এর সুনির্দিষ্ট সময় আল্লাহ ছাড়া কেউ জানে না, তবে তিনি আমাকে আদেশ করেছেন তোমাদের জানাতে যে এটা ঘটবেই, কোনো সন্দেহ নেই, অতএব এ থেকে সাবধান হও। ফাহযারূহু, অতএব সাবধান হও, এখানে এসেই মন্তব্যটা থামে। না জানাটাকে তিনি নিশ্চিন্ত থাকার অজুহাত বানান না। তার পাশে রাখেন একটি নিশ্চয়তা আর একটি আদেশ, আর আদেশটা হলো সতর্ক থাকা।"
          },
          {
            "en": "The askers of 67:25 are described as a group, and the commentators call them disbelievers who denied the return. The verse speaks only of what it names: a question put in denial and the answer given to it. It licenses nothing against any living person or community, and it hands no reader a label to fasten on a neighbour who asks a sincere question about the Hour. The surah's next step, in 67:27, turns to the moment they see the promise drawing near, and this article leaves that verse to its own place.",
            "bn": "৬৭:২৫ আয়াতের প্রশ্নকারীদের বর্ণনা এসেছে একটি দল হিসেবে, আর তাফসীরকারেরা তাদের বলেন প্রত্যাবর্তন অস্বীকারকারী কাফির। আয়াত কেবল সেটুকুই বর্ণনা করে যা পাঠে আছে: অস্বীকারের সুরে করা একটি প্রশ্ন, আর তার দেওয়া জবাব। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কিয়ামত নিয়ে আন্তরিকভাবে প্রশ্ন করে এমন প্রতিবেশীর গায়ে লাগানোর মতো কোনো তকমাও কোনো পাঠকের হাতে তুলে দেয় না। সূরার পরের ধাপ ৬৭:২৭ আয়াতে, যেখানে তারা ওয়াদাকে কাছে আসতে দেখে। সে আয়াতের কথা আসবে তার নিজের জায়গায়, এ লেখায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Living by the Undated Day",
          "bn": "তারিখহীন দিনের প্রস্তুতি"
        },
        "p": [
          {
            "en": "The verse closes one door firmly. Whoever claims to know the time of the Hour claims what at-Tabari, al-Qurtubi and the Muyassar each say belongs to Allah alone. A believer who meets a confident prediction, however learned its source may seem, already holds the reply that the Prophet ﷺ himself was given to speak. If the Messenger was commanded to say that the knowledge is with Allah, then no one who comes after him holds it, whatever charts or signs he brings.",
            "bn": "আয়াতটি একটা দরজা শক্ত করে বন্ধ করে দেয়। কিয়ামতের সময় জানার দাবি যে করে, সে এমন জ্ঞানের দাবি করে যা তাবারী, কুরতুবী ও মুয়াসসার প্রত্যেকের মতে কেবল আল্লাহর। কোনো মুমিনের সামনে কেউ আত্মবিশ্বাসের সঙ্গে ভবিষ্যদ্বাণী করলে, তার উৎস যত বিদ্বানই মনে হোক, জবাবটা মুমিনের হাতে আগে থেকেই আছে: নবী ﷺ-কে নিজে যে জবাব বলতে দেওয়া হয়েছিল, সেটাই। রাসূলকেই যদি বলতে আদেশ করা হয় যে জ্ঞান আল্লাহর কাছে, তবে তাঁর পরে আসা কেউ সে জ্ঞানের মালিক নয়, সে যত হিসাব-নিকাশ বা আলামতই হাজির করুক।"
          },
          {
            "en": "It also opens another door. If the date is withheld, the question becomes what to do while it stays withheld, and Ibn Kathir's so beware of it is the answer. The second clause then gives a model to anyone who speaks of the faith: say what you were given, say it plainly, and claim no more. The Prophet's ﷺ honesty about the limit of his knowledge did not weaken his message. In this verse, that honesty is part of the message he was sent to deliver.",
            "bn": "আবার আয়াতটি আরেকটা দরজা খুলেও দেয়। তারিখ যদি গোপনই থাকে, তাহলে প্রশ্ন দাঁড়ায়: যতদিন গোপন থাকে, ততদিন কী করব? ইবন কাসীরের ‘অতএব সাবধান হও’ কথাটাই এর জবাব। দ্বীনের কথা যিনি বলেন, দ্বিতীয় বাক্যটি তাঁর জন্য একটা আদর্শও রেখে যায়: যা পেয়েছেন তা বলুন, পরিষ্কার করে বলুন, আর এর বেশি দাবি করবেন না। নিজের জ্ঞানের সীমা নিয়ে নবী ﷺ-এর সততা তাঁর বার্তাকে দুর্বল করেনি। এ আয়াতে সেই সততা তাঁর পৌঁছে দেওয়া বার্তারই অংশ।"
          }
        ]
      }
    ]
  },
  "67:27": {
    "sections": [
      {
        "h": {
          "en": "From Asking When to Seeing",
          "bn": "‘কবে’ থেকে চোখের দেখা"
        },
        "p": [
          {
            "en": "Fa-lamma ra'awhu zulfatan si'at wujuhu lladhina kafaru wa-qila hadha lladhi kuntum bihi tadda'un: but when they see it close, the faces of those who disbelieve are grieved, and it is said, this is what you used to call for. Two verses earlier they had asked when the promise would come. In 67:26, which has its own reflection, they were told that the knowledge is with Allah. This verse gives no date either. It goes straight to the moment when a date no longer matters.",
            "bn": "ফালাম্মা রাআওহু যুলফাতান সীআত উজূহুল্লাযীনা কাফারূ ওয়া কীলা হাযাল্লাযী কুনতুম বিহী তাদ্দাঊন। অর্থ: অতঃপর যখন তারা তা কাছে দেখবে, কাফিরদের চেহারা বিষণ্ন হয়ে যাবে, আর বলা হবে, এ-ই তো তা, যা তোমরা ডাকতে। দুই আয়াত আগে তারা জানতে চেয়েছিল ওয়াদাটা কবে আসবে। ৬৭:২৬ আয়াতে জবাব এসেছে, সে জ্ঞান আল্লাহর কাছে; সেই আয়াতের আলাদা আলোচনা আছে। এ আয়াতও কোনো তারিখ দেয় না। সোজা নিয়ে যায় সেই মুহূর্তে, যখন তারিখের আর কোনো দাম থাকে না।"
          },
          {
            "en": "Thirteen Arabic words hold three things: a sight, a change in the face, and a sentence spoken. Almost every one of them has been explained in more than one way. What exactly do they see? Is zulfa nearness, or presence, or plain sight? Who speaks? And is the last word about something they asked for, or something they denied? The commentaries read here agree on the outline and differ on these points, so the sections below take them one at a time and leave open what the commentators leave open.",
            "bn": "তেরোটি আরবি শব্দে তিনটি জিনিস ধরা আছে: একটা দৃশ্য, চেহারার বদলে যাওয়া, আর একটা উচ্চারিত বাক্য। এর প্রায় প্রতিটির ব্যাখ্যা এসেছে একাধিক। তারা ঠিক কী দেখে? যুলফা মানে কি কাছে আসা, নাকি হাজির হওয়া, নাকি চোখের সামনে দেখা? কথাটা কে বলে? আর শেষ শব্দে কি তাদের চাওয়া কিছুর কথা, নাকি অস্বীকার করা কিছুর কথা? এখানে দেখা তাফসীরগুলো মূল ছবিটি নিয়ে একমত, মতভেদ এসব প্রশ্নে। নিচে তাই একটি একটি করে দেখা হবে, আর তাফসীরকারেরা যা খোলা রেখেছেন তা খোলাই থাকবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Zulfa: Near, Present, Plain",
          "bn": "যুলফা: কাছে, হাজির, চোখের সামনে"
        },
        "p": [
          {
            "en": "Al-Qurtubi calls zulfa a verbal noun used in the sense of muzdalif, something that has drawn near, and he credits Mujahid with the gloss 'near'. At-Tabari relates Mujahid's words with a chain: qad iqtaraba, it has come close. Ibn Kathir, as-Sa'di, al-Baghawi and al-Muyassar all write the same plain word, qariban. The root is the one behind the Garden that is brought near in 26:90 and 50:31, where the reflections follow it at length. There the nearness is a welcome. Here the same root carries dread.",
            "bn": "কুরতুবীর ভাষায় যুলফা একটি ক্রিয়ামূল, এখানে এসেছে মুযদালিফ অর্থে, অর্থাৎ যা কাছে এসে গেছে। ‘কাছে’ অর্থটি তিনি মুজাহিদের নামে আনেন। তাবারী মুজাহিদের কথাটি সনদসহ বর্ণনা করেন: কাদিকতারাবা, তা কাছে এসে পড়েছে। ইবন কাসীর, সা'দী, বাগাভী ও মুয়াসসার সবাই লেখেন একই সহজ শব্দ, কারীবান। ২৬:৯০ ও ৫০:৩১ আয়াতে জান্নাত কাছে আনার কথাও এসেছে এই ধাতু থেকেই, সেখানকার আলোচনায় তা বিস্তারিত আছে। সেখানে কাছে আসা মানে অভ্যর্থনা। এখানে একই ধাতু বয়ে আনে আতঙ্ক।"
          },
          {
            "en": "Al-Hasan moves from distance to eyesight. Asked about the phrase by Abu Raja', he answered with one word, mu'ayana, seeing face to face, and al-Qurtubi gives his gloss as 'iyanan, before the eyes. Qatada speaks in the same way in at-Tabari: what they saw with their own eyes of Allah's punishment. Ibn Zayd goes a step further and explains zulfa as hadir, present: the punishment has already arrived among them. At-Tabari's own paraphrase joins the first two, near, and seen by them directly.",
            "bn": "হাসান দূরত্ব থেকে সরে আসেন চোখের দেখায়। আবু রাজা তাঁকে এই অংশ নিয়ে জিজ্ঞেস করলে তিনি একটি শব্দে উত্তর দেন: মুআইয়ানা, সামনাসামনি দেখা। কুরতুবী তাঁর ব্যাখ্যা আনেন ইয়ানান শব্দে, চোখের সামনে। তাবারীর বর্ণনায় কাতাদাও এভাবেই বলেন: আল্লাহর শাস্তির যা তারা নিজের চোখে দেখল। ইবন যায়দ আরও এক ধাপ এগিয়ে যুলফার অর্থ করেন হাযির, উপস্থিত; শাস্তি তাদের কাছে এসেই গেছে। তাবারীর নিজের ব্যাখ্যায় প্রথম দুটি একসঙ্গে মেলে: কাছে, আর তারা তা সরাসরি দেখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Small Pronoun, Five Answers",
          "bn": "ছোট্ট সর্বনাম, পাঁচটি উত্তর"
        },
        "p": [
          {
            "en": "They see 'it', and the verse does not stop to name it. Most commentators, say both al-Qurtubi and al-Baghawi, take it as the punishment of the Hereafter. At-Tabari, as-Sa'di and al-Muyassar also write 'the punishment', as-Sa'di placing it on the Day of recompense. Mujahid, in the same two books that report the majority, says it is the punishment at Badr, so that the sight belongs to this world. Al-Qurtubi and al-Baghawi record his view beside the other without arguing against it.",
            "bn": "তারা ‘তা’ দেখে, কিন্তু সেটা কী, আয়াত থেমে তার নাম বলে না। কুরতুবী ও বাগাভী দুজনেই জানান, বেশির ভাগ মুফাসসিরের মতে এ হলো আখিরাতের শাস্তি। তাবারী, সা'দী ও মুয়াসসারও লেখেন ‘শাস্তি’, আর সা'দী একে রাখেন প্রতিদানের দিনে। যে দুই কিতাবে অধিকাংশের মত আছে, সেখানেই মুজাহিদের কথা আছে যে এ হলো বদরের শাস্তি। তাহলে দেখাটা এই দুনিয়ারই। কুরতুবী ও বাগাভী তাঁর মতটি অন্যটির পাশে রেখে দেন, এর বিরুদ্ধে কোনো যুক্তি তোলেন না।"
          },
          {
            "en": "Al-Qurtubi adds two more answers. Under 'it is said', they see the gathering they were promised, now near them, and he notes that the word tuhsharun, you will be gathered, supports it; that word closes 67:24. Then he cites Ibn 'Abbas (RA): when they saw their evil deeds near. Ibn Kathir's wording is broader than any single item. The Resurrection has risen, the disbelievers witness it, and they see that the matter was close all along. Punishment, battle, gathering, deeds, the Day itself: the verse's small pronoun has carried them all.",
            "bn": "কুরতুবী আরও দুটি উত্তর যোগ করেন। ‘বলা হয়’ বলে তিনি জানান, তারা দেখে ওয়াদা করা সেই হাশর, যা এখন তাদের কাছে। এর পক্ষে তিনি তুহশারূন শব্দটির কথা বলেন, তোমাদের সমবেত করা হবে; ৬৭:২৪ আয়াত শেষ হয়েছে এই শব্দেই। এরপর তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা: যখন তারা নিজেদের মন্দ আমল কাছে দেখল। ইবন কাসীরের ভাষা কোনো একটি জিনিসে আটকে থাকে না। কিয়ামত কায়েম হয়েছে, কাফিররা তা দেখছে, আর বুঝছে যে ব্যাপারটা আসলে কাছেই ছিল। শাস্তি, যুদ্ধ, হাশর, আমল, স্বয়ং সেই দিন: আয়াতের ছোট্ট সর্বনামটি এ সবকিছুরই ভার বয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Long Awaited, Then Here",
          "bn": "দেরি যতই হোক, আসবেই"
        },
        "p": [
          {
            "en": "Why should they be shaken by something they had been told about so often? Ibn Kathir answers with a rule: kullu ma huwa atin atin wa-in tala zamanuh, all that is coming will come, even if its time is long. Perhaps the wait had felt to them like a proof that nothing was there. When what they denied takes place it grieves them, he says, because they know what evil awaits them, and there comes to them from Allah's command what had never been in their minds or their reckoning.",
            "bn": "যে কথা এতবার শোনানো হয়েছে, তা দেখে তারা এমন ভেঙে পড়বে কেন? ইবন কাসীর উত্তর দেন এক নিয়ম দিয়ে: কুল্লু মা হুয়া আতিন আতিন ওয়া ইন তালা যামানুহ, যা আসার তা আসবেই, সময় যত লম্বাই হোক। অপেক্ষাটাকেই তারা হয়তো ধরে নিয়েছিল কিছু না থাকার প্রমাণ। যা তারা অস্বীকার করত তা যখন ঘটে যায়, তখন তারা কষ্ট পায়। কারণ হিসেবে তিনি বলেন, তারা জানে সেখানে কী মন্দ অপেক্ষা করছে, আর আল্লাহর হুকুমে এমন কিছু এসে পড়ে যা তাদের মনেও ছিল না, হিসাবেও ছিল না।"
          },
          {
            "en": "He sets 39:47 and 39:48 beside the verse: there will appear to them from Allah what they had not been reckoning, the evils of what they earned will appear to them, and what they used to mock will surround them. As-Sa'di draws the same line between two places. Their denial and their self-deception about the promise, he says, had room only while they were in the world. Once the Day of recompense comes and they see the punishment near, that room is gone, and the matter has become clear to them.",
            "bn": "আয়াতটির পাশে তিনি রাখেন ৩৯:৪৭ ও ৩৯:৪৮। সেখানে আছে, আল্লাহর পক্ষ থেকে তাদের সামনে এমন কিছু প্রকাশ পাবে যা তারা হিসাবেই ধরেনি, তাদের কামাইয়ের মন্দ দিকগুলো প্রকাশ হয়ে পড়বে, আর যা নিয়ে তারা ঠাট্টা করত তা-ই তাদের ঘিরে ধরবে। সা'দীও একই দাগ টানেন দুই জায়গার মাঝখানে। তাঁর কথায়, ওয়াদা নিয়ে তাদের অস্বীকার আর আত্মপ্রতারণার জায়গা ছিল কেবল দুনিয়ায় থাকা পর্যন্ত। প্রতিদানের দিন এলে, শাস্তি কাছে দেখা গেলে, সে জায়গা আর থাকে না। ব্যাপারটা তাদের কাছে পরিষ্কার হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Si'at: Grief Reaches the Face",
          "bn": "সীআত: মনের কষ্ট মুখে"
        },
        "p": [
          {
            "en": "The verse does not say that they were grieved. It says that their faces were. At-Tabari explains si'at as Allah bringing distress by this upon the faces of the disbelievers. Az-Zajjaj, in al-Qurtubi, says the distress became plain in them: that punishment grieved them, and a mark pointing to their disbelief showed on their faces. Al-Muyassar names what showed as humiliation and gloom. As-Sa'di starts further in. It grieved and appalled them and shook their hearts, and because of that their faces changed.",
            "bn": "আয়াত বলে না যে তারা কষ্ট পেল। বলে, কষ্ট পেল তাদের চেহারা। তাবারীর ব্যাখ্যায় সীআত মানে, আল্লাহ এর মাধ্যমে কাফিরদের চেহারায় কষ্ট এনে দিলেন। কুরতুবীর উদ্ধৃতিতে যাজ্জাজ বলেন, কষ্টটা তাদের চেহারায় ফুটে উঠল; সেই শাস্তি তাদের পীড়া দিল, আর মুখে দেখা দিল এমন এক ছাপ, যা তাদের কুফরের দিকে ইঙ্গিত করে। মুখে যা ফুটে উঠল, মুয়াসসার তার নাম দেয় লাঞ্ছনা ও বিষণ্নতা। সা'দী শুরু করেন আরও ভেতর থেকে। ব্যাপারটা তাদের পীড়া দিল, আতঙ্কিত করল, অন্তর কাঁপিয়ে দিল, আর তাতেই বদলে গেল চেহারা।"
          },
          {
            "en": "Al-Baghawi says the faces darkened and gloom lay on them, and al-Qurtubi compares 3:106, the Day when some faces will be bright and some dark. Neither is speaking of the colour a person is born with. This is a state that comes over a face on that Day, and nothing here allows contempt for anyone's skin; the reflection on 80:40 says more on this. A face is also where a secret is hard to keep. That last remark is ours, but it fits as-Sa'di's order, heart first and then face.",
            "bn": "বাগাভী বলেন, চেহারাগুলো কালো হয়ে গেল, তার উপর নেমে এল বিষাদ। কুরতুবী তুলনা টানেন ৩:১০৬ আয়াতের সঙ্গে, যেদিন কিছু চেহারা উজ্জ্বল হবে আর কিছু চেহারা কালো। মানুষ যে রং নিয়ে জন্মায়, দুজনের কেউ তার কথা বলছেন না। এ এমন এক অবস্থা যা সেদিন মুখের উপর নেমে আসবে। কারও গায়ের রংকে তুচ্ছ করার কোনো সুযোগ এখানে নেই; ৮০:৪০ আয়াতের আলোচনায় এ নিয়ে আরও কথা আছে। গোপন কথা লুকিয়ে রাখা সবচেয়ে কঠিন মুখের পক্ষেই। শেষ কথাটি আমাদের, তবে সা'দীর ক্রমের সঙ্গে মেলে: আগে অন্তর, তারপর চেহারা।"
          },
          {
            "en": "The word is also recited in two ways. Al-Qurtubi reports that Nafi', Ibn 'Amir and al-Kisa'i gave its first letter ishmam, a trace of the u vowel, while the others read it with a plain i. He explains both: whoever brought in the u was looking to the word's origin, and the rest left it out for lightness on the tongue. He mentions no difference in meaning. Either way the faces are acted upon; as he puts it, distress was done to them.",
            "bn": "শব্দটি পড়াও হয় দুভাবে। কুরতুবী জানান, নাফি, ইবন আমির ও কিসাঈ প্রথম অক্ষরে ইশমাম করেছেন, অর্থাৎ পেশের একটু আভাস দিয়েছেন। বাকিরা পড়েছেন সোজা যের দিয়ে। দুটিরই কারণ তিনি বলেন: যাঁরা পেশের আভাস এনেছেন তাঁরা শব্দের মূল রূপের দিকে তাকিয়েছেন, আর বাকিরা তা ছেড়েছেন উচ্চারণ সহজ রাখতে। অর্থের কোনো তফাতের কথা তিনি বলেননি। দুভাবেই চেহারার উপর কিছু একটা ঘটানো হয়েছে; তাঁর ভাষায়, চেহারাগুলোতে কষ্ট এনে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sentence Without a Named Speaker",
          "bn": "কথাটা কার, আয়াত বলেনি"
        },
        "p": [
          {
            "en": "Wa-qila, and it is said: the verse does not tell us by whom. At-Tabari supplies the speaker: Allah said to them. Al-Baghawi names the khazana, the keepers. Ibn Kathir keeps the verb without a speaker, yuqalu lahum, it is said to them, and tells us the tone instead: by way of reproach and rebuke. As-Sa'di and al-Muyassar likewise speak of rebuke and name no one. The two named answers stand side by side in these books, and none of them weighs one against the other.",
            "bn": "ওয়া কীলা, আর বলা হবে। কে বলবে, আয়াত তা জানায় না। তাবারী বক্তার কথা জানিয়ে দেন: আল্লাহ তাদের বললেন। বাগাভী নাম নেন খাযানার, অর্থাৎ প্রহরীদের। ইবন কাসীর ক্রিয়াটি রাখেন বক্তা ছাড়াই, ইউকালু লাহুম, তাদের বলা হবে। তবে সুরটা তিনি জানিয়ে দেন: ধমক ও তিরস্কারের সুর। সা'দী ও মুয়াসসারও তিরস্কারের কথা বলেন, কারও নাম নেন না। নাম ধরা উত্তর দুটি এসব কিতাবে পাশাপাশি আছে, কেউ একটিকে অন্যটির সঙ্গে মিলিয়ে বিচার করেননি।"
          },
          {
            "en": "What is said is very short, and it begins by pointing: hadha, this. As we read it, no new information is given. They had been told of this thing already, and the sentence only joins what they see to what they used to say. As-Sa'di fills it out: today you have seen it with your own eyes, the matter has become clear to you, and your ties have been cut. The rebuke needs no list of charges, because their own words are enough.",
            "bn": "কথাটা খুব ছোট, আর শুরু হয় আঙুল তুলে দেখানো দিয়ে: হাযা, এই যে। আমরা যেভাবে বুঝি, এখানে নতুন কোনো খবর দেওয়া হচ্ছে না। এ কথা তাদের আগেই শোনানো হয়েছিল। বাক্যটি শুধু চোখের দেখার সঙ্গে জুড়ে দেয় তাদের পুরোনো মুখের কথা। সা'দী সেটি ভরে দেন এভাবে: আজ তোমরা তা নিজের চোখে দেখলে, ব্যাপারটা তোমাদের কাছে পরিষ্কার হলো, আর তোমাদের সব সম্পর্কসূত্র ছিঁড়ে গেল। এ তিরস্কারে অভিযোগের লম্বা তালিকা লাগে না, তাদের নিজের কথাই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Called For, or Called False?",
          "bn": "ডেকেছিল, নাকি অস্বীকার করেছিল?"
        },
        "p": [
          {
            "en": "Everything turns on the last word, tadda'un. Al-Farra', quoted by al-Qurtubi, derives it from du'a, calling or asking, and al-Qurtubi says most scholars hold this: you used to wish for it and ask for it. At-Tabari has, this is the punishment that you used to mention to your Lord, asking Him to hurry it for you, and he relates from Ibn Zayd that it means their demand for haste. Ibn Kathir and al-Muyassar explain it by the same haste, and al-Baghawi by asking and wishing that it be hurried.",
            "bn": "সবকিছু ঘুরছে শেষ শব্দটি ঘিরে: তাদ্দাঊন। কুরতুবীর উদ্ধৃতিতে ফাররা একে আনেন দুআ থেকে, অর্থাৎ ডাকা বা চাওয়া। কুরতুবী বলেন, বেশির ভাগ আলিমের মত এটাই: তোমরা এর আকাঙ্ক্ষা করতে, এটা চাইতে। তাবারীর কথায়, এ সেই শাস্তি যার কথা তোমরা তোমাদের রবের কাছে বলতে, যেন তিনি তা তাড়াতাড়ি এনে দেন। ইবন যায়দ থেকে তিনি বর্ণনা করেন, এ হলো তাদের তাড়াহুড়ার দাবি। ইবন কাসীর ও মুয়াসসারও সেই তাড়াহুড়া দিয়েই ব্যাখ্যা করেন, আর বাগাভী বলেন চাওয়া ও আকাঙ্ক্ষার কথা, যেন তা জলদি আসে।"
          },
          {
            "en": "Al-Qurtubi also cites Ibn 'Abbas (RA) for a different sense: tukadhdhibun, you used to deny. Az-Zajjaj explains how the words can bear it: this is the thing on account of which you used to claim falsehoods and tales. Here the verb is heard as claiming, not as calling. As-Sa'di words the rebuke the same way, this is what you used to deny. So one group hears an old request handed back, and the other an old denial answered. In the lives of those who mocked, the two could easily have been one sentence, though that remark is ours.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে অন্য একটি অর্থও আনেন: তুকাযযিবূন, তোমরা একে মিথ্যা বলে উড়িয়ে দিতে। শব্দটি কীভাবে এ অর্থ দেয়, যাজ্জাজ তা বোঝান: এ সেই জিনিস, যার কারণে তোমরা নানা বাতিল কথা আর গল্প দাবি করতে। এখানে ক্রিয়াটি শোনা হচ্ছে দাবি করা অর্থে, ডাকা অর্থে নয়। সা'দীও তিরস্কারটি এভাবেই লেখেন: এ-ই তো তা, যা তোমরা অস্বীকার করতে। একদল তাই শোনেন পুরোনো এক চাওয়া ফেরত আসতে, অন্যদল শোনেন পুরোনো এক অস্বীকারের জবাব। যারা ঠাট্টা করত, তাদের মুখে এ দুটি কথা হয়তো এক বাক্যেই মিশে থাকত; এ মন্তব্যটুকু অবশ্য আমাদের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Doubled Letter, a Repeated Cry",
          "bn": "দালের তাশদীদ, বারবার ডাকা"
        },
        "p": [
          {
            "en": "Most reciters double the letter dal, tadda'un. Ya'qub read it light, tad'un, and so, al-Qurtubi and at-Tabari report, did Qatada and ad-Dahhak. At-Tabari himself holds to the doubled form, as the reading of the reciters of the great cities. Al-Baghawi says the two mean the same. An-Nahhas agrees, comparing other Arabic verbs that exist in both shapes, but he hears one shade of difference: the longer form suggests a thing done time after time, while the shorter covers little and much alike.",
            "bn": "বেশির ভাগ কারী দাল অক্ষরে তাশদীদ দিয়ে পড়েন, তাদ্দাঊন। ইয়াকুব পড়েছেন হালকা করে, তাদঊন। কুরতুবী ও তাবারী জানান, কাতাদা ও দাহহাকও এভাবে পড়েছেন। তাবারী নিজে তাশদীদের পাঠই ধরেন, কারণ বড় বড় শহরের কারীদের পাঠ এটি। বাগাভী বলেন, দুটির অর্থ একই। নাহহাসও একমত, তিনি এমন আরও আরবি ক্রিয়ার তুলনা দেন যেগুলো দুই রূপেই চলে। তবে একটা সূক্ষ্ম তফাত তাঁর কানে বাজে: লম্বা রূপটিতে বারবার করার ইঙ্গিত আছে, আর ছোট রূপটি অল্প ও বেশি দুটোর জন্যই খাটে।"
          },
          {
            "en": "Did they really call for it? Two sentences preserved in the Qur'an are brought as examples. In al-Qurtubi, Qatada points to 38:16, where they ask their Lord to hurry their share, and ad-Dahhak to 8:32, where they pray for stones from the sky if this is the truth. In at-Tabari it is Qatada who, after reciting the light form, says they used to call for the punishment and then recites 8:32. Each of those verses has its own reflection. Here they come back as evidence, in the speakers' own words.",
            "bn": "তারা কি সত্যিই তা ডেকেছিল? কুরআনে রক্ষিত দুটি কথা উদাহরণ হিসেবে আনা হয়। কুরতুবীর কিতাবে কাতাদা দেখান ৩৮:১৬, যেখানে তারা রবের কাছে নিজেদের অংশ তাড়াতাড়ি চায়। দাহহাক দেখান ৮:৩২, যেখানে তারা বলে, এ যদি সত্য হয় তবে আকাশ থেকে পাথর নামুক। তাবারীর কিতাবে আবার কাতাদাই হালকা পাঠটি পড়ে বলেন, তারা শাস্তিকে ডাকত, তারপর তিলাওয়াত করেন ৮:৩২। আয়াত দুটির আলাদা আলোচনা আছে। এখানে তারা ফিরে আসে সাক্ষ্য হয়ে, বক্তাদের নিজেদের মুখের কথায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking for the Better Thing",
          "bn": "চাইতে হলে ভালোটা চাই"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, and none reports an occasion for it. Two general narrations, not tied to it, show a different kind of asking. In at-Tirmidhi (3514), who grades it sahih, al-'Abbas (RA) twice asks the Prophet ﷺ what he should ask of Allah, and both times the answer is 'afiya, well-being; the wording is in the reflection on 12:33. In Muslim (2739), the Prophet ﷺ himself seeks refuge from Allah's sudden punishment, in words given at 7:91.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও জানায়নি। দুটি সাধারণ বর্ণনা আছে, এ আয়াতের সঙ্গে বাঁধা নয়, তবে তাতে অন্য রকম এক চাওয়া দেখা যায়। তিরমিযী (৩৫১৪) যে হাদীসকে সহীহ বলেছেন, সেখানে আব্বাস (রাঃ) নবী ﷺ-কে দুবার জিজ্ঞেস করেন আল্লাহর কাছে কী চাইবেন, আর দুবারই উত্তর আসে আফিয়াত; কথাগুলো আছে ১২:৩৩ আয়াতের আলোচনায়। মুসলিমের (২৭৩৯) বর্ণনায় নবী ﷺ নিজেই আল্লাহর আকস্মিক শাস্তি থেকে আশ্রয় চান; সেই শব্দগুলো ৭:৯১ আয়াতের আলোচনায় দেওয়া আছে।"
          },
          {
            "en": "The verse describes people who met a clear warning with denial and mockery, and what they will see and hear. It licenses nothing against any living person or community. It gives no one the right to read disbelief in a sad face, or to tell another that his punishment is near. How anyone's life will end is known to Allah, and while life lasts the way back to Him is open. The verse is better used as a question put to oneself.",
            "bn": "আয়াতটি এমন লোকদের বর্ণনা দেয়, যারা স্পষ্ট সতর্কবাণীর জবাব দিয়েছিল অস্বীকার আর ঠাট্টায়; আর বলে তারা কী দেখবে, কী শুনবে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কারও মলিন মুখ দেখে তাতে কুফর খুঁজে বের করার অধিকার কেউ পায় না, কাউকে ‘তোমার শাস্তি কাছে’ বলারও না। কার জীবন কীভাবে শেষ হবে তা আল্লাহ জানেন, আর জীবন থাকতে তাঁর দিকে ফেরার পথ খোলা। আয়াতটি বরং নিজেকে করা প্রশ্ন হিসেবেই বেশি কাজে লাগে।"
          },
          {
            "en": "What am I calling for, by what I say and by how I live? People call things down in anger, joke about the grave, and put off repentance as though the distance were guaranteed. Ibn Kathir's rule works in both directions: all that is coming will come, and that includes the mercy Allah has promised to those who turn to Him. The sight in this verse has not reached us yet. So let the asking change now, from 'when will it be?' to 'my Lord, make me ready, and keep me safe'.",
            "bn": "আমার কথা দিয়ে, আমার চলা দিয়ে আমি কী ডেকে আনছি? মানুষ রাগের মাথায় নিজের উপর বিপদ ডেকে আনে, কবর নিয়ে ঠাট্টা করে, তওবা পিছিয়ে দেয়, যেন দূরত্বটা পাকা হয়ে আছে। ইবন কাসীরের নিয়মটি দুদিকেই খাটে: যা আসার তা আসবেই, আর তার মধ্যে আছে সেই রহমতও, যার ওয়াদা আল্লাহ দিয়েছেন তাঁর দিকে ফিরে আসা মানুষকে। এ আয়াতের দৃশ্য এখনো আমাদের সামনে আসেনি। চাওয়াটা তাই এখনই বদলাক। ‘কবে হবে?’ না বলে বলি, হে আমার রব, আমাকে প্রস্তুত করুন, আমাকে নিরাপদ রাখুন।"
          }
        ]
      }
    ]
  },
  "67:28": {
    "sections": [
      {
        "h": {
          "en": "Waiting for the Warner's Death",
          "bn": "সতর্ককারীর মৃত্যুর অপেক্ষা"
        },
        "p": [
          {
            "en": "Qul ara'aytum in ahlakaniya Allahu wa man ma'iya aw rahimana, fa-man yujiru al-kafirina min 'adhabin alim: Say, have you considered: whether Allah should cause my death and those with me or have mercy upon us, who can protect the disbelievers from a painful punishment? The verse runs to fifteen Arabic words and opens with the command qul, say. Near its close al-Mulk gives the Prophet ﷺ a run of such commands, and this one answers a wish that his opponents held but that the verse itself never puts into words.",
            "bn": "কুল আরাআইতুম ইন আহলাকানিয়াল্লাহু ওয়া মান মা'ইয়া আও রাহিমানা, ফামান ইউজীরুল কাফিরীনা মিন 'আযাবিন আলীম: বলো, তোমরা কি ভেবে দেখেছ, আল্লাহ যদি আমাকে আর আমার সঙ্গীদের মৃত্যু দেন, অথবা আমাদের উপর দয়া করেন, তবে কাফিরদের যন্ত্রণাদায়ক শাস্তি থেকে কে রক্ষা করবে? আরবিতে আয়াতটি পনেরো শব্দের, আর শুরু হয়েছে কুল, অর্থাৎ বলো, এই আদেশ দিয়ে। শেষ দিকে এসে সূরা মুলক নবী ﷺ-কে পরপর এমন কয়েকটি আদেশ দেয়। এটি জবাব দিচ্ছে বিরোধীদের মনের একটা কামনার। সেই কামনার কথা অবশ্য আয়াত নিজে মুখে আনেনি।"
          },
          {
            "en": "Whose wish was it, and what was it? Al-Qurtubi says the address is to the polytheists of Makkah, who used to wish for the death of Muhammad ﷺ, and he cites 52:30 beside it: or do they say, a poet for whom we await a misfortune of time? Al-Baghawi likewise names the polytheists of Makkah who wished for his ruin. Al-Muyassar puts the wish inside the paraphrase itself: tell me, if Allah caused me and the believers with me to die, as you wish.",
            "bn": "কামনাটা কার, আর কী ছিল সেটা? কুরতুবী বলেন, এখানে সম্বোধন মক্কার মুশরিকদের প্রতি, যারা মুহাম্মাদ ﷺ-এর মৃত্যু কামনা করত। পাশে তিনি ৫২:৩০ আয়াত উল্লেখ করেন: তারা কি বলে, সে একজন কবি, আমরা তার জন্য কালের বিপদের অপেক্ষায় আছি? বাগাভীও মক্কার সেই মুশরিকদের কথা বলেন, যারা তাঁর ধ্বংস কামনা করত। মুয়াসসার কামনাটাকে ব্যাখ্যার ভেতরেই বসিয়ে দেন: আমাকে বলো, তোমরা যেমন চাও, আল্লাহ যদি আমাকে আর আমার সঙ্গী মুমিনদের মৃত্যু দেন।"
          },
          {
            "en": "As-Sa'di frames the verse by its cause. Those who belied the Messenger ﷺ and turned back his call were waiting for his ruin, watching for the misfortune of time to overtake him, and so Allah commanded him to answer them. At-Tabari keeps the address broad and plain: say, O Muhammad, to the polytheists of your people, have you considered, O people. The setting, in other words, is not a story told around the verse but a mood in the town that the commentators read through it.",
            "bn": "সা'দী আয়াতটিকে তার পটভূমি দিয়ে বোঝান। যারা রাসূল ﷺ-কে মিথ্যা বলত আর তাঁর দাওয়াত ফিরিয়ে দিত, তারা তাঁর ধ্বংসের অপেক্ষায় ছিল। তাকিয়ে ছিল, কবে কালের কোনো বিপদ এসে তাঁকে ধরে। তখন আল্লাহ তাঁকে আদেশ দিলেন তাদের এই জবাব দিতে। তাবারী সম্বোধনটা খোলা ও সরল রাখেন: হে মুহাম্মাদ, তোমার কওমের মুশরিকদের বলো, হে লোকসকল, তোমরা কি ভেবে দেখেছ? সোজা কথায়, এখানে আয়াতের চারপাশে বলা কোনো ঘটনা নেই। আছে শহরের একটা মনোভাব, যা তাফসীরকারেরা আয়াতের ভেতর দিয়ে পড়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Granting the Hope, for Argument",
          "bn": "যুক্তির খাতিরে আশাটা মেনে নেওয়া"
        },
        "p": [
          {
            "en": "Al-Muyassar renders ara'aytum, have you considered, as akhbiruni, tell me. What follows is a condition with two branches joined by aw, or: in ahlakaniya Allahu wa man ma'iya, if Allah destroys me and those with me, aw rahimana, or has mercy on us. Only then comes the question the verse is really asking, introduced by fa: fa-man yujiru al-kafirina, then who will protect the disbelievers? The first two clauses set up the case; the third is where the listener is meant to stop.",
            "bn": "মুয়াসসার আরাআইতুম, অর্থাৎ তোমরা কি ভেবে দেখেছ, কথাটির অর্থ করেন আখবিরূনী: আমাকে বলো। এরপর আসে একটা শর্ত, যার দুটি শাখা আও (অথবা) দিয়ে জোড়া। প্রথম শাখা: ইন আহলাকানিয়াল্লাহু ওয়া মান মা'ইয়া, আল্লাহ যদি আমাকে আর আমার সঙ্গীদের ধ্বংস করেন। দ্বিতীয় শাখা: আও রাহিমানা, অথবা আমাদের উপর দয়া করেন। তারপরই ফা দিয়ে আসে আসল প্রশ্নটা: ফামান ইউজীরুল কাফিরীন, তাহলে কাফিরদের রক্ষা করবে কে? প্রথম দুই অংশ মামলাটা সাজায়। শ্রোতার থমকে দাঁড়ানোর জায়গা তৃতীয়টি।"
          },
          {
            "en": "The condition grants the opponents their hope, at least for the sake of argument. As-Sa'di makes this explicit: even if your wishes come true and Allah destroys me and those with me, that will not benefit you in anything. The second branch, mercy, is laid beside the first, so that both outcomes are on the table at once. Whichever of them comes to pass, the question that follows does not change. Ibn Kathir puts it in a single line: whether Allah punishes us or has mercy on us, there is no escape for you from His penalty and His painful punishment.",
            "bn": "শর্তটা বিরোধীদের আশাকে অন্তত যুক্তির খাতিরে মেনে নেয়। সা'দী কথাটা খুলে বলেন: তোমাদের কামনা যদি পূরণও হয়, আল্লাহ যদি আমাকে আর আমার সঙ্গীদের ধ্বংসও করেন, তাতে তোমাদের কোনো লাভ নেই। দ্বিতীয় শাখা, অর্থাৎ রহমত, রাখা হয়েছে প্রথমটির ঠিক পাশে। ফলে দুটি সম্ভাবনাই একসঙ্গে সামনে থাকে। যেটাই ঘটুক, পরের প্রশ্নটা বদলায় না। ইবন কাসীর এক বাক্যে বলেন: আল্লাহ আমাদের শাস্তি দিন বা রহম করুন, তাঁর দণ্ড আর যন্ত্রণাদায়ক শাস্তি থেকে তোমাদের পালানোর কোনো পথ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Death Now, or Longer Terms",
          "bn": "এখনই মৃত্যু, নাকি দীর্ঘ আয়ু"
        },
        "p": [
          {
            "en": "What do the two verbs mean here? The main reading takes ahlaka in the sense of death. At-Tabari glosses ahlakaniya Allahu as fa-amatani, so He caused me to die, and rahimana as fa-akhkhara fi ajalina, so He delayed our appointed terms. Al-Qurtubi gives the same pair in his own words: if we die, or He has mercy on us and our terms are put back. Al-Baghawi has fa-abqana wa akhkhara ajalana: He kept us alive and delayed our terms.",
            "bn": "এখানে দুটি ক্রিয়ার অর্থ কী? প্রধান ব্যাখ্যায় আহলাকা মানে মৃত্যু দেওয়া। তাবারী আহলাকানিয়াল্লাহু-র ব্যাখ্যা করেন ফা-আমাতানী, অর্থাৎ তিনি আমাকে মৃত্যু দিলেন। আর রাহিমানা-র ব্যাখ্যা ফা-আখখারা ফী আজালিনা, অর্থাৎ তিনি আমাদের নির্ধারিত মেয়াদ পিছিয়ে দিলেন। কুরতুবী নিজের ভাষায় একই জোড়া দেন: যদি আমরা মারা যাই, অথবা তিনি আমাদের উপর রহম করেন আর আমাদের মেয়াদ পিছিয়ে যায়। বাগাভী লেখেন ফা-আবকানা ওয়া আখখারা আজালানা: তিনি আমাদের বাঁচিয়ে রাখলেন, মেয়াদ বাড়িয়ে দিলেন।"
          },
          {
            "en": "Al-Muyassar keeps the pair and adds a clause: or He has mercy on us, delays our terms and keeps us safe from His punishment. He and al-Baghawi read wa man ma'iya, and those with me, as the believers. On this reading the mercy is the mercy of more life, and the verse sets the death of the believers against their survival. Al-Qurtubi also records that some reciters, Hamza among them, read the ya' of ahlakaniya without a vowel, and that the Kufans other than Hafs did the same in ma'iya.",
            "bn": "মুয়াসসার জোড়াটা রেখে একটা কথা যোগ করেন: অথবা তিনি আমাদের উপর রহম করেন, মেয়াদ পিছিয়ে দেন আর তাঁর শাস্তি থেকে আমাদের নিরাপদ রাখেন। ওয়া মান মা'ইয়া, অর্থাৎ আমার সঙ্গে যারা আছে, তিনি ও বাগাভী দুজনেই এর অর্থ করেন মুমিনগণ। এই ব্যাখ্যায় রহমত মানে আরও কিছুদিন বেঁচে থাকা। আয়াত তখন মুমিনদের মৃত্যুকে তাদের বেঁচে থাকার মুখোমুখি দাঁড় করায়। কুরতুবী কিরাআতের একটা পার্থক্যও উল্লেখ করেন। হামযাসহ কয়েকজন কারী আহলাকানিয়া-র ইয়া হরকতবিহীন পড়েছেন, আর হাফস ছাড়া কুফার কারীরা মা'ইয়া-তেও তাই করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sense Given to Ibn 'Abbas",
          "bn": "ইবন আব্বাস (রাঃ)-এর দেওয়া অর্থ"
        },
        "p": [
          {
            "en": "Al-Baghawi then records a second reading, introduced with qila, it is said. On it, ahlakaniya Allahu means if He destroys me by punishing me, and those with me, and rahimana means or has mercy on us by forgiving us. He closes the paragraph with the words: this is the meaning of the statement of Ibn 'Abbas. No chain for that attribution appears in the text fetched, so the reading is reported here exactly as al-Baghawi frames it, as a sense he ascribes to Ibn 'Abbas.",
            "bn": "এরপর বাগাভী আরেকটি ব্যাখ্যা উল্লেখ করেন, কীলা, অর্থাৎ বলা হয়, এই শব্দ দিয়ে। সেই ব্যাখ্যায় আহলাকানিয়াল্লাহু মানে, তিনি যদি আমাকে শাস্তি দিয়ে ধ্বংস করেন, আর আমার সঙ্গীদেরও। আর রাহিমানা মানে, অথবা আমাদের মাফ করে দিয়ে রহম করেন। অনুচ্ছেদটি তিনি শেষ করেন এই কথায়: এটাই ইবন আব্বাস (রাঃ)-এর কথার অর্থ। যে লেখাটি আনা হয়েছে, তাতে এই সম্বন্ধের কোনো সনদ নেই। তাই ব্যাখ্যাটি এখানে ঠিক সেভাবেই রাখা হলো যেভাবে বাগাভী সাজিয়েছেন: ইবন আব্বাস (রাঃ)-এর বলে তিনি যে অর্থ উল্লেখ করেছেন।"
          },
          {
            "en": "Al-Baghawi spells out the reasoning on this reading. We, with our faith, are afraid that He may destroy us for our sins, because His judgement is carried out upon us; so who will protect you and keep His punishment from you, while you disbelieve? On his wording the believers' own fear is the starting point, and the disbelievers' position is measured against it. If those who believe do not treat their own safety as settled, the question asks what protection could be left for those who reject Him.",
            "bn": "এই ব্যাখ্যার যুক্তিটা বাগাভী খুলে বলেন। ঈমান থাকা সত্ত্বেও আমরা ভয় করি, তিনি আমাদের গুনাহের কারণে আমাদের ধ্বংস করতে পারেন, কারণ তাঁর ফয়সালা আমাদের উপর কার্যকর হয়। তাহলে তোমরা কুফরের উপর থেকে কার আশ্রয় পাবে, কে তোমাদের তাঁর শাস্তি থেকে আটকাবে? বাগাভীর ভাষ্যে শুরুটা হয় মুমিনদের নিজেদের ভয় থেকে, আর কাফিরদের অবস্থা মাপা হয় সেই ভয়ের পাশে রেখে। যারা ঈমান এনেছে তারাই যখন নিজেদের নিরাপত্তাকে নিশ্চিত ধরে নেয় না, তখন যারা তাঁকে অস্বীকার করে, তাদের জন্য আর কোন আশ্রয় বাকি থাকে?"
          },
          {
            "en": "The two readings are kept here side by side. The first, found in at-Tabari, al-Qurtubi, al-Baghawi and al-Muyassar, sets death against longer life. The second, which al-Baghawi ascribes in meaning to Ibn 'Abbas, sets punishment against forgiveness. Al-Baghawi gives the first as his own gloss and the second under qila, and he does not refute it. The second carries a note of humility on al-Baghawi's wording, and this article does not press it beyond what he reports or choose between the two.",
            "bn": "দুটি ব্যাখ্যাই এখানে পাশাপাশি রাখা হলো। প্রথমটি পাওয়া যায় তাবারী, কুরতুবী, বাগাভী ও মুয়াসসারে। সেখানে মৃত্যুর মুখোমুখি দাঁড়ায় দীর্ঘ জীবন। দ্বিতীয়টি বাগাভী অর্থের দিক থেকে ইবন আব্বাস (রাঃ)-এর সঙ্গে যুক্ত করেছেন। সেখানে শাস্তির মুখোমুখি দাঁড়ায় মাগফিরাত। প্রথমটি বাগাভীর নিজের ব্যাখ্যা, দ্বিতীয়টি তিনি এনেছেন কীলা দিয়ে, তবে খণ্ডন করেননি। বাগাভীর ভাষায় দ্বিতীয়টিতে বিনয়ের একটা সুর আছে। এই লেখা সেটাকে তাঁর বর্ণনার বাইরে টেনে নেয় না, আর দুটির কোনোটিকে বেছেও নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Could Give Them Refuge?",
          "bn": "তাদের আশ্রয় দেবে কে?"
        },
        "p": [
          {
            "en": "The commentators gloss yujiru, protects, with verbs of shielding. Al-Muyassar asks: then who is this who will guard you and hold back from you a painful, aching punishment? Al-Baghawi has: who will protect you and keep it from you? At-Tabari explains 'adhabin alim as a punishment that is aching and painful, and then names it: that is the punishment of the Fire. On each of these glosses the verse is not asking about a passing hardship in this world but about the punishment of the Hereafter.",
            "bn": "ইউজীরু, অর্থাৎ রক্ষা করে, শব্দটির ব্যাখ্যায় তাফসীরকারেরা আড়াল করা আর ঠেকানোর ক্রিয়া ব্যবহার করেন। মুয়াসসারের প্রশ্ন: তাহলে কে সে, যে তোমাদের পাহারা দেবে আর যন্ত্রণাদায়ক, কষ্টদায়ক শাস্তি তোমাদের থেকে আটকে রাখবে? বাগাভী লেখেন: কে তোমাদের রক্ষা করবে, কে তা তোমাদের থেকে ঠেকাবে? তাবারী 'আযাবিন আলীম-এর অর্থ করেন বেদনাদায়ক, কষ্টদায়ক শাস্তি, তারপর নাম ধরে বলেন: সেটা জাহান্নামের আযাব। এই সব ব্যাখ্যাতেই আয়াতের প্রশ্ন দুনিয়ার কোনো ক্ষণিক কষ্ট নিয়ে নয়, আখিরাতের শাস্তি নিয়ে।"
          },
          {
            "en": "Ibn Kathir turns the question into a command: khallisu anfusakum, save yourselves. There is no rescuer for you from Allah, he says, except tawba, inaba and return to His religion, that is, repentance, turning back to Him, and coming home to His way. What you wish on us, punishment and exemplary penalty, will not help you. The verse asks who could protect them, and Ibn Kathir names the only thing that could. It is not a person at all, but a turning of their own.",
            "bn": "ইবন কাসীর প্রশ্নটাকে একটা আদেশে রূপ দেন: খাল্লিসূ আনফুসাকুম, নিজেদের বাঁচাও। তিনি বলেন, আল্লাহর পাকড়াও থেকে তোমাদের উদ্ধার করার কিছু নেই, তওবা, ইনাবা আর তাঁর দ্বীনে ফিরে আসা ছাড়া। অর্থাৎ গুনাহ থেকে ফেরা, তাঁর দিকে মন ফেরানো আর তাঁর পথে ফিরে আসা। আমাদের জন্য তোমরা যে শাস্তি আর দৃষ্টান্তমূলক দণ্ড কামনা করো, তা তোমাদের কোনো কাজে আসবে না। আয়াত জানতে চায়, কে তাদের রক্ষা করবে। ইবন কাসীর জানিয়ে দেন একমাত্র কী তা পারে। সেটা কোনো মানুষ নয়, তাদের নিজেদের ফিরে আসা।"
          },
          {
            "en": "Al-Baghawi adds of the punishment that it will fall on them without doubt. As-Sa'di gives the reason: because you disbelieved in the signs of Allah and became deserving of the punishment, a punishment whose falling on you has been made certain. The verse names the threatened by a description, al-kafirin, the disbelievers, and as-Sa'di's reason shows why the description matters. The danger lay in the disbelief itself, which no one else's death removes; read with Ibn Kathir, the way out was through that same door.",
            "bn": "শাস্তি প্রসঙ্গে বাগাভী যোগ করেন, তা তাদের উপর আসবেই, এতে কোনো সন্দেহ নেই। সা'দী কারণটা বলেন: কেননা তোমরা আল্লাহর আয়াতকে অস্বীকার করেছ আর শাস্তির যোগ্য হয়ে গেছ, এমন শাস্তি যার আসা তোমাদের উপর নিশ্চিত হয়ে আছে। আয়াত হুমকির পাত্রদের নাম দেয় একটা গুণ দিয়ে: আল-কাফিরীন, অস্বীকারকারীরা। সা'দীর দেওয়া কারণ বুঝিয়ে দেয়, এই গুণটাই কেন আসল। বিপদ ছিল অস্বীকারের ভেতরেই, আর অন্য কারও মৃত্যু তা মুছে দেয় না। ইবন কাসীরের কথার পাশে রাখলে বোঝা যায়, বেরোনোর পথও ছিল সেই একই দরজা দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Watching the Wrong Life",
          "bn": "ভুল জীবনের দিকে চোখ"
        },
        "p": [
          {
            "en": "At-Tabari draws the conclusion for the listeners. Neither our death nor our life saves the disbelievers from Allah's punishment, so you have no need to hasten the coming of the Hour and the descent of the punishment; that will not benefit you, rather it is a great affliction upon you. Al-Qurtubi says almost the same: you have no need to lie in wait for us, nor to hasten the Hour. Both read the verse as cutting the link the opponents had drawn between his end and their safety.",
            "bn": "তাবারী শ্রোতাদের জন্য উপসংহার টানেন। আমাদের মৃত্যু বা আমাদের জীবন, কোনোটাই কাফিরদের আল্লাহর শাস্তি থেকে বাঁচায় না। তাই কিয়ামত তাড়াতাড়ি ডেকে আনার বা শাস্তি নামিয়ে আনার তাড়া তোমাদের নেই। তাতে তোমাদের কোনো উপকার নেই, বরং তা তোমাদের জন্য বড় এক বিপদ। কুরতুবীর কথাও প্রায় একই: আমাদের নিয়ে ওত পেতে থাকার দরকার তোমাদের নেই, কিয়ামত তাড়াতাড়ি চাওয়ারও নয়। দুজনের পাঠেই আয়াতটি সেই যোগসূত্র কেটে দেয়, যা বিরোধীরা নবী ﷺ-এর মৃত্যু আর নিজেদের নিরাপত্তার মধ্যে টেনেছিল।"
          },
          {
            "en": "That ties the verse to what comes before it. In 67:25 they asked when the promise would come, if the believers were truthful, and in 67:27 the faces of those who disbelieve are distressed when they see it drawing near. As-Sa'di ends his gloss on their effort itself: your toil and your eagerness for my ruin bring you no benefit and avail you nothing. They had fixed their eyes on the life of the man who warned them, while the life in question was their own.",
            "bn": "এভাবে আয়াতটি আগের আয়াতগুলোর সঙ্গে জুড়ে যায়। ৬৭:২৫ আয়াতে তারা জানতে চেয়েছিল, মুমিনরা সত্যবাদী হলে প্রতিশ্রুতি কবে আসবে। আর ৬৭:২৭ আয়াতে সেটাকে কাছে আসতে দেখে কাফিরদের মুখ মলিন হয়ে যায়। সা'দী তাঁর ব্যাখ্যা শেষ করেন তাদের চেষ্টার কথা দিয়েই: আমার ধ্বংসের জন্য তোমাদের এই খাটুনি আর এই আগ্রহ তোমাদের কোনো উপকারে আসবে না, কিছুই এনে দেবে না। তাদের চোখ আটকে ছিল সতর্ককারীর জীবনের উপর। অথচ প্রশ্নটা ছিল তাদের নিজেদের জীবন নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ar-Rahman in the Next Command",
          "bn": "পরের আদেশে আর-রহমান"
        },
        "p": [
          {
            "en": "Two more commands to say close the surah. In 67:29 the Prophet ﷺ is told to say that He is ar-Rahman, the Most Merciful, in whom we believe and on whom we rely, and that they will come to know who is in clear error. Ibn Kathir sets 11:123 beside it: so worship Him and rely upon Him. Then 67:30 asks who could bring flowing water if theirs sank away. Both are only pointed to here; the second has its own article.",
            "bn": "সূরার শেষে আরও দুটি 'বলো' আদেশ আছে। ৬৭:২৯ আয়াতে নবী ﷺ-কে বলতে বলা হয়েছে, তিনি আর-রহমান, পরম দয়াময়, আমরা তাঁর উপর ঈমান এনেছি আর তাঁর উপরই ভরসা করেছি। আর শীঘ্রই তারা জানবে কে স্পষ্ট গোমরাহিতে আছে। ইবন কাসীর পাশে রাখেন ১১:১২৩ আয়াত: সুতরাং তাঁরই ইবাদত করো আর তাঁর উপরই ভরসা করো। তারপর ৬৭:৩০ আয়াত প্রশ্ন করে, তাদের পানি যদি মাটির গভীরে চলে যায়, কে এনে দেবে প্রবহমান পানি? এখানে দুটির দিকে শুধু ইঙ্গিত করা হলো। দ্বিতীয়টির আলাদা লেখা আছে।"
          },
          {
            "en": "One link is visible on the page. The verb rahimana, He had mercy on us, and the name ar-Rahman in the next verse come from the same root. The believers' fate is left in Allah's hands, to destroy or to have mercy, and in the next breath they name Him the Most Merciful and say they rely on Him. An earlier question in the surah, 67:21, has a similar shape: who is it that could provide for you, if He withheld His provision?",
            "bn": "পাতার উপরেই একটা যোগসূত্র চোখে পড়ে। রাহিমানা, তিনি আমাদের উপর রহম করলেন, আর পরের আয়াতের নাম আর-রহমান, দুটিই একই ধাতু থেকে এসেছে। মুমিনদের পরিণতি ছেড়ে দেওয়া হয়েছে আল্লাহর হাতে, তিনি ধ্বংস করুন বা রহম করুন। আর পরের নিঃশ্বাসেই তারা তাঁকে ডাকে পরম দয়াময় নামে, জানায় যে তাঁর উপরই তাদের ভরসা। সূরার আগের একটি প্রশ্ন, ৬৭:২১, প্রায় একই গড়নের: তিনি যদি রিযিক বন্ধ করে দেন, তবে কে আছে যে তোমাদের রিযিক দেবে?"
          },
          {
            "en": "On sources: none of the commentaries fetched for this verse attaches a hadith to it, so none is quoted here, and none of them reports an occasion of revelation for it. Ma'arif al-Qur'an gives a grouped note on 67:23 to 67:29, but that note says nothing specific about this verse. What is said above rests on the six Arabic commentaries named and on the English abridgement of Ibn Kathir, which matches his Arabic here.",
            "bn": "উৎস প্রসঙ্গে: এই আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো হাদীস উদ্ধৃত হয়নি। কোনোটি এর শানে নুযূলও বলেনি। মাআরিফুল কুরআন ৬৭:২৩ থেকে ৬৭:২৯ পর্যন্ত একসঙ্গে একটি আলোচনা করেছে, তবে তাতে এই আয়াত নিয়ে আলাদা কিছু নেই। উপরের সব কথা দাঁড়িয়ে আছে নাম উল্লেখ করা ছয়টি আরবি তাফসীর আর ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণের উপর, যা এখানে তাঁর আরবির সঙ্গে মিলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mending One's Own Account",
          "bn": "নিজের হিসাব নিজে মেলানো"
        },
        "p": [
          {
            "en": "The verse describes what the text describes: people in Makkah who denied the Messenger ﷺ and waited for his death. It licenses nothing against any living person or community. It does not let a reader cast those around him as the disbelievers of this verse, or read today's quarrels into it. Its question was put to people who had heard the warning from the Prophet ﷺ himself, and the commentators answer it for them with a door left open: repentance and return.",
            "bn": "আয়াতটি ঠিক ততটুকুই বলে, যতটুকু এর ভাষা বলে: মক্কার সেই লোকেরা, যারা রাসূল ﷺ-কে অস্বীকার করেছিল আর তাঁর মৃত্যুর অপেক্ষায় ছিল। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। আশপাশের মানুষকে এই আয়াতের কাফির বানানোর অধিকার এটি পাঠককে দেয় না, আজকের ঝগড়া-বিবাদ এর ভেতরে টেনে আনারও না। প্রশ্নটা করা হয়েছিল এমন লোকদের, যারা সতর্কবাণী শুনেছিল নবী ﷺ-এর নিজের মুখে। আর তাফসীরকারেরা তাদের জন্যও জবাব দেন একটা খোলা দরজা রেখে: তওবা আর ফিরে আসা।"
          },
          {
            "en": "What reaches the reader is the shape of the mistake. A person can feel safe because someone else is in trouble, or wait for a critic to fall silent instead of answering what he said. The verse turns the eye back. Whatever happens to others, the question stands: what protects me? Ibn Kathir's answer is the same for anyone who asks it, repentance and return, and on the reading al-Baghawi gives from Ibn 'Abbas, the believers asked it of themselves first.",
            "bn": "পাঠকের কাছে যা পৌঁছায়, তা হলো ভুলটার চেহারা। অন্য কেউ বিপদে আছে বলে মানুষ নিজেকে নিরাপদ ভাবতে পারে। কিংবা সমালোচকের কথার জবাব না দিয়ে অপেক্ষা করতে পারে, কবে সে চুপ হবে। আয়াতটি চোখ ফিরিয়ে আনে নিজের দিকে। অন্যদের যা-ই হোক, প্রশ্নটা থেকে যায়: আমাকে বাঁচাবে কী? ইবন কাসীরের জবাব যে-ই প্রশ্ন করুক তার জন্য একই: তওবা আর ফিরে আসা। আর বাগাভী ইবন আব্বাস (রাঃ) থেকে যে অর্থ দেন, সেই পাঠে প্রশ্নটা মুমিনরা সবার আগে করেছিল নিজেদেরই।"
          }
        ]
      }
    ]
  },
  "67:30": {
    "sections": [
      {
        "h": {
          "en": "Al-Mulk Closes on Water",
          "bn": "পানিতে এসে মুলকের সমাপ্তি"
        },
        "p": [
          {
            "en": "Qul ara'aytum in asbaha ma'ukum ghawran fa-man ya'tikum bi-ma'in ma'in: say, have you considered, if your water were to sink away, who then could bring you flowing water? This is the last verse of al-Mulk. Ibn Kathir ends his comment on it by noting that the tafsir of Surat Tabarak is complete, and as-Sa'di and al-Qurtubi likewise close the surah with praise of Allah. A surah that opened in 67:1 with the dominion in His hand ends on something as near as the water in a cup.",
            "bn": "কুল আরাআইতুম ইন আসবাহা মাউকুম গাওরান, ফামান ইয়া'তীকুম বিমাইন মাঈন: বলো, তোমরা কি ভেবে দেখেছ, তোমাদের পানি যদি ভূগর্ভে নেমে যায়, তাহলে কে তোমাদের প্রবহমান পানি এনে দেবে? এটি সূরা মুলকের শেষ আয়াত। ইবন কাসীর এর ব্যাখ্যা শেষ করেন এই কথা বলে যে সূরা তাবারাকের তাফসীর এখানে সমাপ্ত। সা'দী আর কুরতুবীও আল্লাহর প্রশংসা দিয়ে সূরাটি শেষ করেন। যে সূরার শুরু ৬৭:১ আয়াতে, যেখানে রাজত্ব তাঁর হাতে, তার শেষ হয় এমন এক জিনিসে, যা পেয়ালার পানির মতোই কাছের।"
          },
          {
            "en": "The verse is also the last of three in a row that each open with qul, say. In 67:28 the first asks the deniers to consider: whether Allah destroys the Prophet ﷺ and those with him or has mercy on them, who will shelter the disbelievers from a painful punishment? In 67:29 the second states a creed: He is the Most Merciful, we believe in Him and on Him we rely. The third returns to have you considered, and turns from the punishment of the next world to a drink of water in this one.",
            "bn": "আয়াতটি পরপর এমন তিনটি আয়াতের শেষটি, যাদের প্রতিটি শুরু হয়েছে কুল, অর্থাৎ বলো, দিয়ে। ৬৭:২৮ আয়াতে প্রথমটি অস্বীকারকারীদের ভেবে দেখতে বলে: আল্লাহ নবী ﷺ আর তাঁর সঙ্গীদের ধ্বংস করুন বা তাঁদের উপর দয়া করুন, কাফিরদের মর্মান্তিক শাস্তি থেকে কে আশ্রয় দেবে? ৬৭:২৯ আয়াতে দ্বিতীয়টি একটি আকীদা ঘোষণা করে: তিনিই দয়াময়, আমরা তাঁর উপর ঈমান এনেছি আর তাঁরই উপর ভরসা করি। তৃতীয়টি আবার ফিরে আসে 'তোমরা কি ভেবে দেখেছ' প্রশ্নে, আর পরকালের শাস্তি থেকে মনোযোগ ফেরায় এই দুনিয়ার এক চুমুক পানির দিকে।"
          },
          {
            "en": "At-Tabari reads the command as given to the Prophet ﷺ for these polytheists, whom he calls al-'adilun bi-llah, those who set up equals with Allah. Al-Qurtubi names the audience outright: ya ma'shar Quraysh, O company of Quraysh. The Muyassar also has the Messenger speak to the polytheists, and renders ara'aytum as akhbiruni, tell me. So the verse is first an argument put to a particular people, and only after that a question every reader can hear addressed to himself.",
            "bn": "তাবারীর পাঠে আদেশটি নবী ﷺ-কে দেওয়া হয়েছে এই মুশরিকদের উদ্দেশে, যাদের তিনি বলেন আল-আদিলূনা বিল্লাহ, অর্থাৎ যারা আল্লাহর সমকক্ষ দাঁড় করায়। কুরতুবী শ্রোতাদের নাম সরাসরি বলেন: ইয়া মা'শারা কুরাইশ, হে কুরাইশের দল। মুয়াসসারেও রাসূল কথা বলছেন মুশরিকদের সঙ্গে, আর সেখানে আরাআইতুম শব্দের অর্থ দেওয়া হয়েছে আখবিরূনী, অর্থাৎ আমাকে বলো। তাই আয়াতটি প্রথমে একটি নির্দিষ্ট জনগোষ্ঠীর সামনে রাখা যুক্তি, তার পরেই এমন এক প্রশ্ন, যা প্রত্যেক পাঠক নিজের দিকে ছোড়া বলে শুনতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ghawr: Beyond the Bucket",
          "bn": "গাওর: বালতির নাগালের বাইরে"
        },
        "p": [
          {
            "en": "Ghawr is the word for the water's flight. Al-Qurtubi gives the verb, ghara al-ma'u yaghuru ghawran, the water sank, and glosses it as nadaba, it drained away. Ghawr is the verbal noun, and here it stands where an adjective would be expected: water that is ghawr, not merely gha'ir, sinking. Al-Qurtubi calls this description by the masdar for intensity, as Arabs say of a man that he is 'adl, justice itself, or rida, contentment itself. At-Tabari records the same point, introduced with wa-qila, it has been said.",
            "bn": "পানির হারিয়ে যাওয়া বোঝাতে শব্দটি গাওর। কুরতুবী ক্রিয়াটি দেন এভাবে: গারাল মাউ ইয়াগূরু গাওরান, পানি নিচে নেমে গেল, আর এর ব্যাখ্যা দেন নাদাবা দিয়ে, অর্থাৎ পানি শুকিয়ে সরে গেল। গাওর হলো ক্রিয়াবাচক বিশেষ্য, অথচ এখানে তা বসেছে বিশেষণের জায়গায়: পানি শুধু গাইর বা নিম্নগামী নয়, পানি যেন নিজেই গাওর। কুরতুবীর মতে এ হলো জোর বোঝাতে মাসদার দিয়ে বিশেষণ দেওয়া, যেমন আরবরা কোনো মানুষকে বলে আদল, যেন সে ন্যায় নিজেই, কিংবা রিদা, যেন সে সন্তুষ্টি নিজেই। তাবারীও একই কথা উল্লেখ করেন, ওয়া কীলা, অর্থাৎ 'বলা হয়েছে' বলে।"
          },
          {
            "en": "The glosses then measure how far the water has gone. At-Tabari and al-Qurtubi say gha'iran, sunken so that the buckets cannot reach it, and at-Tabari has Sa'id ibn Jubayr say the same, la tanaluhu-d-dila'. Qatada and ad-Dahhak, in at-Tabari's report, say only dhahiban, gone. Al-Baghawi adds hands to the buckets. Ibn Kathir goes further down: gone into the earth, sinking, out of reach of iron axes and strong forearms. The Muyassar shuts every door at once: you would not reach it by any means.",
            "bn": "এরপর ব্যাখ্যাগুলো মেপে দেখায়, পানি কতটা দূরে চলে গেছে। তাবারী ও কুরতুবী বলেন গাইরান, এমনভাবে নেমে গেছে যে বালতি আর তার নাগাল পায় না। তাবারী সাঈদ ইবন জুবাইরের মুখেও একই কথা আনেন: লা তানালুহুদ দিলা। তাবারীর বর্ণনায় কাতাদা ও দাহহাক শুধু বলেন যাহিবান, চলে গেছে। বাগাভী বালতির সঙ্গে হাতও যোগ করেন। ইবন কাসীর আরও গভীরে যান: মাটির ভেতরে নিচের দিকে চলে গেছে, লোহার কোদাল কিংবা শক্ত বাহুও সেখানে পৌঁছাতে পারে না। মুয়াসসার এক কথায় সব দরজা বন্ধ করে দেয়: কোনো উপায়েই তোমরা তার কাছে পৌঁছাতে পারবে না।"
          },
          {
            "en": "Ibn Kathir also sets the word against its opposite: al-gha'ir is the reverse of an-nabi', water that springs up. That pairing prepares the verse's second half. Sinking water is the picture of loss; water that rises and runs over the ground is the picture of supply. The verse does not explain how a well fails. It asks who could undo the failure, and the commentators' buckets, hands and axes show how little human reach can do once the water has gone where only its Creator can follow.",
            "bn": "ইবন কাসীর শব্দটিকে তার বিপরীতের পাশে রাখেন: আল-গাইর হলো আন-নাবি'র উল্টো, অর্থাৎ যে পানি উপরে উঠে আসে। এই জোড়াটাই আয়াতের দ্বিতীয় অংশের জন্য পথ তৈরি করে। নিচে নেমে যাওয়া পানি হারানোর ছবি; উপরে উঠে মাটির উপর দিয়ে বয়ে চলা পানি জোগানের ছবি। কূপ কীভাবে শুকিয়ে যায়, আয়াত তা ব্যাখ্যা করে না। আয়াত জানতে চায়, এই ক্ষতি কে ফিরিয়ে দিতে পারে। আর তাফসীরকারদের বালতি, হাত আর কোদাল দেখিয়ে দেয়, পানি যখন এমন জায়গায় চলে যায় যেখানে কেবল তার স্রষ্টাই পৌঁছান, তখন মানুষের নাগাল কত সামান্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Ma'in, Glossed Four Ways",
          "bn": "মাঈনের চার রকম ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ma'in, the water named in the question, gathered several glosses, and each notices something different. Flowing is the most common. Al-Qurtubi gives jarin, running, from Qatada and ad-Dahhak, and at-Tabari reports the same from both. Al-Baghawi has it from Ibn 'Abbas (RA) through 'Ata'. Ibn Kathir stacks three words, nabi', sa'ih, jarin 'ala wajhi-l-ard: springing, spreading, running over the face of the earth. The Muyassar joins two senses in one phrase: water running over the ground, plain to the eyes.",
            "bn": "প্রশ্নে যে পানির কথা বলা হয়েছে, সেই মাঈন শব্দের কয়েক রকম ব্যাখ্যা এসেছে, আর প্রতিটির নজর ভিন্ন জিনিসে। সবচেয়ে প্রচলিত অর্থ প্রবহমান। কুরতুবী কাতাদা ও দাহহাক থেকে আনেন জারিন, অর্থাৎ বয়ে চলা, আর তাবারীও দুজনের কাছ থেকে একই কথা বর্ণনা করেন। বাগাভী এ অর্থ আনেন ইবন আব্বাস (রাঃ) থেকে, আতার সূত্রে। ইবন কাসীর পরপর তিনটি শব্দ সাজান: নাবি', সাইহ, জারিন আলা ওয়াজহিল আরদ, অর্থাৎ উৎসারিত, ছড়িয়ে পড়া, মাটির বুকে বয়ে চলা। মুয়াসসার একটি বাক্যে দুটি অর্থ জুড়ে দেয়: মাটির উপর দিয়ে বয়ে চলা পানি, যা চোখে স্পষ্ট দেখা যায়।"
          },
          {
            "en": "Visible is the second sense. At-Tabari's own gloss is water that the eyes see on the surface, and he reports Sa'id ibn Jubayr saying simply az-zahir, the evident. Al-Qurtubi carries this sense from Ibn 'Abbas (RA) and names the form behind it: on this reading ma'in is maf'ul, the pattern of something acted upon, water that eyes see. Al-Baghawi sets it squarely against ghawr. Sunken water is beyond hands and buckets; ma'in is water the eyes see and the hands and buckets reach.",
            "bn": "দ্বিতীয় অর্থ দৃশ্যমান। তাবারীর নিজের ব্যাখ্যা হলো, এমন পানি যা চোখ উপরিভাগে দেখতে পায়। আর তিনি সাঈদ ইবন জুবাইর থেকে বর্ণনা করেন শুধু একটি শব্দ: আয-যাহির, স্পষ্ট। কুরতুবী এ অর্থ আনেন ইবন আব্বাস (রাঃ) থেকে, আর এর পেছনের রূপটিও বলেন: এই পাঠে মাঈন হলো মাফঊল, অর্থাৎ যার উপর কাজ ঘটে, এমন পানি যা চোখ দেখে। বাগাভী একে সরাসরি গাওরের বিপরীতে দাঁড় করান। নেমে যাওয়া পানি হাত ও বালতির নাগালের বাইরে; আর মাঈন হলো সেই পানি, যা চোখে দেখা যায় আর হাত ও বালতি যার নাগাল পায়।"
          },
          {
            "en": "The third sense comes from another root. Al-Qurtubi reports an unnamed view, introduced with wa-qila, that ma'in is from ma'ana al-ma', the water grew plentiful, so the word follows the pattern fa'il and means abundant. He lists this beside the derivation from the eye and does not choose between them. The fourth sense is taste. At-Tabari reports through his chain to Ibn 'Abbas (RA) that bi-ma'in ma'in means bi-ma'in 'adhb, sweet water, and al-Qurtubi carries this as a second report from him. So Ibn 'Abbas is quoted for flowing, visible and sweet, by different routes.",
            "bn": "তৃতীয় অর্থ এসেছে ভিন্ন এক ধাতু থেকে। কুরতুবী ওয়া কীলা বলে একটি মত আনেন, যার বক্তার নাম নেই: মাঈন এসেছে মাআনাল মা' থেকে, অর্থাৎ পানি প্রচুর হলো। তাহলে শব্দটি ফাঈল ওজনে, আর অর্থ প্রচুর পানি। চোখ থেকে আসা ব্যাখ্যার পাশে তিনি এটিও রাখেন, কোনোটিকে বেছে নেন না। চতুর্থ অর্থ স্বাদের। তাবারী নিজের সনদে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন যে বিমাইন মাঈন মানে বিমাইন আযব, মিঠা পানি। কুরতুবীও এটিকে তাঁর থেকে দ্বিতীয় বর্ণনা হিসেবে আনেন। ফলে ভিন্ন ভিন্ন সূত্রে ইবন আব্বাসের নামে তিনটি অর্থই এসেছে: প্রবহমান, দৃশ্যমান আর মিঠা।"
          }
        ]
      },
      {
        "h": {
          "en": "Zamzam and the Well of Maymun",
          "bn": "যমযম আর মাইমূনের কূপ"
        },
        "p": [
          {
            "en": "Some commentators give the verse a local address. Al-Qurtubi, having named Quraysh as the audience, adds that their water came from two wells, the well of Zamzam and the well of Maymun. Al-Baghawi reports that al-Kalbi and Muqatil said the verse means the water of Zamzam. Neither builds a story on this; they only say whose water was meant first. For the people first addressed, your water was not an abstraction. It was the wells they drew from every day, and the question asked them to picture those wells dry.",
            "bn": "কিছু তাফসীরকার আয়াতটিকে একটি নির্দিষ্ট জায়গার সঙ্গে যুক্ত করেন। কুরতুবী শ্রোতা হিসেবে কুরাইশের নাম বলার পর জানান, তাদের পানি আসত দুটি কূপ থেকে: যমযম কূপ আর মাইমূনের কূপ। বাগাভী বর্ণনা করেন, কালবী ও মুকাতিল বলেছেন, এখানে উদ্দেশ্য যমযমের পানি। এ নিয়ে কেউই কোনো কাহিনি দাঁড় করান না; তাঁরা শুধু বলেন, প্রথমে কার পানির কথা বলা হয়েছিল। যাদের প্রথম সম্বোধন করা হয়েছিল, তাদের কাছে 'তোমাদের পানি' কোনো বিমূর্ত কথা ছিল না। তা ছিল সেই কূপগুলো, যেখান থেকে তারা রোজ পানি তুলত। আর প্রশ্নটি তাদের বলেছিল সেই কূপগুলোকে শুকনো কল্পনা করতে।"
          },
          {
            "en": "Other commentators keep the reference general. The Muyassar speaks of your water that you drink from. As-Sa'di widens it to all that water does for a household: water that you drink, and with which you water your livestock, your trees and your crops. Ma'arif al-Qur'an pictures the water people draw from their wells with ease, suddenly gone into the depths. The two approaches do not clash. The first audience heard a threat to Zamzam, and every later hearer can hear a threat to whatever well, river or pipe keeps him alive.",
            "bn": "অন্য তাফসীরকারেরা কথাটিকে সাধারণ রাখেন। মুয়াসসার বলে, তোমাদের সেই পানি, যা তোমরা পান করো। সা'দী একে বিস্তৃত করেন একটি সংসারে পানির সব কাজ পর্যন্ত: যে পানি তোমরা পান করো, যা দিয়ে তোমাদের পশু, গাছপালা আর ফসলে পানি দাও। মাআরিফুল কুরআন এমন ছবি আঁকে: কূপ থেকে মানুষ যে পানি সহজে তুলে আনে, তা হঠাৎ গভীরে হারিয়ে গেছে। দুটি পথ পরস্পরবিরোধী নয়। প্রথম শ্রোতারা শুনেছিল যমযমের উপর হুমকি। আর পরের প্রত্যেক শ্রোতা শুনতে পারেন সেই কূপ, নদী বা পাইপের উপর হুমকি, যা তাকে বাঁচিয়ে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Else Could Bring It?",
          "bn": "আর কে তা এনে দিতে পারে?"
        },
        "p": [
          {
            "en": "As-Sa'di names the grammar of the question: istifham bi-ma'na-n-nafy, a question in the sense of a denial. Fa-man ya'tikum, who will bring it to you, means: no one can do this except Allah the Exalted. The Muyassar writes the implied answer into its paraphrase: who other than Allah will bring you flowing water? Ma'arif al-Qur'an makes the same point in plain words: do they have any power through which to obtain pure running water? Obviously, it says, the answer is in the negative.",
            "bn": "সা'দী প্রশ্নটির ব্যাকরণ চিহ্নিত করেন: ইসতিফহাম বিমা'নান নাফই, অর্থাৎ অস্বীকারের অর্থে প্রশ্ন। ফামান ইয়া'তীকুম, কে তোমাদের তা এনে দেবে, এর মানে: মহান আল্লাহ ছাড়া কেউই তা পারে না। মুয়াসসার নিজের ব্যাখ্যার ভেতরেই উহ্য উত্তরটা লিখে দেয়: আল্লাহ ছাড়া আর কে তোমাদের প্রবহমান পানি এনে দেবে? মাআরিফুল কুরআন একই কথা সহজ ভাষায় বলে: বিশুদ্ধ প্রবহমান পানি পাওয়ার কোনো ক্ষমতা কি তাদের আছে? স্পষ্টতই, সেখানে বলা হয়েছে, উত্তর হলো না।"
          },
          {
            "en": "Al-Qurtubi draws the argument to its end. Asked this, they have no way out except to say that only Allah will bring it. Then, he says, tell them: why do you associate with Him those who are unable to bring it to you? The question does not set out to prove that Allah sends water; it relies on the hearers already knowing it. What it exposes is the gap between that knowledge and a worship shared with others who cannot send a single drop. The hearers' own answer becomes the case against them.",
            "bn": "কুরতুবী যুক্তিটিকে শেষ পর্যন্ত টেনে নেন। এ প্রশ্নের সামনে তাদের এ কথা বলা ছাড়া কোনো উপায় থাকে না যে আল্লাহ ছাড়া কেউ তা আনবে না। তখন, তিনি বলেন, তাদের বলো: যে তোমাদের কাছে তা আনতে অক্ষম, তাকে কেন তাঁর সঙ্গে শরীক করো? আল্লাহই যে পানি পাঠান, প্রশ্নটি তা প্রমাণ করতে বসে না; শ্রোতারা যে আগে থেকেই তা জানে, প্রশ্নটি তার উপর ভর করে। প্রশ্নটি যা খুলে দেখায় তা হলো এই জানা আর এমন সত্তাদের সঙ্গে ভাগ করা ইবাদতের মাঝের ফাঁক, যারা একটি ফোঁটাও পাঠাতে পারে না। শ্রোতাদের নিজেদের উত্তরই তাদের বিরুদ্ধে প্রমাণ হয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sunken Water in al-Kahf",
          "bn": "সূরা কাহফে নেমে যাওয়া পানি"
        },
        "p": [
          {
            "en": "Al-Qurtubi refers the reader back to what he wrote in Surat al-Kahf on the word and in Surat al-Mu'minun on the meaning. The word ghawr occurs in al-Kahf at 18:41, in the warning given by his companion to the owner of two gardens: or its water will become sunken, so that you will never be able to seek it. There a single man's orchard is threatened; here the water of a whole people. The phrasing is nearly the same, asbaha ma'uha ghawran beside asbaha ma'ukum ghawran.",
            "bn": "কুরতুবী পাঠককে ফিরিয়ে দেন সূরা কাহফে শব্দটি নিয়ে আর সূরা মু'মিনূনে অর্থটি নিয়ে তাঁর আগের আলোচনার দিকে। গাওর শব্দটি সূরা কাহফে আছে ১৮:৪১ আয়াতে, দুই বাগানের মালিককে তার সঙ্গীর দেওয়া সতর্কবাণীতে: অথবা তার পানি ভূগর্ভে নেমে যাবে, ফলে তুমি কখনো তার খোঁজ পাবে না। সেখানে হুমকি একজন মানুষের বাগানের উপর, এখানে গোটা এক জনগোষ্ঠীর পানির উপর। শব্দগুলোও প্রায় এক: সেখানে আসবাহা মাউহা গাওরান, এখানে আসবাহা মাউকুম গাওরান।"
          },
          {
            "en": "In al-Mu'minun, 23:18 states the rule behind the threat: We sent down water from the sky in measure and settled it in the earth, and We are able to take it away. As-Sa'di introduces 67:30 as Allah telling of His sole ownership of blessings, above all water, from which He made every living thing, in words that echo 21:30. Within al-Mulk, 67:21 has already asked a question of the same shape: who could provide for you if He withheld His provision? At the close, that general provision narrows to water.",
            "bn": "সূরা মু'মিনূনে ২৩:১৮ আয়াত এই হুমকির পেছনের নিয়মটি বলে দেয়: আমি আকাশ থেকে পরিমিত পানি নামিয়েছি, তারপর তা যমীনে স্থির করে রেখেছি, আর তা সরিয়ে নিতেও আমি অবশ্যই সক্ষম। সা'দী ৬৭:৩০ আয়াতের শুরুতে বলেন, এখানে আল্লাহ জানাচ্ছেন যে সব নিয়ামতের মালিক তিনি একাই, বিশেষ করে পানির, যা থেকে তিনি প্রতিটি প্রাণবান জিনিস বানিয়েছেন। তাঁর কথায় ২১:৩০ আয়াতের প্রতিধ্বনি শোনা যায়। সূরা মুলকের ভেতরেও ৬৭:২১ আয়াত একই গড়নের প্রশ্ন আগেই করেছে: তিনি যদি তাঁর রিযক বন্ধ করে দেন, কে তোমাদের রিযক দেবে? সূরার শেষে এসে সেই সাধারণ রিযক সংকুচিত হয়ে দাঁড়ায় পানিতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise for Water in Measure",
          "bn": "পরিমাণমতো পানির জন্য প্রশংসা"
        },
        "p": [
          {
            "en": "Ibn Kathir turns the threat into thanks. No one can bring flowing water except Allah, so it is from His favour and generosity that He made the waters spring up for you and run through every region of the earth, according to what the servants need of little or much. Then he ends: fa-lillahi-l-hamdu wa-l-minna, to Allah belong the praise and the favour. The abridged English Ibn Kathir heads the verse as a reminder of His blessing in springing water, and of the threat that it could be taken away.",
            "bn": "ইবন কাসীর হুমকিটিকে শোকরে রূপ দেন। আল্লাহ ছাড়া কেউ প্রবহমান পানি আনতে পারে না। তাই এ তাঁর অনুগ্রহ ও দানশীলতা যে তিনি তোমাদের জন্য পানির ধারা উৎসারিত করেছেন আর পৃথিবীর সব অঞ্চলে তা বইয়ে দিয়েছেন, বান্দাদের প্রয়োজন অনুযায়ী, কম হোক বা বেশি। তারপর তিনি শেষ করেন: ফালিল্লাহিল হামদু ওয়াল মিন্নাহ, সব প্রশংসা আর অনুগ্রহ আল্লাহরই। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ আয়াতটির শিরোনাম দেয় এভাবে: উৎসারিত পানির নিয়ামতের কথা মনে করানো, আর তা কেড়ে নেওয়ার হুমকি।"
          },
          {
            "en": "Placed after 67:29, the question tests the creed just spoken. There the believers said: He is the Most Merciful, we believe in Him and on Him we rely. The abridged Ibn Kathir explains this as relying on Him in all of our affairs, and cites 11:123, so worship Him and rely upon Him. The very next verse names the most ordinary affair there is. Whoever has truly said that on Him we rely has already answered the question of who brings the water, before it is even asked.",
            "bn": "৬৭:২৯ আয়াতের পরে এসে প্রশ্নটি সদ্য উচ্চারিত আকীদাটির পরীক্ষা নেয়। সেখানে মুমিনরা বলেছিল: তিনিই দয়াময়, আমরা তাঁর উপর ঈমান এনেছি আর তাঁরই উপর ভরসা করি। সংক্ষিপ্ত ইবন কাসীর এর ব্যাখ্যা দেন, আমাদের সব কাজে তাঁর উপর ভরসা, আর উদ্ধৃত করেন ১১:১২৩ আয়াত: কাজেই তাঁর ইবাদত করো আর তাঁর উপর ভরসা রাখো। ঠিক পরের আয়াতটি এমন এক কাজের নাম নেয়, যার চেয়ে সাধারণ কিছু নেই। যে সত্যিই বলেছে, আমরা তাঁরই উপর ভরসা করি, কে পানি আনে সে প্রশ্নের উত্তর সে প্রশ্ন করার আগেই দিয়ে রেখেছে।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a sound hadith to it. Al-Baghawi ends his comment with a report from Abu Hurayra (RA) about a surah of thirty verses that interceded for a man, which he names as Tabarak. That report concerns the whole surah, not this verse, and its wording and grading are set out with 67:1 and 67:2. Ma'arif al-Qur'an mentions a tradition about words to say after reciting this verse, but names no collection or grading, so it is not repeated here.",
            "bn": "এই আয়াতের জন্য পড়া কোনো তাফসীরই এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। বাগাভী তাঁর ব্যাখ্যা শেষ করেন আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা দিয়ে, ত্রিশ আয়াতের এমন এক সূরা সম্পর্কে যা এক ব্যক্তির জন্য সুপারিশ করেছিল, আর তিনি সূরাটির নাম বলেন তাবারাক। সেই বর্ণনা গোটা সূরা নিয়ে, এই আয়াত নিয়ে নয়। এর শব্দ ও মান ৬৭:১ ও ৬৭:২ আয়াতের আলোচনায় দেওয়া আছে। মাআরিফুল কুরআন এই আয়াত তিলাওয়াতের পর কী বলতে হবে সে বিষয়ে একটি বর্ণনার কথা বলে, কিন্তু কোনো গ্রন্থ বা মানের নাম দেয় না। তাই এখানে তা আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Drinking as a Guest",
          "bn": "মেহমানের মতো পান করা"
        },
        "p": [
          {
            "en": "The lesson is dependence, and it sits on the table. The verse does not ask the reader to fear drought or to forecast anything; it asks him to notice that the water he has today is brought, not owned. Ibn Kathir's word for it is fadl, favour, and his response is praise. Whoever reads the last verse of al-Mulk and then drinks a glass of water can practise that praise at once. A guest who is served water also does not pour it on the ground, and reliance on the Giver sits well with care for the gift.",
            "bn": "শিক্ষাটা নির্ভরতার, আর তা আমাদের খাবার টেবিলেই রাখা। আয়াতটি পাঠককে খরার ভয় দেখায় না, কোনো ভবিষ্যদ্বাণীও করতে বলে না। আয়াত চায়, সে লক্ষ করুক: আজ তার কাছে যে পানি আছে, তা তাকে এনে দেওয়া হয়েছে, সে এর মালিক নয়। ইবন কাসীর একে বলেন ফাদল, অনুগ্রহ, আর তাঁর প্রতিক্রিয়া প্রশংসা। যে সূরা মুলকের শেষ আয়াত পড়ে তারপর এক গ্লাস পানি পান করে, সে তখনই সেই প্রশংসার চর্চা করতে পারে। মেহমানকে পানি দেওয়া হলে সে তা মাটিতে ঢেলে ফেলে না; দাতার উপর ভরসা আর দানের যত্ন একসঙ্গেই চলে।"
          },
          {
            "en": "The verse was first put, as an argument, to people described as setting up equals with Allah. It describes that audience and that argument; it licenses nothing against any living person or community, and gives no one the right to call a shortage of water a punishment on others. Its edge turns inward, asking each reader whether his own reliance matches what 67:29 has just made him say. Al-Mulk opened with Him in whose hand is the dominion, and it closes by asking who else could bring a draught of flowing water.",
            "bn": "আয়াতটি প্রথমে যুক্তি হিসেবে রাখা হয়েছিল এমন লোকদের সামনে, যাদের বর্ণনা দেওয়া হয়েছে আল্লাহর সমকক্ষ দাঁড় করানো লোক বলে। আয়াত সেই শ্রোতা আর সেই যুক্তির বর্ণনা দেয়; আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। পানির অভাবকে অন্যদের উপর শাস্তি বলে ঘোষণা করার অধিকারও এটি কাউকে দেয় না। এর ধার ভেতরের দিকে ফেরানো: প্রত্যেক পাঠককে এটি জিজ্ঞেস করে, ৬৭:২৯ আয়াত তাকে দিয়ে যা বলিয়েছে, তার নিজের ভরসা কি তার সঙ্গে মেলে? সূরা মুলক শুরু হয়েছিল তাঁকে দিয়ে, রাজত্ব যাঁর হাতে, আর শেষ হয় এই প্রশ্নে: আর কে এক চুমুক প্রবহমান পানি এনে দিতে পারে?"
          }
        ]
      }
    ]
  }
});
