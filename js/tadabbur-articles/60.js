/**
 * Tadabbur long-form articles — surah 60.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "60:1": {
    "sections": [
      {
        "h": {
          "en": "A Letter Bound for Makkah",
          "bn": "মক্কার পথে একটি চিঠি"
        },
        "p": [
          {
            "en": "Ibn Kathir names the story behind the opening of al-Mumtahanah: the account of Hatib ibn Abi Balta'ah (RA), one of the early Emigrants and a man who fought at Badr. He had children and wealth in Makkah but was not of Quraysh by descent. When the Messenger of Allah ﷺ resolved to march on Makkah after its people broke the treaty, he ordered the Muslims to prepare and prayed: O Allah, keep our news hidden from them.",
            "bn": "ইবন কাসীর সূরা মুমতাহিনার শুরুর পেছনের ঘটনাটি নাম ধরেই বলেছেন: হাতিব ইবনে আবি বালতাআ (রাঃ)-এর ঘটনা। তিনি প্রথম দিকের মুহাজিরদের একজন, বদরের যুদ্ধেও ছিলেন। মক্কায় তাঁর সন্তান ও সম্পদ ছিল, কিন্তু বংশে তিনি কুরাইশ ছিলেন না। মক্কাবাসী চুক্তি ভঙ্গ করার পর রাসূলুল্লাহ ﷺ মক্কা অভিযানের সিদ্ধান্ত নিলেন। তিনি মুসলিমদের প্রস্তুত হতে বললেন, আর দোয়া করলেন: হে আল্লাহ, আমাদের খবর তাদের কাছ থেকে গোপন রাখুন।"
          },
          {
            "en": "Hatib wrote to the people of Makkah telling them what the Prophet ﷺ intended, and sent the letter with a woman. His aim, Ibn Kathir says, was to have a favour owed to him there, so that they would keep his family safe, and Allah informed His Messenger in answer to that prayer. The reports differ on the woman. In Ibn Ishaq's account, which at-Tabari carries, one narrator made her a woman of Muzaynah and another named her Sarah, a freedwoman of one of the Banu Abd al-Muttalib; al-Qurtubi and al-Baghawi call her Sarah.",
            "bn": "হাতিব মক্কাবাসীর কাছে চিঠি লিখে নবী ﷺ-এর পরিকল্পনার কথা জানিয়ে দিলেন, আর চিঠিটা পাঠালেন এক মহিলার হাতে। ইবন কাসীর তাঁর উদ্দেশ্যও বলে দেন: সেখানকার লোকদের উপর একটা অনুগ্রহ রেখে দেওয়া, যাতে তারা তাঁর পরিবারকে নিরাপদে রাখে। ইবন কাসীর আরও বলেন, সেই দোয়া কবুল করেই আল্লাহ তাঁর রাসূলকে বিষয়টা জানিয়ে দেন। মহিলার পরিচয় নিয়ে বর্ণনা এক রকম নয়। তাবারী ইবনে ইসহাকের যে বর্ণনা আনেন, তাতে একজন বর্ণনাকারী তাকে মুযাইনা গোত্রের বলেছেন, আরেকজন বলেছেন বনু আবদুল মুত্তালিবের একজনের আযাদকৃত দাসী সারা। কুরতুবী ও বাগাভী তার নাম বলেন সারা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Narration from Ali",
          "bn": "আলী (রাঃ)-এর বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Bukhari records the event in the tafsir chapter of his Sahih (4890), from Ali (RA), and this is its wording. Ali said: The Messenger of Allah ﷺ sent me, al-Zubayr and al-Miqdad, and said: Go until you reach Rawdat Khakh, for there is a woman travelling there who has a letter; take it from her. So we went, our horses racing with us, until we reached the Rawdah, and there was the woman. We said: Bring out the letter. She said: I have no letter with me.",
            "bn": "সহীহ বুখারীর তাফসীর অধ্যায়ে (৪৮৯০) ঘটনাটি আলী (রাঃ) থেকে বর্ণিত হয়েছে। তার ভাষ্য এই। আলী (রাঃ) বলেন: রাসূলুল্লাহ ﷺ আমাকে, যুবাইর ও মিকদাদকে পাঠালেন। বললেন: তোমরা চলতে থাকো, রওযা খাখ পর্যন্ত পৌঁছাও। সেখানে এক সফরকারী মহিলা আছে, তার কাছে একটি চিঠি আছে। চিঠিটা তার কাছ থেকে নিয়ে নাও। আমরা রওনা হলাম, ঘোড়াগুলো আমাদের নিয়ে ছুটে চলল। রওযায় পৌঁছে দেখি, মহিলাটি সেখানে। আমরা বললাম: চিঠিটা বের করো। সে বলল: আমার কাছে কোনো চিঠি নেই।"
          },
          {
            "en": "We said: You will bring out the letter, or we will strip off the clothes. So she brought it out from her braided hair, and we brought it to the Prophet ﷺ. In it was: from Hatib ibn Abi Balta'ah to some of the polytheists in Makkah, informing them of part of the Prophet's ﷺ affair. The Prophet ﷺ said: What is this, O Hatib? He said: Do not be hasty with me, O Messenger of Allah. I was a man among Quraysh but not of them by descent.",
            "bn": "আমরা বললাম: হয় চিঠি বের করবে, নয়তো কাপড় খুলে ফেলতে হবে। তখন সে চুলের বেণি থেকে চিঠিটা বের করে দিল। আমরা সেটা নবী ﷺ-এর কাছে নিয়ে এলাম। তাতে লেখা ছিল: হাতিব ইবনে আবি বালতাআর পক্ষ থেকে মক্কার কিছু মুশরিকের প্রতি। তাতে তিনি নবী ﷺ-এর কিছু বিষয় তাদের জানিয়েছিলেন। নবী ﷺ বললেন: হাতিব, এটা কী? তিনি বললেন: হে আল্লাহর রাসূল, আমার ব্যাপারে তাড়াহুড়া করবেন না। আমি কুরাইশের মধ্যে থাকতাম, কিন্তু বংশে তাদের কেউ ছিলাম না।"
          },
          {
            "en": "And the Emigrants with you have relatives through whom they protect their families and their wealth in Makkah. Since I lacked that kinship among them, I wanted to do them a favour by which they would protect my relatives. I did not do it out of disbelief, nor out of turning back from my religion. The Prophet ﷺ said: He has told you the truth. Umar said: O Messenger of Allah, let me strike his neck. He said: He was present at Badr, and what makes you know? Perhaps Allah, Mighty and Majestic, looked upon the people of Badr and said: Do as you will, for I have forgiven you.",
            "bn": "আপনার সঙ্গে যে মুহাজিররা আছেন, মক্কায় তাঁদের আত্মীয়স্বজন আছে, যাদের মাধ্যমে তাঁরা নিজেদের পরিবার ও সম্পদ রক্ষা করেন। তাদের মধ্যে আমার সেই বংশের সম্পর্ক নেই। তাই চাইলাম তাদের উপর এমন একটা অনুগ্রহ করে রাখি, যার বদলে তারা আমার আত্মীয়দের রক্ষা করবে। কুফরির কারণে এ কাজ করিনি, নিজের দ্বীন থেকে ফিরে যাওয়ার জন্যও না। নবী ﷺ বললেন: সে তোমাদের সত্য কথা বলেছে। উমর বললেন: হে আল্লাহর রাসূল, আমাকে অনুমতি দিন, তার গর্দান উড়িয়ে দিই। তিনি বললেন: সে বদরে উপস্থিত ছিল। তুমি কী করে জানবে? হয়তো আল্লাহ বদরের লোকদের দিকে তাকিয়ে বলেছেন: যা ইচ্ছা করো, আমি তোমাদের ক্ষমা করে দিয়েছি।"
          },
          {
            "en": "The narration ends: Amr said, and about him was revealed, O you who believe, do not take My enemy and your enemy. A narrator adds: I do not know whether the verse is in the hadith or is Amr's own statement. Asked about it, Sufyan said it is in what people narrate, and that he had memorised the hadith from Amr without leaving out a letter. Ibn Kathir notes that al-Bukhari's chapter on the battles reads: then Allah revealed the surah. At-Tabari adds that reports from a number of the Companions and others say the same.",
            "bn": "বর্ণনার শেষে আছে: আমর বলেন, তাঁর ব্যাপারেই নাজিল হয়েছে: হে ঈমানদারগণ, আমার শত্রু ও তোমাদের শত্রুকে বন্ধু বানিয়ো না। একজন বর্ণনাকারী যোগ করেন: আমি জানি না আয়াতটি হাদিসের অংশ, নাকি আমরের নিজের কথা। এ বিষয়ে সুফিয়ানকে জিজ্ঞেস করা হলে তিনি বলেন, এটা লোকদের বর্ণনায় আছে, আর তিনি নিজে আমরের কাছ থেকে হাদিসটি একটি অক্ষরও না ছেড়ে মুখস্থ করেছেন। ইবন কাসীর জানান, বুখারীর যুদ্ধ-অভিযান অধ্যায়ের বর্ণনায় আছে: তখন আল্লাহ সূরাটি নাজিল করলেন। তাবারী যোগ করেন, একদল সাহাবি ও অন্যদের থেকে আসা বর্ণনাও একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Before Being Judged",
          "bn": "রায়ের আগে প্রশ্ন"
        },
        "p": [
          {
            "en": "The Prophet ﷺ opened not with a verdict but with a question, what is this, O Hatib, and let the man speak in full. Then he judged the answer: he has told you the truth. When Umar (RA) asked leave to kill him, he refused and named Badr. In the wordings al-Qurtubi, al-Baghawi and Ibn Kathir quote, Umar's request went further and called Hatib a hypocrite; the Prophet's ﷺ reply is the same in each. At-Tabari carries another report from Ali (RA) in which the Prophet ﷺ says: Hatib has spoken the truth, so say nothing of Hatib but good.",
            "bn": "নবী ﷺ রায় দিয়ে শুরু করেননি, শুরু করেছেন প্রশ্ন দিয়ে: হাতিব, এটা কী? তারপর মানুষটাকে পুরো কথা বলতে দিয়েছেন। এরপর জবাবটার বিচার করেছেন: সে তোমাদের সত্য বলেছে। উমর (রাঃ) তাঁকে হত্যার অনুমতি চাইলে তিনি রাজি হননি, বদরের কথা তুলেছেন। কুরতুবী, বাগাভী ও ইবন কাসীর যে ভাষ্যগুলো উদ্ধৃত করেন, তাতে উমরের কথা আরও কড়া, সেখানে তিনি হাতিবকে মুনাফিক বলেছেন। কিন্তু প্রতিটিতে নবী ﷺ-এর জবাব একই। তাবারী আলী (রাঃ) থেকে আরেকটি বর্ণনা আনেন, যাতে নবী ﷺ বলেন: হাতিব সত্য বলেছে, তাই হাতিবের ব্যাপারে ভালো ছাড়া কিছু বোলো না।"
          },
          {
            "en": "The commentators draw the consequence. Ibn Kathir says the Messenger of Allah ﷺ accepted Hatib's excuse when he explained that he had acted only to placate Quraysh for the wealth and children he had among them. As-Sa'di says Hatib wrote to gain a favour with them, not out of doubt or hypocrisy, and offered an excuse the Prophet ﷺ accepted. Al-Qurtubi calls the whole verse a mu'ataba, a reproach to Hatib, and says it shows his standing and the truth of his faith, because reproach comes only from a lover to his beloved.",
            "bn": "তাফসীরকারেরা এখান থেকে সিদ্ধান্ত টানেন। ইবন কাসীর বলেন, হাতিব যখন জানালেন যে কুরাইশের মধ্যে থাকা সম্পদ ও সন্তানের খাতিরেই তিনি শুধু তাদের মন রাখতে চেয়েছিলেন, তখন রাসূলুল্লাহ ﷺ তাঁর ওজর কবুল করেন। সা'দী বলেন, সন্দেহ বা মুনাফেকি থেকে নয়, তাদের উপর অনুগ্রহ রাখতেই হাতিব চিঠি লিখেছিলেন, আর এমন ওজর পেশ করেছিলেন যা নবী ﷺ গ্রহণ করেন। কুরতুবী গোটা আয়াতকে বলেন মুআতাবা, অর্থাৎ হাতিবের প্রতি স্নেহের অনুযোগ। তাঁর মতে এতে হাতিবের মর্যাদা আর ঈমানের সত্যতাই প্রকাশ পায়, কারণ অনুযোগ আসে কেবল ভালোবাসার মানুষের কাছ থেকে, ভালোবাসার মানুষের প্রতি।"
          },
          {
            "en": "Ma'arif al-Qur'an is sterner about his reasoning: the position Hatib took was inappropriate, it says, because hoping that enemies of the faith would repay a favour by guarding his family was illusory. That is a judgement on his calculation. This article goes no further than its sources. The verse names the act and calls it straying from the right way; the Prophet ﷺ, who heard the man out, gave the verdict on the man.",
            "bn": "মাআরিফুল কুরআন তাঁর হিসাবটার ব্যাপারে আরও কঠোর। সেখানে বলা হয়েছে, হাতিবের অবস্থান যথাযথ ছিল না। কারণ দ্বীনের শত্রুরা একটা উপকারের বদলে তাঁর পরিবারকে আগলে রাখবে, এমন আশা ছিল অলীক। এটা তাঁর হিসাবের উপর মন্তব্য। এ লেখা তার উৎসগুলোর চেয়ে এক পা-ও বেশি এগোবে না। আয়াত কাজটার নাম বলেছে, একে সঠিক পথ থেকে বিচ্যুতি বলেছে। আর মানুষটার ব্যাপারে রায় দিয়েছেন নবী ﷺ, যিনি তাঁর পুরো কথা শুনেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rebuked Under the Name of Faith",
          "bn": "ঈমানের নামেই তিরস্কার"
        },
        "p": [
          {
            "en": "The verse is addressed to ya ayyuha alladhina amanu, O you who have believed, and the rebuke is delivered inside that name. Al-Qurtubi reports, with the word dhukira, it is mentioned, that when Hatib heard O you who have believed, he fainted for joy at being addressed with faith. He also reads tulquna ilayhim bil-mawadda as describing the outward act only, because Hatib's heart was sound, and he takes the Prophet's ﷺ words, as for your companion, he has spoken the truth, as explicit proof of it.",
            "bn": "আয়াতের সম্বোধন ইয়া আইয়ুহাল্লাযীনা আমানূ, হে ঈমানদারগণ। তিরস্কারটা আসে এই নামের ভেতরেই। কুরতুবী 'যুকিরা', অর্থাৎ 'বলা হয়ে থাকে' শব্দ দিয়ে একটি কথা আনেন: হাতিব যখন 'হে ঈমানদারগণ' সম্বোধন শুনলেন, ঈমানের নামে ডাক পাওয়ার আনন্দে তিনি অজ্ঞান হয়ে পড়েছিলেন। কুরতুবী আরও বলেন, তুলকূনা ইলাইহিম বিল-মাওয়াদ্দাহ কথাটি শুধু বাইরের কাজের বর্ণনা, কারণ হাতিবের অন্তর নিষ্কলুষ ছিল। এর স্পষ্ট প্রমাণ হিসেবে তিনি নবী ﷺ-এর কথা আনেন: তোমাদের এই সাথী সত্য বলেছে।"
          },
          {
            "en": "From the case al-Qurtubi draws a ruling: whoever tells the enemy the Muslims' news and weak points does not become a disbeliever by that, if he acted for a worldly aim with sound belief, as Hatib did when he sought a favour and intended no apostasy. The verse holds both at once. It calls the deed straying from the right way, yet it never withdraws the name of faith from those it corrects.",
            "bn": "এই ঘটনা থেকে কুরতুবী একটি বিধান বের করেন। কেউ যদি মুসলিমদের খবর আর দুর্বল দিকগুলো শত্রুকে জানিয়ে দেয়, তবু শুধু এ কারণে সে কাফির হয়ে যায় না, যদি সে দুনিয়াবি কোনো উদ্দেশ্যে তা করে আর তার আকীদা ঠিক থাকে। হাতিব ঠিক তা-ই করেছিলেন। তিনি অনুগ্রহ রাখতে চেয়েছিলেন, দ্বীন ত্যাগের নিয়ত তাঁর ছিল না। আয়াত দুটি দিক একসঙ্গে ধরে রাখে। কাজটাকে সে সঠিক পথ থেকে বিচ্যুতি বলে, অথচ যাদের সংশোধন করছে, তাদের কাছ থেকে ঈমানের নাম কেড়ে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Enemies Named by Their Deeds",
          "bn": "কাজ দিয়েই শত্রুর পরিচয়"
        },
        "p": [
          {
            "en": "The verse says My enemy and your enemy, then gives its reasons in its own words: they disbelieved in the truth that came to you, and they drive out the Messenger and you because you believe in Allah, your Lord. At-Tabari identifies them as the polytheists of Quraysh, who expelled the Messenger ﷺ and his Companions from Makkah. Ibn Kathir describes them as those at war with Allah, His Messenger and the believers. Ma'arif al-Qur'an suggests the phrase My enemy and your enemy points to the cause of the command.",
            "bn": "আয়াতটি বলে: আমার শত্রু ও তোমাদের শত্রু। তারপর নিজের ভাষাতেই কারণ জানায়: তোমাদের কাছে যে সত্য এসেছে, তারা তা অস্বীকার করেছে, আর তোমরা তোমাদের রব আল্লাহর উপর ঈমান এনেছ বলে তারা রাসূলকে ও তোমাদের বের করে দেয়। তাবারী তাদের চিনিয়ে দেন: কুরাইশের মুশরিকরা, যারা রাসূলুল্লাহ ﷺ ও তাঁর সাহাবিদের মক্কা থেকে বের করে দিয়েছিল। ইবন কাসীর তাদের বলেন আল্লাহ, তাঁর রাসূল ও মুমিনদের বিরুদ্ধে যুদ্ধরত লোক। মাআরিফুল কুরআনের ধারণা, 'আমার শত্রু ও তোমাদের শত্রু' কথাটি সম্ভবত এ নির্দেশের কারণের দিকে ইঙ্গিত করে।"
          },
          {
            "en": "Al-Qurtubi reads yukhrijuna al-rasula wa iyyakum as a clause explaining their disbelief and defiance, and an tu'minu as its cause: for the sake of your belief in Allah. Ibn Kathir sets beside it 85:8, where a people resented the believers for nothing but their faith. As-Sa'di puts it bluntly: in their eyes you had no fault in this except that you believed in Allah your Lord.",
            "bn": "কুরতুবীর মতে ইউখরিজূনার রাসূলা ওয়া ইয়্যাকুম বাক্যাংশটি তাদের কুফর ও ঔদ্ধত্যের ব্যাখ্যা। আর আন তু'মিনূ তার কারণ: তোমরা আল্লাহর উপর ঈমান এনেছ, সেজন্যই। ইবন কাসীর এর পাশে রাখেন ৮৫:৮, যেখানে এক জাতি মুমিনদের উপর ক্ষুব্ধ ছিল কেবল তাদের ঈমানের জন্য। সা'দী কথাটা সোজাসুজি বলেন: তাদের চোখে এ ব্যাপারে তোমাদের কোনো দোষ ছিল না, দোষ শুধু এটুকু যে তোমরা তোমাদের রব আল্লাহর উপর ঈমান এনেছ।"
          }
        ]
      },
      {
        "h": {
          "en": "Affection Cast, Then Whispered",
          "bn": "বন্ধুত্ব পাঠানো, তারপর কানে কানে"
        },
        "p": [
          {
            "en": "Tulquna ilayhim bil-mawadda: you cast affection towards them. At-Tabari says the ba changes nothing in the meaning: you extend your affection to them. Al-Zajjaj, cited by al-Baghawi and al-Qurtubi, reads: you pass them the Prophet's ﷺ news and his secret, because of the affection between you. The Muyassar joins both readings: you open your affection to them, and so tell them the news of the Messenger ﷺ and the rest of the Muslims. As-Sa'di hears haste in it, a rush towards their affection, and warns that once affection takes hold, support and alliance follow.",
            "bn": "তুলকূনা ইলাইহিম বিল-মাওয়াদ্দাহ: তোমরা তাদের দিকে বন্ধুত্ব ছুড়ে দাও। তাবারী বলেন, এখানে 'বা' অক্ষরটি থাকা না থাকায় অর্থে কোনো তফাত হয় না: তোমরা তাদের প্রতি তোমাদের বন্ধুত্ব বাড়িয়ে দাও। বাগাভী ও কুরতুবী যাজ্জাজের ব্যাখ্যা আনেন: তোমাদের মধ্যকার বন্ধুত্বের কারণে তোমরা নবী ﷺ-এর খবর ও গোপন কথা তাদের কাছে পৌঁছে দাও। মুয়াসসার দুটোকে মিলিয়ে বলে: তোমরা তাদের কাছে মন খুলে দাও, ফলে রাসূল ﷺ ও অন্য মুসলিমদের খবর তাদের জানিয়ে দাও। সা'দী এতে তাড়াহুড়ার সুর শোনেন, তাদের বন্ধুত্বের দিকে ছুটে যাওয়া। তিনি সতর্ক করেন, বন্ধুত্ব একবার জেঁকে বসলে সাহায্য আর মিত্রতা তার পেছনে পেছনে আসে।"
          },
          {
            "en": "Then the verse repeats itself with a closer verb: tusirruna ilayhim bil-mawadda, you confide affection to them in secret. Al-Baghawi cites Muqatil that the affection here is nasiha, counsel. Against that secrecy comes wa ana a'lamu bima akhfaytum wa ma a'lantum: I know best what you concealed and what you declared. Al-Qurtubi cites Ibn Abbas: what you hid in your breasts and what you showed on your tongues. As-Sa'di says that though it was hidden from the believers, it is not hidden from Allah.",
            "bn": "তারপর আয়াতটি আরও কাছের একটি ক্রিয়া দিয়ে কথাটা আবার বলে: তুসিররূনা ইলাইহিম বিল-মাওয়াদ্দাহ, তোমরা গোপনে তাদের সঙ্গে বন্ধুত্বের কথা বলো। বাগাভী মুকাতিলের কথা আনেন যে, এখানে বন্ধুত্ব মানে নাসীহা, অর্থাৎ শুভকামনার পরামর্শ। এই গোপনীয়তার মুখোমুখি দাঁড়ায় ওয়া আনা আ'লামু বিমা আখফাইতুম ওয়া মা আ'লানতুম: তোমরা যা গোপন করেছ আর যা প্রকাশ করেছ, আমি তা সবচেয়ে ভালো জানি। কুরতুবী ইবনে আব্বাসের কথা আনেন: যা তোমরা বুকে লুকিয়েছ আর যা মুখে প্রকাশ করেছ। সা'দী বলেন, মুমিনদের কাছে তা লুকানো থাকলেও আল্লাহর কাছে লুকানো থাকে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Condition That Comes Late",
          "bn": "পরে আসা শর্ত"
        },
        "p": [
          {
            "en": "In kuntum kharajtum jihadan fi sabili wa-btigha'a mardati: if you have come out striving in My path and seeking My pleasure. It has no answer clause of its own. At-Tabari says it is placed late but belongs first in meaning: the condition attaches to the opening prohibition, so the sense is, do not take My enemies as allies if you went out for My sake. He glosses the going out as leaving your homes and emigrating for striving in My path. Al-Baghawi says the same: a condition whose answer comes before it.",
            "bn": "ইন কুনতুম খারাজতুম জিহাদান ফী সাবীলী ওয়াবতিগাআ মারদাতী: তোমরা যদি আমার পথে জিহাদের জন্য আর আমার সন্তুষ্টির খোঁজে বেরিয়ে থাকো। এই শর্তের নিজস্ব কোনো জবাব-বাক্য নেই। তাবারীর মতে শর্তটি বাক্যে পরে এসেছে, কিন্তু অর্থে তার জায়গা আগে। এটি শুরুর নিষেধের সঙ্গে যুক্ত। অর্থ দাঁড়ায়: তোমরা যদি আমার জন্য বেরিয়ে থাকো, তবে আমার শত্রুদের বন্ধু বানিয়ো না। বেরিয়ে পড়ার ব্যাখ্যা তিনি দেন এভাবে: আমার পথে জিহাদের জন্য ঘরবাড়ি ছেড়ে হিজরত করা। বাগাভীও একই কথা বলেন: এমন শর্ত, যার জবাব আগেই এসে গেছে।"
          },
          {
            "en": "Ibn Kathir gives the plain sense: if that is what you are, do not take them as allies. As-Sa'di turns the condition into a test of sincerity: if your going out was for jihad, to raise Allah's word and to seek His pleasure, act on what that requires. Ma'arif al-Qur'an adds that if the hijra truly was for Allah, an enemy of Allah could never look after Allah's friend. The verse then closes: wa man yaf'alhu minkum fa-qad dalla sawa'a al-sabil, whoever of you does it has strayed from the evenness of the way.",
            "bn": "ইবন কাসীর সরল অর্থটা দেন: তোমরা যদি এমনই হও, তবে তাদের বন্ধু বানিয়ো না। সা'দী শর্তটাকে আন্তরিকতার পরীক্ষা বানিয়ে দেন: আল্লাহর কালেমা উঁচু করতে আর তাঁর সন্তুষ্টি পেতে যদি জিহাদের জন্য বেরিয়ে থাকো, তবে সেই দাবি অনুযায়ী কাজ করো। মাআরিফুল কুরআন যোগ করে, হিজরত যদি সত্যিই আল্লাহর জন্য হয়ে থাকে, তবে আল্লাহর শত্রু কখনো আল্লাহর বন্ধুর দেখাশোনা করবে না। তারপর আয়াতের শেষ কথা: ওয়া মাই ইয়াফ'আলহু মিনকুম ফাকাদ দাল্লা সাওয়াআস সাবীল, তোমাদের মধ্যে যে এমন করে, সে সোজা পথ থেকে সরে গেছে।"
          },
          {
            "en": "At-Tabari says such a person has turned from the straight course of the path Allah made a road to Paradise. Al-Qurtubi and al-Baghawi say he has missed the way, its true aim or the road of guidance. As-Sa'di says he took a course against the Shariah, against reason and against human decency. Every gloss is an image of a road and of losing it. What such allies would actually do is left to the verses that follow.",
            "bn": "তাবারী বলেন, এমন লোক সেই পথের সোজা গতিপথ থেকে সরে গেছে, যে পথকে আল্লাহ জান্নাতের রাস্তা বানিয়েছেন। কুরতুবী ও বাগাভী বলেন, সে পথ হারিয়েছে, পথের আসল লক্ষ্য কিংবা হিদায়াতের রাস্তা। সা'দী বলেন, সে এমন পথ ধরেছে যা শরীয়ত, বিবেক আর মানুষের ভদ্রতা, সবকিছুর বিপরীত। প্রতিটি ব্যাখ্যাতেই আছে একটা পথের ছবি, আর সেই পথ হারানোর কথা। এমন বন্ধুরা আসলে কী করত, সে কথা রেখে দেওয়া হয়েছে পরের আয়াতগুলোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "No Warrant for Today's Enmities",
          "bn": "আজকের শত্রুতার সনদ নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes one hostile party at one moment: the Quraysh of Makkah, who had rejected the message and driven the Prophet ﷺ and the believers from their homes for their faith. It licenses nothing against any living person or community, and My enemies and your enemies is not an instruction to treat any present-day people as enemies, or to suspect a neighbour, colleague or relative of another faith. Later in this surah, 60:8 and 60:9 draw that line by conduct.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক বিশেষ সময়ের একটি শত্রুপক্ষের বর্ণনা দেয়: মক্কার কুরাইশ, যারা বার্তাটিকে প্রত্যাখ্যান করেছিল আর ঈমানের কারণে নবী ﷺ ও মুমিনদের ঘরছাড়া করেছিল। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এতে নেই। 'আমার শত্রু ও তোমাদের শত্রু' কথাটি বর্তমান কালের কোনো মানুষকে শত্রু গণ্য করার নির্দেশ নয়। ভিন্ন ধর্মের প্রতিবেশী, সহকর্মী বা আত্মীয়কে সন্দেহ করার নির্দেশও নয়। এই সূরারই পরের দিকে ৬০:৮ ও ৬০:৯ আয়াত আচরণ দিয়ে সেই সীমারেখা টানে।"
          },
          {
            "en": "What the verse does reach today is the inner ground Hatib stood on: a frightened man with no clan to shield his family, reaching for a hidden favour that, in al-Baghawi's longer report, he was sure would avail them nothing. The verse answers that private reasoning with two facts: Allah knows what was concealed, and going out for His sake has its own demands. The Prophet ﷺ answered the man with a question, a hearing and mercy. The standard does not bend, and whoever slips is still asked before he is judged.",
            "bn": "আজকের পাঠকের কাছে আয়াতটি যেখানে পৌঁছায়, তা হলো হাতিবের মনের সেই জায়গা। ভয় পাওয়া একজন মানুষ, পরিবারকে আগলে রাখার মতো গোত্র যাঁর নেই, তিনি গোপন একটা অনুগ্রহের আশ্রয় নিলেন। বাগাভীর দীর্ঘ বর্ণনায় আছে, তিনি নিশ্চিত ছিলেন তাঁর চিঠি তাদের কোনো কাজে আসবে না। আয়াতটি সেই একান্ত যুক্তির জবাব দেয় দুটি সত্য দিয়ে: যা গোপন রাখা হয়েছিল, আল্লাহ তা জানেন। আর তাঁর জন্য বেরিয়ে পড়ার নিজস্ব দাবি আছে। নবী ﷺ মানুষটার জবাব দিয়েছেন প্রশ্ন দিয়ে, মন দিয়ে শুনে, দয়া দিয়ে। মানদণ্ড নড়ে না, আর যে পা ফসকায়, রায়ের আগে তাকেও জিজ্ঞেস করা হয়।"
          }
        ]
      }
    ]
  },
  "60:3": {
    "sections": [
      {
        "h": {
          "en": "A Reason Answered in Advance",
          "bn": "আগেভাগেই দেওয়া জবাব"
        },
        "p": [
          {
            "en": "Lan tanfa'akum arhamukum wa la awladukum: never will your kin nor your children benefit you. Arham is literally wombs, the ties of blood, and at-Tabari glosses it as your relatives. The verse is thirteen Arabic words in three clauses. It closes the opening passage of Surat al-Mumtahanah, which began in 60:1 with the command not to take Allah's enemies and the believers' enemies as allies, and went on in 60:2 to say what those enemies would do if they gained the upper hand, down to wishing that the believers would disbelieve.",
            "bn": "লান তানফা'আকুম আরহামুকুম ওয়ালা আওলাদুকুম: তোমাদের আত্মীয়-স্বজন আর তোমাদের সন্তানেরা কখনো তোমাদের উপকারে আসবে না। আরহাম শব্দের আক্ষরিক অর্থ গর্ভ, অর্থাৎ রক্তের বাঁধন। তাবারী এর ব্যাখ্যা দেন আত্মীয়-স্বজন বলে। আরবিতে আয়াতটি তেরো শব্দের, তিনটি বাক্যাংশে ভাগ করা। সূরা মুমতাহিনার শুরুর অংশ এখানে এসে শেষ হয়। ৬০:১ আয়াতে হুকুম এসেছিল, আল্লাহর শত্রু আর ঈমানদারদের শত্রুকে বন্ধু বানিয়ো না। ৬০:২ আয়াত জানিয়েছিল, সুযোগ পেলে সেই শত্রুরা কী করত। তারা এমনকি চাইত, ঈমানদাররা যেন কুফরিতে ফিরে যায়।"
          },
          {
            "en": "Then comes a sentence about family. It names the two bonds that most often pull a person away from a hard command: the relatives one was born among and the children one has raised. The second clause moves the scene to the Day of Resurrection, when Allah separates between people, and the third closes on His sight of what they do. The story behind the surah's opening, a letter sent towards Makkah, belongs to 60:1 and is told there. Here it matters only where the commentators tie it to this verse.",
            "bn": "এরপর আসে পরিবার নিয়ে একটি বাক্য। কঠিন হুকুম থেকে মানুষকে সবচেয়ে বেশি যে দুই বাঁধন টেনে সরায়, আয়াত সে দুটোরই নাম নেয়। একটি হলো যাদের মাঝে জন্ম, সেই আত্মীয়রা। অন্যটি নিজের হাতে বড় করা সন্তান। দ্বিতীয় বাক্যাংশ দৃশ্যটাকে নিয়ে যায় কিয়ামতের দিনে, যেদিন আল্লাহ মানুষের মাঝে ফয়সালা করবেন। তৃতীয়টি শেষ হয় এ কথায় যে, তারা যা করে তিনি তা দেখেন। সূরার শুরুর পেছনের ঘটনা, মক্কার দিকে পাঠানো একটি চিঠি, ৬০:১ আয়াতের আলোচনায় বলা হয়েছে। এখানে শুধু দেখার বিষয়, তাফসীরকারেরা কোথায় সে ঘটনাকে এ আয়াতের সঙ্গে জোড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hatib's Plea, or Everyone's?",
          "bn": "হাতিবের অজুহাত, নাকি সবার?"
        },
        "p": [
          {
            "en": "Two commentaries tie the verse to one man. Al-Qurtubi writes that when Hatib excused himself on the ground that he had children and relatives among the Makkans, the Lord made clear that family and children will benefit nothing on the Day of Resurrection if He is disobeyed for their sake. Ma'arif al-Qur'an says the verse refutes Hatib's plea: he did what he did out of love for his children, and they will be of no help on the Day of Resurrection.",
            "bn": "দুটি তাফসীর আয়াতটিকে একজন মানুষের সঙ্গে জোড়ে। কুরতুবী লেখেন, হাতিব যখন অজুহাত দিলেন যে মক্কাবাসীদের মাঝে তাঁর সন্তান ও আত্মীয়-স্বজন আছে, তখন রব জানিয়ে দিলেন, তাদের খাতিরে যদি তাঁর নাফরমানি করা হয়, তবে কিয়ামতের দিন পরিবার-পরিজন আর সন্তান কোনো কাজেই আসবে না। মাআরিফুল কুরআনের ভাষায়, আয়াতটি হাতিবের যুক্তি খণ্ডন করে। তিনি যা করেছিলেন, সন্তানের ভালোবাসায় করেছিলেন। অথচ কিয়ামতের দিন সেই সন্তানেরা কোনো সাহায্য করতে পারবে না।"
          },
          {
            "en": "Al-Baghawi keeps the first audience in view and widens the warning. He paraphrases: let not those of your kin, your relatives and your children who are in Makkah draw you or drive you into betraying the Messenger ﷺ and the believers, giving up sincere counsel towards them and befriending their enemies. Your kin will not benefit you, he goes on, nor the children for whose sake you disobeyed Allah. The Makkah detail fixes the moment, but the sentence is shaped for anyone who stands where they stood.",
            "bn": "বাগাভী প্রথম শ্রোতাদের সামনে রেখেই সতর্কবাণীটাকে ছড়িয়ে দেন। তাঁর ব্যাখ্যা এরকম: মক্কায় থাকা তোমাদের আত্মীয়-স্বজন আর সন্তানেরা যেন তোমাদের টেনে না নেয়, ঠেলে না দেয় রাসূল ﷺ ও ঈমানদারদের সঙ্গে খিয়ানতের দিকে, তাঁদের প্রতি আন্তরিক কল্যাণকামিতা ছেড়ে তাঁদের শত্রুদের বন্ধু বানানোর দিকে। তিনি আরও বলেন, তোমাদের আত্মীয়রা তোমাদের কাজে আসবে না, যে সন্তানদের জন্য তোমরা আল্লাহর নাফরমানি করেছ তারাও না। মক্কার উল্লেখ সময়টাকে চিনিয়ে দেয়। তবে বাক্যটি যে কারও জন্য, যে তাঁদের জায়গায় দাঁড়ায়।"
          },
          {
            "en": "At-Tabari, the Muyassar and as-Sa'di do not name Hatib here. At-Tabari reads a general warning: let not your kin, relatives and children call you to disbelief in Allah and to taking His enemies as allies to whom you extend affection. The Muyassar says relatives and children will avail nothing when you ally with the disbelievers for their sake. As-Sa'di frames it as a reply: if you plead that you ally with the disbelievers for kinship and wealth, your wealth and your children will avail you nothing against Allah.",
            "bn": "তাবারী, মুয়াসসার আর সা'দী এখানে হাতিবের নাম নেন না। তাবারী আয়াতে দেখেন একটি সাধারণ সতর্কবাণী: তোমাদের আত্মীয়-স্বজন আর সন্তানেরা যেন তোমাদের আল্লাহর সঙ্গে কুফরির দিকে না ডাকে, তাঁর শত্রুদের বন্ধু বানিয়ে তাদের প্রতি ভালোবাসা দেখানোর দিকে না ডাকে। মুয়াসসার বলে, তাদের খাতিরে কাফিরদের সঙ্গে বন্ধুত্ব করলে আত্মীয় বা সন্তান কোনো কাজে আসবে না। সা'দী এটাকে একটি জবাব হিসেবে সাজান। তোমরা যদি যুক্তি দাও, আত্মীয়তা আর সম্পদের খাতিরে আমরা কাফিরদের সঙ্গে বন্ধুত্ব রাখি, তবে জেনে রাখো, আল্লাহর মোকাবেলায় তোমাদের সম্পদ বা সন্তান কিছুই কাজে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Shield Against His Decree",
          "bn": "তাঁর ফয়সালার সামনে ঢাল নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir gives the verse two edges. Your relatives, he writes, will not benefit you with Allah if Allah intends harm for you; and their benefit will not reach you if you have pleased them with what angers Allah. The first edge is about power: no relative can turn aside what Allah has decided. The second is about the bargain itself. Whoever buys a family's approval with Allah's displeasure does not even receive what he paid for.",
            "bn": "ইবন কাসীর আয়াতের দুটি দিক দেখান। তিনি লেখেন, আল্লাহ যদি তোমাদের অমঙ্গল চান, তবে তাঁর কাছে তোমাদের আত্মীয়রা কোনো উপকার করতে পারবে না। আর আল্লাহ যাতে নারাজ হন, তা দিয়ে যদি তোমরা তাদের খুশি করো, তবে তাদের উপকারও তোমাদের কাছে পৌঁছাবে না। প্রথম দিকটা ক্ষমতার। আল্লাহ যা ঠিক করেছেন, কোনো আত্মীয় তা ফেরাতে পারে না। দ্বিতীয়টা খোদ সওদার। আল্লাহর অসন্তুষ্টির দামে যে পরিবারের সন্তুষ্টি কেনে, যার জন্য দাম দিল সেটাও সে হাতে পায় না।"
          },
          {
            "en": "He then widens the point. Whoever goes along with his family in disbelief to please them has failed and lost, and his deeds have gone to waste; his kinship with anyone will not benefit him with Allah, even if he is a relative of one of the prophets. The abridged English edition carries the same line: \"Their relation will not benefit them with Allah, even if their relation was with a Prophet.\" Nearness of blood, in this reading, is not nearness to Allah.",
            "bn": "এরপর তিনি কথাটা আরও বড় পরিসরে নেন। পরিবারকে খুশি রাখতে যে কুফরিতে তাদের সঙ্গে তাল মেলায়, সে ব্যর্থ ও ক্ষতিগ্রস্ত, তার আমল বরবাদ। কারও সঙ্গে তার আত্মীয়তা আল্লাহর কাছে তার কোনো কাজে আসবে না, সে আত্মীয়তা কোনো নবীর সঙ্গে হলেও। তাফসীরটির সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা আছে: তাদের আত্মীয়তা আল্লাহর কাছে কোনো কাজে আসবে না, তা কোনো নবীর সঙ্গে হলেও। এই পাঠে রক্তের নৈকট্য আর আল্লাহর নৈকট্য এক জিনিস নয়।"
          },
          {
            "en": "At-Tabari names the benefit that is denied. Your kin and children will not benefit you with Allah on the Day of Resurrection, he writes, so as to ward off Allah's punishment from you on that Day, if you disobeyed Him in this world and disbelieved in Him. The verse does not deny that family helps in this life. It denies that family can stand between a person and the outcome of what he chose for their sake.",
            "bn": "কোন উপকারটা অস্বীকার করা হচ্ছে, তাবারী তা স্পষ্ট করেন। তিনি লেখেন, দুনিয়ায় যদি তোমরা আল্লাহর নাফরমানি করো আর তাঁর সঙ্গে কুফরি করো, তবে কিয়ামতের দিন তোমাদের আত্মীয় আর সন্তানেরা আল্লাহর কাছে তোমাদের কোনো উপকার করতে পারবে না। সেদিন তারা তোমাদের উপর থেকে আল্লাহর আযাব সরাতে পারবে না। এ জীবনে পরিবার কাজে আসে, আয়াত তা অস্বীকার করে না। আয়াত অস্বীকার করে শুধু এটুকু: যা মানুষ পরিবারের খাতিরে বেছে নিয়েছে, তার পরিণাম আর তার মাঝে পরিবার এসে দাঁড়াতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Clause Holds the Day?",
          "bn": "দিনটি কোন বাক্যাংশের?"
        },
        "p": [
          {
            "en": "Yawm al-qiyamah stands between the verse's first two clauses, and the mushaf sets a pause mark after wa la awladukum, just before it. Read with that pause, the Day opens the second sentence: on the Day of Resurrection He will separate between you. Read across it, the Day closes the first: your kin and children will not benefit you on the Day of Resurrection. The commentaries read for this verse do not argue the point out, but their paraphrases lean both ways.",
            "bn": "আয়াতের প্রথম দুই বাক্যাংশের মাঝখানে আছে ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন। মুসহাফে ঠিক তার আগে, ওয়ালা আওলাদুকুম-এর পরে একটি বিরতির চিহ্ন আছে। সেখানে থামলে দিনটি দ্বিতীয় বাক্যের শুরু হয়: কিয়ামতের দিন তিনি তোমাদের মাঝে ফয়সালা করবেন। না থেমে পড়লে দিনটি প্রথম বাক্যের শেষে বসে: কিয়ামতের দিন তোমাদের আত্মীয় আর সন্তানেরা তোমাদের উপকারে আসবে না। এ আয়াতের যে তাফসীরগুলো পড়া হয়েছে, সেগুলোতে প্রশ্নটা নিয়ে কোনো বিতর্ক নেই। তবে তাদের ব্যাখ্যার ধরনে দুই দিকেরই ঝোঁক দেখা যায়।"
          },
          {
            "en": "Al-Qurtubi and Ma'arif al-Qur'an set the Day with the first clause: family will be of no benefit on the Day of Resurrection, and He will decide between you. The Muyassar sets it with the second: relatives and children avail nothing when you ally with the disbelievers for them; on the Day of Resurrection Allah separates between you. Al-Baghawi quotes yawm al-qiyamati yafsilu baynakum as one phrase, and at-Tabari uses the Day in both halves of his paraphrase. The meaning holds either way, and nothing here settles between them.",
            "bn": "কুরতুবী আর মাআরিফুল কুরআন দিনটিকে প্রথম বাক্যাংশের সঙ্গে রাখেন: কিয়ামতের দিন পরিবার কোনো কাজে আসবে না, আর তিনি তোমাদের মাঝে ফয়সালা করবেন। মুয়াসসার রাখে দ্বিতীয়টির সঙ্গে: তাদের খাতিরে কাফিরদের সঙ্গে বন্ধুত্ব করলে আত্মীয় বা সন্তান কাজে আসবে না, কিয়ামতের দিন আল্লাহ তোমাদের মাঝে পার্থক্য করে দেবেন। বাগাভী ইয়াওমাল কিয়ামাতি ইয়াফসিলু বাইনাকুম একসঙ্গে একটি অংশ হিসেবে উদ্ধৃত করেন। আর তাবারী তাঁর ব্যাখ্যার দুই অংশেই দিনটির উল্লেখ করেন। যেভাবেই পড়া হোক, অর্থ ঠিক থাকে। এখানে কোনো একটিকে চূড়ান্ত বলা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Sent to His Abode",
          "bn": "যার যার ঠিকানায়"
        },
        "p": [
          {
            "en": "Yafsilu baynakum: He will separate between you. Four of the commentaries give the separating the same content. At-Tabari: your Lord, O believers, will separate between you on the Day of Resurrection by admitting the people of obedience to Him into the Garden, and the people of disobedience to Him and disbelief in Him into the Fire. The Muyassar and al-Baghawi say the people of His obedience enter the Garden and the people of His disobedience the Fire. Al-Qurtubi names the two groups as the believers and the disbelievers.",
            "bn": "ইয়াফসিলু বাইনাকুম: তিনি তোমাদের মাঝে ফয়সালা করবেন, আলাদা করে দেবেন। চারটি তাফসীর এই আলাদা করার একই ব্যাখ্যা দেয়। তাবারী বলেন, হে ঈমানদারগণ, কিয়ামতের দিন তোমাদের রব তোমাদের মাঝে এভাবে পার্থক্য করবেন: যারা তাঁর আনুগত্য করেছে তাদের জান্নাতে দেবেন, আর যারা তাঁর নাফরমানি ও কুফরি করেছে তাদের জাহান্নামে। মুয়াসসার আর বাগাভীর কথাও এক: তাঁর আনুগত্যকারীরা জান্নাতে যাবে, তাঁর নাফরমানরা জাহান্নামে। কুরতুবী দুই দলের নাম দেন মুমিন আর কাফির।"
          },
          {
            "en": "The verb answers the plea before it. Kinship had pulled a believer towards the enemy, and the verse shows the Day on which kinship itself comes apart, each person placed by what he did rather than by whom he belonged to. Ma'arif al-Qur'an says it in its own words: all relations on that day will come to an end; parents will flee from their children, and children from their parents. The family one disobeyed Allah to keep will not be standing beside one when the separating is done.",
            "bn": "ক্রিয়াটি আগের অজুহাতের জবাব দেয়। আত্মীয়তা একজন ঈমানদারকে শত্রুর দিকে টেনেছিল। আর আয়াত দেখায় সেই দিন, যেদিন আত্মীয়তা নিজেই ছিঁড়ে যাবে। কে কার লোক, তা দিয়ে নয়, প্রত্যেকের জায়গা ঠিক হবে সে কী করেছে তা দিয়ে। মাআরিফুল কুরআন নিজের ভাষায় বলে, সেদিন সব সম্পর্ক শেষ হয়ে যাবে। বাবা-মা সন্তানের কাছ থেকে পালাবে, সন্তান পালাবে বাবা-মায়ের কাছ থেকে। যে পরিবারকে ধরে রাখতে আল্লাহর নাফরমানি করা হয়েছিল, ফয়সালার সময় তারা পাশে থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Yafsilu Is Read",
          "bn": "ইয়াফসিলু কীভাবে পড়া হয়"
        },
        "p": [
          {
            "en": "The verb itself has several readings, and at-Tabari lists four. Most readers of Madinah, Makkah and Basrah read yufsalu, passive and light: it will be separated between you. Most readers of Kufah except 'Asim read yufassilu, active with a doubled sad. 'Asim read yafsilu, active and light: He will separate. Some readers of Syria read yufassalu, passive and doubled. At-Tabari judges the readings close in meaning and sound in grammar, so whichever of them a reciter reads, he is right.",
            "bn": "ক্রিয়াটি নিজেও একাধিকভাবে পড়া হয়, আর তাবারী চারটি পাঠের কথা বলেন। মদীনা, মক্কা ও বসরার অধিকাংশ কারী পড়েছেন ইউফসালু, কর্মবাচ্যে, সাদ হালকা: তোমাদের মাঝে আলাদা করা হবে। আসিম ছাড়া কুফার অধিকাংশ কারী পড়েছেন ইউফাসসিলু, কর্তৃবাচ্যে, সাদে তাশদীদ দিয়ে। আসিম পড়েছেন ইয়াফসিলু, কর্তৃবাচ্যে, হালকা: তিনি আলাদা করবেন। সিরিয়ার কিছু কারী পড়েছেন ইউফাসসালু, কর্মবাচ্যে, তাশদীদসহ। তাবারীর রায়, পাঠগুলোর অর্থ কাছাকাছি, ব্যাকরণেও সবগুলো শুদ্ধ। তাই কারী যেটাই পড়ুন, ঠিক পড়েছেন।"
          },
          {
            "en": "Al-Baghawi gives the same forms by the readers' names. 'Asim and Ya'qub read yafsilu; Hamza and al-Kisa'i read yufassilu; Ibn 'Amir reads yufassalu; the rest read yufsalu. The mushaf text shown above has yafsilu, the form all three lists give for 'Asim. Al-Qurtubi counts seven readings and notes that Abu 'Ubayd chose yufsalu. His extra forms lie outside al-Baghawi's list and are his reports alone: nufassilu with a nun from Talhah and an-Nakha'i, a lighter nun form from 'Alqamah, and yufsilu from Qatadah and Abu Haywah.",
            "bn": "বাগাভী একই পাঠগুলো কারীদের নাম ধরে বলেন। আসিম ও ইয়াকূব পড়েছেন ইয়াফসিলু, হামযা ও কিসাঈ ইউফাসসিলু, ইবন আমির ইউফাসসালু, আর বাকিরা ইউফসালু। উপরে দেওয়া মুসহাফের পাঠ ইয়াফসিলু, তিনটি তালিকাতেই যা আসিমের পাঠ। কুরতুবী সাতটি পাঠ গোনেন এবং জানান, আবু উবাইদ ইউফসালু বেছে নিয়েছিলেন। তাঁর বাড়তি পাঠগুলো বাগাভীর তালিকার বাইরে, এগুলো শুধু তাঁরই বর্ণনা। নূন দিয়ে নুফাসসিলু, তালহা ও নাখাঈ থেকে। নূনসহ হালকা একটি রূপ, আলকামা থেকে। আর ইউফসিলু, কাতাদা ও আবু হাইওয়া থেকে।"
          },
          {
            "en": "Al-Qurtubi also gives the reasoning behind each choice. Those who read it light have in view wa huwa khayru l-fasilin, and He is the best of those who judge between (6:57), and inna yawma l-fasl, the Day of Separation, the phrase that opens 44:40 and 78:17. Those who double it see an act many times repeated, one separation after another. The passive leaves the doer unnamed because He is known; the active returns the verb to Allah; and the nun speaks in the plural of majesty.",
            "bn": "প্রতিটি পাঠের পেছনের যুক্তিও কুরতুবী দেন। যাঁরা হালকা পড়েন, তাঁদের সামনে আছে ওয়া হুয়া খাইরুল ফাসিলীন, তিনিই শ্রেষ্ঠ ফয়সালাকারী (৬:৫৭)। আরও আছে ইন্না ইয়াওমাল ফাসল, ফয়সালার দিন, যে শব্দগুচ্ছ দিয়ে ৪৪:৪০ ও ৭৮:১৭ শুরু হয়। যাঁরা তাশদীদ দেন, তাঁরা দেখেন বারবার ঘটে চলা একটি কাজ, একের পর এক আলাদা করা। কর্মবাচ্য কর্তার নাম নেয় না, কারণ কর্তা জানা। কর্তৃবাচ্য ক্রিয়াটিকে আল্লাহর দিকে ফেরায়। আর নূন সম্মানসূচক বহুবচনে কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, Then Requited",
          "bn": "দেখা, তারপর প্রতিদান"
        },
        "p": [
          {
            "en": "Wallahu bima ta'maluna basir: and Allah sees what you do. At-Tabari expands it: Allah has knowledge and sight of your deeds, O people; nothing of them is hidden from Him, He encompasses them all, and He will requite you for them, good with good and evil with evil, so fear Allah for your own selves and beware of Him. The Muyassar adds words to deeds: nothing of your sayings or your actions is hidden from Him. Ma'arif al-Qur'an: no secret will ever remain hidden from Allah.",
            "bn": "ওয়াল্লাহু বিমা তা'মালূনা বাসীর: তোমরা যা করো, আল্লাহ তা দেখেন। তাবারী কথাটা খুলে বলেন। হে মানুষ, তোমাদের আমল সম্পর্কে আল্লাহ জানেন ও দেখেন। এর কিছুই তাঁর কাছে গোপন নয়, সবই তাঁর আয়ত্তে। তিনি এর প্রতিদান দেবেন: ভালোর বদলে ভালো, মন্দের বদলে মন্দ। তাই নিজেদের ব্যাপারে আল্লাহকে ভয় করো, তাঁর ব্যাপারে সাবধান থাকো। মুয়াসসার আমলের সঙ্গে কথাও যোগ করে: তোমাদের কথা ও কাজের কিছুই তাঁর কাছে লুকানো নয়। মাআরিফুল কুরআনের ভাষায়, কোনো গোপন কথাই আল্লাহর কাছে গোপন থাকবে না।"
          },
          {
            "en": "As-Sa'di ties the closing words back to the warning: because He sees what you do, He warned you against allying with the disbelievers whose alliance harms you. The ending also echoes 60:1, where Allah says He knows best what they concealed and what they declared. A loyalty kept in secret for a family's sake is not secret from Him who will judge it, and the family it was kept for will not answer for it in the believer's place.",
            "bn": "সা'দী শেষ কথাটিকে সতর্কবাণীর সঙ্গে জুড়ে দেন। তিনি তোমাদের কাজ দেখেন বলেই সেই কাফিরদের সঙ্গে বন্ধুত্ব করতে নিষেধ করেছেন, যাদের বন্ধুত্ব তোমাদের ক্ষতি করে। আয়াতের শেষটা ৬০:১ আয়াতের কথাও মনে করিয়ে দেয়। সেখানে আল্লাহ বলেছেন, তোমরা যা গোপন করো আর যা প্রকাশ করো, তা তিনি সবচেয়ে ভালো জানেন। পরিবারের খাতিরে গোপনে রাখা আনুগত্য বিচারকের কাছে গোপন নয়। আর যাদের জন্য তা রাখা হয়েছিল, ঈমানদারের বদলে তারা এর জবাব দেবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Even a Prophet's Daughter",
          "bn": "নবীর মেয়েও নন ব্যতিক্রম"
        },
        "p": [
          {
            "en": "Ibn Kathir's words, even if he is a relative of one of the prophets, have a witness in a sound narration, though not one the commentaries read here attach to this verse. The narration itself sets it at the revealing of 26:214, warn your nearest kinsmen. In it the Prophet ﷺ calls on his tribe, his clan, his aunt and his daughter by name, and tells each that he cannot save them from Allah. It is given below in al-Bukhari's wording, as the English translation renders it.",
            "bn": "ইবন কাসীরের কথা, সে আত্মীয়তা কোনো নবীর সঙ্গে হলেও, এর সমর্থন মেলে একটি সহীহ বর্ণনায়। তবে এখানে পড়া তাফসীরগুলো সে বর্ণনাকে এ আয়াতের সঙ্গে জোড়েনি। বর্ণনাটি নিজেই জানায়, এটি ২৬:২১৪ আয়াত নাজিলের সময়ের কথা: তোমার নিকটতম আত্মীয়দের সতর্ক করো। তাতে নবী ﷺ নাম ধরে ডাকেন নিজের গোত্র, নিজের বংশ, নিজের ফুফু আর নিজের মেয়েকে। প্রত্যেককে জানান, আল্লাহর কাছ থেকে তিনি তাদের বাঁচাতে পারবেন না। নিচে বুখারীর বর্ণনা দেওয়া হলো।"
          },
          {
            "en": "Narrated Abu Huraira: When Allah revealed the Verse: \"Warn your nearest kinsmen,\" Allah's Messenger (ﷺ) got up and said, \"O people of Quraish (or said similar words)! Buy (i.e. save) yourselves (from the Hellfire) as I cannot save you from Allah's Punishment; O Bani `Abd Manaf! I cannot save you from Allah's Punishment, O Safiya, the Aunt of Allah's Messenger (ﷺ)! I cannot save you from Allah's Punishment; O Fatima bint Muhammad! Ask me anything from my wealth, but I cannot save you from Allah's Punishment.\" (Sahih al-Bukhari 2753)",
            "bn": "আবু হুরাইরা (রাঃ) বর্ণনা করেন, আল্লাহ যখন নাজিল করলেন, তোমার নিকটতম আত্মীয়দের সতর্ক করো, তখন রাসূলুল্লাহ ﷺ দাঁড়িয়ে বললেন: হে কুরাইশ সম্প্রদায় (অথবা এরকম কোনো শব্দ বললেন)! তোমরা নিজেদের কিনে নাও, আল্লাহর কাছ থেকে আমি তোমাদের কোনো কাজে আসব না। হে আবদু মানাফের বংশধর! আল্লাহর কাছ থেকে আমি তোমাদের কোনো কাজে আসব না। হে রাসূলুল্লাহর ফুফু সাফিয়্যা! আল্লাহর কাছ থেকে আমি তোমার কোনো কাজে আসব না। হে মুহাম্মাদের মেয়ে ফাতিমা! আমার সম্পদ থেকে যা খুশি চেয়ে নাও, আল্লাহর কাছ থেকে আমি তোমার কোনো কাজে আসব না। (সহীহ বুখারী ২৭৫৩, আমাদের অনুবাদ)"
          }
        ]
      },
      {
        "h": {
          "en": "Kin Still Owed Their Due",
          "bn": "আত্মীয়ের হক তবু বহাল"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse addresses believers at a time of open war with the Makkans who had driven them from their homes, about siding with those enemies against their own community. It describes what it describes and licenses nothing against any living person or community, and it gives no warrant for treating today's neighbours, relatives or fellow citizens of another faith as enemies. Nor does it make love of family a fault. The fault it names is disobeying Allah for the family's sake.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি সেই ঈমানদারদের উদ্দেশে, যারা তখন মক্কাবাসীদের সঙ্গে খোলা যুদ্ধে ছিলেন। এই মক্কাবাসীরাই তাঁদের ঘরবাড়ি থেকে বের করে দিয়েছিল। কথা হচ্ছিল নিজেদের লোকদের বিরুদ্ধে সেই শত্রুদের পক্ষ নেওয়া নিয়ে। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো অনুমতি দেয় না। অন্য ধর্মের প্রতিবেশী, আত্মীয় বা সহনাগরিককে শত্রু ভাবারও কোনো ভিত্তি দেয় না। পরিবারকে ভালোবাসাকেও দোষ বলে না। আয়াত যে দোষের কথা বলে, তা হলো পরিবারের খাতিরে আল্লাহর নাফরমানি।"
          },
          {
            "en": "The surah itself keeps the door open. The next verses, 60:4 to 60:6, hold up Ibrahim (AS) and those with him as a pattern; 60:7 hopes that Allah may yet place affection between the believers and those they had been at enmity with; and 60:8 says Allah does not forbid kindness and justice towards those who did not fight them over religion. Kinship stays a duty. What 60:3 removes is the idea that a relative can carry a person's account before Allah.",
            "bn": "সূরাটি নিজেই দরজা খোলা রাখে। পরের আয়াতগুলো, ৬০:৪ থেকে ৬০:৬, ইবরাহীম (আঃ) ও তাঁর সঙ্গীদের আদর্শ হিসেবে সামনে আনে। ৬০:৭ আয়াত আশা জাগায়, যাদের সঙ্গে শত্রুতা ছিল, আল্লাহ হয়তো তাদের আর ঈমানদারদের মাঝে ভালোবাসা তৈরি করে দেবেন। ৬০:৮ আয়াত বলে, দীনের কারণে যারা যুদ্ধ করেনি, তাদের প্রতি সদাচার ও ন্যায়বিচার করতে আল্লাহ নিষেধ করেন না। আত্মীয়তার হক তাই বহাল থাকে। ৬০:৩ আয়াত শুধু এই ধারণাটা সরিয়ে দেয় যে, আল্লাহর সামনে কোনো আত্মীয় অন্যের হিসাবের বোঝা বইতে পারবে।"
          }
        ]
      }
    ]
  },
  "60:4": {
    "sections": [
      {
        "h": {
          "en": "A Model Set After a Warning",
          "bn": "সতর্কবাণীর পরে এক আদর্শ"
        },
        "p": [
          {
            "en": "Qad kanat lakum uswatun hasanatun fi Ibrahim: there has already been for you an excellent model in Ibrahim. Al-Qurtubi ties it to the surah's opening ban: when Allah forbade alliance with the disbelievers, He told the story of Ibrahim (AS), part of whose way was to declare himself free of the disbelievers. Ibn Kathir: it is addressed to believers commanded to break with the disbelievers. Al-Baghawi names the addressees: Hatib and the believers.",
            "bn": "কাদ কানাত লাকুম উসওয়াতুন হাসানাতুন ফী ইবরাহীম: ইবরাহীমের মধ্যে তোমাদের জন্য আগেই এক উত্তম আদর্শ রয়েছে। কুরতুবী একে জুড়ে দেন সূরার শুরুর নিষেধের সঙ্গে। কাফিরদের সঙ্গে মিত্রতা নিষেধ করার পর আল্লাহ ইবরাহীম (আঃ)-এর কাহিনি আনলেন, কারণ কাফিরদের থেকে সম্পর্কচ্ছেদ ঘোষণা ছিল তাঁর চলার পথের অংশ। ইবন কাসীরের মতে সম্বোধন সেই ঈমানদারদের প্রতি, যাদের কাফিরদের সঙ্গে সম্পর্ক ছিন্ন করার আদেশ দেওয়া হয়েছিল। বাগাভী নাম ধরে বলেন: হাতিব আর অন্য ঈমানদাররা।"
          },
          {
            "en": "Uswa is what a person takes as a pattern to follow. Al-Qurtubi likens it to qudwa, an example, and notes that it is read both iswa and uswa, two dialect forms, with 'Asim reading the damma. As-Sa'di adds why Ibrahim in particular: the believers had already been commanded to follow the way of Ibrahim, upright in faith. He calls it a sound example whose following benefits you.",
            "bn": "উসওয়া হলো এমন কিছু, যাকে মানুষ অনুসরণের নমুনা হিসেবে নেয়। কুরতুবী একে কুদওয়া, অর্থাৎ আদর্শের সঙ্গে তুলনা করেন। তিনি জানান, শব্দটি ইসওয়া ও উসওয়া দুভাবেই পড়া হয়, দুটোই আরবদের দুই উপভাষা, আর আসিম পড়েছেন পেশ দিয়ে। সা'দী বলেন, বিশেষ করে ইবরাহীম কেন। ঈমানদারদের আগেই আদেশ দেওয়া হয়েছিল একনিষ্ঠ ইবরাহীমের মিল্লাত অনুসরণ করতে। তাঁর ভাষায় এ এক নেক আদর্শ, যার অনুসরণ তোমাদের উপকারে আসবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Were Those With Him?",
          "bn": "তাঁর সঙ্গে ছিলেন কারা?"
        },
        "p": [
          {
            "en": "Wa-lladhina ma'ahu: and those with him. Most of the commentators fetched here take them to be the believers who followed Ibrahim. Ibn Kathir says his followers who believed with him; al-Baghawi says the people of faith; al-Muyassar and as-Sa'di say those with him from the believers; and al-Qurtubi, giving it as the meaning, says the companions of Ibrahim from among the believers. On this reading the model is a small community, not one man alone.",
            "bn": "ওয়াল্লাযীনা মাআহু: আর যারা তাঁর সঙ্গে ছিল। এখানে যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগ বলে, এরা ইবরাহীম (আঃ)-এর অনুসারী ঈমানদাররা। ইবন কাসীর বলেন, তাঁর সেই অনুসারীরা যারা তাঁর সঙ্গে ঈমান এনেছিল। বাগাভী বলেন, ঈমানওয়ালা লোকেরা। মুয়াসসার আর সা'দী বলেন, তাঁর সঙ্গী মুমিনরা। কুরতুবীও অর্থ হিসেবে এটাই দেন: ইবরাহীমের ঈমানদার সাথীরা। এ পাঠে আদর্শটা একা একজন মানুষ নয়, ছোট্ট এক জামাআত।"
          },
          {
            "en": "Ibn Zayd read it differently: those with him were the prophets. At-Tabari relays his words and writes his own gloss in the same line, \"and those with him of the prophets of Allah\", and he later describes the closing prayer as said by Ibrahim and His prophets. Al-Qurtubi records Ibn Zayd's view after the first. So there are two readings on the record, the believers who followed him and the prophets, and the fetched texts give no way to settle between them.",
            "bn": "ইবন যায়দ অন্যভাবে পড়েছেন: তাঁর সঙ্গে যারা, তারা নবীগণ। তাবারী তাঁর কথা উদ্ধৃত করেন, আর নিজের ব্যাখ্যাও লেখেন একই সুরে: আর তাঁর সঙ্গে থাকা আল্লাহর নবীগণ। শেষের দোয়াটিকেও তিনি পরে বলেন ইবরাহীম ও আল্লাহর নবীদের কথা। কুরতুবী প্রথম মতের পর ইবন যায়দের মতটিও উল্লেখ করেন। ফলে দুটি পাঠ রয়ে গেল: তাঁর অনুসারী মুমিনরা, অথবা নবীগণ। যে লেখাগুলো দেখা হয়েছে, তাতে এর কোনোটিকে চূড়ান্ত করার উপায় নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Free of You and Your Gods",
          "bn": "তোমাদের ও তোমাদের উপাস্যদের থেকে মুক্ত"
        },
        "p": [
          {
            "en": "Idh qalu li-qawmihim inna bura'u minkum: when they said to their people, we are free of you. Bura'u is the plural of bari', clear of something, as al-Qurtubi and al-Baghawi both note; al-Qurtubi also lists several variant readings of the word's form. Ibn Kathir puts it as we have disowned you. The disowning has two objects, the people and wa-mimma ta'buduna min duni-llah, what they worship besides Allah. At-Tabari names these as the gods and rivals they set up; al-Qurtubi says the idols.",
            "bn": "ইয কালূ লিকাওমিহিম ইন্না বুরাআউ মিনকুম: যখন তাঁরা তাঁদের কওমকে বললেন, তোমাদের থেকে আমরা মুক্ত। কুরতুবী ও বাগাভী দুজনেই জানান, বুরাআ শব্দটি বারী-এর বহুবচন, যার অর্থ কোনো কিছু থেকে দায়মুক্ত। শব্দটির গঠনে আরও কয়েকটি ভিন্ন কিরাআতও কুরতুবী উল্লেখ করেন। ইবন কাসীর বলেন, আমরা তোমাদের থেকে সম্পর্ক ছিন্ন করলাম। এ ঘোষণার লক্ষ্য দুটি: কওম নিজে, আর ওয়া মিম্মা তা'বুদূনা মিন দূনিল্লাহ, আল্লাহকে ছেড়ে তারা যাদের ইবাদত করে। তাবারী এদের বলেন উপাস্য আর শরিক, কুরতুবী বলেন মূর্তি।"
          },
          {
            "en": "Kafarna bikum: we have disbelieved in you, or we reject you. The commentators unpack it in different ways. Ibn Kathir says we reject your religion and your way. Al-Qurtubi gives two glosses: what you believe in of idols, and, introduced as \"it is said\", your deeds, which we call false and deny that you are on the truth. At-Tabari says we deny what you were upon of disbelief in Allah and deny that your worship of others is true; al-Baghawi says we deny your religion.",
            "bn": "কাফারনা বিকুম: আমরা তোমাদের অস্বীকার করলাম। তাফসীরকারেরা কথাটি খুলে বলেন ভিন্ন ভিন্নভাবে। ইবন কাসীর বলেন, তোমাদের দ্বীন আর তোমাদের পথ আমরা প্রত্যাখ্যান করলাম। কুরতুবী দুটি ব্যাখ্যা দেন। একটি হলো, তোমরা যে মূর্তিগুলোর উপর ঈমান এনেছ। আরেকটি তিনি আনেন 'বলা হয়' দিয়ে: তোমাদের কাজকর্ম, যা আমরা মিথ্যা বলি, আর তোমরা সত্যের উপর আছ এ দাবি মানি না। তাবারী বলেন, আল্লাহর সঙ্গে তোমাদের কুফর আমরা মানি না, আর তোমাদের অন্যের ইবাদত সত্য বলে স্বীকার করি না। বাগাভী বলেন, তোমাদের দ্বীন আমরা অস্বীকার করি।"
          }
        ]
      },
      {
        "h": {
          "en": "Forever, Until You Believe",
          "bn": "চিরকাল, যতক্ষণ না ঈমান আনো"
        },
        "p": [
          {
            "en": "Wa-bada baynana wa-baynakumu l-'adawatu wa-l-baghda'u: and there has appeared between us and you enmity and hatred. As-Sa'di separates the two words. Baghda' is hatred in the hearts and the loss of affection there; 'adawa is enmity shown in the body, in action. Bada means it became plain and open, and as-Sa'di calls this the fullest possible declaration of their enmity. At-Tabari adds that there was now no reconciliation between them and no truce. This is a line drawn in public.",
            "bn": "ওয়া বাদা বাইনানা ওয়া বাইনাকুমুল আদাওয়াতু ওয়াল বাগদাউ: আমাদের আর তোমাদের মাঝে প্রকাশ পেল শত্রুতা ও বিদ্বেষ। সা'দী শব্দ দুটিকে আলাদা করেন। বাগদা হলো অন্তরের বিদ্বেষ, যেখানে ভালোবাসা আর অবশিষ্ট থাকে না। আদাওয়া হলো দেহে, অর্থাৎ কাজে প্রকাশিত শত্রুতা। বাদা মানে স্পষ্ট হয়ে প্রকাশ পেল, আর সা'দীর ভাষায় এটা ছিল শত্রুতার চূড়ান্ত খোলাখুলি ঘোষণা। তাবারী যোগ করেন, এখন তাদের মাঝে না আছে সন্ধি, না কোনো ছাড়। এ এক প্রকাশ্যে টানা সীমারেখা।"
          },
          {
            "en": "Then comes abadan, forever, and at once hatta tu'minu bi-llahi wahdah, until you believe in Allah alone. The commentators read the forever through the until. Ibn Kathir: from now on, and as long as you remain on your disbelief, we disown you. Al-Muyassar and al-Qurtubi: as long as you remain on your disbelief. As-Sa'di says the enmity has no fixed term only so long as they persist in their disbelief. Forever here is the length of a condition, not of a person's life.",
            "bn": "তারপর আসে আবাদান, চিরকাল, আর সঙ্গে সঙ্গেই হাত্তা তু'মিনূ বিল্লাহি ওয়াহদাহ, যতক্ষণ না তোমরা এক আল্লাহর উপর ঈমান আনো। তাফসীরকারেরা চিরকাল শব্দটিকে পড়েন এই যতক্ষণ না-র আলোয়। ইবন কাসীর বলেন, এখন থেকে, আর যতদিন তোমরা কুফরের উপর থাকবে, আমরা তোমাদের থেকে সম্পর্কহীন। মুয়াসসার ও কুরতুবীও বলেন, যতদিন তোমরা কুফরে অটল থাকো। সা'দী বলেন, এ শত্রুতার কোনো সময়সীমা নেই, তবে কেবল ততদিন, যতদিন তারা কুফরে লেগে থাকে। এখানে চিরকাল মানে একটি অবস্থার মেয়াদ, কোনো মানুষের আয়ুর নয়।"
          },
          {
            "en": "And when the condition ends, the enmity ends with it. Al-Qurtubi says that then the hostility turns into walaya, loyal friendship. As-Sa'di says that if they believe in Allah alone, the enmity and hatred disappear and turn into affection and walaya. Ibn Kathir spells out what believing means here: to single Allah out, worship Him alone and cast off the idols and rivals worshipped beside Him. The door is never closed. The surah itself, at 60:7, will speak of the hope that Allah may yet place affection where there was enmity.",
            "bn": "আর অবস্থাটা শেষ হলে শত্রুতাও শেষ। কুরতুবী বলেন, তখন বৈরিতা বদলে যায় ওয়ালায়, অর্থাৎ আন্তরিক বন্ধুত্বে। সা'দী বলেন, তারা যদি এক আল্লাহর উপর ঈমান আনে, শত্রুতা ও বিদ্বেষ মুছে যায়, তার জায়গা নেয় ভালোবাসা আর ওয়ালা। এখানে ঈমান আনা মানে কী, ইবন কাসীর খুলে বলেন: আল্লাহকে এক বলে মানা, শুধু তাঁরই ইবাদত করা, আর তাঁর পাশে যেসব মূর্তি ও শরিকের পূজা হয় সেগুলো ছুড়ে ফেলা। দরজা কখনো বন্ধ নয়। সূরাটি নিজেই ৬০:৭ আয়াতে আশার কথা বলবে, হয়তো আল্লাহ শত্রুতার জায়গায় ভালোবাসা বসিয়ে দেবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Word Not Copied",
          "bn": "যে একটি কথা অনুসরণের নয়"
        },
        "p": [
          {
            "en": "Illa qawla Ibrahima li-abihi la-astaghfiranna lak: except the saying of Ibrahim to his father, I will surely ask forgiveness for you. Every commentator fetched here gives the same first reading of what it means for the reader: do not take his asking forgiveness for his father as a precedent for asking forgiveness for idolaters. Ibn Kathir reports this from Ibn 'Abbas, Mujahid, Qatada, Muqatil, ad-Dahhak and others. At-Tabari gives it as his own reading, and al-Muyassar says the asking of forgiveness is not part of what is to be followed.",
            "bn": "ইল্লা কাওলা ইবরাহীমা লিআবীহি লাআসতাগফিরান্না লাক: তবে পিতাকে বলা ইবরাহীমের এ কথা বাদে যে, আমি অবশ্যই তোমার জন্য ক্ষমা চাইব। পাঠকের জন্য এর অর্থ কী, এখানে দেখা প্রত্যেক তাফসীর প্রথমে একই কথা বলে: পিতার জন্য তাঁর ক্ষমা চাওয়াকে মুশরিকদের জন্য ক্ষমা চাওয়ার নজির বানিও না। ইবন কাসীর এ কথা বর্ণনা করেন ইবন আব্বাস, মুজাহিদ, কাতাদা, মুকাতিল, দাহহাক ও আরও অনেকের সূত্রে। তাবারী একে নিজের ব্যাখ্যা হিসেবেই দেন। মুয়াসসার বলেন, ক্ষমা চাওয়ার ব্যাপারটি অনুসরণের আওতায় পড়ে না।"
          },
          {
            "en": "At-Tabari brings the early voices by name. Mujahid: they were forbidden to follow Ibrahim's asking forgiveness for his father and so ask forgiveness for the idolaters; and in another chain, there is a model in all his affairs except the asking of forgiveness for his father. Qatada: follow him in everything except his saying to his father, I will ask forgiveness for you, for that came from a promise he had made him. Ibn Zayd: you have no model in this. Everything else in his stand remains a model.",
            "bn": "প্রথম যুগের কণ্ঠগুলো তাবারী নাম ধরে আনেন। মুজাহিদ বলেন, পিতার জন্য ইবরাহীমের ক্ষমা চাওয়ার অনুসরণ করে মুশরিকদের জন্য ক্ষমা চাইতে তাদের নিষেধ করা হয়েছে। আরেক সনদে তিনিই বলেন, তাঁর সব কাজে আদর্শ আছে, কেবল পিতার জন্য ক্ষমা চাওয়া ছাড়া। কাতাদা বলেন, সবকিছুতে তাঁর অনুসরণ কর, শুধু পিতাকে বলা এ কথাটি ছাড়া, কারণ তা ছিল তাঁর দেওয়া এক প্রতিশ্রুতি থেকে। ইবন যায়দ বলেন, এতে তোমাদের জন্য কোনো আদর্শ নেই। ইবরাহীম (আঃ)-এর অবস্থানের বাকি সবটুকু আদর্শই থেকে যায়।"
          },
          {
            "en": "At-Tabari, al-Muyassar and Ibn Kathir give the same reason: it came from a promise Ibrahim had made his father, before it became clear to him that his father was an enemy of Allah; once it became clear, he declared himself free of him. That is the wording of 9:114. Ibn Kathir adds the occasion as he reports it: some believers were praying for fathers who had died as idolaters, saying that Ibrahim used to ask forgiveness for his father, and Allah sent down 9:113 and 9:114. As-Sa'di adds that Allah Himself stated Ibrahim's excuse in that passage.",
            "bn": "তাবারী, মুয়াসসার ও ইবন কাসীর একই কারণ বলেন। এটা ছিল পিতাকে দেওয়া ইবরাহীম (আঃ)-এর এক প্রতিশ্রুতি থেকে, যখনও তাঁর কাছে স্পষ্ট হয়নি যে পিতা আল্লাহর শত্রু। স্পষ্ট হওয়ার পর তিনি তার থেকে সম্পর্কমুক্ত হলেন। ৯:১১৪ আয়াতের ভাষাও এটাই। ইবন কাসীর এর প্রেক্ষাপটও জানান। কিছু ঈমানদার মুশরিক অবস্থায় মারা যাওয়া পিতাদের জন্য দোয়া করতেন, আর বলতেন, ইবরাহীমও তো পিতার জন্য ক্ষমা চাইতেন। তখন আল্লাহ নাযিল করলেন ৯:১১৩ ও ৯:১১৪। সা'দী যোগ করেন, ইবরাহীমের ওযর আল্লাহ নিজেই সেখানে বলে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Exception Is Built",
          "bn": "ব্যতিক্রমের গঠন কেমন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further ways of reading the exception, each introduced as \"it is said\". In the first, Ibrahim cut himself off from his people except in asking forgiveness for his father, and Allah then made his excuse plain in Surat at-Tawba. In the second, the exception is disconnected, meaning but: Ibrahim said it only because he thought his father had become Muslim, and when it became clear that he had not, he declared himself free of him. On this reading, al-Qurtubi says, it is permitted to ask forgiveness for someone thought to have become Muslim.",
            "bn": "ব্যতিক্রমটিকে পড়ার আরও দুটি ধরন কুরতুবী উল্লেখ করেন, দুটোই 'বলা হয়' দিয়ে। প্রথমটিতে, ইবরাহীম (আঃ) নিজের কওম থেকে বিচ্ছিন্ন হয়ে দূরে সরে গিয়েছিলেন, কেবল পিতার জন্য ক্ষমা চাওয়ার ব্যাপারটি বাদে। পরে সূরা তাওবায় আল্লাহ তাঁর ওযর স্পষ্ট করে দেন। দ্বিতীয়টিতে ব্যতিক্রমটি বিচ্ছিন্ন, অর্থাৎ 'তবে' অর্থে। ইবরাহীম কথাটি বলেছিলেন শুধু এ কারণে যে তিনি ভেবেছিলেন পিতা মুসলিম হয়েছে। যখন স্পষ্ট হলো যে হয়নি, তিনি তার থেকে সম্পর্কমুক্ত হলেন। কুরতুবী বলেন, এ পাঠ অনুযায়ী যাকে মুসলিম হয়েছে বলে ধারণা হয়, তার জন্য ক্ষমা চাওয়া জায়েয।"
          },
          {
            "en": "He then turns it back on the reader: you have found no such ground, so why take them as allies? Ma'arif al-Qur'an reproduces this disconnected reading from al-Qurtubi and gives, alongside it, the reading that the prayer came before the prohibition was revealed. Al-Qurtubi also draws two wider points. The verse is a text commanding the believers to follow Ibrahim in his conduct, which he takes to support the principle that the law of those before us is law for us in what Allah and His Messenger have reported. And it shows the rank of our Prophet ﷺ.",
            "bn": "তারপর তিনি কথাটা পাঠকের দিকে ফেরান: তোমরা তো এমন কোনো ধারণার ভিত্তি পাওনি, তবে কেন তাদের বন্ধু বানাও? মাআরিফুল কুরআন কুরতুবী থেকে এই বিচ্ছিন্ন-ব্যতিক্রমের পাঠটি নেয়, আর পাশাপাশি আরেকটি ব্যাখ্যা দেয়: নিষেধাজ্ঞা নাযিল হওয়ার আগেই তিনি দোয়া করেছিলেন। কুরতুবী আরও দুটি বড় কথা টানেন। আয়াতটি ইবরাহীম (আঃ)-এর কাজের অনুসরণের স্পষ্ট আদেশ। তাঁর মতে এটা সেই নীতিকে সমর্থন করে যে, আল্লাহ ও তাঁর রসূল যা জানিয়েছেন, সে ব্যাপারে আগের উম্মতদের শরীয়ত আমাদেরও শরীয়ত। আর এতে ফুটে ওঠে আমাদের নবী ﷺ-এর মর্যাদা।"
          },
          {
            "en": "When Allah commanded following our Prophet ﷺ, al-Qurtubi says, the command was unrestricted, as in 59:7, what the Messenger gives you, take it; when He commanded following Ibrahim (AS), He made an exception of some of his acts. The verse goes on, in Ibrahim's words: wa ma amliku laka mina-llahi min shay', and I have no power to do anything for you against Allah. At-Tabari, al-Baghawi and al-Qurtubi read it the same way: I cannot avert from you anything of Allah's punishment, which at-Tabari ties to the father's disbelief and the other two to his associating others with Allah.",
            "bn": "কুরতুবী বলেন, আমাদের নবী ﷺ-এর অনুসরণের আদেশ আল্লাহ দিয়েছেন শর্তহীনভাবে, যেমন ৫৯:৭ আয়াতে: রসূল তোমাদের যা দেন তা গ্রহণ কর। আর ইবরাহীম (আঃ)-এর অনুসরণের আদেশ দেওয়ার সময় তাঁর কিছু কাজকে ব্যতিক্রম রেখেছেন। আয়াত এগিয়ে চলে, তখনও পিতার প্রতি ইবরাহীমের কথায়: ওয়া মা আমলিকু লাকা মিনাল্লাহি মিন শাই, আল্লাহর কাছ থেকে তোমার জন্য কিছুই করার ক্ষমতা আমার নেই। তাবারী, বাগাভী ও কুরতুবী একইভাবে পড়েন: আল্লাহর শাস্তির কিছুই আমি তোমার থেকে ঠেকাতে পারব না। তাবারী এ শাস্তিকে বাঁধেন পিতার কুফরের সঙ্গে, অন্য দুজন আল্লাহর সঙ্গে তার শরিক করার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reliance, Return, Destination",
          "bn": "ভরসা, ফেরা, গন্তব্য"
        },
        "p": [
          {
            "en": "Rabbana 'alayka tawakkalna wa ilayka anabna wa ilayka l-masir: our Lord, upon You we have relied, to You we have turned, and to You is the destination. Al-Baghawi says Ibrahim and the believers with him say it; al-Qurtubi calls it the prayer of Ibrahim and his companions; Ibn Kathir says they said it when they parted from their people, turning to Allah in humble entreaty; at-Tabari reports it as the words of Ibrahim and His prophets. Al-Qurtubi also records, as \"it is said\", that Allah taught the believers to say it.",
            "bn": "রাব্বানা আলাইকা তাওয়াক্কালনা ওয়া ইলাইকা আনাবনা ওয়া ইলাইকাল মাসীর: হে আমাদের রব, তোমারই উপর আমরা ভরসা করেছি, তোমারই দিকে ফিরেছি, আর তোমারই কাছে প্রত্যাবর্তন। বাগাভী বলেন, ইবরাহীম (আঃ) আর তাঁর সঙ্গী মুমিনরা এ কথা বলেন। কুরতুবী একে বলেন ইবরাহীম ও তাঁর সাথীদের দোয়া। ইবন কাসীর বলেন, কওম থেকে আলাদা হওয়ার সময় বিনয়ের সঙ্গে আল্লাহর দিকে ফিরে তাঁরা এ কথা বলেছিলেন। তাবারী বলেন, এটা ইবরাহীম ও আল্লাহর নবীদের কথা। কুরতুবী 'বলা হয়' দিয়ে আরেকটি মতও আনেন: আল্লাহ ঈমানদারদের এ কথা বলতে শিখিয়েছেন।"
          },
          {
            "en": "On that second reading, al-Qurtubi says, the sense is: declare yourselves free of the disbelievers, rely on Allah, and say, our Lord, upon You we have relied. Tawakkalna: Ibn Kathir says we have relied on You in every matter and handed our affairs over to You; al-Qurtubi and al-Muyassar say we have depended on You; as-Sa'di says relying on Him to bring what benefits us and to keep away what harms us. A break with one's people leaves a gap, and the prayer names the only one who can fill it.",
            "bn": "কুরতুবী বলেন, এ দ্বিতীয় পাঠে অর্থ দাঁড়ায়: কাফিরদের থেকে সম্পর্কমুক্ত হও, আল্লাহর উপর ভরসা কর, আর বলো, হে আমাদের রব, তোমারই উপর আমরা ভরসা করেছি। তাওয়াক্কালনা প্রসঙ্গে ইবন কাসীর বলেন, সব বিষয়ে তোমার উপর ভরসা করেছি, আমাদের সব কাজ তোমার হাতে সঁপে দিয়েছি। কুরতুবী ও মুয়াসসার বলেন, তোমার উপর নির্ভর করেছি। সা'দী বলেন, উপকার আনা আর ক্ষতি ঠেকানো, দুটোতেই তাঁর উপর নির্ভর করা। নিজের লোকদের ছেড়ে আসা একটা শূন্যতা রেখে যায়। দোয়াটি জানিয়ে দেয়, সে শূন্যতা কে পূরণ করতে পারেন।"
          },
          {
            "en": "Anabna, we have turned: at-Tabari says we have returned in repentance from what You dislike to what You love and are pleased with; al-Muyassar says we have returned in repentance; as-Sa'di says we have returned to Your obedience and good pleasure. Al-masir, the destination, is the return to Allah in the Hereafter, which at-Tabari describes as the Day He raises us from our graves. As-Sa'di notes that in this prayer they also admitted their weakness and shortcoming. The prayer continues in 60:5, and 60:6 repeats that there is an excellent model in them.",
            "bn": "আনাবনা, আমরা ফিরেছি। তাবারী বলেন, তুমি যা অপছন্দ কর তা থেকে তওবা করে ফিরে এসেছি তোমার পছন্দ আর সন্তুষ্টির দিকে। মুয়াসসার বলেন, তওবা করে তোমার দিকে ফিরেছি। সা'দী বলেন, তোমার আনুগত্য আর সন্তুষ্টির দিকে ফিরেছি। আল মাসীর, অর্থাৎ গন্তব্য, হলো আখিরাতে আল্লাহর কাছে ফিরে যাওয়া। তাবারীর ভাষায়, সেই দিন যখন তিনি আমাদের কবর থেকে ওঠাবেন। সা'দী লক্ষ করেন, এ দোয়ায় তাঁরা নিজেদের অক্ষমতা আর ত্রুটিও স্বীকার করেছেন। দোয়াটি চলতে থাকে ৬০:৫ আয়াতে, আর ৬০:৬ আয়াত আবার বলে, তাঁদের মধ্যে রয়েছে উত্তম আদর্শ।"
          }
        ]
      },
      {
        "h": {
          "en": "Where This Verse Stops",
          "bn": "আয়াতের সীমানা কোথায়"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. Two limits need saying plainly. First, the verse describes what Ibrahim (AS) and those with him said to their own idol-worshipping people, in their time. It is not a label to be fixed on anyone's neighbours today, and it licenses nothing against any living person or community. Second, Ibn Kathir, at-Tabari, al-Qurtubi, al-Muyassar and as-Sa'di all tie the enmity to a condition: as long as they remain on shirk, and until they believe. A reading that drops the condition is not the verse's reading.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। দুটি সীমা সোজাসুজি বলা দরকার। প্রথমত, আয়াতটি বর্ণনা করে ইবরাহীম (আঃ) ও তাঁর সঙ্গীরা নিজেদের যুগে নিজেদের মূর্তিপূজারী কওমকে কী বলেছিলেন। আজকের কারও প্রতিবেশীর গায়ে লাগানোর মতো কোনো তকমা এটা নয়, আর জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এ আয়াত দেয় না। দ্বিতীয়ত, ইবন কাসীর, তাবারী, কুরতুবী, মুয়াসসার ও সা'দী সবাই শত্রুতাকে একটি শর্তে বেঁধেছেন: যতদিন তারা শিরকে থাকে, যতক্ষণ না ঈমান আনে। শর্ত বাদ দিয়ে পড়লে সেটা আর আয়াতের পাঠ থাকে না।"
          },
          {
            "en": "The surah itself draws the boundary a few verses later. At 60:8 it says that Allah does not forbid kindness and justice toward those who have not fought the believers over religion or driven them from their homes, so the declaration here cannot be read as hostility toward everyone outside the faith. What the verse asks of a believer is clarity about worship, a heart that would welcome the other's turning, and a reliance placed in Allah alone. Ibrahim's firmness and his prayer belong together, and the model is both.",
            "bn": "সূরাটি নিজেই কয়েক আয়াত পরে সীমারেখা টেনে দেয়। ৬০:৮ আয়াত বলে, দ্বীনের কারণে যারা ঈমানদারদের সঙ্গে যুদ্ধ করেনি আর তাদের ঘর থেকে বের করে দেয়নি, তাদের প্রতি সদ্ব্যবহার আর ইনসাফ করতে আল্লাহ নিষেধ করেন না। তাই এখানকার ঘোষণাকে দ্বীনের বাইরের সবার প্রতি বৈরিতা হিসেবে পড়া যায় না। আয়াতটি একজন মুমিনের কাছে চায় ইবাদতের ব্যাপারে স্পষ্টতা, অন্যের ফিরে আসাকে স্বাগত জানানোর মতো হৃদয়, আর শুধু আল্লাহর উপর ভরসা। ইবরাহীম (আঃ)-এর দৃঢ়তা আর তাঁর দোয়া একসঙ্গে চলে। আদর্শ দুটোই।"
          }
        ]
      }
    ]
  },
  "60:5": {
    "sections": [
      {
        "h": {
          "en": "When Reliance Turns to Asking",
          "bn": "ভরসার পর এবার চাওয়া"
        },
        "p": [
          {
            "en": "Rabbana la taj'alna fitnatan li-lladhina kafaru wa-ghfir lana rabbana: our Lord, do not make us a trial for those who disbelieve, and forgive us, our Lord. At-Tabari introduces the words as a report of what Ibrahim (AS), the close friend of Allah, and those with him said. They carry straight on from the end of 60:4, where the same speakers say that they rely on Allah, that they have turned to Him and that the return is to Him. Who those companions were is discussed there. Here the declaring is over and the asking begins.",
            "bn": "রাব্বানা লা তাজআলনা ফিতনাতাল লিল্লাযীনা কাফারূ ওয়াগফির লানা রাব্বানা: হে আমাদের রব, যারা কুফরি করে আমাদেরকে তাদের জন্য ফিতনা বানিয়ো না, আর আমাদের মাফ করো, হে আমাদের রব। তাবারী কথাগুলো আনেন আল্লাহর খলীল ইবরাহীম (আঃ) ও তাঁর সঙ্গীদের উক্তি হিসেবে। ৬০:৪ আয়াতের শেষ থেকেই কথা এগিয়ে চলে। সেখানে এই মানুষগুলোই বলেন, তাঁদের ভরসা আল্লাহর উপর, তাঁরা তাঁরই দিকে ফিরেছেন, আর ফিরে যাওয়াও তাঁরই কাছে। সঙ্গীরা কারা, সে আলোচনা ওই আয়াতে আছে। এখানে ঘোষণা শেষ, চাওয়া শুরু।"
          },
          {
            "en": "The verse is thirteen words in Arabic. It makes two requests, one about the disbelievers and one about the speakers themselves, calls on the Lord twice, and closes on two of His names. Its place in the surah gives the first request its weight. In 60:2 the believers were told what their opponents would do if they gained the upper hand: stretch out hands and tongues with harm, and wish that they would disbelieve. Here a people facing opposition of their own put the matter before Allah. That link rests on the surah's order; the commentaries read here do not spell it out.",
            "bn": "আরবিতে আয়াতটি তেরো শব্দের। এতে দুটি চাওয়া আছে। একটি কাফিরদের নিয়ে, অন্যটি যাঁরা দোয়া করছেন তাঁদের নিজেদের নিয়ে। রবকে ডাকা হয়েছে দুবার, আর শেষ হয়েছে তাঁর দুটি নামে। সূরায় আয়াতটির জায়গা দেখলে প্রথম চাওয়ার ওজন বোঝা যায়। ৬০:২ আয়াতে ঈমানদারদের জানানো হয়েছে, বিরোধীরা তাঁদের কাবু করতে পারলে কী করবে: ক্ষতি করতে হাত ও জিহ্বা বাড়াবে, আর চাইবে তাঁরাও কুফরি করুন। এখানে আরেক দল মানুষ নিজেদের বিরোধীদের সামনে দাঁড়িয়ে ব্যাপারটা আল্লাহর কাছে তুলে দেন। এই যোগসূত্র সূরার বিন্যাস থেকে নেওয়া। এখানে পড়া তাফসীরগুলো কথাটা খুলে বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Winning Mistaken for Truth",
          "bn": "জয়কে সত্য ভেবে বসা"
        },
        "p": [
          {
            "en": "At-Tabari glosses the first request in his own words: do not make us a fitna for those who denied Your oneness and worshipped others, by giving them power over us, so that they see themselves as on the truth and us as on falsehood. The trial here falls on the other side: the believers would suffer the defeat, but the people misled by it would be the ones who won. The reflection on 10:85 follows the same fear among the people of Musa (AS) under Pharaoh. Here at-Tabari names the opponents by their denial of Allah's oneness and their worship of others, the very matter of the break in 60:4.",
            "bn": "প্রথম চাওয়াটি তাবারী নিজের ভাষায় খুলে বলেন: যারা তোমার একত্ব অস্বীকার করেছে আর অন্যের ইবাদত করেছে, তাদেরকে আমাদের উপর ক্ষমতা দিয়ে আমাদেরকে তাদের জন্য ফিতনা বানিয়ো না। তাহলে তারা দেখবে, তারা হকের উপর আর আমরা বাতিলের উপর। ফিতনাটা এখানে পড়ে অন্য পক্ষের উপর। হার হতো ঈমানদারদের, কিন্তু সেই হার দেখে বিভ্রান্ত হতো যারা জিতেছে তারা। ফিরআউনের অধীনে মূসা (আঃ)-এর লোকদের এই একই ভয়ের কথা আছে ১০:৮৫ আয়াতের ভাবনায়। এখানে তাবারী বিরোধীদের পরিচয় দেন আল্লাহর একত্ব অস্বীকার আর অন্যের ইবাদত দিয়ে। ৬০:৪ আয়াতে সম্পর্কচ্ছেদের কারণও ছিল ঠিক এটাই।"
          },
          {
            "en": "Others say it more briefly. At-Tabari relays from Qatada: do not let them prevail over us, so that they are tempted by it, thinking that they prevailed over us only because of some truth they are on. Al-Baghawi quotes az-Zajjaj to the same effect. Al-Qurtubi puts this sense first: do not let our enemy prevail over us, so that they suppose they are on the truth and are tempted by that. Ibn Kathir, after quoting Qatada, notes that this is the view Ibn Jarir, that is at-Tabari, chose.",
            "bn": "অন্যরা কথাটা বলেন আরও সংক্ষেপে। তাবারী কাতাদা থেকে আনেন: তাদেরকে আমাদের উপর জয়ী কোরো না, তাহলে তারা এতে ফিতনায় পড়বে। ভাববে, তারা কোনো হকের উপর আছে বলেই আমাদের উপর জয়ী হয়েছে। বাগাভী যাজ্জাজ থেকে একই মর্মের কথা আনেন। কুরতুবী এই অর্থটাই আগে রাখেন: আমাদের শত্রুকে আমাদের উপর জয়ী কোরো না, তাহলে তারা নিজেদের হকের উপর ভাববে আর তাতে ফিতনায় পড়বে। কাতাদার কথা এনে ইবন কাসীর জানান, ইবন জারীর, অর্থাৎ তাবারী, এ মতটিই বেছে নিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Trial Would It Be?",
          "bn": "ফিতনায় পড়ত কারা?"
        },
        "p": [
          {
            "en": "A second reading turns the trial round. At-Tabari relays from Ibn 'Abbas (RA): la tusallithum 'alayna fa-yaftinuna, do not give them power over us, so that they put us to trial. Ibn Kathir cites it too, through 'Ali ibn Abi Talha. Now the people in danger are the believers. Al-Qurtubi records this sense second, under the words it is said, and adds to it: so that they put us to trial and torment us. Al-Muyassar names what would be at stake: so that they turn us away from our religion.",
            "bn": "দ্বিতীয় একটি ব্যাখ্যায় ফিতনার দিকটা উল্টে যায়। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন: লা তুসাল্লিতহুম আলাইনা ফাইয়াফতিনূনা, তাদেরকে আমাদের উপর ক্ষমতা দিয়ো না, তাহলে তারা আমাদের ফিতনায় ফেলবে। ইবন কাসীরও এটি আনেন, আলী ইবন আবী তালহার সূত্রে। এবার বিপদে আছেন ঈমানদাররা নিজেরাই। কুরতুবী এ অর্থ রাখেন দ্বিতীয় স্থানে, 'বলা হয়' কথাটি দিয়ে, আর একটু যোগ করেন: তারা আমাদের ফিতনায় ফেলবে ও শাস্তি দেবে। কী হারানোর ভয়, তা বলে দেয় মুয়াসসার: তারা আমাদেরকে দ্বীন থেকে সরিয়ে দেবে।"
          },
          {
            "en": "At-Tabari sets this saying beside those of Mujahid and Qatada, under the remark that the people of interpretation said the like of what he had said, and he marks no dispute. Yet the verbs point two ways. In Qatada's words the disbelievers are tempted; in the words of Ibn 'Abbas (RA) they do the tempting. Al-Qurtubi lists the two apart. Al-Muyassar joins them with or. As-Sa'di joins them with also: they would put us to trial, and they would be put to trial themselves. None of these commentators rules either sense out.",
            "bn": "তাবারী এ উক্তিটি রাখেন মুজাহিদ ও কাতাদার উক্তির পাশেই। শুরুতে বলে দেন, তিনি যা বলেছেন ব্যাখ্যাকারেরাও তেমনই বলেছেন। কোনো মতভেদের কথা তিনি তোলেন না। তবু ক্রিয়াগুলো দুই দিকে ইশারা করে। কাতাদার কথায় কাফিররা নিজেরা ফিতনায় পড়ে। ইবন আব্বাস (রাঃ)-এর কথায় তারা অন্যকে ফিতনায় ফেলে। কুরতুবী দুটিকে আলাদা করে লেখেন। মুয়াসসার জোড়েন 'অথবা' দিয়ে। সা'দী জোড়েন 'আরও' দিয়ে: তারা আমাদের ফিতনায় ফেলবে, আবার নিজেরাও ফিতনায় পড়বে। এই তাফসীরকারদের কেউ কোনো অর্থকে বাতিল করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A False Lesson From Pain",
          "bn": "কষ্ট দেখে ভুল হিসাব"
        },
        "p": [
          {
            "en": "At-Tabari, Ibn Kathir and al-Baghawi also bring Mujahid's explanation to this verse, and Ibn Kathir adds that ad-Dahhak said likewise. It is the saying about punishment at the enemy's hands or from Allah Himself, and the reflection on 10:85 sets it out. Al-Muyassar builds it into its own summary here, and in an order of its own: first Your punishing us, and only then the disbelievers being given power over us. A hardship with no enemy's hand in it stands at the head of the sentence.",
            "bn": "তাবারী, ইবন কাসীর ও বাগাভী এ আয়াতে মুজাহিদের ব্যাখ্যাও আনেন। ইবন কাসীর জানান, দাহহাকও এমনই বলেছেন। কথাটি শত্রুর হাতে শাস্তি কিংবা খোদ আল্লাহর পক্ষ থেকে শাস্তি নিয়ে, আর তা খুলে বলা আছে ১০:৮৫ আয়াতের ভাবনায়। মুয়াসসার এখানে সেটিকে নিজের সারকথায় গেঁথে নেয়, নিজের মতো করে সাজিয়ে: আগে আসে তোমার শাস্তি দেওয়া, তারপর আমাদের উপর কাফিরদের ক্ষমতা পাওয়া। যে কষ্টে কোনো শত্রুর হাত নেই, বাক্যের শুরুতে জায়গা পায় সেটিই।"
          },
          {
            "en": "Al-Muyassar then names where such a misreading of the believers' suffering leads: so they increase in disbelief. As-Sa'di ends in the same place, with an increase in disbelief and transgression. The believers ask not to be made evidence for it. The prayer of the people of Musa (AS) in 10:85 uses nearly the same words about a wrongdoing people. Set side by side, and this comparison is our own, the two prayers part in what comes next. There the following request is for rescue, by Allah's mercy, from the disbelieving people (10:86). Here it is for forgiveness.",
            "bn": "ঈমানদারদের কষ্ট দেখে এমন ভুল হিসাব মানুষকে কোথায় নিয়ে যায়, মুয়াসসার তারপর তা বলে: ফলে তারা কুফরিতে আরও বাড়বে। সা'দীর কথাও সেখানেই গিয়ে থামে, কুফরি ও সীমালঙ্ঘন বেড়ে যাওয়ায়। ঈমানদাররা চান, তাঁদেরকে যেন এ হিসাবের প্রমাণ বানানো না হয়। ১০:৮৫ আয়াতে মূসা (আঃ)-এর লোকদের দোয়ায় যালিম সম্প্রদায়কে নিয়ে প্রায় একই শব্দ আছে। পাশাপাশি রাখলে দেখা যায়, দুটি দোয়া আলাদা হয় পরের চাওয়ায়। এ তুলনা আমাদের নিজেদের। সেখানে এরপর চাওয়া হয় আল্লাহর রহমতে কাফির সম্প্রদায় থেকে উদ্ধার (১০:৮৬)। এখানে চাওয়া হয় মাফ।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking Inward for the Cause",
          "bn": "কারণ খোঁজা নিজের ভেতরে"
        },
        "p": [
          {
            "en": "As-Sa'di adds a phrase that none of the other commentaries read here has: bi-dhunubina, by our sins. Do not give them power over us because of our sins, he writes, so that they put us to trial and keep us from whatever matters of faith they are able to. The harm he pictures is not only to the body; it includes being barred from living the faith. And the cause he names is not the enemy's strength. The believers look for it in themselves, and so the next request, for forgiveness, follows closely on the first.",
            "bn": "সা'দী এমন একটি কথা যোগ করেন, যা এখানে পড়া অন্য কোনো তাফসীরে নেই: বিযুনূবিনা, আমাদের গুনাহের কারণে। তিনি লেখেন, আমাদের গুনাহের কারণে তাদেরকে আমাদের উপর ক্ষমতা দিয়ো না। তাহলে তারা আমাদের ফিতনায় ফেলবে, আর ঈমানের যেসব কাজে বাধা দেওয়ার সাধ্য তাদের আছে তাতে বাধা দেবে। তিনি যে ক্ষতির ছবি আঁকেন তা শুধু শরীরের নয়। দ্বীন মেনে চলতে না পারাও তার মধ্যে আছে। কারণ হিসেবে তিনি শত্রুর শক্তির কথা বলেন না। ঈমানদাররা কারণ খোঁজেন নিজেদের ভেতরে। তাই পরের চাওয়া, মাগফিরাত, প্রথমটির গা ঘেঁষেই আসে।"
          },
          {
            "en": "He draws the same link at 3:147, where believers who fought beside a prophet ask for forgiveness, for firm feet and for help against the disbelieving people. They knew, as-Sa'di writes there, that sins and excess are among the greatest causes of being left without help, and that giving them up is among the causes of victory. But this is something people say of themselves, in prayer. It gives nobody the right to tell a person under oppression that their own sins brought it on. In 60:1 the believers were driven out because they believed in Allah.",
            "bn": "৩:১৪৭ আয়াতেও তিনি একই যোগসূত্র টানেন। সেখানে একজন নবীর পাশে লড়াই করা ঈমানদাররা চান মাগফিরাত, পায়ের দৃঢ়তা আর কাফির সম্প্রদায়ের বিরুদ্ধে সাহায্য। সা'দী সেখানে লেখেন, তাঁরা জানতেন গুনাহ আর বাড়াবাড়ি সাহায্য হারানোর সবচেয়ে বড় কারণগুলোর মধ্যে পড়ে, আর এসব ছেড়ে দেওয়া বিজয়ের একটি কারণ। তবে এ কথা মানুষ বলে নিজের সম্পর্কে, দোয়ার ভেতরে। যার উপর যুলুম হচ্ছে, তাকে গিয়ে 'এটা তোমারই গুনাহের ফল' বলার অধিকার এতে কেউ পায় না। ৬০:১ আয়াতে ঈমানদারদের বের করে দেওয়া হয়েছিল আল্লাহর প্রতি ঈমান আনার কারণেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Covered, Then Pardoned",
          "bn": "ঢেকে রাখা, তারপর মাফ"
        },
        "p": [
          {
            "en": "Wa-ghfir lana rabbana: and forgive us, our Lord. At-Tabari explains the request through covering: cover our sins over for us, by Your pardoning us for them, our Lord. Al-Muyassar says nearly the same. Ibn Kathir divides it in two: cover our sins from others besides You, and pardon them in what is between us and You. One half concerns people, who do not see. The other concerns Allah, who has seen. A fault can stay hidden from everyone and still be unpardoned, so on his reading the prayer asks for both.",
            "bn": "ওয়াগফির লানা রাব্বানা: আর আমাদের মাফ করো, হে আমাদের রব। তাবারী এ চাওয়াকে বোঝান ঢেকে রাখা দিয়ে: হে আমাদের রব, আমাদের গুনাহ মাফ করে দিয়ে সেগুলো ঢেকে দাও। মুয়াসসারের কথাও প্রায় একই। ইবন কাসীর একে দুই ভাগ করেন: তুমি ছাড়া অন্য সবার কাছ থেকে আমাদের গুনাহ ঢেকে রাখো, আর আমাদের ও তোমার মাঝখানের হিসাবে তা মাফ করে দাও। এক ভাগ মানুষকে নিয়ে, যারা দেখেনি। আরেক ভাগ আল্লাহকে নিয়ে, যিনি দেখেছেন। কোনো দোষ সবার কাছে গোপন থেকেও মাফ না হওয়া থাকতে পারে। তাই তাঁর ব্যাখ্যায় দোয়াটি দুটোই চায়।"
          },
          {
            "en": "As-Sa'di says what needs forgiving: the sins and bad deeds we have committed, and the commands in which we have fallen short. Things done and things left undone both count. The commentaries read here name no sin of Ibrahim (AS), and the request does not report any. What it shows is how the people of 60:4, held up as an excellent model, speak to their Lord. They have just stood apart from their own people's worship, and nothing in the prayer offers that stand as payment. They simply ask to be forgiven.",
            "bn": "কী মাফ চাওয়া হচ্ছে, সা'দী তা বলেন: আমরা যেসব গুনাহ ও মন্দ কাজ করেছি, আর যেসব হুকুম পালনে কমতি করেছি। যা করা হয়েছে আর যা করা হয়নি, দুটোই এর মধ্যে আছে। এখানে পড়া কোনো তাফসীর ইবরাহীম (আঃ)-এর কোনো গুনাহের কথা বলেনি, আর এ চাওয়াও তেমন কোনো ঘটনার খবর নয়। এটি দেখায়, ৬০:৪ আয়াতে যাঁদের উত্তম আদর্শ বলা হয়েছে, তাঁরা রবের সঙ্গে কীভাবে কথা বলেন। এইমাত্র তাঁরা নিজেদের লোকদের উপাসনা থেকে আলাদা হয়ে দাঁড়িয়েছেন। দোয়ায় সেই কাজের কোনো দাম তাঁরা দাবি করেন না। শুধু মাফ চান।"
          },
          {
            "en": "Two general narrations, which no commentary read here attaches to this verse, touch the same pair. In Sahih Muslim (2590), from Abu Hurayrah (RA), the servant whose fault Allah hides in this world is promised that cover on the Day of Resurrection too; the wording is in the reflection on 2:72. In Sahih al-Bukhari (2441), from Ibn 'Umar (RA), a believer hears that the sins screened for him in the world are forgiven him on that Day; the wording is in the reflection on 69:19. There the cover comes first and the pardon after it.",
            "bn": "দুটি সাধারণ হাদীস এই জোড়াটিকেই ছুঁয়ে যায়, যদিও এখানে পড়া কোনো তাফসীর সেগুলোকে এ আয়াতের সঙ্গে জোড়েনি। সহীহ মুসলিমে (২৫৯০) আবূ হুরায়রা (রাঃ)-এর বর্ণনায় আছে, দুনিয়ায় আল্লাহ যে বান্দার দোষ গোপন রাখেন, কিয়ামতের দিনও তা গোপন রাখার আশ্বাস তার জন্য রয়েছে। এর ভাষ্য আছে ২:৭২ আয়াতের ভাবনায়। সহীহ বুখারীতে (২৪৪১) ইবন উমার (রাঃ)-এর বর্ণনায় একজন মু'মিন শোনেন, দুনিয়ায় তাঁর যে গুনাহগুলো আড়াল করা হয়েছিল, সেদিন সেগুলো মাফ করা হলো। এর ভাষ্য আছে ৬৯:১৯ আয়াতের ভাবনায়। সেখানে আগে আড়াল, পরে মাফ।"
          }
        ]
      },
      {
        "h": {
          "en": "Might as Warning and Shelter",
          "bn": "একই নামে সতর্কতা ও আশ্রয়"
        },
        "p": [
          {
            "en": "Innaka anta l-'Azizu l-Hakim: indeed it is You who are the Mighty, the Wise. The commentators do not explain the first name in one way. At-Tabari says: severe in vengeance against whoever He takes vengeance on. Ibn Kathir explains it from the side of the one praying: whoever takes refuge with Him is not wronged. As-Sa'di says the One who overpowers everything, and al-Muyassar the One who is not overcome. The name is a warning in one gloss and a shelter in another, and people afraid of a stronger enemy have reason to hear both.",
            "bn": "ইন্নাকা আনতাল আযীযুল হাকীম: নিশ্চয়ই তুমিই পরাক্রমশালী, প্রজ্ঞাময়। প্রথম নামটি তাফসীরকারেরা একভাবে ব্যাখ্যা করেন না। তাবারী বলেন, যার কাছ থেকে তিনি প্রতিশোধ নেন, তার উপর তাঁর প্রতিশোধ কঠিন। ইবন কাসীর দেখেন দোয়াকারীর দিক থেকে: যে তাঁর কাছে আশ্রয় নেয়, তার উপর যুলুম হয় না। সা'দী বলেন, যিনি সবকিছুর উপর প্রবল। মুয়াসসার বলেন, যাঁকে কেউ হারাতে পারে না। একই নাম এক ব্যাখ্যায় সতর্কবাণী, আরেক ব্যাখ্যায় আশ্রয়। যারা নিজেদের চেয়ে শক্তিশালী শত্রুর ভয়ে আছে, তাদের দুটোই শোনার কারণ আছে।"
          },
          {
            "en": "On al-Hakim, at-Tabari says He is wise in managing His creation and in turning them to what is good for them. Ibn Kathir says: in Your words, Your acts, Your law and Your decree. As-Sa'di says He puts things in their places, and then turns both names into a plea: so by Your might and Your wisdom help us against our enemies, forgive us our sins and mend our faults. A reader might expect names of mercy after a request for pardon. The same two names follow a mention of forgiveness in 5:118, and the commentators' answers are given there.",
            "bn": "আল-হাকীম নিয়ে তাবারী বলেন, সৃষ্টিকে পরিচালনায় আর তাদেরকে তাদের কল্যাণের দিকে ফেরানোয় তিনি প্রজ্ঞাময়। ইবন কাসীর বলেন, তোমার কথায়, কাজে, শরীয়তে ও তাকদীরে। সা'দী বলেন, তিনি প্রতিটি জিনিস তার নিজের জায়গায় রাখেন। এরপর দুটি নাম দিয়েই তিনি দোয়া সাজান: তোমার পরাক্রম ও প্রজ্ঞা দিয়ে শত্রুদের বিরুদ্ধে আমাদের সাহায্য করো, আমাদের গুনাহ মাফ করো, আমাদের দোষত্রুটি শুধরে দাও। মাফ চাওয়ার পর পাঠক হয়তো রহমতের কোনো নাম আশা করবেন। ৫:১১৮ আয়াতেও ক্ষমার কথার পর এই দুটি নামই এসেছে। তাফসীরকারদের জবাব সেখানে দেওয়া আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Praying It Without Enmity",
          "bn": "বিদ্বেষ ছাড়াই এই দোয়া"
        },
        "p": [
          {
            "en": "No commentary read here attaches a hadith to this verse or reports an occasion for its revelation. The verse relates a prayer of Ibrahim (AS) and those with him, among a people who worshipped idols. It describes what it describes, and licenses nothing against any living person or community. Its own words ask for protection and pardon; they do not call down harm on anyone. The surah goes on to hold out hope of affection in 60:7, and in 60:8 it leaves room for kindness and justice toward those who have not fought the believers over religion or driven them out.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও জানায়নি। আয়াতটি ইবরাহীম (আঃ) ও তাঁর সঙ্গীদের একটি দোয়ার কথা বলে, যাঁরা ছিলেন মূর্তিপূজারী এক জাতির মধ্যে। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। এর নিজের শব্দগুলো সুরক্ষা আর মাফ চায়, কারও উপর অনিষ্ট ডেকে আনে না। এরপর সূরাটি ৬০:৭ আয়াতে ভালোবাসার আশা জাগায়। ৬০:৮ আয়াতে জায়গা রাখে তাদের প্রতি সদাচরণ ও ইনসাফের, যারা দ্বীনের কারণে ঈমানদারদের সঙ্গে যুদ্ধ করেনি, তাদের ঘরছাড়াও করেনি।"
          },
          {
            "en": "Anyone under strain can say this prayer. It asks that hardship not make the truth look false to those watching, and that pressure not pull the believer away from it. Then it turns to the person praying and asks for cover and pardon. It has something to say in good times as well. If defeat does not prove that people were wrong, then success does not prove that I am right. Two concerns stay side by side: what others may conclude about faith from my life, and what Allah knows of me that they do not.",
            "bn": "চাপে থাকা যে কেউ এই দোয়া করতে পারেন। এতে চাওয়া হয়, কষ্ট দেখে দর্শকের চোখে সত্য যেন মিথ্যা হয়ে না যায়, আর চাপ যেন ঈমানদারকে সত্য থেকে সরিয়ে না নেয়। তারপর দোয়া ফেরে দোয়াকারীর নিজের দিকে, চায় আড়াল ও মাফ। সুখের দিনের জন্যও এতে কথা আছে। হেরে যাওয়া যদি কারও ভুল হওয়ার প্রমাণ না হয়, তবে সফল হওয়াও আমার ঠিক হওয়ার প্রমাণ নয়। দুটি চিন্তা পাশাপাশি থাকে: আমার জীবন দেখে মানুষ ঈমান সম্পর্কে কী ভাববে, আর আমার সম্পর্কে আল্লাহ এমন কী জানেন যা মানুষ জানে না।"
          }
        ]
      }
    ]
  },
  "60:6": {
    "sections": [
      {
        "h": {
          "en": "Held Up a Second Time",
          "bn": "দ্বিতীয়বার সামনে আনা আদর্শ"
        },
        "p": [
          {
            "en": "Laqad kana lakum fihim uswatun hasanah: there has certainly been for you in them an excellent pattern. The verse is nineteen words in Arabic, and it closes the passage on Ibrahim (AS) that began at 60:4. There the model was set out at length: the open break of Ibrahim and those with him from their people's worship, the one saying of his that is not to be copied, and the prayer of reliance that runs on into 60:5. Here the same word uswa returns, now with a condition attached to it and a warning after it.",
            "bn": "লাকাদ কানা লাকুম ফীহিম উসওয়াতুন হাসানাহ: নিশ্চয়ই তাদের মধ্যে তোমাদের জন্য উত্তম আদর্শ রয়েছে। আরবিতে আয়াতটি উনিশ শব্দের। ৬০:৪ থেকে ইবরাহীম (আঃ)-কে নিয়ে যে আলোচনা শুরু হয়েছিল, এ আয়াতে তা শেষ হয়। সেখানে আদর্শটা খুলে বলা হয়েছিল বিস্তারিতভাবে। ইবরাহীম ও তাঁর সঙ্গীরা নিজেদের লোকদের উপাসনা থেকে প্রকাশ্যে সম্পর্ক ছিন্ন করেছিলেন। তাঁর একটি কথাকে অনুসরণের বাইরে রাখা হয়েছিল। আর ভরসার যে দোয়া, তা গড়িয়ে গেছে ৬০:৫ পর্যন্ত। এখানে উসওয়া শব্দটি আবার ফিরে আসে, এবার সঙ্গে একটি শর্ত আর পেছনে একটি সতর্কবাণী নিয়ে।"
          },
          {
            "en": "The surah's order shows why the words land where they do. Al-Mumtahanah opened at 60:1 with the ban on taking Allah's enemies as allies and the secret letter sent toward Makkah. The Ibrahim passage gave that ban a face. This verse turns the face back toward the listener: the model was for you, and for a particular kind of you. Straight after it, 60:7 opens a door of hope that affection may yet come between the believers and some of those they now opposed. The verse is the hinge between the two.",
            "bn": "শব্দগুলো ঠিক এখানে কেন, সূরার বিন্যাস থেকেই তা বোঝা যায়। আল-মুমতাহিনা শুরু হয়েছিল ৬০:১ আয়াতে, আল্লাহর শত্রুদের বন্ধু না বানানোর নিষেধ আর মক্কার দিকে পাঠানো গোপন চিঠির ঘটনা দিয়ে। ইবরাহীমের আলোচনা সেই নিষেধকে একটা চেহারা দিয়েছে। এ আয়াত সেই চেহারাটা শ্রোতার দিকে ঘুরিয়ে দেয়: আদর্শটা তোমাদেরই জন্য, তবে তোমাদের মধ্যে বিশেষ এক ধরনের মানুষের জন্য। ঠিক এর পরেই ৬০:৭ আশার দরজা খোলে: ঈমানদাররা এখন যাদের বিপক্ষে, তাদের কারও সঙ্গে হয়তো একদিন ভালোবাসা তৈরি হবে। আয়াতটি তাই দুই পর্বের মাঝের জোড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Model Comes Twice",
          "bn": "আদর্শের কথা কেন দুবার"
        },
        "p": [
          {
            "en": "The commentators ask the obvious question: why repeat what 60:4 has just said? Ibn Kathir's answer is emphasis. This, he writes, confirms what came before, and the exception made before applies here as well, because the model affirmed here is the first one itself. On his reading the verse offers no second or wider model. The same pattern, with Ibrahim's saying to his father still left out of it, is simply pressed home a second time.",
            "bn": "তাফসীরকারেরা স্বাভাবিক প্রশ্নটাই তোলেন: ৬০:৪ যা এইমাত্র বলেছে, তা আবার কেন? ইবন কাসীরের জবাব, জোর দেওয়ার জন্য। তাঁর ভাষায়, এ আগের কথারই দৃঢ় পুনরুক্তি। আগে যে ব্যতিক্রম করা হয়েছিল, তা এখানেও খাটে, কারণ এখানে যে আদর্শের কথা বলা হলো তা হুবহু আগেরটাই। তাঁর পাঠে এ আয়াতে দ্বিতীয় বা আরও বড় কোনো আদর্শ নেই। পিতাকে বলা ইবরাহীমের সেই কথাটি বাইরে রেখেই একই আদর্শকে দ্বিতীয়বার জোর দিয়ে বলা হয়েছে।"
          },
          {
            "en": "Al-Qurtubi first says what the model consists of here: disavowal of the disbelievers. He then records two explanations of the repetition, each under the words it is said. One is that it was repeated for emphasis. The other is that the second verse came down some time after the first, and he adds: how many repetitions of this kind there are in the Qur'an. He sets the two side by side and does not choose between them.",
            "bn": "কুরতুবী প্রথমে বলে দেন, এখানে আদর্শটা কিসে: কাফিরদের থেকে সম্পর্কমুক্তির ঘোষণায়। তারপর পুনরাবৃত্তির দুটি ব্যাখ্যা তিনি আনেন, দুটোই 'বলা হয়' দিয়ে। একটি হলো, জোর দেওয়ার জন্য কথাটা আবার বলা হয়েছে। অন্যটি হলো, দ্বিতীয় আয়াতটি প্রথমটির কিছুকাল পরে নাযিল হয়েছে। সঙ্গে তিনি যোগ করেন: কুরআনে এ ধরনের পুনরাবৃত্তি কতই না বেশি! দুটিকে তিনি পাশাপাশি রাখেন, কোনোটিকে বেছে নেন না।"
          },
          {
            "en": "As-Sa'di frames it differently again. Then He repeated the urging to follow them, he writes, so for him the second mention is a renewed call to act rather than a restatement of fact. Three answers are on the record, then: an emphasis that carries the earlier exception with it, a later revelation that reuses the wording, and a fresh urging. The fetched texts do not rank them, and this article leaves them side by side. Each one sends the listener back to look at the model again.",
            "bn": "সা'দী বিষয়টা দেখেন আরেক দিক থেকে। তাঁর ভাষায়, এরপর আল্লাহ তাঁদের অনুসরণের তাগিদ আবার দিলেন। তাঁর কাছে দ্বিতীয় উল্লেখটা তাই তথ্যের পুনরাবৃত্তি নয়, কাজের দিকে নতুন ডাক। তাহলে তিনটি জবাব পাওয়া গেল। একটি জোর দেওয়া, যার সঙ্গে আগের ব্যতিক্রমও চলে আসে। একটি পরে নাযিল হওয়া, যেখানে একই শব্দ আবার এসেছে। আর একটি নতুন তাগিদ। যে তাফসীরগুলো পড়া হয়েছে, সেগুলো এদের মধ্যে কোনো ক্রম বেঁধে দেয় না, এ লেখাও তিনটিকে পাশাপাশি রেখে দেয়। প্রতিটিই শ্রোতাকে আদর্শের দিকে আবার তাকাতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom 'In Them' Gathers",
          "bn": "'তাদের মধ্যে' বলতে কারা"
        },
        "p": [
          {
            "en": "Fihim, in them, gathers the people of 60:4 into one pronoun. Al-Muyassar and al-Baghawi read it plainly as Ibrahim and those with him, and al-Muyassar calls the model a praiseworthy example, qudwa hamida. At-Tabari also glosses uswa as qudwa, an example to follow, and widens the circle: Ibrahim and those with him of the prophets and messengers. Al-Qurtubi writes: in Ibrahim and those with him of the prophets and the awliya', the friends of Allah.",
            "bn": "ফীহিম, অর্থাৎ তাদের মধ্যে। ৬০:৪-এর মানুষগুলোকে এই একটি সর্বনাম এক জায়গায় জড়ো করে। মুয়াসসার ও বাগাভী সোজাসুজি পড়েন: ইবরাহীম ও তাঁর সঙ্গীরা। মুয়াসসার আদর্শটাকে বলেন কুদওয়া হামীদা, প্রশংসনীয় দৃষ্টান্ত। তাবারীও উসওয়ার অর্থ করেন কুদওয়া, অনুসরণযোগ্য দৃষ্টান্ত, তবে পরিধিটা বাড়িয়ে দেন: ইবরাহীম ও তাঁর সঙ্গে থাকা নবী-রাসূলগণ। কুরতুবী লেখেন: ইবরাহীম ও তাঁর সঙ্গে থাকা নবীগণ ও আউলিয়া, অর্থাৎ আল্লাহর বন্ধুরা।"
          },
          {
            "en": "So the commentators differ on how far the pronoun reaches: to Ibrahim and his company, to the prophets and messengers with him, or to prophets and friends of Allah together. Who exactly those with him were is a question 60:4 already takes up, with the readings on the record there, and it is not reopened here. What this verse adds is that the pattern is plural. The listener is not asked to copy one man's resolve in isolation, but to stand in a line of people who stood the same way.",
            "bn": "সর্বনামটি কত দূর পর্যন্ত যায়, তা নিয়ে তাই তাফসীরকারদের মধ্যে ভিন্নতা আছে। কারও মতে ইবরাহীম ও তাঁর দল, কারও মতে তাঁর সঙ্গী নবী-রাসূলগণ, কারও মতে নবী ও আল্লাহর বন্ধুরা একসঙ্গে। তাঁর সঙ্গীরা ঠিক কারা ছিলেন, সে প্রশ্ন ৬০:৪ আয়াতের আলোচনায় এসেছে, মতগুলোও সেখানেই আছে। এখানে তা আবার খোলা হচ্ছে না। এ আয়াত যা যোগ করে তা হলো, আদর্শটা বহুবচনে। শ্রোতাকে একা একজন মানুষের দৃঢ়তা নকল করতে বলা হচ্ছে না। বলা হচ্ছে, যাঁরা একইভাবে দাঁড়িয়েছিলেন, তাঁদের সারিতে এসে দাঁড়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Whoever Hopes",
          "bn": "যে আশা রাখে, তার জন্য"
        },
        "p": [
          {
            "en": "Li-man kana yarju Allaha wa-l-yawma l-akhir: for whoever hopes for Allah and the Last Day. Al-Baghawi reads the phrase grammatically as a badal from lakum, a restatement of the you: the model is for you, that is, for whoever hopes. The verse therefore does not hand the pattern to everyone who hears it; it names the hearer it is meant for. Ibn Kathir calls the phrase a stirring, tahyij, toward the model, aimed at everyone who affirms Allah and the Return.",
            "bn": "লিমান কানা ইয়ারজুল্লাহা ওয়াল ইয়াওমাল আখির: যে আল্লাহ ও শেষ দিবসের আশা রাখে, তার জন্য। বাগাভী ব্যাকরণের দিক থেকে একে লাকুম শব্দের বদল ধরেন, মানে 'তোমাদের' কথাটাকেই নতুন করে বলা। আদর্শটা তোমাদের জন্য, অর্থাৎ যে আশা রাখে তার জন্য। আয়াত তাই আদর্শটি সব শ্রোতার হাতে তুলে দিচ্ছে না, বলে দিচ্ছে এটা কার জন্য। ইবন কাসীর এ অংশকে বলেন তাহয়ীজ, অর্থাৎ আদর্শের দিকে উসকে দেওয়া। আল্লাহ ও পরকালে ফেরাকে যে-ই স্বীকার করে, এ ডাক তার সবার প্রতি।"
          },
          {
            "en": "What is hoped for is spelled out in different ways. At-Tabari: whoever among you hopes to meet Allah, hopes for the reward of Allah, and hopes for safety on the Last Day. Al-Muyassar: whoever longs for good from Allah in this world and the Hereafter. At-Tabari's reading looks toward the meeting and what follows it; al-Muyassar's lets the hope take in good in this life as well. Both make the hope concrete enough to be weighed against what following the model will cost.",
            "bn": "কিসের আশা, তা একাধিকভাবে খুলে বলা হয়েছে। তাবারী বলেন: তোমাদের মধ্যে যে আল্লাহর সাক্ষাৎ, আল্লাহর প্রতিদান আর শেষ দিবসে মুক্তির আশা রাখে। মুয়াসসার বলেন: যে দুনিয়া ও আখিরাতে আল্লাহর কাছ থেকে কল্যাণের আকাঙ্ক্ষা করে। তাবারীর পাঠের দৃষ্টি সাক্ষাৎ আর তার পরের দিকে। মুয়াসসারের পাঠ এ জীবনের কল্যাণকেও আশার মধ্যে রাখে। দুটোই আশাকে এতটা স্পষ্ট করে দেয় যে আদর্শ অনুসরণের দামের সঙ্গে তাকে মেপে দেখা যায়।"
          },
          {
            "en": "Al-Baghawi gives the verb another colour. Having called the phrase a badal, he explains that the model is for whoever fears Allah and fears the punishment of the Hereafter. So the same word yarju is glossed with hope by at-Tabari and al-Muyassar and with fear by al-Baghawi, and the fetched texts leave both on the page. The phrase also appears, word for word, in 33:21, where the excellent model is the Messenger of Allah ﷺ. That verse is noted here only as the parallel.",
            "bn": "বাগাভী ক্রিয়াটিতে আরেক রং দেন। বদলের কথা বলার পর তিনি ব্যাখ্যা করেন: এ আদর্শ তার জন্য, যে আল্লাহকে ভয় করে এবং আখিরাতের শাস্তিকে ভয় করে। ফলে একই ইয়ারজু শব্দের অর্থ তাবারী ও মুয়াসসার করেছেন আশা দিয়ে, বাগাভী করেছেন ভয় দিয়ে। যে তাফসীরগুলো পড়া হয়েছে, সেগুলো দুটোকেই রেখে দেয়। হুবহু একই বাক্যাংশ আছে ৩৩:২১ আয়াতেও, যেখানে উত্তম আদর্শ হলেন আল্লাহর রাসূল ﷺ। সে আয়াতের কথা এখানে কেবল সমান্তরাল হিসেবে উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Heavy Grows Light",
          "bn": "ভারী যখন হালকা হয়"
        },
        "p": [
          {
            "en": "As-Sa'di puts the condition to work. Not everyone, he writes, finds this model easy; it is made easy only for whoever hopes for Allah and the Last Day. Faith and counting on the reward, he explains, make every hardship easy for a servant and make every large thing seem small to him. They also oblige him to follow Allah's righteous servants, the prophets and the messengers, all the more, because he sees himself as needing that to the utmost degree.",
            "bn": "সা'দী শর্তটিকে কাজে লাগান। তিনি লেখেন, এ আদর্শ সবার জন্য সহজ নয়। সহজ কেবল তার জন্য, যে আল্লাহ ও শেষ দিবসের আশা রাখে। তাঁর ব্যাখ্যায়, ঈমান আর প্রতিদানের প্রত্যাশা বান্দার কাছে সব কঠিনকে সহজ করে দেয়, সব বেশিকে কম করে দেখায়। আল্লাহর নেক বান্দা, নবী ও রাসূলদের আরও বেশি করে অনুসরণ তার উপর জরুরি করে দেয়। কারণ সে নিজেকে এর চরম মুখাপেক্ষী বলে দেখে।"
          },
          {
            "en": "Read this way, the clause names what makes the model possible, not only whom it is for. The model of 60:4 asks a believer to stand clear of what his own people worship, and the commentators knew what that meant in practice. Al-Baghawi relays from Muqatil that when Allah commanded the believers to hold the disbelievers as enemies, they showed open enmity and disavowal to their idolater relatives. Al-Qurtubi records that when this came down the Muslims took their idolater relatives as enemies, that Allah knew how deeply they felt it, and that 60:7 came down. That verse is its own subject.",
            "bn": "এভাবে পড়লে শর্তটা শুধু বলে না আদর্শ কার জন্য, বলে কিসের জোরে তা সম্ভব হয়। ৬০:৪-এর আদর্শ ঈমানদারকে বলে নিজের লোকদের উপাস্য থেকে আলাদা হয়ে দাঁড়াতে। বাস্তবে এর মানে কী ছিল, তাফসীরকারেরা জানতেন। বাগাভী মুকাতিল থেকে বর্ণনা করেন: আল্লাহ যখন ঈমানদারদের কাফিরদের সঙ্গে শত্রুতার আদেশ দিলেন, ঈমানদাররা তাদের মুশরিক আত্মীয়দের প্রতি প্রকাশ্যে শত্রুতা ও সম্পর্কচ্ছেদ দেখাল। কুরতুবী লেখেন, এ আয়াত নাযিল হলে মুসলমানরা মুশরিক আত্মীয়দের সঙ্গে শত্রুতা করল। আল্লাহ জানতেন এতে তাদের মনে কত গভীর কষ্ট, তাই নাযিল হলো ৬০:৭। সে আয়াতের আলোচনা আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Away, and From What",
          "bn": "মুখ ফেরানো, কিসের থেকে"
        },
        "p": [
          {
            "en": "Wa-man yatawalla: and whoever turns away. The verb leaves its object unstated, and the commentators fill it in. Ibn Kathir: from what Allah commanded. Al-Qurtubi: from Islam and from accepting these admonitions. As-Sa'di: from obedience to Allah and from following His messengers. Al-Baghawi: he turns away from faith and takes the disbelievers as allies. Al-Muyassar joins both halves: he turns from what Allah urged on him, following His prophets, and befriends the enemies of Allah.",
            "bn": "ওয়া মান ইয়াতাওয়াল্লা: আর যে মুখ ফিরিয়ে নেয়। কিসের থেকে, ক্রিয়াটি তা বলে না। তাফসীরকারেরা ফাঁকটা পূরণ করেন। ইবন কাসীর: আল্লাহ যা আদেশ করেছেন তা থেকে। কুরতুবী: ইসলাম থেকে, আর এই উপদেশগুলো গ্রহণ করা থেকে। সা'দী: আল্লাহর আনুগত্য ও তাঁর রাসূলদের অনুসরণ থেকে। বাগাভী: সে ঈমান থেকে মুখ ফেরায় আর কাফিরদের বন্ধু বানায়। মুয়াসসার দুই দিক একসঙ্গে ধরেন: নবীদের অনুসরণের যে ডাক আল্লাহ দিয়েছেন, তা থেকে সে মুখ ফেরায়, আর আল্লাহর শত্রুদের বন্ধু বানায়।"
          },
          {
            "en": "At-Tabari gives the fullest picture. Whoever turns, he writes, from what Allah commanded him and urged him to, whether among you or others, turns his back in arrogance, takes the enemies of Allah as allies and extends affection to them. That last phrase repeats the wording of 60:1, tulquna ilayhim bi-l-mawadda, so the turning he describes is the very act the surah opened by forbidding. As-Sa'di adds the consequence: such a person will harm only himself, and will not harm Allah in the least.",
            "bn": "সবচেয়ে পূর্ণ ছবিটা দেন তাবারী। তাঁর ভাষায়, তোমাদের মধ্যে হোক বা অন্যদের মধ্যে, যে আল্লাহর আদেশ ও আহ্বান থেকে মুখ ফেরায়, সে অহংকারে পিঠ দেখিয়ে চলে যায়, আল্লাহর শত্রুদের বন্ধু বানায় এবং তাদের দিকে ভালোবাসা ছুড়ে দেয়। শেষ কথাটি ৬০:১ আয়াতেরই ভাষা, তুলকূনা ইলাইহিম বিল মাওয়াদ্দাহ। ফলে তাঁর বর্ণনার মুখ ফেরানো ঠিক সেই কাজ, যা নিষেধ করে সূরা শুরু হয়েছিল। সা'দী জুড়ে দেন পরিণামটা: এমন লোক নিজেরই ক্ষতি করবে, আল্লাহর সামান্যতম ক্ষতিও করতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rich Beyond Need, and Praised",
          "bn": "অভাবহীন, আর প্রশংসিত"
        },
        "p": [
          {
            "en": "Fa-inna Allaha huwa l-Ghaniyyu l-Hamid: then Allah, He is the Free of need, the Praised. Ibn Kathir sets it beside 14:8, where the same two names follow the case of everyone on earth disbelieving. He then relays from 'Ali ibn Abi Talha that Ibn 'Abbas said al-Ghani is the One whose richness is complete, and that is Allah; this is His attribute and befits none but Him, He has no equal and nothing is like Him. Ibn Kathir explains al-Hamid as the One praised in all His acts and words.",
            "bn": "ফাইন্নাল্লাহা হুওয়াল গানিয়্যুল হামীদ: তবে আল্লাহ, তিনিই অমুখাপেক্ষী, প্রশংসিত। ইবন কাসীর একে রাখেন ১৪:৮ আয়াতের পাশে। সেখানে পৃথিবীর সবাই কুফরি করলেও আল্লাহ অমুখাপেক্ষী ও প্রশংসিত, এ কথা বলা হয়েছে একই দুই নামে। এরপর তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন: গানী তিনি, যাঁর অভাবহীনতা পূর্ণ, আর তিনি আল্লাহ। এ গুণ তাঁরই, আর কারও জন্য তা শোভা পায় না। তাঁর সমকক্ষ কেউ নেই, তাঁর মতো কিছুই নেই। হামীদের অর্থ ইবন কাসীর করেন: যিনি তাঁর সব কাজে ও সব কথায় প্রশংসিত।"
          },
          {
            "en": "The others say what His freedom from need means here. At-Tabari: Allah is free of need of this person's faith in Him and obedience to Him, and of all His creation. Al-Qurtubi: He did not impose worship on them out of any need of them. Al-Baghawi: free of His creation; al-Muyassar: free of His servants. As-Sa'di: His is complete, absolute richness in every respect, so He needs none of His creation in any way. None of them leaves room for the idea that a person's turning away costs Allah anything.",
            "bn": "এখানে তাঁর অমুখাপেক্ষিতার অর্থ কী, অন্যরা তা খুলে বলেন। তাবারী: সেই মানুষের ঈমান ও আনুগত্য থেকে, এমনকি গোটা সৃষ্টি থেকেই আল্লাহ অমুখাপেক্ষী। কুরতুবী: তাদের প্রতি কোনো প্রয়োজনের কারণে তিনি তাদের উপর ইবাদতের দায়িত্ব দেননি। বাগাভী: সৃষ্টি থেকে তিনি অমুখাপেক্ষী। মুয়াসসার: বান্দাদের থেকে তিনি অমুখাপেক্ষী। সা'দী: সব দিক থেকে পূর্ণ ও শর্তহীন অভাবহীনতা তাঁর, তাই সৃষ্টির কারও প্রতি কোনোভাবেই তাঁর প্রয়োজন নেই। কেউ মুখ ফেরালে আল্লাহর কিছু হারায়, এমন ধারণার জায়গা এঁদের কারও কথায় নেই।"
          },
          {
            "en": "Al-Hamid draws a range of glosses. At-Tabari: praised among those who know His favours and blessings toward them. Al-Baghawi: praiseworthy toward His friends and those who obey Him. Al-Qurtubi: praised in Himself and His attributes. Al-Muyassar: in His essence and attributes, praised in every state. As-Sa'di extends it to His essence, names, attributes and acts. The pairing closes the verse on a steady note: whoever turns away is the loser, and He who is turned from remains rich and praised.",
            "bn": "হামীদ শব্দের ব্যাখ্যাও নানা রকম। তাবারী: যারা তাঁর অনুগ্রহ ও নিয়ামত চেনে, তাদের কাছে তিনি প্রশংসিত। বাগাভী: তাঁর বন্ধু ও অনুগত বান্দাদের প্রতি তিনি প্রশংসনীয়। কুরতুবী: নিজ সত্তায় ও গুণাবলিতে প্রশংসিত। মুয়াসসার: সত্তা ও গুণে প্রশংসিত, সব অবস্থায় প্রশংসিত। সা'দী একে ছড়িয়ে দেন তাঁর সত্তা, নাম, গুণ ও কাজ পর্যন্ত। দুই নামের জোড়ায় আয়াত শেষ হয় শান্ত সুরে। যে মুখ ফেরায়, হারায় সে-ই। যাঁর থেকে মুখ ফেরানো হলো, তিনি থাকেন অভাবহীন ও প্রশংসিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Model Inside Its Limits",
          "bn": "সীমার ভেতরের আদর্শ"
        },
        "p": [
          {
            "en": "No tafsir fetched for this verse attaches a hadith to it. The verse speaks of Ibrahim (AS) and those with him, who stood clear of their own people's worship in their time, and of the believers addressed when the surah came down. It describes what the text describes. It licenses nothing against any living person or community, and it is no charter for hostility toward one's disbelieving relatives today. Al-Qurtubi places the model in disavowal of the disbelievers, and 60:4 itself ties that disavowal to a condition: until they believe in Allah alone.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। আয়াতটি কথা বলে ইবরাহীম (আঃ) ও তাঁর সঙ্গীদের নিয়ে, যাঁরা নিজেদের যুগে নিজেদের লোকদের উপাসনা থেকে আলাদা হয়ে দাঁড়িয়েছিলেন, আর সূরা নাযিলের সময়ের ঈমানদারদের নিয়ে। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। নিজের অমুসলিম আত্মীয়দের প্রতি শত্রুতা দেখানোর সনদও এটি নয়। কুরতুবী আদর্শটা দেখেন কাফিরদের থেকে সম্পর্কমুক্তির মধ্যে, আর ৬০:৪ নিজেই সেই সম্পর্কমুক্তিকে একটি শর্তে বেঁধেছে: যতক্ষণ না তারা এক আল্লাহর প্রতি ঈমান আনে।"
          },
          {
            "en": "The surah draws its own boundary. Right after this verse, 60:7 holds out the hope of affection between the believers and some of those they had opposed, and 60:8 says that Allah does not forbid kindness and justice toward those who have not fought the believers over religion or driven them from their homes. The pattern held up here sits inside those limits, and it offers no programme for present-day politics. What it asks of a reader is a question about hope: what am I counting on, and is it strong enough to carry what faith costs?",
            "bn": "সূরা নিজেই সীমানা টেনে দেয়। এ আয়াতের ঠিক পরে ৬০:৭ আশা জাগায়, ঈমানদাররা যাদের বিপক্ষে ছিল তাদের কারও সঙ্গে ভালোবাসা তৈরি হতে পারে। আর ৬০:৮ বলে, দীনের কারণে যারা ঈমানদারদের সঙ্গে যুদ্ধ করেনি এবং ঘরবাড়ি থেকে বের করে দেয়নি, তাদের প্রতি সদাচরণ ও ন্যায়বিচার আল্লাহ নিষেধ করেন না। এ আয়াতের আদর্শ এই সীমানার ভেতরেই। আজকের রাজনীতিতে প্রয়োগের কোনো নকশা এতে নেই। পাঠকের কাছে এর চাওয়া আশাকে ঘিরে একটি প্রশ্ন: আমি আসলে কিসের উপর ভরসা করে আছি, আর ঈমানের দাম বইবার মতো জোর কি তাতে আছে?"
          }
        ]
      }
    ]
  },
  "60:7": {
    "sections": [
      {
        "h": {
          "en": "Comfort for a Costly Obedience",
          "bn": "কষ্টের আনুগত্যে সান্ত্বনা"
        },
        "p": [
          {
            "en": "'Asa Allahu an yaj'ala baynakum wa bayna alladhina 'adaytum minhum mawaddah: perhaps Allah will put affection between you and those of them you have held as enemies. The verse has fifteen Arabic words, and it arrives after six verses that asked a great deal. Ma'arif al-Qur'an describes what that obedience looked like among the Companions: in some homes the father was a Muslim and the son was not, or the other way round, and friendly ties were cut. 'Obviously, this situation was not easy for their human nature,' it says.",
            "bn": "আসাল্লাহু আন ইয়াজআলা বাইনাকুম ওয়া বাইনাল্লাযীনা আদাইতুম মিনহুম মাওয়াদ্দাহ: হয়তো আল্লাহ তোমাদের আর তাদের মধ্যে যাদের তোমরা শত্রু জেনেছ, তাদের মাঝে ভালোবাসা গড়ে দেবেন। আরবিতে পনেরোটি শব্দ। এর আগের ছয়টি আয়াত মুমিনদের কাছে অনেক কিছু চেয়েছে। সাহাবীদের ঘরে ঘরে সেই আনুগত্য কেমন চেহারা নিয়েছিল, মাআরিফুল কুরআন তা জানায়: কোথাও বাবা মুসলিম, ছেলে নয়, কোথাও উল্টো, আর বন্ধুত্বের সম্পর্ক ছিন্ন হয়ে গেছে। মানুষের স্বভাবের পক্ষে এ অবস্থা যে সহজ ছিল না, তাফসীরটি সে কথা স্পষ্ট করেই বলে।"
          },
          {
            "en": "Two commentators make that pain the very setting of the verse. Al-Baghawi, carrying on from words he cites at 60:6 from Muqatil, says that Allah knew how intensely the believers felt this, and so He sent it down. Al-Qurtubi says the same at the end of his comment on 60:6, and the reflection on that verse relates it. Neither gives a chain. Ma'arif al-Qur'an calls the verse an assurance that the hardship would soon be over. So before it says anything about the other side, the verse speaks to people who had obeyed and were hurting.",
            "bn": "দুজন তাফসীরকার এই কষ্টকেই আয়াতের প্রেক্ষাপট বলেন। বাগাভী ৬০:৬-এ মুকাতিলের যে কথা এনেছেন, তারই জের ধরে বলেন, এতে মুমিনদের মনে কত তীব্র বেদনা, আল্লাহ তা জানতেন, তাই আয়াতটি নাযিল করলেন। কুরতুবীও ৬০:৬-এর আলোচনার শেষে একই কথা বলেন, সে আয়াতের তাদাব্বুরে তা আছে। দুজনের কেউ সনদ দেননি। মাআরিফুল কুরআন আয়াতটিকে বলে আশ্বাস: এ কষ্ট শিগগিরই কেটে যাবে। অর্থাৎ অন্য পক্ষের কথায় যাওয়ার আগে আয়াত কথা বলছে সেই মানুষদের সঙ্গে, যাঁরা আদেশ মেনেছেন এবং ভেতরে ভেতরে কষ্ট পাচ্ছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Returns as a Gift",
          "bn": "শব্দটা ফিরল উপহার হয়ে"
        },
        "p": [
          {
            "en": "Mawaddah, affection, is not new to this surah. In 60:1 it is heard twice: an affection some were extending, and then confiding in secret, to people who had driven the Prophet ﷺ from his home. There it is forbidden. Here the word comes a third time, and the doer has changed. No believer is told to offer it. Allah Himself may put it there, between the two sides. That contrast is our own reading of the surah's wording, not a commentator's. The story behind the first two is told at 60:1.",
            "bn": "মাওয়াদ্দাহ, অর্থাৎ ভালোবাসা, এ সূরায় নতুন শব্দ নয়। ৬০:১ আয়াতে তা দুবার এসেছে। যারা নবী ﷺ-কে ঘরছাড়া করেছিল, কেউ কেউ তাদের দিকে ভালোবাসা বাড়িয়ে দিচ্ছিলেন, আবার গোপনেও জানাচ্ছিলেন। সেখানে তা নিষেধ। এখানে শব্দটা এল তৃতীয়বার, কিন্তু কাজটা যাঁর, তিনি বদলে গেছেন। কোনো মুমিনকে ভালোবাসা পাঠাতে বলা হচ্ছে না। দুই পক্ষের মাঝখানে তা রাখতে পারেন আল্লাহ নিজে। এই তুলনা সূরার শব্দ দেখে আমাদের নিজেদের পাঠ, কোনো তাফসীরকারের কথা নয়। প্রথম দুবারের পেছনের ঘটনা আছে ৬০:১-এর তাদাব্বুরে।"
          },
          {
            "en": "Ibn Kathir unfolds the word in pairs: love after hatred, affection after aversion, closeness after separation. The Muyassar says it would come through their hearts opening to Islam. As-Sa'di explains why this does not clash with what came before. The enmity was commanded for as long as those people held to their idolatry, and a ruling turns with its cause; if they move to faith, the affection of faith returns. So do not despair, believers, he writes, of their coming back to faith. 60:4 had set the same limit: until you believe in Allah alone.",
            "bn": "ইবন কাসীর শব্দটি খোলেন জোড়ায় জোড়ায়: ঘৃণার পরে ভালোবাসা, বিমুখতার পরে টান, বিচ্ছেদের পরে ঘনিষ্ঠতা। মুয়াসসার বলে, তা আসবে ইসলামের জন্য তাদের বুক খুলে যাওয়ার মধ্য দিয়ে। আগের আয়াতগুলোর সঙ্গে এর বিরোধ নেই কেন, সা'দী তা বোঝান। শত্রুতার আদেশ ছিল ততক্ষণ, যতক্ষণ তারা শিরক ধরে থাকে। আর হুকুম তার কারণের সঙ্গেই ঘোরে। তারা ঈমানে এলে ঈমানের ভালোবাসাও ফিরে আসে। তাই তিনি লেখেন, হে মুমিনরা, তাদের ঈমানে ফেরার ব্যাপারে নিরাশ হয়ো না। ৬০:৪ আয়াতও একই সীমা টেনেছিল: যতক্ষণ না তোমরা এক আল্লাহর প্রতি ঈমান আনো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hope Given by Allah",
          "bn": "‘হয়তো’ যখন আল্লাহ বলেন"
        },
        "p": [
          {
            "en": "'Asa, perhaps, is a word of hope. At this verse al-Wasit says just that, and adds that when it comes from Allah it is sure to happen, because it comes from the most generous of the generous. Two others say much the same elsewhere. On 9:102 at-Tabari first glosses it as perhaps, then says that from Allah it is binding. On 4:99 al-Baghawi says the same and gives a reason: the word raises hope, and when Allah raises a servant's hope, He brings him to it. Those two remarks were written for those verses, and the reflections on 9:102 and 4:97 carry them.",
            "bn": "আসা আশার শব্দ, মানে ‘হয়তো’। এ আয়াতে আল-ওয়াসীত ঠিক এ কথাই বলে, আর যোগ করে: আল্লাহর পক্ষ থেকে এলে তা নিশ্চিত ঘটবে, কারণ তা আসে সবচেয়ে বড় দাতার কাছ থেকে। আরও দুজন অন্য জায়গায় প্রায় একই কথা বলেন। ৯:১০২ আয়াতে তাবারী প্রথমে এর অর্থ করেন ‘হয়তো’, তারপর বলেন, আল্লাহর পক্ষ থেকে এলে তা অবধারিত। ৪:৯৯ আয়াতে বাগাভীও তা-ই বলেন, কারণসহ: শব্দটি আশা জাগায়, আর আল্লাহ কোনো বান্দার মনে আশা জাগালে তাকে সেখানে পৌঁছে দেন। এ দুটি কথা ওই আয়াতগুলোর জন্য লেখা, ৯:১০২ ও ৪:৯৭-এর তাদাব্বুরে তা আছে।"
          },
          {
            "en": "The commentators also point to what happened. Allah did that with them, at-Tabari writes: many of them accepted Islam and became the believers' allies. He cites Ibn Zayd, who says of these idolaters that Allah has done it. As-Sa'di finds in the verse an indication and glad news that some who were then enemies would accept Islam; it came about, he adds, and praise is due to Allah. Ma'arif al-Qur'an calls it a prophecy fulfilled. Those who first heard it, though, had no such page to turn to. They had the word perhaps, and the Lord who said it.",
            "bn": "কী ঘটেছিল, তাফসীরকারেরা তা-ও দেখান। তাবারী লেখেন, আল্লাহ তাদের বেলায় তা-ই করেছেন। তাদের অনেকে ইসলাম গ্রহণ করে মুমিনদের মিত্র হয়ে গেছে। তিনি ইবন যায়দের কথা আনেন, এই মুশরিকদের ব্যাপারে আল্লাহ তা করেই দিয়েছেন। সা'দী আয়াতে পান ইশারা ও সুসংবাদ: তখন যারা শত্রু ছিল, তাদের কেউ কেউ ইসলাম গ্রহণ করবে। তা ঘটেছে, আর প্রশংসা আল্লাহরই, এ কথাও তিনি জুড়ে দেন। মাআরিফুল কুরআন একে বলে পূর্ণ হওয়া ভবিষ্যদ্বাণী। তবে প্রথম যাঁরা শুনেছিলেন, তাঁদের সামনে এমন কোনো লেখা ছিল না। তাঁদের ছিল শুধু ‘হয়তো’ শব্দটি, আর যিনি তা বলেছেন, তিনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Came Across",
          "bn": "ওপার থেকে যাঁরা এলেন"
        },
        "p": [
          {
            "en": "Minhum, of them: which people? At-Tabari says Allah's enemies among the idolaters of Quraysh. Al-Baghawi says the disbelievers of Makkah. The Muyassar brings it closest to home: your own relatives among the idolaters. Al-Qurtubi takes the affection to mean that the disbeliever accepts Islam, and he gives names. Some of them became Muslim after the conquest of Makkah and the Muslims mixed with them, such as Abu Sufyan ibn Harb, al-Harith ibn Hisham, Suhayl ibn 'Amr and Hakim ibn Hizam (RA). Al-Baghawi adds that they became allies and brothers, and that the two sides intermarried.",
            "bn": "মিনহুম, ‘তাদের মধ্যে’: কাদের? তাবারী বলেন, কুরাইশের মুশরিকদের মধ্যে যারা আল্লাহর শত্রু। বাগাভী বলেন, মক্কার কাফিররা। মুয়াসসার কথাটা একেবারে ঘরের কাছে আনে: তোমাদেরই মুশরিক আত্মীয়রা। কুরতুবীর মতে এই ভালোবাসার মানে কাফিরের ইসলাম গ্রহণ, আর তিনি নামও দেন। মক্কা বিজয়ের পর তাদের কিছু লোক মুসলিম হন, মুসলমানরা তাঁদের সঙ্গে মিশে যান। যেমন আবু সুফিয়ান ইবন হারব, হারিস ইবন হিশাম, সুহাইল ইবন আমর ও হাকীম ইবন হিযাম (রাঃ)। বাগাভী যোগ করেন, তাঁরা মিত্র ও ভাই হয়ে গেলেন, দুই পক্ষে বিয়েশাদিও হলো।"
          },
          {
            "en": "On the number they speak differently. As-Sa'di says some of the idolaters, at-Tabari and al-Baghawi say many, and Ma'arif al-Qur'an, citing Tafsir Mazhari, says that apart from those who were killed, the rest of the people became Muslims; it joins this to 110:2. On the time, Ibn Zayd, al-Qurtubi and Ma'arif all point to the conquest of Makkah. Three of al-Qurtubi's four names also stand in as-Sa'di's list, given at 3:128, of chiefs who had once been prayed against and whom Allah later guided. As-Sa'di follows those names with a prayer: may Allah be pleased with them.",
            "bn": "সংখ্যার ব্যাপারে তাঁদের কথা আলাদা। সা'দী বলেন মুশরিকদের কেউ কেউ, তাবারী ও বাগাভী বলেন অনেকে। মাআরিফুল কুরআন তাফসীরে মাযহারীর বরাতে বলে, যারা নিহত হয়েছিল তারা ছাড়া বাকি লোকেরা মুসলিম হয়ে যায়, আর কথাটি জুড়ে দেয় ১১০:২-এর সঙ্গে। সময়ের ব্যাপারে ইবন যায়দ, কুরতুবী ও মাআরিফুল কুরআন সবাই মক্কা বিজয়ের কথা বলেন। সা'দী এক জায়গায় সেই নেতাদের নাম দিয়েছেন, যাঁদের বিরুদ্ধে একসময় দোয়া হয়েছিল, পরে আল্লাহ যাঁদের পথ দেখান। ৩:১২৮-এ সে তালিকা আছে, আর কুরতুবীর চারটি নামের তিনটিই সেখানে মেলে। সেই নামগুলোর পরে সা'দী দোয়া করেন: আল্লাহ তাঁদের প্রতি সন্তুষ্ট হোন।"
          }
        ]
      },
      {
        "h": {
          "en": "Was It One Marriage?",
          "bn": "কথাটা কি একটি বিয়ে নিয়ে?"
        },
        "p": [
          {
            "en": "Al-Qurtubi also records, under it is said, a narrower reading: the affection is the marriage of the Prophet ﷺ to Umm Habiba (RA), the daughter of Abu Sufyan (RA), after which her father's hostility softened. He gives it again as a saying of Ibn 'Abbas (RA), without a chain, and there the affection is placed after the conquest. Ibn Kathir relays from Muqatil ibn Hayyan that the verse came down about Abu Sufyan, the marriage being the affection between the two men. The reflection on 41:34 meets a similar report from the same Muqatil.",
            "bn": "কুরতুবী ‘বলা হয়’ বলে আরেকটি সংকীর্ণ ব্যাখ্যাও আনেন। এতে ভালোবাসা মানে আবু সুফিয়ান (রাঃ)-এর মেয়ে উম্মে হাবীবা (রাঃ)-এর সঙ্গে নবী ﷺ-এর বিয়ে, যার পর তাঁর বাবার শত্রুতা নরম হয়ে আসে। কথাটি তিনি আবার আনেন ইবন আব্বাস (রাঃ)-এর উক্তি হিসেবে, সনদ ছাড়া, আর সেখানে এই ভালোবাসার সময় বলা হয়েছে মক্কা বিজয়ের পর। ইবন কাসীর মুকাতিল ইবন হাইয়ান থেকে বর্ণনা করেন, আয়াতটি নাযিল হয়েছে আবু সুফিয়ানকে নিয়ে, আর বিয়েটিই দুজনের মাঝের সেই ভালোবাসা। ৪১:৩৪-এর তাদাব্বুরে একই মুকাতিলের কাছাকাছি একটি বর্ণনা আছে।"
          },
          {
            "en": "Ibn Kathir says this view needs a second look. The marriage took place before the conquest, he writes, while Abu Sufyan accepted Islam only on the night of the conquest, without dispute. He finds better a report that Ibn Abi Hatim carries from Ibn Shihab about Abu Sufyan's later service to Islam, in which Ibn Shihab counts him among those about whom Allah sent this verse down. Ibn Shihab names no source for it. So one reading looks to a whole people, another to one household, and a third to one man's later years. They are left here under their own names.",
            "bn": "ইবন কাসীরের মতে এ কথা আবার ভেবে দেখার মতো। তিনি লেখেন, বিয়েটি হয়েছিল মক্কা বিজয়ের আগে, অথচ আবু সুফিয়ান ইসলাম গ্রহণ করেন বিজয়ের রাতেই, এতে কোনো দ্বিমত নেই। তাঁর কাছে বেশি ভালো মনে হয় ইবন আবী হাতিমের আনা একটি বর্ণনা, ইবন শিহাব থেকে। সেটি আবু সুফিয়ানের পরের জীবনে ইসলামের খেদমত নিয়ে। ইবন শিহাব সেখানে তাঁকে তাঁদের একজন গণ্য করেন, যাঁদের নিয়ে আল্লাহ এ আয়াত নাযিল করেছেন। কার কাছে শুনেছেন, ইবন শিহাব তা বলেননি। তাহলে এক ব্যাখ্যা দেখে গোটা একটি জনগোষ্ঠীকে, আরেকটি একটি পরিবারকে, তৃতীয়টি একজন মানুষের শেষ জীবনকে। যাঁর কথা, তাঁর নামেই এখানে রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Hind Said to Him",
          "bn": "হিন্দ (রাঃ) তাঁকে যা বললেন"
        },
        "p": [
          {
            "en": "The commentaries read here bring no hadith in which the Prophet ﷺ explains this verse. A general narration in Sahih al-Bukhari (7161), not attached to it, lets us hear such a change in the first person. 'A'ishah (RA) reports that Hind bint 'Utbah (RA) came and said: \"O Allah's Messenger (ﷺ)! By Allah, there was no family on the surface of the earth, I like to see in degradation more than I did your family, but today there is no family on the surface of the earth whom I like to see honored more than yours.\" The narration then moves to her question about household money; 60:12 tells that ruling.",
            "bn": "এখানে পড়া তাফসীরগুলো এমন কোনো হাদীস আনেনি, যেখানে নবী ﷺ এ আয়াতের ব্যাখ্যা দিয়েছেন। সহীহ বুখারীর একটি সাধারণ বর্ণনায় (৭১৬১) এমন বদলের কথা শোনা যায় মানুষটির নিজের মুখেই, তবে তা এ আয়াতের সঙ্গে যুক্ত নয়। আয়েশা (রাঃ) জানান, হিন্দ বিনতে উতবা (রাঃ) এসে বললেন: ‘হে আল্লাহর রাসূল! আল্লাহর কসম, পৃথিবীর বুকে এমন কোনো পরিবার ছিল না, যার লাঞ্ছনা আমার কাছে আপনার পরিবারের লাঞ্ছনার চেয়ে বেশি প্রিয় ছিল। আর আজ পৃথিবীর বুকে এমন কোনো পরিবার নেই, যার সম্মান আমার কাছে আপনার পরিবারের সম্মানের চেয়ে বেশি প্রিয়।’ (আমাদের অনুবাদ) এরপর বর্ণনাটি যায় সংসারের খরচ নিয়ে তাঁর প্রশ্নে। সে বিধান আছে ৬০:১২-এর তাদাব্বুরে।"
          },
          {
            "en": "She was the wife of Abu Sufyan (RA), as Muslim's narration (1714) says, so her words come from the very household the last section spoke of. She does not soften the old feeling or explain it away. She sets it beside the new one and lets the distance show. Thumama ibn Uthal (RA), a man of Banu Hanifa, told the Prophet ﷺ of a like reversal, and the reflection on 47:4 quotes him. Neither of them says how a heart travels so far. The verse says only who can make it travel, and that is where its next words go.",
            "bn": "মুসলিমের বর্ণনায় (১৭১৪) আছে, তিনি আবু সুফিয়ান (রাঃ)-এর স্ত্রী। অর্থাৎ আগের অংশে যে পরিবারের কথা এসেছে, এ কথা সেই ঘর থেকেই উঠে আসা। পুরোনো অনুভূতিকে তিনি নরম করে বলেননি, অজুহাতও দেননি। নতুনটির পাশে সেটিকে রেখে দিয়েছেন, দূরত্বটা আপনিই চোখে পড়ে। বনু হানীফার সুমামা ইবন উসাল (রাঃ)-ও নবী ﷺ-কে এমনই এক বদলের কথা বলেছিলেন, ৪৭:৪-এর তাদাব্বুরে তাঁর কথাগুলো আছে। একটা মন এত দূর পথ কীভাবে পাড়ি দেয়, দুজনের কেউ তা বলেননি। আয়াত শুধু বলে কে তা পারেন, আর পরের শব্দগুলো সেদিকেই যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Turn a Heart",
          "bn": "মন ঘোরানোর ক্ষমতা যাঁর"
        },
        "p": [
          {
            "en": "Wa-llahu qadir: and Allah is able. At-Tabari keeps the name tied to the sentence before it: He has the power to put affection between you and the idolaters you have held as enemies. Ibn Kathir widens it to whatever He wills of bringing together things that repel each other and differ, so that He joins hearts after enmity and hardness and they are united. As-Sa'di says He is able to do everything, and that this includes guiding hearts and turning them from state to state. The name answers a listener who has looked across and thought: not them.",
            "bn": "ওয়াল্লাহু কাদীর: আর আল্লাহ সক্ষম। তাবারী নামটিকে আগের বাক্যের সঙ্গেই বেঁধে রাখেন: যে মুশরিকদের তোমরা শত্রু জেনেছ, তাদের আর তোমাদের মাঝে ভালোবাসা গড়ার ক্ষমতা তাঁর আছে। ইবন কাসীর পরিধি বাড়ান। যা একে অন্যকে দূরে ঠেলে, যা পরস্পর আলাদা, তিনি চাইলে তা-ও একত্র করেন। শত্রুতা আর কঠোরতার পরে তিনি মনগুলো জুড়ে দেন, তখন তা এক হয়ে যায়। সা'দী বলেন, তিনি সবকিছুই পারেন, আর অন্তরকে হেদায়েত দেওয়া, এক অবস্থা থেকে আরেক অবস্থায় ঘুরিয়ে দেওয়া তারই অংশ। ওপারের দিকে তাকিয়ে যে শ্রোতা ভেবেছে ‘ওরা তো কখনোই নয়’, এ নাম তারই জবাব।"
          },
          {
            "en": "Ibn Kathir's proof is something the believers of Madinah had already lived through. He cites 3:103, 8:62 and 8:63, where Allah joins hearts once at enmity, and the Prophet's ﷺ address to the Ansar; the reflections on 3:102 and 8:63 tell that story. He adds a line from an unnamed poet: 'Allah may bring two scattered ones together after they had felt quite sure they would never meet' (our translation). He also cites, as a hadith, a line on keeping love and dislike within measure. At-Tirmidhi (1997) calls it gharib, and says what is sound from 'Ali (RA) is that the words are his own, so it is only mentioned.",
            "bn": "ইবন কাসীরের প্রমাণ এমন কিছু, যা মদীনার মুমিনরা নিজেদের জীবনেই দেখেছিলেন। তিনি আনেন ৩:১০৩, ৮:৬২ ও ৮:৬৩, যেখানে একসময়ের শত্রু মনগুলোকে আল্লাহ জুড়ে দেন, আর আনেন আনসারদের উদ্দেশে নবী ﷺ-এর ভাষণ। সে কাহিনি আছে ৩:১০২ ও ৮:৬৩-এর তাদাব্বুরে। নাম না বলে এক কবির একটি পঙ্‌ক্তিও দেন: ‘আল্লাহ কখনো দুই বিচ্ছিন্নকে মিলিয়ে দেন, অথচ তারা প্রায় নিশ্চিত ছিল যে আর দেখা হবে না’ (আমাদের অনুবাদ)। ভালোবাসা ও অপছন্দকে মাত্রার মধ্যে রাখা নিয়ে একটি কথাও তিনি হাদীস হিসেবে আনেন। তিরমিযী (১৯৯৭) একে গরীব বলেন, আর জানান, আলী (রাঃ) থেকে সহীহ হলো এটি তাঁর নিজের কথা। তাই এখানে শুধু উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Forgiveness Facing Both Ways",
          "bn": "ক্ষমা দুই দিকেই খোলা"
        },
        "p": [
          {
            "en": "Wa-llahu ghafurun rahim: and Allah is Forgiving, Merciful. Whose sin is in view? At-Tabari looks at the believers' own side: Allah forgives the sin of whoever extended affection to the idolaters, once he repents of it, and is too merciful to punish such people after their repentance. Ibn Kathir looks across: Allah forgives the disbelievers their disbelief when they repent of it, turn back to their Lord and submit to Him. He then opens it to everyone who turns to Allah in repentance, from any sin at all.",
            "bn": "ওয়াল্লাহু গাফূরুর রাহীম: আর আল্লাহ ক্ষমাশীল, দয়ালু। কার গুনাহের কথা এখানে? তাবারী তাকান মুমিনদের নিজেদের দিকে। যে মুশরিকদের দিকে ভালোবাসা বাড়িয়ে দিয়েছিল, সে তওবা করলে আল্লাহ তার গুনাহ মাফ করেন, আর তওবার পরে তাদের শাস্তি দেন না, এ তাঁর দয়া। ইবন কাসীর তাকান ওপারে। কাফিররা কুফর থেকে তওবা করলে, রবের দিকে ফিরে এসে তাঁর কাছে নিজেদের সঁপে দিলে আল্লাহ তাদের কুফরও মাফ করেন। এরপর তিনি দরজাটা সবার জন্য খুলে দেন: যে-ই তওবা করে তাঁর দিকে ফেরে, গুনাহ যা-ই হোক।"
          },
          {
            "en": "Others name no side. Qatada, in at-Tabari, says He forgives many sins and is merciful to His servants, and the Muyassar also says simply His servants. As-Sa'di writes that no sin is too great for Him to forgive and no fault too large for Him to cover, and he recites 39:53, which has its own reflection. Put next to each other, these comments let the two names stand over both camps: the believer who had leaned the wrong way, and the enemy who comes across. That joining is ours. An affection built by Allah would need pardon on each side of it.",
            "bn": "অন্যরা কোনো পক্ষের নাম নেন না। তাবারীর আনা কাতাদার কথায়, তিনি অনেক গুনাহ মাফ করেন, বান্দাদের প্রতি তিনি দয়ালু। মুয়াসসারও শুধু বলে, তাঁর বান্দাদের প্রতি। সা'দী লেখেন, কোনো গুনাহ এত বড় নয় যে তিনি তা মাফ করতে পারেন না, কোনো দোষ এত বড় নয় যে তিনি তা ঢাকতে পারেন না। এরপর তিনি পড়েন ৩৯:৫৩, যার আলাদা তাদাব্বুর আছে। কথাগুলো পাশাপাশি রাখলে নাম দুটি দুই শিবিরের উপরেই থাকে: যে মুমিন ভুল দিকে ঝুঁকেছিল, আর যে শত্রু এপারে চলে আসে। এভাবে মেলানোটা আমাদের। আল্লাহ যে ভালোবাসা গড়েন, তার দুই পাশেই ক্ষমার দরকার পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Without a Date",
          "bn": "দিনক্ষণ না জানা আশা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks to the first believers about the people of Makkah who opposed them, and the commentators explain the affection through what happened to those people. It describes what the text describes. It licenses nothing against any living person or community, it gives no one the right to call a neighbour an enemy, and it is no plan for anyone's politics today. Nor does decency have to wait for hearts to change. The very next verse, 60:8, leaves kindness and justice open toward those who have not fought the believers over religion or driven them out.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি প্রথম যুগের মুমিনদের বলছে মক্কার সেই লোকদের কথা, যারা তাঁদের বিরোধিতা করেছিল। তাফসীরকারেরাও এই ভালোবাসার ব্যাখ্যা দেন তাদের জীবনে যা ঘটেছিল তা দিয়েই। আয়াত যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এটি দেয় না। প্রতিবেশীকে শত্রু বলার অধিকার কাউকে দেয় না, আজকের কারও রাজনীতির নকশাও এটি নয়। আর ভালো ব্যবহার কারও মন বদলানোর অপেক্ষায় থাকে না। ঠিক পরের আয়াত ৬০:৮ সদাচার ও ইনসাফের পথ খোলা রাখে তাদের প্রতি, যারা দীনের কারণে মুমিনদের সঙ্গে লড়েনি, ঘরছাড়াও করেনি।"
          },
          {
            "en": "What a reader can carry away is smaller and closer. 41:34 tells us our part, to answer with what is better. This verse tells us which part is not ours. Someone at odds with me may have been hurtful, and hope does not ask me to call that harmless or to walk back into harm. It asks me not to write the last line. I can leave unsaid the sentence that could never be taken back, ask Allah to guide that person and to mend me, and stay ready. The verse gave its first hearers no date. It gave them His name, three times in a single short line.",
            "bn": "পাঠক যা সঙ্গে নিতে পারেন, তা আরও ছোট, আরও কাছের। ৪১:৩৪ আমাদের কাজটা বলে দেয়: জবাব দাও উত্তম দিয়ে। এ আয়াত বলে দেয় কোন কাজটা আমাদের নয়। যার সঙ্গে আমার বিরোধ, সে হয়তো সত্যিই কষ্ট দিয়েছে। আশা আমাকে সে কষ্টকে তুচ্ছ বলতে বলে না, আবার ক্ষতির মুখে ফিরে যেতেও বলে না। শুধু বলে, শেষ লাইনটা তুমি লিখো না। যে কথা একবার বললে আর ফেরানো যায় না, তা না বলে থাকতে পারি। তার হেদায়েত আর নিজের সংশোধন আল্লাহর কাছে চাইতে পারি, মনটা তৈরি রাখতে পারি। প্রথম শ্রোতাদের আয়াতটি কোনো দিনক্ষণ দেয়নি। দিয়েছে তাঁর নাম, ছোট্ট এক আয়াতে তিনবার।"
          }
        ]
      }
    ]
  },
  "60:8": {
    "sections": [
      {
        "h": {
          "en": "After the Severing Verses",
          "bn": "কঠোর আয়াতগুলোর পরে"
        },
        "p": [
          {
            "en": "Surah al-Mumtahanah opens in 60:1 with the letter bound for Makkah and the command not to take Allah's enemy and yours as allies. In 60:4 Ibrahim (AS) and those with him are held up as a pattern for their open break with their own people, and 60:7 adds a hope: perhaps Allah will place affection between you and those of them you have treated as enemies. Our verse comes straight after that hope.",
            "bn": "সূরা মুমতাহিনা শুরু হয় ৬০:১ আয়াতে মক্কাগামী সেই চিঠির ঘটনা দিয়ে। সেখানে আদেশ আসে: আল্লাহর শত্রু আর তোমাদের শত্রুকে বন্ধু বানিয়ো না। ৬০:৪ আয়াতে ইবরাহীম (আঃ) ও তাঁর সঙ্গীদের আদর্শ হিসেবে সামনে আনা হয়, কারণ তাঁরা নিজেদের সম্প্রদায়ের সঙ্গে প্রকাশ্যে সম্পর্ক ছিন্ন করেছিলেন। তারপর ৬০:৭ আয়াতে আসে একটু আশার কথা: হয়তো আল্লাহ তোমাদের আর তাদের মধ্যে যাদের তোমরা শত্রু ভেবেছ, তাদের মাঝে ভালোবাসা তৈরি করে দেবেন। আমাদের আয়াতটি এসেছে ঠিক সেই আশার পরেই।"
          },
          {
            "en": "As-Sa'di explains why the sentence was needed. When these verses stirring enmity toward the disbelievers came down, he writes, they struck the believers with full force and they acted on them completely, until some felt it a sin to keep ties with their polytheist relatives and supposed this fell under what Allah had forbidden. So Allah told them it did not. Al-Baghawi and al-Qurtubi call the verse a rukhsah, a concession from Allah, to keep ties with those who had shown the believers no enmity and had not fought them.",
            "bn": "এ কথাটির দরকার কেন পড়ল, সা'দী তা বুঝিয়ে বলেন। কাফিরদের প্রতি শত্রুতা জাগিয়ে তোলা এই আয়াতগুলো যখন নাযিল হলো, মুমিনদের মনে তা পুরোপুরি গেঁথে গেল, আর তাঁরা পূর্ণ মাত্রায় তা মেনে চললেন। এমনকি কেউ কেউ মুশরিক আত্মীয়দের সঙ্গে সম্পর্ক রাখাকেও গুনাহ মনে করতে লাগলেন, ভাবলেন এটাও আল্লাহর নিষেধের আওতায় পড়ে। তখন আল্লাহ জানিয়ে দিলেন, পড়ে না। বাগাভী ও কুরতুবী আয়াতটিকে বলেন রুখসত, আল্লাহর দেওয়া ছাড়। যারা মুমিনদের সঙ্গে শত্রুতা করেনি, তাদের বিরুদ্ধে লড়েনি, তাদের সঙ্গে সম্পর্ক রাখার ছাড়।"
          }
        ]
      },
      {
        "h": {
          "en": "Doing Good, Dealing Fairly",
          "bn": "সদাচার আর ন্যায্য লেনদেন"
        },
        "p": [
          {
            "en": "The verse names two things that are not forbidden: an tabarruhum, that you show them birr, and wa tuqsitu ilayhim, that you deal with them in qist. Ibn Kathir glosses the first as tuhsinu ilayhim, that you do good to them, and the second as ta'dilu, that you act justly. Al-Qurtubi adds a point of grammar: an tabarruhum stands as a substitute for 'those who', so the sense runs, Allah does not forbid you from being kind to those who did not fight you.",
            "bn": "আয়াতটি দুটি কাজের কথা বলে, যা নিষিদ্ধ নয়। একটি আন তাবাররূহুম, তাদের প্রতি বির্র বা সদাচার করা। অন্যটি ওয়া তুকসিতূ ইলাইহিম, তাদের সঙ্গে কিস্‌ত বা ন্যায্যতা বজায় রাখা। ইবন কাসীর প্রথমটির অর্থ করেন তুহসিনূ ইলাইহিম, তাদের উপকার করা, আর দ্বিতীয়টির তা'দিলূ, ইনসাফ করা। কুরতুবী একটি ব্যাকরণগত দিক দেখান: আন তাবাররূহুম অংশটি 'যারা' শব্দের বদল হিসেবে বসেছে। তাই কথার মর্ম দাঁড়ায়, যারা তোমাদের সঙ্গে লড়েনি তাদের প্রতি সদয় হতে আল্লাহ তোমাদের নিষেধ করেন না।"
          },
          {
            "en": "At-Tabari binds the two verbs together: tuqsitu means to act justly among them through your doing good to them and your kindness toward them. Al-Baghawi uses nearly the same words, and the Muyassar says: honour them with good, and treat them justly by your goodness and kindness to them. On this reading the fairness is carried out through the generosity itself: one conduct seen from two sides.",
            "bn": "তাবারী দুটি ক্রিয়াকে এক সুতোয় বাঁধেন। তাঁর ভাষায়, তুকসিতূ মানে তাদের উপকার আর সদাচারের মাধ্যমে তাদের প্রতি ইনসাফ করা। বাগাভী প্রায় একই কথা বলেন। মুয়াসসারের ভাষ্য: কল্যাণ দিয়ে তাদের সম্মান করো, আর তোমাদের উপকার ও সদাচার দিয়ে তাদের প্রতি ন্যায্য থাকো। এই পাঠে ন্যায্যতা রূপ পায় উদারতার ভেতর দিয়েই। একই আচরণ, দুই দিক থেকে দেখা।"
          },
          {
            "en": "As-Sa'di spreads the permission wide: birr, keeping ties, repaying with what is fitting, and qist toward polytheists, relatives and others, so long as they had not set themselves up to fight the believers over religion or to drive them from their homes. He supports it with 31:15, on polytheist parents of a Muslim child: if they strive to make you associate with Me what you have no knowledge of, do not obey them, but keep company with them in this world in a fitting way.",
            "bn": "সা'দী অনুমতির পরিসর বড় করে দেখান। তাঁর মতে এতে পড়ে সদাচার, আত্মীয়তার বন্ধন রক্ষা, ভালো কাজের ভালো প্রতিদান আর মুশরিকদের প্রতি ন্যায্যতা, তারা আত্মীয় হোক বা না হোক। শর্ত একটাই: দীনের কারণে মুমিনদের সঙ্গে লড়তে বা তাদের ঘরবাড়ি থেকে বের করে দিতে তারা উঠে-পড়ে লাগেনি। প্রমাণ হিসেবে তিনি আনেন ৩১:১৫ আয়াত, যেখানে মুসলিম সন্তানের মুশরিক মা-বাবার কথা আছে: তারা যদি তোমাকে আমার সঙ্গে এমন কিছু শরীক করতে চাপ দেয় যার জ্ঞান তোমার নেই, তবে তাদের কথা মেনো না, কিন্তু দুনিয়াতে তাদের সঙ্গে ভালোভাবে থেকো।"
          }
        ]
      },
      {
        "h": {
          "en": "A Portion, or Justice Itself?",
          "bn": "অংশ দেওয়া, নাকি ইনসাফ?"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a different reading of tuqsitu from the jurist Ibn al-'Arabi. On this view the verb means that you give them a qist, a portion of your wealth, by way of keeping ties, and it is not meant in the sense of justice. His reason is stated plainly: justice is obligatory toward those who fought and those who did not fight alike, so a verse that only lifts a prohibition cannot be speaking about justice. What it permits, on this reading, is generosity with one's wealth.",
            "bn": "কুরতুবী তুকসিতূ শব্দের আরেকটি ব্যাখ্যা উদ্ধৃত করেন ফকীহ ইবনুল আরাবী থেকে। এই মতে শব্দটির মানে তাদেরকে নিজের সম্পদের একটা কিস্‌ত বা অংশ দেওয়া, আত্মীয়তা রক্ষার নিয়তে। এখানে ইনসাফ বোঝানো হয়নি। কারণটাও তিনি সোজাসুজি বলেন: যে লড়েছে আর যে লড়েনি, দুজনের প্রতিই ইনসাফ ফরয। যে আয়াত কেবল একটা নিষেধ তুলে নেয়, সেটি তাই ইনসাফের কথা বলতে পারে না। এই পাঠে আয়াতটি যার অনুমতি দেয়, তা হলো সম্পদ দিয়ে উদারতা।"
          },
          {
            "en": "Ma'arif al-Qur'an reaches a neighbouring conclusion by another road. It says justice is obligatory toward every non-Muslim: a citizen of a Muslim state, someone with whom Muslims have a peace agreement, or a citizen of another state even while at war with Muslims; even toward animals, it adds, justice is binding. The verse's focus, it concludes, is the direction to treat such people not only justly but in a good and courteous manner. Both texts hold that justice is owed to all; they differ on whether tuqsitu names it.",
            "bn": "মাআরিফুল কুরআন অন্য পথে হেঁটে কাছাকাছি সিদ্ধান্তে পৌঁছায়। সেখানে বলা হয়েছে, প্রত্যেক অমুসলিমের প্রতি ইনসাফ ফরয। সে মুসলিম রাষ্ট্রের নাগরিক হোক, মুসলিমদের সঙ্গে শান্তিচুক্তিতে আবদ্ধ হোক, কিংবা অন্য রাষ্ট্রের নাগরিক হোক, এমনকি মুসলিমদের সঙ্গে যুদ্ধরত অবস্থায়ও। পশুর প্রতিও ইনসাফ করতে মুসলিম বাধ্য, সে কথাও সেখানে আছে। তাই আয়াতের মূল জোর, মাআরিফের মতে, এমন মানুষের সঙ্গে শুধু ন্যায্য নয়, ভদ্র ও সুন্দর আচরণ করার নির্দেশে। দুই গ্রন্থই মানে যে ইনসাফ সবার প্রাপ্য। মতভেদ শুধু এখানে: তুকসিতূ শব্দটি সেই ইনসাফের নাম কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom Does the Verse Mean?",
          "bn": "আয়াতটি কাদের কথা বলে"
        },
        "p": [
          {
            "en": "At-Tabari states that the people of interpretation differed over whom this verse meant. Mujahid, in his report, said they were those who had believed in Makkah but had not emigrated, and that the believers were not forbidden to ask forgiveness for them and to treat them kindly; al-Qurtubi records the same view from Mujahid. Others, at-Tabari continues, said it meant those outside Makkah who had not emigrated, and he files the report about Asma bint Abi Bakr (RA) and her mother under that view.",
            "bn": "তাবারী জানান, এ আয়াত কাদের উদ্দেশে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ হয়েছে। মুজাহিদের বর্ণনায় এরা হলেন সেই লোকেরা, যাঁরা মক্কায় ঈমান এনেছিলেন কিন্তু হিজরত করেননি। তাঁদের জন্য ইস্তিগফার করতে এবং তাঁদের সঙ্গে সদাচার করতে মুমিনদের নিষেধ করা হয়নি। কুরতুবীও মুজাহিদ থেকে একই মত উদ্ধৃত করেন। তাবারী আরও বলেন, অন্যদের মতে এখানে মক্কার বাইরের সেই লোকেরা উদ্দেশ্য, যারা হিজরত করেনি। আসমা বিনতে আবী বকর (রাঃ) ও তাঁর মায়ের ঘটনার বর্ণনাটি তিনি রাখেন এই মতের অধীনে।"
          },
          {
            "en": "A second group ties the verse to treaties. Al-Qurtubi reports from al-Hasan that it is specific to the allies of the Prophet ﷺ and those with whom he had a covenant they had not broken; al-Kalbi names them as Khuza'ah and Banu al-Harith ibn 'Abd Manaf, and Abu Salih as Khuza'ah. Al-Baghawi reports from Ibn 'Abbas that it came down about Khuza'ah, who had made peace with the Prophet ﷺ on condition that they would not fight him or help anyone against him.",
            "bn": "দ্বিতীয় একদল আয়াতটিকে চুক্তির সঙ্গে জুড়ে দেখেন। কুরতুবী হাসান থেকে বর্ণনা করেন, আয়াতটি নবী ﷺ-এর মিত্রদের জন্য এবং যাদের সঙ্গে তাঁর এমন চুক্তি ছিল যা তারা ভাঙেনি, তাদের জন্য নির্দিষ্ট। কালবী তাদের নাম বলেন খুযাআ ও বনু হারিস ইবন আবদে মানাফ, আর আবু সালিহ বলেন খুযাআ। বাগাভী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আয়াতটি খুযাআ গোত্রের ব্যাপারে নাযিল হয়েছে। তারা নবী ﷺ-এর সঙ্গে সন্ধি করেছিল এই শর্তে যে তাঁর বিরুদ্ধে লড়বে না, কাউকে সাহায্যও করবে না।"
          },
          {
            "en": "A third reading looks at those who do not fight at all. Al-Qurtubi reports, from unnamed commentators, that the verse means women and children, since they are among those who do not fight, and so Allah permitted kindness to them. Ibn Kathir gives women and the weak among the disbelievers as his example of those who do not fight. At-Tabari judges the most correct view to be that it means everyone of every religion and creed who did not fight the believers, because Allah made the description general and singled out no group.",
            "bn": "তৃতীয় এক পাঠের নজর তাদের দিকে, যারা আদৌ লড়াই করে না। কুরতুবী কিছু তাফসীরকারের নাম না নিয়ে তাঁদের মত উল্লেখ করেন: এখানে নারী ও শিশুরা উদ্দেশ্য, কারণ তারা যুদ্ধ করে না, তাই আল্লাহ তাদের প্রতি সদাচারের অনুমতি দিয়েছেন। ইবন কাসীরও যারা লড়ে না তাদের উদাহরণ দেন কাফিরদের নারী ও দুর্বলদের দিয়ে। তাবারী সবচেয়ে সঠিক মনে করেন এটাকে: সব ধর্ম ও মতের যে-ই মুমিনদের সঙ্গে লড়েনি, সে-ই এর আওতায়। কারণ আল্লাহ গুণটি ব্যাপকভাবে বলেছেন, কোনো দলকে আলাদা করে নির্দিষ্ট করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Abrogated, or Still in Force?",
          "bn": "রহিত, নাকি এখনও বহাল?"
        },
        "p": [
          {
            "en": "The sharpest disagreement is over whether the verse still applies. At-Tabari reports a view that it meant those polytheists of Makkah who had not fought the believers or driven them out, and that Allah later abrogated it with the command to fight them. Ibn Zayd, asked about it, said fighting had abrogated it: they were ordered to return to them with swords, and Allah set them a term of four months. Qatadah said it was abrogated by fa-qtulu al-mushrikina haythu wajadtumuhum, kill the polytheists wherever you find them, words from 9:5.",
            "bn": "সবচেয়ে তীক্ষ্ণ মতভেদ এ নিয়ে যে, আয়াতটির বিধান এখনও বহাল কি না। তাবারী একটি মত উদ্ধৃত করেন: মক্কার যে মুশরিকরা মুমিনদের সঙ্গে লড়েনি, তাদের ঘর থেকে বের করেনি, আয়াতে তারাই উদ্দেশ্য, আর পরে যুদ্ধের আদেশ দিয়ে আল্লাহ এ বিধান রহিত করেছেন। ইবন যায়দকে এ আয়াত সম্পর্কে জিজ্ঞেস করা হলে তিনি বলেন, যুদ্ধের বিধান এটিকে রহিত করেছে। তাদের তলোয়ার নিয়ে ফিরে যেতে বলা হয়েছিল, আর আল্লাহ ৪ মাসের মেয়াদ বেঁধে দিয়েছিলেন। কাতাদা বলেন, এটি রহিত হয়েছে ফাকতুলুল মুশরিকীনা হাইসু ওয়াজাদতুমূহুম, মুশরিকদের যেখানে পাও হত্যা করো, এই বাক্য দিয়ে, যা ৯:৫ আয়াতের অংশ।"
          },
          {
            "en": "Al-Qurtubi gives Ibn Zayd's view as: this was at the start of Islam, in the time of truce and before fighting was commanded, and then it was abrogated. He adds an unnamed view that the ruling had a cause, the truce, so that when the truce ended with the conquest of Makkah the ruling was abrogated while its wording remained recited. Against these he reports that most commentators held the verse to be muhkam, not abrogated, and that they argued from the hadith of Asma bint Abi Bakr (RA).",
            "bn": "কুরতুবী ইবন যায়দের মত এভাবে উদ্ধৃত করেন: এটি ছিল ইসলামের শুরুর দিকে, সন্ধির সময়ে, যুদ্ধের আদেশ আসার আগে; পরে তা রহিত হয়। নাম না নিয়ে আরেকটি মতও তিনি আনেন: বিধানটির পেছনে একটা কারণ ছিল, তা হলো সন্ধি। মক্কা বিজয়ের সঙ্গে সন্ধি শেষ হলে বিধানও রহিত হয়, শুধু শব্দগুলো তিলাওয়াতে থেকে যায়। এসবের বিপরীতে তিনি জানান, অধিকাংশ তাফসীরকারের মতে আয়াতটি মুহকাম, অর্থাৎ রহিত নয়। তাঁদের দলিল আসমা বিনতে আবী বকর (রাঃ)-এর হাদীস।"
          },
          {
            "en": "At-Tabari rejects abrogation in so many words. There is no sense, he writes, in saying it is abrogated, because a believer's kindness to people at war with the Muslims, whether relatives or not, is neither forbidden nor prohibited, provided it does not point them to a weak spot of the Muslims or strengthen them with horses or weapons. He cites the report about Asma and her mother as proof of his reading. Each position stands here with its holders; none is chosen.",
            "bn": "তাবারী রহিত হওয়ার মত সরাসরি নাকচ করেন। তাঁর কথায়, একে রহিত বলার কোনো মানে হয় না। কারণ মুসলিমদের সঙ্গে যুদ্ধরত লোকদের প্রতি মুমিনের সদাচার, আত্মীয় হোক বা অনাত্মীয়, হারামও নয়, নিষিদ্ধও নয়। শর্ত হলো, তাতে যেন মুসলিমদের কোনো দুর্বল জায়গার খোঁজ শত্রুর হাতে না যায়, কিংবা ঘোড়া বা অস্ত্র দিয়ে তাদের শক্তি না বাড়ে। নিজের পাঠের পক্ষে তিনি আসমা ও তাঁর মায়ের ঘটনাটি প্রমাণ হিসেবে আনেন। প্রতিটি মত এখানে তার ধারকদের নামসহ রইল, কোনোটিকে বেছে নেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asma, Her Mother and the Gifts",
          "bn": "আসমা, তাঁর মা ও উপহার"
        },
        "p": [
          {
            "en": "Al-Baghawi quotes, with al-Bukhari's own chain, the account of Asma bint Abi Bakr (RA), and Ibn Kathir and al-Qurtubi say al-Bukhari and Muslim both recorded it. Al-Bukhari's version numbered 5978 reads in full: 'My mother came to me, hoping for my favour, in the time of the Prophet ﷺ. I asked the Prophet ﷺ: Shall I keep ties with her? He said: Yes.' Ibn 'Uyaynah said: 'Then Allah revealed about her: Allah does not forbid you regarding those who did not fight you over religion.'",
            "bn": "বাগাভী ইমাম বুখারীর নিজস্ব সনদসহ আসমা বিনতে আবী বকর (রাঃ)-এর বর্ণনাটি উদ্ধৃত করেন। ইবন কাসীর ও কুরতুবী বলেন, বুখারী ও মুসলিম দুজনেই এটি সংকলন করেছেন। বুখারীর ৫৯৭৮ নম্বর বর্ণনাটি পুরোটা এই: ‘নবী ﷺ-এর যুগে আমার মা আমার কাছে এলেন, আমার অনুগ্রহের আশায়। আমি নবী ﷺ-কে জিজ্ঞেস করলাম, আমি কি তাঁর সঙ্গে সম্পর্ক রাখব? তিনি বললেন, হ্যাঁ।’ ইবন উয়াইনা বলেন: ‘তখন আল্লাহ তাঁর ব্যাপারে নাযিল করলেন, দীনের ব্যাপারে যারা তোমাদের সঙ্গে লড়েনি, তাদের ব্যাপারে আল্লাহ তোমাদের নিষেধ করেন না।’"
          },
          {
            "en": "Two details belong to the narrators rather than to Asma. The sentence linking the report to this verse is Sufyan ibn 'Uyaynah's, a narrator in the chain. And al-Bukhari's other version, number 3183, the one al-Baghawi quotes, places the visit in the period of Quraysh's treaty with the Messenger of Allah ﷺ, says her mother was still a polytheist, and gives his answer as: 'Yes, keep ties with her.' Both stand in al-Bukhari's Sahih, which is the grading his collection itself gives them.",
            "bn": "দুটি তথ্য আসমার (রাঃ) নিজের নয়, পরের বর্ণনাকারীদের। এই আয়াতের সঙ্গে ঘটনাটি জোড়া দেওয়ার বাক্যটি সুফইয়ান ইবন উয়াইনার, যিনি সনদের একজন বর্ণনাকারী। আর বুখারীর অন্য বর্ণনাটি, ৩১৮৩ নম্বর, যা বাগাভী উদ্ধৃত করেন, তাতে আছে সফরটি হয়েছিল রাসূলুল্লাহ ﷺ-এর সঙ্গে কুরাইশের চুক্তির মেয়াদে, তাঁর মা তখনও মুশরিক। সেখানে নবীজির উত্তর: ‘হ্যাঁ, তাঁর সঙ্গে সম্পর্ক রাখো।’ দুটিই বুখারীর সহীহ গ্রন্থে আছে, আর সংকলক নিজে এগুলোকে এই মানই দিয়েছেন।"
          },
          {
            "en": "A fuller story comes through 'Abdullah ibn al-Zubayr. Qutaylah came to her daughter Asma with gifts of food while still a polytheist; Asma refused to accept them or let her in until the Messenger of Allah ﷺ permitted it; 'A'ishah asked him, the verse came down, and he told Asma to accept the gift and take her mother in. At-Tabari and Ibn Kathir, citing Imam Ahmad, give it so; al-Baghawi has Asma ask herself. None of them grades it, and no grading is given here. Al-Qurtubi and Ma'arif add that Abu Bakr (RA) had divorced Qutaylah before Islam.",
            "bn": "আবদুল্লাহ ইবনুয যুবাইর (রাঃ)-এর সূত্রে আরও বিস্তারিত একটি ঘটনা এসেছে। কুতাইলা মুশরিক অবস্থায় মেয়ে আসমার কাছে খাবারের উপহার নিয়ে আসেন। আসমা উপহার নিতে এবং মাকে ঘরে ঢুকতে দিতে অস্বীকার করেন, যতক্ষণ না রাসূলুল্লাহ ﷺ অনুমতি দেন। আয়েশা (রাঃ) তাঁকে জিজ্ঞেস করলেন, আয়াত নাযিল হলো, আর তিনি আসমাকে উপহার গ্রহণ করতে ও মাকে ঘরে আনতে বললেন। তাবারী এবং ইমাম আহমাদের সূত্রে ইবন কাসীর ঘটনাটি এভাবেই আনেন। বাগাভীর বর্ণনায় আসমা নিজেই জিজ্ঞেস করেন। তাঁদের কেউ এর মান নির্ণয় করেননি, এখানেও করা হলো না। কুরতুবী ও মাআরিফুল কুরআন আরও জানান, ইসলামের আগেই আবু বকর (রাঃ) কুতাইলাকে তালাক দিয়েছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Next Verse Forbids",
          "bn": "পরের আয়াত যা নিষেধ করে"
        },
        "p": [
          {
            "en": "The paired verse, 60:9, opens with innama, only: Allah only forbids you, regarding those who fought you over religion, drove you from your homes and helped in driving you out, that you take them as allies. At-Tabari, with Mujahid, identifies them as the disbelievers of the people of Makkah, and explains the forbidden thing as becoming their awliya and helpers. Those who do so, he says, are the wrongdoers because they have placed their alliance where it does not belong and gone against Allah's command in it.",
            "bn": "জোড়া আয়াত ৬০:৯ শুরু হয় ইন্নামা, অর্থাৎ ‘কেবল’ শব্দ দিয়ে: যারা দীনের ব্যাপারে তোমাদের সঙ্গে লড়েছে, তোমাদের ঘরবাড়ি থেকে বের করে দিয়েছে আর বের করে দিতে সাহায্য করেছে, আল্লাহ কেবল তাদের বন্ধু বানাতে তোমাদের নিষেধ করেন। তাবারী মুজাহিদের সঙ্গে একমত হয়ে বলেন, এরা মক্কার কাফিররা। নিষিদ্ধ বিষয়টি তাঁর ব্যাখ্যায় তাদের আউলিয়া ও সাহায্যকারী হয়ে যাওয়া। যারা তা করে তারাই যালিম, তাবারীর মতে, কারণ তারা বন্ধুত্বকে তার অযোগ্য জায়গায় রেখেছে এবং এ ব্যাপারে আল্লাহর আদেশের বিরোধিতা করেছে।"
          },
          {
            "en": "As-Sa'di draws the line between the two verses plainly. What is forbidden is tawalli, alliance through affection and support in word and deed; your kindness and goodness that is not alliance with the polytheists Allah has not forbidden, and it falls under the general command to do good to relatives and to other people. The verse describes people in a particular history of fighting and expulsion. It describes what the text describes and licenses nothing against any living person or community.",
            "bn": "দুই আয়াতের মাঝের সীমারেখা সা'দী স্পষ্ট করে টেনে দেন। নিষিদ্ধ হলো তাওয়াল্লী, অর্থাৎ ভালোবাসা ও সাহায্যের মাধ্যমে, কথায় ও কাজে, মিত্রতা গড়া। আর যে সদাচার ও উপকার মুশরিকদের সঙ্গে মিত্রতা নয়, তা আল্লাহ নিষেধ করেননি; বরং তা আত্মীয় ও অন্য মানুষের প্রতি ইহসানের সাধারণ আদেশের মধ্যেই পড়ে। আয়াতটি লড়াই ও বহিষ্কারের এক নির্দিষ্ট ইতিহাসের মানুষদের বর্ণনা দেয়। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Loved for Being Fair",
          "bn": "ন্যায্যতার জন্য ভালোবাসা"
        },
        "p": [
          {
            "en": "The verse closes: inna Allaha yuhibbu al-muqsitin, Allah loves those who act justly. At-Tabari explains the muqsitun as the fair-minded who give people their due, who give right and justice from themselves, who are kind to those who are kind to them and do good to whoever does good to them. The Muyassar says: those who are just in their words and their deeds. Ibn Kathir refers back to his comment in Surah al-Hujurat, where 49:9 ends with the same words.",
            "bn": "আয়াতের শেষ বাক্য: ইন্নাল্লাহা ইউহিব্বুল মুকসিতীন, আল্লাহ ন্যায়পরায়ণদের ভালোবাসেন। তাবারীর ব্যাখ্যায় মুকসিত তারা, যারা মানুষকে তার প্রাপ্য বুঝিয়ে দেয়, নিজের দিক থেকে হক ও ইনসাফ আদায় করে। যে তাদের সঙ্গে সদাচার করে, তারাও তার সঙ্গে সদাচার করে; যে উপকার করে, তারাও তার উপকার করে। মুয়াসসার বলে: যারা কথায় ও কাজে ন্যায্য। ইবন কাসীর পাঠককে ফিরিয়ে দেন সূরা হুজুরাতে তাঁর আলোচনার দিকে, যেখানে ৪৯:৯ আয়াতও শেষ হয়েছে ঠিক এই শব্দে।"
          },
          {
            "en": "Under this clause Ibn Kathir brings a hadith he calls sahih. Muslim records it, number 1827, from 'Abdullah ibn 'Amr (RA), from the Prophet ﷺ. It gives the just a place of light and honour near the Most Merciful, and it says who they are: people who are fair when they judge, fair at home with their families, and fair in anything placed in their charge. The reflection on 38:26 quotes it in full. The hadith is general and is not attached to this verse; Ibn Kathir sets it beside the closing words.",
            "bn": "এই বাক্যের আলোচনায় ইবন কাসীর একটি হাদীস আনেন, যাকে তিনি সহীহ বলেন। মুসলিম এটি সংকলন করেছেন, ১৮২৭ নম্বরে, আবদুল্লাহ ইবন আমর (রাঃ) থেকে, তিনি নবী ﷺ থেকে। হাদীসটি ন্যায়পরায়ণদের দেয় পরম দয়াময়ের কাছে নূর আর সম্মানের জায়গা, আর জানিয়ে দেয় তারা কারা: যারা বিচারে, ঘরে পরিবারের সঙ্গে, আর হাতে থাকা যেকোনো দায়িত্বে ইনসাফ করে। পুরো পাঠ আছে ৩৮:২৬ আয়াতের প্রবন্ধে। হাদীসটি সাধারণ, এই আয়াতের সঙ্গে সরাসরি যুক্ত নয়। ইবন কাসীর শুধু আয়াতের শেষ শব্দগুলোর পাশে এটি রেখেছেন।"
          },
          {
            "en": "Al-Qurtubi closes with a caution from Ibn al-'Arabi. Some had argued from this verse that a Muslim son is obliged to maintain his disbelieving father; Ibn al-'Arabi calls that a grave slip, since permitting a thing or lifting a prohibition does not make it obligatory, it gives permissibility only. He also tells of the judge Isma'il ibn Ishaq, who honoured a dhimmi who came to him; those present objected, and he recited this verse to them.",
            "bn": "কুরতুবী শেষ করেন ইবনুল আরাবীর একটি সতর্কবাণী দিয়ে। কেউ কেউ এ আয়াত থেকে দলিল নিয়েছিলেন যে কাফির বাবার ভরণপোষণ মুসলিম ছেলের উপর ওয়াজিব। ইবনুল আরাবী একে বড় ভুল বলেন। কোনো কিছুর অনুমতি দেওয়া বা নিষেধ তুলে নেওয়া সেটিকে ওয়াজিব বানায় না, কেবল বৈধতা প্রমাণ করে। তিনি কাযী ইসমাঈল ইবন ইসহাকের ঘটনাও বলেন। এক যিম্মী তাঁর কাছে এলে তিনি তাকে সম্মান করেন। উপস্থিত লোকেরা আপত্তি তুললে তিনি তাদের এই আয়াত তিলাওয়াত করে শোনান।"
          }
        ]
      }
    ]
  },
  "60:10": {
    "sections": [
      {
        "h": {
          "en": "Women Who Crossed Alone",
          "bn": "একা পথ পাড়ি দেওয়া নারীরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi ties this verse to what came before. When Allah commanded the Muslims to give up alliance with the polytheists, he writes, that called for emigration from the lands of shirk; and since marriage is among the strongest causes of alliance, Allah set out the rulings on the emigration of women. The verses just before it, 60:8 and 60:9, drew the line between kindness and alliance. This verse turns to the people who crossed that line with their whole lives.",
            "bn": "কুরতুবী এ আয়াতকে আগের আয়াতগুলোর সঙ্গে জুড়ে দেখান। তাঁর কথা হলো, আল্লাহ যখন মুশরিকদের সঙ্গে মৈত্রী ছাড়তে বললেন, তখন শিরকের দেশ ছেড়ে হিজরত করা জরুরি হয়ে পড়ল। আর বিয়ে যেহেতু মৈত্রীর সবচেয়ে মজবুত কারণগুলোর মধ্যে পড়ে, তাই আল্লাহ নারীদের হিজরতের বিধান খুলে বললেন। ঠিক আগের আয়াত ৬০:৮ ও ৬০:৯ সদাচার আর মৈত্রীর মধ্যে সীমারেখা টেনেছে। এ আয়াত ফেরে সেই মানুষদের দিকে, যাঁরা গোটা জীবন নিয়ে সে সীমা পার হয়ে এসেছিলেন।"
          },
          {
            "en": "Al-Bukhari records the occasion through Marwan and al-Miswar ibn Makhramah, from the Companions of the Messenger of Allah ﷺ. When Suhail ibn 'Amr agreed the Hudaybiyah truce, he stipulated that the Prophet ﷺ 'should return to them (i.e. the pagans) anyone coming to him from their side, even if he was a Muslim'. The Muslims disliked it; Suhail would accept nothing else. The Prophet ﷺ agreed, returned Abu Jandal to his father, and returned every man who came in that period, even a Muslim.",
            "bn": "উপলক্ষটি বুখারী বর্ণনা করেছেন মারওয়ান ও মিসওয়ার ইবন মাখরামার সূত্রে, তাঁরা শুনেছেন রাসূলুল্লাহ ﷺ-এর সাহাবীদের কাছ থেকে। হুদায়বিয়ার সন্ধি লেখার সময় সুহাইল ইবন আমর শর্ত জুড়ে দেয়: তাদের দিক থেকে কেউ নবী ﷺ-এর কাছে এলে, মুসলিম হলেও, তাকে ফেরত দিতে হবে। মুসলিমরা শর্তটা অপছন্দ করলেন, কিন্তু সুহাইল এ ছাড়া রাজি হলো না। নবী ﷺ শর্তটি মেনে নিলেন। আবু জান্দালকে তাঁর বাবার হাতে ফিরিয়ে দিলেন, আর সন্ধির সেই সময়ে যে পুরুষই এল, মুসলিম হলেও, তাকে ফেরত পাঠালেন।"
          },
          {
            "en": "Then came the women. The same report, numbered 2711 in al-Bukhari's Sahih, continues: 'During that period some believing women emigrants including Um Kulthum bint 'Uqba bin Abu Muait who came to Allah's Messenger ﷺ and she was a young lady then. Her relative came to the Prophet ﷺ and asked him to return her, but the Prophet ﷺ did not return her to them for Allah had revealed the following Verse regarding women.' Where the translation says her relative, the Arabic has ahluha, her family.",
            "bn": "তারপর এলেন নারীরা। সহীহ বুখারীর ২৭১১ নম্বর হাদীসে একই বর্ণনা এগিয়ে চলে: সেই সময়ে কয়েকজন মুমিন নারী হিজরত করে আসেন। তাঁদের মধ্যে ছিলেন উম্মু কুলসূম বিনত উকবা ইবন আবী মুআইত, যিনি সেদিন রাসূলুল্লাহ ﷺ-এর কাছে চলে এসেছিলেন, আর তখন তিনি ছিলেন তরুণী। তাঁর পরিবারের লোকেরা এসে নবী ﷺ-কে অনুরোধ করল তাঁকে ফিরিয়ে দিতে। কিন্তু নবী ﷺ তাঁকে ফেরত দিলেন না, কারণ নারীদের ব্যাপারে আল্লাহ এ আয়াত নাযিল করেছিলেন। ইংরেজি অনুবাদে আছে তাঁর এক আত্মীয়, তবে আরবি পাঠে শব্দটি আহলুহা, তাঁর পরিবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Were Women in the Clause?",
          "bn": "শর্তে কি নারীরাও ছিলেন?"
        },
        "p": [
          {
            "en": "Ibn Kathir notes the clause in two wordings, 'no man of us comes to you' and 'no one of us comes to you', the second matching al-Bukhari's report above. On that wording, he says, the verse specifies the Sunnah, among the best examples of this, and on the way of some early scholars it abrogates it. Al-Qurtubi records a disagreement: one group holds that women were named in the truce and Allah annulled their return while keeping it for men; another, that the truce never named them.",
            "bn": "ইবন কাসীর জানান, শর্তটি দুই রকম শব্দে বর্ণিত: 'আমাদের কোনো পুরুষ তোমার কাছে এলে' এবং 'আমাদের কেউ তোমার কাছে এলে'। দ্বিতীয়টিই উপরের বুখারীর বর্ণনার সঙ্গে মেলে। তাঁর মতে, এই শব্দ ধরলে আয়াতটি সুন্নাহর একটি সাধারণ বিধানকে নির্দিষ্ট করে দিয়েছে, আর এটি এর সবচেয়ে সুন্দর দৃষ্টান্তগুলোর মধ্যে পড়ে। কিছু সালাফের রীতিতে আবার এটিকে নাসখ বা রহিতকরণ বলা হয়। কুরতুবী একটি মতভেদ লিখে রেখেছেন। এক দলের মতে, সন্ধিতে নারীদের কথা স্পষ্ট ছিল, আল্লাহ তাঁদের ফেরত দেওয়া বাতিল করেছেন আর পুরুষদের বেলায় তা বহাল রেখেছেন। আরেক দলের মতে, সন্ধিতে নারীদের নামই ছিল না।"
          },
          {
            "en": "On that second view the truce spoke generally of whoever became Muslim, its outward sense seemed to take in women with men, and Allah made clear that they stood outside it. As-Sa'di explains the difference in treatment: men were returned to keep the condition and complete a peace he calls among the greatest of benefits, while returning women carried many harms. Ma'arif al-Qur'an insists the exemption was no breach but a clarification of the clause, after which both sides went on acting upon the treaty for a period of time.",
            "bn": "দ্বিতীয় মত অনুযায়ী, সন্ধিতে সাধারণভাবে বলা হয়েছিল, যে-ই মুসলিম হয়ে আসুক। বাহ্যত মনে হতো পুরুষদের সঙ্গে নারীরাও এর মধ্যে পড়েন। আল্লাহ পরিষ্কার করে দিলেন, তাঁরা এর বাইরে। আচরণের এ পার্থক্য সা'দী বুঝিয়ে বলেন। পুরুষদের ফেরত দেওয়া হয়েছিল শর্ত রক্ষা করতে আর সন্ধিটা পূর্ণ করতে, যে সন্ধিকে তিনি সবচেয়ে বড় কল্যাণগুলোর একটি বলেন। অথচ নারীদের ফেরত দেওয়ায় ছিল নানা ক্ষতি। মাআরিফুল কুরআন জোর দিয়ে বলে, এ ব্যতিক্রম চুক্তিভঙ্গ ছিল না, ছিল শর্তটির ব্যাখ্যা। তারপরও দুই পক্ষ বেশ কিছু সময় সন্ধি মেনে চলেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Did You Come?",
          "bn": "কেন এসেছেন আপনি?"
        },
        "p": [
          {
            "en": "Fa-mtahinuhunna: examine them. At-Tabari records that Ibn 'Abbas, asked how the Messenger of Allah ﷺ examined the women, said he would have them swear: by Allah, she did not leave out of hatred of a husband, nor out of desire for another land, nor seeking worldly gain; by Allah, she left only out of love for Allah and His Messenger. Another report from Ibn 'Abbas in at-Tabari makes the test the testimony that there is no god but Allah and that Muhammad is His servant and Messenger.",
            "bn": "ফামতাহিনূহুন্না: তাঁদের পরখ করো। তাবারী বর্ণনা করেন, ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করা হয়েছিল, রাসূলুল্লাহ ﷺ নারীদের কীভাবে পরীক্ষা করতেন। তিনি বললেন, তিনি তাঁদের দিয়ে কসম করাতেন: আল্লাহর কসম, স্বামীর প্রতি বিদ্বেষে সে বের হয়নি, অন্য দেশের লোভে নয়, দুনিয়ার কিছু পাওয়ার আশায়ও নয়। আল্লাহর কসম, সে বের হয়েছে শুধু আল্লাহ ও তাঁর রাসূলের ভালোবাসায়। তাবারীতে ইবন আব্বাস থেকে আরেকটি বর্ণনাও আছে। সেখানে পরীক্ষাটি ছিল এ সাক্ষ্য দেওয়া যে আল্লাহ ছাড়া কোনো ইলাহ নেই, আর মুহাম্মাদ তাঁর বান্দা ও রাসূল।"
          },
          {
            "en": "The Followers put the same question in their own words. Mujahid: ask them what brought them, and if anger or resentment at their husbands brought them and they had not believed, return them. 'Ikrimah: she was asked whether love of Allah alone had brought her, not love for a man among us nor flight from her husband. Qatada: they swore that discord had not driven them out, only love of Islam and its people, and when they said so it was accepted from them. Each time, the deciding answer was her own.",
            "bn": "তাবিঈরাও একই প্রশ্ন নিজেদের ভাষায় বলেছেন। মুজাহিদের কথা: জিজ্ঞেস করো কী তাঁদের নিয়ে এসেছে। স্বামীর উপর রাগ বা অসন্তোষ যদি তাঁদের টেনে এনে থাকে আর তাঁরা ঈমান না এনে থাকেন, তবে তাঁদের ফিরিয়ে দাও। ইকরিমার বর্ণনায় তাঁকে জিজ্ঞেস করা হতো, কেবল আল্লাহর ভালোবাসাই কি তাঁকে এনেছে, আমাদের কোনো পুরুষের প্রেম বা স্বামীর কাছ থেকে পালানো নয়? কাতাদা বলেন, তাঁরা কসম করতেন যে দাম্পত্য কলহ তাঁদের বের করে আনেনি, এনেছে কেবল ইসলাম আর মুসলিমদের প্রতি ভালোবাসা। তাঁরা এ কথা বললে তা মেনে নেওয়া হতো। প্রতিবারই শেষ কথাটা ছিল নারীর নিজের মুখের উত্তর।"
          },
          {
            "en": "'A'ishah (RA) ties the examination to a later verse of the surah. Al-Bukhari records from her, number 4891: 'Allah's Messenger ﷺ used to examine the believing women who migrated to him in accordance with this Verse: O Prophet! When believing women come to you to take the oath of allegiance to you... Verily! Allah is Oft-Forgiving Most Merciful.' She went on: 'And if any of the believing women accepted the condition (assigned in the above-mentioned Verse), Allah's Messenger ﷺ would say to her. I have accepted your pledge of allegiance.'",
            "bn": "আয়েশা (রাঃ) পরীক্ষাটিকে এ সূরারই পরের একটি আয়াতের সঙ্গে জুড়ে দেন। বুখারী তাঁর কাছ থেকে বর্ণনা করেছেন, হাদীস নম্বর ৪৮৯১: রাসূলুল্লাহ ﷺ তাঁর কাছে হিজরত করে আসা মুমিন নারীদের পরীক্ষা করতেন এই আয়াত দিয়ে: হে নবী, মুমিন নারীরা যখন তোমার কাছে এসে বাইআত করে... নিশ্চয়ই আল্লাহ অতি ক্ষমাশীল, পরম দয়ালু। তিনি আরও বলেন: মুমিন নারীদের মধ্যে কেউ এ শর্ত মেনে নিলে রাসূলুল্লাহ ﷺ তাঁকে বলতেন, আমি তোমার বাইআত গ্রহণ করলাম।"
          },
          {
            "en": "Her report ends: 'He would only say that, for, by Allah, his hand never touched, any lady during that pledge of allegiance.' The verse she names is 60:12. Al-Qurtubi lists three views on what the examination was: the oath, the testimony, and the pledge of 60:12. Ma'arif al-Qur'an suggests they need not compete, since the women may first have sworn the oath and then given the pledge. This hadith stands in al-Bukhari's Sahih, which is the grading his collection gives it.",
            "bn": "তাঁর বর্ণনার শেষ অংশ: তিনি শুধু এ কথাটুকুই বলতেন। আল্লাহর কসম, সেই বাইআতে তাঁর হাত কখনো কোনো নারীর হাত স্পর্শ করেনি। আয়েশা (রাঃ) যে আয়াতের কথা বলছেন, তা ৬০:১২। পরীক্ষাটা আসলে কী ছিল, এ নিয়ে কুরতুবী তিনটি মত লিখেছেন: কসম, সাক্ষ্য, আর ৬০:১২ আয়াতের বাইআত। মাআরিফুল কুরআনের মতে এগুলোর মধ্যে বিরোধ নেই। হতে পারে নারীরা আগে কসম করতেন, তারপর বাইআত দিতেন। হাদীসটি সহীহ বুখারীতে আছে, আর বুখারীর সংকলনই তাকে এই মান দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Knower of Hidden Faith",
          "bn": "গোপন ঈমানের খবর যিনি রাখেন"
        },
        "p": [
          {
            "en": "Between the command to examine and the command not to return stands Allahu a'lamu bi-imanihinna: Allah knows best their faith. Al-Qurtubi reads it: this examination is for you, and Allah knows their faith best, for He has charge of what is hidden. 'If you know them to be believers' then means knowing by what appears of faith. The Muyassar speaks of the signs and evidence that appear to you, and as-Sa'di allows that the believers might know it without any examination at all.",
            "bn": "পরখ করার আদেশ আর ফেরত না দেওয়ার আদেশের মাঝখানে আছে আল্লাহু আ'লামু বি-ঈমানিহিন্না: তাঁদের ঈমান সম্পর্কে আল্লাহই ভালো জানেন। কুরতুবীর ব্যাখ্যায় এর মানে: এ পরীক্ষা তোমাদের জন্য। তাঁদের ঈমান আল্লাহ সবচেয়ে ভালো জানেন, কারণ গোপন বিষয়ের ভার তাঁরই হাতে। তাই 'যদি তোমরা তাঁদের মুমিন বলে জানো' কথাটির অর্থ, ঈমানের যে চিহ্ন বাইরে দেখা যায় তা দিয়ে জানা। মুয়াসসার বলে তোমাদের সামনে প্রকাশ পাওয়া আলামত ও প্রমাণের কথা। আর সা'দী মেনে নেন, কোনো পরীক্ষা ছাড়াই মুমিনরা তা জেনে যেতে পারেন।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the line plainly: real faith belongs to the heart, which none but Allah knows; a person's faith can be estimated from their words and the circumstances, and Muslims are obliged to do just this much. Ibn Kathir stresses the other side of the same words: they show that faith can be known with certainty. And the verse itself has already called these women al-mu'minat, the believing women, before any examination begins.",
            "bn": "মাআরিফুল কুরআন সীমারেখাটা পরিষ্কার করে টানে। আসল ঈমানের জায়গা অন্তর, আর অন্তরের খবর আল্লাহ ছাড়া কেউ জানে না। মানুষের মুখের স্বীকারোক্তি আর আশপাশের অবস্থা দেখে তার ঈমান আন্দাজ করা যায়, আর মুসলিমদের দায়িত্ব এটুকুই। ইবন কাসীর একই শব্দের অন্য দিকটায় জোর দেন। তাঁর মতে, এ কথাগুলো দেখায় যে ঈমান নিশ্চিতভাবে জানা সম্ভব। আর আয়াত নিজেই, পরীক্ষা শুরুর আগেই, এ নারীদের ডেকেছে আল-মু'মিনাত নামে, ঈমানদার নারীরা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Marriage Undone by Faith",
          "bn": "ঈমানে ছিন্ন হওয়া বিয়ে"
        },
        "p": [
          {
            "en": "La hunna hillun lahum wa-la hum yahilluna lahunna. At-Tabari explains: the believing women are not lawful for the disbelievers, nor the disbelievers for the believing women. Ibn Kathir calls this the verse that made Muslim women unlawful to the polytheists, after it had been permitted in early Islam. His example is Zaynab, daughter of the Prophet ﷺ, a Muslim while her husband Abu al-'As ibn al-Rabi' kept his people's religion, who sent her mother Khadijah's necklace to ransom him after Badr.",
            "bn": "লা হুন্না হিল্লুল লাহুম ওয়া লা হুম ইয়াহিল্লূনা লাহুন্না। তাবারী খুলে বলেন: মুমিন নারীরা কাফিরদের জন্য হালাল নন, আর কাফিররাও মুমিন নারীদের জন্য হালাল নয়। ইবন কাসীরের মতে, এ আয়াতই মুসলিম নারীদের মুশরিকদের জন্য হারাম করেছে। ইসলামের শুরুর দিকে এটা জায়েয ছিল। তাঁর দৃষ্টান্ত নবী ﷺ-এর মেয়ে যাইনাব (রাঃ)। তিনি মুসলিম ছিলেন, আর তাঁর স্বামী আবুল আস ইবনুর রাবী তখনও নিজের গোত্রের ধর্মে। বদরের পর স্বামীকে মুক্ত করতে যাইনাব পাঠিয়েছিলেন তাঁর মা খাদীজার (রাঃ) হার।"
          },
          {
            "en": "What ends the marriage is debated, and each side cites the verse. Al-Qurtubi calls it the clearest proof that a Muslim woman is separated from her husband by her Islam, not by her emigration, and holds that view correct. He records Abu Hanifah's view that the cause is the difference of the two lands, a principle Ma'arif al-Qur'an sets out: the husband is first invited to Islam, and if he refuses, or cannot be reached in another land, the separation is complete. These are the jurists' views, reported as theirs.",
            "bn": "বিয়েটা ঠিক কিসে ভাঙে, তা নিয়ে মতভেদ আছে, আর প্রত্যেক পক্ষই এ আয়াতকে দলিল বানায়। কুরতুবীর মতে, এ আয়াত সবচেয়ে স্পষ্ট প্রমাণ যে মুসলিম নারীকে স্বামী থেকে আলাদা করে তাঁর ইসলাম, তাঁর হিজরত নয়। তিনি এ মতকেই সঠিক বলেন। আবার তিনি আবু হানীফার মতও লিখেছেন: কারণ হলো দুই দেশের ভিন্নতা। মাআরিফুল কুরআন এ নীতি ব্যাখ্যা করে। প্রথমে স্বামীকে ইসলামের দাওয়াত দেওয়া হবে। সে অস্বীকার করলে, কিংবা অন্য দেশে থাকায় তার কাছে পৌঁছানো না গেলে, বিচ্ছেদ পূর্ণ হয়। এগুলো ফকীহদের মত, তাঁদের নামেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "What Was Spent, What Is Hers",
          "bn": "যা খরচ হয়েছিল, যা তাঁর পাওনা"
        },
        "p": [
          {
            "en": "Wa-atuhum ma anfaqu: and give them what they have spent. Ibn Kathir, citing Ibn 'Abbas, Mujahid, Qatada, al-Zuhri and others, explains it as the polytheist husbands of the emigrant women: pay them the dowers they had given. Al-Qurtubi calls it keeping the covenant: a husband kept from his wife by the sanctity of Islam is repaid, so that he does not lose wife and wealth together. Ma'arif al-Qur'an notes the order is addressed to the community, not to the woman, who may have nothing left to return.",
            "bn": "ওয়া আতূহুম মা আনফাকূ: আর তারা যা খরচ করেছে তা তাদের দিয়ে দাও। ইবন কাসীর ইবন আব্বাস, মুজাহিদ, কাতাদা, যুহরী ও আরও অনেকের সূত্রে বলেন, এখানে উদ্দেশ্য হিজরতকারী নারীদের মুশরিক স্বামীরা: তারা যে মোহর দিয়েছিল তা তাদের ফেরত দাও। কুরতুবী এতে দেখেন চুক্তি রক্ষার দিক। ইসলামের মর্যাদার কারণে যে স্বামীকে স্ত্রী থেকে আটকে দেওয়া হলো, তাকে অর্থ ফেরত দেওয়া হয়, যাতে স্ত্রী আর সম্পদ একসঙ্গে তার হাতছাড়া না হয়। মাআরিফুল কুরআন খেয়াল করিয়ে দেয়, আদেশটা গোটা সমাজের প্রতি, নারীর প্রতি নয়। কারণ তাঁর হাতে ফেরত দেওয়ার মতো কিছু না-ও থাকতে পারে।"
          },
          {
            "en": "Then: no blame upon you if you marry them when you have given them their ujur, which at-Tabari explains as their dowers, even if they have husbands in the land of war. Ibn Kathir adds the conditions: the end of the waiting period, a guardian and the rest. Ma'arif al-Qur'an says payment is not a condition of the marriage's validity, but it is named because a dower had already gone to the former husband, and a new husband might think nothing more was owed. That dower belonged to the earlier marriage; the new dower is hers.",
            "bn": "তারপর বলা হয়েছে: তাঁদের উজূর দিয়ে দিলে তাঁদের বিয়ে করায় তোমাদের কোনো দোষ নেই। তাবারী উজূর মানে বলেছেন মোহর, আর বলেছেন, যুদ্ধরত দেশে তাঁদের স্বামী থাকলেও এ অনুমতি আছে। ইবন কাসীর শর্তগুলো যোগ করেন: ইদ্দত শেষ হওয়া, অভিভাবক থাকা ইত্যাদি। মাআরিফুল কুরআনের মতে, মোহর পরিশোধ বিয়ে শুদ্ধ হওয়ার শর্ত নয়। তবু তা উল্লেখ করা হয়েছে, কারণ আগের মোহর সাবেক স্বামীর কাছে চলে গেছে, আর নতুন স্বামী হয়তো ভাবতেন, আর কিছু দেওয়ার নেই। সেই মোহর ছিল আগের বিয়ের। নতুন মোহর তাঁর নিজের পাওনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Ropes That Are Let Go",
          "bn": "যে রশি ছেড়ে দিতে হয়"
        },
        "p": [
          {
            "en": "Wa-la tumsiku bi-'isami l-kawafir: do not hold to the ties of disbelieving women. At-Tabari explains 'isam as the plural of 'ismah, whatever is held on by, of contract and cause: do not hold to their ropes. He reads it as forbidding marriage to idol-worshipping women and commanding parting from them, and accepts the readings tumsiku and tumassiku as equally correct. Al-Qurtubi records that kawafir here means idol-worshippers, while others took the word as general, with the women of the People of the Book excepted.",
            "bn": "ওয়া লা তুমসিকূ বি-ইসামিল কাওয়াফির: কাফির নারীদের বন্ধন আঁকড়ে ধরে রেখো না। তাবারী বলেন, ইসাম শব্দটি ইসমার বহুবচন। ইসমা মানে যা ধরে মানুষ টিকে থাকে, চুক্তি হোক বা সম্পর্কের সূত্র। কথাটির অর্থ তাই: তাদের রশি ধরে রেখো না। তাঁর ব্যাখ্যায় এটি মূর্তিপূজারী নারীদের বিয়ে করার নিষেধাজ্ঞা, আর তাদের থেকে আলাদা হয়ে যাওয়ার আদেশ। তুমসিকূ আর তুমাসসিকূ, এই কিরাআতগুলোকে তিনি সমান সঠিক বলেন। কুরতুবী লিখেছেন, এখানে কাওয়াফির মানে মূর্তিপূজারী নারী। অন্যদের মতে শব্দটি ব্যাপক, তবে আহলে কিতাবের নারীরা এর বাইরে।"
          },
          {
            "en": "Al-Bukhari's long account of al-Hudaybiyah, number 2731 in the text read, records the result: 'Then some believing women came (to the Prophet ﷺ); and Allah revealed the following Divine Verses: O you who believe, when the believing women come to you as emigrants examine them... (60:10) 'Umar then divorced two wives of his who were infidels. Later on Muawiya bin Abu Sufyan married one of them, and Safwan bin Umaiya married the other.' Ibn Ishaq's report from al-Zuhri, in at-Tabari and Ibn Kathir, names Abu Jahm for the second marriage.",
            "bn": "হুদায়বিয়া নিয়ে বুখারীর দীর্ঘ বর্ণনায়, যে পাঠ দেখা হয়েছে সেখানে নম্বর ২৭৩১, এর ফলাফল লেখা আছে: তারপর কয়েকজন মুমিন নারী নবী ﷺ-এর কাছে এলেন, আর আল্লাহ নাযিল করলেন: হে মুমিনগণ, মুমিন নারীরা হিজরত করে তোমাদের কাছে এলে তাঁদের পরখ করো (৬০:১০)। তখন উমার (রাঃ) তাঁর দুই কাফির স্ত্রীকে তালাক দিলেন। পরে মুআবিয়া ইবন আবী সুফিয়ান তাদের একজনকে বিয়ে করেন, আর সাফওয়ান ইবন উমাইয়া অন্যজনকে। তাবারী ও ইবন কাসীরে যুহরী থেকে ইবন ইসহাকের বর্ণনায় দ্বিতীয় বিয়েতে নাম আছে আবু জাহমের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Ruling Both Sides Owed",
          "bn": "দুই পক্ষের উপরই যে বিধান"
        },
        "p": [
          {
            "en": "Wa-s'alu ma anfaqtum wal-yas'alu ma anfaqu: ask for what you spent, and let them ask for what they spent. At-Tabari addresses it to believers whose wives had gone over to Quraysh: ask whoever married them there for the dower, and the polytheists may ask the same of you. Mujahid places it within the peace between Muhammad ﷺ and Quraysh. Al-Qurtubi calls the arrangement fairness and justice between the two situations. As-Sa'di draws from it that the loss of a marriage has a value, so that one who wrongfully breaks up another's marriage owes the dower.",
            "bn": "ওয়াসআলূ মা আনফাকতুম ওয়াল ইয়াসআলূ মা আনফাকূ: তোমরা যা খরচ করেছ তা চেয়ে নাও, আর তারাও চেয়ে নিক যা তারা খরচ করেছে। তাবারীর মতে কথাটা সেই মুমিনদের প্রতি, যাদের স্ত্রীরা কুরাইশের কাছে চলে গিয়েছিল। ওখানে যে তাদের বিয়ে করেছে, তার কাছে মোহর চেয়ে নাও। মুশরিকরাও তোমাদের কাছে একই দাবি করতে পারে। মুজাহিদ বিষয়টিকে মুহাম্মাদ ﷺ ও কুরাইশের মধ্যকার সন্ধির ভেতরে রাখেন। কুরতুবী এ ব্যবস্থাকে বলেন দুই অবস্থার মধ্যে ইনসাফ ও ন্যায়। সা'দী এখান থেকে সিদ্ধান্ত টানেন, বিয়ে হারানোরও একটা মূল্য আছে। তাই কেউ অন্যায়ভাবে কারও বিয়ে ভেঙে দিলে তাকে মোহরের দায় নিতে হবে।"
          },
          {
            "en": "Dhalikum hukmu-llah: that is the judgement of Allah. At-Tabari reads it as a command not to overstep it. Al-Zuhri, in at-Tabari and al-Baghawi, reports how it went: the believers accepted Allah's ruling and paid what the polytheists had spent, while the polytheists refused, and Allah revealed the next verse, 60:11. He adds that without this ruling the Prophet ﷺ would have returned the women as he returned the men, and without the truce he would have kept the women and returned no dower. Ibn Kathir: Allah knows what is good for His servants and is Wise in it.",
            "bn": "যালিকুম হুকমুল্লাহ: এটাই আল্লাহর বিধান। তাবারীর ব্যাখ্যায় এর মানে, এ সীমা পেরিয়ে যেয়ো না। তাবারী ও বাগাভীতে যুহরী জানান, কী ঘটেছিল। মুমিনরা আল্লাহর বিধান মেনে নিলেন, মুশরিকদের খরচ করা অর্থ ফেরত দিলেন। মুশরিকরা মানতে অস্বীকার করল। তখন আল্লাহ পরের আয়াত, ৬০:১১, নাযিল করলেন। যুহরী আরও বলেন, এ বিধান না এলে নবী ﷺ পুরুষদের মতো নারীদেরও ফেরত দিতেন। আর সন্ধি না থাকলে তিনি নারীদের রেখে দিতেন, কোনো মোহরও ফেরত দিতেন না। ইবন কাসীরের ভাষায়, আল্লাহ জানেন কিসে তাঁর বান্দাদের কল্যাণ, আর তাতে তিনি প্রজ্ঞাময়।"
          },
          {
            "en": "The verse describes one treaty, one clause and the people of that time, and it licenses nothing against any living person or community. What it leaves the reader is a picture. Women chose faith at real cost and crossed alone; their own sworn word was received, their hearts were left to Allah, and the dower due to them was theirs. Alongside them stands a community made to keep its word with an opponent, down to repaying what that opponent had spent, because that was the judgement of Allah.",
            "bn": "আয়াতটি একটি নির্দিষ্ট সন্ধি, একটি নির্দিষ্ট শর্ত আর সে যুগের মানুষদের কথা বলে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। পাঠকের সামনে এটি একটা ছবি রেখে যায়। কয়েকজন নারী সত্যিকারের মূল্য দিয়ে ঈমান বেছে নিয়েছিলেন, একা পথ পাড়ি দিয়েছিলেন। তাঁদের শপথ করা কথা মেনে নেওয়া হয়েছিল, অন্তরের বিচার আল্লাহর হাতে রাখা হয়েছিল, আর তাঁদের প্রাপ্য মোহর তাঁদেরই ছিল। তাঁদের পাশে দাঁড়িয়ে এক সমাজ, যাকে প্রতিপক্ষের সঙ্গেও কথা রাখতে হয়েছিল, প্রতিপক্ষের খরচ করা অর্থ পর্যন্ত ফেরত দিয়ে। কারণ সেটাই ছিল আল্লাহর বিধান।"
          }
        ]
      }
    ]
  },
  "60:11": {
    "sections": [
      {
        "h": {
          "en": "One Side Paid, One Refused",
          "bn": "একপক্ষ দিল, অন্যপক্ষ দিল না"
        },
        "p": [
          {
            "en": "Wa-in fatakum shay'un min azwajikum ila l-kuffar: and if any of your wives have passed from you to the disbelievers. At-Tabari takes 'you' as the believers among the Companions of the Messenger of Allah ﷺ, and the passing as joining the other side. The ruling before it, that each side repay the dowers of wives who had crossed over, and the polytheists' refusal of it, are told in the reflection on 60:10. This verse begins where that refusal left matters: the believers had paid what they owed, and the husbands among them had received nothing in return.",
            "bn": "ওয়া ইন ফাতাকুম শাইউম মিন আযওয়াজিকুম ইলাল কুফফার: তোমাদের স্ত্রীদের কেউ যদি তোমাদের হাতছাড়া হয়ে কাফিরদের কাছে চলে যায়। তাবারীর মতে 'তোমরা' বলতে এখানে রাসূলুল্লাহ ﷺ-এর সাহাবী মুমিনদের বোঝানো হয়েছে, আর হাতছাড়া হওয়া মানে ওপক্ষের সঙ্গে গিয়ে মেলা। আগের আয়াতের বিধান ছিল, যে স্ত্রীরা এক পক্ষ ছেড়ে অন্য পক্ষে গেছেন, দুই পক্ষই তাঁদের মোহর ফিরিয়ে দেবে। সে বিধান আর মুশরিকদের অস্বীকারের কথা ৬০:১০ আয়াতের আলোচনায় বলা হয়েছে। এ আয়াত শুরু হয় ঠিক তার পর থেকে। মুমিনরা নিজেদের দেনা মিটিয়েছেন, অথচ তাঁদের মধ্যে যাঁরা স্ত্রী হারিয়েছেন, তাঁরা বদলে কিছুই পাননি।"
          },
          {
            "en": "Al-Qurtubi relays, through az-Zuhri from 'Urwah, 'A'ishah's (RA) account of the letters. The Muslims wrote that Allah had judged between the two sides: if a woman of ours comes to you, send us her dower, and if a woman of yours comes to us, we send you hers. The reply said that they knew of nothing with them that belonged to the Muslims, but if the Muslims were holding anything of theirs, they should send it. Then Allah sent this verse down. Al-Qurtubi gives no grading for the report.",
            "bn": "চিঠি চালাচালির বিবরণটি কুরতুবী এনেছেন আয়েশা (রাঃ) থেকে, উরওয়ার সূত্রে যুহরীর বর্ণনায়। মুসলিমরা লিখলেন, আল্লাহ দুই পক্ষের মধ্যে ফয়সালা করে দিয়েছেন। আমাদের কোনো নারী তোমাদের কাছে গেলে তাঁর মোহর আমাদের পাঠাবে, আর তোমাদের কোনো নারী আমাদের কাছে এলে আমরা তাঁর মোহর তোমাদের পাঠাব। জবাব এল: তোমাদের কোনো পাওনা আমাদের কাছে আছে বলে আমাদের জানা নেই, তবে আমাদের কিছু তোমাদের কাছে থাকলে পাঠিয়ে দাও। তখন আল্লাহ এ আয়াত নাযিল করলেন। বর্ণনাটির কোনো মান কুরতুবী উল্লেখ করেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Az-Zuhri's Account in the Sahih",
          "bn": "সহীহ বুখারীতে যুহরীর বিবরণ"
        },
        "p": [
          {
            "en": "Al-Bukhari records the occasion in his Sahih, number 2733, inside a longer report from az-Zuhri: the pagans refused to pay, and Allah revealed this verse. The report then continues, and this is an excerpt from it: 'So, Allah ordered that the Muslim whose wife has gone, should be given, as a compensation of the Mahr he had given to his wife, from the Mahr of the wives of the pagans who had emigrated deserting their husbands. We do not know any of the women emigrants who deserted Islam after embracing it.'",
            "bn": "ঘটনাটি বুখারী তাঁর সহীহ গ্রন্থে এনেছেন, ২৭৩৩ নম্বরে, যুহরীর একটি দীর্ঘ বর্ণনার ভেতরে: মুশরিকরা অর্থ দিতে অস্বীকার করল, আর আল্লাহ এ আয়াত নাযিল করলেন। বর্ণনাটি এরপর এগিয়ে যায়, তার একটি অংশ এ রকম: 'তাই আল্লাহ আদেশ দিলেন, যে মুসলিমের স্ত্রী চলে গেছেন, স্ত্রীকে দেওয়া মোহরের ক্ষতিপূরণ তাঁকে দেওয়া হবে মুশরিকদের সেই স্ত্রীদের মোহর থেকে, যাঁরা স্বামী ছেড়ে হিজরত করে এসেছেন। হিজরত করে আসা নারীদের কেউ ঈমান আনার পর ইসলাম ছেড়ে গেছেন, এমন কারও কথা আমাদের জানা নেই।' (আমাদের অনুবাদ)"
          },
          {
            "en": "These sentences are az-Zuhri's own telling, not a saying of the Prophet ﷺ. In the Arabic he names the money al-'aqib and explains it: what the Muslims pay to a man whose wife had emigrated from among the disbelievers. The verse's verb, fa-'aqabtum, is thus already being explained inside the report. His last sentence honours the women of 60:10, for he knew of none among those emigrants who had left Islam after believing. This verse speaks of wives who went the other way, and nothing in it should be laid on the women who came.",
            "bn": "কথাগুলো যুহরীর নিজের বিবরণ, নবী ﷺ-এর বাণী নয়। আরবি পাঠে তিনি এ অর্থের নাম দেন আল-আকিব, আর তার ব্যাখ্যাও দেন: কাফিরদের মধ্য থেকে যার স্ত্রী হিজরত করে চলে এসেছেন, মুসলিমরা তাকে যা দেয়। আয়াতের ক্রিয়া ফাআকাবতুমের ব্যাখ্যা তাই এ বর্ণনার ভেতরেই শুরু হয়ে গেছে। তাঁর শেষ বাক্যটি ৬০:১০ আয়াতের নারীদের সম্মান জানায়। হিজরত করে আসা সেই নারীদের কেউ ঈমান আনার পর ইসলাম ছেড়েছেন বলে তাঁর জানা ছিল না। এ আয়াত বলছে উল্টো দিকে চলে যাওয়া স্ত্রীদের কথা। যাঁরা এসেছিলেন, এর কোনো কিছু তাঁদের উপর চাপানো ঠিক নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Disbelievers Are Meant?",
          "bn": "কোন কাফিরদের কথা এখানে?"
        },
        "p": [
          {
            "en": "At-Tabari records two answers. Mujahid and Qatadah say these are disbelievers who had no treaty with the Messenger of Allah ﷺ. Az-Zuhri says they are the disbelievers of Quraysh, who were people of a truce. On the first answer the husband has no agreement to appeal to; on the second there is an agreement, and it was not honoured. Ibn Kathir sums up the first: when a wife went over and they paid her husband nothing, then for a wife who came from them nothing was paid either, until the first husband had received what he spent.",
            "bn": "তাবারী দুটি উত্তর লিখে রেখেছেন। মুজাহিদ ও কাতাদা বলেন, এরা সেই কাফির, রাসূলুল্লাহ ﷺ-এর সঙ্গে যাদের কোনো চুক্তি ছিল না। যুহরী বলেন, এরা কুরাইশের কাফির, যাদের সঙ্গে সন্ধি চলছিল। প্রথম উত্তর ধরলে স্বামীর হাতে দেখানোর মতো কোনো চুক্তিই নেই। দ্বিতীয় উত্তর ধরলে চুক্তি আছে, কিন্তু তা মানা হয়নি। প্রথম মতটির সারকথা ইবন কাসীর এভাবে বলেন: কারও স্ত্রী ওদের কাছে চলে গেলেন, আর ওরা স্বামীকে কিছুই দিল না। তাহলে ওদের কোনো স্ত্রী এদিকে এলে তাঁর স্বামীকেও কিছু দেওয়া হবে না, যতক্ষণ না প্রথম স্বামী নিজের খরচের সমান পেয়ে যান।"
          },
          {
            "en": "Al-Qurtubi's record of the same two men is wider. There Qatadah and Mujahid say the verse covers those with whom there is a treaty and those with whom there is none, and a separate report has Qatadah speak only of those with a treaty. From Ibn 'Abbas (RA) al-Qurtubi relays the case of a wife who joins the disbelievers of Makkah when no treaty stands. At-Tabari sets out his two views and, at this point, prefers neither; it is left open here as well.",
            "bn": "একই দুজনের কথা কুরতুবীর কাছে আরও ব্যাপক। সেখানে কাতাদা ও মুজাহিদ বলেন, যাদের সঙ্গে চুক্তি আছে আর যাদের সঙ্গে নেই, আয়াতটি দুই দলকেই ধরে। আলাদা আরেকটি বর্ণনায় কাতাদা শুধু চুক্তিবদ্ধদের কথা বলেন। ইবন আব্বাস (রাঃ) থেকে কুরতুবী যে অবস্থার কথা আনেন, তাতে স্ত্রী গিয়ে মেলেন মক্কার কাফিরদের সঙ্গে, আর তখন কোনো চুক্তি নেই। তাবারী তাঁর দুটি মত পাশাপাশি রাখেন, এ জায়গায় কোনোটিকে এগিয়ে দেন না। এখানেও প্রশ্নটা খোলা রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Spoils, Requital or a Turn",
          "bn": "গনীমত, সমান বদলা, নাকি পালা"
        },
        "p": [
          {
            "en": "Everything then hangs on one verb, fa-'aqabtum. At-Tabari glosses it broadly: you came to have an outcome over them. Masruq explains it as you took spoils, and Mujahid as you gained spoils from Quraysh or from others. Al-Baghawi says this is how the commentators understood it: you went out on campaign and gained from the disbelievers an 'uqba, a final return, which is the spoils. He adds another gloss, introduced with 'it is said': you prevailed, and the outcome was yours.",
            "bn": "এরপর সব নির্ভর করে একটি ক্রিয়ার উপর, ফাআকাবতুম। তাবারী এর ব্যাপক একটা অর্থ দেন: তাদের বিপরীতে তোমাদের হাতে একটা ফল এল। মাসরূক এর মানে করেন, তোমরা গনীমত পেলে। মুজাহিদ বলেন, কুরাইশ বা অন্য কারও কাছ থেকে তোমরা গনীমত পেলে। বাগাভী জানান, তাফসীরকারেরা কথাটা এভাবেই বুঝেছেন: তোমরা অভিযানে গেলে আর কাফিরদের কাছ থেকে পেলে উকবা, শেষ ফল, আর সেটাই গনীমত। 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি অর্থও যোগ করেন: তোমরা জয়ী হলে, শেষ ফল তোমাদেরই হলো।"
          },
          {
            "en": "A second sense is requital. Al-Qurtubi relays it from Qatadah and Mujahid: you took like for like. Ma'arif al-Qur'an works it out as withholding an amount equal to what the other side owed and had not paid. A third sense is given in a note to the English edition of Ma'arif: the verb comes from taking turns, as riders do with one mount, so it means that your turn to pay has come. The dower due to the other side then goes to your own unpaid men instead. The note names al-Alusi and Ashraf Thanawi for this view.",
            "bn": "দ্বিতীয় অর্থ সমান বদলা। কাতাদা ও মুজাহিদ থেকে কুরতুবী তা বর্ণনা করেন: তোমরা সমানে সমান আদায় করলে। মাআরিফুল কুরআন এর হিসাবটা খুলে বলে। ওপক্ষের যতটুকু দেনা বাকি ছিল আর তারা দেয়নি, ঠিক ততটুকু আটকে রাখা। তৃতীয় অর্থটি আছে মাআরিফের ইংরেজি সংস্করণের একটি টীকায়। সেখানে ক্রিয়াটি এসেছে পালা করা থেকে, একই বাহনে যেমন পালা করে চড়া হয়। অর্থ দাঁড়ায়, এবার তোমাদের দেওয়ার পালা এসেছে। তখন ওপক্ষকে যে মোহর দেওয়ার কথা, তা যাবে নিজেদের সেই পুরুষদের হাতে, যাঁরা কিছু পাননি। টীকায় এ মতের জন্য আলূসী ও আশরাফ থানবীর নাম আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of Which Purse?",
          "bn": "টাকাটা আসবে কোন তহবিল থেকে?"
        },
        "p": [
          {
            "en": "Where does the money come from? Az-Zuhri, in at-Tabari, says from the al-'aqib: the dowers of the emigrant women, still in the believers' hands and due to be sent to the polytheists. If a believer's wife went over after this verse, the believers would repay him out of that, and then send the polytheists whatever was left, if anything remained. The other side had refused to pay, and still, on az-Zuhri's account, nothing beyond the unpaid man's due was to be kept from them.",
            "bn": "টাকাটা আসবে কোথা থেকে? তাবারীর বর্ণনায় যুহরী বলেন, আল-আকিব থেকে: হিজরত করে আসা নারীদের যে মোহর মুশরিকদের পাঠানোর কথা, অথচ তখনও মুমিনদের হাতে আছে। এ আয়াতের পর কোনো মুমিনের স্ত্রী ওপক্ষে চলে গেলে মুমিনরা সেখান থেকে তাঁর খরচ মিটিয়ে দেবেন। তারপর কিছু বেঁচে থাকলে তা মুশরিকদের পাঠিয়ে দেবেন। ওপক্ষ টাকা দিতে অস্বীকার করেছে। তবু যুহরীর বিবরণে, যিনি পাননি তাঁর পাওনাটুকুর বাইরে ওদের কিছুই আটকে রাখার কথা নয়।"
          },
          {
            "en": "Others say it comes from spoils. At-Tabari relays this from Ibn 'Abbas, through al-'Awfi's chain, and from Mujahid. Qatadah gives the order of things: the husband receives what he had conveyed to her out of the whole of the spoils, and only afterwards do the fighters divide them. Az-Zuhri is on this side too. Asked about the verse by Ibn Ishaq, he said: if no woman has come to you for whom you take the like of what they take from you, compensate him from fay', the gain at-Tabari names beside spoils, if you obtain any.",
            "bn": "অন্যরা বলেন, তা আসবে গনীমত থেকে। তাবারী এ কথা এনেছেন ইবন আব্বাস (রাঃ) থেকে, আওফীর সূত্রে, আর মুজাহিদ থেকেও। কোনটা আগে, কোনটা পরে, তা কাতাদা বলে দেন। স্ত্রীকে যা দিয়েছিলেন, স্বামী তা পাবেন পুরো গনীমত থেকে, তারপর যোদ্ধারা বাকিটা ভাগ করবেন। যুহরীর নাম এদিকেও আছে। ইবন ইসহাক তাঁকে আয়াতটি নিয়ে জিজ্ঞেস করেছিলেন। তিনি বললেন, ওরা তোমাদের কাছ থেকে যা নেয়, তার সমান নেওয়ার মতো কোনো নারী যদি ওদের দিক থেকে না এসে থাকেন, তাহলে ফাই পেলে তা থেকে স্বামীকে ক্ষতিপূরণ দাও। গনীমতের পাশে তাবারী এই ফাইয়ের নামও নেন।"
          },
          {
            "en": "At-Tabari ends by refusing to narrow it. Allah commanded that these men be paid when the believers had an outcome over the other side, whether through spoils or through women of theirs coming over, and He did not single out one kind of property; so any of them will serve. Ibn Kathir finds no contradiction between the views: if the first way is possible it comes first, and if not, then the spoils. He calls this wider, and says it is at-Tabari's choice. Al-Muyassar likewise says: from the spoils or from something else.",
            "bn": "তাবারী শেষে কোনো একটিতে আটকে থাকতে রাজি হন না। ওপক্ষের বিপরীতে মুমিনদের হাতে কিছু এলে এই স্বামীদের দিতে হবে, আল্লাহর আদেশ এটাই। তা গনীমত থেকে আসুক, কিংবা ওদের নারীরা চলে আসার কারণে আসুক। আল্লাহ কোনো একটি সম্পদ নির্দিষ্ট করে দেননি, তাই যেকোনোটি থেকেই দেওয়া চলে। ইবন কাসীর মতগুলোর মধ্যে কোনো বিরোধ দেখেন না। প্রথম পথটি সম্ভব হলে সেটিই আগে, না হলে গনীমত। তাঁর ভাষায় এটি বেশি প্রশস্ত, আর তাবারীও এটিই বেছে নিয়েছেন। মুয়াসসারও বলে, গনীমত থেকে কিংবা অন্য কিছু থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Exactly What He Had Given",
          "bn": "যতটুকু দিয়েছিলেন, ঠিক ততটুকু"
        },
        "p": [
          {
            "en": "Whatever the purse, the amount is fixed: mithla ma anfaqu, the like of what they spent. At-Tabari explains it as the dower they had spent on their wives, and al-Muyassar as the like of the dowers they had given before. Mujahid puts it as the dower of her like, paid to her husband. In 60:10 ma anfaqu named what the disbelieving husbands had spent and were to be given; here it measures what a believing husband receives. The two verses use one word for both sides.",
            "bn": "তহবিল যেটাই হোক, পরিমাণটা বাঁধা: মিসলা মা আনফাকূ, তারা যা খরচ করেছে তার সমান। তাবারীর ব্যাখ্যায় এটি সেই মোহর, যা তাঁরা স্ত্রীদের জন্য খরচ করেছিলেন। মুয়াসসার বলে, আগে তাঁরা যে মোহর দিয়েছিলেন তার সমান। মুজাহিদের কথায়, সে নারীর মতো নারীর যে মোহর, তা-ই স্বামীকে দেওয়া হবে। ৬০:১০ আয়াতে মা আনফাকূ ছিল কাফির স্বামীদের খরচ, যা তাদের দিয়ে দিতে বলা হয়েছিল। এখানে একই শব্দ দিয়ে মাপা হচ্ছে মুমিন স্বামীর পাওনা। দুই আয়াতে দুই পক্ষের জন্য শব্দ একটাই।"
          },
          {
            "en": "And who pays? The command fa-atu, then give, is plural and is spoken to the believers together. As-Sa'di draws the duty out: when a Muslim's wife has gone to the disbelievers and is lost to him, it falls on the Muslims to give him, out of the spoils, a replacement for what he spent. Here the husband is not told to pursue the money himself, and nothing is asked of the wife. A private loss, suffered under an arrangement the whole community had accepted, is carried by the whole community.",
            "bn": "আর দেবে কে? ফাআতূ, তাহলে দিয়ে দাও, এ আদেশ বহুবচনে, মুমিনদের সবাইকে একসঙ্গে বলা। দায়িত্বটা সা'দী স্পষ্ট করে দেন। কোনো মুসলিমের স্ত্রী কাফিরদের কাছে চলে গেলে আর স্বামী তাঁকে হারালে, তিনি যা খরচ করেছিলেন গনীমত থেকে তার বদলা দেওয়া মুসলিমদের উপর বর্তায়। এখানে টাকার পেছনে নিজে ছুটতে স্বামীকে বলা হয়নি, স্ত্রীর কাছেও কিছু চাওয়া হয়নি। যে ব্যবস্থা গোটা সমাজ মেনে নিয়েছিল, তার ভেতরে একজনের যে ব্যক্তিগত ক্ষতি হলো, তার ভারও নেয় গোটা সমাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Even Terms, and a Silence",
          "bn": "সমান শর্ত, আর একটি নীরবতা"
        },
        "p": [
          {
            "en": "What these terms protect is an even measure between two sides. As-Sa'di reasons from exactly that: if the disbelievers receive a replacement for wives of theirs who pass to the Muslims, then a Muslim whose wife passes to them must receive one too. Ma'arif al-Qur'an rests the same balance on the treaty, which bound the other side to repay dowers just as the Muslims repaid the dowers of wives who had come to them. When the other side did not, the verse's answer is still measured: the wronged husband receives just what he had spent, and on az-Zuhri's account whatever is left still goes to the side that refused.",
            "bn": "এ শর্তগুলো আসলে আগলে রাখে দুই পক্ষের মাঝে সমান মাপ। সা'দী ঠিক এ জায়গা থেকেই যুক্তি টানেন। কাফিরদের যে স্ত্রীরা মুসলিমদের কাছে চলে আসেন, তাঁদের বদলে কাফিররা যদি অর্থ পায়, তাহলে যে মুসলিমের স্ত্রী ওদের কাছে চলে গেছেন, তাঁকেও তা দিতে হবে। মাআরিফুল কুরআন একই ভারসাম্যকে দাঁড় করায় সন্ধির উপর। নিজেদের কাছে আসা স্ত্রীদের মোহর মুসলিমরা যেমন ফিরিয়ে দিয়েছিলেন, সন্ধির শর্তে ওপক্ষও তেমনি ফিরিয়ে দিতে বাধ্য ছিল। তারা তা করেনি। তবু আয়াতের জবাব মাপা। বঞ্চিত স্বামী পাবেন ততটুকুই, যতটুকু তিনি খরচ করেছিলেন। আর যুহরীর বিবরণে, এরপর যা বাঁচে তা সেই পক্ষকেই পাঠানো হবে, যারা দিতে অস্বীকার করেছিল।"
          },
          {
            "en": "About the wives themselves the verse says little. Al-Baghawi, as-Sa'di and al-Muyassar explain the going as leaving Islam. The verse's own verbs are quieter: fatakum, they passed from you, and dhahabat, they have gone. It gives no name, no story and, in its own words, no reason. Some commentators go on to say who they were. That is left out here, because the verse is settling a debt, and the only thing it asks the believers to look into is what a man had spent.",
            "bn": "স্ত্রীদের নিয়ে আয়াত নিজে খুব কম বলে। বাগাভী, সা'দী ও মুয়াসসার এ চলে যাওয়াকে ব্যাখ্যা করেন ইসলাম ছেড়ে যাওয়া বলে। আয়াতের নিজের ক্রিয়াগুলো এর চেয়ে শান্ত। ফাতাকুম, তোমাদের হাতছাড়া হলো। যাহাবাত, চলে গেল। আয়াত কোনো নাম দেয় না, কোনো গল্প বলে না, নিজের শব্দে কোনো কারণও জানায় না। কোনো কোনো তাফসীরকার তাঁদের পরিচয়ও দিয়েছেন। এখানে তা বাদ রাখা হলো, কারণ আয়াতটি একটা দেনা মেটাচ্ছে। মুমিনদের সে খোঁজ নিতে বলছে একটা জিনিসেরই, মানুষটি কত খরচ করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Did It Outlast the Truce?",
          "bn": "সন্ধির পরও কি বিধানটি রইল?"
        },
        "p": [
          {
            "en": "The early authorities differ on how long this lasted. In al-Qurtubi, Qatadah says it was abrogated in Surat at-Tawbah, az-Zuhri that it came to an end in the year of the Conquest, Sufyan ath-Thawri that it is not acted on today, and al-A'mash that it is abrogated; others, as al-Qushayri relays, held that it still stands. 'Ata' is reported on both sides: al-Qurtubi quotes him saying its ruling stands, while al-Baghawi, who asks whether money must still be returned when a treaty stipulates it, lists him with Mujahid and Qatadah for abrogation. The disagreement is reported here as theirs, and no ruling is drawn from it.",
            "bn": "বিধানটি কতদিন চলেছিল, তা নিয়ে আগের যুগের আলেমদের মধ্যে মতভেদ আছে। কুরতুবীর বর্ণনায় কাতাদা বলেন, সূরা তাওবায় এটি রহিত হয়েছে। যুহরী বলেন, মক্কা বিজয়ের বছর এর সমাপ্তি ঘটেছে। সুফিয়ান সাওরী বলেন, আজ এর উপর আমল করা হয় না। আ'মাশও একে রহিত বলেন। আবার কুশাইরীর বর্ণনায় অন্য একদলের মতে এটি এখনো বহাল। আতার নাম দুই দিকেই পাওয়া যায়। কুরতুবী তাঁর কথা আনেন যে এর বিধান বহাল আছে, আর বাগাভী তাঁকে মুজাহিদ ও কাতাদার সঙ্গে রহিত হওয়ার পক্ষে রাখেন। তবে বাগাভীর প্রশ্নটি হলো, চুক্তিতে শর্ত থাকলে এখনো অর্থ ফেরত দিতে হবে কি না। মতভেদটি তাঁদের নামেই তুলে ধরা হলো, এখান থেকে কোনো ফতোয়া টানা হয়নি।"
          },
          {
            "en": "What the verse describes should be kept to its own setting. It is a settlement of dowers between two communities, in the days of one truce. It licenses no claim on any woman and no pressure over her, it gives nobody leave to judge why a person left a home or a faith, and it is no warrant against any living person or community. Of the wives who went, the verse counts only the dowers once given for them; why they went, it does not say.",
            "bn": "আয়াতটি যা বলছে, তাকে তার নিজের প্রেক্ষাপটেই রাখা দরকার। এটি একটি সন্ধির দিনে দুই সমাজের মধ্যে মোহরের হিসাব মেটানো। এটি কোনো নারীর উপর কোনো দাবি বা চাপের অনুমতি দেয় না। কেউ কেন ঘর বা ধর্ম ছেড়ে গেলেন, তার বিচার করার অধিকারও কাউকে দেয় না। কোনো জীবিত মানুষ বা সমাজের বিরুদ্ধে এটি কোনো দলিল নয়। যে স্ত্রীরা চলে গেছেন, তাঁদের বেলায় আয়াত শুধু একদিন দেওয়া মোহরের হিসাবটুকু ধরে। কেন গেছেন, তা বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Account Ends in Taqwa",
          "bn": "হিসাব শেষ হয় তাকওয়ায়"
        },
        "p": [
          {
            "en": "Wa-ttaqu llaha lladhi antum bihi mu'minun: and fear Allah, in whom you are believers. At-Tabari explains: fear Allah, whom you affirm as true, by carrying out what He has made obligatory and keeping away from disobedience to Him. Al-Qurtubi ties it to the matter in hand: beware of going beyond what you have been commanded. As-Sa'di turns to the last word: your faith in Allah requires that you hold to taqwa always. The reflection on 5:88 looks at the one other verse that closes in these words.",
            "bn": "ওয়াত্তাকুল্লাহাল্লাযী আনতুম বিহী মু'মিনূন: আর আল্লাহকে ভয় করো, যাঁর উপর তোমরা ঈমান এনেছ। তাবারীর ব্যাখ্যা: যে আল্লাহকে তোমরা সত্য বলে মানো তাঁকে ভয় করো, তাঁর ফরয আদায় করে আর তাঁর নাফরমানি থেকে দূরে থেকে। কুরতুবী কথাটা জুড়ে দেন হাতের বিষয়টির সঙ্গে: যা আদেশ করা হয়েছে, তার সীমা পেরিয়ে যাওয়া থেকে সাবধান থাকো। সা'দীর নজর শেষ শব্দটির দিকে: আল্লাহর উপর তোমাদের ঈমান দাবি করে যে তোমরা সব সময় তাকওয়া আঁকড়ে থাকবে। আর অন্য যে একটি আয়াত ঠিক এ কথায় শেষ হয়, ৫:৮৮, তার আলোচনায় এ সমাপ্তির কথা বিস্তারিত আছে।"
          },
          {
            "en": "Read with al-Qurtubi's gloss, the ending guards a particular moment. The believers have gone unpaid, and money meant for the other side may be in their hands. It would be easy to keep it all and call that justice. The verse lets them make their own man whole and stops them at what he spent. What remains with the reader is a community that will not leave one of its people to absorb a loss alone, that counts a dower as a debt even across enemy lines, and that is told to close the account in the fear of Allah.",
            "bn": "কুরতুবীর ব্যাখ্যা মাথায় রেখে পড়লে বোঝা যায়, আয়াতের শেষটা একটা বিশেষ মুহূর্তকে পাহারা দিচ্ছে। মুমিনরা তাঁদের পাওনা পাননি, আর ওপক্ষকে দেওয়ার টাকা হয়তো তাঁদেরই হাতে। পুরোটা রেখে দিয়ে সেটাকে ইনসাফ বলা তখন খুব সহজ। আয়াত তাঁদের নিজেদের মানুষটির ক্ষতি পূরণ করতে দেয়, তারপর তাঁর খরচের সীমাতেই থামিয়ে দেয়। পাঠকের মনে থেকে যায় একটি সমাজের ছবি। তারা নিজেদের কাউকে একা ক্ষতি বইতে দেয় না। শত্রুপক্ষের সঙ্গেও মোহরকে দেনা বলেই গোনে। আর তাদের বলা হয়, এ হিসাব শেষ করো আল্লাহর ভয় নিয়ে।"
          }
        ]
      }
    ]
  },
  "60:12": {
    "sections": [
      {
        "h": {
          "en": "Pledges at Safa and Madinah",
          "bn": "সাফা ও মদীনার বাই'আত"
        },
        "p": [
          {
            "en": "Ya ayyuha n-nabiyyu: O Prophet. The verse turns from the believers addressed in 60:10 to the Prophet ﷺ himself: when believing women come pledging allegiance on six terms, each a refusal, accept their pledge and ask Allah's forgiveness for them. The commentators name several settings. Al-Qurtubi and al-Baghawi place it at the Conquest of Makkah, after the men had pledged; al-Baghawi has the Prophet ﷺ on as-Safa with 'Umar (RA) below him relaying the terms, and Ibn Kathir cites Muqatil ibn Hayyan that the verse came down that day.",
            "bn": "ইয়া আইয়ুহান নাবিয়্যু: হে নবী। ৬০:১০ আয়াতে কথা ছিল মুমিনদের উদ্দেশে, এখানে সরাসরি নবী ﷺ-কে বলা হচ্ছে: মুমিন নারীরা যখন ছয়টি শর্তে বাই'আত করতে আসে, যার প্রতিটিই একটা 'না', তখন তাদের বাই'আত গ্রহণ করুন আর তাদের জন্য আল্লাহর কাছে ক্ষমা চান। তাফসীরকারেরা একাধিক প্রেক্ষাপটের কথা বলেন। কুরতুবী ও বাগাভী একে রাখেন মক্কা বিজয়ের দিনে, পুরুষদের বাই'আত শেষ হওয়ার পর। বাগাভীর বর্ণনায় নবী ﷺ সাফার উপরে, উমর (রাঃ) তাঁর নিচে দাঁড়িয়ে শর্তগুলো নারীদের কাছে পৌঁছে দিচ্ছেন। ইবন কাসীর মুকাতিল ইবন হাইয়ানের কথা আনেন যে আয়াতটি সেদিনই নাযিল হয়।"
          },
          {
            "en": "At-Tabari, through his own chain, relays from Umm 'Atiyyah (RA) a pledge in Madinah soon after the Prophet's ﷺ arrival, with 'Umar at the door of a house where the Ansar women had gathered. The pledge was also renewed. Ibn Kathir and al-Qurtubi cite al-Bukhari's report from Ibn 'Abbas (RA), number 4895: after the Eid al-Fitr prayer the Prophet ﷺ reached the women with Bilal (RA), recited this verse to its end and asked whether they held to it. A single woman answered yes, and he called on them to give charity. The settings stand side by side.",
            "bn": "তাবারী নিজের সনদে উম্মু আতিয়্যা (রাঃ)-এর বর্ণনা আনেন, মদীনায় নবী ﷺ-এর আগমনের অল্প পরের এক বাই'আত নিয়ে। আনসারী নারীরা একটি ঘরে জড়ো হয়েছিলেন, আর উমর (রাঃ) দাঁড়িয়েছিলেন সেই ঘরের দরজায়। এ বাই'আত পরে নবায়নও হয়েছে। ইবন কাসীর ও কুরতুবী বুখারীর ৪৮৯৫ নম্বর বর্ণনাটি আনেন, ইবন আব্বাস (রাঃ) থেকে: ঈদুল ফিতরের সালাতের পর নবী ﷺ বিলাল (রাঃ)-কে নিয়ে নারীদের কাছে গেলেন, আয়াতটি শেষ পর্যন্ত পড়লেন, তারপর জানতে চাইলেন তারা এর উপর আছে কি না। কেবল একজন নারী বললেন, হ্যাঁ। এরপর তিনি তাদের সদকা করতে বললেন। প্রেক্ষাপটগুলো পাশাপাশিই থাকুক।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pledge Without a Handshake",
          "bn": "হাত না মিলিয়ে বাই'আত"
        },
        "p": [
          {
            "en": "How was the pledge given? 60:10 has already quoted 'A'ishah's (RA) report that it was by speech alone. A second witness is Umaymah bint Ruqayqah (RA). Ibn Majah records, number 2874: 'Muhammad bin Munkadir said that he heard Umaimah bint Ruqaiqah say: \"I came to the Prophet (ﷺ) with some other women, to offer our pledge to him. He said to us: ‘(I accept your pledge) with regard to what you are able to do. But I do not shake hands with women.’\"' Ibn Majah gives no grading; at-Tirmidhi records it, number 1597, and grades it hasan sahih.",
            "bn": "বাই'আত নেওয়া হতো কীভাবে? আয়েশা (রাঃ)-এর বর্ণনা, যে তা হতো শুধু মুখের কথায়, ৬০:১০-এর আলোচনায় আগেই এসেছে। আরেক সাক্ষী উমাইমা বিনতে রুকাইকা (রাঃ)। ইবনে মাজাহ ২৮৭৪ নম্বরে আনেন, মুহাম্মাদ ইবনুল মুনকাদির তাঁকে বলতে শুনেছেন: 'আমি আরও কয়েকজন নারীর সঙ্গে নবী ﷺ-এর কাছে বাই'আত দিতে এলাম। তিনি আমাদের বললেন: তোমরা যতটুকু পারো, (ততটুকুতে তোমাদের বাই'আত নিলাম)। তবে আমি নারীদের সঙ্গে হাত মেলাই না।' ইবনে মাজাহ এর কোনো মান বলেননি। তিরমিযী ১৫৯৭ নম্বরে এটি এনে একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Other reports differ. Ibn Kathir cites ash-Sha'bi, through Ibn Abi Hatim, that the Prophet ﷺ took the women's pledge with a cloth over his hand. Al-Qurtubi relays, as things merely narrated or said, a cloth between his hands and theirs, 'Umar (RA) shaking their hands at as-Safa, and a woman on as-Safa taking the pledge from the rest. He then quotes Ibn al-'Arabi on these: weak, and what should be relied on is what is in the Sahih. Al-Qurtubi also relays an ungraded report from 'Amr ibn Shu'ayb about a bowl of water.",
            "bn": "অন্য কিছু বর্ণনায় ছবিটা আলাদা। ইবন কাসীর ইবনে আবী হাতিমের সূত্রে শা'বীর কথা আনেন: নবী ﷺ হাতের উপর কাপড় রেখে নারীদের বাই'আত নিয়েছিলেন। কুরতুবী 'বর্ণিত আছে' বা 'বলা হয়' বলে আরও কয়েকটি কথা আনেন: তাঁর ও নারীদের হাতের মাঝে কাপড়, সাফায় উমর (রাঃ)-এর নারীদের সঙ্গে হাত মেলানো, আর সাফায় দাঁড়ানো এক নারীর মাধ্যমে বাকিদের বাই'আত। এরপর তিনি এগুলো নিয়ে ইবনুল আরাবীর রায় উদ্ধৃত করেন: দুর্বল, ভরসা করতে হবে সহীহতে যা আছে তার উপর। আমর ইবনে শুআইব থেকে পানির পেয়ালা নিয়ে মানহীন একটি বর্ণনাও কুরতুবী আনেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Prohibitions That Never Lapse",
          "bn": "যে নিষেধের মেয়াদ ফুরায় না"
        },
        "p": [
          {
            "en": "Why these six and not prayer or fasting? Al-Qurtubi observes that the pledge spells out the pillars of prohibition and leaves out the pillars of command, which he also counts as six: the testimony, prayer, zakah, fasting, Hajj and bathing after major impurity. His first reason is that prohibition holds at every time and in every state, so stressing what is permanent carries more weight. His second, introduced with 'it is said', is that many women of that time fell into these, and noble lineage did not hold them back.",
            "bn": "সালাত বা সিয়াম নয়, এই ছয়টিই কেন? কুরতুবী লক্ষ করেন, বাই'আতে দ্বীনের নিষেধের মূল স্তম্ভগুলো স্পষ্ট করে বলা হয়েছে, আদেশের স্তম্ভগুলো নয়। আদেশের স্তম্ভও তাঁর হিসাবে ছয়টি: শাহাদাত, সালাত, যাকাত, সিয়াম, হজ্জ আর জানাবাতের গোসল। তাঁর প্রথম কারণ, নিষেধ সব কালে, সব অবস্থায় বহাল থাকে। তাই যা স্থায়ী, তার উপর জোর দেওয়াই বেশি জরুরি। দ্বিতীয় কারণটি তিনি আনেন 'বলা হয়' দিয়ে: সে যুগে অনেক নারী এসবে জড়িয়ে পড়ত, বংশের মর্যাদাও তাদের আটকাত না।"
          },
          {
            "en": "As-Sa'di calls these terms duties shared by men and women at all times. The Sunnah shows the same. Al-Bukhari records from 'Ubadah ibn as-Samit (RA), number 4894, that the Prophet ﷺ asked those with him to pledge not to worship anything besides Allah, not to commit zina and not to steal, and recited the verse concerning the women. Whoever fulfils it has his reward from Allah; whoever commits any of these and is punished in this life, that is expiation; and whoever Allah screens, his matter is with Allah, to punish or forgive.",
            "bn": "সা'দীর ভাষায় এ শর্তগুলো নারী-পুরুষ সবার উপর সব সময়ের অভিন্ন দায়িত্ব। সুন্নাহও একই কথা বলে। বুখারী ৪৮৯৪ নম্বরে উবাদা ইবনুস সামিত (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ তাঁর সঙ্গে থাকা লোকদের কাছে বাই'আত চাইলেন যে তারা আল্লাহ ছাড়া আর কোনো কিছুর ইবাদত করবে না, যিনা করবে না, চুরি করবে না। তারপর নারীদের আয়াতটি পড়লেন। যে তা পূরণ করবে, তার প্রতিদান আল্লাহর কাছে। যে এর কোনোটিতে জড়িয়ে দুনিয়াতে শাস্তি পাবে, সেটা তার কাফফারা। আর আল্লাহ যার দোষ ঢেকে রাখবেন, তার বিষয় আল্লাহর হাতে, চাইলে শাস্তি দেবেন, চাইলে ক্ষমা করবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Upkeep, Need and a Lock",
          "bn": "খোরপোশ, প্রয়োজন ও তালা"
        },
        "p": [
          {
            "en": "Wa la yasriqna: nor will they steal. Ibn Kathir reads it as others' property, then marks an exception: a wife whose husband stints on her upkeep may take from his wealth, fairly and as is customary, even without his knowledge. Al-Bukhari records from 'A'ishah (RA), number 5364: 'Hind bint `Utba said, \"O Allah's Messenger (ﷺ)! Abu Sufyan is a miser and he does not give me what is sufficient for me and my children. Can I take of his property without his knowledge?\" The Prophet (ﷺ) said, \"Take what is sufficient for you and your children, and the amount should be just and reasonable.\"'",
            "bn": "ওয়া লা ইয়াসরিকনা: আর তারা চুরি করবে না। ইবন কাসীরের ব্যাখ্যায় এর মানে অন্যের সম্পদ। তারপর তিনি একটি ব্যতিক্রম দেখান: স্বামী যদি স্ত্রীর খরচ দিতে কার্পণ্য করে, স্ত্রী তার সম্পদ থেকে ন্যায্যভাবে, প্রচলিত পরিমাণে নিতে পারেন, স্বামীর অজান্তে হলেও। বুখারী ৫৩৬৪ নম্বরে আয়েশা (রাঃ) থেকে বর্ণনা করেন: হিন্দ বিনতে উতবা বললেন, 'হে আল্লাহর রাসূল ﷺ! আবু সুফিয়ান কৃপণ মানুষ। আমার আর আমার সন্তানদের জন্য যতটুকু যথেষ্ট, ততটুকু তিনি আমাকে দেন না। আমি কি তাঁর অজান্তে তাঁর সম্পদ থেকে নিতে পারি?' নবী ﷺ বললেন, 'তোমার ও তোমার সন্তানদের জন্য যা যথেষ্ট তা নাও, আর পরিমাণটা যেন ন্যায্য ও সংগত হয়।'"
          },
          {
            "en": "Al-Qurtubi places a version of this exchange at the pledge itself and explains Hind's worry: keeping only to what he gave might leave her in want, while taking more would make her a thief who had broken the pledge. He glosses the permission as taking fairly, without reaching beyond need, and quotes Ibn al-'Arabi's limit: it covers only what is not kept from her behind a screen or a lock; if she breaks into that, she is a thief. On zina, Ibn Kathir points to 17:32, which forbids even approaching it.",
            "bn": "কুরতুবী এই কথোপকথনের একটি রূপ বাই'আতের মজলিসেই রাখেন, আর হিন্দের দুশ্চিন্তাটা খুলে বলেন। স্বামী যা দেন শুধু তাতে সীমিত থাকলে অভাবে পড়বেন, আবার বেশি নিলে চোর হয়ে বাই'আত ভাঙবেন। কুরতুবীর ব্যাখ্যায় অনুমতিটা ন্যায্যভাবে নেওয়ার, প্রয়োজনের বাইরে হাত না বাড়িয়ে। তিনি ইবনুল আরাবীর বেঁধে দেওয়া সীমাও উদ্ধৃত করেন: এ অনুমতি কেবল সেই সম্পদে, যা আড়ালে বা তালা দিয়ে তার কাছ থেকে সরিয়ে রাখা হয়নি। সে আড়াল ভেঙে নিলে স্ত্রী চোর বলেই গণ্য। আর যিনার প্রসঙ্গে ইবন কাসীর ১৭:৩২ আয়াতের দিকে ইঙ্গিত করেন, যা এর কাছে যেতেও নিষেধ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Children, and Hind's Replies",
          "bn": "সন্তান, আর হিন্দের জবাব"
        },
        "p": [
          {
            "en": "Wa la yaqtulna awladahunna: nor will they kill their children. Al-Baghawi takes it as the burying alive of daughters practised in the Jahiliyyah, and as-Sa'di as what the women of that age of ignorance did. Ibn Kathir widens it: it covers killing a child after it exists, as people did fearing poverty, and killing it as a fetus, as some ignorant women do for a corrupt aim. Al-Qurtubi glosses it as neither burying girls alive nor aborting, and al-Muyassar says it plainly: after birth or before it.",
            "bn": "ওয়া লা ইয়াকতুলনা আওলাদাহুন্না: আর তারা নিজেদের সন্তান হত্যা করবে না। বাগাভীর মতে এর উদ্দেশ্য জাহিলী যুগে কন্যাশিশুকে জীবন্ত কবর দেওয়ার প্রথা। সা'দীও একে সেই অজ্ঞতার যুগের নারীদের আচরণ বলেন। ইবন কাসীর পরিধিটা বাড়ান: জন্মের পর হত্যা, যেমন দারিদ্র্যের ভয়ে লোকে করত, আর গর্ভে থাকা অবস্থায় হত্যা, যেমন কিছু অজ্ঞ নারী কোনো অসৎ উদ্দেশ্যে করে থাকে, দুটোই এর আওতায়। কুরতুবীর ব্যাখ্যা: কন্যাকে জীবন্ত কবর দেবে না, গর্ভও নষ্ট করবে না। আর মুয়াসসার সোজা কথায় বলে: জন্মের পরে হোক বা আগে।"
          },
          {
            "en": "Several commentators set Hind (RA) at this pledge, answering clause by clause. At-Tabari relays it from Ibn 'Abbas through al-'Awfi: she came disguised among the women, asked whether a free woman commits zina, and at the clause on children said that he had killed them at Badr. Muqatil, cited by Ibn Kathir and al-Qurtubi, adds that 'Umar (RA) laughed until he fell back. Ibn Kathir judges the report gharib, with something objectionable in parts, since once Abu Sufyan and his wife had accepted Islam the Prophet ﷺ did not frighten them but showed them warmth.",
            "bn": "কয়েকজন তাফসীরকার হিন্দ (রাঃ)-কে এই বাই'আতেই দেখান, প্রতিটি শর্তে জবাব দিতে দিতে। তাবারী আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে তা আনেন: তিনি নারীদের মধ্যে পরিচয় লুকিয়ে এসেছিলেন, জিজ্ঞেস করেছিলেন স্বাধীন নারী কি যিনা করে, আর সন্তানের শর্তে বলেছিলেন, বদরে তো আপনিই তাদের হত্যা করেছেন। ইবন কাসীর ও কুরতুবী মুকাতিলের বর্ণনা আনেন, তাতে আছে উমর (রাঃ) হাসতে হাসতে চিত হয়ে পড়েছিলেন। ইবন কাসীর বর্ণনাটিকে গরীব বলেন, আর এর কিছু অংশকে আপত্তিকর। কারণ আবু সুফিয়ান ও তাঁর স্ত্রী ইসলাম গ্রহণের পর নবী ﷺ তাঁদের ভয় দেখাননি, বরং আন্তরিকতা দেখিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Child Passed Off",
          "bn": "অন্যের সন্তান স্বামীর নামে"
        },
        "p": [
          {
            "en": "Wa la ya'tina bi-buhtanin yaftarinahu bayna aydihinna wa-arjulihinna: nor will they bring a slander they invent between their hands and feet. Most commentators read it as a woman attaching to her husband a child who is not his. At-Tabari gives this meaning and cites Ibn 'Abbas for it; Ibn Kathir adds Muqatil, and al-Muyassar says the same. Al-Baghawi argues it cannot mean zina, already forbidden, and describes a woman who takes in a foundling and tells her husband it is his; the image fits because a newborn falls between its mother's hands and feet.",
            "bn": "ওয়া লা ইয়া'তীনা বিবুহতানিন ইয়াফতারীনাহু বাইনা আইদীহিন্না ওয়া আরজুলিহিন্না: আর তারা হাত ও পায়ের মাঝে বানানো কোনো অপবাদ নিয়ে আসবে না। অধিকাংশ তাফসীরকারের মতে এর মানে, স্বামীর নয় এমন সন্তানকে স্বামীর বলে চালিয়ে দেওয়া। তাবারী এ অর্থই নেন, আর ইবন আব্বাস (রাঃ)-এর একই কথা আনেন। ইবন কাসীর মুকাতিলের নাম যোগ করেন, মুয়াসসারও তা-ই বলে। বাগাভীর যুক্তি, এর মানে যিনা হতে পারে না, কারণ যিনার নিষেধ আগেই এসেছে। তিনি বলেন, কোনো নারী কুড়িয়ে পাওয়া শিশু এনে স্বামীকে বলে, এটা তোমার সন্তান। ছবিটা এমন, কারণ প্রসবের সময় শিশু মায়ের হাত ও পায়ের মাঝেই পড়ে।"
          },
          {
            "en": "Al-Qurtubi lists the other readings. The majority view, as he states it, splits the phrase: between their hands is a foundling taken in, between their feet a child of zina, each passed off as the husband's. Others, introduced with 'it is said', make the hands the tongue in tale-bearing and the feet the private parts, or a kiss or touch against intercourse. Ibn Bahr and ad-Dahhak take buhtan as sorcery. As-Sa'di reads it most broadly: fabrication against another in any situation, whether it concerns the women and their husbands or anyone else.",
            "bn": "কুরতুবী বাকি মতগুলোও সাজিয়ে দেন। তাঁর ভাষায় জমহুরের মতে বাক্যাংশটি দুই ভাগ: 'হাতের মাঝে' মানে কুড়িয়ে আনা শিশু, 'পায়ের মাঝে' মানে যিনায় জন্মানো শিশু, আর দুটিকেই স্বামীর বলে চালানো হয়। 'বলা হয়' দিয়ে আনা অন্য মতে হাত মানে চোগলখুরিতে জিহ্বা, পা মানে লজ্জাস্থান। কিংবা হাত মানে চুম্বন বা স্পর্শ, পা মানে সহবাস। ইবনে বাহর ও দাহহাকের মতে বুহতান এখানে জাদু। সা'দীর পাঠ সবচেয়ে বিস্তৃত: যেকোনো অবস্থায় অন্যের নামে মিথ্যা রটানো, তা নারীদের ও তাদের স্বামীদের নিয়ে হোক বা অন্য কাউকে নিয়ে।"
          },
          {
            "en": "Ibn Kathir supports the majority reading with a report in Abu Dawud from Abu Hurayrah (RA), number 2263, spoken when the verse of mutual cursing came down: 'Any woman who brings to her family one who does not belong to it has nothing to do with Allah (i.e. expects no mercy from Allah), and Allah will not bring her into His Paradise. Allah, the Exalted, will veil Himself from any man who disowns his child when he looks at him, and disgrace him in the presence of all creatures, first and last.' Abu Dawud gives it no grading. Its second half warns the man.",
            "bn": "জমহুরের মতের পক্ষে ইবন কাসীর আবু দাউদের একটি বর্ণনা আনেন, আবু হুরাইরা (রাঃ) থেকে, ২২৬৩ নম্বরে। লি'আনের আয়াত নাযিল হলে নবী ﷺ বলেন: 'যে নারী তার পরিবারে এমন একজনকে ঢোকায়, যে তাদের কেউ নয়, আল্লাহর সঙ্গে তার কোনো সম্পর্ক নেই (অর্থাৎ সে আল্লাহর রহমতের আশা রাখতে পারে না), আর আল্লাহ তাকে তাঁর জান্নাতে প্রবেশ করাবেন না। আর যে পুরুষ নিজের সন্তানের দিকে তাকিয়েও তাকে অস্বীকার করে, মহান আল্লাহ তার থেকে নিজেকে আড়াল করবেন এবং আগের ও পরের সব সৃষ্টির সামনে তাকে লাঞ্ছিত করবেন।' আবু দাউদ এর কোনো মান বলেননি। এর দ্বিতীয় অংশ সতর্ক করে পুরুষকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Wailing That Was Forbidden",
          "bn": "যে বিলাপ নিষিদ্ধ হলো"
        },
        "p": [
          {
            "en": "Wa la ya'sinaka fi ma'rufin: nor will they disobey you in what is right. At-Tabari relays from Ibn 'Abbas that they would not wail over the dead, and the same from Salim ibn Abi al-Ja'd and Abu Salih; Umm 'Atiyyah, asked by her grandson, answered: wailing. Al-Qurtubi gives the fuller list from Sa'id ibn al-Musayyab and others: no scratching faces, tearing collars, crying out woe, loosening hair, or talking with men who are not mahram. A report from Umm Salamah, which at-Tirmidhi grades hasan gharib, is only mentioned here.",
            "bn": "ওয়া লা ইয়া'সীনাকা ফী মা'রূফ: আর ভালো কাজে তারা আপনার নাফরমানি করবে না। তাবারী ইবন আব্বাস (রাঃ) থেকে আনেন: তারা মৃতের জন্য বিলাপ করবে না। সালিম ইবন আবিল জা'দ ও আবু সালিহ থেকেও একই কথা আনেন। উম্মু আতিয়্যা (রাঃ)-কে তাঁর নাতি জিজ্ঞেস করলে তিনি বলেন, বিলাপ। কুরতুবী সাঈদ ইবনুল মুসাইয়িব প্রমুখের কাছ থেকে তালিকাটা আরও খুলে দেন: মুখ আঁচড়াবে না, জামার গলা ছিঁড়বে না, হায় হায় করে চিৎকার করবে না, চুল এলোমেলো করবে না, মাহরাম নয় এমন পুরুষের সঙ্গে কথা বলবে না। উম্মু সালামা (রাঃ)-এর একটি বর্ণনাকে তিরমিযী হাসান গরীব বলেছেন, তাই এখানে কেবল তার উল্লেখ।"
          },
          {
            "en": "Umm 'Atiyyah's own account shows what the condition cost. Al-Bukhari records, number 4892, that when the Prophet ﷺ forbade wailing, a woman withdrew her hand, saying another woman had lamented with her over a relative and she must repay it; he did not object, and she went and came back, and he accepted her pledge. In al-Bukhari 1306 she adds that only five women kept the condition. Ibn Kathir sets beside it Muslim's report from Abu Malik al-Ash'ari counting wailing among four customs of the Jahiliyyah the community would not leave.",
            "bn": "শর্তটা কতটা কঠিন ছিল, তা উম্মু আতিয়্যা (রাঃ)-এর নিজের বর্ণনায় বোঝা যায়। বুখারী ৪৮৯২ নম্বরে আনেন: নবী ﷺ বিলাপ নিষেধ করলে এক নারী হাত গুটিয়ে নিলেন। বললেন, অমুক নারী আমার এক আত্মীয়ের জন্য আমার সঙ্গে বিলাপ করেছিল, তার প্রতিদান আমাকে দিতেই হবে। নবী ﷺ আপত্তি করলেন না। তিনি গেলেন, ফিরে এলেন, আর নবী ﷺ তাঁর বাই'আত কবুল করলেন। বুখারীর ১৩০৬ নম্বরে উম্মু আতিয়্যা যোগ করেন, মাত্র পাঁচজন নারী শর্তটি রক্ষা করতে পেরেছিলেন। ইবন কাসীর এর পাশে রাখেন মুসলিমের বর্ণনা, আবু মালিক আশআরী (রাঃ) থেকে: জাহিলিয়াতের চারটি রীতি উম্মত ছাড়বে না, বিলাপ তার একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Obedience Only in the Right",
          "bn": "আনুগত্য শুধু ভালো কাজে"
        },
        "p": [
          {
            "en": "Others read ma'ruf more widely. Al-Bukhari records Ibn 'Abbas saying it was a condition Allah set for the women. Maymun ibn Mihran said Allah gave His Prophet ﷺ obedience only in what is right; Bakr ibn 'Abdullah al-Muzani said every matter that holds their good; al-Kalbi said every right thing Allah and His Messenger command. Al-Qurtubi calls this the sound view: the phrase is general in all that the Prophet ﷺ commands and forbids, so wailing, tearing clothes, cutting hair and being alone with a non-mahram all fall within it.",
            "bn": "অন্যরা মা'রূফকে আরও বিস্তৃত অর্থে নেন। বুখারী ইবন আব্বাস (রাঃ)-এর কথা আনেন: এটি নারীদের জন্য আল্লাহর বেঁধে দেওয়া একটি শর্ত। মাইমূন ইবন মিহরান বলেন, আল্লাহ তাঁর নবী ﷺ-এর আনুগত্যও রেখেছেন শুধু ভালো কাজে। বকর ইবন আবদুল্লাহ মুযানী বলেন, যেসব বিষয়ে তাদের কল্যাণ। কালবী বলেন, আল্লাহ ও তাঁর রাসূলের দেওয়া প্রতিটি ভালো নির্দেশ। কুরতুবী একেই সঠিক মত বলেন: শব্দটি নবী ﷺ-এর সব আদেশ-নিষেধকে শামিল করে। ফলে বিলাপ, জামা ছেঁড়া, চুল কাটা, মাহরাম ছাড়া নির্জনে থাকা, সবই এর ভেতরে পড়ে।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari, draws the lesson. The Prophet ﷺ was Allah's chosen among His creation, yet Allah did not say nor disobey you and stop; He added in what is right. How then should anyone be obeyed in what is not right, when Allah set this condition even for His Prophet? Al-Qurtubi gives two reasons for the qualifier: it states the meaning for emphasis, as in My Lord, judge in truth at 21:112; or it signals that anyone else is all the more bound by it.",
            "bn": "তাবারীতে ইবন যায়দ এখান থেকে শিক্ষাটা বের করেন। নবী ﷺ ছিলেন সৃষ্টির মধ্যে আল্লাহর বাছাই করা মানুষ। তবু আল্লাহ শুধু 'তোমার নাফরমানি করবে না' বলে থামেননি, জুড়ে দিয়েছেন 'ভালো কাজে'। তাহলে অন্যায় কাজে আর কারও আনুগত্য হয় কী করে, যখন আল্লাহ এ শর্ত তাঁর নবীর বেলাতেও রেখেছেন? কুরতুবী শর্তটির দুটি কারণ বলেন। হয় এটা জোর দেওয়ার জন্য অর্থটা স্পষ্ট করা, যেমন ২১:১১২ আয়াতে 'হে আমার রব, সত্য দিয়ে ফয়সালা করুন'। নয়তো এ ইঙ্গিত যে অন্য যে কেউ এ শর্তে আরও বেশি বাঁধা।"
          }
        ]
      },
      {
        "h": {
          "en": "Accept Them, Then Seek Forgiveness",
          "bn": "বাই'আত নিন, ক্ষমা চান"
        },
        "p": [
          {
            "en": "Fa-bayi'hunna wa-staghfir lahunna Allah: then accept their pledge and ask Allah's forgiveness for them. At-Tabari explains the request: ask Allah to pardon their sins and cover them with His forgiveness, for He covers the sins of whoever turns to Him in repentance. As-Sa'di says the Prophet ﷺ would accept their pledge, comfort their hearts and seek forgiveness for whatever shortfall came from them. Al-Qurtubi adds al-Mahdawi's report of consensus that the ruler is not bound to require this pledge; it is recommended, not obligatory.",
            "bn": "ফাবায়ি'হুন্না ওয়াসতাগফির লাহুন্নাল্লাহ: তাহলে তাদের বাই'আত গ্রহণ করুন, আর তাদের জন্য আল্লাহর কাছে ক্ষমা চান। তাবারীর ব্যাখ্যায় এ প্রার্থনার মানে: আল্লাহর কাছে চাওয়া, তিনি যেন তাদের গুনাহ মাফ করেন আর নিজের ক্ষমা দিয়ে তা ঢেকে দেন। কারণ যে তাঁর দিকে তওবা করে ফেরে, তার গুনাহ তিনি ঢেকে রাখেন। সা'দী বলেন, নবী ﷺ তাদের বাই'আত নিতেন, তাদের মনে সান্ত্বনা দিতেন, আর তাদের যেকোনো ত্রুটির জন্য ইস্তিগফার করতেন। কুরতুবী মাহদাবীর সূত্রে ঐকমত্যের কথাও আনেন: শাসকের জন্য এ বাই'আত নেওয়া বাধ্যতামূলক নয়, মুস্তাহাব।"
          },
          {
            "en": "The verse records what believing women pledged, the same terms men pledged, and it should be read with that dignity. It singles out no one, gives no licence to suspect women or to dwell on their bodies, and carries no warrant for any present-day political use. Hind (RA), whatever her past, came as a believer, and the verse counts her among the believing women it names. It ends on Allah as Forgiving and Merciful, and that is where it leaves everyone who keeps returning.",
            "bn": "আয়াতটি মুমিন নারীদের অঙ্গীকারের বিবরণ দেয়, যে অঙ্গীকার পুরুষেরাও করেছিলেন। একে সেই মর্যাদা নিয়েই পড়া উচিত। এ আয়াত কাউকে আলাদা করে দোষী বানায় না। নারীদের সন্দেহ করার, তাদের শরীর নিয়ে কথা বাড়ানোর কোনো অনুমতি এতে নেই, আর আজকের কোনো রাজনৈতিক ব্যবহারের ভিত্তিও এটি নয়। হিন্দ (রাঃ)-এর অতীত যা-ই হোক, তিনি এসেছিলেন মুমিন হয়ে, আর আয়াত তাঁকে সেই মুমিন নারীদের মধ্যেই গণ্য করে। আয়াতের শেষ কথা, আল্লাহ ক্ষমাশীল, দয়ালু। বারবার ফিরে আসা প্রতিটি মানুষকে আয়াত সেখানেই রেখে যায়।"
          }
        ]
      }
    ]
  },
  "60:13": {
    "sections": [
      {
        "h": {
          "en": "Closing Where It Opened",
          "bn": "যেখানে শুরু, সেখানেই শেষ"
        },
        "p": [
          {
            "en": "Ya ayyuha alladhina amanu la tatawallaw qawman ghadiba Allahu 'alayhim: O you who have believed, do not take as allies a people with whom Allah is angry. This is the last verse of al-Mumtahanah, and Ibn Kathir hears the first verse in it. Allah forbids alliance with the disbelievers at the end of this surah, he says, just as He forbade it at the beginning. Al-Qurtubi passes on the same remark under 'it is said': Allah sealed the surah with what He opened it with.",
            "bn": "ইয়া আইয়ুহাল্লাযীনা আমানূ লা তাতাওয়াল্লাও কাওমান গাদিবাল্লাহু আলাইহিম: হে মুমিনগণ, এমন সম্প্রদায়কে মিত্র বানিয়ো না, যাদের উপর আল্লাহর গজব পড়েছে। সূরা মুমতাহিনার এটিই শেষ আয়াত, আর ইবন কাসীর এর ভেতরে প্রথম আয়াতের সুর শোনেন। তিনি বলেন, কাফিরদের সঙ্গে মৈত্রী আল্লাহ সূরার শুরুতে যেমন নিষেধ করেছেন, শেষেও তেমনি করলেন। কুরতুবী 'বলা হয়েছে' বলে একই কথা আনেন: আল্লাহ যা দিয়ে সূরা শুরু করেছিলেন, তা দিয়েই শেষ করেছেন।"
          },
          {
            "en": "On that account the closing words still look towards Hatib ibn Abi Balta'ah (RA), whose letter is told in the reflection on 60:1. Al-Qurtubi calls the verse an address to him and to others, and quotes Ibn 'Abbas (RA), without a chain: do not ally yourselves with them and do not give them your counsel. Between the two prohibitions the surah has placed the example of Ibrahim (AS), a hope of affection, a rule for emigrant women and a pledge.",
            "bn": "এ কথা ধরলে শেষ বাক্যটিরও চোখ হাতিব ইবন আবি বালতাআ (রাঃ)-এর দিকে, যাঁর চিঠির ঘটনা ৬০:১ আয়াতের ভাবনায় বলা আছে। কুরতুবী বলেন, সম্বোধনটি তাঁকে এবং অন্যদেরও। সনদ ছাড়াই তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তাদের সঙ্গে মৈত্রী করো না, তাদের হিতাকাঙ্ক্ষী পরামর্শদাতাও হয়ো না। দুই নিষেধের মাঝখানে সূরায় এসেছে ইবরাহীম (আঃ)-এর আদর্শ, ভালোবাসা ফিরে আসার আশা, হিজরত করে আসা নারীদের বিধান আর এক বাই'আত।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Left Unnamed",
          "bn": "যে সম্প্রদায়ের নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "The verse says qawman, a people, and gives no name. The commentators supply several. At-Tabari says they were from among the Jews, and al-Baghawi also takes them to be the Jews; al-Qurtubi gives that first and traces it to Ibn Zayd. He then adds 'it is said' that they are the hypocrites, and from al-Hasan that they are the Jews and the Christians. In the words he quotes from Ibn 'Abbas (RA), the ones who despaired are the disbelievers of Quraysh.",
            "bn": "আয়াতে আছে কাওমান, এক সম্প্রদায়। নাম বলা নেই। তাফসীরকারেরা কয়েকটি নাম দেন। তাবারী বলেন, তারা ইহুদিদের মধ্য থেকে। বাগাভীও ইহুদিদের কথাই বলেন। কুরতুবী এ মতটি আগে আনেন, আর তা ইবন যায়দের বলে জানান। তারপর 'বলা হয়েছে' বলে আনেন যে এরা মুনাফিক, আর হাসান থেকে আনেন যে এরা ইহুদি ও খ্রিস্টান। ইবন আব্বাস (রাঃ)-এর যে কথা তিনি উদ্ধৃত করেন, তাতে নিরাশ লোকগুলো কুরাইশের কাফির।"
          },
          {
            "en": "Others widen it. Ibn Kathir reads the Jews, the Christians and the rest of the disbelievers with whom Allah is angry, and as-Sa'di says the phrase takes in every kind of disbeliever. The Muyassar names no community at all. Where a reason is given, it is what they did. Allah was angry with them only because of their disbelief, as-Sa'di writes, and the Muyassar says the same in a single word. At-Tabari speaks of people who rejected the Messenger ﷺ while knowing that he was a prophet. None of them makes a birth or a bloodline the cause.",
            "bn": "অন্যরা পরিধি বাড়ান। ইবন কাসীরের পাঠে এরা ইহুদি, খ্রিস্টান এবং বাকি সব কাফির, যাদের উপর আল্লাহর গজব। সা'দী বলেন, কথাটা সব ধরনের কাফিরকে ধরে। মুয়াসসার কোনো সম্প্রদায়ের নামই নেয় না। যেখানে কারণ বলা আছে, সেখানে কারণ তাদের কাজ। সা'দী লেখেন, আল্লাহর গজব কেবল তাদের কুফরের কারণে। মুয়াসসারও এক শব্দে তা-ই বলে। তাবারী এমন লোকদের কথা বলেন, যারা রাসূল ﷺ-কে নবী জেনেও অস্বীকার করেছিল। জন্ম বা বংশকে কারণ বলেননি তাঁদের কেউই।"
          },
          {
            "en": "Al-Baghawi and al-Qurtubi also give a setting: some poor Muslims used to carry news of the believers to the Jews, keeping up ties with them and getting some of their fruit in return, and they were forbidden. Neither gives a chain or a source for it, so it is reported here as their explanation and not as an established occasion. The fault they describe is not friendliness. It is passing on a community's affairs for a small gain, as need can tempt anyone to do.",
            "bn": "বাগাভী ও কুরতুবী একটা প্রেক্ষাপটও দেন। কিছু গরিব মুসলিম মুমিনদের খবর ইহুদিদের কাছে পৌঁছে দিতেন, তাদের সঙ্গে যোগাযোগ রাখতেন, বদলে তাদের কিছু ফলমূল পেতেন। তাই তাঁদের নিষেধ করা হয়। দুজনের কেউই এর সনদ বা উৎস দেননি। কথাটা তাই এখানে তাঁদের ব্যাখ্যা হিসেবে বলা হলো, প্রমাণিত শানে নুযূল হিসেবে নয়। যে দোষের কথা তাঁরা বলেন, তা মেলামেশা নয়। তা হলো সামান্য লাভের জন্য নিজেদের ভেতরের খবর পাচার করা, অভাবে পড়লে যে লোভ যে কারও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Alliance, Not Ordinary Kindness",
          "bn": "মৈত্রী মানা, সদাচার নয়"
        },
        "p": [
          {
            "en": "La tatawallaw is a prohibition of alliance, and the commentators gloss it by closeness of a particular kind. The Muyassar says: do not take them as friends and intimates, and Ibn Kathir asks how you could make them allies, friends and close companions when this is their state. As-Sa'di explains the danger: be wary of allying with them, for you would then go along with them in their wrong and their disbelief, and be deprived of the good of the Hereafter as they were.",
            "bn": "লা তাতাওয়াল্লাও মানে মৈত্রী গড়ো না। তাফসীরকারেরা এর ব্যাখ্যা করেন বিশেষ এক ধরনের ঘনিষ্ঠতা দিয়ে। মুয়াসসার বলে, তাদের বন্ধু ও অন্তরঙ্গ সঙ্গী বানিয়ো না। ইবন কাসীর প্রশ্ন করেন, যাদের এই অবস্থা, তাদের তোমরা মিত্র, বন্ধু আর অন্তরঙ্গ বানাও কীভাবে? বিপদটা কোথায়, সা'দী তা খুলে বলেন। তাদের সঙ্গে মৈত্রী থেকে সাবধান থাকো, নইলে তাদের মন্দ কাজ ও কুফরে তোমরাও সায় দিয়ে বসবে, আর তাদের মতোই আখিরাতের কল্যাণ থেকে বঞ্চিত হবে।"
          },
          {
            "en": "The same words occur in 58:14, which speaks of those who took as allies a people with whom Allah is angry, belonging neither to the one side nor to the other. There it is a portrait; here it is a command to believers not to become that portrait. The limit has already been drawn inside this surah. 60:8 says Allah does not forbid kindness and justice towards those who did not fight you over religion or drive you from your homes, and 60:9 ties the ban on alliance to those who did. The reflection on 60:8 sets out both.",
            "bn": "একই কথা আছে ৫৮:১৪ আয়াতে। সেখানে এমন লোকদের কথা, যারা আল্লাহর গজবে পড়া এক সম্প্রদায়কে মিত্র বানিয়েছিল, অথচ তারা না ছিল এ দলের, না ও দলের। সেখানে তা একটা ছবি, এখানে মুমিনদের প্রতি আদেশ: তোমরা ওই ছবির মানুষ হয়ো না। সীমাটা এ সূরার ভেতরেই আগে টানা হয়ে গেছে। ৬০:৮ বলে, যারা দ্বীন নিয়ে তোমাদের সঙ্গে লড়েনি, ঘর থেকেও বের করেনি, তাদের প্রতি সদাচার ও ইনসাফ আল্লাহ নিষেধ করেন না। আর ৬০:৯ মৈত্রীর নিষেধকে বাঁধে তাদের সঙ্গে, যারা তা করেছিল। ৬০:৮ আয়াতের ভাবনায় দুটোই আলোচনা করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Giving Up Looked Like",
          "bn": "আশা ছাড়ার চেহারা কেমন"
        },
        "p": [
          {
            "en": "Qad ya'isu mina l-akhirah: they have despaired of the Hereafter. Despaired of what in it? At-Tabari's own wording is the reward and honour Allah gives there, and Ibn Kathir says its reward and its bliss, in Allah's judgement. Qatadah, in at-Tabari, says something starker: they despaired of being raised at all. As-Sa'di keeps both. They have been deprived of its good and have no share in it; or the sense may be that they denied it, and then it is no surprise that they go boldly into what angers Allah.",
            "bn": "কাদ ইয়াইসূ মিনাল আখিরাহ: আখিরাত থেকে তারা নিরাশ হয়ে গেছে। আখিরাতের কোন জিনিস থেকে? তাবারীর নিজের কথায়, সেখানে আল্লাহ যে সওয়াব ও সম্মান দেন, তা থেকে। ইবন কাসীর বলেন, আল্লাহর ফয়সালায় তারা এর সওয়াব ও নিয়ামত থেকে নিরাশ। তাবারীর বর্ণনায় কাতাদার কথা আরও কঠিন: আবার জীবিত হওয়ার আশাই তারা ছেড়ে দিয়েছে। সা'দী দুটো অর্থই রাখেন। এক, আখিরাতের কল্যাণ থেকে তারা বঞ্চিত, সেখানে তাদের কোনো অংশ নেই। দুই, তারা আখিরাতকেই অস্বীকার করেছে। আর তা করলে আল্লাহকে অসন্তুষ্ট করার কাজে তাদের দুঃসাহস দেখে অবাক হওয়ার কিছু থাকে না।"
          },
          {
            "en": "Al-Qurtubi preserves, from Ibn Mas'ud (RA) and again without a chain, a reading that turns despair into a habit: they gave up working for the Hereafter and preferred this world. Nothing has to be said aloud for that to be true. A person can affirm the next life in words and plan every day as though it were not coming. The verse is describing disbelievers, and that line should not be blurred. Yet as-Sa'di draws his warning for the believers who are being addressed: ally yourselves with people who lack that hope, and their loss may become yours.",
            "bn": "কুরতুবী ইবন মাসউদ (রাঃ) থেকে একটা ব্যাখ্যা ধরে রেখেছেন, এটিও সনদ ছাড়া। তাতে নিরাশা একটা অভ্যাসের চেহারা পায়: তারা আখিরাতের জন্য আমল ছেড়ে দিয়েছে, দুনিয়াকেই বেছে নিয়েছে। এটা সত্য হতে মুখে কিছু বলা লাগে না। মানুষ মুখে পরকাল মানতে পারে, অথচ প্রতিটা দিন এমনভাবে সাজাতে পারে যেন তা আসবেই না। আয়াত কাফিরদের কথাই বলছে, সেই সীমারেখা মুছে ফেলা ঠিক নয়। তবু সা'দী সতর্কবাণীটা টানেন সম্বোধিত মুমিনদের জন্যই: যাদের এ আশা নেই তাদের সঙ্গে মৈত্রী গড়লে তাদের ক্ষতি তোমাদেরও হতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Living Beside the Grave",
          "bn": "কবরের পাশে জীবিত মানুষ"
        },
        "p": [
          {
            "en": "Then the comparison: kama ya'isa l-kuffaru min ashabi l-qubur, as the disbelievers have despaired of the people of the graves. Ibn Kathir says there are two views. In the first, the disbelievers are alive and the graves hold their relatives. They have lost hope of ever being together with them again, because they believe in no raising. At-Tabari relays this direction from Ibn 'Abbas (RA), Qatadah and ad-Dahhak: the living have despaired that the dead will return to them. Ibn 'Abbas and ad-Dahhak add: or that Allah will raise them. Al-Hasan puts it briefly: the living disbelievers have despaired of the dead.",
            "bn": "এরপর উপমা: কামা ইয়াইসাল কুফফারু মিন আসহাবিল কুবূর, যেমন কাফিররা কবরবাসীদের ব্যাপারে নিরাশ হয়েছে। ইবন কাসীর বলেন, এতে দুটি মত। প্রথম মতে কাফিররা জীবিত, আর কবরে শুয়ে আছে তাদের আত্মীয়রা। তাদের সঙ্গে আবার কখনো একত্র হওয়ার আশা এরা হারিয়েছে, কারণ পুনরুত্থানে এদের বিশ্বাস নেই। তাবারী এ দিকের ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ), কাতাদা ও দাহহাক থেকে: মৃতরা তাদের কাছে ফিরে আসবে, জীবিতরা সে আশা ছেড়ে দিয়েছে। ইবন আব্বাস (রাঃ) ও দাহহাকের কথায় আরও আছে: আল্লাহ তাদের আবার জীবিত করবেন, সে আশাও নেই। হাসান বলেন সংক্ষেপে: জীবিত কাফিররা মৃতদের ব্যাপারে নিরাশ।"
          },
          {
            "en": "A second report from Qatadah in at-Tabari adds a detail: the disbeliever hopes neither to meet his dead nor for any reward in losing him. Al-Qurtubi, still on this reading, cites Ibn 'Arafah, who identifies these as the people who said that nothing destroys us but time, the saying discussed in the reflection on 45:24. So the grave here is a closed door. The verse says that those it describes look at the whole Hereafter in the way a mourner without hope looks at the ground.",
            "bn": "তাবারীতে কাতাদার আরেকটি বর্ণনা একটু বাড়তি কথা জোড়ে: কাফির তার মৃতের সঙ্গে দেখা হওয়ার আশা করে না, তাকে হারানোর জন্য কোনো সওয়াবের আশাও করে না। এ পাঠেই কুরতুবী ইবন আরাফার কথা আনেন। তাঁর মতে এরা সেই লোক, যারা বলেছিল, সময় ছাড়া আর কিছুই আমাদের ধ্বংস করে না। ৪৫:২৪ আয়াতের ভাবনায় কথাটির আলোচনা আছে। কবর তাই এখানে বন্ধ দরজা। এমন আশাহীন শোকার্ত মানুষ মাটির দিকে যেভাবে তাকায়, আয়াতে বর্ণিত লোকেরা গোটা আখিরাতের দিকে সেভাবেই তাকায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Buried Who Now Know",
          "bn": "কবরে গিয়ে যারা জেনেছে"
        },
        "p": [
          {
            "en": "In the second view nobody is standing outside. The disbelievers are themselves the people of the graves, and they are the ones who have despaired. Ibn Kathir quotes Ibn Mas'ud (RA): as this disbeliever despairs when he dies, sees his recompense with his own eyes and comes to know it. He lists Mujahid, 'Ikrimah, Muqatil, Ibn Zayd, al-Kalbi and Mansur on this side. At-Tabari gives Mujahid's words: they despaired of the reward of the Hereafter once their deeds had become clear to them and they had seen the Fire.",
            "bn": "দ্বিতীয় মতে বাইরে কেউ দাঁড়িয়ে নেই। কাফিররা নিজেরাই কবরবাসী, আর নিরাশ হয়েছে তারাই। ইবন কাসীর ইবন মাসউদ (রাঃ)-এর কথা আনেন: এই কাফির যেমন নিরাশ হয়, যখন সে মারা যায়, নিজের প্রতিদান চোখে দেখে আর তা জেনে ফেলে। এ পক্ষে তিনি নাম নেন মুজাহিদ, ইকরিমা, মুকাতিল, ইবন যায়দ, কালবী ও মানসূরের। তাবারী মুজাহিদের কথাটি দেন: নিজেদের আমল যখন তাদের সামনে স্পষ্ট হয়ে গেল আর তারা আগুন দেখল, তখন আখিরাতের সওয়াব থেকে তারা নিরাশ হলো।"
          },
          {
            "en": "The object of that despair shifts a little from voice to voice. For Mansur it is any good, after seeing punishment and humiliation; for al-Kalbi it is Paradise, when they saw their seat in the Fire. Al-Baghawi relays from Mujahid that on entering their graves they despaired of Allah's mercy, while al-Qurtubi has Mujahid say that they despaired of returning to the world. The Muyassar places this reading first, calling it certain knowledge that they have no share in that mercy, and then allows the other with a plain 'or'.",
            "bn": "কী থেকে নিরাশ, তা একেকজনের কথায় একটু একটু বদলায়। মানসূরের মতে যেকোনো কল্যাণ থেকে, আযাব ও লাঞ্ছনা দেখার পর। কালবীর মতে জান্নাত থেকে, যখন তারা আগুনে নিজেদের আসন দেখল। বাগাভী মুজাহিদ থেকে আনেন, কবরে ঢুকেই তারা আল্লাহর রহমত থেকে নিরাশ হলো। আর কুরতুবীর বর্ণনায় মুজাহিদ বলেন, তারা দুনিয়ায় ফেরার আশা ছেড়ে দিল। মুয়াসসার এ পাঠটিকেই আগে রাখে: তারা নিশ্চিতভাবে জেনে গেছে যে সে রহমতে তাদের কোনো অংশ নেই। তারপর সোজা একটা 'অথবা' দিয়ে অন্য পাঠটিরও জায়গা রাখে।"
          },
          {
            "en": "Al-Kalbi's seat in the Fire recalls a sound hadith, though none of the commentaries read here attaches it, or any other, to this verse. Al-Bukhari records from 'Abdullah ibn 'Umar (RA), number 1379, that whoever dies is shown his place morning and evening, in Paradise or in the Fire, and told that it is his until the Resurrection. The reflection on 40:46 gives the wording. It is a general narration. Beside this verse it shows two kinds of certainty in the grave, and only one of them is despair.",
            "bn": "কালবীর বলা 'আগুনে আসন' একটা সহীহ হাদীস মনে করিয়ে দেয়। তবে এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে সেটি বা অন্য কোনো হাদীস জোড়েনি। বুখারী আবদুল্লাহ ইবন উমর (রাঃ) থেকে আনেন, নম্বর ১৩৭৯: যে মারা যায়, তাকে সকাল-সন্ধ্যায় তার জায়গা দেখানো হয়, জান্নাতে বা আগুনে, আর বলা হয় কিয়ামত পর্যন্ত এটাই তার। পুরো কথাটি আছে ৪০:৪৬ আয়াতের ভাবনায়। এটি সাধারণ বর্ণনা। এ আয়াতের পাশে রাখলে দেখা যায়, কবরে নিশ্চিত জানা দুই রকমের, আর তার মধ্যে নিরাশা কেবল একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Single Out the Disbelievers?",
          "bn": "শুধু কাফিরদের কথা কেন?"
        },
        "p": [
          {
            "en": "At-Tabari chooses the second view and explains why. The dead will not come back to this world or be raised before the Hour, and about that everyone has given up hope, believers and disbelievers alike. Why, then, would the verse single out the disbelievers for it, when the believers share it? For him the comparison must name something that belongs to the disbelievers only, and that is having lost hope of Allah's reward and honour.",
            "bn": "তাবারী দ্বিতীয় মতটি বেছে নেন, কারণও বলেন। মৃতরা এ দুনিয়ায় ফিরবে না, কিয়ামতের আগে তাদের আবার জীবিতও করা হবে না। এ ব্যাপারে সবাই আশা ছেড়েছে, মুমিনও, কাফিরও। তাহলে মুমিনরাও যখন এতে শরিক, আয়াত কেন শুধু কাফিরদের কথা বলবে? তাঁর যুক্তিতে উপমায় এমন কিছু থাকতে হবে, যা কেবল কাফিরদেরই। আর তা হলো আল্লাহর সওয়াব ও সম্মানের আশা হারানো।"
          },
          {
            "en": "Ibn Kathir reports that choice and does not say which view he himself prefers. His wording of the first view also differs from the form at-Tabari answers: he speaks of being joined with the dead afterwards, and gives unbelief in the raising as the reason for the despair. Put that way, a believer does not share it, since he expects that meeting. Al-Qurtubi and the Muyassar likewise leave both readings on the page.",
            "bn": "ইবন কাসীর এ পছন্দের কথা জানান, কিন্তু নিজে কোনটিকে এগিয়ে রাখেন তা বলেন না। প্রথম মতটি তিনি যেভাবে বলেন, তাবারী যে কথার জবাব দিয়েছেন তার সঙ্গে সেটা পুরো মেলেও না। তিনি বলেন মৃতদের সঙ্গে পরে একত্র হওয়ার কথা, আর নিরাশার কারণ হিসেবে দেখান পুনরুত্থানে অবিশ্বাস। এভাবে বললে মুমিন এতে শরিক নয়, কারণ সে তো ওই সাক্ষাতের আশায় আছে। কুরতুবী ও মুয়াসসারও দুটি পাঠই রেখে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What He Said at al-Baqi'",
          "bn": "আল-বাকী'তে তিনি যা বলতেন"
        },
        "p": [
          {
            "en": "How does someone who hopes speak to the people of the graves? Muslim records from 'A'ishah (RA), number 974, that the Messenger of Allah ﷺ would go out towards the end of the night to al-Baqi' and say: \"Peace be upon you, abode of a people who are believers. What you were promised would come to you tomorrow, you receiving it after some delay; and God willing we shall join you. O Allah, grant forgiveness to the inhabitants of Baqi' al-Gharqad.\" This too is a general narration, not reported about this verse.",
            "bn": "যার আশা আছে, সে কবরবাসীদের সঙ্গে কীভাবে কথা বলে? মুসলিম আয়েশা (রাঃ) থেকে আনেন, নম্বর ৯৭৪: আল্লাহর রাসূল ﷺ রাতের শেষ দিকে আল-বাকী'তে যেতেন আর বলতেন: \"তোমাদের উপর শান্তি বর্ষিত হোক, হে মুমিনদের আবাস। তোমাদের যা ওয়াদা করা হয়েছিল, আগামীকাল তা তোমাদের কাছে আসবে, কিছুটা দেরির পর তোমরা তা পাবে। আর আল্লাহ চাইলে আমরাও তোমাদের সঙ্গে মিলিত হব। হে আল্লাহ, বাকী'উল গারকাদের বাসিন্দাদের ক্ষমা করুন।\" (আমাদের অনুবাদ) এটিও সাধারণ বর্ণনা, এ আয়াত সম্পর্কে বলা নয়।"
          },
          {
            "en": "Every phrase of it stands opposite the despair in 60:13. The dead are greeted, they have a promise still to receive, the living expect to join them, and there is something left to ask on their behalf. Qatadah said the disbeliever hopes for no reward in his loss; al-Bukhari 6424, told in the reflection on 6:137, promises Paradise to the believer who bears such a loss patiently. None of this forbids tears. A grieving person is not the one this verse describes, and Ya'qub (AS), who wept, told his sons in 12:87 not to despair.",
            "bn": "এর প্রতিটি কথা ৬০:১৩ আয়াতের নিরাশার উল্টো দিকে দাঁড়িয়ে। মৃতদের সালাম দেওয়া হচ্ছে, তাদের একটা ওয়াদা পাওয়া বাকি, জীবিতরা তাদের সঙ্গে মিলিত হওয়ার আশায় আছে, আর তাদের জন্য এখনো কিছু চাওয়ার আছে। কাতাদা বলেছিলেন, কাফির প্রিয়জন হারিয়ে কোনো সওয়াবের আশা করে না। আর বুখারীর ৬৪২৪ নম্বর হাদীসে, যা ৬:১৩৭ আয়াতের ভাবনায় আছে, এমন শোকে ধৈর্য ধরা মুমিনের জন্য জান্নাতের ওয়াদা। এর কোনোটিই কান্না নিষেধ করে না। শোকে ভেঙে পড়া মানুষের কথা এ আয়াতে নেই। ইয়াকুব (আঃ) কেঁদেছিলেন, আর তিনিই ১২:৮৭ আয়াতে ছেলেদের নিরাশ হতে মানা করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Alive Is Named",
          "bn": "জীবিত কারও নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes, and it licenses nothing against any living person or community. The verse itself names nobody, and no reader may pin Allah's anger on a neighbour, a colleague or a people today. Who dies without hope is known to Allah. The surah that ends here has already commended fairness towards those who live in peace with us, and it opened a hope, in 60:7, that former enemies might become dear.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি এতে নেই। আয়াত নিজে কারও নাম নেয়নি। তাই আজকের কোনো প্রতিবেশী, সহকর্মী বা জাতির গায়ে আল্লাহর গজবের ছাপ মেরে দেওয়ার অধিকার কোনো পাঠকের নেই। কে আশা ছাড়া মারা যায়, তা আল্লাহই জানেন। যে সূরা এখানে শেষ হচ্ছে, সে তো শান্তিতে থাকা মানুষের প্রতি ইনসাফের প্রশংসা আগেই করেছে। ৬০:৭ আয়াতে এ আশাও দেখিয়েছে যে একদিনের শত্রু আপন হয়ে যেতে পারে।"
          },
          {
            "en": "What is left is a question for the one addressed, you who have believed. Whose good opinion would I buy with something entrusted to me? Hatib (RA) feared for his family, and the poor men in the commentators' account wanted fruit; the pressures are ordinary ones. Ibn Mas'ud's (RA) gloss asks the harder thing: has my work for the Hereafter quietly stopped? A small deed done today for a reward I cannot yet see, or a prayer for someone already buried, is an answer. Both belong to a person who still expects the meeting.",
            "bn": "এরপর যা থাকে, তা সম্বোধিত মানুষটির জন্যই একটা প্রশ্ন, হে মুমিনগণ বলে যাকে ডাকা হলো। আমার কাছে রাখা কোনো আমানতের দামে আমি কার সুনজর কিনতে চাইব? হাতিব (রাঃ) পরিবারের জন্য ভয় পেয়েছিলেন, আর তাফসীরকারদের বর্ণনার গরিব মানুষগুলো চেয়েছিলেন কিছু ফল। চাপগুলো খুবই চেনা। ইবন মাসউদ (রাঃ)-এর ব্যাখ্যা আরও কঠিন কথাটা জিজ্ঞেস করে: আখিরাতের জন্য আমার আমল কি চুপচাপ থেমে গেছে? যে সওয়াব এখনো চোখে দেখি না, তার জন্য আজ ছোট একটা নেক কাজ, কিংবা কবরে শুয়ে থাকা কারও জন্য একটা দোয়া, এটাই জবাব। দুটোই সেই মানুষের কাজ, যে এখনো সাক্ষাতের আশা রাখে।"
          }
        ]
      }
    ]
  }
});
