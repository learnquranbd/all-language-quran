/**
 * Tadabbur long-form articles — surah 61.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "61:2": {
    "sections": [
      {
        "h": {
          "en": "A Question That Cuts",
          "bn": "যে প্রশ্ন বিঁধে যায়"
        },
        "p": [
          {
            "en": "Ya ayyuha-lladhina amanu, lima taquluna ma la taf'alun: O you who have believed, why do you say what you do not do? Surah as-Saff opens with everything in the heavens and the earth glorifying Allah, then turns straight to the believers with a question. At-Tabari glosses the address as you who have believed Allah and His Messenger, and the question as: why do you say a word that you do not confirm by action, so that your deeds run against your words?",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, লিমা তাকূলূনা মা লা তাফআলূন: হে মুমিনগণ, তোমরা যা কর না তা কেন বল? সূরা আস-সাফ শুরু হয় এই ঘোষণা দিয়ে যে আসমান ও যমীনে যা কিছু আছে সবই আল্লাহর মহিমা ঘোষণা করে। তারপরই সূরাটি সোজা মুমিনদের দিকে ফিরে একটি প্রশ্ন রাখে। তাবারী সম্বোধনের ব্যাখ্যা দেন: যারা আল্লাহ ও তাঁর রসূলকে সত্য বলে মেনেছ। আর প্রশ্নটা তাঁর ভাষায় এমন: যে কথা তোমরা কাজ দিয়ে সত্য করে দেখাও না, তা কেন বল? এতে তো তোমাদের আমল তোমাদের কথার উল্টো পথে চলে।"
          },
          {
            "en": "Al-Qurtubi names the form of the question: it is asked by way of denial and rebuke, against a person who says of himself some good that he does not do. He then divides the fault by time. If the claim is about the past, it is a lie; if it is about the future, it is a broken promise; and both, he says, are blameworthy. The Muyassar reads the verse in the same two directions, why do you make a promise or say something and then not carry it out, and calls it a rebuke of anyone whose deed contradicts his word.",
            "bn": "কুরতুবী প্রশ্নটির ধরন চিনিয়ে দেন। এ প্রশ্ন অস্বীকার ও তিরস্কারের, তার বিরুদ্ধে যে নিজের সম্পর্কে এমন ভালো কাজের কথা বলে যা সে করে না। তারপর তিনি দোষটিকে সময় দিয়ে দুই ভাগ করেন। দাবিটা অতীতের হলে সেটা মিথ্যা, আর ভবিষ্যতের হলে সেটা ওয়াদা ভঙ্গ। তাঁর মতে দুটোই নিন্দনীয়। মুয়াসসারও আয়াতটি এই দুই দিক থেকেই পড়ে: তোমরা কেন ওয়াদা কর, কিংবা কোনো কথা বল, অথচ তা পূরণ কর না? মুয়াসসারের ভাষায় এটি তার প্রতি ভর্ৎসনা, যার কাজ তার কথার বিপরীত।"
          }
        ]
      },
      {
        "h": {
          "en": "Great in Hatefulness",
          "bn": "আল্লাহর কাছে চরম অপছন্দের"
        },
        "p": [
          {
            "en": "The next verse gives the weight: kabura maqtan 'inda-llahi an taqulu ma la taf'alun, greatly hateful in the sight of Allah is it that you say what you do not do. At-Tabari restates it plainly: your saying what you do not do has become great in hatefulness with your Lord. Ma'arif al-Qur'an renders it severely hateful in Allah's sight. The clause ma la taf'alun is repeated word for word, so that 61:3 hands the question of 61:2 back to the listener as a verdict.",
            "bn": "পরের আয়াত কথাটির ভার জানিয়ে দেয়: কাবুরা মাকতান ইনদাল্লাহি আন তাকূলূ মা লা তাফআলূন, তোমরা যা কর না তা বলা আল্লাহর দৃষ্টিতে বড়ই ঘৃণার। তাবারী কথাটা সহজ করে আবার বলেন: তোমরা যা কর না তা বলা তোমাদের রবের কাছে ঘৃণার দিক থেকে বিরাট হয়ে গেছে। মাআরিফুল কুরআন এর অর্থ করে, আল্লাহর দৃষ্টিতে কঠিন ঘৃণার কাজ। মা লা তাফআলূন অংশটি হুবহু ফিরে এসেছে। ফলে ৬১:২ আয়াতে যা ছিল প্রশ্ন, ৬১:৩ আয়াতে তা-ই শ্রোতার সামনে ফিরে আসে রায় হয়ে।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a ruling from the words what you do not do. To claim that one will do something while having no real intention of doing it is, it says, a major sin and a cause of Allah's wrath, and 61:3 applies to exactly that case. Where the intention is genuine but the claim leans wholly on one's own strength, it calls the claim reprehensible, since it does not suit the station of servanthood. Its counsel is plain: there is no need to announce the deed; if the occasion comes, do it, and if a promise must be made, say If Allah wills.",
            "bn": "মা লা তাফআলূন, যা তোমরা কর না, এই কথা থেকে মাআরিফুল কুরআন একটি বিধান বের করে। করার কোনো সত্যিকার নিয়ত ছাড়াই কোনো কাজ করব বলে দাবি করা তার মতে কবীরা গুনাহ এবং আল্লাহর ক্রোধ ডেকে আনার কারণ। ৬১:৩ আয়াত ঠিক এই অবস্থার কথাই বলে। আর নিয়ত খাঁটি, কিন্তু দাবির পুরো ভরসা নিজের শক্তির উপর, সে ক্ষেত্রে দাবিটিকে সে মাকরূহ বলে, কারণ এটা বান্দার মর্যাদার সঙ্গে মানায় না। তার পরামর্শ সোজা। কাজের ঘোষণা দেওয়ার দরকারই নেই, সুযোগ এলে করে ফেলুন। আর ওয়াদা যদি করতেই হয়, তবে ইনশাআল্লাহ বলুন।"
          }
        ]
      },
      {
        "h": {
          "en": "If We Knew the Dearest Deed",
          "bn": "প্রিয়তম আমলটি জানতে পারলে"
        },
        "p": [
          {
            "en": "At-Tabari says plainly that the people of interpretation differed over why this verse came down. The first view, in his words, is that it was sent as a reproach from Allah to some believers who wished to know the best of deeds; Allah told them, and once they knew it they fell short. He gives it from Ibn 'Abbas (RA): before fighting was prescribed, people said they wished Allah would show them the deed He loves most. When it was prescribed, some disliked it and found it hard, and the verse came down.",
            "bn": "তাবারী খোলাখুলি বলেন, এ আয়াত কেন নাযিল হলো তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তাঁর ভাষায় প্রথম মত হলো, কিছু মুমিন জানতে চেয়েছিলেন সবচেয়ে উত্তম আমল কোনটি। আল্লাহ তাদের জানিয়ে দিলেন, আর জানার পর তারা পিছিয়ে পড়লেন। তখন আল্লাহর পক্ষ থেকে ভর্ৎসনা হিসেবে আয়াতটি আসে। এ মত তিনি আনেন ইবন আব্বাস (রাঃ) থেকে। জিহাদ ফরয হওয়ার আগে লোকেরা বলতেন, আল্লাহ যদি আমাদের জানিয়ে দিতেন তাঁর কাছে সবচেয়ে প্রিয় আমল কোনটি! জিহাদ ফরয হলে কিছু লোকের কাছে তা অপছন্দ ও কঠিন ঠেকল, আর তখন আয়াতটি নাযিল হলো।"
          },
          {
            "en": "A second chain from Ibn 'Abbas (RA), also in at-Tabari, carries no hesitation at all: people said that if they knew the deed Allah loves most they would do it, and He revealed these verses up to bunyanun marsus, showing them that deed. From Mujahid, at-Tabari names the speakers as a group of the Ansar that included 'Abdullah ibn Rawaha (RA). When the verse came, Ibn Rawaha said: I will stay bound to Allah's path until I die. He was killed a martyr.",
            "bn": "তাবারীতেই ইবন আব্বাস (রাঃ) থেকে আরেকটি সূত্র আছে, যেখানে পিছিয়ে পড়ার কোনো কথা নেই। লোকেরা বলেছিলেন, আল্লাহর কাছে সবচেয়ে প্রিয় আমল কোনটি জানলে আমরা তা করতাম। আল্লাহ বুনয়ানুম মারসূস পর্যন্ত আয়াতগুলো নাযিল করে তাদের সেই আমলের সন্ধান দিলেন। মুজাহিদ থেকে তাবারী বক্তাদের পরিচয়ও দেন: আনসারদের একটি দল, যাদের মধ্যে ছিলেন আবদুল্লাহ ইবন রাওয়াহা (রাঃ)। আয়াত নাযিল হলে ইবন রাওয়াহা বললেন, মৃত্যু পর্যন্ত আমি আল্লাহর পথে আটকে থাকব। পরে তিনি শহীদ হন।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Salam's Gathering",
          "bn": "ইবন সালামের সেই মজলিস"
        },
        "p": [
          {
            "en": "At-Tirmidhi records the gathering from 'Abdullah ibn Salam (RA): \"A group of us Companions of the Messenger of Allah sat talking, and we said: 'If we knew which deed was most beloved to Allah then we would do it.' So Allah, Most High, revealed: Whatsoever is in the heavens and whatsoever is on the earth glorifies Allah. And He is Almighty, the All-Wise. O you who believe! Why do you say that which you do not do?\" Ibn Salam said: \"So the Messenger of Allah recited it to us.\"",
            "bn": "তিরমিযী আবদুল্লাহ ইবন সালাম (রাঃ) থেকে মজলিসটির কথা বর্ণনা করেন: \"রসূলুল্লাহ ﷺ-এর সাহাবীদের একটি দল আমরা বসে আলাপ করছিলাম। আমরা বললাম, আল্লাহর কাছে কোন আমল সবচেয়ে প্রিয় তা যদি জানতাম, তবে তা-ই করতাম। তখন মহান আল্লাহ নাযিল করলেন: আসমানে যা আছে আর যমীনে যা আছে সবই আল্লাহর মহিমা ঘোষণা করে, তিনি মহাপরাক্রান্ত, প্রজ্ঞাময়। হে মুমিনগণ, তোমরা যা কর না তা কেন বল?\" ইবন সালাম বলেন: \"তারপর রসূলুল্লাহ ﷺ আমাদের তা পড়ে শোনালেন।\""
          },
          {
            "en": "The report then runs down its chain, each narrator saying that the one before him recited the surah to them. At-Tirmidhi attaches no grade to it; he notes only that the narrator Muhammad ibn Kathir was contradicted over its chain from al-Awza'i. Al-Qurtubi gives the same report from ad-Darimi's Musnad, and Ibn Kathir a related wording from Imam Ahmad. Al-Qurtubi also quotes Ibn al-'Arabi, who calls the report of their wish a hadith with no harm in it, la ba'sa bihi.",
            "bn": "এরপর বর্ণনাটি তার সনদ ধরে নিচে নেমে আসে। প্রত্যেক বর্ণনাকারী বলেন, তাঁর আগের জন সূরাটি তাঁদের পড়ে শুনিয়েছিলেন। তিরমিযী এর কোনো মান উল্লেখ করেননি। তিনি শুধু জানান, আওযাঈ থেকে এর সনদ বর্ণনায় মুহাম্মাদ ইবন কাসীরের সঙ্গে অন্যদের মতভেদ হয়েছে। কুরতুবী একই বর্ণনা আনেন দারিমীর মুসনাদ থেকে, আর ইবন কাসীর ইমাম আহমাদ থেকে কাছাকাছি আরেকটি ভাষ্য দেন। কুরতুবী ইবনুল আরাবীর কথাও উদ্ধৃত করেন। তাঁর মতে তাদের সেই আকাঙ্ক্ষার বর্ণনাটি এমন হাদীস যাতে কোনো সমস্যা নেই, লা বা'সা বিহি।"
          },
          {
            "en": "Other reports tie the falling short to Uhud. Al-Baghawi gives it from the exegetes in general: Allah revealed that He loves those who fight in His cause in a row, they were tested with it at Uhud, and they turned back. Ibn Kathir has the same from Muqatil ibn Hayyan, al-Qurtubi from al-Kalbi, and both al-Baghawi and al-Qurtubi from Muhammad ibn Ka'b, in whose version the pledge was made after the news of the reward of the martyrs of Badr. Ma'arif al-Qur'an, for its part, holds that the Companions in these reports meant what they said and their intention was genuine.",
            "bn": "অন্য কিছু বর্ণনা পিছিয়ে পড়ার ঘটনাটিকে উহুদের সঙ্গে জুড়ে দেয়। বাগাভী তা আনেন তাফসীরকারদের সাধারণ বক্তব্য হিসেবে: আল্লাহ নাযিল করলেন যে তিনি তাদের ভালোবাসেন যারা সারিবদ্ধ হয়ে তাঁর পথে লড়াই করে। উহুদের দিন এ দিয়েই তাদের পরীক্ষা হলো, আর তারা পিঠ ফিরিয়ে নিল। ইবন কাসীর একই কথা আনেন মুকাতিল ইবন হাইয়ান থেকে, কুরতুবী কালবী থেকে, আর বাগাভী ও কুরতুবী দুজনেই মুহাম্মাদ ইবন কা'ব থেকে। তাঁর বর্ণনায় অঙ্গীকারটি এসেছিল বদরের শহীদদের পুরস্কারের খবর শোনার পর। অন্যদিকে মাআরিফুল কুরআনের মত হলো, এসব বর্ণনার সাহাবীরা মন থেকেই কথাটা বলেছিলেন, তাদের নিয়ত ছিল খাঁটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Claiming a Deed Not Done",
          "bn": "না করা কাজের দাবি"
        },
        "p": [
          {
            "en": "At-Tabari's second view is that the verse rebuked some of the Companions of the Messenger ﷺ, one of whom would boast of a good deed he had not done, saying I did this and that. From Qatada he relates: I was told it concerned fighting; a man would say I fought and I did, when he had not, and Allah admonished them with the severest admonition. Al-Baghawi gives it from Qatada and ad-Dahhak: I fought, I thrust, I struck, when he had not. Al-Qurtubi has it from Mihran and ad-Dahhak.",
            "bn": "তাবারীর দ্বিতীয় মত হলো, আয়াতটি রসূলুল্লাহ ﷺ-এর কিছু সাহাবীকে ভর্ৎসনা করেছে। তাদের কেউ কেউ এমন ভালো কাজের বড়াই করতেন যা তিনি করেননি, বলতেন, আমি এটা করেছি, ওটা করেছি। কাতাদা থেকে তিনি বর্ণনা করেন: আমি শুনেছি এটা জিহাদ নিয়ে। কেউ বলত, আমি লড়েছি, এটা করেছি, অথচ সে তা করেনি। আল্লাহ তাদের সবচেয়ে কঠিন উপদেশ দিলেন। বাগাভী তা আনেন কাতাদা ও দাহহাক থেকে: আমি লড়েছি, বর্শা চালিয়েছি, আঘাত করেছি, অথচ কিছুই করেনি। কুরতুবী একই কথা আনেন মিহরান ও দাহহাক থেকে।"
          },
          {
            "en": "Al-Qurtubi adds a story from Suhayb (RA). A man had harmed the Muslims at Badr, and Suhayb killed him. Another man told the Prophet ﷺ, I killed so-and-so, and the Prophet ﷺ was glad. 'Umar ibn al-Khattab and 'Abd ar-Rahman ibn 'Awf (RA) said to Suhayb that the other man had falsely claimed the killing. Suhayb told the Prophet ﷺ, who asked, Is that so, Abu Yahya? He said, Yes, by Allah. Al-Qurtubi says the verse then came down about the false claimant.",
            "bn": "কুরতুবী সুহাইব (রাঃ) থেকে একটি ঘটনাও আনেন। বদরের দিন এক লোক মুসলিমদের খুব কষ্ট দিয়েছিল, আর সুহাইব তাকে হত্যা করেন। আরেকজন এসে নবী ﷺ-কে বলল, অমুককে আমি মেরেছি। শুনে নবী ﷺ খুশি হলেন। উমার ইবনুল খাত্তাব ও আবদুর রহমান ইবন আওফ (রাঃ) সুহাইবকে বললেন, ওই লোকটি মিথ্যা করে হত্যার কৃতিত্ব নিজের নামে নিয়েছে। সুহাইব নবী ﷺ-কে জানালে তিনি জিজ্ঞেস করলেন, আবু ইয়াহইয়া, ব্যাপারটা কি এমনই? তিনি বললেন, আল্লাহর কসম, হ্যাঁ। কুরতুবী বলেন, তখন মিথ্যা দাবিদারের ব্যাপারে আয়াতটি নাযিল হয়।"
          },
          {
            "en": "A last report, from Ibn Zayd in both al-Baghawi and al-Qurtubi, places the verse among the hypocrites. In al-Qurtubi's wording they told the Prophet ﷺ and his Companions that if they went out to fight, they would go out and fight with them; when the believers went out, they drew back. These are the commentators' reports, and none is chosen here. The verse describes what the text describes and licenses nothing against any living person or community.",
            "bn": "শেষ বর্ণনাটি ইবন যায়দের, বাগাভী ও কুরতুবী দুজনেই তা এনেছেন। এতে আয়াতটি মুনাফিকদের প্রসঙ্গে। কুরতুবীর ভাষায় তারা নবী ﷺ ও তাঁর সাহাবীদের বলত, তোমরা যুদ্ধে বের হলে আমরাও তোমাদের সঙ্গে বের হব, লড়াই করব। কিন্তু মুমিনরা যখন বের হলেন, তারা পিছিয়ে রইল। এগুলো তাফসীরকারদের বর্ণনা, এখানে কোনোটিকেই বেছে নেওয়া হয়নি। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে। আজকের কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুরই অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Promise Binds",
          "bn": "ওয়াদা যে দায় চাপায়"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a rebuke of anyone who makes a promise, or says something, and does not keep it. That is why, he says, some of the early scholars took it as proof that keeping a promise is binding without condition, whether or not breaking it costs the other person anything. They also cited a hadith from the two Sahihs, which al-Bukhari records in his Sahih from Abu Hurayrah (RA): \"The signs of a hypocrite are three: whenever he speaks, he lies; whenever he promises, he breaks it; and whenever he is trusted, he betrays.\"",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন তাদের প্রতি ভর্ৎসনা হিসেবে, যারা ওয়াদা করে বা কোনো কথা দেয়, অথচ তা রাখে না। তাঁর মতে এ কারণেই সালাফের কিছু আলেম এ আয়াত দিয়ে প্রমাণ করেছেন যে ওয়াদা রক্ষা করা নিঃশর্তভাবে ওয়াজিব, ওয়াদা ভাঙলে যাকে কথা দেওয়া হয়েছে তার কোনো ক্ষতি হোক বা না হোক। তাঁরা দুই সহীহ গ্রন্থের একটি হাদীসও দলিল হিসেবে আনেন। বুখারী তাঁর সহীহ গ্রন্থে আবু হুরায়রা (রাঃ) থেকে তা বর্ণনা করেছেন: \"মুনাফিকের আলামত তিনটি: যখন কথা বলে, মিথ্যা বলে; যখন ওয়াদা করে, তা ভঙ্গ করে; আর যখন তার কাছে আমানত রাখা হয়, খিয়ানত করে।\""
          },
          {
            "en": "Al-Qurtubi goes further: the verse obliges anyone who binds himself to an act of obedience to fulfil it. He quotes Ibn al-'Arabi on vows. A vow made purely to draw near to Allah, such as I owe Allah a prayer or a fast, must be kept by consensus. A vow hung on a condition, such as if my absent one returns I will give charity, is disputed: Malik and Abu Hanifa hold it binding, and ash-Shafi'i in one of his statements does not. Ibn al-'Arabi takes the verse's general wording as his proof.",
            "bn": "কুরতুবী আরও এগিয়ে বলেন, আনুগত্যের কোনো কাজ যে নিজের উপর বাধ্যতামূলক করে নেয়, এ আয়াত তার উপর তা পূরণ করা ওয়াজিব করে দেয়। মানত প্রসঙ্গে তিনি ইবনুল আরাবীর কথা উদ্ধৃত করেন। শুধু আল্লাহর নৈকট্যের জন্য করা মানত, যেমন আল্লাহর জন্য আমার উপর একটি নামায বা একটি রোযা, তা পূরণ করা সর্বসম্মতভাবে জরুরি। আর শর্তের সঙ্গে ঝুলিয়ে রাখা মানত, যেমন আমার প্রবাসী মানুষটি ফিরে এলে সদকা করব, তা নিয়ে মতভেদ আছে। মালিক ও আবু হানীফার মতে তা পালন করতে হবে, আর শাফিঈর এক বক্তব্য অনুযায়ী করতে হবে না। ইবনুল আরাবী আয়াতের ব্যাপক ভাষাকেই নিজের দলিল ধরেন।"
          },
          {
            "en": "On promises, Ibn al-'Arabi says a promise tied to a cause, such as if you marry I will help you with a dinar, binds by the jurists' consensus, and of a bare promise he says the correct view to him is that it must be kept in every case unless there is an excuse. Al-Qurtubi then quotes Malik, who did not see a bare promise of a gift as binding, and explains: a judge does not enforce it, but in noble character, yes. He cites 2:177 on those who keep their covenants, and 19:54, where Isma'il (AS) was true to his promise.",
            "bn": "ওয়াদা প্রসঙ্গে ইবনুল আরাবী বলেন, কোনো কারণের সঙ্গে বাঁধা ওয়াদা, যেমন তুমি বিয়ে করলে এক দীনার দিয়ে সাহায্য করব, ফকীহদের সর্বসম্মতিতে পালনীয়। আর নিছক ওয়াদা সম্পর্কে তাঁর কথা, তাঁর কাছে সঠিক মত হলো ওযর না থাকলে সব অবস্থায় তা রক্ষা করতে হবে। এরপর কুরতুবী মালিকের মত আনেন। কাউকে কিছু দান করার নিছক ওয়াদাকে মালিক বাধ্যতামূলক মনে করতেন না। কুরতুবী এর ব্যাখ্যা দেন: বিচারক তা আদায় করতে বাধ্য করবেন না, তবে উত্তম চরিত্রের দাবি হলো তা রাখা। তিনি উল্লেখ করেন ২:১৭৭, যেখানে অঙ্গীকার রক্ষাকারীদের কথা আছে, আর ১৯:৫৪, যেখানে ইসমাঈল (আঃ) ওয়াদায় সত্যবাদী।"
          }
        ]
      },
      {
        "h": {
          "en": "The Preacher and His Gap",
          "bn": "বক্তা ও তার ফাঁক"
        },
        "p": [
          {
            "en": "Does the verse reach the one who urges others to good? The commentators answer differently. As-Sa'di's gloss includes him: why do you speak of good and urge it, perhaps even praising yourselves for it, while you do not do it, and forbid evil, perhaps declaring yourselves clear of it, while you are stained by it? Al-Qurtubi reports a man named al-Muthanna who said three verses kept him from preaching to people: 2:44, 11:88 and this one. He also tells of an early scholar who, asked to narrate, fell silent.",
            "bn": "অন্যকে ভালো কাজের দিকে যে ডাকে, আয়াতটি কি তার বেলাতেও খাটে? তাফসীরকারদের উত্তর এক নয়। সা'দীর ব্যাখ্যায় সে-ও এর ভেতরে পড়ে। তাঁর ভাষায়: তোমরা ভালো কাজের কথা বল, তাতে উৎসাহ দাও, হয়তো এ নিয়ে নিজেদের প্রশংসাও কর, অথচ নিজেরা তা কর না। মন্দ থেকে নিষেধ কর, হয়তো নিজেদের তা থেকে পবিত্রও দাবি কর, অথচ তাতেই তোমরা মাখামাখি। কুরতুবী মুসান্না নামের একজনের কথা আনেন, যিনি বলেছিলেন তিনটি আয়াত তাকে মানুষের সামনে ওয়াজ করা থেকে বিরত রেখেছে: ২:৪৪, ১১:৮৮ আর এই আয়াত। তিনি পূর্বসূরিদের একজনের কথাও বলেন, যাঁকে হাদীস শোনাতে বলা হলে তিনি চুপ করে ছিলেন।"
          },
          {
            "en": "Asked again, that scholar replied: do you want me to say what I do not do, and so hasten the hatred of Allah? Ma'arif al-Qur'an draws the line elsewhere. It holds that these verses concern a claim, da'wa, to do something without intending it, and not a preacher's call, da'wah, to a deed he himself neglects. That case, it says, has its own verses, such as 2:44, which shames preachers who do not practise and tells them to preach to themselves with greater force.",
            "bn": "আবার অনুরোধ করা হলে তিনি বললেন, তোমরা কি চাও আমি এমন কথা বলি যা নিজে করি না, আর এভাবে আল্লাহর ঘৃণা তাড়াতাড়ি ডেকে আনি? মাআরিফুল কুরআন সীমারেখা টানে অন্য জায়গায়। তার মতে এ আয়াতগুলো দাবি নিয়ে, অর্থাৎ নিয়ত ছাড়াই কিছু করব বলে ঘোষণা দেওয়া। যে বক্তা নিজে যা করে না তার দিকে অন্যকে ডাকে, তার ব্যাপারটা আলাদা। সে বিষয়ে আছে অন্য আয়াত, যেমন ২:৪৪। ওই আয়াত আমলহীন বক্তাদের লজ্জা দেয় এবং বলে, অন্যকে উপদেশ দেওয়ার সময় নিজেকে আরও জোর দিয়ে উপদেশ দাও।"
          },
          {
            "en": "Even so, Ma'arif al-Qur'an adds, none of this means that someone lax in good deeds should stop urging them on others, or that someone in a sin should stop forbidding it. Doing a good deed is one virtue and calling to it is another; leaving one does not require leaving the second. Through the blessing of preaching, it says, the preacher may come to do the deed himself. Where the neglected deed is obligatory or a stressed sunnah, he must keep feeling remorse for leaving it.",
            "bn": "তবু মাআরিফুল কুরআন যোগ করে, এর মানে এই নয় যে নেক আমলে যে ঢিলেমি করে, সে অন্যকে সে আমলের কথা বলা ছেড়ে দেবে। কিংবা কোনো গুনাহে যে জড়িয়ে আছে, সে অন্যকে তা থেকে নিষেধ করা বন্ধ করবে। নেক কাজ করা এক নেকি, আর তার দিকে ডাকা আরেক নেকি। একটি ছেড়ে দিলে অন্যটিও ছাড়তে হবে, এমন কোনো কথা নেই। তার মতে উপদেশ দেওয়ার বরকতে বক্তা নিজেও একদিন আমলটি করার তাওফীক পেতে পারে। তবে বাদ পড়া আমলটি ওয়াজিব বা সুন্নাতে মুয়াক্কাদা হলে তা ছেড়ে দেওয়ার জন্য তাকে বারবার অনুতপ্ত হতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Words That Wait for Deeds",
          "bn": "কথা থাকুক কাজের অপেক্ষায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi records one more reading, from Sufyan ibn 'Uyayna: why do you say what is not in your hands, when you do not know whether you will do it or not? On that reading the reproach falls on the speaking itself, and it meets Ma'arif al-Qur'an's counsel to leave the deed unannounced, or to tie it to If Allah wills. Between the two stands Ibn Rawaha (RA) in at-Tabari's report, whose answer to the verse was a pledge he then kept with his life.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা আনেন সুফইয়ান ইবন উয়াইনা থেকে: যা তোমাদের হাতে নেই, তা কেন বল, যখন তোমরা জানই না যে তা করবে কি করবে না? এই ব্যাখ্যায় তিরস্কারটা পড়ে বলার উপরেই। আর এখানে এসে তা মিলে যায় মাআরিফুল কুরআনের পরামর্শের সঙ্গে: কাজের ঘোষণা না দেওয়া, কিংবা ইনশাআল্লাহর সঙ্গে বেঁধে দেওয়া। এ দুইয়ের মাঝখানে দাঁড়িয়ে আছেন তাবারীর বর্ণনার ইবন রাওয়াহা (রাঃ)। আয়াতের জবাবে তিনি একটি অঙ্গীকার করেছিলেন, আর জীবন দিয়ে সেটি রক্ষা করেছিলেন।"
          },
          {
            "en": "Two verses on, 61:4 names what Allah loves: those who fight in His cause in a row, as if they were a structure firmly joined; Ibn Kathir relays Ibn 'Abbas (RA) that its parts are cemented so it does not move. At 61:14 the surah closes by calling the believers to be helpers of Allah, as the disciples answered 'Isa (AS). Between the question and that call, the verse leaves the reader one test before each promise: will I do this?",
            "bn": "দুই আয়াত পরে ৬১:৪ জানিয়ে দেয় আল্লাহ কাদের ভালোবাসেন: যারা তাঁর পথে সারিবদ্ধ হয়ে লড়াই করে, যেন তারা মজবুতভাবে জোড়া লাগানো এক প্রাচীর। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন: এর অংশগুলো একটির সঙ্গে আরেকটি গাঁথা, তাই তা নড়ে না। ৬১:১৪ আয়াতে সূরাটি শেষ হয় মুমিনদের আল্লাহর সাহায্যকারী হওয়ার ডাক দিয়ে, যেমন হাওয়ারীরা ঈসা (আঃ)-এর ডাকে সাড়া দিয়েছিলেন। প্রশ্ন আর ডাকের মাঝখানে আয়াতটি পাঠকের হাতে একটি পরীক্ষা রেখে যায়। প্রতিটি ওয়াদার আগে নিজেকে জিজ্ঞেস করুন: আমি কি এটা সত্যিই করব?"
          }
        ]
      }
    ]
  },
  "61:3": {
    "sections": [
      {
        "h": {
          "en": "Four Words of Weight",
          "bn": "চার শব্দে কথার ওজন"
        },
        "p": [
          {
            "en": "Kabura maqtan 'inda-llahi an taqulu ma la taf'alun: great is it in hatefulness with Allah that you say what you do not do. The verse has nine Arabic words, and its last three, ma la taf'alun, have just been heard at the end of 61:2. That verse asked why. Whom it first addressed is told in the reflection on 61:2. What is new here is the opening four words.",
            "bn": "কাবুরা মাকতান ইনদাল্লাহি আন তাকূলূ মা লা তাফআলূন: তোমরা যা কর না তা বলা আল্লাহর কাছে বড়ই ঘৃণার। আয়াতে আরবি শব্দ নয়টি। শেষের তিনটি, মা লা তাফআলূন, একটু আগেই ৬১:২ আয়াতের শেষে শোনা গেছে। সেখানে ছিল প্রশ্ন, কেন। কাদের প্রথম এ কথা বলা হয়েছিল, তা ৬১:২ আয়াতের আলোচনায় আছে। এখানে নতুন হলো শুরুর চারটি শব্দ।"
          },
          {
            "en": "Ibn Kathir explains how the two verses join. The question in 61:2 was already a disapproval, and with these words, he writes, Allah emphasised that disapproval. As-Sa'di hears a question still sounding under the statement and puts it in two parts. Does this blameworthy state befit the believers? Or is it not among the greatest hatefulness with Allah that a servant should say what he does not do? The first asks who they are, the second before whom they stand.",
            "bn": "দুই আয়াতের যোগসূত্র ইবন কাসীর বুঝিয়ে দেন। ৬১:২ আয়াতের প্রশ্নটাই ছিল আপত্তি, আর এই কথাগুলো দিয়ে আল্লাহ সেই আপত্তিকে আরও জোরালো করেছেন। সা'দী এ ঘোষণার ভেতরেও প্রশ্নের সুর শোনেন, আর তা দুই ভাগে সাজান। এমন নিন্দনীয় অবস্থা কি মুমিনদের মানায়? বান্দা যা করে না তা বলবে, এটা কি আল্লাহর কাছে সবচেয়ে বড় ঘৃণার কাজগুলোর একটি নয়? প্রথম প্রশ্ন মনে করিয়ে দেয় তারা কারা, দ্বিতীয়টি মনে করিয়ে দেয় তারা কার সামনে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for the Unloved",
          "bn": "মাকত শব্দের ভেতরের কথা"
        },
        "p": [
          {
            "en": "What is maqt? The Muyassar answers with bughd, hatred: great in hatred with Allah is it that you say with your tongues what you do not do. Al-Baghawi sets the two words side by side, maqt and bughd, and then gives the sense in a full sentence: Allah hates it with a severe hatred. Al-Qurtubi looks at the word itself. Maqt and maqata are both verbal nouns, he says, and a man is called maqit or mamqut when people do not love him.",
            "bn": "মাকত কী? মুয়াসসার উত্তর দেয় বুগদ শব্দ দিয়ে, অর্থাৎ ঘৃণা: তোমরা যা কর না তা মুখে বলা আল্লাহর কাছে ঘৃণার দিক থেকে গুরুতর। বাগাভী মাকত আর বুগদ শব্দ দুটি পাশাপাশি রাখেন, তারপর পুরো বাক্যে অর্থটা বলেন: আল্লাহ এটাকে কঠিনভাবে ঘৃণা করেন। কুরতুবী তাকান শব্দটির দিকে। তিনি বলেন, মাকত ও মাকাতাহ দুটিই ক্রিয়ামূল। মানুষ যাকে ভালোবাসে না, তাকে বলা হয় মাকীত বা মামকূত।"
          },
          {
            "en": "So the word is at home among people. It fits someone others have turned cold towards. The verse keeps the word and adds 'inda-llah, with Allah, and that changes whose regard is being measured. Among people an empty claim often succeeds. It earns a little admiration and is seldom checked. Someone may even be loved for the very sentence this verse calls hateful. That last thought is ours, not al-Qurtubi's.",
            "bn": "শব্দটি তাই মানুষের সমাজেরই শব্দ। অন্যদের মন যার দিক থেকে উঠে গেছে, তাকে এ শব্দে চেনানো যায়। আয়াত শব্দটি রেখে সঙ্গে জুড়ে দেয় ইনদাল্লাহ, আল্লাহর কাছে। তখন আর মানুষের চোখে মাপা হচ্ছে না। মানুষের কাছে ফাঁকা দাবি প্রায়ই কাজে দেয়। একটু বাহবা মেলে, যাচাই করে কমই কেউ। আয়াত যে কথাকে ঘৃণার বলছে, ঠিক সে কথার জন্যই কেউ হয়তো মানুষের ভালোবাসা পাচ্ছে। শেষের এ ভাবনা আমাদের, কুরতুবীর নয়।"
          },
          {
            "en": "The noun appears in four other verses, each with its own page. At 4:22 it describes a forbidden marriage, at 35:39 what disbelief adds to the disbelievers, at 40:10 a hatred greater than people's loathing of themselves, and at 40:35 disputing about the signs of Allah without authority. Beside these, a sentence that was never carried out looks small. The Qur'an uses the same noun for it. And what it calls hateful here is the saying. The verse hands no one permission to hate a person or call anyone by this word.",
            "bn": "শব্দটি আরও চারটি আয়াতে আছে, প্রতিটির আলাদা আলোচনাও আছে। ৪:২২ আয়াতে তা এক নিষিদ্ধ বিয়ের বর্ণনা। ৩৫:৩৯ আয়াতে কুফর কাফিরদের জন্য যা বাড়ায়, তার নাম। ৪০:১০ আয়াতে এমন ঘৃণা, যা নিজেদের প্রতি মানুষের ঘৃণার চেয়েও বড়। ৪০:৩৫ আয়াতে দলিল ছাড়া আল্লাহর আয়াত নিয়ে বিতর্কের পরিণাম। এসবের পাশে কাজে না আসা একটা কথাকে ছোটই দেখায়। অথচ কুরআন তার জন্যও একই শব্দ আনে। আর এখানে ঘৃণার জিনিসটা হলো ওই বলা। কোনো মানুষকে ঘৃণা করার বা কারও গায়ে এ শব্দ সেঁটে দেওয়ার অনুমতি আয়াতটি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Subject Arrives Last",
          "bn": "কী সেই জিনিস, শেষে জানা যায়"
        },
        "p": [
          {
            "en": "What exactly is great? The Arabic makes the listener wait for it. Al-Kisa'i, quoted by al-Qurtubi, says the clause an taqulu, that you say, is in the nominative, because kabura works like the verb in bi'sa rajulan akhuka, what a bad man your brother is. Al-Baghawi uses the same example, and at-Tabari reports it from some grammarians of Kufa. Al-Qurtubi also allows the clause to be a subject placed after its predicate, as if it said: your saying what you do not do is blameworthy.",
            "bn": "গুরুতর জিনিসটা আসলে কী? আরবি বাক্য শ্রোতাকে একটু অপেক্ষায় রাখে। কুরতুবীর উদ্ধৃতিতে কিসাঈ বলেন, আন তাকূলূ অর্থাৎ 'তোমাদের বলা' অংশটি পেশের অবস্থানে আছে। কারণ কাবুরা এখানে কাজ করে 'বি'সা রাজুলান আখূকা' বাক্যের ক্রিয়াটির মতো, যার অর্থ তোমার ভাই কত মন্দ লোক। বাগাভীও একই উদাহরণ দেন, আর তাবারী তা আনেন কুফার কিছু ব্যাকরণবিদ থেকে। কুরতুবী আরেকটি পথও খোলা রাখেন: অংশটি উদ্দেশ্য, এসেছে বিধেয়ের পরে। যেন বলা হলো, তোমরা যা কর না তা বলা নিন্দনীয়।"
          },
          {
            "en": "Then why is maqtan in the accusative? At-Tabari says the Arabists differed. Some grammarians of Basra took it as kabura maqtukum maqtan, your hatefulness is great as hatefulness. At-Tabari's own judgement is that the word specifies, as when one says kabura qawlan hadha-l-qawl, great as a saying is this saying. Al-Qurtubi likewise calls it a specification, and adds that some have called it a description of state. The reflection on 18:5 goes through the same question.",
            "bn": "তাহলে মাকতান শব্দে যবর কেন? তাবারী জানান, আরবি ভাষাবিদেরা এখানে একমত নন। বসরার কিছু ব্যাকরণবিদ বাক্যটি ধরেছেন এভাবে: কাবুরা মাকতুকুম মাকতান, তোমাদের ঘৃণ্যতা ঘৃণা হিসেবে বিরাট। তাবারীর নিজের রায়, শব্দটি নির্দিষ্ট করে দেয় কোন দিক থেকে গুরুতর। যেমন বলা হয় কাবুরা কাওলান হাযাল কাওল, কথা হিসেবে এ কথা গুরুতর। কুরতুবীও একে নির্দিষ্টকারী বলেন, সঙ্গে জানান কেউ কেউ একে অবস্থার বর্ণনা বলেছেন। একই প্রশ্নের বিস্তারিত আলোচনা আছে ১৮:৫ আয়াতে।"
          },
          {
            "en": "At-Tabari passes on a comparison with 40:35, where kabura maqtan stands with its subject hidden inside the verb, and the listener must look back for it. Here the subject is spoken aloud. The sentence opens with the verdict, names the One whose verdict it is, and only then says what has been judged. A first hearer learns that a thing is greatly hateful to Allah before learning that he may have done it that morning.",
            "bn": "তাবারী ৪০:৩৫ আয়াতের সঙ্গে একটি তুলনা তুলে ধরেন। সেখানেও আছে কাবুরা মাকতান, কিন্তু কর্তা লুকিয়ে আছে ক্রিয়ার ভেতরে। শ্রোতাকে তা খুঁজতে পেছনে তাকাতে হয়। এখানে কর্তা মুখে উচ্চারিত। বাক্য শুরু হয় রায় দিয়ে, তারপর জানায় রায়টা কার, সবশেষে বলে কিসের রায়। প্রথমবার যে শুনছে, সে আগে জানে একটা জিনিস আল্লাহর কাছে বড়ই ঘৃণার। তারপর টের পায়, সেদিন সকালে হয়তো সে নিজেই তা করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Report At-Tabari Preferred",
          "bn": "তাবারীর বিচারে কোন বর্ণনা এগিয়ে"
        },
        "p": [
          {
            "en": "Three accounts of the first listeners are told at 61:2: believers who had wished to know the dearest deed, men who claimed feats in battle they had not done, and, in Ibn Zayd's report, hypocrites who promised help falsely. Having listed them, at-Tabari says under 61:3 which he finds most fitting. It is the first: those who said they would do the dearest deed if they knew it, and then fell short once they did.",
            "bn": "প্রথম শ্রোতা কারা ছিলেন, তা নিয়ে তিনটি বিবরণ ৬১:২ আয়াতের আলোচনায় আছে। এক, কিছু মুমিন, যারা সবচেয়ে প্রিয় আমলটি জানতে চেয়েছিলেন। দুই, যারা যুদ্ধে এমন বীরত্বের দাবি করত যা তারা দেখায়নি। তিন, ইবন যায়দের বর্ণনায়, মুনাফিকরা, যারা সাহায্যের মিথ্যা ওয়াদা দিত। সব বলার পর ৬১:৩ আয়াতে এসে তাবারী জানান কোনটি তাঁর কাছে বেশি মানানসই। সেটি প্রথমটি: যারা বলেছিলেন আল্লাহর সবচেয়ে প্রিয় আমল জানলে তা করতেন, তারপর জানার পর তা করতে গিয়ে পিছিয়ে পড়েন।"
          },
          {
            "en": "He argues from the text. Allah addressed these words to believers, O you who have believed; had they come down about hypocrites, he says, those people would not have been called by that name or described with faith. He answers the second account as well. Had the people addressed described themselves as doing what they had never done, they would have been telling a deliberate lie, and that, he writes, was not the character of these people.",
            "bn": "তাঁর যুক্তি আয়াতের শব্দ থেকেই। আল্লাহ এখানে মুমিনদের ডেকেছেন, হে যারা ঈমান এনেছ। মুনাফিকদের নিয়ে নাযিল হলে তাদের এ নামে ডাকা হতো না, ঈমানের গুণেও চেনানো হতো না। দ্বিতীয় বিবরণের জবাবও তিনি দেন। যাদের বলা হচ্ছে, তারা যদি না করা কাজ করেছি বলে দাবি করতেন, তবে তা হতো জেনেশুনে মিথ্যা বলা। আর সেটা, তিনি লেখেন, এ মানুষগুলোর স্বভাব ছিল না।"
          },
          {
            "en": "What were they doing, then, when they spoke? They were hoping, at-Tabari answers. They expected that if they knew the deed they would do it. When they came to know, the strength of some weakened before what they had hoped to carry out, while others were strong and carried it out, and theirs was the merit and the honour. Ibn Kathir notes that this is Ibn Jarir's choice, that is, at-Tabari's. The other accounts keep their own narrators, Qatada, ad-Dahhak and Ibn Zayd, and this page does not rule between them.",
            "bn": "তাহলে কথাটা বলার সময় তারা কী করছিলেন? তাবারীর উত্তর, তারা আশা করছিলেন। ভেবেছিলেন আমলটা জানলে করে ফেলবেন। জানার পর কারও কারও শক্তি সেই আশা করা কাজের সামনে দুর্বল হয়ে পড়ল। অন্যরা শক্ত থেকে তা করে দেখালেন, আর মর্যাদা ও সম্মান হলো তাদেরই। ইবন কাসীর জানান, এটিই ইবন জারীরের অর্থাৎ তাবারীর পছন্দ করা মত। বাকি বিবরণগুলোরও নিজ নিজ বর্ণনাকারী আছেন, কাতাদা, দাহহাক ও ইবন যায়দ। কোনটি ঠিক, এ লেখা সে ফয়সালা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Easy to Wish From Afar",
          "bn": "দূর থেকে চাওয়া সহজ"
        },
        "p": [
          {
            "en": "Ibn Kathir sets two other passages beside this verse. Most scholars, he says, took the words to have come down when people wished that striving were made obligatory on them, and some drew back once it was. He compares 4:77, where people told to restrain their hands are then commanded to fight, and a party of them fears people. He also compares 47:20, where believers ask for a surah, and when it comes and mentions fighting, those with disease in their hearts stare like someone fainting at death.",
            "bn": "ইবন কাসীর এ আয়াতের পাশে আরও দুটি জায়গা রাখেন। তিনি বলেন, অধিকাংশ আলিমের মতে লোকেরা চেয়েছিল তাদের উপর জিহাদ ফরয হোক, আর ফরয হওয়ার পর কেউ কেউ পিছিয়ে যায়। কথাগুলো তখনই নাযিল হয়। তুলনায় তিনি আনেন ৪:৭৭, যেখানে হাত গুটিয়ে রাখতে বলা লোকদের উপর পরে যুদ্ধ ফরয হলে তাদের একদল মানুষকে ভয় পেতে থাকে। আনেন ৪৭:২০ আয়াতও। সেখানে মুমিনরা চায় একটি সূরা নাযিল হোক। তারপর যুদ্ধের কথা নিয়ে তা এলে যাদের অন্তরে রোগ আছে তারা মৃত্যুর ঘোরে পড়া মানুষের মতো তাকিয়ে থাকে।"
          },
          {
            "en": "The likeness should not be pressed too far. The commentators disagree about who the party in 4:77 was, as its own reflection shows, and 47:20 speaks of diseased hearts, which 61:3 does not. What they share is a thing asked for at a distance and felt differently up close. All three describe a community at its own hour. They call no reader to fight, and they license nothing against any living person or community.",
            "bn": "মিলটাকে বেশি দূর টানা ঠিক নয়। ৪:৭৭ আয়াতের সেই দল কারা, তা নিয়ে তাফসীরকারদের মতভেদ আছে, সেখানকার আলোচনায় তা দেখা যাবে। আর ৪৭:২০ আয়াতে আছে রোগগ্রস্ত অন্তরের কথা, যা ৬১:৩ আয়াতে নেই। মিল শুধু এখানে: দূর থেকে যা চাওয়া হয়েছিল, কাছে এলে তা অন্য রকম লাগে। তিনটিই একটি সমাজের নিজস্ব এক সময়ের বর্ণনা। কোনো পাঠককে এগুলো যুদ্ধে ডাকে না, জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mother, a Child, Some Dates",
          "bn": "মা, শিশু আর কয়টি খেজুর"
        },
        "p": [
          {
            "en": "Under this verse Ibn Kathir also brings a scene from inside a home. Abu Dawud records it (4991) from 'Abdullah ibn 'Amir (RA): \"My mother called me one day when the Messenger of Allah (ﷺ) was sitting in our house. She said: Come here and I shall give you something. The Messenger of Allah (ﷺ) asked her: What did you intend to give him? She replied: I intended to give him some dates. The Messenger of Allah (ﷺ) said: If you were not to give him anything, a lie would be recorded against you.\"",
            "bn": "এ আয়াতে ইবন কাসীর ঘরের ভেতরের একটি দৃশ্যও আনেন। আবূ দাউদ (৪৯৯১) তা বর্ণনা করেন আবদুল্লাহ ইবন আমির (রাঃ) থেকে: \"একদিন মা আমাকে ডাকলেন, রাসূলুল্লাহ ﷺ তখন আমাদের ঘরে বসা। মা বললেন, এদিকে এসো, তোমাকে একটা জিনিস দেব। রাসূলুল্লাহ ﷺ তাঁকে জিজ্ঞেস করলেন, তুমি তাকে কী দিতে চেয়েছিলে? মা বললেন, তাকে খেজুর দিতে চেয়েছিলাম। রাসূলুল্লাহ ﷺ তাঁকে বললেন, শোনো, তুমি যদি তাকে কিছু না দিতে, তবে তোমার নামে একটি মিথ্যা লেখা হতো।\" (আমাদের অনুবাদ)"
          },
          {
            "en": "Two limits should be stated. Abu Dawud gives no grading with it, and his chain passes through a man it leaves unnamed, a freedman of 'Abdullah ibn 'Amir. Nor does the narration mention 61:3; it is Ibn Kathir who places it here, citing Ahmad and Abu Dawud. His placing still tells us how he hears the verse. Beside battlefields and public pledges, he finds room under it for a few words said to a child at home.",
            "bn": "দুটি সীমা বলে রাখা দরকার। আবূ দাউদ এর সঙ্গে কোনো মান উল্লেখ করেননি, আর তাঁর সনদে এমন একজন আছেন যার নাম বলা হয়নি, তিনি আবদুল্লাহ ইবন আমিরের এক আযাদকৃত ব্যক্তি। বর্ণনাটিতে ৬১:৩ আয়াতের কথাও নেই। আহমাদ ও আবূ দাউদের সূত্র দিয়ে ইবন কাসীরই একে এখানে এনেছেন। তবু এখানে আনা থেকে বোঝা যায় আয়াতটি তিনি কীভাবে শোনেন। যুদ্ধের ময়দান আর প্রকাশ্য অঙ্গীকারের পাশে তিনি জায়গা দেন ঘরে এক শিশুকে বলা কয়েকটি কথাকেও।"
          },
          {
            "en": "She was asked what she had meant to give, and she had an answer ready: dates. There was a deed behind her words. Ma'arif al-Qur'an, in the ruling told at 61:2, applies 61:3 to a claim made with no intention of acting on it, and a parent's small promises are an easy place to lose the intention. A child can seldom hold us to what we said. That makes a child, as we read it, a fair test of our word.",
            "bn": "মাকে জিজ্ঞেস করা হয়েছিল তিনি কী দেওয়ার কথা ভেবেছিলেন, আর উত্তর তাঁর তৈরিই ছিল: খেজুর। কথার পেছনে কাজ ছিল। ৬১:২ আয়াতের আলোচনায় মাআরিফুল কুরআনের যে বিধান এসেছে, তাতে ৬১:৩ সেই দাবির কথা বলে যার পেছনে করার নিয়তই নেই। সন্তানকে দেওয়া ছোট ছোট কথায় এ নিয়ত হারিয়ে ফেলা সহজ। শিশু তো আমাদের কথা ধরে বসে থাকতে পারে না। আমাদের মনে হয়, তাই শিশুকে দেওয়া কথাতেই আমাদের কথার আসল পরীক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Can a Promise Be Enforced?",
          "bn": "ওয়াদা কি আদায় করা যায়?"
        },
        "p": [
          {
            "en": "The reflection on 61:2 reports early scholars who held every promise binding. Under 61:3 Ibn Kathir adds two other positions. Malik held that a promise must be kept when the other person takes on a cost because of it. If someone says, marry, and you will have so much from me each day, and the man marries, the payment is due for as long as he stays married, because a human being's right is now attached to it. The majority held that keeping a promise is not obligatory in any case, and read the verse as about the wish for striving.",
            "bn": "৬১:২ আয়াতের আলোচনায় এমন আলিমদের কথা আছে, যাদের মতে সব ওয়াদাই পালন করা ওয়াজিব। ৬১:৩ আয়াতে ইবন কাসীর আরও দুটি মত জানান। মালিকের মতে, ওয়াদার কারণে অন্যজনের ঘাড়ে খরচ চাপলে তা পূরণ করা ওয়াজিব। কেউ বলল, বিয়ে কর, রোজ তোমাকে এত দেব। সে বিয়ে করল। যত দিন সে বিবাহিত, তত দিন তা দিতে হবে, কারণ এখন এর সঙ্গে মানুষের হক জড়িয়ে গেছে। অধিকাংশের মতে ওয়াদা পূরণ কোনো অবস্থাতেই ওয়াজিব নয়। আয়াতটিকে তারা ধরেছেন জিহাদ চাওয়ার সেই ঘটনা নিয়ে।"
          },
          {
            "en": "Al-Qurtubi adds one line from another corner of the law. The verse may be cited, he says, for the duty of fulfilling what a person binds on himself in stubbornness and anger, according to one of ash-Shafi'i's two statements. The jurists differ, then, over what may be required of someone who gave his word, and a person with a real case should ask a scholar. How the words stand with Allah is another question, and a reader can ask it of himself today.",
            "bn": "কুরতুবী ফিকহের আরেক প্রান্ত থেকে একটি কথা যোগ করেন। জেদ আর রাগের মাথায় মানুষ নিজের উপর যা বাধ্যতামূলক করে নেয়, তা পূরণ করা যে ওয়াজিব, এর পক্ষে আয়াতটি দলিল হতে পারে। এটি শাফিঈর দুটি মতের একটি অনুযায়ী। কথা দেওয়া মানুষের কাছ থেকে কতটা দাবি করা যায়, তা নিয়ে ফকীহদের মতভেদ তাই আছে। কারও বাস্তব সমস্যা থাকলে আলিমের কাছে যাওয়া উচিত। আল্লাহর কাছে কথাটার অবস্থান কী, সেটা আলাদা প্রশ্ন। পাঠক আজই নিজেকে তা করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "First Towards the Good",
          "bn": "উপদেশদাতা আগে নিজে এগোবেন"
        },
        "p": [
          {
            "en": "As-Sa'di draws a duty out of the verse. Because of this, he writes, whoever commands good should be the first of people to hasten to it, and whoever forbids evil should be the furthest of people from it. He supports it with two verses. One is 2:44, do you order people to righteousness and forget yourselves. The other is the word of Shu'ayb (AS) to his people in 11:88, that he did not want to do behind them the very thing he was forbidding them.",
            "bn": "সা'দী আয়াতটি থেকে একটি দায়িত্ব বের করেন। তিনি লেখেন, এ কারণেই যে ভালো কাজের আদেশ দেয়, সে কাজে তারই সবার আগে ছুটে যাওয়া উচিত। আর যে মন্দ থেকে নিষেধ করে, তা থেকে তারই সবচেয়ে দূরে থাকা উচিত। সমর্থনে তিনি দুটি আয়াত আনেন। একটি ২:৪৪: তোমরা কি মানুষকে নেক কাজের আদেশ দাও আর নিজেদের ভুলে যাও? অন্যটি ১১:৮৮, যেখানে শুআইব (আঃ) তাঁর জাতিকে বলেন, যা থেকে তিনি তাদের নিষেধ করছেন, নিজে তা করতে তিনি চান না।"
          },
          {
            "en": "Should someone who falls short then keep quiet? As-Sa'di's sentence does not say so: it asks the adviser to move first, and leaves the advice standing. Ma'arif al-Qur'an holds that the verse concerns claims about oneself and not the call to good, and that a person lax in a good deed should not give up urging it. Early voices who felt this differently are at 61:2 and 2:44. A parent who struggles with the dawn prayer can still wake a child for it.",
            "bn": "তাহলে যার নিজের ঘাটতি আছে, সে কি চুপ থাকবে? সা'দীর বাক্য তা বলে না। তিনি চান উপদেশদাতা আগে নিজে এগোন, উপদেশ বন্ধ করতে বলেন না। মাআরিফুল কুরআনের মতে আয়াতটি নিজের সম্পর্কে দাবি নিয়ে, ভালো কাজের দিকে ডাকা নিয়ে নয়। কোনো নেক কাজে কেউ ঢিলে হলেও অন্যকে তা করতে বলা তার ছেড়ে দেওয়া উচিত নয়। আগের যুগের যারা বিষয়টির ভার অন্যভাবে অনুভব করেছেন, তাদের কথা আছে ৬১:২ ও ২:৪৪ আয়াতের আলোচনায়। ফজরে উঠতে যে বাবা-মায়ের কষ্ট হয়, তারাও সন্তানকে নামাযের জন্য ডাকতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hated Here, Loved Next",
          "bn": "ঘৃণার পরেই ভালোবাসার কথা"
        },
        "p": [
          {
            "en": "The next verse begins inna-llaha yuhibbu, indeed Allah loves. So the surah sets what He hates beside what He loves: words with no deed behind them, then a deed in which people hold their place together. The reflection on 61:4 takes up that picture. Read in order, the two verses do more than reproach: they move the listener from a sentence that came to nothing towards something that can be done.",
            "bn": "পরের আয়াত শুরু হয় ইন্নাল্লাহা ইউহিব্বু দিয়ে: নিশ্চয়ই আল্লাহ ভালোবাসেন। সূরাটি তাই তাঁর কাছে যা ঘৃণার আর যা প্রিয়, দুটিকে পাশাপাশি রাখে। আগে এমন কথা, যার পেছনে কাজ নেই। তারপর এমন কাজ, যেখানে মানুষ একসঙ্গে নিজ নিজ জায়গায় অটল। সে ছবির আলোচনা ৬১:৪ আয়াতে আছে। পরপর পড়লে দেখা যায়, আয়াত দুটি শুধু ভর্ৎসনা করে না। কাজে না আসা কথা থেকে শ্রোতাকে নিয়ে যায় করার মতো কিছুর দিকে।"
          },
          {
            "en": "For most of us the verse will be tested in small sentences. I will send it tonight. I have stopped doing that. Call me any time. Take the last few you said and ask whether an intention lay under each. Where it did, go and do the thing while it is still wanted. Where it did not, go back and say honestly that you will not manage it. That is hard to say, but your deeds will agree with it.",
            "bn": "আমাদের বেশির ভাগের জন্য এ আয়াতের পরীক্ষা হবে ছোট ছোট কথায়। আজ রাতেই পাঠিয়ে দেব। ওটা আমি ছেড়ে দিয়েছি। যখন খুশি ফোন করবেন। শেষ কয়েকটা কথা মনে করুন, প্রতিটিকে জিজ্ঞেস করুন এর নিচে সত্যিই নিয়ত ছিল কি না। থাকলে দরকার ফুরানোর আগেই কাজটা করে ফেলুন। না থাকলে ফিরে গিয়ে সোজা বলে দিন, আমি পারব না। কথাটা বলা কঠিন। তবে এ কথার সঙ্গে আপনার কাজের অমিল থাকবে না।"
          }
        ]
      }
    ]
  },
  "61:4": {
    "sections": [
      {
        "h": {
          "en": "The Deed They Had Asked For",
          "bn": "যে আমলের খোঁজ তারা চেয়েছিল"
        },
        "p": [
          {
            "en": "Inna-llaha yuhibbu-lladhina yuqatiluna fi sabilihi saffan ka-annahum bunyanun marsus: indeed, Allah loves those who fight in His way in a row, as though they were a structure firmly joined. At-Tabari reads it as spoken to the very people who had said: if we knew the deed most beloved to Allah, we would do it until we die. To them, in his paraphrase, Allah now says: O people, Allah loves those who fight in His way.",
            "bn": "ইন্নাল্লাহা ইউহিব্বুল্লাযীনা ইউকাতিলূনা ফী সাবীলিহী সাফ্ফান কাআন্নাহুম বুনইয়ানুম মারসূস: আল্লাহ তাদের ভালোবাসেন, যারা তাঁর পথে কাতারবন্দি হয়ে লড়াই করে, যেন তারা মজবুতভাবে গাঁথা এক প্রাচীর। তাবারীর পাঠে আয়াতটি বলা হচ্ছে ঠিক সেই লোকদের, যারা বলেছিল: আল্লাহর কাছে সবচেয়ে প্রিয় আমল কোনটা জানতে পারলে আমরা মৃত্যু পর্যন্ত তা করে যেতাম। তাবারীর ভাষ্যে আল্লাহ এবার তাদের বলছেন: হে লোকেরা, আল্লাহ ভালোবাসেন তাদের, যারা তাঁর পথে লড়াই করে।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, draws the line between two groups. Those who fight in a row, he says, are the ones who made their deeds confirm their words. The others did not: when the Prophet ﷺ went out, they shrank back from him and stayed behind. Ma'arif al-Qur'an makes the same link for the surah as a whole. Its main subject, the purpose for which it was sent down, is to name the dearest deed in Allah's sight, and this verse names it as jihad in His way.",
            "bn": "তাবারীতে ইবন যায়দ দুই দলের মাঝে সীমারেখা টানেন। তাঁর কথায়, কাতারবন্দি হয়ে যারা লড়ে, তারাই নিজেদের কথাকে আমল দিয়ে সত্য প্রমাণ করেছে। অন্যরা তা করেনি। নবী ﷺ যখন বের হলেন, তারা পিছু হটে গেল, পেছনে রয়ে গেল। মাআরিফুল কুরআন একই সংযোগ টানে পুরো সূরার স্তরে। সূরাটির মূল বিষয়, যে উদ্দেশ্যে তা নাযিল হয়েছে, তা হলো আল্লাহর দৃষ্টিতে সবচেয়ে প্রিয় আমলের কথা বলা। আর এই আয়াত সেই আমলের নাম দেয়: আল্লাহর পথে জিহাদ।"
          },
          {
            "en": "Ibn Kathir relays from Muqatil ibn Hayyan that the believers had asked for the dearest deed, were told it in this verse, and were then tested at Uhud, where they fell back. The occasion of 61:2, with the boasters in the reports of Qatada and ad-Dahhak, belongs to that verse's article and is not retold here. What matters for 61:4 is where it stands: after the question why do you say what you do not do, and after 61:3 calls that greatly hateful, comes a picture of words turned into deeds.",
            "bn": "ইবন কাসীর মুকাতিল ইবন হাইয়ানের সূত্রে আনেন: মু'মিনরা সবচেয়ে প্রিয় আমলের খোঁজ চেয়েছিল, এই আয়াতে তাদের তা জানানো হলো, তারপর উহুদে তাদের পরীক্ষা হলো, আর তারা পিছিয়ে গেল। ৬১:২ আয়াতের প্রেক্ষাপট, কাতাদা ও যাহহাকের বর্ণনায় আসা বড়াইকারীদের কথা, সেই আয়াতের প্রবন্ধেরই বিষয়। এখানে তা আবার বলা হবে না। ৬১:৪-এর বেলায় আসল কথা তার অবস্থান। প্রথমে প্রশ্ন: যা করো না তা বলো কেন? তারপর ৬১:৩ সেটাকে বলে চরম ঘৃণ্য। এর পরেই আসে এমন এক ছবি, যেখানে কথা আমলে পরিণত হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Cause the Verse Names",
          "bn": "আয়াতে যে পথের কথা"
        },
        "p": [
          {
            "en": "Fi sabilihi, in His way. At-Tabari glosses it as His path and the religion He called people to, and explains saffan as fighting the enemies of Allah while drawn up in line. Ibn Kathir spells out the aim: the verse tells of Allah's love for His believing servants when they line up facing the enemies of Allah in the thick of battle, fighting those who disbelieved in Him, so that the word of Allah is the highest and His religion prevails over every other. Ma'arif al-Qur'an likewise speaks of a row held firm to make Allah's word prevail.",
            "bn": "ফী সাবীলিহী, তাঁর পথে। তাবারী এর ব্যাখ্যা দেন: তাঁর রাস্তা আর সেই দীন, যার দিকে তিনি মানুষকে ডেকেছেন। সাফ্ফান সম্পর্কে তিনি বলেন, তারা সারি বেঁধে আল্লাহর দুশমনদের সঙ্গে লড়ে। ইবন কাসীর উদ্দেশ্যটা খুলে বলেন। আয়াতটি জানায়, যুদ্ধের তুমুল মুহূর্তে আল্লাহর দুশমনদের মুখোমুখি কাতারবন্দি হয়ে দাঁড়ানো মু'মিন বান্দাদের আল্লাহ ভালোবাসেন। তারা লড়ে তাদের বিরুদ্ধে যারা আল্লাহকে অস্বীকার করেছে, যাতে আল্লাহর কালিমা সবার উপরে থাকে আর তাঁর দীন অন্য সব দীনের উপর বিজয়ী হয়। মাআরিফুল কুরআনও বলে আল্লাহর কালিমা বুলন্দ করার জন্য দৃঢ়ভাবে দাঁড়ানো কাতারের কথা।"
          },
          {
            "en": "Al-Muyassar's lesson is plain: the verse shows the merit of jihad and of those who strive, since Allah loves His believing servants when they stand in line facing His enemies. As-Sa'di calls it Allah's urging of His servants to strive in His way and His teaching them how to go about it, and grounds it in practice: when fighting came, the Prophet ﷺ would line up his Companions and set each of them in his place. As the commentators read it, the verse is about the ranks of the Prophet ﷺ and his Companions.",
            "bn": "মুয়াসসার সবচেয়ে সরল শিক্ষাটা টানে। আয়াতে জিহাদ ও মুজাহিদদের মর্যাদা প্রকাশ পায়, কারণ আল্লাহর মু'মিন বান্দারা যখন তাঁর দুশমনদের মুখোমুখি সারি বেঁধে দাঁড়ায়, তিনি তাদের ভালোবাসেন। সা'দীর মতে এটি আল্লাহর পথে জিহাদের জন্য বান্দাদের প্রতি তাঁর উৎসাহ, সঙ্গে তা কীভাবে করতে হবে তার শিক্ষাও। তিনি একে বাস্তব আমলের সঙ্গে জোড়েন: লড়াইয়ের সময় এলে নবী ﷺ সাহাবীদের কাতারে দাঁড় করাতেন, প্রত্যেককে তার জায়গায় বসাতেন। তাফসীরকারদের পাঠে আয়াতটি তাই নবী ﷺ ও তাঁর সাহাবীদের কাতারের কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawing Themselves Into Line",
          "bn": "নিজেদের সারিতে দাঁড় করানো"
        },
        "p": [
          {
            "en": "Saffan means a row, and the commentators explain how it sits in the sentence. Al-Qurtubi says it means they form a row, with the object left unstated: they draw themselves up in a row. Al-Baghawi says the same in nearly the same words, and adds a clause that already carries the verse's meaning: they set themselves in a row when fighting, and do not move from their places. At-Tabari has simply that they fight the enemies of Allah standing in line.",
            "bn": "সাফ্ফান মানে সারি, বা সারিবদ্ধ হওয়া। বাক্যে শব্দটা কীভাবে বসেছে, তাফসীরকারেরা তা বুঝিয়ে দেন। কুরতুবী বলেন, এর মানে তারা সারি বাঁধে, আর ক্রিয়ার কর্মটি উহ্য: তারা নিজেদের সারিতে দাঁড় করায়। বাগাভী প্রায় একই ভাষায় একই কথা বলেন, তবে একটা বাক্যাংশ যোগ করেন, যাতে আয়াতের মূল ভাবটা আগেই ধরা পড়ে: লড়াইয়ের সময় তারা নিজেদের সারিতে দাঁড় করায় আর নিজেদের জায়গা থেকে সরে না। তাবারী শুধু বলেন, তারা সারি বেঁধে আল্লাহর দুশমনদের সঙ্গে লড়ে।"
          },
          {
            "en": "Sa'id ibn Jubayr, in Ibn Kathir, ties the word to the Prophet's ﷺ own practice: the Messenger of Allah ﷺ would not fight the enemy until he had faced them in drawn-up rows, and this, he said, is a teaching from Allah to the believers. Al-Qurtubi gives Sa'id's words as a teaching from Allah on how the believers should be when they fight their enemy. On this reading the row is more than a battle formation. It is how the believers are meant to stand when the hard moment comes.",
            "bn": "ইবন কাসীরে সাঈদ ইবন জুবাইর শব্দটিকে নবী ﷺ-এর নিজের আমলের সঙ্গে জোড়েন। আল্লাহর রাসূল ﷺ সারি বেঁধে দুশমনের মুখোমুখি না দাঁড়িয়ে লড়াই শুরু করতেন না, আর তাঁর কথায় এটি মু'মিনদের প্রতি আল্লাহর শিক্ষা। কুরতুবী সাঈদের কথাটি আনেন এভাবে: দুশমনের সঙ্গে লড়াইয়ের সময় মু'মিনরা কেমন থাকবে, এ তারই শিক্ষা আল্লাহর পক্ষ থেকে। এই পাঠে কাতার নিছক যুদ্ধের বিন্যাস নয়। কঠিন মুহূর্ত এলে মু'মিনরা কীভাবে দাঁড়াবে, এ তারই ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lead, or Stones Set Close",
          "bn": "সীসা, নাকি গায়ে গায়ে গাঁথা"
        },
        "p": [
          {
            "en": "Then the image: ka-annahum bunyanun marsus, as though they were a building that is marsus. The word is explained in several ways. Al-Qurtubi gives al-Farra': marsus means built with lead, rasas. At-Tabari records the same as what some used to say, and al-Baghawi lists it under it is said: like lead. Ma'arif al-Qur'an follows this line: a strong structure cemented with molten lead, which it ties to the courage and unshaken resolve of those who strive.",
            "bn": "তারপর উপমাটি: কাআন্নাহুম বুনইয়ানুম মারসূস, যেন তারা মারসূস এক প্রাচীর। শব্দটির ব্যাখ্যা একাধিক। কুরতুবী আনেন ফাররার মত: মারসূস মানে সীসা দিয়ে গাঁথা, আরবিতে রাসাস। তাবারী একে কারও কারও কথা হিসেবে উল্লেখ করেন, আর বাগাভী রাখেন 'বলা হয়' কথাটির অধীনে: সীসার মতো। মাআরিফুল কুরআনও নিজের ব্যাখ্যায় এ পথ ধরে: গলানো সীসায় জোড়া মজবুত ইমারত। মুজাহিদদের সাহস আর অটল সংকল্পের সঙ্গে এই ছবিকে সে মিলিয়ে দেয়।"
          },
          {
            "en": "Al-Mubarrad, also in al-Qurtubi, takes the word from rasastu al-bina', said when one sets a building's parts so close together that it becomes like a single piece. A third view, which al-Qurtubi gives under it is said, takes it from rasis, the teeth drawn close to one another, and he notes that tarass means clinging together. At-Tabari's own gloss is of walls built and pressed close, made firm and finished, with nothing left loose. Al-Baghawi has part joined to part, made firm, with no opening and no gap in it.",
            "bn": "কুরতুবীতেই মুবাররাদের মত আছে। তাঁর মতে শব্দটি এসেছে রাসাসতুল বিনা থেকে। ইমারতের অংশগুলো এত ঘন করে বসানো হয় যে তা একটা আস্ত টুকরোর মতো হয়ে যায়, তখন এ কথা বলা হয়। তৃতীয় একটি মত কুরতুবী 'বলা হয়' কথাটি দিয়ে আনেন: শব্দটি রাসীস থেকে, অর্থাৎ দাঁতের পরস্পর গায়ে গায়ে লেগে থাকা। তিনি জানান, তারাস্সু মানে একে অপরের সঙ্গে সেঁটে থাকা। তাবারীর নিজের ব্যাখ্যায় এ এমন দেয়াল, যা গেঁথে ঠেসে বসানো, মজবুত ও নিখুঁত, কিছুই আলগা নেই। বাগাভীর ভাষায়, এক অংশ আরেক অংশের সঙ্গে জোড়া, মজবুত করা, কোথাও ফাঁক বা ফাটল নেই।"
          },
          {
            "en": "Among the early authorities, Sa'id ibn Jubayr and Muqatil ibn Hayyan, both in Ibn Kathir, say its parts are stuck to each other. Ibn 'Abbas (RA) says it is fixed and does not shift, its parts cemented together. Al-Qurtubi lists the readings of the word side by side without choosing between them, and then states what the comparison is for: Allah loves whoever stands firm in striving in His way and keeps to his place as a building stands firm. Lead or close-set stone, the meaning they share is steadiness.",
            "bn": "প্রথম যুগের ব্যাখ্যাকারদের মধ্যে সাঈদ ইবন জুবাইর আর মুকাতিল ইবন হাইয়ান, দুজনেই ইবন কাসীরে, বলেন: এর অংশগুলো একে অপরের সঙ্গে সেঁটে আছে। ইবন আব্বাস (রাঃ) বলেন: এ স্থির, নড়ে না, এর অংশগুলো পরস্পর জোড়া লাগানো। কুরতুবী শব্দটির ব্যাখ্যাগুলো পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না। তারপর বলেন উপমাটি কিসের জন্য: আল্লাহ ভালোবাসেন তাকে, যে তাঁর পথে জিহাদে অটল থাকে আর ইমারত যেমন স্থির থাকে, তেমনি নিজের জায়গা আঁকড়ে থাকে। সীসা হোক বা ঘন করে বসানো পাথর, সব ব্যাখ্যার মিলের জায়গা এই অবিচলতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Even Ranks, Every Post Kept",
          "bn": "সমান কাতার, যার যার জায়গা"
        },
        "p": [
          {
            "en": "As-Sa'di explains why the line matters. Those who strive, he says, should stand in a row pressed close and level, with no gap opening in the ranks, and their ranks should follow an order and an arrangement. From that order come equality among them, mutual support, awe in the enemy, and the heartening of one another. Al-Muyassar gives the same in its own image: a structure pressed close and made firm, through which the enemy cannot pass.",
            "bn": "কাতার কেন জরুরি, সা'দী তা বুঝিয়ে বলেন। তাঁর কথায়, মুজাহিদরা দাঁড়াবে ঘন আর সমান সারিতে, কাতারে কোথাও ফাঁক থাকবে না। তাদের কাতারে থাকবে শৃঙ্খলা আর বিন্যাস। এই শৃঙ্খলা থেকেই আসে পরস্পরের মধ্যে সমতা, একে অপরের প্রতি সহযোগিতা, দুশমনের মনে ভয় আর একে অপরকে উদ্দীপ্ত করা। মুয়াসসার একই কথা বলে নিজের ছবিতে: ঘন করে গাঁথা মজবুত ইমারত, যা ভেদ করে দুশমন ঢুকতে পারে না।"
          },
          {
            "en": "As-Sa'di then explains why the Prophet ﷺ arranged his Companions when battle came: he set each in his station so that no one would lean on another, and each group would attend to its own post and do its own task. By this method, as-Sa'di concludes, deeds are completed and perfection is reached. In his reading the row is a lesson in shared duty. Each stands level with the others, and no one hides behind the person beside him.",
            "bn": "এরপর সা'দী বলেন, লড়াইয়ের সময় নবী ﷺ কেন সাহাবীদের সাজাতেন। তিনি প্রত্যেককে তার অবস্থানে দাঁড় করাতেন, যাতে কেউ অন্যের উপর ভরসা করে বসে না থাকে। বরং প্রতিটি দল নিজের ঘাঁটির খেয়াল রাখে আর নিজের দায়িত্ব পালন করে। সা'দীর উপসংহার: এই পদ্ধতিতেই কাজ পূর্ণ হয় আর পূর্ণতা অর্জিত হয়। তাঁর পাঠে কাতার মানে ভাগ করে নেওয়া দায়িত্বের শিক্ষা। সবাই সমান হয়ে দাঁড়ায়, পাশের জনের আড়ালে কেউ লুকায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Builder Who Wants No Unevenness",
          "bn": "যে নির্মাতা বাঁকা দেয়াল চান না"
        },
        "p": [
          {
            "en": "Qatada, in both at-Tabari and Ibn Kathir, turns the building into a lesson about Allah's command. Have you not seen the owner of a building, he asks, how he does not want his building to be uneven? So too Allah's command does not vary; in Ibn Kathir's wording, Allah loves that His command should not vary. Allah, Qatada says, set the believers in rows in their fighting as He set them in rows in their prayer. So hold to the command of Allah, for it is a protection for whoever takes hold of it.",
            "bn": "কাতাদা, তাবারী ও ইবন কাসীর দুজনের বর্ণনাতেই, ইমারতের উপমাকে আল্লাহর আদেশের শিক্ষায় পরিণত করেন। তিনি প্রশ্ন করেন: ইমারতের মালিককে দেখোনি, সে কীভাবে চায় না যে তার দেয়াল এবড়োখেবড়ো হোক? আল্লাহর আদেশও তেমনি এলোমেলো হয় না। ইবন কাসীরের ভাষায়, আল্লাহ ভালোবাসেন যে তাঁর আদেশে কোনো গরমিল না থাকুক। কাতাদা বলেন, আল্লাহ মু'মিনদের লড়াইয়ে কাতারবন্দি করেছেন, যেমন কাতারবন্দি করেছেন নামাযে। তাই আল্লাহর আদেশ আঁকড়ে ধরো, কারণ যে তা ধরে, তার জন্য এ এক রক্ষাকবচ।"
          },
          {
            "en": "Ibn Kathir also relays, from Ibn Abi Hatim, a description of this community that Ka'b al-Ahbar attributed to earlier scripture, ending with the recitation of this verse. It is a report from Ka'b, not a word of the Prophet ﷺ, and no grading is given; it is mentioned here only, and nothing is built on it. In the same passage Ibn Kathir relays from Imam Ahmad a narration of Abu Sa'id al-Khudri (RA) on the rows of prayer and of fighting. He gives no grading for it, and it too is only mentioned.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে এই উম্মতের এমন এক বিবরণও আনেন, যা কা'ব আল-আহবার পূর্ববর্তী কিতাবের বলে উল্লেখ করেছেন। বিবরণের শেষে এই আয়াত পাঠ করা হয়েছে। এটি কা'বের বর্ণনা, নবী ﷺ-এর বাণী নয়, এবং এর কোনো মান নির্ণয় করা হয়নি। তাই শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। একই জায়গায় ইবন কাসীর ইমাম আহমাদের সূত্রে আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা আনেন, বিষয় নামায ও লড়াইয়ের কাতার। তিনি এর কোনো মান উল্লেখ করেননি, তাই এটিও শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "Ibn Kathir adds that Ibn Majah narrates it through Mujalid. Ibn Majah's own wording, Hadith 200, from Abu Sa'id: 'The Messenger of Allah said: Allah smiles at three things: a row in the prayer, a man who prays in the depths of the night, and a man who fights, I think he said, behind the battalion.' Ibn Majah gives it no grading. His wording names a row only in prayer, so its tie to this verse is Ibn Kathir's placement, not the text's. The collector-graded sound wording the tafsirs point to is the Abu Dharr hadith below.",
            "bn": "ইবন কাসীর আরও জানান, ইবন মাজাহ মুজালিদের সূত্রে এটি বর্ণনা করেছেন। আবু সাঈদ (রাঃ) থেকে ইবন মাজাহর নিজের ভাষ্য, হাদীস ২০০: 'আল্লাহর রাসূল ﷺ বলেছেন: আল্লাহ তিনটি জিনিসে হাসেন: নামাযের কাতার, গভীর রাতে নামায পড়া মানুষ, আর এমন মানুষ যে লড়াই করে, আমার মনে হয় তিনি বলেছেন, বাহিনীর পেছনে।' ইবন মাজাহ এর কোনো মান উল্লেখ করেননি। তাঁর ভাষ্যে কাতারের কথা আছে কেবল নামাযে। তাই এ আয়াতের সঙ্গে এর সংযোগ ইবন কাসীরের বিন্যাস থেকে, বর্ণনার শব্দ থেকে নয়। তাফসীরগুলো যে বর্ণনার দিকে ইঙ্গিত করে, তার মধ্যে সংকলক নিজে সহীহ বলেছেন কেবল নিচের আবু যার (রাঃ)-এর হাদীসটিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "On Foot or on Horseback",
          "bn": "পায়ে হেঁটে, না ঘোড়ার পিঠে"
        },
        "p": [
          {
            "en": "From the word saffan some drew a ruling about how to fight. At-Tabari reports that some of the people of knowledge used to say Allah said in a row to show that fighting on foot is dearer to Him than fighting on horseback, because horsemen do not form rows; only men on foot do. He gives it from Abu Bahriyya: they used to dislike fighting on horses and prefer fighting on the ground, citing this verse. Abu Bahriyya would also say: if you see me turn aside in the row, strike me on the jaw.",
            "bn": "সাফ্ফান শব্দ থেকে কেউ কেউ লড়াইয়ের পদ্ধতি নিয়ে বিধান বের করেছেন। তাবারী জানান, কিছু আলিম বলতেন, আল্লাহ 'সারিবদ্ধ হয়ে' বলেছেন এটা বোঝাতে যে ঘোড়ায় চড়ে লড়ার চেয়ে পায়ে হেঁটে লড়া তাঁর কাছে বেশি প্রিয়। কারণ ঘোড়সওয়াররা সারি বাঁধে না, সারি বাঁধে পদাতিকরা। তিনি আবু বাহরিয়্যার সূত্রে আনেন: তাঁরা ঘোড়ার পিঠে লড়াই অপছন্দ করতেন আর মাটিতে দাঁড়িয়ে লড়াই পছন্দ করতেন, প্রমাণ হিসেবে এই আয়াত। আবু বাহরিয়্যা এ-ও বলতেন: কাতারে আমাকে এদিক-ওদিক তাকাতে দেখলে আমার চোয়ালে আঘাত কোরো।"
          },
          {
            "en": "Al-Qurtubi reports the same inference from some of the people of interpretation, and answers it through al-Mahdawi: that is not sound, given what has come about the horseman's merit in reward and in spoils, and horsemen are not excluded from the verse's meaning, because its meaning is steadfastness. Both views stand, as at-Tabari and al-Qurtubi record them. Al-Qurtubi also holds that leaving the row is not allowed except for a need, and refers the fuller discussion back to 2:195.",
            "bn": "কুরতুবী একই সিদ্ধান্তের কথা জানান কিছু তাফসীরকারের সূত্রে, তারপর মাহদাবীর মাধ্যমে তার জবাব দেন। মাহদাবীর কথায়, এটা ঠিক নয়, কারণ সওয়াব ও গনীমতে ঘোড়সওয়ারের মর্যাদার কথা এসেছে। আর ঘোড়সওয়াররা আয়াতের অর্থের বাইরে নয়, কেননা এর অর্থ অবিচলতা। তাবারী ও কুরতুবী যেভাবে এনেছেন, দুটি মত সেভাবেই রইল। কুরতুবীর মতে প্রয়োজন ছাড়া কাতার ছেড়ে যাওয়া জায়েয নয়, আর বিস্তারিত আলোচনার জন্য তিনি ২:১৯৫ আয়াতের দিকে ফিরিয়ে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Faith That Holds Its Place",
          "bn": "যে ঈমান জায়গা ছাড়ে না"
        },
        "p": [
          {
            "en": "Ibn Kathir relays from Ibn Abi Hatim a report in which Mutarrif met Abu Dharr (RA) and asked about a hadith of three whom Allah loves, and in it Abu Dharr recited this verse. Ibn Kathir says this chain gives the hadith abridged, and that at-Tirmidhi and an-Nasa'i have it fuller through Zayd ibn Zabyan; the abridged report is mentioned here only. At-Tirmidhi's wording, Hadith 2568, which he grades sahih, names among the three whom Allah loves 'a man who was in a small expedition and met the enemy and they were vanquished, yet he faced them until he was killed or victory was granted to him.'",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে এক বর্ণনা আনেন। মুতাররিফ আবু যার (রাঃ)-এর সঙ্গে দেখা করে আল্লাহর ভালোবাসার তিন ব্যক্তির হাদীস সম্পর্কে জিজ্ঞেস করেন, আর সেখানে আবু যার এই আয়াত পাঠ করেন। ইবন কাসীর বলেন, এই সূত্রে হাদীসটি সংক্ষিপ্ত, তিরমিযী ও নাসাঈ যায়দ ইবন যাবইয়ানের সূত্রে আরও পূর্ণাঙ্গ রূপে এনেছেন। সংক্ষিপ্ত বর্ণনাটি এখানে শুধু উল্লেখ করা হলো। তিরমিযীর ভাষ্য, হাদীস ২৫৬৮, যাকে তিনি সহীহ বলেছেন, আল্লাহর প্রিয় তিনজনের মধ্যে গণ্য করে 'এমন লোককে, যে ছোট এক অভিযানে ছিল, দুশমনের মুখোমুখি হলো, সঙ্গীরা পরাজিত হলো, তবু সে বুক পেতে এগিয়ে গেল, যতক্ষণ না নিহত হলো বা তাকে বিজয় দেওয়া হলো।'"
          },
          {
            "en": "At-Tirmidhi's fuller wording does not quote 61:4 or speak of a row. Its other two beloved are one who gives in secret to a man refused by others, and one who rises in the night to recite while his travelling companions sleep. This needs saying plainly: the verse describes the believers' ranks in the battles of the Prophet ﷺ, and the enemies named in the commentaries are the enemies of that time. It licenses nothing against any living person or community, and no present-day group or cause may claim it as its own warrant.",
            "bn": "তিরমিযীর পূর্ণাঙ্গ ভাষ্যে ৬১:৪ উদ্ধৃত হয়নি, কাতারের কথাও নেই। বাকি দুই প্রিয়জনের একজন সেই লোক, যে অন্যদের ফিরিয়ে দেওয়া এক প্রার্থীকে গোপনে দান করে। অন্যজন সফরসঙ্গীরা ঘুমিয়ে পড়লে রাতে উঠে আয়াত তিলাওয়াত করে। একটি কথা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুদ্ধগুলোতে মু'মিনদের কাতারের বর্ণনা দেয়, আর তাফসীরে যে দুশমনদের কথা এসেছে, তারা সেই সময়ের দুশমন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। বর্তমানের কোনো দল বা আন্দোলন একে নিজের সনদ বলে দাবি করতে পারে না।"
          },
          {
            "en": "For every reader, the verse holds the shape it praises. It follows a rebuke of words without deeds, so its first lesson is that Allah's love is won by doing, not by declaring. Its row asks for order and for each to keep his place; its building asks for steadiness, parts set so close that the whole does not shift. Qatada heard in it a call to hold to Allah's command without letting it come apart. In a family, a mosque or any shared work, the level line and the kept post remain a picture of faith become deed.",
            "bn": "প্রত্যেক পাঠকের জন্য আয়াতটির যা রয়ে যায়, তা হলো সে যে রূপের প্রশংসা করে। আমলহীন কথার তিরস্কারের পরেই এর অবস্থান। তাই প্রথম শিক্ষা: আল্লাহর ভালোবাসা মেলে করে দেখানোয়, ঘোষণা দেওয়ায় নয়। এর কাতার চায় শৃঙ্খলা, চায় প্রত্যেকে নিজের জায়গা ধরে রাখুক। এর প্রাচীর চায় অবিচলতা, অংশগুলো এত ঘন যে পুরোটা নড়ে না। কাতাদা এতে শুনেছিলেন আল্লাহর আদেশ আঁকড়ে থাকার ডাক, যাতে তা ছড়িয়ে-ছিটিয়ে না যায়। পরিবারে, মসজিদে বা যেকোনো যৌথ কাজে সমান সারি আর আঁকড়ে রাখা জায়গা আজও আমলে রূপ নেওয়া ঈমানের ছবি।"
          }
        ]
      }
    ]
  },
  "61:6": {
    "sections": [
      {
        "h": {
          "en": "Not \"My People\" This Time",
          "bn": "এবার \"হে আমার কওম\" নয়"
        },
        "p": [
          {
            "en": "The verse opens as 61:5 opened, with wa-idh, and when. Al-Qurtubi reads it as a continuation: mention this story to them as well. The surah has just shown Musa (AS) asking his people why they hurt him when they knew he was Allah's messenger to them. Now a second prophet sent to the Children of Israel speaks. At-Tabari frames it as an address to the Prophet ﷺ: remember too, O Muhammad, when Isa son of Maryam said to his people of the Children of Israel. The two scenes stand side by side.",
            "bn": "আয়াতটি শুরু হয়েছে ৬১:৫-এর মতোই, ওয়া ইয শব্দে, অর্থাৎ আর যখন। কুরতুবী একে আগের কথার ধারাবাহিকতা হিসেবে পড়েন: এ ঘটনাটিও তাদের শোনাও। সূরাটি এইমাত্র দেখিয়েছে, মূসা (আঃ) তাঁর কওমকে জিজ্ঞেস করছেন, আমি যে তোমাদের কাছে আল্লাহর রসূল তা জেনেও কেন আমাকে কষ্ট দাও। এবার কথা বলছেন বনী ইসরাঈলের কাছে পাঠানো আরেক নবী। তাবারী একে নবী ﷺ-এর প্রতি সম্বোধন হিসেবে ব্যাখ্যা করেন: হে মুহাম্মাদ, এটাও স্মরণ করো, যখন মারইয়ামের পুত্র ঈসা বনী ইসরাঈলের মধ্য থেকে তাঁর লোকদের বলেছিলেন। দুটি দৃশ্য পাশাপাশি দাঁড়িয়ে আছে।"
          },
          {
            "en": "One word separates the two openings. Musa (AS) said ya qawmi, O my people. Isa (AS) says ya bani Isra'il, O Children of Israel. Al-Qurtubi gives the reason: Isa had no lineage among them by which they would count as his people. Then inni rasulu Allahi ilaykum, I am Allah's messenger to you, which al-Qurtubi glosses as sent with the Injil. As-Sa'di fills out what the sending meant in Isa's own voice: Allah sent me to call you to good and to forbid you evil.",
            "bn": "দুই সূচনার মাঝে ফারাক একটি শব্দের। মূসা (আঃ) বলেছিলেন ইয়া কওমি, হে আমার কওম। ঈসা (আঃ) বলছেন ইয়া বনী ইসরাঈল, হে বনী ইসরাঈল। কুরতুবী কারণটা বলে দেন: তাদের মধ্যে ঈসার এমন কোনো বংশসূত্র ছিল না, যার জোরে তারা তাঁর কওম বলে গণ্য হবে। তারপর ইন্নী রসূলুল্লাহি ইলাইকুম, আমি তোমাদের কাছে আল্লাহর রসূল। কুরতুবীর ব্যাখ্যায়, ইনজীল দিয়ে পাঠানো রসূল। এই পাঠানোর মানে কী, সা'দী তা ঈসার মুখেই খুলে বলেন: আল্লাহ আমাকে পাঠিয়েছেন তোমাদের ভালোর দিকে ডাকতে আর মন্দ থেকে নিষেধ করতে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Torah Between His Hands",
          "bn": "তাঁর সামনের তাওরাত"
        },
        "p": [
          {
            "en": "Musaddiqan li-ma bayna yadayya min at-Tawrah: confirming what is before me of the Torah, literally what lies between my hands. The commentators find two senses in the confirmation. Al-Qurtubi gives one in Isa's voice: my description is in the Torah, and I have brought you nothing that contradicts the Torah, so that you would turn away from me. Ibn Kathir gives the other: the Torah gave good news of me, and I am the fulfilment of what it foretold, just as I in turn give good news of the one after me.",
            "bn": "মুসাদ্দিকান লিমা বাইনা ইয়াদাইয়া মিনাত তাওরাহ: আমার সামনে থাকা তাওরাতের সত্যায়নকারী। শাব্দিক অর্থে, যা আমার দুই হাতের মাঝে। এই সত্যায়নের দুটি অর্থ তাফসীরকারেরা খুঁজে পান। কুরতুবী ঈসার মুখে একটি অর্থ দেন: তাওরাতে আমার বিবরণ আছে, আর আমি তাওরাতের বিরোধী কিছু আনিনি যে তোমরা আমার কাছ থেকে সরে যাবে। ইবন কাসীর দেন অন্যটি: তাওরাত আমার আগমনের সুসংবাদ দিয়েছে, আর সে যা জানিয়েছে আমি তারই বাস্তব রূপ। ঠিক তেমনি আমিও আমার পরের জনের সুসংবাদ দিচ্ছি।"
          },
          {
            "en": "As-Sa'di holds both senses together. Part of what shows I am truthful, he has Isa say, is that I came with what Musa brought of the Torah and the heavenly laws; had I been a false claimant to prophethood, I would have brought something other than what the messengers brought. I also confirm the Torah because it foretold me, and I came as its fulfilment. Then he draws a rule: Isa, like the prophets, confirms the prophet before him and announces the prophet after him. Liars do the opposite, contradicting the prophets in qualities, character, command and prohibition.",
            "bn": "সা'দী দুটি অর্থই একসঙ্গে ধরেন। তাঁর ভাষ্যে ঈসা বলছেন: আমি যে সত্যবাদী, তার একটা প্রমাণ হলো, মূসা তাওরাত আর আসমানি বিধানের যা এনেছিলেন, আমিও তা-ই এনেছি। আমি যদি নবুওয়াতের মিথ্যা দাবিদার হতাম, তবে রসূলরা যা এনেছেন তার বাইরের কিছু আনতাম। আবার তাওরাত আমার খবর দিয়েছিল, আমি এসেছি তার সত্যতার প্রমাণ হয়ে, এ অর্থেও আমি তার সত্যায়নকারী। এরপর সা'দী একটি নিয়ম টানেন। অন্য নবীদের মতো ঈসাও আগের নবীকে সত্য বলেন আর পরের নবীর সুসংবাদ দেন। মিথ্যাবাদীরা করে উল্টোটা। গুণে, চরিত্রে, আদেশে ও নিষেধে তারা নবীদের সঙ্গে চরম বিরোধে জড়ায়।"
          },
          {
            "en": "Ma'arif al-Qur'an sees two emphases in Isa's call. First, he was not a prophet with unique teachings: what he taught was what the prophets before him taught, and what the Final Messenger ﷺ would teach. The Torah is named, it suggests, probably because it was the latest scripture revealed to the Children of Israel, though belief in the prophets embraces all of Allah's books. It adds that his shari'a, though independent, mostly conformed to the law of Musa (AS), with only a few rulings changed. The second emphasis is the good news.",
            "bn": "মাআরিফুল কুরআন ঈসার দাওয়াতে দুটি বিশেষ জোর দেখতে পায়। প্রথমত, তিনি অভিনব শিক্ষা নিয়ে আসা কোনো নবী ছিলেন না। তিনি তা-ই শিখিয়েছেন যা আগের নবীরা শিখিয়েছেন, আর শেষ রসূল ﷺ-ও যা শেখাবেন। মাআরিফের ধারণা, তাওরাতের নাম আলাদা করে আসার কারণ সম্ভবত এই যে বনী ইসরাঈলের কাছে নাযিল হওয়া কিতাবের মধ্যে সেটিই ছিল সর্বশেষ। নইলে নবীদের প্রতি ঈমানের মধ্যে আল্লাহর সব কিতাবই পড়ে। সঙ্গে সে বলে, তাঁর শরীয়ত স্বতন্ত্র হলেও বেশির ভাগ বিধানে মূসা (আঃ)-এর শরীয়তের সঙ্গে মিলত, বদলেছিল অল্প কয়েকটি। দ্বিতীয় জোরটি সুসংবাদে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Built on Praise",
          "bn": "প্রশংসা থেকে গড়া নাম"
        },
        "p": [
          {
            "en": "Wa-mubashshiran bi-rasulin ya'ti min ba'di ismuhu Ahmad: and bringing good news of a messenger who will come after me, whose name is Ahmad. Al-Qurtubi records that Nafi', Abu 'Amr and others read min ba'diya, with the final ya' voiced, and the rest read it silent. Then he says plainly that Ahmad is the name of our Prophet ﷺ: a proper name taken from an adjective, not a verb, on the af'al pattern that expresses preference. So Ahmad means the one who praises his Lord most among all who praise Him.",
            "bn": "ওয়া মুবাশশিরান বিরাসূলিন ইয়া'তী মিম বা'দিস মুহূ আহমাদ: আর এক রসূলের সুসংবাদদাতা, যিনি আমার পরে আসবেন, যাঁর নাম আহমাদ। কুরতুবী জানান, নাফি', আবূ আমর ও আরও কয়েকজন কারী মিন বা'দিয়া পড়েছেন, শেষের ইয়া হরকতসহ। বাকিরা পড়েছেন সাকিন করে। তারপর তিনি সাফ বলে দেন, আহমাদ আমাদের নবী ﷺ-এর নাম। এটি এমন এক নামবাচক শব্দ, যা ক্রিয়া থেকে নয়, এসেছে একটি বিশেষণ থেকে। বিশেষণটি আফআল ছাঁচের, যা দিয়ে আরবিতে কারও শ্রেষ্ঠত্ব বোঝানো হয়। তাই আহমাদ মানে, যত জন তাদের রবের প্রশংসা করে, তাদের মধ্যে সবচেয়ে বেশি প্রশংসাকারী।"
          },
          {
            "en": "All the prophets praised Allah, al-Qurtubi continues, and our Prophet was the most abundant of them in praise. Muhammad also comes from an adjective, meaning praised, with a sense of intensity and repetition: one praised time after time. Then he adds a point of order. He was not Muhammad until he was Ahmad: he praised his Lord, and his Lord made him a prophet and honoured him. His praise of his Lord came before people's praise of him, and so Isa (AS) mentioned him by the name Ahmad.",
            "bn": "কুরতুবী আরও বলেন, সব নবীই আল্লাহর প্রশংসা করেছেন, আর আমাদের নবী ছিলেন তাঁদের মধ্যে সবচেয়ে বেশি প্রশংসাকারী। মুহাম্মাদ নামটিও এসেছে একটি বিশেষণ থেকে। অর্থ প্রশংসিত, তবে তাতে আছে আধিক্য আর বারবার হওয়ার ভাব: যাঁর প্রশংসা হয় একবারের পর আরেকবার। এরপর তিনি একটা ক্রমের কথা যোগ করেন। আহমাদ হওয়ার আগে তিনি মুহাম্মাদ হননি। তিনি রবের প্রশংসা করেছেন, তারপর রব তাঁকে নবুওয়াত দিয়েছেন, মর্যাদা দিয়েছেন। মানুষ তাঁর প্রশংসা করার আগেই তিনি রবের প্রশংসা করেছেন। সে কারণেই ঈসা (আঃ) তাঁর কথা বলেছেন আহমাদ নামে।"
          },
          {
            "en": "Al-Baghawi says the form intensifies praise and allows two directions. It may intensify the doer: the prophets all praise Allah greatly, and he praises Him more than anyone. Or it may intensify the one praised: the prophets are all praised for their fine qualities, and he gathers more of the virtues for which a person is praised. Ma'arif al-Qur'an adds a reason of another kind, offered with a perhaps: Muhammad was a name already in use in Arabia, while Ahmad was uncommon, so the announced name could not be taken to mean someone else.",
            "bn": "বাগাভী বলেন, শব্দের এই গঠনে প্রশংসার আধিক্য বোঝায়, আর তা দুই দিকে যেতে পারে। এক, কর্তার দিকে: নবীরা সবাই আল্লাহর অনেক প্রশংসা করেন, আর তিনি করেন সবার চেয়ে বেশি। দুই, যাঁর প্রশংসা করা হয় তাঁর দিকে: নবীরা সবাই নিজেদের ভালো গুণের জন্য প্রশংসিত, আর যেসব গুণের জন্য মানুষের প্রশংসা হয়, তার সবচেয়ে বেশি তাঁর মধ্যে জমা হয়েছে। মাআরিফুল কুরআন ভিন্ন ধরনের একটি কারণ যোগ করে, তবে 'সম্ভবত' বলে। আরবে মুহাম্মাদ নাম আগে থেকেই প্রচলিত ছিল, আহমাদ ছিল বিরল। ফলে ঘোষিত নামটি অন্য কারও দিকে টেনে নেওয়ার সুযোগ থাকল না।"
          }
        ]
      },
      {
        "h": {
          "en": "I Am Muhammad and Ahmad",
          "bn": "আমি মুহাম্মাদ, আমি আহমাদ"
        },
        "p": [
          {
            "en": "Ibn Kathir remarks how fitting it was of al-Bukhari to bring the hadith of the Prophet's names, and quotes it with al-Bukhari's chain from Jubayr ibn Mut'im (RA). It is in Sahih al-Bukhari (4896), translated here from the Arabic. Jubayr said: I heard the Messenger of Allah ﷺ say: \"I have names. I am Muhammad, and I am Ahmad, and I am al-Mahi, through whom Allah erases disbelief, and I am al-Hashir, at whose feet the people are gathered, and I am al-'Aqib.\"",
            "bn": "ইবন কাসীর বলেন, নবীজির নামগুলোর হাদীসটি এনে বুখারী কত সুন্দর কাজ করেছেন। তিনি হাদীসটি বুখারীর সনদেই জুবাইর ইবন মুত'ইম (রাঃ) থেকে উদ্ধৃত করেন। এটি সহীহ বুখারীতে আছে (৪৮৯৬), এখানে আরবি থেকে অনূদিত। জুবাইর বলেন, আমি আল্লাহর রসূল ﷺ-কে বলতে শুনেছি: \"আমার কয়েকটি নাম আছে। আমি মুহাম্মাদ, আমি আহমাদ, আমি আল-মাহী, যাঁর মাধ্যমে আল্লাহ কুফর মুছে দেন, আমি আল-হাশির, যাঁর পদতলে মানুষকে সমবেত করা হবে, আর আমি আল-আকিব।\""
          },
          {
            "en": "Ibn Kathir adds that Muslim recorded it from az-Zuhri as well. In Sahih Muslim (2354), one route closes with the note that al-'Aqib is the one after whom there is no prophet, and in another the narrator says he asked az-Zuhri what al-'Aqib meant and was given the same answer. Al-Bukhari also records a version through Malik (3532) that opens, I have five names. So the name Isa (AS) announced is one the Prophet ﷺ himself named as his own, beside Muhammad. None of these tafsirs gives an occasion of revelation for this verse.",
            "bn": "ইবন কাসীর জানান, মুসলিমও হাদীসটি যুহরী থেকে বর্ণনা করেছেন। সহীহ মুসলিমের (২৩৫৪) এক বর্ণনার শেষে ব্যাখ্যা জুড়ে দেওয়া আছে: আল-আকিব তিনি, যাঁর পরে কোনো নবী নেই। আরেক বর্ণনায় বর্ণনাকারী বলেন, তিনি যুহরীকে আল-আকিবের অর্থ জিজ্ঞেস করেছিলেন, আর উত্তর এসেছিল ঠিক এটাই। বুখারী মালিকের সূত্রেও একটি বর্ণনা এনেছেন (৩৫৩২), যার শুরু: আমার পাঁচটি নাম। অর্থাৎ ঈসা (আঃ) যে নামের ঘোষণা দিয়েছিলেন, নবী ﷺ নিজেই মুহাম্মাদের পাশাপাশি সেটিকে নিজের নাম বলে উল্লেখ করেছেন। এ আয়াত নাযিলের কোনো উপলক্ষ এই তাফসীরগুলোর কোনোটিতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibrahim's Prayer, Isa's Tidings",
          "bn": "ইবরাহীমের দু'আ, ঈসার সুসংবাদ"
        },
        "p": [
          {
            "en": "At-Tabari, on this very verse, cites with his own chain a report from al-'Irbad ibn Sariyah (RA), in which the Prophet ﷺ says he was written with Allah as the seal of the prophets while Adam still lay in his clay, and names the first of his affair: the prayer of his father Ibrahim, the good news Isa gave of him, and a vision his mother saw. Ibn Kathir carries it from the Musnad of Imam Ahmad. Neither reports a grading from a collector, and this article could not confirm it in the collections checked.",
            "bn": "তাবারী ঠিক এই আয়াতের আলোচনায় নিজের সনদে ইরবাদ ইবন সারিয়া (রাঃ)-এর একটি বর্ণনা আনেন। তাতে নবী ﷺ বলেন, আদম যখন মাটির কাদায় পড়ে ছিলেন, তখনই আল্লাহর কাছে তাঁকে নবীদের সমাপ্তিকারী হিসেবে লিখে রাখা হয়েছিল। আর নিজের ব্যাপারের শুরু হিসেবে তিনি তিনটি জিনিসের কথা বলেন: তাঁর পিতা ইবরাহীমের দু'আ, তাঁকে নিয়ে ঈসার সুসংবাদ, আর তাঁর মায়ের দেখা একটি স্বপ্ন। ইবন কাসীর এটি এনেছেন ইমাম আহমাদের মুসনাদ থেকে। কোনো সংকলকের দেওয়া মান তাঁদের কেউ উল্লেখ করেননি, আর যেসব সংকলন যাচাই করা হয়েছে, তাতে এ লেখায় বর্ণনাটি নিশ্চিত করা যায়নি।"
          },
          {
            "en": "Ibn Kathir also gives a version through Ibn Ishaq, in which Companions asked the Prophet ﷺ to tell them about himself and he answered with the same three. He calls that chain good and says it has supporting reports by other routes, among them one from Abu Umamah in the Musnad. Then he explains why the three are named together. The prophets never ceased to describe him in their books to their communities and to command them to follow and support him when he was sent. The matter became widely known through two tongues above all.",
            "bn": "ইবন কাসীর ইবন ইসহাকের সূত্রে আরেকটি বর্ণনাও দেন। সেখানে সাহাবীরা নবী ﷺ-কে বলেছিলেন, আপনার নিজের কথা আমাদের বলুন, আর তিনি একই তিনটি কথা বলেন। ইবন কাসীর এ সনদকে ভালো বলেন, আর জানান যে অন্য সূত্রেও এর সমর্থক বর্ণনা আছে, যেমন মুসনাদে আবূ উমামা থেকে একটি। তারপর তিনি ব্যাখ্যা করেন তিনটি কেন একসঙ্গে আসে। নবীরা নিজ নিজ কিতাবে উম্মতের কাছে তাঁর বিবরণ দিয়ে গেছেন, আর তিনি প্রেরিত হলে তাঁর অনুসরণ ও সাহায্যের আদেশ দিয়েছেন। তবে সবচেয়ে বেশি জানাজানি হয়েছে দুজনের মুখে।"
          },
          {
            "en": "One was Ibrahim (AS), father of the prophets after him, when he prayed for the people of Makkah that Allah raise among them a messenger from themselves, as 2:129 records. The other was Isa son of Maryam. Ibn Kathir calls Isa the seal of the prophets of the Children of Israel, who stood among them announcing Muhammad, the seal of all the prophets. He sets beside this verse 7:157, on the unlettered Prophet they find written in the Torah and the Injil, and 3:81, on the covenant Allah took from the prophets to believe in a messenger who would come and to support him.",
            "bn": "একজন ইবরাহীম (আঃ), পরবর্তী নবীদের পিতা। তিনি মক্কাবাসীর জন্য দু'আ করেছিলেন, আল্লাহ যেন তাদের মধ্যে তাদেরই একজনকে রসূল করে পাঠান, যা ২:১২৯ আয়াতে আছে। অন্যজন মারইয়ামের পুত্র ঈসা। ইবন কাসীর ঈসাকে বলেন বনী ইসরাঈলের নবীদের মোহর, যিনি তাদের মধ্যে দাঁড়িয়ে সকল নবীর মোহর মুহাম্মাদের সুসংবাদ দিয়েছেন। এ আয়াতের পাশে তিনি রাখেন ৭:১৫৭, যেখানে উম্মী নবীর কথা আছে, যাঁর বিবরণ তারা তাওরাত ও ইনজীলে লেখা পায়। আর রাখেন ৩:৮১, যেখানে আল্লাহ নবীদের কাছ থেকে অঙ্গীকার নেন: এমন রসূল এলে তাঁর প্রতি ঈমান আনবে, তাঁকে সাহায্য করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A King Who Recognised Him",
          "bn": "যে রাজা তাঁকে চিনেছিলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir also relays, from the Musnad of Imam Ahmad through 'Abdullah ibn Mas'ud (RA), the scene at the court of an-Najashi when Quraysh sent envoys to bring back the Muslims who had migrated to Abyssinia. Asked what they said about Isa son of Maryam and his mother, the Muslims answered with what Allah says: he is Allah's word and His spirit, cast to the virgin. In this report the king said they added nothing to what his people held about Isa, and bore witness that this was the messenger of Allah whom they found in the Injil, whom Isa had announced.",
            "bn": "ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর সূত্রে নাজাশীর দরবারের ঘটনাও বর্ণনা করেন। মুসলিমরা হিজরত করে হাবশায় গিয়েছিলেন, আর কুরাইশ দূত পাঠিয়েছিল তাঁদের ফিরিয়ে আনতে। মারইয়ামের পুত্র ঈসা আর তাঁর মা সম্পর্কে তাঁরা কী বলেন, জিজ্ঞেস করা হলে মুসলিমরা আল্লাহর কথাই শোনালেন: তিনি আল্লাহর কালিমা ও তাঁর রূহ, যা কুমারীর প্রতি অর্পিত হয়েছিল। এই বর্ণনায় রাজা বললেন, ঈসা সম্পর্কে তাঁর লোকেরা যা বিশ্বাস করে, এরা তার চেয়ে বেশি কিছু বলেনি। তারপর তিনি সাক্ষ্য দিলেন, ইনিই আল্লাহর সেই রসূল যাঁকে তাঁরা ইনজীলে পান, যাঁর সুসংবাদ ঈসা দিয়েছিলেন।"
          },
          {
            "en": "Ibn Kathir gives no grading for the report. He notes that the story is also narrated from Ja'far and Umm Salamah (RA), and that its proper place is the books of sirah. What it adds here is a picture of the verse's good news reaching its goal through a listener's honesty. A king who addressed his monks and priests heard a description and said that it matched. The recognition this verse called the Children of Israel to came, in this report, from a court far from them.",
            "bn": "ইবন কাসীর বর্ণনাটির কোনো মান উল্লেখ করেননি। তিনি জানান, ঘটনাটি জা'ফর ও উম্মে সালামা (রাঃ) থেকেও বর্ণিত, আর এর আসল জায়গা সীরাতের কিতাব। এখানে বর্ণনাটি যা যোগ করে, তা হলো এক শ্রোতার সততার মধ্য দিয়ে আয়াতের সুসংবাদ লক্ষ্যে পৌঁছানোর ছবি। যে রাজা তাঁর পাদ্রি ও সন্ন্যাসীদের সম্বোধন করে কথা বলছিলেন, তিনি একটি বিবরণ শুনলেন আর বললেন, মিলে যাচ্ছে। এ আয়াত বনী ইসরাঈলকে যে চিনে নেওয়ার দিকে ডেকেছিল, এই বর্ণনায় তা এসেছে তাদের থেকে অনেক দূরের এক দরবার থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Gospels Are Asked",
          "bn": "ইনজীলের কাছে প্রশ্ন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an takes up the question a modern reader will ask. It notes that Christians today, reading the Gospels as they now stand, say that no prophecy by the name Ahmad is found there, and it holds that the earlier scriptures underwent change. It refers the reader to Rahmatullah Kairanwi's Izhar al-Haqq, which argues at length that a prophecy of the Prophet ﷺ can still be traced in the Bible as published. Those are the positions of Ma'arif and of that book. This article reports them and does not argue the case.",
            "bn": "আধুনিক পাঠকের মনে যে প্রশ্ন জাগবে, মাআরিফুল কুরআন তা তোলে। সে উল্লেখ করে, আজকের খ্রিস্টানরা বর্তমান ইনজীল পড়ে বলেন, সেখানে আহমাদ নামে কোনো ভবিষ্যদ্বাণী নেই। মাআরিফের মত, আগের কিতাবগুলোতে পরিবর্তন ঘটেছে। পাঠককে সে রহমাতুল্লাহ কিরানবীর ইযহারুল হক বইয়ের দিকে পাঠায়। বইটি বিস্তারিতভাবে দাবি করে, প্রকাশিত বাইবেলেও নবী ﷺ-এর ভবিষ্যদ্বাণীর চিহ্ন এখনো খুঁজে পাওয়া যায়। এগুলো মাআরিফের আর ওই বইয়ের অবস্থান। এ লেখা কেবল তা জানিয়ে রাখছে, বিতর্কে নামছে না।"
          },
          {
            "en": "The verse itself makes a narrower claim than any such debate. It reports what Isa (AS) said to the Children of Israel, and what was said when the promised messenger came. It describes what it describes, and it licenses nothing against any living person or community, Jewish or Christian. It gives no warrant for contempt toward anyone's faith or anyone's book. Its own example points the other way: a prophet who honoured the scripture before him and spoke gladly of the messenger after him.",
            "bn": "আয়াতের নিজের দাবি এমন যেকোনো বিতর্কের চেয়ে সীমিত। ঈসা (আঃ) বনী ইসরাঈলকে কী বলেছিলেন, আর প্রতিশ্রুত রসূল আসার পর কী বলা হয়েছিল, আয়াত শুধু সেটুকু জানায়। যা বর্ণনা করে, তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক বা খ্রিস্টান, এ আয়াত কোনো অনুমতি দেয় না। কারও ধর্ম বা কারও কিতাবকে তুচ্ছ করার কোনো ছাড়পত্রও এতে নেই। আয়াতের নিজের দৃষ্টান্ত বরং উল্টো দিকে ইঙ্গিত করে: এক নবী, যিনি আগের কিতাবকে সম্মান করেছেন আর পরের জনের কথা বলেছেন আনন্দ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Brought the Clear Proofs",
          "bn": "সুস্পষ্ট প্রমাণ নিয়ে কে এলেন"
        },
        "p": [
          {
            "en": "Fa-lamma ja'ahum bil-bayyinat: but when he came to them with the clear proofs. Who is he? Al-Qurtubi records both answers without choosing: it was said Isa, and it was said Muhammad ﷺ. The other commentators here who address it all take the second. At-Tabari says when Ahmad came to them with the proofs Allah gave him as arguments for his prophethood, and Ibn Kathir relays the same from Ibn Jurayj and Ibn Jarir, Ahmad, glossed as the one announced in ages long past, once his matter appeared. As-Sa'di and the Muyassar name Muhammad ﷺ outright.",
            "bn": "ফালাম্মা জা'আহুম বিল বাইয়্যিনাত: অতঃপর তিনি যখন সুস্পষ্ট প্রমাণ নিয়ে তাদের কাছে এলেন। এই তিনি কে? কুরতুবী কোনোটি বেছে না নিয়ে দুটি উত্তরই উল্লেখ করেন: বলা হয়েছে ঈসা, আবার বলা হয়েছে মুহাম্মাদ ﷺ। এখানকার অন্য যে তাফসীরকারেরা প্রশ্নটি ছুঁয়েছেন, সবাই দ্বিতীয়টি নেন। তাবারী বলেন, আহমাদ যখন তাদের কাছে সেসব প্রমাণ নিয়ে এলেন, যা আল্লাহ তাঁকে নবুওয়াতের দলিল হিসেবে দিয়েছিলেন। ইবন কাসীরও ইবন জুরাইজ ও ইবন জারীর থেকে একই কথা আনেন: আহমাদ। সঙ্গে ব্যাখ্যা থাকে, বহু যুগ আগে যাঁর সুসংবাদ দেওয়া হয়েছিল, তাঁর ব্যাপার যখন প্রকাশ পেল। সা'দী আর মুয়াসসার সরাসরি মুহাম্মাদ ﷺ-এর নাম নেন।"
          },
          {
            "en": "Al-Qurtubi adds that Hamza and al-Kisa'i read sahirun mubin, a plain magician, describing the man, and that this is reported as Ibn Mas'ud's reading; the rest read sihrun mubin, plain magic, describing what he brought. As-Sa'di counts the reply among the strangest of wonders: a messenger whose mission had become plainer than the midday sun is made a magician whose magic is plain. Is there any forsaking greater than this, he asks, or any fabrication greater? The next verse, 61:7, asks who does more wrong than whoever invents a lie about Allah.",
            "bn": "কুরতুবী আরও জানান, হামযা ও কিসাঈ পড়েছেন সাহিরুম মুবীন, অর্থাৎ খোলা জাদুকর, যা ব্যক্তির বিশেষণ। ইবন মাসউদেরও এ পাঠ ছিল বলে বর্ণিত আছে। বাকিরা পড়েছেন সিহরুম মুবীন, খোলা জাদু, যা তাঁর আনা বিষয়ের বিশেষণ। সা'দী এই জবাবকে বলেন আশ্চর্যের মধ্যেও আশ্চর্য। যে রসূলের রিসালাত দুপুরের সূর্যের চেয়েও স্পষ্ট হয়ে গিয়েছিল, তাঁকেই বানানো হলো এমন জাদুকর, যার জাদু খোলাখুলি। তিনি প্রশ্ন করেন, আল্লাহর সাহায্য থেকে এর চেয়ে বড় বঞ্চনা আর কী, এর চেয়ে বড় মিথ্যা রটনাই বা কী? পরের আয়াত ৬১:৭ জিজ্ঞেস করে, যে আল্লাহর নামে মিথ্যা রচনা করে, তার চেয়ে বড় যালিম কে?"
          }
        ]
      }
    ]
  },
  "61:7": {
    "sections": [
      {
        "h": {
          "en": "Two Prophets, Then a Verdict",
          "bn": "দুই নবীর পরে এক রায়"
        },
        "p": [
          {
            "en": "Wa man azlamu mimmani ftara 'ala Allahi al-kadhiba wa huwa yud'a ila al-Islam: and who is more unjust than whoever invents the lie about Allah while he is being invited to Islam? The verse comes straight after two scenes. In 61:5 Musa (AS) asks his people why they hurt him when they know he is Allah's messenger to them. In 61:6 Isa (AS) comes to the Children of Israel with clear proofs and good news, and the proofs are turned away.",
            "bn": "ওয়া মান আযলামু মিম্মানিফতারা আলাল্লাহিল কাযিবা ওয়া হুয়া ইউদআ ইলাল ইসলাম: তার চেয়ে বড় যালিম আর কে, যে আল্লাহর নামে মিথ্যা রচনা করে, অথচ তাকে ইসলামের দিকে ডাকা হচ্ছে? আয়াতটি এসেছে দুটি দৃশ্যের ঠিক পরে। ৬১:৫ আয়াতে মূসা (আঃ) তাঁর কওমকে জিজ্ঞেস করেন, তারা তো জানে তিনি তাদের কাছে আল্লাহর রসূল, তবু কেন তাঁকে কষ্ট দেয়। ৬১:৬ আয়াতে ঈসা (আঃ) বনী ইসরাঈলের কাছে স্পষ্ট প্রমাণ আর সুসংবাদ নিয়ে আসেন, আর সেই প্রমাণ ফিরিয়ে দেওয়া হয়।"
          },
          {
            "en": "Ma'arif al-Qur'an, reading this stretch of the surah as one group, says it describes the struggles of Musa and Isa (AS) in Allah's cause and how they suffered at the hands of their enemies, and only after that directs the believers to strive. Our verse turns from story to verdict. It names no tribe and no person. It describes a deed, inventing a lie about Allah, and a moment, the moment of being invited, and asks the listener to weigh that deed against every other wrong.",
            "bn": "মাআরিফুল কুরআন সূরার এই অংশটিকে একসঙ্গে পড়ে বলে, এখানে আল্লাহর পথে মূসা (আঃ) ও ঈসা (আঃ)-এর সংগ্রাম আর শত্রুদের হাতে তাঁদের কষ্ট পাওয়ার বর্ণনা এসেছে, আর তার পরেই মু'মিনদের সংগ্রামের নির্দেশ দেওয়া হয়েছে। আমাদের আয়াতটি কাহিনি থেকে রায়ের দিকে মোড় নেয়। কোনো গোত্র বা ব্যক্তির নাম সে নেয় না। সে বলে একটি কাজের কথা, আল্লাহর নামে মিথ্যা বানানো। আর বলে একটি মুহূর্তের কথা, যখন দাওয়াত চলছে। তারপর শ্রোতাকে অন্য সব অন্যায়ের পাশে এই কাজটিকে মেপে দেখতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "No One More Unjust",
          "bn": "সবচেয়ে বড় জুলুমের প্রশ্ন"
        },
        "p": [
          {
            "en": "The commentators open the question out. Ibn Kathir and al-Qurtubi both gloss it as la ahada azlamu: there is no one more unjust. Al-Muyassar puts it as no one more severe in wrongdoing and aggression, and at-Tabari's paraphrase uses the same pair, zulm and 'udwan: who is more severe in wrongdoing and transgression than one who fabricated the lie against Allah? Both of them render the verse's iftara with ikhtalaqa, to make something up out of nothing.",
            "bn": "তাফসীরকারেরা প্রশ্নটির ভেতরটা খুলে দেখান। ইবন কাসীর ও কুরতুবী দুজনেই এর ব্যাখ্যা দেন লা আহাদা আযলামু দিয়ে: এর চেয়ে বড় যালিম কেউ নেই। মুয়াসসার বলে, জুলুম আর সীমালঙ্ঘনে এর চেয়ে কঠোর কেউ নেই। তাবারীর ব্যাখ্যাতেও সেই একই জোড়া শব্দ, জুলম ও উদওয়ান: আল্লাহর নামে মিথ্যা বানায় যে, জুলুম ও সীমালঙ্ঘনে তার চেয়ে কঠোর আর কে? আয়াতের ইফতারা শব্দটি দুজনেই বুঝিয়েছেন ইখতালাকা দিয়ে, অর্থাৎ শূন্য থেকে কিছু বানিয়ে নেওয়া।"
          },
          {
            "en": "Al-Qurtubi adds that the phrase taqaddama fi ghayri mawdi': it has come before in more than one place. The muṣḥaf bears him out. The same words, sometimes opening with fa- in place of wa-, stand in 6:21, 6:93, 7:37, 10:17, 11:18, 18:15 and 29:68, and inside a longer sentence in 6:144, which even closes, as ours does, on Allah not guiding the wrongdoing people. In each of those places the lie is kadhiban, without the article. Here it is al-kadhiba.",
            "bn": "কুরতুবী আরও বলেন, এই বাক্যাংশ আগেও একাধিক জায়গায় এসেছে। মুসহাফ খুললেই তা মেলে। প্রায় একই শব্দে, কোথাও ওয়া-র বদলে ফা দিয়ে শুরু হয়ে, কথাটি আছে ৬:২১, ৬:৯৩, ৭:৩৭, ১০:১৭, ১১:১৮, ১৮:১৫ ও ২৯:৬৮ আয়াতে। ৬:১৪৪ আয়াতে আছে আরও লম্বা এক বাক্যের ভেতরে, আর সেই আয়াতও শেষ হয় আমাদের আয়াতের মতোই, আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না বলে। ওই সব জায়গায় মিথ্যা শব্দটি কাযিবান, নির্দিষ্টবাচক আল ছাড়া। এখানে তা আল-কাযিবা।"
          },
          {
            "en": "Here too, and nowhere else among them, the sentence carries the clause wa huwa yud'a ila al-Islam. None of the commentaries fetched for this verse explains the shift from kadhiban to al-kadhiba, so we note it and leave it there. What they do discuss is the clause, and that is where the weight of the verse sits. A lie about Allah is grave anywhere. This one is told by a person to whom the truth is being offered at that very hour.",
            "bn": "ওই আয়াতগুলোর কোনোটিতে নেই, শুধু এখানেই বাক্যের সঙ্গে জুড়ে আছে ওয়া হুয়া ইউদআ ইলাল ইসলাম অংশটি। কাযিবান থেকে আল-কাযিবা, এই বদলের ব্যাখ্যা এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিতে পাইনি। তাই বিষয়টি শুধু উল্লেখ করেই থামছি। তাঁরা আলোচনা করেছেন ওই অংশটি নিয়ে, আর আয়াতের ভারও সেখানেই। আল্লাহর নামে মিথ্যা যেখানেই বলা হোক, তা গুরুতর। কিন্তু এই মিথ্যা বলছে এমন একজন, যার সামনে ঠিক সেই মুহূর্তে সত্য তুলে ধরা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Lie the Verse Means",
          "bn": "কোন মিথ্যার কথা বলা হলো"
        },
        "p": [
          {
            "en": "At-Tabari ties the lie to what has just been said. It is, he writes, the saying of one of them about the Prophet ﷺ: he is a sorcerer, and what he brought is magic. That is how such a person invents the lie about Allah, and he does it when he is invited to enter Islam. On this reading the verse follows on directly from 61:6, and the lie is the name the deniers gave to the proofs that had come to them.",
            "bn": "তাবারী মিথ্যাটিকে বেঁধে দেন ঠিক আগের কথার সঙ্গে। তিনি লেখেন, এ হলো তাদের একজনের সেই কথা, যা সে নবী ﷺ সম্পর্কে বলেছিল: তিনি জাদুকর, আর তিনি যা এনেছেন তা জাদু। এভাবেই লোকটা আল্লাহর নামে মিথ্যা বানায়, আর বানায় এমন সময়ে, যখন তাকে ইসলামে প্রবেশের দাওয়াত দেওয়া হচ্ছে। এই ব্যাখ্যায় আয়াতটি সরাসরি ৬১:৬-এর পরের ধাপ। মিথ্যাটা হলো সেই নাম, যা অস্বীকারকারীরা তাদের কাছে আসা প্রমাণগুলোর গায়ে লাগিয়ে দিয়েছিল।"
          },
          {
            "en": "Ibn Kathir reads it more widely: none is more unjust than one who invents the lie about Allah and sets up for Him rivals and partners, andad and shuraka', while he is being invited to tawhid and to sincere devotion, ikhlas. Al-Muyassar stands close to him: the liar makes partners for Allah in His worship, while he is called to enter Islam and to devote all worship to Allah alone. For both, the lie is the false worship itself, set against the call to worship Him alone.",
            "bn": "ইবন কাসীর কথাটা পড়েন আরও বড় পরিসরে: এর চেয়ে বড় যালিম কেউ নেই, যে আল্লাহর নামে মিথ্যা বানায় আর তাঁর জন্য প্রতিদ্বন্দ্বী ও শরীক দাঁড় করায়, অথচ তাকে ডাকা হচ্ছে তাওহীদ আর ইখলাসের দিকে। মুয়াসসার তাঁর কাছাকাছি থাকে। তার ব্যাখ্যায় লোকটা আল্লাহর ইবাদতে তাঁর শরীক বানায়, অথচ তাকে ডাকা হচ্ছে ইসলামে প্রবেশ করতে আর সব ইবাদত কেবল আল্লাহর জন্য খাঁটি করতে। দুজনের কাছেই মিথ্যাটা হলো ওই ভুল ইবাদত, যা একমাত্র তাঁর ইবাদতের ডাকের মুখোমুখি দাঁড়িয়ে আছে।"
          },
          {
            "en": "As-Sa'di leaves the lie wider than any single example with two words, bi-hadha wa ghayrihi: by this and by other things. Al-Qurtubi, for his part, reads the verse as wonder, ta'ajjub, at those who disbelieved in Isa (AS) and in Muhammad ﷺ after the miracles that appeared for them both. So at-Tabari names one saying tied to the context, Ibn Kathir and al-Muyassar name the setting up of partners, and as-Sa'di keeps the door open to more. We leave the difference where the commentators left it.",
            "bn": "সা'দী দুটি শব্দে মিথ্যাটিকে কোনো একটি উদাহরণে আটকে রাখেন না: বিহাযা ওয়া গাইরিহি, এটা দিয়ে এবং অন্য কিছু দিয়েও। কুরতুবী আবার আয়াতটিকে পড়েন বিস্ময় হিসেবে, যাকে বলে তাআজ্জুব। বিস্ময় তাদের নিয়ে, যারা ঈসা (আঃ) ও মুহাম্মাদ ﷺ-এর পক্ষে মু'জিযা প্রকাশ পাওয়ার পরও তাঁদের অস্বীকার করেছে। তাহলে তাবারী নাম নেন প্রসঙ্গের সঙ্গে বাঁধা একটি কথার, ইবন কাসীর ও মুয়াসসার নাম নেন শিরকের, আর সা'দী আরও কিছুর জন্য পথ খোলা রাখেন। তাফসীরকারেরা মতভেদটা যেখানে রেখে গেছেন, আমরাও সেখানেই রাখছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Lying While Being Called",
          "bn": "ডাক চলছে, মুখে মিথ্যা"
        },
        "p": [
          {
            "en": "Wa huwa yud'a ila al-Islam: and he is being invited to Islam. The verb is passive and in the present tense, so the call is still going on while he speaks. At-Tabari spells out the order of events: when he is invited to enter Islam, he says the lie about Allah and fabricates falsehood against Him. The invitation and the lie are not separated by years. One is the reply to the other, given in the same sitting.",
            "bn": "ওয়া হুয়া ইউদআ ইলাল ইসলাম: অথচ তাকে ইসলামের দিকে ডাকা হচ্ছে। ক্রিয়াটি কর্মবাচ্যে, আর বর্তমান কালে। অর্থাৎ সে যখন কথা বলছে, ডাক তখনো চলছে। তাবারী ঘটনার ক্রমটা খুলে বলেন: যখনই তাকে ইসলামে প্রবেশের দাওয়াত দেওয়া হয়, সে আল্লাহর নামে মিথ্যা বলে, তাঁর বিরুদ্ধে বাতিল কথা বানায়। দাওয়াত আর মিথ্যার মাঝে বছরের ব্যবধান নেই। একটা আরেকটার জবাব, একই বৈঠকে দেওয়া।"
          },
          {
            "en": "As-Sa'di draws out why this makes the wrong heavier. The condition of such a man, he says, is that he has no excuse and his argument has been cut off, because he is being invited to Islam and it is being made clear to him with its proofs and evidences, its barahin and bayyinat. On his reading, whoever has never heard the call may plead that he did not know. Whoever has heard it, been shown its proofs, and still answers with a lie has nothing left to plead.",
            "bn": "এতে অন্যায় কেন আরও ভারী হয়, সা'দী তা স্পষ্ট করেন। তিনি বলেন, এমন লোকের অবস্থা হলো, তার কোনো ওজর নেই, তার যুক্তিও শেষ হয়ে গেছে। কারণ তাকে ইসলামের দিকে ডাকা হচ্ছে, আর দলিল-প্রমাণ দিয়ে ইসলাম তার সামনে স্পষ্ট করে দেওয়া হচ্ছে। সা'দীর এই কথার আলোকে দেখলে, যে কখনো ডাক শোনেনি সে হয়তো বলতে পারে, আমি জানতাম না। কিন্তু যে ডাক শুনেছে, প্রমাণ দেখেছে, তারপরও মিথ্যা দিয়ে জবাব দিয়েছে, তার বলার মতো আর কিছু থাকে না।"
          },
          {
            "en": "Al-Qurtubi records a different reading from Talha ibn Musarrif: wa huwa yadda'i, with the ya' and the dal given fatha, the dal doubled and the 'ayn given kasra. He explains it as yantasibu, to claim an affiliation, and says that yadda'i and yantasibu mean the same. He adds nothing more, and we mention it only as he records it. The rest of this article follows the reading in the muṣḥaf, yud'a: he is being invited.",
            "bn": "কুরতুবী তালহা ইবন মুসাররিফের একটি ভিন্ন কিরাআত উল্লেখ করেন: ওয়া হুয়া ইয়াদ্দাঈ। এতে ইয়া ও দাল যবরযুক্ত, দালে তাশদীদ, আর আইনে যের। তিনি এর অর্থ বলেন ইয়ানতাসিবু, অর্থাৎ নিজেকে কোনো কিছুর সঙ্গে সম্পর্কিত বলে দাবি করা, এবং জানান যে ইয়াদ্দাঈ আর ইয়ানতাসিবু একই অর্থের। এর বেশি তিনি কিছু বলেন না, আমরাও কেবল তাঁর বর্ণনা হিসেবেই কথাটি উল্লেখ করছি। এই লেখার বাকি অংশ মুসহাফের কিরাআত ইউদআ ধরেই চলবে: তাকে ডাকা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Allah Does Not Guide",
          "bn": "যাদের আল্লাহ পথ দেখান না"
        },
        "p": [
          {
            "en": "Wa Allahu la yahdi al-qawma al-zalimin: and Allah does not guide the wrongdoing people. Ibn Kathir joins this closing to what comes before it with wa li-hadha qala: and that is why He said. The word al-zalimin answers azlamu at the opening, so the verse begins by asking who is most unjust and ends on the unjust people. At-Tabari and al-Muyassar both explain the guidance here as tawfiq, granting someone success in reaching what is right.",
            "bn": "ওয়াল্লাহু লা ইয়াহদিল কাওমায যালিমীন: আর আল্লাহ যালিম সম্প্রদায়কে হিদায়াত দেন না। ইবন কাসীর এই শেষ বাক্যকে আগের কথার সঙ্গে জোড়েন ওয়া লিহাযা কালা বলে: এ কারণেই তিনি বলেছেন। শুরুর আযলামু শব্দের জবাব যেন শেষের আয-যালিমীন। আয়াতটি শুরু হয় সবচেয়ে বড় যালিম কে, সেই প্রশ্ন দিয়ে, আর শেষ হয় যালিম সম্প্রদায়ের কথায়। তাবারী ও মুয়াসসার দুজনেই এখানে হিদায়াতের ব্যাখ্যা দেন তাওফীক দিয়ে, অর্থাৎ সঠিক জিনিসে পৌঁছার সামর্থ্য দেওয়া।"
          },
          {
            "en": "At-Tabari: Allah does not grant success in reaching the truth to the people who wronged themselves by their disbelief in Him. Al-Muyassar: He does not grant success, towards that in which their real success lies, to those who wronged themselves by disbelief and by setting up partners with Him. In both, the people described are named by what they did: they wronged their own selves, and the wrong they name is disbelief, with al-Muyassar adding the setting up of partners.",
            "bn": "তাবারীর ব্যাখ্যা: যারা আল্লাহকে অস্বীকার করে নিজেদের উপর জুলুম করেছে, তাদের তিনি সত্যে পৌঁছার তাওফীক দেন না। মুয়াসসারের ব্যাখ্যা: যারা কুফর ও শিরক করে নিজেদের উপর জুলুম করেছে, যাতে তাদের আসল সাফল্য, সেদিকে তিনি তাদের তাওফীক দেন না। দুজনের ভাষাতেই এই লোকদের পরিচয় তাদের নিজেদের কাজ দিয়ে: তারা নিজেদের উপর জুলুম করেছে। সেই জুলুম হলো কুফর, আর মুয়াসসার তার সঙ্গে শিরকের কথাও যোগ করে।"
          },
          {
            "en": "Al-Qurtubi explains the wrongdoing people as those concerning whom it is in His decree, His hukm, that their end will be sealed in misguidance. As-Sa'di explains them as those who keep on in their wrongdoing and stay steady in it, whom no admonition turns back and no explanation or proof restrains, especially the wrongdoers who stand up against the truth to push it back and to give victory to falsehood. The commentators put the weight in different places, and we report each without taking a side on guidance and decree.",
            "bn": "কুরতুবী যালিম সম্প্রদায়ের ব্যাখ্যা দেন এভাবে: যাদের ব্যাপারে আল্লাহর ফয়সালায়, তাঁর হুকমে, আছে যে তাদের শেষ হবে গোমরাহির উপর। সা'দীর ব্যাখ্যায় তারা হলো সেই লোক, যারা জুলুমে লেগে থাকে, তাতেই অবিচল থাকে। কোনো নসীহত তাদের ফেরায় না, কোনো ব্যাখ্যা বা দলিল তাদের থামায় না। বিশেষ করে সেই যালিমরা, যারা সত্যকে ঠেলে সরাতে আর বাতিলকে জেতাতে তার বিরুদ্ধে উঠে দাঁড়ায়। তাফসীরকারেরা জোর দিয়েছেন ভিন্ন ভিন্ন জায়গায়। আমরা প্রত্যেকের কথা তুলে ধরছি, হিদায়াত ও তাকদীরের প্রশ্নে কোনো পক্ষ নিচ্ছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Endings Side by Side",
          "bn": "পাশাপাশি দুই সমাপ্তি"
        },
        "p": [
          {
            "en": "Set the verse's last line beside the end of 61:5. There, after Musa (AS) asks his people why they hurt him, the Qur'an says that when they deviated, Allah caused their hearts to deviate, and Allah does not guide the defiantly disobedient people, al-fasiqin. Here the same sentence closes on al-zalimin, the wrongdoing. Two prophets, two peoples, and one closing sentence with one changed word. That much is plain in the text of the two verses; the commentators fetched here do not compare them.",
            "bn": "আয়াতের শেষ বাক্যটি ৬১:৫ আয়াতের শেষের পাশে রেখে দেখুন। সেখানে মূসা (আঃ) তাঁর কওমকে জিজ্ঞেস করেন, কেন তারা তাঁকে কষ্ট দেয়। তারপর কুরআন বলে, তারা যখন বাঁকা পথ ধরল, আল্লাহ তাদের অন্তর বাঁকা করে দিলেন, আর আল্লাহ ফাসিক সম্প্রদায়কে হিদায়াত দেন না। এখানে একই বাক্য শেষ হয় আয-যালিমীন শব্দে। দুই নবী, দুই কওম, আর একটি সমাপ্তি বাক্য, যার মাত্র একটি শব্দ বদলেছে। এটুকু দুই আয়াতের শব্দেই স্পষ্ট। এখানে আনা তাফসীরগুলো অবশ্য দুটিকে মিলিয়ে দেখায়নি।"
          },
          {
            "en": "The surah then turns to those who want to put out Allah's light with their mouths, in 61:8, and to the Messenger sent with guidance and the religion of truth, in 61:9. Those verses need their own pages. Ibn Kathir, in the abridged English, likens their attempt to trying to blow out the sun, and refers the reader to his explanation of similar verses in Surah Bara'ah, where 9:32 and 9:33 carry close wording. Here it is enough to see the order: first the lie, then the attempt to extinguish the light.",
            "bn": "এরপর সূরাটি ফেরে তাদের দিকে, যারা মুখের ফুঁৎকারে আল্লাহর নূর নিভিয়ে দিতে চায় (৬১:৮), আর সেই রসূলের দিকে, যাঁকে হিদায়াত ও সত্য দীন দিয়ে পাঠানো হয়েছে (৬১:৯)। ওই আয়াতগুলোর আলোচনা তাদের নিজেদের পাতায়। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর তাদের চেষ্টাকে তুলনা করে মুখের ফুঁ দিয়ে সূর্য নেভানোর চেষ্টার সঙ্গে, আর পাঠককে পাঠায় সূরা বারাআতে একই ধরনের আয়াতের ব্যাখ্যার দিকে। সেখানে ৯:৩২ ও ৯:৩৩ আয়াতের শব্দ খুব কাছাকাছি। এখানে শুধু ক্রমটা দেখাই যথেষ্ট: আগে মিথ্যা, তারপর নূর নেভানোর চেষ্টা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deed Judged, Not People",
          "bn": "রায় কাজের উপর, কারও উপর নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a deed, inventing a lie about Allah while being invited to Islam, and the people who did it. At-Tabari and al-Qurtubi tie it to those who rejected the call of Isa (AS) and of the Prophet ﷺ. It licenses nothing against any living person or community. It gives no one the right to label a neighbour, a colleague or a whole people as the most unjust, and no right to treat anyone with less than justice.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: একটি কাজ, অর্থাৎ ইসলামের দাওয়াত পাওয়ার সময় আল্লাহর নামে মিথ্যা বানানো, আর সেই কাজ যারা করেছিল তাদের কথা। তাবারী ও কুরতুবী একে যুক্ত করেছেন তাদের সঙ্গে, যারা ঈসা (আঃ) ও নবী ﷺ-এর ডাক ফিরিয়ে দিয়েছিল। জীবিত কোনো মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। প্রতিবেশী, সহকর্মী বা কোনো গোটা জাতিকে সবচেয়ে বড় যালিম বলে দাগিয়ে দেওয়ার অধিকার এটি কাউকে দেয় না। কারও সঙ্গে ইনসাফের চেয়ে কম আচরণ করার অনুমতিও দেয় না।"
          },
          {
            "en": "Nor does the closing line hand the reader a list of the unguided. Al-Qurtubi ties it to Allah's decree, which no reader can see; as-Sa'di ties it to persistence that no admonition breaks, which no reader can measure in someone else. Neither gives anyone a seat from which to pronounce on another person's end. The commentaries fetched for this verse attach no hadith to it and give no occasion of revelation, so none is cited here; the meaning rests on the verse, its neighbours and the words quoted above.",
            "bn": "শেষ বাক্যটিও পাঠকের হাতে হিদায়াতবঞ্চিতদের কোনো তালিকা তুলে দেয় না। কুরতুবী একে যুক্ত করেন আল্লাহর ফয়সালার সঙ্গে, যা কোনো পাঠক দেখতে পায় না। সা'দী যুক্ত করেন এমন লেগে থাকার সঙ্গে, যা কোনো নসীহতে ভাঙে না, আর অন্যের মধ্যে তা মাপার সাধ্যও কোনো পাঠকের নেই। কারও শেষ পরিণতি ঘোষণা করার আসন দুজনের কেউই কাউকে দেন না। এ আয়াতের জন্য আনা তাফসীরগুলো এর সঙ্গে কোনো হাদীস জোড়েনি, শানে নুযূলও দেয়নি। তাই এখানে কোনোটি উদ্ধৃত হলো না। অর্থ দাঁড়িয়ে আছে আয়াত, তার আশপাশের আয়াত আর উপরে উদ্ধৃত কথাগুলোর উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering the Invitation Now",
          "bn": "আজকের দাওয়াতে সাড়া"
        },
        "p": [
          {
            "en": "The surah opened by asking believers why they say what they do not do, in 61:2. That warning was about words that run ahead of deeds. This verse looks at words that rise against the truth itself. Every reader stands somewhere between the two. Each time a verse or a sound reminder reaches us, an invitation, in a smaller way, is under way, and our reply is being given. The verse asks us to notice what that reply is.",
            "bn": "সূরাটি শুরু হয়েছিল মু'মিনদের প্রতি এক প্রশ্ন দিয়ে: তোমরা যা করো না, তা কেন বলো (৬১:২)? সেই সতর্কবাণী ছিল এমন কথা নিয়ে, যা কাজের আগে আগে ছোটে। এই আয়াত দেখে এমন কথা, যা খোদ সত্যের বিরুদ্ধে দাঁড়ায়। প্রত্যেক পাঠক এ দুইয়ের মাঝে কোথাও আছেন। যখনই কোনো আয়াত বা সঠিক কোনো নসীহত আমাদের কাছে পৌঁছায়, ছোট পরিসরে হলেও একটা দাওয়াত চলছে, আর আমাদের জবাবও তৈরি হচ্ছে। আয়াতটি আমাদের সেই জবাবের দিকে নজর দিতে বলে।"
          },
          {
            "en": "The commentators' words give a practical test. The lie they name can be large, like partners set beside Allah, or it can be a dismissive label, like calling clear proof magic. Its smaller relatives live in ordinary speech. In 16:116 the Qur'an forbids saying, of what one's tongue falsely describes, this is lawful and this is forbidden, so as to invent the lie about Allah, using the same words, al-kadhib and iftira'. A convenient story that excuses us from what we were just asked to do is a near neighbour of it.",
            "bn": "তাফসীরকারদের কথা থেকে একটা ব্যবহারিক পরীক্ষা বেরিয়ে আসে। তাঁরা যে মিথ্যার নাম নেন, তা হতে পারে বড়, যেমন আল্লাহর পাশে শরীক দাঁড় করানো। আবার হতে পারে তাচ্ছিল্যের একটা তকমা, যেমন স্পষ্ট প্রমাণকে জাদু বলে দেওয়া। এর ছোট আত্মীয়রা থাকে রোজকার কথাবার্তায়। ১৬:১১৬ আয়াতে কুরআন নিষেধ করে, জিহ্বা যা মিথ্যা করে বানিয়ে বলে, তা নিয়ে বলা যে এটা হালাল আর এটা হারাম, যাতে আল্লাহর নামে মিথ্যা রচনা করা হয়। সেখানেও একই শব্দ, আল-কাযিব আর ইফতিরা। যা করতে এইমাত্র বলা হলো, তা থেকে রেহাই পেতে বানানো সুবিধাজনক গল্পও এর খুব কাছের প্রতিবেশী।"
          },
          {
            "en": "As-Sa'di's picture of those who are not guided, whom no admonition turns back and no proof restrains, is a picture to run from. The remedy the verse implies is the opposite posture: to be someone a reminder can still turn. That means listening before answering, checking before speaking about Allah, and letting a proof that has been shown do its work rather than renaming it. The invitation in this verse was refused. The same invitation, every time it reaches us, can be accepted.",
            "bn": "সা'দী হিদায়াতবঞ্চিতদের যে ছবি আঁকেন, যাদের কোনো নসীহত ফেরায় না, কোনো দলিল থামায় না, সেই ছবি থেকে পালানোই কাজ। আয়াত যে প্রতিকারের দিকে ইশারা করে, তা উল্টো অবস্থান: এমন মানুষ হওয়া, যাকে নসীহত এখনো ফেরাতে পারে। অর্থাৎ জবাব দেওয়ার আগে শোনা, আল্লাহ সম্পর্কে কিছু বলার আগে যাচাই করা, আর দেখানো প্রমাণকে নতুন নাম না দিয়ে তাকে কাজ করতে দেওয়া। এ আয়াতের দাওয়াত ফিরিয়ে দেওয়া হয়েছিল। সেই একই দাওয়াত যতবার আমাদের কাছে আসে, ততবারই তা কবুল করার সুযোগ থাকে।"
          }
        ]
      }
    ]
  },
  "61:9": {
    "sections": [
      {
        "h": {
          "en": "The Sender Named First",
          "bn": "আগে প্রেরকের পরিচয়"
        },
        "p": [
          {
            "en": "Huwa alladhi arsala rasulahu bi-l-huda wa-dini l-haqq: it is He who sent His Messenger with guidance and the religion of truth. The sentence opens with the Sender. Before we hear what came, or what is to become of it, we hear whose act this was. Then comes the aim, li-yuzhirahu 'ala d-dini kullihi, to make it manifest over all religion, and the close, though those who associate partners with Allah dislike it. In at-Tabari's paraphrase the second act is Allah's as well: He makes manifest His true religion, with which He sent His Messenger.",
            "bn": "হুয়াল্লাযী আরসালা রাসূলাহু বিল হুদা ওয়া দীনিল হাক্ক: তিনিই তাঁর রাসূলকে পাঠিয়েছেন হিদায়াত ও সত্য দ্বীন দিয়ে। বাক্য শুরু হয় প্রেরককে দিয়ে। কী এল, তার কী হবে, এসব শোনার আগেই আমরা জেনে যাই কাজটা কার। এরপর আসে উদ্দেশ্য, লিইউযহিরাহু আলাদ দীনি কুল্লিহি, যাতে একে সব দ্বীনের উপর প্রকাশ করে দেন। আর শেষ কথা, যদিও মুশরিকরা তা অপছন্দ করে। তাবারীর ব্যাখ্যায় দ্বিতীয় কাজটিও আল্লাহর: যে সত্য দ্বীন দিয়ে তিনি রাসূলকে পাঠিয়েছেন, তিনিই তা প্রকাশ করেন।"
          },
          {
            "en": "The surah has been speaking of messengers. In 61:6 'Isa (AS) gives glad tidings of a messenger to come after him, and in 61:8 there are people who want to put out Allah's light with their mouths. This verse answers with a sending. Its fourteen words give the listener no task; the question put to the believers comes in 61:10 and its answer in 61:11. The same words stand in 9:33, straight after the verse on the light, which has its own reflection at 9:32. In 48:28 they return with a different ending, Allah as sufficient witness.",
            "bn": "সূরাটি রাসূলদের কথাই বলে আসছে। ৬১:৬ আয়াতে ঈসা (আঃ) তাঁর পরে আসা এক রাসূলের সুসংবাদ দেন। ৬১:৮ আয়াতে আছে সেসব মানুষের কথা, যারা মুখের ফুঁয়ে আল্লাহর নূর নিভিয়ে দিতে চায়। এ আয়াত তার জবাব দেয় রাসূল পাঠানোর কথা বলে। এর চৌদ্দটি শব্দে শ্রোতাকে কোনো কাজ দেওয়া হয়নি। মুমিনদের কাছে প্রশ্ন আসে ৬১:১০ আয়াতে, উত্তর ৬১:১১ আয়াতে। হুবহু এই কথাগুলোই আছে ৯:৩৩ আয়াতে, নূরের আয়াতটির ঠিক পরে, যার আলোচনা আছে ৯:৩২-এর পাতায়। ৪৮:২৮ আয়াতে কথাগুলো ফিরে আসে ভিন্ন সমাপ্তি নিয়ে: সাক্ষী হিসেবে আল্লাহই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Two Words Hold",
          "bn": "দুই শব্দের ভেতরে যা আছে"
        },
        "p": [
          {
            "en": "What was sent is named in two parts, guidance and the religion of truth, and the commentaries read here fill them in differently. At-Tabari explains the guidance as the clear setting out of the truth, and the religion of truth as the religion of Allah, which is Islam. Al-Muyassar says the Qur'an and the religion of Islam. For the guidance al-Qurtubi gives truth and right direction. None of these shuts out the others: a Book, the truth it makes clear, and the way of life it asks for.",
            "bn": "যা পাঠানো হয়েছে, তার নাম এসেছে দুই ভাগে: হিদায়াত আর সত্য দ্বীন। এখানে পড়া তাফসীরগুলো ভাগ দুটিকে নানাভাবে খুলে বলে। তাবারীর কাছে হিদায়াত মানে সত্যকে পরিষ্কার করে তুলে ধরা, আর সত্য দ্বীন মানে আল্লাহর দ্বীন, অর্থাৎ ইসলাম। মুয়াসসার বলে, কুরআন ও দ্বীন ইসলাম। হিদায়াতের অর্থে কুরতুবী বলেন সত্য ও সঠিক পথ। এর কোনোটিই অন্যটিকে বাদ দেয় না: কিতাব, সেই কিতাব যে সত্য স্পষ্ট করে, আর যে জীবন সে চায়।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di draw the line between knowing and doing. For Ibn Kathir the guidance is what the Messenger ﷺ brought of true reports, sound faith and useful knowledge, and the religion of truth is righteous deeds, sound and of benefit in this world and the next. As-Sa'di puts it more briefly: useful knowledge and righteous action. Read with them, the verse describes a single gift in two halves. Whoever learns and does not act is holding one half, and so is whoever acts and never asks whether the act is right.",
            "bn": "ইবন কাসীর ও সা'দী রেখাটা টানেন জানা আর করার মাঝখানে। ইবন কাসীরের কাছে হিদায়াত হলো রাসূল ﷺ যা এনেছেন: সত্য সংবাদ, বিশুদ্ধ ঈমান ও উপকারী ইলম। আর সত্য দ্বীন হলো নেক আমল, যা সঠিক, দুনিয়া ও আখিরাতে উপকারী। সা'দী বলেন আরও অল্প কথায়: উপকারী ইলম আর নেক আমল। তাঁদের সঙ্গে পড়লে মনে হয়, আয়াতটি একটি নিয়ামতের দুই অর্ধেকের কথা বলছে। যে শেখে কিন্তু আমল করে না, তার হাতে এক অর্ধেক। যে আমল করে কিন্তু কাজটা ঠিক কি না কখনো জানতে চায় না, তার হাতেও তাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge That Leads Somewhere",
          "bn": "যে ইলম গন্তব্যে নেয়"
        },
        "p": [
          {
            "en": "As-Sa'di stays longest over these two phrases. The knowledge meant, he writes, is the knowledge that guides to Allah and to the abode of His honour. It guides to the best of deeds and of character, and it guides to what is good for people in this world and the next. Each clause gives knowledge a destination. By that measure a lesson can be tested by asking where it has taken me: nearer to Allah, gentler in manner, more useful to those around me, or only better informed.",
            "bn": "এ দুটি কথার উপর সবচেয়ে বেশি সময় দেন সা'দী। তিনি লেখেন, এখানে সেই ইলমের কথা, যা আল্লাহর দিকে আর তাঁর সম্মানের ঘরের দিকে পথ দেখায়। সবচেয়ে ভালো আমল ও আখলাকের পথ দেখায়, আর পথ দেখায় দুনিয়া ও আখিরাতের কল্যাণের দিকে। তাঁর প্রতিটি কথায় ইলমের একটা গন্তব্য আছে। এই মাপে কোনো শিক্ষাকে যাচাই করা যায় একটা প্রশ্ন দিয়ে: এটা আমাকে কোথায় নিয়ে গেল? আল্লাহর আরও কাছে, আরও নরম আচরণে, আশপাশের মানুষের আরও উপকারে, নাকি শুধু কিছু তথ্য বাড়ল?"
          },
          {
            "en": "The religion of truth, he goes on, is the religion by which the Lord of the worlds is served and worshipped. It is true and truthful, with nothing lacking in it and no flaw touching it. Then he speaks of what living by it is like. Its commands are food for hearts and spirits and rest for bodies, and leaving what it forbids is safety from evil and corruption. Whoever has met those commands only as a weight can take this as an invitation: to come to the next prayer the way a hungry person comes to a meal.",
            "bn": "এরপর তিনি বলেন, সত্য দ্বীন হলো সেই দ্বীন, যা দিয়ে রব্বুল আলামীনের আনুগত্য ও ইবাদত করা হয়। তা হক, তা সত্য, তাতে কোনো কমতি নেই, কোনো খুঁত তাকে ছোঁয় না। তারপর আসে এই দ্বীন মেনে চলার স্বাদের কথা। এর হুকুমগুলো অন্তর ও রূহের খোরাক, শরীরের আরাম। আর যা সে নিষেধ করে, তা ছেড়ে দেওয়াই অনিষ্ট ও ফাসাদ থেকে নিরাপত্তা। হুকুমগুলো যার কাছে এতদিন শুধু বোঝা মনে হয়েছে, তার জন্য এ কথায় দাওয়াত আছে: ক্ষুধার্ত মানুষ যেভাবে খাবারের কাছে আসে, পরের নামাযে সেভাবে আসা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Proof That Outlasts Its Hour",
          "bn": "সময় যে দলিলকে পুরনো করে না"
        },
        "p": [
          {
            "en": "From the message as-Sa'di draws a conclusion about the Messenger ﷺ. The guidance and the religion of truth he was sent with are the greatest evidence and proof that he spoke the truth. It is a proof, he says, that remains as long as time remains, and the more a thinking person reflects on it, the more joy and insight that person gains. The evidence he points to is therefore still within a reader's reach: what the message says, what it commands, and what it keeps people away from.",
            "bn": "বার্তা থেকে সা'দী পৌঁছান বার্তাবাহক ﷺ-এর কথায়। তিনি যে হিদায়াত ও সত্য দ্বীন নিয়ে এসেছেন, তা-ই তাঁর সত্যবাদিতার সবচেয়ে বড় দলিল ও প্রমাণ। সা'দী বলেন, সময় যতদিন থাকবে, এ প্রমাণও ততদিন থাকবে। বুদ্ধিমান মানুষ যত ভাবে, তত তার আনন্দ বাড়ে, অন্তর্দৃষ্টি বাড়ে। তাই যে দলিল তিনি দেখান, পাঠক আজও তা হাতের কাছে পান: এই বার্তা কী বলে, কী হুকুম দেয়, আর মানুষকে কী থেকে দূরে রাখে।"
          },
          {
            "en": "His word for the reader is al-'aqil, the person who uses reason, and his word for the work is tafakkur, reflection. Two gains are named for it, and joy comes before insight. The link is ours, but 38:29 describes the Book in the same spirit, as blessed and sent down so that people may ponder its verses and those of understanding may be reminded. A proof like this asks for time. It is met by reading slowly, going back to a verse that once seemed hard, and noticing what has opened since.",
            "bn": "পাঠকের জন্য তাঁর শব্দ আল-আকিল, যে বুদ্ধি খাটায়। আর কাজটার নাম তাফাক্কুর, গভীরভাবে ভাবা। এর দুটি ফলের কথা তিনি বলেন, আনন্দ আগে, অন্তর্দৃষ্টি পরে। সম্পর্কটা আমরা টানছি, তবে ৩৮:২৯ আয়াতেও কিতাবের পরিচয়ে একই সুর: তা বরকতময়, নাযিল হয়েছে যাতে মানুষ এর আয়াত নিয়ে ভাবে আর বুদ্ধিমানরা উপদেশ নেয়। এমন দলিল সময় চায়। ধীরে পড়তে হয়, একসময় যে আয়াত কঠিন লেগেছিল তার কাছে ফিরতে হয়, আর খেয়াল করতে হয় এর মধ্যে কী খুলে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Manifest, in What Sense",
          "bn": "প্রকাশ করা মানে কী"
        },
        "p": [
          {
            "en": "What does li-yuzhirahu mean? Al-Qurtubi's first answer is brief, bi-l-hujaj, by proofs. As-Sa'di explains it as raising this religion above the others by argument and evidence, and he adds that, for the religion in itself, this description holds at every time: no one disputes with it and comes out ahead. On this reading the verse is not waiting for anything. What is true stays evident whether those who hold it are many or few, and a reader meets it by weighing the proofs.",
            "bn": "লিইউযহিরাহু মানে কী? কুরতুবীর প্রথম উত্তর খুব ছোট: বিল হুজাজ, দলিল দিয়ে। সা'দী বলেন, যুক্তি ও প্রমাণ দিয়ে এই দ্বীনকে অন্য দ্বীনগুলোর উপরে তুলে ধরা। তিনি যোগ করেন, দ্বীনের নিজের বেলায় এ গুণ সব সময়ের: এর সঙ্গে তর্ক করে কেউ জিতে ফেরে না। এভাবে পড়লে আয়াতটি কিছুর অপেক্ষায় বসে নেই। যা সত্য, তা স্পষ্টই থাকে, একে ধরে রাখা মানুষ বেশি হোক বা কম। পাঠক তার দেখা পান দলিলগুলো বিচার করে।"
          },
          {
            "en": "Other meanings stand beside this one. One concerns the high standing of the religion's people. Al-Qurtubi gives it, adding that it does not mean that no other religion remains, and as-Sa'di says it only of those who uphold the religion. Another looks to the end of time: at-Tabari ties the clause to the descent of 'Isa (AS) and relays this from Abu Hurayra (RA), and al-Qurtubi gives it from Abu Hurayra and Mujahid. Al-Qurtubi sets these meanings one after another and does not choose between them.",
            "bn": "এর পাশে আরও কয়েকটি অর্থ আছে। একটি অর্থ এ দ্বীনের মানুষদের উঁচু অবস্থান নিয়ে। কুরতুবী অর্থটি দেন, সঙ্গে বলেন, এর মানে এই নয় যে আর কোনো দ্বীন থাকবে না। সা'দী কথাটি বলেন শুধু তাদের বেলায়, যারা দ্বীনকে কায়েম রাখে। আরেকটি অর্থ শেষ যামানার দিকে তাকায়: তাবারী কথাটিকে যুক্ত করেন ঈসা (আঃ)-এর অবতরণের সঙ্গে আর তা বর্ণনা করেন আবু হুরায়রা (রাঃ) থেকে, কুরতুবী তা আনেন আবু হুরায়রা ও মুজাহিদ থেকে। কুরতুবী অর্থগুলো একের পর এক রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "A further reading turns on the pronoun, the -hu in li-yuzhirahu. In at-Tabari's paraphrase it is the religion. Al-Qurtubi records, with the words it is said, that it is the Messenger ﷺ: Allah would acquaint him with the other religions, so that he knew them, what in them does not stand and what had been altered. He also notes that ad-din, singular in form, stands here for religions in the plural. At-Tabari says he has set out the dispute, and the view he holds right, in an earlier place. We leave the readings side by side.",
            "bn": "আরেকটি ব্যাখ্যা নির্ভর করে সর্বনামের উপর, লিইউযহিরাহু শব্দের শেষের 'হু'। তাবারীর ব্যাখ্যায় এটি দ্বীন। কুরতুবী 'বলা হয়' বলে আরেকটি কথা আনেন: এটি রাসূল ﷺ। অর্থাৎ আল্লাহ তাঁকে অন্য দ্বীনগুলোর খবর জানাবেন, যাতে তিনি সেগুলো চেনেন, কোন কথা টেকে না আর কী বদলে ফেলা হয়েছে তা জানেন। তিনি আরও বলেন, আদ-দীন শব্দটি একবচন হলেও এখানে সব দ্বীনকে বোঝায়। তাবারী জানান, মতভেদটি আর তাঁর কাছে যেটি সঠিক, তা তিনি আগেই এক জায়গায় বলে এসেছেন। আমরা ব্যাখ্যাগুলো পাশাপাশিই রেখে দিলাম।"
          }
        ]
      },
      {
        "h": {
          "en": "What 'A'isha Had Supposed",
          "bn": "আয়েশা (রাঃ) যা ভেবেছিলেন"
        },
        "p": [
          {
            "en": "A hadith in Sahih Muslim (2907) names this very wording, and both at-Tabari and Ibn Kathir bring it here. In gist, 'A'isha (RA) heard the Prophet ﷺ say that night and day would not end until Lat and 'Uzza, idols the Arabs had worshipped (see 53:19), were worshipped. She told him that when Allah sent this verse down she had supposed the matter was complete. He answered that there would be of it what Allah wills, and that a pleasant wind would then take everyone with even a mustard seed's weight of faith, leaving those with no good in them, who would return to their forefathers' religion.",
            "bn": "সহীহ মুসলিমের একটি হাদীসে (২৯০৭) ঠিক এই কথাগুলোরই উল্লেখ আছে। তাবারী ও ইবন কাসীর দুজনেই হাদীসটি এখানে আনেন। সংক্ষেপে কথাটা এই: আয়েশা (রাঃ) নবী ﷺ-কে বলতে শোনেন, লাত ও উযযার ইবাদত না হওয়া পর্যন্ত রাত ও দিন শেষ হবে না। নাম দুটি আরবদের পূজিত মূর্তির, তাদের কথা আছে ৫৩:১৯ আয়াতের আলোচনায়। আয়েশা (রাঃ) বলেন, আল্লাহ যখন এ আয়াত নাযিল করলেন, তখন তিনি ভেবেছিলেন বিষয়টি পূর্ণ হয়ে গেছে। নবী ﷺ জবাব দেন, এর মধ্যে আল্লাহ যতটুকু চান ততটুকু হবে। তারপর এক মনোরম বাতাস এসে তুলে নেবে তাদের প্রত্যেককে, যার অন্তরে সরিষার দানা পরিমাণও ঈমান আছে। থেকে যাবে তারা, যাদের মধ্যে কোনো কল্যাণ নেই, আর তারা ফিরে যাবে বাপ-দাদার দ্বীনে।"
          },
          {
            "en": "The published English marks the verse in this hadith as 9:33, whose words are the same as ours. The answer begins by placing the matter in what Allah wills, and it names no date. Nor do the two commentators who bring the hadith here. What it weighs is faith inside a heart, down to the measure of a mustard seed. That is a weight no one can take in another person, though each of us can ask about our own.",
            "bn": "প্রকাশিত ইংরেজি অনুবাদে হাদীসের এই আয়াতটির পাশে লেখা আছে ৯:৩৩, যার কথাগুলো হুবহু আমাদের আয়াতেরই। জবাবের শুরুতেই বিষয়টি রাখা হলো আল্লাহর ইচ্ছার হাতে, কোনো তারিখ বলা হলো না। যে দুই তাফসীরকার হাদীসটি এখানে আনেন, তাঁরাও কোনো তারিখ দেন না। এখানে ওজন করা হচ্ছে অন্তরের ঈমান, সরিষার দানা পর্যন্ত। অন্যের অন্তরে এ ওজন কেউ মাপতে পারে না। তবে নিজের অন্তর নিয়ে প্রশ্নটা আমরা প্রত্যেকেই করতে পারি।"
          },
          {
            "en": "What a reader can take from this scene is her way of reading. 'A'isha (RA) had an understanding of the verse, she spoke it aloud, and she brought it to the Messenger ﷺ, who returned it to the will of Allah. A promise of Allah is not a timetable in our hands. Whoever comes to this verse looking for a date, or for the name of a people, is asking it for something it does not say, and may miss what it does say about guidance.",
            "bn": "এ দৃশ্য থেকে পাঠক নিতে পারেন আয়েশা (রাঃ)-এর পড়ার ধরনটা। আয়াতটির একটা অর্থ তিনি বুঝেছিলেন, মুখ খুলে তা বললেন, আর নিয়ে গেলেন রাসূল ﷺ-এর কাছে। তিনি তা ফিরিয়ে দিলেন আল্লাহর ইচ্ছার দিকে। আল্লাহর ওয়াদা আমাদের হাতে ধরা কোনো সময়সূচি নয়। এ আয়াতে যে তারিখ খোঁজে, বা কোনো জাতির নাম খোঁজে, সে এমন কিছু চাইছে যা আয়াত বলেনি। হিদায়াত নিয়ে আয়াত যা বলেছে, সেটাই হয়তো তার চোখ এড়িয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Bare Belonging Benefits No One",
          "bn": "শুধু পরিচয়ে লাভ নেই"
        },
        "p": [
          {
            "en": "Having said that the religion itself always stands evident, as-Sa'di turns to those who belong to it and separates the two. When they uphold it, take light from its light and follow its guidance in what serves their religion and their life in this world, they share in its standing. When they let it go and make do with merely being attached to it, that does not benefit them. He says this can be known by looking at how the first Muslims lived and how the later ones did.",
            "bn": "দ্বীন নিজে সব সময় স্পষ্ট, এ কথা বলার পর সা'দী আসেন সেই মানুষদের কথায়, যারা নিজেদের এই দ্বীনের বলে পরিচয় দেয়। দুটিকে তিনি আলাদা করেন। তারা যখন দ্বীনকে কায়েম রাখে, তার নূরে আলো নেয়, দ্বীন ও দুনিয়ার কল্যাণে তার হিদায়াত মেনে চলে, তখন তার মর্যাদায় তাদেরও ভাগ থাকে। আর যখন একে নষ্ট করে, শুধু পরিচয়টুকু নিয়েই সন্তুষ্ট থাকে, তখন তা তাদের কোনো উপকারে আসে না। তিনি বলেন, প্রথম যুগের মুসলিম আর পরের যুগের মুসলিমদের অবস্থা দেখলেই কথাটা বোঝা যায়।"
          },
          {
            "en": "His phrase is mujarrad al-intisab, bare affiliation, and it can be recognised without looking at anyone else. A name given at birth, a line on a form, a shelf of unread books, a strong opinion about how others practise: each can sit comfortably beside a missed prayer or a debt left unpaid. The surah opened, in 61:2, by asking believers why they say what they do not do, and this is the same gap seen from another side. The repair can begin small and today, with something learned and that same thing done.",
            "bn": "তাঁর ভাষায় এটা মুজাররাদ আল-ইনতিসাব, নিছক সম্পর্কের দাবি। একে চিনতে অন্য কারও দিকে তাকাতে হয় না। জন্মের সময় পাওয়া নাম, ফরমের একটা ঘর, তাকভরা না-পড়া বই, অন্যেরা কীভাবে দ্বীন মানে তা নিয়ে কড়া মতামত: এর সবই দিব্যি থাকতে পারে ছুটে যাওয়া নামায কিংবা শোধ না করা ঋণের পাশে। সূরার শুরুতে, ৬১:২ আয়াতে, মুমিনদের জিজ্ঞেস করা হয়েছে, যা করো না তা বলো কেন? এ সেই একই ফাঁক, শুধু অন্য দিক থেকে দেখা। মেরামত শুরু হতে পারে আজই, ছোট করে: কিছু একটা শেখা, আর সেটাই করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Disliked by Some, Owed by Us",
          "bn": "কারও অপছন্দ, আমাদের দায়"
        },
        "p": [
          {
            "en": "Wa-law kariha l-mushrikun: though those who associate partners with Allah dislike it. The commentaries read here say almost nothing about this close; al-Muyassar simply repeats it in a few words. A reader may notice that 61:8 ended on the disbelievers and this verse ends on those who associate partners, so the endings match except for the last word. The dislike is mentioned and then left behind. The Messenger has already been sent, and when the surah speaks again, in 61:10, it speaks to believers about what they themselves will do.",
            "bn": "ওয়ালাউ কারিহাল মুশরিকূন: যদিও মুশরিকরা তা অপছন্দ করে। এই শেষ অংশ নিয়ে এখানে পড়া তাফসীরগুলো প্রায় কিছুই বলে না। মুয়াসসার কয়েক শব্দে কথাটাই আবার বলে। পাঠকের চোখে পড়তে পারে, ৬১:৮ শেষ হয়েছিল কাফিরদের কথায়, আর এ আয়াত শেষ হলো মুশরিকদের কথায়। শেষ শব্দটি ছাড়া দুই সমাপ্তি এক। অপছন্দের কথাটা একবার আসে, তারপর পেছনে পড়ে থাকে। রাসূল তো এসেই গেছেন। ৬১:১০ আয়াতে সূরা যখন আবার কথা বলে, তখন মুমিনদের সঙ্গে বলে, তারা নিজেরা কী করবে তা নিয়ে।"
          },
          {
            "en": "So nothing should be borrowed from this verse that it does not give. It describes what Allah did and why, and it licenses nothing against any living person or community. It gives no one the right to force, despise or lay claim over the followers of any religion, and no group may present itself as the fulfilment of these words. 2:256 says that there is no compulsion in religion. What remains is for each reader alone. Guidance was sent, and a religion that is true. Has any of it become visible in me?",
            "bn": "তাই আয়াত যা দেয়নি, তা এর নামে নেওয়া চলে না। আল্লাহ কী করেছেন আর কেন করেছেন, আয়াত সেটাই জানায়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কোনো ধর্মের অনুসারীকে জোর করার, তুচ্ছ করার বা তার উপর দাবি খাটানোর অধিকারও এ আয়াত কাউকে দেয় না। কোনো দল নিজেকে এ কথার বাস্তবায়ন বলে দেখাতেও পারে না। ২:২৫৬ বলে, দ্বীনের ব্যাপারে কোনো জবরদস্তি নেই। বাকি থাকে প্রত্যেক পাঠকের নিজের হিসাব। হিদায়াত এসেছে, এসেছে সত্য দ্বীন। আমার মধ্যে তার কিছু কি প্রকাশ পেয়েছে?"
          }
        ]
      }
    ]
  },
  "61:10": {
    "sections": [
      {
        "h": {
          "en": "Offered Before It Is Commanded",
          "bn": "হুকুমের আগে প্রস্তাব"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu, hal adullukum 'ala tijaratin tunjikum min 'adhabin alim: O you who believe, shall I guide you to a transaction that will save you from a painful punishment? The verse follows 61:9, where Allah sent His Messenger with guidance and the religion of truth, and it holds back its own answer until 61:11. Eleven Arabic words end on a question. Nothing is commanded yet. Something is offered, and the listener is left wanting to hear what it is.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ, হাল আদুল্লুকুম আলা তিজারাতিন তুনজীকুম মিন আযাবিন আলীম: হে মুমিনগণ, আমি কি তোমাদের এমন এক ব্যবসার সন্ধান দেব, যা তোমাদের যন্ত্রণাদায়ক আযাব থেকে বাঁচাবে? এর ঠিক আগে ৬১:৯ আয়াতে বলা হয়েছে, আল্লাহ তাঁর রাসূলকে হিদায়াত ও সত্য দীন দিয়ে পাঠিয়েছেন। আর এ আয়াত নিজের উত্তরটা ধরে রাখে ৬১:১১ পর্যন্ত। আরবিতে ১১টি শব্দ, শেষ হয় একটি প্রশ্নে। এখনো কোনো হুকুম আসেনি। এসেছে একটা প্রস্তাব, আর শ্রোতা অপেক্ষায় থাকে জিনিসটা কী তা শোনার।"
          },
          {
            "en": "As-Sa'di reads meaning into the form. The verse uses the particle of offer, adat al-'ard, which shows that this is something every clear-sighted person longs for and every intelligent person rises towards, as though the hearer asks: what is this trade of such worth? He calls it counsel and guidance from the Most Merciful to His believing servants. The Muyassar glosses adullukum as urshidukum, shall I direct you, and calls the trade one of great standing. Al-Qurtubi records that adullukum was also taken as sa-adullukum, I will guide you, which turns the question into a promise.",
            "bn": "সা'দী প্রশ্নের ধরন থেকেই অর্থ বের করেন। আয়াতে ব্যবহার হয়েছে প্রস্তাবের অব্যয়, আদাতুল আরদ। তাঁর মতে এটা বোঝায়, বিষয়টা এমন যা প্রত্যেক দূরদর্শী মানুষ চায়, প্রত্যেক বুদ্ধিমান মানুষ যার দিকে উঠে যেতে চায়। শ্রোতা যেন জিজ্ঞেস করে, এত দামি ব্যবসাটা কী? সা'দী একে বলেন পরম দয়ালুর পক্ষ থেকে তাঁর মুমিন বান্দাদের জন্য উপদেশ ও পথনির্দেশ। মুয়াসসার আদুল্লুকুম-এর অর্থ করে উরশিদুকুম, অর্থাৎ আমি কি তোমাদের পথ দেখাব, আর ব্যবসাটিকে বলে মহা মর্যাদার। কুরতুবী জানান, কেউ কেউ আদুল্লুকুম-কে সা-আদুল্লুকুম অর্থে নিয়েছেন: আমি তোমাদের পথ দেখাব। তখন প্রশ্নটা নিজেই হয়ে যায় একটা প্রতিশ্রুতি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Call Faith a Trade",
          "bn": "ঈমানকে কেন ব্যবসা বলা হলো"
        },
        "p": [
          {
            "en": "Al-Baghawi answers the question the image raises. Allah made this the equivalent of trade, he says, because by it they make a profit: the pleasure of Allah, the attainment of His Paradise and rescue from the Fire. Ma'arif al-Qur'an, on 61:11, draws the comparison out. A man invests wealth and labour in trade and gains a profit; when he believes in Allah and invests his life and wealth in His cause, he gains Allah's pleasure and the lasting blessings of the Hereafter.",
            "bn": "ছবিটা যে প্রশ্ন জাগায়, বাগাভী তার উত্তর দেন। আল্লাহ এ কাজকে ব্যবসার সমান ধরেছেন, কারণ এর মাধ্যমে তারা লাভ করে আল্লাহর সন্তুষ্টি, তাঁর জান্নাত আর জাহান্নাম থেকে মুক্তি। মাআরিফুল কুরআন ৬১:১১ আয়াতের আলোচনায় তুলনাটা খুলে বলে। মানুষ ব্যবসায় মাল আর শ্রম খাটায়, বিনিময়ে মুনাফা পায়। তেমনি সে যখন আল্লাহর প্রতি ঈমান আনে আর তাঁর পথে জান ও মাল খাটায়, তখন পায় আল্লাহর সন্তুষ্টি আর আখিরাতের চিরস্থায়ী নিয়ামত।"
          },
          {
            "en": "Al-Qurtubi, on this verse, names the trade simply as jihad and quotes 9:111: Indeed, Allah has purchased from the believers their lives and their properties. There Allah is the buyer; here the believers are invited to the market. On 61:11 he widens the point through the grammarian al-Farra': the trade was not known until it was explained by faith and striving, so that in meaning the trade is those two. At-Tabari and al-Baghawi likewise say that 61:11 makes the trade plain, beginning with faith.",
            "bn": "কুরতুবী এ আয়াতের আলোচনায় ব্যবসাটিকে সরাসরি জিহাদ বলেছেন এবং উদ্ধৃত করেছেন ৯:১১১: নিশ্চয়ই আল্লাহ মুমিনদের কাছ থেকে তাদের জান ও মাল কিনে নিয়েছেন। সেখানে আল্লাহ ক্রেতা। আর এখানে মুমিনদের ডাকা হচ্ছে বাজারে। ৬১:১১ আয়াতে এসে তিনি ব্যাকরণবিদ ফাররার সূত্রে কথাটা প্রশস্ত করেন। ব্যবসাটা কী, তা জানা ছিল না যতক্ষণ না ঈমান ও জিহাদ দিয়ে তা ব্যাখ্যা করা হলো। ফলে অর্থের দিক থেকে ব্যবসা মানে ওই দুটিই। তাবারী আর বাগাভীও বলেন, ৬১:১১ ব্যবসাটা স্পষ্ট করে দেয়, আর শুরু করে ঈমান দিয়ে।"
          },
          {
            "en": "Ibn Kathir calls it this great trade that does not fail, one that secures what is sought and removes what is feared. On 61:11 he says what it is better than: the trade of this world, toiling for it and devoting oneself to it alone. The Muyassar says the same in brief, better for you than worldly trade.",
            "bn": "ইবন কাসীর একে বলেন সেই মহান ব্যবসা যা কখনো মার খায় না, যা কাঙ্ক্ষিত জিনিস এনে দেয় আর আশঙ্কার জিনিস দূর করে। ৬১:১১ আয়াতে তিনি বলেন এটা কীসের চেয়ে উত্তম: দুনিয়ার ব্যবসা, তার জন্য খাটুনি আর কেবল তাতেই ডুবে থাকার চেয়ে। মুয়াসসার সংক্ষেপে একই কথা বলে: দুনিয়ার ব্যবসার চেয়ে এটা তোমাদের জন্য উত্তম।"
          }
        ]
      },
      {
        "h": {
          "en": "Rescue Comes First",
          "bn": "আগে মুক্তি, পরে পুরস্কার"
        },
        "p": [
          {
            "en": "The first return on the trade is named inside the verse itself: tunjikum, it will save you. At-Tabari glosses alim as muji', painful, and says plainly that this is the punishment of Jahannam. The Muyassar uses the same word, a punishment that hurts. The verse does not open by promising gardens. It opens with rescue, and leaves forgiveness and the gardens of perpetual residence for 61:12, as the reward of those who complete the exchange.",
            "bn": "ব্যবসার প্রথম লাভের কথা আয়াতের ভেতরেই আছে: তুনজীকুম, তা তোমাদের বাঁচাবে। তাবারী আলীম শব্দের অর্থ করেন মূজি, অর্থাৎ যন্ত্রণাদায়ক। তিনি সোজাসুজি বলেন, এ হলো জাহান্নামের আযাব। মুয়াসসারও একই শব্দ ব্যবহার করে: কষ্টদায়ক আযাব। আয়াতটি জান্নাতের ওয়াদা দিয়ে শুরু হয় না, শুরু হয় মুক্তি দিয়ে। মাগফিরাত আর চিরস্থায়ী জান্নাতের কথা রেখে দেয় ৬১:১২ আয়াতের জন্য, যারা লেনদেনটা পূর্ণ করে তাদের প্রতিদান হিসেবে।"
          },
          {
            "en": "Al-Qurtubi and al-Baghawi both record two readings of the verb. The general reading is tunjikum, with the nun unvoiced, from injā', to rescue. Ibn 'Amir read tunajjikum with a doubled jim, from tanjiya; al-Qurtubi adds al-Hasan and Abu Haywa to that reading, while al-Baghawi sets Ibn 'Amir alone against the rest. Al-Qurtubi glosses the verb as it will free you, and neither commentator draws a different meaning from the doubled form.",
            "bn": "কুরতুবী ও বাগাভী দুজনই ক্রিয়াটির দুটি কিরাআত উল্লেখ করেছেন। অধিকাংশের পাঠ তুনজীকুম, নূন সাকিনসহ, ইনজা থেকে, যার অর্থ উদ্ধার করা। ইবন আমির পড়েছেন তুনাজ্জীকুম, জীম তাশদীদসহ, তানজিয়া থেকে। কুরতুবী এই পাঠে হাসান আর আবু হাইওয়ার নামও যোগ করেন। বাগাভী শুধু ইবন আমিরকে বাকিদের বিপরীতে রাখেন। কুরতুবী শব্দটির অর্থ করেন: তোমাদের মুক্ত করবে। দুই রূপের মধ্যে কেউই অর্থের আলাদা কোনো তফাত দেখাননি।"
          },
          {
            "en": "As-Sa'di joins the two outcomes. By this trade, he writes, the believer gains rescue from the painful punishment and success in a lasting bliss, al-fawz bi-n-na'im al-muqim. He calls it the greatest trade, the most noble thing sought and the highest thing desired. The rescue is what this verse states; the bliss is what 61:12 goes on to describe.",
            "bn": "সা'দী দুটি ফলকে এক সঙ্গে বাঁধেন। তাঁর কথায়, এই ব্যবসা দিয়ে মেলে যন্ত্রণাদায়ক আযাব থেকে মুক্তি আর চিরস্থায়ী নিয়ামতের সাফল্য, আল-ফাওযু বিন-নাঈমিল মুকীম। তিনি একে বলেন সবচেয়ে বড় ব্যবসা, সবচেয়ে মহৎ চাওয়া, সবচেয়ে উঁচু আকাঙ্ক্ষা। মুক্তির কথা এ আয়াতে, আর নিয়ামতের বিবরণ আসে ৬১:১২ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada Gives Thanks",
          "bn": "কাতাদার শুকরিয়া"
        },
        "p": [
          {
            "en": "At-Tabari preserves two short remarks from Qatada on this verse. In the first, Qatada says that had Allah not made the trade clear and pointed the believers to it, men would have pined to know it; but Allah has pointed you to it and taught it to you, and he recites 61:11. In the second, through Ma'mar, Qatada recites the verses and then says only: praise be to Allah, who made it clear.",
            "bn": "এ আয়াত নিয়ে কাতাদার দুটি ছোট মন্তব্য তাবারী সংরক্ষণ করেছেন। প্রথমটিতে কাতাদা বলেন, আল্লাহ যদি ব্যবসাটা খুলে না বলতেন, মুমিনদের এর পথ না দেখাতেন, তবে মানুষ তা জানার জন্য ছটফট করত। কিন্তু আল্লাহ তোমাদের পথ দেখিয়েছেন, জানিয়ে দিয়েছেন। এরপর তিনি ৬১:১১ তিলাওয়াত করেন। দ্বিতীয়টি মা'মারের সূত্রে। কাতাদা আয়াতগুলো তিলাওয়াত করে শুধু বলেন: সমস্ত প্রশংসা আল্লাহর, যিনি তা স্পষ্ট করে দিয়েছেন।"
          },
          {
            "en": "At-Tabari also explains why 61:11 begins tu'minun, you believe, rather than an tu'minu, that you believe. When the Arabs explain a noun by a verb, he says, they sometimes put an before the verb and sometimes leave it out, and one hears both forms of the same invitation. So tu'minun stands as the explanation of tijara. Both at-Tabari and al-Qurtubi add that in the reading of 'Abdullah the word appears as the command aminu, believe.",
            "bn": "৬১:১১ আয়াত কেন আন তু'মিনূ, অর্থাৎ যে তোমরা ঈমান আনবে, না বলে সরাসরি তু'মিনূন, তোমরা ঈমান আনবে, দিয়ে শুরু হলো, তাবারী তাও ব্যাখ্যা করেন। তাঁর কথায়, আরবরা যখন কোনো বিশেষ্যের ব্যাখ্যা ক্রিয়া দিয়ে দেয়, তখন কখনো ক্রিয়ার আগে আন বসায়, কখনো বসায় না। একই দাওয়াতের দুই রূপই শোনা যায়। তাই তু'মিনূন হলো তিজারা শব্দের ব্যাখ্যা। তাবারী ও কুরতুবী দুজনই জানান, আবদুল্লাহর কিরাআতে শব্দটি আছে আদেশের রূপে: আমিনূ, ঈমান আনো।"
          },
          {
            "en": "Al-Qurtubi sets out a disagreement that turns on this. For al-Mubarrad and az-Zajjaj, tu'minun carries the sense of a command, which is why yaghfir in 61:12 is jussive: it answers the command. Al-Farra' held that yaghfir answers the question, will I guide you. Al-Qurtubi says this holds only when read for the sense, with faith and striving explaining the trade, and quotes az-Zamakhshari: it is as if one were asked, will you trade in faith and striving? Both positions stand in his text.",
            "bn": "এ নিয়েই কুরতুবী একটি মতভেদ তুলে ধরেন। মুবাররাদ ও যাজ্জাজের মতে তু'মিনূন আসলে আদেশের অর্থ বহন করে। এজন্যই ৬১:১২ আয়াতের ইয়াগফির শব্দটি জযমযুক্ত, কারণ তা আদেশের জবাব। ফাররার মত ভিন্ন: ইয়াগফির হলো প্রশ্নের জবাব, অর্থাৎ আমি কি তোমাদের পথ দেখাব, তার। কুরতুবী বলেন, এ মত টেকে কেবল অর্থের দিকে তাকালে, যখন ঈমান ও জিহাদ ব্যবসার ব্যাখ্যা। তিনি যামাখশারীর কথাও আনেন: যেন জিজ্ঞেস করা হলো, তোমরা কি ঈমান ও জিহাদ দিয়ে ব্যবসা করবে? দুটি মতই তাঁর লেখায় পাশাপাশি রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Believers Called to Believe",
          "bn": "মুমিনদেরই ঈমানের ডাক"
        },
        "p": [
          {
            "en": "If the verse addresses those who have already believed, why does its answer tell them to believe? At-Tabari raises the objection himself and refers the reader to his answer on the parallel wording, O you who believe, believe in Allah, saying he has explained it in its place and need not repeat it. The Muyassar's paraphrase of 61:11 shows one way to take it: tudawimuna 'ala imanikum, you keep steadily to your faith in Allah and His Messenger.",
            "bn": "আয়াতটি যদি আগে থেকেই ঈমানদারদের সম্বোধন করে, তবে এর উত্তরে আবার ঈমান আনার কথা কেন? প্রশ্নটা তাবারী নিজেই তোলেন। এর জবাবে পাঠককে তিনি পাঠান একই ধাঁচের আরেকটি বাক্যের আলোচনায়: হে মুমিনগণ, আল্লাহর প্রতি ঈমান আনো। বলেন, সেখানে ব্যাখ্যা দেওয়া হয়ে গেছে, তাই আবার বলার দরকার নেই। ৬১:১১ আয়াতের যে ভাষ্য মুয়াসসার দেয়, তাতে একটা পথ দেখা যায়: তুদাওয়িমূনা আলা ঈমানিকুম, আল্লাহ ও তাঁর রাসূলের প্রতি তোমাদের ঈমানে তোমরা অবিচল থাকবে।"
          },
          {
            "en": "As-Sa'di takes it further. Complete faith, he writes, is firm assent to all that Allah has commanded belief in, an assent that requires the deeds of the limbs, and among the greatest of those deeds is striving in Allah's cause. That, he says, is why the striving is named next. On his reading the second part of the trade grows out of the first rather than standing beside it as a separate purchase.",
            "bn": "সা'দী কথাটা আরও এগিয়ে নেন। তাঁর মতে পূর্ণ ঈমান হলো আল্লাহ যা কিছু বিশ্বাস করতে বলেছেন তার প্রতি দৃঢ় সত্যায়ন। এই সত্যায়ন অঙ্গপ্রত্যঙ্গের আমল দাবি করে, আর সেসব আমলের মধ্যে অন্যতম শ্রেষ্ঠ হলো আল্লাহর পথে জিহাদ। এজন্যই, তিনি বলেন, ঈমানের পরেই জিহাদের কথা এসেছে। তাঁর ব্যাখ্যায় ব্যবসার দ্বিতীয় অংশ প্রথমটির পাশে আলাদা কোনো কেনাকাটা নয়, প্রথমটি থেকেই তার জন্ম।"
          },
          {
            "en": "Who exactly is addressed? Al-Qurtubi gives two views. The first is that this is an address to all the believers. The second, introduced with qila, it was said, is that it addresses the People of the Book. He does not develop the second view or choose between them. The Muyassar paraphrases the address as those who affirmed Allah and His Messenger and acted on His law.",
            "bn": "ঠিক কাদের সম্বোধন করা হয়েছে? কুরতুবী দুটি মত দেন। প্রথম মত, এটা সব মুমিনের প্রতি সম্বোধন। দ্বিতীয় মতটি তিনি আনেন কীলা, অর্থাৎ বলা হয়েছে, শব্দ দিয়ে: এ সম্বোধন আহলে কিতাবের প্রতি। দ্বিতীয় মতটি তিনি আর বিস্তার করেননি, কোনোটিকে বেছেও নেননি। মুয়াসসার সম্বোধনটির ব্যাখ্যা করে এভাবে: যারা আল্লাহ ও তাঁর রাসূলকে সত্য বলে মেনেছে এবং তাঁর শরীয়ত অনুযায়ী আমল করেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wealth Before Self",
          "bn": "জানের আগে মাল"
        },
        "p": [
          {
            "en": "The second part of the trade is tujahiduna fi sabili-llah bi-amwalikum wa anfusikum, you strive in Allah's cause with your wealth and your selves. At-Tabari glosses it as striving in the religion of Allah and the path He has laid down for you. The Muyassar names its aim, to support His religion with what you own of wealth and life. As-Sa'di describes it as giving up life itself to face the enemies of Islam, with the purpose of helping Allah's religion and raising His word, and spending whatever wealth is within reach for that end.",
            "bn": "ব্যবসার দ্বিতীয় অংশ: তুজাহিদূনা ফী সাবীলিল্লাহি বিআমওয়ালিকুম ওয়া আনফুসিকুম, তোমরা তোমাদের মাল ও জান দিয়ে আল্লাহর পথে জিহাদ করবে। তাবারী এর অর্থ করেন আল্লাহর দীনে এবং তিনি তোমাদের জন্য যে পথ বিধিবদ্ধ করেছেন তাতে জিহাদ। মুয়াসসার এর লক্ষ্য জানিয়ে দেয়: তোমাদের মালিকানায় যে মাল আর জান আছে তা দিয়ে তাঁর দীনের সাহায্য করা। সা'দীর বর্ণনায় এর মানে ইসলামের শত্রুদের মোকাবিলায় নিজের প্রাণ পর্যন্ত সঁপে দেওয়া, যার উদ্দেশ্য আল্লাহর দীনের সাহায্য আর তাঁর কালিমাকে উঁচু করা, সঙ্গে সাধ্যমতো মাল খরচ করা।"
          },
          {
            "en": "Al-Qurtubi notices the order of the two. Wealth is mentioned first, he says, because it is with wealth that spending begins. As-Sa'di admits that this striving may be disliked by souls and hard on them, and says it is better for you all the same, because it carries worldly good as well: victory over enemies, an honour that removes humiliation, ample provision, and a heart opened and at ease.",
            "bn": "দুটির ক্রম কুরতুবীর চোখ এড়ায়নি। মালের কথা আগে এসেছে, তিনি বলেন, কারণ খরচ শুরু হয় মাল দিয়েই। সা'দী স্বীকার করেন, এ জিহাদ মনের কাছে অপছন্দের আর কঠিন হতে পারে। তবু তা তোমাদের জন্য উত্তম, কারণ এতে দুনিয়ার কল্যাণও আছে: শত্রুর ওপর বিজয়, অপমান দূর করা মর্যাদা, প্রশস্ত রিযিক, আর বুকের প্রশস্ততা ও প্রশান্তি।"
          },
          {
            "en": "Dhalikum khayrun lakum in kuntum ta'lamun: that is best for you, if you only knew. At-Tabari reads the comparison as better than neglecting it and falling short in it, and the knowledge meant as knowledge of what harms and what benefits. The Muyassar closes its gloss with a plain instruction: so carry it out. The verse leaves the choice with the listener, but not the value of the trade.",
            "bn": "যালিকুম খাইরুল লাকুম ইন কুনতুম তা'লামূন: এটাই তোমাদের জন্য উত্তম, যদি তোমরা জানতে। তাবারী তুলনাটা পড়েন এভাবে: এটা অবহেলা আর গাফিলতির চেয়ে উত্তম। আর এখানে জানা মানে কোনটা ক্ষতিকর আর কোনটা উপকারী তা জানা। মুয়াসসার নিজের ব্যাখ্যা শেষ করে সোজা নির্দেশ দিয়ে: অতএব তা পালন করো। সিদ্ধান্তটা আয়াত শ্রোতার হাতে ছেড়ে দেয়, কিন্তু ব্যবসার মূল্য নিয়ে কোনো সংশয় রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Question They Had Asked",
          "bn": "যে প্রশ্ন তাঁরা করেছিলেন"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Baghawi tie this verse to the occasion of the surah's opening. The Companions wished to know which deeds were most beloved to Allah so that they could do them, and Allah sent down the surah, this verse among it. Ibn Kathir points back to the hadith of 'Abdullah ibn Salam (RA) for this; that narration and its chains are set out in the article on 61:2 and are not repeated here. Read with it, this verse and the next answer the question they had asked.",
            "bn": "ইবন কাসীর ও বাগাভী এ আয়াতকে সূরার শুরুর প্রেক্ষাপটের সঙ্গে যুক্ত করেন। সাহাবীরা জানতে চেয়েছিলেন, কোন আমল আল্লাহর কাছে সবচেয়ে প্রিয়, যাতে তাঁরা তা করতে পারেন। তখন আল্লাহ সূরাটি নাযিল করেন, আর এ আয়াত তারই অংশ। ইবন কাসীর এর জন্য আবদুল্লাহ ইবন সালাম (রাঃ)-এর হাদীসের দিকে ইঙ্গিত করেন। সেই বর্ণনা ও তার সনদের আলোচনা আছে ৬১:২ আয়াতের প্রবন্ধে, এখানে তার পুনরাবৃত্তি নেই। সে বর্ণনার আলোয় পড়লে এ আয়াত আর পরের আয়াত মিলে তাঁদের প্রশ্নেরই উত্তর।"
          },
          {
            "en": "Al-Qurtubi records a different occasion from Muqatil, with no chain: that the verse came down about 'Uthman ibn Maz'un (RA), who had asked leave to give up marriage and ordinary comforts for unbroken worship, was turned back from it, and then said he wished to know which trade was dearest to Allah so that he could trade in it. Al-Qurtubi gives nothing beyond Muqatil's name. The Prophetic words inside that report are not confirmed in any collection fetched for this verse, so they are not quoted here.",
            "bn": "কুরতুবী মুকাতিলের বরাতে ভিন্ন এক প্রেক্ষাপট উল্লেখ করেন, কোনো সনদ ছাড়া। সে বর্ণনা অনুযায়ী আয়াতটি নাযিল হয় উসমান ইবন মাযঊন (রাঃ)-কে কেন্দ্র করে। তিনি বিয়ে আর স্বাভাবিক আরাম-আয়েশ ছেড়ে একটানা ইবাদতে ডুবে থাকার অনুমতি চেয়েছিলেন। তাঁকে তা থেকে ফিরিয়ে দেওয়া হয়। তখন তিনি বলেন, তিনি জানতে চান কোন ব্যবসা আল্লাহর কাছে সবচেয়ে প্রিয়, যাতে সেটাই করতে পারেন। মুকাতিলের নাম ছাড়া কুরতুবী আর কোনো সূত্র দেননি। ওই বর্ণনার ভেতরে নবী ﷺ-এর যে কথাগুলো আছে, এ আয়াতের জন্য সংগৃহীত কোনো হাদীসগ্রন্থে তা যাচাই হয়নি, তাই এখানে উদ্ধৃত করা হলো না।"
          },
          {
            "en": "A sound narration that is not attached to this verse follows the same order as 61:11. Al-Bukhari records from Abu Hurayra (RA) that the Messenger of Allah ﷺ was asked: Which deed is best? He said: Faith in Allah and His Messenger. It was said: Then what? He said: Jihad in the cause of Allah. It was said: Then what? He said: A Hajj that is accepted, hajjun mabrur. It stands in his Sahih, number 26 in the Darussalam numbering.",
            "bn": "একটি সহীহ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়, ৬১:১১ আয়াতের ক্রমই অনুসরণ করে। বুখারী আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ-কে জিজ্ঞেস করা হলো: কোন আমল সর্বোত্তম? তিনি বললেন: আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান। বলা হলো: তারপর কোনটি? তিনি বললেন: আল্লাহর পথে জিহাদ। বলা হলো: তারপর কোনটি? তিনি বললেন: মাবরূর হজ্জ, অর্থাৎ কবুল হওয়া হজ্জ। হাদীসটি তাঁর সহীহ গ্রন্থে আছে, দারুস সালাম নম্বর অনুযায়ী ২৬।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening the Ledger Today",
          "bn": "আজকের হিসাবের খাতা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse invites the believers it addresses to faith and to striving in Allah's cause, and the commentators explain that striving in their own words, as quoted above. The verse names no present-day enemy, and it licenses nothing against any living person or community. No reader may lift the word jihad from it and fasten it to a conflict of today or to a neighbour of another faith. What it asks of a reader now begins with faith, and with what that reader spends and for whose sake.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যাদের সম্বোধন করেছে, সেই মুমিনদের ঈমান আর আল্লাহর পথে জিহাদের দিকে ডাকে। সে জিহাদের ব্যাখ্যা তাফসীরকারেরা নিজেদের ভাষায় দিয়েছেন, যা ওপরে উদ্ধৃত হয়েছে। আজকের কোনো শত্রুর নাম এ আয়াতে নেই, আর কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতিও এটি দেয় না। এ আয়াত থেকে জিহাদ শব্দটি তুলে নিয়ে আজকের কোনো সংঘাতে, কিংবা ভিন্ন ধর্মের কোনো প্রতিবেশীর গায়ে জুড়ে দেওয়ার অধিকার কোনো পাঠকের নেই। আজকের পাঠকের কাছে এর দাবি শুরু হয় ঈমান দিয়ে, তারপর এ প্রশ্ন দিয়ে: সে কী খরচ করে, আর কার জন্য।"
          },
          {
            "en": "What every reader can carry from the verse is the image of the ledger. It speaks to people who already trade every day, giving hours, money and attention for a return they expect. It offers a better exchange and names its first return as rescue. Wealth comes first in the answer, as al-Qurtubi observed, and that is where most readers can begin, with an honest look at where their wealth goes.",
            "bn": "প্রত্যেক পাঠক এ আয়াত থেকে যা সঙ্গে নিতে পারেন, তা হিসাবের খাতার ছবিটা। আয়াতটি এমন মানুষদের সঙ্গে কথা বলে, যারা রোজই কিছু না কিছু বিনিময় করে। সময়, টাকা আর মনোযোগ দেয়, ফিরে কিছু পাওয়ার আশায়। আয়াত বরং আরও ভালো এক লেনদেনের প্রস্তাব দেয়, যার প্রথম লাভের নাম মুক্তি। উত্তরে মালের কথা আগে এসেছে, কুরতুবী যেমন লক্ষ করেছেন। অধিকাংশ পাঠক শুরু করতে পারেন সেখান থেকেই: নিজের মাল কোথায় যাচ্ছে, তার দিকে সৎভাবে একবার তাকিয়ে।"
          },
          {
            "en": "Qatada's response makes a fitting close: praise be to Allah, who made it clear. The trade has been pointed out, so no one need pine to discover it. What remains is whether the believer who hears the offer, shall I guide you, answers it by making the exchange, starting with faith and continuing with whatever wealth and effort can be given for Allah's sake.",
            "bn": "কাতাদার কথাটাই এখানে মানানসই সমাপ্তি: সমস্ত প্রশংসা আল্লাহর, যিনি তা স্পষ্ট করে দিয়েছেন। ব্যবসার পথ দেখানো হয়ে গেছে, তা খুঁজে পেতে আর কাউকে ছটফট করতে হবে না। বাকি থাকে শুধু এটুকু: আমি কি তোমাদের পথ দেখাব, এই প্রস্তাব শোনার পর মুমিন কি লেনদেনটা করে? শুরু ঈমান দিয়ে, তারপর আল্লাহর জন্য যতটুকু মাল আর শ্রম দেওয়া যায় তা দিয়ে।"
          }
        ]
      }
    ]
  },
  "61:12": {
    "sections": [
      {
        "h": {
          "en": "The Return on the Trade",
          "bn": "লেনদেনের প্রতিদান"
        },
        "p": [
          {
            "en": "Yaghfir lakum dhunubakum wa yudkhilkum jannatin tajri min tahtiha al-anhar: He will forgive you your sins and admit you to gardens beneath which rivers flow. Two verses earlier, 61:10 asked the believers whether they wished to be shown a transaction that would save them from a painful punishment, and 61:11 named it: faith in Allah and His Messenger, and striving in His cause with wealth and self. This verse states what the transaction earns. It is seventeen Arabic words, and it ends with a verdict on all of it.",
            "bn": "ইয়াগফির লাকুম যুনূবাকুম ওয়া ইউদখিলকুম জান্নাতিন তাজরী মিন তাহতিহাল আনহার: তিনি তোমাদের গুনাহ মাফ করবেন এবং তোমাদের এমন জান্নাতে দাখিল করবেন, যার নিচ দিয়ে নদী বয়ে চলে। দুই আয়াত আগে, ৬১:১০-এ, মুমিনদের জিজ্ঞেস করা হয়েছিল, তারা কি এমন এক ব্যবসার সন্ধান চায় যা তাদের মর্মান্তিক আযাব থেকে বাঁচাবে। ৬১:১১ সে ব্যবসার নাম বলে দিয়েছে: আল্লাহ ও তাঁর রসূলের প্রতি ঈমান, আর মাল ও জান দিয়ে তাঁর পথে জিহাদ। এ আয়াত জানায়, সে ব্যবসায় লাভ কী। আরবিতে মাত্র সতেরোটি শব্দ, আর শেষে পুরো বিষয়টির উপর এক রায়।"
          },
          {
            "en": "Ibn Kathir reads the verse as Allah's own voice taking up the promise: if you do what I commanded you and pointed you to, I will forgive you your slips and admit you to the gardens, the good dwellings and the high ranks. That, he says, is why the verse continues as it does. The Muyassar opens its gloss the same way, with a condition addressed to the believers: if you do what Allah commanded you. Both read every blessing that follows as hanging on the deed that came before.",
            "bn": "ইবন কাসীর আয়াতটিকে পড়েন আল্লাহর নিজের প্রতিশ্রুতি হিসেবে: আমি তোমাদের যা আদেশ করেছি আর যে পথ দেখিয়েছি, তা যদি তোমরা কর, তবে তোমাদের পদস্খলন মাফ করব, আর তোমাদের দাখিল করব জান্নাতে, পবিত্র আবাসে, উঁচু মর্যাদায়। তাঁর মতে এ কারণেই আয়াতের বাকি অংশ এভাবে এসেছে। মুয়াসসারও তার ব্যাখ্যা শুরু করে মুমিনদের প্রতি একটি শর্ত দিয়ে: আল্লাহ তোমাদের যা আদেশ করেছেন, তা যদি তোমরা কর। দুজনের পাঠেই পরের প্রতিটি নিয়ামত ঝুলে আছে আগের কাজটির উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Shown the Way, Then Walking It",
          "bn": "পথ দেখা আর পথ চলা"
        },
        "p": [
          {
            "en": "The first verb, yaghfir, is jussive, and the grammarians asked what it answers. The disagreement of al-Farra' with al-Mubarrad and az-Zajjaj over that is set out on 61:10. On this verse al-Qurtubi adds the objection behind that debate. Al-Mahdawi says that unless the question is understood as an offer of faith and striving, the sense would become: if you are shown the way, He forgives you; and forgiveness is tied to accepting and believing, not to being shown. Az-Zajjaj puts it plainly: it is not when He points them to what benefits them that He forgives them, but when they believe and strive.",
            "bn": "প্রথম ক্রিয়া ইয়াগফির জযমযুক্ত, আর ব্যাকরণবিদেরা প্রশ্ন তুলেছেন, এটা কিসের জবাব। এ নিয়ে মুবাররাদ ও যাজ্জাজের সঙ্গে ফাররার মতভেদ ৬১:১০-এর আলোচনায় এসেছে। এ আয়াতে কুরতুবী সে বিতর্কের পেছনের আপত্তিটা তুলে ধরেন। মাহদাবী বলেন, প্রশ্নটিকে ঈমান ও জিহাদের প্রস্তাব হিসেবে না বুঝলে অর্থ দাঁড়ায়: তোমাদের পথ দেখানো হলেই তিনি মাফ করবেন। অথচ মাগফিরাত বাঁধা আছে কবুল করা আর ঈমান আনার সঙ্গে, শুধু পথ দেখার সঙ্গে নয়। যাজ্জাজ সোজা কথায় বলেন: কল্যাণের পথ দেখিয়ে দিলেই তিনি তাদের মাফ করেন না, মাফ করেন যখন তারা ঈমান আনে আর জিহাদ করে।"
          },
          {
            "en": "Al-Qurtubi then records that Zayd ibn 'Ali read the verbs of 61:11 as tu'minu and tujahidu, commands with the lam of command left unspoken, and he cites a line of poetry in which that lam is dropped. He also notes that some reciters merged the ra of yaghfir into the lam that follows, saying yaghfil-lakum. He judges it better not to merge, because ra is a strong, repeated letter, and the stronger sound is not absorbed into the weaker.",
            "bn": "কুরতুবী আরও লিখেছেন, যায়দ ইবন আলী ৬১:১১-এর ক্রিয়া দুটি পড়েছেন তুমিনূ ও তুজাহিদূ রূপে, অর্থাৎ আদেশসূচক লাম উহ্য রেখে আদেশ হিসেবে। লাম বাদ পড়ার এমন ব্যবহারের সাক্ষী হিসেবে তিনি একটি কবিতার চরণও আনেন। তিনি এটাও জানান, কিছু কারী ইয়াগফিরের রা-কে পরের লামের সঙ্গে মিলিয়ে পড়তেন: ইয়াগফিল্লাকুম। তাঁর বিচারে না মেলানোই ভালো। কারণ রা শক্তিশালী, বারবার কম্পিত হওয়া হরফ, আর শক্তিশালী ধ্বনি দুর্বলতর ধ্বনির ভেতরে বিলীন হয় না।"
          },
          {
            "en": "The grammar carries a point any reader can hold. The surah opened in 61:2 by asking the believers why they say what they do not do. Here the promise is attached to the doing. Hearing the offer, admiring it, even explaining it to others, is not yet the trade. On al-Mahdawi's and az-Zajjaj's reasoning, forgiveness waits on faith and striving that are actually taken up, and the verb's form records that the reward is conditional on the deed.",
            "bn": "ব্যাকরণের এ আলোচনায় এমন একটা কথা আছে যা যেকোনো পাঠক ধরে রাখতে পারেন। সূরাটি ৬১:২-এ শুরু হয়েছিল এই প্রশ্ন দিয়ে: তোমরা যা কর না, তা বল কেন? এখানে প্রতিশ্রুতি বাঁধা হয়েছে কাজের সঙ্গে। প্রস্তাব শোনা, তার প্রশংসা করা, এমনকি অন্যকে বুঝিয়ে বলাও এখনো ব্যবসা নয়। মাহদাবী ও যাজ্জাজের যুক্তিতে মাগফিরাত অপেক্ষা করে সেই ঈমান আর জিহাদের জন্য, যা সত্যিই গ্রহণ করা হয়েছে। ক্রিয়াটির রূপই জানিয়ে দেয়, প্রতিদান কাজের শর্তে বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Sins Covered, Then Overlooked",
          "bn": "গুনাহ ঢেকে, তারপর ক্ষমা"
        },
        "p": [
          {
            "en": "Forgiveness comes first in the list, before any garden. At-Tabari explains yaghfir lakum dhunubakum as: your Lord will cover your sins over for you if you do that, and so pass over them and pardon you. The covering is the root sense of ghafr, and at-Tabari moves from it to the two acts that follow, overlooking and pardoning. The Muyassar uses the same verb of covering, yastur, in its paraphrase. Ibn Kathir calls what is forgiven al-zallat, slips, the missteps of people who are walking a road and sometimes stumble on it.",
            "bn": "নিয়ামতের তালিকায় মাগফিরাত সবার আগে, কোনো বাগানেরও আগে। তাবারী ইয়াগফির লাকুম যুনূবাকুম ব্যাখ্যা করেন এভাবে: তোমরা যদি এ কাজ কর, তোমাদের রব তোমাদের গুনাহ ঢেকে দেবেন, তারপর তা উপেক্ষা করবেন আর তোমাদের মাফ করবেন। গাফরের মূল অর্থই ঢেকে দেওয়া। তাবারী সেখান থেকে চলে যান পরের দুটি কাজে: উপেক্ষা করা আর মাফ করা। মুয়াসসারও তার ব্যাখ্যায় ঢেকে দেওয়ার ক্রিয়া ইয়াসতুর ব্যবহার করে। ইবন কাসীর যা মাফ হয় তাকে বলেন যাল্লাত, পদস্খলন। পথ চলতে গিয়ে মানুষ মাঝে মাঝে যেভাবে হোঁচট খায়, এ সেই রকম ভুল।"
          },
          {
            "en": "As-Sa'di asks which sins are meant and answers broadly. This, he writes, takes in the minor sins and the major ones, because faith in Allah and striving in His cause expiate sins, even if they are major. That is his reading of the verse's unqualified word, your sins, and it is offered here as his. None of the other commentators fetched for this verse divides the sins into kinds; they gloss the forgiveness and move on. As-Sa'di's point is that the verse itself places no limit on the word.",
            "bn": "সা'দী প্রশ্ন তোলেন, কোন গুনাহের কথা বলা হচ্ছে, আর উত্তর দেন ব্যাপকভাবে। তিনি লেখেন, এতে ছোট গুনাহ আর কবীরা গুনাহ দুটোই পড়ে। কারণ আল্লাহর প্রতি ঈমান আর তাঁর পথে জিহাদ গুনাহের কাফফারা হয়ে যায়, তা কবীরা হলেও। আয়াতের শর্তহীন শব্দ, তোমাদের গুনাহ, এ হলো তার উপর সা'দীর পাঠ, আর এখানে তা তাঁর মত হিসেবেই রাখা হলো। এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার আর কোনোটি গুনাহকে ভাগ করে না। তারা মাগফিরাতের ব্যাখ্যা দিয়ে সামনে এগিয়ে যায়। সা'দীর কথা হলো, আয়াত নিজে শব্দটির কোনো সীমা টানেনি।"
          },
          {
            "en": "The order is worth noticing. A trade is usually described by its profit, yet the first return named here is a debt cleared. As-Sa'di's gloss on the verse begins by summing up the Hereafter's side of the trade as winning Allah's reward and being saved from His punishment, and the verse follows that order: sins forgiven, then gardens entered. Whoever reads it as a ledger finds the old account settled before the new gift is entered.",
            "bn": "ক্রমটা খেয়াল করার মতো। ব্যবসার বর্ণনা সাধারণত দেওয়া হয় লাভ দিয়ে, অথচ এখানে প্রথম প্রতিদানই হলো ঋণ মিটে যাওয়া। এ আয়াতে সা'দীর ব্যাখ্যা শুরু হয় লেনদেনের আখিরাতের দিকটা গুছিয়ে বলে: আল্লাহর সওয়াব লাভ আর তাঁর আযাব থেকে মুক্তি। আয়াতও সেই ক্রমেই চলে: আগে গুনাহ মাফ, তারপর জান্নাতে প্রবেশ। যে এটাকে হিসাবের খাতা হিসেবে পড়ে, সে দেখে নতুন দান লেখার আগেই পুরনো হিসাব চুকিয়ে দেওয়া হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Rivers Run Beneath",
          "bn": "নদী বয়ে যায় কিসের নিচে"
        },
        "p": [
          {
            "en": "Jannatin tajri min tahtiha al-anhar: gardens beneath which rivers flow. The phrase is short, and the commentators name different things for the rivers to run beneath. At-Tabari makes the gardens orchards, basatin, with the rivers running beneath their trees. The Muyassar names two things, the palaces and the trees. As-Sa'di widens the list to four: beneath their dwellings, their palaces, their upper rooms and their trees. Each adds a feature that the verse itself goes on to name a few words later, when it mentions dwellings.",
            "bn": "জান্নাতিন তাজরী মিন তাহতিহাল আনহার: এমন জান্নাত, যার নিচ দিয়ে নদী বয়ে চলে। কথাটা ছোট, কিন্তু নদী ঠিক কিসের নিচ দিয়ে বয়, তা নিয়ে তাফসীরকারদের ভাষা আলাদা। তাবারী জান্নাতকে বলেন বাসাতীন, ফলের বাগান, আর নদী বয় তার গাছপালার নিচ দিয়ে। মুয়াসসার দুটি জিনিসের নাম নেয়: প্রাসাদ আর গাছ। সা'দী তালিকাটা চারটিতে নিয়ে যান: আবাস, প্রাসাদ, উপরতলার কক্ষ আর গাছপালা। প্রত্যেকেই এমন কিছু যোগ করেন, যার কথা আয়াত নিজেই কয়েক শব্দ পরে আবাসের উল্লেখে তুলে আনে।"
          },
          {
            "en": "As-Sa'di then says what the rivers are, and his words are the wording of 47:15: rivers of water unaltered, rivers of milk whose taste never changes, rivers of wine delicious to those who drink, and rivers of purified honey, and for them in it every kind of fruit. He does not name the verse, but the list is taken from it whole. The plain word al-anhar, the rivers, is filled in from another place in the Qur'an, so that the reader of this verse sees what the reader of the other sees.",
            "bn": "এরপর সা'দী বলেন নদীগুলো কেমন, আর তাঁর কথা হুবহু ৪৭:১৫-এর ভাষা: নির্মল পানির নদী, দুধের নদী যার স্বাদ বদলায় না, পানকারীদের জন্য সুস্বাদু শরাবের নদী, আর পরিশোধিত মধুর নদী, এবং সেখানে তাদের জন্য থাকবে সব রকমের ফল। তিনি আয়াতের নাম উল্লেখ করেন না, তবে তালিকাটা পুরোপুরি সেখান থেকেই নেওয়া। আল-আনহার, নদীসমূহ, এই সাদামাটা শব্দটিকে তিনি কুরআনের আরেক জায়গা দিয়ে ভরিয়ে দেন। ফলে এ আয়াতের পাঠক সে আয়াতের পাঠকের মতোই ছবিটা দেখতে পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Dwellings Gathering Every Good",
          "bn": "সব সৌন্দর্য জমা যে আবাসে"
        },
        "p": [
          {
            "en": "Wa masakina tayyibatan: and good dwellings. At-Tabari reads the phrase as part of the same entry: and He will also admit you to good dwellings. The Muyassar glosses tayyiba as tahira zakiyya, pure and wholesome. Ibn Kathir pairs the good dwellings with al-darajat al-'aliyat, the high ranks. The same words, good dwellings in gardens of 'Adn, followed by that is the great attainment, also close 9:72, where the verse adds before its verdict that good pleasure from Allah is greater still.",
            "bn": "ওয়া মাসাকিনা তাইয়িবাতান: আর উত্তম আবাস। তাবারী কথাটিকে একই প্রবেশের অংশ হিসেবে পড়েন: তিনি তোমাদের উত্তম আবাসেও দাখিল করবেন। মুয়াসসার তাইয়িবার ব্যাখ্যা দেয় তাহিরা যাকিয়্যা, পবিত্র ও পরিচ্ছন্ন। ইবন কাসীর উত্তম আবাসের পাশে রাখেন আদ-দারাজাত আল-আলিয়াত, উঁচু মর্যাদা। ঠিক এই শব্দগুচ্ছ, আদন জান্নাতে উত্তম আবাস, আর তার পরে এটাই মহা সাফল্য, ৯:৭২ আয়াতের শেষেও আছে। সেখানে রায়ের আগে আরও যোগ হয়েছে: আর আল্লাহর সন্তুষ্টি সবচেয়ে বড়।"
          },
          {
            "en": "As-Sa'di gives the word tayyiba its widest sense. The dwellings, he writes, gather every good: height and elevation, fine building and adornment. Some of the building is of gold bricks and some of silver; the tents are of pearl and coral; some homes are of emerald and of jewels in the finest colours, so clear that the outside is seen from within and the inside from without. In them is a beauty that no describer can reach and that has never occurred to the heart of anyone in creation.",
            "bn": "সা'দী তাইয়িবা শব্দটিকে নেন সবচেয়ে বিস্তৃত অর্থে। তিনি লেখেন, এ আবাসে জমা হয়েছে সব রকমের উত্তমতা: উচ্চতা, সুন্দর নির্মাণ, সাজসজ্জা। এর কিছু তৈরি সোনার ইটে, কিছু রুপার ইটে। তাঁবুগুলো মুক্তা আর প্রবালের। কোনো কোনো ঘর পান্না আর সবচেয়ে সুন্দর রঙের রত্নে গড়া। এত স্বচ্ছ যে ভেতর থেকে বাইরেটা দেখা যায়, বাইরে থেকে ভেতরটা। সেখানে এমন সৌন্দর্য আছে, যার বর্ণনা কোনো বর্ণনাকারী দিতে পারে না, আর যা সৃষ্টিজগতের কারও অন্তরে কখনো উদিত হয়নি।"
          },
          {
            "en": "As-Sa'di's upper rooms, seen like a star on the horizon, match a sound narration not attached to this verse. Al-Bukhari records from Abu Sa'id al-Khudri (RA) that the Prophet ﷺ said: The people of Paradise will see the people of the upper rooms above them as they see a brilliant star lingering on the horizon in the east or the west, because of the difference between them in rank. They said: Messenger of Allah, those are the stations of the prophets, which no one else reaches? He said: Rather, by the One in whose hand my soul is, men who believed in Allah and affirmed the messengers (our translation).",
            "bn": "দিগন্তের তারার মতো দেখা যাওয়া উপরতলার যে ছবি সা'দী আঁকেন, তা মিলে যায় এমন একটি সহীহ বর্ণনার সঙ্গে, যা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী আবূ সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: জান্নাতবাসীরা তাদের উপরের কক্ষের বাসিন্দাদের এমনভাবে দেখবে, যেমন তারা পূর্ব বা পশ্চিম দিগন্তে মিলিয়ে যেতে থাকা উজ্জ্বল তারা দেখে, তাদের মধ্যে মর্যাদার পার্থক্যের কারণে। তাঁরা বললেন: হে আল্লাহর রসূল, ওগুলো তো নবীদের মর্যাদা, অন্য কেউ সেখানে পৌঁছাতে পারবে না? তিনি বললেন: অবশ্যই পারবে। যাঁর হাতে আমার প্রাণ, তাঁর কসম, তারা সেই লোকেরা যারা আল্লাহর প্রতি ঈমান এনেছে আর রসূলদের সত্য বলে মেনেছে (আমাদের অনুবাদ)।"
          }
        ]
      },
      {
        "h": {
          "en": "Descriptions Left Unquoted",
          "bn": "উদ্ধৃতি ছাড়া রাখা বর্ণনা"
        },
        "p": [
          {
            "en": "On the words good dwellings, al-Qurtubi brings a report through Abu al-Husayn al-Ajurri from al-Hasan, who said he asked 'Imran ibn Husayn and Abu Hurayra (RA) about the verse, and that they raised their answer to the Prophet ﷺ with a description of the dwellings. Al-Qurtubi names no collection of the six books for it and gives no grading. Words attributed to the Prophet ﷺ are quoted in these articles only when a sound source confirms them, so the report is mentioned here and its content is left aside. No commentary fetched for this verse attaches a sound hadith to it.",
            "bn": "উত্তম আবাস কথাটির আলোচনায় কুরতুবী আবুল হুসাইন আজুররীর সূত্রে হাসান থেকে একটি বর্ণনা আনেন। হাসান বলেন, তিনি ইমরান ইবন হুসাইন ও আবূ হুরায়রা (রাঃ)-কে আয়াতটি সম্পর্কে জিজ্ঞেস করেছিলেন, আর তাঁরা নবী ﷺ-এর বরাতে আবাসগুলোর একটি বর্ণনা দেন। কুরতুবী এর জন্য প্রসিদ্ধ ছয়টি হাদীসগ্রন্থের কোনোটির নাম নেন না, কোনো মানও উল্লেখ করেন না। নবী ﷺ-এর নামে বলা কথা এ প্রবন্ধগুলোতে উদ্ধৃত হয় কেবল তখনই, যখন কোনো সহীহ সূত্র তা নিশ্চিত করে। তাই বর্ণনাটির শুধু উল্লেখ রইল, তার বিষয়বস্তু এখানে আনা হলো না। এ আয়াতের জন্য দেখা কোনো তাফসীর আয়াতটির সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 61:11 and this verse together, says that the dwellings come with every kind of comfort, as the Prophet ﷺ explained the phrase, but it quotes no wording and names no source, so nothing is built on the remark here. The restraint suits the verse. It calls the dwellings good and leaves the rest unsaid, and as-Sa'di, after his long description, says that no one can grasp that beauty until they see it and take delight in it.",
            "bn": "মাআরিফুল কুরআন ৬১:১১ আর এ আয়াত একসঙ্গে আলোচনা করে বলে, এ আবাসে থাকবে সব রকমের আরাম, যেমনটা নবী ﷺ এ শব্দের ব্যাখ্যায় বলেছেন। কিন্তু সেখানে কোনো ভাষ্য উদ্ধৃত নেই, কোনো সূত্রের নামও নেই। তাই এখানে সে কথার উপর কিছু দাঁড় করানো হলো না। এ সংযম আয়াতের সঙ্গেও মানানসই। আয়াত আবাসকে উত্তম বলে, বাকিটা না বলেই রেখে দেয়। সা'দীও দীর্ঘ বর্ণনার পর বলেন, সে সৌন্দর্য নিজের চোখে দেখে উপভোগ না করা পর্যন্ত কেউ তা বুঝে উঠতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Home With No Departure",
          "bn": "যে ঘর থেকে বিদায় নেই"
        },
        "p": [
          {
            "en": "Fi jannati 'adn: in gardens of 'Adn. At-Tabari explains it as orchards of residence, la za'na 'anha, with no departing from them. Al-Qurtubi gives the single word iqama, residence. The Muyassar makes it gardens of lasting residence that do not come to an end. As-Sa'di gives the reason for the name: the Garden is called 'Adn because its people stay in it, never leave it, and do not wish for any move away from it, words that echo 18:108, la yabghuna 'anha hiwala, they will seek no move away from it.",
            "bn": "ফী জান্নাতি আদন: আদনের জান্নাতে। তাবারী ব্যাখ্যা দেন, স্থায়ী বসবাসের বাগান, লা যা'না আনহা, যেখান থেকে চলে যাওয়া নেই। কুরতুবী এক শব্দে বলেন ইকামা, বসবাস। মুয়াসসার বলে, স্থায়ী বসবাসের জান্নাত, যা কখনো শেষ হয় না। সা'দী নামের কারণ জানান: জান্নাতকে আদন বলা হয়, কারণ এর বাসিন্দারা সেখানে থেকে যায়, কখনো বেরিয়ে যায় না, আর সেখান থেকে অন্য কোথাও যেতে চায়ও না। তাঁর এ কথায় ১৮:১০৮-এর প্রতিধ্বনি আছে: লা ইয়াবগূনা আনহা হিওয়ালা, তারা সেখান থেকে অন্য কোথাও যেতে চাইবে না।"
          },
          {
            "en": "As-Sa'di adds two remarks on what such a home would do to the heart. Were it not that Allah created the people of Paradise with a complete creation that does not admit of ending, he writes, they would almost die of joy. And part of Allah's wisdom, he says, is this: had He shown creation the Garden when He created it, none would have held back from it, and life in this troubled world, its comfort mixed with pain and its joy with grief, would never have pleased them.",
            "bn": "এমন ঘর মানুষের মনে কী ঘটাবে, তা নিয়ে সা'দী দুটি কথা যোগ করেন। তিনি লেখেন, আল্লাহ যদি জান্নাতবাসীদের এমন পূর্ণাঙ্গ গঠনে সৃষ্টি না করতেন যার বিনাশ নেই, তবে আনন্দে তারা প্রায় মরেই যেত। তিনি আরও বলেন, আল্লাহর হিকমতের একটা দিক এই: জান্নাত সৃষ্টির সময় তিনি যদি তা সৃষ্টিজগৎকে দেখাতেন, তবে কেউই তা থেকে পিছিয়ে থাকত না। আর এই দুনিয়ার জীবন, যার আরামে মিশে আছে কষ্ট আর আনন্দে মিশে আছে দুঃখ, তাদের কাছে কখনো ভালো লাগত না।"
          },
          {
            "en": "A sound narration that is not attached to this verse names the Garden of 'Adn. Al-Bukhari records: Narrated 'Abdullah bin Qais: Allah's Messenger (ﷺ) said, \"Two gardens, the utensils and the contents of which are of silver, and two other gardens, the utensils and contents of which are of gold. And nothing will prevent the people who will be in the Garden of Eden from seeing their Lord except the curtain of Majesty over His Face.\" Every dwelling in this world is left in the end; the verse promises one that is not.",
            "bn": "এ আয়াতের সঙ্গে যুক্ত নয় এমন একটি সহীহ বর্ণনায় আদন জান্নাতের নাম এসেছে। বুখারী বর্ণনা করেন, আবদুল্লাহ ইবন কায়স (রাঃ) থেকে, আল্লাহর রসূল ﷺ বলেছেন: দুটি জান্নাত, যার পাত্র ও ভেতরের সবকিছু রুপার, আর অন্য দুটি জান্নাত, যার পাত্র ও ভেতরের সবকিছু সোনার। আর আদন জান্নাতে লোকদের ও তাদের রবকে দেখার মাঝে তাঁর চেহারার উপর মহিমার চাদর ছাড়া আর কোনো আড়াল থাকবে না। দুনিয়ার প্রতিটি ঘরই একদিন ছেড়ে যেতে হয়। আয়াত এমন এক ঘরের প্রতিশ্রুতি দেয়, যা ছাড়তে হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Win Comes After It",
          "bn": "যার পরে আর জয় নেই"
        },
        "p": [
          {
            "en": "Dhalika al-fawz al-'azim: that is the great attainment. The commentators read the word differently. At-Tabari makes it the great deliverance from the Hereafter's punishment and its terrors, which looks back to the rescue promised in 61:10. Al-Qurtubi makes it lasting, great happiness, and adds that the root of fawz is winning what is sought. The Muyassar calls it the win after which there is no win; as-Sa'di, the win that has no equal.",
            "bn": "যালিকাল ফাওযুল আযীম: এটাই মহা সাফল্য। শব্দটি তাফসীরকারেরা ভিন্নভাবে পড়েন। তাবারীর কাছে এটা আখিরাতের আযাব আর তার ভয়াবহতা থেকে মহা মুক্তি, যা ফিরে তাকায় ৬১:১০-এ প্রতিশ্রুত উদ্ধারের দিকে। কুরতুবীর কাছে এটা স্থায়ী, বিরাট সুখ। তিনি যোগ করেন, ফাওযের মূল অর্থ যা চাওয়া হয়েছিল তা পেয়ে যাওয়া। মুয়াসসার বলে, এমন জয় যার পরে আর কোনো জয় নেই। সা'দী বলেন, এমন জয় যার কোনো তুলনা নেই।"
          },
          {
            "en": "As-Sa'di closes by calling all this the reward of the Hereafter. The worldly favour, help from Allah and a near victory, waits in 61:13, where Ibn Kathir cites 47:7 and 22:40. The striving meant is the one 61:11 names, as the commentators explain it there; this verse names no present enemy and licenses nothing against any living person or community. What it leaves the reader is a measure: a win is great when nothing after it can take it away.",
            "bn": "সা'দী শেষে এ সবকিছুকে বলেন আখিরাতের প্রতিদান। দুনিয়ার নিয়ামত, আল্লাহর সাহায্য আর আসন্ন বিজয়, আসছে ৬১:১৩-এ, যেখানে ইবন কাসীর ৪৭:৭ ও ২২:৪০ উদ্ধৃত করেন। এখানে যে জিহাদের কথা, তা ৬১:১১-এ বলা জিহাদ, তাফসীরকারেরা সেখানে যেভাবে ব্যাখ্যা করেছেন। এ আয়াত বর্তমানের কোনো শত্রুর নাম নেয় না, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। পাঠকের জন্য এটা রেখে যায় একটা মাপকাঠি: সেই জয়ই বড়, যার পরে কোনো কিছু তা কেড়ে নিতে পারে না।"
          }
        ]
      }
    ]
  },
  "61:14": {
    "sections": [
      {
        "h": {
          "en": "Where the Surah Ends",
          "bn": "যেখানে সূরাটি থামে"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu kunu ansar Allah: O you who believe, be supporters of Allah. This is the last verse of as-Saff. The surah opened by rebuking those who say what they do not do (61:2), and just before this verse it offered a transaction: believe, strive with your wealth and your lives, and receive forgiveness, gardens and a victory near at hand (61:10 to 61:13). Al-Baghawi marks the turn in a single clause: then Allah urged them to support the religion and to strive against those who oppose it.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ কূনূ আনসারাল্লাহ: হে মুমিনগণ, তোমরা আল্লাহর সাহায্যকারী হও। সূরা আস-সফের এটিই শেষ আয়াত। সূরার শুরুতে তিরস্কার ছিল তাদের প্রতি, যারা মুখে যা বলে কাজে তা করে না (৬১:২)। এ আয়াতের ঠিক আগে এসেছিল এক ব্যবসার প্রস্তাব: ঈমান আনো, জান ও মাল দিয়ে জিহাদ কর, তবেই মিলবে মাগফিরাত, জান্নাত আর আসন্ন বিজয় (৬১:১০ থেকে ৬১:১৩)। বাগাভী মোড়টা ধরিয়ে দেন এক বাক্যে: এরপর আল্লাহ তাদের উদ্বুদ্ধ করলেন দীনের সাহায্যে আর বিরোধীদের বিরুদ্ধে জিহাদে।"
          },
          {
            "en": "Al-Qurtubi reads the verse as a reinforcement of the command to strive: be the disciples of your Prophet, so that Allah gives you the upper hand over those who oppose you, as He gave it to the disciples of Isa (AS). He records two views of who is speaking. On one, a word is understood before the command: say to them, O Muhammad, be supporters of Allah. On the other, the address begins directly from Allah: be supporters, as the companions of Isa (AS) were.",
            "bn": "কুরতুবীর চোখে আয়াতটি জিহাদের নির্দেশকে আরও জোরালো করে। অর্থ দাঁড়ায়: তোমরা নিজেদের নবীর হাওয়ারী হয়ে যাও, যাতে আল্লাহ বিরোধীদের উপর তোমাদের বিজয়ী করেন, যেমন বিজয়ী করেছিলেন ঈসা (আঃ)-এর হাওয়ারীদের। কে বলছেন, এ নিয়ে তিনি দুটি মত উল্লেখ করেন। এক মতে নির্দেশের আগে একটি কথা উহ্য আছে: হে মুহাম্মাদ, তাদের বলুন, আল্লাহর সাহায্যকারী হও। অন্য মতে সম্বোধনটা সরাসরি আল্লাহর পক্ষ থেকে: সাহায্যকারী হও, যেমন হয়েছিলেন ঈসা (আঃ)-এর সঙ্গীরা।"
          },
          {
            "en": "The phrase itself has two readings. At-Tabari reports that most readers of Medina and Basra read ansaran, with tanwin, so the sense is helpers for Allah, while most readers of Kufa read ansara Allah, joining the noun to the Name; he judges both well known and sound in meaning. Al-Qurtubi notes that Abu 'Ubayda preferred the joined form to match the disciples' own reply, nahnu ansaru Allah, and glosses it: be supporters of Allah's religion.",
            "bn": "শব্দবন্ধটির দুটি কিরাআত আছে। তাবারী জানান, মদীনা ও বসরার অধিকাংশ কারী তানবীনসহ পড়েছেন আনসারান, তাতে অর্থ হয় আল্লাহর জন্য সাহায্যকারী। কূফার অধিকাংশ কারী পড়েছেন আনসারাল্লাহ, বিশেষ্যটিকে সরাসরি আল্লাহর নামের সঙ্গে যুক্ত করে। তাঁর রায়: দুটিই সুপরিচিত, দুটিরই অর্থ সঠিক। কুরতুবী জানান, আবু উবাইদা যুক্ত রূপটি পছন্দ করেছেন, কারণ হাওয়ারীদের নিজেদের জবাবও ছিল নাহনু আনসারুল্লাহ। এর অর্থ তিনি করেন: আল্লাহর দীনের সাহায্যকারী হও।"
          }
        ]
      },
      {
        "h": {
          "en": "Supporters of His Religion",
          "bn": "তাঁর দীনের পাশে দাঁড়ানো"
        },
        "p": [
          {
            "en": "What does it mean to support Allah? The commentators answer by naming what is supported. The Muyassar glosses ansar Allah as supporters of Allah's religion. Ibn Kathir widens the scope: Allah commands the believers to be His supporters in all their states, in their words and deeds, with their selves and their wealth, and to respond to Allah and His Messenger as the disciples responded to Isa (AS). As-Sa'di also says by words and deeds, and spells it out: upholding Allah's religion, being keen to establish it among others, and striving with body and wealth against whoever resists it.",
            "bn": "আল্লাহর সাহায্য করার মানে কী? তাফসীরকারেরা জবাব দেন, কীসের সাহায্য, সেটা বলে দিয়ে। মুয়াসসার আনসারাল্লাহর অর্থ করে আল্লাহর দীনের সাহায্যকারী। ইবন কাসীর পরিধিটা আরও বড় করেন। তাঁর কথায়, আল্লাহ মুমিনদের নির্দেশ দিচ্ছেন সব অবস্থায় তাঁর সাহায্যকারী হতে, কথায় ও কাজে, জান ও মাল দিয়ে। আর আল্লাহ ও তাঁর রাসূলের ডাকে সাড়া দিতে, যেভাবে হাওয়ারীরা সাড়া দিয়েছিলেন ঈসা (আঃ)-এর ডাকে। সা'দীও বলেন কথায় ও কাজে, তারপর খুলে বলেন এর ভেতরে কী আছে: আল্লাহর দীন কায়েম রাখা, অন্যদের মাঝেও তা প্রতিষ্ঠার আগ্রহ রাখা, আর যে এর বিরোধিতা করে তার বিরুদ্ধে শরীর ও সম্পদ দিয়ে জিহাদ করা।"
          },
          {
            "en": "As-Sa'di's list then reaches past the battlefield. Supporting Allah's religion includes answering whoever supports falsehood with what he claims is knowledge: refuting his argument, establishing the proof against him and warning people of him. It includes learning the Book of Allah and the Sunnah of His Messenger and urging others to it, and enjoining what is right and forbidding what is wrong. Read this way, the command reaches the one who studies and the one who teaches, not only the one who stands in a line of battle.",
            "bn": "সা'দীর তালিকা এরপর যুদ্ধের ময়দান ছাড়িয়ে যায়। কেউ জ্ঞানের দাবি তুলে বাতিলের পক্ষ নিলে তার জবাব দেওয়াও আল্লাহর দীনের সাহায্য। তার যুক্তি খণ্ডন করা, তার বিরুদ্ধে দলিল দাঁড় করানো, মানুষকে তার ব্যাপারে সতর্ক করা, সবই এর অংশ। আল্লাহর কিতাব আর রাসূলের সুন্নাহ শেখা, অন্যকে শিখতে উৎসাহ দেওয়া, সৎকাজের আদেশ আর অসৎকাজে নিষেধ, এগুলোও তাঁর তালিকায় আছে। এভাবে পড়লে নির্দেশটা শুধু রণাঙ্গনের মানুষের জন্য নয়। যে শেখে আর যে শেখায়, তার কাছেও একই ডাক পৌঁছে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "With Allah or Towards Him",
          "bn": "আল্লাহর সঙ্গে, নাকি তাঁর দিকে"
        },
        "p": [
          {
            "en": "Then comes the comparison: kama qala Isa ibn Maryam lil-hawariyyin man ansari ila Allah, as Isa son of Maryam said to the disciples, who are my supporters ila Allah? The small word ila carries two readings. Al-Baghawi and al-Qurtubi take it as with: who will support me together with Allah. Al-Qurtubi backs this from Arabic usage, citing the saying al-dhawdu ila al-dhawdi ibil, a few camels with a few make a herd, where ila means with. He then gives a second view: who will support me in what brings one near to Allah.",
            "bn": "এরপর আসে তুলনা: কামা কালা ঈসাবনু মারইয়ামা লিলহাওয়ারিয়্যীনা মান আনসারী ইলাল্লাহ, যেমন মারইয়ামের পুত্র ঈসা হাওয়ারীদের বলেছিলেন, ইলাল্লাহ কে আমার সাহায্যকারী? ছোট্ট শব্দ ইলা এখানে দুই অর্থে বোঝা হয়েছে। বাগাভী আর কুরতুবী এর অর্থ নেন সঙ্গে: আল্লাহর সঙ্গে মিলে কে আমাকে সাহায্য করবে? কুরতুবী আরবদের ব্যবহার থেকে এর পক্ষে প্রমাণ দেন। প্রবাদ আছে, আয-যাওদু ইলায যাওদি ইবিল, কয়েকটি উটের সঙ্গে আরও কয়েকটি মিললে পাল হয়। সেখানেও ইলা মানে সঙ্গে। এরপর তিনি দ্বিতীয় একটি মত দেন: যা আল্লাহর নৈকট্যে পৌঁছে দেয়, সেই কাজে কে আমার সাহায্যকারী?"
          },
          {
            "en": "Others follow the direction in the word. The Muyassar has: who among you will take up supporting and helping me in what brings near to Allah. Ibn Kathir: who will aid me in calling to Allah. At-Tabari's paraphrase turns on Allah's own help: who among you are my supporters towards Allah's support of me. Mujahid, in at-Tabari, gives the plainest gloss: who will follow me to Allah. Al-Qurtubi refers back to Al Imran, where the same question and the same answer appear at 3:52, there after Isa (AS) sensed disbelief among his people.",
            "bn": "অন্যরা শব্দটির দিকনির্দেশক অর্থ ধরে রাখেন। মুয়াসসারের ভাষায়: তোমাদের মধ্যে কে আমার সাহায্য ও সহযোগিতার ভার নেবে সেই কাজে, যা আল্লাহর নৈকট্যে নিয়ে যায়? ইবন কাসীরের ভাষায়: আল্লাহর দিকে দাওয়াতের কাজে কে আমাকে সাহায্য করবে? তাবারীর ব্যাখ্যা ঘোরে আল্লাহর নিজের সাহায্যকে ঘিরে: আমার প্রতি আল্লাহর সাহায্যের পথে তোমাদের কে আমার সাহায্যকারী হবে? তাবারীর বর্ণনায় মুজাহিদের ব্যাখ্যা সবচেয়ে সরল: আল্লাহর দিকে কে আমার অনুসরণ করবে? কুরতুবী পাঠককে ফিরিয়ে দেন সূরা আলে ইমরানে। সেখানে ৩:৫২ আয়াতে একই প্রশ্ন, একই জবাব। সেখানে প্রসঙ্গ ছিল, ঈসা (আঃ) তাঁর লোকদের মধ্যে কুফর টের পেয়েছিলেন।"
          },
          {
            "en": "The disciples answered without hesitation: nahnu ansaru Allah, we are Allah's supporters. As-Sa'di pictures the moment: the disciples hastened forward. At-Tabari glosses their reply: supporters of Allah upon the truth He sent His prophets with. Ibn Kathir: we are your supporters in what you were sent with, and we will stand by you in it. For this reason, he adds, Isa (AS) sent them out as callers to people in the lands of Sham, among the Israelites and the Greeks.",
            "bn": "হাওয়ারীরা দ্বিধা ছাড়াই জবাব দিলেন: নাহনু আনসারুল্লাহ, আমরাই আল্লাহর সাহায্যকারী। সা'দী মুহূর্তটার ছবি আঁকেন এভাবে: হাওয়ারীরা আগ বাড়িয়ে ছুটে এলেন। তাবারী তাঁদের জবাবের ব্যাখ্যা দেন: আল্লাহ তাঁর নবীদের যে সত্য দিয়ে পাঠিয়েছেন, সেই সত্যের উপর আমরা আল্লাহর সাহায্যকারী। ইবন কাসীরের ভাষায় জবাবটা ছিল: আপনাকে যা দিয়ে পাঠানো হয়েছে, তাতে আমরা আপনার সাহায্যকারী, আপনার পাশে আছি। তিনি যোগ করেন, এ কারণেই ঈসা (আঃ) তাঁদের দাঈ বানিয়ে পাঠিয়েছিলেন শামের ভূখণ্ডে, বনী ইসরাঈল ও গ্রিকদের মাঝে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why They Were Called Hawariyyun",
          "bn": "হাওয়ারী নামের পেছনে"
        },
        "p": [
          {
            "en": "Who were the hawariyyun? Ma'arif al-Qur'an, citing Ruh al-Ma'ani from al-Azhari, defines a hawari as a sincere friend free of any kind of adulteration, and says this is why those who believed in Isa (AS) bore the name; they were twelve in number. Al-Qurtubi calls the hawariyyun the elect of the messengers and Isa's chosen ones, twelve men, and reports from Ibn 'Abbas that they were the first of the Children of Israel to believe in him.",
            "bn": "হাওয়ারী কারা ছিলেন? মাআরিফুল কুরআন রূহুল মাআনীর বরাতে আযহারীর ব্যাখ্যা আনে: হাওয়ারী মানে এমন খাঁটি বন্ধু, যার মধ্যে কোনো ভেজাল নেই। এ কারণেই ঈসা (আঃ)-এর প্রতি ঈমান আনা লোকদের এই নাম, আর তাঁরা ছিলেন ১২ জন। কুরতুবী হাওয়ারীদের বলেন রাসূলদের বিশেষ ঘনিষ্ঠজন, ঈসা (আঃ)-এর বাছাই করা বারোজন মানুষ। ইবন আব্বাস (রাঃ)-এর বরাতে তিনি জানান, বনী ইসরাঈলের মধ্যে তাঁরাই সবার আগে তাঁর প্রতি ঈমান এনেছিলেন।"
          },
          {
            "en": "Other reports explain the name by a trade. At-Tabari has Ibn 'Abbas say they were named for the whiteness of their clothes and were fishermen, and ad-Dahhak say the word means washers in Nabataean. Al-Qurtubi relates from Muqatil that Allah told Isa (AS) to go to the river where the fullers worked and ask them for support; they answered, we will support you, then believed him and helped him.",
            "bn": "কিছু বর্ণনা নামটির ব্যাখ্যা দেয় পেশা দিয়ে। তাবারীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, সাদা পোশাকের কারণে তাঁদের এই নাম, আর তাঁরা ছিলেন মাছ শিকারি। দাহহাক বলেন, নাবাতী ভাষায় হাওয়ারী মানে ধোপা। কুরতুবী মুকাতিলের বরাতে আনেন: আল্লাহ ঈসা (আঃ)-কে বললেন, নদীর যে ঘাটে কাপড় ধোয়ার লোকেরা কাজ করে, সেখানে গিয়ে তাদের কাছে সাহায্য চাও। তিনি গেলেন, প্রশ্ন করলেন। তারা বলল, আমরা আপনাকে সাহায্য করব। তারপর তাঁকে সত্য বলে মানল, সাহায্যও করল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name Earned at al-'Aqaba",
          "bn": "আকাবায় পাওয়া এক নাম"
        },
        "p": [
          {
            "en": "Ibn Kathir sets a parallel beside the disciples. In the days of Hajj, he writes, the Messenger of Allah ﷺ used to ask who would shelter him until he conveyed his Lord's message, for Quraysh had prevented him. Ibn Kathir names no collection for that wording. A report of the same scene is in at-Tirmidhi (2925), from Jabir: the Prophet ﷺ would present himself at the standing place and say, \"Is there no man who will carry me to his people? For Quraysh have prevented me from conveying the speech of my Lord.\" At-Tirmidhi grades it gharib sahih.",
            "bn": "হাওয়ারীদের পাশে ইবন কাসীর একটি সমান্তরাল ছবি রাখেন। তিনি লেখেন, হজের দিনগুলোতে আল্লাহর রাসূল ﷺ জিজ্ঞেস করতেন, কে তাঁকে আশ্রয় দেবে যাতে তিনি রবের বার্তা পৌঁছাতে পারেন, কারণ কুরাইশ তাঁকে বাধা দিয়েছে। এই শব্দগুলোর জন্য ইবন কাসীর কোনো হাদিসগ্রন্থের নাম বলেননি। একই দৃশ্যের একটি বর্ণনা আছে তিরমিযীতে (২৯২৫), জাবির (রাঃ) থেকে। নবী ﷺ মাওকিফে নিজেকে মানুষের সামনে পেশ করতেন আর বলতেন: \"এমন কেউ কি নেই, যে আমাকে তার কওমের কাছে নিয়ে যাবে? কারণ কুরাইশ আমাকে আমার রবের কালাম পৌঁছাতে বাধা দিয়েছে।\" তিরমিযী একে গরীব সহীহ বলেছেন।"
          },
          {
            "en": "Then, Ibn Kathir continues, Allah brought him the Aws and the Khazraj of Medina. They pledged to him, stood by him, and accepted the condition that they would protect him from everyone, the black and the red, if he emigrated to them; when he came with his Companions, they kept what they had promised Allah. That is why Allah and His Messenger named them al-Ansar, the Supporters, and the name became theirs. At-Tabari carries Qatada's comment on the verse: Allah had supporters from this community who strove for His Book and His right.",
            "bn": "ইবন কাসীর বলে চলেন, এরপর আল্লাহ তাঁর জন্য মদীনার আওস ও খাযরাজকে এনে দিলেন। তারা তাঁর হাতে বাইআত করল, তাঁর পাশে দাঁড়াল। শর্ত মেনে নিল, তিনি হিজরত করে এলে কালো-লাল নির্বিশেষে সবার হাত থেকে তাঁকে রক্ষা করবে। সঙ্গীদের নিয়ে তিনি যখন এলেন, আল্লাহর সঙ্গে করা অঙ্গীকার তারা পূরণ করল। এ কারণেই আল্লাহ ও তাঁর রাসূল তাদের নাম দিলেন আনসার, সাহায্যকারী দল। নামটা তাদের পরিচয় হয়ে গেল। তাবারী এ আয়াতে কাতাদার মন্তব্য আনেন: এই উম্মতের মধ্যেও আল্লাহর সাহায্যকারী ছিল, যারা তাঁর কিতাব ও তাঁর হকের জন্য জিহাদ করেছে।"
          },
          {
            "en": "Qatada's reports in at-Tabari add numbers and names. In one he says seventy men came and pledged at al-'Aqaba, supported him and sheltered him until Allah made His religion prevail; in another line the count is seventy-two. Al-Qurtubi gives Ma'mar's version, seventy men who pledged on the night of al-'Aqaba. Yet a separate report from Qatada in at-Tabari says the disciples of this community were all from Quraysh and names twelve, among them Abu Bakr, 'Umar and 'Ali. The two reports point the word at different men, and neither commentator settles it.",
            "bn": "তাবারীতে কাতাদার বর্ণনাগুলো সংখ্যা আর নামও যোগ করে। একটিতে তিনি বলেন, সত্তরজন লোক এসে আকাবায় বাইআত করেছিল। তারা তাঁকে সাহায্য করেছিল, আশ্রয় দিয়েছিল, যতক্ষণ না আল্লাহ তাঁর দীনকে বিজয়ী করলেন। আরেক জায়গায় সংখ্যাটা বাহাত্তর। কুরতুবী আনেন মা'মারের ভাষ্য: সত্তরজন, যারা আকাবার রাতে বাইআত করেছিল। অথচ তাবারীতেই কাতাদার আরেক বর্ণনা বলে, এই উম্মতের হাওয়ারীরা সবাই ছিলেন কুরাইশের, আর সেখানে ১২ জনের নাম আছে, যাঁদের মধ্যে আবু বকর, উমর ও আলী (রাঃ)। দুই বর্ণনায় শব্দটি দুই ভিন্ন দলের দিকে ইঙ্গিত করে, আর দুই তাফসীরকারের কেউই এর মীমাংসা করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Divided Over Him",
          "bn": "তাঁকে ঘিরে দুই ভাগ"
        },
        "p": [
          {
            "en": "Fa-amanat ta'ifatun min bani Isra'il wa kafarat ta'ifa: a faction of the Children of Israel believed and a faction disbelieved. At-Tabari keeps to the plain sense: a faction believed in Isa (AS) and a faction of them disbelieved in him. As-Sa'di ties the belief to the call of Isa (AS) and the disciples; the others would not yield to it. Al-Qurtubi places both factions in the time of Isa (AS) and says they divided after he was raised to heaven.",
            "bn": "ফাআমানাত তাইফাতুম মিম বানী ইসরাঈলা ওয়া কাফারাত তাইফাহ: বনী ইসরাঈলের একদল ঈমান আনল, আরেক দল কুফরি করল। তাবারী সরল অর্থেই থাকেন: একদল ঈসা (আঃ)-এর প্রতি ঈমান আনল, আরেক দল তাঁকে অস্বীকার করল। সা'দী ঈমানকে জুড়ে দেন ঈসা (আঃ) ও হাওয়ারীদের দাওয়াতের সঙ্গে। অন্যরা সেই দাওয়াতের কাছে মাথা নোয়ায়নি। কুরতুবী দুই দলকেই রাখেন ঈসা (আঃ)-এর যুগে, আর বলেন, তাঁকে আসমানে তুলে নেওয়ার পর তারা বিভক্ত হয়ে পড়ে।"
          },
          {
            "en": "Ibn Kathir describes the division further. One faction was guided by what Isa (AS) brought; another went astray, denied his prophethood and cast grave slanders at him and his mother; and a faction among his followers went to excess about him, raising him above the prophethood Allah gave him, and split into sects. A report from Ibn 'Abbas, carried by at-Tabari, al-Baghawi and Ibn Kathir, says that after he was raised his people split into three: one said he was God, one said he was the son of God, and one said he was Allah's servant and messenger, and these were the believers.",
            "bn": "ইবন কাসীর বিভক্তিটা আরও খুলে বলেন। একদল ঈসা (আঃ)-এর আনা হিদায়াত গ্রহণ করল। আরেক দল পথ হারাল। তারা তাঁর নবুওয়াত অস্বীকার করল, তাঁর ও তাঁর মায়ের নামে জঘন্য অপবাদ রটাল। আর তাঁর অনুসারীদের মধ্যে একদল তাঁকে নিয়ে বাড়াবাড়ি করল। আল্লাহ তাঁকে যে নবুওয়াত দিয়েছিলেন, তারা তাঁকে তুলে দিল তারও উপরে, তারপর নানা উপদলে ভাগ হয়ে গেল। তাবারী, বাগাভী ও ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আনেন। তাঁকে তুলে নেওয়ার পর তাঁর লোকেরা তিনটি দলে ভাগ হয়। একটি দল বলল, তিনি ছিলেন স্বয়ং আল্লাহ। আরেক দল বলল, আল্লাহর পুত্র। তৃতীয় দল বলল, তিনি আল্লাহর বান্দা ও রাসূল। এরাই ছিল মুমিন।"
          }
        ]
      },
      {
        "h": {
          "en": "When and How They Prevailed",
          "bn": "বিজয় কখন, কীভাবে"
        },
        "p": [
          {
            "en": "Fa-ayyadna alladhina amanu 'ala 'aduwwihim fa-asbahu zahirin: so We supported those who believed against their enemy, and they became dominant. Mujahid, in at-Tabari, glosses ayyadna as qawwayna, We strengthened; as-Sa'di as We strengthened them and helped them. For zahirin al-Baghawi gives exalted and prevailing, and al-Qurtubi derives it from zahartu 'ala al-ha'it, I climbed up onto the wall: they rose above. The harder question is when they prevailed, and by what.",
            "bn": "ফাআইয়াদনাল্লাযীনা আমানূ আলা আদুওয়্যিহিম ফাআসবাহূ যাহিরীন: তখন যারা ঈমান এনেছিল, তাদের আমি শত্রুর বিরুদ্ধে শক্তি দিলাম, ফলে তারা বিজয়ী হলো। তাবারীর বর্ণনায় মুজাহিদ আইয়াদনার অর্থ করেন কাওয়াইনা, আমি শক্তিশালী করলাম। সা'দীর ভাষায়: আমি তাদের শক্তি দিলাম, সাহায্য করলাম। যাহিরীনের অর্থ বাগাভী দেন উচ্চে আসীন ও প্রবল। কুরতুবী শব্দটির মূল খোঁজেন আরবদের কথায়: যাহারতু আলাল হাইত, আমি দেয়ালের উপরে উঠলাম। অর্থাৎ তারা উপরে উঠে গেল। কঠিন প্রশ্নটা হলো, তারা বিজয়ী হলো কখন, আর কীসের জোরে।"
          },
          {
            "en": "In the Ibn 'Abbas report, the two disbelieving factions overcame the believing faction, and Islam remained obscured until Allah sent Muhammad ﷺ; then the believing faction prevailed. At-Tabari's own reading follows it: Allah strengthened the believers among the Children of Israel through Muhammad's ﷺ confirming that Isa (AS) is the servant of Allah and His Messenger. Ibrahim, in at-Tabari, says their proof became manifest. The Muyassar and Ibn Kathir also place the victory at the sending of Muhammad ﷺ. Ma'arif al-Qur'an, from Mazhari, reads those who believed as the followers of Isa (AS), triumphing through the Final Messenger ﷺ.",
            "bn": "ইবন আব্বাস (রাঃ)-এর বর্ণনায় কুফরি করা দুই দল মুমিন দলটিকে পরাস্ত করে। আল্লাহ মুহাম্মাদ ﷺ-কে পাঠানো পর্যন্ত ইসলাম চাপা পড়ে থাকে। তারপর মুমিন দলটি বিজয়ী হয়। তাবারীর নিজের ব্যাখ্যাও এ পথে চলে। মুহাম্মাদ ﷺ সাক্ষ্য দিলেন যে ঈসা (আঃ) আল্লাহর বান্দা ও রাসূল, আর এর মাধ্যমেই আল্লাহ বনী ইসরাঈলের মুমিনদের শক্তি দিলেন। তাবারীর বর্ণনায় ইবরাহীম বলেন, তাদের দলিল তখন স্পষ্ট হয়ে উঠল। মুয়াসসার ও ইবন কাসীরও বিজয়টাকে রাখেন মুহাম্মাদ ﷺ-এর আগমনের সময়ে। মাআরিফুল কুরআন মাযহারীর বরাতে বলে, এখানে মুমিন বলতে ঈসা (আঃ)-এর অনুসারীরা, যারা শেষ নবী ﷺ-এর মাধ্যমে বিজয় পেল।"
          },
          {
            "en": "Others keep the victory in the time of Isa (AS). Mujahid, in al-Qurtubi, says they were supported in their own day against those who disbelieved in him. Al-Qurtubi also records a view that the support is for the Muslims now, over the two errant factions, because Isa (AS) did not fight anyone and his companions' religion after him had no fighting. Zayd ibn 'Ali and Qatada say they prevailed by argument and proof. Ma'arif notes, from Ruh al-Ma'ani, that his religion is commonly held to have had no jihad, and allows only that believers may have defended themselves.",
            "bn": "অন্যরা বিজয়টাকে রাখেন ঈসা (আঃ)-এর যুগেই। কুরতুবীর বর্ণনায় মুজাহিদ বলেন, যারা ঈসা (আঃ)-কে অস্বীকার করেছিল, তাদের বিরুদ্ধে মুমিনদের সাহায্য করা হয়েছিল তাদের নিজেদের সময়েই। কুরতুবী আরেকটি মতও আনেন: সাহায্যটা এখনকার মুসলিমদের জন্য, পথভ্রষ্ট দুই দলের বিরুদ্ধে। কারণ ঈসা (আঃ) কারও সঙ্গে যুদ্ধ করেননি, তাঁর পরে তাঁর সঙ্গীদের দীনেও যুদ্ধ ছিল না। যায়দ ইবন আলী ও কাতাদা বলেন, তারা বিজয়ী হয়েছিল যুক্তি ও প্রমাণের জোরে। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে জানায়, প্রচলিত মত হলো তাঁর দীনে জিহাদের বিধান ছিল না। বড়জোর এটুকু সম্ভব যে মুমিনরা আত্মরক্ষা করতে বাধ্য হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "No Licence Against Anyone",
          "bn": "কারও বিরুদ্ধে ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes two factions in the time of Isa (AS), and what Allah did for the faction that believed. It licenses nothing against any living person or community, whether Christians, Jews or anyone else. Several of the commentators read the victory as the victory of a proof: a testimony to who Isa (AS) truly was, a servant of Allah and His messenger, honoured here as a prophet whose call was answered. And the command it gives the believer is to support, to call and to learn, not to carry an old quarrel into the present.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঈসা (আঃ)-এর যুগের দুই দলের কথা বলে, আর বলে ঈমান আনা দলটির জন্য আল্লাহ কী করেছিলেন। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না, খ্রিস্টান হোক, ইহুদি হোক বা অন্য কেউ। কয়েকজন তাফসীরকার এই বিজয়কে পড়েছেন দলিলের বিজয় হিসেবে। ঈসা (আঃ) আসলে কে ছিলেন, তার সাক্ষ্য: আল্লাহর বান্দা ও রাসূল, এমন এক নবী, যাঁর ডাকে সাড়া মিলেছিল। মুমিনকে আয়াতটি নির্দেশ দেয় সাহায্য করতে, দাওয়াত দিতে আর শিখতে। পুরোনো কোনো বিবাদ বর্তমানে টেনে আনতে নয়।"
          },
          {
            "en": "The surah that began with saying what you do not do ends here, with a question that waits for a deed. Ibn Kathir closes his commentary by saying the community of Muhammad ﷺ will remain upon the truth, prevailing, until Allah's command comes, and he refers to sound hadiths without quoting them here. As-Sa'di closes with an address: so you, community of Muhammad, be supporters of Allah and callers to His religion, and He will help you as He helped those before you, and give you the upper hand over your enemy.",
            "bn": "যে সূরা শুরু হয়েছিল না-করা কথা মুখে বলার তিরস্কার দিয়ে, তা শেষ হলো এমন এক প্রশ্নে, যার জবাব চায় কাজ। ইবন কাসীর তাঁর তাফসীর শেষ করেন এই বলে যে মুহাম্মাদ ﷺ-এর উম্মত আল্লাহর আদেশ আসা পর্যন্ত সত্যের উপর বিজয়ী থাকবে। এ প্রসঙ্গে তিনি সহীহ হাদিসের কথা বলেন, তবে কোনো হাদিস উদ্ধৃত করেন না। সা'দী শেষ করেন সম্বোধন দিয়ে: হে মুহাম্মাদের উম্মত, তোমরা আল্লাহর সাহায্যকারী হও, তাঁর দীনের দাঈ হও। তিনি তোমাদের সাহায্য করবেন, যেমন সাহায্য করেছিলেন তোমাদের পূর্ববর্তীদের, আর শত্রুর উপর তোমাদের বিজয়ী করবেন।"
          }
        ]
      }
    ]
  }
});
